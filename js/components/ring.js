import { abs } from './assetUrl.js';
// 3D ring of food photos: drag to spin, slow auto-rotate, parallax inside each photo.
export class Ring {
  constructor(root, items, { speed = .1 } = {}) {
    Object.assign(this, { root, n: items.length, step: 360 / items.length, angle: 0, vel: 0, speed, drag: false, hover: false, x0: 0 });
    this.rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.stage = root.querySelector('.ring-stage'); this.ring = root.querySelector('.ring');
    this.ring.innerHTML = items.map(s => `<figure class="panel" style="--img:url('${abs(s.img)}');--fb:${s.fb}"><figcaption>${s.title}</figcaption></figure>`).join('');
    this.panels = [...this.ring.children];
    this.layout(); addEventListener('resize', () => this.layout());
    const st = this.stage;
    st.addEventListener('pointerdown', e => { this.drag = true; this.x0 = e.clientX; this.vel = 0; st.setPointerCapture(e.pointerId); });
    st.addEventListener('pointermove', e => { if (!this.drag) return; const d = (e.clientX - this.x0) * .25; this.angle += d; this.vel = d; this.x0 = e.clientX; });
    const up = () => { this.drag = false; };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    root.addEventListener('mouseenter', () => this.hover = true); root.addEventListener('mouseleave', () => this.hover = false);
    this.tick();
  }
  layout() {
    this.R = Math.round((this.panels[0].offsetWidth / 2) / Math.tan(Math.PI / this.n) + 26);
    this.panels.forEach((p, i) => p.style.transform = `rotateY(${i * this.step}deg) translateZ(${this.R}px)`);
  }
  render() {
    this.ring.style.transform = `translateZ(${-this.R}px) rotateY(${this.angle}deg)`;
    this.panels.forEach((p, i) => {
      const rel = ((i * this.step + this.angle) % 360 + 540) % 360 - 180;
      p.style.backgroundPosition = `calc(50% + ${(rel * .28).toFixed(1)}px) center, center`;
    });
  }
  tick() {
    if (!this.drag) {
      this.angle += this.vel; this.vel *= .94; if (Math.abs(this.vel) < .02) this.vel = 0;
      if (!this.rm && !this.hover && !this.vel) this.angle += this.speed;
    }
    this.render(); requestAnimationFrame(() => this.tick());
  }
}
