/*
 * Generiše IZVESTAJ.md iz baze u js/data-*.js.
 * Pokretanje:  node tools/build-report.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const FILES = ['core.js', 'data-cat1-balkan.js', 'data-cat2-europa.js',
               'data-cat3-azija.js', 'data-cat4-zapad.js',
               'data-veneti.js', 'data-anti.js', 'data-slaveni.js',
               'data-arhaizmi.js', 'data-paleobalkan.js', 'data-varijante.js', 'data-ras.js'];

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of FILES) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), sandbox, { filename: f });
}

const DB = sandbox.window.HIDROTOP;
const META = DB.meta;
const famOrder = f => META.families[f].order;
const FAM_KEYS = Object.keys(META.families).sort((a, b) => famOrder(a) - famOrder(b));
const P = DB.places;
P.forEach(p => { if (!p.family) p.family = 'srb'; });
P.sort((a, b) => (famOrder(a.family) - famOrder(b.family)) || (a.cat - b.cat) || a.id.localeCompare(b.id));

/* Provera integriteta: svaki zapis mora razrešiti sve pretrage koje app.js radi
   pri crtanju markera, tabele i detaljnog panela. */
const CONF = ['visoka', 'srednja', 'niska'];
const PERIODS = ['Antika', 'Kasna antika', 'Rani srednji vek', 'Srednji vek', 'Novi vek', 'Moderno doba'];
const problems = [];
const seen = new Set();
for (const p of P) {
  const err = m => problems.push(`${p.id} (${p.name}): ${m}`);
  if (seen.has(p.id)) err('duplikat id-a'); else seen.add(p.id);
  if (!META.links[p.link]) err(`nepoznat link "${p.link}"`);
  if (!META.families[p.family]) err(`nepoznata porodica "${p.family}"`);
  if (!META.categories[p.cat]) err(`nepoznata kategorija "${p.cat}"`);
  if (!META.types[p.type]) err(`nepoznat tip "${p.type}"`);
  if (!CONF.includes(p.conf)) err(`nepoznata pouzdanost "${p.conf}"`);
  if (!PERIODS.includes(p.period)) err(`nepoznat period "${p.period}"`);
  if (!META.roots.includes(p.root)) err(`koren "${p.root}" nije u spisku traženih korena`);
  // `group` je opciono, ali ako postoji mora biti iz rečnika u core.js,
  // jer se iz njega gradi filter jezičke pripadnosti.
  if (p.group !== undefined && !META.groups[p.group]) err(`nepoznata jezička pripadnost "${p.group}"`);
  if (typeof p.lat !== 'number' || Math.abs(p.lat) > 90) err(`neispravna geografska širina "${p.lat}"`);
  if (typeof p.lon !== 'number' || Math.abs(p.lon) > 180) err(`neispravna geografska dužina "${p.lon}"`);
  for (const f of ['name', 'country', 'region', 'attested', 'etym']) {
    if (!p[f] || !String(p[f]).trim()) err(`prazno polje "${f}"`);
  }
  if (!Array.isArray(p.src) || !p.src.length) err('nema navedenih izvora');
}
// Unosi se međusobno pozivaju oznakama oblika „v. b046" usred etimologije.
// Takva veza puca nečujno kad se zapis preimenuje, pa se proverava zasebno.
const IDS = new Set(P.map(p => p.id));
let xrefs = 0;
for (const p of P) {
  for (const ref of String(p.etym).match(/\b[a-z]\d{3}\b/g) || []) {
    xrefs++;
    if (!IDS.has(ref)) problems.push(`${p.id} — upućuje na nepostojeći zapis "${ref}"`);
  }
}

if (problems.length) {
  console.error(`Pronađeno ${problems.length} problema u bazi:\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`Provera integriteta: ${P.length} zapisa ispravno, ${xrefs} unakrsnih referenci razrešeno.`);

const LINK_LABEL = {
  direct: '**POTVRĐENA**', probable: '*verovatna*',
  disputed: '`SPORNA`', unrelated: '~~nepovezano~~',
  literary: '`ARHAIZAM`'
};
// Svaka vrednost iz core.js mora imati oznaku u izveštaju, inače bi red tabele
// tiho ostao prazan.
const linkGaps = Object.keys(META.links).filter(k => !LINK_LABEL[k]);
if (linkGaps.length) {
  console.error('Nedostaje oznaka u LINK_LABEL za: ' + linkGaps.join(', '));
  process.exit(1);
}
const cell = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const coord = p => `${p.lat.toFixed(4)}, ${p.lon.toFixed(4)}`;

const count = (key, rows = P) => rows.reduce((a, p) => (a[p[key]] = (a[p[key]] || 0) + 1, a), {});
const byLink = count('link'), byType = count('type'), byFam = count('family');

// Zapisi koji leže preko granica nose složeno polje ("Rumunija / Ukrajina"),
// pa se mora razložiti da brojač ne bi svaku kombinaciju računao kao državu.
const COUNTRIES = new Set(P.flatMap(p => p.country.split('/').map(c => c.trim())));

const FAM_INTRO = {
  srb: `Izvorni korpus ovog kataloga. Koreni \`srb-\` \`serb-\` \`sarb-\` \`sorb-\` \`sorab-\` \`sard-\` \`serd-\` \`sirb-\` \`surb-\` \`zerv-\` \`serv-\`.

Etnonim je ime **jednog konkretnog naroda**, prvi put nesporno zabeleženo 631. godine kod Fredegara. Toponimski je najproduktivniji od tri korena: daje na stotine imena naselja, gotovo isključivo oikonima (imena mesta), koncentrisanih u dva areala — Lužica sa češko-poljskim zaleđem, i zapadni Balkan.`,

  ven: `Najbrojnija i geografski najšira porodica. Koreni \`venet-\` \`vened-\` \`vend-\` \`vind-\` \`vent-\` \`vene-\` \`wend-\` \`wind-\` \`winid-\` \`enet-\`.

Za razliku od korena \`srb-\`, ovo je pre svega **egzonim**: tako su Slovene zvali drugi. Rimljani *Venedi* (Plinije 77. n.e. — najstariji pomen u čitavoj bazi), Germani *Wenden / Winden / Winidi*, Finci i Estonci *Venäjä / Vene*. Jedini domaći slovenski refleks istog korena su **Vjatiči** (\\*vętitji), sa nazalom ę < \\*ven-.

U antici je koren bio pretežno **horonimski i hidronimski** (Venedski zaliv, Venedske planine), za razliku od oikonimskog \`srb-\` — što ukazuje na starije i šire rasprostranjeno ime.

Porodica sadrži i **tri nezavisna antička naroda istog imena** koji sa Slovenima nemaju veze: jadranske Venete (sopstveni indoevropski jezik, preko 300 natpisa), armoričke Venete (Kelti, Cezarovi protivnici) i paflagonske Enete (Homer). Glavni izvor lažnih pogodaka je keltski pridev \\*vindo- „beo" (Vindobona → Beč, Vindonissa → Windisch, Vindolanda) i britski apelativ *venta* „polje, tržište" (Winchester, Caerwent).`,

  ant: `Najmanja porodica i jedina sa **gotovo nultim toponimskim tragom**. Koreni \`ant-\` \`anti-\` \`ante-\`.

Anti su bili slovenski plemenski savez između Dnjestra i Dnjepra, IV–VII vek. Ime je ušlo čak i u titulaturu Justinijana I (*Anticus Maximus*), a antska lična imena zabeležena kod Menandra (Mezamir, Idarizije, Kelagast) čine najstariji sloj slovenske antroponimije uopšte.

Ipak, mesnih imena nema. Razlog je hronološki: etnonim je nestao iz upotrebe **602. godine**, vekovima pre nego što je u istočnoj Evropi nastala pisana toponimija. Istovremeno, niz \`ant-\` je najšumniji od svih traženih korena, jer ga nezavisno proizvode grčko ἀντί „nasuprot", latinsko *ante* „pred" i *antiquus* „star", te germansko *and-* „nasuprot". Najopasniju zamku čini na stotine ukrajinskih i ruskih sela **Antonivka / Antonovka** — na tačno onom prostoru gde su Anti živeli, ali od hrišćanskog imena Anton.`,

  slav: `Treća grana Jordanesove trijade. Koreni \`sclav-\` \`sklav-\` \`slav-\` \`slov-\` \`sloven-\` \`schiav-\` \`esclav-\` \`saqlab-\`.

Jedino od četiri imena ovog kataloga koje je **preživelo kao živo samoime**, i to četiri puta nezavisno: Slovenci, Slovaci, Slavonci i ilmenski Sloveni — sva četiri na periferiji slovenskog prostora, nijedno u njegovom jezgru.

Porodica se ponaša suprotno od SRB korpusa: dala je vrlo malo imena naselja, a vrlo mnogo **horonima** — vizantijske *Sklavinije*, latinsku *Sclavoniju*, *Slovensko*, *Sloveniju*. Ima i dva sloja kakvih ostale tri porodice uopšte nemaju:

- **arapski** — \`Ṣaqāliba\`, odakle slovenske *taife* u Španiji XI veka (Denija, Valensija, Tortosa, Almerija);
- **leksički** — \`sclavus\` je u pola Evrope postao obična imenica za roba: *schiavo*, *esclave*, *esclavo*, *Sklave*, *slave*. To je jedini slučaj u čitavoj bazi da etnonim pređe u apelativ, i najvažnija paralela sa Porfirogenitovom (netačnom) etimologijom Srba od *servus*.

Najveći izvor lažnih pogodaka je praslovensko \\*\`slava\` „slava" i \\*\`slovo\` „reč", koje gradi hiljade toponima od dvočlanih ličnih imena — Wrocław (< Vratislav), Bratislava (< Braslav), Slavkov (< Slavek), Preslav, Sławno, Slavonice. Odnos je oko **sto prema jedan** u korist neetnonimskih.`,

  arh: `Imena koja pisci **svesno pozajmljuju iz antičke literature** da bi njima označili savremene narode. Koreni \`tribal-\` \`mizij-\` \`moes-\` \`get-\` \`dak-\` \`skit-\` \`paion-\` \`ilir-\` \`ilirik-\` \`dalmat-\` \`sarmat-\` \`got-\`.

Vizantijska aticizirajuća istoriografija Srbe zove *Τριβαλλοί*, Bugare *Μυσοί*, Mađare *Παίονες*, Osmanlije *Σκύθαι*. **Nijedan od tih naziva ne tvrdi poreklo** — reč je o književnom registru koji izbegava „varvarska" imena nepoznata klasičnim uzorima. Halkokondil, koji Srbe dosledno zove Tribalima, u istom delu piše da Tribali, Bugari, Poljaci, Rusi i Iliri govore istim jezikom.

Porodica obuhvata i renesansni slavizam (Pribojević 1532, Orbini 1601, Vitezović 1700), gotsku tezu *Letopisa popa Dukljanina (Barskog rodoslova)*, i **administrativno stvaran život imena Illyria**: habzburške *Privilegia Illyrica* (1690–95) pod kojima su Srbi službeno *Natio Illyrica*, *Illyrische Hofdeputation* (1745), Napoleonove Ilirske provincije (1809–13), Kraljevinu Iliriju (1816–49) i Gajev ilirski pokret.

Gotovo svi unosi nose oznaku \`ARHAIZAM\`: ni „potvrđena veza" ni „nepovezano" ne opisuju ono što se ovde dešava.`,

  pal: `**Stvarni** gvozdenodopski narodi Balkana, njihove teritorije i rimske provincije i gradovi izvedeni iz tih imena. Koreni \`tribal-\` \`moes-\` \`dardan-\` \`ilir-\` \`delmat-\` \`dak-\` \`get-\` \`trak-\` \`panon-\` \`paion-\` \`makedon-\` i preko trideset drugih plemenskih osnova.

Njihova sudbina nije bilo poslovenjavanje nego **romanizacija** severno od Jirečekove linije i **helenizacija** južno od nje. Jezički potomci su Vlasi i Aromuni, delimično i Albanci — ne Sloveni. Presudan negativan dokaz je supstratni rečnik: rumunski i albanski dele oko stotinu reči nepoznatog, paleobalkanskog porekla (*brad / bredh*, *vatră / vatër*, *ţap / cjap*); u srpskom takvog sloja nema.

Ono što jeste prešlo Slovenima jesu **imena mesta**, i to preko romanskih govornika kao posrednika: Naissus → Niš, Scupi → Skopje, Ulpiana → Lipljan, Doclea → Duklja, Astibo → Štip, Serdica → Sredec, Lychnidos → Ohrid. Kontrolni primeri potvrđuju pravilo sa druge strane: tamo gde je gradski život prekinut, ime je nestalo (Viminacium → Braničevo, Bylazora → Veles, Mursa → Osijek).

Porodica se mora čitati zajedno sa porodicom ARH i **strogo odvojeno od nje**. Polje \`link\` ovde meri vezu sa etnonimom same porodice: \`POTVRĐENA\` znači da je ime izvedeno iz paleobalkanskog etnonima (Dardania < Dardani), \`nepovezano\` da je reč o imenu mesta koje sa etnonimom nema veze (Naissus, Scupi). Uz to svaki unos nosi i **jezičku pripadnost** (ilirska, tračka, dačko-getska, keltska, pajonska, grčka, romanska, neutvrđena).`,

  ras: `Niz \`ras-\` **nije jedan koren nego najmanje četiri nezavisna**, i ova porodica postoji da bi ih razdvojila. Koreni \`ras-\` \`arsa-\` \`rasc-\` \`rac-\` \`raizen-\` \`rasin-\` \`rasna-\` \`rasen-\` \`tirsen-\` \`etrusk-\` \`ret-\` \`rha-\` \`rosa-\`.

1. **Raški kompleks** — stvaran i dobro dokumentovan. Tvrđava *Ras* kod Novog Pazara, po Evansovoj i danas prihvaćenoj pretpostavci iz Prokopijeve \`Ἄρσα\` u Dardaniji, daje reku Rašku, oblast Rašku, latinsko *Rascia*, mađarsko *Rác* i nemačko *Raizen*. To je **cela zapadna i ugarska nomenklatura za Srbiju**, koju pretraga po korenu \`srb-\` potpuno promašuje — najvažniji praktični razlog za postojanje ove porodice.
2. **Etrursko \`rasna\`** — samoime Etruraca, koje u njihovim natpisima prosto znači „narod" (*meχlum rasnal* „zajednica naroda", *tular rasnal* „međa naroda"). Etrurski **nije indoevropski jezik**: od Riksa 1998. svrstava se u tirsensku porodicu sa retskim i lemnoskim, a sva tri su pretpaleoevropska.
3. **Semitsko \`raʾs\`** „glava, rt" — od Ras Šamre i Ras Tanure do Ras Dašena i etiopske titule *ras*, odakle i rastafarijanstvo.
4. **Indoevropsko \`*ros-\`** „rosa, vlaga" — hidronimski koren koji daje Rasinu, istarsku Rašu (ant. *Arsia*), Ptolomejevo \`Ῥᾶ\` za Volgu, vedsku *Rasā* i litavsko *rasà*.

Polje \`link\` ovde meri vezu sa **raškim** kompleksom kao referentnim imenom porodice; sve ostalo nosi oznaku \`nepovezano\`. Porodica sadrži i posebnu grupu unosa o **slovenskim čitanjima etrurskih natpisa**, od Volanjskog (1846) preko Bilbije (1984) do Pešića i Luković-Pjanović — jer je izjednačenje Rašana sa Etrurcima jedna od najraširenijih tvrdnji autohtonističke literature, i ovde se može videti tačno gde puca.`
};

const famProblems = FAM_KEYS.flatMap(f => [
  typeof META.families[f].order !== 'number' && `porodica "${f}" nema numeričko polje order`,
  !FAM_INTRO[f] && `porodica "${f}" nema uvodni tekst u FAM_INTRO`
].filter(Boolean));
if (famProblems.length) {
  console.error('Problemi u definiciji porodica:\n  ' + famProblems.join('\n  '));
  process.exit(1);
}

const CAT_INTRO = {
  1: 'Tri jasno razdvojena sloja: antički (nijedno ime nije etnonimsko), srednjovekovni (vizantijski spisi, srpske povelje, osmanski defteri — etnonimsko imenovanje nesumnjivo) i moderni sloj političkih preimenovanja 1848–2004.',
  2: 'Sadrži najstariji nesporni pomen etnonima uopšte (Fredegarovi *Surbi*, 631) i najbolje dokumentovane etnonimske toponime u Evropi (Zerbst 949, Zörbig 961). Napomena: Nemci su Srbe zvali *Wenden*, pa se veliki deo korpusa krije pod korenom Wend-.',
  3: 'Dva prava antička pomena (Plinije, Ptolomej) i jedna stvarna vizantijska naseobina (Gordoservon); sve ostalo su nezavisni anadolski, semitski i iranski koreni.',
  4: 'Nijedan etnonimski toponim. Tri generatora fonetski sličnih imena: latinski *sorbus* (oskoruša), rimski antroponim *Servius*, i predindoevropski *Sard-* na Sardiniji.',
  5: 'Dodatak izvan traženog okvira; sadrži Serbin u Teksasu — jedino naselje kome su ime dali sami Srbi (lužički), a ne njihovi susedi.'
};

let out = `# SRB-ONOMASTICON

**Globalni katalog toponima, hidronima i oronima izvedenih iz četiri slovenska etnonima, sa paleobalkanskim slojem i arhaizirajućim egzonimima**

| Porodica | Koreni | Unosa |
|---|---|---|
${FAM_KEYS.map(f => `| **${META.families[f].short}** | ${META.families[f].note.split(', ').map(r => '`' + r + '`').join(' ')} | ${byFam[f] || 0} |`).join('\n')}

*Automatski generisano iz baze — ne uređivati ručno. Izvor: \`js/data-*.js\`. Regeneracija: \`node tools/build-report.js\`*

---

## Sažetak nalaza

| Pokazatelj | Vrednost |
|---|---|
| Ukupno unosa | **${P.length}** |
| Država i teritorija | ${COUNTRIES.size} |
| Potvrđena veza sa etnonimom | **${byLink.direct || 0}** |
| Verovatna veza | ${byLink.probable || 0} |
| Sporni slučajevi | ${byLink.disputed || 0} |
| Nepovezano (homonimija) | **${byLink.unrelated || 0}** |
| Arhaizirajući egzonimi | ${byLink.literary || 0} |
| Toponima / hidronima / oronima / horonima / etnonima | ${byType.toponim || 0} / ${byType.hidronim || 0} / ${byType.oronim || 0} / ${byType.horonim || 0} / ${byType.etnonim || 0} |

> **Osnovni zaključak.** Od ${P.length} pregledanih naziva, ${(byLink.direct || 0) + (byLink.probable || 0)} ima potvrđenu ili verovatnu vezu sa etnonimom, dok je ${byLink.unrelated || 0} nazivā nepovezano. Većina „srpski zvučnih" imena na svetu potiče iz latinskog \`sorbus\` (oskoruša), rimskog imena \`Servius\`, persijskog \`sar-\` („čelo, glava"), lidijskog \`Sfard\` i grčkog \`zervós\` („levi"). Kod porodice VEN istu ulogu igra keltski pridev \\*vindo- „beo" i britski apelativ *venta*; kod porodice ANT grčko ἀντί i hrišćansko ime Anton; kod porodice SLAV, ubedljivo najmasovnije, praslovensko \\*slava „slava" u dvočlanim ličnim imenima. Prava etnonimska imena grupišu se u **dva areala**: Lužica sa češko-poljskim zaleđem, i zapadni Balkan.

### Jordanesova trijada — i zašto su sve porodice prikazane zajedno

Podela nije proizvoljna. Postavio ju je **Jordanes 551. godine** u *Getici*, jednom rečenicom koja je i danas polazište svake rasprave o etnogenezi Slovena:

> *„ab una stirpe exorti, tria nunc nomina ediderunt, id est Venethi, Antes, Sclaveni"*
> — iz jednog korena potekli, danas nose tri imena: Venethi, Anti, Sklavini.

Time su **sve tri grane trijade sada u bazi**, a uz njih i \`SRB\` — ime jednog konkretnog naroda, koje se u izvorima javlja *unutar* tog okvira, nikada umesto njega. Ta hijerarhija potvrđena je iz tri nezavisna pravca:

- **Jordanes** (551): Venethi je krovno ime, Antes i Sclaveni su dve grane.
- **Fredegar** (631), poglavlja IV.48 i IV.68: Samovi podanici su *Winidi*, Drvanovi *Surbi*. Jedan pisac, jedna godina, dva imena — jedno opšte, jedno posebno.
- **Ajnhard** (oko 830), *Vita Karoli* 15: *Sclavi* je krovno ime, a *Sorabi* jedno od četiri plemena pod njim, uz Veletabe, Obodrite i Bohemane.

Uz to, isti **Ptolomej** beleži i Οὐενέδαι na Visli (III.5) i Σέρβοι iza Volge (V.8), a ista **Tabula Peutingeriana** navodi *Venedi* dvaput, a Srbe nijednom.

Odatle i hronologija imena: *Venedi* od I veka, *Anti* i *Sclaveni* od VI, *Surbi* od VII.

Zanimljivo je i da je svako od četiri imena završilo u vladarskoj tituli ili ikonografiji, a nijedna od tih titula nije opisivala stvarnu vlast: Justinijanov *Anticus Maximus* (533), danski i švedski „kralj **Venda**" (do 1972/1973), personifikacija **Sclavinia** na minijaturi Otona III (oko 1000), i ugarsko-habzburška titula u kojoj *Servia* i *Sclavonia* stoje jedna do druge sve do 1918.

### Oznake u koloni „Etimologija"

| Oznaka | Značenje |
|---|---|
| **POTVRĐENA** | Ime je izvedeno iz etnonima *Srb / Sorb*, sa dokumentovanom tvorbom i istorijskim kontekstom |
| *verovatna* | Tvorba upućuje na etnonim, obično preko ličnog imena *Srb / Sarb / Sârbu*, ali neposredan dokaz izostaje |
| \`SPORNA\` | Nauka je podeljena; obe strane imaju ozbiljne argumente |
| ~~nepovezano~~ | Etimologija je poznata i vodi drugom korenu; sličnost je slučajna |
| \`ARHAIZAM\` | Ime jeste svesno primenjeno na dati narod, ali kao književna ili kancelarijska konvencija, bez tvrdnje o poreklu |

Uz svaki unos stoji i pouzdanost **lokacije i identifikacije** (visoka / srednja / niska) — ona se odnosi na ubikaciju, ne na etimologiju.

---
`;

for (const f of FAM_KEYS) {
  const famRows = P.filter(p => p.family === f);
  if (!famRows.length) continue;
  const fs_ = count('link', famRows);

  out += `\n---\n\n# Porodica ${META.families[f].short} — ${META.families[f].label}\n\n`;
  out += `${FAM_INTRO[f]}\n\n`;
  out += `*${famRows.length} unosa — potvrđenih: ${fs_.direct || 0}, verovatnih: ${fs_.probable || 0}, spornih: ${fs_.disputed || 0}, nepovezanih: ${fs_.unrelated || 0}, arhaizama: ${fs_.literary || 0}*\n`;

  for (const c of Object.keys(META.categories)) {
    const rows = famRows.filter(p => String(p.cat) === String(c));
    if (!rows.length) continue;
    const sub = count('link', rows);

    out += `\n## ${META.families[f].short} · Kategorija ${c}: ${META.categories[c].label}\n\n`;
    if (f === 'srb') out += `${CAT_INTRO[c]}\n\n`;
    out += `*${rows.length} unosa — potvrđenih: ${sub.direct || 0}, verovatnih: ${sub.probable || 0}, spornih: ${sub.disputed || 0}, nepovezanih: ${sub.unrelated || 0}, arhaizama: ${sub.literary || 0}*\n\n`;
    out += '| Naziv (originalni / istorijski) | Današnji naziv | Tip | Lokacija | Prvi pisani trag / period | Etimologija / beleška |\n';
    out += '|---|---|---|---|---|---|\n';

    for (const p of rows) {
      const name = cell(p.name) + (p.local && p.local !== p.name ? `<br>*${cell(p.local)}*` : '');
      const modern = p.modern ? cell(p.modern) : '— *(nepromenjen)*';
      const type = `${p.type}<br>\`${p.root}-\`` +
        (p.group ? `<br>*${cell(META.groups[p.group].label)}*` : '');
      const loc = `${cell(p.country)}<br>${cell(p.region)}<br>\`${coord(p)}\``;
      const att = `${cell(p.attested)}<br>*${p.period}*`;
      const ety = `${LINK_LABEL[p.link]} · pouzdanost ${p.conf}<br>${cell(p.etym)}<br><br>**Izvori:** ${cell(p.src.join('; '))}`;
      out += `| ${name} | ${modern} | ${type} | ${loc} | ${att} | ${ety} |\n`;
    }
    out += '\n';
  }
}

out += `
---

## Metodologija

### Pregledani primarni izvori

**Antika i kasna antika**
- **Klaudije Ptolomej, *Geographia* V.8.13** — Σέρβοι u Azijskoj Sarmatiji, između Keraunskih gora i reke Rhe (Volge). Jedini grčki geografski pomen; rukopisna tradicija nesigurna.
- **Plinije Stariji, *Naturalis Historia* VI.19** — *Serbi* iznad Meotide (rukopisne varijante: Serri, Sirbi).
- **Tabula Peutingeriana** — pregledana u celini. **Negativan nalaz**: nijedan etnonimski zapis; jedini relevantan unos je panonska stanica *Servitium*.
- **Itinerarium Antonini**, **Notitia Dignitatum** — daju *Sorviodunum* (Britanija) i *Sorviodurum* (Recija), oba keltska.
- **Herodot, Strabon, Diodor** — za jezero Sirbonis i za Sardis.

**Izvori za Venede i Ante**
- **Plinije Stariji, *NH* IV.97 (77. n.e.)** — *Venedi* uz Vislu; najstariji pomen bilo kog imena iz ovog kataloga.
- **Tacit, *Germania* 46 (98)** — *Venethi*; izričito kolebanje da li ih svrstati među Germane ili Sarmate.
- **Ptolomej, *Geographia* III.5** — Οὐενέδαι kao „najveći narod" Evropske Sarmatije, uz izvedene nazive *Venedski zaliv* i *Venedske planine*.
- **Tabula Peutingeriana** — **pozitivan nalaz**: „Venadi Sarmatae" i „Venedi", na dva mesta. Ista karta ne poznaje nijedno srpsko ime.
- **Jordanes, *Getica* V.34–35 (551)** — trojna formula Venethi / Antes / Sclaveni; Anti se prostiru „od Dnjestra do Dnjepra".
- **Prokopije, *De Bello Gothico* VII.14** — etnografija Anta i Sklavina; sporni pasus o zajedničkom starijem imenu Σπόροι.
- **Menandar Protiktor, fr. 5 (oko 560)** — antsko poslanstvo Avarima; imena Mezamir, Idarizije, Kelagast čine najstariji sloj slovenske antroponimije.
- **Teofilakt Simokata VIII.5 (602)** — pohod avarskog vojskovođe Apsiha; poslednji pomen Anta uopšte.
- **Justinijanove Novele** — carski pridevak *Anticus Maximus*, uz Gothicus i Vandalicus.
- **Fredegarova hronika IV.48** — *Sclavi cognomento Winidi*; Samo kao *rex Winidorum*.
- **Pavle Đakon, *Historia Langobardorum* I.13** — *Anthaib*, jedini mogući toponimski trag Anta.
- **Henrik Livonski, *Chronicon Livoniae* X.14, XVI.3** — baltički Vendi kod reke Vinde (Vente) i njihova seoba ka Cesisu (Wenden).
- **Venetski natpisi iz Estea** (Pellegrini–Prosdocimi, Lejeune, Untermann) — preko 300 tekstova; osnov za razgraničenje jadranskih Veneta od vislanskih Venedā.

**Izvori za Sklavine**
- **Pseudo-Cezarije, *Erotapokriseis* 110 (oko 525–550)** — Σκλάβοι; najstariji grčki pomen imena, stariji i od Prokopija.
- **Prokopije, *De Bello Gothico* VII.14** — Σκλαβηνοί; grčko umetnuto -κ- koje objašnjava sve zapadne oblike (*Sclavonia*, *schiavo*, *esclave*, *Sklave*, *slave*).
- **Menandar Protiktor, fr. 21 (oko 578)** — odgovor slovenskog kneza Davrentija avarskim izaslanicima.
- **Teofilakt Simokata VI.7–9, VII.2–5** — imenovani sklavinski arhonti: Ardagast, Musokije, Peiragast.
- **Pseudo-Mavrikijev *Strategikon* XI.4** — poglavlje „O Sklavima i Antima"; najbolji etnografski opis ranih Slovena, pisan kao vojno uputstvo.
- **Teofan Ispovednik i Nikifor** — *Σκλαβηνίαι* kao vizantijska administrativna odrednica; deportacije Slovena u Bitiniju, potvrđene i carskim olovnim pečatom iz 694/695.
- **Miracula Sancti Demetrii I–II** — imenovana slovenska plemena pod Solunom (Draguviti, Sagudati, Velegeziti, Rinhini).
- **Konstantin VII, *DAI* 50** — Milinzi i Jezerci na Tajgetu; **DAI 32** — etimologija Srba od *servus*.
- **Ajnhard, *Vita Karoli* 15 (oko 830)** — *Sclavi* kao krovno ime, *Sorabi* kao jedno od četiri plemena pod njim.
- **Bavarski geograf** (oko 850) — popis slovenskih naroda severno od Dunava, sa *Surbi* i *Zeriuani*.
- **Letopis popa Dukljanina (Barski rodoslov)** — *Regnum Sclavorum* kao krovni horonim istočnog Jadrana.
- **Evanđelistar Otona III** (München, BSB Clm 4453) — personifikacija *Sclavinia* uz Germaniju, Galiju i Rim.
- **Arapski i persijski geografi** — Ibn Ḫurradāḏbih, Ibn Rusta, al-Masʿūdī, Ibn Faḍlān (922), Ibrāhīm ibn Yaʿqūb (965), *Ḥudūd al-ʿālam* (982): *Ṣaqāliba* / *Saqlāb*.
- **Ibn ʿIḏārī, *al-Bayān al-Muġrib*** i **Wasserstein** — slovenske *taife* u Španiji (Denija, Valensija, Tortosa, Almerija).
- **Verlinden, *L'esclavage dans l'Europe médiévale*** i **Du Cange, *Glossarium*** — za dokumentovan prelaz *sclavus* → „rob".

**Rani srednji vek**
- **Fredegarova hronika IV.68 (631/632)** — *„Dervanus dux gente Surbiorum, que ex genere Sclavinorum erant"*. Najstariji nesporni pomen etnonima; terminus ante quem za sve rasprave.
- **Annales regni Francorum, a. 822** — Ljudevit Posavski beži *ad Sorabos*; prvi pomen Srba na jugu, i to u istom latinskom obliku kao za lužičke Srbe.
- **Konstantin VII Porfirogenit, *De administrando imperio*, gl. 29–36** — Σέρβλοι, Σερβλία, „Bojki", i poznata (netačna) etimologija od latinskog *servus*.
- **Diedenhofenski kapitular Karla Velikog (805)** — granica poznata kao *limes Sorabicus*.
- **Diplome Otona I (949, 961)** — *Ciervisti* (Zerbst) i *Zurbici* (Zörbig).
- **Akta Šestog vaseljenskog sabora (680/681)** — episkop Gordoservona u Bitiniji.
- **Teofan Ispovednik, Nikifor, Titmar Merzeburški, Jovan Skilica**.

**Srednji vek, povelje i defteri**
- **Osmanski *tapu tahrir* defteri** — naročito *Oblast Brankovića, opširni katastarski popis iz 1455*; popisi Prizrenskog, Vučitrnskog, Bosanskog i Vidinskog sandžaka; *Turski dokumenti za istorijata na makedonskiot narod*.
- **Ugarske isprave** — Csánki, *Magyarország történelmi földrajza*; Suciu za Transilvaniju.
- **Codex diplomaticus regni Croatiae** — župa Srb, 1345.
- **Mletački arhivi** — Srbija se dosledno piše *Servia*, što menja strategiju pretrage.
- **Renesansna kartografija** — Merkator, Ortelius, Blaeu, Homann: *Servia*, *Seruia*, *Rascia*.

**Novi vek — učena literatura o Srbima i Vendima**
- **Albert Krantz, *Wandalia* (1519)** — izvor navike da se ceo slovenski sever zove Vandalijom; odatle najdugovečnija zabuna porodice VEN.
- **Reiner Reineck (1570), Joachim Cureus (1571), Johannes Leunclavius (1591), David Chytraeus (1593), Johann Micraelius (1639)** — hronike i anali u kojima se formiraju tri novovekovne teze o poreklu srpskog imena (azijska, getska i češko-kolonizatorska) i u kojima stoje prve potvrde samoimena *Serbi* iz strane ruke.
- **Krüger–Jetze, *Disputatio historica de Serbis, Venedorum natione vulgo dictis die Wenden* (Wittenberg 1675)** — prva monografska obrada Lužičkih Srba, u šest tačaka: opis, poreklo, jezik, običaji, vera, „republika". Već tu se odbacuju izjednačenje Srba sa Vandalima i postojanje slovenskog runskog pisma.
- **Abraham Frentzel, *Historia populi et linguae Lusatiae superioris* (1696)** — suprotna pozicija istog pokolenja: vandalsko poreklo Lužičkih Srba.

### Aticizirajuća konvencija — zašto „Tribali" nisu dokaz porekla

Vizantijska visoka proza pisala se na veštački arhaizovanom grčkom, po uzoru na Tukidida i Herodota. Norma je tražila da se savremena „varvarska" imena zamene klasičnim ekvivalentima **po geografskom položaju**: ko živi tamo gde su nekada bili Tribali, taj se u tekstu zove *Τριβαλλοί*. Tri obeležja te konvencije isključuju svaku njenu upotrebu kao dokaza:

- **Isti narod dobija različita imena kod različitih pisaca.** Srbi su u XII veku *Δαλμάται* (Kinam, Honijat), u XV *Τριβαλλοί* (Halkokondil, Kritovul) — menja se književna moda, ne narod.
- **Isto ime označava različite narode.** *Σκύθαι* je kroz devet vekova redom Huni, Avari, Bugari, Mađari, Pečenezi, Kumani, Mongoli, Rusi i Osmanlije. Jedno ime za deset nesrodnih naroda.
- **Isti pisac zna i tačno ime.** Halkokondil izričito piše da Tribali, Bugari, Poljaci, Sarmati i Iliri govore istim jezikom — dakle zna da su Sloveni. A u istom XV veku zvanične vizantijske povelje Đurđa Brankovića nazivaju *δεσπότης Σερβίας*. **Gde je bilo važno da bude tačno, kancelarija je pisala Σερβία; Τριβαλλοί se javlja samo tamo gde je važno bilo da bude lepo.**

> **Kako nastaje tvrdnja da Srbi potiču od Tribala.** U tri koraka, i svaki se može tačno pokazati. (1) Halkokondil i Kritovul u XV veku iz stilskih razloga Srbe zovu Tribalima. (2) **Jovan Rajić 1794.** u *Istoriji raznih slavenskih narodov* taj naziv preuzima kao istorijski podatak; njegova knjiga je pola veka bila osnovni srpski istorijski udžbenik. (3) Savremena publicistika iz Rajića izvodi zaključak o poreklu. Nijedan korak ne dodaje nov izvor — sva tri se pozivaju na isti tekst iz XV veka. Između stvarnih Tribala, koji nestaju iz izvora u I veku, i prvog pisca koji tim imenom naziva Srbe stoji **hiljadu i trista godina bez ijednog pomena**. Zato su te dve pojave u ovoj bazi razdvojene u dve porodice: \`PAL\` za stvarne narode, \`ARH\` za književnu konvenciju.

### Romanizacija i Jirečekova linija — kako su antička imena stvarno stigla do Slovena

Sudbina paleobalkanskih naroda nije bilo poslovenjavanje. Bila je to **romanizacija** severno od Jirečekove linije i **helenizacija** južno od nje. Konstantin Jireček je 1901. na osnovu rasporeda latinskih i grčkih natpisa povukao tu granicu od *Lisa* na Jadranu, preko Skoplja i Serdice, do Crnog mora. Njeni nosioci bili su vojska (domaći regruti služe dvadeset pet godina na latinskom), rudnici, gradovi i dva puta — *Via Militaris* od Singidunuma do Konstantinopolja i *Via Egnatia* od Drača do Soluna. Do IV veka natpisi u Gornjoj Meziji su gotovo isključivo latinski, a domaća lična imena nestaju iz epigrafije.

Jezički potomci Tribala, Dardanaca i Meza zato nisu Sloveni nego **Vlasi i Aromuni**, delimično i Albanci. Presudan negativan dokaz je supstratni rečnik: rumunski i albanski dele oko stotinu reči koje ne potiču ni iz latinskog, ni iz grčkog, ni iz slovenskog (*brad / bredh* „jela", *vatră / vatër* „ognjište", *ţap / cjap* „jarac", *mal* „brdo"). **U srpskom takvog sloja nema.** Da su Sloveni bili neposredni naslednici paleobalkanskih naroda, on bi morao postojati.

Poseban oprez traže **timočki Vlasi**: govore romanski, žive tačno na teritoriji antičkih Tribala, i ipak nisu njihovi neprekinuti potomci — istorijski i dijalektološki dokazi upućuju na doseljavanje iz Vlaške i Banata u XVIII i početkom XIX veka. Sve tri komponente — mesto, jezik i tip privrede — poklapaju se sa antičkom slikom, a reč je o novovekovnoj seobi.

> **Šta jeste prešlo Slovenima: imena.** Naissus → Niš, Scupi → Skopje, Ulpiana → Lipljan, Doclea → Duklja, Astibo → Štip, Serdica → Sredec, Lychnidos → Ohrid, Siscia → Sisak, Iader → Zadar. Svaki od tih prelaza fonetski je moguć **samo preko romanskog ili grčkog posrednika** — Astibo > \\*Stibus > Štip ne može se objasniti neposrednim preuzimanjem od Peonaca. Kontrolni primeri to potvrđuju sa druge strane: tamo gde je gradski život prekinut, ime je nestalo (Viminacium → Braničevo, Bylazora → Veles, Mursa → Osijek, Pautalia → Velbužd → Ćustendil). Najtrajniji sloj su **hidronimi** — Dunav, Sava, Drava, Drina, Morava, Timok, Neretva — koji su Slovenima prešli bez prekida. To je jedini kontinuitet koji se može dokazati: **onomastički, ne etnički.**

### Etimologija imena *Srb* i suebska zamka

O poreklu samog imena struka nema saglasnost, ali ima *uređen spisak* ozbiljnih ponuda, i sve polaze od praslovenskog \\*sьrbъ. **Šuster-Ševc** ga izvodi iz onomatopejskog korena \\*serbh- / \\*surbh- „srkati, sisati" (polj. *sierbać*, rus. *сербать*, lit. *surbti*, lat. *sorbeo*), preko pojma **mlečnog srodstva** — braće po mleku, otuda saplemenika. **Fasmer** polazi od \\*pasъrbъ „pastorak" (polj. *pasierb*, rus. *пасерб*) i ukr. *присербитися* „pridružiti se", pa bi izvorno značenje bilo **saveznik**. **Mošinjski** i **Popovska-Taborska** nude ie. \\*ser-w- „štititi, čuvati" (Mošinjski uz to pretpostavlja da isto značenje u skitskom daje \\*harv-, odakle *Hrvati*); **Rospond** i **Kozjerovski** ie. \\*ser- „teći", sa osvrtom na močvarna staništa; **Trubačov** i **Loma** drže da ubedljive slovenske etimologije nema i da je ime iransko. Odbačeni su Porfirogenitov *servus*, staroindijsko *sarbh-* „seći" i latinsko *sero* „nizati".

Dva vodeća rešenja, ma koliko se razlikovala u glasovima, vode u **isto značenje: rod, svojta, savez**. To nije neobično — u indoevropskim etnonimima je pravilo. *Alamanni* su „svi ljudi", *Venedi* se izvode iz \\*wen- „srodstvo", a germansko \\*swēbaz (Suebi) iz \\*swe- „svoj". Odatle i najčešće postavljano pitanje ove baze: ako *Suebi* i *Srbi* znače isto, nisu li to dva oblika istog imena?

> **Nisu — i razlog je jedan jedini suglasnik.** U \\*sьrbъ je *r* deo korena i stoji u *svakoj* potvrdi kroz sedam vekova i pet pisarskih tradicija: *Surbi* (631), *Sorabi* (822), *Σέρβλοι* (950), *Zribia* (1120), *Servians* (XIV vek). U germanskom \\*swēb- tog *r* nema, i ne postoji glasovni zakon — ni germanski, ni slovenski, ni pozajmljenički — koji bi ga proizveo. Poznat nam je, štaviše, svaki korak razvoja \\*swēbaz > Swāb- > *Schwabe*, i ni na jednom se ne pojavljuje. Podudarnost je, dakle, u *značenju*, a značenje se u etimologiji nikada ne uzima kao dokaz protiv glasova. Suebi su govorili germanski, što potvrđuju sva njihova lična imena i švapski dijalekt kao njihov neposredni potomak; poljski istraživači **Kentšinjski** i **Kujot**, koji su u XIX veku tvrdili suprotno, oboreni su upravo tim materijalom.

Zabuna ipak nije nastala ni iz čega, i baza pokazuje odakle. Prvo, **pravopisno**: između 300. i 600. zapadnogermanski pomak menja *Suebi* u *Suavi* (grčki Σούαβοι kod Prokopija i Jordanesa), baš u vekovima kada se Sloveni javljaju kao *Sclavi*, pa u istim kancelarijama postoje dva slična latinska niza — na to je ukazao još Jakob Grim, mada mnogo opreznije nego oni koji ga danas navode. Drugo, **geografski**: župa *Suavia* (Schwabengau) leži na zapadnoj obali Saale, a slovenski Serimunt sa Cerbstom na istočnoj, često na istom pergamentu iste otonske povelje — pri čemu savremenici to dvoje nikada ne mešaju. Treće, **grafijski**: oblik *Suurbi* izgleda kao most ka Suebima, a zapravo je obično *Surbi*, jer udvojeno *uu* u tim skriptorijama beleži *w*. Sva tri sloja su u bazi kao kontrolna grupa, sa oznakom „nepovezano" — ne zato što pitanje nije vredno, nego zato što je provereno.

### Rašani i *Rasna* — etrursko pitanje

Niz \`ras-\` zaslužuje sopstvenu porodicu iz dva razloga koji nemaju veze jedan sa drugim.

Prvi je praktičan i tiče se same građe: **Zapad Srbiju vekovima ne zove Srbijom.** Od kotorske povelje iz 1186, u kojoj je Stefan Nemanja „župan Rascie", papska kancelarija piše *Rascia*, Ugari *Rácország*, Nemci *Raizen*, a habzburška uprava svoje srpske podanike vodi kao *Natio Rasciana*. Sve to izvire iz jednog jedinog mesta — tvrđave **Ras** kod Novog Pazara, koja je od IX do XIII veka bila središte srpske države, a čije ime i samo potiče od predslovenske \`Ἄρσα\` koju Prokopije navodi među dardanskim kastelima. Ko traži samo koren \`srb-\`, gubi ceo latinski, ugarski i nemački korpus — otprilike polovinu zapadnih izvora o srpskoj srednjovekovnoj državi. Vizantija, za razliku od Zapada, *Rasciju* ne koristi nikada; ona piše Σερβία.

Drugi razlog je suprotan: isti niz slova stalno privlači ono što mu ne pripada. Etrurci su sami sebe nazivali *Rasna*, i odatle najraširenija tvrdnja srpske autohtonističke literature — od Volanjskog (1846), preko Bilbije (1984), do Pešića i Luković-Pjanović — da su Etrurci i Rašani jedan narod. Tvrdnja pada na tri nezavisna mesta, od kojih svako pojedinačno dostaje.

> **Prvo, \`rasna\` u etrurskim natpisima znači „narod".** To se ne zaključuje iz sazvučja nego iz ponovljenih formula na spomenicima poznate namene: *meχlum rasnal* „zajednica naroda", *tular rasnal* „međa naroda", a naročito *meχlum rasneas clevsinsl* — „zajednica naroda grada Klusija", što se kao „Etrurija Klusija" ne može pročitati. Reč je o istom tipu samoimena kao slovensko \\*sьrbъ ili germansko \\*swēbaz: o običnoj reči za „naše ljude".
> **Drugo, hronologija ide naopako.** Etrurski natpisi prestaju sredinom I veka n.e.; ime *Ras* javlja se kod Prokopija u VI veku, a horonim *Raška* tek krajem XII. Između stoji hiljadu i dvesta godina, i to na strani koja bi trebalo da bude starija.
> **Treće, i konačno: etrurski nije indoevropski jezik.** Nema indoevropsku morfologiju, zamenice ni brojeve — *θu, zal, ci, śa, maχ, huθ* za jedan do šest. Od Riksa (1998) svrstan je u **tirsensku porodicu**, sa retskim iz Alpa i lemnoskim iz Egeja. Rodbina Etruraca postoji i poznata je po imenu; Sloveni u njoj nisu.

Reti su, uzgred, najkorisniji kontrolni primer u celoj bazi. Livije (V.33) prenosi predanje da su bili Etrurci koje su Gali potisnuli u Alpe — i to predanje se, jedinstveno među antičkim vestima o srodstvu naroda, **obistinilo**: retski jeste u srodstvu sa etrurskim. Razlika u odnosu na sve ostale takve priče nije u uverljivosti nego u tome što ovde postoji trista sačuvanih natpisa koji se mogu uporediti, i oni se slažu. Isto važi za genetiku: studija Posth i dr. (2021) pokazala je da kod Etruraca nema traga anadolske primese, pa je Herodotova priča o seobi iz Lidije otpala — ali je pokazala i da su Etrurci genetski istovetni sa susednim Latinima, dakle da su govorili jezik koji se sa njihovim poreklom ne poklapa. Geni i jezik idu svojim putevima, i nijedno se ne sme uzeti kao dokaz za ono treće.

Ostaje pitanje otkud uopšte toliko imena na \`ras-\`. Odgovor je da ih proizvode **najmanje četiri nezavisna korena**, i porodica je sastavljena tako da se svaki može videti zasebno: raški kompleks; etrursko *rasna*; semitsko *raʾs* „glava, rt", koje samo na arapskim obalama daje desetine imena od Ras Šamre do Ras Tanure, a u Etiopiji vrh Ras Dašen i plemićku titulu iz koje je nastalo rastafarijanstvo; i indoevropsko \\*ros- „rosa, vlaga", odakle Rasina, istarska Raša (ant. *Arsia*), Ptolomejevo \`Ῥᾶ\` za Volgu, vedska *Rasā* i litavsko *rasà*. Kad se ta četiri sloja razdvoje, od „svetskog rasprostiranja Rašana" ne ostane ništa osim jedne tvrđave u Raškoj oblasti — koja i sama nosi ime što su ga Sloveni zatekli.

### Sistematske greške koje ovaj katalog izbegava

1. **Pretraga po slovima umesto po etimologiji.** Niz \`s-r-b\` nastaje nezavisno u najmanje šest jezičkih porodica (keltskoj, anadolskoj, semitskoj, iranskoj, romanskoj, slovenskoj). Sam po sebi ne znači ništa.
2. **Zanemarivanje egzonima.** Srbi se u izvorima kriju i pod *Wenden*, *Rác*, *Rasciani*, *Servia*, *Sırp*. Pretraga isključivo po „srb" propušta većinu istorijske građe.
3. **Mešanje slojeva.** Srbinje (1994) i Zerbst (949) nisu iste vrste dokaza, iako oba sadrže etnonim.
4. **Obrnuta logika gustine.** Etnonimski toponimi nastaju tamo gde je grupa *manjina*, radi razlikovanja od suseda. Zato ih u samoj Lužici i u centralnoj Srbiji ima malo, a na granicama mnogo. **Karta „srpskih" imena nije karta srpske naseljenosti — u velikoj meri je njena negativna slika.**
5. **Izjednačavanje egzonima sa etnonimom.** *Wenden*, *Winden* i *Winidi* nisu ime jednog naroda nego germanski naziv za Slovene uopšte. Wendland u Donjoj Saksoniji i Windischgarsten u Gornjoj Austriji nose isti determinativ, a odnose se na dva različita naroda (Drevani i Karantanci). Isto važi u obrnutom smeru: Lužički Srbi sebe zovu *Serbja*, a Nemci ih vekovima zovu *Wenden* — ko traži samo koren \`srb-\` na nemačkim kartama, sistematski gubi polovinu građe.
6. **Brkanje etnonima sa ličnim imenom istog korena.** Ovo je najmasovniji izvor grešaka u celoj bazi. Praslovensko \\*slava „slava" gradi dvočlana lična imena (Vratislav, Braslav, Slavek, Preslav), a iz njih hiljade toponima od Labe do Volge — Wrocław, Bratislava, Slavkov, Sławno, Slavonice. Nijedan nije etnonimski, iako svi sadrže niz \`slav\`. Odnos je oko sto prema jedan u korist antroponimskih. Isto važi i za druge porodice: poljska *Sarbia* i češke *Srbice* najčešće idu preko ličnog imena *Sarb / Srb*, a ne neposredno od etnonima.
7. **Zanemarivanje smera izvođenja.** Porfirogenit izvodi ime Srba iz latinskog *servus* „rob" — netačno. Medievalno latinsko *sclavus* „Sloven" zaista je dalo *slave*, *esclave*, *schiavo*, *Sklave* „rob" — tačno. Isti odnos dve reči može biti potpuno tačan u jednom smeru i potpuno lažan u drugom, a razlikovati ih može samo hronologija potvrda, nikako sličnost oblika.
8. **Arhaizirajuća zamka.** Čitanje književne konvencije kao etnografskog podatka. Kada Halkokondil Srbe zove *Τριβαλλοί*, Ana Komnina Bugare *Μυσοί*, Kritovul Vlade Ţepeşa „vladarom Dačana", a Leopold I Srbe *Natio Illyrica* — nijedan od njih ne tvrdi ništa o poreklu; svi koriste zatečeni registar svoje sredine. Zamka je utoliko opasnija što ta imena *jesu* autentična i *jesu* se odnosila na dati narod, pa deluju kao dokaz. Provera je jednostavna i uvek ista: **ako isti pisac na drugom mestu koristi i savremeno ime, reč je o arhaizmu.** Isti obrazac proizveo je rumunski dakizam, poljski sarmatizam, španski i švedski goticizam i albanski ilirizam — dakle nije srpska osobenost nego evropska pojava.
9. **Semantička paralela umesto glasovnog zakona.** Zaključivanje o srodstvu imena iz podudarnog *značenja*. Germansko *Suebi* („svoji"), slovensko *Srbi* („rod, saveznici"), *Alamanni* („svi ljudi") i *Venedi* („srodnici") znače praktično isto, jer je „mi, naši" najobičniji način na koji se narod imenuje — pa podudarnost značenja ne kazuje ništa. Odlučuju glasovi, i oni su nemilosrdni: \\*swēb- nema *r* koje je u \\*sьrbъ deo korena. Isti test obara i izjednačenje sa \\*sębrъ („sebar", bel. *сябар*, lit. *sėbras*), koje semantički pristaje savršeno, ali ga nosno *ę* odvaja — pa Fasmer tu vezu izričito odbacuje uprkos tome što je Preobraženski, Solmsen i Kalima brane. Pravilo je jednostavno: značenje sme da *podrži* etimologiju, nikada da je zameni.
10. **Isto ime ≠ isti narod.** Ime *Veneti* nose tri antička naroda koji među sobom nemaju nikakve veze — jadranski (sopstveni indoevropski jezik), armorički (Kelti) i vislanski (verovatno Sloveni) — plus paflagonski Eneti kod Homera. To je najjači dokaz da je \\*wen- prosto vrlo produktivan indoevropski koren, a ne trag jednog naroda koji se raselio Evropom. Isti zaključak važi i za \`vent-\`: baltička reka Venta, slovenski Vjatiči i britski *Venta Belgarum* tri su nezavisna korena u tri jezičke porodice.
11. **Spisak sazvučja umesto jedne etimologije.** Najčešći oblik u kome se tvrdnja iznosi nije jedno ime nego *spisak*: desetine imena na \`ras-\` od Etiopije do Litvanije, ili na \`srb-\` od Sahare do Sibira, poređanih tako da sam njihov broj deluje kao dokaz. Zamka je u tome što se argument ovde ponaša suprotno od svakog drugog: **što je spisak duži, to je slabiji**, jer svaka nova stavka mora imati sopstveno objašnjenje, a čim ga dobije, ispada iz spiska. Ras Dašen je amharski „vrh", Ras Šamra arapski „rt", Rasos litavska „rosa", Râșnov nemački *Rosenau*, Razgrad od *Hrazgrad*. Kada se svaka stavka proveri pojedinačno, od spiska po pravilu ostane pregršt imena, i tek nad njima rasprava može da počne. Zato ovaj katalog svaki lažni pogodak **uvršćuje** umesto da ga prećuti: jedini način da se spisak obori jeste da se prođe do kraja.

### Ograničenja

Koordinate za antičke i neubicirane lokalitete (Gordoservon, Ptolomejevi Serboi, Bela Srbija) predstavljaju najprihvaćeniju naučnu pretpostavku, a ne merenje; takvi unosi nose oznaku niske pouzdanosti. Mikrotoponimi iz katastara i deftera navedeni su reprezentativnim tačkama jer ih ima previše za pojedinačno kartiranje. Svaki unos pre naučne upotrebe treba proveriti u navedenoj primarnoj literaturi.
`;

fs.writeFileSync(path.join(ROOT, 'IZVESTAJ.md'), out, 'utf8');
console.log(`IZVESTAJ.md generisan — ${P.length} unosa, ${Object.keys(META.categories).length} kategorija.`);
