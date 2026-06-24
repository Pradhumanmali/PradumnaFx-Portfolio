/* ============================================
   PRADUMNAFX — HERO ANIMATIONS
   Gradient mesh, mouse light, entrance timeline
   ============================================ */

function initHero() {
  // ── Gradient Mesh Background ──
  const gradientCanvas = document.getElementById('heroGradientCanvas');
  if (gradientCanvas) {
    const ctx = gradientCanvas.getContext('2d');
    let w, h;
    const blobs = [
      { x: 0.3, y: 0.3, radius: 0.4, color: [139, 92, 246], speed: 0.0003, offset: 0 },
      { x: 0.7, y: 0.6, radius: 0.35, color: [59, 130, 246], speed: 0.0004, offset: 2 },
      { x: 0.5, y: 0.8, radius: 0.3, color: [168, 85, 247], speed: 0.0002, offset: 4 },
      { x: 0.2, y: 0.7, radius: 0.25, color: [99, 102, 241], speed: 0.00035, offset: 1 },
    ];

    function resizeGradient() {
      const rect = gradientCanvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      gradientCanvas.width = w * 0.5; // Render at half res for performance
      gradientCanvas.height = h * 0.5;
      gradientCanvas.style.width = w + 'px';
      gradientCanvas.style.height = h + 'px';
    }

    function animateGradient(time) {
      ctx.clearRect(0, 0, gradientCanvas.width, gradientCanvas.height);

      blobs.forEach(blob => {
        const bx = (blob.x + Math.sin(time * blob.speed + blob.offset) * 0.15) * gradientCanvas.width;
        const by = (blob.y + Math.cos(time * blob.speed * 1.3 + blob.offset) * 0.1) * gradientCanvas.height;
        const radius = blob.radius * Math.min(gradientCanvas.width, gradientCanvas.height);

        const gradient = ctx.createRadialGradient(bx, by, 0, bx, by, radius);
        gradient.addColorStop(0, `rgba(${blob.color.join(',')}, 0.12)`);
        gradient.addColorStop(1, `rgba(${blob.color.join(',')}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, gradientCanvas.width, gradientCanvas.height);
      });

      requestAnimationFrame(animateGradient);
    }

    resizeGradient();
    window.addEventListener('resize', resizeGradient);
    requestAnimationFrame(animateGradient);
  }

  // ── Mouse Reactive Lighting ──
  const mouseLight = document.querySelector('.hero-mouse-light');
  if (mouseLight) {
    const hero = document.querySelector('.hero');
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseLight.style.left = x + 'px';
      mouseLight.style.top = y + 'px';
    });
  }

  // ── Floating Glass Layers Parallax ──
  const glassLayers = document.querySelectorAll('.hero-glass-layer');
  if (glassLayers.length > 0) {
    const hero = document.querySelector('.hero');
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;

      glassLayers.forEach((layer, i) => {
        const depth = (i + 1) * 15;
        gsap.to(layer, {
          x: x * depth,
          y: y * depth,
          rotateX: y * 5,
          rotateY: -x * 5,
          duration: 1.2,
          ease: 'power2.out'
        });
      });
    });
  }

  // ── GSAP Entrance Timeline ──
  const tl = gsap.timeline({ delay: 0.8 });

  tl.from('.hero-badge', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out'
  })
  .from('.hero-title', {
    opacity: 0,
    y: 60,
    scale: 0.95,
    duration: 1.2,
    ease: 'power3.out'
  }, '-=0.4')
  .from('.hero-role', {
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out'
  }, '-=0.6')
  .from('.hero-role-divider', {
    opacity: 0,
    scale: 0,
    duration: 0.4,
    stagger: 0.1,
    ease: 'back.out(2)'
  }, '-=0.5')
  .from('.hero-description', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.3')
  .from('.hero-cta .btn', {
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out'
  }, '-=0.4')
  .from('.hero-scroll-indicator', {
    opacity: 0,
    y: -10,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.2')
  .from('.hero-glass-layer', {
    opacity: 0,
    scale: 0.8,
    duration: 1.2,
    stagger: 0.15,
    ease: 'power3.out'
  }, '-=1.2');

  // ── Hero Particles ──
  const heroParticlesCanvas = document.getElementById('heroParticles');
  if (heroParticlesCanvas && window.ParticleSystem) {
    const heroPS = new ParticleSystem(heroParticlesCanvas, {
      count: 40,
      color: '139, 92, 246',
      maxSize: 2,
      speed: 0.2,
      connectDistance: 100,
      opacity: 0.4
    });
    heroPS.init();
  }
}

window.initHero = initHero;
