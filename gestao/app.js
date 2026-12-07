/* Gestão de Equipe — chefes e operadores, login por PIN.
   Tudo fica salvo no navegador (localStorage). Sem servidor. */
'use strict';

/* ============================== ÍCONES ============================== */
const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>',
  clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  checksq: '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  back: '<polyline points="15 18 9 12 15 6"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  columns: '<path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7m0-18H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7m0-18v18"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  backspace: '<path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/>',
  power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  cloudoff: '<path d="M22.61 16.95A5 5 0 0 0 18 10h-1.26a8 8 0 0 0-7.05-6M5 5a8 8 0 0 0 4 15h9a5 5 0 0 0 1.7-.3"/><line x1="1" y1="1" x2="23" y2="23"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;

/* ============================== UTILITÁRIOS ============================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const z = (n) => String(n).padStart(2, '0');
const isoDate = (d) => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
const parseISO = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => isoDate(new Date());
const addDays = (iso, n) => { const d = parseISO(iso); d.setDate(d.getDate() + n); return isoDate(d); };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const fmtDate = (iso) => iso ? iso.split('-').reverse().join('/') : '—';
const fmtLong = (iso) => { const d = parseISO(iso); return `${d.getDate()} de ${MESES[d.getMonth()]}, ${d.getFullYear()}`; };
const fmtMin = (m) => { m = Math.round(m || 0); const h = Math.floor(m / 60), r = m % 60; return h ? (r ? `${h}h ${z(r)}m` : `${h}h`) : `${r}m`; };
const fmtHours = (m) => (Math.round((m || 0) / 6) / 10).toLocaleString('pt-BR') + 'h';
const toMin = (t) => { if (!t) return null; const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const nowTime = () => { const d = new Date(); return `${z(d.getHours())}:${z(d.getMinutes())}`; };
const ago = (ts) => {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return 'agora';
  if (s < 3600) return `há ${Math.floor(s / 60)} min`;
  if (s < 86400) return `há ${Math.floor(s / 3600)} h`;
  const d = Math.floor(s / 86400); return d === 1 ? 'ontem' : `há ${d} dias`;
};
const initials = (n) => String(n || '?').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
const COLORS = ['#F2522E', '#2DBE4E', '#B44CEB', '#19A7D6', '#E8A317', '#3D5AFE', '#E91E63', '#00897B', '#6D4C41', '#455A64'];

async function hashPin(pin, salt) {
  const data = new TextEncoder().encode(`${salt}:${pin}:gestao`);
  if (window.crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 0x811c9dc5; for (const b of data) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return 'f' + h.toString(16);
}
const validPin = (p) => /^\d{4}$/.test(p);

/* ============================== DADOS ============================== */
const KEY = 'gestao.db.v1';
const SKEY = 'gestao.session';
const emptyDb = () => ({
  version: 1,
  settings: { company: 'Minha Empresa', dailyGoal: 8, lockMinutes: 15 },
  users: [], services: [], tasks: [], logs: [], activity: [], timers: {},
});
let db = load();
db.activity.forEach((a, i) => { if (!a.id) a.id = 'a' + a.at.toString(36) + i; });
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const d = JSON.parse(raw); return Object.assign(emptyDb(), d, { settings: Object.assign(emptyDb().settings, d.settings) }); }
  } catch (e) { console.error(e); }
  return emptyDb();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch (e) { toast('Não foi possível salvar: armazenamento cheio', 'err'); }
  if (typeof cloudDiff === 'function') cloudDiff();
}
const userById = (id) => db.users.find((u) => u.id === id);
const svcById = (id) => db.services.find((s) => s.id === id);
const taskById = (id) => db.tasks.find((t) => t.id === id);
const logById = (id) => db.logs.find((l) => l.id === id);
const operators = (all = false) => db.users.filter((u) => u.role === 'operador' && (all || u.active));
const activeChefes = () => db.users.filter((u) => u.role === 'chefe' && u.active);
const isOpen = (t) => t.status === 'pendente' || t.status === 'andamento';
const isLate = (t) => isOpen(t) && t.due && t.due < today();
function addAct(text, userId = me?.id) {
  db.activity.unshift({ id: uid(), at: Date.now(), userId, text });
  if (db.activity.length > 400) db.activity.length = 400;
}

/* ============================== ESTADO ============================== */
let me = null;
const S = {
  view: null,
  login: { step: 'pick', userId: null, pin: '', msg: '', busy: false },
  attempts: {},
  dashMetric: 'horas',
  dashTab: 'abertas',
  taskMode: 'kanban',
  taskFilter: { q: '', op: '', svc: '', prio: '' },
  logFilter: { op: '', status: '', from: addDays(today(), -6), to: today() },
  teamFilter: { q: '', role: '' },
  report: { period: '7', from: addDays(today(), -6), to: today(), op: '' },
  menuOpen: false, sideOpen: false,
};
let lastActivity = Date.now();
let renderLater = false;

function restoreSession() {
  try {
    const s = JSON.parse(localStorage.getItem(SKEY) || 'null');
    if (!s) return;
    const u = userById(s.userId);
    const mins = db.settings.lockMinutes || 0;
    if (u && u.active && (!mins || Date.now() - s.at < mins * 60000)) { me = u; S.view = defaultView(); }
  } catch (e) { /* ignora */ }
}
const touchSession = () => { if (me) localStorage.setItem(SKEY, JSON.stringify({ userId: me.id, at: Date.now() })); };
const defaultView = () => (me.role === 'chefe' ? 'dashboard' : 'painel');

/* ============================== RENDER ============================== */
function render() {
  const a = document.activeElement;
  const keep = a && a.id ? { id: a.id, s: a.selectionStart, e: a.selectionEnd } : null;
  const root = $('#root');
  root.innerHTML = me ? appHtml() : loginHtml();
  if (keep) {
    const el = document.getElementById(keep.id);
    if (el && el !== document.body) { el.focus(); try { if (keep.s != null) el.setSelectionRange(keep.s, keep.e); } catch (e) { /* select */ } }
  }
  tick();
}

/* ---------- LOGIN ---------- */
function loginHtml() {
  const L = S.login;
  if (!db.users.length) L.step = 'setup';
  else if (L.step === 'setup') L.step = 'pick';
  let box = '';
  if (L.step === 'setup') {
    box = `
      <h2>Primeiro acesso</h2>
      <p class="sub">Crie a conta do <b>chefe</b>. Depois você cadastra os operadores, cada um com o seu PIN.</p>
      <div class="field"><label>Nome da empresa / equipe</label><input class="input" id="suCompany" placeholder="Ex.: Oficina Central" value="${esc(db.settings.company === 'Minha Empresa' ? '' : db.settings.company)}"></div>
      <div class="field"><label>Seu nome</label><input class="input" id="suName" placeholder="Ex.: Jeferson"></div>
      <div class="grid2">
        <div class="field"><label>PIN (4 números)</label><input class="input" id="suPin" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>
        <div class="field"><label>Repita o PIN</label><input class="input" id="suPin2" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>
      </div>
      <div class="pin-msg">${esc(L.msg)}</div>
      <button class="btn primary block" data-act="setupCreate">${ic('check')} Criar conta de chefe</button>
      <button class="btn block" style="margin-top:10px" data-act="joinOpen">${ic('cloud')} Já tenho uma equipe: conectar este celular</button>`;
  } else if (L.step === 'pick') {
    const users = db.users.filter((u) => u.active).sort((a, b) => (a.role === b.role ? a.name.localeCompare(b.name) : a.role === 'chefe' ? -1 : 1));
    box = `
      <h2>Quem está entrando?</h2>
      <p class="sub">${esc(db.settings.company)} · escolha o seu nome e digite o seu PIN</p>
      <div class="user-grid">
        ${users.map((u) => `
          <button class="user-card" data-act="pickUser" data-id="${u.id}">
            ${avatar(u, 'lg')}
            <span class="nm">${esc(u.name)}</span>
            <span class="role-tag ${u.role}">${u.role === 'chefe' ? 'Chefe' : 'Operador'}</span>
          </button>`).join('')}
      </div>
      <div style="margin-top:18px;font-size:12px;color:var(--muted);display:flex;align-items:center;gap:8px;justify-content:center">
        ${cloud ? `${ic('cloud')} Conectado ao banco online` : `<button data-act="joinOpen" style="color:var(--accent);font-size:12px">${ic('cloud')} Conectar este aparelho a uma equipe</button>`}
      </div>`;
  } else {
    const u = userById(L.userId);
    const lock = S.attempts[L.userId];
    const locked = lock && lock.until > Date.now();
    box = `
      <div class="pin-head">
        <button class="back" data-act="loginBack" title="Voltar">${ic('back')}</button>
        ${avatar(u)}
        <div><b>${esc(u.name)}</b><br><span class="role-tag ${u.role}">${u.role === 'chefe' ? 'Chefe' : 'Operador'}</span></div>
      </div>
      <p class="sub" style="text-align:center;margin:0 0 6px">Digite o seu PIN de 4 números</p>
      <div class="pin-dots" id="pinDots">${[0, 1, 2, 3].map((i) => `<i class="${i < L.pin.length ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pin-msg" id="pinMsg">${locked ? `Muitas tentativas. Aguarde ${Math.ceil((lock.until - Date.now()) / 1000)}s` : esc(L.msg)}</div>
      <div class="keypad">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-act="pinKey" data-k="${n}">${n}</button>`).join('')}
        <button data-act="pinKey" data-k="del" title="Apagar">${ic('backspace')}</button>
        <button data-act="pinKey" data-k="0">0</button>
        <button class="k-ok" data-act="pinKey" data-k="ok" title="Entrar">${ic('arrow')}</button>
      </div>`;
  }
  return `
  <div class="login-wrap">
    <aside class="login-side">
      <div class="brand">${ic('briefcase')} ${esc(db.settings.company)}</div>
      <div>
        <h1>Gestão da equipe, simples e organizada.</h1>
        <p>Operadores registram o que fizeram. Chefes distribuem tarefas, revisam os registros e acompanham a produtividade.</p>
      </div>
      <div class="login-feats"><span>PIN individual</span><span>Tarefas</span><span>Registros diários</span><span>Relatórios</span></div>
    </aside>
    <main class="login-main"><div class="login-box">${box}</div></main>
  </div>`;
}

function avatar(u, size = '') {
  if (!u) return `<div class="avatar ${size}" style="background:#C9CEDB">?</div>`;
  return `<div class="avatar ${size}" style="background:${esc(u.color || COLORS[0])}">${esc(initials(u.name))}</div>`;
}

/* ---------- SHELL ---------- */
const NAV = {
  chefe: [['dashboard', 'Painel', 'grid'], ['tarefas', 'Tarefas', 'clipboard'], ['registros', 'Registros', 'file'], ['equipe', 'Equipe', 'users'], ['servicos', 'Serviços', 'tag'], ['relatorios', 'Relatórios', 'chart'], ['ajustes', 'Ajustes', 'settings']],
  operador: [['painel', 'Meu painel', 'grid'], ['tarefas', 'Minhas tarefas', 'clipboard'], ['registros', 'Meus registros', 'file'], ['ajustes', 'Ajustes', 'settings']],
};
function badges() {
  if (me.role === 'chefe') return { registros: db.logs.filter((l) => l.status === 'enviado').length, tarefas: db.tasks.filter(isLate).length };
  return {
    tarefas: db.tasks.filter((t) => t.assignedTo === me.id && isOpen(t)).length,
    registros: db.logs.filter((l) => l.userId === me.id && l.status === 'ajustar').length,
  };
}
function appHtml() {
  const nav = NAV[me.role];
  if (!nav.some((n) => n[0] === S.view)) S.view = defaultView();
  const b = badges();
  const bell = me.role === 'chefe' ? b.registros : b.registros + db.tasks.filter((t) => t.assignedTo === me.id && t.status === 'pendente' && !t.seen).length;
  const topNav = me.role === 'chefe'
    ? [['dashboard', 'Início'], ['tarefas', 'Tarefas'], ['registros', 'Registros'], ['relatorios', 'Relatórios']]
    : [['painel', 'Início'], ['tarefas', 'Tarefas'], ['registros', 'Registros']];
  const goal = (db.settings.dailyGoal || 8) * 60;
  const todayMin = me.role === 'chefe'
    ? sumMin(db.logs.filter((l) => l.date === today()))
    : sumMin(db.logs.filter((l) => l.date === today() && l.userId === me.id));
  const goalMin = me.role === 'chefe' ? goal * Math.max(1, operators().length) : goal;
  const pct = Math.min(100, Math.round((todayMin / goalMin) * 100));
  return `
  <div class="app">
    <header class="topbar">
      <button class="icon-btn mob-only" data-act="toggleSide">${ic('menu')}</button>
      <div class="brand">${ic('briefcase')} ${esc(db.settings.company)}</div>
      <nav class="top-nav">
        ${topNav.map(([v, l]) => `<button class="${S.view === v ? 'on' : ''}" data-act="go" data-v="${v}">${l}</button>`).join('')}
        <button data-act="help">Ajuda</button>
      </nav>
      <div class="top-actions">
        ${cloudBadge()}
        <button class="icon-btn" data-act="openSearch" title="Buscar">${ic('search')}</button>
        <button class="icon-btn" data-act="bell" title="Avisos">${ic('bell')}${bell ? `<span class="dot">${bell}</span>` : ''}</button>
        <div class="me">
          ${avatar(me)}
          <div class="info"><b>${esc(me.name)}</b><small>${me.role === 'chefe' ? 'Chefe' : 'Operador'}${me.cargo ? ' · ' + esc(me.cargo) : ''}</small></div>
          <button class="more" data-act="toggleMenu" title="Menu">${ic('more')}</button>
          ${S.menuOpen ? `<div class="me-menu">
            <button data-act="go" data-v="ajustes">${ic('key')} Trocar meu PIN</button>
            <button data-act="lockNow">${ic('lock')} Bloquear tela</button>
            <button data-act="logout">${ic('logout')} Sair / trocar usuário</button>
          </div>` : ''}
        </div>
      </div>
    </header>
    <div class="body">
      <aside class="sidebar ${S.sideOpen ? 'open' : ''}">
        <nav class="side-nav">
          ${nav.map(([v, l, i]) => `<button class="${S.view === v ? 'on' : ''}" data-act="go" data-v="${v}">${ic(i)} ${l}${b[v] ? `<span class="badge">${b[v]}</span>` : ''}</button>`).join('')}
        </nav>
        <div class="side-foot">
          <small>${me.role === 'chefe' ? 'Horas da equipe hoje' : 'Minhas horas hoje'}</small>
          <div class="progress"><i style="width:${pct}%"></i></div>
          <div class="ph"><span>${fmtMin(todayMin)}</span><span>meta ${fmtMin(goalMin)}</span></div>
          <button class="btn sm block" style="margin-top:16px" data-act="logout">${ic('logout')} Sair</button>
        </div>
      </aside>
      <main class="main">${viewHtml()}</main>
    </div>
  </div>`;
}
function viewHtml() {
  switch (S.view) {
    case 'dashboard': return dashboardHtml();
    case 'painel': return painelHtml();
    case 'tarefas': return tarefasHtml();
    case 'registros': return registrosHtml();
    case 'equipe': return equipeHtml();
    case 'servicos': return servicosHtml();
    case 'relatorios': return relatoriosHtml();
    case 'ajustes': return ajustesHtml();
    default: return '';
  }
}
const sumMin = (logs) => logs.reduce((a, l) => a + (l.minutes || 0), 0);
const emptyBox = (icon, text) => `<div class="empty">${ic(icon)}<div>${text}</div></div>`;

/* ---------- DASHBOARD (chefe) ---------- */
function statCard(color, icon, title, value, pillVal, pillIcon, sub, act = '') {
  return `<div class="card stat ${color}" ${act}>
    <div class="stat-top"><div class="stat-ic">${ic(icon)}</div><b>${title}</b><button class="more">${ic('more')}</button></div>
    <div class="stat-bot">
      <div><small>${sub}</small><strong>${value}</strong></div>
      <div class="stat-pill">${pillVal}<span>${ic(pillIcon)}</span></div>
    </div>
  </div>`;
}
function last7(filterFn = () => true) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = addDays(today(), -i);
    const logs = db.logs.filter((l) => l.date === d && filterFn(l));
    const done = db.tasks.filter((t) => t.status === 'concluida' && t.doneAt && isoDate(new Date(t.doneAt)) === d && filterFn({ userId: t.assignedTo }));
    days.push({ d, horas: sumMin(logs), registros: logs.length, concluidas: done.length });
  }
  return days;
}
function barChart(days, metric) {
  const vals = days.map((x) => x[metric]);
  const max = Math.max(...vals, 1);
  const topIdx = vals.indexOf(Math.max(...vals));
  return `<div class="bars">${days.map((x, i) => {
    const v = x[metric];
    const h = Math.max(8, (v / max) * 100);
    const label = metric === 'horas' ? fmtHours(v) : z(v);
    const isToday = x.d === today();
    return `<div class="bar-col ${i === topIdx && v > 0 ? 'top' : ''}" title="${fmtDate(x.d)}">
      <span class="val">${label}</span>
      <div class="bar" style="height:${h * 0.7}%"></div>
      <span class="bar-day">${DIAS[parseISO(x.d).getDay()]}${isToday ? ' ·hoje' : ''}</span>
    </div>`;
  }).join('')}</div>`;
}
function dashboardHtml() {
  const ops = operators();
  const t = today();
  const todayLogs = db.logs.filter((l) => l.date === t);
  const workingToday = new Set(todayLogs.map((l) => l.userId)).size;
  const open = db.tasks.filter(isOpen);
  const late = open.filter(isLate).length;
  const pending = db.logs.filter((l) => l.status === 'enviado').length;
  const doneToday = db.tasks.filter((x) => x.status === 'concluida' && x.doneAt && isoDate(new Date(x.doneAt)) === t).length;

  // ranking da semana
  const from = addDays(t, -6);
  const rank = ops.map((u) => {
    const logs = db.logs.filter((l) => l.userId === u.id && l.date >= from && l.date <= t);
    const done = db.tasks.filter((x) => x.assignedTo === u.id && x.status === 'concluida' && x.doneAt && isoDate(new Date(x.doneAt)) >= from).length;
    return { u, min: sumMin(logs), n: logs.length, done };
  }).sort((a, b) => b.min - a.min || b.done - a.done);
  const top = rank[0];

  const metricSeg = [['horas', 'Horas'], ['registros', 'Registros'], ['concluidas', 'Concluídas']];
  return `
  <div class="page-title"><div><h1>Olá, ${esc(me.name.split(' ')[0])} 👋</h1><p>${fmtLong(t)} · visão geral da equipe</p></div>
    <div class="toolbar"><button class="btn" data-act="newUser">${ic('userplus')} Operador</button><button class="btn primary" data-act="newTask">${ic('plus')} Nova tarefa</button></div></div>
  ${!ops.length ? `<div class="card" style="margin-bottom:20px;display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <div class="stat-ic" style="background:var(--accent-soft);color:var(--accent);width:44px;height:44px;border-radius:50%;display:grid;place-items:center">${ic('users')}</div>
      <div style="flex:1;min-width:200px"><b>Comece cadastrando a sua equipe</b><br><small style="color:var(--muted)">Cada operador recebe um PIN de 4 números para entrar. Quer ver o sistema funcionando? Carregue os dados de exemplo.</small></div>
      <button class="btn" data-act="seedDemo">${ic('database')} Dados de exemplo</button>
      <button class="btn primary" data-act="newUser">${ic('userplus')} Cadastrar operador</button>
    </div>` : ''}
  <div class="dash">
    <div class="stats">
      ${statCard('c-orange', 'users', 'Operadores', plural(ops.length, 'pessoa', 'pessoas'), workingToday, 'check', 'ativos · ' + workingToday + ' trabalhando hoje', 'data-act="go" data-v="equipe" style="cursor:pointer"')}
      ${statCard('c-green', 'clipboard', 'Tarefas abertas', plural(open.length, 'tarefa', 'tarefas'), late, late ? 'alert' : 'check', late ? `${late} atrasada(s)` : 'nenhuma atrasada', 'data-act="go" data-v="tarefas" style="cursor:pointer"')}
      ${statCard('c-purple', 'file', 'Registros hoje', plural(todayLogs.length, 'registro', 'registros'), pending, pending ? 'clock' : 'check', pending ? `${pending} aguardando revisão` : 'tudo revisado', 'data-act="go" data-v="registros" style="cursor:pointer"')}
      ${statCard('c-cyan', 'clock', 'Horas hoje', fmtMin(sumMin(todayLogs)), doneToday, 'check', `${doneToday} tarefa(s) concluída(s) hoje`)}
    </div>
    <div class="card chart-card">
      <div class="card-h"><h3>Produtividade da equipe · 7 dias</h3>
        <div class="seg">${metricSeg.map(([k, l]) => `<button class="${S.dashMetric === k ? 'on' : ''}" data-act="dashMetric" data-k="${k}">${l}</button>`).join('')}</div></div>
      ${barChart(last7(), S.dashMetric)}
    </div>
    <div class="right">
      <div class="card">
        <div class="card-h"><h3>Destaques da semana</h3><button class="more" data-act="go" data-v="relatorios">${ic('more')}</button></div>
        <div class="hero">
          <div class="hero-trophy">${ic('award')}</div>
          <div class="hero-body">
            ${top && top.min ? `${avatar(top.u, 'lg')}<div><small>Operador destaque</small><b>${esc(top.u.name)}</b><small>${fmtMin(top.min)} · ${plural(top.done, 'tarefa concluída', 'tarefas concluídas')}</small></div>`
              : `<div><small>Sem registros na semana</small><b>Os destaques aparecem aqui</b></div>`}
          </div>
          <div class="hero-strip"><span>Veja o relatório completo da equipe</span><button class="go" data-act="go" data-v="relatorios">${ic('arrow')}</button></div>
        </div>
        <div class="rank">
          ${rank.slice(0, 5).map((r, i) => `<div class="rank-row"><span class="pos">${i + 1}º</span>${avatar(r.u, 'sm')}<span class="nm">${esc(r.u.name)}<small>${plural(r.n, 'registro', 'registros')}</small></span><span class="h">${fmtMin(r.min)}</span></div>`).join('') || '<small style="color:var(--muted)">Nenhum operador cadastrado.</small>'}
        </div>
      </div>
      <div class="card">
        <div class="card-h"><h3>Atividade recente</h3></div>
        <div class="feed">${feedHtml(12)}</div>
      </div>
    </div>
    <div class="card full">
      <div class="card-h"><h3>Status das tarefas</h3>
        <div class="seg">${[['abertas', 'Em aberto'], ['todas', 'Todas'], ['concluidas', 'Concluídas']].map(([k, l]) => `<button class="${S.dashTab === k ? 'on' : ''}" data-act="dashTab" data-k="${k}">${l}</button>`).join('')}</div></div>
      ${taskTable(db.tasks.filter((x) => S.dashTab === 'todas' || (S.dashTab === 'abertas' ? isOpen(x) : x.status === 'concluida')).slice(0, 12))}
    </div>
  </div>`;
}
function feedHtml(n) {
  const items = db.activity.slice(0, n);
  if (!items.length) return '<small style="color:var(--muted)">Nada por aqui ainda.</small>';
  return items.map((a) => { const u = userById(a.userId); return `<div class="feed-item">${u ? avatar(u, 'sm') : '<span class="feed-dot"></span>'}<div><b>${esc(u ? u.name.split(' ')[0] : 'Sistema')}</b> ${esc(a.text)}<div class="t">${ago(a.at)}</div></div></div>`; }).join('');
}
const STATUS_T = { pendente: 'Pendente', andamento: 'Em andamento', concluida: 'Concluída', cancelada: 'Cancelada' };
const PRIO_T = { alta: 'Alta', media: 'Média', baixa: 'Baixa' };
const LOG_T = { enviado: 'Aguardando', aprovado: 'Aprovado', ajustar: 'Ajustar' };
function statusChip(t) { return isLate(t) ? `<span class="chip atrasada">Atrasada</span>` : `<span class="chip ${t.status}">${STATUS_T[t.status]}</span>`; }
function svcLabel(id) { const s = svcById(id); return s ? `<span class="svc-dot" style="background:${esc(s.color)}"></span>${esc(s.name)}` : '<span style="color:var(--muted)">—</span>'; }
function taskTable(list) {
  if (!list.length) return emptyBox('clipboard', 'Nenhuma tarefa aqui.');
  const chefe = me.role === 'chefe';
  return `<div class="tbl-wrap"><table>
    <thead><tr><th>Tarefa</th><th>Serviço</th>${chefe ? '<th>Operador</th>' : ''}<th>Prioridade</th><th>Prazo</th><th>Status</th><th></th></tr></thead>
    <tbody>${list.map((t) => { const u = userById(t.assignedTo); return `<tr>
      <td><b style="font-weight:500">${esc(t.title)}</b>${t.desc ? `<br><small style="color:var(--muted)">${esc(t.desc.slice(0, 60))}${t.desc.length > 60 ? '…' : ''}</small>` : ''}</td>
      <td>${svcLabel(t.serviceId)}</td>
      ${chefe ? `<td>${u ? `<div class="person">${avatar(u, 'sm')}${esc(u.name)}</div>` : '<span style="color:var(--muted)">Sem responsável</span>'}</td>` : ''}
      <td><span class="chip ${t.priority}">${PRIO_T[t.priority]}</span></td>
      <td>${fmtDate(t.due)}</td>
      <td>${statusChip(t)}</td>
      <td><div class="row-actions">
        <button data-act="openTask" data-id="${t.id}" title="Abrir">${ic('arrow')}</button>
        ${chefe ? `<button data-act="editTask" data-id="${t.id}" title="Editar">${ic('edit')}</button>` : ''}
      </div></td></tr>`; }).join('')}</tbody></table></div>`;
}

/* ---------- PAINEL (operador) ---------- */
function painelHtml() {
  const t = today();
  const mine = db.tasks.filter((x) => x.assignedTo === me.id);
  const open = mine.filter(isOpen).sort(sortTasks);
  const myLogs = db.logs.filter((l) => l.userId === me.id);
  const todayLogs = myLogs.filter((l) => l.date === t).sort((a, b) => (a.start || '').localeCompare(b.start || ''));
  const weekMin = sumMin(myLogs.filter((l) => l.date >= addDays(t, -6)));
  const toFix = myLogs.filter((l) => l.status === 'ajustar').length;
  const timer = db.timers[me.id];
  return `
  <div class="page-title"><div><h1>Olá, ${esc(me.name.split(' ')[0])} 👋</h1><p>${fmtLong(t)} · organize o que você fez hoje</p></div>
    <div class="toolbar"><button class="btn primary" data-act="newLog">${ic('plus')} Registrar atividade</button></div></div>
  <div class="op-grid">
    ${statCard('c-orange', 'clipboard', 'Tarefas abertas', plural(open.length, 'tarefa', 'tarefas'), open.filter(isLate).length, open.some(isLate) ? 'alert' : 'check', 'para você', 'data-act="go" data-v="tarefas" style="cursor:pointer"')}
    ${statCard('c-green', 'clock', 'Horas hoje', fmtMin(sumMin(todayLogs)), todayLogs.length, 'check', `meta ${db.settings.dailyGoal}h`)}
    ${statCard('c-purple', 'chart', 'Horas na semana', fmtMin(weekMin), mine.filter((x) => x.status === 'concluida').length, 'check', 'últimos 7 dias')}
    ${statCard('c-cyan', 'file', 'Para ajustar', plural(toFix, 'registro', 'registros'), toFix, toFix ? 'alert' : 'check', toFix ? 'o chefe pediu ajuste' : 'tudo certo', 'data-act="go" data-v="registros" style="cursor:pointer"')}
  </div>
  <div class="two-col" style="margin-bottom:20px">
    <div class="card timer-card">
      <div class="card-h"><h3>Cronômetro de trabalho</h3>${ic('clock')}</div>
      ${timer ? `
        <div style="font-size:12px;opacity:.85">${svcById(timer.serviceId)?.name ? esc(svcById(timer.serviceId).name) + ' · ' : ''}${timer.taskId && taskById(timer.taskId) ? esc(taskById(timer.taskId).title) : 'Atividade livre'}</div>
        <div class="timer-big" data-since="${timer.start}">00:00:00</div>
        ${timer.desc ? `<p style="font-size:13px;opacity:.9;margin-bottom:14px">${esc(timer.desc)}</p>` : ''}
        <div class="toolbar"><button class="btn" data-act="timerStop">${ic('stop')} Parar e registrar</button><button class="btn ghost" data-act="timerCancel">Descartar</button></div>`
      : `
        <div class="timer-big">00:00:00</div>
        <div class="grid2">
          <select class="input" id="tmSvc"><option value="">Serviço…</option>${db.services.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>
          <select class="input" id="tmTask"><option value="">Tarefa (opcional)…</option>${open.map((x) => `<option value="${x.id}">${esc(x.title)}</option>`).join('')}</select>
        </div>
        <input class="input" id="tmDesc" placeholder="O que você vai fazer?" style="margin:12px 0">
        <button class="btn" data-act="timerStart">${ic('play')} Iniciar</button>`}
    </div>
    <div class="card">
      <div class="card-h"><h3>Próximas tarefas</h3><button class="more" data-act="go" data-v="tarefas">${ic('more')}</button></div>
      ${open.length ? open.slice(0, 5).map((x) => `
        <div class="log-item" style="cursor:pointer" data-act="openTask" data-id="${x.id}">
          <div class="log-time"><b>${x.due ? parseISO(x.due).getDate() : '—'}</b><small>${x.due ? MESES[parseISO(x.due).getMonth()].slice(0, 3) : 'sem prazo'}</small></div>
          <div class="log-body"><div class="top"><b style="font-weight:600">${esc(x.title)}</b>${statusChip(x)}<span class="chip ${x.priority}">${PRIO_T[x.priority]}</span></div><p style="color:var(--muted);font-size:12px">${svcLabel(x.serviceId)}</p></div>
        </div>`).join('') : emptyBox('checksq', 'Nenhuma tarefa aberta. 🎉')}
    </div>
  </div>
  <div class="two-col">
    <div class="card">
      <div class="card-h"><h3>O que eu fiz hoje</h3><button class="btn sm" data-act="newLog">${ic('plus')} Adicionar</button></div>
      ${todayLogs.length ? todayLogs.map(logItem).join('') : emptyBox('file', 'Nenhum registro hoje. Use o cronômetro ou “Registrar atividade”.')}
    </div>
    <div class="card">
      <div class="card-h"><h3>Minha semana</h3></div>
      ${barChart(last7((l) => l.userId === me.id), 'horas')}
    </div>
  </div>`;
}
const PRIO_ORDER = { alta: 0, media: 1, baixa: 2 };
function sortTasks(a, b) {
  return (isLate(b) - isLate(a)) || ((a.due || '9999') .localeCompare(b.due || '9999')) || (PRIO_ORDER[a.priority] - PRIO_ORDER[b.priority]);
}

/* ---------- TAREFAS ---------- */
function filteredTasks() {
  const f = S.taskFilter;
  const q = f.q.trim().toLowerCase();
  return db.tasks.filter((t) => (me.role === 'chefe' || t.assignedTo === me.id)
    && (!q || (t.title + ' ' + (t.desc || '')).toLowerCase().includes(q))
    && (!f.op || (f.op === 'none' ? !t.assignedTo : t.assignedTo === f.op))
    && (!f.svc || t.serviceId === f.svc)
    && (!f.prio || t.priority === f.prio)).sort(sortTasks);
}
function tarefasHtml() {
  const chefe = me.role === 'chefe';
  const f = S.taskFilter;
  const list = filteredTasks();
  const cols = [['pendente', 'Pendentes'], ['andamento', 'Em andamento'], ['concluida', 'Concluídas']];
  return `
  <div class="page-title"><div><h1>${chefe ? 'Tarefas da equipe' : 'Minhas tarefas'}</h1><p>${chefe ? 'Crie, distribua e acompanhe as tarefas de cada operador' : 'O que o chefe distribuiu para você'}</p></div>
    <div class="toolbar">
      <div class="seg"><button class="${S.taskMode === 'kanban' ? 'on' : ''}" data-act="taskMode" data-k="kanban">Quadro</button><button class="${S.taskMode === 'lista' ? 'on' : ''}" data-act="taskMode" data-k="lista">Lista</button></div>
      ${chefe ? `<button class="btn primary" data-act="newTask">${ic('plus')} Nova tarefa</button>` : ''}
    </div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px">
    <div class="toolbar">
      <div class="search">${ic('search')}<input class="input" id="tfQ" data-in="taskQ" placeholder="Buscar tarefa…" value="${esc(f.q)}"></div>
      ${chefe ? `<select class="input" style="width:auto" data-ch="taskOp"><option value="">Todos os operadores</option><option value="none" ${f.op === 'none' ? 'selected' : ''}>Sem responsável</option>${operators(true).map((u) => `<option value="${u.id}" ${f.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
      <select class="input" style="width:auto" data-ch="taskSvc"><option value="">Todos os serviços</option>${db.services.map((s) => `<option value="${s.id}" ${f.svc === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
      <select class="input" style="width:auto" data-ch="taskPrio"><option value="">Qualquer prioridade</option>${Object.entries(PRIO_T).map(([k, l]) => `<option value="${k}" ${f.prio === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
    </div>
  </div>
  ${S.taskMode === 'kanban' ? `<div class="kanban">${cols.map(([st, l]) => {
    const items = list.filter((t) => t.status === st);
    return `<div class="kcol"><div class="kcol-h">${l}<span>${items.length}</span></div>
      ${items.map(kcard).join('') || `<div class="empty" style="padding:20px">${st === 'concluida' ? 'Nada concluído ainda' : 'Vazio'}</div>`}
      ${st === 'pendente' && chefe ? `<button class="btn sm block" data-act="newTask">${ic('plus')} Adicionar</button>` : ''}
    </div>`;
  }).join('')}</div>` : `<div class="card">${taskTable(list)}</div>`}`;
}
function kcard(t) {
  const u = userById(t.assignedTo);
  const s = svcById(t.serviceId);
  const comments = (t.comments || []).length;
  return `<div class="kcard" data-act="openTask" data-id="${t.id}" style="border-left-color:${s ? esc(s.color) : 'transparent'}">
    <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px"><span class="chip ${t.priority}">${PRIO_T[t.priority]}</span>${isLate(t) ? '<span class="chip atrasada">Atrasada</span>' : ''}</div>
    <b>${esc(t.title)}</b>
    ${t.desc ? `<p>${esc(t.desc.slice(0, 90))}${t.desc.length > 90 ? '…' : ''}</p>` : ''}
    <div class="kcard-foot">
      <span class="d ${isLate(t) ? 'late' : ''}">${ic('calendar')} ${t.due ? fmtDate(t.due) : 'Sem prazo'}</span>
      ${comments ? `<span class="d">${ic('msg')} ${comments}</span>` : ''}
      ${me.role === 'chefe' ? (u ? avatar(u, 'sm') : '<span>—</span>') : (s ? `<span>${esc(s.name)}</span>` : '')}
    </div>
  </div>`;
}

/* ---------- REGISTROS ---------- */
function logItem(l) {
  const u = userById(l.userId);
  const s = svcById(l.serviceId);
  const t = taskById(l.taskId);
  const chefe = me.role === 'chefe';
  const canEdit = chefe || (l.userId === me.id && l.status !== 'aprovado');
  const rev = userById(l.reviewedBy);
  return `<div class="log-item">
    <div class="log-time"><b>${l.start || '—'}</b><small>${fmtMin(l.minutes)}</small></div>
    <div class="log-body">
      <div class="top">
        ${chefe ? `<div class="person">${avatar(u, 'sm')}<b style="font-weight:600">${esc(u?.name || 'Removido')}</b></div>` : ''}
        ${s ? `<span class="chip plain" style="background:${esc(s.color)}1A;color:${esc(s.color)}">${esc(s.name)}</span>` : ''}
        <span class="chip ${l.status}">${LOG_T[l.status]}</span>
        ${chefe || S.view === 'registros' ? `<small style="color:var(--muted)">${fmtDate(l.date)}${l.start && l.end ? ` · ${l.start}–${l.end}` : ''}</small>` : ''}
        <div class="row-actions" style="margin-left:auto">
          ${chefe && l.status !== 'aprovado' ? `<button data-act="approveLog" data-id="${l.id}" title="Aprovar">${ic('check')}</button>` : ''}
          ${chefe ? `<button data-act="reviewLog" data-id="${l.id}" title="Revisar / comentar">${ic('msg')}</button>` : ''}
          ${canEdit ? `<button data-act="editLog" data-id="${l.id}" title="Editar">${ic('edit')}</button>` : ''}
          ${canEdit ? `<button data-act="delLog" data-id="${l.id}" title="Excluir">${ic('trash')}</button>` : ''}
        </div>
      </div>
      <p>${esc(l.description)}</p>
      ${t ? `<small style="color:var(--muted)">${ic('clipboard')} Tarefa: <a href="#" data-act="openTask" data-id="${t.id}" style="color:var(--accent)">${esc(t.title)}</a></small>` : ''}
      ${l.bossNote ? `<div class="note ${l.status === 'aprovado' ? 'ok' : ''}"><b>${esc(rev?.name?.split(' ')[0] || 'Chefe')}:</b> ${esc(l.bossNote)}</div>` : ''}
    </div>
  </div>`;
}
function registrosHtml() {
  const chefe = me.role === 'chefe';
  const f = S.logFilter;
  const list = db.logs.filter((l) => (chefe || l.userId === me.id)
    && (!f.op || l.userId === f.op) && (!f.status || l.status === f.status)
    && (!f.from || l.date >= f.from) && (!f.to || l.date <= f.to))
    .sort((a, b) => b.date.localeCompare(a.date) || (b.start || '').localeCompare(a.start || ''));
  const byDate = {};
  list.forEach((l) => { (byDate[l.date] = byDate[l.date] || []).push(l); });
  const waiting = list.filter((l) => l.status === 'enviado').length;
  return `
  <div class="page-title"><div><h1>${chefe ? 'Registros da equipe' : 'Meus registros'}</h1><p>${chefe ? 'Revise o que cada operador fez: aprove ou peça ajuste' : 'Tudo o que você fez, organizado por dia'}</p></div>
    <div class="toolbar">
      ${chefe && waiting ? `<button class="btn green" data-act="approveAll">${ic('check')} Aprovar ${waiting} visíveis</button>` : ''}
      <button class="btn primary" data-act="newLog">${ic('plus')} ${chefe ? 'Lançar registro' : 'Registrar atividade'}</button>
    </div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px">
    <div class="toolbar">
      ${chefe ? `<select class="input" style="width:auto" data-ch="logOp"><option value="">Todos os operadores</option>${db.users.map((u) => `<option value="${u.id}" ${f.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
      <select class="input" style="width:auto" data-ch="logStatus"><option value="">Todos os status</option>${Object.entries(LOG_T).map(([k, l]) => `<option value="${k}" ${f.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label style="font-size:12px;color:var(--muted)">De</label><input type="date" class="input" style="width:auto" data-ch="logFrom" value="${f.from}">
      <label style="font-size:12px;color:var(--muted)">até</label><input type="date" class="input" style="width:auto" data-ch="logTo" value="${f.to}">
      <span style="margin-left:auto;font-size:12px;color:var(--muted)">${plural(list.length, 'registro', 'registros')} · ${fmtMin(sumMin(list))}</span>
    </div>
  </div>
  ${Object.keys(byDate).length ? Object.entries(byDate).map(([d, logs]) => `
    <div class="card" style="margin-bottom:16px">
      <div class="card-h"><h3>${DIAS[parseISO(d).getDay()]}, ${fmtLong(d)}${d === today() ? ' · hoje' : ''}</h3><span class="chip plain" style="background:var(--soft);color:var(--muted)">${plural(logs.length, 'registro', 'registros')} · ${fmtMin(sumMin(logs))}</span></div>
      ${logs.map(logItem).join('')}
    </div>`).join('') : `<div class="card">${emptyBox('file', 'Nenhum registro neste período.')}</div>`}`;
}

/* ---------- EQUIPE (chefe) ---------- */
function equipeHtml() {
  const f = S.teamFilter;
  const q = f.q.trim().toLowerCase();
  const from = addDays(today(), -6);
  const list = db.users.filter((u) => (!q || (u.name + ' ' + (u.cargo || '')).toLowerCase().includes(q)) && (!f.role || u.role === f.role))
    .sort((a, b) => (b.active - a.active) || (a.role === b.role ? a.name.localeCompare(b.name) : a.role === 'chefe' ? -1 : 1));
  return `
  <div class="page-title"><div><h1>Equipe</h1><p>Cadastre operadores e chefes. Cada pessoa entra com o próprio PIN.</p></div>
    <div class="toolbar"><button class="btn primary" data-act="newUser">${ic('userplus')} Novo membro</button></div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px"><div class="toolbar">
    <div class="search">${ic('search')}<input class="input" id="teamQ" data-in="teamQ" placeholder="Buscar pessoa…" value="${esc(f.q)}"></div>
    <div class="seg">${[['', 'Todos'], ['operador', 'Operadores'], ['chefe', 'Chefes']].map(([k, l]) => `<button class="${f.role === k ? 'on' : ''}" data-act="teamRole" data-k="${k}">${l}</button>`).join('')}</div>
  </div></div>
  <div class="team-grid">
    ${list.map((u) => {
      const logs = db.logs.filter((l) => l.userId === u.id && l.date >= from);
      const openT = db.tasks.filter((t) => t.assignedTo === u.id && isOpen(t)).length;
      const done = db.tasks.filter((t) => t.assignedTo === u.id && t.status === 'concluida').length;
      return `<div class="card member ${u.active ? '' : 'off'}">
        <div class="member-top">${avatar(u, 'lg')}<div style="flex:1;min-width:0"><b>${esc(u.name)}${u.id === me.id ? ' <small>(você)</small>' : ''}</b><small>${esc(u.cargo || (u.role === 'chefe' ? 'Chefe' : 'Operador'))}</small></div>
          <span class="role-tag ${u.role}">${u.role === 'chefe' ? 'Chefe' : 'Operador'}</span></div>
        <div class="member-stats"><div><strong>${fmtHours(sumMin(logs))}</strong><small>7 dias</small></div><div><strong>${openT}</strong><small>abertas</small></div><div><strong>${done}</strong><small>concluídas</small></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--muted)">
          <span class="chip ${u.active ? 'ativo' : 'inativo'}">${u.active ? 'Ativo' : 'Inativo'}</span>
          <span>${u.lastLogin ? 'Último acesso ' + ago(u.lastLogin) : 'Nunca entrou'}</span>
        </div>
        <div class="member-foot">
          <button class="btn sm" data-act="editUser" data-id="${u.id}">${ic('edit')} Editar</button>
          <button class="btn sm" data-act="resetPin" data-id="${u.id}">${ic('key')} PIN</button>
          ${u.role === 'operador' ? `<button class="btn sm" data-act="viewUser" data-id="${u.id}" title="Ver registros">${ic('file')}</button>` : ''}
        </div>
      </div>`;
    }).join('') || `<div class="card">${emptyBox('users', 'Ninguém encontrado.')}</div>`}
  </div>`;
}

/* ---------- SERVIÇOS (chefe) ---------- */
function servicosHtml() {
  return `
  <div class="page-title"><div><h1>Serviços</h1><p>Tipos de serviço usados nas tarefas e nos registros</p></div>
    <div class="toolbar"><button class="btn primary" data-act="newSvc">${ic('plus')} Novo serviço</button></div></div>
  <div class="card">${db.services.length ? `<div class="tbl-wrap"><table>
    <thead><tr><th>Serviço</th><th>Descrição</th><th>Tarefas abertas</th><th>Registros</th><th>Horas (total)</th><th></th></tr></thead>
    <tbody>${db.services.map((s) => {
      const logs = db.logs.filter((l) => l.serviceId === s.id);
      return `<tr><td>${svcLabel(s.id)}</td><td style="color:var(--muted)">${esc(s.desc || '—')}</td>
        <td>${db.tasks.filter((t) => t.serviceId === s.id && isOpen(t)).length}</td><td>${logs.length}</td><td>${fmtMin(sumMin(logs))}</td>
        <td><div class="row-actions"><button data-act="editSvc" data-id="${s.id}">${ic('edit')}</button><button data-act="delSvc" data-id="${s.id}">${ic('trash')}</button></div></td></tr>`;
    }).join('')}</tbody></table></div>` : emptyBox('tag', 'Nenhum serviço cadastrado. Ex.: Atendimento, Manutenção, Instalação.')}</div>`;
}

/* ---------- RELATÓRIOS (chefe) ---------- */
function reportRange() {
  const r = S.report; const t = today();
  if (r.period === '7') return [addDays(t, -6), t];
  if (r.period === '30') return [addDays(t, -29), t];
  if (r.period === 'mes') return [t.slice(0, 8) + '01', t];
  return [r.from || t, r.to || t];
}
function relatoriosHtml() {
  const r = S.report;
  const [from, to] = reportRange();
  const logs = db.logs.filter((l) => l.date >= from && l.date <= to && (!r.op || l.userId === r.op));
  const doneT = db.tasks.filter((t) => t.status === 'concluida' && t.doneAt && isoDate(new Date(t.doneAt)) >= from && isoDate(new Date(t.doneAt)) <= to && (!r.op || t.assignedTo === r.op));
  const reviewed = logs.filter((l) => l.status !== 'enviado');
  const approval = reviewed.length ? Math.round((logs.filter((l) => l.status === 'aprovado').length / reviewed.length) * 100) : 0;
  const people = db.users.filter((u) => (!r.op || u.id === r.op) && (u.role === 'operador' || logs.some((l) => l.userId === u.id)));
  const perUser = people.map((u) => {
    const ul = logs.filter((l) => l.userId === u.id);
    return { u, min: sumMin(ul), n: ul.length, ok: ul.filter((l) => l.status === 'aprovado').length, wait: ul.filter((l) => l.status === 'enviado').length, fix: ul.filter((l) => l.status === 'ajustar').length,
      done: doneT.filter((t) => t.assignedTo === u.id).length, late: db.tasks.filter((t) => t.assignedTo === u.id && isLate(t)).length };
  }).sort((a, b) => b.min - a.min);
  const perSvc = [...db.services, { id: '', name: 'Sem serviço', color: '#C9CEDB' }].map((s) => ({ s, min: sumMin(logs.filter((l) => (l.serviceId || '') === s.id)) })).filter((x) => x.min).sort((a, b) => b.min - a.min);
  const maxU = Math.max(1, ...perUser.map((x) => x.min));
  const maxS = Math.max(1, ...perSvc.map((x) => x.min));
  const kpi = (icon, cls, label, val) => `<div class="card kpi"><div class="kic" style="background:var(--${cls}-soft);color:var(--${cls === 'orange' ? 'accent' : cls})">${ic(icon)}</div><small>${label}</small><strong>${val}</strong></div>`;
  return `
  <div class="page-title"><div><h1>Relatórios</h1><p>${fmtDate(from)} até ${fmtDate(to)}</p></div>
    <div class="toolbar"><button class="btn" data-act="exportCsv">${ic('download')} Exportar Excel (CSV)</button><button class="btn" data-act="print">${ic('printer')} Imprimir</button></div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px"><div class="toolbar">
    <div class="seg">${[['7', '7 dias'], ['30', '30 dias'], ['mes', 'Este mês'], ['custom', 'Período']].map(([k, l]) => `<button class="${r.period === k ? 'on' : ''}" data-act="repPeriod" data-k="${k}">${l}</button>`).join('')}</div>
    ${r.period === 'custom' ? `<input type="date" class="input" style="width:auto" data-ch="repFrom" value="${r.from}"><input type="date" class="input" style="width:auto" data-ch="repTo" value="${r.to}">` : ''}
    <select class="input" style="width:auto" data-ch="repOp"><option value="">Toda a equipe</option>${db.users.map((u) => `<option value="${u.id}" ${r.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>
  </div></div>
  <div class="report-grid">
    ${kpi('clock', 'orange', 'Horas registradas', fmtMin(sumMin(logs)))}
    ${kpi('file', 'purple', 'Registros', logs.length)}
    ${kpi('checksq', 'green', 'Tarefas concluídas', doneT.length)}
    ${kpi('award', 'cyan', 'Taxa de aprovação', approval + '%')}
  </div>
  <div class="two-col" style="margin-bottom:20px">
    <div class="card"><div class="card-h"><h3>Horas por operador</h3></div>
      ${perUser.filter((x) => x.min).map((x) => `<div class="hbar"><span class="lbl">${esc(x.u.name)}</span><span class="track"><i style="width:${(x.min / maxU) * 100}%;background:${esc(x.u.color)}"></i></span><span class="v">${fmtMin(x.min)}</span></div>`).join('') || emptyBox('chart', 'Sem horas no período.')}
    </div>
    <div class="card"><div class="card-h"><h3>Horas por serviço</h3></div>
      ${perSvc.map((x) => `<div class="hbar"><span class="lbl">${esc(x.s.name)}</span><span class="track"><i style="width:${(x.min / maxS) * 100}%;background:${esc(x.s.color)}"></i></span><span class="v">${fmtMin(x.min)}</span></div>`).join('') || emptyBox('tag', 'Sem horas no período.')}
    </div>
  </div>
  <div class="card"><div class="card-h"><h3>Resumo por pessoa</h3></div>
    ${perUser.length ? `<div class="tbl-wrap"><table><thead><tr><th>Pessoa</th><th>Horas</th><th>Média/dia</th><th>Registros</th><th>Aprovados</th><th>Aguardando</th><th>Ajustar</th><th>Concluídas</th><th>Atrasadas</th></tr></thead>
    <tbody>${perUser.map((x) => {
      const days = new Set(logs.filter((l) => l.userId === x.u.id).map((l) => l.date)).size;
      return `<tr><td><div class="person">${avatar(x.u, 'sm')}<div>${esc(x.u.name)}<small>${esc(x.u.cargo || x.u.role)}</small></div></div></td>
      <td><b>${fmtMin(x.min)}</b></td><td>${days ? fmtMin(x.min / days) : '—'}</td><td>${x.n}</td><td>${x.ok}</td><td>${x.wait}</td><td>${x.fix}</td><td>${x.done}</td><td>${x.late ? `<span class="chip atrasada">${x.late}</span>` : 0}</td></tr>`;
    }).join('')}</tbody></table></div>` : emptyBox('users', 'Sem dados.')}
  </div>`;
}

/* ---------- AJUSTES ---------- */
function ajustesHtml() {
  const chefe = me.role === 'chefe';
  const st = db.settings;
  return `
  <div class="page-title"><div><h1>Ajustes</h1><p>${chefe ? 'Empresa, segurança e dados' : 'Seu perfil e o seu PIN'}</p></div></div>
  <div class="two-col">
    <div class="card">
      <div class="card-h"><h3>Meu perfil</h3></div>
      <div class="member-top" style="margin-bottom:18px">${avatar(me, 'lg')}<div><b style="font-size:16px">${esc(me.name)}</b><br><small style="color:var(--muted)">${me.role === 'chefe' ? 'Chefe' : 'Operador'}${me.cargo ? ' · ' + esc(me.cargo) : ''}</small></div></div>
      <h3 style="font-size:14px;margin-bottom:12px">Trocar meu PIN</h3>
      <div class="grid3">
        <div class="field"><label>PIN atual</label><input class="input" id="pinCur" type="password" inputmode="numeric" maxlength="4"></div>
        <div class="field"><label>Novo PIN</label><input class="input" id="pinNew" type="password" inputmode="numeric" maxlength="4"></div>
        <div class="field"><label>Repita</label><input class="input" id="pinNew2" type="password" inputmode="numeric" maxlength="4"></div>
      </div>
      <button class="btn primary" data-act="changeMyPin">${ic('key')} Salvar novo PIN</button>
    </div>
    ${chefe ? `
    <div class="card">
      <div class="card-h"><h3>Empresa e segurança</h3></div>
      <div class="field"><label>Nome da empresa / equipe</label><input class="input" id="stCompany" value="${esc(st.company)}"></div>
      <div class="grid2">
        <div class="field"><label>Meta diária por operador (horas)</label><input class="input" id="stGoal" type="number" min="1" max="24" value="${st.dailyGoal}"></div>
        <div class="field"><label>Bloquear após inatividade (min, 0 = nunca)</label><input class="input" id="stLock" type="number" min="0" max="240" value="${st.lockMinutes}"></div>
      </div>
      <button class="btn primary" data-act="saveSettings">${ic('check')} Salvar</button>
    </div>
    ${cloudCardHtml()}
    <div class="card">
      <div class="card-h"><h3>Cópia de segurança</h3></div>
      <p style="color:var(--muted);font-size:13px;margin-bottom:14px;line-height:1.6">Os dados ficam salvos <b>neste navegador</b>. Exporte uma cópia de vez em quando, e use-a para levar tudo para outro computador.</p>
      <div class="toolbar">
        <button class="btn" data-act="exportJson">${ic('download')} Exportar backup</button>
        <button class="btn" data-act="importJson">${ic('upload')} Importar backup</button>
        <input type="file" id="importFile" accept="application/json,.json" class="hidden" data-ch="importFile">
      </div>
    </div>
    <div class="card">
      <div class="card-h"><h3>Dados</h3></div>
      <p style="color:var(--muted);font-size:13px;margin-bottom:14px;line-height:1.6">Os dados de exemplo criam 4 operadores (PINs 1111, 2222, 3333 e 4444), serviços, tarefas e registros da última semana.</p>
      <div class="toolbar">
        <button class="btn" data-act="seedDemo">${ic('database')} Adicionar dados de exemplo</button>
        <button class="btn danger" data-act="wipeAll">${ic('trash')} Apagar tudo</button>
      </div>
    </div>` : `
    <div class="card">
      <div class="card-h"><h3>Como funciona</h3></div>
      <div style="font-size:13px;line-height:1.8;color:#4A5063">
        <p>1. Veja as tarefas que o chefe passou em <b>Minhas tarefas</b>. Toque em <b>Iniciar</b> e depois em <b>Concluir</b>.</p>
        <p>2. Registre tudo o que fez: use o <b>cronômetro</b> no painel ou <b>Registrar atividade</b>.</p>
        <p>3. O chefe revisa: aprova ou pede ajuste. Os pedidos de ajuste aparecem no sino 🔔.</p>
        <p>4. Ao terminar, toque em <b>Sair</b> para outra pessoa entrar.</p>
      </div>
    </div>`}
  </div>`;
}

/* ============================== MODAIS ============================== */
function openModal(html, wide = false) {
  closeModal();
  const bg = document.createElement('div');
  bg.className = 'modal-bg'; bg.id = 'modalBg';
  bg.innerHTML = `<div class="modal ${wide ? 'wide' : ''}">${html}</div>`;
  bg.addEventListener('mousedown', (e) => { if (e.target === bg) closeModal(); });
  document.body.appendChild(bg);
  const f = bg.querySelector('input:not([type=hidden]):not([type=checkbox]),textarea,select');
  if (f && window.innerWidth > 700) setTimeout(() => f.focus(), 30);
}
function closeModal() { const m = $('#modalBg'); if (m) m.remove(); if (renderLater) { renderLater = false; render(); } }
const modalHead = (t) => `<div class="modal-h"><h3>${t}</h3><button class="more" data-act="closeModal">${ic('x')}</button></div>`;
function ask(text, okLabel = 'Confirmar', danger = false) {
  return new Promise((res) => {
    openModal(`${modalHead('Confirmar')}<p style="line-height:1.6;color:#4A5063">${text}</p>
      <div class="modal-f"><button class="btn" id="askNo">Cancelar</button><button class="btn ${danger ? 'danger' : 'primary'}" id="askYes">${okLabel}</button></div>`);
    $('#askNo').onclick = () => { closeModal(); res(false); };
    $('#askYes').onclick = () => { closeModal(); res(true); };
  });
}
function toast(msg, type = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `${ic(type === 'err' ? 'alert' : 'check')} ${esc(msg)}`;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
const val = (id) => ($('#' + id)?.value ?? '').trim();

/* ---------- Tarefa ---------- */
function taskForm(t) {
  const isNew = !t;
  t = t || { title: '', desc: '', serviceId: '', assignedTo: '', priority: 'media', due: '', status: 'pendente' };
  openModal(`${modalHead(isNew ? 'Nova tarefa' : 'Editar tarefa')}
    <div class="field"><label>Título</label><input class="input" id="tTitle" value="${esc(t.title)}" placeholder="Ex.: Trocar peça do equipamento 3"></div>
    <div class="field"><label>Descrição / instruções</label><textarea class="input" id="tDesc" placeholder="Detalhes para o operador">${esc(t.desc)}</textarea></div>
    <div class="grid2">
      <div class="field"><label>Responsável</label><select class="input" id="tOp"><option value="">Sem responsável</option>${db.users.filter((u) => u.active || u.id === t.assignedTo).map((u) => `<option value="${u.id}" ${t.assignedTo === u.id ? 'selected' : ''}>${esc(u.name)}${u.role === 'chefe' ? ' (chefe)' : ''}</option>`).join('')}</select></div>
      <div class="field"><label>Serviço</label><select class="input" id="tSvc"><option value="">—</option>${db.services.map((s) => `<option value="${s.id}" ${t.serviceId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div>
    </div>
    <div class="grid3">
      <div class="field"><label>Prioridade</label><select class="input" id="tPrio">${Object.entries(PRIO_T).map(([k, l]) => `<option value="${k}" ${t.priority === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="field"><label>Prazo</label><input class="input" type="date" id="tDue" value="${t.due || ''}"></div>
      <div class="field"><label>Status</label><select class="input" id="tStatus">${Object.entries(STATUS_T).map(([k, l]) => `<option value="${k}" ${t.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    </div>
    <div class="modal-f">
      ${!isNew ? `<button class="btn danger" data-act="delTask" data-id="${t.id}" style="margin-right:auto">${ic('trash')} Excluir</button>` : ''}
      <button class="btn" data-act="closeModal">Cancelar</button>
      <button class="btn primary" data-act="saveTask" data-id="${t.id || ''}">${ic('check')} Salvar</button>
    </div>`);
}
function taskDetail(t) {
  if (me.role !== 'chefe' && t.assignedTo === me.id && !t.seen) { t.seen = true; save(); }
  const u = userById(t.assignedTo);
  const by = userById(t.createdBy);
  const chefe = me.role === 'chefe';
  const mineOrChefe = chefe || t.assignedTo === me.id;
  const logs = db.logs.filter((l) => l.taskId === t.id);
  openModal(`${modalHead(esc(t.title))}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">${statusChip(t)}<span class="chip ${t.priority}">Prioridade ${PRIO_T[t.priority].toLowerCase()}</span></div>
    ${t.desc ? `<p style="line-height:1.6;margin-bottom:14px;white-space:pre-wrap">${esc(t.desc)}</p>` : ''}
    <div class="detail-row"><span>Responsável</span><span>${u ? esc(u.name) : 'Sem responsável'}</span></div>
    <div class="detail-row"><span>Serviço</span><span>${svcLabel(t.serviceId)}</span></div>
    <div class="detail-row"><span>Prazo</span><span>${fmtDate(t.due)}</span></div>
    <div class="detail-row"><span>Criada por</span><span>${esc(by?.name || '—')} · ${fmtDate(isoDate(new Date(t.createdAt)))}</span></div>
    ${t.doneAt ? `<div class="detail-row"><span>Concluída em</span><span>${new Date(t.doneAt).toLocaleString('pt-BR')}</span></div>` : ''}
    <div class="detail-row"><span>Tempo registrado</span><span>${fmtMin(sumMin(logs))} em ${plural(logs.length, 'registro', 'registros')}</span></div>
    <h4 style="margin:18px 0 10px;font-size:14px">Comentários</h4>
    <div class="feed" style="max-height:200px;margin-bottom:10px">${(t.comments || []).map((c) => { const cu = userById(c.userId); return `<div class="feed-item">${avatar(cu, 'sm')}<div><b>${esc(cu?.name || '—')}</b> <span class="t">${ago(c.at)}</span><div>${esc(c.text)}</div></div></div>`; }).join('') || '<small style="color:var(--muted)">Nenhum comentário.</small>'}</div>
    ${mineOrChefe ? `<div style="display:flex;gap:8px"><input class="input" id="cText" placeholder="Escreva um comentário…"><button class="btn" data-act="addComment" data-id="${t.id}">${ic('msg')}</button></div>` : ''}
    <div class="modal-f">
      ${chefe ? `<button class="btn" data-act="editTask" data-id="${t.id}" style="margin-right:auto">${ic('edit')} Editar</button>` : ''}
      ${mineOrChefe && t.status === 'pendente' ? `<button class="btn" data-act="taskStatus" data-id="${t.id}" data-s="andamento">${ic('play')} Iniciar</button>` : ''}
      ${t.assignedTo === me.id && isOpen(t) ? `<button class="btn" data-act="newLog" data-task="${t.id}">${ic('file')} Registrar atividade</button>` : ''}
      ${mineOrChefe && isOpen(t) ? `<button class="btn green" data-act="taskStatus" data-id="${t.id}" data-s="concluida">${ic('check')} Concluir</button>` : ''}
      ${mineOrChefe && t.status === 'concluida' ? `<button class="btn" data-act="taskStatus" data-id="${t.id}" data-s="andamento">${ic('refresh')} Reabrir</button>` : ''}
    </div>`, true);
}

/* ---------- Registro ---------- */
function logForm(l, preset = {}) {
  const isNew = !l;
  const chefe = me.role === 'chefe';
  const now = nowTime();
  l = l || Object.assign({ date: today(), start: '', end: now, serviceId: '', taskId: '', description: '', userId: me.id }, preset);
  const owner = l.userId;
  const tasks = db.tasks.filter((t) => (t.assignedTo === owner && isOpen(t)) || t.id === l.taskId);
  openModal(`${modalHead(isNew ? 'Registrar atividade' : 'Editar registro')}
    ${chefe ? `<div class="field"><label>Operador</label><select class="input" id="lUser">${db.users.filter((u) => u.active || u.id === owner).map((u) => `<option value="${u.id}" ${owner === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select></div>` : ''}
    <div class="field"><label>O que você fez?</label><textarea class="input" id="lDesc" placeholder="Descreva o serviço realizado, materiais usados, observações…">${esc(l.description)}</textarea></div>
    <div class="grid3">
      <div class="field"><label>Data</label><input class="input" type="date" id="lDate" value="${l.date}" max="${today()}"></div>
      <div class="field"><label>Início</label><input class="input" type="time" id="lStart" value="${l.start || ''}"></div>
      <div class="field"><label>Fim</label><input class="input" type="time" id="lEnd" value="${l.end || ''}"></div>
    </div>
    <div class="grid2">
      <div class="field"><label>Serviço</label><select class="input" id="lSvc"><option value="">—</option>${db.services.map((s) => `<option value="${s.id}" ${l.serviceId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div>
      <div class="field"><label>Tarefa vinculada</label><select class="input" id="lTask"><option value="">Nenhuma</option>${tasks.map((t) => `<option value="${t.id}" ${l.taskId === t.id ? 'selected' : ''}>${esc(t.title)}</option>`).join('')}</select></div>
    </div>
    <div class="field"><label>Ou informe a duração (minutos), se não souber o horário</label><input class="input" type="number" min="1" id="lMin" placeholder="Ex.: 45" value="${l.minutes && (!l.start || l.start === l.end) ? l.minutes : ''}"></div>
    <label class="check" style="margin-bottom:8px"><input type="checkbox" id="lDone"> Marcar a tarefa vinculada como concluída</label>
    ${l.status === 'ajustar' ? `<div class="log-body"><div class="note"><b>Pedido de ajuste:</b> ${esc(l.bossNote || '')}</div></div>` : ''}
    <div class="modal-f">
      <button class="btn" data-act="closeModal">Cancelar</button>
      <button class="btn primary" data-act="saveLog" data-id="${l.id || ''}">${ic('check')} ${isNew ? 'Enviar registro' : 'Salvar'}</button>
    </div>`);
}
function reviewForm(l) {
  const u = userById(l.userId);
  openModal(`${modalHead('Revisar registro')}
    <div class="person" style="margin-bottom:14px">${avatar(u)}<div><b>${esc(u?.name || '—')}</b><small>${fmtDate(l.date)}${l.start ? ` · ${l.start}–${l.end || ''}` : ''} · ${fmtMin(l.minutes)}</small></div></div>
    <div class="detail-row"><span>Serviço</span><span>${svcLabel(l.serviceId)}</span></div>
    ${taskById(l.taskId) ? `<div class="detail-row"><span>Tarefa</span><span>${esc(taskById(l.taskId).title)}</span></div>` : ''}
    <p style="background:var(--soft);padding:14px;border-radius:12px;margin:14px 0;line-height:1.6;white-space:pre-wrap">${esc(l.description)}</p>
    <div class="field"><label>Comentário para o operador (obrigatório para pedir ajuste)</label><textarea class="input" id="rNote" placeholder="Ex.: Informe qual peça foi trocada">${esc(l.bossNote || '')}</textarea></div>
    <div class="modal-f">
      <button class="btn danger" data-act="reviewSave" data-id="${l.id}" data-s="ajustar">${ic('refresh')} Pedir ajuste</button>
      <button class="btn green" data-act="reviewSave" data-id="${l.id}" data-s="aprovado">${ic('check')} Aprovar</button>
    </div>`);
}

/* ---------- Pessoa ---------- */
function userForm(u) {
  const isNew = !u;
  u = u || { name: '', cargo: '', role: 'operador', color: COLORS[db.users.length % COLORS.length], active: true };
  openModal(`${modalHead(isNew ? 'Novo membro da equipe' : 'Editar membro')}
    <div class="field"><label>Nome</label><input class="input" id="uName" value="${esc(u.name)}" placeholder="Nome completo"></div>
    <div class="grid2">
      <div class="field"><label>Função / cargo</label><input class="input" id="uCargo" value="${esc(u.cargo || '')}" placeholder="Ex.: Técnico, Atendente"></div>
      <div class="field"><label>Perfil de acesso</label><select class="input" id="uRole"><option value="operador" ${u.role === 'operador' ? 'selected' : ''}>Operador</option><option value="chefe" ${u.role === 'chefe' ? 'selected' : ''}>Chefe</option></select></div>
    </div>
    <div class="grid2">
      <div class="field"><label>${isNew ? 'PIN (4 números)' : 'Novo PIN (deixe vazio para manter)'}</label><input class="input" id="uPin" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>
      <div class="field"><label>Repita o PIN</label><input class="input" id="uPin2" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>
    </div>
    <div class="field"><label>Cor</label><div class="colors" id="uColors">${COLORS.map((c) => `<button type="button" style="background:${c}" class="${u.color === c ? 'on' : ''}" data-act="pickColor" data-c="${c}"></button>`).join('')}</div><input type="hidden" id="uColor" value="${esc(u.color)}"></div>
    <label class="check"><input type="checkbox" id="uActive" ${u.active ? 'checked' : ''}> Ativo (pode entrar no sistema)</label>
    <p style="font-size:12px;color:var(--muted);margin-top:12px;line-height:1.5"><b>Chefe</b>: gerencia equipe, tarefas, serviços e relatórios. <b>Operador</b>: vê as próprias tarefas e registra o que fez.</p>
    <div class="modal-f">
      ${!isNew && u.id !== me.id ? `<button class="btn danger" data-act="delUser" data-id="${u.id}" style="margin-right:auto">${ic('trash')} Excluir</button>` : ''}
      <button class="btn" data-act="closeModal">Cancelar</button>
      <button class="btn primary" data-act="saveUser" data-id="${u.id || ''}">${ic('check')} Salvar</button>
    </div>`);
}
function svcForm(s) {
  const isNew = !s;
  s = s || { name: '', desc: '', color: COLORS[db.services.length % COLORS.length] };
  openModal(`${modalHead(isNew ? 'Novo serviço' : 'Editar serviço')}
    <div class="field"><label>Nome</label><input class="input" id="sName" value="${esc(s.name)}" placeholder="Ex.: Manutenção"></div>
    <div class="field"><label>Descrição</label><input class="input" id="sDesc" value="${esc(s.desc || '')}"></div>
    <div class="field"><label>Cor</label><div class="colors" id="uColors">${COLORS.map((c) => `<button type="button" style="background:${c}" class="${s.color === c ? 'on' : ''}" data-act="pickColor" data-c="${c}"></button>`).join('')}</div><input type="hidden" id="uColor" value="${esc(s.color)}"></div>
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="saveSvc" data-id="${s.id || ''}">${ic('check')} Salvar</button></div>`);
}

/* ============================== AÇÕES ============================== */
const A = {
  /* login */
  async setupCreate() {
    const company = val('suCompany'), name = val('suName'), pin = val('suPin'), pin2 = val('suPin2');
    const fail = (m) => { S.login.msg = m; const el = $('.pin-msg'); if (el) el.textContent = m; };
    if (!name) return fail('Digite o seu nome.');
    if (!validPin(pin)) return fail('O PIN precisa ter 4 números.');
    if (pin !== pin2) return fail('Os PINs não são iguais.');
    if (company) db.settings.company = company;
    const id = uid();
    db.users.push({ id, name, cargo: 'Responsável', role: 'chefe', color: COLORS[0], active: true, pinHash: await hashPin(pin, id), createdAt: Date.now() });
    addAct('criou o sistema', id);
    save();
    S.login = { step: 'pick', userId: null, pin: '', msg: '' };
    loginAs(userById(id));
  },
  pickUser(el) { S.login = { step: 'pin', userId: el.dataset.id, pin: '', msg: '' }; render(); },
  loginBack() { S.login = { step: 'pick', userId: null, pin: '', msg: '' }; render(); },
  pinKey(el) { pinInput(el.dataset.k); },

  /* navegação */
  go(el) { S.view = el.dataset.v; S.menuOpen = false; S.sideOpen = false; render(); window.scrollTo(0, 0); },
  toggleMenu() { S.menuOpen = !S.menuOpen; render(); },
  toggleSide() { S.sideOpen = !S.sideOpen; render(); },
  logout() { logout(); },
  lockNow() { const id = me.id; logout(); S.login = { step: 'pin', userId: id, pin: '', msg: '' }; render(); },
  closeModal() { closeModal(); },
  help() { helpModal(); },
  bell() { bellModal(); },
  openSearch() { searchModal(); },

  /* dashboard */
  dashMetric(el) { S.dashMetric = el.dataset.k; render(); },
  dashTab(el) { S.dashTab = el.dataset.k; render(); },
  seedDemo() { seedDemo(); },

  /* tarefas */
  taskMode(el) { S.taskMode = el.dataset.k; render(); },
  newTask() { if (me.role === 'chefe') taskForm(); },
  editTask(el) { const t = taskById(el.dataset.id); if (t && me.role === 'chefe') taskForm(t); },
  openTask(el) { const t = taskById(el.dataset.id); if (t) taskDetail(t); },
  saveTask(el) {
    const title = val('tTitle');
    if (!title) return toast('Dê um título para a tarefa', 'err');
    const data = { title, desc: val('tDesc'), assignedTo: val('tOp'), serviceId: val('tSvc'), priority: val('tPrio'), due: val('tDue'), status: val('tStatus') };
    let t = taskById(el.dataset.id);
    if (t) {
      const prevOp = t.assignedTo, prevSt = t.status;
      Object.assign(t, data);
      if (prevOp !== t.assignedTo) t.seen = false;
      if (prevSt !== t.status) applyStatusSide(t, prevSt);
      addAct(`editou a tarefa “${title}”`);
    } else {
      t = Object.assign({ id: uid(), createdBy: me.id, createdAt: Date.now(), comments: [], seen: false }, data);
      applyStatusSide(t, 'pendente');
      db.tasks.unshift(t);
      const u = userById(t.assignedTo);
      addAct(`criou a tarefa “${title}”${u ? ' para ' + u.name.split(' ')[0] : ''}`);
    }
    save(); closeModal(); render(); toast('Tarefa salva');
  },
  async delTask(el) {
    const t = taskById(el.dataset.id); if (!t) return;
    if (!(await ask(`Excluir a tarefa <b>${esc(t.title)}</b>? Os registros ligados a ela continuam salvos.`, 'Excluir', true))) return;
    db.tasks = db.tasks.filter((x) => x.id !== t.id);
    db.logs.forEach((l) => { if (l.taskId === t.id) l.taskId = ''; });
    addAct(`excluiu a tarefa “${t.title}”`);
    save(); render(); toast('Tarefa excluída');
  },
  taskStatus(el) {
    const t = taskById(el.dataset.id); if (!t) return;
    const prev = t.status; t.status = el.dataset.s; applyStatusSide(t, prev);
    addAct(`${{ andamento: prev === 'concluida' ? 'reabriu' : 'iniciou', concluida: 'concluiu' }[t.status] || 'alterou'} a tarefa “${t.title}”`);
    save(); render(); taskDetail(t);
    if (t.status === 'concluida' && t.assignedTo === me.id) toast('Tarefa concluída! Não esqueça de registrar o que fez.');
  },
  addComment(el) {
    const t = taskById(el.dataset.id); const text = val('cText'); if (!t || !text) return;
    (t.comments = t.comments || []).push({ userId: me.id, at: Date.now(), text });
    addAct(`comentou em “${t.title}”`);
    save(); render(); taskDetail(t);
  },

  /* registros */
  newLog(el) { closeModal(); logForm(null, el?.dataset?.task ? { taskId: el.dataset.task, serviceId: taskById(el.dataset.task)?.serviceId || '' } : {}); },
  editLog(el) { const l = logById(el.dataset.id); if (l) logForm(l); },
  saveLog(el) {
    const description = val('lDesc');
    if (!description) return toast('Descreva o que você fez', 'err');
    const date = val('lDate') || today();
    const start = val('lStart'), end = val('lEnd');
    let minutes = 0;
    const typed = parseInt(val('lMin'), 10) || 0;
    if (start && end) { minutes = toMin(end) - toMin(start); if (minutes < 0) minutes += 1440; if (!minutes) minutes = typed; }
    else minutes = typed;
    if (!minutes) return toast('Informe início e fim, ou a duração em minutos', 'err');
    if (minutes > 16 * 60) return toast('Duração acima de 16h. Confira os horários.', 'err');
    const chefe = me.role === 'chefe';
    const userId = chefe ? (val('lUser') || me.id) : me.id;
    const hasTimes = start && end && start !== end;
    const data = { userId, date, start: hasTimes ? start : '', end: hasTimes ? end : '', minutes, serviceId: val('lSvc'), taskId: val('lTask'), description };
    let l = logById(el.dataset.id);
    if (l) {
      if (!chefe && l.status === 'aprovado') return toast('Registro já aprovado não pode ser alterado', 'err');
      Object.assign(l, data);
      if (!chefe && l.status === 'ajustar') { l.status = 'enviado'; addAct('corrigiu um registro e reenviou'); } else addAct('editou um registro');
    } else {
      l = Object.assign({ id: uid(), createdAt: Date.now(), status: chefe ? 'aprovado' : 'enviado', reviewedBy: chefe ? me.id : '', bossNote: '' }, data);
      db.logs.push(l);
      addAct(chefe && userId !== me.id ? `lançou um registro para ${userById(userId).name.split(' ')[0]}` : `registrou ${fmtMin(minutes)} de atividade`);
    }
    const t = taskById(data.taskId);
    if (t) {
      if ($('#lDone')?.checked && isOpen(t)) { const p = t.status; t.status = 'concluida'; applyStatusSide(t, p); addAct(`concluiu a tarefa “${t.title}”`); }
      else if (t.status === 'pendente') { t.status = 'andamento'; t.startedAt = t.startedAt || Date.now(); }
    }
    save(); closeModal(); render(); toast(chefe ? 'Registro salvo' : 'Registro enviado para o chefe');
  },
  async delLog(el) {
    const l = logById(el.dataset.id); if (!l) return;
    if (!(await ask('Excluir este registro?', 'Excluir', true))) return;
    db.logs = db.logs.filter((x) => x.id !== l.id); addAct('excluiu um registro'); save(); render();
  },
  approveLog(el) {
    const l = logById(el.dataset.id); if (!l) return;
    l.status = 'aprovado'; l.reviewedBy = me.id; l.reviewedAt = Date.now();
    addAct(`aprovou um registro de ${userById(l.userId)?.name.split(' ')[0] || '—'}`); save(); render(); toast('Registro aprovado');
  },
  reviewLog(el) { const l = logById(el.dataset.id); if (l) reviewForm(l); },
  reviewSave(el) {
    const l = logById(el.dataset.id); if (!l) return;
    const note = val('rNote'); const s = el.dataset.s;
    if (s === 'ajustar' && !note) return toast('Escreva o que precisa ser ajustado', 'err');
    l.status = s; l.bossNote = note; l.reviewedBy = me.id; l.reviewedAt = Date.now();
    addAct(`${s === 'aprovado' ? 'aprovou' : 'pediu ajuste em'} um registro de ${userById(l.userId)?.name.split(' ')[0] || '—'}`);
    save(); closeModal(); render(); toast(s === 'aprovado' ? 'Registro aprovado' : 'Pedido de ajuste enviado');
  },
  async approveAll() {
    const f = S.logFilter;
    const list = db.logs.filter((l) => l.status === 'enviado' && (!f.op || l.userId === f.op) && (!f.from || l.date >= f.from) && (!f.to || l.date <= f.to));
    if (!list.length) return;
    if (!(await ask(`Aprovar ${plural(list.length, 'registro', 'registros')} aguardando revisão?`, 'Aprovar todos'))) return;
    list.forEach((l) => { l.status = 'aprovado'; l.reviewedBy = me.id; l.reviewedAt = Date.now(); });
    addAct(`aprovou ${plural(list.length, 'registro', 'registros')}`); save(); render(); toast('Registros aprovados');
  },

  /* cronômetro */
  timerStart() {
    db.timers[me.id] = { start: Date.now(), serviceId: val('tmSvc'), taskId: val('tmTask'), desc: val('tmDesc') };
    const t = taskById(val('tmTask'));
    if (t && t.status === 'pendente') { t.status = 'andamento'; t.startedAt = Date.now(); }
    addAct('iniciou o cronômetro'); save(); render();
  },
  timerStop() {
    const tm = db.timers[me.id]; if (!tm) return;
    const st = new Date(tm.start);
    const minutes = Math.max(1, Math.round((Date.now() - tm.start) / 60000));
    delete db.timers[me.id]; save(); render();
    const sameDay = isoDate(st) === today();
    logForm(null, { date: isoDate(st), start: sameDay ? `${z(st.getHours())}:${z(st.getMinutes())}` : '', end: sameDay ? nowTime() : '', minutes, serviceId: tm.serviceId, taskId: tm.taskId, description: tm.desc });
    if (!sameDay) setTimeout(() => { const m = $('#lMin'); if (m) m.value = minutes; }, 0);
  },
  async timerCancel() {
    if (!(await ask('Descartar o tempo do cronômetro?', 'Descartar', true))) return;
    delete db.timers[me.id]; save(); render();
  },

  /* equipe */
  newUser() { if (me.role === 'chefe') userForm(); },
  editUser(el) { const u = userById(el.dataset.id); if (u) userForm(u); },
  pickColor(el) { $$('#uColors button').forEach((b) => b.classList.toggle('on', b === el)); $('#uColor').value = el.dataset.c; },
  async saveUser(el) {
    const name = val('uName'); const pin = val('uPin'); const pin2 = val('uPin2');
    const role = val('uRole'); const active = $('#uActive').checked;
    let u = userById(el.dataset.id);
    if (!name) return toast('Digite o nome', 'err');
    if (!u || pin) {
      if (!validPin(pin)) return toast('O PIN precisa ter 4 números', 'err');
      if (pin !== pin2) return toast('Os PINs não são iguais', 'err');
    }
    if (u) {
      const willLoseChefe = u.role === 'chefe' && u.active && (role !== 'chefe' || !active) && activeChefes().length <= 1;
      if (willLoseChefe) return toast('É preciso ter pelo menos um chefe ativo', 'err');
      if (u.id === me.id && (!active || role !== 'chefe')) {
        if (!(await ask('Você está tirando o seu próprio acesso de chefe. Continuar? Você será desconectado.', 'Continuar', true))) return;
      }
    }
    const data = { name, cargo: val('uCargo'), role, color: val('uColor') || COLORS[0], active };
    if (u) {
      Object.assign(u, data);
      if (pin) u.pinHash = await hashPin(pin, u.id);
      addAct(`atualizou o cadastro de ${name.split(' ')[0]}`);
    } else {
      const id = uid();
      u = Object.assign({ id, createdAt: Date.now(), pinHash: await hashPin(pin, id) }, data);
      db.users.push(u);
      addAct(`cadastrou ${name.split(' ')[0]} como ${role}`);
    }
    save(); closeModal();
    if (u.id === me.id && (!u.active || u.role !== 'chefe')) { logout(); return; }
    me = userById(me.id);
    render(); toast('Cadastro salvo');
  },
  resetPin(el) {
    const u = userById(el.dataset.id); if (!u) return;
    openModal(`${modalHead('Definir PIN')}
      <div class="person" style="margin-bottom:16px">${avatar(u)}<div><b>${esc(u.name)}</b><small>${u.role === 'chefe' ? 'Chefe' : 'Operador'}</small></div></div>
      <div class="grid2"><div class="field"><label>Novo PIN (4 números)</label><input class="input" id="rpPin" type="password" inputmode="numeric" maxlength="4"></div>
      <div class="field"><label>Repita</label><input class="input" id="rpPin2" type="password" inputmode="numeric" maxlength="4"></div></div>
      <p style="font-size:12px;color:var(--muted)">Passe o novo PIN pessoalmente para ${esc(u.name.split(' ')[0])}.</p>
      <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="savePin" data-id="${u.id}">${ic('key')} Salvar PIN</button></div>`);
  },
  async savePin(el) {
    const u = userById(el.dataset.id); const p = val('rpPin');
    if (!validPin(p)) return toast('O PIN precisa ter 4 números', 'err');
    if (p !== val('rpPin2')) return toast('Os PINs não são iguais', 'err');
    u.pinHash = await hashPin(p, u.id); delete S.attempts[u.id];
    addAct(`redefiniu o PIN de ${u.name.split(' ')[0]}`); save(); closeModal(); toast('PIN atualizado');
  },
  async delUser(el) {
    const u = userById(el.dataset.id); if (!u || u.id === me.id) return;
    if (u.role === 'chefe' && u.active && activeChefes().length <= 1) return toast('É preciso ter pelo menos um chefe ativo', 'err');
    const n = db.logs.filter((l) => l.userId === u.id).length;
    if (!(await ask(`Excluir <b>${esc(u.name)}</b>?${n ? ` Os ${n} registros dessa pessoa continuam no histórico. Se preferir, apenas desative o cadastro.` : ''}`, 'Excluir', true))) return;
    db.users = db.users.filter((x) => x.id !== u.id);
    db.tasks.forEach((t) => { if (t.assignedTo === u.id) t.assignedTo = ''; });
    delete db.timers[u.id];
    addAct(`excluiu o cadastro de ${u.name.split(' ')[0]}`); save(); render(); toast('Cadastro excluído');
  },
  viewUser(el) { S.logFilter.op = el.dataset.id; S.logFilter.status = ''; S.view = 'registros'; render(); },
  teamRole(el) { S.teamFilter.role = el.dataset.k; render(); },

  /* serviços */
  newSvc() { svcForm(); },
  editSvc(el) { const s = svcById(el.dataset.id); if (s) svcForm(s); },
  saveSvc(el) {
    const name = val('sName'); if (!name) return toast('Digite o nome do serviço', 'err');
    const data = { name, desc: val('sDesc'), color: val('uColor') || COLORS[0] };
    const s = svcById(el.dataset.id);
    if (s) Object.assign(s, data); else db.services.push(Object.assign({ id: uid() }, data));
    addAct(`${s ? 'editou' : 'criou'} o serviço “${name}”`); save(); closeModal(); render(); toast('Serviço salvo');
  },
  async delSvc(el) {
    const s = svcById(el.dataset.id); if (!s) return;
    if (!(await ask(`Excluir o serviço <b>${esc(s.name)}</b>? Tarefas e registros ficam sem serviço.`, 'Excluir', true))) return;
    db.services = db.services.filter((x) => x.id !== s.id);
    db.tasks.forEach((t) => { if (t.serviceId === s.id) t.serviceId = ''; });
    db.logs.forEach((l) => { if (l.serviceId === s.id) l.serviceId = ''; });
    save(); render();
  },

  /* relatórios */
  repPeriod(el) { S.report.period = el.dataset.k; render(); },
  exportCsv() {
    const [from, to] = reportRange();
    const r = S.report;
    const rows = [['Data', 'Pessoa', 'Início', 'Fim', 'Minutos', 'Horas', 'Serviço', 'Tarefa', 'Descrição', 'Status', 'Comentário do chefe']];
    db.logs.filter((l) => l.date >= from && l.date <= to && (!r.op || l.userId === r.op)).sort((a, b) => a.date.localeCompare(b.date))
      .forEach((l) => rows.push([fmtDate(l.date), userById(l.userId)?.name || '', l.start, l.end, l.minutes, (l.minutes / 60).toFixed(2).replace('.', ','), svcById(l.serviceId)?.name || '', taskById(l.taskId)?.title || '', l.description, LOG_T[l.status], l.bossNote || '']));
    const csv = '﻿' + rows.map((row) => row.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
    download(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `registros_${from}_a_${to}.csv`);
  },
  print() { window.print(); },

  /* ajustes */
  async changeMyPin() {
    const cur = val('pinCur'), p = val('pinNew'), p2 = val('pinNew2');
    if ((await hashPin(cur, me.id)) !== me.pinHash) return toast('PIN atual incorreto', 'err');
    if (!validPin(p)) return toast('O novo PIN precisa ter 4 números', 'err');
    if (p !== p2) return toast('Os PINs não são iguais', 'err');
    me.pinHash = await hashPin(p, me.id); addAct('trocou o próprio PIN'); save(); render(); toast('PIN alterado');
  },
  saveSettings() {
    db.settings.company = val('stCompany') || 'Minha Empresa';
    db.settings.dailyGoal = Math.min(24, Math.max(1, parseFloat(val('stGoal')) || 8));
    db.settings.lockMinutes = Math.min(240, Math.max(0, parseInt(val('stLock'), 10) || 0));
    save(); render(); toast('Ajustes salvos');
  },
  exportJson() { download(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }), `backup_gestao_${today()}.json`); },
  importJson() { $('#importFile').click(); },
  async wipeAll() {
    if (!(await ask(`Apagar <b>todos</b> os dados (equipe, tarefas, registros)?${cloud ? ' Isso apaga também no banco online, <b>em todos os celulares</b>.' : ''} Isso não pode ser desfeito. Exporte um backup antes.`, 'Apagar tudo', true))) return;
    db = emptyDb(); save(); if (cloud) { await cloudPush(); disconnectCloud(); } localStorage.removeItem(SKEY); me = null; S.login = { step: 'setup', userId: null, pin: '', msg: '' }; render();
  },
};

/* ---------- mudanças de campos ---------- */
const C = {
  taskOp(el) { S.taskFilter.op = el.value; render(); },
  taskSvc(el) { S.taskFilter.svc = el.value; render(); },
  taskPrio(el) { S.taskFilter.prio = el.value; render(); },
  logOp(el) { S.logFilter.op = el.value; render(); },
  logStatus(el) { S.logFilter.status = el.value; render(); },
  logFrom(el) { S.logFilter.from = el.value; render(); },
  logTo(el) { S.logFilter.to = el.value; render(); },
  repFrom(el) { S.report.from = el.value; render(); },
  repTo(el) { S.report.to = el.value; render(); },
  repOp(el) { S.report.op = el.value; render(); },
  importFile(el) {
    const f = el.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = async () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || !Array.isArray(d.users) || !d.users.some((u) => u.role === 'chefe')) throw new Error('arquivo inválido');
        if (!(await ask(`Substituir os dados atuais pelo backup (${plural(d.users.length, 'pessoa', 'pessoas')}, ${plural((d.logs || []).length, 'registro', 'registros')})?`, 'Importar', true))) return;
        db = Object.assign(emptyDb(), d, { settings: Object.assign(emptyDb().settings, d.settings) });
        save(); logout(); toast('Backup importado. Entre com o seu PIN.');
      } catch (e) { toast('Arquivo de backup inválido', 'err'); }
    };
    rd.readAsText(f);
  },
};
const I = {
  taskQ(el) { S.taskFilter.q = el.value; render(); },
  teamQ(el) { S.teamFilter.q = el.value; render(); },
};

function applyStatusSide(t, prev) {
  if (t.status === 'andamento' && !t.startedAt) t.startedAt = Date.now();
  if (t.status === 'concluida' && prev !== 'concluida') t.doneAt = Date.now();
  if (t.status !== 'concluida') t.doneAt = null;
}
function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- PIN / sessão ---------- */
async function pinInput(k) {
  const L = S.login;
  if (L.step !== 'pin' || L.busy) return;
  const lock = S.attempts[L.userId];
  if (lock && lock.until > Date.now()) { render(); return; }
  if (k === 'del') L.pin = L.pin.slice(0, -1);
  else if (k === 'ok') { /* tenta abaixo */ } else if (/^\d$/.test(k) && L.pin.length < 4) L.pin += k;
  L.msg = '';
  updatePinDots();
  if (L.pin.length === 4) {
    L.busy = true;
    const u = userById(L.userId);
    const ok = u && (await hashPin(L.pin, u.id)) === u.pinHash;
    L.busy = false;
    if (ok) { delete S.attempts[u.id]; loginAs(u); return; }
    const a = S.attempts[L.userId] = S.attempts[L.userId] || { count: 0, until: 0 };
    a.count++;
    if (a.count >= 5) { a.until = Date.now() + 30000; a.count = 0; L.msg = ''; }
    else L.msg = `PIN incorreto. ${5 - a.count} tentativa(s) restante(s).`;
    L.pin = '';
    render();
    const dots = $('#pinDots'); if (dots) { dots.classList.add('shake'); }
  }
}
function updatePinDots() {
  const dots = $$('#pinDots i'); dots.forEach((d, i) => d.classList.toggle('on', i < S.login.pin.length));
  const m = $('#pinMsg'); if (m) m.textContent = S.login.msg;
}
function loginAs(u) {
  me = u; u.lastLogin = Date.now();
  addAct('entrou no sistema', u.id); save();
  S.view = defaultView(); S.menuOpen = false; lastActivity = Date.now(); touchSession();
  S.logFilter = { op: '', status: '', from: addDays(today(), -6), to: today() };
  S.taskFilter = { q: '', op: '', svc: '', prio: '' };
  render();
  toast(`Bem-vindo(a), ${u.name.split(' ')[0]}!`);
}
function logout() {
  closeModal();
  me = null; localStorage.removeItem(SKEY);
  S.login = { step: 'pick', userId: null, pin: '', msg: '' }; S.menuOpen = false; S.sideOpen = false;
  render();
}

/* ---------- modais extras ---------- */
function bellModal() {
  let items = [];
  if (me.role === 'chefe') {
    db.logs.filter((l) => l.status === 'enviado').forEach((l) => items.push({ ic: 'file', t: `${userById(l.userId)?.name || '—'} enviou um registro (${fmtMin(l.minutes)})`, s: fmtDate(l.date), act: `data-act="reviewLog" data-id="${l.id}"` }));
    db.tasks.filter(isLate).forEach((t) => items.push({ ic: 'alert', t: `Tarefa atrasada: ${t.title}`, s: `prazo ${fmtDate(t.due)}`, act: `data-act="openTask" data-id="${t.id}"` }));
  } else {
    db.logs.filter((l) => l.userId === me.id && l.status === 'ajustar').forEach((l) => items.push({ ic: 'refresh', t: `Ajuste pedido: ${l.bossNote}`, s: fmtDate(l.date), act: `data-act="editLog" data-id="${l.id}"` }));
    db.tasks.filter((t) => t.assignedTo === me.id && t.status === 'pendente' && !t.seen).forEach((t) => items.push({ ic: 'clipboard', t: `Nova tarefa: ${t.title}`, s: t.due ? 'prazo ' + fmtDate(t.due) : 'sem prazo', act: `data-act="openTask" data-id="${t.id}"` }));
    db.tasks.filter((t) => t.assignedTo === me.id && isLate(t)).forEach((t) => items.push({ ic: 'alert', t: `Atrasada: ${t.title}`, s: 'prazo ' + fmtDate(t.due), act: `data-act="openTask" data-id="${t.id}"` }));
  }
  openModal(`${modalHead('Avisos')}
    ${items.length ? items.map((x) => `<div class="log-item" style="cursor:pointer" ${x.act}><div class="stat-ic" style="background:var(--accent-soft);color:var(--accent);width:36px;height:36px;border-radius:50%;display:grid;place-items:center;flex-shrink:0">${ic(x.ic)}</div><div class="log-body"><p>${esc(x.t)}</p><small style="color:var(--muted)">${x.s}</small></div></div>`).join('') : emptyBox('bell', 'Nenhum aviso. Tudo em dia!')}`);
}
function searchModal() {
  openModal(`${modalHead('Buscar')}<div class="search">${ic('search')}<input class="input" id="gSearch" placeholder="Tarefas, registros, pessoas…" style="width:100%"></div><div id="gResults" style="margin-top:12px"></div>`);
  const inp = $('#gSearch'); inp.focus();
  inp.addEventListener('input', () => {
    const q = inp.value.trim().toLowerCase();
    const out = $('#gResults');
    if (q.length < 2) { out.innerHTML = ''; return; }
    const chefe = me.role === 'chefe';
    const tasks = db.tasks.filter((t) => (chefe || t.assignedTo === me.id) && (t.title + ' ' + (t.desc || '')).toLowerCase().includes(q)).slice(0, 8);
    const logs = db.logs.filter((l) => (chefe || l.userId === me.id) && l.description.toLowerCase().includes(q)).slice(0, 8);
    const people = chefe ? db.users.filter((u) => u.name.toLowerCase().includes(q)).slice(0, 5) : [];
    out.innerHTML = [
      ...people.map((u) => `<div class="log-item" style="cursor:pointer" data-act="editUser" data-id="${u.id}">${avatar(u, 'sm')}<div class="log-body"><p><b>${esc(u.name)}</b></p><small style="color:var(--muted)">${u.role}</small></div></div>`),
      ...tasks.map((t) => `<div class="log-item" style="cursor:pointer" data-act="openTask" data-id="${t.id}"><div class="stat-ic" style="color:var(--accent)">${ic('clipboard')}</div><div class="log-body"><p><b>${esc(t.title)}</b></p><small style="color:var(--muted)">Tarefa · ${STATUS_T[t.status]}</small></div></div>`),
      ...logs.map((l) => `<div class="log-item" style="cursor:pointer" data-act="${chefe ? 'reviewLog' : 'editLog'}" data-id="${l.id}"><div class="stat-ic" style="color:var(--purple)">${ic('file')}</div><div class="log-body"><p>${esc(l.description.slice(0, 80))}</p><small style="color:var(--muted)">Registro · ${esc(userById(l.userId)?.name || '')} · ${fmtDate(l.date)}</small></div></div>`),
    ].join('') || emptyBox('search', 'Nada encontrado.');
  });
}
function helpModal() {
  openModal(`${modalHead('Como usar')}
    <div style="font-size:13px;line-height:1.8;color:#4A5063">
      <p><b>Entrar:</b> escolha o seu nome e digite o PIN de 4 números. Errou 5 vezes? Aguarde 30 segundos.</p>
      <p><b>Chefe:</b> cadastra a equipe em <b>Equipe</b> (cada um com o seu PIN), cria os <b>Serviços</b>, distribui <b>Tarefas</b>, revisa os <b>Registros</b> (aprovar ou pedir ajuste) e acompanha os <b>Relatórios</b>.</p>
      <p><b>Operador:</b> vê as tarefas recebidas, inicia e conclui cada uma, e registra o que fez, pelo cronômetro ou manualmente.</p>
      <p><b>Segurança:</b> a tela bloqueia sozinha depois de ${db.settings.lockMinutes || '—'} minutos sem uso. Ao terminar, toque em <b>Sair</b>.</p>
      <p><b>Dados:</b> ficam salvos neste navegador. O chefe pode exportar um backup em Ajustes.</p>
    </div>`);
}

/* ---------- Dados de exemplo ---------- */
async function seedDemo() {
  if (!(await ask('Adicionar operadores, serviços, tarefas e registros de exemplo? Os seus dados atuais são mantidos.', 'Adicionar'))) return;
  const svc = [['Atendimento', '#19A7D6'], ['Manutenção', '#F2522E'], ['Instalação', '#2DBE4E'], ['Suporte técnico', '#B44CEB'], ['Administrativo', '#E8A317']].map(([name, color]) => {
    const ex = db.services.find((s) => s.name === name); if (ex) return ex;
    const s = { id: uid(), name, color, desc: '' }; db.services.push(s); return s;
  });
  const people = [['Ana Souza', 'Técnica', '1111', '#B44CEB'], ['Bruno Lima', 'Técnico', '2222', '#19A7D6'], ['Carla Mendes', 'Atendente', '3333', '#2DBE4E'], ['Diego Rocha', 'Instalador', '4444', '#E8A317']];
  const ops = [];
  for (const [name, cargo, pin, color] of people) {
    let u = db.users.find((x) => x.name === name);
    if (!u) { const id = uid(); u = { id, name, cargo, role: 'operador', color, active: true, createdAt: Date.now(), pinHash: await hashPin(pin, id) }; db.users.push(u); }
    ops.push(u);
  }
  const t = today();
  const tasks = [
    ['Revisar equipamento da linha 2', 'Verificar correias e lubrificação.', 1, 0, 'alta', 1, 'pendente'],
    ['Atender cliente Mercado Bom Preço', 'Ligar e agendar visita técnica.', 0, 2, 'media', 0, 'andamento'],
    ['Instalar ponto de rede na sala 4', '', 2, 3, 'media', 3, 'pendente'],
    ['Atualizar planilha de estoque', 'Conferir entradas da semana.', 4, 2, 'baixa', -2, 'pendente'],
    ['Trocar filtro do compressor', '', 1, 1, 'alta', -1, 'andamento'],
    ['Suporte remoto: impressora fiscal', 'Cliente relatou erro 32.', 3, 0, 'alta', 0, 'concluida'],
    ['Instalação de câmeras: loja centro', '4 câmeras + DVR.', 2, 3, 'alta', 5, 'pendente'],
    ['Organizar ferramentas do almoxarifado', '', 4, 1, 'baixa', 4, 'concluida'],
    ['Retorno ao cliente: orçamento', '', 0, 2, 'media', 2, 'pendente'],
  ];
  tasks.forEach(([title, desc, s, o, priority, due, status], i) => {
    const task = { id: uid(), title, desc, serviceId: svc[s].id, assignedTo: ops[o].id, priority, due: addDays(t, due), status, createdBy: me.id, createdAt: Date.now() - (i + 2) * 86400000, comments: [], seen: false };
    if (status !== 'pendente') task.startedAt = Date.now() - 86400000;
    if (status === 'concluida') task.doneAt = Date.now() - (i % 3) * 86400000;
    db.tasks.push(task);
  });
  const descs = ['Atendimento ao cliente por telefone e registro do chamado', 'Manutenção preventiva no equipamento, troca de peças desgastadas', 'Instalação e testes finais, cliente orientado', 'Suporte remoto, problema resolvido', 'Organização de estoque e conferência de notas', 'Visita técnica, diagnóstico feito e orçamento enviado'];
  let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let d = 6; d >= 0; d--) {
    const date = addDays(t, -d);
    const dow = parseISO(date).getDay();
    if (dow === 0) continue;
    ops.forEach((u, oi) => {
      let start = 8 * 60 + Math.floor(rnd() * 3) * 15;
      const n = 2 + Math.floor(rnd() * 3);
      for (let k = 0; k < n; k++) {
        const dur = 45 + Math.floor(rnd() * 8) * 15;
        const end = start + dur;
        const si = Math.floor(rnd() * svc.length);
        const status = d > 1 ? (rnd() > 0.15 ? 'aprovado' : 'ajustar') : 'enviado';
        db.logs.push({ id: uid(), userId: u.id, date, start: `${z(Math.floor(start / 60))}:${z(start % 60)}`, end: `${z(Math.floor(end / 60))}:${z(end % 60)}`, minutes: dur, serviceId: svc[si].id, taskId: '', description: descs[(si + oi + k) % descs.length], status, bossNote: status === 'ajustar' ? 'Informe o nome do cliente e o número do chamado.' : '', reviewedBy: status === 'enviado' ? '' : me.id, createdAt: Date.now() });
        start = end + 15 + Math.floor(rnd() * 3) * 15;
        if (start > 17 * 60) break;
      }
    });
  }
  addAct('adicionou dados de exemplo');
  save(); render(); toast('Dados de exemplo adicionados');
}


/* ============================== BANCO ONLINE (Supabase) ==============================
   Cada item (pessoa, tarefa, registro…) vira uma linha no banco. Ao salvar, o app compara
   com a última versão conhecida e envia só o que mudou. A cada poucos segundos busca o que
   os outros celulares mudaram. Sem internet, guarda as mudanças e envia depois. */
const CKEY = 'gestao.cloud', SHKEY = 'gestao.shadow', PKEY = 'gestao.pending';
const COLL = { user: 'users', service: 'services', task: 'tasks', log: 'logs', act: 'activity' };
const SQL_URL = 'supabase.sql';
const jget = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
let cloud = jget(CKEY, null);            // { u: url, k: chave, w: código da equipe, since }
let shadow = jget(SHKEY, {});            // chave -> JSON da última versão sincronizada
let pending = jget(PKEY, {});            // chave -> linha esperando envio
let pushing = false, pulling = false, pushTimer = null;
S.cloud = cloud ? 'sync' : 'off';
S.cloudErr = '';

function persistCloud() {
  try {
    if (cloud) localStorage.setItem(CKEY, JSON.stringify(cloud)); else localStorage.removeItem(CKEY);
    localStorage.setItem(SHKEY, JSON.stringify(shadow));
    localStorage.setItem(PKEY, JSON.stringify(pending));
  } catch (e) { console.error(e); }
}
function toRecords(d) {
  const m = new Map();
  for (const [kind, coll] of Object.entries(COLL)) (d[coll] || []).forEach((x) => { if (x && x.id) m.set(kind + ':' + x.id, { kind, id: x.id, data: x }); });
  m.set('setting:main', { kind: 'setting', id: 'main', data: d.settings });
  Object.entries(d.timers || {}).forEach(([id, t]) => m.set('timer:' + id, { kind: 'timer', id, data: t }));
  return m;
}
function cloudDiff() {
  if (!cloud) return;
  const recs = toRecords(db);
  let n = 0;
  for (const [k, r] of recs) {
    const j = JSON.stringify(r.data);
    if (shadow[k] !== j) { pending[k] = { kind: r.kind, id: r.id, data: r.data, deleted: false }; shadow[k] = j; n++; }
  }
  for (const k of Object.keys(shadow)) {
    if (!recs.has(k)) { const i = k.indexOf(':'); pending[k] = { kind: k.slice(0, i), id: k.slice(i + 1), data: null, deleted: true }; delete shadow[k]; n++; }
  }
  if (n) { persistCloud(); schedulePush(); }
}
function schedulePush(ms = 400) { clearTimeout(pushTimer); pushTimer = setTimeout(cloudPush, ms); }
async function rpc(fn, body, cfg = cloud) {
  const headers = { 'Content-Type': 'application/json', apikey: cfg.k };
  if (!cfg.k.startsWith('sb_')) headers.Authorization = 'Bearer ' + cfg.k;
  const r = await fetch(cfg.u + '/rest/v1/rpc/' + fn, { method: 'POST', headers, body: JSON.stringify(body) });
  const txt = await r.text();
  if (!r.ok) {
    let msg = txt; try { const j = JSON.parse(txt); msg = j.message || j.msg || j.error || txt; } catch (e) { /* texto */ }
    const err = new Error(String(msg).slice(0, 200)); err.status = r.status; throw err;
  }
  return txt ? JSON.parse(txt) : null;
}
function setCloud(st, err = '') {
  const changed = S.cloud !== st || S.cloudErr !== err;
  S.cloud = st; S.cloudErr = err;
  if (changed) { const el = $('#cloudBadge'); if (el) el.outerHTML = cloudBadge(); }
}
async function cloudPush() {
  if (!cloud || pushing) return;
  const keys = Object.keys(pending);
  if (!keys.length) return;
  pushing = true; setCloud('sync');
  try {
    for (let i = 0; i < keys.length; i += 300) {
      const part = keys.slice(i, i + 300);
      const sent = part.map((k) => pending[k]);
      await rpc('gestao_push', { p_ws: cloud.w, p_rows: sent });
      part.forEach((k, j) => { if (pending[k] === sent[j]) delete pending[k]; });
      persistCloud();
    }
    setCloud('ok');
  } catch (e) {
    setCloud(navigator.onLine === false ? 'offline' : 'err', e.message);
  } finally {
    pushing = false;
    if (Object.keys(pending).length && S.cloud === 'ok') schedulePush(50);
  }
}
function applyRecord(row) {
  const { kind, id, data, deleted } = row;
  if (COLL[kind]) {
    const name = COLL[kind];
    const arr = db[name] = db[name] || [];
    const i = arr.findIndex((x) => x.id === id);
    if (deleted) { if (i >= 0) arr.splice(i, 1); } else if (i >= 0) arr[i] = data; else arr.push(data);
  } else if (kind === 'setting') {
    if (!deleted && data) db.settings = Object.assign(emptyDb().settings, data);
  } else if (kind === 'timer') {
    if (deleted || !data) delete db.timers[id]; else db.timers[id] = data;
  }
}
function applyRows(rows) {
  let changed = false;
  for (const row of rows) {
    const k = row.kind + ':' + row.id;
    if (pending[k]) continue; // mudança local ainda não enviada vence
    if (row.deleted) {
      if (k in shadow) { applyRecord(row); delete shadow[k]; changed = true; }
    } else {
      const j = JSON.stringify(row.data);
      if (shadow[k] !== j) { applyRecord(row); shadow[k] = j; changed = true; }
    }
  }
  if (changed) {
    db.tasks.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    db.activity.sort((a, b) => b.at - a.at);
  }
  return changed;
}
async function cloudPull() {
  if (!cloud || pulling) return;
  pulling = true;
  if (S.cloud !== 'ok') setCloud('sync');
  try {
    // volta 60s para não perder gravações que terminaram fora de ordem
    const since = cloud.since ? new Date(new Date(cloud.since).getTime() - 60000).toISOString() : '1970-01-01T00:00:00Z';
    const rows = await rpc('gestao_pull', { p_ws: cloud.w, p_since: since }) || [];
    let max = cloud.since;
    rows.forEach((r) => { if (!max || r.updated_at > max) max = r.updated_at; });
    cloud.since = max;
    const changed = applyRows(rows);
    if (changed) {
      try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* cheio */ }
      afterRemoteChange();
    }
    persistCloud();
    setCloud(Object.keys(pending).length ? 'sync' : 'ok');
    if (Object.keys(pending).length) schedulePush(50);
  } catch (e) {
    setCloud(navigator.onLine === false ? 'offline' : 'err', e.message);
  } finally { pulling = false; }
}
function afterRemoteChange() {
  if (me) { me = userById(me.id); if (!me || !me.active) { logout(); toast('Seu acesso foi alterado pelo chefe', 'err'); return; } }
  const a = document.activeElement;
  const typing = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.closest('#root');
  if ($('#modalBg') || typing) renderLater = true; else render();
}
const newWorkspace = () => { const b = new Uint8Array(24); crypto.getRandomValues(b); return [...b].map((x) => x.toString(16).padStart(2, '0')).join(''); };
function normUrl(u) {
  u = (u || '').trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
  if (u && !/^https?:\/\//.test(u)) u = 'https://' + u;
  return u;
}
const b64e = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
const joinCode = () => cloud ? b64e(JSON.stringify({ u: cloud.u, k: cloud.k, w: cloud.w, n: db.settings.company })) : '';
const joinLink = () => location.origin + location.pathname + '#conectar=' + joinCode();
function parseJoin(text) {
  text = (text || '').trim();
  const m = text.match(/conectar=([A-Za-z0-9_-]+)/);
  const code = m ? m[1] : text;
  try { const o = JSON.parse(b64d(code)); if (o.u && o.k && o.w) return o; } catch (e) { /* inválido */ }
  return null;
}
function friendlyErr(e) {
  const m = String(e && e.message || e);
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'Sem conexão com o banco. Confira o endereço (URL) e a internet.';
  if (e && e.status === 404 || /gestao_pull|gestao_push|function|schema cache/i.test(m)) return 'O banco ainda não foi preparado. Rode o código SQL no Supabase (passo 2).';
  if (e && (e.status === 401 || e.status === 403) || /api key|apikey|JWT/i.test(m)) return 'Chave inválida. Copie a chave "anon" ou "publishable" do projeto.';
  return m;
}
async function connectCloud(url, key) {
  const cfg = { u: normUrl(url), k: (key || '').trim(), w: newWorkspace(), since: null };
  if (!/^https?:\/\/[^/]+$/.test(cfg.u)) throw new Error('Endereço inválido. Ex.: https://abcdxyz.supabase.co');
  if (!cfg.k) throw new Error('Cole a chave do projeto.');
  await rpc('gestao_pull', { p_ws: cfg.w, p_since: new Date().toISOString() }, cfg); // testa
  cloud = cfg; shadow = {}; pending = {};
  cloudDiff();                // marca tudo para envio
  await cloudPush();
  if (S.cloud === 'err') throw new Error(S.cloudErr);
  await cloudPull();
}
async function joinCloud(o) {
  const cfg = { u: normUrl(o.u), k: o.k, w: o.w, since: null };
  const rows = await rpc('gestao_pull', { p_ws: cfg.w, p_since: '1970-01-01T00:00:00Z' }, cfg);
  if (!rows || !rows.some((r) => r.kind === 'user' && !r.deleted)) throw new Error('Nenhuma equipe encontrada com este código.');
  db = emptyDb(); cloud = cfg; shadow = {}; pending = {};
  let max = null; rows.forEach((r) => { if (!max || r.updated_at > max) max = r.updated_at; });
  cloud.since = max;
  applyRows(rows);
  localStorage.setItem(KEY, JSON.stringify(db));
  persistCloud();
  me = null; localStorage.removeItem(SKEY);
  S.login = { step: 'pick', userId: null, pin: '', msg: '' };
  setCloud('ok');
  render();
}
function disconnectCloud() {
  cloud = null; shadow = {}; pending = {}; persistCloud(); setCloud('off');
}
function cloudBadge() {
  const map = {
    off: ['cloudoff', '#8A90A2', 'Só neste aparelho'],
    ok: ['cloud', '#2DBE4E', 'Sincronizado'],
    sync: ['refresh', '#19A7D6', 'Sincronizando…'],
    offline: ['cloudoff', '#E8A317', 'Sem internet: as mudanças serão enviadas depois'],
    err: ['alert', '#F2522E', 'Erro no banco online: ' + S.cloudErr],
  };
  const [i, c, t] = map[S.cloud] || map.off;
  return `<button class="icon-btn" id="cloudBadge" data-act="cloudInfo" title="${esc(t)}" style="color:${c}">${ic(i)}</button>`;
}
function cloudCardHtml() {
  if (cloud) {
    const link = joinLink();
    return `<div class="card">
      <div class="card-h"><h3>Banco online · vários celulares</h3><span class="chip ${S.cloud === 'ok' ? 'aprovado' : S.cloud === 'err' ? 'ajustar' : 'enviado'}">${{ ok: 'Conectado', sync: 'Sincronizando', offline: 'Sem internet', err: 'Erro' }[S.cloud] || 'Conectado'}</span></div>
      ${S.cloud === 'err' ? `<div class="log-body"><div class="note" style="margin:0 0 12px">${esc(friendlyErr({ message: S.cloudErr }))}</div></div>` : ''}
      <p style="color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:12px">Para usar em outro celular ou computador, abra este <b>link de conexão</b> nele (uma vez só). Depois cada pessoa entra com o próprio PIN.</p>
      <div style="display:flex;gap:8px;margin-bottom:12px"><input class="input" id="joinLinkInp" readonly value="${esc(link)}"><button class="btn" data-act="copyJoin">${ic('copy')} Copiar</button></div>
      <div class="toolbar">
        ${navigator.share ? `<button class="btn primary" data-act="shareJoin">${ic('share')} Enviar link</button>` : ''}
        <button class="btn" data-act="syncNow">${ic('refresh')} Sincronizar agora</button>
        <button class="btn danger" data-act="cloudDisconnect">${ic('cloudoff')} Desconectar este aparelho</button>
      </div>
      <p style="font-size:12px;color:var(--muted);margin-top:12px;line-height:1.5">⚠️ Quem tiver o link pode ver os dados da equipe: envie só para a sua equipe.</p>
    </div>`;
  }
  return `<div class="card">
    <div class="card-h"><h3>Banco online · vários celulares</h3><span class="chip inativo">Desligado</span></div>
    <p style="color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:12px">Hoje os dados ficam só neste aparelho. Ligue o banco online <b>gratuito</b> (Supabase) para todos usarem ao mesmo tempo, cada um no seu celular.</p>
    <ol style="font-size:13px;line-height:1.9;padding-left:18px;margin-bottom:14px;color:#4A5063">
      <li>Crie uma conta grátis em <a href="https://supabase.com/dashboard/sign-up" target="_blank" rel="noopener" style="color:var(--accent)">supabase.com</a> e clique em <b>New project</b>.</li>
      <li>No projeto, abra <b>SQL Editor</b>, cole o código e clique em <b>Run</b>. <button class="btn sm" data-act="copySql">${ic('copy')} Copiar código SQL</button></li>
      <li>Em <b>Project Settings › API</b> (ou <b>Connect</b>), copie a <b>Project URL</b> e a chave <b>anon</b> / <b>publishable</b>, e cole abaixo.</li>
    </ol>
    <div class="field"><label>Project URL</label><input class="input" id="cuUrl" placeholder="https://abcdxyz.supabase.co"></div>
    <div class="field"><label>Chave anon / publishable</label><input class="input" id="cuKey" placeholder="eyJhbGciOi… ou sb_publishable_…"></div>
    <div class="pin-msg" id="cuMsg" style="text-align:left"></div>
    <button class="btn primary" data-act="cloudConnect">${ic('cloud')} Conectar e enviar os dados</button>
  </div>`;
}
function joinModal(prefill = '') {
  openModal(`${modalHead('Conectar este aparelho')}
    <p style="color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:12px">Cole o <b>link de conexão</b> que o chefe enviou (ele fica em Ajustes › Banco online).</p>
    <textarea class="input" id="joinText" placeholder="https://…#conectar=…">${esc(prefill)}</textarea>
    <div class="pin-msg" id="joinMsg" style="text-align:left;margin-top:8px"></div>
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="joinGo">${ic('cloud')} Conectar</button></div>`);
}
async function handleJoinHash() {
  const m = location.hash.match(/conectar=([A-Za-z0-9_-]+)/);
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  const o = parseJoin(m[1]);
  if (!o) { toast('Link de conexão inválido', 'err'); return; }
  if (cloud && cloud.w === o.w) { toast('Este aparelho já está conectado a esta equipe'); return; }
  const hasData = db.users.length > 0;
  if (!(await ask(`Conectar este aparelho à equipe <b>${esc(o.n || '')}</b>?${hasData ? '<br><br>Os dados que estão só neste aparelho serão <b>substituídos</b> pelos da equipe.' : ''}`, 'Conectar', hasData))) return;
  try { await joinCloud(o); toast('Aparelho conectado! Escolha o seu nome e digite o seu PIN.'); }
  catch (e) { toast(friendlyErr(e), 'err'); }
}
Object.assign(A, {
  cloudInfo() { if (me && me.role === 'chefe') { S.view = 'ajustes'; render(); } else toast(S.cloud === 'off' ? 'Os dados estão só neste aparelho' : S.cloud === 'ok' ? 'Sincronizado com a equipe' : S.cloud === 'err' ? friendlyErr({ message: S.cloudErr }) : 'Sincronizando…', S.cloud === 'err' ? 'err' : ''); },
  async cloudConnect(el) {
    const msg = $('#cuMsg');
    el.disabled = true; msg.textContent = 'Conectando…'; msg.style.color = 'var(--muted)';
    try { await connectCloud(val('cuUrl'), val('cuKey')); render(); toast('Banco online conectado! Envie o link para a equipe.'); }
    catch (e) { cloud = null; persistCloud(); setCloud('off'); msg.style.color = ''; msg.textContent = friendlyErr(e); el.disabled = false; }
  },
  async copySql() {
    try { const sql = await (await fetch(SQL_URL)).text(); await copyText(sql); toast('Código SQL copiado. Cole no SQL Editor do Supabase.'); }
    catch (e) { toast('Abra o arquivo supabase.sql para copiar', 'err'); }
  },
  async copyJoin() { await copyText(joinLink()); toast('Link copiado'); },
  async shareJoin() { try { await navigator.share({ title: db.settings.company, text: 'Link para conectar o seu celular à equipe:', url: joinLink() }); } catch (e) { /* cancelou */ } },
  async syncNow() { cloudDiff(); await cloudPush(); await cloudPull(); render(); toast(S.cloud === 'ok' ? 'Tudo sincronizado' : friendlyErr({ message: S.cloudErr }), S.cloud === 'ok' ? '' : 'err'); },
  async cloudDisconnect() {
    if (!(await ask('Desconectar este aparelho do banco online? Os dados continuam no banco e neste aparelho, mas param de sincronizar.', 'Desconectar', true))) return;
    disconnectCloud(); render();
  },
  joinOpen() { joinModal(); },
  async joinGo(el) {
    const o = parseJoin(val('joinText'));
    const msg = $('#joinMsg');
    if (!o) { msg.textContent = 'Link inválido. Copie o link inteiro.'; return; }
    if (db.users.length && !(cloud && cloud.w === o.w)) {
      if (!confirm('Os dados que estão só neste aparelho serão substituídos pelos da equipe. Continuar?')) return;
    }
    el.disabled = true; msg.style.color = 'var(--muted)'; msg.textContent = 'Conectando…';
    try { await joinCloud(o); closeModal(); toast('Aparelho conectado! Escolha o seu nome e digite o seu PIN.'); }
    catch (e) { msg.style.color = ''; msg.textContent = friendlyErr(e); el.disabled = false; }
  },
});
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
}
setInterval(() => { if (cloud && document.visibilityState === 'visible') { cloudPull(); if (Object.keys(pending).length) cloudPush(); } }, 8000);
document.addEventListener('visibilitychange', () => { if (cloud && document.visibilityState === 'visible') cloudPull(); });
window.addEventListener('online', () => { if (cloud) { cloudPush(); cloudPull(); } });
window.addEventListener('hashchange', handleJoinHash);

/* ============================== EVENTOS ============================== */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (S.menuOpen && !e.target.closest('.me')) { S.menuOpen = false; if (!el) { render(); return; } }
  if (S.sideOpen && !e.target.closest('.sidebar') && !e.target.closest('[data-act="toggleSide"]')) { S.sideOpen = false; if (!el) { render(); return; } }
  if (!el) return;
  const fn = A[el.dataset.act];
  if (fn) { if (el.tagName === 'A') e.preventDefault(); fn(el, e); }
});
document.addEventListener('change', (e) => { const el = e.target.closest('[data-ch]'); if (el && C[el.dataset.ch]) C[el.dataset.ch](el); });
document.addEventListener('input', (e) => { const el = e.target.closest('[data-in]'); if (el && I[el.dataset.in]) I[el.dataset.in](el); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#modalBg')) { closeModal(); return; }
  if (!me && S.login.step === 'pin' && !$('#modalBg')) {
    if (/^\d$/.test(e.key)) pinInput(e.key);
    else if (e.key === 'Backspace') pinInput('del');
    else if (e.key === 'Enter') pinInput('ok');
    else if (e.key === 'Escape') A.loginBack();
  }
  if (!me && S.login.step === 'setup' && e.key === 'Enter') A.setupCreate();
  if (e.key === 'Enter' && e.target.id === 'cText') { const b = $('[data-act="addComment"]'); if (b) A.addComment(b); }
});
['mousemove', 'keydown', 'click', 'touchstart', 'scroll'].forEach((ev) => document.addEventListener(ev, () => {
  const now = Date.now();
  if (now - lastActivity > 15000 && me) touchSession();
  lastActivity = now;
}, { passive: true }));

function tick() {
  $$('[data-since]').forEach((el) => {
    const s = Math.max(0, Math.floor((Date.now() - Number(el.dataset.since)) / 1000));
    el.textContent = `${z(Math.floor(s / 3600))}:${z(Math.floor((s % 3600) / 60))}:${z(s % 60)}`;
  });
}
setInterval(() => {
  tick();
  if (me) {
    const mins = db.settings.lockMinutes || 0;
    if (mins && Date.now() - lastActivity > mins * 60000) { const id = me.id; logout(); S.login = { step: 'pin', userId: id, pin: '', msg: 'Tela bloqueada por inatividade' }; render(); }
  } else if (S.login.step === 'pin') {
    const lock = S.attempts[S.login.userId];
    if (lock && lock.until) { const m = $('#pinMsg'); if (lock.until > Date.now()) { if (m) m.textContent = `Muitas tentativas. Aguarde ${Math.ceil((lock.until - Date.now()) / 1000)}s`; } else { lock.until = 0; if (m) m.textContent = ''; } }
  }
}, 1000);
// outra aba alterou os dados
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  db = load();
  if (me) { me = userById(me.id); if (!me || !me.active) { logout(); return; } }
  if (!$('#modalBg')) render();
});

restoreSession();
render();
if (cloud) cloudPull().then(() => { cloudDiff(); });
handleJoinHash();
