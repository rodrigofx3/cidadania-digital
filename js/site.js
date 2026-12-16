// Ajuste de tamanho da fonte (lembrado entre as páginas)
(function fontControl() {
  const KEY = "font-scale";
  const MIN = 0.85, MAX = 1.5, STEP = 0.15;
  const root = document.documentElement;
  let scale = parseFloat(localStorage.getItem(KEY)) || 1;

  function apply() {
    root.style.setProperty("--font-scale", scale);
    localStorage.setItem(KEY, scale);
  }
  apply();

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-font]");
    if (!btn) return;
    const action = btn.dataset.font;
    if (action === "up") scale = Math.min(MAX, +(scale + STEP).toFixed(2));
    if (action === "down") scale = Math.max(MIN, +(scale - STEP).toFixed(2));
    if (action === "reset") scale = 1;
    apply();
  });
})();

// Links de avaliação vindos de js/config.js
(function formLinks() {
  const forms = (window.SITE_CONFIG && window.SITE_CONFIG.forms) || {};
  document.querySelectorAll("[data-form-link]").forEach((a) => {
    const url = forms[a.dataset.formLink];
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      const span = document.createElement("em");
      span.textContent = "O link do formulário será divulgado durante a apresentação.";
      a.replaceWith(span);
    }
  });
})();

// Quiz: lê as perguntas de window.QUIZ e monta no elemento #quiz
(function quiz() {
  const el = document.getElementById("quiz");
  if (!el || !Array.isArray(window.QUIZ)) return;

  const questions = window.QUIZ;
  let index = 0;
  let score = 0;

  function render() {
    if (index >= questions.length) return renderResult();
    const q = questions[index];

    el.innerHTML = `
      <div class="card">
        <div class="q-count">Pergunta ${index + 1} de ${questions.length}</div>
        <p class="q-text"></p>
        <div class="options" role="group" aria-label="Alternativas"></div>
        <div class="feedback" aria-live="polite"></div>
        <div class="actions"></div>
      </div>`;
    el.querySelector(".q-text").textContent = q.text;

    const options = el.querySelector(".options");
    q.options.forEach((label, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => answer(i));
      options.appendChild(b);
    });
  }

  function answer(choice) {
    const q = questions[index];
    const buttons = el.querySelectorAll(".options button");
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) b.classList.add("correct");
      else if (i === choice) b.classList.add("wrong");
    });

    const right = choice === q.correct;
    if (right) score++;

    const fb = el.querySelector(".feedback");
    fb.className = "feedback note " + (right ? "ok" : "warn");
    fb.innerHTML = `<strong>${right ? "Isso mesmo!" : "Não é bem assim."}</strong> `;
    fb.append(q.explain);

    const actions = el.querySelector(".actions");
    const next = document.createElement("button");
    next.type = "button";
    next.className = "btn";
    next.textContent = index + 1 < questions.length ? "Próxima pergunta" : "Ver resultado";
    next.addEventListener("click", () => { index++; render(); });
    actions.appendChild(next);
    next.focus();
  }

  function renderResult() {
    const msg =
      score === questions.length ? "Excelente! Você está bem preparado(a)." :
      score >= questions.length / 2 ? "Bom resultado! Revise os pontos em que errou." :
      "Vale reler as dicas desta página com calma.";

    el.innerHTML = `
      <div class="card">
        <h3>Você acertou ${score} de ${questions.length}</h3>
        <p>${msg}</p>
        <div class="actions"><button type="button" class="btn secondary">Refazer o quiz</button></div>
      </div>`;
    el.querySelector("button").addEventListener("click", () => { index = 0; score = 0; render(); });
  }

  render();
})();
