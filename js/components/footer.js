import { SITE, FOOTER } from '../config.js';

export function mountFooter(el) {
  el.innerHTML = `<div class="wrap">
    <div class="fg">
      <div><h4>${SITE.name}</h4><p style="max-width:30ch;margin:0">Infrastructure for informal, niche and market food vendors.</p></div>
      ${FOOTER.map(c => `<div><h4>${c.title}</h4><ul>${c.links.map(l => `<li><a href="${l.href}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}>${l.label}</a></li>`).join('')}</ul></div>`).join('')}
    </div>
    <p class="copy">&copy; ${new Date().getFullYear()} ${SITE.name}. Founded by <a href="${SITE.founder.url}" target="_blank" rel="noopener">${SITE.founder.name}</a>.</p>
  </div>`;
}
