// Nusantara Data Atlas — the five pages. Each view is a pure function of
// the data (plus, for the explorer, the visitor's sort/filter state) that
// returns an HTML string; main.js drops it into <main> and wires the
// controls. All figures come from data.js, each with its source and year.

import { NATIONAL, SERIES, PROVINCES, ISLANDS, PROVINCE_COLUMNS } from './data.js';
import { barChart, lineChart } from './charts.js';

function sourceLine(source, year) {
  return `<p class="source">Sumber: ${source} · ${year}</p>`;
}

function indicatorCards() {
  return NATIONAL.map(
    (n) =>
      `<article class="card">
        <h3>${n.label}</h3>
        <p class="big">${n.value}</p>
        <p class="detail">${n.detail}</p>
        <p class="change">${n.change}</p>
        ${sourceLine(n.source, n.year)}
      </article>`,
  ).join('');
}

// ---- Beranda -------------------------------------------------------------
export function homeView() {
  const topPop = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  const poorest = [...PROVINCES].sort((a, b) => b.poverty - a.poverty).slice(0, 5);
  return `
  <section class="hero">
    <p class="kicker">Portal statistik nasional · Indonesia</p>
    <h1>Nusantara Data Atlas</h1>
    <p class="lede">Angka-angka resmi tentang Indonesia — penduduk, ekonomi, harga,
    pekerjaan, dan kemiskinan — dari sumber yang bisa dicek, dalam satu tempat
    yang bisa dibuka di ponsel maupun di desktop.</p>
    <nav class="quick-links" aria-label="Jalan pintas">
      <a href="#/provinsi">Jelajahi 38 provinsi →</a>
      <a href="#/tren">Lihat tren 10 tahun →</a>
      <a href="#/banding">Bandingkan provinsi →</a>
    </nav>
  </section>

  <section aria-labelledby="h-indikator">
    <h2 id="h-indikator">Indikator utama 2024</h2>
    <div class="cards">${indicatorCards()}</div>
  </section>

  <section class="duo" aria-labelledby="h-provinsi">
    <div>
      <h2 id="h-provinsi">Provinsi terpadat</h2>
      ${barChart(topPop.map((p) => ({ label: p.name, value: p.pop })), { unit: ' jt' })}
      <p class="source">Sumber: BPS — Proyeksi Penduduk 2024 (dibulatkan, juta jiwa).
      <a href="#/provinsi">Lihat semua provinsi →</a></p>
    </div>
    <div>
      <h2>Kemiskinan tertinggi</h2>
      ${barChart(poorest.map((p) => ({ label: p.name, value: p.poverty })), { unit: '%', accent: '#b3541e' })}
      <p class="source">Sumber: BPS — Kemiskinan Maret 2024 (% penduduk).
      <a href="#/provinsi">Buka penjelajah provinsi →</a></p>
    </div>
  </section>

  <section aria-labelledby="h-tren">
    <h2 id="h-tren">Pertumbuhan ekonomi 2015–2024</h2>
    ${lineChart(SERIES.growth, { yLabel: '% per tahun' })}
    <p class="source">Sumber: BPS — Pertumbuhan Ekonomi. 2020 jatuh ke −2,07% saat
    pandemi Covid-19, lalu pulih ke atas 5% sejak 2022.
    <a href="#/tren">Lihat semua tren →</a></p>
  </section>

  <section class="note" aria-labelledby="h-tentang">
    <h2 id="h-tentang">Tentang situs ini</h2>
    <p>Nusantara Data Atlas menyusun ulang angka-angka yang diterbitkan Badan
    Pusat Statistik (BPS), Bank Indonesia, dan Bank Dunia agar mudah dibaca:
    tiap angka disertai sumber dan tahunnya. Angka provinsi dibulatkan ke satu
    desimal; untuk angka resmi lengkap, kunjungi
    <a href="#/metodologi">halaman metodologi &amp; sumber</a>.</p>
  </section>`;
}

// ---- Penjelajah provinsi --------------------------------------------------
export function provinceView(state) {
  const { query, island, sortKey, sortDir } = state;
  let rows = PROVINCES.filter(
    (p) =>
      (island === 'Semua kepulauan' || p.island === island) &&
      p.name.toLowerCase().includes(query.toLowerCase()),
  );
  rows = [...rows].sort((a, b) => {
    const d = sortKey === 'name'
      ? a.name.localeCompare(b.name, 'id')
      : a[sortKey] - b[sortKey];
    return sortDir === 'asc' ? d : -d;
  });
  const top = [...rows].sort((a, b) => b[sortKey === 'name' ? 'pop' : sortKey] - a[sortKey === 'name' ? 'pop' : sortKey]).slice(0, 10);
  const chartLabel = sortKey === 'name' ? 'pop' : sortKey;
  const chartCol = PROVINCE_COLUMNS.find((c) => c.key === chartLabel);
  const headers = [
    `<th><button data-sort="name" class="sort">Provinsi ${sortKey === 'name' ? (sortDir === 'asc' ? '▲' : '▼') : ''}</button></th>`,
    ...PROVINCE_COLUMNS.map(
      (c) =>
        `<th><button data-sort="${c.key}" class="sort">${c.label} ${sortKey === c.key ? (sortDir === 'asc' ? '▲' : '▼') : ''}</button></th>`,
    ),
  ].join('');
  const body = rows
    .map(
      (p) =>
        `<tr><td>${p.name}</td><td>${p.pop.toFixed(1)}</td>` +
        `<td>${p.poverty.toFixed(1)}%</td><td>${p.jobless.toFixed(1)}%</td></tr>`,
    )
    .join('');
  return `
  <section>
    <h1>Penjelajah provinsi</h1>
    <p class="lede">Seluruh 38 provinsi Indonesia: penduduk, kemiskinan, dan
    pengangguran tahun 2024. Klik judul kolom untuk mengurutkan, ketik untuk
    mencari, atau saring menurut kepulauan.</p>
    <div class="controls">
      <label>Cari provinsi
        <input id="q" type="search" value="${query}" placeholder="mis. Jawa, Papua…" autocomplete="off">
      </label>
      <label>Kepulauan
        <select id="island">${ISLANDS.map((i) => `<option${i === island ? ' selected' : ''}>${i}</option>`).join('')}</select>
      </label>
      <p class="count" aria-live="polite">${rows.length} dari 38 provinsi ditampilkan</p>
    </div>
    <div class="chart-box">
      <h2>10 besar menurut ${chartCol.label}</h2>
      ${rows.length ? barChart(top.map((p) => ({ label: p.name, value: p[chartLabel] })), {
        unit: chartLabel === 'pop' ? ' jt' : '%',
        accent: chartLabel === 'poverty' ? '#b3541e' : '#0f766e',
      }) : '<p class="empty">Tidak ada provinsi yang cocok dengan pencarian.</p>'}
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>${headers}</tr></thead>
        <tbody>${body || '<tr><td colspan="4" class="empty">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>'}</tbody>
      </table>
    </div>
    <p class="source">Sumber: BPS — Proyeksi Penduduk 2024 (penduduk, dibulatkan);
    BPS — Kemiskinan Maret 2024; BPS — Sakernas Agustus 2024 (pengangguran).
    Angka provinsi dibulatkan ke satu desimal.</p>
  </section>`;
}

// ---- Tren -----------------------------------------------------------------
export function trendsView(key) {
  const s = SERIES[key];
  const buttons = Object.entries(SERIES)
    .map(([k, v]) => `<button data-series="${k}" class="${k === key ? 'active' : ''}" aria-pressed="${k === key}">${v.label}</button>`)
    .join('');
  const tableRows = s.years
    .map((y, i) => `<tr><td>${y}</td><td>${s.values[i].toFixed(2).replace('.', ',')}</td></tr>`)
    .join('');
  return `
  <section>
    <h1>Tren 10 tahun</h1>
    <p class="lede">Perjalanan lima indikator nasional dari 2015 sampai 2024.
    Pilih indikator untuk mengganti grafik dan tabelnya.</p>
    <div class="controls series-picker" role="group" aria-label="Pilih indikator">${buttons}</div>
    <div class="chart-box">
      <h2>${s.label}, 2015–2024</h2>
      ${lineChart(s, { yLabel: s.unit, accent: key === 'poverty' ? '#b3541e' : key === 'inflation' ? '#c2700a' : '#0f766e' })}
      <p class="source">Sumber: ${s.source}. ${s.note}</p>
    </div>
    <div class="table-wrap narrow">
      <table>
        <thead><tr><th>Tahun</th><th>${s.label} (${s.unit})</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
  </section>`;
}

// ---- Perbandingan ---------------------------------------------------------
export function compareView(aName, bName) {
  const options = (selected) =>
    PROVINCES.map((p) => `<option value="${p.name}"${p.name === selected ? ' selected' : ''}>${p.name}</option>`).join('');
  const a = PROVINCES.find((p) => p.name === aName) || PROVINCES[11];
  const b = PROVINCES.find((p) => p.name === bName) || PROVINCES[14];
  const rows = PROVINCE_COLUMNS.map((c) => {
    const max = Math.max(a[c.key], b[c.key]);
    return `<tr>
      <td>${c.label}</td>
      <td><span class="mini-bar" style="width:${((a[c.key] / max) * 100).toFixed(0)}%"></span>${c.format(a[c.key])}</td>
      <td><span class="mini-bar alt" style="width:${((b[c.key] / max) * 100).toFixed(0)}%"></span>${c.format(b[c.key])}</td>
    </tr>`;
  }).join('');
  const share = (p) => ((p.pop / 281.6) * 100).toFixed(1).replace('.', ',');
  return `
  <section>
    <h1>Bandingkan provinsi</h1>
    <p class="lede">Pilih dua provinsi dan lihat berdampingan: penduduk,
    kemiskinan, dan pengangguran tahun 2024.</p>
    <div class="controls compare-pickers">
      <label>Provinsi A <select id="cmp-a">${options(a.name)}</select></label>
      <label>Provinsi B <select id="cmp-b">${options(b.name)}</select></label>
    </div>
    <div class="versus">
      <article class="vs-card"><h2>${a.name}</h2>
        <p class="big">${a.pop.toFixed(1).replace('.', ',')} jt jiwa</p>
        <p class="detail">${share(a)}% penduduk Indonesia · ${a.island}</p></article>
      <p class="vs" aria-hidden="true">VS</p>
      <article class="vs-card"><h2>${b.name}</h2>
        <p class="big">${b.pop.toFixed(1).replace('.', ',')} jt jiwa</p>
        <p class="detail">${share(b)}% penduduk Indonesia · ${b.island}</p></article>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Indikator (2024)</th><th>${a.name}</th><th>${b.name}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="source">Sumber: BPS — Proyeksi Penduduk 2024; Kemiskinan Maret 2024;
    Sakernas Agustus 2024. Pangsa penduduk dihitung terhadap 281,6 juta jiwa.</p>
  </section>`;
}

// ---- Metodologi & sumber --------------------------------------------------
export function methodologyView() {
  return `
  <section>
    <h1>Metodologi &amp; sumber</h1>
    <p class="lede">Dari mana angka-angka di situs ini berasal, bagaimana
    angka itu dihitung, dan apa batasnya.</p>
    <h2>Sumber utama</h2>
    <ul class="sources">
      <li><strong>Badan Pusat Statistik (BPS)</strong> — Proyeksi Penduduk,
      PDB dan Pertumbuhan Ekonomi, Indeks Harga Konsumen, Kemiskinan, Sakernas,
      dan IPM. Publikasi resmi di bps.go.id. Hampir semua angka di situs ini
      berasal dari BPS.</li>
      <li><strong>Bank Indonesia</strong> — sasaran inflasi 2,5% ± 1% yang
      dipakai sebagai pembanding pada kartu inflasi.</li>
      <li><strong>Bank Dunia (World Bank)</strong> — pembanding PDB per kapita
      dalam dolar AS dan konteks internasional.</li>
    </ul>
    <h2>Definisi singkat</h2>
    <dl class="defs">
      <dt>PDB</dt><dd>Nilai tambah seluruh barang dan jasa yang dihasilkan di
      Indonesia dalam setahun. “Harga berlaku” memakai harga tahun berjalan;
      “pertumbuhan” memakai harga konstan 2010.</dd>
      <dt>Inflasi</dt><dd>Perubahan Indeks Harga Konsumen (IHK) Desember
      terhadap Desember tahun sebelumnya.</dd>
      <dt>Tingkat pengangguran terbuka (TPT)</dt><dd>Persentase angkatan kerja
      yang tidak bekerja dan sedang mencari pekerjaan, dari Sakernas Agustus.</dd>
      <dt>Tingkat kemiskinan</dt><dd>Persentase penduduk dengan pengeluaran di
      bawah garis kemiskinan, diukur tiap Maret dan September.</dd>
      <dt>IPM</dt><dd>Indeks komposit kesehatan (angka harapan hidup),
      pendidikan (harapan dan rata-rata lama sekolah), dan standar hidup
      (pengeluaran per kapita), skala 0–100.</dd>
    </dl>
    <h2>Catatan &amp; batasan</h2>
    <ul>
      <li>Angka provinsi dibulatkan ke satu desimal; jumlah provinsi tidak
      selalu sama persis dengan total nasional karena pembulatan.</li>
      <li>Empat provinsi baru di Papua (Papua Selatan, Papua Tengah, Papua
      Pegunungan, Papua Barat Daya) dimekarkan pada 2022; angka sebelum 2022
      untuk wilayah itu tercatat di provinsi induknya.</li>
      <li>Angka 2024 adalah angka resmi terakhir yang diterbitkan BPS saat
      situs ini dibuat; pembaruan berikutnya mengikuti rilis BPS.</li>
    </ul>
    <h2>Pemutakhiran</h2>
    <p>Situs ini diperbarui mengikuti kalender rilis BPS: PDB tiap kuartal,
    inflasi tiap awal bulan, kemiskinan tiap Januari dan Juli, dan Sakernas tiap
    Mei dan November.</p>
  </section>`;
}

export function notFoundView() {
  return `
  <section>
    <h1>Halaman tidak ditemukan</h1>
    <p class="lede">Tautan itu tidak mengarah ke halaman situs ini.</p>
    <p><a href="#/">Kembali ke beranda →</a></p>
  </section>`;
}
