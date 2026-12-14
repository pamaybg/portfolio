/* Portfolio interactions — vanilla JS, no build
   Load order on every page: approvals.js → data.js → main.js (all deferred-safe, end of <body>) */
(function () {
  "use strict";
  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var base = doc.body.getAttribute("data-base") || "";
  var data = window.PORTFOLIO;
  var approvals = window.PORTFOLIO_APPROVALS || { images: {} };
  var PENDING = approvals.pendingLabel || "공개 승인 후 게시";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- public-approval gate ----------
     Images listed as false in approvals.js are never requested; a placeholder of the same aspect ratio is shown instead.
     Images not listed are treated as public. */
  function fileOf(src) { return String(src).split(/[?#]/)[0].split("/").pop(); }
  function approved(src) { return approvals.images[fileOf(src)] !== false; }
  function placeholder(w, h) {
    var ar = w && h ? ' style="--ar:' + w + " / " + h + '"' : "";
    return '<span class="ph-screen"' + ar + ' role="img" aria-label="' + esc(PENDING) + '">' + esc(PENDING) + "</span>";
  }
  /* static markup: <img data-src="…" width height>  */
  function gateImages(root) {
    $$("img[data-src]", root).forEach(function (img) {
      var src = img.getAttribute("data-src");
      img.removeAttribute("data-src");
      if (approved(src)) { img.setAttribute("src", src); return; }
      var btn = img.closest("[data-zoom]");
      if (btn) {
        btn.removeAttribute("data-zoom");
        btn.classList.add("is-restricted");
        btn.setAttribute("aria-disabled", "true");
        btn.setAttribute("aria-label", (btn.getAttribute("data-caption") || "") + " · " + PENDING);
      }
      var holder = doc.createElement("span");
      holder.innerHTML = placeholder(img.getAttribute("width"), img.getAttribute("height"));
      img.parentNode.replaceChild(holder.firstChild, img);
    });
    /* screens rail: hide groups with no public screen; hide the whole block if nothing is left */
    $$(".screens .screen-group", root).forEach(function (g) { if (!$("img", g)) g.hidden = true; });
    var rail = $(".screens", root);
    if (rail && !$$(".screen-group:not([hidden])", rail).length) {
      $$("[data-screens]", root).forEach(function (el) { el.hidden = true; });
    }
  }

  /* ---------- tech badges ---------- */
  function badge(key) {
    var t = data && data.tech[key]; if (!t) return "";
    return '<li class="badge">' + (t[1] ? '<img src="' + base + "assets/icons/" + t[1] + '.svg" alt="" width="14" height="14" loading="lazy">' : '<span class="dot" aria-hidden="true"></span>') + esc(t[0]) + "</li>";
  }
  function badges(keys) { return '<ul class="badges" aria-label="사용 기술">' + (keys || []).map(badge).join("") + "</ul>"; }
  /* static pages: <ul class="badges" data-tech="a,b,c"></ul> */
  $$("[data-tech]").forEach(function (el) {
    el.setAttribute("aria-label", "사용 기술");
    el.innerHTML = el.getAttribute("data-tech").split(",").map(function (k) { return badge(k.trim()); }).join("");
  });

  /* ---------- header + mobile nav ---------- */
  var header = $(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    nav.classList.toggle("is-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setNav(false); toggle.focus(); } });
    doc.addEventListener("click", function (e) { if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) setNav(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setNav(false); });
  }

  /* ---------- scroll spy ---------- */
  function spy(links, scroller) {
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { var id = a.getAttribute("href").split("#")[1]; var el = id && doc.getElementById(id); if (el) map[id] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var a = map[en.target.id]; if (!a) return;
        links.forEach(function (x) { x.removeAttribute("aria-current"); });
        a.setAttribute("aria-current", "true");
        if (scroller) {
          /* keep the active item visible inside the horizontally scrolling sub-nav */
          var left = scroller.scrollLeft + a.getBoundingClientRect().left - scroller.getBoundingClientRect().left - 24;
          scroller.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
        }
      });
    }, { rootMargin: "-30% 0px -65% 0px" });
    Object.keys(map).forEach(function (id) { io.observe(doc.getElementById(id)); });
  }
  spy($$('#site-nav a[href^="#"]'));
  var sub = $(".case-subnav ol"); if (sub) spy($$("a", sub), sub);

  /* ---------- featured showcase ---------- */
  var featuredEl = $("#featured-list"), addlEl = $("#addl-list"), filtersEl = $("#filters");
  function markOf(p) {
    if (p.client) return { m: p.client, l: "고객사 · " + p.org + " 재직 중 수행" };
    if (p.contract === "개인 의뢰") return { m: "개인 의뢰", l: "프리랜서 · 지인 소개" };
    if (p.contract.indexOf("외주") > -1) return { m: p.service, l: p.contract };
    return { m: p.org, l: p.contract + " · " + p.service };
  }
  if (data && featuredEl) {
    featuredEl.innerHTML = data.featured.map(function (p, i) {
      var mk = markOf(p);
      return '<li class="reveal' + (i === 0 ? " is-feature" : "") + '" data-tags="' + esc(p.tags.join(" ")) + '">' +
        '<a class="pcard" href="' + esc(base + p.href) + '">' +
        '<span class="pcard-cover" style="display:block;view-transition-name:cover-' + esc(p.no) + '">' + p.cover + "</span>" +
        '<span class="pcard-body">' +
        '<span class="pcard-top"><span class="wm-row"><span class="wm">' + esc(mk.m) + '</span><span class="wm-label">' + esc(mk.l) + '</span></span><span class="pcard-no">CASE ' + esc(p.no) + "</span></span>" +
        '<span class="pcard-title" style="display:block">' + esc(p.title) + "</span>" +
        '<span class="pcard-meta"><span>' + esc(p.type) + "</span><span>" + esc(p.meta.split(" · ").pop()) + "</span></span>" +
        '<span class="pcard-role" style="display:block">' + esc(p.role) + "</span>" +
        '<span class="pcard-result"><span class="v">' + p.figure + '</span><span class="k">' + esc(p.figNote) + "</span></span>" +
        '<span class="pcard-foot">' + badges(p.tech) + '<span class="pcard-go" aria-hidden="true">→</span></span>' +
        "</span></a></li>";
    }).join("");
  }

  /* ---------- additional work cards ---------- */
  function phoneHTML(src, cap) {
    return '<button type="button" class="phone" data-zoom="' + esc(src) + '" data-caption="' + esc(cap) + '" aria-label="' + esc(cap) + ' 확대">' +
      '<span class="screen" style="display:block"><img src="' + esc(src) + '" alt="' + esc(cap) + '" loading="lazy"></span></button>';
  }
  if (data && addlEl) {
    addlEl.innerHTML = data.additional.map(function (p) {
      var th = p.thumb || {};
      var inner = th.shot && approved(th.shot)
        ? '<span class="phone" style="display:block"><span class="screen" style="display:block"><img src="' + esc(base + th.shot) + '" alt="" loading="lazy"></span></span>'
        : '<span class="small">' + esc(th.small) + '</span><span class="big">' + (th.big || "") + "</span>";
      return '<li class="reveal" data-tags="' + esc(p.tags.join(" ")) + '"><button type="button" class="acard" data-open="' + esc(p.id) + '" aria-haspopup="dialog">' +
        '<span class="acard-thumb" style="display:block">' + inner + (p.client ? '<span class="wm">' + esc(p.client) + "</span>" : "") + "</span>" +
        '<span class="acard-body"><span class="no">' + esc(p.no) + '</span><span class="t">' + esc(p.title) + '</span><span class="d">' + esc(p.short) + '</span><span class="o">' + esc(p.org + " · " + p.period) + "</span></span></button></li>";
    }).join("");
  }

  /* gate static images + the rendered cover markup */
  gateImages(doc);

  /* ---------- filters ---------- */
  if (data && filtersEl) {
    var all = $$("#featured-list > [data-tags], #addl-list > [data-tags]");
    var has = function (el, id) { return id === "all" || el.getAttribute("data-tags").split(" ").indexOf(id) > -1; };
    var count = function (id) { return all.filter(function (el) { return has(el, id); }).length; };
    filtersEl.innerHTML = data.filters.map(function (f, i) {
      return '<button type="button" class="chip" data-filter="' + esc(f.id) + '" aria-pressed="' + (i === 0) + '">' + esc(f.label) + '<span class="n">' + count(f.id) + "</span></button>";
    }).join("");
    filtersEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]"); if (!b || b.getAttribute("aria-pressed") === "true") return;
      var id = b.getAttribute("data-filter");
      $$(".chip", filtersEl).forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      var apply = function () {
        all.forEach(function (el) { el.hidden = !has(el, id); el.classList.add("is-in"); });
        [featuredEl, addlEl].forEach(function (list) {
          var empty = list && list.nextElementSibling;
          if (empty && empty.classList.contains("empty")) empty.hidden = $$("[data-tags]:not([hidden])", list).length > 0;
        });
      };
      if (doc.startViewTransition && !reduce) quiet(doc.startViewTransition(apply)); else apply();
      var live = $("#filter-status"); if (live) live.textContent = b.firstChild.textContent + " 필터 적용 · " + count(id) + "개 사례";
    });
  }
  function quiet(vt) { if (!vt) return; ["ready", "finished", "updateCallbackDone"].forEach(function (k) { if (vt[k] && vt[k].catch) vt[k].catch(function () {}); }); }

  /* ---------- dialogs ---------- */
  var focusStack = [];
  function openDialog(dlg) {
    if (dlg.open) return;
    focusStack.push(doc.activeElement);
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    doc.body.style.overflow = "hidden";
  }
  function closeDialog(dlg) {
    if (typeof dlg.close === "function") { dlg.close(); return; }
    dlg.removeAttribute("open");
    dlg.dispatchEvent(new Event("close"));   /* old browsers without <dialog> support */
  }
  $$("dialog").forEach(function (dlg) {
    dlg.addEventListener("close", function () {
      if (!$$("dialog[open]").length) doc.body.style.overflow = "";
      if (dlg.id === "project-dialog" && location.hash.indexOf("#more-") === 0) history.replaceState(null, "", location.pathname + location.search);
      var f = focusStack.pop(); if (f && f.focus) f.focus();
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-close]")) closeDialog(dlg); });
  });

  var pDlg = $("#project-dialog");
  function shotsHTML(items) {
    var pub = items.filter(function (s) { return approved(s[0]); });
    var pending = items.length - pub.length;
    var html = pub.length ? '<div class="shots" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:22px">' + pub.map(function (s) { return '<figure class="shot">' + phoneHTML(base + s[0], s[1]) + "<figcaption>" + esc(s[1]) + "</figcaption></figure>"; }).join("") + "</div>" : "";
    if (pending) html += '<p class="note shots-pending"><span class="h">Screens</span>구현 화면 ' + pending + "장은 " + esc(PENDING) + "합니다. 화면 목록 — " + esc(items.filter(function (s) { return !approved(s[0]); }).map(function (s) { return s[1]; }).join(" · ")) + "</p>";
    return html;
  }
  function renderBlock(b) {
    switch (b.type) {
      case "p": return '<p style="color:var(--text-2);font-size:16px">' + esc(b.text) + "</p>";
      case "kv": return '<dl class="kv">' + b.items.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>";
      case "points": return '<ul class="points">' + b.items.map(function (r) { return "<li><span><strong>" + esc(r[0]) + "</strong>" + esc(r[1]) + "</span></li>"; }).join("") + "</ul>";
      case "flow": return '<ol class="flow">' + b.steps.map(function (s, i) { return "<li" + (s[2] ? ' class="is-acc"' : "") + '><span class="k">' + String(i + 1).padStart(2, "0") + '</span><span class="t">' + esc(s[0]) + "</span><span>" + esc(s[1]) + "</span></li>"; }).join("") + "</ol>";
      case "table": return '<figure class="figure"><div class="fig-body fig-scroll"><table class="decision" style="min-width:560px"><thead><tr>' + b.head.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + esc(c) + "</th>" : "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" + (b.caption ? "<figcaption>" + esc(b.caption) + "</figcaption>" : "") + "</figure>";
      case "note": return '<p class="note"><span class="h">' + esc(b.label) + "</span>" + esc(b.text) + "</p>";
      case "shots": return shotsHTML(b.items);
    }
    return "";
  }
  function openProject(id) {
    if (!pDlg || !data) return false;
    var p = data.additional.filter(function (x) { return x.id === id; })[0]; if (!p) return false;
    $(".eyebrow", pDlg).innerHTML = '<span class="idx">' + esc(p.no) + "</span><span>Additional Work</span>" + (p.client ? '<span class="wm" style="text-transform:none;letter-spacing:0;font-family:var(--sans)">' + esc(p.client) + "</span>" : "");
    $("h2", pDlg).textContent = p.title;
    $(".dlg-meta", pDlg).innerHTML = [p.org, p.period, p.role].filter(Boolean).map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("");
    $(".dlg-body", pDlg).innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center">' + (p.status ? '<span class="status' + (p.pending ? " is-pending" : "") + '">' + esc(p.status) + "</span>" : "") + badges(p.tech) + "</div>" + p.blocks.map(renderBlock).join("");
    openDialog(pDlg);
    pDlg.scrollTop = 0;
    if (location.hash !== "#more-" + id) history.replaceState(null, "", "#more-" + id);
    return true;
  }
  doc.addEventListener("click", function (e) {
    var b = e.target.closest("[data-open]");
    if (b && openProject(b.getAttribute("data-open"))) e.preventDefault();
  });
  function fromHash() {
    if (location.hash.indexOf("#more-") === 0) { openProject(decodeURIComponent(location.hash.slice(6))); }
    else if (pDlg && pDlg.open) closeDialog(pDlg);
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  var lb = $("#lightbox");
  doc.addEventListener("click", function (e) {
    var z = e.target.closest("[data-zoom]"); if (!z || !lb) return;
    var src = z.getAttribute("data-zoom"), cap = z.getAttribute("data-caption") || "";
    var img = $("img", lb); img.src = src; img.alt = cap;
    $("h2", lb).textContent = cap;
    $(".orig", lb).href = src;
    openDialog(lb);
  });

  /* ---------- tech tooltips: keep inside the viewport; tap to toggle on touch ---------- */
  function placeTip(tile) {
    var tip = $(".tip", tile); if (!tip) return;
    tip.style.setProperty("--tip-shift", "0px");
    var r = tip.getBoundingClientRect(), vw = doc.documentElement.clientWidth, pad = 16, shift = 0;
    if (r.right > vw - pad) shift = vw - pad - r.right;
    if (r.left + shift < pad) shift = pad - r.left;
    tip.style.setProperty("--tip-shift", Math.round(shift) + "px");
  }
  $$(".tile").forEach(function (tile) {
    if (!$(".tip", tile)) return;
    ["mouseenter", "focus"].forEach(function (ev) { tile.addEventListener(ev, function () { requestAnimationFrame(function () { placeTip(tile); }); }); });
    tile.addEventListener("click", function () {
      var on = !tile.classList.contains("is-tip");
      $$(".tile.is-tip").forEach(function (t) { t.classList.remove("is-tip"); });
      tile.classList.toggle("is-tip", on);
      if (on) placeTip(tile);
    });
    tile.addEventListener("blur", function () { tile.classList.remove("is-tip"); });
  });

  /* ---------- interactive diagrams ---------- */
  $$("[data-diagram]").forEach(function (fig) {
    var note = $(".dg-note", fig); if (!note) return;
    var initial = note.innerHTML;
    var nodes = $$("[data-note]", fig);
    function show(n) {
      nodes.forEach(function (x) { x.classList.toggle("is-active", x === n); });
      note.innerHTML = n ? "<span><b>" + esc(n.getAttribute("data-title") || "") + "</b>" + (n.getAttribute("data-title") ? " — " : "") + esc(n.getAttribute("data-note")) + "</span>" : initial;
    }
    note.setAttribute("aria-live", "polite");
    nodes.forEach(function (n) {
      n.setAttribute("tabindex", "0");
      if (n.tagName.toLowerCase() === "g") { n.setAttribute("role", "button"); n.setAttribute("aria-label", (n.getAttribute("data-title") || "") + ": " + n.getAttribute("data-note")); }
      n.addEventListener("mouseenter", function () { show(n); });
      n.addEventListener("focus", function () { show(n); });
      n.addEventListener("click", function () { show(n); });
      n.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(n); } });
    });
    fig.addEventListener("mouseleave", function () { if (!fig.contains(doc.activeElement)) show(null); });
  });

  /* ---------- motion ---------- */
  if (reduce) $$("svg").forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  if (!reduce && "IntersectionObserver" in window) {
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); rv.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach(function (el) { rv.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
  window.addEventListener("beforeprint", function () { $$(".reveal").forEach(function (el) { el.classList.add("is-in"); }); });
})();
