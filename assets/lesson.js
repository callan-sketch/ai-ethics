// Shared behaviour for every lesson page in the AI Ethics series.
// <body data-course="aiuncertainty"> gates the page to students who have paid for
// that course. <body data-course="any"> (the shared primer) opens for anyone who
// has paid for at least one course in the series.
import { loadFirebase, loadProfile } from './firebase-config.js';
import { COURSES } from './courses.js';
import { DEV_MODE, showDevBanner } from './devmode.js';

const required = document.body.dataset.course;
const loadingEl = document.getElementById('loadingScreen');

function reveal(){
  loadingEl.style.display = 'none';
  document.getElementById('pageContent').classList.add('ready');
  initPageBehaviour();
  document.dispatchEvent(new CustomEvent('lesson-ready'));
}

function fail(msg){
  loadingEl.innerHTML = `<span style="color:#c0432f;">${msg}</span>`;
}

function hasAccess(profile){
  const courses = profile.courses || {};
  if (required === 'any'){
    return COURSES.some(c => courses[c.id] && courses[c.id].paid);
  }
  return !!(courses[required] && courses[required].paid);
}

if (DEV_MODE){
  // Development mode: skip login and payment checks entirely.
  showDevBanner();
  reveal();
} else {
  try {
    const fb = await loadFirebase();
    fb.authMod.onAuthStateChanged(fb.auth, async (user) => {
      if (!user){ window.location.href = '../login.html'; return; }
      const profile = await loadProfile(fb, user.uid);
      if (!hasAccess(profile)){ window.location.href = '../dashboard.html'; return; }
      reveal();
    });
  } catch (err){
    console.error('Firebase failed to load:', err);
    fail('Something went wrong loading this lesson. Please refresh, or check your connection.');
  }
}

function initPageBehaviour(){
  const fill = document.getElementById('progressFill');
  const article = document.querySelector('article');
  function updateProgress(){
    const top = article.offsetTop, h = article.offsetHeight, win = window.innerHeight;
    const start = top - win * 0.3, end = top + h - win;
    const pct = Math.min(100, Math.max(0, ((window.scrollY - start) / (end - start)) * 100));
    fill.style.width = pct + '%';
  }
  const links = Array.from(document.querySelectorAll('[data-toc]'));
  const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  function updateTOC(){
    if (!sections.length) return;
    let current = sections[0];
    for (const s of sections){ if (s.getBoundingClientRect().top < 120) current = s; }
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
  }
  window.addEventListener('scroll', () => { updateProgress(); updateTOC(); }, { passive:true });
  updateProgress(); updateTOC();
}
