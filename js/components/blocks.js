import { STORY } from '../data/story.js';

// <div data-cards="pillars" data-num></div>  -> cards from STORY.pillars (add data-num for numbered)
// <div data-list="whatsapp"></div>           -> tick list from STORY.whatsapp
// <div data-stats></div>                     -> pilot numbers from STORY.stats
export function mountStory(root = document) {
  root.querySelectorAll('[data-cards]').forEach(el => {
    const num = el.hasAttribute('data-num');
    el.innerHTML = STORY[el.dataset.cards].map((c, i) => `<div class="c">${num ? `<div class="num">${i + 1}</div>` : ''}<h3>${c.title}</h3><p>${c.text}</p></div>`).join('');
  });
  root.querySelectorAll('[data-list]').forEach(el => {
    el.innerHTML = `<ul class="tick">${STORY[el.dataset.list].map(t => `<li>${t}</li>`).join('')}</ul>`;
  });
  root.querySelectorAll('[data-stats]').forEach(el => {
    el.classList.add('stats');
    el.innerHTML = STORY.stats.items.map(s => `<div class="stat"><b>${s.n}</b><span>${s.l}</span>${s.s ? `<small>${s.s}</small>` : ''}</div>`).join('');
    el.insertAdjacentHTML('afterend', `<p class="stats-note">${STORY.stats.note}</p>`);
  });
}
