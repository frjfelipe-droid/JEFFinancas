/* JEF Finanças — app */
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
    down: '<path d="M17 7 7 17M7 8v9h9"/>',
    up: '<path d="M7 17 17 7M8 7h9v9"/>',
    swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5Z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h12v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2Z"/><path d="M16 14.5h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    send: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    bag: '<path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    coin: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.6 2.5 1.5-1 1.3-2.5 1.5-2.5.6-2.5 1.5 1 1.5 2.5 1.5 2.5-.5 2.5-1.5"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/>',
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;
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
  const monthLabel = (ym) => { const [y, m] = ym.split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };
  const shiftMonth = (ym, n) => { const [y, m] = ym.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
  function dayLabel(s) {
    const t = today(); const y = ymd(new Date(Date.now() - 864e5));
    if (s === t) return 'Hoje'; if (s === y) return 'Ontem';
    const d = parseDate(s); return `${WEEK[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
  }
  function bigMoney(v) {
    const s = fmt(v); const i = s.lastIndexOf(',');
    return i > 0 ? `${esc(s.slice(0, i))}<small>${esc(s.slice(i))}</small>` : esc(s);
  }
  const PALETTE = ['#A6E35C', '#1D4A1F', '#FF6A2B', '#7CC6FE', '#F5C04A', '#B794F4', '#5BC0A4', '#F28AB2', '#9AA39A', '#4F7CFF'];
  const CAT_ICON = P.CATEGORY_ICONS;

  /* ---------- estado ---------- */
  function defaults() {
    return {
      name: 'Jeff',
      accounts: [
        { id: 'banco', name: 'Banco', initial: 0 },
        { id: 'poupanca', name: 'Poupança', initial: 0 },
        { id: 'carteira', name: 'Carteira', initial: 0 },
      ],
      tx: [], hide: false,
    };
  }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.accounts) && Array.isArray(s.tx)) return s; } catch (e) { /* ignora */ }
    return defaults();
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Não foi possível salvar'); } };
  let month = today().slice(0, 7);
  let filter = 'all';
  let query = '';

  const accById = (id) => S.accounts.find((a) => a.id === id);
  const accName = (id) => (accById(id) || { name: '—' }).name;
  const mainAcc = () => S.accounts[0] && S.accounts[0].id;

  function balances() {
    const b = {}; S.accounts.forEach((a) => { b[a.id] = Number(a.initial) || 0; });
    for (const t of S.tx) {
      if (t.type === 'in') { if (t.account in b) b[t.account] += t.amount; }
      else if (t.type === 'out') { if (t.account in b) b[t.account] -= t.amount; }
      else if (t.type === 'transfer') {
        if (t.account in b) b[t.account] -= t.amount;
        if (t.to && t.to in b) b[t.to] += t.amount;
      }
    }
    return b;
  }
  const isOutflow = (t) => t.type === 'out' || (t.type === 'transfer' && !(t.to && accById(t.to)));
  function stats(ym) {
    const list = S.tx.filter((t) => t.date.startsWith(ym));
    let inc = 0, out = 0, transfers = 0;
    list.forEach((t) => {
      if (t.type === 'in') inc += t.amount;
      else if (isOutflow(t)) out += t.amount;
      if (t.type === 'transfer') transfers++;
    });
    return { list, inc, out, net: inc - out, transfers };
  }
  const sortTx = (a, b) => (b.date.localeCompare(a.date)) || ((b.created || 0) - (a.created || 0));

  /* ---------- render ---------- */
  function txRow(t) {
    const icon = t.type === 'transfer' ? CAT_ICON['Transferência'] : (CAT_ICON[t.category] || (t.type === 'in' ? '💰' : '📦'));
    let sub;
    if (t.type === 'transfer') sub = t.to && accById(t.to) ? `${accName(t.account)} → ${accName(t.to)}` : `${accName(t.account)} → ${t.toName || 'externo'}`;
    else sub = `${t.category} · ${accName(t.account)}`;
    sub += ` · ${dayLabel(t.date)}`;
    const out = isOutflow(t);
    const cls = t.type === 'in' ? 'pos' : out ? 'neg' : 'neu';
    const sign = t.type === 'in' ? '+' : out ? '−' : '';
    return `<button class="tx" data-id="${t.id}"><span class="tx-ic">${icon}</span><span class="tx-main"><b>${esc(t.desc)}</b><small>${esc(sub)}</small></span><span class="tx-amt ${cls} money">${sign}${esc(fmt(t.amount))}</span></button>`;
  }

  function renderMonthSwitchers() {
    $$('[data-month]').forEach((el) => {
      el.innerHTML = `<button data-mprev aria-label="Mês anterior"><i data-ic="left"></i></button><span>${monthLabel(month)}</span><button data-mnext aria-label="Próximo mês"><i data-ic="right"></i></button>`;
    });
  }

  function renderHeader() {
    const h = new Date().getHours();
    $('#greet').textContent = h < 12 ? 'Bom dia,' : h < 18 ? 'Boa tarde,' : 'Boa noite,';
    $('#hname').textContent = S.name || 'Você';
    $('#avatar').textContent = (S.name || 'J').trim().charAt(0).toUpperCase();
    document.body.classList.toggle('hide', !!S.hide);
    $('#btnEye').innerHTML = ic(S.hide ? 'eyeoff' : 'eye');
  }

  function renderHome() {
    const b = balances();
    const total = Object.values(b).reduce((s, v) => s + v, 0);
    $('#totalBal').innerHTML = bigMoney(total);
    $('#accChips').innerHTML = S.accounts.map((a) => `<span class="chip"><span class="dot"></span>${esc(a.name)} <b class="money">${esc(fmt(b[a.id]))}</b></span>`).join('');

    const st = stats(month);
    const prev = stats(shiftMonth(month, -1));
    let badge = '';
    if (prev.out > 0) {
      const pct = Math.round(((st.out - prev.out) / prev.out) * 100);
      badge = `<span class="badge ${pct > 0 ? 'neg' : ''}">${pct > 0 ? '+' : ''}${pct}% gastos vs mês passado</span>`;
    }
    $('#monthCard').innerHTML = `
      <svg class="star" viewBox="0 0 100 100" fill="currentColor"><path d="M50 0C54 32 68 46 100 50 68 54 54 68 50 100 46 68 32 54 0 50 32 46 46 32 50 0Z"/></svg>
      <div class="content">
        <div class="lime-top"><span class="tag">Resumo do mês <em>+</em></span></div>
        <span class="label">Resultado de ${MONTHS[Number(month.slice(5)) - 1]}</span>
        <div class="row"><span class="mid money">${st.net < 0 ? '−' : ''}${esc(fmt(Math.abs(st.net)))}</span>${badge}</div>
        <div class="mini-grid">
          <div class="mini"><span><i data-ic="down"></i>Entradas</span><b class="money">${esc(fmt(st.inc))}</b></div>
          <div class="mini"><span><i data-ic="up"></i>Saídas</span><b class="money">${esc(fmt(st.out))}</b></div>
        </div>
      </div>`;

    // gastos por categoria
    const byCat = {};
    st.list.filter(isOutflow).forEach((t) => { const c = t.type === 'transfer' ? 'Transferência' : t.category; byCat[c] = (byCat[c] || 0) + t.amount; });
    const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
    let spendBody;
    if (!cats.length) {
      spendBody = `<div class="empty"><span class="e-ic">🎙️</span>Nenhum gasto neste mês.<br>Toque no microfone e diga “gastei 50 no mercado”.</div>`;
    } else {
      const R = 70, C = 2 * Math.PI * R, gap = cats.length > 1 ? 6 : 0;
      let off = 0;
      const top = cats.slice(0, 7);
      const other = cats.slice(7).reduce((s, c) => s + c[1], 0);
      if (other) top.push(['Outros', other]);
      const arcs = top.map(([, v], i) => {
        const len = Math.max((v / st.out) * C - gap, 1);
        const a = `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${len} ${C}" stroke-dashoffset="${-off}"/>`;
        off += (v / st.out) * C; return a;
      }).join('');
      let note = '';
      if (prev.out > 0) {
        const pct = Math.round(((st.out - prev.out) / prev.out) * 100);
        note = `<div class="note"><span>Gastos ${pct > 0 ? 'subiram' : 'caíram'} <em class="${pct > 0 ? '' : 'good'}">${Math.abs(pct)}%</em> vs ${MONTHS[Number(shiftMonth(month, -1).slice(5)) - 1]}</span></div>`;
      }
      spendBody = `
        <div class="donut-wrap"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="${R}" fill="none" stroke="#EEF0EC" stroke-width="16"/>${arcs}</svg>
          <div class="donut-center"><div><b class="money">${esc(fmt(st.out))}</b><small>${top[0][0]} ${Math.round((top[0][1] / st.out) * 100)}%</small></div></div></div>
        ${note}
        <div class="legend">${top.map(([c, v], i) => `<div><i style="background:${PALETTE[i % PALETTE.length]}"></i><span>${CAT_ICON[c] || ''} ${esc(c)}</span><b class="money">${esc(fmt(v))}</b></div>`).join('')}</div>`;
    }
    $('#spendCard').innerHTML = `<div class="card-head"><div class="t"><span class="ic"><i data-ic="bag"></i></span>Gastos</div><span class="pill">${MONTHS[Number(month.slice(5)) - 1].slice(0, 3)}</span></div>${spendBody}`;

    const recent = [...S.tx].sort(sortTx).slice(0, 6);
    $('#recentCard').innerHTML = `<div class="card-head"><div class="t"><span class="ic"><i data-ic="receipt"></i></span>Transações</div>${S.tx.length ? '<button class="link" data-go="extrato">Ver tudo</button>' : ''}</div>
      ${recent.length ? recent.map(txRow).join('') : '<div class="empty">Suas transações aparecem aqui.</div>'}`;
  }

  function renderExtrato() {
    const st = stats(month);
    $('#extSum').innerHTML = `
      <div><span>Entradas</span><b class="pos money">${esc(fmt(st.inc))}</b></div>
      <div><span>Saídas</span><b class="neg money">${esc(fmt(st.out))}</b></div>
      <div><span>Resultado</span><b class="money">${esc(fmt(st.net))}</b></div>`;
    const q = P.strip(query.trim());
    let list = st.list.filter((t) => filter === 'all' || t.type === filter);
    if (q) list = list.filter((t) => P.strip(`${t.desc} ${t.category} ${accName(t.account)} ${t.toName || ''} ${t.amount}`).includes(q));
    list.sort(sortTx);
    if (!list.length) { $('#extList').innerHTML = `<div class="card empty">${q || filter !== 'all' ? 'Nada encontrado.' : 'Nenhuma transação em ' + monthLabel(month) + '.'}</div>`; return; }
    const groups = {};
    list.forEach((t) => { (groups[t.date] = groups[t.date] || []).push(t); });
    $('#extList').innerHTML = Object.keys(groups).sort().reverse().map((d) => {
      const items = groups[d];
      const net = items.reduce((s, t) => s + (t.type === 'in' ? t.amount : isOutflow(t) ? -t.amount : 0), 0);
      return `<div class="card day"><div class="day-h"><span>${dayLabel(d)}</span><span class="money">${net >= 0 ? '+' : '−'}${esc(fmt(Math.abs(net)))}</span></div>${items.map(txRow).join('')}</div>`;
    }).join('');
  }

  function renderContas() {
    const b = balances();
    $('#accList').innerHTML = S.accounts.map((a, i) => {
      const n = S.tx.filter((t) => t.account === a.id || t.to === a.id).length;
      return `<div class="card"><button class="acc" data-acc="${a.id}"><span class="acc-ic">${esc(a.name.charAt(0).toUpperCase())}</span>
        <span class="acc-main"><b>${esc(a.name)} ${i === 0 ? '<span class="star-tag">principal</span>' : ''}</b><small>${n} transaç${n === 1 ? 'ão' : 'ões'}</small></span>
        <span class="acc-bal money ${b[a.id] < 0 ? 'neg' : ''}">${esc(fmt(b[a.id]))}</span></button></div>`;
    }).join('');
  }

  function render() {
    renderHeader(); renderMonthSwitchers(); renderHome(); renderExtrato(); renderContas();
    $('#setName').value = S.name || '';
    paintIcons();
  }

  /* ---------- navegação ---------- */
  function go(view) {
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === 'v-' + view));
    $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.view === view));
    window.scrollTo({ top: 0 });
  }

  /* ---------- sheets ---------- */
  let openSheetEl = null;
  function openSheet(el) {
    if (openSheetEl && openSheetEl !== el) openSheetEl.classList.remove('on');
    openSheetEl = el; el.classList.add('on'); $('#overlay').classList.add('on');
  }
  function closeSheet() {
    if (!openSheetEl) return;
    if (openSheetEl.id === 'voiceSheet') stopListening();
    openSheetEl.classList.remove('on'); $('#overlay').classList.remove('on'); openSheetEl = null;
    document.activeElement && document.activeElement.blur && document.activeElement.blur();
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg, undo) {
    $('#toastMsg').textContent = msg;
    const btn = $('#toastUndo');
    btn.hidden = !undo; btn.onclick = () => { undo && undo(); $('#toast').classList.remove('on'); };
    $('#toast').classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 3800);
  }

  /* ---------- transações ---------- */
  function addTx(data) {
    const t = {
      id: uid(), created: Date.now(), type: data.type, amount: Math.round(data.amount * 100) / 100,
      desc: data.desc || '', category: data.type === 'transfer' ? 'Transferência' : data.category,
      account: accById(data.account) ? data.account : mainAcc(),
      to: data.type === 'transfer' && data.to && accById(data.to) ? data.to : null,
      toName: data.type === 'transfer' && !(data.to && accById(data.to)) ? (data.toName || '') : '',
      date: data.date || today(), voice: data.text || undefined,
    };
    S.tx.push(t); save(); return t;
  }
  function removeTx(id) { S.tx = S.tx.filter((t) => t.id !== id); save(); }

  /* ---------- formulário ---------- */
  let editing = null; let formType = 'out';
  function fillCats(type, current) {
    const list = type === 'in' ? P.IN_LIST : P.OUT_LIST;
    $('#fCat').innerHTML = list.map((c) => `<option ${c === current ? 'selected' : ''}>${esc(c)}</option>`).join('');
  }
  function fillAccs(selFrom, selTo) {
    $('#fAcc').innerHTML = S.accounts.map((a) => `<option value="${a.id}" ${a.id === selFrom ? 'selected' : ''}>${esc(a.name)}</option>`).join('');
    $('#fTo').innerHTML = S.accounts.map((a) => `<option value="${a.id}" ${a.id === selTo ? 'selected' : ''}>${esc(a.name)}</option>`).join('') +
      `<option value="__ext" ${!selTo ? 'selected' : ''}>Outra pessoa / externo</option>`;
  }
  function setFormType(type) {
    formType = type;
    $$('#typeSeg button').forEach((b) => b.classList.toggle('on', b.dataset.t === type));
    const tr = type === 'transfer';
    $('#catField').style.display = tr ? 'none' : '';
    $('#toField').style.display = tr ? '' : 'none';
    $('#accLabel').textContent = tr ? 'De' : 'Conta';
    $('#toNameField').style.display = tr && $('#fTo').value === '__ext' ? '' : 'none';
    if (!tr) {
      const cur = $('#fCat').value;
      const list = type === 'in' ? P.IN_LIST : P.OUT_LIST;
      fillCats(type, list.includes(cur) ? cur : list[list.length - 1]);
    }
  }
  function openEdit(t, preset = {}) {
    editing = t ? t.id : null;
    const d = t || { type: preset.type || 'out', amount: '', desc: preset.desc || '', category: '', account: mainAcc(), to: null, toName: '', date: today() };
    $('#editTitle').textContent = t ? 'Editar transação' : 'Nova transação';
    $('#fAmount').value = d.amount ? String(d.amount.toFixed(2)).replace('.', ',') : '';
    $('#fDesc').value = d.desc || '';
    $('#fDate').value = d.date;
    fillAccs(d.account, d.type === 'transfer' ? (d.to || (preset.type === 'transfer' && !t ? (S.accounts[1] || {}).id : null)) : (S.accounts[1] || {}).id);
    if (d.type === 'transfer' && !d.to && t) $('#fTo').value = '__ext';
    $('#fToName').value = d.toName || '';
    fillCats(d.type, d.category || (d.type === 'in' ? 'Outras entradas' : 'Outros'));
    setFormType(d.type);
    $('#fDelete').style.display = t ? '' : 'none';
    openSheet($('#editSheet'));
    if (!t) setTimeout(() => $('#fAmount').focus(), 320);
  }
  function saveForm() {
    const amount = P.parseNum($('#fAmount').value.replace(/\s/g, ''));
    if (!(amount > 0)) { toast('Informe um valor'); $('#fAmount').focus(); return; }
    const type = formType;
    const toVal = $('#fTo').value;
    if (type === 'transfer' && toVal === $('#fAcc').value) { toast('Escolha contas diferentes'); return; }
    const data = {
      type, amount, desc: $('#fDesc').value.trim(), category: $('#fCat').value,
      account: $('#fAcc').value, to: type === 'transfer' && toVal !== '__ext' ? toVal : null,
      toName: type === 'transfer' && toVal === '__ext' ? $('#fToName').value.trim() : '', date: $('#fDate').value || today(),
    };
    if (!data.desc) data.desc = type === 'transfer' ? (data.to ? `${accName(data.account)} → ${accName(data.to)}` : (data.toName ? 'Para ' + data.toName : 'Transferência')) : (data.category.startsWith('Outr') ? (type === 'in' ? 'Entrada' : 'Saída') : data.category);
    if (editing) {
      const t = S.tx.find((x) => x.id === editing);
      Object.assign(t, data, { category: type === 'transfer' ? 'Transferência' : data.category, to: data.to, toName: data.to ? '' : data.toName });
      save(); toast('Transação atualizada');
    } else {
      const t = addTx(data);
      toast('Transação adicionada', () => { removeTx(t.id); render(); });
    }
    closeSheet(); render();
  }

  /* ---------- contas ---------- */
  let editingAcc = null;
  function openAcc(id) {
    editingAcc = id;
    const a = id ? accById(id) : { name: '', initial: 0 };
    $('#accTitle').textContent = id ? 'Editar conta' : 'Nova conta';
    $('#aName').value = a.name;
    $('#aInitial').value = a.initial ? String(Number(a.initial).toFixed(2)).replace('.', ',') : '';
    $('#aMain').style.display = id && S.accounts[0].id !== id ? '' : 'none';
    $('#aDelete').style.display = id && S.accounts.length > 1 ? '' : 'none';
    openSheet($('#accSheet'));
    if (!id) setTimeout(() => $('#aName').focus(), 320);
  }

  /* ---------- voz ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null, listening = false;
  const vStatus = (m) => { $('#vStatus').textContent = m; };

  function openVoice(autoStart) {
    $('#vTranscript').textContent = '';
    $('#added').innerHTML = '';
    openSheet($('#voiceSheet'));
    if (autoStart) startListening(); else vStatus(SR ? 'Toque no microfone e fale' : 'Toque no campo abaixo e use o 🎤 do teclado');
  }

  function startListening() {
    if (!SR) {
      vStatus('Reconhecimento de voz indisponível aqui. Use o 🎤 do teclado no campo abaixo.');
      $('#vInput').focus(); return;
    }
    if (listening) { stopListening(); return; }
    try {
      rec = new SR();
      rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      let finalText = '', lastText = '', failed = false;
      $('#vTranscript').textContent = '';
      rec.onstart = () => { listening = true; $('#orb').classList.add('on'); vStatus('Ouvindo… pode falar'); };
      rec.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript + ' '; else interim += r[0].transcript;
        }
        lastText = (finalText + interim).trim();
        $('#vTranscript').textContent = lastText;
      };
      rec.onerror = (e) => {
        failed = true;
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') vStatus('Permita o microfone: Ajustes › Safari › Microfone. Ou use o 🎤 do teclado abaixo.');
        else if (e.error === 'no-speech') vStatus('Não ouvi nada. Toque e tente de novo.');
        else vStatus('Não consegui ouvir (' + e.error + '). Tente de novo ou digite.');
      };
      rec.onend = () => {
        listening = false; $('#orb').classList.remove('on');
        const txt = (finalText.trim() || lastText).trim();
        if (txt) handleSpoken(txt);
        else if (!failed) vStatus('Toque no microfone e fale');
      };
      rec.start();
    } catch (err) {
      listening = false; vStatus('Não foi possível iniciar o microfone. Use o 🎤 do teclado.');
    }
  }
  function stopListening() { if (rec && listening) { try { rec.stop(); } catch (e) { /* ignora */ } } }

  function parserOpts() { return { accounts: S.accounts.map((a) => ({ id: a.id, name: a.name })), defaultAccount: mainAcc() }; }

  function handleSpoken(text) {
    const results = P.parseMany(text, parserOpts());
    let okCount = 0;
    if (!results.length) results.push({ ok: false, text });
    results.forEach((r) => {
      if (r.ok) {
        const t = addTx(r); okCount++;
        addedItem(t);
      } else failedItem(r);
    });
    render();
    if (okCount) vStatus(`✓ ${okCount === 1 ? 'Adicionada' : okCount + ' adicionadas'}! Toque para falar mais`);
    else vStatus('Não entendi o valor. Tente: “gastei 50 no mercado”.');
  }

  function addedItem(t) {
    const out = isOutflow(t);
    const label = t.type === 'in' ? 'Entrada' : t.type === 'transfer' ? (out ? 'Transferência' : 'Transferência interna') : 'Saída';
    const el = document.createElement('div');
    el.className = 'added-item'; el.dataset.id = t.id;
    el.innerHTML = `<span class="tx-ic">${t.type === 'transfer' ? '🔁' : (CAT_ICON[t.category] || '📦')}</span>
      <span class="tx-main"><b>${esc(t.desc)}</b><small>${label} · ${esc(t.type === 'transfer' ? (t.to ? accName(t.account) + ' → ' + accName(t.to) : accName(t.account) + ' → ' + (t.toName || 'externo')) : t.category + ' · ' + accName(t.account))} · ${dayLabel(t.date)}</small></span>
      <span class="tx-amt ${t.type === 'in' ? 'pos' : out ? 'neg' : 'neu'}">${t.type === 'in' ? '+' : out ? '−' : ''}${esc(fmt(t.amount))}</span>
      <span class="actions-mini"><button data-edit aria-label="Editar"><i data-ic="pencil"></i></button><button data-undo aria-label="Desfazer"><i data-ic="x"></i></button></span>`;
    $('#added').prepend(el); paintIcons(el);
  }
  function failedItem(r) {
    const el = document.createElement('div');
    el.className = 'added-item fail';
    el.innerHTML = `<span class="tx-ic">🤔</span><span class="tx-main"><b>Não entendi o valor</b><small>“${esc(r.text)}”</small></span>
      <span class="actions-mini"><button class="ok" data-manual aria-label="Preencher manualmente"><i data-ic="pencil"></i></button></span>`;
    el.querySelector('[data-manual]').onclick = () => openEdit(null, { type: r.type || 'out', desc: r.desc || '' });
    $('#added').prepend(el); paintIcons(el);
  }

  /* ---------- backup ---------- */
  async function exportJSON() {
    const json = JSON.stringify({ app: 'JEFFinancas', version: 1, exportedAt: new Date().toISOString(), data: S }, null, 2);
    shareOrDownload(new Blob([json], { type: 'application/json' }), `jeffinancas-backup-${today()}.json`);
  }
  function exportCSV() {
    const head = ['Data', 'Tipo', 'Descrição', 'Categoria', 'Conta', 'Destino', 'Valor'];
    const typeName = { in: 'Entrada', out: 'Saída', transfer: 'Transferência' };
    const rows = [...S.tx].sort(sortTx).map((t) => [
      t.date.split('-').reverse().join('/'), typeName[t.type], t.desc, t.category, accName(t.account),
      t.type === 'transfer' ? (t.to ? accName(t.to) : t.toName) : '',
      (t.type === 'in' ? '' : '-') + t.amount.toFixed(2).replace('.', ','),
    ]);
    const csv = '﻿' + [head, ...rows].map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
    shareOrDownload(new Blob([csv], { type: 'text/csv' }), `jeffinancas-${today()}.csv`);
  }
  async function shareOrDownload(blob, name) {
    try {
      const file = new File([blob], name, { type: blob.type });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function importJSON(file) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const obj = JSON.parse(r.result); const d = obj.data || obj;
        if (!Array.isArray(d.accounts) || !Array.isArray(d.tx)) throw new Error('formato');
        if (!confirm(`Importar backup com ${d.tx.length} transações? Os dados atuais serão substituídos.`)) return;
        S = d; save(); render(); toast('Backup importado');
      } catch (e) { toast('Arquivo inválido'); }
    };
    r.readAsText(file);
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button, [data-acc]');
    if (!el) return;
    if (el.matches('[data-voice]')) { openVoice(true); return; }
    if (el.matches('.tab')) { go(el.dataset.view); return; }
    if (el.matches('[data-go]')) { go(el.dataset.go); return; }
    if (el.matches('[data-mprev]')) { month = shiftMonth(month, -1); render(); return; }
    if (el.matches('[data-mnext]')) { month = shiftMonth(month, 1); render(); return; }
    if (el.matches('[data-new]')) { openEdit(null, { type: el.dataset.new }); return; }
    if (el.matches('[data-close]')) { closeSheet(); return; }
    if (el.matches('.tx[data-id]')) { const t = S.tx.find((x) => x.id === el.dataset.id); if (t) openEdit(t); return; }
    if (el.matches('[data-acc]')) { openAcc(el.dataset.acc); return; }
    if (el.matches('[data-undo]')) {
      const item = el.closest('.added-item'); removeTx(item.dataset.id); item.remove(); render(); vStatus('Removida. Toque para falar'); return;
    }
    if (el.matches('[data-edit]')) { const t = S.tx.find((x) => x.id === el.closest('.added-item').dataset.id); if (t) openEdit(t); return; }
  });

  $('#overlay').addEventListener('click', closeSheet);
  $('#orb').addEventListener('click', startListening);
  $('#vForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#vInput').value.trim(); if (!v) return;
    $('#vTranscript').textContent = v; $('#vInput').value = ''; handleSpoken(v);
  });
  $('#btnEye').addEventListener('click', () => { S.hide = !S.hide; save(); renderHeader(); });
  $('#typeSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setFormType(b.dataset.t); });
  $('#fTo').addEventListener('change', () => setFormType(formType));
  $('#fSave').addEventListener('click', saveForm);
  $('#fDelete').addEventListener('click', () => {
    const t = S.tx.find((x) => x.id === editing); if (!t) return;
    removeTx(t.id); closeSheet(); render();
    toast('Transação excluída', () => { S.tx.push(t); save(); render(); });
  });
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    filter = b.dataset.f; $$('#filters button').forEach((x) => x.classList.toggle('on', x === b)); renderExtrato();
  });
  $('#q').addEventListener('input', (e) => { query = e.target.value; renderExtrato(); });
  $('#addAcc').addEventListener('click', () => openAcc(null));
  $('#aSave').addEventListener('click', () => {
    const name = $('#aName').value.trim(); if (!name) { toast('Dê um nome à conta'); return; }
    const initial = P.parseNum(($('#aInitial').value || '0').replace(/\s/g, '').replace(/^-/, '')) * (/^\s*-/.test($('#aInitial').value) ? -1 : 1) || 0;
    if (editingAcc) Object.assign(accById(editingAcc), { name, initial });
    else S.accounts.push({ id: uid(), name, initial });
    save(); closeSheet(); render();
  });
  $('#aMain').addEventListener('click', () => {
    const i = S.accounts.findIndex((a) => a.id === editingAcc); if (i < 1) return;
    const [a] = S.accounts.splice(i, 1); S.accounts.unshift(a); save(); closeSheet(); render(); toast(a.name + ' agora é a principal');
  });
  $('#aDelete').addEventListener('click', () => {
    const a = accById(editingAcc); if (!a) return;
    const n = S.tx.filter((t) => t.account === a.id || t.to === a.id).length;
    const msg = n ? `Excluir "${a.name}"? As ${n} transações dela também serão apagadas.` : `Excluir "${a.name}"?`;
    if (!confirm(msg)) return;
    S.tx = S.tx.filter((t) => t.account !== a.id && t.to !== a.id);
    S.accounts = S.accounts.filter((x) => x.id !== a.id); save(); closeSheet(); render();
  });
  $('#setName').addEventListener('input', (e) => { S.name = e.target.value.trim(); save(); renderHeader(); });
  $('#btnExport').addEventListener('click', exportJSON);
  $('#btnCsv').addEventListener('click', exportCSV);
  $('#fileImport').addEventListener('change', (e) => { const f = e.target.files[0]; if (f) importJSON(f); e.target.value = ''; });
  $('#btnWipe').addEventListener('click', () => {
    if (!confirm('Apagar TODOS os dados? Isso não pode ser desfeito. Faça um backup antes.')) return;
    S = defaults(); save(); render(); toast('Dados apagados');
  });

  // instalar: esconde instruções se já estiver instalado
  const standalone = window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;
  if (standalone) $('#installCard').style.display = 'none';

  // atalho: abrir já no microfone (?voz=1)
  if (/[?&]voz=1/.test(location.search)) setTimeout(() => openVoice(false), 300);

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  render();
  window.__jef = { get state() { return S; }, handleSpoken, render };
})();
