"use strict";

// Cenários BDD do banco de questões (questions.js), derivados de CLAUDE.md e
// .claude/skills/aws-clf-generator/SKILL.md.

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { loadQuestions } = require("./support/load-game");

const QUESTIONS = loadQuestions();
const LETTERS = ["A", "B", "C", "D"];
const DOMAIN_IDS = [1, 2, 3, 4];

describe("Dado o banco de questões do CLF-C02", () => {
  it("Quando carregado, Então contém questões e todas são objetos", () => {
    assert.ok(Array.isArray(QUESTIONS));
    assert.ok(QUESTIONS.length > 0);
    for (const q of QUESTIONS) assert.equal(typeof q, "object");
  });

  it("Então os 4 domínios do exame estão cobertos", () => {
    for (const domain of DOMAIN_IDS) {
      const count = QUESTIONS.filter((q) => q.domain === domain).length;
      assert.ok(count > 0, `domínio ${domain} não tem questões`);
    }
  });

  it("Então todo id é único", () => {
    const ids = QUESTIONS.map((q) => q.id);
    assert.equal(new Set(ids).size, ids.length);
  });
});

describe("Dado que cada questão segue o formato exigido", () => {
  for (const q of QUESTIONS) {
    describe(`questão ${q.id}`, () => {
      it("Então tem todos os campos obrigatórios preenchidos", () => {
        for (const field of ["category", "question", "correctAnswer", "explanation"]) {
          assert.ok(typeof q[field] === "string" && q[field].trim() !== "", `campo ${field} vazio`);
        }
        assert.ok(DOMAIN_IDS.includes(q.domain), `domínio inválido: ${q.domain}`);
      });

      it("Então possui exatamente as alternativas A, B, C e D", () => {
        assert.deepEqual(Object.keys(q.options).sort(), LETTERS);
        for (const letter of LETTERS) {
          assert.ok(q.options[letter].trim() !== "", `alternativa ${letter} vazia`);
        }
      });

      it("Quando a resposta correta é consultada, Então é uma das letras A–D", () => {
        assert.ok(LETTERS.includes(q.correctAnswer), `correctAnswer inválido: ${q.correctAnswer}`);
      });

      it("Então o enunciado destaca de 2 a 4 palavras-chave com <mark>", () => {
        const marks = q.question.match(/<mark>[\s\S]*?<\/mark>/g) || [];
        assert.ok(marks.length >= 2 && marks.length <= 4, `${marks.length} <mark> encontrados`);
      });

      it("Então as alternativas são texto puro, sem marcação HTML", () => {
        for (const letter of LETTERS) assert.doesNotMatch(q.options[letter], /[<>]/);
      });

      it("Então existe uma nota por alternativa, e só a correta começa com 'Correta.'", () => {
        assert.deepEqual(Object.keys(q.optionNotes).sort(), LETTERS);
        for (const letter of LETTERS) {
          const expected = letter === q.correctAnswer ? "Correta." : "Errada.";
          assert.ok(
            q.optionNotes[letter].startsWith(expected),
            `nota ${letter} deveria começar com "${expected}"`,
          );
        }
      });
    });
  }
});
