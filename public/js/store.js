/* big parsing */
const PREFIX = 'imidazole:';

export function load(key, fallback) {
  try {return JSON.parse(localStorage.getItem(PREFIX + key)) ?? fallback;} catch {return fallback;}
}

export function save(key, value) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); }
  catch { }
}

export function clearAll() {
  try {
    for (const k of Object.keys(localStorage))
      if (k.startsWith(PREFIX)) localStorage.removeItem(k);
  } catch {  }
}
