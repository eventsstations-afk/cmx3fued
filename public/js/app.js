/**
 * CHRISTMAS FEUD — APPLICATION CONTROLLER, 4-ROLE ROUTING & LIVE SYNC
 */

import { ChristmasStage3D } from './scene3d.js';
import { audio } from './audio.js';
import { api } from './api.js';
import {
  esc,
  showToast,
  openModal,
  closeModal,
  showStrikeOverlay,
  renderMainGame,
  renderWinnerView,
  openTransferConfirmModal,
  openCustomPointsModal,
  openEditTeamModal,
  openScoreHistoryModal,
  openOnlineRoomModal,
  openSettingsModal,
  openHelpModal
} from './ui-main.js';
import { renderFastMoneyView } from './ui-fastmoney.js';
import { loadAndRenderStudio, setStudioTab } from './ui-studio.js';

const stage3d = new ChristmasStage3D(document.getElementById('stage3d'));
if (stage3d.usingFallback) document.body.classList.add('fallback-2d');

let appState = null;
let selectedHomeEdition = 'classic';
let lastSeenEvents = {
  revealAt: 0, strikeAt: 0, buzzAt: 0, txCount: 0, celebrationNonce: 0, fmCelebrationNonce: 0
};

function onActionError(err) { showToast(err?.message || 'Action failed.', 'error'); }

function syncAudioIcons() {
  [document.getElementById('btnToggleMusic'), document.getElementById('homeBtnMusic')].forEach((b) => {
    if (!b) return;
    b.classList.toggle('muted', audio.musicMuted);
    b.textContent = audio.musicMuted ? '🔇' : '🎵';
  });
  [document.getElementById('btnToggleSfx'), document.getElementById('homeBtnSfx')].forEach((b) => {
    if (!b) return;
    b.classList.toggle('muted', audio.sfxMuted);
    b.textContent = audio.sfxMuted ? '🔇' : '🔊';
  });
}

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => { });
  else document.exitFullscreen?.().catch(() => { });
}

function showView(viewName) {
  const map = { home: 'viewHome', game: 'viewGame', fastmoney: 'viewFastMoney', winner: 'viewWinner', studio: 'viewStudio' };
  const target = map[viewName] ? viewName : 'home';
  document.querySelectorAll('.view').forEach((el) => el.classList.remove('active'));
  document.getElementById(map[target])?.classList.add('active');
  document.getElementById('topBar').classList.toggle('hidden', target === 'home');

  document.querySelectorAll('.nav-pill[data-nav]').forEach((b) => {
    b.classList.toggle('active', b.dataset.nav === target);
  });

  document.body.classList.remove('mode-home', 'mode-game', 'mode-fastmoney', 'mode-winner', 'mode-studio');
  document.body.classList.add(`mode-${target}`);
  stage3d.setMode(target);
}

function applyIncomingState(state, isInitial = false) {
  if (!state) return;
  const prevView = appState?.view;
  appState = state;

  document.body.classList.remove('role-admin', 'role-host', 'role-player', 'role-audience');
  document.body.classList.add(`role-${state.role}`);

  document.getElementById('roundBadge').textContent =
    `ROUND ${state.currentRound?.roundNumber || 1} OF ${state.totalRounds || 70}`;
  const roleEl = document.getElementById('rolePill');
  roleEl.textContent =
    state.role === 'admin'
      ? 'ADMIN'
      : state.role === 'host'
        ? 'HOST'
        : state.role === 'player'
          ? `${state.self?.name || 'PLAYER'} (${state.self?.team === 'teamA' ? state.teams.teamA.name : state.teams.teamB.name})`
          : 'AUDIENCE TV';
  roleEl.className = `role-pill role-${state.role}`;
  document.getElementById('roomCodeChip').textContent = state.roomId || 'ONLINE';

  selectedHomeEdition = state.edition || 'classic';
  document.querySelectorAll('.home-primary-panel .edition-chip').forEach((c) => {
    c.classList.toggle('active', c.dataset.edition === selectedHomeEdition);
  });

  if (!isInitial) {
    if (state.revealEvent?.at && state.revealEvent.at > lastSeenEvents.revealAt) {
      lastSeenEvents.revealAt = state.revealEvent.at;
      audio.playReveal();
      stage3d.triggerRevealBurst();
    }
    if (state.strikeEvent?.at && state.strikeEvent.at > lastSeenEvents.strikeAt) {
      lastSeenEvents.strikeAt = state.strikeEvent.at;
      audio.playStrike(state.strikeEvent.isMax);
      stage3d.triggerStrikeFlash(state.strikeEvent.isMax);
      showStrikeOverlay(state.strikeEvent.count, state.strikeEvent.isMax, state.strikeEvent.teamName);
    }
    if (state.lastBuzz?.at && state.lastBuzz.at > lastSeenEvents.buzzAt) {
      lastSeenEvents.buzzAt = state.lastBuzz.at;
      audio.playBuzz(state.lastBuzz.team);
    }
    if ((state.transactions?.length || 0) > lastSeenEvents.txCount) {
      lastSeenEvents.txCount = state.transactions.length;
      audio.playScoreTransfer();
    }
    if ((state.winnerSummary?.celebrationNonce || 0) > lastSeenEvents.celebrationNonce) {
      lastSeenEvents.celebrationNonce = state.winnerSummary.celebrationNonce;
      audio.playWinnerFanfare();
      stage3d.triggerCelebration(12);
    }
    if ((state.fastMoney?.celebrationNonce || 0) > lastSeenEvents.fmCelebrationNonce) {
      lastSeenEvents.fmCelebrationNonce = state.fastMoney.celebrationNonce;
      if (state.fastMoney?.result?.won) {
        audio.playWinnerFanfare();
        stage3d.triggerCelebration(10);
      } else {
        audio.playIncorrect();
      }
    }
  } else {
    lastSeenEvents.revealAt = state.revealEvent?.at || 0;
    lastSeenEvents.strikeAt = state.strikeEvent?.at || 0;
    lastSeenEvents.buzzAt = state.lastBuzz?.at || 0;
    lastSeenEvents.txCount = state.transactions?.length || 0;
    lastSeenEvents.celebrationNonce = state.winnerSummary?.celebrationNonce || 0;
    lastSeenEvents.fmCelebrationNonce = state.fastMoney?.celebrationNonce || 0;
  }

  // Only Administrator sees Studio view
  const effectiveView = state.role !== 'admin' && state.view === 'studio' ? 'game' : state.view;
  showView(effectiveView);

  if (effectiveView === 'game') renderMainGame(state, { api, onActionError });
  else if (effectiveView === 'fastmoney') renderFastMoneyView(state, { api, audio, stage3d, onActionError });
  else if (effectiveView === 'winner') renderWinnerView(state);
  else if (effectiveView === 'studio' && state.role === 'admin' && prevView !== 'studio') {
    loadAndRenderStudio({ api, stage3d, onActionError });
  }
}

function connectLiveStream() {
  api.connectStream({
    onState: (snap) => applyIncomingState(snap, false),
    onConnection: (status) => {
      document.querySelector('.live-dot')?.classList.toggle('reconnecting', status !== 'connected');
    },
    onKicked: () => {
      showToast('You were removed from the room by the Host.', 'error', 5000);
      appState = null;
      showView('home');
    }
  });
}

async function ensureHostRoom(targetView = 'game') {
  try {
    if (appState && (appState.canHost || appState.canAdmin)) {
      if (targetView === 'studio' && !appState.canAdmin) {
        showToast('Administrator privileges are required to open Game Studio.', 'error');
        return;
      }
      if (appState.edition !== selectedHomeEdition) await api.setEdition(selectedHomeEdition);
      await api.setView(targetView);
      if (targetView === 'studio') loadAndRenderStudio({ api, stage3d, onActionError });
      return;
    }
    const created = await api.createRoom({ edition: selectedHomeEdition });
    applyIncomingState(created.snapshot, true);
    connectLiveStream();
    await api.setView(targetView);
    if (targetView === 'studio') loadAndRenderStudio({ api, stage3d, onActionError });
    showToast(`Live Room ${created.roomId} created! Share links under ONLINE.`, 'success', 4500);
  } catch (err) { onActionError(err); }
}

function openPinSignInModal() {
  openModal({
    title: 'Administrator / Co-Host PIN Sign-In',
    bodyHtml: `
      <div class="fm-field">
        <label>Room Code</label>
        <input id="hpRoom" type="text" placeholder="e.g. NOEL-4821" value="${esc(appState?.roomId || '')}" />
      </div>
      <div class="fm-field">
        <label>6-Digit Admin PIN or Co-Host PIN</label>
        <input id="hpPin" type="password" placeholder="Enter PIN" />
      </div>
    `,
    footerHtml: '<button class="btn-mini-navy" id="mHpCancel">Cancel</button><button class="btn-gold" id="mHpSubmit">Sign In</button>',
    onReady: (dlg) => {
      dlg.querySelector('#mHpCancel').onclick = closeModal;
      dlg.querySelector('#mHpSubmit').onclick = async () => {
        const rid = dlg.querySelector('#hpRoom').value.trim().toUpperCase();
        const pin = dlg.querySelector('#hpPin').value.trim();
        if (!rid || !pin) { showToast('Enter Room Code and PIN.', 'error'); return; }
        try {
          const res = await api.pinAuth(rid, pin);
          closeModal();
          applyIncomingState(res.snapshot, true);
          connectLiveStream();
          showToast(`Signed in as ${res.role.toUpperCase()} for ${rid}!`, 'success');
        } catch (err) { onActionError(err); }
      };
    }
  });
}

function bindUIEvents() {
  syncAudioIcons();

  ['btnToggleMusic', 'homeBtnMusic'].forEach((id) => {
    document.getElementById(id).onclick = () => { audio.toggleMusic(); syncAudioIcons(); };
  });
  ['btnToggleSfx', 'homeBtnSfx'].forEach((id) => {
    document.getElementById(id).onclick = () => { audio.toggleSfx(); syncAudioIcons(); };
  });
  ['btnFullscreen', 'homeBtnFullscreen'].forEach((id) => {
    document.getElementById(id).onclick = toggleFullscreen;
  });

  document.getElementById('btnModalClose').onclick = closeModal;
  document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };

  document.querySelectorAll('.home-primary-panel .edition-chip').forEach((chip) => {
    chip.onclick = async () => {
      selectedHomeEdition = chip.dataset.edition;
      document.querySelectorAll('.home-primary-panel .edition-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      if (appState?.canHost) api.setEdition(selectedHomeEdition).catch(onActionError);
    };
  });

  document.getElementById('btnPlayGame').onclick = () => ensureHostRoom('game');
  document.getElementById('btnHomeFastMoney').onclick = () => ensureHostRoom('fastmoney');
  document.getElementById('btnHomeStudio').onclick = () => ensureHostRoom('studio');
  document.getElementById('btnHomeOnline').onclick = async () => {
    if (!appState) await ensureHostRoom('game');
    if (appState) openOnlineRoomModal(appState, { api, onActionError });
  };
  document.getElementById('btnHomeSettings').onclick = () => openSettingsModal(appState, { stage3d, audio, api, onActionError });
  document.getElementById('btnHomeHistory').onclick = () => openScoreHistoryModal(appState, { api, onActionError });
  document.getElementById('btnHomeHelp').onclick = openHelpModal;
  document.getElementById('btnHelpTop').onclick = openHelpModal;
  document.getElementById('btnOpenHostPinModal').onclick = openPinSignInModal;

  document.getElementById('homeJoinForm').onsubmit = async (e) => {
    e.preventDefault();
    const roomId = document.getElementById('joinRoomCode').value.trim().toUpperCase();
    const name = document.getElementById('joinNickname').value.trim();
    const team = document.getElementById('joinTeamSelect').value;
    if (!roomId || !name) return;
    try {
      const res = await api.joinRoom(roomId, { name, team });
      applyIncomingState(res.snapshot, true);
      connectLiveStream();
      showToast(`Joined Room ${roomId} as ${name}!`, 'success');
    } catch (err) { onActionError(err); }
  };

  document.getElementById('btnLogoHome').onclick = () => {
    if (appState?.canHost) api.setView('home').catch(onActionError);
    else showView('home');
  };
  document.querySelectorAll('.nav-pill[data-nav]').forEach((btn) => {
    btn.onclick = () => {
      const target = btn.dataset.nav;
      if (appState?.canHost) {
        api.setView(target).catch(onActionError);
        if (target === 'studio' && appState.canAdmin) loadAndRenderStudio({ api, stage3d, onActionError });
      } else showView(target);
    };
  });
  document.getElementById('btnOnlineModal').onclick = () => openOnlineRoomModal(appState, { api, onActionError });
  document.getElementById('btnScoreHistoryTop').onclick = () => openScoreHistoryModal(appState, { api, onActionError });
  document.getElementById('btnSettingsTop').onclick = () => openSettingsModal(appState, { stage3d, audio, api, onActionError });

  document.querySelectorAll('[data-edit-team]').forEach((btn) => {
    btn.onclick = () => openEditTeamModal(appState, btn.dataset.editTeam, { api, onActionError });
  });
  document.querySelectorAll('[data-strike]').forEach((btn) => {
    btn.onclick = () => api.addStrike(btn.dataset.strike).catch(onActionError);
  });
  document.querySelectorAll('[data-quick-score]').forEach((btn) => {
    btn.onclick = () => {
      const step = appState?.settings?.quickPointsStep || 10;
      api.adjustScore(btn.dataset.quickScore, btn.dataset.op, step, 'Quick score adjustment').catch(onActionError);
    };
  });
  document.querySelectorAll('[data-open-custom]').forEach((btn) => {
    btn.onclick = () => openCustomPointsModal(appState, btn.dataset.openCustom, { api, onActionError });
  });

  document.getElementById('btnClearBuzz').onclick = () => api.clearBuzz().catch(onActionError);
  document.getElementById('btnPrevRound').onclick = () => api.roundAction({ action: 'prev' }).catch(onActionError);
  document.getElementById('btnNextRound').onclick = () => api.roundAction({ action: 'next' }).catch(onActionError);
  document.getElementById('btnRevealNext').onclick = () => {
    const slots = appState?.currentRound?.slots || [];
    const nextIdx = slots.findIndex((s) => !s.revealed);
    if (nextIdx === -1) { showToast('All 8 answers are already revealed!', 'info'); return; }
    api.revealSlot(nextIdx).catch(onActionError);
  };
  document.getElementById('btnRevealAll').onclick = () => api.revealAll().catch(onActionError);
  document.getElementById('btnHideAnswers').onclick = () =>
    api.hideAnswers().then(() => showToast('Answers hidden back to numbered slots.', 'info')).catch(onActionError);
  document.getElementById('btnSendTeamA').onclick = () => openTransferConfirmModal(appState, 'teamA', { api, onActionError });
  document.getElementById('btnSendTeamB').onclick = () => openTransferConfirmModal(appState, 'teamB', { api, onActionError });
  document.getElementById('btnUndoDock').onclick = () =>
    api.undoLast().then(() => showToast('Last transaction undone!', 'success')).catch(onActionError);
  document.getElementById('btnResetRound').onclick = () =>
    api.roundAction({ action: 'reset' }).then(() => showToast('Round reset!', 'info')).catch(onActionError);
  document.getElementById('btnGoWinner').onclick = () => api.setView('winner').catch(onActionError);
  document.getElementById('btnGoFastMoney').onclick = () => api.setView('fastmoney').catch(onActionError);

  document.getElementById('btnPlayerBuzz').onclick = async () => {
    try {
      const res = await api.buzz();
      showToast(res.accepted ? '🔔 You buzzed in!' : 'Someone buzzed just ahead of you!', res.accepted ? 'success' : 'info');
    } catch (err) { onActionError(err); }
  };

  document.querySelectorAll('[data-win-mode]').forEach((btn) => {
    btn.onclick = () => api.winnerAction({ mode: btn.dataset.winMode }).catch(onActionError);
  });
  document.getElementById('btnReplayCelebration').onclick = () => api.winnerAction({ action: 'replay' }).catch(onActionError);
  document.getElementById('btnWinReturnMain').onclick = () => api.setView('game').catch(onActionError);
  document.getElementById('btnWinLaunchFM').onclick = () => api.setView('fastmoney').catch(onActionError);
  document.getElementById('btnWinNewGame').onclick = () => {
    if (!window.confirm('Start a brand-new game? Scores & round progress reset while custom banks stay saved.')) return;
    api.winnerAction({ action: 'new-game' }).catch(onActionError);
  };

  document.getElementById('btnCloseStudio').onclick = () => api.setView('game').catch(onActionError);
  document.querySelectorAll('.studio-tab').forEach((tab) => {
    tab.onclick = () => setStudioTab(tab.dataset.studioTab, { api, stage3d, onActionError });
  });
}

async function bootstrap() {
  bindUIEvents();
  const params = new URLSearchParams(window.location.search);
  const urlRoom = params.get('room')?.trim().toUpperCase();
  const urlRole = params.get('role')?.trim().toLowerCase();

  if (urlRoom && urlRole === 'audience') {
    try {
      const res = await api.joinRoom(urlRoom, { name: 'Audience TV', team: 'audience' });
      applyIncomingState(res.snapshot, true);
      connectLiveStream();
      return;
    } catch (err) { showToast(err.message, 'error', 5000); }
  }

  if (urlRoom && urlRole === 'player') {
    if (api.session?.roomId === urlRoom && api.session?.participantId && api.session?.role === 'player') {
      try {
        const res = await api.joinRoom(urlRoom, { name: api.session.name, team: api.session.team });
        applyIncomingState(res.snapshot, true);
        connectLiveStream();
        showToast(`Reconnected to Room ${urlRoom}!`, 'success');
        return;
      } catch (_) { }
    }

    document.getElementById('joinRoomCode').value = urlRoom;
    openModal({
      title: `Join Live CHRISTMAS FEUD Room ${urlRoom}`,
      bodyHtml: `
        <div class="fm-field"><label>Your Nickname</label><input id="popJoinName" type="text" placeholder="Enter display name" maxlength="28" autofocus /></div>
        <div class="fm-field"><label>Choose Team</label><select id="popJoinTeam"><option value="teamA">Team A (Player)</option><option value="teamB">Team B (Player)</option><option value="audience">Audience / TV Display</option></select></div>
      `,
      footerHtml: '<button id="popJoinSubmit" class="btn-emerald-solid">🎄 JOIN GAME</button>',
      onReady: (dlg) => {
        const submit = async () => {
          const name = dlg.querySelector('#popJoinName').value.trim();
          const team = dlg.querySelector('#popJoinTeam').value;
          if (!name) { showToast('Please enter your nickname.', 'error'); return; }
          try {
            const res = await api.joinRoom(urlRoom, { name, team });
            closeModal();
            applyIncomingState(res.snapshot, true);
            connectLiveStream();
            showToast(`Welcome ${name}! Connected live to ${urlRoom}.`, 'success');
          } catch (err) { onActionError(err); }
        };
        dlg.querySelector('#popJoinSubmit').onclick = submit;
        dlg.querySelector('#popJoinName').onkeydown = (e) => { if (e.key === 'Enter') submit(); };
      }
    });
    return;
  }

  if (api.session?.roomId) {
    try {
      const snap = await api.fetchState(api.session.roomId);
      applyIncomingState(snap, true);
      connectLiveStream();
      return;
    } catch (_) { api.clearSession(); }
  }

  showView('home');
}

bootstrap();
