import { CONTACT } from '../config.js';

// Sends the form to CONTACT.email through FormSubmit (formsubmit.co). There is no server of our own to run,
// and nothing below depends on the address the page is opened from, so the SAME code works on
// VS Code Live Server (localhost / 127.0.0.1) and on the deployed website. No edits needed when you go live.
//
// One-time setup: the first message sent makes FormSubmit email CONTACT.email an activation link.
// Click it once (check spam). That first message is held and delivered when you activate; after that
// everything arrives normally, from Live Server and from the live site alike.
//
// Messages sent while testing locally get "[LOCAL TEST]" in the subject and a "page" row showing where they came from.
const form = document.querySelector('#cform'), note = document.querySelector('#cnote'), btn = form.querySelector('button');
const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT.email}`;
const isLocal = ['localhost', '127.0.0.1', '[::1]', '0.0.0.0', ''].includes(location.hostname) || location.hostname.endsWith('.local');

function showFallback(d, reason) {
  const body = encodeURIComponent(`${d.message || ''}\n\n${d.name || ''}\n${d.phone || ''}`);
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Message from the CloudBitesBW website')}&body=${body}`;
  note.innerHTML = `We could not send that just now. Please WhatsApp us on <a href="https://wa.me/${CONTACT.whatsapp}">${CONTACT.phone}</a> or <a href="${mail}">email us</a> (your message is filled in for you).`;
  if (isLocal && reason) { const s = document.createElement('small'); s.style.display = 'block'; s.textContent = `Dev note (only shown locally): ${reason}`; note.append(s); }
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (d._honey) return; // spam trap
  btn.disabled = true; note.textContent = 'Sending...';
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: d.name, email: d.email, phone: d.phone, message: d.message,
        page: location.href,
        _subject: `New message from the CloudBitesBW website${isLocal ? ' [LOCAL TEST]' : ''}`,
        _template: 'table',
        _captcha: 'false'
      })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.success === 'false' || j.success === false) throw new Error(j.message || `FormSubmit replied HTTP ${r.status}`);
    if (/activat/i.test(j.message || '')) console.info('FormSubmit:', j.message);
    note.textContent = 'Thanks! Your message has been sent. We will get back to you soon.';
    form.reset();
  } catch (err) {
    const reason = err.name === 'AbortError' ? 'request timed out after 20s' : err.message;
    console.warn('Contact form:', reason);
    showFallback(d, reason);
  } finally {
    clearTimeout(timer); btn.disabled = false;
  }
});
