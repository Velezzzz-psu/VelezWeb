// =============================================
// NAVBAR — scrolled state + active link sync
// =============================================
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);

  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}, { passive: true });

// =============================================
// HAMBURGER MENU
// =============================================
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

navLinksEl.addEventListener('click', e => {
  if (e.target.classList.contains('nav-link') || e.target.closest('.nav-link')) {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  }
});

// =============================================
// SCROLL REVEAL
// =============================================
const reveals = document.querySelectorAll('.reveal');

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

reveals.forEach(el => revealObs.observe(el));

// =============================================
// IMAGE MODAL
// =============================================
const modalWrap  = document.getElementById('modalOverlay');
const modalImg   = document.getElementById('modalImg');
const modalCap   = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');

function openModal(src, alt, title) {
  modalImg.src = src;
  modalImg.alt = alt;
  modalCap.textContent = title;
  modalWrap.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalWrap.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { modalImg.src = ''; }, 280);
}

// Click on any project image wrapper
document.querySelectorAll('.pcard-img-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    const img = wrap.querySelector('.clickable-img');
    if (img && img.complete && img.naturalWidth > 0) {
      openModal(img.src, img.alt, img.dataset.title || img.alt);
    }
  });
});

modalClose.addEventListener('click', closeModal);
modalWrap.addEventListener('click', e => { if (e.target === modalWrap) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// =============================================
// CONTACT FORM
// =============================================
const form    = document.getElementById('contactForm');
const formOk  = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();

  const name    = form.senderName.value.trim();
  const email   = form.senderEmail.value.trim();
  const message = form.senderMessage.value.trim();

  if (!name || !email || !message) return;

  formOk.classList.add('show');
  form.reset();

  setTimeout(() => formOk.classList.remove('show'), 6000);
});
