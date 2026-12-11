import { STORES } from '../config.js';

// Fills every <div data-stores></div> on the page. Use data-stores="left" to left-align.
export function mountStores(root = document) {
  root.querySelectorAll('[data-stores]').forEach(el => {
    el.classList.add('stores');
    if (el.dataset.stores === 'left') el.classList.add('left');
    el.innerHTML = `<a class="store" href="${STORES.ios}" target="_blank" rel="noopener"><small>Download on the</small>App Store</a>
      <a class="store dark" href="${STORES.android}" target="_blank" rel="noopener"><small>Get it on</small>Google Play</a>`;
  });
}
