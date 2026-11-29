/* ============================================================
   constelacoes.js , as histórias
   - HISTORIAS: as 88 constelações europeias (as oficiais da IAU),
     com a mesma sigla do estrelas.js (CONSTELACOES_LINHAS)
   - ASTERISMOS: desenhos europeus menores que aparecem na comparação
   - INDIGENAS: as constelações tupi-guarani. As linhas ligam estrelas
     pelo número HIP (catálogo Hipparcos), as coordenadas estão no
     estrelas-hip.js. O desenho segue a cultura "Tupi" do Stellarium
     (Paulo Marcelo Pontes, licença GPL v2).
   Pode editar os textos à vontade: cada item de "texto" é um parágrafo.
   ============================================================ */

var HISTORIAS = {
  And: { latim: 'Andromeda', apelido: 'a princesa acorrentada', origem: 'mitologia grega', texto: [
    'Andrômeda era filha de Cefeu e Cassiopeia, os reis da Etiópia. A rainha vivia dizendo que era mais bonita que as nereidas, as ninfas do mar, e Poseidon, ofendido, mandou um monstro marinho (a Baleia) arrasar o litoral do reino. Para acalmar o deus, Andrômeda foi acorrentada a uma rocha como sacrifício.',
    'Perseu, que voltava de matar a Medusa, viu a princesa, enfrentou o monstro e a salvou. Os dois se casaram, e a família inteira foi parar no céu, uma constelação ao lado da outra.',
    'Ali dentro fica a Galáxia de Andrômeda, a coisa mais distante que dá para ver a olho nu: a luz dela viajou uns 2,5 milhões de anos até chegar aqui.'
  ]},
  Ant: { latim: 'Antlia', apelido: 'a bomba de ar', origem: 'criada por Lacaille (1756)', texto: [
    'Uma das 14 constelações inventadas pelo francês Nicolas-Louis de Lacaille, que passou 1751 e 1752 no Cabo da Boa Esperança, na África do Sul, mapeando o céu do sul. Ele preencheu os espaços vazios com instrumentos da ciência do seu tempo, e este é a bomba de vácuo, o aparelho que tira o ar de dentro de um recipiente.',
    'Não há mito: as estrelas são fracas e a homenagem é à ciência.'
  ]},
  Aps: { latim: 'Apus', apelido: 'a ave sem pés', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Criada a partir das observações dos navegadores holandeses Pieter Keyser e Frederick de Houtman, na primeira viagem holandesa às Índias Orientais (1595–1597). Representa a ave-do-paraíso da Nova Guiné.',
    'O nome em latim, Apus, quer dizer "sem pés": as peles que chegavam à Europa vinham sem as patas, e por muito tempo se achou que essas aves passavam a vida voando, sem nunca pousar.'
  ]},
  Aqr: { latim: 'Aquarius', apelido: 'o carregador de água', origem: 'mitologia grega e babilônica', texto: [
    'Uma das constelações mais antigas: os babilônios já viam aqui um deus derramando água de um jarro, numa região do céu cheia de figuras ligadas à água, como o Peixe Austral, a Baleia, os Peixes e o Capricórnio.',
    'Para os gregos, é Ganimedes, um jovem troiano tão bonito que Zeus, disfarçado de águia, o levou para o Olimpo para servir de copeiro dos deuses. A água que ele derrama cai na boca do Peixe Austral.'
  ]},
  Aql: { latim: 'Aquila', apelido: 'a ave de Zeus', origem: 'mitologia grega', texto: [
    'A águia de Zeus, que carregava os raios do rei dos deuses e que, segundo o mito, raptou o jovem Ganimedes (o Aquário).',
    'A estrela mais brilhante, Altair, é uma das estrelas mais próximas que se vê a olho nu, a 17 anos-luz, e gira tão rápido que é achatada. Na China e no Japão, Altair é um pastor que só pode encontrar sua amada, a tecelã Vega, uma vez por ano, atravessando a Via Láctea.'
  ]},
  Ara: { latim: 'Ara', apelido: 'o altar dos deuses', origem: 'mitologia grega', texto: [
    'O altar onde os deuses do Olimpo juraram lealdade uns aos outros antes da grande guerra contra os Titãs. Depois da vitória, Zeus pôs o altar no céu.',
    'A Via Láctea, que passa bem ali, seria a fumaça subindo do fogo do altar. No céu dos Guarani, estas estrelas fazem parte do corpo da Ema.'
  ]},
  Ari: { latim: 'Aries', apelido: 'o carneiro de ouro', origem: 'mitologia grega', texto: [
    'O carneiro de lã de ouro que salvou os irmãos Frixo e Hele, que iam ser sacrificados. Os dois fugiram voando nas costas dele; Hele caiu no mar no caminho (o estreito ganhou o nome de Helesponto), e Frixo chegou à Cólquida, onde ofereceu o carneiro a Zeus. O velocino de ouro, mais tarde, foi buscado por Jasão e os Argonautas.',
    'Há uns 2 mil anos, o Sol estava em Áries no equinócio de março, o começo do outono aqui no Brasil, e por isso esse ponto do céu ainda se chama "ponto de Áries". Com o lento bamboleio do eixo da Terra, hoje esse ponto fica em Peixes.'
  ]},
  Aur: { latim: 'Auriga', apelido: 'o condutor da carruagem', origem: 'mitologia grega', texto: [
    'Um homem conduzindo uma carruagem, quase sempre identificado com Erictônio, rei lendário de Atenas que teria inventado a carruagem de quatro cavalos.',
    'Ele carrega uma cabra no ombro: é Capela, a sexta estrela mais brilhante do céu, cujo nome quer dizer "cabrita". Seria Amalteia, a cabra que amamentou Zeus quando bebê. Daqui do Brasil, o Cocheiro aparece baixo no céu do norte nas noites de verão.'
  ]},
  Boo: { latim: 'Boötes', apelido: 'o pastor de ursas', origem: 'mitologia grega', texto: [
    'Um pastor que vive tocando as Ursas em volta do polo norte do céu. Uma versão diz que é Arcas, filho de Zeus e da ninfa Calisto, a Ursa Maior.',
    'A estrela principal, Arcturo, quer dizer "guardião da ursa". Alaranjada, é a estrela mais brilhante da metade norte do céu e a quarta mais brilhante de todas.'
  ]},
  Cae: { latim: 'Caelum', apelido: 'a ferramenta do gravador', origem: 'criada por Lacaille (1756)', texto: [
    'Mais uma das constelações de Lacaille: o buril, ferramenta de ponta usada para gravar desenhos em metal, como nas chapas que imprimiam os mapas do céu.',
    'São só algumas estrelas fracas perto do rio Erídano.'
  ]},
  Cam: { latim: 'Camelopardalis', apelido: 'o bicho de pescoço comprido', origem: 'criada por Plancius (1613)', texto: [
    'Criada pelo holandês Petrus Plancius em 1613 para ocupar um pedaço vazio e escuro do céu do norte. O nome latino, Camelopardalis, vem do grego "camelo-leopardo", como os antigos chamavam a girafa: um bicho alto como um camelo e com manchas de leopardo.',
    'Do Brasil, quase nunca aparece, porque fica muito ao norte.'
  ]},
  Cnc: { latim: 'Cancer', apelido: 'o caranguejo', origem: 'mitologia grega', texto: [
    'Quando Hércules lutava contra a Hidra de Lerna, a deusa Hera, que o odiava, mandou um caranguejo beliscar o pé dele. Hércules esmagou o bicho, e Hera, em agradecimento, o colocou no céu.',
    'É uma constelação apagada, mas no meio dela fica o Presépio, um aglomerado de centenas de estrelas que parece uma nuvenzinha a olho nu. O Trópico de Câncer tem esse nome porque, há uns 2 mil anos, o Sol estava nesta constelação no solstício de junho.'
  ]},
  CVn: { latim: 'Canes Venatici', apelido: 'os cachorros do Boieiro', origem: 'criada por Hevelius (1687)', texto: [
    'O astrônomo Johannes Hevelius, de Gdansk (hoje na Polônia), criou esta constelação em 1687: os dois cães de caça que o Boieiro leva na coleira, correndo atrás da Ursa Maior.',
    'A estrela principal se chama Cor Caroli, "coração de Carlos", em homenagem ao rei Carlos I da Inglaterra. Ali perto fica a Galáxia do Rodamoinho, uma das galáxias espirais mais bonitas.'
  ]},
  CMa: { latim: 'Canis Major', apelido: 'o cão de Órion', origem: 'mitologia grega', texto: [
    'O cachorro grande que acompanha o caçador Órion. Outra história diz que é Lélaps, um cão que sempre pegava sua presa e foi mandado atrás de uma raposa que nunca podia ser pega. Para acabar com o impasse, Zeus transformou os dois em pedra e pôs o cão no céu.',
    'Aqui fica Sírius, a estrela mais brilhante do céu noturno, a só 8,6 anos-luz. No Egito antigo, quando Sírius voltava a aparecer no horizonte antes do amanhecer, era sinal de que o rio Nilo ia encher.'
  ]},
  CMi: { latim: 'Canis Minor', apelido: 'o cachorro pequeno', origem: 'mitologia grega', texto: [
    'O segundo cachorro de Órion, menor, que corre ao lado do Cão Maior. Tem praticamente só duas estrelas visíveis.',
    'A principal é Prócion, que quer dizer "antes do cão": na Grécia, ela nasce um pouco antes de Sírius, o "cão" do Cão Maior. Prócion, Sírius e Betelgeuse formam um grande triângulo, que daqui do Brasil aparece nas noites de verão.'
  ]},
  Cap: { latim: 'Capricornus', apelido: 'a cabra-peixe', origem: 'mitologia grega e babilônica', texto: [
    'Metade cabra, metade peixe. Os babilônios já desenhavam aqui uma cabra-peixe ligada a Ea, deus das águas. Para os gregos, era o deus Pã: fugindo do monstro Tifão, ele pulou num rio e tentou virar peixe, mas, na pressa, só a metade de baixo virou.',
    'O Trópico de Capricórnio, que corta o estado de São Paulo, tem esse nome porque, há uns 2 mil anos, o Sol estava nesta constelação no solstício de dezembro, o começo do verão no Brasil.'
  ]},
  Car: { latim: 'Carina', apelido: 'o casco do navio Argo', origem: 'mitologia grega (o navio Argo)', texto: [
    'Na Grécia antiga, esta parte do céu era um navio inteiro: o Argo, em que Jasão e os Argonautas foram buscar o velocino de ouro. O navio era tão grande que, em 1756, Lacaille o dividiu em três: Quilha (o casco), Popa e Vela.',
    'Aqui brilha Canopus, a segunda estrela mais brilhante do céu, com o nome do piloto do navio do rei Menelau. Ela foi muito usada por navegadores e até hoje ajuda sondas espaciais a se orientarem. Na mesma constelação fica a Nebulosa de Carina, uma das maiores do céu.',
    'Para os Guarani, várias estrelas da Quilha fazem parte do Veado, o Guaxu.'
  ]},
  Cas: { latim: 'Cassiopeia', apelido: 'a rainha vaidosa', origem: 'mitologia grega', texto: [
    'A rainha da Etiópia, mãe de Andrômeda, que dizia ser mais bonita que as ninfas do mar e acabou causando a desgraça da filha. Como castigo, foi posta no céu sentada no trono, girando em volta do polo norte, de cabeça para baixo metade do tempo.',
    'Suas cinco estrelas formam um "W" fácil de achar no hemisfério norte. Do sul do Brasil ela quase não aparece; do norte do país, dá para ver. Para os Tupi-Guarani, ela é parte da Anta do Norte.'
  ]},
  Cen: { latim: 'Centaurus', apelido: 'o centauro sábio', origem: 'mitologia grega', texto: [
    'Quíron, o mais sábio dos centauros, professor de heróis como Aquiles, Jasão e Asclépio. Ferido sem querer por uma flecha envenenada de Hércules, sofria muito, mas era imortal e não podia morrer. Ele abriu mão da imortalidade, e Zeus o colocou entre as estrelas.',
    'Aqui fica Alfa do Centauro, o sistema de estrelas mais próximo do Sol, a 4,4 anos-luz (junto dele está a estrelinha Próxima Centauri, que só aparece no telescópio). Alfa e Beta do Centauro são as "guardas" que apontam para o Cruzeiro do Sul. E há Ômega Centauri, o maior aglomerado de estrelas da nossa galáxia, que a olho nu parece uma estrela borrada.'
  ]},
  Cep: { latim: 'Cepheus', apelido: 'o rei da Etiópia', origem: 'mitologia grega', texto: [
    'O rei Cefeu, marido de Cassiopeia e pai de Andrômeda, que teve de aceitar o sacrifício da filha para salvar o reino, até Perseu aparecer. O desenho lembra uma casinha de telhado pontudo.',
    'Uma de suas estrelas, Delta de Cefeu, deu nome às "cefeidas", estrelas que pulsam num ritmo tão certinho que servem de régua para medir a distância de outras galáxias (descoberta de Henrietta Leavitt, em 1912). Do Brasil, quase nunca aparece; para os Tupi-Guarani, é parte da Anta do Norte.'
  ]},
  Cet: { latim: 'Cetus', apelido: 'o monstro do mar', origem: 'mitologia grega', texto: [
    'Não é bem uma baleia: é o monstro marinho que Poseidon mandou para arrasar a Etiópia e que ia devorar Andrômeda. Perseu o derrotou (em algumas versões, mostrando a cabeça da Medusa e transformando o bicho em pedra).',
    'Aqui fica Mira, "a maravilhosa", a primeira estrela variável descoberta (1596): em uns 11 meses, ela fica bem visível e depois some da vista.'
  ]},
  Cha: { latim: 'Chamaeleon', apelido: 'o lagarto que muda de cor', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Uma das 12 constelações criadas a partir das observações dos navegadores holandeses Keyser e de Houtman, no fim do século XVI, com bichos que eles viam nas viagens pelos mares do sul.',
    'É um camaleão perto do polo sul do céu, feito de estrelas fracas. Ao lado fica a Mosca, e tem quem diga que ele está de olho nela.'
  ]},
  Cir: { latim: 'Circinus', apelido: 'o instrumento de desenho', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille pôs aqui um compasso, o instrumento de desenhar círculos, usado por agrimensores e navegadores.',
    'É pequena, fica colada em Alfa do Centauro e ao lado do Esquadro e do Triângulo Austral, outros instrumentos de medir. Uma de suas estrelas está no desenho da Ema guarani.'
  ]},
  Col: { latim: 'Columba', apelido: 'a pomba de Noé', origem: 'criada por Plancius (1592)', texto: [
    'Criada por Petrus Plancius em 1592. É a pomba que Noé soltou da arca depois do dilúvio e que voltou com um ramo de oliveira no bico, sinal de que havia terra seca.',
    'Fica logo ao lado da Lebre, perto de Canopus.'
  ]},
  Com: { latim: 'Coma Berenices', apelido: 'os cabelos da rainha', origem: 'história do Egito antigo', texto: [
    'Uma das poucas constelações ligadas a uma pessoa de verdade. A rainha Berenice II do Egito prometeu aos deuses seus longos cabelos se o marido, o rei Ptolomeu III, voltasse vivo da guerra. Ele voltou, ela cortou os cabelos e os deixou num templo. No dia seguinte, os cabelos tinham sumido, e o astrônomo Cônon de Samos anunciou que os deuses os tinham levado para o céu.',
    'Virou constelação oficial no século XVI. Ali, para quem tem telescópio, há milhares de galáxias: o Aglomerado de Coma.'
  ]},
  CrA: { latim: 'Corona Australis', apelido: 'a coroa do sul', origem: 'mitologia grega', texto: [
    'Uma pequena coroa de folhas, como as dadas aos vencedores na Grécia, aos pés do Sagitário. Uma das histórias diz que é a coroa que o deus Dioniso deixou no céu ao resgatar sua mãe, Sêmele, do mundo dos mortos.',
    'É uma das 48 constelações que o astrônomo Ptolomeu listou no século II.'
  ]},
  CrB: { latim: 'Corona Borealis', apelido: 'a coroa de Ariadne', origem: 'mitologia grega', texto: [
    'Ariadne ajudou Teseu a sair do labirinto do Minotauro com um novelo de linha, mas ele a abandonou numa ilha. O deus Dioniso a encontrou, se casou com ela e lhe deu uma coroa de pedras preciosas, que depois jogou no céu.',
    'A estrela mais brilhante se chama Gema, a joia da coroa. É um semicírculo de estrelas fácil de reconhecer, ao lado do Boieiro.'
  ]},
  Crv: { latim: 'Corvus', apelido: 'o mensageiro mentiroso', origem: 'mitologia grega', texto: [
    'Apolo mandou o corvo buscar água numa taça. No caminho, o corvo parou para esperar uns figos amadurecerem e, quando voltou, atrasado, trouxe uma cobra d\'água (a Hidra) nas garras, dizendo que ela tinha bloqueado a fonte.',
    'Apolo não acreditou e pôs os três no céu: o Corvo, a Taça e a Hidra. O corvo fica para sempre perto da taça, sem conseguir beber. Suas quatro estrelas formam um trapézio fácil de achar.'
  ]},
  Crt: { latim: 'Crater', apelido: 'a taça de Apolo', origem: 'mitologia grega', texto: [
    'A taça do deus Apolo, da história do Corvo mentiroso. Fica nas costas da Hidra, ao lado do Corvo, que nunca consegue alcançá-la.',
    'Suas estrelas são fracas, mas desenham uma tacinha com pé.'
  ]},
  Cru: { latim: 'Crux', apelido: 'a cruz dos navegadores', origem: 'navegadores europeus (séculos XVI e XVII)', texto: [
    'A menor das 88 constelações e a mais conhecida do céu do sul. Os gregos antigos chegaram a ver estas estrelas, baixinhas no horizonte, mas como parte do Centauro. Só nos séculos XVI e XVII, quando os navegadores portugueses e espanhóis passaram a usá-las para achar o sul, elas viraram uma constelação separada.',
    'Prolongando o braço maior da cruz umas quatro vezes e meia, a partir da estrela do topo, chega-se perto do polo sul do céu. No Brasil, as cinco estrelas têm nomes populares: Estrela de Magalhães, Mimosa, Rubídea, Pálida e Intrometida. Elas estão na bandeira do Brasil, cada uma representando um estado.',
    'Colado nela fica o Saco de Carvão, uma nuvem escura de poeira que tapa a luz da Via Láctea. Para os Guarani, ali está a cabeça da Ema.'
  ]},
  Cyg: { latim: 'Cygnus', apelido: 'o cisne do rio', origem: 'mitologia grega', texto: [
    'Há várias histórias: seria Zeus disfarçado de cisne para seduzir Leda, a mãe de Helena de Troia; ou Cicno, amigo de Faetonte, que mergulhou várias vezes no rio Erídano procurando o corpo do amigo até ser transformado em cisne.',
    'O cisne voa ao longo da Via Láctea, e suas estrelas formam uma cruz grande, o "Cruzeiro do Norte". Deneb, na cauda, é dezenas de milhares de vezes mais luminosa que o Sol. No bico fica Albireo, que num telescópio pequeno vira duas estrelas, uma dourada e outra azul.'
  ]},
  Del: { latim: 'Delphinus', apelido: 'o golfinho de Poseidon', origem: 'mitologia grega', texto: [
    'Poseidon queria se casar com a nereida Anfitrite, que fugiu e se escondeu. Ele mandou vários animais procurá-la, e o golfinho a encontrou e a convenceu a aceitar o pedido. Agradecido, Poseidon o pôs no céu.',
    'Duas estrelas têm nomes curiosos, Sualocin e Rotanev: lidos de trás para frente, dão Nicolaus Venator, o nome em latim do astrônomo Niccolò Cacciatore, que os escondeu ali em 1814.'
  ]},
  Dor: { latim: 'Dorado', apelido: 'o peixe dourado', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Mais um registro dos navegadores holandeses Keyser e de Houtman: o dourado, peixe dos mares quentes que os marinheiros viam caçando peixes-voadores (que também estão no céu, bem ao lado).',
    'Dentro dele fica a maior parte da Grande Nuvem de Magalhães, uma galáxia vizinha da nossa, que dá para ver a olho nu daqui do Brasil.'
  ]},
  Dra: { latim: 'Draco', apelido: 'o guardião das maçãs de ouro', origem: 'mitologia grega', texto: [
    'Ládon, o dragão que vigiava as maçãs de ouro do jardim das Hespérides e foi morto por Hércules. Ele se enrola em volta do polo norte do céu.',
    'Uma de suas estrelas, Thuban, era a estrela polar há uns 4.800 anos, quando as pirâmides do Egito estavam sendo construídas. Do Brasil, só um pedaço aparece, baixo no norte.'
  ]},
  Equ: { latim: 'Equuleus', apelido: 'o potrinho', origem: 'mitologia grega', texto: [
    'A segunda menor constelação do céu: só a cabeça de um cavalo, ao lado de Pégaso. Uma história diz que é Celéris, irmão de Pégaso, dado pelo deus Hermes a Castor, um dos Gêmeos.',
    'É uma das 48 constelações de Ptolomeu, provavelmente criada pelo astrônomo grego Hiparco.'
  ]},
  Eri: { latim: 'Eridanus', apelido: 'o rio do céu', origem: 'mitologia grega', texto: [
    'Um rio comprido e cheio de curvas que começa perto de Rigel, no pé de Órion, e desce até o céu do sul. Nele caiu Faetonte, filho do deus Sol, que pegou emprestada a carruagem do pai, perdeu o controle e quase queimou a Terra, até Zeus derrubá-lo com um raio. As irmãs dele choraram tanto na margem que viraram árvores, e as lágrimas viraram âmbar.',
    'A estrela do fim do rio é Achernar, "fim do rio" em árabe, uma das mais brilhantes do céu do sul. Ela gira tão rápido que é uma das estrelas mais achatadas que se conhece.'
  ]},
  For: { latim: 'Fornax', apelido: 'o forno do químico', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille a chamou de "fornalha química", o forno usado em experiências de química.',
    'Não tem estrelas brilhantes, mas é famosa por outro motivo: foi para um pedacinho escuro dela que o telescópio Hubble apontou para fazer o Campo Ultraprofundo (2004), uma única imagem com quase 10 mil galáxias.'
  ]},
  Gem: { latim: 'Gemini', apelido: 'Castor e Pólux', origem: 'mitologia grega', texto: [
    'Castor e Pólux eram gêmeos, filhos de Leda, mas Pólux era filho de Zeus e imortal, enquanto Castor era mortal. Inseparáveis, eram os protetores dos marinheiros.',
    'Quando Castor morreu numa luta, Pólux pediu a Zeus para dividir com ele a imortalidade, e os dois foram postos lado a lado no céu. As duas estrelas mais brilhantes têm os nomes deles; Pólux, alaranjada, é a mais brilhante das duas.'
  ]},
  Gru: { latim: 'Grus', apelido: 'a ave pernalta', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'O grou é uma ave grande de pernas compridas. Esta constelação vem das observações dos navegadores holandeses Keyser e de Houtman e foi publicada por Petrus Plancius.',
    'Fica no céu do sul, perto do Peixe Austral.'
  ]},
  Her: { latim: 'Hercules', apelido: 'o herói dos doze trabalhos', origem: 'mitologia grega', texto: [
    'Hércules, filho de Zeus, o herói mais forte da mitologia grega, que cumpriu doze trabalhos impossíveis, como vencer o Leão de Nemeia e a Hidra de Lerna. No céu, ele aparece ajoelhado, com um pé sobre a cabeça do Dragão.',
    'Aqui fica M13, um enorme aglomerado com centenas de milhares de estrelas. Em 1974, o radiotelescópio de Arecibo mandou uma mensagem de rádio para ele, que vai levar uns 25 mil anos para chegar.'
  ]},
  Hor: { latim: 'Horologium', apelido: 'o relógio de pêndulo', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille homenageou o relógio de pêndulo, inventado pelo holandês Christiaan Huygens em 1656, que revolucionou a medição do tempo, e com ela a astronomia.',
    'São estrelas fracas perto de Achernar.'
  ]},
  Hya: { latim: 'Hydra', apelido: 'a serpente d\'água', origem: 'mitologia grega', texto: [
    'A maior constelação do céu: se estende por mais de 100 graus. No mito do Corvo, é a cobra d\'água que o corvo levou para Apolo como desculpa pelo atraso. Muitas vezes também é ligada à Hidra de Lerna, o monstro de muitas cabeças que Hércules venceu.',
    'A estrela principal, Alfarde, quer dizer "a solitária", porque não tem outras estrelas brilhantes por perto.'
  ]},
  Hyi: { latim: 'Hydrus', apelido: 'a pequena serpente', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Uma cobra d\'água menor, criada a partir das observações dos navegadores holandeses Keyser e de Houtman, talvez para fazer par com a Hidra grande.',
    'Fica perto do polo sul do céu, entre as duas Nuvens de Magalhães.'
  ]},
  Ind: { latim: 'Indus', apelido: 'o indígena visto pelos europeus', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Curiosamente, esta é uma constelação europeia sobre os povos nativos. Criada a partir das observações dos navegadores holandeses Keyser e de Houtman, ela mostra um nativo segurando flechas e uma lança. Não se sabe se representava um povo das Américas, da África ou das ilhas do oceano Índico.',
    'É um retrato visto de fora. Para ver como os próprios povos indígenas desenham o céu, toque em "indígenas" lá embaixo.'
  ]},
  Lac: { latim: 'Lacerta', apelido: 'o lagartinho', origem: 'criada por Hevelius (1687)', texto: [
    'Criada por Hevelius em 1687 para preencher o espaço entre o Cisne e Andrômeda: um lagartinho em zigue-zague, feito de estrelas fracas, na Via Láctea do norte.',
    'Uma de suas estrelas entra no desenho da Anta do Norte, dos Tupi-Guarani.'
  ]},
  Leo: { latim: 'Leo', apelido: 'o Leão de Nemeia', origem: 'mitologia grega', texto: [
    'O leão gigante de Nemeia tinha uma pele que nenhuma arma conseguia furar. No primeiro dos seus doze trabalhos, Hércules o estrangulou com as mãos e passou a usar a pele dele como armadura.',
    'A estrela Régulo, "pequeno rei", marca o coração do leão. Em novembro, as estrelas cadentes Leônidas parecem sair desta constelação. Daqui do Brasil, o Leão aparece nas noites de outono.'
  ]},
  LMi: { latim: 'Leo Minor', apelido: 'o filhote', origem: 'criada por Hevelius (1687)', texto: [
    'Hevelius criou o Leão Menor em 1687 com estrelas fracas entre o Leão e a Ursa Maior.',
    'Não há mito: é só um filhote para acompanhar o Leão grande.'
  ]},
  Lep: { latim: 'Lepus', apelido: 'a presa de Órion', origem: 'mitologia grega', texto: [
    'A lebre que Órion caçava, encolhida aos pés do caçador, enquanto o Cão Maior corre atrás dela.',
    'Uma história grega conta que alguém levou um casal de lebres para a ilha de Leros, e elas se multiplicaram tanto que acabaram com as plantações; a lebre no céu seria um lembrete. Daqui do Brasil, ela fica logo acima de Órion nas noites de verão.'
  ]},
  Lib: { latim: 'Libra', apelido: 'a balança', origem: 'mitologia romana', texto: [
    'Antigamente, estas estrelas eram as garras do Escorpião: os nomes árabes das principais, Zubenelgenubi e Zubeneschamali, querem dizer "garra do sul" e "garra do norte". Os romanos as transformaram numa balança, ligada à deusa da justiça, que fica bem ao lado (a Virgem).',
    'Há uns 2 mil anos, o Sol passava aqui no equinócio de setembro, quando o dia e a noite têm a mesma duração, equilibrados como numa balança.'
  ]},
  Lup: { latim: 'Lupus', apelido: 'o animal oferecido no altar', origem: 'mitologia grega', texto: [
    'Os gregos viam aqui um animal selvagem qualquer, que o Centauro leva espetado na lança para oferecer no Altar. Os romanos o chamaram de lobo. Uma lenda o liga a Licáon, rei da Arcádia, que tentou enganar Zeus e foi transformado em lobo como castigo.',
    'Fica num trecho bonito da Via Láctea, entre o Centauro e o Escorpião. No céu dos Guarani, suas estrelas fazem parte do pescoço e do corpo da Ema.'
  ]},
  Lyn: { latim: 'Lynx', apelido: 'o felino de olhos afiados', origem: 'criada por Hevelius (1687)', texto: [
    'Hevelius chamou de Lince este trecho do céu do norte, com estrelas tão fracas que, segundo ele, era preciso ter olhos de lince para enxergar.',
    'Fica entre a Ursa Maior e os Gêmeos, e daqui do Brasil aparece bem baixa no horizonte norte.'
  ]},
  Lyr: { latim: 'Lyra', apelido: 'a lira de Orfeu', origem: 'mitologia grega', texto: [
    'A lira de Orfeu, o músico cuja música fazia as árvores dançarem e acalmava as feras. Ela foi inventada por Hermes com um casco de tartaruga e dada a Apolo, que a passou para Orfeu. Quando Orfeu morreu, as Musas pediram a Zeus que a lira fosse para o céu.',
    'Vega, a estrela principal, é uma das mais brilhantes do céu. Há uns 14 mil anos, ela era a estrela polar do norte, e daqui a uns 12 mil anos voltará a ser.'
  ]},
  Men: { latim: 'Mensa', apelido: 'a montanha da Mesa', origem: 'criada por Lacaille (1756)', texto: [
    'A única constelação com o nome de um lugar da Terra: a montanha da Mesa, na Cidade do Cabo, na África do Sul, onde Lacaille montou seu observatório. A montanha costuma ficar coberta por uma "toalha" de nuvens, e a constelação tem uma também: um pedaço da Grande Nuvem de Magalhães.',
    'É a constelação mais apagada do céu.'
  ]},
  Mic: { latim: 'Microscopium', apelido: 'o microscópio', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille homenageou o microscópio, que no século XVIII revelava um mundo invisível, assim como o telescópio.',
    'Fica entre o Sagitário e o Peixe Austral, com estrelas bem fracas.'
  ]},
  Mon: { latim: 'Monoceros', apelido: 'o cavalo de um chifre só', origem: 'criada por Plancius (1613)', texto: [
    'O unicórnio, animal das lendas europeias, foi posto aqui por Petrus Plancius em 1613.',
    'As estrelas são fracas, mas ele fica na Via Láctea, entre Órion e o Cão Menor, e esconde maravilhas para telescópios, como a Nebulosa da Roseta.'
  ]},
  Mus: { latim: 'Musca', apelido: 'a abelha que virou mosca', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Os navegadores holandeses Keyser e de Houtman desenharam aqui uma abelha. Mais tarde, Lacaille mudou o nome para Mosca.',
    'Fica logo abaixo do Cruzeiro do Sul. No céu dos Guarani, duas de suas estrelas, Alfa e Beta, formam o bico da Ema.'
  ]},
  Nor: { latim: 'Norma', apelido: 'o esquadro do carpinteiro', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille criou o Esquadro, a régua em ângulo reto usada por carpinteiros e agrimensores, ao lado do Compasso e do Triângulo Austral, todos instrumentos de medir.',
    'Fica na Via Láctea, entre o Lobo e o Altar, com estrelas fracas.'
  ]},
  Oct: { latim: 'Octans', apelido: 'o polo sul do céu', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille homenageou o oitante, instrumento de navegação inventado em 1730 para medir a altura das estrelas no mar.',
    'É aqui que fica o polo sul celeste, o ponto em volta do qual todo o céu parece girar. Ao contrário do norte, não há uma estrela brilhante marcando o polo: a mais próxima é Sigma do Oitante, bem fraquinha, que na bandeira do Brasil representa o Distrito Federal.'
  ]},
  Oph: { latim: 'Ophiuchus', apelido: 'o médico que segura a serpente', origem: 'mitologia grega', texto: [
    'Asclépio, filho de Apolo, aprendeu tanto de medicina que conseguia ressuscitar os mortos. Hades, o deus do mundo dos mortos, reclamou, e Zeus o matou com um raio, mas depois o pôs no céu segurando uma serpente, símbolo da cura que até hoje aparece no desenho da medicina.',
    'O Sol passa pelo Serpentário do fim de novembro a meados de dezembro, embora ele não faça parte do zodíaco tradicional. Em 1604, apareceu aqui a última supernova da nossa galáxia vista a olho nu.'
  ]},
  Ori: { latim: 'Orion', apelido: 'o caçador', origem: 'mitologia grega', texto: [
    'Órion era um caçador gigante, filho de Poseidon, que se gabava de que podia matar todos os animais da Terra. A deusa Gaia, ofendida, mandou um escorpião que o picou e matou. Zeus pôs os dois no céu, mas em lados opostos: quando o Escorpião nasce no leste, Órion se põe no oeste, e eles nunca ficam juntos no alto do céu.',
    'É uma das constelações mais bonitas: Betelgeuse, uma supergigante vermelha, Rigel, uma supergigante azul, e no meio as Três Marias, o cinturão do caçador. Perto delas, a olho nu, dá para ver a Nebulosa de Órion, um berçário de estrelas. Daqui do Brasil, Órion aparece de ponta-cabeça em relação aos desenhos europeus.',
    'Para os Tupi, estas mesmas estrelas são o Homem Velho, e as Três Marias são o Joykexo.'
  ]},
  Pav: { latim: 'Pavo', apelido: 'a ave de Hera', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Mais uma ave dos navegadores holandeses Keyser e de Houtman: o pavão-verde de Java.',
    'Na mitologia grega, o pavão era a ave da deusa Hera, que pôs na cauda dele os cem olhos do gigante Argos. A estrela principal se chama, justamente, Pavão.'
  ]},
  Peg: { latim: 'Pegasus', apelido: 'o cavalo alado', origem: 'mitologia grega', texto: [
    'O cavalo com asas que nasceu do sangue da Medusa quando Perseu cortou a cabeça dela. O herói Belerofonte o domou com uma rédea de ouro dada pela deusa Atena e, montado nele, venceu a Quimera.',
    'Quando Belerofonte tentou voar até o Olimpo, Pégaso o derrubou e subiu sozinho até o céu, onde passou a carregar os raios de Zeus. Quatro estrelas formam o Grande Quadrado de Pégaso.'
  ]},
  Per: { latim: 'Perseus', apelido: 'o herói que venceu a Medusa', origem: 'mitologia grega', texto: [
    'Perseu, filho de Zeus e Dânae, cortou a cabeça da Medusa, a górgona cujo olhar transformava em pedra quem a encarasse. Para não olhar direto para ela, usou um escudo espelhado. Na volta, salvou Andrômeda do monstro marinho.',
    'No céu, ele segura a cabeça da Medusa, marcada pela estrela Algol, "o demônio", que fica mais fraca a cada 2 dias e 21 horas, porque outra estrela passa na frente dela. Em agosto, as estrelas cadentes Perseidas parecem sair daqui.'
  ]},
  Phe: { latim: 'Phoenix', apelido: 'a ave que renasce', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'A fênix, ave lendária que, depois de viver centenas de anos, pegava fogo e renascia das próprias cinzas.',
    'Criada a partir das observações dos navegadores holandeses Keyser e de Houtman, fica perto de Achernar, no céu do sul.'
  ]},
  Pic: { latim: 'Pictor', apelido: 'o cavalete do pintor', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille a chamou de "cavalete do pintor", o suporte onde se apoia a tela.',
    'Perto de Canopus, tem estrelas fracas, mas uma delas ficou famosa: Beta do Pintor foi uma das primeiras estrelas em que se viu um disco de poeira em volta, onde planetas estão se formando.'
  ]},
  Psc: { latim: 'Pisces', apelido: 'os peixes amarrados', origem: 'mitologia grega', texto: [
    'Afrodite e seu filho Eros, fugindo do monstro Tifão, pularam num rio e viraram peixes. Para não se perderem um do outro, amarraram as caudas com uma corda, e é assim que aparecem no céu: dois peixes ligados por uma fita de estrelas fracas.',
    'Hoje é em Peixes que o Sol está no equinócio de março, o ponto de onde os astrônomos contam as posições no céu.'
  ]},
  PsA: { latim: 'Piscis Austrinus', apelido: 'o peixe que bebe a água', origem: 'mitologia grega e babilônica', texto: [
    'Um peixe grande que bebe a água derramada pelo Aquário. Na mitologia, seria o pai dos dois Peixes.',
    'A estrela Fomalhaut, "a boca do peixe" em árabe, é a mais brilhante da região, e o telescópio Hubble fotografou em volta dela um grande anel de poeira.'
  ]},
  Pup: { latim: 'Puppis', apelido: 'a traseira do navio Argo', origem: 'mitologia grega (o navio Argo)', texto: [
    'A popa do navio Argo, de Jasão e dos Argonautas, que Lacaille dividiu em três partes em 1756 (Quilha, Popa e Vela).',
    'Fica num trecho rico da Via Láctea, cheio de aglomerados de estrelas, perto do Cão Maior.'
  ]},
  Pyx: { latim: 'Pyxis', apelido: 'a agulha dos navegadores', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille pôs ao lado do velho navio Argo uma bússola de marinheiro, instrumento que os gregos não conheciam.',
    'São só três estrelas fracas, perto da Vela.'
  ]},
  Ret: { latim: 'Reticulum', apelido: 'a grade do telescópio', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille homenageou o retículo, uma grade de fios finíssimos dentro do telescópio, que ele usou para medir a posição de quase 10 mil estrelas do céu do sul.',
    'É um losango pequeno perto da Grande Nuvem de Magalhães.'
  ]},
  Sge: { latim: 'Sagitta', apelido: 'a flecha', origem: 'mitologia grega', texto: [
    'A terceira menor constelação. Várias flechas famosas disputam o lugar: a de Hércules, que matou a águia que atormentava Prometeu; a de Apolo; ou a de Eros, o deus do amor.',
    'Fica ao lado da Águia, na Via Láctea.'
  ]},
  Sgr: { latim: 'Sagittarius', apelido: 'o arqueiro', origem: 'mitologia grega', texto: [
    'Um centauro arqueiro que aponta a flecha para o coração do Escorpião, a estrela Antares. Para alguns gregos, seria Croto, um sátiro que inventou o arco e flecha. As estrelas principais lembram um bule de chá.',
    'Olhando para o Sagitário, a gente olha para o centro da nossa galáxia, onde fica um buraco negro 4 milhões de vezes mais pesado que o Sol. É por isso que a Via Láctea é tão brilhante e cheia de nuvens aqui. Daqui do Brasil, ele passa bem alto nas noites de inverno.'
  ]},
  Sco: { latim: 'Scorpius', apelido: 'o matador de Órion', origem: 'mitologia grega', texto: [
    'O escorpião mandado pela deusa Gaia para picar Órion, o caçador que dizia que ia matar todos os animais. Os dois foram para o céu em lados opostos e nunca aparecem juntos no alto: quando um nasce, o outro se põe.',
    'No coração do Escorpião brilha Antares, uma supergigante vermelha tão grande que, se estivesse no lugar do Sol, engoliria a órbita de Marte. Antares quer dizer "rival de Marte", pela cor. Daqui do Brasil, o Escorpião passa bem no alto nas noites de inverno, com a cauda curvada mergulhando na Via Láctea.',
    'Para os Guarani, estas mesmas estrelas fazem parte da Ema.'
  ]},
  Scl: { latim: 'Sculptor', apelido: 'o ateliê do escultor', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille a chamou de "ateliê do escultor".',
    'Não tem estrelas brilhantes, mas é uma janela para fora da nossa galáxia: ali estão o polo sul galáctico e a Galáxia do Escultor, uma das galáxias mais brilhantes do céu.'
  ]},
  Sct: { latim: 'Scutum', apelido: 'o escudo do rei', origem: 'criada por Hevelius (1684)', texto: [
    'Hevelius criou esta constelação em 1684 para homenagear o escudo do rei polonês João III Sobieski, que venceu a Batalha de Viena em 1683. É uma das duas constelações ligadas a pessoas de verdade (a outra é a Cabeleira de Berenice).',
    'É pequena, mas fica num dos trechos mais brilhantes da Via Láctea e abriga o aglomerado do Pato Selvagem.'
  ]},
  Ser: { latim: 'Serpens', apelido: 'a cobra de Asclépio', origem: 'mitologia grega', texto: [
    'A serpente que o Serpentário (Asclépio, o médico) segura nas mãos. É a única constelação dividida em dois pedaços: a Cabeça da Serpente de um lado e a Cauda da Serpente do outro, com o Serpentário no meio.',
    'Na cauda fica a Nebulosa da Águia, onde o Hubble fotografou os famosos "Pilares da Criação".'
  ]},
  Sex: { latim: 'Sextans', apelido: 'o instrumento perdido', origem: 'criada por Hevelius (1687)', texto: [
    'Hevelius homenageou o sextante, instrumento com que media a posição das estrelas. O dele foi perdido no incêndio que destruiu seu observatório, em 1679.',
    'É uma constelação fraca ao lado do Leão.'
  ]},
  Tau: { latim: 'Taurus', apelido: 'o touro que levou Europa', origem: 'mitologia grega', texto: [
    'Zeus se transformou num touro branco e manso para se aproximar da princesa Europa, na praia. Quando ela subiu nas costas dele, o touro entrou no mar e nadou até a ilha de Creta. O continente europeu ganhou o nome dela.',
    'O olho do touro é Aldebarã, uma gigante alaranjada; o nome quer dizer "a seguidora", porque ela parece seguir as Plêiades pelo céu. A cara do touro é o "V" das Híades, e no ombro ficam as Plêiades, as Sete Irmãs. Perto do chifre está a Nebulosa do Caranguejo, o que sobrou de uma estrela que explodiu e foi vista por astrônomos chineses no ano 1054.',
    'No céu indígena, o Touro é cheio de figuras: as Híades são a Queixada da Anta, as Plêiades são o Eixu, e Aldebarã fica na cabeça do Homem Velho.'
  ]},
  Tel: { latim: 'Telescopium', apelido: 'o telescópio', origem: 'criada por Lacaille (1756)', texto: [
    'Lacaille homenageou o telescópio, o instrumento que mudou a astronomia desde que Galileu o apontou para o céu, em 1609.',
    'A constelação é pequena e apagada, perto do Sagitário e do Altar.'
  ]},
  Tri: { latim: 'Triangulum', apelido: 'o delta', origem: 'mitologia grega', texto: [
    'Um triângulo estreito de três estrelas, que os gregos chamavam de Deltoton, por lembrar a letra grega delta (Δ). Alguns o ligavam à ilha da Sicília, que tem três pontas.',
    'Ali fica a Galáxia do Triângulo, uma vizinha da Via Láctea que, num céu bem escuro, algumas pessoas conseguem ver a olho nu.'
  ]},
  TrA: { latim: 'Triangulum Australe', apelido: 'o triângulo do sul', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Um triângulo de estrelas brilhantes, fácil de achar perto de Alfa do Centauro, criado a partir das observações dos navegadores holandeses Keyser e de Houtman.',
    'Junto com o Esquadro e o Compasso, forma um conjunto de instrumentos de desenho no céu. Uma de suas estrelas também faz parte da Ema guarani.'
  ]},
  Tuc: { latim: 'Tucana', apelido: 'uma ave daqui', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Uma ave bem brasileira no céu: o tucano, da América do Sul, posto aqui a partir das viagens dos navegadores holandeses Keyser e de Houtman.',
    'Dentro dele fica a Pequena Nuvem de Magalhães, uma galáxia vizinha, e o 47 Tucanae, um dos aglomerados de estrelas mais brilhantes do céu, que a olho nu parece uma estrela borrada.'
  ]},
  UMa: { latim: 'Ursa Major', apelido: 'a ninfa que virou ursa', origem: 'mitologia grega', texto: [
    'Calisto era uma ninfa caçadora que acompanhava a deusa Ártemis. Zeus se apaixonou por ela, e Hera, com ciúme, a transformou numa ursa. Anos depois, o filho dela, Arcas, quase a matou numa caçada, e Zeus levou os dois para o céu. Hera pediu ao Oceano que nunca deixasse a ursa se banhar, e por isso, na Grécia, ela gira em volta do polo sem nunca se pôr.',
    'Sete estrelas formam o Grande Carro, que no hemisfério norte serve para achar a estrela Polar. Do Brasil, a Ursa Maior aparece baixa no céu do norte nas noites de outono, e mais baixa quanto mais ao sul.'
  ]},
  UMi: { latim: 'Ursa Minor', apelido: 'a estrela Polar', origem: 'mitologia grega', texto: [
    'Uma ursa menor que, para alguns gregos, era uma das ninfas que cuidaram de Zeus bebê. Na ponta da cauda está a estrela Polar, quase exatamente sobre o polo norte do céu, e por isso parece nunca sair do lugar.',
    'Daqui do Brasil ela não aparece: fica abaixo do horizonte. Só bem pertinho da linha do Equador, como em Roraima, ela fica rente ao chão, no norte.'
  ]},
  Vel: { latim: 'Vela', apelido: 'as velas do navio Argo', origem: 'mitologia grega (o navio Argo)', texto: [
    'As velas do navio Argo, de Jasão, separadas da Quilha e da Popa por Lacaille em 1756.',
    'Duas estrelas da Vela e duas da Quilha formam o Falso Cruzeiro, uma cruz maior e mais apagada que já confundiu muitos navegadores. Para os Guarani, estas estrelas fazem parte do Veado, o Guaxu.'
  ]},
  Vir: { latim: 'Virgo', apelido: 'a deusa da colheita e da justiça', origem: 'mitologia grega', texto: [
    'A Virgem é ligada a Deméter, deusa das colheitas, ou à filha dela, Perséfone, que passa uma parte do ano com Hades no mundo dos mortos, quando chega o frio. Outra versão diz que é Astreia, a deusa da justiça, a última dos deuses a deixar a Terra quando os humanos ficaram maus.',
    'Ela segura uma espiga de trigo: a estrela Espiga. É a segunda maior constelação, e nela há milhares de galáxias, o Aglomerado de Virgem.'
  ]},
  Vol: { latim: 'Volans', apelido: 'o peixe que voa', origem: 'navegadores holandeses (fim do século XVI)', texto: [
    'Os navegadores holandeses Keyser e de Houtman ficavam impressionados com os peixes-voadores que saltavam do mar nos trópicos, e puseram um no céu.',
    'Ele foge do Dourado, que fica bem ao lado.'
  ]},
  Vul: { latim: 'Vulpecula', apelido: 'a raposa com o ganso', origem: 'criada por Hevelius (1687)', texto: [
    'Hevelius criou aqui uma raposinha com um ganso na boca.',
    'É fraca, mas guarda duas coisas famosas: a Nebulosa do Haltere, uma das mais bonitas, e o primeiro pulsar descoberto, uma estrela que pisca como um farol, encontrado por Jocelyn Bell Burnell em 1967.'
  ]}
};

/* desenhos europeus menores (asterismos), que dividem estrelas com as figuras indígenas pequenas */
var ASTERISMOS = {
  pleiades: { nome: 'Plêiades', apelido: 'as Sete Irmãs', origem: 'mitologia grega', dentro: 'Tau',
    linhas: [[17847, 17702, 17608, 17573], [17702, 17499], [17573, 17531], [17573, 17579]],
    texto: [
      'Para os gregos, as Plêiades eram as sete filhas do titã Atlas e da ninfa Plêione. Perseguidas pelo caçador Órion, foram transformadas por Zeus em pombas e depois em estrelas, e até hoje Órion parece correr atrás delas pelo céu.',
      'A olho nu dá para ver umas seis ou sete estrelas; com binóculos, dezenas. No Brasil também são chamadas de Sete-Estrelo. Ficam no ombro do Touro.'
    ]},
  hiades: { nome: 'Híades', apelido: 'as irmãs da chuva', origem: 'mitologia grega', dentro: 'Tau',
    linhas: [[20205, 20455, 20889, 21421, 20894, 20205]],
    texto: [
      'As Híades formam o "V" da cara do Touro. Na mitologia grega, eram ninfas, irmãs das Plêiades, que choraram tanto a morte do irmão, Hias, que os deuses as puseram no céu. O nome quer dizer "as que trazem chuva": na Grécia, quando elas apareciam, chegava a época das chuvas.',
      'É o aglomerado de estrelas mais próximo da Terra, a uns 150 anos-luz. Aldebarã parece fazer parte dele, mas está na frente, bem mais perto de nós.'
    ]},
  tresMarias: { nome: 'Três Marias', apelido: 'o cinturão de Órion', origem: 'tradição cristã (Portugal e Brasil)', dentro: 'Ori',
    linhas: [[25930, 26311, 26727]],
    texto: [
      'As três estrelas em fila no meio de Órion são o cinturão do caçador: Alnitak, Alnilam e Mintaka. Em Portugal e no Brasil ganharam o nome de Três Marias, das três Marias dos Evangelhos; em outros países são os Três Reis Magos.',
      'Mintaka fica quase exatamente sobre o equador celeste, por isso nasce no ponto leste e se põe no ponto oeste em qualquer lugar da Terra.'
    ]}
};

var FONTES_INDIGENAS = {
  afonso: 'Germano Bruno Afonso, "As constelações indígenas brasileiras" (2005), no trecho citado pela coleção Culturas Estelares',
  abbeville: 'Claude d\'Abbeville, "Histoire de la mission des pères capucins en l\'isle de Maragnan" (1614)',
  stellarium: 'traços das figuras e nomes: cultura "Tupi" do Stellarium, de Paulo Marcelo Pontes (licença GPL v2)',
  apod: 'NASA, Astronomy Picture of the Day de 12/01/2021, foto de Rodrigo Guerra',
  fiocruz3: 'Culturas Estelares, vol. 3: "Céus astro-culturais: Ema Guarani, Garça Tukano, Porco-Selvagem Maia e o Carneiro das Montanhas Navajo" (Museu da Vida/Fiocruz, 2021)',
  fiocruz4: 'Culturas Estelares, vol. 4: "Céus astro-culturais: Anta do Norte Guarani, a Jararaca Tukano, a Coruja Maia e o Primeiro Magro Navajo" (Museu da Vida/Fiocruz, 2021)',
  fiocruz10: 'Culturas Estelares, vol. 10: "Guaxu, a constelação Guarani-Mbyá do Cervo", de Paulo Henrique Colonese, João Gabriel Souza da Silva e Izabela Cristina Bittencourt Rodrigues (Museu da Vida/Fiocruz, 2026)',
  fiocruz2: 'Culturas Estelares, vol. 2: "Céus astro-culturais: o Homem-Velho, o Tatu, o Morcego e Primeiro Grande com Pegada do Coelho" (Museu da Vida/Fiocruz, 2021)'
};

var SOBRE_INDIGENAS = 'O Brasil tem mais de 300 povos indígenas, cada um com seu jeito de ler o céu. ' +
  'Estas são constelações de povos de língua tupi-guarani, as mais estudadas, principalmente pelo astrônomo ' +
  'Germano Afonso (1950–2021), que trabalhou junto com os próprios Guarani. Muitas não ligam só pontos: as manchas ' +
  'claras e escuras da Via Láctea também fazem parte do desenho. Os traços seguem a cultura "Tupi" do programa ' +
  'Stellarium, e os textos foram escritos a partir da coleção Culturas Estelares, do Museu da Vida (Fiocruz).';

/* linhas: listas de estrelas (número HIP) ligadas em sequência
   principais: com quais constelações europeias ela divide mais estrelas (vira o rótulo duplo na comparação)
   estacao: a época do ano que ela anuncia; o botão mostra o céu daquela data */
var INDIGENAS = {
  ema: {
    nome: 'Ema', nativo: 'Guyra Nhandu', outros: 'Iandutim, em tupinambá', apelido: 'a grande ave do céu',
    povo: 'Guarani e Tupinambá',
    linhas: [[78820, 78401], [78933, 78401, 78265, 78104, 77634, 76297, 74395, 74824, 70264, 62268, 60718, 61585, 62322, 64094, 65387, 72131, 77952, 79664, 82363, 83081, 83153, 85792, 89096, 88726], [89096, 87936], [89096, 87846], [83153, 83057, 82729, 82514, 82396, 81266, 80763, 80112, 78401], [82729, 84143, 86228, 87073, 86670], [87073, 85927], [79374, 78933], [87261, 87073, 86698], [86670, 85927]],
    ovos: [61199, 63613],
    partes: [
      { nome: 'a cabeça: o Saco de Carvão', ra: 192.6, dec: -62.4 },
      { nome: 'o bico', hip: [61585, 62322] },
      { nome: 'os ovos', hip: [61199, 63613] },
      { nome: 'os ovos engolidos', ra: 215.4, dec: -60.7 }
    ],
    principais: ['Sco'],
    estacao: { resumo: 'junho: o começo do inverno no sul e da seca no norte', mes: 6, dia: 25, hora: '19:00', botao: 'ver o céu do fim de junho, ao anoitecer' },
    texto: [
      'Para os Guarani, esta é a Guyra Nhandu, a Ema, a maior ave do Brasil. Ela atravessa a Via Láctea entre o Cruzeiro do Sul e o Escorpião e é uma das constelações mais importantes do céu indígena. Os Tupinambá do Maranhão já falavam dela há mais de 400 anos: o missionário francês Claude d\'Abbeville, que esteve lá em 1612, anotou o nome Iandutim.',
      'A cabeça da Ema é formada pelas estrelas em volta do Saco de Carvão, a mancha escura de poeira colada no Cruzeiro do Sul: no céu indígena, as manchas escuras da Via Láctea também fazem parte do desenho. O bico são Alfa e Beta da Mosca, e bem na frente dele estão dois ovos de pássaro que ela tenta comer, Gama e Delta da Mosca. As duas estrelas brilhantes do pescoço, Alfa e Beta do Centauro, são dois ovos grandes que ela acabou de engolir.',
      'O pescoço e o corpo seguem pela Via Láctea, passando pelo Lobo e pelo Altar, até as estrelas do Escorpião, e a cauda do Escorpião vira uma das pernas da ave. As manchas claras e escuras da Via Láctea fazem as penas.',
      'Os Guarani contam que o Cruzeiro do Sul, que no céu deles é a cauda do Veado, segura a cabeça da Ema. Se ela se soltar, vai beber toda a água da Terra, e todo mundo vai morrer de seca e de sede.',
      'Quando a Ema aparece inteira no lado leste logo depois do pôr do sol, em junho, é um aviso: para os Guarani do sul do Brasil, está chegando o inverno; para os povos do norte, começa a seca. De junho a setembro, ela fica no céu boa parte da noite.'
    ],
    fontes: ['fiocruz3', 'fiocruz10', 'abbeville', 'stellarium']
  },
  homemVelho: {
    nome: 'Homem Velho', nativo: 'Tuya\'i', outros: 'Tuivaé, em tupi', apelido: 'o velho da perna cortada',
    povo: 'Tupi e Guarani',
    linhas: [[25336, 25930, 26311, 26727, 27366], [25336, 27989], [21421, 25336], [21421, 20894], [21421, 20889, 20455, 20205, 20894], [20455, 17847], [22449, 22509, 22845], [22449, 22549], [22797, 22549], [24010, 23607], [24010, 24197], [22845, 23607], [24436, 23875], [23607, 22845], [22797, 23875]],
    partes: [
      { nome: 'a cabeça: as Híades', hip: [20205, 20455, 20889, 20894] },
      { nome: 'o penacho: as Plêiades', hip: [17702, 17847] },
      { nome: 'a perna cortada', hip: [27989] }
    ],
    principais: ['Ori', 'Tau'],
    estacao: { resumo: 'dezembro: o começo do verão no sul e das chuvas perto do equador', mes: 12, dia: 25, hora: '21:30', botao: 'ver o céu do fim de dezembro, ao anoitecer' },
    texto: [
      'O Homem Velho, Tuya\'i em guarani, é uma figura grande que junta estrelas de Órion e do Touro. A cabeça é o aglomerado das Híades, com a alaranjada Aldebarã, e as Plêiades são a ponta do penacho que ele usa na cabeça. A perna boa tem o joelho nas Três Marias e o pé em Saiph; a outra foi cortada, e o lugar do corte é a avermelhada Betelgeuse. Para se equilibrar, ele segura uma bengala que desce até Rigel. Os relatos não concordam em qual mão ela fica: no Stellarium, é na esquerda.',
      'Conta a história que ele era casado com uma mulher muito mais nova, que se interessou pelo irmão dele, tão jovem quanto ela. Para ficar com o cunhado, ela matou o marido, cortando uma das pernas dele. Os deuses ficaram tão comovidos que o transformaram em constelação.',
      'Quando o Homem Velho aparece inteiro no lado leste ao anoitecer, na segunda metade de dezembro, ele marca o verão para os Guarani que vivem perto do Trópico de Capricórnio e a estação das chuvas para os povos perto do equador. Ele já começa a nascer no início da noite em novembro, junto com o Eixu e a Queixada da Anta, e em janeiro fica bem no alto. Para os Guarani, é também um símbolo de sabedoria.'
    ],
    fontes: ['fiocruz2', 'fiocruz10', 'apod', 'stellarium']
  },
  anta: {
    nome: 'Anta do Norte', nativo: 'Tapi\'i', outros: null, apelido: 'a anta da Via Láctea',
    povo: 'Guarani',
    linhas: [[109492, 112724], [109492, 107418, 105199], [109492, 110991, 114104, 746, 3179, 3300, 3821], [3300, 117221, 116584, 110351, 106711, 105102], [106711, 106551], [105102, 104887], [6686, 4427], [105102, 103413, 102843, 102098, 102724, 104060, 103632], [107930, 109492], [107533, 107930], [107533, 103632], [746, 1960, 2599, 3951, 5589], [4427, 746]],
    partes: [
      { nome: 'o focinho: Deneb', hip: [102098] }
    ],
    principais: ['Cas', 'Cep'],
    estacao: { resumo: 'setembro: a primavera no sul e a volta das chuvas no norte', mes: 9, dia: 25, hora: '19:30', botao: 'ver o céu do fim de setembro, ao anoitecer' },
    texto: [
      'A Tapi\'i, a Anta do Norte, fica inteira dentro da Via Láctea, no céu do norte, e as partes claras e escuras da Via Láctea ajudam a desenhar o contorno dela. As estrelas são as que os europeus dividem entre o Cisne, Cassiopeia, Cefeu, o Lagarto e Andrômeda: o focinho é Deneb, a estrela mais brilhante do Cisne, e as pernas e o rabo ficam em Cefeu e Cassiopeia.',
      'Como há outras antas desenhadas na Via Láctea, esta ganhou o nome de Anta do Norte. É principalmente por causa dela que a Via Láctea se chama Caminho da Anta, Tapi\'i rapé. Os Guarani Mbyá também chamam a Via Láctea de Tape Porã, o Caminho Sagrado, uma estrada que leva ao mundo dos espíritos.',
      'O "do Norte" faz sentido: no sul do Brasil, ela fica quase toda escondida perto do horizonte norte, e só as estrelas do Cisne, do Lagarto e de Andrômeda sobem um pouco. Quanto mais ao norte do país, mais alto ela sobe.',
      'Ela marca a troca das estações. Na segunda metade de setembro, ela aparece do lado leste ao anoitecer: para os povos do norte do Brasil, é a passagem da seca para as chuvas; para os do sul, a do frio para o calor, a primavera. Para os Guarani, é a constelação do tempo novo, das chuvas e da fertilidade.'
    ],
    fontes: ['afonso', 'fiocruz4', 'fiocruz10', 'stellarium']
  },
  veado: {
    nome: 'Veado', nativo: 'Guaxu', outros: null, apelido: 'o cervo do outono',
    povo: 'Guarani Mbyá',
    linhas: [[60718, 60260, 59747, 62434, 61084], [60718, 60009, 62322, 63613, 61585, 59072, 61199, 57363, 56862, 52419, 50954, 50099, 51313, 48002, 45238, 47854, 50371, 45556, 45080, 42913], [39953, 42312, 42884, 44816, 46651], [44816, 45448], [44816, 45085, 44511, 45941, 48774], [39953, 41039, 41616, 42088, 42834, 42913], [42834, 44511], [48774, 51523, 55425, 60059, 61084]],
    partes: [
      { nome: 'a cauda: o Cruzeiro do Sul', hip: [60718, 62434, 61084, 59747] },
      { nome: 'o coração: a Nebulosa de Carina', ra: 161.3, dec: -59.9 },
      { nome: 'o pescoço: o Falso Cruzeiro', hip: [42913, 45941, 45556] }
    ],
    principais: ['Car', 'Vel'],
    estacao: { resumo: 'março: o começo do outono', mes: 3, dia: 25, hora: '20:00', botao: 'ver o céu do começo do outono, ao anoitecer' },
    texto: [
      'Guaxu é como os Guarani Mbyá chamam os cervos e veados, como o veado-campeiro e o cervo-do-pantanal. O Guaxu do céu fica num trecho rico da Via Láctea do sul: o Cruzeiro do Sul é a cauda e a traseira, o pescoço passa pelo Falso Cruzeiro, e a cabeça e os chifres ficam mais adiante, na Vela. No coração dele está a Nebulosa de Carina, uma nuvem de gás que dá para ver a olho nu num céu bem escuro.',
      'As patas de trás descem pelas estrelas da Mosca, e algumas delas também são da Ema: as mesmas estrelas podem pertencer a desenhos diferentes, até dentro de uma mesma cultura. E as duas figuras se tocam de propósito: os Guarani contam que é a cauda do Veado que segura a cabeça da Ema.',
      'O Veado é a constelação do outono. Ele aparece nas noites da passagem do ara pyau, o tempo novo, de fartura, para o ara ymã, o tempo velho, de recolhimento antes do inverno. É sinal de viajar menos, caçar só o necessário e passar mais tempo nos cantos, nas rezas e ouvindo os mais velhos. Para os Mbyá, o Guaxu é um exemplo de como viver: sem exagero, escutando antes de agir, no tempo certo.'
    ],
    fontes: ['fiocruz10', 'fiocruz3', 'stellarium']
  },
  joykexo: {
    nome: 'Joykexo', nativo: 'Joykexo', outros: null, apelido: 'a linda mulher',
    povo: 'Guarani Mbyá',
    linhas: [[25930, 26311, 26727]],
    principais: ['tresMarias'],
    estacao: null,
    texto: [
      'A Joykexo são as três estrelas em fila que aqui a gente chama de Três Marias, no meio de Órion. Para os Guarani Mbyá, elas são uma mulher, a "linda mulher". No céu indígena, ela é uma constelação pequena só dela e, ao mesmo tempo, fica bem no joelho do Homem Velho.',
      'A Joykexo representa a fertilidade: está ligada ao plantio e a tudo que renasce, e une o mundo de quem está vivo ao mundo dos antepassados. Como as três estrelas nascem quase exatamente no ponto leste e se põem no ponto oeste, também servem para se orientar.'
    ],
    fontes: ['fiocruz10', 'stellarium']
  },
  eixu: {
    nome: 'Eixu', nativo: 'Eixu', outros: null, apelido: 'o vespeiro',
    povo: 'Guarani Mbyá',
    linhas: [[17847, 17702, 17608, 17573], [17702, 17499], [17573, 17531], [17573, 17579]],
    principais: ['pleiades'],
    estacao: null,
    texto: [
      'As Plêiades, aquele montinho de estrelas azuladas perto do Touro, são o Eixu, o vespeiro: um ninho de vespas no céu. É uma das pequenas constelações dos Guarani Mbyá, ligada às histórias da criação do mundo e ao ciclo da roça.',
      'No desenho do Homem Velho, o mesmo grupinho de estrelas é a ponta do penacho que ele usa na cabeça. Quando o Eixu, a Queixada da Anta e o Homem Velho começam a nascer no início da noite, em novembro, é sinal de que a estação das chuvas está perto.'
    ],
    fontes: ['fiocruz10', 'apod', 'stellarium']
  },
  queixada: {
    nome: 'Queixada da Anta', nativo: 'Tapi\'i Rainhyka', outros: null, apelido: 'o maxilar da anta',
    povo: 'Guarani Mbyá',
    linhas: [[20205, 20455, 20889, 21421, 20894, 20205]],
    principais: ['hiades'],
    estacao: null,
    texto: [
      'O "V" de estrelas com a alaranjada Aldebarã, que os europeus chamam de Híades, é a Tapi\'i Rainhyka: a queixada, o osso do maxilar, de uma anta.',
      'Ela marca o começo da estação das chuvas, a hora de plantar o milho (avaxi), que é a base da comida e dos rituais guarani. Também é um símbolo da força dos antepassados, que protege a vida e mostra o caminho.',
      'As mesmas estrelas também formam a cabeça do Homem Velho. No céu indígena, um mesmo pedaço do céu pode guardar vários desenhos, como o Eixu e a Joykexo, logo ao lado.'
    ],
    fontes: ['fiocruz10', 'stellarium']
  }
};
