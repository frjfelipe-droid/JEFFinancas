/* Gestão de Barbearia — chefes e barbeiros, login por PIN, atendimentos em 1 toque e ponto automático.
   Tudo fica salvo no navegador (localStorage). Sem servidor. */
'use strict';

/* ============================== ÍCONES ============================== */
const ICONS = {
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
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
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  pix: '<rect x="5.5" y="5.5" width="13" height="13" rx="3" transform="rotate(45 12 12)"/><path d="M9.5 12h5"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="15" x2="10" y2="15"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  chevrons: '<polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/>',
  chevdown: '<polyline points="6 9 12 15 18 9"/>',
  activity: '<line x1="6" y1="20" x2="6" y2="13"/><line x1="12" y1="20" x2="12" y2="8"/><line x1="18" y1="20" x2="18" y2="4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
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
const isMobile = () => window.innerWidth <= 900;

/* ============================== DADOS ============================== */
const KEY = 'gestao.db.v1';
const SKEY = 'gestao.session';
const DEFAULT_CHEFE_CODE = '9245';
const DEFAULT_OP_CODE = '5678';
const DEFAULT_SERVICES = [
  ['Apenas corte', '✂️', '#F2522E'],
  ['Corte + barba', '✂️🧔', '#7C5CFC'],
  ['Apenas barba', '🧔', '#16A5D8'],
  ['Sobrancelha', '👁️', '#E3A008'],
  ['Corte + barba + sobrancelha', '✂️🧔👁️', '#22B455'],
];
const PAY = {
  pix: { label: 'PIX', sub: 'Na hora', icon: 'pix', color: '#16A5D8' },
  debito: { label: 'Débito', sub: 'Cartão de débito', icon: 'card', color: '#7C5CFC' },
  credito: { label: 'Crédito', sub: 'Cartão de crédito', icon: 'card', color: '#E84393' },
  dinheiro: { label: 'Espécie', sub: 'Dinheiro', icon: 'cash', color: '#22B455' },
};
const payChip = (k) => { const p = PAY[k]; return p ? `<span class="pay-chip" style="--c:${p.color}">${ic(p.icon)} ${p.label}</span>` : '<span style="color:var(--muted)">—</span>'; };
const emptyDb = () => ({
  version: 3,
  settings: { company: 'Minha Barbearia', metaDia: 10, metaMes: 250, openTime: '09:00', closeTime: '23:59', lockMinutes: 15, chefeHash: '', opCode: DEFAULT_OP_CODE, comissao: 50, pixType: 'cel', pixKey: '', pixName: '', pixCity: '' },
  users: [], services: [], tasks: [], atend: [], shifts: [], notifs: [], payouts: [], logs: [], activity: [],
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
const codeHash = (c) => hashPin(c, 'codigo-da-equipe');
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

/* ---------- Avisos (notificações) ---------- */
const NOTIF_STYLE = { in: ['login', '#22B455'], out: ['power', '#8B909C'], meta: ['award', '#E3A008'], task: ['clipboard', '#7C5CFC'], done: ['checksq', '#22B455'], msg: ['msg', '#F2522E'], team: ['users', '#16A5D8'] };
function notify(to, title, body, kind = 'msg', id = null, from = me?.id || 'system') {
  id = id || uid();
  if (db.notifs.some((n) => n.id === id)) return;
  db.notifs.unshift({ id, at: Date.now(), to, title, body, kind, from });
  if (db.notifs.length > 200) db.notifs.length = 200;
}
const notifForMe = (n) => me && (n.to === 'all' || n.to === me.role || n.to === me.id) && n.from !== me.id;
const myNotifs = () => db.notifs.filter(notifForMe).sort((a, b) => b.at - a.at);
const lastRead = () => Number(localStorage.getItem('gestao.read.' + me.id) || 0);
const unreadCount = () => (me ? myNotifs().filter((n) => n.at > lastRead()).length : 0);
function showSystemNotif(n) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const opts = { body: n.body, tag: n.id, icon: 'icon-192.png', badge: 'icon-192.png' };
  if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then((r) => r.showNotification(n.title, opts)).catch(() => {});
  else try { new Notification(n.title, opts); } catch (e) { /* sem suporte */ }
}
function onRemoteNotif(n) {
  if (!notifForMe(n) || Date.now() - n.at > 15 * 60000) return;
  showSystemNotif(n);
  popAlert(n);
}
function popAlert(n) {
  const old = document.querySelector('.pop-alert'); if (old) old.remove();
  const [i, c] = NOTIF_STYLE[n.kind] || NOTIF_STYLE.msg;
  const el = document.createElement('div');
  el.className = 'pop-alert'; el.setAttribute('role', 'status');
  el.innerHTML = `<div class="pa-ic" style="--c:${c}">${ic(i)}</div><div class="pa-body"><b>${esc(n.title)}</b>${n.body ? `<p>${esc(n.body)}</p>` : ''}<small>${esc(db.settings.company)} · agora</small></div><button class="pa-x" aria-label="Fechar">${ic('x')}</button><div class="pa-bar"><i></i></div>`;
  const hide = () => { if (!el.isConnected || el.classList.contains('out')) return; el.classList.add('out'); setTimeout(() => el.remove(), 350); };
  el.addEventListener('click', (e) => { hide(); if (!e.target.closest('.pa-x') && me) { S.view = 'avisos'; render(); } });
  document.body.appendChild(el);
  if (navigator.vibrate) navigator.vibrate(20);
  setTimeout(hide, 6000);
}
// convite animado para ativar os alertas
function maybeAskNotif() {
  if (!me || !('Notification' in window) || Notification.permission !== 'default') return;
  if (document.querySelector('.notif-ask') || $('#modalBg')) { setTimeout(maybeAskNotif, 4000); return; }
  const k = 'gestao.notifAsk.' + me.id;
  if (Date.now() - Number(localStorage.getItem(k) || 0) < 2 * 86400000) return;
  const el = document.createElement('div');
  el.className = 'notif-ask';
  el.innerHTML = `<div class="na-top"><div class="na-ic">${ic('bell')}</div><div style="min-width:0"><b>Ativar alertas?</b><p>${me.role === 'chefe' ? 'Saiba na hora quando um barbeiro entrar, bater a meta ou registrar atendimentos.' : 'Receba recados do chefe, tarefas e aviso quando sua comissão for paga.'}</p></div></div>
    <div class="na-f"><button class="btn" data-na="later">Agora não</button><button class="btn primary" data-na="ok">${ic('bell')} Permitir</button></div>`;
  const hide = () => { el.classList.add('out'); setTimeout(() => el.remove(), 350); };
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-na]'); if (!b) return;
    localStorage.setItem(k, String(Date.now()));
    hide();
    if (b.dataset.na === 'ok') await A.enableNotif();
  });
  document.body.appendChild(el);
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
  const s = { id: uid(), userId: u.id, date: today(), in: Date.now(), out: null, lastSeen: Date.now(), closedBy: '' };
  db.shifts.push(s);
  addAct('registrou entrada', u.id);
  notify('chefe', `${u.name} entrou`, `Entrada às ${hm(s.in)}`, 'in', 'in_' + s.id, u.id);
  return true;
}
function endShift(s, by) {
  s.out = by === 'auto' ? Math.max(s.in, Math.min(Date.now(), closeTsFor(s.date))) : Date.now();
  s.closedBy = by;
  const u = userById(s.userId);
  addAct(by === 'auto' ? `teve o expediente encerrado às ${hm(s.out)} (automático)` : by === 'chefe' ? 'teve o expediente encerrado pelo chefe' : 'encerrou o expediente', s.userId);
  const n = atendOf(s.userId, s.date, s.date).length;
  notify('chefe', `${u?.name || 'Barbeiro'} encerrou o expediente`, `${hm(s.in)}–${hm(s.out)} · ${fmtMin(shiftMin(s))} · ${plural(n, 'atendimento', 'atendimentos')}${by === 'auto' ? ' (automático)' : ''}`, 'out', 'out_' + s.id, by === 'operador' ? s.userId : 'system');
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
  view: null, renderedView: null,
  login: { step: 'home', role: '', pin: '', msg: '', busy: false, ok: false },
  attempts: {},
  dashMetric: 'qtd',
  taskMode: 'kanban',
  taskFilter: { q: '', op: '', svc: '', prio: '' },
  atFilter: { op: '', svc: '', pay: '', from: today(), to: today() },
  pontoDate: today(),
  teamFilter: { q: '' },
  report: { period: 'mes', from: addDays(today(), -6), to: today(), op: '' },
  menuOpen: false, sideOpen: false,
  mini: localStorage.getItem('gestao.mini') === '1',
  groupOpen: localStorage.getItem('gestao.group') !== '0',
  pay: '',
  com: { period: 'semana', from: today(), to: today() },
};
let lastActivity = Date.now();
let renderLater = false;
let finishing = false;

/* ---------- Tema ---------- */
const getTheme = () => localStorage.getItem('gestao.theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0B0B0C' : '#ECECEE';
}
applyTheme(getTheme());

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
  if (me && S.renderedView !== S.view) { const m = $('.main'); if (m) m.classList.add('view-anim'); S.renderedView = S.view; }
  if (!me) { S.renderedView = null; S.askedNotif = false; const na = document.querySelector('.notif-ask'); if (na) na.remove(); }
  else if (!S.askedNotif) { S.askedNotif = true; setTimeout(maybeNews, 900); setTimeout(maybeAskNotif, 1800); }
  if (keep) {
    const el = document.getElementById(keep.id);
    if (el && el !== document.body) { el.focus(); try { if (keep.s != null) el.setSelectionRange(keep.s, keep.e); } catch (e) { /* select */ } }
  }
  tick();
}
// cor do texto (preto ou branco) com mais contraste sobre a cor de fundo
function inkOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '')); if (!m) return '#fff';
  const n = parseInt(m[1], 16), f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
  return (1.05 / (L + 0.05)) >= ((L + 0.05) / 0.05) ? '#fff' : '#121214';
}
const roleName = (u) => (u.role === 'chefe' ? 'Chefe' : 'Barbeiro');
function avatar(u, size = '') {
  if (!u) return `<div class="avatar ${size}" style="background:#9AA0AE">?</div>`;
  const c = u.color || COLORS[0];
  return `<div class="avatar ${size}" style="background:${esc(c)};color:${inkOn(c)}">${esc(initials(u.name))}</div>`;
}
const emptyBox = (icon, text) => `<div class="empty">${ic(icon)}<div>${text}</div></div>`;
const progress = (v, max) => { const p = Math.min(100, Math.round((v / Math.max(1, max)) * 100)); return `<div class="progress"><i style="width:${p}%;${p >= 100 ? 'background:var(--green)' : ''}"></i></div>`; };
const MB_MARK = '<svg viewBox="8 0 184 118" fill="currentColor" aria-hidden="true"><g class="crown"><path d="M78 36 L73.5 13 L89 24 L100 7 L111 24 L126.5 13 L122 36 Z"/><circle cx="73.5" cy="11" r="3"/><circle cx="100" cy="5" r="3.2"/><circle cx="126.5" cy="11" r="3"/></g><g class="mb"><path transform="translate(16.65 112)" d="M5.7 0.0V-70.0H25.1L53.1 -24.3H42.900000000000006L70.10000000000001 -70.0H89.5L89.7 0.0H68.2L68.0 -37.6H71.4L52.800000000000004 -6.300000000000001H42.400000000000006L23.0 -37.6H27.200000000000003V0.0ZM95.10000000000001 0.0V-70.0H132.5Q147.0 -70.0 153.9 -64.85Q160.8 -59.7 160.8 -51.7Q160.8 -46.400000000000006 157.85000000000002 -42.25Q154.9 -38.1 149.3 -35.7Q143.70000000000002 -33.300000000000004 135.5 -33.300000000000004L137.5 -38.7Q145.70000000000002 -38.7 151.65000000000003 -36.400000000000006Q157.60000000000002 -34.1 160.85000000000002 -29.75Q164.10000000000002 -25.400000000000002 164.10000000000002 -19.3Q164.10000000000002 -10.200000000000001 156.55 -5.1000000000000005Q149.0 0.0 134.5 0.0ZM118.30000000000001 -16.5H132.5Q136.4 -16.5 138.35000000000002 -17.9Q140.3 -19.3 140.3 -22.0Q140.3 -24.700000000000003 138.35000000000002 -26.1Q136.4 -27.5 132.5 -27.5H116.7V-43.1H129.3Q133.3 -43.1 135.15 -44.45Q137.0 -45.800000000000004 137.0 -48.300000000000004Q137.0 -50.900000000000006 135.15 -52.2Q133.3 -53.5 129.3 -53.5H118.30000000000001Z"/></g></svg>';
const logo = () => `<div class="logo mb-logo">${MB_MARK}</div>`;
const themeBtn = () => `<button class="icon-btn" data-act="toggleTheme" title="Mudar tema">${ic(getTheme() === 'dark' ? 'sun' : 'moon')}</button>`;

/* ---------- LOGIN ---------- */
function loginHtml() {
  const L = S.login;
  let body = '';
  if (L.step === 'home') {
    body = `
      <h2>Entrar</h2>
      <p class="sub">Escolha como você vai entrar.</p>
      <div class="role-pick">
        <button class="role-btn" data-act="pickRole" data-r="chefe"><span class="ri">${ic('shield')}</span><span><b>Chefe</b><small>Gestão, equipe e relatórios</small></span>${ic('arrow')}</button>
        <button class="role-btn op" data-act="pickRole" data-r="operador"><span class="ri">${ic('scissors')}</span><span><b>Operador</b><small>Barbeiro: registrar atendimentos</small></span>${ic('arrow')}</button>
      </div>`;
  } else if (L.step === 'code') {
    const lock = S.attempts[L.role];
    const locked = lock && lock.until > Date.now();
    body = `
      <div class="pin-head">
        <button class="back" data-act="loginBack" title="Voltar">${ic('back')}</button>
        <div><b style="font-size:16px;font-weight:600">${L.role === 'chefe' ? 'Entrar como chefe' : 'Entrar como operador'}</b><br><small style="color:var(--muted)">Digite a senha de 4 números</small></div>
      </div>
      ${L.role === 'operador' && !withinHours() ? `<div class="closed-note">${ic('clock')} Fora do horário: o sistema dos barbeiros funciona ${hoursText()}.</div>` : ''}
      <div class="pin-dots" id="pinDots">${[0, 1, 2, 3].map((i) => `<i class="${i < L.pin.length ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pin-msg" id="pinMsg">${locked ? `Muitas tentativas. Aguarde ${Math.ceil((lock.until - Date.now()) / 1000)}s` : esc(L.msg)}</div>
      <div class="keypad">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-act="pinKey" data-k="${n}">${n}</button>`).join('')}
        <button data-act="pinKey" data-k="del" title="Apagar">${ic('backspace')}</button>
        <button data-act="pinKey" data-k="0">0</button>
        <button class="k-ok" data-act="pinKey" data-k="ok" title="Entrar">${ic('arrow')}</button>
      </div>`;
  } else {
    const list = (L.role === 'chefe' ? activeChefes() : operators()).sort((a, b) => a.name.localeCompare(b.name));
    body = `
      <div class="pin-head">
        <button class="back" data-act="loginBack" title="Voltar">${ic('back')}</button>
        <div><b style="font-size:16px;font-weight:600">Quem é você?</b><br><small style="color:var(--muted)">Toque no seu nome</small></div>
      </div>
      <div class="user-grid">
        ${list.map((u) => `<button class="user-card" data-act="pickUser" data-id="${u.id}">${avatar(u, 'lg')}<span class="nm">${esc(u.name)}</span></button>`).join('')}
      </div>
      ${L.role === 'operador' ? '<p class="sub" style="text-align:center;margin:14px 0 0;font-size:12px">Ao entrar, a sua <b>entrada</b> no ponto é registrada.</p>' : ''}`;
  }
  return `
  <div class="login-wrap">
    <div class="login-box">
      <div class="login-brand">${logo()}<div><b>${esc(db.settings.company)}</b><small>${fmtLong(today())}</small></div><div style="margin-left:auto">${themeBtn()}</div></div>
      <div class="login-step" key="${L.step}">${body}</div>
      <div class="login-foot">
        ${cloud ? `<span>${ic('cloud')} Conectado à equipe</span>` : `<button class="link-btn" data-act="joinOpen">${ic('cloud')} Recebeu o link do chefe? Conectar</button>`}
      </div>
    </div>
  </div>`;
}

/* ---------- SHELL ---------- */
function navFor() {
  const chefe = me.role === 'chefe';
  const t = today();
  const online = operators().filter((u) => openShift(u.id)).length;
  const lateT = db.tasks.filter(isLate).length;
  const myT = db.tasks.filter((x) => x.assignedTo === me.id && isOpen(x)).length;
  const menu = chefe ? [
    { v: 'dashboard', l: 'Início', i: 'home' },
    { group: 'Atividade', i: 'activity', children: [
      { v: 'atendimentos', l: 'Atendimentos', dot: '#7C5CFC' },
      { v: 'ponto', l: 'Ponto', dot: '#E84393' },
      { v: 'comissoes', l: 'Comissões', dot: '#22B455' },
      { v: 'relatorios', l: 'Relatórios', dot: '#F2522E' }] },
    { v: 'equipe', l: 'Equipe', i: 'users', badge: online || '' },
    { v: 'servicos', l: 'Serviços', i: 'tag' },
    { v: 'tarefas', l: 'Tarefas', i: 'clipboard', badge: lateT || '', hot: true },
  ] : [
    { v: 'inicio', l: 'Atender', i: 'scissors' },
    { group: 'Atividade', i: 'activity', children: [
      { v: 'atendimentos', l: 'Meus atendimentos', dot: '#7C5CFC' },
      { v: 'ponto', l: 'Meu ponto', dot: '#E84393' },
      { v: 'comissoes', l: 'Minhas comissões', dot: '#22B455' }] },
    ...(db.tasks.some((x) => x.assignedTo === me.id) ? [{ v: 'tarefas', l: 'Tarefas', i: 'clipboard', badge: myT || '' }] : []),
  ];
  const n = unreadCount();
  const other = [
    { v: 'avisos', l: 'Avisos', i: 'bell', badge: n || '', hot: true },
    { act: 'news', l: 'Novidades', i: 'award' },
    { act: 'tutorial', l: 'Tutorial', i: 'help' },
    { v: 'ajustes', l: 'Ajustes', i: 'settings' },
  ];
  void t;
  return [['Menu', menu], ['Outros', other]];
}
function sideItem(it) {
  if (it.group) {
    const anyOn = it.children.some((c) => c.v === S.view);
    const open = S.groupOpen || S.mini;
    return `<button class="s-item ${anyOn && !open ? 'on' : ''} ${open ? 'open' : ''}" data-act="toggleGroup" data-tip="${it.group}">${ic(it.i)}<span class="lbl">${it.group}</span>${ic('chevdown', 'chev')}</button>
      <div class="s-sub ${open ? '' : 'closed'}"><div>${it.children.map((c) => `<button class="s-subitem ${S.view === c.v ? 'on' : ''}" data-act="go" data-v="${c.v}" data-tip="${c.l}"><span class="sdot" style="background:${c.dot}"></span><span class="lbl">${c.l}</span></button>`).join('')}</div></div>`;
  }
  return `<button class="s-item ${S.view === it.v ? 'on' : ''}" ${it.act ? `data-act="${it.act}"` : `data-act="go" data-v="${it.v}"`} data-tip="${it.l}">${ic(it.i)}<span class="lbl">${it.l}</span>${it.badge ? `<span class="s-badge ${it.hot ? 'hot' : ''}">${it.badge}</span>` : ''}</button>`;
}
function bottomNav() {
  const n = unreadCount();
  const items = me.role === 'chefe'
    ? [['dashboard', 'Início', 'home'], ['atendimentos', 'Atendim.', 'scissors'], ['ponto', 'Ponto', 'clock'], ['equipe', 'Equipe', 'users']]
    : [['inicio', 'Atender', 'scissors'], ['atendimentos', 'Histórico', 'list'], ['ponto', 'Ponto', 'clock'], ['avisos', 'Avisos', 'bell']];
  return `<nav class="bottom-nav">${items.map(([v, l, i]) => `<button class="${S.view === v ? 'on' : ''}" data-act="go" data-v="${v}">${ic(i)}<span>${l}</span>${v === 'avisos' && n ? `<span class="bdot">${n}</span>` : ''}</button>`).join('')}
    <button data-act="toggleSide">${ic('menu')}<span>Mais</span>${me.role === 'chefe' && n ? `<span class="bdot">${n}</span>` : ''}</button></nav>`;
}
function appHtml() {
  const views = navFor().flatMap(([, items]) => items.flatMap((i) => (i.children ? i.children.map((c) => c.v) : [i.v]))).filter(Boolean);
  if (!views.includes(S.view)) S.view = defaultView();
  const t = today();
  const isChefe = me.role === 'chefe';
  const count = isChefe ? atendOf('', t, t).length : atendOf(me.id, t, t).length;
  const goal = isChefe ? barbers().reduce((s, u) => s + metaDia(u), 0) : metaDia(me);
  const sh = !isChefe && openShift(me.id);
  const n = unreadCount();
  return `
  <div class="layout">
    ${S.sideOpen ? '<div class="side-scrim" data-act="toggleSide"></div>' : ''}
    <aside class="sidebar ${S.mini && !isMobile() ? 'mini' : ''} ${S.sideOpen ? 'open' : ''}">
      <div class="s-head">${logo()}<span class="s-name">${esc(db.settings.company)}</span><button class="collapse-btn" data-act="toggleMini" title="Recolher menu">${ic('chevrons')}</button></div>
      <div class="s-scroll">
        ${navFor().map(([label, items], gi) => `${gi ? '<div class="s-sep"></div>' : ''}<div class="s-label">${label}</div>${items.map(sideItem).join('')}`).join('')}
      </div>
      <div class="s-foot">
        <div class="s-meta" style="margin-bottom:12px">
          <small>${isChefe ? 'META DA EQUIPE HOJE' : 'MINHA META HOJE'}</small>
          ${progress(count, goal)}
          <div class="ph"><span>${count} de ${goal}</span>${sh ? `<span>Entrada ${hm(sh.in)}</span>` : ''}</div>
        </div>
        ${!isChefe ? `<button class="btn sm block danger" data-act="endDay" data-tip="Encerrar expediente" style="position:relative">${ic('power')}<span class="lbl">Encerrar expediente</span></button>` : `<button class="btn sm block" data-act="logout" data-tip="Sair" style="position:relative">${ic('logout')}<span class="lbl">Sair</span></button>`}
      </div>
    </aside>
    <div class="main-wrap">
      <header class="topbar">
        <div class="t-brand">${logo()}<span>${esc(db.settings.company)}</span></div>
        <span class="t-date">${DIAS[parseISO(t).getDay()]}, ${fmtLong(t)}</span>
        <div class="top-actions">
          ${cloudBadge()}
          ${themeBtn()}
          <button class="icon-btn" data-act="go" data-v="avisos" title="Avisos">${ic('bell')}${n ? `<span class="dot">${n}</span>` : ''}</button>
          <div class="me">
            ${avatar(me, 'sm')}
            <div class="info"><b>${esc(me.name)}</b><small>${roleName(me)}</small></div>
            <button class="more" data-act="toggleMenu" title="Menu">${ic('more')}</button>
            ${S.menuOpen ? `<div class="me-menu">
              <button data-act="tutorial">${ic('help')} Ver tutorial</button>
              <button data-act="go" data-v="ajustes">${ic('settings')} Ajustes</button>
              ${!isChefe ? `<button data-act="endDay" class="danger">${ic('power')} Encerrar expediente</button>` : `<button data-act="lockNow">${ic('lock')} Bloquear tela</button>`}
              <button data-act="logout">${ic('logout')} Sair / trocar usuário</button>
            </div>` : ''}
          </div>
        </div>
      </header>
      <main class="main">${viewHtml()}</main>
    </div>
    ${bottomNav()}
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
    case 'comissoes': return comissoesHtml();
    case 'avisos': return avisosHtml();
    case 'ajustes': return ajustesHtml();
    default: return '';
  }
}

/* ---------- ATENDER (barbeiro) ---------- */
function inicioHtml() {
  const t = today();
  const mine = atendOf(me.id, t, t);
  const month = atendOf(me.id, monthStart(), t);
  const sh = openShift(me.id);
  const svcs = activeServices();
  const md = metaDia(me), mm = metaMes(me);
  const recent = mine.slice().sort((a, b) => b.at - a.at);
  return `
  <div class="page-title"><div><h1>Olá, ${esc(firstName(me))} 👋</h1><p>Terminou um atendimento? Toque no serviço.</p></div>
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
  <div class="op-grid" style="margin-top:18px">
    <div class="card"><div class="card-h"><h3>Meta de hoje</h3>${ic('target')}</div>
      <div class="big-num">${mine.length}<small> / ${md}</small></div>${progress(mine.length, md)}
      <small class="hint">${mine.length >= md ? '🎉 Meta batida!' : `Faltam ${md - mine.length}`}</small></div>
    <div class="card"><div class="card-h"><h3>Meta do mês</h3>${ic('chart')}</div>
      <div class="big-num">${month.length}<small> / ${mm}</small></div>${progress(month.length, mm)}
      <small class="hint">${month.length >= mm ? '🏆 Meta batida!' : `Faltam ${mm - month.length}`}</small></div>
    <div class="card"><div class="card-h"><h3>Tempo hoje</h3>${ic('clock')}</div>
      <div class="big-num">${sh ? `<span data-dur="${sh.in}" data-base="${shiftsMin(dayShifts(me.id, t).filter((x) => x.out))}"></span>` : fmtMin(shiftsMin(dayShifts(me.id, t)))}</div>
      <small class="hint">${sh ? `Fecha às ${db.settings.closeTime}` : 'Encerrado'}</small></div>
    <div class="card" data-act="go" data-v="comissoes" style="cursor:pointer"><div class="card-h"><h3>Minha comissão hoje</h3>${ic('dollar')}</div>
      <div class="big-num" style="font-size:22px;color:var(--green)">${fmtBRL(sumCom(mine))}</div><small class="hint">Faturado ${fmtBRL(sumPrice(mine))} · a receber ${fmtBRL(balanceOf(me.id))}</small></div>
  </div>
  <div class="card">
    <div class="card-h"><h3>Hoje</h3><span class="chip plain" style="background:var(--soft);color:var(--muted)">${plural(mine.length, 'atendimento', 'atendimentos')}</span></div>
    ${recent.length ? atendTable(recent, { showUser: false, showDate: false }) : emptyBox('scissors', 'Nenhum atendimento ainda hoje.')}
  </div>`;
}
const canDelete = (a) => me.role === 'chefe' || (a.userId === me.id && Date.now() - a.at < 10 * 60000);
function atendTable(list, { showUser = true, showDate = true } = {}) {
  return `<div class="tbl-wrap"><table class="rt">
    <thead><tr>${showDate ? '<th>Data</th>' : ''}<th>Hora</th>${showUser ? '<th>Barbeiro</th>' : ''}<th>Serviço</th><th>Pagamento</th><th>Valor</th><th></th></tr></thead>
    <tbody>${list.map((a) => { const u = userById(a.userId); const s = svcById(a.serviceId); return `<tr>
      ${showDate ? `<td data-label="Data">${fmtDate(a.date)}</td>` : ''}<td data-label="Hora"><b style="font-weight:600">${esc(a.time)}</b>${a.regAt && me.role === 'chefe' ? `<small class="reg-at">lançado às ${hm(a.regAt)}</small>` : ''}</td>
      ${showUser ? `<td data-label="Barbeiro"><div class="person">${avatar(u, 'sm')}<span class="pn">${esc(u?.name || 'Removido')}</span></div></td>` : ''}
      <td data-label="Serviço" class="${showUser ? '' : 'full'}">${esc(s?.emoji || '')} ${esc(a.serviceName || s?.name || '—')}${a.by && a.by !== a.userId ? ' <small style="color:var(--muted)">(chefe)</small>' : ''}${hasPhoto(a) ? ` <button class="ph-thumb" data-act="viewPhoto" data-id="${a.id}" title="Ver foto"><img src="${esc(photoUrl(a))}" alt="" loading="lazy"></button>` : canPhoto(a) && !a.photoExpired && db.settings.fotoCorte !== false ? ` <button class="ph-add" data-act="addPhoto" data-id="${a.id}" title="Adicionar foto">${ic('camera')}</button>` : ''}${me.role === 'chefe' && prevSame(a) ? ' <span class="chip ajustar plain" title="Mesmo barbeiro e serviço com menos de 2 minutos de diferença">repetido?</span>' : ''}</td>
      <td data-label="Pagamento">${payChip(a.pay)}</td>
      <td data-label="Valor">${a.price ? fmtBRL(a.price) : '—'}</td>
      <td class="act"><div class="row-actions">${me.role === 'chefe' ? `<button data-act="editAtend" data-id="${a.id}" title="Editar">${ic('edit')}</button>` : ''}${canDelete(a) ? `<button data-act="delAtend" data-id="${a.id}" title="Apagar">${ic('trash')}</button>` : ''}</div></td>
    </tr>`; }).join('')}</tbody></table></div>`;
}
function payBreakdown(list) {
  const total = Math.max(1, list.length);
  return Object.entries(PAY).map(([k, p]) => { const l = list.filter((a) => a.pay === k); return `<div class="hbar"><span class="lbl">${ic(p.icon)} ${p.label}</span><span class="track"><i style="width:${(l.length / total) * 100}%;background:${p.color}"></i></span><span class="v">${l.length} · ${fmtBRL(sumPrice(l)).replace(/,00$/, '')}</span></div>`; }).join('');
}

/* ---------- INÍCIO DO CHEFE ---------- */
function statCard(color, icon, title, value, pillVal, pillIcon, sub, act = '') {
  return `<div class="card stat ${color}" ${act}>
    <div class="stat-top"><div class="stat-ic">${ic(icon)}</div><b>${title}</b></div>
    <div class="stat-bot">
      <div><small>${sub}</small><strong>${value}</strong></div>
      <div class="stat-pill">${pillVal}<span>${ic(pillIcon)}</span></div>
    </div>
  </div>`;
}
function last7(uid) {
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = addDays(today(), -i); const list = atendOf(uid, d, d); days.push({ d, qtd: list.length, valor: sumPrice(list) }); }
  return days;
}
function barChart(days, metric) {
  const vals = days.map((x) => x[metric]);
  const max = Math.max(...vals, 1);
  const topIdx = vals.indexOf(Math.max(...vals));
  return `<div class="bars">${days.map((x, i) => {
    const v = x[metric]; const h = Math.max(6, (v / max) * 100);
    return `<div class="bar-col ${i === topIdx && v > 0 ? 'top' : ''}" title="${fmtDate(x.d)}">
      <span class="val">${metric === 'valor' ? fmtBRL(v).replace(/,00$/, '').replace('R$ ', '') : z(v)}</span>
      <div class="bar" style="height:${h * 0.7}%;animation-delay:${i * 0.05}s"></div>
      <span class="bar-day">${DIAS[parseISO(x.d).getDay()]}</span>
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
  <div class="page-title"><div><h1>Olá, ${esc(firstName(me))} 👋</h1><p>Visão geral da barbearia hoje</p></div>
    <div class="toolbar"><button class="btn" data-act="newUser">${ic('userplus')} Convidar barbeiro</button><button class="btn primary" data-act="manualAtend">${ic('plus')} Lançar atendimento</button></div></div>
  ${operators(true).length ? (() => { const due = round2(db.users.filter((u) => u.role === 'operador').reduce((t2, u) => t2 + Math.max(0, balanceOf(u.id)), 0)); return `<button class="com-short" data-act="go" data-v="comissoes">
      <span class="cs-ic">${ic('dollar')}</span>
      <span class="cs-txt"><b>Comissões</b><small>${due > 0 ? `${fmtBRL(due)} a pagar aos barbeiros` : 'Tudo pago · ver valores de cada barbeiro'}</small></span>
      <span class="cs-go">Abrir ${ic('arrow')}</span>
    </button>`; })() : ''}
  ${!operators(true).length ? `<div class="card" style="margin-bottom:18px;display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <div class="stat-ic" style="background:var(--accent-soft);color:var(--accent);width:46px;height:46px;border-radius:14px;display:grid;place-items:center">${ic('users')}</div>
      <div style="flex:1;min-width:200px"><b>Convide os seus barbeiros</b><br><small style="color:var(--muted)">Eles entram como Operador com a senha ${esc(db.settings.opCode)} e escolhem o próprio nome.</small></div>
      <button class="btn" data-act="seedDemo">${ic('database')} Dados de exemplo</button>
      <button class="btn primary" data-act="newUser">${ic('userplus')} Convidar barbeiro</button>
    </div>` : ''}
  <div class="dash">
    <div class="stats">
      ${statCard('c-orange', 'scissors', 'Atendimentos hoje', todayList.length, todayList.length, 'check', fmtBRL(sumPrice(todayList)) + ' faturado', 'data-act="go" data-v="atendimentos" style="cursor:pointer"')}
      ${statCard('c-green', 'clock', 'Trabalhando agora', plural(working.length, 'barbeiro', 'barbeiros'), online, 'check', `${online} online agora`, 'data-act="go" data-v="ponto" style="cursor:pointer"')}
      ${statCard('c-purple', 'target', 'Meta da equipe', pct + '%', hit, hit ? 'award' : 'target', `${todayList.length} de ${goal} · ${hit} bateu`)}
      ${statCard('c-cyan', 'chart', 'No mês', monthList.length, monthList.length, 'check', fmtBRL(sumPrice(monthList)), 'data-act="go" data-v="relatorios" style="cursor:pointer"')}
    </div>
    <div class="card chart-card">
      <div class="card-h"><h3>Últimos 7 dias</h3>
        <div class="seg">${[['qtd', 'Atendimentos'], ['valor', 'Faturamento']].map(([k, l]) => `<button class="${S.dashMetric === k ? 'on' : ''}" data-act="dashMetric" data-k="${k}">${l}</button>`).join('')}</div></div>
      ${barChart(last7(''), S.dashMetric)}
    </div>
    <div class="right">
      <div class="card">
        <div class="card-h"><h3>Meta de hoje</h3><button class="more" data-act="go" data-v="relatorios">${ic('more')}</button></div>
        <div class="hero">
          <div class="hero-trophy">${ic('award')}</div>
          <div class="hero-body">
            ${top && top.n ? `${avatar(top.u, 'lg')}<div><small>Destaque de hoje</small><b>${esc(top.u.name)}</b><small>${plural(top.n, 'atendimento', 'atendimentos')} · ${top.m} no mês</small></div>`
              : `<div><small>Nenhum atendimento hoje</small><b>O destaque aparece aqui</b></div>`}
          </div>
          <div class="hero-strip"><span>Relatório do mês</span><button class="go" data-act="go" data-v="relatorios">${ic('arrow')}</button></div>
        </div>
        <div class="rank">
          ${rows.map((r) => `<div class="meta-row">${avatar(r.u, 'sm')}<div class="nm"><div style="display:flex;justify-content:space-between;gap:6px;font-size:13px"><b style="font-weight:500">${esc(r.u.name)} ${r.sh ? '<span class="dot-on" title="Em expediente"></span>' : ''}</b><span style="font-weight:600;color:${r.n >= metaDia(r.u) ? 'var(--green)' : 'var(--accent)'}">${r.n}/${metaDia(r.u)}</span></div>${progress(r.n, metaDia(r.u))}<small style="color:var(--muted);font-size:11px">${r.first ? `Entrada ${hm(r.first.in)}${r.sh ? '' : ' · encerrado'}` : 'Ainda não entrou hoje'}</small></div></div>`).join('') || '<small style="color:var(--muted)">Nenhum barbeiro cadastrado.</small>'}
        </div>
      </div>
      <div class="card"><div class="card-h"><h3>Pagamentos de hoje</h3></div>${todayList.length ? payBreakdown(todayList) : emptyBox('dollar', 'Sem pagamentos hoje.')}</div>
      <div class="card"><div class="card-h"><h3>Atividade recente</h3></div><div class="feed">${feedHtml(10)}</div></div>
    </div>
    <div class="card full">
      <div class="card-h"><h3>Últimos atendimentos</h3><button class="btn sm" data-act="go" data-v="atendimentos">Ver todos ${ic('arrow')}</button></div>
      ${todayList.length ? atendTable(todayList.slice().sort((a, b) => b.at - a.at).slice(0, 10), { showDate: false }) : emptyBox('scissors', 'Nenhum atendimento hoje.')}
    </div>
  </div>`;
}
function feedHtml(n) {
  const items = db.activity.slice(0, n);
  if (!items.length) return '<small style="color:var(--muted)">Nada por aqui ainda.</small>';
  return items.map((a) => { const u = userById(a.userId); return `<div class="feed-item">${u ? avatar(u, 'sm') : '<span class="feed-dot"></span>'}<div><b>${esc(u ? firstName(u) : 'Sistema')}</b> ${esc(a.text)}<div class="t">${ago(a.at)}</div></div></div>`; }).join('');
}

/* ---------- ATENDIMENTOS ---------- */
function atRangeKey() {
  const { from, to } = S.atFilter; const t = today();
  if (from === t && to === t) return 'hoje';
  if (from === addDays(t, -1) && to === addDays(t, -1)) return 'ontem';
  if (from === addDays(t, -6) && to === t) return '7';
  if (from === monthStart() && to === t) return 'mes';
  return '';
}
function filteredAtend() {
  const f = S.atFilter;
  return atendOf(me.role === 'chefe' ? f.op : me.id, f.from, f.to).filter((a) => (!f.svc || a.serviceId === f.svc) && (!f.pay || a.pay === f.pay)).sort((a, b) => b.at - a.at);
}
function atendimentosHtml() {
  const chefe = me.role === 'chefe';
  const f = S.atFilter;
  const list = filteredAtend();
  const bySvc = db.services.map((s) => ({ s, n: list.filter((a) => a.serviceId === s.id).length })).filter((x) => x.n);
  return `
  <div class="page-title"><div><h1>${chefe ? 'Atendimentos' : 'Meus atendimentos'}</h1><p>Serviço, forma de pagamento, data e hora</p></div>
    <div class="toolbar">
      <button class="btn" data-act="exportAtend">${ic('download')} Excel</button>
      ${chefe ? `<button class="btn primary" data-act="manualAtend">${ic('plus')} Lançar</button>` : `<button class="btn primary" data-act="go" data-v="inicio">${ic('scissors')} Atender</button>`}
    </div></div>
  <div class="card filters"><div class="toolbar">
    <div class="seg">${[['hoje', 'Hoje'], ['ontem', 'Ontem'], ['7', '7 dias'], ['mes', 'Mês']].map(([k, l]) => `<button class="${atRangeKey() === k ? 'on' : ''}" data-act="atRange" data-k="${k}">${l}</button>`).join('')}</div>
    <input type="date" class="input" style="width:auto" data-ch="atFrom" value="${f.from}"><input type="date" class="input" style="width:auto" data-ch="atTo" value="${f.to}">
    ${chefe ? `<select class="input" style="width:auto" data-ch="atOp"><option value="">Barbeiros</option>${db.users.map((u) => `<option value="${u.id}" ${f.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
    <select class="input" style="width:auto" data-ch="atSvc"><option value="">Serviços</option>${db.services.map((s) => `<option value="${s.id}" ${f.svc === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
    <select class="input" style="width:auto" data-ch="atPay"><option value="">Pagamentos</option>${Object.entries(PAY).map(([k, p]) => `<option value="${k}" ${f.pay === k ? 'selected' : ''}>${p.label}</option>`).join('')}</select>
  </div></div>
  <div class="summary-chips">
    <div class="sum-chip total"><small>Total</small><b>${list.length}</b><small>${fmtBRL(sumPrice(list))}</small></div>
    ${Object.entries(PAY).map(([k, p]) => { const l = list.filter((a) => a.pay === k); return l.length ? `<div class="sum-chip" style="--c:${p.color}"><small>${p.label}</small><b>${l.length}</b><small>${fmtBRL(sumPrice(l))}</small></div>` : ''; }).join('')}
    ${bySvc.map((x) => `<div class="sum-chip" style="--c:${esc(x.s.color)}"><small>${esc(x.s.emoji || '')} ${esc(x.s.name)}</small><b>${x.n}</b></div>`).join('')}
  </div>
  <div class="card">${list.length ? atendTable(list, { showUser: chefe }) : emptyBox('scissors', 'Nenhum atendimento neste período.')}</div>`;
}

/* ---------- PONTO ---------- */
const shiftIn = (list) => list.length ? list.map((s) => hm(s.in)).join('<br>') : '—';
const shiftOut = (list) => list.length ? list.map((s) => s.out ? hm(s.out) + (s.closedBy === 'auto' ? ' <small style="color:var(--muted)">auto</small>' : '') : '<span class="chip aprovado">aberto</span>').join('<br>') : '—';
function pontoChefeHtml() {
  const d = S.pontoDate;
  const ops = operators(true).filter((u) => u.active || dayShifts(u.id, d).length);
  const from7 = addDays(d, -6);
  return `
  <div class="page-title"><div><h1>Ponto</h1><p>Entrada registrada ao abrir o sistema · fecha sozinho às ${esc(db.settings.closeTime)}</p></div>
    <div class="toolbar"><button class="btn" data-act="exportPonto">${ic('download')} Excel</button></div></div>
  <div class="card filters"><div class="toolbar">
    <button class="btn sm" data-act="pontoDay" data-k="-1">${ic('back')}</button>
    <input type="date" class="input" style="width:auto;flex:0 1 auto" data-ch="pontoDate" value="${d}" max="${today()}">
    <button class="btn sm" data-act="pontoDay" data-k="1" ${d >= today() ? 'disabled' : ''} style="transform:scaleX(-1)">${ic('back')}</button>
    <b style="margin-left:4px;font-weight:500">${DIAS[parseISO(d).getDay()]}, ${fmtLong(d)}</b>
  </div></div>
  <div class="card" style="margin-bottom:18px">${ops.length ? `<div class="tbl-wrap"><table class="rt">
    <thead><tr><th>Barbeiro</th><th>Situação</th><th>Entrada</th><th>Saída</th><th>Tempo</th><th>Atendimentos</th><th></th></tr></thead>
    <tbody>${ops.map((u) => {
      const list = dayShifts(u.id, d); const open = list.find((s) => !s.out); const n = atendOf(u.id, d, d).length;
      const st = open ? (isOnline(u) ? '<span class="chip aprovado">Online</span>' : '<span class="chip andamento">Em expediente</span>') : list.length ? '<span class="chip inativo">Encerrado</span>' : '<span class="chip ajustar">Não entrou</span>';
      return `<tr><td class="full"><div class="person">${avatar(u, 'sm')}<div>${esc(u.name)}<small>${open ? 'visto ' + ago(open.lastSeen || open.in) : ''}</small></div></div></td>
        <td data-label="Situação">${st}</td><td data-label="Entrada">${shiftIn(list)}</td><td data-label="Saída">${shiftOut(list)}</td>
        <td data-label="Tempo"><b>${list.length ? (open ? `<span data-dur="${open.in}" data-base="${shiftsMin(list.filter((s) => s.out))}"></span>` : fmtMin(shiftsMin(list))) : '—'}</b></td>
        <td data-label="Atendimentos">${n} / ${metaDia(u)}</td>
        <td class="act"><div class="row-actions">${open ? `<button data-act="chefeEndShift" data-id="${open.id}" title="Encerrar agora">${ic('power')}</button>` : ''}${list.length ? `<button data-act="editShifts" data-u="${u.id}" title="Corrigir">${ic('edit')}</button>` : ''}</div></td></tr>`;
    }).join('')}</tbody></table></div>` : emptyBox('clock', 'Nenhum barbeiro cadastrado.')}</div>
  <div class="card"><div class="card-h"><h3>Últimos 7 dias</h3><small style="color:var(--muted)">${fmtDate(from7)} a ${fmtDate(d)}</small></div>
    ${ops.length ? `<div class="tbl-wrap"><table class="rt"><thead><tr><th>Barbeiro</th><th>Dias</th><th>Horas</th><th>Média/dia</th><th>Entrada média</th><th>Atendimentos</th></tr></thead><tbody>
    ${ops.map((u) => {
      const list = db.shifts.filter((s) => s.userId === u.id && s.date >= from7 && s.date <= d);
      const days = [...new Set(list.map((s) => s.date))];
      const mins = shiftsMin(list);
      const firsts = days.map((x) => { const dt = new Date(dayShifts(u.id, x)[0].in); return dt.getHours() * 60 + dt.getMinutes(); });
      const avgIn = firsts.length ? Math.round(firsts.reduce((a, b) => a + b, 0) / firsts.length) : null;
      return `<tr><td class="full"><div class="person">${avatar(u, 'sm')}${esc(u.name)}</div></td><td data-label="Dias">${days.length}</td><td data-label="Horas"><b>${fmtMin(mins)}</b></td><td data-label="Média/dia">${days.length ? fmtMin(mins / days.length) : '—'}</td><td data-label="Entrada média">${avgIn != null ? `${z(Math.floor(avgIn / 60))}:${z(avgIn % 60)}` : '—'}</td><td data-label="Atendimentos">${atendOf(u.id, from7, d).length}</td></tr>`;
    }).join('')}</tbody></table></div>` : ''}
  </div>`;
}
function pontoOpHtml() {
  const t = today();
  const sh = openShift(me.id);
  const todayList = dayShifts(me.id, t);
  const days = [...new Set(db.shifts.filter((s) => s.userId === me.id).map((s) => s.date))].sort().reverse().slice(0, 30);
  return `
  <div class="page-title"><div><h1>Meu ponto</h1><p>Entrada registrada ao entrar · fecha sozinho às ${esc(db.settings.closeTime)}</p></div></div>
  <div class="two-col" style="margin-bottom:18px">
    <div class="card timer-card">
      <div class="card-h"><h3>Hoje</h3>${ic('clock')}</div>
      ${sh ? `<div style="font-size:13px;opacity:.9">Você entrou às <b>${hm(sh.in)}</b></div>
        <div class="timer-big" data-since="${sh.in}">00:00:00</div>
        <button class="btn" data-act="endDay">${ic('power')} Encerrar expediente</button>`
      : `<div class="timer-big">${fmtMin(shiftsMin(todayList))}</div><div style="font-size:13px;opacity:.9">${todayList.length ? 'Expediente encerrado.' : 'Você ainda não entrou hoje.'}</div>`}
    </div>
    <div class="card"><div class="card-h"><h3>Registros de hoje</h3></div>
      ${todayList.length ? todayList.map((s) => `<div class="detail-row"><span>${ic('login')} Entrada ${hm(s.in)}</span><span>${s.out ? `Saída ${hm(s.out)}${s.closedBy === 'auto' ? ' (auto)' : ''}` : 'em andamento'}</span></div>`).join('') : emptyBox('clock', 'Nada hoje.')}
    </div>
  </div>
  <div class="card"><div class="card-h"><h3>Histórico</h3></div>
    ${days.length ? `<div class="tbl-wrap"><table class="rt"><thead><tr><th>Dia</th><th>Entrada</th><th>Saída</th><th>Tempo</th><th>Atendimentos</th></tr></thead><tbody>
      ${days.map((d) => { const list = dayShifts(me.id, d); return `<tr><td class="full"><b style="font-weight:500">${DIAS[parseISO(d).getDay()]}, ${fmtDate(d)}</b></td><td data-label="Entrada">${shiftIn(list)}</td><td data-label="Saída">${shiftOut(list)}</td><td data-label="Tempo"><b>${fmtMin(shiftsMin(list))}</b></td><td data-label="Atendimentos">${atendOf(me.id, d, d).length}</td></tr>`; }).join('')}
    </tbody></table></div>` : emptyBox('clock', 'Sem histórico ainda.')}
  </div>`;
}

/* ---------- COMISSÕES ---------- */
function comRange() {
  const c = S.com; const t = today();
  const st = comStart();
  const clip = ([f, e]) => [f < st ? st : f, e];
  if (c.period === 'semana') { const d = parseISO(t); const back = (d.getDay() + 6) % 7; return clip([addDays(t, -back), t]); }
  if (c.period === 'hoje') return [t, t];
  if (c.period === 'ontem') return [addDays(t, -1), addDays(t, -1)];
  if (c.period === 'mes') return clip([monthStart(), t]);
  return clip([c.from || t, c.to || t]);
}
function comissoesHtml() {
  const chefe = me.role === 'chefe';
  const [from, to] = comRange();
  const people = chefe ? db.users.filter((u) => u.role === 'operador' && (u.active || atendOf(u.id, from, to).length || balanceOf(u.id) > 0)).sort((a, b) => a.name.localeCompare(b.name)) : [me];
  const rows = people.map((u) => { const l = from <= to ? atendOf(u.id, from, to) : []; const pc = periodCom(u.id, from, to); return { u, n: l.length, fat: sumPrice(l), com: pc.com, paid: pc.paid, left: pc.left, bal: balanceOf(u.id), key: userPixKey(u) }; });
  const fat = rows.reduce((t, r) => t + r.fat, 0), com = round2(rows.reduce((t, r) => t + r.com, 0)), bal = round2(rows.reduce((t, r) => t + Math.max(0, r.left), 0));
  const kpi = (icon, cls, label, v) => `<div class="card kpi"><div class="kic" style="background:var(--${cls === 'orange' ? 'accent' : cls}-soft);color:var(--${cls === 'orange' ? 'accent' : cls})">${ic(icon)}</div><small>${label}</small><strong>${v}</strong></div>`;
  const pays = db.payouts.filter((p) => (chefe || p.userId === me.id) && p.date >= from && p.date <= to).sort((a, b) => b.at - a.at);
  return `
  <div class="page-title"><div><h1>${chefe ? 'Comissões' : 'Minhas comissões'}</h1><p>${from > to ? 'Período antes do início das comissões' : from === to ? fmtDate(from) : `${fmtDate(from)} a ${fmtDate(to)}`} · ${defaultRate()}% de cada serviço · contando desde ${fmtDate(comStart())}</p></div>
    ${chefe ? `<div class="toolbar"><button class="btn" data-act="exportCom">${ic('download')} Excel</button></div>` : ''}</div>
  <div class="card filters"><div class="toolbar">
    <div class="seg">${[['hoje', 'Hoje'], ['ontem', 'Ontem'], ['semana', 'Semana'], ['mes', 'Mês'], ['custom', 'Período']].map(([k, l]) => `<button class="${S.com.period === k ? 'on' : ''}" data-act="comPeriod" data-k="${k}">${l}</button>`).join('')}</div>
    ${S.com.period === 'custom' ? `<input type="date" class="input" style="width:auto" data-ch="comFrom" value="${S.com.from}"><input type="date" class="input" style="width:auto" data-ch="comTo" value="${S.com.to}">` : ''}
  </div></div>
  <div class="report-grid">
    ${kpi('dollar', 'green', chefe ? 'Faturado' : 'Você faturou', fmtBRL(fat))}
    ${kpi('award', 'purple', chefe ? 'Comissões dos barbeiros' : 'Sua comissão', fmtBRL(com))}
    ${chefe ? kpi('home', 'cyan', 'Fica para a barbearia', fmtBRL(round2(fat - com))) : kpi('check', 'cyan', 'Já recebido', fmtBRL(rows[0].paid))}
    ${kpi('clock', 'orange', chefe ? 'Falta pagar' : 'Falta receber', fmtBRL(bal))}
  </div>
  ${!chefe && !rows[0].key ? `<div class="card" style="margin-bottom:18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div style="flex:1;min-width:200px"><b>Cadastre a sua chave Pix</b><br><small style="color:var(--muted)">É para onde o chefe envia a sua comissão.</small></div><button class="btn primary" data-act="go" data-v="ajustes">${ic('key')} Cadastrar</button></div>` : ''}
  <div class="card" style="margin-bottom:18px">
    <div class="card-h"><h3>${chefe ? 'Por barbeiro' : 'Resumo'}</h3></div>
    ${rows.length ? `<div class="tbl-wrap"><table class="rt"><thead><tr><th>Barbeiro</th><th>Atendimentos</th><th>Faturado</th><th>Comissão</th><th>Já pago</th><th>Falta pagar</th>${chefe ? '<th>Chave Pix</th><th></th>' : ''}</tr></thead><tbody>
    ${rows.map((r) => `<tr>
      <td class="full"><div class="person">${avatar(r.u, 'sm')}<div>${esc(r.u.name)}<small>${r.u.comissao != null && r.u.comissao !== '' ? `${r.u.comissao}% em tudo` : 'comissão por serviço'}</small></div></div></td>
      <td data-label="Atendimentos">${r.n}</td>
      <td data-label="Faturado">${fmtBRL(r.fat)}</td>
      <td data-label="Comissão"><b style="color:var(--green)">${fmtBRL(r.com)}</b></td>
      <td data-label="Já pago">${fmtBRL(r.paid)}</td>
      <td data-label="Falta pagar"><b>${fmtBRL(r.left)}</b></td>
      ${chefe ? `<td data-label="Chave Pix">${r.key ? `<small>${esc(PIX_TYPES[r.u.pixType] || '')}</small><br>${esc(r.u.pixKey)}` : `<button class="link-btn" data-act="editUser" data-id="${r.u.id}">Cadastrar</button>`}</td>
      <td class="act"><div class="row-actions"><button data-act="comDetail" data-id="${r.u.id}" title="Ver cada atendimento">${ic('list')}</button>${r.bal > 0 ? `<button class="pay-btn" data-act="payBarber" data-id="${r.u.id}" title="Pagar">${ic('send')} Pagar</button>` : ''}</div></td>` : ''}
    </tr>`).join('')}</tbody></table></div>` : emptyBox('users', 'Nenhum barbeiro cadastrado.')}
  </div>
  ${!chefe ? `<div class="card" style="margin-bottom:18px"><div class="card-h"><h3>Cada atendimento</h3></div>${comAtendTable(atendOf(me.id, from, to).sort((a, b) => b.at - a.at))}</div>` : ''}
  <div class="card"><div class="card-h"><h3>Pagamentos de comissão</h3></div>
    ${pays.length ? `<div class="tbl-wrap"><table class="rt"><thead><tr><th>Data</th>${chefe ? '<th>Barbeiro</th>' : ''}<th>Valor</th><th>Pago por</th>${chefe ? '<th></th>' : ''}</tr></thead><tbody>
      ${pays.map((p) => `<tr><td data-label="Data">${fmtDate(p.date)} ${hm(p.at)}</td>${chefe ? `<td data-label="Barbeiro">${esc(userById(p.userId)?.name || 'Removido')}</td>` : ''}<td data-label="Valor"><b>${fmtBRL(p.amount)}</b></td><td data-label="Pago por">${esc(userById(p.by)?.name || '—')}</td>${chefe ? `<td class="act"><div class="row-actions"><button data-act="delPayout" data-id="${p.id}" title="Apagar">${ic('trash')}</button></div></td>` : ''}</tr>`).join('')}
    </tbody></table></div>` : emptyBox('send', 'Nenhum pagamento neste período.')}
  </div>`;
}
function comAtendTable(list) {
  if (!list.length) return emptyBox('scissors', 'Nenhum atendimento neste período.');
  return `<div class="tbl-wrap"><table class="rt"><thead><tr><th>Data</th><th>Hora</th><th>Serviço</th><th>Valor</th><th>%</th><th>Comissão</th></tr></thead><tbody>
    ${list.map((a) => `<tr><td data-label="Data">${fmtDate(a.date)}</td><td data-label="Hora">${esc(a.time)}</td><td data-label="Serviço" class="full">${esc(a.serviceName || '—')}</td><td data-label="Valor">${a.price ? fmtBRL(a.price) : '<span style="color:var(--accent)">sem valor</span>'}</td><td data-label="%">${comRate(a)}%</td><td data-label="Comissão"><b style="color:var(--green)">${fmtBRL(comValue(a))}</b></td></tr>`).join('')}
  </tbody></table></div>`;
}

/* ---------- AVISOS ---------- */
function avisosHtml() {
  const list = myNotifs();
  const lr = lastRead();
  const chefe = me.role === 'chefe';
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  const html = `
  <div class="page-title"><div><h1>Avisos</h1><p>${chefe ? 'Entradas, saídas, metas batidas e tarefas da equipe' : 'Recados do chefe, tarefas e metas'}</p></div>
    <div class="toolbar">${chefe ? `<button class="btn primary" data-act="composeNotif">${ic('send')} Enviar aviso</button>` : ''}</div></div>
  ${perm !== 'granted' ? `<div class="card" style="margin-bottom:18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap">
    <div class="stat-ic" style="background:var(--accent-soft);color:var(--accent);width:44px;height:44px;border-radius:14px;display:grid;place-items:center">${ic('bell')}</div>
    <div style="flex:1;min-width:200px"><b>Receba os avisos no celular</b><br><small style="color:var(--muted)">${perm === 'unsupported' ? 'No iPhone, adicione o sistema à Tela de Início (Compartilhar › Adicionar à Tela de Início) e abra pelo ícone para ativar.' : perm === 'denied' ? 'As notificações estão bloqueadas. Libere nas configurações do navegador para este site.' : 'Ative para receber alertas mesmo com o sistema em segundo plano.'}</small></div>
    ${perm === 'default' ? `<button class="btn primary" data-act="enableNotif">${ic('bell')} Ativar</button>` : ''}
  </div>` : ''}
  <div class="card">${list.length ? list.map((n) => { const [i, c] = NOTIF_STYLE[n.kind] || NOTIF_STYLE.msg; const from = userById(n.from); return `<div class="notif ${n.at > lr ? 'unread' : ''}"><div class="nic" style="--c:${c}">${ic(i)}</div><div style="flex:1;min-width:0"><b>${esc(n.title)}</b>${n.body ? `<p>${esc(n.body)}</p>` : ''}<small>${ago(n.at)}${from && n.kind === 'msg' ? ' · de ' + esc(from.name) : ''}</small></div></div>`; }).join('') : emptyBox('bell', 'Nenhum aviso por enquanto.')}</div>`;
  setTimeout(() => { if (me && S.view === 'avisos') { localStorage.setItem('gestao.read.' + me.id, String(Date.now())); const b = $('.icon-btn .dot'); if (b) b.remove(); } }, 1500);
  return html;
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
  return `<div class="tbl-wrap"><table class="rt">
    <thead><tr><th>Tarefa</th>${chefe ? '<th>Responsável</th>' : ''}<th>Prioridade</th><th>Prazo</th><th>Status</th><th></th></tr></thead>
    <tbody>${list.map((t) => { const u = userById(t.assignedTo); return `<tr>
      <td class="full"><b style="font-weight:500">${esc(t.title)}</b>${t.desc ? `<br><small style="color:var(--muted)">${esc(t.desc.slice(0, 60))}</small>` : ''}</td>
      ${chefe ? `<td data-label="Responsável">${u ? `<div class="person">${avatar(u, 'sm')}${esc(u.name)}</div>` : '<span style="color:var(--muted)">—</span>'}</td>` : ''}
      <td data-label="Prioridade"><span class="chip ${t.priority}">${PRIO_T[t.priority]}</span></td><td data-label="Prazo">${fmtDate(t.due)}</td><td data-label="Status">${statusChip(t)}</td>
      <td class="act"><div class="row-actions"><button data-act="openTask" data-id="${t.id}" title="Abrir">${ic('arrow')}</button></div></td></tr>`; }).join('')}</tbody></table></div>`;
}
function filteredTasks() {
  const f = S.taskFilter; const q = f.q.trim().toLowerCase();
  return db.tasks.filter((t) => (me.role === 'chefe' || t.assignedTo === me.id) && (!q || (t.title + ' ' + (t.desc || '')).toLowerCase().includes(q)) && (!f.op || (f.op === 'none' ? !t.assignedTo : t.assignedTo === f.op)) && (!f.prio || t.priority === f.prio)).sort(sortTasks);
}
function tarefasHtml() {
  const chefe = me.role === 'chefe';
  const f = S.taskFilter;
  const list = filteredTasks();
  const cols = [['pendente', 'Pendentes'], ['andamento', 'Em andamento'], ['concluida', 'Concluídas']];
  return `
  <div class="page-title"><div><h1>Tarefas</h1><p>${chefe ? 'Limpeza, reposição, recados… distribua para a equipe' : 'O que o chefe pediu para você'}</p></div>
    <div class="toolbar">
      <div class="seg"><button class="${S.taskMode === 'kanban' ? 'on' : ''}" data-act="taskMode" data-k="kanban">Quadro</button><button class="${S.taskMode === 'lista' ? 'on' : ''}" data-act="taskMode" data-k="lista">Lista</button></div>
      ${chefe ? `<button class="btn primary" data-act="newTask">${ic('plus')} Nova tarefa</button>` : ''}
    </div></div>
  <div class="card filters"><div class="toolbar">
    <div class="search">${ic('search')}<input class="input" id="tfQ" data-in="taskQ" placeholder="Buscar tarefa…" value="${esc(f.q)}"></div>
    ${chefe ? `<select class="input" style="width:auto" data-ch="taskOp"><option value="">Todos</option><option value="none" ${f.op === 'none' ? 'selected' : ''}>Sem responsável</option>${db.users.map((u) => `<option value="${u.id}" ${f.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
    <select class="input" style="width:auto" data-ch="taskPrio"><option value="">Prioridade</option>${Object.entries(PRIO_T).map(([k, l]) => `<option value="${k}" ${f.prio === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
  </div></div>
  ${S.taskMode === 'kanban' ? `<div class="kanban">${cols.map(([st, l]) => {
    const items = list.filter((t) => t.status === st);
    return `<div class="kcol"><div class="kcol-h">${l}<span>${items.length}</span></div>${items.map(kcard).join('') || '<div class="empty" style="padding:20px">Vazio</div>'}${st === 'pendente' && chefe ? `<button class="btn sm block" data-act="newTask">${ic('plus')} Adicionar</button>` : ''}</div>`;
  }).join('')}</div>` : `<div class="card">${taskTable(list)}</div>`}`;
}
function kcard(t) {
  const u = userById(t.assignedTo);
  const comments = (t.comments || []).length;
  return `<div class="kcard" data-act="openTask" data-id="${t.id}" style="border-left-color:${t.priority === 'alta' ? 'var(--accent)' : t.priority === 'media' ? 'var(--yellow)' : 'var(--cyan)'}">
    <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px"><span class="chip ${t.priority}">${PRIO_T[t.priority]}</span>${isLate(t) ? '<span class="chip atrasada">Atrasada</span>' : ''}</div>
    <b>${esc(t.title)}</b>${t.desc ? `<p>${esc(t.desc.slice(0, 90))}</p>` : ''}
    <div class="kcard-foot"><span class="d ${isLate(t) ? 'late' : ''}">${ic('calendar')} ${t.due ? fmtDate(t.due) : 'Sem prazo'}</span>${comments ? `<span class="d">${ic('msg')} ${comments}</span>` : ''}${me.role === 'chefe' ? (u ? avatar(u, 'sm') : '<span>—</span>') : ''}</div>
  </div>`;
}

/* ---------- EQUIPE ---------- */
function equipeHtml() {
  const q = S.teamFilter.q.trim().toLowerCase(); const t = today();
  const list = operators(true).filter((u) => !q || (u.name + ' ' + (u.cargo || '')).toLowerCase().includes(q)).sort((a, b) => (b.active - a.active) || a.name.localeCompare(b.name));
  return `
  <div class="page-title"><div><h1>Equipe</h1><p>Barbeiros entram como <b>Operador</b> com a senha <b>${esc(db.settings.opCode)}</b> e escolhem o nome</p></div>
    <div class="toolbar"><button class="btn primary" data-act="newUser">${ic('userplus')} Convidar barbeiro</button></div></div>
  <div class="card filters"><div class="toolbar"><div class="search">${ic('search')}<input class="input" id="teamQ" data-in="teamQ" placeholder="Buscar barbeiro…" value="${esc(S.teamFilter.q)}"></div></div></div>
  <div class="team-grid">
    ${list.map((u) => {
      const n = atendOf(u.id, t, t).length, m = atendOf(u.id, monthStart(), t).length, sh = openShift(u.id);
      return `<div class="card member ${u.active ? '' : 'off'}">
        <div class="member-top">${avatar(u, 'lg')}<div style="flex:1;min-width:0"><b>${esc(u.name)}</b><small>${esc(u.cargo || 'Barbeiro')}</small></div>
          ${!u.active ? '<span class="chip inativo">Inativo</span>' : sh ? `<span class="chip aprovado">${isOnline(u) ? 'Online' : 'Trabalhando'}</span>` : ''}</div>
        <div class="member-stats"><div><strong>${n}/${metaDia(u)}</strong><small>hoje</small></div><div><strong>${m}</strong><small>no mês</small></div><div><strong>${fmtHours(shiftsMin(dayShifts(u.id, t)))}</strong><small>ponto hoje</small></div></div>
        <div class="member-foot">
          <button class="btn sm" data-act="editUser" data-id="${u.id}">${ic('edit')} Editar</button>
          <button class="btn sm" data-act="inviteUser" data-id="${u.id}">${ic('send')} Convite</button>
          <button class="btn sm" data-act="viewUser" data-id="${u.id}" title="Atendimentos">${ic('list')}</button>
        </div>
      </div>`;
    }).join('') || `<div class="card" style="grid-column:1/-1">${emptyBox('users', 'Nenhum barbeiro ainda. Toque em “Convidar barbeiro”.')}</div>`}
  </div>`;
}

/* ---------- SERVIÇOS ---------- */
function servicosHtml() {
  const list = db.services.slice().sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  const missing = DEFAULT_SERVICES.some(([n]) => !db.services.some((s) => s.name.toLowerCase() === n.toLowerCase()));
  return `
  <div class="page-title"><div><h1>Serviços</h1><p>Os botões que o barbeiro toca ao terminar um atendimento</p></div>
    <div class="toolbar">${missing ? `<button class="btn" data-act="addDefaults">${ic('scissors')} Serviços padrão</button>` : ''}<button class="btn primary" data-act="newSvc">${ic('plus')} Novo serviço</button></div></div>
  <div class="card">${list.length ? `<div class="tbl-wrap"><table class="rt">
    <thead><tr><th>Serviço</th><th>Preço</th><th>Botão</th><th>Hoje</th><th>No mês</th><th></th></tr></thead>
    <tbody>${list.map((s, i) => `<tr>
      <td class="full"><span class="svc-dot" style="background:${esc(s.color)}"></span>${esc(s.emoji || '')} <b style="font-weight:500">${esc(s.name)}</b></td>
      <td data-label="Preço">${s.price ? fmtBRL(s.price) : '<span style="color:var(--accent)">definir</span>'}</td>
      <td data-label="Botão">${s.active !== false ? '<span class="chip ativo">Aparece</span>' : '<span class="chip inativo">Escondido</span>'}</td>
      <td data-label="Hoje">${db.atend.filter((a) => a.serviceId === s.id && a.date === today()).length}</td>
      <td data-label="No mês">${db.atend.filter((a) => a.serviceId === s.id && a.date >= monthStart()).length}</td>
      <td class="act"><div class="row-actions"><button data-act="moveSvc" data-id="${s.id}" data-k="-1" ${i === 0 ? 'disabled' : ''} title="Subir">${ic('up')}</button><button data-act="moveSvc" data-id="${s.id}" data-k="1" ${i === list.length - 1 ? 'disabled' : ''} title="Descer">${ic('down')}</button><button data-act="editSvc" data-id="${s.id}" title="Editar">${ic('edit')}</button></div></td></tr>`).join('')}</tbody></table></div>`
    : emptyBox('tag', 'Nenhum serviço. Toque em “Serviços padrão”.')}</div>`;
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
    return { u, n: ul.length, val: sumPrice(ul), mins: shiftsMin(us), days, goal, bySvc: svcs.map((s) => ul.filter((a) => a.serviceId === s.id).length), byPay: Object.keys(PAY).map((k) => ul.filter((a) => a.pay === k).length) };
  }).sort((a, b) => b.n - a.n);
  const perSvc = svcs.map((s) => ({ s, n: list.filter((a) => a.serviceId === s.id).length })).filter((x) => x.n).sort((a, b) => b.n - a.n);
  const maxU = Math.max(1, ...per.map((x) => x.n)); const maxS = Math.max(1, ...perSvc.map((x) => x.n));
  const workDays = per.reduce((s, x) => s + x.days, 0);
  const kpi = (icon, cls, label, v) => `<div class="card kpi"><div class="kic" style="background:var(--${cls === 'orange' ? 'accent' : cls}-soft);color:var(--${cls === 'orange' ? 'accent' : cls})">${ic(icon)}</div><small>${label}</small><strong>${v}</strong></div>`;
  return `
  <div class="page-title"><div><h1>Relatórios</h1><p>${fmtDate(from)} até ${fmtDate(to)}</p></div>
    <div class="toolbar"><button class="btn" data-act="exportAtend" data-rep="1">${ic('download')} Atendimentos</button><button class="btn" data-act="exportPonto" data-rep="1">${ic('download')} Ponto</button><button class="btn" data-act="print">${ic('printer')}</button></div></div>
  <div class="card filters"><div class="toolbar">
    <div class="seg">${[['hoje', 'Hoje'], ['7', '7 dias'], ['mes', 'Este mês'], ['30', '30 dias'], ['custom', 'Período']].map(([k, l]) => `<button class="${r.period === k ? 'on' : ''}" data-act="repPeriod" data-k="${k}">${l}</button>`).join('')}</div>
    ${r.period === 'custom' ? `<input type="date" class="input" style="width:auto" data-ch="repFrom" value="${r.from}"><input type="date" class="input" style="width:auto" data-ch="repTo" value="${r.to}">` : ''}
    <select class="input" style="width:auto" data-ch="repOp"><option value="">Barbeiros</option>${db.users.map((u) => `<option value="${u.id}" ${r.op === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>
  </div></div>
  <div class="report-grid">
    ${kpi('scissors', 'orange', 'Atendimentos', list.length)}
    ${kpi('dollar', 'green', 'Faturamento', fmtBRL(sumPrice(list)))}
    ${kpi('clock', 'purple', 'Horas trabalhadas', fmtMin(shiftsMin(shifts)))}
    ${kpi('target', 'cyan', 'Média barbeiro/dia', workDays ? (list.length / workDays).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '—')}
  </div>
  <div class="two-col" style="margin-bottom:18px">
    <div class="card"><div class="card-h"><h3>Por barbeiro</h3></div>
      ${per.filter((x) => x.n).map((x) => `<div class="hbar"><span class="lbl">${esc(x.u.name)}</span><span class="track"><i style="width:${(x.n / maxU) * 100}%;background:${esc(x.u.color)}"></i></span><span class="v">${x.n}</span></div>`).join('') || emptyBox('chart', 'Sem atendimentos.')}
    </div>
    <div class="card"><div class="card-h"><h3>Por forma de pagamento</h3></div>${list.length ? payBreakdown(list) : emptyBox('dollar', 'Sem pagamentos.')}</div>
  </div>
  <div class="card" style="margin-bottom:18px"><div class="card-h"><h3>Por serviço</h3></div>
    ${perSvc.map((x) => `<div class="hbar"><span class="lbl">${esc(x.s.emoji || '')} ${esc(x.s.name)}</span><span class="track"><i style="width:${(x.n / maxS) * 100}%;background:${esc(x.s.color)}"></i></span><span class="v">${x.n}</span></div>`).join('') || emptyBox('tag', 'Sem atendimentos.')}
  </div>
  <div class="card"><div class="card-h"><h3>Resumo por barbeiro</h3><small style="color:var(--muted)">Meta: ${r.period === 'mes' ? 'do mês' : 'diária × dias'}</small></div>
    ${per.length ? `<div class="tbl-wrap"><table><thead><tr><th>Barbeiro</th><th>Total</th>${svcs.map((s) => `<th title="${esc(s.name)}">${esc(s.emoji || s.name)}</th>`).join('')}${Object.values(PAY).map((p) => `<th>${p.label}</th>`).join('')}<th>Faturamento</th><th>Dias</th><th>Horas</th><th>Meta</th></tr></thead>
    <tbody>${per.map((x) => { const p = Math.round((x.n / Math.max(1, x.goal)) * 100); return `<tr><td><div class="person">${avatar(x.u, 'sm')}${esc(x.u.name)}</div></td><td><b>${x.n}</b></td>${x.bySvc.map((n) => `<td>${n || '·'}</td>`).join('')}${x.byPay.map((n) => `<td>${n || '·'}</td>`).join('')}<td>${fmtBRL(x.val)}</td><td>${x.days}</td><td style="white-space:nowrap">${fmtMin(x.mins)}</td><td><span class="chip ${p >= 100 ? 'aprovado' : p >= 70 ? 'enviado' : 'ajustar'} plain">${p}% de ${x.goal}</span></td></tr>`; }).join('')}</tbody></table></div>` : emptyBox('users', 'Sem dados.')}
  </div>`;
}

/* ---------- AJUSTES ---------- */
function ajustesHtml() {
  const chefe = me.role === 'chefe';
  const st = db.settings;
  const theme = getTheme();
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  const themeCard = `<div class="card"><div class="card-h"><h3>Aparência</h3></div>
    <div class="theme-pick">
      <button class="theme-opt light ${theme === 'light' ? 'on' : ''}" data-act="setTheme" data-k="light"><div class="prev"><i></i><i></i></div><b>${ic('sun')} Claro</b></button>
      <button class="theme-opt dark ${theme === 'dark' ? 'on' : ''}" data-act="setTheme" data-k="dark"><div class="prev"><i></i><i></i></div><b>${ic('moon')} Escuro</b></button>
    </div></div>`;
  const notifCard = `<div class="card"><div class="card-h"><h3>Notificações</h3>${ic('bell')}</div>
    <p style="color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:14px">${perm === 'granted' ? '✅ Ativadas neste aparelho.' : perm === 'denied' ? 'Bloqueadas. Libere nas configurações do navegador para este site.' : perm === 'unsupported' ? 'No iPhone: Compartilhar › <b>Adicionar à Tela de Início</b>, abra pelo ícone e ative aqui.' : 'Receba avisos de entradas, metas, tarefas e recados.'}</p>
    <div class="toolbar">${perm === 'default' ? `<button class="btn primary" data-act="enableNotif">${ic('bell')} Ativar notificações</button>` : ''}${perm === 'granted' ? `<button class="btn" data-act="testNotif">${ic('send')} Testar</button>` : ''}<button class="btn" data-act="news">${ic('award')} Novidades</button><button class="btn" data-act="tutorial">${ic('help')} Ver tutorial</button></div></div>`;
  if (!chefe) {
    return `<div class="page-title"><div><h1>Ajustes</h1><p>Aparência, notificações e ajuda</p></div></div>
    <div class="two-col">${themeCard}${notifCard}
      <div class="card"><div class="card-h"><h3>Meu perfil</h3></div><div class="member-top">${avatar(me, 'lg')}<div><b style="font-size:16px">${esc(me.name)}</b><small>${esc(me.cargo || 'Barbeiro')} · meta ${metaDia(me)}/dia, ${metaMes(me)}/mês</small></div></div></div>
      <div class="card"><div class="card-h"><h3>Minha chave Pix</h3>${ic('pix')}</div>
        <p style="color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:14px">É para onde o chefe envia a sua comissão.</p>
        ${pixFields('me', me.pixType || 'cel', me.pixKey)}
        <button class="btn primary" data-act="saveMyPix">${ic('check')} Salvar chave Pix</button></div>
    </div>`;
  }
  return `
  <div class="page-title"><div><h1>Ajustes</h1><p>Barbearia, senhas, aparência e dados</p></div></div>
  <div class="two-col">
    <div class="card">
      <div class="card-h"><h3>Barbearia, metas e horário</h3></div>
      <div class="grid2">
        <div class="field"><label>Nome da barbearia</label><input class="input" id="stCompany" value="${esc(st.company)}"></div>
        <div class="field"><label>Seu nome</label><input class="input" id="stMyName" value="${esc(me.name)}"></div>
      </div>
      <div class="grid2">
        <div class="field"><label>Meta por barbeiro · por dia</label><input class="input" id="stMetaDia" type="number" min="1" inputmode="numeric" value="${st.metaDia}"></div>
        <div class="field"><label>Meta por barbeiro · por mês</label><input class="input" id="stMetaMes" type="number" min="1" inputmode="numeric" value="${st.metaMes}"></div>
      </div>
      <div class="grid3">
        <div class="field"><label>Abre</label><input class="input" id="stOpen" type="time" value="${st.openTime}"></div>
        <div class="field"><label>Fecha</label><input class="input" id="stClose" type="time" value="${st.closeTime}"></div>
        <div class="field"><label>Bloquear chefe (min)</label><input class="input" id="stLock" type="number" min="0" inputmode="numeric" value="${st.lockMinutes}"></div>
      </div>
      <div class="grid2">
        <div class="field"><label>Comissão padrão dos barbeiros (%)</label><input class="input" id="stCom" type="number" min="0" max="100" step="0.5" inputmode="decimal" value="${defaultRate()}"></div>
        <div class="field"><label>Comissões contam a partir de</label><input class="input" id="stComStart" type="date" value="${comStart()}"></div>
      </div>
      <label class="check" style="margin-bottom:14px"><input type="checkbox" id="stFoto" ${st.fotoCorte !== false ? 'checked' : ''}> Pedir foto do corte pronto ao finalizar o serviço (as fotos são apagadas depois de 24 horas)</label>
      <button class="btn primary" data-act="saveSettings">${ic('check')} Salvar</button>
    </div>
    <div class="card">
      <div class="card-h"><h3>Senhas de acesso</h3>${ic('lock')}</div>
      <p style="color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:14px">Todos os chefes usam a mesma senha, e todos os operadores (barbeiros) também. Senha atual dos operadores: <b style="color:var(--text)">${esc(st.opCode)}</b>.</p>
      <div class="grid2">
        <div class="field"><label>Nova senha dos chefes</label><input class="input" id="newChefeCode" type="password" inputmode="numeric" maxlength="4" placeholder="4 números"></div>
        <div class="field"><label>Nova senha dos operadores</label><input class="input" id="newOpCode" inputmode="numeric" maxlength="4" placeholder="4 números"></div>
      </div>
      <button class="btn" data-act="saveCodes">${ic('key')} Trocar senhas</button>
    </div>
    ${themeCard}
    ${notifCard}
    <div class="card">
      <div class="card-h"><h3>Pix da barbearia</h3>${ic('pix')}</div>
      <p style="color:var(--muted);font-size:13px;line-height:1.6;margin-bottom:14px">Quando o cliente paga no PIX, aparece um QR Code com o valor do serviço e esta chave. O dinheiro cai direto na conta da barbearia.</p>
      ${pixFields('st', st.pixType || 'cel', st.pixKey)}
      <div class="grid2">
        <div class="field"><label>Nome do recebedor</label><input class="input" id="stPixName" value="${esc(st.pixName || st.company)}" maxlength="25"></div>
        <div class="field"><label>Cidade</label><input class="input" id="stPixCity" value="${esc(st.pixCity || '')}" maxlength="15" placeholder="Ex.: São Paulo"></div>
      </div>
      <button class="btn primary" data-act="saveShopPix">${ic('check')} Salvar Pix</button>
    </div>
    ${cloudCardHtml()}
    <div class="card">
      <div class="card-h"><h3>Cópia de segurança e dados</h3></div>
      <p style="color:var(--muted);font-size:13px;margin-bottom:14px;line-height:1.6">${cloud ? 'Os dados estão no banco online.' : 'Os dados ficam <b>neste aparelho</b>.'} Exporte uma cópia de vez em quando. Os dados de exemplo criam 4 barbeiros com atendimentos e ponto.</p>
      <div class="toolbar">
        <button class="btn" data-act="exportJson">${ic('download')} Exportar</button>
        <button class="btn" data-act="importJson">${ic('upload')} Importar</button>
        <button class="btn" data-act="seedDemo">${ic('database')} Exemplo</button>
        <button class="btn danger" data-act="wipeAll">${ic('trash')} Apagar tudo</button>
        <input type="file" id="importFile" accept="application/json,.json" class="hidden" data-ch="importFile">
      </div>
    </div>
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
  const f = bg.querySelector('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),textarea');
  if (f && !isMobile()) setTimeout(() => f.focus(), 40);
}
function closeModal(silent) {
  const m = $('#modalBg');
  if (m) {
    m.removeAttribute('id');
    if (silent || matchMedia('(prefers-reduced-motion: reduce)').matches) m.remove();
    else { m.classList.add('closing'); setTimeout(() => m.remove(), 260); }
  }
  if (!silent && renderLater) { renderLater = false; render(); }
}
const burst = () => ['#1F9D55', '#141416', '#C98A04', '#1C8EC4', '#D6409F', '#1F9D55', '#8A8A93', '#141416'].map((c, i) => { const ang = (i / 8) * Math.PI * 2; return `<i style="--c:${c};--x:${Math.round(Math.cos(ang) * 90)}px;--y:${Math.round(Math.sin(ang) * 46)}px"></i>`; }).join('');
const paidHtml = (title, amount, sub, label = 'Pago') => `<div class="success"><div class="circle"><svg viewBox="0 0 52 52"><path d="M14 27l8 8 16-17"/></svg></div><h3>${title}</h3>${amount ? `<span class="amount">${amount}</span>` : ''}<div class="paid-wrap">${burst()}<span class="paid-stamp">${ic('check')} ${label}</span></div><p>${sub}</p></div>`;
const modalHead = (t) => `<div class="modal-h"><h3>${t}</h3><button class="more" data-act="closeModal">${ic('x')}</button></div>`;
function ask(text, okLabel = 'Confirmar', danger = false) {
  return new Promise((res) => {
    openModal(`${modalHead('Confirmar')}<p style="line-height:1.6;color:var(--text2)">${text}</p>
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
  setTimeout(() => { el.style.transition = 'opacity .3s, transform .3s'; el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; setTimeout(() => el.remove(), 300); }, ms);
  return el;
}
const val = (id) => ($('#' + id)?.value ?? '').trim();
const colorPicker = (cur) => `<div class="colors" id="uColors">${COLORS.map((c) => `<button type="button" style="background:${c}" class="${cur === c ? 'on' : ''}" data-act="pickColor" data-c="${c}"></button>`).join('')}</div><input type="hidden" id="uColor" value="${esc(cur)}">`;

/* ---------- Comissões e Pix ---------- */
const round2 = (v) => Math.round((Number(v) || 0) * 100) / 100;
const numOrNull = (v) => { const n = parseFloat(String(v || '').replace(',', '.')); return n >= 0 ? Math.min(100, n) : null; };
const defaultRate = () => (Number.isFinite(Number(db.settings.comissao)) ? Number(db.settings.comissao) : 50);
function rateFor(uid, sid) {
  const u = userById(uid); const sv = svcById(sid);
  if (u && u.comissao != null && u.comissao !== '') return Number(u.comissao);
  if (sv && sv.comissao != null && sv.comissao !== '') return Number(sv.comissao);
  return defaultRate();
}
const comRate = (a) => (a.com != null ? Number(a.com) : rateFor(a.userId, a.serviceId));
const comValue = (a) => round2((Number(a.price) || 0) * comRate(a) / 100);
const sumCom = (list) => round2(list.reduce((t, a) => t + comValue(a), 0));
const paidTo = (uid, from, to) => round2(db.payouts.filter((p) => p.userId === uid && (!from || p.date >= from) && (!to || p.date <= to)).reduce((t, p) => t + (Number(p.amount) || 0), 0));
// as comissões contam a partir desta data (o que veio antes não entra no saldo)
const COM_START_DEFAULT = '2026-12-23';
const comStart = () => db.settings.comStart || COM_START_DEFAULT;
// comissão de cada dia e quanto dela já foi pago (pagamentos abatem do dia mais antigo)
function dayAlloc(uid) {
  const by = {};
  atendOf(uid, comStart()).forEach((a) => { by[a.date] = (by[a.date] || 0) + comValue(a); });
  let paid = paidTo(uid);
  return Object.keys(by).sort().map((d) => { const v = round2(by[d]); const use = Math.min(v, paid); paid = round2(paid - use); return { date: d, total: v, paid: round2(use), left: round2(v - use) }; });
}
const balanceOf = (uid) => round2(dayAlloc(uid).reduce((t, d) => t + d.left, 0));
const unpaidDays = (uid) => dayAlloc(uid).filter((d) => d.left > 0);
// comissão de um período: total, pago e o que falta (nunca passa da comissão do período)
function periodCom(uid, from, to) {
  const days = dayAlloc(uid).filter((d) => d.date >= from && d.date <= to);
  const com = round2(days.reduce((t, d) => t + d.total, 0)), paid = round2(days.reduce((t, d) => t + d.paid, 0));
  return { com, paid, left: round2(com - paid) };
}
const PIX_TYPES = { cel: 'Celular', cpf: 'CPF ou CNPJ', email: 'E-mail', evp: 'Chave aleatória' };
function pixNorm(type, key) {
  key = String(key || '').trim();
  if (!key) return '';
  if (type === 'email') return key.toLowerCase();
  if (type === 'evp') return key.toLowerCase();
  const d = key.replace(/\D/g, '');
  if (type === 'cpf') return d;
  if (type === 'cel') return d.length >= 12 && d.startsWith('55') ? '+' + d : '+55' + d;
  return key;
}
function pixValid(type, key) {
  const k = pixNorm(type, key);
  if (type === 'email') return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(k) && k.length <= 77;
  if (type === 'cpf') return k.length === 11 || k.length === 14;
  if (type === 'cel') return /^\+55\d{10,11}$/.test(k);
  if (type === 'evp') return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(k);
  return false;
}
const pixText = (v, max) => (String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim().toUpperCase().slice(0, max) || 'NA');
const emv = (id, v) => id + String(v.length).padStart(2, '0') + v;
function crc16(str) {
  let c = 0xFFFF;
  for (let i = 0; i < str.length; i++) { c ^= str.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; }
  return c.toString(16).toUpperCase().padStart(4, '0');
}
// BR Code (Pix copia e cola) estático, padrão do Banco Central
function pixPayload({ key, name, city, amount }) {
  const p = emv('00', '01') + emv('26', emv('00', 'br.gov.bcb.pix') + emv('01', key)) + emv('52', '0000') + emv('53', '986')
    + (amount > 0 ? emv('54', amount.toFixed(2)) : '') + emv('58', 'BR') + emv('59', pixText(name, 25)) + emv('60', pixText(city, 15))
    + emv('62', emv('05', '***')) + '6304';
  return p + crc16(p);
}
function qrSvg(text) {
  if (typeof qrcode !== 'function') return '';
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
}
const shopPixKey = () => (pixValid(db.settings.pixType, db.settings.pixKey) ? pixNorm(db.settings.pixType, db.settings.pixKey) : '');
const userPixKey = (u) => (u && pixValid(u.pixType, u.pixKey) ? pixNorm(u.pixType, u.pixKey) : '');
const pixCity = () => db.settings.pixCity || 'BRASIL';
function pixBoxHtml(code, label) {
  return `<div class="pix-box">
    <div class="pix-qr">${qrSvg(code)}</div>
    ${label ? `<small>${label}</small>` : ''}
    <textarea class="input pix-code" id="pixCode" readonly rows="3">${esc(code)}</textarea>
    <button type="button" class="btn sm" data-act="copyPix">${ic('copy')} Copiar Pix copia e cola</button>
  </div>`;
}
const pixFields = (pre, type, key) => `<div class="grid2">
    <div class="field"><label>Tipo da chave Pix</label><select class="input" id="${pre}PixType">${Object.entries(PIX_TYPES).map(([k, l]) => `<option value="${k}" ${type === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="field"><label>Chave Pix</label><input class="input" id="${pre}PixKey" value="${esc(key || '')}" placeholder="Ex.: (11) 99999-9999" autocomplete="off"></div>
  </div>`;
function readPix(pre) {
  const type = val(pre + 'PixType') || 'cel', key = val(pre + 'PixKey');
  if (key && !pixValid(type, key)) return { error: `Chave Pix inválida para o tipo “${PIX_TYPES[type]}”.` };
  return { type, key };
}

/* ---------- Foto do corte ---------- */
const PHOTO_TTL = 24 * 60 * 60 * 1000; // as fotos somem depois de 24 horas
const photoExpires = (a) => (a.photoAt || a.at) + PHOTO_TTL;
const hasPhoto = (a) => !!(a.photo || a.photoData) && photoExpires(a) > Date.now();
const photoLeft = (a) => { const m = Math.max(0, Math.round((photoExpires(a) - Date.now()) / 60000)); return m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? z(m % 60) : ''}` : `${m} min`; };
// tira dos registros as fotos vencidas (os arquivos são apagados pela limpeza automática do Supabase)
function expirePhotos() {
  let changed = false;
  db.atend.forEach((a) => { if ((a.photo || a.photoData) && photoExpires(a) <= Date.now()) { delete a.photo; delete a.photoData; a.photoExpired = true; changed = true; } });
  return changed;
}
const photoUrl = (a) => (a.photo && cloud ? `${cloud.u}/storage/v1/object/public/gestao-fotos/${a.photo.split('/').map(encodeURIComponent).join('/')}` : a.photoData || '');
const canPhoto = (a) => me && (me.role === 'chefe' || (a.userId === me.id && a.date === today()));
function compressImage(file) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const draw = (max) => { const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c; };
      const big = draw(1280); const thumb = draw(420).toDataURL('image/jpeg', 0.6);
      URL.revokeObjectURL(url);
      big.toBlob((b) => (b ? res({ blob: b, thumb }) : rej(new Error('falha'))), 'image/jpeg', 0.78);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('imagem inválida')); };
    img.src = url;
  });
}
async function uploadPhoto(blob, path) {
  const headers = { apikey: cloud.k, 'Content-Type': 'image/jpeg', 'cache-control': 'max-age=31536000' };
  if (!cloud.k.startsWith('sb_')) headers.Authorization = 'Bearer ' + cloud.k;
  const url = `${cloud.u}/storage/v1/object/gestao-fotos/${path}`;
  let r = await fetch(url, { method: 'POST', headers, body: blob });
  if (!r.ok && (r.status === 401 || r.status === 403) && !headers.Authorization) {
    r = await fetch(url, { method: 'POST', headers: Object.assign({ Authorization: 'Bearer ' + cloud.k }, headers), body: blob });
  }
  if (!r.ok) throw new Error((await r.text().catch(() => '')) || 'erro ' + r.status);
}
function photoStep(a, after) {
  S.photo = null;
  const n = atendOf(a.userId, a.date, a.date).length;
  const html = `<div class="photo-step">
    ${after ? `<div class="ok-line">${ic('check')} Serviço registrado · ${n} de ${metaDia(userById(a.userId))} hoje</div>` : ''}
    <h3>Foto do corte pronto</h3>
    <p>Tire uma foto do cliente com o corte finalizado. A foto fica disponível por <b>24 horas</b> e depois é apagada.</p>
    <label class="photo-drop" for="photoInp" id="photoBox"><span class="cam">${ic('camera')}</span><b>Tirar foto</b><small>${esc(a.serviceName || '')} · ${esc(a.time)}</small></label>
    <input type="file" id="photoInp" accept="image/*" capture="environment" class="hidden" data-ch="photo" data-id="${a.id}">
    <div class="modal-f">
      <button class="btn" data-act="photoSkip" data-id="${a.id}" ${after ? 'data-after="1"' : ''}>Pular</button>
      <button class="btn primary" id="photoSave" data-act="photoSave" data-id="${a.id}" ${after ? 'data-after="1"' : ''} disabled>${ic('check')} Salvar foto</button>
    </div></div>`;
  const m = $('#modalBg .modal');
  if (after && m) m.innerHTML = html; else openModal(html);
}
function finishDone(a, extra = '', keepModal = false) {
  if (keepModal) renderLater = true; else { closeModal(true); renderLater = false; render(); }
  const b = document.getElementById('q_' + a.serviceId); if (b) { b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 900); }
  const u = userById(a.userId); const n = atendOf(a.userId, a.date, a.date).length;
  toast(`${a.serviceName} · ${PAY[a.pay]?.label || ''} · ${n}/${metaDia(u)} hoje${n === metaDia(u) ? ' 🎉 Meta batida!' : ''}${extra}`, '', `<button class="toast-btn" data-act="undoAtend" data-id="${a.id}">Desfazer</button>`, 8000);
}
function photoView(a) {
  const u = userById(a.userId);
  openModal(`${modalHead('Foto do corte')}
    <div class="photo-view"><img src="${esc(photoUrl(a))}" alt="Foto do corte"></div>
    <div class="detail-row"><span>Barbeiro</span><span>${esc(u?.name || 'Removido')}</span></div>
    <div class="detail-row"><span>Serviço</span><span>${esc(a.serviceName || '—')}</span></div>
    <div class="detail-row"><span>Quando</span><span>${fmtDate(a.date)} às ${esc(a.time)}</span></div>
    <div class="detail-row"><span>Apagada em</span><span>${photoLeft(a)}</span></div>
    ${canPhoto(a) ? `<div class="modal-f"><button class="btn" data-act="addPhoto" data-id="${a.id}">${ic('camera')} Trocar foto</button></div>` : ''}`);
}
const DUP_MS = 2 * 60000;
// atendimento anterior do mesmo barbeiro e serviço feito pouco antes (provável toque repetido)
const prevSame = (a) => db.atend.find((x) => x.id !== a.id && x.userId === a.userId && x.serviceId === a.serviceId && x.at <= a.at && a.at - x.at < DUP_MS && (x.at < a.at || x.id < a.id));
function paySheet(s) {
  S.pay = '';
  const last = db.atend.filter((x) => x.userId === me.id && x.serviceId === s.id && Date.now() - x.at < DUP_MS).sort((x, y) => y.at - x.at)[0];
  openModal(`<div class="pay-head"><span class="em">${esc(s.emoji || '✂️')}</span><div><small>Finalizar atendimento</small><h3>${esc(s.name)}</h3>${s.price ? `<span class="price">${fmtBRL(s.price)}</span>` : ''}</div><button class="more" data-act="closeModal">${ic('x')}</button></div>
    ${last ? `<div class="closed-note">${ic('alert')}<span>Você já registrou <b>${esc(s.name)}</b> às ${esc(last.time)} (${ago(last.at)}). Só continue se for <b>outro cliente</b>.</span></div>` : ''}
    <div class="pay-q">Como o cliente pagou?</div>
    <div class="pay-grid">${Object.entries(PAY).map(([k, p]) => `<button class="pay-opt" data-act="pickPay" data-k="${k}" style="--c:${p.color}"><span class="tick">${ic('check')}</span><span class="pic">${ic(p.icon)}</span><b>${p.label}</b><small>${p.sub}</small></button>`).join('')}</div>
    <div class="when-row"><span>Horário do atendimento</span><div class="seg"><button class="on" data-act="whenNow">Agora</button><button data-act="whenEarlier">Foi mais cedo</button></div></div>
    <div id="whenBox" class="when-box" hidden><input type="time" class="input" id="whenTime" value="${nowTime()}" max="${nowTime()}"><small>Use quando estiver lançando um atendimento que já terminou.</small></div>
    <div id="pixSlot" data-price="${Number(s.price) || 0}"></div>
    <button class="btn primary block lg" id="payGo" data-act="finishAtend" data-id="${s.id}" disabled>${ic('check')} Finalizar serviço</button>`);
}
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
      ${!isNew ? `<button class="btn danger" data-act="delTask" data-id="${t.id}" style="margin-right:auto">${ic('trash')}</button>` : ''}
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
    <h4 style="margin:18px 0 10px;font-size:14px;font-weight:600">Comentários</h4>
    <div class="feed" style="max-height:200px;margin-bottom:10px">${(t.comments || []).map((c) => { const cu = userById(c.userId); return `<div class="feed-item">${avatar(cu, 'sm')}<div><b>${esc(cu?.name || '—')}</b> <span class="t">${ago(c.at)}</span><div>${esc(c.text)}</div></div></div>`; }).join('') || '<small style="color:var(--muted)">Nenhum comentário.</small>'}</div>
    ${mine ? `<div style="display:flex;gap:8px"><input class="input" id="cText" placeholder="Escreva um comentário…"><button class="btn" data-act="addComment" data-id="${t.id}">${ic('send')}</button></div>` : ''}
    <div class="modal-f">
      ${chefe ? `<button class="btn" data-act="editTask" data-id="${t.id}" style="margin-right:auto">${ic('edit')} Editar</button>` : ''}
      ${mine && t.status === 'pendente' ? `<button class="btn" data-act="taskStatus" data-id="${t.id}" data-s="andamento">${ic('play')} Iniciar</button>` : ''}
      ${mine && isOpen(t) ? `<button class="btn green" data-act="taskStatus" data-id="${t.id}" data-s="concluida">${ic('check')} Concluir</button>` : ''}
      ${mine && t.status === 'concluida' ? `<button class="btn" data-act="taskStatus" data-id="${t.id}" data-s="andamento">${ic('refresh')} Reabrir</button>` : ''}
    </div>`, true);
}
function userForm(u) {
  const isNew = !u;
  u = u || { name: '', cargo: 'Barbeiro', color: COLORS[db.users.length % COLORS.length], active: true };
  openModal(`${modalHead(isNew ? 'Convidar barbeiro' : 'Editar barbeiro')}
    <div class="field"><label>Nome</label><input class="input" id="uName" value="${esc(u.name)}" placeholder="Nome do barbeiro"></div>
    <div class="field"><label>Função</label><input class="input" id="uCargo" value="${esc(u.cargo || '')}" placeholder="Ex.: Barbeiro"></div>
    <div class="grid2">
      <div class="field"><label>Meta/dia (vazio = ${db.settings.metaDia})</label><input class="input" id="uMetaDia" type="number" min="1" inputmode="numeric" value="${esc(u.metaDia || '')}"></div>
      <div class="field"><label>Meta/mês (vazio = ${db.settings.metaMes})</label><input class="input" id="uMetaMes" type="number" min="1" inputmode="numeric" value="${esc(u.metaMes || '')}"></div>
    </div>
    <div class="field"><label>Comissão em todos os serviços (%) · vazio = usar a % de cada serviço</label><input class="input" id="uCom" type="number" min="0" max="100" step="0.5" inputmode="decimal" value="${u.comissao ?? ''}" placeholder="Padrão ${defaultRate()}%"></div>
    ${pixFields('u', u.pixType || 'cel', u.pixKey)}
    <div class="field"><label>Cor</label>${colorPicker(u.color)}</div>
    ${!isNew ? `<label class="check"><input type="checkbox" id="uActive" ${u.active ? 'checked' : ''}> Ativo (aparece na lista para entrar)</label>` : ''}
    <div class="modal-f">
      ${!isNew ? `<button class="btn danger" data-act="delUser" data-id="${u.id}" style="margin-right:auto">${ic('trash')} Excluir</button>` : ''}
      <button class="btn" data-act="closeModal">Cancelar</button>
      <button class="btn primary" data-act="saveUser" data-id="${u.id || ''}">${ic(isNew ? 'send' : 'check')} ${isNew ? 'Cadastrar e convidar' : 'Salvar'}</button>
    </div>`);
}
function inviteText(u) {
  const link = cloud ? joinLink() : location.origin + location.pathname;
  return `Olá, ${firstName(u)}! Você foi cadastrado(a) na ${db.settings.company} ✂️\n\n1) Abra o link: ${link}\n2) Toque em Entrar › Operador\n3) Senha: ${db.settings.opCode}\n4) Toque no seu nome.\n\nDica: adicione à Tela de Início para usar como app.`;
}
function inviteModal(u) {
  const txt = inviteText(u);
  openModal(`${modalHead('Convite para ' + esc(firstName(u)))}
    ${!cloud ? `<div class="closed-note">${ic('alert')} O banco online ainda não está conectado (Ajustes). Sem ele, ${esc(firstName(u))} não verá a equipe no celular dele.</div>` : ''}
    <textarea class="input" id="invText" rows="8" style="min-height:190px">${esc(txt)}</textarea>
    <div class="modal-f">
      <button class="btn" data-act="copyInvite">${ic('copy')} Copiar</button>
      <a class="btn primary" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${ic('send')} Enviar no WhatsApp</a>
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
    <div class="field"><label>Preço</label><input class="input" id="sPrice" type="number" min="0" step="0.01" inputmode="decimal" value="${s.price || ''}" placeholder="Ex.: 35"></div>
    <div class="field"><label>Comissão do barbeiro (%) · vazio = padrão de ${defaultRate()}%</label><input class="input" id="sCom" type="number" min="0" max="100" step="0.5" inputmode="decimal" value="${s.comissao ?? ''}" placeholder="${defaultRate()}"></div>
    <div class="field"><label>Cor</label>${colorPicker(s.color)}</div>
    <label class="check"><input type="checkbox" id="sActive" ${s.active !== false ? 'checked' : ''}> Mostrar como botão para os barbeiros</label>
    <div class="modal-f">${!isNew ? `<button class="btn danger" data-act="delSvc" data-id="${s.id}" style="margin-right:auto">${ic('trash')}</button>` : ''}<button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="saveSvc" data-id="${s.id || ''}">${ic('check')} Salvar</button></div>`);
}
function manualAtendForm() {
  const svcs = activeServices();
  openModal(`${modalHead('Lançar atendimento')}
    <p style="font-size:13px;color:var(--muted);margin-bottom:14px">Para um atendimento que o barbeiro esqueceu de marcar.</p>
    <div class="field"><label>Barbeiro</label><select class="input" id="maUser">${db.users.filter((u) => u.active).map((u) => `<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select></div>
    <div class="grid2">
      <div class="field"><label>Data</label><input class="input" type="date" id="maDate" value="${today()}" max="${today()}"></div>
      <div class="field"><label>Hora</label><input class="input" type="time" id="maTime" value="${nowTime()}"></div>
    </div>
    <div class="field"><label>Serviço</label><div class="svc-pick">${svcs.map((s, i) => `<label><input type="radio" name="maSvc" value="${s.id}" ${i === 0 ? 'checked' : ''}><span>${esc(s.emoji || '')} ${esc(s.name)}</span></label>`).join('')}</div></div>
    <div class="field"><label>Pagamento</label><div class="svc-pick">${Object.entries(PAY).map(([k, p], i) => `<label><input type="radio" name="maPay" value="${k}" ${i === 0 ? 'checked' : ''}><span>${p.label}</span></label>`).join('')}</div></div>
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="saveManual">${ic('check')} Lançar</button></div>`);
}
function editAtendForm(a) {
  const svcs = db.services.slice().sort((x, y) => (x.order ?? 99) - (y.order ?? 99));
  openModal(`${modalHead('Editar atendimento')}
    <div class="field"><label>Barbeiro</label><select class="input" id="eaUser">${db.users.filter((u) => u.active || u.id === a.userId).map((u) => `<option value="${u.id}" ${u.id === a.userId ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select></div>
    <div class="grid2">
      <div class="field"><label>Data</label><input class="input" type="date" id="eaDate" value="${a.date}" max="${today()}"></div>
      <div class="field"><label>Hora</label><input class="input" type="time" id="eaTime" value="${esc(a.time)}"></div>
    </div>
    <div class="field"><label>Serviço</label><select class="input" id="eaSvc" data-ch="eaSvc">${svcById(a.serviceId) ? '' : `<option value="" selected>${esc(a.serviceName || '—')} (removido)</option>`}${svcs.map((x) => `<option value="${x.id}" data-price="${Number(x.price) || 0}" ${x.id === a.serviceId ? 'selected' : ''}>${esc(x.emoji || '')} ${esc(x.name)}</option>`).join('')}</select></div>
    <div class="field"><label>Pagamento</label><div class="svc-pick">${Object.entries(PAY).map(([k, p]) => `<label><input type="radio" name="eaPay" value="${k}" ${a.pay === k ? 'checked' : ''}><span>${p.label}</span></label>`).join('')}</div></div>
    <div class="field"><label>Valor cobrado (R$)</label><input class="input" id="eaPrice" type="number" min="0" step="0.01" inputmode="decimal" value="${Number(a.price) || ''}" placeholder="Ex.: 30"></div>
    <div class="modal-f">
      <button class="btn danger" data-act="delAtend" data-id="${a.id}" style="margin-right:auto">${ic('trash')}</button>
      <button class="btn" data-act="closeModal">Cancelar</button>
      <button class="btn primary" data-act="saveAtend" data-id="${a.id}">${ic('check')} Salvar</button>
    </div>`);
}
function editShiftsForm(uid) {
  const u = userById(uid); const d = S.pontoDate; const list = dayShifts(uid, d);
  openModal(`${modalHead('Corrigir ponto')}
    <div class="person" style="margin-bottom:14px">${avatar(u)}<div><b>${esc(u.name)}</b><small>${fmtLong(d)}</small></div></div>
    ${list.map((s, i) => `<div class="grid2">
      <div class="field"><label>Entrada ${list.length > 1 ? i + 1 : ''}</label><input class="input" type="time" id="shIn_${s.id}" value="${hm(s.in)}"></div>
      <div class="field"><label>Saída ${list.length > 1 ? i + 1 : ''} ${s.out ? '' : '(aberto)'}</label><input class="input" type="time" id="shOut_${s.id}" value="${s.out ? hm(s.out) : ''}"></div>
    </div>`).join('')}
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="saveShifts" data-u="${uid}">${ic('check')} Salvar</button></div>`);
}
function composeNotifForm() {
  openModal(`${modalHead('Enviar aviso')}
    <div class="field"><label>Para</label><select class="input" id="nTo"><option value="operador">Barbeiros</option>${operators().map((u) => `<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select></div>
    <div class="field"><label>Mensagem</label><textarea class="input" id="nBody" placeholder="Ex.: Reunião amanhã às 9h"></textarea></div>
    <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="sendNotif">${ic('send')} Enviar</button></div>`);
}

/* ---------- Tutorial ---------- */
const TUTORIAL = {
  operador: [
    ['scissors', '#F2522E', 'Bem-vindo!', 'Aqui você registra cada atendimento em segundos. Ao entrar, a sua <b>entrada no ponto</b> já é registrada.'],
    ['scissors', '#7C5CFC', '1. Terminou? Toque no serviço', 'Na tela <b>Atender</b>, toque no que você fez: Apenas corte, Corte + barba, Apenas barba, Sobrancelha…'],
    ['dollar', '#16A5D8', '2. Pergunte o pagamento', 'Pergunte ao cliente: <b>PIX, débito, crédito ou espécie?</b> Toque na opção e depois em <b>Finalizar serviço</b>. Pronto, conta +1.'],
    ['camera', '#22B455', '3. Foto do corte', 'Depois de finalizar, toque em <b>Tirar foto</b> e fotografe o cliente com o corte pronto. Se não der, toque em <b>Pular</b>: dá para adicionar a foto depois pela lista de hoje (ícone da câmera). As fotos são apagadas depois de 24 horas.'],
    ['undo', '#E3A008', 'Errou? Desfaça', 'Logo depois aparece <b>Desfazer</b>. Você também pode apagar no histórico em até 10 minutos.'],
    ['target', '#22B455', 'Acompanhe a sua meta', 'Na tela inicial você vê quantos atendimentos fez hoje e no mês, e quanto falta para a meta.'],
    ['power', '#E84393', 'Fim do dia', `Toque em <b>Encerrar expediente</b> ao ir embora. Se esquecer, o sistema encerra sozinho às ${esc(db.settings.closeTime)}. Ele funciona ${hoursText()}.`],
    ['bell', '#F2522E', 'Avisos', 'Ative as notificações para receber recados do chefe, tarefas e parabéns quando bater a meta.'],
  ],
  chefe: [
    ['shield', '#F2522E', 'Bem-vindo, chefe!', 'O <b>Início</b> mostra os atendimentos do dia, quem está trabalhando, a meta de cada barbeiro e o faturamento.'],
    ['userplus', '#7C5CFC', 'Convide os barbeiros', `Em <b>Equipe › Convidar barbeiro</b>, cadastre o nome e envie o convite pelo WhatsApp. Eles entram como <b>Operador</b> com a senha <b>${esc(db.settings.opCode)}</b>.`],
    ['cloud', '#16A5D8', 'Banco online', 'Em <b>Ajustes › Banco online</b>, conecte uma vez para que todos os celulares vejam os mesmos dados.'],
    ['scissors', '#22B455', 'Atendimentos e pagamentos', 'Em <b>Atividade › Atendimentos</b> você vê tudo: barbeiro, serviço, PIX/cartão/espécie, data e hora. Também pode lançar um esquecido.'],
    ['clock', '#E84393', 'Ponto', 'A entrada é registrada quando o barbeiro entra, e a saída quando ele encerra (ou sozinha às 23:59). Você pode corrigir horários.'],
    ['chart', '#E3A008', 'Metas e relatórios', 'Defina as metas em Ajustes (ou por barbeiro em Equipe). Em <b>Relatórios</b>: por barbeiro, serviço e forma de pagamento.'],
    ['bell', '#F2522E', 'Avisos', 'Receba alertas de entrada, saída, meta batida e tarefas. Envie recados para a equipe em <b>Avisos</b>.'],
  ],
};
// Novidades: aparece uma vez para cada pessoa quando NEWS_VER muda
const NEWS_VER = '2026-12-comissoes';
const newsSeen = () => localStorage.getItem('gestao.news.' + me.id) === NEWS_VER;
const markNews = () => localStorage.setItem('gestao.news.' + me.id, NEWS_VER);
const NEWS = () => ({
  chefe: [
    ['award', '#141416', 'Novidades no sistema ✨', 'Veja em 1 minuto o que mudou: <b>comissões com Pix</b>, <b>QR Code para o cliente</b>, correção de atendimentos, foto do corte e o visual novo.'],
    ['dollar', '#17804A', 'Comissões', `Toque no cartão verde <b>Comissões</b> no Início, ou em <b>Mais › Atividade › Comissões</b>. Cada barbeiro ganha <b>${defaultRate()}% de cada serviço</b>, contando desde ${fmtDate(comStart())}.`, 'comissoes'],
    ['calendar', '#1C8EC4', 'Hoje, Semana ou Mês', 'Escolha o período no topo da aba. <b>Falta pagar</b> mostra só o que falta daquele período. Use <b>Semana</b> no dia a dia e <b>Mês</b> para o fechamento.'],
    ['send', '#17804A', 'Pagar o barbeiro pelo Pix', 'Toque em <b>Pagar</b>, marque os dias e o sistema gera o <b>Pix copia e cola</b> e o QR Code com a chave do barbeiro. Pague no app do banco e toque em <b>Já paguei</b>: fica registrado com dia e hora, e o barbeiro recebe um aviso.'],
    ['pix', '#1C8EC4', 'QR Code para o cliente', 'Cadastre a chave Pix da barbearia em <b>Ajustes › Pix da barbearia</b>. Quando o barbeiro escolher PIX, aparece o QR Code com o valor do serviço, e o dinheiro cai direto na sua conta.', 'ajustes'],
    ['edit', '#6E56CF', 'Corrigir atendimentos', 'Em <b>Atendimentos</b>, o lápis corrige valor, serviço, barbeiro, horário e pagamento. Se o barbeiro lançou depois, aparece <b>“lançado às…”</b> embaixo do horário.'],
    ['camera', '#D6409F', 'Foto do corte', 'Depois de finalizar, o barbeiro pode fotografar o cliente com o corte pronto. A foto aparece na lista e é <b>apagada sozinha depois de 24 horas</b>. Dá para desligar em Ajustes.'],
    ['bell', '#141416', 'Alertas e visual novo', 'Toque em <b>Permitir</b> para receber os alertas na hora. O botão da <b>lua</b>, no topo, troca entre tema claro e escuro.'],
  ],
  operador: [
    ['award', '#141416', 'Novidades no sistema ✨', 'Veja em 1 minuto o que mudou: <b>sua comissão</b>, <b>QR Code Pix</b>, horário do atendimento, foto do corte e o visual novo.'],
    ['dollar', '#17804A', 'Sua comissão', `No Início aparece <b>Minha comissão hoje</b>: você ganha <b>${defaultRate()}% de cada serviço</b>. Em <b>Mais › Minhas comissões</b> você vê cada corte, o que já recebeu e o que falta receber.`, 'comissoes'],
    ['key', '#1C8EC4', 'Cadastre a sua chave Pix', 'Em <b>Ajustes › Minha chave Pix</b>. É para onde o chefe envia a sua comissão. Quando ele pagar, você recebe um aviso.', 'ajustes'],
    ['pix', '#1C8EC4', 'QR Code para o cliente', 'Ao escolher <b>PIX</b> no pagamento, aparece o QR Code com o valor certo. Mostre ao cliente e <b>confira no banco</b> antes de tocar em Finalizar.'],
    ['clock', '#C98A04', 'Esqueceu de lançar na hora?', 'Na tela de pagamento, toque em <b>Foi mais cedo</b> e escolha o horário em que o cliente foi atendido. Assim nada fica com o horário errado.'],
    ['camera', '#D6409F', 'Foto do corte', 'Depois de finalizar, tire uma foto do cliente com o corte pronto, ou toque em <b>Pular</b>. As fotos são apagadas sozinhas depois de 24 horas.'],
    ['bell', '#141416', 'Alertas', 'Toque em <b>Permitir</b> para receber recados do chefe, tarefas e o aviso quando a sua comissão for paga. O botão da <b>lua</b> troca o tema claro/escuro.'],
  ],
});
function tutorial(step = 0, kind = 'base') {
  const role = me.role === 'chefe' ? 'chefe' : 'operador';
  const steps = (kind === 'novo' ? NEWS() : TUTORIAL)[role];
  const [icon, color, title, text, view] = steps[step];
  const last = step === steps.length - 1;
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  openModal(`<div class="tut"><div class="tut-step">
      <div class="tut-ic" style="--c:${color}">${ic(icon)}</div>
      ${kind === 'novo' ? `<span class="tut-tag">${step === 0 ? 'Atualização' : `Novidade ${step} de ${steps.length - 1}`}</span>` : ''}
      <h3>${title}</h3><p>${text}</p>
      ${view ? `<button class="btn sm tut-view" data-act="tutView" data-v="${view}" data-kind="${kind}">Ver agora ${ic('arrow')}</button>` : ''}
      ${last && perm === 'default' ? `<button class="btn" style="margin-top:16px" data-act="enableNotif">${ic('bell')} Ativar notificações</button>` : ''}
    </div>
    <div class="tut-dots">${steps.map((_, i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('')}</div>
    <div class="tut-f">
      ${step > 0 ? `<button class="btn" data-act="tutGo" data-k="${step - 1}" data-kind="${kind}">${ic('back')} Voltar</button>` : `<button class="btn" data-act="tutEnd" data-kind="${kind}">Pular</button>`}
      ${last ? `<button class="btn primary" data-act="tutEnd" data-kind="${kind}">${ic('check')} ${kind === 'novo' ? 'Entendi' : 'Começar'}</button>` : `<button class="btn primary" data-act="tutGo" data-k="${step + 1}" data-kind="${kind}">Próximo ${ic('arrow')}</button>`}
    </div></div>`);
}
function maybeNews() {
  if (!me || $('#modalBg') || newsSeen()) return;
  if (!localStorage.getItem('gestao.tut.' + me.id)) return; // quem é novo vê o tutorial completo primeiro
  tutorial(0, 'novo');
}

/* ============================== AÇÕES ============================== */
const A = {
  /* login */
  pickRole(el) { S.login = { step: 'code', role: el.dataset.r, pin: '', msg: '', busy: false }; render(); },
  loginBack() { S.login = { step: S.login.step === 'pick' ? 'home' : 'home', role: '', pin: '', msg: '' }; render(); },
  pinKey(el) { pinInput(el.dataset.k); },
  pickUser(el) {
    const u = userById(el.dataset.id); if (!u || !S.login.ok) return;
    if (u.role === 'operador' && !withinHours()) { toast(`O sistema funciona ${hoursText()}`, 'err'); return; }
    loginAs(u);
  },

  /* navegação e aparência */
  go(el) { S.view = el.dataset.v; S.menuOpen = false; S.sideOpen = false; closeModal(true); render(); window.scrollTo(0, 0); },
  toggleMenu() { S.menuOpen = !S.menuOpen; render(); },
  toggleSide() { S.sideOpen = !S.sideOpen; render(); },
  toggleMini() { if (isMobile()) { S.sideOpen = false; render(); return; } S.mini = !S.mini; localStorage.setItem('gestao.mini', S.mini ? '1' : '0'); render(); },
  toggleGroup() { if (S.mini && !isMobile()) { S.mini = false; localStorage.setItem('gestao.mini', '0'); S.groupOpen = true; } else S.groupOpen = !S.groupOpen; localStorage.setItem('gestao.group', S.groupOpen ? '1' : '0'); render(); },
  toggleTheme() { A.setTheme({ dataset: { k: getTheme() === 'dark' ? 'light' : 'dark' } }); },
  setTheme(el) { localStorage.setItem('gestao.theme', el.dataset.k); applyTheme(el.dataset.k); if ($('#modalBg')) renderLater = true; else render(); },
  logout() { logout(); },
  lockNow() { logout(); S.login = { step: 'code', role: 'chefe', pin: '', msg: '' }; render(); },
  closeModal() { closeModal(); },
  dashMetric(el) { S.dashMetric = el.dataset.k; render(); },
  seedDemo() { seedDemo(); },

  /* tutorial */
  tutorial() { S.menuOpen = false; S.sideOpen = false; render(); tutorial(0); },
  tutGo(el) { tutorial(Number(el.dataset.k), el.dataset.kind || 'base'); },
  tutEnd(el) { if (el?.dataset?.kind !== 'novo') localStorage.setItem('gestao.tut.' + me.id, '1'); markNews(); closeModal(); },
  tutView(el) { if (el.dataset.kind === 'novo') markNews(); else localStorage.setItem('gestao.tut.' + me.id, '1'); closeModal(true); S.view = el.dataset.v; S.sideOpen = false; render(); },
  news() { S.menuOpen = false; S.sideOpen = false; render(); tutorial(0, 'novo'); },

  /* atendimento: serviço → pagamento → finalizar */
  quick(el) {
    const s = svcById(el.dataset.id); if (!s) return;
    if (me.role === 'operador' && !withinHours()) { toast(`O sistema funciona ${hoursText()}`, 'err'); return; }
    paySheet(s);
  },
  pickPay(el) {
    S.pay = el.dataset.k;
    $$('.pay-opt').forEach((b) => b.classList.toggle('on', b === el));
    const go = $('#payGo'); if (go) { go.disabled = false; go.innerHTML = `${ic('check')} Finalizar serviço · ${PAY[S.pay].label}`; }
    const slot = $('#pixSlot');
    if (slot) {
      const price = Number(slot.dataset.price) || 0, key = shopPixKey();
      slot.innerHTML = S.pay !== 'pix' ? '' : key && price > 0
        ? pixBoxHtml(pixPayload({ key, name: db.settings.pixName || db.settings.company, city: pixCity(), amount: price }), `Mostre ao cliente · ${fmtBRL(price)} para ${esc(db.settings.pixName || db.settings.company)}. Confira no banco antes de finalizar.`)
        : `<div class="closed-note">${ic('alert')}<span>${!key ? (me.role === 'chefe' ? 'Cadastre a chave Pix da barbearia em Ajustes para gerar o QR Code.' : 'O chefe ainda não cadastrou a chave Pix da barbearia.') : 'Serviço sem valor: não dá para gerar o QR Code.'}</span></div>`;
    }
    if (navigator.vibrate) navigator.vibrate(15);
  },
  finishAtend(el) {
    const s = svcById(el.dataset.id);
    if (!s || !S.pay || finishing) return;
    const now = Date.now();
    let time = nowTime(), at = now;
    const wb = $('#whenBox');
    if (wb && !wb.hidden) {
      const tv = val('whenTime');
      if (!tv) return toast('Escolha o horário do atendimento', 'err');
      if (toMin(tv) > toMin(nowTime())) return toast('O horário não pode ser depois de agora', 'err');
      time = tv; at = parseISO(today()).getTime() + toMin(tv) * 60000 + (now % 60000);
    }
    finishing = true;
    const a = { id: uid(), userId: me.id, serviceId: s.id, serviceName: s.name, price: Number(s.price) || 0, com: rateFor(me.id, s.id), pay: S.pay, date: today(), time, at, by: me.id };
    if (at !== now) a.regAt = now;
    db.atend.push(a);
    startShift(me);
    const sh = openShift(me.id); if (sh) sh.lastSeen = now;
    addAct(`fez ${s.name.toLowerCase()} (${PAY[a.pay].label})`);
    const n = atendOf(me.id, today(), today()).length;
    if (me.role === 'operador' && n === metaDia(me)) {
      notify('chefe', `🎉 ${me.name} bateu a meta do dia`, `${n} atendimentos hoje`, 'meta', `meta_${me.id}_${a.date}`);
    }
    save();
    if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
    const bg = $('#modalBg'), modal = bg && bg.querySelector('.modal');
    if (modal) modal.innerHTML = paidHtml('Serviço finalizado!', a.price ? fmtBRL(a.price) : '', `${esc(s.name)} · ${PAY[a.pay].label} · ${a.time}<br><b class="cnt">${n} de ${metaDia(me)} hoje</b>`, `Pago <small>${PAY[a.pay].label}</small>`);
    setTimeout(() => {
      finishing = false;
      const same = bg && $('#modalBg') === bg;
      if (same && db.settings.fotoCorte !== false) { photoStep(a, true); return; }
      finishDone(a, '', !same && !!$('#modalBg'));
    }, 1800);
  },
  photoSkip(el) { const a = db.atend.find((x) => x.id === el.dataset.id); S.photo = null; if (el.dataset.after && a) finishDone(a); else closeModal(); },
  addPhoto(el) { const a = db.atend.find((x) => x.id === el.dataset.id); if (a && canPhoto(a)) photoStep(a, false); },
  async photoSave(el) {
    const a = db.atend.find((x) => x.id === el.dataset.id); const P = S.photo;
    if (!a || !P || P.id !== a.id) return;
    el.disabled = true; el.innerHTML = `${ic('refresh')} Enviando…`;
    let where = 'nuvem';
    try {
      if (!cloud) throw new Error('sem banco online');
      const path = `${cloud.w}/${a.date}/${a.id}_${Date.now().toString(36)}.jpg`;
      await uploadPhoto(P.blob, path);
      a.photo = path; delete a.photoData;
    } catch (e) {
      a.photoData = P.thumb; where = 'aparelho';
    }
    a.photoBy = me.id; a.photoAt = Date.now();
    S.photo = null;
    addAct(`tirou a foto do corte (${String(a.serviceName || '').toLowerCase()})`);
    save();
    if (el.dataset.after) finishDone(a, where === 'aparelho' ? ' · foto salva em tamanho menor (sem internet)' : ' · foto salva 📸');
    else { closeModal(); render(); toast(where === 'aparelho' ? 'Foto salva em tamanho menor (sem internet)' : 'Foto salva 📸'); }
  },
  viewPhoto(el) { const a = db.atend.find((x) => x.id === el.dataset.id); if (a) photoView(a); },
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
  editAtend(el) { const a = db.atend.find((x) => x.id === el.dataset.id); if (a && me.role === 'chefe') editAtendForm(a); },
  saveAtend(el) {
    const a = db.atend.find((x) => x.id === el.dataset.id); if (!a || me.role !== 'chefe') return;
    const u = userById(val('eaUser')); if (!u) return toast('Escolha o barbeiro', 'err');
    const date = val('eaDate') || a.date, time = val('eaTime') || a.time;
    if (date > today()) return toast('A data não pode ser no futuro', 'err');
    const price = parseFloat(val('eaPrice').replace(',', '.'));
    if (val('eaPrice') && !(price >= 0)) return toast('Valor inválido', 'err');
    const s = svcById(val('eaSvc'));
    const before = Number(a.price) || 0;
    if (s && (s.id !== a.serviceId || u.id !== a.userId || a.com == null)) a.com = rateFor(u.id, s.id);
    a.userId = u.id; a.date = date; a.time = time;
    a.at = parseISO(date).getTime() + toMin(time) * 60000;
    if (s) { a.serviceId = s.id; a.serviceName = s.name; }
    a.pay = $('input[name=eaPay]:checked')?.value || a.pay || '';
    a.price = price >= 0 ? price : 0;
    a.editedBy = me.id; a.editedAt = Date.now();
    db.atend.sort((x, y) => x.at - y.at);
    addAct(`editou um atendimento de ${firstName(u)} (${String(a.serviceName || '').toLowerCase()}${before !== a.price ? `, valor ${fmtBRL(before)} → ${fmtBRL(a.price)}` : ''})`);
    save(); closeModal(); render(); toast('Atendimento atualizado');
  },
  manualAtend() { if (!activeServices().length) return toast('Cadastre os serviços primeiro', 'err'); manualAtendForm(); },
  saveManual() {
    const s = svcById($('input[name=maSvc]:checked')?.value); const u = userById(val('maUser'));
    if (!s || !u) return toast('Escolha o barbeiro e o serviço', 'err');
    const date = val('maDate') || today(), time = val('maTime') || nowTime();
    const at = parseISO(date).getTime() + toMin(time) * 60000;
    const pay = $('input[name=maPay]:checked')?.value || '';
    db.atend.push({ id: uid(), userId: u.id, serviceId: s.id, serviceName: s.name, price: Number(s.price) || 0, com: rateFor(u.id, s.id), pay, date, time, at, by: me.id });
    db.atend.sort((a, b) => a.at - b.at);
    addAct(`lançou ${s.name.toLowerCase()} para ${firstName(u)}`);
    save(); closeModal(); render(); toast('Atendimento lançado');
  },
  atRange(el) {
    const t = today(); const k = el.dataset.k;
    const r = { hoje: [t, t], ontem: [addDays(t, -1), addDays(t, -1)], 7: [addDays(t, -6), t], mes: [monthStart(), t] }[k];
    S.atFilter.from = r[0]; S.atFilter.to = r[1]; render();
  },
  whenNow(el) { $$('.when-row .seg button').forEach((b) => b.classList.toggle('on', b === el)); const b = $('#whenBox'); if (b) b.hidden = true; },
  whenEarlier(el) { $$('.when-row .seg button').forEach((b) => b.classList.toggle('on', b === el)); const b = $('#whenBox'); if (b) { b.hidden = false; const t = $('#whenTime'); t.max = nowTime(); t.focus(); } },
  /* comissões */
  comPeriod(el) { S.com.period = el.dataset.k; render(); },
  comDetail(el) {
    const u = userById(el.dataset.id); if (!u) return;
    const [from, to] = comRange();
    const l = atendOf(u.id, from, to).sort((a, b) => b.at - a.at);
    openModal(`${modalHead(`Comissão de ${esc(firstName(u))}`)}
      <p style="color:var(--muted);font-size:13px;margin-bottom:12px">${from === to ? fmtDate(from) : `${fmtDate(from)} a ${fmtDate(to)}`} · ${plural(l.length, 'atendimento', 'atendimentos')} · <b style="color:var(--green)">${fmtBRL(sumCom(l))}</b></p>
      ${comAtendTable(l)}
      <div class="modal-f"><button class="btn" data-act="closeModal">Fechar</button></div>`);
  },
  payBarber(el) {
    const u = userById(el.dataset.id); if (!u) return;
    const bal = balanceOf(u.id), key = userPixKey(u), days = unpaidDays(u.id);
    openModal(`${modalHead(`Pagar ${esc(firstName(u))}`)}
      ${days.length ? `<div class="pay-days"><div class="pay-q" style="margin:0 0 8px">Selecione os dias que vai pagar</div>${days.map((d) => `<label class="check day-row"><input type="checkbox" class="poDay" data-ch="poDay" data-v="${d.left}" data-id="${u.id}" checked> <span>${fmtDate(d.date)}${d.left < d.total ? ' <small>(resto)</small>' : ''}</span><b>${fmtBRL(d.left)}</b></label>`).join('')}</div>` : ''}
      <div class="field"><label>Valor a pagar (disponível: ${fmtBRL(bal)})</label><input class="input" id="poAmount" type="number" min="0.01" step="0.01" inputmode="decimal" value="${bal.toFixed(2)}" data-in="poAmount" data-id="${u.id}"></div>
      <div id="poPix">${key ? pixBoxHtml(pixPayload({ key, name: u.name, city: pixCity(), amount: bal }), `Chave ${esc(PIX_TYPES[u.pixType] || '')}: ${esc(u.pixKey)} · cole no app do seu banco`) : `<div class="closed-note">${ic('alert')}<span>${esc(firstName(u))} ainda não tem chave Pix cadastrada. Você pode pagar de outro jeito e só registrar aqui.</span></div>`}</div>
      <div class="modal-f"><button class="btn" data-act="closeModal">Cancelar</button><button class="btn primary" data-act="confirmPayout" data-id="${u.id}">${ic('check')} Já paguei · registrar</button></div>`);
  },
  async confirmPayout(el) {
    const u = userById(el.dataset.id); if (!u) return;
    const amount = round2(parseFloat(String(val('poAmount')).replace(',', '.')));
    if (!(amount > 0)) return toast('Valor inválido', 'err');
    const bal = balanceOf(u.id);
    if (amount > bal + 0.001 && !(await ask(`O valor (${fmtBRL(amount)}) é maior que o disponível (${fmtBRL(bal)}). Registrar mesmo assim?`, 'Registrar'))) return;
    db.payouts.push({ id: uid(), userId: u.id, amount, date: today(), at: Date.now(), by: me.id });
    addAct(`pagou ${fmtBRL(amount)} de comissão para ${firstName(u)}`);
    notify(u.id, 'Comissão paga', `Você recebeu ${fmtBRL(amount)} de comissão.`, 'team');
    save(); render();
    const modal = $('#modalBg .modal');
    if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
    if (modal) { modal.innerHTML = paidHtml('Comissão paga!', fmtBRL(amount), `Para ${esc(u.name)} · ${fmtDate(today())} às ${nowTime()}`); setTimeout(() => { if (modal.closest('#modalBg')) closeModal(); }, 2200); }
    else toast(`Pagamento de ${fmtBRL(amount)} registrado`);
  },
  async delPayout(el) {
    const p = db.payouts.find((x) => x.id === el.dataset.id); if (!p) return;
    if (!(await ask(`Apagar o registro de pagamento de <b>${fmtBRL(p.amount)}</b>? O valor volta para o saldo a receber.`, 'Apagar', true))) return;
    db.payouts = db.payouts.filter((x) => x !== p);
    addAct(`apagou um pagamento de comissão de ${fmtBRL(p.amount)}`); save(); render(); toast('Pagamento apagado');
  },
  copyPix() {
    const t = $('#pixCode'); if (!t) return;
    const done = () => toast('Pix copia e cola copiado');
    if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(done, () => { t.select(); document.execCommand('copy'); done(); });
    else { t.select(); document.execCommand('copy'); done(); }
  },
  exportCom() {
    const [from, to] = comRange();
    const list = atendOf('', from, to).sort((a, b) => a.at - b.at);
    csv([['Data', 'Hora', 'Barbeiro', 'Serviço', 'Valor', '%', 'Comissão', 'Barbearia'], ...list.map((a) => [fmtDate(a.date), a.time, userById(a.userId)?.name || '', a.serviceName, (Number(a.price) || 0).toFixed(2).replace('.', ','), comRate(a), comValue(a).toFixed(2).replace('.', ','), round2((Number(a.price) || 0) - comValue(a)).toFixed(2).replace('.', ',')])], `comissoes_${from}_a_${to}.csv`);
  },
  saveShopPix() {
    const px = readPix('st'); if (px.error) return toast(px.error, 'err');
    const st = db.settings; st.pixType = px.type; st.pixKey = px.key; st.pixName = val('stPixName'); st.pixCity = val('stPixCity');
    addAct('atualizou o Pix da barbearia'); save(); render(); toast(px.key ? 'Pix da barbearia salvo' : 'Chave Pix removida');
  },
  saveMyPix() {
    const px = readPix('me'); if (px.error) return toast(px.error, 'err');
    me.pixType = px.type; me.pixKey = px.key; addAct('atualizou a chave Pix'); save(); render(); toast('Chave Pix salva');
  },
  exportAtend(el) {
    let list, name;
    if (el.dataset.rep) { const [f, t] = reportRange(); list = atendOf(S.report.op, f, t); name = `atendimentos_${f}_a_${t}.csv`; }
    else { const f = S.atFilter; list = filteredAtend(); name = `atendimentos_${f.from}_a_${f.to}.csv`; }
    csv([['Data', 'Hora', 'Barbeiro', 'Serviço', 'Pagamento', 'Valor', 'Lançado por'], ...list.slice().sort((a, b) => a.at - b.at).map((a) => [fmtDate(a.date), a.time, userById(a.userId)?.name || '', a.serviceName, PAY[a.pay]?.label || '', (Number(a.price) || 0).toFixed(2).replace('.', ','), a.by && a.by !== a.userId ? userById(a.by)?.name || '' : ''])], name);
  },
  exportPonto(el) {
    let from, to, op = '';
    if (el.dataset.rep) { [from, to] = reportRange(); op = S.report.op; } else { from = addDays(S.pontoDate, -30); to = S.pontoDate; }
    const list = db.shifts.filter((s) => s.date >= from && s.date <= to && (!op || s.userId === op)).sort((a, b) => a.in - b.in);
    csv([['Data', 'Barbeiro', 'Entrada', 'Saída', 'Minutos', 'Horas', 'Encerrado por'], ...list.map((s) => [fmtDate(s.date), userById(s.userId)?.name || '', hm(s.in), s.out ? hm(s.out) : 'aberto', Math.round(shiftMin(s)), (shiftMin(s) / 60).toFixed(2).replace('.', ','), { auto: 'automático', chefe: 'chefe', operador: 'barbeiro' }[s.closedBy] || ''])], `ponto_${from}_a_${to}.csv`);
  },

  /* ponto */
  async endDay() {
    S.menuOpen = false;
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

  /* avisos */
  composeNotif() { composeNotifForm(); },
  sendNotif() {
    const to = val('nTo'), body = val('nBody');
    if (!body) return toast('Escreva a mensagem', 'err');
    const u = userById(to);
    notify(to, `Aviso de ${firstName(me)}`, body, 'msg');
    addAct(`enviou um aviso para ${u ? firstName(u) : 'a equipe'}`);
    save(); closeModal(); render(); toast('Aviso enviado');
  },
  async enableNotif() {
    if (!('Notification' in window)) return toast('Este navegador não tem notificações. No iPhone, adicione à Tela de Início.', 'err');
    const p = await Notification.requestPermission();
    if (p === 'granted') { toast('Notificações ativadas'); showSystemNotif({ id: 'teste', title: db.settings.company, body: 'Pronto! Você vai receber os avisos aqui.' }); }
    else toast('Permissão negada', 'err');
    if ($('#modalBg') && !$('.tut')) renderLater = true; else if ($('.tut')) { const b = $('.tut [data-act="enableNotif"]'); if (b) b.remove(); } else render();
  },
  testNotif() { showSystemNotif({ id: 'teste' + Date.now(), title: db.settings.company, body: 'Notificação de teste ✂️' }); },

  /* tarefas */
  taskMode(el) { S.taskMode = el.dataset.k; render(); },
  newTask() { if (me.role === 'chefe') taskForm(); },
  editTask(el) { const t = taskById(el.dataset.id); if (t && me.role === 'chefe') taskForm(t); },
  openTask(el) { const t = taskById(el.dataset.id); if (t) taskDetail(t); },
  saveTask(el) {
    const title = val('tTitle'); if (!title) return toast('Dê um título para a tarefa', 'err');
    const data = { title, desc: val('tDesc'), assignedTo: val('tOp'), priority: val('tPrio'), due: val('tDue'), status: val('tStatus') };
    let t = taskById(el.dataset.id);
    const prevTo = t ? t.assignedTo : '';
    if (t) { const ps = t.status; Object.assign(t, data); if (prevTo !== t.assignedTo) t.seen = false; if (ps !== t.status) applyStatusSide(t, ps); addAct(`editou a tarefa “${title}”`); }
    else { t = Object.assign({ id: uid(), createdBy: me.id, createdAt: Date.now(), comments: [], seen: false }, data); applyStatusSide(t, 'pendente'); db.tasks.unshift(t); const u = userById(t.assignedTo); addAct(`criou a tarefa “${title}”${u ? ' para ' + firstName(u) : ''}`); }
    if (t.assignedTo && t.assignedTo !== prevTo && t.assignedTo !== me.id) notify(t.assignedTo, 'Nova tarefa para você', title + (t.due ? ` · prazo ${fmtDate(t.due)}` : ''), 'task');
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
    if (t.status === 'concluida' && me.role !== 'chefe') notify('chefe', `${firstName(me)} concluiu uma tarefa`, t.title, 'done');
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
  inviteUser(el) { const u = userById(el.dataset.id); if (u) inviteModal(u); },
  copyInvite() { copyText($('#invText').value).then(() => toast('Convite copiado')); },
  pickColor(el) { $$('#uColors button').forEach((b) => b.classList.toggle('on', b === el)); $('#uColor').value = el.dataset.c; },
  saveUser(el) {
    const name = val('uName');
    if (!name) return toast('Digite o nome', 'err');
    let u = userById(el.dataset.id);
    const isNew = !u;
    if (isNew && operators(true).some((x) => x.name.toLowerCase() === name.toLowerCase())) return toast('Já existe um barbeiro com esse nome', 'err');
    const px = readPix('u'); if (px.error) return toast(px.error, 'err');
    const data = { name, cargo: val('uCargo') || 'Barbeiro', color: val('uColor') || COLORS[0], metaDia: parseInt(val('uMetaDia'), 10) || null, metaMes: parseInt(val('uMetaMes'), 10) || null, comissao: numOrNull(val('uCom')), pixType: px.type, pixKey: px.key };
    if (u) { Object.assign(u, data); const ch = $('#uActive'); if (ch) u.active = ch.checked; addAct(`atualizou o cadastro de ${firstName(u)}`); }
    else { u = Object.assign({ id: uid(), role: 'operador', active: true, createdAt: Date.now() }, data); db.users.push(u); addAct(`cadastrou ${firstName(u)}`); notify(u.id, `Bem-vindo(a) à ${db.settings.company}!`, 'Toque no serviço ao terminar cada atendimento e escolha a forma de pagamento.', 'team'); }
    if (!u.active) { const s = openShift(u.id); if (s) endShift(s, 'chefe'); }
    save(); closeModal();
    if (me.role === 'chefe' && u.id === me.id && !u.active) { logout(); return; }
    me = userById(me.id); render();
    if (isNew) inviteModal(u); else toast('Cadastro salvo');
  },
  async delUser(el) {
    const u = userById(el.dataset.id); if (!u || u.id === me.id) return;
    if (u.role === 'chefe' && u.active && activeChefes().length <= 1) return toast('É preciso ter pelo menos um chefe ativo', 'err');
    if (!(await ask(`Excluir <b>${esc(u.name)}</b>? Ele(a) some da lista para entrar. Os atendimentos e o ponto continuam no histórico.`, 'Excluir', true))) return;
    const s = openShift(u.id); if (s) endShift(s, 'chefe');
    db.users = db.users.filter((x) => x.id !== u.id);
    db.tasks.forEach((t) => { if (t.assignedTo === u.id) t.assignedTo = ''; });
    addAct(`excluiu o cadastro de ${firstName(u)}`); save(); closeModal(); render(); toast('Barbeiro excluído');
  },
  viewUser(el) { S.atFilter = { op: el.dataset.id, svc: '', pay: '', from: monthStart(), to: today() }; S.view = 'atendimentos'; render(); },

  /* serviços */
  newSvc() { svcForm(); },
  editSvc(el) { const s = svcById(el.dataset.id); if (s) svcForm(s); },
  async saveSvc(el) {
    const name = val('sName'); if (!name) return toast('Digite o nome do serviço', 'err');
    const data = { name, emoji: val('sEmoji'), price: parseFloat(val('sPrice').replace(',', '.')) || 0, comissao: numOrNull(val('sCom')), color: val('uColor') || COLORS[0], active: $('#sActive').checked };
    const s = svcById(el.dataset.id);
    if (s) Object.assign(s, data); else db.services.push(Object.assign({ id: uid(), order: db.services.length, desc: '' }, data));
    addAct(`${s ? 'editou' : 'criou'} o serviço “${name}”`); save(); closeModal(); render(); toast('Serviço salvo');
    const semValor = s && data.price > 0 ? db.atend.filter((a) => a.serviceId === s.id && !(Number(a.price) > 0)) : [];
    if (semValor.length) {
      const ok = await ask(semValor.length === 1 ? `Existe <b>1 atendimento</b> de <b>${esc(name)}</b> sem valor. Colocar <b>${fmtBRL(data.price)}</b> nele?` : `Existem <b>${semValor.length} atendimentos</b> de <b>${esc(name)}</b> sem valor. Colocar <b>${fmtBRL(data.price)}</b> neles?`, 'Aplicar valor');
      if (ok) {
        semValor.forEach((a) => { a.price = data.price; a.editedBy = me.id; a.editedAt = Date.now(); });
        addAct(`aplicou ${fmtBRL(data.price)} em ${plural(semValor.length, 'atendimento', 'atendimentos')} de ${name.toLowerCase()} sem valor`);
        save(); render(); toast('Valores atualizados');
      }
    }
  },
  async delSvc(el) {
    const s = svcById(el.dataset.id); if (!s) return;
    const used = db.atend.some((a) => a.serviceId === s.id);
    if (!(await ask(`Excluir o serviço <b>${esc(s.name)}</b>?${used ? ' Os atendimentos já feitos continuam no histórico. Para só esconder o botão, edite e desmarque “Mostrar como botão”.' : ''}`, 'Excluir', true))) return;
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
  saveSettings() {
    const st = db.settings;
    const open = val('stOpen') || '09:00', close = val('stClose') || '23:59';
    if (toMin(close) <= toMin(open)) return toast('O horário de fechar precisa ser depois do de abrir', 'err');
    st.company = val('stCompany') || 'Minha Barbearia';
    st.metaDia = Math.max(1, parseInt(val('stMetaDia'), 10) || 10);
    st.metaMes = Math.max(1, parseInt(val('stMetaMes'), 10) || 250);
    st.openTime = open; st.closeTime = close;
    st.lockMinutes = Math.min(240, Math.max(0, parseInt(val('stLock'), 10) || 0));
    st.fotoCorte = !!$('#stFoto')?.checked;
    const cm = numOrNull(val('stCom')); if (cm != null) st.comissao = cm;
    const cs = val('stComStart'); if (/^\d{4}-\d{2}-\d{2}$/.test(cs)) st.comStart = cs;
    const nm = val('stMyName'); if (nm) me.name = nm;
    save(); render(); toast('Ajustes salvos');
  },
  async saveCodes() {
    const c = val('newChefeCode'), o = val('newOpCode');
    if (!c && !o) return toast('Digite pelo menos uma nova senha', 'err');
    if ((c && !validPin(c)) || (o && !validPin(o))) return toast('A senha precisa ter 4 números', 'err');
    if (c && o && c === o) return toast('As senhas de chefe e operador precisam ser diferentes', 'err');
    if (o && !c && (await codeHash(o)) === (db.settings.chefeHash || (await codeHash(DEFAULT_CHEFE_CODE)))) return toast('Essa já é a senha dos chefes', 'err');
    if (c && !o && c === db.settings.opCode) return toast('Essa já é a senha dos operadores', 'err');
    if (c) db.settings.chefeHash = await codeHash(c);
    if (o) db.settings.opCode = o;
    addAct('trocou as senhas de acesso'); save(); render(); toast('Senhas atualizadas');
  },
  exportJson() { download(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }), `backup_barbearia_${today()}.json`); },
  importJson() { $('#importFile').click(); },
  async wipeAll() {
    if (!(await ask(`Apagar <b>todos</b> os dados?${cloud ? ' Isso apaga também no banco online, <b>em todos os celulares</b>.' : ''} Não pode ser desfeito.`, 'Apagar tudo', true))) return;
    db = emptyDb(); save(); if (cloud) { await cloudPush(); disconnectCloud(); } localStorage.removeItem(SKEY); me = null; S.login = { step: 'home', role: '', pin: '', msg: '' }; render();
  },
};

const C = {
  comFrom(el) { S.com.from = el.value; render(); },
  comTo(el) { S.com.to = el.value; render(); },
  poDay(el) {
    const sum = round2($$('.poDay').filter((c) => c.checked).reduce((t, c) => t + Number(c.dataset.v), 0));
    const inp = $('#poAmount'); if (inp) inp.value = sum.toFixed(2);
    refreshPoPix(el.dataset.id);
  },
  async photo(el) {
    const f = el.files && el.files[0]; if (!f) return;
    const box = $('#photoBox'); if (box) box.classList.add('busy');
    try {
      const r = await compressImage(f);
      S.photo = { id: el.dataset.id, blob: r.blob, thumb: r.thumb };
      if (box) { box.classList.remove('busy'); box.classList.add('has'); box.innerHTML = `<img src="${r.thumb}" alt="Foto do corte"><span class="again">${ic('camera')} Tirar outra</span>`; }
      const b = $('#photoSave'); if (b) b.disabled = false;
    } catch (e) { if (box) box.classList.remove('busy'); toast('Não foi possível abrir a foto', 'err'); }
    el.value = '';
  },
  eaSvc(el) { const o = el.selectedOptions[0]; const p = Number(o?.dataset.price) || 0; const inp = $('#eaPrice'); if (inp && p) inp.value = p; },
  taskOp(el) { S.taskFilter.op = el.value; render(); },
  taskPrio(el) { S.taskFilter.prio = el.value; render(); },
  atOp(el) { S.atFilter.op = el.value; render(); },
  atSvc(el) { S.atFilter.svc = el.value; render(); },
  atPay(el) { S.atFilter.pay = el.value; render(); },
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
        if (!d || !Array.isArray(d.users)) throw new Error('arquivo inválido');
        if (!(await ask(`Substituir os dados atuais pelo backup (${plural(d.users.length, 'pessoa', 'pessoas')})?`, 'Importar', true))) return;
        db = Object.assign(emptyDb(), d, { settings: Object.assign(emptyDb().settings, d.settings) });
        save(); logout(); toast('Backup importado. Entre novamente.');
      } catch (e) { toast('Arquivo de backup inválido', 'err'); }
    };
    rd.readAsText(f);
  },
};
function refreshPoPix(uid) {
  const u = userById(uid), box = $('#poPix'), key = userPixKey(u);
  if (!u || !box || !key) return;
  const amount = round2(parseFloat(String(val('poAmount')).replace(',', '.')));
  box.innerHTML = amount > 0 ? pixBoxHtml(pixPayload({ key, name: u.name, city: pixCity(), amount }), `Chave ${esc(PIX_TYPES[u.pixType] || '')}: ${esc(u.pixKey)} · cole no app do seu banco`) : `<div class="closed-note">${ic('alert')}<span>Selecione um valor para gerar o Pix.</span></div>`;
}
const I = {
  poAmount(el) { refreshPoPix(el.dataset.id); },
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

/* ---------- Senha / sessão ---------- */
async function pinInput(k) {
  const L = S.login;
  if (L.step !== 'code' || L.busy) return;
  const lock = S.attempts[L.role];
  if (lock && lock.until > Date.now()) { render(); return; }
  if (k === 'del') L.pin = L.pin.slice(0, -1);
  else if (/^\d$/.test(k) && L.pin.length < 4) L.pin += k;
  else if (k !== 'ok') return;
  L.msg = '';
  updatePinDots();
  if (L.pin.length < 4) { if (k === 'ok') { L.msg = 'Digite os 4 números'; updatePinDots(); } return; }
  L.busy = true;
  let ok;
  if (L.role === 'chefe') ok = (await codeHash(L.pin)) === (db.settings.chefeHash || (await codeHash(DEFAULT_CHEFE_CODE)));
  else ok = L.pin === String(db.settings.opCode || DEFAULT_OP_CODE);
  L.busy = false;
  if (!ok) {
    const a = S.attempts[L.role] = S.attempts[L.role] || { count: 0, until: 0 };
    a.count++;
    if (a.count >= 5) { a.until = Date.now() + 30000; a.count = 0; L.msg = ''; }
    else L.msg = `Senha incorreta. ${5 - a.count} tentativa(s) restante(s).`;
    L.pin = ''; render();
    $('#pinDots')?.classList.add('shake');
    if (navigator.vibrate) navigator.vibrate(120);
    return;
  }
  delete S.attempts[L.role];
  L.ok = true;
  if (L.role === 'chefe') {
    let list = activeChefes();
    if (!list.length) {
      const id = uid();
      db.users.push({ id, name: 'Chefe', cargo: 'Dono', role: 'chefe', color: COLORS[0], active: true, createdAt: Date.now() });
      ensureDefaultServices(); addAct('abriu o sistema pela primeira vez', id); save();
      list = activeChefes();
    }
    if (list.length === 1) { loginAs(list[0]); return; }
    L.step = 'pick'; L.pin = ''; render(); return;
  }
  if (!withinHours()) { L.pin = ''; L.msg = `Fora do horário. O sistema funciona ${hoursText()}.`; render(); return; }
  if (!operators().length) { L.pin = ''; L.msg = cloud ? 'Nenhum barbeiro cadastrado. Peça ao chefe para convidar você.' : 'Nenhum barbeiro aqui. Abra o link de convite que o chefe enviou.'; render(); return; }
  L.step = 'pick'; L.pin = ''; render();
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
  S.view = defaultView(); S.menuOpen = false; S.sideOpen = false; lastActivity = Date.now(); touchSession();
  S.atFilter = { op: '', svc: '', pay: '', from: today(), to: today() };
  S.taskFilter = { q: '', op: '', svc: '', prio: '' };
  S.pontoDate = today();
  S.login = { step: 'home', role: '', pin: '', msg: '' };
  render();
  if (!localStorage.getItem('gestao.tut.' + u.id)) setTimeout(() => { if (me === u && !$('#modalBg')) tutorial(0); }, 500);
  else if (!newsSeen()) setTimeout(() => { if (me === u) maybeNews(); }, 700);
  else toast(started ? `Bom trabalho, ${firstName(u)}! Entrada registrada às ${hm(openShift(u.id).in)}` : `Bem-vindo(a), ${firstName(u)}!`);
}
function logout() {
  closeModal(true);
  me = null; localStorage.removeItem(SKEY);
  S.login = { step: 'home', role: '', pin: '', msg: '' }; S.menuOpen = false; S.sideOpen = false;
  render();
}

async function seedDemo() {
  if (!(await ask('Adicionar barbeiros, atendimentos e ponto de exemplo? Os seus dados atuais são mantidos.', 'Adicionar'))) return;
  ensureDefaultServices();
  [35, 55, 25, 15, 65].forEach((p, i) => { const s = db.services.find((x) => x.name === DEFAULT_SERVICES[i][0]); if (s && !s.price) s.price = p; });
  const svcs = activeServices();
  const people = [['Rafael Costa', '#7C5CFC'], ['Bruno Lima', '#16A5D8'], ['Diego Rocha', '#22B455'], ['Lucas Martins', '#E3A008']];
  const ops = [];
  for (const [name, color] of people) {
    let u = db.users.find((x) => x.name === name);
    if (!u) { u = { id: uid(), name, cargo: 'Barbeiro', role: 'operador', color, active: true, createdAt: Date.now() }; db.users.push(u); }
    ops.push(u);
  }
  let seed = 11; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const weights = [0.4, 0.25, 0.15, 0.08, 0.12];
  const pays = ['pix', 'pix', 'pix', 'debito', 'credito', 'dinheiro'];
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
        db.atend.push({ id: uid(), userId: u.id, serviceId: s.id, serviceName: s.name, price: s.price || 0, pay: pays[Math.floor(rnd() * pays.length)], date, time: `${z(Math.floor(m / 60))}:${z(m % 60)}`, at: base + m * 60000, by: u.id });
        m += 30 + Math.floor(rnd() * 50);
      }
    });
  }
  db.atend.sort((a, b) => a.at - b.at);
  if (!db.tasks.length) {
    db.tasks.push({ id: uid(), title: 'Repor pomadas e shampoo', desc: 'Conferir estoque do balcão.', assignedTo: ops[0].id, priority: 'media', due: addDays(t, 1), status: 'pendente', createdBy: me.id, createdAt: Date.now(), comments: [], seen: false });
    db.tasks.push({ id: uid(), title: 'Limpar e afiar as navalhas', desc: '', assignedTo: ops[1].id, priority: 'alta', due: t, status: 'andamento', createdBy: me.id, createdAt: Date.now() - 86400000, comments: [], seen: true, startedAt: Date.now() });
  }
  notify('chefe', 'Dados de exemplo adicionados', '4 barbeiros com atendimentos e ponto da última semana', 'team', null, 'system');
  addAct('adicionou dados de exemplo');
  save(); render(); toast('Dados de exemplo adicionados');
}
/* ============================== BANCO ONLINE (Supabase) ==============================
   Cada item (pessoa, tarefa, registro…) vira uma linha no banco. Ao salvar, o app compara
   com a última versão conhecida e envia só o que mudou. A cada poucos segundos busca o que
   os outros celulares mudaram. Sem internet, guarda as mudanças e envia depois. */
const CKEY = 'gestao.cloud', SHKEY = 'gestao.shadow', PKEY = 'gestao.pending';
const COLL = { user: 'users', service: 'services', task: 'tasks', atend: 'atend', shift: 'shifts', log: 'logs', act: 'activity', notif: 'notifs', payout: 'payouts' };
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
function applyRows(rows, quiet) {
  let changed = false;
  const fresh = [];
  for (const row of rows) {
    const k = row.kind + ':' + row.id;
    if (pending[k]) continue; // mudança local ainda não enviada vence
    if (row.deleted) {
      if (k in shadow) { applyRecord(row); delete shadow[k]; changed = true; }
    } else {
      const j = JSON.stringify(row.data);
      if (shadow[k] !== j) { if (row.kind === 'notif' && !(k in shadow) && !quiet) fresh.push(row.data); applyRecord(row); shadow[k] = j; changed = true; }
    }
  }
  if (changed) {
    db.tasks.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    db.activity.sort((a, b) => b.at - a.at);
    db.atend.sort((a, b) => a.at - b.at);
    db.notifs.sort((a, b) => b.at - a.at);
  }
  if (fresh.length && typeof onRemoteNotif === 'function') setTimeout(() => fresh.slice(0, 3).forEach(onRemoteNotif), 50);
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
    const first = !cloud.since;
    let max = cloud.since;
    rows.forEach((r) => { if (!max || r.updated_at > max) max = r.updated_at; });
    cloud.since = max;
    const changed = applyRows(rows, first);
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
  applyRows(rows, true);
  localStorage.setItem(KEY, JSON.stringify(db));
  persistCloud();
  me = null; localStorage.removeItem(SKEY);
  S.login = { step: 'home', role: '', pin: '', msg: '' };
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
    <ol style="font-size:13px;line-height:1.9;padding-left:18px;margin-bottom:14px;color:var(--text2)">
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
  if (!me && S.login.step === 'code' && !$('#modalBg')) {
    if (/^\d$/.test(e.key)) pinInput(e.key);
    else if (e.key === 'Backspace') pinInput('del');
    else if (e.key === 'Enter') pinInput('ok');
    else if (e.key === 'Escape') A.loginBack();
  }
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
    const ph = expirePhotos();
    if (closeStaleShifts() || ph) { save(); if (me && !$('#modalBg')) render(); }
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
      if (mins && now - lastActivity > mins * 60000) { logout(); S.login = { step: 'code', role: 'chefe', pin: '', msg: 'Tela bloqueada por inatividade' }; render(); }
    }
  } else if (S.login.step === 'code') {
    const lock = S.attempts[S.login.role];
    if (lock && lock.until) { const m = $('#pinMsg'); if (lock.until > now) { if (m) m.textContent = `Muitas tentativas. Aguarde ${Math.ceil((lock.until - now) / 1000)}s`; } else { lock.until = 0; if (m) m.textContent = ''; } }
  }
}, 1000);
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  db = load();
  if (me) { me = userById(me.id); if (!me || !me.active) { logout(); return; } }
  if (!$('#modalBg')) render();
});

if (closeStaleShifts() | expirePhotos()) save();
restoreSession();
render();
// abertura: a barra enche e o sistema entra
(function hideSplash() {
  const sp = document.getElementById('splash'); if (!sp) return;
  const quick = window.__noSplash || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = quick ? 0 : Math.max(0, 2150 - performance.now());
  setTimeout(() => { sp.classList.add('out'); setTimeout(() => sp.remove(), quick ? 0 : 600); }, wait);
})();
if (cloud) cloudPull().then(() => {
  if (closeStaleShifts()) save();
  if (me && me.role === 'chefe' && !db.services.length && ensureDefaultServices()) { save(); render(); }
  cloudDiff();
});
handleJoinHash();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
let lastW = window.innerWidth;
window.addEventListener('resize', () => { const m = isMobile(); if (m !== (lastW <= 900)) { lastW = window.innerWidth; if (!$('#modalBg')) render(); } else lastW = window.innerWidth; });
