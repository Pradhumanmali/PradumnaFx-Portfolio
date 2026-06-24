/* ============================================
   PRADUMNAFX — CONTACT EXPERIENCE
   Magnetic buttons, form validation
   ============================================ */

function initContact() {
  // ── Magnetic Effect for Contact Channels ──
  const magneticEls = document.querySelectorAll('.contact-channel, .social-orb');

  magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const strength = 0.3;

      gsap.to(el, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: 'power2.out'
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)'
      });
    });
  });

  // ── Contact Particles ──
  const contactParticlesCanvas = document.getElementById('contactParticles');
  if (contactParticlesCanvas && window.ParticleSystem) {
    const contactPS = new ParticleSystem(contactParticlesCanvas, {
      count: 30,
      color: '168, 85, 247',
      maxSize: 1.5,
      speed: 0.15,
      connectDistance: 80,
      opacity: 0.3
    });
    contactPS.init();
  }

  // ── Form Handling ──
  const form = document.getElementById('contactForm');
  const formContent = document.querySelector('.contact-form-fields');
  const successMsg = document.querySelector('.form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const name = form.querySelector('[name="name"]');
      const email = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      let valid = true;

      [name, email, message].forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = 'var(--error)';
          gsap.fromTo(input, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
          setTimeout(() => input.style.borderColor = '', 2000);
        }
      });

      if (email && email.value && !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        valid = false;
        email.style.borderColor = 'var(--error)';
        gsap.fromTo(email, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
        setTimeout(() => email.style.borderColor = '', 2000);
      }

      if (valid) {
        // Show success
        gsap.to(formContent, {
          opacity: 0,
          y: -20,
          duration: 0.4,
          ease: 'power2.in',
          onComplete: () => {
            formContent.style.display = 'none';
            successMsg.classList.add('show');
            gsap.from(successMsg, {
              opacity: 0,
              scale: 0.9,
              duration: 0.6,
              ease: 'back.out(2)'
            });
          }
        });

        // Reset after 3 seconds
        setTimeout(() => {
          successMsg.classList.remove('show');
          formContent.style.display = 'block';
          formContent.style.opacity = '1';
          formContent.style.transform = '';
          form.reset();
        }, 4000);
      }
    });
  }

  // ── GSAP Scroll Reveals ──
  gsap.from('.contact-heading', {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-header',
      start: 'top 80%'
    }
  });

  gsap.from('.contact-subtext', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-header',
      start: 'top 80%'
    }
  });

  const channels = document.querySelectorAll('.contact-channel');
  channels.forEach((ch, i) => {
    gsap.from(ch, {
      opacity: 0,
      x: -40,
      duration: 0.6,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ch,
        start: 'top 90%'
      }
    });
  });

  gsap.from('.contact-form-panel', {
    opacity: 0,
    x: 40,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-form-panel',
      start: 'top 85%'
    }
  });
}

window.initContact = initContact;
