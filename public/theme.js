// Runs before the first paint, so the page never flashes in the wrong theme.
// The settings themselves are changed in src/components/SettingsMenu.
(() => {
  const themes = {
    light: { classNames: [], browserColor: "#f5f7fa", glassBrowserColor: "#dce8f8" },
    dark: { classNames: ["dark"], browserColor: "#11132a", glassBrowserColor: "#0c0f2b" },
    black: { classNames: ["dark", "black"], browserColor: "#000000", glassBrowserColor: "#000000" },
  };
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const applyTheme = () => {
    const systemTheme = darkQuery.matches ? themes.dark : themes.light;
    const { classNames, browserColor, glassBrowserColor } =
      themes[localStorage.getItem("wordy.theme")] ?? systemTheme;
    const isGlass = localStorage.getItem("wordy.is-glass") === "true";
    const { classList } = document.documentElement;

    classList.toggle("dark", classNames.includes("dark"));
    classList.toggle("black", classNames.includes("black"));
    classList.toggle("glass", isGlass);
    document
      .querySelector('meta[name="theme-color"]')
      .setAttribute("content", isGlass ? glassBrowserColor : browserColor);
  };

  applyTheme();
  darkQuery.addEventListener("change", applyTheme);
  window.addEventListener("storage", applyTheme);
})();
