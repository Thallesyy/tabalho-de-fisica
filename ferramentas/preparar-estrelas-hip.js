/*
  Gera o estrelas-hip.js: as coordenadas das estrelas usadas nos desenhos indígenas.

    node ferramentas/preparar-estrelas-hip.js

  A tabela ferramentas/estrelas-hip.txt veio do catálogo Hipparcos (VizieR, I/239/hip_main):
  número HIP, ascensão reta e declinação (ICRS, em graus) e magnitude V.
  Os desenhos (quais estrelas ligam com quais) estão no constelacoes.js, em INDIGENAS.
*/
var fs = require('fs');
var path = require('path');

var aqui = __dirname;
var linhas = fs.readFileSync(path.join(aqui, 'estrelas-hip.txt'), 'utf8').trim().split(/\r?\n/);
var tabela = {};
linhas.forEach(function(l){
  var p = l.trim().split(/\s+/);
  tabela[p[0]] = [Math.round(parseFloat(p[1]) * 1e4) / 1e4, Math.round(parseFloat(p[2]) * 1e4) / 1e4, parseFloat(p[3])];
});

var saida = '/* gerado por ferramentas/preparar-estrelas-hip.js , catálogo Hipparcos (VizieR I/239) */\n' +
  '/* ESTRELAS_HIP[número HIP] = [ascensão reta, declinação, magnitude], em graus (ICRS) */\n' +
  'var ESTRELAS_HIP = ' + JSON.stringify(tabela) + ';\n';
fs.writeFileSync(path.join(aqui, '..', 'estrelas-hip.js'), saida, 'utf8');
console.log('ok: ' + Object.keys(tabela).length + ' estrelas');
