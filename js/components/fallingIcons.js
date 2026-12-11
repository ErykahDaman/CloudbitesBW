const CLOCHE = '<svg viewBox="0 0 64 56" aria-hidden="true"><circle cx="32" cy="7" r="4"/><path d="M8 38a24 24 0 0 1 48 0z"/><rect x="6" y="44" width="52" height="10" rx="5"/></svg>';

// Fills every <div class="fall"> with drifting cloche icons. Hero gets 16, other sections 9.
export function mountFalling() {
  document.querySelectorAll('.fall').forEach(box => {
    const parent = box.parentElement, count = parent.classList.contains('hero') ? 16 : 9, dist = parent.offsetHeight + 200;
    for (let i = 0; i < count; i++) {
      box.insertAdjacentHTML('beforeend', CLOCHE);
      const el = box.lastChild, dur = 16 + Math.random() * 14, r0 = Math.random() * 360;
      el.style.cssText = `left:${(Math.random() * 96).toFixed(1)}%;width:${(26 + Math.random() * 34).toFixed(0)}px;opacity:${(.09 + Math.random() * .12).toFixed(2)};animation-duration:${dur.toFixed(1)}s;animation-delay:-${(Math.random() * dur).toFixed(1)}s;--d:${dist}px;--r0:${r0.toFixed(0)}deg;--r1:${(r0 + (Math.random() < .5 ? -1 : 1) * (40 + Math.random() * 60)).toFixed(0)}deg`;
    }
  });
}
