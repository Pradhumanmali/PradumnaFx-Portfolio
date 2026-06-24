/* ============================================
   PRADUMNAFX — ANIMATED STATS
   IntersectionObserver count-up & Premium Animations
   ============================================ */

function initStats() {
  const statNumbers = document.querySelectorAll('.stat-number');

  // ── Number Count-up Animation ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 2.5;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: duration,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.val) + suffix;
          },
          onComplete: () => {
            el.textContent = target + suffix;
            // Pulse glow effect
            el.closest('.stat-card')?.classList.add('counted');
            setTimeout(() => {
              el.closest('.stat-card')?.classList.remove('counted');
            }, 800);
          }
        });

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));

  // ── GSAP Scroll Reveal & Float for cards ──
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card, i) => {
    
    // Initial Reveal
    gsap.from(card, {
      opacity: 0,
      y: 50,
      scale: 0.92,
      duration: 0.9,
      delay: i * 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      onComplete: () => {
        // Continuous subtle float after reveal
        gsap.to(card, {
          y: -5,
          duration: 2 + Math.random(),
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: Math.random() * 0.5
        });
      }
    });

    // ── Hover tilt effect (Depth) ──
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

      // We apply tilt variables to CSS or directly via GSAP
      gsap.to(card, {
        rotationY: x * 4,
        rotationX: y * -4,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.5)'
      });
    });
  });
}

window.initStats = initStats;
