(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const palette = ["#8b5cf6", "#22d3ee", "#f472b6", "#fbbf24", "#34d399", "#60a5fa", "#fb923c"];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------------- Theme ---------------- */
  const root = document.documentElement;
  const saved = (() => { try { return localStorage.getItem("theme"); } catch (e) { return null; } })();
  if (saved) root.dataset.theme = saved;
  const themeBtn = $("#theme");
  const syncThemeIcon = () => (themeBtn.textContent = root.dataset.theme === "dark" ? "☾" : "☀");
  syncThemeIcon();
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    syncThemeIcon();
  });
  $("#burger").addEventListener("click", () => $("#menu").classList.toggle("open"));
  $$("#menu a").forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("open")));

  /* ---------------- Top profile links ---------------- */
  const ICONS = {
    scholar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 1 9l11 7 9-5.7V17h2V9L12 2z"/><path d="M5 13.2V17c0 1.7 3.1 3.5 7 3.5s7-1.8 7-3.5v-3.8l-7 4.5-7-4.5z"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM7.4 5.5a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9zM6.6 9h1.6v8.3H6.6V9zm3.5 0h4.1c3.2 0 4.5 2.3 4.5 4.15 0 2-1.6 4.15-4.5 4.15h-4.1V9zm1.6 1.45v5.4h2.4c2 0 2.9-1.3 2.9-2.7 0-1.3-.8-2.7-2.9-2.7h-2.4z"/></svg>',
    wos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 2.5 6.75v10.5L12 22.5l9.5-5.25V6.75L12 1.5zm0 2.3 7.4 4.1L12 12 4.6 7.9 12 3.8zM4.5 9.6l6.5 3.6v7.2l-6.5-3.6V9.6zm15 0v7.2L13 20.4v-7.2l6.5-3.6z"/></svg>',
    rg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 2h20v20H2V2zm9.1 14.7c-.4-.5-.9-1.2-1.4-1.7l-.7-.8c1-.3 1.8-.9 1.8-2.2 0-1.5-1.2-2.3-2.8-2.3H5.5v7h1.4v-2.6h.9c.3.3.8 1 1.2 1.5.5.7.9 1.1 1.5 1.1h.8l-.2-.1v-.1zm-3.3-3.3H6.9v-2.1h1.3c.8 0 1.4.3 1.4 1.1 0 .8-.6 1-1.8 1zm8.6-3.3c-1.3 0-2.2.9-2.2 2.2v.4c0 1.4 1 2.2 2.3 2.2.7 0 1.3-.2 1.7-.5V13c-.4.3-.9.5-1.5.5s-1-.3-1-.9h2.8v-.4c0-1.1-.5-2-1.5-2.1h-.6z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.7h3V19zM6.5 8.4a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.5c0-1.1 0-2.5-1.5-2.5S13 13.2 13 14.4V19h-3V9.7h2.9V11h.1c.4-.8 1.4-1.5 2.8-1.5 3 0 3.6 2 3.6 4.5V19z"/></svg>'
  };
  $("#topstrip").insertAdjacentHTML("beforeend", D.links.map((l) =>
    `<a class="plink" style="--c:${l.color}" href="${esc(l.url)}" target="_blank" rel="noopener">${ICONS[l.id] || "<b></b>"}${esc(l.label)}</a>`).join(""));
  $("#topstrip").insertAdjacentHTML("beforeend",
    `<a class="plink cvlink" id="topcv" href="${esc(D.cvFile)}" download><span class="dl">⬇</span> Download CV</a>`);
  $("#topcv").addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); sparkBurst(r.left + r.width / 2, r.top + r.height / 2, 22, 1.5); });

  /* ---------------- Hero bits ---------------- */
  $("#chips").innerHTML = D.focus.map((f, i) => `<span class="chip" style="--d:${(i * 0.35).toFixed(2)}s">${esc(f)}</span>`).join("");
  const mq = D.focus.map((f, i) => `<span class="${i % 2 ? "f" : ""}">${esc(f)}</span>`).join("");
  $("#marquee").innerHTML = mq + mq + mq + mq;

  // Typed roles
  (() => {
    const el = $("#typed"); let r = 0, c = 0, del = false;
    const tick = () => {
      const word = D.roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1500); }
      if (del && c === 0) { del = false; r = (r + 1) % D.roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 28 : 55);
    };
    if (reduce) el.textContent = D.roles[0]; else tick();
  })();

  /* ---------------- Stats (automatic) ---------------- */
  const stats = {
    pubs: D.publications.length,
    reviews: D.peerReviews.reduce((s, p) => s + p.count, 0),
    editorial: D.editorialBoards.length,
    citations: null
  };
  const statEls = {};
  $$(".stat .num").forEach((n) => (statEls[n.dataset.key] = n));
  const fmt = (v) => (v == null ? "—" : Number(v).toLocaleString());
  const countUp = (el, to) => {
    if (to == null) { el.textContent = "—"; return; }
    if (reduce) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(Math.round(to * e));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  let statsShown = false;
  const showStats = () => { statsShown = true; Object.keys(statEls).forEach((k) => countUp(statEls[k], stats[k])); };

  async function loadCitations() {
    const live = $("#citeLive");
    if (typeof D.citationsManual === "number") {
      stats.citations = D.citationsManual; live.textContent = "set manually"; live.className = "live off"; return;
    }
    const key = "cites:" + D.orcid;
    try {
      const c = JSON.parse(localStorage.getItem(key) || "null");
      if (c && Date.now() - c.t < 12 * 3600e3) { stats.citations = c.v; live.textContent = "live · OpenAlex"; live.className = "live"; return; }
    } catch (e) {}
    try {
      const r = await fetch(`https://api.openalex.org/authors/orcid:${D.orcid}?select=cited_by_count`);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      if (typeof j.cited_by_count !== "number") throw new Error("no count");
      stats.citations = j.cited_by_count;
      live.textContent = "live · OpenAlex"; live.className = "live";
      try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v: j.cited_by_count })); } catch (e) {}
    } catch (e) {
      // fallback: data/stats.json refreshed by the GitHub Action
      try {
        const r = await fetch("data/stats.json", { cache: "no-store" });
        const j = await r.json();
        if (typeof j.citations === "number") { stats.citations = j.citations; live.textContent = "updated " + (j.updated || ""); live.className = "live off"; return; }
      } catch (e2) {}
      live.textContent = "set in data.js"; live.className = "live off";
    }
  }
  loadCitations().then(() => { if (statsShown) countUp(statEls.citations, stats.citations); });

  /* ---------------- Education ---------------- */
  $("#edu").innerHTML = D.education.map((e) => `
    <div class="edu-item"><b>${esc(e.degree)}</b><small>${esc(e.school)}, ${esc(e.place)}</small><small>${esc(e.when)}</small>${e.note ? `<span class="tag">${esc(e.note)}</span>` : ""}</div>`).join("");

  /* ---------------- Skills ---------------- */
  $("#skillsGrid").innerHTML = D.skills.map((s, i) => `
    <article class="skill glass reveal" style="--a:${palette[i % palette.length]};--d:${(i % 3) * 0.08}s">
      <header><div class="ic">${esc(s.icon)}</div><h3>${esc(s.group)}</h3></header>
      <ul>${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    </article>`).join("");

  /* ---------------- Projects ---------------- */
  const pubByTitle = (t) => D.publications.find((p) => p.title === t);
  $("#projGrid").innerHTML = D.projects.map((p, i) => {
    const pub = p.pub && pubByTitle(p.pub);
    return `<article class="proj glass reveal ${p.featured ? "featured" : ""}" style="--d:${(i % 3) * 0.08}s">
      <div class="kind">${esc(p.kind)}</div><h3>${esc(p.title)}</h3><div class="when">${esc(p.when)}</div>
      <p>${esc(p.desc)}</p>
      <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      ${pub ? `<a class="more" href="${esc(pub.url)}" target="_blank" rel="noopener">Read the paper →</a>` : ""}
    </article>`;
  }).join("");

  /* ---------------- Experience ---------------- */
  $("#timeline").innerHTML = D.experience.map((j, i) => `
    <article class="job glass reveal" style="--d:${i * 0.1}s">
      <span class="when">${esc(j.when)}</span><h3>${esc(j.role)}</h3><h4>${esc(j.org)}</h4>
      <ul>${j.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    </article>`).join("");

  /* ---------------- Publications ---------------- */
  const pubs = D.publications.slice().sort((a, b) => b.year - a.year || MONTHS.indexOf(b.month) - MONTHS.indexOf(a.month));
  const allTags = [...new Set(pubs.flatMap((p) => p.tags))];
  let activeTag = "All", query = "";
  const renderFilters = () => {
    $("#filters").innerHTML = ["All", ...allTags].map((t) => `<button class="fbtn ${t === activeTag ? "on" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  };
  const renderPubs = () => {
    const list = pubs.filter((p) => (activeTag === "All" || p.tags.includes(activeTag)) &&
      (p.title + " " + p.venue).toLowerCase().includes(query));
    $("#pubList").innerHTML = list.length ? list.map((p, i) => `
      <article class="pub glass reveal in" style="--d:${Math.min(i, 8) * 0.04}s">
        <div class="yr">${p.year}<small>${esc(p.month)}</small></div>
        <div>
          <h3><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
          <div class="venue">${esc(p.venue)}</div>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}<span class="src ${p.source}">${p.source === "publisher" ? "Original site" : "ResearchGate"}</span></div>
        </div>
        <a class="go" href="${esc(p.url)}" target="_blank" rel="noopener">Open paper ↗</a>
      </article>`).join("") : `<div class="empty glass">No publications match your search.</div>`;
  };
  renderFilters(); renderPubs();
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".fbtn"); if (!b) return;
    activeTag = b.dataset.t; renderFilters(); renderPubs();
  });
  $("#q").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); renderPubs(); });

  /* ---------------- Research ideas ---------------- */
  const ym = (s) => { const [y, m] = s.split("-").map(Number); return y * 12 + (m - 1); };
  const fmtYM = (s) => { const [y, m] = s.split("-").map(Number); return MONTHS[m - 1] + " " + y; };
  $("#ideas").innerHTML = D.ideas.map((x, i) => `
    <article class="idea glass reveal" style="--a:${x.color};--d:${(i % 3) * 0.08}s">
      <div class="num">IDEA 0${i + 1}</div><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p>
      <div class="builds"><b>Builds on:</b> ${esc(x.builds)}</div>
      <div class="tags">${x.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="window"><span>📅 ${fmtYM(x.start)} → ${fmtYM(x.end)}</span><span class="meter" title="Impact ${x.impact}/10"><i style="--w:${x.impact * 10}%"></i></span></div>
    </article>`).join("");

  // Gantt roadmap
  (() => {
    const s0 = Math.min(...D.ideas.map((x) => ym(x.start))), e0 = Math.max(...D.ideas.map((x) => ym(x.end)));
    const a = Math.floor(s0 / 12) * 12, b = Math.ceil((e0 + 1) / 12) * 12, span = b - a;
    const years = []; for (let y = a / 12; y < b / 12; y++) years.push(y);
    const axis = `<div class="gaxis"><span></span><div>${years.map((y) => `<span>${y}</span>`).join("")}</div></div>`;
    const rows = D.ideas.map((x, i) => {
      const l = ((ym(x.start) - a) / span) * 100, w = ((ym(x.end) - ym(x.start) + 1) / span) * 100;
      return `<div class="grow"><div class="nm">${esc(x.title)}</div><div class="gtrack"><div class="gbar" style="--a:${x.color};--l:${l}%;--w:${w}%;--d:${i * 0.15}s">${fmtYM(x.start)} – ${fmtYM(x.end)}</div></div></div>`;
    }).join("");
    $("#gantt").innerHTML = `<div class="gantt">${axis}${rows}</div>`;
  })();

  // Publications per year (bar chart)
  (() => {
    const counts = {}; D.publications.forEach((p) => (counts[p.year] = (counts[p.year] || 0) + 1));
    const ys = Object.keys(counts).map(Number); const y0 = Math.min(...ys), y1 = Math.max(...ys);
    const yrs = []; for (let y = y0; y <= y1; y++) yrs.push(y);
    const max = Math.max(...yrs.map((y) => counts[y] || 0), 1);
    const W = 520, H = 280, pl = 34, pb = 34, pt = 20, bw = (W - pl - 10) / yrs.length;
    let g = `<defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>`;
    for (let t = 0; t <= max; t++) {
      const y = H - pb - (t / max) * (H - pb - pt);
      g += `<line class="axis" x1="${pl}" x2="${W}" y1="${y}" y2="${y}"/><text x="${pl - 8}" y="${y + 4}" text-anchor="end">${t}</text>`;
    }
    yrs.forEach((y, i) => {
      const n = counts[y] || 0, h = (n / max) * (H - pb - pt), x = pl + i * bw + bw * 0.18;
      g += `<rect class="bar" style="--d:${i * 0.12}s" x="${x}" y="${H - pb - h}" width="${bw * 0.64}" height="${h}" rx="8" fill="url(#bg1)"><title>${y}: ${n} publication${n === 1 ? "" : "s"}</title></rect>`;
      g += `<text x="${x + bw * 0.32}" y="${H - pb - h - 7}" text-anchor="middle" style="font-weight:800;fill:var(--text)">${n || ""}</text>`;
      g += `<text x="${x + bw * 0.32}" y="${H - 10}" text-anchor="middle">${y}</text>`;
    });
    $("#yearSvg").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Publications per year">${g}</svg>`;
  })();

  // Radar of focus areas
  (() => {
    const counts = {}; D.publications.forEach((p) => p.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 7);
    const max = Math.max(...top.map((t) => t[1]));
    const W = 460, H = 340, cx = W / 2, cy = H / 2 + 4, R = 112, n = top.length;
    const pt = (i, f) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f]; };
    let g = `<defs><linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".55"/><stop offset="1" stop-color="#22d3ee" stop-opacity=".35"/></linearGradient></defs>`;
    [0.25, 0.5, 0.75, 1].forEach((f) => { g += `<polygon points="${top.map((_, i) => pt(i, f).join(",")).join(" ")}" fill="none" class="axis" stroke-width="1"/>`; });
    top.forEach((t, i) => {
      const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.2);
      g += `<line class="axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
      g += `<text x="${lx}" y="${ly + 4}" text-anchor="${lx < cx - 8 ? "end" : lx > cx + 8 ? "start" : "middle"}" style="font-weight:700;fill:var(--text)">${esc(t[0])}</text>`;
    });
    const poly = top.map((t, i) => pt(i, 0.18 + 0.82 * (t[1] / max)).join(",")).join(" ");
    g += `<polygon class="fadein" points="${poly}" fill="url(#rg1)"/>`;
    g += `<polygon class="poly" points="${poly}" fill="none" stroke="#22d3ee" stroke-width="2.5" stroke-linejoin="round"/>`;
    top.forEach((t, i) => { const [x, y] = pt(i, 0.18 + 0.82 * (t[1] / max)); g += `<circle class="fadein" cx="${x}" cy="${y}" r="5" fill="${palette[i % palette.length]}"><title>${esc(t[0])}: ${t[1]}</title></circle>`; });
    $("#radarSvg").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Research focus radar">${g}</svg>`;
  })();

  // Impact vs feasibility bubble chart
  (() => {
    const W = 820, H = 380, pl = 56, pr = 20, pt = 20, pb = 50;
    const X = (v) => pl + ((v - 4) / 6.4) * (W - pl - pr), Y = (v) => H - pb - ((v - 5) / 5.4) * (H - pb - pt);
    let g = "";
    for (let v = 5; v <= 10; v++) g += `<line class="axis" x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${pl - 10}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
    for (let v = 4; v <= 10; v++) g += `<line class="axis" y1="${pt}" y2="${H - pb}" x1="${X(v)}" x2="${X(v)}"/><text x="${X(v)}" y="${H - pb + 20}" text-anchor="middle">${v}</text>`;
    g += `<text x="${(W + pl) / 2}" y="${H - 8}" text-anchor="middle" style="font-weight:700">Feasibility →</text>`;
    g += `<text transform="translate(16 ${(H - pb) / 2 + 20}) rotate(-90)" text-anchor="middle" style="font-weight:700">Impact →</text>`;
    g += `<text x="${W - pr - 8}" y="${pt + 18}" text-anchor="end" style="fill:var(--c5);font-weight:800;letter-spacing:.08em">HIGH IMPACT · HIGH FEASIBILITY</text>`;
    D.ideas.forEach((x, i) => {
      const months = ym(x.end) - ym(x.start) + 1, r = 16 + months * 1.9;
      const cxp = X(x.feasibility), cyp = Y(x.impact), lbl = x.short || x.title;
      g += `<g class="bub" style="--d:${i * 0.15}s"><circle cx="${cxp}" cy="${cyp}" r="${r}" fill="${x.color}" fill-opacity=".28" stroke="${x.color}" stroke-width="2.5"><title>${esc(x.title)}\nImpact ${x.impact}/10 · Feasibility ${x.feasibility}/10 · ${months} months</title></circle>`;
      g += `<text x="${cxp}" y="${cyp + 4}" text-anchor="middle" style="font-weight:800;fill:var(--text);font-size:12px">0${i + 1}</text></g>`;
      g += `<text class="fadein" x="${cxp}" y="${cyp + r + 16}" text-anchor="middle" style="font-weight:700;fill:var(--text)">${esc(lbl)}</text>`;
    });
    $("#bubSvg").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Impact versus feasibility of research ideas">${g}</svg>`;
  })();

  /* ---------------- Service & awards ---------------- */
  $("#editorial").innerHTML = D.editorialBoards.map((j) => `<li>${esc(j)}<em>★</em></li>`).join("");
  $("#reviews").innerHTML = D.peerReviews.map((p) => `<li>${esc(p.journal)}<em>${p.count}</em></li>`).join("");
  $("#awards").innerHTML = D.awards.map((a) => `<div class="trophy">🏆</div><div><h3>${esc(a.title)}</h3><p>${esc(a.detail)}</p><p><b>“${esc(a.paper)}”</b></p></div>`).join("");

  $("#yr").textContent = new Date().getFullYear();
  $("#upd").textContent = new Date(document.lastModified).toLocaleDateString(undefined, { year: "numeric", month: "long" });

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.classList.contains("stats-border") && !statsShown) showStats();
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  $$(".reveal, .chart").forEach((el) => io.observe(el));

  // Active nav link + progress bar
  const links = $$("#menu a");
  const so = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("section[id]").forEach((s) => so.observe(s));
  const bar = $("#progress");
  addEventListener("scroll", () => {
    const h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + "%";
  }, { passive: true });

  /* ---------------- Click effects ---------------- */
  const sparkBurst = (x, y, n = 14, power = 1, emoji = false) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"); s.className = "spark";
      const col = palette[(Math.random() * palette.length) | 0], size = emoji ? 20 : 5 + Math.random() * 7;
      if (emoji) { s.textContent = ["🧠", "🤖", "🩺", "⚡", "📊", "🧬", "✨"][i % 7]; s.style.fontSize = size + "px"; s.style.background = "none"; }
      else { s.style.width = s.style.height = size + "px"; s.style.background = col; s.style.boxShadow = `0 0 12px ${col}`; }
      s.style.left = x + "px"; s.style.top = y + "px";
      document.body.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = (50 + Math.random() * 90) * power;
      s.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 30}px)) scale(0.1) rotate(${Math.random() * 360}deg)`, opacity: 0 }],
        { duration: 700 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => s.remove();
    }
  };
  const ripple = (x, y, size = 120, col = "#22d3ee", delay = 0) => {
    if (reduce) return;
    const r = document.createElement("span"); r.className = "ripple"; r.style.left = x + "px"; r.style.top = y + "px"; r.style.borderColor = col;
    document.body.appendChild(r);
    r.animate([{ width: "0px", height: "0px", opacity: 0.9 }, { width: size + "px", height: size + "px", opacity: 0 }],
      { duration: 800, delay, easing: "ease-out", fill: "backwards" }).onfinish = () => r.remove();
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest("#photo")) return;
    sparkBurst(e.clientX, e.clientY, 12); ripple(e.clientX, e.clientY, 110, palette[(Math.random() * palette.length) | 0]);
  });

  // Profile photo: click effect
  const photo = $("#photo");
  let clicks = 0;
  photo.addEventListener("click", (e) => {
    const r = photo.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    photo.classList.remove("fire", "spin"); void photo.offsetWidth;
    photo.classList.add("fire", "spin");
    clicks++;
    sparkBurst(x, y, 36, 2.2); sparkBurst(x, y, 10, 2.6, true);
    ["#8b5cf6", "#22d3ee", "#f472b6", "#fbbf24"].forEach((c, i) => ripple(x, y, 460 + i * 60, c, i * 110));
    setTimeout(() => photo.classList.remove("spin"), 1000);
    if (clicks % 5 === 0) sparkBurst(x, y, 60, 3.2);
  });
  // 3D tilt
  const wrap = photo;
  wrap.addEventListener("mousemove", (e) => {
    if (photo.classList.contains("spin")) return;
    const r = photo.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    photo.style.transform = `rotateY(${px * 22}deg) rotateX(${-py * 22}deg)`;
  });
  wrap.addEventListener("mouseleave", () => (photo.style.transform = ""));

  // Cursor glow
  const glow = $("#glow");
  addEventListener("pointermove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });

  // Download button feedback
  $("#cvbtn").addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); sparkBurst(r.left + r.width / 2, r.top + r.height / 2, 24, 1.6); });


  /* ---------------- 3D wireframe globe ---------------- */
  (() => {
    const cv = $("#globe"), ctx = cv.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let S = 600, R = 200, cx = 300, cy = 300;
    const resize = () => { S = cv.clientWidth || 600; cv.width = cv.height = S * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); R = S * 0.355; cx = cy = S / 2; };
    resize(); addEventListener("resize", resize);

    const rad = (d) => (d * Math.PI) / 180;
    const sph = (lat, lon) => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
    let ry = 0.6, rx = 0.38, vy = 0.0035, dragging = false, lastX = 0, lastY = 0, t = 0;
    const proj = (p) => {
      const x1 = p[0] * Math.cos(ry) + p[2] * Math.sin(ry), z1 = -p[0] * Math.sin(ry) + p[2] * Math.cos(ry);
      const y2 = p[1] * Math.cos(rx) - z1 * Math.sin(rx), z2 = p[1] * Math.sin(rx) + z1 * Math.cos(rx);
      const k = 1 + 0.14 * z2;
      return { x: cx + x1 * R * k, y: cy - y2 * R * k, z: z2, k };
    };
    const light = () => root.dataset.theme === "light";

    // wireframe lines
    const lines = [];
    for (let lat = -80; lat <= 80; lat += 20) { const l = []; for (let i = 0; i <= 72; i++) l.push(sph(rad(lat), rad((i / 72) * 360))); lines.push(l); }
    for (let lon = 0; lon < 360; lon += 20) { const l = []; for (let i = 0; i <= 48; i++) l.push(sph(rad(-90 + (i / 48) * 180), rad(lon))); lines.push(l); }

    // neural nodes on the surface + links between near neighbours
    const nodes = [];
    for (let i = 0; i < 64; i++) { const u = Math.random() * 2 - 1, a = Math.random() * 6.283, s = Math.sqrt(1 - u * u); nodes.push([s * Math.cos(a), u, s * Math.sin(a)]); }
    const links = [];
    nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i) { const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (d < 0.55) links.push({ i, j, ph: Math.random(), sp: 0.004 + Math.random() * 0.006 }); } }));

    // labelled nodes
    const labels = [
      { t: "AI", lat: 30, lon: 0, c: "#22d3ee" }, { t: "ML", lat: -14, lon: 51, c: "#8b5cf6" },
      { t: "Robotics", lat: 36, lon: 103, c: "#f472b6" }, { t: "Healthcare", lat: -26, lon: 154, c: "#34d399" },
      { t: "Data Science", lat: 20, lon: 206, c: "#fbbf24" }, { t: "Knowledge Engineering", lat: -38, lon: 257, c: "#60a5fa" },
      { t: "IoT", lat: 8, lon: 309, c: "#fb923c" }
    ].map((l) => ({ ...l, p: sph(rad(l.lat), rad(l.lon)), pulse: 0, box: null }));

    // satellites on tilted orbits
    const orbits = [{ tilt: 1.15, r: 1.32, sp: 0.011, ph: 0, c: "#22d3ee" }, { tilt: -0.7, r: 1.48, sp: -0.007, ph: 2, c: "#f472b6" }];
    const orbPt = (o, a) => { const x = Math.cos(a) * o.r, z = Math.sin(a) * o.r; return [x, z * Math.sin(o.tilt), z * Math.cos(o.tilt)]; };

    const pill = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };

    const draw = () => {
      const L = light(); ctx.clearRect(0, 0, S, S);
      // glow + atmosphere
      let g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.5);
      g.addColorStop(0, L ? "rgba(139,92,246,.18)" : "rgba(139,92,246,.30)"); g.addColorStop(0.55, L ? "rgba(34,211,238,.10)" : "rgba(34,211,238,.12)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
      g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R * 1.05);
      g.addColorStop(0, L ? "rgba(139,92,246,.10)" : "rgba(139,92,246,.20)"); g.addColorStop(1, L ? "rgba(34,211,238,.06)" : "rgba(8,145,178,.10)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "rgba(34,211,238,.55)"; ctx.lineWidth = 2; ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, R * 1.0, 0, 6.283); ctx.stroke(); ctx.shadowBlur = 0;

      // back half of orbits
      const drawOrbit = (o, front) => {
        ctx.beginPath(); let started = false;
        for (let i = 0; i <= 120; i++) { const p = proj(orbPt(o, (i / 120) * 6.283)); if ((p.z >= 0) === front) { started ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); started = true; } else started = false; }
        ctx.strokeStyle = o.c + (front ? "99" : "33"); ctx.lineWidth = front ? 1.6 : 1; ctx.stroke();
      };
      orbits.forEach((o) => drawOrbit(o, false));

      // wireframe
      lines.forEach((l, li) => {
        let prev = null;
        for (let i = 0; i < l.length; i++) {
          const p = proj(l[i]);
          if (prev) {
            const z = (p.z + prev.z) / 2, a = 0.14 + 0.62 * Math.max(0, (z + 1) / 2) ** 1.3;
            ctx.strokeStyle = `hsla(${(200 + li * 9 + t * 40) % 360},90%,${L ? 42 : 70}%,${a})`;
            ctx.lineWidth = z > 0 ? 1.4 : 0.7; ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke();
          }
          prev = p;
        }
      });

      // neural links + packets
      const P = nodes.map(proj);
      links.forEach((k) => {
        const a = P[k.i], b = P[k.j], z = (a.z + b.z) / 2; if (z < -0.15) return;
        const al = 0.12 + 0.35 * ((z + 1) / 2);
        ctx.strokeStyle = `rgba(244,114,182,${al})`; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        k.ph = (k.ph + k.sp) % 1; const px = a.x + (b.x - a.x) * k.ph, py = a.y + (b.y - a.y) * k.ph;
        ctx.fillStyle = `rgba(255,255,255,${Math.min(1, al * 2.2)})`; ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(px, py, 1.6, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
      });
      P.forEach((p, i) => { if (p.z < -0.1) return; ctx.fillStyle = `rgba(${L ? "109,40,217" : "167,139,250"},${0.35 + 0.6 * ((p.z + 1) / 2)})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8 + p.z * 1.2, 0, 6.283); ctx.fill(); });

      // front half of orbits + satellites
      orbits.forEach((o) => drawOrbit(o, true));
      orbits.forEach((o) => { o.ph += o.sp; const p = proj(orbPt(o, o.ph)); ctx.fillStyle = o.c; ctx.shadowColor = o.c; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(p.x, p.y, p.z > 0 ? 5 : 3.2, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0; });

      // labels (back-to-front)
      const fs = Math.max(11, S * 0.026);
      ctx.font = `700 ${fs}px Inter, system-ui, sans-serif`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
      labels.map((l) => ({ l, p: proj(l.p) })).sort((a, b) => a.p.z - b.p.z).forEach(({ l, p }) => {
        const front = p.z > -0.05, a = front ? 0.45 + 0.55 * Math.min(1, (p.z + 0.1) * 1.4) : 0.18, sc = 0.8 + 0.3 * ((p.z + 1) / 2);
        l.pulse = Math.max(0, l.pulse - 0.03);
        const wv = (ctx.measureText(l.t).width + fs * 1.6) * sc, hv = fs * 1.9 * sc;
        ctx.globalAlpha = a;
        // beacon
        ctx.fillStyle = l.c; ctx.shadowColor = l.c; ctx.shadowBlur = 20 + l.pulse * 30;
        ctx.beginPath(); ctx.arc(p.x, p.y, (5 + l.pulse * 6) * sc, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
        ctx.strokeStyle = l.c; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, (10 + 6 * Math.sin(t * 4 + l.lon)) * sc + l.pulse * 18, 0, 6.283); ctx.globalAlpha = a * 0.5; ctx.stroke(); ctx.globalAlpha = a;
        // pill
        const bx = p.x - wv / 2, by = p.y - hv - 14 * sc;
        pill(bx, by, wv, hv, hv / 2);
        ctx.fillStyle = L ? "rgba(255,255,255,.92)" : "rgba(10,10,32,.82)"; ctx.fill();
        ctx.strokeStyle = l.c; ctx.lineWidth = 1.6; ctx.shadowColor = l.c; ctx.shadowBlur = front ? 12 : 0; ctx.stroke(); ctx.shadowBlur = 0;
        ctx.fillStyle = L ? "#15153a" : "#fff"; ctx.font = `700 ${fs * sc}px Inter, system-ui, sans-serif`; ctx.fillText(l.t, p.x, by + hv / 2 + 1);
        ctx.font = `700 ${fs}px Inter, system-ui, sans-serif`;
        ctx.globalAlpha = 1;
        l.box = front ? { x: bx, y: by, w: wv, h: hv + 14 * sc + 10, px: p.x, py: p.y } : null;
      });
    };

    let visible = true; new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(cv);
    const loop = () => {
      if (visible && !document.hidden) {
        if (!dragging) { vy += ((reduce ? 0 : 0.0035) - vy) * 0.03; } // ease back to idle spin
        ry += vy; t += 0.004; draw();
      }
      requestAnimationFrame(loop);
    };
    loop();

    // drag to rotate
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * S, y: ((e.clientY - r.top) / r.height) * S }; };
    let moved = 0;
    cv.addEventListener("pointerdown", (e) => { dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => {
      if (dragging) {
        const dx = e.clientX - lastX, dy = e.clientY - lastY; moved += Math.abs(dx) + Math.abs(dy);
        ry += dx * 0.008; vy = dx * 0.0016; rx = Math.max(-0.9, Math.min(0.9, rx + dy * 0.006)); lastX = e.clientX; lastY = e.clientY;
      } else {
        const p = pos(e); cv.style.cursor = labels.some((l) => l.box && p.x > l.box.x && p.x < l.box.x + l.box.w && p.y > l.box.y && p.y < l.box.y + l.box.h) ? "pointer" : "grab";
      }
    });
    const end = () => (dragging = false);
    cv.addEventListener("pointerup", (e) => {
      end(); if (moved > 6) return;
      const p = pos(e), hit = labels.find((l) => l.box && p.x > l.box.x && p.x < l.box.x + l.box.w && p.y > l.box.y && p.y < l.box.y + l.box.h);
      if (hit) { hit.pulse = 1; const r = cv.getBoundingClientRect(); sparkBurst(r.left + (hit.box.px / S) * r.width, r.top + (hit.box.py / S) * r.height, 22, 1.6); }
    });
    cv.addEventListener("pointercancel", end);
  })();

  /* ---------------- Neural-network background ---------------- */
  (() => {
    const cv = $("#net"), ctx = cv.getContext("2d"); let w, h, pts = [], mouse = { x: -999, y: -999 }, dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + "px"; cv.style.height = h + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(95, Math.floor((w * h) / 17000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45, r: 1.2 + Math.random() * 1.8, c: palette[(Math.random() * palette.length) | 0] }));
    };
    resize(); addEventListener("resize", resize);
    addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    let t = 0;
    const loop = () => {
      if (document.hidden) return requestAnimationFrame(loop);
      t += 0.004; ctx.clearRect(0, 0, w, h);
      const light = root.dataset.theme === "light", maxD = 135;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, dm = Math.hypot(dx, dy);
        if (dm < 140) { p.x += (dx / dm) * 1.2; p.y += (dy / dm) * 1.2; }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < maxD) {
            ctx.strokeStyle = `hsla(${(t * 90 + i * 4) % 360},85%,${light ? 45 : 68}%,${(1 - d / maxD) * (light ? 0.35 : 0.45)})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        if (dm < 190) { ctx.strokeStyle = `rgba(34,211,238,${(1 - dm / 190) * 0.6})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
      }
      requestAnimationFrame(loop);
    };
    if (!reduce) loop();
  })();
})();
