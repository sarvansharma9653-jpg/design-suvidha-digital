(() => {
  'use strict';

  // Mobile navigation toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Service category filter
  const filterBtns = document.querySelectorAll('[data-service-filter]');
  const serviceCards = document.querySelectorAll('#services-grid .service-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-service-filter');
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      serviceCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !match;
      });
    });
  });

  // Lazy-load YouTube embeds only on click for faster page load
  document.querySelectorAll('.video-facade[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const videoId = btn.getAttribute('data-yt');
      if (!videoId || btn.querySelector('iframe')) return;

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = btn.getAttribute('aria-label') || 'Client campaign video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      btn.appendChild(iframe);
      const img = btn.querySelector('img');
      const play = btn.querySelector('.play-btn');
      if (img) img.style.visibility = 'hidden';
      if (play) play.style.display = 'none';
    });
  });

  // Toggle extra campaigns and reviews
  const setupToggle = (btnId, containerSelector, showLabel, hideLabel) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    let expanded = false;
    btn.addEventListener('click', () => {
      expanded = !expanded;
      document.querySelectorAll(`${containerSelector} .is-extra`).forEach((el) => {
        el.hidden = !expanded;
      });
      btn.textContent = expanded ? hideLabel : showLabel;
    });
  };

  setupToggle('toggle-campaigns-btn', '#campaigns-grid', 'Show all 11 campaigns', 'Show fewer campaigns');
  setupToggle('toggle-reviews-btn', '#reviews-grid', 'Read all 12 reviews', 'Show fewer reviews');

  // Growth Audit Form -> validated WhatsApp handoff
  const form = document.getElementById('audit-form');
  const statusEl = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('full-name');
      const phoneInput = document.getElementById('phone');
      const businessInput = document.getElementById('business');
      const serviceInput = document.getElementById('service-interest');
      const msgInput = document.getElementById('message');

      const nameErr = document.getElementById('err-name');
      const phoneErr = document.getElementById('err-phone');
      const bizErr = document.getElementById('err-business');

      [nameInput, phoneInput, businessInput].forEach((i) => i.removeAttribute('aria-invalid'));
      nameErr.textContent = '';
      phoneErr.textContent = '';
      bizErr.textContent = '';
      statusEl.textContent = '';

      let valid = true;
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const business = businessInput.value.trim();
      const digits = phone.replace(/\D/g, '');

      if (name.length < 2) {
        nameErr.textContent = 'Enter your full name.';
        nameInput.setAttribute('aria-invalid', 'true');
        valid = false;
      }
      if (digits.length < 10) {
        phoneErr.textContent = 'Enter a valid 10-digit WhatsApp or phone number.';
        phoneInput.setAttribute('aria-invalid', 'true');
        valid = false;
      }
      if (business.length < 2) {
        bizErr.textContent = 'Enter your business name.';
        businessInput.setAttribute('aria-invalid', 'true');
        valid = false;
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const lines = [
        'Hi Design Suvidha Digital, I would like a Free Growth Audit.',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Business: ${business}`,
        `Service: ${serviceInput.value}`,
      ];
      const goal = msgInput.value.trim();
      if (goal) lines.push(`Goal: ${goal}`);

      const waUrl = `https://wa.me/919509022983?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      statusEl.textContent = 'WhatsApp opened with your audit request. Our team will reply shortly.';
      form.reset();
    });
  }
})();
