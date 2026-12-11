import { abs } from './assetUrl.js';
const thumb = m => `<div class="ph" style="--img:url('${abs(m.img)}');--fb:${m.fb}"></div>`;

export function mountSteps(el, steps) {
  el.innerHTML = steps.map((s, i) => `<div class="step">${thumb(s)}<div><h3>${i + 1}. ${s.title}</h3><p>${s.text}</p></div></div>`).join('');
}

// Phone mock of the shopper home screen.
export function mountPhone(el, vendors) {
  el.innerHTML = `<div class="ready"><small>Order CB-4143</small><b>Your order is ready to collect</b></div>
    <h4>Trading near you</h4>
    <div class="logos">${vendors.slice(0, 4).map(v => `<span><img src="${v.logo}" alt=""></span>`).join('')}</div>
    <div class="chips"><span>Bakes &amp; Savories</span><span>Daily Market</span></div>
    <h4>Events happening today</h4>
    <div class="ev"><b>Night market</b><small>Thu to Sat, 17:00 to 23:00</small></div>
    <div class="tabs"><span class="on">Home</span><span>Map</span><span>Vendors</span><span>Saved</span><span>Orders</span></div>`;
}
