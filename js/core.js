/*
 * SRB-ONOMASTICON — jezgro baze
 *
 * Shema zapisa (svaki unos u `places`):
 *   id        string   jedinstveni identifikator
 *   name      string   naziv u obliku pod kojim je zabelezen (istorijski/originalni)
 *   local     string   naziv u izvornom pismu / jeziku (opciono)
 *   modern    string   danasnji naziv, prazno ako je nepromenjen
 *   type      enum     toponim | hidronim | oronim | horonim | etnonim
 *   family    enum     srb | ven | ant | slav | arh | pal
 *                      (porodica etnonima; podrazumevano srb)
 *   root      string   koren iz upitnika (srb, serb, sarb, sorb, sorab, sard, serd,
 *                      sirb, surb, zerv, serv, sorv, sirv,
 *                      ant, anti, venet, vened, vend, vind, wend, wind, enet,
 *                      sclav, sklav, slav, slov, schiav, esclav, saqlab,
 *                      tribal, moes, dardan, ilir, dak, get, trak, paion i dr.)
 *   group     string   OPCIONO, samo za paleobalkanske unose: jezicka pripadnost
 *                      (ilirska | tracka | dackogetska | keltska | pajonska |
 *                       grcka | romanska | neutvrdjena)
 *   cat       int      1..5 (geografsko-istorijska kategorija)
 *   country   string   danasnja drzava
 *   region    string   uza oblast
 *   lat, lon  number   decimalni stepeni (WGS84)
 *   attested  string   prvi pisani trag / period pomena
 *   period    enum     Antika | Kasna antika | Rani srednji vek | Srednji vek |
 *                      Novi vek | Moderno doba
 *   etym      string   etimoloska analiza i beleska
 *   link      enum     direct | probable | disputed | unrelated
 *                      (veza sa etnonimom Srb/Sorb)
 *   conf      enum     visoka | srednja | niska
 *                      (pouzdanost lokacije i identifikacije, NE etimologije)
 *   src       string[] izvori / literatura
 */

window.HIDROTOP = window.HIDROTOP || { places: [] };

window.HIDROTOP.meta = {
  title: 'SRB-ONOMASTICON',
  subtitle: 'Globalni katalog toponima, hidronima i oronima sa korenima srb- / serb- / sarb- / sorb- / sard- / serv- / zerv-',
  version: '1.0',
  roots: ['srb', 'srbi', 'serb', 'serbi', 'sarb', 'sarbi', 'sorb', 'sorbi',
          'sorab', 'sorabi', 'sard', 'sardi', 'serd', 'sirb', 'surb', 'sirv',
          'sorv', 'zerv', 'serv',
          // germanski koren *swe- „svoj, sopstveni" i njegovi izdanci; ulazi u
          // bazu kao kontrolna grupa, jer se sueb-/suav- redovno brka sa srb-
          'sueb', 'suev', 'suav', 'semnon', 'suion',
          // leksicka rodbina praslovenskog *sьrbъ po vazecoj etimologiji
          'sebr', 'sjabr', 'pasrb', 'srbat', 'spor', 'cervet',
          'ant', 'anti', 'ante', 'enet',
          'venet', 'vened', 'vend', 'vind', 'vent', 'vene', 'wend', 'wind', 'winid',
          'sclav', 'sklav', 'slav', 'slov', 'sloven', 'schiav', 'esclav', 'saqlab',
          // paleobalkanski etnonimski koreni (porodice PAL i ARH)
          'tribal', 'moes', 'dardan', 'ilir', 'ilirik', 'dalmat', 'delmat',
          'autarijat', 'ardijej', 'desitijat', 'breuk', 'japod', 'liburn',
          'mezej', 'pirust', 'dokleat', 'labeat', 'taulant', 'enhelej',
          'dasaret', 'daors', 'panon', 'skordisk', 'timah', 'dentelet',
          'maid', 'agrijan', 'bes', 'odriz', 'trak', 'get', 'dak', 'karp',
          'kostobok', 'bastarn', 'paion', 'pelagon', 'lynkest', 'orest',
          'makedon', 'skit', 'sarmat', 'got', 'mizij', 'vlah',
          // koreni gradskih i provincijskih imena paleobalkanskog sloja
          'nais', 'skup', 'ulpian', 'remesian', 'viminac', 'singidun',
          'margum', 'astib', 'stobi', 'skodr', 'salon', 'sarmizeget',
          'praevalit', 'ras',
          // porodica RAS: raski kompleks, etrursko-tirsenski krug, semitsko
          // ra's „glava, rt" i ie. hidronimski koren *ros- „rosa, vlaga"
          'rasc', 'rac', 'raizen', 'rasin', 'arsa',
          'rasna', 'rasen', 'tirsen', 'etrusk', 'tusk', 'ret', 'rha', 'rosa'],

  // Porodice etnonima. Svaka dobija sopstvenu boju na karti.
  // `order` određuje redosled prikaza svuda (karta, tabele, izveštaj).
  // `stat`  — natpis na brojčaniku u odeljku Metodologija
  // `intro` — uvodni pasus iznad tabela te porodice
  // `desc`  — opis u metodološkoj listi porodica (dopušten prost HTML)
  families: {
    srb: {
      label: 'Srb- / Sorb- korpus',
      short: 'SRB',
      color: '#d4a12a',
      order: 0,
      note: 'srb-, serb-, sarb-, sorb-, sorab-, sard-, serd-, sirb-, surb-, zerv-, serv-',
      stat: 'srb- / sorb- korpus',
      intro: 'Izvorni korpus: koreni srb-, serb-, sarb-, sorb-, sorab-, sard-, serd-, sirb-, surb-, zerv-, serv-. Jezgro čine Lužica sa češko-poljskim zaleđem i zapadni Balkan.',
      desc: 'Ime konkretnog naroda, prvi put nesporno zabeleženo 631. kod Fredegara (<em>Dervanus dux gente Surbiorum</em>). Toponimski najproduktivnije: daje na stotine imena naselja u Lužici, Češkoj, Poljskoj i na Balkanu.'
    },
    ven: {
      label: 'Veneti / Venedi / Wenden / Winden',
      short: 'VEN',
      color: '#2fb3a8',
      order: 2,
      note: 'venet-, vened-, vend-, vind-, vent-, vene-, wend-, wind-, winid-, enet-',
      stat: 'venet- / wend- korpus',
      intro: 'Najbrojnija i geografski najšira porodica. Obuhvata TRI nezavisna antička naroda imena Veneti (jadranske, armoričke i vislanske), germanski egzonim za Slovene (Wenden / Winden / Winidi), baltičke Vende, ugrofinsko ime za Ruse (Vene / Venäjä) i slovenske Vjatiče (*vętitji). Glavni izvor lažnih pogodaka je keltski pridev *vindo- „beo" (Vindobona, Vindonissa, Vindolanda) i britski apelativ venta „polje, tržište".',
      desc: 'Najstarije zabeleženo (Plinije, 77. n.e.) i geografski najšire, ali <em>egzonim</em>: tako su Slovene zvali drugi — Rimljani (<em>Venedi</em>), Germani (<em>Wenden, Winden, Winidi</em>), Finci i Estonci (<em>Venäjä, Vene</em>). Jedini domaći slovenski refleks istog korena su <em>Vjatiči</em> (&lowast;<em>vętitji</em>). Sadrži i tri nezavisna antička naroda istog imena koji sa Slovenima nemaju veze (jadranski, armorički i paflagonski Veneti).'
    },
    ant: {
      label: 'Anti (Ἄνται) — antski korpus',
      short: 'ANT',
      color: '#a678d8',
      order: 3,
      note: 'ant-, anti-, ante-',
      stat: 'antski korpus',
      intro: 'Najmanja porodica i jedina sa gotovo nultim toponimskim tragom. Anti su nestali iz izvora 602. godine, pre nego što je u istočnoj Evropi nastala pisana toponimija — zato postoje samo pomeni kod Jordanesa, Prokopija, Menandra i Teofilakta, a nijedno pouzdano mesno ime. Niz „ant-" istovremeno je najšumniji od svih traženih korena, zbog grčkog ἀντί, latinskog ante i germanskog and-.',
      desc: 'Slovenski plemenski savez između Dnjestra i Dnjepra, IV–VII vek. Ime je ušlo čak i u titulaturu Justinijana I (<em>Anticus Maximus</em>), ali je nestalo iz upotrebe 602. godine — pre nastanka pisane toponimije istočne Evrope. Zato je toponimski trag praktično nulti, i zato je ova porodica najmanja.'
    },
    slav: {
      label: 'Sclaveni / Sklavini / Slověne',
      short: 'SLAV',
      color: '#e35d8e',
      order: 4,
      note: 'sclav-, sklav-, slav-, slov-, sloven-, schiav-, esclav-, saqlab-',
      stat: 'sclav- / slov- korpus',
      intro: 'Treća grana Jordanesove trijade i jedina koja je preživela kao živo samoime — i to četiri puta nezavisno: Slovenci, Slovaci, Slavonci i ilmenski Sloveni. Porodica je horonimska, a ne oikonimska: dala je Sklavinije, Sclavoniju, Slovensko i Sloveniju, ali gotovo nijedno ime sela. Ima i dva sloja kakvih druge tri nemaju — arapski (Ṣaqāliba, slovenske taife u Španiji) i leksički: sclavus je u pola Evrope postao obična imenica za roba (schiavo, esclave, Sklave, slave). Najveći izvor lažnih pogodaka je praslovensko *slava „slava" i *slovo „reč", koje gradi hiljade toponima od ličnih imena (Wrocław, Bratislava, Slavkov, Preslav) — odnos je oko sto prema jedan u korist neetnonimskih.',
      desc: 'Treća grana trijade i jedina koja je preživela kao <em>živo samoime</em> — i to četiri puta nezavisno: Slovenci, Slovaci, Slavonci i ilmenski Sloveni, sva četiri na periferiji slovenskog prostora. Porodica je horonimska: dala je vizantijske <em>Sklavinije</em>, latinsku <em>Sclavoniju</em>, Slovensko i Sloveniju, ali gotovo nijedno ime sela. Ima i dva sloja kakvih ostale tri nemaju — arapski (<em>Ṣaqāliba</em>, slovenske taife u Španiji XI veka) i leksički: <em>sclavus</em> je u pola Evrope postao obična imenica za roba.'
    },
    arh: {
      label: 'Arhaizirajući egzonimi',
      short: 'ARH',
      color: '#8fa2b8',
      order: 5,
      note: 'tribal-, moes-/mizij-, get-, dak-, skit-, paion-, ilir-, dalmat-, sarmat-, got-',
      stat: 'arhaizirajući egzonimi',
      intro: 'Imena koja pisci svesno pozajmljuju iz antičke literature da bi njima označili savremene narode. Vizantijska aticizirajuća istoriografija Srbe zove Tribalima, Bugare Mizijcima, Mađare Peoncima, Osmanlije Skitima; renesansni slavizam i habzburška uprava isto tako oživljavaju Ilire. Nijedan od tih naziva ne tvrdi poreklo — reč je o književnom i kancelarijskom registru. Porodica postoji upravo zato da bi se ta imena držala odvojeno od stvarnih paleobalkanskih naroda u porodici PAL, jer njihovo mešanje proizvodi tvrdnju da Srbi potiču od Tribala.',
      desc: 'Antička imena koja srednjovekovni i novovekovni pisci pozajmljuju za savremene narode. Halkokondil i Kritovul Srbe dosledno zovu <em>Τριβαλλοί</em>, Ana Komnina i Honijat Bugare <em>Μυσοί</em>, Mađare <em>Παίονες</em>, Osmanlije <em>Σκύθαι</em>. To je <em>retorički registar</em>, ne etnografska tvrdnja: isti pisac koji Srbe zove Tribalima zna i piše da govore slovenski. Porodica obuhvata i renesansni slavizam (Pribojević 1532, Orbini 1601) i administrativno stvaran život imena <em>Illyria</em> — habzburške <em>Privilegia Illyrica</em> (1690–95), Napoleonove Ilirske provincije, Kraljevinu Iliriju (1816–49).'
    },
    pal: {
      label: 'Paleobalkanski narodi i izvedena geografija',
      short: 'PAL',
      color: '#cf7a3a',
      order: 6,
      note: 'tribal-, moes-, dardan-, ilir-, dak-, get-, trak-, panon-, paion-, makedon- i dr.',
      stat: 'paleobalkanski sloj',
      intro: 'Stvarni gvozdenodopski narodi Balkana, njihove teritorije i rimske provincije i gradovi izvedeni iz tih imena. Njihova sudbina nije bila poslovenjavanje nego romanizacija južno i severno od Jirečekove linije, odnosno helenizacija ispod nje; jezički potomci su Vlasi i Aromuni, delimično i Albanci, a ne Sloveni. Ono što jeste prešlo Slovenima jesu imena mesta, i to preko romanskih govornika kao posrednika: Naissus → Niš, Scupi → Skopje, Ulpiana → Lipljan, Doclea → Duklja, Astibo → Štip, Serdica → Sredec. To je jedini dokaziv oblik kontinuiteta i ova porodica postoji da bi ga učinila vidljivim.',
      desc: 'Stvarni gvozdenodopski narodi Balkana — Tribali, Dardanci, Mezi, Iliri, Dačani, Peonci — sa svojim teritorijama i rimskim provincijama i gradovima izvedenim iz njihovih imena. Njihova stvarna sudbina bila je <em>romanizacija</em>, a jezički potomci su Vlasi i Aromuni, delimično i Albanci, ne Sloveni. Ali imena mesta jesu prešla Slovenima, preko romanskih govornika: Naissus → Niš, Scupi → Skopje, Ulpiana → Lipljan, Doclea → Duklja, Astibo → Štip. Porodica se mora čitati zajedno sa porodicom ARH i strogo odvojeno od nje: ista imena stižu do savremene rasprave o Srbima dvama nepovezanim putevima.'
    },
    ras: {
      label: 'Ras- korpus: Raška, Rašani i Rasna',
      short: 'RAS',
      color: '#6fae4a',
      order: 1,
      note: 'ras-, arsa-, rasc-, rac-, raizen-, rasin-, rasna-, rasen-, tirsen-, etrusk-, ret-, rha-',
      stat: 'ras- korpus',
      intro: 'Niz ras- nije jedan koren nego najmanje ČETIRI nezavisna, i porodica postoji da bi ih razdvojila. Prvi je stvarni: grad Ras kod Novog Pazara, iz njega reka Raška, oblast Raška, latinsko Rascia, mađarsko Rác i nemačko Raizen — cela zapadna i ugarska nomenklatura za Srbiju. Drugi je etrurski: Rasna, kako su Etrurci nazivali sami sebe, reč koja u njihovim natpisima prosto znači „narod". Treći je semitski: arapsko i ugaritsko raʾs „glava, rt", od Ras Šamre do Ras Dašena. Četvrti je indoevropski hidronimski *ros- „rosa, vlaga", odakle Rasina, Ῥᾶ (Volga) i vedska Rasā. Nijedan od ta četiri nema veze sa ostala tri.',
      desc: 'Četiri nezavisna korena pod istim nizom slova. <strong>Raški kompleks</strong> je stvaran i dobro dokumentovan: tvrđava <em>Ras</em> (verovatno iz Prokopijeve <em>Ἄρσα</em>) daje reku Rašku, oblast Rašku, latinsko <em>Rascia</em>, mađarsko <em>Rác</em> i nemačko <em>Raizen</em> — dakle celu zapadnu nomenklaturu za Srbiju, koju pretraga po korenu <em>srb-</em> potpuno promašuje. <strong>Etrursko <em>Rasna</em></strong> je nešto sasvim drugo: samoime naroda čiji jezik nije indoevropski nego pripada tirsenskoj porodici uz retski i lemnoski, a u samim etrurskim natpisima znači prosto „narod" (<em>meχlum rasnal</em> „zajednica naroda"). Porodica sadrži i <strong>semitsko <em>raʾs</em></strong> „glava, rt" i <strong>indoevropsko <em>*ros-</em></strong> „rosa", dva najplodnija izvora lažnih pogodaka. Postoji upravo zato što je izjednačenje Rašana sa Etrurcima jedna od najraširenijih tvrdnji autohtonističke literature, a ovde se može videti tačno gde puca.'
    }
  },

  // Jezička pripadnost paleobalkanskih naroda; polje `group` je opciono
  // i nose ga samo unosi porodica PAL i ARH.
  groups: {
    ilirska:     { label: 'Ilirska', color: '#e08a4a' },
    tracka:      { label: 'Tračka', color: '#c25f5f' },
    dackogetska: { label: 'Dačko-getska', color: '#b07acc' },
    keltska:     { label: 'Keltska', color: '#5aa469' },
    pajonska:    { label: 'Pajonska', color: '#4a90d9' },
    grcka:       { label: 'Grčka / helenizovana', color: '#3fb0a0' },
    romanska:    { label: 'Romanska (posle romanizacije)', color: '#c9a227' },
    neutvrdjena: { label: 'Neutvrđena / sporna', color: '#8892a0' }
  },

  categories: {
    1: { label: 'Balkansko poluostrvo', short: 'Balkan', color: '#e05c4a' },
    2: { label: 'Centralna i Istočna Evropa', short: 'C/I Evropa', color: '#4a90d9' },
    3: { label: 'Kavkaz, Mala Azija i Bliski istok', short: 'Kavkaz/Azija', color: '#c9a227' },
    4: { label: 'Mediteran i Zapadna Evropa', short: 'Zapad/Mediteran', color: '#5aa469' },
    5: { label: 'Dodatak: dijaspora i prekomorske kolonije', short: 'Dijaspora', color: '#9b6bbf' }
  },
  // `literary` nije ni veza ni homonimija: ime jeste svesno preuzeto, ali kao
  // književna konvencija, pa mu ni direct ni unrelated ne odgovaraju.
  links: {
    direct:    { label: 'Potvrđena veza sa etnonimom', short: 'potvrđena veza', color: '#2ecc71', rank: 0 },
    probable:  { label: 'Verovatna veza',              short: 'verovatna veza', color: '#3ba7f0', rank: 1 },
    disputed:  { label: 'Sporna / diskutabilna',       short: 'sporno',         color: '#e6b422', rank: 2 },
    unrelated: { label: 'Nepovezano (homonimija)',     short: 'homonimija',     color: '#e0574f', rank: 3 },
    literary:  { label: 'Arhaizirajući egzonim — književna konvencija, ne etnički kontinuitet',
                 short: 'arhaizirajući egzonim', color: '#a98bd0', rank: 4 }
  },
  types: {
    toponim:  { label: 'Toponim (naselje, grad)',        icon: '▲' },
    hidronim: { label: 'Hidronim (reka, jezero, močvara)', icon: '≈' },
    oronim:   { label: 'Oronim (planina, vrh)',          icon: '⛰' },
    horonim:  { label: 'Horonim (oblast, provincija)',   icon: '▣' },
    etnonim:  { label: 'Etnonim / plemenska lokacija',   icon: '✶' }
  }
};
