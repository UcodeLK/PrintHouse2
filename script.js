/* Shared navigation JS for all pages */
'use strict';

// --- NAV SCROLL ---
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});
nav.classList.toggle('scrolled', window.scrollY > 50);

// --- HAMBURGER ---
const ham = document.querySelector('.nav-ham');
const navLinks = document.querySelector('.nav-links');
ham?.addEventListener('click', () => {
  ham.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    ham.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// --- REVEAL ON SCROLL ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// --- COUNTER ---
function animateCount(el) {
  const target = +el.dataset.target;
  const dur = 1800;
  const start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor(p * p * target); // ease-in
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  };
  requestAnimationFrame(tick);
}
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(animateCount);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.stat-strip').forEach(el => counterObserver.observe(el));

// --- ACTIVE NAV LINK ---
(function() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();

// --- FORM SUBMIT (demo) ---
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const success = form.nextElementSibling;
    const origText = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = origText;
      btn.disabled = false;
      form.reset();
      if (success?.classList.contains('form-success')) {
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 5000);
      }
    }, 1400);
  });
});

// --- PAPER QUALITY DROPDOWN (quotation page) ---
const paperData = {
  'Art Paper':  ['90 GSM Glossy','100 GSM Glossy','100 GSM Matt','120 GSM Glossy','120 GSM Matt','150 GSM Glossy','150 GSM Matt'],
  'Bank Paper': ['60 GSM','70 GSM','80 GSM','90 GSM','100 GSM','120 GSM'],
  'Art Board':  ['230 GSM Glossy','310 GSM Glossy','360 GSM Glossy'],
  'Box Board':  ['250 GSM Gray Back','250 GSM White Back','350 GSM Gray Back','350 GSM White Back'],
  'Sticker':    ['Type No.1','Type No.2'],
};
const paperSel = document.getElementById('paper');
const qualitySel = document.getElementById('paperquality');
if (paperSel && qualitySel) {
  paperSel.addEventListener('change', () => {
    const opts = paperData[paperSel.value] || [];
    qualitySel.innerHTML = '<option value="">Select quality…</option>' +
      opts.map(o => `<option>${o}</option>`).join('');
  });
}
