/* ============================================
   PRADUMNAFX — PARTICLES SYSTEM
   Lightweight Canvas 2D floating particles
   ============================================ */

class ParticleSystem {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -1000, y: -1000 };
    this.animId = null;
    this.running = false;

    this.config = {
      count: options.count || 60,
      color: options.color || '139, 92, 246',
      maxSize: options.maxSize || 2.5,
      minSize: options.minSize || 0.5,
      speed: options.speed || 0.3,
      connectDistance: options.connectDistance || 120,
      mouseRadius: options.mouseRadius || 150,
      opacity: options.opacity || 0.5,
      ...options
    };

    this.resize = this.resize.bind(this);
    this.animate = this.animate.bind(this);
    this.handleMouse = this.handleMouse.bind(this);
  }

  init() {
    this.resize();
    this.createParticles();
    this.addListeners();
    this.running = true;
    this.animate();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width * window.devicePixelRatio;
    this.canvas.height = rect.height * window.devicePixelRatio;
    this.canvas.style.width = rect.width + 'px';
    this.canvas.style.height = rect.height + 'px';
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    this.width = rect.width;
    this.height = rect.height;
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.config.count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * this.config.speed,
        vy: (Math.random() - 0.5) * this.config.speed,
        size: Math.random() * (this.config.maxSize - this.config.minSize) + this.config.minSize,
        opacity: Math.random() * this.config.opacity + 0.1,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  addListeners() {
    window.addEventListener('resize', this.resize);
    this.canvas.parentElement.addEventListener('mousemove', this.handleMouse);
    this.canvas.parentElement.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });
  }

  handleMouse(e) {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
  }

  animate() {
    if (!this.running) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.particles.forEach((p, i) => {
      // Update pulse
      p.pulse += 0.01;
      const pulseOpacity = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3);

      // Mouse repulsion
      const dx = p.x - this.mouse.x;
      const dy = p.y - this.mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < this.config.mouseRadius) {
        const force = (this.config.mouseRadius - dist) / this.config.mouseRadius;
        p.vx += (dx / dist) * force * 0.5;
        p.vy += (dy / dist) * force * 0.5;
      }

      // Damping
      p.vx *= 0.99;
      p.vy *= 0.99;

      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around
      if (p.x < -10) p.x = this.width + 10;
      if (p.x > this.width + 10) p.x = -10;
      if (p.y < -10) p.y = this.height + 10;
      if (p.y > this.height + 10) p.y = -10;

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${this.config.color}, ${pulseOpacity})`;
      this.ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const cdx = p.x - p2.x;
        const cdy = p.y - p2.y;
        const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
        if (cdist < this.config.connectDistance) {
          const lineOpacity = (1 - cdist / this.config.connectDistance) * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(${this.config.color}, ${lineOpacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    });

    this.animId = requestAnimationFrame(this.animate);
  }

  destroy() {
    this.running = false;
    if (this.animId) cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.resize);
  }
}

// Export for use in other modules
window.ParticleSystem = ParticleSystem;
