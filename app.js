/* JEF Finanças — app (v2) */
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
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    send: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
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
  function bigMoney(v) {
    const s = fmt(v); const i = s.lastIndexOf(',');
    return i > 0 ? `${esc(s.slice(0, i))}<small>${esc(s.slice(i))}</small>` : esc(s);
  }
  const money = (s) => { const v = P.parseNum(String(s || '').replace(/\s|R\$/gi, '')); return v > 0 ? v : 0; };
  const PALETTE = ['#0B0B0B', '#C8102E', '#5A5A5A', '#9A9A9A', '#C9C9C7', '#E2A3AE', '#2B2B2B', '#7A1020'];
  const CAT_ICON = P.CATEGORY_ICONS;

  /* ---------- estado ---------- */
  function defaults() { return { name: '', income: 0, onboarded: false, tx: [], hide: false }; }
  function load() {
    let s;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    if (!s || !Array.isArray(s.tx)) return defaults();
    // migração da v1: transferências viram saídas; transferências entre contas próprias saem
    s.tx = s.tx.filter((t) => !(t.type === 'transfer' && t.to)).map((t) => {
      const n = { id: t.id, created: t.created, type: t.type === 'in' ? 'in' : 'out', amount: t.amount, desc: t.desc, category: t.category, date: t.date };
      if (t.type === 'transfer') n.category = 'Transferência';
      return n;
    });
    delete s.accounts;
    if (typeof s.income !== 'number') s.income = 0;
    return s;
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Não foi possível salvar'); } };
  let month = today().slice(0, 7);
  let filter = 'all';
  let query = '';
  let period = 'month';

  function stats(ym) {
    const list = S.tx.filter((t) => t.date.startsWith(ym));
    let inc = 0, out = 0;
    list.forEach((t) => { if (t.type === 'in') inc += t.amount; else out += t.amount; });
    const income = Number(S.income) || 0;
    const total = income + inc;
    return { list, income, inc, out, total, left: total - out };
  }
  const sortTx = (a, b) => b.date.localeCompare(a.date) || (b.created || 0) - (a.created || 0);
  const catOptions = (type) => (type === 'in' ? P.IN_LIST : P.OUT_LIST.concat('Transferência'));

  /* ---------- render ---------- */
  function txRow(t) {
    const icon = CAT_ICON[t.category] || (t.type === 'in' ? '💰' : '📦');
    const inc = t.type === 'in';
    return `<button class="tx" data-id="${t.id}"><span class="tx-ic">${icon}</span>
      <span class="tx-main"><b>${esc(t.desc)}</b><small>${esc(t.category)} · ${dayLabel(t.date)}</small></span>
      <span class="tx-amt ${inc ? 'pos' : 'neg'} money">${inc ? '+' : '−'}${esc(fmt(t.amount))}</span></button>`;
  }

  function renderHeader() {
    const h = new Date().getHours();
    $('#greet').textContent = h < 12 ? 'Bom dia,' : h < 18 ? 'Boa tarde,' : 'Boa noite,';
    $('#hname').textContent = S.name || 'Você';
    $('#avatar').textContent = (S.name || 'J').trim().charAt(0).toUpperCase();
    document.body.classList.toggle('hide', !!S.hide);
    $('#btnEye').innerHTML = ic(S.hide ? 'eyeoff' : 'eye');
  }

  function renderMonth() {
    $$('[data-month]').forEach((el) => {
      el.innerHTML = `<button data-mprev aria-label="Mês anterior"><i data-ic="left"></i></button><span>${monthLabel(month)}</span><button data-mnext aria-label="Próximo mês"><i data-ic="right"></i></button>`;
    });
  }

  function renderHome() {
    const st = stats(month);
    $('#totalCard').innerHTML = `
      <span class="label">Total de entradas · ${monthName(month)}</span>
      <div class="big money">${bigMoney(st.total)}</div>
      <div class="split">
        <div><span>Renda mensal</span><b class="money">${esc(fmt(st.income))}</b></div>
        <div><span>Entradas extras</span><b class="money">${esc(fmt(st.inc))}</b></div>
      </div>`;

    const pct = st.total > 0 ? Math.round((st.out / st.total) * 100) : (st.out > 0 ? 100 : 0);
    $('#summaryCard').innerHTML = `
      <span class="label">Resumo do mês</span>
      <div class="sum-row">
        <div><span class="label">Sobra</span><div class="v money ${st.left < 0 ? 'neg' : ''}">${st.left < 0 ? '−' : ''}${esc(fmt(Math.abs(st.left)))}</div></div>
        <div class="right"><span class="label">Saídas</span><div class="v money">${esc(fmt(st.out))}</div></div>
      </div>
      <div class="bar"><i class="${pct > 100 ? 'over' : ''}" style="width:${Math.min(pct, 100)}%"></i></div>
      <div class="bar-cap"><span>${pct}% gasto</span><span>${st.list.length} registro${st.list.length === 1 ? '' : 's'}</span></div>`;

    // gastos por categoria
    const byCat = {};
    st.list.filter((t) => t.type === 'out').forEach((t) => { byCat[t.category] = (byCat[t.category] || 0) + t.amount; });
    let cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
    if (cats.length > 6) { const rest = cats.slice(5).reduce((s, c) => s + c[1], 0); cats = cats.slice(0, 5).concat([['Outros', rest]]); }
    let body;
    if (!cats.length) body = '<div class="empty">Nenhum gasto em ' + monthName(month) + '.</div>';
    else {
      const R = 66, C = 2 * Math.PI * R, gap = cats.length > 1 ? 5 : 0; let off = 0;
      const arcs = cats.map(([, v], i) => {
        const len = Math.max((v / st.out) * C - gap, 1);
        const a = `<circle cx="84" cy="84" r="${R}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${len} ${C}" stroke-dashoffset="${-off}"/>`;
        off += (v / st.out) * C; return a;
      }).join('');
      body = `<div class="donut-wrap"><svg viewBox="0 0 168 168"><circle cx="84" cy="84" r="${R}" fill="none" stroke="#F0F0EE" stroke-width="12"/>${arcs}</svg>
          <div class="donut-center"><div><small>Total gasto</small><b class="money">${esc(fmt(st.out))}</b></div></div></div>
        <div class="legend">${cats.map(([c, v], i) => `<div><i style="background:${PALETTE[i % PALETTE.length]}"></i><span>${esc(c)}</span><b class="money">${esc(fmt(v))}</b><em>${Math.round((v / st.out) * 100)}%</em></div>`).join('')}</div>`;
    }
    $('#spendCard').innerHTML = `<div class="card-head"><span class="t">Gastos</span></div>${body}`;

    const recent = [...st.list].sort(sortTx).slice(0, 6);
    $('#recentCard').innerHTML = `<div class="card-head"><span class="t">Transações</span>${st.list.length > 6 ? '<button class="link" data-go="extrato">Ver tudo</button>' : ''}</div>
      ${recent.length ? recent.map(txRow).join('') : '<div class="empty">Toque no microfone e diga<br>“saiu 50 no mercado”.</div>'}`;
  }

  function renderExtrato() {
    const st = stats(month);
    $('#extSum').innerHTML = `
      <div><span>Entradas</span><b class="money">${esc(fmt(st.total))}</b></div>
      <div><span>Saídas</span><b class="neg money">${esc(fmt(st.out))}</b></div>
      <div><span>Sobra</span><b class="money ${st.left < 0 ? 'neg' : ''}">${esc(fmt(st.left))}</b></div>`;
    const q = P.strip(query.trim());
    let list = st.list.filter((t) => filter === 'all' || t.type === filter);
    if (q) list = list.filter((t) => P.strip(`${t.desc} ${t.category} ${t.amount}`).includes(q));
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

  function render() {
    document.body.classList.toggle('onboarding', !S.onboarded);
    renderHeader(); renderMonth(); renderHome(); renderExtrato();
    $('#setName').value = S.name || '';
    $('#setIncome').value = S.income ? S.income.toFixed(2).replace('.', ',') : '';
    paintIcons();
  }

  /* ---------- boas-vindas ---------- */
  function startOnboarding() {
    $('#obName').value = S.name || '';
    $('#obIncome').value = S.income ? S.income.toFixed(2).replace('.', ',') : '';
  }
  $('#obStart').addEventListener('click', () => {
    const name = $('#obName').value.trim();
    if (!name) { toast('Digite seu nome'); $('#obName').focus(); return; }
    const income = money($('#obIncome').value);
    if (!income) { toast('Informe quanto você ganha por mês'); $('#obIncome').focus(); return; }
    S.name = name; S.income = income; S.onboarded = true; save(); render();
  });
  $('#obName').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#obIncome').focus(); });
  $('#obIncome').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#obStart').click(); });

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

  /* ---------- transações ---------- */
  function addTx(d) {
    const type = d.type === 'in' ? 'in' : 'out';
    let category = d.category;
    if (!catOptions(type).includes(category)) category = type === 'in' ? 'Outras entradas' : 'Outros';
    const t = { id: uid(), created: Date.now(), type, amount: Math.round(d.amount * 100) / 100, desc: d.desc || (type === 'in' ? 'Entrada' : 'Saída'), category, date: d.date || today() };
    S.tx.push(t); save(); return t;
  }
  const removeTx = (id) => { S.tx = S.tx.filter((t) => t.id !== id); save(); };

  let editing = null, formType = 'out';
  function setFormType(type) {
    formType = type;
    $$('#typeSeg button').forEach((b) => b.classList.toggle('on', b.dataset.t === type));
    const cur = $('#fCat').value; const list = catOptions(type);
    const sel = list.includes(cur) ? cur : (type === 'in' ? 'Outras entradas' : 'Outros');
    $('#fCat').innerHTML = list.map((c) => `<option ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('');
  }
  function openEdit(t, preset = {}) {
    editing = t ? t.id : null;
    const d = t || { type: preset.type || 'out', amount: 0, desc: preset.desc || '', category: '', date: today() };
    $('#editTitle').textContent = t ? 'Editar' : 'Novo registro';
    $('#fAmount').value = d.amount ? d.amount.toFixed(2).replace('.', ',') : '';
    $('#fDesc').value = d.desc || '';
    $('#fDate').value = d.date;
    $('#fCat').innerHTML = `<option>${esc(d.category || '')}</option>`;
    setFormType(d.type);
    $('#fDelete').style.display = t ? '' : 'none';
    openSheet($('#editSheet'));
    if (!t) setTimeout(() => $('#fAmount').focus(), 320);
  }
  function saveForm() {
    const amount = money($('#fAmount').value);
    if (!amount) { toast('Informe um valor'); return; }
    const data = { type: formType, amount, desc: $('#fDesc').value.trim(), category: $('#fCat').value, date: $('#fDate').value || today() };
    if (!data.desc) data.desc = data.category.startsWith('Outr') ? (formType === 'in' ? 'Entrada' : 'Saída') : data.category;
    if (editing) { Object.assign(S.tx.find((x) => x.id === editing), data); save(); toast('Atualizado'); }
    else { const t = addTx(data); toast('Adicionado', () => { removeTx(t.id); render(); }); }
    closeSheet(); render();
  }

  /* ---------- voz ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null, listening = false;
  const vStatus = (m) => { $('#vStatus').textContent = m; };
  function openVoice(autoStart) {
    $('#vTranscript').textContent = ''; $('#added').innerHTML = '';
    openSheet($('#voiceSheet'));
    if (autoStart) startListening(); else vStatus(SR ? 'Toque e fale' : 'Use o 🎤 do teclado no campo abaixo');
  }
  function startListening() {
    if (!SR) { vStatus('Voz indisponível aqui. Use o 🎤 do teclado abaixo.'); $('#vInput').focus(); return; }
    if (listening) { stopListening(); return; }
    try {
      rec = new SR(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      let finalText = '', lastText = '', failed = false;
      $('#vTranscript').textContent = '';
      rec.onstart = () => { listening = true; $('#orb').classList.add('on'); vStatus('Ouvindo…'); };
      rec.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i]; if (r.isFinal) finalText += r[0].transcript + ' '; else interim += r[0].transcript;
        }
        lastText = (finalText + interim).trim(); $('#vTranscript').textContent = lastText;
      };
      rec.onerror = (e) => {
        failed = true;
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') vStatus('Permita o microfone em Ajustes › Safari, ou use o 🎤 do teclado.');
        else if (e.error === 'no-speech') vStatus('Não ouvi nada. Toque e tente de novo.');
        else vStatus('Não consegui ouvir. Tente de novo ou digite.');
      };
      rec.onend = () => {
        listening = false; $('#orb').classList.remove('on');
        const txt = (finalText.trim() || lastText).trim();
        if (txt) handleSpoken(txt); else if (!failed) vStatus('Toque e fale');
      };
      rec.start();
    } catch (err) { listening = false; vStatus('Não foi possível usar o microfone. Use o 🎤 do teclado.'); }
  }
  function stopListening() { if (rec && listening) { try { rec.stop(); } catch (e) { /* ignora */ } } }

  function handleSpoken(text) {
    const results = P.parseMany(text, { accounts: [] });
    if (!results.length) results.push({ ok: false, text });
    let ok = 0;
    results.forEach((r) => {
      if (r.ok) { const t = addTx(r); ok++; addedItem(t); } else failedItem(r);
    });
    // se o registro caiu em outro mês, mostra esse mês
    const last = S.tx[S.tx.length - 1];
    if (ok && last && !last.date.startsWith(month)) month = last.date.slice(0, 7);
    render();
    vStatus(ok ? `✓ ${ok === 1 ? 'Adicionado' : ok + ' adicionados'} · toque para falar mais` : 'Não entendi o valor. Ex.: “saiu 50 no mercado”.');
  }
  function addedItem(t) {
    const inc = t.type === 'in';
    const el = document.createElement('div');
    el.className = 'added-item'; el.dataset.id = t.id;
    el.innerHTML = `<span class="tx-ic">${CAT_ICON[t.category] || (inc ? '💰' : '📦')}</span>
      <span class="tx-main"><b>${esc(t.desc)}</b><small>${inc ? 'Entrada' : 'Saída'} · ${esc(t.category)} · ${dayLabel(t.date)}</small></span>
      <span class="tx-amt ${inc ? 'pos' : 'neg'}">${inc ? '+' : '−'}${esc(fmt(t.amount))}</span>
      <span class="actions-mini"><button data-edit aria-label="Editar"><i data-ic="pencil"></i></button><button data-undo aria-label="Desfazer"><i data-ic="x"></i></button></span>`;
    $('#added').prepend(el); paintIcons(el);
  }
  function failedItem(r) {
    const el = document.createElement('div');
    el.className = 'added-item fail';
    el.innerHTML = `<span class="tx-ic">?</span><span class="tx-main"><b>Não entendi o valor</b><small>“${esc(r.text)}”</small></span>
      <span class="actions-mini"><button data-manual aria-label="Preencher"><i data-ic="pencil"></i></button></span>`;
    el.querySelector('[data-manual]').onclick = () => openEdit(null, { type: r.type === 'in' ? 'in' : 'out', desc: r.desc || '' });
    $('#added').prepend(el); paintIcons(el);
  }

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
    if (period === 'month') {
      const st = stats(month);
      return {
        title: `Extrato de ${monthLabel(month)}`, file: `extrato-${month}`,
        list: [...st.list].sort((a, b) => a.date.localeCompare(b.date) || (a.created || 0) - (b.created || 0)),
        summary: [['Renda mensal', st.income], ['Entradas extras', st.inc], ['Total de entradas', st.total], ['Saídas', -st.out], ['Sobra', st.left]],
      };
    }
    const list = [...S.tx].sort((a, b) => a.date.localeCompare(b.date) || (a.created || 0) - (b.created || 0));
    const inc = list.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
    const out = list.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
    return { title: 'Extrato completo', file: 'extrato-completo', list, summary: [['Entradas registradas', inc], ['Saídas', -out], ['Diferença', inc - out]] };
  }
  const pdfTxt = (x) => String(x).replace(/\u00a0|\u202f/g, ' ');
  async function downloadPDF() {
    const r = reportData();
    if (!r.list.length && period === 'all') { toast('Nada para exportar'); return; }
    toast('Gerando PDF…');
    try {
      await loadScript('vendor/jspdf.umd.min.js'); await loadScript('vendor/jspdf.plugin.autotable.min.js');
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      const W = doc.internal.pageSize.getWidth();
      doc.setFillColor(11, 11, 11); doc.rect(0, 0, W, 30, 'F');
      doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text('JEF Finanças', 14, 14);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(`${r.title} · ${S.name || ''}`, 14, 22);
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
        head: [['Data', 'Descrição', 'Categoria', 'Tipo', { content: 'Valor', styles: { halign: 'right' } }]],
        body: r.list.length ? r.list.map((t) => [brDate(t.date), t.desc, t.category, t.type === 'in' ? 'Entrada' : 'Saída', pdfTxt((t.type === 'in' ? '+ ' : '- ') + fmt(t.amount))]) : [['', 'Nenhum registro no período', '', '', '']],
        headStyles: { fillColor: [11, 11, 11], textColor: 255, fontStyle: 'bold' },
        styles: { fontSize: 9.5, cellPadding: 2.6, lineColor: [236, 236, 234], lineWidth: { bottom: 0.2 } },
        alternateRowStyles: { fillColor: [248, 248, 246] },
        columnStyles: { 0: { cellWidth: 22 }, 3: { cellWidth: 20 }, 4: { halign: 'right', cellWidth: 32 } },
        didParseCell: (d) => { if (d.section === 'body' && d.column.index === 4 && String(d.cell.raw).startsWith('-')) d.cell.styles.textColor = [200, 16, 46]; },
      });
      const pages = doc.getNumberOfPages();
      for (let i = 1; i <= pages; i++) { doc.setPage(i); doc.setFontSize(8); doc.setTextColor(150); doc.text(`${i}/${pages}`, W - 14, 290, { align: 'right' }); }
      await shareOrDownload(doc.output('blob'), `${r.file}.pdf`);
    } catch (e) { toast('Não foi possível gerar o PDF'); }
  }
  async function downloadXLSX() {
    const r = reportData();
    if (!r.list.length && period === 'all') { toast('Nada para exportar'); return; }
    toast('Gerando planilha…');
    try {
      await loadScript('vendor/xlsx.mini.min.js');
      const X = window.XLSX;
      const rows = [['JEF Finanças — ' + r.title], [S.name || ''], []];
      r.summary.forEach(([k, v]) => rows.push([k, '', '', '', v]));
      rows.push([]);
      const headRow = rows.length;
      rows.push(['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor']);
      r.list.forEach((t) => rows.push([parseDate(t.date), t.desc, t.category, t.type === 'in' ? 'Entrada' : 'Saída', t.type === 'in' ? t.amount : -t.amount]));
      const ws = X.utils.aoa_to_sheet(rows, { cellDates: true });
      const cur = '"R$" #,##0.00;[Red]-"R$" #,##0.00';
      for (let i = 3; i < rows.length; i++) {
        const c = ws[X.utils.encode_cell({ r: i, c: 4 })]; if (c && typeof c.v === 'number') c.z = cur;
        const d = ws[X.utils.encode_cell({ r: i, c: 0 })]; if (d && i > headRow) d.z = 'dd/mm/yyyy';
      }
      ws['!cols'] = [{ wch: 12 }, { wch: 32 }, { wch: 16 }, { wch: 10 }, { wch: 16 }];
      ws['!autofilter'] = { ref: X.utils.encode_range({ s: { r: headRow, c: 0 }, e: { r: Math.max(rows.length - 1, headRow), c: 4 } }) };
      const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, 'Extrato');
      const buf = X.write(wb, { bookType: 'xlsx', type: 'array' });
      await shareOrDownload(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), `${r.file}.xlsx`);
    } catch (e) { toast('Não foi possível gerar a planilha'); }
  }

  /* ---------- backup ---------- */
  function exportJSON() {
    const json = JSON.stringify({ app: 'JEFFinancas', version: 2, exportedAt: new Date().toISOString(), data: S }, null, 2);
    shareOrDownload(new Blob([json], { type: 'application/json' }), `jeffinancas-backup-${today()}.json`);
  }
  function importJSON(file) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const obj = JSON.parse(fr.result); const d = obj.data || obj;
        if (!Array.isArray(d.tx)) throw new Error('formato');
        if (!confirm(`Importar backup com ${d.tx.length} registros? Os dados atuais serão substituídos.`)) return;
        localStorage.setItem(KEY, JSON.stringify(d)); S = load(); S.onboarded = true; save(); render(); toast('Backup importado');
      } catch (e) { toast('Arquivo inválido'); }
    };
    fr.readAsText(file);
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button');
    if (!el) return;
    if (el.matches('[data-voice]')) return openVoice(true);
    if (el.matches('.tab')) return go(el.dataset.view);
    if (el.matches('[data-go]')) return go(el.dataset.go);
    if (el.matches('[data-mprev]')) { month = shiftMonth(month, -1); return render(); }
    if (el.matches('[data-mnext]')) { month = shiftMonth(month, 1); return render(); }
    if (el.matches('[data-close]')) return closeSheet();
    if (el.matches('.tx[data-id]')) { const t = S.tx.find((x) => x.id === el.dataset.id); if (t) openEdit(t); return; }
    if (el.matches('[data-undo]')) { const it = el.closest('.added-item'); removeTx(it.dataset.id); it.remove(); render(); vStatus('Removido · toque para falar'); return; }
    if (el.matches('[data-edit]')) { const t = S.tx.find((x) => x.id === el.closest('.added-item').dataset.id); if (t) openEdit(t); }
  });
  $('#overlay').addEventListener('click', closeSheet);
  $('#orb').addEventListener('click', startListening);
  $('#vForm').addEventListener('submit', (e) => {
    e.preventDefault(); const v = $('#vInput').value.trim(); if (!v) return;
    $('#vTranscript').textContent = v; $('#vInput').value = ''; handleSpoken(v);
  });
  $('#btnEye').addEventListener('click', () => { S.hide = !S.hide; save(); renderHeader(); paintIcons(); });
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
  $('#q').addEventListener('input', (e) => { query = e.target.value; renderExtrato(); });
  $('#btnDownload').addEventListener('click', () => { $('#periodMonth').textContent = monthLabel(month).replace(/^./, (c) => c.toUpperCase()); openSheet($('#dlSheet')); });
  $('#periodSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; period = b.dataset.p; $$('#periodSeg button').forEach((x) => x.classList.toggle('on', x === b)); });
  $('#dlPdf').addEventListener('click', downloadPDF);
  $('#dlXlsx').addEventListener('click', downloadXLSX);
  $('#setName').addEventListener('input', (e) => { S.name = e.target.value.trim(); save(); renderHeader(); paintIcons(); });
  $('#setIncome').addEventListener('change', (e) => { S.income = money(e.target.value); save(); render(); });
  $('#btnExport').addEventListener('click', exportJSON);
  $('#fileImport').addEventListener('change', (e) => { const f = e.target.files[0]; if (f) importJSON(f); e.target.value = ''; });
  $('#btnWipe').addEventListener('click', () => {
    if (!confirm('Apagar TODOS os dados? Isso não pode ser desfeito.')) return;
    S = defaults(); save(); startOnboarding(); render();
  });

  if (window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches) $('#installCard').style.display = 'none';
  if (/[?&]voz=1/.test(location.search) && S.onboarded) setTimeout(() => openVoice(false), 300);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

  startOnboarding();
  render();
  window.__jef = { get state() { return S; }, handleSpoken, render, downloadPDF, downloadXLSX };
})();
