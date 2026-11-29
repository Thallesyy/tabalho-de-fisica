/* ============================================================
   ceu.js , o céu de verdade, visto do chão, com as constelações
   europeias e as indígenas.
   O céu é o mesmo do "o céu daquela noite" (catálogo Hipparcos,
   Via Láctea, Lua e planetas nas posições certas). A diferença é
   que aqui o céu inteiro é um bloco só, girado por uma matriz:
   trocar a data ou a hora é só girar o bloco.
   ============================================================ */
(function(){
"use strict";

/* ============================================================
   lugares e hora , troque aqui
   ============================================================ */
var CIDADES = [
  { id: 'poa', nome: 'Porto Alegre', uf: 'RS', lat: -30.0346, lon: -51.2177, fuso: -3 },
  { id: 'fln', nome: 'Florianópolis', uf: 'SC', lat: -27.5954, lon: -48.5480, fuso: -3 },
  { id: 'cwb', nome: 'Curitiba', uf: 'PR', lat: -25.4284, lon: -49.2733, fuso: -3 },
  { id: 'sp',  nome: 'São Paulo', uf: 'SP', lat: -23.5505, lon: -46.6333, fuso: -3 },
  { id: 'rj',  nome: 'Rio de Janeiro', uf: 'RJ', lat: -22.9068, lon: -43.1729, fuso: -3 },
  { id: 'cgr', nome: 'Campo Grande', uf: 'MS', lat: -20.4697, lon: -54.6201, fuso: -4 },
  { id: 'bh',  nome: 'Belo Horizonte', uf: 'MG', lat: -19.9167, lon: -43.9345, fuso: -3 },
  { id: 'bsb', nome: 'Brasília', uf: 'DF', lat: -15.7939, lon: -47.8828, fuso: -3 },
  { id: 'cba', nome: 'Cuiabá', uf: 'MT', lat: -15.6014, lon: -56.0979, fuso: -4 },
  { id: 'ssa', nome: 'Salvador', uf: 'BA', lat: -12.9777, lon: -38.5016, fuso: -3 },
  { id: 'rec', nome: 'Recife', uf: 'PE', lat: -8.0476, lon: -34.8770, fuso: -3 },
  { id: 'for', nome: 'Fortaleza', uf: 'CE', lat: -3.7319, lon: -38.5267, fuso: -3 },
  { id: 'mao', nome: 'Manaus', uf: 'AM', lat: -3.1190, lon: -60.0217, fuso: -4 },
  { id: 'bel', nome: 'Belém', uf: 'PA', lat: -1.4558, lon: -48.4902, fuso: -3 },
  { id: 'bv',  nome: 'Boa Vista', uf: 'RR', lat: 2.8235, lon: -60.6758, fuso: -4 }
];
var CIDADE_PADRAO = 'poa';
var HORA_PADRAO = 21;          // de dia, a página mostra o céu de hoje a esta hora
var CEU_POR_SEGUNDO = 1800;    // "passar a noite": meia hora de céu por segundo

var COR = { eu: 0x9dbfff, euForte: 0xa9c9ff, ind: 0xffa65a, indForte: 0xffb36c };

var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
var MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
var DIRECOES = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'];

/* ============================================================
   utilidades
   ============================================================ */
var RAD = Math.PI / 180, GRAU = 180 / Math.PI;
function clamp(v, a, b){ return v < a ? a : (v > b ? b : v); }
function lerp(a, b, k){ return a + (b - a) * k; }
function suave(x){ x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
function dois(n){ return (n < 10 ? '0' : '') + n; }
function sorteio(semente){
  return function(){
    semente |= 0; semente = semente + 0x6D2B79F5 | 0;
    var t = Math.imul(semente ^ semente >>> 15, 1 | semente);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function difAz(a, b){ return ((a - b + 540) % 360) - 180; }
function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function $(id){ return document.getElementById(id); }

/* coordenadas equatoriais J2000 em vetor: x para o ponto vernal, z para o polo norte do céu */
function eqArr(ra, dec){ var a = ra * RAD, d = dec * RAD; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; }
function normalizar(v){ var n = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; return [v[0] / n, v[1] / n, v[2] / n]; }
function produto(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function centroide(lista){ var s = [0, 0, 0]; lista.forEach(function(v){ s[0] += v[0]; s[1] += v[1]; s[2] += v[2]; }); return normalizar(s); }
function raDecDe(v){ var n = normalizar(v); return { ra: (Math.atan2(n[1], n[0]) * GRAU + 360) % 360, dec: Math.asin(clamp(n[2], -1, 1)) * GRAU }; }

var temThree = typeof THREE !== 'undefined';
var temWebGL = temThree && (function(){
  try {
    var c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e){ return false; }
})();
var movimentoReduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var celular = Math.min(window.innerWidth, window.innerHeight) < 700;
// ?teste=1 desenha só quando pedem (window.__ceu.quadro), para tirar prints
var MODO_TESTE = /[?&]teste=1/.test(window.location.search);
function parametro(nome){
  var m = new RegExp('[?&]' + nome + '=([^&]*)').exec(window.location.search);
  return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : null;
}

/* ============================================================
   o tempo e o lugar
   ============================================================ */
var estado = { cidade: null, instante: 0, modo: null, selecao: null, tocando: false, tocandoDias: false, relogioDias: 0, dias: null, entrou: false };
/* durante o "passar o ano" o céu anda uns minutinhos a mais entre um dia e outro; o relógio mostra a hora certa */
function instanteDoRelogio(){ return estado.tocandoDias ? estado.relogioDias : estado.instante; }
var ceu = null;
var BASE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];   // para onde vai cada eixo equatorial, no mundo

function localDe(ms, fuso){
  var d = new Date(ms + fuso * 3600000);
  return { ano: d.getUTCFullYear(), mes: d.getUTCMonth() + 1, dia: d.getUTCDate(), h: d.getUTCHours(), m: d.getUTCMinutes() };
}
// sempre com o fuso explícito: o céu não depende do relógio do aparelho
function instanteDe(ano, mes, dia, h, m, fuso){ return Date.UTC(ano, mes - 1, dia, h, m) - fuso * 3600000; }

function instantePadrao(cidade){
  var agora = Date.now();
  var l = localDe(agora, cidade.fuso);
  if (l.h >= 19 || l.h < 5) return Math.floor(agora / 60000) * 60000;
  return instanteDe(l.ano, l.mes, l.dia, HORA_PADRAO, 0, cidade.fuso);
}

function cidadePorId(id){ for (var i = 0; i < CIDADES.length; i++) if (CIDADES[i].id === id) return CIDADES[i]; return null; }

function lerParametrosDeTempo(){
  var cidade = cidadePorId(parametro('cidade') || CIDADE_PADRAO) || CIDADES[0];
  var lat = parseFloat(parametro('lat')), lon = parseFloat(parametro('lon'));
  if (!isNaN(lat) && !isNaN(lon)) {
    var fuso = parseFloat(parametro('fuso'));
    cidade = { id: 'url', nome: parametro('lugar') || 'aqui', uf: '', lat: lat, lon: lon, fuso: isNaN(fuso) ? -3 : fuso };
  }
  estado.cidade = cidade;
  var data = parametro('data'), hora = parametro('hora');
  if (data && /^\d{4}-\d{2}-\d{2}$/.test(data)) {
    var p = data.split('-').map(Number);
    var hm = (hora && /^\d{1,2}:\d{2}$/.test(hora)) ? hora.split(':').map(Number) : [HORA_PADRAO, 0];
    estado.instante = instanteDe(p[0], p[1], p[2], hm[0], hm[1], cidade.fuso);
  } else {
    estado.instante = instantePadrao(cidade);
  }
}

function calcularCeu(){
  ceu = ASTRO.montarCeu({ data: new Date(estado.instante), lat: estado.cidade.lat, lon: estado.cidade.lon });
  // o céu é uma rotação só: basta saber para onde vão os três eixos
  BASE = [[0, 0], [90, 0], [0, 90]].map(function(p){
    var h = ceu.daJ2000(p[0], p[1]);
    return ASTRO.vetor(h.alt, h.az);
  });
}
function paraMundo(v){
  return [
    v[0] * BASE[0][0] + v[1] * BASE[1][0] + v[2] * BASE[2][0],
    v[0] * BASE[0][1] + v[1] * BASE[1][1] + v[2] * BASE[2][1],
    v[0] * BASE[0][2] + v[1] * BASE[1][2] + v[2] * BASE[2][2]
  ];
}
function altAzDe(w){ return { alt: Math.asin(clamp(w[1], -1, 1)) * GRAU, az: (Math.atan2(w[0], -w[2]) * GRAU + 360) % 360 }; }
function direcao(az){ return DIRECOES[Math.round(az / 45) % 8]; }

function textoQuando(){
  var l = localDe(instanteDoRelogio(), estado.cidade.fuso);
  return l.dia + ' ' + MESES_CURTOS[l.mes - 1] + ' ' + l.ano + '  ·  ' + dois(l.h) + 'h' + dois(l.m) + '  ·  ' + estado.cidade.nome;
}

/* ============================================================
   as figuras: europeias, asterismos e indígenas
   ============================================================ */
var FIG = {};
var IDS_EU = [], IDS_IND = [], IDS_AST = [];
var PERTO = Math.cos(0.05 * RAD);   // duas estrelas "iguais" se estão a menos de 3 minutos de arco

/* a folguinha da linha perto da estrela depende do brilho dela: nas fraquinhas a linha passa direto */
function folgaDaMagnitude(m){ return m <= 1.5 ? 1.25 : m <= 2.5 ? 1 : m <= 3.5 ? 0.7 : m <= 4.5 ? 0.3 : 0; }

function figuraDeHip(id, tipo, dados){
  var segs = [], verts = [], vistos = {}, hips = [], folgas = [];
  dados.linhas.forEach(function(linha){
    for (var i = 0; i < linha.length; i++) {
      var e = ESTRELAS_HIP[linha[i]];
      if (!vistos[linha[i]]) { vistos[linha[i]] = 1; verts.push(eqArr(e[0], e[1])); hips.push(linha[i]); }
      if (i > 0) {
        var a = ESTRELAS_HIP[linha[i - 1]];
        segs.push([eqArr(a[0], a[1]), eqArr(e[0], e[1])]);
        folgas.push([folgaDaMagnitude(a[2]), folgaDaMagnitude(e[2])]);
      }
    }
  });
  return { id: id, tipo: tipo, dados: dados, nome: dados.nome, segs: segs, folgas: folgas, verts: verts, hips: hips, ancora: centroide(verts), parceiros: {} };
}

function montarFiguras(){
  Object.keys(CONSTELACOES_LINHAS).forEach(function(id){
    var segs = [], verts = [], vistos = {};
    CONSTELACOES_LINHAS[id].forEach(function(linha){
      for (var i = 0; i < linha.length; i++) {
        var p = linha[i], k = p[0].toFixed(2) + ',' + p[1].toFixed(2);
        if (!vistos[k]) { vistos[k] = 1; verts.push(eqArr(p[0], p[1])); }
        if (i > 0) segs.push([eqArr(linha[i - 1][0], linha[i - 1][1]), eqArr(p[0], p[1])]);
      }
    });
    var n = CONSTELACOES_NOMES[id];
    FIG[id] = { id: id, tipo: 'eu', dados: HISTORIAS[id], nome: n[0], rank: n[3], segs: segs, verts: verts, ancora: eqArr(n[1], n[2]), parceiros: {} };
    IDS_EU.push(id);
  });
  Object.keys(ASTERISMOS).forEach(function(id){ FIG[id] = figuraDeHip(id, 'ast', ASTERISMOS[id]); IDS_AST.push(id); });
  Object.keys(INDIGENAS).forEach(function(id){ FIG[id] = figuraDeHip(id, 'ind', INDIGENAS[id]); IDS_IND.push(id); });
  IDS_ANO = IDS_EU.concat(IDS_IND);
  calcularParceiros();
}

function emComum(a, b){
  var n = 0;
  a.verts.forEach(function(v){ if (b.verts.some(function(w){ return produto(v, w) > PERTO; })) n++; });
  return n;
}

/* quem divide estrelas com quem: sai das próprias estrelas dos desenhos */
function calcularParceiros(){
  IDS_IND.forEach(function(i){
    var fi = FIG[i];
    IDS_EU.concat(IDS_AST).forEach(function(e){
      var n = emComum(fi, FIG[e]);
      if (n > 0) { fi.parceiros[e] = n; FIG[e].parceiros[i] = n; }
    });
    // as Plêiades não entram no traço europeu do Touro, mas ficam dentro dele
    Object.keys(fi.parceiros).forEach(function(e){
      var f = FIG[e];
      if (f.tipo === 'ast' && f.dados.dentro && !fi.parceiros[f.dados.dentro] && fi.parceiros[e] >= 3) {
        fi.parceiros[f.dados.dentro] = fi.parceiros[e];
        FIG[f.dados.dentro].parceiros[i] = fi.parceiros[e];
      }
    });
    // o rótulo duplo fica onde ela divide estrelas com as principais
    var comuns = [];
    fi.dados.principais.forEach(function(p){
      fi.verts.forEach(function(v){ if (FIG[p].verts.some(function(w){ return produto(v, w) > PERTO; })) comuns.push(v); });
    });
    fi.ancoraPar = comuns.length ? centroide(comuns) : fi.ancora;
    fi.vertsPar = comuns.length ? comuns : fi.verts;
  });
}
function parceirosOrdenados(f, tipo){
  return Object.keys(f.parceiros).filter(function(k){ return !tipo || FIG[k].tipo === tipo || (tipo === 'eu' && FIG[k].tipo === 'ast'); })
    .sort(function(a, b){ return f.parceiros[b] - f.parceiros[a]; });
}
function temParIndigena(id){ return Object.keys(FIG[id].parceiros).length > 0; }
function nomeDe(id){ return FIG[id].nome; }

/* estrelas famosas que a figura usa (para escrever "entre elas, Antares e Shaula") */
function estrelasConhecidas(verts){
  var nomes = [];
  ESTRELAS_NOMES.forEach(function(e){
    var v = eqArr(e[1], e[2]);
    if (verts.some(function(w){ return produto(v, w) > PERTO; })) nomes.push(e[0]);
  });
  return nomes;
}
function verticesEmComum(a, b){
  return a.verts.filter(function(v){ return b.verts.some(function(w){ return produto(v, w) > PERTO; }); });
}

/* onde a figura está agora */
function ondeEsta(id){
  var f = FIG[id];
  var acima = 0;
  f.verts.forEach(function(v){ if (paraMundo(v)[1] > Math.sin(1.5 * RAD)) acima++; });
  var c = altAzDe(paraMundo(f.ancora));
  var dir = direcao(c.az);
  if (acima === 0) return { visivel: false, texto: 'agora ela está abaixo do horizonte' };
  if (acima < f.verts.length * 0.6) return { visivel: true, parte: true, texto: 'agora só uma parte dela está acima do horizonte, para o ' + dir };
  if (c.alt > 65) return { visivel: true, texto: 'agora ela está bem no alto do céu' };
  if (c.alt > 30) return { visivel: true, texto: 'agora ela está alta no céu, para o ' + dir };
  return { visivel: true, texto: 'agora ela está baixa no céu, para o ' + dir };
}

/* a noite do ano em que ela fica mais alta às 21h (para quem procura uma que está escondida) */
function melhorNoite(id){
  var f = FIG[id], rd = raDecDe(f.ancora), cid = estado.cidade;
  var l = localDe(estado.instante, cid.fuso);
  var melhor = null;
  for (var d = 0; d < 366; d += 3) {
    var ms = instanteDe(l.ano, l.mes, l.dia + d, 21, 0, cid.fuso);
    var c = ASTRO.montarCeu({ data: new Date(ms), lat: cid.lat, lon: cid.lon });
    var h = c.daJ2000(rd.ra, rd.dec);
    if (!melhor || h.alt > melhor.alt) melhor = { ms: ms, alt: h.alt };
  }
  return melhor;
}

/* ============================================================
   o ano inteiro: quando cada constelação aparece, daqui
   (o botão "do Brasil" e o "passar o ano")
   ============================================================ */
var ALT_SOBE = 5;                       // uma estrela "aparece" se chega a 5 graus acima do horizonte
var SEN_BOA = Math.sin(10 * RAD);       // e fica bem à vista acima de 10 graus
var NORTE_BR = 5.27, SUL_BR = -33.75;   // as pontas do Brasil: Monte Caburaí (RR) e Chuí (RS)
var DIAS_POR_SEGUNDO = 12;              // "passar o ano": doze dias por segundo, um ano em meio minuto
var DIA_A_MAIS = 235909;                // ms: na mesma hora do relógio, o céu de amanhã está 3min56s adiantado
var IDS_ANO = [];
var calendario = null;

/* as estrelas de cada figura em ascensão reta e declinação, uma vez só */
function preparaAno(f){
  if (f.decs) return;
  f.decs = []; f.ras = []; f.sd = []; f.cd = [];
  f.verts.forEach(function(v){
    var dec = Math.asin(clamp(v[2], -1, 1));
    f.decs.push(dec * GRAU); f.ras.push(Math.atan2(v[1], v[0])); f.sd.push(Math.sin(dec)); f.cd.push(Math.cos(dec));
  });
  var a = raDecDe(f.ancora);
  f.aRa = a.ra * RAD; f.aSd = Math.sin(a.dec * RAD); f.aCd = Math.cos(a.dec * RAD);
}
/* numa latitude: quantas estrelas da figura chegam a subir, e se ela nunca se põe */
function classeEm(f, lat){
  preparaAno(f);
  var n = f.decs.length, sobe = 0, ficam = 0;
  for (var i = 0; i < n; i++) {
    if (90 - Math.abs(lat - f.decs[i]) >= ALT_SOBE) sobe++;     // a altura máxima, quando ela passa pelo meridiano
    if (Math.abs(lat + f.decs[i]) - 90 >= 0) ficam++;           // a altura mínima: acima de zero, nunca se põe
  }
  var classe = sobe === 0 ? 'nunca' : (ficam >= n * 0.8 ? 'sempre' : (sobe >= n * 0.9 ? 'inteira' : 'parte'));
  return { classe: classe, sobe: sobe };
}
/* tempo sideral de Greenwich, em graus */
function gmst(ms){
  var d = ms / 86400000 + 2440587.5 - 2451545.0;
  return ((280.46061837 + 360.98564736629 * d) % 360 + 360) % 360;
}
/* os meses seguidos em que ela aparece às 21h: "mai – out", ou "de maio a outubro" */
function faixaDeMeses(meses, mesMelhor, longo){
  var n = meses.filter(Boolean).length;
  if (n === 12) return 'o ano todo';
  if (n === 0) return '';
  var ini = mesMelhor;
  if (!meses[ini]) for (var k = 0; k < 12; k++) if (meses[k]) { ini = k; break; }
  var fim = ini;
  for (var t = 0; t < 11 && meses[(ini + 11) % 12]; t++) ini = (ini + 11) % 12;
  for (t = 0; t < 11 && meses[(fim + 1) % 12]; t++) fim = (fim + 1) % 12;
  if (longo) return ini === fim ? 'em ' + MESES[ini] : 'de ' + MESES[ini] + ' a ' + MESES[fim];
  return ini === fim ? MESES_CURTOS[ini] : MESES_CURTOS[ini] + ' – ' + MESES_CURTOS[fim];
}
function chaveCidade(){ return estado.cidade.lat.toFixed(4) + ',' + estado.cidade.lon.toFixed(4); }

/* para cada constelação: se aparece daqui, em que meses aparece às 21h e em que dia fica mais alta */
function garantirCalendario(){
  var cid = estado.cidade, ano = localDe(instanteDoRelogio(), cid.fuso).ano;
  var chave = chaveCidade() + ',' + cid.fuso + ',' + ano;
  if (calendario && calendario.chave === chave) return calendario;
  var bis = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0, nDias = bis ? 366 : 365;
  var sf = Math.sin(cid.lat * RAD), cf = Math.cos(cid.lat * RAD);
  var lst = [], mesDe = [], diasNoMes = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (var d = 0; d < nDias; d++) {
    lst.push((gmst(instanteDe(ano, 1, 1 + d, 21, 0, cid.fuso)) + cid.lon) * RAD);
    var m = new Date(Date.UTC(ano, 0, 1 + d)).getUTCMonth();
    mesDe.push(m); diasNoMes[m]++;
  }
  var figs = {}, nunca = [];
  var r = { euVer: 0, euParte: 0, indVer: 0, indParte: 0, brEu: 0, brInd: 0 };
  IDS_ANO.forEach(function(id){
    var f = FIG[id], cl = classeEm(f, cid.lat), n = f.decs.length;
    var fr = [], frMax = 0, melhor = 0, melhorAlt = -2;
    for (var d = 0; d < nDias; d++) {
      var L = lst[d], c = 0;
      for (var i = 0; i < n; i++) if (sf * f.sd[i] + cf * f.cd[i] * Math.cos(L - f.ras[i]) >= SEN_BOA) c++;
      fr.push(c / n);
      if (c / n > frMax) frMax = c / n;
      var sa = sf * f.aSd + cf * f.aCd * Math.cos(L - f.aRa);
      if (sa > melhorAlt) { melhorAlt = sa; melhor = d; }
    }
    var cont = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], meses = [];
    if (frMax > 0) for (d = 0; d < nDias; d++) if (fr[d] >= frMax * 0.6) cont[mesDe[d]]++;
    for (var k = 0; k < 12; k++) meses.push(cont[k] >= diasNoMes[k] / 2);
    var info = { classe: cl.classe, sobe: cl.sobe, melhorDia: melhor, mesMelhor: mesDe[melhor], meses: meses };
    info.faixa = faixaDeMeses(meses, info.mesMelhor, false);
    info.faixaLonga = faixaDeMeses(meses, info.mesMelhor, true);
    info.rotulo = cl.classe === 'nunca' ? '' : (info.faixa || 'só bem baixinha');
    figs[id] = info;
    var noBrasil = classeEm(f, NORTE_BR).classe !== 'nunca' || classeEm(f, SUL_BR).classe !== 'nunca';
    if (f.tipo === 'ind') {
      if (cl.classe !== 'nunca') r.indVer++;
      if (cl.classe === 'parte') r.indParte++;
      if (noBrasil) r.brInd++;
    } else {
      if (cl.classe !== 'nunca') r.euVer++;
      if (cl.classe === 'parte') r.euParte++;
      if (noBrasil) r.brEu++;
    }
    if (cl.classe === 'nunca') nunca.push(id);
  });
  calendario = { chave: chave, ano: ano, nDias: nDias, figs: figs, nunca: nunca, resumo: r };
  atualizarRotulosAno();
  return calendario;
}

/* a cidade do site mais perto do polo certo, para quem quer ver uma que não aparece daqui */
function cidadeQueVe(id){
  var f = FIG[id], c = cidadePorId(raDecDe(f.ancora).dec > 0 ? 'bv' : 'poa');
  if (!c || c.id === estado.cidade.id) return null;
  return classeEm(f, c.lat).classe !== 'nunca' ? c : null;
}

/* quais constelações já apareceram no céu escuro (o contador do "do Brasil") */
var vistas = { chave: '', ids: {}, n: 0 };
function marcarVistas(){
  if (estado.modo !== 'brasil' || !pronto || !ceu || ceu.sol.alt > -3) return;   // de dia não conta
  var cal = garantirCalendario(), chave = chaveCidade();
  if (vistas.chave !== chave) vistas = { chave: chave, ids: {}, n: 0 };
  var lim = Math.sin(3 * RAD), mudou = false;
  var b0 = BASE[0][1], b1 = BASE[1][1], b2 = BASE[2][1];
  IDS_ANO.forEach(function(id){
    if (vistas.ids[id]) return;
    var info = cal.figs[id];
    if (info.classe === 'nunca') return;
    var f = FIG[id], precisa = Math.max(1, Math.ceil(info.sobe * 0.5)), acima = 0;
    for (var i = 0; i < f.verts.length && acima < precisa; i++) {
      var v = f.verts[i];
      if (v[0] * b0 + v[1] * b1 + v[2] * b2 >= lim) acima++;
    }
    if (acima >= precisa) { vistas.ids[id] = true; vistas.n++; mudou = true; }
  });
  if (mudou) atualizarDica();
}
function textoContador(curto){
  var cal = garantirCalendario(), total = cal.resumo.euVer + cal.resumo.indVer;
  var n = vistas.chave === chaveCidade() ? Math.min(vistas.n, total) : 0;
  if (n >= total) return curto ? 'você viu todas as ' + total + '!' : 'você já viu todas as ' + total + ' constelações que aparecem daqui!';
  if (curto) return n + ' de ' + total + ' já apareceram';
  return 'já apareceram ' + n + ' das ' + total + ' constelações que dá pra ver daqui · embaixo do nome, os meses em que ela aparece às 21h';
}

/* ir para a noite do ano em que ela fica mais alta às 21h (trocando de cidade, se daqui ela não aparece) */
function irParaMelhorNoite(id){
  pararTudo();
  var cal = garantirCalendario(), info = cal.figs[id];
  if (!info) return false;
  if (info.classe === 'nunca') {
    var outra = cidadeQueVe(id);
    if (!outra) return false;
    definirCidade(outra);
    cal = garantirCalendario(); info = cal.figs[id];
  }
  var fuso = estado.cidade.fuso, alvo = instanteDe(cal.ano, 1, 1 + info.melhorDia, 21, 0, fuso);
  if (alvo < estado.instante - 43200000) alvo = instanteDe(cal.ano + 1, 1, 1 + info.melhorDia, 21, 0, fuso);
  definirInstante(alvo);
  return true;
}

/* "passar o ano": os dias andam, a hora do relógio fica parada */
function iniciarDias(){
  estado.tocando = false;
  var l = localDe(estado.instante, estado.cidade.fuso);
  estado.dias = { base: l, passados: 0, mostrado: -1, meta: 365 };
  estado.relogioDias = instanteDe(l.ano, l.mes, l.dia, l.h, l.m, estado.cidade.fuso);
  estado.tocandoDias = true;
  atualizarBotoesTempo();
}
function pararDias(){
  if (!estado.tocandoDias) return;
  estado.tocandoDias = false;
  estado.instante = estado.relogioDias;   // volta para a hora redonda
  aplicarTempo();
  atualizarBotoesTempo();
}
function alternarDias(){ if (estado.tocandoDias) pararDias(); else iniciarDias(); }
function pararTudo(){
  if (estado.tocando) { estado.tocando = false; atualizarBotoesTempo(); }
  pararDias();
}
function passarDias(dt){
  var D = estado.dias;
  D.passados = Math.min(D.meta, D.passados + dt * DIAS_POR_SEGUNDO);
  var n = Math.floor(D.passados), f = D.passados - n, b = D.base;
  var inteiro = instanteDe(b.ano, b.mes, b.dia + n, b.h, b.m, estado.cidade.fuso);
  estado.relogioDias = inteiro;
  // entre um dia e outro, o céu gira só os 3min56s que faltam: as estrelas andam sem pular
  estado.instante = inteiro + f * DIA_A_MAIS;
  girarCeu();
  if (n !== D.mostrado) { D.mostrado = n; atualizarQuando(); atualizarOnde(); }
  marcarVistas();
  if (D.passados >= D.meta) pararDias();
}

/* ============================================================
   shaders , todo ponto de luz é um quadradinho virado para a câmera
   (e não gl_POINTS, que não funciona em toda placa de vídeo)
   ============================================================ */
var BILLBOARD = [
  'uniform vec2 uTela;',
  'varying vec2 vCanto;',
  'vec4 quadNaTela(vec3 centro, float tamPx){',
  '  vec4 clip = projectionMatrix * modelViewMatrix * vec4(centro, 1.0);',
  '  clip.xy += position.xy * (tamPx / uTela) * clip.w;',
  '  vCanto = position.xy * 0.5;',
  '  return clip;',
  '}'
].join('\n');

var BRILHO_PONTO = [
  'float brilhoPonto(vec2 c){',
  '  float r2 = dot(c, c) * 4.0;',
  '  return exp(-r2 * 6.0) + exp(-r2 * 2.2) * 0.22;',
  '}'
].join('\n');

// estrelas: tamanho fixo em pixels, como estrelas de verdade (estão no infinito).
// a altura vem da direção no mundo, porque o céu inteiro gira dentro de um grupo
var vsEstrela = [
  'attribute vec3 centro;',
  'attribute float aMag;',
  'attribute vec3 aColor;',
  'attribute float aPhase;',
  'uniform float uMagLimite;',
  'uniform float uPx;',
  'uniform float uZoom;',
  'uniform float uTime;',
  'uniform float uCintila;',
  'uniform float uOpacity;',
  'uniform float uAtmosfera;',
  'varying vec3 vColor;',
  'varying float vA;',
  BILLBOARD,
  'void main(){',
  '  vec3 d = normalize((modelMatrix * vec4(centro, 0.0)).xyz);',
  '  float p = pow(pow(10.0, -0.4 * aMag), 0.35);',
  '  float vis = 1.0 - smoothstep(uMagLimite - 0.5, uMagLimite + 0.5, aMag);',
  '  float horiz = mix(1.0, smoothstep(-0.004, 0.012, d.y), uAtmosfera);',
  '  float ext = mix(1.0, 0.4 + 0.6 * smoothstep(0.0, 0.32, d.y), uAtmosfera);',
  '  float tw = 1.0 - uCintila * (0.5 + 0.5 * sin(uTime * (1.4 + fract(aPhase * 7.13) * 2.4) + aPhase));',
  '  vA = vis * horiz * ext * tw * uOpacity * clamp(0.3 + 0.95 * p, 0.0, 1.0);',
  '  vColor = aColor;',
  '  if (vA < 0.003) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }',
  '  gl_Position = quadNaTela(centro, (2.1 + 6.4 * p) * uPx * uZoom);',
  '}'
].join('\n');

var fsEstrela = [
  'varying vec3 vColor;',
  'varying float vA;',
  'varying vec2 vCanto;',
  BRILHO_PONTO,
  'void main(){',
  '  float a = brilhoPonto(vCanto) * vA;',
  '  if (a < 0.004) discard;',
  '  gl_FragColor = vec4(vColor, a);',
  '}'
].join('\n');

// o céu em volta: escuro no alto e um brilho leve no horizonte (céu de campo, sem cidade)
var vsDomo = [
  'varying vec3 vDir;',
  'void main(){',
  '  vDir = position;',
  '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
  '}'
].join('\n');

var fsDomo = [
  'uniform float uBrilho;',
  'varying vec3 vDir;',
  'void main(){',
  '  vec3 d = normalize(vDir);',
  '  float h = d.y;',
  '  vec3 zenite = vec3(0.012, 0.014, 0.038);',
  '  vec3 meio = vec3(0.034, 0.032, 0.070);',
  '  vec3 cor = mix(meio, zenite, smoothstep(0.0, 0.75, h));',
  '  float hh = max(h, 0.0);',
  '  cor += vec3(0.092, 0.070, 0.118) * exp(-hh * 9.0) * uBrilho;',
  '  cor += vec3(0.020, 0.016, 0.030) * (1.0 - smoothstep(0.0, 0.9, h));',
  '  gl_FragColor = vec4(cor, 1.0);',
  '}'
].join('\n');

/* ---- via láctea: calculada uma vez na placa de vídeo, em coordenadas galácticas ---- */
var CODIGO_VL = [
  'float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }',
  'float ruido(vec3 x){',
  '  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);',
  '  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),',
  '             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);',
  '}',
  'float fbm4(vec3 p){ float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++){ v += a * ruido(p); p = p * 2.03 + 11.7; a *= 0.5; } return v / 0.9375; }',
  'float fbm6(vec3 p){ float v = 0.0; float a = 0.5; for (int i = 0; i < 6; i++){ v += a * ruido(p); p = p * 2.03 + 11.7; a *= 0.5; } return v / 0.984; }',
  'float difL(float l, float l0){ return mod(l - l0 + 540.0, 360.0) - 180.0; }',
  'float mancha(float l, float b, float l0, float b0, float r){ vec2 d = vec2(difL(l, l0), b - b0); return exp(-dot(d, d) / (r * r)); }',
  'vec4 viaLactea(vec3 g, float l, float b){',
  '  float dc = difL(l, 0.0);',
  '  float centro = exp(-pow(dc / 34.0, 2.0));',
  '  float bojo = mancha(l, b, 0.0, -1.5, 10.0);',
  '  float largura = 3.2 + 4.4 * exp(-pow(dc / 30.0, 2.0));',
  '  vec3 w = g * 6.0;',
  '  vec3 q = vec3(fbm4(w), fbm4(w + vec3(5.2, 1.3, 2.8)), fbm4(w + vec3(9.7, 4.1, 7.3)));',
  '  float n1 = fbm6(g * 11.0 + q * 1.8);',
  '  float n2 = fbm6(g * 21.0 + q * 2.6 + 3.3);',
  '  float bb = b + (q.x - 0.5) * 3.0;',
  '  float banda = exp(-pow(bb / largura, 2.0));',
  '  float halo = exp(-pow(b / (largura * 3.2), 2.0));',
  '  float lon = 0.30 + 0.70 * centro + 0.38 * mancha(l, b, 287.0, -0.8, 11.0) + 0.22 * mancha(l, b, 330.0, 0.0, 14.0)',
  '            + 0.26 * mancha(l, b, 76.0, 1.0, 16.0) + 0.16 * mancha(l, b, 260.0, -1.0, 18.0);',
  '  float nuvens = 0.18 + 1.7 * pow(n1, 2.4);',
  '  float B = banda * nuvens * lon + halo * 0.10 * lon * (0.6 + n1) + bojo * (0.35 + 0.9 * pow(n1, 1.5));',
  '  float rg = 1.0 - abs(fbm6(g * 22.0 + q * 3.0 + 7.1) * 2.0 - 1.0);',
  '  float fil = smoothstep(0.86, 0.985, rg) * smoothstep(0.44, 0.62, n2) * exp(-pow((b - 0.3 - (q.y - 0.5) * 5.0) / (1.5 + 2.2 * centro), 2.0));',
  '  float fenda = smoothstep(0.52, 0.70, n2) * exp(-pow((b - 1.4) / 1.7, 2.0)) * smoothstep(-15.0, 0.0, dc) * (1.0 - smoothstep(30.0, 60.0, dc));',
  '  B *= 1.0 - 0.62 * clamp(fil + fenda * 0.55, 0.0, 1.0);',
  '  B *= 1.0 - 0.86 * mancha(l, b, 301.0, -1.0, 3.1);',   // o Saco de Carvão, a cabeça da Ema
  '  B *= 1.0 - smoothstep(24.0, 32.0, abs(b));',
  '  vec3 frio = vec3(0.64, 0.66, 1.0);',
  '  vec3 quente = vec3(1.0, 0.86, 0.72);',
  '  vec3 cor = mix(frio, quente, clamp(centro * 0.85 + bojo * 0.8 + (n1 - 0.5) * 0.4, 0.0, 1.0));',
  '  float neb = mancha(l, b, 287.6, -0.6, 1.6) + mancha(l, b, 6.0, -1.2, 1.1) + 0.8 * mancha(l, b, 15.5, -0.5, 1.2)',
  '            + 0.7 * mancha(l, b, 351.2, 0.7, 1.0) + 0.5 * mancha(l, b, 294.8, -1.7, 0.9) + 0.4 * mancha(l, b, 17.0, 0.8, 0.9)',
  '            + 0.25 * mancha(l, b, 263.0, -2.0, 8.0);',
  '  neb *= 0.5 + n1;',
  '  cor = mix(cor, vec3(1.0, 0.56, 0.62), clamp(neb, 0.0, 0.4));',
  '  B += neb * 0.28;',
  '  return vec4(cor, B);',
  '}'
].join('\n');

var BMAX_VL = 32;

var fsAssarVL = [
  'uniform float uBMax;',
  'varying vec2 vUv;',
  CODIGO_VL,
  'void main(){',
  '  float l = vUv.x * 360.0;',
  '  float b = -uBMax + vUv.y * 2.0 * uBMax;',
  '  float lr = radians(l), br = radians(b);',
  '  vec3 g = vec3(cos(br) * cos(lr), cos(br) * sin(lr), sin(br));',
  '  vec4 v = viaLactea(g, l, b);',
  '  gl_FragColor = vec4(clamp(v.rgb * v.a * 0.30, 0.0, 1.0), 1.0);',
  '}'
].join('\n');

var vsViaLactea = [
  'varying vec2 vUv;',
  'void main(){',
  '  vUv = uv;',
  '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
  '}'
].join('\n');

var fsViaLactea = [
  'uniform sampler2D uMapa;',
  'uniform float uOpacity;',
  'varying vec2 vUv;',
  'float pontilhado(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
  'void main(){',
  '  vec3 c = texture2D(uMapa, vUv).rgb * uOpacity;',
  '  c += (pontilhado(gl_FragCoord.xy) - 0.5) / 255.0;',
  '  gl_FragColor = vec4(max(c, 0.0), 1.0);',
  '}'
].join('\n');

// linhas das constelações: cada trecho é um retângulo fino com a mesma largura em pixels
// em qualquer tela, e com uma folguinha perto das estrelas
var vsLinha = [
  'attribute vec3 aB;',
  'attribute float aLado;',
  'attribute float aPonta;',
  'attribute vec2 aT;',
  'attribute vec2 aFolga;',
  'uniform vec2 uTela;',
  'uniform float uLargura;',
  'uniform float uFolga;',
  'varying float vLado;',
  'varying float vT;',
  'varying float vAlt;',
  'void main(){',
  '  vec4 ca = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
  '  vec4 cb = projectionMatrix * modelViewMatrix * vec4(aB, 1.0);',
  '  vec3 dA = normalize((modelMatrix * vec4(position, 0.0)).xyz);',
  '  vec3 dB = normalize((modelMatrix * vec4(aB, 0.0)).xyz);',
  '  vAlt = mix(dA.y, dB.y, aPonta);',
  '  vLado = aLado;',
  '  vT = mix(aT.x, aT.y, aPonta);',
  '  if (ca.w < 1.0 || cb.w < 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }',
  '  vec2 pa = ca.xy / ca.w * uTela * 0.5;',
  '  vec2 pb = cb.xy / cb.w * uTela * 0.5;',
  '  vec2 d = pb - pa;',
  '  float comp = length(d);',
  '  if (comp < 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }',
  '  vec2 dir = d / comp;',
  '  float fa = min(uFolga * aFolga.x, comp * 0.2);',
  '  float fb = min(uFolga * aFolga.y, comp * 0.2);',
  '  vec2 p = mix(pa + dir * fa, pb - dir * fb, aPonta) + vec2(-dir.y, dir.x) * aLado * uLargura * 0.5;',
  '  vec4 c = aPonta < 0.5 ? ca : cb;',
  '  gl_Position = vec4(p / (uTela * 0.5) * c.w, c.z, c.w);',
  '}'
].join('\n');

var fsLinha = [
  'uniform vec3 uCor;',
  'uniform float uOpacity;',
  'uniform float uDesenho;',
  'varying float vLado;',
  'varying float vT;',
  'varying float vAlt;',
  'void main(){',
  '  if (vT > uDesenho) discard;',
  '  float a = smoothstep(0.0, 0.55, 1.0 - abs(vLado));',
  '  float h = smoothstep(-0.012, 0.004, vAlt);',
  '  gl_FragColor = vec4(uCor, a * uOpacity * h);',
  '}'
].join('\n');

/* ============================================================
   a cena 3d
   ============================================================ */
var K_CEU = 60;
function rc(r){ return r * K_CEU; }
var R_ESTRELAS = rc(900), R_LINHA = rc(895), R_DOMO = rc(980), R_VL = rc(920), R_POEIRA = rc(910), R_NUVEM = rc(915), R_LUA = rc(850);
var OLHO = 1.6;

var renderer, scene, camera, relogio, grupoCeu, grupoEq, ORIGEM;
var domo, viaLactea, poeiraVL, estrelasMalha, planetasMalha, nuvens = [], lua, brilhoLua, texLua, fracaoLua = -1;
var linhasEu, linhasInd, destaqueEu = null, destaqueInd = null;
var materiaisTela = [];
var tamBuffer;
var vTmp, vDir, vFrente, vOlha, mTmp;
var pronto = false;
var larguraTela = window.innerWidth, alturaTela = window.innerHeight;
var olhar = { yaw: 180, pitch: 30, fov: 62, alvoYaw: 180, alvoPitch: 30, alvoFov: 62, suav: 0.12 };
var FOV_MIN = 18, FOV_MAX = 100;

var PLANETAS = [
  { id: 'mercurio', nome: 'Mercúrio', mag: -0.3, cor: [1.0, 0.92, 0.84] },
  { id: 'venus',    nome: 'Vênus',    mag: -3.9, cor: [1.0, 0.97, 0.90] },
  { id: 'marte',    nome: 'Marte',    mag:  1.2, cor: [1.0, 0.62, 0.45] },
  { id: 'jupiter',  nome: 'Júpiter',  mag: -2.0, cor: [1.0, 0.94, 0.84] },
  { id: 'saturno',  nome: 'Saturno',  mag:  1.0, cor: [1.0, 0.90, 0.72] }
];

function vec3Eq(v, r){ return new THREE.Vector3(v[0] * (r || 1), v[1] * (r || 1), v[2] * (r || 1)); }
function vetor3(alt, az, r){ var v = ASTRO.vetor(alt, az); return new THREE.Vector3(v[0] * r, v[1] * r, v[2] * r); }
function corReal(hex){ var c = new THREE.Color(hex); return c.convertSRGBToLinear ? c.convertSRGBToLinear() : c; }
function registrarTela(mat){ materiaisTela.push(mat); if (tamBuffer) mat.uniforms.uTela.value.copy(tamBuffer); return mat; }
function soltarTela(mat){ var i = materiaisTela.indexOf(mat); if (i >= 0) materiaisTela.splice(i, 1); }
function novoCanvas(w, h){ var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

function materialEstrelas(){
  return registrarTela(new THREE.ShaderMaterial({
    uniforms: {
      uMagLimite: { value: 7.6 }, uPx: { value: 1 }, uZoom: { value: 1 }, uTime: { value: 0 },
      uCintila: { value: 0.24 }, uOpacity: { value: 1 }, uAtmosfera: { value: 1 }, uTela: { value: new THREE.Vector2(1, 1) }
    },
    vertexShader: vsEstrela, fragmentShader: fsEstrela,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  }));
}

function geometriaQuads(centros, extras, dinamico){
  var g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  var c = new THREE.InstancedBufferAttribute(new Float32Array(centros), 3);
  if (dinamico) c.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('centro', c);
  Object.keys(extras).forEach(function(nome){
    var e = extras[nome];
    g.setAttribute(nome, new THREE.InstancedBufferAttribute(new Float32Array(e.dados), e.tam));
  });
  g.instanceCount = c.count;
  return g;
}
function malhaQuads(geo, mat){ var m = new THREE.Mesh(geo, mat); m.frustumCulled = false; return m; }

function iniciar3D(){
  vTmp = new THREE.Vector3(); vDir = new THREE.Vector3(); vFrente = new THREE.Vector3(); vOlha = new THREE.Vector3();
  mTmp = new THREE.Matrix4(); tamBuffer = new THREE.Vector2(1, 1);
  ORIGEM = new THREE.Vector3(0, OLHO, 0);

  var canvas = $('cena');
  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: MODO_TESTE });
  if (!renderer.capabilities.isWebGL2 && !renderer.extensions.get('ANGLE_instanced_arrays')) throw new Error('sem instanciamento');
  renderer.setPixelRatio(MODO_TESTE ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  var w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
  renderer.setSize(w, h, false);
  renderer.setClearColor(0x05060c, 1);
  if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.getDrawingBufferSize(tamBuffer);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(olhar.fov, w / h, 0.3, rc(1200));
  camera.position.copy(ORIGEM);
  scene.add(camera);

  // se o aparelho apertar a memória e derrubar o 3D: recarrega uma vez; se cair de novo, versão sem 3D
  canvas.addEventListener('webglcontextlost', function(e){
    e.preventDefault();
    pronto = false;
    var jaRecarregou = false;
    try { jaRecarregou = sessionStorage.getItem('ceu-recarregou') === '1'; sessionStorage.setItem('ceu-recarregou', '1'); } catch (err){}
    if (!jaRecarregou) window.location.reload();
    else semTresD();
  }, false);

  grupoCeu = new THREE.Group();     // fica sempre em volta da câmera (o céu está no infinito)
  scene.add(grupoCeu);
  grupoEq = new THREE.Group();      // estrelas, via láctea e linhas, em coordenadas J2000: gira com a hora
  grupoCeu.add(grupoEq);

  criarDomo();
  criarViaLactea();
  criarEstrelas();
  criarNuvensMagalhaes();
  criarPlanetas();
  criarLua();
  criarChao();
  criarLinhas();

  relogio = new THREE.Clock();
  window.addEventListener('resize', aoRedimensionar);
  aoRedimensionar();
  pronto = true;
}

function criarDomo(){
  domo = new THREE.Mesh(
    new THREE.SphereGeometry(R_DOMO, 48, 32),
    new THREE.ShaderMaterial({ uniforms: { uBrilho: { value: 1 } }, vertexShader: vsDomo, fragmentShader: fsDomo, side: THREE.BackSide, depthWrite: false })
  );
  domo.renderOrder = -10;
  grupoCeu.add(domo);
}

function criarEstrelas(){
  var pos = [], cor = [], mag = [], fase = [];
  function juntar(ra, dec, m, bv){
    var v = eqArr(ra, dec);
    pos.push(v[0] * R_ESTRELAS, v[1] * R_ESTRELAS, v[2] * R_ESTRELAS);
    var c = ASTRO.corDaEstrela(bv);
    cor.push(lerp(c[0], 1.0, 0.16), lerp(c[1], 0.93, 0.16), lerp(c[2], 0.97, 0.16));
    mag.push(m);
    fase.push(Math.random() * 100);
  }
  var catalogo = [];
  for (var i = 0; i < ESTRELAS.length; i += 4) {
    juntar(ESTRELAS[i], ESTRELAS[i + 1], ESTRELAS[i + 2], ESTRELAS[i + 3]);
    catalogo.push(eqArr(ESTRELAS[i], ESTRELAS[i + 1]));
  }
  // estrelas dos desenhos indígenas que ficam além da magnitude 6 do catálogo
  Object.keys(ESTRELAS_HIP).forEach(function(h){
    var e = ESTRELAS_HIP[h], v = eqArr(e[0], e[1]);
    var tem = false;
    for (var k = 0; k < catalogo.length && !tem; k++) if (produto(v, catalogo[k]) > PERTO) tem = true;
    if (!tem) juntar(e[0], e[1], e[2], 0.6);
  });
  var g = geometriaQuads(pos, { aColor: { dados: cor, tam: 3 }, aMag: { dados: mag, tam: 1 }, aPhase: { dados: fase, tam: 1 } });
  estrelasMalha = malhaQuads(g, materialEstrelas());
  estrelasMalha.renderOrder = -4;
  grupoEq.add(estrelasMalha);
}

function assarViaLactea(){
  var LW = celular ? 2048 : 4096, LH = celular ? 512 : 1024;
  var alvo = new THREE.WebGLRenderTarget(LW, LH, {
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false,
    depthBuffer: false, stencilBuffer: false, wrapS: THREE.RepeatWrapping
  });
  var cenaAssar = new THREE.Scene();
  var camAssar = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  var quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { uBMax: { value: BMAX_VL } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: fsAssarVL, depthTest: false, depthWrite: false
  }));
  quad.frustumCulled = false;
  cenaAssar.add(quad);
  renderer.setRenderTarget(alvo);
  renderer.render(cenaAssar, camAssar);
  var pixels = new Uint8Array(LW * LH * 4);
  renderer.readRenderTargetPixels(alvo, 0, 0, LW, LH, pixels);
  renderer.setRenderTarget(null);
  quad.geometry.dispose();
  quad.material.dispose();
  return { textura: alvo.texture, pixels: pixels, w: LW, h: LH };
}

function criarViaLactea(){
  var assada = assarViaLactea();
  var BMAX = BMAX_VL, NL = 180, NB = 32;
  var pos = [], uv = [], idx = [];
  for (var j = 0; j <= NB; j++) {
    var bb = -BMAX + j / NB * 2 * BMAX;
    for (var i = 0; i <= NL; i++) {
      var ll = i / NL * 360;
      var eq = ASTRO.galacticaParaJ2000(ll, bb);
      var v = eqArr(eq.ra, eq.dec);
      pos.push(v[0] * R_VL, v[1] * R_VL, v[2] * R_VL);
      uv.push(i / NL, j / NB);
    }
  }
  for (j = 0; j < NB; j++) {
    for (i = 0; i < NL; i++) {
      var a0 = j * (NL + 1) + i, a1 = a0 + 1, b0 = a0 + NL + 1, b1 = b0 + 1;
      idx.push(a0, b0, a1, a1, b0, b1);
    }
  }
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  viaLactea = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { uMapa: { value: assada.textura }, uOpacity: { value: 1.45 } },
    vertexShader: vsViaLactea, fragmentShader: fsViaLactea,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  }));
  viaLactea.renderOrder = -6;
  viaLactea.frustumCulled = false;
  grupoEq.add(viaLactea);

  // milhares de estrelinhas que seguem as nuvens da via láctea (e somem nas faixas escuras)
  var px = assada.pixels, W = assada.w, Hh = assada.h;
  function brilhoEm(l, b){
    var x = clamp(Math.floor(l / 360 * W), 0, W - 1);
    var y = clamp(Math.floor((b + BMAX) / (2 * BMAX) * Hh), 0, Hh - 1);
    var k = (y * W + x) * 4;
    return (px[k] + px[k + 1] + px[k + 2]) / 765;
  }
  var total = celular ? 22000 : 40000;
  var sorte = sorteio(7);
  var p2 = [], cor = [], mag = [], fase = [];
  var guarda = 0;
  while (mag.length < total && guarda++ < total * 40) {
    var l2 = sorte() * 360;
    var b2 = (sorte() * 2 - 1) * BMAX;
    var br = brilhoEm(l2, b2);
    if (sorte() > Math.sqrt(clamp(br / 0.5, 0, 1)) * 0.7 + 0.004) continue;
    var eq2 = ASTRO.galacticaParaJ2000(l2, b2);
    var v2 = eqArr(eq2.ra, eq2.dec);
    p2.push(v2[0] * R_POEIRA, v2[1] * R_POEIRA, v2[2] * R_POEIRA);
    var qual = sorte();
    var tom = qual < 0.45 ? [1.0, 0.93, 0.86] : qual < 0.85 ? [0.92, 0.92, 1.0] : [1.0, 0.8, 0.72];
    var luzinha = 0.75 + sorte() * 0.25;
    cor.push(tom[0] * luzinha, tom[1] * luzinha, tom[2] * luzinha);
    mag.push(6.2 + Math.pow(sorte(), 0.6) * 1.9);
    fase.push(sorte() * 100);
  }
  var gp = geometriaQuads(p2, { aColor: { dados: cor, tam: 3 }, aMag: { dados: mag, tam: 1 }, aPhase: { dados: fase, tam: 1 } });
  poeiraVL = malhaQuads(gp, materialEstrelas());
  poeiraVL.renderOrder = -5;
  grupoEq.add(poeiraVL);
}

/* ---- as nuvens de magalhães (duas galáxias vizinhas, visíveis do Brasil) ---- */
var NUVENS = [
  { ra: 80.894, dec: -69.756, larg: 150, alt: 118, nome: 'Grande Nuvem de Magalhães' },
  { ra: 13.187, dec: -72.829, larg: 78,  alt: 52,  nome: 'Pequena Nuvem de Magalhães' }
];
function criarNuvensMagalhaes(){
  NUVENS.forEach(function(n){
    var c = novoCanvas(256, 256);
    var ctx = c.getContext('2d');
    ctx.translate(128, 128);
    ctx.scale(1, n.alt / n.larg);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
    g.addColorStop(0, 'rgba(225,215,255,0.5)');
    g.addColorStop(0.4, 'rgba(200,185,240,0.18)');
    g.addColorStop(1, 'rgba(200,185,240,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 128, 0, Math.PI * 2); ctx.fill();
    var tex = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
    var mesh = new THREE.Mesh(new THREE.PlaneGeometry(rc(n.larg), rc(n.larg)), new THREE.MeshBasicMaterial({
      map: tex, transparent: true, depthWrite: false, opacity: 0.45, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false
    }));
    mesh.position.copy(vec3Eq(eqArr(n.ra, n.dec), R_NUVEM));
    mesh.lookAt(0, 0, 0);       // o grupo ainda está parado aqui, então o "centro" é a origem mesmo
    mesh.rotateZ(0.6);
    mesh.renderOrder = -5;
    grupoEq.add(mesh);
    nuvens.push(mesh);
  });
}

function criarPlanetas(){
  var pos = [], cor = [], mag = [], fase = [];
  PLANETAS.forEach(function(p){ pos.push(0, -R_ESTRELAS, 0); cor.push(p.cor[0], p.cor[1], p.cor[2]); mag.push(p.mag); fase.push(Math.random() * 100); });
  var g = geometriaQuads(pos, { aColor: { dados: cor, tam: 3 }, aMag: { dados: mag, tam: 1 }, aPhase: { dados: fase, tam: 1 } }, true);
  planetasMalha = malhaQuads(g, materialEstrelas());
  planetasMalha.renderOrder = -4;
  grupoCeu.add(planetasMalha);
}
function atualizarPlanetas(){
  var a = planetasMalha.geometry.getAttribute('centro');
  PLANETAS.forEach(function(p, i){
    var h = ceu.planetas[p.id];
    var v = vetor3(h.alt, h.az, R_ESTRELAS);
    a.setXYZ(i, v.x, v.y, v.z);
  });
  a.needsUpdate = true;
}

/* ---- a lua na fase certa, o lado aceso virado para o sol ---- */
function texturaLua(fracao){
  var s = 256, r = 100;
  var c = novoCanvas(s, s);
  var ctx = c.getContext('2d');
  ctx.translate(s / 2, s / 2);
  ctx.fillStyle = '#fff4ea';
  ctx.beginPath();
  ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
  ctx.closePath();
  ctx.fill();
  var k = 1 - 2 * fracao;
  ctx.save();
  if (k > 0) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(0.5, r * k), r + 1, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#fff4ea';
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(0.5, -r * k), r, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';   // luz cinérea: o resto da lua quase invisível
  ctx.fillStyle = 'rgba(140,130,170,0.2)';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return c;
}
function texturaBrilho(cor){
  var s = 256;
  var c = novoCanvas(s, s);
  var ctx = c.getContext('2d');
  var g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0.0, cor.replace('ALPHA', '0.95'));
  g.addColorStop(0.18, cor.replace('ALPHA', '0.42'));
  g.addColorStop(0.5, cor.replace('ALPHA', '0.10'));
  g.addColorStop(1.0, cor.replace('ALPHA', '0'));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return c;
}
function criarLua(){
  texLua = new THREE.CanvasTexture(texturaLua(0.5));
  if (THREE.sRGBEncoding !== undefined) texLua.encoding = THREE.sRGBEncoding;
  lua = new THREE.Mesh(
    new THREE.PlaneGeometry(rc(22), rc(22)),
    new THREE.MeshBasicMaterial({ map: texLua, transparent: true, depthWrite: false, opacity: 1, fog: false })
  );
  lua.renderOrder = -3;
  grupoCeu.add(lua);
  brilhoLua = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(texturaBrilho('rgba(255,238,228,ALPHA)')),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.26
  }));
  brilhoLua.scale.set(rc(110), rc(110), 1);
  brilhoLua.renderOrder = -3;
  grupoCeu.add(brilhoLua);
}
function atualizarLua(){
  var l = ceu.lua;
  var m = vetor3(l.alt, l.az, R_LUA);
  var mN = m.clone().normalize();
  var s = vetor3(ceu.sol.alt, ceu.sol.az, 1);
  var t = s.clone().addScaledVector(mN, -s.dot(mN)).normalize();
  var z = mN.clone().negate();
  var y = new THREE.Vector3().crossVectors(z, t);
  lua.quaternion.setFromRotationMatrix(mTmp.makeBasis(t, y, z));
  lua.position.copy(m);
  brilhoLua.position.copy(vetor3(l.alt, l.az, R_LUA - 120));
  if (Math.abs(l.fracao - fracaoLua) > 0.015) {
    texLua.image = texturaLua(l.fracao);
    texLua.needsUpdate = true;
    fracaoLua = l.fracao;
  }
  lua.visible = brilhoLua.visible = l.alt > -3;
}

/* ---- o chão: morros e árvores, sem cidade (céu de campo) ---- */
var ARVORES = [];
function perfilHorizonte(az){
  var r = az * RAD;
  var e = 0.85 + 0.40 * Math.sin(r * 2 + 0.7) + 0.28 * Math.sin(r * 5 + 2.1) + 0.12 * Math.sin(r * 13 + 0.4) + 0.06 * Math.sin(r * 31 + 1.3);
  e = Math.max(0.25, e);
  for (var i = 0; i < ARVORES.length; i++) {
    var p = ARVORES[i];
    var d = Math.abs(difAz(az, p.az));
    if (d > p.larg) continue;
    var h = e + p.alt * Math.sqrt(1 - Math.pow(d / p.larg, 2));
    if (h > e) e = h;
  }
  return Math.max(0.1, e);
}
function criarChao(){
  var sorte = sorteio(1612);
  for (var i = 0; i < 140; i++) ARVORES.push({ az: sorte() * 360, larg: 0.5 + sorte() * 1.5, alt: 0.3 + sorte() * 1.0 });

  var chao = new THREE.Mesh(new THREE.CircleGeometry(1400, 64), new THREE.MeshBasicMaterial({ color: corReal(0x020205), fog: false }));
  chao.rotation.x = -Math.PI / 2;
  scene.add(chao);

  var R = 520, N = 1440;
  var pos = [], idx = [];
  for (i = 0; i <= N; i++) {
    var az = i / N * 360;
    var topo = OLHO + R * Math.tan(perfilHorizonte(az) * RAD);
    var x = R * Math.sin(az * RAD), zz = -R * Math.cos(az * RAD);
    pos.push(x, -2, zz, x, topo, zz);
  }
  for (i = 0; i < N; i++) { var a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: corReal(0x040409), side: THREE.DoubleSide, fog: false })));
}

/* ---- linhas ---- */
function chaveSeg(a, b){
  var ka = a[0].toFixed(4) + ',' + a[1].toFixed(4) + ',' + a[2].toFixed(4);
  var kb = b[0].toFixed(4) + ',' + b[1].toFixed(4) + ',' + b[2].toFixed(4);
  return ka < kb ? ka + '|' + kb : kb + '|' + ka;
}
function malhaLinhas(figuras, cor, largura){
  var pos = [], B = [], lado = [], ponta = [], tt = [], fol = [], idx = [], n = 0;
  var feitos = {};   // trecho repetido (duas figuras na mesma estrela) é desenhado uma vez só, senão a luz soma
  figuras.forEach(function(f){
    var N = f.segs.length;
    f.segs.forEach(function(s, k){
      var a = s[0], b = s[1];
      var chave = chaveSeg(a, b);
      if (feitos[chave]) return;
      feitos[chave] = true;
      var fo = f.folgas ? f.folgas[k] : [1, 1];
      for (var q = 0; q < 4; q++) {
        pos.push(a[0] * R_LINHA, a[1] * R_LINHA, a[2] * R_LINHA);
        B.push(b[0] * R_LINHA, b[1] * R_LINHA, b[2] * R_LINHA);
        lado.push(q % 2 === 0 ? 1 : -1);
        ponta.push(q < 2 ? 0 : 1);
        tt.push(k / N, (k + 1) / N);
        fol.push(fo[0], fo[1]);
      }
      var o = n * 4;
      idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      n++;
    });
  });
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 3));
  g.setAttribute('aLado', new THREE.Float32BufferAttribute(lado, 1));
  g.setAttribute('aPonta', new THREE.Float32BufferAttribute(ponta, 1));
  g.setAttribute('aT', new THREE.Float32BufferAttribute(tt, 2));
  g.setAttribute('aFolga', new THREE.Float32BufferAttribute(fol, 2));
  g.setIndex(idx);
  var m = registrarTela(new THREE.ShaderMaterial({
    uniforms: {
      uTela: { value: new THREE.Vector2(1, 1) }, uLargura: { value: largura }, uFolga: { value: 5 },
      uCor: { value: new THREE.Color(cor) }, uOpacity: { value: 0 }, uDesenho: { value: 0 }
    },
    vertexShader: vsLinha, fragmentShader: fsLinha,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  }));
  var mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  mesh.renderOrder = -2;
  mesh.visible = false;
  mesh.userData = { largura: largura, p: 0, alvo: 0 };
  return mesh;
}
function criarLinhas(){
  linhasEu = malhaLinhas(IDS_EU.map(function(id){ return FIG[id]; }), COR.eu, 2.1);
  linhasInd = malhaLinhas(IDS_IND.map(function(id){ return FIG[id]; }), COR.ind, 2.7);
  grupoEq.add(linhasEu);
  grupoEq.add(linhasInd);
}
function trocarDestaque(antigo, figura, cor){
  if (antigo) { grupoEq.remove(antigo); antigo.geometry.dispose(); soltarTela(antigo.material); antigo.material.dispose(); }
  if (!figura) return null;
  var d = malhaLinhas([figura], cor, 3.6);
  d.renderOrder = -1;
  d.visible = true;
  grupoEq.add(d);
  return d;
}

/* ---- o tempo mudou: gira o céu e acerta a lua e os planetas ---- */
function aplicarTempo(){
  calcularCeu();
  if (pronto || grupoEq) {
    mTmp.makeBasis(vec3Eq(BASE[0]), vec3Eq(BASE[1]), vec3Eq(BASE[2]));
    grupoEq.quaternion.setFromRotationMatrix(mTmp);
    grupoEq.updateMatrixWorld(true);
    atualizarLua();
    atualizarPlanetas();
  }
  atualizarQuando();
  atualizarOnde();
  if (estado.modo === 'brasil') { garantirCalendario(); marcarVistas(); }
}
/* o mesmo giro, sem mexer nos painéis (para o tempo que anda sozinho) */
function girarCeu(){
  calcularCeu();
  mTmp.makeBasis(vec3Eq(BASE[0]), vec3Eq(BASE[1]), vec3Eq(BASE[2]));
  grupoEq.quaternion.setFromRotationMatrix(mTmp);
  atualizarLua();
  atualizarPlanetas();
}

/* ============================================================
   rótulos (em html, por cima do 3d)
   ============================================================ */
var camadaRotulos = $('rotulos');
var rotulos = [];
var rotulosVisiveis = [];
var OY = { joykexo: 26, eixu: 24, queixada: -34 };   // as figuras pequenas: o nome fica ao lado, sem cobrir as estrelas

function novoRotulo(cfg){
  var el = document.createElement('div');
  el.className = 'rotulo ' + cfg.classe;
  el.innerHTML = cfg.html;
  camadaRotulos.appendChild(el);
  var r = { el: el, cfg: cfg, w: 0, h: 0, dx: 0, dy: 0, vis: false, x: -9999, y: -9999, rx: 0, ry: 0 };
  if (cfg.eq) cfg.v = vec3Eq(cfg.eq);
  rotulos.push(r);
  return r;
}

function criarRotulos(){
  var usadosEmPar = {};
  IDS_IND.forEach(function(i){ FIG[i].dados.principais.forEach(function(p){ usadosEmPar[p] = true; }); });

  IDS_EU.forEach(function(id){
    var f = FIG[id];
    f.rotulo = novoRotulo({
      classe: 'eu r' + f.rank, html: esc(f.nome), eq: f.ancora, fig: id,
      modos: usadosEmPar[id] ? ['europeias'] : ['europeias', 'comparar'],
      prio: 40 - f.rank * 8
    });
    // no "do Brasil", o nome vem com os meses em que ela aparece às 21h
    f.rotuloBr = novoRotulo({ classe: 'eu br r' + f.rank, html: esc(f.nome) + '<small></small>', eq: f.ancora, fig: id, modos: ['brasil'], prio: 40 - f.rank * 8 });
  });
  IDS_IND.forEach(function(id){
    var f = FIG[id], d = f.dados;
    var pequeno = d.nativo !== d.nome ? d.nativo : d.apelido;
    var tam = f.verts.length / 10;
    var esquerda = d.principais.map(nomeDe).join(' · ');
    // o rótulo duplo vem antes: se ele não couber na tela, o nome indígena sozinho aparece no lugar
    f.rotuloPar = novoRotulo({
      classe: 'par', par: true, eq: f.ancoraPar, fig: id, modos: ['comparar'], prio: 60 + tam, oy: OY[id] || 0,
      reserva: f.vertsPar, minReserva: 2,
      html: '<span class="e">' + esc(esquerda) + '</span><i></i><span class="d"><b>' + esc(d.nome) + '</b><small>' + esc(pequeno) + '</small></span>'
    });
    f.rotulo = novoRotulo({
      classe: 'ind', html: '<b>' + esc(d.nome) + '</b><small>' + esc(pequeno) + '</small>', eq: f.ancora, fig: id,
      modos: ['indigenas', 'comparar'], soSemPar: true, prio: 55 + tam, oy: OY[id] || 0,
      reserva: f.verts, minReserva: 3
    });
    f.rotuloBr = novoRotulo({
      classe: 'ind br', html: '<b>' + esc(d.nome) + '</b><small></small>', eq: f.ancora, fig: id,
      modos: ['brasil'], prio: 55 + tam, oy: OY[id] || 0, reserva: f.verts, minReserva: 3
    });
    // as partes do desenho (cabeça, bico...), só com a figura escolhida
    (d.partes || []).forEach(function(p){
      var v = p.hip ? centroide(p.hip.map(function(h){ var e = ESTRELAS_HIP[h]; return eqArr(e[0], e[1]); })) : eqArr(p.ra, p.dec);
      novoRotulo({ classe: 'parte', html: esc(p.nome), eq: v, parteDe: id, modos: ['indigenas', 'comparar', 'brasil'], prio: 88, oy: 18 });
    });
  });
  // no "do Brasil": as que nunca sobem aqui ficam escritas no horizonte do polo escondido
  rotuloNunca = novoRotulo({ classe: 'nunca', html: '', mundo: function(){ return vNunca; }, modos: ['brasil'], prio: 96, altMin: -1, oy: -24, vazio: true });
  // estrelas brilhantes
  ESTRELAS_NOMES.forEach(function(e){
    novoRotulo({ classe: 'estrela', html: esc(e[0]), eq: eqArr(e[1], e[2]), modos: ['', 'europeias'], prio: 12 - e[3] * 2, oy: 14 });
  });
  NUVENS.forEach(function(n){
    novoRotulo({ classe: 'nuvem', html: esc(n.nome), eq: eqArr(n.ra, n.dec), modos: [''], prio: 9 });
  });
  // planetas e lua: a posição vem a cada mudança de hora
  PLANETAS.forEach(function(p){
    novoRotulo({ classe: 'planeta', html: esc(p.nome), mundo: function(){ var h = ceu.planetas[p.id]; return ASTRO.vetor(h.alt, h.az); }, modos: ['', 'europeias', 'indigenas', 'comparar', 'brasil'], prio: 50, oy: -16 });
  });
  novoRotulo({ classe: 'planeta', html: 'Lua', mundo: function(){ return ASTRO.vetor(ceu.lua.alt, ceu.lua.az); }, modos: ['', 'europeias', 'indigenas', 'comparar', 'brasil'], prio: 50, oy: -42 });
  [['norte', 0], ['leste', 90], ['sul', 180], ['oeste', 270]].forEach(function(p){
    var v = ASTRO.vetor(2.6, p[1]);
    novoRotulo({ classe: 'cardeal', html: p[0], mundo: function(){ return v; }, modos: ['', 'europeias', 'indigenas', 'comparar', 'brasil'], prio: 100, altMin: -1 });
  });
}

var rotuloNunca = null, vNunca = [0, 0.087, -0.996];
/* os meses embaixo de cada nome e o aviso do horizonte, quando muda a cidade ou o ano */
function atualizarRotulosAno(){
  if (!calendario || !rotulos.length) return;
  IDS_ANO.forEach(function(id){
    var r = FIG[id].rotuloBr;
    if (!r) return;
    var s = r.el.querySelector('small'), t = calendario.figs[id].rotulo;
    if (s && s.textContent !== t) { s.textContent = t; medirRotulo(r); }
  });
  if (rotuloNunca) {
    var nomes = calendario.nunca.map(nomeDe), t = '';
    if (nomes.length === 1) t = 'nunca sobe aqui: ' + nomes[0];
    else if (nomes.length > 1) {
      var mostra = nomes.slice(0, 3), resto = nomes.length - mostra.length;
      t = 'nunca sobem aqui: ' + (resto ? mostra.join(', ') + ' e mais ' + resto : mostra.slice(0, -1).join(', ') + ' e ' + mostra[mostra.length - 1]);
    }
    rotuloNunca.el.textContent = t;
    rotuloNunca.cfg.vazio = !t;
    // o polo que fica escondido: o norte, para quem está no hemisfério sul
    vNunca = ASTRO.vetor(5, estado.cidade.lat < 0 ? 0 : 180);
    medirRotulo(rotuloNunca);
  }
}

function medirRotulo(r){
  r.w = r.el.offsetWidth;
  r.h = r.el.offsetHeight;
  if (r.cfg.par) {
    var e = r.el.querySelector('.e');
    r.dx = -((e ? e.offsetWidth : 0) + 11);
  } else {
    r.dx = -r.w / 2;
  }
  r.dy = -r.h / 2 + (r.cfg.oy || 0);
}
function medirRotulos(){ rotulos.forEach(medirRotulo); }

function rotuloNoModo(r){
  var c = r.cfg;
  if (c.vazio) return false;
  if (c.parteDe) return !!(estado.selecao && estado.selecao.ind === c.parteDe && c.modos.indexOf(estado.modo || '') >= 0);
  return c.modos.indexOf(estado.modo || '') >= 0;
}
function prioridade(r){
  var p = r.cfg.prio + (r.vis ? 0.6 : 0);
  if (estado.selecao && r.cfg.fig && (r.cfg.fig === estado.selecao.eu || r.cfg.fig === estado.selecao.ind)) p += 200;
  return p;
}

var candidatos = [];
var vRes = null;
/* o ponto na tela, se ele estiver na frente e dentro da tela */
function pontoNaTela(dir, W, H){
  if (dir.dot(vFrente) < 0.12) return null;
  vTmp.copy(camera.position).addScaledVector(dir, 1000).project(camera);
  var x = (vTmp.x + 1) * 0.5 * W, y = (1 - vTmp.y) * 0.5 * H;
  if (x < -8 || x > W + 8 || y < -8 || y > H + 8) return null;
  return [x, y];
}
/* quando o ponto do nome está escondido, o nome vai para o pedaço da figura que aparece na tela */
function pontoReserva(lista, minimo, W, H){
  var sx = 0, sy = 0, sz = 0, n = 0;
  for (var k = 0; k < lista.length; k++) {
    var v = lista[k];
    vRes.set(v[0], v[1], v[2]).applyQuaternion(grupoEq.quaternion);
    if (vRes.y < 0.03 || vRes.dot(vFrente) < 0.12) continue;
    vTmp.copy(camera.position).addScaledVector(vRes, 1000).project(camera);
    if (Math.abs(vTmp.x) > 0.9 || Math.abs(vTmp.y) > 0.86) continue;
    sx += vRes.x; sy += vRes.y; sz += vRes.z; n++;
  }
  if (n < minimo) return null;
  vDir.set(sx, sy, sz).normalize();
  return pontoNaTela(vDir, W, H);
}
function atualizarRotulos(){
  var W = larguraTela, H = alturaTela;
  camera.getWorldDirection(vFrente);
  if (!vRes) vRes = new THREE.Vector3();
  candidatos.length = 0;
  for (var i = 0; i < rotulos.length; i++) {
    var r = rotulos[i], c = r.cfg;
    r.candidato = false;
    if (!rotuloNoModo(r)) { esconder(r); continue; }
    // na comparação, o nome indígena sozinho só aparece quando o rótulo duplo não está na tela
    if (c.soSemPar && estado.modo === 'comparar' && FIG[c.fig].rotuloPar.candidato) { esconder(r); continue; }
    if (c.v) vDir.copy(c.v).applyQuaternion(grupoEq.quaternion);
    else { var m = c.mundo(); vDir.set(m[0], m[1], m[2]); }
    var p = null;
    if (vDir.y >= (c.altMin !== undefined ? c.altMin * RAD : 0.012)) p = pontoNaTela(vDir, W, H);
    if (!p && c.reserva) p = pontoReserva(c.reserva, c.minReserva || 3, W, H);
    if (!p) { esconder(r); continue; }
    // o nome é empurrado para dentro da tela, sem cortar
    r.rx = clamp(p[0] + r.dx, 6, Math.max(6, W - r.w - 6));
    r.ry = p[1] + r.dy;
    r.candidato = true;
    candidatos.push(r);
  }
  candidatos.sort(function(a, b){ return prioridade(b) - prioridade(a); });
  rotulosVisiveis.length = 0;
  // o botão da data e a barra de baixo também ocupam lugar: nome nenhum fica embaixo deles
  var ocupados = obstaculos.slice();
  for (i = 0; i < candidatos.length; i++) {
    var a = candidatos[i], livre = true;
    for (var j = 0; j < ocupados.length; j++) {
      var o = ocupados[j];
      if (a.rx < o.rx + o.w + 6 && a.rx + a.w + 6 > o.rx && a.ry < o.ry + o.h + 2 && a.ry + a.h + 2 > o.ry) { livre = false; break; }
    }
    if (livre) { rotulosVisiveis.push(a); ocupados.push(a); mostrar(a); } else esconder(a);
  }
}
var obstaculos = [];
function medirObstaculos(){
  obstaculos = ['quando', 'dica', 'barra'].map(function(id){
    var r = $(id).getBoundingClientRect();
    return { rx: r.left, ry: r.top, w: r.width, h: r.height };
  }).filter(function(o){ return o.w > 0 && o.h > 0; });
}
function mostrar(r){
  if (Math.abs(r.rx - r.x) > 0.2 || Math.abs(r.ry - r.y) > 0.2) {
    r.el.style.transform = 'translate3d(' + r.rx.toFixed(1) + 'px,' + r.ry.toFixed(1) + 'px,0)';
    r.x = r.rx; r.y = r.ry;
  }
  if (!r.vis) { r.el.classList.add('vis'); r.vis = true; }
}
function esconder(r){ if (r.vis) { r.el.classList.remove('vis'); r.vis = false; } }

/* ============================================================
   olhar em volta
   ============================================================ */
function olharPara(alt, az, fov, devagar){
  olhar.alvoPitch = clamp(alt, -4, 89);
  // sempre pelo caminho mais curto, mesmo depois de várias voltas arrastando
  var delta = ((((az - olhar.yaw) % 360) + 540) % 360) - 180;
  olhar.alvoYaw = olhar.yaw + delta;
  if (fov) olhar.alvoFov = clamp(fov, FOV_MIN, FOV_MAX);
  olhar.suav = devagar ? 0.045 : 0.12;
}
/* a parte da tela que sobra livre (sem o painel, a barra e o topo) */
function regiaoLivre(){
  var W = larguraTela, H = alturaTela;
  var barra = $('barra').getBoundingClientRect();
  var x0 = 0, x1 = W, y0 = 56, y1 = Math.min(H, barra.top - 34);
  var p = painel.classList.contains('aberto') ? painel : (lista.classList.contains('aberto') ? lista : null);
  if (p) {
    var r = p.getBoundingClientRect();
    if (W >= 900) x1 = Math.min(x1, r.left - 10);
    else y1 = Math.min(y1, r.top - 10);
  }
  return { x0: x0, x1: Math.max(x0 + 120, x1), y0: y0, y1: Math.max(y0 + 90, y1) };
}
/* vira a câmera para a figura, do tamanho certo e no meio da parte livre da tela */
function olharParaFigura(id, outro){
  var f = FIG[id];
  var verts = outro ? f.verts.concat(FIG[outro].verts) : f.verts;
  var centro = outro ? centroide(verts) : f.ancora;
  var raio = 0;
  verts.forEach(function(v){ raio = Math.max(raio, Math.acos(clamp(produto(v, centro), -1, 1)) * GRAU); });
  var c = altAzDe(paraMundo(centro));
  var reg = regiaoLivre(), W = larguraTela, H = alturaTela, aspecto = W / H;
  var meia = clamp(raio * 1.12 + 3, 6, 62) * RAD;
  var fw = (reg.x1 - reg.x0) / W, fh = (reg.y1 - reg.y0) / H;
  var t = Math.max(Math.tan(meia) / fw / aspecto, Math.tan(meia) / fh);
  var fov = clamp(2 * Math.atan(t) * GRAU, 26, FOV_MAX);
  var tv = Math.tan(fov * RAD / 2), th = tv * aspecto;
  var nx = ((reg.x0 + reg.x1) / 2 - W / 2) / (W / 2);   // < 0: o meio livre fica à esquerda
  var ny = (H / 2 - (reg.y0 + reg.y1) / 2) / (H / 2);   // > 0: o meio livre fica acima
  var pitch = clamp(Math.max(c.alt, 4) - Math.atan(ny * tv) * GRAU, -4, 89);
  var yaw = c.az - Math.atan(nx * th) * GRAU / Math.max(Math.cos(pitch * RAD), 0.35);
  olharPara(pitch, yaw, fov, true);
}
function fovPadrao(){ return (larguraTela / alturaTela) < 1 ? 84 : 64; }

function atualizarCamera(dt){
  var k = 1 - Math.pow(1 - olhar.suav, dt * 60);
  olhar.yaw = lerp(olhar.yaw, olhar.alvoYaw, k);
  olhar.pitch = lerp(olhar.pitch, olhar.alvoPitch, k);
  olhar.fov = lerp(olhar.fov, olhar.alvoFov, k);
  camera.position.copy(ORIGEM);
  camera.up.set(0, 1, 0);
  vOlha.copy(ORIGEM).add(vetor3(olhar.pitch, olhar.yaw, 100));
  camera.lookAt(vOlha);
  if (Math.abs(camera.fov - olhar.fov) > 0.01) { camera.fov = olhar.fov; camera.updateProjectionMatrix(); }
}

/* a primeira olhada: para a constelação da estação que estiver mais alta */
function escolherPrimeiraVista(){
  var melhor = null;
  ['ema', 'homemVelho', 'veado', 'anta', 'Cru', 'Ori', 'Sco'].forEach(function(id){
    var c = altAzDe(paraMundo(FIG[id].ancora));
    if (c.alt > 14 && (!melhor || c.alt > melhor.alt)) melhor = c;
  });
  var fov = fovPadrao();
  if (melhor) { olhar.yaw = olhar.alvoYaw = melhor.az; olhar.pitch = olhar.alvoPitch = clamp(melhor.alt - 4, 16, 52); }
  else { olhar.yaw = olhar.alvoYaw = 180; olhar.pitch = olhar.alvoPitch = 30; }
  olhar.fov = olhar.alvoFov = fov;
  var p = parametro('olhar');
  if (p) {
    var q = p.split(',').map(Number);
    if (!isNaN(q[0])) olhar.yaw = olhar.alvoYaw = q[0];
    if (!isNaN(q[1])) olhar.pitch = olhar.alvoPitch = q[1];
    if (!isNaN(q[2])) olhar.fov = olhar.alvoFov = q[2];
  }
}

/* ============================================================
   tocar no céu
   ============================================================ */
function naTela(v){
  vDir.set(v[0], v[1], v[2]).applyQuaternion(grupoEq.quaternion);
  if (vDir.y < -0.01 || vDir.dot(vFrente) < 0.05) return null;
  vTmp.copy(camera.position).addScaledVector(vDir, 1000).project(camera);
  return [(vTmp.x + 1) * 0.5 * larguraTela, (1 - vTmp.y) * 0.5 * alturaTela];
}
function distSegmento(x, y, a, b){
  var dx = b[0] - a[0], dy = b[1] - a[1];
  var L = dx * dx + dy * dy;
  var t = L > 0 ? clamp(((x - a[0]) * dx + (y - a[1]) * dy) / L, 0, 1) : 0;
  var px = a[0] + t * dx - x, py = a[1] + t * dy - y;
  return Math.sqrt(px * px + py * py);
}
function cascaConvexa(pts){
  pts = pts.slice().sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; });
  function cruz(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
  var baixo = [], cima = [];
  pts.forEach(function(p){ while (baixo.length >= 2 && cruz(baixo[baixo.length - 2], baixo[baixo.length - 1], p) <= 0) baixo.pop(); baixo.push(p); });
  for (var i = pts.length - 1; i >= 0; i--) { var p = pts[i]; while (cima.length >= 2 && cruz(cima[cima.length - 2], cima[cima.length - 1], p) <= 0) cima.pop(); cima.push(p); }
  cima.pop(); baixo.pop();
  return baixo.concat(cima);
}
function dentroDoPoligono(x, y, poli){
  var dentro = false;
  for (var i = 0, j = poli.length - 1; i < poli.length; j = i++) {
    var xi = poli[i][0], yi = poli[i][1], xj = poli[j][0], yj = poli[j][1];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) dentro = !dentro;
  }
  return dentro;
}
function areaDoPoligono(poli){
  var a = 0;
  for (var i = 0, j = poli.length - 1; i < poli.length; j = i++) a += (poli[j][0] + poli[i][0]) * (poli[j][1] - poli[i][1]);
  return Math.abs(a / 2);
}
function idsDoModo(){
  if (estado.modo === 'europeias') return IDS_EU;
  if (estado.modo === 'indigenas') return IDS_IND;
  if (estado.modo === 'comparar' || estado.modo === 'brasil') return IDS_IND.concat(IDS_EU);
  return [];
}
function tocar(x, y, toque){
  if (!estado.modo || !pronto) return;
  camera.updateMatrixWorld();
  camera.getWorldDirection(vFrente);
  // 1) um nome
  for (var i = 0; i < rotulosVisiveis.length; i++) {
    var r = rotulosVisiveis[i];
    if (!r.cfg.fig) continue;
    if (x >= r.rx - 4 && x <= r.rx + r.w + 4 && y >= r.ry - 4 && y <= r.ry + r.h + 4) { escolherFigura(r.cfg.fig); return; }
  }
  var ids = idsDoModo();
  // 2) uma linha
  var lim = toque ? 30 : 20, melhor = null, melhorD = lim;
  ids.forEach(function(id){
    FIG[id].segs.forEach(function(s){
      var a = naTela(s[0]), b = naTela(s[1]);
      if (!a || !b) return;
      var d = distSegmento(x, y, a, b) - (FIG[id].tipo === 'ind' ? 1.5 : 0);
      if (d < melhorD) { melhorD = d; melhor = id; }
    });
  });
  if (melhor) { escolherFigura(melhor); return; }
  // 3) dentro do desenho
  var menor = Infinity;
  ids.forEach(function(id){
    var pts = FIG[id].verts.map(naTela).filter(Boolean);
    if (pts.length < 3) return;
    var casca = cascaConvexa(pts);
    if (casca.length >= 3 && dentroDoPoligono(x, y, casca)) {
      var ar = areaDoPoligono(casca);
      if (ar < menor) { menor = ar; melhor = id; }
    }
  });
  if (melhor) { escolherFigura(melhor); return; }
  fecharHistoria();
}
function escolherFigura(id){
  var f = FIG[id];
  if (estado.modo === 'europeias' || (estado.modo === 'brasil' && f.tipo !== 'ind')) abrirEuropeia(id);
  else if (estado.modo === 'indigenas' || estado.modo === 'brasil') abrirIndigena(id);
  else if (f.tipo === 'ind') abrirComparacao(null, id);
  else if (temParIndigena(id)) abrirComparacao(id, null);
  else abrirEuropeia(id);
}

function prepararInteracao(){
  var cena = $('cena');
  var toques = {}, distPinca = 0, inicio = null;
  cena.addEventListener('pointerdown', function(e){
    if (!estado.entrou) return;
    toques[e.pointerId] = { x: e.clientX, y: e.clientY };
    try { cena.setPointerCapture(e.pointerId); } catch (err){}
    var ids = Object.keys(toques);
    if (ids.length === 1) inicio = { x: e.clientX, y: e.clientY, t: performance.now(), andou: 0, toque: e.pointerType === 'touch' };
    else inicio = null;
    if (ids.length === 2) distPinca = Math.hypot(toques[ids[0]].x - toques[ids[1]].x, toques[ids[0]].y - toques[ids[1]].y);
    olhar.suav = 0.25;
  });
  cena.addEventListener('pointermove', function(e){
    if (!toques[e.pointerId]) return;
    var ids = Object.keys(toques);
    var antes = toques[e.pointerId];
    if (ids.length === 1) {
      var grausPorPx = olhar.fov / alturaTela;
      olhar.alvoYaw = olhar.alvoYaw - (e.clientX - antes.x) * grausPorPx;
      olhar.alvoPitch = clamp(olhar.alvoPitch + (e.clientY - antes.y) * grausPorPx, -4, 89);
      if (inicio) inicio.andou += Math.abs(e.clientX - antes.x) + Math.abs(e.clientY - antes.y);
      if (inicio && inicio.andou > 8) esconderDicaArrastar();
    }
    toques[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (ids.length === 2) {
      var d = Math.hypot(toques[ids[0]].x - toques[ids[1]].x, toques[ids[0]].y - toques[ids[1]].y);
      if (distPinca > 0) olhar.alvoFov = clamp(olhar.alvoFov * distPinca / d, FOV_MIN, FOV_MAX);
      distPinca = d;
    }
  });
  function soltar(e){
    var eraUm = Object.keys(toques).length === 1;
    delete toques[e.pointerId];
    distPinca = 0;
    if (eraUm && inicio && e.type === 'pointerup' && inicio.andou < 9 && performance.now() - inicio.t < 650) tocar(e.clientX, e.clientY, inicio.toque);
    if (!Object.keys(toques).length) inicio = null;
  }
  cena.addEventListener('pointerup', soltar);
  cena.addEventListener('pointercancel', soltar);
  cena.addEventListener('wheel', function(e){
    if (!estado.entrou) return;
    e.preventDefault();
    olhar.suav = 0.2;
    olhar.alvoFov = clamp(olhar.alvoFov * (1 + e.deltaY * 0.0012), FOV_MIN, FOV_MAX);
  }, { passive: false });
  // no iPhone, a pinça e o arrastar não podem virar zoom ou rolagem da página
  cena.addEventListener('touchmove', function(e){ e.preventDefault(); }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach(function(nome){
    document.addEventListener(nome, function(e){ e.preventDefault(); }, { passive: false });
  });
  // teclado: setas olham em volta, + e - aproximam
  window.addEventListener('keydown', function(e){
    if (e.target && /input|select|textarea/i.test(e.target.tagName)) return;
    if (e.key === 'Escape') { fecharHistoria(); fecharLista(); fecharTempo(); return; }
    if (!estado.entrou) return;
    var passo = olhar.fov / 8;
    if (e.key === 'ArrowLeft') olharPara(olhar.alvoPitch, olhar.alvoYaw - passo);
    else if (e.key === 'ArrowRight') olharPara(olhar.alvoPitch, olhar.alvoYaw + passo);
    else if (e.key === 'ArrowUp') olharPara(olhar.alvoPitch + passo, olhar.alvoYaw);
    else if (e.key === 'ArrowDown') olharPara(olhar.alvoPitch - passo, olhar.alvoYaw);
    else if (e.key === '+' || e.key === '=') olhar.alvoFov = clamp(olhar.alvoFov / 1.2, FOV_MIN, FOV_MAX);
    else if (e.key === '-') olhar.alvoFov = clamp(olhar.alvoFov * 1.2, FOV_MIN, FOV_MAX);
    else return;
    e.preventDefault();
  });
}

/* ============================================================
   modos (os três botões lá embaixo)
   ============================================================ */
var DICAS = {
  '':        ['arraste para olhar em volta · escolha um céu aqui embaixo', 'arraste para olhar em volta'],
  europeias: ['as constelações oficiais, de origem europeia · toque numa para ver a história', 'toque numa constelação'],
  indigenas: ['constelações tupi-guarani · toque numa para ver a história', 'toque numa constelação'],
  comparar:  ['azul: europeias · laranja: indígenas · onde dividem estrelas, os dois nomes ficam lado a lado', 'azul: europeias · laranja: indígenas'],
  brasil:    ['quando cada constelação aparece daqui · toque numa para ver a época dela', 'quando cada uma aparece daqui']
};
function atualizarDica(){
  var d = DICAS[estado.modo || ''], curto = window.innerWidth < 640;
  $('dicaTexto').textContent = (estado.modo === 'brasil' && pronto) ? textoContador(curto) : (curto ? d[1] : d[0]);
  $('verLista').hidden = !estado.modo;
  $('passarDias').hidden = !estado.modo || !pronto;
  $('passarDias').textContent = estado.tocandoDias ? 'parar' : 'passar o ano';
  if (pronto) medirObstaculos();
}
var arrastouUmaVez = false;
function esconderDicaArrastar(){ arrastouUmaVez = true; }

function mudarModo(m){
  if (m === estado.modo) m = null;
  var antes = estado.modo;
  estado.modo = m;
  fecharHistoria();
  fecharLista();
  document.querySelectorAll('.modo').forEach(function(b){
    var on = b.getAttribute('data-modo') === m;
    b.classList.toggle('ativo', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  document.body.setAttribute('data-modo', m || '');
  var comEu = { europeias: 1, comparar: 1, brasil: 1 }, comInd = { indigenas: 1, comparar: 1, brasil: 1 };
  if (linhasEu && comEu[m] && !comEu[antes]) linhasEu.userData.p = 0;
  if (linhasInd && comInd[m] && !comInd[antes]) linhasInd.userData.p = 0;
  if (m === 'brasil') { garantirCalendario(); marcarVistas(); }
  atualizarDica();
  if (!pronto && m) abrirLista();   // sem 3d, o botão abre direto a lista
}

function atualizarLinhas(dt){
  var px = renderer.getPixelRatio();
  var aEu = 0, aInd = 0;
  if (estado.modo === 'europeias') aEu = 0.5;
  else if (estado.modo === 'indigenas') aInd = 0.8;
  else if (estado.modo === 'comparar') { aEu = 0.36; aInd = 0.74; }
  else if (estado.modo === 'brasil') { aEu = 0.34; aInd = 0.6; }
  if (estado.selecao) { aEu *= 0.42; aInd *= 0.42; }
  var k = 1 - Math.pow(0.004, dt);
  [[linhasEu, aEu], [linhasInd, aInd], [destaqueEu, 0.95], [destaqueInd, 1.0]].forEach(function(par){
    var m = par[0];
    if (!m) return;
    var u = m.material.uniforms;
    u.uOpacity.value = lerp(u.uOpacity.value, par[1], k);
    if (par[1] > 0) m.userData.p = Math.min(1, m.userData.p + dt / (m === linhasEu || m === linhasInd ? 1.8 : 1.1));
    u.uDesenho.value = suave(m.userData.p) * 1.0001 + (m.userData.p >= 1 ? 0.01 : 0);
    u.uLargura.value = m.userData.largura * px;
    u.uFolga.value = (m === linhasEu || m === linhasInd ? 4 : 3) * px;
    m.visible = u.uOpacity.value > 0.004;
  });
}

/* ============================================================
   escolher uma constelação
   ============================================================ */
function selecionar(eu, ind){
  estado.selecao = (eu || ind) ? { eu: eu || null, ind: ind || null } : null;
  if (pronto) {
    destaqueEu = trocarDestaque(destaqueEu, eu ? FIG[eu] : null, COR.euForte);
    destaqueInd = trocarDestaque(destaqueInd, ind ? FIG[ind] : null, COR.indForte);
  }
  rotulos.forEach(function(r){
    var on = !!(estado.selecao && r.cfg.fig && (r.cfg.fig === eu || r.cfg.fig === ind));
    r.el.classList.toggle('ativo', on);
  });
}

/* ============================================================
   o painel da história
   ============================================================ */
var painel = $('historia'), conteudo = $('historiaConteudo');

function paragrafos(lista){ return lista.map(function(t){ return '<p>' + esc(t) + '</p>'; }).join(''); }

function htmlEuropeia(id){
  var f = FIG[id], d = f.dados;
  var olho = (f.tipo === 'ast' ? 'desenho europeu' : 'constelação europeia') + ' · ' + d.origem;
  var sub = esc(d.apelido) + (d.latim ? ' · <span lang="la">' + esc(d.latim) + '</span>' : (d.dentro ? ' · dentro de ' + esc(FIG[d.dentro].nome) : ''));
  return '<p class="olho eu">' + esc(olho) + '</p><h2>' + esc(f.tipo === 'ast' ? d.nome : f.nome) + '</h2><p class="apelido">' + sub + '</p>' +
    '<div class="texto">' + paragrafos(d.texto) + '</div>';
}
function htmlIndigena(id, curto){
  var f = FIG[id], d = f.dados;
  var nomes = d.nativo !== d.nome ? esc(d.nativo) : '';
  if (d.outros) nomes += (nomes ? ' · ' : '') + esc(d.outros);
  var h = '<p class="olho ind">constelação indígena · ' + esc(d.povo) + '</p><h2>' + esc(d.nome) + '</h2>' +
    '<p class="apelido">' + (nomes ? nomes + ' · ' : '') + esc(d.apelido) + '</p><div class="texto">' + paragrafos(d.texto) + '</div>';
  if (d.estacao) {
    h += '<div class="estacao"><p class="olho ind">o que ela anuncia</p><p>' + esc(d.estacao.resumo) + '</p>' +
      (pronto ? '<button class="botao mini ind" data-acao="estacao" data-fig="' + id + '">' + esc(d.estacao.botao) + '</button>' : '') + '</div>';
  }
  if (!curto) h += htmlFontes(d.fontes);
  return h;
}
function htmlFontes(lista){
  return '<details class="fontes"><summary>de onde vêm essas informações</summary><p>Texto baseado em:</p><ul>' +
    lista.map(function(k){ return '<li>' + esc(FONTES_INDIGENAS[k]) + '</li>'; }).join('') + '</ul></details>';
}
function htmlOnde(id){
  var o = ondeEsta(id);
  var h = '<div class="onde" data-onde="' + id + '"><p>' + esc(o.texto) + '</p>';
  if (pronto) {
    if (o.visivel) h += '<button class="botao mini" data-acao="mostrar" data-fig="' + id + '">mostrar no céu</button>';
    else h += '<button class="botao mini" data-acao="quando" data-fig="' + id + '">quando ela aparece?</button>';
  }
  return h + '</div>';
}
/* no "do Brasil": a época dela no céu daqui */
function htmlAno(id){
  if (estado.modo !== 'brasil') return '';
  var cal = garantirCalendario(), info = cal.figs[id];
  if (!info) return '';
  var cid = estado.cidade.nome, frases = [], botao = '';
  if (info.classe === 'nunca') {
    var outra = cidadeQueVe(id);
    frases.push('Daqui de ' + cid + ' ela nunca aparece: fica o ano inteiro abaixo do horizonte.');
    if (outra) {
      frases.push('De ' + outra.nome + ', ela aparece.');
      if (pronto) botao = '<button class="botao mini br" data-acao="melhor" data-fig="' + id + '">ver de ' + esc(outra.nome) + '</button>';
    } else {
      frases.push('Nenhuma cidade do site consegue ver esta.');
    }
  } else {
    if (info.classe === 'sempre') frases.push('Daqui de ' + cid + ' ela nunca se põe: fica no céu a noite toda, o ano inteiro.');
    else if (info.classe === 'parte') frases.push('Daqui de ' + cid + ' só uma parte dela sobe acima do horizonte.');
    if (info.faixa === 'o ano todo') frases.push('Às 21h, ela está no céu o ano todo e fica mais alta em ' + MESES[info.mesMelhor] + '.');
    else if (info.faixa) frases.push('Às 21h, ela aparece ' + info.faixaLonga + ' e fica mais alta em ' + MESES[info.mesMelhor] + '.');
    else frases.push('Às 21h, ela só aparece bem baixinha, perto do horizonte.');
    if (pronto) botao = '<button class="botao mini br" data-acao="melhor" data-fig="' + id + '">ir para a melhor noite</button>';
  }
  return '<div class="ano"><p class="olho br">o ano no céu de ' + esc(cid) + '</p><p>' + esc(frases.join(' ')) + '</p>' + botao + '</div>';
}

function abrirPainel(html, classe){
  conteudo.innerHTML = html;
  conteudo.scrollTop = 0;
  painel.className = 'historia aberto ' + (classe || '');
  painel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('com-painel');
  document.body.classList.toggle('com-painel-largo', classe === 'comparacao');
  fecharLista();
}
function fecharHistoria(){
  if (!painel.classList.contains('aberto')) { if (estado.selecao) selecionar(null, null); return; }
  painel.classList.remove('aberto');
  painel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('com-painel', 'com-painel-largo');
  selecionar(null, null);
}

function abrirEuropeia(id){
  selecionar(FIG[id].tipo === 'ind' ? null : id, null);
  var h = htmlEuropeia(id) + htmlOnde(id) + htmlAno(id);
  var pares = parceirosOrdenados(FIG[id], 'ind');
  if (pares.length) {
    h += '<div class="ponte ind"><p>No céu indígena, estas estrelas também fazem parte ' + listaNomes(pares) + '.</p>' +
      '<button class="botao mini" data-acao="comparar" data-eu="' + id + '" data-ind="' + pares[0] + '">ver a comparação</button></div>';
  } else if (estado.modo === 'comparar') {
    h += '<div class="ponte"><p>Nenhuma das constelações indígenas deste site usa estas estrelas.</p></div>';
  }
  abrirPainel(h, 'eu');
}
function abrirIndigena(id){
  selecionar(null, id);
  var f = FIG[id];
  var pares = parceirosOrdenados(f, 'eu');
  var h = htmlIndigena(id, true) + htmlOnde(id) + htmlAno(id);
  if (pares.length) {
    h += '<div class="ponte eu"><p>No céu europeu, estas estrelas fazem parte ' + listaNomes(pares) + '.</p>' +
      '<button class="botao mini" data-acao="comparar" data-eu="' + pares[0] + '" data-ind="' + id + '">ver a comparação</button></div>';
  }
  h += htmlFontes(f.dados.fontes);
  abrirPainel(h, 'ind');
}
/* "do Escorpião", "da Mosca", "das Plêiades" */
var FEMININO = { Mus: 1, Cas: 1, And: 1, Car: 1, Vel: 1, Pup: 1, ema: 1, anta: 1, queixada: 1, joykexo: 1 };
var PLURAL = { pleiades: 1, hiades: 1, tresMarias: 1 };
function deNome(id){
  var f = FIG[id], nome = f.tipo === 'ast' ? f.dados.nome : f.nome;
  var prep = PLURAL[id] ? 'das' : (FEMININO[id] ? 'da' : 'do');
  return prep + ' <b>' + esc(nome) + '</b>';
}
function listaNomes(ids){
  var nomes = ids.map(deNome);
  if (nomes.length === 1) return nomes[0];
  var ultimo = nomes.pop();
  return nomes.join(', ') + ' e ' + ultimo;
}

/* comparação: europeia de um lado, indígena do outro */
function abrirComparacao(eu, ind){
  if (!ind && eu) ind = parceirosOrdenados(FIG[eu], 'ind')[0];
  if (!eu && ind) eu = parceirosOrdenados(FIG[ind], 'eu')[0];
  if (!eu || !ind) { if (eu) abrirEuropeia(eu); else if (ind) abrirIndigena(ind); return; }
  selecionar(eu, ind);
  var fe = FIG[eu], fi = FIG[ind];
  var comuns = verticesEmComum(fi, fe);
  var famosas = estrelasConhecidas(comuns);
  var n = fi.parceiros[eu] || comuns.length;
  var linha = n === 1 ? '1 estrela em comum' : n + ' estrelas em comum';
  if (fe.tipo === 'eu' && !comuns.length) linha = 'as mesmas estrelas: ' + FIG[fi.dados.principais[0]].dados.nome + ', dentro de ' + fe.nome;
  if (famosas.length) linha += ', entre elas ' + famosas.slice(0, 3).join(', ').replace(/, ([^,]*)$/, ' e $1');

  var abasEu = parceirosOrdenados(fi, 'eu').map(function(e){
    return '<button class="aba eu' + (e === eu ? ' ativa' : '') + '" data-acao="comparar" data-eu="' + e + '" data-ind="' + ind + '">' +
      esc(FIG[e].tipo === 'ast' ? FIG[e].dados.nome : FIG[e].nome) + ' <small>' + fi.parceiros[e] + '</small></button>';
  }).join('');
  var abasInd = parceirosOrdenados(fe, 'ind').map(function(i){
    return '<button class="aba ind' + (i === ind ? ' ativa' : '') + '" data-acao="comparar" data-eu="' + eu + '" data-ind="' + i + '">' +
      esc(FIG[i].nome) + '</button>';
  }).join('');

  var h = '<p class="olho par">as mesmas estrelas, duas histórias</p>' +
    '<p class="comum">' + esc(linha) + '</p>' +
    '<div class="lados">' +
      '<section class="lado eu"><div class="abas">' + abasEu + '</div>' + htmlEuropeia(eu) + '</section>' +
      '<section class="lado ind"><div class="abas">' + abasInd + '</div>' + htmlIndigena(ind, true) + '</section>' +
    '</div>' + htmlOnde(ind) + htmlFontes(fi.dados.fontes);
  abrirPainel(h, 'comparacao');
}

function atualizarOnde(){
  if (!painel.classList.contains('aberto')) return;
  conteudo.querySelectorAll('[data-onde]').forEach(function(el){
    var id = el.getAttribute('data-onde');
    var novo = document.createElement('div');
    novo.innerHTML = htmlOnde(id);
    el.parentNode.replaceChild(novo.firstChild, el);
  });
}

conteudo.addEventListener('click', function(e){
  var b = e.target.closest('[data-acao]');
  if (!b) return;
  var acao = b.getAttribute('data-acao'), id = b.getAttribute('data-fig');
  if (/^(quando|cidade|estacao|estacao-cidade)$/.test(acao)) pararTudo();
  if (acao === 'melhor') {
    irParaMelhorNoite(id);
    if (FIG[id].tipo === 'ind') abrirIndigena(id); else abrirEuropeia(id);
    if (window.innerWidth < 900) fecharHistoriaSoPainel();
    if (ondeEsta(id).visivel) olharParaFigura(id);
    return;
  }
  if (acao === 'mostrar') {
    var s = estado.selecao;
    if (window.innerWidth < 900) fecharHistoriaSoPainel();   // no celular, sai da frente e mostra
    if (s && s.eu && s.ind) olharParaFigura(s.ind, s.eu); else olharParaFigura(id);
  } else if (acao === 'quando') {
    var m = melhorNoite(id);
    if (m.alt < 5) {
      var norte = raDecDe(FIG[id].ancora).dec > 0;
      var outra = cidadePorId(norte ? 'bv' : 'poa');
      b.outerHTML = '<p class="aviso">Daqui de ' + esc(estado.cidade.nome) + ' ela não aparece em nenhuma época do ano.</p>' +
        (outra && outra.id !== estado.cidade.id ? '<button class="botao mini" data-acao="cidade" data-cidade="' + outra.id + '" data-fig="' + id + '">ver de ' + esc(outra.nome) + '</button>' : '');
      return;
    }
    definirInstante(m.ms);
    olharParaFigura(id);
  } else if (acao === 'cidade') {
    definirCidade(cidadePorId(b.getAttribute('data-cidade')));
    var m2 = melhorNoite(id);
    definirInstante(m2.ms);
    olharParaFigura(id);
  } else if (acao === 'estacao') {
    var est = FIG[id].dados.estacao;
    var l = localDe(estado.instante, estado.cidade.fuso);
    var hm = est.hora.split(':').map(Number);
    definirInstante(instanteDe(l.ano, est.mes, est.dia, hm[0], hm[1], estado.cidade.fuso));
    olharParaFigura(id);
    // a Anta do Norte, por exemplo, quase não aparece do sul: oferece ver de mais perto do equador
    var o = ondeEsta(id), caixa = b.parentNode;
    var velho = caixa.querySelector('.aviso-estacao');
    if (velho) velho.parentNode.removeChild(velho);
    if (!o.visivel || o.parte) {
      var norte = raDecDe(FIG[id].ancora).dec > 0;
      var melhor = cidadePorId(norte ? 'bv' : 'poa');
      if (melhor && melhor.id !== estado.cidade.id) {
        var div = document.createElement('div');
        div.className = 'aviso-estacao';
        div.innerHTML = '<p class="aviso">Daqui de ' + esc(estado.cidade.nome) + ' ela fica quase toda abaixo do horizonte.</p>' +
          '<button class="botao mini" data-acao="estacao-cidade" data-cidade="' + melhor.id + '" data-fig="' + id + '">ver de ' + esc(melhor.nome) + '</button>';
        caixa.appendChild(div);
      }
    }
  } else if (acao === 'estacao-cidade') {
    definirCidade(cidadePorId(b.getAttribute('data-cidade')));
    var est2 = FIG[id].dados.estacao, l2 = localDe(estado.instante, estado.cidade.fuso), hm2 = est2.hora.split(':').map(Number);
    definirInstante(instanteDe(l2.ano, est2.mes, est2.dia, hm2[0], hm2[1], estado.cidade.fuso));
    olharParaFigura(id);
    b.parentNode.parentNode.removeChild(b.parentNode);
  } else if (acao === 'comparar') {
    if (estado.modo !== 'comparar') mudarModo('comparar');
    abrirComparacao(b.getAttribute('data-eu'), b.getAttribute('data-ind'));
  }
});
$('historiaFechar').addEventListener('click', fecharHistoria);
// no celular, "mostrar no céu" fecha o painel mas mantém o destaque
function fecharHistoriaSoPainel(){
  painel.classList.remove('aberto');
  painel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('com-painel', 'com-painel-largo');
}

/* ============================================================
   a lista
   ============================================================ */
var lista = $('lista');
/* "do Brasil": a lista é um calendário, começando pelo mês de agora */
function textoResumo(cal){
  var r = cal.resumo, nInd = IDS_IND.length;
  var t = 'De ' + estado.cidade.nome + ', ao longo do ano, dá pra ver ' +
    (r.euVer === IDS_EU.length ? 'as ' + IDS_EU.length + ' constelações europeias' : r.euVer + ' das ' + IDS_EU.length + ' constelações europeias');
  if (r.euParte) t += ' (' + (r.euParte === 1 ? 'uma delas' : r.euParte + ' delas') + ' só em parte)';
  t += ' e ' + (r.indVer === nInd ? 'as ' + nInd + ' indígenas' : r.indVer + ' das ' + nInd + ' indígenas') + '.';
  t += ' Ao lado de cada uma, os meses em que ela aparece às 21h. Toque numa para ir até a melhor noite dela.';
  if (r.brEu === IDS_EU.length) t += ' E do ponto mais ao norte do Brasil (Monte Caburaí, RR) ao mais ao sul (Chuí, RS), dá para ver todas as ' + IDS_EU.length + ', pelo menos em parte.';
  else t += ' No Brasil inteiro, dá para ver ' + r.brEu + ' das ' + IDS_EU.length + '.';
  return t;
}
function itemBrasil(id, info){
  var f = FIG[id], sub;
  if (info.classe === 'nunca') {
    var outra = cidadeQueVe(id);
    sub = outra ? 'de ' + outra.nome + ', sim' : 'de nenhuma cidade do site';
  } else {
    sub = info.faixa === 'o ano todo' ? (info.classe === 'sempre' ? 'nunca se põe' : 'às 21h, o ano todo') : (info.faixa ? 'às 21h: ' + info.faixa : 'só bem baixinha');
    if (info.classe === 'parte') sub += ' · só em parte';
  }
  var visto = vistas.chave === chaveCidade() && vistas.ids[id];
  return '<li><button class="item ' + (f.tipo === 'ind' ? 'ind' : 'eu') + (visto ? ' visto' : '') + '" data-fig="' + id + '">' +
    '<span class="nome">' + esc(f.nome) + '</span><span class="sub">' + esc(sub) + '</span>' +
    '<span class="estado">' + (visto ? 'já apareceu' : '') + '</span></button></li>';
}
function abrirListaBrasil(){
  var cal = garantirCalendario();
  var mesAgora = localDe(instanteDoRelogio(), estado.cidade.fuso).mes - 1;
  var anoTodo = [], nunca = [], porMes = [[], [], [], [], [], [], [], [], [], [], [], []];
  IDS_ANO.forEach(function(id){
    var info = cal.figs[id];
    if (info.classe === 'nunca') nunca.push(id);
    else if (info.faixa === 'o ano todo') anoTodo.push(id);
    else porMes[info.mesMelhor].push(id);
  });
  var h = '';
  function bloco(nome, ids){
    if (!ids.length) return;
    h += '<li class="grupo">' + esc(nome) + '</li>';
    ids.sort(function(a, b){ return nomeDe(a).localeCompare(nomeDe(b), 'pt'); })
      .forEach(function(id){ h += itemBrasil(id, cal.figs[id]); });
  }
  bloco('no céu o ano todo', anoTodo);
  for (var k = 0; k < 12; k++) { var mm = (mesAgora + k) % 12; bloco('mais altas em ' + MESES[mm], porMes[mm]); }
  bloco('nunca aparecem daqui', nunca);
  mostrarLista('o ano no céu de ' + estado.cidade.nome, textoResumo(cal), h);
}
function mostrarLista(titulo, intro, html){
  $('listaTitulo').textContent = titulo;
  $('listaIntro').textContent = intro;
  $('listaItens').innerHTML = html;
  $('listaItens').scrollTop = 0;
  lista.classList.add('aberto');
  lista.setAttribute('aria-hidden', 'false');
  fecharHistoriaSoPainel();
  document.body.classList.add('com-lista');
}

function abrirLista(){
  var m = estado.modo;
  if (!m) return;
  if (m === 'brasil') { abrirListaBrasil(); return; }
  var titulo, intro, itens;
  if (m === 'europeias') {
    titulo = 'as 88 constelações europeias';
    intro = 'As constelações oficiais, com as histórias por trás delas. As que estão no céu agora aparecem primeiro.';
    itens = IDS_EU.slice();
  } else if (m === 'indigenas') {
    titulo = 'constelações indígenas';
    intro = SOBRE_INDIGENAS;
    itens = IDS_IND.slice();
  } else {
    titulo = 'as mesmas estrelas, duas histórias';
    intro = 'Cada constelação indígena e as constelações europeias com que ela divide estrelas.';
    itens = IDS_IND.slice();
  }
  var visivel = {}, situacao = {};
  itens.forEach(function(id){
    var o = ondeEsta(id);
    visivel[id] = o.visivel;
    situacao[id] = !o.visivel ? 'escondida agora' : (o.parte ? 'em parte' : 'no céu agora');
  });
  itens.sort(function(a, b){
    if (visivel[a] !== visivel[b]) return visivel[a] ? -1 : 1;
    return nomeDe(a).localeCompare(nomeDe(b), 'pt');
  });
  var h = '';
  itens.forEach(function(id){
    var f = FIG[id], sub;
    if (m === 'europeias') sub = f.dados.apelido;
    else if (m === 'indigenas') sub = (f.dados.nativo !== f.dados.nome ? f.dados.nativo + ' · ' : '') + f.dados.apelido;
    else sub = parceirosOrdenados(f, 'eu').map(function(e){ return FIG[e].tipo === 'ast' ? FIG[e].dados.nome : FIG[e].nome; }).join(', ');
    h += '<li><button class="item ' + (m === 'europeias' ? 'eu' : m === 'indigenas' ? 'ind' : 'par') + '" data-fig="' + id + '">' +
      '<span class="nome">' + esc(m === 'comparar' ? f.nome + '  ⟷' : f.nome) + '</span><span class="sub">' + esc(sub) + '</span>' +
      '<span class="estado">' + situacao[id] + '</span></button></li>';
  });
  mostrarLista(titulo, intro, h);
}
function fecharLista(){
  lista.classList.remove('aberto');
  lista.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('com-lista');
}
$('listaItens').addEventListener('click', function(e){
  var b = e.target.closest('[data-fig]');
  if (!b) return;
  var id = b.getAttribute('data-fig');
  fecharLista();
  if (estado.modo === 'brasil') {
    var foi = irParaMelhorNoite(id);
    if (FIG[id].tipo === 'ind') abrirIndigena(id); else abrirEuropeia(id);
    if (foi && pronto && ondeEsta(id).visivel) olharParaFigura(id);
    return;
  }
  if (estado.modo === 'comparar') abrirComparacao(null, id);
  else if (estado.modo === 'indigenas') abrirIndigena(id);
  else abrirEuropeia(id);
  if (pronto && ondeEsta(id).visivel) {
    var s = estado.selecao;
    if (s && s.eu && s.ind) olharParaFigura(s.ind, s.eu); else olharParaFigura(id);
  }
});
$('listaFechar').addEventListener('click', fecharLista);
$('verLista').addEventListener('click', function(){ if (lista.classList.contains('aberto')) fecharLista(); else abrirLista(); });

/* ============================================================
   quando e onde (o painel de cima)
   ============================================================ */
var painelTempo = $('tempo');
function atualizarQuando(){
  $('quandoTexto').textContent = textoQuando();
  if (!painelTempo.hidden) sincronizarTempo();
}
function sincronizarTempo(){
  var l = localDe(instanteDoRelogio(), estado.cidade.fuso);
  $('tempoData').value = l.ano + '-' + dois(l.mes) + '-' + dois(l.dia);
  $('tempoHora').value = l.h * 60 + l.m;
  $('tempoHoraTexto').textContent = dois(l.h) + 'h' + dois(l.m);
  var bis = (l.ano % 4 === 0 && l.ano % 100 !== 0) || l.ano % 400 === 0;
  $('tempoDia').max = bis ? 365 : 364;
  $('tempoDia').value = Math.round((Date.UTC(l.ano, l.mes - 1, l.dia) - Date.UTC(l.ano, 0, 1)) / 86400000);
  $('tempoDiaTexto').textContent = l.dia + ' de ' + MESES[l.mes - 1];
  $('tempoLugar').value = estado.cidade.id;
  atualizarBotoesTempo();
}
function atualizarBotoesTempo(){
  var ano = estado.tocandoDias ? 'parar' : 'passar o ano';
  $('tempoPassar').textContent = estado.tocando ? 'parar' : 'passar a noite';
  $('tempoPassarAno').textContent = ano;
  $('passarDias').textContent = ano;
  if (pronto) medirObstaculos();
}
function definirInstante(ms){
  estado.instante = ms;
  aplicarTempo();
}
function definirCidade(c){
  if (!c) return;
  // mantém o mesmo dia e a mesma hora do relógio, no fuso da nova cidade
  var l = localDe(estado.instante, estado.cidade.fuso);
  estado.cidade = c;
  estado.instante = instanteDe(l.ano, l.mes, l.dia, l.h, l.m, c.fuso);
  aplicarTempo();
}
function abrirTempo(){ painelTempo.hidden = false; sincronizarTempo(); $('quando').setAttribute('aria-expanded', 'true'); }
function fecharTempo(){ painelTempo.hidden = true; $('quando').setAttribute('aria-expanded', 'false'); }
function prepararTempo(){
  var sel = $('tempoLugar');
  sel.innerHTML = CIDADES.map(function(c){ return '<option value="' + c.id + '">' + esc(c.nome + ' (' + c.uf + ')') + '</option>'; }).join('') +
    '<option value="aqui">onde eu estou agora</option>';
  if (estado.cidade.id === 'url') sel.insertAdjacentHTML('afterbegin', '<option value="url">' + esc(estado.cidade.nome) + '</option>');
  var cidadeUrl = estado.cidade.id === 'url' ? estado.cidade : null;
  $('quando').addEventListener('click', function(){ if (painelTempo.hidden) abrirTempo(); else fecharTempo(); });
  $('tempoFechar').addEventListener('click', fecharTempo);
  $('tempoData').addEventListener('change', function(){
    var v = this.value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return;
    pararTudo();
    var p = v.split('-').map(Number), l = localDe(estado.instante, estado.cidade.fuso);
    definirInstante(instanteDe(p[0], p[1], p[2], l.h, l.m, estado.cidade.fuso));
  });
  // passar os dias: a mesma hora, outro dia do ano
  $('tempoDia').addEventListener('input', function(){
    pararTudo();
    var d = parseInt(this.value, 10), l = localDe(estado.instante, estado.cidade.fuso);
    definirInstante(instanteDe(l.ano, 1, 1 + d, l.h, l.m, estado.cidade.fuso));
  });
  function pularDias(k){
    pararTudo();
    var l = localDe(estado.instante, estado.cidade.fuso);
    definirInstante(instanteDe(l.ano, l.mes, l.dia + k, l.h, l.m, estado.cidade.fuso));
  }
  $('tempoDiaMenos').addEventListener('click', function(){ pularDias(-1); });
  $('tempoDiaMais').addEventListener('click', function(){ pularDias(1); });
  $('tempoPassarAno').addEventListener('click', alternarDias);
  $('passarDias').addEventListener('click', alternarDias);
  $('tempoHora').addEventListener('input', function(){
    var min = parseInt(this.value, 10);
    pararTudo();
    var l = localDe(estado.instante, estado.cidade.fuso);
    definirInstante(instanteDe(l.ano, l.mes, l.dia, Math.floor(min / 60), min % 60, estado.cidade.fuso));
  });
  sel.addEventListener('change', function(){
    var v = this.value;
    pararTudo();
    if (v === 'url' && cidadeUrl) { definirCidade(cidadeUrl); return; }
    if (v !== 'aqui') { definirCidade(cidadePorId(v)); return; }
    var antes = estado.cidade.id;
    if (!navigator.geolocation) { this.value = antes; return; }
    $('tempoAviso').textContent = 'procurando onde você está…';
    navigator.geolocation.getCurrentPosition(function(p){
      $('tempoAviso').textContent = '';
      var c = { id: 'aqui', nome: 'aqui', uf: '', lat: p.coords.latitude, lon: p.coords.longitude, fuso: -new Date().getTimezoneOffset() / 60 };
      definirCidade(c);
    }, function(){
      $('tempoAviso').textContent = 'não deu para saber onde você está';
      sel.value = antes;
    }, { timeout: 10000, maximumAge: 600000 });
  });
  $('tempoAgora').addEventListener('click', function(){ pararTudo(); definirInstante(Math.floor(Date.now() / 60000) * 60000); });
  $('tempoPassar').addEventListener('click', function(){ var ia = !estado.tocando; pararDias(); estado.tocando = ia; sincronizarTempo(); });
}

/* ============================================================
   tamanho da tela
   ============================================================ */
function medirBarra(){
  var b = $('barra');
  document.documentElement.style.setProperty('--altura-barra', (b ? b.offsetHeight : 90) + 'px');
}
function aoRedimensionar(){
  var c = $('cena');
  var w = c.clientWidth || window.innerWidth, h = c.clientHeight || window.innerHeight;
  larguraTela = w; alturaTela = h;
  if (renderer) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.getDrawingBufferSize(tamBuffer);
    materiaisTela.forEach(function(m){ m.uniforms.uTela.value.copy(tamBuffer); });
  }
  medirRotulos();
  medirBarra();
  atualizarDica();
  medirObstaculos();
}
var ultimoTamanho = '';
function conferirTamanho(){
  var c = $('cena');
  var t = c.clientWidth + 'x' + c.clientHeight;
  if (t !== ultimoTamanho) { ultimoTamanho = t; aoRedimensionar(); }
}

/* ============================================================
   laço de animação
   ============================================================ */
var amostra = { t: 0, n: 0, ultima: 0 };
function vigiarDesempenho(dt, tempo){
  if (MODO_TESTE) return;
  amostra.t += dt; amostra.n++;
  if (amostra.t > 2.5) {
    var fps = amostra.n / amostra.t;
    // abaixo de ~38 quadros por segundo, desenha com menos pixels
    if (fps < 38 && renderer.getPixelRatio() > 1 && tempo - amostra.ultima > 5) {
      renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.5));
      aoRedimensionar();
      amostra.ultima = tempo;
    }
    amostra.t = 0; amostra.n = 0;
  }
}

var tempoTotal = 0, ultimoMinuto = -1, relogioObstaculos = 0;
function quadro(dt, tempo){
  if (!pronto) return;
  conferirTamanho();
  if (estado.tocandoDias) {
    passarDias(dt);
  } else if (estado.tocando) {
    estado.instante += dt * CEU_POR_SEGUNDO * 1000;
    girarCeu();
    var min = Math.floor(estado.instante / 60000);
    if (min !== ultimoMinuto) { ultimoMinuto = min; atualizarQuando(); }
    marcarVistas();
  }
  if (!estado.entrou && !movimentoReduzido) olhar.alvoYaw += dt * 1.1;   // na capa, o céu passa devagar
  atualizarCamera(dt);
  grupoCeu.position.copy(camera.position);
  grupoCeu.updateMatrixWorld(true);

  var px = renderer.getPixelRatio();
  var zoom = clamp(Math.sqrt(60 / camera.fov), 0.85, 1.7);
  [estrelasMalha, poeiraVL, planetasMalha].forEach(function(m){
    var u = m.material.uniforms;
    u.uPx.value = px;
    u.uZoom.value = zoom;
    u.uTime.value = tempo;
    u.uCintila.value = movimentoReduzido ? 0 : 0.24;
  });
  poeiraVL.material.uniforms.uOpacity.value = 0.85;

  atualizarLinhas(dt);
  relogioObstaculos -= dt;
  if (relogioObstaculos <= 0) { medirObstaculos(); relogioObstaculos = 0.5; }   // a barra anda quando o painel abre
  atualizarRotulos();
  renderer.render(scene, camera);
  vigiarDesempenho(dt, tempo);
}
function animar(){
  requestAnimationFrame(animar);
  if (!pronto) return;
  var dt = Math.min(relogio.getDelta(), 0.1);
  tempoTotal += dt;
  quadro(dt, tempoTotal);
}

/* ============================================================
   sem 3d: as histórias continuam todas aqui
   ============================================================ */
function semTresD(){
  pronto = false;
  document.body.classList.add('sem-3d');
  $('capaSub').textContent = 'Este aparelho não conseguiu abrir o céu em 3D, mas as histórias estão todas aqui: escolha um céu aqui embaixo.';
}

/* ============================================================
   partida
   ============================================================ */
function carregarFontes(){
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  var p = Promise.all([
    document.fonts.load('italic 500 20px "Cormorant Garamond"'),
    document.fonts.load('400 20px "Cormorant Garamond"'),
    document.fonts.load('300 16px "Jost"'),
    document.fonts.load('400 11px "Jost"')
  ]).catch(function(){});
  return Promise.race([p, new Promise(function(r){ setTimeout(r, 3000); })]);
}

function entrar(){
  if (estado.entrou) return;
  estado.entrou = true;
  document.body.classList.add('entrou');
  $('capa').classList.remove('vis');
  olhar.alvoYaw = olhar.yaw;
  medirBarra();
}

document.querySelectorAll('.modo').forEach(function(b){
  b.addEventListener('click', function(){ if (!estado.entrou) entrar(); mudarModo(b.getAttribute('data-modo')); });
});
$('olhar').addEventListener('click', entrar);

var dadosOk = typeof ASTRO !== 'undefined' && typeof ESTRELAS !== 'undefined' && typeof ESTRELAS_HIP !== 'undefined' && typeof HISTORIAS !== 'undefined';

function comecar(){
  if (!dadosOk) { $('capaSub').textContent = 'Não foi possível carregar os arquivos do céu. Confira se astro.js, estrelas.js, estrelas-hip.js e constelacoes.js estão na mesma pasta.'; $('carregando').classList.remove('vis'); $('capa').classList.add('vis'); return; }
  lerParametrosDeTempo();
  montarFiguras();
  calcularCeu();
  prepararTempo();
  var ok = false;
  if (temWebGL && parametro('simples') !== '1') {
    try { iniciar3D(); ok = true; } catch (err) { console.error(err); }
  }
  if (ok) {
    criarRotulos();
    aplicarTempo();
    escolherPrimeiraVista();
    prepararInteracao();
    camera.fov = olhar.fov; camera.updateProjectionMatrix();
    setTimeout(function(){ try { sessionStorage.removeItem('ceu-recarregou'); } catch (e){} }, 15000);
  } else {
    semTresD();
    atualizarQuando();
  }
  aoRedimensionar();
  atualizarDica();
  $('carregando').classList.remove('vis');
  document.body.classList.add('pronto-ui');
  var pularCapa = parametro('capa') === '0';
  if (pularCapa) entrar(); else $('capa').classList.add('vis');
  var m = parametro('modo');
  if (m && /^(europeias|indigenas|comparar|brasil)$/.test(m)) { if (!estado.entrou) entrar(); mudarModo(m); }
  var sel = parametro('sel');
  if (sel) {
    var p = sel.split(',');
    if (estado.modo === 'comparar') abrirComparacao(FIG[p[0]] ? p[0] : null, FIG[p[1]] ? p[1] : null);
    else if (FIG[p[0]] && FIG[p[0]].tipo === 'ind') abrirIndigena(p[0]);
    else if (FIG[p[0]]) abrirEuropeia(p[0]);
  }
  if (ok) {
    if (MODO_TESTE) {
      window.__ceu = {
        quadro: function(dt){ var d = dt || 1 / 60; tempoTotal += d; quadro(d, tempoTotal); },
        estado: estado, olhar: olhar, FIG: FIG, mudarModo: mudarModo, abrirComparacao: abrirComparacao,
        abrirEuropeia: abrirEuropeia, abrirIndigena: abrirIndigena, definirInstante: definirInstante,
        olharParaFigura: olharParaFigura, ondeEsta: ondeEsta, tocar: tocar, rotulosVisiveis: function(){ return rotulosVisiveis.map(function(r){ return r.el.textContent; }); },
        ceu: function(){ return ceu; },
        calendario: garantirCalendario, vistas: function(){ return vistas; }, alternarDias: alternarDias, abrirLista: abrirLista,
        instanteDoRelogio: instanteDoRelogio
      };
    } else {
      animar();
    }
  }
}

carregarFontes().then(comecar);

})();
