/* ============================================
   PRADUMNAFX — CUSTOM CURSOR
   Dual-layer cursor with hover states
   ============================================ */

class CustomCursor {
  constructor() {
    this.outer = document.querySelector('.cursor-outer');
    this.inner = document.querySelector('.cursor-inner');
    if (!this.outer || !this.inner) return;

    this.mouseX = 0;
    this.mouseY = 0;
    this.outerX = 0;
    this.outerY = 0;
    this.innerX = 0;
    this.innerY = 0;
    this.isVisible = false;

    this.init();
  }

  init() {
    // Hide default cursor
    document.body.style.cursor = 'none';

    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;

      if (!this.isVisible) {
        this.isVisible = true;
        this.outer.style.opacity = '1';
        this.inner.style.opacity = '1';
        this.outerX = this.mouseX;
        this.outerY = this.mouseY;
        this.innerX = this.mouseX;
        this.innerY = this.mouseY;
      }
    });

    document.addEventListener('mouseleave', () => {
      this.isVisible = false;
      this.outer.style.opacity = '0';
      this.inner.style.opacity = '0';
    });

    // Hover effects for interactive elements
    const hoverTargets = document.querySelectorAll(
      'a, button, .btn, .video-card, .social-orb, .contact-channel, .filter-btn, .software-card-flat, [data-cursor-hover]'
    );

    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        this.outer.classList.add('hovering');
        el.style.cursor = 'none';
      });
      el.addEventListener('mouseleave', () => {
        this.outer.classList.remove('hovering');
      });
    });

    this.render();
  }

  render() {
    // Smooth follow for outer (lagging)
    this.outerX += (this.mouseX - this.outerX) * 0.12;
    this.outerY += (this.mouseY - this.outerY) * 0.12;

    // Snappier follow for inner
    this.innerX += (this.mouseX - this.innerX) * 0.25;
    this.innerY += (this.mouseY - this.innerY) * 0.25;

    if (this.outer) {
      this.outer.style.transform = `translate(${this.outerX - this.outer.offsetWidth / 2}px, ${this.outerY - this.outer.offsetHeight / 2}px)`;
    }
    if (this.inner) {
      this.inner.style.transform = `translate(${this.innerX - this.inner.offsetWidth / 2}px, ${this.innerY - this.inner.offsetHeight / 2}px)`;
    }

    requestAnimationFrame(() => this.render());
  }
}

window.CustomCursor = CustomCursor;
