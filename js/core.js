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
 *   etym      string   etimoloska analiza i beleska (citanje po migracionistickom
 *                      modelu, koji je i dalje vecinsko stanoviste struke)
 *   link      enum     direct | probable | disputed | unrelated | literary
 *                      (veza sa etnonimom Srb/Sorb po migracionistickom modelu)
 *   linkAuto  enum     OPCIONO, iste vrednosti kao `link`: ocena veze po
 *                      kontinuitetnom (autohtonistickom) modelu. Ako se
 *                      izostavi, oba modela citaju unos isto i vrednost je
 *                      jednaka polju `link` — pa se dopisuje samo tamo gde se
 *                      modeli stvarno razilaze.
 *   etymAuto  string   OPCIONO: drugo citanje istog naziva, samo za unose kod
 *                      kojih se dva modela razilaze.
 *   conf      enum     visoka | srednja | niska
 *                      (pouzdanost lokacije i identifikacije, NE etimologije)
 *   src       string[] izvori / literatura
 *
 * Dva modela su ravnopravne ose prikaza, ne jedna ocena i jedna ispravka;
 * v. `meta.models` nize i odeljak „Dva modela, jedna baza" u Metodologiji.
 */

window.HIDROTOP = window.HIDROTOP || { places: [] };

window.HIDROTOP.meta = {
  title: 'SRB-ONOMASTICON',
  subtitle: 'Globalni katalog toponima, hidronima i oronima sa korenima srb- / serb- / sarb- / sorb- / sard- / serv- / zerv-',
  version: '1.0',
  roots: ['srb', 'srbi', 'serb', 'serbi', 'sarb', 'sarbi', 'sorb', 'sorbi',
          'sorab', 'sorabi', 'sard', 'sardi', 'serd', 'sirb', 'surb', 'sirv',
          'sorv', 'zerv', 'serv', 'zeriuan',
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
      intro: 'Izvorni korpus: koreni srb-, serb-, sarb-, sorb-, sorab-, sard-, serd-, sirb-, surb-, zerv-, serv-. Jezgro čine Lužica sa češko-poljskim zaleđem i zapadni Balkan. Ovde se dva modela najoštrije razilaze, i to na jednom pitanju: šta činiti sa antičkim potvrdama koje su starije od 631. Migracionistički model ih drži za sazvučja dok se ne dokaže suprotno; kontinuitetni ih drži za najstariji sloj same građe. Zato svaki takav unos nosi dve ocene.',
      desc: 'Ime konkretnog naroda. Po migracionističkom čitanju prvi nesporni pomen je Fredegarov <em>Dervanus dux gente Surbiorum</em> (631), a sve starije je homonimija; po kontinuitetnom, potvrde počinju vekovima ranije — Ptolomejev Σέρβινον u Panoniji (II vek), Plinijevi <em>Serbi</em> iznad Meotide, Ptolomejevi Σέρβοι u Sarmatiji. Nezavisno od modela, ovo je toponimski najproduktivnije ime u bazi: daje na stotine imena naselja u Lužici, Češkoj, Poljskoj i na Balkanu.'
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
      intro: 'Imena koja pisci pozajmljuju iz antičke literature da bi njima označili savremene narode. Vizantijska aticizirajuća istoriografija Srbe zove Tribalima, Bugare Mizijcima, Mađare Peoncima, Osmanlije Skitima; renesansni slavizam i habzburška uprava isto tako oživljavaju Ilire. Porodica postoji zato da se taj registar može odvojiti od tvrdnje o poreklu — a kad se odvoji, dva modela iz njega čitaju različito. Za migracionistički to je čista književna konvencija, jer se ime dodeljuje po zemlji a ne po narodu. Za kontinuitetni je bitno da se konvencija oslanja upravo na neprekinutost stanovništva na istom prostoru, pa ime jeste retoričko a stanovništvo ipak isto.',
      desc: 'Antička imena koja srednjovekovni i novovekovni pisci pozajmljuju za savremene narode. Halkokondil i Kritovul Srbe dosledno zovu <em>Τριβαλλοί</em>, Ana Komnina i Honijat Bugare <em>Μυσοί</em>, Mađare <em>Παίονες</em>, Osmanlije <em>Σκύθαι</em>. Da je reč o <em>registru</em> a ne o obaveštenju o poreklu, pokazuje to što isti pisac koji Srbe zove Tribalima zna i piše da govore slovenski, i što se ime menja sa književnom modom (Δαλμάται u XII veku, Τριβαλλοί od XIV). Otuda i posebna oznaka „arhaizirajući egzonim": za takve slučajeve su i „potvrđena veza" i „nepovezano" podjednako pogrešni. Ono što ostaje otvoreno i gde modeli ne moraju da se slože jeste zašto je konvencija bila tako žilava i da li iza dodele imena „po zemlji" stoji i zapažena neprekinutost stanovništva. Porodica obuhvata i renesansni slavizam (Pribojević 1532, Orbini 1601) i administrativno stvaran život imena <em>Illyria</em> — habzburške <em>Privilegia Illyrica</em> (1690–95), Napoleonove Ilirske provincije, Kraljevinu Iliriju (1816–49).'
    },
    pal: {
      label: 'Paleobalkanski narodi i izvedena geografija',
      short: 'PAL',
      color: '#cf7a3a',
      order: 6,
      note: 'tribal-, moes-, dardan-, ilir-, dak-, get-, trak-, panon-, paion-, makedon- i dr.',
      stat: 'paleobalkanski sloj',
      intro: 'Stvarni gvozdenodopski narodi Balkana, njihove teritorije i rimske provincije i gradovi izvedeni iz tih imena. Ovo je sloj na kome se dva modela najviše razlikuju u zaključku, a najmanje u građi. Isti niz prenetih imena — Naissus → Niš, Scupi → Skopje, Ulpiana → Lipljan, Doclea → Duklja, Astibo → Štip, Serdica → Sredec — migracionistički model čita kao dokaz da su imena preuzeta od romanskih govornika, dakle kao kontinuitet imena bez kontinuiteta naroda, a kontinuitetni kao dokaz da je stanovništvo koje je imena prenosilo ostalo na mestu. Porodica postoji da bi se taj niz mogao videti u celini, sa oba čitanja uz svaki naziv.',
      desc: 'Stvarni gvozdenodopski narodi Balkana — Tribali, Dardanci, Mezi, Iliri, Dačani, Peonci — sa svojim teritorijama i rimskim provincijama i gradovima izvedenim iz njihovih imena. Po migracionističkom čitanju njihova sudbina bila je <em>romanizacija</em> severno od Jirečekove linije i helenizacija južno od nje, a jezički potomci su Vlasi i Aromuni, delimično i Albanci; najjači argument je supstratni rečnik, oko stotinu reči koje rumunski i albanski dele (<em>brad / bredh</em>, <em>vatră / vatër</em>) a srpski takav sloj nema. Po kontinuitetnom čitanju romanizacija je bila gradska i upravna, a ne seoska: prenos imena, neprekinuta hidronimija (Dunav, Sava, Drina, Morava, Timok) i arheogenetski nalaz o domaćoj muškoj liniji na Balkanu govore da je stanovništvo ostalo, pa se odsustvo supstrata objašnjava time da zatečeni govor nije bio tuđ. Taj odgovor je u struci sporan i baza ga tako i označava. Porodicu treba čitati zajedno sa porodicom ARH i strogo odvojeno od nje: ista imena stižu do savremene rasprave o Srbima dvama različitim putevima, jednim stvarnim i jednim književnim.'
    },
    ras: {
      label: 'Ras- korpus: Raška, Rašani i Rasna',
      short: 'RAS',
      color: '#6fae4a',
      order: 1,
      note: 'ras-, arsa-, rasc-, rac-, raizen-, rasin-, rasna-, rasen-, tirsen-, etrusk-, ret-, rha-',
      stat: 'ras- korpus',
      intro: 'Niz ras- nije jedan koren nego najmanje ČETIRI nezavisna, i porodica postoji da bi ih razdvojila. Prvi je stvarni: grad Ras kod Novog Pazara, iz njega reka Raška, oblast Raška, latinsko Rascia, mađarsko Rác i nemačko Raizen — cela zapadna i ugarska nomenklatura za Srbiju. Drugi je etrurski: Rasna, kako su Etrurci nazivali sami sebe, reč koja u njihovim natpisima prosto znači „narod". Treći je semitski: arapsko i ugaritsko raʾs „glava, rt", od Ras Šamre do Ras Dašena. Četvrti je indoevropski hidronimski *ros- „rosa, vlaga", odakle Rasina, Ῥᾶ (Volga) i vedska Rasā. Nijedan od ta četiri nema veze sa ostala tri.',
      desc: 'Četiri nezavisna korena pod istim nizom slova. <strong>Raški kompleks</strong> je stvaran i dobro dokumentovan: tvrđava <em>Ras</em> (verovatno iz Prokopijeve <em>Ἄρσα</em>) daje reku Rašku, oblast Rašku, latinsko <em>Rascia</em>, mađarsko <em>Rác</em> i nemačko <em>Raizen</em> — dakle celu zapadnu nomenklaturu za Srbiju, koju pretraga po korenu <em>srb-</em> potpuno promašuje. <strong>Etrursko <em>Rasna</em></strong> je nešto sasvim drugo: samoime naroda čiji jezik nije indoevropski nego pripada tirsenskoj porodici uz retski i lemnoski, a u samim etrurskim natpisima znači prosto „narod" (<em>meχlum rasnal</em> „zajednica naroda"). Porodica sadrži i <strong>semitsko <em>raʾs</em></strong> „glava, rt" i <strong>indoevropsko <em>*ros-</em></strong> „rosa", dva najplodnija izvora lažnih pogodaka. Porodica postoji zato da se svaki od četiri korena može oceniti zasebno, umesto da se ceo niz brani ili obara zajedno. Izjednačenje Rašana sa Etrurcima, koje od Volanjskog (1846) preko Bilbije (1984) do Pešića i Luković-Pjanović zastupa autohtonistička literatura, ovde stoji kao imenovana teza, sa svojim navodima i sa protivnalazima — Riksovom tirsenskom klasifikacijom i značenjem reči <em>rasna</em> „narod" u samim natpisima — pa se čitalac ne mora osloniti na tuđ zaključak.'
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
  // Dva modela porekla, dve ose ocene. Polje `link` nosi ocenu po
  // migracionistickom modelu, polje `linkAuto` po kontinuitetnom; gde
  // `linkAuto` nema, oba modela citaju unos isto.
  models: {
    mig: {
      label: 'Migracionistički model',
      short: 'migracionistički',
      field: 'link',
      claim: 'Sloveni su na Balkan došli u VI i VII veku sa severa, iz prostora između Visle i Dnjepra, a Srbi se pod tim imenom prvi put nesporno javljaju 631. kod Fredegara i 822. u Franačkim analima. Sve što je starije od tog datuma i zvuči srpski jeste homonimija dok se ne dokaže drugačije.',
      evidence: 'Najjači argumenti: pisani izvori (Prokopije, Jordanes, Miracula S. Demetrii) koji seobe opisuju kao savremeni događaj; supstratni rečnik koji rumunski i albanski dele a srpski ne; prelaz antičkih imena preko romanskog posrednika (Astibo > Štip); i datovanje šireg grananja dinarske grane I2a-CTS10228 u zadnje dve hiljade godina, a ne u mezolit.',
      holders: 'Većinsko stanovište slavistike, arheologije i istoriografije; u srpskoj nauci Jireček, Novaković, Ćirković, Loma, Kalić.'
    },
    cont: {
      label: 'Kontinuitetni (autohtonistički) model',
      short: 'kontinuitetni',
      field: 'linkAuto',
      claim: 'Stanovništvo Balkana i Podunavlja je od mezolita neprekinuto, seobe VI i VII veka bile su promena imena i vlasti a ne smena naroda, a slovensko ime i jezik šire se iz podunavsko-balkanskog jezgra ka severu i istoku — ne obrnuto. Antičke potvrde na srb- zato su građa, a ne šum.',
      evidence: 'Najjači argumenti: neprekinuta hidronimija; antičke potvrde imena (Ptolomejev Σέρβινον u Panoniji, Plinijevi Serbi, Ptolomejevi Σέρβοι) koje su starije od 631; Zeriuani Bavarskog geografa kao izvor koji izričito kaže da iz jednog kraljevstva potiču svi slovenski narodi; i arheogenetski nalaz da je muška linija I2a-PH908 na Balkanu domaća i najraznovrsnija, dok rimska vlast i stepske seobe u njoj nisu ostavile prevlast.',
      holders: 'Manjinsko stanovište; u srpskoj literaturi Šafarik (delom), Relja Novaković, Luković-Pjanović, Pešić, Deretić; u novije vreme čitanja arheogenetskih studija u popularnoj publicistici.'
    }
  },
  types: {
    toponim:  { label: 'Toponim (naselje, grad)',        icon: '▲' },
    hidronim: { label: 'Hidronim (reka, jezero, močvara)', icon: '≈' },
    oronim:   { label: 'Oronim (planina, vrh)',          icon: '⛰' },
    horonim:  { label: 'Horonim (oblast, provincija)',   icon: '▣' },
    etnonim:  { label: 'Etnonim / plemenska lokacija',   icon: '✶' }
  }
};
