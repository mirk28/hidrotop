/* PORODICA: RAS — raški kompleks, etrursko Rasna, semitsko raʾs, ie. *ros-
 *
 * Niz ras- nije jedan koren nego najmanje ČETIRI nezavisna. Porodica postoji
 * da bi ih razdvojila, jer njihovo spajanje proizvodi tvrdnju da su Rašani i
 * Etrurci jedan narod.
 *
 *   A. RAŠKI KOMPLEKS (link: direct) — stvaran i dobro dokumentovan.
 *      Tvrđava Ras kod Novog Pazara, po Evansovoj i danas prihvaćenoj
 *      pretpostavci iz Prokopijeve Ἄρσα, daje reku Rašku, oblast Rašku,
 *      latinsko Rascia, mađarsko Rác i nemačko Raizen. To je cela zapadna i
 *      ugarska nomenklatura za Srbiju, koju pretraga po korenu srb- promašuje.
 *
 *   B. IE HIDRONIMSKI KOREN *ros- „rosa, vlaga" (link: unrelated/disputed).
 *      Rasina, istarska Raša (ant. Arsia), Ῥᾶ kao Ptolomejevo ime Volge,
 *      vedska Rasā i avestijska Raŋhā, litavsko rasà „rosa".
 *
 *   C. ETRURSKO RASNA I TIRSENSKA PORODICA (link: unrelated).
 *      Rasna / Rasenna je samoime Etruraca; u njihovim natpisima reč znači
 *      prosto „narod" (meχlum rasnal „zajednica naroda", tular rasnal „međa
 *      naroda"). Etrurski nije indoevropski: od Riksa 1998. svrstava se u
 *      tirsensku porodicu sa retskim i lemnoskim. Uz njih i slovenska čitanja
 *      etrurskih natpisa, od Volanjskog do savremene autohtonističke literature.
 *
 *   D. SEMITSKO raʾs „glava, rt" (link: unrelated) — od Ras Šamre do
 *      Ras Dašena; najplodniji pojedinačni izvor lažnih pogodaka u ovom nizu.
 *
 * Polje `link` ovde meri vezu sa RAŠKIM kompleksom, kao referentnim imenom
 * porodice. Postojeći unosi b045 (Ráckeve), b046 (Rascia / Raška) i r034
 * (Rascia kao kontrolni slučaj) ostaju gde jesu i odavde se samo pominju.
 */
window.HIDROTOP = window.HIDROTOP || { places: [] };
window.HIDROTOP.places.push(

/* ==================================================================
   A. RAŠKI KOMPLEKS — GRAD RAS I SVE ŠTO IZ NJEGA SLEDI
   ================================================================== */
{
  id: 'g001', name: 'Ras (Ἄρσα)', local: 'Рас / Ἄρσα', family: 'ras',
  modern: 'Gradina na Pazarištu, Stari Ras',
  type: 'toponim', root: 'ras', cat: 1, country: 'Srbija', region: 'Raška, 11 km zapadno od Novog Pazara',
  lat: 43.0125, lon: 20.4258, attested: 'VI vek (Prokopije, De aedificiis IV — kastel Ἄρσα u Dardaniji); DAI gl. 32', period: 'Kasna antika',
  etym: 'STOŽERNI UNOS PORODICE. Utvrđenje koje je od IX do XIII veka bilo najvažniji grad srpskih zemalja i sedište Nemanjine države; iz njegovog imena izvedeno je sve ostalo u ovoj porodici. Poreklo samog imena je predslovensko: Artur Evans je uočio da Prokopije među tvrđavama koje je Justinijan obnovio u Dardaniji navodi kastel Ἄρσα, i pretpostavio da je metatezom Arsa > Ras nastao potonji naziv. Ta pretpostavka je danas u nauci uglavnom prihvaćena, mada pitanje nije zatvoreno; postoji i mišljenje da ime dolazi od reke Raške, čiji je izvor tu u blizini, i da je taj hidronim ilirski. Bitno je što se u oba slučaja radi o zatečenom, predslovenskom imenu koje su Sloveni preuzeli — dakle o istom mehanizmu kao Naissus → Niš i Scupi → Skopje (v. porodicu PAL), a ne o imenu koje bi Sloveni doneli sa sobom.',
  link: 'direct', conf: 'visoka',
  src: ['Prokopije, De aedificiis IV.4', 'Konstantin VII, De administrando imperio, gl. 32', 'Evans, Antiquarian Researches in Illyricum', 'Kalić, Naziv Raška u starijoj srpskoj istoriji', 'Popović, Tvrđava Ras (1999)']
},
{
  id: 'g002', name: 'Raška (reka)', local: 'Рашка', family: 'ras',
  modern: '',
  type: 'hidronim', root: 'ras', cat: 1, country: 'Srbija', region: 'leva pritoka Ibra, izvire kod Sopoćana',
  lat: 43.1700, lon: 20.5300, attested: 'srednjovekovne srpske povelje; ime oblasti izvedeno iz hidronima ili obratno', period: 'Srednji vek',
  etym: 'Reka koja izvire nedaleko od tvrđave Ras i uliva se u Ibar kod istoimenog grada. Odnos hidronima i imena grada nije razrešen i ide u oba smera: po jednima grad je dobio ime po reci, po drugima reka po gradu, a po trećima oba potiču od predslovenske Arse. Za bazu je bitno da je ovo jedan od retkih slučajeva gde su grad, reka, oblast i država nazvani istim imenom, pa se toponim, hidronim i horonim ne mogu razmrsiti — što je i razlog zašto se Rascia u zapadnim izvorima ponaša čas kao ime zemlje, čas kao ime grada.',
  link: 'direct', conf: 'visoka',
  src: ['Kalić, Naziv Raška u starijoj srpskoj istoriji', 'Loma, Toponimija Banjske hrisovulje', 'Rečnik mesta SFRJ']
},
{
  id: 'g003', name: 'Raška (grad)', local: 'Рашка', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 1, country: 'Srbija', region: 'Raški okrug, ušće Raške u Ibar',
  lat: 43.2892, lon: 20.6103, attested: 'novije naselje na ušću Raške u Ibar; ime po reci i oblasti', period: 'Moderno doba',
  etym: 'Današnji grad na ušću Raške u Ibar, koji sa srednjovekovnim Rasom nije istovetan — Ras je bio tridesetak kilometara jugozapadno. To razdvajanje je važno jer se u popularnim tekstovima savremena Raška redovno predstavlja kao prestonica Nemanjine države, što nije tačno. Reč je o novijem naselju koje je ime dobilo po reci i po oblasti, a ne obratno.',
  link: 'direct', conf: 'visoka',
  src: ['Rečnik mesta Srbije', 'Kalić, Naziv Raška u starijoj srpskoj istoriji', 'Popović, Tvrđava Ras (1999)']
},
{
  id: 'g004', name: 'Raška oblast (Stara Raška)', local: 'Рашка област', family: 'ras',
  modern: 'jugozapadna Srbija, sever Crne Gore, istok BiH',
  type: 'horonim', root: 'ras', cat: 1, country: 'Srbija / Crna Gora / Bosna i Hercegovina', region: 'sliv Raške, Lima i gornjeg Ibra',
  lat: 43.1000, lon: 20.0000, attested: 'kraj XII veka (latinski izvori: Rascia); ranije samo grad Ras', period: 'Srednji vek',
  etym: 'Oblast izvedena iz imena grada, a preko nje i ime države u zapadnim izvorima (v. b046). Hronologija je bitna i često se izvrće: u DAI iz sredine X veka Ras je samo pogranični grad, a unutrašnja Srbija se zove „krštena Srbija" — horonim Raška javlja se tek krajem XII veka, pošto je grad postao Nemanjino središte. Ranija upotreba naziva Raška za kneževinu IX veka je anahronizam, koji potiče iz Ljetopisa popa Dukljanina i odatle je ušao u istoriografiju.',
  link: 'direct', conf: 'visoka',
  src: ['Konstantin VII, DAI gl. 32', 'Kalić, Naziv Raška u starijoj srpskoj istoriji', 'Ćirković, Srbi među evropskim narodima', 'Novaković, Gde se nalazila Srbija od VII do XII veka']
},
{
  id: 'g005', name: 'Regnum Rasciae u papskoj kancelariji', local: 'Rascia, Rassia, Rasia, Raxia', family: 'ras',
  modern: 'latinska kancelarijska oznaka za Srbiju',
  type: 'horonim', root: 'rasc', cat: 4, country: 'Italija', region: 'Rim, papska kurija',
  lat: 41.9028, lon: 12.4964, attested: '1186. (kotorska povelja: „župan Rascie"); potom stalno u papskim ispravama', period: 'Srednji vek',
  etym: 'Latinske grafije imena Srbije u papskoj i italijanskoj kancelariji: Rascia, Rasscia, Rassia, Rasia, Raxia, često u sprezi Servia et Rascia. Prva potvrda je u kotorskoj povelji iz 1186, gde se Stefan Nemanja naziva županom Raške. Za istraživača građe posledica je opipljiva: latinski izvori o srpskoj državi kriju se pod korenom Rasc-, ne Serb-, i pretraga koja to ne uzme u obzir sistematski gubi zapadni deo korpusa. Vizantija, za razliku od Zapada, naziv Rascia ne koristi nikada — ona piše Σερβία.',
  link: 'direct', conf: 'visoka',
  src: ['Kotorska povelja 1186', 'Codex diplomaticus regni Croatiae, Dalmatiae et Slavoniae', 'Acta Albaniae', 'Kalić, Naziv Raška u starijoj srpskoj istoriji']
},
{
  id: 'g006', name: 'Natio Rasciana / Rasciani', local: 'Rasciani, Natio Rasciana', family: 'ras',
  modern: 'habzburška uprava nad Srbima u Ugarskoj',
  type: 'etnonim', root: 'rasc', cat: 2, country: 'Austrija', region: 'Beč, Dvorska kancelarija',
  lat: 48.2082, lon: 16.3738, attested: 'XV–XVIII vek (ugarske i habzburške isprave)', period: 'Novi vek',
  etym: 'Zvanična kancelarijska oznaka za Srbe u Ugarskoj posle osmanskih osvajanja i velikih seoba. Zanimljiv je odnos prema nazivu Natio Illyrica iz porodice ARH (v. r026, r027): ista uprava, u istom veku, za isti narod koristi dva imena — Rasciani u ugarskom, poreskom i vojnom kontekstu, Illyrica u crkvenom i privilegijalnom. Prvo je egzonim iz stvarnog toponima, drugo arhaizam iz antičke geografije. Poređenje pokazuje da su ta dva tipa imena postojala uporedo i da ih treba držati odvojeno, i kad izlaze iz iste kancelarije.',
  link: 'direct', conf: 'visoka',
  src: ['Magyar Országos Levéltár, habzburške isprave', 'Ivić, Istorija Srba u Vojvodini', 'Gavrilović, Srbi u Habzburškoj monarhiji', 'Ćirković, Srbi među evropskim narodima']
},
{
  id: 'g007', name: 'Rác (mađarski egzonim)', local: 'rác, rácok, Rácország', family: 'ras',
  modern: 'mađarsko ime za Srbe',
  type: 'etnonim', root: 'rac', cat: 1, country: 'Mađarska', region: 'Budim i južna Ugarska',
  lat: 47.4979, lon: 19.0402, attested: 'od XV veka; Rácország „srpska zemlja", Ráczság', period: 'Srednji vek',
  etym: 'Mađarsko rác „Srbin" nastalo je od latinskog Rascia, dakle iz horonima, a ne iz etnonima Srbin — isti obrazac po kome Francuska nosi ime po Francima, samo obrnutog smera. Reč je vekovima bila obično ime za Srbe u Ugarskoj, u XX veku dobila prizvuk pogrde, i danas se u zvaničnoj upotrebi zamenjuje sa szerb. Ostala je, međutim, u desetinama imena mesta, gde je i dalje neutralna (v. g008–g011, b045). To je razlog zašto se srpski toponimski sloj u Mađarskoj mora tražiti pod Rác-, a ne pod Szerb-.',
  link: 'direct', conf: 'visoka',
  src: ['Kiss Lajos, Földrajzi nevek etimológiai szótára', 'Csánki, Magyarország történelmi földrajza', 'A magyar nyelv történeti-etimológiai szótára, s.v. rác']
},
{
  id: 'g008', name: 'Rácalmás', local: 'Rácalmás', family: 'ras',
  modern: '',
  type: 'toponim', root: 'rac', cat: 1, country: 'Mađarska', region: 'Županija Fejer, desna obala Dunava kod Dunaujvaroša',
  lat: 46.9950, lon: 18.9350, attested: 'XVI vek (posle naseljavanja Srba); Almás od ranije', period: 'Novi vek',
  etym: 'Almás „jabučno" sa determinativom Rác- „srpski", dodatim posle naseljavanja srpskih izbeglica u XVI veku radi razlikovanja od drugih mesta istog imena. Uzoran primer obrnute logike gustine iz metodologije ove baze: determinativ se dodaje samo tamo gde su Srbi bili manjina među Mađarima, pa mapa Rác- imena nije mapa srpske naseljenosti nego mapa srpsko-mađarskog dodira.',
  link: 'direct', conf: 'visoka',
  src: ['Kiss Lajos, Földrajzi nevek etimológiai szótára', 'Csánki, Magyarország történelmi földrajza', 'Ivić, Istorija Srba u Vojvodini']
},
{
  id: 'g009', name: 'Ráckeresztúr', local: 'Ráckeresztúr', family: 'ras',
  modern: '',
  type: 'toponim', root: 'rac', cat: 1, country: 'Mađarska', region: 'Županija Fejer, jugozapadno od Budimpešte',
  lat: 47.2600, lon: 18.8300, attested: 'XVI–XVII vek (srpsko naselje kod Keresztúra)', period: 'Novi vek',
  etym: 'Keresztúr „Krstovo, Sveti Krst" sa istim determinativom Rác-. Ime je u paru sa srpskim Srpski Krstur u Banatu (v. b031) — isto svetačko ime, isti determinativ, dva jezika: gde Mađari kažu Rác-, Srbi kažu Srpski-. Taj par je najjasnija ilustracija da su Rác- i Srpski- prevodni ekvivalenti, a ne dva različita sadržaja.',
  link: 'direct', conf: 'visoka',
  src: ['Kiss Lajos, Földrajzi nevek etimológiai szótára', 'Csánki, Magyarország történelmi földrajza']
},
{
  id: 'g010', name: 'Rácváros (Stolni Beograd)', local: 'Rácváros, Székesfehérvár', family: 'ras',
  modern: 'gradska četvrt Stolnog Beograda',
  type: 'toponim', root: 'rac', cat: 1, country: 'Mađarska', region: 'Županija Fejer, Stolni Beograd (Székesfehérvár)',
  lat: 47.1860, lon: 18.4100, attested: 'XVII–XVIII vek (srpska varoš uz grad)', period: 'Novi vek',
  etym: 'Srpska varoš uz Stolni Beograd, jedno od desetina naselja gde je srpska zajednica u Ugarskoj imala odvojenu četvrt sa sopstvenom crkvom. Tip imena je gradski, ne seoski, i pripada istom sloju kao Raitzenstadt u Budimu i Tabánu (v. g011): posle velikih seoba Srbi se naseljavaju u predgrađima ugarskih varoši, a uprava im formalno priznaje status posebne opštine. Otuda i Rác templom, Rác utca i Rác fürdő kao ulična i mikrotoponimijska mreža koja je preživela i pošto je stanovništvo odselilo ili se asimilovalo.',
  link: 'direct', conf: 'srednja',
  src: ['Csánki, Magyarország történelmi földrajza', 'Ivić, Istorija Srba u Vojvodini', 'Gavrilović, Srbi u Habzburškoj monarhiji']
},
{
  id: 'g011', name: 'Raitzenstadt / Tabán (Budim)', local: 'Raitzenstadt, Rácváros, Tabán', family: 'ras',
  modern: 'Tabán, Budimpešta',
  type: 'toponim', root: 'raizen', cat: 1, country: 'Mađarska', region: 'Budim, podnožje Gelertovog brda',
  lat: 47.4930, lon: 19.0400, attested: 'XVII–XIX vek (nemački Raitzenstadt, mađarski Rácváros)', period: 'Novi vek',
  etym: 'Srpska četvrt Budima ispod Gelertovog brda, u nemačkim izvorima Raitzenstadt, u mađarskim Rácváros, a u turskom nasleđu Tabán. Bila je najveće srpsko naselje u Ugarskoj posle Velike seobe 1690, sa sopstvenom pravoslavnom crkvom; srušena je početkom XX veka u urbanističkoj obnovi. Unos je uvršten zato što pokazuje treći jezički oblik istog korena — nemačko Raizen / Ratzen — i zato što je gubitak samog naselja tipičan: ime je preživelo u gradskoj topografiji duže nego zajednica koja ga je nosila.',
  link: 'direct', conf: 'visoka',
  src: ['Ivić, Istorija Srba u Vojvodini', 'Csánki, Magyarország történelmi földrajza', 'Gavrilović, Srbi u Habzburškoj monarhiji']
},
{
  id: 'g012', name: 'Raizen / Ratzen (nemački egzonim)', local: 'Raizen, Ratzen, Raitzen', family: 'ras',
  modern: 'nemačko ime za Srbe u Ugarskoj',
  type: 'etnonim', root: 'raizen', cat: 1, country: 'Mađarska', region: 'Sentandreja i podunavske srpske varoši',
  lat: 47.6690, lon: 19.0760, attested: 'XVI–XIX vek (nemačke isprave i putopisi)', period: 'Novi vek',
  etym: 'Nemački oblik istog egzonima, preko mađarskog rác: Raizen, Ratzen, Raitzen, odatle Raitzenstadt i pridev raizisch. Sentandreja (Szentendre) je uzeta kao reprezentativna tačka jer je bila najznačajnije srpsko crkveno i trgovačko središte severno od Save posle seobe 1690. Zajedno sa Wenden za Lužičke Srbe (v. porodicu VEN), Raizen je drugi slučaj u ovoj bazi gde Nemci Srbe zovu imenom koje sa etnonimom Srb nema nikakve glasovne veze — jednom preko starijeg germanskog naziva za Slovene, drugi put preko latinskog naziva za srpsku državu.',
  link: 'direct', conf: 'visoka',
  src: ['nemački putopisi XVII–XVIII veka', 'Ivić, Istorija Srba u Vojvodini', 'Gavrilović, Srbi u Habzburškoj monarhiji', 'Kiss Lajos, s.v. rác']
},
{
  id: 'g013', name: 'Eparhija raška — Petrova crkva', local: 'Епископија рашка', family: 'ras',
  modern: 'Petrova crkva kod Novog Pazara',
  type: 'toponim', root: 'ras', cat: 1, country: 'Srbija', region: 'Novi Pazar, Ras',
  lat: 43.1560, lon: 20.4900, attested: '1019/1020. (povelja Vasilija II — episkopija u Rasu)', period: 'Srednji vek',
  etym: 'Episkopija u Rasu osnovana je u okviru Ohridske arhiepiskopije po povelji Vasilija II iz 1019/1020, dakle pre nego što je Ras postao državno središte. Za razvoj imena to je presudno: crkvena organizacija je učvrstila naziv Ras kao ime šire oblasti pre svetovne uprave, pa se horonim Raška naslanja na episkopiju bar koliko i na tvrđavu. Petrova crkva kod Novog Pazara, najstarija sačuvana crkva u Srbiji, bila je njeno sedište.',
  link: 'direct', conf: 'visoka',
  src: ['Povelje Vasilija II (1019/1020)', 'Kalić, Naziv Raška u starijoj srpskoj istoriji', 'Popović, Tvrđava Ras (1999)', 'Ćirković, Srbi među evropskim narodima']
},
{
  id: 'g014', name: 'Novi Pazar (Yeni Pazar) — kontrolni slučaj', local: 'Нови Пазар / Yeni Pazar', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 1, country: 'Srbija', region: 'Raški okrug',
  lat: 43.1367, lon: 20.5122, attested: 'oko 1461. (osnovao Isa-beg Ishaković)', period: 'Novi vek',
  etym: 'KONTROLNI SLUČAJ. Grad koji je nasledio ulogu Rasa nosi potpuno novo tursko ime — Yeni Pazar, „nova pijaca" — a ne izvedenicu od Ras. To je važan negativan podatak: kada osvajač osnuje novo naselje umesto starog, ime se prekida, i upravo po tome se prepoznaje razlika između kontinuiteta naselja i kontinuiteta imena. Uporediti sa Viminacium → Braničevo iz porodice PAL, gde je isti prekid nastao osam vekova ranije i iz istog razloga. Sam koren ras- opstao je samo u imenu reke i oblasti, dakle tamo gde nije bilo osvajačke uprave koja bi ga zamenila.',
  link: 'unrelated', conf: 'visoka',
  src: ['Šabanović, Bosanski pašaluk', 'Zirojević, Tursko vojno uređenje u Srbiji', 'Kalić, Naziv Raška u starijoj srpskoj istoriji']
},

/* ==================================================================
   B. INDOEVROPSKI HIDRONIMSKI KOREN *ros- / *ras- „ROSA, VLAGA"
   ================================================================== */
{
  id: 'g015', name: 'ie. *ros- / *ras- „rosa, vlaga"', local: '*ros-, lat. ros, psl. *rosa, lit. rasà', family: 'ras',
  modern: 'indoevropski hidronimski koren',
  type: 'hidronim', root: 'rosa', cat: 2, country: 'Litvanija', region: 'baltički prostor, uzorno područje za koren',
  lat: 54.6872, lon: 25.2797, attested: 'rekonstrukcija; lat. ros, psl. *rosa, lit. rasà, av. Raŋhā', period: 'Antika',
  etym: 'Drugi veliki izvor imena na ras-, i za bazu koja obuhvata hidronime najvažniji. Indoevropsko *ros- / *ras- „rosa, vlaga, tečenje" daje latinsko ros „rosa", praslovensko *rosa, litavsko rasà, i vrlo je plodno u imenima voda po celoj Evroaziji. Iz njega se izvode Rasina, verovatno i istarska Arsia, vedska Rasā i Ptolomejevo ime Volge Ῥᾶ. Praktična posledica: svaka reka čije ime počinje na Ras- mora se prvo proveriti na ovaj koren, pre nego što se pomisli na grad Ras ili na bilo koji etnonim. Zanimljivo je i da je Rospond upravo srodnim korenom *ser- „teći" pokušao da objasni ime Srba (v. e029) — hidronimska tumačenja etnonima su u poljskoj onomastičkoj školi stalna pojava.',
  link: 'unrelated', conf: 'visoka',
  src: ['Pokorny, Indogermanisches etymologisches Wörterbuch, s.v. eres-/ers-', 'Vasmer, s.v. роса', 'Fraenkel, Litauisches etymologisches Wörterbuch, s.v. rasà', 'Krahe, Unsere ältesten Flussnamen']
},
{
  id: 'g016', name: 'Rasina (reka)', local: 'Расина', family: 'ras',
  modern: '',
  type: 'hidronim', root: 'rasin', cat: 1, country: 'Srbija', region: 'desna pritoka Zapadne Morave, Kruševac',
  lat: 43.5800, lon: 21.3300, attested: 'srednjovekovne srpske povelje', period: 'Srednji vek',
  etym: 'Reka koja daje ime Rasinskom okrugu, sa izvorištem na Kopaoniku i ušćem u Zapadnu Moravu kod Kruševca. Sa gradom Rasom nema veze uprkos gotovo istovetnom početku: hidronim se izvodi iz indoevropskog *ros- „vlaga, rosa" (v. g015), sa uobičajenim slovenskim sufiksom -ina koji gradi imena voda. Uzet je kao unos zato što se u popularnim tekstovima redovno navodi kao „druga Raška", i zato što je udaljenost od Rasa — preko sto pedeset kilometara, preko planinskog venca — sama po sebi dovoljan razlog za oprez.',
  link: 'unrelated', conf: 'srednja',
  src: ['Loma, Toponimija sliva Zapadne Morave', 'Skok, Etimologijski rječnik III, s.v. rosa', 'Krahe, Unsere ältesten Flussnamen']
},
{
  id: 'g017', name: 'Raša / Arsia (Istra)', local: 'Raša / Arsia / Ἄρσια', family: 'ras',
  modern: 'reka i mesto Raša u Istri',
  type: 'hidronim', root: 'arsa', cat: 1, country: 'Hrvatska', region: 'istočna Istra, Raški zaliv',
  lat: 45.0800, lon: 14.0700, attested: 'I vek n.e. (Plinije, NH III.129 — Arsia kao granica Italije)', period: 'Antika',
  etym: 'Antička Arsia bila je istočna granica rimske Italije prema Ilirikumu, i to je jedna od najstarije zabeleženih međa u Evropi. Današnja hrvatska Raša je uredan glasovni nastavak tog imena. Unos je za ovu porodicu prvorazredan iz jednog razloga: to je DRUGA Arsa, potpuno nezavisna od dardanske Arse iz koje je nastao Ras (v. g001). Dva puta isto predslovensko ime, na dva kraja jadranskog zaleđa, i oba puta preuzeto od zatečenog stanovništva — što je najbolji dokaz da je osnova bila široko rasprostranjena i da iz njenog pojavljivanja ne sledi nikakva veza između mesta koja je nose.',
  link: 'unrelated', conf: 'visoka',
  src: ['Plinije Stariji, Naturalis Historia III.129', 'Ptolomej, Geographia III.1', 'Skok, Etimologijski rječnik, s.v. Raša', 'Križman, Antička svjedočanstva o Istri']
},
{
  id: 'g018', name: 'Rasinja', local: 'Rasinja', family: 'ras',
  modern: '',
  type: 'toponim', root: 'rasin', cat: 2, country: 'Hrvatska', region: 'Koprivničko-križevačka županija, Podravina',
  lat: 46.1000, lon: 16.6800, attested: 'srednjovekovne ugarske isprave (Rasinya)', period: 'Srednji vek',
  etym: 'Podravsko naselje čije ime deli osnovu sa Rasinom i pripada istom hidronimskom krugu — u blizini teče potok istog imena. Sa Raškom nema veze; determinativ Rác- koji bi ukazivao na Srbe ovde ne postoji, a ugarske isprave beleže Rasinya vekovima pre srpskih seoba u Podravinu. Unos stoji kao primer imena koje ispunjava sve uslove za lažni pogodak — slovenski prostor, sličan oblik, srpsko stanovništvo u širem okruženju u novom veku — a ipak nije etnonimsko.',
  link: 'unrelated', conf: 'srednja',
  src: ['Csánki, Magyarország történelmi földrajza', 'Skok, Etimologijski rječnik III', 'Šimunović, Uvod u hrvatsko imenoslovlje']
},
{
  id: 'g019', name: 'Ῥᾶ (Rha) — Ptolomejevo ime Volge', local: 'Ῥᾶ / Rha / Раў', family: 'ras',
  modern: 'Volga',
  type: 'hidronim', root: 'rha', cat: 3, country: 'Rusija', region: 'donji tok Volge',
  lat: 47.5000, lon: 47.0000, attested: 'II vek (Ptolomej, Geographia V.8–9: Ῥᾶ)', period: 'Antika',
  etym: 'Ptolomej Volgu naziva Ῥᾶ, i to ime je gotovo sigurno izdanak istog indoevropskog korena *ros-/*ras- „vlaga, tečenje", srodno avestijskoj mitskoj reci Raŋhā. Mordvinski naziv Волги i danas glasi Рав. Unos je u bazi iz dva razloga. Prvo, to je najveća reka nazvana ovim korenom i pokazuje njegov domašaj. Drugo, i važnije: Ptolomej u istom delu, u susednim poglavljima, beleži i Σέρβοι u Sarmatiji (v. a-korpus, c050) — pa se ta dva podatka u autohtonističkoj literaturi rado spajaju u priču o srpskoj postojbini na Volgi. Reč je o dva nepovezana mesta u istom tekstu i o dva različita korena.',
  link: 'unrelated', conf: 'srednja',
  src: ['Ptolomej, Geographia V.8–9', 'Vasmer, s.v. Волга', 'Krahe, Unsere ältesten Flussnamen', 'Trubačev, Nazvanija rek Pravoberežnoj Ukrainy']
},
{
  id: 'g020', name: 'Rasā (Rigveda) i Raŋhā (Avesta)', local: 'रसा / Raŋhā', family: 'ras',
  modern: 'mitska granična reka indoiranske tradicije',
  type: 'hidronim', root: 'rosa', cat: 3, country: 'Avganistan / Iran', region: 'indoiranski prostor, granična reka predanja',
  lat: 35.0000, lon: 70.0000, attested: 'Rigveda (oko 1500–1200. p.n.e.); Avesta', period: 'Antika',
  etym: 'Rasā je u Rigvedi reka na kraju sveta, a Raŋhā njen avestijski parnjak — oba iz istog korena *ros- „vlaga, tečenje". Time je koren posvedočen na oba kraja indoevropskog prostora, od Baltika do Indije, i to u najstarijim sačuvanim tekstovima. Za bazu je unos granični po tipu (mitska, a ne stvarna reka) ali metodološki koristan: pokazuje da je osnova bila deo praindoevropskog rečnika, a ne pozajmica koja bi se mogla pratiti od jednog naroda. Svako izvođenje imena Rasina, Raša ili Ras iz nekog etnonima mora prvo objasniti zašto isti niz postoji u Rigvedi.',
  link: 'unrelated', conf: 'niska',
  src: ['Rigveda V.53.9, X.75.6', 'Avesta, Yašt', 'Mayrhofer, Etymologisches Wörterbuch des Altindoarischen, s.v. rasā', 'Pokorny, s.v. eres-']
},
{
  id: 'g021', name: 'Rasos (Vilnjus) i praznik Rasos', local: 'Rasų kapinės, Rasos šventė', family: 'ras',
  modern: 'groblje Rasos i litavski praznik letnje kratkodnevice',
  type: 'toponim', root: 'rosa', cat: 2, country: 'Litvanija', region: 'Vilnjus',
  lat: 54.6740, lon: 25.3020, attested: 'groblje osnovano 1801; praznik Rasos iz predhrišćanskog sloja', period: 'Moderno doba',
  etym: 'Litavsko rasà znači „rosa", odatle i naziv vilnjuskog groblja Rasos i naziv praznika letnje kratkodnevice. Isti koren, ista semantika, nikakva veza ni sa Raškom ni sa Etrurcima — ali oblik je gotovo istovetan i redovno se javlja u spiskovima „ras- toponima širom Evrope" koji se navode kao dokaz nekog pradavnog rasprostiranja. Unos postoji da bi se taj tip spiska mogao proveriti na jednom jasnom primeru: reč je o običnom baltičkom apelativu za rosu.',
  link: 'unrelated', conf: 'visoka',
  src: ['Fraenkel, Litauisches etymologisches Wörterbuch, s.v. rasà', 'Vanagas, Lietuvių hidronimų etimologinis žodynas', 'Pokorny, s.v. eres-']
},

/* ==================================================================
   C. ETRURSKO RASNA I TIRSENSKA JEZIČKA PORODICA
   ================================================================== */
{
  id: 'g022', name: 'Rasna / Rasenna (samoime Etruraca)', local: '𐌓𐌀𐌔𐌍𐌀 rasna / Ῥασέννα', family: 'ras',
  modern: 'Etrurija — Toskana, Lacij, Umbrija',
  type: 'etnonim', root: 'rasna', cat: 4, country: 'Italija', region: 'Etrurija, Tarkvinija',
  lat: 42.2500, lon: 11.7565, attested: 'etrurski natpisi VII v. p.n.e. – I v. n.e.; Dionisije iz Halikarnasa I.30 (Ῥασέννα)', period: 'Antika',
  etym: 'STOŽERNI UNOS ETRURSKOG KRUGA. Dionisije iz Halikarnasa je prvi antički pisac koji beleži kako Etrurci nazivaju sami sebe: Ῥασέννα, po imenu jednog njihovog vođe, kako je on mislio. Etrurski natpisi daju sinkopirani oblik rasna, sa genitivom rasnal, i njegovo značenje je iz konteksta jasno — NAROD, zajednica. Formule meχlum rasnal „zajednica naroda" i tular rasnal „međa naroda" ne dopuštaju čitanje kao ime zemlje, jer izraz meχlum rasneas clevsinsl znači „zajednica naroda grada Klusija", a ne „Etrurija Klusija". Reč je, dakle, o istom tipu samoimena kao slovensko *sьrbъ ili germansko *swēbaz — o običnoj reči za „naše ljude", kakvih u svetu ima na stotine. Sazvučje sa Rašanima je potpuno slučajno i o njemu v. g033.',
  link: 'unrelated', conf: 'visoka',
  src: ['Dionisije iz Halikarnasa, Antiquitates Romanae I.30', 'Corpus Inscriptionum Etruscarum', 'Rix, Etruskische Texte (1991)', 'Bonfante & Bonfante, The Etruscan Language (2002)', 'Wallace, Zikh Rasna: A Manual of the Etruscan Language (2008)']
},
{
  id: 'g023', name: 'Etruria / Tuscia', local: 'Etruria, Tuscia', family: 'ras',
  modern: 'Toskana, severni Lacij, zapadna Umbrija',
  type: 'horonim', root: 'etrusk', cat: 4, country: 'Italija', region: 'između Arna, Tibra i Tirenskog mora',
  lat: 43.0000, lon: 11.5000, attested: 'od IV veka p.n.e. u latinskim izvorima; Tuscia u kasnoj antici', period: 'Antika',
  etym: 'Latinsko ime za zemlju Etruraca, odakle preko kasnoantičkog Tuscia dolazi današnja Toskana. Za ovu porodicu je bitno da su i Etruria i Tuscia izvedeni iz LATINSKOG egzonima Etrusci / Tusci, a ne iz domaćeg Rasna: Etrurci sopstvenim imenom nikada nisu nazvali svoju zemlju, bar ne u sačuvanim natpisima, nego samo svoju zajednicu. To je razlika koju baza inače stalno prati — između imena naroda i imena zemlje — i ovde je izuzetno oštra.',
  link: 'unrelated', conf: 'visoka',
  src: ['Livije, Ab Urbe condita V', 'Plinije Stariji, Naturalis Historia III', 'Pallottino, Etruscologia', 'Bonfante & Bonfante, The Etruscan Language (2002)']
},
{
  id: 'g024', name: 'Τυρσηνοί / Tyrrhenoi (grčki egzonim)', local: 'Τυρσηνοί, Τυρρηνοί', family: 'ras',
  modern: 'grčko ime za Etrurce',
  type: 'etnonim', root: 'tirsen', cat: 4, country: 'Italija', region: 'Cerveteri (Caere) i etrurska obala',
  lat: 41.9950, lon: 12.0950, attested: 'od VII–VI veka p.n.e. (Hesiod, Homerske himne, Herodot I.94)', period: 'Antika',
  etym: 'Grčko ime za Etrurce, u jonskom obliku Τυρσηνοί i atičkom Τυρρηνοί, odakle i latinsko Tusci / Etrusci (iz *Turs-k-) i naziv Tirenskog mora. Etimologija samog Τυρσ- ostaje nepoznata i sa domaćim rasna nema nikakve veze — što je za bazu tipična situacija: narod ima jedno samoime i najmanje dva nezavisna egzonima, koji među sobom nisu srodni. Isto važi za Lužičke Srbe (Serbja / Wenden / Sorben) i za Srbe u Ugarskoj (Srbi / Rác / Raizen). Iz ovog egzonima je Riks izveo i ime cele jezičke porodice (v. g028).',
  link: 'unrelated', conf: 'visoka',
  src: ['Hesiod, Teogonija 1016', 'Herodot I.94', 'Tukidid IV.109', 'Beekes, Etymological Dictionary of Greek, s.v. Τυρσηνοί', 'Pallottino, Etruscologia']
},
{
  id: 'g025', name: 'Mare Tyrrhenum (Tirensko more)', local: 'Mare Tyrrhenum, Τυρρηνικὸν πέλαγος', family: 'ras',
  modern: 'Tirensko more',
  type: 'hidronim', root: 'tirsen', cat: 4, country: 'Italija', region: 'između Apeninskog poluostrva, Korzike, Sardinije i Sicilije',
  lat: 40.0000, lon: 12.0000, attested: 'antički grčki i latinski izvori', period: 'Antika',
  etym: 'More nazvano po Etrurcima, i to po grčkom egzonimu, ne po njihovom samoimenu — da je bilo obratno, zvalo bi se Rasensko. Uz Mare Suebicum iz suebskog bloka (v. e003) i Jadran, ovo je treći slučaj u bazi gde ime naroda imenuje more. Sva tri pokazuju istu pravilnost: mora dobijaju imena od onih koji po njima plove i trguju, a ne od onih koji na njihovim obalama žive, pa su takvi hidronimi po pravilu egzonimskog porekla.',
  link: 'unrelated', conf: 'visoka',
  src: ['Strabon V', 'Plinije Stariji, Naturalis Historia III', 'Pallottino, Etruscologia']
},
{
  id: 'g026', name: 'meχlum rasnal — Rasna u natpisima', local: '𐌌𐌄𐌙𐌋𐌖𐌌 𐌓𐌀𐌔𐌍𐌀𐌋', family: 'ras',
  modern: 'etrurski epigrafski korpus',
  type: 'etnonim', root: 'rasna', cat: 4, country: 'Italija', region: 'Peruđa, Kortona, Kjuzi',
  lat: 43.1107, lon: 12.3908, attested: 'etrurski natpisi; Cippus Perusinus (II–III v. p.n.e.)', period: 'Antika',
  etym: 'Oko trinaest hiljada etrurskih natpisa sačuvano je do danas, doduše većinom kratkih — nadgrobnih i zavetnih. U njima se rasna javlja u formulama meχlum rasnal „zajednica naroda", tular rasnal „međa naroda" i meχlum rasneas clevsinsl „zajednica naroda grada Klusija". Iz tih konteksta se i utvrđuje značenje reči, i to je uzoran primer kako se čita jezik koji nije dešifrovan preko srodnika: ne pogađanjem po sazvučju, nego iz ponovljenih formula na poznatim vrstama spomenika — međašima, sarkofazima i ugovorima. Upravo taj metod pokazuje da rasna znači „narod", a ne „Rašani".',
  link: 'unrelated', conf: 'visoka',
  src: ['Corpus Inscriptionum Etruscarum', 'Rix, Etruskische Texte (1991)', 'Cippus Perusinus (CIE 4538)', 'Wallace, Zikh Rasna (2008)', 'Bonfante & Bonfante, The Etruscan Language (2002)']
},
{
  id: 'g027', name: 'Etrurski jezik — nije indoevropski', local: 'lingua Etrusca', family: 'ras',
  modern: 'jezik izumro do I veka n.e.',
  type: 'etnonim', root: 'etrusk', cat: 4, country: 'Italija', region: 'Voltera, Toskana',
  lat: 43.4000, lon: 10.8600, attested: 'natpisi od oko 700. p.n.e. do 50. n.e.', period: 'Antika',
  etym: 'Odlučujući nalaz cele porodice. Etrurski nije indoevropski jezik: nema indoevropsku glagolsku ni imensku morfologiju, nema srodne brojeve ni srodne zamenice, i njegov osnovni rečnik nema podudarnosti sa indoevropskim. To je pretpaleoevropski, doindoevropski jezik. Time je svako izvođenje etrurskog iz slovenskog — ili slovenskog iz etrurskog — isključeno na najosnovnijem nivou, pre bilo kakve rasprave o pojedinačnim rečima. Poređenje je jednostavno: etrurski brojevi od jedan do šest glase θu, zal, ci, śa, maχ, huθ, i nijedan ne liči ni na slovenske ni na ostale indoevropske. Jezik je izumro do sredine I veka n.e., a poslednji poznati poznavalac bio je car Klaudije, koji je o Etrurcima napisao izgubljenu istoriju u dvadeset knjiga.',
  link: 'unrelated', conf: 'visoka',
  src: ['Rix, Etruskische Texte (1991)', 'Bonfante & Bonfante, The Etruscan Language (2002)', 'Wallace, Zikh Rasna (2008)', 'Pallottino, Etruscologia', 'Svetonije, Klaudije 42']
},
{
  id: 'g028', name: 'Tirsenska jezička porodica (Riks 1998)', local: 'Tyrsenisch / Tyrsenian', family: 'ras',
  modern: 'etrurski, retski i lemnoski',
  type: 'etnonim', root: 'tirsen', cat: 4, country: 'Nemačka', region: 'Frajburg, Rikseva rekonstrukcija',
  lat: 47.9990, lon: 7.8421, attested: '1998. (Helmut Rix, Rätisch und Etruskisch)', period: 'Moderno doba',
  etym: 'Helmut Riks je 1998. pokazao da etrurski, retski iz istočnih Alpa i lemnoski sa istoimenog egejskog ostrva čine jednu jezičku porodicu, i taj zaključak je u nauci prihvaćen. Možda joj pripada i kamunski iz Val Kamonike. Time etrurski prestaje da bude jezik-izolat i dobija rodbinu — ali rodbinu koja je i sama pretpaleoevropska. Za ovu bazu to je ključan podatak: pitanje „sa kim su Etrurci u srodstvu" ima odgovor, i taj odgovor su Reti i Lemnjani, a ne Sloveni. Poređenja pokazuju i relativnu hronologiju: retski čuva stariju fazu, dok su lemnoski i etrurski bliži jedan drugom.',
  link: 'unrelated', conf: 'visoka',
  src: ['Rix, Rätisch und Etruskisch (1998)', 'de Simone & Marchesini, La lamina di Demlfeld (2013)', 'Marchesini, Le lingue frammentarie dell Italia antica', 'Wallace, Zikh Rasna (2008)']
},
{
  id: 'g029', name: 'Raeti i Raetia', local: 'Raeti, Rhaeti, Provincia Raetia', family: 'ras',
  modern: 'istočne Alpe — Graubinden, Tirol, Bavarska',
  type: 'etnonim', root: 'ret', cat: 4, country: 'Švajcarska / Austrija / Italija', region: 'istočne Alpe, dolina Gornje Rajne i Adiže',
  lat: 46.8500, lon: 9.5300, attested: 'Livije V.33; provincija Raetia od 15. p.n.e.', period: 'Antika',
  etym: 'Livije prenosi predanje da su Reti bili Etrurci koje su Gali potisnuli u Alpe, i da su u planinama „podivljali" zadržavši samo jezik. Predanje je, izuzetno za antičku etnografiju, potvrđeno modernom lingvistikom: retski jeste u srodstvu sa etrurskim, u okviru tirsenske porodice. Ovo je zato dragocen kontrolni primer za celu bazu — pokazuje kako izgleda antička vest o srodstvu naroda KOJA SE OBISTINILA, i po čemu se razlikuje od onih koje se nisu obistinile. Razlika nije u uverljivosti priče nego u tome što ovde postoji sačuvan jezički materijal koji se može uporediti, i on se slaže. Retoromanski jezici Graubindena, uprkos imenu, sa Retima nemaju veze — oni su romanski.',
  link: 'unrelated', conf: 'visoka',
  src: ['Livije, Ab Urbe condita V.33', 'Plinije Stariji, Naturalis Historia III.133', 'Rix, Rätisch und Etruskisch (1998)', 'Schumacher, Die rätischen Inschriften (2004)']
},
{
  id: 'g030', name: 'Retski natpisi (Magre i Zanzeno)', local: 'inscriptiones Raeticae', family: 'ras',
  modern: 'Južni Tirol i Trentino',
  type: 'toponim', root: 'ret', cat: 4, country: 'Italija', region: 'Bocen / Bolcano, Magre, Zanzeno',
  lat: 46.4983, lon: 11.3548, attested: 'oko 300 natpisa, najstariji iz V veka p.n.e.', period: 'Antika',
  etym: 'Oko tri stotine kratkih natpisa iz centralnih Alpa, pisanih alpskim varijantama severnoetrurskog pisma. Oni su materijalni dokaz za tirsensku porodicu: dele sa etrurskim ne samo pismo nego i morfologiju i deo antroponimije, pri čemu retski čuva stariju fazu razvoja. Za ovu bazu unos je poučan i po tome što pokazuje koliko malo teksta treba da bi se srodstvo dokazalo — trista kratkih natpisa je dovoljno — i, obrnuto, koliko je neuverljivo tvrditi srodstvo tamo gde takav materijal postoji a ne slaže se.',
  link: 'unrelated', conf: 'visoka',
  src: ['Schumacher, Die rätischen Inschriften (2004)', 'Rix, Rätisch und Etruskisch (1998)', 'Marchesini, Le lingue frammentarie dell Italia antica']
},
{
  id: 'g031', name: 'Lemnoska stela', local: 'στήλη τῆς Λήμνου', family: 'ras',
  modern: 'Nacionalni arheološki muzej u Atini',
  type: 'toponim', root: 'tirsen', cat: 4, country: 'Grčka', region: 'Kaminija, ostrvo Lemnos',
  lat: 39.8800, lon: 25.3000, attested: 'kraj VI veka p.n.e. (nađena 1885)', period: 'Antika',
  etym: 'Nadgrobna stela sa likom ratnika i natpisom na jeziku strukturno bliskom etrurskom, nađena na Lemnosu 1885. Trećа noga tirsenske porodice i najspektakularniji njen dokaz, jer stoji hiljadu i po kilometara od Etrurije, u severnom Egeju. Njeno tumačenje ostaje otvoreno u jednom pogledu: da li svedoči o egejskom poreklu Etruraca, kako je tvrdio Herodot, ili o etrurskoj trgovačkoj naseobini na Lemnosu. Genetski nalazi iz 2021. idu u prilog drugom tumačenju (v. g032). U svakom slučaju, stela pokazuje gde treba tražiti etrurske srodnike — u Egeju i Alpima.',
  link: 'unrelated', conf: 'visoka',
  src: ['Rix, Rätisch und Etruskisch (1998)', 'de Simone, I Tirreni a Lemnos (1996)', 'Bonfante & Bonfante, The Etruscan Language (2002)']
},
{
  id: 'g032', name: 'Posth i dr. 2021 — genomi Etruraca', local: 'The origin and legacy of the Etruscans', family: 'ras',
  modern: 'arheogenomska studija, Science Advances',
  type: 'etnonim', root: 'etrusk', cat: 4, country: 'Italija', region: 'dvanaest nalazišta u Etruriji i južnoj Italiji',
  lat: 43.7696, lon: 11.2558, attested: '2021. (Posth i dr., Science Advances 7)', period: 'Moderno doba',
  etym: 'Studija je obradila genome 82 osobe iz srednje i južne Italije u rasponu od 800. p.n.e. do 1000. n.e. i dala tri nalaza. Prvo, kod Etruraca nema traga skorije anadolske primese — dakle nema seobe iz Male Azije kakvu je opisao Herodot. Drugo, Etrurci su genetski gotovo istovetni sa susednim Latinima iz Rima, sa velikim udelom stepskog porekla doseljenog u bronzano doba. Treće, i za jezičko pitanje najzanimljivije, to znači da je etrurski bio reliktni jezik koji je opstao uprkos velikoj genetskoj izmeni stanovništva. Zaključak je dvostruko koristan ovoj bazi: potvrđuje autohtono poreklo Etruraca, i istovremeno na najboljem mogućem primeru pokazuje da geni i jezik ne moraju ići zajedno — pa se ni jedno ni drugo ne sme koristiti kao dokaz za ono treće.',
  link: 'unrelated', conf: 'visoka',
  src: ['Posth i dr., The origin and legacy of the Etruscans through a 2000-year archeogenomic time transect, Science Advances 7 (2021)', 'Max Planck Institute, saopštenje 2021', 'Pallottino, Etruscologia']
},
{
  id: 'g033', name: 'Herodot I.94 — lidijska teza o poreklu Etruraca', local: 'Λυδοί → Τυρσηνοί', family: 'ras',
  modern: 'Sart, provincija Manisa',
  type: 'etnonim', root: 'tirsen', cat: 3, country: 'Turska', region: 'Lidija, Sard (Sardis)',
  lat: 38.4880, lon: 28.0400, attested: 'V vek p.n.e. (Herodot I.94)', period: 'Antika',
  etym: 'Herodot pripoveda da su Lidijci, pogođeni glađu, podelili narod žrebom i da je polovina pod vođstvom Tirsena otplovila u Italiju i tamo se prozvala Tirsenima. Priča je dva i po milenijuma bila glavna teorija o poreklu Etruraca, a odbačena je tek arheogenomskom studijom iz 2021 (v. g032). Za ovu bazu unos ima i dodatnu vrednost: Sard, lidijska prestonica, u ovoj bazi već stoji kao lažni prijatelj korena sard- (upor. b002 i z001), pa se na jednom mestu vidi kako se dva nezavisna sazvučja — Sard i Rasna — spajaju u isti krug tvrdnji o srpskom poreklu. Herodotovu priču, uzgred, nije prihvatao ni ceo antički svet: Dionisije iz Halikarnasa ju je izričito pobijao.',
  link: 'unrelated', conf: 'visoka',
  src: ['Herodot I.94', 'Dionisije iz Halikarnasa, Antiquitates Romanae I.25–30', 'Posth i dr. (2021)', 'Pallottino, Etruscologia']
},
{
  id: 'g034', name: 'Zagrebačka lanena knjiga (Liber Linteus)', local: 'Liber Linteus Zagrabiensis', family: 'ras',
  modern: 'Arheološki muzej u Zagrebu',
  type: 'toponim', root: 'etrusk', cat: 2, country: 'Hrvatska', region: 'Zagreb',
  lat: 45.8150, lon: 15.9819, attested: 'oko 200. p.n.e.; u Zagreb dospela 1867.', period: 'Antika',
  etym: 'Najduži sačuvani etrurski tekst — obredni kalendar od oko 1200 čitljivih reči, ispisan na lanenom platnu koje je kasnije iseckano i upotrebljeno za povijanje egipatske mumije. Platno je u Zagreb dospelo 1867. iz zbirke Mihaila Barića i danas je najvažniji etrurski spomenik van Italije. Za ovu porodicu je bitno da je upravo ovaj tekst, zbog toga što se čuva u slovenskoj zemlji, omiljena meta „slovenskih čitanja" etrurskog (v. g035–g039). Struka ga čita kao liturgijski kalendar sa ponovljenim formulama i datumima, i to čitanje se slaže sa svim ostalim etrurskim tekstovima.',
  link: 'unrelated', conf: 'visoka',
  src: ['Rix, Etruskische Texte (1991)', 'van der Meer, Liber Linteus Zagrabiensis (2007)', 'Arheološki muzej u Zagrebu', 'Bonfante & Bonfante, The Etruscan Language (2002)']
},
{
  id: 'g035', name: 'Pločice iz Pirgija', local: 'Lamine di Pyrgi', family: 'ras',
  modern: 'Santa Severa, Lacij',
  type: 'toponim', root: 'etrusk', cat: 4, country: 'Italija', region: 'Pirgi, luka grada Cere',
  lat: 42.0170, lon: 11.9560, attested: 'oko 500. p.n.e. (nađene 1964)', period: 'Antika',
  etym: 'Tri zlatne pločice sa uporednim tekstom na etrurskom i feničanskom, nađene 1964. u luci Pirgi. To je najbliže dvojezičnom ključu što etrurologija ima, i upravo zato je poučno koliko je i uz njega napredak bio ograničen — tekstovi nisu doslovan prevod nego dve verzije istog posvetnog natpisa. Unos stoji u bazi kao merilo: ovako izgleda stvarni napredak u čitanju nedešifrovanog jezika, spor i vezan za materijalni nalaz. Poređenja radi, „slovenska čitanja" etrurskog obećavaju potpuno razumevanje svih natpisa bez ijednog novog nalaza.',
  link: 'unrelated', conf: 'visoka',
  src: ['Pallottino, Scavi nel santuario etrusco di Pyrgi (1964)', 'Rix, Etruskische Texte (1991)', 'Bonfante & Bonfante, The Etruscan Language (2002)']
},

/* ==================================================================
   D. SLOVENSKA ČITANJA ETRURSKOG — OD VOLANJSKOG DO DANAS
   ================================================================== */
{
  id: 'g036', name: 'Tadeuš Volanjski — slovenska čitanja natpisa', local: 'Tadeusz Wolański', family: 'ras',
  modern: 'poljska antikvarska literatura XIX veka',
  type: 'etnonim', root: 'etrusk', cat: 2, country: 'Poljska', region: 'Velikopoljska, Poznanj',
  lat: 52.4064, lon: 16.9252, attested: '1846–1857. (Wolański, Listy o starożytnościach słowiańskich)', period: 'Moderno doba',
  etym: 'Rodonačelnik cele tradicije. Poljski antikvar Tadeuš Volanjski tvrdio je da se etrurski, ali i kritski, iberski i runski natpisi čitaju kao slovenski, i objavio niz takvih „prevoda". Metod je uvek isti: uzme se natpis, slova se pročitaju po slobodno izabranoj vrednosti, a dobijeni niz glasova podeli se na reči tako da izađe nešto slovensko. Uporedna gramatika je tu tradiciju napustila još u XIX veku, pošto je pokazano da isti postupak nad istim natpisom daje i germanski i keltski rezultat, zavisno od toga šta se traži. Volanjski je ipak ostao trajno prisutan u autohtonističkoj literaturi, gde se navodi kao potisnuti otkrivač, uz priču o papskoj zabrani njegovih knjiga koja nema potvrde u arhivima.',
  link: 'unrelated', conf: 'srednja',
  src: ['Wolański, Listy o starożytnościach słowiańskich (1846–1857)', 'Brückner, o slovenskoj mitologiji i pseudonauci', 'Popowska-Taborska, Wczesne dzieje Słowian (1991)']
},
{
  id: 'g037', name: 'Svetislav Bilbija — Staroevropski jezik i pismo Etruraca', local: 'The Old European Language and Writing of the Etruscans', family: 'ras',
  modern: 'srpska dijaspora u SAD',
  type: 'etnonim', root: 'etrusk', cat: 5, country: 'Sjedinjene Američke Države', region: 'Čikago',
  lat: 41.8781, lon: -87.6298, attested: '1984. (Bilbija, Staroevropski jezik i pismo Etruraca)', period: 'Moderno doba',
  etym: 'Knjiga objavljena u Čikagu 1984, u kojoj se etrurski natpisi čitaju kao srpski i iz toga izvodi da su Etrurci bili Srbi. Uvrštena je zato što je nastala u dijaspori i zato što je preko nje ta teza ušla u širu srpsku javnost osamdesetih godina. Ista knjiga pokazuje i zašto metod ne radi: čitanja koja nudi nisu proverljiva ni na jednom drugom natpisu osim onih koje sama bira, ne objašnjavaju etrursku morfologiju, i ne daju ni jedan jedini nov podatak koji bi se mogao potvrditi iz nekog nezavisnog izvora — a to je jedini test koji dešifrovanje mora da položi.',
  link: 'unrelated', conf: 'srednja',
  src: ['Bilbija, Staroevropski jezik i pismo Etruraca (1984)', 'Rix, Etruskische Texte (1991)', 'Wallace, Zikh Rasna (2008)']
},
{
  id: 'g038', name: 'Radivoje Pešić — Vinčansko pismo', local: 'Vinčansko pismo i drugi gramatološki ogledi', family: 'ras',
  modern: 'srpska autohtonistička literatura',
  type: 'etnonim', root: 'etrusk', cat: 1, country: 'Srbija', region: 'Beograd',
  lat: 44.8125, lon: 20.4612, attested: '1995. (Pešić, Vinčansko pismo)', period: 'Moderno doba',
  etym: 'Pešić je tvrdio da su znaci sa vinčanske keramike najstarije pismo na svetu i da se iz njih razvilo etrursko, a preko njega i sva evropska pisma. Teza povezuje dva nezavisna niza — vinčanske znake i etrursko pismo — preko pet hiljada godina i bez ijednog posrednog spomenika. Arheologija vinčanske znake ne smatra pismom nego skupom simbola i oznaka vlasništva, jer nemaju ni ponovljive nizove ni gramatičku strukturu; etrursko pismo pak ima potpuno poznato poreklo — nastalo je iz grčkog eubejskog alfabeta u VII veku p.n.e., preko Pitekuse i Kime. Reč je, dakle, o dva potpuno rasvetljena pitanja koja se spajaju u treće, izmišljeno.',
  link: 'unrelated', conf: 'srednja',
  src: ['Pešić, Vinčansko pismo (1995)', 'Winn, Pre-writing in Southeastern Europe: The Sign System of the Vinča Culture', 'Bonfante & Bonfante, The Etruscan Language (2002)', 'Chadwick, Linear B and Related Scripts']
},
{
  id: 'g039', name: 'Olga Luković-Pjanović i Jovan I. Deretić', local: 'Srbi... narod najstariji', family: 'ras',
  modern: 'srpska autohtonistička literatura',
  type: 'etnonim', root: 'rasna', cat: 1, country: 'Srbija', region: 'Beograd',
  lat: 44.8176, lon: 20.4569, attested: '1990. (Luković-Pjanović, Srbi... narod najstariji); potonji Deretićevi spisi', period: 'Moderno doba',
  etym: 'Dva najuticajnija naslova savremenog srpskog autohtonizma, u kojima se Etrurci, Tribali, Sarmati, Vinča i Rašani spajaju u jedan neprekinut niz. Postupak je uvek isti i sastoji se iz tri koraka: uzme se sazvučje (Rasna ~ Rašani), pretpostavi da je sazvučje istovetnost, i onda se sve što se o jednom narodu zna pripiše drugom. Ovaj katalog je i sastavljen tako da se svaki takav korak može zasebno proveriti — pa se u ovom slučaju vidi da rasna u etrurskim natpisima znači „narod", da Raška ime dobija tek u XII veku po tvrđavi Ras, i da etrurski nije indoevropski jezik. Nijedna od te tri činjenice nije sporna u nauci, i svaka pojedinačno obara tvrdnju.',
  link: 'unrelated', conf: 'srednja',
  src: ['Luković-Pjanović, Srbi... narod najstariji (1990)', 'Deretić, Serbi — narod i rasa', 'Bandić i Kovačević, o srpskom autohtonizmu', 'Rix, Etruskische Texte (1991)']
},
{
  id: 'g040', name: 'Vinča — Belo Brdo', local: 'Винча — Бело Брдо', family: 'ras',
  modern: '',
  type: 'toponim', root: 'etrusk', cat: 1, country: 'Srbija', region: 'Beograd, desna obala Dunava',
  lat: 44.7550, lon: 20.6150, attested: 'iskopavanja Miloja Vasića od 1908; naselje 5700–4500. p.n.e.', period: 'Antika',
  etym: 'KONTROLNI UNOS — STVARNA ARHEOLOGIJA. Vinčanska kultura je zaista jedna od najznačajnijih neolitskih kultura Evrope, sa naseljima od nekoliko hiljada stanovnika, razvijenom metalurgijom bakra i bogatom simboličkom produkcijom. Ništa od toga nije sporno i ništa od toga ne zahteva natege. Sporno je jedino ono što joj se pridodaje: da su njeni znaci pismo, da su njeni nosioci bili Srbi, i da od nje vodi linija do Etruraca. Između vinčanske kulture i prvih Slovena na Balkanu stoji četiri i po hiljade godina i najmanje šest arheoloških horizonata. Unos stoji u ovoj porodici zato da bi se stvarni nalaz i tvrdnje koje se na njega kaleme mogli videti odvojeno.',
  link: 'unrelated', conf: 'visoka',
  src: ['Vasić, Preistorijska Vinča I–IV (1932–1936)', 'Chapman, The Vinča Culture of South-East Europe', 'Winn, Pre-writing in Southeastern Europe', 'Borić, o hronologiji Vinče']
},

/* ==================================================================
   E. SEMITSKO raʾs „GLAVA, RT"
   ================================================================== */
{
  id: 'g041', name: 'Ras Šamra (Ugarit)', local: 'رأس شمرا / Raʾs Šamra', family: 'ras',
  modern: 'arheološki lokalitet Ugarit',
  type: 'toponim', root: 'ras', cat: 3, country: 'Sirija', region: 'obala kod Latakije',
  lat: 35.6017, lon: 35.7822, attested: 'savremeno arapsko ime lokaliteta; iskopavanja od 1929.', period: 'Moderno doba',
  etym: 'STOŽERNI UNOS SEMITSKOG NIZA. Arapsko raʾs znači „glava", a u geografiji „rt, uzvišenje", i gradi na desetine imena od Atlantika do Persijskog zaliva. Ras Šamra je „rt Šamra", savremeno arapsko ime humke pod kojom je otkriven Ugarit — grad u kome je nađeno najstarije poznato alfabetsko pismo, ugaritski klinasti alfabet iz XIV veka p.n.e. Ta okolnost čini unos dvostruko zanimljivim za ovu bazu: mesto koje se u spiskovima „ras- toponima" navodi kao trag nekog pradavnog naroda zapravo nosi obično arapsko ime dato u novom veku, a njegov stvarni doprinos istoriji pisma nema nikakve veze ni sa Etrurcima ni sa Vinčom.',
  link: 'unrelated', conf: 'visoka',
  src: ['Wehr, A Dictionary of Modern Written Arabic, s.v. raʾs', 'Schaeffer, Ugaritica I–VII', 'Yon, La cité d\u2019Ougarit sur le tell de Ras Shamra (1997)']
},
{
  id: 'g042', name: 'Ras al-Hajma', local: 'رأس الخيمة / Raʾs al-Ḫayma', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 3, country: 'Ujedinjeni Arapski Emirati', region: 'severni emirat, Persijski zaliv',
  lat: 25.7895, lon: 55.9432, attested: 'XVIII vek pod ovim imenom; ranije Julfar', period: 'Novi vek',
  etym: 'Doslovno „rt šatora", jedan od sedam emirata. Ime je novovekovno i zamenilo je starije Džulfar. Uvršten je kao najpoznatiji primer žive, produktivne upotrebe semitskog raʾs u imenovanju obalskih mesta — dakle kao dokaz da je taj izvor imena i danas otvoren i da ne zahteva nikakvo istorijsko objašnjenje mimo arapske geografske terminologije.',
  link: 'unrelated', conf: 'visoka',
  src: ['Wehr, A Dictionary of Modern Written Arabic, s.v. raʾs', 'Gazetteer of the Persian Gulf, Lorimer', 'Potts, The Arabian Gulf in Antiquity']
},
{
  id: 'g043', name: 'Ras Tanura', local: 'رأس تنورة / Raʾs Tannūra', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 3, country: 'Saudijska Arabija', region: 'Istočna pokrajina, Persijski zaliv',
  lat: 26.7000, lon: 50.1667, attested: 'savremeno; naftni terminal od 1939.', period: 'Moderno doba',
  etym: 'Rt i najveći naftni terminal na svetu, sa istim semitskim raʾs. Naveden uz Ras al-Hajmu da bi se video obim pojave: samo na obalama Arabije, Crvenog mora i severne Afrike ima na desetine imena ovog tipa, i sva su geografski opisna. Kada se takva imena bez provere unesu u spisak „svetskih ras- toponima", spisak odmah izgleda impresivno i sasvim je bezvredan — što je i najčešći način na koji se prave karte navodnog pradavnog rasprostiranja.',
  link: 'unrelated', conf: 'visoka',
  src: ['Wehr, A Dictionary of Modern Written Arabic, s.v. raʾs', 'Saudi Geological Survey, gazetteer']
},
{
  id: 'g044', name: 'Ras Dašen', local: 'ራስ ደጀን / Ras Dejen', family: 'ras',
  modern: '',
  type: 'oronim', root: 'ras', cat: 3, country: 'Etiopija', region: 'planine Semjen, Amhara',
  lat: 13.2333, lon: 38.3667, attested: 'savremeno amharsko ime; najviši vrh Etiopije (4550 m)', period: 'Moderno doba',
  etym: 'Najviši vrh Etiopije, sa istim afroazijskim korenom u amharskom ras „glava, poglavar". Geografski ispada iz opsega ove kategorije, ali je uvršten jer se u spiskovima ras- imena redovno javlja kao „dokaz" najšireg mogućeg rasprostiranja. Jedini je oronim u ovoj porodici i, kao vrh, savršeno ilustruje semantiku korena: „glava" u značenju najvišeg mesta, isto kao „rt" u značenju mesta koje se isturilo u more.',
  link: 'unrelated', conf: 'visoka',
  src: ['Leslau, Comparative Dictionary of Geez, s.v. rəʾs', 'Amharic-English Dictionary, s.v. ras', 'Ethiopian Mapping Authority']
},
{
  id: 'g045', name: 'Ras kao titula i rastafarijanstvo', local: 'ራስ ras; Ras Tafari Makonnen', family: 'ras',
  modern: 'etiopska plemićka titula',
  type: 'etnonim', root: 'ras', cat: 3, country: 'Etiopija', region: 'Adis Abeba',
  lat: 9.0300, lon: 38.7400, attested: 'etiopska dvorska titula; Ras Tafari krunisan 1930. kao Hajle Selasije I', period: 'Moderno doba',
  etym: 'Etiopska titula ras „poglavar", od istog korena „glava" — po rangu odmah ispod negusa. Najpoznatiji nosilac bio je Ras Tafari Makonen, potonji car Hajle Selasije I, po čijem je titularnom imenu nastalo rastafarijanstvo. Time isti niz slova koji na Balkanu označava tvrđavu kod Novog Pazara, u Italiji etrurski narod, a na arapskim obalama rt, na Karibima daje ime jednom verskom pokretu XX veka. Četiri značenja, četiri nezavisna porekla, nijedna veza — i to je, u jednom unosu, cela poenta ove porodice.',
  link: 'unrelated', conf: 'visoka',
  src: ['Leslau, Comparative Dictionary of Geez, s.v. rəʾs', 'Barrett, The Rastafarians', 'Encyclopaedia Aethiopica, s.v. ras']
},

/* ==================================================================
   F. OSTALI LAŽNI PRIJATELJI NIZA ras-
   ================================================================== */
{
  id: 'g046', name: 'Râșnov', local: 'Râșnov / Rosenau / Barcarozsnyó', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 2, country: 'Rumunija', region: 'Brašov, Transilvanija',
  lat: 45.5900, lon: 25.4600, attested: '1331. (Rosnou); saska kolonija od XIII veka', period: 'Srednji vek',
  etym: 'LAŽNI PRIJATELJ. Rumunsko Râșnov nastalo je od nemačkog Rosenau „ružna livada", imena saske kolonije u Transilvaniji, i sa korenom ras- nema nikakve veze — rumunski oblik je samo prilagođena nemačka reč. Unos je koristan jer se nalazi u zemlji u kojoj postoje i stvarni srpski toponimi tipa Sârbi (v. c036–c041), pa se na jednoj karti vide dva potpuno različita razloga zbog kojih rumunsko mesto može zvučati poznato.',
  link: 'unrelated', conf: 'visoka',
  src: ['Suciu, Dicționar istoric al localităților din Transilvania', 'Kiss Lajos, Földrajzi nevek etimológiai szótára', 'Drăganu, Românii în veacurile IX–XIV']
},
{
  id: 'g047', name: 'Razgrad', local: 'Разград / Hrazgrad', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 1, country: 'Bugarska', region: 'severoistočna Bugarska, Ludogorje',
  lat: 43.5333, lon: 26.5167, attested: 'osmanski defteri kao Hrazgrad; antički Abritus u blizini', period: 'Novi vek',
  etym: 'LAŽNI PRIJATELJ. Ime se izvodi iz starijeg Hrazgrad, sa slovenskim -grad kao drugim članom, i sa korenom ras- nema veze; početno Ra- je nastalo gubljenjem H-. U blizini leži antički Abritus, poznat po bici 251. godine u kojoj je poginuo car Decije. Unos stoji jer se Razgrad povremeno navodi u spiskovima „raških" imena u Bugarskoj, gde takvog sloja nema — bugarski toponimi izvedeni iz srpskog imena postoje, ali idu preko korena Sârb- (v. b024, b025).',
  link: 'unrelated', conf: 'visoka',
  src: ['Zaimov, Bălgarski geografski imena', 'Čolov, Razgrad — istoričeski očerk', 'osmanski tapu tahrir defteri']
},
{
  id: 'g048', name: 'Rasno', local: 'Расно', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 1, country: 'Bosna i Hercegovina', region: 'Zapadna Hercegovina, Široki Brijeg',
  lat: 43.3500, lon: 17.4000, attested: 'srednjovekovni i osmanski popisi', period: 'Srednji vek',
  etym: 'Hercegovačko selo čije ime po svemu sudeći dolazi od pridevske osnove rasno / rastan, u vezi sa rast i rastinjem, a ne od Rasa ni od bilo kog etnonima. Zanimljivo je samo po tome što je ime formalno najbliže etrurskom Rasna od svih toponima na slovenskom prostoru, pa se u autohtonističkoj literaturi ponekad navodi kao spona. Rastojanje od Etrurije, potpuno odsustvo antičkih potvrda i uobičajena slovenska tvorba sa sufiksom -no čine tu sponu neodrživom.',
  link: 'unrelated', conf: 'niska',
  src: ['Šabanović, Bosanski pašaluk', 'Skok, Etimologijski rječnik III', 'Vego, Naselja bosanske srednjovjekovne države']
},
{
  id: 'g049', name: 'Raščica (Rašica)', local: 'Rašica / Raščica', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 2, country: 'Slovenija', region: 'Dolenjska, Velike Lašče',
  lat: 45.8600, lon: 14.6500, attested: 'XV–XVI vek; rodno mesto Primoža Trubara (1508)', period: 'Novi vek',
  etym: 'Rodno mesto Primoža Trubara, pisca prve slovenačke knjige. Ime je izvedeno od hidronima — potok Rašica — i pripada indoevropskom krugu *ros- „vlaga" (v. g015), kao i Rasina i istarska Raša. Unos je uvršten zato što zaokružuje sliku: isti hidronimski koren daje imena voda i naselja od Slovenije preko Srbije do Litvanije, potpuno nezavisno od tvrđave Ras, i to je najverovatnije objašnjenje za većinu slovenskih toponima na Ras-.',
  link: 'unrelated', conf: 'srednja',
  src: ['Snoj, Etimološki slovar slovenskih zemljepisnih imen', 'Bezlaj, Slovenska vodna imena', 'Rupel, Primož Trubar']
},
{
  id: 'g050', name: 'Rašt (Rasht)', local: 'رشت / Rašt', family: 'ras',
  modern: '',
  type: 'toponim', root: 'ras', cat: 3, country: 'Iran', region: 'pokrajina Gilan, južna obala Kaspijskog mora',
  lat: 37.2808, lon: 49.5832, attested: 'od XIII–XIV veka u persijskim izvorima', period: 'Srednji vek',
  etym: 'LAŽNI PRIJATELJ. Glavni grad iranske pokrajine Gilan; ime je persijsko i sa arapskim raʾs, kao ni sa raškim kompleksom, nema veze. Uvršten je zato što se u spiskovima „ras- imena" javlja kao karika između Balkana i Indije, uz Rasu iz Rigvede (v. g020) — pri čemu su to dva različita jezika, dva različita korena i razlika od dve i po hiljade godina. Iran je uz to zemlja u kojoj ova baza već ima čitav niz lažnih prijatelja porodice SRB — Sarbaz, Sarbiše, Sardašt (v. a016–a020) — svi od persijskog sar „glava, čelo". To je isto značenje kao semitsko raʾs, u drugom jeziku i sa drugim glasovima: dva nezavisna korena za „glavu" koji svaki za sebe grade stotine imena mesta.',
  link: 'unrelated', conf: 'visoka',
  src: ['Dehkhoda, Loghatnameh, s.v. رشت', 'Encyclopaedia Iranica, s.v. Rašt', 'Minorsky, Ḥudūd al-ʿālam']
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */
{
  id: 'g051', name: 'Ráctöttös', local: 'Ráctöttös / Hercegtöttös; nem. Tiedisch, hrv. Titoš', modern: 'Töttös',
  type: 'toponim', family: 'ras', root: 'rac', cat: 1, country: 'Mađarska', region: 'županija Baranja, kraj Mohača',
  lat: 45.9148, lon: 18.5429, attested: '1289. (Tuteus), 1302. (Thutheus), 1328. (Theuteus); determinativ Rác- iz novog veka, uklonjen 1933.', period: 'Srednji vek',
  etym: 'Obrazac BRISANJA determinativa Rác-, dopuna unosima g008–g010. Osnova Töttös je srednjovekovna (1289. Tuteus) i sa Srbima nema veze; determinativ Rác- „srpski” dodat je tek pošto su u osmansko i poosmansko doba selo naselili Srbi, radi razlikovanja od drugih mesta istog imena. Između dva rata mađarska uprava takve odredbe sistematski uklanja: Ráctöttös postaje Hercegtöttös (1933–1950), pa samo Töttös, a u istoj županiji Rácpetre → Újpetre (1933), Ráckozár → Egyházaskozár (1934), Rácmecske → Erdősmecske (1934), Rácgörcsöny → Cselegörcsöny (1932). Posledica za metod: današnja karta Mađarske sadrži znatno manje Rác- imena nego karta iz 1900, pa se ovaj sloj mora tražiti u istorijskim imenicima mesta. Link direct važi samo za determinativ.',
  link: 'direct', conf: 'visoka',
  src: ['Kiss Lajos, Földrajzi nevek etimológiai szótára', 'Györffy, Az Árpád-kori Magyarország történeti földrajza I (Baranya)', 'Magyarország helységnévtára (istorijska izdanja)']
},
{
  id: 'g052', name: 'Curia Raetorum / Raetia Curiensis', local: 'Curia (Raetorum); Churrätien / Churwalchen', modern: 'Chur (Kur)',
  type: 'toponim', family: 'ras', root: 'ret', cat: 4, country: 'Švajcarska', region: 'kanton Graubinden, gornja dolina Rajne',
  lat: 46.8500, lon: 9.5333, attested: 'III vek (Curia u Itinerarium Antonini i na Tabula Peutingeriana); Raetia Curiensis u ranom srednjem veku', period: 'Kasna antika',
  etym: 'Dopuna unosu g029: mesto na kome je ime Raetia najduže ostalo u živoj upravnoj upotrebi. Posle Dioklecijanove podele Curia postaje središte provincije Raetia prima, a u ranom srednjem veku biskupija i grofovija nose ime Raetia Curiensis (nem. Churrätien); iz istog jezgra potiče i moderni naziv retoromanskog jezika. Sam toponim Curia nije retski po korenu — obično se tumači kao keltski ili latinski — pa unos beleži horonimski, ne etimološki kontinuitet. Poučno je i šta se tu zapravo održalo: ne retski jezik (zamenjen latinskim, iz koga je nastao retoromanski), nego samo ime. Sa raškim kompleksom nema dodira; link unrelated.',
  link: 'unrelated', conf: 'visoka',
  src: ['Historisches Lexikon der Schweiz, s.v. Chur; s.v. Churrätien', 'Rix, Rätisch und Etruskisch (1998)', 'Schumacher, Die rätischen Inschriften (²2004)']
},
{
  id: 'g053', name: 'Rusaddir (Melilja)', local: 'pun. RŠʾDR; Ῥυσσάδειρον; Rhysaddir / Rusadder', modern: 'Melilla',
  type: 'toponim', family: 'ras', root: 'ras', cat: 4, country: 'Španija', region: 'Melilja, rt Tres Forcas (severna Afrika)',
  lat: 35.2940, lon: -2.9330, attested: 'I vek n.e. (Plinije, Naturalis historia V.18: Rhysaddir oppidum et portus); punski novac sa legendom RŠʾDR (II–I vek p.n.e.)', period: 'Antika',
  etym: 'NAJSTARIJI SLOJ SEMITSKOG raʾs U BAZI — punski, hiljadu godina pre arapskih Ras-imena (g041–g044). Punsko rš ʾdr znači „moćni / visoki rt”, po rtu Tres Forcas; rš je feničko-punski oblik iste zapadnosemitske reči „glava, rt” koja u arapskom glasi raʾs, a u hebrejskom rōš. Isti prvi član imaju i druga punska primorska imena severne Afrike (Rusicade, Rusguniae, Rusazus), pa niz Rus- na afričkoj obali nije ni „ruski” ni „raški”, nego prosto „rt”. Unos je uvršten zato što latinska i grčka grafija sa -u-/-y- čini ovaj sloj nevidljivim onome ko traži samo „ras-”, a istovremeno proizvodi lažne pogotke za Rus-. Link unrelated.',
  link: 'unrelated', conf: 'visoka',
  src: ['Plinius, Naturalis historia V.18', 'Lipiński, Itineraria Phoenicia (Orientalia Lovaniensia Analecta 127, 2004)', 'Krahmalkov, Phoenician-Punic Dictionary (2000), s.v. rʾš']
},
{
  id: 'g054', name: 'Rēš-ʿAynā / Resaina (Ras al-Ajn)', local: 'akad. Rēš-ina; sir. ܪܝܫ ܥܝܢܐ; Ῥέσαινα; رأس العين', modern: 'Ras al-Ajn (kurd. Serê Kaniyê)',
  type: 'toponim', family: 'ras', root: 'ras', cat: 3, country: 'Sirija', region: 'gubernija Al-Hasaka, izvorište Habura',
  lat: 36.8503, lon: 40.0706, attested: 'oko 900. p.n.e. (Rēš-ina u asirskim analima Adad-nirarija II, 911–891); II vek n.e. kod Ptolemeja; rimska Resaina', period: 'Antika',
  etym: 'Semitsko raʾs / rēš u značenju „glava izvora”, a ne „rt” — i sa neprekinutom potvrdom od skoro tri hiljade godina. Asirsko Rēš-ina, sirijsko Rēš ʿAynā i arapsko Raʾs al-ʿAyn znače isto: „vrelo, glava izvora”, po snažnim kraškim izvorima Habura; kurdsko Serê Kaniyê je doslovan prevod. Rimska kolonija Resaina (pod Septimijem Severom) i vizantijski Teodosiopolj samo su prekrili domaće ime, koje se vratilo. Za bazu je unos koristan na dva načina: pokazuje da semitski niz ras-/reš- nije vezan za more, i daje primer stvarnog kontinuiteta toponima kroz pet jezika — merilo prema kome se vidi koliko je tvrdnja o vezi Rasna—Ras—Raška bez ikakve potvrde. Link unrelated.',
  link: 'unrelated', conf: 'visoka',
  src: ['Bonatz (ur.), The Archaeology of Political Spaces: The Upper Mesopotamian Piedmont in the Second Millennium BCE (2014)', 'Encyclopaedia of Islam², s.v. Raʾs al-ʿAyn', 'Ptolemej, Geographia V (Mesopotamija)']
},
{
  id: 'g055', name: 'Ros (Рось, Ръсь)', local: 'Рось; stariji oblik Ръсь, Рси', modern: '',
  type: 'hidronim', family: 'ras', root: 'rosa', cat: 2, country: 'Ukrajina', region: 'desna pritoka Dnjepra, Kijevska i Čerkaska oblast (Porosje)',
  lat: 49.6364, lon: 31.6361, attested: '1031–1032. (Povest minulih leta, pod 6539–6540: Jaroslav naseljava zarobljenike i podiže gradove „po Rsi”)', period: 'Srednji vek',
  etym: 'Dvostruki kontrolni primer. Prvo, prema raškom kompleksu: sličnost Ros / Ras je prividna, jer je najstariji oblik reke Ръсь (gen. Рси), sa poluglasom, a ne sa o ili a. Drugo, prema popularnoj tezi da je od ove reke nastalo ime Rus (Ribakov): ona pada na istom mestu, jer se redukovano ъ u Ръсь ne može svesti na dugo ū u Русь, a letopis žitelje Porosja zove Poršani, ne Rusi. Poreklo samog hidronima ostaje nejasno; Trubačov ga ne rešava, a veza sa ie. *ros- „rosa, vlaga” (g015) je moguća, ali upravo zbog poluglasa nije dokazana. Zato je unos u ovoj porodici zaveden pod korenom rosa- uz ogradu, sa linkom unrelated prema Raškoj.',
  link: 'unrelated', conf: 'visoka',
  src: ['Povest vremennyh let, s.a. 6539–6540 (1031–1032)', 'Trubačev, Nazvanija rek Pravoberežnoj Ukrainy (1968)', 'Fasmer, Etimologičeskij slovar russkogo jazyka, s.v. Рось']
}

);
