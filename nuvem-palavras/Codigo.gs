/**
 * Nuvem de palavras: script do Google Sheets
 *
 * 1. Na planilha: Extensões > Apps Script. Cole este arquivo inteiro.
 * 2. Execute a função "configurar" uma vez e autorize.
 * 3. Implantar > Nova implantação > App da Web
 *    Executar como: Eu | Quem pode acessar: Qualquer pessoa
 *
 * O passo a passo completo está no README.md.
 */

const HORAS_DE_VIDA = 24;
const MAX_LETRAS_PALAVRA = 30;
const MAX_LETRAS_FRASE = 120;
const MAX_PALAVRAS_POR_ENVIO = 10;
const MAX_ENVIOS_POR_NUVEM = 3000;
const MAX_NUVENS_POR_HORA = 200;

const ABA_NUVENS = 'Nuvens';
const ABA_PALAVRAS = 'Palavras';
const COLUNAS_NUVENS = ['codigo', 'frase1', 'frase2', 'criada_em', 'expira_em', 'chave_secreta', 'apagadas'];
const COLUNAS_PALAVRAS = ['codigo', 'frase', 'palavra', 'enviada_em', 'chave', 'aparelho'];
// '@' = texto puro: a planilha não interpreta o conteúdo como fórmula, data ou número.
const DATA = 'dd/MM/yyyy HH:mm:ss';
const FORMATOS_NUVENS = ['@', '@', '@', DATA, DATA, '@', '@'];
const FORMATOS_PALAVRAS = ['@', '@', '@', DATA, '@', '@'];

// Filtro básico. Acrescente ou retire palavras à vontade (sem acento, em minúsculas).
const PALAVROES = [
  'arrombado', 'arrombada', 'babaca', 'bosta', 'boquete', 'buceta', 'caralho', 'corno', 'cu', 'cuzao',
  'desgraçado', 'fdp', 'foda', 'foder', 'fodase', 'merda', 'pau no cu', 'pica', 'piroca', 'piranha',
  'porra', 'pqp', 'punheta', 'puta', 'puto', 'putaria', 'siririca', 'tnc', 'vadia', 'vagabunda',
  'viado', 'vsf', 'vtnc', 'xoxota', 'xereca'
].map(chaveDe);

/* ---------- Configuração ---------- */

/** Execute uma vez: cria as abas e agenda a limpeza de hora em hora. */
function configurar() {
  aba_(ABA_NUVENS);
  aba_(ABA_PALAVRAS);
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'limparExpiradas'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('limparExpiradas').timeBased().everyHours(1).create();
}

/** Apaga da planilha as nuvens com mais de 24 horas e suas palavras. */
function limparExpiradas() {
  comTrava_(function () {
    const agora = Date.now();
    const vivas = {};
    const nuvens = linhas_(ABA_NUVENS).filter(function (l) {
      const viva = Number(l[4]) > agora;
      if (viva) vivas[String(l[0])] = true;
      return viva;
    });
    regravar_(ABA_PALAVRAS, linhas_(ABA_PALAVRAS).filter(function (l) { return vivas[String(l[0])]; }));
    regravar_(ABA_NUVENS, nuvens);
  });
}

/* ---------- Entrada ---------- */

function doGet() {
  return json_({ ok: true, mensagem: 'O script da nuvem de palavras está funcionando.' });
}

function doPost(e) {
  try {
    const p = JSON.parse(e.postData.contents);
    const acoes = {
      criar: criar_, enviar: enviar_, ler: ler_,
      apagar: apagar_, restaurar: restaurar_, encerrar: encerrar_
    };
    if (!Object.prototype.hasOwnProperty.call(acoes, p.acao)) return json_({ erro: 'pedido' });
    return json_(acoes[p.acao](p));
  } catch (err) {
    if (err && err.codigoErro) return json_({ erro: err.codigoErro });
    console.error(err);
    return json_({ erro: 'ocupado' });
  }
}

/* ---------- Ações ---------- */

function criar_(p) {
  const frase1 = limpar_(p.frase1, MAX_LETRAS_FRASE);
  const frase2 = limpar_(p.frase2, MAX_LETRAS_FRASE);
  if (!frase1) falhar_('frase');

  return comTrava_(function () {
    const cache = CacheService.getScriptCache();
    const hora = 'criadas:' + Math.floor(Date.now() / 3600000);
    const criadas = Number(cache.get(hora) || 0);
    if (criadas >= MAX_NUVENS_POR_HORA) falhar_('limite');
    cache.put(hora, String(criadas + 1), 3600);

    const usados = {};
    linhas_(ABA_NUVENS).forEach(function (l) { usados[String(l[0])] = true; });
    let codigo;
    do { codigo = novoCodigo_(); } while (usados[codigo]);

    const agora = Date.now();
    const expira = agora + HORAS_DE_VIDA * 3600000;
    const chave = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, 40);
    acrescentar_(ABA_NUVENS, [[codigo, frase1, frase2, new Date(agora), new Date(expira), chave, '[]']]);
    return { ok: true, codigo: codigo, admin: chave, frase1: frase1, frase2: frase2, resta: expira - agora };
  });
}

function enviar_(p) {
  const codigo = codigo_(p.codigo);
  const aparelho = String(p.aparelho || '').replace(/[^a-z0-9]/gi, '').slice(0, 12);
  if (!aparelho || !Array.isArray(p.palavras)) falhar_('pedido');

  return comTrava_(function () {
    const n = estado_(codigo);
    const frase = Number(p.frase) === 2 && n.f2 ? 2 : 1;
    const novas = [];
    const agora = Date.now();

    const resultados = p.palavras.slice(0, MAX_PALAVRAS_POR_ENVIO).map(function (bruta) {
      const palavra = limpar_(bruta, MAX_LETRAS_PALAVRA);
      const chave = chaveDe(palavra);
      if (!chave) return { palavra: palavra, situacao: 'vazia' };
      if (temPalavrao_(chave) || n.apagadas.indexOf(chave) >= 0) return { palavra: palavra, situacao: 'recusada' };
      const jaTem = n.ev.some(function (x) { return x[0] === chave && x[1] === frase && x[3] === aparelho; });
      if (!jaTem) {
        if (n.ev.length >= MAX_ENVIOS_POR_NUVEM) return { palavra: palavra, situacao: 'cheia' };
        if (!n.textos[chave]) n.textos[chave] = palavra;
        n.ev.push([chave, frase, agora, aparelho]);
        novas.push([codigo, String(frase), palavra, new Date(agora), chave, aparelho]);
      }
      const vezes = n.ev.filter(function (x) { return x[0] === chave; }).length;
      return { palavra: palavra, situacao: jaTem ? 'repetida' : 'nova', vezes: vezes };
    });

    if (novas.length) {
      acrescentar_(ABA_PALAVRAS, novas);
      n.v = Utilities.getUuid().slice(0, 8);
      guardar_(codigo, n);
    }
    return { ok: true, resultados: resultados };
  });
}

function ler_(p) {
  const codigo = codigo_(p.codigo);
  let n = doCache_(codigo);
  if (!n) n = comTrava_(function () { return estado_(codigo); });
  if (n.exp <= Date.now()) falhar_('encerrada');

  const admin = Boolean(p.admin) && p.admin === n.chave;
  const resta = n.exp - Date.now();
  if (p.v && p.v === n.v) return { ok: true, igual: true, v: n.v, resta: resta, admin: admin };

  const indice = {};
  const palavras = [];
  const ev = [];
  n.ev.forEach(function (x) {
    if (n.apagadas.indexOf(x[0]) >= 0) return;
    if (!(x[0] in indice)) {
      indice[x[0]] = palavras.length;
      palavras.push([x[0], n.textos[x[0]]]);
    }
    ev.push([indice[x[0]], x[1], x[2]]);
  });
  const r = { ok: true, v: n.v, frase1: n.f1, frase2: n.f2, resta: resta, palavras: palavras, ev: ev, admin: admin };
  if (admin) r.apagadas = n.apagadas.map(function (c) { return [c, n.textos[c] || c]; });
  return r;
}

function apagar_(p) {
  return moderar_(p, function (apagadas, chave) {
    return apagadas.indexOf(chave) >= 0 ? apagadas : apagadas.concat(chave);
  });
}

function restaurar_(p) {
  return moderar_(p, function (apagadas, chave) {
    return apagadas.filter(function (c) { return c !== chave; });
  });
}

function moderar_(p, mudar) {
  const codigo = codigo_(p.codigo);
  return comTrava_(function () {
    const n = estado_(codigo);
    if (!p.admin || p.admin !== n.chave) falhar_('permissao');
    n.apagadas = mudar(n.apagadas, chaveDe(p.palavra));
    n.v = Utilities.getUuid().slice(0, 8);
    aba_(ABA_NUVENS).getRange(linhaDaNuvem_(codigo), 7).setNumberFormat('@').setValue(JSON.stringify(n.apagadas));
    guardar_(codigo, n);
    return { ok: true };
  });
}

function encerrar_(p) {
  const codigo = codigo_(p.codigo);
  return comTrava_(function () {
    const n = estado_(codigo);
    if (!p.admin || p.admin !== n.chave) falhar_('permissao');
    n.exp = Date.now();
    aba_(ABA_NUVENS).getRange(linhaDaNuvem_(codigo), 5).setNumberFormat(DATA).setValue(new Date(n.exp));
    guardar_(codigo, n);
    return { ok: true };
  });
}

/* ---------- Estado da nuvem: planilha + cópia temporária ---------- */

/** Chame sempre dentro da trava. Relê a planilha no máximo uma vez por minuto. */
function estado_(codigo) {
  const guardado = doCache_(codigo);
  if (guardado) {
    if (guardado.exp <= Date.now()) falhar_('encerrada');
    return guardado;
  }
  const l = linhas_(ABA_NUVENS).filter(function (x) { return String(x[0]) === codigo; })[0];
  if (!l || Number(l[4]) <= Date.now()) falhar_('encerrada');

  const n = {
    f1: String(l[1]), f2: String(l[2]), exp: Number(l[4]), chave: String(l[5]),
    apagadas: JSON.parse(l[6] || '[]'), textos: {}, ev: [],
    v: Utilities.getUuid().slice(0, 8), lido: Date.now()
  };
  linhas_(ABA_PALAVRAS).forEach(function (x) {
    if (String(x[0]) !== codigo) return;
    const chave = String(x[4]);
    if (!n.textos[chave]) n.textos[chave] = String(x[2]);
    n.ev.push([chave, Number(x[1]), Number(x[3]), String(x[5])]);
  });
  guardar_(codigo, n);
  return n;
}

function doCache_(codigo) {
  const cache = CacheService.getScriptCache();
  const indice = cache.get('n:' + codigo);
  if (!indice) return null;
  const i = JSON.parse(indice);
  const nomes = [];
  for (let k = 0; k < i.partes; k++) nomes.push('n:' + codigo + ':' + i.id + ':' + k);
  const partes = cache.getAll(nomes);
  let texto = '';
  for (let k = 0; k < nomes.length; k++) {
    if (partes[nomes[k]] == null) return null;
    texto += partes[nomes[k]];
  }
  const n = JSON.parse(texto);
  // Depois de um minuto, relê a planilha: assim, linhas que você apagar à mão somem da nuvem.
  return Date.now() - n.lido > 60000 ? null : n;
}

function guardar_(codigo, n) {
  const texto = JSON.stringify(n);
  const id = Utilities.getUuid().slice(0, 8);
  const partes = {};
  let k = 0;
  // Cada item do cache aceita até 100 KB; 30 mil letras cabem com folga.
  for (let i = 0; i < texto.length; i += 30000) partes['n:' + codigo + ':' + id + ':' + (k++)] = texto.slice(i, i + 30000);
  const cache = CacheService.getScriptCache();
  cache.putAll(partes, 120);
  cache.put('n:' + codigo, JSON.stringify({ id: id, partes: k }), 100);
}

/* ---------- Textos ---------- */

/** "Café", "cafe" e "CAFÉ!" viram a mesma chave. */
function chaveDe(texto) {
  return String(texto == null ? '' : texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/^[\s.,;:!?"'“”‘’()\[\]…-]+|[\s.,;:!?"'“”‘’()\[\]…-]+$/g, '').replace(/\s+/g, ' ');
}

/** Tira espaços repetidos e os sinais iniciais que a planilha leria como fórmula. */
function limpar_(texto, max) {
  return String(texto == null ? '' : texto).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e<>]/g, ' ')
    .replace(/\s+/g, ' ').replace(/^[\s=+\-@']+/, '').trim().slice(0, max).trim();
}

function temPalavrao_(chave) {
  const cercada = ' ' + chave.replace(/[^a-z0-9]+/g, ' ') + ' ';
  return PALAVROES.some(function (p) { return cercada.indexOf(' ' + p + ' ') >= 0; });
}

function codigo_(c) {
  const codigo = String(c || '').toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(codigo)) falhar_('encerrada');
  return codigo;
}

function novoCodigo_() {
  // Sem 0/O, 1/I/L e sem E (para a planilha nunca confundir com número).
  const letras = 'ABCDFGHJKMNPQRSTUVWXYZ';
  const todos = letras + '23456789';
  let c = letras.charAt(Math.floor(Math.random() * letras.length));
  while (c.length < 6) c += todos.charAt(Math.floor(Math.random() * todos.length));
  return c;
}

/* ---------- Planilha ---------- */

function aba_(nome) {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(nome);
  if (!aba) {
    const colunas = nome === ABA_NUVENS ? COLUNAS_NUVENS : COLUNAS_PALAVRAS;
    aba = planilha.insertSheet(nome);
    aba.getRange(1, 1, 1, colunas.length).setValues([colunas]).setFontWeight('bold');
    aba.setFrozenRows(1);
  }
  return aba;
}

function largura_(nome) { return (nome === ABA_NUVENS ? COLUNAS_NUVENS : COLUNAS_PALAVRAS).length; }

function formatos_(nome, quantas) {
  const f = nome === ABA_NUVENS ? FORMATOS_NUVENS : FORMATOS_PALAVRAS;
  return Array.from({ length: quantas }, function () { return f; });
}

function linhas_(nome) {
  const aba = aba_(nome);
  const ultima = aba.getLastRow();
  return ultima < 2 ? [] : aba.getRange(2, 1, ultima - 1, largura_(nome)).getValues();
}

function acrescentar_(nome, novas) {
  const aba = aba_(nome);
  const inicio = aba.getLastRow() + 1;
  const falta = inicio + novas.length - 1 - aba.getMaxRows();
  if (falta > 0) aba.insertRowsAfter(aba.getMaxRows(), falta + 200);
  aba.getRange(inicio, 1, novas.length, largura_(nome)).setNumberFormats(formatos_(nome, novas.length)).setValues(novas);
  SpreadsheetApp.flush();
}

function regravar_(nome, manter) {
  const aba = aba_(nome);
  const antes = aba.getLastRow() - 1;
  if (antes === manter.length || antes < 1) return;
  if (manter.length) aba.getRange(2, 1, manter.length, largura_(nome)).setNumberFormats(formatos_(nome, manter.length)).setValues(manter);
  aba.getRange(2 + manter.length, 1, antes - manter.length, largura_(nome)).clearContent();
  SpreadsheetApp.flush();
}

function linhaDaNuvem_(codigo) {
  const linhas = linhas_(ABA_NUVENS);
  for (let i = 0; i < linhas.length; i++) if (String(linhas[i][0]) === codigo) return i + 2;
  falhar_('encerrada');
}

/* ---------- Utilidades ---------- */

function comTrava_(fazer) {
  const trava = LockService.getScriptLock();
  trava.waitLock(20000);
  try { return fazer(); } finally { trava.releaseLock(); }
}

function falhar_(codigoErro) {
  const e = new Error(codigoErro);
  e.codigoErro = codigoErro;
  throw e;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
