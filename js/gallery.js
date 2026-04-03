/* ============================================================
   CASBAH ALGERIA — GALLERY JS
   gallery.js — Lightbox logic and image filtering
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Only initialize if we are on the gallery page
  if (document.querySelector('.gallery-grid')) {
    initGalleryFilter();
    initLightbox();
  }
});

/* ============================================================
   GALLERY FILTER
   ============================================================ */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active', 'bg-gold', 'text-ink'));
      filterBtns.forEach(b => b.classList.add('btn-ghost'));
      
      btn.classList.add('active', 'bg-gold', 'text-ink');
      btn.classList.remove('btn-ghost');

      const filterValue = btn.getAttribute('data-filter');

      // Filter items
      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          // Small timeout to allow display:block to apply before animating opacity
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300); // Matches CSS transition duration
        }
      });
    });
  });
}

/* ============================================================
   LIGHTBOX
   ============================================================ */
function initLightbox() {
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.classList.add('lightbox-overlay');
  
  // HTML Structure for Lightbox
  lightbox.innerHTML = `
    <div class="lightbox-content">
      <button class="lightbox-close" aria-label="Close">&times;</button>
      <div class="lightbox-image-container">
        <!-- Reusing the css gradient background instead of img tag since we use placeholders -->
        <div id="lightbox-image" class="lightbox-image-placeholder"></div>
      </div>
      <div class="lightbox-caption">
        <h3 id="lightbox-title-ar" class="text-arabic text-gold"></h3>
        <p id="lightbox-title-fr" class="text-white caption"></p>
      </div>
      <button class="lightbox-prev" aria-label="Previous">&#10094;</button>
      <button class="lightbox-next" aria-label="Next">&#10095;</button>
    </div>
  `;
  document.body.appendChild(lightbox);

  // Styling injected dynamically (or could be in components.css)
  const style = document.createElement('style');
  style.textContent = `
    .lightbox-overlay {
      position: fixed;
      inset: 0;
      background: rgba(26, 18, 8, 0.95);
      z-index: var(--z-modal, 300);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
      backdrop-filter: blur(5px);
    }
    .lightbox-overlay.active {
      opacity: 1;
      pointer-events: auto;
    }
    .lightbox-content {
      position: relative;
      width: 90%;
      max-width: 1000px;
      height: 80vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .lightbox-image-container {
      width: 100%;
      height: 100%;
      max-height: 70vh;
      border-radius: var(--border-radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-lg);
    }
    .lightbox-image-placeholder {
      width: 100%;
      height: 100%;
      background: var(--casbah-blue);
    }
    .lightbox-caption {
      text-align: center;
      margin-top: var(--space-lg);
      width: 100%;
    }
    .lightbox-close {
      position: absolute;
      top: -40px;
      right: 0;
      font-size: 2rem;
      color: var(--ivory);
      background: none;
      border: none;
      cursor: pointer;
      transition: color 0.2s;
    }
    .lightbox-close:hover { color: var(--gold); }
    .lightbox-prev, .lightbox-next {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(26, 18, 8, 0.5);
      color: var(--ivory);
      border: 1px solid var(--gold);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      font-size: 1.5rem;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .lightbox-prev:hover, .lightbox-next:hover {
      background: var(--gold);
      color: var(--ink);
    }
    .lightbox-prev { left: -60px; }
    .lightbox-next { right: -60px; }
    
    @media (max-width: 768px) {
      .lightbox-prev { left: 10px; }
      .lightbox-next { right: 10px; }
      .lightbox-close { top: -30px; right: 10px; }
    }
  `;
  document.head.appendChild(style);

  // Logic variables
  let currentItems = [];
  let currentIndex = 0;
  
  const lbOverlay = document.getElementById('lightbox');
  const lbImage = document.getElementById('lightbox-image');
  const lbTitleAr = document.getElementById('lightbox-title-ar');
  const lbTitleFr = document.getElementById('lightbox-title-fr');
  
  // Event listeners for gallery items
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      // Find visible items logic for next/prev
      currentItems = Array.from(document.querySelectorAll('.gallery-item')).filter(el => el.style.display !== 'none');
      currentIndex = currentItems.indexOf(item);
      updateLightboxContent();
      openLightbox();
    });
  });

  // Controls
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);
  
  // Close on outside click
  lbOverlay.addEventListener('click', (e) => {
    if (e.target === lbOverlay || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lbOverlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

  function updateLightboxContent() {
    const item = currentItems[currentIndex];
    
    // Extract data from the item
    // Getting gradient class
    const placeholderClasses = Array.from(item.querySelector('.arch-image').classList);
    const bgClass = placeholderClasses.find(c => c.startsWith('placeholder-')) || 'placeholder-arch';
    
    // Reset background and apply new gradient class
    lbImage.className = 'lightbox-image-placeholder ' + bgClass;
    
    // Set titles
    const titleAr = item.querySelector('.gallery-overlay-ar').textContent;
    const titleFr = item.querySelector('.gallery-overlay-fr').textContent;
    
    lbTitleAr.textContent = titleAr;
    lbTitleFr.textContent = titleFr;
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % currentItems.length;
    updateLightboxContent();
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + currentItems.length) % currentItems.length;
    updateLightboxContent();
  }

  function openLightbox() {
    lbOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lbOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}
