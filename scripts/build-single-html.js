/**
 * CHRISTMAS FEUD — SINGLE-FILE STANDALONE HTML BUNDLER
 * Bundles ALL HTML, CSS, Three.js 3D engine, Web Audio engine, UI modules,
 * all 150 All-Christmas survey rounds (15 categories), 30 Fast Money questions,
 * Game Studio Editor, and the PDF 1.4 Answer Key generator into one self-contained
 * file: christmasfued/index.html
 *
 * Works BOTH:
 *  1. Double-clicked directly from disk (file:///) or uploaded to static hosting
 *     (Netlify Drop, GitHub Pages, Vercel) with full 3D, localStorage save,
 *     BroadcastChannel TV display sync, and in-browser PDF Answer Key exports.
 *  2. Served over HTTP alongside server/server.js — automatically connects to
 *     the live Node.js online multiplayer & 4-role RBAC backend when available!
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SERVER_DIR = path.join(ROOT, 'server');
const OUT_FILE = path.join(ROOT, 'index.html');

function read(p) {
  return fs.readFileSync(p, 'utf8');
}

function safeInlineScript(code) {
  // Prevent any accidental </script> sequence inside string literals from closing the tag
  return code.replace(/<\/script/gi, '<\\/script');
}

/**
 * Converts three.module.min.js into a classic non-module IIFE exposing window.THREE
 * so it runs with ZERO CORS errors even when opened directly via file:///.
 */
function convertThreeModuleToGlobal(threeSrc) {
  const idx = threeSrc.lastIndexOf('export{');
  if (idx === -1) throw new Error('Could not locate export{...} in three.module.min.js');
  const body = threeSrc.slice(0, idx);
  const expTail = threeSrc.slice(idx);
  const m = expTail.match(/^export\{([\s\S]+)\};?\s*$/);
  if (!m) throw new Error('Unexpected export block format in three.module.min.js');

  const entries = m[1]
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const asMatch = part.match(/^(.+?)\s+as\s+(.+)$/);
      if (asMatch) return `${asMatch[2].trim()}:${asMatch[1].trim()}`;
      return `${part}:${part}`;
    });

  return `window.THREE = (function(){\n${body}\nreturn {${entries.join(',')}};\n})();`;
}

/**
 * Strips ES module import/export statements from a client JS module for clean single-bundle execution.
 */
function stripEsmSyntax(src) {
  let out = src;
  // Remove multiline or single-line import statements
  out = out.replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '');
  // Replace `export class/function/const/let/var` with plain declaration
  out = out.replace(/^\s*export\s+(?=(?:async\s+)?(?:function|class|const|let|var)\b)/gm, '');
  return out;
}

/**
 * Wraps a Node.js CommonJS server file into our tiny in-browser module registry.
 */
function wrapCjsModule(moduleId, filePath) {
  const raw = read(filePath);
  return `  ${JSON.stringify(moduleId)}: function(module, exports, require, Buffer) {\n${raw}\n  }`;
}

function buildStandaloneHtml() {
  const indexHtml = read(path.join(PUBLIC_DIR, 'index.html'));
  const stylesCss = read(path.join(PUBLIC_DIR, 'css', 'styles.css'));
  const threeGlobalJs = convertThreeModuleToGlobal(read(path.join(PUBLIC_DIR, 'vendor', 'three.module.min.js')));

  // Bundle authoritative server logic cleanly for offline/standalone execution
  const cjsRegistry = `
(function() {
  const BufferShim = {
    from: function(str) {
      const s = String(str);
      const arr = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) arr[i] = s.charCodeAt(i) & 0xff;
      return arr;
    },
    concat: function(chunks) {
      let total = 0;
      for (let i = 0; i < chunks.length; i++) total += chunks[i].length;
      const out = new Uint8Array(total);
      let offset = 0;
      for (let i = 0; i < chunks.length; i++) { out.set(chunks[i], offset); offset += chunks[i].length; }
      return out;
    }
  };

  const cryptoShim = {
    randomInt: function(min, max) {
      const range = Math.max(1, max - min);
      const u = new Uint32Array(1);
      window.crypto.getRandomValues(u);
      return min + (u[0] % range);
    },
    randomBytes: function(len) {
      const arr = new Uint8Array(len);
      window.crypto.getRandomValues(arr);
      return {
        toString: function() {
          return Array.from(arr).map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');
        }
      };
    },
    timingSafeEqual: function(a, b) {
      if (!a || !b || a.length !== b.length) return false;
      let diff = 0;
      for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
      return diff === 0;
    }
  };

  const factories = {
${wrapCjsModule('./data/standardClassic', path.join(SERVER_DIR, 'data', 'standardClassic.js'))},
${wrapCjsModule('./data/standardDeluxe', path.join(SERVER_DIR, 'data', 'standardDeluxe.js'))},
${wrapCjsModule('./data/standardUltimate', path.join(SERVER_DIR, 'data', 'standardUltimate.js'))},
${wrapCjsModule('./data/fastMoneyBank', path.join(SERVER_DIR, 'data', 'fastMoneyBank.js'))},
${wrapCjsModule('./data', path.join(SERVER_DIR, 'data', 'index.js'))},
${wrapCjsModule('./privacy', path.join(SERVER_DIR, 'privacy.js'))},
${wrapCjsModule('./gameEngine', path.join(SERVER_DIR, 'gameEngine.js'))},
${wrapCjsModule('./pdfGenerator', path.join(SERVER_DIR, 'pdfGenerator.js'))}
  };

  const cache = {};
  function localRequire(id) {
    if (id === 'crypto') return cryptoShim;
    let key = id;
    if (id === './standardClassic') key = './data/standardClassic';
    else if (id === './standardDeluxe') key = './data/standardDeluxe';
    else if (id === './standardUltimate') key = './data/standardUltimate';
    else if (id === './fastMoneyBank') key = './data/fastMoneyBank';
    if (!factories[key]) throw new Error('Standalone module not found: ' + id);
    if (!cache[key]) {
      const mod = { exports: {} };
      cache[key] = mod;
      factories[key](mod, mod.exports, localRequire, BufferShim);
    }
    return cache[key].exports;
  }

  window.__CFF_LOCAL = {
    data: localRequire('./data'),
    privacy: localRequire('./privacy'),
    engine: localRequire('./gameEngine'),
    pdf: localRequire('./pdfGenerator')
  };
})();
`;

  // Dual-mode API adapter: uses live Node.js server when available, otherwise seamless local offline engine + BroadcastChannel TV sync!
  const dualApiJs = `
const SESSION_KEY = 'cff_session_v2';
const LOCAL_ROOM_STORAGE_KEY = 'cff_standalone_room_v2';

class FeudApiClient {
  constructor() {
    this.session = this.loadSession();
    this.eventSource = null;
    this.onStateCallback = null;
    this.onConnectionCallback = null;
    this.onKickedCallback = null;
    this.mode = null; // 'server' | 'local'
    this.localRoom = null;
    this.channel = null;
    this._modePromise = this.detectBackendMode();
  }

  async detectBackendMode() {
    if (window.location.protocol === 'file:') {
      this.mode = 'local';
      this.initLocalStorage();
      return 'local';
    }
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 1100);
      const res = await fetch('/api/health', { signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) {
        const j = await res.json();
        if (j && j.ok) {
          this.mode = 'server';
          return 'server';
        }
      }
    } catch (_) {}
    this.mode = 'local';
    this.initLocalStorage();
    return 'local';
  }

  async ensureMode() {
    if (!this.mode) await this._modePromise;
    return this.mode;
  }

  initLocalStorage() {
    if (this.localRoom) return;
    try {
      const saved = localStorage.getItem(LOCAL_ROOM_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const participants = new Map();
        if (Array.isArray(parsed.participants)) {
          parsed.participants.forEach((p) => participants.set(p.id, p));
        }
        this.localRoom = { ...parsed, participants, clients: new Set() };
      }
    } catch (_) {}
  }

  persistLocalRoom() {
    if (!this.localRoom) return;
    try {
      const serial = {
        ...this.localRoom,
        participants: Array.from(this.localRoom.participants.values()),
        clients: undefined
      };
      localStorage.setItem(LOCAL_ROOM_STORAGE_KEY, JSON.stringify(serial));
    } catch (_) {}
  }

  emitLocalUpdate() {
    if (!this.localRoom) return;
    this.persistLocalRoom();
    const role = this.session?.role || 'admin';
    const part = this.session?.participantId ? this.localRoom.participants.get(this.session.participantId) : null;
    const snap = window.__CFF_LOCAL.privacy.projectRoomForRole(this.localRoom, role, part);
    if (this.onStateCallback) this.onStateCallback(snap);

    // Push strictly sanitized audience snapshot to any second TV/Audience browser tab!
    try {
      if (!this.channel && typeof BroadcastChannel !== 'undefined') {
        this.channel = new BroadcastChannel('christmas-feud-standalone-sync');
      }
      if (this.channel) {
        const audSnap = window.__CFF_LOCAL.privacy.projectRoomForRole(this.localRoom, 'audience', null);
        this.channel.postMessage({ type: 'audience-state', roomId: this.localRoom.roomId, snapshot: audSnap });
      }
    } catch (_) {}
  }

  loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || localStorage.getItem('cff_session_v1');
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }

  saveSession(data) {
    this.session = data;
    try {
      if (data) localStorage.setItem(SESSION_KEY, JSON.stringify(data));
      else { localStorage.removeItem(SESSION_KEY); localStorage.removeItem('cff_session_v1'); }
    } catch (_) {}
  }

  clearSession() {
    this.disconnectStream();
    this.saveSession(null);
  }

  getHeaders(extra = {}) {
    const h = { 'Content-Type': 'application/json', ...extra };
    if (this.session?.adminToken) h['X-Admin-Token'] = this.session.adminToken;
    if (this.session?.hostToken) h['X-Host-Token'] = this.session.hostToken;
    if (this.session?.participantId) h['X-Participant-Id'] = this.session.participantId;
    if (this.session?.participantToken) h['X-Participant-Token'] = this.session.participantToken;
    return h;
  }

  async request(url, { method = 'GET', body = null } = {}) {
    const opts = { method, headers: this.getHeaders() };
    if (body !== null) opts.body = JSON.stringify(body);
    const res = await fetch(url, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || 'Request failed (' + res.status + ')');
      err.status = res.status;
      throw err;
    }
    return data;
  }

  async createRoom(options = {}) {
    if ((await this.ensureMode()) === 'server') {
      const res = await this.request('/api/rooms', { method: 'POST', body: options });
      this.saveSession({
        roomId: res.roomId, role: 'admin',
        adminToken: res.adminToken, adminPin: res.adminPin,
        hostToken: res.hostToken, hostPin: res.hostPin
      });
      return res;
    }
    // Standalone Local Mode
    const { engine, privacy } = window.__CFF_LOCAL;
    if (!this.localRoom) {
      this.localRoom = engine.createRoom({ edition: options.edition || 'classic' });
    } else if (options.edition && this.localRoom.edition !== options.edition) {
      engine.switchEdition(this.localRoom, options.edition);
    }
    this.persistLocalRoom();
    this.saveSession({
      roomId: this.localRoom.roomId, role: 'admin',
      adminToken: this.localRoom.adminToken, adminPin: this.localRoom.adminPin,
      hostToken: this.localRoom.hostToken, hostPin: this.localRoom.hostPin
    });
    const snapshot = privacy.projectRoomForRole(this.localRoom, 'admin', null);
    return {
      roomId: this.localRoom.roomId, role: 'admin',
      adminToken: this.localRoom.adminToken, adminPin: this.localRoom.adminPin,
      hostToken: this.localRoom.hostToken, hostPin: this.localRoom.hostPin,
      snapshot
    };
  }

  async pinAuth(roomId, pin) {
    if ((await this.ensureMode()) === 'server') {
      const res = await this.request('/api/rooms/' + encodeURIComponent(roomId) + '/host-auth', { method: 'POST', body: { pin } });
      this.saveSession({
        roomId: res.roomId, role: res.role,
        adminToken: res.adminToken || null, adminPin: res.role === 'admin' ? pin : null,
        hostToken: res.hostToken, hostPin: res.role === 'host' ? pin : null
      });
      return res;
    }
    this.initLocalStorage();
    if (!this.localRoom || this.localRoom.roomId !== roomId.toUpperCase()) {
      throw new Error('Room not found in local standalone mode. Start the Node.js server for cross-device rooms.');
    }
    if (pin === this.localRoom.adminPin) {
      this.saveSession({ roomId: this.localRoom.roomId, role: 'admin', adminToken: this.localRoom.adminToken, adminPin: pin, hostToken: this.localRoom.hostToken });
      return { ok: true, role: 'admin', roomId: this.localRoom.roomId, snapshot: window.__CFF_LOCAL.privacy.projectRoomForRole(this.localRoom, 'admin', null) };
    }
    if (pin === this.localRoom.hostPin) {
      this.saveSession({ roomId: this.localRoom.roomId, role: 'host', hostToken: this.localRoom.hostToken, hostPin: pin });
      return { ok: true, role: 'host', roomId: this.localRoom.roomId, snapshot: window.__CFF_LOCAL.privacy.projectRoomForRole(this.localRoom, 'host', null) };
    }
    throw new Error('Invalid Administrator or Host PIN.');
  }

  async joinRoom(roomId, { name, team }) {
    if ((await this.ensureMode()) === 'server') {
      const payload = { name, team };
      if (this.session && this.session.roomId === roomId.toUpperCase() && this.session.participantId) {
        payload.participantId = this.session.participantId;
        payload.participantToken = this.session.participantToken;
      }
      const res = await this.request('/api/rooms/' + encodeURIComponent(roomId) + '/join', { method: 'POST', body: payload });
      this.saveSession({
        roomId: roomId.toUpperCase(), role: res.participant.role, team: res.participant.team,
        name: res.participant.name, participantId: res.participant.id, participantToken: res.participant.token
      });
      return res;
    }
    this.initLocalStorage();
    if (!this.localRoom) {
      throw new Error('No local room active in this browser yet. Click PLAY GAME first, or run node server/server.js for cross-device online rooms.');
    }
    const reqTeam = ['teamA', 'teamB', 'audience'].includes(team) ? team : 'audience';
    const role = reqTeam === 'audience' ? 'audience' : 'player';
    const p = { id: 'local-' + Date.now(), token: 'local', name: name || 'Guest', team: reqTeam, role, connected: true, kicked: false, joinedAt: Date.now(), lastSeenAt: Date.now() };
    this.localRoom.participants.set(p.id, p);
    this.saveSession({ roomId: this.localRoom.roomId, role, team: reqTeam, name: p.name, participantId: p.id, participantToken: p.token });
    this.emitLocalUpdate();
    return { participant: p, snapshot: window.__CFF_LOCAL.privacy.projectRoomForRole(this.localRoom, role, p) };
  }

  async fetchState(roomId = null) {
    if ((await this.ensureMode()) === 'server') {
      const rid = (roomId || this.session?.roomId || '').toUpperCase();
      if (!rid) throw new Error('No active room.');
      if ((this.session?.role === 'admin' || this.session?.role === 'host') && (this.session?.adminToken || this.session?.hostToken)) {
        return this.request('/api/rooms/' + encodeURIComponent(rid) + '/host-state');
      }
      return this.request('/api/rooms/' + encodeURIComponent(rid) + '/public-state');
    }
    this.initLocalStorage();
    if (!this.localRoom) throw new Error('No saved local room.');
    const role = this.session?.role || 'admin';
    const part = this.session?.participantId ? this.localRoom.participants.get(this.session.participantId) : null;
    return window.__CFF_LOCAL.privacy.projectRoomForRole(this.localRoom, role, part);
  }

  connectStream({ onState, onConnection, onKicked }) {
    this.onStateCallback = onState;
    this.onConnectionCallback = onConnection;
    this.onKickedCallback = onKicked;
    this.disconnectStream();

    if (this.mode === 'local') {
      if (this.onConnectionCallback) this.onConnectionCallback('connected');
      if (typeof BroadcastChannel !== 'undefined') {
        this.channel = new BroadcastChannel('christmas-feud-standalone-sync');
        this.channel.onmessage = (ev) => {
          if (ev.data?.type === 'audience-state' && this.session?.role !== 'admin' && this.session?.role !== 'host') {
            if (this.onStateCallback) this.onStateCallback(ev.data.snapshot);
          }
        };
      }
      return;
    }

    if (!this.session?.roomId) return;
    const rid = encodeURIComponent(this.session.roomId);
    const params = new URLSearchParams();
    params.set('role', this.session.role || 'audience');
    if (this.session.role === 'admin' && this.session.adminToken) params.set('adminToken', this.session.adminToken);
    else if (this.session.role === 'host' && this.session.hostToken) params.set('hostToken', this.session.hostToken);
    else if (this.session.participantId) {
      params.set('participantId', this.session.participantId);
      if (this.session.participantToken) params.set('participantToken', this.session.participantToken);
    }

    const es = new EventSource('/api/rooms/' + rid + '/stream?' + params.toString());
    this.eventSource = es;
    es.onopen = () => { if (this.onConnectionCallback) this.onConnectionCallback('connected'); };
    es.addEventListener('state', (ev) => { try { if (this.onStateCallback) this.onStateCallback(JSON.parse(ev.data)); } catch (_) {} });
    es.addEventListener('kicked', (ev) => { this.disconnectStream(); this.clearSession(); if (this.onKickedCallback) this.onKickedCallback(ev.data); });
    es.onerror = () => { if (this.onConnectionCallback) this.onConnectionCallback('reconnecting'); };
  }

  disconnectStream() {
    if (this.eventSource) { this.eventSource.close(); this.eventSource = null; }
  }

  roomUrl(p) { return '/api/rooms/' + encodeURIComponent(this.session.roomId) + '/' + p; }

  async _localExec(fn) {
    const { engine, privacy } = window.__CFF_LOCAL;
    if (!this.localRoom) this.localRoom = engine.createRoom({ edition: 'classic' });
    const res = fn(this.localRoom, engine, privacy);
    this.emitLocalUpdate();
    return res;
  }

  // --- Standard FEUD Controls ---
  async setView(view) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('view'), { method: 'POST', body: { view } });
    return this._localExec((r, e) => { e.setView(r, view); return { ok: true }; });
  }
  async setEdition(edition) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('edition'), { method: 'POST', body: { edition } });
    return this._localExec((r, e) => { e.switchEdition(r, edition); return { ok: true }; });
  }
  async roundAction(body) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('round'), { method: 'POST', body });
    return this._localExec((r, e) => {
      if (body.action === 'next') e.setRound(r, r.currentRoundIndex + 1);
      else if (body.action === 'prev') e.setRound(r, r.currentRoundIndex - 1);
      else if (body.action === 'hide-answers') e.hideStandardAnswers(r);
      else if (body.action === 'reset') { e.resetRoundState(r); e.touchRoom(r); }
      else if (body.index !== undefined) e.setRound(r, body.index);
      return { ok: true };
    });
  }
  hideAnswers() { return this.roundAction({ action: 'hide-answers' }); }
  async revealSlot(slotIndex) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('reveal'), { method: 'POST', body: { slotIndex } });
    return this._localExec((r, e) => { e.revealAnswer(r, slotIndex); return { ok: true }; });
  }
  async revealAll() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('reveal'), { method: 'POST', body: { all: true } });
    return this._localExec((r, e) => { e.revealAllAnswers(r); return { ok: true }; });
  }
  async transferPoints(team) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('transfer'), { method: 'POST', body: { team } });
    return this._localExec((r, e) => ({ ok: true, transaction: e.transferRoundPoints(r, team) }));
  }
  async undoLast() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('undo'), { method: 'POST', body: {} });
    return this._localExec((r, e) => ({ ok: true, undone: e.undoLastTransfer(r) }));
  }
  async adjustScore(team, operation, amount, note) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('score'), { method: 'POST', body: { team, operation, amount, note } });
    return this._localExec((r, e) => ({ ok: true, transaction: e.adjustTeamScore(r, team, operation, amount, note) }));
  }
  async addStrike(team) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('strike'), { method: 'POST', body: { team } });
    return this._localExec((r, e) => { e.addStrike(r, team); return { ok: true }; });
  }
  async resetStrikes(team = 'both') {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('strike'), { method: 'POST', body: { action: 'reset', team } });
    return this._localExec((r, e) => { e.resetStrikes(r, team); return { ok: true }; });
  }
  async updateTeams(payload) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('teams'), { method: 'PUT', body: payload });
    return this._localExec((r, e) => {
      if (payload.teamA) e.updateTeamInfo(r, 'teamA', payload.teamA);
      if (payload.teamB) e.updateTeamInfo(r, 'teamB', payload.teamB);
      return { ok: true };
    });
  }
  async winnerAction(body) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('winner'), { method: 'POST', body });
    return this._localExec((r, e) => {
      if (body.action === 'replay') e.replayWinnerCelebration(r);
      else if (body.action === 'new-game') e.startNewGame(r);
      else e.setWinnerMode(r, body.mode || 'auto');
      return { ok: true };
    });
  }
  async buzz(body = {}) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('buzz'), { method: 'POST', body });
    return this._localExec((r, e) => {
      r.lastBuzz = { name: this.session?.name || 'Player', team: this.session?.team || 'teamA', at: Date.now() };
      e.touchRoom(r);
      return { accepted: true, lastBuzz: r.lastBuzz };
    });
  }
  async clearBuzz() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('clear-buzz'), { method: 'POST', body: {} });
    return this._localExec((r, e) => { r.lastBuzz = null; e.touchRoom(r); return { ok: true }; });
  }
  async setRoomLock(locked) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('lock'), { method: 'POST', body: { locked } });
    return this._localExec((r, e) => { r.locked = Boolean(locked); e.touchRoom(r); return { ok: true, locked: r.locked }; });
  }
  async kickParticipant(participantId) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('kick'), { method: 'POST', body: { participantId } });
    return this._localExec((r, e) => { const p = r.participants.get(participantId); if (p) { p.kicked = true; p.connected = false; } e.touchRoom(r); return { ok: true }; });
  }

  // --- Fast Money Controls ---
  async fmConfig(cfg) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/config'), { method: 'POST', body: cfg });
    return this._localExec((r, e) => { e.configureFastMoney(r, cfg); return { ok: true }; });
  }
  async fmStart(config = null) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/start'), { method: 'POST', body: { config } });
    return this._localExec((r, e) => { e.startFastMoneyRound(r, config); return { ok: true }; });
  }
  async fmSubmit(playerNum, answerText, questionIndex = null) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/submit'), { method: 'POST', body: { playerNum, answerText, questionIndex } });
    return this._localExec((r, e) => e.submitFastMoneyAnswer(r, playerNum, answerText, questionIndex));
  }
  async fmSkip(playerNum = null) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/skip'), { method: 'POST', body: { playerNum } });
    return this._localExec((r, e) => { e.skipFastMoneyQuestion(r, playerNum); return { ok: true }; });
  }
  async fmLockTurn(playerNum) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/lock-turn'), { method: 'POST', body: { playerNum } });
    return this._localExec((r, e) => { e.lockFastMoneyPlayerTurn(r, playerNum); return { ok: true }; });
  }
  async fmStartP2() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/start-p2'), { method: 'POST', body: {} });
    return this._localExec((r, e) => { e.startFastMoneyPlayer2(r); return { ok: true }; });
  }
  async fmTimer(action, seconds = 0) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/timer'), { method: 'POST', body: { action, seconds } });
    return this._localExec((r, e) => { e.adjustFastMoneyTimer(r, action, seconds); return { ok: true }; });
  }
  async fmManualScore(payload) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/manual-score'), { method: 'POST', body: payload });
    return this._localExec((r, e) => { e.updateFastMoneyManualScore(r, payload); return { ok: true }; });
  }
  async fmManualBonus(bonusPoints) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/manual-bonus'), { method: 'POST', body: { bonusPoints } });
    return this._localExec((r, e) => { e.setFastMoneyManualBonus(r, bonusPoints); return { ok: true }; });
  }
  async fmPublishResult() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/publish-result'), { method: 'POST', body: {} });
    return this._localExec((r, e) => { e.publishFastMoneyResult(r); return { ok: true }; });
  }
  async fmReset() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('fast-money/reset'), { method: 'POST', body: {} });
    return this._localExec((r, e) => { e.resetFastMoneyToSetup(r); return { ok: true }; });
  }

  // --- Administrator Studio & PDF Answer Keys ---
  async getStudio() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio'));
    const r = this.localRoom;
    const { CHRISTMAS_CATEGORIES, GAME_DATA_DISCLAIMER } = window.__CFF_LOCAL.data;
    return {
      edition: r.edition, categories: CHRISTMAS_CATEGORIES, disclaimer: GAME_DATA_DISCLAIMER,
      editionBanks: r.editionBanks, fastMoneyBank: r.fastMoneyBank, teams: r.teams,
      settings: r.settings, fastMoneyConfig: r.fastMoney.config, locked: r.locked,
      adminPin: r.adminPin, hostPin: r.hostPin,
      backups: r.backups.map((b) => ({ id: b.id, createdAt: b.createdAt, label: b.label }))
    };
  }
  async studioSaveStandard(edition, index, round) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/standard/save'), { method: 'POST', body: { edition, index, round } });
    return this._localExec((r, e) => ({ ok: true, round: e.studioSaveStandardRound(r, edition, index, round) }));
  }
  async studioDeleteStandard(edition, index) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/standard/delete'), { method: 'POST', body: { edition, index } });
    return this._localExec((r, e) => { e.studioDeleteStandardRound(r, edition, index); return { ok: true }; });
  }
  async studioDuplicateStandard(edition, index) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/standard/duplicate'), { method: 'POST', body: { edition, index } });
    return this._localExec((r, e) => ({ ok: true, copy: e.studioDuplicateStandardRound(r, edition, index) }));
  }
  async studioReorderStandard(edition, fromIndex, toIndex) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/standard/reorder'), { method: 'POST', body: { edition, fromIndex, toIndex } });
    return this._localExec((r, e) => { e.studioReorderStandardRound(r, edition, fromIndex, toIndex); return { ok: true }; });
  }
  async studioSaveFM(index, question) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/fast-money/save'), { method: 'POST', body: { index, question } });
    return this._localExec((r, e) => ({ ok: true, question: e.studioSaveFastMoneyQuestion(r, index, question) }));
  }
  async studioDeleteFM(index) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/fast-money/delete'), { method: 'POST', body: { index } });
    return this._localExec((r, e) => { e.studioDeleteFastMoneyQuestion(r, index); return { ok: true }; });
  }
  async studioDuplicateFM(index) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/fast-money/duplicate'), { method: 'POST', body: { index } });
    return this._localExec((r, e) => ({ ok: true, copy: e.studioDuplicateFastMoneyQuestion(r, index) }));
  }
  async studioReorderFM(fromIndex, toIndex) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/fast-money/reorder'), { method: 'POST', body: { fromIndex, toIndex } });
    return this._localExec((r, e) => { e.studioReorderFastMoneyQuestion(r, fromIndex, toIndex); return { ok: true }; });
  }
  async studioSaveSettings(payload) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/settings'), { method: 'PUT', body: payload });
    return this._localExec((r, e) => {
      if (payload.teamA) e.updateTeamInfo(r, 'teamA', payload.teamA);
      if (payload.teamB) e.updateTeamInfo(r, 'teamB', payload.teamB);
      if (payload.edition && payload.edition !== r.edition) e.switchEdition(r, payload.edition);
      if (payload.maxStrikes !== undefined) r.settings.maxStrikes = Math.max(1, Math.min(5, Number(payload.maxStrikes) || 3));
      if (payload.quickPointsStep !== undefined) r.settings.quickPointsStep = Math.max(1, Math.min(100, Number(payload.quickPointsStep) || 10));
      if (payload.adminPin) r.adminPin = String(payload.adminPin).trim().slice(0, 16);
      if (payload.hostPin) r.hostPin = String(payload.hostPin).trim().slice(0, 16);
      e.touchRoom(r);
      return { ok: true };
    });
  }
  async studioExport() {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/export'));
    return window.__CFF_LOCAL.engine.exportStudioBundle(this.localRoom);
  }
  async studioImport(bundle, confirmed = true) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/import'), { method: 'POST', body: { bundle, confirmed } });
    return this._localExec((r, e) => { e.importStudioBundle(r, bundle); return { ok: true }; });
  }
  async studioLoadChristmasDefaults(confirmed = true) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/load-christmas-defaults'), { method: 'POST', body: { confirmed } });
    return this._localExec((r, e) => { e.loadAllChristmasDefaultBanks(r); return { ok: true }; });
  }
  async studioBackup(label) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/backup'), { method: 'POST', body: { label } });
    return this._localExec((r, e) => ({ ok: true, backup: e.createStudioBackup(r, label) }));
  }
  async studioRestore(backupId, confirmed = true) {
    if ((await this.ensureMode()) === 'server') return this.request(this.roomUrl('studio/restore'), { method: 'POST', body: { backupId, confirmed } });
    return this._localExec((r, e) => { e.restoreStudioBackup(r, backupId); return { ok: true }; });
  }

  async downloadAnswerKeyPdf(kind) {
    if ((await this.ensureMode()) === 'server') {
      const res = await fetch(this.roomUrl('pdf/' + encodeURIComponent(kind)), { method: 'GET', headers: this.getHeaders() });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'PDF export failed (' + res.status + ').');
      }
      const blob = await res.blob();
      const disp = res.headers.get('Content-Disposition') || '';
      const utf8Match = disp.match(/filename\\*=UTF-8''([^;]+)/i);
      const asciiMatch = disp.match(/filename="([^"]+)"/);
      const filename = utf8Match ? decodeURIComponent(utf8Match[1]) : (asciiMatch ? asciiMatch[1] : 'CHRISTMAS FEUD ANSWER KEY.pdf');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      return filename;
    }
    // Standalone Offline In-Browser PDF 1.4 Generation!
    const { pdf } = window.__CFF_LOCAL;
    const out = kind === 'fast-money'
      ? pdf.generateFastMoneyAnswerKeyPdf(this.localRoom)
      : pdf.generateStandardAnswerKeyPdf(this.localRoom, kind);
    const blob = new Blob([out.buffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = out.filename; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    return out.filename;
  }
}

const api = new FeudApiClient();
`;

  // Concatenate all stripped client modules inside one single classic closure
  const audioJs = stripEsmSyntax(read(path.join(PUBLIC_DIR, 'js', 'audio.js')));
  const scene3dJs = stripEsmSyntax(read(path.join(PUBLIC_DIR, 'js', 'scene3d.js')));
  const uiMainJs = stripEsmSyntax(read(path.join(PUBLIC_DIR, 'js', 'ui-main.js')));
  const uiFastMoneyJs = stripEsmSyntax(read(path.join(PUBLIC_DIR, 'js', 'ui-fastmoney.js')));
  const uiStudioJs = stripEsmSyntax(read(path.join(PUBLIC_DIR, 'js', 'ui-studio.js')));
  const appJs = stripEsmSyntax(read(path.join(PUBLIC_DIR, 'js', 'app.js')));

  const fullAppScript = `
(function() {
  const THREE = window.THREE;
  ${dualApiJs}
  ${audioJs}
  ${scene3dJs}
  ${uiMainJs}
  ${uiFastMoneyJs}
  ${uiStudioJs}
  ${appJs}
})();
`;

  // Assemble single self-contained HTML file (use function replacer so '$' in minified JS is never expanded!)
  let singleHtml = indexHtml;
  singleHtml = singleHtml.replace(
    /<link\s+rel="stylesheet"\s+href="\/css\/styles\.css"\s*\/?>/i,
    () => `<style>\n${stylesCss}\n  </style>`
  );
  const inlineScripts = [
    '  <!-- BUNDLED THREE.JS 3D ENGINE (OFFLINE READY) -->',
    `  <script>\n${safeInlineScript(threeGlobalJs)}\n  </script>`,
    '  <!-- BUNDLED ALL-CHRISTMAS ENGINE, 150 ROUNDS, FAST MONEY & PDF GENERATOR -->',
    `  <script>\n${safeInlineScript(cjsRegistry)}\n  </script>`,
    '  <!-- BUNDLED CHRISTMAS FEUD APPLICATION -->',
    `  <script>\n${safeInlineScript(fullAppScript)}\n  </script>`
  ].join('\n');
  singleHtml = singleHtml.replace(
    /<script\s+type="module"\s+src="\/js\/app\.js"><\/script>/i,
    () => inlineScripts
  );

  fs.writeFileSync(OUT_FILE, singleHtml, 'utf8');
  const sizeKb = Math.round(Buffer.byteLength(singleHtml, 'utf8') / 1024);
  console.log(`✅ Built single standalone HTML: ${OUT_FILE} (${sizeKb} KB)`);
}

buildStandaloneHtml();
