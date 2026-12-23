(() => {
  const courses = window.COURSES;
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

  function drawSide(course, c) {
    side.innerHTML = `<a href="#/" ${course ? "" : 'aria-current="page"'}>My courses</a>` + courses.map(k =>
      `<p>${esc(k.code)} ${esc(k.title)}</p><a href="#/${k.slug}" ${k === course && c == null ? 'aria-current="page"' : ""}>All chapters</a>` +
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

  function coursePage(k, tab) {
    drawSide(k);
    document.title = `${k.code} ${k.title} | Lectern`;
    const ls = lecturesOf(k);
    const on = t => t === tab ? 'aria-current="page"' : "";
    main.innerHTML = crumb([["My courses", "#/"]]) +
      `<div class="head"><h1>${esc(k.code)} ${esc(k.title)}</h1><p class="soft">${ls.length} lectures, ${hours(total(ls))}. ${doneIn(ls)} completed.</p></div>
      <nav class="tabs" aria-label="Course sections"><a href="#/${k.slug}" ${on("chapters")}>Chapters</a><a href="#/${k.slug}/about" ${on("about")}>About</a></nav>` +
      (tab === "about"
        ? `<div class="about"><p>${esc(k.about)}</p>
          <dl><dt>Teacher</dt><dd>${esc(k.teacher)}</dd><dt>Level</dt><dd>${esc(k.level)}</dd><dt>Language</dt><dd>${esc(k.language)}</dd><dt>Videos</dt><dd><a href="https://www.youtube.com/playlist?list=${k.playlist}" target="_blank" rel="noopener">Original YouTube playlist</a></dd></dl>
          <p class="soft small">Videos belong to ${esc(k.teacher)} and play from YouTube. Topic times are approximate. Your progress is saved in this browser.</p></div>`
        : `<div class="chapters">${k.chapters.map((h, i) => {
            const n = doneIn(h.lectures);
            return `<a class="chapter" href="${chapterUrl(k, i)}"><span class="n">${esc(h.label)}</span><h2>${esc(h.title)}</h2><p class="soft small">${esc(h.summary)}</p>
              <div class="foot"><span>${h.lectures.length} lectures, ${hours(total(h.lectures))}${n ? `, ${n} completed` : ""}</span>${bar(n, h.lectures.length)}</div></a>`;
          }).join("")}</div>
          <section class="missing"><h2>Other topics in the syllabus</h2><p class="soft small">These have no video in this course. Study them from your textbooks.</p>
            <div class="groups">${k.missing.map(m => `<div><p class="label">${esc(m.label)}</p><h3>${esc(m.title)}</h3><ul>${m.topics.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}</div></section>`);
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
        ${saved.done[l.id] ? '<span class="tick">Completed</span>' : ""}</a></li>`).join("")}</ol>`;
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
        <ol>${l.topics.map(([s, t]) => `<li><button type="button" data-at="${s}"><time>${clock(s)}</time><span>${esc(t)}</span></button></li>`).join("")}</ol></section></div>`;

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
    for (const b of buttons) b.onclick = () => {
      const s = +b.dataset.at;
      highlight(s);
      if (ready) { player.seekTo(s, true); player.playVideo(); }
      else document.getElementById("player").src = src(s, true);
      if (innerWidth <= 1080) main.querySelector(".frame").scrollIntoView({ block: "start" });
    };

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
    main.innerHTML = `<div class="head"><h1>Results for “${esc(q)}”</h1><p class="soft">${hits.length ? `${hits.length} ${hits.length === 1 ? "match" : "matches"}` : "No lecture or topic matches. Try a shorter term, such as “diode” or “bias”."}</p></div>
      <ul class="hits">${hits.map(([e, s, t, where]) => `<li><a href="${watchUrl(e.lecture.id, s)}"><b>${esc(t)}</b><br><span class="soft small">${esc(where)}</span></a></li>`).join("")}</ul>`;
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
    else if (course) coursePage(course, b === "about" ? "about" : "chapters");
    else home();
  }

  document.getElementById("search-form").onsubmit = e => {
    e.preventDefault();
    const q = search.value.trim();
    location.hash = q ? `#/search/${encodeURIComponent(q)}` : "#/";
  };
  window.addEventListener("hashchange", () => { route(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
  route();
})();
