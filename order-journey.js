(() => {
  const slide = document.getElementById('jornada-de-pedido');
  const list = slide.querySelector('.order-journey-rows');
  const empty = slide.querySelector('.order-journey-empty');
  const status = slide.querySelector('.order-journey-status');
  const canvas = slide.querySelector('.order-journey-canvas');
  const scrollHint = slide.querySelector('.order-journey-scroll-hint');
  const modes = [...slide.querySelectorAll('[data-mode]')];
  const panel = slide.querySelector('#journey-format-panel');
  const filter = slide.querySelector('.experience-company-trigger');
  const menu = slide.querySelector('.experience-company-menu');
  const options = menu.querySelector('fieldset');
  const all = options.querySelector('input');
  const tooltip = slide.querySelector('.order-journey-tooltip');
  const tooltipTitle = tooltip.querySelector('strong');
  const tooltipText = tooltip.querySelector('p');
  const choices = new Map();
  let mode = 'digitado';
  let activeStep;
  let pinned = false;
  let closeTimer;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  const companies = new Set(Object.values(orderJourneyData).flatMap(rows => rows.map(([company]) => company)));
  for (const company of companies) {
    const label = element('label');
    const input = element('input');
    input.type = 'checkbox';
    input.checked = true;
    label.append(input, document.createTextNode(company));
    options.append(label);
    choices.set(company, input);
  }

  function clearDetail() {
    window.clearTimeout(closeTimer);
    if (!activeStep) return;
    activeStep.classList.remove('has-detail');
    activeStep = undefined;
    pinned = false;
    tooltip.hidePopover();
  }

  function closeSoon() {
    window.clearTimeout(closeTimer);
    if (!pinned) closeTimer = window.setTimeout(() => {
      if (activeStep && !activeStep.matches(':hover, :focus-visible') && !tooltip.matches(':hover')) clearDetail();
    }, 220);
  }

  function positionDetail() {
    if (!activeStep) return;
    const anchor = activeStep.getBoundingClientRect();
    const gap = 6;
    const edge = 8;
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    const centered = anchor.left + (anchor.width - width) / 2;
    const maxLeft = document.documentElement.clientWidth - width - edge;
    const maxTop = window.innerHeight - height - edge;
    const above = anchor.top - height - gap;
    const preferredTop = above >= edge ? above : anchor.bottom + gap;
    tooltip.style.left = Math.max(edge, Math.min(centered, maxLeft)) + 'px';
    tooltip.style.top = Math.max(edge, Math.min(preferredTop, maxTop)) + 'px';
  }

  function showDetail(button, title, note) {
    window.clearTimeout(closeTimer);
    if (activeStep === button) return;
    clearDetail();
    activeStep = button;
    tooltipTitle.textContent = title;
    tooltipText.textContent = note;
    button.classList.add('has-detail');
    tooltip.showPopover();
    positionDetail();
  }

  function makeRow([company, scenario, stages]) {
    const row = element('li', 'order-journey-row');
    const label = element('div', 'order-journey-company');
    label.append(element('strong', '', company), element('span', '', scenario));
    row.classList.toggle('is-ticket', company === 'Ticket Edenred');
    row.classList.toggle('is-insurgent', !experienceIncumbents.has(company));
    const path = element('ol', 'order-journey-path');

    for (const [type, note, customLabel, pendingScreen] of stages) {
      const labelText = customLabel ?? orderJourneySteps[type];
      const step = element('li', 'order-journey-step');
      const button = element('button', 'order-journey-tag', labelText);
      button.type = 'button';
      button.dataset.step = type;
      button.classList.toggle('is-pending', pendingScreen === true);
      const screenStatus = pendingScreen ? ', a confirmar' : '';
      button.setAttribute('aria-label', company + ', ' + scenario + ', ' + labelText + screenStatus);
      button.setAttribute('aria-description', note);
      const title = company + ' · ' + labelText;
      const reveal = () => showDetail(button, title, note);
      button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !pinned) reveal();
      });
      button.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && activeStep === button) closeSoon();
      });
      button.addEventListener('focus', () => {
        if (button.matches(':focus-visible')) reveal();
      });
      button.addEventListener('blur', () => {
        if (activeStep === button) closeSoon();
      });
      button.addEventListener('click', () => {
        if (activeStep === button && pinned) {
          clearDetail();
        } else {
          reveal();
          pinned = true;
        }
      });
      step.append(button);
      path.append(step);
    }

    row.append(label, path);
    return row;
  }

  function updateScrollHint() {
    scrollHint.hidden = canvas.clientWidth === 0 || canvas.scrollWidth <= canvas.clientWidth + 1;
  }

  function render() {
    clearDetail();
    const visible = orderJourneyData[mode].filter(([company]) => choices.get(company).checked);
    const companyCount = new Set(visible.map(([company]) => company)).size;
    all.checked = companyCount === choices.size;
    all.indeterminate = companyCount > 0 && !all.checked;
    filter.firstElementChild.textContent = 'Selecionar empresas (' + companyCount + ')';
    status.textContent = (mode === 'digitado' ? 'Digitado' : 'Por planilha') + '. ' +
      companyCount + (companyCount === 1 ? ' empresa. ' : ' empresas. ') +
      visible.length + (visible.length === 1 ? ' percurso.' : ' percursos.');
    const maxSteps = Math.max(0, ...visible.map(([, , stages]) => stages.length));
    list.style.setProperty('--journey-steps', maxSteps);
    list.replaceChildren(...visible.map(makeRow));
    list.hidden = visible.length === 0;
    empty.hidden = visible.length > 0;
    updateScrollHint();
  }

  function selectMode(button, focus = false) {
    if (focus) button.focus({ preventScroll: true });
    if (mode === button.dataset.mode) return;
    mode = button.dataset.mode;
    for (const option of modes) {
      const active = option === button;
      option.setAttribute('aria-selected', String(active));
      option.tabIndex = active ? 0 : -1;
    }
    panel.setAttribute('aria-labelledby', button.id);
    render();
    canvas.scrollTo({ left: 0, behavior: 'instant' });
  }

  modes.forEach((button, index) => {
    button.addEventListener('click', () => selectMode(button));
    button.addEventListener('keydown', event => {
      const positions = {
        ArrowLeft: (index + modes.length - 1) % modes.length,
        ArrowRight: (index + 1) % modes.length,
        Home: 0,
        End: modes.length - 1,
      };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      selectMode(modes[positions[event.key]], true);
    });
  });

  options.addEventListener('change', event => {
    if (event.target === all) {
      for (const choice of choices.values()) choice.checked = all.checked;
    }
    render();
  });

  function positionMenu() {
    if (!menu.matches(':popover-open')) return;
    const anchor = filter.getBoundingClientRect();
    const inset = 8;
    menu.style.left = Math.max(inset, Math.min(anchor.right - menu.offsetWidth,
      document.documentElement.clientWidth - menu.offsetWidth - inset)) + 'px';
    menu.style.top = Math.max(inset, Math.min(anchor.bottom + inset,
      window.innerHeight - menu.offsetHeight - inset)) + 'px';
  }

  menu.addEventListener('toggle', positionMenu);
  window.addEventListener('resize', () => {
    positionMenu();
    positionDetail();
  });
  window.addEventListener('scroll', positionMenu, { passive: true });
  window.addEventListener('hashchange', () => {
    clearDetail();
    if (menu.matches(':popover-open')) menu.hidePopover();
  });
  tooltip.addEventListener('pointerenter', () => window.clearTimeout(closeTimer));
  tooltip.addEventListener('pointerleave', closeSoon);
  document.addEventListener('pointerdown', event => {
    if (activeStep && !activeStep.contains(event.target) && !tooltip.contains(event.target)) clearDetail();
  });
  document.addEventListener('keydown', event => {
    if (activeStep && event.key === 'Escape') clearDetail();
  });
  window.addEventListener('scroll', event => {
    if (activeStep && event.target !== tooltip) clearDetail();
  }, { capture: true, passive: true });
  new ResizeObserver(updateScrollHint).observe(canvas);
  render();
})();
