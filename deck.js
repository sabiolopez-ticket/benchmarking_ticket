const slides = [...document.querySelectorAll('.slide')];
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const position = document.querySelector('#position');
const menu = document.querySelector('#chapter-menu');
const menuToggle = document.querySelector('#toggle-menu');
const layout = menu.closest('.layout');
const workspace = layout.querySelector('.workspace');
const railToggle = menu.querySelector('#rail-toggle');
const railClose = menu.querySelector('#rail-close');
const backdrop = layout.querySelector('.nav-backdrop');
const mobileLayout = matchMedia('(max-width: 740px)');
const collapsePreference = 'benchmark-navigation-collapsed';
const chapterLinks = menu.querySelector('#chapter-links');
const presentationLink = menu.querySelector('#chapter-label a');
const menuLinks = [...chapterLinks.querySelectorAll('a')];
const disclosures = [...menu.querySelectorAll('.nav-disclosure')];
const detailBranches = [...chapterLinks.querySelectorAll('#nav-portfolio, #nav-futuro')].map(group => {
  const overviewLink = group.parentElement.querySelector(':scope > .nav-row > a');
  return {
    title: overviewLink.textContent.trim(),
    overview: document.getElementById(overviewLink.hash.slice(1)),
    pages: [...group.querySelectorAll('a')].map(link => document.getElementById(link.hash.slice(1))),
  };
});
const detailBranchByPage = new Map(
  detailBranches.flatMap(branch => branch.pages.map(page => [page, branch])),
);
const mainPages = slides.filter(slide => !detailBranchByPage.has(slide));
for (const branch of detailBranches) {
  const continuation = mainPages[mainPages.indexOf(branch.overview) + 1];
  branch.route = [branch.overview, ...branch.pages, continuation];
}
const search = document.querySelector('#search');
const query = document.querySelector('#query');
const searchPanel = document.querySelector('#search-results');
const resultList = searchPanel.querySelector('.search-list');
const searchCount = document.querySelector('#search-count');
const legacySlides = {
  '#executiva-escala': '#executiva-beneficios',
  '#executiva-escolhas': '#executiva',
  '#executiva-prioridades': '#executiva-experiencia',
  '#executiva-proposta': '#executiva',
  '#executiva-vt': '#executiva-mobilidade',
  '#executiva-forca': '#executiva-capacidade',
  '#executiva-pedido-diferencas': '#executiva-experiencia',
  '#executiva-design': '#executiva-experiencia',
  '#executiva-arquitetura': '#executiva-experiencia',
  '#executiva-ativacao': '#executiva-experiencia',
  '#executiva-pedido': '#executiva-experiencia',
  '#fontes': '#sobre-estudo',
  '#indice': '#capa',
  '#estrategia': '#executiva',
  '#propostas-de-valor': '#executiva',
  '#distribuicao-ofertas': '#executiva-portfolio',
  '#portfolio': '#executiva-capacidade',
  '#experiencia': '#experiencia-nao-logada',
  '#configuracoes-personalizacoes': '#experiencia-nao-logada',
  '#mapa-funcionalidades': '#comparativo-beneficios',
  '#operacao': '#comparativo-beneficios',
  '#portal-rh': '#comparativo-beneficios',
  '#pedidos': '#comparativo-beneficios',
  '#despesas': '#comparativo-despesas',
  '#rotinas-rh': '#comparativo-sistemas-rh',
  '#integracoes': '#comparativo-sistemas-rh',
  '#mobilidade': '#comparativo-mobilidade',
  '#vale-transporte': '#comparativo-mobilidade',
  '#estrategia-vt': '#comparativo-mobilidade',
  '#beneficiario': '#comparativo-beneficiario',
  '#autonomia': '#comparativo-beneficiario',
  '#posicionamento': '#executiva',
  '#orientacao-primeiro-pedido': '#experiencia-nao-logada',
};
for (const front of functionalMapData) {
  legacySlides['#mapa-funcionalidades/' + front.slug] = '#comparativo-' + front.slug;
}
let current = 0;

function setBranch(button, open) {
  button.setAttribute('aria-expanded', String(open));
  document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
  backdrop.hidden = !open;
  workspace.inert = open;
  if (open) railClose.focus();
}

function activeMenuItem() {
  const activeLink = menuLinks.findLast(link => link.hash === '#' + slides[current].id);
  const activeItem = activeLink.closest('li');
  const chapter = activeLink.closest('.nav-level-0 > li');
  const primaryLink = chapter.querySelector(':scope > .nav-row > a');
  for (const link of menuLinks) {
    if (link === activeLink) {
      link.setAttribute('aria-current', 'page');
    } else if (!mobileLayout.matches && layout.classList.contains('rail-collapsed') && link === primaryLink) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  return activeItem;
}

function revealCurrentSection() {
  const activeItem = activeMenuItem();
  for (const button of disclosures) {
    setBranch(button, button.closest('li').contains(activeItem));
  }
}

function setRailCollapsed(collapsed) {
  layout.classList.toggle('rail-collapsed', collapsed);
  presentationLink.tabIndex = collapsed && !mobileLayout.matches ? -1 : 0;
  railToggle.setAttribute('aria-expanded', String(!collapsed));
  const label = collapsed ? 'Expandir navegação' : 'Recolher navegação';
  railToggle.setAttribute('aria-label', label);
  railToggle.title = label;
  revealCurrentSection();
}

for (const button of disclosures) {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'false';
    for (const sibling of button.closest('ul').querySelectorAll(':scope > li > .nav-row > button')) {
      setBranch(sibling, sibling === button && open);
    }
  });
}

let railCollapsed = false;
try {
  railCollapsed = localStorage.getItem(collapsePreference) === 'true';
} catch {
  // The menu still works when storage is unavailable.
}
setRailCollapsed(railCollapsed);

railToggle.addEventListener('click', () => {
  railCollapsed = !railCollapsed;
  setRailCollapsed(railCollapsed);
  try {
    localStorage.setItem(collapsePreference, String(railCollapsed));
  } catch {
    // Keep the current preference for this visit.
  }
});

function closeMobileMenu() {
  setMenu(false);
  menuToggle.focus();
}

railClose.addEventListener('click', closeMobileMenu);
backdrop.addEventListener('click', closeMobileMenu);
mobileLayout.addEventListener('change', () => {
  setMenu(false);
  setRailCollapsed(railCollapsed);
});

menuToggle.addEventListener('click', () => {
  if (menu.classList.contains('is-open')) closeMobileMenu();
  else setMenu(true);
});
for (const link of [presentationLink, ...menuLinks]) {
  link.addEventListener('click', () => {
    const target = legacySlides[link.hash] ?? link.hash;
    if (target === '#' + slides[current].id && menu.classList.contains('is-open')) {
      setMenu(false);
      slides[current].querySelector('h1, h2').focus({ preventScroll: true });
    }
  });
}

function selectSlide(moveFocus) {
  const destination = legacySlides[location.hash];
  if (destination) history.replaceState(null, '', destination);
  const currentHash = location.hash;
  const target = slides.findIndex(slide => '#' + slide.id === currentHash);
  const previousSlide = slides[current];
  current = Math.max(0, target);
  const activeSlide = slides[current];
  for (const slide of slides) slide.hidden = slide !== activeSlide;
  if (previousSlide !== activeSlide && functionalMapPages.has(previousSlide.id)) {
    previousSlide.dispatchEvent(new Event('functional-map-leave'));
  }
  revealCurrentSection();
  setMenu(false);
  const branch = detailBranchByPage.get(activeSlide);
  position.textContent = branch
    ? (branch.pages.indexOf(activeSlide) + 1) + ' de ' + branch.pages.length + ' em ' + branch.title
    : (mainPages.indexOf(activeSlide) + 1) + ' de ' + mainPages.length;
  previous.disabled = !adjacentPage(activeSlide, -1);
  next.disabled = !adjacentPage(activeSlide, 1);
  if (moveFocus) {
    window.scrollTo(0, 0);
    activeSlide.querySelector('h1, h2').focus({ preventScroll: true });
  }
}

function adjacentPage(slide, offset) {
  const route = detailBranchByPage.get(slide)?.route ?? mainPages;
  return route[route.indexOf(slide) + offset];
}

function step(offset) {
  const target = adjacentPage(slides[current], offset);
  if (target) location.hash = target.id;
}

function createPageNavigation(slide) {
  const controls = document.createElement('nav');
  controls.className = 'page-navigation';
  controls.setAttribute('aria-label', 'Navegação no topo da página');

  for (const [offset, label] of [[-1, 'Página anterior'], [1, 'Próxima página']]) {
    const target = adjacentPage(slide, offset);
    if (!target) continue;
    const link = document.createElement('a');
    const title = target.querySelector('h1, h2').textContent.trim();
    link.href = '#' + target.id;
    link.title = label + ' — ' + title;
    link.setAttribute('aria-label', link.title);
    link.className = offset < 0 ? 'page-navigation-previous' : 'page-navigation-next';
    controls.append(link);
  }

  return controls;
}

slides.forEach(slide => {
  if (slide.classList.contains('experience-matrix-slide')) {
    slide.querySelector('.slide-header').append(createPageNavigation(slide));
  }
});

previous.addEventListener('click', () => step(-1));
next.addEventListener('click', () => step(1));
window.addEventListener('hashchange', () => selectSlide(true));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open') && searchPanel.hidden) {
    closeMobileMenu();
    return;
  }
  if (menu.classList.contains('is-open') || search.contains(event.target) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest('input, textarea, select, .table-wrap, .order-journey-canvas, [role="tablist"]')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    const portfolio = event.target.closest('.executive-portfolio-bands');
    if (portfolio && portfolio.scrollWidth > portfolio.clientWidth) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

function normalize(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

const searchAliases = {
  capa: 'capa inicio apresentacao indice',
  mercado: 'analise de mercado analise das solucoes de mercado',
  executiva: 'posicionamento promessa comercial campanha proposta valor panorama estrategico',
  'executiva-portfolio': 'distribuicao de ofertas quatro frentes portfolio',
  'executiva-capacidade': 'mapa capacidade estrategica forças estrelas cobertura autonomia integracao',
  'executiva-experiencia': 'experiencia design arquitetura interface navegacao cor hierarquia onboarding ativacao primeiro pedido digitado planilha',
  'experiencia-nao-logada': 'aquisicao site publico segmentacao autosservico compra online proposta comercial',
  'login-mfa-suporte': 'autenticacao login recuperacao de senha primeiro acesso mfa sso ajuda suporte home onboarding',
  'pedidos-beneficios': 'pedido recarga digitado planilha upload cobranca cpf entrega primeira via cartao',
  'jornada-de-pedido': 'jornada fluxo sequencia etapas pedido digitado planilha upload resumo pagamento cobranca',
  'abordagens-de-design': 'abordagens linguagem visual marca cor tipografia hierarquia tom de voz arquitetura informacao navegacao menu lateral superior',
  metodo: 'servico de benchmarking equipe de design pesquisa comparacao',
  'processo-benchmark': 'metodologia etapas fluxo backlog priorizacao escopo coleta entrega',
  'responsaveis-projeto': 'creditos autoria equipe designers tribo rh',
  'solicitar-benchmark': 'como solicitar pedido estudo especifico contato equipe de design tribo rh proximos passos prazo',
};
function sectionPath(link) {
  const path = [link];
  let group = link.closest('ul');
  while (group !== chapterLinks) {
    const parent = group.parentElement.querySelector(':scope > .nav-row > a');
    path.unshift(parent);
    group = parent.closest('ul');
  }
  return path;
}

function insertBreadcrumb(slide, [chapter, ...subsections]) {
  const breadcrumb = document.createElement('nav');
  breadcrumb.className = 'breadcrumb';
  breadcrumb.setAttribute('aria-label', 'Caminho da página');
  const list = document.createElement('ol');
  const path = chapter.hash === presentationLink.hash ? [chapter, ...subsections]
    : [presentationLink, chapter, ...subsections];
  for (const [index, item] of path.entries()) {
    const row = document.createElement('li');
    const currentPage = index === path.length - 1;
    const label = document.createElement(currentPage ? 'span' : 'a');
    if (currentPage) label.setAttribute('aria-current', 'page');
    else label.href = item.hash;
    label.textContent = item.textContent.trim();
    row.append(label);
    list.append(row);
  }
  breadcrumb.append(list);
  const header = slide.querySelector(':scope > .cover-content, :scope > .slide-header') ?? slide;
  if (!slide.matches('.chapter-cover, .experience-matrix-slide') && ['#capa', '#mercado', '#executiva-capa', '#futuro'].includes(chapter.hash)) {
    const row = document.createElement('div');
    row.className = 'breadcrumb-row';
    row.append(breadcrumb, createPageNavigation(slide));
    header.prepend(row);
  } else {
    header.prepend(breadcrumb);
  }
}

const searchIndex = slides.map(slide => {
  const heading = slide.querySelector('h1, h2').textContent.trim();
  const menuLink = menuLinks.findLast(link => link.hash === '#' + slide.id);
  const label = menuLink.textContent.trim();
  const path = sectionPath(menuLink);
  const context = path.length > 1 ? path.at(-2).textContent.trim()
    : slide.querySelector('.kicker')?.textContent.trim() ?? 'Apresentação';
  if (slide.id !== 'capa') insertBreadcrumb(slide, path);
  const passages = [...slide.querySelectorAll('.lead, .card, .study-brand, .study-questions .executive-finding, .value-landscape .executive-finding, .design-pattern-grid .executive-finding, .note, tbody tr, .chart li, .cover-note, .opportunity-section > p, .opportunity-section .executive-finding')]
    .map(part => {
      const segments = part.matches('tr, li') ? [...part.children] : [part];
      return segments.map(segment => segment.textContent).join(' ').replace(/\s+/g, ' ').trim();
    });
  const matrix = functionalMapPages.get(slide.id);
  const matrixTerms = matrix ? Object.entries(matrix.themes).flatMap(([theme, rows]) => [
    theme, ...rows.map(row => row.label),
  ]) : [];
  return {
    slide, heading, label, context,
    passages: [...passages, ...matrixTerms],
    title: normalize(heading + ' ' + label),
    aliases: normalize([searchAliases[slide.id] ?? '', ...matrixTerms].join(' ')),
    body: normalize([context, ...passages].join(' ')),
  };
});

function hasTerm(value, term) {
  return value.split(' ').some(word => word === term || (term.length >= 3 && word.startsWith(term)));
}

function findResults(value) {
  const phrase = normalize(value).replace(/\bvt\b/g, 'vale transporte');
  if (!phrase) return [];
  const terms = [...new Set(phrase.split(' '))];
  return searchIndex.flatMap(entry => {
    let score = entry.title.includes(phrase) ? 10 : 0;
    for (const term of terms) {
      if (hasTerm(entry.title, term)) score += 8;
      else if (hasTerm(entry.aliases, term)) score += 5;
      else if (hasTerm(entry.body, term)) score += 2;
      else return [];
    }
    return [{ entry, score }];
  }).sort((a, b) => b.score - a.score);
}

function closeSearch() {
  searchPanel.hidden = true;
  searchCount.textContent = '';
}

function openResult(entry) {
  query.value = '';
  closeSearch();
  if (location.hash === '#' + entry.slide.id) {
    entry.slide.querySelector('h1, h2').focus();
  } else {
    location.hash = entry.slide.id;
  }
}

function renderSearch() {
  const value = query.value.trim();
  resultList.replaceChildren();
  if (!value) {
    closeSearch();
    return;
  }
  const results = normalize(value).length >= 2 ? findResults(value) : [];
  const message = normalize(value).length < 2 ? 'Digite ao menos dois caracteres.'
    : results.length === 0 ? 'Nenhum resultado. Tente outro termo.'
    : results.length === 1 ? '1 resultado' : results.length + ' resultados';
  searchCount.textContent = message;
  searchPanel.hidden = false;
  if (!results.length) {
    const empty = document.createElement('li');
    empty.className = 'search-empty';
    empty.textContent = message;
    resultList.append(empty);
    return;
  }
  const terms = normalize(value).replace(/\bvt\b/g, 'vale transporte').split(' ');
  for (const { entry } of results) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const context = document.createElement('span');
    const title = document.createElement('strong');
    const snippet = document.createElement('span');
    const match = entry.passages.find(passage => terms.every(term => hasTerm(normalize(passage), term)));
    const excerpt = match ?? entry.passages[0] ?? '';
    link.href = '#' + entry.slide.id;
    context.className = 'search-context';
    context.textContent = entry.label === entry.heading ? entry.context : entry.label;
    title.textContent = entry.heading;
    snippet.className = 'search-snippet';
    snippet.textContent = excerpt.length > 150 ? excerpt.slice(0, 147).replace(/\s+\S*$/, '') + '…' : excerpt;
    link.append(context, title, snippet);
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openResult(entry);
    });
    item.append(link);
    resultList.append(item);
  }
}

query.addEventListener('input', renderSearch);
query.addEventListener('focus', renderSearch);
search.addEventListener('submit', event => {
  event.preventDefault();
  if (searchPanel.hidden) renderSearch();
  resultList.querySelector('a')?.click();
});
search.addEventListener('focusout', event => {
  if (!search.contains(event.relatedTarget)) closeSearch();
});
document.addEventListener('pointerdown', event => {
  if (!search.contains(event.target)) closeSearch();
});
window.addEventListener('hashchange', closeSearch);
search.addEventListener('keydown', event => {
  if (searchPanel.hidden) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    query.focus();
    closeSearch();
    return;
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  const targets = [query, ...resultList.querySelectorAll('a')];
  const index = targets.indexOf(document.activeElement);
  const offset = event.key === 'ArrowDown' ? 1 : -1;
  const target = targets[index + offset];
  if (target) {
    event.preventDefault();
    target.focus();
  }
});

selectSlide(false);
