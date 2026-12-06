(function () {
  "use strict";

  // Copy buttons on every code block
  document.querySelectorAll("pre").forEach(function (pre) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy code to clipboard");
    btn.addEventListener("click", function () {
      var text = pre.querySelector("code").innerText;
      var done = function () {
        btn.textContent = "Copied";
        btn.classList.add("done");
        setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1500);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } finally { ta.remove(); }
      }
    });
    pre.appendChild(btn);
  });

  // Live filter over table rows and cards
  var input = document.getElementById("filter");
  var count = document.getElementById("filter-count");
  var noResults = document.getElementById("no-results");
  var rows = Array.prototype.slice.call(document.querySelectorAll("table.ref tbody tr"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var items = rows.concat(cards);
  var sections = Array.prototype.slice.call(document.querySelectorAll("section.block"));

  function haystack(el) {
    return ((el.getAttribute("data-search") || "") + " " + el.textContent).toLowerCase();
  }
  var index = items.map(haystack);

  function apply() {
    var terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (el, i) {
      var match = terms.every(function (t) { return index[i].indexOf(t) !== -1; });
      el.hidden = !match;
      if (match) shown++;
    });
    sections.forEach(function (sec) {
      var visible = sec.querySelector("tbody tr:not([hidden]), .card:not([hidden])");
      sec.hidden = terms.length > 0 && !visible;
    });
    count.textContent = terms.length ? shown + " match" + (shown === 1 ? "" : "es") : "";
    noResults.hidden = !(terms.length && shown === 0);
  }

  input.addEventListener("input", apply);
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
    } else if (e.key === "Escape" && document.activeElement === input) {
      input.value = "";
      apply();
    }
  });

  // Highlight the nav link for the section in view
  var links = {};
  document.querySelectorAll(".top-nav a").forEach(function (a) {
    links[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = links[entry.target.id];
        if (link && entry.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }
})();
