(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const storageKey = "yulia-yaroslavleva-theme";

  function applyTheme(theme) {
    const nextTheme = theme === "light" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    if (metaTheme) metaTheme.content = nextTheme === "dark" ? "#11100f" : "#f7f3ed";
    try { localStorage.setItem(storageKey, nextTheme); } catch (_) {}
    if (toggle) {
      toggle.setAttribute("aria-label", nextTheme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
      toggle.setAttribute("aria-pressed", String(nextTheme === "light"));
    }
  }

  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem(storageKey) || "dark"; } catch (_) {}
  applyTheme(savedTheme);

  toggle?.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
})();
