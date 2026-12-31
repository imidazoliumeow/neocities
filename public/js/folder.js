import { findFiles, describe } from './files.js';
import './taskbar.js';
import { load, save } from './store.js';

const $ = id => document.getElementById(id);
const here = document.body.dataset.folder;
const state = load('explorer', { sort: 'date', view: 'tiles' });
const setters = document.querySelectorAll('[data-set]');


const FILES = await findFiles();
console.log(FILES);
console.log(describe);
const leaf = file =>
  `<li><a href="${file.href}"><img src="${describe(file).icon}" alt="" loading="lazy">${file.name}</a></li>`;

const branch = ([folder, files]) => `
  <li>
    <details ${folder === here ? 'open' : ''}>
      <summary><a href="/${folder}/" ${folder === here ? 'aria-current="page"' : ''}>
        <img src="/img/icons/folder.png" alt="">${folder}</a></summary>
      <ul>${files.map(leaf).join('')}</ul>
    </details>
  </li>`;

$('tree').innerHTML = Object.entries(FILES).map(branch).join('');

document.querySelector('[aria-label="Close"]').onclick = () => { location.href = '/'; };
$('back').onclick = () => { location.href = '/'; };
$('count').textContent = here;
