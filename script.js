(function () {
  var root = document.documentElement;

  document.getElementById("year").textContent = new Date().getFullYear();

  // Theme toggle
  document.getElementById("theme").addEventListener("click", function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Experience filter: highlights matches and dims the rest, so nothing is hidden
  var buttons = document.querySelectorAll("[data-filter]");
  var bullets = document.querySelectorAll("[data-tags]");
  var status = document.getElementById("filter-status");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      var count = 0;
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
      bullets.forEach(function (li) {
        var match = li.dataset.tags.split(" ").indexOf(filter) > -1;
        li.classList.toggle("hit", filter !== "all" && match);
        li.classList.toggle("dim", filter !== "all" && !match);
        if (match) count++;
      });
      status.textContent = filter === "all" ? "Showing all work" : count + " items highlighted";
    });
  });

  // Copy email
  var copy = document.getElementById("copy");
  copy.addEventListener("click", function () {
    var done = function (text) {
      copy.textContent = text;
      setTimeout(function () { copy.textContent = "Copy email"; }, 2000);
    };
    if (!navigator.clipboard) return done("Copy not available");
    navigator.clipboard.writeText("mohammed.isioye@gmail.com").then(
      function () { done("Copied ✓"); },
      function () { done("Copy not available"); }
    );
  });

  // Count-up numbers. The final values are already in the HTML.
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var end = Number(el.dataset.count);
      var suffix = el.dataset.suffix || "";
      var start = null;
      observer.unobserve(el);
      requestAnimationFrame(function step(now) {
        if (start === null) start = now;
        var p = Math.min((now - start) / 900, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      });
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(function (el) { observer.observe(el); });
})();
