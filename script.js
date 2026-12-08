(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Milan clock ---------- */
  const clock = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" });
  const tickClock = () => (clock.textContent = fmt.format(new Date()));
  tickClock();
  setInterval(tickClock, 20000);

  /* ---------- top bar: blue over hero, paper after ---------- */
  const bar = $(".bar");
  const hero = $(".hero");
  new IntersectionObserver(([e]) => bar.classList.toggle("is-down", !e.isIntersecting), {
    rootMargin: `-${64}px 0px 0px 0px`,
  }).observe(hero);

  /* ---------- mobile drawer ---------- */
  const burger = $("#burger");
  const drawer = $("#drawer");
  const setDrawer = (open) => {
    drawer.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setDrawer(drawer.hidden));
  drawer.addEventListener("click", (e) => e.target.closest("a") && setDrawer(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 1101px)").addEventListener("change", (e) => e.matches && setDrawer(false));

  /* ---------- active nav link ---------- */
  const navLinks = $$(".bar__nav a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.hash === "#" + en.target.id;
        a.classList.toggle("on", on);
        on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  navLinks.forEach((a) => { const t = $(a.hash); t && spy.observe(t); });

  /* ---------- waffle (50 categories, top 8 highlighted) ---------- */
  const waffle = $(".waffle");
  if (waffle) {
    for (let i = 0; i < 50; i++) {
      const sq = document.createElement("i");
      sq.style.setProperty("--i", i);
      if (i < 8) sq.className = "top";
      waffle.append(sq);
    }
  }

  /* ---------- gantt ---------- */
  const T0 = new Date(2021, 0, 1).getTime();
  const T1 = new Date(2028, 0, 1).getTime();
  const NOW = Date.now();
  const toT = (s) => (s === "now" ? NOW : new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, 1).getTime());
  const pct = (t) => Math.max(0, Math.min(1, (t - T0) / (T1 - T0))) * 100;
  $$(".g").forEach((row, n) => {
    const s = toT(row.dataset.s);
    const e = toT(row.dataset.e);
    const bar = $(".g__bar", row);
    bar.style.setProperty("--l", pct(s) + "%");
    bar.style.setProperty("--w", Math.max(pct(e) - pct(s), 1.2) + "%");
    bar.style.setProperty("--n", n);
    if (row.dataset.e === "now") bar.classList.add("live");
    else if (s > NOW) bar.classList.add("plan");
    else if (e > NOW) {
      bar.classList.add("part");
      bar.style.setProperty("--cut", ((NOW - s) / (e - s)) * 100 + "%");
    }
  });
  const gantt = $(".gantt");
  const today = $(".gantt__today");
  const placeToday = () => {
    const tracks = $$(".g__track", gantt);
    if (!tracks.length) return;
    const g = gantt.getBoundingClientRect();
    const first = tracks[0].getBoundingClientRect();
    const last = tracks[tracks.length - 1].getBoundingClientRect();
    today.style.left = first.left - g.left + (pct(NOW) / 100) * first.width + "px";
    today.style.top = first.top - g.top - 6 + "px";
    today.style.height = last.bottom - first.top + 12 + "px";
  };
  placeToday();
  window.addEventListener("resize", placeToday, { passive: true });

  /* gantt scrubber: point at the chart to see what was happening on that date */
  const scrub = $(".gantt__scrub");
  const scrubLab = $("span", scrub);
  const gRows = $$(".g", gantt);
  const roleCards = $$(".role[data-r]");
  const endScrub = () => {
    gantt.classList.remove("is-scrub");
    gRows.forEach((r) => r.classList.remove("hit"));
    roleCards.forEach((c) => c.classList.remove("is-lit"));
  };
  const moveScrub = (e) => {
    const tracks = $$(".g__track", gantt);
    const g = gantt.getBoundingClientRect();
    const f = tracks[0].getBoundingClientRect();
    const l = tracks[tracks.length - 1].getBoundingClientRect();
    const fr = (e.clientX - f.left) / f.width;
    if (fr < 0 || fr > 1 || e.clientY < f.top - 30 || e.clientY > l.bottom + 30) return endScrub();
    const t = T0 + fr * (T1 - T0);
    gantt.classList.add("is-scrub");
    scrub.style.left = e.clientX - g.left + "px";
    scrub.style.top = f.top - g.top - 6 + "px";
    scrub.style.height = l.bottom - f.top + 12 + "px";
    const it = document.documentElement.lang === "it";
    scrubLab.textContent = new Intl.DateTimeFormat(it ? "it-IT" : "en-GB", { month: "short", year: "numeric" }).format(t);
    const lit = new Set();
    gRows.forEach((r) => {
      const on = t >= toT(r.dataset.s) && t <= toT(r.dataset.e);
      r.classList.toggle("hit", on);
      if (on && r.dataset.r) lit.add(r.dataset.r);
    });
    roleCards.forEach((c) => c.classList.toggle("is-lit", lit.has(c.dataset.r)));
  };
  gantt.addEventListener("pointermove", moveScrub, { passive: true });
  gantt.addEventListener("pointerdown", moveScrub);
  gantt.addEventListener("pointerleave", (e) => e.pointerType !== "touch" && endScrub());
  document.addEventListener("pointerdown", (e) => { if (!gantt.contains(e.target)) endScrub(); });
  document.fonts?.ready.then(placeToday);

  /* ---------- reveal + stagger ---------- */
  $$(".reveal").forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.setProperty("--d", Math.min(sibs.indexOf(el), 5) * 70 + "ms");
  });
  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      obs.unobserve(en.target);
      if (en.target === gantt) placeToday();
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => revealer.observe(el));

  /* ---------- notebook prompts: In [ ] → In [*] → In [n] ---------- */
  const cells = $$(".cell__in");
  const runCell = (el) => {
    const n = $(".n", el);
    if (reduce) { n.textContent = el.dataset.n; return; }
    el.classList.add("running");
    n.textContent = "*";
    setTimeout(() => { n.textContent = el.dataset.n; el.classList.remove("running"); }, 520);
  };
  const runner = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      runCell(en.target);
      obs.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -15% 0px" });
  cells.forEach((c) => runner.observe(c));

  /* ---------- hero: detection box + typed caption ---------- */
  const box = $(".shot__box");
  const cap = $("#caption");
  if (reduce) {
    box.classList.add("on");
  } else {
    const full = cap.dataset.text;
    cap.textContent = "";
    cap.classList.add("typing");
    setTimeout(() => box.classList.add("on"), 700);
    const words = full.split(" ");
    let i = 0;
    const typeWord = () => {
      cap.textContent = words.slice(0, ++i).join(" ");
      if (i < words.length) setTimeout(typeWord, 90 + Math.random() * 90);
      else setTimeout(() => cap.classList.remove("typing"), 1200);
    };
    setTimeout(typeWord, 1300);
  }

  /* ---------- project filter ---------- */
  const chips = $$(".chip");
  const rows = $$(".row");
  const empty = $(".idx__empty");
  const count = $("#idx-count");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.f;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      let shown = 0;
      rows.forEach((r) => {
        const on = f === "all" || r.dataset.t.split(" ").includes(f);
        r.hidden = !on;
        if (on) shown++;
        else r.open = false;
      });
      count.textContent = shown;
      empty.hidden = shown !== 0;
    })
  );

  /* ---------- copy email ---------- */
  const copy = $("#copy");
  const toast = $("#toast");
  let tt;
  copy.addEventListener("click", async () => {
    const mail = copy.dataset.email;
    try {
      await navigator.clipboard.writeText(mail);
      const it = document.documentElement.lang === "it";
      toast.textContent = (it ? "✓ copiato " : "✓ copied ") + mail;
      copy.textContent = it ? "copiato" : "copied";
    } catch {
      toast.textContent = mail;
    }
    clearTimeout(tt);
    tt = setTimeout(() => { toast.textContent = ""; copy.textContent = document.documentElement.lang === "it" ? "copia" : "copy"; }, 3200);
  });

  /* Jupyter habit: Shift+Enter runs (jumps to) the next cell */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    const line = window.scrollY + 64 + 24;
    const next = cells.find((c) => c.getBoundingClientRect().top + window.scrollY > line);
    if (!next) { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
    next.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    next.classList.remove("flash"); void next.offsetWidth; next.classList.add("flash");
    if (!reduce) runCell(next);
  });

  $("#yr").textContent = new Date().getFullYear();
})();
