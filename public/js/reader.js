// opens any .md that's in files.js, like /read.html?f=/articles/triangle.md

import { findFiles, describe } from './files.js';
import './taskbar.js';
import { marked } from '/vendor/marked.esm.js';

const $ = id => document.getElementById(id);

const BUTTONS = {
  back: () => history.back(),
  forward: () => history.forward(),
  refresh: () => location.reload(),
  minimise: () => location.assign('/'),
  close: () => location.assign($('up').href),
  fullscreen: () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(),
};

const MATH = {
  inline: [/^\$(?!\s)((?:\\.|[^\\$\n])+?)(?<!\s)\$(?!\d)/, false],   // $...$
  display: [/^\$\$([\s\S]+?)\$\$/, true],   // $$...$$
};

// marked would read the _ and \ in formulas as markdown, so katex gets them first
function math([name, [pattern, displayMode]]) {
  return {
    name: `${name}Math`,
    level: 'inline',
    start: text => text.indexOf('$'),
    tokenizer(text) {
      const found = text.match(pattern);
      if (found) return { type: `${name}Math`, raw: found[0], formula: found[1] };
    },
    renderer: token => katex.renderToString(token.formula, { displayMode, throwOnError: false }),
  };
}

async function read(path) {
  const FILES = await findFiles();
  const listed = file => file.href === `/read.html?f=${path}`;
  const folder = Object.keys(FILES).find(name => FILES[name].some(listed));
  if (!folder) return 'no such article';   

  const file = FILES[folder].find(listed);
  document.title = $('here').textContent = file.name;
  $('here').href = file.href;
  $('folder').textContent = folder;
  $('folder').href = $('up').href = `/${folder}/`;
  $('info').textContent = `${file.name} · ${describe(file).type} · ${file.date}`;

  const response = await fetch(path);
  if (!response.ok) return 'could not load that file';
  return marked.parse(await response.text());
}

for (const [id, press] of Object.entries(BUTTONS)) $(id).onclick = press;
marked.use({ extensions: Object.entries(MATH).map(math) });
$('article').innerHTML = await read(new URLSearchParams(location.search).get('f'));
