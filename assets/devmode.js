/* ============================================================
   DEVELOPMENT MODE — preview every course without login or payment.

   Turn on:  add ?dev=1 to any page URL (remembered in this browser)
   Turn off: add ?dev=0 to any page URL, or click "Exit dev mode"

   It only skips the front-end checks in this browser; it does not
   touch Firebase, payments or anyone else's access.

   BEFORE GO-LIVE: set DEV_ALLOWED = false (or delete this file and
   its imports) so the switch stops working.
   ============================================================ */
export const DEV_ALLOWED = true;

const KEY = 'aiethics_dev';
const params = new URLSearchParams(window.location.search);
try {
  if (params.get('dev') === '1') localStorage.setItem(KEY, '1');
  if (params.get('dev') === '0') localStorage.removeItem(KEY);
} catch (e) { /* storage blocked: dev mode simply stays off */ }

function readFlag(){
  try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
}

export const DEV_MODE = DEV_ALLOWED && readFlag();

export function showDevBanner(){
  if (!DEV_MODE || document.getElementById('devBanner')) return;
  const bar = document.createElement('div');
  bar.id = 'devBanner';
  bar.setAttribute('role', 'status');
  bar.style.cssText = [
    'position:fixed', 'left:16px', 'bottom:16px', 'z-index:9999',
    'background:#1b2a3a', 'color:#fff', 'border:2px solid #d9764a',
    'border-radius:10px', 'padding:10px 14px', 'font:600 13px/1.4 Inter,Arial,sans-serif',
    'box-shadow:0 10px 24px -10px rgba(0,0,0,.45)', 'display:flex', 'gap:12px', 'align-items:center'
  ].join(';');
  const exitHref = window.location.pathname + '?dev=0';
  bar.innerHTML = '<span>🛠 Development mode: login and payment are skipped</span>' +
    `<a href="${exitHref}" style="color:#d9764a;text-decoration:underline;">Exit dev mode</a>`;
  document.body.appendChild(bar);
}

/* A fake profile with every course paid, used by the dashboard in dev mode. */
export function devProfile(courses){
  const all = {};
  courses.forEach(c => { all[c.id] = { paid: true, unlockedModules: [1], moduleProgress: {} }; });
  return { name: 'Dev Preview', courses: all };
}
