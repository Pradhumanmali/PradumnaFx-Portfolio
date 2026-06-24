/* ============================================
   PRADUMNAFX — SOFTWARE SHOWCASE
   GSAP scroll reveal for premium badge grid
   ============================================ */

function initSoftware() {
  const badges = document.querySelectorAll('.software-badge');
  if (!badges.length) return;

  // ── GSAP Scroll Reveal — staggered entrance ──
  badges.forEach((badge, i) => {
    gsap.from(badge, {
      opacity: 0,
      y: 50,
      scale: 0.92,
      duration: 0.8,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: badge,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── Hover tilt effect (subtle, no rotation — just depth) ──
  badges.forEach(badge => {
    badge.addEventListener('mousemove', (e) => {
      const rect = badge.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

      gsap.to(badge, {
        '--tilt-x': y * -3,
        '--tilt-y': x * 3,
        duration: 0.4,
        ease: 'power2.out'
      });
    });

    badge.addEventListener('mouseleave', () => {
      gsap.to(badge, {
        '--tilt-x': 0,
        '--tilt-y': 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)'
      });
    });
  });
}

window.initSoftware = initSoftware;
