/* Gestão de Barbearia — chefes e barbeiros, login por PIN, atendimentos em 1 toque e ponto automático.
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
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
  cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  cloudoff: '<path d="M22.61 16.95A5 5 0 0 0 18 10h-1.26a8 8 0 0 0-7.05-6M5 5a8 8 0 0 0 4 15h9a5 5 0 0 0 1.7-.3"/><line x1="1" y1="1" x2="23" y2="23"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>',
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  dollar: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  undo: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  up: '<polyline points="18 15 12 9 6 15"/>',
  down: '<polyline points="6 9 12 15 18 9"/>',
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

const fmtBRL = (v) => (v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const hm = (ts) => { const d = new Date(ts); return `${z(d.getHours())}:${z(d.getMinutes())}`; };
const firstName = (u) => (u?.name || '—').split(' ')[0];

/* ============================== DADOS ============================== */
const KEY = 'gestao.db.v1';
const SKEY = 'gestao.session';
const DEFAULT_SERVICES = [
  ['Apenas corte', '✂️', '#F2522E'],
  ['Corte + barba', '✂️🧔', '#B44CEB'],
  ['Apenas barba', '🧔', '#19A7D6'],
  ['Sobrancelha', '👁️', '#E8A317'],
  ['Corte + barba + sobrancelha', '✂️🧔👁️', '#2DBE4E'],
];
const emptyDb = () => ({
  version: 2,
  settings: { company: 'Minha Barbearia', metaDia: 10, metaMes: 250, openTime: '09:00', closeTime: '23:59', lockMinutes: 15 },
  users: [], services: [], tasks: [], atend: [], shifts: [], logs: [], activity: [],
});
let db = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      const out = Object.assign(emptyDb(), d, { settings: Object.assign(emptyDb().settings, d.settings) });
      delete out.timers;
      out.activity.forEach((a, i) => { if (!a.id) a.id = 'a' + a.at.toString(36) + i; });
      return out;
    }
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
const operators = (all = false) => db.users.filter((u) => u.role === 'operador' && (all || u.active));
const barbers = () => db.users.filter((u) => u.active && (u.role === 'operador' || db.atend.some((a) => a.userId === u.id)));
const activeChefes = () => db.users.filter((u) => u.role === 'chefe' && u.active);
const activeServices = () => db.services.filter((s) => s.active !== false).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
const isOpen = (t) => t.status === 'pendente' || t.status === 'andamento';
const isLate = (t) => isOpen(t) && t.due && t.due < today();
const metaDia = (u) => Number(u?.metaDia) || Number(db.settings.metaDia) || 10;
const metaMes = (u) => Number(u?.metaMes) || Number(db.settings.metaMes) || 250;
const atendOf = (uid, from, to) => db.atend.filter((a) => (!uid || a.userId === uid) && (!from || a.date >= from) && (!to || a.date <= to));
const sumPrice = (list) => list.reduce((s, a) => s + (Number(a.price) || 0), 0);
const monthStart = () => today().slice(0, 8) + '01';
function addAct(text, userId = me?.id) {
  db.activity.unshift({ id: uid(), at: Date.now(), userId, text });
  if (db.activity.length > 300) db.activity.length = 300;
}
function ensureDefaultServices() {
  let added = false;
  DEFAULT_SERVICES.forEach(([name, emoji, color], i) => {
    if (db.services.some((s) => s.name.toLowerCase() === name.toLowerCase())) return;
    db.services.push({ id: uid(), name, emoji, color, price: 0, active: true, order: i, desc: '' });
    added = true;
  });
  return added;
}

/* ---------- Horário de funcionamento e ponto ---------- */
const nowHM = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const openMin = () => toMin(db.settings.openTime || '09:00');
const closeMin = () => toMin(db.settings.closeTime || '23:59');
const withinHours = () => { const n = nowHM(); return n >= openMin() && n < closeMin(); };
const hoursText = () => `das ${db.settings.openTime || '09:00'} às ${db.settings.closeTime || '23:59'}`;
function closeTsFor(date) { const d = parseISO(date); const m = closeMin(); d.setHours(Math.floor(m / 60), m % 60, 0, 0); return d.getTime(); }
const openShift = (uid) => db.shifts.find((s) => s.userId === uid && !s.out);
const shiftMin = (s) => Math.max(0, ((s.out || Date.now()) - s.in) / 60000);
const dayShifts = (uid, date) => db.shifts.filter((s) => s.userId === uid && s.date === date).sort((a, b) => a.in - b.in);
const shiftsMin = (list) => list.reduce((m, s) => m + shiftMin(s), 0);
const isOnline = (u) => { const s = openShift(u.id); return s && Date.now() - (s.lastSeen || s.in) < 3 * 60000; };
function startShift(u) {
  if (!u || u.role !== 'operador') return false;
  closeStaleShifts();
  if (openShift(u.id)) return false;
  db.shifts.push({ id: uid(), userId: u.id, date: today(), in: Date.now(), out: null, lastSeen: Date.now(), closedBy: '' });
  addAct('registrou entrada', u.id);
  return true;
}
function endShift(s, by) {
  s.out = by === 'auto' ? Math.max(s.in, Math.min(Date.now(), closeTsFor(s.date))) : Date.now();
  s.closedBy = by;
  addAct(by === 'auto' ? `teve o expediente encerrado às ${hm(s.out)} (automático)` : by === 'chefe' ? 'teve o expediente encerrado pelo chefe' : 'encerrou o expediente', s.userId);
}
function closeStaleShifts() {
  let changed = false;
  db.shifts.filter((s) => !s.out).forEach((s) => {
    if (s.date < today() || (s.date === today() && nowHM() >= closeMin())) { endShift(s, 'auto'); changed = true; }
  });
  return changed;
}

/* ============================== ESTADO ============================== */
let me = null;
const S = {
  view: null,
  login: { step: 'pick', userId: null, pin: '', msg: '', busy: false },
  attempts: {},
  dashMetric: 'qtd',
  taskMode: 'kanban',
  taskFilter: { q: '', op: '', svc: '', prio: '' },
  atFilter: { op: '', svc: '', from: today(), to: today() },
  pontoDate: today(),
  teamFilter: { q: '', role: '' },
  report: { period: 'mes', from: addDays(today(), -6), to: today(), op: '' },
  menuOpen: false, sideOpen: false,
};
let lastActivity = Date.now();
let renderLater = false;
let lastTap = {};

function restoreSession() {
  try {
    const s = JSON.parse(localStorage.getItem(SKEY) || 'null');
    if (!s) return;
    const u = userById(s.userId);
    if (!u || !u.active) return;
    if (u.role === 'operador') {
      if (!withinHours()) return;
      me = u; startShift(u); save();
    } else {
      const mins = db.settings.lockMinutes || 0;
      if (mins && Date.now() - s.at > mins * 60000) return;
      me = u;
    }
    S.view = defaultView();
  } catch (e) { /* ignora */ }
}
const touchSession = () => { if (me) localStorage.setItem(SKEY, JSON.stringify({ userId: me.id, at: Date.now() })); };
const defaultView = () => (me.role === 'chefe' ? 'dashboard' : 'inicio');

/* ============================== RENDER ============================== */
function render() {
  const a = document.activeElement;
  const keep = a && a.id ? { id: a.id, s: a.selectionStart, e: a.selectionEnd } : null;
  $('#root').innerHTML = me ? appHtml() : loginHtml();
  if (keep) {
    const el = document.getElementById(keep.id);
    if (el && el !== document.body) { el.focus(); try { if (keep.s != null) el.setSelectionRange(keep.s, keep.e); } catch (e) { /* select */ } }
  }
  tick();
}
const roleName = (u) => (u.role === 'chefe' ? 'Chefe' : 'Barbeiro');
function avatar(u, size = '') {
  if (!u) return `<div class="avatar ${size}" style="background:#C9CEDB">?</div>`;
  return `<div class="avatar ${size}" style="background:${esc(u.color || COLORS[0])}">${esc(initials(u.name))}</div>`;
}
const emptyBox = (icon, text) => `<div class="empty">${ic(icon)}<div>${text}</div></div>`;
const progress = (v, max) => { const p = Math.min(100, Math.round((v / Math.max(1, max)) * 100)); return `<div class="progress"><i style="width:${p}%;${p >= 100 ? 'background:var(--green)' : ''}"></i></div>`; };

/* ---------- LOGIN ---------- */
function loginHtml() {
  const L = S.login;
  if (!db.users.length) L.step = 'setup';
  else if (L.step === 'setup') L.step = 'pick';
  let box = '';
  if (L.step === 'setup') {
    box = `
      <h2>Primeiro acesso</h2>
      <p class="sub">Crie a conta do <b>chefe</b>. Depois você cadastra os barbeiros, cada um com o seu PIN.</p>
      <div class="field"><label>Nome da barbearia</label><input class="input" id="suCompany" placeholder="Ex.: Barber MB"></div>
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
      <p class="sub">${esc(db.settings.company)} · toque no seu nome e digite o seu PIN</p>
      ${!withinHours() ? `<div class="closed-note">${ic('clock')} Fora do horário: o sistema dos barbeiros funciona ${hoursText()}.</div>` : ''}
      <div class="user-grid">
        ${users.map((u) => `
          <button class="user-card" data-act="pickUser" data-id="${u.id}">
            ${avatar(u, 'lg')}
            <span class="nm">${esc(u.name)}</span>
            <span class="role-tag ${u.role}">${roleName(u)}</span>
          </button>`).join('')}
      </div>
      <div style="margin-top:18px;font-size:12px;color:var(--muted);display:flex;align-items:center;gap:8px;justify-content:center">
        ${cloud ? `${ic('cloud')} Conectado ao banco online` : `<button data-act="joinOpen" style="color:var(--accent);font-size:12px">${ic('cloud')} Conectar este aparelho a uma equipe</button>`}
      </div>`;
  } else {
    const u = userById(L.userId);
    if (!u) { L.step = 'pick'; return loginHtml(); }
    const lock = S.attempts[L.userId];
    const locked = lock && lock.until > Date.now();
    box = `
      <div class="pin-head">
        <button class="back" data-act="loginBack" title="Voltar">${ic('back')}</button>
        ${avatar(u)}
        <div><b>${esc(u.name)}</b><br><span class="role-tag ${u.role}">${roleName(u)}</span></div>
      </div>
      <p class="sub" style="text-align:center;margin:0 0 6px">Digite o seu PIN de 4 números</p>
      <div class="pin-dots" id="pinDots">${[0, 1, 2, 3].map((i) => `<i class="${i < L.pin.length ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pin-msg" id="pinMsg">${locked ? `Muitas tentativas. Aguarde ${Math.ceil((lock.until - Date.now()) / 1000)}s` : esc(L.msg)}</div>
      <div class="keypad">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-act="pinKey" data-k="${n}">${n}</button>`).join('')}
        <button data-act="pinKey" data-k="del" title="Apagar">${ic('backspace')}</button>
        <button data-act="pinKey" data-k="0">0</button>
        <button class="k-ok" data-act="pinKey" data-k="ok" title="Entrar">${ic('arrow')}</button>
      </div>
      ${u.role === 'operador' ? `<p class="sub" style="text-align:center;margin:14px 0 0;font-size:12px">Ao entrar, a sua <b>entrada</b> é registrada automaticamente.</p>` : ''}`;
  }
  return `
  <div class="login-wrap">
    <aside class="login-side">
      <div class="brand">${ic('scissors')} ${esc(db.settings.company)}</div>
      <div>
        <h1>Sua barbearia organizada, atendimento por atendimento.</h1>
        <p>O barbeiro registra cada serviço com um toque. O chefe acompanha atendimentos, metas e o ponto de cada um.</p>
      </div>
      <div class="login-feats"><span>PIN individual</span><span>1 toque por atendimento</span><span>Ponto automático</span><span>Metas</span></div>
    </aside>
    <main class="login-main"><div class="login-box">${box}</div></main>
  </div>`;
}

/* ---------- SHELL ---------- */
function navFor() {
  if (me.role === 'chefe') return [['dashboard', 'Painel', 'grid'], ['atendimentos', 'Atendimentos', 'scissors'], ['ponto', 'Ponto', 'clock'], ['equipe', 'Equipe', 'users'], ['servicos', 'Serviços', 'tag'], ['tarefas', 'Tarefas', 'clipboard'], ['relatorios', 'Relatórios', 'chart'], ['ajustes', 'Ajustes', 'settings']];
  const n = [['inicio', 'Atender', 'scissors'], ['atendimentos', 'Meus atendimentos', 'list'], ['ponto', 'Meu ponto', 'clock']];
  if (db.tasks.some((t) => t.assignedTo === me.id)) n.push(['tarefas', 'Tarefas', 'clipboard']);
  n.push(['ajustes', 'Ajustes', 'settings']);
  return n;
}
function badges() {
  if (me.role === 'chefe') return { tarefas: db.tasks.filter(isLate).length };
  return { tarefas: db.tasks.filter((t) => t.assignedTo === me.id && isOpen(t)).length };
}
function appHtml() {
  const nav = navFor();
  if (!nav.some((n) => n[0] === S.view)) S.view = defaultView();
  const b = badges();
  const bell = me.role === 'chefe' ? db.tasks.filter(isLate).length : db.tasks.filter((t) => t.assignedTo === me.id && t.status === 'pendente' && !t.seen).length;
  const t = today();
  const isChefe = me.role === 'chefe';
  const count = isChefe ? atendOf('', t, t).length : atendOf(me.id, t, t).length;
  const goal = isChefe ? barbers().reduce((s, u) => s + metaDia(u), 0) : metaDia(me);
  const sh = !isChefe && openShift(me.id);
  return `
  <div class="app">
    <header class="topbar">
      <button class="icon-btn mob-only" data-act="toggleSide">${ic('menu')}</button>
      <div class="brand">${ic('scissors')} <span class="brand-name">${esc(db.settings.company)}</span></div>
      <nav class="top-nav">
        ${(isChefe ? [['dashboard', 'Início'], ['atendimentos', 'Atendimentos'], ['ponto', 'Ponto'], ['relatorios', 'Relatórios']] : [['inicio', 'Atender'], ['atendimentos', 'Histórico'], ['ponto', 'Ponto']]).map(([v, l]) => `<button class="${S.view === v ? 'on' : ''}" data-act="go" data-v="${v}">${l}</button>`).join('')}
        <button data-act="help">Ajuda</button>
      </nav>
      <div class="top-actions">
        ${cloudBadge()}
        <button class="icon-btn" data-act="bell" title="Avisos">${ic('bell')}${bell ? `<span class="dot">${bell}</span>` : ''}</button>
        <div class="me">
          ${avatar(me)}
          <div class="info"><b>${esc(me.name)}</b><small>${roleName(me)}${me.cargo ? ' · ' + esc(me.cargo) : ''}</small></div>
          <button class="more" data-act="toggleMenu" title="Menu">${ic('more')}</button>
          ${S.menuOpen ? `<div class="me-menu">
            <button data-act="go" data-v="ajustes">${ic('key')} Trocar meu PIN</button>
            ${!isChefe ? `<button data-act="endDay">${ic('power')} Encerrar expediente</button>` : `<button data-act="lockNow">${ic('lock')} Bloquear tela</button>`}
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
          <small>${isChefe ? 'Meta da equipe hoje' : 'Minha meta hoje'}</small>
          ${progress(count, goal)}
          <div class="ph"><span>${count} atendimento(s)</span><span>meta ${goal}</span></div>
          ${sh ? `<div class="ph" style="margin-top:10px"><span>Entrada ${hm(sh.in)}</span><span data-dur="${sh.in}"></span></div>` : ''}
          ${!isChefe ? `<button class="btn sm block danger" style="margin-top:14px" data-act="endDay">${ic('power')} Encerrar expediente</button>` : ''}
          <button class="btn sm block" style="margin-top:8px" data-act="logout">${ic('logout')} Sair</button>
        </div>
      </aside>
      <main class="main">${viewHtml()}</main>
    </div>
  </div>`;
}
function viewHtml() {
  switch (S.view) {
    case 'dashboard': return dashboardHtml();
    case 'inicio': return inicioHtml();
    case 'atendimentos': return atendimentosHtml();
    case 'ponto': return me.role === 'chefe' ? pontoChefeHtml() : pontoOpHtml();
    case 'tarefas': return tarefasHtml();
    case 'equipe': return equipeHtml();
    case 'servicos': return servicosHtml();
    case 'relatorios': return relatoriosHtml();
    case 'ajustes': return ajustesHtml();
    default: return '';
  }
}

/* ---------- INÍCIO DO BARBEIRO: 1 toque ---------- */
function inicioHtml() {
  const t = today();
  const mine = atendOf(me.id, t, t);
  const month = atendOf(me.id, monthStart(), t);
  const sh = openShift(me.id);
  const svcs = activeServices();
  const md = metaDia(me), mm = metaMes(me);
  const recent = mine.slice().sort((a, b) => b.at - a.at);
  return `
  <div class="page-title"><div><h1>Olá, ${esc(firstName(me))} 👋</h1><p>${fmtLong(t)} · toque no serviço que você acabou de fazer</p></div>
    ${sh ? `<span class="clock-chip"><span class="dot-on"></span> Entrada ${hm(sh.in)} · <span data-dur="${sh.in}"></span></span>` : ''}</div>
  <div class="svc-grid">
    ${svcs.map((s) => {
      const n = mine.filter((a) => a.serviceId === s.id).length;
      return `<button class="svc-btn" data-act="quick" data-id="${s.id}" id="q_${s.id}" style="--c:${esc(s.color || '#F2522E')}">
        ${n ? `<span class="cnt">${n} hoje</span>` : ''}
        <span class="em">${esc(s.emoji || '✂️')}</span>
        <b>${esc(s.name)}</b>
        ${s.price ? `<small>${fmtBRL(s.price)}</small>` : ''}
      </button>`;
    }).join('') || `<div class="card" style="grid-column:1/-1">${emptyBox('tag', 'O chefe ainda não cadastrou os serviços.')}</div>`}
  </div>
  <div class="op-grid" style="margin-top:20px">
    <div class="card"><div class="card-h"><h3>Meta de hoje</h3>${ic('target')}</div>
      <div class="big-num">${mine.length}<small> / ${md}</small></div>${progress(mine.length, md)}
      <small class="hint">${mine.length >= md ? '🎉 Meta do dia batida!' : `Faltam ${md - mine.length} para a meta`}</small></div>
    <div class="card"><div class="card-h"><h3>Meta do mês</h3>${ic('chart')}</div>
      <div class="big-num">${month.length}<small> / ${mm}</small></div>${progress(month.length, mm)}
      <small class="hint">${month.length >= mm ? '🏆 Meta do mês batida!' : `Faltam ${mm - month.length} no mês`}</small></div>
    <div class="card"><div class="card-h"><h3>Tempo de trabalho hoje</h3>${ic('clock')}</div>
      <div class="big-num" data-durday="1">${fmtMin(shiftsMin(dayShifts(me.id, t)))}</div>
      <small class="hint">${sh ? `Entrou às ${hm(sh.in)} · encerra sozinho às ${db.settings.closeTime}` : 'Expediente encerrado'}</small></div>
    <div class="card"><div class="card-h"><h3>Faturado hoje</h3>${ic('dollar')}</div>
      <div class="big-num">${fmtBRL(sumPrice(mine))}</div><small class="hint">${plural(month.length, 'atendimento', 'atendimentos')} no mês</small></div>
  </div>
  <div class="card">
    <div class="card-h"><h3>O que eu fiz hoje</h3><span class="chip plain" style="background:var(--soft);color:var(--muted)">${plural(mine.length, 'atendimento', 'atendimentos')}</span></div>
    ${recent.length ? atendTable(recent, { showUser: false, showDate: false }) : emptyBox('scissors', 'Nenhum atendimento ainda. Toque em um serviço acima ao terminar.')}
  </div>`;
}
const canDelete = (a) => me.role === 'chefe' || (a.userId === me.id && Date.now() - a.at < 10 * 60000);
function atendTable(list, { showUser = true, showDate = true } = {}) {
  return `<div class="tbl-wrap"><table>
    <thead><tr>${showDate ? '<th>Data</th>' : ''}<th>Hora</th>${showUser ? '<th>Barbeiro</th>' : ''}<th>Serviço</th><th>Valor</th><th></th></tr></thead>
    <tbody>${list.map((a) => { const u = userById(a.userId); const s = svcById(a.serviceId); return `<tr>
      ${showDate ? `<td>${fmtDate(a.date)}</td>` : ''}<td><b style="font-weight:600">${esc(a.time)}</b></td>
      ${showUser ? `<td><div class="person">${avatar(u, 'sm')}${esc(u?.name || 'Removido')}</div></td>` : ''}
      <td><span class="svc-dot" style="background:${esc(s?.color || '#C9CEDB')}"></span>${esc(s?.emoji || '')} ${esc(a.serviceName || s?.name || '—')}${a.by && a.by !== a.userId ? ' <small style="color:var(--muted)">(lançado pelo chefe)</small>' : ''}</td>
      <td>${a.price ? fmtBRL(a.price) : '—'}</td>
      <td><div class="row-actions">${canDelete(a) ? `<button data-act="delAtend" data-id="${a.id}" title="Apagar">${ic('trash')}</button>` : ''}</div></td>
    </tr>`; }).join('')}</tbody></table></div>`;
}

/* ---------- PAINEL DO CHEFE ---------- */
function statCard(color, icon, title, value, pillVal, pillIcon, sub, act = '') {
  return `<div class="card stat ${color}" ${act}>
    <div class="stat-top"><div class="stat-ic">${ic(icon)}</div><b>${title}</b><span class="more">${ic('more')}</span></div>
    <div class="stat-bot">
      <div><small>${sub}</small><strong>${value}</strong></div>
      <div class="stat-pill">${pillVal}<span>${ic(pillIcon)}</span></div>
    </div>
  </div>`;
}
function last7(uid) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = addDays(today(), -i);
    const list = atendOf(uid, d, d);
    days.push({ d, qtd: list.length, valor: sumPrice(list) });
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
    return `<div class="bar-col ${i === topIdx && v > 0 ? 'top' : ''}" title="${fmtDate(x.d)}">
      <span class="val">${metric === 'valor' ? fmtBRL(v).replace(/,00$/, '') : z(v)}</span>
      <div class="bar" style="height:${h * 0.7}%"></div>
      <span class="bar-day">${DIAS[parseISO(x.d).getDay()]}${x.d === today() ? ' ·hoje' : ''}</span>
    </div>`;
  }).join('')}</div>`;
}
function dashboardHtml() {
  const t = today();
  const bs = barbers();
  const todayList = atendOf('', t, t);
  const monthList = atendOf('', monthStart(), t);
  const working = operators().filter((u) => openShift(u.id));
  const online = working.filter(isOnline).length;
  const goal = bs.reduce((s, u) => s + metaDia(u), 0);
  const pct = goal ? Math.round((todayList.length / goal) * 100) : 0;
  const hit = bs.filter((u) => atendOf(u.id, t, t).length >= metaDia(u)).length;
  const rows = bs.map((u) => ({ u, n: atendOf(u.id, t, t).length, m: atendOf(u.id, monthStart(), t).length, sh: openShift(u.id), first: dayShifts(u.id, t)[0] })).sort((a, b) => b.n - a.n || b.m - a.m);
  const top = rows[0];
  return `
  <div class="page-title"><div><h1>Olá, ${esc(firstName(me))} 👋</h1><p>${fmtLong(t)} · visão geral da barbearia</p></div>
    <div class="toolbar"><button class="btn" data-act="newUser">${ic('userplus')} Barbeiro</button><button class="btn primary" data-act="manualAtend">${ic('plus')} Lançar atendimento</button></div></div>
  ${!operators(true).length ? `<div class="card" style="margin-bottom:20px;display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <div class="stat-ic" style="background:var(--accent-soft);color:var(--accent);width:44px;height:44px;border-radius:50%;display:grid;place-items:center">${ic('users')}</div>
      <div style="flex:1;min-width:200px"><b>Cadastre os seus barbeiros</b><br><small style="color:var(--muted)">Cada barbeiro recebe um PIN de 4 números. Ao entrar, o ponto dele começa sozinho.</small></div>
      <button class="btn" data-act="seedDemo">${ic('database')} Dados de exemplo</button>
      <button class="btn primary" data-act="newUser">${ic('userplus')} Cadastrar barbeiro</button>
    </div>` : ''}
  <div class="dash">
    <div class="stats">
      ${statCard('c-orange', 'scissors', 'Atendimentos hoje', plural(todayList.length, 'atendimento', 'atendimentos'), todayList.length, 'check', fmtBRL(sumPrice(todayList)) + ' faturado', 'data-act="go" data-v="atendimentos" style="cursor:pointer"')}
      ${statCard('c-green', 'clock', 'Trabalhando agora', plural(working.length, 'barbeiro', 'barbeiros'), online, 'check', `${online} online agora`, 'data-act="go" data-v="ponto" style="cursor:pointer"')}
      ${statCard('c-purple', 'target', 'Meta da equipe hoje', pct + '%', hit, hit ? 'award' : 'target', `${todayList.length} de ${goal} · ${hit} bateu a meta`)}
      ${statCard('c-cyan', 'chart', 'Atendimentos no mês', plural(monthList.length, 'atendimento', 'atendimentos'), monthList.length, 'check', fmtBRL(sumPrice(monthList)) + ' no mês', 'data-act="go" data-v="relatorios" style="cursor:pointer"')}
    </div>
    <div class="card chart-card">
      <div class="card-h"><h3>Atendimentos · últimos 7 dias</h3>
        <div class="seg">${[['qtd', 'Quantidade'], ['valor', 'Faturamento']].map(([k, l]) => `<button class="${S.dashMetric === k ? 'on' : ''}" data-act="dashMetric" data-k="${k}">${l}</button>`).join('')}</div></div>
      ${barChart(last7(''), S.dashMetric)}
    </div>
    <div class="right">
      <div class="card">
        <div class="card-h"><h3>Meta de hoje por barbeiro</h3><button class="more" data-act="go" data-v="relatorios">${ic('more')}</button></div>
        <div class="hero">
          <div class="hero-trophy">${ic('award')}</div>
          <div class="hero-body">
            ${top && top.n ? `${avatar(top.u, 'lg')}<div><small>Destaque de hoje</small><b>${esc(top.u.name)}</b><small>${plural(top.n, 'atendimento', 'atendimentos')} · ${top.m} no mês</small></div>`
              : `<div><small>Nenhum atendimento hoje</small><b>O destaque aparece aqui</b></div>`}
          </div>
          <div class="hero-strip"><span>Veja o relatório do mês</span><button class="go" data-act="go" data-v="relatorios">${ic('arrow')}</button></div>
        </div>
        <div class="rank">
          ${rows.map((r) => `<div class="meta-row">${avatar(r.u, 'sm')}<div class="nm"><div style="display:flex;justify-content:space-between;gap:6px;font-size:13px"><b style="font-weight:500">${esc(r.u.name)} ${r.sh ? `<span class="dot-on" title="Em expediente"></span>` : ''}</b><span style="font-weight:600;color:${r.n >= metaDia(r.u) ? 'var(--green)' : 'var(--accent)'}">${r.n}/${metaDia(r.u)}</span></div>${progress(r.n, metaDia(r.u))}<small style="color:var(--muted);font-size:11px">${r.first ? `Entrada ${hm(r.first.in)}${r.sh ? '' : ' · encerrado'}` : 'Ainda não entrou hoje'}</small></div></div>`).join('') || '<small style="color:var(--muted)">Nenhum barbeiro cadastrado.</small>'}
        </div>
      </div>
      <div class="card">
        <div class="card-h"><h3>Atividade recente</h3></div>
        <div class="feed">${feedHtml(12)}</div>
      </div>
    </div>
    <div class="card full">
      <div class="card-h"><h3>Últimos atendimentos de hoje</h3><button class="btn sm" data-act="go" data-v="atendimentos">Ver todos ${ic('arrow')}</button></div>
      ${todayList.length ? atendTable(todayList.slice().sort((a, b) => b.at - a.at).slice(0, 12), { showDate: false }) : emptyBox('scissors', 'Nenhum atendimento hoje.')}
    </div>
  </div>`;
}
function feedHtml(n) {
  const items = db.activity.slice(0, n);
  if (!items.length) return '<small style="color:var(--muted)">Nada por aqui ainda.</small>';
  return items.map((a) => { const u = userById(a.userId); return `<div class="feed-item">${u ? avatar(u, 'sm') : '<span class="feed-dot"></span>'}<div><b>${esc(u ? firstName(u) : 'Sistema')}</b> ${esc(a.text)}<div class="t">${ago(a.at)}</div></div></div>`; }).join('');
}

/* ---------- ATENDIMENTOS ---------- */
function atendimentosHtml() {
  const chefe = me.role === 'chefe';
  const f = S.atFilter;
  const list = atendOf(chefe ? f.op : me.id, f.from, f.to).filter((a) => !f.svc || a.serviceId === f.svc).sort((a, b) => b.at - a.at);
  const bySvc = activeServices().concat(db.services.filter((s) => s.active === false)).map((s) => ({ s, n: list.filter((a) => a.serviceId === s.id).length })).filter((x) => x.n);
  return `
  <div class="page-title"><div><h1>${chefe ? 'Atendimentos' : 'Meus atendimentos'}</h1><p>${chefe ? 'Todos os serviços feitos, por barbeiro, com data e hora' : 'Tudo o que você fez, com data e hora'}</p></div>
    <div class="toolbar">
      <button class="btn" data-act="exportAtend">${ic('download')} Excel (CSV)</button>
      ${chefe ? `<button class="btn primary" data-act="manualAtend">${ic('plus')} Lançar atendimento</button>` : `<button class="btn primary" data-act="go" data-v="inicio">${ic('scissors')} Atender</button>`}
    </div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px">
    <div class="toolbar">
      <div class="seg">${[['hoje', 'Hoje'], ['ontem', 'Ontem'], ['7', '7 dias'], ['mes', 'Mês']].map(([k, l]) => `<button class="${atRangeKey() === k ? 'on' : ''}" data-act="atRange" data-k="${k}">${l}</button>`).join('')}</div>
      <input type="date" class="input" style="width:auto" data-ch="atFrom" value="${f.from}"><span style="font-size:12px;color:var(--muted)">até</span><input type="date" class="input" style="width:auto" data-ch="atTo" value="${f.to}">
      ${chefe ? `<select class="input" style="width:auto" data-ch="atOp"><option value="">Todos os barbeiros</option>${db.users.map((u) => `<option value="${u.id}" ${f.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
      <select class="input" style="width:auto" data-ch="atSvc"><option value="">Todos os serviços</option>${db.services.map((s) => `<option value="${s.id}" ${f.svc === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
    </div>
  </div>
  <div class="summary-chips">
    <div class="sum-chip main"><small>Total</small><b>${list.length}</b><small>${fmtBRL(sumPrice(list))}</small></div>
    ${bySvc.map((x) => `<div class="sum-chip" style="--c:${esc(x.s.color)}"><small>${esc(x.s.emoji || '')} ${esc(x.s.name)}</small><b>${x.n}</b></div>`).join('')}
  </div>
  <div class="card">${list.length ? atendTable(list, { showUser: chefe }) : emptyBox('scissors', 'Nenhum atendimento neste período.')}</div>`;
}
function atRangeKey() {
  const { from, to } = S.atFilter; const t = today();
  if (from === t && to === t) return 'hoje';
  if (from === addDays(t, -1) && to === addDays(t, -1)) return 'ontem';
  if (from === addDays(t, -6) && to === t) return '7';
  if (from === monthStart() && to === t) return 'mes';
  return '';
}

/* ---------- PONTO ---------- */
function shiftCells(list) {
  if (!list.length) return '<td>—</td><td>—</td>';
  return `<td>${list.map((s) => hm(s.in)).join('<br>')}</td><td>${list.map((s) => s.out ? hm(s.out) + (s.closedBy === 'auto' ? ' <small style="color:var(--muted)">(auto)</small>' : '') : '<span class="chip aprovado">aberto</span>').join('<br>')}</td>`;
}
function pontoChefeHtml() {
  const d = S.pontoDate;
  const ops = operators(true).filter((u) => u.active || dayShifts(u.id, d).length);
  const from7 = addDays(d, -6);
  return `
  <div class="page-title"><div><h1>Ponto dos barbeiros</h1><p>A entrada é registrada quando o barbeiro abre o sistema. O expediente fecha sozinho às ${esc(db.settings.closeTime)}.</p></div>
    <div class="toolbar"><button class="btn" data-act="exportPonto">${ic('download')} Excel (CSV)</button></div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px"><div class="toolbar">
    <button class="btn sm" data-act="pontoDay" data-k="-1">${ic('back')}</button>
    <input type="date" class="input" style="width:auto" data-ch="pontoDate" value="${d}" max="${today()}">
    <button class="btn sm" data-act="pontoDay" data-k="1" ${d >= today() ? 'disabled' : ''} style="transform:scaleX(-1)">${ic('back')}</button>
    <b style="margin-left:6px">${DIAS[parseISO(d).getDay()]}, ${fmtLong(d)}${d === today() ? ' · hoje' : ''}</b>
    <span style="margin-left:auto;font-size:12px;color:var(--muted)">Funcionamento ${hoursText()}</span>
  </div></div>
  <div class="card" style="margin-bottom:20px">${ops.length ? `<div class="tbl-wrap"><table>
    <thead><tr><th>Barbeiro</th><th>Situação</th><th>Entrada</th><th>Saída</th><th>Tempo</th><th>Atendimentos</th><th></th></tr></thead>
    <tbody>${ops.map((u) => {
      const list = dayShifts(u.id, d); const open = list.find((s) => !s.out); const n = atendOf(u.id, d, d).length;
      const st = open ? (isOnline(u) ? '<span class="chip aprovado">Online agora</span>' : '<span class="chip andamento">Em expediente</span>') : list.length ? '<span class="chip inativo">Encerrado</span>' : '<span class="chip ajustar">Não entrou</span>';
      return `<tr><td><div class="person">${avatar(u, 'sm')}<div>${esc(u.name)}<small>${open ? 'visto ' + ago(open.lastSeen || open.in) : ''}</small></div></div></td>
        <td>${st}</td>${shiftCells(list)}<td><b>${list.length ? (open ? `<span data-dur="${open.in}" data-base="${shiftsMin(list.filter((s) => s.out))}"></span>` : fmtMin(shiftsMin(list))) : '—'}</b></td>
        <td>${n} / ${metaDia(u)}</td>
        <td><div class="row-actions">${open ? `<button data-act="chefeEndShift" data-id="${open.id}" title="Encerrar expediente agora">${ic('power')}</button>` : ''}${list.length ? `<button data-act="editShifts" data-u="${u.id}" title="Corrigir horários">${ic('edit')}</button>` : ''}</div></td></tr>`;
    }).join('')}</tbody></table></div>` : emptyBox('clock', 'Nenhum barbeiro cadastrado.')}</div>
  <div class="card"><div class="card-h"><h3>Resumo dos últimos 7 dias</h3><small style="color:var(--muted)">${fmtDate(from7)} a ${fmtDate(d)}</small></div>
    ${ops.length ? `<div class="tbl-wrap"><table><thead><tr><th>Barbeiro</th><th>Dias trabalhados</th><th>Horas</th><th>Média por dia</th><th>Entrada média</th><th>Atendimentos</th></tr></thead><tbody>
    ${ops.map((u) => {
      const list = db.shifts.filter((s) => s.userId === u.id && s.date >= from7 && s.date <= d);
      const days = [...new Set(list.map((s) => s.date))];
      const mins = shiftsMin(list);
      const firsts = days.map((x) => { const f = dayShifts(u.id, x)[0]; const dt = new Date(f.in); return dt.getHours() * 60 + dt.getMinutes(); });
      const avgIn = firsts.length ? Math.round(firsts.reduce((a, b) => a + b, 0) / firsts.length) : null;
      return `<tr><td><div class="person">${avatar(u, 'sm')}${esc(u.name)}</div></td><td>${days.length}</td><td><b>${fmtMin(mins)}</b></td><td>${days.length ? fmtMin(mins / days.length) : '—'}</td><td>${avgIn != null ? `${z(Math.floor(avgIn / 60))}:${z(avgIn % 60)}` : '—'}</td><td>${atendOf(u.id, from7, d).length}</td></tr>`;
    }).join('')}</tbody></table></div>` : ''}
  </div>`;
}
function pontoOpHtml() {
  const t = today();
  const sh = openShift(me.id);
  const todayList = dayShifts(me.id, t);
  const days = [...new Set(db.shifts.filter((s) => s.userId === me.id).map((s) => s.date))].sort().reverse().slice(0, 30);
  return `
  <div class="page-title"><div><h1>Meu ponto</h1><p>A entrada é registrada quando você entra no sistema. O expediente fecha sozinho às ${esc(db.settings.closeTime)}.</p></div></div>
  <div class="two-col" style="margin-bottom:20px">
    <div class="card timer-card">
      <div class="card-h"><h3>Hoje</h3>${ic('clock')}</div>
      ${sh ? `<div style="font-size:13px;opacity:.9">Você entrou às <b>${hm(sh.in)}</b></div>
        <div class="timer-big" data-since="${sh.in}">00:00:00</div>
        <button class="btn" data-act="endDay">${ic('power')} Encerrar expediente</button>`
      : `<div class="timer-big">${fmtMin(shiftsMin(todayList))}</div><div style="font-size:13px;opacity:.9">${todayList.length ? 'Expediente encerrado.' : 'Você ainda não entrou hoje.'}</div>`}
    </div>
    <div class="card"><div class="card-h"><h3>Registros de hoje</h3></div>
      ${todayList.length ? todayList.map((s) => `<div class="detail-row"><span>${ic('login')} Entrada ${hm(s.in)}</span><span>${s.out ? `Saída ${hm(s.out)}${s.closedBy === 'auto' ? ' (automática)' : ''}` : 'em andamento'}</span></div>`).join('') : emptyBox('clock', 'Nada hoje.')}
    </div>
  </div>
  <div class="card"><div class="card-h"><h3>Histórico</h3></div>
    ${days.length ? `<div class="tbl-wrap"><table><thead><tr><th>Dia</th><th>Entrada</th><th>Saída</th><th>Tempo</th><th>Atendimentos</th></tr></thead><tbody>
      ${days.map((d) => { const list = dayShifts(me.id, d); return `<tr><td>${DIAS[parseISO(d).getDay()]}, ${fmtDate(d)}</td>${shiftCells(list)}<td><b>${fmtMin(shiftsMin(list))}</b></td><td>${atendOf(me.id, d, d).length}</td></tr>`; }).join('')}
    </tbody></table></div>` : emptyBox('clock', 'Sem histórico ainda.')}
  </div>`;
}

/* ---------- TAREFAS ---------- */
const STATUS_T = { pendente: 'Pendente', andamento: 'Em andamento', concluida: 'Concluída', cancelada: 'Cancelada' };
const PRIO_T = { alta: 'Alta', media: 'Média', baixa: 'Baixa' };
const PRIO_ORDER = { alta: 0, media: 1, baixa: 2 };
function statusChip(t) { return isLate(t) ? `<span class="chip atrasada">Atrasada</span>` : `<span class="chip ${t.status}">${STATUS_T[t.status]}</span>`; }
function sortTasks(a, b) { return (isLate(b) - isLate(a)) || ((a.due || '9999').localeCompare(b.due || '9999')) || (PRIO_ORDER[a.priority] - PRIO_ORDER[b.priority]); }
function taskTable(list) {
  if (!list.length) return emptyBox('clipboard', 'Nenhuma tarefa aqui.');
  const chefe = me.role === 'chefe';
  return `<div class="tbl-wrap"><table>
    <thead><tr><th>Tarefa</th>${chefe ? '<th>Responsável</th>' : ''}<th>Prioridade</th><th>Prazo</th><th>Status</th><th></th></tr></thead>
    <tbody>${list.map((t) => { const u = userById(t.assignedTo); return `<tr>
      <td><b style="font-weight:500">${esc(t.title)}</b>${t.desc ? `<br><small style="color:var(--muted)">${esc(t.desc.slice(0, 60))}${t.desc.length > 60 ? '…' : ''}</small>` : ''}</td>
      ${chefe ? `<td>${u ? `<div class="person">${avatar(u, 'sm')}${esc(u.name)}</div>` : '<span style="color:var(--muted)">Sem responsável</span>'}</td>` : ''}
      <td><span class="chip ${t.priority}">${PRIO_T[t.priority]}</span></td><td>${fmtDate(t.due)}</td><td>${statusChip(t)}</td>
      <td><div class="row-actions"><button data-act="openTask" data-id="${t.id}" title="Abrir">${ic('arrow')}</button>${chefe ? `<button data-act="editTask" data-id="${t.id}" title="Editar">${ic('edit')}</button>` : ''}</div></td></tr>`; }).join('')}</tbody></table></div>`;
}
function filteredTasks() {
  const f = S.taskFilter; const q = f.q.trim().toLowerCase();
  return db.tasks.filter((t) => (me.role === 'chefe' || t.assignedTo === me.id)
    && (!q || (t.title + ' ' + (t.desc || '')).toLowerCase().includes(q))
    && (!f.op || (f.op === 'none' ? !t.assignedTo : t.assignedTo === f.op))
    && (!f.prio || t.priority === f.prio)).sort(sortTasks);
}
function tarefasHtml() {
  const chefe = me.role === 'chefe';
  const f = S.taskFilter;
  const list = filteredTasks();
  const cols = [['pendente', 'Pendentes'], ['andamento', 'Em andamento'], ['concluida', 'Concluídas']];
  return `
  <div class="page-title"><div><h1>${chefe ? 'Tarefas da equipe' : 'Minhas tarefas'}</h1><p>${chefe ? 'Limpeza, reposição de produtos, recados… distribua para a equipe' : 'O que o chefe pediu para você'}</p></div>
    <div class="toolbar">
      <div class="seg"><button class="${S.taskMode === 'kanban' ? 'on' : ''}" data-act="taskMode" data-k="kanban">Quadro</button><button class="${S.taskMode === 'lista' ? 'on' : ''}" data-act="taskMode" data-k="lista">Lista</button></div>
      ${chefe ? `<button class="btn primary" data-act="newTask">${ic('plus')} Nova tarefa</button>` : ''}
    </div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px"><div class="toolbar">
    <div class="search">${ic('search')}<input class="input" id="tfQ" data-in="taskQ" placeholder="Buscar tarefa…" value="${esc(f.q)}"></div>
    ${chefe ? `<select class="input" style="width:auto" data-ch="taskOp"><option value="">Todos</option><option value="none" ${f.op === 'none' ? 'selected' : ''}>Sem responsável</option>${db.users.map((u) => `<option value="${u.id}" ${f.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
    <select class="input" style="width:auto" data-ch="taskPrio"><option value="">Qualquer prioridade</option>${Object.entries(PRIO_T).map(([k, l]) => `<option value="${k}" ${f.prio === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
  </div></div>
  ${S.taskMode === 'kanban' ? `<div class="kanban">${cols.map(([st, l]) => {
    const items = list.filter((t) => t.status === st);
    return `<div class="kcol"><div class="kcol-h">${l}<span>${items.length}</span></div>
      ${items.map(kcard).join('') || `<div class="empty" style="padding:20px">Vazio</div>`}
      ${st === 'pendente' && chefe ? `<button class="btn sm block" data-act="newTask">${ic('plus')} Adicionar</button>` : ''}</div>`;
  }).join('')}</div>` : `<div class="card">${taskTable(list)}</div>`}`;
}
function kcard(t) {
  const u = userById(t.assignedTo);
  const comments = (t.comments || []).length;
  return `<div class="kcard" data-act="openTask" data-id="${t.id}" style="border-left-color:${t.priority === 'alta' ? 'var(--accent)' : t.priority === 'media' ? 'var(--yellow)' : 'var(--cyan)'}">
    <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px"><span class="chip ${t.priority}">${PRIO_T[t.priority]}</span>${isLate(t) ? '<span class="chip atrasada">Atrasada</span>' : ''}</div>
    <b>${esc(t.title)}</b>${t.desc ? `<p>${esc(t.desc.slice(0, 90))}${t.desc.length > 90 ? '…' : ''}</p>` : ''}
    <div class="kcard-foot"><span class="d ${isLate(t) ? 'late' : ''}">${ic('calendar')} ${t.due ? fmtDate(t.due) : 'Sem prazo'}</span>${comments ? `<span class="d">${ic('msg')} ${comments}</span>` : ''}${me.role === 'chefe' ? (u ? avatar(u, 'sm') : '<span>—</span>') : ''}</div>
  </div>`;
}

/* ---------- EQUIPE ---------- */
function equipeHtml() {
  const f = S.teamFilter; const q = f.q.trim().toLowerCase(); const t = today();
  const list = db.users.filter((u) => (!q || (u.name + ' ' + (u.cargo || '')).toLowerCase().includes(q)) && (!f.role || u.role === f.role))
    .sort((a, b) => (b.active - a.active) || (a.role === b.role ? a.name.localeCompare(b.name) : a.role === 'chefe' ? -1 : 1));
  return `
  <div class="page-title"><div><h1>Equipe</h1><p>Cadastre barbeiros e chefes. Cada pessoa entra com o próprio PIN.</p></div>
    <div class="toolbar"><button class="btn primary" data-act="newUser">${ic('userplus')} Novo membro</button></div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px"><div class="toolbar">
    <div class="search">${ic('search')}<input class="input" id="teamQ" data-in="teamQ" placeholder="Buscar pessoa…" value="${esc(f.q)}"></div>
    <div class="seg">${[['', 'Todos'], ['operador', 'Barbeiros'], ['chefe', 'Chefes']].map(([k, l]) => `<button class="${f.role === k ? 'on' : ''}" data-act="teamRole" data-k="${k}">${l}</button>`).join('')}</div>
  </div></div>
  <div class="team-grid">
    ${list.map((u) => {
      const n = atendOf(u.id, t, t).length, m = atendOf(u.id, monthStart(), t).length, sh = openShift(u.id);
      return `<div class="card member ${u.active ? '' : 'off'}">
        <div class="member-top">${avatar(u, 'lg')}<div style="flex:1;min-width:0"><b>${esc(u.name)}${u.id === me.id ? ' <small>(você)</small>' : ''}</b><small>${esc(u.cargo || roleName(u))}</small></div>
          <span class="role-tag ${u.role}">${roleName(u)}</span></div>
        <div class="member-stats"><div><strong>${n}/${metaDia(u)}</strong><small>hoje</small></div><div><strong>${m}</strong><small>no mês</small></div><div><strong>${fmtHours(shiftsMin(dayShifts(u.id, t)))}</strong><small>ponto hoje</small></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--muted)">
          ${!u.active ? '<span class="chip inativo">Inativo</span>' : sh ? `<span class="chip aprovado">Em expediente · ${hm(sh.in)}</span>` : '<span class="chip plain" style="background:var(--soft);color:var(--muted)">Fora do expediente</span>'}
          <span>${u.lastLogin ? ago(u.lastLogin) : 'Nunca entrou'}</span>
        </div>
        <div class="member-foot">
          <button class="btn sm" data-act="editUser" data-id="${u.id}">${ic('edit')} Editar</button>
          <button class="btn sm" data-act="resetPin" data-id="${u.id}">${ic('key')} PIN</button>
          <button class="btn sm" data-act="viewUser" data-id="${u.id}" title="Ver atendimentos">${ic('list')}</button>
        </div>
      </div>`;
    }).join('') || `<div class="card">${emptyBox('users', 'Ninguém encontrado.')}</div>`}
  </div>`;
}

/* ---------- SERVIÇOS ---------- */
function servicosHtml() {
  const list = db.services.slice().sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  const missing = DEFAULT_SERVICES.some(([n]) => !db.services.some((s) => s.name.toLowerCase() === n.toLowerCase()));
  return `
  <div class="page-title"><div><h1>Serviços</h1><p>São os botões que o barbeiro toca ao terminar um atendimento</p></div>
    <div class="toolbar">${missing ? `<button class="btn" data-act="addDefaults">${ic('scissors')} Serviços padrão</button>` : ''}<button class="btn primary" data-act="newSvc">${ic('plus')} Novo serviço</button></div></div>
  <div class="card">${list.length ? `<div class="tbl-wrap"><table>
    <thead><tr><th>Ordem</th><th>Serviço</th><th>Preço</th><th>No botão</th><th>Hoje</th><th>No mês</th><th></th></tr></thead>
    <tbody>${list.map((s, i) => `<tr>
      <td><div class="row-actions" style="justify-content:flex-start"><button data-act="moveSvc" data-id="${s.id}" data-k="-1" ${i === 0 ? 'disabled' : ''}>${ic('up')}</button><button data-act="moveSvc" data-id="${s.id}" data-k="1" ${i === list.length - 1 ? 'disabled' : ''}>${ic('down')}</button></div></td>
      <td><span class="svc-dot" style="background:${esc(s.color)}"></span>${esc(s.emoji || '')} <b style="font-weight:500">${esc(s.name)}</b></td>
      <td>${s.price ? fmtBRL(s.price) : '<span style="color:var(--muted)">—</span>'}</td>
      <td>${s.active !== false ? '<span class="chip ativo">Aparece</span>' : '<span class="chip inativo">Escondido</span>'}</td>
      <td>${db.atend.filter((a) => a.serviceId === s.id && a.date === today()).length}</td>
      <td>${db.atend.filter((a) => a.serviceId === s.id && a.date >= monthStart()).length}</td>
      <td><div class="row-actions"><button data-act="editSvc" data-id="${s.id}">${ic('edit')}</button><button data-act="delSvc" data-id="${s.id}">${ic('trash')}</button></div></td></tr>`).join('')}</tbody></table></div>`
    : emptyBox('tag', 'Nenhum serviço. Toque em “Serviços padrão” para criar Corte, Barba, Sobrancelha…')}</div>`;
}

/* ---------- RELATÓRIOS ---------- */
function reportRange() {
  const r = S.report; const t = today();
  if (r.period === 'hoje') return [t, t];
  if (r.period === '7') return [addDays(t, -6), t];
  if (r.period === '30') return [addDays(t, -29), t];
  if (r.period === 'mes') return [monthStart(), t];
  return [r.from || t, r.to || t];
}
function relatoriosHtml() {
  const r = S.report;
  const [from, to] = reportRange();
  const list = atendOf(r.op, from, to);
  const shifts = db.shifts.filter((s) => s.date >= from && s.date <= to && (!r.op || s.userId === r.op));
  const svcs = db.services.slice().sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  const people = db.users.filter((u) => (!r.op || u.id === r.op) && (u.role === 'operador' || list.some((a) => a.userId === u.id)));
  const per = people.map((u) => {
    const ul = list.filter((a) => a.userId === u.id);
    const us = shifts.filter((s) => s.userId === u.id);
    const days = new Set(us.map((s) => s.date).concat(ul.map((a) => a.date))).size;
    const goal = r.period === 'mes' ? metaMes(u) : metaDia(u) * Math.max(1, days);
    return { u, n: ul.length, val: sumPrice(ul), mins: shiftsMin(us), days, goal, bySvc: svcs.map((s) => ul.filter((a) => a.serviceId === s.id).length) };
  }).sort((a, b) => b.n - a.n);
  const perSvc = svcs.map((s) => ({ s, n: list.filter((a) => a.serviceId === s.id).length })).filter((x) => x.n).sort((a, b) => b.n - a.n);
  const maxU = Math.max(1, ...per.map((x) => x.n)); const maxS = Math.max(1, ...perSvc.map((x) => x.n));
  const workDays = per.reduce((s, x) => s + x.days, 0);
  const kpi = (icon, cls, label, v) => `<div class="card kpi"><div class="kic" style="background:var(--${cls}-soft);color:var(--${cls === 'orange' ? 'accent' : cls})">${ic(icon)}</div><small>${label}</small><strong>${v}</strong></div>`;
  return `
  <div class="page-title"><div><h1>Relatórios</h1><p>${fmtDate(from)} até ${fmtDate(to)}</p></div>
    <div class="toolbar"><button class="btn" data-act="exportAtend" data-rep="1">${ic('download')} Atendimentos (CSV)</button><button class="btn" data-act="exportPonto" data-rep="1">${ic('download')} Ponto (CSV)</button><button class="btn" data-act="print">${ic('printer')} Imprimir</button></div></div>
  <div class="card" style="margin-bottom:20px;padding:14px 16px"><div class="toolbar">
    <div class="seg">${[['hoje', 'Hoje'], ['7', '7 dias'], ['mes', 'Este mês'], ['30', '30 dias'], ['custom', 'Período']].map(([k, l]) => `<button class="${r.period === k ? 'on' : ''}" data-act="repPeriod" data-k="${k}">${l}</button>`).join('')}</div>
    ${r.period === 'custom' ? `<input type="date" class="input" style="width:auto" data-ch="repFrom" value="${r.from}"><input type="date" class="input" style="width:auto" data-ch="repTo" value="${r.to}">` : ''}
    <select class="input" style="width:auto" data-ch="repOp"><option value="">Todos os barbeiros</option>${db.users.map((u) => `<option value="${u.id}" ${r.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>
  </div></div>
  <div class="report-grid">
    ${kpi('scissors', 'orange', 'Atendimentos', list.length)}
    ${kpi('dollar', 'green', 'Faturamento', fmtBRL(sumPrice(list)))}
    ${kpi('clock', 'purple', 'Horas trabalhadas', fmtMin(shiftsMin(shifts)))}
    ${kpi('target', 'cyan', 'Média por barbeiro/dia', workDays ? (list.length / workDays).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '—')}
  </div>
  <div class="two-col" style="margin-bottom:20px">
    <div class="card"><div class="card-h"><h3>Atendimentos por barbeiro</h3></div>
      ${per.filter((x) => x.n).map((x) => `<div class="hbar"><span class="lbl">${esc(x.u.name)}</span><span class="track"><i style="width:${(x.n / maxU) * 100}%;background:${esc(x.u.color)}"></i></span><span class="v">${x.n}</span></div>`).join('') || emptyBox('chart', 'Sem atendimentos no período.')}
    </div>
    <div class="card"><div class="card-h"><h3>Atendimentos por serviço</h3></div>
      ${perSvc.map((x) => `<div class="hbar"><span class="lbl">${esc(x.s.emoji || '')} ${esc(x.s.name)}</span><span class="track"><i style="width:${(x.n / maxS) * 100}%;background:${esc(x.s.color)}"></i></span><span class="v">${x.n}</span></div>`).join('') || emptyBox('tag', 'Sem atendimentos no período.')}
    </div>
  </div>
  <div class="card"><div class="card-h"><h3>Resumo por barbeiro</h3><small style="color:var(--muted)">Meta: ${r.period === 'mes' ? 'meta do mês' : 'meta diária × dias trabalhados'}</small></div>
    ${per.length ? `<div class="tbl-wrap"><table><thead><tr><th>Barbeiro</th><th>Total</th>${svcs.map((s) => `<th title="${esc(s.name)}">${esc(s.emoji || '')} ${esc(s.name.replace('Apenas ', ''))}</th>`).join('')}<th>Faturamento</th><th>Dias</th><th>Horas</th><th>Meta</th></tr></thead>
    <tbody>${per.map((x) => { const p = Math.round((x.n / Math.max(1, x.goal)) * 100); return `<tr><td><div class="person">${avatar(x.u, 'sm')}${esc(x.u.name)}</div></td><td><b>${x.n}</b></td>${x.bySvc.map((n) => `<td>${n || '·'}</td>`).join('')}<td>${fmtBRL(x.val)}</td><td>${x.days}</td><td>${fmtMin(x.mins)}</td><td><span class="chip ${p >= 100 ? 'aprovado' : p >= 70 ? 'enviado' : 'ajustar'} plain">${p}% de ${x.goal}</span></td></tr>`; }).join('')}</tbody></table></div>` : emptyBox('users', 'Sem dados.')}
  </div>`;
}

/* ---------- AJUSTES ---------- */
function ajustesHtml() {
  const chefe = me.role === 'chefe';
  const st = db.settings;
  return `
  <div class="page-title"><div><h1>Ajustes</h1><p>${chefe ? 'Barbearia, metas, horário e dados' : 'Seu perfil e o seu PIN'}</p></div></div>
  <div class="two-col">
    <div class="card">
      <div class="card-h"><h3>Meu perfil</h3></div>
      <div class="member-top" style="margin-bottom:18px">${avatar(me, 'lg')}<div><b style="font-size:16px">${esc(me.name)}</b><br><small style="color:var(--muted)">${roleName(me)}${me.cargo ? ' · ' + esc(me.cargo) : ''}${me.role === 'operador' ? ` · meta ${metaDia(me)}/dia, ${metaMes(me)}/mês` : ''}</small></div></div>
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
      <div class="card-h"><h3>Barbearia, metas e horário</h3></div>
      <div class="field"><label>Nome da barbearia</label><input class="input" id="stCompany" value="${esc(st.company)}"></div>
      <div class="grid2">
        <div class="field"><label>Meta por barbeiro · atendimentos por dia</label><input class="input" id="stMetaDia" type="number" min="1" value="${st.metaDia}"></div>
        <div class="field"><label>Meta por barbeiro · atendimentos por mês</label><input class="input" id="stMetaMes" type="number" min="1" value="${st.metaMes}"></div>
      </div>
      <div class="grid3">
        <div class="field"><label>Sistema abre</label><input class="input" id="stOpen" type="time" value="${st.openTime}"></div>
        <div class="field"><label>Sistema fecha</label><input class="input" id="stClose" type="time" value="${st.closeTime}"></div>
        <div class="field"><label>Bloquear tela do chefe (min)</label><input class="input" id="stLock" type="number" min="0" max="240" value="${st.lockMinutes}"></div>
      </div>
      <p style="font-size:12px;color:var(--muted);margin-bottom:12px;line-height:1.5">Fora do horário os barbeiros não conseguem entrar. No horário de fechar, o expediente de todos é encerrado automaticamente. Cada barbeiro pode ter metas próprias (Equipe › Editar).</p>
      <button class="btn primary" data-act="saveSettings">${ic('check')} Salvar</button>
    </div>
    ${cloudCardHtml()}
    <div class="card">
      <div class="card-h"><h3>Cópia de segurança</h3></div>
      <p style="color:var(--muted);font-size:13px;margin-bottom:14px;line-height:1.6">${cloud ? 'Os dados estão no banco online. Mesmo assim, exporte uma cópia de vez em quando.' : 'Os dados ficam salvos <b>neste navegador</b>. Exporte uma cópia de vez em quando.'}</p>
      <div class="toolbar">
        <button class="btn" data-act="exportJson">${ic('download')} Exportar backup</button>
        <button class="btn" data-act="importJson">${ic('upload')} Importar backup</button>
        <input type="file" id="importFile" accept="application/json,.json" class="hidden" data-ch="importFile">
      </div>
    </div>
    <div class="card">
      <div class="card-h"><h3>Dados</h3></div>
      <p style="color:var(--muted);font-size:13px;margin-bottom:14px;line-height:1.6">Os dados de exemplo criam 4 barbeiros (PINs 1111, 2222, 3333 e 4444) com atendimentos e ponto da última semana.</p>
      <div class="toolbar">
        <button class="btn" data-act="seedDemo">${ic('database')} Adicionar dados de exemplo</button>
        <button class="btn danger" data-act="wipeAll">${ic('trash')} Apagar tudo</button>
      </div>
    </div>` : `
    <div class="card">
      <div class="card-h"><h3>Como funciona</h3></div>
      <div style="font-size:13px;line-height:1.8;color:#4A5063">
        <p>1. Ao entrar com o seu PIN, a sua <b>entrada</b> é registrada.</p>
        <p>2. Terminou um atendimento? Toque no serviço em <b>Atender</b>. Pronto: data e hora ficam salvas.</p>
        <p>3. Tocou errado? Toque em <b>Desfazer</b> no aviso, ou apague na lista (até 10 minutos depois).</p>
        <p>4. No fim do dia, toque em <b>Encerrar expediente</b>. Se esquecer, o sistema encerra sozinho às ${esc(db.settings.closeTime)}.</p>
      </div>
    </div>`}
  </div>`;
}

/* ============================== MODAIS ============================== */
function openModal(html, wide = false) {
  closeModal(true);
  const bg = document.createElement('div');
  bg.className = 'modal-bg'; bg.id = 'modalBg';
  bg.innerHTML = `<div class="modal ${wide ? 'wide' : ''}">${html}</div>`;
  bg.addEventListener('mousedown', (e) => { if (e.target === bg) closeModal(); });
  document.body.appendChild(bg);
  const f = bg.querySelector('input:not([type=hidden]):not([type=checkbox]),textarea,select');
  if (f && window.innerWidth > 700) setTimeout(() => f.focus(), 30);
}
function closeModal(silent) { const m = $('#modalBg'); if (m) m.remove(); if (!silent && renderLater) { renderLater = false; render(); } }
const modalHead = (t) => `<div class="modal-h"><h3>${t}</h3><button class="more" data-act="closeModal">${ic('x')}</button></div>`;
function ask(text, okLabel = 'Confirmar', danger = false) {
  return new Promise((res) => {
    openModal(`${modalHead('Confirmar')}<p style="line-height:1.6;color:#4A5063">${text}</p>
      <div class="modal-f"><button class="btn" id="askNo">Cancelar</button><button class="btn ${danger ? 'danger' : 'primary'}" id="askYes">${okLabel}</button></div>`);
    $('#askNo').onclick = () => { closeModal(); res(false); };
    $('#askYes').onclick = () => { closeModal(); res(true); };
  });
}
function toast(msg, type = '', action = '', ms = 3200) {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `${ic(type === 'err' ? 'alert' : 'check')} <span>${esc(msg)}</span>${action}`;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), ms);
  return el;
}
const val = (id) => ($('#' + id)?.value ?? '').trim();
const colorPicker = (cur) => `<div class="colors" id="uColors">${COLORS.map((c) => `<button type="button" style="background:${c}" class="${cur === c ? 'on' : ''}" data-act="pickColor" data-c="${c}"></button>`).join('')}</div><input type="hidden" id="uColor" value="${esc(cur)}">`;

function taskForm(t) {
  const isNew = !t;
  t = t || { title: '', desc: '', assignedTo: '', priority: 'media', due: '', status: 'pendente' };
  openModal(`${modalHead(isNew ? 'Nova tarefa' : 'Editar tarefa')}
    <div class="field"><label>Título</label><input class="input" id="tTitle" value="${esc(t.title)}" placeholder="Ex.: Repor pomadas e shampoo"></div>
    <div class="field"><label>Descrição</label><textarea class="input" id="tDesc">${esc(t.desc)}</textarea></div>
    <div class="field"><label>Responsável</label><select class="input" id="tOp"><option value="">Sem responsável</option>${db.users.filter((u) => u.active || u.id === t.assignedTo).map((u) => `<option value="${u.id}" ${t.assignedTo === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select></div>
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
  const u = userById(t.assignedTo); const by = userById(t.createdBy);
  const chefe = me.role === 'chefe'; const mine = chefe || t.assignedTo === me.id;
  openModal(`${modalHead(esc(t.title))}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">${statusChip(t)}<span class="chip ${t.priority}">Prioridade ${PRIO_T[t.priority].toLowerCase()}</span></div>
    ${t.desc ? `<p style="line-height:1.6;margin-bottom:14px;white-space:pre-wrap">${esc(t.desc)}</p>` : ''}
    <div class="detail-row"><span>Responsável</span><span>${u ? esc(u.name) : 'Sem responsável'}</span></div>
    <div class="detail-row"><span>Prazo</span><span>${fmtDate(t.due)}</span></div>
    <div class="detail-row"><span>Criada por</span><span>${esc(by?.name || '—')} · ${fmtDate(isoDate(new Date(t.createdAt)))}</span></div>
    ${t.doneAt ? `<div class="detail-row"><span>Concluída em</span><span>${new Date(t.doneAt).toLocaleString('pt-BR')}</span></div>` : ''}
    <h4 style="margin:18px 0 10px;font-size:14px">Comentários</h4>
    <div class="feed" style="max-height:200px;margin-bottom:10px">${(t.comments || []).map((c) => { const cu = userById(c.userId); return `<div class="feed-item">${avatar(cu, 'sm')}<div><b>${esc(cu?.name || '—')}</b> <span class="t">${ago(c.at)}</span><div>${esc(c.text)}</div></div></div>`; }).join('') || '<small style="color:var(--muted)">Nenhum comentário.</small>'}</div>
    ${mine ? `<div style="display:flex;gap:8px"><input class="input" id="cText" placeholder="Escreva um comentário…"><button class="btn" data-act="addComment" data-id="${t.id}">${ic('msg')}</button></div>` : ''}
    <div class="modal-f">
      ${chefe ? `<button class="btn" data-act="editTask" data-id="${t.id}" style="margin-right:auto">${ic('edit')} Editar</button>` : ''}
      ${mine && t.status === 'pendente' ? `<button class="btn" data-act="taskStatus" data-id="${t.id}" data-s="andamento">${ic('play')} Iniciar</button>` : ''}
      ${mine && isOpen(t) ? `<button class="btn green" data-act="taskStatus" data-id="${t.id}" data-s="concluida">${ic('check')} Concluir</button>` : ''}
      ${mine && t.status === 'concluida' ? `<button class="btn" data-act="taskStatus" data-id="${t.id}" data-s="andamento">${ic('refresh')} Reabrir</button>` : ''}
    </div>`, true);
}
function userForm(u) {
  const isNew = !u;
  u = u || { name: '', cargo: '', role: 'operador', color: COLORS[db.users.length % COLORS.length], active: true };
  openModal(`${modalHead(isNew ? 'Novo membro da equipe' : 'Editar membro')}
    <div class="field"><label>Nome</label><input class="input" id="uName" value="${esc(u.name)}" placeholder="Nome completo"></div>
    <div class="grid2">
      <div class="field"><label>Função</label><input class="input" id="uCargo" value="${esc(u.cargo || '')}" placeholder="Ex.: Barbeiro"></div>
      <div class="field"><label>Perfil de acesso</label><select class="input" id="uRole"><option value="operador" ${u.role === 'operador' ? 'selected' : ''}>Barbeiro (operador)</option><option value="chefe" ${u.role === 'chefe' ? 'selected' : ''}>Chefe</option></select></div>
    </div>
    <div class="grid2">
      <div class="field"><label>${isNew ? 'PIN (4 números)' : 'Novo PIN (vazio = manter)'}</label><input class="input" id="uPin" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>
      <div class="field"><label>Repita o PIN</label><input class="input" id="uPin2" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>
    </div>
    <div class="grid2">
      <div class="field"><label>Meta por dia (vazio = padrão ${db.settings.metaDia})</label><input class="input" id="uMetaDia" type="number" min="1" value="${esc(u.metaDia || '')}"></div>
      <div class="field"><label>Meta por mês (vazio = padrão ${db.settings.metaMes})</label><input class="input" id="uMetaMes" type="number" min="1" value="${esc(u.metaMes || '')}"></div>
    </div>
    <div class="field"><label>Cor</label>${colorPicker(u.color)}</div>
    <label class="check"><input type="checkbox" id="uActive" ${u.active ? 'checked' : ''}> Ativo (pode entrar no sistema)</label>
    <div class="modal-f">
      ${!isNew && u.id !== me.id ? `<button class="btn danger" data-act="delUser" data-id="${u.id}" style="margin-right:auto">${ic('trash')} Excluir</button>` : ''}
      <button class="btn" data-act="closeModal">Cancelar</button>
      <button class="btn primary" data-act="saveUser" data-id="${u.id || ''}">${ic('check')} Salvar</button>
    </div>`);
}
function svcForm(s) {
  const isNew = !s;
  s = s || { name: '', emoji: '✂️', price: 0, color: COLORS[db.services.length % COLORS.length], active: true };
  openModal(`${modalHead(isNew ? 'Novo serviço' : 'Editar serviço')}
    <div class="grid2">
      <div class="field"><label>Nome</label><input class="input" id="sName" value="${esc(s.name)}" placeholder="Ex.: Pigmentação"></div>
      <div class="field"><label>Ícone (emoji)</label><input class="input" id="sEmoji" value="${esc(s.emoji || '')}" maxlength="12"></div>
    </div>
    <div class="field"><label>Preço (opcional, para o faturamento)</label><input class="input" id="sPrice" type="number" min="0" step="0.01" value="${s.price || ''}" placeholder="Ex.: 35"></div>
    <div class="field"><label>Cor</label>${colorPicker(s.color)}</div>
    <label class="check"><input type="checkbox" id="sActive" ${s.active !== false ? 'checked' : ''}> Mostrar como botão para os barbeiros</label>
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="saveSvc" data-id="${s.id || ''}">${ic('check')} Salvar</button></div>`);
}
function manualAtendForm() {
  const svcs = activeServices();
  openModal(`${modalHead('Lançar atendimento')}
    <p style="font-size:13px;color:var(--muted);margin-bottom:14px">Use para registrar um atendimento que o barbeiro esqueceu de marcar.</p>
    <div class="field"><label>Barbeiro</label><select class="input" id="maUser">${db.users.filter((u) => u.active).map((u) => `<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select></div>
    <div class="grid2">
      <div class="field"><label>Data</label><input class="input" type="date" id="maDate" value="${today()}" max="${today()}"></div>
      <div class="field"><label>Hora</label><input class="input" type="time" id="maTime" value="${nowTime()}"></div>
    </div>
    <div class="field"><label>Serviço</label><div class="svc-pick">${svcs.map((s, i) => `<label><input type="radio" name="maSvc" value="${s.id}" ${i === 0 ? 'checked' : ''}><span>${esc(s.emoji || '')} ${esc(s.name)}</span></label>`).join('')}</div></div>
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="saveManual">${ic('check')} Lançar</button></div>`);
}
function editShiftsForm(uid) {
  const u = userById(uid); const d = S.pontoDate; const list = dayShifts(uid, d);
  const toT = (ts) => ts ? hm(ts) : '';
  openModal(`${modalHead('Corrigir ponto')}
    <div class="person" style="margin-bottom:14px">${avatar(u)}<div><b>${esc(u.name)}</b><small>${fmtLong(d)}</small></div></div>
    ${list.map((s, i) => `<div class="grid2" data-shift="${s.id}">
      <div class="field"><label>Entrada ${list.length > 1 ? i + 1 : ''}</label><input class="input" type="time" id="shIn_${s.id}" value="${toT(s.in)}"></div>
      <div class="field"><label>Saída ${list.length > 1 ? i + 1 : ''} ${s.out ? '' : '(aberto)'}</label><input class="input" type="time" id="shOut_${s.id}" value="${toT(s.out)}"></div>
    </div>`).join('')}
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="saveShifts" data-u="${uid}">${ic('check')} Salvar</button></div>`);
}

/* ============================== AÇÕES ============================== */
const A = {
  async setupCreate() {
    const company = val('suCompany'), name = val('suName'), pin = val('suPin'), pin2 = val('suPin2');
    const fail = (m) => { S.login.msg = m; const el = $('.pin-msg'); if (el) el.textContent = m; };
    if (!name) return fail('Digite o seu nome.');
    if (!validPin(pin)) return fail('O PIN precisa ter 4 números.');
    if (pin !== pin2) return fail('Os PINs não são iguais.');
    if (company) db.settings.company = company;
    const id = uid();
    db.users.push({ id, name, cargo: 'Dono', role: 'chefe', color: COLORS[0], active: true, pinHash: await hashPin(pin, id), createdAt: Date.now() });
    ensureDefaultServices();
    addAct('criou o sistema', id);
    save();
    S.login = { step: 'pick', userId: null, pin: '', msg: '' };
    loginAs(userById(id));
  },
  pickUser(el) { S.login = { step: 'pin', userId: el.dataset.id, pin: '', msg: '' }; render(); },
  loginBack() { S.login = { step: 'pick', userId: null, pin: '', msg: '' }; render(); },
  pinKey(el) { pinInput(el.dataset.k); },

  go(el) { S.view = el.dataset.v; S.menuOpen = false; S.sideOpen = false; render(); window.scrollTo(0, 0); },
  toggleMenu() { S.menuOpen = !S.menuOpen; render(); },
  toggleSide() { S.sideOpen = !S.sideOpen; render(); },
  logout() { logout(); },
  lockNow() { const id = me.id; logout(); S.login = { step: 'pin', userId: id, pin: '', msg: '' }; render(); },
  closeModal() { closeModal(); },
  help() { helpModal(); },
  bell() { bellModal(); },
  dashMetric(el) { S.dashMetric = el.dataset.k; render(); },
  seedDemo() { seedDemo(); },

  /* atendimento em 1 toque */
  quick(el) {
    const s = svcById(el.dataset.id); if (!s) return;
    if (me.role === 'operador' && !withinHours()) { toast(`O sistema funciona ${hoursText()}`, 'err'); return; }
    const now = Date.now();
    if (lastTap[s.id] && now - lastTap[s.id] < 1500) return; // evita toque duplo
    lastTap[s.id] = now;
    const a = { id: uid(), userId: me.id, serviceId: s.id, serviceName: s.name, price: Number(s.price) || 0, date: today(), time: nowTime(), at: now, by: me.id };
    db.atend.push(a);
    startShift(me);
    const sh = openShift(me.id); if (sh) sh.lastSeen = now;
    addAct(`fez ${s.name.toLowerCase()}`);
    save(); render();
    const b = document.getElementById('q_' + s.id); if (b) { b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 900); }
    if (navigator.vibrate) navigator.vibrate(40);
    const n = atendOf(me.id, today(), today()).length;
    toast(`${s.name} registrado às ${a.time} · ${n}/${metaDia(me)} hoje`, '', `<button class="toast-btn" data-act="undoAtend" data-id="${a.id}">Desfazer</button>`, 8000);
  },
  undoAtend(el) {
    const a = db.atend.find((x) => x.id === el.dataset.id);
    el.closest('.toast')?.remove();
    if (!a) return;
    db.atend = db.atend.filter((x) => x.id !== a.id);
    addAct(`desfez ${String(a.serviceName || '').toLowerCase()}`);
    save(); render(); toast('Atendimento desfeito');
  },
  async delAtend(el) {
    const a = db.atend.find((x) => x.id === el.dataset.id); if (!a || !canDelete(a)) return;
    if (!(await ask(`Apagar <b>${esc(a.serviceName)}</b> de ${fmtDate(a.date)} às ${esc(a.time)}?`, 'Apagar', true))) return;
    db.atend = db.atend.filter((x) => x.id !== a.id);
    addAct(`apagou um atendimento (${String(a.serviceName || '').toLowerCase()})`);
    save(); render();
  },
  manualAtend() { if (!activeServices().length) return toast('Cadastre os serviços primeiro', 'err'); manualAtendForm(); },
  saveManual() {
    const s = svcById($('input[name=maSvc]:checked')?.value); const u = userById(val('maUser'));
    if (!s || !u) return toast('Escolha o barbeiro e o serviço', 'err');
    const date = val('maDate') || today(), time = val('maTime') || nowTime();
    const at = parseISO(date).getTime() + toMin(time) * 60000;
    db.atend.push({ id: uid(), userId: u.id, serviceId: s.id, serviceName: s.name, price: Number(s.price) || 0, date, time, at, by: me.id });
    db.atend.sort((a, b) => a.at - b.at);
    addAct(`lançou ${s.name.toLowerCase()} para ${firstName(u)}`);
    save(); closeModal(); render(); toast('Atendimento lançado');
  },
  atRange(el) {
    const t = today(); const k = el.dataset.k;
    const r = { hoje: [t, t], ontem: [addDays(t, -1), addDays(t, -1)], 7: [addDays(t, -6), t], mes: [monthStart(), t] }[k];
    S.atFilter.from = r[0]; S.atFilter.to = r[1]; render();
  },
  exportAtend(el) {
    let list, name;
    if (el.dataset.rep) { const [f, t] = reportRange(); list = atendOf(S.report.op, f, t); name = `atendimentos_${f}_a_${t}.csv`; }
    else { const f = S.atFilter; list = atendOf(me.role === 'chefe' ? f.op : me.id, f.from, f.to).filter((a) => !f.svc || a.serviceId === f.svc); name = `atendimentos_${f.from}_a_${f.to}.csv`; }
    csv([['Data', 'Hora', 'Barbeiro', 'Serviço', 'Valor', 'Lançado por'], ...list.sort((a, b) => a.at - b.at).map((a) => [fmtDate(a.date), a.time, userById(a.userId)?.name || '', a.serviceName, (Number(a.price) || 0).toFixed(2).replace('.', ','), a.by && a.by !== a.userId ? userById(a.by)?.name || '' : ''])], name);
  },
  exportPonto(el) {
    let from, to, op = '';
    if (el.dataset.rep) { [from, to] = reportRange(); op = S.report.op; } else { from = addDays(S.pontoDate, -30); to = S.pontoDate; }
    const list = db.shifts.filter((s) => s.date >= from && s.date <= to && (!op || s.userId === op)).sort((a, b) => a.in - b.in);
    csv([['Data', 'Barbeiro', 'Entrada', 'Saída', 'Minutos', 'Horas', 'Encerrado por'], ...list.map((s) => [fmtDate(s.date), userById(s.userId)?.name || '', hm(s.in), s.out ? hm(s.out) : 'aberto', Math.round(shiftMin(s)), (shiftMin(s) / 60).toFixed(2).replace('.', ','), { auto: 'automático', chefe: 'chefe', operador: 'barbeiro' }[s.closedBy] || ''])], `ponto_${from}_a_${to}.csv`);
  },

  /* ponto */
  async endDay() {
    const sh = openShift(me.id);
    if (!(await ask(sh ? `Encerrar o seu expediente agora? Você entrou às <b>${hm(sh.in)}</b> (${fmtMin(shiftMin(sh))}).` : 'Sair do sistema?', 'Encerrar', true))) return;
    if (sh) endShift(sh, 'operador');
    save(); toast(sh ? `Expediente encerrado: ${fmtMin(shiftMin(sh))} hoje` : 'Até logo!'); logout();
  },
  async chefeEndShift(el) {
    const s = db.shifts.find((x) => x.id === el.dataset.id); if (!s) return;
    if (!(await ask(`Encerrar agora o expediente de <b>${esc(userById(s.userId)?.name)}</b>?`, 'Encerrar', true))) return;
    endShift(s, 'chefe'); save(); render();
  },
  pontoDay(el) { const d = addDays(S.pontoDate, Number(el.dataset.k)); if (d <= today()) { S.pontoDate = d; render(); } },
  editShifts(el) { editShiftsForm(el.dataset.u); },
  saveShifts(el) {
    const list = dayShifts(el.dataset.u, S.pontoDate);
    for (const s of list) {
      const i = val('shIn_' + s.id), o = val('shOut_' + s.id);
      if (!i) return toast('Informe a entrada', 'err');
      const base = parseISO(s.date).getTime();
      const tin = base + toMin(i) * 60000; const tout = o ? base + toMin(o) * 60000 : null;
      if (tout && tout <= tin) return toast('A saída precisa ser depois da entrada', 'err');
      s.in = tin; if (tout) { s.out = tout; s.closedBy = s.closedBy || 'chefe'; } else if (s.date !== today()) return toast('Informe a saída', 'err'); else s.out = null;
    }
    addAct(`corrigiu o ponto de ${firstName(userById(el.dataset.u))}`); save(); closeModal(); render(); toast('Ponto corrigido');
  },

  /* tarefas */
  taskMode(el) { S.taskMode = el.dataset.k; render(); },
  newTask() { if (me.role === 'chefe') taskForm(); },
  editTask(el) { const t = taskById(el.dataset.id); if (t && me.role === 'chefe') taskForm(t); },
  openTask(el) { const t = taskById(el.dataset.id); if (t) taskDetail(t); },
  saveTask(el) {
    const title = val('tTitle'); if (!title) return toast('Dê um título para a tarefa', 'err');
    const data = { title, desc: val('tDesc'), assignedTo: val('tOp'), priority: val('tPrio'), due: val('tDue'), status: val('tStatus') };
    let t = taskById(el.dataset.id);
    if (t) { const po = t.assignedTo, ps = t.status; Object.assign(t, data); if (po !== t.assignedTo) t.seen = false; if (ps !== t.status) applyStatusSide(t, ps); addAct(`editou a tarefa “${title}”`); }
    else { t = Object.assign({ id: uid(), createdBy: me.id, createdAt: Date.now(), comments: [], seen: false }, data); applyStatusSide(t, 'pendente'); db.tasks.unshift(t); const u = userById(t.assignedTo); addAct(`criou a tarefa “${title}”${u ? ' para ' + firstName(u) : ''}`); }
    save(); closeModal(); render(); toast('Tarefa salva');
  },
  async delTask(el) {
    const t = taskById(el.dataset.id); if (!t) return;
    if (!(await ask(`Excluir a tarefa <b>${esc(t.title)}</b>?`, 'Excluir', true))) return;
    db.tasks = db.tasks.filter((x) => x.id !== t.id); addAct(`excluiu a tarefa “${t.title}”`); save(); render();
  },
  taskStatus(el) {
    const t = taskById(el.dataset.id); if (!t) return;
    const prev = t.status; t.status = el.dataset.s; applyStatusSide(t, prev);
    addAct(`${{ andamento: prev === 'concluida' ? 'reabriu' : 'iniciou', concluida: 'concluiu' }[t.status] || 'alterou'} a tarefa “${t.title}”`);
    save(); render(); taskDetail(t);
  },
  addComment(el) {
    const t = taskById(el.dataset.id); const text = val('cText'); if (!t || !text) return;
    (t.comments = t.comments || []).push({ userId: me.id, at: Date.now(), text });
    save(); render(); taskDetail(t);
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
      if (u.role === 'chefe' && u.active && (role !== 'chefe' || !active) && activeChefes().length <= 1) return toast('É preciso ter pelo menos um chefe ativo', 'err');
      if (u.id === me.id && (!active || role !== 'chefe') && !(await ask('Você está tirando o seu próprio acesso de chefe. Continuar?', 'Continuar', true))) return;
    }
    const data = { name, cargo: val('uCargo'), role, color: val('uColor') || COLORS[0], active, metaDia: parseInt(val('uMetaDia'), 10) || null, metaMes: parseInt(val('uMetaMes'), 10) || null };
    if (u) { Object.assign(u, data); if (pin) u.pinHash = await hashPin(pin, u.id); addAct(`atualizou o cadastro de ${name.split(' ')[0]}`); }
    else { const id = uid(); u = Object.assign({ id, createdAt: Date.now(), pinHash: await hashPin(pin, id) }, data); db.users.push(u); addAct(`cadastrou ${name.split(' ')[0]}`); }
    if (!u.active) { const s = openShift(u.id); if (s) endShift(s, 'chefe'); }
    save(); closeModal();
    if (u.id === me.id && (!u.active || u.role !== 'chefe')) { logout(); return; }
    me = userById(me.id); render(); toast('Cadastro salvo');
  },
  resetPin(el) {
    const u = userById(el.dataset.id); if (!u) return;
    openModal(`${modalHead('Definir PIN')}
      <div class="person" style="margin-bottom:16px">${avatar(u)}<div><b>${esc(u.name)}</b><small>${roleName(u)}</small></div></div>
      <div class="grid2"><div class="field"><label>Novo PIN (4 números)</label><input class="input" id="rpPin" type="password" inputmode="numeric" maxlength="4"></div>
      <div class="field"><label>Repita</label><input class="input" id="rpPin2" type="password" inputmode="numeric" maxlength="4"></div></div>
      <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="savePin" data-id="${u.id}">${ic('key')} Salvar PIN</button></div>`);
  },
  async savePin(el) {
    const u = userById(el.dataset.id); const p = val('rpPin');
    if (!validPin(p)) return toast('O PIN precisa ter 4 números', 'err');
    if (p !== val('rpPin2')) return toast('Os PINs não são iguais', 'err');
    u.pinHash = await hashPin(p, u.id); delete S.attempts[u.id];
    addAct(`redefiniu o PIN de ${firstName(u)}`); save(); closeModal(); toast('PIN atualizado');
  },
  async delUser(el) {
    const u = userById(el.dataset.id); if (!u || u.id === me.id) return;
    if (u.role === 'chefe' && u.active && activeChefes().length <= 1) return toast('É preciso ter pelo menos um chefe ativo', 'err');
    if (!(await ask(`Excluir <b>${esc(u.name)}</b>? Os atendimentos e o ponto continuam no histórico. Se preferir, só desative o cadastro.`, 'Excluir', true))) return;
    db.users = db.users.filter((x) => x.id !== u.id);
    db.tasks.forEach((t) => { if (t.assignedTo === u.id) t.assignedTo = ''; });
    const s = openShift(u.id); if (s) s.out = Date.now();
    addAct(`excluiu o cadastro de ${firstName(u)}`); save(); closeModal(); render();
  },
  viewUser(el) { S.atFilter.op = el.dataset.id; S.atFilter.from = monthStart(); S.atFilter.to = today(); S.view = 'atendimentos'; render(); },
  teamRole(el) { S.teamFilter.role = el.dataset.k; render(); },

  /* serviços */
  newSvc() { svcForm(); },
  editSvc(el) { const s = svcById(el.dataset.id); if (s) svcForm(s); },
  saveSvc(el) {
    const name = val('sName'); if (!name) return toast('Digite o nome do serviço', 'err');
    const data = { name, emoji: val('sEmoji'), price: parseFloat(val('sPrice').replace(',', '.')) || 0, color: val('uColor') || COLORS[0], active: $('#sActive').checked };
    const s = svcById(el.dataset.id);
    if (s) Object.assign(s, data); else db.services.push(Object.assign({ id: uid(), order: db.services.length, desc: '' }, data));
    addAct(`${s ? 'editou' : 'criou'} o serviço “${name}”`); save(); closeModal(); render(); toast('Serviço salvo');
  },
  async delSvc(el) {
    const s = svcById(el.dataset.id); if (!s) return;
    const used = db.atend.some((a) => a.serviceId === s.id);
    if (!(await ask(`Excluir o serviço <b>${esc(s.name)}</b>?${used ? ' Os atendimentos já feitos continuam no histórico com o nome do serviço. Se quiser só tirar o botão, edite e desmarque “Mostrar como botão”.' : ''}`, 'Excluir', true))) return;
    db.services = db.services.filter((x) => x.id !== s.id); save(); render();
  },
  moveSvc(el) {
    const list = db.services.slice().sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    const i = list.findIndex((s) => s.id === el.dataset.id); const j = i + Number(el.dataset.k);
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]]; list.forEach((s, k) => { s.order = k; });
    save(); render();
  },
  addDefaults() { if (ensureDefaultServices()) { addAct('criou os serviços padrão'); save(); render(); toast('Serviços criados'); } },

  /* relatórios */
  repPeriod(el) { S.report.period = el.dataset.k; render(); },
  print() { window.print(); },

  /* ajustes */
  async changeMyPin() {
    const cur = val('pinCur'), p = val('pinNew'), p2 = val('pinNew2');
    if ((await hashPin(cur, me.id)) !== me.pinHash) return toast('PIN atual incorreto', 'err');
    if (!validPin(p)) return toast('O novo PIN precisa ter 4 números', 'err');
    if (p !== p2) return toast('Os PINs não são iguais', 'err');
    me.pinHash = await hashPin(p, me.id); save(); render(); toast('PIN alterado');
  },
  saveSettings() {
    const st = db.settings;
    const open = val('stOpen') || '09:00', close = val('stClose') || '23:59';
    if (toMin(close) <= toMin(open)) return toast('O horário de fechar precisa ser depois do de abrir', 'err');
    st.company = val('stCompany') || 'Minha Barbearia';
    st.metaDia = Math.max(1, parseInt(val('stMetaDia'), 10) || 10);
    st.metaMes = Math.max(1, parseInt(val('stMetaMes'), 10) || 250);
    st.openTime = open; st.closeTime = close;
    st.lockMinutes = Math.min(240, Math.max(0, parseInt(val('stLock'), 10) || 0));
    save(); render(); toast('Ajustes salvos');
  },
  exportJson() { download(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }), `backup_barbearia_${today()}.json`); },
  importJson() { $('#importFile').click(); },
  async wipeAll() {
    if (!(await ask(`Apagar <b>todos</b> os dados?${cloud ? ' Isso apaga também no banco online, <b>em todos os celulares</b>.' : ''} Não pode ser desfeito.`, 'Apagar tudo', true))) return;
    db = emptyDb(); save(); if (cloud) { await cloudPush(); disconnectCloud(); } localStorage.removeItem(SKEY); me = null; S.login = { step: 'setup', userId: null, pin: '', msg: '' }; render();
  },
};

const C = {
  taskOp(el) { S.taskFilter.op = el.value; render(); },
  taskPrio(el) { S.taskFilter.prio = el.value; render(); },
  atOp(el) { S.atFilter.op = el.value; render(); },
  atSvc(el) { S.atFilter.svc = el.value; render(); },
  atFrom(el) { S.atFilter.from = el.value; render(); },
  atTo(el) { S.atFilter.to = el.value; render(); },
  pontoDate(el) { if (el.value) { S.pontoDate = el.value; render(); } },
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
        if (!(await ask(`Substituir os dados atuais pelo backup (${plural(d.users.length, 'pessoa', 'pessoas')})?`, 'Importar', true))) return;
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
function csv(rows, name) {
  const txt = '﻿' + rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
  download(new Blob([txt], { type: 'text/csv;charset=utf-8' }), name);
}

/* ---------- PIN / sessão ---------- */
async function pinInput(k) {
  const L = S.login;
  if (L.step !== 'pin' || L.busy) return;
  const lock = S.attempts[L.userId];
  if (lock && lock.until > Date.now()) { render(); return; }
  if (k === 'del') L.pin = L.pin.slice(0, -1);
  else if (/^\d$/.test(k) && L.pin.length < 4) L.pin += k;
  L.msg = '';
  updatePinDots();
  if (L.pin.length === 4) {
    L.busy = true;
    const u = userById(L.userId);
    const ok = u && (await hashPin(L.pin, u.id)) === u.pinHash;
    L.busy = false;
    if (ok) {
      delete S.attempts[u.id];
      if (u.role === 'operador' && !withinHours()) { L.pin = ''; L.msg = `Fora do horário. O sistema funciona ${hoursText()}.`; render(); return; }
      loginAs(u); return;
    }
    const a = S.attempts[L.userId] = S.attempts[L.userId] || { count: 0, until: 0 };
    a.count++;
    if (a.count >= 5) { a.until = Date.now() + 30000; a.count = 0; L.msg = ''; }
    else L.msg = `PIN incorreto. ${5 - a.count} tentativa(s) restante(s).`;
    L.pin = '';
    render();
    $('#pinDots')?.classList.add('shake');
  }
}
function updatePinDots() {
  $$('#pinDots i').forEach((d, i) => d.classList.toggle('on', i < S.login.pin.length));
  const m = $('#pinMsg'); if (m) m.textContent = S.login.msg;
}
function loginAs(u) {
  me = u; u.lastLogin = Date.now();
  const started = startShift(u);
  if (!started) addAct('entrou no sistema', u.id);
  if (u.role === 'chefe' && !db.services.length) ensureDefaultServices();
  save();
  S.view = defaultView(); S.menuOpen = false; lastActivity = Date.now(); touchSession();
  S.atFilter = { op: '', svc: '', from: today(), to: today() };
  S.taskFilter = { q: '', op: '', svc: '', prio: '' };
  S.pontoDate = today();
  render();
  toast(started ? `Bom trabalho, ${firstName(u)}! Entrada registrada às ${hm(openShift(u.id).in)}` : `Bem-vindo(a), ${firstName(u)}!`);
}
function logout() {
  closeModal(true);
  me = null; localStorage.removeItem(SKEY);
  S.login = { step: 'pick', userId: null, pin: '', msg: '' }; S.menuOpen = false; S.sideOpen = false;
  render();
}

function bellModal() {
  const items = [];
  if (me.role === 'chefe') {
    db.tasks.filter(isLate).forEach((t) => items.push({ ic: 'alert', t: `Tarefa atrasada: ${t.title}`, s: `prazo ${fmtDate(t.due)}`, act: `data-act="openTask" data-id="${t.id}"` }));
    if (withinHours() && nowHM() > openMin() + 60) operators().filter((u) => !dayShifts(u.id, today()).length).forEach((u) => items.push({ ic: 'clock', t: `${u.name} ainda não entrou hoje`, s: `o sistema abriu às ${db.settings.openTime}`, act: 'data-act="go" data-v="ponto"' }));
  } else {
    db.tasks.filter((t) => t.assignedTo === me.id && t.status === 'pendente' && !t.seen).forEach((t) => items.push({ ic: 'clipboard', t: `Nova tarefa: ${t.title}`, s: t.due ? 'prazo ' + fmtDate(t.due) : 'sem prazo', act: `data-act="openTask" data-id="${t.id}"` }));
  }
  openModal(`${modalHead('Avisos')}
    ${items.length ? items.map((x) => `<div class="log-item" style="cursor:pointer" ${x.act}><div class="stat-ic" style="background:var(--accent-soft);color:var(--accent);width:36px;height:36px;border-radius:50%;display:grid;place-items:center;flex-shrink:0">${ic(x.ic)}</div><div class="log-body"><p>${esc(x.t)}</p><small style="color:var(--muted)">${x.s}</small></div></div>`).join('') : emptyBox('bell', 'Nenhum aviso. Tudo em dia!')}`);
}
function helpModal() {
  openModal(`${modalHead('Como usar')}
    <div style="font-size:13px;line-height:1.8;color:#4A5063">
      <p><b>Entrar:</b> toque no seu nome e digite o PIN. Para barbeiros, isso já registra a <b>entrada</b> no ponto.</p>
      <p><b>Barbeiro:</b> terminou o atendimento? Toque no serviço (Apenas corte, Corte + barba…). Data e hora são salvas na hora. Tocou errado? <b>Desfazer</b>.</p>
      <p><b>Expediente:</b> o sistema funciona ${hoursText()}. Toque em <b>Encerrar expediente</b> ao ir embora, ou ele encerra sozinho às ${esc(db.settings.closeTime)}.</p>
      <p><b>Chefe:</b> acompanha atendimentos, metas e ponto de cada barbeiro, lança atendimentos esquecidos e corrige o ponto.</p>
    </div>`);
}

async function seedDemo() {
  if (!(await ask('Adicionar barbeiros, atendimentos e ponto de exemplo? Os seus dados atuais são mantidos.', 'Adicionar'))) return;
  ensureDefaultServices();
  [35, 55, 25, 15, 65].forEach((p, i) => { const s = db.services.find((x) => x.name === DEFAULT_SERVICES[i][0]); if (s && !s.price) s.price = p; });
  const svcs = activeServices();
  const people = [['Rafael Costa', '1111', '#B44CEB'], ['Bruno Lima', '2222', '#19A7D6'], ['Diego Rocha', '3333', '#2DBE4E'], ['Lucas Martins', '4444', '#E8A317']];
  const ops = [];
  for (const [name, pin, color] of people) {
    let u = db.users.find((x) => x.name === name);
    if (!u) { const id = uid(); u = { id, name, cargo: 'Barbeiro', role: 'operador', color, active: true, createdAt: Date.now(), pinHash: await hashPin(pin, id) }; db.users.push(u); }
    ops.push(u);
  }
  let seed = 11; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const weights = [0.4, 0.25, 0.15, 0.08, 0.12];
  const pick = () => { let r = rnd(), acc = 0; for (let i = 0; i < svcs.length; i++) { acc += weights[i] || 0.05; if (r <= acc) return svcs[i]; } return svcs[0]; };
  const t = today();
  for (let d = 6; d >= 0; d--) {
    const date = addDays(t, -d);
    if (parseISO(date).getDay() === 0) continue;
    const base = parseISO(date).getTime();
    ops.forEach((u) => {
      const inMin = 9 * 60 + Math.floor(rnd() * 40);
      const outMin = d === 0 ? null : 19 * 60 + Math.floor(rnd() * 180);
      const limit = d === 0 ? Math.min(nowHM(), 23 * 60) : outMin;
      if (d === 0 && nowHM() < inMin) return;
      db.shifts.push({ id: uid(), userId: u.id, date, in: base + inMin * 60000, out: outMin ? base + outMin * 60000 : null, lastSeen: d === 0 ? Date.now() : base + outMin * 60000, closedBy: outMin ? 'operador' : '' });
      let m = inMin + 10 + Math.floor(rnd() * 20);
      while (m < limit - 20) {
        const s = pick();
        db.atend.push({ id: uid(), userId: u.id, serviceId: s.id, serviceName: s.name, price: s.price || 0, date, time: `${z(Math.floor(m / 60))}:${z(m % 60)}`, at: base + m * 60000, by: u.id });
        m += 30 + Math.floor(rnd() * 50);
      }
    });
  }
  db.atend.sort((a, b) => a.at - b.at);
  if (!db.tasks.length) {
    db.tasks.push({ id: uid(), title: 'Repor pomadas e shampoo', desc: 'Conferir estoque do balcão.', assignedTo: ops[0].id, priority: 'media', due: addDays(t, 1), status: 'pendente', createdBy: me.id, createdAt: Date.now(), comments: [], seen: false });
    db.tasks.push({ id: uid(), title: 'Limpar e afiar as navalhas', desc: '', assignedTo: ops[1].id, priority: 'alta', due: t, status: 'andamento', createdBy: me.id, createdAt: Date.now() - 86400000, comments: [], seen: true, startedAt: Date.now() });
  }
  addAct('adicionou dados de exemplo');
  save(); render(); toast('Dados de exemplo adicionados');
}
/* ============================== BANCO ONLINE (Supabase) ==============================
   Cada item (pessoa, tarefa, registro…) vira uma linha no banco. Ao salvar, o app compara
   com a última versão conhecida e envia só o que mudou. A cada poucos segundos busca o que
   os outros celulares mudaram. Sem internet, guarda as mudanças e envia depois. */
const CKEY = 'gestao.cloud', SHKEY = 'gestao.shadow', PKEY = 'gestao.pending';
const COLL = { user: 'users', service: 'services', task: 'tasks', atend: 'atend', shift: 'shifts', log: 'logs', act: 'activity' };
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
    db.atend.sort((a, b) => a.at - b.at);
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
  if (!el || el.disabled) return;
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
    else if (e.key === 'Escape') A.loginBack();
  }
  if (!me && S.login.step === 'setup' && e.key === 'Enter' && !$('#modalBg')) A.setupCreate();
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
  $$('[data-dur]').forEach((el) => { el.textContent = fmtMin((Date.now() - Number(el.dataset.dur)) / 60000 + Number(el.dataset.base || 0)); });
}
let lastBeat = 0, lastShiftCheck = 0;
setInterval(() => {
  tick();
  const now = Date.now();
  if (now - lastShiftCheck > 20000) {
    lastShiftCheck = now;
    if (closeStaleShifts()) { save(); if (me && !$('#modalBg')) render(); }
  }
  if (me) {
    if (me.role === 'operador') {
      if (!withinHours()) {
        const s = openShift(me.id); if (s) { endShift(s, 'auto'); save(); }
        logout(); toast(`Sistema encerrado. Volta a abrir às ${db.settings.openTime}.`, '', '', 8000); return;
      }
      if (now - lastBeat > 60000 && document.visibilityState === 'visible') {
        lastBeat = now;
        const s = openShift(me.id);
        if (s) { s.lastSeen = now; save(); } else { startShift(me); save(); render(); }
      }
    } else {
      const mins = db.settings.lockMinutes || 0;
      if (mins && now - lastActivity > mins * 60000) { const id = me.id; logout(); S.login = { step: 'pin', userId: id, pin: '', msg: 'Tela bloqueada por inatividade' }; render(); }
    }
  } else if (S.login.step === 'pin') {
    const lock = S.attempts[S.login.userId];
    if (lock && lock.until) { const m = $('#pinMsg'); if (lock.until > now) { if (m) m.textContent = `Muitas tentativas. Aguarde ${Math.ceil((lock.until - now) / 1000)}s`; } else { lock.until = 0; if (m) m.textContent = ''; } }
  }
}, 1000);
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  db = load();
  if (me) { me = userById(me.id); if (!me || !me.active) { logout(); return; } }
  if (!$('#modalBg')) render();
});

if (closeStaleShifts()) save();
restoreSession();
render();
if (cloud) cloudPull().then(() => {
  if (closeStaleShifts()) save();
  if (me && me.role === 'chefe' && !db.services.length && ensureDefaultServices()) { save(); render(); }
  cloudDiff();
});
handleJoinHash();
