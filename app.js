/* Mahmoud Gebril — portfolio
   Three small jobs: remember the theme, remember the language, reveal on scroll.
   Loaded with `defer`, so it never blocks rendering. */
(function () {
  "use strict";

  var root = document.documentElement;
  var isArabic = root.lang === "ar";

  /* ---------------------------------------------------------- theme */
  var themeBtn = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");

  function labelFor(theme) {
    // the button says what you will get, not what you are looking at
    if (isArabic) return theme === "dark" ? "فاتح" : "داكن";
    return theme === "dark" ? "Light" : "Dark";
  }

  function paintTheme(theme) {
    root.dataset.theme = theme;
    if (themeLabel) themeLabel.textContent = labelFor(theme);
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(theme === "light"));
  }

  paintTheme(root.dataset.theme === "light" ? "light" : "dark");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      paintTheme(next);
      try { localStorage.setItem("mg-theme", next); } catch (e) { /* private mode */ }
    });
  }

  /* ------------------------------------------------------- language */
  /* The toggle is a real link, so it works with JS disabled and search
     engines see two crawlable pages. All this does is remember the choice. */
  var langLink = document.getElementById("lang-toggle");
  if (langLink) {
    langLink.addEventListener("click", function () {
      try {
        localStorage.setItem("mg-lang", isArabic ? "en" : "ar");
        // clear the guard so the redirect can fire again on a later visit
        sessionStorage.removeItem("mg-redirected");
      } catch (e) { /* private mode */ }
    });
  }

  /* --------------------------------------------------------- reveal */
  var targets = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    // leave everything visible; no .js class, so CSS never hides it
    targets.forEach(function (el) { el.classList.add("in"); });
  } else {
    // opt in to the hidden-then-fade behaviour only now that it can be undone
    root.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);   // one-shot: no work once it has appeared
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
