(() => {
  "use strict";

  /**
   * @typedef {{ id: number, domain: number, category: string, question: string,
   *   options: Record<string, string>, correctAnswer: string, explanation: string,
   *   optionNotes: Record<string, string> }} Question
   * @typedef {{ total: number, base: number, speed: number, streak: number }} Points
   */

  /** @type {Record<string, string>} */
  const DOMAINS = {
    1: "Conceitos de Nuvem",
    2: "Segurança e Conformidade",
    3: "Tecnologia e Serviços de Nuvem",
    4: "Cobrança, Preços e Suporte",
  };
  const PASS_PERCENT = 70; // referência: 700/1000 no exame real

  // ───────── Pontuação ─────────
  const BASE_POINTS = 100;
  const SPEED_MAX_BONUS = 100; // bônus máximo por velocidade
  const SPEED_FULL_MS = 5000; // respondeu em até 5 s: bônus máximo
  const SPEED_ZERO_MS = 45000; // a partir de 45 s: sem bônus de velocidade
  const STREAK_STEP = 20; // +20 por acerto seguido a partir do 2º
  const STREAK_MAX_BONUS = 100;

  /** @param {string} sel @returns {any} */
  const $ = (sel) => document.querySelector(sel);
  const screens = {
    start: $("#start-screen"),
    quiz: $("#quiz-screen"),
    result: $("#result-screen"),
  };

  /**
   * @type {{ deck: Question[], index: number,
   *   answers: Array<{ question: Question, chosen: string, ok: boolean, pts: Points, ms: number }>,
   *   score: number, streak: number, bestStreak: number, startedAt: number, timerId: any }}
   */
  const state = {
    deck: [],
    index: 0,
    answers: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    startedAt: 0,
    timerId: null,
  };

  /** @param {number} x */
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  /** @param {number} ms */
  const fmtSeconds = (ms) => `${(ms / 1000).toFixed(1)}s`;
  /** @param {number} n */
  const fmtPoints = (n) => n.toLocaleString("pt-BR");
  const elapsedMs = () => performance.now() - state.startedAt;
  const correctCount = () => state.answers.filter((a) => a.ok).length;
  const isAnswered = () => state.answers.length > state.index;
  /** @param {string} key @returns {Question[]} */
  const poolFor = (key) =>
    key === "all" ? QUESTIONS : QUESTIONS.filter((q) => String(q.domain) === key);

  /** @param {string} name */
  function showScreen(name) {
    for (const [key, el] of Object.entries(screens)) el.hidden = key !== name;
  }

  /** @template T @param {T[]} list @returns {T[]} */
  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Bônus de velocidade decresce linearmente entre 5 s e 45 s.
  // Bônus de sequência: +20 a partir do 2º acerto seguido, até +100.
  /**
   * @param {boolean} ok
   * @param {number} ms
   * @param {number} streakAfter
   * @returns {Points}
   */
  function scoreAnswer(ok, ms, streakAfter) {
    if (!ok) return { total: 0, base: 0, speed: 0, streak: 0 };
    const speed = Math.round(
      SPEED_MAX_BONUS * clamp01((SPEED_ZERO_MS - ms) / (SPEED_ZERO_MS - SPEED_FULL_MS)),
    );
    const streak =
      streakAfter >= 2 ? Math.min((streakAfter - 1) * STREAK_STEP, STREAK_MAX_BONUS) : 0;
    return { total: BASE_POINTS + speed + streak, base: BASE_POINTS, speed, streak };
  }

  // ───────── Cronômetro e HUD ─────────
  function startTimer() {
    stopTimer();
    state.startedAt = performance.now();
    $("#hud-timer").textContent = fmtSeconds(0);
    state.timerId = setInterval(() => {
      $("#hud-timer").textContent = fmtSeconds(elapsedMs());
    }, 100);
  }

  function stopTimer() {
    clearInterval(state.timerId);
    state.timerId = null;
  }

  function renderHud() {
    $("#hud-score").textContent = fmtPoints(state.score);
    $("#hud-streak").textContent = state.streak >= 2 ? `🔥 ${state.streak}` : String(state.streak);
    $("#hud-streak-box").classList.toggle("hot", state.streak >= 3);
    $("#hud-best").textContent = String(state.bestStreak);
  }

  // ───────── Tela inicial ─────────
  function buildModes() {
    const grid = $("#mode-grid");
    for (const key of ["all", "1", "2", "3", "4"]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = key === "all" ? "mode mode-all" : `mode mode-d${key}`;
      btn.dataset.filter = key;

      const title = document.createElement("span");
      title.className = "mode-title";
      title.textContent = key === "all" ? "Todos os Domínios" : `Domínio ${key} · ${DOMAINS[key]}`;

      const sub = document.createElement("span");
      sub.className = "mode-sub";
      sub.textContent = `${poolFor(key).length} questões`;

      btn.append(title, sub);
      grid.append(btn);
    }
    grid.addEventListener("click", (/** @type {MouseEvent} */ e) => {
      const btn = /** @type {HTMLElement | null} */ (
        /** @type {HTMLElement} */ (e.target).closest("button[data-filter]")
      );
      if (btn) startGame(btn.dataset.filter || "all");
    });
  }

  // ───────── Fluxo ─────────
  /** @param {string} key */
  function startGame(key) {
    Object.assign(state, {
      deck: shuffle(poolFor(key)),
      index: 0,
      answers: [],
      score: 0,
      streak: 0,
      bestStreak: 0,
    });
    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.deck[state.index];
    const total = state.deck.length;

    $("#progress-text").textContent = `Questão ${state.index + 1} de ${total}`;
    $("#progress-fill").style.width = `${(state.index / total) * 100}%`;

    const domainTag = $("#q-domain");
    domainTag.textContent = `Domínio ${q.domain} · ${DOMAINS[q.domain]}`;
    domainTag.className = `tag tag-d${q.domain}`;
    $("#q-category").textContent = q.category;

    // O enunciado é HTML confiável do banco local (contém <mark>)
    $("#q-text").innerHTML = q.question;

    const list = $("#options");
    list.replaceChildren();
    for (const [letter, text] of Object.entries(q.options)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.dataset.letter = letter;

      const badge = document.createElement("span");
      badge.className = "option-letter";
      badge.textContent = letter;

      const label = document.createElement("span");
      label.className = "option-text";
      label.textContent = text;

      btn.append(badge, label);
      btn.addEventListener("click", () => selectAnswer(letter));

      const li = document.createElement("li");
      li.append(btn);
      list.append(li);
    }

    $("#feedback").hidden = true;
    $("#next-btn").hidden = true;
    renderHud();
    startTimer();
  }

  /** @param {string} letter */
  function selectAnswer(letter) {
    if (isAnswered()) return;
    const q = state.deck[state.index];
    const ms = elapsedMs();
    stopTimer();
    $("#hud-timer").textContent = fmtSeconds(ms);

    const ok = letter === q.correctAnswer;
    state.streak = ok ? state.streak + 1 : 0;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const pts = scoreAnswer(ok, ms, state.streak);
    state.score += pts.total;
    state.answers.push({ question: q, chosen: letter, ok, pts, ms });

    /** @type {NodeListOf<HTMLButtonElement>} */ (document.querySelectorAll(".option")).forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.letter === q.correctAnswer) btn.classList.add("correct");
      else if (btn.dataset.letter === letter) btn.classList.add("wrong");
    });

    renderFeedback(q, letter, ok, pts, ms);
    renderHud();

    const next = $("#next-btn");
    next.textContent =
      state.index === state.deck.length - 1 ? "Ver resultado" : "Próxima questão";
    next.hidden = false;

    $("#feedback").scrollIntoView({ behavior: "smooth", block: "nearest" });
    next.focus({ preventScroll: true });
  }

  /**
   * @param {Question} q
   * @param {string} chosen
   * @param {boolean} ok
   * @param {Points} pts
   * @param {number} ms
   */
  function renderFeedback(q, chosen, ok, pts, ms) {
    const box = $("#feedback");
    box.className = `feedback ${ok ? "is-correct" : "is-wrong"}`;

    $("#feedback-title").textContent = ok
      ? `✔ Correto! +${fmtPoints(pts.total)} pontos`
      : `✘ Incorreto. A resposta certa é a ${q.correctAnswer}.`;

    $("#feedback-meta").textContent = ok
      ? `Base ${pts.base} · Velocidade +${pts.speed} (${fmtSeconds(ms)}) · Sequência +${pts.streak}`
      : "Sequência zerada.";

    $("#feedback-text").textContent = q.explanation;

    const notes = $("#option-notes");
    notes.replaceChildren();
    for (const [letter, note] of Object.entries(q.optionNotes)) {
      const kind = letter === q.correctAnswer ? "correct" : letter === chosen ? "wrong" : "neutral";
      const icon = kind === "correct" ? "✔" : kind === "wrong" ? "✘" : "•";

      const title = document.createElement("strong");
      title.textContent = `${icon} ${letter}) ${q.options[letter]}`;

      const text = document.createElement("p");
      text.textContent = note;

      const li = document.createElement("li");
      li.className = `note note-${kind}`;
      li.append(title, text);
      notes.append(li);
    }

    box.hidden = false;
  }

  function nextQuestion() {
    if (!isAnswered()) return;
    state.index++;
    if (state.index < state.deck.length) renderQuestion();
    else renderResult();
  }

  function renderResult() {
    stopTimer();
    const answered = state.answers.length;
    const correct = correctCount();
    const percent = answered ? Math.round((correct / answered) * 100) : 0;

    $("#progress-fill").style.width = "100%";
    $("#result-percent").textContent = `${percent}%`;
    $("#result-count").textContent = `${correct} de ${answered} acertos`;
    $("#result-score").textContent = fmtPoints(state.score);
    $("#result-best").textContent = String(state.bestStreak);
    $(".score-circle").classList.toggle("pass", percent >= PASS_PERCENT);

    $("#result-message").textContent =
      answered === 0
        ? "Você encerrou antes de responder alguma questão."
        : percent >= PASS_PERCENT
          ? "Excelente! Você está acima da nota de referência (70%). Continue praticando."
          : "Abaixo da referência de 70%. Revise as explicações abaixo e tente novamente.";

    // Desempenho por domínio
    const breakdown = $("#domain-breakdown");
    breakdown.replaceChildren();
    for (const d of Object.keys(DOMAINS)) {
      const items = state.answers.filter((a) => String(a.question.domain) === d);
      if (!items.length) continue;
      const hits = items.filter((a) => a.ok).length;
      const pct = Math.round((hits / items.length) * 100);

      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `
        <div class="breakdown-label">
          <span>Domínio ${d} · ${DOMAINS[d]}</span>
          <span>${hits}/${items.length}</span>
        </div>
        <div class="progress"><div class="progress-fill tag-d${d}" style="width:${pct}%"></div></div>`;
      breakdown.append(row);
    }

    // Revisão dos erros
    const wrong = state.answers.filter((a) => !a.ok);
    const review = $("#review-list");
    review.replaceChildren();
    $("#review-title").hidden = wrong.length === 0;
    for (const { question: q, chosen } of wrong) {
      const li = document.createElement("li");

      const stem = document.createElement("p");
      stem.className = "review-question";
      stem.innerHTML = q.question;

      const answers = document.createElement("p");
      answers.className = "review-answers";
      answers.textContent = `Sua resposta: ${chosen}) ${q.options[chosen]} · Correta: ${q.correctAnswer}) ${q.options[q.correctAnswer]}`;

      const expl = document.createElement("p");
      expl.className = "review-explanation";
      expl.textContent = q.explanation;

      li.append(stem, answers, expl);
      review.append(li);
    }

    showScreen("result");
  }

  // ───────── Eventos ─────────
  buildModes();
  $("#next-btn").addEventListener("click", nextQuestion);
  $("#quit-btn").addEventListener("click", renderResult);
  $("#restart-btn").addEventListener("click", () => showScreen("start"));

  document.addEventListener("keydown", (/** @type {KeyboardEvent} */ e) => {
    if (screens.quiz.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.toUpperCase();
    const q = state.deck[state.index];
    if (!isAnswered() && q && key in q.options) {
      e.preventDefault();
      selectAnswer(key);
    } else if (isAnswered() && key === "ENTER" && document.activeElement !== $("#next-btn")) {
      e.preventDefault();
      nextQuestion();
    }
  });
})();
