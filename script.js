/* =========================================
   PORTFOLIO — script.js
   Dulsara Denegama | Fullstack Developer
   ========================================= */

'use strict';

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');

const handleNavScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
};

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

/* ---- MOBILE NAV TOGGLE ---- */
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ---- SCROLL REVEAL ---- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const delay = siblings.indexOf(entry.target) * 80;

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---- TYPEWRITER ---- */
const typewriterEl = document.getElementById('typewriter');
const phrases = [
  'Fullstack Developer.',
  'React Enthusiast.',
  'API Architect.',
  'Open Source Lover.',
  'UI/UX Fanatic.',
];

let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
let typingPaused = false;

const TYPE_SPEED   = 80;
const DELETE_SPEED = 40;
const PAUSE_AFTER  = 2000;
const PAUSE_BEFORE = 300;

function type() {
  if (typingPaused) return;

  const current = phrases[phraseIdx];

  if (!deleting) {
    typewriterEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      typingPaused = true;
      setTimeout(() => {
        typingPaused = false;
        deleting = true;
        requestAnimationFrame(tick);
      }, PAUSE_AFTER);
      return;
    }
  } else {
    typewriterEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingPaused = true;
      setTimeout(() => {
        typingPaused = false;
        requestAnimationFrame(tick);
      }, PAUSE_BEFORE);
      return;
    }
  }

  requestAnimationFrame(tick);
}

let lastTime = 0;
function tick(timestamp = 0) {
  const speed = deleting ? DELETE_SPEED : TYPE_SPEED;
  if (timestamp - lastTime >= speed) {
    lastTime = timestamp;
    type();
  } else {
    requestAnimationFrame(tick);
  }
}

requestAnimationFrame(tick);

/* ---- COUNTER ANIMATION ---- */
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

function animateCounter(el, target) {
  const duration = 1500;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }

  requestAnimationFrame(update);
}

/* ---- ACTIVE NAV LINK ---- */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--nav-h').trim()} 0px -50% 0px` }
);

sections.forEach(sec => sectionObserver.observe(sec));

/* ---- CONTACT FORM ---- */
const contactForm   = document.getElementById('contact-form');
const formStatus    = document.getElementById('form-status');
const formSubmitBtn = document.getElementById('form-submit');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.querySelectorAll('input, textarea').forEach(field => {
      field.reportValidity();
    });
    return;
  }

  formSubmitBtn.disabled = true;
  formSubmitBtn.textContent = 'Sending…';
  formStatus.textContent = '';

  // Simulate async send (replace with your form service, e.g. Formspree)
  await new Promise(resolve => setTimeout(resolve, 1200));

  formStatus.textContent = '✅ Message sent! I\'ll be in touch soon.';
  formStatus.style.color = '#22c55e';
  contactForm.reset();

  formSubmitBtn.disabled = false;
  formSubmitBtn.innerHTML = `Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
});

/* ---- CURSOR GLOW EFFECT ---- */
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  pointer-events: none;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, hsla(258,90%,66%,0.06) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  z-index: 0;
  transition: opacity 0.3s;
  top: 0;
  left: 0;
`;
document.body.appendChild(glow);

let cursorX = 0, cursorY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
});

function animateGlow() {
  glowX += (cursorX - glowX) * 0.08;
  glowY += (cursorY - glowY) * 0.08;
  glow.style.left = glowX + 'px';
  glow.style.top  = glowY + 'px';
  requestAnimationFrame(animateGlow);
}

// Only enable on non-touch devices
if (window.matchMedia('(hover: hover)').matches) {
  animateGlow();
} else {
  glow.style.display = 'none';
}

/* ---- PROJECT CARD TILT ---- */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) *  4;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    }
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ---- SKILL TAG HOVER RIPPLE ---- */
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: white;
      opacity: 0.3;
      pointer-events: none;
      width: 60px;
      height: 60px;
      transform: translate(-50%, -50%) scale(0);
      animation: ripple-anim 0.5s ease-out forwards;
    `;
    const rect = tag.getBoundingClientRect();
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top  = (e.clientY - rect.top)  + 'px';

    tag.style.position = 'relative';
    tag.style.overflow = 'hidden';
    tag.appendChild(ripple);

    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// Inject ripple keyframes
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple-anim {
    to { transform: translate(-50%, -50%) scale(3); opacity: 0; }
  }
  .nav-link.active {
    color: var(--accent-2) !important;
  }
  .nav-link.active::after {
    width: 100% !important;
  }
`;
document.head.appendChild(rippleStyle);
