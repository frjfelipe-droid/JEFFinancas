/* JEF Finanças — interpretador de frases em português
 * Transforma "gastei 50 reais no mercado" em uma transação.
 * Funciona no navegador (window.JEFParser) e no Node (module.exports) para testes.
 */
(function (root) {
  'use strict';

  const strip = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  const NUM = {
    zero: 0, um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9,
    dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezasseis: 16,
    dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60,
    setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300,
    trezentas: 300, quatrocentos: 400, quatrocentas: 400, quinhentos: 500, quinhentas: 500, seiscentos: 600,
    seiscentas: 600, setecentos: 700, setecentas: 700, oitocentos: 800, oitocentas: 800, novecentos: 900, novecentas: 900,
  };
  const MULT = { mil: 1000, milhao: 1e6, milhoes: 1e6 };
  const CURRENCY = new Set(['reais', 'real', 'conto', 'contos', 'pila', 'pilas', 'paus']);

  const INCOME_STRONG = new Set(['recebi', 'recebemos', 'receber', 'recebido', 'ganhei', 'ganhamos', 'entrou', 'entraram',
    'caiu', 'cairam', 'vendi', 'vendemos', 'rendeu', 'renderam', 'depositaram', 'receita', 'entrada']);
  const INCOME_WEAK = new Set(['salario', 'reembolso', 'freela', 'freelance', 'rendimento', 'rendimentos', 'dividendos', 'bonus', 'comissao']);
  const TRANSFER = new Set(['transferi', 'transferir', 'transfere', 'transferencia', 'transferido', 'transferimos', 'passei',
    'movi', 'mover', 'guardei', 'guardar', 'apliquei', 'aplicar', 'investi', 'investir', 'pix', 'mandei', 'enviei',
    'depositei', 'transf']);
  const EXPENSE = new Set(['gastei', 'gasto', 'gastar', 'gastamos', 'paguei', 'pagar', 'pago', 'pagamos', 'comprei', 'comprar',
    'compramos', 'compra', 'saiu', 'emprestei', 'empresto', 'emprestar', 'emprestamos', 'saida', 'despesa', 'debitou', 'debito', 'perdi', 'torrei']);

  const FILLER = new Set(['eu', 'a', 'o', 'as', 'os', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das', 'no', 'na',
    'nos', 'nas', 'em', 'com', 'pra', 'para', 'pro', 'pros', 'pras', 'pelo', 'pela', 'por', 'e', 'mais', 'hoje', 'ontem',
    'anteontem', 'agora', 'que', 'tambem', 'ai', 'la', 'so', 'reais', 'real', 'r$', 'centavos', 'centavo', 'valor',
    'fiz', 'foi', 'foram', 'teve', 'tive', 'me', 'meu', 'minha', 'depois', 'acabei', 'acabou', 'conta',
    'pagou', 'pagaram', 'mandou', 'mandaram', 'transferiu', 'transferiram', 'enviou', 'enviaram', 'deu', 'deram',
    'devolveu', 'devolveram', 'depositou', 'emprestou', 'emprestaram', 'emprestado', 'emprestada', 'peguei', 'via', 'categoria']);
  const LEAD_EXTRA = new Set([...TRANSFER, ...EXPENSE, ...INCOME_STRONG]);
  const TO_PREP = new Set(['para', 'pra', 'pro', 'na', 'no', 'em', 'pela', 'pelo', 'nas', 'nos']);
  const FROM_PREP = new Set(['de', 'do', 'da', 'desde', 'dos', 'das']);
  const ARTICLE = new Set(['o', 'a', 'os', 'as', 'meu', 'minha']);

  const PLACES = { banco: 'Banco', carteira: 'Carteira', nubank: 'Nubank', itau: 'Itaú', bradesco: 'Bradesco', santander: 'Santander',
    caixa: 'Caixa', inter: 'Inter', c6: 'C6', picpay: 'PicPay', poupanca: 'Poupança', dinheiro: 'Dinheiro', pix: 'Pix',
    cartao: 'Cartão', debito: 'Débito', credito: 'Crédito', especie: 'Dinheiro', bb: 'Banco do Brasil', sicoob: 'Sicoob', neon: 'Neon', will: 'Will' };
  const PLACE_PREP = new Set(['no', 'na', 'pelo', 'pela', 'do', 'da', 'via', 'em', 'pro', 'pra', 'para', 'de', 'com', 'nos']);
  const CATEGORIES_OUT = [
    ['Compras', ['mercado livre', 'shopee', 'shein', 'amazon', 'magalu', 'aliexpress', 'roupa', 'roupas', 'sapato', 'tenis', 'loja', 'shopping', 'presente', 'eletronico', 'celular novo']],
    ['Mercado', ['mercado', 'supermercado', 'feira', 'hortifruti', 'atacadao', 'assai', 'carrefour', 'padaria', 'acougue', 'sacolao']],
    ['Alimentação', ['ifood', 'i food', 'restaurante', 'lanche', 'lanchonete', 'almoco', 'jantar', 'janta', 'pizza', 'hamburguer', 'burger', 'cafe', 'comida', 'delivery', 'sorvete', 'acai', 'marmita', 'pastel', 'sushi', 'mcdonalds', 'rappi']],
    ['Transporte', ['uber', '99', 'taxi', 'onibus', 'metro', 'gasolina', 'combustivel', 'posto', 'estacionamento', 'pedagio', 'etanol', 'oficina', 'mecanico', 'ipva', 'carro', 'moto', 'trem', 'bilhete unico']],
    ['Contas', ['luz', 'energia', 'agua', 'internet', 'gas', 'telefone', 'celular', 'plano do celular', 'conta de luz', 'conta de agua', 'boleto']],
    ['Moradia', ['aluguel', 'condominio', 'iptu', 'reforma', 'moveis', 'casa', 'faxina', 'diarista']],
    ['Saúde', ['farmacia', 'remedio', 'remedios', 'medico', 'consulta', 'exame', 'exames', 'dentista', 'hospital', 'plano de saude', 'academia', 'psicologo', 'terapia', 'drogasil', 'droga raia', 'raia', 'pague menos', 'panvel', 'drogaria']],
    ['Assinaturas', ['netflix', 'spotify', 'prime video', 'disney', 'hbo', 'max', 'youtube', 'icloud', 'assinatura', 'chatgpt', 'deezer', 'globoplay', 'apple']],
    ['Lazer', ['cinema', 'bar', 'show', 'festa', 'balada', 'cerveja', 'jogo', 'ingresso', 'parque', 'role', 'churrasco', 'praia']],
    ['Viagem', ['viagem', 'hotel', 'airbnb', 'passagem', 'passagens', 'aviao', 'pousada']],
    ['Educação', ['curso', 'faculdade', 'escola', 'livro', 'livros', 'mensalidade', 'material escolar', 'aula']],
    ['Pets', ['pet', 'petshop', 'racao', 'veterinario', 'cachorro', 'gato', 'banho e tosa']],
    ['Empréstimos', ['emprestei', 'empresto', 'emprestar', 'emprestimo', 'emprestimos', 'parcela do emprestimo']],
    ['Cartão', ['fatura', 'cartao de credito', 'fatura do cartao']],
    ['Impostos', ['imposto', 'impostos', 'das', 'taxa', 'multa', 'darf']],
  ];
  const CATEGORIES_IN = [
    ['Salário', ['salario', 'pagamento do trabalho', 'holerite', 'adiantamento', 'vale', 'decimo terceiro', 'ferias']],
    ['Freelance', ['freela', 'freelance', 'projeto', 'cliente', 'servico', 'job', 'bico']],
    ['Vendas', ['vendi', 'venda', 'vendemos', 'vendas']],
    ['Reembolso', ['reembolso', 'devolucao', 'estorno']],
    ['Rendimentos', ['rendeu', 'rendimento', 'rendimentos', 'juros', 'dividendos', 'cdb', 'tesouro']],
    ['Empréstimos', ['me emprestou', 'me emprestaram', 'emprestado', 'emprestada', 'emprestimo', 'emprestimos', 'me devolveu', 'me devolveram']],
    ['Presente', ['presente', 'me deu', 'me deram', 'mesada']],
  ];
  [CATEGORIES_OUT, CATEGORIES_IN].forEach((list) => list.forEach((c) => { const n = strip(c[0]); if (n !== 'cartao' && !c[1].includes(n)) c[1].push(n); }));

  const CATEGORY_ICONS = {
    'Mercado': '🛒', 'Alimentação': '🍔', 'Transporte': '🚗', 'Contas': '💡', 'Moradia': '🏠', 'Saúde': '💊',
    'Assinaturas': '📺', 'Lazer': '🎉', 'Viagem': '✈️', 'Compras': '🛍️', 'Educação': '📚', 'Pets': '🐾',
    'Cartão': '💳', 'Empréstimos': '🤝', 'Impostos': '🧾', 'Outros': '📦', 'Salário': '💼', 'Freelance': '💻', 'Vendas': '🏷️',
    'Reembolso': '↩️', 'Rendimentos': '📈', 'Presente': '🎁', 'Outras entradas': '💰', 'Transferência': '🔁',
  };
  const OUT_LIST = CATEGORIES_OUT.map((c) => c[0]).concat('Outros');
  const IN_LIST = CATEGORIES_IN.map((c) => c[0]).concat('Outras entradas');

  function parseNum(s) {
    s = String(s).trim().replace(/^r\$\s*/i, '');
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) return parseFloat(s.replace(/\./g, '').replace(',', '.'));
    if (/^\d+,\d+$/.test(s)) return parseFloat(s.replace(',', '.'));
    if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(s)) return parseFloat(s.replace(/,/g, ''));
    if (/^\d+(\.\d+)?$/.test(s)) return parseFloat(s);
    return NaN;
  }
  const isNum = (k) => !!k && /^\d[\d.,]*$/.test(k) && !isNaN(parseNum(k));

  function tokenize(text) {
    const t = String(text)
      .replace(/r\$\s*/gi, ' R$ ')
      .replace(/(\d)(reais|real|k)\b/gi, '$1 $2')
      .replace(/(\d)\s*k\b/gi, '$1 mil');
    return t.split(/\s+/).filter(Boolean).map((raw) => {
      let key = strip(raw);
      if (key !== 'r$') key = key.replace(/^[^\w]+|[^\w]+$/g, '');
      const cleanRaw = raw.replace(/^[^\wÀ-ÿ$]+|[^\wÀ-ÿ]+$/g, '');
      return { raw: cleanRaw, key };
    }).filter((x) => x.key);
  }

  const isNumWord = (k) => k in NUM || k in MULT;
  function wordsToNumber(ws) {
    let total = 0, cur = 0;
    for (const w of ws) {
      if (w in NUM) cur += NUM[w];
      else { total += (cur || 1) * MULT[w]; cur = 0; }
    }
    return total + cur;
  }

  function mergeNumberWords(tokens) {
    const out = [];
    let i = 0;
    while (i < tokens.length) {
      const k = tokens[i].key;
      if (isNumWord(k)) {
        let j = i; const words = [];
        while (j < tokens.length) {
          const kj = tokens[j].key;
          if (isNumWord(kj)) { words.push(kj); j++; continue; }
          if (kj === 'e' && words.length && j + 1 < tokens.length && isNumWord(tokens[j + 1].key)) { j++; continue; }
          break;
        }
        const next = tokens[j] && tokens[j].key;
        const lonelyArticle = words.length === 1 && (words[0] === 'um' || words[0] === 'uma') && !(next && CURRENCY.has(next));
        if (lonelyArticle) { out.push(tokens[i]); i++; continue; }
        // "2 mil" / "1,5 mil"
        if (words.length === 1 && MULT[words[0]] && out.length && isNum(out[out.length - 1].key)) {
          const prev = out[out.length - 1];
          const v = parseNum(prev.key) * MULT[words[0]];
          out[out.length - 1] = { raw: String(v), key: String(v), big: true };
          i = j; continue;
        }
        const v = wordsToNumber(words);
        out.push({ raw: String(v), key: String(v), big: words.some((w) => MULT[w]) });
        i = j; continue;
      }
      out.push(tokens[i]); i++;
    }
    return out;
  }

  function addDays(base, n) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + n);
    return ymd(d);
  }
  function ymd(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function matchCategory(joined, list) {
    for (const [name, kws] of list) {
      for (const kw of kws) if (joined.includes(' ' + kw + ' ')) return name;
    }
    return null;
  }

  function detectType(keys) {
    const set = new Set(keys);
    for (let i = 0; i < keys.length - 1; i++) {
      if (keys[i] === 'me' && /^(pagou|pagaram|deu|deram|mandou|mandaram|transferiu|transferiram|enviou|enviaram|devolveu|devolveram|depositou|emprestou|emprestaram)$/.test(keys[i + 1])) return { type: 'in', explicit: true };
      if (/^(peguei|pegamos|pegar|consegui)$/.test(keys[i]) && keys.slice(i + 1).some((k) => /^(emprestado|emprestada|emprestimo)$/.test(k))) return { type: 'in', explicit: true };
      if (keys[i] === 'pix' && keys[i + 1] === 'recebido') return { type: 'in', explicit: true };
    }
    if ([...set].some((k) => INCOME_STRONG.has(k))) return { type: 'in', explicit: true };
    const weak = new Set(['pix', 'mandei', 'enviei']);
    if ([...set].some((k) => TRANSFER.has(k) && !weak.has(k))) return { type: 'transfer', explicit: true };
    if ([...set].some((k) => EXPENSE.has(k))) return { type: 'out', explicit: true };
    if ([...set].some((k) => weak.has(k))) return { type: 'transfer', explicit: true };
    if ([...set].some((k) => INCOME_WEAK.has(k))) return { type: 'in', explicit: true };
    return { type: 'out', explicit: false };
  }

  /**
   * parse(text, { accounts:[{id,name}], defaultAccount, now }, forced:{type,date})
   */
  function parse(text, opts = {}, forced = {}) {
    const accounts = opts.accounts || [];
    const now = opts.now ? new Date(opts.now) : new Date();
    const defaultAccount = opts.defaultAccount || (accounts[0] && accounts[0].id) || null;

    let tokens = mergeNumberWords(tokenize(text));
    const used = new Array(tokens.length).fill(false);
    const keys = tokens.map((t) => t.key);

    // ---------- valor ----------
    let best = -1, bestScore = -Infinity, bestVal = 0;
    tokens.forEach((t, i) => {
      if (!isNum(t.key)) return;
      const prev = keys[i - 1], next = keys[i + 1];
      let score = 0;
      if (prev === 'r$') score += 3;
      if (CURRENCY.has(next)) score += 3;
      if (t.big) score += 1;
      if (t.key.includes(',')) score += 1;
      if (prev === 'dia') score -= 6;
      if (next === 'centavos' || next === 'centavo') score -= 2;
      const v = parseNum(t.key);
      if (score > bestScore || (score === bestScore && v > bestVal)) { best = i; bestScore = score; bestVal = v; }
    });

    let amount = 0;
    if (best >= 0) {
      amount = parseNum(tokens[best].key);
      used[best] = true;
      if (keys[best - 1] === 'r$') used[best - 1] = true;
      let j = best + 1;
      if (keys[j] === 'centavos' || keys[j] === 'centavo') { amount = amount / 100; used[j] = true; j++; }
      else {
        const hadCurrency = CURRENCY.has(keys[j]);
        if (hadCurrency) { used[j] = true; j++; }
        // "50 reais e 90 centavos"
        if ((keys[j] === 'e' || keys[j] === 'com') && isNum(keys[j + 1])) {
          const n = parseNum(keys[j + 1]);
          const hasCents = keys[j + 2] === 'centavos' || keys[j + 2] === 'centavo';
          if (n < 100 && (hasCents || hadCurrency)) {
            amount += n / 100; used[j] = used[j + 1] = true;
            if (hasCents) used[j + 2] = true;
          } else if (amount >= 1000 && amount % 1000 === 0 && n < 1000 && !hadCurrency) {
            // "2 mil e 500"
            amount += n; used[j] = used[j + 1] = true;
            if (CURRENCY.has(keys[j + 2])) used[j + 2] = true;
          }
        }
      }
      amount = Math.round(amount * 100) / 100;
    }
    // remove "r$" soltos
    keys.forEach((k, i) => { if (k === 'r$') used[i] = true; });

    // ---------- data ----------
    let date = null;
    keys.forEach((k, i) => {
      if (used[i]) return;
      if (k === 'hoje') { date = ymd(now); used[i] = true; }
      else if (k === 'ontem') { date = addDays(now, -1); used[i] = true; }
      else if (k === 'anteontem') { date = addDays(now, -2); used[i] = true; }
      else if (k === 'dia' && isNum(keys[i + 1]) && !used[i + 1]) {
        const d = parseInt(keys[i + 1], 10);
        if (d >= 1 && d <= 31) {
          let y = now.getFullYear(), m = now.getMonth();
          if (d > now.getDate()) { m -= 1; if (m < 0) { m = 11; y -= 1; } }
          const last = new Date(y, m + 1, 0).getDate();
          date = ymd(new Date(y, m, Math.min(d, last)));
          used[i] = used[i + 1] = true;
          if (keys[i - 1] === 'no' || keys[i - 1] === 'em') used[i - 1] = true;
        }
      }
    });
    if (!date) date = forced.date || ymd(now);

    // ---------- tipo ----------
    let { type, explicit } = detectType(keys);
    if (!explicit && forced.type) type = forced.type;

    // ---------- onde (no banco, na carteira, no pix...) ----------
    let where = '';
    for (let i = 0; i < keys.length; i++) {
      const pk = keys[i];
      if (used[i] || !PLACES[pk]) continue;
      if (pk === 'caixa' && keys[i + 1] === 'de') continue;
      let s = i;
      if (ARTICLE.has(keys[s - 1]) && keys[s - 1] !== 'meu' && keys[s - 1] !== 'minha') s--;
      if (keys[s - 1] === 'meu' || keys[s - 1] === 'minha') s--;
      if (!PLACE_PREP.has(keys[s - 1])) continue;
      s--;
      where = PLACES[pk];
      for (let k = s; k <= i; k++) used[k] = true;
      break;
    }

    // ---------- categoria falada ("categoria lazer") ----------
    let spokenCat = null;
    const allCats = (opts.customCategories || []).concat(OUT_LIST.map((n) => ({ name: n, type: 'out' })), IN_LIST.map((n) => ({ name: n, type: 'in' })));
    const ci = keys.indexOf('categoria');
    if (ci >= 0) {
      let j = ci + 1; if (/^(de|da|do)$/.test(keys[j])) j++;
      for (const c of allCats) {
        const parts = strip(c.name).split(/\s+/);
        if (parts.every((p, k) => keys[j + k] === p || keys[j + k] === p.replace(/s$/, ''))) {
          spokenCat = c; used[ci] = true; for (let k = ci + 1; k < j + parts.length; k++) used[k] = true; break;
        }
      }
    }
    // categorias criadas pelo usuário, faladas em qualquer lugar
    if (!spokenCat) {
      for (const c of opts.customCategories || []) {
        const parts = strip(c.name).split(/\s+/);
        for (let i = 0; i + parts.length <= keys.length; i++) {
          if (parts.every((p, k) => keys[i + k] === p)) { spokenCat = c; break; }
        }
        if (spokenCat) break;
      }
    }

    // ---------- contas ----------
    const mentions = [];
    accounts.forEach((acc) => {
      const parts = strip(acc.name).split(/\s+/).filter(Boolean);
      const candidates = [parts];
      const lastWord = parts[parts.length - 1];
      if (parts.length > 1 && lastWord.length >= 4) candidates.push([lastWord]);
      for (const seq of candidates) {
        for (let i = 0; i + seq.length <= keys.length; i++) {
          if (seq.every((s, k) => keys[i + k] === s) && !used.slice(i, i + seq.length).some(Boolean)) {
            let s = i, role = null;
            if (ARTICLE.has(keys[s - 1])) s--;
            if (FROM_PREP.has(keys[s - 1])) { role = 'from'; s--; }
            else if (TO_PREP.has(keys[s - 1])) { role = 'to'; s--; }
            mentions.push({ id: acc.id, start: s, end: i + seq.length, role, pos: i });
            for (let k = s; k < i + seq.length; k++) used[k] = true;
            break;
          }
        }
      }
    });
    mentions.sort((a, b) => a.pos - b.pos);

    let account = defaultAccount, to = null, toName = '';
    if (type === 'transfer') {
      const from = mentions.find((m) => m.role === 'from');
      const dest = mentions.find((m) => m.role === 'to') || mentions.find((m) => m !== from && !m.role);
      if (from) account = from.id;
      if (dest && dest.id !== account) to = dest.id;
      if (!from && dest && dest.id === account) {
        // ex.: "guardei 200 no banco" com banco principal: tenta outra conta de origem
        const other = accounts.find((a) => a.id !== dest.id);
        if (other) { account = other.id; to = dest.id; }
      }
      if (!to) {
        // destino externo: "para o João"
        for (let i = 0; i < keys.length; i++) {
          if (used[i] || !/^(para|pra|pro)$/.test(keys[i])) continue;
          let s = i + 1;
          if (ARTICLE.has(keys[s])) s++;
          const words = [];
          let e = s;
          while (e < keys.length && !used[e] && words.length < 4 && !(FILLER.has(keys[e]) && keys[e] !== 'e' && words.length)) {
            if (FILLER.has(keys[e]) && !words.length) break;
            words.push(tokens[e].raw); e++;
          }
          if (words.length) {
            toName = words.map(cap).join(' ');
            for (let k = i; k < e; k++) used[k] = true;
            break;
          }
        }
      }
    } else if (mentions.length) {
      account = mentions[0].id;
    }

    // ---------- descrição ----------
    const rest = tokens.filter((_, i) => !used[i]);
    let a = 0, b = rest.length;
    while (a < b && (FILLER.has(rest[a].key) || LEAD_EXTRA.has(rest[a].key) || isNum(rest[a].key))) a++;
    while (b > a && (FILLER.has(rest[b - 1].key) || isNum(rest[b - 1].key))) b--;
    let descTokens = rest.slice(a, b);
    let desc = descTokens.map((t) => t.raw).join(' ').replace(/\s+/g, ' ').trim();
    if (desc.length > 48) desc = desc.slice(0, 48).trim();

    // ---------- categoria ----------
    const joined = ' ' + keys.join(' ') + ' ';
    let category;
    const isLoan = / (emprestei|empresto|emprestar|emprestamos|emprestimo|emprestimos|emprestado|emprestada) | me (emprestou|emprestaram|devolveu|devolveram) /.test(joined);
    if (spokenCat) { category = spokenCat.name; if (spokenCat.type && spokenCat.type !== type && !explicit) type = spokenCat.type; }
    else if (isLoan) category = 'Empréstimos';
    else if (type === 'transfer') category = 'Transferência';
    else if (type === 'in') category = matchCategory(joined, CATEGORIES_IN) || 'Outras entradas';
    else category = matchCategory(joined, CATEGORIES_OUT) || 'Outros';

    // ---------- empréstimo: com quem ----------
    const lendVerb = / (emprestei|empresto|emprestar|emprestamos|emprestado|emprestada) | me (emprestou|emprestaram|devolveu|devolveram) /.test(joined);
    if (isLoan && lendVerb && !spokenCat) {
      let name = '';
      const meIdx = keys.findIndex((k, i) => k === 'me' && /^(emprestou|emprestaram|devolveu|devolveram)$/.test(keys[i + 1]));
      if (meIdx > 0) {
        const ws = tokens.slice(0, meIdx).filter((t, i) => !used[i] && !FILLER.has(t.key) && !LEAD_EXTRA.has(t.key) && !isNum(t.key));
        name = ws.map((t) => cap(t.raw)).join(' ');
      }
      if (!name) {
        for (let i = 0; i < keys.length; i++) {
          if (used[i] || !/^(para|pra|pro|pro|do|da|de|com)$/.test(keys[i])) continue;
          if (/^(do|da|de|com)$/.test(keys[i]) && type !== 'in') continue;
          let s = i + 1; if (ARTICLE.has(keys[s])) s++;
          const ws = [];
          while (s < keys.length && ws.length < 3 && !used[s] && !FILLER.has(keys[s]) && !isNum(keys[s]) && !/^(emprestimo|emprestado|emprestada)$/.test(keys[s])) { ws.push(cap(tokens[s].raw)); s++; }
          if (ws.length) { name = ws.join(' '); break; }
        }
      }
      if (type === 'out') desc = name ? 'Empréstimo para ' + name : 'Empréstimo';
      else if (meIdx >= 0 && /^devolve/.test(keys[meIdx + 1])) desc = name ? name + ' devolveu' : 'Devolução de empréstimo';
      else desc = name ? 'Empréstimo de ' + name : 'Empréstimo';
    }
    if (type === 'transfer' && !toName && !to && where && !desc) desc = 'Para ' + where;

    if (!desc) {
      if (type === 'transfer') {
        const nameOf = (id) => (accounts.find((x) => x.id === id) || {}).name;
        desc = toName ? 'Para ' + toName : (to && nameOf(account) ? nameOf(account) + ' → ' + nameOf(to) : 'Transferência');
      }
      else if (category !== 'Outros' && category !== 'Outras entradas') desc = category;
      else desc = type === 'in' ? 'Entrada' : 'Saída';
    } else if (type === 'transfer' && toName && !desc.toLowerCase().includes(toName.toLowerCase())) {
      desc = cap(desc) + ' para ' + toName;
    }

    return {
      ok: amount > 0,
      text: String(text).trim(),
      type, typeExplicit: explicit,
      amount, desc: cap(desc), category, where,
      account, to, toName, date,
    };
  }

  function splitUtterance(text) {
    const verbs = 'gastei|paguei|comprei|recebi|ganhei|transferi|guardei|passei|mandei|fiz|entrou|caiu|depois|tamb[eé]m|mais|vendi|investi|apliquei';
    const re = new RegExp(
      '\\s*(?:[.;!?]+\\s+|\\n+|,?\\s+e\\s+(?=(?:' + verbs + ')\\b)|,\\s*(?=(?:' + verbs + ')\\b)|,?\\s+e\\s+(?=(?:r\\$\\s*)?\\d)(?![\\d.,]+\\s*centavo))',
      'i'
    );
    const safe = String(text).replace(/\bmil\s+e\s+(?=(?:r\$\s*)?\d)/gi, 'mil\u0001');
    const parts = safe.split(re).map((s) => (s || '').replace(/\u0001/g, ' e ')).map((s) => (s || '').trim()).filter(Boolean);
    const merged = [];
    for (const p of parts) {
      const prev = merged[merged.length - 1];
      if (prev && /^(?:r\$\s*)?\d{1,3}(?:\s*(?:reais|real))?$/i.test(p) && /\bmil(\s+reais)?$/i.test(prev)) {
        merged[merged.length - 1] = prev + ' e ' + p;
      } else merged.push(p);
    }
    return merged;
  }

  function parseMany(text, opts = {}) {
    const segs = splitUtterance(text);
    const out = [];
    let prev = null;
    for (const s of segs) {
      const r = parse(s, opts, prev ? { type: prev.type } : {});
      r.dateExplicit = /\b(hoje|ontem|anteontem|dia\s+\d+)\b/i.test(strip(s));
      // "gastei 30 no uber ontem e 50 no mercado": sem verbo próprio, herda a data
      if (prev && !r.typeExplicit && !r.dateExplicit && prev.dateExplicit) { r.date = prev.date; r.dateExplicit = true; }
      if (!r.ok && !r.typeExplicit && out.length) continue; // pedaço sem valor e sem verbo: ignora
      out.push(r);
      prev = r;
    }
    return out;
  }


  /* ---------- mensagens / notificações de banco ---------- */
  const BANKS = { nubank: 'Nubank', itau: 'Itaú', bradesco: 'Bradesco', santander: 'Santander', caixa: 'Caixa', inter: 'Inter',
    c6: 'C6', picpay: 'PicPay', 'banco do brasil': 'Banco do Brasil', sicoob: 'Sicoob', neon: 'Neon', 'mercado pago': 'Mercado Pago', next: 'Next', original: 'Original', sicredi: 'Sicredi', btg: 'BTG' };
  const titleCase = (x) => x.toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()).replace(/\b(Da|De|Do|Das|Dos|E)\b/g, (w) => w.toLowerCase());
  function parseBank(text, opts = {}) {
    const t = String(text).replace(/\s+/g, ' ').trim();
    const k = strip(t);
    const m = t.match(/R\$\s*(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:,\d{1,2})?|\d+(?:\.\d{2}))/i);
    if (!m) return null;
    if (!/(pix|transfer|ted\b|doc\b|compra|aprovad|recebid|recebeu|enviad|debit|credit|cartao|pagamento|boleto|saque|deposit)/.test(k)) return null;
    const now = opts.now ? new Date(opts.now) : new Date();
    const amount = Math.round(parseNum(m[1]) * 100) / 100;
    const type = /(recebid|recebeu|voce recebeu|credito em conta|deposito recebido|entrou|caiu na sua conta|estorno|devolucao)/.test(k) ? 'in' : 'out';
    const after = t.slice(m.index + m[0].length), before = t.slice(0, m.index);
    const NAME = "([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9'&*.\\- ]{1,40}?)";
    const STOP = "(?=\\s*(?:[,;:()]|\\.(?:\\s|$)|$|\\s(?:em|no|na|nos|às|as|via|com|cpf|cnpj|chave|pelo|pela|hoje|ontem|valor|realizad|aprovad|foi|final)\\b|\\s\\d))";
    const preps = type === 'in' ? '(?:de|do|da|por)' : '(?:em|para|pra|no estabelecimento|na loja|loja|a)';
    const re = new RegExp('\\b' + preps + '\\s+' + NAME + STOP, 'gi');
    let who = '';
    for (const part of [after, before]) {
      let mm; re.lastIndex = 0;
      while ((mm = re.exec(part))) {
        const cand = mm[1].replace(/\*/g, ' ').replace(/\s+/g, ' ').trim();
        const ck = strip(cand);
        if (/^(r\$|sua conta|seu cartao|cartao|conta|credito|debito|pix|transferencia|compra|um pix|uma transferencia|forma|valor)/.test(ck)) continue;
        who = cand; break;
      }
      if (who) break;
    }
    if (who && who === who.toUpperCase()) who = titleCase(who);
    let where = '';
    if (/\bpix\b/.test(k)) where = 'Pix';
    else if (/(cartao|credito|debito)/.test(k)) where = 'Cartão';
    else for (const b in BANKS) if (k.includes(b)) { where = BANKS[b]; break; }
    let date = ymd(now);
    const dm = t.match(/\b(\d{2})\/(\d{2})(?:\/(\d{2,4}))?\b/);
    if (dm) {
      const d = +dm[1], mo = +dm[2] - 1; let y = dm[3] ? +dm[3] : now.getFullYear(); if (y < 100) y += 2000;
      const cand = new Date(y, mo, d);
      if (!isNaN(cand) && mo < 12 && d <= 31) { if (!dm[3] && cand > now) cand.setFullYear(y - 1); date = ymd(cand); }
    }
    const joined = ' ' + strip(who + ' ' + t).replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
    let category, desc;
    const isPixOrTransfer = /(pix|transfer|ted\b|doc\b)/.test(k);
    if (type === 'in') {
      category = matchCategory(joined, CATEGORIES_IN) || 'Outras entradas';
      desc = who ? (isPixOrTransfer ? (/pix/.test(k) ? 'Pix de ' : 'Transferência de ') + who : who) : (/pix/.test(k) ? 'Pix recebido' : isPixOrTransfer ? 'Transferência recebida' : 'Entrada');
    } else if (isPixOrTransfer && !/compra/.test(k)) {
      category = 'Transferência';
      desc = who ? (/pix/.test(k) ? 'Pix para ' : 'Transferência para ') + who : (/pix/.test(k) ? 'Pix enviado' : 'Transferência enviada');
    } else {
      category = (who && matchCategory(' ' + strip(who).replace(/[^\w\s]/g, ' ') + ' ', CATEGORIES_OUT)) || matchCategory(joined, CATEGORIES_OUT) || 'Outros';
      if (/boleto|pagamento de conta/.test(k) && category === 'Outros') category = 'Contas';
      desc = who || (/boleto/.test(k) ? 'Boleto' : /saque/.test(k) ? 'Saque' : 'Compra');
    }
    return { ok: amount > 0, bank: true, text: t, type, typeExplicit: true, amount, desc: cap(desc), category, where, date };
  }
  function parseBankText(text, opts = {}) {
    // separa várias notificações coladas juntas
    const lines = String(text).split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const chunks = []; let buf = '';
    for (const l of lines) {
      buf = buf ? buf + ' ' + l : l;
      if (/R\$\s*\d/.test(l)) { chunks.push(buf); buf = ''; }
    }
    if (buf && chunks.length) chunks[chunks.length - 1] += ' ' + buf; else if (buf) chunks.push(buf);
    return chunks.map((c) => parseBank(c, opts) || Object.assign(parse(c, opts), { bank: false }));
  }


  /* ---------- lembretes: "dia 7 tenho que pagar o João, me avisa dia 5" ---------- */
  const REMIND_RE = /(lembrete|lembra|lembrar|lembre|lembrando|tenho que pagar|tenho que receber|preciso pagar|preciso receber|vou pagar|vence|vencimento|agendar|agenda|nao esquecer|nao esqueca|me avisa|me avise|avisar)/;
  const FUTURE_PAY = /(\bdia\s+\S+.*\b(pagar|receber|cobrar)\b|\b(pagar|receber|cobrar)\b.*\bdia\s+\S+)/;
  const isReminderText = (k) => REMIND_RE.test(k) || FUTURE_PAY.test(k);
  function parseReminder(text, opts = {}) {
    const raw = String(text).replace(/\s+/g, ' ').trim();
    const k = strip(raw);
    if (!isReminderText(k)) return null;
    const now = opts.now ? new Date(opts.now) : new Date();
    const today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tokens = mergeNumberWords(tokenize(raw));
    const keys = tokens.map((t) => t.key);
    const used = new Array(tokens.length).fill(false);
    // datas citadas
    const dates = [];
    const nextDay = (d) => { let c = new Date(today0.getFullYear(), today0.getMonth(), d); if (c < today0) c = new Date(today0.getFullYear(), today0.getMonth() + 1, d); return c; };
    keys.forEach((kk, i) => {
      if (kk === 'dia' && isNum(keys[i + 1])) {
        const d = parseInt(keys[i + 1], 10);
        if (d >= 1 && d <= 31) { dates.push({ date: nextDay(d), i }); used[i] = used[i + 1] = true; if (/^(no|em|ate)$/.test(keys[i - 1])) used[i - 1] = true; }
      } else if (kk === 'amanha' && keys[i - 1] !== 'de') { dates.push({ date: new Date(today0.getTime() + 864e5), i }); used[i] = true; }
      else if (kk === 'hoje') { dates.push({ date: today0, i }); used[i] = true; }
    });
    const dm = raw.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);
    if (dm) { let y = dm[3] ? +dm[3] : today0.getFullYear(); if (y < 100) y += 2000; let c = new Date(y, +dm[2] - 1, +dm[1]); if (!dm[3] && c < today0) c.setFullYear(y + 1); dates.push({ date: c, i: -1 }); }
    if (!dates.length) return { needsDate: true, text: raw };
    dates.sort((a, b) => a.date - b.date);
    // ordem do mês: "dia 5 avisa, dia 7 paga" — se o aviso cai depois do vencimento no calendário, ajusta
    const due = dates[dates.length - 1].date;
    let alertDays = 2;
    if (dates.length > 1) alertDays = Math.round((due - dates[0].date) / 864e5);
    const ab = k.match(/(\d+|um|uma|dois|duas|tres|cinco|sete)\s+dias?\s+antes/);
    if (ab) alertDays = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, cinco: 5, sete: 7 }[ab[1]] || parseInt(ab[1], 10);
    if (/vespera|um dia antes|1 dia antes/.test(k)) alertDays = 1;
    if (/no proprio dia|no dia mesmo|so no dia/.test(k)) alertDays = 0;
    // valor (ignora os números dos dias)
    let amount = 0;
    tokens.forEach((t, i) => {
      if (used[i] || !isNum(t.key) || amount) return;
      const prev = keys[i - 1], next = keys[i + 1];
      if (prev === 'r$' || CURRENCY.has(next) || (!/^(dias?|antes)$/.test(next || '') && parseNum(t.key) >= 1 && !/\//.test(t.raw))) {
        if (/^(dias?)$/.test(next || '')) return;
        amount = parseNum(t.key); used[i] = true;
      }
    });
    if (amount && amount < 32 && !/r\$|reais|real/.test(k)) amount = 0; // provavelmente era um dia
    // título
    const kind = /(receber|cobrar|me paga|me pagar|vai me pagar)/.test(k) ? 'in' : 'out';
    let title = '';
    const vm = raw.match(/\b(pagar|receber|cobrar|comprar|transferir|depositar|renovar|mandar|enviar|devolver)\b\s*(.*)$/i);
    if (vm) {
      let rest = vm[2]
        .split(/[,.;!?]|\s(?:dia|no dia|r\$|todo|todos|me avisa|me avise|avisa|avise|lembra|lembre|antes|e depois|que ele|ele|ela|amanh[ãa]|hoje|at[ée])\b/i)[0]
        .replace(/\b(\d+[\d.,]*)\s*(reais|real)?\b/gi, '').replace(/^(o|a|os|as|pro|pra|para o|para a|para|ao|à|um|uma)\s+/i, '').replace(/^(de|do|da)\s+/i, (m) => (/^(receber|cobrar)$/i.test(vm[1]) ? m : '')).trim();
      rest = rest.split(' ').slice(0, 5).map((w) => (/^(de|da|do|das|dos|e|o|a|os|as|no|na)$/i.test(w) ? w.toLowerCase() : cap(w))).join(' ');
      title = cap(vm[1].toLowerCase()) + (rest ? ' ' + rest : '');
    }
    if (!title) {
      const p = parse(raw.replace(/\bdia\s+\S+/gi, '').replace(/\b(lembrete|lembra|lembrar|lembre|vence|vencimento|agendar|agenda|me avisa|me avise|avisar|tenho que|preciso|n[ãa]o esquecer)\b/gi, ''), opts);
      title = p.desc && !/^(Saída|Entrada)$/.test(p.desc) ? p.desc + (p.where ? ' · ' + p.where : '') : 'Pagamento';
    }
    const repeat = /(todo mes|todos os meses|mensal|todo dia \d+|todo dia)/.test(k) ? 'monthly' : 'none';
    return { reminder: true, text: raw, title, amount: Math.round(amount * 100) / 100, due: ymd(due), alertDays: Math.max(0, alertDays), kind, repeat };
  }

  const api = { parse, parseMany, parseBank, parseBankText, parseReminder, isReminder: (t) => isReminderText(strip(String(t))), parseNum, splitUtterance, CATEGORY_ICONS, OUT_LIST, IN_LIST, strip };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.JEFParser = api;
})(typeof window !== 'undefined' ? window : globalThis);
