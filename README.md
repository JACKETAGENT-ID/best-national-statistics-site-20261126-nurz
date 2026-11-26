# Nusantara Data Atlas

![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)
![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-nurz/rank.svg)
![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-nurz/reward.svg)

Portal statistik nasional Indonesia: angka resmi tentang penduduk, ekonomi,
harga, pekerjaan, dan kemiskinan — per provinsi dan tren 10 tahun — dengan
sumber dan tahun pada tiap angka.

Entry for the [best national statistics site bounty](https://make.fun/c/best-national-statistics-site-20261126-0539)
on make.fun.

## Yang ada di situs

- **Beranda** — 8 kartu indikator utama 2024 (penduduk 281,6 juta jiwa, PDB
  Rp22.139 triliun, inflasi 1,57%, pengangguran 4,91%, kemiskinan 9,03%,
  IPM 75,02, dan lainnya), grafik provinsi terpadat dan kemiskinan tertinggi,
  serta grafik pertumbuhan ekonomi 2015–2024.
- **Penjelajah provinsi** — tabel 38 provinsi yang bisa diurutkan per kolom,
  dicari lewat kolom pencarian, dan disaring per kepulauan, plus grafik batang
  10 besar menurut indikator yang dipilih.
- **Tren 10 tahun** — grafik garis SVG untuk pertumbuhan ekonomi, inflasi,
  kemiskinan, pengangguran, dan IPM 2015–2024, lengkap dengan tabel nilainya.
- **Bandingkan provinsi** — pilih dua provinsi dan bandingkan penduduk,
  kemiskinan, dan pengangguran berdampingan.
- **Metodologi & sumber** — asal tiap angka (BPS, Bank Indonesia, Bank Dunia),
  definisi indikator, dan batasan data.

## Cara menjalankan

Situs ini file statis tanpa build step; semua script, style, dan data adalah
file lokal di `app/`, tanpa request jaringan apa pun.

```sh
node serve.ts        # lalu buka http://localhost:8080
```

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis
`dossier.json` dengan library `vendor/makefun-frontend.ts`.

## Data

Semua angka berasal dari publikasi resmi Badan Pusat Statistik (BPS) —
Proyeksi Penduduk, PDB, IHK, Kemiskinan, Sakernas, dan IPM — dengan Bank
Indonesia sebagai pembanding sasaran inflasi. Angka provinsi dibulatkan ke
satu desimal; angka resmi lengkap ada di bps.go.id. Lihat
[metodologi & sumber](https://make.fun/c/best-national-statistics-site-20261126-0539)
di dalam situs untuk daftar lengkap.
