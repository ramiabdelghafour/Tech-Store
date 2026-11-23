export function initThemeToggle() {
  const toggleButton = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  // Keep the icon and accessible labels in sync with the active theme.
  const updateThemeButton = () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    themeIcon?.classList.toggle("fa-sun", isDark);
    themeIcon?.classList.toggle("fa-moon", !isDark);
    toggleButton?.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );
    toggleButton?.setAttribute("title", isDark ? "Light theme" : "Dark theme");
  };

  // Start with the current theme, then persist each user-selected change.
  updateThemeButton();

  toggleButton?.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem("tech-store-theme", nextTheme);
    } catch {
      // The selected theme still applies until this page is closed. (failure is acceptable)
    }

    updateThemeButton();
  });
}
