/* ============================================================
   CASBAH ALGERIA — ANIMATIONS JS
   animations.js — Page load stagger, scroll parallax, hero text
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeroTextAnimation();
  initParallax();
  initAccordion();
});

/* ============================================================
   HERO TEXT ANIMATION (Word by Word — preserves Arabic ligatures)
   ============================================================ */
function initHeroTextAnimation() {
  const titles = document.querySelectorAll('.hero-title-animate');

  titles.forEach(title => {
    const text = title.textContent.trim();
    title.textContent = ''; // Clear original

    // Split by word (space) to keep Arabic letters connected
    const words = text.split(/\s+/);
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.textContent = word;
      span.classList.add('anim-letter');
      // Stagger each whole word by 200ms
      span.style.animationDelay = `${(i * 0.2) + 0.3}s`;
      span.style.display = 'inline-block';
      title.appendChild(span);

      // Add space between words
      if (i < words.length - 1) {
        title.appendChild(document.createTextNode(' '));
      }
    });
  });
}

/* ============================================================
   PARALLAX EFFECTS
   ============================================================ */
function initParallax() {
  const parallaxElements = document.querySelectorAll('.parallax');
  
  if (!parallaxElements.length) return;

  // Optimize scroll rendering using requestAnimationFrame
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        applyParallax();
        ticking = false;
      });
      ticking = true;
    }
  });

  function applyParallax() {
    const scrollY = window.scrollY;
    
    parallaxElements.forEach(el => {
      // Get custom speed or default to 0.2
      const speed = parseFloat(el.getAttribute('data-speed')) || 0.2;
      
      // Calculate offset based on scroll position
      const yPos = -(scrollY * speed);
      
      // Keep within bounds to avoid infinite transform issues
      if (scrollY < window.innerHeight * 1.5) {
        el.style.transform = `translateY(${yPos}px)`;
      }
    });
  }
}

/* ============================================================
   ACCORDION LOGIC (Arts Page techniques)
   ============================================================ */
function initAccordion() {
  const headers = document.querySelectorAll('.accordion-header');
  
  headers.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all other accordions in the same group (optional, depends on preference)
      const group = item.closest('.accordion-group');
      if (group) {
        group.querySelectorAll('.accordion-item').forEach(el => {
          el.classList.remove('active');
        });
      }
      
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  });
}
