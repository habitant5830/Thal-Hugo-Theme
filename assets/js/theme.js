(() => {
  const root = document.documentElement;
  const themeStorageKey = "thal-theme";
  const paletteStorageKey = "thal-palette";
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");

  function getThemePreference() {
    return localStorage.getItem(themeStorageKey) || "system";
  }

  function getPalettePreference() {
    return localStorage.getItem(paletteStorageKey) || "slate";
  }

  function applyTheme(preference) {
    const theme =
      preference === "system"
        ? systemPreference.matches
          ? "dark"
          : "light"
        : preference;

    root.dataset.theme = theme;
    root.dataset.themePreference = preference;
  }

  function applyPalette(palette) {
    root.dataset.palette = palette;
  }

  applyTheme(getThemePreference());
  applyPalette(getPalettePreference());

  systemPreference.addEventListener("change", () => {
    if (getThemePreference() === "system") {
      applyTheme("system");
    }
  });

  window.addEventListener("DOMContentLoaded", () => {
    const themeSelector = document.querySelector("#theme-selector");
    const paletteSelector = document.querySelector("#palette-selector");

    if (themeSelector) {
      themeSelector.value = getThemePreference();

      themeSelector.addEventListener("change", () => {
        const preference = themeSelector.value;

        localStorage.setItem(themeStorageKey, preference);
        applyTheme(preference);
      });
    }

    if (paletteSelector) {
      paletteSelector.value = getPalettePreference();

      paletteSelector.addEventListener("change", () => {
        const palette = paletteSelector.value;

        localStorage.setItem(paletteStorageKey, palette);
        applyPalette(palette);
      });
    }
  });
})();
