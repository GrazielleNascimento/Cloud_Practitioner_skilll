# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Interactive study/practice-exam web app for the AWS Certified Cloud Practitioner (CLF-C02) certification. See `README.md`.

## Hard constraints (from README)

- **Stack:** plain HTML5, CSS3 and vanilla JavaScript only. No frameworks, libraries, bundlers or package manager. The app should run by opening the HTML file in a browser.
- **Language:** question text and answer options in Brazilian Portuguese (PT-BR), but AWS service, feature and concept names always stay in their official English form (e.g. "Amazon S3", "Shared Responsibility Model", "AWS Organizations").
- **Keyword highlighting:** the decisive keywords in each question stem must be wrapped in `<mark>` tags. Because of this, question text is HTML, so render it with `innerHTML`, not `textContent`.
- **Content scope:** questions are organized by the 4 CLF-C02 exam domains and must cover every service category:
  1. Conceitos de Nuvem (Cloud Concepts)
  2. Segurança e Conformidade (Security and Compliance)
  3. Tecnologia e Serviços de Nuvem (Cloud Technology and Services)
  4. Cobrança, Preços e Suporte (Billing, Pricing, and Support)

## Question bank

When creating, reviewing or expanding questions, follow the project skill `.claude/skills/aws-clf-generator/SKILL.md`. It sets the domain weighting (24/30/34/12%), 2–4 `<mark>` keywords per question stem, and the required fields for each question (`id`, `domain`, `category`, `question`, `options` A–D, `correctAnswer`, `explanation`).

## Running

The app itself has no build step: open `index.html` directly in a browser (works over `file://`). npm is used only for tooling (`devDependencies`: TypeScript and `@types/node`):

- `npm run lint`: `node --check` on every `.js` file.
- `npm run typecheck`: `tsc --noEmit` with `checkJs` (JS stays JS; types come from JSDoc comments).
- `npm run build`: validates the local assets referenced by `index.html` and copies the static site to `dist/`.
- `npm test`: `node --test` on `tests/`. The tests run `questions.js` and `app.js` unchanged, in a `vm` context with a minimal DOM stub.

CI (`.github/workflows/ci.yml`) runs these four scripts on Node 20.

## Architecture

- `questions.js` declares a global `const QUESTIONS = [...]`. It is loaded with a plain `<script>` tag before `app.js` (no `fetch`, no modules), which is why the app works over `file://`. To add questions, append objects to this array; each needs an `optionNotes` entry for every option letter.
- `app.js` is one IIFE holding all game state (`deck`, `index`, `answers`, `score`, `streak`, `bestStreak`) and three screens (`#start-screen`, `#quiz-screen`, `#result-screen`), switched via the `hidden` attribute. The start screen builds its mode buttons from `QUESTIONS` (all domains or one domain). The deck is shuffled.
- Scoring lives in `scoreAnswer()` at the top of `app.js`: 100 base points per correct answer, a speed bonus (up to 100, linear between 5 s and 45 s), and a streak bonus (+20 per consecutive hit from the 2nd onward, capped at 100). A wrong answer resets the streak. The timer runs from `startTimer()` and stops on answer. The HUD shows points, streak, timer and best streak. The pass reference is 70%.
- After answering, the feedback block shows the main `explanation` plus one `optionNotes` entry per option, all rendered as plain text.
- Only `question` is rendered as HTML (`innerHTML`). `options` and `explanation` are rendered as plain text, so don't put markup in them.
- Domain colors use the `--d1`…`--d4` CSS variables and `.tag-dN` classes in `style.css`. Light and dark themes follow `prefers-color-scheme`.
