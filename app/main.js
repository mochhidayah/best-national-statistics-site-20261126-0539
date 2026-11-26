/* StatNusa — router hash dan pengikat tampilan. Membaca location.hash,
   merender halaman yang cocok ke #view, menandai tautan aktif, lalu memasang
   perilaku tabel (urut + filter). Tanpa rute yang dikenal, kembali ke beranda. */
'use strict';

(function () {
  const mount = document.getElementById('view');

  function currentRoute() {
    const hash = (location.hash || '#/').replace(/^#\/?/, '');
    const name = hash.split('/')[0].split('?')[0];
    return VIEWS[name] ? name : 'home';
  }

  function render() {
    const route = currentRoute();
    mount.innerHTML = VIEWS[route]();
    wireTables(mount);
    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === route);
    });
    window.scrollTo(0, 0);
    document.title = 'StatNusa — ' + ({
      home: 'Statistik Nasional Indonesia & Dunia',
      penduduk: 'Penduduk Indonesia',
      ekonomi: 'Ekonomi Indonesia',
      sosial: 'Pendidikan & Kesehatan',
      dunia: 'Perbandingan Global',
      sumber: 'Sumber Data & Metodologi'
    })[route];
  }

  window.addEventListener('hashchange', render);
  render();
})();
