// Design Suvidha AI Office — Visual Team Website Controller (Root-Relative, Privacy-Safe)
const REVENUE_GOAL = 100000;

const CEO = {
  id: 'ceo',
  agentId: 'ai_ceo',
  person: 'Aarav Mehta',
  title: 'AI CEO & Master Manager',
  dept: '1. Executive Leadership',
  avatar: '/hq/avatars/ceo-aarav.jpg',
  tasks: [
    'Reviewing today\'s sprint across all 6 departments & ₹1L target...',
    'Auditing Vikram\'s shortlisted Jaipur & Ludhiana leads before outreach...',
    'Checking Ananya\'s Viral Reel v2 (Google Gemini TTS) for final approval...',
    'Preparing your concise Daily Executive CEO Report...'
  ],
  duties: [
    'Assigns daily sprint tasks to all 6 Department Heads',
    'Reviews outputs for accuracy (zero fake stats, zero exposed secrets)',
    'Coordinates handoffs: Lead Gen → Outreach → Sales → Client Support',
    'Compiles Daily CEO Report & flags Owner Approval items'
  ]
};

const DEPARTMENTS = [
  {
    id: 'social', group: 'growth',
    name: 'Social Media Department',
    leadName: 'Ananya Sharma', leadRole: 'Head of Social Media',
    avatar: '/hq/avatars/social-ananya.jpg',
    nowDoing: 'Queuing Viral Reel v2 (Google Gemini TTS) & 6-slide carousel across IG, FB, YT, GBP, LinkedIn & X.',
    agents: [
      { id: 'sm_mgr', name: 'Social Media Manager', role: 'Oversees all 6 accounts, comments & weekly engagement.', mode: 'Semi-Auto' },
      { id: 'sm_writer', name: 'Content Writer', role: 'Writes Hinglish hooks, captions, LinkedIn posts & X threads.', mode: 'Auto Draft' },
      { id: 'sm_design', name: 'Graphic Design Agent', role: 'Designs 1080×1350 carousels, 16:9 thumbnails & banners.', mode: 'Auto Draft' },
      { id: 'sm_video', name: 'Video / Reels Agent', role: 'Builds 9:16 Reels with Google Gemini 2.5 Flash TTS.', mode: 'Auto Draft' },
      { id: 'sm_publish', name: 'Publishing Agent', role: 'Schedules approved content for peak IST active hours.', mode: 'Approval' }
    ]
  },
  {
    id: 'leadgen', group: 'revenue',
    name: 'Lead Generation Department',
    leadName: 'Vikram Rathore', leadRole: 'Head of Lead Generation',
    avatar: '/hq/avatars/leadgen-vikram.jpg',
    nowDoing: 'Scoring Jaipur & Ludhiana schools, clinics, builders, salons & gyms from Google Maps & Search.',
    agents: [
      { id: 'lg_hunter', name: 'Lead Hunter Agent', role: 'Finds real businesses on Maps, Search, Justdial, IndiaMART, LI, FB & IG.', mode: 'Auto' },
      { id: 'lg_research', name: 'Business Research Agent', role: 'Checks website, ad presence & social gaps per prospect.', mode: 'Auto' },
      { id: 'lg_dm', name: 'Decision Maker Finder', role: 'Locates public business phone/email contacts only.', mode: 'Auto' },
      { id: 'lg_qual', name: 'Lead Qualification Agent', role: 'Scores ICP fit (0–10) & assigns ₹9,999–₹49,999 plan.', mode: 'Auto' }
    ]
  },
  {
    id: 'outreach', group: 'revenue',
    name: 'Email & WhatsApp Outreach',
    leadName: 'Priya Verma', leadRole: 'Head of Outreach & Replies',
    avatar: '/hq/avatars/outreach-priya.jpg',
    nowDoing: 'Drafting personalized School Admission Season & New Year Gym WhatsApp/Email messages awaiting approval.',
    agents: [
      { id: 'out_email', name: 'Email Outreach Agent', role: 'Short plain-text cold & warm email sequences.', mode: 'Approval' },
      { id: 'out_wa', name: 'WhatsApp Outreach Agent', role: 'Personalized 1-to-1 & Cloud API template drafts.', mode: 'Approval' },
      { id: 'out_fu', name: 'Follow-up Agent', role: 'Day 1 / Day 3 / Day 7 warm nudges & voice-note scripts.', mode: 'Approval' },
      { id: 'out_reply', name: 'Reply Handling Agent', role: 'Drafts objection replies & passes hot leads to Sales.', mode: 'Approval' }
    ]
  },
  {
    id: 'sales', group: 'revenue',
    name: 'Sales & Closing Department',
    leadName: 'Rohan Kulkarni', leadRole: 'Head of Sales & Closing',
    avatar: '/hq/avatars/sales-rohan.jpg',
    nowDoing: 'Preparing ₹24,999 School Admission proposals & IST appointment confirmation alerts for CRM.',
    agents: [
      { id: 'sales_asst', name: 'Sales Assistant', role: 'Captures client goals, city, urgency & budget.', mode: 'Auto Draft' },
      { id: 'sales_quote', name: 'Quotation Agent', role: 'Drafts tailored monthly & one-time service quotations.', mode: 'Approval' },
      { id: 'sales_close', name: 'Client Conversion Agent', role: 'Books IST calls & updates CRM pipeline stages.', mode: 'Approval' }
    ]
  },
  {
    id: 'analytics', group: 'ops',
    name: 'Research & Analytics',
    leadName: 'Neha Joshi', leadRole: 'Head of Research & Analytics',
    avatar: '/hq/avatars/analytics-neha.jpg',
    nowDoing: 'Tracking competitor Meta Ads Reels & monitoring progress toward the ₹1,00,000 January target.',
    agents: [
      { id: 'an_comp', name: 'Competitor Research Agent', role: 'Analyses winning hooks, offers & agency funnels.', mode: 'Auto' },
      { id: 'an_mkt', name: 'Market Research Agent', role: 'Spots seasonal peaks (Admissions, Gyms, Weddings).', mode: 'Auto' },
      { id: 'an_perf', name: 'Performance Analyst', role: 'Builds daily, weekly & monthly KPI scorecards.', mode: 'Auto' }
    ]
  },
  {
    id: 'support', group: 'ops',
    name: 'Client Support Department',
    leadName: 'Kabir Nair', leadRole: 'Head of Client Success',
    avatar: '/hq/avatars/support-kabir.jpg',
    nowDoing: 'Drafting weekly progress summaries & keeping all 26 existing client accounts warm for referrals.',
    agents: [
      { id: 'sup_cust', name: 'Customer Support Agent', role: 'Drafts warm Hinglish/English answers to client queries.', mode: 'Approval' },
      { id: 'sup_upd', name: 'Project Update Agent', role: 'Weekly updates on Ads, Reels, Websites & WA Bots.', mode: 'Auto Draft' }
    ]
  }
];

const PLATFORMS = [
  { name: 'Instagram', handle: '@designsuvidha', role: 'Reels, Carousels & GROWTH DM CTA', slot: '7:30 PM IST' },
  { name: 'Facebook', handle: 'facebook.com/designsuvidha', role: 'Reels, Lead Ads & Local Reach', slot: '7:30 PM IST' },
  { name: 'YouTube', handle: '@Designsuvidha', role: 'Shorts & Long Case-Study Videos', slot: '8:00 PM IST' },
  { name: 'Google Business Profile', handle: 'Jaipur HQ & Ludhiana Hub', role: 'Local SEO Posts & Reviews', slot: '11:00 AM IST' },
  { name: 'LinkedIn', handle: 'Design Suvidha Digital', role: 'B2B Founder Case Studies', slot: '10:00 AM IST' },
  { name: 'X (Twitter)', handle: 'Brand Updates', role: 'Short Marketing Threads & Proof', slot: '1:30 PM IST' }
];

const INITIAL_SOCIAL = [
  { id: 'sq1', title: 'Viral Reel v2 — "Boost Button Band Karo" (Google Gemini TTS, 38.8s)', platforms: 'IG · FB · YT Shorts', slot: '1 Jan 2027 · 7:30 PM IST', status: 'Pending Approval' },
  { id: 'sq2', title: 'Day 1 Carousel — "₹7.88 Mein Real Lead Kaise Aayi?" (6 Slides)', platforms: 'IG · LinkedIn · GBP', slot: '1 Jan 2027 · 12:30 PM IST', status: 'Pending Approval' },
  { id: 'sq3', title: 'School Admission Season Reel — St. Angels 5.8x ROAS / 150+ Students', platforms: 'IG · FB · YT Shorts', slot: '2 Jan 2027 · 7:30 PM IST', status: 'Draft Ready' },
  { id: 'sq4', title: 'LinkedIn + X Thread — 3-Step Meta Ads + WhatsApp Bot System', platforms: 'LinkedIn · X', slot: '2 Jan 2027 · 10:00 AM IST', status: 'Draft Ready' }
];

const INITIAL_APPROVALS = [
  { id: 'ap1', channel: 'WhatsApp', target: 'Schools Batch (22 Existing + New Leads)', subject: 'School Admission Season (Jan–Apr 2027)',
    body: 'Namaste [School Name] team, main Sarvan Sharma — Design Suvidha (Pratap Nagar HQ) se. Humne St. Angels Academy ke Admission Drive mein 5.8x ROAS aur 150+ students laye. Jan–Mar admission season ke liye Meta Ads + WhatsApp enquiry automation plan 10 min mein dikhaun?\n\nReply "STOP" if not relevant.', status: 'Pending' },
  { id: 'ap2', channel: 'WhatsApp', target: 'Fitness Gyms (New Year Peak)', subject: '7-Day Trial Pass Meta Ad + WA Booking',
    body: 'Hi Team [Gym Name], Jan New Year resolution memberships ka peak abhi start ho raha hai! Main Sarvan — Design Suvidha (Jaipur) se. Kya 7-day Trial Pass Meta Ad + WhatsApp auto-booking setup 10 min mein dikhaun?', status: 'Pending' },
  { id: 'ap3', channel: 'Email', target: 'Builders / Clinics / Schools (Public Emails)', subject: 'quick growth idea for [Business Name]',
    body: 'Hi [Team / Principal / Doctor],\n\nWe helped local businesses generate 626+ verified Meta leads (lowest Rs 7.88/lead), including 5.8x ROAS for St. Angels Academy and 6.1x ROAS for Loknath Pest Control.\n\nHappy to share a free 10-min growth audit showing how [Business Name] can add WhatsApp-automated enquiries this January.\n\nSarvan Sharma | Design Suvidha Digital\nWhatsApp: +91 9509022983 | digital.designsuvidha.com\nIf not relevant, reply "no".', status: 'Pending' },
  { id: 'ap4', channel: 'WhatsApp', target: 'Instagram Comment "GROWTH" Auto-DM', subject: 'ManyChat Free Auto-DM Reply',
    body: 'Hi! Design Suvidha Digital se comment karne ke liye thanks. Yeh raha aapka Free 10-min Growth Audit & 3-Step Meta Ads + WhatsApp plan: https://digital.designsuvidha.com\n\nWhatsApp direct: https://wa.me/919509022983?text=GROWTH', status: 'Pending' }
];

const STACK = [
  { name: 'Vercel Cloud', desc: 'Hosts digital.designsuvidha.com, /hq & WhatsApp CRM 24/7', status: 'Live' },
  { name: 'WhatsApp Cloud API CRM', desc: 'designsuvidha.com/crm with PIN auth & owner alert', status: 'Live' },
  { name: 'Private GitHub Repo', desc: 'design-suvidha-ai-studio (playbooks, leads, media)', status: 'Live' },
  { name: 'Google Drive + Colab T4 GPU', desc: 'Free GPU video, Whisper & carousel studio', status: 'Live' },
  { name: 'Google Gemini 2.5 Flash TTS', desc: 'Expressive Hinglish voiceovers (HTTP 200)', status: 'Live' },
  { name: 'ManyChat (Free Plan)', desc: 'Official IG Comment "GROWTH" → Auto-DM', status: 'Connect' },
  { name: 'Google Sheets', desc: 'Shared live lead & approval database', status: 'Connect' },
  { name: 'n8n Automation', desc: '24/7 workflow automation across Gmail, CRM & Meta', status: 'Connect' },
  { name: 'Supabase (Free Postgres)', desc: 'Persistent DB for WhatsApp webhook chats', status: 'Connect' },
  { name: 'Gmail + Calendar', desc: 'Approved email sends & meeting scheduling', status: 'Connect' }
];

const load = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

let pausedMap = load('ds_hq_paused', {});
let socialQueue = load('ds_hq_social', INITIAL_SOCIAL);
let approvals = load('ds_hq_approvals', INITIAL_APPROVALS);
let leads = load('ds_hq_leads', []);
let deals = load('ds_hq_deals', []);
let deptFilter = 'all';
let tickerIdx = 0;

function toast(msg) {
  const el = document.getElementById('hq-toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window._hqT);
  window._hqT = setTimeout(() => { el.hidden = true; }, 2300);
}

// Clock & live CEO task ticker
function updateClock() {
  const now = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });
  document.getElementById('ist-clock').textContent = `${now.toUpperCase()} IST`;
}
updateClock();
setInterval(updateClock, 15000);
setInterval(() => {
  tickerIdx = (tickerIdx + 1) % CEO.tasks.length;
  const el = document.getElementById('ceo-ticker');
  if (el) el.textContent = CEO.tasks[tickerIdx];
}, 4500);

// Tabs
function switchTab(tab) {
  document.querySelectorAll('.tab-link').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.page-section').forEach(s => s.classList.toggle('active', s.id === `tab-${tab}`));
  if (tab === 'reports') renderReport();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('.tab-link').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.jump)));

function countAgents() {
  let total = 1, active = pausedMap[CEO.agentId] ? 0 : 1;
  DEPARTMENTS.forEach(d => d.agents.forEach(a => { total++; if (!pausedMap[a.id]) active++; }));
  return { total, active };
}

function updateStats() {
  const { total, active } = countAgents();
  document.getElementById('hero-active-count').textContent = active;
  document.getElementById('kpi-agents').textContent = `${active}/${total}`;
  document.getElementById('nav-leads').textContent = leads.length;
  document.getElementById('nav-appr').textContent = approvals.filter(a => a.status === 'Pending').length;
  const won = deals.filter(d => d.stage === 'Won').reduce((s, d) => s + Number(d.value || 0), 0);
  const pct = Math.min(100, Math.round((won / REVENUE_GOAL) * 100));
  document.getElementById('kpi-rev').textContent = `₹${won.toLocaleString('en-IN')}`;
  document.getElementById('goal-pct').textContent = `${pct}%`;
  document.getElementById('goal-fill').style.width = `${pct}%`;

  const ceoPaused = !!pausedMap[CEO.agentId];
  const ceoBtn = document.getElementById('ceo-toggle-btn');
  ceoBtn.textContent = ceoPaused ? 'Paused (Resume)' : 'Active';
  const ceoBadge = document.querySelector('.ceo-spotlight .status-badge');
  ceoBadge.className = `status-badge ${ceoPaused ? 'paused' : 'online'}`;
  ceoBadge.innerHTML = `<i class="pulse-dot"></i> ${ceoPaused ? 'PAUSED' : 'WORKING'}`;
}

function renderTeamGrid() {
  const grid = document.getElementById('team-grid');
  const shown = DEPARTMENTS.filter(d => deptFilter === 'all' || d.group === deptFilter);
  grid.innerHTML = shown.map(d => {
    const act = d.agents.filter(a => !pausedMap[a.id]).length;
    const allPaused = act === 0;
    return `
      <article class="member-card ${allPaused ? 'is-paused' : ''}">
        <div class="member-photo-wrap">
          <img src="${d.avatar}" alt="${d.leadName} — ${d.leadRole}" class="member-photo" loading="lazy">
          <span class="status-badge ${allPaused ? 'paused' : 'online'}">
            <i class="pulse-dot"></i> ${allPaused ? 'PAUSED' : `${act}/${d.agents.length} LIVE`}
          </span>
        </div>
        <div class="member-body">
          <span class="dept-tag">${d.name.toUpperCase()}</span>
          <h3>${d.leadName}</h3>
          <p class="member-role">${d.leadRole}</p>
          <div class="live-task">
            <small>CURRENTLY DOING</small>
            ${d.nowDoing}
          </div>
          <div class="sub-chips">
            ${d.agents.map(a => `<span class="sub-chip">${a.name.replace(' Agent', '')}</span>`).join('')}
          </div>
          <div class="member-actions">
            <button class="btn-sm btn-primary" data-inspect="${d.id}">View Desk →</button>
            <button class="btn-sm ${allPaused ? 'btn-ok' : 'btn-warn'}" data-toggle-dept="${d.id}">${allPaused ? 'Resume Dept' : 'Pause Dept'}</button>
          </div>
        </div>
      </article>`;
  }).join('');

  grid.querySelectorAll('[data-inspect]').forEach(btn => btn.addEventListener('click', () => openDesk(btn.dataset.inspect)));
  grid.querySelectorAll('[data-toggle-dept]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dept = DEPARTMENTS.find(x => x.id === btn.dataset.toggleDept);
      const allPaused = dept.agents.every(a => !!pausedMap[a.id]);
      dept.agents.forEach(a => { pausedMap[a.id] = !allPaused; });
      save('ds_hq_paused', pausedMap);
      refreshAll();
      toast(allPaused ? `${dept.leadName}'s team resumed` : `${dept.leadName}'s team paused`);
    });
  });
}

document.querySelectorAll('[data-dept-filter]').forEach(ch => {
  ch.addEventListener('click', () => {
    deptFilter = ch.dataset.deptFilter;
    document.querySelectorAll('[data-dept-filter]').forEach(c => c.classList.toggle('active', c === ch));
    renderTeamGrid();
  });
});

function renderRoster() {
  const c = document.getElementById('roster-container');
  c.innerHTML = DEPARTMENTS.map(d => `
    <div class="dept-block">
      <div class="dept-title-row">
        <img src="${d.avatar}" alt="${d.leadName}" class="dept-mini-avatar">
        <div>
          <h3>${d.name}</h3>
          <span class="muted">Led by ${d.leadName}</span>
        </div>
      </div>
      <div class="roster-grid">
        ${d.agents.map(a => {
          const paused = !!pausedMap[a.id];
          return `
            <article class="agent-tile ${paused ? 'is-paused' : ''}">
              <div class="row-between">
                <strong>${a.name}</strong>
                <span class="${paused ? 'pill-wait' : 'pill-ok'}">${paused ? 'PAUSED' : 'ACTIVE'}</span>
              </div>
              <p>${a.role}</p>
              <div class="row-between" style="margin-top:auto;">
                <span class="muted" style="font-size:0.75rem;">${a.mode}</span>
                <button class="btn-sm ${paused ? 'btn-ok' : 'btn-warn'}" data-toggle-agent="${a.id}">${paused ? 'Resume' : 'Pause'}</button>
              </div>
            </article>`;
        }).join('')}
      </div>
    </div>
  `).join('');

  c.querySelectorAll('[data-toggle-agent]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleAgent;
      pausedMap[id] = !pausedMap[id];
      save('ds_hq_paused', pausedMap);
      refreshAll();
      toast(pausedMap[id] ? 'Agent paused' : 'Agent resumed');
    });
  });
}

// Modal Desk View
function openDesk(id) {
  const modal = document.getElementById('desk-modal');
  const body = document.getElementById('modal-body');
  if (id === 'ceo') {
    body.innerHTML = `
      <div class="modal-hero">
        <img src="${CEO.avatar}" alt="${CEO.person}">
        <div>
          <span class="dept-tag">${CEO.dept}</span>
          <h2>${CEO.person}</h2>
          <p class="muted">${CEO.title}</p>
        </div>
      </div>
      <div class="live-task" style="margin-bottom:16px;"><small>CURRENTLY DOING</small>${CEO.tasks[tickerIdx]}</div>
      <h4 style="margin-bottom:10px;">Core Responsibilities</h4>
      <ul class="rule-list">${CEO.duties.map(x => `<li><span class="pill-ok">✓</span> ${x}</li>`).join('')}</ul>`;
  } else {
    const d = DEPARTMENTS.find(x => x.id === id);
    body.innerHTML = `
      <div class="modal-hero">
        <img src="${d.avatar}" alt="${d.leadName}">
        <div>
          <span class="dept-tag">${d.name.toUpperCase()}</span>
          <h2>${d.leadName}</h2>
          <p class="muted">${d.leadRole} · ${d.agents.length} sub-agents reporting</p>
        </div>
      </div>
      <div class="live-task" style="margin-bottom:16px;"><small>CURRENTLY DOING</small>${d.nowDoing}</div>
      <h4 style="margin-bottom:10px;">Team Members Under ${d.leadName.split(' ')[0]}</h4>
      <div class="stack-list">
        ${d.agents.map(a => `
          <div class="queue-item" style="padding:12px;">
            <div class="queue-head">
              <strong>${a.name}</strong>
              <span class="${pausedMap[a.id] ? 'pill-wait' : 'pill-ok'}">${pausedMap[a.id] ? 'PAUSED' : a.mode}</span>
            </div>
            <p class="muted" style="font-size:0.82rem;">${a.role}</p>
          </div>`).join('')}
      </div>`;
  }
  modal.hidden = false;
}
document.querySelector('[data-inspect="ceo"]').addEventListener('click', () => openDesk('ceo'));
document.getElementById('modal-close').addEventListener('click', () => { document.getElementById('desk-modal').hidden = true; });
document.getElementById('desk-modal').addEventListener('click', (e) => { if (e.target.id === 'desk-modal') e.target.hidden = true; });

document.getElementById('ceo-toggle-btn').addEventListener('click', () => {
  pausedMap[CEO.agentId] = !pausedMap[CEO.agentId];
  save('ds_hq_paused', pausedMap);
  refreshAll();
});
document.getElementById('btn-toggle-all').addEventListener('click', () => {
  DEPARTMENTS.forEach(d => d.agents.forEach(a => pausedMap[a.id] = true));
  save('ds_hq_paused', pausedMap);
  refreshAll();
  toast('All non-CEO agents paused');
});
document.getElementById('btn-resume-all').addEventListener('click', () => {
  pausedMap = {};
  save('ds_hq_paused', pausedMap);
  refreshAll();
  toast('All 22 agents active!');
});

// Social & Stack
function renderSocialAndStack() {
  document.getElementById('platform-grid').innerHTML = PLATFORMS.map(p => `
    <div class="mini-tile">
      <div class="row-between"><strong>${p.name}</strong><span class="pill-live">ACTIVE</span></div>
      <span>${p.handle}</span>
      <span>${p.role}</span>
      <strong class="txt-lime" style="font-size:0.76rem;">Best IST: ${p.slot}</strong>
    </div>`).join('');

  document.getElementById('social-queue').innerHTML = socialQueue.map(q => `
    <div class="queue-item">
      <div class="queue-head">
        <div><strong>${q.title}</strong><div class="muted">${q.platforms} · ${q.slot}</div></div>
        <span class="${q.status === 'Approved & Scheduled' ? 'pill-ok' : 'pill-wait'}">${q.status}</span>
      </div>
      <div class="btn-group">
        <button class="btn-sm btn-ok" data-approve-sq="${q.id}">${q.status === 'Approved & Scheduled' ? 'Reset Pending' : 'Approve & Mark Scheduled'}</button>
      </div>
    </div>`).join('');

  document.querySelectorAll('[data-approve-sq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = socialQueue.find(x => x.id === btn.dataset.approveSq);
      item.status = item.status === 'Approved & Scheduled' ? 'Pending Approval' : 'Approved & Scheduled';
      save('ds_hq_social', socialQueue);
      renderSocialAndStack();
      toast('Social queue updated');
    });
  });

  document.getElementById('stack-grid').innerHTML = STACK.map(s => `
    <div class="mini-tile">
      <div class="row-between"><strong>${s.name}</strong><span class="${s.status === 'Live' ? 'pill-live' : 'pill-next'}">${s.status.toUpperCase()}</span></div>
      <span>${s.desc}</span>
    </div>`).join('');
}

// Leads CSV Import
function parseCSV(text) {
  const rows = []; let row = [], cell = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], nx = text[i + 1];
    if (ch === '"' && inQ && nx === '"') { cell += '"'; i++; }
    else if (ch === '"') inQ = !inQ;
    else if (ch === ',' && !inQ) { row.push(cell); cell = ''; }
    else if ((ch === '\n' || ch === '\r') && !inQ) { if (cell.length || row.length) { row.push(cell); rows.push(row); row = []; cell = ''; } }
    else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
document.getElementById('csv-input').addEventListener('change', (e) => {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const rows = parseCSV(reader.result);
    if (rows.length < 2) { toast('CSV seems empty'); return; }
    const hdr = rows[0].map(h => h.trim().toLowerCase());
    const idx = (k) => hdr.findIndex(h => h.includes(k));
    leads = rows.slice(1).filter(r => r.some(Boolean)).map((r, i) => ({
      id: 'ld_' + i, name: r[idx('business')] || r[1] || 'Lead', area: r[idx('city')] || r[2] || '',
      category: r[idx('category')] || r[3] || '', phone: r[idx('phone')] || '', email: r[idx('email')] || '',
      plan: r[idx('plan')] || r[7] || '', wa: r[idx('whatsapp')] || '', stage: 'New'
    }));
    save('ds_hq_leads', leads); renderLeads(); updateStats();
    toast(`Imported ${leads.length} leads locally!`);
  };
  reader.readAsText(file);
});
document.getElementById('btn-clear-leads').addEventListener('click', () => { leads = []; save('ds_hq_leads', leads); renderLeads(); updateStats(); });
document.getElementById('lead-search').addEventListener('input', renderLeads);
document.getElementById('lead-stage-filter').addEventListener('change', renderLeads);

function renderLeads() {
  const q = document.getElementById('lead-search').value.toLowerCase();
  const sf = document.getElementById('lead-stage-filter').value;
  const tb = document.getElementById('leads-tbody');
  const filtered = leads.filter(l => (!q || `${l.name} ${l.area} ${l.category} ${l.plan}`.toLowerCase().includes(q)) && (sf === 'all' || l.stage === sf));
  if (!filtered.length) {
    tb.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;padding:26px;">No leads loaded yet. Click <strong>Import Leads CSV</strong> to load your private <code>day1-40-real-leads.csv</code> locally.</td></tr>`;
    return;
  }
  tb.innerHTML = filtered.map(l => `
    <tr>
      <td><strong>${l.name}</strong><div class="muted">${l.email || l.phone || ''}</div></td>
      <td>${l.area}</td><td>${l.category}</td><td>${l.plan}</td>
      <td><select class="hq-select" data-lead-stage="${l.id}" style="padding:5px 8px;min-width:120px;">${['New','Contacted','Qualified','Call Booked','Closed'].map(st => `<option ${l.stage === st ? 'selected' : ''}>${st}</option>`).join('')}</select></td>
      <td>${l.wa ? `<a class="btn-sm btn-ok" href="${l.wa}" target="_blank" rel="noopener noreferrer">Approve &amp; WA ↗</a>` : `<span class="muted">Email/Call</span>`}</td>
    </tr>`).join('');
  tb.querySelectorAll('[data-lead-stage]').forEach(sel => sel.addEventListener('change', () => {
    const ld = leads.find(x => x.id === sel.dataset.leadStage); ld.stage = sel.value; save('ds_hq_leads', leads); toast(`${ld.name} → ${ld.stage}`);
  }));
}

// Approvals
function renderApprovals() {
  document.getElementById('approvals-list').innerHTML = approvals.map(a => `
    <div class="queue-item">
      <div class="queue-head">
        <div><strong>[${a.channel}] ${a.subject}</strong><div class="muted">Target: ${a.target}</div></div>
        <span class="${a.status === 'Approved' ? 'pill-ok' : (a.status === 'Skipped' ? 'pill-next' : 'pill-wait')}">${a.status}</span>
      </div>
      <div class="queue-body">${a.body}</div>
      <div class="btn-group">
        <button class="btn-sm btn-ok" data-appr-ok="${a.id}">Approve &amp; Copy Message</button>
        <button class="btn-sm btn-warn" data-appr-skip="${a.id}">Skip</button>
      </div>
    </div>`).join('');
  document.querySelectorAll('[data-appr-ok]').forEach(b => b.addEventListener('click', () => {
    const it = approvals.find(x => x.id === b.dataset.apprOk); it.status = 'Approved';
    save('ds_hq_approvals', approvals); navigator.clipboard?.writeText(it.body).catch(() => {});
    renderApprovals(); updateStats(); toast('Approved & copied!');
  }));
  document.querySelectorAll('[data-appr-skip]').forEach(b => b.addEventListener('click', () => {
    const it = approvals.find(x => x.id === b.dataset.apprSkip); it.status = 'Skipped';
    save('ds_hq_approvals', approvals); renderApprovals(); updateStats(); toast('Draft skipped');
  }));
}
document.getElementById('btn-reset-approvals').addEventListener('click', () => {
  approvals = INITIAL_APPROVALS.map(x => ({ ...x })); save('ds_hq_approvals', approvals); renderApprovals(); updateStats(); toast('Samples reset');
});

// Sales
document.getElementById('deal-plan').addEventListener('change', (e) => { document.getElementById('deal-value').value = e.target.value; });
document.getElementById('deal-form').addEventListener('submit', (e) => {
  e.preventDefault();
  deals.unshift({ id: 'dl_' + Date.now(), client: document.getElementById('deal-client').value.trim(), value: Number(document.getElementById('deal-value').value || 0), stage: document.getElementById('deal-stage').value });
  save('ds_hq_deals', deals); e.target.reset(); document.getElementById('deal-value').value = '24999';
  renderDeals(); updateStats(); toast('Deal saved');
});
function renderDeals() {
  const tb = document.getElementById('deals-tbody');
  if (!deals.length) { tb.innerHTML = `<tr><td colspan="4" class="muted" style="text-align:center;padding:22px;">No deals logged yet. Add your first call or client above!</td></tr>`; return; }
  tb.innerHTML = deals.map(d => `
    <tr>
      <td><strong>${d.client}</strong></td>
      <td>₹${Number(d.value).toLocaleString('en-IN')}</td>
      <td><select class="hq-select" data-deal-stage="${d.id}" style="padding:5px 8px;min-width:140px;">${['Call Booked','Proposal Sent','Won'].map(st => `<option ${d.stage === st ? 'selected' : ''}>${st}</option>`).join('')}</select></td>
      <td><button class="btn-sm btn-warn" data-deal-del="${d.id}">Remove</button></td>
    </tr>`).join('');
  tb.querySelectorAll('[data-deal-stage]').forEach(s => s.addEventListener('change', () => {
    const dl = deals.find(x => x.id === s.dataset.dealStage); dl.stage = s.value; save('ds_hq_deals', deals); updateStats();
  }));
  tb.querySelectorAll('[data-deal-del]').forEach(b => b.addEventListener('click', () => {
    deals = deals.filter(x => x.id !== b.dataset.dealDel); save('ds_hq_deals', deals); renderDeals(); updateStats();
  }));
}

// Report
function buildReportText() {
  const { total, active } = countAgents();
  const won = deals.filter(d => d.stage === 'Won').reduce((s, d) => s + Number(d.value || 0), 0);
  const pendSoc = socialQueue.filter(q => q.status !== 'Approved & Scheduled').length;
  const pendApp = approvals.filter(a => a.status === 'Pending').length;
  return `DESIGN SUVIDHA DIGITAL — AI CEO DAILY REPORT
Date: ${new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric' })}
Mode: Semi-Automatic (Owner Approval before posting/sending)

• TEAM: ${active}/${total} AI Agents active (CEO Aarav + 6 Dept Heads)
• SOCIAL (IG, FB, YT, GBP, LinkedIn, X): ${socialQueue.length - pendSoc} scheduled | ${pendSoc} pending approval
• LEADS: ${leads.length} loaded locally | ${leads.filter(l => l.stage !== 'New').length} progressed
• OUTREACH QUEUE: ${pendApp} Email/WA drafts waiting for approval
• SALES: ₹${won.toLocaleString('en-IN')} / ₹1,00,000 (${Math.min(100, Math.round((won/REVENUE_GOAL)*100))}%)
• BENCHMARK: 626+ Meta Leads | ₹7.88 Lowest CPL | 26 Real Clients`;
}
function renderReport() { document.getElementById('ceo-report-box').textContent = buildReportText(); }
document.getElementById('btn-copy-report').addEventListener('click', () => { navigator.clipboard?.writeText(buildReportText()).catch(() => {}); toast('CEO Report copied!'); });
document.getElementById('btn-copy-brief').addEventListener('click', () => { navigator.clipboard?.writeText(buildReportText()).catch(() => {}); toast('Daily Brief copied!'); });

function refreshAll() { updateStats(); renderTeamGrid(); renderRoster(); renderReport(); }

// Init
refreshAll();
renderSocialAndStack();
renderLeads();
renderApprovals();
renderDeals();
