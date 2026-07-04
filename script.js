/* ==========================================================================
   DIVYA J — PORTFOLIO SCRIPT
   Sections: 0. Loading screen  1. Navbar scroll/active-link  2. Mobile menu
             3. Theme toggle  4. Typing animation  5. Scroll reveal
             6. Stat counters  7. Skill bar animation  8. Back to top
             9. Contact form  10. Footer year  11. Custom cursor
             12. Particle background  13. Project card tilt/glare
             14. Magnetic buttons  15. Timeline scroll progress
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

/* ----------------------------------------------------------------- */
/* 0. LOADING SCREEN — fake but smooth progress, hides on window load */
/* ----------------------------------------------------------------- */
(function initLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  const text = document.getElementById('loaderText');
  document.body.classList.add('loading');

  let progress = 0;
  const tick = setInterval(() => {
    // Ease toward 90% while waiting for the real 'load' event, then jump to 100%
    progress += (90 - progress) * 0.12 + 0.5;
    if (progress > 90) progress = 90;
    fill.style.width = `${progress}%`;
    text.textContent = `Loading ${Math.round(progress)}%`;
  }, 120);

  window.addEventListener('load', () => {
    clearInterval(tick);
    fill.style.width = '100%';
    text.textContent = 'Loading 100%';
    setTimeout(() => {
      loader.classList.add('loader-hidden');
      document.body.classList.remove('loading');
    }, 350);
  });
})();

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------------- */
  /* 1. NAVBAR — add background on scroll + highlight active section    */
  /* ----------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }

  function handleActiveLink() {
    let current = '';
    const offset = 120;
    sections.forEach(section => {
      const top = section.offsetTop - offset;
      if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    handleActiveLink();
    toggleBackToTop();
  });
  handleNavbarScroll();

  /* ----------------------------------------------------------------- */
  /* 2. MOBILE MENU                                                      */
  /* ----------------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksList.classList.toggle('open');
  });

  // Close mobile menu when a link is tapped
  navLinksList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinksList.classList.remove('open');
    });
  });

  /* ----------------------------------------------------------------- */
  /* 3. DARK / LIGHT THEME TOGGLE — persists for the session             */
  /* ----------------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  // Default to dark theme; switch to whatever the user last picked this session
  let currentTheme = 'dark';
  root.setAttribute('data-theme', currentTheme);

  themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', currentTheme);
  });

  /* ----------------------------------------------------------------- */
  /* 4. TYPING ANIMATION — hero tagline cycles through roles             */
  /* ----------------------------------------------------------------- */
  const typedTextEl = document.getElementById('typedText');
  const phrases = [
    'Aspiring Software Engineer',
    'Full-Stack Developer',
    'CSE Graduate',
    'Problem Solver'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedTextEl.textContent = currentPhrase.substring(0, charIndex);

    let delay = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1400; // pause at full phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(typeLoop, delay);
  }
  typeLoop();

  /* ----------------------------------------------------------------- */
  /* 5. SCROLL REVEAL — IntersectionObserver adds .active on entry       */
  /* ----------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ----------------------------------------------------------------- */
  /* 6. ANIMATED STAT COUNTERS                                           */
  /* ----------------------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNumbers.forEach(animateCount);
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const statsStrip = document.querySelector('.stats-strip');
  if (statsStrip) statsObserver.observe(statsStrip);

  /* ----------------------------------------------------------------- */
  /* 7. SKILL BAR ANIMATION — fills width when scrolled into view        */
  /* ----------------------------------------------------------------- */
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = `${entry.target.dataset.level}%`;
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillFills.forEach(fill => skillObserver.observe(fill));

  /* ----------------------------------------------------------------- */
  /* 8. BACK TO TOP BUTTON                                                */
  /* ----------------------------------------------------------------- */
  const backToTopBtn = document.getElementById('backToTop');

  function toggleBackToTop() {
    backToTopBtn.classList.toggle('visible', window.scrollY > 480);
  }

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ----------------------------------------------------------------- */
  /* 9. CONTACT FORM — client-side validation (no backend wired up)      */
  /* ----------------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formSuccess = document.getElementById('formSuccess');

  function setError(input, errorEl, message) {
    input.classList.toggle('invalid', Boolean(message));
    errorEl.textContent = message || '';
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateForm() {
    let valid = true;

    if (nameInput.value.trim().length < 2) {
      setError(nameInput, document.getElementById('nameError'), 'Please enter your name.');
      valid = false;
    } else {
      setError(nameInput, document.getElementById('nameError'), '');
    }

    if (!isValidEmail(emailInput.value.trim())) {
      setError(emailInput, document.getElementById('emailError'), 'Please enter a valid email address.');
      valid = false;
    } else {
      setError(emailInput, document.getElementById('emailError'), '');
    }

    if (messageInput.value.trim().length < 10) {
      setError(messageInput, document.getElementById('messageError'), 'Message should be at least 10 characters.');
      valid = false;
    } else {
      setError(messageInput, document.getElementById('messageError'), '');
    }

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.textContent = '';

    if (!validateForm()) return;

    // NOTE: There is no backend wired up. To actually send messages,
    // connect this to a service like Formspree, EmailJS, or your own API,
    // then replace this block with the real submission call.
    formSuccess.textContent = "Thanks! Your message looks good — connect a backend (e.g. Formspree/EmailJS) to actually send it.";
    form.reset();
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => el.classList.remove('invalid'));
  });

  /* ----------------------------------------------------------------- */
  /* 10. FOOTER — current year                                           */
  /* ----------------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ----------------------------------------------------------------- */
  /* 11. CUSTOM CURSOR — dot + lagging ring, desktop pointer devices only */
  /* ----------------------------------------------------------------- */
  if (!isTouchDevice) {
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    document.body.classList.add('has-custom-cursor');

    let mouseX = 0, mouseY = 0;   // real pointer position
    let ringX = 0, ringY = 0;     // eased ring position

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      cursorDot.classList.add('visible');
      cursorRing.classList.add('visible');
    });

    window.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('visible');
      cursorRing.classList.remove('visible');
    });

    // Ring eases toward the pointer for a smooth trailing feel
    function animateRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Enlarge the ring over interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .glass-card, input, textarea');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('cursor-hover'));
    });
  }

  /* ----------------------------------------------------------------- */
  /* 12. PARTICLE BACKGROUND — lightweight constellation canvas in hero  */
  /* ----------------------------------------------------------------- */
  (function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const hero = document.getElementById('hero');

    let width, height, particles;
    const isMobile = window.innerWidth < 768;
    const particleCount = prefersReducedMotion ? 0 : (isMobile ? 35 : 70);
    const linkDistance = 130;
    const pointer = { x: null, y: null };

    function resize() {
      width = canvas.width = hero.offsetWidth;
      height = canvas.height = hero.offsetHeight;
    }

    function createParticles() {
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      // Update + draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Gentle attraction toward the pointer
        if (pointer.x !== null) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            p.x -= dx * 0.0025;
            p.y -= dy * 0.0025;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(168, 148, 247, 0.55)';
        ctx.fill();
      });

      // Connect nearby particles with faint lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.16 * (1 - dist / linkDistance)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(step);
    }

    if (particleCount > 0) {
      resize();
      createParticles();
      requestAnimationFrame(step);

      window.addEventListener('resize', () => { resize(); createParticles(); });
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      });
      hero.addEventListener('mouseleave', () => { pointer.x = null; pointer.y = null; });
    }
  })();

  /* ----------------------------------------------------------------- */
  /* 13. PROJECT CARD 3D TILT + CURSOR GLARE                             */
  /* ----------------------------------------------------------------- */
  if (!isTouchDevice && !prefersReducedMotion) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;   // 0 → 1
        const relY = (e.clientY - rect.top) / rect.height;   // 0 → 1

        const rotateY = (relX - 0.5) * 10;  // left/right tilt
        const rotateX = (0.5 - relY) * 10;  // up/down tilt

        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        card.style.setProperty('--glare-x', `${relX * 100}%`);
        card.style.setProperty('--glare-y', `${relY * 100}%`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------------- */
  /* 14. MAGNETIC BUTTONS — subtle pull toward the cursor                */
  /* ----------------------------------------------------------------- */
  if (!isTouchDevice && !prefersReducedMotion) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${relX * 0.25}px, ${relY * 0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------------- */
  /* 15. TIMELINE — progress line grows as the section scrolls into view */
  /* ----------------------------------------------------------------- */
  const timeline = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timelineProgress');

  if (timeline && timelineProgress) {
    function updateTimelineProgress() {
      const rect = timeline.getBoundingClientRect();
      const viewportH = window.innerHeight;

      // Progress goes from 0 (top of timeline entering viewport bottom)
      // to 1 (bottom of timeline reaching viewport middle)
      const start = viewportH * 0.85;
      const end = viewportH * 0.4;
      const total = rect.height + start;
      const scrolled = start - rect.top;

      let progress = scrolled / (total - end);
      progress = Math.max(0, Math.min(1, progress));
      timelineProgress.style.height = `${progress * 100}%`;
    }

    window.addEventListener('scroll', updateTimelineProgress);
    window.addEventListener('resize', updateTimelineProgress);
    updateTimelineProgress();
  }
  emailjs.init("aTCZSDD5Z8tRdOjLH");

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_x7a5rf9",
        "template_zt7q3ds",
        this
    )
    .then(function () {
        document.getElementById("formSuccess").innerHTML = "✅ Message sent successfully!";
        document.getElementById("contactForm").reset();
    })
    .catch(function (error) {
        document.getElementById("formSuccess").innerHTML = "❌ Failed to send message.";
        console.log(error);
    });
});

});
