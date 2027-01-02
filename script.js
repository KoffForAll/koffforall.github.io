(() => {
  "use strict";

  const STORAGE_KEY = "koffforall-language";
  const SUPPORTED = ["auto", "en", "fi", "de"];
  const DEFAULT_LANG = "en";
  const FI_TITLE = "KoffForAll — Pieniä työkaluja. Parempi työpöytä.";
  const FI_ARIA_LABELS = {
    "Primary navigation": "Ensisijainen navigointi",
    "KoffForAll home": "KoffForAll – etusivu",
    "Language": "Kieli",
    "Portfolio at a glance": "Portfolio yhdellä silmäyksellä"
  };

  const DE_TEXT = {
  "Latest apps: automatic system language, English, Suomi and Deutsch always selectable. English fallback for other languages.": "Neueste Apps: automatische Systemsprache; English, Suomi und Deutsch sind jederzeit auswählbar. Bei anderen Sprachen wird Englisch verwendet.",
  "Skip to content": "Zum Inhalt springen",
  "Apps": "Apps",
  "Themes": "Themes",
  "Widgets": "Widgets",
  "Screenshots": "Screenshots",
  "Interface": "Oberfläche",
  "App screenshots": "App-Screenshots",
  "Actual interfaces with fictional demo data. Click any screenshot to view it at full size.": "Echte App-Oberflächen mit fiktiven Beispieldaten. Klicke auf einen Screenshot, um ihn in voller Größe anzusehen.",
  "Sample weather forecast": "Beispiel-Wettervorhersage",
  "Fictional demo headlines": "Fiktive Demo-Schlagzeilen",
  "Linux desktop": "Linux-Desktop",
  "Android-style mobile layout": "Mobiles Android-Layout",
  "Mobile previews use the same layouts as the Android apps, rendered on a desktop. No personal user data is shown.": "Die mobilen Vorschauen verwenden die gleichen Layouts wie die Android-Apps, auf einem Desktop gerendert. Es werden keine persönlichen Nutzerdaten angezeigt.",
  "Independent community projects": "Unabhängige Community-Projekte",
  "Small tools. Better desktops.": "Kleine Tools. Bessere Desktops.",
  "KoffForAll builds open-source tools, widgets and themes for Omarchy and Linux desktops — released in the open, at a considered pace.": "KoffForAll entwickelt Open-Source-Tools, Widgets und Themes für Omarchy- und Linux-Desktops — offen veröffentlicht und in bedächtigem Tempo.",
  "Explore projects": "Projekte entdecken",
  "Open source · Omarchy community": "Open Source · Omarchy-Community",
  "apps": "Apps",
  "themes": "Themes",
  "widgets": "Widgets",
  "Applications": "Anwendungen",
  "Focused tools for everyday use. Android APKs are ARM64 community previews from GitHub, not Google Play releases.": "Fokussierte Werkzeuge für den Alltag. Android-APKs sind ARM64-Community-Vorschauen von GitHub und keine Google-Play-Veröffentlichungen.",
  "Weather · Omarchy & Android": "Wetter · Omarchy & Android",
  "Multi-place weather for Omarchy with three-source forecasts from Open-Meteo, Yr and FMI, 24-hour and 7-day views, cycling weather and 1–3 hour ride suggestions with forecast estimates, and topbar integration.": "Wetter für mehrere Orte für Omarchy mit Vorhersagen aus drei Quellen von Open-Meteo, Yr und FMI, 24-Stunden- und 7-Tage-Ansichten, Fahrradwetter und Vorschlägen für 1–3-stündige Radtouren samt Vorhersage-Einschätzungen sowie Topbar-Integration.",
  "Build & install": "Bauen & installieren",
  "v0.4.1 release": "v0.4.1-Version",
  "Linux 0.4.2 / Android 0.4.1": "Linux 0.4.2 / Android 0.4.1",
  "Automatic refresh and forecast freshness; the Android widget also updates when the app is closed.": "Automatische Aktualisierung und Zeitstempel der Vorhersage; das Android-Widget aktualisiert sich auch bei geschlossener App.",
  "Automatic news refresh; on Linux, also background updates with the reader closed when the timer is enabled.": "Automatische Nachrichtenaktualisierung; unter Linux auch bei geschlossenem Reader, wenn der Timer aktiviert ist.",
  "v0.3.1 release": "v0.3.1-Version",
  "Android APK (preview)": "Android-APK (Vorschau)",
  "News · Omarchy & Android": "Nachrichten · Omarchy & Android",
  "Finnish and world RSS headlines in a keyboard-first reader, with optional offline Piper speech and an optional unread-count topbar widget (not Marketplace listed).": "Finnische und internationale RSS-Schlagzeilen in einem tastaturorientierten Reader mit optionaler Offline-Sprachausgabe von Piper und einem optionalen Topbar-Widget für die Anzahl ungelesener Nachrichten (nicht im Marketplace gelistet).",
  "Adjustable 100–180% text size and smooth Android scrolling. Previously known as Uutiset maailmalta.": "Einstellbare Textgröße von 100–180 % und flüssiges Scrollen unter Android. Früher bekannt als Uutiset maailmalta.",
  "Linux package (Arch x86_64)": "Linux-Paket (Arch x86_64)",
  "Startup apps · Omarchy": "Autostart-Apps · Omarchy",
  "Choose which apps open at login and on which workspaces. Type to filter the app list, save directly from the main menu, and see free workspaces. Supports installed web apps.": "Wähle Apps und Arbeitsbereiche für die Anmeldung. Tippe, um die App-Liste zu filtern, speichere direkt im Hauptmenü und sieh freie Arbeitsbereiche. Unterstützt installierte Web-Apps.",
  "A lightweight keyboard-and-mouse terminal picker with a bundled topbar rocket button.": "Eine schlanke Terminal-Auswahl für Tastatur und Maus mit mitgeliefertem Raketen-Button in der Leiste.",
  "Install": "Installieren",
  "v1.1.0 release": "v1.1.0-Version",
  "Atmospheric themes for Omarchy desktops, each with four wallpapers.": "Atmosphärische Themes für Omarchy-Desktops, jedes mit vier Hintergrundbildern.",
  "Icy blue · near-black": "Eisblau · Fast-Schwarz",
  "An icy blue, near-black theme with four wallpapers.": "Ein eisblaues, fast schwarzes Theme mit vier Hintergrundbildern.",
  "Marketplace": "Marketplace",
  "Moonlit slate · gold": "Mondlicht-Schiefer · Gold",
  "A dark fantasy moonlit-slate theme with gold accents and four wallpapers.": "Ein düsteres Fantasy-Theme in Mondlicht-Schiefer mit Goldakzenten und vier Hintergrundbildern.",
  "Rock stage · violet · gold": "Rockbühne · Violett · Gold",
  "A black rock-stage theme with violet and gold, and four wallpapers.": "Ein schwarzes Rockbühnen-Theme mit Violett und Gold sowie vier Hintergrundbildern.",
  "Topbar": "Topbar",
  "Weather, unread news, wallpapers and startup apps from the Omarchy topbar.": "Wetter, ungelesene Nachrichten, Hintergrundbilder und Autostart-Apps direkt aus der Omarchy-Topbar.",
  "Skydeck companion": "Skydeck-Begleiter",
  "Shows your home place’s current weather — temperature, wind and precipitation — in the Omarchy topbar. Click to open Skydeck.": "Zeigt das aktuelle Wetter für deinen Heimatort — Temperatur, Wind und Niederschlag — in der Omarchy-Topbar. Klicke, um Skydeck zu öffnen.",
  "Requires the Skydeck app.": "Erfordert die Skydeck-App.",
  "Omarchy Plugins": "Omarchy-Plugins",
  "Illustrative example · count 12 is not real unread data": "Illustratives Beispiel · Anzahl 12 entspricht keinen echten ungelesenen Daten",
  "OmaNews companion": "OmaNews-Begleiter",
  "Shows the unread news count in the Omarchy topbar. Click to open OmaNews. The timer updates headlines even when the reader is closed.": "Zeigt die Anzahl ungelesener Nachrichten in der Omarchy-Topbar. Klicke, um OmaNews zu öffnen. Der Timer aktualisiert Schlagzeilen auch bei geschlossenem Reader.",
  "Closed-app refresh requires OmaNews 0.4.2 and its timer. Not listed in the Marketplace.": "Die Aktualisierung bei geschlossener App erfordert OmaNews 0.4.2 und den Timer. Nicht im Marketplace gelistet.",
  "Manual install": "Manuelle Installation",
  "Wallpapers · Omarchy": "Hintergrundbilder · Omarchy",
  "Pick a wallpaper from all themes and Pictures without changing the active theme. Fast scroll, cached thumbnails, search and filters, favorites and recent, a large preview and an explicit Apply.": "Wähle ein Hintergrundbild aus allen Themes und dem Pictures-Ordner aus, ohne das aktive Theme zu wechseln. Schnelles Scrollen, zwischengespeicherte Vorschaubilder, Suche und Filter, Favoriten und Zuletzt verwendet, eine große Vorschau und ein explizites Anwenden.",
  "Listed in the Marketplace; get the newest update on GitHub. The screenshot shows a synthetic demo library, not actual user files.": "Im Marketplace gelistet; das neueste Update gibt es auf GitHub. Der Screenshot zeigt eine synthetische Demo-Bibliothek, keine echten Benutzerdaten.",
  "v1.2.0 release": "v1.2.0-Version",
  "Manual install & update": "Manuelle Installation & Aktualisierung",
  "Startup Apps Manager companion": "Startup Apps Manager-Begleiter",
  "Startup apps rocket button": "Raketen-Button für Autostart-Apps",
  "Open the login-app and workspace picker with one click on the bar's rocket icon. No background fetching.": "Öffnet die Auswahl für Anmelde-Apps und Arbeitsbereiche mit einem Klick auf das Raketensymbol in der Leiste. Kein Abrufen im Hintergrund.",
  "Bundled with Startup Apps Manager 1.2.0. Not listed in the Marketplace. Illustrative preview uses demo data only.": "Mitgeliefert mit Startup Apps Manager 1.2.0. Nicht im Marketplace gelistet. Die illustrative Vorschau verwendet ausschließlich Demo-Daten.",
  "Install with the app": "Mit der App installieren",
  "Community-developed projects. Not official Omarchy, and not affiliated with or endorsed by Omarchy.": "Von der Community entwickelte Projekte. Kein offizielles Omarchy und weder mit Omarchy verbunden noch von Omarchy empfohlen.",
  "Back to top": "Nach oben",
  "Primary navigation": "Hauptnavigation",
  "KoffForAll home": "KoffForAll-Startseite",
  "Language": "Sprache",
  "Portfolio at a glance": "Portfolio auf einen Blick",
  "KoffForAll — Small tools. Better desktops.": "KoffForAll — Kleine Tools. Bessere Desktops."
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

  function browserLanguage() {
    const languages = navigator.languages || [navigator.language || DEFAULT_LANG];
    for (const code of languages) {
      const base = String(code).toLowerCase().split(/[-_]/)[0];
      if (base === "fi" || base === "en" || base === "de") return base;
    }
    return DEFAULT_LANG;
  }
  function applyLanguage(lang) {
    const choice = SUPPORTED.includes(lang) ? lang : "auto";
    const next = choice === "auto" ? browserLanguage() : choice;
    const isFinnish = next === "fi";

    document.documentElement.lang = next;
    document.title = isFinnish ? FI_TITLE : next === "de" ? DE_TEXT[originalTitle] || originalTitle : originalTitle;

    for (const item of textNodes) {
      item.el.textContent = isFinnish ? item.fi : next === "de" ? DE_TEXT[item.en] || DE_TEXT[item.en.trim()] || item.en : item.en;
    }

    for (const item of ariaNodes) {
      const label = isFinnish ? FI_ARIA_LABELS[item.en] || item.en : next === "de" ? DE_TEXT[item.en] || item.en : item.en;
      item.el.setAttribute("aria-label", label);
    }

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-lang") === choice));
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

  applyLanguage(readStoredLanguage() || "auto");
  window.addEventListener("languagechange", () => { if ((readStoredLanguage() || "auto") === "auto") applyLanguage("auto"); });
})();
