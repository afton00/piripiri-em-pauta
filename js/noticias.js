"use strict";

const categories = {
  cidade: "Cidade",
  cultura: "Cultura",
  esporte: "Esporte",
  educacao: "Educação",
  turismo: "Turismo"
};

const photoArchive = {
  "matriz-anos-1970": {
    file: "matriz-anos-1970.webp",
    alt: "Vista em preto e branco da Igreja Matriz de Nossa Senhora dos Remédios e da área em frente, nos anos 1970",
    shortCredit: "Piripiri, anos 1970 · Wikimedia Commons",
    credit: "Igreja Matriz de Nossa Senhora dos Remédios, anos 1970. Autoria desconhecida, CC0 conforme a ficha do Wikimedia Commons.",
    source: "https://commons.wikimedia.org/wiki/File:Imagem_da_Igreja_Matriz_nos_anos_1970.jpg",
    license: "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "centenario-1944": {
    file: "centenario-1944.webp",
    alt: "Vista do centro de Piripiri no centenário de 1944, com moradores na rua e a antiga Matriz ao fundo",
    shortCredit: "Piripiri, 1944 · Portal Piracuruca",
    credit: "Centro de Piripiri no centenário de 1944. Autoria da foto não identificada. Reprodução de Reinaldo Coutinho no Portal Piracuruca.",
    source: "https://portalpiracuruca.com/arquitetura-e-decoracao/o-casarao-do-padre-freitas-em-piripiri/"
  },
  "igreja-matriz": {
    file: "igreja-matriz.webp",
    alt: "Fachada da Igreja Matriz de Nossa Senhora dos Remédios em julho de 2007",
    shortCredit: "Piripiri, 2007 · SirEdimon",
    credit: "Igreja Matriz de Nossa Senhora dos Remédios, 2007. SirEdimon, CC BY-SA 4.0.",
    source: "https://commons.wikimedia.org/wiki/File:Igreja_Matriz_Nossa_Senhora_Dos_Rem%C3%A9dios.jpg",
    license: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  capela: {
    file: "capela.webp",
    alt: "Fachada da Capela de Nossa Senhora do Rosário em Piripiri com a inscrição de 1940",
    shortCredit: "Piripiri, 2018 · Academia de letras de CM",
    credit: "Capela de Nossa Senhora do Rosário, fotografada em 2018. Academia de letras de CM, CC BY-SA 4.0.",
    source: "https://commons.wikimedia.org/wiki/File:Patrim%C3%B4nio_hist%C3%B3rico_(Piripiri).JPG",
    license: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  inauguracao: {
    file: "inauguracao.webp",
    alt: "Moradores reunidos diante da Estação Ferroviária de Piripiri na inauguração de 1937",
    shortCredit: "Piripiri, 1937 · Acervo NTE",
    credit: "Inauguração da estação, 1937. Foto de arquivo do NTE da 3ª Gerência Regional de Educação de Piripiri, reproduzida por Estações Ferroviárias do Brasil.",
    source: "https://www.estacoesferroviarias.com.br/ma-pi/piripiri.htm"
  },
  estacao: {
    file: "estacao.webp",
    alt: "Prédio restaurado da antiga Estação Ferroviária de Piripiri em 2014",
    shortCredit: "Piripiri, 2014 · Almanaque Lusofonista",
    credit: "Estação Ferroviária restaurada, 2014. Almanaque Lusofonista, domínio público.",
    source: "https://commons.wikimedia.org/wiki/File:EFCP_Piripiri_1935.JPG"
  },
  museu: {
    file: "museu.webp",
    alt: "Fachada do Museu de Perypery em 2014",
    shortCredit: "Piripiri, 2014 · Almanaque Lusofonista",
    credit: "Museu de Perypery, 2014. Almanaque Lusofonista, versão original em domínio público.",
    source: "https://commons.wikimedia.org/wiki/File:Museu_de_Peripiri.JPG"
  },
  caldeirao: {
    file: "caldeirao.webp",
    alt: "Margem do Açude Caldeirão em Piripiri em 2014",
    shortCredit: "Açude Caldeirão, 2014 · Panoramio",
    credit: "Açude Caldeirão, 2014. Açude Caldeirão Baln… / Panoramio, CC BY 3.0.",
    source: "https://commons.wikimedia.org/wiki/File:Piripiri_-_State_of_Piau%C3%AD,_Brazil_-_panoramio_(8).jpg",
    license: "https://creativecommons.org/licenses/by/3.0/"
  },
  matriz: {
    file: "matriz.webp",
    alt: "Vista da Praça da Matriz de Piripiri em 2018",
    shortCredit: "Piripiri, 2018 · Moacir Ximenes",
    credit: "Praça da Matriz, 2018. Moacir Ximenes, CC BY 3.0 Brasil.",
    source: "https://commons.wikimedia.org/wiki/File:P%C3%A7a_da_matriz_Piripiri.JPG",
    license: "https://creativecommons.org/licenses/by/3.0/br/"
  },
  "sete-cidades": {
    file: "sete-cidades.webp",
    alt: "Trilha entre formações rochosas no Parque Nacional de Sete Cidades em 2009",
    shortCredit: "Sete Cidades, 2009 · Artur Warchavchik",
    credit: "Parque Nacional de Sete Cidades, 2009. Artur Warchavchik, CC BY-SA 3.0.",
    source: "https://commons.wikimedia.org/wiki/File:Parque_Nacional_das_Sete_Cidades.jpg",
    license: "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  uespi: {
    file: "uespi.webp",
    alt: "Jardim e monumento da Praça da UESPI em Piripiri em 2013",
    shortCredit: "Piripiri, 2013 · Almanaque Lusofonista",
    credit: "Praça da UESPI, 2013. Almanaque Lusofonista, CC BY 3.0 Brasil.",
    source: "https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_da_UESPi_em_Piripiri.JPG",
    license: "https://creativecommons.org/licenses/by/3.0/br/"
  }
};

const newsStories = [
  {
    id: "igreja-matriz",
    category: "cidade",
    title: "Como foi construída a Matriz de Piripiri",
    summary: "Da igreja de 1884 ao templo franciscano inaugurado em 1954, uma história que passa pela Praça da Bandeira.",
    date: "2026-12-06",
    photo: "matriz-anos-1970",
    detailPhoto: "igreja-matriz",
    related: ["praca-da-bandeira", "roteiro-centro", "museu"],
    body: [
      "Quem olha para as duas torres da Igreja Matriz da Praça da Bandeira vê um templo inaugurado em 1954. A história do lugar, porém, vem do século XIX, quando a povoação de Piripiri começou a se organizar em torno das primeiras capelas.",
      { heading: "Das capelas à primeira Matriz" },
      "Em 1864, foi criada a Paróquia de Nossa Senhora dos Remédios. Segundo o memorialista Evonaldo Andrade, em 1882 já havia registro de uma obra para ampliar o espaço destinado aos fiéis. Naquele ano, a Câmara pediu recursos para a construção. A primeira Matriz foi entregue em 1884.",
      { heading: "Um novo templo no mesmo lugar" },
      "Em janeiro de 1953, o franciscano Frei Eraldo Stuke assumiu a paróquia. A demolição da antiga Matriz começou em junho daquele ano. No mesmo terreno, os franciscanos ergueram o templo que se vê hoje, com trabalho e contribuição da comunidade de Piripiri.",
      "O Almanaque de Piripiri registra que a nova igreja foi inaugurada em 13 de março de 1954, com um batizado. A fotografia da década de 1970 mostra a fachada de duas torres e o espaço aberto diante dela, onde a praça continuou a reunir moradores.",
      { heading: "O entorno da Matriz" },
      "A Praça da Bandeira fica em frente à igreja e é um bom ponto de partida para reconhecer os lugares ligados à história do centro. A Capela de Nossa Senhora do Rosário e o Museu de Perypery ajudam a entender o período anterior à construção do templo atual. A antiga estação ferroviária, no outro trecho do roteiro, conta a expansão da cidade para além da praça."
    ],
    references: [
      { label: "Evonaldo Andrade, Piripiri de Antanho: as festas religiosas", url: "https://piripiricultural.com.br/piri2/" },
      { label: "Coleção Piripiri — Piauí, registro sobre a construção franciscana", url: "https://www.flickr.com/photos/lucasbra/albums/72157627857921325/" },
      { label: "Histórico da paróquia de Nossa Senhora dos Remédios", url: "https://piripiridiocese.blogspot.com/p/historico-da-diocese-de-piripiri-pi_6.html" }
    ]
  },
  {
    id: "praca-da-bandeira",
    category: "cultura",
    title: "Praça da Bandeira, lugar de encontro",
    summary: "O centenário de 1944 e as festas populares mostram como a praça faz parte da vida de Piripiri.",
    date: "2026-12-06",
    photo: "matriz",
    highlightPhoto: "centenario-1944",
    related: ["igreja-matriz", "roteiro-centro", "museu"],
    body: [
      "A Praça da Bandeira fica em frente à Igreja Matriz de Nossa Senhora dos Remédios. Nas fotografias antigas, ela ajuda a localizar o centro de Piripiri e a entender como casas, escolas e a igreja se distribuíam pelo entorno.",
      "O registro do centenário de 1944, reproduzido por Reinaldo Coutinho, mostra a antiga Matriz ao fundo. À esquerda aparece a casa que pertenceu ao Padre Freitas. O casarão foi demolido no início dos anos 1980. Na fotografia, ele ainda faz parte do conjunto de edifícios em torno da praça.",
      "Uma pesquisa da UFPI também situa o Ginásio José Narciso da Rocha Filho, em sua primeira sede, diante da Praça da Bandeira e perto do Grupo Escolar Padre Freitas. Os registros mostram que o lugar fazia parte do cotidiano de estudantes e moradores, além de receber comemorações.",
      "A praça segue como ponto de encontro. Em 2024, recebeu o corte do bolo dos 114 anos da cidade. Em junho de 2026, a prefeitura escolheu o local para a programação da Piripiri Junina, com quadrilhas e apresentações culturais. Ao comparar esses usos com a foto de 1944, vale observar como as celebrações continuam a ocupar o centro, mesmo depois das mudanças no casario."
    ],
    references: [
      { label: "O casarão do Padre Freitas e as fotografias de 1944", url: "https://portalpiracuruca.com/arquitetura-e-decoracao/o-casarao-do-padre-freitas-em-piripiri/" },
      { label: "Pesquisa da UFPI sobre o Ginásio José Narciso da Rocha Filho", url: "https://ufpi.br/images/arquivos_download/PPGED/PUBLICAES/Dissertaes/JULIANA%20ASSUNO%20OLIVEIRA%20Dissertao%20completa.pdf#page=47" },
      { label: "Aniversário de Piripiri na Praça da Bandeira em 2024", url: "https://www.piripiri.pi.gov.br/post/anivers%C3%A1rio-de-piripiri-tem-bolo-de-114-metros-na-pra%C3%A7a-da-bandeira" },
      { label: "Preparativos da Piripiri Junina 2026 na Praça da Bandeira", url: "https://www.piripiri.pi.gov.br/post/prefeitura-inicia-preparativos-para-a-piripiri-junina-2026-na-pra%C3%A7a-da-bandeira" }
    ]
  },
  {
    id: "roteiro-centro",
    category: "turismo",
    title: "Um roteiro pelo centro histórico",
    summary: "Da Praça da Bandeira à antiga estação, conheça a Capela do Rosário e o Museu de Perypery.",
    date: "2026-12-06",
    photo: "capela",
    highlightPhoto: "inauguracao",
    related: ["igreja-matriz", "praca-da-bandeira", "estacao"],
    body: [
      "Comece na Praça da Bandeira, em frente à Matriz. A fotografia da década de 1970 oferece um ponto de comparação com a igreja e o entorno que o visitante vê hoje.",
      { heading: "Capela de Nossa Senhora do Rosário" },
      "Siga para a Rua João de Freitas. A capela fica diante da escola Padre Freitas. Seu frontão traz o ano de 1940, referente ao prédio erguido no século XX. A capela guarda os restos mortais do fundador da cidade.",
      { heading: "Museu de Perypery" },
      "O museu fica na região central. O prédio já abrigou o Cine Éden e guarda registros da cidade, como fotos, documentos e objetos de uso cotidiano. O registro no Mapa da Cultura do Piauí identifica o conjunto do museu com o Memorial Expedito Rezende.",
      { heading: "Estação Ferroviária e Praça de Eventos" },
      "Termine o percurso na Praça de Eventos Arimatéa Sousa, na área da antiga estação. A imagem da inauguração de 1937 mostra o edifício cercado por moradores e ajuda a imaginar a chegada do trem à cidade.",
      "Para estender a visita para além do centro, inclua o Açude Caldeirão, no município, ou o Parque Nacional de Sete Cidades, entre Brasileira e Piracuruca."
    ],
    references: [
      { label: "História da Capela do Rosário e da Rua João de Freitas", url: "https://piripiricultural.com.br/piri2/historiando" },
      { label: "Museu de Perypery no Mapa da Cultura do Piauí", url: "https://www.mapadacultura.pi.gov.br/espaco/12/" },
      { label: "Histórico e fotos da Estação Ferroviária de Piripiri", url: "https://www.estacoesferroviarias.com.br/ma-pi/piripiri.htm" }
    ]
  },
  {
    id: "estacao",
    category: "cidade",
    title: "Quando o trem chegou a Piripiri",
    summary: "Uma fotografia da inauguração, em 1937, guarda a memória da estação que mudou o cotidiano da cidade.",
    date: "2026-12-06",
    photo: "estacao",
    highlightPhoto: "inauguracao",
    body: [
      "Em 1937, Piripiri recebeu uma estação da Estrada de Ferro Central do Piauí. Uma fotografia da inauguração mostra moradores reunidos diante do prédio. A imagem guarda um registro de como a chegada do trem mobilizou a cidade.",
      "Piripiri funcionou como ponta da linha até a década de 1950, quando os trilhos avançaram na direção de Campo Maior. Na época, a estação aproximava a cidade de outras paradas do norte do estado e fazia parte das rotas por onde circulavam passageiros e mercadorias.",
      "A foto de 2014 mostra a estação restaurada. Compará-la ao registro de 1937 ajuda a reconhecer o desenho do edifício e a observar mudanças no espaço ao redor. O acervo ao final do texto reúne outras imagens do prédio e do seu entorno."
    ],
    reference: {
      label: "Histórico e fotos da estação de Piripiri",
      url: "https://www.estacoesferroviarias.com.br/ma-pi/piripiri.htm"
    }
  },
  {
    id: "museu",
    category: "cultura",
    title: "As memórias do Museu de Perypery",
    summary: "No centro de Piripiri, um antigo prédio reúne fotografias e objetos que ajudam a contar a história do município.",
    date: "2026-12-05",
    photo: "museu",
    body: [
      "O prédio do Museu de Perypery já abrigou outras atividades da cidade. Antes de se tornar espaço de memória, foi conhecido como Cine Éden e também recebeu iniciativas de ensino e comércio.",
      "Seu acervo reúne fotografias, documentos e objetos do cotidiano. O antigo projetor de filmes faz parte dessa coleção e remete aos tempos em que o imóvel era usado como cinema.",
      "A fotografia de 2014 permite observar a fachada e a posição do casarão na rua. Para uma pesquisa escolar, ela pode servir de ponto de partida para comparar registros de diferentes épocas do centro."
    ],
    reference: { label: "Inventário do patrimônio cultural do Piauí", url: "https://crcfundacpiaui.wordpress.com/2017/01/04/museu-perypery/" }
  },
  {
    id: "caldeirao",
    category: "esporte",
    title: "Caminhada do Caldeirão",
    summary: "Uma foto de 2014 inspira um evento esportivo fictício à beira do açude de Piripiri.",
    date: "2026-12-04",
    photo: "caldeirao",
    body: [
      "Na agenda esportiva fictícia desta edição, a Caminhada do Caldeirão reúne moradores para um percurso leve de três quilômetros nas proximidades do açude. A fotografia de março de 2014, que mostra a vegetação à beira da água, inspira o evento.",
      "Na programação simulada, a concentração começa às 7h e a saída é às 7h30. O percurso inclui uma pausa de hidratação e um ponto de retorno mais curto para participantes que preferem caminhar menos.",
      "A programação faz parte do projeto acadêmico. Para uma visita real ao açude, consulte as condições de acesso e use apenas os caminhos abertos à circulação."
    ]
  },
  {
    id: "sete-cidades",
    category: "turismo",
    title: "Pelos caminhos de Sete Cidades",
    summary: "Uma foto de 2009 mostra as trilhas e formações rochosas do parque nacional na região de Piripiri.",
    date: "2026-12-03",
    photo: "sete-cidades",
    body: [
      "Uma trilha passa entre a vegetação e as formações de arenito na fotografia de Artur Warchavchik, feita em julho de 2009. O registro faz parte de uma série de imagens sobre o Parque Nacional de Sete Cidades, no norte do Piauí.",
      "O parque se estende pelos municípios de Brasileira e Piracuruca. Para quem parte de Piripiri, ele é uma opção de viagem pela região para conhecer formações rochosas de diferentes tamanhos e as paisagens ao redor.",
      "Na leitura de uma fotografia antiga, repare no caminho, na cobertura vegetal e nas formas do relevo. Essas marcas da paisagem ajudam a montar um roteiro de observação antes da visita."
    ],
    reference: { label: "Parque Nacional de Sete Cidades, ICMBio", url: "https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/unidade-de-conservacao/unidades-de-biomas/cerrado/lista-de-ucs/parna-de-sete-cidades" }
  },
  {
    id: "uespi",
    category: "educacao",
    title: "Uma aula de memória na praça da UESPI",
    summary: "Uma imagem de 2013 propõe um exercício de leitura da cidade para estudantes de Piripiri.",
    date: "2026-12-02",
    photo: "uespi",
    body: [
      "Uma fotografia da Praça Desembargadora Nídia Assunção, em Piripiri, mostra a área verde, os caminhos e o monumento do espaço em 2013. Que detalhes permaneceram desde então?",
      "Nesta proposta de atividade, cada turma pode localizar o ponto da fotografia, registrar o estado atual da praça e entrevistar alguém que frequenta o entorno. Uma legenda com autoria, data e local ajuda a organizar as descobertas.",
      "Depois da observação, a turma pode reunir o material em um painel. A comparação entre registros permite discutir como a cidade muda e por que vale a pena guardar fotos e documentos."
    ]
  }
];
