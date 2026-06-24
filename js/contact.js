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
  const errorMsg = document.querySelector('.form-error');
  const submitBtn = form?.querySelector('button[type="submit"]');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Basic validation
      const name = form.querySelector('[name="name"]');
      const email = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      let valid = true;

      // Reset ARIA states
      [name, email, message].forEach(input => input.removeAttribute('aria-invalid'));

      [name, email, message].forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.setAttribute('aria-invalid', 'true');
          input.style.borderColor = 'var(--error)';
          gsap.fromTo(input, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
          setTimeout(() => input.style.borderColor = '', 2000);
        }
      });

      if (email && email.value && !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        valid = false;
        email.setAttribute('aria-invalid', 'true');
        email.style.borderColor = 'var(--error)';
        gsap.fromTo(email, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
        setTimeout(() => email.style.borderColor = '', 2000);
      }

      if (valid) {
        // Set loading state
        const originalBtnText = submitBtn.innerHTML;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
            </svg>
            Sending...
          `;
        }

        try {
          const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
              'Accept': 'application/json'
            }
          });

          if (response.ok) {
            // Show success
            gsap.to(formContent, {
              opacity: 0,
              y: -20,
              duration: 0.4,
              ease: 'power2.in',
              onComplete: () => {
                formContent.style.display = 'none';
                if (errorMsg) errorMsg.style.display = 'none';
                if (successMsg) {
                  successMsg.classList.add('show');
                  gsap.from(successMsg, { opacity: 0, scale: 0.9, duration: 0.6, ease: 'back.out(2)' });
                }
              }
            });

            // Reset after 4 seconds
            setTimeout(() => {
              if (successMsg) successMsg.classList.remove('show');
              formContent.style.display = 'block';
              formContent.style.opacity = '1';
              formContent.style.transform = '';
              form.reset();
              if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
              }
            }, 4000);

          } else {
            throw new Error('Formspree returned an error.');
          }
        } catch (error) {
          // Show error
          gsap.to(formContent, {
            opacity: 0,
            y: -20,
            duration: 0.4,
            ease: 'power2.in',
            onComplete: () => {
              formContent.style.display = 'none';
              if (successMsg) successMsg.classList.remove('show');
              if (errorMsg) {
                errorMsg.style.display = 'flex';
                gsap.from(errorMsg, { opacity: 0, scale: 0.9, duration: 0.6, ease: 'back.out(2)' });
              }
            }
          });

          // Reset after 4 seconds
          setTimeout(() => {
            if (errorMsg) errorMsg.style.display = 'none';
            formContent.style.display = 'block';
            formContent.style.opacity = '1';
            formContent.style.transform = '';
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnText;
            }
          }, 4000);
        }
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
