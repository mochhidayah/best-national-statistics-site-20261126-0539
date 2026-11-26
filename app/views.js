/* StatNusa — tampilan tiap halaman (rute hash). Setiap fungsi mengembalikan
   HTML untuk satu halaman; router di main.js yang memanggilnya. */
'use strict';

function kpiCards() {
  return '<div class="kpi-grid">' + STATNUSA.kpis.map(k => {
    /* Turunnya inflasi, pengangguran, dan kemiskinan adalah kabar baik:
       warnanya hijau walau panahnya ke bawah. */
    const tone = k.tone || (k.dir === 'up' ? 'up' : 'down');
    return '<div class="kpi"><div class="kpi-label">' + k.label + '</div>' +
    '<div class="kpi-value">' + k.value + ' <small>' + k.unit + '</small></div>' +
    '<div class="kpi-delta ' + tone + '">' + (k.dir === 'up' ? '▲ ' : '▼ ') + k.delta + '</div>' +
    '<div class="kpi-src">Sumber: ' + k.src + '</div></div>';
  }).join('') + '</div>';
}

function viewHome() {
  const trend = STATNUSA.populationTrend.map(p => ({ label: String(p.year), value: p.pop }));
  return '<section class="hero"><h1>Statistik Indonesia, lengkap dan bisa dibaca semua orang</h1>' +
    '<p>Penduduk, ekonomi, pendidikan, dan kesehatan — angka resmi terbaru beserta sumbernya, ' +
    'plus perbandingan dengan negara lain. Tanpa iklan, tanpa pelacak, tanpa internet.</p>' +
    '<p class="hero-meta">Data terakhir diperbarui: <b>' + STATNUSA.updated + '</b> · Sumber utama: <b>BPS</b> dan <b>Bank Dunia</b></p></section>' +
    '<h2>Indonesia dalam angka</h2><p class="lede">Sembilan indikator utama yang paling sering dicari. ' +
    'Klik kartu bagian di bawah untuk penjelasan dan data lengkap tiap topik.</p>' + kpiCards() +
    '<div class="panel"><p class="chart-title">Penduduk Indonesia 1971–2024 (juta jiwa)</p>' +
    lineChart(trend, { unit: ' jt' }) +
    '<p class="chart-src">Sumber: BPS — Sensus Penduduk 1971–2020 dan estimasi 2024 (281,6 juta). ' +
    'Penduduk naik lebih dari dua kali lipat dalam 53 tahun.</p></div>' +
    '<h2>Jelajahi berdasarkan topik</h2><div class="card-grid">' +
    '<a class="link-card" href="#/penduduk"><span class="lc-ico">👥</span><h3>Penduduk</h3><p>Pertumbuhan penduduk dan 20 provinsi terbesar, lengkap dengan tabel yang bisa diurutkan.</p></a>' +
    '<a class="link-card" href="#/ekonomi"><span class="lc-ico">📈</span><h3>Ekonomi</h3><p>Pertumbuhan PDB, inflasi, pengangguran, ekspor, dan cadangan devisa 2019–2024.</p></a>' +
    '<a class="link-card" href="#/sosial"><span class="lc-ico">🎓</span><h3>Pendidikan &amp; Kesehatan</h3><p>IPM, harapan hidup, lama sekolah, dan melek huruf — ukuran kualitas hidup.</p></a>' +
    '<a class="link-card" href="#/dunia"><span class="lc-ico">🌏</span><h3>Perbandingan Global</h3><p>Indonesia melawan 11 negara: penduduk, PDB, PDB per kapita, dan harapan hidup.</p></a>' +
    '<a class="link-card" href="#/sumber"><span class="lc-ico">📚</span><h3>Sumber Data</h3><p>Dari mana setiap angka berasal, bagaimana dibulatkan, dan apa batasannya.</p></a>' +
    '<a class="link-card" href="#/ekonomi"><span class="lc-ico">💡</span><h3>Sorotan: inflasi 1,57%</h3><p>Inflasi 2024 adalah yang terendah dalam enam tahun — di bawah 2% untuk pertama kalinya sejak 2021.</p></a>' +
    '</div>' +
    '<div class="callout teal"><strong>Cara membaca situs ini:</strong> setiap angka membawa tahun dan sumbernya di bawahnya. ' +
    'Tabel bisa diurutkan dengan mengeklik judul kolom, dan difilter lewat kotak pencari. Semua grafik digambar ' +
    'dari data lokal — tidak ada satu pun angka yang diambil dari internet saat halaman dibuka.</div>';
}

function viewPenduduk() {
  const total = STATNUSA.provinces.reduce((s, p) => s + p.pop, 0);
  const top = STATNUSA.provinces.slice(0, 10).map(p => ({ label: p.name.replace('Jawa ', 'J. ').replace('Sumatera ', 'Sum. '), value: p.pop }));
  const rows = STATNUSA.provinces.map((p, i) => ({
    rank: i + 1, name: p.name, pop: p.pop,
    share: Math.round(p.pop / 281.6 * 1000) / 10
  }));
  return '<h2>Penduduk Indonesia</h2><p class="lede">Jumlah penduduk 281,6 juta jiwa (BPS, 2024). ' +
    'Lebih dari separuh tinggal di Pulau Jawa, dan tiga provinsi — Jawa Barat, Jawa Timur, Jawa Tengah — ' +
    'menampung hampir separuh penduduk nasional.</p>' +
    '<div class="panel"><p class="chart-title">Pertumbuhan penduduk 1971–2024 (juta jiwa)</p>' +
    lineChart(STATNUSA.populationTrend.map(p => ({ label: String(p.year), value: p.pop })), { unit: ' jt' }) +
    '<p class="chart-src">Sumber: BPS, Sensus Penduduk 1971–2020 dan estimasi 2024.</p></div>' +
    '<div class="panel"><p class="chart-title">10 provinsi berpenduduk terbesar, 2024 (juta jiwa)</p>' +
    barChart(top, { unit: ' jt', highlightLast: false }) +
    '<p class="chart-src">Sumber: BPS, estimasi penduduk pertengahan 2024.</p></div>' +
    '<h3>20 provinsi terbesar</h3><p class="section-note">Tabel menampilkan ' + rows.length +
    ' provinsi terbesar; jumlahnya ' + fmtNum(Math.round(total * 10) / 10) + ' juta jiwa, sekitar ' +
    Math.round(total / 281.6 * 100) + '% dari total nasional. Pangsa dihitung terhadap 281,6 juta jiwa. ' +
    'Klik judul kolom untuk mengurutkan; ketik di kotak pencari untuk memfilter.</p>' +
    sortableTable('prov', [
      { key: 'rank', label: '#', num: true },
      { key: 'name', label: 'Provinsi' },
      { key: 'pop', label: 'Penduduk (juta)', num: true },
      { key: 'share', label: 'Pangsa (%)', num: true }
    ], rows, { searchLabel: 'Cari provinsi…' }) +
    '<p class="chart-src">Sumber: BPS, estimasi 2024 (dibulatkan satu desimal).</p>';
}

function viewEkonomi() {
  const growth = STATNUSA.gdpGrowth.map(p => ({ label: String(p.year), value: p.v }));
  const infl = STATNUSA.inflation.map(p => ({ label: String(p.year), value: p.v }));
  const unemp = STATNUSA.unemployment.map(p => ({ label: String(p.year), value: p.v }));
  const facts = STATNUSA.econFacts.map(f =>
    '<div class="kpi"><div class="kpi-label">' + f.label + '</div>' +
    '<div class="kpi-value" style="font-size:24px">' + f.value + '</div>' +
    '<div class="kpi-src">Sumber: ' + f.src + '</div></div>').join('');
  return '<h2>Ekonomi Indonesia</h2><p class="lede">PDB 2024 mencapai Rp22.139 triliun (sekitar US$1.396 miliar) ' +
    'dengan pertumbuhan 5,03%. Ekonomi pulih penuh dari kontraksi 2020 dan tumbuh di atas 5% tiga tahun berturut-turut.</p>' +
    '<div class="panel"><p class="chart-title">Pertumbuhan ekonomi 2019–2024 (% per tahun)</p>' +
    barChart(growth, { unit: '%' }) +
    '<p class="chart-src">Sumber: BPS. Tahun 2020 mencatat kontraksi −2,07% akibat pandemi Covid-19.</p></div>' +
    '<div class="panel"><p class="chart-title">Inflasi 2019–2024 (% year-on-year)</p>' +
    barChart(infl, { unit: '%' }) +
    '<p class="chart-src">Sumber: BPS. Inflasi 2024 (1,57%) adalah yang terendah dalam enam tahun terakhir.</p></div>' +
    '<div class="panel"><p class="chart-title">Tingkat pengangguran terbuka 2019–2024 (%, Agustus)</p>' +
    lineChart(unemp, { unit: '%' }) +
    '<p class="chart-src">Sumber: BPS, Sakernas Agustus. Pengangguran turun ke 4,91% pada 2024 — terendah sejak 2019.</p></div>' +
    '<h3>Angka penting lainnya</h3><div class="kpi-grid">' + facts + '</div>' +
    '<div class="callout"><strong>Mengapa 2020 anjlok?</strong> Pandemi Covid-19 membuat ekonomi Indonesia ' +
    'terkontraksi 2,07% — kontraksi tahunan pertama sejak krisis 1998. Pemulihan dimulai 2021 (3,70%) dan ' +
    'menguat 2022 (5,31%) seiring pulihnya konsumsi rumah tangga dan ekspor komoditas.</div>';
}

function viewSosial() {
  const rows = STATNUSA.social.map(s => ({ indicator: s.indicator, value: s.value, year: String(s.year), src: s.src }));
  const life = STATNUSA.countries.slice().sort((a, b) => b.life - a.life).slice(0, 8)
    .map(c => ({ label: c.name === 'Amerika Serikat' ? 'AS' : c.name, value: c.life }));
  return '<h2>Pendidikan &amp; Kesehatan</h2><p class="lede">Kualitas hidup diukur bukan hanya dari uang. ' +
    'IPM Indonesia 2024 mencapai 75,02 — masuk kategori “tinggi” menurut standar UNDP (di atas 70) — ' +
    'didorong harapan hidup 73,93 tahun dan rata-rata lama sekolah 9,12 tahun.</p>' +
    '<div class="panel"><p class="chart-title">Harapan hidup saat lahir, 8 negara tertinggi (tahun)</p>' +
    barChart(life, { unit: ' thn' }) +
    '<p class="chart-src">Sumber: PBB, World Population Prospects 2024. Indonesia (73,9 tahun) berada di bawah Jepang (84,0) dan di atas India (67,7).</p></div>' +
    '<h3>Indikator sosial utama Indonesia</h3>' +
    sortableTable('sos', [
      { key: 'indicator', label: 'Indikator' },
      { key: 'value', label: 'Nilai' },
      { key: 'year', label: 'Tahun' },
      { key: 'src', label: 'Sumber' }
    ], rows, { searchLabel: 'Cari indikator…' }) +
    '<div class="callout teal"><strong>Apa itu IPM?</strong> Indeks Pembangunan Manusia menggabungkan tiga hal: ' +
    'umur panjang dan hidup sehat (harapan hidup), pengetahuan (lama sekolah), dan standar hidup layak ' +
    '(pengeluaran per kapita). Skalanya 0–100; Indonesia naik dari 71,92 pada 2019 menjadi 75,02 pada 2024.</div>';
}

function viewDunia() {
  const byPop = STATNUSA.countries.slice().sort((a, b) => b.pop - a.pop).slice(0, 8)
    .map(c => ({ label: c.name === 'Amerika Serikat' ? 'AS' : c.name, value: c.pop }));
  const rows = STATNUSA.countries.map(c => ({
    name: c.name, pop: c.pop, gdp: c.gdp, perCapita: c.perCapita, life: c.life
  }));
  return '<h2>Perbandingan Global</h2><p class="lede">Indonesia adalah negara berpenduduk terbesar ke-4 di dunia ' +
    '(283 juta jiwa, PBB 2024) dan ekonomi terbesar ke-16 (PDB US$1,4 triliun, Bank Dunia 2024). ' +
    'PDB per kapitanya masih jauh di bawah negara maju — ruang tumbuh yang besar.</p>' +
    '<div class="panel"><p class="chart-title">Negara berpenduduk terbesar, 2024 (juta jiwa)</p>' +
    barChart(byPop, { unit: ' jt' }) +
    '<p class="chart-src">Sumber: PBB, World Population Prospects 2024. Indonesia (283 juta) berada di bawah India, Tiongkok, dan AS.</p></div>' +
    '<h3>Tabel perbandingan 12 negara</h3><p class="section-note">Klik judul kolom untuk mengurutkan — misalnya klik ' +
    '“PDB per kapita” untuk melihat siapa paling kaya, atau “Harapan hidup” untuk melihat siapa paling panjang umur. ' +
    'Indonesia ditandai dengan latar kuning.</p>' +
    sortableTable('cty', [
      { key: 'name', label: 'Negara' },
      { key: 'pop', label: 'Penduduk (juta)', num: true },
      { key: 'gdp', label: 'PDB (miliar US$)', num: true },
      { key: 'perCapita', label: 'PDB per kapita (US$)', num: true },
      { key: 'life', label: 'Harapan hidup (tahun)', num: true }
    ], rows, { searchLabel: 'Cari negara…', highlightKey: 'name', highlightValue: 'Indonesia' }) +
    '<p class="chart-src">Penduduk &amp; harapan hidup: PBB WPP 2024. PDB &amp; PDB per kapita: Bank Dunia 2024, dibulatkan.</p>';
}

function viewSumber() {
  const list = STATNUSA.sources.map(s =>
    '<li><strong>' + s.name + '</strong> — ' + s.note + ' <span class="src-tag">(' + s.url + ')</span></li>').join('');
  return '<h2>Sumber Data &amp; Metodologi</h2><p class="lede">StatNusa mengutip angka resmi dan menampilkannya ' +
    'apa adanya, dengan tahun dan sumber di setiap angka. Tidak ada angka yang dikarang.</p>' +
    '<div class="panel"><h3>Sumber yang dikutip</h3><ul class="src-list">' + list + '</ul></div>' +
    '<div class="panel"><h3>Bagaimana angka diolah</h3><ul>' +
    '<li>Angka penduduk provinsi dibulatkan ke satu desimal; total 20 provinsi terbesar dihitung dari angka yang dibulatkan itu.</li>' +
    '<li>PDB per kapita dan PDB negara pembanding dibulatkan ke ratusan dolar terdekat.</li>' +
    '<li>Pangsa provinsi dihitung terhadap total nasional 281,6 juta jiwa (BPS, 2024).</li>' +
    '<li>Semua grafik digambar dari data yang tersimpan di berkas situs sendiri (data.js); tidak ada pengambilan data dari internet.</li>' +
    '</ul></div>' +
    '<div class="panel"><h3>Batasan</h3><ul>' +
    '<li>Tabel provinsi hanya menampilkan 20 provinsi terbesar; data 38 provinsi lengkap tersedia di publikasi BPS.</li>' +
    '<li>Angka 2024 untuk sebagian indikator adalah estimasi atau rilis awal BPS dan dapat direvisi pada rilis berikutnya.</li>' +
    '<li>Perbandingan antarnegara memakai tahun yang sama (2024) agar adil, tetapi metode sensus tiap negara berbeda.</li>' +
    '</ul></div>' +
    '<div class="callout"><strong>Bukan situs resmi.</strong> StatNusa adalah portal independen berbahasa Indonesia. ' +
    'Untuk angka resmi yang mengikat, rujuk langsung ke bps.go.id atau data.worldbank.org.</div>';
}

const VIEWS = {
  home: viewHome, penduduk: viewPenduduk, ekonomi: viewEkonomi,
  sosial: viewSosial, dunia: viewDunia, sumber: viewSumber
};
