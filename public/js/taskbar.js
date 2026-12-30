import { clearAll } from './store.js';
import { FILES } from './files.js';;

const here = location.pathname.split('/')[1];
console.log(here);
console.log("hi")

const tab = (href, name, image, current) => `
  <a class="page-tab" href="${href}" ${current ? 'aria-current="page"' : ''}>
    <img src="/img/icons/${image}.png" style="height: 35px; align: center;">${name}</a>`;

document.body.insertAdjacentHTML('beforeend', `
  <div class="taskbar">
    <button class="start" popovertarget="start" aria-label="Start"><img src="/img/kagamicon.png" alt=""></button>
    ${tab('/', 'home', 'computer', here === '')}
    ${here in FILES ? tab(`/${here}/`, here, 'folder-closed', true) : ''}
    <span id="tasks"></span>
  </div>

  <div popover id="start" class="active">
    <div class="window-body has-space start-body">
      <nav>${Object.keys(FILES).map(name => `<a href="/${name}/">${name}</a>`).join('')}</nav>
      <div>
        <a href="https://substack.com/@imidazoliumeow">substack</a>
        <button id="restart">restart</button>
      </div>
    </div>
  </div>`);




document.querySelector('#restart').onclick = () => {

  clearAll();
  location.reload();
};


