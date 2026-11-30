"use strict";

// Carrega questions.js num contexto vm isolado, como o navegador faria com <script>.

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..", "..");

/** @param {string} file */
function readProjectFile(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

/** @returns {any[]} */
function loadQuestions() {
  const context = vm.createContext({});
  vm.runInContext(readProjectFile("questions.js"), context, { filename: "questions.js" });
  // `const QUESTIONS` fica no escopo léxico global do contexto.
  return vm.runInContext("QUESTIONS", context);
}

module.exports = { ROOT, readProjectFile, loadQuestions };
