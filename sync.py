"""Keep this folder, a GitHub repo and a Neocities site in step.

    python sync.py                     sync everything (first run also does setup)
    python sync.py --dry-run           show what would happen, change nothing
    python sync.py --prefer neocities  if a file changed in both places, take Neocities'
    python sync.py --prefer local      ... or take this folder's

How it decides: for every file it compares three hashes: here, on Neocities, and
at the last sync (kept in .git/neocities-base.json). Whichever side differs from
the last sync is the side that changed. If both did, it stops and asks you.

The API key is never written to this folder. It is handed to git's credential
helper, which on Windows means Windows Credential Manager.
"""
import argparse, getpass, hashlib, json, os, shutil, subprocess, sys, time
import urllib.error, urllib.parse, urllib.request, uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BASE = ROOT / ".git" / "neocities-base.json"
API = os.environ.get("NEOCITIES_API", "https://neocities.org/api")
SKIP_TOP = {".git", ".gitignore", ".gitattributes", ".github", "sync.py", "sync.bat"}
SKIP_ANY = {"__pycache__", "thumbs.db", "desktop.ini", ".ds_store"}
CRED = "protocol=https\nhost=neocities.org\nusername=api-key\n"


def die(msg):
    sys.exit("\nSTOPPED: " + msg)


def git(*args, ok=False, stdin=None, env=None):
    r = subprocess.run(["git", *args], cwd=ROOT, input=stdin, capture_output=True,
                       text=True, encoding="utf-8", errors="replace",
                       env={**os.environ, **(env or {})})
    if r.returncode and not ok:
        die(f"git {args[0]} failed:\n{r.stderr.strip() or r.stdout.strip()}")
    return r


def ask(q):
    try:
        return input(q + " [y/N] ").strip().lower() in ("y", "yes")
    except EOFError:
        return False


# ---------------------------------------------------------------- Neocities

class AuthError(Exception):
    pass


def http(url, key=None, data=None, ctype=None):
    req = urllib.request.Request(url, data=data, headers={"User-Agent": "neocities-folder-sync"})
    if key:
        req.add_header("Authorization", "Bearer " + key)
    if ctype:
        req.add_header("Content-Type", ctype)
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def api(key, path, data=None, ctype=None):
    try:
        out = json.loads(http(f"{API}/{path}", key, data, ctype))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        try:
            out = json.loads(body)
        except ValueError:
            out = {"message": f"HTTP {e.code}", "error_type": ""}
        if e.code in (401, 403) or "auth" in str(out.get("error_type")):
            raise AuthError(out.get("message"))
        raise RuntimeError(out.get("message") or f"HTTP {e.code}")
    except urllib.error.URLError as e:
        die(f"can't reach Neocities: {e.reason}")
    if out.get("result") != "success":
        raise RuntimeError(out.get("message", "unknown Neocities error"))
    return out


def upload(key, path, content):
    b = uuid.uuid4().hex
    name = path.replace('"', "%22")
    head = (f'--{b}\r\nContent-Disposition: form-data; name="{name}"; '
            f'filename="{name.rsplit("/", 1)[-1]}"\r\n'
            "Content-Type: application/octet-stream\r\n\r\n").encode()
    api(key, "upload", head + content + f"\r\n--{b}--\r\n".encode(),
        f"multipart/form-data; boundary={b}")


def delete(key, path):
    api(key, "delete", urllib.parse.urlencode({"filenames[]": path}).encode(),
        "application/x-www-form-urlencoded")


def download(key, path, want):
    """Fetch a file, and accept it only if it matches the hash Neocities listed."""
    err = "contents didn't match the hash Neocities listed"
    for i in range(3):
        time.sleep(0.2 + i)  # Neocities asks clients not to send bursts
        try:
            data = http(f"{API}/download?" + urllib.parse.urlencode({"path": path}), key)
            if hashlib.sha1(data).hexdigest() == want:
                return data
        except (urllib.error.URLError, OSError) as e:
            err = str(e)
    die(f"couldn't download {path}: {err}\nNo site files in this folder were changed.")


def get_key():
    """Return (key, site name), prompting only when no working key is saved."""
    quiet = {"GIT_TERMINAL_PROMPT": "0", "GCM_INTERACTIVE": "never", "GIT_ASKPASS": "", "SSH_ASKPASS": ""}
    key, saved = os.environ.get("NEOCITIES_API_KEY"), False
    if not key:
        r = git("credential", "fill", ok=True, stdin=CRED + "\n", env=quiet)
        key = next((l[9:] for l in r.stdout.splitlines() if l.startswith("password=")), None)
        saved = bool(key)
    while True:
        prompted = not key
        if prompted:
            key = getpass.getpass("Neocities API key (typing stays hidden): ").strip()
            if not key:
                die("no API key given.")
        try:
            site = api(key, "info")["info"]["sitename"]
        except AuthError:
            print("Neocities rejected that key.")
            if saved:
                git("credential", "reject", ok=True, stdin=f"{CRED}password={key}\n\n", env=quiet)
            elif not prompted:
                die("the NEOCITIES_API_KEY environment variable holds a bad key.")
            key, saved = None, False
            continue
        if prompted:
            git("credential", "approve", ok=True, stdin=f"{CRED}password={key}\n\n", env=quiet)
        return key, site


# ---------------------------------------------------------------- file lists

def skipped(path):
    parts = path.split("/")
    return parts[0].lower() in SKIP_TOP or any(p.lower() in SKIP_ANY for p in parts)


def local_files():
    out = {}
    for d, dirs, names in os.walk(ROOT):
        rel = Path(d).relative_to(ROOT)
        dirs[:] = [x for x in dirs if not skipped((rel / x).as_posix())]
        for n in names:
            p = (rel / n).as_posix()
            if not skipped(p):
                out[p] = hashlib.sha1((ROOT / p).read_bytes()).hexdigest()
    return out


def remote_files(key):
    out = {f["path"]: f["sha1_hash"] for f in api(key, "list")["files"]
           if not f["is_directory"] and not skipped(f["path"])}
    seen = {}
    for p in out:
        parts = p.split("/")
        if any(x in ("", ".", "..") for x in parts) or any(c in p for c in '\\:*?"<>|'):
            die(f"Neocities has a file whose name can't exist on Windows: {p}\nRename it there first.")
        if p.lower() in seen:
            die(f"{p} and {seen[p.lower()]} differ only by capitals, which Windows can't store. Rename one.")
        seen[p.lower()] = p
    return out


# ---------------------------------------------------------------- GitHub

def setup_repo(dry):
    if not shutil.which("git"):
        die("git isn't installed (or isn't on PATH).")
    if not (ROOT / ".git").exists():
        if dry:
            die("run once without --dry-run first, to set up the repo.")
        git("init", "-b", "main")
    if dry:
        return
    git("config", "core.autocrlf", "false")
    ga = ROOT / ".gitattributes"
    if not ga.exists():  # stop git rewriting line endings, which would change every hash
        ga.write_bytes(b"* -text\n")
    gi = ROOT / ".gitignore"
    if not gi.exists():
        gi.write_bytes(b"__pycache__/\nThumbs.db\ndesktop.ini\n.DS_Store\n")


def setup_origin(site):
    if git("remote", "get-url", "origin", ok=True).returncode == 0:
        return
    name = f"{site}-neocities"
    if shutil.which("gh") and subprocess.run(["gh", "auth", "status"], capture_output=True).returncode == 0:
        if ask(f"Create a PRIVATE GitHub repo called {name}?"):
            r = subprocess.run(["gh", "repo", "create", name, "--private", "--source", ".", "--remote", "origin"],
                               cwd=ROOT, capture_output=True, text=True)
            if r.returncode:
                die("gh couldn't create the repo:\n" + r.stderr.strip())
            return
    print("\nMake an empty repo at https://github.com/new (no README), then paste its URL.")
    url = input("Repo URL (Enter to skip GitHub for now): ").strip()
    if url:
        git("remote", "add", "origin", url)


def commit(msg):
    git("add", "-A")
    if git("diff", "--cached", "--quiet", ok=True).returncode:
        git("commit", "-m", msg)


def pull():
    if git("remote", "get-url", "origin", ok=True).returncode:
        return
    branch = git("symbolic-ref", "--short", "HEAD").stdout.strip()
    git("fetch", "origin")
    if git("rev-parse", "--verify", "-q", f"origin/{branch}", ok=True).returncode:
        return
    r = git("merge", "--no-edit", "--allow-unrelated-histories", f"origin/{branch}", ok=True)
    if r.returncode:
        git("merge", "--abort", ok=True)
        die("this folder and GitHub changed the same lines. Merge them with "
            f"'git merge origin/{branch}', then run sync again.\n{r.stdout.strip()}")


def push():
    if git("remote", "get-url", "origin", ok=True).returncode:
        print("GitHub: skipped (no repo connected).")
        return
    git("push", "-u", "origin", "HEAD")
    print("GitHub: up to date.")


# ---------------------------------------------------------------- the sync

def make_plan(local, remote, base, prefer):
    plan = {"download": [], "upload": [], "delete here": [], "delete on Neocities": []}
    clash = []
    for p in sorted(set(local) | set(remote)):
        l, r, b = local.get(p), remote.get(p), base.get(p)
        if l == r:
            continue
        if l == b:
            side = "neocities"
        elif r == b:
            side = "local"
        elif prefer:
            side = prefer
        else:
            clash.append(p)
            continue
        if side == "neocities":
            plan["download" if r else "delete here"].append(p)
        else:
            plan["upload" if l else "delete on Neocities"].append(p)
    return plan, clash


def main():
    ap = argparse.ArgumentParser(description="Sync this folder, GitHub and Neocities.")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--prefer", choices=["neocities", "local"])
    args = ap.parse_args()

    setup_repo(args.dry_run)
    key, site = get_key()
    print(f"Neocities site: {site}")
    if not args.dry_run:
        setup_origin(site)
        commit("Edits made in this folder")
        pull()

    base = json.loads(BASE.read_text("utf-8")) if BASE.exists() else {}
    local, remote = local_files(), remote_files(key)
    if base and not remote:
        die("Neocities reports no files at all. Refusing to mirror that.")
    if base and not local:
        die("this folder has no site files. Refusing to mirror that.")
    plan, clash = make_plan(local, remote, base, args.prefer)

    for what, paths in plan.items():
        for p in paths:
            print(f"  {what}: {p}")
    if clash:
        die("changed in both places since the last sync:\n  " + "\n  ".join(clash) +
            "\nRe-run with --prefer neocities or --prefer local.")
    if args.dry_run:
        print("Dry run: nothing changed." if any(plan.values()) else "Already in sync.")
        return
    n_up, n_del = len(plan["upload"]), len(plan["delete on Neocities"])
    if (n_up or n_del) and not ask(f"Change the live site: upload {n_up}, delete {n_del}?"):
        die("nothing was changed on Neocities or downloaded.")

    # Fetch and verify every download before touching the folder.
    got = {p: download(key, p, remote[p]) for p in plan["download"]}
    for p, data in got.items():
        f = ROOT / p
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_bytes(data)
    for p in plan["delete here"]:
        (ROOT / p).unlink()

    # Everything not still pending is now agreed on; record that as the new base.
    pending = set(plan["upload"]) | set(plan["delete on Neocities"])
    now = local_files()
    base = {**{p: h for p, h in now.items() if p not in pending},
            **{p: base[p] for p in pending if p in base}}
    failed = []
    for p in plan["upload"] + plan["delete on Neocities"]:
        time.sleep(0.2)
        try:
            if p in now:
                upload(key, p, (ROOT / p).read_bytes())
                base[p] = now[p]
            else:
                delete(key, p)
                base.pop(p, None)
        except (RuntimeError, AuthError) as e:
            failed.append(f"{p}: {e}")
    BASE.write_text(json.dumps(base, indent=1, ensure_ascii=False), "utf-8")

    commit("Sync from Neocities")
    push()
    if failed:
        die("Neocities refused these:\n  " + "\n  ".join(failed))
    print(f"Neocities: up to date ({len(now)} files).")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        die("cancelled.")
    except (AuthError, RuntimeError) as e:
        die(f"Neocities said: {e}")
