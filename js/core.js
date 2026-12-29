/* Lesson format (content/*.js), one item per line:
   # id | Title | PDF pages | reference keys     starts a lesson
   > the point to remember                        ## heading
   - bullet      ~ step | detail      | a | b |   (first table row is the header)
   ! common mistake      @ecg name  @diagram name  @plate file
   A: attending question || answer
   Q: question stem   + right option   x wrong option   = explanation            */
window.Rounds = (() => {
  const chapters = [], byId = {}, lessons = {}, questions = [];
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  function chapter(meta, src) {
    const c = { ...meta, lessons: [] };
    chapters.push(c); byId[c.id] = c;
    let L = null, Q = null;
    src.split("\n").forEach(raw => {
      const l = raw.trim(); if (!l) return;
      const rest = l.slice(2).trim();
      if (l.startsWith("## ")) { Q = null; L.blocks.push({ t: "h", v: l.slice(3) }); }
      else if (l.startsWith("# ")) {
        const [id, title, pages, refs] = rest.split("|").map(s => s.trim());
        L = { id: c.id + "/" + id, title, pages, refs: (refs || "").split(",").map(s => s.trim()).filter(Boolean), chapter: c, key: "", blocks: [], asks: [], qs: [] };
        c.lessons.push(L); lessons[L.id] = L; Q = null;
      }
      else if (l.startsWith("> ")) L.key = rest;
      else if (l.startsWith("Q:")) { Q = { id: L.id + "#" + L.qs.length, lesson: L, stem: rest, opts: [], why: "" }; L.qs.push(Q); questions.push(Q); }
      else if (Q && l.startsWith("+ ")) Q.opts.push({ v: rest, ok: true });
      else if (Q && l.startsWith("x ")) Q.opts.push({ v: rest, ok: false });
      else if (Q && l.startsWith("= ")) Q.why = rest;
      else if (l.startsWith("A:")) { const [q, a] = rest.split("||"); L.asks.push({ q: q.trim(), a: (a || "").trim() }); }
      else if (l.startsWith("@")) { const [k, v] = l.slice(1).split(/\s+/); L.blocks.push({ t: k, v }); }
      else {
        const t = l.startsWith("- ") ? "li" : l.startsWith("~ ") ? "step" : l.startsWith("! ") ? "pit" : l.startsWith("|") ? "tr" : "p";
        L.blocks.push({ t, v: t === "p" || t === "tr" ? l : rest });
      }
    });
  }

  function render(L, fig) {
    let h = "", i = 0; const B = L.blocks;
    const run = t => { const out = []; while (i < B.length && B[i].t === t) out.push(B[i++].v); return out; };
    while (i < B.length) {
      const b = B[i];
      if (b.t === "li") h += "<ul>" + run("li").map(x => `<li>${inline(x)}</li>`).join("") + "</ul>";
      else if (b.t === "step") h += '<ol class="steps">' + run("step").map(x => { const [a, d] = x.split("|"); return `<li><b>${inline(a.trim())}</b>${d ? inline(d.trim()) : ""}</li>`; }).join("") + "</ol>";
      else if (b.t === "tr") {
        const rows = run("tr").map(r => r.replace(/^\||\|$/g, "").split("|").map(x => inline(x.trim())));
        h += '<div class="tw" tabindex="0" role="region" aria-label="Table"><table><thead><tr>' + rows[0].map(x => `<th scope="col">${x}</th>`).join("") + "</tr></thead><tbody>" + rows.slice(1).map(r => "<tr>" + r.map(x => `<td>${x}</td>`).join("") + "</tr>").join("") + "</tbody></table></div>";
      } else {
        i++;
        if (b.t === "h") h += `<h2>${inline(b.v)}</h2>`;
        else if (b.t === "pit") h += `<div class="pit"><p><strong>Common mistake.</strong> ${inline(b.v)}</p></div>`;
        else if (b.t === "p") h += `<p>${inline(b.v)}</p>`;
        else h += fig(b.t, b.v);
      }
    }
    return h;
  }

  /* content/more/*.js:  # lesson id    E: hard part || plain explanation    N: year | what changed | reference keys */
  function more(src) {
    let x = null;
    src.split("\n").forEach(raw => {
      const l = raw.trim(); if (!l) return;
      if (l.startsWith("# ")) api.extra[l.slice(2).trim()] = x = { hard: [], news: [] };
      else if (l.startsWith("E: ")) { const [q, a] = l.slice(3).split("||"); x.hard.push({ q: q.trim(), a: a.split("//").map(s => s.trim()) }); }
      else if (l.startsWith("N: ")) { const [y, t, r] = l.slice(3).split("|").map(s => s.trim()); x.news.push({ y, t, r: (r || "").split(",").map(s => s.trim()).filter(Boolean) }); }
    });
  }

  /* progress, kept in this browser only */
  const KEY = "rounds-progress-v1"; let S = { done: {}, q: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const GAP = [0, 1, 3, 7, 16, 35], DAY = 864e5;
  const store = {
    done: id => !!S.done[id],
    toggle(id) { if (S.done[id]) delete S.done[id]; else S.done[id] = Date.now(); save(); },
    answer(id, ok) { const r = S.q[id] || { n: 0, ok: 0, box: 0 }; r.n++; if (ok) r.ok++; r.box = ok ? Math.min(5, r.box + 1) : 0; r.last = ok; r.due = Date.now() + GAP[r.box] * DAY; S.q[id] = r; save(); },
    get: id => S.q[id],
    due: () => questions.filter(q => S.q[q.id] && S.q[q.id].due <= Date.now()),
    missed: () => questions.filter(q => S.q[q.id] && !S.q[q.id].last),
    stats() { const v = questions.map(q => S.q[q.id]).filter(Boolean); return { seen: v.length, ok: v.filter(x => x.last).length }; },
    export: () => JSON.stringify(S),
    import(t) { const o = JSON.parse(t); if (!o || typeof o.done !== "object" || typeof o.q !== "object" || !o.done || !o.q) throw Error("wrong file"); S = { done: o.done, q: o.q }; save(); }
  };
  const api = { chapters, byId, lessons, questions, chapter, render, inline, esc, store, refs: {}, plates: [], book: {}, extra: {}, more };
  return api;
})();
