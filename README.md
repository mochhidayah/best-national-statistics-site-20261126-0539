[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mochhidayah/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mochhidayah/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# StatNusa — Statistik Nasional Indonesia & Dunia

Portal statistik berbahasa Indonesia yang berjalan penuh tanpa internet: penduduk,
ekonomi, pendidikan, kesehatan, dan perbandingan global — semua angka dikutip dari
BPS, Bank Dunia, dan PBB, lengkap dengan tahun dan sumbernya.

## Isi situs

- **Beranda** — 9 indikator utama Indonesia (penduduk 281,6 juta, PDB US$1.396 miliar,
  inflasi 1,57%, pengangguran 4,91%, kemiskinan 9,03%, IPM 75,02, dan lainnya) plus
  grafik pertumbuhan penduduk 1971–2024.
- **Penduduk** — grafik tren sensus dan 20 provinsi terbesar dengan tabel yang bisa
  diurutkan dan difilter.
- **Ekonomi** — pertumbuhan PDB, inflasi, dan pengangguran 2019–2024; ekspor dan
  cadangan devisa.
- **Pendidikan & Kesehatan** — IPM, harapan hidup, lama sekolah, melek huruf, dan
  perbandingan harapan hidup 8 negara.
- **Perbandingan Global** — 12 negara: penduduk, PDB, PDB per kapita, harapan hidup;
  Indonesia ditandai di tabel.
- **Sumber Data** — asal setiap angka, cara pembulatan, dan batasan data.

## Cara menjalankan

Situs ini berkas statis tanpa build step dan tanpa permintaan jaringan:

```sh
python3 -m http.server 8080 --directory app
```

Lalu buka http://localhost:8080 — di desktop maupun di HP. Semua grafik digambar
sendiri sebagai SVG dari data lokal (`app/data.js`); tidak ada pustaka CDN.

## Struktur

- `app/index.html` — kerangka halaman dan navigasi
- `app/style.css` — seluruh gaya, termasuk tata letak ponsel
- `app/data.js` — semua angka beserta tahun dan sumber
- `app/charts.js` — pembuat grafik batang dan garis (SVG)
- `app/tables.js` — tabel yang bisa diurutkan dan difilter
- `app/views.js` — tampilan tiap halaman (rute hash)
- `app/main.js` — router hash
- `main.ts` — program penyerahan (menyalin `app/` + `screenshots/`, menulis `dossier.json`)
- `screenshots/` — 4 tangkapan layar situs (3 desktop, 1 ponsel)

## Lisensi

MIT — lihat `LICENSE`.
