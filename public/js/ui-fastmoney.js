/**
 * CHRISTMAS FEUD — DEDICATED FAST MONEY ROUND UI
 * STRICT PRIVACY & MANUAL SCORING COMPLIANCE:
 *  - ZERO live answer reveals (no Reveal Answer / Reveal All buttons!)
 *  - ZERO live answer keys or accepted-answer lists!
 *  - ZERO automatic answer matching, synonym matching, or automatic scoring!
 *  - Live mode handles ONLY questions, private player submissions, synchronized timers
 *    (5–30s presets, +5s, +10s, Pause, Resume, Reset, Skip Question), and Host Manual Scoring!
 */

import { esc, showToast } from './ui-main.js';

let liveTimerInterval = null;
let lastTickSec = null;

function stopLocalTimerTick() {
  if (liveTimerInterval) {
    clearInterval(liveTimerInterval);
    liveTimerInterval = null;
  }
  lastTickSec = null;
}

function startLocalTimerTick(fmTimer, audio) {
  stopLocalTimerTick();
  if (!fmTimer) return;
  const baseRem = Number(fmTimer.remainingSeconds) || 0;
  const syncedAt = Date.now();
  const isRunning = Boolean(fmTimer.running);

  const updateEl = () => {
    const numEl = document.getElementById('fmLiveTimerValue');
    const ringEl = document.getElementById('fmLiveTimerRing');
    if (!numEl) return;
    let rem = baseRem;
    if (isRunning) rem = Math.max(0, baseRem - (Date.now() - syncedAt) / 1000);
    const disp = Math.ceil(rem);
    numEl.textContent = disp;
    if (ringEl) ringEl.classList.toggle('urgent', isRunning && disp <= 5 && disp > 0);

    if (isRunning && disp !== lastTickSec) {
      lastTickSec = disp;
      if (disp > 0 && disp <= 10) audio.playTick(disp <= 5);
      else if (disp === 0) audio.playTimesUp();
    }
  };

  updateEl();
  if (isRunning) liveTimerInterval = setInterval(updateEl, 150);
}

export function renderFastMoneyView(state, { api, audio, stage3d, onActionError }) {
  const container = document.getElementById('fmStageContainer');
  const phaseLabel = document.getElementById('fmPhaseLabel');
  if (!container || !state?.fastMoney) return;

  const fm = state.fastMoney;
  const cfg = fm.config;
  const canHost = Boolean(state.canHost);
  const canAdmin = Boolean(state.canAdmin);

  const phaseNames = {
    setup: 'SETUP & TIMER CONFIGURATION',
    p1: `PLAYER 1 — ${cfg.player1Name.toUpperCase()}`,
    p1_done: 'PLAYER 1 SAVED & LOCKED • READY FOR PLAYER 2',
    p2: `PLAYER 2 — ${cfg.player2Name.toUpperCase()}`,
    scoring: 'SUBMISSIONS LOCKED • PRIVATE HOST MANUAL SCORING',
    final: 'FAST MONEY RESULTS'
  };
  phaseLabel.textContent = phaseNames[fm.phase] || 'FAST MONEY ROUND';

  if (fm.phase === 'p1' || fm.phase === 'p2') startLocalTimerTick(fm.timer, audio);
  else stopLocalTimerTick();

  // =========================================================================
  // 1. SETUP SCREEN
  // =========================================================================
  if (fm.phase === 'setup') {
    if (!canHost) {
      container.innerHTML = `
        <div class="fm-card" style="text-align:center;padding:34px 20px;">
          <h2 style="color:var(--gold);font-size:1.5rem;margin-bottom:10px;">🎄 FAST MONEY ROUND PREPARING...</h2>
          <p style="font-size:1rem;">
            Participating Team: <strong>${esc(state.teams[cfg.participatingTeam]?.name || 'TEAM A')}</strong> •
            Players: <strong>${esc(cfg.player1Name)}</strong> &amp; <strong>${esc(cfg.player2Name)}</strong>
          </p>
          <p style="margin-top:8px;opacity:0.82;">Target Score: <strong>${cfg.targetScore}</strong> • ${cfg.questionsPerPlayer} Questions per Player</p>
          <p style="margin-top:14px;color:var(--gold);font-weight:700;">Waiting for the Host to launch Player 1!</p>
        </div>`;
      return;
    }

    const presets = [5, 10, 15, 20, 25, 30];
    const presetBtns = (field, cur) =>
      presets
        .map((s) => `<button type="button" class="preset-btn ${Number(cur) === s ? 'active' : ''}" data-preset="${field}:${s}">${s}s</button>`)
        .join('');

    container.innerHTML = `
      <div class="fm-card">
        <form id="fmSetupForm">
          <div class="fm-setup-grid">
            <div class="fm-field">
              <label>Participating Team</label>
              <select id="fmsTeam">
                <option value="teamA" ${cfg.participatingTeam === 'teamA' ? 'selected' : ''}>${esc(state.teams.teamA.name)} (Team A)</option>
                <option value="teamB" ${cfg.participatingTeam === 'teamB' ? 'selected' : ''}>${esc(state.teams.teamB.name)} (Team B)</option>
              </select>
            </div>
            <div class="fm-field">
              <label>Player One Name</label>
              <input id="fmsP1Name" type="text" value="${esc(cfg.player1Name)}" maxlength="32" />
            </div>
            <div class="fm-field">
              <label>Player Two Name</label>
              <input id="fmsP2Name" type="text" value="${esc(cfg.player2Name)}" maxlength="32" />
            </div>

            <div class="fm-field">
              <label>Target Score</label>
              <input id="fmsTarget" type="number" min="50" max="500" value="${cfg.targetScore}" />
            </div>
            <div class="fm-field">
              <label>Questions Per Player</label>
              <input id="fmsCount" type="number" min="3" max="10" value="${cfg.questionsPerPlayer}" />
            </div>
            <div class="fm-field">
              <label>Question Set (1–6)</label>
              <select id="fmsSet">
                ${[1, 2, 3, 4, 5, 6]
                  .map((n) => `<option value="${n}" ${Number(cfg.questionSet) === n ? 'selected' : ''}>All-Christmas Set #${n}</option>`)
                  .join('')}
              </select>
            </div>

            <div class="fm-field">
              <label>Player 1 Countdown (5–30s or Custom)</label>
              <input id="fmsP1Dur" type="number" min="5" max="120" value="${cfg.p1Duration}" />
              <div class="timer-preset-row">${presetBtns('fmsP1Dur', cfg.p1Duration)}</div>
            </div>
            <div class="fm-field">
              <label>Player 2 Countdown (5–30s or Custom)</label>
              <input id="fmsP2Dur" type="number" min="5" max="120" value="${cfg.p2Duration}" />
              <div class="timer-preset-row">${presetBtns('fmsP2Dur', cfg.p2Duration)}</div>
            </div>
            <div class="fm-field">
              <label>Player 2 Question Order</label>
              <select id="fmsP2Order">
                <option value="shuffled" ${cfg.p2OrderMode === 'shuffled' ? 'selected' : ''}>Same Questions — Different Order (Default)</option>
                <option value="same" ${cfg.p2OrderMode === 'same' ? 'selected' : ''}>Same Questions — Same Order</option>
                <option value="alternate_set" ${cfg.p2OrderMode === 'alternate_set' ? 'selected' : ''}>Alternative Question Set</option>
              </select>
            </div>
          </div>

          <div style="padding:10px 14px;border-radius:10px;background:rgba(11,22,41,0.72);border:1px solid var(--gold-soft);font-size:0.78rem;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span>🔒 <strong>Private Scoring Mode:</strong> Live Fast Money never displays answer keys or auto-matches responses. Score manually after both players finish using your Administrator PDF Answer Key.</span>
            ${canAdmin ? '<button type="button" id="btnFmSetupPdf" class="btn-mini-gold">📄 Download Fast Money Answer Key PDF</button>' : ''}
          </div>

          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
            <button type="button" id="btnFmBackMain" class="btn-pill-navy">◀ RETURN TO MAIN GAME</button>
            <button type="submit" class="btn-hero-gold" style="min-width:260px;">▶ START FAST MONEY</button>
          </div>
        </form>
      </div>`;

    container.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.onclick = () => {
        const [id, sec] = btn.dataset.preset.split(':');
        const inp = container.querySelector(`#${id}`);
        if (inp) inp.value = sec;
        btn.parentElement.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      };
    });

    const pdfBtn = container.querySelector('#btnFmSetupPdf');
    if (pdfBtn) {
      pdfBtn.onclick = () =>
        api.downloadAnswerKeyPdf('fast-money')
          .then((fn) => showToast(`Downloaded ${fn}`, 'success'))
          .catch(onActionError);
    }

    container.querySelector('#btnFmBackMain').onclick = () => api.setView('game').catch(onActionError);
    container.querySelector('#fmSetupForm').onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api.fmStart({
          participatingTeam: container.querySelector('#fmsTeam').value,
          player1Name: container.querySelector('#fmsP1Name').value.trim() || 'Player 1',
          player2Name: container.querySelector('#fmsP2Name').value.trim() || 'Player 2',
          targetScore: parseInt(container.querySelector('#fmsTarget').value, 10) || 200,
          questionsPerPlayer: parseInt(container.querySelector('#fmsCount').value, 10) || 5,
          p1Duration: parseInt(container.querySelector('#fmsP1Dur').value, 10) || 20,
          p2Duration: parseInt(container.querySelector('#fmsP2Dur').value, 10) || 25,
          questionSet: parseInt(container.querySelector('#fmsSet').value, 10) || 1,
          p2OrderMode: container.querySelector('#fmsP2Order').value
        });
        showToast('Fast Money started! Player 1 is live!', 'success');
      } catch (err) { onActionError(err); }
    };
    return;
  }

  // =========================================================================
  // 2. LIVE PLAYER 1 OR PLAYER 2 TURN (NO ANSWER KEYS, NO MATCHING!)
  // =========================================================================
  if (fm.phase === 'p1' || fm.phase === 'p2') {
    const playerNum = fm.phase === 'p1' ? 1 : 2;
    const pName = playerNum === 1 ? cfg.player1Name : cfg.player2Name;
    const qIdx = fm.currentQuestionIndex || 0;
    const totalQ = fm.totalQuestions || cfg.questionsPerPlayer || 5;
    const canSubmit = state.role === 'player' || canHost;

    const progressDotsHtml = (fm.playerProgress || [])
      .map((s, i) => `<span class="fm-prog-dot ${s.locked ? 'locked' : i === qIdx ? 'current' : ''}">Q${i + 1} ${s.skipped ? '⏭' : s.locked ? '🔒' : ''}</span>`)
      .join('');

    const hostTimerBar = canHost
      ? `
        <div class="fm-host-timer-bar">
          <strong style="color:var(--gold);font-size:0.76rem;">HOST CONTROLS:</strong>
          <button class="btn-mini-emerald" data-fmt="${fm.timer.running ? 'pause' : 'resume'}">${fm.timer.running ? '⏸ Pause' : '▶ Resume'}</button>
          <button class="btn-mini-gold" data-fmt="add:5">+5s</button>
          <button class="btn-mini-gold" data-fmt="add:10">+10s</button>
          <button class="btn-mini-navy" data-fmt="reset">↺ Reset Timer</button>
          <button id="btnFmSkipQ" class="btn-mini-navy">⏭ Skip Question</button>
          <button id="btnFmLockTurn" class="btn-mini-burgundy" style="margin-left:auto;">🔒 Finish &amp; Lock Player ${playerNum}</button>
        </div>`
      : '';

    container.innerHTML = `
      <div class="fm-card">
        <div class="fm-live-top">
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:var(--gold);letter-spacing:0.1em;">
              PLAYER ${playerNum} • QUESTION ${Math.min(qIdx + 1, totalQ)} OF ${totalQ}
              ${fm.currentCategory ? ` • ${esc(fm.currentCategory.toUpperCase())}` : ''}
            </div>
            <h2 style="font-size:1.65rem;font-weight:900;margin-top:2px;">${esc(pName)}</h2>
            ${playerNum === 2 ? '<div style="font-size:0.76rem;color:#89F7C2;margin-top:3px;">🔒 Player 1’s submissions are completely hidden and locked on the server.</div>' : ''}
          </div>
          <div id="fmLiveTimerRing" class="fm-timer-ring">
            <div id="fmLiveTimerValue" class="fm-timer-num">${fm.timer.displaySeconds}</div>
            <div class="fm-timer-unit">SECONDS</div>
          </div>
        </div>

        <div class="fm-progress-dots">${progressDotsHtml}</div>

        <div class="fm-question-box">
          <div class="fm-q-text">${esc(fm.currentPrompt || 'Waiting for next question...')}</div>
        </div>

        ${
          canSubmit
            ? `<form id="fmSubmitForm" class="fm-answer-form">
                 <input id="fmAnswerInput" type="text" placeholder="Type your answer..." maxlength="100" autocomplete="off" autofocus />
                 <button type="submit" class="btn-emerald-solid" style="min-width:160px;">SUBMIT</button>
               </form>`
            : `<p style="text-align:center;color:var(--gold);font-weight:700;">Audience Display — Submissions are saved privately until the Host publishes final scores.</p>`
        }

        ${hostTimerBar}
      </div>`;

    const form = container.querySelector('#fmSubmitForm');
    if (form) {
      const inp = container.querySelector('#fmAnswerInput');
      setTimeout(() => inp?.focus(), 40);
      form.onsubmit = async (e) => {
        e.preventDefault();
        try {
          await api.fmSubmit(playerNum, inp.value.trim(), qIdx);
          inp.value = '';
        } catch (err) { onActionError(err); }
      };
    }

    if (canHost) {
      container.querySelectorAll('[data-fmt]').forEach((btn) => {
        btn.onclick = () => {
          const [action, sec] = btn.dataset.fmt.split(':');
          api.fmTimer(action, sec ? Number(sec) : 0).catch(onActionError);
        };
      });
      container.querySelector('#btnFmSkipQ').onclick = () => api.fmSkip(playerNum).catch(onActionError);
      container.querySelector('#btnFmLockTurn').onclick = () => api.fmLockTurn(playerNum).catch(onActionError);
    }
    return;
  }

  // =========================================================================
  // 3. BETWEEN PLAYER 1 & PLAYER 2
  // =========================================================================
  if (fm.phase === 'p1_done') {
    container.innerHTML = `
      <div class="fm-card" style="text-align:center;padding:34px 24px;">
        <h2 style="color:var(--gold);font-size:1.75rem;margin-bottom:10px;">🔒 ${esc(cfg.player1Name)} IS LOCKED IN!</h2>
        <p style="font-size:1rem;max-width:620px;margin:0 auto;line-height:1.5;">
          All ${fm.totalQuestions} submissions from <strong>${esc(cfg.player1Name)}</strong> have been saved privately on the server and are hidden from <strong>${esc(cfg.player2Name)}</strong>.
        </p>
        <div style="margin-top:22px;display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
          ${
            canHost
              ? `<button id="btnStartP2" class="btn-hero-gold" style="min-width:260px;">▶ START PLAYER 2 (${esc(cfg.player2Name)})</button>
                 <button id="btnFmAbort" class="btn-pill-navy">↺ Back to Setup</button>`
              : `<div style="color:var(--gold);font-weight:800;">Ready for ${esc(cfg.player2Name)} — waiting for Host!</div>`
          }
        </div>
      </div>`;
    if (canHost) {
      container.querySelector('#btnStartP2').onclick = () => api.fmStartP2().catch(onActionError);
      container.querySelector('#btnFmAbort').onclick = () => api.fmReset().catch(onActionError);
    }
    return;
  }

  // =========================================================================
  // 4. PRIVATE HOST MANUAL SCORING SUMMARY (NO ANSWER KEYS ON SCREEN!)
  // =========================================================================
  if (fm.phase === 'scoring') {
    if (!canHost) {
      container.innerHTML = `
        <div class="fm-card" style="text-align:center;padding:36px 24px;">
          <h2 style="color:var(--gold);font-size:1.8rem;margin-bottom:10px;">🔒 BOTH PLAYERS LOCKED IN!</h2>
          <p style="font-size:1.05rem;max-width:600px;margin:0 auto;">
            <strong>${esc(cfg.player1Name)}</strong> and <strong>${esc(cfg.player2Name)}</strong> have finished!
            The Host is manually tallying Fast Money scores now. Stand by for the official result!
          </p>
        </div>`;
      return;
    }

    const rows = fm.hostScoringRows || [];
    const totals = fm.totals || { p1Score: 0, p2Score: 0, bonusPoints: 0, combinedScore: 0 };

    container.innerHTML = `
      <div class="fm-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <div style="font-weight:900;color:var(--gold);font-size:0.95rem;">PRIVATE HOST MANUAL SCORING SUMMARY</div>
            <div style="font-size:0.76rem;color:var(--ivory-muted);">Evaluate using your separate Private Fast Money PDF Answer Key or Admin Dashboard. Enter points manually for each response.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${canAdmin ? '<button id="btnFmScoringPdf" class="btn-mini-gold">📄 Download Fast Money Answer Key PDF</button>' : ''}
            <button id="btnFmScoringReset" class="btn-mini-navy">↺ Restart Fast Money</button>
          </div>
        </div>

        <div class="fm-manual-table">
          ${rows
            .map(
              (r) => `
            <div class="fm-manual-row">
              <div class="studio-num-tag">Q${r.questionNumber}</div>
              <div>
                <div style="font-weight:800;font-size:0.88rem;">${esc(r.questionText)}</div>
                <div style="font-size:0.72rem;color:var(--gold);margin-top:2px;">${esc(r.category)}</div>
              </div>

              <div class="fm-resp-card">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.72rem;color:var(--gold);font-weight:800;">
                  <span>${esc(cfg.player1Name)}</span>
                  <button type="button" class="link-btn" data-edit-resp="1:${r.canonicalIndex}" style="font-size:0.68rem;">Edit Text</button>
                </div>
                <div style="font-weight:800;font-size:0.9rem;">${r.p1Skipped ? '<em style="opacity:0.65;">(Skipped)</em>' : esc(r.p1Answer || '(No Answer)')}</div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <label style="font-size:0.72rem;font-weight:700;white-space:nowrap;">Points:</label>
                  <input type="number" class="fm-pts-input" data-pts="1:${r.canonicalIndex}" min="0" max="100" value="${r.p1Points}" style="padding:5px 8px;" />
                </div>
              </div>

              <div class="fm-resp-card">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.72rem;color:var(--gold);font-weight:800;">
                  <span>${esc(cfg.player2Name)}</span>
                  <button type="button" class="link-btn" data-edit-resp="2:${r.canonicalIndex}" style="font-size:0.68rem;">Edit Text</button>
                </div>
                <div style="font-weight:800;font-size:0.9rem;">${r.p2Skipped ? '<em style="opacity:0.65;">(Skipped)</em>' : esc(r.p2Answer || '(No Answer)')}</div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <label style="font-size:0.72rem;font-weight:700;white-space:nowrap;">Points:</label>
                  <input type="number" class="fm-pts-input" data-pts="2:${r.canonicalIndex}" min="0" max="100" value="${r.p2Points}" style="padding:5px 8px;" />
                </div>
              </div>
            </div>`
            )
            .join('')}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1.2fr;gap:12px;margin-top:14px;align-items:center;">
          <div class="fm-score-tile">
            <div class="fm-score-tile-lbl">${esc(cfg.player1Name)}</div>
            <div class="fm-score-tile-num">${totals.p1Score}</div>
          </div>
          <div class="fm-score-tile">
            <div class="fm-score-tile-lbl">${esc(cfg.player2Name)}</div>
            <div class="fm-score-tile-num">${totals.p2Score}</div>
          </div>
          <div class="fm-score-tile combined">
            <div class="fm-score-tile-lbl">MANUAL BONUS</div>
            <input id="fmManualBonusInput" type="number" min="0" max="500" value="${fm.manualBonusPoints || 0}" style="margin-top:8px;text-align:center;font-size:1.25rem;font-weight:900;" />
          </div>
          <div class="fm-score-tile combined" style="border-color:var(--gold);background:linear-gradient(180deg,var(--emerald-bright),var(--emerald-deep));">
            <div class="fm-score-tile-lbl">COMBINED / TARGET ${cfg.targetScore}</div>
            <div class="fm-score-tile-num" style="color:var(--gold);">${totals.combinedScore}</div>
          </div>
        </div>

        <div style="display:flex;justify-content:center;gap:12px;margin-top:18px;flex-wrap:wrap;">
          <button id="btnFmPublish" class="btn-hero-gold" style="min-width:300px;">📢 PUBLISH FINAL FAST MONEY RESULT</button>
        </div>
      </div>`;

    const pdfBtn = container.querySelector('#btnFmScoringPdf');
    if (pdfBtn) {
      pdfBtn.onclick = () =>
        api.downloadAnswerKeyPdf('fast-money')
          .then((fn) => showToast(`Downloaded ${fn}`, 'success'))
          .catch(onActionError);
    }

    container.querySelector('#btnFmScoringReset').onclick = () => api.fmReset().catch(onActionError);

    container.querySelectorAll('.fm-pts-input').forEach((inp) => {
      inp.onchange = () => {
        const [pNum, cIdx] = inp.dataset.pts.split(':').map(Number);
        const pts = Math.max(0, Math.min(100, parseInt(inp.value, 10) || 0));
        api.fmManualScore({ playerNum: pNum, canonicalIndex: cIdx, points: pts }).catch(onActionError);
      };
    });

    container.querySelectorAll('[data-edit-resp]').forEach((btn) => {
      btn.onclick = () => {
        const [pNum, cIdx] = btn.dataset.editResp.split(':').map(Number);
        const row = rows.find((x) => x.canonicalIndex === cIdx);
        const curText = pNum === 1 ? row?.p1Answer : row?.p2Answer;
        const nextText = window.prompt(`Correct Player ${pNum}'s typed response for Q${cIdx + 1}:`, curText || '');
        if (nextText !== null) {
          api.fmManualScore({ playerNum: pNum, canonicalIndex: cIdx, answerText: nextText }).catch(onActionError);
        }
      };
    });

    container.querySelector('#fmManualBonusInput').onchange = (e) => {
      const bonus = Math.max(0, Math.min(500, parseInt(e.target.value, 10) || 0));
      api.fmManualBonus(bonus).catch(onActionError);
    };

    container.querySelector('#btnFmPublish').onclick = () => api.fmPublishResult().catch(onActionError);
    return;
  }

  // =========================================================================
  // 5. FINAL PUBLISHED FAST MONEY RESULT SCREEN
  // =========================================================================
  if (fm.phase === 'final') {
    const res = fm.result || { won: false, p1Score: 0, p2Score: 0, bonusPoints: 0, combinedScore: 0, targetScore: cfg.targetScore };
    if (res.won) stage3d.triggerCelebration(10);

    container.innerHTML = `
      <div class="fm-card">
        <div class="fm-final-showcase">
          <div class="fm-score-tile">
            <div class="fm-score-tile-lbl">PLAYER 1 • ${esc(cfg.player1Name)}</div>
            <div class="fm-score-tile-num">${res.p1Score}</div>
          </div>
          <div class="fm-score-tile combined">
            <div class="fm-score-tile-lbl">COMBINED SCORE</div>
            <div class="fm-score-tile-num" style="color:var(--gold);">${res.combinedScore}</div>
            <div style="font-size:0.8rem;font-weight:800;margin-top:4px;color:var(--ivory-muted);">
              TARGET: ${res.targetScore}${res.bonusPoints > 0 ? ` • (+${res.bonusPoints} Bonus)` : ''}
            </div>
          </div>
          <div class="fm-score-tile">
            <div class="fm-score-tile-lbl">PLAYER 2 • ${esc(cfg.player2Name)}</div>
            <div class="fm-score-tile-num">${res.p2Score}</div>
          </div>
        </div>

        <div class="fm-final-banner ${res.won ? 'won' : 'lost'}">
          <div class="fm-final-title">${res.won ? '✓ CHRISTMAS FAST MONEY WON!' : '🎄 FAST MONEY NOT WON'}</div>
        </div>

        ${
          canHost
            ? `<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:18px;">
                 <button id="btnFmFinalReturn" class="btn-pill-navy">◀ RETURN TO MAIN GAME</button>
                 <button id="btnFmFinalRetry" class="btn-hero-gold">↺ PLAY FAST MONEY AGAIN</button>
               </div>`
            : ''
        }
      </div>`;

    if (canHost) {
      container.querySelector('#btnFmFinalReturn').onclick = () => api.setView('game').catch(onActionError);
      container.querySelector('#btnFmFinalRetry').onclick = () => api.fmReset().catch(onActionError);
    }
  }
}
