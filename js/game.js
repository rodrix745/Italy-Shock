/* Italy Shock! - Lógica del juego (JavaScript sin dependencias) */
(function () {
  "use strict";

  const MAX_LIVES = 3;
  const POINTS_CORRECT = 100;
  const BEST_KEY = "italyShock.bestScore";

  const app = document.getElementById("app");
  const hud = document.getElementById("hud");
  const livesEl = document.getElementById("lives");
  const scoreEl = document.getElementById("score");
  const sceneEl = document.getElementById("hud-scene");
  const progressEl = document.getElementById("progress");

  const TOTAL_QUESTIONS = SCENES.reduce((n, s) => n + s.questions.length, 0);

  let state;

  function newState() {
    return {
      sceneIdx: 0,
      qIdx: 0,
      lives: MAX_LIVES,
      score: 0,
      correctCount: 0,
      answeredCount: 0,
      sceneMistakes: 0,
      shuffled: null,
      locked: false
    };
  }

  /* ---------- utilidades ---------- */

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v);
      }
    }
    (children || []).forEach((c) => {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getBest() {
    try {
      return parseInt(localStorage.getItem(BEST_KEY), 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  function saveBest(score) {
    try {
      if (score > getBest()) localStorage.setItem(BEST_KEY, String(score));
    } catch (e) {
      /* almacenamiento no disponible */
    }
  }

  function screen(children, extraClass) {
    app.innerHTML = "";
    const card = el("section", { class: "card " + (extraClass || "") }, children);
    app.appendChild(card);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const focusTarget = card.querySelector("[data-autofocus]");
    if (focusTarget) focusTarget.focus();
    return card;
  }

  /* ---------- HUD ---------- */

  function updateHud() {
    hud.hidden = false;
    livesEl.innerHTML = "";
    for (let i = 0; i < MAX_LIVES; i++) {
      livesEl.appendChild(
        el("span", { class: "heart " + (i < state.lives ? "full" : "empty"), "aria-hidden": "true" }, [i < state.lives ? "❤️" : "🖤"])
      );
    }
    livesEl.setAttribute("aria-label", "Vidas: " + state.lives + " de " + MAX_LIVES);
    scoreEl.textContent = "⭐ " + state.score;
    const scene = SCENES[state.sceneIdx];
    sceneEl.textContent = scene ? "Escena " + scene.id + "/" + SCENES.length + " · " + scene.title : "";
    progressEl.style.width = Math.round((state.answeredCount / TOTAL_QUESTIONS) * 100) + "%";
  }

  /* ---------- pantallas ---------- */

  function renderStart() {
    hud.hidden = true;
    const best = getBest();
    screen(
      [
        el("div", { class: "logo" }, [el("span", { class: "it", text: "Italy" }), el("span", { class: "shock", text: "Shock!" })]),
        el("p", { class: "tagline", text: "Choques culturales 🇮🇹 Italia vs Colombia 🇨🇴" }),
        el("p", { class: "intro", text: INTRO_TEXT }),
        el("ul", { class: "rules" }, [
          el("li", { text: "❤️ Empiezas con 3 vidas. Cada error te quita una." }),
          el("li", { text: "⭐ Cada acierto suma 100 puntos." }),
          el("li", { text: "🎁 Si completas una escena sin errores recuperas una vida." }),
          el("li", { text: "🇨🇴 Después de cada respuesta verás cómo sería la situación en Colombia." })
        ]),
        best ? el("p", { class: "best", text: "Mejor puntaje: ⭐ " + best }) : null,
        el("div", { class: "actions" }, [
          el("button", { class: "btn primary", "data-autofocus": "", onclick: startGame, text: "Iniziamo! ▶" }),
          el("button", { class: "btn ghost", onclick: () => renderGlossary(renderStart), text: "📖 Glosario Italia ↔ Colombia" })
        ])
      ],
      "start"
    );
  }

  function startGame() {
    state = newState();
    renderSceneIntro();
  }

  function renderSceneIntro() {
    const scene = SCENES[state.sceneIdx];
    state.qIdx = 0;
    state.sceneMistakes = 0;
    updateHud();
    screen(
      [
        el("div", { class: "scene-icon", "aria-hidden": "true", text: scene.icon }),
        el("p", { class: "scene-number", text: "Escena " + scene.id }),
        el("h1", { class: "scene-title", text: scene.title }),
        el("p", { class: "scene-subtitle", text: scene.subtitle }),
        el("p", { class: "intro", text: scene.intro }),
        el("div", { class: "actions" }, [
          el("button", { class: "btn primary", "data-autofocus": "", onclick: renderQuestion, text: "Avanti! ▶" })
        ])
      ],
      "scene-intro"
    );
  }

  function renderQuestion() {
    const scene = SCENES[state.sceneIdx];
    const q = scene.questions[state.qIdx];
    state.locked = false;
    state.shuffled = shuffle(q.options.map((o, i) => Object.assign({ correct: i === q.correct }, o)));
    updateHud();

    const children = [
      el("p", { class: "q-counter", text: "Situación " + (state.qIdx + 1) + " de " + scene.questions.length }),
      el("p", { class: "context", text: q.context })
    ];

    if (q.line) {
      children.push(
        el("div", { class: "bubble" }, [
          q.speaker ? el("span", { class: "speaker", text: q.speaker }) : null,
          el("p", { class: "line", lang: "it", text: "«" + q.line + "»" }),
          q.lineTr ? el("p", { class: "line-tr", text: q.lineTr }) : null
        ])
      );
    }

    if (q.media && q.media.type === "youtube") {
      const src =
        "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(q.media.id) + "?start=" + (q.media.start || 0) + "&rel=0";
      children.push(
        el("div", { class: "media" }, [
          el("div", { class: "video" }, [
            el("iframe", {
              src: src,
              title: "Video del gesto",
              allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture",
              allowfullscreen: "",
              loading: "lazy"
            })
          ]),
          el("p", { class: "media-hint" }, [
            q.media.hint + " ",
            el("a", {
              href: "https://www.youtube.com/watch?v=" + encodeURIComponent(q.media.id) + "&t=" + (q.media.start || 0) + "s",
              target: "_blank",
              rel: "noopener",
              text: "Abrir en YouTube ↗"
            })
          ])
        ])
      );
    }

    const optionsBox = el(
      "div",
      { class: "options", role: "group", "aria-label": "Opciones" },
      state.shuffled.map((opt, i) =>
        el("button", { class: "option", "data-index": String(i), onclick: () => answer(i) }, [
          el("span", { class: "opt-key", text: String(i + 1) }),
          el("span", { class: "opt-body" }, [
            el("span", { class: "opt-text", text: opt.text }),
            opt.tr ? el("span", { class: "opt-tr", text: opt.tr }) : null
          ])
        ])
      )
    );
    children.push(optionsBox);
    children.push(el("p", { class: "kbd-hint", text: "Tip: también puedes responder con las teclas 1, 2 y 3." }));

    screen(children, "question");
  }

  function answer(i) {
    if (state.locked) return;
    state.locked = true;

    const scene = SCENES[state.sceneIdx];
    const q = scene.questions[state.qIdx];
    const chosen = state.shuffled[i];
    const ok = chosen.correct;

    state.answeredCount++;
    if (ok) {
      state.score += POINTS_CORRECT;
      state.correctCount++;
    } else {
      state.lives--;
      state.sceneMistakes++;
    }
    updateHud();
    if (!ok) {
      hud.classList.remove("shake");
      void hud.offsetWidth; // reinicia la animación
      hud.classList.add("shake");
    }

    const buttons = app.querySelectorAll(".option");
    buttons.forEach((b, idx) => {
      b.disabled = true;
      if (state.shuffled[idx].correct) b.classList.add("is-correct");
      else if (idx === i) b.classList.add("is-wrong");
    });

    const isLastInScene = state.qIdx === scene.questions.length - 1;
    const gameOver = state.lives <= 0;

    let nextLabel = "Continuar ▶";
    if (gameOver) nextLabel = "Ver resultado";
    else if (isLastInScene) nextLabel = "Terminar escena ▶";

    const fb = el("div", { class: "feedback " + (ok ? "ok" : "ko") }, [
      el("h2", { class: "fb-title", text: ok ? "✅ Perfetto! " + randomFrom(PRAISE) : "❌ " + randomFrom(OOPS) }),
      el("div", { class: "fb-block italy" }, [
        el("h3", { text: "🇮🇹 En Italia" }),
        el("p", { text: q.feedback })
      ]),
      el("div", { class: "fb-block colombia" }, [
        el("h3", { text: "🇨🇴 En Colombia" }),
        el("p", { text: q.colombia })
      ]),
      el("div", { class: "actions" }, [
        el("button", { class: "btn primary", "data-next": "", onclick: next, text: nextLabel })
      ])
    ]);
    app.querySelector(".card").appendChild(fb);
    fb.scrollIntoView({ behavior: "smooth", block: "start" });
    fb.querySelector("[data-next]").focus({ preventScroll: true });
  }

  const PRAISE = ["Bravissimo!", "Che figata!", "Sei un genio!", "Grande!", "Vai così!"];
  const OOPS = ["Mamma mia…", "Mannaggia!", "Ma che fai?!", "Uffa…", "Ahia!"];

  function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function next() {
    if (state.lives <= 0) return renderGameOver();
    const scene = SCENES[state.sceneIdx];
    if (state.qIdx < scene.questions.length - 1) {
      state.qIdx++;
      return renderQuestion();
    }
    renderSceneEnd();
  }

  function renderSceneEnd() {
    const scene = SCENES[state.sceneIdx];
    const perfect = state.sceneMistakes === 0;
    let bonus = false;
    if (perfect && state.lives < MAX_LIVES) {
      state.lives++;
      bonus = true;
    }
    updateHud();
    const isLastScene = state.sceneIdx === SCENES.length - 1;

    screen(
      [
        el("div", { class: "scene-icon", "aria-hidden": "true", text: perfect ? "🏆" : "👍" }),
        el("h1", { class: "scene-title", text: "Escena " + scene.id + " superada" }),
        el("p", {
          class: "intro",
          text: perfect
            ? "¡Escena perfecta, sin un solo error!" + (bonus ? " Recuperas una vida ❤️." : " Ya tenías todas tus vidas.")
            : "Cometiste " + state.sceneMistakes + (state.sceneMistakes === 1 ? " error" : " errores") + ", pero sigues en Italia."
        }),
        el("div", { class: "actions" }, [
          el("button", {
            class: "btn primary",
            "data-autofocus": "",
            onclick: () => {
              if (isLastScene) return renderVictory();
              state.sceneIdx++;
              renderSceneIntro();
            },
            text: isLastScene ? "Ver resultado final 🎉" : "Siguiente escena ▶"
          })
        ])
      ],
      "scene-end"
    );
  }

  function renderGameOver() {
    saveBest(state.score);
    updateHud();
    const scene = SCENES[state.sceneIdx];
    screen(
      [
        el("div", { class: "scene-icon", "aria-hidden": "true", text: "✈️" }),
        el("h1", { class: "scene-title", text: "Sei stato espulso dall'Italia!" }),
        el("p", { class: "scene-subtitle", text: "Fuiste expulsado de Italia en la escena " + scene.id + ": " + scene.title }),
        el("p", { class: "intro", text: "Te quedaste sin vidas. Tranquilo, que «al mejor mico se le cae el zapote». Repasa el glosario y vuelve a intentarlo." }),
        el("p", { class: "final-score", text: "Puntaje: ⭐ " + state.score + " · Aciertos: " + state.correctCount + "/" + state.answeredCount }),
        el("div", { class: "actions" }, [
          el("button", { class: "btn primary", "data-autofocus": "", onclick: startGame, text: "Riprova 🔄" }),
          el("button", { class: "btn ghost", onclick: () => renderGlossary(renderGameOver), text: "📖 Ver glosario" }),
          el("button", { class: "btn ghost", onclick: renderStart, text: "Menú principal" })
        ])
      ],
      "game-over"
    );
  }

  function renderVictory() {
    saveBest(state.score);
    updateHud();
    const ratio = state.correctCount / TOTAL_QUESTIONS;
    const rank = RANKS.find((r) => ratio >= r.min) || RANKS[RANKS.length - 1];
    screen(
      [
        el("div", { class: "scene-icon", "aria-hidden": "true", text: "🎉" }),
        el("h1", { class: "scene-title", text: "Ce l'hai fatta!" }),
        el("p", { class: "scene-subtitle", text: "¡Sobreviviste a un día completo en Italia!" }),
        el("div", { class: "rank" }, [el("h2", { text: rank.title }), el("p", { text: rank.text })]),
        el("p", {
          class: "final-score",
          text: "Puntaje: ⭐ " + state.score + " · Aciertos: " + state.correctCount + "/" + TOTAL_QUESTIONS + " · Vidas: " + state.lives
        }),
        el("p", { class: "best", text: "Mejor puntaje: ⭐ " + getBest() }),
        el("div", { class: "actions" }, [
          el("button", { class: "btn primary", "data-autofocus": "", onclick: startGame, text: "Gioca ancora 🔄" }),
          el("button", { class: "btn ghost", onclick: () => renderGlossary(renderVictory), text: "📖 Ver glosario" }),
          el("button", { class: "btn ghost", onclick: renderStart, text: "Menú principal" })
        ])
      ],
      "victory"
    );
  }

  function renderGlossary(back) {
    hud.hidden = true;
    const cats = [...new Set(GLOSSARY.map((g) => g.cat))];
    const sections = cats.map((cat) =>
      el("div", { class: "gl-section" }, [
        el("h2", { text: cat }),
        el("div", { class: "gl-table", role: "table" }, [
          el("div", { class: "gl-row gl-head", role: "row" }, [
            el("span", { role: "columnheader", text: "🇮🇹 Italia" }),
            el("span", { role: "columnheader", text: "Traducción / sentido" }),
            el("span", { role: "columnheader", text: "🇨🇴 Colombia" })
          ]),
          ...GLOSSARY.filter((g) => g.cat === cat).map((g) =>
            el("div", { class: "gl-row", role: "row" }, [
              el("span", { class: "gl-it", role: "cell", lang: "it", text: g.it }),
              el("span", { class: "gl-lit", role: "cell", text: g.lit }),
              el("span", { class: "gl-co", role: "cell", text: g.co })
            ])
          )
        ])
      ])
    );

    screen(
      [
        el("h1", { class: "scene-title", text: "📖 Glosario Italia ↔ Colombia" }),
        el("p", { class: "intro", text: "Expresiones, refranes, muletillas, gestos y costumbres del juego, con su equivalente colombiano." }),
        ...sections,
        el("div", { class: "actions" }, [
          el("button", {
            class: "btn primary",
            "data-autofocus": "",
            onclick: () => {
              if (state && back !== renderStart) updateHud();
              back();
            },
            text: "◀ Volver"
          })
        ])
      ],
      "glossary"
    );
  }

  /* ---------- teclado ---------- */

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const buttons = app.querySelectorAll(".option:not([disabled])");
    const n = parseInt(e.key, 10);
    if (buttons.length && n >= 1 && n <= buttons.length) {
      e.preventDefault();
      buttons[n - 1].click();
    }
  });

  renderStart();
})();
