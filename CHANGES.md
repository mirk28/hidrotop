# CHANGES: map moved from Leaflet to MapLibre GL

Branch `maplibre-migration`. Baseline and audit: [MAP_AUDIT.md](MAP_AUDIT.md). Nothing is deployed.

## What changed

- **Map library:** Leaflet 1.9.4 and markercluster were replaced by MapLibre GL JS 5.24.2.
  - It is loaded from unpkg, with jsdelivr as the fallback.
  - It no longer blocks the page: filters, counters and tables render first, and the library is requested right after, because the map is the landing view.
- **Basemaps:** all are free, need no key and set no cookies.
  - *Dark historic* (default) and *Light historic*: vector styles in `styles/*.json`.
  - OpenFreeMap *Liberty*, *Positron* and *Dark*.
  - OpenTopoMap and OpenStreetMap, as raster layers.
  - Every layer carries its attribution. CARTO is no longer used.
- **Raster fallback:** if OpenFreeMap fails (an error, or no vector tile within 12 s on a visible page), the map switches to the OSM raster by itself, and the basemap menu follows.
- **Slow connections:** when the browser reports Save-Data or a 2g/3g connection (Network Information API, Chromium-based browsers), the map starts on the OSM raster instead of a vector style. The basemap menu shows it, and any basemap can still be picked. `lightOnSlow: false` in `MapGL.create()` turns this off.
- **Relief switch:** hillshade from Mapzen Terrain Tiles (AWS Open Data, Terrarium encoding). It is off by default.
- **Points:** one clustered GeoJSON source.
  - Filters and the "colour by family / by link" switch only replace the data with `setData`.
  - Shape (type: hydronym ◆, oronym ▲, choronym ■, ethnonym dashed ○, toponym ●), colour and hollow (homonymy) are data-driven, as before.
- **Popups:** hover shows the same tooltip card as before, only on devices that can hover.
  - Click or tap opens the etymology panel.
  - Entries at exactly the same point (23 places, 54 entries) open a list to pick from. This replaces spiderfy.
  - Clicking a cluster zooms in to where it splits.
- **Map labels follow the Cyrillic/Latin switch.** `translit.js` now fires a `hidrotop:pismo` event, and the map listens for it.
- **Favicon:** an inline SVG. This ends the `/favicon.ico` 404 on every load.
- **Shared code:** `js/map-gl.js` and `tools/build-map-styles.js` are byte-identical in hidrotop and vinca. Edit one, then copy it to the other.
- **Tests:** the smoke test now stubs MapLibre. New checks cover:
  - Leaflet is gone, and the favicon is present;
  - clustering;
  - the shapes;
  - basemap switching;
  - OpenTopoMap attribution;
  - the relief toggle.
- **Unchanged:** filters, exports (CSV/JSON/GeoJSON), data files and `IZVESTAJ.md`.

## Performance

Local server, cold cache, median of 3 runs (2 for throttled), Chrome via Playwright.
- "Throttled" means 150 ms latency, 1.6 Mb/s and CPU ×4 at 390 px width.
- "First map render" is MapLibre's `load`; "map ready" is the first `idle`, when all tiles are drawn.
- After the migration, tile bytes include the requests MapLibre makes from its web worker.

| `/` | Before (Leaflet) | After (MapLibre) |
|---|---|---|
| FCP, desktop | 112 ms | 68 ms |
| DOMContentLoaded, desktop | 452 ms | 390 ms |
| First map render, desktop | — | 839 ms |
| Map ready, desktop | 472 ms | 870 ms |
| Map ready, mobile 390 px | 472 ms | 1029 ms |
| DOMContentLoaded, throttled | 4363 ms | 3626 ms |
| Map ready, throttled | 4441 ms | 13838 ms |
| Map ready, throttled, browser reports 3g | — | 7216 ms (OSM raster start) |
| Map library | 56 KB | 282 KB |
| Tiles + fonts, desktop | 51 KB | 2183 KB |
| Tiles + fonts, mobile | 21 KB | 1801 KB |
| Total transfer, desktop | 350 KB | 2719 KB |

What the numbers say:
- The page and its controls are ready sooner, because Leaflet no longer blocks parsing.
- The first full view of the map is slower and much heavier. The default view covers most of Europe at low zoom, and OpenFreeMap vector tiles there are about 200 KB each.
- After the first view, panning and zooming are drawn on the client, and the tiles stay cached.
- Already removed to save weight: the Natural Earth relief raster (3.9 MB on this view), two of the three font stacks, and the sprite.

## How to edit the map styles

1. Open `tools/build-map-styles.js`.
   - Colours are in `PALETTES`.
   - Layers and zoom ranges are in `buildLayers()`.
   - `FONT` and `WITH_RELIEF` sit at the top.
2. Run `node tools/build-map-styles.js`. It needs internet, because it reads OpenFreeMap's Positron style. It rewrites `styles/dark-historic.json` and `styles/light-historic.json`.
3. Copy the script and both JSON files to vinca, so the two sites stay the same.

Keep `metadata: {"historic:label": true}` on label layers: `js/map-gl.js` uses it to switch labels between Cyrillic and Latin.

To add a basemap:
- add it to `BASEMAPS` in `js/map-gl.js`;
- add an `<option>` to `#basemap` in `index.html`.

## Known issues

- **First map view on a slow connection is slower:** about 13.8 s against 4.4 s on the throttled profile. The cause is tile size at the Europe-wide start view.
  - When the browser reports Save-Data or 2g/3g, the map starts on the OSM raster: about 7.2 s. It is still above Leaflet, because the 282 KB library loads after the page.
  - Firefox and Safari do not report the connection type, so their users always get the vector default.
  - A closer start zoom on phones is not implemented.
- **MapLibre needs WebGL.** Without it, or if both CDNs fail, the map area shows a message, and the tables and exports work.
- **Cluster counts need OpenFreeMap's glyph server**, also on the raster basemaps. If OpenFreeMap is down, circles show without numbers.
- **Label script depends on OSM data.** Places without a Serbian name (`name:sr`, `name:sr-Latn`) show the Latin or local name. OpenFreeMap's own styles keep their built-in labels.
- **Spiderfy is gone.** Coincident entries open a list.
- **OpenFreeMap is a free community service without an SLA.** The OSM raster fallback covers outages.
- **Touch was checked with mobile emulation** (375 px), not on a physical phone.
