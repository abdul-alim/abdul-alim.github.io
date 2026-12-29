/* The Nilgiri Notebook — reads data.js and turns it into a slow, local field book. */
(function () {
  "use strict";

  const DATA = window.OOTY;
  if (!DATA) return;

  const main = document.getElementById("main");
  const sheet = document.getElementById("sheet");
  const toastEl = document.getElementById("toast");
  const themeBtn = document.getElementById("theme-btn");
  const themeMeta = document.getElementById("theme-meta");
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const DAYS = DATA.meta.days;
  const TABS = ["today", "route", "guide", "diary", "money"];
  const STORE = "ooty-trip-2027-app-v2";

  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const pad = (n) => String(n).padStart(2, "0");
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => new Intl.NumberFormat("en-IN").format(n);
  const inr = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  function dateOf(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function fmtDate(iso, longMonth) {
    const d = dateOf(iso);
    return `${DOW[d.getDay()]} ${d.getDate()} ${longMonth ? MONL[d.getMonth()] : MON[d.getMonth()]}`;
  }
  function localISO(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  function dayNumberFromISO(iso) {
    return Math.round((Date.parse(iso + "T00:00:00Z") - Date.parse(DATA.meta.start + "T00:00:00Z")) / 86400000) + 1;
  }

  /* ---------- Reading the URL, this morning's date, stored pages ---------- */

  const params = new URLSearchParams(location.search);
  let now = params.get("now") ? new Date(params.get("now")) : new Date();
  if (isNaN(now.getTime())) now = new Date();
  const todayNumber = () => {
    const n = dayNumberFromISO(localISO(now));
    return n >= 1 && n <= DAYS ? n : null;
  };
  const startingNumber = todayNumber();

  let day = startingNumber || (dayNumberFromISO(localISO(now)) > DAYS ? DAYS : 1);
  const dayParam = Number(params.get("day"));
  if (Number.isInteger(dayParam) && dayParam >= 1 && dayParam <= DAYS) day = dayParam;
  let tab = TABS.includes(params.get("tab")) ? params.get("tab") : "today";
  let diaryFilter = "all";

  function loadState() {
    try {
      const kept = JSON.parse(localStorage.getItem(STORE) || "null");
      if (kept && typeof kept === "object") {
        return {
          done: kept.done && typeof kept.done === "object" ? kept.done : {},
          skip: kept.skip && typeof kept.skip === "object" ? kept.skip : {},
          entries: kept.entries && typeof kept.entries === "object" ? kept.entries : {},
          prep: kept.prep && typeof kept.prep === "object" ? kept.prep : {}
        };
      }
    } catch (e) {}
    return { done: {}, skip: {}, entries: {}, prep: {} };
  }
  let S = loadState();
  function saveState() {
    try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {}
  }

  const stopKey = (dayN, i) => `${dayN}-${i}`;
  const isDone = (dayN, i) => !!S.done[stopKey(dayN, i)];
  const isSkipped = (dayN, i) => !!S.skip[stopKey(dayN, i)];
  function nextStopIndex(dayN) {
    const d = DATA.days[dayN - 1];
    return d.timeline.findIndex((_, i) => !isDone(dayN, i) && !isSkipped(dayN, i));
  }
  const entryText = (dayN) => String(S.entries[dayN] || "");
  const writtenCount = () => DATA.days.filter((d) => entryText(d.n).trim().length > 0).length;

  function stateLine() {
    const n = dayNumberFromISO(localISO(now));
    if (n < 1) {
      const left = 1 - n;
      return left === 1 ? "Starts tomorrow" : `${left} days to go`;
    }
    if (n > DAYS) return "The trip is complete";
    return `Day ${pad(n)} · today`;
  }

  /* ---------- Small shared bits of ink ---------- */

  const CHECK = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CLOSE = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const ARROW = '<span aria-hidden="true">→</span>';

  const mapUrl = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q || "");

  function licenseUrl(license) {
    if (!license) return "";
    if (license === "CC0") return "https://creativecommons.org/publicdomain/zero/1.0/";
    if (license === "CC BY-SA 4.0") return "https://creativecommons.org/licenses/by-sa/4.0/";
    if (license === "CC BY-SA 3.0") return "https://creativecommons.org/licenses/by-sa/3.0/";
    return "";
  }
  function sourceHtml(ph) {
    const credit = ph.href
      ? `<a href="${esc(ph.href)}" target="_blank" rel="noopener">${esc(ph.credit || "Photograph")}</a>`
      : esc(ph.credit || "Family archive");
    const lic = ph.license && ph.license !== "Personal" && licenseUrl(ph.license)
      ? ` · <a href="${licenseUrl(ph.license)}" target="_blank" rel="noopener">${esc(ph.license)}</a>`
      : (ph.license ? ` · ${esc(ph.license)}` : "");
    return credit + lic;
  }
  function photo(dayN) {
    const d = DATA.days[dayN - 1];
    return DATA.photos[d.photo];
  }

  /* ---------- Chrome: theme, tabs, toast ---------- */

  function updateThemeButton() {
    if (!themeBtn) return;
    const dark = document.documentElement.dataset.theme === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light appearance" : "Switch to dark appearance");
    themeBtn.title = dark ? "Switch to light appearance" : "Switch to dark appearance";
  }
  function applyTheme(next) {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ooty-theme", next); } catch (e) {}
    if (themeMeta) themeMeta.setAttribute("content", next === "dark" ? "#0c1a17" : "#ebf0e9");
    updateThemeButton();
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  function updateChrome() {
    $$(".topnav [data-tab], .dock [data-tab]").forEach((b) => {
      if (b.dataset.tab === tab) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    const titles = { today: "Today", route: "Route", guide: "Field guide", diary: "Diary", money: "Money" };
    document.title = `${titles[tab]} · The Nilgiri Notebook`;
  }

  let toastTimer = 0;
  function toast(text) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = text;
    toastEl.classList.add("show");
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  function syncURL() {
    const url = new URL(location.href);
    url.searchParams.set("tab", tab);
    url.searchParams.set("day", String(day));
    history.replaceState(history.state, "", url);
  }
  function jumpTop() {
    const root = document.documentElement;
    const before = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = before;
  }
  function centerTape() {
    requestAnimationFrame(() => {
      const sc = document.querySelector(".tape-scroller");
      if (!sc) return;
      const on = sc.querySelector('.tape-day[aria-current="true"]');
      if (!on) return;
      sc.scrollLeft = Math.max(0, on.offsetLeft - sc.clientWidth / 2 + on.offsetWidth / 2);
    });
  }

  /* ---------- Today ---------- */

  function tapeHtml(d) {
    const chips = DATA.days.map((x) => {
      const ch = DATA.chapters[x.ch];
      return `<button type="button" class="tape-day" data-act="go-day" data-day="${x.n}" style="--ch:${ch.color}"
        aria-label="${fmtDate(x.date, true)} · day ${x.n} of ${DAYS}" ${x.n === d.n ? 'aria-current="true"' : ""}>
        <span class="wd">${DOW[dateOf(x.date).getDay()]}</span><span class="num">${pad(x.n)}</span><span class="tick" aria-hidden="true"></span>
      </button>`;
    }).join("");
    return `<div class="tape-shell" aria-label="Choose a day">
      <div class="shell tape-inner">
        <div class="tape-meta"><span>The ${DAYS} days · ${esc(DATA.meta.dateShort)}</span><strong>${esc(stateLine())}</strong></div>
        <div class="tape-scroller">${chips}</div>
      </div>
    </div>`;
  }

  function heroHtml(d) {
    const ch = DATA.chapters[d.ch];
    const base = DATA.bases[d.base];
    const ph = DATA.photos[d.photo];
    const travel = d.km
      ? `${num(d.km)} km${d.drive ? " · " + esc(d.drive) : ""}`
      : "No long drive today";
    return `<section class="hero" aria-labelledby="day-title">
      <div class="hero-copy">
        <div class="hero-kicker">
          <span class="chapter-line">Chapter ${ch.id} · ${esc(ch.name)}</span>
          <span class="hero-count">Day ${pad(d.n)} / ${DAYS}</span>
        </div>
        <h1 class="hero-title" id="day-title">${esc(d.title)}</h1>
        <p class="hero-sub">${esc(d.sub)}</p>
        <div class="hero-facts">
          <div class="fact"><span class="fact-label">Date</span><span class="fact-value">${fmtDate(d.date)}</span></div>
          <div class="fact"><span class="fact-label">The road</span><span class="fact-value">${travel}</span></div>
          <div class="fact"><span class="fact-label">Tonight</span><span class="fact-value">${esc(base.stayName || base.name)}</span></div>
        </div>
        <p class="hero-climate"><span class="cloud-dot"></span>${esc(base.name)} · ${esc(base.alt)} · usually ${esc(base.range)} — ${esc(base.climate)}</p>
      </div>
      <figure class="hero-photo">
        <div class="photo-frame"><img src="assets/plates/${esc(d.photo)}.jpg" alt="${esc(ph.alt)}" loading="eager" decoding="async"></div>
        <figcaption><span class="plate-no">Plate ${pad(d.n)} · ${DAYS}</span><span>${esc(ph.label)} — ${sourceHtml(ph)}</span></figcaption>
      </figure>
    </section>`;
  }

  function stopHtml(d, s, i) {
    const done = isDone(d.n, i);
    const skip = isSkipped(d.n, i);
    const cls = "stop" + (done ? " done" : "") + (skip ? " skip" : "");
    return `<li class="${cls}">
      <span class="stop-time">${esc(s.time)}</span>
      <div class="stop-main">
        <button type="button" class="stop-title-btn" data-act="stop" data-day="${d.n}" data-i="${i}">
          <span class="stop-name">${esc(s.name)}</span>${s.tag ? `<span class="stop-tag">${esc(s.tag)}</span>` : ""}
          <span class="stop-text">${esc(s.text)}</span>
        </button>
      </div>
      <button type="button" class="stop-check" data-act="toggle" data-day="${d.n}" data-i="${i}" aria-pressed="${done}" aria-label="${done ? "Mark as not visited" : "Mark as visited"}: ${esc(s.name)}">${CHECK}</button>
    </li>`;
  }

  function nextCardHtml(d, nextI) {
    if (nextI < 0) {
      return `<div class="next-card">
        <div class="next-top"><span class="next-kicker">Next up</span><span>All clear</span></div>
        <div class="next-done"><strong>That’s the day.</strong><span>Nothing left on the list. Go and find a chai.</span></div>
      </div>`;
    }
    const s = d.timeline[nextI];
    const map = s.q ? `<a class="btn btn-inv" href="${mapUrl(s.q)}" target="_blank" rel="noopener">Open in Maps <span aria-hidden="true">↗</span></a>` : "";
    return `<div class="next-card">
      <div class="next-top"><span class="next-kicker">Next up</span><span class="next-time">${esc(s.time)}</span></div>
      <h3 class="next-name">${esc(s.name)}</h3>
      <p class="next-text">${esc(s.text)}</p>
      <div class="next-actions">${map}<button type="button" class="btn btn-inv-ghost" data-act="toggle" data-day="${d.n}" data-i="${nextI}">Mark it done</button></div>
    </div>`;
  }

  function fieldCardHtml(d) {
    if (!d.notes || !d.notes.length) return "";
    return `<div class="field-card">
      <p class="card-kicker">Field notes</p>
      <h3>Small things to know</h3>
      <ul class="field-list">${d.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
      ${d.rain ? `<div class="rain-note"><span>If it rains</span><p>${esc(d.rain)}</p></div>` : ""}
    </div>`;
  }

  function stayCardHtml(d) {
    const base = DATA.bases[d.base];
    return `<div class="stay-card">
      <p class="card-kicker">The bed</p>
      <h3>${esc(base.stayName || base.name)}<span class="stay-meta">${esc(base.nights)} · ${esc(base.alt)}</span></h3>
      <ul class="stay-list">${base.shortlist.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <p class="stay-note">${esc(base.stayNote)}</p>
      <div class="stay-links">
        ${base.stayUrl ? `<a class="stay-link" href="${esc(base.stayUrl)}" target="_blank" rel="noopener">Open ${esc(base.stayName || base.name)} in Maps <span aria-hidden="true">↗</span></a>` : ""}
        <a class="stay-link" href="?tab=money" data-tab="money">Beds &amp; costs ${ARROW}</a>
      </div>
    </div>`;
  }

  function notebookHtml(d) {
    const text = entryText(d.n);
    const written = text.trim().length > 0;
    return `<section class="notebook" id="notebook" aria-labelledby="notebook-title">
      <div class="notebook-grid">
        <div class="notebook-head">
          <p class="eyebrow">From the notebook</p>
          <h2 id="notebook-title">A page for today</h2>
          <p>Write down what you saw, heard, ate — or simply what you want to remember. Later, this will mean more than any photograph.</p>
          <div class="prompt"><span>Try this</span><p>${esc(d.prompt)}</p></div>
        </div>
        <div class="entry-sheet">
          <div class="entry-top"><span>Day ${pad(d.n)} · ${fmtDate(d.date)}</span><span data-entry-state="${d.n}">${written ? "Saved on this phone" : "An empty page"}</span></div>
          <textarea data-entry="${d.n}" placeholder="Write what you saw, heard, ate, or what you want to remember…" aria-label="Notebook entry for day ${d.n}: ${esc(d.title)}">${esc(text)}</textarea>
          <div class="entry-foot"><button type="button" class="text-btn" data-act="clear-entry" data-day="${d.n}" ${written ? "" : "disabled"}>Clear this page</button><span>Kept only on this phone</span></div>
        </div>
      </div>
      ${nextdayHtml(d)}
    </section>`;
  }

  function nextdayHtml(d) {
    let target = d.n + 1;
    let kicker = `Turn the page · Day ${pad(target)}`;
    if (d.n === DAYS) {
      target = 1;
      kicker = "Back to the beginning · Day 01";
    }
    const n = DATA.days[target - 1];
    return `<button type="button" class="next-page" data-act="go-day" data-day="${target}">
      <span><span class="next-page-kicker">${kicker}</span><span class="next-page-title">${esc(n.title)}</span></span>
      <span class="next-page-arrow" aria-hidden="true">${d.n === DAYS ? "↺" : "→"}</span>
    </button>`;
  }

  function viewToday() {
    const d = DATA.days[day - 1];
    const ch = DATA.chapters[d.ch];
    const stops = d.timeline;
    const nextI = nextStopIndex(day);
    const doneCount = stops.filter((_, i) => isDone(day, i)).length;
    const skippedCount = stops.filter((_, i) => isSkipped(day, i)).length;
    return `<div class="view day-view" style="--ch:${ch.color}">
      ${tapeHtml(d)}
      <div class="shell day-inner">
        ${heroHtml(d)}
        <div class="day-body">
          <section class="day-plan" aria-labelledby="day-plan-title">
            <div class="section-head">
              <h2 class="section-title" id="day-plan-title">The day, roughly</h2>
              <p class="progress-note">${doneCount} of ${stops.length} marked${skippedCount ? ` · ${skippedCount} skipped` : ""}</p>
            </div>
            <ol class="timeline">${stops.map((s, i) => stopHtml(d, s, i)).join("")}</ol>
          </section>
          <aside class="day-side" aria-label="At a glance">
            ${nextCardHtml(d, nextI)}
            ${fieldCardHtml(d)}
            ${stayCardHtml(d)}
          </aside>
        </div>
        ${notebookHtml(d)}
      </div>
    </div>`;
  }

  /* ---------- Route: a hand-drawn map, a climb, a roadbook ---------- */

  function mapSvg() {
    const contours = [
      "M 96 444 C 62 339 138 218 254 190 C 311 109 441 95 512 122 C 613 96 712 171 739 276 C 776 361 720 453 642 482 C 569 536 464 516 399 505 C 301 542 159 529 96 444Z",
      "M 157 417 C 132 328 193 247 286 218 C 346 162 449 147 512 170 C 590 155 660 209 677 290 C 699 356 650 416 585 439 C 534 482 454 468 401 456 C 318 481 204 479 157 417Z",
      "M 219 392 C 209 322 257 271 322 251 C 370 213 446 195 501 224 C 553 226 603 263 608 316 C 624 364 580 403 529 414 C 472 448 404 431 360 421 C 300 438 239 444 219 392Z",
      "M 278 369 C 282 323 321 294 362 288 C 401 258 455 251 488 279 C 527 291 545 322 536 352 C 546 388 512 411 475 407 C 432 431 384 415 349 401 C 316 411 275 401 278 369Z"
    ];
    const legs = [
      { d: "M787 510 C733 465 673 449 608 411 C541 365 458 327 366 312", c: DATA.chapters[0].color },
      { d: "M366 312 C337 296 306 285 279 291 C255 300 246 333 250 362 C254 396 284 415 317 429 C359 447 393 463 432 473 C510 494 571 503 642 505 C700 507 755 517 787 510", c: DATA.chapters[4].color }
    ];
    const trips = [
      { d: "M366 312 C333 295 303 280 283 251", x: 283, y: 251, lx: 269, ly: 246, an: "end", t: "Pykara" },
      { d: "M366 312 C379 303 391 296 405 286", x: 405, y: 286, lx: 419, ly: 278, an: "start", t: "Doddabetta" },
      { d: "M366 312 C405 335 429 387 454 402", x: 454, y: 402, lx: 468, ly: 435, an: "start", t: "Coonoor" },
      { d: "M454 402 C470 380 488 357 510 345", x: 510, y: 345, lx: 521, ly: 338, an: "start", t: "Kotagiri" },
      { d: "M366 312 C337 337 311 351 292 361", x: 292, y: 361, lx: 304, ly: 394, an: "start", t: "Avalanche" }
    ];
    const stops = [
      { x: 787, y: 510, lx: 787, ly: 543, an: "middle", t: "Potheri", c: DATA.chapters[4].color },
      { x: 608, y: 411, lx: 620, ly: 399, an: "start", t: "Salem", c: DATA.chapters[0].color },
      { x: 366, y: 312, lx: 344, ly: 305, an: "end", t: "Ooty", c: DATA.chapters[1].color }
    ];
    const vias = [
      { x: 279, y: 291, lx: 263, ly: 277, an: "end", t: "Gudalur" },
      { x: 317, y: 429, lx: 327, ly: 462, an: "middle", t: "Mudumalai · Bandipur" },
      { x: 500, y: 486, lx: 500, ly: 518, an: "middle", t: "Mysuru" },
      { x: 642, y: 505, lx: 642, ly: 537, an: "middle", t: "Bengaluru" }
    ];
    const tripMarks = trips.map((t) => `<path class="map-trip-leg" d="${t.d}"/><circle cx="${t.x}" cy="${t.y}" r="3.2" fill="var(--accent)"/>`).join("");
    const tripLabels = trips.map((t) => `<text x="${t.lx}" y="${t.ly}" class="map-trip-label" text-anchor="${t.an}">${t.t}</text>`).join("");
    const routePaths = legs.map((l, i) => `<path class="map-route-base" d="${l.d}"/><path class="map-leg" d="${l.d}" pathLength="1" stroke="${l.c}" style="animation-delay:${(i * 0.16).toFixed(2)}s"/>`).join("");
    const stopDots = stops.map((s) => `<circle class="map-point-ring" cx="${s.x}" cy="${s.y}" r="10" stroke="${s.c}"/><circle class="map-point" cx="${s.x}" cy="${s.y}" r="4.6" fill="${s.c}"/>`).join("");
    const stopLabels = stops.map((s) => `<text x="${s.lx}" y="${s.ly}" class="map-label" text-anchor="${s.an}">${s.t}</text>`).join("");
    const viaDots = vias.map((v) => `<circle cx="${v.x}" cy="${v.y}" r="3" fill="var(--ink-2)" stroke="var(--bg-2)" stroke-width="1.5"/>`).join("");
    const viaLabels = vias.map((v) => `<text x="${v.lx}" y="${v.ly}" class="map-label small" text-anchor="${v.an}">${v.t}</text>`).join("");
    return `<svg class="map-svg" viewBox="0 0 860 560" role="img" aria-labelledby="map-title map-desc">
      <title id="map-title">A sketch map of five days in the Nilgiris</title>
      <desc id="map-desc">Road stops at Potheri, Salem and Ooty. Day 1 climbs by Salem; Day 5 comes home through Gudalur, Mudumalai, Bandipur, Mysuru and Bengaluru. Dotted day trips go to Pykara, Doddabetta, Coonoor, Kotagiri and Avalanche. Ooty is the base for four nights. Schematic, not to scale.</desc>
      <defs><pattern id="ootyDots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.05" fill="var(--line)" opacity=".7"/></pattern></defs>
      <rect width="860" height="560" fill="var(--bg-2)"/>
      <rect width="860" height="560" fill="url(#ootyDots)"/>
      <path d="${contours[0]}" fill="var(--surface-2)" opacity=".65"/>
      <g class="map-contour" opacity=".85">${contours.map((c) => `<path d="${c}"/>`).join("")}</g>
      <text x="36" y="296" class="map-micro" text-anchor="middle" transform="rotate(-90 36 296)">WESTERN GHATS</text>
      <g>${tripMarks}</g>
      <g>${routePaths}</g>
      <g>${stopDots}</g>
      <g>${viaDots}</g>
      <g>${stopLabels}${viaLabels}${tripLabels}</g>
      <g class="map-compass"><path d="M805 64v27M805 64l-5 9M805 64l5 9" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round"/><text x="805" y="54" text-anchor="middle" class="map-compass">N</text></g>
    </svg>`;
  }

  function elevationSvg() {
    const pts = [
      [45, 40, "Potheri", "start"], [155, 278, "Salem", "middle"],
      [340, 2240, "Ooty", "middle"], [440, 1850, "Coonoor", "middle"], [520, 1793, "Kotagiri", "middle"],
      [600, 2240, "Ooty", "middle"], [690, 1000, "Gudalur", "middle"], [760, 760, "Mysuru", "middle"],
      [840, 920, "Bengaluru", "middle"], [946, 40, "Potheri", "end"]
    ];
    const top = 52, bottom = 195;
    const y = (alt) => bottom - (alt / 2300) * (bottom - top);
    const xy = pts.map((p) => [p[0], +y(p[1]).toFixed(1)]);
    let line = `M ${xy[0][0]} ${xy[0][1]}`;
    for (let i = 0; i < xy.length - 1; i++) {
      const p0 = xy[i - 1] || xy[i];
      const p1 = xy[i];
      const p2 = xy[i + 1];
      const p3 = xy[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      line += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    const area = `${line} L ${xy[xy.length - 1][0]} ${bottom + 4} L ${xy[0][0]} ${bottom + 4} Z`;
    const grid = [0, 1000, 2000].map((a) => `<line class="elev-grid" x1="38" x2="950" y1="${y(a)}" y2="${y(a)}"/><text class="elev-axis" x="2" y="${y(a) + 3}">${a === 0 ? "0" : num(a) + " m"}</text>`).join("");
    const labels = pts.map((p, i) => p[2] ? `<circle class="elev-dot" cx="${p[0]}" cy="${xy[i][1]}" r="${p[1] > 2000 ? 4 : 3}"/><text class="elev-label" x="${p[0]}" y="226" text-anchor="${p[3]}">${p[2]}</text><text class="elev-alt" x="${p[0]}" y="242" text-anchor="${p[3]}">${p[1] ? num(p[1]) + " m" : ""}</text>` : "").join("");
    return `<svg class="elev-svg" viewBox="0 0 960 252" role="img" aria-labelledby="elev-title elev-desc">
      <title id="elev-title">Elevation profile of the five days</title><desc id="elev-desc">From 40 metres at Potheri up to 2,240 metres at Ooty, the Coonoor and Kotagiri loop, then down through Gudalur, Bandipur, Mysuru and Bengaluru to Potheri.</desc>
      ${grid}
      <path class="elev-area" d="${area}"/>
      <path class="elev-line" d="${line}"/>
      ${labels}
    </svg>`;
  }

  function viewRoute() {
    const chapterStarts = DATA.chapters.map((_, ci) => DATA.days.find((d) => d.ch === ci));
    const chapterWord = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][DATA.chapters.length] || String(DATA.chapters.length);
    const chapterButtons = DATA.chapters.map((c, ci) => {
      const first = chapterStarts[ci];
      const chapterDays = DATA.days.filter((d) => d.ch === ci);
      const last = chapterDays[chapterDays.length - 1];
      return `<button type="button" class="chapter-btn" data-act="go-day" data-day="${first.n}" style="--ch:${c.color}" aria-label="Open day ${first.n}: ${esc(c.name)}">
        <span class="ch-roman">${c.id}</span><span class="ch-dot"></span>
        <span><span class="chapter-name">${esc(c.name)}</span><span class="chapter-days">${first.n === last.n ? `Day ${first.n}` : `Days ${first.n}–${last.n}`}</span></span>
        <span class="ch-arrow" aria-hidden="true">→</span>
      </button>`;
    }).join("");
    const totalKms = DATA.days.reduce((s, d) => s + (d.km || 0), 0);
    const ledgerRows = DATA.days.map((d) => {
      const c = DATA.chapters[d.ch];
      return `<button type="button" class="ledger-row" data-act="go-day" data-day="${d.n}" style="--ch:${c.color}" aria-label="Open day ${d.n}: ${esc(d.title)}">
        <span class="ledger-num">${pad(d.n)}</span>
        <span class="ledger-main"><span class="ledger-title">${esc(d.title)}</span><span class="ledger-meta">${fmtDate(d.date)} · ${esc(DATA.bases[d.base].name)}</span></span>
        <span class="ledger-km">${d.km ? num(d.km) + " km" : "by train"}</span>
        <span class="ledger-ch" aria-hidden="true"></span>
      </button>`;
    });
    return `<div class="view route-view">
      <div class="shell">
        <header class="page-head">
          <p class="eyebrow">The route · ${DAYS} days, ${DATA.meta.nights} nights</p>
          <h1>Two long roads, three slow days.</h1>
          <p class="lede">The long road up, three days in the high country — Ooty’s gardens, the Coonoor–Kotagiri loop and a morning at Avalanche — then home through the forests and the cities: Mudumalai, Bandipur, Mysuru and Bengaluru. The line is a sketch and not to scale; the numbers are a plan, not a promise. The Mettupalayam climb has 36 hairpins; the Gudalur descent wants a clear head and a full tank.</p>
        </header>
        <div class="route-top">
          <div class="map-card">
            ${mapSvg()}
            <div class="map-foot">
              <div class="map-legend"><span><i class="legend-dot"></i>Road stop</span><span><i class="legend-dash"></i>Day trip</span></div>
              <span>Sketch map · not to scale</span>
            </div>
          </div>
          <section class="chapter-card" aria-labelledby="chapters-title">
            <p class="eyebrow no-rule">${chapterWord} small chapters</p>
            <h2 id="chapters-title">The shape of the trip</h2>
            <p>Tap a chapter to turn to its first day.</p>
            <div class="chapter-list">${chapterButtons}</div>
            <p class="chapter-foot">${num(totalKms)} km of planned driving · a plan, not a promise</p>
          </section>
        </div>
        <section class="elev-card" aria-labelledby="elev-copy-title">
          <div class="elev-copy">
            <p class="eyebrow no-rule">The climb &amp; the way down</p>
            <h2 id="elev-copy-title">From 40 m to 2,240 m.</h2>
            <p>The ghat road gains almost all of it in one morning. Give the car and the passengers time to settle before that first walk in Ooty. The road home falls through Gudalur and the Bandipur forest, then runs across the plateau by Mysuru and Bengaluru.</p>
          </div>
          ${elevationSvg()}
        </section>
        <section class="roadbook" aria-labelledby="roadbook-title">
          <div class="roadbook-top"><h2 id="roadbook-title">The road, day by day</h2><p>${DAYS} days · tap one to open</p></div>
          <div class="ledger">
            <div class="ledger-col">${ledgerRows.slice(0, Math.ceil(ledgerRows.length / 2)).join("")}</div>
            <div class="ledger-col">${ledgerRows.slice(Math.ceil(ledgerRows.length / 2)).join("")}</div>
          </div>
        </section>
        <div class="road-notes">
          <article class="road-note"><span class="num">01</span><h3>Fill before the forest</h3><p>Top up at Mettupalayam on Day 1, then again in Ooty before the Day 5 run. Fill at Gudalur too: the next fuel is Gundlupet.</p></article>
          <article class="road-note"><span class="num">02</span><h3>A forest, not a stop</h3><p>No getting out, no feeding and no honking in Mudumalai or Bandipur. Cars may not cross at night, so leave Ooty by 4:30 and take the stretch at first light.</p></article>
          <article class="road-note"><span class="num">03</span><h3>The blue train, on Friday</h3><p>56139 leaves Ooty at 09:15 and reaches Coonoor at 10:20. Return on 56137 at 14:00, back at 15:05. Daily service; book on IRCTC.</p></article>
        </div>
      </div>
    </div>`;
  }

  /* ---------- Diary ---------- */

  function excerpt(text) {
    const clean = String(text).replace(/\s+/g, " ").trim();
    return clean.length > 150 ? clean.slice(0, 150).trimEnd() + "…" : clean;
  }

  function viewDiary() {
    const written = writtenCount();
    const chapters = DATA.chapters.map((c) => `<button type="button" class="filter-chip" data-act="filter" data-filter="${DATA.chapters.indexOf(c)}" aria-pressed="${String(diaryFilter) === String(DATA.chapters.indexOf(c))}">${c.id} · ${esc(c.name)}</button>`).join("");
    const days = DATA.days.filter((d) => diaryFilter === "all" || d.ch === Number(diaryFilter));
    const cards = days.map((d) => {
      const ch = DATA.chapters[d.ch];
      const text = entryText(d.n).trim();
      const has = text.length > 0;
      return `<a class="diary-card" href="?day=${d.n}" data-act="open-diary-day" data-day="${d.n}" data-written="${has}" style="--ch:${ch.color}" aria-label="Open the diary page for day ${d.n}: ${esc(d.title)}">
        <div class="dc-top"><span class="dc-day">Day ${pad(d.n)}</span><span class="dc-chapter" aria-hidden="true"></span></div>
        ${has ? '<p class="dc-has">Written</p>' : ""}
        <h2>${esc(d.title)}</h2>
        <p class="dc-date">${fmtDate(d.date)} · ${esc(DATA.bases[d.base].name)}</p>
        <p class="dc-excerpt${has ? "" : " is-prompt"}">${esc(has ? excerpt(text) : d.prompt)}</p>
        <span class="dc-foot">${has ? "Open this page" : "Open the blank page"} ${ARROW}</span>
      </a>`;
    }).join("");
    return `<div class="view diary-view">
      <div class="shell">
        <header class="page-head">
          <p class="eyebrow">The diary</p>
          <div class="diary-head-row">
            <div>
              <h1>The pages we’ll keep.</h1>
              <p class="lede">${DAYS} days, one page each. Write on the day or later — every page stays on this phone. Read them back like a book when we’re home.</p>
            </div>
            <div class="diary-meter">
              <div class="count">${written}<span> / ${DAYS} written</span></div>
              <p>${written === 0 ? "The first blank page" : written === DAYS ? "All the pages, full" : "Keep going"}</p>
              <div class="mini-bar"><i style="width:${Math.round((written / DAYS) * 100)}%"></i></div>
            </div>
          </div>
          <div class="diary-actions">
            <button type="button" class="btn btn-solid" data-act="read-diary">Read the written pages ${ARROW}</button>
          </div>
        </header>
        <div class="diary-filters" aria-label="Filter diary pages by chapter">
          <button type="button" class="filter-chip" data-act="filter" data-filter="all" aria-pressed="${diaryFilter === "all"}">All days</button>
          ${chapters}
        </div>
        <div class="diary-grid">${cards || '<p class="diary-empty">No days in this chapter.</p>'}</div>
      </div>
    </div>`;
  }

  function readDiaryHtml() {
    const entries = DATA.days.filter((d) => entryText(d.n).trim());
    if (!entries.length) {
      return `<div class="sheet-body"><p class="sheet-meta">The written pages</p><h2 id="sheet-title">Nothing written yet.</h2><p class="sheet-text">The pages are waiting. Open any day and write a line in its notebook — it will appear here, in order, like a small book.</p></div>`;
    }
    return `<div class="sheet-body"><p class="sheet-meta">The written pages · ${entries.length} of ${DAYS}</p><h2 id="sheet-title">What we wrote.</h2>
      <div class="reading-list">${entries.map((d, i) => `<article class="reading-entry"><p class="re-day">Day ${pad(d.n)} · ${fmtDate(d.date, true)}</p><h3>${esc(d.title)}</h3><p class="re-text">${esc(entryText(d.n))}</p><hr class="sheet-rule"><div class="sheet-actions"><button type="button" class="btn btn-quiet" data-act="open-diary-day" data-day="${d.n}">Open this day ${ARROW}</button><span style="font-family:var(--font-mono);font-size:9.5px;color:var(--muted);align-self:center">${d.n === entries[entries.length - 1].n ? "" : "·"}</span></div></article>`).join("")}</div></div>`;
  }

  /* ---------- Field guide ---------- */

  function viewGuide() {
    const g = DATA.guide;
    const ph = (key) => DATA.photos[key] || {};
    const caption = (key) => {
      const p = DATA.photos[key] || {};
      return `<figcaption><span>${esc(p.label || key)}</span><span>${sourceHtml(p)}</span></figcaption>`;
    };
    const guideFeature = (item, i) => `<article class="guide-feature">
      <figure class="guide-figure">
        <div class="guide-frame"><img src="assets/plates/${esc(item.photo)}.jpg" alt="${esc(ph(item.photo).alt)}" loading="lazy" decoding="async"></div>
        ${caption(item.photo)}
      </figure>
      <div class="guide-copy">
        <p class="guide-kicker"><span class="guide-no">${pad(i + 1)}</span>${esc(item.kicker)}</p>
        <h3>${esc(item.title)}</h3>
        <p class="guide-meta">${esc(item.meta)}</p>
        <p class="guide-text">${esc(item.text)}</p>
        <p class="guide-tip"><b>Field note</b><span>${esc(item.tip)}</span></p>
      </div>
    </article>`;
    const guideMore = (item, i) => `<article class="guide-more-card">
      <figure class="guide-figure">
        <div class="guide-frame"><img src="assets/plates/${esc(item.photo)}.jpg" alt="${esc(ph(item.photo).alt)}" loading="lazy" decoding="async"></div>
        ${caption(item.photo)}
      </figure>
      <div class="guide-copy">
        <p class="guide-kicker">${esc(item.kicker)}</p>
        <h3>${esc(item.title)}</h3>
        <p class="guide-meta">${esc(item.meta)}</p>
        <p class="guide-text">${esc(item.text)}</p>
        <p class="guide-tip"><b>Field note</b><span>${esc(item.tip)}</span></p>
      </div>
    </article>`;
    const tiles = g.smalls.map((s) => {
      const p = DATA.photos[s.photo] || {};
      return `<figure class="guide-tile">
        <div class="guide-tile-frame"><img src="assets/plates/${esc(s.photo)}.jpg" alt="${esc(p.alt)}" loading="lazy" decoding="async"></div>
        <figcaption><span class="guide-tile-title">${esc(s.title)}</span><span class="guide-tile-place">${esc(s.place)}</span><span class="guide-tile-credit">${sourceHtml(p)}</span></figcaption>
      </figure>`;
    }).join("");
    const fam = g.family;
    const fp = DATA.photos[fam.photo] || {};
    return `<div class="view guide-view">
      <div class="shell">
        <header class="page-head">
          <p class="eyebrow">${esc(g.eyebrow)}</p>
          <h1>${esc(g.title)}</h1>
          <p class="lede">${esc(g.lede)}</p>
        </header>
        <section class="guide-section" aria-labelledby="guide-big-title">
          <div class="guide-sec-head">
            <h2 id="guide-big-title">${esc(g.bigTitle)}</h2>
            <p>${esc(g.bigNote)}</p>
          </div>
          <div class="guide-big-grid">${g.big.map(guideFeature).join("")}</div>
        </section>
        <section class="guide-section" aria-labelledby="guide-more-title">
          <div class="guide-sec-head">
            <h2 id="guide-more-title">${esc(g.moreTitle)}</h2>
            <p>${esc(g.moreNote)}</p>
          </div>
          <div class="guide-more-grid">${g.more.map(guideMore).join("")}</div>
        </section>
        <section class="guide-section" aria-labelledby="guide-small-title">
          <div class="guide-sec-head">
            <h2 id="guide-small-title">${esc(g.smallTitle)}</h2>
            <p>${esc(g.smallNote)}</p>
          </div>
          <div class="guide-smalls">${tiles}</div>
        </section>
        <section class="guide-family" aria-labelledby="guide-family-title">
          <figure class="guide-family-figure">
            <img src="assets/plates/${esc(fam.photo)}.jpg" alt="${esc(fp.alt)}" loading="lazy" decoding="async">
          </figure>
          <div class="guide-family-copy">
            <p class="eyebrow no-rule">${esc(fam.kicker)}</p>
            <h2 id="guide-family-title">${esc(fam.title)}</h2>
            <p>${esc(fam.text)}</p>
            <p class="guide-family-credit">${esc(fp.credit || "Family photograph")}</p>
          </div>
        </section>
        <footer class="guide-end">
          <p>${esc(g.end)}</p>
          <div class="guide-end-actions">
            <a class="btn btn-solid" href="?tab=route" data-tab="route">The five days ${ARROW}</a>
            <button type="button" class="btn btn-quiet" data-tab="diary">Open the diary</button>
          </div>
        </footer>
      </div>
    </div>`;
  }

  /* ---------- Money & prep ---------- */

  function prepStats() {
    let total = 0, done = 0;
    DATA.lists.forEach((g) => g.items.forEach((it) => { total++; if (S.prep[it.id]) done++; }));
    return { total, done };
  }

  function prepGroupHtml(g) {
    const done = g.items.filter((it) => S.prep[it.id]).length;
    return `<section class="prep-card" aria-labelledby="prep-h-${g.id}">
      <div class="prep-card-head"><h3 id="prep-h-${g.id}">${esc(g.name)}</h3><span class="prep-card-count" data-group-count="${g.id}">${done} / ${g.items.length}</span></div>
      <p class="prep-card-lead">${esc(g.lead)}</p>
      <div class="prep-list">${g.items.map((it) => `<label class="prep-item">
        <input type="checkbox" data-prep="${esc(it.id)}" ${S.prep[it.id] ? "checked" : ""}>
        <span class="prep-box" aria-hidden="true"></span>
        <span class="prep-copy"><strong>${esc(it.t)}</strong><small>${esc(it.d)}</small></span>
      </label>`).join("")}</div>
    </section>`;
  }

  function viewMoney() {
    const m = DATA.money;
    const stats = prepStats();
    const byId = Object.fromEntries(DATA.lists.map((g) => [g.id, g]));
    const percent = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
    const staysTotal = m.stays.reduce((s, r) => s + r.amount, 0);
    return `<div class="view money-view">
      <div class="shell">
        <header class="page-head">
          <p class="eyebrow">The money</p>
          <h1>What the slow trip costs.</h1>
          <p class="lede">A rough budget for the whole family — the stay is booked, everything else is an allowance to plan by, not a quote. The buffer is part of the plan, not a failure.</p>
        </header>
        <div class="money-grid">
          <section class="ledger-card" aria-labelledby="total-label">
            <p class="total-label" id="total-label">Rough total · the four of us</p>
            <div class="total-money">${inr(m.total)}</div>
            <p class="total-sub">${DAYS} days · ${DATA.meta.nights} nights · the stay is booked; the rest is an estimate</p>
            <div class="stackbar" aria-hidden="true">${m.items.map((it) => `<span style="flex:${it.amount} 1 0;background:${it.color}" title="${esc(it.name)}"></span>`).join("")}</div>
            <div class="budget-list">${m.items.map((it) => `<div class="budget-row" style="--c:${it.color}"><span class="b-dot"></span><span><span class="b-name">${esc(it.name)}</span><span class="b-sub">${esc(it.sub)}</span></span><span class="b-amt">${inr(it.amount)}</span></div>`).join("")}</div>
            <p class="ledger-note">${esc(m.note)}</p>
          </section>
          <aside class="staybill" aria-labelledby="staybill-title">
            <p class="eyebrow no-rule">Where the nights fall</p>
            <h2 id="staybill-title">The beds</h2>
            <div class="bill-list">${m.stays.map((s) => `<div class="bill-row"><div><span class="br-name">${esc(s.name)}</span><span class="br-when">${esc(s.when)} · ${s.nights} night${s.nights === 1 ? "" : "s"}</span></div><span class="br-amt">${inr(s.amount)}</span></div>`).join("")}</div>
            <div class="bill-total"><small>Stays, ${DATA.meta.nights} nights</small><span>${inr(staysTotal)}</span></div>
            <p class="bill-note">Sun Bright Inn is booked for all four nights — Gori Shola Road, Charring Cross. Confirm the heater, hot water and parking with them. Everything else is an allowance, not a reservation.</p>
            <a class="bill-link" href="#prep">The before-we-go list ${ARROW}</a>
          </aside>
        </div>
        <section class="prep" id="prep" aria-labelledby="prep-title">
          <div class="prep-head">
            <div><p class="eyebrow">Before we go</p><h2 id="prep-title">The small list that makes it work.</h2><p>Tick things off as they happen. Ticks are kept on this phone only.</p></div>
            <div class="prep-count"><strong><span id="prep-done">${stats.done}</span> / ${stats.total}</strong><span id="prep-pct">${percent}% ticked off</span></div>
          </div>
          <div class="prep-bar"><i id="prep-bar-fill" style="width:${percent}%"></i></div>
          <div class="prep-cols">
            <div class="prep-col">${prepGroupHtml(byId.book)}${prepGroupHtml(byId.car)}</div>
            <div class="prep-col">${prepGroupHtml(byId.travel)}${prepGroupHtml(byId.pack)}</div>
          </div>
          <div class="prep-foot"><p>Ticks and diary pages stay on this phone. They are not shared between devices.</p><button type="button" class="text-btn" data-act="clear-prep" ${stats.done ? "" : "disabled"}>Clear all ticks</button></div>
        </section>
      </div>
    </div>`;
  }

  function updatePrepStats() {
    const stats = prepStats();
    const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
    const doneEl = document.getElementById("prep-done");
    const pctEl = document.getElementById("prep-pct");
    const bar = document.getElementById("prep-bar-fill");
    if (doneEl) doneEl.textContent = String(stats.done);
    if (pctEl) pctEl.textContent = `${pct}% ticked off`;
    if (bar) bar.style.width = pct + "%";
    DATA.lists.forEach((g) => {
      const el = document.querySelector(`[data-group-count="${g.id}"]`);
      if (el) el.textContent = `${g.items.filter((it) => S.prep[it.id]).length} / ${g.items.length}`;
    });
    const clear = document.querySelector('[data-act="clear-prep"]');
    if (clear) clear.disabled = stats.done === 0;
  }

  /* ---------- Rendering and moving around ---------- */

  function render() {
    let html = "";
    if (tab === "today") html = viewToday();
    else if (tab === "route") html = viewRoute();
    else if (tab === "guide") html = viewGuide();
    else if (tab === "diary") html = viewDiary();
    else html = viewMoney();
    main.innerHTML = html;
    updateChrome();
    if (tab === "today") centerTape();
  }

  function setTab(nextTab) {
    if (!TABS.includes(nextTab)) return;
    tab = nextTab;
    syncURL();
    render();
    jumpTop();
  }

  function setDay(nextDay, options) {
    const opts = options || {};
    const n = Math.max(1, Math.min(DAYS, Number(nextDay) || 1));
    day = n;
    tab = "today";
    syncURL();
    render();
    if (opts.focusEntry) {
      requestAnimationFrame(() => {
        const ta = document.querySelector("textarea[data-entry]");
        if (ta) {
          ta.scrollIntoView({ block: "center" });
          ta.focus({ preventScroll: true });
        }
      });
    } else {
      jumpTop();
    }
  }

  /* ---------- Sheets and little dialogs ---------- */

  let sheetContext = null;

  function sheetFrame(html, wide) {
    sheet.dataset.wide = wide ? "true" : "false";
    sheet.innerHTML = `<div class="sheet-panel">${'<button type="button" class="sheet-close" data-act="close-sheet" aria-label="Close">' + CLOSE + '</button>'}<div class="sheet-content">${html}</div></div>`;
  }

  function showSheet(html, options) {
    const opts = options || {};
    const wasOpen = sheet.open;
    sheetFrame(html, !!opts.wide);
    sheetContext = opts.context || null;
    if (!wasOpen) {
      sheet.showModal();
      document.body.classList.add("no-scroll");
      history.pushState({ ootySheet: true }, "", location.href);
    }
    const closeButton = sheet.querySelector(".sheet-close");
    if (closeButton && opts.focusAct) {
      const target = sheet.querySelector(`[data-act="${opts.focusAct}"]`);
      (target || closeButton).focus();
    }
  }

  function stopSheetHtml(dayN, i) {
    const d = DATA.days[dayN - 1];
    const s = d.timeline[i];
    const done = isDone(dayN, i), skip = isSkipped(dayN, i);
    const prev = i > 0 ? `<button type="button" class="text-btn" data-act="stop-nav" data-day="${dayN}" data-i="${i - 1}">← ${esc(d.timeline[i - 1].name)}</button>` : "";
    const next = i < d.timeline.length - 1 ? `<button type="button" class="text-btn" data-act="stop-nav" data-day="${dayN}" data-i="${i + 1}">${esc(d.timeline[i + 1].name)} →</button>` : "";
    return `<div class="sheet-body">
      <p class="sheet-meta">Day ${pad(dayN)} · ${fmtDate(d.date)} · ${esc(s.time)}</p>
      <h2 id="sheet-title">${esc(s.name)}</h2>
      <p class="sheet-text">${esc(s.text)}</p>
      ${s.tip ? `<div class="sheet-tip"><b>Practical note</b><p>${esc(s.tip)}</p></div>` : ""}
      <div class="sheet-actions">
        ${s.q ? `<a class="btn btn-solid" href="${mapUrl(s.q)}" target="_blank" rel="noopener">Open in Maps <span aria-hidden="true">↗</span></a>` : ""}
        <button type="button" class="btn btn-quiet" data-act="toggle" data-day="${dayN}" data-i="${i}">${done ? "Put it back on the list" : "Mark it done"}</button>
        <button type="button" class="btn btn-quiet" data-act="skip" data-day="${dayN}" data-i="${i}">${skip ? "Unskip" : "Skip this one"}</button>
      </div>
      ${prev || next ? `<div class="sheet-nav">${prev}${next}</div>` : ""}
      <div class="sheet-nav"><button type="button" class="text-btn" data-act="close-sheet">Close</button></div>
    </div>`;
  }

  function openStop(dayN, i, options) {
    const opts = options || {};
    const exists = DATA.days[dayN - 1] && DATA.days[dayN - 1].timeline[i];
    if (!exists) return;
    showSheet(stopSheetHtml(dayN, i), { context: { type: "stop", day: dayN, i }, focusAct: opts.focusAct || "" });
  }

  function closeSheet() {
    if (sheet.open) sheet.close();
  }

  sheet.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    sheetContext = null;
    if (history.state && history.state.ootySheet) history.back();
  });
  sheet.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeSheet();
  });
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) closeSheet();
  });
  window.addEventListener("popstate", () => {
    if (sheet.open && !(history.state && history.state.ootySheet)) sheet.close();
  });

  function creditsHtml() {
    const pics = Object.entries(DATA.photos).map(([key, ph]) => `<div class="credit"><b>${esc(ph.label)}</b><span>${sourceHtml(ph)}</span></div>`).join("");
    return `<div class="sheet-body">
      <p class="sheet-meta">Sources &amp; licences</p>
      <h2 id="sheet-title">Photographs &amp; credits</h2>
      <p class="sheet-text">The place photographs were cropped, resized and gently graded for this notebook. The two family photographs are our own. Hover or tap the credits for the original pages.</p>
      <div class="credit-list">${pics}</div>
      <hr class="sheet-rule">
      <p class="sheet-text">Type: Newsreader and IBM Plex, both under the SIL Open Font License. Planning notes, opening times and the train timetable were checked in December 2026 — confirm them before you book.</p>
    </div>`;
  }

  function openCredits() {
    showSheet(creditsHtml(), { context: { type: "credits" } });
  }

  function openDiaryBook() {
    showSheet(readDiaryHtml(), { wide: true, context: { type: "diary-read" } });
  }

  /* ---------- Actions ---------- */

  function toggleDone(dayN, i) {
    const k = stopKey(dayN, i);
    let nowDone;
    if (S.done[k]) { delete S.done[k]; nowDone = false; }
    else { S.done[k] = true; delete S.skip[k]; nowDone = true; }
    saveState();
    render();
    if (sheet.open && sheetContext && sheetContext.type === "stop") openStop(dayN, i, { focusAct: "toggle" });
    toast(nowDone ? "Marked done." : "Back on the list.");
  }

  function toggleSkip(dayN, i) {
    const k = stopKey(dayN, i);
    let nowSkipped;
    if (S.skip[k]) { delete S.skip[k]; nowSkipped = false; }
    else { S.skip[k] = true; delete S.done[k]; nowSkipped = true; }
    saveState();
    render();
    if (sheet.open && sheetContext && sheetContext.type === "stop") openStop(dayN, i, { focusAct: "skip" });
    toast(nowSkipped ? "Skipped for now." : "Back on the list.");
  }

  function clearEntry(dayN) {
    if (!entryText(dayN).trim()) return;
    if (!window.confirm("Clear this page? The words will go.")) return;
    delete S.entries[dayN];
    saveState();
    const ta = document.querySelector(`textarea[data-entry="${dayN}"]`);
    if (ta) ta.value = "";
    const status = document.querySelector(`[data-entry-state="${dayN}"]`);
    if (status) status.textContent = "An empty page";
    const btn = document.querySelector(`[data-act="clear-entry"][data-day="${dayN}"]`);
    if (btn) btn.disabled = true;
    toast("The page is blank again.");
  }

  function clearPrep() {
    const stats = prepStats();
    if (!stats.done) return;
    if (!window.confirm(`Clear all ${stats.done} ticked items?`)) return;
    S.prep = {};
    saveState();
    render();
    toast("All ticks cleared.");
  }

  function updateEntryState(dayN, text) {
    const status = document.querySelector(`[data-entry-state="${dayN}"]`);
    if (status) status.textContent = text == null ? (entryText(dayN).trim() ? "Saved on this phone" : "An empty page") : text;
    const btn = document.querySelector(`[data-act="clear-entry"][data-day="${dayN}"]`);
    if (btn) btn.disabled = !entryText(dayN).trim();
  }

  /* ---------- Event wiring ---------- */

  document.addEventListener("click", (e) => {
    const el = e.target.closest ? e.target.closest("button, a") : null;
    if (!el) return;

    if (el.dataset.tab && !el.dataset.act) {
      e.preventDefault();
      setTab(el.dataset.tab);
      return;
    }

    const act = el.dataset.act;
    if (!act) return;
    const dayN = Number(el.dataset.day);
    const i = Number(el.dataset.i);

    if (act === "go-day") {
      e.preventDefault();
      setDay(dayN);
    } else if (act === "open-diary-day") {
      e.preventDefault();
      if (sheet.open) closeSheet();
      setDay(dayN, { focusEntry: true });
    } else if (act === "stop") {
      openStop(dayN, i);
    } else if (act === "toggle") {
      toggleDone(dayN, i);
    } else if (act === "skip") {
      toggleSkip(dayN, i);
    } else if (act === "stop-nav") {
      openStop(dayN, i);
    } else if (act === "close-sheet") {
      closeSheet();
    } else if (act === "credits") {
      openCredits();
    } else if (act === "read-diary") {
      openDiaryBook();
    } else if (act === "filter") {
      diaryFilter = el.dataset.filter === "all" ? "all" : Number(el.dataset.filter);
      render();
    } else if (act === "clear-entry") {
      clearEntry(dayN);
    } else if (act === "clear-prep") {
      clearPrep();
    }
  });

  document.addEventListener("change", (e) => {
    const cb = e.target.closest ? e.target.closest("input[data-prep]") : null;
    if (!cb) return;
    if (cb.checked) S.prep[cb.dataset.prep] = true;
    else delete S.prep[cb.dataset.prep];
    saveState();
    updatePrepStats();
  });

  document.addEventListener("input", (e) => {
    const ta = e.target.closest ? e.target.closest("textarea[data-entry]") : null;
    if (!ta) return;
    const n = Number(ta.dataset.entry);
    S.entries[n] = ta.value;
    saveState();
    updateEntryState(n, "Saved on this phone");
  });

  window.addEventListener("pagehide", saveState);

  /* ---------- Off we go ---------- */

  updateThemeButton();
  render();
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
