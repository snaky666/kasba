/* ============================================================
   CASBAH ALGERIA — MAIN JS
   main.js — Global script: Nav, ScrollSpy, IntersectionObserver
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initIntersectionObserver();
  initLanguageToggle();
  initFlipCardTouch();
  initTourismVisitorInfo();
});

/* ============================================================
   FIX PARALLAX — Disable on mobile for performance
   ============================================================ */
const isTouchDevice = () => window.matchMedia('(hover: none)').matches;

/* ============================================================
   NAVIGATION & SCROLL SPY
   ============================================================ */
function initNavbar() {
  // Highlight active link based on current URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navItems = document.querySelectorAll('.nav-items-desktop .nav-item, .mobile-nav-links .nav-item');
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPath) {
      item.classList.add('active');
    }
  });

  // Navbar shrink on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.height = '60px';
      navbar.style.background = 'var(--overlay-blue)';
      navbar.style.backdropFilter = 'blur(10px)';
    } else {
      navbar.style.height = 'var(--nav-height)';
      navbar.style.background = 'var(--casbah-blue)';
      navbar.style.backdropFilter = 'none';
    }
  });
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const overlay = document.querySelector('.mobile-nav-overlay');
  
  if (!menuBtn || !overlay) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  function openMenu() {
    menuBtn.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  }

  function closeMenu() {
    menuBtn.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Close when clicking a link
  const links = overlay.querySelectorAll('.nav-item');
  links.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ============================================================
   INTERSECTION OBSERVER (Scroll Reveals)
   ============================================================ */
function initIntersectionObserver() {
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        
        // Custom handling for section titles (golden line drawing)
        if (entry.target.classList.contains('section-title-wrap')) {
          const title = entry.target.querySelector('h2');
          if (title) title.classList.add('line-revealed');
        }

        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Targets to observe
  const targets = document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-left, .reveal-right, .fade-in, .section-title-wrap');
  
  targets.forEach(target => {
    observer.observe(target);
  });
}

/* ============================================================
   LANGUAGE TOGGLE (Visual Only)
   ============================================================ */
function initLanguageToggle() {
  const toggles = document.querySelectorAll('.lang-toggle');
  toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const spans = toggle.querySelectorAll('span');
      spans.forEach(span => {
        span.classList.toggle('active-lang');
      });
      // In a real app, this would trigger a language switch
      // Here it just toggles the visual state for demo purposes
    });
  });
}

/* ============================================================
   FLIP CARD TOUCH SUPPORT (Cuisine page)
   ============================================================ */
function initFlipCardTouch() {
  const flipCards = document.querySelectorAll('.flip-card-container');
  if (!flipCards.length) return;

  flipCards.forEach(card => {
    card.addEventListener('click', () => {
      const inner = card.querySelector('.flip-card-inner');
      if (!inner) return;
      inner.classList.toggle('flipped');
    });
  });
}

/* ============================================================
   TOURISM VISITOR INFO — Make responsive
   ============================================================ */
function initTourismVisitorInfo() {
  // Nothing special needed; handled by CSS flex-wrap
}
