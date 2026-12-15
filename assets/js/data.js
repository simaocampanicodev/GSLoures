/* =========================================================
   GS LOURES · dados do site
   Fontes: ogol.com.br / zerozero.pt (plantel, jogos, tabela, títulos),
   Facebook oficial do clube (camisolas 26/27, parceiros, contactos),
   slbenfica.pt (parceria BEF Loures). Atualizado a 15/11/2026.
   Para atualizar resultados: mexe só em FIXTURES e TABLE.
   ========================================================= */
window.GSL = (() => {
  let UPDATED = "16/11/2026";

  const CLUB = {
    name: "Grupo Sportivo de Loures",
    short: "GS Loures",
    founded: "13 de agosto de 1913",
    president: "Fernando Paixão",
    vice: "Rui Gualdino",
    address: "Rua Professor Luís de Albuquerque, Lt 1, Loja 4, 2670 Loures",
    phone: "21 242 7925",
    phoneHref: "+351212427925",
    email: "gslouresclube1913@sapo.pt",
    ground: "Campo Conde Mendia",
    groundPlace: "Zambujal, Loures",
    facebook: "https://www.facebook.com/louresgs/",
    // Para o pedido de sócio chegar à secretaria sem abrir o email do visitante, cola aqui o endereço de um serviço de formulários
    // (ex.: https://formspree.io/f/xxxxxxx, associado a gslouresclube1913@sapo.pt). Vazio = abre o programa de email.
    formEndpoint: "",
    motto: "Novo rumo · Somos Sportivo",
  };

  /* ---------- loja: só as duas camisolas apresentadas pelo clube ---------- */
  const PRODUCTS = [
    {
      id: "principal-2627",
      name: "Camisola principal 26/27",
      cat: "Equipamento",
      tags: ["Nova", "Personalizável"],
      colors: [["Preto e amarelo", "linear-gradient(90deg,#12131a 50%,#f7c51a 50%)"]],
      sizes: ["S", "M", "L", "XL", "XXL"],
      img: ["assets/img/loja/principal-2627.jpg", "assets/img/fotos/foco-principal.jpg", "assets/img/loja/duo-2627.jpg"],
      desc: "A camisola bipartida da época 26/27: metade preta com o monograma GSL em relevo, metade amarela, selo dos 113 anos ao peito. Homenageia Rafael Sérgio Vieira, que ajudou a fundar o clube e escolheu o nome e as cores em 1913.",
      specs: [["Marca", "Playoff"], ["Época", "2026/27"], ["Detalhes", "Monograma GSL em relevo, selo 113, punhos e gola em amarelo"], ["Tamanhos", "S a XXL (confirmar tamanhos de criança na secretaria)"]],
      perso: true,
    },
    {
      id: "alternativa-2627",
      name: "Camisola alternativa 26/27",
      cat: "Equipamento",
      tags: ["Nova", "Personalizável"],
      colors: [["Roxo e dourado", "#5b2a8c"]],
      sizes: ["S", "M", "L", "XL", "XXL"],
      img: ["assets/img/loja/alternativa-2627.jpg", "assets/img/fotos/foco-alternativa.jpg", "assets/img/loja/duo-2627.jpg"],
      desc: "Roxa com riscas douradas, uma homenagem à cidade de Loures: o concelho de 1886, a República proclamada um dia antes do resto do país em 1910 e o poder local depois do 25 de Abril.",
      specs: [["Marca", "Playoff"], ["Época", "2026/27"], ["Detalhes", "Riscas verticais douradas, monograma GSL em relevo, selo 113"], ["Tamanhos", "S a XXL (confirmar tamanhos de criança na secretaria)"]],
      perso: true,
    },
  ];
  const PRICE_LABEL = "Sob consulta";

  /* ---------- plantel sénior 26/27 (ogol) ---------- */
  const SQUAD = [
    ["Guarda-redes", [["Bruno Santos", 25], ["Edson Fonseca", 25], ["Renato Monteiro", 20]]],
    ["Defesas", [["João Oliveira", 24], ["António Ribeiro", 26], ["Rodrigo Baião", 25], ["Renato Mendes", 20], ["Martim Fonseca", 30], ["Gu Henrique", 30, "Brasil"], ["Leonardo Ruivo", 18], ["Pedro Além", 26], ["Miguel Rocha", 19], ["Martim Monteiro", 21]]],
    ["Médios", [["Henrique Costa", 25], ["Diogo Parra", 21], ["Vasco Garcia", 25], ["André Malvas", 25], ["José Simão", 28], ["Marco Espinha", 20]]],
    ["Avançados", [["Pedro João", 25], ["Marco Abreu", 24], ["Bruno Botas", 39], ["Daniel Semedo", 23], ["Wheverton Lima", 30, "Brasil"], ["Salvador Paixão", 21], ["Diogo Carvalho", 21]]],
  ];
  const ARRIVALS = { "Pedro João": "Sacavenense", "Marco Abreu": "Ericeirense", "Martim Monteiro": "Real SC", "André Malvas": "Ponte Frielas", "Gu Henrique": "Sacavenense" };
  const STAFF = [
    ["Nuno Carvalho", "Treinador principal"],
    ["Tiago Simão", "Treinador adjunto"],
    ["Nuno Simões", "Treinador adjunto"],
    ["Nuno Rebelo", "Treinador adjunto"],
    ["João Baranda", "Treinador de guarda-redes"],
    ["Nuno Alves", "Diretor desportivo"],
    ["David Duarte", "Coordenador da formação"],
  ];
  const BOARD = [["Fernando Paixão", "Presidente"], ["Rui Gualdino", "Vice-presidente"]];

  /* ---------- jogos 26/27 (h = casa, a = fora, s = resultado) ---------- */
  const L = "AF Lisboa 1.ª Divisão";
  const T = "Taça AF Lisboa";
  const FIXTURES = [
    ["2026-09-13", L, "J1", "GDS Cascais", "GS Loures", "0-0"],
    ["2026-09-20", L, "J2", "GS Loures", "1.º Dezembro B", "2-1"],
    ["2026-09-27", L, "J3", "Oriental", "GS Loures", "1-0"],
    ["2026-10-04", L, "J4", "GS Loures", "União Mucifalense", "3-1"],
    ["2026-10-11", L, "J5", "GS Loures", "Desp. O. Moscavide", "1-3"],
    ["2026-10-18", L, "J6", "Palmense", "GS Loures", "2-2"],
    ["2026-10-25", L, "J7", "GS Loures", "Lourinhanense", "1-1"],
    ["2026-11-01", L, "J8", "At. Povoense", "GS Loures", "3-2"],
    ["2026-11-08", L, "J9", "GS Loures", "Sacavenense", "0-2"],
    ["2026-11-15", L, "J10", "Ass. Murteirense", "GS Loures", "3-3"],
    ["2026-11-22", T, "1.ª eliminatória", "Leões Porto Salvo", "GS Loures", null, "14:30"],
    ["2026-11-29", L, "J11", "GS Loures", "Fut. Benfica", null, "15:00"],
    ["2026-12-13", L, "J12", "GD Vialonga", "GS Loures", null, "15:00"],
    ["2026-12-20", L, "J13", "GS Loures", "AD Oeiras", null, "15:00"],
    ["2027-01-10", L, "J14", "Ericeirense", "GS Loures", null, "15:30"],
    ["2027-01-17", L, "J15", "GS Loures", "Sp. Lourel", null, "15:30"],
    ["2027-01-24", L, "J16", "GS Loures", "GDS Cascais", null, "15:30"],
    ["2027-01-31", L, "J17", "1.º Dezembro B", "GS Loures", null, "15:00"],
    ["2027-02-14", L, "J18", "GS Loures", "Oriental", null, "15:30"],
    ["2027-02-21", L, "J19", "União Mucifalense", "GS Loures", null, "15:30"],
    ["2027-02-28", L, "J20", "Desp. O. Moscavide", "GS Loures", null, "15:30"],
    ["2027-03-07", L, "J21", "GS Loures", "Palmense", null, "15:30"],
    ["2027-03-14", L, "J22", "Lourinhanense", "GS Loures", null, "15:30"],
    ["2027-03-21", L, "J23", "GS Loures", "At. Povoense", null, "15:30"],
    ["2027-04-04", L, "J24", "Sacavenense", "GS Loures", null, "15:30"],
    ["2027-04-11", L, "J25", "GS Loures", "Ass. Murteirense", null, "16:00"],
    ["2027-04-18", L, "J26", "Fut. Benfica", "GS Loures", null, "16:00"],
    ["2027-04-25", L, "J27", "GS Loures", "GD Vialonga", null, "16:00"],
    ["2027-05-02", L, "J28", "AD Oeiras", "GS Loures", null, "16:00"],
    ["2027-05-09", L, "J29", "GS Loures", "Ericeirense", null, "17:00"],
    ["2027-05-16", L, "J30", "Sp. Lourel", "GS Loures", null, "17:00"],
  ].map(([date, comp, round, h, a, s, time]) => ({ date, comp, round, h, a, s, time }));

  /* ---------- classificação após a J10 (ogol, 15/11/2026) ---------- */
  // [equipa, pts, j, v, e, d, gm, gs]
  const TABLE = [
    ["Fut. Benfica", 23, 9, 7, 2, 0, 23, 11],
    ["Oriental", 21, 10, 6, 3, 1, 28, 10],
    ["Desp. O. Moscavide", 19, 10, 6, 1, 3, 18, 14],
    ["Sacavenense", 18, 9, 5, 3, 1, 25, 12],
    ["At. Povoense", 18, 10, 5, 3, 2, 17, 13],
    ["AD Oeiras", 16, 10, 4, 4, 2, 16, 13],
    ["GDS Cascais", 15, 10, 4, 3, 3, 17, 14],
    ["Lourinhanense", 15, 10, 4, 3, 3, 14, 11],
    ["Sp. Lourel", 12, 10, 3, 3, 4, 14, 18],
    ["Ass. Murteirense", 12, 9, 3, 3, 3, 16, 16],
    ["Ericeirense", 10, 10, 3, 1, 6, 16, 16],
    ["GS Loures", 10, 10, 2, 4, 4, 14, 17],
    ["União Mucifalense", 9, 10, 2, 3, 5, 18, 22],
    ["Palmense", 7, 10, 2, 1, 7, 9, 32],
    ["GD Vialonga", 5, 9, 1, 2, 6, 8, 21],
    ["1.º Dezembro B", 4, 10, 1, 1, 8, 7, 20],
  ];

  /* ---------- palmarés ---------- */
  const TITLES = [
    ["AF Lisboa 1.ª Divisão de Honra", "2000/01 · 2012/13", 2],
    ["Taça AF Lisboa", "2009/10", 1],
    ["Supertaça AF Lisboa", "2013", 1],
    ["AF Lisboa 2.ª Divisão", "1963/64 · 1974/75 · 1988/89 · 1993/94", 4],
    ["AF Lisboa 3.ª Divisão", "1961/62", 1],
    ["AF Lisboa III Divisão (extinta)", "1959/60", 1],
    ["Taça de Honra AF Lisboa 3.ª Divisão", "1989/90", 1],
  ];
  const YOUTH_TITLES = [
    ["II Divisão Nacional de Juniores A (sub-19)", "2014/15"],
    ["AF Lisboa Juniores A, 1.ª Divisão", "2006/07 · 2013/14"],
    ["AF Lisboa Juniores B, II Divisão", "2015/16"],
    ["AF Lisboa Juniores C1", "2014/15 · 2015/16"],
    ["AF Lisboa Juniores D, I Divisão", "2012/13"],
  ];
  const OTHER_TITLES = [
    ["Andebol: campeão nacional da 2.ª Divisão", "1986/87"],
    ["Ciclismo: campeão nacional de contrarrelógio (juniores)", "1993 · 1994"],
    ["Atletismo: campeão nacional da 3.ª Divisão de pista", "1990"],
  ];

  /* ---------- parceiros (painel oficial, fev. 2026) ---------- */
  const PARTNERS = [
    ["camara-municipal-loures", "Câmara Municipal de Loures", "Institucional", true],
    ["junta-freguesia-loures", "Junta de Freguesia de Loures", "Institucional", true],
    ["dinis-calcadas", "Dinis Calçadas", "Calçada"],
    ["rituale", "Restaurante Rituale", "Restauração"],
    ["xxl-burguer", "XXL Burguer", "Restauração"],
    ["seaworld-transitarios", "SeaWorld Transitários", "Logística"],
    ["tecnigas", "Técnigás", "Serviços técnicos"],
    ["gaulicar", "GauliCar", "Automóveis"],
    ["mercado-digital", "Mercado Digital", "Digital"],
    ["ti-carla", "Ti Carla", "Mercearia"],
    ["afonso-maria", "Afonso Maria Automóveis", "Automóveis"],
    ["bem-estar", "Pastelaria Bem Estar", "Pastelaria"],
    ["adega-do-lagareiro", "Adega do Lagareiro", "Restauração"],
    ["remax-siga", "RE/MAX Siga", "Imobiliária"],
    ["vitorio-filhos", "Vitório & Filhos", "Estores e janelas"],
    ["tiroguito", "TiróGuito", "Restauração"],
    ["packfilm", "packfilm", "Embalagem"],
    ["grupo-carnaval-m", "Grupo de Carnaval M", "Associação"],
    ["joao-manuel-pereira", "João Manuel Pereira", "Seguros Fidelidade"],
    ["serafim-ribeiro", "Serafim Ribeiro", "Parceiro"],
    ["mercado-da-carne", "Mercado da Carne", "Talho"],
  ];
  const SUPPLIER = ["Playoff", "Equipamentos desportivos desde 2023"];

  /* ---------- modalidades ---------- */
  const SPORTS = [
    { n: "01", t: "Futebol sénior", img: "assets/img/fotos/equipa.jpg", p: "A equipa principal joga a AF Lisboa 1.ª Divisão. A equipa B compete nas divisões distritais. Jogos em casa no Campo Conde Mendia.", tags: ["Seniores A", "Seniores B", "Walking football"] },
    { n: "02", t: "Formação e BEF Loures", img: "assets/img/fotos/benfica.jpg", p: "Desde julho de 2026, a Benfica Escola de Futebol de Loures recebe os mais novos (dos 3 anos aos sub-13). O GS Loures concentra-se nos Iniciados, Juvenis e Juniores.", tags: ["BEF Loures", "Iniciados", "Juvenis", "Juniores"] },
    { n: "03", t: "Futebol feminino", img: "assets/img/fotos/feminino.jpg", p: "Equipas femininas em crescimento, com treinos de observação na Murteira para atletas nascidas entre 2010 e 2015.", tags: ["Formação feminina", "Treinos na Murteira"] },
    { n: "04", id: "veteranos", t: "Veteranos", img: "assets/img/emblema.svg", contain: true, bg: "night", p: "A equipa dos antigos jogadores do clube. Quem já vestiu a camisola amarela e preta continua a jogar, a encontrar-se e a ser GS Loures, com os seus jogos na agenda semanal do clube.", tags: ["Ex-jogadores", "Jogos na agenda do clube"] },
    { n: "05", t: "Andebol", img: "assets/img/emblema.svg", contain: true, p: "Modalidade do clube desde 1978 e campeã nacional da 2.ª Divisão em 1986/87. Hoje com formação a jogar nos encontros do concelho.", tags: ["Formação", "Desde 1978"] },
  ];

  /* ---------- novo estádio (Complexo Desportivo Municipal de Loures, no Infantado) ----------
     Fontes: noticiaslx.pt (jul. 2025, abr. e out. 2026), O Local (entrevista a Fernando Paixão, nov. 2025), slbenfica.pt.
     Atualizar `status`, `when` e `updated` quando o clube ou a Câmara anunciarem a data. */
  const STADIUM = {
    updated: "16/11/2026",
    status: "Inauguração por anunciar",
    when: "Previsão da Câmara: novembro de 2026",
    invest: "6,4 M€",
    seats: "~1.500",
    stats: [["6,4 M€", "Investimento da Câmara de Loures"], ["~1.500", "Lugares na bancada coberta"], ["2", "Campos de futebol"], ["6", "Balneários de equipas"]],
    timeline: [
      ["Julho de 2025", "Primeira pedra", "A Câmara de Loures dá início à construção do novo complexo, no Infantado, com um investimento superior a 6,4 milhões de euros, depois do visto favorável do Tribunal de Contas."],
      ["26 de julho de 2026", "BEF Loures", "O GS Loures e o Benfica anunciam a Benfica Escola de Futebol de Loures. Arranca no Campo das Corredouras e deve mudar-se para o novo complexo a partir de outubro."],
      ["14 de outubro de 2026", "Água e inauguração", "A Câmara diz que vai inaugurar o estádio sem esperar pelo parecer da APA sobre a água reutilizada de Frielas, com uma solução temporária de abastecimento."],
      ["Em breve", "Inauguração", "Ainda não há data anunciada. Quando houver, aparece aqui e nas redes do clube."],
    ],
    features: ["Campo principal com bancada coberta para cerca de 1.500 espectadores", "Segundo campo de futebol", "6 balneários de equipas, 2 de árbitros e 2 para equipas técnicas", "Sala de musculação, salas de conferências e posto médico", "Controlo antidopagem e estacionamento", "Painéis solares e rega com água reutilizada"],
    // fotografias reais da obra e das cerimónias (imprensa local). Direitos dos autores: ver crédito de cada uma.
    photos: [
      { src: "assets/img/estadio/obra-pilares-bancada.webp", alt: "Pilares de betão da bancada do novo estádio, em construção", cap: "Os pilares da bancada, com a obra em curso", credit: "NoticiasLX, abril de 2026", url: "https://noticiaslx.pt/2026/04/15/loures-novo-complexo-desportivo-municipal-avanca-com-conclusao-prevista-para-novembro-de-2026/" },
      { src: "assets/img/estadio/primeira-pedra-cerimonia.jpg", alt: "Cerimónia de lançamento da primeira pedra do complexo, com um carrinho de mão e pedreiros ao fundo", cap: "Lançamento da primeira pedra, a 26 de julho de 2025", credit: "Olhares de Lisboa", url: "https://olharesdelisboa.pt/2025/07/sonho-da-construcao-do-novo-estadio-municipal-de-loures-passou-a-ser-realidade/" },
      { src: "assets/img/estadio/obra-responsaveis.webp", alt: "Responsáveis do projeto, de colete refletor, junto à placa da obra", cap: "Responsáveis no local da obra", credit: "NoticiasLX, abril de 2026", url: "https://noticiaslx.pt/2026/04/15/loures-novo-complexo-desportivo-municipal-avanca-com-conclusao-prevista-para-novembro-de-2026/" },
      { src: "assets/img/estadio/primeira-pedra-placa.webp", alt: "Placa do lançamento da primeira pedra com a imagem do projeto", cap: "A placa da primeira pedra, com o desenho do projeto", credit: "NoticiasLX, julho de 2025", url: "https://noticiaslx.pt/2025/07/26/complexo-desportivo-municipal-de-loures/" },
    ],
    sources: [["noticiaslx.pt", "https://noticiaslx.pt/2026/10/18/estadio-municipal-de-loures/"], ["O Local, entrevista a Fernando Paixão", "https://localnoticias.pt/fernando-paixao-novo-estadio-do-gs-loures-sera-um-marco-na-historia-do-clube/"], ["SL Benfica, parceria BEF Loures", "https://www.slbenfica.pt/pt-pt/agora/noticias/2026/07/26/futebol-formacao-benfica-e-gs-loures-unem-se-para-transformar-a-formacao-no-concelho"]],
  };

  const HISTORY = [
    ["1913", "Fundação", "A 13 de agosto, cerca de 35 pessoas reúnem-se em casa de António Feliciano Bastos e fundam o clube. Rafael Sérgio Vieira escolhe o nome e as cores: camisola amarela, calção branco e meias pretas com riscas amarelas."],
    ["1910s", "O primeiro adversário de peso", "Com Rafael Sérgio Vieira a capitão e treinador, o Loures vence o Sporting por 3-1 num jogo amigável."],
    ["1950s", "Mais modalidades", "Depois de um período calmo entre as duas guerras, o clube cresce e abre secções de ciclismo, atletismo, ténis de mesa e hóquei em patins."],
    ["1978", "Nasce o andebol", "O andebol junta-se ao futebol e chega a campeão nacional da 2.ª Divisão em 1986/87."],
    ["2000/01", "Divisão de Honra", "Primeiro título da 1.ª Divisão de Honra da AF Lisboa. O segundo chega em 2012/13, com a Supertaça de 2013."],
    ["2013/14", "Campeonato Nacional", "Estreia no Campeonato Nacional de Seniores (Série G)."],
    ["2025", "A obra do novo estádio", "Começa a construção do Complexo Desportivo Municipal de Loures, no Infantado, que o clube vai gerir e que será a sua casa nova."],
    ["2026", "Novo rumo", "Parceria com o Benfica para a BEF Loures, 113.º aniversário e a camisola bipartida que homenageia o fundador."],
  ];

  /* ---------- fotografias (Facebook oficial do clube) ---------- */
  const PHOTOS = {
    seniores: "assets/img/fotos/seniores.jpg",
    celebracao: "assets/img/fotos/celebracao.jpg",
    equipa: "assets/img/fotos/equipa.jpg",
    equipa2: "assets/img/fotos/equipa-b.jpg",
    jovens: "assets/img/fotos/formacao.jpg",
    feminino: "assets/img/fotos/feminino.jpg",
    gala: "assets/img/fotos/gala.jpg",
    galaSala: "assets/img/fotos/gala-sala.jpg",
    camisolaGala: "assets/img/fotos/camisola-gala.jpg",
    benfica: "assets/img/fotos/benfica.jpg",
  };

  /* dados atualizados automaticamente (tools/atualizar-dados.mjs escreve assets/js/live.js).
     Se o ficheiro existir e estiver completo, passa por cima dos dados acima; se falhar, ficam os de cima. */
  const LIVE = window.GSL_LIVE;
  if (LIVE && LIVE.fixtures && LIVE.fixtures.length > 20 && LIVE.squad && LIVE.squad.length && LIVE.table && LIVE.table.length > 10) {
    SQUAD.splice(0, SQUAD.length, ...LIVE.squad);
    FIXTURES.splice(0, FIXTURES.length, ...LIVE.fixtures);
    TABLE.splice(0, TABLE.length, ...LIVE.table);
    if (LIVE.staff && LIVE.staff.length) STAFF.splice(0, STAFF.length, ...LIVE.staff);
    if (LIVE.president) CLUB.president = LIVE.president;
    if (LIVE.updated) UPDATED = LIVE.updated;
  }

  return { UPDATED, STADIUM, CLUB, PRODUCTS, PRICE_LABEL, SQUAD, ARRIVALS, STAFF, BOARD, FIXTURES, TABLE, TITLES, YOUTH_TITLES, OTHER_TITLES, PARTNERS, SUPPLIER, SPORTS, HISTORY, PHOTOS };
})();
