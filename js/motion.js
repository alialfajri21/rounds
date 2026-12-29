/* Motion for Rounds: GSAP and Lenis. If either file is missing, every page still works without movement.
   title(), roll() and deck() are adapted from React Bits (SplitText, CountUp, Stack), rebuilt on GSAP without React.
   React Bits is copyright (c) 2026 David Haz, MIT + Commons Clause. See vendor/LICENSES.md. */
(() => {
  const G = window.gsap, ST = window.ScrollTrigger, R = Rounds;
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (G) { G.registerPlugin(ST, SplitText, DrawSVGPlugin, Draggable, InertiaPlugin); G.defaults({ duration: .5, ease: "power3.out" }); }
  const lenis = window.Lenis ? new Lenis({ autoRaf: true, allowNestedScroll: true, lerp: .14 }) : null;
  if (lenis && ST) lenis.on("scroll", ST.update);

  const top = () => lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0);
  const to = (el, done) => { if (lenis) lenis.scrollTo(el, { offset: -14, duration: .9, onComplete: done }); else { el.scrollIntoView(); done && done(); } };
  const zoom = document.getElementById("zoom");
  if (lenis && zoom) new MutationObserver(() => zoom.open ? lenis.stop() : lenis.start()).observe(zoom, { attributes: true, attributeFilter: ["open"] });

  /* The title rises word by word, once per visit. */
  function title(el) {
    let seen = false; try { seen = sessionStorage.getItem("rounds-title"); sessionStorage.setItem("rounds-title", 1); } catch (e) {}
    if (seen || calm()) return;
    const s = SplitText.create(el, { type: "words", mask: "words" }), stop = () => { if (R.motion.unsplit) { R.motion.unsplit = null; t.kill(); s.revert(); } };
    const t = G.from(s.words, { yPercent: 105, duration: .8, stagger: .055, onComplete: stop }); R.motion.unsplit = stop;
  }

  /* ECG traces draw left to right, like a monitor. */
  function draw(root, wait) {
    if (!G || calm()) return;
    root.querySelectorAll("svg > path:last-child").forEach(p => {
      const v = { drawSVG: 0, duration: 2, ease: "none", clearProps: "strokeDasharray,strokeDashoffset" };
      if (wait) v.scrollTrigger = { trigger: p.closest("svg"), start: "top 82%", once: true };
      G.from(p, v);
    });
  }

  /* Digits roll into place. Screen readers get the plain number. */
  function roll(el, n) {
    el.textContent = n; if (!G || calm() || n < 1) return;
    el.innerHTML = `<span class="sr">${n}</span><span class="roll" aria-hidden="true">${String(n).split("").map(d => `<span><i>${Array.from({ length: 10 + +d + 1 }, (_, k) => k % 10).join("<br>")}</i></span>`).join("")}</span>`;
    const c = [...el.querySelectorAll("i")];
    G.fromTo(c, { yPercent: 0 }, { yPercent: i => { const len = 10 + +String(n)[i] + 1; return -(len - 1) / len * 100; }, duration: 1.1, ease: "power4.out", stagger: .08 });
  }

  /* A stack of picture cards. Right means you knew it. Left puts the card back in the pile. */
  function deck(el, items, faces, onEnd) {
    const move = () => G && !calm(), total = items.length; let q = items.map(p => ({ p, miss: false })), first = 0, cards = [], shown = false;
    el.innerHTML = `<div class="deck"><p class="count" aria-live="polite"></p><div class="pile"></div><div class="row deck-keys"><button class="btn again">Again</button><button class="btn main name">Show the name</button><button class="btn knew">Knew it</button></div><p class="deck-help">Swipe right if you knew it, left to see it again. Keys: Space shows the name, then the left or right arrow.</p></div>`;
    const $ = s => el.querySelector(s), pile = $(".pile");
    const at = i => ({ x: 0, y: 0, rotation: i * (innerWidth < 760 ? 1.8 : 3.2), scale: 1 - i * .045 });
    let ready = false;
    const make = (o, i) => { const c = document.createElement("div"); c.className = "card"; c.innerHTML = faces.front(o.p); c._o = o; pile.prepend(c); if (G) G.set(c, { transformOrigin: "90% 92%", ...at(ready ? 4 : i), autoAlpha: ready ? 0 : 1 }); return c; };
    function lay() {
      while (cards.length < Math.min(4, q.length)) cards.push(make(q[cards.length], cards.length)); ready = true;
      cards.forEach((c, i) => { c.style.zIndex = 9 - i; c.inert = i > 0; if (G) G.to(c, { ...at(i), autoAlpha: 1, duration: move() ? .45 : 0, overwrite: "auto" }); });
      const t = cards[0]; $(".count").textContent = `${q.length} left of ${total}`; shown = false; $(".name").disabled = false;
      if (t && G && !t._drag) {
        InertiaPlugin.track(t, "x");
        t._drag = Draggable.create(t, { type: "x", allowNativeTouchScrolling: true, minimumMovement: 6, onDrag() { G.set(t, { rotation: this.x / 24 }); }, onDragEnd() { const v = InertiaPlugin.getVelocity(t, "x") || 0, x = this.x + v * .18; Math.abs(x) > 130 ? answer(x > 0) : G.to(t, { ...at(0), duration: move() ? .4 : 0 }); } })[0];
      }
    }
    function name() { if (shown || !cards[0]) return; shown = true; $(".name").disabled = true; const f = cards[0].querySelector(".cap"); f.innerHTML = faces.back(cards[0]._o.p); if (move()) G.from(f.children, { autoAlpha: 0, y: 8, duration: .25 }); }
    function answer(ok) {
      const t = cards.shift(); if (!t) return; const o = q.shift();
      if (ok) { if (!o.miss) first++; } else { o.miss = true; q.push(o); }
      t.inert = true; t.style.zIndex = 20; if (t._drag) t._drag.kill();
      if (move()) G.to(t, { x: (ok ? 1 : -1) * (pile.clientWidth * .9 + 80), rotation: ok ? 16 : -16, autoAlpha: 0, duration: .38, ease: "power2.out", overwrite: true, onComplete: () => t.remove() }); else t.remove();
      if (q.length) lay(); else { document.removeEventListener("keydown", keys); onEnd(first, total); }
    }
    const keys = e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey || (zoom && zoom.open)) return; if (e.key === " " && !e.target.closest("button,a")) { e.preventDefault(); name(); } else if (e.key === "ArrowRight") { e.preventDefault(); answer(true); } else if (e.key === "ArrowLeft") { e.preventDefault(); answer(false); } };
    $(".again").onclick = () => answer(false); $(".knew").onclick = () => answer(true); $(".name").onclick = name;
    document.addEventListener("keydown", keys); lay();
    return () => { document.removeEventListener("keydown", keys); cards.forEach(c => c._drag && c._drag.kill()); };
  }

  /* Per page. Returns a function that removes everything it started. */
  function page(name, main) {
    if (!G) return () => {};
    const off = [], ctx = G.context(() => {
      if (name === "home") title(main.querySelector("h1"));
      if (name === "l") {
        const art = main.querySelector("article"), bar = document.createElement("div"); bar.className = "read"; bar.setAttribute("aria-hidden", "true"); document.querySelector(".top .r").append(bar); off.push(() => bar.remove());
        G.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: art, start: "top 90px", end: "bottom bottom", scrub: true } });
        draw(art.querySelectorAll(".strip").length ? { querySelectorAll: s => art.querySelectorAll(".strip " + s) } : { querySelectorAll: () => [] }, true);
        const heads = [...art.querySelectorAll("h2")].filter(h => !h.closest(".quiz")), side = main.querySelector(".side");
        if (heads.length > 1 && side) {
          const s = document.createElement("section"); s.className = "toc"; s.innerHTML = "<h2>On this page</h2><ul></ul>"; side.prepend(s);
          const links = heads.map(h => { const li = document.createElement("li"), b = document.createElement("button"); b.textContent = h.textContent; b.onclick = () => { h.tabIndex = -1; h.focus({ preventScroll: true }); to(h); }; li.append(b); s.lastChild.append(li); return b; });
          const on = i => links.forEach((b, k) => k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
          heads.forEach((h, i) => ST.create({ trigger: h, start: "clamp(top 150px)", onEnter: () => on(i), onLeaveBack: () => on(i - 1) }));
        }
      }
    }, main);
    let t; const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => ST.refresh(), 150); }); ro.observe(main);
    return () => { clearTimeout(t); ro.disconnect(); off.forEach(f => f()); ctx.revert(); };
  }

  /* The chapter list drives the body model beside it. */
  function tour(sections, view) {
    if (!ST || !view.focus) return () => {}; let hold = false;
    const go = s => { if (!hold) { view.focus(s.dataset.ch); sections.forEach(x => x.classList.toggle("on", x === s)); } };
    const ts = sections.map(s => ST.create({ trigger: s, start: "top 45%", end: "bottom 45%", onToggle: t => t.isActive && go(s) }));
    view.onpick = id => { const s = sections.find(x => x.dataset.ch === id); if (!s) return; go(s); hold = true; to(s, () => { hold = false; }); };
    const free = () => { hold = false; }; addEventListener("wheel", free, { passive: true }); addEventListener("touchstart", free, { passive: true });
    go(sections[0]); return () => { ts.forEach(t => t.kill()); removeEventListener("wheel", free); removeEventListener("touchstart", free); };
  }
  R.motion = { top, to, draw, roll, deck, page, tour, lenis };
})();
