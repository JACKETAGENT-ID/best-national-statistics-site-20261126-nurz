// Nusantara Data Atlas — router and controls.
//
// Hash routes: #/ (home), #/provinsi, #/tren, #/banding, #/metodologi.
// The province explorer keeps its sort/filter state in memory so sorting,
// searching and island filtering re-render without losing the visitor's
// place. window.__shotReady tells a screenshot script the page is drawn.

import { homeView, provinceView, trendsView, compareView, methodologyView, notFoundView } from './views.js';
import { SERIES } from './data.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.main-nav a')];

const provinceState = { query: '', island: 'Semua kepulauan', sortKey: 'pop', sortDir: 'desc' };
let trendKey = 'growth';
let compareA = 'Jawa Barat';
let compareB = 'Jawa Timur';

function setActive(route) {
  navLinks.forEach((a) => {
    const on = a.getAttribute('href') === '#' + route;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  if (hash.startsWith('#/provinsi')) {
    setActive('/provinsi');
    document.title = 'Penjelajah provinsi | Nusantara Data Atlas';
    app.innerHTML = provinceView(provinceState);
    wireProvince();
  } else if (hash.startsWith('#/tren')) {
    setActive('/tren');
    document.title = 'Tren 10 tahun | Nusantara Data Atlas';
    app.innerHTML = trendsView(trendKey);
    wireTrends();
  } else if (hash.startsWith('#/banding')) {
    setActive('/banding');
    document.title = 'Bandingkan provinsi | Nusantara Data Atlas';
    app.innerHTML = compareView(compareA, compareB);
    wireCompare();
  } else if (hash.startsWith('#/metodologi')) {
    setActive('/metodologi');
    document.title = 'Metodologi & sumber | Nusantara Data Atlas';
    app.innerHTML = methodologyView();
  } else if (hash === '#/' || hash === '') {
    setActive('/');
    document.title = 'Nusantara Data Atlas — Statistik Indonesia';
    app.innerHTML = homeView();
  } else {
    setActive('');
    document.title = 'Tidak ditemukan | Nusantara Data Atlas';
    app.innerHTML = notFoundView();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireProvince() {
  const q = document.getElementById('q');
  const island = document.getElementById('island');
  q.addEventListener('input', () => {
    provinceState.query = q.value;
    render();
    const again = document.getElementById('q');
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  island.addEventListener('change', () => {
    provinceState.island = island.value;
    render();
  });
  app.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (provinceState.sortKey === key) {
        provinceState.sortDir = provinceState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        provinceState.sortKey = key;
        provinceState.sortDir = key === 'name' ? 'asc' : 'desc';
      }
      render();
    });
  });
}

function wireTrends() {
  app.querySelectorAll('[data-series]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (SERIES[btn.dataset.series]) {
        trendKey = btn.dataset.series;
        render();
      }
    });
  });
}

function wireCompare() {
  const a = document.getElementById('cmp-a');
  const b = document.getElementById('cmp-b');
  a.addEventListener('change', () => {
    compareA = a.value;
    render();
  });
  b.addEventListener('change', () => {
    compareB = b.value;
    render();
  });
}

window.addEventListener('hashchange', render);
render();
