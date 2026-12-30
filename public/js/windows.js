import {load, save, clearAll} from './store.js';

const desktop = document.querySelector('.desktop');
const tasks = document.querySelector('#tasks');
const els = new Map([...document.querySelectorAll('.win')].map(el => [el.id, el]));

// looks like
/*
 Map(1) {
  'notepad' => <section class="window win glass" id="notepad" data-rect="430 40 560 480" data-open>
      <div class="title-bar">…</div>
      <div class="window-body">…</div>
  </section>
}
  */
console.log(els);

const saved = load('windows', { win: {}, order: [] });
const state = {
  win: Object.fromEntries([...els].map(([id, el]) => {
    const [x, y, w, h] = el.dataset.rect.split(' ').map(Number);
    const defaults = { x, y, w, h, open: 'open' in el.dataset, min: false, max: false };
    return [id, { ...defaults, ...saved.win[id] }];
  })),
  order: [
    ...saved.order.filter(id => els.has(id)),
    ...[...els.keys()].filter(id => !saved.order.includes(id)),
  ],
};
console.log(state)
// so state looks like this:
// {
//   win: {
//     win1: { x, y, w, h, open, min, max },
//     win2: { x, y, w, h, open, min, max },
//     ...
//   },      (DICTIONARY)
//   order: ['win1', 'win2', ...]
//    (YOU WANT FOCUSING A WINDOW TO BRING ITS INDEX TO THE END!!)
// }
// min and max are booleans

//order is basically a stack

const clamp = (v, lo, hi) => Math.max(Math.min(v, hi), lo);
const visible = id => state.win[id].open && !state.win[id].min;
const focused = () => state.order.findLast(visible);

function fit({x,y,w,h,max}) {
  const W = desktop.clientWidth;
  const H = desktop.clientHeight;
  if (max) return { x: 0, y: 0, w: W, h: H };
  return { x: clamp(x, 80 - w, W - 80), y: clamp(y, 0, H - 30), w, h };}

const layers = 10 //SUBLAYERS
function render(){
  const front = focused();
  for (const [id, el] of els) {
    const w = state.win[id], r=fit(w);
    el.style.left = r.x + 'px';
    el.style.top = r.y + 'px';
    el.style.width = r.w + 'px';
    el.style.height = r.h + 'px';
    el.classList.toggle('active', id === front);
    el.classList.toggle('maximised', w.max);
    el.hidden = !visible(id);
    const maxButton = el.querySelector('[data-do="maximise"]');
    if (maxButton) maxButton.ariaLabel = w.max ? 'Restore' : 'Maximize';
    el.style.zIndex = layers+state.order.indexOf(id);
  }
}

render();




