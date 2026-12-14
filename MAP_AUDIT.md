# Map audit: srb.do.rs / SRB-ONOMASTICON (before the MapLibre migration)

Date: 2026-12-14. Branch: `maplibre-migration` (from `main` @ c2b2319). Nothing in the code has changed yet.

## Stack

| Item | Current state |
|---|---|
| Map library | Leaflet 1.9.4 + Leaflet.markercluster 1.5.3 from unpkg (`index.html`) |
| Framework | None: plain ES5 IIFE in `js/app.js`, globals `window.HIDROTOP`, `window.HIDROTOP_PISMO` |
| Build | None. GitHub Pages publishes the repo as is (`.github/workflows/*.yml`) |
| Dev server | `npm start` → `npx serve -l 4173 .` |
| Tests | `npm run check` = lint + `tools/build-report.js` + `tools/smoke-test.js` (jsdom with a **Leaflet stub** that counts markers/tooltips and inspects icon HTML); CI runs it |
| Map init | `js/app.js` L36–118: `L.map('map', { worldCopyJump, minZoom: 2 }).setView([44.5, 20.0], 5)` |

## Data

- Inline JS: `js/core.js` (`window.HIDROTOP` with `meta`, `places`) + 11 `js/data-*.js` files. ~586 KB raw / ~200 KB gzip, loaded eagerly.
- **578 places**: 281 toponyms, 157 ethnonyms, 108 choronyms, 28 hydronyms, 4 oronyms. Worldwide (lon −97…139, lat −34.5…60.2).
- **54 places share a coordinate** (23 stacks, up to 5 per point).

## Map features in use

| Feature | Where / how |
|---|---|
| Basemaps | `TILES`: CARTO Dark (default), CARTO Positron, OSM, OpenTopoMap; `<select id="basemap">` swaps the `L.tileLayer` |
| Attribution | Leaflet default control; same strings as vinca (OpenTopoMap lacks "© OpenStreetMap contributors, SRTM") |
| Markers | One `L.marker` + `L.divIcon` per place (15 px). **Colour = ethnonym family** (7 families) or **link to ethnonym** (5 classes), switched by `#colormode`. **Shape = object type** via CSS (`hidronim` diamond, `oronim` triangle, `horonim` square, `etnonim` dashed circle, `toponim` circle). **Hollow = homonymy** (`link === 'unrelated'`, family mode only) |
| Clustering | `markerClusterGroup({ maxClusterRadius: 42, spiderfyOnMaxZoom: true, disableClusteringAtZoom: 11 })` |
| Colour-mode switch | `refreshIcons()` rebuilds every divIcon and re-adds them to the cluster |
| Hover tooltip | Name, modern name, type, root, family, country/region, first attestation, coords (decimal + DMS), link badge. Hidden ≤700 px |
| Click | `openDetail(place)` → detail panel with etymology, sources, OSM/Google/Wikipedia links |
| Filters | Search (Cyrillic query transliterated to Latin), chips for family, category, link, object type, language group (PAL only), root, period of first mention. `apply()` → `cluster.clearLayers(); cluster.addLayers(...)` |
| Legend | `#legend` follows colour mode (families or link classes + hollow note); collapsible on phones |
| Export | CSV / JSON / GeoJSON of `state.filtered` |
| i18n | Serbian only, Cyrillic default with a Latin switch (`#pismo`); `js/translit.js` converts the DOM and skips `.leaflet-control-attribution`, `.leaflet-control-layers`, `[data-lat]` |
| URL state | **None.** Tabs (Map / Tables / Methodology) are buttons; no path, hash or query state |
| Table → map | Table rows open the detail panel; no pan/zoom |
| Mobile | Drawer ≤900 px, legend collapsed ≤700 px, tooltips hidden ≤700 px, bigger zoom buttons, `invalidateSize()` on tab switch |

## Baseline performance (local `serve`, cold cache, median of 3, headless Chrome 1366×820 / 390×844)

| Metric | Desktop | Mobile | Mobile, throttled (150 ms RTT, 1.6 Mb/s, CPU ×4) |
|---|---|---|---|
| First contentful paint | 112 ms | 136 ms | 936 ms |
| DOMContentLoaded | 452 ms | 448 ms | 4 363 ms |
| Map ready (tiles + markers drawn) | 472 ms | 472 ms | 4 441 ms |
| Total transferred | 350 KB | 320 KB | 320 KB |
| JS transferred | 285 KB | 285 KB | 285 KB |
| Leaflet + markercluster (JS+CSS) | 56 KB | 56 KB | 56 KB |
| Basemap tiles | 51 KB | 21 KB | 21 KB |
| Data JS | 200 KB | 200 KB | 200 KB |

One console error on every load: `404 /favicon.ico` (no favicon in the repo).

## Findings that shape the migration

1. **MapLibre is heavier than Leaflet** (~281 KB gzip JS+CSS vs ~56 KB). The map is the default and only start view here, so lazy-loading only helps by letting the sidebar and table render before the map library arrives. Expect the cold first map render to be similar or slower; panning, zooming, filtering and colour-mode switching get faster (one `setData`/paint-property change instead of 578 divIcons).
2. The **colour-mode switch** maps cleanly to a data-driven `icon-color` expression change (`setPaintProperty`), no rebuild.
3. **Shape per object type + hollow** need SDF icon images.
4. **Stacked points** (54) need a list popup to replace spiderfy.
5. The **smoke test's Leaflet stub** must be replaced.
6. `translit.js` skip list must include `.maplibregl-ctrl-attrib`.
7. World-wide extent: the dark/light vector styles must stay readable at zoom 2–4 (country and large-river labels).

## Shared code with vinca

Same template as vinca (identical `TILES`, cluster setup, `dms()`, pin/tooltip CSS, legend, drawer, export, translit skip list, smoke-test stub). One `js/map-gl.js` copied into both repos covers both.
