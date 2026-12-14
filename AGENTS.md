# AGENTS.md

## Cursor Cloud specific instructions

SRB-ONOMASTICON is a **static, single-page web app** (Leaflet map + toponym database). There is
no backend and no build step — the app is plain `index.html` + `css/` + `js/` served as static
files. The only dev dependency is `jsdom`, used solely by `tools/smoke-test.js`.

### Services

- **Static web app** — one service. Run the dev server with `npm start` (serves the working
  directory on `http://localhost:4173` via `npx serve`). Since the app is static, editing files
  in `js/`, `css/`, or `index.html` and reloading the browser is enough; there is no hot-reload
  process to restart. Leaflet and map tiles load from a CDN, so the map needs internet access;
  tables and methodology text work offline.

### Lint / test / build

Standard commands are defined in `package.json` scripts (referenced here, not duplicated):

- `npm run lint` — `node --check` syntax check of every file in `js/`.
- `node tools/build-report.js` — validates database integrity + cross-references and regenerates
  `IZVESTAJ.md`.
- `npm test` — runs `tools/smoke-test.js` (loads the app in jsdom with a Leaflet stub).
- `npm run check` — runs all three of the above in sequence (this is what CI runs).

### Non-obvious gotchas

- **`IZVESTAJ.md` must stay in step with the database.** `tools/build-report.js` regenerates it
  from the `js/data-*.js` files, and CI fails if `git diff --exit-code -- IZVESTAJ.md` shows a
  change. After editing any `js/data-*.js`, run `node tools/build-report.js` and commit the
  regenerated `IZVESTAJ.md` alongside your data change.
- Text files are pinned to LF line endings via `.gitattributes` (`* text=auto eol=lf`). This
  matters because `IZVESTAJ.md` is generated on the author's machine and compared in CI on Linux;
  do not introduce CRLF.
- Node 22 is expected (see `.github/workflows/deploy.yml`).
