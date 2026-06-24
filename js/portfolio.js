/* ============================================
   PRADUMNAFX — VIDEO PORTFOLIO
   Filtering, Lightbox, Lazy loading
   ============================================ */

function initPortfolio() {
  // ── Filter System ──
  const filterBtns = document.querySelectorAll('.filter-btn');
  const videoCards = document.querySelectorAll('.video-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.filter;

      videoCards.forEach((card, i) => {
        const cardCategory = card.dataset.category;
        const shouldShow = category === 'all' || cardCategory === category;

        if (shouldShow) {
          card.classList.remove('hidden');
          gsap.fromTo(card, 
            { opacity: 0, scale: 0.9, y: 30 },
            { 
              opacity: 1, scale: 1, y: 0,
              duration: 0.5,
              delay: i * 0.05,
              ease: 'power3.out'
            }
          );
        } else {
          gsap.to(card, {
            opacity: 0,
            scale: 0.95,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => card.classList.add('hidden')
          });
        }
      });
    });
  });

  // ── Lightbox ──
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxVideoContainer = document.querySelector('.lightbox-video-container');

  videoCards.forEach(card => {
    card.addEventListener('click', () => {
      const videoSrc = card.dataset.video;
      const color = card.dataset.color || '#8B5CF6';

      if (lightboxVideoContainer && videoSrc) {
        // Inject video element dynamically
        lightboxVideoContainer.innerHTML = `
          <video src="${videoSrc}" controls autoplay style="width:100%; height:100%; object-fit:contain; border-radius:12px; box-shadow: 0 20px 40px rgba(0,0,0,0.5);"></video>
        `;
        // Add subtle background glow based on video theme color
        lightboxVideoContainer.style.background = `radial-gradient(circle at center, ${color}22 0%, transparent 70%)`;
      }

      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Pause Lenis
      if (window.lenisInstance) window.lenisInstance.stop();
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    
    // Remove video element to stop playback
    if (lightboxVideoContainer) {
      lightboxVideoContainer.innerHTML = '';
    }

    if (window.lenisInstance) window.lenisInstance.start();
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.querySelector('.lightbox-backdrop')?.addEventListener('click', closeLightbox);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('active')) {
      closeLightbox();
    }
  });

  // ── GSAP Scroll Reveal ──
  gsap.from('.portfolio-filters', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.portfolio-filters',
      start: 'top 85%'
    }
  });

  videoCards.forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      scale: 0.95,
      duration: 0.8,
      delay: i * 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 90%'
      }
    });
  });
}

window.initPortfolio = initPortfolio;
