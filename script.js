// ==========================================
// Typing Effect
// ==========================================
const roles = ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Problem Solver'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const el = document.querySelector('.typing-text');
  if (!el) return;

  const current = roles[roleIndex];

  if (isDeleting) {
    el.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    el.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeEffect, delay);
}

// ==========================================
// Mobile Hamburger Menu
// ==========================================
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    }
  });
}

// ==========================================
// Active Nav Highlighting on Scroll
// ==========================================
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function update() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ==========================================
// Smooth Scrolling
// ==========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const navHeight = document.querySelector('.navbar')?.offsetHeight || 70;
      const top = target.offsetTop - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ==========================================
// Scroll Reveal Animations
// ==========================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

// ==========================================
// Dark / Light Mode Toggle
// ==========================================
function initThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('portfolio-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  }
  updateToggleIcon(toggle);

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateToggleIcon(toggle);
  });
}

function updateToggleIcon(toggle) {
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  toggle.textContent = isDark ? '☀️' : '🌙';
}

// ==========================================
// Back to Top Button
// ==========================================
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================
// Navbar Scroll Effect
// ==========================================
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ==========================================
// Contact Form Validation
// ==========================================
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    form.querySelectorAll('.form-error').forEach(el => el.remove());
    let valid = true;

    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const subject = form.querySelector('[name="subject"]');
    const message = form.querySelector('[name="message"]');

    if (!name.value.trim()) {
      showFieldError(name, 'Name is required');
      valid = false;
    }
    if (!email.value.trim()) {
      showFieldError(email, 'Email is required');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showFieldError(email, 'Please enter a valid email');
      valid = false;
    }
    if (!subject.value.trim()) {
      showFieldError(subject, 'Subject is required');
      valid = false;
    }
    if (!message.value.trim()) {
      showFieldError(message, 'Message is required');
      valid = false;
    }

    if (!valid) return;

    showToast('Form submitted! (Note: Connect a backend to send emails)', 'success');
    form.reset();
  });
}

function showFieldError(field, msg) {
  const err = document.createElement('div');
  err.className = 'form-error';
  err.textContent = msg;
  field.parentNode.appendChild(err);
  field.classList.add('error');
  field.addEventListener('input', () => {
    field.classList.remove('error');
    const existing = field.parentNode.querySelector('.form-error');
    if (existing) existing.remove();
  }, { once: true });
}

// ==========================================
// Toast Notifications
// ==========================================
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ==========================================
// Staggered Animation Delays
// ==========================================
function initStaggeredAnimations() {
  document.querySelectorAll('.skill-tag').forEach((el, i) => {
    el.style.animationDelay = (i * 0.05) + 's';
  });
  document.querySelectorAll('.project-card').forEach((el, i) => {
    el.style.animationDelay = (i * 0.1) + 's';
  });
  document.querySelectorAll('.cert-card').forEach((el, i) => {
    el.style.animationDelay = (i * 0.08) + 's';
  });
}

// ==========================================
// Initialize Everything
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  typeEffect();
  initHamburger();
  initActiveNav();
  initSmoothScroll();
  initScrollReveal();
  initThemeToggle();
  initBackToTop();
  initNavbarScroll();
  initContactForm();
  initStaggeredAnimations();
});
