/*
 * Pokreće app.js u jsdom-u, sa minimalnim Leaflet stubom, i proverava da se
 * karta, filteri, tabele i prekidač boje izvršavaju bez greške i daju očekivan
 * sadržaj. Zamena za ručnu proveru u pregledaču.
 *
 * Pokretanje:  node tools/smoke-test.js
 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const failures = [];
const ok = (cond, msg) => { if (!cond) failures.push(msg); };

const dom = new JSDOM(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), {
  url: 'http://localhost/',
  runScripts: 'outside-only'
});
const { window } = dom;

/* --- Minimalni Leaflet stub: beleži šta app.js traži od mape --- */
const created = { markers: [], icons: [], tooltips: 0, clusterLayers: [] };
const chain = obj => Object.assign(obj, {
  addTo() { return this; }, on() { return this; }, off() { return this; },
  setIcon(i) { this.icon = i; created.icons.push(i); return this; },
  bindTooltip() { created.tooltips++; return this; },
  openPopup() { return this; }
});
const L = {
  map: () => chain({
    setView() { return this; }, invalidateSize() {}, flyTo() {}, setMaxBounds() {},
    addLayer() {}, removeLayer() {}, getZoom: () => 3, fitBounds() {}
  }),
  tileLayer: () => chain({}),
  control: { layers: () => chain({}), scale: () => chain({}), attribution: () => chain({}) },
  divIcon: o => ({ html: o.html }),
  marker: (latlng, o) => chain({ latlng, options: o, icon: o && o.icon }),
  markerClusterGroup: () => chain({
    clearLayers() { created.clusterLayers = []; },
    addLayers(ms) { created.clusterLayers = ms; created.markers = ms; },
    addLayer(m) { created.clusterLayers.push(m); }
  }),
  latLngBounds: (...a) => ({ a }),
  latLng: (...a) => ({ a }),
  Browser: {}, DomEvent: { stop() {}, disableClickPropagation() {} }
};

window.L = L;
window.URL.createObjectURL = () => 'blob:stub';
window.URL.revokeObjectURL = () => {};

const load = f => window.eval(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'));
const FILES = ['core.js', 'data-cat1-balkan.js', 'data-cat2-europa.js', 'data-cat3-azija.js',
               'data-cat4-zapad.js', 'data-veneti.js', 'data-anti.js', 'data-slaveni.js',
               'data-arhaizmi.js', 'data-paleobalkan.js', 'data-varijante.js', 'data-ras.js', 'app.js'];
try {
  for (const f of FILES) load(f);
} catch (e) {
  console.error(`Greška pri izvršavanju js/${FILES}: ${e && e.stack}`);
  process.exit(1);
}

const $ = s => window.document.querySelector(s);
const META = window.HIDROTOP.meta;
const N = window.HIDROTOP.places.length;
const FAMS = Object.keys(META.families);
const LINKS = Object.keys(META.links);

/* --- 1. Inicijalno stanje --- */
ok(created.markers.length === N, `na karti je ${created.markers.length} markera, očekivano ${N}`);
ok(created.tooltips === N, `vezano je ${created.tooltips} tooltipova, očekivano ${N}`);
ok($('#resultcount').textContent.includes(String(N)),
   `brojač rezultata ne prikazuje ${N}: "${$('#resultcount').textContent}"`);

/* Porodice i vrednosti veze iz plana moraju stvarno postojati u bazi, inače bi
   sve dalje provere prošle nad praznim skupom. */
ok(FAMS.length === 7, `core.js definiše ${FAMS.length} porodica, očekivano 7`);
ok(LINKS.length === 5, `core.js definiše ${LINKS.length} vrednosti veze, očekivano 5`);
for (const f of ['srb', 'ven', 'ant', 'slav', 'arh', 'pal', 'ras']) {
  ok(META.families[f], `nedostaje porodica "${f}" u core.js`);
  ok(window.HIDROTOP.places.some(p => (p.family || 'srb') === f), `porodica "${f}" nema nijedan zapis`);
}
for (const k of ['direct', 'probable', 'disputed', 'unrelated', 'literary']) {
  ok(META.links[k], `nedostaje vrednost veze "${k}" u core.js`);
  ok(window.HIDROTOP.places.some(p => p.link === k), `vrednost veze "${k}" nema nijedan zapis`);
}

/* --- 2. Filter po porodici postoji i ima tačne brojeve --- */
const famChips = [...window.document.querySelectorAll('.chip[data-key="family"]')];
ok(famChips.length === FAMS.length, `filter porodica ima ${famChips.length} dugmadi, očekivano ${FAMS.length}`);
for (const f of FAMS) {
  const chip = famChips.find(c => c.dataset.val === f);
  const expected = window.HIDROTOP.places.filter(p => (p.family || 'srb') === f).length;
  ok(chip, `nedostaje dugme za porodicu "${f}"`);
  if (chip) ok(chip.textContent.includes(String(expected)),
    `dugme "${f}" prikazuje "${chip.textContent.trim()}", očekivano ${expected}`);
}

/* --- 3. Boje markera: podrazumevano po porodici --- */
const famColors = FAMS.map(f => META.families[f].color);
const usesFamilyColors = created.markers.filter(m =>
  famColors.some(c => m.icon.html.includes(c))).length;
ok(usesFamilyColors > N * 0.5,
  `samo ${usesFamilyColors}/${N} markera koristi boju porodice u podrazumevanom režimu`);
ok(created.markers.some(m => m.icon.html.includes('hollow')),
  'nijedan marker nije iscrtan kao šupalj (homonimija) u režimu po porodici');

/* --- 4. Prekidač na "po vezi" prebojava markere --- */
$('#colormode').querySelector('button[data-mode="link"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));
const linkColors = LINKS.map(k => META.links[k].color);
const usesLinkColors = created.markers.filter(m =>
  linkColors.some(c => m.icon.html.includes(c))).length;
ok(usesLinkColors === N, `posle prebacivanja ${usesLinkColors}/${N} markera koristi boju veze`);
// Svih pet vrednosti mora se stvarno pojaviti na karti u režimu „po vezi".
for (const k of LINKS) {
  ok(created.markers.some(m => m.icon.html.includes(META.links[k].color)),
    `nijedan marker ne koristi boju veze "${k}" (${META.links[k].color})`);
  ok($('#legend-list').textContent.includes(META.links[k].label),
    `legenda ne prikazuje vrednost veze "${k}"`);
}
ok(!created.markers.some(m => m.icon.html.includes('hollow')),
  'šupljih markera ne sme biti u režimu po vezi');
ok($('#legend-title').textContent.includes('veza'),
  `legenda nije promenjena: "${$('#legend-title').textContent}"`);
ok(created.clusterLayers.length === N,
  `klaster nije ponovo izgrađen posle promene boje (${created.clusterLayers.length}/${N})`);

$('#colormode').querySelector('button[data-mode="family"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));
ok($('#legend-title').textContent.includes('porodic'), 'legenda se ne vraća na režim po porodici');
for (const f of FAMS) {
  ok(created.markers.some(m => m.icon.html.includes(META.families[f].color)),
    `nijedan marker ne koristi boju porodice "${f}" (${META.families[f].color})`);
  ok($('#legend-list').textContent.includes(META.families[f].label),
    `legenda ne prikazuje porodicu "${f}"`);
}
// Legenda se gradi zasebno od filtera i tabele, pa joj se redosled lako
// raziđe sa poljem `order` — proverava se izričito, u oba režima boje.
const legendOrder = [...$('#legend-list').querySelectorAll('li')]
  .map(li => li.textContent.trim())
  .filter(t => !t.startsWith('šupalj'));
const wantedLegend = FAMS.slice()
  .sort((a, b) => META.families[a].order - META.families[b].order)
  .map(f => META.families[f].label);
ok(JSON.stringify(legendOrder) === JSON.stringify(wantedLegend),
  `redosled legende je ${legendOrder.join(' | ')}, očekivano ${wantedLegend.join(' | ')}`);

$('#colormode').querySelector('button[data-mode="link"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));
const linkLegendOrder = [...$('#legend-list').querySelectorAll('li')].map(li => li.textContent.trim());
const wantedLinkLegend = LINKS.slice()
  .sort((a, b) => META.links[a].rank - META.links[b].rank)
  .map(k => META.links[k].label);
ok(JSON.stringify(linkLegendOrder) === JSON.stringify(wantedLinkLegend),
  `redosled legende po vezi je ${linkLegendOrder.join(' | ')}, očekivano ${wantedLinkLegend.join(' | ')}`);
$('#colormode').querySelector('button[data-mode="family"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));

/* --- 5. Filtriranje po porodici sužava kartu i tabelu --- */
for (const f of FAMS) {
  const chip = famChips.find(c => c.dataset.val === f);
  chip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const expected = window.HIDROTOP.places.filter(p => (p.family || 'srb') === f).length;
  ok(created.markers.length === expected,
    `filter "${f}": na karti ${created.markers.length} markera, očekivano ${expected}`);
  const rows = window.document.querySelectorAll('#tablewrap tr[data-id]').length;
  ok(rows === expected, `filter "${f}": u tabeli ${rows} redova, očekivano ${expected}`);
  ok($('#tablewrap').textContent.includes(META.families[f].label),
    `filter "${f}": tabela nema naslov porodice`);
  chip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
}
ok(created.markers.length === N, 'poništavanje filtera ne vraća sve unose');

/* --- 6. Tabela grupiše sve tri porodice, redom iz core.js --- */
const body = $('#tablewrap').textContent;
const positions = FAMS.map(f => ({ f, i: body.indexOf(META.families[f].label) }));
for (const { f, i } of positions) ok(i >= 0, `tabela nema odeljak za porodicu "${f}"`);
const wanted = FAMS.slice().sort((a, b) => META.families[a].order - META.families[b].order);
const actual = positions.slice().sort((a, b) => a.i - b.i).map(x => x.f);
ok(JSON.stringify(actual) === JSON.stringify(wanted),
  `redosled porodica u tabeli je ${actual.join(', ')}, očekivano ${wanted.join(', ')}`);

/* --- 7. Pretraga radi nad novim korpusom --- */
const q = $('#q');
const type = v => { q.value = v; q.dispatchEvent(new window.Event('input', { bubbles: true })); };
type('vjatiči');
ok(created.markers.length >= 1, 'pretraga „vjatiči" ne nalazi nijedan unos');
type('jordanes');
ok(created.markers.length >= 3, `pretraga „jordanes" nalazi ${created.markers.length} unosa, očekivano bar 3`);
type('');
ok(created.markers.length === N, 'brisanje pretrage ne vraća sve unose');

/* --- 8. Detaljni panel radi za svaku porodicu --- */
for (const f of FAMS) {
  const p = window.HIDROTOP.places.find(x => (x.family || 'srb') === f);
  const row = $(`#tablewrap tr[data-id="${p.id}"]`);
  ok(row, `nema reda u tabeli za "${p.id}"`);
  if (!row) continue;
  row.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const detail = $('#detail').textContent;
  ok(detail.includes(p.name), `detaljni panel ne prikazuje "${p.name}"`);
  ok(detail.includes(META.families[f].label), `detaljni panel ne prikazuje porodicu za "${p.name}"`);
}
// Paleobalkanski zapisi nose i jezičku pripadnost, koja mora stići do panela.
const withGroup = window.HIDROTOP.places.find(p => p.group);
const groupRow = $(`#tablewrap tr[data-id="${withGroup.id}"]`);
ok(groupRow, `nema reda u tabeli za "${withGroup.id}"`);
if (groupRow) {
  groupRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  ok($('#detail').textContent.includes(META.groups[withGroup.group].label),
    `detaljni panel ne prikazuje jezičku pripadnost za "${withGroup.name}"`);
}

/* --- 9. Metodologija prikazuje sve porodice i oba nova odeljka --- */
for (const f of FAMS) {
  ok($('#aboutwrap').textContent.includes(META.families[f].label),
    `odeljak Metodologija ne pominje porodicu "${f}"`);
}
const about = $('#aboutwrap').textContent;
ok(about.includes('Aticizirajuća konvencija'), 'nedostaje odeljak o aticizirajućoj konvenciji');
ok(about.includes('Jirečekova linija'), 'nedostaje odeljak o Jirečekovoj liniji');
ok(about.includes('Arhaizirajuća zamka'), 'nedostaje stavka o arhaizirajućoj zamci u spisku grešaka');
ok(about.includes('suebska zamka'), 'nedostaje odeljak o etimologiji imena Srb i suebskoj zamci');
ok(about.includes('Semantička paralela umesto glasovnog zakona'),
  'nedostaje stavka o semantičkoj paraleli u spisku grešaka');
ok(about.includes('etrursko pitanje'), 'nedostaje odeljak o Rašanima i etrurskom pitanju');
ok(about.includes('tirsensku porodicu'), 'odeljak o etrurskom pitanju ne pominje tirsensku porodicu');
ok(about.includes('Spisak sazvučja umesto jedne etimologije'),
  'nedostaje stavka o spisku sazvučja u spisku grešaka');

/* --- 10. Filter jezičke pripadnosti radi nad paleobalkanskim slojem --- */
const groupChips = [...window.document.querySelectorAll('.chip[data-key="group"]')];
ok(groupChips.length > 0, 'filter jezičke pripadnosti nije izgrađen');
for (const chip of groupChips) {
  const g = chip.dataset.val;
  chip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const expected = window.HIDROTOP.places.filter(p => p.group === g).length;
  ok(created.markers.length === expected,
    `filter jezičke pripadnosti "${g}": na karti ${created.markers.length}, očekivano ${expected}`);
  chip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
}
ok(created.markers.length === N, 'poništavanje filtera jezičke pripadnosti ne vraća sve unose');

if (failures.length) {
  console.error(`Smoke test: ${failures.length} problema\n  ` + failures.join('\n  '));
  process.exit(1);
}
console.log(`Smoke test: prošao — ${N} unosa, ${FAMS.length} porodica, ${LINKS.length} vrednosti veze, ` +
  `${groupChips.length} jezičkih pripadnosti, oba režima boje, filteri, tabele i detaljni panel.`);
