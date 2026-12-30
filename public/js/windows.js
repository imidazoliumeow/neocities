import { load, save, clearAll } from "./store.js";

const desktop = document.querySelector(".desktop");
const tasks = document.querySelector("#tasks");
const els = new Map([...document.querySelectorAll(".win")].map((el) => [el.id, el]));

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

const saved = load("windows", { win: {}, order: [] });
const state = {
  win: Object.fromEntries(
    [...els].map(([id, el]) => {
      const [x, y, w, h] = el.dataset.rect.split(" ").map(Number);
      const defaults = { x, y, w, h, open: "open" in el.dataset, min: false, max: false };
      return [id, { ...defaults, ...saved.win[id] }];
    }),
  ),
  order: [...saved.order.filter((id) => els.has(id)), ...[...els.keys()].filter((id) => !saved.order.includes(id))],
};
console.log(state);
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
const visible = (id) => state.win[id].open && !state.win[id].min;
const focused = () => state.order.findLast(visible);

function fit({ x, y, w, h, max }) {
  const W = desktop.clientWidth;
  const H = desktop.clientHeight;
  if (max) return { x: 0, y: 0, w: W, h: H };
  return { x: clamp(x, 80 - w, W - 80), y: clamp(y, 0, H - 30), w, h };
}

const layers = 10; //SUBLAYERS
function render() {
  const front = focused();
  for (const [id, el] of els) {
    const w = state.win[id],
      r = fit(w);
    el.style.left = r.x + "px";
    el.style.top = r.y + "px";
    el.style.width = r.w + "px";
    el.style.height = r.h + "px";
    el.classList.toggle("active", id === front);
    el.classList.toggle("maximised", w.max);
    el.hidden = !visible(id);
    const maxButton = el.querySelector('[data-do="maximise"]');

    if (maxButton) maxButton.ariaLabel = w.max ? "Restore" : "Maximize";
    el.style.zIndex = layers + state.order.indexOf(id);
    const task = taskButtons.get(id);

    task.hidden = !w.open;
    task.ariaPressed = id === front;
  }
}

// moves to TOP!!! OF STACK
function raise(id) {
  state.order = [...state.order.filter((other) => other !== id), id];
}
const actions = {
  open(id) {
    state.win[id].open = true;
    state.win[id].min = false;
    raise(id);
  },
  close(id) {
    state.win[id].open = false;
  },
  minimise(id) {
    state.win[id].min = true;
  },
  maximise(id) {
    state.win[id].max = !state.win[id].max;
  },
};
function commit() {
  render();
  save("windows", state);
}
// worst shit ever spam commit on every event
function run(name, id) {
  if (!els.has(id)) return console.warn(`NO WINDOW "${id}" !!!!`);
  actions[name](id);
  commit();
}
const MOVE = [1, 1, 0, 0];

const GRIPS = {
  n: [0, 1, 0, -1],
  s: [0, 0, 0, 1],
  e: [0, 0, 1, 0],
  w: [1, 0, -1, 0],
  ne: [0, 1, 1, -1],
  nw: [1, 1, -1, -1],
  se: [0, 0, 1, 1],
  sw: [1, 0, -1, 1],
};
for (const [id, el] of els) {
  for (const button of el.querySelectorAll("[data-do]")) {
    button.onclick = () => run(button.dataset.do, id);
  }

  el.querySelector("[data-drag]").onpointerdown = (e) => drag(e, id, MOVE);

  for (const [name, multipliers] of Object.entries(GRIPS)) {
    const grip = document.createElement('i');
    grip.className = `grip ${name}`;
    grip.onpointerdown = e => drag(e, id, multipliers);
    el.append(grip);
  }
  el.addEventListener("pointerdown", () => {
    if (id === focused()) return;
    raise(id);
    commit();
  });
}
for (const icon of document.querySelectorAll("[data-opens]")) {
  icon.onclick = () => run("open", icon.dataset.opens);
}



const taskButtons = new Map();
for (const [id, el] of els) {
  const button = document.createElement('button');
  button.className = 'page-tab task';
  button.innerHTML = el.dataset.icon
    ? `<img src="/img/icons/${el.dataset.icon}.png" alt="">${el.dataset.title}`
    : el.dataset.title;
  button.onclick = () => run(id === focused() ? 'minimise' : 'open', id);
  tasks.append(button);
  taskButtons.set(id, button);
}
// wm.state.win.notepad has {x,y,w,h,open,min,max} edit this in console then render
//  wm.clearAll(); location.reload()
addEventListener("resize", render);
window.wm = { state, render, clearAll };
render();




function limit(d, sign, size, min) {
  if (sign > 0) return Math.max(d, min - size);
  if (sign < 0) return Math.min(d, size - min);
  return d;
}



//bullshit fix this
//using the same function for drag and move
function drag(e, id, [mx, my, mw, mh]) {
  if (e.button !== 0 || state.win[id].max || e.target.closest("button, input, select, table")) return;

   const handle = e.currentTarget;
  const from = fit(state.win[id]);
  const [minW, minH] = (els.get(id).dataset.min ?? '220 120').split(' ').map(Number);
  const startX = e.clientX;
  const startY = e.clientY;
  handle.setPointerCapture(e.pointerId);

  function move(e) {
    const dx = limit(e.clientX - startX, mw, from.w, minW);
    const dy = limit(e.clientY - startY, mh, from.h, minH);
    Object.assign(state.win[id], {
      x: from.x + mx * dx,
      y: from.y + my * dy,
      w: from.w + mw * dx,
      h: from.h + mh * dy,
    });
    render();
  }
  function stop() {
    handle.removeEventListener("pointermove", move); // ← same element it was added to
    commit();
  }

  handle.addEventListener("pointermove", move);
  handle.addEventListener("lostpointercapture", stop, { once: true });

}
