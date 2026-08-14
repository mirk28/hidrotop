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
               'data-arhaizmi.js', 'data-paleobalkan.js', 'data-varijante.js', 'data-ras.js', 'app.js',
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
  ok($('#basemap').textContent.includes('CartoDB') && $('#basemap').textContent.includes('Тамна'),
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
    ['XII vek', 'XII век'],
    // Rimski brojevi ostaju latinicom i kad ne sadrže X: „ИИ век" nije srpski
    // zapis. Veznik „I" je izuzetak, jer je češći od rimske jedinice.
    ['II vek', 'II век'],
    ['V vek p.n.e.', 'V век п.н.е.'],
    ['II–IV vek n.e.', 'II–IV век н.е.'],
    ['I ovde je isto', 'И овде је исто'],
    ['ili ovako ILI onako', 'или овако ИЛИ онако'],
    // Oznake spojene sa cifrom su citirani oblici, ne reči — uključujući i
    // grozd vezan crticom, gde bi se pisma inače pomešala („Е-V13").
    ['I2a-CTS10228', 'I2a-CTS10228'],
    ['E-V13', 'E-V13'],
    ['R1a-Z93 i I2a-PH908', 'R1a-Z93 и I2a-PH908'],
    ['v. b061 i e041', 'в. b061 и e041'],
    ['XIX-vekovnog', 'XIX-вековног'],
    ['do 45,8 odsto', 'до 45,8 одсто']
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

/* --- 4b. Druga osa: ocena po kontinuitetnom modelu --- */
const linkAutoOf = p => p.linkAuto || p.link;
const DIVERGENT = window.HIDROTOP.places.filter(p => p.linkAuto && p.linkAuto !== p.link);
ok(DIVERGENT.length > 0, 'nijedan zapis ne nosi linkAuto — druga osa nema šta da prikaže');
ok(META.models && META.models.mig && META.models.cont,
  'core.js ne definiše oba modela u meta.models');

$('#colormode').querySelector('button[data-mode="linkauto"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));
ok($('#legend-title').textContent.includes('kontinuitetnom'),
  `legenda ne prelazi na kontinuitetni model: "${$('#legend-title').textContent}"`);
const autoLegendOrder = [...$('#legend-list').querySelectorAll('li')].map(li => li.textContent.trim());
ok(JSON.stringify(autoLegendOrder) === JSON.stringify(wantedLinkLegend),
  `redosled legende po kontinuitetnom modelu je ${autoLegendOrder.join(' | ')}`);
ok(!created.markers.some(m => m.icon.html.includes('hollow')),
  'šupljih markera ne sme biti u režimu po kontinuitetnom modelu');
// Boja markera se stvarno menja tamo gde se modeli razilaze — inače bi treći
// režim bio kopija drugog i razlika se ne bi videla na karti.
{
  const p = DIVERGENT[0];
  const m = created.markers.find(x => x.placeRef && x.placeRef.id === p.id);
  ok(m && m.icon.html.includes(META.links[p.linkAuto].color),
    `marker "${p.id}" ne koristi boju ocene po kontinuitetnom modelu`);
}
$('#colormode').querySelector('button[data-mode="family"]').dispatchEvent(
  new window.MouseEvent('click', { bubbles: true }));

// Filter druge ose ima sopstvene brojače, izvedene preko podrazumevane vrednosti.
const autoChips = [...window.document.querySelectorAll('.chip[data-key="linkAuto"]')];
ok(autoChips.length === LINKS.length,
  `filter kontinuitetnog modela ima ${autoChips.length} dugmadi, očekivano ${LINKS.length}`);
for (const chip of autoChips) {
  const k = chip.dataset.val;
  const expected = window.HIDROTOP.places.filter(p => linkAutoOf(p) === k).length;
  ok(chip.textContent.includes(String(expected)),
    `dugme "${k}" prikazuje "${chip.textContent.trim()}", očekivano ${expected}`);
  if (!expected) continue;
  chip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  ok(created.markers.length === expected,
    `filter kontinuitetnog modela "${k}": na karti ${created.markers.length}, očekivano ${expected}`);
  const rows = window.document.querySelectorAll('#tablewrap tr[data-id]').length;
  ok(rows === expected, `filter kontinuitetnog modela "${k}": u tabeli ${rows} redova, očekivano ${expected}`);
  chip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
}
ok(created.markers.length === N, 'poništavanje filtera kontinuitetnog modela ne vraća sve unose');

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
// Kod naziva sa dve ocene panel mora prikazati obe i oba čitanja; inače bi
// kontinuitetno čitanje postojalo u podacima a nigde se ne videlo.
{
  const p = DIVERGENT.find(x => x.etymAuto) || DIVERGENT[0];
  const row = $(`#tablewrap tr[data-id="${p.id}"]`);
  ok(row, `nema reda u tabeli za "${p.id}"`);
  if (row) {
    row.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    const d = $('#detail').textContent;
    for (const k of [p.link, p.linkAuto]) {
      ok(d.includes(META.links[k].label),
        `panel (${p.id}) ne prikazuje ocenu "${k}"`);
    }
    ok(d.includes(p.etym.slice(0, 40)), `panel (${p.id}) ne prikazuje migracionističko čitanje`);
    if (p.etymAuto) {
      ok(d.includes(p.etymAuto.slice(0, 40)), `panel (${p.id}) ne prikazuje kontinuitetno čitanje`);
    }
    const napomena = $('#detail').querySelector('.d-two-models');
    ok(napomena, `panel (${p.id}) ne javlja da naziv nosi dve ocene`);
    ok(napomena && napomena.textContent.includes('različito'),
      `napomena za "${p.id}" ne kaže da se ocene razlikuju: "${napomena && napomena.textContent}"`);
  }
  // Drugo čitanje bez druge ocene: modeli se slažu u klasi a razilaze u tome
  // šta iz naziva izvode — napomena to mora reći tačno, inače tvrdi neistinu.
  const istaOcena = window.HIDROTOP.places.find(x => x.etymAuto && !x.linkAuto);
  ok(istaOcena, 'nijedan zapis ne nosi etymAuto bez linkAuto');
  if (istaOcena) {
    $(`#tablewrap tr[data-id="${istaOcena.id}"]`)
      .dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    const n2 = $('#detail').querySelector('.d-two-models');
    ok(n2 && n2.textContent.includes('ocenjuju isto'),
      `napomena za "${istaOcena.id}" ne kaže da je ocena ista: "${n2 && n2.textContent}"`);
    ok($('#detail').textContent.includes(istaOcena.etymAuto.slice(0, 40)),
      `panel (${istaOcena.id}) ne prikazuje kontinuitetno čitanje`);
  }
  // Tamo gde druge ocene nema, panel ostaje kakav je bio — jedno čitanje.
  const jedno = window.HIDROTOP.places.find(x => !x.linkAuto && !x.etymAuto);
  $(`#tablewrap tr[data-id="${jedno.id}"]`).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  ok(!$('#detail').querySelector('.d-two-models'),
    `panel (${jedno.id}) javlja dve ocene, a zapis nosi samo jednu`);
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
ok(about.includes('Dva modela, jedna baza'), 'nedostaje uvodni odeljak o dva modela');
ok(about.includes(META.models.cont.label) && about.includes(META.models.mig.label),
  'odeljak Metodologija ne imenuje oba modela');
ok(about.includes('Arheogenetika'), 'nedostaje odeljak o arheogenetici');
ok(about.includes('genetika datuje ljude'),
  'odeljak o arheogenetici ne kazuje granicu tog dokaza');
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
ok(about.includes('Konjektura umesto zapisa'),
  'nedostaje stavka o konjekturi u spisku grešaka');
ok(about.includes('Prvi pomen umesto starosti imena'),
  'nedostaje simetrična stavka o prvom pomenu i tišini');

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
   dodate čvorove, jer se detaljni panel, tabele i Leafletovi oblačići iscrtavaju
   iznova na svaki klik. Posmatrač javlja u mikrozadatku, pa se mora sačekati. */
(async () => {
  $('#pismo button[data-pismo="cyr"]').dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

  const p = window.HIDROTOP.places.find(x => x.local && x.modern);
  $(`#tablewrap tr[data-id="${p.id}"]`).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

  // Leafletovo sopstveno sučelje je tuđi tekst pun imena marki; u jsdom-u je
  // Leaflet zamenjen stubom, pa se pravilo proverava na ručnom čvoru.
  const POTPIS = '\u00a9 OpenStreetMap contributors, \u00a9 CARTO';
  const pod = window.document.createElement('div');
  pod.className = 'leaflet-control-attribution';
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

  izveštaj();
})();

function izveštaj() {
  if (failures.length) {
    console.error(`Smoke test: ${failures.length} problema\n  ` + failures.join('\n  '));
    process.exit(1);
  }
  console.log(`Smoke test: prošao — ${N} unosa, ${FAMS.length} porodica, ${LINKS.length} vrednosti veze na ` +
    `dve ose (${DIVERGENT.length} naziva sa dve ocene), ${groupChips.length} jezičkih pripadnosti, ` +
    `sva tri režima boje, filteri, tabele, detaljni panel, ` +
    `oba pisma (${N} naziva ostalo nepromenjeno u ćirilici) i fioka na uskom ekranu.`);
}
