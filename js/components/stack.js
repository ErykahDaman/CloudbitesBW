// Vendor logo stack: cards fan out along a diagonal. Drag, click, arrows or keys. Auto-plays back and forth.
export class Stack {
  constructor(root, items, { interval = 3200 } = {}) {
    Object.assign(this, { root, n: items.length, active: 0, dir: 1, hover: false, drag: false, moved: false, x0: 0 });
    this.rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.style.setProperty('--items', this.n);
    const box = root.querySelector('.stack');
    box.innerHTML = items.map((v, i) => `<div class="s-item"><div class="s-box"><div class="s-logo">${v.logo ? `<img src="${v.logo}" alt="${v.name} logo" draggable="false">` : `<b>${v.name[0]}</b>`}</div><div class="s-name"><span class="s-num">${String(i + 1).padStart(2, '0')}</span>${v.name}</div></div></div>`).join('');
    this.els = [...box.children];
    this.els.forEach((el, i) => el.addEventListener('click', () => { if (!this.moved) this.go(i); }));
    root.querySelector('.next').onclick = () => this.go(Math.min(this.active + 1, this.n - 1));
    root.querySelector('.prev').onclick = () => this.go(Math.max(this.active - 1, 0));
    root.addEventListener('pointerdown', e => { this.drag = true; this.moved = false; this.x0 = e.clientX; });
    addEventListener('pointermove', e => {
      if (!this.drag) return; const dx = e.clientX - this.x0;
      if (Math.abs(dx) > 70) { this.moved = true; this.go(Math.max(0, Math.min(this.n - 1, this.active + (dx < 0 ? 1 : -1)))); this.x0 = e.clientX; }
    });
    addEventListener('pointerup', () => { this.drag = false; setTimeout(() => this.moved = false); });
    root.addEventListener('mouseenter', () => this.hover = true); root.addEventListener('mouseleave', () => this.hover = false);
    this.render();
    if (!this.rm) setInterval(() => {
      if (this.hover || this.drag) return;
      if (this.active >= this.n - 1) this.dir = -1; if (this.active <= 0) this.dir = 1;
      this.go(this.active + this.dir);
    }, interval);
  }
  go(i) { this.active = i; this.render(); }
  render() {
    this.els.forEach((el, i) => {
      el.style.setProperty('--zIndex', i === this.active ? this.n : this.n - Math.abs(i - this.active));
      el.style.setProperty('--active', (i - this.active) / this.n);
    });
  }
}
