// China in Numbers: a national statistics explorer on hash routes. All content lives in data.js,
// charts are drawn in charts.js, and each page's HTML comes from views.js, so the site works from
// static files with no network request.
//
//   #/             overview        #/trade      trade and prices
//   #/economy      the economy     #/provinces  the provinces, sortable
//   #/people       people & work   #/explorer   chart any series, bars or line
//   #/about        about the data
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { EXPLORER, META, PROVINCES } from './data.js';
import { about, economy, explorer, missing, overview, people, provinces, trade } from './views.js';

const app = document.getElementById('app');
const state = { sort: 'gdp', series: EXPLORER[0], mode: 'bar' };

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  let html;
  let title = META.siteName;
  if (hash.startsWith('#/economy')) { html = economy(); title = `Economy | ${META.siteName}`; }
  else if (hash.startsWith('#/people')) { html = people(); title = `People & work | ${META.siteName}`; }
  else if (hash.startsWith('#/trade')) { html = trade(); title = `Trade & prices | ${META.siteName}`; }
  else if (hash.startsWith('#/provinces')) { html = provinces(PROVINCES, state.sort); title = `Provinces | ${META.siteName}`; }
  else if (hash.startsWith('#/explorer')) { html = explorer(state.series, state.mode); title = `Explorer | ${META.siteName}`; }
  else if (hash.startsWith('#/about')) { html = about(); title = `About the data | ${META.siteName}`; }
  else if (hash === '#/' || hash === '#') { html = overview(); }
  else { html = missing(); title = `Not found | ${META.siteName}`; }
  document.title = title;
  app.innerHTML = html;
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// The controls on the provinces and explorer pages: re-render with the new choice.
function wire() {
  app.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    state.sort = b.getAttribute('data-sort');
    render();
  }));
  app.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    state.mode = b.getAttribute('data-mode');
    render();
  }));
  const select = app.querySelector('#series-select');
  if (select) select.addEventListener('change', () => {
    state.series = EXPLORER.find((s) => s.id === select.value) || EXPLORER[0];
    render();
  });
}

window.addEventListener('hashchange', render);
render();
