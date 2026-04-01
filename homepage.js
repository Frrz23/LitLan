/* ============================================
   THE LITERARY LANTERN — script.js
   ============================================ */

// ── ADMIN ──────────────────────────────────────

const ADMIN_PASSWORD = 'litlan2025'; // Change this before going live!

function openAdmin() {
  document.getElementById('admin-overlay').classList.add('open');
  document.getElementById('login-screen').style.display = 'block';
  document.getElementById('panel-screen').style.display = 'none';
  document.getElementById('admin-pw').value = '';
}

function closeAdmin() {
  document.getElementById('admin-overlay').classList.remove('open');
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('admin-overlay')) closeAdmin();
}

function checkLogin() {
  const entered = document.getElementById('admin-pw').value;
  if (entered === ADMIN_PASSWORD) {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('panel-screen').style.display = 'block';
    loadSubs();
  } else {
    toast('Incorrect password. Try again.');
    document.getElementById('admin-pw').value = '';
  }
}

function switchAdminTab(name, btn) {
  document.querySelectorAll('.adm-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('adm-' + name).classList.add('active');
  btn.classList.add('active');
  if (name === 'subs') loadSubs();
}


// ── NEWSLETTER ─────────────────────────────────

const NL_COLORS = [
  ['in-p',  'it-p'],
  ['in-pk', 'it-pk'],
  ['in-b',  'it-b'],
];

function publishNL() {
  const num     = document.getElementById('nl-num').value.trim();
  const title   = document.getElementById('nl-title').value.trim();
  const date    = document.getElementById('nl-date').value;
  const preview = document.getElementById('nl-preview').value.trim();

  if (!num || !title || !preview) {
    toast('Please fill in issue number, title and preview.');
    return;
  }

  const colorPair = NL_COLORS[parseInt(num) % 3];
  const dateStr   = date
    ? new Date(date + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Coming soon';
  const padded = num.padStart(2, '0');

  // Add card to newsletter section
  const card = document.createElement('div');
  card.className = 'issue-card';
  card.innerHTML = `
    <div class="iss-num ${colorPair[0]}">#${padded}</div>
    <div>
      <div class="iss-meta">Issue ${padded} · ${dateStr}</div>
      <div class="iss-title">${title}</div>
      <div class="iss-preview">${preview}</div>
      <span class="iss-tag ${colorPair[1]}">Newsletter</span>
    </div>`;
  document.getElementById('nl-issues').appendChild(card);

  // Also add to footer recent issues
  const footerRow = document.createElement('a');
  footerRow.href = '#newsletter';
  footerRow.className = 'ft-iss-row';
  footerRow.innerHTML = `
    <div class="ft-iss-num ${colorPair[0]}">#${padded}</div>
    <div>
      <div class="ft-iss-t">${title}</div>
      <div class="ft-iss-d">${dateStr}</div>
    </div>
    <span class="ft-iss-arr">→</span>`;
  document.querySelector('.ft-issues-box').appendChild(footerRow);

  toast('Issue #' + num + ' published! ✓');
  ['nl-num', 'nl-title', 'nl-date', 'nl-preview', 'nl-content'].forEach(id => {
    document.getElementById(id).value = '';
  });
}


// ── ARCHIVE ────────────────────────────────────

function switchArchive(panel, btn) {
  document.querySelectorAll('.arch-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.arch-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + panel).classList.add('active');
  btn.classList.add('active');
}

function addArchive() {
  const title = document.getElementById('ss-title').value.trim();
  const date  = document.getElementById('ss-date').value;
  const desc  = document.getElementById('ss-desc').value.trim();
  const type  = document.getElementById('ss-type').value;

  if (!title || !desc) {
    toast('Please fill in title and description.');
    return;
  }

  const dateStr = date
    ? new Date(date + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : '2025';
  const isEvent = type === 'events';

  const card = document.createElement('div');
  card.className = 'arch-card';
  card.innerHTML = `
    <div class="arch-img">${isEvent ? '🌸' : '📖'}</div>
    <div class="arch-body">
      <div class="arch-date">${dateStr}</div>
      <div class="arch-card-title">${title}</div>
      <div class="arch-desc">${desc}</div>
      <span class="arch-badge ${isEvent ? 'ab-pk' : 'ab-p'}">${isEvent ? 'Event' : 'Session'}</span>
    </div>`;

  const panel = document.getElementById('panel-' + type);
  const empty = panel.querySelector('.arch-empty');
  if (empty) panel.querySelector('.arch-grid').insertBefore(card, empty);
  else       panel.querySelector('.arch-grid').appendChild(card);

  toast((isEvent ? 'Event' : 'Session') + ' added to archive! ✓');
  ['ss-title', 'ss-date', 'ss-desc'].forEach(id => {
    document.getElementById(id).value = '';
  });
}


// ── CALENDAR ───────────────────────────────────

const CAL_COLORS = ['cd-p', 'cd-pk', 'cd-y', 'cd-b'];

function addEvent() {
  const name = document.getElementById('ev-name').value.trim();
  const date = document.getElementById('ev-date').value;
  const time = document.getElementById('ev-time').value;
  const loc  = document.getElementById('ev-loc').value.trim();
  const desc = document.getElementById('ev-desc').value.trim();
  const type = document.getElementById('ev-type').value;

  if (!name || !date) {
    toast('Please enter event name and date.');
    return;
  }

  const d      = new Date(date + 'T12:00:00');
  const cc     = CAL_COLORS[Math.floor(Math.random() * CAL_COLORS.length)];
  const month  = d.toLocaleDateString('en-US', { month: 'short' });
  const day    = d.getDate();
  const label  = type === 'event' ? 'Event' : 'Session';
  const timeStr = time ? ' · ' + time : '';
  const locStr  = loc  ? '📍 ' + loc  : '📍 TBA';

  const card = document.createElement('div');
  card.className = 'cal-card';
  card.innerHTML = `
    <div class="cal-date ${cc}">
      <span class="cal-month">${month}</span>
      <span class="cal-day">${day}</span>
    </div>
    <div>
      <div class="cal-type">${label} · Upcoming</div>
      <div class="cal-title">${name}</div>
      <div class="cal-detail">${locStr}${timeStr}</div>
      ${desc ? `<div class="cal-detail" style="margin-top:4px">${desc}</div>` : ''}
    </div>`;

  document.getElementById('cal-grid').appendChild(card);
  toast('Event added to calendar! ✓');
  ['ev-name', 'ev-date', 'ev-time', 'ev-loc', 'ev-desc'].forEach(id => {
    document.getElementById(id).value = '';
  });
}


// ── SUBSCRIBERS ────────────────────────────────

function getSubs() {
  try {
    return JSON.parse(localStorage.getItem('litlan_subs') || '[]');
  } catch {
    return [];
  }
}

function saveSub(name, email) {
  const subs = getSubs();
  if (subs.find(s => s.email === email)) return false;
  subs.push({ name, email, date: new Date().toLocaleDateString() });
  localStorage.setItem('litlan_subs', JSON.stringify(subs));
  return true;
}

function loadSubs() {
  const subs = getSubs();
  const el   = document.getElementById('sub-list');
  if (!el) return;
  if (subs.length === 0) {
    el.textContent = 'No subscribers yet.';
    return;
  }
  el.innerHTML = subs.map(s => `
    <div style="border-bottom:1px solid var(--border);padding:6px 0">
      ${s.name || '(no name)'} — <strong>${s.email}</strong>
      <span style="color:var(--ink-l);font-size:0.72rem;margin-left:6px">${s.date}</span>
    </div>`).join('');
}

function exportSubs() {
  const subs = getSubs();
  if (!subs.length) { toast('No subscribers to export.'); return; }
  const csv = 'Name,Email,Date\n' + subs.map(s =>
    `"${s.name}","${s.email}","${s.date}"`
  ).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = 'litlan-subscribers.csv';
  a.click();
  toast('CSV exported! ✓');
}

function handleSubscribe() {
  const name  = document.getElementById('sub-name').value.trim();
  const email = document.getElementById('sub-email').value.trim();
  if (!email || !email.includes('@')) {
    toast('Please enter a valid email address.');
    return;
  }
  if (saveSub(name, email)) {
    toast('Welcome to the Litlan Letter! ✓');
    document.getElementById('sub-name').value  = '';
    document.getElementById('sub-email').value = '';
  } else {
    toast('You\'re already subscribed! ✓');
  }
}

function handleFooterSub() {
  const email = document.getElementById('footer-email').value.trim();
  if (!email || !email.includes('@')) {
    toast('Please enter a valid email address.');
    return;
  }
  if (saveSub('', email)) {
    toast('Subscribed! ✓');
    document.getElementById('footer-email').value = '';
  } else {
    toast('Already subscribed! ✓');
  }
}


// ── TOAST ──────────────────────────────────────

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3000);
}