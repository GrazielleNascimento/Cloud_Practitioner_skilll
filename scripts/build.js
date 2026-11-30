"use strict";

// Etapa de build para produção.
// O app continua vanilla (sem bundler): valida que todos os assets locais
// referenciados no index.html existem e copia o site estático para dist/.

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const ENTRY = "index.html";

const html = fs.readFileSync(path.join(ROOT, ENTRY), "utf8");

// Assets locais: atributos src/href que não são URLs absolutas, data: ou âncoras.
const ASSET_RE = /\b(?:src|href)="([^"]+)"/g;
const assets = new Set();
for (const match of html.matchAll(ASSET_RE)) {
  const ref = match[1];
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) continue;
  assets.add(ref);
}

const missing = [...assets].filter((ref) => !fs.existsSync(path.join(ROOT, ref)));
if (missing.length > 0) {
  console.error(`Build abortado. Assets referenciados em ${ENTRY} não encontrados:`);
  for (const ref of missing) console.error(`  - ${ref}`);
  process.exit(1);
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const files = [ENTRY, ...assets];
for (const ref of files) {
  const dest = path.join(DIST, ref);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(ROOT, ref), dest);
  console.log(`copiado ${ref} -> dist/${ref}`);
}

console.log(`\nBuild concluído: ${files.length} arquivo(s) em dist/.`);
