/* =====================================================
   NKA MAKGOKA — Portfolio Script
   Chess Engineering Theme
===================================================== */

'use strict';

// ── Custom Cursor ──────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

if (cursor && cursorFollower) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower via requestAnimationFrame
  function animateCursor() {
    followerX += (mouseX - followerX) * 0.14;
    followerY += (mouseY - followerY) * 0.14;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover state on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .skill-card, .project-card');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
  });
}

// ── Chessboard Hero Grid ───────────────────────────
(function buildChessGrid() {
  const grid = document.getElementById('chess-grid');
  if (!grid) return;
  const cols = 16, rows = 10;
  const frag = document.createDocumentFragment();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement('div');
      cell.className = 'chess-cell';
      if ((r + c) % 2 !== 0) cell.style.background = 'transparent';
      frag.appendChild(cell);
    }
  }
  grid.appendChild(frag);
})();

// ── Knight Board Grid ──────────────────────────────
(function buildBoardGrid() {
  const grid = document.querySelector('.board-grid');
  if (!grid) return;
  const frag = document.createDocumentFragment();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const cell = document.createElement('div');
      cell.className = (r + c) % 2 === 0 ? 'board-cell-light' : 'board-cell-dark';
      frag.appendChild(cell);
    }
  }
  grid.appendChild(frag);
})();

// ── Mini Contact Board ─────────────────────────────
(function buildMiniBoard() {
  const board = document.getElementById('mini-board');
  if (!board) return;
  const frag = document.createDocumentFragment();
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 8; c++) {
      const cell = document.createElement('div');
      cell.className = (r + c) % 2 === 0 ? 'mb-light' : 'mb-dark';
      frag.appendChild(cell);
    }
  }
  board.appendChild(frag);
})();

// ── Navbar: Scroll effect + Active link ───────────
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: '-45% 0px -45% 0px' }
);

sections.forEach(s => navObserver.observe(s));

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ── Hamburger menu ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksMenu = document.getElementById('nav-links');

hamburger?.addEventListener('click', () => {
  const isOpen = navLinksMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);

  // Animate hamburger → ✕
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translateY(7px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

navLinksMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

// ── Typed text animation ───────────────────────────
const phrases = [
  'intelligent systems.',
  'Linux solutions.',
  'mainframe software.',
  'smart automation.',
  'scalable networks.',
  'the future.',
];

const typedEl = document.getElementById('typed');
let phraseIdx = 0, charIdx = 0, isDeleting = false;

function typeLoop() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 2000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 55 : 85);
}

typeLoop();

// ── Scroll Reveal Animations ───────────────────────
const revealEls = document.querySelectorAll(
  '.skill-card, .project-card, .about-content, .about-portrait, ' +
  '.contact-item, .contact-form, .stat-card, .contact-left, ' +
  '.timeline-card, .cert-card, .edu-item'
);

revealEls.forEach(el => el.classList.add('reveal'));

// Add stagger delays to skill and project cards
document.querySelectorAll('.skill-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});

document.querySelectorAll('.project-card').forEach((card, i) => {
  card.style.transitionDelay = `${(i % 3) * 80}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach(el => revealObserver.observe(el));

// ── Contact Form → EmailJS (sends to makgokagodcliff@gmail.com) ────
//
// SETUP — do this once (free, takes ~5 minutes):
// 1. Go to https://www.emailjs.com and create a free account
// 2. Dashboard → Email Services → Add New Service → Gmail
//    → authorize your Gmail → copy the Service ID  → paste below
// 3. Dashboard → Email Templates → Create New Template
//    Use these template variables:
//      From name:    {{from_name}}
//      From email:   {{from_email}}
//      Subject:      {{subject}}
//      Message:      {{message}}
//    Set "To email" to:  makgokagodcliff@gmail.com
//    Copy the Template ID → paste below
// 4. Dashboard → Account → copy your Public Key → paste below
// ─────────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. service_abc123
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. template_xyz789
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. aBcDeFgHiJkLmNoP

const contactForm = document.getElementById('contact-form');
const formNote    = document.getElementById('form-note');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const btn          = contactForm.querySelector('button[type="submit"]');
  const originalHTML = btn.innerHTML;

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Basic validation
  if (!name || !email || !subject || !message) {
    formNote.textContent = '⚠ Please fill in all fields.';
    formNote.style.color = '#f87171';
    return;
  }

  // Sending state
  btn.disabled = true;
  btn.innerHTML = '<span>Sending…</span><i class="fa-solid fa-spinner fa-spin"></i>';
  formNote.textContent = '';

  // Check if EmailJS has been configured
  if (
    EMAILJS_SERVICE_ID  === 'YOUR_SERVICE_ID' ||
    EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
    EMAILJS_PUBLIC_KEY  === 'YOUR_PUBLIC_KEY'
  ) {
    // Dev fallback: show setup reminder
    setTimeout(() => {
      formNote.innerHTML =
        '⚙ <strong>Setup required:</strong> Add your EmailJS Service ID, Template ID, and Public Key in script.js to enable sending.';
      formNote.style.color = '#fbbf24';
      btn.disabled   = false;
      btn.innerHTML  = originalHTML;
    }, 800);
    return;
  }

  try {
    // Send via EmailJS SDK (loaded in index.html)
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name:  name,
        from_email: email,
        subject:    subject,
        message:    message,
        to_email:   'makgokagodcliff@gmail.com',
      },
      EMAILJS_PUBLIC_KEY
    );

    // Success
    contactForm.reset();
    formNote.innerHTML = '✅ Message sent! Nka will get back to you soon.';
    formNote.style.color = '#6ea87a';
    btn.disabled  = false;
    btn.innerHTML = originalHTML;

    setTimeout(() => { formNote.textContent = ''; }, 7000);

  } catch (err) {
    console.error('EmailJS error:', err);
    formNote.textContent = '❌ Something went wrong. Please email directly: makgokagodcliff@gmail.com';
    formNote.style.color = '#f87171';
    btn.disabled  = false;
    btn.innerHTML = originalHTML;
  }
});

// ── Smooth parallax on hero knight ────────────────
const knightPiece = document.querySelector('.knight-piece');
if (knightPiece && window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    knightPiece.style.transform =
      `translateY(${Math.sin(Date.now() / 800) * 8}px) rotate(${dx * 3}deg)`;
  }, { passive: true });
}
