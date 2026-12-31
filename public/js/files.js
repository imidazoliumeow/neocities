
// you literally have to change this manually every time you add a new file, gg

export const FILES = {
  articles: [{ name: 'hewen.pdf', href: '/articles/hewen.pdf', date: '2026-12-31', desc: 'hewen handufa' },
    { name: 'moduli-space-of-circles.md', href: '/read.html?f=/articles/moduli-space-of-circles.md', date: '2026-03-09', desc: '' },
    { name: 'cursed-moving-points.md', href: '/read.html?f=/articles/cursed-moving-points.md', date: '2026-02-12', desc: '' },
    { name: 'triangle.md', href: '/read.html?f=/articles/triangle.md', date: '2025-06-24', desc: '' },
    { name: 'counting-tangents.md', href: '/read.html?f=/articles/counting-tangents.md', date: '2025-06-23', desc: '' },
  ],
  projects: [    { name: 'chem.html', href: '/chemblog.html', date: '2026-12-27', desc: 'chemistry things' },],
  blog: [


    { name: 'life.html', href: '/lifeblog.html', date: '2026-12-27', desc: 'de-contextualised thoughts' },
  ],
  images: [
    { name: 'quadric.png', href: '/quadric.png', date: '2026-12-27', desc: 'a quadric' },
  ],
  fandom: [],
};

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

