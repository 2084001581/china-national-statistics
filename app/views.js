// One function per page. Every page is built from data.js and charts.js; links between pages are
// hash routes, so the whole site works from static files with no network request.

import {
  AGE_2024, BIRTHS_M, CPI_PCT, DEATHS_M, DEMAND_2024, EXPORTS_TN, EXPLORER, GDP_GROWTH, GDP_TN,
  GDP_YEARS, HEADLINES, IMPORTS_TN, META, POP_M, POP_YEARS, PPI_PCT, PRICE_YEARS, PROVINCES,
  SECTORS_2024, TRADE_YEARS, URBAN_PCT, URBAN_YEARS, VITAL_YEARS, WORK_2024,
} from './data.js';
import { barChart, donut, groupedBars, hBars, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const oneDp = (v) => v.toFixed(1);

function kpiCards() {
  return `<div class="kpis">${HEADLINES.map((h) => `<div class="kpi"><span class="kpi-label">${esc(h.label)}</span><span class="kpi-value">${esc(h.value)}</span><span class="kpi-note">${esc(h.note)}</span></div>`).join('')}</div>`;
}

function factRows(rows) {
  return `<div class="facts">${rows.map((r) => `<div class="fact"><span class="fact-label">${esc(r.label)}</span><span class="fact-value">${esc(r.value)}</span><span class="fact-note">${esc(r.note)}</span></div>`).join('')}</div>`;
}

function legend(parts) {
  return `<ul class="legend">${parts.map((p) => `<li><span class="swatch" style="background:${p.color}"></span>${esc(p.name)}: <strong>${p.share}%</strong> (CNY ${p.value.toFixed(2)} tn)</li>`).join('')}</ul>`;
}

export function overview() {
  return `<h1>China in numbers, ${META.latestYear}</h1>
<p class="lede">${esc(META.tagline)} Start with the headlines, then follow a section for the full picture.</p>
${kpiCards()}
<section class="panel"><h2>GDP keeps climbing: CNY trillion, current prices</h2>
${barChart(GDP_YEARS, GDP_TN, '#2563eb', oneDp)}
<p>The economy has almost doubled in a decade, from CNY 68.9 tn in 2015 to CNY 134.9 tn in 2024. Growth slowed to 2.2% in 2020, rebounded to 8.4% in 2021, and settled at 5.0% in 2024. <a href="#/economy">More on the economy</a>.</p></section>
<section class="panel split"><div><h2>Services are more than half the economy</h2>${donut(SECTORS_2024)}</div><div>${legend(SECTORS_2024)}<p>Farming is down to 6.8% of GDP; services, from transport to software, are 56.7%.</p></div></section>
<section class="panel"><h2>Population peaked in 2021</h2>
${lineChart(POP_YEARS, POP_M, '#7c3aed', (v) => v.toLocaleString('en-US'))}
<p>After decades of growth the population topped out at 1,412.6 million in 2021 and has eased since, to 1,408.3 million at the end of 2024. <a href="#/people">More on population and work</a>.</p></section>
<section class="panel"><h2>Where to go next</h2>
<ul class="links">
<li><a href="#/economy">Economy</a>: output, sectors, incomes and demand.</li>
<li><a href="#/people">People &amp; work</a>: population, ageing, jobs and pay.</li>
<li><a href="#/trade">Trade &amp; prices</a>: exports, imports, inflation.</li>
<li><a href="#/provinces">Provinces</a>: all twenty in one sortable table.</li>
<li><a href="#/explorer">Explorer</a>: pick a series and chart it your way.</li>
</ul></section>`;
}

export function economy() {
  return `<p class="crumb"><a href="#/">Overview</a> / Economy</p>
<h1>The economy</h1>
<p class="lede">Output, the three sectors, what households earn and what the country spends.</p>
<section class="panel"><h2>Real growth, percent a year</h2>
${barChart(GDP_YEARS, GDP_GROWTH, '#3e9b4f', (v) => `${oneDp(v)}%`)}
<p>The 2020 dip and the 2021 rebound are the pandemic, in one chart. Since then growth has run at 3.0%, 5.2% and 5.0%.</p></section>
<section class="panel split"><div><h2>GDP by sector, 2024</h2>${donut(SECTORS_2024)}</div><div>${legend(SECTORS_2024)}
<h3>Household income</h3>
${factRows(WORK_2024.slice(4))}</div></section>
<section class="panel"><h2>Demand in 2024</h2>${factRows(DEMAND_2024)}
<p>Retail sales of CNY 48.79 tn make consumption the largest single block of demand; fixed-asset investment of CNY 51.44 tn is close behind. <a href="#/trade">Trade and prices</a> covers the external side.</p></section>`;
}

export function people() {
  return `<p class="crumb"><a href="#/">Overview</a> / People &amp; work</p>
<h1>People &amp; work</h1>
<p class="lede">A population that has stopped growing, is moving to the cities, and is getting older.</p>
<section class="panel"><h2>Births and deaths, millions a year</h2>
${groupedBars(VITAL_YEARS, BIRTHS_M, DEATHS_M, '#38bdf8', '#be3455', 'Births', 'Deaths', oneDp)}
<p>Births fell from 17.9 million in 2016 to 9.0 million in 2023, with a small rise to 9.5 million in 2024, the year of the dragon. Deaths first passed births in 2022.</p></section>
<section class="panel split"><div><h2>Who is how old, end of 2024</h2>${donut(AGE_2024)}</div><div>${legend(AGE_2024)}
<p>People aged 60 and over are 310.3 million, 22.0% of the population; those 65 and over are 220.2 million, 15.6%.</p></div></section>
<section class="panel"><h2>Moving to town: urban share of the population</h2>
${lineChart(URBAN_YEARS, URBAN_PCT, '#e8833a', (v) => `${oneDp(v)}%`)}
<p>Two of every three people now live in a town or city, up from just over half a decade ago.</p></section>
<section class="panel"><h2>Work in 2024</h2>${factRows(WORK_2024)}</section>`;
}

export function trade() {
  return `<p class="crumb"><a href="#/">Overview</a> / Trade &amp; prices</p>
<h1>Trade &amp; prices</h1>
<p class="lede">The world's largest goods trader, and an inflation rate close to zero.</p>
<section class="panel"><h2>Goods exports and imports, CNY trillion</h2>
${groupedBars(TRADE_YEARS, EXPORTS_TN, IMPORTS_TN, '#0e7490', '#94a3b8', 'Exports', 'Imports', oneDp)}
<p>Total goods trade reached CNY 43.85 tn in 2024: exports of CNY 25.45 tn, up 7.1%, and imports of CNY 18.39 tn, up 2.3%, leaving a surplus of about CNY 7.1 tn.</p></section>
<section class="panel"><h2>Consumer and producer prices, percent a year</h2>
${groupedBars(PRICE_YEARS, CPI_PCT, PPI_PCT, '#be3455', '#2563eb', 'CPI (shoppers)', 'PPI (factory gate)', (v) => `${oneDp(v)}%`)}
<p>Consumer inflation has been 0.2% two years running. Factory-gate prices have fallen since 2023 after the 2021 spike, when producer prices rose 8.1%.</p></section>
<section class="panel"><h2>Reading the two together</h2>
<p>Strong exports with flat consumer prices is the recent pattern: factories compete hard on price abroad and at home, while services and food keep the shopping basket almost unchanged. See the <a href="#/provinces">provinces</a> for where the exporting economies sit.</p></section>`;
}

export function provinces(rows, sortKey) {
  const keyOf = (p) => (sortKey === 'percap' ? p.gdp / p.pop : p[sortKey]);
  const sorted = [...rows].sort((a, b) => keyOf(b) - keyOf(a));
  const top = sorted.slice(0, 10).map((p) => ({ name: p.name, value: p.gdp }));
  const body = sorted.map((p, i) => `<tr><td>${i + 1}</td><td><strong>${esc(p.name)}</strong></td><td>${p.gdp.toFixed(2)}</td><td>${p.pop.toFixed(1)}</td><td>${Math.round((p.gdp * 1e6) / p.pop).toLocaleString('en-US')}</td><td class="note-cell">${esc(p.note)}</td></tr>`).join('');
  const btn = (key, label) => `<button type="button" class="sort-btn${sortKey === key ? ' active' : ''}" data-sort="${key}">${label}</button>`;
  return `<p class="crumb"><a href="#/">Overview</a> / Provinces</p>
<h1>The provinces, 2024</h1>
<p class="lede">Twenty provinces and province-level cities and regions, ranked. Use the buttons to re-sort the table; GDP per person is worked out from the two columns beside it.</p>
<div class="controls" role="group" aria-label="Sort the table">${btn('gdp', 'Sort by GDP')}${btn('pop', 'Sort by population')}${btn('percap', 'Sort by GDP per person')}</div>
<section class="panel"><h2>Top ten by GDP, CNY trillion</h2>
${hBars(top, '#2563eb', (v) => v.toFixed(2))}
<p>Guangdong alone produces more than a tenth of national GDP. Shanghai and Beijing, far smaller in population, lead on GDP per person.</p></section>
<div class="table-wrap"><table class="data"><thead><tr><th>#</th><th>Province</th><th>GDP (CNY tn)</th><th>Population (m)</th><th>GDP per person (CNY)</th><th>Known for</th></tr></thead><tbody>${body}</tbody></table></div>
<p class="fine">Per-person figures use resident population at year end. The table covers the twenty largest provincial economies; smaller provinces and regions are not listed.</p>`;
}

export function explorer(series, mode) {
  const options = EXPLORER.map((s) => `<option value="${s.id}"${s.id === series.id ? ' selected' : ''}>${esc(s.label)}</option>`).join('');
  const chart = mode === 'line'
    ? lineChart(series.years, series.values, series.color, (v) => v)
    : barChart(series.years, series.values, series.color, (v) => v);
  const rows = series.years.map((y, i) => `<tr><td>${y}</td><td>${series.values[i]}</td></tr>`).join('');
  return `<p class="crumb"><a href="#/">Overview</a> / Explorer</p>
<h1>Data explorer</h1>
<p class="lede">Pick a series, then draw it as bars or as a line. The table under the chart is the same numbers.</p>
<div class="controls">
<label>Series <select id="series-select">${options}</select></label>
<button type="button" class="sort-btn${mode === 'bar' ? ' active' : ''}" data-mode="bar">Bars</button>
<button type="button" class="sort-btn${mode === 'line' ? ' active' : ''}" data-mode="line">Line</button>
</div>
<section class="panel"><h2>${esc(series.label)}</h2>${chart}
<div class="table-wrap"><table class="data small"><thead><tr><th>Year</th><th>Value</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

export function about() {
  return `<p class="crumb"><a href="#/">Overview</a> / About the data</p>
<h1>About the data</h1>
<section class="panel"><h2>Where the figures come from</h2>
<p>${esc(META.source)}</p>
<p>Values are rounded for display: GDP to a tenth of a trillion yuan, population to a tenth of a million, percentages to one decimal place. A figure described as "about" is rounded more. Nothing on this site is a forecast, and no figure has been adjusted, modelled or invented: each one is the published headline number for its year, or, for GDP per person in the provinces table, a simple division of two published numbers.</p>
<h2>What the site is</h2>
<p>China in Numbers is an original, self-contained explorer built for this competition. It runs entirely from static files: no account, no network request, nothing loaded from anywhere else. Pages: <a href="#/">Overview</a>, <a href="#/economy">Economy</a>, <a href="#/people">People &amp; work</a>, <a href="#/trade">Trade &amp; prices</a>, <a href="#/provinces">Provinces</a> and the <a href="#/explorer">Explorer</a>.</p></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
