{
  const D = window.CPP_DATA;
  const LURL = "https://www.learncpp.com/cpp-tutorial/";
  const KEY = "cpp-week-v1";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

  const fresh = () => ({ day: 1, lessons: {}, ex: {}, right: {}, best: {}, lang: "java" });
  let S = fresh();
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const LEVELS = ["Hello, World", "Segfault Survivor", "Pointer Wrangler", "RAII Believer",
    "Move Semantics Mover", "Template Tamer", "Cache Whisperer", "Latency Hunter"];
  const totalLessons = D.days.reduce((n, d) => n + d.lessons.length, 0);
  const totalQs = Object.values(D.quiz).reduce((n, qs) => n + qs.length, 0);
  const MAX_XP = totalLessons * 10 + D.days.length * 30 + totalQs * 20;

  const xp = () => Object.keys(S.lessons).length * 10 + Object.keys(S.ex).length * 30 + Object.keys(S.right).length * 20;
  const lessonsDone = (d) => d.lessons.filter((_, i) => S.lessons[d.n + ":" + i]).length;
  const dayDone = (d) => lessonsDone(d) === d.lessons.length && S.ex[d.n];

  let toastT;
  const toast = (msg) => {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 1600);
  };

  function renderXP() {
    const x = xp();
    const frac = x / MAX_XP;
    const lvl = Math.min(LEVELS.length - 1, Math.floor(frac * LEVELS.length));
    $("#lvl").textContent = LEVELS[lvl];
    $("#xptext").textContent = x + " / " + MAX_XP + " XP · level " + (lvl + 1) + " of " + LEVELS.length;
    $("#xpbar").style.width = (frac * 100).toFixed(1) + "%";
  }

  function renderMap() {
    const map = $("#map");
    const C = 2 * Math.PI * 34;
    map.querySelectorAll(".stop").forEach((n) => n.remove());
    map.insertAdjacentHTML("beforeend", D.days.map((d) => {
      const f = lessonsDone(d) / d.lessons.length;
      const cls = ["stop", d.n === S.day ? "sel" : "", dayDone(d) ? "done" : ""].join(" ");
      return `<button class="${cls}" data-day="${d.n}" aria-label="Day ${d.n}: ${esc(d.title)}">
        <span class="dot">${dayDone(d) ? "✓" : d.n}
          ${f > 0 ? `<svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="34" fill="none" stroke="#ff8fa3" stroke-width="3"
            stroke-dasharray="${(f * C).toFixed(1)} ${C.toFixed(1)}" stroke-linecap="round"/></svg>` : ""}</span>
        <span class="lbl">${esc(d.title)}</span></button>`;
    }).join(""));
    let last = 0;
    D.days.forEach((d, i) => { if (dayDone(d)) last = i; });
    const anyDone = D.days.some(dayDone);
    $("#mapfill").style.width = anyDone ? (last / (D.days.length - 1)) * 86 + "%" : "0";
  }

  function renderDay() {
    const d = D.days[S.day - 1];
    $("#day").innerHTML = `
      <div class="kicker">Day ${d.n} of 7 · about 1 hour</div>
      <h2>${esc(d.title)}</h2>
      <p class="why"><b>${esc(d.tagline)}.</b> ${esc(d.why)}</p>
      <ul class="lessons">${d.lessons.map(([num, name, slug], i) => {
        const k = d.n + ":" + i;
        return `<li><label class="${S.lessons[k] ? "ok" : ""}">
          <input type="checkbox" data-k="${k}" ${S.lessons[k] ? "checked" : ""}>
          <span class="num">${esc(num)}</span>
          <a href="${LURL + esc(slug)}" target="_blank" rel="noopener">${esc(name)}</a></label></li>`;
      }).join("")}</ul>
      <div class="tip"><b>Skip or skim:</b> ${esc(d.skim)}</div>`;

    const ex = typeof d.exercise === "string" ? { goal: d.exercise, steps: [] } : d.exercise;
    $("#exercise").classList.toggle("is-done", !!S.ex[d.n]);
    $("#exercise").innerHTML = `
      <div class="ex-head"><h3>Build it</h3><span class="badge">${S.ex[d.n] ? "✓ " : ""}+30 XP</span></div>
      <p class="goal">${fmt(ex.goal)}</p>
      ${ex.steps.length ? `<ol class="ex-steps">${ex.steps.map((s) => `<li><span>${fmt(s)}</span></li>`).join("")}</ol>` : ""}
      ${ex.check ? `<div class="tip check"><b>What to notice</b>${fmt(ex.check)}</div>` : ""}
      <div class="row">
        <button class="btn ${S.ex[d.n] ? "on" : ""}" id="exbtn">${S.ex[d.n] ? "Done ✓" : "Mark exercise done"}</button>
        <a class="btn ghost" href="#quiz" data-quiz="${d.n}" style="text-decoration:none">Day ${d.n} quiz →</a>
      </div>`;

    $("#extra").innerHTML = `<h3>Beyond learncpp</h3>
      <p class="why">Useful references for gaps the tutorial doesn't cover yet.</p>
      <ul>${D.extra.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`;
  }

  // Quiz state is kept in memory only; scores and first-time correct answers are persisted.
  let Q = { mode: 1, list: [], i: 0, score: 0, answered: false };

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function startQuiz(mode) {
    let list;
    if (mode === "boss") {
      const all = [];
      Object.entries(D.quiz).forEach(([day, qs]) => qs.forEach((q, i) => all.push({ ...q, day: +day, idx: i })));
      list = shuffle(all).slice(0, 10);
    } else {
      list = D.quiz[mode].map((q, i) => ({ ...q, day: mode, idx: i }));
    }
    list = list.map((q) => ({ ...q, order: shuffle(q.o.map((_, i) => i)) }));
    Q = { mode, list, i: 0, score: 0, answered: false };
    renderPick();
    renderQ();
  }

  function renderPick() {
    const chips = D.days.map((d) => {
      const b = S.best[d.n];
      return `<button class="chip" data-mode="${d.n}" aria-pressed="${Q.mode === d.n}">Day ${d.n}${b != null ? `<small>best ${b}/5</small>` : ""}</button>`;
    });
    const bb = S.best.boss;
    chips.push(`<button class="chip" data-mode="boss" aria-pressed="${Q.mode === "boss"}">Boss fight: 10 mixed${bb != null ? `<small>best ${bb}/10</small>` : ""}</button>`);
    $("#quizpick").innerHTML = chips.join("");
  }

  function renderQ() {
    const box = $("#quizbox");
    if (Q.i >= Q.list.length) {
      const n = Q.list.length;
      const k = Q.mode;
      S.best[k] = Math.max(S.best[k] ?? 0, Q.score);
      save();
      renderPick();
      const msg = Q.score === n ? "Flawless. Ship it." : Q.score >= n * 0.6 ? "Solid. Review the misses and go again." : "Re-read today's lessons, then retry.";
      box.innerHTML = `<div class="score"><div class="big">${Q.score}/${n}</div><p>${msg}</p>
        <div class="row" style="justify-content:center"><button class="btn" id="again">Try again</button>
        <button class="btn ghost" data-mode="boss">Boss fight</button></div></div>`;
      return;
    }
    const q = Q.list[Q.i];
    box.innerHTML = `
      <div class="qhead"><span>${Q.mode === "boss" ? "Boss fight · from day " + q.day : "Day " + q.day}</span>
        <span>Question ${Q.i + 1} of ${Q.list.length} · score ${Q.score}</span></div>
      <p class="q">${esc(q.q)}</p>
      ${q.code ? `<pre class="snip"><code>${esc(q.code)}</code></pre>` : ""}
      <div class="opts">${q.order.map((oi, pos) => `<button class="opt" data-oi="${oi}"><kbd aria-hidden="true">${pos + 1}</kbd><span>${esc(q.o[oi])}</span></button>`).join("")}</div>
      <div id="fb"></div>`;
    Q.answered = false;
  }

  function answer(oi) {
    if (Q.answered) return;
    Q.answered = true;
    const q = Q.list[Q.i];
    const ok = oi === q.a;
    document.querySelectorAll(".opt").forEach((b) => {
      b.disabled = true;
      const v = +b.dataset.oi;
      if (v === q.a) b.classList.add("right");
      else if (v === oi) b.classList.add("wrong");
    });
    if (ok) {
      Q.score++;
      const k = q.day + ":" + q.idx;
      if (!S.right[k]) { S.right[k] = true; save(); renderXP(); toast("+20 XP"); }
    }
    $("#fb").innerHTML = `<div class="fb ${ok ? "y" : "n"}"><b>${ok ? "Correct." : "Not quite."}</b>${esc(q.e)}</div>
      <div class="row" style="margin-top:14px"><button class="btn" id="next">${Q.i + 1 < Q.list.length ? "Next question" : "See score"}</button></div>`;
    $("#next").focus();
  }

  function renderCheats() {
    const f = ($("#search").value || "").toLowerCase();
    const lang = S.lang;
    const rows = D.cheats.filter((c) => !f || (c.topic + c.cpp + c.why + c[lang]).toLowerCase().includes(f));
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    const L = lang === "py" ? "Python" : "Java";
    $("#cheat").innerHTML = `<thead><tr><th>Concept</th><th>${L}</th><th>C++</th><th>Why it differs</th></tr></thead>
      <tbody>${rows.map((c) => `<tr>
        <td data-l="Concept"><b>${esc(c.topic)}</b></td>
        <td data-l="${L}"><pre>${esc(c[lang])}</pre></td>
        <td data-l="C++" class="cpp"><pre>${esc(c.cpp)}</pre></td>
        <td data-l="Why" class="why">${esc(c.why)}</td></tr>`).join("") ||
        `<tr><td colspan="4">Nothing matches "${esc(f)}".</td></tr>`}</tbody>`;
  }

  function renderSetup() {
    $("#steps").innerHTML = D.setup.map((s, i) => `<li class="card"><h3>${esc(s.h)}</h3><p>${fmt(s.body)}</p>
      <div class="codebox"><pre><code>${esc(s.code)}</code></pre><button class="copy" data-copy="${i}">Copy</button></div></li>`).join("");
  }

  function route() {
    const v = ["plan", "quiz", "cheats", "setup"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "plan";
    document.querySelectorAll(".view").forEach((s) => (s.hidden = s.id !== "v-" + v));
    document.querySelectorAll(".tabs a").forEach((a) => a.setAttribute("aria-current", a.dataset.v === v ? "page" : "false"));
  }

  function renderAll() { renderXP(); renderMap(); renderDay(); }

  // One delegated listener keeps handlers working after each innerHTML re-render.
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    if (t.dataset.day) { S.day = +t.dataset.day; save(); renderMap(); renderDay(); location.hash = "plan"; }
    else if (t.id === "exbtn") {
      const n = S.day;
      if (S.ex[n]) delete S.ex[n]; else { S.ex[n] = true; toast("+30 XP"); }
      save(); renderAll();
      if (dayDone(D.days[n - 1])) toast("Day " + n + " complete!");
    }
    else if (t.dataset.quiz) { startQuiz(+t.dataset.quiz); }
    else if (t.dataset.mode) { startQuiz(t.dataset.mode === "boss" ? "boss" : +t.dataset.mode); location.hash = "quiz"; }
    else if (t.dataset.oi != null && t.classList.contains("opt")) { answer(+t.dataset.oi); }
    else if (t.id === "next") { Q.i++; renderQ(); }
    else if (t.id === "again") { startQuiz(Q.mode); }
    else if (t.dataset.lang) { S.lang = t.dataset.lang; save(); renderCheats(); }
    else if (t.dataset.copy != null) {
      const code = D.setup[+t.dataset.copy].code;
      navigator.clipboard?.writeText(code).then(() => { t.textContent = "Copied"; setTimeout(() => (t.textContent = "Copy"), 1200); })
        .catch(() => { t.textContent = "Select & copy"; });
    }
    else if (t.id === "reset") { $("#modal").hidden = false; $("#no").focus(); }
    else if (t.id === "no") { $("#modal").hidden = true; }
    else if (t.id === "yes") { S = fresh(); save(); $("#modal").hidden = true; renderAll(); startQuiz(1); renderCheats(); toast("Progress reset"); }
  });

  document.addEventListener("change", (e) => {
    const k = e.target.dataset.k;
    if (!k) return;
    if (e.target.checked) { S.lessons[k] = true; toast("+10 XP"); } else delete S.lessons[k];
    save();
    const d = D.days[S.day - 1];
    renderAll();
    if (e.target.checked && dayDone(d)) toast("Day " + d.n + " complete!");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#modal").hidden = true;
    if (location.hash !== "#quiz" || e.target.tagName === "INPUT") return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4 && !Q.answered) { const b = document.querySelectorAll(".opt")[n - 1]; if (b) answer(+b.dataset.oi); }
  });

  $("#search").addEventListener("input", renderCheats);
  window.addEventListener("hashchange", route);

  renderAll();
  startQuiz(S.day);
  renderCheats();
  renderSetup();
  route();
}
