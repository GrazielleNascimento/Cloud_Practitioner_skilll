"use strict";

// Verificação estática de sintaxe de todos os arquivos .js do projeto.
// Usa `node --check`, sem dependências externas.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const IGNORED_DIRS = new Set(["node_modules", "dist", ".git", ".claude", "meu-mcp-server"]);

/** @param {string} dir @param {string[]} [found] @returns {string[]} */
function collectJsFiles(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) collectJsFiles(path.join(dir, entry.name), found);
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      found.push(path.join(dir, entry.name));
    }
  }
  return found;
}

const files = collectJsFiles(ROOT).sort();
let failures = 0;

for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  const rel = path.relative(ROOT, file);
  if (result.status === 0) {
    console.log(`ok    ${rel}`);
  } else {
    failures++;
    console.error(`FAIL  ${rel}\n${result.stderr}`);
  }
}

console.log(`\n${files.length} arquivo(s) verificado(s), ${failures} com erro de sintaxe.`);
process.exitCode = failures === 0 ? 0 : 1;
