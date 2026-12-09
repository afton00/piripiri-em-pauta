# Conferência do Projeto Final de IPW

Portal **Piripiri em Pauta**, Grupo A. Disciplina de Desenvolvimento Web Front-End, professor Maykol Sampaio.

## Requisitos por página do PDF

🟢 indica um requisito técnico da seção 4 conferido no portal.

| Página | Requisito do enunciado | Implementação |
| --- | --- | --- |
| 1 | Portal local com conteúdo estático, notícias, pontos turísticos, eventos culturais e esportivos e comércio regional | As três páginas usam textos e imagens locais. A edição inclui Matriz, Praça da Bandeira, roteiro pelo centro, Piripiri Junina, um evento esportivo identificado como fictício e dois anúncios ilustrativos. |
| 2–3 | Identidade visual e responsividade com o framework atribuído ao grupo | O Grupo A usa Bootstrap 5.3.3. O rodapé usa o grid de 12 colunas do framework. A estrutura editorial usa CSS Grid de 12 trilhas, com nove para as notícias e três para a lateral no desktop. Os componentes e formulários também usam classes do Bootstrap. |
| 3 | Vanilla JS nas seis interações e hospedagem no GitHub Pages | As interações usam APIs do DOM em `js/script.js`. A publicação depende de acesso para criar e configurar o repositório público do Grupo A. |
| 4 | Três páginas interligadas e pastas `css/`, `js/` e `img/` | O menu, o rodapé e as manchetes interligam `index.html`, `article.html` e `about.html`. Os caminhos internos são relativos. |
| 4 | Cabeçalho com logotipo, menu e tema | Os três cabeçalhos têm a marca, o seletor de tema, a busca e o menu de editorias. |
| 4 | Carrossel, grade com miniaturas 16:9 e coluna lateral | A inicial começa com três reportagens em destaque, seguidas de cards uniformes e uma lateral de publicidade, previsão estática e formulário. Em telas pequenas os blocos aparecem em sequência vertical. |
| 4 | Formulário para adicionar notícias em tempo real e rodapé institucional | O leitor informa nome, título, editoria e conteúdo. Publicar insere a notícia e abre a possibilidade de remover o último item. O rodapé traz links rápidos e direitos autorais. |
| 5 | Abrir a notícia selecionada e apresentar a matéria completa | Cada card e cada destaque leva a `article.html?id=…`. A página exibe editoria, título, subtítulo, autoria, data, capa 16:9, crédito da foto e corpo da notícia. As capas têm resolução de até 1.800 pixels de largura. |
| 5 | Notícias relacionadas, anúncios e comentários | As relacionadas e os anúncios ocupam a coluna direita no desktop. Os comentários apresentam nome, iniciais, texto e data e permitem remover o último comentário da matéria. |
| 6 | História institucional, missão, linha editorial, grupo, framework e foto | A página Sobre identifica o Grupo A, o Bootstrap e a disciplina, com foto do centro de Piripiri de 1944. |
| 6 | Fotos, biografias, tecnologias e contatos dos três autores | A página inclui três perfis com retratos ilustrativos, resumo da função, tecnologias e links substituíveis. Os dados reais dos integrantes ainda precisam ser informados. |
| 6 | Formulário para sugerir pauta, com validação em JavaScript | O formulário valida nome, e-mail, assunto e sugestão e exibe o resultado. O registro fica no navegador, como parte da simulação estática. |
| 7 | Categoria 01, escolher um menu mobile | **1A.** O botão hambúrguer abre um painel que desliza da esquerda e sobrepõe parte da página. O X, a área escurecida e Escape fecham o painel e devolvem o foco ao botão. |
| 8 | Categoria 02, escolher um layout de notícias | **2A.** Grade uniforme com três colunas no desktop e imagens 16:9. A grade usa três trilhas de largura igual com CSS Grid e linhas de mesma altura. Em telas intermediárias são duas colunas, em retrato no celular é uma. |
| 9 | Categoria 03, escolher um estilo de carrossel | **3A e 3C.** O visitante navega pelas setas, pelas teclas de direção ou pelos indicadores. A rotação automática usa `setInterval()`, com pausa e respeito à preferência de movimento reduzido. |
| 10 | Categoria 04, escolher pelo menos um componente extra | **4B.** O acordeão da página Sobre responde a dúvidas sobre pautas, publicidade e contato com a redação. Abre e fecha com Vanilla JS e atualiza `aria-expanded`. |
| 10 | 🟢 Bootstrap por CDN seguido de `css/custom.css`, temas, contraste e media queries | As três páginas carregam os estilos na ordem indicada. A cópia local do Bootstrap cobre falhas da CDN. `custom.css` controla contraste, foco, temas e responsividade. |
| 10–11 | 🟢 Meta tags e HTML semântico | As três páginas incluem `viewport` e `theme-color`, além de `header`, `nav`, `main` e `footer`. Seções, artigos e barras laterais aparecem com `section`, `article` e `aside` conforme a função. |
| 11 | 🟢 Grid para estruturar e Flexbox para alinhar | CSS Grid organiza a página inicial, a leitura, a página Sobre e os cards. Flexbox alinha cabeçalhos, menus, metadados e o conteúdo interno dos cards. |
| 11 | 🟢 Celular em retrato | Uma coluna, menu recolhido, sidebar depois do conteúdo, rodapé empilhado e controles de toque com altura mínima de 44 px nos elementos principais. |
| 11 | 🟢 Celular em paisagem e tablet | Duas colunas na grade intermediária e destaque com altura reduzida em paisagem. Tablets de toque até 1.366 px também usam duas colunas. |
| 11 | 🟢 Desktop, notebook e TV | A partir de 1.024 px, a navegação fica horizontal. No cenário de desktop, a grade tem três colunas e sidebar à direita. O conteúdo é centralizado e limitado a 1.200 px, com um ajuste até 1.280 px e estados de hover para ponteiros precisos. |
| 11 | 🟢 Unidades relativas e imagens responsivas | Os estilos usam `fr`, `%`, `rem`, `em` e unidades de viewport. Imagens usam `max-width: 100%` e `height: auto`. Miniaturas usam `aspect-ratio: 16/9` com `object-fit: cover`. |
| 11–12 | 🟢 JS em arquivo externo no fim do `body` | Os três HTML carregam `js/noticias.js` e `js/script.js` antes de fechar o `body`. |
| 12 | 🟢 1. Menu responsivo | O JavaScript alterna a classe do menu com `classList.toggle()` e atualiza `aria-expanded`. |
| 12 | 🟢 2. Carrossel | O JavaScript muda `src`, texto da manchete, resumo, editoria, crédito e link a cada seleção. |
| 12 | 🟢 3. Filtro de editorias | O script percorre os cards com `querySelectorAll()` e alterna o atributo `hidden`. A busca pode ser combinada com o filtro. |
| 12 | 🟢 4. Notícias e comentários dinâmicos | A validação lê `.value`. Os itens são montados com `document.createElement()` e `appendChild()`. A remoção atua no último item e atualiza o armazenamento local. |
| 12 | 🟢 5. Feedback visual | Mensagens de erro e sucesso são inseridas pelo DOM abaixo dos formulários de publicação, comentário e pauta. |
| 12 | 🟢 6. Tema claro e escuro | O botão das três páginas alterna a classe do `body`, as variáveis por tema e a meta `theme-color`. A escolha é recuperada ao mudar de página. |
| 12–13 | Publicação estática e entrega digital | O ZIP contém os três HTML e as pastas pedidas na raiz. O [README](README.md#hospedagem-no-github-pages) explica como habilitar Pages. A URL pública continua pendente. |

## Conferência das oito figuras

| Figura | Aplicação no portal |
| --- | --- |
| 1. Exemplo de portal | Cabeçalho editorial com busca e tema, destaque da Matriz, editorias locais, previsão e anúncios na lateral, publicação em tempo real e rodapé. |
| 2. Página inicial | Hero 16:9 em desktop, grade e lateral separadas, largura limitada e uma coluna no celular, com miniatura ao lado do texto. A grade revela os cards restantes ao rolar no celular, com botão alternativo. |
| 3. Página de leitura | Duas colunas próximas de 70/30 em desktop, sidebar fixa durante a rolagem em telas altas, capa legendada, comentários com data e dois anúncios. No celular a leitura vem antes das relacionadas e dos comentários. |
| 4. Página Sobre | História e foto institucional, perfis dos autores, formulário de pauta, publicidade e acordeão na lateral. Os blocos se empilham em tela pequena. |
| 5. Menu mobile | A primeira opção da figura, painel lateral (off-canvas), é a escolhida. |
| 6. Grade | A primeira opção da figura, grade uniforme de três colunas, é a escolhida. |
| 7. Carrossel | Setas laterais no desktop, texto sobre a foto, indicadores clicáveis e controle da rotação. |
| 8. Componente extra | A opção central da figura, acordeão de perguntas frequentes, funciona na página Sobre. |

O portal segue as escolhas **1A, 2A, 3A com 3C e 4B** previstas nas categorias. As fotos de arquivo de 1937, 1944 e dos anos 1970, os créditos e as fontes das matérias aparecem no site.

## Verificação da entrega

O portal foi executado no Chromium nos três layouts. Os testes cobriram as três páginas entre 320 e 1.920 px, incluindo celular em retrato e paisagem, tablet com toque e desktop. Também foram conferidos os controles do carrossel, a busca sem acentos, os filtros, a publicação e a remoção de itens, os formulários e o acordeão. A verificação automatizada com axe-core passou nas três páginas nos temas claro e escuro, com a CDN bloqueada para testar a cópia local do Bootstrap.

Na versão com a opção 1A, o painel foi testado nas três páginas com teclado, botão de fechar, toque no fundo e seleção de editorias. A auditoria automatizada também passou com o painel aberto nos dois temas. A largura e a altura dos cards foram comparadas em quatro larguras de desktop (1.024, 1.280, 1.440 e 1.920 px).
