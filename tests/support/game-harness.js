"use strict";

// Executa o app.js real (sem alterações) num DOM mínimo simulado.
// O relógio (performance.now) é controlado pelo teste, para tornar o bônus de
// velocidade determinístico. Os resultados são lidos a partir do que o jogo exibe.

const vm = require("node:vm");
const { readProjectFile } = require("./load-game");

/** @param {string} id */
function makeElement(id) {
  /** @type {any} */
  const el = {
    id,
    hidden: false,
    textContent: "",
    innerHTML: "",
    className: "",
    disabled: false,
    style: {},
    dataset: {},
    children: [],
    listeners: /** @type {Record<string, Function[]>} */ ({}),
    classList: { toggle() {}, add() {}, remove() {} },
    /** @param {any[]} nodes */
    append(...nodes) {
      this.children.push(...nodes);
    },
    /** @param {any[]} nodes */
    replaceChildren(...nodes) {
      this.children = [...nodes];
    },
    /** @param {string} type @param {Function} fn */
    addEventListener(type, fn) {
      (this.listeners[type] ||= []).push(fn);
    },
    closest() {
      return null;
    },
    scrollIntoView() {},
    focus() {},
  };
  return el;
}

/**
 * @param {any[]} questions
 * @returns {{
 *   el: (sel: string) => any,
 *   startMode: (filter: string) => void,
 *   advance: (ms: number) => void,
 *   press: (key: string) => void,
 *   currentQuestion: () => any,
 *   correctLetter: () => string,
 *   wrongLetter: () => string,
 *   text: (sel: string) => string,
 * }}
 */
function createGameHarness(questions) {
  /** @type {Map<string, any>} */
  const registry = new Map();
  /** @type {Record<string, Function[]>} */
  const documentListeners = {};
  let clock = 0;

  /** @param {string} sel */
  const el = (sel) => {
    if (!registry.has(sel)) registry.set(sel, makeElement(sel));
    return registry.get(sel);
  };

  const document = {
    querySelector: (/** @type {string} */ sel) => el(sel),
    querySelectorAll(/** @type {string} */ sel) {
      if (sel !== ".option") return [];
      return el("#options").children.map((/** @type {any} */ li) => li.children[0]);
    },
    createElement: () => makeElement("(created)"),
    addEventListener(/** @type {string} */ type, /** @type {Function} */ fn) {
      (documentListeners[type] ||= []).push(fn);
    },
    activeElement: null,
  };

  const context = vm.createContext({
    document,
    performance: { now: () => clock },
    // O timer de HUD não é avançado sozinho: os testes controlam o tempo.
    setInterval: () => 0,
    clearInterval() {},
  });

  // questions.js e app.js são scripts clássicos, na ordem do index.html.
  vm.runInContext(readProjectFile("questions.js"), context, { filename: "questions.js" });
  vm.runInContext(readProjectFile("app.js"), context, { filename: "app.js" });

  /** @param {string} filter */
  const startMode = (filter) => {
    const grid = el("#mode-grid");
    grid.listeners.click[0]({
      target: { closest: () => ({ dataset: { filter } }) },
    });
  };

  /** @param {string} key */
  const press = (key) => {
    const event = {
      key,
      ctrlKey: false,
      metaKey: false,
      altKey: false,
      preventDefault() {},
    };
    for (const fn of documentListeners.keydown || []) fn(event);
  };

  const currentQuestion = () => {
    const text = el("#q-text").innerHTML;
    const found = questions.find((q) => q.question === text);
    if (!found) throw new Error("Questão exibida não encontrada no banco");
    return found;
  };

  return {
    el,
    startMode,
    advance(/** @type {number} */ ms) {
      clock += ms;
    },
    press,
    currentQuestion,
    correctLetter: () => currentQuestion().correctAnswer,
    wrongLetter: () => {
      const q = currentQuestion();
      return /** @type {string} */ (
        Object.keys(q.options).find((letter) => letter !== q.correctAnswer)
      );
    },
    text: (/** @type {string} */ sel) => el(sel).textContent,
  };
}

module.exports = { createGameHarness };
