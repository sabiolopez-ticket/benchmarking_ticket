function initializeFunctionalMap(map, front) {
  const control = name => map.querySelector('#' + front.slug + '-functional-map-' + name);
  const theme = control('theme');
  const companyHeadings = [...map.querySelectorAll('[data-company-heading]')];
  const rows = control('rows');
  const wrap = map.querySelector('.functional-map-wrap');
  const empty = control('empty');
  const announcement = control('announcement');
  const tooltip = control('tooltip');
  document.body.append(tooltip);
  const tooltipTriggers = '.functional-status, .functional-criterion';
  const statuses = {
    '+': { label: 'Sim', symbol: '✓', style: 'yes', detail: 'Funcionalidade identificada.' },
    '~': { label: 'Parcial', symbol: '◐', style: 'partial', detail: 'Disponível com limitações no recorte analisado.' },
    '-': { label: 'Não', symbol: '×', style: 'no', detail: 'Ausência registrada no recorte analisado.' },
    '?': { label: 'Não identificado', symbol: '?', style: 'unknown', detail: 'As fontes consultadas não permitiram confirmar.' },
    '!': { label: 'A validar', symbol: '…', style: 'pending', detail: 'Critério ou evidência pendente de validação.' },
    'n': { label: 'Não se aplica', symbol: '—', style: 'na', detail: 'Critério fora do escopo da oferta.' },
  };
  let tooltipTarget;
  let tooltipPinned = false;
  let closeDelay;
  let tabStop;

  function hideTooltip() {
    clearTimeout(closeDelay);
    if (tooltipTarget) tooltipTarget.removeAttribute('aria-describedby');
    tooltipTarget = null;
    tooltipPinned = false;
    tooltip.hidden = true;
  }

  function showTooltip(button) {
    clearTimeout(closeDelay);
    if (tooltipTarget === button) return;
    hideTooltip();
    const state = statuses[button.dataset.status];
    tooltip.textContent = state
      ? state.label + ' · ' + (button.dataset.evidence || state.detail)
      : button.dataset.criterion;
    tooltip.hidden = false;
    button.setAttribute('aria-describedby', tooltip.id);
    tooltipTarget = button;

    const bounds = button.getBoundingClientRect();
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    const gutter = 8;
    const left = Math.max(gutter, Math.min(bounds.left + (bounds.width - width) / 2,
      document.documentElement.clientWidth - width - gutter));
    const above = bounds.top - height - gutter;
    const preferredTop = above >= gutter ? above : bounds.bottom + gutter;
    const top = Math.max(gutter, Math.min(preferredTop, window.innerHeight - height - gutter));
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  }

  function scheduleTooltipClose() {
    clearTimeout(closeDelay);
    if (!tooltipPinned) closeDelay = setTimeout(() => {
      if (tooltipTarget && !tooltipTarget.matches(':hover, :focus-visible') && !tooltip.matches(':hover')) hideTooltip();
    }, 220);
  }

  function updateTabStop(button) {
    if (tabStop) tabStop.tabIndex = -1;
    tabStop = button;
    if (tabStop) tabStop.tabIndex = 0;
  }

  function makeRow(item) {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = item.label;
    if (item.criterion) {
      const info = document.createElement('button');
      info.type = 'button';
      info.className = 'functional-criterion';
      info.setAttribute('aria-label', 'Sobre o critério ' + item.label);
      info.dataset.criterion = item.criterion;
      heading.append(' ', info);
    }
    row.append(heading);
    [...item.status].forEach((code, index) => {
      const state = Object.hasOwn(statuses, code) ? statuses[code] : null;
      const cell = document.createElement('td');

      if (state) {
        const symbol = document.createElement('button');
        symbol.type = 'button';
        symbol.className = 'functional-status ' + state.style;
        symbol.setAttribute('aria-label', state.label);
        symbol.dataset.status = code;
        if (item.evidence?.[index]) symbol.dataset.evidence = item.evidence[index];
        symbol.tabIndex = -1;
        symbol.textContent = state.symbol;
        cell.append(symbol);
      } else {
        cell.classList.add('functional-map-description');
        cell.textContent = code;
      }
      row.append(cell);
    });
    return row;
  }

  function renderRows() {
    hideTooltip();
    wrap.scrollLeft = 0;
    const items = front.themes[theme.value];
    rows.replaceChildren(...items.map(makeRow));
    wrap.hidden = items.length === 0;
    empty.hidden = items.length !== 0;
    updateTabStop(rows.querySelector('.functional-status'));
    announcement.textContent = items.length + (items.length === 1 ? ' funcionalidade exibida' : ' funcionalidades exibidas');
  }

  rows.addEventListener('pointerover', event => {
    const button = event.target.closest(tooltipTriggers);
    if (button && event.pointerType === 'mouse' && !tooltipPinned) showTooltip(button);
  });
  rows.addEventListener('pointerout', event => {
    if (event.pointerType === 'mouse' && event.target === tooltipTarget) scheduleTooltipClose();
  });
  tooltip.addEventListener('pointerenter', () => clearTimeout(closeDelay));
  tooltip.addEventListener('pointerleave', scheduleTooltipClose);
  rows.addEventListener('focusin', event => {
    if (event.target.matches('.functional-status')) updateTabStop(event.target);
    if (event.target.matches(tooltipTriggers)) showTooltip(event.target);
  });
  rows.addEventListener('focusout', event => {
    if (event.target !== tooltipTarget) return;
    if (event.target.matches('.functional-criterion')) tooltipPinned = false;
    scheduleTooltipClose();
  });
  rows.addEventListener('click', event => {
    const button = event.target.closest(tooltipTriggers);
    if (!button) return;
    if (button === tooltipTarget && tooltipPinned) {
      hideTooltip();
      return;
    }
    showTooltip(button);
    tooltipPinned = true;
  });
  document.addEventListener('pointerdown', event => {
    if (tooltipTarget && !tooltipTarget.contains(event.target) && !tooltip.contains(event.target)) hideTooltip();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && tooltipTarget) {
      hideTooltip();
      return;
    }
    if (!rows.contains(event.target)) return;
    const button = event.target.closest('.functional-status');
    if (!button) return;
    const moves = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
    if (!Object.hasOwn(moves, event.key)) return;
    event.preventDefault();
    const [dy, dx] = moves[event.key];
    const cell = button.closest('td');
    const currentRow = cell.parentElement.sectionRowIndex;
    const currentColumn = cell.cellIndex;
    let y = currentRow + dy;
    let x = currentColumn + dx;
    while (rows.rows[y]?.cells[x]) {
      const next = rows.rows[y].cells[x].querySelector('.functional-status');
      if (next) {
        next.focus();
        showTooltip(next);
        break;
      }
      y += dy;
      x += dx;
    }
  });
  window.addEventListener('scroll', event => {
    if (event.target !== tooltip) hideTooltip();
  }, { capture: true, passive: true });
  window.addEventListener('resize', hideTooltip);
  theme.addEventListener('change', renderRows);
  map.addEventListener('functional-map-leave', hideTooltip);
  companyHeadings.forEach((heading, index) => {
    heading.textContent = front.companyLabels?.[index] ?? heading.dataset.companyHeading;
  });
  theme.replaceChildren(...Object.keys(front.themes).map(label => new Option(label)));
  control('source').textContent = front.sourceLabel;
  if (front.scopeNote) {
    const scope = control('scope');
    scope.textContent = front.scopeNote;
    scope.hidden = false;
  }
  renderRows();
}

const functionalMapTemplate = document.getElementById('functional-map-template');
const functionalMapMenu = document.getElementById('nav-comparativo');
const functionalMapPages = new Map();

for (const front of functionalMapData) {
  const template = document.createElement('template');
  template.innerHTML = functionalMapTemplate.innerHTML.replaceAll('FRONT', front.slug);
  const page = template.content.firstElementChild;
  page.querySelector('h2').textContent = front.label;
  functionalMapTemplate.before(page);
  functionalMapPages.set(page.id, front);
  initializeFunctionalMap(page, front);

  const item = document.createElement('li');
  const row = document.createElement('div');
  row.className = 'nav-row';
  const link = document.createElement('a');
  link.href = '#' + page.id;
  link.textContent = front.label;
  row.append(link);
  item.append(row);
  functionalMapMenu.append(item);
}
