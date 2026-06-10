/* =================================================================
   CHAI AI Governance Education Platform — application logic
   Vanilla JS, no build step, runs from file://
   ================================================================= */
(function () {
  "use strict";
  const CHAI = window.CHAI;
  const FW = CHAI.framework;
  const REF = CHAI.reference;
  const MODULES = CHAI.modules;
  const DOMAINS = FW.domains;
  const ALL_CONTROL_IDS = DOMAINS.flatMap((d) => d.controlIds);

  /* ---------------- Icons ---------------- */
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10l9-7 9 7v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 21V12h6v9"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="3.5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="3.5" cy="18" r="1.5" fill="currentColor" stroke="none"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>',
    bookmarkO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowUR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.3 1 2.1h6c0-.8.4-1.6 1-2.1A7 7 0 0012 2z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  };

  /* ---------------- DOM helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  /* ---------------- State store ---------------- */
  const KEY = "chai_gov_v1";
  const DEFAULT = { profile: { name: "", org: "" }, controlsDone: {}, checklist: {}, quiz: {}, notes: {}, saved: [] };
  let S = load();
  function load() {
    try {
      return Object.assign({}, DEFAULT, JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT));
    }
  }
  function save() {
    localStorage.setItem(KEY, JSON.stringify(S));
    renderChrome();
  }

  /* ---------------- Progress computations ---------------- */
  const domainProgress = (d) => {
    const done = d.controlIds.filter((id) => S.controlsDone[id]).length;
    return { done, total: d.controlIds.length, pct: d.controlIds.length ? Math.round((done / d.controlIds.length) * 100) : 0 };
  };
  const overallProgress = () => {
    const done = ALL_CONTROL_IDS.filter((id) => S.controlsDone[id]).length;
    return { done, total: ALL_CONTROL_IDS.length, pct: Math.round((done / ALL_CONTROL_IDS.length) * 100) };
  };
  const checklistProgress = (m) => {
    const done = m.checklist.filter((c) => S.checklist[c.id]).length;
    return { done, total: m.checklist.length, pct: m.checklist.length ? Math.round((done / m.checklist.length) * 100) : 0 };
  };

  /* ---------------- Toasts ---------------- */
  function toast(msg, icon) {
    const wrap = $("#toasts");
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = (icon || I.check) + "<span>" + esc(msg) + "</span>";
    wrap.appendChild(t);
    setTimeout(() => {
      t.style.transition = "opacity .3s, transform .3s";
      t.style.opacity = "0";
      t.style.transform = "translateY(10px)";
      setTimeout(() => t.remove(), 320);
    }, 2600);
  }

  /* ---------------- Modal ---------------- */
  function modal(html, opts) {
    opts = opts || {};
    const root = $("#modal-root");
    root.innerHTML =
      '<div class="modal-overlay" id="ov"><div class="modal" style="position:relative">' +
      '<button class="modal__close" id="mclose">&times;</button>' + html + "</div></div>";
    const close = () => (root.innerHTML = "");
    $("#mclose").onclick = close;
    $("#ov").onclick = (e) => {
      if (e.target.id === "ov") close();
    };
    if (opts.onMount) opts.onMount(root, close);
    return close;
  }

  /* ---------------- Saved / bookmarks ---------------- */
  function isSaved(id) {
    return S.saved.some((x) => x.id === id);
  }
  function toggleSave(item) {
    const i = S.saved.findIndex((x) => x.id === item.id);
    if (i >= 0) {
      S.saved.splice(i, 1);
      toast("Removed from Saved", I.bookmarkO);
    } else {
      S.saved.unshift(Object.assign({ ts: Date.now() }, item));
      toast("Saved for later", I.bookmark);
    }
    save();
    rerenderSaveButtons();
  }
  function rerenderSaveButtons() {
    document.querySelectorAll("[data-save]").forEach((b) => {
      const on = isSaved(b.getAttribute("data-save"));
      b.classList.toggle("saved", on);
      b.innerHTML = on ? I.bookmark : I.bookmarkO;
    });
  }

  /* ============================================================
     SIDEBAR + TOPBAR
     ============================================================ */
  function renderSidebar() {
    const route = currentRoute();
    const navItem = (icon, label, href, active, badge) =>
      `<a class="nav-item ${active ? "active" : ""}" href="${href}">${icon}<span>${label}</span>${
        badge != null ? `<span class="nav-item__badge">${badge}</span>` : ""
      }</a>`;

    const domainLink = (d) => {
      const p = domainProgress(d);
      const active = route.name === "domain" && route.id === d.id;
      const done = p.pct === 100;
      return `<a class="nav-item ${active ? "active" : ""} ${done ? "done" : ""}" href="#/domain/${d.id}">
        <span class="nav-item__code">${esc(d.code)}</span>
        <span style="flex:1;min-width:0">${esc(d.title)}</span>
        ${done ? '<span class="check">' + I.check + "</span>" : `<span class="nav-item__badge">${p.done}/${p.total}</span>`}
      </a>`;
    };

    const core = DOMAINS.filter((d) => d.type === "domain");
    const subs = DOMAINS.filter((d) => d.type === "subdomain");
    const ov = overallProgress();
    const savedCount = S.saved.length;

    $("#sidebar").innerHTML = `
      <div class="sidebar__brand">
        <div class="brand-mark">${"<span></span>".repeat(9)}</div>
        <div class="brand-name">CHAI Governance<small>AI Education Platform</small></div>
      </div>
      <div class="sidebar__scroll">
        <div class="nav-group">
          ${navItem(I.home, "Home", "#/", route.name === "home")}
          ${navItem(I.layers, "Framework Overview", "#/framework", route.name === "framework")}
        </div>
        <div class="nav-group">
          <div class="nav-group__label">Core Domains</div>
          ${core.map(domainLink).join("")}
        </div>
        <div class="nav-group">
          <div class="nav-group__label">Domain 4 · Organizational Processes</div>
          ${subs.map(domainLink).join("")}
        </div>
        <div class="nav-group">
          <div class="nav-group__label">Reference & Tools</div>
          ${navItem(I.list, "Controls Library", "#/controls", route.name === "controls", 40)}
          ${navItem(I.book, "Glossary", "#/glossary", route.name === "glossary")}
          ${navItem(I.info, "Methodology", "#/methodology", route.name === "methodology")}
          ${navItem(I.user, "My Workspace", "#/workspace", route.name === "workspace", savedCount || null)}
        </div>
      </div>
      <div class="sidebar__foot">
        <div class="org">
          <span class="av">${esc(initials())}</span>
          <span>${esc(S.profile.org || "Set up your organization")}</span>
        </div>
        <div style="margin-top:8px">${ov.done} of ${ov.total} controls complete · CC BY-NC-ND 4.0</div>
      </div>`;
  }

  function initials() {
    const o = S.profile.org || S.profile.name || "AI";
    return o.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "AI";
  }

  function ring(pct, size) {
    const r = (size - 6) / 2,
      c = 2 * Math.PI * r,
      off = c * (1 - pct / 100);
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle class="track" cx="${size / 2}" cy="${size / 2}" r="${r}"/>
      <circle class="fill" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg>`;
  }

  function renderTopbar() {
    const route = currentRoute();
    const ov = overallProgress();
    let crumb = "Home";
    if (route.name === "domain" && MODULES[route.id]) crumb = `<b>${esc(MODULES[route.id].fullTitle)}</b>`;
    else if (route.name === "controls") crumb = "<b>Controls Library</b>";
    else if (route.name === "glossary") crumb = "<b>Glossary</b>";
    else if (route.name === "methodology") crumb = "<b>Methodology</b>";
    else if (route.name === "workspace") crumb = "<b>My Workspace</b>";
    else if (route.name === "framework") crumb = "<b>Framework Overview</b>";

    $("#topbar").innerHTML = `
      <button class="menu-btn" id="menuBtn">${I.menu}</button>
      <div class="crumb">CHAI Governance ${route.name !== "home" ? "› " + crumb : ""}</div>
      <div class="topbar__spacer"></div>
      <label class="search">${I.search}<input id="globalSearch" placeholder="Search controls, terms…" autocomplete="off"/></label>
      <button class="tb-btn" id="shareBtn">${I.share}<span>Share</span></button>
      <button class="tb-btn primary" id="exportBtn">${I.download}<span>Export</span></button>
      <a class="progress-ring" href="#/workspace" title="Your progress" style="text-decoration:none">
        ${ring(ov.pct, 34)}
        <span class="ring-label"><b>${ov.pct}%</b>complete</span>
      </a>`;

    $("#menuBtn").onclick = () => $("#sidebar").classList.toggle("open");
    $("#shareBtn").onclick = openShareModal;
    $("#exportBtn").onclick = openExportModal;
    const gs = $("#globalSearch");
    gs.onkeydown = (e) => {
      if (e.key === "Enter" && gs.value.trim()) location.hash = "#/controls?q=" + encodeURIComponent(gs.value.trim());
    };
  }

  function renderChrome() {
    renderSidebar();
    renderTopbar();
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function currentRoute() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, query] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    const q = {};
    (query || "").split("&").forEach((kv) => {
      if (!kv) return;
      const [k, v] = kv.split("=");
      q[k] = decodeURIComponent(v || "");
    });
    if (!parts.length) return { name: "home", q };
    if (parts[0] === "domain") return { name: "domain", id: parts[1], tab: parts[2] || "overview", q };
    return { name: parts[0], q };
  }

  function route() {
    const r = currentRoute();
    renderChrome();
    const v = $("#view");
    v.classList.remove("view-enter");
    void v.offsetWidth;
    v.classList.add("view-enter");
    $("#sidebar").classList.remove("open");
    window.scrollTo(0, 0);

    if (r.name === "home") viewHome(v);
    else if (r.name === "framework") viewFramework(v);
    else if (r.name === "domain") viewModule(v, r);
    else if (r.name === "controls") viewControls(v, r);
    else if (r.name === "glossary") viewGlossary(v);
    else if (r.name === "methodology") viewMethodology(v);
    else if (r.name === "workspace") viewWorkspace(v);
    else viewHome(v);
    rerenderSaveButtons();
  }

  /* ============================================================
     VIEW: HOME / DASHBOARD
     ============================================================ */
  function viewHome(v) {
    const ov = overallProgress();
    const next = DOMAINS.find((d) => domainProgress(d).pct < 100) || DOMAINS[0];
    const gridPattern = patternSVG();
    v.innerHTML = `
      <section class="hero">
        <div class="hero__pattern">${gridPattern}</div>
        <div class="hero__glow"></div>
        <div class="hero__content">
          <div class="section-eyebrow" style="color:#9ED4E5">CHAI AI Governance Playbooks · Version 1.0</div>
          <h1 style="margin-top:12px">Guiding <span class="display-title" style="font-style:italic">responsible</span> AI adoption in healthcare</h1>
          <p>${esc(FW.meta.whyText)}</p>
          <div class="hero__cta">
            <a class="btn btn--light" href="#/domain/${next.id}">${I.arrow}Continue: ${esc(next.title)}</a>
            <a class="btn btn--ghost" href="#/framework">Explore the framework</a>
          </div>
          <div class="hero__stats">
            <div class="hero__stat"><b>4</b><span>Core domains</span></div>
            <div class="hero__stat"><b>8</b><span>Playbooks</span></div>
            <div class="hero__stat"><b>40</b><span>Baseline controls</span></div>
            <div class="hero__stat"><b>150+</b><span>Contributing orgs</span></div>
          </div>
        </div>
      </section>

      <div class="kpis">
        <div class="kpi"><b>${ov.pct}%</b><span>Overall completion · ${ov.done}/${ov.total} controls</span></div>
        <div class="kpi"><b>${totalChecklistDone()}</b><span>Checklist items completed</span></div>
        <div class="kpi"><b>${quizzesTaken()}</b><span>Knowledge checks taken</span></div>
        <div class="kpi"><b>${S.saved.length}</b><span>Items saved for later</span></div>
      </div>

      <div class="section-head">
        <div><div class="section-eyebrow">The Framework</div><h2 class="h-l">Eight governance playbooks</h2></div>
        <a class="btn btn--outline" href="#/controls">${I.list}All 40 controls</a>
      </div>
      <div class="grid-cards">${DOMAINS.map(cardHTML).join("")}</div>

      <div class="section-head" style="margin-top:38px">
        <div><div class="section-eyebrow">Get oriented</div><h2 class="h-l">How to use this platform</h2></div>
      </div>
      <div class="grid-cards">
        ${howCard(I.layers, "Work through playbooks", "Each domain is a self-paced module: read the guidance, mark controls complete, and watch your progress build.")}
        ${howCard(I.check, "Use the checklists", "Every playbook includes an actionable implementation checklist your team can work through and track.")}
        ${howCard(I.target, "Test your knowledge", "Short, grounded knowledge checks reinforce the key ideas from each playbook.")}
        ${howCard(I.share, "Share & export", "Save items for later, invite teammates, and export your responses as a PDF or JSON to share across your organization.")}
      </div>

      <div class="card" style="margin-top:34px;display:flex;gap:18px;align-items:flex-start;background:linear-gradient(110deg,#F7FAFB,#fff)">
        <div style="color:var(--c-med-blue);flex:0 0 auto">${I.shield}</div>
        <div>
          <h3 class="h-m">A voluntary, educational resource</h3>
          <p class="muted" style="font-size:14px;margin-top:6px">These playbooks present baseline operational controls consensus-defined by healthcare delivery organizations as "must-haves" for health AI governance. Implementation guidance is recommendation-based and should be adapted to your organization's goals, resources, and maturity. This platform does not establish a standard of care or constitute legal advice.</p>
        </div>
      </div>`;
    bindCards(v);
  }

  function totalChecklistDone() {
    return Object.values(MODULES).reduce((n, m) => n + m.checklist.filter((c) => S.checklist[c.id]).length, 0);
  }
  function quizzesTaken() {
    return Object.keys(S.quiz).length;
  }

  function howCard(icon, title, body) {
    return `<div class="dcard" style="cursor:default;min-height:0">
      <div style="width:40px;height:40px;border-radius:11px;background:var(--c-light-gray);color:var(--c-med-blue);display:grid;place-items:center;margin-bottom:13px">${icon}</div>
      <h3 style="font-size:16.5px">${esc(title)}</h3><p>${esc(body)}</p></div>`;
  }

  function cardHTML(d) {
    const p = domainProgress(d);
    const m = MODULES[d.id];
    return `<button class="dcard" data-go="#/domain/${d.id}">
      <div class="dcard__accent" style="background:${d.color}"></div>
      <div class="dcard__top">
        <span class="dcard__code" style="background:${d.color};color:${idealText(d.color)}">${esc(d.code)}</span>
        <span class="dcard__chip">${d.type === "domain" ? "Domain" : "Subdomain"} · ${p.total} control${p.total > 1 ? "s" : ""}</span>
      </div>
      <h3>${esc(d.title)}</h3>
      <p>${esc(d.short)}</p>
      <div class="dcard__foot">
        <div class="mini-bar"><i style="width:${p.pct}%;background:${d.color}"></i></div>
        <small>${p.pct}%</small>
      </div>
    </button>`;
  }
  function bindCards(v) {
    v.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => (location.hash = b.getAttribute("data-go"))));
  }

  function patternSVG() {
    // grid-of-squares motif riffing on the CHAI logo
    let cells = "";
    const cols = 30,
      rows = 9;
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const on = (x * 7 + y * 13) % 5 === 0 || (x + y) % 9 === 0;
        if (on) cells += `<rect x="${x * 26}" y="${y * 26}" width="16" height="16" rx="3" fill="#9ED4E5" opacity="${0.12 + ((x * y) % 4) * 0.06}"/>`;
      }
    return `<svg width="100%" height="100%" viewBox="0 0 ${cols * 26} ${rows * 26}" preserveAspectRatio="xMidYMid slice">${cells}</svg>`;
  }

  /* ============================================================
     VIEW: FRAMEWORK OVERVIEW
     ============================================================ */
  function viewFramework(v) {
    v.innerHTML = `
      <h1 class="page-title">The CHAI AI Governance Framework</h1>
      <p class="lead" style="margin-top:10px;max-width:760px">${esc(FW.meta.frameworkText)}</p>
      <div class="card" style="margin-top:22px;display:flex;gap:14px;align-items:flex-start">
        <div style="color:var(--c-med-blue);flex:0 0 auto">${I.info}</div>
        <p style="font-size:14.5px;color:var(--ink-soft)"><b>Based on ${esc(FW.meta.basedOn)}.</b> The framework was adapted to healthcare delivery organizations to account for sector-specific considerations.</p>
      </div>

      <h2 class="h-l" style="margin:34px 0 8px">How to use the playbooks</h2>
      <div class="grid-cards">
        ${FW.howToUse.map((t, i) => `<div class="dcard" style="cursor:default;min-height:0"><div class="glance__num">${i + 1}</div><p style="margin-top:8px;color:var(--ink-soft);font-size:14px">${esc(t)}</p></div>`).join("")}
      </div>

      <h2 class="h-l" style="margin:34px 0 8px">Four domains, eight playbooks</h2>
      <div class="grid-cards">${DOMAINS.map(cardHTML).join("")}</div>

      <div class="card" style="margin-top:30px">
        <div class="section-eyebrow">Source</div>
        <h3 class="h-m" style="margin:4px 0 8px">${esc(FW.meta.source)}</h3>
        <p class="muted" style="font-size:14px">This platform repurposes the CHAI AI Governance Playbooks into an interactive learning experience. ${esc(FW.meta.license)}. All content is drawn from the source playbooks. See <a href="#/methodology">Methodology</a> for how the framework was developed and <a href="#/glossary">Glossary</a> for key terms.</p>
      </div>`;
    bindCards(v);
  }

  /* ============================================================
     VIEW: MODULE (a domain/subdomain playbook)
     ============================================================ */
  const TABS = [
    ["overview", "Overview"],
    ["controls", "Controls & Guidance"],
    ["examples", "Examples"],
    ["checklist", "Checklist"],
    ["quiz", "Knowledge Check"],
    ["notes", "My Notes"],
  ];

  function viewModule(v, r) {
    const m = MODULES[r.id];
    const d = DOMAINS.find((x) => x.id === r.id);
    if (!m || !d) {
      v.innerHTML = `<div class="empty">${I.info}<p>Module not found.</p><a class="btn btn--solid" href="#/">Back home</a></div>`;
      return;
    }
    const p = domainProgress(d);
    const cp = checklistProgress(m);
    const saved = isSaved(m.id);
    const tab = r.tab;

    const tabHTML = TABS.map((t) => {
      let badge = "";
      if (t[0] === "controls") badge = `<span class="pill">${m.controls.length}</span>`;
      if (t[0] === "examples" && m.examples.length) badge = `<span class="pill">${m.examples.length}</span>`;
      if (t[0] === "checklist") badge = `<span class="pill">${cp.done}/${cp.total}</span>`;
      if (t[0] === "quiz") badge = `<span class="pill">${m.quiz.length}</span>`;
      return `<button class="tab ${tab === t[0] ? "active" : ""}" data-tab="${t[0]}">${t[1]}${badge}</button>`;
    }).join("");

    v.innerHTML = `
      <section class="module-hero" style="background:${heroBg(d.color)}">
        <div class="module-hero__pattern">${patternSVG()}</div>
        <div class="eyebrow">${d.type === "domain" ? "Domain " + d.code : "Subdomain " + d.code + " · Organizational Processes"}</div>
        <h1>${esc(m.title)}</h1>
        <p>${esc(m.summary || d.short)}</p>
        <div class="module-hero__meta">
          <span>${I.target} ${p.total} baseline control${p.total > 1 ? "s" : ""}</span>
          <span>${I.clock} ~${m.estimatedMinutes || 20} min read</span>
          <span>${I.check} ${p.done}/${p.total} complete</span>
          <button class="bk ${saved ? "saved" : ""}" data-save="${m.id}" title="Save for later" style="color:#fff">${saved ? I.bookmark : I.bookmarkO}</button>
        </div>
      </section>

      <div class="tabs">${tabHTML}</div>
      <div id="tabContent"></div>`;

    v.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => (location.hash = `#/domain/${m.id}/${b.getAttribute("data-tab")}`)));
    v.querySelector("[data-save]").onclick = () =>
      toggleSave({ kind: "module", id: m.id, label: m.fullTitle, route: "#/domain/" + m.id });

    const tc = $("#tabContent");
    if (tab === "overview") tabOverview(tc, m, d);
    else if (tab === "controls") tabControls(tc, m, d);
    else if (tab === "examples") tabExamples(tc, m, d);
    else if (tab === "checklist") tabChecklist(tc, m, d);
    else if (tab === "quiz") tabQuiz(tc, m, d);
    else if (tab === "notes") tabNotes(tc, m, d);
    rerenderSaveButtons();
  }

  function shade(hex) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255,
      g = (n >> 8) & 255,
      b = n & 255;
    r = Math.max(0, r - 40);
    g = Math.max(0, g - 30);
    b = Math.min(255, b + 20);
    return `rgb(${r},${g},${b})`;
  }
  function rgbOf(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixHex(hex, target, t) {
    const a = rgbOf(hex),
      b = rgbOf(target);
    const m = a.map((v, i) => Math.round(v * (1 - t) + b[i] * t));
    return `rgb(${m[0]},${m[1]},${m[2]})`;
  }
  // Always-dark, pillar-tinted gradient so white hero text stays readable for every pillar color
  function heroBg(hex) {
    return `linear-gradient(135deg, ${mixHex(hex, "#001A28", 0.6)} 0%, ${mixHex(hex, "#003E56", 0.6)} 100%)`;
  }
  // pick black or white text for a solid swatch by perceived luminance
  function idealText(hex) {
    const [r, g, b] = rgbOf(hex);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.62 ? "#1C2B33" : "#ffffff";
  }

  function tabOverview(tc, m, d) {
    const glance = (m.atAGlance || []).map((g, i) => `<div class="glance__item"><div class="glance__num">${i + 1}</div><p>${esc(g)}</p></div>`).join("");
    const takeaways = (m.keyTakeaways || []).map((t) => `<li style="margin-bottom:9px;display:flex;gap:10px"><span style="color:${d.color};flex:0 0 auto;margin-top:3px">${I.check}</span><span style="color:var(--ink-soft)">${esc(t)}</span></li>`).join("");
    tc.innerHTML = `
      ${glance ? `<div class="panel-block"><div class="h-s" style="margin-bottom:12px">At a glance</div><div class="glance">${glance}</div></div>` : ""}
      <div class="panel-block prose"><div class="h-s" style="margin-bottom:10px">About this playbook</div><p style="font-size:16px">${esc(m.overview)}</p></div>
      <div class="panel-block">
        <div class="h-s" style="margin-bottom:10px">Baseline operational controls</div>
        <div class="checklist-wrap">
          ${m.controls.map((c) => `<div class="check-row" style="cursor:pointer" onclick="location.hash='#/domain/${m.id}/controls'">
              <span class="check-box ${S.controlsDone[c.id] ? "checked" : ""}">${S.controlsDone[c.id] ? I.check : ""}</span>
              <div><div class="check-row__text" style="text-decoration:none;color:var(--ink)"><b style="color:${d.color}">${esc(c.id)}</b> &nbsp;${esc(c.title)}</div></div>
            </div>`).join("")}
        </div>
      </div>
      ${takeaways ? `<div class="card" style="background:linear-gradient(110deg,#F7FAFB,#fff)"><h3 class="h-m" style="margin-bottom:14px">${I.bulb} Key takeaways</h3><ul style="list-style:none">${takeaways}</ul></div>` : ""}
      <div style="margin-top:24px;display:flex;gap:10px"><a class="btn btn--solid" href="#/domain/${m.id}/controls">${I.arrow}Start with the controls</a></div>`;
  }

  function tabControls(tc, m, d) {
    tc.innerHTML = m.controls.map((c) => controlHTML(c, d, m)).join("");
    tc.querySelectorAll(".control").forEach((el) => {
      const id = el.getAttribute("data-cid");
      el.querySelector(".control__head").onclick = (e) => {
        if (e.target.closest(".control__check")) return;
        el.classList.toggle("open");
      };
      el.querySelector(".control__check").onclick = () => {
        S.controlsDone[id] = !S.controlsDone[id];
        save();
        const cb = el.querySelector(".control__check");
        cb.classList.toggle("checked", !!S.controlsDone[id]);
        cb.innerHTML = S.controlsDone[id] ? I.check : "";
        toast(S.controlsDone[id] ? `Control ${id} marked complete` : `Control ${id} reopened`);
      };
    });
  }

  function controlHTML(c, d, m) {
    const saved = isSaved("ctrl:" + c.id);
    const guidance = (c.guidance || []).map((g) => {
      const steps = (g.steps || []).length ? `<ul>${g.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : "";
      return `<div class="guidance">
        ${g.heading ? `<h5>${esc(g.heading)}</h5>` : ""}
        ${g.body ? `<p>${esc(g.body)}</p>` : ""}
        ${steps}
        ${g.action ? `<div class="tag-line action"><b>ACTION</b><span>${esc(g.action)}</span></div>` : ""}
        ${g.artifact ? `<div class="tag-line artifact"><b>ARTIFACT</b><span>${esc(g.artifact)}</span></div>` : ""}
      </div>`;
    }).join("");
    const notes = (c.notes || []).map((n) => `<div class="note"><div class="note__title">${I.bulb}${esc(n.title)}</div><p>${esc(n.body)}</p></div>`).join("");
    const resources = (c.resources || []).length
      ? `<div class="control__section-label">Key tools & resources</div><div class="resources">${c.resources
          .map((r) => `<span class="resource-link">${I.file}<span>${esc(r.label || r)}</span>${r.detail ? `<small>${esc(r.detail)}</small>` : ""}</span>`)
          .join("")}</div>`
      : "";
    return `<div class="control" data-cid="${esc(c.id)}">
      <div class="control__head">
        <div style="flex:0 0 auto">
          <span class="control__badge" style="background:${d.color};color:${idealText(d.color)}">${esc(c.id)}</span>
          <div class="control__must">Baseline</div>
        </div>
        <div class="control__title">${esc(c.title)}</div>
        <button class="control__check ${S.controlsDone[c.id] ? "checked" : ""}" title="Mark complete">${S.controlsDone[c.id] ? I.check : ""}</button>
        <span class="control__toggle">${I.chevron}</span>
      </div>
      <div class="control__body">
        ${c.whatItMeans ? `<div class="control__section-label">What this means</div><p style="color:var(--ink-soft);font-size:14.5px">${esc(c.whatItMeans)}</p>` : ""}
        ${guidance ? `<div class="control__section-label">Implementation guidance</div>${guidance}` : ""}
        ${notes}
        ${resources}
      </div>
    </div>`;
  }

  function tabExamples(tc, m, d) {
    if (!m.examples.length) {
      tc.innerHTML = `<div class="empty">${I.bulb}<p>No standalone examples are surfaced for this playbook. See the Controls & Guidance tab for embedded notes and recommended practices.</p></div>`;
      return;
    }
    tc.innerHTML =
      `<p class="muted" style="margin-bottom:16px">Real-world practices and illustrative examples surfaced from the playbook. These are educational and illustrative only — not endorsements.</p>` +
      m.examples
        .map(
          (ex) => `<div class="example-card">
        <div class="example-card__head"><div class="example-card__icon" style="background:${hexA(d.color, 0.18)};color:${shade(d.color)}">${I.spark}</div><h4>${esc(ex.title)}</h4></div>
        <div class="example-card__body prose">${paras(ex.body)}</div>
      </div>`
        )
        .join("") +
      (m.challenges && m.challenges.length ? challengeTable(m.challenges) : "");
  }

  function challengeTable(rows) {
    return `<h3 class="h-m" style="margin:28px 0 12px">${I.flag} Common challenges & mitigations</h3>
      <table class="ctable"><thead><tr><th>Challenge / gap</th><th>Details</th><th>Mitigation</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${esc(r.challenge)}</td><td>${esc(r.details)}</td><td class="mit">${esc(r.mitigation)}</td></tr>`).join("")}</tbody></table>`;
  }

  function paras(text) {
    return String(text || "")
      .split(/\n{2,}|•/)
      .filter((s) => s.trim())
      .map((s) => `<p>${esc(s.trim())}</p>`)
      .join("");
  }

  /* ---------------- Checklist tab ---------------- */
  function tabChecklist(tc, m, d) {
    const cp = checklistProgress(m);
    tc.innerHTML = `
      <div class="checklist-progress">
        ${ring(cp.pct, 46)}
        <div style="flex:1"><div style="font-weight:600;font-size:16px">${cp.done} of ${cp.total} steps complete</div>
        <div class="muted" style="font-size:13px">Implementation checklist for ${esc(m.title)}</div></div>
        <button class="btn btn--outline" id="ckExport">${I.download}Export checklist</button>
      </div>
      <div class="checklist-wrap" id="ckList">
        ${m.checklist.map((c) => checkRowHTML(c, d)).join("")}
      </div>`;
    tc.querySelectorAll(".check-row").forEach((row) => {
      row.onclick = () => {
        const id = row.getAttribute("data-ck");
        S.checklist[id] = !S.checklist[id];
        save();
        row.classList.toggle("checked", !!S.checklist[id]);
        const bx = row.querySelector(".check-box");
        bx.classList.toggle("checked", !!S.checklist[id]);
        bx.innerHTML = S.checklist[id] ? I.check : "";
        // update progress ring
        const np = checklistProgress(m);
        const f = tc.querySelector(".ring .fill");
        const c = 2 * Math.PI * 20;
        f.setAttribute("stroke-dashoffset", c * (1 - np.pct / 100));
        tc.querySelector(".checklist-progress div div").textContent = `${np.done} of ${np.total} steps complete`;
      };
    });
    $("#ckExport").onclick = () => exportChecklist(m);
  }
  function checkRowHTML(c, d) {
    const on = !!S.checklist[c.id];
    return `<div class="check-row ${on ? "checked" : ""}" data-ck="${esc(c.id)}">
      <span class="check-box ${on ? "checked" : ""}">${on ? I.check : ""}</span>
      <div><div class="check-row__text">${esc(c.text)}</div>${c.control ? `<div class="check-row__ctrl">Control ${esc(c.control)}</div>` : ""}</div>
    </div>`;
  }

  /* ---------------- Quiz tab ---------------- */
  function tabQuiz(tc, m, d) {
    const prev = S.quiz[m.id];
    tc.innerHTML = `<div id="quizMount"></div>`;
    const mount = $("#quizMount");
    renderQuizStart(mount, m, d, prev);
  }
  function renderQuizStart(mount, m, d, prev) {
    mount.innerHTML = `<div class="quiz-card" style="text-align:center">
      <div style="width:60px;height:60px;border-radius:16px;background:${hexA(d.color, 0.15)};color:${d.color};display:grid;place-items:center;margin:0 auto 16px">${I.target}</div>
      <h2 class="h-l">Knowledge Check</h2>
      <p class="muted" style="max-width:440px;margin:10px auto 0">${m.quiz.length} questions on ${esc(m.title)}. Answer to see instant explanations grounded in the playbook.</p>
      ${prev ? `<div style="margin:18px auto 0;display:inline-flex;gap:8px;align-items:center;background:var(--c-light-gray);padding:8px 16px;border-radius:30px;font-size:13.5px"><b>Best score: ${Math.round(prev.best * 100)}%</b> · last taken ${timeAgo(prev.ts)}</div>` : ""}
      <div style="margin-top:24px"><button class="btn btn--solid" id="startQuiz">${prev ? "Retake quiz" : "Start quiz"} ${I.arrow}</button></div>
    </div>`;
    $("#startQuiz").onclick = () => runQuiz(mount, m, d);
  }
  function runQuiz(mount, m, d) {
    let i = 0,
      correct = 0,
      answered = false;
    const answers = [];
    function draw() {
      const q = m.quiz[i];
      answered = false;
      mount.innerHTML = `<div class="quiz-card">
        <div class="quiz-progress-bar"><i style="width:${(i / m.quiz.length) * 100}%"></i></div>
        <div class="quiz-qnum">Question ${i + 1} of ${m.quiz.length}</div>
        <div class="quiz-q">${esc(q.q)}</div>
        <div id="opts">${q.options.map((o, k) => `<button class="quiz-opt" data-k="${k}"><span class="quiz-opt__key">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>
        <div class="quiz-explain" id="explain"><b>Explanation.</b> ${esc(q.explanation || "")}</div>
        <div class="quiz-nav"><span class="muted" style="font-size:13px">Score: ${correct}/${i + (answered ? 1 : 0)}</span><button class="btn btn--solid" id="nextBtn" style="display:none">${i + 1 < m.quiz.length ? "Next question" : "See results"} ${I.arrow}</button></div>
      </div>`;
      mount.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const k = +btn.getAttribute("data-k");
          answers[i] = k;
          const right = q.answer;
          if (k === right) correct++;
          mount.querySelectorAll(".quiz-opt").forEach((b, bi) => {
            b.disabled = true;
            if (bi === right) b.classList.add("correct");
            if (bi === k && k !== right) b.classList.add("wrong");
          });
          $("#explain").classList.add("show");
          $("#nextBtn").style.display = "inline-flex";
          mount.querySelector(".quiz-nav .muted").textContent = `Score: ${correct}/${i + 1}`;
        };
      });
      const nb = $("#nextBtn");
      if (nb)
        nb.onclick = () => {
          i++;
          if (i < m.quiz.length) draw();
          else finish();
        };
    }
    function finish() {
      const score = correct / m.quiz.length;
      const prev = S.quiz[m.id];
      S.quiz[m.id] = { best: Math.max(score, prev ? prev.best : 0), last: score, ts: Date.now(), answers };
      save();
      const pct = Math.round(score * 100);
      const msg = pct >= 80 ? "Excellent — you've got this." : pct >= 60 ? "Good work. Review the misses below." : "Worth another pass through the playbook.";
      const c = 2 * Math.PI * 66;
      mount.innerHTML = `<div class="quiz-card quiz-result">
        <h2 class="h-l">Knowledge check complete</h2>
        <div class="quiz-score-ring">
          <svg width="150" height="150"><circle cx="75" cy="75" r="66" fill="none" stroke="var(--ring-track)" stroke-width="9"/><circle cx="75" cy="75" r="66" fill="none" stroke="${pct >= 60 ? "var(--c-green)" : "var(--c-orange)"}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - score)}"/></svg>
          <div class="val">${pct}%</div>
        </div>
        <p style="font-size:17px;font-weight:500">${correct} of ${m.quiz.length} correct</p>
        <p class="muted" style="margin-top:4px">${msg}</p>
        <div style="margin-top:22px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn--solid" id="retake">Retake</button>
          <a class="btn btn--outline" href="#/domain/${m.id}/controls">Review controls</a>
          <a class="btn btn--outline" href="#/domain/${nextDomainId(m.id)}">Next playbook ${I.arrow}</a>
        </div>
      </div>`;
      $("#retake").onclick = () => runQuiz(mount, m, d);
      toast(`Quiz complete — ${pct}%`, I.target);
    }
    draw();
  }
  function nextDomainId(id) {
    const i = DOMAINS.findIndex((d) => d.id === id);
    return DOMAINS[(i + 1) % DOMAINS.length].id;
  }

  /* ---------------- Notes tab ---------------- */
  function tabNotes(tc, m, d) {
    tc.innerHTML = `
      <div class="card">
        <h3 class="h-m">Your notes on ${esc(m.title)}</h3>
        <p class="muted" style="font-size:13.5px;margin:4px 0 14px">Private to this browser. Notes are included when you export your responses.</p>
        <div class="field"><textarea id="noteArea" rows="12" placeholder="Capture decisions, owners, open questions, and how your organization will implement these controls…">${esc(S.notes[m.id] || "")}</textarea></div>
        <div style="display:flex;gap:10px;align-items:center">
          <button class="btn btn--solid" id="saveNote">Save notes</button>
          <span class="muted" id="noteStatus" style="font-size:13px"></span>
        </div>
      </div>`;
    let t;
    const area = $("#noteArea");
    const status = $("#noteStatus");
    const persist = () => {
      S.notes[m.id] = area.value;
      save();
      status.textContent = "Saved ✓";
      setTimeout(() => (status.textContent = ""), 1500);
    };
    $("#saveNote").onclick = persist;
    area.oninput = () => {
      clearTimeout(t);
      status.textContent = "Saving…";
      t = setTimeout(persist, 800);
    };
  }

  /* ============================================================
     VIEW: CONTROLS LIBRARY
     ============================================================ */
  function viewControls(v, r) {
    const q = (r.q.q || "").toLowerCase();
    const rows = [];
    DOMAINS.forEach((d) => {
      const m = MODULES[d.id];
      m.controls.forEach((c) => rows.push({ d, m, c }));
    });
    const filtered = q
      ? rows.filter((x) => (x.c.id + " " + x.c.title + " " + (x.c.whatItMeans || "") + " " + x.d.title).toLowerCase().includes(q))
      : rows;
    v.innerHTML = `
      <h1 class="page-title">Controls Library</h1>
      <p class="lead" style="margin-top:8px">All 40 baseline operational controls across the eight playbooks, consensus-defined by healthcare delivery organizations.</p>
      <label class="search" style="width:100%;max-width:520px;margin:20px 0 8px">${I.search}<input id="libSearch" placeholder="Filter controls by keyword…" value="${esc(r.q.q || "")}"/></label>
      <p class="muted" style="font-size:13px;margin-bottom:18px">${filtered.length} control${filtered.length !== 1 ? "s" : ""}${q ? ` matching “${esc(r.q.q)}”` : ""}</p>
      <div>${filtered.map(libRow).join("") || `<div class="empty">${I.search}<p>No controls match your search.</p></div>`}</div>`;
    const ls = $("#libSearch");
    ls.oninput = () => {
      const val = ls.value;
      const pos = ls.selectionStart;
      location.replace("#/controls?q=" + encodeURIComponent(val));
    };
    ls.focus();
    ls.setSelectionRange(ls.value.length, ls.value.length);
    v.querySelectorAll("[data-libgo]").forEach((el) => (el.onclick = () => (location.hash = el.getAttribute("data-libgo"))));
  }
  function libRow(x) {
    const done = S.controlsDone[x.c.id];
    return `<div class="lib-row" data-libgo="#/domain/${x.d.id}/controls">
      <div class="lib-row__code" style="background:${x.d.color};color:${idealText(x.d.color)}">${esc(x.c.id)}</div>
      <div class="lib-row__text">${esc(x.c.title)}<small>${esc(x.d.fullTitle || x.d.title)}</small></div>
      <div style="display:flex;align-items:center;gap:10px">${done ? `<span class="chip" style="background:${hexA(x.d.color, 0.15)};color:${shade(x.d.color)}">${I.check} Done</span>` : `<span class="chip" style="background:var(--c-light-gray);color:var(--ink-faint)">Baseline</span>`}</div>
    </div>`;
  }

  /* ============================================================
     VIEW: GLOSSARY
     ============================================================ */
  function viewGlossary(v) {
    v.innerHTML = `
      <h1 class="page-title">Glossary & Key Terms</h1>
      <p class="lead" style="margin-top:8px">Definitions used throughout the CHAI AI Governance Playbooks.</p>
      <label class="search gloss-search" style="width:100%;max-width:520px;margin-top:18px">${I.search}<input id="gSearch" placeholder="Search terms…"/></label>
      <div id="glossList" style="margin-top:8px"></div>
      <h2 class="h-l" style="margin:36px 0 6px">How "AI" is defined across frameworks</h2>
      <p class="muted" style="margin-bottom:16px">There is considerable variability in how "Artificial Intelligence" is defined, owing to differing regulatory, risk, and ethics focuses.</p>
      ${REF.aiDefinitions.map((x) => `<div class="gloss-item"><dt>${esc(x.source)}</dt><dd>${esc(x.def)}</dd></div>`).join("")}
      <h2 class="h-l" style="margin:36px 0 12px">Acronyms & abbreviations</h2>
      <div class="grid-cards" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
        ${REF.acronyms.map((a) => `<div class="gloss-item" style="margin:0"><dt style="font-size:14px">${esc(a.a)}</dt><dd style="font-size:13px">${esc(a.t)}</dd></div>`).join("")}
      </div>`;
    const list = $("#glossList");
    const draw = (term) => {
      const t = (term || "").toLowerCase();
      const items = REF.glossary.filter((g) => !t || g.term.toLowerCase().includes(t) || g.def.toLowerCase().includes(t));
      list.innerHTML = items.length
        ? `<dl>${items.map((g) => `<div class="gloss-item"><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join("")}</dl>`
        : `<div class="empty">${I.search}<p>No terms found.</p></div>`;
    };
    draw("");
    $("#gSearch").oninput = (e) => draw(e.target.value);
  }

  /* ============================================================
     VIEW: METHODOLOGY
     ============================================================ */
  function viewMethodology(v) {
    const md = REF.methodology;
    v.innerHTML = `
      <h1 class="page-title">Methodology & Development</h1>
      <p class="lead" style="margin-top:8px;max-width:780px">${esc(md.intro)}</p>
      <div class="kpis" style="margin-top:24px">${md.stats.map((s) => `<div class="kpi"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
      <h2 class="h-l" style="margin:14px 0 12px">Phase 1 — Defining the baseline controls</h2>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${md.phase1.map((p) => `<div class="card" style="display:flex;gap:16px;align-items:flex-start"><div style="color:var(--c-med-blue);flex:0 0 auto;font-family:var(--font-display);font-size:22px;font-weight:600">${esc(p.title.split(".")[0])}</div><div><h3 class="h-m">${esc(p.title.replace(/^\d+\.\s*/, ""))}</h3><p class="muted" style="font-size:14.5px;margin-top:5px">${esc(p.body)}</p></div></div>`).join("")}
      </div>
      <h2 class="h-l" style="margin:30px 0 12px">Workshop participation</h2>
      <table class="ctable"><thead><tr><th>Session</th><th>Registered / Attended</th><th>≤10 solutions</th><th>11+ solutions</th><th>Governance platform</th></tr></thead>
        <tbody>${md.workshops.map((w) => `<tr><td>${esc(w.name)}</td><td>${w.registered} / ${w.attended}</td><td class="mit">${esc(w.low)}</td><td>${esc(w.high)}</td><td>${esc(w.platform)}</td></tr>`).join("")}</tbody></table>
      <h2 class="h-l" style="margin:30px 0 10px">Phase 2 — Building the playbooks</h2>
      <div class="card"><p class="muted" style="font-size:14.5px">${esc(md.phase2)}</p></div>
      <h2 class="h-l" style="margin:30px 0 12px">Contributors</h2>
      <p class="muted" style="margin-bottom:14px">Developed through the contributions of more than 150 organizations. Special recognition to those who opted in to be named:</p>
      <div class="grid-cards" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">
        ${md && REF.contributors.map((c) => `<div class="gloss-item" style="margin:0;font-size:13.5px;color:var(--ink-soft)">${esc(c)}</div>`).join("")}
      </div>`;
  }

  /* ============================================================
     VIEW: WORKSPACE (progress, saved, export)
     ============================================================ */
  function viewWorkspace(v) {
    const ov = overallProgress();
    v.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px">
        <div><h1 class="page-title">My Workspace</h1><p class="lead" style="margin-top:6px">${esc(S.profile.org || "Your organization")}${S.profile.name ? " · " + esc(S.profile.name) : ""}</p></div>
        <div style="display:flex;gap:10px"><button class="btn btn--outline" id="editProfile">${I.user}Edit profile</button><button class="btn btn--solid" id="wsExport">${I.download}Export responses</button></div>
      </div>

      <div class="kpis" style="margin-top:24px">
        <div class="kpi"><b>${ov.pct}%</b><span>Controls complete · ${ov.done}/${ov.total}</span></div>
        <div class="kpi"><b>${totalChecklistDone()}</b><span>Checklist items done</span></div>
        <div class="kpi"><b>${quizzesTaken()}/8</b><span>Knowledge checks taken</span></div>
        <div class="kpi"><b>${avgQuiz()}%</b><span>Average best quiz score</span></div>
      </div>

      <h2 class="h-l" style="margin:14px 0 12px">Progress by playbook</h2>
      <div class="prog-grid">
        ${DOMAINS.map((d) => {
          const p = domainProgress(d);
          const m = MODULES[d.id];
          const cp = checklistProgress(m);
          const qz = S.quiz[d.id];
          return `<a class="prog-card" href="#/domain/${d.id}" style="text-decoration:none;color:inherit;display:block">
            <div class="prog-card__top"><span class="dcard__code" style="background:${d.color};color:${idealText(d.color)}">${esc(d.code)}</span><span class="badge-pct" style="color:${shade(d.color)}">${p.pct}%</span></div>
            <div style="font-weight:600;margin-bottom:8px">${esc(d.title)}</div>
            <div class="mini-bar" style="margin-bottom:10px"><i style="width:${p.pct}%;background:${d.color}"></i></div>
            <div class="muted" style="font-size:12.5px;display:flex;justify-content:space-between"><span>${p.done}/${p.total} controls</span><span>${cp.done}/${cp.total} checklist</span><span>${qz ? Math.round(qz.best * 100) + "% quiz" : "no quiz"}</span></div>
          </a>`;
        }).join("")}
      </div>

      <h2 class="h-l" style="margin:30px 0 12px">Saved for later ${S.saved.length ? `<span class="muted" style="font-size:14px;font-weight:400">(${S.saved.length})</span>` : ""}</h2>
      <div id="savedList"></div>

      <h2 class="h-l" style="margin:30px 0 12px">Share & export</h2>
      <div class="grid-cards">
        ${howCard(I.share, "Invite team members", "Send teammates a link to this platform with a personal note so your organization can work through it together.")}
        ${howCard(I.file, "Export as PDF", "Generate a printable report of your progress, completed controls, checklist status, quiz scores, and notes.")}
        ${howCard(I.code, "Export as JSON", "Download a machine-readable snapshot of all your responses to back up or import on another device.")}
      </div>
      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn--solid" id="wsShare">${I.share}Share / invite</button>
        <button class="btn btn--outline" id="wsPdf">${I.file}Export PDF</button>
        <button class="btn btn--outline" id="wsJson">${I.code}Export JSON</button>
        <button class="btn btn--outline" id="wsImport">${I.download}Import JSON</button>
        <button class="btn btn--outline" id="wsReset" style="margin-left:auto;color:var(--c-red);border-color:#f3c9cb">Reset all data</button>
      </div>`;

    renderSaved();
    $("#editProfile").onclick = openProfileModal;
    $("#wsExport").onclick = openExportModal;
    $("#wsShare").onclick = openShareModal;
    $("#wsPdf").onclick = exportPDF;
    $("#wsJson").onclick = exportJSON;
    $("#wsImport").onclick = importJSON;
    $("#wsReset").onclick = resetData;
  }
  function avgQuiz() {
    const vals = Object.values(S.quiz);
    if (!vals.length) return 0;
    return Math.round((vals.reduce((a, q) => a + q.best, 0) / vals.length) * 100);
  }
  function renderSaved() {
    const list = $("#savedList");
    if (!list) return;
    if (!S.saved.length) {
      list.innerHTML = `<div class="empty">${I.bookmarkO}<p>Nothing saved yet. Use the bookmark icon on any playbook to save it here.</p></div>`;
      return;
    }
    list.innerHTML = S.saved
      .map(
        (s) => `<div class="lib-row" style="cursor:default">
        <div class="lib-row__code" style="background:var(--c-med-blue);font-size:11px">${s.kind === "module" ? "PLAY" : "CTRL"}</div>
        <div class="lib-row__text"><a href="${s.route}">${esc(s.label)}</a><small>Saved ${timeAgo(s.ts)}</small></div>
        <button class="btn btn--outline" data-unsave="${esc(s.id)}">Remove</button>
      </div>`
      )
      .join("");
    list.querySelectorAll("[data-unsave]").forEach((b) => (b.onclick = () => {
      S.saved = S.saved.filter((x) => x.id !== b.getAttribute("data-unsave"));
      save();
      renderSaved();
    }));
  }

  /* ============================================================
     MODALS: profile, share, export
     ============================================================ */
  function openProfileModal() {
    modal(
      `<div class="modal__head"><h3>Your profile</h3><p>Used to personalize exports and invitations. Stored only in this browser.</p></div>
      <div class="modal__body">
        <div class="field"><label>Your name</label><input id="pfName" value="${esc(S.profile.name)}" placeholder="e.g. Jordan Rivera"/></div>
        <div class="field"><label>Organization</label><input id="pfOrg" value="${esc(S.profile.org)}" placeholder="e.g. Riverside Health System"/></div>
      </div>
      <div class="modal__foot"><button class="btn btn--outline" id="pfCancel">Cancel</button><button class="btn btn--solid" id="pfSave">Save</button></div>`,
      {
        onMount: (root, close) => {
          $("#pfCancel").onclick = close;
          $("#pfSave").onclick = () => {
            S.profile.name = $("#pfName").value.trim();
            S.profile.org = $("#pfOrg").value.trim();
            save();
            close();
            toast("Profile saved");
            if (currentRoute().name === "workspace") route();
          };
        },
      }
    );
  }

  function openShareModal() {
    const ov = overallProgress();
    const subject = encodeURIComponent("Join me on the CHAI AI Governance Education Platform");
    const body = encodeURIComponent(
      `Hi,\n\nI'm working through the CHAI AI Governance Education Platform — an interactive guide to the CHAI AI Governance Playbooks (4 domains, 8 playbooks, 40 baseline controls for responsible health AI).\n\n${S.profile.org ? S.profile.org + " is" : "We're"} using it to build our AI governance program. Join me so we can work through it together.\n\nOpen the platform (index.html) and we can compare notes.\n\n${S.profile.name || ""}`
    );
    modal(
      `<div class="modal__head"><h3>Share & invite team members</h3><p>Bring your colleagues into your organization's governance journey.</p></div>
      <div class="modal__body">
        <div class="opt-list">
          <a class="opt" href="mailto:?subject=${subject}&body=${body}" id="inviteMail">${I.mail}<div><b>Invite by email</b><small>Open a pre-written invitation to send to teammates.</small></div></a>
          <button class="opt" id="copyInvite" style="text-align:left">${I.copy}<div><b>Copy invitation text</b><small>Paste into Slack, Teams, or anywhere your team collaborates.</small></div></button>
          <button class="opt" id="shareResults" style="text-align:left">${I.share}<div><b>Share my results snapshot</b><small>Copy a summary of your progress (${ov.pct}% complete) to share with your team.</small></div></button>
        </div>
        <div class="field" style="margin-top:14px"><label>Invitation preview</label><textarea id="inviteText" rows="6" readonly>${decodeURIComponent(body)}</textarea></div>
      </div>
      <div class="modal__foot"><button class="btn btn--solid" id="shClose">Done</button></div>`,
      {
        onMount: (root, close) => {
          $("#shClose").onclick = close;
          $("#copyInvite").onclick = () => {
            copy(decodeURIComponent(body));
            toast("Invitation copied to clipboard", I.copy);
          };
          $("#shareResults").onclick = () => {
            copy(resultsSummaryText());
            toast("Results summary copied", I.copy);
          };
        },
      }
    );
  }

  function resultsSummaryText() {
    const ov = overallProgress();
    let t = `CHAI AI Governance — progress snapshot\n${S.profile.org || "Our organization"}${S.profile.name ? " (" + S.profile.name + ")" : ""}\n\nOverall: ${ov.pct}% of baseline controls complete (${ov.done}/${ov.total})\n\nBy playbook:\n`;
    DOMAINS.forEach((d) => {
      const p = domainProgress(d);
      const qz = S.quiz[d.id];
      t += `• ${d.code} ${d.title}: ${p.done}/${p.total} controls${qz ? ", quiz " + Math.round(qz.best * 100) + "%" : ""}\n`;
    });
    return t;
  }

  function openExportModal() {
    modal(
      `<div class="modal__head"><h3>Export your responses</h3><p>Download a record of your progress to share across your organization.</p></div>
      <div class="modal__body"><div class="opt-list">
        <button class="opt" id="exPdf" style="text-align:left">${I.file}<div><b>PDF report</b><small>A formatted, printable summary — progress, controls, checklists, quiz scores, and notes. Choose "Save as PDF" in the print dialog.</small></div></button>
        <button class="opt" id="exJson" style="text-align:left">${I.code}<div><b>JSON data file</b><small>A complete machine-readable snapshot you can back up or import elsewhere.</small></div></button>
      </div></div>
      <div class="modal__foot"><button class="btn btn--outline" id="exCancel">Cancel</button></div>`,
      {
        onMount: (root, close) => {
          $("#exCancel").onclick = close;
          $("#exPdf").onclick = () => {
            close();
            exportPDF();
          };
          $("#exJson").onclick = () => {
            close();
            exportJSON();
          };
        },
      }
    );
  }

  /* ============================================================
     EXPORT IMPLEMENTATIONS
     ============================================================ */
  function exportJSON() {
    const payload = {
      platform: "CHAI AI Governance Education Platform",
      exportedAt: new Date().toISOString(),
      profile: S.profile,
      summary: {
        overall: overallProgress(),
        byDomain: DOMAINS.map((d) => ({ id: d.id, code: d.code, title: d.title, progress: domainProgress(d), quiz: S.quiz[d.id] || null })),
      },
      responses: { controlsDone: S.controlsDone, checklist: S.checklist, quiz: S.quiz, notes: S.notes, saved: S.saved },
    };
    download(`CHAI-governance-responses-${dateStamp()}.json`, JSON.stringify(payload, null, 2), "application/json");
    toast("JSON exported", I.code);
  }

  function exportChecklist(m) {
    const lines = [`CHAI AI Governance — ${m.fullTitle}`, `Implementation Checklist`, S.profile.org || "", "", ...m.checklist.map((c) => `[${S.checklist[c.id] ? "x" : " "}] (${c.control || "-"}) ${c.text}`)];
    download(`CHAI-${m.code}-checklist-${dateStamp()}.txt`, lines.join("\n"), "text/plain");
    toast("Checklist exported", I.download);
  }

  function exportPDF() {
    const w = window.open("", "_blank");
    if (!w) {
      toast("Allow pop-ups to export the PDF report");
      return;
    }
    const ov = overallProgress();
    const css = `
      body{font-family:'Jost',-apple-system,Segoe UI,sans-serif;color:#1C2B33;margin:40px;line-height:1.55}
      h1{font-size:26px;color:#003E56;margin:0 0 4px} h2{font-size:17px;color:#006689;border-bottom:2px solid #E7E6E0;padding-bottom:6px;margin:26px 0 12px}
      .sub{color:#8A969D;font-size:13px;margin-bottom:18px} .kpi{display:inline-block;border:1px solid #E7E6E0;border-radius:10px;padding:10px 16px;margin:0 8px 8px 0}
      .kpi b{font-size:22px;color:#003E56;display:block} .kpi span{font-size:11px;color:#8A969D}
      table{width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:10px} th{text-align:left;background:#F0EFEA;padding:7px 9px;font-size:11px;text-transform:uppercase;color:#50616B}
      td{padding:7px 9px;border-top:1px solid #E7E6E0;vertical-align:top} .done{color:#6C9B35;font-weight:600}
      .ctrl{font-size:12.5px;margin:3px 0;padding-left:18px;text-indent:-18px} .note{white-space:pre-wrap;font-size:12.5px;background:#FBFBF9;border:1px solid #E7E6E0;border-radius:8px;padding:10px;margin-bottom:10px}
      .foot{margin-top:30px;font-size:10.5px;color:#9E9F99;border-top:1px solid #E7E6E0;padding-top:10px}
    `;
    let body = `<h1>CHAI AI Governance — Response Report</h1>
      <div class="sub">${esc(S.profile.org || "Organization")}${S.profile.name ? " · " + esc(S.profile.name) : ""} · Generated ${new Date().toLocaleString()}</div>
      <div>
        <div class="kpi"><b>${ov.pct}%</b><span>OVERALL COMPLETE</span></div>
        <div class="kpi"><b>${ov.done}/${ov.total}</b><span>CONTROLS</span></div>
        <div class="kpi"><b>${totalChecklistDone()}</b><span>CHECKLIST ITEMS</span></div>
        <div class="kpi"><b>${quizzesTaken()}/8</b><span>QUIZZES TAKEN</span></div>
      </div>`;
    DOMAINS.forEach((d) => {
      const m = MODULES[d.id];
      const p = domainProgress(d);
      const cp = checklistProgress(m);
      const qz = S.quiz[d.id];
      body += `<h2>${esc(d.code)} · ${esc(d.title)} — ${p.pct}% complete${qz ? " · quiz best " + Math.round(qz.best * 100) + "%" : ""}</h2>`;
      body += `<table><tr><th style="width:60px">Control</th><th>Description</th><th style="width:70px">Status</th></tr>` +
        m.controls.map((c) => `<tr><td>${esc(c.id)}</td><td>${esc(c.title)}</td><td class="${S.controlsDone[c.id] ? "done" : ""}">${S.controlsDone[c.id] ? "Complete" : "Open"}</td></tr>`).join("") + `</table>`;
      const ckDone = m.checklist.filter((c) => S.checklist[c.id]);
      if (ckDone.length) body += `<div style="font-size:12.5px"><b>Checklist completed (${cp.done}/${cp.total}):</b>${ckDone.map((c) => `<div class="ctrl">✓ ${esc(c.text)}</div>`).join("")}</div>`;
      if (S.notes[d.id]) body += `<div class="note"><b>Notes:</b>\n${esc(S.notes[d.id])}</div>`;
    });
    body += `<div class="foot">Generated by the CHAI AI Governance Education Platform. Content derived from the CHAI AI Governance Playbooks (CC BY-NC-ND 4.0). This report is an internal working record and does not constitute a standard of care or legal advice.</div>`;
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>CHAI Governance Report</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&display=swap"><style>${css}</style></head><body>${body}<script>window.onload=function(){setTimeout(function(){window.print();},400);}<\/script></body></html>`);
    w.document.close();
    toast("Opening printable report — choose 'Save as PDF'", I.file);
  }

  function importJSON() {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "application/json,.json";
    inp.onchange = () => {
      const f = inp.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(rd.result);
          const r = data.responses || data;
          modal(
            `<div class="modal__head"><h3>Import responses?</h3><p>This will merge the imported data into your current workspace, overwriting overlapping items.</p></div>
            <div class="modal__foot"><button class="btn btn--outline" id="imC">Cancel</button><button class="btn btn--solid" id="imOk">Import & merge</button></div>`,
            {
              onMount: (root, close) => {
                $("#imC").onclick = close;
                $("#imOk").onclick = () => {
                  Object.assign(S.controlsDone, r.controlsDone || {});
                  Object.assign(S.checklist, r.checklist || {});
                  Object.assign(S.quiz, r.quiz || {});
                  Object.assign(S.notes, r.notes || {});
                  if (data.profile) S.profile = Object.assign(S.profile, data.profile);
                  if (Array.isArray(r.saved)) r.saved.forEach((it) => { if (!isSaved(it.id)) S.saved.push(it); });
                  save();
                  close();
                  toast("Responses imported");
                  route();
                };
              },
            }
          );
        } catch (e) {
          toast("Could not read that file");
        }
      };
      rd.readAsText(f);
    };
    inp.click();
  }

  function resetData() {
    modal(
      `<div class="modal__head"><h3>Reset all data?</h3><p>This permanently clears your progress, checklists, quiz scores, notes, and saved items in this browser. Consider exporting first.</p></div>
      <div class="modal__foot"><button class="btn btn--outline" id="rC">Cancel</button><button class="btn btn--solid" id="rOk" style="background:var(--c-red)">Reset everything</button></div>`,
      {
        onMount: (root, close) => {
          $("#rC").onclick = close;
          $("#rOk").onclick = () => {
            S = JSON.parse(JSON.stringify(DEFAULT));
            save();
            close();
            toast("All data reset");
            location.hash = "#/";
            route();
          };
        },
      }
    );
  }

  /* ---------------- small utils ---------------- */
  function download(name, content, type) {
    const blob = new Blob([content], { type: type || "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
  }
  function dateStamp() {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }
  function timeAgo(ts) {
    if (!ts) return "";
    const s = (Date.now() - ts) / 1000;
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + "m ago";
    if (s < 86400) return Math.floor(s / 3600) + "h ago";
    return Math.floor(s / 86400) + "d ago";
  }

  /* ---------------- boot ---------------- */
  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", route);
  if (document.readyState !== "loading") route();
})();
