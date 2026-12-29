# KoffForAll portfolio

A small static portfolio for KoffForAll's public projects: ten current items — three apps, three Omarchy themes, and four topbar widgets. It is an independent community project, not an official Omarchy site, and is not affiliated with or endorsed by Omarchy.

## Local preview

From the repository root:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/` in a browser. There is no build step and no runtime dependency. The page also works when opened directly from disk; all local paths are relative.

## Language switching

English is the default. `script.js` reads each `[data-fi]` element's original `textContent` on load, then toggles the visible strings between English and Finnish. It also updates:

- `document.documentElement.lang` and the page title
- `aria-pressed` on the EN/FI buttons
- the nav, brand and language-group `aria-label` text
- the selected language in `localStorage`, with failures ignored safely

Only plain text is swapped, never HTML.

## Publishing

This repository is not published by these files alone. After explicit approval, enable GitHub Pages from the `main` branch, repository root (`/`). The empty `.nojekyll` file stops GitHub Pages from running Jekyll over the static files.

## Maintenance

The ten current project cards are maintained manually in `index.html` (Uutiset maailmalta is OmaNews's earlier name and is not counted as a separate project):

1. Skydeck
2. OmaNews
3. Startup Apps Manager
4. Frost Lich King
5. Lich King
6. Deep Purple
7. Skydeck topbar widget
8. OmaNews unread-count widget
9. Wallpaper Manager widget
10. Startup apps rocket button

Edit card copy, links, descriptions and language attributes directly in `index.html`. The page has no generated content, CMS, API or tracking.

## Asset sources

Assets in `assets/` are optimized copies of public files from KoffForAll repositories, prepared for the web:

| Local asset | Source repository | Origin |
| --- | --- | --- |
| `assets/skydeck.svg` | `KoffForAll/skydeck` | Package icon from the project's PKGBUILD/icon files, simplified for the web |
| `assets/omanews.svg` | `KoffForAll/OmaNews` | Package icon from the project's PKGBUILD/icon files, simplified for the web |
| `assets/skydeck-widget.webp` | `KoffForAll/skydeck-omarchy-plugin` | Public widget preview image, optimized and converted to WebP |
| `assets/frost-lich-king.webp` | `KoffForAll/frost-lich-king-omarchy-theme` | Optimized from the repository's `preview.png` |
| `assets/lich-king.webp` | `KoffForAll/lich-king-omarchy-theme` | Optimized from the repository's `preview.png` |
| `assets/deep-purple.webp` | `KoffForAll/deep-purple-omarchy-theme` | Optimized from the repository's `preview.png` |
| `assets/wallpaper-manager.webp` | `KoffForAll/omarchy-wallpaper-manager` | Demo-library screenshot prepared for the portfolio using a synthetic library; no actual user files |
| `assets/startup-apps.svg` | Portfolio | Original rocket icon for the project card |
| `assets/startup-apps.webp` | `KoffForAll/omarchy-startup-apps` | Illustrative preview rendered from synthetic startup assignments |

No single license is claimed here for every project or asset. Each linked project and its files remain under that repository's own license and notices.
