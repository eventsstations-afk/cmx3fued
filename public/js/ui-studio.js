/**
 * CHRISTMAS FEUD — ADMINISTRATOR-ONLY GAME STUDIO EDITOR & DEDICATED PDF KEYS CENTER
 * 5 Dedicated Tabs matching approved reference:
 *  1. Questions (70/100/150) — Left Categories Sidebar + Round List + Edit Round #N
 *  2. Fast Money — Private Money Round Question Editor (Sample Answers, Points, Notes, Category)
 *  3. Teams & Settings — Editable Team/Captain Names, Edition, Strikes, Admin & Co-Host PINs
 *  4. PDF Keys — Dedicated Printable Answer Key (PDF) Showcase with 4 Separate Downloads
 *  5. Import / Export — JSON Export/Import, All-Christmas Default Loader, Server Backup/Restore
 */

import { esc, showToast, openModal, closeModal } from './ui-main.js';

const CAT_ICONS = {
  'Christmas Traditions': '🎄',
  'Christmas Gifts': '🎁',
  'Christmas Movies': '🎬',
  'Christmas Music': '🎵',
  'Christmas Decorations': '✨',
  'Santa Claus and the North Pole': '🎅',
  'Christmas Activities': '⛸️',
  'Christmas Family and Friends': '👨‍👩‍👧‍👦',
  'Winter and Snow': '❄️',
  'Christmas Travel': '✈️',
  'Christmas Parties': '🎉',
  'Christmas Food and Drinks': '🍪',
  'Christmas Shopping': '🛍️',
  'Christmas Characters and Stories': '📖',
  'Funny Christmas Situations': '😂'
};

let studioCache = null;
let activeTab = 'standard';
let selectedEdition = 'classic';
let selectedRoundIdx = 0;
let roundSearch = '';
let roundCategoryFilter = 'ALL';
let selectedFmIdx = 0;
let fmSearch = '';
let fmCategoryFilter = 'ALL';

export async function loadAndRenderStudio({ api, stage3d, onActionError }) {
  try {
    studioCache = await api.getStudio();
    if (!studioCache.editionBanks[selectedEdition]) {
      selectedEdition = studioCache.edition || 'classic';
    }
    updateQuestionsTabCount();
    renderStudioActiveTab({ api, stage3d, onActionError });
  } catch (err) {
    onActionError(err);
  }
}

function updateQuestionsTabCount() {
  const tabBtn = document.getElementById('tabBtnQuestions');
  if (tabBtn && studioCache?.editionBanks?.[selectedEdition]) {
    tabBtn.textContent = `Questions (${studioCache.editionBanks[selectedEdition].length})`;
  }
}

export function setStudioTab(tab, ctx) {
  activeTab = tab;
  document.querySelectorAll('.studio-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.studioTab === tab);
  });
  renderStudioActiveTab(ctx);
}

function renderStudioActiveTab(ctx) {
  const root = document.getElementById('studioContent');
  if (!root || !studioCache) return;
  if (activeTab === 'standard') renderStandardTab(root, ctx);
  else if (activeTab === 'fastmoney') renderFastMoneyTab(root, ctx);
  else if (activeTab === 'settings') renderSettingsTab(root, ctx);
  else if (activeTab === 'pdf') renderPdfKeysTab(root, ctx);
  else if (activeTab === 'io') renderImportExportTab(root, ctx);
}

// =============================================================================
// TAB 1: QUESTIONS (CATEGORIES SIDEBAR + ROUNDS LIST + EDIT ROUND #N)
// =============================================================================
function renderStandardTab(root, ctx) {
  const { api, onActionError } = ctx;
  const banks = studioCache.editionBanks;
  const categories = studioCache.categories || [];
  const rounds = banks[selectedEdition] || [];
  updateQuestionsTabCount();
  if (selectedRoundIdx >= rounds.length) selectedRoundIdx = Math.max(0, rounds.length - 1);

  const filtered = rounds
    .map((r, idx) => ({ r, idx }))
    .filter(({ r }) => {
      const catOk = roundCategoryFilter === 'ALL' || r.category === roundCategoryFilter;
      const qOk =
        !roundSearch ||
        r.question.toLowerCase().includes(roundSearch.toLowerCase()) ||
        (r.category || '').toLowerCase().includes(roundSearch.toLowerCase());
      return catOk && qOk;
    });

  const cur = rounds[selectedRoundIdx] || {
    category: categories[0] || 'Christmas Traditions',
    question: '',
    answers: Array.from({ length: 8 }, (_, i) => ({ text: '', points: i === 0 ? 30 : 10 }))
  };
  const curSum = cur.answers.reduce((s, a) => s + (Number(a.points) || 0), 0);

  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="edition-chip ${selectedEdition === 'classic' ? 'active' : ''}" data-st-ed="classic">CLASSIC (${banks.classic.length})</button>
        <button class="edition-chip ${selectedEdition === 'deluxe' ? 'active' : ''}" data-st-ed="deluxe">DELUXE (${banks.deluxe.length})</button>
        <button class="edition-chip ${selectedEdition === 'ultimate' ? 'active' : ''}" data-st-ed="ultimate">ULTIMATE (${banks.ultimate.length})</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button id="btnActivateEdition" class="btn-mini-emerald">✓ Use ${selectedEdition.toUpperCase()} Live</button>
        <button id="btnAddStandardRound" class="btn-gold">+ ADD ROUND</button>
      </div>
    </div>

    <div style="font-size:0.73rem;color:var(--ivory-muted);margin-bottom:10px;">${esc(studioCache.disclaimer || '')}</div>

    <div class="studio-split-3">
      <!-- CATEGORIES SIDEBAR (Matching Approved Reference!) -->
      <div class="studio-cat-sidebar">
        <div style="font-size:0.72rem;font-weight:900;color:var(--gold-bright);padding:2px 6px 6px;letter-spacing:0.08em;">CATEGORIES</div>
        <button class="cat-side-btn ${roundCategoryFilter === 'ALL' ? 'active' : ''}" data-cat-pick="ALL">
          <span>⭐ All Categories</span>
          <span>(${rounds.length})</span>
        </button>
        ${categories
          .map((cat) => {
            const cnt = rounds.filter((r) => r.category === cat).length;
            const icon = CAT_ICONS[cat] || '🎄';
            return `<button class="cat-side-btn ${roundCategoryFilter === cat ? 'active' : ''}" data-cat-pick="${esc(cat)}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${icon} ${esc(cat)}</span>
              <span>(${cnt})</span>
            </button>`;
          })
          .join('')}
      </div>

      <!-- ROUNDS LIST -->
      <div class="studio-list-pane">
        <input id="stRoundSearch" type="text" placeholder="Search questions..." value="${esc(roundSearch)}" />
        <div class="studio-list-scroll">
          ${filtered
            .map(
              ({ r, idx }) => `
            <button class="studio-round-item ${idx === selectedRoundIdx ? 'active' : ''}" data-pick-round="${idx}">
              <span class="studio-num-tag">${idx + 1}</span>
              <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(r.question)}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>

      <!-- ROUND EDITOR -->
      <div class="studio-editor-pane">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="color:var(--gold-bright);">Edit Round #${selectedRoundIdx + 1}</h3>
          <span id="stSumBadge" class="sum-pill ${curSum === 100 ? 'valid' : 'invalid'}">
            Total Points: <span id="stSumVal">${curSum}</span> / 100
          </span>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1.8fr;gap:10px;margin-bottom:10px;">
          <div class="fm-field">
            <label>Category</label>
            <select id="edRoundCat">
              ${categories.map((cat) => `<option value="${esc(cat)}" ${cur.category === cat ? 'selected' : ''}>${esc(cat)}</option>`).join('')}
            </select>
          </div>
          <div class="fm-field">
            <label>Survey Question</label>
            <input id="edRoundQ" type="text" value="${esc(cur.question)}" maxlength="220" />
          </div>
        </div>

        <div class="studio-answers-grid">
          ${cur.answers
            .map(
              (a, i) => `
            <div class="studio-ans-row">
              <span class="studio-num-tag">${i + 1}</span>
              <input type="text" class="st-ans-text" data-ai="${i}" value="${esc(a.text)}" placeholder="Answer ${i + 1}" />
              <input type="number" class="st-ans-pts" data-pi="${i}" min="1" max="99" value="${a.points}" />
            </div>`
            )
            .join('')}
        </div>

        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="btnMoveUp" class="btn-mini-navy">↑ Move Up</button>
            <button id="btnMoveDown" class="btn-mini-navy">↓ Move Down</button>
            <button id="btnDupRound" class="btn-mini-navy">⧉ Duplicate</button>
            <button id="btnDelRound" class="btn-mini-burgundy">🗑 Delete</button>
          </div>
          <button id="btnSaveRound" class="btn-gold">✓ SAVE CHANGES</button>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-st-ed]').forEach((b) => {
    b.onclick = () => { selectedEdition = b.dataset.stEd; selectedRoundIdx = 0; renderStandardTab(root, ctx); };
  });
  root.querySelectorAll('[data-cat-pick]').forEach((b) => {
    b.onclick = () => { roundCategoryFilter = b.dataset.catPick; renderStandardTab(root, ctx); };
  });
  root.querySelector('#btnActivateEdition').onclick = async () => {
    try { await api.setEdition(selectedEdition); studioCache.edition = selectedEdition; showToast(`Switched live game to ${selectedEdition.toUpperCase()} Edition!`, 'success'); }
    catch (err) { onActionError(err); }
  };
  root.querySelector('#stRoundSearch').oninput = (e) => {
    roundSearch = e.target.value;
    renderStandardTab(root, ctx);
    const inp = root.querySelector('#stRoundSearch');
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  };
  root.querySelectorAll('[data-pick-round]').forEach((b) => {
    b.onclick = () => { selectedRoundIdx = Number(b.dataset.pickRound); renderStandardTab(root, ctx); };
  });

  const recomputeSum = () => {
    let s = 0;
    root.querySelectorAll('.st-ans-pts').forEach((inp) => { s += parseInt(inp.value, 10) || 0; });
    root.querySelector('#stSumVal').textContent = s;
    root.querySelector('#stSumBadge').className = `sum-pill ${s === 100 ? 'valid' : 'invalid'}`;
    return s;
  };
  root.querySelectorAll('.st-ans-pts').forEach((inp) => { inp.oninput = recomputeSum; });

  root.querySelector('#btnAddStandardRound').onclick = async () => {
    try {
      await api.studioSaveStandard(selectedEdition, null, {
        category: roundCategoryFilter !== 'ALL' ? roundCategoryFilter : 'Christmas Traditions',
        question: 'Name a brand-new festive Christmas survey question.',
        answers: [
          { text: 'Answer One', points: 28 }, { text: 'Answer Two', points: 22 },
          { text: 'Answer Three', points: 14 }, { text: 'Answer Four', points: 10 },
          { text: 'Answer Five', points: 8 }, { text: 'Answer Six', points: 7 },
          { text: 'Answer Seven', points: 6 }, { text: 'Answer Eight', points: 5 }
        ]
      });
      studioCache = await api.getStudio();
      selectedRoundIdx = studioCache.editionBanks[selectedEdition].length - 1;
      renderStandardTab(root, ctx);
      showToast('New round added!', 'success');
    } catch (err) { onActionError(err); }
  };

  root.querySelector('#btnSaveRound').onclick = async () => {
    const sum = recomputeSum();
    if (sum !== 100) { showToast(`Point values must total exactly 100 (currently ${sum}).`, 'error'); return; }
    const answers = [];
    for (let i = 0; i < 8; i++) {
      answers.push({
        text: root.querySelector(`.st-ans-text[data-ai="${i}"]`).value.trim(),
        points: parseInt(root.querySelector(`.st-ans-pts[data-pi="${i}"]`).value, 10)
      });
    }
    try {
      await api.studioSaveStandard(selectedEdition, selectedRoundIdx, {
        id: cur.id,
        category: root.querySelector('#edRoundCat').value,
        question: root.querySelector('#edRoundQ').value.trim(),
        answers
      });
      studioCache = await api.getStudio();
      renderStandardTab(root, ctx);
      showToast(`Round #${selectedRoundIdx + 1} saved! Included immediately in PDF exports.`, 'success');
    } catch (err) { onActionError(err); }
  };

  root.querySelector('#btnMoveUp').onclick = async () => {
    if (selectedRoundIdx <= 0) return;
    try { await api.studioReorderStandard(selectedEdition, selectedRoundIdx, selectedRoundIdx - 1); selectedRoundIdx--; studioCache = await api.getStudio(); renderStandardTab(root, ctx); }
    catch (err) { onActionError(err); }
  };
  root.querySelector('#btnMoveDown').onclick = async () => {
    if (selectedRoundIdx >= rounds.length - 1) return;
    try { await api.studioReorderStandard(selectedEdition, selectedRoundIdx, selectedRoundIdx + 1); selectedRoundIdx++; studioCache = await api.getStudio(); renderStandardTab(root, ctx); }
    catch (err) { onActionError(err); }
  };
  root.querySelector('#btnDupRound').onclick = async () => {
    try { await api.studioDuplicateStandard(selectedEdition, selectedRoundIdx); selectedRoundIdx++; studioCache = await api.getStudio(); renderStandardTab(root, ctx); showToast('Round duplicated!', 'success'); }
    catch (err) { onActionError(err); }
  };
  root.querySelector('#btnDelRound').onclick = async () => {
    if (!window.confirm(`Delete Round #${selectedRoundIdx + 1}?`)) return;
    try {
      await api.studioDeleteStandard(selectedEdition, selectedRoundIdx);
      studioCache = await api.getStudio();
      selectedRoundIdx = Math.max(0, Math.min(selectedRoundIdx, studioCache.editionBanks[selectedEdition].length - 1));
      renderStandardTab(root, ctx);
      showToast('Round deleted.', 'info');
    } catch (err) { onActionError(err); }
  };
}

// =============================================================================
// TAB 2: FAST MONEY QUESTION EDITOR
// =============================================================================
function renderFastMoneyTab(root, ctx) {
  const { api, onActionError } = ctx;
  const bank = studioCache.fastMoneyBank || [];
  const categories = studioCache.categories || [];
  if (selectedFmIdx >= bank.length) selectedFmIdx = Math.max(0, bank.length - 1);

  const filtered = bank
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => (fmCategoryFilter === 'ALL' || q.category === fmCategoryFilter) && (!fmSearch || q.question.toLowerCase().includes(fmSearch.toLowerCase())));

  const cur = bank[selectedFmIdx];

  root.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
      <div>
        <div style="color:var(--gold-bright);font-weight:800;">🔒 PRIVATE FAST MONEY QUESTION BANK (${bank.length} QUESTIONS)</div>
        <div style="font-size:0.74rem;color:#9CF7C9;">Answer keys &amp; notes stay strictly private inside Admin Studio and PDF Keys — NEVER shown during live Fast Money!</div>
      </div>
      <button id="btnAddFMQ" class="btn-gold">+ ADD QUESTION</button>
    </div>

    <div class="studio-split">
      <div class="studio-list-pane">
        <select id="fmCatFilter">
          <option value="ALL">All Categories (${bank.length})</option>
          ${categories.map((cat) => `<option value="${esc(cat)}" ${fmCategoryFilter === cat ? 'selected' : ''}>${esc(cat)}</option>`).join('')}
        </select>
        <input id="fmSearchInput" type="text" placeholder="Search Fast Money questions..." value="${esc(fmSearch)}" />
        <div class="studio-list-scroll">
          ${filtered
            .map(
              ({ q, idx }) => `
            <button class="studio-round-item ${idx === selectedFmIdx ? 'active' : ''}" data-pick-fm="${idx}">
              <span class="studio-num-tag">Q${idx + 1}</span>
              <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(q.question)}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="studio-editor-pane">
        <div style="display:grid;grid-template-columns:80px 1fr 1.6fr;gap:10px;margin-bottom:10px;">
          <div class="fm-field"><label>Set (1–6)</label><input id="edFmSet" type="number" min="1" max="6" value="${cur.set || 1}" /></div>
          <div class="fm-field">
            <label>Category</label>
            <select id="edFmCat">${categories.map((cat) => `<option value="${esc(cat)}" ${cur.category === cat ? 'selected' : ''}>${esc(cat)}</option>`).join('')}</select>
          </div>
          <div class="fm-field"><label>Question #${selectedFmIdx + 1}</label><input id="edFmQuestion" type="text" value="${esc(cur.question)}" maxlength="220" /></div>
        </div>

        <div style="font-size:0.74rem;font-weight:800;color:var(--gold-bright);margin-bottom:6px;">PRIVATE ACCEPTED SAMPLE ANSWERS (5–8) &amp; POINT VALUES</div>
        <div id="fmAccList" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
          ${cur.acceptedAnswers
            .map(
              (a, i) => `
            <div style="display:grid;grid-template-columns:26px 1fr 72px;gap:6px;align-items:center;">
              <span class="studio-num-tag">${i + 1}</span>
              <input type="text" class="fm-atxt" value="${esc(a.text)}" />
              <input type="number" class="fm-apts" min="1" max="100" value="${a.points}" />
            </div>`
            )
            .join('')}
        </div>

        <div class="fm-field" style="margin-bottom:12px;">
          <label>Administrator Notes (Included in Fast Money Answer Key PDF)</label>
          <textarea id="edFmNotes" rows="2">${esc(cur.notes || '')}</textarea>
        </div>

        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="btnFmMoveUp" class="btn-mini-navy">↑ Move Up</button>
            <button id="btnFmMoveDown" class="btn-mini-navy">↓ Move Down</button>
            <button id="btnFmDup" class="btn-mini-navy">⧉ Duplicate</button>
            <button id="btnAddFmAnsRow" class="btn-mini-navy">+ Answer Row</button>
            <button id="btnDelFMQ" class="btn-mini-burgundy">🗑 Delete</button>
          </div>
          <button id="btnSaveFMQ" class="btn-gold">✓ SAVE QUESTION</button>
        </div>
      </div>
    </div>
  `;

  root.querySelector('#fmCatFilter').onchange = (e) => { fmCategoryFilter = e.target.value; renderFastMoneyTab(root, ctx); };
  root.querySelector('#fmSearchInput').oninput = (e) => { fmSearch = e.target.value; renderFastMoneyTab(root, ctx); root.querySelector('#fmSearchInput').focus(); };
  root.querySelectorAll('[data-pick-fm]').forEach((b) => { b.onclick = () => { selectedFmIdx = Number(b.dataset.pickFm); renderFastMoneyTab(root, ctx); }; });

  root.querySelector('#btnAddFmAnsRow').onclick = () => {
    const list = root.querySelector('#fmAccList');
    if (list.children.length >= 8) { showToast('Maximum 8 sample answers.', 'info'); return; }
    const row = document.createElement('div');
    row.style.cssText = 'display:grid;grid-template-columns:26px 1fr 72px;gap:6px;align-items:center;';
    row.innerHTML = `<span class="studio-num-tag">${list.children.length + 1}</span><input type="text" class="fm-atxt" placeholder="Sample Answer" /><input type="number" class="fm-apts" min="1" max="100" value="5" />`;
    list.appendChild(row);
  };

  root.querySelector('#btnAddFMQ').onclick = async () => {
    try {
      await api.studioSaveFM(null, {
        set: 1, category: fmCategoryFilter !== 'ALL' ? fmCategoryFilter : 'Christmas Traditions',
        question: 'Name a new Christmas Fast Money survey question.',
        acceptedAnswers: [
          { text: 'Top Answer', points: 34 }, { text: 'Second Answer', points: 24 },
          { text: 'Third Answer', points: 16 }, { text: 'Fourth Answer', points: 11 }, { text: 'Fifth Answer', points: 8 }
        ],
        notes: 'Use host discretion for close wording.'
      });
      studioCache = await api.getStudio();
      selectedFmIdx = studioCache.fastMoneyBank.length - 1;
      renderFastMoneyTab(root, ctx);
      showToast('New Fast Money question added!', 'success');
    } catch (err) { onActionError(err); }
  };

  root.querySelector('#btnSaveFMQ').onclick = async () => {
    const acceptedAnswers = Array.from(root.querySelectorAll('#fmAccList > div'))
      .map((r) => ({ text: r.querySelector('.fm-atxt').value.trim(), points: parseInt(r.querySelector('.fm-apts').value, 10) || 1 }))
      .filter((a) => a.text);
    try {
      await api.studioSaveFM(selectedFmIdx, {
        id: cur.id, set: parseInt(root.querySelector('#edFmSet').value, 10) || 1,
        category: root.querySelector('#edFmCat').value, question: root.querySelector('#edFmQuestion').value.trim(),
        acceptedAnswers, notes: root.querySelector('#edFmNotes').value.trim()
      });
      studioCache = await api.getStudio();
      renderFastMoneyTab(root, ctx);
      showToast('Fast Money question saved!', 'success');
    } catch (err) { onActionError(err); }
  };

  root.querySelector('#btnFmMoveUp').onclick = async () => {
    if (selectedFmIdx <= 0) return;
    try { await api.studioReorderFM(selectedFmIdx, selectedFmIdx - 1); selectedFmIdx--; studioCache = await api.getStudio(); renderFastMoneyTab(root, ctx); }
    catch (err) { onActionError(err); }
  };
  root.querySelector('#btnFmMoveDown').onclick = async () => {
    if (selectedFmIdx >= bank.length - 1) return;
    try { await api.studioReorderFM(selectedFmIdx, selectedFmIdx + 1); selectedFmIdx++; studioCache = await api.getStudio(); renderFastMoneyTab(root, ctx); }
    catch (err) { onActionError(err); }
  };
  root.querySelector('#btnFmDup').onclick = async () => {
    try { await api.studioDuplicateFM(selectedFmIdx); selectedFmIdx++; studioCache = await api.getStudio(); renderFastMoneyTab(root, ctx); showToast('Fast Money question duplicated!', 'success'); }
    catch (err) { onActionError(err); }
  };
  root.querySelector('#btnDelFMQ').onclick = async () => {
    if (!window.confirm('Delete this Fast Money question?')) return;
    try { await api.studioDeleteFM(selectedFmIdx); studioCache = await api.getStudio(); selectedFmIdx = Math.max(0, selectedFmIdx - 1); renderFastMoneyTab(root, ctx); }
    catch (err) { onActionError(err); }
  };
}

// =============================================================================
// TAB 3: TEAMS & SETTINGS
// =============================================================================
function renderSettingsTab(root, ctx) {
  const { api, onActionError } = ctx;
  const s = studioCache;
  root.innerHTML = `
    <form id="stSettingsForm" class="studio-editor-pane">
      <div class="fm-setup-grid">
        <div class="fm-field"><label>Team A Name</label><input id="stTeamAName" type="text" value="${esc(s.teams.teamA.name)}" /></div>
        <div class="fm-field"><label>Team A Captain</label><input id="stTeamAPlayer" type="text" value="${esc(s.teams.teamA.playerName || '')}" /></div>
        <div class="fm-field">
          <label>Active Game Edition</label>
          <select id="stActiveEd">
            <option value="classic" ${s.edition === 'classic' ? 'selected' : ''}>70 ROUNDS – CLASSIC</option>
            <option value="deluxe" ${s.edition === 'deluxe' ? 'selected' : ''}>100 ROUNDS – DELUXE</option>
            <option value="ultimate" ${s.edition === 'ultimate' ? 'selected' : ''}>150 ROUNDS – ULTIMATE</option>
          </select>
        </div>
        <div class="fm-field"><label>Team B Name</label><input id="stTeamBName" type="text" value="${esc(s.teams.teamB.name)}" /></div>
        <div class="fm-field"><label>Team B Captain</label><input id="stTeamBPlayer" type="text" value="${esc(s.teams.teamB.playerName || '')}" /></div>
        <div class="fm-field"><label>Max Strikes Per Round</label><input id="stMaxStrikes" type="number" min="1" max="5" value="${s.settings.maxStrikes}" /></div>
        <div class="fm-field"><label>Quick + / − Points Step</label><input id="stPointsStep" type="number" min="1" max="100" value="${s.settings.quickPointsStep}" /></div>
        <div class="fm-field"><label>Administrator PIN (Studio + PDF Keys)</label><input id="stAdminPin" type="text" value="${esc(s.adminPin || '')}" maxlength="16" /></div>
        <div class="fm-field"><label>Co-Host PIN (Live Game Only)</label><input id="stHostPin" type="text" value="${esc(s.hostPin || '')}" maxlength="16" /></div>
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:12px;">
        <button type="submit" class="btn-gold">✓ SAVE TEAMS &amp; SETTINGS</button>
      </div>
    </form>`;

  root.querySelector('#stSettingsForm').onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api.studioSaveSettings({
        teamA: { name: root.querySelector('#stTeamAName').value.trim(), playerName: root.querySelector('#stTeamAPlayer').value.trim() },
        teamB: { name: root.querySelector('#stTeamBName').value.trim(), playerName: root.querySelector('#stTeamBPlayer').value.trim() },
        edition: root.querySelector('#stActiveEd').value,
        maxStrikes: parseInt(root.querySelector('#stMaxStrikes').value, 10) || 3,
        quickPointsStep: parseInt(root.querySelector('#stPointsStep').value, 10) || 10,
        adminPin: root.querySelector('#stAdminPin').value.trim(),
        hostPin: root.querySelector('#stHostPin').value.trim()
      });
      studioCache = await api.getStudio();
      showToast('Teams & settings updated!', 'success');
    } catch (err) { onActionError(err); }
  };
}

// =============================================================================
// TAB 4: DEDICATED PDF KEYS SECTION (MATCHES APPROVED REFERENCE!)
// =============================================================================
function renderPdfKeysTab(root, ctx) {
  const { api, onActionError } = ctx;
  const eb = studioCache.editionBanks;
  const fmCount = studioCache.fastMoneyBank.length;

  root.innerHTML = `
    <div class="pdf-showcase-stage">
      <div style="text-align:center;">
        <div style="font-family:var(--font-serif);font-style:italic;font-weight:700;font-size:1.1rem;color:#680A17;margin-bottom:6px;">
          Christmas FEUD — Confidential Administrator Documents
        </div>
        <div class="pdf-showcase-ribbon">ANSWER KEY (PDF)</div>
        <p style="font-size:0.82rem;color:#523A28;margin-top:10px;max-width:680px;margin-left:auto;margin-right:auto;">
          Each PDF includes a festive Christmas cover page, category labels, page numbers, 8 ranked answers, individual points &amp; round totals dynamically built from your <strong>current saved database</strong>. Strictly Administrator-only.
        </p>
      </div>

      <div class="pdf-showcase-layout">
        <div class="pdf-badge-card">
          <div style="font-size:2.4rem;margin-bottom:8px;">🎄</div>
          <div class="pdf-badge-pill">PDF</div>
          <div style="margin-top:10px;font-size:0.74rem;font-weight:800;color:#680A17;">PRINTABLE<br/>ANSWER KEYS</div>
        </div>

        <div class="pdf-rows-list">
          <div class="pdf-download-row">
            <div class="pdf-row-info">
              <span class="pdf-check">✓</span>
              <div>
                <div style="font-weight:900;font-size:0.96rem;color:#2A0B10;">70-Round Answer Key (Classic)</div>
                <div style="font-size:0.74rem;color:#6A4D36;">CHRISTMAS FEUD CLASSIC – 70 ROUND ANSWER KEY.pdf • ${eb.classic.length} saved rounds</div>
              </div>
            </div>
            <button class="btn-gold" data-pdf-dl="classic">⬇ Download</button>
          </div>

          <div class="pdf-download-row">
            <div class="pdf-row-info">
              <span class="pdf-check">✓</span>
              <div>
                <div style="font-weight:900;font-size:0.96rem;color:#2A0B10;">100-Round Answer Key (Deluxe)</div>
                <div style="font-size:0.74rem;color:#6A4D36;">CHRISTMAS FEUD DELUXE – 100 ROUND ANSWER KEY.pdf • ${eb.deluxe.length} saved rounds</div>
              </div>
            </div>
            <button class="btn-gold" data-pdf-dl="deluxe">⬇ Download</button>
          </div>

          <div class="pdf-download-row">
            <div class="pdf-row-info">
              <span class="pdf-check">✓</span>
              <div>
                <div style="font-weight:900;font-size:0.96rem;color:#2A0B10;">150-Round Answer Key (Ultimate)</div>
                <div style="font-size:0.74rem;color:#6A4D36;">CHRISTMAS FEUD ULTIMATE – 150 ROUND ANSWER KEY.pdf • ${eb.ultimate.length} saved rounds</div>
              </div>
            </div>
            <button class="btn-gold" data-pdf-dl="ultimate">⬇ Download</button>
          </div>

          <div class="pdf-download-row">
            <div class="pdf-row-info">
              <span class="pdf-check">✓</span>
              <div>
                <div style="font-weight:900;font-size:0.96rem;color:#2A0B10;">Fast Money Answer Key</div>
                <div style="font-size:0.74rem;color:#6A4D36;">CHRISTMAS FEUD FAST MONEY ANSWER KEY.pdf • ${fmCount} private questions &amp; admin notes</div>
              </div>
            </div>
            <button class="btn-gold" data-pdf-dl="fast-money">⬇ Download</button>
          </div>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-pdf-dl]').forEach((btn) => {
    btn.onclick = async () => {
      try {
        const fn = await api.downloadAnswerKeyPdf(btn.dataset.pdfDl);
        showToast(`Downloaded ${fn}`, 'success');
      } catch (err) { onActionError(err); }
    };
  });
}

// =============================================================================
// TAB 5: IMPORT / EXPORT & SERVER BACKUPS
// =============================================================================
function renderImportExportTab(root, ctx) {
  const { api, onActionError } = ctx;
  const backups = studioCache.backups || [];

  root.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
      <div class="studio-editor-pane">
        <h3 style="color:var(--gold-bright);margin-bottom:8px;">JSON IMPORT / EXPORT &amp; DEFAULT PACK</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button id="btnExportStudio" class="btn-gold">⬇ EXPORT FULL STUDIO JSON</button>
          <label class="btn-pill-navy" style="text-align:center;cursor:pointer;">
            ⬆ IMPORT STUDIO JSON FILE
            <input id="inputImportJson" type="file" accept=".json,application/json" style="display:none;" />
          </label>
          <button id="btnLoadAllChristmasPack" class="btn-emerald-solid">🎄 Load Latest 150 All-Christmas Default Bank</button>
        </div>
      </div>

      <div class="studio-editor-pane">
        <h3 style="color:var(--gold-bright);margin-bottom:8px;">SERVER BACKUP &amp; RESTORE</h3>
        <div style="display:flex;gap:8px;margin-bottom:10px;">
          <input id="backupLabel" type="text" placeholder="Backup label (e.g. Holiday Show Copy)" />
          <button id="btnCreateBackup" class="btn-mini-emerald">💾 Backup</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:190px;overflow-y:auto;">
          ${
            backups.length
              ? backups
                  .map(
                    (b) => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;background:rgba(0,0,0,0.28);border:1px solid var(--gold-soft);">
                  <div><strong>${esc(b.label)}</strong><div style="font-size:0.7rem;opacity:0.75;">${new Date(b.createdAt).toLocaleString()}</div></div>
                  <button class="btn-mini-gold" data-restore="${esc(b.id)}">↺ Restore</button>
                </div>`
                  )
                  .join('')
              : '<p style="font-size:0.8rem;opacity:0.75;">No backups saved yet.</p>'
          }
        </div>
      </div>
    </div>
  `;

  root.querySelector('#btnExportStudio').onclick = async () => {
    try {
      const data = await api.studioExport();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `christmas-feud-studio-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Studio JSON exported!', 'success');
    } catch (err) { onActionError(err); }
  };

  root.querySelector('#btnLoadAllChristmasPack').onclick = () => {
    openModal({
      title: 'Confirm Loading Latest 150 All-Christmas Bank',
      bodyHtml: '<p>Replaces your room’s question banks with the full 15-category All-Christmas pack (70 Classic / 100 Deluxe / 150 Ultimate + 30 Fast Money). An automatic backup is saved first.</p>',
      footerHtml: '<button class="btn-mini-navy" id="mDefCancel">Cancel</button><button class="btn-emerald-solid" id="mDefConfirm">✓ Back Up &amp; Load</button>',
      onReady: (dlg) => {
        dlg.querySelector('#mDefCancel').onclick = closeModal;
        dlg.querySelector('#mDefConfirm').onclick = async () => {
          try { await api.studioLoadChristmasDefaults(true); closeModal(); studioCache = await api.getStudio(); renderImportExportTab(root, ctx); showToast('150 All-Christmas pack loaded!', 'success'); }
          catch (err) { onActionError(err); }
        };
      }
    });
  };

  root.querySelector('#inputImportJson').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const bundle = JSON.parse(String(reader.result));
        openModal({
          title: 'Confirm Overwrite Studio Data',
          bodyHtml: `<p>Import <strong>${esc(file.name)}</strong>? An automatic backup of existing data will be created first.</p>`,
          footerHtml: '<button class="btn-mini-navy" id="mImpCancel">Cancel</button><button class="btn-mini-burgundy" id="mImpConfirm">✓ Overwrite &amp; Import</button>',
          onReady: (dlg) => {
            dlg.querySelector('#mImpCancel').onclick = closeModal;
            dlg.querySelector('#mImpConfirm').onclick = async () => {
              try { await api.studioImport(bundle, true); closeModal(); studioCache = await api.getStudio(); renderImportExportTab(root, ctx); showToast('Studio JSON imported!', 'success'); }
              catch (err) { onActionError(err); }
            };
          }
        });
      } catch (_) { showToast('Invalid JSON file.', 'error'); }
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  root.querySelector('#btnCreateBackup').onclick = async () => {
    try { await api.studioBackup(root.querySelector('#backupLabel').value.trim()); studioCache = await api.getStudio(); renderImportExportTab(root, ctx); showToast('Backup saved!', 'success'); }
    catch (err) { onActionError(err); }
  };

  root.querySelectorAll('[data-restore]').forEach((btn) => {
    btn.onclick = () => {
      const bid = btn.dataset.restore;
      openModal({
        title: 'Confirm Backup Restore',
        bodyHtml: '<p>Restore this backup snapshot? Current unsaved edits will be replaced.</p>',
        footerHtml: '<button class="btn-mini-navy" id="mResCancel">Cancel</button><button class="btn-gold" id="mResConfirm">↺ Confirm Restore</button>',
        onReady: (dlg) => {
          dlg.querySelector('#mResCancel').onclick = closeModal;
          dlg.querySelector('#mResConfirm').onclick = async () => {
            try { await api.studioRestore(bid, true); closeModal(); studioCache = await api.getStudio(); renderImportExportTab(root, ctx); showToast('Backup restored!', 'success'); }
            catch (err) { onActionError(err); }
          };
        }
      });
    };
  });
}
