
// you literally have to change this manually every time you add a new file, gg

export const FILES = {
  articles: [{ name: 'hewen.pdf', href: '/articles/hewen.pdf', date: '2026-12-31', desc: 'hewen handufa' },
    { name: 'moduli-space-of-circles.md', href: '/read.html?f=/articles/moduli-space-of-circles.md', date: '2026-03-09', desc: '' },
    { name: 'cursed-moving-points.md', href: '/read.html?f=/articles/cursed-moving-points.md', date: '2026-02-12', desc: '' },
    { name: 'triangle.md', href: '/read.html?f=/articles/triangle.md', date: '2025-06-24', desc: '' },
    { name: 'counting-tangents.md', href: '/read.html?f=/articles/counting-tangents.md', date: '2025-06-23', desc: '' },
  ],
  projects: [
    { name: 'organic-arc.md', href: '/read.html?f=/projects/organic-arc.md', date: '2026-06-15', desc: '' },
    { name: 'rotovap.md', href: '/read.html?f=/projects/rotovap.md', date: '2025-12-31', desc: '' },
    { name: 'mechanical-projects.md', href: '/read.html?f=/projects/mechanical-projects.md', date: '2025-09-03', desc: '' },
    { name: '3d-printer.md', href: '/read.html?f=/projects/3d-printer.md', date: '2025-07-24', desc: '' },
    { name: 'beaker.md', href: '/read.html?f=/projects/beaker.md', date: '2025-07-21', desc: '' },
    { name: 'sodium.md', href: '/read.html?f=/projects/sodium.md', date: '2025-07-16', desc: '' },
    { name: 'sodium-failure.md', href: '/read.html?f=/projects/sodium-failure.md', date: '2025-07-10', desc: '' },
  ],
  blog: [
    { name: 'applied-religion.md', href: '/read.html?f=/blog/applied-religion.md', date: '2025-12-30', desc: '' },
    { name: 'coconut.md', href: '/read.html?f=/blog/coconut.md', date: '2025-09-27', desc: '' },
    { name: 'generative-ai.md', href: '/read.html?f=/blog/generative-ai.md', date: '2025-09-03', desc: '' },
  ],
  images: [
    { name: 'quadric.png', href: '/quadric.png', date: '2026-12-27', desc: 'a quadric' },
  ],
  fandom: [
    { name: 'arcaea.md', href: '/read.html?f=/fandom/arcaea.md', date: '2025-11-27', desc: '' },
    { name: 'vocaloid-nostalgia.md', href: '/read.html?f=/fandom/vocaloid-nostalgia.md', date: '2025-11-02', desc: '' },
  ],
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

