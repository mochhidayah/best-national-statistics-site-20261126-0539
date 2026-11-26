/* StatNusa — tabel yang bisa diurutkan dan difilter. Satu fungsi,
   sortableTable, menerima kolom dan baris lalu mengembalikan HTML lengkap
   dengan kotak pencari; klik judul kolom mengurutkan naik/turun. */
'use strict';

/* columns: [{key, label, num}] — num menandai kolom angka (rata kanan).
   rows: array objek. highlightKey: nilai kunci baris yang ditandai. */
function sortableTable(id, columns, rows, opts) {
  const o = Object.assign({ searchLabel: 'Cari…', highlightValue: null, highlightKey: '' }, opts || {});
  const head = columns.map(c =>
    '<th class="' + (c.num ? 'num' : '') + '"><button type="button" data-sort="' + c.key + '" data-table="' + id + '">' +
    c.label + ' <span aria-hidden="true">↕</span></button></th>').join('');
  const body = rows.map(r => {
    const hl = o.highlightValue !== null && r[o.highlightKey] === o.highlightValue ? ' class="hl"' : '';
    const cells = columns.map(c => {
      const v = r[c.key];
      return '<td class="' + (c.num ? 'num' : '') + '">' + (c.num ? fmtNum(v) : v) + '</td>';
    }).join('');
    return '<tr' + hl + ' data-search="' + columns.map(c => String(r[c.key])).join(' ').toLowerCase() + '">' + cells + '</tr>';
  }).join('');
  return '<div class="table-tools"><input type="search" placeholder="' + o.searchLabel + '" data-filter="' + id + '" aria-label="' + o.searchLabel + '">' +
    '<span class="count" data-count="' + id + '">Menampilkan ' + rows.length + ' dari ' + rows.length + ' baris</span></div>' +
    '<div class="table-wrap"><table class="data" id="tbl-' + id + '"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div>';
}

/* Pasang perilaku urut + filter untuk semua tabel di halaman. Dipanggil sekali
   setiap kali tampilan diganti. */
function wireTables(root) {
  root.querySelectorAll('input[data-filter]').forEach(input => {
    input.addEventListener('input', () => {
      const table = root.querySelector('#tbl-' + input.dataset.filter);
      const q = input.value.trim().toLowerCase();
      let shown = 0, total = 0;
      table.querySelectorAll('tbody tr').forEach(tr => {
        total++;
        const hit = !q || tr.dataset.search.indexOf(q) !== -1;
        tr.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      const counter = root.querySelector('[data-count="' + input.dataset.filter + '"]');
      if (counter) counter.textContent = 'Menampilkan ' + shown + ' dari ' + total + ' baris';
    });
  });
  root.querySelectorAll('button[data-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      const table = root.querySelector('#tbl-' + btn.dataset.table);
      const key = btn.dataset.sort;
      const body = table.querySelector('tbody');
      const rows = Array.prototype.slice.call(body.querySelectorAll('tr'));
      const colIdx = Array.prototype.indexOf.call(btn.closest('tr').children, btn.closest('th'));
      const asc = btn.dataset.dir !== 'asc';
      rows.sort((a, b) => {
        const av = a.children[colIdx].textContent.trim().replace(/\./g, '').replace(',', '.');
        const bv = b.children[colIdx].textContent.trim().replace(/\./g, '').replace(',', '.');
        const an = parseFloat(av), bn = parseFloat(bv);
        if (!isNaN(an) && !isNaN(bn)) return asc ? an - bn : bn - an;
        return asc ? av.localeCompare(bv, 'id') : bv.localeCompare(av, 'id');
      });
      btn.dataset.dir = asc ? 'asc' : 'desc';
      rows.forEach(r => body.appendChild(r));
    });
  });
}
