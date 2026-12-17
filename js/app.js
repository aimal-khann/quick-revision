(function () {
  const DATA = window.EXAM_GUIDE_DATA;
  const STORAGE_REVISED = "exam2_revised_chapters_v1";
  const STORAGE_THEME = "exam2_theme_v1";
  const STORAGE_QUIZ = "exam2_quiz_answers_v1";

  const state = {
    view: "home", // "home" | "section" | "chapter"
    sectionId: "01",
    chapterId: null,
    phase: "phase1", // "phase1" | "phase2" | "quiz" | "all"
    searchQuery: "",
    revised: loadJson(STORAGE_REVISED, {}),
    quizAnswers: loadJson(STORAGE_QUIZ, {})
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota or private browsing errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderRich(text) {
    // Allow intentional inline <code> tags only by escaping everything else, or convert backtick code spans
    const escaped = escapeHtml(text);
    return escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || "light";
    applyTheme(saved);
    const btn = document.getElementById("theme-toggle-btn");
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_THEME, next);
      } catch (_) {}
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0b1120" : "#4f46e5");
    }
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      const isDark = theme === "dark";
      const icon = isDark
        ? '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
      btn.innerHTML = `${icon}<span class="theme-btn-label">${isDark ? "Light mode" : "Dark mode"}</span>`;
    }
  }

  function updateGlobalProgress() {
    let total = 0;
    let done = 0;
    DATA.sections.forEach((sec) => {
      if (sec.status === "ready") {
        const chs = DATA.chapters[sec.id] || [];
        total += chs.length;
        done += chs.filter((ch) => state.revised[ch.id]).length;
      }
    });
    const el = document.getElementById("global-progress-text");
    if (el) {
      el.textContent = `${done} / ${total} revised`;
    }
  }

  function navigate(view, opts = {}) {
    state.view = view;
    if (opts.sectionId !== undefined) state.sectionId = opts.sectionId;
    if (opts.chapterId !== undefined) state.chapterId = opts.chapterId;
    if (opts.phase !== undefined) state.phase = opts.phase;
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function toggleRevised(chapterId) {
    state.revised[chapterId] = !state.revised[chapterId];
    saveJson(STORAGE_REVISED, state.revised);
    updateGlobalProgress();
    render();
  }

  function render() {
    const root = document.getElementById("app-root");
    updateGlobalProgress();

    if (state.view === "home") {
      root.innerHTML = renderHome();
      bindHomeEvents();
    } else if (state.view === "section") {
      root.innerHTML = renderSection();
      bindSectionEvents();
    } else if (state.view === "chapter") {
      root.innerHTML = renderChapter();
      bindChapterEvents();
    }
  }

  function renderHome() {
    let totalChapters = 0;
    let totalRevised = 0;

    const cards = DATA.sections
      .map((sec, idx) => {
        const isReady = sec.status === "ready";
        const secChapters = DATA.chapters[sec.id] || [];
        const doneCount = secChapters.filter((c) => state.revised[c.id]).length;
        if (isReady) {
          totalChapters += secChapters.length;
          totalRevised += doneCount;
        }
        const pct = secChapters.length ? Math.round((doneCount / secChapters.length) * 100) : 0;
        const isComplete = isReady && secChapters.length > 0 && doneCount === secChapters.length;
        const badgeClass = isComplete ? "status-done" : isReady ? "status-ready" : "status-planned";
        const badgeText = isReady ? `${doneCount}/${secChapters.length} revised` : "Planned";
        return `
          <button
            type="button"
            class="card card-interactive animate-in ${isReady ? "" : "card-locked"}"
            style="--stagger:${Math.min(idx, 6)}"
            ${isReady ? `data-open-section="${sec.id}"` : "disabled"}
          >
            <div>
              <div class="card-top">
                <span class="num-badge">${escapeHtml(sec.number)}</span>
                <span class="status-badge ${badgeClass}">${escapeHtml(badgeText)}</span>
              </div>
              <h2 class="card-title">${escapeHtml(sec.title)}</h2>
              <p>${escapeHtml(sec.subtitle)}</p>
            </div>
            <div class="card-bottom">
              ${
                isReady
                  ? `<div class="mini-progress-track" aria-hidden="true"><div class="mini-progress-fill" style="width:${pct}%"></div></div>`
                  : ""
              }
              <div class="card-meta">
                <span>${escapeHtml(sec.note)}</span>
                <span class="card-cta">${isReady ? 'Open chapters <span class="card-arrow">&rarr;</span>' : "Coming next"}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    const overallPct = totalChapters ? Math.round((totalRevised / totalChapters) * 100) : 0;

    return `
      <section class="hero animate-in" style="--stagger:0">
        <span class="eyebrow">Exam 2 Revision · 6 Sections</span>
        <h1>Choose a Section to Revise</h1>
        <p>
          Each section breaks chapters into two phases: a short plain-language summary first, then the key concepts, rules, tables, and MCQ traps you need for the exam.
        </p>
        <div class="hero-progress-card">
          <div class="hero-progress-head">
            <span class="hero-progress-label">Overall Study Progress</span>
            <span class="hero-progress-stats">${totalRevised} of ${totalChapters} chapters · <strong>${overallPct}%</strong></span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${overallPct}%"></div>
          </div>
        </div>
      </section>
      <section class="grid-sections">
        ${cards}
      </section>
    `;
  }

  function bindHomeEvents() {
    document.querySelectorAll("[data-open-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate("section", { sectionId: btn.getAttribute("data-open-section") });
      });
    });
  }

  function renderSection() {
    const sec = DATA.sections.find((s) => s.id === state.sectionId) || DATA.sections[0];
    const overview = DATA.sectionOverviews[sec.id];
    const chapters = DATA.chapters[sec.id] || [];

    const chapterCards = chapters
      .map((ch, idx) => {
        const isDone = !!state.revised[ch.id];
        const qCount = (ch.mcqs || []).length;
        const trapCount = (ch.phase2.traps || []).length;
        return `
          <button type="button" class="card card-interactive chapter-row-card animate-in" style="--stagger:${Math.min(idx + 1, 7)}" data-open-chapter="${ch.id}">
            <div class="chapter-row-main">
              <div class="chapter-row-meta-top">
                <span class="num-badge">Chapter ${ch.number}</span>
                <span class="chapter-source-range">${escapeHtml(ch.sourceRange)}</span>
              </div>
              <h2>${escapeHtml(ch.title)}</h2>
              <p>${renderRich(ch.hook)}</p>
            </div>
            <div class="chapter-row-right">
              <span class="status-badge ${isDone ? "status-done" : "status-ready"}">
                ${isDone ? "Revised" : "To revise"}
              </span>
              <span class="chapter-counts">
                ${trapCount} traps · ${qCount} MCQs
              </span>
            </div>
          </button>
        `;
      })
      .join("");

    return `
      <div class="nav-row">
        <div class="breadcrumbs">
          <button type="button" class="crumb-btn" id="back-home-link">Home</button>
          <span>/</span>
          <span>${escapeHtml(sec.title)}</span>
        </div>
        <button type="button" class="btn" id="back-home-btn">&larr; All 6 Sections</button>
      </div>

      <section class="hero animate-in" style="--stagger:0">
        <span class="eyebrow">${escapeHtml(sec.number)} · ${chapters.length} Chapter${chapters.length === 1 ? "" : "s"}</span>
        <h1>${escapeHtml(sec.title)}</h1>
        <p>${escapeHtml(sec.subtitle)}</p>
      </section>

      ${
        overview
          ? `
        <details class="overview-banner animate-in" style="--stagger:1">
          <summary>${escapeHtml(overview.title)}</summary>
          <div class="overview-banner-body">
            <p>${renderRich(overview.summary)}</p>
            <ul>
              ${overview.bullets.map((b) => `<li>${renderRich(b)}</li>`).join("")}
            </ul>
          </div>
        </details>
      `
          : ""
      }

      <div class="search-box animate-in" style="--stagger:1">
        <div class="search-input-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            id="section-search-input"
            class="search-input"
            type="search"
            placeholder="Search any concept, term, limit, or trap in ${escapeHtml(sec.title)}..."
            value="${escapeHtml(state.searchQuery)}"
          />
        </div>
        <div id="search-results-container">
          ${renderSearchResults(chapters, state.searchQuery)}
        </div>
      </div>

      <section class="grid-chapters">
        ${chapterCards}
      </section>
    `;
  }

  function renderSearchResults(chapters, query) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return "";

    const hits = [];
    chapters.forEach((ch) => {
      // Search glossary
      (ch.phase2.definitions || []).forEach((d) => {
        if ((d.term + " " + d.meaning).toLowerCase().includes(q)) {
          hits.push({
            chapterId: ch.id,
            phase: "phase2",
            label: `Ch ${ch.number} · Term: ${d.term}`,
            snippet: d.meaning
          });
        }
      });
      // Search traps
      (ch.phase2.traps || []).forEach((t) => {
        if ((t.title + " " + t.body).toLowerCase().includes(q)) {
          hits.push({
            chapterId: ch.id,
            phase: "phase2",
            label: `Ch ${ch.number} · MCQ Trap: ${t.title}`,
            snippet: t.body
          });
        }
      });
      // Search concepts
      (ch.phase2.concepts || []).forEach((c) => {
        const combined = c.title + " " + (c.summary || "") + " " + (c.bullets || []).join(" ");
        if (combined.toLowerCase().includes(q)) {
          hits.push({
            chapterId: ch.id,
            phase: "phase2",
            label: `Ch ${ch.number} · Concept: ${c.title}`,
            snippet: c.summary || (c.bullets && c.bullets[0]) || ""
          });
        }
      });
      // Search quick facts
      (ch.phase2.quickFacts || []).forEach((f) => {
        if ((f.value + " " + f.label).toLowerCase().includes(q)) {
          hits.push({
            chapterId: ch.id,
            phase: "phase2",
            label: `Ch ${ch.number} · Key Fact: ${f.value}`,
            snippet: f.label
          });
        }
      });
    });

    if (hits.length === 0) {
      return `<div class="search-results"><div class="search-hit"><div class="search-hit-text">No matches for "${escapeHtml(query)}".</div></div></div>`;
    }

    return `
      <div class="search-results">
        ${hits
          .slice(0, 10)
          .map(
            (h) => `
          <button type="button" class="search-hit" data-jump-chapter="${h.chapterId}" data-jump-phase="${h.phase}">
            <div class="search-hit-meta">${escapeHtml(h.label)}</div>
            <div class="search-hit-text">${renderRich(h.snippet)}</div>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function bindSectionEvents() {
    document.getElementById("back-home-link").addEventListener("click", () => navigate("home"));
    document.getElementById("back-home-btn").addEventListener("click", () => navigate("home"));

    document.querySelectorAll("[data-open-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate("chapter", { chapterId: btn.getAttribute("data-open-chapter"), phase: "phase1" });
      });
    });

    const input = document.getElementById("section-search-input");
    const resultsEl = document.getElementById("search-results-container");
    const chapters = DATA.chapters[state.sectionId] || [];

    function bindResultClicks() {
      resultsEl.querySelectorAll("[data-jump-chapter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          navigate("chapter", {
            chapterId: btn.getAttribute("data-jump-chapter"),
            phase: btn.getAttribute("data-jump-phase")
          });
        });
      });
    }

    bindResultClicks();

    input.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      resultsEl.innerHTML = renderSearchResults(chapters, state.searchQuery);
      bindResultClicks();
    });
  }

  function renderChapter() {
    const sec = DATA.sections.find((s) => s.id === state.sectionId) || DATA.sections[0];
    const chapters = DATA.chapters[state.sectionId] || [];
    const idx = chapters.findIndex((c) => c.id === state.chapterId);
    const ch = chapters[idx] || chapters[0];
    const prev = idx > 0 ? chapters[idx - 1] : null;
    const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;
    const isDone = !!state.revised[ch.id];

    let bodyHtml = "";
    if (state.phase === "phase1") {
      bodyHtml = renderPhase1(ch);
    } else if (state.phase === "phase2") {
      bodyHtml = renderPhase2(ch);
    } else if (state.phase === "quiz") {
      bodyHtml = renderQuiz(ch);
    } else {
      bodyHtml = renderPhase1(ch, true) + renderPhase2(ch) + renderQuiz(ch);
    }

    return `
      <div class="nav-row">
        <div class="breadcrumbs">
          <button type="button" class="crumb-btn" id="crumb-home">Home</button>
          <span>/</span>
          <button type="button" class="crumb-btn" id="crumb-section">${escapeHtml(sec.title)}</button>
          <span>/</span>
          <span>Chapter ${ch.number}</span>
        </div>
        <button type="button" class="btn" id="back-section-btn">&larr; All ${chapters.length} Chapter${chapters.length === 1 ? "" : "s"}</button>
      </div>

      <section class="chapter-header animate-in" style="--stagger:0">
        <div class="chapter-header-top">
          <div>
            <span class="eyebrow">Chapter ${ch.number} · ${escapeHtml(ch.sourceRange)}</span>
            <h1>${escapeHtml(ch.title)}</h1>
            <p class="chapter-sub">${renderRich(ch.hook)}</p>
          </div>
          <button type="button" id="toggle-revised-btn" class="btn ${isDone ? "btn-success" : ""}">
            ${
              isDone
                ? '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Marked Revised'
                : "Mark as Revised"
            }
          </button>
        </div>

        <div class="phase-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${state.phase === "phase1"}" class="phase-tab ${state.phase === "phase1" ? "active" : ""}" data-phase="phase1">
            Phase 1: Simple Summary
          </button>
          <button type="button" role="tab" aria-selected="${state.phase === "phase2"}" class="phase-tab ${state.phase === "phase2" ? "active" : ""}" data-phase="phase2">
            Phase 2: Exam Concepts
          </button>
          <button type="button" role="tab" aria-selected="${state.phase === "quiz"}" class="phase-tab ${state.phase === "quiz" ? "active" : ""}" data-phase="quiz">
            Quick MCQ Check (${(ch.mcqs || []).length})
          </button>
          <button type="button" role="tab" aria-selected="${state.phase === "all"}" class="phase-tab ${state.phase === "all" ? "active" : ""}" data-phase="all">
            Full Page View
          </button>
        </div>
      </section>

      <div class="phase-panel">
        ${bodyHtml}
      </div>

      <div class="chapter-footer-nav">
        <div>
          ${prev ? `<button type="button" class="btn" id="prev-ch-btn">&larr; Ch ${prev.number}: ${escapeHtml(prev.title)}</button>` : ""}
        </div>
        <div>
          ${next ? `<button type="button" class="btn btn-primary" id="next-ch-btn">Ch ${next.number}: ${escapeHtml(next.title)} &rarr;</button>` : ""}
        </div>
      </div>
    `;
  }

  function renderPhase1(ch, hideNextButton = false) {
    const p1 = ch.phase1;
    return `
      <div class="phase-banner">
        <div>
          <div class="phase-banner-title">Phase 1 · Plain-Language Summary</div>
          <div class="phase-banner-sub">Understand the big message of this chapter before memorizing exam details.</div>
        </div>
      </div>

      <div class="lesson-box">
        <div class="lesson-label">The Core Message in One Line</div>
        <p class="lesson-quote">${renderRich(p1.coreLesson)}</p>
      </div>

      <article class="prose-card">
        <h2>What This Chapter Is About</h2>
        ${p1.plainSummary.map((para) => `<p>${renderRich(para)}</p>`).join("")}
      </article>

      <article class="prose-card">
        <h2>Simple Real-World Anchor</h2>
        <p>${renderRich(p1.realWorldAnchor)}</p>
      </article>

      <article class="prose-card">
        <h2>What You Need to Carry Into the Exam</h2>
        <ul class="clean-list">
          ${p1.takeaways.map((item) => `<li>${renderRich(item)}</li>`).join("")}
        </ul>
      </article>

      ${
        hideNextButton
          ? ""
          : `<div class="phase-next-actions">
              <button type="button" class="btn btn-primary" id="goto-phase2-btn">Continue to Phase 2: Exam Concepts &rarr;</button>
            </div>`
      }
    `;
  }

  function renderPhase2(ch) {
    const p2 = ch.phase2;
    return `
      <div class="phase-banner">
        <div>
          <div class="phase-banner-title">Phase 2 · Exam &amp; MCQ Mastery</div>
          <div class="phase-banner-sub">Key definitions, rules, comparison tables, limits, and MCQ traps.</div>
        </div>
      </div>

      <div class="subnav-pills">
        ${p2.quickFacts && p2.quickFacts.length ? `<a class="subnav-pill" href="#sec-facts">Numbers &amp; Limits</a>` : ""}
        ${p2.definitions && p2.definitions.length ? `<a class="subnav-pill" href="#sec-defs">Definitions</a>` : ""}
        ${p2.concepts && p2.concepts.length ? `<a class="subnav-pill" href="#sec-concepts">Core Concepts</a>` : ""}
        ${p2.tables && p2.tables.length ? `<a class="subnav-pill" href="#sec-tables">Comparison Tables</a>` : ""}
        ${p2.traps && p2.traps.length ? `<a class="subnav-pill" href="#sec-traps">MCQ Traps</a>` : ""}
      </div>

      ${
        p2.quickFacts && p2.quickFacts.length
          ? `
        <section id="sec-facts">
          <div class="facts-strip">
            ${p2.quickFacts
              .map(
                (f) => `
              <div class="fact-tile">
                <div class="fact-value">${renderRich(f.value)}</div>
                <div class="fact-label">${renderRich(f.label)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </section>
      `
          : ""
      }

      ${
        p2.definitions && p2.definitions.length
          ? `
        <article class="prose-card" id="sec-defs">
          <h2>Key Terms &amp; Definitions</h2>
          <div class="def-grid">
            ${p2.definitions
              .map(
                (d) => `
              <div class="def-item">
                <div class="def-term">${renderRich(d.term)}</div>
                <p class="def-meaning">${renderRich(d.meaning)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </article>
      `
          : ""
      }

      ${
        p2.concepts && p2.concepts.length
          ? `
        <article class="prose-card" id="sec-concepts">
          <h2>Important Concepts, Rules &amp; Workflows</h2>
          ${p2.concepts
            .map(
              (c) => `
            <div class="concept-block">
              <div class="concept-title">${renderRich(c.title)}</div>
              ${c.summary ? `<p>${renderRich(c.summary)}</p>` : ""}
              ${
                c.bullets && c.bullets.length
                  ? `<ul class="clean-list">${c.bullets.map((b) => `<li>${renderRich(b)}</li>`).join("")}</ul>`
                  : ""
              }
            </div>
          `
            )
            .join("")}
        </article>
      `
          : ""
      }

      ${
        p2.tables && p2.tables.length
          ? `
        <article class="prose-card" id="sec-tables">
          <h2>Side-by-Side Tables to Memorize</h2>
          ${p2.tables
            .map(
              (t) => `
            <div class="concept-block">
              <div class="concept-title">${renderRich(t.title)}</div>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>${t.headers.map((h) => `<th>${renderRich(h)}</th>`).join("")}</tr>
                  </thead>
                  <tbody>
                    ${t.rows
                      .map((row) => `<tr>${row.map((cell) => `<td>${renderRich(cell)}</td>`).join("")}</tr>`)
                      .join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `
            )
            .join("")}
        </article>
      `
          : ""
      }

      ${
        p2.traps && p2.traps.length
          ? `
        <article class="prose-card" id="sec-traps">
          <h2>High-Yield MCQ Traps &amp; Distinctions</h2>
          <div class="traps-grid">
            ${p2.traps
              .map(
                (tr) => `
              <div class="trap-card">
                <div class="trap-title">${renderRich(tr.title)}</div>
                <p class="trap-body">${renderRich(tr.body)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </article>
      `
          : ""
      }
    `;
  }

  function renderQuiz(ch) {
    const mcqs = ch.mcqs || [];
    const chAnswers = state.quizAnswers[ch.id] || {};
    const answeredCount = Object.keys(chAnswers).length;
    const correctCount = mcqs.filter((q, i) => chAnswers[i] === q.answer).length;
    const scorePct = mcqs.length ? Math.round((correctCount / mcqs.length) * 100) : 0;

    return `
      <div class="phase-banner quiz-banner">
        <div class="quiz-header" style="width:100%;">
          <div style="flex:1;min-width:0;">
            <div class="phase-banner-title">Quick MCQ Self-Check · Chapter ${ch.number}</div>
            <div class="phase-banner-sub">Score: ${correctCount} / ${mcqs.length} correct (${answeredCount} answered)</div>
            <div class="mini-progress-track quiz-progress-track" aria-hidden="true">
              <div class="mini-progress-fill" style="width:${scorePct}%"></div>
            </div>
          </div>
          <button type="button" class="btn" id="reset-quiz-btn">Reset Chapter Quiz</button>
        </div>
      </div>

      ${mcqs
        .map((q, qi) => {
          const picked = chAnswers[qi];
          const isAnswered = picked !== undefined;
          return `
          <div class="quiz-card">
            <p class="quiz-q">${qi + 1}. ${renderRich(q.question)}</p>
            <div class="quiz-options">
              ${q.options
                .map((opt, oi) => {
                  const letter = ["A", "B", "C", "D"][oi] || String(oi + 1);
                  let cls = "";
                  if (isAnswered) {
                    if (oi === q.answer) cls = "correct";
                    else if (oi === picked) cls = "wrong";
                  }
                  return `
                    <button
                      type="button"
                      class="quiz-opt ${cls}"
                      data-q-index="${qi}"
                      data-opt-index="${oi}"
                      ${isAnswered ? "disabled" : ""}
                    >
                      <span class="quiz-opt-key">${letter}</span>
                      <span class="quiz-opt-text">${renderRich(opt)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
            ${
              isAnswered
                ? `<div class="quiz-explain"><strong>${picked === q.answer ? "Correct!" : "Not quite."}</strong> ${renderRich(q.explanation)}</div>`
                : ""
            }
          </div>
        `;
        })
        .join("")}
    `;
  }

  function bindChapterEvents() {
    const chapters = DATA.chapters[state.sectionId] || [];
    const idx = chapters.findIndex((c) => c.id === state.chapterId);
    const ch = chapters[idx] || chapters[0];
    const prev = idx > 0 ? chapters[idx - 1] : null;
    const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    document.getElementById("crumb-home").addEventListener("click", () => navigate("home"));
    document.getElementById("crumb-section").addEventListener("click", () => navigate("section"));
    document.getElementById("back-section-btn").addEventListener("click", () => navigate("section"));
    document.getElementById("toggle-revised-btn").addEventListener("click", () => toggleRevised(ch.id));

    document.querySelectorAll("[data-phase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate("chapter", { chapterId: ch.id, phase: btn.getAttribute("data-phase") });
      });
    });

    const gotoPhase2 = document.getElementById("goto-phase2-btn");
    if (gotoPhase2) {
      gotoPhase2.addEventListener("click", () => navigate("chapter", { chapterId: ch.id, phase: "phase2" }));
    }

    if (prev) {
      document.getElementById("prev-ch-btn").addEventListener("click", () => {
        navigate("chapter", { chapterId: prev.id, phase: "phase1" });
      });
    }
    if (next) {
      document.getElementById("next-ch-btn").addEventListener("click", () => {
        navigate("chapter", { chapterId: next.id, phase: "phase1" });
      });
    }

    const resetBtn = document.getElementById("reset-quiz-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        delete state.quizAnswers[ch.id];
        saveJson(STORAGE_QUIZ, state.quizAnswers);
        render();
      });
    }

    document.querySelectorAll("[data-q-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.getAttribute("data-q-index"));
        const oi = Number(btn.getAttribute("data-opt-index"));
        if (!state.quizAnswers[ch.id]) state.quizAnswers[ch.id] = {};
        state.quizAnswers[ch.id][qi] = oi;
        saveJson(STORAGE_QUIZ, state.quizAnswers);
        render();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    document.getElementById("brand-home-btn").addEventListener("click", () => navigate("home"));
    render();
  });
})();
