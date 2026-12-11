export const vendorCard = v => `<div class="v"><div class="lg">${v.logo ? `<img src="${v.logo}" alt="${v.name} logo" loading="lazy">` : v.name.charAt(0)}</div><h3>${v.name}</h3></div>`;

export function mountVendors(el, list) {
  el.innerHTML = list.map(vendorCard).join('');
}
