// Ammar Elfeky — portfolio
// Small vanilla script: the sequencer visual, the theme switch, the scroll reveal.

(function () {
  "use strict";

  /* ---- sequencer visual inside the groovebox card ---------------------- */

  var grid = document.getElementById("seq-grid");
  if (grid) {
    // four rows of sixteen steps: kick, snare, closed hat, tom
    var rows = [
      [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0]
    ];

    var fragment = document.createDocumentFragment();

    rows.forEach(function (row, rowIndex) {
      row.forEach(function (on, stepIndex) {
        var cell = document.createElement("span");
        if (stepIndex % 4 === 0) cell.className = "beat";
        if (on) {
          cell.className += " on";
          if (rowIndex === 2) cell.className += " accent2";
        }
        fragment.appendChild(cell);
      });
    });

    grid.appendChild(fragment);
  }

  /* ---- theme ----------------------------------------------------------- */

  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  if (!root.getAttribute("data-theme")) {
    root.setAttribute("data-theme", currentTheme());
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      toggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  /* ---- reveal on scroll ------------------------------------------------ */

  var cards = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!("IntersectionObserver" in window)) {
    cards.forEach(function (card) { card.classList.add("is-in"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    cards.forEach(function (card, index) {
      card.style.transitionDelay = (index % 2) * 70 + "ms";
      observer.observe(card);
    });
  }

  /* ---- year ------------------------------------------------------------ */

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
