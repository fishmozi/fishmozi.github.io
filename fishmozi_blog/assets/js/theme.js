(function () {
  var STORAGE_KEY = "blog-theme";
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");

  function getSystemPref() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      toggle.textContent = theme === "dark" ? "浅色" : "深色";
      toggle.setAttribute("aria-label", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
    }
  }

  var saved = localStorage.getItem(STORAGE_KEY);
  apply(saved || getSystemPref());

  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      apply(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  }
})();
