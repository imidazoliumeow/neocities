// only change this when you make a new folder. the files come from the tiles in each folder's index.html
export const FOLDERS = ['articles', 'projects', 'blog', 'images', 'fandom'];

async function read(folder) {
  const response = await fetch(`/${folder}/`);
  if (!response.ok) return [];
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  return [...page.querySelectorAll('.file')].map(file => ({
    name: file.querySelector('b').textContent,
    href: new URL(file.getAttribute('href'), response.url).href.replace(location.origin, ''),   // hewen.pdf -> /articles/hewen.pdf
    date: file.querySelector('time').textContent,
  }));
}

export async function findFiles() {
  const lists = await Promise.all(FOLDERS.map(read));
  return Object.fromEntries(FOLDERS.map((folder, i) => [folder, lists[i]]));   // { articles: [...], projects: [...], ... }
}

const KINDS = {
  html: ['html-file', 'Web page'],
  md: ['text-file', 'Markdown'],
  txt: ['text-file', 'Text document'],
  pdf: ['blank-file', 'PDF document'],
};
const PICTURES = ['png', 'jpg', 'jpeg', 'gif', 'webp'];

export function describe(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  if (PICTURES.includes(ext)) return { icon: file.href, type: 'Picture' };   // a picture is its own icon
  const [icon, type] = KINDS[ext] ?? ['blank-file', 'File'];
  return { icon: `/img/icons/${icon}.png`, type, badge: ext === 'pdf' ? 'PDF' : '' };
}

