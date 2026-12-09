# Piripiri em Pauta

Projeto Final de Desenvolvimento Web Front-End do Grupo A. Portal local estático sobre a Igreja Matriz de Nossa Senhora dos Remédios, a Praça da Bandeira e o patrimônio de Piripiri, Piauí.

Consulte a [conferência das 13 páginas e das oito figuras do PDF](CONFERENCIA-PDF.md).

## Abrir o projeto

A partir da pasta que contém `index.html`, execute:

```sh
python -m http.server 3000
```

Abra [a página inicial](http://localhost:3000/index.html). O Bootstrap 5.3.3 é carregado por CDN antes de `css/custom.css`. A cópia local da mesma versão é carregada antes da CDN e mantém os componentes estilizados durante uma falha de rede.

## Estrutura e requisitos

| Página | Conteúdo |
| --- | --- |
| `index.html` | Carrossel de três reportagens, notícias por editoria, publicidade, previsão estática e publicação dinâmica de notícias |
| `article.html?id=igreja-matriz` | Exemplo de leitura com foto de capa, fontes, notícias relacionadas, publicidade e comentários |
| `about.html` | História e missão do portal, apresentação dos três autores, formulário de pauta e perguntas frequentes |

A [documentação oficial do Bootstrap](https://getbootstrap.com/docs/5.3/layout/grid/) descreve o grid de 12 colunas usado no rodapé.

O projeto utiliza as opções **1A** (painel lateral off-canvas), **2A** (grade uniforme), **3A e 3C** (carrossel com setas, rotação e indicadores) e **4B** (FAQ em acordeão). A estrutura e a grade usam CSS Grid. A navegação, o cabeçalho, os metadados e os cards usam Flexbox em seus alinhamentos internos. A grade mantém cards de tamanho uniforme e passa de uma para duas e três colunas conforme a tela. O painel lateral desliza da esquerda no celular, com fundo escurecido e comandos para fechar por X, toque fora ou Escape.

As interações estão em `js/script.js` e o conteúdo editorial está em `js/noticias.js`. Notícias, comentários, sugestões de pauta e a preferência de tema são armazenados neste navegador com `localStorage`. As sugestões não são enviadas a um servidor. O anúncio e a previsão são exemplos.

Para personalizar a entrega, troque os nomes, os contatos e os retratos ilustrativos dos três autores em `about.html` e os arquivos `img/autor-1.webp`, `img/autor-2.webp` e `img/autor-3.webp`.

## Hospedagem no GitHub Pages

1. Envie o conteúdo desta pasta para a raiz da branch `main` de um repositório público no GitHub.
2. No repositório, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch** e selecione `main` e `/(root)`.
3. Após o deploy, teste a URL exibida em **Settings → Pages**. Abra também um link direto de notícia e confira as imagens.
4. Na entrega do PDF, inclua a URL pública e o link do repositório ou o ZIP do código-fonte.

## Créditos das fotografias

As fotografias da cidade e da região foram convertidas para WebP e reduzidas quando necessário. A interface pode recortar as imagens no carrossel e nos cards. Os arquivos Creative Commons mantêm a licença da fonte. As imagens dos autores são retratos ilustrativos gerados para os perfis de exemplo.

| Arquivo | Data e crédito |
| --- | --- |
| `matriz-anos-1970.webp` | Matriz nos anos 1970. Autoria desconhecida. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Imagem_da_Igreja_Matriz_nos_anos_1970.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/) conforme a ficha. |
| `centenario-1944.webp` | Centro de Piripiri durante o centenário em 1944. Autoria não identificada, reprodução de Reinaldo Coutinho. [Portal Piracuruca](https://portalpiracuruca.com/arquitetura-e-decoracao/o-casarao-do-padre-freitas-em-piripiri/) |
| `inauguracao.webp` | Inauguração da estação em 1937. Acervo do NTE da 3ª Gerência Regional de Educação de Piripiri. [Estações Ferroviárias do Brasil](https://www.estacoesferroviarias.com.br/ma-pi/piripiri.htm) |
| `igreja-matriz.webp` | Matriz em 2007, SirEdimon. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Igreja_Matriz_Nossa_Senhora_Dos_Rem%C3%A9dios.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `sete-cidades.webp` | Parque Nacional de Sete Cidades em 2009, Artur Warchavchik. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Parque_Nacional_das_Sete_Cidades.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `uespi.webp` | Praça da UESPI em 2013, Almanaque Lusofonista. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_da_UESPi_em_Piripiri.JPG), [CC BY 3.0 Brasil](https://creativecommons.org/licenses/by/3.0/br/) |
| `estacao.webp` | Estação Ferroviária restaurada em 2014, Almanaque Lusofonista. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:EFCP_Piripiri_1935.JPG), domínio público. |
| `museu.webp` | Museu de Perypery em 2014, Almanaque Lusofonista. [Versão original](https://upload.wikimedia.org/wikipedia/commons/archive/3/3e/20201008224719%21Museu_de_Peripiri.JPG) em domínio público. |
| `caldeirao.webp` | Açude Caldeirão em 2014, Açude Caldeirão Baln… / Panoramio. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Piripiri_-_State_of_Piau%C3%AD,_Brazil_-_panoramio_(8).jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `matriz.webp` | Praça da Matriz em 2018, Moacir Ximenes. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:P%C3%A7a_da_matriz_Piripiri.JPG), [CC BY 3.0 Brasil](https://creativecommons.org/licenses/by/3.0/br/) |
| `capela.webp` | Capela do Rosário em 2018, Academia de letras de CM. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Patrim%C3%B4nio_hist%C3%B3rico_(Piripiri).JPG), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
