/* Page logic + hand-drawn SVG figures.
   Every number below comes from the project READMEs, the CV or the repos' result files. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const isIt = () => document.documentElement.lang === "it";
  const tr = (en, it) => (isIt() ? it : en);
  const L = (pair) => (Array.isArray(pair) ? (isIt() ? pair[1] : pair[0]) : pair);
  const nf = (n, d = 0) => new Intl.NumberFormat(isIt() ? "it-IT" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  const onLang = (fn) => window.addEventListener("langchange", fn);
  const NS = "http://www.w3.org/2000/svg";
  const S = (tag, attrs = {}, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.append(el);
    return el;
  };
  const T = (txt, attrs, parent) => { const t = S("text", attrs, parent); t.textContent = txt; return t; };
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const tween = (ms, fn, done) => {
    if (reduce) { fn(1); done && done(); return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms);
      fn(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(step); else done && done();
    };
    requestAnimationFrame(step);
  };
  const onResize = (el, fn) => {
    let w = 0;
    new ResizeObserver(([e]) => { const nw = Math.round(e.contentRect.width); if (nw && nw !== w) { w = nw; fn(nw); } }).observe(el);
  };
  const go = (sel) => {
    const el = $(sel);
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 1600);
  };

  /* ---------------- clock, menu, nav, progress ---------------- */
  const clock = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" });
  const tick = () => (clock.textContent = fmt.format(new Date()));
  tick(); setInterval(tick, 20000);

  const menu = $("#menu"), drawer = $("#drawer");
  const setDrawer = (open) => { drawer.hidden = !open; menu.setAttribute("aria-expanded", String(open)); };
  menu.addEventListener("click", () => setDrawer(drawer.hidden));
  drawer.addEventListener("click", (e) => e.target.closest("a") && setDrawer(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); menu.focus(); } });
  matchMedia("(min-width: 1101px)").addEventListener("change", (e) => e.matches && setDrawer(false));

  const navLinks = $$(".top__nav a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.hash === "#" + en.target.id;
        a.classList.toggle("on", on);
        on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -60% 0px" });
  ["work", "research", "projects", "path", "toolkit", "contact"].forEach((id) => spy.observe($("#" + id)));

  const prog = $("#prog");
  let pq = 0;
  const setProg = () => {
    pq = 0;
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty("--p", h > 0 ? Math.min(1, scrollY / h) : 0);
  };
  addEventListener("scroll", () => { if (!pq) pq = requestAnimationFrame(setProg); }, { passive: true });
  setProg();

  /* ---------------- reveal ---------------- */
  $$(".sec__h, .case__text, .case__figs, .play__text, .play__fig, .idx, .entry, .tk__c, #toolkit > .fig").forEach((el) => el.classList.add("rv"));
  const rv = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
  $$(".rv").forEach((el) => rv.observe(el));

  /* ---------------- portrait: detection box + typed caption ---------------- */
  const det = $(".det"), cap = $("#caption");
  if (reduce) det.classList.add("on");
  else {
    const full = cap.dataset.text, words = full.split(" ");
    cap.textContent = ""; cap.classList.add("typing");
    setTimeout(() => det.classList.add("on"), 600);
    let i = 0;
    const step = () => {
      cap.textContent = words.slice(0, ++i).join(" ");
      if (i < words.length) setTimeout(step, 80 + Math.random() * 80);
      else setTimeout(() => cap.classList.remove("typing"), 1400);
    };
    setTimeout(step, 1100);
  }

  /* =====================================================================
     DATA: everything on one axis. k = edu | work | res | proj
     ===================================================================== */
  const ITEMS = [
    { id: "bsc", k: "edu", r: 0, s: "2021-09", e: "2025-07", go: "#e-bsc", t: ["BSc Data Analytics (Statistics)", "Laurea triennale in Data Analytics"], sh: ["BSc", "Triennale"], o: ["Univ. della Campania L. Vanvitelli · final grade 95/110", "Univ. della Campania L. Vanvitelli · voto finale 95/110"], tools: [] },
    { id: "msc", k: "edu", r: 0, s: "2025-09", e: "2027-09", go: "#e-msc", t: ["MSc Data Science", "Laurea magistrale in Data Science"], sh: ["MSc", "Magistrale"], o: ["University of Milano-Bicocca · average 28.5/30", "Università di Milano-Bicocca · media 28,5/30"], tools: [] },
    { id: "erasmus", k: "edu", r: 1, s: "2027-04", e: "2027-09", go: "#e-msc", t: ["Erasmus exchange", "Erasmus"], sh: ["Erasmus", "Erasmus"], o: ["University of Hamburg · planned", "Università di Amburgo · previsto"], tools: [], plan: 1 },
    { id: "apple", k: "work", r: 0, s: "2023-09", e: "2024-05", go: "#e-apple", t: ["Student Developer", "Student Developer"], sh: ["Apple Academy", "Apple Academy"], o: ["Apple Developer Academy, Naples · user research and product analysis", "Apple Developer Academy, Napoli · user research e analisi di prodotto"], tools: ["Swift"] },
    { id: "shirin", k: "work", r: 1, s: "2024-05", e: "2025-09", go: "#e-shirin", t: ["Machine Learning Engineer Intern", "Machine Learning Engineer Intern"], sh: ["Shirin Asal", "Shirin Asal"], o: ["Shirin Asal Food Industrial Group, Tabriz (remote) · sales and demand forecasting", "Shirin Asal Food Industrial Group, Tabriz (da remoto) · previsione di vendite e domanda"], tools: ["Python", "scikit-learn"] },
    { id: "disco", k: "res", r: 0, s: "2025-11", e: "now", go: "#disco", t: ["discoCVI, R package on CRAN", "discoCVI, pacchetto R su CRAN"], sh: ["discoCVI", "discoCVI"], o: ["co-author and maintainer · 138× faster in v0.2", "coautore e maintainer · 138× più veloce nella v0.2"], tools: ["R"] },
    { id: "green", k: "res", r: 1, s: "2026-05", e: "now", go: "#green", t: ["Green computing research", "Ricerca sul green computing"], sh: ["green computing", "green computing"], o: ["with Prof. Davide Chicco, University of Toronto", "con il Prof. Davide Chicco, University of Toronto"], tools: ["R", "Python", "CodeCarbon"] },
    { id: "flourish", k: "proj", s: "2024-02", go: "#p-fl", t: ["Flourish, iOS habit tracker", "Flourish, app iOS per le abitudini"], sh: ["Flourish", "Flourish"], o: ["SwiftUI · CoreData · Figma", "SwiftUI · CoreData · Figma"], tools: ["Swift"] },
    { id: "db", k: "proj", s: "2024-11", go: "#p-db", t: ["Academy database system", "Database per un'accademia"], sh: ["Academy DB", "DB accademia"], o: ["SQL · ER design · 10 entities", "SQL · progettazione ER · 10 entità"], tools: ["SQL"] },
    { id: "bl", k: "proj", s: "2025-03", go: "#p-bl", t: ["big.LITTLE CPU simulation", "Simulazione CPU big.LITTLE"], sh: ["big.LITTLE", "big.LITTLE"], o: ["JMT · queueing models", "JMT · modelli a code"], tools: ["JMT"] },
    { id: "thesis", k: "proj", s: "2025-05", go: "#p-thesis", t: ["BSc thesis: noise vs. regularization", "Tesi: rumore e regolarizzazione"], sh: ["BSc thesis", "Tesi triennale"], o: ["LDA + KNN on MNIST · 91.75% on clean digits", "LDA + KNN su MNIST · 91,75% sulle cifre pulite"], tools: ["Python", "scikit-learn"] },
    { id: "yt", k: "proj", s: "2025-11", go: "#p-yt", t: ["YouTube trending, 10 countries", "YouTube trending, 10 paesi"], sh: ["YouTube", "YouTube"], o: ["pandas · 2,620 invalid rows removed", "pandas · 2.620 righe non valide rimosse"], tools: ["Python"] },
    { id: "phone", k: "proj", s: "2025-11", go: "#p-phone", t: ["Mobile phone pricing", "Prezzi degli smartphone"], sh: ["Phone prices", "Prezzi smartphone"], o: ["OLS on log price, R² 0.816 · Power BI", "OLS sul log del prezzo, R² 0,816 · Power BI"], tools: ["Python", "scikit-learn", "Power BI"] },
    { id: "house", k: "proj", s: "2026-05", go: "#p-house", t: ["King County house prices", "Prezzi delle case, King County"], sh: ["House prices", "Prezzi case"], o: ["KNIME · random forest, test R² 0.703", "KNIME · random forest, R² di test 0,703"], tools: ["KNIME"] },
    { id: "caption", k: "proj", s: "2026-06", go: "#captioning", t: ["Image captioning on COCO 2014", "Image captioning su COCO 2014"], sh: ["Captioning", "Captioning"], o: ["PyTorch · BLIP + LoRA, BLEU-4 36.5", "PyTorch · BLIP + LoRA, BLEU-4 36,5"], tools: ["Python", "PyTorch", "Hugging Face"] },
    { id: "supply", k: "proj", s: "2026-10", go: "#supply", t: ["Supply chain dashboard", "Dashboard supply chain"], sh: ["Supply chain", "Supply chain"], o: ["SQL · Power BI · 57.3% of orders late", "SQL · Power BI · 57,3% degli ordini in ritardo"], tools: ["Python", "SQL", "Power BI", "Excel"] },
    { id: "olist", k: "proj", s: "2026-10", go: "#olist", t: ["Olist: delivery, customers, reviews", "Olist: consegne, clienti, recensioni"], sh: ["Olist", "Olist"], o: ["PostgreSQL · scikit-learn · lift 2.13", "PostgreSQL · scikit-learn · lift 2,13"], tools: ["SQL", "Python", "scikit-learn", "Excel", "Power BI"] },
    { id: "signals", k: "proj", s: "2026-11", go: "#p-signals", t: ["Automated ML pipeline for market signals", "Pipeline ML per segnali di mercato"], sh: ["Market signals", "Segnali di mercato"], o: ["LightGBM · XGBoost · GitHub Actions · walk-forward tested", "LightGBM · XGBoost · GitHub Actions · test walk-forward"], tools: ["Python", "scikit-learn"] },
    { id: "arxiv", k: "proj", s: "2026-11", go: "#disco", t: ["arXiv preprint on DISCO in R", "Preprint arXiv su DISCO in R"], sh: ["arXiv", "arXiv"], o: ["arXiv:2611.25114 · sole author", "arXiv:2611.25114 · unico autore"], tools: ["R"], paper: 1 },
  ];
  const LANES = [
    { k: "edu", l: ["Education", "Formazione"] },
    { k: "work", l: ["Work", "Lavoro"] },
    { k: "res", l: ["Research", "Ricerca"] },
    { k: "proj", l: ["Projects & papers", "Progetti e paper"] },
  ];
  const NOW = Date.now();
  const toT = (s) => (s === "now" ? NOW : new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, 15).getTime());
  const monthFmt = () => new Intl.DateTimeFormat(isIt() ? "it-IT" : "en-GB", { month: "short", year: "numeric" });

  /* =====================================================================
     Fig. 1 — life chart
     ===================================================================== */
  const life = $("#life"), read = $("#life-read");
  if (life) {
    const T0 = new Date(2021, 0, 1).getTime(), T1 = new Date(2028, 0, 1).getTime();
    let W = 0, x = () => 0, inv = () => 0, svg, els = [], xh, xhLine, xhRect, xhText, tool = "", tip, laneBox = {};
    tip = document.createElement("div"); tip.className = "tip"; tip.setAttribute("aria-hidden", "true"); tip.dataset.dyn = "";
    life.append(tip);

    const draw = () => {
      W = life.clientWidth;
      if (!W) return;
      const narrow = W < 640;
      const padL = narrow ? 0 : 128, padR = 8;
      x = (t) => padL + ((t - T0) / (T1 - T0)) * (W - padL - padR);
      inv = (px) => T0 + ((px - padL) / (W - padL - padR)) * (T1 - T0);
      const BH = 20, GAP = 6, LPAD = 12, LGAP = narrow ? 26 : 10;
      // project dots: greedy rows so circles don't collide
      const pts = ITEMS.filter((d) => d.k === "proj").map((d) => ({ d, cx: x(toT(d.s)) }));
      const rows = [];
      pts.forEach((p) => {
        let r = 0;
        while ((rows[r] || []).some((q) => Math.abs(q - p.cx) < 16)) r++;
        (rows[r] = rows[r] || []).push(p.cx); p.row = r;
      });
      const nProjRows = rows.length;
      let y = 22;
      laneBox = {};
      LANES.forEach((ln) => {
        const nRows = ln.k === "proj" ? nProjRows : Math.max(...ITEMS.filter((d) => d.k === ln.k).map((d) => d.r)) + 1;
        const rowH = ln.k === "proj" ? 18 : BH + GAP;
        if (narrow) y += 16;
        const h = LPAD * 2 + nRows * rowH - (ln.k === "proj" ? 0 : GAP);
        laneBox[ln.k] = { y, h, rowH };
        y += h + LGAP;
      });
      const H = y + 4;
      life.querySelector("svg")?.remove();
      svg = S("svg", { viewBox: `0 0 ${W} ${H}`, height: H, "aria-hidden": "true" });
      const defs = S("defs", {}, svg);
      const pat = S("pattern", { id: "hatch", width: 5, height: 5, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
      S("rect", { width: 5, height: 5, fill: "#fff" }, pat);
      S("line", { x1: 0, y1: 0, x2: 0, y2: 5, stroke: "#111214", "stroke-width": 2 }, pat);

      // lanes + labels
      LANES.forEach((ln) => {
        const b = laneBox[ln.k];
        S("rect", { class: "lane-bg", x: padL, y: b.y, width: W - padL - padR, height: b.h }, svg);
        if (narrow) T(L(ln.l), { class: "lane-l", x: 0, y: b.y - 5 }, svg);
        else T(L(ln.l), { class: "lane-l", x: 0, y: b.y + b.h / 2 + 4 }, svg);
      });
      // year grid
      for (let yr = 2021; yr <= 2028; yr++) {
        const gx = x(new Date(yr, 0, 1).getTime());
        S("line", { class: "grid-y", x1: gx, x2: gx, y1: 14, y2: H - 4 }, svg);
        if (yr < 2028) T(narrow ? "’" + String(yr).slice(2) : String(yr), { x: gx + 4, y: 11 }, svg);
      }
      // today
      const tx = x(NOW);
      const tg = S("g", { class: "today" }, svg);
      S("line", { x1: tx, x2: tx, y1: 16, y2: H - 4 }, tg);
      T(tr("today", "oggi"), { x: tx + 4, y: H + 10 }, tg);
      svg.setAttribute("height", H + 14);
      svg.setAttribute("viewBox", `0 0 ${W} ${H + 14}`);

      // items
      els = [];
      ITEMS.forEach((d) => {
        const b = laneBox[d.k];
        const g = S("g", { class: "itm" + (d.plan ? " plan" : ""), "data-k": d.k, "data-id": d.id }, svg);
        if (d.k === "proj") {
          const p = pts.find((q) => q.d === d);
          const cy = b.y + LPAD + p.row * b.rowH + 7;
          S("circle", { cx: p.cx, cy, r: d.paper ? 6 : 5.5 }, g);
          S("circle", { cx: p.cx, cy, r: 12, fill: "transparent", stroke: "none", style: "fill:transparent;stroke:none" }, g); // bigger hit area
          d._x = p.cx; d._y = cy;
        } else {
          const x1 = x(toT(d.s)), x2 = x(toT(d.e)), by = b.y + LPAD + d.r * (BH + GAP);
          S("rect", { x: x1, y: by, width: Math.max(4, x2 - x1), height: BH }, g);
          const label = narrow || x2 - x1 < 150 ? L(d.sh) : L(d.t);
          const tw = label.length * 6.9 + 12;
          // keep outside labels clear of neighbouring bars in the same row
          const others = ITEMS.filter((o) => o !== d && o.k === d.k && o.r === d.r && o.e)
            .map((o) => [x(toT(o.s)), x(toT(o.e))]);
          const free = (a, b) => a >= padL && b <= W - padR && others.every(([p, q]) => b < p - 2 || a > q + 2);
          let lx, anchor = "start", inside = false;
          if (x2 - x1 > tw && !d.plan) { lx = x1 + 6; inside = true; }
          else if (free(x2 + 4, x2 + 4 + tw)) lx = x2 + 6;
          else { lx = x1 - 6; anchor = "end"; }
          const t = T(label, { class: "bl", x: lx, y: by + BH / 2 + 4, "text-anchor": anchor }, g);
          if (inside) t.style.fill = "#fff";
          d._x = (x1 + x2) / 2; d._y = by;
        }
        els.push([d, g]);
      });

      // crosshair
      xh = S("g", { class: "xh" }, svg);
      xhLine = S("line", { y1: 16, y2: H - 4 }, xh);
      xhRect = S("rect", { y: 0, height: 15, width: 64 }, xh);
      xhText = T("", { y: 11 }, xh);
      life.prepend(svg);
      applyTool();
    };

    const describe = (d) => `<b>${esc(L(d.t))}</b>${esc(L(d.o))}<span class="mono">${d.e ? `${fmtRange(d)}` : monthFmt().format(toT(d.s))} · ${tr("click to read more", "clicca per leggere")}</span>`;
    const fmtRange = (d) => `${monthFmt().format(toT(d.s))} – ${d.e === "now" ? tr("now", "oggi") : monthFmt().format(toT(d.e))}`;

    const applyTool = () => {
      const used = ITEMS.filter((d) => tool && d.tools.includes(tool));
      els.forEach(([d, g]) => {
        g.classList.toggle("dim", !!tool && !d.tools.includes(tool));
        g.classList.toggle("on", !!tool && d.tools.includes(tool));
      });
      if (tool) {
        read.innerHTML = tr(`<b>${tool}</b> appears in ${used.length} of ${ITEMS.length} items: `, `<b>${tool}</b> compare in ${used.length} elementi su ${ITEMS.length}: `) +
          used.map((d) => esc(L(d.sh))).join(" · ");
      } else read.innerHTML = defaultRead();
    };
    const defaultRead = () => tr("Point at the chart to see what I was doing at any date.", "Punta il grafico per vedere cosa facevo in ogni momento.");

    const scrub = (px, overItem) => {
      const t = inv(px);
      if (t < new Date(2021, 0, 1).getTime() || t > new Date(2028, 0, 1).getTime()) return unscrub();
      xh.classList.add("on");
      xhLine.setAttribute("x1", px); xhLine.setAttribute("x2", px);
      const lab = monthFmt().format(t);
      xhText.textContent = lab;
      const w = lab.length * 6.6 + 10;
      const rx = Math.min(Math.max(px - w / 2, 0), W - w);
      xhRect.setAttribute("x", rx); xhRect.setAttribute("width", w);
      xhText.setAttribute("x", rx + 5);
      const live = [];
      els.forEach(([d, g]) => {
        let on;
        if (d.k === "proj") on = Math.abs(toT(d.s) - t) < 46 * 864e5;
        else on = t >= toT(d.s) && t <= toT(d.e);
        g.classList.toggle("hot", on);
        if (on) live.push(d);
      });
      if (!tool && !overItem) {
        read.innerHTML = `<b>${lab}</b> · ` + (live.length ? live.map((d) => esc(L(d.t))).join(" · ") : tr("nothing on record", "niente da segnalare"));
      }
    };
    const unscrub = () => {
      xh && xh.classList.remove("on");
      els.forEach(([, g]) => g.classList.remove("hot"));
      tip.classList.remove("on");
      if (!tool) read.innerHTML = defaultRead();
    };
    const showTip = (d) => {
      tip.innerHTML = describe(d);
      tip.classList.add("on");
      const tw = tip.offsetWidth, th = tip.offsetHeight;
      let left = d._x - tw / 2, top = d._y - th - 12;
      left = Math.max(0, Math.min(left, W - tw));
      if (top < 0) top = d._y + 26;
      tip.style.left = left + "px"; tip.style.top = top + "px";
    };

    life.addEventListener("pointermove", (e) => {
      const r = life.getBoundingClientRect();
      const g = e.target.closest && e.target.closest(".itm");
      scrub(e.clientX - r.left, !!g);
      if (g) showTip(ITEMS.find((d) => d.id === g.dataset.id)); else tip.classList.remove("on");
    });
    life.addEventListener("pointerleave", unscrub);
    life.addEventListener("click", (e) => {
      const g = e.target.closest(".itm");
      if (g) go(ITEMS.find((d) => d.id === g.dataset.id).go);
    });
    $$(".fig--life .tog").forEach((b) => b.addEventListener("click", () => {
      tool = b.dataset.tool;
      $$(".fig--life .tog").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      applyTool();
    }));
    onResize(life, draw);
    onLang(() => { draw(); });
    document.fonts?.ready.then(draw);
  }

  /* =====================================================================
     Fig. 1.1 — promised vs actual days (dumbbell)
     ===================================================================== */
  const dumb = $("#dumb");
  if (dumb) {
    const MODES = [
      { n: ["First Class", "First Class"], p: 1, fix: 2, a: 2, late: 100 },
      { n: ["Second Class", "Second Class"], p: 2, fix: 4, a: 4, late: 80 },
      { n: ["Standard Class", "Standard Class"], p: 4, fix: 4, a: 4, late: 39.8 },
    ];
    let state = "now", k = 0, refs = [];
    const note = $("#dumb-note");
    const build = () => {
      const W = dumb.clientWidth; if (!W) return;
      const narrow = W < 460;
      const padL = narrow ? 0 : 118, padR = narrow ? 92 : 120, top = 26, rowH = narrow ? 64 : 54;
      const H = top + MODES.length * rowH + 4;
      const x = (d) => padL + (d / 5) * (W - padL - padR);
      dumb.querySelector("svg")?.remove();
      const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, height: H, "aria-hidden": "true" });
      for (let d = 0; d <= 5; d++) {
        S("line", { class: "gl", x1: x(d), x2: x(d), y1: 16, y2: H }, svg);
        T(d + (d === 5 ? tr(" days", " giorni") : ""), { x: x(d), y: 10, "text-anchor": "middle" }, svg);
      }
      T(tr("late", "in ritardo"), { x: W - 4, y: 10, "text-anchor": "end" }, svg);
      refs = MODES.map((m, i) => {
        const cy = top + i * rowH + (narrow ? 34 : rowH / 2);
        T(L(m.n), { class: "ml", x: narrow ? 0 : 0, y: narrow ? cy - 16 : cy + 4 }, svg);
        S("line", { class: "base", x1: x(0), x2: x(5), y1: cy, y2: cy }, svg);
        const gap = S("line", { class: "gap", y1: cy, y2: cy }, svg);
        const dp = S("circle", { class: "dp", cx: x(m.p), cy, r: 8 }, svg);
        const da = S("circle", { class: "da", cx: x(m.a), cy, r: 5 }, svg);
        const pct = T("", { class: "pct", x: W - 4, y: cy + 6, "text-anchor": "end" }, svg);
        return { m, gap, dp, da, pct, x };
      });
      dumb.append(svg);
      paint();
    };
    const paint = () => {
      refs.forEach(({ m, gap, dp, pct, x }) => {
        const p = m.p + (m.fix - m.p) * k;
        const cx = x(p), ax = x(m.a);
        dp.setAttribute("cx", cx);
        gap.setAttribute("x1", Math.min(cx, ax)); gap.setAttribute("x2", Math.max(cx, ax));
        gap.style.opacity = Math.abs(ax - cx) < 2 ? 0 : 1;
        const fixed = state === "fix" && m.fix !== m.p;
        pct.textContent = fixed ? tr("mostly on time", "quasi tutti in orario") : nf(m.late, m.late % 1 ? 1 : 0) + "%";
        pct.classList.toggle("ok", fixed);
      });
      note.textContent = state === "fix"
        ? tr("same carrier, same routes: only the promise changed", "stesso corriere, stesse rotte: cambia solo la promessa")
        : "";
    };
    $$("#supply .seg__b").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.p === state) return;
      state = b.dataset.p;
      $$("#supply .seg__b").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      const from = k, to = state === "fix" ? 1 : 0;
      tween(800, (p) => { k = from + (to - from) * p; paint(); });
    }));
    onResize(dumb, build);
    onLang(build);
  }

  /* ---------------- Fig. 1.2 — waffle ---------------- */
  const waffle = $("#waffle");
  if (waffle) {
    for (let i = 0; i < 50; i++) {
      const q = document.createElement("i");
      q.style.setProperty("--i", i);
      if (i < 8) q.className = "top";
      waffle.append(q);
    }
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { waffle.classList.add("in"); o.disconnect(); } }, { threshold: 0.4 }).observe(waffle);
  }

  /* =====================================================================
     Fig. 2.1 — discoCVI benchmarks (log–log)
     ===================================================================== */
  const bench = $("#bench");
  if (bench) {
    const DATA = {
      time: {
        unit: "s", lo: 0.005, hi: 200,
        v02: [[500, 0.011], [2000, 0.053], [4000, 0.134], [8000, 0.405], [32000, 5.3], [100000, 50]],
        v011: [[500, 0.25], [2000, 4.3], [4000, 18.6]],
        py: [[500, 0.032], [2000, 0.262], [8000, 3.53]],
      },
      mem: {
        unit: "MB", lo: 50, hi: 2000,
        v02: [[500, 91], [2000, 89], [4000, 93], [8000, 96], [32000, 125], [100000, 198]],
        v011: [[500, 118], [2000, 377], [4000, 1222]],
        py: [[500, 68], [2000, 211], [8000, 1134]],
      },
    };
    const SER = [
      { k: "v02", c: "#2146d0", l: ["discoCVI 0.2", "discoCVI 0.2"] },
      { k: "v011", c: "#e0562b", l: ["discoCVI 0.1.1", "discoCVI 0.1.1"] },
      { k: "py", c: "#8a8f98", l: ["Python reference", "riferimento Python"] },
    ];
    const NS_ = [500, 2000, 4000, 8000, 32000, 100000];
    let m = "time", W = 0, X, Y, xh, svg;
    const key = $("#bench-key"), title = $("#bench-t");
    const fmtV = (v, u) => (u === "s" ? (v < 1 ? nf(v, v < 0.1 ? 3 : 2) : nf(v, v < 10 ? 1 : 0)) + " s" : nf(v) + " MB");
    const draw = () => {
      W = bench.clientWidth; if (!W) return;
      const D = DATA[m], H = Math.round(Math.min(360, Math.max(250, W * 0.62)));
      const pl = 52, pr = W < 480 ? 16 : 112, pt = 12, pb = 34;
      X = (n) => pl + ((Math.log10(n) - Math.log10(300)) / (Math.log10(150000) - Math.log10(300))) * (W - pl - pr);
      Y = (v) => pt + (1 - (Math.log10(v) - Math.log10(D.lo)) / (Math.log10(D.hi) - Math.log10(D.lo))) * (H - pt - pb);
      bench.querySelector("svg")?.remove();
      svg = S("svg", { viewBox: `0 0 ${W} ${H}`, height: H, "aria-hidden": "true" });
      const yt = m === "time" ? [0.01, 0.1, 1, 10, 100] : [50, 100, 200, 500, 1000, 2000];
      yt.forEach((v) => {
        S("line", { class: "gl", x1: pl, x2: W - pr, y1: Y(v), y2: Y(v) }, svg);
        T(m === "time" ? (v < 1 ? String(v).replace(".", isIt() ? "," : ".") : nf(v)) + " s" : nf(v) + " MB", { x: pl - 8, y: Y(v) + 4, "text-anchor": "end" }, svg);
      });
      [500, 1000, 4000, 10000, 32000, 100000].forEach((n) => {
        S("line", { class: "gl", x1: X(n), x2: X(n), y1: pt, y2: H - pb }, svg);
        T(n >= 1000 ? nf(n / 1000) + "k" : String(n), { x: X(n), y: H - pb + 16, "text-anchor": "middle" }, svg);
      });
      T(tr("number of points →", "numero di punti →"), { x: W - pr, y: H - 2, "text-anchor": "end" }, svg);
      S("line", { class: "ax", x1: pl, x2: W - pr, y1: H - pb, y2: H - pb }, svg);
      // "not feasible" marks for 0.1.1
      [32000, 100000].forEach((n) => {
        const cx = X(n), cy = pt + 10;
        S("path", { class: "xx", d: `M${cx - 5} ${cy - 5}L${cx + 5} ${cy + 5}M${cx + 5} ${cy - 5}L${cx - 5} ${cy + 5}` }, svg);
      });
      T(tr("0.1.1: not feasible", "0.1.1: non eseguibile"), { class: "xx-l", x: X(32000) - 10, y: pt + 14, "text-anchor": "end" }, svg);
      SER.forEach((s) => {
        const pts = D[s.k];
        const d = pts.map(([n, v], i) => (i ? "L" : "M") + X(n).toFixed(1) + " " + Y(v).toFixed(1)).join("");
        const p = S("path", { class: "sl", d, stroke: s.c }, svg);
        if (!reduce) {
          const len = p.getTotalLength();
          p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
          requestAnimationFrame(() => { p.style.transition = "stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)"; p.style.strokeDashoffset = 0; });
        }
        pts.forEach(([n, v]) => S("circle", { class: "pt", cx: X(n), cy: Y(v), r: 4, fill: s.c }, svg));
        if (W >= 480) {
          const [ln, lv] = pts[pts.length - 1];
          let lx = X(ln) + 9, ly = Y(lv) + 4, anchor = "start";
          if (s.k === "py" && m === "time") { lx = X(ln) - 6; ly = Y(lv) - 10; anchor = "end"; }
          if (s.k === "v011") { lx = X(ln) - 6; ly = Y(lv) - 10; anchor = "end"; }
          T(L(s.l), { class: "lab", x: lx, y: ly, "text-anchor": anchor, style: `fill:${s.c}` }, svg);
        }
      });
      xh = S("g", { class: "xh" }, svg);
      S("line", { x1: 0, x2: 0, y1: pt, y2: H - pb }, xh);
      bench.append(svg);
      title.textContent = m === "time" ? tr("Runtime vs. number of points", "Tempo di calcolo e numero di punti") : tr("Peak memory vs. number of points", "Memoria di picco e numero di punti");
      idle();
    };
    const idle = () => {
      key.innerHTML = SER.map((s) => `<span><i style="background:${s.c}"></i>${esc(L(s.l))}</span>`).join("") +
        `<span class="dim">${tr("point at the chart for exact values", "punta il grafico per i valori esatti")}</span>`;
    };
    const at = (n) => {
      const D = DATA[m];
      const val = (k) => (D[k].find((p) => p[0] === n) || [])[1];
      const a = val("v02"), b = val("v011"), c = val("py");
      let s = `<span><b>n = ${nf(n)}</b></span>`;
      s += `<span><i style="background:#2146d0"></i>0.2: <b>${a ? fmtV(a, D.unit) : "–"}</b></span>`;
      s += `<span><i style="background:#e0562b"></i>0.1.1: <b>${b ? fmtV(b, D.unit) : n > 4000 ? tr("not feasible", "non eseguibile") : "–"}</b></span>`;
      if (c) s += `<span><i style="background:#8a8f98"></i>Python: <b>${fmtV(c, D.unit)}</b></span>`;
      if (m === "time" && a && b) s += `<span class="dim">${tr("speed-up", "accelerazione")} ${nf(b / a)}×</span>`;
      if (m === "time" && a && c) s += `<span class="dim">${tr("vs Python", "su Python")} ${nf(c / a, 1)}×</span>`;
      key.innerHTML = s;
    };
    bench.addEventListener("pointermove", (e) => {
      const r = bench.getBoundingClientRect(), px = e.clientX - r.left;
      let best = NS_[0];
      NS_.forEach((n) => { if (Math.abs(X(n) - px) < Math.abs(X(best) - px)) best = n; });
      xh.classList.add("on");
      xh.setAttribute("transform", `translate(${X(best)},0)`);
      at(best);
    });
    bench.addEventListener("pointerleave", () => { xh && xh.classList.remove("on"); idle(); });
    $$("#disco .seg__b").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.m === m) return;
      m = b.dataset.m;
      $$("#disco .seg__b").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      draw();
    }));
    onResize(bench, draw);
    onLang(draw);
  }

  /* =====================================================================
     Fig. 2.2 — energy per run by index, per dataset (CodeCarbon)
     ===================================================================== */
  const gbars = $("#gbars");
  if (gbars) {
    const SETS = [
      { id: "neuro", n: 169, l: ["neuroblastoma", "neuroblastoma"], v: { CDbw: 0.652, AUCC: 0.802, DCSI: 1.024, DBCV: 0.311, DISCO: 0.286 } },
      { id: "brain", n: 173, l: ["brain tumour", "tumore cerebrale"], v: { CDbw: 0.853, AUCC: 0.921, DCSI: 1.144, DBCV: 0.308, DISCO: 0.343 } },
      { id: "heart", n: 425, l: ["heart failure", "insufficienza cardiaca"], v: { CDbw: 0.625, AUCC: 0.656, DCSI: 0.892, DBCV: 0.514, DISCO: 0.478 } },
      { id: "colo", n: 999, l: ["colorectal cancer", "cancro colorettale"], v: { CDbw: 0.858, AUCC: 0.777, DCSI: 1.393, DBCV: 2.481, DISCO: 2.596 } },
      { id: "sepsis", n: 1257, l: ["sepsis", "sepsi"], v: { CDbw: 0.69, AUCC: 0.768, DCSI: 1.182, DBCV: 2.55, DISCO: 2.942 } },
    ];
    const CVI = ["DISCO", "DBCV", "DCSI", "CDbw", "AUCC"];
    const MAX = 3.1, RH = 40;
    const seg = $("#green-seg");
    let cur = "neuro";
    gbars.style.height = CVI.length * RH + "px";
    const rows = {};
    CVI.forEach((c) => {
      const r = document.createElement("div");
      r.className = "gb"; r.dataset.c = c;
      r.innerHTML = `<span class="gb__n">${c}</span><span class="gb__t"><i></i></span><span class="gb__v"></span>`;
      gbars.append(r); rows[c] = r;
    });
    const btns = () => {
      seg.innerHTML = SETS.map((s) => `<button type="button" class="seg__b" data-set="${s.id}" aria-pressed="${s.id === cur}">n = ${nf(s.n)}</button>`).join("");
      $$(".seg__b", seg).forEach((b) => b.addEventListener("click", () => { cur = b.dataset.set; btns(); paint(); }));
    };
    const paint = () => {
      const s = SETS.find((d) => d.id === cur);
      const order = CVI.slice().sort((a, b) => s.v[a] - s.v[b]);
      order.forEach((c, i) => {
        const r = rows[c];
        r.style.transform = `translateY(${i * RH}px)`;
        r.querySelector("i").style.setProperty("--w", (s.v[c] / MAX) * 100 + "%");
        r.querySelector(".gb__v").innerHTML = `${nf(s.v[c], 2)} <small>mWh</small>`;
      });
      gbars.setAttribute("aria-label", tr(`${L(s.l)}, ${s.n} patients. Energy per run, lowest first: `, `${L(s.l)}, ${s.n} pazienti. Energia per esecuzione, dalla più bassa: `) +
        order.map((c) => `${c} ${nf(s.v[c], 2)} mWh`).join(", "));
      gbars.dataset.caption = L(s.l);
      $("#green .fig__src").dataset.set = L(s.l);
      setCap(s);
    };
    const capEl = document.createElement("p");
    capEl.className = "fig__hint mono"; capEl.dataset.dyn = ""; capEl.style.marginTop = "6px";
    gbars.after(capEl);
    const setCap = (s) => {
      capEl.textContent = tr(`${L(s.l)} · ${nf(s.n)} patients · lowest energy first`, `${L(s.l)} · ${nf(s.n)} pazienti · dal consumo più basso`);
    };
    btns(); paint();
    onLang(() => { btns(); paint(); });
  }

  /* ---------------- §3 project filter ---------------- */
  const togs = $$("#projects .tog"), rowsP = $$("#projects .row");
  rowsP.forEach((r) => { if (!$(".mini", r)) $(".row__body", r).classList.add("solo"); });
  togs.forEach((b) => b.addEventListener("click", () => {
    const f = b.dataset.f;
    togs.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
    let n = 0;
    rowsP.forEach((r) => {
      const on = f === "all" || r.dataset.t.split(" ").includes(f);
      r.hidden = !on; if (on) n++; else r.open = false;
    });
    $("#idx-count").textContent = n;
    $(".idx__empty").hidden = n !== 0;
  }));

  /* =====================================================================
     Fig. 5.1 — tools × projects matrix (same data as Fig. 1)
     ===================================================================== */
  const mx = $("#mx");
  if (mx) {
    const TOOLS = ["Python", "R", "SQL", "Excel", "Power BI", "scikit-learn", "PyTorch", "Hugging Face", "KNIME", "Swift", "CodeCarbon"];
    const COLS = ITEMS.filter((d) => d.tools.length).sort((a, b) => toT(a.s) - toT(b.s));
    const build = () => {
      let h = `<thead><tr><th scope="col"><span class="sr-only">${tr("tool", "strumento")}</span></th>`;
      COLS.forEach((d, j) => { h += `<th scope="col" data-j="${j}"><span>${esc(L(d.sh))}</span></th>`; });
      h += `<th scope="col"><span>${tr("count", "totale")}</span></th></tr></thead><tbody>`;
      TOOLS.forEach((t) => {
        const n = COLS.filter((d) => d.tools.includes(t)).length;
        h += `<tr><th scope="row">${t}</th>`;
        COLS.forEach((d, j) => {
          h += d.tools.includes(t) ? `<td data-j="${j}"><i></i><span class="sr-only">${tr("used", "usato")}</span></td>` : `<td data-j="${j}"></td>`;
        });
        h += `<td class="cnt">${n}</td></tr>`;
      });
      mx.innerHTML = h + "</tbody>";
    };
    const clear = () => $$(".hc, .hl", mx).forEach((e) => e.classList.remove("hc", "hl"));
    mx.addEventListener("pointerover", (e) => {
      clear();
      const cell = e.target.closest("th, td");
      if (!cell) return;
      const tr_ = cell.closest("tr");
      if (cell.closest("tbody") && cell.tagName === "TH") {
        cell.classList.add("hl");
        $$("td i", tr_).forEach((i) => { i.parentElement.classList.add("hc"); $(`thead th[data-j="${i.parentElement.dataset.j}"]`, mx).classList.add("hl"); });
      } else if (cell.dataset.j !== undefined) {
        const j = cell.dataset.j;
        $(`thead th[data-j="${j}"]`, mx).classList.add("hl");
        $$(`tbody td[data-j="${j}"]`, mx).forEach((td) => { if (td.querySelector("i")) { td.classList.add("hc"); $("th", td.parentElement).classList.add("hl"); } });
      }
    });
    mx.addEventListener("pointerleave", clear);
    mx.addEventListener("click", (e) => {
      const th = e.target.closest("thead th[data-j]");
      if (th) go(COLS[+th.dataset.j].go);
    });
    build();
    onLang(build);
  }

  /* ---------------- copy email ---------------- */
  const copy = $("#copy"), toast = $("#toast");
  const copyLabel = () => (copy.textContent = tr("copy", "copia"));
  let tt;
  copy.addEventListener("click", async () => {
    const mail = copy.dataset.email;
    try { await navigator.clipboard.writeText(mail); toast.textContent = tr("✓ copied ", "✓ copiato ") + mail; copy.textContent = tr("copied", "copiato"); }
    catch { toast.textContent = mail; }
    clearTimeout(tt);
    tt = setTimeout(() => { toast.textContent = ""; copyLabel(); }, 3000);
  });
  copyLabel(); onLang(copyLabel);

  $("#yr").textContent = new Date().getFullYear();
})();
