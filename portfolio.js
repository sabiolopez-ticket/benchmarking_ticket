const portfolioBlocks = ['Benefícios', 'Mobilidade', 'Sistemas de RH', 'Despesas'];
const portfolioNumber = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
const portfolioPercent = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  maximumFractionDigits: 1,
});

function calculatePortfolio(entry) {
  const families = Object.values(entry.families);
  const identified = families.filter(family => family.identified).length;
  const total = families.length;
  const coverage = identified / total;
  if (entry.status === 'Pendente') {
    return { identified, total, coverage, points: null, stars: null };
  }
  if (entry.status === 'Ausência confirmada') {
    return { identified, total, coverage, points: 0, stars: 0 };
  }
  const points = coverage * 40 + entry.autonomy / 4 * 35 + entry.integration / 4 * 25;
  const meetsTopTier = points >= 75 && coverage >= .75 && entry.autonomy >= 2.5;
  const stars = meetsTopTier ? 3 : points >= 40 ? 2 : 1;
  return { identified, total, coverage, points, stars };
}

function portfolioElement(tag, content, className) {
  const element = document.createElement(tag);
  if (content !== undefined) element.textContent = content;
  if (className) element.className = className;
  return element;
}

const portfolioSection = document.querySelector('#executiva-capacidade');
const portfolioDetail = portfolioSection.querySelector('#portfolio-detail');
const portfolioDetailTitle = portfolioSection.querySelector('#portfolio-detail-title');
const portfolioDetailContent = portfolioSection.querySelector('#portfolio-detail-content');
let activePortfolioCell;

function closePortfolioDetail() {
  if (!activePortfolioCell) return;
  portfolioDetail.hidden = true;
  activePortfolioCell.setAttribute('aria-expanded', 'false');
  activePortfolioCell.focus();
  activePortfolioCell = undefined;
}

portfolioSection.querySelector('#portfolio-detail-close').addEventListener('click', closePortfolioDetail);

function showPortfolioDetail(button, company, block, entry, evaluation) {
  activePortfolioCell?.setAttribute('aria-expanded', 'false');
  activePortfolioCell = button;
  button.setAttribute('aria-expanded', 'true');
  portfolioDetailTitle.textContent = company.name + ' · ' + block;
  const metrics = portfolioElement('dl', undefined, 'portfolio-metrics');
  const score = evaluation.points === null ? '-' : portfolioNumber.format(evaluation.points) + '/100';
  const formatEstimate = value => value === null ? 'A confirmar' : portfolioNumber.format(value) + '/4';
  for (const [label, value] of [
    ['Cobertura', portfolioPercent.format(evaluation.coverage) + ' · ' + evaluation.identified + '/' + evaluation.total],
    ['Autonomia estimada', formatEstimate(entry.autonomy)],
    ['Integração estimada', formatEstimate(entry.integration)],
    ['Pontuação', score],
  ]) {
    const metric = portfolioElement('div');
    metric.append(portfolioElement('dt', label), portfolioElement('dd', value));
    metrics.append(metric);
  }

  const familyList = portfolioElement('ul', undefined, 'portfolio-families');
  for (const [code, family] of Object.entries(entry.families)) {
    const item = portfolioElement('li');
    const presence = family.identified ? 'Identificada na pesquisa anterior' : 'A confirmar';
    item.append(portfolioElement('strong', portfolioData.families[block][code]));
    const description = [family.offer, presence, family.caveat].filter(Boolean).join(' · ');
    item.append(portfolioElement('small', description));
    familyList.append(item);
  }
  const status = evaluation.points === null ? 'Evidência insuficiente' : entry.status;
  portfolioDetailContent.replaceChildren(
    portfolioElement('p', status + ' · Origem comercial registrada: ' + entry.origin + '.', 'portfolio-caption'),
    metrics,
    portfolioElement('h4', 'Famílias e ofertas'),
    familyList,
    portfolioElement('p', 'O inventário registra a pesquisa anterior como fonte dos itens. A referência individual de cada família está pendente.', 'portfolio-caption'),
    portfolioElement('h4', 'Evidência operacional'),
    portfolioElement('p', entry.context),
  );
  if (entry.sources.length > 0) {
    const citations = entry.sources.map(source => source.label).join(' · ');
    const sources = portfolioElement('p', citations, 'sources');
    portfolioDetailContent.append(sources);
  }
  portfolioDetail.hidden = false;
  portfolioDetailTitle.focus({ preventScroll: true });
  portfolioDetail.scrollIntoView({ block: 'nearest' });
}

const portfolioColumnRow = portfolioElement('tr');
for (const label of ['Empresa', ...portfolioBlocks]) {
  const cell = portfolioElement('th', label);
  cell.scope = 'col';
  portfolioColumnRow.append(cell);
}
portfolioSection.querySelector('#portfolio-columns').append(portfolioColumnRow);

const portfolioRows = portfolioSection.querySelector('#portfolio-rows');
let currentPortfolioGroup;
for (const company of portfolioData.companies) {
  const groupClass = company.group === 'Incumbente' ? 'incumbent' : 'insurgent';
  if (company.group !== currentPortfolioGroup) {
    currentPortfolioGroup = company.group;
    const divider = portfolioElement('tr', undefined, 'portfolio-group ' + groupClass);
    const label = portfolioElement('th', currentPortfolioGroup + 's');
    label.colSpan = portfolioBlocks.length + 1;
    divider.append(label);
    portfolioRows.append(divider);
  }

  const row = portfolioElement('tr', undefined, groupClass + (company.name === 'Ticket Edenred' ? ' portfolio-ticket' : ''));
  const name = portfolioElement('th', company.name);
  name.scope = 'row';
  row.append(name);

  for (const block of portfolioBlocks) {
    const entry = company.blocks[block];
    const evaluation = calculatePortfolio(entry);
    const rating = evaluation.stars === null ? 'Evidência insuficiente' : evaluation.stars + ' de 3 estrelas';
    const ratingDisplay = evaluation.stars === null
      ? '-'
      : '★'.repeat(evaluation.stars) + '☆'.repeat(3 - evaluation.stars);
    const button = portfolioElement('button', undefined, 'portfolio-cell');
    button.type = 'button';
    button.setAttribute('aria-label', [company.name, block, rating].join(', '));
    button.setAttribute('aria-controls', portfolioDetail.id);
    button.setAttribute('aria-expanded', 'false');
    const stars = portfolioElement('span', ratingDisplay, evaluation.stars === null ? 'portfolio-pending' : 'portfolio-stars');
    stars.setAttribute('aria-hidden', 'true');
    button.append(stars);
    button.addEventListener('click', () => showPortfolioDetail(button, company, block, entry, evaluation));
    const cell = portfolioElement('td');
    cell.append(button);
    row.append(cell);
  }
  portfolioRows.append(row);
}

portfolioDetail.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.stopPropagation();
    closePortfolioDetail();
  }
});
