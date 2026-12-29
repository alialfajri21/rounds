(() => {
  const R = Rounds, { store, inline, esc } = R, main = document.getElementById("main"), $ = (s, r = main) => r.querySelector(s), $$ = (s, r = main) => [...r.querySelectorAll(s)];
  let cleanup = [];
  /* First thirty: common, dangerous or asked about on every ward. */
  const PLAN = ["cardiology/ecg", "cardiology/chest-pain", "cardiology/acs", "cardiology/heart-failure", "cardiology/afib", "nephrology/acid-base", "nephrology/hyponatremia", "nephrology/potassium", "nephrology/aki", "pulmonary/resp-failure", "pulmonary/copd", "pulmonary/asthma", "pulmonary/vte", "pulmonary/sepsis", "infectious/pneumonia", "infectious/uti", "infectious/skin", "infectious/endocarditis", "infectious/meningitis", "gastroenterology/gi-bleed", "gastroenterology/cirrhosis", "gastroenterology/pancreatitis", "gastroenterology/liver-tests", "endocrinology/dka", "endocrinology/inpatient-diabetes", "neurology/delirium", "neurology/stroke", "neurology/alcohol", "hemeonc/anemia", "hemeonc/transfusion"];
  const plan = () => PLAN.map(id => R.lessons[id]).filter(Boolean);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const row = (l, sub) => `<li><a class="lesson-row" href="#/l/${l.id}"><span class="dot ${store.done(l.id) ? "on" : ""}"></span><span><strong>${esc(l.title)}</strong>${sub ? `<small>${sub}</small>` : ""}</span>${store.done(l.id) ? "<small>Done</small>" : ""}</a></li>`;
  /* Every page is two panels: on the left where you are, on the right what you are working on.
     tone: "studio" (white) behind pictures, "tint" behind controls, "" for reading. */
  const duo = (l, r, { left = "tint", right = "", cls = "" } = {}) => { main.innerHTML = `<div class="duo ${cls}"><section class="pane left ${left}"><div class="in">${l}</div></section><section class="pane right ${right}"><div class="in">${r}</div></section></div>`; const d = document.body.dataset; d.left = left; d.right = right; };
  const head = (h, p) => `<h1>${h}</h1>${p ? `<p class="lead">${p}</p>` : ""}`;
  const PIC = { cardiology: "heart", pulmonary: "lungs", gastroenterology: "gut", nephrology: "kidneys", hemeonc: "blood", infectious: "bladder", endocrinology: "adrenals", rheumatology: "knee", neurology: "brain", consults: "eye" };
  const ORGAN = { cardiology: "Heart", pulmonary: "Lungs", gastroenterology: "Stomach and bowel", nephrology: "Kidneys", hemeonc: "Blood", infectious: "Bladder", endocrinology: "Adrenals", rheumatology: "Knee", neurology: "Brain", consults: "Eye" };
  /* liver lessons show the liver; the rest of the chapter shows the stomach and bowel */
  const LIVER = /gastroenterology\/(liver-tests|hepatitis|alf|cirrhosis|biliary)$/;
  const pic = (id, cls = "", lesson = "") => `<img class="organ ${cls}" src="assets/organs/${LIVER.test(lesson) ? "liver" : PIC[id]}.jpg?3" alt="" width="1024" height="1024" draggable="false">`;
  /* The dial: one curved spoke per item, fanned like a seed head. */
  function fan(n, { r = 214, hub = 96 } = {}) { return Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + Math.PI * 2 * i / n, p = (q, d) => [270 + Math.cos(a + d) * q, 270 + Math.sin(a + d) * q].map(v => v.toFixed(1)); return { a, d: `M${p(hub, -.34)}Q${p(hub + (r - hub) * .62, -.2)} ${p(r - 24, 0)}`, x: +p(r, 0)[0], y: +p(r, 0)[1] }; }); }
  const calm = () => !window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const open = (svg, dir = 1) => { if (calm()) return; const G = gsap; G.fromTo(svg.querySelectorAll(".sp"), { rotation: -26 * dir, scale: .72, autoAlpha: 0, svgOrigin: "270 270" }, { rotation: 0, scale: 1, autoAlpha: 1, duration: .75, ease: "expo.out", stagger: { amount: .16 }, overwrite: true }); };
  const tally = c => { const n = c.lessons.filter(l => store.done(l.id)).length; return n ? `${n} of ${c.lessons.length} done` : `${c.lessons.length} lessons`; };
  const fig = (t, v) => R.figure(t, v);
  const pages = l => l.pages.split(",").map(p => p.trim()).map(p => { const t = `PDF page${/-/.test(p) ? "s" : ""} ${p.replace("-", "–")}`; return ROUNDS_BOOK ? `<a href="${ROUNDS_BOOK}#page=${parseInt(p)}" target="_blank" rel="noopener">${t}</a>` : t; }).join(", ");
  /* the three parts added to a lesson: explanations, the book's own text, and what is newer than the book */
  const hard = l => { const x = R.extra[l.id.split("/").pop()]; return x && x.hard.length ? `<h2>The hard parts, explained</h2>${x.hard.map(h => `<h3>${inline(h.q)}</h3>${h.a.map(p => `<p>${inline(p)}</p>`).join("")}`).join("")}` : ""; };
  const book = l => {
    const b = R.book[l.id]; if (!b) return "";
    const tops = (b.h.match(/<h3[^>]*>.*?<\/h3>/g) || []).map(h => h.replace(/<i>.*?<\/i>|<[^>]+>/g, "").replace(/\s*\(.*$/, "")), ab = Object.entries(b.ab);
    return `<section class="book"><h2>Everything in the book</h2><p>The full text of this topic from <cite>Pocket Medicine</cite>, with the shorthand written out. ↑ means higher, ↓ means lower, → means leads to, ± means with or without. Select a dotted short form to see its full name.</p>
      ${tops.length > 2 ? `<div class="skips" role="group" aria-label="Parts of the book text">${tops.map((t, i) => `<button class="chip" data-top="${i}">${t}</button>`).join("")}</div>` : ""}
      ${ab.length ? `<details class="ask short"><summary>Short forms in this lesson (${ab.length})</summary><dl>${ab.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></details>` : ""}${b.h}</section>`;
  };
  const news = l => { const x = R.extra[l.id.split("/").pop()]; return x && x.news.length ? `<section class="news"><h2>Newer than the book</h2><p>Guidelines and trials that add to the book or change it. Each one links to its source.</p><ul>${x.news.map(n => `<li><p><strong>${esc(n.y)}.</strong> ${inline(n.t)}</p>${n.r.map(k => R.refs[k]).filter(Boolean).map(r => `<p class="src"><a href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}</a>. ${esc(r.s)}</p>`).join("")}</li>`).join("")}</ul></section>` : ""; };
  const bookText = l => { const b = R.book[l.id], x = R.extra[l.id.split("/").pop()]; return ((b ? b.h.replace(/<[^>]+>/g, " ") + " " + Object.values(b.ab).join(" ") : "") + " " + (x ? x.hard.map(h => h.q + " " + h.a.join(" ")).join(" ") + " " + x.news.map(n => n.t).join(" ") : "")).toLowerCase(); };
  function bookParts(l) {
    const box = $(".book"); if (!box) return; const ab = R.book[l.id].ab, full = t => ab[t] || ab[t.replace(/s$/, "")];
    $$("abbr", box).forEach(e => { const f = full(e.textContent); if (f) e.title = f; });
    box.onclick = e => { const a = e.target.closest("abbr"); if (!a || !a.title) return; const n = a.nextElementSibling; if (n && n.className === "full") n.remove(); else a.insertAdjacentHTML("afterend", `<span class="full"> (${esc(a.title)})</span>`); };
    const h = $$("h3", box); $$("[data-top]", box).forEach(b => b.onclick = () => { const t = h[b.dataset.top]; t.tabIndex = -1; t.focus({ preventScroll: true }); R.motion.to(t); });
    $$(".bookfig", box).forEach(b => b.onclick = () => { const d = document.getElementById("zoom"); d.innerHTML = `<img src="assets/book/${b.dataset.src}" alt="${esc(b.dataset.cap)}"><div class="cap"><p>${esc(b.dataset.cap)}</p><button class="btn">Close</button></div>`; d.querySelector(".btn").onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.showModal(); });
  }
  const zoomable = () => $$("[data-zoom]").forEach(b => b.onclick = () => {
    const d = document.getElementById("zoom"), p = R.plates.find(x => x.f === b.dataset.zoom), hide = b.dataset.hide && !(b.closest(".plate") || b).dataset.shown;
    d.innerHTML = `<img src="assets/plates/${p.f}" alt="${hide ? "Study picture" : esc(p.t)}"><div class="cap"><p>${hide ? "What do you see?" : inline(p.t + ". " + p.n)}</p><button class="btn">Close</button></div>`;
    d.querySelector("button").onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.showModal();
  });

  function quiz(el, list, { onEnd, solo, onMark } = {}) {
    let i = 0, right = 0; const wrong = [];
    const show = () => {
      const q = list[i], opts = shuffle(q.opts); let answered = false;
      el.innerHTML = `<div class="quiz"><p class="crumb">${solo ? esc(q.lesson.chapter.name) : `Question ${i + 1} of ${list.length}${onEnd ? `, ${esc(q.lesson.chapter.name)}` : ""}`}</p><p class="stem" tabindex="-1">${inline(q.stem)}</p><div class="opts">${opts.map((o, n) => `<button class="opt" data-n="${n}"><span>${n + 1}</span><span>${inline(o.v)}</span><em></em></button>`).join("")}</div><div class="after" aria-live="polite"></div></div>`;
      const pick = n => {
        if (answered || !opts[n]) return; answered = true;
        const ok = opts[n].ok; store.answer(q.id, ok); ok ? right++ : wrong.push(q); if (onMark) onMark(i, ok);
        $$(".opt", el).forEach((b, k) => { b.disabled = true; if (opts[k].ok) { b.classList.add("right"); b.lastChild.textContent = "Correct"; } else if (k === n) { b.classList.add("wrong"); b.lastChild.textContent = "Your answer"; } });
        const last = i === list.length - 1;
        $(".after", el).innerHTML = `<div class="why"><p><strong>${ok ? "Right." : "Not quite."}</strong> ${inline(q.why)}</p></div><div class="row" style="margin-top:18px">${last && !onEnd ? "" : `<button class="btn main next">${last ? solo || "See your result" : "Next question"}</button>`}${onEnd ? `<a class="btn" href="#/l/${q.lesson.id}">Read the lesson</a>` : ""}</div>`;
        const nx = $(".next", el); if (nx) { nx.onclick = () => { if (last) onEnd(right, wrong, list.length); else { i++; show(); $(".stem", el).focus({ preventScroll: true }); } }; nx.focus({ preventScroll: true }); }
      };
      $$(".opt", el).forEach(b => b.onclick = () => pick(+b.dataset.n)); el._pick = pick;
    };
    show();
    if (onEnd && !el._keys) { el._keys = true; const k = e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; const n = +e.key; if (n >= 1 && n <= 5 && el._pick) el._pick(n - 1); }; addEventListener("keydown", k); cleanup.push(() => removeEventListener("keydown", k)); }
  }

  const home = { at: null }, V = {
    home() {
      const cs = R.chapters, p = plan(), first = p.find(l => !store.done(l.id)) || Object.values(R.lessons).find(l => !store.done(l.id)), due = store.due().length;
      let at = Math.max(0, cs.indexOf(home.at || (first && first.chapter))), busy = 0, acc = 0;
      duo(`<div class="dial"><svg viewBox="0 0 540 540" role="group" aria-label="Lessons in this chapter"></svg><p class="hub" aria-hidden="true"></p></div><div class="say"><h1 tabindex="-1"></h1><p class="lead"></p><div class="row go"></div><p class="fine">${due ? `<a href="#/practice/due">${due} ${due === 1 ? "question is" : "questions are"} due for review</a>. ` : ""}A personal study aid, not a clinical reference.</p></div>`,
        `<a class="slides" aria-label="">${cs.map((c, i) => `<span class="slide" data-i="${i}">${pic(c.id)}</span>`).join("")}</a><div class="picker" role="group" aria-label="Choose an organ system"><ol>${cs.map((c, i) => `<li><button data-i="${i}"><span>${ORGAN[c.id]}</span><i aria-hidden="true"></i><span>${esc(c.name)}</span></button></li>`).join("")}</ol></div>`, { right: "studio", cls: "home" });
      const svg = $(".dial svg"), hub = $(".hub"), sl = $$(".slide"), bt = $$(".picker button"), list = $(".picker ol"), small = matchMedia("(max-width:860px)");
      const place = () => sl.forEach((s, k) => { const on = k === at, d = Math.sign(k - at), v = { [small.matches ? "xPercent" : "yPercent"]: d * 34, [small.matches ? "yPercent" : "xPercent"]: 0, autoAlpha: on ? 1 : 0, scale: on ? 1 : .94, overwrite: true, ease: "expo.out", duration: calm() || !place.ran ? 0 : on ? .95 : .6 }; if (window.gsap) gsap.to(s, v); else s.style.visibility = on ? "visible" : "hidden"; });
      const dial = dir => {
        const c = cs[at], n = c.lessons.length, done = c.lessons.filter(l => store.done(l.id)).length, nx = c.lessons.find(l => !store.done(l.id)), idle = `<b>${done ? `${done} of ${n}` : n}</b>${done ? "lessons done" : "lessons"}`;
        svg.innerHTML = fan(n).map((f, i) => { const l = c.lessons[i], d = store.done(l.id); return `<g class="sp"><path d="${f.d}"/><a href="#/l/${l.id}" class="${d ? "done" : l === nx ? "next" : ""}" aria-label="${esc(l.title)}${d ? ", done" : ""}" data-i="${i}"><circle class="hit" cx="${f.x}" cy="${f.y}" r="31"/><circle class="bead" cx="${f.x}" cy="${f.y}" r="20"/><text x="${f.x}" y="${f.y}">${i + 1}</text></a></g>`; }).join("");
        hub.innerHTML = idle; $$("a", svg).forEach(a => { const say = () => hub.textContent = c.lessons[+a.dataset.i].title, off = () => hub.innerHTML = idle; a.onpointerenter = a.onfocus = say; a.onpointerleave = a.onblur = off; });
        $("h1").textContent = c.name; $(".say .lead").textContent = c.intro;
        $(".go").innerHTML = `${nx ? `<a class="btn main" href="#/l/${nx.id}">${done ? "Continue" : "Start"}: ${esc(nx.title)}</a>` : ""}<a class="btn" href="#/c/${c.id}">Open chapter</a>`;
        if (dir) open(svg, dir);
      };
      const go = (i, quiet) => { i = Math.max(0, Math.min(cs.length - 1, i)); if (i === at && place.ran) return; const dir = Math.sign(i - at) || 1; at = i; home.at = cs[at]; if (R.motion.unsplit) R.motion.unsplit(); place(); place.ran = true; dial(quiet ? 0 : dir);
        sl.forEach((s, k) => { s.firstChild.style.viewTransitionName = k === at ? "organ" : "none"; }); const a = $(".slides"); a.href = "#/c/" + cs[at].id; a.setAttribute("aria-label", "Open " + cs[at].name);
        list.style.transform = `translateY(${(1 - at) * 48}px)`; bt.forEach((b, k) => { b.setAttribute("aria-pressed", k === at); b.classList.toggle("off", Math.abs(k - at) > 1); b.tabIndex = Math.abs(k - at) > 1 ? -1 : 0; }); };
      go(at, true); open(svg, 1);
      bt.forEach((b, k) => b.onclick = () => go(k));
      const step = d => { go(at + d); if (document.activeElement && document.activeElement.closest(".picker")) bt[at].focus({ preventScroll: true }); };
      const wheel = e => { if (e.ctrlKey || small.matches || document.documentElement.scrollHeight > innerHeight + 4 || document.querySelector("dialog[open]")) return; const now = performance.now(); if (now < busy) return; if (now - wheel.t > 220) acc = 0; wheel.t = now; acc += e.deltaMode ? e.deltaY * 30 : e.deltaY; if (Math.abs(acc) > 44) { step(Math.sign(acc)); acc = 0; busy = now + 460; } }; wheel.t = 0;
      const keys = e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d && (!small.matches || e.target.closest(".picker"))) { e.preventDefault(); step(d); } };
      addEventListener("wheel", wheel, { passive: true }); addEventListener("keydown", keys); cleanup.push(() => { removeEventListener("wheel", wheel); removeEventListener("keydown", keys); if (window.gsap) gsap.killTweensOf(sl); });
      let from = null, drag = false; const pad = $(".right");
      pad.onpointerdown = e => { if (e.target.closest("button")) return; from = [e.clientX, e.clientY]; drag = false; };
      const up = e => { if (!from) return; const d = small.matches ? e.clientX - from[0] : e.clientY - from[1], o = small.matches ? e.clientY - from[1] : e.clientX - from[0]; from = null; if (Math.abs(d) > 40 && Math.abs(d) > Math.abs(o)) { drag = true; step(d < 0 ? 1 : -1); } };
      addEventListener("pointerup", up); cleanup.push(() => removeEventListener("pointerup", up)); pad.onpointercancel = () => { from = null; };
      $(".slides").addEventListener("click", e => { if (drag) { e.preventDefault(); drag = false; } });
    },
    chapters() {
      const p = plan(), nd = p.filter(l => store.done(l.id)).length;
      /* where each chapter sits on the body picture, in percent */
      const SPOT = { neurology: [50, 12.5], consults: [57.3, 24.6], endocrinology: [59.8, 55.8], pulmonary: [43, 41.5], cardiology: [51.5, 48], gastroenterology: [50.5, 61], hemeonc: [67.4, 43.2], nephrology: [39, 62.8], infectious: [50, 69], rheumatology: [59.4, 80] };
      duo(`<div class="figure"><img src="assets/organs/body.jpg?3" alt="Human body with the organs visible" width="864" height="1152">${R.chapters.map(c => `<button class="spot" data-c="${c.id}" style="left:${SPOT[c.id][0]}%;top:${SPOT[c.id][1]}%"><span>${esc(c.name)}</span></button>`).join("")}</div>`,
        `${head("Chapters", `${Object.keys(R.lessons).length} lessons, in the order of the book.<span class="desk"> Select a point on the body to jump to its chapter.</span>`)}
        <details class="thirty" ${nd < p.length ? "open" : ""}><summary><h2>Start with these thirty</h2><span>${nd ? `${nd} of ${p.length} done` : "What you will meet on call most often"}</span></summary><div class="plan">${[...new Set(p.map(l => l.chapter))].map(c => `<section><h3>${esc(c.name)}</h3><ul>${p.filter(l => l.chapter === c).map(l => `<li><a href="#/l/${l.id}"><span class="dot ${store.done(l.id) ? "on" : ""}"></span><span>${esc(l.title)}${store.done(l.id) ? '<span class="sr"> (done)</span>' : ""}</span></a></li>`).join("")}</ul></section>`).join("")}</div></details>
        ${R.chapters.map(c => `<section class="sect ch" data-ch="${c.id}"><div class="row between"><h2><a href="#/c/${c.id}">${esc(c.name)}</a></h2><span>${tally(c)}</span></div><ul class="rows">${c.lessons.map(l => row(l)).join("")}</ul></section>`).join("")}`, { left: "studio", cls: "atlas" });
      const sp = $$(".spot"), view = { focus: id => sp.forEach(s => s.dataset.c === id ? s.setAttribute("aria-current", "true") : s.removeAttribute("aria-current")) };
      cleanup.push(R.motion.tour($$("[data-ch]"), view)); sp.forEach(s => s.onclick = () => view.onpick ? view.onpick(s.dataset.c) : $(`[data-ch="${s.dataset.c}"]`).scrollIntoView());
    },
    c(id) {
      const c = Object.hasOwn(R.byId, id) && R.byId[id]; if (!c) return V.none();
      const pl = R.plates.filter(p => p.c === id), qs = c.lessons.flatMap(l => l.qs), next = c.lessons.find(l => !store.done(l.id));
      duo(`<div class="still">${pic(id, "vt")}</div>`,
        `<p class="crumb"><a href="#/chapters">Chapters</a></p>${head(esc(c.name), esc(c.intro))}${next ? `<a class="btn main" href="#/l/${next.id}">${next === c.lessons[0] ? "Start" : "Continue"}: ${esc(next.title)}</a>` : ""}
      <section class="sect"><div class="row between"><h2>Lessons</h2><span>${tally(c)}</span></div><ul class="rows">${c.lessons.map(l => row(l, inline(l.key))).join("")}</ul></section>
      ${pl.length ? `<section class="sect"><h2>Pictures</h2><div class="plates">${pl.map(p => plate(p)).join("")}</div></section>` : ""}
      <section class="sect"><h2>Chapter quiz</h2><p>${qs.length} questions in random order.</p><div id="cq"><button class="btn main">Start the quiz</button></div></section>`, { left: "studio", cls: "chapter" });
      zoomable();
      const go = l => quiz($("#cq"), shuffle(l), { onEnd: (r, w, n) => result($("#cq"), r, w, n, go, () => go(qs)) });
      $("#cq button").onclick = () => go(qs);
    },
    l(ch, id) {
      const l = Object.hasOwn(R.lessons, ch + "/" + id) && R.lessons[ch + "/" + id]; if (!l) return V.none();
      const c = l.chapter, i = c.lessons.indexOf(l), pv = c.lessons[i - 1], nx = c.lessons[i + 1];
      duo(`<div class="still small">${pic(c.id, "vt", l.id)}</div><div class="side"><section><h2>Read it in the book</h2><p><cite>Pocket Medicine</cite>, 9th edition, ${pages(l)}</p></section>${l.refs.length ? `<section><h2>Further reading</h2><ul>${l.refs.map(k => R.refs[k]).filter(Boolean).map(r => `<li><a href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}</a><br><small>${esc(r.s)}</small></li>`).join("")}</ul></section>` : ""}</div>`,
      `<p class="crumb"><a href="#/c/${c.id}">${esc(c.name)}</a></p><h1>${esc(l.title)}</h1><p class="key">${inline(l.key)}</p><article class="prose">${R.render(l, fig)}${hard(l)}
      ${l.asks.length ? `<h2>Your attending asks</h2><p>Say your answer out loud first, then open it.</p>${l.asks.map(a => `<details class="ask"><summary>${inline(a.q)}</summary><p>${inline(a.a)}</p></details>`).join("")}` : ""}
      ${l.qs.length ? `<h2>Check yourself</h2><div id="lq"></div>` : ""}
      ${book(l)}${news(l)}
      <div class="row" style="margin-top:30px"><button class="btn main" id="done"></button></div>
      <div class="pager">${pv ? `<a class="btn" href="#/l/${pv.id}">Previous: ${esc(pv.title)}</a>` : "<span></span>"}${nx ? `<a class="btn" href="#/l/${nx.id}">Next: ${esc(nx.title)}</a>` : `<a class="btn" href="#/c/${c.id}">Back to ${esc(c.name)}</a>`}</div></article>`, { left: "studio", cls: "lesson" });
      const b = $("#done"), t = () => { b.textContent = store.done(l.id) ? "Done. Mark as not done" : "Mark lesson as done"; b.classList.toggle("main", !store.done(l.id)); }; t(); b.onclick = () => { store.toggle(l.id); t(); };
      if (l.qs.length) quiz($("#lq"), l.qs);
      zoomable(); bookParts(l);
    },
    practice(mode) {
      const src = { any: ["All questions", () => R.questions], new: ["Not answered yet", () => R.questions.filter(q => !store.get(q.id))], due: ["Due for review", () => store.due()], miss: ["Missed last time", () => store.missed()] };
      const none = { any: "There are no questions here yet.", new: "You have answered every question here. Choose All questions to go again.", due: "Nothing is due right now. Questions you answer come back here after a gap.", miss: "No missed questions here." };
      let k = mode === "due" && store.due().length ? "due" : "any";
      const st = store.stats();
      duo(`${head("Practice", `${st.seen ? `You have answered ${st.seen} of ${R.questions.length} questions, ${Math.round(st.ok / st.seen * 100)}% correct on your latest try.` : `${R.questions.length} questions. The ones you miss come back sooner.`}<span class="desk"> Keys 1 to 4 pick an answer and Enter moves on.</span>`)}<form class="pick"><div class="kinds" role="group" aria-label="Which questions">${Object.entries(src).map(([i, s]) => `<button type="button" data-k="${i}"><span>${s[0]}</span><b></b></button>`).join("")}</div><div class="fields"><label class="field">Chapter<select name="c"><option value="">All chapters</option>${R.chapters.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></label><label class="field">How many<select name="n"><option>10</option><option>20</option><option>40</option><option value="999">All</option></select></label></div></form><div class="dial run"><svg viewBox="0 0 540 540" aria-hidden="true"></svg><p class="hub"></p></div>`, `<div id="pq" aria-live="off"></div>`, { cls: "practice" });
      const svg = $(".dial svg"), hub = $(".hub"); let hits = 0, seen = 0;
      const ring = n => { hits = seen = 0; const many = n > 20; svg.classList.toggle("many", many); svg.innerHTML = fan(n, { r: many ? 250 : 226, hub: 110 }).map((f, i) => `<g class="sp"><path d="${f.d}"/><circle class="bead" cx="${f.x}" cy="${f.y}" r="${n > 60 ? 4 : many ? 8 : 13}"/></g>`).join(""); hub.innerHTML = `<b>${n}</b>${n === 1 ? "question" : "questions"}`; open(svg); };
      const mark = (i, ok) => { const g = svg.children[i]; g.classList.add(ok ? "ok" : "no"); hits += ok; seen++; hub.innerHTML = `<b>${hits} of ${seen}</b>correct`; };
      const box = $("#pq"), f = $(".pick"), get = i => src[i][1]().filter(q => !f.c.value || q.lesson.chapter.id === f.c.value);
      const counts = () => $$("[data-k]", f).forEach(b => { b.setAttribute("aria-pressed", b.dataset.k === k); b.lastChild.textContent = get(b.dataset.k).length; });
      const run = l => { ring(l.length); quiz(box, l, { onMark: mark, onEnd: (r, w, n) => { counts(); result(box, r, w, n, run, start); } }); };
      const start = () => { counts(); const l = shuffle(get(k)).slice(0, +f.n.value); if (l.length) run(l); else { svg.innerHTML = hub.innerHTML = ""; box._pick = null; box.innerHTML = `<div class="quiz"><p class="stem" role="status">${none[k]}</p></div>`; } };
      f.onsubmit = e => e.preventDefault(); f.onchange = start; $$("[data-k]", f).forEach(b => b.onclick = () => { k = b.dataset.k; start(); }); start();
    },
    pictures(f) {
      if (!R.plates.length) return V.none();
      const cs = R.chapters.filter(c => R.plates.some(p => p.c === c.id)); let hide = false, sel = f || "", stop = () => {}; cleanup.push(() => stop());
      const cards = list => {
        duo(`${head("Picture cards", "Decide what you see before you show the name.")}<div class="row"><button class="btn" id="all">Back to all pictures</button></div>`, `<div id="dk"></div>`, { cls: "cards" });
        stop(); $("#all").onclick = () => { stop(); draw(); };
        stop = (R.motion.deck($("#dk"), shuffle(list), { front: p => `<img src="assets/plates/${p.f}" alt="Study picture, name hidden" draggable="false"><div class="cap"><span>What do you see?</span></div>`, back: p => `<div>${cap(p)}</div>` }, (k, n) => { $("#dk").innerHTML = `<div class="quiz"><h2 tabindex="-1" class="score"><span id="rl">${k}</span> of ${n} known first time</h2><p style="margin:10px 0 18px">${k === n ? "Every one. Come back in a few days to check that they stay." : "Shuffle and go again while they are fresh."}</p><button class="btn main" id="re">Go again</button></div>`; $("#re").onclick = () => cards(list); $(".score").focus({ preventScroll: true }); R.motion.roll($("#rl"), k); }));
      };
      const draw = () => {
        duo(`${head("Pictures", "From the photo inserts in your copy of the book.")}<div class="row"><button class="btn main" id="deck">Practise with cards</button><label class="check"><input type="checkbox" ${hide ? "checked" : ""}> Hide the names</label></div><div class="row filters" role="group" aria-label="Chapter"><button class="chip" data-c="" aria-pressed="${!sel}">All</button>${cs.map(c => `<button class="chip" data-c="${c.id}" aria-pressed="${sel === c.id}">${esc(c.name)}</button>`).join("")}</div>`, `<div class="plates">${(hide ? shuffle(R.plates) : R.plates).filter(p => !sel || p.c === sel).map(p => plate(p, hide)).join("")}</div>`, { cls: "gallery" });
        $$(".chip[data-c]").forEach(b => b.onclick = () => { sel = b.dataset.c; draw(); $(`.chip[data-c="${sel}"]`).focus(); });
        $("#deck").onclick = () => cards(R.plates.filter(p => !sel || p.c === sel));
        $(".check input").onchange = e => { hide = e.target.checked; draw(); $(".check input").focus(); };
        $$(".reveal").forEach(b => b.onclick = () => { const g = b.closest(".plate"), p = R.plates.find(x => x.f === g.dataset.f); g.dataset.shown = 1; g.querySelector("figcaption").innerHTML = cap(p); g.querySelector("img").alt = p.t; }); zoomable();
      }; draw();
    },
    tools() {
      const at = [["rhythm", "Rhythm lab"], ["gas", "Acid-base solver"], ["risk", "Risk scores"], ["sums", "Bedside sums"], ["file", "Your progress file"]];
      duo(`${head("Tools", "Work it out yourself first, then check it here.")}<div class="jump">${at.map(([k, n]) => `<button data-to="${k}">${n}</button>`).join("")}</div>`, `<div id="tl"></div>`, { cls: "bench" });
      R.tools($("#tl")); $$("[data-to]").forEach(b => b.onclick = () => { const h = document.querySelector(`#t-${b.dataset.to} h2`); h.tabIndex = -1; h.focus({ preventScroll: true }); R.motion.to(h); });
    },
    search(q) {
      q = decodeURIComponent(q || "").trim(); const w = q.toLowerCase().split(/\s+/).filter(Boolean);
      const hits = w.length ? Object.values(R.lessons).map(l => { const t = l.title.toLowerCase(), b = (l.key + " " + l.blocks.map(x => x.v).join(" ") + " " + l.asks.map(a => a.q + a.a).join(" ")).toLowerCase(), k = l._book || (l._book = bookText(l)); let s = 0; for (const x of w) { if (t.includes(x)) s += 20; else if (b.includes(x)) s += 3 + Math.min(6, b.split(x).length); else if (k.includes(x)) s += Math.min(5, k.split(x).length) / 2; else return null; } return { l, s }; }).filter(Boolean).sort((a, b) => b.s - a.s) : [];
      duo(head(q ? `Results for “${esc(q)}”` : "Search", hits.length ? hits.length + (hits.length === 1 ? " lesson" : " lessons") : q ? "No lessons match. Try a shorter word or the full name instead of an abbreviation." : "Type a topic in the search box."), `<ul class="rows">${hits.map(h => row(h.l, esc(h.l.chapter.name))).join("")}</ul>${hits.length ? "" : `<h2>Browse instead</h2><ul class="rows">${R.chapters.map(c => `<li><a class="lesson-row" href="#/c/${c.id}"><span class="dot"></span><strong>${esc(c.name)}</strong><small>${tally(c)}</small></a></li>`).join("")}</ul>`}`);
    },
    none() { duo(head("Page not found", "That lesson may have moved."), `<a class="btn main" href="#/chapters">See all chapters</a>`); }
  };
  const cap = p => `<strong>${esc(p.t)}</strong><br>${inline(p.n)}`;
  const plate = (p, hide) => `<figure class="plate" data-f="${p.f}"><button data-zoom="${p.f}" ${hide ? 'data-hide="1"' : ""} aria-label="Enlarge ${hide ? "picture" : esc(p.t)}"><img loading="lazy" src="assets/plates/${p.f}" alt="${hide ? "Study picture, name hidden" : esc(p.t)}"></button><figcaption>${hide ? '<button class="chip reveal">Show the name</button>' : cap(p)}</figcaption></figure>`;
  const result = (el, r, w, n, run, again) => { el.innerHTML = `<div class="quiz"><h2 tabindex="-1" class="score"><span id="rl">${r}</span> of ${n} correct</h2><p style="margin-top:10px">${w.length ? "Read these again. The questions will come back in your reviews." : "Every one right. They will return after a longer gap."}</p><ul class="rows" style="margin-bottom:20px">${[...new Set(w.map(q => q.lesson))].map(l => row(l, esc(l.chapter.name))).join("")}</ul><div class="row">${w.length ? '<button class="btn main" id="re">Retry missed questions</button>' : ""}<button class="btn" id="ag">Start another set</button></div></div>`; if (w.length) $("#re").onclick = () => run(shuffle(w)); $("#ag").onclick = again; $("h2", el).focus({ preventScroll: true }); R.motion.roll($("#rl"), r); };

  /* without the book's files (the GitHub copy) there are no pictures to show */
  if (!R.plates.length) document.querySelector('.nav a[href="#/pictures"]').remove(); if (Object.keys(R.book).length) document.querySelector(".own").hidden = false;

  let last = null;
  function route() {
    if (location.hash === "#main") { main.focus(); return; }
    if (last !== null && document.startViewTransition && !document.hidden && !calm()) { const v = document.startViewTransition(render); [v.ready, v.finished].forEach(p => p.catch(() => {})); } else render();
  }
  function render() {
    cleanup.forEach(f => f && f()); cleanup = [];
    const [v, ...a] = location.hash.replace(/^#\/?/, "").split("/"), name = v || "home";
    document.body.dataset.page = name; (Object.hasOwn(V, name) ? V[name] : V.none)(...a);
    document.querySelectorAll(".nav a").forEach(n => { const on = n.hash === "#/" + ({ c: "chapters", l: "chapters" }[name] || name); on ? n.setAttribute("aria-current", "page") : n.removeAttribute("aria-current"); });
    const h = $("h1"); document.title = (name === "home" ? "" : (h ? h.textContent + " · " : "")) + "Rounds";
    if (last !== null) { R.motion.top(); if (name !== "search") main.focus({ preventScroll: true }); } last = location.hash; cleanup.push(R.motion.page(name, main));
  }
  addEventListener("hashchange", route);
  document.getElementById("search").onsubmit = e => { e.preventDefault(); location.hash = "#/search/" + encodeURIComponent(e.target.querySelector("input").value); };
  addEventListener("keydown", e => { if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); document.getElementById("q").focus(); } });
  document.getElementById("theme").onclick = () => { const r = document.documentElement, t = r.dataset.theme === "dark" ? "light" : "dark"; r.dataset.theme = t; try { localStorage.setItem("rounds-theme", t); } catch (e) {} };
  route();
})();
