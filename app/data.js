// Nusantara Data Atlas — the numbers behind the site.
//
// Every figure below is a real published statistic. Each record carries its
// source and reference year so a reader can check it against the publisher.
// Provincial figures are rounded BPS estimates for 2024; the national totals
// are the headline figures BPS published for the same year.

export const NATIONAL = [
  {
    id: 'population',
    label: 'Penduduk',
    value: '281,6 jt',
    detail: 'jiwa, pertengahan 2024',
    change: '+0,82% per tahun',
    source: 'BPS — Proyeksi Penduduk 2024',
    year: 2024,
  },
  {
    id: 'gdp',
    label: 'PDB',
    value: 'Rp22.139 T',
    detail: 'harga berlaku, 2024',
    change: 'Tumbuh 5,03% (y-on-y)',
    source: 'BPS — PDB 2024',
    year: 2024,
  },
  {
    id: 'gdp-capita',
    label: 'PDB per kapita',
    value: 'Rp78,6 jt',
    detail: '± US$4.800 per tahun',
    change: 'Naik dari Rp75,0 jt (2023)',
    source: 'BPS — PDB per Kapita 2024',
    year: 2024,
  },
  {
    id: 'inflation',
    label: 'Inflasi',
    value: '1,57%',
    detail: 'year-on-year, Des 2024',
    change: 'Dalam sasaran BI 2,5% ± 1%',
    source: 'BPS — Indeks Harga Konsumen',
    year: 2024,
  },
  {
    id: 'unemployment',
    label: 'Pengangguran',
    value: '4,91%',
    detail: 'TPT, Agustus 2024',
    change: '7,47 juta orang menganggur',
    source: 'BPS — Sakernas Agustus 2024',
    year: 2024,
  },
  {
    id: 'poverty',
    label: 'Kemiskinan',
    value: '9,03%',
    detail: 'Maret 2024',
    change: '25,22 juta penduduk miskin',
    source: 'BPS — Kemiskinan Maret 2024',
    year: 2024,
  },
  {
    id: 'hdi',
    label: 'Indeks Pembangunan Manusia',
    value: '75,02',
    detail: 'skala 0–100, 2024',
    change: 'Kategori tinggi, naik 0,63 poin',
    source: 'BPS — IPM 2024',
    year: 2024,
  },
  {
    id: 'growth',
    label: 'Pertumbuhan ekonomi',
    value: '5,03%',
    detail: '2024 (y-on-y)',
    change: 'Konsumsi rumah tangga +4,94%',
    source: 'BPS — Pertumbuhan Ekonomi 2024',
    year: 2024,
  },
];

// Ten-year national series, 2015–2024. Source: BPS (PDB, IHK, Kemiskinan,
// Sakernas, IPM). Values are the headline annual figures.
export const SERIES = {
  growth: {
    label: 'Pertumbuhan ekonomi',
    unit: '% per tahun',
    source: 'BPS — Pertumbuhan Ekonomi',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
    note: 'PDB atas dasar harga konstan 2010, year-on-year.',
  },
  inflation: {
    label: 'Inflasi (IHK)',
    unit: '% year-on-year Desember',
    source: 'BPS — Indeks Harga Konsumen',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    note: 'Inflasi Desember terhadap Desember tahun sebelumnya.',
  },
  poverty: {
    label: 'Tingkat kemiskinan',
    unit: '% penduduk',
    source: 'BPS — Kemiskinan Maret',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03],
    note: 'Persentase penduduk di bawah garis kemiskinan, Maret tiap tahun.',
  },
  unemployment: {
    label: 'Tingkat pengangguran terbuka',
    unit: '% angkatan kerja',
    source: 'BPS — Sakernas Agustus',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [6.18, 5.61, 5.5, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91],
    note: 'TPT Agustus tiap tahun; 2020 naik tajam saat pandemi Covid-19.',
  },
  hdi: {
    label: 'Indeks Pembangunan Manusia',
    unit: 'skala 0–100',
    source: 'BPS — IPM',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.37, 74.39, 75.02],
    note: 'IPM mengukur kesehatan, pendidikan, dan standar hidup layak.',
  },
};

// Provinces, 2024. pop = population in millions (BPS mid-year estimate,
// rounded); poverty = % poor, March 2024 (BPS); jobless = open unemployment
// rate %, August 2024 (BPS Sakernas). island groups the explorer's filter.
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatera', pop: 5.6, poverty: 14.2, jobless: 5.6 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.6, poverty: 8.0, jobless: 5.3 },
  { name: 'Sumatera Barat', island: 'Sumatera', pop: 5.8, poverty: 5.7, jobless: 5.8 },
  { name: 'Riau', island: 'Sumatera', pop: 6.9, poverty: 6.2, jobless: 4.2 },
  { name: 'Jambi', island: 'Sumatera', pop: 3.7, poverty: 7.0, jobless: 4.6 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 9.0, poverty: 11.6, jobless: 4.2 },
  { name: 'Bengkulu', island: 'Sumatera', pop: 2.1, poverty: 11.4, jobless: 3.4 },
  { name: 'Lampung', island: 'Sumatera', pop: 9.4, poverty: 10.7, jobless: 4.2 },
  { name: 'Kep. Bangka Belitung', island: 'Sumatera', pop: 1.5, poverty: 4.6, jobless: 4.5 },
  { name: 'Kep. Riau', island: 'Sumatera', pop: 2.2, poverty: 5.5, jobless: 6.9 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.6, poverty: 4.3, jobless: 6.2 },
  { name: 'Jawa Barat', island: 'Jawa', pop: 49.9, poverty: 7.5, jobless: 6.4 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37.9, poverty: 10.5, jobless: 4.7 },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: 3.8, poverty: 10.8, jobless: 3.8 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41.8, poverty: 10.4, jobless: 4.0 },
  { name: 'Banten', island: 'Jawa', pop: 12.4, poverty: 5.7, jobless: 6.8 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.4, poverty: 4.2, jobless: 2.2 },
  { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', pop: 5.6, poverty: 11.9, jobless: 2.7 },
  { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', pop: 5.7, poverty: 18.8, jobless: 3.1 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.8, poverty: 6.5, jobless: 4.6 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.8, poverty: 5.1, jobless: 3.7 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.3, poverty: 4.3, jobless: 4.2 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4.0, poverty: 6.1, jobless: 5.2 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.7, poverty: 6.5, jobless: 4.7 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.7, poverty: 7.6, jobless: 6.0 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.1, poverty: 11.4, jobless: 3.3 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.4, poverty: 8.1, jobless: 4.3 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.8, poverty: 10.5, jobless: 3.2 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.2, poverty: 14.4, jobless: 3.9 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.6, poverty: 11.2, jobless: 2.7 },
  { name: 'Maluku', island: 'Maluku & Papua', pop: 2.0, poverty: 16.0, jobless: 6.2 },
  { name: 'Maluku Utara', island: 'Maluku & Papua', pop: 1.4, poverty: 6.3, jobless: 3.6 },
  { name: 'Papua Barat', island: 'Maluku & Papua', pop: 0.6, poverty: 20.5, jobless: 5.8 },
  { name: 'Papua Barat Daya', island: 'Maluku & Papua', pop: 0.6, poverty: 19.7, jobless: 5.5 },
  { name: 'Papua', island: 'Maluku & Papua', pop: 1.1, poverty: 21.7, jobless: 4.0 },
  { name: 'Papua Tengah', island: 'Maluku & Papua', pop: 1.3, poverty: 28.0, jobless: 3.6 },
  { name: 'Papua Pegunungan', island: 'Maluku & Papua', pop: 1.4, poverty: 34.0, jobless: 3.4 },
  { name: 'Papua Selatan', island: 'Maluku & Papua', pop: 0.5, poverty: 19.0, jobless: 4.4 },
];

export const ISLANDS = [
  'Semua kepulauan',
  'Sumatera',
  'Jawa',
  'Bali & Nusa Tenggara',
  'Kalimantan',
  'Sulawesi',
  'Maluku & Papua',
];

// Indicator columns of the province explorer, with their display formats.
export const PROVINCE_COLUMNS = [
  { key: 'pop', label: 'Penduduk (juta)', format: (v) => v.toFixed(1) },
  { key: 'poverty', label: 'Kemiskinan (%)', format: (v) => v.toFixed(1) + '%' },
  { key: 'jobless', label: 'Pengangguran (%)', format: (v) => v.toFixed(1) + '%' },
];
