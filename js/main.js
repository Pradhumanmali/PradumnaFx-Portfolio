/* ============================================
   PRADUMNAFX — MAIN INITIALIZATION
   Master controller, Lenis, GSAP, Preloader
   ============================================ */

(function() {
  'use strict';

  // ── Register GSAP Plugins ──
  gsap.registerPlugin(ScrollTrigger);

  // ── Lenis Smooth Scroll ──
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  });

  window.lenisInstance = lenis;

  // Connect Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // ── Preloader ──
  const preloader = document.getElementById('preloader');
  const progressBar = document.querySelector('.preloader-progress');
  let loadProgress = 0;

  function updatePreloader() {
    if (loadProgress < 100) {
      loadProgress += Math.random() * 15 + 5;
      if (loadProgress > 100) loadProgress = 100;
      if (progressBar) progressBar.style.width = loadProgress + '%';

      if (loadProgress < 100) {
        setTimeout(updatePreloader, 100 + Math.random() * 200);
      } else {
        setTimeout(() => {
          if (preloader) preloader.classList.add('loaded');
          initAll();
        }, 400);
      }
    }
  }

  // Start preloader
  if (preloader) {
    updatePreloader();
  } else {
    // No preloader, init directly
    document.addEventListener('DOMContentLoaded', initAll);
  }

  // ── Master Initialization ──
  function initAll() {
    // Initialize all section modules (isolated so one failure doesn't block others)
    const modules = [
      ['Hero', window.initHero],
      ['Software', window.initSoftware],
      ['Portfolio', window.initPortfolio],
      ['Stats', window.initStats],
      ['Contact', window.initContact],
      ['Social', window.initSocial],
    ];

    modules.forEach(([name, fn]) => {
      if (fn) {
        try { fn(); } catch (e) { console.warn(`[PradumnaFx] ${name} init failed:`, e); }
      }
    });

    // Custom cursor (desktop only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      if (window.CustomCursor) new CustomCursor();
    }

    // ── Global Scroll Reveals ──
    const reveals = document.querySelectorAll('[data-reveal]');
    reveals.forEach(el => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // ── Section headers reveal ──
    document.querySelectorAll('.section-label').forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%'
        }
      });
    });

    document.querySelectorAll('.section-title').forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%'
        }
      });
    });

    document.querySelectorAll('.section-desc').forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 20,
        duration: 0.7,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%'
        }
      });
    });

    // ── Smooth anchor scrolling ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          lenis.scrollTo(target, { offset: -80, duration: 1.5 });
        }
      });
    });

    // ── Navbar scroll effect ──
    const nav = document.querySelector('.nav');
    if (nav) {
      ScrollTrigger.create({
        start: 'top -80',
        onUpdate: (self) => {
          if (self.direction === 1) {
            nav.classList.add('nav-scrolled');
          }
          if (self.scroll() < 80) {
            nav.classList.remove('nav-scrolled');
          }
        }
      });
    }
  }

})();
