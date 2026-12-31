/**
 * KARTHIKEYAN E — PORTFOLIO JAVASCRIPT
 * Features:
 *  - Typing animation (hero role)
 *  - Scroll-triggered reveal (IntersectionObserver, staggered)
 *  - Sticky navbar with scroll class + active link highlight
 *  - Mobile hamburger menu
 *  - Contact form → mailto fallback
 *  - Back-to-top button
 *  - Smooth scroll
 *  - Stat counter animation
 */

'use strict';

/* ===== TYPING ANIMATION ===== */
(function initTyping() {
  const roles = [
    'Python Full Stack Developer',
    'React.js + FastAPI Builder',
    'GenAI Engineer',
    'Freelance Developer',
    'Open to Opportunities'
  ];

  const el = document.getElementById('typedRole');
  if (!el) return;

  let roleIndex   = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let isPaused    = false;

  const TYPING_SPEED   = 60;
  const DELETING_SPEED = 35;
  const PAUSE_AFTER    = 1800;
  const PAUSE_BEFORE   = 300;

  function tick() {
    const currentRole = roles[roleIndex];

    if (isPaused) return;

    if (!isDeleting) {
      // Type forward
      charIndex++;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        // Pause at full word
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
          tick();
        }, PAUSE_AFTER);
        return;
      }
      setTimeout(tick, TYPING_SPEED);
    } else {
      // Delete backward
      charIndex--;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
        isPaused   = true;
        setTimeout(() => {
          isPaused = false;
          tick();
        }, PAUSE_BEFORE);
        return;
      }
      setTimeout(tick, DELETING_SPEED);
    }
  }

  // Start after a short delay
  setTimeout(tick, 800);
})();


/* ===== NAVBAR: SCROLL CLASS + ACTIVE LINK HIGHLIGHT ===== */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (!navbar) return;

  // Add scrolled class
  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveSection();
  }

  // Highlight active section in nav
  function highlightActiveSection() {
    const scrollPos = window.scrollY + 100;

    let currentId = '';
    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load
})();


/* ===== HAMBURGER MENU ===== */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();


/* ===== SCROLL REVEAL (IntersectionObserver, staggered) ===== */
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger siblings within the same parent
        const parent    = entry.target.parentElement;
        const siblings  = parent ? Array.from(parent.querySelectorAll('.reveal:not(.visible)')) : [];
        const idx       = siblings.indexOf(entry.target);

        const delay = idx >= 0 ? Math.min(idx * 80, 400) : 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:   0.12,
    rootMargin: '0px 0px -48px 0px'
  });

  reveals.forEach(el => observer.observe(el));
})();


/* ===== STAT COUNTER ANIMATION ===== */
(function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el      = entry.target;
      const rawText = el.textContent.trim();
      const target  = parseInt(rawText.replace(/\D/g, ''), 10);
      const suffix  = rawText.replace(/[\d]/g, '');

      if (isNaN(target) || target === 0) return;

      const duration = 1000;
      const steps    = 40;
      const stepVal  = target / steps;
      let   current  = 0;
      let   step     = 0;

      const timer = setInterval(() => {
        step++;
        current = Math.min(Math.round(stepVal * step), target);
        el.textContent = current + suffix;

        if (current >= target) {
          clearInterval(timer);
          el.textContent = rawText; // restore exact original
        }
      }, duration / steps);

      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));
})();


/* ===== CONTACT FORM → MAILTO ===== */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = (document.getElementById('contactName')?.value    || '').trim();
    const email   = (document.getElementById('contactEmail')?.value   || '').trim();
    const subject = (document.getElementById('contactSubject')?.value || '').trim();
    const message = (document.getElementById('contactMessage')?.value || '').trim();

    if (!name || !email || !subject || !message) {
      showFormFeedback('Please fill in all fields.', 'error');
      return;
    }

    const to      = 'karthikeyan.eganathan@gmail.com';
    const subEnc  = encodeURIComponent(subject);
    const bodyEnc = encodeURIComponent(
      `Hi Karthikeyan,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`
    );

    const mailto = `mailto:${to}?subject=${subEnc}&body=${bodyEnc}`;
    window.location.href = mailto;

    showFormFeedback('Opening your email client… Thank you for reaching out!', 'success');
    setTimeout(() => form.reset(), 2000);
  });

  function showFormFeedback(text, type) {
    // Remove any existing feedback
    const existing = form.querySelector('.form-feedback');
    if (existing) existing.remove();

    const fb = document.createElement('div');
    fb.className = 'form-feedback';
    fb.textContent = text;
    fb.style.cssText = `
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 500;
      margin-top: -8px;
      border: 1px solid;
      ${type === 'success'
        ? 'background: rgba(16,185,129,0.1); border-color: #10b981; color: #10b981;'
        : 'background: rgba(239,68,68,0.1); border-color: #ef4444; color: #ef4444;'
      }
    `;
    form.appendChild(fb);
    setTimeout(() => fb.remove(), 4000);
  }
})();


/* ===== BACK TO TOP ===== */
(function initBackToTop() {
  // Inject the button
  const btn = document.createElement('button');
  btn.className   = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="18 15 12 9 6 15"/>
  </svg>`;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ===== SMOOTH SCROLL for anchor links ===== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
        10
      ) || 64;

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ===== HOVER GLOW on project & skill cards ===== */
(function initCardMouseGlow() {
  const cards = document.querySelectorAll('.project-card, .skill-card, .cert-card, .edu-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y     = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--mouse-x');
      card.style.removeProperty('--mouse-y');
    });
  });
})();


/* ===== ACTIVE NAV LINK on page load ===== */
(function setInitialActiveLink() {
  const hash = window.location.hash;
  if (hash) {
    const link = document.querySelector(`.nav-link[href="${hash}"]`);
    if (link) link.classList.add('active');
  }
})();
