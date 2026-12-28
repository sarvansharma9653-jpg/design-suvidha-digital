(() => {
  'use strict';
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Live Jaipur IST Clock
  const clockDay = document.getElementById('clock-day');
  const clockTime = document.getElementById('clock-time');
  const updateClock = () => {
    if (!clockDay || !clockTime) return;
    try {
      const now = new Date();
      clockDay.textContent = now.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long' });
      const hm = now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
      const dt = now.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric' });
      clockTime.textContent = `${hm} IST · ${dt}`;
    } catch { /* fallback stays */ }
  };
  updateClock();
  setInterval(updateClock, 30000);

  // 2. Mobile Nav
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

  // 3. Top Scroll Progress Bar
  const progressBar = document.getElementById('scroll-progress');
  const updateProgress = () => {
    if (!progressBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    progressBar.style.transform = `scaleX(${p})`;
  };

  // 4. Orvante-Style Scroll-Scrubbed Word-by-Word Manifesto
  const manifestoEl = document.getElementById('scrub-manifesto');
  let scrubWords = [];
  if (manifestoEl && !reduceMotion) {
    const words = manifestoEl.textContent.trim().split(/\s+/);
    manifestoEl.innerHTML = words.map((w) => `<span class="scrub-word">${w}</span>`).join(' ');
    scrubWords = Array.from(manifestoEl.querySelectorAll('.scrub-word'));
  }
  const updateScrub = () => {
    if (!manifestoEl || !scrubWords.length) return;
    const rect = manifestoEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
    const litCount = Math.round(progress * scrubWords.length);
    scrubWords.forEach((w, i) => w.classList.toggle('lit', i < litCount));
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { updateProgress(); updateScrub(); ticking = false; });
    }
  }, { passive: true });
  updateProgress();
  updateScrub();

  // 5. Sonu-Style Typewriter Copy inside Peach Bento Tile
  const twEl = document.getElementById('typewriter-text');
  if (twEl) {
    const full = twEl.getAttribute('data-text') || '';
    if (reduceMotion) {
      twEl.textContent = full;
    } else {
      let started = false;
      const runType = () => {
        if (started) return;
        started = true;
        let i = 0;
        const step = () => {
          twEl.textContent = full.slice(0, ++i);
          if (i < full.length) setTimeout(step, 32);
        };
        step();
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { runType(); io.disconnect(); } }, { threshold: 0.3 });
        io.observe(twEl);
      } else runType();
    }
  }

  // 6. One-Time Scroll Reveals
  const reveals = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const rio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); rio.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => rio.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 7. Count-Up KPI Numbers
  const counters = document.querySelectorAll('[data-count]');
  const animCount = (el) => {
    const target = Number(el.getAttribute('data-count'));
    const dec = Number(el.getAttribute('data-decimals') || 0);
    const pre = el.getAttribute('data-prefix') || '';
    const suf = el.getAttribute('data-suffix') || '';
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 1100);
      el.textContent = `${pre}${(target * (1 - Math.pow(1 - p, 3))).toFixed(dec)}${suf}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!reduceMotion && counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { animCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.3 });
    counters.forEach((c) => cio.observe(c));
  }

  // 8. Filterable 11 Services
  document.querySelectorAll('[data-service-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-service-filter');
      document.querySelectorAll('[data-service-filter]').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      document.querySelectorAll('#services-grid .dir-card').forEach((c) => {
        c.hidden = f !== 'all' && c.getAttribute('data-category') !== f;
      });
    });
  });

  // 9. Interactive WhatsApp Bot Demo
  const chat = document.getElementById('wa-demo-chat');
  const replies = {
    ads: ['Meta & Google Ads', 'Our managed Meta Ads accounts generated 626 verified leads (465 real estate + 161 B2B/DM). Share your city & business for a custom campaign blueprint!'],
    social: ['Social Media Handling', 'Full monthly management for IG, FB & YouTube Shorts — Reels editing, carousels, Hinglish captions, scheduling & DM keyword automation.'],
    bot: ['WhatsApp Automation', 'Every ad lead, form, or Reel comment gets an instant <5s WhatsApp reply, interactive menu, Google Sheet sync & follow-up reminders.'],
    realestate: ['Real Estate Leads', 'Our PCRE Jaipur campaigns delivered 465 leads — including 374 Vatika Villa leads at ₹7.88/lead! Want a site-visit funnel for your project?'],
  };
  document.querySelectorAll('#wa-demo-buttons button[data-reply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pair = replies[btn.getAttribute('data-reply')];
      if (!pair || !chat) return;
      const u = document.createElement('div');
      u.className = 'bubble user'; u.textContent = pair[0]; chat.appendChild(u);
      chat.scrollTop = chat.scrollHeight;
      setTimeout(() => {
        const b = document.createElement('div');
        b.className = 'bubble bot'; b.innerHTML = `${pair[1]}<time>&lt;5s auto-reply</time>`; chat.appendChild(b);
        chat.scrollTop = chat.scrollHeight;
      }, 280);
    });
  });

  // 10. Tabbed Case Studies
  const csData = {
    vatika: {
      tag: 'Pink City Real Estate · Shree Aangan Account',
      title: '374 Villa buyer leads at ₹7.88 per lead in Vatika, Jaipur',
      summary: 'Targeted Hinglish hook (“कब तक किराये के मकान में रहेंगे आप?”) paired with ₹18.50L–₹35.50L pricing clarity and an 80% home loan offer inside a streamlined Meta Lead Form.',
      m: [['374', 'Leads (Form)'], ['₹7.88', 'Cost Per Lead'], ['₹2,948', 'Amount Spent'], ['58,061', 'Impressions']],
    },
    jagatpura: {
      tag: 'Pink City Real Estate · Commercial Lead Ads',
      title: '45 high-ticket commercial leads at ₹31.34/lead',
      summary: 'Positioned a ₹1.80 Cr ready-to-shift JDA-approved corner building near Gyan Vihar College with qualifying questions & WhatsApp follow-up.',
      m: [['45', 'Leads (Form)'], ['₹31.34', 'Cost Per Lead'], ['₹1,410', 'Amount Spent'], ['13,470', 'Impressions']],
    },
    township: {
      tag: 'Pink City Real Estate · Shree Aangan Township',
      title: '150,443 local reach at ₹2.73/1k + 18 plot leads',
      summary: 'Local awareness video ads paired with budget-filtered lead forms (₹30L–₹60L+) for the 136-Bigha Ramayan-themed township.',
      m: [['150K+', 'Local Reach'], ['₹2.73', 'Per 1K Reached'], ['18', 'Township Leads'], ['183K+', 'Impressions']],
    },
    ds: {
      tag: 'Design Suvidha · Printing & Digital Marketing',
      title: '161 B2B & DM leads + 56,954 Jaipur reach @ ₹1.83/1k',
      summary: 'Free sample visit hook drove 135 bulk ID card leads at ₹28.15/lead, while Jaipur Digital Marketing consultation ads drove 16 leads at ₹48.33/lead.',
      m: [['161', 'Total Leads'], ['₹28.15', 'Best CPL'], ['56,954', 'Local Reach'], ['₹5,111', 'Total Spend']],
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
      document.getElementById('cs-metrics').innerHTML = c.m.map((item, idx) => `<div><strong class="${idx === 1 ? 'text-orange' : ''}">${item[0]}</strong><span>${item[1]}</span></div>`).join('');
      const stage = document.getElementById('cs-panel');
      if (stage && !reduceMotion) { stage.classList.remove('panel-swap'); void stage.offsetWidth; stage.classList.add('panel-swap'); }
    });
  });

  // 11. ROI Calculator
  const cN = document.getElementById('calc-niche'), cB = document.getElementById('calc-budget'), cR = document.getElementById('calc-reply');
  const rLab = { 1: '<5 min (Automated)', 2: '30–60 min', 3: '4+ hours (Manual)', 4: 'Next day' };
  const rLoss = { 1: 0.05, 2: 0.18, 3: 0.30, 4: 0.45 };
  const fmt = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const upCalc = () => {
    if (!cN || !cB || !cR) return;
    const b = Number(cB.value), [lo, hi] = cN.value.split(',').map(Number), r = Number(cR.value);
    const minL = Math.max(1, Math.round(b / hi)), maxL = Math.max(minL + 1, Math.round(b / lo));
    document.getElementById('calc-budget-val').textContent = fmt(b);
    document.getElementById('calc-reply-val').textContent = rLab[r];
    document.getElementById('calc-leads').textContent = `${minL} – ${maxL}`;
    document.getElementById('calc-lost').textContent = r === 1 ? 'Minimal (~5%)' : `~${Math.round(minL * rLoss[r])} – ${Math.round(maxL * rLoss[r])}`;
    const msg = `Hi Design Suvidha Digital, I used your ROI Calculator (${cN.options[cN.selectedIndex].text.split(' (')[0]}, ${fmt(b)}/mo, reply time: ${rLab[r]}). Share my growth plan!`;
    document.getElementById('calc-wa-btn').href = `https://wa.me/919509022983?text=${encodeURIComponent(msg)}`;
  };
  if (cN && cB && cR) { [cN, cB, cR].forEach((el) => el.addEventListener('input', upCalc)); upCalc(); }

  // 12. Lazy YouTube Embeds & Expand Toggles
  document.querySelectorAll('.video-facade[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-yt');
      if (!id || btn.querySelector('iframe')) return;
      const ifr = document.createElement('iframe');
      ifr.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      ifr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      ifr.allowFullscreen = true;
      btn.appendChild(ifr);
      btn.querySelector('img').style.visibility = 'hidden';
      btn.querySelector('.play-btn').style.display = 'none';
    });
  });
  const mkToggle = (id, sel, a, b) => {
    const el = document.getElementById(id); if (!el) return; let o = false;
    el.addEventListener('click', () => { o = !o; document.querySelectorAll(`${sel} .is-extra`).forEach((x) => { x.hidden = !o; }); el.textContent = o ? b : a; });
  };
  mkToggle('toggle-campaigns-btn', '#campaigns-grid', 'Show all 11 campaigns', 'Show fewer campaigns');
  mkToggle('toggle-reviews-btn', '#reviews-grid', 'Read all 12 reviews', 'Show fewer reviews');

  // 13. 2-Step Audit Form
  let goal = 'Meta & Google Ads';
  document.querySelectorAll('.c-pill[data-goal]').forEach((p) => p.addEventListener('click', () => {
    document.querySelectorAll('.c-pill').forEach((x) => x.classList.remove('active')); p.classList.add('active'); goal = p.getAttribute('data-goal');
  }));
  const s1 = document.getElementById('form-step-1'), s2 = document.getElementById('form-step-2'), i1 = document.getElementById('ind-step-1'), i2 = document.getElementById('ind-step-2');
  document.getElementById('next-step-btn')?.addEventListener('click', () => { s1.hidden = true; s2.hidden = false; i1.classList.remove('active'); i2.classList.add('active'); });
  document.getElementById('back-step-btn')?.addEventListener('click', () => { s2.hidden = true; s1.hidden = false; i2.classList.remove('active'); i1.classList.add('active'); });
  document.getElementById('audit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nI = document.getElementById('full-name'), pI = document.getElementById('phone'), bI = document.getElementById('business');
    const nE = document.getElementById('err-name'), pE = document.getElementById('err-phone'), bE = document.getElementById('err-business'), st = document.getElementById('form-status');
    [nI, pI, bI].forEach((x) => x.removeAttribute('aria-invalid')); nE.textContent = pE.textContent = bE.textContent = st.textContent = '';
    let ok = true;
    if (nI.value.trim().length < 2) { nE.textContent = 'Enter your name.'; nI.setAttribute('aria-invalid', 'true'); ok = false; }
    if (pI.value.replace(/\D/g, '').length < 10) { pE.textContent = 'Enter 10-digit WhatsApp number.'; pI.setAttribute('aria-invalid', 'true'); ok = false; }
    if (bI.value.trim().length < 2) { bE.textContent = 'Enter business & city.'; bI.setAttribute('aria-invalid', 'true'); ok = false; }
    if (!ok) return;
    const msg = `Hi Design Suvidha Digital, I want a Free Growth Audit.\nGoal: ${goal}\nBudget: ${document.getElementById('budget-select').value}\nName: ${nI.value.trim()}\nPhone: ${pI.value.trim()}\nBusiness: ${bI.value.trim()}`;
    window.open(`https://wa.me/919509022983?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    st.textContent = 'WhatsApp opened with your audit brief!';
    e.target.reset();
  });

  // 14. Royalty-Free Web Audio Ambient Background Music
  const mBtn = document.getElementById('music-toggle'), mLbl = document.getElementById('music-label');
  if (mBtn && mLbl && (window.AudioContext || window.webkitAudioContext)) {
    let ctx = null, master = null, timer = null, playing = false, mutedByUser = false, idx = 0;
    const chords = [[130.81, 196.00, 246.94, 293.66, 329.63], [110.00, 164.81, 196.00, 246.94, 261.63], [174.61, 220.00, 261.63, 329.63], [196.00, 246.94, 293.66, 329.63]];
    const playChord = () => {
      if (!ctx || !master || !playing) return;
      const now = ctx.currentTime, notes = chords[idx++ % chords.length];
      notes.forEach((f, i) => {
        const osc = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        osc.type = i === 0 ? 'sine' : 'triangle'; osc.frequency.setValueAtTime(f, now);
        lp.type = 'lowpass'; lp.frequency.setValueAtTime(720, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(i === 0 ? 0.28 : 0.08, now + 1.1);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);
        osc.connect(lp); lp.connect(g); g.connect(master); osc.start(now); osc.stop(now + 4.6);
      });
    };
    const setUI = (on) => { mBtn.classList.toggle('playing', on); mBtn.setAttribute('aria-pressed', String(on)); mLbl.textContent = on ? 'Sound On' : 'Ambient Sound'; };
    const start = async () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.setValueAtTime(0.0001, ctx.currentTime); master.connect(ctx.destination); }
      if (ctx.state === 'suspended') await ctx.resume();
      playing = true; master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.35);
      playChord(); clearInterval(timer); timer = setInterval(playChord, 4000); setUI(true);
    };
    const stop = () => {
      playing = false; clearInterval(timer);
      if (ctx && master) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2); }
      setUI(false);
    };
    mBtn.addEventListener('click', (e) => { e.stopPropagation(); if (playing) { mutedByUser = true; stop(); } else { mutedByUser = false; start().catch(() => setUI(false)); } });
    document.addEventListener('pointerdown', () => { if (!playing && !mutedByUser) start().catch(() => setUI(false)); }, { once: true });
  }
})();
