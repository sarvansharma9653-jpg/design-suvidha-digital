(() => {
  'use strict';

  // Mobile nav
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Hero DS Growth Console Switcher (100% Verified Meta Ads Data)
  const consoleData = {
    all: {
      leads: '626', cpl: '₹7.88', reach: '297K+',
      rows: [
        { t: 'Villa DHB Vatika (PCRE Jaipur)', s: '₹2,948.39 spent · 58,061 impressions', p: '374 leads · ₹7.88', g: true },
        { t: 'ID Card Lead DS1 (Design Suvidha)', s: '₹3,800.28 spent · 40,757 reached', p: '135 leads · ₹28.15', g: false },
        { t: 'Jagatpura Commercial (PCRE Jaipur)', s: '₹1.80 Cr ready-to-shift space', p: '45 leads · ₹31.34', g: false },
      ],
    },
    pcre: {
      leads: '465', cpl: '₹7.88', reach: '240K+',
      rows: [
        { t: 'Villa DHB Vatika (Shree Aangan)', s: '2/3 BHK ₹18.5L–₹35.5L · 80% loan', p: '374 leads · ₹7.88', g: true },
        { t: 'Jagatpura Commercial Space', s: '100 ft corner road · JDA Approved', p: '45 leads · ₹31.34', g: false },
        { t: 'Awareness 136 Bigha Township', s: '₹410.04 spent · 183,358 impressions', p: '150K reach · ₹2.73/1k', g: true },
      ],
    },
    ds: {
      leads: '161', cpl: '₹28.15', reach: '56.9K',
      rows: [
        { t: 'ID Card Lead DS1', s: 'Free sample visit hook · 40,757 reach', p: '135 leads · ₹28.15', g: true },
        { t: 'DM Jaipur Consultation Ads', s: 'Meta & Google Ads free audit', p: '16 leads · ₹48.33', g: false },
        { t: 'DMT Local Awareness', s: '₹104.38 spent · 58,784 impressions', p: '56.9K reach · ₹1.83/1k', g: true },
      ],
    },
  };
  document.querySelectorAll('.c-tab[data-console]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const d = consoleData[tab.getAttribute('data-console')];
      if (!d) return;
      document.querySelectorAll('.c-tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      document.getElementById('ck-leads').textContent = d.leads;
      document.getElementById('ck-cpl').textContent = d.cpl;
      document.getElementById('ck-reach').textContent = d.reach;
      const feed = document.getElementById('console-feed');
      feed.innerHTML = d.rows.map((r) => `
        <div class="cf-row">
          <div><strong>${r.t}</strong><span>${r.s}</span></div>
          <span class="cf-pill ${r.g ? 'green' : ''}">${r.p}</span>
        </div>`).join('');
    });
  });

  // 4-Tab Automation Workflow Switcher
  const wfData = {
    meta: {
      badge: 'Lead Generation Flow',
      title: 'Every Meta Lead Form gets a WhatsApp reply in 3 seconds',
      desc: 'Instead of exporting CSV files at night, incoming Facebook and Instagram leads trigger an instant personalized message, price menu, and team alert automatically.',
      metric: '₹28.15 – ₹48.33', label: 'Observed B2B & DM campaign CPL range',
      steps: [
        ['Trigger:', 'Prospect submits Meta Lead Form'],
        ['Instant Reply:', 'WhatsApp greeting + brochure sent (<5s)'],
        ['Qualify:', 'Asks budget, city & requirement automatically'],
        ['Sync & Alert:', 'Saves to Google Sheet + pings sales owner'],
      ],
    },
    realestate: {
      badge: 'Real Estate Site-Visit Funnel',
      title: 'Turn property clicks into qualified site visits',
      desc: 'Filter budget and timeline before your sales team picks up the phone — just like our Vatika Villa and Jagatpura Commercial campaigns.',
      metric: '₹7.88 CPL', label: 'Vatika Villa campaign (374 leads verified)',
      steps: [
        ['Ad Hook:', 'Price + location + loan clarity in Hinglish'],
        ['Qualifier:', 'Budget band & visit timeline questions'],
        ['WhatsApp Map:', 'Auto-sends brochure PDF + Google Maps pin'],
        ['Reminder:', 'Day-before WhatsApp reminder boosts show-ups'],
      ],
    },
    social: {
      badge: 'Organic Reels → Leads',
      title: 'Convert Reel comments directly into WhatsApp chats',
      desc: 'Viewers comment a trigger word like "AUDIT" or "PRICE" on your Reel and instantly receive the resource or offer link in their DMs.',
      metric: '1,893 views', label: 'Top keyword-CTA Reel on @designsuvidha',
      steps: [
        ['Hook Reel:', '3-second problem hook + clear keyword CTA'],
        ['Comment Trigger:', 'Viewer comments "AUDIT" or "PRICE"'],
        ['Auto DM:', 'Sends checklist + WhatsApp booking link'],
        ['Track:', 'Counts warm inquiries from organic content'],
      ],
    },
    reviews: {
      badge: 'Retention & Google Maps',
      title: 'Turn finished clients into 5-star GMB reviews & referrals',
      desc: 'Automated post-service WhatsApp messages ask happy buyers for a Google Maps review and re-engage past leads during festive offers.',
      metric: 'Top 3 Pack', label: 'Goal for local Google Maps searches',
      steps: [
        ['Order Closed:', 'Client marked complete in sheet/CRM'],
        ['Review Ask:', 'Polite WhatsApp message + direct GMB link'],
        ['Follow-Up:', 'Optional nudge after 3 days for non-openers'],
        ['Broadcast:', 'Seasonal offers to opted-in past customers'],
      ],
    },
  };
  document.querySelectorAll('.wf-tab[data-wf]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const w = wfData[tab.getAttribute('data-wf')];
      if (!w) return;
      document.querySelectorAll('.wf-tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      document.getElementById('wf-badge').textContent = w.badge;
      document.getElementById('wf-title').textContent = w.title;
      document.getElementById('wf-desc').textContent = w.desc;
      document.getElementById('wf-metric').textContent = w.metric;
      document.getElementById('wf-metric-label').textContent = w.label;
      document.getElementById('wf-steps').innerHTML = w.steps.map((s, i) => `
        <li><span>${i + 1}</span><div><strong>${s[0]}</strong> ${s[1]}</div></li>`).join('');
    });
  });

  // WhatsApp Interactive Phone Demo
  const demoChat = document.getElementById('wa-demo-chat');
  const demoButtons = document.getElementById('wa-demo-buttons');
  const botReplies = {
    ads: ['Meta & Google Ads', 'Meta & Google Ads setup starts at ₹2,000 and full campaign management at ₹10,000. Our managed accounts have generated 626 verified leads. Share your city & business for a plan!'],
    social: ['Social Media Handling', 'Social Media Handling starts at ₹7,999/month: Reels editing, carousels, Hinglish captions, IG/FB/YT Shorts posting & DM keyword flows.'],
    bot: ['WhatsApp Bot Cost', 'One-time WhatsApp Automation setup starts at ₹4,999 — instant 3s replies, service menu, Google Sheet sync & follow-up reminders.'],
    realestate: ['Real Estate Leads', 'Our PCRE Jaipur campaigns delivered 465 real estate leads — including 374 Vatika Villa leads at ₹7.88/lead! Want a site-visit funnel for your project?'],
  };
  if (demoChat && demoButtons) {
    demoButtons.querySelectorAll('button[data-reply]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pair = botReplies[btn.getAttribute('data-reply')];
        if (!pair) return;
        const u = document.createElement('div');
        u.className = 'bubble user';
        u.textContent = pair[0];
        demoChat.appendChild(u);
        demoChat.scrollTop = demoChat.scrollHeight;
        setTimeout(() => {
          const b = document.createElement('div');
          b.className = 'bubble bot';
          b.innerHTML = `${pair[1]}<time>&lt;5s auto-reply</time>`;
          demoChat.appendChild(b);
          demoChat.scrollTop = demoChat.scrollHeight;
        }, 280);
      });
    });
  }

  // Services filter
  const filterBtns = document.querySelectorAll('[data-service-filter]');
  const svcCards = document.querySelectorAll('#services-grid .svc-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-service-filter');
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      svcCards.forEach((c) => { c.hidden = f !== 'all' && c.getAttribute('data-category') !== f; });
    });
  });

  // Case Studies Tab Switcher (Verified Meta Ads Manager Numbers)
  const csData = {
    vatika: {
      tag: 'Pink City Real Estate · Shree Aangan Account',
      title: '374 Villa buyer leads at ₹7.88 per lead in Vatika, Jaipur',
      summary: 'Targeted Hinglish hook ("कब तक किराये के मकान में रहेंगे आप?") paired with ₹18.50L–₹35.50L pricing clarity and an 80% home loan offer inside a streamlined Meta Lead Form.',
      m: [['374', 'Leads (Form)'], ['₹7.88', 'Cost Per Lead'], ['₹2,948', 'Amount Spent'], ['58,061', 'Impressions']],
    },
    jagatpura: {
      tag: 'Pink City Real Estate · Commercial Lead Ads',
      title: '45 high-ticket commercial property leads at ₹31.34/lead',
      summary: 'Positioned a ₹1.80 Cr ready-to-shift JDA-approved corner building near Gyan Vihar College with profession & visit-timeline qualifying questions plus WhatsApp follow-up.',
      m: [['45', 'Leads (Form)'], ['₹31.34', 'Cost Per Lead'], ['₹1,410', 'Amount Spent'], ['13,470', 'Impressions']],
    },
    township: {
      tag: 'Pink City Real Estate · Shree Aangan Township (Chaksu)',
      title: '150,443 local reach at ₹2.73 per 1,000 + 18 plot leads',
      summary: 'Built local authority for the 136-Bigha Ramayan-themed township near Tonk Road with paired awareness video ads and budget-filtered lead forms (₹30L–₹60L+).',
      m: [['150K+', 'Local Reach'], ['₹2.73', 'Per 1K Reached'], ['18', 'Township Leads'], ['183K+', 'Impressions']],
    },
    ds: {
      tag: 'Design Suvidha · Printing & Digital Marketing Accounts',
      title: '161 B2B & DM leads + 56,954 Jaipur reach @ ₹1.83/1k',
      summary: 'Free sample visit hook drove 135 bulk ID card leads at ₹28.15/lead, while Jaipur Digital Marketing consultation ads generated 16 leads at ₹48.33/lead.',
      m: [['161', 'Total Leads'], ['₹28.15', 'Best Lead CPL'], ['56,954', 'Local Reach'], ['₹5,111', 'Total Spend']],
    },
  };
  document.querySelectorAll('.cs-tab[data-cs]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const c = csData[tab.getAttribute('data-cs')];
      if (!c) return;
      document.querySelectorAll('.cs-tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      document.getElementById('cs-tag').textContent = c.tag;
      document.getElementById('cs-title').textContent = c.title;
      document.getElementById('cs-summary').textContent = c.summary;
      document.getElementById('cs-metrics').innerHTML = c.m.map((item) => `<div><strong>${item[0]}</strong><span>${item[1]}</span></div>`).join('');
    });
  });

  // ROI & Lead Recovery Calculator
  const calcNiche = document.getElementById('calc-niche');
  const calcBudget = document.getElementById('calc-budget');
  const calcReply = document.getElementById('calc-reply');
  const replyLabels = { 1: '<5 min (Automated)', 2: '30–60 min', 3: '4+ hours (Manual)', 4: 'Next day' };
  const replyLoss = { 1: 0.05, 2: 0.18, 3: 0.30, 4: 0.45 };
  const fmtINR = (n) => '₹' + Number(n).toLocaleString('en-IN');

  const updateCalc = () => {
    if (!calcNiche || !calcBudget || !calcReply) return;
    const budget = Number(calcBudget.value);
    const [low, high] = calcNiche.value.split(',').map(Number);
    const r = Number(calcReply.value);
    const minL = Math.max(1, Math.round(budget / high));
    const maxL = Math.max(minL + 1, Math.round(budget / low));
    const lostMin = Math.round(minL * replyLoss[r]);
    const lostMax = Math.round(maxL * replyLoss[r]);

    document.getElementById('calc-budget-val').textContent = fmtINR(budget);
    document.getElementById('calc-reply-val').textContent = replyLabels[r];
    document.getElementById('calc-leads').textContent = `${minL} – ${maxL}`;
    document.getElementById('calc-lost').textContent = r === 1 ? 'Minimal (~5%)' : `~${lostMin} – ${lostMax}`;

    const nicheName = calcNiche.options[calcNiche.selectedIndex].text.split(' (')[0];
    const msg = `Hi Design Suvidha Digital, I used your ROI Calculator for ${nicheName} (${fmtINR(budget)}/mo ad spend, reply speed: ${replyLabels[r]}). Please share a custom growth & WhatsApp automation plan!`;
    document.getElementById('calc-wa-btn').href = `https://wa.me/919509022983?text=${encodeURIComponent(msg)}`;
  };
  if (calcNiche && calcBudget && calcReply) {
    calcNiche.addEventListener('change', updateCalc);
    calcBudget.addEventListener('input', updateCalc);
    calcReply.addEventListener('input', updateCalc);
    updateCalc();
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
  setupToggle('toggle-campaigns-btn', '#campaigns-grid', 'Show all 11 campaigns', 'Show fewer campaigns');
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
  const s1 = document.getElementById('form-step-1');
  const s2 = document.getElementById('form-step-2');
  const i1 = document.getElementById('ind-step-1');
  const i2 = document.getElementById('ind-step-2');
  document.getElementById('next-step-btn')?.addEventListener('click', () => {
    s1.hidden = true; s2.hidden = false; i1.classList.remove('active'); i2.classList.add('active');
    document.getElementById('full-name')?.focus();
  });
  document.getElementById('back-step-btn')?.addEventListener('click', () => {
    s2.hidden = true; s1.hidden = false; i2.classList.remove('active'); i1.classList.add('active');
  });

  const form = document.getElementById('audit-form');
  const statusEl = document.getElementById('form-status');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nI = document.getElementById('full-name');
    const pI = document.getElementById('phone');
    const bI = document.getElementById('business');
    const nE = document.getElementById('err-name');
    const pE = document.getElementById('err-phone');
    const bE = document.getElementById('err-business');
    [nI, pI, bI].forEach((i) => i.removeAttribute('aria-invalid'));
    nE.textContent = pE.textContent = bE.textContent = statusEl.textContent = '';

    let ok = true;
    const name = nI.value.trim(), phone = pI.value.trim(), biz = bI.value.trim();
    if (name.length < 2) { nE.textContent = 'Enter your full name.'; nI.setAttribute('aria-invalid', 'true'); ok = false; }
    if (phone.replace(/\D/g, '').length < 10) { pE.textContent = 'Enter a valid 10-digit WhatsApp number.'; pI.setAttribute('aria-invalid', 'true'); ok = false; }
    if (biz.length < 2) { bE.textContent = 'Enter your business name and city.'; bI.setAttribute('aria-invalid', 'true'); ok = false; }
    if (!ok) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }

    const msg = [
      'Hi Design Suvidha Digital, I want a Free Growth & WhatsApp Funnel Audit.',
      `Priority: ${selectedGoal}`,
      `Budget: ${document.getElementById('budget-select').value}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Business: ${biz}`,
    ].join('\n');
    window.open(`https://wa.me/919509022983?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    statusEl.textContent = 'WhatsApp opened with your audit request!';
    form.reset();
  });
})();

/* ============================================================
   v4 UI Motion, Scroll Progress, Count-Up & Ambient BG Music
   ============================================================ */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    let ticking = false;
    const updateBar = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      progressBar.style.transform = `scaleX(${pct})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
    }, { passive: true });
    updateBar();
  }

  // 2. One-time IntersectionObserver reveals
  const revealTargets = document.querySelectorAll(
    '.reveal, .pain-card, .svc-card, .campaign-card, .hub-card, .compare-col, .price-card, .review-card'
  );
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => {
      el.classList.add('reveal');
      io.observe(el);
    });
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Smooth KPI Count-Up on Dark Stats Band
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-count'));
    const dec = Number(el.getAttribute('data-decimals') || 0);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const start = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = (target * eased).toFixed(dec);
      el.textContent = `${prefix}${val}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!reduceMotion && counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    counters.forEach((c) => cio.observe(c));
  }

  // 4. Subtle crossfade pulse when switching tabs
  document.querySelectorAll('.wf-tab, .cs-tab, .c-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.closest('.container')?.querySelector('.wf-stage, .cs-panel, .console-feed');
      if (!target || reduceMotion) return;
      target.classList.remove('panel-swap');
      void target.offsetWidth;
      target.classList.add('panel-swap');
    });
  });

  // 5. Royalty-Free Ambient Background Music (Web Audio API warm pad loop)
  const musicBtn = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-label');
  if (musicBtn && musicLabel && (window.AudioContext || window.webkitAudioContext)) {
    let ctx = null;
    let masterGain = null;
    let loopTimer = null;
    let playing = false;
    let userPaused = false;
    let chordIdx = 0;

    // Warm lo-fi corporate progression: Cmaj9 -> Am9 -> Fmaj7 -> G6
    const chords = [
      [130.81, 196.00, 246.94, 293.66, 329.63],
      [110.00, 164.81, 196.00, 246.94, 261.63],
      [174.61, 220.00, 261.63, 329.63],
      [196.00, 246.94, 293.66, 329.63],
    ];

    const playChord = () => {
      if (!ctx || !masterGain || !playing) return;
      const now = ctx.currentTime;
      const notes = chords[chordIdx % chords.length];
      chordIdx++;
      const dur = 4.6;

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(720, now);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(i === 0 ? 0.28 : 0.085, now + 1.1);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + dur + 0.1);
      });
    };

    const setPlayingUI = (on) => {
      musicBtn.classList.toggle('playing', on);
      musicBtn.setAttribute('aria-pressed', String(on));
      musicLabel.textContent = on ? 'Sound On' : 'Ambient Sound';
    };

    const startAudio = async () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx) {
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') await ctx.resume();
      playing = true;
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.16, ctx.currentTime, 0.35);
      playChord();
      clearInterval(loopTimer);
      loopTimer = setInterval(playChord, 4000);
      setPlayingUI(true);
    };

    const stopAudio = () => {
      playing = false;
      clearInterval(loopTimer);
      if (ctx && masterGain) {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
      }
      setPlayingUI(false);
    };

    musicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (playing) {
        userPaused = true;
        stopAudio();
      } else {
        userPaused = false;
        startAudio().catch(() => setPlayingUI(false));
      }
    });

    // Gentle opt-in: start softly on first user click anywhere on page (browser autoplay compliant)
    const onFirstGesture = () => {
      document.removeEventListener('pointerdown', onFirstGesture);
      if (!playing && !userPaused) {
        startAudio().catch(() => setPlayingUI(false));
      }
    };
    document.addEventListener('pointerdown', onFirstGesture, { once: true });
  }
})();
