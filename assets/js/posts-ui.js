/* Case posts: blog-style card list + reader dialog.
   Data: assets/js/posts.js (window.POSTS). Deep link: index.html#post-<id> */
(function () {
  "use strict";
  var doc = document, posts = window.POSTS || [], tech = (window.PORTFOLIO && window.PORTFOLIO.tech) || {};
  var list = doc.getElementById("post-list"), tabs = doc.getElementById("post-tabs"), dlg = doc.getElementById("post-reader");
  if (!list || !dlg) return;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var GROUPS = { quintet: "퀸텟시스템즈", mosiler: "모시러", side: "개인 의뢰" };
  function orgShort(p) { return p.group === "quintet" ? "퀸텟시스템즈" : p.group === "mosiler" ? "모시러 · 프리랜서" : "개인 의뢰 · 프리랜서"; }
  function icons(keys, n) {
    return keys.filter(function (k) { return tech[k] && tech[k][1]; }).slice(0, n).map(function (k) {
      return '<img src="assets/icons/' + tech[k][1] + '.svg" alt="" title="' + esc(tech[k][0]) + '" width="16" height="16" loading="lazy">';
    }).join("");
  }
  function badges(keys) {
    return '<ul class="badges" aria-label="사용 기술">' + keys.map(function (k) {
      var t = tech[k]; if (!t) return "";
      return '<li class="badge">' + (t[1] ? '<img src="assets/icons/' + t[1] + '.svg" alt="" width="14" height="14">' : '<span class="dot" aria-hidden="true"></span>') + esc(t[0]) + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- list ---------- */
  list.innerHTML = posts.map(function (p) {
    return '<li data-group="' + p.group + '"' + (p.pin ? ' data-pin="1"' : "") + '>' +
      '<a class="post-card" href="#post-' + p.id + '" data-post="' + p.id + '">' +
      '<span class="post-thumb"><img src="' + esc(p.thumb) + '" alt="" width="800" height="450" loading="lazy">' + "</span>" +
      '<span class="post-info">' +
      '<span class="post-kicker"><span class="k">' + (p.pin ? '<i class="pin">대표</i>' : "") + esc(p.kind) + "</span><span>" + esc(p.period) + "</span></span>" +
      '<span class="post-title">' + esc(p.title) + "</span>" +
      '<span class="post-sum">' + esc(p.summary) + "</span>" +
      (p.result ? '<span class="post-result">' + esc(p.result) + "</span>" : "") +
      "</span>" +
      '<span class="post-foot"><span class="org"><b>' + esc(p.no) + "</b> · " + esc(orgShort(p)) + '</span><span class="tech" aria-hidden="true">' + icons(p.tech, 4) + "</span></span>" +
      "</a></li>";
  }).join("");

  /* ---------- tabs ---------- */
  if (tabs) {
    var defs = [["all", "전체"], ["pin", "대표 사례"], ["quintet", "퀸텟시스템즈"], ["mosiler", "모시러"], ["side", "개인 의뢰"]];
    var items = Array.prototype.slice.call(list.children);
    var match = function (li, id) { return id === "all" || (id === "pin" ? li.hasAttribute("data-pin") : li.getAttribute("data-group") === id); };
    tabs.innerHTML = defs.map(function (d, i) {
      var n = items.filter(function (li) { return match(li, d[0]); }).length;
      return '<button type="button" class="chip" data-tab="' + d[0] + '" aria-pressed="' + (i === 0) + '">' + d[1] + '<span class="n">' + n + "</span></button>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return;
      var id = b.getAttribute("data-tab");
      Array.prototype.forEach.call(tabs.children, function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      items.forEach(function (li) { li.hidden = !match(li, id); });
    });
  }

  /* ---------- reader ---------- */
  var scroller = dlg.querySelector(".reader-scroll"), inner = dlg.querySelector(".reader-in"), crumb = dlg.querySelector(".crumb");
  var prevBtn = dlg.querySelector("[data-prev]"), nextBtn = dlg.querySelector("[data-next]");
  var current = -1, opener = null;

  function render(i) {
    var p = posts[i]; current = i;
    var prev = posts[i - 1], next = posts[i + 1];
    crumb.innerHTML = "<b>" + esc(p.no) + "</b>" + esc(GROUPS[p.group]) + " · " + esc(p.title);
    prevBtn.disabled = !prev; nextBtn.disabled = !next;
    inner.innerHTML =
      '<header class="post-h">' +
        '<p class="kicker"><span class="k">' + esc(p.kind) + "</span><span>" + esc(GROUPS[p.group]) + "</span><span>" + esc(p.period) + "</span></p>" +
        '<h2 id="reader-title">' + esc(p.heading) + "</h2>" +
        '<p class="lead">' + esc(p.lead || p.summary) + "</p>" +
      "</header>" +
      '<dl class="post-meta">' +
        "<div><dt>소속</dt><dd>" + esc(p.org) + "</dd></div>" +
        "<div><dt>기간</dt><dd>" + esc(p.period) + "</dd></div>" +
        "<div><dt>프로젝트</dt><dd>" + esc(p.project) + "</dd></div>" +
        "<div><dt>역할</dt><dd>" + esc(p.role) + "</dd></div>" +
        '<div class="wide">' + badges(p.tech) + (p.status ? '<span class="status is-pending">' + esc(p.status) + "</span>" : "") + "</div>" +
      "</dl>" +
      '<div class="post-body">' + p.body + "</div>" +
      '<footer class="post-end">' +
        (p.detail ? '<a class="btn btn--sm post-more" href="' + esc(p.detail) + '">문제·원인·대안·검증 과정 자세히 보기 <span class="arrow" aria-hidden="true">→</span></a>' : "") +
        '<div class="post-nav">' +
          '<button type="button" class="prev" data-go="' + (i - 1) + '"' + (prev ? "" : " disabled") + "><span>← 이전 사례</span>" + (prev ? esc(prev.title) : "") + "</button>" +
          '<button type="button" class="next" data-go="' + (i + 1) + '"' + (next ? "" : " disabled") + "><span>다음 사례 →</span>" + (next ? esc(next.title) : "") + "</button>" +
        "</div>" +
      "</footer>";
    scroller.scrollTop = 0;
  }
  function indexOf(id) { for (var i = 0; i < posts.length; i++) if (posts[i].id === id) return i; return -1; }
  function open(id, push) {
    var i = indexOf(id); if (i < 0) return false;
    render(i);
    if (!dlg.open) {
      opener = doc.activeElement;
      if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
      doc.body.style.overflow = "hidden";
    }
    var h = "#post-" + id;
    if (location.hash !== h) { if (push) history.pushState({ post: id }, "", h); else history.replaceState(history.state, "", h); }
    scroller.focus({ preventScroll: true });
    return true;
  }
  function close() { if (dlg.open) { if (typeof dlg.close === "function") dlg.close(); else { dlg.removeAttribute("open"); dlg.dispatchEvent(new Event("close")); } } }
  dlg.addEventListener("close", function () {
    if (!doc.querySelector("dialog[open]")) doc.body.style.overflow = "";
    if (location.hash.indexOf("#post-") === 0) {
      if (history.state && history.state.post) history.back();   /* opened from the list: closing = going back */
      else history.replaceState(null, "", location.pathname + location.search);
    }
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.closest("[data-reader-close]")) { close(); return; }
    var g = e.target.closest("[data-go]"); if (g && !g.disabled) { var p = posts[+g.getAttribute("data-go")]; if (p) open(p.id, false); return; }
    if (e.target.closest("[data-prev]") && current > 0) { open(posts[current - 1].id, false); return; }
    if (e.target.closest("[data-next]") && current < posts.length - 1) { open(posts[current + 1].id, false); return; }
    /* images inside a post open in the lightbox */
    var img = e.target.closest(".post-body img");
    if (img) {
      var lb = doc.getElementById("lightbox"); if (!lb) return;
      var cap = (img.closest("figure") && img.closest("figure").querySelector("figcaption")) ? img.closest("figure").querySelector("figcaption").textContent : img.alt;
      var li = lb.querySelector("img"); li.src = img.currentSrc || img.src; li.alt = img.alt;
      lb.querySelector("h2").textContent = cap || "";
      lb.querySelector(".orig").href = img.getAttribute("src");
      if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    }
  });
  dlg.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("input,textarea")) return;
    if (e.key === "ArrowLeft" && current > 0) open(posts[current - 1].id, false);
    if (e.key === "ArrowRight" && current < posts.length - 1) open(posts[current + 1].id, false);
  });

  /* any link to #post-<id> (cards, metrics, timeline, practice rows) opens the reader */
  doc.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#post-"], [data-post]'); if (!a || dlg.contains(a)) return;
    var id = a.getAttribute("data-post") || a.getAttribute("href").slice(6);
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (open(id, true)) e.preventDefault();
  });
  function fromHash() {
    if (location.hash.indexOf("#post-") === 0) open(decodeURIComponent(location.hash.slice(6)), false);
    else close();
  }
  window.addEventListener("popstate", fromHash);
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
