/* Interactive layer: pointer, hero field, photo tilt, magnetic buttons,
   Olist triage simulator, DISCO memory calculator, DBSCAN playground.
   Every number shown comes from the projects themselves (or is computed, e.g. 8·n² bytes). */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const isIt = () => document.documentElement.lang === "it";
  const tr = (en, it) => (isIt() ? it : en);
  const nf = (n, d = 0) =>
    new Intl.NumberFormat(isIt() ? "it-IT" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  const onLang = (fn) => window.addEventListener("langchange", fn);
  const mulberry32 = (a) => () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  /* ================= custom pointer ================= */
  if (fine && !reduce) {
    const root = document.documentElement;
    const cur = document.createElement("div");
    cur.className = "cur is-hidden";
    cur.innerHTML = '<i class="cur__dot"></i><i class="cur__ring"></i>';
    const lab = document.createElement("div");
    lab.className = "cur__lab";
    [cur, lab].forEach((el) => { el.setAttribute("aria-hidden", "true"); el.dataset.dyn = ""; });
    document.body.append(cur, lab);
    root.classList.add("has-cur");
    const dot = cur.firstChild;
    const ring = cur.lastChild;

    const SEL = 'a, button, summary, input[type="range"], #play, .g__track, [data-cursor]';
    const labelFor = (el) => {
      if (!el) return ["", ""];
      if (el.matches("#play")) return [tr("click · drag to paint", "clicca · trascina per disegnare"), "cross"];
      if (el.matches(".g__track")) return ["", "cross"];
      if (el.matches('input[type="range"]')) return [tr("← drag →", "← trascina →"), ""];
      if (el.matches("summary")) return [el.parentElement.open ? tr("close", "chiudi") : tr("expand", "espandi"), "link"];
      if (el.matches("#copy")) return [tr("copy email", "copia email"), "link"];
      if (el.matches(".chip")) return [tr("filter", "filtra"), "link"];
      if (el.matches(".seg__b")) return [tr("compare", "confronta"), "link"];
      if (el.matches("a[download]")) return [tr("download ↓", "scarica ↓"), "link"];
      if (el.matches('a[href^="mailto:"]')) return [tr("write to me", "scrivimi"), "link"];
      if (el.matches('a[href="#top"]')) return ["↑", "link"];
      if (el.matches('a[href^="#"]')) return [tr("jump ↓", "vai ↓"), "link"];
      if (el.matches('a[target="_blank"]')) return [tr("open ↗", "apri ↗"), "link"];
      return ["", "link"];
    };

    let x = -100, y = -100, rx = x, ry = y, lx = x, ly = y, raf = 0, target = null;
    const apply = () => {
      const [text, mode] = labelFor(target);
      cur.classList.toggle("is-link", mode === "link");
      cur.classList.toggle("is-cross", mode === "cross");
      if (text) lab.textContent = text;
      lab.classList.toggle("on", !!text);
    };
    const loop = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
      lx += (x - lx) * 0.28; ly += (y - ly) * 0.28;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      lab.style.setProperty("--x", lx + 22 + "px");
      lab.style.setProperty("--y", ly + 18 + "px");
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const retarget = (el) => {
      const t = el ? el.closest(SEL) : null;
      if (t !== target) { target = t; apply(); }
    };
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      x = e.clientX; y = e.clientY;
      cur.classList.remove("is-hidden");
      dot.style.transform = `translate(${x}px, ${y}px)`;
      retarget(e.target);
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    let sq = 0;
    window.addEventListener("scroll", () => {
      if (sq) return;
      sq = requestAnimationFrame(() => { sq = 0; retarget(document.elementFromPoint(x, y)); });
    }, { passive: true });
    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") { cur.classList.add("is-hidden"); lab.classList.remove("on"); return; }
      cur.classList.add("is-down");
    });
    document.addEventListener("pointerup", () => { cur.classList.remove("is-down"); requestAnimationFrame(apply); });
    root.addEventListener("mouseleave", () => { cur.classList.add("is-hidden"); lab.classList.remove("on"); });
    root.addEventListener("mouseenter", () => { cur.classList.remove("is-hidden"); apply(); });
    onLang(apply);
  }

  /* ================= magnetic buttons ================= */
  if (fine && !reduce) {
    $$(".btn, .bar__cta, #copy, .pbtn").forEach((el) => {
      el.classList.add("magnet");
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.classList.add("is-pull");
        el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.32}px)`;
      });
      el.addEventListener("pointerleave", () => { el.classList.remove("is-pull"); el.style.transform = ""; });
    });
  }

  /* ================= hero: reactive dot field (k-nearest lines) ================= */
  const hero = $(".hero");
  const field = $(".hero__field");
  if (hero && field && field.getContext) {
    const ctx = field.getContext("2d");
    hero.classList.add("has-field");
    const GAP = 28, R = 150, K = 5;
    let W = 0, H = 0, pts = [];
    let px = -1e4, py = -1e4, tx = px, ty = py, s = 0, ts = 0, run = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const near = [];
      ctx.fillStyle = "#f3eee3";
      for (let i = 0; i < pts.length; i += 2) {
        let x = pts[i], y = pts[i + 1];
        const base = 0.16 * Math.max(0, 1 - y / (H * 0.95));
        if (s > 0.002) {
          const dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
          if (d < R) {
            const k = (1 - d / R) ** 2 * s;
            x += (dx / (d || 1)) * k * 22;
            y += (dy / (d || 1)) * k * 22;
            near.push([d, x, y, k]);
            continue;
          }
        }
        if (base < 0.005) continue;
        ctx.globalAlpha = base;
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }
      if (!near.length) { ctx.globalAlpha = 1; return; }
      near.sort((a, b) => a[0] - b[0]);
      ctx.strokeStyle = "#ffc89a";
      ctx.lineWidth = 1;
      for (let i = 0; i < Math.min(K, near.length); i++) {
        const [, x, y] = near[i];
        ctx.globalAlpha = 0.55 * s;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      }
      for (let i = 0; i < near.length; i++) {
        const [, x, y, k] = near[i];
        ctx.globalAlpha = Math.min(1, 0.2 + k * 0.9);
        ctx.fillStyle = i < K ? "#ffc89a" : "#f3eee3";
        ctx.beginPath(); ctx.arc(x, y, 1 + k * 2.2 + (i < K ? 0.8 : 0), 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      field.width = Math.round(W * dpr); field.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      for (let y = GAP / 2; y < H; y += GAP) for (let x = GAP / 2; x < W; x += GAP) pts.push(x, y);
      draw();
    };
    const loop = () => {
      px += (tx - px) * 0.18; py += (ty - py) * 0.18; s += (ts - s) * 0.1;
      draw();
      const busy = Math.abs(tx - px) > 0.3 || Math.abs(ty - py) > 0.3 || Math.abs(ts - s) > 0.004;
      if (busy) run = requestAnimationFrame(loop);
      else { run = 0; if (!ts) { s = 0; draw(); } }
    };
    const kick = () => { if (!run) run = requestAnimationFrame(loop); };
    if (!reduce) {
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = hero.getBoundingClientRect();
        tx = e.clientX - r.left; ty = e.clientY - r.top;
        if (s < 0.01) { px = tx; py = ty; }
        ts = 1; kick();
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { ts = 0; kick(); });
    }
    new ResizeObserver(size).observe(hero);
  }

  /* ================= hero photo: 3D tilt + parallax box ================= */
  const shot = $(".shot");
  if (fine && !reduce && shot) {
    const frame = $(".shot__frame", shot);
    const box = $(".shot__box", shot);
    shot.addEventListener("pointermove", (e) => {
      const r = frame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      shot.classList.add("is-tilting");
      frame.style.setProperty("--ry", nx * 12 + "deg");
      frame.style.setProperty("--rx", -ny * 12 + "deg");
      frame.style.setProperty("--gx", (nx + 0.5) * 100 + "%");
      frame.style.setProperty("--gy", (ny + 0.5) * 100 + "%");
      box.style.setProperty("--bx", nx * 14 + "px");
      box.style.setProperty("--by", ny * 14 + "px");
    });
    shot.addEventListener("pointerleave", () => {
      shot.classList.remove("is-tilting");
      ["--rx", "--ry"].forEach((p) => frame.style.removeProperty(p));
      ["--bx", "--by"].forEach((p) => box.style.removeProperty(p));
    });
  }

  /* ================= Olist: which 20% would you check? =================
     Test set: top-20% risk group has 18.6% bad reviews, the other 80% has 6.3%.
     Scaled to 1,000 orders: 37 + 50 = 87 bad reviews; the model's 200 catch 37 (42.5%).
     A random 200 catch about 20% of them (17 in this sample). */
  const tri = $(".triage");
  if (tri) {
    const grid = $(".triage__grid", tri);
    const out = $(".triage__out", tri);
    const segs = $$(".seg__b", tri);
    const N = 1000, BAD = 87, CHECK = 200, HIT = { model: 37, random: 17 };
    const rnd = mulberry32(7);
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const order = shuffle([...Array(N).keys()]);
    const bad = order.slice(0, BAD);
    const good = order.slice(BAD);
    const pick = (h) => new Set([...shuffle(bad.slice()).slice(0, h), ...shuffle(good.slice()).slice(0, CHECK - h)]);
    const sets = { random: pick(HIT.random), model: pick(HIT.model) };
    const badSet = new Set(bad);
    const frag = document.createDocumentFragment();
    const dots = [];
    for (let i = 0; i < N; i++) {
      const d = document.createElement("i");
      if (badSet.has(i)) d.className = "bad";
      if (!reduce) d.style.setProperty("--dl", Math.round(rnd() * 450) + "ms");
      dots.push(d); frag.append(d);
    }
    grid.append(frag);
    let mode = "random";
    const render = () => {
      const set = sets[mode];
      dots.forEach((d, i) => d.classList.toggle("chk", set.has(i)));
      const h = HIT[mode];
      const pct = nf((h / BAD) * 100, 1);
      out.innerHTML = mode === "model"
        ? tr(`Model: <b>${h}</b> of ${BAD} bad reviews caught (${pct}%), <em>about twice what random checks find</em>.`,
             `Modello: <b>${h}</b> recensioni negative su ${BAD} intercettate (${pct}%), <em>circa il doppio dei controlli a caso</em>.`)
        : tr(`Random: <b>${h}</b> of ${BAD} bad reviews caught (${pct}%). Now try the model.`,
             `A caso: <b>${h}</b> recensioni negative su ${BAD} intercettate (${pct}%). Ora prova il modello.`);
      grid.setAttribute("aria-label", tr(
        `1,000 test orders, 87 with a bad review. ${CHECK} are checked; ${h} of the bad reviews are among them.`,
        `1.000 ordini di test, 87 con recensione negativa. Se ne controllano ${CHECK}; ${h} recensioni negative sono tra questi.`));
    };
    segs.forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.mode;
      segs.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      render();
    }));
    onLang(render);
    render();
  }

  /* ================= DISCO: O(n²) vs O(n) memory ================= */
  const memIn = $("#mem-n");
  if (memIn) {
    const box = memIn.closest(".memcalc");
    const nv = $("#mem-nv"), sqOut = $("#mem-sq"), linOut = $("#mem-lin"), warn = $("#mem-warn");
    const [barSq, barLin] = $$(".mb__t i", box);
    const LO = 3, HI = 11; // log10(bytes): 1 KB … 100 GB
    const w = (b) => Math.max(1.5, ((Math.log10(b) - LO) / (HI - LO)) * 100);
    const RAM = 16e9;
    $$(".mb__ram", box).forEach((r) => r.style.setProperty("--ram", w(RAM) + "%"));
    const nice = (n) => { const p = 10 ** (Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; };
    const bytes = (b) => {
      const u = ["B", "KB", "MB", "GB", "TB"]; let i = 0;
      while (b >= 1000 && i < u.length - 1) { b /= 1000; i++; }
      return nf(b, b < 10 && i > 0 ? 1 : 0) + " " + u[i];
    };
    const upd = () => {
      const v = memIn.value / 1000;
      const n = nice(500 * 200 ** v);
      const bs = 8 * n * n, bl = 8 * n;
      memIn.style.setProperty("--p", v * 100 + "%");
      memIn.setAttribute("aria-valuetext", `n = ${nf(n)}`);
      nv.textContent = "n = " + nf(n);
      sqOut.textContent = bytes(bs);
      linOut.textContent = bytes(bl);
      barSq.style.setProperty("--w", w(bs) + "%");
      barLin.style.setProperty("--w", w(bl) + "%");
      const over = bs > RAM;
      warn.classList.toggle("ok", !over);
      warn.textContent = over
        ? tr(`✕ The matrix alone no longer fits in a 16 GB laptop. Linear memory: ${bytes(bl)}.`,
             `✕ La sola matrice non entra più in un portatile da 16 GB. Memoria lineare: ${bytes(bl)}.`)
        : tr(`The matrix needs ${nf(n)}× more memory than n values.`,
             `La matrice richiede ${nf(n)}× più memoria di n valori.`);
    };
    memIn.addEventListener("input", upd);
    onLang(upd);
    upd();
  }

  /* ================= DBSCAN playground ================= */
  const pc = $("#play");
  if (pc && pc.getContext) {
    const ctx = pc.getContext("2d");
    const epsIn = $("#eps"), mpIn = $("#minpts");
    const epsV = $("#eps-v"), mpV = $("#minpts-v"), stat = $("#play-stat");
    const COLORS = ["#a9bcff", "#ffc89a", "#5ee39a", "#ff9ec4", "#7fe0f0", "#f5e07a", "#c7a6ff", "#e0a26f"];
    const MAX = 900;
    const rnd = mulberry32(2611);
    const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
    let W = 0, H = 0, P = [], lab = new Int32Array(0), core = new Uint8Array(0);
    let grid = new Map(), cell = 1, nC = 0, nNoise = 0, hover = null, queued = 0;

    const clip = () => {
      P = P.filter(([x, y]) => x > 3 && y > 3 && x < W - 3 && y < H - 3);
      if (P.length > MAX) P.splice(0, P.length - MAX);
    };
    const blob = (cx, cy, n, sd) => { for (let i = 0; i < n; i++) P.push([cx + gauss() * sd, cy + gauss() * sd]); };
    const seed = () => {
      P = [];
      const m = Math.min(W, H);
      // a half-moon (non-convex: density-based methods handle it, k-means would not)
      const cx = W * (0.3 + rnd() * 0.4), cy = H * (0.45 + rnd() * 0.15), rr = m * 0.26, rot = rnd() * 6.28;
      for (let i = 0; i < 70; i++) {
        const a = rot + rnd() * Math.PI;
        P.push([cx + Math.cos(a) * rr + gauss() * 5, cy + Math.sin(a) * rr + gauss() * 5]);
      }
      blob(cx - Math.cos(rot + Math.PI / 2) * rr * 0.15, cy - Math.sin(rot + Math.PI / 2) * rr * 0.15, 34, m * 0.045);
      blob(W * (0.12 + rnd() * 0.12), H * (0.2 + rnd() * 0.2), 40, m * 0.05);
      blob(W * (0.76 + rnd() * 0.12), H * (0.65 + rnd() * 0.2), 46, m * 0.06);
      for (let i = 0; i < 34; i++) P.push([rnd() * W, rnd() * H]);
      clip();
    };
    const key = (a, b) => a * 4099 + b;
    const nbAt = (x, y) => {
      const e2 = (+epsIn.value) ** 2, cx = Math.floor(x / cell), cy = Math.floor(y / cell), o = [];
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        const L = grid.get(key(cx + a, cy + b));
        if (L) for (const j of L) { const dx = P[j][0] - x, dy = P[j][1] - y; if (dx * dx + dy * dy <= e2) o.push(j); }
      }
      return o;
    };
    const cluster = () => {
      const mp = +mpIn.value, n = P.length;
      cell = +epsIn.value; grid = new Map();
      P.forEach(([x, y], i) => {
        const k = key(Math.floor(x / cell), Math.floor(y / cell));
        (grid.get(k) || grid.set(k, []).get(k)).push(i);
      });
      const NB = P.map(([x, y]) => nbAt(x, y)); // includes the point itself
      core = new Uint8Array(n); lab = new Int32Array(n).fill(-2);
      NB.forEach((l, i) => { if (l.length >= mp) core[i] = 1; });
      let c = 0;
      for (let i = 0; i < n; i++) {
        if (lab[i] !== -2) continue;
        if (!core[i]) { lab[i] = -1; continue; }
        lab[i] = c;
        const q = [i];
        while (q.length) {
          const p = q.pop();
          for (const j of NB[p]) {
            if (lab[j] >= 0) continue;
            const fresh = lab[j] === -2;
            lab[j] = c;
            if (core[j] && fresh) q.push(j);
          }
        }
        c++;
      }
      nC = c; nNoise = 0;
      for (let i = 0; i < n; i++) if (lab[i] === -1) nNoise++;
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const eps = +epsIn.value;
      let hs = null;
      if (hover) {
        hs = new Set(nbAt(hover.x, hover.y));
        ctx.beginPath(); ctx.arc(hover.x, hover.y, eps, 0, 6.283);
        ctx.fillStyle = "rgba(243,238,227,.05)"; ctx.fill();
        ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(243,238,227,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = "rgba(255,200,154,.45)";
        for (const j of hs) { ctx.beginPath(); ctx.moveTo(hover.x, hover.y); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke(); }
      }
      for (let i = 0; i < P.length; i++) {
        const [x, y] = P[i];
        const on = hs && hs.has(i);
        if (lab[i] === -1) {
          ctx.strokeStyle = on ? "#fff" : "rgba(243,238,227,.42)"; ctx.lineWidth = 1.3;
          const r = on ? 3.6 : 2.6;
          ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke();
          continue;
        }
        const col = COLORS[lab[i] % COLORS.length];
        ctx.beginPath(); ctx.arc(x, y, (core[i] ? 3.3 : 2.6) + (on ? 1.4 : 0), 0, 6.283);
        if (core[i]) { ctx.fillStyle = col; ctx.fill(); }
        else { ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); }
        if (on) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke(); }
      }
    };
    const report = () => {
      let s = tr(
        `<span>clusters <b>${nC}</b></span><span>noise <b>${nNoise}</b></span><span>points <b>${P.length}</b></span>`,
        `<span>cluster <b>${nC}</b></span><span>rumore <b>${nNoise}</b></span><span>punti <b>${P.length}</b></span>`);
      if (hover) {
        const k = nbAt(hover.x, hover.y).length, mp = +mpIn.value;
        s += k >= mp
          ? tr(`<span>here: <b>${k}</b> neighbours ≥ ${mp} → core</span>`, `<span>qui: <b>${k}</b> vicini ≥ ${mp} → core</span>`)
          : tr(`<span>here: <b>${k}</b> neighbours &lt; ${mp} → not dense enough</span>`, `<span>qui: <b>${k}</b> vicini &lt; ${mp} → densità insufficiente</span>`);
      } else if (!P.length) {
        s = tr("<span>empty: click the canvas to add points</span>", "<span>vuoto: clicca sul canvas per aggiungere punti</span>");
      }
      stat.innerHTML = s;
      pc.setAttribute("aria-label", tr(
        `Density-based clustering of ${P.length} points: ${nC} clusters and ${nNoise} noise points.`,
        `Clustering basato sulla densità di ${P.length} punti: ${nC} cluster e ${nNoise} punti di rumore.`));
    };
    const full = () => { cluster(); draw(); report(); };
    const soon = (fn) => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; fn(); }); };
    const labels = () => {
      epsV.textContent = epsIn.value; mpV.textContent = mpIn.value;
      [epsIn, mpIn].forEach((r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%"));
    };

    const local = (e) => { const r = pc.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    let down = null, last = null, painted = false;
    pc.addEventListener("pointerdown", (e) => {
      down = local(e); last = down; painted = false;
      if (e.pointerType !== "touch") pc.setPointerCapture(e.pointerId);
    });
    pc.addEventListener("pointermove", (e) => {
      const p = local(e);
      if (e.pointerType !== "touch") hover = p;
      if (down && e.pointerType !== "touch" && e.buttons) {
        if (Math.hypot(p.x - last.x, p.y - last.y) > 7) {
          P.push([p.x + gauss() * 4, p.y + gauss() * 4]);
          last = p; painted = true; clip(); soon(full); return;
        }
      }
      soon(() => { draw(); report(); });
    });
    pc.addEventListener("pointerup", (e) => {
      if (down && !painted) {
        const p = local(e);
        if (Math.hypot(p.x - down.x, p.y - down.y) < 10) { blob(p.x, p.y, 12, 9); clip(); }
      }
      down = null; full();
    });
    pc.addEventListener("pointercancel", () => { down = null; });
    pc.addEventListener("pointerleave", () => { if (!down) { hover = null; soon(() => { draw(); report(); }); } });
    [epsIn, mpIn].forEach((r) => r.addEventListener("input", () => { labels(); soon(full); }));
    $("#play-new").addEventListener("click", () => { seed(); full(); });
    $("#play-clear").addEventListener("click", () => { P = []; full(); });
    onLang(report);

    new ResizeObserver(() => {
      const r = pc.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (W && H) P = P.map(([x, y]) => [(x * r.width) / W, (y * r.height) / H]);
      const first = !W;
      W = r.width; H = r.height;
      pc.width = Math.round(W * dpr); pc.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) seed();
      full();
    }).observe(pc);
    labels();
  }
  /* ================= live image captioning (Hugging Face Space, Gradio 4.42) ================= */
  const cap = $("#capdemo");
  if (cap) {
    const HOST = "https://amin-en-image-captioning-coco.hf.space";
    const STATUS_API = "https://huggingface.co/api/spaces/amin-en/image-captioning-coco";
    const MODELS = {
      blip: "blip_lora    |  LoRA fine-tuned  |  BLEU-4: 36.54  |  CIDEr: 1.35",
      custom: "custom_100k  |  100,000 samples  |  BLEU-4: 9.39  |  CIDEr: 0.85",
    };
    const DECODE = "beam_5   — explores 5 paths  [recommended]";
    const row = cap.closest("details");
    const statusEl = $("#cap-status"), fileIn = $("#cap-file"), drop = $("#cap-drop");
    const prev = $("#cap-prev"), empty = $("#cap-empty"), runBtn = $("#cap-run");
    const textEl = $("#cap-text"), metaEl = $("#cap-meta");
    const segs = $$(".seg__b", cap);
    let stage = "unknown", model = "blip", blob = null, busy = false, waking = null, wakeT0 = 0, tick = 0, lastMeta = "";
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const mmss = (ms) => { const t = Math.round(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };

    const showStatus = () => {
      statusEl.dataset.s = stage;
      statusEl.textContent = {
        unknown: tr("checking the model…", "controllo il modello…"),
        ready: tr("model awake · about 10 s per image", "modello attivo · circa 10 s per immagine"),
        asleep: tr("model asleep · it wakes up when you run it (~1 min the first time)", "modello in pausa · si riattiva quando lo esegui (~1 min la prima volta)"),
        waking: tr(`waking the model up… ${mmss(Date.now() - wakeT0)}`, `riattivo il modello… ${mmss(Date.now() - wakeT0)}`),
        error: tr("the model is not answering right now", "il modello non risponde in questo momento"),
      }[stage];
    };
    const setStage = (s) => {
      stage = s;
      clearInterval(tick);
      if (s === "waking") { wakeT0 = Date.now(); tick = setInterval(showStatus, 1000); }
      showStatus();
    };
    const check = async () => {
      try {
        const d = await (await fetch(STATUS_API, { cache: "no-store" })).json();
        if (stage === "unknown") setStage(d.runtime && d.runtime.stage === "RUNNING" ? "ready" : "asleep");
      } catch { if (stage === "unknown") setStage("asleep"); }
    };
    // Any request to the app wakes it; poll /config until it answers (up to ~4 min).
    const wake = () => {
      if (stage === "ready") return Promise.resolve(true);
      if (waking) return waking;
      setStage("waking");
      waking = (async () => {
        for (let i = 0; i < 48; i++) {
          try {
            const r = await fetch(HOST + "/config", { cache: "no-store" });
            if (r.ok) { setStage("ready"); return true; }
          } catch {}
          await sleep(5000);
        }
        setStage("error");
        return false;
      })().finally(() => { waking = null; });
      return waking;
    };
    row.addEventListener("toggle", () => { if (row.open) check().then(() => { if (stage === "asleep") wake(); }); });

    // Downscale big photos before upload (faster, and phones send 12-MP images)
    const prep = async (file) => {
      try {
        const bmp = await createImageBitmap(file);
        const k = Math.min(1, 768 / Math.max(bmp.width, bmp.height));
        const c = document.createElement("canvas");
        c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
        c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
        return await new Promise((r) => c.toBlob((b) => r(b || file), "image/jpeg", 0.9));
      } catch { return file; } // e.g. HEIC in Chrome: send as-is, the Space can read it
    };
    const take = async (file) => {
      if (!file) return;
      blob = await prep(file);
      if (prev.src) URL.revokeObjectURL(prev.src);
      prev.src = URL.createObjectURL(blob);
      prev.alt = tr("Image to caption", "Immagine da descrivere");
      prev.hidden = false; empty.hidden = true;
      runBtn.disabled = busy;
      textEl.textContent = ""; metaEl.textContent = ""; textEl.className = "capout__text";
      if (stage !== "ready") wake();
    };
    fileIn.addEventListener("change", () => take(fileIn.files[0]));
    ["dragenter", "dragover"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add("is-over"); }));
    ["dragleave", "drop"].forEach((t) => drop.addEventListener(t, () => drop.classList.remove("is-over")));
    drop.addEventListener("drop", (e) => { e.preventDefault(); take(e.dataTransfer.files[0]); });
    $("#cap-sample").addEventListener("click", async () => {
      const b = await (await fetch("assets/amin.jpg")).blob();
      take(new File([b], "amin.jpg", { type: "image/jpeg" }));
    });
    segs.forEach((b) => b.addEventListener("click", () => {
      model = b.dataset.m;
      segs.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
    }));

    const runLabel = () => { runBtn.textContent = tr("Run the model", "Esegui il modello"); };
    const fail = (msg) => {
      textEl.className = "capout__text is-err";
      textEl.textContent = msg || tr("The model didn't answer. Try again in a moment, or use the Live demo link below.",
                                     "Il modello non ha risposto. Riprova tra poco, oppure usa il link alla demo qui sotto.");
    };
    const typeOut = (str) => {
      textEl.className = "capout__text" + (reduce ? "" : " typing");
      if (reduce) { textEl.textContent = str; return; }
      const w = str.split(" "); let i = 0;
      const step = () => {
        textEl.textContent = w.slice(0, ++i).join(" ");
        if (i < w.length) setTimeout(step, 70); else setTimeout(() => textEl.classList.remove("typing"), 900);
      };
      step();
    };
    runBtn.addEventListener("click", async () => {
      if (!blob || busy) return;
      busy = true; runBtn.disabled = true; runBtn.classList.add("is-busy");
      metaEl.textContent = ""; textEl.className = "capout__text is-wait";
      const t0 = Date.now();
      const progress = setInterval(() => {
        const s = Math.round((Date.now() - t0) / 1000);
        runBtn.textContent = tr(`Running… ${s} s`, `In esecuzione… ${s} s`);
        textEl.textContent = stage === "waking"
          ? tr("waking the model up first…", "prima riattivo il modello…")
          : tr("looking at your image…", "sto guardando la tua immagine…");
      }, 250);
      try {
        if (!(await wake())) throw new Error("asleep");
        const fd = new FormData();
        fd.append("files", blob, blob.name || "image.jpg");
        const up = await fetch(HOST + "/upload", { method: "POST", body: fd });
        if (!up.ok) throw new Error("upload " + up.status);
        const [path] = await up.json();
        const call = await fetch(HOST + "/call/run", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: [{ path, meta: { _type: "gradio.FileData" } }, MODELS[model], DECODE] }),
        });
        if (!call.ok) throw new Error("call " + call.status);
        const { event_id } = await call.json();
        const res = await (await fetch(`${HOST}/call/run/${event_id}`)).text();
        const m = res.match(/event: complete\s*\ndata: (.*)/);
        if (!m) throw new Error("no result");
        const [caption, log] = JSON.parse(m[1]);
        if (!caption || caption.startsWith("$ ")) throw new Error(caption);
        lastMeta = (log || "").replace(/\s*\|\s*/g, " · ");
        typeOut(caption);
        metaEl.textContent = lastMeta;
      } catch (err) {
        console.warn("captioning:", err);
        if (stage !== "error") stage = "unknown", check();
        fail();
      } finally {
        clearInterval(progress);
        busy = false; runBtn.disabled = !blob; runBtn.classList.remove("is-busy"); runLabel();
      }
    });
    onLang(() => { showStatus(); if (!busy) runLabel(); });
    showStatus();
    runLabel();
  }
})();
