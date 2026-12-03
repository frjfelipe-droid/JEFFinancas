/* JEF Finanças — app (v3) */
(function () {
  'use strict';
  const P = window.JEFParser;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const KEY = 'jeffinancas:v1';

  /* ---------- ícones ---------- */
  const ICONS = {
    mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5Z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    send: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.3M12 17h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    paste: '<path d="M9 4h6v3H9zM8 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2"/>',
    hand: '<path d="M7 11V7a2 2 0 0 1 4 0v3M11 10V5a2 2 0 0 1 4 0v5M15 10V7a2 2 0 0 1 4 0v6a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.5 14a2 2 0 0 1 3.2-2.4L7 12"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    bank: '<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3l9-5Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;
  function paintIcons(root = document) { $$('i[data-ic]', root).forEach((el) => { if (!el.firstChild) el.innerHTML = ic(el.dataset.ic); }); }

  /* ---------- utilidades ---------- */
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => ymd(new Date());
  const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const fmt = (v) => BRL.format(v || 0);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const WEEK = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const monthName = (ym) => MONTHS[Number(ym.slice(5, 7)) - 1];
  const monthLabel = (ym) => `${monthName(ym)} ${ym.slice(0, 4)}`;
  const shiftMonth = (ym, n) => { const [y, m] = ym.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
  const brDate = (s) => s.split('-').reverse().join('/');
  function dayLabel(s) {
    if (s === today()) return 'Hoje';
    if (s === ymd(new Date(Date.now() - 864e5))) return 'Ontem';
    const d = parseDate(s); return `${WEEK[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
  }
  function bigMoney(v) { const s = fmt(v); const i = s.lastIndexOf(','); return i > 0 ? `${esc(s.slice(0, i))}<small>${esc(s.slice(i))}</small>` : esc(s); }
  const money = (s) => { const v = P.parseNum(String(s || '').replace(/\s|R\$/gi, '')); return v > 0 ? v : 0; };
  const PALETTE = ['#0B0B0B', '#C8102E', '#5A5A5A', '#9A9A9A', '#C9C9C7', '#E2A3AE', '#2B2B2B', '#7A1020'];
  const catIcon = (c, type) => P.CATEGORY_ICONS[c] || (S.cats.some((x) => x.name === c) ? '🏷️' : type === 'in' ? '💰' : '📦');
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const iosVer = (() => { const m = navigator.userAgent.match(/OS (\d+)_(\d+)/); return m ? parseFloat(m[1] + '.' + m[2]) : 0; })();
  const standalone = !!(window.navigator.standalone || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches));

  /* ---------- armazenamento no aparelho (localStorage + IndexedDB, sem conta) ---------- */
  function defaults() { return { name: '', onboarded: false, tutorialDone: false, gateSkipped: false, tx: [], cats: [], learn: {}, hide: false, permsAsked: false, seen: [], reminders: [] }; }
  function normalize(s) {
    if (!s || !Array.isArray(s.tx)) return null;
    s.tx = s.tx.filter((t) => t && t.amount > 0 && !(t.type === 'transfer' && t.to)).map((t) => ({
      id: t.id || uid(), created: t.created || Date.now(), type: t.type === 'in' ? 'in' : 'out', amount: Number(t.amount),
      desc: t.desc || '', category: t.type === 'transfer' ? 'Transferência' : (t.category || 'Outros'), date: t.date || today(),
      where: t.where || '', said: t.said || t.voice || '',
    }));
    delete s.accounts; delete s.income;
    s.cats = Array.isArray(s.cats) ? s.cats : [];
    s.learn = s.learn && typeof s.learn === 'object' ? s.learn : {};
    s.seen = Array.isArray(s.seen) ? s.seen.slice(-300) : [];
    s.reminders = Array.isArray(s.reminders) ? s.reminders : [];
    // v6: a permissão do microfone passa a ser confirmada pela própria pessoa
    if ((s.permV || 0) < 3) { s.micOk = false; s.micDenied = false; s.permsAsked = false; s.srBroken = false; s.srFails = 0; s.permV = 3; }
    return Object.assign(defaults(), s);
  }
  function loadLocal() { try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; } }
  const idb = {
    db: null,
    open() {
      if (this.db) return Promise.resolve(this.db);
      return new Promise((res, rej) => {
        if (!window.indexedDB) return rej(new Error('sem idb'));
        const r = indexedDB.open('jeffinancas', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => { this.db = r.result; res(this.db); };
        r.onerror = () => rej(r.error);
      });
    },
    async get() { const db = await this.open(); return new Promise((res) => { const q = db.transaction('kv').objectStore('kv').get('state'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); },
    async set(v) { const db = await this.open(); return new Promise((res) => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, 'state'); t.oncomplete = res; t.onerror = res; }); },
  };
  let S = loadLocal() || defaults();
  function save() {
    S.savedAt = Date.now();
    const json = JSON.stringify(S);
    try { localStorage.setItem(KEY, json); } catch (e) { /* ignora */ }
    idb.set(json).catch(() => {});
  }
  // cópia de segurança: se o iOS limpar o localStorage, recupera do IndexedDB
  idb.get().then((json) => {
    if (!json) { if (S.onboarded || S.tx.length) save(); return; }
    const other = normalize(JSON.parse(json));
    if (other && (other.savedAt || 0) > (S.savedAt || 0)) { S = other; try { localStorage.setItem(KEY, json); } catch (e) { /* ignora */ } render(); }
  }).catch(() => {});
  let persisted = false;
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().then((ok) => { persisted = ok; renderStorageInfo(); }).catch(() => {});

  let month = today().slice(0, 7);
  let filter = 'all', query = '', period = 'month', chartType = 'out';
  const openCats = new Set();

  /* ---------- cálculos ---------- */
  function stats(ym) {
    const list = S.tx.filter((t) => t.date.startsWith(ym));
    let inc = 0, out = 0;
    list.forEach((t) => { if (t.type === 'in') inc += t.amount; else out += t.amount; });
    return { list, inc, out, left: inc - out };
  }
  const sortTx = (a, b) => b.date.localeCompare(a.date) || (b.created || 0) - (a.created || 0);
  function catOptions(type) {
    const base = type === 'in' ? P.IN_LIST.slice() : P.OUT_LIST.concat('Transferência');
    const custom = S.cats.filter((c) => c.type === type).map((c) => c.name);
    const generic = type === 'in' ? 'Outras entradas' : 'Outros';
    return custom.concat(base.filter((c) => c !== generic && !custom.includes(c))).concat(generic);
  }
  function byCategory(list) {
    const m = {};
    list.forEach((t) => { m[t.category] = m[t.category] || { total: 0, items: [] }; m[t.category].total += t.amount; m[t.category].items.push(t); });
    return Object.entries(m).sort((a, b) => b[1].total - a[1].total);
  }

  /* ---------- render ---------- */
  function txRow(t) {
    const inc = t.type === 'in';
    const where = t.where ? ` · <span class="where">${esc(t.where)}</span>` : '';
    return `<button class="tx" data-id="${t.id}"><span class="tx-ic">${catIcon(t.category, t.type)}</span>
      <span class="tx-main"><b>${esc(t.desc)}</b><small>${esc(t.category)}${where} · ${dayLabel(t.date)}</small></span>
      <span class="tx-amt ${inc ? 'pos' : 'neg'} money">${inc ? '+' : '−'}${esc(fmt(t.amount))}</span></button>`;
  }
  function renderHeader() {
    const h = new Date().getHours();
    $('#greet').textContent = h < 12 ? 'Bom dia,' : h < 18 ? 'Boa tarde,' : 'Boa noite,';
    $('#hname').textContent = S.name || 'Você';
    $('#avatar').textContent = (S.name || 'J').trim().charAt(0).toUpperCase();
    document.body.classList.toggle('hide', !!S.hide);
    $('#btnEye').innerHTML = ic(S.hide ? 'eyeoff' : 'eye');
    $('#safariBanner').classList.toggle('on', isIOS && !standalone);
    $('#bannerText').textContent = S.tx.length ? 'Agora o JEF é um app de tela cheia. Leve seus dados para ele.' : 'Instale o app na Tela de Início para usar em tela cheia.';
  }
  function renderMonth() {
    $$('[data-month]').forEach((el) => {
      el.innerHTML = `<button data-mprev aria-label="Mês anterior"><i data-ic="left"></i></button><span>${monthLabel(month)}</span><button data-mnext aria-label="Próximo mês"><i data-ic="right"></i></button>`;
    });
  }
  function donut(cats, total, size = 168, label = 'Total gasto') {
    if (!cats.length) return '';
    const R = size / 2 - 18, C = 2 * Math.PI * R, gap = cats.length > 1 ? 5 : 0, c = size / 2; let off = 0;
    const arcs = cats.map(([, v], i) => {
      const len = Math.max((v.total / total) * C - gap, 1);
      const a = `<circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${len} ${C}" stroke-dashoffset="${-off}"/>`;
      off += (v.total / total) * C; return a;
    }).join('');
    return `<div class="donut-wrap" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}"><circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="#F0F0EE" stroke-width="12"/>${arcs}</svg>
      <div class="donut-center"><div><small>${label}</small><b class="money">${esc(fmt(total))}</b></div></div></div>`;
  }
  function renderHome() {
    const st = stats(month);
    const nIn = st.list.filter((t) => t.type === 'in').length;
    $('#totalCard').innerHTML = `
      <span class="label">Entradas de ${monthName(month)}</span>
      <div class="big money">${bigMoney(st.inc)}</div>
      <span class="label">${nIn ? nIn + ' entrada' + (nIn > 1 ? 's' : '') + ' registrada' + (nIn > 1 ? 's' : '') : 'Diga “entrou 3 mil de salário no banco”'}</span>`;
    const pct = st.inc > 0 ? Math.round((st.out / st.inc) * 100) : (st.out > 0 ? 100 : 0);
    $('#summaryCard').innerHTML = `
      <span class="label">Resumo do mês</span>
      <div class="sum-row">
        <div><span class="label">Sobra</span><div class="v money ${st.left < 0 ? 'neg' : ''}">${st.left < 0 ? '−' : ''}${esc(fmt(Math.abs(st.left)))}</div></div>
        <div class="right"><span class="label">Saídas</span><div class="v money">${esc(fmt(st.out))}</div></div>
      </div>
      <div class="bar"><i class="${pct > 100 ? 'over' : ''}" style="width:${Math.min(pct, 100)}%"></i></div>
      <div class="bar-cap"><span>${pct}% das entradas gasto</span><span>${st.list.length} registro${st.list.length === 1 ? '' : 's'}</span></div>`;

    let cats = byCategory(st.list.filter((t) => t.type === 'out'));
    if (cats.length > 5) { const rest = cats.slice(4).reduce((s, c) => s + c[1].total, 0); cats = cats.slice(0, 4).concat([['Outros', { total: rest }]]); }
    const body = !cats.length ? `<div class="empty">Nenhum gasto em ${monthName(month)}.</div>` :
      donut(cats, st.out) + `<div class="legend">${cats.map(([c, v], i) => `<div><i style="background:${PALETTE[i % PALETTE.length]}"></i><span>${esc(c)}</span><b class="money">${esc(fmt(v.total))}</b><em>${Math.round((v.total / st.out) * 100)}%</em></div>`).join('')}</div>`;
    $('#spendCard').innerHTML = `<div class="card-head"><span class="t">Gastos</span><span class="link">Ver gráficos <i data-ic="right"></i></span></div>${body}`;

    const recent = [...st.list].sort(sortTx).slice(0, 6);
    $('#recentCard').innerHTML = `<div class="card-head"><span class="t">Transações</span>${st.list.length > 6 ? '<button class="link" data-go="extrato">Ver tudo</button>' : ''}</div>
      ${recent.length ? recent.map(txRow).join('') : '<div class="empty">Toque no microfone e diga<br>“saiu 50 no mercado”.</div>'}`;
  }
  function renderExtrato() {
    const st = stats(month);
    $('#extSum').innerHTML = `
      <div><span>Entradas</span><b class="money">${esc(fmt(st.inc))}</b></div>
      <div><span>Saídas</span><b class="neg money">${esc(fmt(st.out))}</b></div>
      <div><span>Sobra</span><b class="money ${st.left < 0 ? 'neg' : ''}">${esc(fmt(st.left))}</b></div>`;
    const q = P.strip(query.trim());
    let list = st.list.filter((t) => filter === 'all' || t.type === filter);
    if (q) list = list.filter((t) => P.strip(`${t.desc} ${t.category} ${t.where} ${t.amount}`).includes(q));
    list.sort(sortTx);
    if (!list.length) { $('#extList').innerHTML = `<div class="card empty">${q || filter !== 'all' ? 'Nada encontrado.' : 'Nenhum registro em ' + monthName(month) + '.'}</div>`; return; }
    const groups = {};
    list.forEach((t) => { (groups[t.date] = groups[t.date] || []).push(t); });
    $('#extList').innerHTML = Object.keys(groups).sort().reverse().map((d) => {
      const items = groups[d];
      const net = items.reduce((s, t) => s + (t.type === 'in' ? t.amount : -t.amount), 0);
      return `<div class="card day"><div class="day-h"><span>${dayLabel(d)}</span><span class="money">${net >= 0 ? '+' : '−'}${esc(fmt(Math.abs(net)))}</span></div>${items.map(txRow).join('')}</div>`;
    }).join('');
  }
  function renderCharts() {
    const st = stats(month);
    const list = st.list.filter((t) => t.type === chartType);
    const total = chartType === 'in' ? st.inc : st.out;
    const cats = byCategory(list);
    $('#chartDonut').innerHTML = cats.length
      ? donut(cats, total, 200, chartType === 'in' ? 'Total recebido' : 'Total gasto') + `<p class="hint center">${cats.length} categoria${cats.length > 1 ? 's' : ''} · ${list.length} registro${list.length > 1 ? 's' : ''}</p>`
      : `<div class="empty">Nenhuma ${chartType === 'in' ? 'entrada' : 'saída'} em ${monthName(month)}.</div>`;

    const months = [-5, -4, -3, -2, -1, 0].map((n) => shiftMonth(month, n));
    const data = months.map((m) => { const s = stats(m); return { m, inc: s.inc, out: s.out }; });
    const max = Math.max(1, ...data.map((d) => Math.max(d.inc, d.out)));
    $('#chartBars').innerHTML = `<div class="card-head"><span class="t">Últimos 6 meses</span></div>
      <div class="bars">${data.map((d) => `<div class="col ${d.m === month ? 'cur' : ''}"><div class="pair"><i style="height:${(d.inc / max) * 100}%"></i><i class="o" style="height:${(d.out / max) * 100}%"></i></div><span>${monthName(d.m).slice(0, 3)}</span></div>`).join('')}</div>
      <div class="bar-legend"><span><i></i>Entradas</span><span><i class="o"></i>Saídas</span></div>`;

    $('#chartCats').innerHTML = cats.map(([c, v], i) => {
      const pct = Math.round((v.total / total) * 100);
      const open = openCats.has(chartType + c);
      return `<div class="card cat-card ${open ? 'open' : ''}">
        <button class="cat-head" data-togglecat="${esc(c)}"><span class="tx-ic">${catIcon(c, chartType)}</span>
          <span class="cat-info"><b><span>${esc(c)}</span><span class="money">${esc(fmt(v.total))}</span></b>
            <small><span>${v.items.length} registro${v.items.length > 1 ? 's' : ''}</span><span>${pct}%</span></small>
            <span class="cat-bar" style="display:block"><i style="width:${pct}%;background:${PALETTE[i % PALETTE.length]}"></i></span></span>
          <i data-ic="right" class="chev"></i></button>
        <div class="cat-items">${v.items.sort(sortTx).map(txRow).join('')}</div></div>`;
    }).join('');
  }
  function renderSettings() {
    $('#setName').value = S.name || '';
    $('#myCats').innerHTML = S.cats.length
      ? S.cats.map((c, i) => `<button data-delcat="${i}">${c.type === 'in' ? '+' : '−'} ${esc(c.name)} <i data-ic="x"></i></button>`).join('')
      : '<span class="none">Nenhuma ainda.</span>';
    renderStorageInfo();
    paintPerms();
  }
  function renderStorageInfo() {
    const el = $('#storageInfo'); if (!el) return;
    const where = standalone ? 'neste iPhone' : 'neste navegador';
    el.innerHTML = `${S.tx.length} registro${S.tx.length === 1 ? '' : 's'} salvo${S.tx.length === 1 ? '' : 's'} ${where}, sem conta.` + (persisted ? ' Armazenamento protegido ✓' : '');
  }
  /* ---------- lembretes ---------- */
  const daysBetween = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 864e5);
  const addDaysStr = (s, n) => { const d = parseDate(s); d.setDate(d.getDate() + n); return ymd(d); };
  const alertDate = (r) => addDaysStr(r.due, -(r.alertDays || 0));
  function remInfo(r) {
    const n = daysBetween(today(), r.due);
    const late = n < 0, soon = !late && today() >= alertDate(r);
    const tag = late ? `atrasado ${-n} dia${n === -1 ? '' : 's'}` : n === 0 ? 'vence hoje' : n === 1 ? 'vence amanhã' : `em ${n} dias`;
    return { n, late, soon, tag };
  }
  const shortDate = (s) => { const d = parseDate(s); return `${WEEK[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`; };
  const alertLabel = (r) => (r.alertDays ? `aviso dia ${parseDate(alertDate(r)).getDate()}` : 'aviso no dia');
  function renderReminders() {
    const list = S.reminders.filter((r) => !r.done).sort((a, b) => a.due.localeCompare(b.due));
    const rows = list.slice(0, 6).map((r) => {
      const i = remInfo(r), d = parseDate(r.due);
      return `<div class="rem ${i.late ? 'late' : i.soon ? 'soon' : ''}">
        <div class="rem-date"><b>${d.getDate()}</b><span>${MONTHS[d.getMonth()].slice(0, 3)}</span></div>
        <button class="rem-main" data-rem="${r.id}"><b>${esc(r.title)}</b><small>${r.repeat === 'monthly' ? 'Todo mês · ' : ''}${alertLabel(r)}</small><span class="rem-tag">${i.tag}</span></button>
        ${r.amount ? `<span class="rem-amt money">${esc(fmt(r.amount))}</span>` : ''}
        <button class="rem-pay" data-pay="${r.id}" aria-label="${r.kind === 'in' ? 'Recebi' : 'Paguei'}"><i data-ic="check"></i></button></div>`;
    }).join('');
    $('#remCard').innerHTML = `<div class="card-head"><span class="t">Lembretes</span><button class="link add" data-newrem><i data-ic="plus"></i>Novo</button></div>
      ${rows || '<div class="empty">Diga “dia 7 tenho que pagar o João,<br>me avisa dia 5”.</div>'}`;
  }
  let editingRem = null, remKind = 'out';
  function setRemKind(k) { remKind = k; $$('#remKind button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); }
  function remInfoText() {
    const due = $('#rDue').value; if (!due) { $('#rInfo').textContent = ''; return; }
    const a = addDaysStr(due, -Number($('#rAlert').value));
    $('#rInfo').textContent = `Aviso em ${shortDate(a)} e no dia ${parseDate(due).getDate()}. Para o aviso chegar com o app fechado, coloque no Calendário.`;
  }
  function openRem(r, preset = {}) {
    editingRem = r ? r.id : null;
    const d = r || Object.assign({ title: '', amount: 0, due: addDaysStr(today(), 7), alertDays: 2, repeat: 'none', kind: 'out' }, preset);
    $('#remTitle').textContent = r ? 'Editar lembrete' : 'Novo lembrete';
    $('#rTitle').value = d.title; $('#rAmount').value = d.amount ? d.amount.toFixed(2).replace('.', ',') : '';
    $('#rDue').value = d.due; $('#rAlert').value = String([0, 1, 2, 3, 5, 7].includes(d.alertDays) ? d.alertDays : 2);
    $('#rRepeat').value = d.repeat || 'none'; setRemKind(d.kind || 'out');
    $('#rDelete').style.display = r ? '' : 'none';
    remInfoText(); openSheet($('#remSheet'));
  }
  function readRemForm() {
    const title = $('#rTitle').value.trim();
    if (!title) { toast('Escreva o que é o lembrete'); return null; }
    if (!$('#rDue').value) { toast('Escolha a data'); return null; }
    return { title, amount: money($('#rAmount').value), due: $('#rDue').value, alertDays: Number($('#rAlert').value), repeat: $('#rRepeat').value, kind: remKind };
  }
  function addReminder(d) {
    const r = Object.assign({ id: uid(), created: Date.now(), done: false, notifiedOn: '' }, d);
    S.reminders.push(r); save(); return r;
  }
  $('#remKind').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setRemKind(b.dataset.k); });
  $('#rDue').addEventListener('change', remInfoText); $('#rAlert').addEventListener('change', remInfoText);
  $('#rSave').addEventListener('click', () => {
    const d = readRemForm(); if (!d) return;
    if (editingRem) { const r = S.reminders.find((x) => x.id === editingRem); Object.assign(r, d, { notifiedOn: '' }); save(); toast('Lembrete atualizado'); }
    else { addReminder(d); toast('Lembrete criado'); }
    closeSheet(); render(); checkReminders();
  });
  $('#rDelete').addEventListener('click', () => {
    const r = S.reminders.find((x) => x.id === editingRem); if (!r) return;
    S.reminders = S.reminders.filter((x) => x !== r); save(); closeSheet(); render();
    toast('Lembrete excluído', () => { S.reminders.push(r); save(); render(); });
  });
  $('#rCalendar').addEventListener('click', () => {
    const d = readRemForm(); if (!d) return;
    let r = editingRem ? S.reminders.find((x) => x.id === editingRem) : null;
    if (r) Object.assign(r, d); else { r = addReminder(d); editingRem = r.id; }
    save(); render(); addToCalendar(r);
  });
  function payReminder(r) {
    const type = r.kind === 'in' ? 'in' : 'out';
    const desc = r.title.replace(/^(pagar|receber|cobrar)\s+(o |a |do |da |de )?/i, '').trim() || r.title;
    const prevDue = r.due, prevDone = r.done;
    const advance = () => { if (r.repeat === 'monthly') { const d = parseDate(r.due); r.due = ymd(new Date(d.getFullYear(), d.getMonth() + 1, d.getDate())); r.notifiedOn = ''; } else r.done = true; };
    if (r.amount) {
      const p = P.parse(desc, { customCategories: S.cats });
      const t = addTx({ type, amount: r.amount, desc: desc.charAt(0).toUpperCase() + desc.slice(1), category: p.category, date: today(), said: '' });
      advance(); save(); render();
      toast(`${type === 'in' ? 'Recebido' : 'Pago'}: registrado ${fmt(r.amount)}`, () => { removeTx(t.id); r.due = prevDue; r.done = prevDone; save(); render(); });
    } else {
      advance(); save(); render();
      openEdit(null, { type, desc: desc.charAt(0).toUpperCase() + desc.slice(1) });
      toast('Lembrete concluído. Coloque o valor pago');
    }
  }
  function icsEsc(x) { return String(x).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n'); }
  function addToCalendar(r) {
    const dt = r.due.replace(/-/g, ''), end = addDaysStr(r.due, 1).replace(/-/g, '');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const summary = `${r.kind === 'in' ? '💰' : '💸'} ${r.title}${r.amount ? ' — ' + fmt(r.amount) : ''}`;
    const alarm = (hours, label) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(label)}`, `TRIGGER:${hours >= 0 ? 'PT' + hours + 'H' : '-PT' + (-hours) + 'H'}`, 'END:VALARM'];
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//JEF Financas//PT-BR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      `UID:${r.id}@jeffinancas`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${dt}`, `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${icsEsc(summary)}`, `DESCRIPTION:${icsEsc('Lembrete do JEF Finanças' + (r.amount ? '. Valor: ' + fmt(r.amount) : ''))}`];
    if (r.repeat === 'monthly') lines.push('RRULE:FREQ=MONTHLY');
    if (r.alertDays > 0) lines.push(...alarm(-(r.alertDays * 24 - 9), `${r.title}: vence em ${r.alertDays} dia${r.alertDays > 1 ? 's' : ''}`));
    lines.push(...alarm(9, `Hoje: ${r.title}`));
    lines.push('END:VEVENT', 'END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    if (isIOS) window.location.href = url; // o iPhone abre "Adicionar ao Calendário"
    else { const a = document.createElement('a'); a.href = url; a.download = 'lembrete-' + r.due + '.ics'; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    toast('Toque em “Adicionar” no Calendário');
  }
  function checkReminders() {
    const t = today(); let changed = false;
    S.reminders.filter((r) => !r.done && t >= alertDate(r) && r.notifiedOn !== t).forEach((r) => {
      const i = remInfo(r);
      notify(`Lembrete: ${r.title}`, `${i.late ? 'Atrasado' : i.n === 0 ? 'Vence hoje' : 'Vence ' + shortDate(r.due)}${r.amount ? ' · ' + fmt(r.amount) : ''}`);
      r.notifiedOn = t; changed = true;
    });
    if (changed) save();
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { checkReminders(); render(); } });

  function render() {
    showScreens();
    renderHeader(); renderMonth(); renderHome(); renderReminders(); renderBackup(); renderExtrato(); renderCharts(); renderSettings();
    paintIcons();
  }

  /* ---------- telas iniciais ---------- */
  let forceTutorial = false, forceGate = false;
  function showScreens() {
    let screen = null;
    if (forceGate || (!S.onboarded && isIOS && !standalone && !S.gateSkipped)) screen = 'installGate';
    else if (!S.onboarded) screen = 'onboard';
    else if (!S.permsAsked) screen = 'permScreen';
    else if (!S.tutorialDone || forceTutorial) screen = 'tutorial';
    ['installGate', 'onboard', 'permScreen', 'tutorial'].forEach((id) => $('#' + id).classList.toggle('on', id === screen));
    document.body.classList.toggle('has-screen', !!screen);
    if (screen === 'tutorial') setupTutorial();
    if (screen === 'permScreen') refreshPerms();
  }

  /* ---------- permissões: microfone e notificações ---------- */
  const permState = { mic: 'unknown', notif: 'unknown' };
  // Microfone no iPhone: a permissão é pedida pelo próprio reconhecimento de voz do Safari,
  // o mesmo que o app usa para registrar. Funciona com o microfone do iPhone, AirPods ou fone com fio.
  function micProblem() {
    if (!isIOS) return 'notios';
    if (iosVer && iosVer < 14.5) return 'oldios';
    if (!SR) return 'unsupported';
    return null;
  }
  const MIC_MSG = {
    granted: 'Permitido ✓ Funciona com o microfone do iPhone, AirPods ou fone.',
    prompt: 'Obrigatório para registrar falando.',
    asking: 'Toque em “Permitir” na mensagem do iPhone…',
    denied: 'Por favor, permita o microfone. No Safari, toque em “aA” na barra de endereço › Ajustes do Site › Microfone › Permitir. Depois toque em Tentar de novo.',
    dictation: 'Ative o Ditado do iPhone: Ajustes › Geral › Teclado › Ativar Ditado. Depois toque em Tentar de novo.',
    notios: 'Este app foi feito para iPhone. Abra este link no Safari do iPhone.',
    oldios: 'Atualize o iPhone para o iOS 14.5 ou mais novo para usar a voz.',
    standalone: 'Abra o JEF pelo Safari para usar a voz (veja o aviso no topo do app).',
    unsupported: 'Abra este link no Safari do iPhone para usar a voz.',
    timeout: 'O iPhone não respondeu. Toque em Tentar de novo.',
    keyboard: 'Pronto ✓ Neste iPhone você fala pelo 🎤 do teclado, e o app adiciona sozinho.',
  };
  async function refreshPerms() {
    const prob = micProblem();
    permState.mic = S.micOk && !prob ? (S.srBroken ? 'keyboard' : 'granted') : prob || (S.micDenied ? 'denied' : 'prompt');
    permState.notif = 'Notification' in window ? Notification.permission : 'unsupported';
    paintPerms();
  }
  function paintPerms() {
    const mic = permState.mic, nt = permState.notif;
    const good = mic === 'granted' || mic === 'keyboard', bad = !['granted', 'keyboard', 'prompt', 'asking'].includes(mic);
    const ntTxt = nt === 'granted' ? 'Permitido ✓' : nt === 'denied' ? 'Bloqueado. Libere em Ajustes do iPhone › Notificações'
      : nt === 'unsupported' ? 'Opcional. No iPhone, os avisos vêm pelo Calendário (lembretes).' : 'Opcional. Avisos de lembretes e registros.';
    $('#micStatus').textContent = MIC_MSG[mic] || MIC_MSG.prompt; $('#micStatus').className = good ? 'ok' : bad ? 'bad' : '';
    $('#notifStatus').textContent = ntTxt; $('#notifStatus').className = nt === 'granted' ? 'ok' : nt === 'denied' ? 'bad' : '';
    const card = $('#askMic').closest('.perm-card');
    card.classList.toggle('ok', good); card.classList.toggle('bad', bad); card.classList.toggle('asking', mic === 'asking');
    $('#micStatus2').textContent = good ? 'Permitido' : mic === 'asking' ? '…' : bad ? 'Precisa permitir' : 'Não permitido';
    $('#micStatus2').classList.toggle('ok', good); $('#micStatus2').classList.toggle('bad', bad);
    $('#notifStatus2').textContent = nt === 'granted' ? 'Permitido' : nt === 'denied' ? 'Bloqueado' : nt === 'unsupported' ? 'Indisponível' : 'Não permitido';
    $('#notifStatus2').classList.toggle('ok', nt === 'granted');
    const fixable = ['denied', 'dictation', 'timeout'].includes(mic);
    ['#askMic', '#askMic2'].forEach((sel) => { const b = $(sel); b.textContent = good ? 'Pronto' : mic === 'asking' ? '…' : fixable ? 'Tentar de novo' : 'Permitir'; b.classList.toggle('done', good); b.disabled = good || mic === 'asking' || ['notios', 'oldios', 'standalone', 'unsupported'].includes(mic); });
    ['#askNotif', '#askNotif2'].forEach((sel) => { const b = $(sel); b.textContent = nt === 'granted' ? 'Pronto' : 'Permitir'; b.classList.toggle('done', nt === 'granted'); b.disabled = nt === 'unsupported' || nt === 'granted'; });
    // o microfone é obrigatório para continuar
    const cont = $('#permContinue'); cont.disabled = !good; cont.textContent = good ? 'Continuar' : 'Permita o microfone para continuar';
  }
  // testa o reconhecimento de voz do iPhone (é ele que mostra a mensagem "Permitir")
  function testVoice(wait) {
    return new Promise((res) => {
      if (!SR) return res('unsupported');
      let done = false, r;
      const finish = (v) => { if (done) return; done = true; clearTimeout(t); try { r.abort(); } catch (e) { /* ignora */ } res(v); };
      const t = setTimeout(() => finish('timeout'), wait || 15000);
      try {
        r = new SR(); r.lang = 'pt-BR'; r.continuous = false; r.interimResults = false;
        r.onstart = () => finish('ok'); r.onaudiostart = () => finish('ok');
        r.onerror = (e) => finish(e.error === 'not-allowed' ? 'denied' : e.error === 'service-not-allowed' ? 'dictation' : e.error === 'aborted' ? 'ok' : 'timeout');
        r.start();
      } catch (e) { finish('timeout'); }
    });
  }
  async function askMic() {
    const prob = micProblem();
    if (prob) { permState.mic = prob; paintPerms(); toast(MIC_MSG[prob]); return; }
    permState.mic = 'asking'; paintPerms();
    let r = await testVoice();
    // app em tela cheia: se o iPhone bloquear a voz do app, o ditado do teclado assume
    if (standalone && (r === 'dictation' || r === 'timeout')) { r = 'keyboard'; S.srBroken = true; }
    S.micOk = r === 'ok' || r === 'keyboard'; S.micDenied = r === 'denied'; save();
    permState.mic = r === 'ok' ? 'granted' : r;
    paintPerms();
    const card = $('#askMic').closest('.perm-card');
    if (r === 'ok' || r === 'keyboard') { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); toast('Microfone permitido ✓'); }
    else { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); toast(r === 'denied' ? 'Por favor, permita o microfone' : 'Não deu certo. Veja a mensagem e tente de novo'); }
  }
  async function askNotif() {
    if (!('Notification' in window)) { toast(isIOS && !standalone ? 'Instale o app na Tela de Início para ativar notificações' : 'Notificações indisponíveis aqui'); return; }
    try { permState.notif = await Notification.requestPermission(); } catch (e) { /* ignora */ }
    if (permState.notif === 'granted') notify('Notificações ativadas', 'Você vai ver aqui seus lembretes e registros do banco.');
    paintPerms();
  }
  async function notify(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      const reg = navigator.serviceWorker && await Promise.race([navigator.serviceWorker.ready, new Promise((r) => setTimeout(() => r(null), 1500))]);
      if (reg && reg.showNotification) await reg.showNotification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'jef-' + Date.now() });
      else new Notification(title, { body, icon: 'icons/icon-192.png' });
    } catch (e) { /* ignora */ }
  }
  $('#askMic').addEventListener('click', askMic); $('#askMic2').addEventListener('click', askMic);
  $('#askNotif').addEventListener('click', askNotif); $('#askNotif2').addEventListener('click', askNotif);
  const endPerms = () => { S.permsAsked = true; save(); render(); };
  $('#permContinue').addEventListener('click', endPerms);
  $('#permSkip').addEventListener('click', endPerms);
  $('#gateContinue').addEventListener('click', () => { S.gateSkipped = true; forceGate = false; save(); render(); });
  // no Safari: instala o app de tela cheia (se já tem dados, salva o extrato para restaurar no app)
  $('#bannerHow').addEventListener('click', async () => {
    if (S.tx.length || S.reminders.length) {
      alert('1. Agora vamos salvar seu Extrato do JEF: escolha “Salvar em Arquivos”.\n2. Depois, no Safari: Compartilhar › Adicionar à Tela de Início.\n3. Abra o JEF pelo ícone novo e toque em “Já usei antes? Restaurar meu extrato”.');
      await saveExtrato();
    } else { forceGate = true; render(); }
  });
  $('#gateContinue').onclick = null;
  $('#obStart').addEventListener('click', () => {
    const name = $('#obName').value.trim();
    if (!name) { toast('Digite seu nome'); $('#obName').focus(); return; }
    S.name = name; S.onboarded = true; save(); render();
  });
  $('#obName').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#obStart').click(); });

  let tutReady = false;
  function setupTutorial() {
    const track = $('#tutTrack'); const n = track.children.length;
    if (!tutReady) {
      $('#tutDots').innerHTML = Array.from({ length: n }, () => '<i></i>').join('');
      track.addEventListener('scroll', () => updateTut(), { passive: true });
      tutReady = true;
    }
    track.scrollLeft = 0; updateTut();
  }
  const tutIndex = () => { const t = $('#tutTrack'); return Math.round(t.scrollLeft / Math.max(t.clientWidth, 1)); };
  function updateTut() {
    const i = tutIndex(), n = $('#tutTrack').children.length;
    $('#tutCount').textContent = `${i + 1}/${n}`;
    $$('#tutDots i').forEach((d, k) => d.classList.toggle('on', k === i));
    $('#tutNext').textContent = i === n - 1 ? 'Começar a usar' : 'Próximo';
  }
  function endTutorial() { S.tutorialDone = true; forceTutorial = false; save(); render(); }
  $('#tutNext').addEventListener('click', () => {
    const t = $('#tutTrack'), i = tutIndex(), n = t.children.length;
    if (i >= n - 1) endTutorial(); else t.scrollTo({ left: (i + 1) * t.clientWidth, behavior: 'smooth' });
  });
  $('#tutSkip').addEventListener('click', endTutorial);
  const openTutorial = () => { forceTutorial = true; render(); };
  $('#btnHelp').addEventListener('click', openTutorial);
  $('#btnTutorial').addEventListener('click', openTutorial);

  /* ---------- navegação / sheets / toast ---------- */
  function go(view) {
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === 'v-' + view));
    $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.view === view));
    window.scrollTo({ top: 0 });
  }
  let openSheetEl = null;
  function openSheet(el) {
    if (openSheetEl && openSheetEl !== el) openSheetEl.classList.remove('on');
    openSheetEl = el; el.classList.add('on'); $('#overlay').classList.add('on');
  }
  function closeSheet() {
    if (!openSheetEl) return;
    if (openSheetEl.id === 'voiceSheet') stopListening();
    openSheetEl.classList.remove('on'); $('#overlay').classList.remove('on'); openSheetEl = null;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  let toastTimer;
  function toast(msg, undo) {
    $('#toastMsg').textContent = msg;
    const btn = $('#toastUndo');
    btn.hidden = !undo; btn.onclick = () => { if (undo) undo(); $('#toast').classList.remove('on'); };
    $('#toast').classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 3500);
  }

  /* ---------- registros ---------- */
  function addTx(d) {
    const type = d.type === 'in' ? 'in' : 'out';
    let category = d.category;
    if (!catOptions(type).includes(category)) category = type === 'in' ? 'Outras entradas' : 'Outros';
    const t = { id: uid(), created: Date.now(), type, amount: Math.round(d.amount * 100) / 100, desc: d.desc || (type === 'in' ? 'Entrada' : 'Saída'), category, date: d.date || today(), where: d.where || '', said: d.said || '' };
    S.tx.push(t); save(); return t;
  }
  const removeTx = (id) => { S.tx = S.tx.filter((t) => t.id !== id); save(); };

  let editing = null, formType = 'out', originalCat = null;
  function fillCats(type, sel) {
    const list = catOptions(type);
    if (sel && !list.includes(sel)) list.unshift(sel);
    $('#fCat').innerHTML = list.map((c) => `<option ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('') + '<option value="__new">+ Nova categoria…</option>';
  }
  function setFormType(type) {
    formType = type;
    $$('#typeSeg button').forEach((b) => b.classList.toggle('on', b.dataset.t === type));
    const cur = $('#fCat').value;
    fillCats(type, catOptions(type).includes(cur) ? cur : (type === 'in' ? 'Outras entradas' : 'Outros'));
  }
  function openEdit(t, preset = {}) {
    editing = t ? t.id : null;
    const d = t || { type: preset.type || 'out', amount: 0, desc: preset.desc || '', category: '', date: today(), where: '', said: preset.said || '' };
    originalCat = t ? t.category : null;
    $('#editTitle').textContent = t ? 'Editar registro' : 'Novo registro';
    $('#fAmount').value = d.amount ? d.amount.toFixed(2).replace('.', ',') : '';
    $('#fDesc').value = d.desc || '';
    $('#fDate').value = d.date;
    $('#fWhere').value = d.where || '';
    $('#fSaid').textContent = d.said ? `Você disse: “${d.said}”` : '';
    formType = d.type; $$('#typeSeg button').forEach((b) => b.classList.toggle('on', b.dataset.t === d.type));
    fillCats(d.type, d.category || (d.type === 'in' ? 'Outras entradas' : 'Outros'));
    $('#fDelete').style.display = t ? '' : 'none';
    openSheet($('#editSheet'));
    if (!t) setTimeout(() => $('#fAmount').focus(), 320);
  }
  function newCategory(type) {
    const name = (prompt(`Nome da nova categoria de ${type === 'in' ? 'entrada' : 'saída'}:`) || '').trim();
    if (!name) return null;
    const nice = name.charAt(0).toUpperCase() + name.slice(1);
    if (!catOptions(type).some((c) => P.strip(c) === P.strip(nice))) { S.cats.push({ name: nice, type }); save(); }
    return catOptions(type).find((c) => P.strip(c) === P.strip(nice));
  }
  $('#fCat').addEventListener('change', () => {
    if ($('#fCat').value !== '__new') return;
    const c = newCategory(formType);
    fillCats(formType, c || (formType === 'in' ? 'Outras entradas' : 'Outros'));
  });
  function saveForm() {
    const amount = money($('#fAmount').value);
    if (!amount) { toast('Informe um valor'); return; }
    let category = $('#fCat').value; if (category === '__new') category = formType === 'in' ? 'Outras entradas' : 'Outros';
    const data = { type: formType, amount, desc: $('#fDesc').value.trim(), category, date: $('#fDate').value || today(), where: $('#fWhere').value.trim() };
    if (!data.desc) data.desc = category.startsWith('Outr') ? (formType === 'in' ? 'Entrada' : 'Saída') : category;
    // aprende: da próxima vez que falar essa descrição, usa essa categoria
    const learnt = editing && originalCat !== category;
    if (learnt) S.learn[P.strip(data.desc)] = { category, type: formType };
    if (editing) { Object.assign(S.tx.find((x) => x.id === editing), data); save(); toast(learnt ? 'Atualizado. Vou lembrar dessa categoria' : 'Atualizado'); }
    else { const t = addTx(data); toast('Adicionado', () => { removeTx(t.id); render(); }); }
    closeSheet(); render();
  }

  /* ---------- voz ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null, listening = false, dictating = false, dictTimer = null;
  const vStatus = (m) => { $('#vStatus').textContent = m; $('#vStatus').classList.remove('err'); };
  const orb = () => $('#orb');
  function orbState(st) {
    const o = orb(); o.classList.remove('arming', 'on', 'fail', 'ok');
    if (st) { void o.offsetWidth; o.classList.add(st); }
  }
  function hideFallback() { $('#vFallback').classList.remove('on'); }
  function micFail(kind) {
    listening = false; orbState('fail');
    const st = $('#vStatus');
    if (kind === 'denied') {
      st.textContent = 'Por favor, permita o microfone.'; st.classList.add('err');
      $('#vErrHint').innerHTML = 'No Safari, toque em <b>aA</b> na barra de endereço › <b>Ajustes do Site › Microfone › Permitir</b>. Depois toque em Tentar de novo.';
    } else if (kind === 'dictation') {
      st.textContent = 'Ative o Ditado do iPhone.'; st.classList.add('err');
      $('#vErrHint').innerHTML = 'Vá em <b>Ajustes › Geral › Teclado › Ativar Ditado</b>. Depois toque em Tentar de novo.';
    } else if (kind === 'standalone') {
      st.textContent = 'Abra o JEF pelo Safari para usar a voz.'; st.classList.add('err');
      $('#vErrHint').innerHTML = 'Toque em <b>Como</b> no aviso do topo do app. Enquanto isso, use o microfone do teclado:';
    } else {
      st.textContent = 'O reconhecimento de voz não respondeu.'; st.classList.add('err');
      $('#vErrHint').innerHTML = 'Use o <b>microfone do teclado</b> do iPhone: toque em “Ditar pelo teclado” e depois no 🎤 do teclado.';
    }
    $('#vFallback').classList.add('on');
  }
  function openVoice(autoStart) {
    $('#vTranscript').textContent = ''; $('#added').innerHTML = ''; hideFallback(); orbState(null); stopDictation();
    openSheet($('#voiceSheet'));
    if (S.srBroken && SR) { vStatus('Neste aparelho, use o microfone do teclado.'); $('#vErrHint').innerHTML = 'Toque em “Ditar pelo teclado” e depois no 🎤 do teclado. Ou toque no círculo para tentar a voz do app.'; $('#vFallback').classList.add('on'); return; }
    if (autoStart) startListening(); else vStatus(SR ? 'Toque e fale' : 'Use o microfone do teclado');
  }
  async function startListening() {
    hideFallback(); stopDictation();
    if (listening) { stopListening(); return; }
    if (!SR) { micFail('unsupported'); return; }
    orbState('arming'); vStatus('Ativando o microfone…');
    const prob = micProblem();
    if (prob && prob !== 'notios') { micFail(prob === 'standalone' ? 'standalone' : 'nostart'); return; }
    let finalText = '', lastText = '', failed = false, started = false;
    try {
      rec = new SR(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      $('#vTranscript').textContent = '';
      const watchdog = setTimeout(() => {
        if (started) return;
        failed = true; try { rec.abort(); } catch (e) { /* ignora */ }
        S.srFails = (S.srFails || 0) + 1; if (S.srFails >= 2) S.srBroken = true; save();
        micFail('nostart');
      }, S.micOk ? 3500 : 15000); // na 1ª vez, espera a pessoa tocar em "Permitir"

      const onStarted = () => {
        if (started) return; started = true; clearTimeout(watchdog);
        listening = true; S.srFails = 0; S.srBroken = false; S.micOk = true; save();
        orbState('ok'); setTimeout(() => { if (listening) orbState('on'); }, 450);
        vStatus('Ouvindo… pode falar');
      };
      rec.onstart = onStarted; rec.onaudiostart = onStarted;
      rec.onresult = (e) => {
        onStarted();
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) finalText += r[0].transcript + ' '; else interim += r[0].transcript; }
        lastText = (finalText + interim).trim(); $('#vTranscript').textContent = lastText;
      };
      rec.onerror = (e) => {
        failed = true; clearTimeout(watchdog);
        if (e.error === 'not-allowed') { S.micOk = false; S.micDenied = true; save(); micFail('denied'); }
        else if (e.error === 'service-not-allowed') { if (standalone) { S.srBroken = true; save(); micFail('nostart'); } else micFail('dictation'); }
        else if (e.error === 'audio-capture') { micFail('nostart'); }
        else if (e.error === 'no-speech') { orbState(null); vStatus('Não ouvi nada. Toque e fale de novo.'); }
        else if (e.error !== 'aborted') { orbState(null); vStatus('Não consegui ouvir. Toque e tente de novo.'); }
      };
      rec.onend = () => {
        listening = false;
        if (!failed) orbState(null);
        const txt = (finalText.trim() || lastText).trim();
        if (txt) handleSpoken(txt); else if (!failed && started) vStatus('Toque e fale');
      };
      rec.start();
    } catch (err) { failed = true; micFail('nostart'); }
  }
  function stopListening() { if (rec && listening) { try { rec.stop(); } catch (e) { /* ignora */ } } }
  // ditado pelo teclado do iPhone: adiciona sozinho quando você para de falar
  function startDictation() {
    dictating = true; hideFallback(); orbState(null);
    const inp = $('#vInput'); inp.placeholder = 'Toque no 🎤 do teclado e fale'; inp.focus();
    vStatus('Toque no 🎤 do teclado e fale. Eu adiciono sozinho.');
  }
  function stopDictation() { dictating = false; clearTimeout(dictTimer); const inp = $('#vInput'); if (inp) inp.placeholder = 'Ou digite aqui'; }
  $('#vInput').addEventListener('input', () => {
    if (!dictating) return;
    clearTimeout(dictTimer);
    const v = $('#vInput').value.trim();
    if (/\d/.test(v) || /\b(cem|mil|cinquenta|vinte|trinta|quarenta|sessenta|setenta|oitenta|noventa|duzentos|trezentos|quinhentos)\b/i.test(v)) {
      dictTimer = setTimeout(() => { const t = $('#vInput').value.trim(); if (!t) return; $('#vTranscript').textContent = t; $('#vInput').value = ''; handleSpoken(t); }, 1800);
    }
  });
  $('#vRetry').addEventListener('click', () => { S.srBroken = false; S.srFails = 0; save(); startListening(); });
  $('#vDictate').addEventListener('click', startDictation);

  function interpret(text) {
    return P.parseMany(text, { accounts: [], customCategories: S.cats }).map((r) => {
      if (r.type === 'transfer') r.type = 'out';
      const learned = S.learn[P.strip(r.desc || '')];
      if (learned && learned.type === r.type && catOptions(r.type).includes(learned.category)) r.category = learned.category;
      return r;
    });
  }
  function handleSpoken(text) {
    if (P.isReminder(text)) {
      const rr = P.parseReminder(text, { customCategories: S.cats });
      if (rr && rr.needsDate) { closeSheet(); setTimeout(() => openRem(null, { title: (P.parseReminder(text + ' dia 1') || {}).title || '' }), 320); toast('Escolha a data do lembrete'); return; }
      if (rr && rr.reminder) {
        const r = addReminder({ title: rr.title, amount: rr.amount, due: rr.due, alertDays: rr.alertDays, repeat: rr.repeat, kind: rr.kind });
        addedReminderItem(r); render(); checkReminders();
        vStatus('✓ Lembrete criado · toque no calendário para o aviso chegar com o app fechado');
        return;
      }
    }
    const results = interpret(text);
    if (!results.length) results.push({ ok: false, text });
    let ok = 0, lastDate = null;
    results.forEach((r) => {
      if (r.ok) { const t = addTx(Object.assign({}, r, { said: r.text })); ok++; lastDate = t.date; addedItem(t); } else failedItem(r);
    });
    if (lastDate && !lastDate.startsWith(month)) month = lastDate.slice(0, 7);
    render();
    vStatus(ok ? `✓ ${ok === 1 ? 'Adicionado' : ok + ' adicionados'} · toque para falar mais` : 'Não entendi o valor. Ex.: “saiu 50 no mercado”.');
  }
  function addedItem(t) {
    const inc = t.type === 'in';
    const el = document.createElement('div');
    el.className = 'added-item'; el.dataset.id = t.id;
    el.innerHTML = `<span class="tx-ic">${catIcon(t.category, t.type)}</span>
      <span class="tx-main"><b>${esc(t.desc)}</b><small>${inc ? 'Entrada' : 'Saída'} · ${esc(t.category)}${t.where ? ' · ' + esc(t.where) : ''} · ${dayLabel(t.date)}</small></span>
      <span class="tx-amt ${inc ? 'pos' : 'neg'}">${inc ? '+' : '−'}${esc(fmt(t.amount))}</span>
      <span class="actions-mini"><button data-edit aria-label="Editar"><i data-ic="pencil"></i></button><button data-undo aria-label="Desfazer"><i data-ic="x"></i></button></span>`;
    $('#added').prepend(el); paintIcons(el);
  }
  function addedReminderItem(r) {
    const el = document.createElement('div');
    el.className = 'added-item'; el.dataset.rem = r.id;
    el.innerHTML = `<span class="tx-ic">⏰</span>
      <span class="tx-main"><b>${esc(r.title)}</b><small>Lembrete · vence ${shortDate(r.due)} · ${alertLabel(r)}</small></span>
      ${r.amount ? `<span class="tx-amt">${esc(fmt(r.amount))}</span>` : ''}
      <span class="actions-mini"><button data-cal aria-label="Calendário"><i data-ic="calendar"></i></button><button data-undorem aria-label="Desfazer"><i data-ic="x"></i></button></span>`;
    $('#added').prepend(el); paintIcons(el);
  }
  function failedItem(r) {
    const el = document.createElement('div');
    el.className = 'added-item fail';
    el.innerHTML = `<span class="tx-ic">?</span><span class="tx-main"><b>Não entendi o valor</b><small>“${esc(r.text)}”</small></span>
      <span class="actions-mini"><button data-manual aria-label="Preencher"><i data-ic="pencil"></i></button></span>`;
    el.querySelector('[data-manual]').onclick = () => openEdit(null, { type: r.type === 'in' ? 'in' : 'out', desc: r.desc || '', said: r.text });
    $('#added').prepend(el); paintIcons(el);
  }

  /* ---------- notificações do banco (copiar e colar) ---------- */
  const seenKey = (r) => P.strip(r.text || '').replace(/\s+/g, ' ') + '|' + r.amount;
  function processBank(text) {
    const results = P.parseBankText(text, { customCategories: S.cats }).map((r) => {
      if (r.type === 'transfer') r.type = 'out';
      const learned = S.learn[P.strip(r.desc || '')];
      if (learned && learned.type === r.type && catOptions(r.type).includes(learned.category)) r.category = learned.category;
      return r;
    });
    $('#vTranscript').textContent = ''; $('#added').innerHTML = '';
    openSheet($('#voiceSheet'));
    let ok = 0, dup = 0, lastDate = null; const added = [];
    results.forEach((r) => {
      if (!r.ok) { failedItem(r); return; }
      const k = seenKey(r);
      if (S.seen.includes(k)) { dup++; return; }
      const t = addTx(Object.assign({}, r, { said: r.text })); S.seen.push(k); ok++; lastDate = t.date; added.push(t); addedItem(t);
    });
    S.seen = S.seen.slice(-300); save();
    if (lastDate && !lastDate.startsWith(month)) month = lastDate.slice(0, 7);
    render();
    if (ok) {
      vStatus(`✓ ${ok === 1 ? '1 registro do banco adicionado' : ok + ' registros do banco adicionados'}${dup ? ` · ${dup} já estava${dup > 1 ? 'm' : ''} registrado${dup > 1 ? 's' : ''}` : ''}`);
      notify('Registrado no JEF Finanças', added.map((t) => `${t.type === 'in' ? '+' : '−'} ${fmt(t.amount)} · ${t.desc}`).join('\n'));
    } else if (dup) vStatus('Essa notificação já foi registrada antes.');
    else vStatus('Não achei um valor (R$) no texto copiado.');
  }
  async function addFromBank() {
    hidePill();
    let text = '';
    try { if (navigator.clipboard && navigator.clipboard.readText) text = await navigator.clipboard.readText(); } catch (e) { text = ''; }
    if (text && /R\$\s*\d|\d+,\d{2}/.test(text)) { processBank(text); return; }
    $('#pasteArea').value = text || ''; $('#pasteTitle').textContent = 'Colar notificação do banco';
    $('#pasteHint').innerHTML = 'Copie o texto da notificação ou SMS do banco, toque e segure abaixo, escolha <b>Colar</b> e toque em Adicionar.';
    $('#pasteImport').textContent = 'Adicionar'; openSheet($('#pasteSheet'));
  }
  $('#bankBtn').addEventListener('click', addFromBank);
  $('#bankBtn2').addEventListener('click', addFromBank);
  let pillTimer, lastPill = 0;
  function showPill() {
    if (!S.onboarded || document.body.classList.contains('has-screen') || Date.now() - lastPill < 60000) return;
    lastPill = Date.now(); $('#clipPill').classList.add('on');
    clearTimeout(pillTimer); pillTimer = setTimeout(hidePill, 7000);
  }
  function hidePill() { $('#clipPill').classList.remove('on'); }
  $('#clipPill').addEventListener('click', addFromBank);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(showPill, 400); });

  /* ---------- registro automático pelo app Atalhos ---------- */
  const BASE = location.origin + location.pathname;
  let autoAdded = [];
  function showAutoDone(state, list, msg) {
    const el = $('#autoDone'); el.classList.remove('dup', 'fail'); if (state !== 'ok') el.classList.add(state);
    $('#adTitle').textContent = state === 'ok' ? (list.length > 1 ? `${list.length} registros adicionados` : 'Registrado') : state === 'dup' ? 'Já estava registrado' : 'Não entendi o valor';
    $('#adList').innerHTML = list.map(txRow).join('');
    $('#adHint').textContent = msg || (state === 'ok' ? 'Pode fechar. Já está salvo no JEF.' : '');
    $('#adUndo').style.display = state === 'ok' ? '' : 'none';
    const svg = $('.ad-check svg'); svg.outerHTML = svg.outerHTML; // reinicia a animação
    el.classList.add('on');
  }
  function handleIncoming() {
    const q = new URLSearchParams(location.search);
    const add = q.get('add'), valor = q.get('valor'), loja = q.get('loja');
    if (!add && !valor) return false;
    history.replaceState(null, '', location.pathname);
    let results = [];
    if (valor) {
      const amount = money(valor);
      let desc = (loja || 'Compra no Apple Pay').trim();
      if (desc === desc.toUpperCase()) desc = desc.toLowerCase().replace(/(^|\s)(\S)/g, (m, a2, b2) => a2 + b2.toUpperCase());
      const p = P.parse(desc, { customCategories: S.cats });
      results = [{ ok: amount > 0, type: 'out', amount, desc, category: p.category === 'Transferência' ? 'Outros' : p.category, where: 'Apple Pay', date: today(), text: `Apple Pay ${desc} ${valor}` }];
    } else {
      results = P.parseBankText(add, { customCategories: S.cats }).map((r) => { if (r.type === 'transfer') r.type = 'out'; return r; });
    }
    autoAdded = []; let dup = 0;
    results.forEach((r) => {
      if (!r.ok) return;
      const learned = S.learn[P.strip(r.desc || '')];
      if (learned && learned.type === r.type && catOptions(r.type).includes(learned.category)) r.category = learned.category;
      const k = seenKey(r); if (S.seen.includes(k)) { dup++; return; }
      S.seen.push(k); autoAdded.push(addTx(Object.assign({}, r, { said: r.text })));
    });
    save();
    if (autoAdded.length) {
      month = autoAdded[autoAdded.length - 1].date.slice(0, 7);
      showAutoDone('ok', autoAdded);
      notify('Registrado no JEF Finanças', autoAdded.map((t) => `${t.type === 'in' ? '+' : '−'} ${fmt(t.amount)} · ${t.desc}`).join('\n'));
    } else if (dup) showAutoDone('dup', [], 'Essa mensagem já tinha sido registrada antes.');
    else showAutoDone('fail', [], `Não achei um valor em: “${(add || valor || '').slice(0, 120)}”`);
    return true;
  }
  $('#adUndo').addEventListener('click', () => { autoAdded.forEach((t) => removeTx(t.id)); autoAdded = []; $('#autoDone').classList.remove('on'); render(); toast('Desfeito'); });
  $('#adOpen').addEventListener('click', () => { $('#autoDone').classList.remove('on'); render(); });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copylink]'); if (!b) return;
    const link = b.dataset.copylink === 'pay' ? BASE + '?valor=&loja=' : BASE + '?add=';
    try { await navigator.clipboard.writeText(link); toast('Link copiado. Cole no Atalhos'); } catch (err) { prompt('Copie este link:', link); }
  });

  /* ---------- downloads ---------- */
  const loaded = {};
  function loadScript(src) {
    if (!loaded[src]) loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error(src)); }; document.head.appendChild(s); });
    return loaded[src];
  }
  async function shareOrDownload(blob, name) {
    try {
      const file = new File([blob], name, { type: blob.type });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function reportData() {
    const byDate = (a, b) => a.date.localeCompare(b.date) || (a.created || 0) - (b.created || 0);
    const list = period === 'month' ? stats(month).list.slice().sort(byDate) : S.tx.slice().sort(byDate);
    const inc = list.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
    const out = list.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
    return {
      title: period === 'month' ? `Extrato de ${monthLabel(month)}` : 'Extrato completo',
      file: period === 'month' ? `extrato-${month}` : 'extrato-completo',
      list, summary: [['Entradas', inc], ['Saídas', -out], ['Sobra', inc - out]],
    };
  }
  const pdfTxt = (x) => String(x).replace(/ | /g, ' ').replace(/−/g, '-');
  async function downloadPDF() {
    const r = reportData();
    if (!r.list.length) { toast('Nada para exportar nesse período'); return; }
    toast('Gerando PDF…');
    try {
      await loadScript('vendor/jspdf.umd.min.js'); await loadScript('vendor/jspdf.plugin.autotable.min.js');
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      const W = doc.internal.pageSize.getWidth();
      doc.setFillColor(11, 11, 11); doc.rect(0, 0, W, 30, 'F');
      doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text('JEF Finanças', 14, 14);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(pdfTxt(`${r.title} · ${S.name || ''}`), 14, 22);
      doc.text(`Gerado em ${brDate(today())}`, W - 14, 22, { align: 'right' });
      doc.autoTable({
        startY: 38, theme: 'plain', margin: { left: 14, right: 14 },
        body: r.summary.map(([k, v]) => [k, pdfTxt((v < 0 ? '- ' : '') + fmt(Math.abs(v)))]),
        styles: { fontSize: 10.5, cellPadding: 2.2, textColor: 30 },
        columnStyles: { 1: { halign: 'right', fontStyle: 'bold' } },
        didParseCell: (d) => { if (d.row.index === r.summary.length - 1) { d.cell.styles.fontStyle = 'bold'; d.cell.styles.fillColor = [242, 242, 240]; } },
      });
      doc.autoTable({
        startY: doc.lastAutoTable.finalY + 8, margin: { left: 14, right: 14 },
        head: [['Data', 'Descrição', 'Categoria', 'Onde', 'Tipo', { content: 'Valor', styles: { halign: 'right' } }]],
        body: r.list.map((t) => [brDate(t.date), pdfTxt(t.desc), pdfTxt(t.category), pdfTxt(t.where || ''), t.type === 'in' ? 'Entrada' : 'Saída', pdfTxt((t.type === 'in' ? '+ ' : '- ') + fmt(t.amount))]),
        headStyles: { fillColor: [11, 11, 11], textColor: 255, fontStyle: 'bold' },
        styles: { fontSize: 9, cellPadding: 2.5, lineColor: [236, 236, 234], lineWidth: { bottom: 0.2 } },
        alternateRowStyles: { fillColor: [248, 248, 246] },
        columnStyles: { 0: { cellWidth: 21 }, 4: { cellWidth: 17 }, 5: { halign: 'right', cellWidth: 30 } },
        didParseCell: (d) => { if (d.section === 'body' && d.column.index === 5 && String(d.cell.raw).startsWith('-')) d.cell.styles.textColor = [200, 16, 46]; },
      });
      const pages = doc.getNumberOfPages();
      for (let i = 1; i <= pages; i++) { doc.setPage(i); doc.setFontSize(8); doc.setTextColor(150); doc.text(`${i}/${pages}`, W - 14, 290, { align: 'right' }); }
      await shareOrDownload(doc.output('blob'), `${r.file}.pdf`);
    } catch (e) { toast('Não foi possível gerar o PDF'); }
  }
  async function downloadXLSX() {
    const r = reportData();
    if (!r.list.length) { toast('Nada para exportar nesse período'); return; }
    toast('Gerando planilha…');
    try {
      await loadScript('vendor/xlsx.mini.min.js');
      const X = window.XLSX;
      const rows = [['JEF Finanças — ' + r.title], [S.name || ''], []];
      r.summary.forEach(([k, v]) => rows.push([k, '', '', '', '', v]));
      rows.push([]);
      const headRow = rows.length;
      rows.push(['Data', 'Descrição', 'Categoria', 'Onde', 'Tipo', 'Valor']);
      r.list.forEach((t) => rows.push([parseDate(t.date), t.desc, t.category, t.where || '', t.type === 'in' ? 'Entrada' : 'Saída', t.type === 'in' ? t.amount : -t.amount]));
      const ws = X.utils.aoa_to_sheet(rows, { cellDates: true });
      const cur = '"R$" #,##0.00;[Red]-"R$" #,##0.00';
      for (let i = 3; i < rows.length; i++) {
        const c = ws[X.utils.encode_cell({ r: i, c: 5 })]; if (c && typeof c.v === 'number') c.z = cur;
        const d = ws[X.utils.encode_cell({ r: i, c: 0 })]; if (d && i > headRow) d.z = 'dd/mm/yyyy';
      }
      ws['!cols'] = [{ wch: 12 }, { wch: 30 }, { wch: 16 }, { wch: 12 }, { wch: 10 }, { wch: 16 }];
      ws['!autofilter'] = { ref: X.utils.encode_range({ s: { r: headRow, c: 0 }, e: { r: rows.length - 1, c: 5 } }) };
      const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, 'Extrato');
      const buf = X.write(wb, { bookType: 'xlsx', type: 'array' });
      await shareOrDownload(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), `${r.file}.xlsx`);
    } catch (e) { toast('Não foi possível gerar a planilha'); }
  }

  /* ---------- copiar / colar / backup ---------- */
  function exportPayload() { return JSON.stringify({ app: 'JEFFinancas', version: 3, exportedAt: new Date().toISOString(), data: S }); }
  function mergeIn(raw) {
    const obj = JSON.parse(String(raw).trim()); const d = normalize(obj.data || obj);
    if (!d) throw new Error('formato');
    const ids = new Set(S.tx.map((t) => t.id));
    const novos = d.tx.filter((t) => !ids.has(t.id));
    S.tx = S.tx.concat(novos);
    d.cats.forEach((c) => { if (!S.cats.some((x) => x.name === c.name && x.type === c.type)) S.cats.push(c); });
    const rids = new Set(S.reminders.map((r) => r.id));
    (d.reminders || []).forEach((r) => { if (!rids.has(r.id)) S.reminders.push(r); });
    S.seen = Array.from(new Set(S.seen.concat(d.seen || []))).slice(-300);
    S.learn = Object.assign({}, d.learn, S.learn);
    if (!S.name && d.name) S.name = d.name;
    S.onboarded = S.onboarded || d.onboarded || !!S.name;
    if (d.tutorialDone) S.tutorialDone = true;
    save(); render();
    return novos.length;
  }
  $('#pasteImport').addEventListener('click', () => {
    const v = $('#pasteArea').value.trim(); if (!v) return;
    if (v.startsWith('{')) {
      try { const n = mergeIn(v); closeSheet(); toast(`${n} registro${n === 1 ? '' : 's'} importado${n === 1 ? '' : 's'}`); }
      catch (e) { toast('Não reconheci esses dados'); }
    } else { closeSheet(); setTimeout(() => processBank(v), 320); }
  });

  /* ---------- Extrato do JEF: arquivo salvo no iPhone (Arquivos / iCloud Drive) ---------- */
  const EXTRATO_NAME = 'Extrato do JEF.xlsx';
  async function saveExtrato() {
    try {
      await loadScript('vendor/xlsx.mini.min.js');
      const X = window.XLSX;
      const list = S.tx.slice().sort((a, b) => a.date.localeCompare(b.date) || (a.created || 0) - (b.created || 0));
      const inc = list.filter((t) => t.type === 'in').reduce((x, t) => x + t.amount, 0);
      const out = list.filter((t) => t.type === 'out').reduce((x, t) => x + t.amount, 0);
      const rows = [['Extrato do JEF Finanças'], [`${S.name || ''} · salvo em ${brDate(today())}`], [],
        ['Entradas', '', '', '', '', inc], ['Saídas', '', '', '', '', -out], ['Saldo', '', '', '', '', inc - out], [],
        ['Data', 'Descrição', 'Categoria', 'Onde', 'Tipo', 'Valor']];
      const head = rows.length - 1;
      list.forEach((t) => rows.push([parseDate(t.date), t.desc, t.category, t.where || '', t.type === 'in' ? 'Entrada' : 'Saída', t.type === 'in' ? t.amount : -t.amount]));
      const ws = X.utils.aoa_to_sheet(rows, { cellDates: true });
      const cur = '"R$" #,##0.00;[Red]-"R$" #,##0.00';
      for (let i = 3; i < rows.length; i++) {
        const c = ws[X.utils.encode_cell({ r: i, c: 5 })]; if (c && typeof c.v === 'number') c.z = cur;
        const d = ws[X.utils.encode_cell({ r: i, c: 0 })]; if (d && i > head) d.z = 'dd/mm/yyyy';
      }
      ws['!cols'] = [{ wch: 12 }, { wch: 30 }, { wch: 16 }, { wch: 12 }, { wch: 10 }, { wch: 16 }];
      // cópia completa (lembretes, categorias, aprendizado) numa aba escondida, para restaurar tudo
      const json = JSON.stringify({ app: 'JEFFinancas', version: 7, savedAt: new Date().toISOString(), data: S });
      const chunks = []; for (let i = 0; i < json.length; i += 30000) chunks.push([json.slice(i, i + 30000)]);
      const wb = X.utils.book_new();
      X.utils.book_append_sheet(wb, ws, 'Extrato');
      X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet(chunks), '_jef');
      wb.Workbook = { Sheets: [{}, { Hidden: 1 }] };
      const buf = X.write(wb, { bookType: 'xlsx', type: 'array' });
      await shareOrDownload(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), EXTRATO_NAME);
      S.lastBackup = Date.now(); S.txAtBackup = S.tx.length; save(); render();
    } catch (e) { toast('Não foi possível salvar o extrato'); }
  }
  async function restoreFile(file) {
    try {
      let n;
      if (/\.json$/i.test(file.name) || file.type === 'application/json') n = mergeIn(await file.text());
      else {
        await loadScript('vendor/xlsx.mini.min.js');
        const X = window.XLSX;
        const wb = X.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
        if (wb.Sheets._jef) n = mergeIn(X.utils.sheet_to_json(wb.Sheets._jef, { header: 1 }).map((r) => r[0] || '').join(''));
        else {
          // planilha sem a cópia escondida: lê as linhas do extrato
          const rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });
          const h = rows.findIndex((r) => String(r[0]).trim() === 'Data');
          const tx = rows.slice(h + 1).filter((r) => r[0] && typeof r[5] === 'number').map((r) => {
            const d = r[0] instanceof Date ? ymd(new Date(r[0].getTime() + 12 * 3600e3)) : String(r[0]).split('/').reverse().join('-');
            return { id: 'x' + P.strip(d + r[1] + r[5]).replace(/\W/g, ''), type: r[5] >= 0 ? 'in' : 'out', amount: Math.abs(r[5]), desc: r[1] || '', category: r[2] || '', where: r[3] || '', date: d };
          });
          n = mergeIn(JSON.stringify({ data: { tx } }));
        }
      }
      S.onboarded = true; S.lastBackup = Date.now(); S.txAtBackup = S.tx.length; save(); render();
      toast(`Extrato restaurado ✓ ${n} registro${n === 1 ? '' : 's'}`);
    } catch (e) { toast('Não consegui ler esse arquivo'); }
  }
  $('#btnSaveExtrato').addEventListener('click', saveExtrato);
  $('#fileRestore').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) restoreFile(f); });
  $('#obRestoreFile').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) restoreFile(f); });
  function renderBackup() {
    const el = $('#backupCard');
    const novos = S.tx.length - (S.txAtBackup || 0);
    const dias = S.lastBackup ? Math.floor((Date.now() - S.lastBackup) / 864e5) : null;
    const show = S.tx.length > 0 && (novos >= 10 || (novos > 0 && (dias === null || dias >= 7)));
    el.classList.toggle('on', show);
    if (show) el.innerHTML = `<span class="bk-ic"><i data-ic="download"></i></span>
      <span class="bk-txt"><b>Salve seu extrato no iPhone</b><small>${novos} registro${novos === 1 ? '' : 's'} novo${novos === 1 ? '' : 's'}${dias !== null ? ` · última cópia há ${dias} dia${dias === 1 ? '' : 's'}` : ' · ainda sem cópia'}</small></span>
      <button class="btn dark" data-saveextrato>Salvar</button>`;
    const info = $('#lastBackupInfo');
    if (info) info.textContent = S.lastBackup ? `Última cópia: ${brDate(ymd(new Date(S.lastBackup)))}.` : 'Você ainda não salvou nenhuma cópia.';
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button');
    if (!el) return;
    if (el.matches('.tx[data-id]')) { e.stopPropagation(); const t = S.tx.find((x) => x.id === el.dataset.id); if (t) openEdit(t); return; }
    if (el.matches('[data-voice]')) return openVoice(true);
    if (el.matches('.tab')) return go(el.dataset.view);
    if (el.matches('[data-go]')) return go(el.dataset.go);
    if (el.matches('[data-mprev]')) { month = shiftMonth(month, -1); return render(); }
    if (el.matches('[data-mnext]')) { month = shiftMonth(month, 1); return render(); }
    if (el.matches('[data-close]')) return closeSheet();
    if (el.matches('[data-togglecat]')) { const k = chartType + el.dataset.togglecat; if (openCats.has(k)) openCats.delete(k); else openCats.add(k); el.closest('.cat-card').classList.toggle('open'); return; }
    if (el.matches('[data-delcat]')) {
      const c = S.cats[Number(el.dataset.delcat)];
      if (c && confirm(`Remover a categoria "${c.name}"? Os registros dela vão para "${c.type === 'in' ? 'Outras entradas' : 'Outros'}".`)) {
        S.tx.forEach((t) => { if (t.category === c.name && t.type === c.type) t.category = c.type === 'in' ? 'Outras entradas' : 'Outros'; });
        S.cats = S.cats.filter((x) => x !== c); save(); render();
      }
      return;
    }
    if (el.matches('[data-saveextrato]')) return saveExtrato();
    if (el.matches('[data-newrem]')) return openRem(null);
    if (el.matches('[data-rem]')) { const r = S.reminders.find((x) => x.id === el.dataset.rem); if (r) openRem(r); return; }
    if (el.matches('[data-pay]')) { const r = S.reminders.find((x) => x.id === el.dataset.pay); if (r) payReminder(r); return; }
    if (el.matches('[data-cal]')) { const r = S.reminders.find((x) => x.id === el.closest('.added-item').dataset.rem); if (r) addToCalendar(r); return; }
    if (el.matches('[data-undorem]')) { const it = el.closest('.added-item'); S.reminders = S.reminders.filter((x) => x.id !== it.dataset.rem); save(); it.remove(); render(); vStatus('Lembrete removido'); return; }
    if (el.matches('[data-undo]')) { const it = el.closest('.added-item'); removeTx(it.dataset.id); it.remove(); render(); vStatus('Removido · toque para falar'); return; }
    if (el.matches('[data-edit]')) { const t = S.tx.find((x) => x.id === el.closest('.added-item').dataset.id); if (t) openEdit(t); }
  });
  $('#overlay').addEventListener('click', closeSheet);
  $('#orb').addEventListener('click', () => { if (S.srBroken) { S.srBroken = false; save(); } startListening(); });
  $('#vForm').addEventListener('submit', (e) => {
    e.preventDefault(); const v = $('#vInput').value.trim(); if (!v) return;
    $('#vTranscript').textContent = v; $('#vInput').value = ''; handleSpoken(v);
  });
  $('#btnEye').addEventListener('click', () => { S.hide = !S.hide; save(); renderHeader(); });
  $('#typeSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setFormType(b.dataset.t); });
  $('#fSave').addEventListener('click', saveForm);
  $('#fDelete').addEventListener('click', () => {
    const t = S.tx.find((x) => x.id === editing); if (!t) return;
    removeTx(t.id); closeSheet(); render(); toast('Excluído', () => { S.tx.push(t); save(); render(); });
  });
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    filter = b.dataset.f; $$('#filters button').forEach((x) => x.classList.toggle('on', x === b)); renderExtrato();
  });
  $('#chartSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    chartType = b.dataset.c; $$('#chartSeg button').forEach((x) => x.classList.toggle('on', x === b)); renderCharts(); paintIcons();
  });
  $('#q').addEventListener('input', (e) => { query = e.target.value; renderExtrato(); });
  $('#btnDownload').addEventListener('click', () => { $('#periodMonth').textContent = monthLabel(month).replace(/^./, (c) => c.toUpperCase()); openSheet($('#dlSheet')); });
  $('#periodSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; period = b.dataset.p; $$('#periodSeg button').forEach((x) => x.classList.toggle('on', x === b)); });
  $('#dlPdf').addEventListener('click', downloadPDF);
  $('#dlXlsx').addEventListener('click', downloadXLSX);
  $('#setName').addEventListener('input', (e) => { S.name = e.target.value.trim(); save(); renderHeader(); });
  $('#btnNewCat').addEventListener('click', () => {
    const type = confirm('A nova categoria é de SAÍDA?\n\nOK = Saída · Cancelar = Entrada') ? 'out' : 'in';
    if (newCategory(type)) { render(); toast('Categoria criada'); }
  });
  $('#btnWipe').addEventListener('click', () => {
    if (!confirm('Apagar TODOS os dados? Isso não pode ser desfeito.')) return;
    S = defaults(); S.gateSkipped = standalone; save(); render();
  });
  // garantia extra no iPhone: salva ao sair do app
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
  window.addEventListener('pagehide', save);

  if (/[?&]voz=1/.test(location.search) && S.onboarded) setTimeout(() => openVoice(false), 300);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

  render();
  setTimeout(showPill, 1200);
  setTimeout(checkReminders, 1500);
  handleIncoming();
  window.__jef = { get state() { return S; }, addToCalendar, processBank, handleSpoken, render, downloadPDF, downloadXLSX };
})();
