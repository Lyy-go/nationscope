// NationScope's router: reads the hash, asks views.js for the page, and
// wires up that page's controls. Routes:
//
//   #/                          home: leaderboard, search, sort
//   #/rankings?by=<key>        one ranked table per indicator
//   #/country/<slug>           one country's profile
//   #/compare?a=<slug>&b=<slug> two countries side by side
//   #/indicators               what each indicator means
//   #/about                    about the site
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { about, compare, country, home, indicators, missing, rankings } from './views.js';

const app = document.getElementById('app');

function params() {
  const raw = location.hash.split('?')[1] ?? '';
  return new URLSearchParams(raw);
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.split('?')[0];
  const query = params();
  let title = 'NationScope — National Statistics';

  if (path === '#/' || path === '' || path === '#') {
    app.innerHTML = home(query.get('sort') ?? 'populationMillions', query.get('q') ?? '');
    title = 'NationScope — The world in numbers';
    wireHome();
  } else if (path === '#/rankings') {
    app.innerHTML = rankings(query.get('by') ?? 'populationMillions');
    title = 'Rankings — NationScope';
  } else if (path.startsWith('#/country/')) {
    const slug = decodeURIComponent(path.slice('#/country/'.length));
    app.innerHTML = country(slug);
    const name = app.querySelector('h1');
    if (name) title = `${name.textContent} — NationScope`;
  } else if (path === '#/compare') {
    app.innerHTML = compare(query.get('a') ?? 'united-states', query.get('b') ?? 'china');
    title = 'Compare countries — NationScope';
    wireCompare();
  } else if (path === '#/indicators') {
    app.innerHTML = indicators();
    title = 'Indicators & method — NationScope';
  } else if (path === '#/about') {
    app.innerHTML = about();
    title = 'About — NationScope';
  } else {
    app.innerHTML = missing();
    title = 'Not found — NationScope';
  }

  document.title = title;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Home controls: sort buttons re-render with a new sort key, the search
// box re-renders as you type (debounced so it stays responsive).
function wireHome() {
  const search = document.getElementById('home-search');
  const sortKey = new URLSearchParams(location.hash.split('?')[1] ?? '').get('sort') ?? 'populationMillions';
  document.querySelectorAll('[data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      const q = search ? search.value : '';
      location.hash = `#/?sort=${button.dataset.sort}${q ? `&q=${encodeURIComponent(q)}` : ''}`;
    });
  });
  if (search) {
    let timer = null;
    search.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        location.hash = `#/?sort=${sortKey}${search.value ? `&q=${encodeURIComponent(search.value)}` : ''}`;
      }, 250);
    });
    // Keep the caret where the reader left it after a re-render.
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
}

// Compare controls: changing either dropdown re-renders the page at once.
function wireCompare() {
  const form = document.getElementById('compare-form');
  const a = document.getElementById('compare-a');
  const b = document.getElementById('compare-b');
  if (!form || !a || !b) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    location.hash = `#/compare?a=${encodeURIComponent(a.value)}&b=${encodeURIComponent(b.value)}`;
  });
  a.addEventListener('change', () => {
    location.hash = `#/compare?a=${encodeURIComponent(a.value)}&b=${encodeURIComponent(b.value)}`;
  });
  b.addEventListener('change', () => {
    location.hash = `#/compare?a=${encodeURIComponent(a.value)}&b=${encodeURIComponent(b.value)}`;
  });
}

window.addEventListener('hashchange', render);
render();
