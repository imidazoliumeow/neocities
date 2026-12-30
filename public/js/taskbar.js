import { clearAll } from './store.js';

document.querySelector('#restart').onclick = () => {

  clearAll();
  location.reload();
};


