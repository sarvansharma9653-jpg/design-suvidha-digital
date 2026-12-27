(() => {
  'use strict';

  // Mobile navigation
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Interactive WhatsApp Automation Demo
  const demoChat = document.getElementById('wa-demo-chat');
  const demoButtons = document.getElementById('wa-demo-buttons');
  const botReplies = {
    ads: {
      user: 'Meta & Google Ads',
      bot: 'Our Meta & Google Ads setup starts at ₹2,000, and full campaign management at ₹10,000. Our best ID Card campaign generated 135 leads at ₹28.15/lead! Reply with your city & business type for a plan.',
    },
    social: {
      user: 'Social Media Handling',
      bot: 'Monthly Social Media Handling starts at ₹7,999/month: Reels editing, carousels, captions, posting on IG/FB/YT Shorts & DM keyword flows. Want to see our full Scale-Up package?',
    },
    bot: {
      user: 'WhatsApp Bot Pricing',
      bot: 'WhatsApp Automation setup starts at ₹4,999 one-time — instant 3s ad lead replies, service menu, sheet/CRM sync & follow-up reminders. Want a live call demo?',
    },
    audit: {
      user: 'Book Free Audit',
      bot: 'Awesome! Share your business name & Instagram link — our Jaipur team sends your free Competitor + GMB + Ads teardown within 24 hours.',
    },
  };

  if (demoChat && demoButtons) {
    demoButtons.querySelectorAll('button[data-reply]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-reply');
        const pair = botReplies[key];
        if (!pair) return;

        const userMsg = document.createElement('div');
        userMsg.className = 'bubble user';
        userMsg.textContent = pair.user;
        demoChat.appendChild(userMsg);
        demoChat.scrollTop = demoChat.scrollHeight;

        setTimeout(() => {
          const botMsg = document.createElement('div');
          botMsg.className = 'bubble bot';
          botMsg.innerHTML = `${pair.bot}<time>3s auto-reply</time>`;
          demoChat.appendChild(botMsg);
          demoChat.scrollTop = demoChat.scrollHeight;
        }, 320);
      });
    });
  }

  // Service filter
  const filterBtns = document.querySelectorAll('[data-service-filter]');
  const svcCards = document.querySelectorAll('#services-grid .svc-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-service-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      svcCards.forEach((c) => {
        c.hidden = f !== 'all' && c.getAttribute('data-category') !== f;
      });
    });
  });

  // Interactive Lead Estimator
  const nicheSel = document.getElementById('est-niche');
  const budgetRange = document.getElementById('est-budget');
  const budgetVal = document.getElementById('est-budget-val');
  const leadsRange = document.getElementById('est-leads-range');
  const reachEl = document.getElementById('est-reach');
  const estWaLink = document.getElementById('est-wa-link');

  const formatINR = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const updateEstimator = () => {
    if (!nicheSel || !budgetRange) return;
    const budget = Number(budgetRange.value);
    const [cplLow, cplHigh] = nicheSel.value.split(',').map(Number);
    const minLeads = Math.max(1, Math.round(budget / cplHigh));
    const maxLeads = Math.max(minLeads + 1, Math.round(budget / cplLow));
    const minReachK = Math.round(budget / 180); // conservative local reach scaling
    const maxReachK = Math.round(budget / 95);

    budgetVal.textContent = formatINR(budget);
    leadsRange.textContent = `${minLeads} – ${maxLeads}`;
    const fmtReach = (k) => (k >= 100 ? `${(k / 100).toFixed(1)}L` : `${k}K`);
    reachEl.textContent = `${fmtReach(minReachK)} – ${fmtReach(maxReachK)}`;

    const nicheLabel = nicheSel.options[nicheSel.selectedIndex].text.split(' (')[0];
    const msg = `Hi Design Suvidha Digital, I checked the estimator for ${nicheLabel} with a monthly ad budget of ${formatINR(budget)}. Please share a custom growth plan!`;
    estWaLink.href = `https://wa.me/919509022983?text=${encodeURIComponent(msg)}`;
  };
  if (nicheSel && budgetRange) {
    nicheSel.addEventListener('change', updateEstimator);
    budgetRange.addEventListener('input', updateEstimator);
    updateEstimator();
  }

  // Lazy YouTube embeds
  document.querySelectorAll('.video-facade[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-yt');
      if (!id || btn.querySelector('iframe')) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = btn.getAttribute('aria-label') || 'Client video campaign';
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

  // Expand toggles
  const setupToggle = (btnId, container, showTxt, hideTxt) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    let open = false;
    btn.addEventListener('click', () => {
      open = !open;
      document.querySelectorAll(`${container} .is-extra`).forEach((el) => { el.hidden = !open; });
      btn.textContent = open ? hideTxt : showTxt;
    });
  };
  setupToggle('toggle-campaigns-btn', '#campaigns-grid', 'Show all 11 video campaigns', 'Show fewer campaigns');
  setupToggle('toggle-reviews-btn', '#reviews-grid', 'Read all 12 reviews', 'Show fewer reviews');

  // 2-Step Qualification Form
  let selectedGoal = 'Meta & Google Ads';
  document.querySelectorAll('.choice-pill[data-goal]').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.choice-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedGoal = pill.getAttribute('data-goal');
    });
  });

  const step1 = document.getElementById('form-step-1');
  const step2 = document.getElementById('form-step-2');
  const ind1 = document.getElementById('ind-step-1');
  const ind2 = document.getElementById('ind-step-2');
  const nextBtn = document.getElementById('next-step-btn');
  const backBtn = document.getElementById('back-step-btn');

  if (nextBtn && backBtn && step1 && step2) {
    nextBtn.addEventListener('click', () => {
      step1.hidden = true;
      step2.hidden = false;
      ind1.classList.remove('active');
      ind2.classList.add('active');
      document.getElementById('full-name')?.focus();
    });
    backBtn.addEventListener('click', () => {
      step2.hidden = true;
      step1.hidden = false;
      ind2.classList.remove('active');
      ind1.classList.add('active');
    });
  }

  const form = document.getElementById('audit-form');
  const statusEl = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('full-name');
      const phoneInput = document.getElementById('phone');
      const bizInput = document.getElementById('business');
      const budgetSel = document.getElementById('budget-select');

      const nameErr = document.getElementById('err-name');
      const phoneErr = document.getElementById('err-phone');
      const bizErr = document.getElementById('err-business');

      [nameInput, phoneInput, bizInput].forEach((i) => i.removeAttribute('aria-invalid'));
      nameErr.textContent = '';
      phoneErr.textContent = '';
      bizErr.textContent = '';
      statusEl.textContent = '';

      let ok = true;
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const biz = bizInput.value.trim();
      if (name.length < 2) { nameErr.textContent = 'Enter your full name.'; nameInput.setAttribute('aria-invalid', 'true'); ok = false; }
      if (phone.replace(/\D/g, '').length < 10) { phoneErr.textContent = 'Enter a valid 10-digit WhatsApp number.'; phoneInput.setAttribute('aria-invalid', 'true'); ok = false; }
      if (biz.length < 2) { bizErr.textContent = 'Enter your business name and city.'; bizInput.setAttribute('aria-invalid', 'true'); ok = false; }
      if (!ok) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }

      const msg = [
        'Hi Design Suvidha Digital, I want a Free Growth Audit.',
        `Priority: ${selectedGoal}`,
        `Budget: ${budgetSel.value}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Business: ${biz}`,
      ].join('\n');

      window.open(`https://wa.me/919509022983?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      statusEl.textContent = 'WhatsApp opened with your audit request!';
      form.reset();
    });
  }
})();
