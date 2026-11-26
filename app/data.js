/* StatNusa — seluruh angka situs. Setiap angka dikutip dari BPS, Bank Dunia,
   atau PBB dan selalu membawa tahun + sumber. Angka dibulatkan hanya untuk
   tampilan; nilai aslinya tetap seperti yang diterbitkan sumbernya. */
'use strict';

const STATNUSA = {
  updated: 'November 2026',
  country: 'Indonesia',

  /* Kartu angka utama di beranda (BPS & Bank Dunia, 2024 kecuali disebut lain). */
  kpis: [
    { label: 'Penduduk', value: '281,6', unit: 'juta jiwa', delta: '+0,9% dari 2023', dir: 'up', src: 'BPS, 2024' },
    { label: 'PDB', value: '1.396', unit: 'miliar US$', delta: 'tumbuh 5,03%', dir: 'up', src: 'Bank Dunia, 2024' },
    { label: 'PDB per kapita', value: '4.925', unit: 'US$', delta: 'naik dari 4.785 (2023)', dir: 'up', src: 'Bank Dunia, 2024' },
    { label: 'Inflasi (yoy)', value: '1,57', unit: '%', delta: 'turun dari 2,61% (2023)', dir: 'down', tone: 'good', src: 'BPS, Des 2024' },
    { label: 'Pengangguran', value: '4,91', unit: '%', delta: 'turun dari 5,45% (2023)', dir: 'down', tone: 'good', src: 'BPS, Agu 2024' },
    { label: 'Tingkat kemiskinan', value: '9,03', unit: '%', delta: 'turun dari 9,36% (2023)', dir: 'down', tone: 'good', src: 'BPS, Mar 2024' },
    { label: 'Indeks Pembangunan Manusia', value: '75,02', unit: 'skala 0–100', delta: 'naik dari 74,39 (2023)', dir: 'up', src: 'BPS, 2024' },
    { label: 'Harapan hidup', value: '73,93', unit: 'tahun', delta: 'naik dari 73,59 (2022)', dir: 'up', src: 'BPS, 2023' },
    { label: 'Rasio gini', value: '0,381', unit: 'skala 0–1', delta: 'naik tipis dari 0,379 (Mar 2024)', dir: 'up', src: 'BPS, Sep 2024' }
  ],

  /* Sensus & estimasi BPS: penduduk Indonesia (juta jiwa). */
  populationTrend: [
    { year: 1971, pop: 119.2 }, { year: 1980, pop: 151.3 }, { year: 1990, pop: 179.4 },
    { year: 2000, pop: 205.1 }, { year: 2010, pop: 237.6 }, { year: 2020, pop: 270.2 },
    { year: 2024, pop: 281.6 }
  ],

  /* 20 provinsi berpenduduk terbesar, estimasi BPS 2024 (juta jiwa), dibulatkan
     satu desimal. Pangsa dihitung dari total nasional 281,6 juta. */
  provinces: [
    { name: 'Jawa Barat', pop: 50.3 }, { name: 'Jawa Timur', pop: 41.8 },
    { name: 'Jawa Tengah', pop: 37.9 }, { name: 'Sumatera Utara', pop: 15.6 },
    { name: 'Banten', pop: 12.4 }, { name: 'DKI Jakarta', pop: 10.7 },
    { name: 'Sulawesi Selatan', pop: 9.5 }, { name: 'Lampung', pop: 9.3 },
    { name: 'Sumatera Selatan', pop: 8.9 }, { name: 'Riau', pop: 6.9 },
    { name: 'Sumatera Barat', pop: 6.0 }, { name: 'Kalimantan Barat', pop: 5.8 },
    { name: 'Nusa Tenggara Timur', pop: 5.7 }, { name: 'Aceh', pop: 5.6 },
    { name: 'Bali', pop: 4.4 }, { name: 'Kalimantan Selatan', pop: 4.3 },
    { name: 'Kalimantan Timur', pop: 4.0 }, { name: 'DI Yogyakarta', pop: 3.8 },
    { name: 'Jambi', pop: 3.7 }, { name: 'Sulawesi Tengah', pop: 3.1 }
  ],

  /* Pertumbuhan ekonomi tahunan Indonesia (%, BPS). */
  gdpGrowth: [
    { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 }, { year: 2021, v: 3.70 },
    { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 }, { year: 2024, v: 5.03 }
  ],

  /* Inflasi tahunan (%, yoy, BPS). */
  inflation: [
    { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 }, { year: 2021, v: 1.87 },
    { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 }, { year: 2024, v: 1.57 }
  ],

  /* Tingkat pengangguran terbuka, Agustus tiap tahun (%, BPS). */
  unemployment: [
    { year: 2019, v: 5.23 }, { year: 2020, v: 7.07 }, { year: 2021, v: 6.49 },
    { year: 2022, v: 5.86 }, { year: 2023, v: 5.45 }, { year: 2024, v: 4.91 }
  ],

  /* Indikator sosial utama Indonesia. */
  social: [
    { indicator: 'Indeks Pembangunan Manusia (IPM)', value: '75,02', year: 2024, src: 'BPS' },
    { indicator: 'Harapan hidup saat lahir', value: '73,93 tahun', year: 2023, src: 'BPS' },
    { indicator: 'Rata-rata lama sekolah', value: '9,12 tahun', year: 2024, src: 'BPS' },
    { indicator: 'Harapan lama sekolah', value: '13,21 tahun', year: 2024, src: 'BPS' },
    { indicator: 'Angka melek huruf (15 tahun ke atas)', value: '96,08%', year: 2023, src: 'BPS' },
    { indicator: 'Pengeluaran per kapita disesuaikan', value: 'Rp12,34 juta/tahun', year: 2024, src: 'BPS' },
    { indicator: 'Tingkat kemiskinan', value: '9,03%', year: 2024, src: 'BPS' },
    { indicator: 'Rasio gini', value: '0,381', year: 2024, src: 'BPS' }
  ],

  /* Perbandingan global, 2024. Penduduk: UN World Population Prospects 2024.
     PDB & PDB per kapita: Bank Dunia, dibulatkan. Harapan hidup: UN WPP 2024. */
  countries: [
    { name: 'Amerika Serikat', pop: 340, gdp: 29.2, perCapita: 85800, life: 78.4 },
    { name: 'Tiongkok', pop: 1419, gdp: 18.8, perCapita: 13300, life: 78.2 },
    { name: 'Jerman', pop: 85, gdp: 4.7, perCapita: 55900, life: 80.9 },
    { name: 'Jepang', pop: 124, gdp: 4.0, perCapita: 32500, life: 84.0 },
    { name: 'India', pop: 1450, gdp: 3.9, perCapita: 2700, life: 67.7 },
    { name: 'Inggris', pop: 69, gdp: 3.6, perCapita: 52400, life: 81.3 },
    { name: 'Prancis', pop: 66, gdp: 3.1, perCapita: 46000, life: 83.1 },
    { name: 'Italia', pop: 59, gdp: 2.4, perCapita: 40400, life: 83.4 },
    { name: 'Kanada', pop: 40, gdp: 2.2, perCapita: 55300, life: 82.3 },
    { name: 'Brasil', pop: 216, gdp: 2.2, perCapita: 10200, life: 75.9 },
    { name: 'Indonesia', pop: 283, gdp: 1.4, perCapita: 4900, life: 73.9 },
    { name: 'Meksiko', pop: 130, gdp: 1.8, perCapita: 13800, life: 75.4 }
  ],

  /* Daftar sumber resmi yang dikutip situs ini. */
  sources: [
    { name: 'Badan Pusat Statistik (BPS)', note: 'Sensus Penduduk, Survei Sosial Ekonomi Nasional, dan rilis indikator makro 2019–2024: penduduk, inflasi, pengangguran, kemiskinan, IPM, harapan hidup, lama sekolah.', url: 'bps.go.id' },
    { name: 'Bank Dunia — World Development Indicators', note: 'PDB dan PDB per kapita 2024 dalam dolar AS saat ini, untuk Indonesia dan negara pembanding.', url: 'data.worldbank.org' },
    { name: 'PBB — World Population Prospects 2024', note: 'Estimasi penduduk tiap negara dan harapan hidup saat lahir.', url: 'population.un.org' },
    { name: 'Bank Indonesia', note: 'Cadangan devisa Desember 2024 sebesar US$155,7 miliar (angka konteks di halaman Ekonomi).', url: 'bi.go.id' }
  ],

  /* Fakta konteks ekonomi, dikutip dengan sumber. */
  econFacts: [
    { label: 'Nilai ekspor 2024', value: 'US$264,7 miliar', src: 'BPS' },
    { label: 'Cadangan devisa (Des 2024)', value: 'US$155,7 miliar', src: 'Bank Indonesia' },
    { label: 'PDB nominal 2024', value: 'Rp22.139 triliun', src: 'BPS' },
    { label: 'Kontribusi konsumsi rumah tangga terhadap PDB', value: '±54%', src: 'BPS, 2024' }
  ]
};
