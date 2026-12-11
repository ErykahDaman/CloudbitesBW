import { NAV } from '../config.js';

export function mountNav(el) {
  el.innerHTML = `<div class="wrap nav">
    <a class="logo" href="index.html" aria-label="CloudBitesBW home"><img src="images/logo.png" alt="CloudBites" onerror="this.replaceWith('CLOUDBITES')"></a>
    <button class="burger" aria-label="Menu" aria-expanded="false">&#9776;</button>
    <nav aria-label="Main"><ul>${NAV.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul></nav>
  </div>`;
  const menu = el.querySelector('nav'), burger = el.querySelector('.burger');
  burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
  const onScroll = () => el.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
