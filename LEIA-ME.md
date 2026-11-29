# Um céu, duas histórias

O céu de verdade, visto do chão, com as constelações europeias e as indígenas desenhadas
nas mesmas estrelas. O céu é o mesmo do "o céu daquela noite": as 5 mil estrelas do
catálogo Hipparcos, a Via Láctea, as Nuvens de Magalhães, a Lua na fase certa e os planetas,
tudo na posição exata do dia, da hora e do lugar escolhidos.

Abre com o céu de hoje às 21h em Porto Alegre (se já for noite, o céu de agora). Lá embaixo:

- **europeias**: as 88 constelações oficiais. Tocando numa, aparece a história dela.
- **indígenas**: 7 constelações tupi-guarani (Ema, Homem Velho, Anta do Norte, Veado, Joykexo,
  Eixu e Queixada da Anta), com o nome indígena e a história.
- **comparar**: as duas juntas. Onde uma figura indígena divide estrelas com uma europeia, os
  dois nomes ficam lado a lado (o europeu à esquerda, o indígena à direita). Tocando, as duas
  histórias aparecem uma ao lado da outra.
- **do Brasil**: as constelações que dá para ver da cidade escolhida. Embaixo de cada nome
  aparecem os meses em que ela está no céu às 21h, e no horizonte do norte (ou do sul, para quem
  está no hemisfério norte) ficam escritas as que nunca sobem ali (de Porto Alegre: Cassiopeia,
  Cefeu e Ursa Menor). A dica de baixo conta quantas já apareceram no céu escuro. "Ver a lista"
  vira um calendário: as que estão no céu o ano todo, depois mês a mês a partir do mês de agora,
  e por último as que nunca aparecem dali, com a cidade de onde dá para ver. Tocando numa, o site
  vai para a noite do ano em que ela fica mais alta às 21h.

**Passar os dias**: no botão de cima (data · hora · lugar) tem a barra "passe os dias", os botões
"− 1 dia" e "+ 1 dia" e o "passar o ano" (que também aparece na dica, lá embaixo). O "passar o
ano" avança um ano inteiro em meio minuto, sempre na mesma hora do relógio, e as estrelas andam
sem pular. Em Porto Alegre às 21h, um ano mostra todas as 92 constelações que aparecem dali.

No mesmo botão de cima dá para trocar o dia, a hora e a cidade, ou "passar a noite" e ver o céu
girar. As constelações indígenas marcam as estações; o botão de cada uma mostra o céu da época em
que ela aparece (a Ema no fim de junho, o Homem Velho no fim de dezembro).

Como o "do Brasil" decide as coisas (em `ceu.js`, na parte "o ano inteiro"):
- uma estrela "aparece" de uma cidade se, no ponto mais alto, ela passa de 5 graus acima do
  horizonte (`ALT_SOBE`); a constelação aparece "inteira" se 90% das estrelas dos traços aparecem,
  "só em parte" se algumas aparecem, e "nunca se põe" se ela fica acima do horizonte o tempo todo;
- os meses são aqueles em que, às 21h, a maior parte das estrelas dela fica acima de 10 graus;
- "do Brasil inteiro" usa os dois extremos do país: o Monte Caburaí (RR) e o Chuí (RS).

## Como abrir

Abra o `index.html` no navegador (precisa de internet para o three.js e as fontes). Eu testei
por um servidor local (`python -m http.server` na pasta, e abrir http://localhost:8000); abrir
direto do arquivo deve funcionar, porque a página não carrega nada por fetch, mas não testei.
No iPhone, só publicando (GitHub Pages) e abrindo o link.

## Trocar coisas

- **As histórias**: no `constelacoes.js`. Cada item de `texto` é um parágrafo.
  - `HISTORIAS`: as europeias, pela sigla oficial (Ori = Órion, Sco = Escorpião...).
  - `INDIGENAS`: as indígenas. `linhas` são as estrelas ligadas (números HIP do catálogo Hipparcos).
  - `ASTERISMOS`: Plêiades, Híades e Três Marias, que entram na comparação.
- **Cidades, cidade inicial e hora inicial**: no começo do `ceu.js` (`CIDADES`, `CIDADE_PADRAO`, `HORA_PADRAO`).
- **Cores**: `COR` no começo do `ceu.js` (linhas) e as variáveis `--eu`, `--ind` e `--br` (o verde
  do "do Brasil") no `index.html`.
- **Velocidade do "passar o ano"**: `DIAS_POR_SEGUNDO` no `ceu.js` (hoje são 12).

## De onde vêm as informações indígenas

- Coleção Culturas Estelares, do Museu da Vida (Fiocruz). Li as partes sobre as constelações
  indígenas de quatro volumes (os PDFs estão na pasta `fontes/`):
  - vol. 2 (2021): o Homem Velho, com o mito, as estrelas de cada parte do corpo e a bengala;
  - vol. 3 (2021): a Ema, com as estrelas de cada parte do corpo e o mito do Cruzeiro do Sul
    segurando a cabeça dela;
  - vol. 4 (2021): a Anta do Norte, com um trecho longo do Germano Afonso ("As constelações
    indígenas brasileiras", 2005);
  - vol. 10 (2026): o Guaxu (Veado), mais uma lista com Tuya'i, Eixu, Tapi'i Rainhyka, Joykexo,
    Tapi'i e Guyra Nhandu e um calendário do céu mês a mês.
- Claude d'Abbeville, "Histoire de la mission des pères capucins en l'isle de Maragnan" (1614),
  citado no vol. 3: o nome Iandutim.
- Os traços das figuras: cultura "Tupi" do Stellarium, de Paulo Marcelo Pontes (licença GPL v2,
  github.com/Stellarium/stellarium-skycultures). O crédito aparece no próprio site.
- NASA APOD de 12/01/2021 (o Homem Velho, foto de Rodrigo Guerra).

Os textos do site são meus, escritos a partir dessas fontes. Não copiei trechos dos livros.
Os PDFs da Fiocruz têm licença Creative Commons BY-NC-SA 4.0: dá para deixar no repositório,
desde que com o crédito e sem uso comercial.

**O que ainda vale conferir** (em 28/11/2026 li os PDFs dos volumes 2, 3, 4 e 10; não li nenhum
texto do Germano Afonso além do trecho citado no vol. 4):

- **Tuivaé**: é o nome que o Stellarium usa. Escrevi "em tupi", mas não conferi num dicionário;
  os livros da Fiocruz usam Tuya'i.
- **Datas dos botões**: a da Anta (fim de setembro) e a do Homem Velho (fim de dezembro) são as
  do Germano Afonso ("segunda quinzena"). A da Ema (fim de junho) cai no mês que os livros citam.
  A do Veado (fim de março) é o começo do outono, a estação que o vol. 10 liga a ele; o livro não
  dá um dia.

O que mudou depois da leitura:

- **Ema**: entrou o mito do Cruzeiro do Sul (que é a cauda do Veado) segurando a cabeça da Ema, e
  os dois ovos que ela já engoliu (Alfa e Beta do Centauro). Os ovos perto do bico são Gama e
  Delta da Mosca. Troquei "segunda metade de junho" por "junho", porque os livros falam do começo
  de junho.
- **Homem Velho**: o nome principal agora é Tuya'i, em guarani. O vol. 2 confirmou o mito (a
  esposa jovem, o cunhado, a perna cortada, os deuses comovidos), mas não diz que o corte foi no
  joelho: o joelho da perna boa é que fica nas Três Marias, e o corte é em Betelgeuse. Entrou a
  bengala, que vai até Rigel, e a data voltou a ser a segunda metade de dezembro.
- **Anta do Norte**: tirei "os pajés contam que a Via Láctea é a morada dos deuses", que vem de
  um poema citado no livro, não de um relato guarani. Entraram o focinho em Deneb, o Caminho da
  Anta (Tapi'i rapé) e o Tape Porã.
- **Veado**: as partes do corpo (a cauda no Cruzeiro do Sul, o pescoço no Falso Cruzeiro, o
  coração na Nebulosa de Carina) e o que o outono pede para os Mbyá.
- **Joykexo**: é uma mulher, "a linda mulher", ligada à fertilidade. Saiu o "caminho das almas",
  que eu não achei nos livros.
- **Eixu**: quer dizer vespeiro.
- **Queixada da Anta**: marca o começo das chuvas e do plantio do milho.

Continuam de fora, porque não achei nos livros: que os ovos da Ema se chamam Guyra Rupi'a e que
os Tupinambá chamavam as Plêiades de Seichu.

As 88 histórias europeias eu escrevi a partir do que é conhecido sobre cada constelação
(mitologia grega e quem criou as mais novas). Estão como rascunho, para você revisar.

## Arquivos

- `index.html`: a página e o visual
- `ceu.js`: o céu 3D, os botões, os painéis
- `fontes/`: os PDFs dos quatro livros da coleção Culturas Estelares (Fiocruz) que eu li
- `constelacoes.js`: as histórias e os desenhos indígenas
- `astro.js`: as contas do céu (do "o céu daquela noite")
- `estrelas.js`: o catálogo de estrelas e as linhas europeias (do "o céu daquela noite")
- `estrelas-hip.js`: as estrelas dos desenhos indígenas (gerado por `ferramentas/preparar-estrelas-hip.js`)

## Para testar

- `?simples=1`: a versão sem 3D (aparece sozinha em aparelho sem WebGL): só as listas e as histórias.
- `?data=2026-05-20&hora=21:00&lat=-29.8276&lon=-51.145&fuso=-3&lugar=Sapucaia do Sul`: o céu de outro dia e lugar.
- `?modo=comparar&capa=0`: já abre na comparação, sem a capa (vale também `modo=brasil`).
- `?teste=1`: não anima sozinho (para prints); os quadros andam com `window.__ceu.quadro(dt)`.

Não foi testado num iPhone de verdade.
