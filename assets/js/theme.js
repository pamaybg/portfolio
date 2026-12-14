/* Theme: dark / light. Loaded in <head> (not deferred) so the right colors apply before first paint.
   Saved choice wins; otherwise the OS setting is followed. */
(function () {
  var KEY = "portfolio-theme", root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function system() { return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; }
  function apply(t) {
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "light" ? "#FFFFFF" : "#09090B");
    var btns = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", String(t === "light"));
      btns[i].setAttribute("aria-label", t === "light" ? "다크 모드로 전환" : "라이트 모드로 전환");
      btns[i].title = btns[i].getAttribute("aria-label");
    }
  }
  var q = (location.search.match(/[?&]theme=(light|dark)/) || [])[1];   /* ?theme=light|dark : 링크로 테마 지정(저장하지 않음) */
  apply(q || saved() || system());
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: light)");
    var onSys = function () { if (!saved()) apply(system()); };
    if (mq.addEventListener) mq.addEventListener("change", onSys); else if (mq.addListener) mq.addListener(onSys);
  }
  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-theme"));
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".theme-toggle"); if (!b) return;
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      try { localStorage.setItem(KEY, next); } catch (err) {}
      apply(next);
    });
  });
})();
