"use strict";

// Cenários BDD de pontuação e fluxo do jogo, derivados de CLAUDE.md:
// 100 de base por acerto; bônus de velocidade linear entre 5 s (+100) e 45 s (+0);
// bônus de sequência +20 a partir do 2º acerto seguido, até +100; erro zera a sequência.

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { loadQuestions } = require("./support/load-game");
const { createGameHarness } = require("./support/game-harness");

const QUESTIONS = loadQuestions();

/**
 * Responde à questão atual com a letra correta, após `ms` desde que foi exibida.
 * @param {any} h
 * @param {number} ms
 */
function answerCorrectlyAfter(h, ms) {
  h.advance(ms);
  h.press(h.correctLetter());
}

/**
 * Responde à questão atual com uma letra errada, após `ms` desde que foi exibida.
 * @param {any} h
 * @param {number} ms
 */
function answerWronglyAfter(h, ms) {
  h.advance(ms);
  h.press(h.wrongLetter());
}

/** @param {any} h */
function nextQuestion(h) {
  h.press("ENTER");
}

describe("Dado que o jogador acerta uma questão, o cálculo de pontos", () => {
  it("Quando responde em até 5 s, Então recebe bônus de velocidade máximo e soma 200 pontos", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    answerCorrectlyAfter(h, 5000);

    assert.equal(h.text("#hud-score"), "200");
    assert.equal(h.text("#feedback-title"), "✔ Correto! +200 pontos");
    assert.equal(h.text("#feedback-meta"), "Base 100 · Velocidade +100 (5.0s) · Sequência +0");
  });

  it("Quando responde a partir de 45 s, Então não recebe bônus de velocidade", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    answerCorrectlyAfter(h, 45000);

    assert.equal(h.text("#hud-score"), "100");
    assert.equal(h.text("#feedback-meta"), "Base 100 · Velocidade +0 (45.0s) · Sequência +0");
  });

  it("Quando responde em 25 s, Então o bônus de velocidade cai linearmente para +50", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    answerCorrectlyAfter(h, 25000);

    assert.equal(h.text("#feedback-title"), "✔ Correto! +150 pontos");
    assert.equal(h.text("#feedback-meta"), "Base 100 · Velocidade +50 (25.0s) · Sequência +0");
  });

  it("Quando erra, Então pontua zero e recebe a explicação de sequência zerada", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    answerWronglyAfter(h, 5000);

    assert.equal(h.text("#hud-score"), "0");
    assert.match(h.text("#feedback-title"), /^✘ Incorreto\. A resposta certa é a [A-D]\.$/);
    assert.equal(h.text("#feedback-meta"), "Sequência zerada.");
  });
});

describe("Dado uma sequência de acertos", () => {
  it("Quando acerta a 2ª seguida, Então recebe +20 de sequência", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    answerCorrectlyAfter(h, 5000);
    nextQuestion(h);
    answerCorrectlyAfter(h, 5000);

    assert.equal(h.text("#feedback-title"), "✔ Correto! +220 pontos");
    assert.equal(h.text("#feedback-meta"), "Base 100 · Velocidade +100 (5.0s) · Sequência +20");
    assert.equal(h.text("#hud-streak"), "🔥 2");
  });

  it("Quando acerta a 3ª seguida, Então o bônus de sequência sobe para +40", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    for (let i = 0; i < 2; i++) {
      answerCorrectlyAfter(h, 5000);
      nextQuestion(h);
    }
    answerCorrectlyAfter(h, 5000);

    assert.equal(h.text("#feedback-meta"), "Base 100 · Velocidade +100 (5.0s) · Sequência +40");
  });

  it("Quando a sequência passa de 6 acertos, Então o bônus de sequência para em +100", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    for (let i = 0; i < 6; i++) {
      answerCorrectlyAfter(h, 5000);
      nextQuestion(h);
    }
    // 7º acerto seguido: sem o teto, o bônus seria +120.
    answerCorrectlyAfter(h, 5000);

    assert.equal(h.text("#feedback-meta"), "Base 100 · Velocidade +100 (5.0s) · Sequência +100");
    assert.equal(h.text("#feedback-title"), "✔ Correto! +300 pontos");
  });
});

describe("Dado um erro no meio da sequência", () => {
  it("Quando erra, Então a sequência volta a zero e o HUD reflete isso", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    answerCorrectlyAfter(h, 5000);
    nextQuestion(h);
    answerCorrectlyAfter(h, 5000);
    nextQuestion(h);
    answerWronglyAfter(h, 5000);

    assert.equal(h.text("#hud-streak"), "0");
    assert.equal(h.text("#hud-best"), "2");
    assert.equal(h.text("#hud-score"), "420");
  });

  it("Quando acerta logo depois do erro, Então não recebe bônus de sequência", () => {
    const h = createGameHarness(QUESTIONS);
    h.startMode("all");
    answerWronglyAfter(h, 5000);
    nextQuestion(h);
    answerCorrectlyAfter(h, 5000);

    assert.equal(h.text("#feedback-meta"), "Base 100 · Velocidade +100 (5.0s) · Sequência +0");
    assert.equal(h.text("#hud-streak"), "1");
  });
});

describe("Dado que o jogador escolhe um domínio no início", () => {
  it("Quando escolhe o Domínio 2, Então o quiz contém só questões desse domínio", () => {
    const expected = QUESTIONS.filter((q) => q.domain === 2).length;
    const h = createGameHarness(QUESTIONS);
    h.startMode("2");

    assert.equal(h.text("#progress-text"), `Questão 1 de ${expected}`);
    for (let i = 0; i < expected; i++) {
      assert.equal(h.currentQuestion().domain, 2);
      answerCorrectlyAfter(h, 5000);
      nextQuestion(h);
    }
  });
});

describe("Dado que o jogador responde todo o domínio 1 corretamente", () => {
  it("Quando vê o resultado, Então exibe 100% de acertos e a mensagem de aprovação", () => {
    const total = QUESTIONS.filter((q) => q.domain === 1).length;
    const h = createGameHarness(QUESTIONS);
    h.startMode("1");
    for (let i = 0; i < total; i++) {
      answerCorrectlyAfter(h, 5000);
      nextQuestion(h);
    }

    assert.equal(h.text("#result-percent"), "100%");
    assert.equal(h.text("#result-count"), `${total} de ${total} acertos`);
    assert.match(h.text("#result-message"), /^Excelente!/);
  });
});
