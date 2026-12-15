const experienceIncumbents = new Set(['Ticket Edenred', 'Alelo', 'VR', 'Pluxee']);
const experienceDetail = document.createElement('div');
experienceDetail.id = 'experience-cell-detail';
experienceDetail.className = 'experience-cell-detail';
experienceDetail.setAttribute('popover', 'manual');
document.body.append(experienceDetail);

let detailAnchor;
let detailPinned = false;
let detailCloseTimer;

function closeExperienceDetail() {
  window.clearTimeout(detailCloseTimer);
  if (!detailAnchor) return;
  detailAnchor.setAttribute('aria-expanded', 'false');
  detailAnchor = null;
  detailPinned = false;
  experienceDetail.hidePopover();
}

function positionExperienceDetail() {
  const bounds = detailAnchor.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const edge = 8;
  const width = experienceDetail.offsetWidth;
  const height = experienceDetail.offsetHeight;
  const top = bounds.bottom + height <= viewportHeight - edge ? bounds.bottom : bounds.top - height;
  experienceDetail.style.left = Math.max(edge, Math.min(bounds.left, viewportWidth - width - edge)) + 'px';
  experienceDetail.style.top = Math.max(edge, Math.min(top, viewportHeight - height - edge)) + 'px';
}

function openExperienceDetail(anchor, pinned = false) {
  if (detailAnchor !== anchor) {
    closeExperienceDetail();
    detailAnchor = anchor;
    anchor.setAttribute('aria-expanded', 'true');
    experienceDetail.textContent = anchor.textContent;
    experienceDetail.showPopover();
  }
  detailPinned ||= pinned;
  window.clearTimeout(detailCloseTimer);
  positionExperienceDetail();
}

function scheduleExperienceDetailClose() {
  window.clearTimeout(detailCloseTimer);
  detailCloseTimer = window.setTimeout(() => {
    if (detailAnchor && !detailPinned && !detailAnchor.matches(':hover, :focus-visible') &&
        !experienceDetail.matches(':hover')) closeExperienceDetail();
  }, 220);
}

experienceDetail.addEventListener('pointerenter', () => window.clearTimeout(detailCloseTimer));
experienceDetail.addEventListener('pointerleave', scheduleExperienceDetailClose);
document.addEventListener('pointerdown', event => {
  if (detailAnchor && !detailAnchor.contains(event.target) && !experienceDetail.contains(event.target)) {
    closeExperienceDetail();
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !detailAnchor) return;
  event.preventDefault();
  event.stopPropagation();
  closeExperienceDetail();
}, true);
window.addEventListener('hashchange', closeExperienceDetail);
window.addEventListener('resize', closeExperienceDetail);
document.addEventListener('scroll', event => {
  if (!experienceDetail.contains(event.target)) closeExperienceDetail();
}, { capture: true, passive: true });

function renderExperienceMatrix(slide, data) {
  const companies = Object.keys(data[0].companies);
  const table = slide.querySelector('.public-experience-table');
  const headings = table.tHead.rows[0];
  const trigger = slide.querySelector('.experience-company-trigger');
  const counter = trigger.querySelector('span');
  const menu = slide.querySelector('.experience-company-menu');
  const options = menu.querySelector('.experience-company-options');
  const checkAll = options.querySelector('.experience-company-all input');
  const announcement = slide.querySelector('.experience-company-announcement');
  const checkboxes = new Map();
  let summaries = [];

  function element(tag, text = '', className = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  for (const name of companies) {
    const label = element('label');
    const checkbox = element('input');
    checkbox.type = 'checkbox';
    checkbox.checked = true;
    label.append(checkbox, name);
    options.append(label);
    checkboxes.set(name, checkbox);
  }

  function updateTruncation() {
    for (const summary of summaries) {
      const truncated = summary.scrollHeight > summary.clientHeight + 1;
      if (truncated === summary.hasAttribute('role')) continue;
      if (truncated) {
        summary.tabIndex = 0;
        summary.setAttribute('role', 'button');
        summary.setAttribute('aria-controls', experienceDetail.id);
        summary.setAttribute('aria-expanded', 'false');
      } else {
        if (detailAnchor === summary) closeExperienceDetail();
        for (const attribute of ['tabindex', 'role', 'aria-controls', 'aria-expanded']) {
          summary.removeAttribute(attribute);
        }
      }
    }
  }

  const summaryTrigger = '.experience-cell-summary[role="button"]';
  table.addEventListener('pointerover', event => {
    const summary = event.target.closest(summaryTrigger);
    if (summary && event.pointerType === 'mouse' && !detailPinned) openExperienceDetail(summary);
  });
  table.addEventListener('pointerout', event => {
    if (event.target === detailAnchor) scheduleExperienceDetailClose();
  });
  table.addEventListener('focusin', event => {
    if (event.target.matches(summaryTrigger + ':focus-visible')) openExperienceDetail(event.target);
  });
  table.addEventListener('focusout', event => {
    if (event.target === detailAnchor) scheduleExperienceDetailClose();
  });
  function toggleDetail(summary) {
    if (detailAnchor === summary && detailPinned) closeExperienceDetail();
    else openExperienceDetail(summary, true);
  }
  table.addEventListener('click', event => {
    const summary = event.target.closest(summaryTrigger);
    if (summary) toggleDetail(summary);
  });
  table.addEventListener('keydown', event => {
    if (!event.target.matches(summaryTrigger) || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    toggleDetail(event.target);
  });
  new ResizeObserver(updateTruncation).observe(table);

  function renderMatrix() {
    closeExperienceDetail();
    summaries = [];
    const visible = companies.filter(name => checkboxes.get(name).checked);
    checkAll.checked = visible.length === companies.length;
    checkAll.indeterminate = visible.length > 0 && !checkAll.checked;
    counter.textContent = 'Selecionar empresas (' + visible.length + ')';
    announcement.textContent = visible.length === 1 ? '1 empresa selecionada' : visible.length + ' empresas selecionadas';
    table.style.setProperty('--company-count', Math.max(visible.length, 1));
    while (headings.cells.length > 1) headings.deleteCell(1);
    for (const name of visible) {
      const heading = element('th', name, 'experience-brand');
      heading.scope = 'col';
      heading.classList.toggle('functional-map-ticket', name === 'Ticket Edenred');
      heading.classList.toggle('experience-insurgent', !experienceIncumbents.has(name));
      headings.append(heading);
    }

    for (const body of Array.from(table.tBodies)) body.remove();
    if (!visible.length) {
      const row = table.createTBody().insertRow();
      row.className = 'experience-empty';
      row.insertCell().textContent = 'Selecione uma empresa para exibir a matriz.';
      return;
    }

    let topic;
    let body;
    for (const item of data) {
      if (item.topic !== topic) {
        topic = item.topic;
        body = table.createTBody();
        const divider = body.insertRow();
        divider.className = 'experience-topic-row';
        const title = element('th', topic);
        title.scope = 'rowgroup';
        divider.append(title);
        const filler = divider.insertCell();
        filler.colSpan = visible.length;
        filler.setAttribute('aria-hidden', 'true');
      }

      const row = body.insertRow();
      const label = element('th', item.label);
      label.scope = 'row';
      row.append(label);
      for (const name of visible) {
        const cell = row.insertCell();
        cell.classList.toggle('functional-map-ticket', name === 'Ticket Edenred');
        const record = item.companies[name];
        cell.classList.toggle('experience-pending', record.pending === true);
        const summary = element('span', record.summary, 'experience-cell-summary');
        cell.append(summary);
        summaries.push(summary);
      }
    }
    window.requestAnimationFrame(updateTruncation);
  }

  options.addEventListener('change', event => {
    if (event.target === checkAll) {
      for (const checkbox of checkboxes.values()) checkbox.checked = checkAll.checked;
    }
    renderMatrix();
  });

  function positionMenu() {
    if (!menu.matches(':popover-open')) return;
    const anchor = trigger.getBoundingClientRect();
    const gap = 8;
    const width = menu.offsetWidth;
    const height = menu.offsetHeight;
    menu.style.left = Math.max(gap, Math.min(anchor.right - width, document.documentElement.clientWidth - width - gap)) + 'px';
    menu.style.top = Math.max(gap, Math.min(anchor.bottom + gap, window.innerHeight - height - gap)) + 'px';
  }

  menu.addEventListener('toggle', positionMenu);
  window.addEventListener('resize', positionMenu);
  window.addEventListener('scroll', positionMenu, { passive: true });
  window.addEventListener('hashchange', () => {
    if (menu.matches(':popover-open')) menu.hidePopover();
  });
  renderMatrix();
}
renderExperienceMatrix(document.getElementById('experiencia-nao-logada'), publicExperienceData);
renderExperienceMatrix(document.getElementById('login-mfa-suporte'), accessExperienceData);
renderExperienceMatrix(document.getElementById('pedidos-beneficios'), ordersExperienceData);
renderExperienceMatrix(document.getElementById('relatorios-beneficios'), reportsExperienceData);
