// One renderer per page of NationScope. Each returns an HTML string for
// #app; main.js swaps it in on every hash change. All figures come from
// data.js and all numbers through format.js, so no page can show a figure
// another page contradicts.

import { COUNTRIES, INDICATORS, SOURCE_NOTE, WORLD, countryBySlug, indicatorByKey, rankOf, worldShare } from './data.js';
import { escapeHtml, formatMillions, formatMoney, formatMoneyBillions, formatPercent, formatValue, formatYears, timesLine } from './format.js';
import { barChart, vsWorldBars } from './charts.js';

const WORLD_GDP_PER_CAPITA = Math.round((WORLD.gdpTrillion * 1000 * 1000) / WORLD.populationMillions);

function sourceLine() {
  return `<p class="source-line">Source: ${escapeHtml(SOURCE_NOTE)}. Figures are rounded; the source revises them over time.</p>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${escapeHtml(kicker)}</p><h1>${escapeHtml(title)}</h1><p class="lede">${intro}</p>`;
}

// ---------------------------------------------------------------- home
export function home(sortKey = 'populationMillions', query = '') {
  const indicator = indicatorByKey(sortKey);
  const q = query.trim().toLowerCase();
  const filtered = COUNTRIES.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q),
  );
  const sorted = [...filtered].sort((a, b) => b[indicator.key] - a[indicator.key]);

  const topPop = [...COUNTRIES].sort((a, b) => b.populationMillions - a.populationMillions)[0];
  const topGdp = [...COUNTRIES].sort((a, b) => b.gdpBillion - a.gdpBillion)[0];
  const topGdppc = [...COUNTRIES].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita)[0];
  const topLife = [...COUNTRIES].sort((a, b) => b.lifeYears - a.lifeYears)[0];

  const sortButtons = INDICATORS.map(
    (ind) =>
      `<button type="button" class="sort-btn${ind.key === indicator.key ? ' is-active' : ''}" data-sort="${ind.key}">${escapeHtml(ind.label)}</button>`,
  ).join('');

  const rows = sorted
    .map((c) => {
      const rank = rankOf(c, indicator.key);
      return `<tr>
        <td class="num">${rank}</td>
        <td><a href="#/country/${c.slug}"><strong>${escapeHtml(c.name)}</strong></a><span class="row-sub">${escapeHtml(c.region)}</span></td>
        <td class="num">${formatMillions(c.populationMillions)}</td>
        <td class="num">${formatMoneyBillions(c.gdpBillion)}</td>
        <td class="num">${formatMoney(c.gdpPerCapita)}</td>
        <td class="num">${formatYears(c.lifeYears)}</td>
      </tr>`;
    })
    .join('');

  const empty = sorted.length === 0
    ? `<p class="empty-note">No country matches “${escapeHtml(query)}”. Try a name, a region such as Asia, or a capital.</p>`
    : '';

  return `${pageHead('National statistics · 16 countries', 'The world in numbers', 'Every figure below is a real, published statistic — population, output and how long people live — with its source and year. Pick a ranking, search the list, or open a country to see it in full.')}
  <section class="stat-strip" aria-label="World totals">
    <div class="stat-card"><span class="stat-value">${formatMillions(WORLD.populationMillions)}</span><span class="stat-label">people on earth, ${WORLD.populationYear}</span></div>
    <div class="stat-card"><span class="stat-value">$${WORLD.gdpTrillion}tn</span><span class="stat-label">world GDP, ${WORLD.gdpYear}</span></div>
    <div class="stat-card"><span class="stat-value">${formatYears(WORLD.lifeYears)}</span><span class="stat-label">world life expectancy, ${WORLD.lifeYear}</span></div>
    <div class="stat-card"><span class="stat-value">16</span><span class="stat-label">countries tracked here</span></div>
  </section>

  <section class="leaders" aria-label="Rankings at a glance">
    <h2>At a glance</h2>
    <div class="leader-grid">
      <a class="leader-card" href="#/country/${topPop.slug}"><span class="leader-tag">Most people</span><span class="leader-name">${escapeHtml(topPop.name)}</span><span class="leader-value">${formatMillions(topPop.populationMillions)} · ${formatPercent(worldShare(topPop, 'populationMillions'))} of the world</span></a>
      <a class="leader-card" href="#/country/${topGdp.slug}"><span class="leader-tag">Largest economy</span><span class="leader-name">${escapeHtml(topGdp.name)}</span><span class="leader-value">${formatMoneyBillions(topGdp.gdpBillion)} · ${formatPercent(worldShare(topGdp, 'gdpBillion'))} of world GDP</span></a>
      <a class="leader-card" href="#/country/${topGdppc.slug}"><span class="leader-tag">Richest per person</span><span class="leader-name">${escapeHtml(topGdppc.name)}</span><span class="leader-value">${formatMoney(topGdppc.gdpPerCapita)} per person</span></a>
      <a class="leader-card" href="#/country/${topLife.slug}"><span class="leader-tag">Longest-lived</span><span class="leader-name">${escapeHtml(topLife.name)}</span><span class="leader-value">${formatYears(topLife.lifeYears)} at birth</span></a>
    </div>
  </section>

  <section aria-label="Population chart">
    <h2>Most populous countries</h2>
    ${barChart(COUNTRIES, INDICATORS[0], 8)}
    <p class="more-link"><a href="#/rankings?by=populationMillions">See the full population ranking →</a></p>
  </section>

  <section aria-label="Country leaderboard">
    <h2>The leaderboard</h2>
    <div class="controls">
      <label class="search-box">Search <input id="home-search" type="search" value="${escapeHtml(query)}" placeholder="Country, region or capital…" autocomplete="off"></label>
      <div class="sort-group" role="group" aria-label="Rank by">${sortButtons}</div>
    </div>
    ${empty}
    <div class="table-wrap"><table class="leaderboard">
      <thead><tr><th class="num">#</th><th>Country</th><th class="num">Population</th><th class="num">GDP</th><th class="num">GDP / person</th><th class="num">Life exp.</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="table-note">Population and GDP are 2024; life expectancy is 2023. Click a country for its full profile.</p>
    ${sourceLine()}
  </section>`;
}

// ---------------------------------------------------------------- rankings
export function rankings(activeKey = 'populationMillions') {
  const indicator = indicatorByKey(activeKey);
  const tabs = INDICATORS.map(
    (ind) =>
      `<a class="tab${ind.key === indicator.key ? ' is-active' : ''}" href="#/rankings?by=${ind.key}">${escapeHtml(ind.label)}</a>`,
  ).join('');
  const sorted = [...COUNTRIES].sort((a, b) => b[indicator.key] - a[indicator.key]);
  const rows = sorted
    .map((c, i) => {
      const share = worldShare(c, indicator.key);
      const shareCell = share === null ? '—' : formatPercent(share);
      return `<tr>
        <td class="num rank-cell">${i + 1}</td>
        <td><a href="#/country/${c.slug}"><strong>${escapeHtml(c.name)}</strong></a><span class="row-sub">${escapeHtml(c.capital)} · ${escapeHtml(c.region)}</span></td>
        <td class="num"><strong>${escapeHtml(formatValue(indicator, c[indicator.key]))}</strong></td>
        <td class="num">${shareCell}</td>
      </tr>`;
    })
    .join('');
  return `${pageHead('Rankings', `${indicator.label} ranking`, `${escapeHtml(indicator.what)} Ranked highest first, across all sixteen countries.`)}
  <nav class="tabs" aria-label="Choose an indicator">${tabs}</nav>
  ${barChart(COUNTRIES, indicator, 10)}
  <div class="table-wrap"><table class="leaderboard">
    <thead><tr><th class="num">#</th><th>Country</th><th class="num">${escapeHtml(indicator.label)} (${indicator.year})</th><th class="num">Share of world</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p class="table-note">Share of world applies to population and GDP only; for GDP per person and life expectancy the world comparison is on each country’s page.</p>
  ${sourceLine()}
  <p class="more-link"><a href="#/indicators">What each indicator means →</a></p>`;
}

// ---------------------------------------------------------------- country
export function country(slug) {
  const c = countryBySlug(slug);
  if (!c) return missing(`There is no country called “${slug}” in this atlas.`);
  const sorted = [...COUNTRIES].sort((a, b) => b.populationMillions - a.populationMillions);
  const idx = sorted.findIndex((x) => x.slug === c.slug);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  const cards = INDICATORS.map((ind) => {
    const rank = rankOf(c, ind.key);
    const share = worldShare(c, ind.key);
    const shareText = share === null ? `World average: ${ind.key === 'gdpPerCapita' ? formatMoney(WORLD_GDP_PER_CAPITA) : formatYears(WORLD.lifeYears)}` : `${formatPercent(share)} of the world`;
    return `<div class="stat-card big">
      <span class="stat-rank">#${rank} of 16</span>
      <span class="stat-value">${escapeHtml(formatValue(ind, c[ind.key]))}</span>
      <span class="stat-label">${escapeHtml(ind.label)} · ${ind.year}</span>
      <span class="stat-sub">${escapeHtml(shareText)}</span>
    </div>`;
  }).join('');

  return `<p class="crumbs"><a href="#/">All countries</a> · ${escapeHtml(c.region)}</p>
  <h1>${escapeHtml(c.name)}</h1>
  <p class="lede">Capital: ${escapeHtml(c.capital)} · ${escapeHtml(c.region)} · Population rank #${rankOf(c, 'populationMillions')} of 16.</p>
  <p>${escapeHtml(c.brief)}</p>
  <section class="stat-strip" aria-label="Key figures">${cards}</section>
  <section aria-label="Against the world">
    <h2>${escapeHtml(c.name)} against the world</h2>
    ${vsWorldBars('GDP per person', c.gdpPerCapita, WORLD_GDP_PER_CAPITA, formatMoney)}
    ${vsWorldBars('Life expectancy', c.lifeYears, WORLD.lifeYears, formatYears)}
    <p class="table-note">World GDP per person, ${formatMoney(WORLD_GDP_PER_CAPITA)}, is world GDP divided by world population (${WORLD.gdpYear}); world life expectancy is ${formatYears(WORLD.lifeYears)} (${WORLD.lifeYear}).</p>
  </section>
  <section aria-label="All figures">
    <h2>All figures, with sources</h2>
    <div class="table-wrap"><table class="leaderboard">
      <thead><tr><th>Indicator</th><th class="num">Value</th><th class="num">Rank</th><th>Source</th></tr></thead>
      <tbody>${INDICATORS.map((ind) => `<tr><td>${escapeHtml(ind.label)}</td><td class="num"><strong>${escapeHtml(formatValue(ind, c[ind.key]))}</strong></td><td class="num">#${rankOf(c, ind.key)}</td><td>${escapeHtml(ind.series)} · ${ind.year}</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine()}
  </section>
  <nav class="pager" aria-label="Neighbouring countries by population">
    ${prev ? `<a href="#/country/${prev.slug}">← ${escapeHtml(prev.name)} <span>(${formatMillions(prev.populationMillions)})</span></a>` : '<span></span>'}
    <a href="#/compare?a=${c.slug}">Compare ${escapeHtml(c.name)} →</a>
    ${next ? `<a href="#/country/${next.slug}">${escapeHtml(next.name)} <span>(${formatMillions(next.populationMillions)})</span> →</a>` : '<span></span>'}
  </nav>`;
}

// ---------------------------------------------------------------- compare
export function compare(aSlug = 'united-states', bSlug = 'china') {
  const a = countryBySlug(aSlug) ?? COUNTRIES[2];
  const b = countryBySlug(bSlug) ?? COUNTRIES[1];
  const options = (selected) =>
    COUNTRIES.map((c) => `<option value="${c.slug}"${c.slug === selected ? ' selected' : ''}>${escapeHtml(c.name)}</option>`).join('');
  const rows = INDICATORS.map((ind) => {
    const ratio = timesLine(a[ind.key], b[ind.key]);
    const winner = a[ind.key] === b[ind.key] ? 'Equal' : a[ind.key] > b[ind.key] ? a.name : b.name;
    return `<tr><td>${escapeHtml(ind.label)} (${ind.year})</td>
      <td class="num"><strong>${escapeHtml(formatValue(ind, a[ind.key]))}</strong></td>
      <td class="num"><strong>${escapeHtml(formatValue(ind, b[ind.key]))}</strong></td>
      <td class="num">${escapeHtml(ratio)}</td>
      <td>${escapeHtml(winner)} higher</td></tr>`;
  }).join('');
  const maxPop = Math.max(a.populationMillions, b.populationMillions);
  const maxGdp = Math.max(a.gdpBillion, b.gdpBillion);
  return `${pageHead('Compare', 'Compare two countries', 'Pick any two countries. Every row is drawn from the same published figures as the rest of the site — the ratio column reads as “first country ÷ second country”.')}
  <form class="compare-form" id="compare-form" action="#/compare" method="get">
    <label>First country <select name="a" id="compare-a">${options(a.slug)}</select></label>
    <label>Second country <select name="b" id="compare-b">${options(b.slug)}</select></label>
    <button type="submit">Compare</button>
  </form>
  <div class="table-wrap"><table class="leaderboard">
    <thead><tr><th>Indicator</th><th class="num"><a href="#/country/${a.slug}">${escapeHtml(a.name)}</a></th><th class="num"><a href="#/country/${b.slug}">${escapeHtml(b.name)}</a></th><th class="num">Ratio</th><th>Higher</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <section aria-label="Population and GDP bars">
    <h2>Side by side</h2>
    <ol class="bar-chart">
      <li class="bar-row"><span class="bar-rank">A</span><span class="bar-name">${escapeHtml(a.name)}</span><span class="bar-track"><span class="bar-fill" style="width:${((a.populationMillions / maxPop) * 100).toFixed(1)}%"></span></span><span class="bar-value">${formatMillions(a.populationMillions)} people</span></li>
      <li class="bar-row"><span class="bar-rank">B</span><span class="bar-name">${escapeHtml(b.name)}</span><span class="bar-track"><span class="bar-fill" style="width:${((b.populationMillions / maxPop) * 100).toFixed(1)}%"></span></span><span class="bar-value">${formatMillions(b.populationMillions)} people</span></li>
      <li class="bar-row"><span class="bar-rank">A</span><span class="bar-name">${escapeHtml(a.name)}</span><span class="bar-track"><span class="bar-fill" style="width:${((a.gdpBillion / maxGdp) * 100).toFixed(1)}%"></span></span><span class="bar-value">${formatMoneyBillions(a.gdpBillion)} GDP</span></li>
      <li class="bar-row"><span class="bar-rank">B</span><span class="bar-name">${escapeHtml(b.name)}</span><span class="bar-track"><span class="bar-fill" style="width:${((b.gdpBillion / maxGdp) * 100).toFixed(1)}%"></span></span><span class="bar-value">${formatMoneyBillions(b.gdpBillion)} GDP</span></li>
    </ol>
  </section>
  ${sourceLine()}`;
}

// ---------------------------------------------------------------- indicators
export function indicators() {
  const rows = INDICATORS.map(
    (ind) => `<tr><td><strong>${escapeHtml(ind.label)}</strong><span class="row-sub">${escapeHtml(ind.what)}</span></td>
      <td>${escapeHtml(ind.series)}</td><td class="num">${ind.year}</td><td>${escapeHtml(ind.unit)}</td></tr>`,
  ).join('');
  return `${pageHead('Method', 'Indicators & method', 'What each number means, where it comes from, and what it cannot tell you. All four indicators come from one source, so the figures are comparable across countries.')}
  <div class="table-wrap"><table class="leaderboard">
    <thead><tr><th>Indicator</th><th>Series code</th><th class="num">Year</th><th>Unit</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <section>
    <h2>How to read the figures</h2>
    <ul class="prose-list">
      <li><strong>Population</strong> is a mid-year estimate of all residents, regardless of citizenship. India overtook China as the most populous country in 2023.</li>
      <li><strong>GDP</strong> is nominal — at current prices, converted to US dollars at market exchange rates. A weaker currency can shrink a country’s dollar GDP even when its economy grew.</li>
      <li><strong>GDP per person</strong> is GDP divided by population. It describes average output, not typical income: it says nothing about how output is shared.</li>
      <li><strong>Life expectancy</strong> is the average for a newborn if today’s death rates held for a whole lifetime. It is a summary of a population’s health, not a prediction for any one person.</li>
      <li><strong>Rounding:</strong> populations are shown to the nearest 100,000, GDP to the nearest billion dollars, life expectancy to one decimal place.</li>
      <li><strong>Revisions:</strong> the World Bank revises its figures as national offices update their data. A later release may move a number slightly; the year and series code beside each figure let you check it.</li>
    </ul>
  </section>
  <section>
    <h2>What is not here</h2>
    <p>Unemployment, inflation and poverty rates are published on different schedules by different countries, so they are not in this edition — a figure with no common year and definition would mislead more than it helps. The sixteen countries cover about 63% of the world’s people and about 70% of world GDP.</p>
  </section>
  ${sourceLine()}`;
}

// ---------------------------------------------------------------- about
export function about() {
  return `${pageHead('About', 'About NationScope', 'A small, independent atlas of national statistics: sixteen countries, four indicators, one source, every figure labelled with its year.')}
  <section>
    <h2>Why sixteen countries</h2>
    <p>The sixteen are the ten most populous countries plus the six largest economies outside that group (Germany, Japan, the United Kingdom, France, Canada and Mexico). Together they hold about 63% of humanity and produce about 70% of world output, so the rankings cover most of what a reader comes looking for — while staying small enough that every figure could be checked by hand.</p>
  </section>
  <section>
    <h2>Why one source</h2>
    <p>Every figure is from the World Bank’s World Development Indicators, the most widely used open collection of national statistics, published under a CC BY 4.0 licence. One source means one definition per indicator and one vintage per year, so a comparison between two countries is a comparison of the same thing.</p>
  </section>
  <section>
    <h2>How this site is built</h2>
    <p>NationScope is a static site: plain HTML, CSS and JavaScript files, no server, no database, no network requests. The data lives in its own files, the charts are drawn from the same numbers as the tables, and the whole site works offline once loaded. It is an original design and text; it copies no other statistics site.</p>
  </section>
  ${sourceLine()}`;
}

// ---------------------------------------------------------------- missing
export function missing(message = 'There is no page at this address.') {
  return `<h1>Not found</h1><p>${escapeHtml(message)}</p><p><a href="#/">Back to the leaderboard →</a></p>`;
}
