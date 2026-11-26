// StatNusa — program penyerahan entri (Node 22, pustaka standar saja).
// Situsnya adalah berkas statis di app/ (HTML + CSS + JS lokal, tanpa build
// step dan tanpa permintaan jaringan). Program ini menyalin app/ dan
// screenshots/ dari samping berkas ini ke direktori keluaran, lalu menulis
// dossier.json di sana dengan pustaka vendored make.fun. Di luar grader,
// MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function mustBeDir(path, label) {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error(label + ' tidak ditemukan atau bukan direktori: ' + path);
  }
}

function copyTree(from, to) {
  mustBeDir(from, 'Sumber');
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function countShots(dir) {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((f) => /\.(png|jpe?g)$/i.test(f)).length;
}

mustBeDir(join(repoRoot, 'app'), 'app/');
if (!existsSync(join(repoRoot, 'app', 'index.html'))) {
  throw new Error('app/index.html tidak ditemukan: situs tidak punya halaman utama');
}
const shots = countShots(join(repoRoot, 'screenshots'));
if (shots < 3 || shots > 4) {
  throw new Error('screenshots/ harus berisi 3 atau 4 gambar, ditemukan ' + shots);
}

mkdirSync(outputDir, { recursive: true });
copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));
copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('StatNusa diserahkan: ' + shots + ' tangkapan layar, dossier ' + dossier.length + ' byte -> ' + outputDir);
