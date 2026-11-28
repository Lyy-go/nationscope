// Charts for NationScope, drawn with plain HTML and CSS — no chart
// library, no canvas, nothing to load. A bar is a row with a filled span
// whose width is the value's share of the largest value in the set, so
// the picture always matches the numbers beside it.

import { escapeHtml, formatValue } from './format.js';

// One horizontal bar row: rank, name (linked), bar, formatted value.
export function barRow({ rank, href, name, value, max, indicator, note }) {
  const width = max > 0 ? Math.max((value / max) * 100, 1.5) : 0;
  const noteHtml = note ? `<span class="bar-note">${escapeHtml(note)}</span>` : '';
  return `<li class="bar-row">
    <span class="bar-rank">${rank}</span>
    <a class="bar-name" href="${escapeHtml(href)}">${escapeHtml(name)}</a>
    <span class="bar-track"><span class="bar-fill" style="width:${width.toFixed(1)}%"></span></span>
    <span class="bar-value">${escapeHtml(formatValue(indicator, value))}</span>
    ${noteHtml}
  </li>`;
}

// A full ranked bar chart for one indicator, highest first.
export function barChart(countries, indicator, limit = 10) {
  const sorted = [...countries].sort((a, b) => b[indicator.key] - a[indicator.key]);
  const top = sorted.slice(0, limit);
  const max = top.length > 0 ? top[0][indicator.key] : 0;
  const rows = top
    .map((c, i) =>
      barRow({
        rank: i + 1,
        href: `#/country/${c.slug}`,
        name: c.name,
        value: c[indicator.key],
        max,
        indicator,
      }),
    )
    .join('');
  return `<ol class="bar-chart">${rows}</ol>`;
}

// A small "this country vs the world" strip: the country's value against
// the world average, as two bars on the same scale.
export function vsWorldBars(label, countryValue, worldValue, format) {
  const max = Math.max(countryValue, worldValue);
  const countryWidth = max > 0 ? (countryValue / max) * 100 : 0;
  const worldWidth = max > 0 ? (worldValue / max) * 100 : 0;
  return `<div class="vs-world">
    <div class="vs-row"><span class="vs-label">${escapeHtml(label)}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${countryWidth.toFixed(1)}%"></span></span>
      <span class="vs-value">${escapeHtml(format(countryValue))}</span></div>
    <div class="vs-row vs-world-row"><span class="vs-label">World average</span>
      <span class="bar-track"><span class="bar-fill bar-fill-world" style="width:${worldWidth.toFixed(1)}%"></span></span>
      <span class="vs-value">${escapeHtml(format(worldValue))}</span></div>
  </div>`;
}
