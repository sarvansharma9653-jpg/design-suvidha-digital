// Design Suvidha HQ — Live Supabase CRM Sync Add-on (Privacy-Safe)
// Connects ONLY after Owner enters CRM PIN (stored in sessionStorage, never in public code).
(function () {
  const API_BASE = 'https://www.designsuvidha.com';
  const TOKEN_KEY = 'ds_hq_crm_token';

  const getToken = () => sessionStorage.getItem(TOKEN_KEY) || '';
  const setToken = (t) => {
    if (t) sessionStorage.setItem(TOKEN_KEY, t);
    else sessionStorage.removeItem(TOKEN_KEY);
  };

  function showToast(msg) {
    const t = document.getElementById('hq-toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { t.hidden = true; }, 3200);
  }

  function planCodeFromValue(val) {
    const n = Number(val || 0);
    if (n >= 40000) return 'elite';
    if (n <= 12000 && n > 0) return 'starter';
    return 'scale';
  }

  function buildProposalUrl(name, city, value, demoUrl) {
    const p = new URLSearchParams();
    p.set('client', name || 'Valued Client');
    if (city) p.set('city', city);
    p.set('plan', planCodeFromValue(value));
    if (demoUrl) p.set('demo', demoUrl);
    return `/proposal/?${p.toString()}`;
  }

  function updateHeaderButton() {
    const btn = document.getElementById('btn-live-crm');
    if (!btn) return;
    if (getToken()) {
      btn.textContent = '● Live Synced';
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-ok');
    } else {
      btn.textContent = 'Connect Live CRM';
      btn.classList.add('btn-primary');
      btn.classList.remove('btn-ok');
    }
  }

  function openLoginModal() {
    const modal = document.getElementById('desk-modal');
    const body = document.getElementById('modal-body');
    if (!modal || !body) return;
    const connected = Boolean(getToken());
    body.innerHTML = connected ? `
      <span class="dept-tag">LIVE CLOUD CRM SYNC</span>
      <h2 style="margin-top:6px;">Supabase Connected</h2>
      <p class="muted" style="margin:8px 0 18px;">Your private 97-lead pipeline, approval queue, and 1-click Meta WhatsApp Cloud API sending are active in this browser session.</p>
      <div class="btn-group">
        <button class="btn-primary" id="hq-live-refresh" type="button">Sync Now</button>
        <button class="btn-warn" id="hq-live-logout" type="button">Disconnect Session</button>
      </div>
    ` : `
      <span class="dept-tag">PRIVACY-SAFE AUTH</span>
      <h2 style="margin-top:6px;">Connect Live CRM</h2>
      <p class="muted" style="margin:8px 0 14px;">Enter your <code>designsuvidha.com/crm</code> Admin PIN to load your private Supabase leads, approvals &amp; 1-click WhatsApp Cloud API sends. Zero lead data is stored in this public repo.</p>
      <form id="hq-live-login-form" class="hq-form">
        <input type="password" id="hq-live-pin" class="hq-input" placeholder="Enter CRM Admin PIN" inputmode="numeric" minlength="4" maxlength="12" required>
        <button type="submit" class="btn-primary">Unlock Live HQ</button>
      </form>
      <p id="hq-live-err" class="muted" style="color:#ff4d5a;margin-top:10px;"></p>
    `;
    modal.hidden = false;

    const form = document.getElementById('hq-live-login-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pin = document.getElementById('hq-live-pin').value.trim();
        const errEl = document.getElementById('hq-live-err');
        errEl.textContent = 'Verifying...';
        try {
          const resp = await fetch(`${API_BASE}/api/crm-auth`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pin })
          });
          const data = await resp.json();
          if (!resp.ok || !data.success || !data.token) {
            errEl.textContent = data.error || 'Incorrect PIN.';
            return;
          }
          setToken(data.token);
          updateHeaderButton();
          modal.hidden = true;
          showToast('Live CRM unlocked! Syncing leads...');
          await syncLiveData();
        } catch (err) {
          errEl.textContent = 'Network error reaching designsuvidha.com API.';
        }
      });
    }

    const refBtn = document.getElementById('hq-live-refresh');
    if (refBtn) refBtn.addEventListener('click', async () => { modal.hidden = true; await syncLiveData(); });
    const outBtn = document.getElementById('hq-live-logout');
    if (outBtn) outBtn.addEventListener('click', () => {
      setToken('');
      updateHeaderButton();
      modal.hidden = true;
      showToast('Disconnected from Live CRM');
    });
  }

  async function apiFetch(path, options = {}) {
    const token = getToken();
    const headers = Object.assign({ 'Content-Type': 'application/json' }, options.headers || {});
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const resp = await fetch(`${API_BASE}${path}`, Object.assign({}, options, { headers }));
    if (resp.status === 401) {
      setToken('');
      updateHeaderButton();
    }
    return resp;
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderLiveLeads(leadsData) {
    const tb = document.getElementById('leads-tbody');
    if (!tb) return;
    if (!leadsData.length) {
      tb.innerHTML = '<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">Connected to Supabase, but <code>ds_leads</code> is empty. Run <code>seed_97_opportunities.sql</code> in Supabase SQL Editor!</td></tr>';
      return;
    }

    const qEl = document.getElementById('lead-search');
    const sfEl = document.getElementById('lead-stage-filter');
    const q = (qEl ? qEl.value : '').toLowerCase();
    const sf = sfEl ? sfEl.value : 'all';

    const stages = ['New', 'Batch 1 Ready', 'Batch 2 Ready', 'Batch 3 Ready', 'Drafted', 'Contacted', 'Replied', 'Qualified', 'Call Booked', 'Proposal Sent', 'Won', 'Lost', 'Next Season'];
    const filtered = leadsData.filter(l => {
      const hay = `${l.business_name} ${l.city} ${l.category} ${l.recommended_plan} ${l.pain_point}`.toLowerCase();
      return (!q || hay.includes(q)) && (sf === 'all' || l.stage === sf);
    });

    tb.innerHTML = filtered.map(l => {
      const phoneDigits = String(l.phone || '').replace(/[^0-9]/g, '');
      const waDigits = phoneDigits.length === 10 ? '91' + phoneDigits : phoneDigits;
      const demoBtn = l.demo_url
        ? `<a class="btn-sm btn-ghost" href="${escapeHtml(l.demo_url)}" target="_blank" rel="noopener noreferrer">Demo ↗</a>`
        : '';
      const propUrl = buildProposalUrl(l.business_name, l.city, l.estimated_value, l.demo_url);
      const waText = encodeURIComponent(
        `Namaste ${l.business_name} Team, main Sarvan Sharma (Design Suvidha Digital). ` +
        (l.demo_url ? `Aapke business ke liye ek ready concept preview banaya hai: ${l.demo_url} — ` : '') +
        `10-min growth plan share karun?`
      );
      const waBtn = waDigits.length >= 10
        ? `<a class="btn-sm btn-ok" href="https://wa.me/${waDigits}?text=${waText}" target="_blank" rel="noopener noreferrer">WA ↗</a>`
        : '';
      return `
        <tr>
          <td>
            <strong>${escapeHtml(l.business_name)}</strong>
            <span class="pill-ok" style="margin-left:6px;">${l.icp_score}/10</span>
            <div class="muted">${escapeHtml(l.phone || l.email || 'Add contact')}</div>
          </td>
          <td>${escapeHtml(l.city)}</td>
          <td>${escapeHtml(l.category)}</td>
          <td>₹${Number(l.estimated_value || 0).toLocaleString('en-IN')}</td>
          <td>
            <select class="hq-select" data-supa-stage="${l.id}" style="padding:5px 8px;min-width:130px;">
              ${stages.map(st => `<option value="${st}" ${l.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </td>
          <td>
            <div class="btn-group" style="gap:6px;">
              ${demoBtn}
              <a class="btn-sm btn-ghost" href="${escapeHtml(propUrl)}" target="_blank" rel="noopener noreferrer">Proposal</a>
              ${waBtn}
            </div>
          </td>
        </tr>`;
    }).join('');

    tb.querySelectorAll('[data-supa-stage]').forEach(sel => {
      sel.addEventListener('change', async () => {
        const id = sel.dataset.supaStage;
        const stage = sel.value;
        const resp = await apiFetch('/api/leads', {
          method: 'POST',
          body: JSON.stringify({ action: 'update_lead', id, stage })
        });
        if (resp.ok) {
          const item = leadsData.find(x => x.id === id);
          if (item) item.stage = stage;
          showToast(`Saved: ${stage}`);
        } else {
          showToast('Could not update stage — check CRM session');
        }
      });
    });
  }

  function showOfflineWarning() {
    const appList = document.getElementById('approvals-list');
    if (!appList || document.getElementById('hq-offline-banner')) return;
    if (getToken()) return;
    const banner = document.createElement('div');
    banner.id = 'hq-offline-banner';
    banner.style.cssText = 'margin:12px 0 16px;padding:12px 16px;border-radius:12px;background:rgba(234,88,12,0.14);border:1px solid rgba(234,88,12,0.45);color:#ffd7c2;font-size:0.88rem;';
    banner.innerHTML = '<strong>⚠️ Offline Sample Mode:</strong> Yahan Approve dabane se <em>real message send nahi hota</em> (sirf browser preview save hota hai). Real outreach ke liye upar <strong>Connect Live CRM</strong> par apna PIN daalein!';
    appList.parentNode.insertBefore(banner, appList);
  }

  function removeOfflineWarning() {
    const b = document.getElementById('hq-offline-banner');
    if (b) b.remove();
  }

  function renderLiveApprovals(approvalsData) {
    const box = document.getElementById('approvals-list');
    if (!box || !approvalsData.length) return;
    removeOfflineWarning();
    box.innerHTML = approvalsData.map(a => {
      const digits = String(a.recipient_contact || '').replace(/[^0-9]/g, '');
      const waDigits = digits.length === 10 ? '91' + digits : digits;
      const hasPhone = a.channel === 'WhatsApp' && waDigits.length >= 12;
      const canAction = a.status !== 'Sent';
      const badgeClass = a.status === 'Sent' ? 'pill-ok' : (a.status === 'Approved' ? 'pill-ok' : (a.status === 'Rejected' ? 'pill-next' : 'pill-wait'));
      const waDirect = hasPhone
        ? `<a class="btn-sm btn-ghost" href="https://wa.me/${waDigits}?text=${encodeURIComponent(a.body || '')}" target="_blank" rel="noopener noreferrer">Send Now (WA ↗)</a>`
        : '';
      const resultLine = a.send_result
        ? `<div class="muted" style="margin-top:6px;font-size:0.78rem;">Status log: <code>${escapeHtml(a.send_result)}</code></div>`
        : '';
      return `
        <div class="queue-item">
          <div class="queue-head">
            <div><strong>[${escapeHtml(a.channel)}] ${escapeHtml(a.title)}</strong><div class="muted">To: ${escapeHtml(a.recipient_name)} ${a.recipient_contact ? '· ' + escapeHtml(a.recipient_contact) : ''}</div></div>
            <span class="${badgeClass}">${escapeHtml(a.status)}</span>
          </div>
          <div class="queue-body" style="white-space:pre-wrap;">${escapeHtml(a.body)}</div>
          ${resultLine}
          <div class="btn-group">
            ${canAction && hasPhone ? `<button class="btn-sm btn-ok" data-supa-approve-auto="${a.id}" type="button">Approve for Auto-Send</button>` : ''}
            ${waDirect}
            <button class="btn-sm btn-primary" data-supa-appr="${a.id}" type="button">Approve &amp; Copy</button>
            ${canAction ? `<button class="btn-sm btn-warn" data-supa-rej="${a.id}" type="button">Skip</button>` : ''}
          </div>
        </div>`;
    }).join('');

    box.querySelectorAll('[data-supa-approve-auto]').forEach(btn => btn.addEventListener('click', async () => {
      const a = approvalsData.find(x => x.id === btn.dataset.supaApproveAuto);
      if (!a) return;
      btn.disabled = true;
      btn.textContent = 'Queueing...';
      const resp = await apiFetch('/api/leads', {
        method: 'POST',
        body: JSON.stringify({
          action: 'update_approval',
          id: a.id,
          status: 'Approved',
          send_result: 'QUEUED: Waiting for Team Auto-Sender (runs every 15 min)'
        })
      });
      if (resp.ok) {
        a.status = 'Approved';
        a.send_result = 'QUEUED: Waiting for Team Auto-Sender (runs every 15 min)';
        renderLiveApprovals(approvalsData);
        showToast('Approved! Auto-Sender will dispatch within 15 min.');
      } else {
        btn.disabled = false;
        btn.textContent = 'Approve for Auto-Send';
        showToast('Could not approve — check CRM session');
      }
    }));

    box.querySelectorAll('[data-supa-appr]').forEach(btn => btn.addEventListener('click', async () => {
      const a = approvalsData.find(x => x.id === btn.dataset.supaAppr);
      if (!a) return;
      navigator.clipboard?.writeText(a.body).catch(() => {});
      await apiFetch('/api/leads', { method: 'POST', body: JSON.stringify({ action: 'update_approval', id: a.id, status: 'Approved' }) });
      a.status = 'Approved';
      renderLiveApprovals(approvalsData);
      showToast('Approved & copied!');
    }));

    box.querySelectorAll('[data-supa-rej]').forEach(btn => btn.addEventListener('click', async () => {
      const a = approvalsData.find(x => x.id === btn.dataset.supaRej);
      if (!a) return;
      await apiFetch('/api/leads', { method: 'POST', body: JSON.stringify({ action: 'update_approval', id: a.id, status: 'Rejected' }) });
      a.status = 'Rejected';
      renderLiveApprovals(approvalsData);
      showToast('Draft skipped');
    }));
  }

  async function syncLiveData() {
    if (!getToken()) return;
    try {
      const resp = await apiFetch('/api/leads?resource=all');
      const data = await resp.json();
      if (!resp.ok || !data.success) {
        showToast(data.error || 'Run Supabase setup SQL & env vars first.');
        return;
      }
      window.__dsLiveLeads = data.leads || [];
      window.__dsLiveApprovals = data.approvals || [];
      renderLiveLeads(window.__dsLiveLeads);
      renderLiveApprovals(window.__dsLiveApprovals);
      const qEl = document.getElementById('lead-search');
      const sfEl = document.getElementById('lead-stage-filter');
      if (qEl && !qEl.dataset.supaBound) {
        qEl.dataset.supaBound = '1';
        qEl.addEventListener('input', () => window.__dsLiveLeads && renderLiveLeads(window.__dsLiveLeads));
      }
      if (sfEl && !sfEl.dataset.supaBound) {
        sfEl.dataset.supaBound = '1';
        sfEl.addEventListener('change', () => window.__dsLiveLeads && renderLiveLeads(window.__dsLiveLeads));
      }
      showToast(`Synced ${window.__dsLiveLeads.length} live leads from Supabase!`);
    } catch (e) {
      showToast('Live sync unreachable — continuing in local mode');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateHeaderButton();
    if (!getToken()) showOfflineWarning();
    const btn = document.getElementById('btn-live-crm');
    if (btn) btn.addEventListener('click', openLoginModal);
    if (getToken()) syncLiveData();
  });
})();
