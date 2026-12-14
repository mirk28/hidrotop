/*
 * Pokreće app.js u jsdom-u, sa minimalnim MapLibre stubom, i proverava da se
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

/* --- Minimalni MapLibre stub: beleži izvore, slojeve i stilove koje
   js/map-gl.js postavlja. Sam crtež se ne proverava (nema WebGL-a u jsdom-u);
   markeri se čitaju iz GeoJSON izvora koji modul drži (HIDROTOP_MAP). --- */
const gl = { sources: {}, layers: [], styles: [], built: 0 };
class StubMap {
  constructor(o) {
    this.o = o; this.h = {}; this.st = { layers: [] }; gl.built++; gl.styles.push(o.style);
    this.touchZoomRotate = { disableRotation() {} };
  }
  on(ev, fn) {
    (this.h[ev] = this.h[ev] || []).push(fn);
    if (ev === 'style.load') fn();
    if (ev === 'data') fn({ sourceId: 'openmaptiles', tile: {} });   // vektorske pločice „stigle"
    return this;
  }
  once() { return this; }
  addControl() { return this; }
  addSource(id, d) { gl.sources[id] = Object.assign({ setData(fc) { this.data = fc; } }, d); }
  getSource(id) { return gl.sources[id]; }
  addLayer(l) { gl.layers.push(l); this.st.layers.push(l); }
  getLayer(id) { return gl.layers.find(l => l.id === id); }
  removeLayer(id) { gl.layers = gl.layers.filter(l => l.id !== id); this.st.layers = gl.layers.slice(); }
  setLayoutProperty(id, k, v) { const l = this.getLayer(id); if (l) { l.layout = l.layout || {}; l.layout[k] = v; } }
  getStyle() { return this.st; }
  isStyleLoaded() { return true; }
  setStyle(st) {
    gl.styles.push(st); gl.sources = {}; gl.layers = []; this.st = { layers: [] };
    (this.h['style.load'] || []).forEach(f => f());
    (this.h.data || []).forEach(f => f({ sourceId: 'openmaptiles', tile: {} }));
  }
  hasImage() { return false; } addImage() {} resize() {}
  getCanvas() { return { style: {} }; }
  getContainer() { return window.document.getElementById('map'); }
  queryRenderedFeatures() { return []; }
  getMaxZoom() { return 18; } easeTo() {}
}
class StubPopup {
  setLngLat() { return this; } setHTML() { return this; } addTo() { return this; } remove() {}
  getElement() { return window.document.createElement('div'); }
}
const created = {
  get markers() { return window.HIDROTOP_MAP ? window.HIDROTOP_MAP.getPoints('places').features : []; },
  get tooltips() {
    const set = window.HIDROTOP_MAP.options.sets.find(x => x.id === 'places');
    return this.markers.filter(f => String(set.tooltip(f.properties.id)).includes('t-name')).length;
  }
};

window.maplibregl = {
  Map: StubMap, Popup: StubPopup,
  NavigationControl: class {}, AttributionControl: class {}, ScaleControl: class {}
};
window.URL.createObjectURL = () => 'blob:stub';
window.URL.revokeObjectURL = () => {};

/* --- matchMedia: jsdom ga uopšte nema. Stub razume samo `max-width`, što je
   sve što app.js pita, i vezuje ga za promenljivu širinu — pa se ponašanje na
   telefonu može stvarno pokrenuti, a ne samo pretpostaviti. --- */
let širina = 1400;
const upiti = [];
window.matchMedia = q => {
  const m = /max-width:\s*(\d+)px/.exec(q);
  const max = m ? Number(m[1]) : Infinity;
  const mql = {
    media: q, slušaoci: [],
    get matches() { return širina <= max; },
    addEventListener(_, h) { this.slušaoci.push(h); },
    removeEventListener(_, h) { this.slušaoci = this.slušaoci.filter(x => x !== h); },
    addListener(h) { this.slušaoci.push(h); },
    removeListener() {}
  };
  upiti.push(mql);
  return mql;
};
const postaviŠirinu = w => {
  širina = w;
  upiti.forEach(m => m.slušaoci.forEach(h => h({ matches: m.matches, media: m.media })));
};

const load = f => window.eval(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'));
const FILES = ['core.js', 'data-cat1-balkan.js', 'data-cat2-europa.js', 'data-cat3-azija.js',
               'data-cat4-zapad.js', 'data-veneti.js', 'data-anti.js', 'data-slaveni.js',
               'data-arhaizmi.js', 'data-paleobalkan.js', 'data-varijante.js', 'data-ras.js', 'map-gl.js', 'app.js',
               'translit.js'];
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

/* --- 0. Preslovljavanje --- */
{
  const T = window.HIDROTOP_PISMO;
  ok(T, 'translit.js nije izložio HIDROTOP_PISMO');

  // Ćirilica je podrazumevana, pa je zatičemo uključenu.
  ok(window.document.documentElement.lang === 'sr-Cyrl',
    `podrazumevano pismo nije ćirilica: lang="${window.document.documentElement.lang}"`);
  ok($('#tab-map').textContent === 'Карта', `jezičak karte nije preslovljen: "${$('#tab-map').textContent}"`);
  ok($('#q').getAttribute('placeholder').includes('назив'),
    `placeholder pretrage nije preslovljen: "${$('#q').getAttribute('placeholder')}"`);

  // Ono što nosi data-lat mora ostati latinicom i u ćiriličnom prikazu.
  ok($('.brand h1').textContent === 'SRB\u2011ONOMASTICON',
    `znak zaglavlja je preslovljen: "${$('.brand h1').textContent}"`);
  ok($('.brand p em').textContent.includes('srb'),
    `spisak korena u zaglavlju je preslovljen: "${$('.brand p em').textContent}"`);
  // Naziv, izvorni oblik i potvrda u tabeli moraju stajati doslovno kao u
  // bazi. Poređenje ide po zapisu, jer neki nazivi (Брежани, Ἄρσα) i u bazi
  // nisu latinični pa ih provera pisma ne bi razlikovala od preslovljenih.
  const poId = new Map(window.HIDROTOP.places.map(p => [p.id, p]));
  let nmProvereno = 0;
  for (const tr of window.document.querySelectorAll('#tablewrap tr[data-id]')) {
    const p = poId.get(tr.dataset.id);
    if (!p) continue;
    const ćelija = tr.querySelector('td.nm');
    if (!ćelija.textContent.startsWith(p.name)) {
      ok(false, `naziv "${p.name}" (${p.id}) je izmenjen u tabeli: "${ćelija.textContent}"`);
      break;
    }
    nmProvereno++;
  }
  ok(nmProvereno === N, `provereno ${nmProvereno}/${N} naziva u tabeli`);
  ok($('#pismo button[data-pismo="cyr"]').classList.contains('active'),
    'dugme za ćirilicu nije označeno kao izabrano');

  // Nazivi formata i marki nisu srpske reči i ne preslovljavaju se.
  ok($('#exp-geojson').textContent === 'GeoJSON',
    `dugme za izvoz je preslovljeno: "${$('#exp-geojson').textContent}"`);
  ok($('#basemap').textContent.includes('OpenFreeMap') && !$('#basemap').textContent.includes('ОпенФрее') && $('#basemap').textContent.includes('Тамна'),
    `izbor podloge nije tačno preslovljen: "${$('#basemap').textContent.replace(/\s+/g, ' ').trim()}"`);

  // Digraf mora da se raspozna od slučajnog susreta d+ž, l+j, n+j.
  ok(T.uĆirilicu('Ljubljana i Njegoš, džak') === 'Љубљана и Његош, џак',
    `digrafi: "${T.uĆirilicu('Ljubljana i Njegoš, džak')}"`);
  ok(T.uĆirilicu('nadživeti') === 'надживети',
    `nadživeti nije d+ž nego digraf: "${T.uĆirilicu('nadživeti')}"`);
  ok(T.uĆirilicu('injekcija') === 'инјекција',
    `injekcija nije n+j nego digraf: "${T.uĆirilicu('injekcija')}"`);

  // Tri sloja zaštite stranih oblika.
  for (const [ulaz, zašto] of [
    ['Râșnov', 'rumunski dijakritik'],
    ['Székesfehérvár', 'mađarski dijakritik'],
    ['Wolański', 'w i poljski dijakritik'],
    ['Ἄρσα', 'grčko pismo'],
    ['Rascia', 'imenovani izuzetak'],
    ['Suebi', 'imenovani izuzetak'],
    ['Naissus', 'imenovani izuzetak'],
    ['OpenStreetMap', 'ime marke'],
    ['Google Maps', 'ime marke'],
    ['CSV', 'naziv formata'],
    ['Seruia', 'oblik izvučen iz polja local'],
    ['Servia olim Moesia Superior', 'jezik starih karata'],
    ['Raitzenstadt', 'oblik izvučen iz polja local']
  ]) {
    ok(T.uĆirilicu(ulaz) === ulaz, `"${ulaz}" (${zašto}) preslovljeno u "${T.uĆirilicu(ulaz)}"`);
  }
  ok(T.uĆirilicu('Rascia je latinski naziv za Rašku') === 'Rascia је латински назив за Рашку',
    `mešana rečenica: "${T.uĆirilicu('Rascia je latinski naziv za Rašku')}"`);

  /* Zaštita izvučena iz baze ne sme da preraste u zaštitu srpskih reči: ono
     što je u polju `local` samo izvorni oblik nekog imena (Ras, Rosa, Slaveni)
     mora i dalje da se preslovljava kad se javi kao srpska reč u prozi. */
  for (const [ulaz, izlaz] of [
    ['Arsa > Ras', 'Арса > Рас'],
    ['srpski narod i Sloveni', 'српски народ и Словени'],
    ['Srbi, Vlasi i Slovenci', 'Срби, Власи и Словенци'],
    ['rosa i vlaga', 'роса и влага'],
    ['XII vek', 'XII век']
  ]) {
    ok(T.uĆirilicu(ulaz) === izlaz,
      `"${ulaz}" preslovljeno u "${T.uĆirilicu(ulaz)}", očekivano "${izlaz}"`);
  }

  // Povratak na latinicu mora vratiti tačno original, bez gubitka.
  const rečenica = 'Đačko društvo iz Njujorka čuvalo je džezvu i ljubičicu.';
  ok(T.uLatinicu(T.uĆirilicu(rečenica)) === rečenica,
    `povratni prolaz kvari tekst: "${T.uLatinicu(T.uĆirilicu(rečenica))}"`);

  $('#pismo button[data-pismo="lat"]').dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  ok($('#tab-map').textContent === 'Karta',
    `prebacivanje na latinicu ne vraća original: "${$('#tab-map').textContent}"`);
  ok(window.document.documentElement.lang === 'sr-Latn',
    `lang nije promenjen na sr-Latn: "${window.document.documentElement.lang}"`);
  ok(!/[\u0400-\u04FF]/.test($('#legend-list').textContent),
    'legenda je ostala ćirilična posle prebacivanja na latinicu');
}
/* Ostale provere porede latinične natpise iz core.js, pa idu u latiničnom
   prikazu. */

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
  famColors.some(c => m.properties.color === c)).length;
ok(usesFamilyColors > N * 0.5,
  `samo ${usesFamilyColors}/${N} markera koristi boju porodice u podrazumevanom režimu`);
ok(created.markers.some(m => m.properties.hollow),
  'nijedan marker nije iscrtan kao šupalj (homonimija) u režimu po porodici');

/* --- 4. Prekidač na "po vezi" prebojava markere --- */
$('#colormode').querySelector('button[data-mode="link"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));
const linkColors = LINKS.map(k => META.links[k].color);
const usesLinkColors = created.markers.filter(m =>
  linkColors.some(c => m.properties.color === c)).length;
ok(usesLinkColors === N, `posle prebacivanja ${usesLinkColors}/${N} markera koristi boju veze`);
// Svih pet vrednosti mora se stvarno pojaviti na karti u režimu „po vezi".
for (const k of LINKS) {
  ok(created.markers.some(m => m.properties.color === META.links[k].color),
    `nijedan marker ne koristi boju veze "${k}" (${META.links[k].color})`);
  ok($('#legend-list').textContent.includes(META.links[k].label),
    `legenda ne prikazuje vrednost veze "${k}"`);
}
ok(!created.markers.some(m => m.properties.hollow),
  'šupljih markera ne sme biti u režimu po vezi');
ok($('#legend-title').textContent.includes('veza'),
  `legenda nije promenjena: "${$('#legend-title').textContent}"`);
ok(created.markers.length === N,
  `tačke nisu ponovo postavljene posle promene boje (${created.markers.length}/${N})`);

$('#colormode').querySelector('button[data-mode="family"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));
ok($('#legend-title').textContent.includes('porodic'), 'legenda se ne vraća na režim po porodici');
for (const f of FAMS) {
  ok(created.markers.some(m => m.properties.color === META.families[f].color),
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

/* --- 11. Ponašanje na uskom ekranu --- */
{
  // Kartični prikaz tabele stoji na `data-label`; bez njih bi red na telefonu
  // ostao niz vrednosti bez ijedne oznake šta je šta.
  const ćelije = [...window.document.querySelectorAll('#tablewrap tr[data-id] td')]
    .filter(td => !td.classList.contains('nm'));
  const bezOznake = ćelije.filter(td => !td.getAttribute('data-label'));
  ok(ćelije.length > 0, 'tabela nema ćelija za proveru oznaka');
  ok(bezOznake.length === 0, `${bezOznake.length} ćelija tabele nema data-label`);

  const fioka = $('#sidebar'), zastor = $('#scrim'), otvori = $('#drawer-open');
  ok(zastor.hidden && !fioka.classList.contains('open'), 'fioka je otvorena pre nego što je dirnuta');

  postaviŠirinu(390);
  ok($('#legend-toggle').getAttribute('aria-expanded') === 'false',
    'legenda na telefonu nije sklopljena');

  otvori.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  ok(fioka.classList.contains('open') && !zastor.hidden,
    'dugme za filtere ne otvara fioku');
  ok(otvori.getAttribute('aria-expanded') === 'true', 'aria-expanded nije postavljen pri otvaranju');

  // Fioka mora imati bar tri izlaza: zastor, X i dugme na dnu.
  for (const [sel, kako] of [['#scrim', 'zastor'], ['#drawer-close', 'X'], ['#drawer-apply', 'dugme na dnu']]) {
    otvori.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    $(sel).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    ok(!fioka.classList.contains('open') && zastor.hidden, `fioka se ne zatvara na ${kako}`);
  }

  otvori.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  ok(!fioka.classList.contains('open'), 'fioka se ne zatvara na Escape');

  // Brojač se ponavlja na dnu fioke, jer je onaj na vrhu posle biranja
  // filtera van vidokruga.
  ok($('#drawer-apply').textContent.includes(String(N)),
    `dugme na dnu fioke ne prikazuje broj pogodaka: "${$('#drawer-apply').textContent}"`);

  // Prelazak na širok ekran mora da počisti stanje, inače zastor ostane preko
  // celog sadržaja iako bočna traka više nije fioka.
  otvori.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  postaviŠirinu(1400);
  ok(!fioka.classList.contains('open') && zastor.hidden,
    'zastor ostaje posle širenja prozora na stonu širinu');
  ok($('#legend-toggle').getAttribute('aria-expanded') === 'true',
    'legenda ostaje sklopljena na stonoj širini');
}

/* --- 12. Sadržaj iscrtan POSLE prelaska na ćirilicu --- */
/* Prethodne provere pisma gledale su zatečenu stranicu, koju je preslovio
   početni prolaz. Ovde se proverava drugi put — posmatrač koji hvata naknadno
   dodate čvorove, jer se detaljni panel, tabele i oblačići karte iscrtavaju
   iznova na svaki klik. Posmatrač javlja u mikrozadatku, pa se mora sačekati. */
(async () => {
  $('#pismo button[data-pismo="cyr"]').dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

  const p = window.HIDROTOP.places.find(x => x.local && x.modern);
  $(`#tablewrap tr[data-id="${p.id}"]`).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

  // Sopstveno sučelje karte je tuđi tekst pun imena marki; u jsdom-u je
  // MapLibre zamenjen stubom, pa se pravilo proverava na ručnom čvoru.
  const POTPIS = 'OpenFreeMap \u00a9 OpenMapTiles Data from OpenStreetMap';
  const pod = window.document.createElement('div');
  pod.className = 'maplibregl-ctrl-attrib';
  pod.textContent = POTPIS;
  window.document.body.appendChild(pod);

  await new Promise(r => setTimeout(r, 0));

  const d = $('#detail');
  for (const [sel, čeka] of [
    ['h2', p.name], ['.d-local', p.local], ['.d-root', p.root],
    ['.d-src', p.src[0]], ['.d-links a[href*="openstreetmap"]', 'OpenStreetMap'],
    ['.d-links a[href*="google"]', 'Google Maps']
  ]) {
    const el = d.querySelector(sel);
    ok(el && el.textContent.includes(čeka),
      `u panelu (${p.id}) "${sel}" ne sadrži "${čeka}" nego "${el && el.textContent}"`);
  }
  ok(d.querySelector('.d-links a[href*="wikipedia"]').textContent === 'Википедија',
    'link ka Vikipediji nije preslovljen — to je srpska reč');
  ok(d.textContent.includes('Први писани траг'),
    'naslovi polja u naknadno iscrtanom panelu nisu preslovljeni');
  ok(pod.textContent === POTPIS, `potpis karte je preslovljen: "${pod.textContent}"`);
  pod.remove();

  /* --- 13. Karta (MapLibre preko js/map-gl.js) --- */
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  ok(!/leaflet/i.test(html), 'index.html još učitava Leaflet');
  ok(/rel="icon"/.test(html), 'index.html nema favicon (pregledač traži /favicon.ico i dobija 404)');
  ok(FILES.indexOf('map-gl.js') >= 0 && FILES.indexOf('map-gl.js') < FILES.indexOf('app.js'),
    'map-gl.js mora da se učita pre app.js');
  ok(gl.built === 1, `karta je napravljena ${gl.built} puta, očekivano jednom`);
  ok(gl.sources['set-places'] && gl.sources['set-places'].cluster === true, 'izvor tačaka nije klasterovan');
  ok(gl.layers.some(l => l.id === 'hillshade'), 'nema sloja za senčenje reljefa');
  ok(gl.sources['set-places'].data.features.length === created.markers.length,
    'izvor na karti i stanje filtera nisu usklađeni');
  ok(fs.existsSync(path.join(ROOT, 'styles', 'dark-historic.json')) &&
    fs.existsSync(path.join(ROOT, 'styles', 'light-historic.json')), 'nedostaju stilovi karte u styles/');
  {
    const oblici = new Set(created.markers.map(m => m.properties.shape));
    ok(['diamond', 'triangle', 'square', 'circle'].every(o => oblici.has(o)),
      `tipovi objekata nemaju sve oblike: ${[...oblici].join(', ')}`);
    const sel = $('#basemap');
    sel.value = 'light-historic';
    sel.dispatchEvent(new window.Event('change', { bubbles: true }));
    ok(String(gl.styles[gl.styles.length - 1]).endsWith('styles/light-historic.json'),
      `promena podloge ne menja stil: ${gl.styles[gl.styles.length - 1]}`);
    ok(gl.sources['set-places'] && gl.layers.some(l => l.id === 'places-points'),
      'posle promene podloge tačke nisu vraćene na kartu');
    sel.value = 'topo';
    sel.dispatchEvent(new window.Event('change', { bubbles: true }));
    const topo = gl.styles[gl.styles.length - 1];
    ok(topo && topo.sources && /opentopomap/.test(topo.sources.raster.tiles[0]) &&
      /OpenStreetMap/.test(topo.sources.raster.attribution) && /OpenTopoMap/.test(topo.sources.raster.attribution),
      'OpenTopoMap nema ispravnu atribuciju');
    sel.value = 'dark-historic';
    sel.dispatchEvent(new window.Event('change', { bubbles: true }));
    const hs = $('#hillshade');
    hs.checked = true; hs.dispatchEvent(new window.Event('change', { bubbles: true }));
    ok(gl.layers.find(l => l.id === 'hillshade').layout.visibility === 'visible', 'reljef se ne uključuje');
    hs.checked = false; hs.dispatchEvent(new window.Event('change', { bubbles: true }));
    ok(/Тамна/.test(sel.options[0].textContent) && /OpenFreeMap/.test(sel.options[0].textContent),
      `izbor podloge nije tačno preslovljen: "${sel.options[0].textContent}"`);
  }

  {
    // Spora veza (Save-Data, 2g/3g): vektorska podrazumevana podloga kreće kao OSM raster.
    Object.defineProperty(window.navigator, 'connection', { value: { effectiveType: '3g', saveData: false }, configurable: true });
    const div = window.document.createElement('div');
    window.document.body.appendChild(div);
    const javljeno = [];
    const spora = window.MapGL.create({ container: div, basemap: 'dark-historic', sets: [] });
    spora.on('basemap', e => javljeno.push(e));
    await spora.ensure();
    ok(spora.basemap === 'osm' && spora.lightStart, `na sporoj vezi karta ne kreće kao raster: ${spora.basemap}`);
    ok(javljeno.some(e => e.key === 'osm' && e.slow), 'izbor podloge nije obavešten o rasterskom početku');
    const brza = window.MapGL.create({ container: div, basemap: 'dark-historic', sets: [], lightOnSlow: false });
    await brza.ensure();
    ok(brza.basemap === 'dark-historic', 'lightOnSlow: false ne isključuje rasterski početak');
    delete window.navigator.connection;
    div.remove();
  }

  izveštaj();
})();

function izveštaj() {
  if (failures.length) {
    console.error(`Smoke test: ${failures.length} problema\n  ` + failures.join('\n  '));
    process.exit(1);
  }
  console.log(`Smoke test: prošao — ${N} unosa, ${FAMS.length} porodica, ${LINKS.length} vrednosti veze, ` +
    `${groupChips.length} jezičkih pripadnosti, oba režima boje, filteri, tabele, detaljni panel, ` +
    `oba pisma (${N} naziva ostalo nepromenjeno u ćirilici) i fioka na uskom ekranu.`);
}
