// =============================================
// NAVBAR — scroll state + active link tracking
// =============================================
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}, { passive: true });

// =============================================
// HAMBURGER MENU
// =============================================
const hamburger   = document.getElementById('hamburger');
const navLinksEl  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// Close mobile menu when any nav link is tapped
navLinksEl.addEventListener('click', e => {
  if (e.target.classList.contains('nav-link')) {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  }
});

// =============================================
// SCROLL REVEAL (IntersectionObserver)
// =============================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// =============================================
// PROJECT IMAGE MODAL / LIGHTBOX
// =============================================
const modalOverlay = document.getElementById('modalOverlay');
const modalImg     = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const modalClose   = document.getElementById('modalClose');

function openModal(src, alt, title) {
  modalImg.src     = src;
  modalImg.alt     = alt;
  modalCaption.textContent = title;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
  // Clear src after transition so closed state is clean
  setTimeout(() => { modalImg.src = ''; }, 320);
}

// Click on project image wrapper to open modal
document.querySelectorAll('.project-img-wrapper').forEach(wrapper => {
  wrapper.addEventListener('click', () => {
    const img = wrapper.querySelector('.clickable-img');
    // Only open if the image actually loaded (naturalWidth > 0)
    if (img && img.complete && img.naturalWidth > 0) {
      openModal(img.src, img.alt, img.dataset.title || img.alt);
    }
  });
});

// Close via X button
modalClose.addEventListener('click', closeModal);

// Close by clicking outside the image box
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

// Close with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// =============================================
// CONTACT FORM — prevent reload, show success
// =============================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const name    = contactForm.senderName.value.trim();
  const email   = contactForm.senderEmail.value.trim();
  const message = contactForm.senderMessage.value.trim();

  if (!name || !email || !message) return;

  formSuccess.classList.add('show');
  contactForm.reset();

  setTimeout(() => formSuccess.classList.remove('show'), 6000);
});
