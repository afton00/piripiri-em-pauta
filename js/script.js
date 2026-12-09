"use strict";

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
const params = new URLSearchParams(window.location.search);
const NEWS_KEY = "piripiri-noticias";
const DEFAULT_PHOTO = photoArchive.estacao;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function saveStorage(key, value, feedback) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    if (feedback) showFeedback(feedback, "Não foi possível salvar neste navegador.", "error");
    return false;
  }
}

function showFeedback(feedback, message, state) {
  feedback.textContent = message;
  feedback.dataset.state = state;
}

function readForm(form, feedback) {
  const fields = $$("input, select, textarea", form);
  for (const field of fields) field.removeAttribute("aria-invalid");
  const invalid = fields.find(field => !field.value.trim() || !field.validity.valid);
  if (invalid) {
    invalid.setAttribute("aria-invalid", "true");
    invalid.focus();
    const label = invalid.labels[0].textContent.toLowerCase();
    const message = invalid.validity.typeMismatch ? "Digite um endereço de e-mail válido."
      : invalid.validity.tooLong ? "Reduza o texto do campo " + label + "."
      : "Preencha o campo " + label + ".";
    showFeedback(feedback, message, "error");
    return null;
  }
  return Object.fromEntries(fields.map(field => [field.name, field.value.trim()]));
}

function articleHref(id) {
  return "./article.html?id=" + encodeURIComponent(id);
}

function photoFor(story) {
  return photoArchive[story.photo] || DEFAULT_PHOTO;
}

function photoImage(photo, lazy = true) {
  const img = element("img");
  img.src = "./img/" + photo.file;
  img.alt = photo.alt;
  if (lazy) img.loading = "lazy";
  return img;
}

function photoCredit(photo) {
  const link = element("a", photo.credit);
  link.href = photo.source;
  const credit = document.createDocumentFragment();
  credit.appendChild(link);
  if (photo.license) {
    const licenseLink = element("a", "Licença");
    licenseLink.href = photo.license;
    credit.append(" · ", licenseLink);
  }
  return credit;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  }).format(new Date(date + "T12:00:00Z"));
}

function timeStamp(date, className) {
  const time = element("time", formatDate(date), className);
  time.dateTime = date;
  return time;
}

const theme = $("#tema");

function setTheme(value) {
  const dark = value === "dark";
  document.documentElement.setAttribute("data-bs-theme", dark ? "dark" : "light");
  document.body.classList.toggle("tema-escuro", dark);
  theme.setAttribute("aria-pressed", String(dark));
  theme.setAttribute("aria-label", dark ? "Ativar tema claro" : "Ativar tema escuro");
  $("#tema-atual").textContent = dark ? "claro" : "escuro";
  $('meta[name="theme-color"]').content = dark ? "#1e1916" : "#f8f5ee";
}

setTheme(readStorage("piripiri-tema", "light"));
theme.addEventListener("click", () => {
  const next = document.body.classList.contains("tema-escuro") ? "light" : "dark";
  setTheme(next);
  saveStorage("piripiri-tema", next);
});

const menu = $("#menu");
const drawer = $("#menu-drawer");
const menuButton = $("#menu-toggle");
const closeMenuButton = $("#menu-close");
const desktopMenu = matchMedia("(min-width: 1024px)");
const pageOutsideMenu = $$(".skip-link, .utility-strip, .masthead, main, .site-footer");

function setMenu(open, restoreFocus = true) {
  const wasOpen = drawer.classList.contains("is-open");
  drawer.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
  menu.inert = !open && !desktopMenu.matches;
  for (const section of pageOutsideMenu) section.inert = open;

  if (open) {
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-labelledby", "drawer-title");
    closeMenuButton.focus();
  } else {
    drawer.removeAttribute("role");
    drawer.removeAttribute("aria-modal");
    drawer.removeAttribute("aria-labelledby");
    if (wasOpen && restoreFocus && !desktopMenu.matches) menuButton.focus();
  }
}

setMenu(false);
menuButton.addEventListener("click", () => setMenu(!drawer.classList.contains("is-open")));
closeMenuButton.addEventListener("click", () => setMenu(false));
$(".menu-backdrop", drawer).addEventListener("click", () => setMenu(false));
menu.addEventListener("click", event => {
  if (event.target.closest("a") && drawer.classList.contains("is-open")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (!drawer.classList.contains("is-open")) return;
  if (event.key === "Escape") {
    setMenu(false);
  } else if (event.key === "Tab") {
    const lastLink = $$("a[href]", menu).at(-1);
    const first = event.shiftKey ? lastLink : closeMenuButton;
    const last = event.shiftKey ? closeMenuButton : lastLink;
    if (document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
desktopMenu.addEventListener("change", () => {
  const closeWasFocused = document.activeElement === closeMenuButton;
  const linkWasFocused = menu.contains(document.activeElement);
  setMenu(false);
  if (desktopMenu.matches && closeWasFocused) $("a", menu).focus();
  if (!desktopMenu.matches && linkWasFocused) menuButton.focus();
});

if ($("#hero-image")) {
  const highlights = ["igreja-matriz", "praca-da-bandeira", "roteiro-centro"].map(id => newsStories.find(story => story.id === id));
  const hero = $("#destaques");
  const heroImage = $("#hero-image");
  const heroCredit = $("#hero-credit");
  const rotation = $("#hero-rotation");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let activeSlide = 0;
  let autoplay = !motion.matches;
  let hovered = false;
  let timer;

  const dots = highlights.map((story, index) => {
    const dot = element("button", undefined, "hero-dot");
    dot.type = "button";
    dot.setAttribute("aria-label", "Ver destaque " + (index + 1) + ": " + story.title);
    dot.addEventListener("click", () => selectSlide(index));
    $("#hero-dots").appendChild(dot);
    return dot;
  });

  function showSlide(index) {
    activeSlide = (index + highlights.length) % highlights.length;
    const story = highlights[activeSlide];
    const photo = photoArchive[story.highlightPhoto] || photoFor(story);
    heroImage.setAttribute("src", "./img/" + photo.file);
    heroImage.alt = photo.alt;
    hero.dataset.photo = story.highlightPhoto || story.photo;
    heroCredit.href = photo.source;
    heroCredit.textContent = photo.shortCredit;
    $("#hero-category").textContent = categories[story.category];
    $("#hero-title").textContent = story.title;
    $("#hero-summary").textContent = story.summary;
    $("#hero-link").href = articleHref(story.id);
    const position = String(activeSlide + 1).padStart(2, "0");
    const count = String(highlights.length).padStart(2, "0");
    $("#hero-count").textContent = position + " / " + count;
    $("#hero-count").setAttribute("aria-label", "Destaque " + (activeSlide + 1) + " de " + highlights.length);
    for (const [index, dot] of dots.entries()) {
      dot.setAttribute("aria-current", String(index === activeSlide));
    }
  }

  function syncRotation() {
    clearInterval(timer);
    const playing = autoplay && !hovered && !document.hidden;
    $("#hero-conteudo").setAttribute("aria-live", playing ? "off" : "polite");
    rotation.setAttribute("aria-label", autoplay ? "Pausar rotação automática" : "Iniciar rotação automática");
    $(".rotation-pause", rotation).toggleAttribute("hidden", !autoplay);
    $(".rotation-play", rotation).toggleAttribute("hidden", autoplay);
    if (playing) timer = setInterval(() => showSlide(activeSlide + 1), 9000);
  }

  function selectSlide(index) {
    autoplay = false;
    syncRotation();
    showSlide(index);
  }

  rotation.addEventListener("click", () => {
    autoplay = !autoplay;
    syncRotation();
  });
  hero.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse") return;
    hovered = true;
    syncRotation();
  });
  hero.addEventListener("pointerleave", () => {
    hovered = false;
    syncRotation();
  });
  hero.addEventListener("focusin", event => {
    if (event.target === rotation) return;
    autoplay = false;
    syncRotation();
  });
  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    autoplay = false;
    syncRotation();
  });
  document.addEventListener("visibilitychange", syncRotation);
  $("#hero-prev").addEventListener("click", () => selectSlide(activeSlide - 1));
  $("#hero-next").addEventListener("click", () => selectSlide(activeSlide + 1));
  hero.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      selectSlide(activeSlide + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  showSlide(0);
  syncRotation();
}

const newsGrid = $("#news-grid");

function normalizeSearch(text) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

function createNewsCard(story) {
  const article = element("article", undefined, "card news-card");
  article.dataset.category = story.category;
  article.dataset.id = story.id;
  const paragraphs = story.body.map(part => typeof part === "string" ? part : part.heading);
  article.dataset.search = normalizeSearch([
    story.title, story.summary, categories[story.category], story.author, photoFor(story).alt, ...paragraphs
  ].join(" "));
  const img = photoImage(photoArchive[story.highlightPhoto] || photoFor(story));
  article.appendChild(img);

  const body = element("div", undefined, "card-body");
  const title = element("h3");
  const link = element("a", story.title, "stretched-link");
  link.href = articleHref(story.id);
  title.appendChild(link);
  body.appendChild(element("p", categories[story.category], "category-label"));
  body.appendChild(title);
  body.appendChild(element("p", story.summary, "card-summary"));
  body.appendChild(timeStamp(story.date, "card-date"));
  article.appendChild(body);
  return article;
}

if (newsGrid) {
  const filters = $$("[data-filtro]");
  const links = $$("[data-editoria]");
  const newsForm = $("#publicacao");
  const newsFeedback = $("#publicacao-feedback");
  const removeNews = $("#remover-noticia");
  const searchField = $("#busca");
  const moreNews = $("#more-news");
  const compactFeed = matchMedia("(pointer: coarse) and (max-width: 767px) and (orientation: portrait)");
  const pageSize = 6;
  let feedLimit = pageSize;
  let query = (params.get("busca") || "").trim().slice(0, 100);
  let filter = "todas";
  searchField.value = query;

  function applyFilter(category) {
    filter = Object.hasOwn(categories, category) ? category : "todas";
    const searchTerms = normalizeSearch(query).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const article of $$(".news-card", newsGrid)) {
      const matchesCategory = filter === "todas" || article.dataset.category === filter;
      const matchesSearch = searchTerms.every(term => article.dataset.search.includes(term));
      const matches = matchesCategory && matchesSearch;
      if (matches) visible += 1;
      article.hidden = !matches || (compactFeed.matches && visible > feedLimit);
    }
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.filtro === filter));
    }
    const homeLink = $('.site-nav a[href="./index.html"]');
    if (filter === "todas" && !query) homeLink.setAttribute("aria-current", "page");
    else homeLink.removeAttribute("aria-current");
    for (const link of links) {
      if (link.dataset.editoria === filter) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    $("#news-empty").hidden = visible !== 0;
    moreNews.hidden = !compactFeed.matches || visible <= feedLimit;
    $("#news-empty").textContent = query ? "Nenhuma notícia encontrada." : "Nenhuma notícia nesta editoria.";
    $("#search-results").hidden = !query;
    if (query) {
      const count = visible === 1 ? "1 resultado" : visible + " resultados";
      $("#search-status").textContent = count + ' para “' + query + '”';
      $("#clear-search").href = filter === "todas" ? "./index.html#noticias" : "./index.html?editoria=" + filter + "#noticias";
    }
  }

  function changeFilter(category) {
    feedLimit = pageSize;
    applyFilter(category);
    const url = new URL(location.href);
    if (filter === "todas") url.searchParams.delete("editoria");
    else url.searchParams.set("editoria", filter);
    if (!query) url.searchParams.delete("busca");
    // Alguns navegadores limitam history.replaceState em páginas file://.
    try {
      history.replaceState(null, "", url);
    } catch {
      // A filtragem da grade continua disponível.
    }
  }

  const localNews = readStorage(NEWS_KEY, []);
  for (const story of [...localNews].reverse().concat(newsStories)) {
    newsGrid.appendChild(createNewsCard(story));
  }
  removeNews.hidden = localNews.length === 0;
  applyFilter(params.get("editoria"));

  function showMoreNews() {
    if (moreNews.hidden) return;
    feedLimit += pageSize;
    applyFilter(filter);
  }

  moreNews.addEventListener("click", showMoreNews);
  compactFeed.addEventListener("change", () => applyFilter(filter));
  if ("IntersectionObserver" in window) {
    const feedObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) showMoreNews();
    }, { rootMargin: "0px 0px 160px 0px" });
    feedObserver.observe(moreNews);
  }

  for (const button of filters) {
    button.addEventListener("click", () => changeFilter(button.dataset.filtro));
  }
  for (const link of links) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (drawer.classList.contains("is-open")) setMenu(false, false);
      changeFilter(link.dataset.editoria);
      $("#noticias").scrollIntoView();
      $("#news-heading").tabIndex = -1;
      $("#news-heading").focus({ preventScroll: true });
    });
  }

  newsForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = readForm(newsForm, newsFeedback);
    if (!fields) return;
    const story = {
      id: "local-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
      category: fields.editoria,
      title: fields.titulo,
      summary: fields.texto.length > 150 ? fields.texto.slice(0, 147) + "…" : fields.texto,
      body: fields.texto.split(/\n+/).filter(part => part.trim()),
      date: new Date().toISOString().slice(0, 10),
      author: fields.nome,
      photo: "estacao"
    };
    const saved = readStorage(NEWS_KEY, []);
    if (!saveStorage(NEWS_KEY, [...saved, story], newsFeedback)) return;
    const card = createNewsCard(story);
    newsGrid.insertBefore(card, newsGrid.firstChild);
    removeNews.hidden = false;
    query = "";
    searchField.value = "";
    changeFilter(filter === story.category ? filter : "todas");
    newsForm.reset();
    showFeedback(newsFeedback, "Notícia publicada na grade.", "success");
  });

  removeNews.addEventListener("click", () => {
    const saved = readStorage(NEWS_KEY, []);
    const last = saved.pop();
    if (!last || !saveStorage(NEWS_KEY, saved, newsFeedback)) return;
    $$(".news-card", newsGrid).find(card => card.dataset.id === last.id)?.remove();
    removeNews.hidden = saved.length === 0;
    if (removeNews.hidden) $("#noticia-autor").focus();
    applyFilter(filter);
    showFeedback(newsFeedback, "Última notícia removida.", "success");
  });
}

if ($("#reportagem")) {
  const id = params.get("id");
  const localNews = readStorage(NEWS_KEY, []);
  const story = id ? [...newsStories, ...localNews].find(item => item.id === id) : newsStories[0];
  if (story) {
    const photo = photoFor(story);
    const articleImage = $("#article-image");
    document.title = story.title + " | Piripiri em Pauta";
    $("#article-title").textContent = story.title;
    $("#article-crumb").textContent = categories[story.category];
    $("#article-category").textContent = categories[story.category];
    $("#article-summary").textContent = story.summary;
    $("#article-author").textContent = story.author || "Redação Piripiri em Pauta";
    $("#article-date").replaceWith(timeStamp(story.date));
    articleImage.src = "./img/" + photo.file;
    articleImage.alt = photo.alt;
    $("#article-photo-credit").replaceChildren(photoCredit(photo));
    $("#article-figure").hidden = false;
    for (const part of story.body) {
      $("#article-body").appendChild(typeof part === "string" ? element("p", part) : element("h2", part.heading));
    }
    const detailPhoto = story.detailPhoto || story.highlightPhoto;
    if (detailPhoto) {
      const historical = photoArchive[detailPhoto];
      const archiveFigure = element("figure", undefined, "archive-figure");
      const caption = element("figcaption");
      caption.appendChild(photoCredit(historical));
      archiveFigure.appendChild(photoImage(historical));
      archiveFigure.appendChild(caption);
      $("#article-body").appendChild(archiveFigure);
    }
    const references = story.references || (story.reference ? [story.reference] : []);
    if (references.length) {
      const sources = element("section", undefined, "article-reference");
      sources.appendChild(element("h2", "Fontes"));
      const list = element("ul");
      for (const reference of references) {
        const item = element("li");
        const link = element("a", reference.label);
        link.href = reference.url;
        item.appendChild(link);
        list.appendChild(item);
      }
      sources.appendChild(list);
      $("#article-body").appendChild(sources);
    }
    startComments(story.id);
  } else {
    document.title = "Notícia indisponível | Piripiri em Pauta";
    $("#article-title").textContent = "Notícia indisponível";
    $("#article-summary").textContent = "Volte à página inicial para consultar as notícias disponíveis.";
    $("#comentarios").hidden = true;
  }

  const related = newsStories.filter(item => item.id !== story?.id);
  const categoryMatches = related.filter(item => item.category === story?.category);
  const others = related.filter(item => item.category !== story?.category);
  const recommendations = story?.related
    ? story.related.map(id => newsStories.find(item => item.id === id))
    : [...categoryMatches, ...others].slice(0, 3);
  for (const item of recommendations) {
    const link = element("a", undefined, "related-story");
    link.href = articleHref(item.id);
    const image = photoImage(photoFor(item));
    image.alt = "";
    link.appendChild(image);
    link.appendChild(element("span", item.title));
    $("#related-list").appendChild(link);
  }
}

function startComments(storyId) {
  const form = $("#comentario");
  const list = $("#comment-list");
  const removeButton = $("#remover-comentario");
  const feedback = $("#comentario-feedback");
  const key = "piripiri-comentarios-" + storyId;

  function addComment(comment) {
    const item = element("li");
    const initials = comment.nome.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join("").toUpperCase();
    const avatar = element("span", initials, "comment-avatar");
    avatar.setAttribute("aria-hidden", "true");
    const body = element("div");
    const meta = element("div", undefined, "comment-meta");
    meta.appendChild(element("strong", comment.nome));
    if (comment.date) meta.appendChild(timeStamp(comment.date));
    body.appendChild(meta);
    body.appendChild(element("p", comment.texto));
    item.appendChild(avatar);
    item.appendChild(body);
    list.appendChild(item);
  }

  function updateCommentControls() {
    const hasComments = list.childElementCount > 0;
    $("#comment-empty").hidden = hasComments;
    removeButton.hidden = !hasComments;
  }

  function renderComments(comments) {
    list.replaceChildren();
    for (const comment of comments) addComment(comment);
    updateCommentControls();
  }

  renderComments(readStorage(key, []));
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) renderComments(readStorage(key, []));
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const fields = readForm(form, feedback);
    if (!fields) return;
    const comments = readStorage(key, []);
    const comment = { ...fields, date: new Date().toISOString().slice(0, 10) };
    if (!saveStorage(key, [...comments, comment], feedback)) return;
    renderComments([...comments, comment]);
    form.reset();
    showFeedback(feedback, "Comentário adicionado.", "success");
  });

  removeButton.addEventListener("click", () => {
    const comments = readStorage(key, []);
    if (!comments.length) return;
    const remaining = comments.slice(0, -1);
    if (!saveStorage(key, remaining, feedback)) return;
    list.lastElementChild?.remove();
    if (list.childElementCount !== remaining.length) renderComments(remaining);
    else updateCommentControls();
    if (removeButton.hidden) $("#comment-name").focus();
    showFeedback(feedback, "Último comentário removido.", "success");
  });
}

const contact = $("#contato-form");
if (contact) {
  const feedback = $("#contato-feedback");
  contact.addEventListener("submit", event => {
    event.preventDefault();
    const fields = readForm(contact, feedback);
    if (!fields) return;
    const key = "piripiri-pautas";
    const requests = readStorage(key, []);
    if (!saveStorage(key, [...requests, fields], feedback)) return;
    contact.reset();
    showFeedback(feedback, "Sugestão registrada neste navegador.", "success");
  });
}

const faqButtons = $$(".faq-button");
for (const button of faqButtons) {
  button.addEventListener("click", () => {
    const shouldOpen = button.getAttribute("aria-expanded") === "false";
    for (const trigger of faqButtons) {
      const open = trigger === button && shouldOpen;
      trigger.setAttribute("aria-expanded", String(open));
      document.getElementById(trigger.getAttribute("aria-controls")).hidden = !open;
      $("span", trigger).textContent = open ? "−" : "+";
    }
  });
}
