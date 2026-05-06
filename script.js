// ============================================================
// ADITYA SARIKAR — PORTFOLIO
// script.js — All interactivity
// ============================================================


// ===== 1. THEME TOGGLE (Dark / Light Mode) =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

// Load saved theme from localStorage (default: dark)
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  // Sun icon when dark (click to go light), Moon icon when light (click to go dark)
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}


// ===== 2. MOBILE HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu when any nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});


// ===== 3. NAVBAR: SCROLL SHADOW + ACTIVE LINK HIGHLIGHT =====
const navbar    = document.getElementById('navbar');
const sections  = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', handleNavScroll, { passive: true });

function handleNavScroll() {
  // Add shadow when page is scrolled
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Highlight the nav link matching the current visible section
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 90) {
      current = section.getAttribute('id');
    }
  });
  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}


// ===== 4. SCROLL REVEAL ANIMATIONS (IntersectionObserver) =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Unobserve after animating — no need to re-trigger
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

// Observe all elements with .reveal or .reveal-right class
document.querySelectorAll('.reveal, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});


// ===== 5. LIGHTBOX for Gallery =====
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

// Open lightbox on gallery item click
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    // Use data-src attribute, or fall back to the img src
    const src = item.dataset.src || item.querySelector('img')?.src;
    if (!src) return;
    lightboxImg.src = src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  });
});

// Close lightbox
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}
lightboxClose.addEventListener('click', closeLightbox);

// Click outside image to close
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Press Escape key to close
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});


// ===== 6. CONTACT FORM — Simulated Submission =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Basic validation
  if (!name || !email || !message) return;

  // Simulate sending (replace with Formspree/EmailJS for real email delivery)
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  setTimeout(() => {
    formSuccess.classList.add('show');
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';

    // Hide success message after 5 seconds
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1200);
});


// ===== 7. SMOOTH SCROLL for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    const target   = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});


// ===== 8. NAVBAR HIDE ON SCROLL DOWN (mobile UX) =====
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  if (window.innerWidth > 900) return; // Only applies on mobile
  const currentY = window.scrollY;
  if (currentY > lastScrollY && currentY > 120) {
    navbar.style.transform = 'translateY(-100%)'; // Hide navbar when scrolling down
  } else {
    navbar.style.transform = 'translateY(0)';     // Show navbar when scrolling up
  }
  lastScrollY = currentY;
}, { passive: true });


// ===== CONSOLE SIGNATURE =====
console.log('%c🚀 Portfolio — Aditya Sarikar', 'color:#F59E0B;font-size:18px;font-weight:bold;');
console.log('%cBBA Student · Civic Tech Builder · AI Explorer 🇮🇳', 'color:#888;font-size:12px;');
