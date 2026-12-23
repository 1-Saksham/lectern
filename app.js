(() => {
  const courses = window.COURSES;
  const { bank, byLecture, practice } = window.QUIZZES;
  const formulas = window.FORMULAS;
  const main = document.getElementById("main");
  const side = document.getElementById("side");
  const search = document.getElementById("q");

  // Flat lookup: video id -> where it sits in its course.
  const index = new Map();
  for (const course of courses) {
    course.all = [];
    course.chapters.forEach((chapter, c) => chapter.lectures.forEach(lecture => {
      const entry = { course, chapter, c, lecture, pos: course.all.length };
      course.all.push(entry);
      index.set(lecture.id, entry);
    }));
  }

  // Progress is saved in this browser only.
  const KEY = "lectern-progress";
  let saved = { done: {}, last: {} };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.done && s.last) saved = s;
  } catch {}
  saved.quiz ||= {}; // quiz key -> { a: { question id: answer }, done }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };

  const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const hours = s => {
    const m = Math.round(s / 60);
    return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
  };
  const total = ls => ls.reduce((n, l) => n + l.length, 0);
  const doneIn = ls => ls.filter(l => saved.done[l.id]).length;
  const lecturesOf = course => course.all.map(e => e.lecture);
  const bar = (n, of) => `<div class="bar"><i style="width:${n / of * 100}%"></i></div>`;
  const crumb = parts => `<nav class="crumb" aria-label="Breadcrumb">${parts.map(([t, h]) => `<a href="${h}">${esc(t)}</a><span aria-hidden="true">/</span>`).join("")}</nav>`;
  const chapterUrl = (course, c) => `#/${course.slug}/chapter/${c + 1}`;
  const watchUrl = (id, at) => `#/watch/${id}${at ? `/${at}` : ""}`;

  const math = s => esc(s)
    .replace(/_\{([^}]*)\}|_([A-Za-z0-9π])/g, (m, a, b) => `<sub>${a || b}</sub>`)
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/\[\[(.*?)¦(.*?)\]\]/g, '<span class="frac"><span>$1</span><span class="sr"> over </span><span>$2</span></span>');

  // ---- Formulas ----
  const formulaTable = s => `<dl class="formulas">${s.rows.map(([name, formula, note]) =>
    `<div><dt>${math(name)}</dt><dd><div class="formula" tabindex="-1">${formula.split(/,  /).map(p => `<span>${math(p)}</span>`).join("")}</div>${note ? `<p class="soft small">${math(note)}</p>` : ""}</dd></div>`).join("")}</dl>`;
  const formulasFor = (k, video) => (formulas[k.slug] || []).flatMap(g => g.sections).filter(s => s.lectures.includes(video));

  function formulaPage(k, target) {
    drawSide(k, "formulas");
    document.title = `Formula sheet | ${k.code} | Lectern`;
    const groups = formulas[k.slug] || [];
    main.innerHTML = courseHead(k, "formulas") +
      `<div class="sheet-top"><h2>Formula sheet</h2><button class="btn" type="button" id="print">Print or save as PDF</button></div>
      <nav class="jump" aria-label="Topics on this page">${groups.map(g => `<div><p>${esc(g.label)}</p><ul>${g.sections.map(s => `<li><a href="#/${k.slug}/formulas/${s.id}">${esc(s.title)}</a></li>`).join("")}</ul></div>`).join("")}</nav>` +
      groups.map(g => `<section class="sheet"><p class="label">${esc(g.label)}</p><h2>${esc(g.title)}</h2>${g.sections.map(s => {
        const from = s.lectures.map(id => index.get(id)).filter(Boolean);
        return `<section id="f-${s.id}" tabindex="-1"><h3>${esc(s.title)}</h3>${from.length ? `<p class="soft small from">${from.map(e => `<a class="link" href="${watchUrl(e.lecture.id)}">${esc(e.lecture.title)}</a>`).join(", ")}</p>` : ""}${formulaTable(s)}</section>`;
      }).join("")}</section>`).join("");
    document.getElementById("print").onclick = () => window.print();
    const el = target && document.getElementById(`f-${target}`);
    if (el) { el.scrollIntoView(); el.focus({ preventScroll: true }); }
    return !!el;
  }

  // ---- Quizzes ----
  const parseNumber = s => {
    const t = String(s).trim().replace(/[−–]/g, "-").replace(/,(?=\d{3}\b)/g, "").replace(",", ".");
    return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t) ? Number(t) : NaN;
  };
  const isRight = (q, v) => q.type === "mcq"
    ? v === q.answer
    : Math.abs(parseNumber(v) - q.answer) <= (q.tol ?? Math.abs(q.answer) * 0.01) + 1e-9;
  const answered = (st, id) => st?.a[id] !== undefined && st.a[id] !== "";
  const score = (key, qs) => {
    const st = saved.quiz[key];
    return { right: qs.filter(x => answered(st, x.id) && isRight(bank[x.id], st.a[x.id])).length, tried: qs.filter(x => answered(st, x.id)).length, of: qs.length, done: !!st?.done };
  };
  const lectureScore = id => byLecture[id] && score(id, byLecture[id]);

  // test: answers are hidden until the whole test is submitted.
  // review(at): called to jump back to a topic in the video.
  function mountQuiz(root, key, qs, { test = false, review } = {}) {
    let at = Math.max(0, qs.findIndex(x => !answered(saved.quiz[key], x.id)));
    if (saved.quiz[key]?.done) at = 0;
    let confirming = false, message = "", draft;
    const state = () => saved.quiz[key] || { a: {}, done: false };
    const store = (id, v) => { const st = saved.quiz[key] ||= { a: {}, done: false }; st.a[id] = v; save(); };
    const reveal = id => test ? state().done : answered(state(), id);

    const draw = focus => {
      const st = state(), ref = qs[at], q = bank[ref.id], value = st.a[q.id], shown = reveal(q.id);
      const s = score(key, qs), finished = test ? st.done : s.tried === s.of;
      const pills = qs.map((x, i) => {
        const has = answered(st, x.id), open = reveal(x.id), ok = has && isRight(bank[x.id], st.a[x.id]);
        const cls = open ? (ok ? "right" : "wrong") : has ? "filled" : "";
        const note = open ? (ok ? ", correct" : has ? ", incorrect" : ", not answered") : has ? ", answered" : "";
        return `<button type="button" class="pill ${cls}" data-go="${i}" aria-label="Question ${i + 1}${note}" ${i === at ? 'aria-current="step"' : ""}>${i + 1}</button>`;
      }).join("");
      const field = q.type === "mcq"
        ? `<div class="options">${q.options.map((o, i) => {
            const cls = shown ? (i === q.answer ? "right" : i === value ? "wrong" : "") : "";
            const tag = shown ? (i === q.answer ? "Correct answer" : i === value ? "Your answer" : "") : "";
            return `<label class="option ${cls}"><input type="radio" name="opt" id="opt-${i}" value="${i}" ${(shown || test ? value : draft) === i ? "checked" : ""} ${shown ? "disabled" : ""}><span class="letter" aria-hidden="true">${"ABCD"[i]}</span><span>${math(o)}</span>${tag ? `<em>${tag}</em>` : ""}</label>`;
          }).join("")}</div>`
        : `<div class="answer"><label for="num">Your answer</label><div class="row"><input id="num" type="text" inputmode="text" autocomplete="off" value="${esc(shown || test ? value ?? "" : draft ?? "")}" ${shown ? "disabled" : ""} aria-describedby="num-help">${q.unit ? `<span>${math(q.unit)}</span>` : ""}</div><p class="soft small" id="num-help">${shown ? "" : "Type a number. Answers within 1% are accepted unless the question needs more precision."}</p></div>`;
      const ok = shown && answered(st, q.id) && isRight(q, value);
      const feedback = shown ? `<div class="feedback ${ok ? "right" : "wrong"}">
          <h3 id="verdict" tabindex="-1">${ok ? "Correct" : answered(st, q.id) ? "Not quite" : "Not answered"}</h3>
          ${ok && q.type === "mcq" ? "" : `<p>${q.type === "mcq" ? `The answer is <b>${"ABCD"[q.answer]}</b>.` : `The answer is <b>${math(String(q.answer).replace("-", "−"))}${q.unit ? " " + math(q.unit) : ""}</b>.`}</p>`}
          <h4>Solution</h4><ol class="work">${q.work.split("\n").map(w => `<li>${math(w)}</li>`).join("")}</ol>
          <h4>Why it works</h4><p>${math(q.why)}</p>
          ${review && ref.at !== undefined && !ok ? `<button class="btn" type="button" data-review="${ref.at}">Watch this topic again (${clock(ref.at)})</button>` : ""}
        </div>` : "";
      const last = at === qs.length - 1;
      root.innerHTML = `<div class="quiz-top"><div class="pills">${pills}</div>${finished ? `<p class="result"><b>${test ? `${s.right * 2} of ${s.of * 2} marks` : `${s.right} of ${s.of} correct`}</b></p>` : ""}</div>
        <form class="question" novalidate>
          <p class="meta"><span>Question ${at + 1} of ${qs.length}</span><span>${q.type === "mcq" ? "Choose one answer" : "Numerical answer"}</span>${q.source ? `<span>${esc(q.source)}</span>` : ""}</p>
          <h3 id="stem" tabindex="-1">${math(q.q)}</h3>
          ${drawCircuit(q.fig)}
          <fieldset><legend class="sr">Answer</legend>${field}</fieldset>
          <p class="warn" role="alert">${esc(message)}</p>
          ${feedback}
          <div class="row">
            ${at > 0 ? '<button class="btn" type="button" data-go="' + (at - 1) + '">Previous</button>' : ""}
            ${!shown && !test ? '<button class="btn main" type="submit">Check answer</button>' : ""}
            ${!last ? `<button class="btn ${shown || test ? "main" : ""}" type="${test && !st.done ? "submit" : "button"}" ${test && !st.done ? "" : `data-go="${at + 1}"`}>${shown || test ? "Next question" : "Skip"}</button>` : ""}
            ${test && !st.done ? `<button class="btn ${last ? "main" : ""}" type="button" data-submit>${confirming ? "Submit anyway" : "Submit test"}</button>` : ""}
            ${finished || (!test && s.tried) ? '<button class="btn" type="button" data-reset>Start again</button>' : ""}
          </div>
        </form>`;
      message = "";
      if (focus) root.querySelector(focus)?.focus({ preventScroll: focus === "#verdict" });
    };

    // Test answers are saved as they are typed or chosen. Practice answers are saved when checked.
    const read = () => {
      const q = bank[qs[at].id];
      if (q.type === "mcq") { const o = root.querySelector("input[name=opt]:checked"); return o ? +o.value : undefined; }
      return root.querySelector("#num").value.trim();
    };
    root.oninput = () => {
      if (reveal(qs[at].id)) return;
      const v = read();
      if (test) store(qs[at].id, v); else draft = v;
    };
    const go = i => { at = i; draft = undefined; confirming = false; draw("#stem"); };
    root.onsubmit = e => {
      e.preventDefault();
      const q = bank[qs[at].id];
      if (reveal(q.id)) return;
      const v = read(), badNumber = q.type === "num" && v && Number.isNaN(parseNumber(v));
      if (test) {
        if (badNumber) { message = "Enter a number only, for example 6.71 or -2.5."; return draw("#num"); }
        if (at < qs.length - 1) go(at + 1);
        return;
      }
      if (v === undefined || v === "") { message = q.type === "mcq" ? "Choose an answer first." : "Enter a number first."; return draw(q.type === "mcq" ? "#opt-0" : "#num"); }
      if (badNumber) { message = "Enter a number only, for example 6.71 or -2.5."; return draw("#num"); }
      store(q.id, v);
      draft = undefined;
      draw("#verdict");
    };
    root.onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.go !== undefined) go(+b.dataset.go);
      else if (b.dataset.review !== undefined) review(+b.dataset.review);
      else if ("reset" in b.dataset) { delete saved.quiz[key]; save(); go(0); }
      else if ("submit" in b.dataset) {
        const left = qs.length - score(key, qs).tried;
        if (left && !confirming) { confirming = true; message = `${left} ${left === 1 ? "question is" : "questions are"} not answered yet.`; return draw("[data-submit]"); }
        (saved.quiz[key] ||= { a: {}, done: false }).done = true;
        save();
        go(0);
        root.scrollIntoView({ block: "start" });
      }
    };
    draw();
  }

  function practicePage(k) {
    drawSide(k, "practice");
    document.title = `Practice | ${k.code} | Lectern`;
    const card = p => {
      const s = score(`${k.slug}/${p.slug}`, p.questions), test = p.group === "tests";
      const status = test ? (s.done ? `Scored ${s.right * 2} of ${s.of * 2} marks` : s.tried ? `${s.tried} of ${s.of} answered` : "Not started") : s.tried ? `${s.right} of ${s.of} correct` : "Not started";
      return `<a class="chapter" href="#/${k.slug}/practice/${p.slug}">${p.label ? `<span class="n">${esc(p.label)}</span>` : '<span class="n">Practice test</span>'}<h2>${esc(p.title)}</h2><p class="soft small">${esc(p.summary)}</p>
        <div class="foot"><span>${p.questions.length} questions${test ? `, ${p.questions.length * 2} marks, ${p.minutes} minutes` : ""}</span><span>${status}</span></div></a>`;
    };
    const all = practice[k.slug] || [];
    const group = (g, title, note) => `<section class="practice"><h2>${title}</h2><p class="soft small">${note}</p><div class="chapters">${all.filter(p => p.group === g).map(card).join("")}</div></section>`;
    main.innerHTML = courseHead(k, "practice") +
      group("tests", "Practice tests", "Original papers. Solutions appear after you submit the whole test.") +
      group("topics", "Topic practice", "For syllabus topics that have no video. You see the solution after each answer.") +
      `<p class="soft small">Every lecture also has its own short quiz below the video.</p>`;
  }

  function practiceQuiz(k, p) {
    drawSide(k, "practice");
    document.title = `${p.title} | Lectern`;
    const test = p.group === "tests";
    main.innerHTML = crumb([["My courses", "#/"], [`${k.code} ${k.title}`, `#/${k.slug}`], ["Practice", `#/${k.slug}/practice`]]) +
      `<div class="head">${p.label ? `<p class="label">${esc(p.label)}</p>` : ""}<h1>${esc(p.title)}</h1><p class="soft">${test ? `${p.questions.length} questions, 2 marks each. Suggested time ${p.minutes} minutes. Give numerical answers to two decimal places.` : esc(p.summary)}</p></div><section class="quiz" aria-label="Questions"></section>`;
    mountQuiz(main.querySelector(".quiz"), `${k.slug}/${p.slug}`, p.questions, { test });
  }

  function drawSide(course, c) {
    side.innerHTML = `<a href="#/" ${course ? "" : 'aria-current="page"'}>My courses</a>` + courses.map(k =>
      `<p>${esc(k.code)} ${esc(k.title)}</p><a href="#/${k.slug}" ${k === course && c == null ? 'aria-current="page"' : ""}>All chapters</a>` +
      `<a href="#/${k.slug}/practice" ${k === course && c === "practice" ? 'aria-current="page"' : ""}>Practice</a><a href="#/${k.slug}/formulas" ${k === course && c === "formulas" ? 'aria-current="page"' : ""}>Formula sheet</a>` +
      k.chapters.map((h, i) => `<a href="${chapterUrl(k, i)}" ${k === course && c === i ? 'aria-current="true"' : ""}>${esc(h.title)}</a>`).join("")
    ).join("");
  }

  // Diode I-V curve, the first graph students meet in EC101.
  const curve = `<svg viewBox="0 0 220 120" fill="none" stroke="currentColor" aria-hidden="true"><path d="M8 72H212M96 8V114" stroke-width="1.5" opacity=".35"/><path d="M26 114C28 84 30 77 42 76L96 72C132 72 142 68 150 48L162 10" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function home() {
    drawSide();
    document.title = "My courses | Lectern";
    main.innerHTML = `<div class="head"><h1>My courses</h1></div>` + courses.map(k => {
      const ls = lecturesOf(k), n = doneIn(ls), last = index.get(saved.last[k.slug]);
      return `<article class="course">
        <div class="cover">${curve}<b>${esc(k.code)}</b></div>
        <div class="body">
          <div><h2>${esc(k.title)}</h2><p class="soft small">${esc(k.level)}, taught in ${esc(k.language)}</p></div>
          <p class="small">${k.chapters.length} chapters, ${ls.length} lectures, ${hours(total(ls))}</p>
          <div>${bar(n, ls.length)}<p class="soft small" style="margin-top:6px">${n} of ${ls.length} lectures completed</p></div>
          <div class="row"><a class="btn main" href="${last ? watchUrl(last.lecture.id) : `#/${k.slug}`}">${last ? "Continue learning" : "Start course"}</a>
          ${last ? `<a class="btn" href="#/${k.slug}">View chapters</a>` : ""}</div>
          ${last ? `<p class="soft small">Last opened: ${esc(last.lecture.title)}</p>` : ""}
        </div></article>`;
    }).join("");
  }

  function courseHead(k, tab) {
    const ls = lecturesOf(k);
    const on = t => t === tab ? 'aria-current="page"' : "";
    return crumb([["My courses", "#/"]]) +
      `<div class="head"><h1>${esc(k.code)} ${esc(k.title)}</h1><p class="soft">${ls.length} lectures, ${hours(total(ls))}. ${doneIn(ls)} completed.</p></div>
      <nav class="tabs" aria-label="Course sections"><a href="#/${k.slug}" ${on("chapters")}>Chapters</a><a href="#/${k.slug}/practice" ${on("practice")}>Practice</a><a href="#/${k.slug}/formulas" ${on("formulas")}>Formulas</a><a href="#/${k.slug}/about" ${on("about")}>About</a></nav>`;
  }

  function coursePage(k, tab) {
    drawSide(k);
    document.title = `${k.code} ${k.title} | Lectern`;
    main.innerHTML = courseHead(k, tab) +
      (tab === "about"
        ? `<div class="about"><p>${esc(k.about)}</p>
          <dl><dt>Teacher</dt><dd>${esc(k.teacher)}</dd><dt>Level</dt><dd>${esc(k.level)}</dd><dt>Language</dt><dd>${esc(k.language)}</dd><dt>Videos</dt><dd><a href="https://www.youtube.com/playlist?list=${k.playlist}" target="_blank" rel="noopener">Original YouTube playlist</a></dd></dl>
          <p class="soft small">Videos belong to ${esc(k.teacher)} and play from YouTube. Topic times are approximate. Your progress is saved in this browser.</p></div>`
        : `<div class="chapters">${k.chapters.map((h, i) => {
            const n = doneIn(h.lectures);
            return `<a class="chapter" href="${chapterUrl(k, i)}"><span class="n">${esc(h.label)}</span><h2>${esc(h.title)}</h2><p class="soft small">${esc(h.summary)}</p>
              <div class="foot"><span>${h.lectures.length} lectures, ${hours(total(h.lectures))}${n ? `, ${n} completed` : ""}</span>${bar(n, h.lectures.length)}</div></a>`;
          }).join("")}</div>
          <section class="missing"><h2>Other topics in the syllabus</h2><p class="soft small">These have no video in this course. Study them from your textbooks, then try the practice questions.</p>
            <div class="groups">${k.missing.map(m => `<div><p class="label">${esc(m.label)}</p><h3>${esc(m.title)}</h3><ul>${m.topics.map(t => `<li>${esc(t)}</li>`).join("")}</ul>${m.practice ? `<p><a class="link small" href="#/${k.slug}/practice/${m.practice}">Practise these topics</a></p>` : ""}${m.formulas ? `<p><a class="link small" href="#/${k.slug}/formulas/${m.formulas}">Formulas for these topics</a></p>` : ""}</div>`).join("")}</div></section>`);
  }

  function chapterPage(k, c) {
    const h = k.chapters[c];
    drawSide(k, c);
    document.title = `${h.title} | Lectern`;
    main.innerHTML = crumb([["My courses", "#/"], [`${k.code} ${k.title}`, `#/${k.slug}`]]) +
      `<div class="head"><p class="label">${esc(h.label)}</p><h1>${esc(h.title)}</h1><p class="soft">${esc(h.summary)}</p><p class="soft small">${h.lectures.length} lectures, ${hours(total(h.lectures))}</p></div>
      <ol class="lectures">${h.lectures.map(l => `<li><a class="lecture" href="${watchUrl(l.id)}">
        <div class="thumb"><img src="https://i.ytimg.com/vi/${l.id}/mqdefault.jpg" alt="" loading="lazy"><span>${clock(l.length)}</span></div>
        <div><h2>${esc(l.title)}</h2><p>${esc(l.topics.map(t => t[1]).join(", "))}</p></div>
        <div class="status">${saved.done[l.id] ? '<span class="tick">Completed</span>' : ""}${(s => !s ? "" : s.tried ? `<span>Quiz ${s.right}/${s.of}</span>` : `<span>${s.of} questions</span>`)(lectureScore(l.id))}</div></a></li>`).join("")}</ol>`;
  }

  // ---- Player ----
  let player = null, timer = 0, visit = 0;
  let api;
  const loadApi = () => api ||= new Promise((ok, fail) => {
    window.onYouTubeIframeAPIReady = () => ok(window.YT);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => { api = null; fail(new Error("YouTube player script did not load")); };
    document.head.append(s);
  });
  function closePlayer() {
    visit++;
    clearInterval(timer);
    try { player?.destroy(); } catch {}
    player = null;
  }

  function watch(entry, at) {
    const { course: k, chapter: h, c, lecture: l, pos } = entry;
    const mine = visit;
    drawSide(k, c);
    document.title = `${l.title} | Lectern`;
    saved.last[k.slug] = l.id;
    save();
    const prev = k.all[pos - 1], next = k.all[pos + 1];
    const sheet = formulasFor(k, l.id);
    const src = (start, play) => `https://www.youtube.com/embed/${l.id}?enablejsapi=1&rel=0&playsinline=1&origin=${encodeURIComponent(location.origin)}&start=${start}${play ? "&autoplay=1" : ""}`;
    main.innerHTML = crumb([[k.code, `#/${k.slug}`], [h.title, chapterUrl(k, c)]]) +
      `<div class="watch"><div>
        <div class="frame"><iframe id="player" title="${esc(l.title)}" src="${src(at, false)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        <div class="under"><div><h1>${esc(l.title)}</h1><p class="soft small" style="margin-top:6px">Lecture ${h.lectures.indexOf(l) + 1} of ${h.lectures.length} in this chapter, ${clock(l.length)}</p></div>
        <div class="row"><button class="btn" id="done" type="button"></button>
          ${prev ? `<a class="btn next" href="${watchUrl(prev.lecture.id)}">Previous</a>` : ""}
          ${next ? `<a class="btn main ${prev ? "" : "next"}" href="${watchUrl(next.lecture.id)}">Next lecture</a>` : ""}</div>
        ${next ? `<p class="soft small">Up next: ${esc(next.lecture.title)}</p>` : ""}</div></div>
      <section class="topics" aria-label="Topics in this video"><h2>Topics in this video</h2><p class="soft small">Select a topic to jump to it.</p>
        <ol>${l.topics.map(([s, t]) => `<li><button type="button" data-at="${s}"><time>${clock(s)}</time><span>${esc(t)}</span></button></li>`).join("")}</ol></section></div>
      ${sheet.length ? `<details class="check" open><summary><h2>Formulas for this lecture</h2></summary>${sheet.map(s => `<h3>${esc(s.title)}</h3>${formulaTable(s)}`).join("")}<p><a class="link small" href="#/${k.slug}/formulas">Open the full formula sheet</a></p></details>` : ""}
      ${byLecture[l.id] ? `<section class="check" aria-labelledby="check-title"><h2 id="check-title">Check your understanding</h2><p class="soft small">Try these after the lecture. Each answer comes with a full solution.</p><div class="quiz"></div></section>` : ""}`;

    const doneBtn = document.getElementById("done");
    const drawDone = () => {
      const d = !!saved.done[l.id];
      doneBtn.textContent = d ? "Completed" : "Mark as complete";
      doneBtn.classList.toggle("is-done", d);
      doneBtn.setAttribute("aria-pressed", d);
    };
    const setDone = d => { if (d) saved.done[l.id] = 1; else delete saved.done[l.id]; save(); drawDone(); };
    drawDone();
    doneBtn.onclick = () => setDone(!saved.done[l.id]);

    const buttons = [...main.querySelectorAll("[data-at]")];
    const highlight = now => {
      const cur = buttons.filter(b => +b.dataset.at <= now + 0.5).pop();
      for (const b of buttons) b === cur ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    };
    if (at) highlight(at);
    let ready = false;
    const jump = (s, scroll) => {
      highlight(s);
      if (ready) { player.seekTo(s, true); player.playVideo(); }
      else document.getElementById("player").src = src(s, true);
      if (scroll || innerWidth <= 1080) main.querySelector(".frame").scrollIntoView({ block: "start" });
    };
    for (const b of buttons) b.onclick = () => jump(+b.dataset.at);
    if (byLecture[l.id]) mountQuiz(main.querySelector(".quiz"), l.id, byLecture[l.id], { review: s => jump(s, true) });

    // The embed plays without this script. It adds topic tracking and automatic completion.
    loadApi().then(YT => {
      if (mine !== visit) return;
      player = new YT.Player("player", { events: {
        onReady: () => { ready = mine === visit; },
        onStateChange: e => {
          if (mine !== visit) return;
          clearInterval(timer);
          if (e.data === YT.PlayerState.PLAYING) timer = setInterval(() => highlight(player.getCurrentTime()), 1000);
          if (e.data === YT.PlayerState.ENDED) setDone(true);
        }
      } });
    }).catch(() => {});
  }

  function results(q) {
    drawSide(null, -1);
    document.title = `Search: ${q} | Lectern`;
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const match = t => words.every(w => t.toLowerCase().includes(w));
    const hits = [];
    for (const e of index.values()) {
      if (match(e.lecture.title)) hits.push([e, 0, e.lecture.title, `${e.course.code}, ${e.chapter.title}`]);
      for (const [s, t] of e.lecture.topics) if (match(t)) hits.push([e, s, t, `${e.lecture.title}, at ${clock(s)}`]);
    }
    const found = courses.flatMap(k => (formulas[k.slug] || []).flatMap(g => g.sections.flatMap(s => {
      const rows = s.rows.filter(r => match(r[0].replace(/[_{}]/g, "")));
      return match(s.title) || rows.length ? [[k, s, match(s.title) ? s.title : rows[0][0]]] : [];
    })));
    const count = hits.length + found.length;
    main.innerHTML = `<div class="head"><h1>Results for “${esc(q)}”</h1><p class="soft">${count ? `${count} ${count === 1 ? "match" : "matches"}` : "No lecture or topic matches. Try a shorter term, such as “diode” or “bias”."}</p></div>
      <ul class="hits">${hits.map(([e, s, t, where]) => `<li><a href="${watchUrl(e.lecture.id, s)}"><b>${esc(t)}</b><br><span class="soft small">${esc(where)}</span></a></li>`).join("")}${found.map(([k, s, t]) => `<li><a href="#/${k.slug}/formulas/${s.id}"><b>${math(t)}</b><br><span class="soft small">Formula sheet, ${esc(s.title)}</span></a></li>`).join("")}</ul>`;
  }

  function route() {
    closePlayer();
    const [a, b, d] = location.hash.replace(/^#\/?/, "").split("/");
    if (a !== "search") search.value = "";
    const course = courses.find(k => k.slug === a);
    if (a === "watch" && index.has(b)) watch(index.get(b), Math.max(0, parseInt(d, 10) || 0));
    else if (a === "search" && b) {
      let q = b;
      try { q = decodeURIComponent(b); } catch {}
      if (document.activeElement !== search) search.value = q;
      results(q);
    }
    else if (course && b === "chapter" && course.chapters[d - 1]) chapterPage(course, d - 1);
    else if (course && b === "formulas") return formulaPage(course, d);
    else if (course && b === "practice") {
      const p = d && (practice[a] || []).find(x => x.slug === d);
      p ? practiceQuiz(course, p) : practicePage(course);
    }
    else if (course) coursePage(course, b === "about" ? "about" : "chapters");
    else home();
  }

  document.getElementById("search-form").onsubmit = e => {
    e.preventDefault();
    const q = search.value.trim();
    location.hash = q ? `#/search/${encodeURIComponent(q)}` : "#/";
  };
  window.addEventListener("hashchange", () => {
    if (route()) return; // already scrolled to a section
    scrollTo(0, 0);
    main.focus({ preventScroll: true });
  });
  route();
})();
