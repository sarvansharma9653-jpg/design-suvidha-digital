// Design Suvidha AI HQ — Semi-Automatic Command Center (Privacy-Safe, Local Storage State)
const REVENUE_GOAL = 100000;

const DEPARTMENTS = [
  {
    id: 'ceo',
    name: '1. Executive — AI CEO',
    leadId: 'ai-ceo-manager',
    agents: [
      { id: 'ai_ceo', name: 'AI CEO / Master Manager', role: 'Assigns daily tasks, checks results, hands leads to outreach, compiles CEO report.', mode: 'Semi-Auto' }
    ]
  },
  {
    id: 'social',
    name: '2. Social Media Department (6 Platforms)',
    leadId: 'dept-social-media',
    agents: [
      { id: 'sm_mgr', name: 'Social Media Manager', role: 'Manages IG, FB, YT, GBP, LinkedIn & X presence & engagement.', mode: 'Semi-Auto' },
      { id: 'sm_writer', name: 'Content Writer', role: 'Scripts, captions, hooks, LinkedIn posts & X threads.', mode: 'Auto Draft' },
      { id: 'sm_design', name: 'Graphic Design Agent', role: 'Carousels (1080×1350), thumbnails (16:9), banners & brand kits.', mode: 'Auto Draft' },
      { id: 'sm_video', name: 'Video / Reels Agent', role: '9:16 Reels, Google Gemini TTS voiceovers & editing specs.', mode: 'Auto Draft' },
      { id: 'sm_publish', name: 'Publishing Agent', role: 'Queues & schedules approved posts for peak IST hours.', mode: 'Approval' }
    ]
  },
  {
    id: 'leadgen',
    name: '3. Lead Generation Department',
    leadId: 'dept-lead-gen',
    agents: [
      { id: 'lg_hunter', name: 'Lead Hunter Agent', role: 'Sources prospects via Maps, Search, Justdial, IndiaMART, LI, FB, IG.', mode: 'Auto' },
      { id: 'lg_research', name: 'Business Research Agent', role: 'Audits website, ads & social gaps for each prospect.', mode: 'Auto' },
      { id: 'lg_dm', name: 'Decision Maker Finder', role: 'Locates public business contact details (no scraping private data).', mode: 'Auto' },
      { id: 'lg_qual', name: 'Lead Qualification Agent', role: 'Scores ICP fit (0–10) & assigns best plan (₹9,999–₹49,999).', mode: 'Auto' }
    ]
  },
  {
    id: 'outreach',
    name: '4. Email & WhatsApp Outreach Department',
    leadId: 'dept-outreach',
    agents: [
      { id: 'out_email', name: 'Email Outreach Agent', role: 'Personalized plain-text cold & warm email drafts.', mode: 'Approval' },
      { id: 'out_wa', name: 'WhatsApp Outreach Agent', role: 'Safe 1-to-1 & approved Meta Cloud API template drafts.', mode: 'Approval' },
      { id: 'out_fu', name: 'Follow-up Agent', role: 'Day 1 / Day 3 / Day 7 warm nudges & voice-note scripts.', mode: 'Approval' },
      { id: 'out_reply', name: 'Reply Handling Agent', role: 'Drafts objection replies & hands hot leads to Sales.', mode: 'Approval' }
    ]
  },
  {
    id: 'sales',
    name: '5. Sales Department',
    leadId: 'dept-sales',
    agents: [
      { id: 'sales_asst', name: 'Sales Assistant', role: 'Qualifies requirements, city, budget & urgency.', mode: 'Auto Draft' },
      { id: 'sales_quote', name: 'Quotation Agent', role: 'Builds tailored service proposals & pricing sheets.', mode: 'Approval' },
      { id: 'sales_close', name: 'Client Conversion Agent', role: 'IST meeting slots, reminders & CRM stage tracking.', mode: 'Approval' }
    ]
  },
  {
    id: 'analytics',
    name: '6. Research & Analytics Department',
    leadId: 'dept-analytics',
    agents: [
      { id: 'an_comp', name: 'Competitor Research Agent', role: 'Tracks competitor Reels, offers & ad positioning.', mode: 'Auto' },
      { id: 'an_mkt', name: 'Market Research Agent', role: 'Flags seasonal peaks (School Admissions, New Year Gyms, etc.).', mode: 'Auto' },
      { id: 'an_perf', name: 'Performance Analyst', role: 'Daily, weekly & monthly KPI scorecards against ₹1L goal.', mode: 'Auto' }
    ]
  },
  {
    id: 'support',
    name: '7. Client Support Department',
    leadId: 'dept-client-support',
    agents: [
      { id: 'sup_cust', name: 'Customer Support Agent', role: 'Drafts warm client replies for queries & FAQs.', mode: 'Approval' },
      { id: 'sup_upd', name: 'Project Update Agent', role: 'Weekly progress reports on ads, Reels & websites.', mode: 'Auto Draft' }
    ]
  }
];

const PLATFORMS = [
  { name: 'Instagram', handle: '@designsuvidha', role: 'Reels, Carousels, Stories & GROWTH DM CTA', slot: '7:30 PM IST' },
  { name: 'Facebook', handle: 'facebook.com/designsuvidha', role: 'Reels, Ads, Lead Forms & Local Groups', slot: '7:30 PM IST' },
  { name: 'YouTube', handle: '@Designsuvidha', role: 'Shorts & Long Case-Study Breakdowns', slot: '8:00 PM IST' },
  { name: 'Google Business Profile', handle: 'Jaipur HQ & Ludhiana Hub', role: 'Local SEO Posts, Offer Updates & Reviews', slot: '11:00 AM IST' },
  { name: 'LinkedIn', handle: 'Design Suvidha Digital', role: 'B2B Founder Case Studies & Outbound Leads', slot: '10:00 AM IST' },
  { name: 'X (Twitter)', handle: 'Brand Updates', role: 'Short Marketing Threads & Proof Breakdowns', slot: '1:30 PM IST' }
];

const INITIAL_SOCIAL = [
  { id: 'sq1', title: 'Viral Reel v2 — "Boost Button Band Karo" (Google Gemini TTS, 38.8s)', platforms: 'IG · FB · YT Shorts', slot: '1 Jan 2027 · 7:30 PM IST', status: 'Pending Approval' },
  { id: 'sq2', title: 'Day 1 Flagship Carousel — "₹7.88 Mein Real Lead Kaise Aayi?" (6 Slides)', platforms: 'IG · LinkedIn · GBP', slot: '1 Jan 2027 · 12:30 PM IST', status: 'Pending Approval' },
  { id: 'sq3', title: 'School Admission Season Reel — St. Angels 5.8x ROAS / 150+ Students', platforms: 'IG · FB · YT Shorts', slot: '2 Jan 2027 · 7:30 PM IST', status: 'Draft Ready' },
  { id: 'sq4', title: 'X Thread + LinkedIn Post — 3-Step Meta Ads + WhatsApp Bot System', platforms: 'LinkedIn · X', slot: '2 Jan 2027 · 10:00 AM IST', status: 'Draft Ready' }
];

const INITIAL_APPROVALS = [
  {
    id: 'ap1', channel: 'WhatsApp', target: 'Schools Batch (22 Existing + New Leads)',
    subject: 'School Admission Season (Jan–Apr 2027)',
    body: 'Namaste [School Name] team, main Sarvan Sharma — Design Suvidha (Pratap Nagar HQ) se. Humne St. Angels Academy ke Admission Drive mein 5.8x ROAS aur 150+ students laye. Jan–Mar admission season ke liye Meta Ads + WhatsApp enquiry automation plan 10 min mein dikhaun?\n\nReply "STOP" if not relevant.',
    status: 'Pending'
  },
  {
    id: 'ap2', channel: 'WhatsApp', target: 'Fitness Gyms (New Year Peak)',
    subject: '7-Day Trial Pass Meta Ad + WA Booking',
    body: 'Hi Team [Gym Name], Jan New Year resolution memberships ka peak abhi start ho raha hai! Main Sarvan — Design Suvidha (Jaipur) se. Kya 7-day Trial Pass Meta Ad + WhatsApp auto-booking setup 10 min mein dikhaun?',
    status: 'Pending'
  },
  {
    id: 'ap3', channel: 'Email', target: 'Builders / Clinics / Schools (Public Emails)',
    subject: 'quick growth idea for [Business Name]',
    body: 'Hi [Team / Principal / Doctor],\n\nWe helped local businesses generate 626+ verified Meta leads (lowest Rs 7.88/lead), including 5.8x ROAS for St. Angels Academy and 6.1x ROAS for Loknath Pest Control.\n\nHappy to share a free 10-min growth audit showing how [Business Name] can add WhatsApp-automated enquiries this January.\n\nOpen to a quick call tomorrow?\n\nSarvan Sharma | Design Suvidha Digital\nWhatsApp: +91 9509022983 | digital.designsuvidha.com\nIf not relevant, just reply "no".',
    status: 'Pending'
  },
  {
    id: 'ap4', channel: 'WhatsApp', target: 'Instagram Comment "GROWTH" Trigger',
    subject: 'ManyChat Free Auto-DM Reply',
    body: 'Hi! Design Suvidha Digital se comment karne ke liye thanks. Yeh raha aapka Free 10-min Growth Audit & 3-Step Meta Ads + WhatsApp plan: https://digital.designsuvidha.com\n\nWhatsApp direct: https://wa.me/919509022983?text=GROWTH',
    status: 'Pending'
  }
];

const STACK = [
  { name: 'Vercel Cloud', desc: 'Hosts digital.designsuvidha.com, /hq & WhatsApp CRM 24/7', status: 'Live' },
  { name: 'WhatsApp Cloud API CRM', desc: 'designsuvidha.com/crm with PIN auth & owner alert button', status: 'Live' },
  { name: 'Private GitHub Repo', desc: 'design-suvidha-ai-studio (playbooks, leads, media, daily check)', status: 'Live' },
  { name: 'Google Drive + Colab T4 GPU', desc: 'Free GPU video/Whisper/carousel studio synced to Drive', status: 'Live' },
  { name: 'Google Gemini 2.5 Flash TTS', desc: 'Expressive Hinglish voiceovers (verified HTTP 200)', status: 'Live' },
  { name: 'ManyChat (Free Plan)', desc: 'Official Instagram Comment "GROWTH" -> Auto-DM', status: 'Connect' },
  { name: 'Google Sheets', desc: 'Shared cloud database for real-time leads & approvals', status: 'Connect' },
  { name: 'n8n Automation', desc: '24/7 workflow glue across Gmail, Sheets, CRM & Meta', status: 'Connect' },
  { name: 'Supabase (Free Postgres)', desc: 'Persistent DB for incoming WhatsApp webhook history', status: 'Connect' },
  { name: 'Gmail + Calendar', desc: 'Approved outbound emails & booked call calendar links', status: 'Connect' }
];

// Local state helpers
const load = (k, fallback) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

let pausedMap = load('ds_hq_paused', {});
let socialQueue = load('ds_hq_social', INITIAL_SOCIAL);
let approvals = load('ds_hq_approvals', INITIAL_APPROVALS);
let leads = load('ds_hq_leads', []);
let deals = load('ds_hq_deals', []);

function toast(msg) {
  const el = document.getElementById('hq-toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window._t);
  window._t = setTimeout(() => { el.hidden = true; }, 2400);
}

// Live IST clock
function updateClock() {
  const now = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });
  document.getElementById('ist-clock').textContent = `${now.toUpperCase()} IST`;
}
updateClock();
setInterval(updateClock, 15000);

// Navigation
const TITLES = {
  overview: ['Command Center Overview', '1 AI CEO + 21 Sub-Agents across 7 Departments · Semi-Automatic mode.'],
  agents: ['All 22 AI Agents', 'Start, pause, or resume individual agents inside each department.'],
  social: ['Social Media Department (6 Platforms)', 'IG, FB, YT, GBP, LinkedIn & X content queue awaiting approval.'],
  leads: ['Lead Hunter Database', 'Import your private CSV locally to score, filter & approve outreach.'],
  approvals: ['Email & WhatsApp Approval Queue', 'Every outgoing message waits for your explicit approval.'],
  sales: ['Sales & ₹1,00,000 Goal', 'Track booked calls, proposals & closed retainers.'],
  reports: ['Daily AI CEO Report', 'Live executive summary ready to copy & review.'],
  stack: ['Technology Stack', 'Live cloud tools & recommended next integrations.']
};

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${tab}`).classList.add('active');
    document.getElementById('page-title').textContent = TITLES[tab][0];
    document.getElementById('page-sub').textContent = TITLES[tab][1];
    if (tab === 'reports') renderReport();
  });
});

function countAgents() {
  let total = 0, active = 0;
  DEPARTMENTS.forEach(d => d.agents.forEach(a => {
    total++;
    if (!pausedMap[a.id]) active++;
  }));
  return { total, active };
}

function renderOverview() {
  const { total, active } = countAgents();
  document.getElementById('kpi-agents').textContent = `${active} / ${total}`;
  document.getElementById('nav-active-count').textContent = active;
  document.getElementById('nav-leads-count').textContent = leads.length;
  const pendingAppr = approvals.filter(a => a.status === 'Pending').length;
  document.getElementById('nav-appr-count').textContent = pendingAppr;

  const won = deals.filter(d => d.stage === 'Won').reduce((s, d) => s + Number(d.value || 0), 0);
  const pct = Math.min(100, Math.round((won / REVENUE_GOAL) * 100));
  document.getElementById('kpi-rev').textContent = `₹${won.toLocaleString('en-IN')}`;
  document.getElementById('goal-pct').textContent = `${pct}%`;
  document.getElementById('goal-fill').style.width = `${pct}%`;

  const wrap = document.getElementById('overview-depts');
  wrap.innerHTML = DEPARTMENTS.map(d => {
    const act = d.agents.filter(a => !pausedMap[a.id]).length;
    return `<div class="dept-mini-row"><span><strong>${d.name}</strong></span><span class="${act === d.agents.length ? 'pill-ok' : 'pill-wait'}">${act}/${d.agents.length} Active</span></div>`;
  }).join('');
}

function renderAgents() {
  const c = document.getElementById('agents-container');
  c.innerHTML = DEPARTMENTS.map(d => `
    <div class="dept-block">
      <div class="dept-head">
        <h3>${d.name}</h3>
        <span class="muted">Lead: <code>${d.leadId}</code></span>
      </div>
      <div class="agents-grid">
        ${d.agents.map(a => {
          const paused = !!pausedMap[a.id];
          return `
            <article class="agent-card ${paused ? 'is-paused' : ''}">
              <div class="agent-card-top">
                <strong>${a.name}</strong>
                <span class="${paused ? 'pill-wait' : 'pill-ok'}">${paused ? 'PAUSED' : 'ACTIVE'}</span>
              </div>
              <p>${a.role}</p>
              <div class="row-between" style="margin:4px 0 0;">
                <span class="muted">${a.mode}</span>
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
      renderAgents();
      renderOverview();
      toast(pausedMap[id] ? 'Agent paused' : 'Agent resumed');
    });
  });
}

document.getElementById('btn-pause-all').addEventListener('click', () => {
  DEPARTMENTS.slice(1).forEach(d => d.agents.forEach(a => pausedMap[a.id] = true));
  save('ds_hq_paused', pausedMap);
  renderAgents(); renderOverview();
  toast('All non-CEO agents paused');
});
document.getElementById('btn-resume-all').addEventListener('click', () => {
  pausedMap = {};
  save('ds_hq_paused', pausedMap);
  renderAgents(); renderOverview();
  toast('All 22 agents active');
});

function renderSocial() {
  document.getElementById('platform-grid').innerHTML = PLATFORMS.map(p => `
    <div class="mini-tile">
      <div class="row-between" style="margin:0;"><strong>${p.name}</strong><span class="pill-live">ACTIVE</span></div>
      <span>${p.handle}</span>
      <span>${p.role}</span>
      <span class="txt-lime" style="font-size:0.76rem;font-weight:600;">Best IST slot: ${p.slot}</span>
    </div>
  `).join('');

  document.getElementById('social-queue').innerHTML = socialQueue.map(q => `
    <div class="queue-item">
      <div class="queue-head">
        <div>
          <strong>${q.title}</strong>
          <div class="muted">${q.platforms} · Slot: ${q.slot}</div>
        </div>
        <span class="${q.status === 'Approved & Scheduled' ? 'pill-ok' : 'pill-wait'}">${q.status}</span>
      </div>
      <div class="btn-group">
        <button class="btn-sm btn-ok" data-approve-sq="${q.id}">${q.status === 'Approved & Scheduled' ? 'Reset Pending' : 'Approve & Mark Scheduled'}</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('[data-approve-sq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = socialQueue.find(x => x.id === btn.dataset.approveSq);
      item.status = item.status === 'Approved & Scheduled' ? 'Pending Approval' : 'Approved & Scheduled';
      save('ds_hq_social', socialQueue);
      renderSocial();
      toast(item.status === 'Approved & Scheduled' ? 'Post approved & marked scheduled' : 'Moved back to pending');
    });
  });
}

// Simple RFC-4180 CSV parser (handles quoted commas)
function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], nx = text[i + 1];
    if (ch === '"' && inQ && nx === '"') { cell += '"'; i++; }
    else if (ch === '"') inQ = !inQ;
    else if (ch === ',' && !inQ) { row.push(cell); cell = ''; }
    else if ((ch === '\n' || ch === '\r') && !inQ) {
      if (cell.length || row.length) { row.push(cell); rows.push(row); row = []; cell = ''; }
    } else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

document.getElementById('csv-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const rows = parseCSV(reader.result);
    if (rows.length < 2) { toast('CSV seems empty'); return; }
    const hdr = rows[0].map(h => h.trim().toLowerCase());
    const idx = (k) => hdr.findIndex(h => h.includes(k));
    leads = rows.slice(1).filter(r => r.some(Boolean)).map((r, i) => ({
      id: 'ld_' + i,
      name: r[idx('business')] || r[1] || 'Lead',
      area: r[idx('city')] || r[2] || '',
      category: r[idx('category')] || r[3] || '',
      phone: r[idx('phone')] || '',
      email: r[idx('email')] || '',
      plan: r[idx('plan')] || r[7] || '',
      wa: r[idx('whatsapp')] || '',
      stage: 'New'
    }));
    save('ds_hq_leads', leads);
    renderLeads(); renderOverview();
    toast(`Imported ${leads.length} leads locally!`);
  };
  reader.readAsText(file);
});

document.getElementById('btn-clear-leads').addEventListener('click', () => {
  leads = []; save('ds_hq_leads', leads); renderLeads(); renderOverview(); toast('Local leads cleared');
});
document.getElementById('lead-search').addEventListener('input', renderLeads);
document.getElementById('lead-stage-filter').addEventListener('change', renderLeads);

function renderLeads() {
  const q = document.getElementById('lead-search').value.toLowerCase();
  const sf = document.getElementById('lead-stage-filter').value;
  const tb = document.getElementById('leads-tbody');
  const filtered = leads.filter(l => {
    const matchQ = !q || `${l.name} ${l.area} ${l.category} ${l.plan}`.toLowerCase().includes(q);
    const matchS = sf === 'all' || l.stage === sf;
    return matchQ && matchS;
  });

  if (!filtered.length) {
    tb.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">No leads loaded yet. Click <strong>Import Leads CSV</strong> to load your private <code>day1-40-real-leads.csv</code> locally.</td></tr>`;
    return;
  }

  tb.innerHTML = filtered.map(l => `
    <tr>
      <td><strong>${l.name}</strong><div class="muted">${l.email || l.phone || ''}</div></td>
      <td>${l.area}</td>
      <td>${l.category}</td>
      <td>${l.plan}</td>
      <td>
        <select class="hq-select" data-lead-stage="${l.id}" style="padding:5px 8px;min-width:120px;">
          ${['New','Contacted','Qualified','Call Booked','Closed'].map(st => `<option ${l.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
      </td>
      <td>
        ${l.wa ? `<a class="btn-sm btn-ok" href="${l.wa}" target="_blank" rel="noopener noreferrer">Approve &amp; WA ↗</a>` : `<span class="muted">Email/Call</span>`}
      </td>
    </tr>
  `).join('');

  tb.querySelectorAll('[data-lead-stage]').forEach(sel => {
    sel.addEventListener('change', () => {
      const lead = leads.find(x => x.id === sel.dataset.leadStage);
      lead.stage = sel.value;
      save('ds_hq_leads', leads);
      toast(`${lead.name} → ${lead.stage}`);
    });
  });
}

function renderApprovals() {
  document.getElementById('approvals-list').innerHTML = approvals.map(a => `
    <div class="queue-item">
      <div class="queue-head">
        <div>
          <strong>[${a.channel}] ${a.subject}</strong>
          <div class="muted">Target: ${a.target}</div>
        </div>
        <span class="${a.status === 'Approved' ? 'pill-ok' : (a.status === 'Skipped' ? 'pill-next' : 'pill-wait')}">${a.status}</span>
      </div>
      <div class="queue-body">${a.body}</div>
      <div class="btn-group">
        <button class="btn-sm btn-ok" data-appr-ok="${a.id}">Approve &amp; Copy Message</button>
        <button class="btn-sm btn-warn" data-appr-skip="${a.id}">Skip</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('[data-appr-ok]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = approvals.find(x => x.id === btn.dataset.apprOk);
      item.status = 'Approved';
      save('ds_hq_approvals', approvals);
      navigator.clipboard?.writeText(item.body).catch(() => {});
      renderApprovals(); renderOverview();
      toast('Approved & copied to clipboard!');
    });
  });
  document.querySelectorAll('[data-appr-skip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = approvals.find(x => x.id === btn.dataset.apprSkip);
      item.status = 'Skipped';
      save('ds_hq_approvals', approvals);
      renderApprovals(); renderOverview();
      toast('Draft skipped');
    });
  });
}
document.getElementById('btn-reset-approvals').addEventListener('click', () => {
  approvals = INITIAL_APPROVALS.map(x => ({ ...x }));
  save('ds_hq_approvals', approvals);
  renderApprovals(); renderOverview();
  toast('Sample drafts reset');
});

// Sales tracker
document.getElementById('deal-plan').addEventListener('change', (e) => {
  document.getElementById('deal-value').value = e.target.value;
});
document.getElementById('deal-form').addEventListener('submit', (e) => {
  e.preventDefault();
  deals.unshift({
    id: 'dl_' + Date.now(),
    client: document.getElementById('deal-client').value.trim(),
    value: Number(document.getElementById('deal-value').value || 0),
    stage: document.getElementById('deal-stage').value
  });
  save('ds_hq_deals', deals);
  e.target.reset();
  document.getElementById('deal-value').value = '24999';
  renderDeals(); renderOverview();
  toast('Deal saved to pipeline');
});

function renderDeals() {
  const tb = document.getElementById('deals-tbody');
  if (!deals.length) {
    tb.innerHTML = `<tr><td colspan="4" class="muted" style="text-align:center;padding:20px;">No deals logged yet. Add your first booked call or retainer above!</td></tr>`;
    return;
  }
  tb.innerHTML = deals.map(d => `
    <tr>
      <td><strong>${d.client}</strong></td>
      <td>₹${Number(d.value).toLocaleString('en-IN')}</td>
      <td>
        <select class="hq-select" data-deal-stage="${d.id}" style="padding:5px 8px;min-width:140px;">
          ${['Call Booked','Proposal Sent','Won'].map(st => `<option ${d.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
      </td>
      <td><button class="btn-sm btn-warn" data-deal-del="${d.id}">Remove</button></td>
    </tr>
  `).join('');
  tb.querySelectorAll('[data-deal-stage]').forEach(sel => {
    sel.addEventListener('change', () => {
      const dl = deals.find(x => x.id === sel.dataset.dealStage);
      dl.stage = sel.value;
      save('ds_hq_deals', deals);
      renderOverview();
      toast(`${dl.client} → ${dl.stage}`);
    });
  });
  tb.querySelectorAll('[data-deal-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      deals = deals.filter(x => x.id !== btn.dataset.dealDel);
      save('ds_hq_deals', deals);
      renderDeals(); renderOverview();
    });
  });
}

function buildReportText() {
  const { total, active } = countAgents();
  const won = deals.filter(d => d.stage === 'Won').reduce((s, d) => s + Number(d.value || 0), 0);
  const booked = deals.filter(d => d.stage === 'Call Booked').length;
  const pendSoc = socialQueue.filter(q => q.status !== 'Approved & Scheduled').length;
  const pendApp = approvals.filter(a => a.status === 'Pending').length;
  return `DESIGN SUVIDHA DIGITAL — AI CEO DAILY REPORT
Date: ${new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric' })}
Mode: Semi-Automatic (Approval before publish & send)

1. AGENTS: ${active} / ${total} active across 7 departments
2. SOCIAL MEDIA (6 platforms: IG, FB, YT, GBP, LinkedIn, X)
   - Approved/Scheduled: ${socialQueue.length - pendSoc}
   - Pending Owner Approval: ${pendSoc}
3. LEAD HUNTER: ${leads.length} leads loaded locally
   - Contacted/Qualified/Booked: ${leads.filter(l => l.stage !== 'New').length}
4. OUTREACH QUEUE: ${pendApp} Email/WA drafts awaiting approval
5. SALES & ₹1,00,000 TARGET
   - Booked Calls: ${booked}
   - Won Revenue: ₹${won.toLocaleString('en-IN')} / ₹1,00,000 (${Math.min(100, Math.round((won/REVENUE_GOAL)*100))}%)
6. VERIFIED BENCHMARK: 626+ Meta Leads | ₹7.88 Best CPL | 26 Real Clients`;
}

function renderReport() {
  document.getElementById('ceo-report-box').textContent = buildReportText();
}
document.getElementById('btn-copy-report').addEventListener('click', () => {
  navigator.clipboard?.writeText(buildReportText()).catch(() => {});
  toast('CEO Report copied!');
});
document.getElementById('btn-copy-ceo-brief').addEventListener('click', () => {
  navigator.clipboard?.writeText(buildReportText()).catch(() => {});
  toast('Daily CEO Brief copied!');
});

function renderStack() {
  document.getElementById('stack-grid').innerHTML = STACK.map(s => `
    <div class="mini-tile">
      <div class="row-between" style="margin:0;"><strong>${s.name}</strong><span class="${s.status === 'Live' ? 'pill-live' : 'pill-next'}">${s.status.toUpperCase()}</span></div>
      <span>${s.desc}</span>
    </div>
  `).join('');
}

// Init
renderOverview();
renderAgents();
renderSocial();
renderLeads();
renderApprovals();
renderDeals();
renderReport();
renderStack();
