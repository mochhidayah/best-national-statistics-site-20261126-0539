/* StatNusa — pembuat grafik SVG tanpa pustaka luar. Dua jenis grafik:
   batang (barChart) dan garis (lineChart). Keduanya mengembalikan string SVG
   yang bisa disisipkan ke halaman, lengkap dengan sumbu dan label nilai. */
'use strict';

function svgEsc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

function fmtNum(v) {
  return v.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

/* Grafik batang vertikal. points: [{label, value}]. highlightIndex menandai
   satu batang dengan warna amber (mis. tahun terakhir). */
function barChart(points, opts) {
  const o = Object.assign({ width: 760, height: 300, unit: '', altEvery: -1, highlightLast: false }, opts || {});
  const padL = 52, padR = 14, padT = 26, padB = 30;
  const innerW = o.width - padL - padR, innerH = o.height - padT - padB;
  const max = niceMax(Math.max.apply(null, points.map(p => Math.abs(p.value))) * 1.08);
  const min = Math.min(0, Math.min.apply(null, points.map(p => p.value)));
  const range = max - min;
  const zeroY = padT + (max / range) * innerH;
  const slot = innerW / points.length;
  const barW = Math.min(46, slot * 0.62);
  let bars = '';
  points.forEach((p, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const h = Math.abs(p.value) / range * innerH;
    const y = p.value >= 0 ? zeroY - h : zeroY;
    const cls = p.value < 0 ? 'bar neg' : (o.highlightLast && i === points.length - 1) || i === o.altEvery ? 'bar alt' : 'bar';
    bars += '<rect class="' + cls + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(h, 1.5).toFixed(1) + '" rx="3"><title>' + svgEsc(p.label) + ': ' + fmtNum(p.value) + o.unit + '</title></rect>';
    bars += '<text class="vlabel" x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle">' + fmtNum(p.value) + '</text>';
    bars += '<text class="tick" x="' + (padL + i * slot + slot / 2).toFixed(1) + '" y="' + (o.height - 8) + '" text-anchor="middle">' + svgEsc(p.label) + '</text>';
  });
  let grid = '';
  [0, 0.5, 1].forEach(f => {
    const y = padT + (1 - f) * innerH;
    grid += '<line class="grid" x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (o.width - padR) + '" y2="' + y.toFixed(1) + '"/>';
    grid += '<text class="tick" x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end">' + fmtNum(max * f) + '</text>';
  });
  return '<svg class="chart" viewBox="0 0 ' + o.width + ' ' + o.height + '" role="img" aria-label="Grafik batang">' + grid + bars +
    '<line class="axis" x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + innerH) + '"/>' +
    '<line class="axis" x1="' + padL + '" y1="' + zeroY.toFixed(1) + '" x2="' + (o.width - padR) + '" y2="' + zeroY.toFixed(1) + '"/></svg>';
}

/* Grafik garis dengan titik. points: [{label, value}]. */
function lineChart(points, opts) {
  const o = Object.assign({ width: 760, height: 300, unit: '' }, opts || {});
  const padL = 52, padR = 18, padT = 28, padB = 30;
  const innerW = o.width - padL - padR, innerH = o.height - padT - padB;
  const vals = points.map(p => p.value);
  let lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
  if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
  const pad = (hi - lo) * 0.15;
  lo -= pad; hi += pad;
  const xAt = i => padL + (points.length === 1 ? innerW / 2 : i / (points.length - 1) * innerW);
  const yAt = v => padT + (1 - (v - lo) / (hi - lo)) * innerH;
  let grid = '';
  [0, 0.5, 1].forEach(f => {
    const y = padT + (1 - f) * innerH;
    const gv = lo + f * (hi - lo);
    grid += '<line class="grid" x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (o.width - padR) + '" y2="' + y.toFixed(1) + '"/>';
    grid += '<text class="tick" x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end">' + fmtNum(gv) + '</text>';
  });
  const path = points.map((p, i) => (i === 0 ? 'M' : 'L') + xAt(i).toFixed(1) + ' ' + yAt(p.value).toFixed(1)).join(' ');
  let dots = '';
  points.forEach((p, i) => {
    dots += '<circle class="dot" cx="' + xAt(i).toFixed(1) + '" cy="' + yAt(p.value).toFixed(1) + '" r="4.5"><title>' + svgEsc(p.label) + ': ' + fmtNum(p.value) + o.unit + '</title></circle>';
    dots += '<text class="vlabel" x="' + xAt(i).toFixed(1) + '" y="' + (yAt(p.value) - 10).toFixed(1) + '" text-anchor="middle">' + fmtNum(p.value) + '</text>';
    dots += '<text class="tick" x="' + xAt(i).toFixed(1) + '" y="' + (o.height - 8) + '" text-anchor="middle">' + svgEsc(p.label) + '</text>';
  });
  return '<svg class="chart" viewBox="0 0 ' + o.width + ' ' + o.height + '" role="img" aria-label="Grafik garis">' + grid +
    '<path class="line" d="' + path + '"/>' + dots + '</svg>';
}
