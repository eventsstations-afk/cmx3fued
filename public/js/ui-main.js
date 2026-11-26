/**
 * CHRISTMAS FEUD — MAIN GAME, MODALS, MULTIPLAYER, HELP & WINNER UI MODULE
 */

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function showToast(message, type = 'info', duration = 3400) {
  const stack = document.getElementById('toastStack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, duration);
}

export function openModal({ title, bodyHtml, footerHtml = '', onReady = null }) {
  const backdrop = document.getElementById('modalBackdrop');
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalFooter').innerHTML = footerHtml;
  backdrop.classList.remove('hidden');
  if (onReady) onReady(document.getElementById('modalDialog'));
}

export function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
}

let strikeTimer = null;
export function showStrikeOverlay(count, isMax, teamName) {
  const overlay = document.getElementById('strikeOverlay');
  const content = document.getElementById('strikeOverlayContent');
  if (!overlay || !content) return;
  const n = Math.max(1, Math.min(5, Number(count) || 1));
  let xs = '';
  for (let i = 0; i < n; i++) xs += '<div class="strike-big-x">✕</div>';
  const sub = isMax
    ? `<div class="strike-sub-banner">THREE STRIKES ON ${esc(teamName)}! OTHER TEAM CAN STEAL!</div>`
    : `<div class="strike-sub-banner">STRIKE ${n} — ${esc(teamName)}</div>`;
  content.innerHTML = `<div class="strike-big-xs">${xs}</div>${sub}`;
  overlay.classList.remove('hidden');
  if (strikeTimer) clearTimeout(strikeTimer);
  strikeTimer = setTimeout(() => overlay.classList.add('hidden'), isMax ? 2400 : 1450);
}

let renderedRoundKey = null;
let prevScores = { teamA: null, teamB: null };

export function renderMainGame(state, { api, onActionError }) {
  const canHost = Boolean(state.canHost || state.role === 'admin' || state.role === 'host');
  const round = state.currentRound;
  const maxS = state.settings?.maxStrikes || 3;

  // Buzz alert
  const buzzEl = document.getElementById('buzzBanner');
  if (state.lastBuzz) {
    const tLabel = state.lastBuzz.team === 'teamA'
      ? state.teams.teamA.name
      : state.lastBuzz.team === 'teamB'
        ? state.teams.teamB.name
        : 'PLAYER';
    document.getElementById('buzzBannerText').textContent =
      `🔔 BUZZ IN! ${state.lastBuzz.name} (${tLabel}) buzzed in!`;
    buzzEl.classList.remove('hidden');
  } else {
    buzzEl.classList.add('hidden');
  }

  // Team panels
  document.getElementById('teamANameDisplay').textContent = state.teams.teamA.name;
  document.getElementById('teamAPlayerDisplay').textContent = state.teams.teamA.playerName || '';
  document.getElementById('teamBNameDisplay').textContent = state.teams.teamB.name;
  document.getElementById('teamBPlayerDisplay').textContent = state.teams.teamB.playerName || '';

  const scoreAEl = document.getElementById('teamAScoreDisplay');
  const scoreBEl = document.getElementById('teamBScoreDisplay');
  scoreAEl.textContent = state.teams.teamA.score;
  scoreBEl.textContent = state.teams.teamB.score;

  if (prevScores.teamA !== null && prevScores.teamA !== state.teams.teamA.score) {
    scoreAEl.classList.remove('bump');
    void scoreAEl.offsetWidth;
    scoreAEl.classList.add('bump');
    setTimeout(() => scoreAEl.classList.remove('bump'), 450);
  }
  if (prevScores.teamB !== null && prevScores.teamB !== state.teams.teamB.score) {
    scoreBEl.classList.remove('bump');
    void scoreBEl.offsetWidth;
    scoreBEl.classList.add('bump');
    setTimeout(() => scoreBEl.classList.remove('bump'), 450);
  }
  prevScores = { teamA: state.teams.teamA.score, teamB: state.teams.teamB.score };

  // Mobile strip
  document.getElementById('mobTeamAName').textContent = state.teams.teamA.name;
  document.getElementById('mobTeamAScore').textContent = state.teams.teamA.score;
  document.getElementById('mobTeamBName').textContent = state.teams.teamB.name;
  document.getElementById('mobTeamBScore').textContent = state.teams.teamB.score;
  document.getElementById('mobRoundPoints').textContent = state.roundPoints;

  ['teamA', 'teamB'].forEach((tKey) => {
    const count = state.teams[tKey].strikes || 0;
    const container = document.getElementById(`${tKey}Strikes`);
    const mobContainer = document.getElementById(`mob${tKey === 'teamA' ? 'TeamA' : 'TeamB'}Strikes`);
    let html = '';
    let mobHtml = '';
    for (let i = 0; i < maxS; i++) {
      const act = i < count ? 'active' : '';
      html += `<div class="strike-circle ${act}" title="${canHost ? 'Click to add/reset strikes' : ''}">✕</div>`;
      mobHtml += `<span class="mob-dot ${act}">✕</span>`;
    }
    container.innerHTML = html;
    mobContainer.innerHTML = mobHtml;

    if (canHost) {
      container.style.cursor = 'pointer';
      container.onclick = () => {
        if (count > 0) api.resetStrikes(tKey).catch(onActionError);
        else api.addStrike(tKey).catch(onActionError);
      };
    } else {
      container.onclick = null;
    }
  });

  // Rosters
  const rosterA = state.participants.filter((p) => p.team === 'teamA');
  const rosterB = state.participants.filter((p) => p.team === 'teamB');
  document.getElementById('teamARoster').innerHTML = rosterA
    .map((p) => `<span class="roster-chip">${p.connected ? '🟢' : '⚪'} ${esc(p.name)}</span>`)
    .join('');
  document.getElementById('teamBRoster').innerHTML = rosterB
    .map((p) => `<span class="roster-chip">${p.connected ? '🟢' : '⚪'} ${esc(p.name)}</span>`)
    .join('');

  // Question Header & Edition Crest
  if (round) {
    document.getElementById('questionCategory').textContent = `★ ${(round.category || 'CHRISTMAS TRADITIONS').toUpperCase()} ★`;
    document.getElementById('mainQuestionText').textContent = round.question;
  }
  const edLabel = `★ ${(state.editionMeta?.shortName || 'Classic Edition').toUpperCase()} ★`;
  const edTop = document.getElementById('editionTopPill');
  const crownEd = document.getElementById('crownEditionRibbon');
  if (edTop) edTop.textContent = edLabel;
  if (crownEd) crownEd.textContent = edLabel;

  // 8 3D-Flippable Answer Cards (ONLY numbered hidden slots — ZERO answer key displayed!)
  const board = document.getElementById('answersBoard');
  const newRoundKey = `${state.edition}:${round?.id}:${state.currentRoundIndex}`;
  if (round && renderedRoundKey !== newRoundKey) {
    renderedRoundKey = newRoundKey;
    board.innerHTML = round.slots
      .map(
        (slot, idx) => `
      <div class="answer-slot ${slot.revealed ? 'revealed' : ''} ${canHost ? 'host-clickable' : ''}" data-slot-idx="${idx}">
        <div class="answer-card-3d">
          <div class="answer-face answer-front">
            <span class="slot-rank-badge">${slot.rank}</span>
            <span class="slot-qmark">?</span>
            <span style="width:40px"></span>
          </div>
          <div class="answer-face answer-back">
            <span class="slot-rank-badge">${slot.rank}</span>
            <span class="answer-text" data-slot-text>${slot.revealed ? esc(slot.text) : ''}</span>
            <span class="answer-points" data-slot-pts>${slot.revealed ? slot.points : ''}</span>
          </div>
        </div>
      </div>`
      )
      .join('');
  } else if (round) {
    round.slots.forEach((slot, idx) => {
      const card = board.querySelector(`[data-slot-idx="${idx}"]`);
      if (!card) return;
      card.classList.toggle('host-clickable', canHost);
      const txtEl = card.querySelector('[data-slot-text]');
      const ptsEl = card.querySelector('[data-slot-pts]');
      if (slot.revealed) {
        if (txtEl) txtEl.textContent = slot.text ?? '';
        if (ptsEl) ptsEl.textContent = slot.points ?? '';
        card.classList.add('revealed');
      } else {
        card.classList.remove('revealed');
        if (txtEl) txtEl.textContent = '';
        if (ptsEl) ptsEl.textContent = '';
      }
    });
  }

  board.querySelectorAll('.answer-slot').forEach((card) => {
    const idx = Number(card.dataset.slotIdx);
    card.onclick = () => {
      if (!canHost) return;
      if (!round?.slots[idx]?.revealed) api.revealSlot(idx).catch(onActionError);
    };
  });

  // Round Points Bank & Revealed Counter
  document.getElementById('roundPointsDisplay').textContent = state.roundPoints;
  const revCount = round ? round.slots.filter((s) => s.revealed).length : 0;
  document.getElementById('revealedCountText').textContent = `ANSWERS REVEALED: ${revCount} OF 8`;

  const statusTag = document.getElementById('bankStatusTag');
  if (state.roundPointsTransferred && state.transferredToTeam) {
    statusTag.textContent = `AWARDED TO ${state.teams[state.transferredToTeam]?.name || 'TEAM'}`;
    statusTag.classList.remove('hidden');
  } else {
    statusTag.classList.add('hidden');
  }

  const sendABtn = document.getElementById('btnSendTeamA');
  const sendBBtn = document.getElementById('btnSendTeamB');
  if (sendABtn && sendBBtn) {
    sendABtn.textContent = `➡ SEND TO ${state.teams.teamA.name}`;
    sendBBtn.textContent = `➡ SEND TO ${state.teams.teamB.name}`;
    const canTransfer = state.roundPoints > 0 && !state.roundPointsTransferred;
    sendABtn.disabled = !canTransfer;
    sendBBtn.disabled = !canTransfer;
  }

  document.getElementById('playerActionBar').classList.toggle('hidden', state.role !== 'player');
}

export function renderWinnerView(state) {
  const ws = state.winnerSummary;
  if (!ws) return;
  document.getElementById('winTeamAName').textContent = ws.teamAName;
  document.getElementById('winTeamAScore').textContent = ws.teamAScore;
  document.getElementById('winTeamBName').textContent = ws.teamBName;
  document.getElementById('winTeamBScore').textContent = ws.teamBScore;

  const head = document.getElementById('winnerHeadline');
  const banner = document.getElementById('winnerTeamBanner');
  const diff = document.getElementById('winnerDiffText');

  if (ws.winner === 'tie') {
    head.textContent = '🤝 HOLIDAY SHOWDOWN TIE! 🤝';
    banner.textContent = "IT'S A TIE!";
    diff.textContent = `BOTH TEAMS TIED AT ${ws.teamAScore} POINTS!`;
  } else {
    const winName = ws.winner === 'teamA' ? ws.teamAName : ws.teamBName;
    head.textContent = '🏆 CHRISTMAS FEUD CHAMPIONS 🏆';
    banner.textContent = winName;
    diff.textContent =
      ws.pointDifference > 0
        ? `VICTORY BY ${ws.pointDifference} POINTS!`
        : 'CROWNED BY THE GAME SHOW HOST!';
  }
}

export function openTransferConfirmModal(state, teamKey, { api, onActionError }) {
  const tName = state.teams[teamKey]?.name || teamKey;
  const pts = state.roundPoints;
  if (state.roundPointsTransferred) {
    showToast('Round points were already transferred! Undo last transaction or reset round first.', 'error');
    return;
  }
  if (pts <= 0) {
    showToast('Reveal at least one answer before transferring round points.', 'error');
    return;
  }
  openModal({
    title: 'Confirm Round Points Transfer',
    bodyHtml: `
      <p style="font-size:1rem;line-height:1.5;">
        Award <strong style="color:var(--gold);font-size:1.25rem;">${pts} POINTS</strong> from Round ${state.currentRound?.roundNumber || 1} to
        <strong style="color:#69F0AE;">${esc(tName)}</strong>?
      </p>
      <p style="font-size:0.8rem;opacity:0.82;">Duplicate-transfer protection prevents awarding the same round bank twice. Undo anytime from Score History.</p>
    `,
    footerHtml: `
      <button class="btn-mini-navy" id="mCancel">Cancel</button>
      <button class="btn-emerald-solid" id="mConfirmTransfer">✓ Confirm Transfer (+${pts})</button>
    `,
    onReady: (dlg) => {
      dlg.querySelector('#mCancel').onclick = closeModal;
      dlg.querySelector('#mConfirmTransfer').onclick = async () => {
        try {
          await api.transferPoints(teamKey);
          closeModal();
          showToast(`Transferred ${pts} points to ${tName}!`, 'success');
        } catch (err) { onActionError(err); }
      };
    }
  });
}

export function openCustomPointsModal(state, defaultTeam = 'teamA', { api, onActionError }) {
  openModal({
    title: 'Custom Points Control',
    bodyHtml: `
      <div class="fm-field">
        <label>Custom Point Amount</label>
        <input id="cpAmount" type="number" min="1" max="100000" value="25" />
      </div>
      <div class="fm-field">
        <label>Reason / Note (Optional)</label>
        <input id="cpNote" type="text" placeholder="e.g. Holiday Bonus, Correction, Tiebreaker" maxlength="80" />
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px;">
        <button class="btn-emerald-solid" data-cp="teamA:add">+ Add to ${esc(state.teams.teamA.name)}</button>
        <button class="btn-emerald-solid" data-cp="teamB:add">+ Add to ${esc(state.teams.teamB.name)}</button>
        <button class="btn-mini-burgundy" style="padding:10px;" data-cp="teamA:subtract">− Subtract from ${esc(state.teams.teamA.name)}</button>
        <button class="btn-mini-burgundy" style="padding:10px;" data-cp="teamB:subtract">− Subtract from ${esc(state.teams.teamB.name)}</button>
      </div>
    `,
    footerHtml: `<button class="btn-mini-navy" id="mCloseCP">Close</button>`,
    onReady: (dlg) => {
      dlg.querySelector('#mCloseCP').onclick = closeModal;
      const amtEl = dlg.querySelector('#cpAmount');
      const noteEl = dlg.querySelector('#cpNote');
      amtEl.focus();
      amtEl.select();
      dlg.querySelectorAll('[data-cp]').forEach((btn) => {
        btn.onclick = async () => {
          const [team, op] = btn.dataset.cp.split(':');
          const amount = parseInt(amtEl.value, 10);
          if (!Number.isInteger(amount) || amount <= 0) {
            showToast('Enter a positive whole number.', 'error');
            return;
          }
          try {
            await api.adjustScore(team, op, amount, noteEl.value.trim());
            closeModal();
            showToast(`${op === 'add' ? 'Added' : 'Subtracted'} ${amount} pts (${state.teams[team].name})`, 'success');
          } catch (err) { onActionError(err); }
        };
      });
    }
  });
}

export function openEditTeamModal(state, teamKey, { api, onActionError }) {
  const team = state.teams[teamKey];
  openModal({
    title: `Edit ${teamKey === 'teamA' ? 'Team A' : 'Team B'}`,
    bodyHtml: `
      <div class="fm-field">
        <label>Team Name</label>
        <input id="etName" type="text" value="${esc(team.name)}" maxlength="36" />
      </div>
      <div class="fm-field">
        <label>Captain / Player Name</label>
        <input id="etPlayer" type="text" value="${esc(team.playerName || '')}" maxlength="36" />
      </div>
    `,
    footerHtml: `
      <button class="btn-mini-navy" id="mCancelET">Cancel</button>
      <button class="btn-gold" id="mSaveET">Save Team Info</button>
    `,
    onReady: (dlg) => {
      dlg.querySelector('#mCancelET').onclick = closeModal;
      dlg.querySelector('#mSaveET').onclick = async () => {
        const name = dlg.querySelector('#etName').value.trim();
        const playerName = dlg.querySelector('#etPlayer').value.trim();
        if (!name) { showToast('Team name cannot be empty.', 'error'); return; }
        try {
          await api.updateTeams({ [teamKey]: { name, playerName } });
          closeModal();
          showToast('Team updated across all screens!', 'success');
        } catch (err) { onActionError(err); }
      };
    }
  });
}

export function openScoreHistoryModal(state, { api, onActionError }) {
  const txs = (state?.transactions || []).slice().reverse();
  const canHost = Boolean(state?.canHost || state?.role === 'admin' || state?.role === 'host');
  const rows = txs.length
    ? txs
        .map(
          (tx) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:10px;background:rgba(0,0,0,0.28);border:1px solid var(--gold-soft);${tx.undone ? 'opacity:0.45;text-decoration:line-through;' : ''}">
          <div>
            <strong style="color:var(--gold);">${esc(tx.teamName)}</strong>
            <span style="font-size:0.78rem;opacity:0.85;"> — ${esc(tx.note)} (R${tx.roundNumber || 1})</span>
            ${tx.undone ? '<span style="color:#FF8A95;font-size:0.7rem;"> [UNDONE]</span>' : ''}
          </div>
          <strong style="color:${tx.delta >= 0 ? '#5CF2B1' : '#FF7682'};">${tx.delta >= 0 ? '+' : ''}${tx.delta}</strong>
        </div>`
        )
        .join('')
    : '<p style="opacity:0.78;text-align:center;">No score transactions recorded yet.</p>';

  openModal({
    title: 'Score & Transfer Transaction History',
    bodyHtml: `
      <div style="display:flex;justify-content:space-around;padding:10px;border-radius:12px;background:rgba(7,75,52,0.45);border:1px solid var(--gold);">
        <div><strong>${esc(state?.teams?.teamA?.name || 'TEAM A')}:</strong> ${state?.teams?.teamA?.score ?? 0} pts</div>
        <div><strong>${esc(state?.teams?.teamB?.name || 'TEAM B')}:</strong> ${state?.teams?.teamB?.score ?? 0} pts</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;max-height:320px;overflow-y:auto;">${rows}</div>
    `,
    footerHtml: `
      ${canHost ? '<button class="btn-mini-burgundy" id="mUndoTx">↶ Undo Last Transaction</button>' : ''}
      <button class="btn-gold" id="mCloseHist">Close</button>
    `,
    onReady: (dlg) => {
      dlg.querySelector('#mCloseHist').onclick = closeModal;
      const undoBtn = dlg.querySelector('#mUndoTx');
      if (undoBtn) {
        undoBtn.onclick = async () => {
          try {
            await api.undoLast();
            closeModal();
            showToast('Last score transaction undone!', 'success');
          } catch (err) { onActionError(err); }
        };
      }
    }
  });
}

export function openOnlineRoomModal(state, { api, onActionError }) {
  if (!state || !state.roomId) {
    showToast('Click PLAY GAME first to create your live online room.', 'info');
    return;
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  const playerLink = `${base}?room=${encodeURIComponent(state.roomId)}&role=player`;
  const audienceLink = `${base}?room=${encodeURIComponent(state.roomId)}&role=audience`;
  const canHost = Boolean(state.canHost);
  const canAdmin = Boolean(state.canAdmin);

  const participantsHtml = state.participants.length
    ? state.participants
        .map(
          (p) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;background:rgba(0,0,0,0.28);border:1px solid var(--gold-soft);">
        <div>
          ${p.connected ? '🟢' : '⚪'} <strong>${esc(p.name)}</strong>
          <span style="font-size:0.74rem;color:var(--gold);margin-left:6px;">${esc(p.team.toUpperCase())}</span>
        </div>
        ${canHost ? `<button class="btn-mini-burgundy" data-kick="${esc(p.id)}">Kick</button>` : ''}
      </div>`
        )
        .join('')
    : '<p style="font-size:0.8rem;opacity:0.75;">No players connected yet — share the Player Join Link below!</p>';

  openModal({
    title: `Live Online Multiplayer Room: ${state.roomId}`,
    bodyHtml: `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding:10px 14px;border-radius:12px;background:rgba(7,75,52,0.55);border:1.5px solid var(--gold);">
        <div>
          <div style="font-size:0.7rem;color:var(--gold);font-weight:800;">ROOM CODE</div>
          <div style="font-size:1.45rem;font-weight:900;letter-spacing:0.08em;">${esc(state.roomId)}</div>
        </div>
        ${
          canAdmin
            ? `<div style="text-align:right;font-size:0.78rem;">
                 <div><span style="color:var(--gold);font-weight:800;">ADMIN PIN:</span> <strong>${esc(api.session?.adminPin || '••••••')}</strong></div>
                 <div><span style="color:#AED4FF;font-weight:800;">CO-HOST PIN:</span> <strong>${esc(api.session?.hostPin || '••••••')}</strong></div>
               </div>`
            : ''
        }
      </div>

      <div class="fm-field">
        <label>Shareable Player Join Link (Team A / Team B — Zero Answer Keys Exposed)</label>
        <div class="copy-link-row">
          <input id="linkPlayer" type="text" readonly value="${esc(playerLink)}" />
          <button class="btn-gold" data-copy-target="linkPlayer">Copy</button>
        </div>
      </div>

      <div class="fm-field">
        <label>Audience / Big-Screen TV Display Link (Public Board Only)</label>
        <div class="copy-link-row">
          <input id="linkAudience" type="text" readonly value="${esc(audienceLink)}" />
          <button class="btn-mini-emerald" data-copy-target="linkAudience">Copy</button>
        </div>
      </div>

      ${
        canHost
          ? `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:10px;background:rgba(92,12,24,0.65);border:1px solid var(--gold-soft);">
               <span><strong>Room Lock:</strong> ${state.locked ? '🔒 Locked' : '🔓 Open for Players'}</span>
               <button id="btnToggleLock" class="btn-mini-gold">${state.locked ? 'Unlock Room' : 'Lock Room'}</button>
             </div>`
          : ''
      }

      <div>
        <div style="font-size:0.74rem;font-weight:800;color:var(--gold);margin-bottom:6px;">CONNECTED PARTICIPANTS (${state.participants.length})</div>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:160px;overflow-y:auto;">${participantsHtml}</div>
      </div>
    `,
    footerHtml: `
      <button class="btn-mini-burgundy" id="btnLeaveRoom">Leave Room</button>
      <button class="btn-gold" id="mCloseOnline">Done</button>
    `,
    onReady: (dlg) => {
      dlg.querySelector('#mCloseOnline').onclick = closeModal;
      dlg.querySelectorAll('[data-copy-target]').forEach((btn) => {
        btn.onclick = async () => {
          const inp = dlg.querySelector(`#${btn.dataset.copyTarget}`);
          try { await navigator.clipboard.writeText(inp.value); } catch (_) { inp.select(); document.execCommand('copy'); }
          showToast('Shareable link copied!', 'success');
        };
      });
      const lockBtn = dlg.querySelector('#btnToggleLock');
      if (lockBtn) {
        lockBtn.onclick = async () => {
          try { await api.setRoomLock(!state.locked); closeModal(); showToast('Room lock updated!', 'success'); }
          catch (err) { onActionError(err); }
        };
      }
      dlg.querySelectorAll('[data-kick]').forEach((btn) => {
        btn.onclick = async () => {
          try { await api.kickParticipant(btn.dataset.kick); closeModal(); showToast('Participant removed.', 'info'); }
          catch (err) { onActionError(err); }
        };
      });
      dlg.querySelector('#btnLeaveRoom').onclick = () => {
        api.clearSession();
        window.location.href = window.location.pathname;
      };
    }
  });
}

export function openSettingsModal(state, { stage3d, audio, api, onActionError }) {
  const canHost = Boolean(state?.canHost);
  const curQuality = stage3d.quality || 'ultra';
  openModal({
    title: 'Show Settings, Audio & 3D Performance',
    bodyHtml: `
      <div class="fm-field">
        <label>3D Visual Quality &amp; Resolution Mode</label>
        <select id="setQuality">
          <option value="ultra" ${curQuality === 'ultra' ? 'selected' : ''}>Ultra 3D PBR (4K/8K Sharp, Shadows &amp; High Particles)</option>
          <option value="balanced" ${curQuality === 'balanced' ? 'selected' : ''}>Balanced 3D (Optimized for Laptops, Tablets &amp; Mobile)</option>
          <option value="lite" ${curQuality === 'lite' ? 'selected' : ''}>Lite Fallback Mode (2D Animated Canvas for Legacy Devices)</option>
        </select>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button id="setToggleMusic" class="btn-mini-emerald" style="padding:10px;">🎵 Music: ${audio.musicMuted ? 'MUTED' : 'ON'}</button>
        <button id="setToggleSfx" class="btn-mini-burgundy" style="padding:10px;">🔊 Sound FX: ${audio.sfxMuted ? 'MUTED' : 'ON'}</button>
      </div>
      ${
        canHost && state
          ? `<div class="fm-field" style="margin-top:8px;">
               <label>Switch Game Edition (Preserves all saved edition banks)</label>
               <select id="setEdition">
                 <option value="classic" ${state.edition === 'classic' ? 'selected' : ''}>70 ROUNDS – CLASSIC EDITION</option>
                 <option value="deluxe" ${state.edition === 'deluxe' ? 'selected' : ''}>100 ROUNDS – DELUXE EDITION</option>
                 <option value="ultimate" ${state.edition === 'ultimate' ? 'selected' : ''}>150 ROUNDS – ULTIMATE EDITION</option>
               </select>
             </div>`
          : ''
      }
    `,
    footerHtml: `<button class="btn-gold" id="mCloseSet">Save &amp; Close</button>`,
    onReady: (dlg) => {
      dlg.querySelector('#setQuality').onchange = (e) => {
        stage3d.setQuality(e.target.value);
        document.body.classList.toggle('fallback-2d', e.target.value === 'lite');
        showToast(`Visual mode set to ${e.target.value.toUpperCase()}`, 'success');
      };
      dlg.querySelector('#setToggleMusic').onclick = (e) => {
        const on = audio.toggleMusic();
        e.target.textContent = `🎵 Music: ${on ? 'ON' : 'MUTED'}`;
      };
      dlg.querySelector('#setToggleSfx').onclick = (e) => {
        const on = audio.toggleSfx();
        e.target.textContent = `🔊 Sound FX: ${on ? 'ON' : 'MUTED'}`;
      };
      const edSel = dlg.querySelector('#setEdition');
      if (edSel) {
        edSel.onchange = async () => {
          try { await api.setEdition(edSel.value); showToast(`Switched to ${edSel.value.toUpperCase()} Edition!`, 'success'); }
          catch (err) { onActionError(err); }
        };
      }
      dlg.querySelector('#mCloseSet').onclick = closeModal;
    }
  });
}

export function openHelpModal() {
  openModal({
    title: 'CHRISTMAS FEUD — Host & Player Guide',
    bodyHtml: `
      <div style="font-size:0.86rem;line-height:1.55;display:flex;flex-direction:column;gap:10px;">
        <p><strong style="color:var(--gold);">1. Main Two-Team Christmas FEUD:</strong> Play across 15 all-Christmas categories (70 Classic / 100 Deluxe / 150 Ultimate rounds). The Host reveals answers individually or all at once, can hide answers, issues up to 3 strikes per team, and awards Round Points to Team A or Team B with duplicate-transfer protection and Undo.</p>
        <p><strong style="color:var(--gold);">2. Private Fast Money Finale (Zero Live Answer Reveals):</strong> Player 1 and Player 2 answer timed questions privately. No answer keys, accepted answers, or automatic matching ever appear in live Fast Money! After both players finish, the Host scores each response manually using the private Administrator PDF Answer Key or protected Studio dashboard, enters optional manual bonus points, and publishes the final result.</p>
        <p><strong style="color:var(--gold);">3. Printable Administrator Answer-Key PDFs:</strong> Open <strong>Game Studio → PDF Keys &amp; Import/Export</strong> to download separate private PDFs for 70-Round, 100-Round, 150-Round, and Fast Money banks using your latest saved edits.</p>
        <p style="font-size:0.78rem;opacity:0.8;"><em>Note: All sample survey point values are illustrative game-show entertainment data (summing to 100 per standard round), not verified statistical survey research.</em></p>
      </div>
    `,
    footerHtml: `<button class="btn-gold" id="mCloseHelp">Got It!</button>`,
    onReady: (dlg) => { dlg.querySelector('#mCloseHelp').onclick = closeModal; }
  });
}
