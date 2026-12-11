// data-roles="cards" -> short cards (home). data-roles="rows" -> detailed rows (About).
export function mountRoles(el, list) {
  el.innerHTML = el.dataset.roles === 'rows'
    ? list.map(r => `<article class="role"><div><h3>${r.title}</h3><p>${r.text}</p></div><ul class="tick">${r.points.map(p => `<li>${p}</li>`).join('')}</ul></article>`).join('')
    : list.map(r => `<div class="c"><h3>${r.title}</h3><p>${r.text}</p></div>`).join('');
}
