import {load, save, clearAll} from './store.js';

const desktop = document.querySelector('.desktop');
const tasks = document.querySelector('#tasks');
const els = new Map([...document.querySelectorAll('.win')].map(el => [el.id, el]));
console.log(els);

