(() => {
  "use strict";

  const STORAGE_KEY = "koffforall-language";
  const SUPPORTED = ["en", "fi"];
  const DEFAULT_LANG = "en";
  const FI_TITLE = "KoffForAll — Pieniä työkaluja. Parempi työpöytä.";
  const FI_ARIA_LABELS = {
    "Primary navigation": "Ensisijainen navigointi",
    "KoffForAll home": "KoffForAll – etusivu",
    "Language": "Kieli",
    "Portfolio at a glance": "Portfolio yhdellä silmäyksellä"
  };

  const originalTitle = document.title;
  const textNodes = Array.from(document.querySelectorAll("[data-fi]")).map((el) => ({
    el,
    en: el.textContent,
    fi: el.getAttribute("data-fi") || ""
  }));
  const ariaNodes = Array.from(
    document.querySelectorAll(
      "nav[aria-label], .brand[aria-label], [role='group'][aria-label], .hero-stats[aria-label]"
    )
  ).map((el) => ({
    el,
    en: el.getAttribute("aria-label") || ""
  }));
  const buttons = Array.from(document.querySelectorAll("button[data-lang]"));

  function readStoredLanguage() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(value) ? value : null;
    } catch (_) {
      return null;
    }
  }

  function storeLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Storage can be unavailable or blocked; the toggle still works for this page view.
    }
  }

  function applyLanguage(lang) {
    const next = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;
    const isFinnish = next === "fi";

    document.documentElement.lang = next;
    document.title = isFinnish ? FI_TITLE : originalTitle;

    for (const item of textNodes) {
      item.el.textContent = isFinnish ? item.fi : item.en;
    }

    for (const item of ariaNodes) {
      const label = isFinnish ? FI_ARIA_LABELS[item.en] || item.en : item.en;
      item.el.setAttribute("aria-label", label);
    }

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-lang") === next));
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const lang = button.getAttribute("data-lang");
      if (!SUPPORTED.includes(lang)) return;
      applyLanguage(lang);
      storeLanguage(lang);
    });
  }

  applyLanguage(readStoredLanguage() || DEFAULT_LANG);
})();
