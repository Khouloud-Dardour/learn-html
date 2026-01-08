// script.js — minimal interactions: mobile nav, scroll reveal, form handling

document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile nav toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navList.style.display = expanded ? '' : 'flex';
      navList.style.flexDirection = 'column';
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
        // close mobile nav
        if (window.innerWidth <= 800 && navList) { navList.style.display = ''; navToggle.setAttribute('aria-expanded','false'); }
      }
    });
  });

  // IntersectionObserver for reveal animations and active nav state
  const sections = document.querySelectorAll('section');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // set active nav link
        const id = entry.target.id;
        if (id) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
        }
      }
    });
  }, {threshold: 0.18});
  sections.forEach(s => { s.classList.add('reveal'); io.observe(s); });

  // Form handling: simple validation and success message
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      let valid = true;
      // basic checks
      if (!email.value || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
        valid = false; email.nextElementSibling.textContent = 'Please enter a valid email.';
      } else { email.nextElementSibling.textContent = ''; }
      if (!message.value || message.value.trim().length < 8) {
        valid = false; message.nextElementSibling.textContent = 'Message must be at least 8 characters.';
      } else { message.nextElementSibling.textContent = ''; }

      if (valid) {
        // show success message (demo only)
        success.style.display = 'block';
        success.setAttribute('aria-hidden','false');
        form.reset();
        setTimeout(() => { success.style.display = 'none'; success.setAttribute('aria-hidden','true'); }, 4000);
      }
    });
  }

  // keyboard accessibility: close mobile nav on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.innerWidth <= 800) {
      if (navList) { navList.style.display = ''; }
      if (navToggle) { navToggle.setAttribute('aria-expanded','false'); }
    }
  });
});
