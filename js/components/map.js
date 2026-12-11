import { OFFICE } from '../config.js';

// Live map (OpenStreetMap embed, no API key) with the office pinned, plus Google Maps buttons.
export function mountMap(el) {
  if (!el) return;
  const { name, area, lat, lng } = OFFICE, dx = .006, dy = .004;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - dx},${lat - dy},${lng + dx},${lat + dy}&layer=mapnik&marker=${lat},${lng}`;
  el.innerHTML = `<iframe src="${src}" title="Map showing ${name}, ${area}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  <div class="map-info"><div><b>${name}</b><span>${area}</span></div>
  <div class="map-btns"><a class="btn navy" href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}" target="_blank" rel="noopener">Get directions</a>
  <a class="btn light" href="https://www.google.com/maps/search/?api=1&query=${lat},${lng}" target="_blank" rel="noopener">Open in Google Maps</a></div></div>`;
}
