/* DOPUNA POLOVICI SRB: SUEB-/SUAV- KONTROLNA GRUPA I LEKSIČKA RODBINA *sьrbъ
 *
 * Ovaj fajl odgovara na jedno konkretno pitanje: koje još oblike ime Srb ima
 * po VAŽEĆOJ lingvistici, i koji se oblici tome samo pripisuju.
 *
 * Tri bloka, tri različite vrednosti polja `link`:
 *
 *   A. SUEBI / SUAVI (link: unrelated, mestimično disputed)
 *      Germanska plemenska skupina čije se ime redovno izjednačava sa srpskim.
 *      Izjednačenje NE PROLAZI: germansko *swēbaz < ie. *swe- „svoj" nema
 *      nikakav izvor za /r/ koje je u *sьrbъ deo korena. Ono što jeste stvarno
 *      jeste (1) semantička paralela — oba imena verovatno znače „naši, rod" —
 *      i (2) geografski dodir na Saali, gde Švapska marka (Suavia) leži tačno
 *      preko reke od srpskih župa. Zato blok ulazi u bazu: kao kontrolna grupa
 *      koja pokazuje kako se paralela u značenju brka sa srodstvom u obliku.
 *
 *   B. LEKSIČKA RODBINA *sьrbъ (link: probable / disputed)
 *      Reči koje su STVARNO u rodu sa etnonimom po Fasmeru, Šuster-Ševcu,
 *      Popovskoj-Taborskoj i Slavskom: *pasъrbъ „pastorak", ukr.
 *      prisérbiti sja „pridružiti se", *sębrъ „sebar", srbati „srkati".
 *      Ovde su i konkurentske etimologije (iranska, hidronimska) kao spor.
 *
 *   C. POTVRĐENE SREDNJOVEKOVNE GRAFIJE (link: direct)
 *      Oblici iz izvora koje pretraga po „srb" ne hvata: Zribia, Ciervisti,
 *      Suurbi, Surpe, Sorabiet, Serbulia, Swrbjn.
 *
 *   D. NOVOVEKOVNA UČENA RECEPCIJA IMENA (link: direct / disputed / unrelated)
 *      Sloj između srednjovekovnih izvora i moderne slavistike: nemačke i
 *      šleske hronike XVI veka i vitenberška disputacija „De Serbis" iz 1675,
 *      prva monografska obrada Lužičkih Srba. Tu se ime prvi put ispituje
 *      kao naučno pitanje — i tu nastaju dve zablude koje traju do danas
 *      (Vendi = Vandali, Daleminci = Dalmatinci), ali i njihova prva kritika.
 *
 *   E. DOSIJE „SUAVI" (link: unrelated)
 *      Građa na kojoj počiva najozbiljniji oblik izjednačenja Suebi = Srbi =
 *      Sclavi: Prokopijeva rečenica o Suavima „koji nisu franački podanici",
 *      Zeussova strana 589 na koju se ona redovno naslanja, starovisokonemački
 *      oblik Suâbo kao kontrola za glasovni zakon, i sam argument iz odsustva
 *      („gde Suevi nestanu, javljaju se Slavi"). Blok postoji zato što se ta
 *      građa daje proveriti do zapisa u rukopisu — i tu se i rešava.
 *
 * Sve je u porodici SRB, po već ustaljenom pravilu ove baze: porodica kaže
 * koji se korpus ispituje, a `link` kaže kako je ispitivanje ispalo.
 */
window.HIDROTOP = window.HIDROTOP || { places: [] };
window.HIDROTOP.places.push(

/* ==================================================================
   A. SUEB- / SUAV- — GERMANSKI KOREN *swe- „SVOJ"
   ================================================================== */
{
  id: 'e001', name: 'Suebi (Suebi / Suevi)', local: 'Suebi, Suevi, Σουῆβοι', family: 'srb',
  modern: 'Polablje i srednja Nemačka',
  type: 'etnonim', root: 'sueb', cat: 2, country: 'Nemačka', region: 'porečje Labe, Germania Magna',
  lat: 52.2000, lon: 11.8000, attested: '58. p.n.e. (Cezar, De bello Gallico I.51); 98. n.e. (Tacit, Germania 38)', period: 'Antika',
  etym: 'STOŽERNI UNOS KONTROLNE GRUPE. Suebi su najveća germanska plemenska skupina antike; Tacit pod tim imenom obuhvata sve labske i istočnogermanske narode južno od Baltika, koji se zato kod njega zove Mare Suebicum. Etimologija je danas u struci nesporna: pragermansko *swēbaz, uz pridev *swēsa- „svoj, sopstveni", iz indoevropskog *swe- (povratna zamenica), dakle „oni koji su svoga roda". ZAŠTO OVO NIJE SRPSKO IME: izjednačenje Suebi = Srbi ne pada na značenju nego na glasovima. U *sьrbъ je /r/ deo korena i javlja se u SVIM potvrdama bez izuzetka, od Fredegarovih Surba 631. do današnjeg Srbin. U germanskom *swēb- /r/ nema, niti postoji ijedan glasovni zakon koji bi ga tu proizveo — ni germanski, ni slovenski, ni pozajmljenički. Podudarnost je u semantičkom polju („naši, rod"), a to je tipološka paralela kakvih u indoevropskim etnonimima ima na desetine (upor. Alamanni „svi ljudi", Venedi < *wen- „srodstvo"), a ne dokaz srodstva. Suebi su govorili germanski, što potvrđuju sva njihova lična imena i švapski dijalekt kao njihov neposredni potomak.',
  link: 'unrelated', conf: 'visoka',
  src: ['Cezar, De bello Gallico I.51, IV.1–3', 'Tacit, Germania 38–45', 'Strabon VII.1.3', 'Rübekeil, Suebica: Völkernamen und Ethnos (1992)', 'Reallexikon der Germanischen Altertumskunde, s.v. Sueben', 'Schuster-Šewc, Zur Geschichte und Etymologie des ethnischen Namens Sorb/Serb/Sarb/Srb (1985)']
},
{
  id: 'e002', name: 'Suebi kod Ariovista (Cezar, 58. p.n.e.)', local: 'Suebi Ariovisti', family: 'srb',
  modern: 'Gornja Rajna, Alzas',
  type: 'etnonim', root: 'sueb', cat: 4, country: 'Francuska / Nemačka', region: 'Gornja Rajna, Vogezi',
  lat: 48.0000, lon: 7.5000, attested: '58. p.n.e. (Cezar, De bello Gallico I.31–54)', period: 'Antika',
  etym: 'Prvi pomen Sueba uopšte. Ariovist prelazi Rajnu sa suebskom vojskom, Cezar ga tuče u Alzasu i time zaustavlja germansko naseljavanje Galije za skoro pola veka. Za ovu bazu unos vredi kao datum: ime Suebi zapisano je 58. p.n.e., skoro sedam vekova pre prvog pomena bilo kog slovenskog imena, i to na Rajni, hiljadu kilometara od Saale gde će 631. biti zabeleženi Surbi. Nijedan izvor u tih sedam vekova ne dovodi ta dva imena u vezu — vezu prvi prave humanisti XVI veka, na osnovu golog sazvučja.',
  link: 'unrelated', conf: 'visoka',
  src: ['Cezar, De bello Gallico I.31–54', 'Dion Kasije XXXVIII.34–50', 'Wolfram, Die Germanen (1995)']
},
{
  id: 'e003', name: 'Mare Suebicum (Suebsko more)', local: 'Mare Suebicum', family: 'srb',
  modern: 'Baltičko more',
  type: 'hidronim', root: 'sueb', cat: 2, country: 'Baltičko more', region: 'južni i istočni Baltik',
  lat: 55.5000, lon: 15.0000, attested: '98. n.e. (Tacit, Germania 45: mare Suebicum)', period: 'Antika',
  etym: 'Tacitovo ime za Baltik, po Suebima na njegovoj južnoj obali. Jedini hidronim u suebskom bloku i zato metodološki koristan: pokazuje da je ime Suebi u antici bilo dovoljno krupno da imenuje more, a ipak nije ostavilo nijedno naselje sa korenom sueb- na slovenskom prostoru. Poređenje sa korenom srb-, koji nikada nije imenovao more ali je dao stotine sela od Lužice do Kosova, ilustruje razliku između imena velikog saveza i imena naroda koji ostaje na terenu.',
  link: 'unrelated', conf: 'visoka',
  src: ['Tacit, Germania 45', 'Plinije Stariji, Naturalis Historia IV.94–97', 'Reallexikon der Germanischen Altertumskunde, s.v. Mare Suebicum']
},
{
  id: 'e004', name: 'Suebia / Schwaben (Švapska)', local: 'Suebia, Suevia, Schwaben', family: 'srb',
  modern: 'Švapska (Bádenska-Virtemberška i Bavarska Švapska)',
  type: 'horonim', root: 'sueb', cat: 2, country: 'Nemačka', region: 'jugozapadna Nemačka, gornji tok Nekara i Dunava',
  lat: 48.5000, lon: 9.2000, attested: 'od V veka (Notitia Galliarum, Alamannia/Suebia); vojvodstvo od 915.', period: 'Kasna antika',
  etym: 'Jedini veliki toponimski trag suebskog imena u Evropi: oblast, potom vojvodstvo, danas pokrajinsko ime i naziv dijalekta. Kroz njega se vidi kako izgleda stvarni razvoj sueb- > Schwab-: pragermansko *swēbaz > starovisokonemački Swāb- > Schwabe, sa redovnim zapadnogermanskim promenama i bez traga od /r/. Upravo taj niz je dokaz protiv izjednačenja sa srpskim imenom — poznat nam je svaki korak, i ni na jednom se ne pojavljuje suglasnik koji bi vodio ka Srb-.',
  link: 'unrelated', conf: 'visoka',
  src: ['Notitia Galliarum', 'Reallexikon der Germanischen Altertumskunde, s.v. Schwaben', 'Kluge, Etymologisches Wörterbuch der deutschen Sprache, s.v. Schwabe']
},
{
  id: 'e005', name: 'Suavi / Suaevi — zapadnogermanski glasovni pomak', local: 'Suavi, Suaevi, Σούαβοι', family: 'srb',
  modern: 'Panonija Savija / Suavija',
  type: 'horonim', root: 'suav', cat: 2, country: 'Hrvatska / Mađarska', region: 'Panonija Savija, sedište Siscija',
  lat: 45.4870, lon: 16.3780, attested: 'oko 300–600. (Suaevi, Suavi, Σούαβοι kod Prokopija i Jordanesa)', period: 'Kasna antika',
  etym: 'NAJVAŽNIJI UNOS BLOKA. Između 300. i 600. godine zapadnogermanski glasovni pomak menja Suebi u Suavi / Suaevi, a Prokopije i Jordanes ih grčki pišu Σούαβοι. U isto stoleće pada i prvi pomen Slovena kao Sclavi / Σκλαβηνοί, koje zapadni Sloveni sami izgovaraju Słowianin / „Suavianin". Tako u istim vekovima i u istim kancelarijama postoje dva slična latinska niza — Suavi (Suebi, Germani) i Sclavi (Sloveni) — i njihovo brkanje je pravi, dokumentovan izvor cele zabune, mnogo pre nego bilo kakvo etimološko srodstvo. Jakob Grim je na tu sličnost izričito ukazao. Zabuni pomaže i to što se panonska provincija Savia u rukopisima piše i Suavia, iako joj ime dolazi od reke Save i sa Suebima nema veze.',
  link: 'disputed', conf: 'srednja',
  src: ['Prokopije, De bello Gothico', 'Jordanes, Getica', 'Grimm, Geschichte der deutschen Sprache (1848)', 'Rübekeil, Suebica (1992)', 'Mócsy, Pannonia and Upper Moesia (1974)']
},
{
  id: 'e006', name: 'Schwabengau (Suavia, Suevon)', local: 'pagus Suavia, Suebengau', family: 'srb',
  modern: 'istočno podnožje Harca, Saksonija-Anhalt',
  type: 'horonim', root: 'suav', cat: 2, country: 'Nemačka', region: 'između Bode i Saale, Aškersleben–Balenštet',
  lat: 51.7550, lon: 11.4600, attested: '934. (povelja Henrika I: pagus Suevia); X–XI vek', period: 'Rani srednji vek',
  etym: 'GEOGRAFSKO JEZGRO ZABUNE. Švapska župa leži oko sedamsto kilometara severno od Švapske, na istočnom obodu Harca, i završava se na Saali. Preko Saale, neposredno istočno, počinje slovenska župa Serimunt sa Cerbstom. Znači: ime izvedeno od Sueba i ime izvedeno od Srba stoje na dve obale iste reke, u istim otonskim poveljama, često na istoj strani pergamenta. Ništa lakše nego zaključiti da je reč o jednom imenu. Nemačka istoriografija ime župe objašnjava dvojako — kao ostatak labskih Sueba iz Tacitovog vremena, ili kao franačko naseljavanje Švaba pod Sigibertom I u VI veku — ali nijedno objašnjenje ne prelazi na slovensku stranu reke. Naziv Nordschwabengau, koji se često citira, nije potvrđen ni u jednom izvoru.',
  link: 'unrelated', conf: 'visoka',
  src: ['Povelja Henrika I, 934 (pagus Suevia)', 'Widukind Korvejski, Res gestae Saxonicae', 'Atlas des Saale- und mittleren Elbegebietes', 'Reallexikon der Germanischen Altertumskunde, s.v. Schwabengau']
},
{
  id: 'e007', name: 'Nordschwaben (Norsavi, Nordosquavi)', local: 'Norsavi, Nordosquavi, Suavi Transbadani', family: 'srb',
  modern: 'Severni Švabi u Saksoniji',
  type: 'etnonim', root: 'suav', cat: 2, country: 'Nemačka', region: 'južno od Bode, Istočna Saksonija',
  lat: 51.8300, lon: 11.3000, attested: '568. (Grgur iz Tura: Suavos et alias gentes); Anali iz Meca 748; Fuldski anali 852.', period: 'Rani srednji vek',
  etym: 'Narod po kome je Švapska župa dobila ime. Grgur iz Tura beleži da su Franci 568. u prostor koji su Sasi napustili odlazeći sa Langobardima u Italiju naselili Suavos et alias gentes; Vidukind ih zove Suavi Transbadani, Švabi preko Bode, i dodaje da imaju drugačije zakone od ostalih Sasa. Za ovu bazu unos je važan zbog jedne pojedinosti: Severni Švabi su živeli u neposrednom susedstvu Srba na Saali kroz čitav rani srednji vek, dva i po veka, i nijedan franački pisac ih nikada ne pomeša. Fredegar razlikuje Surbe, Ajnhard razlikuje Sorabe, otonske povelje razlikuju Švapsku župu od Serimunta. Savremenici su, dakle, savršeno jasno videli da su to dva naroda; izjednačenje je posao potonjih vekova.',
  link: 'unrelated', conf: 'srednja',
  src: ['Grgur iz Tura, Historia Francorum IV–V', 'Pavle Đakon, Historia Langobardorum II.6 („Suavos aliasque gentes in locis de quibus idem Saxones exierant posuerunt")', 'Widukind Korvejski, Res gestae Saxonicae', 'Annales Mettenses a. 748', 'Annales Fuldenses a. 852']
},
{
  id: 'e008', name: 'Serimunt (župa uz Cerbst)', local: 'pagus Serimunt', family: 'srb',
  modern: 'Anhalt, između Saale, Mulde i Labe',
  type: 'horonim', root: 'serb', cat: 2, country: 'Nemačka', region: 'Saksonija-Anhalt, istočno od Schwabengaua',
  lat: 51.9000, lon: 12.1000, attested: 'X–XI vek (otonske i salijske povelje)', period: 'Rani srednji vek',
  etym: 'Slovenska župa istočno od Švapske, u kojoj leži Cerbst — mesto koje se u otonskim poveljama javlja kao Ciervisti, Zerbisti i Kirvisti, i koje Nidere uzima kao trag srpske oblasti između Magdeburga i Lužice (v. c003, e033). Dve župe zajedno postaju jezgro potonje kneževine Anhalt. UPOZORENJE: samo ime Serimunt nema opšteprihvaćenu etimologiju i ne treba ga bez ograde izvoditi iz korena srb-, uprkos početnom ser-. Unos stoji zbog položaja, ne zbog imena: on je istočna obala one iste Saale čija je zapadna obala Suavia, i time konkretno mesto na karti gde su se germanski i slovenski imenski sloj vekovima dodirivali, a da se nisu pomešali.',
  link: 'disputed', conf: 'srednja',
  src: ['Otonske povelje, Regesta Imperii III', 'Niederle, Slovanské starožitnosti', 'Atlas des Saale- und mittleren Elbegebietes', 'Herrmann, Die Slawen in Deutschland (1985)']
},
{
  id: 'e009', name: 'Kraljevina Sueba u Galeciji (409–585)', local: 'Regnum Suevorum', family: 'srb',
  modern: 'Galicija i severni Portugal',
  type: 'horonim', root: 'suev', cat: 4, country: 'Španija / Portugal', region: 'Galecija, prestonica Braкara Augusta',
  lat: 41.5454, lon: -8.4265, attested: '409. (Hidacije, Chronicon); kraljevstvo do 585.', period: 'Kasna antika',
  etym: 'Suebi koji su 409. prešli u Hispaniju osnovali su u Galeciji kraljevstvo koje traje 176 godina, do vizigotskog osvajanja 585. To je najduže samostalno germansko kraljevstvo na Zapadu i jedino mesto gde je suebsko ime postalo državno. Za bazu je bitno šta je od njega ostalo u imenima: nekoliko toponima u Galiciji, i ni jedan jedini oblik koji bi ličio na srb-. Da su Suebi i Srbi jedno ime, galicijski toponimski sloj bi to morao pokazati, jer je nastao upravo u vekovima kada se u Polablju formira srpsko ime.',
  link: 'unrelated', conf: 'visoka',
  src: ['Hidacije, Chronicon', 'Isidor Seviljski, Historia Suevorum', 'Thompson, Romans and Barbarians (1982)', 'Díaz Martínez, El reino suevo (2011)']
},
{
  id: 'e010', name: 'Suevos (galicijski toponimi)', local: 'Suevos', family: 'srb',
  modern: 'parohije Suevos u pokrajini A Korunja',
  type: 'toponim', root: 'suev', cat: 4, country: 'Španija', region: 'Galicija, A Korunja (Arteiho, Serseda)',
  lat: 43.3050, lon: -8.5100, attested: 'srednjovekovni galicijski katastri; više parohija istog imena', period: 'Srednji vek',
  etym: 'Nekoliko galicijskih parohija nosi ime Suevos, izvedeno od Sueba naseljenih u Galeciji posle 409. To je čist slučaj etnonimskog toponima: mesto imenovano po narodu koji je tu živeo, isti tvorbeni obrazac kao Srbovac ili Srbjani, samo u galicijsko-romanskom ruhu. Metodološka vrednost unosa je u poređenju: oblik je Suevos, ne Servos ni Sarbos, iako je galicijski romanski jezik u kome bi svako /r/ iz osnove bilo uredno sačuvano. Toponimija Galicije, dakle, nezavisno potvrđuje da u suebskom imenu /r/ nikada nije ni bilo.',
  link: 'unrelated', conf: 'srednja',
  src: ['Nomenclátor de Galicia', 'Piel, Nomes de „possessores" latino-cristãos na toponímia asturo-galego-portuguesa', 'Díaz Martínez, El reino suevo (2011)']
},
{
  id: 'e011', name: 'Sierra del Sueve', local: 'Sierra del Sueve, Picu Pienzu', family: 'srb',
  modern: 'Asturija, obalni venac iznad Kolunge',
  type: 'oronim', root: 'suev', cat: 4, country: 'Španija', region: 'istočna Asturija, Kolunga–Parses',
  lat: 43.4222, lon: -5.2044, attested: 'srednjovekovni asturijski dokumenti; oblik Sueve', period: 'Srednji vek',
  etym: 'Obalni venac u Asturiji čije se ime obično dovodi u vezu sa Suebima naseljenim u severozapadnoj Hispaniji, mada postoje i predromanska tumačenja bez etničkog sadržaja. Uzet je u bazu kao jedini oronim suebskog bloka i kao primer kako izgleda umerena, otvorena atribucija: veza je moguća, nije dokazana, i niko od nje ne pravi teoriju o poreklu naroda. Isti standard opreza trebalo bi primeniti i na sazvučja sa korenom srb-.',
  link: 'unrelated', conf: 'niska',
  src: ['Diccionario xeográficu d\u2019Asturies', 'García Arias, Toponimia asturiana', 'Díaz Martínez, El reino suevo (2011)']
},
{
  id: 'e012', name: 'Suebi u Panoniji (Hunimundovi Suavi)', local: 'Suavi Pannoniae, antiqui barbari', family: 'srb',
  modern: 'srednje Podunavlje',
  type: 'etnonim', root: 'suav', cat: 2, country: 'Slovačka / Mađarska / Austrija', region: 'srednji Dunav, severno od Karnuntuma',
  lat: 48.1000, lon: 17.1000, attested: 'V–VI vek (Jordanes, Getica; Prokopije; ostrogotsko zakonodavstvo)', period: 'Kasna antika',
  etym: 'Panonski Suebi pod Hunimundom, koje ostrogotsko pravo izdvaja kao antiqui barbari sa pravom braka sa provincijalcima. Njihova sudbina je za ovu bazu poučna: posle 540. potpadaju pod Justinijana, deo se stapa sa Langobardima i sa njima 568. odlazi u Italiju, a u prostoru koji napuštaju u narednim decenijama prevlađuju slovenski govori. To je pravi odnos Sueba i Slovena u Podunavlju — smena, ne kontinuitet i ne isti narod pod dva imena. Sloveni ulaze u zemlju iz koje su Suebi otišli, i preuzimaju od njih ponešto od imena mesta, ali ne i ime naroda.',
  link: 'unrelated', conf: 'srednja',
  src: ['Jordanes, Getica 273–274', 'Prokopije, De bello Gothico', 'Edictum Theodorici', 'Pohl, Die Awaren (1988)']
},
{
  id: 'e013', name: 'Semnones (Σεμνόνες)', local: 'Semnones, *Sebnō', family: 'srb',
  modern: 'Brandenburg, međurečje Labe i Odre',
  type: 'etnonim', root: 'semnon', cat: 2, country: 'Nemačka', region: 'Brandenburg, Havelland',
  lat: 52.4000, lon: 13.0000, attested: '98. n.e. (Tacit, Germania 39: vetustissimos nobilissimosque Sueborum)', period: 'Antika',
  etym: 'Najstariji i najuglednji deo Sueba po Tacitu, sa svetim gajem u kome se držao savez plemena. Ime se rekonstruiše kao *Sebnō, iz ie. *swe-bh(o)-n „oni koji pripadaju onima svoga roda" — dakle isti koren kao Suebi, samo sa drugim sufiksom. Unos je u bazi zbog jednog razloga: Semnoni su živeli tačno tamo gde će nekoliko vekova kasnije biti slovenski Havelani i Stodorani, i to je drugo mesto gde se germanski i slovenski sloj geografski poklapaju bez ikakve jezičke veze. Arheološki kontinuitet naselja postoji; jezički ne postoji.',
  link: 'unrelated', conf: 'srednja',
  src: ['Tacit, Germania 39', 'Kasije Dion LXXVII.20', 'Rübekeil, Suebica (1992)', 'Herrmann, Die Slawen in Deutschland (1985)']
},
{
  id: 'e014', name: 'Suiones / Svíþjóð (Šveđani)', local: 'Suiones, Svíþjóð, Sverige', family: 'srb',
  modern: 'Švedska',
  type: 'etnonim', root: 'suion', cat: 2, country: 'Švedska', region: 'Svealand, Upsala',
  lat: 59.8586, lon: 17.6389, attested: '98. n.e. (Tacit, Germania 44: Suionum civitates)', period: 'Antika',
  etym: 'Treći izdanak istog germanskog korena *swe- „svoj": Tacitovi Suiones, staronordijski Svíar, zemlja Svíþjóð, danas Sverige i Švedska. Uključen zato što zaokružuje porodicu — Suebi, Semnoni i Suioni su tri različita naroda iz jednog korena, i sva tri su nesporno germanska. Ime Švedska u srpski dolazi preko nemačkog Schweden i nema veze ni sa Suebima ni sa Srbima, iako se u popularnim tekstovima i taj niz povremeno navodi kao „varijanta".',
  link: 'unrelated', conf: 'visoka',
  src: ['Tacit, Germania 44', 'Jordanes, Getica 21 (Suehans)', 'Hellquist, Svensk etymologisk ordbok, s.v. svensk', 'Rübekeil, Suebica (1992)']
},
{
  id: 'e015', name: 'Vibije Sekvester: Albis... Suevos a Cerveciis dividit', local: 'Cervetii, Cervecii, Servetii', family: 'srb',
  modern: 'srednja Laba kod Magdeburga',
  type: 'etnonim', root: 'cervet', cat: 2, country: 'Nemačka', region: 'srednji tok Labe',
  lat: 52.1205, lon: 11.6276, attested: 'IV–V vek (Vibius Sequester, De fluminibus: „Albis Germaniae Suevos a Cerveciis dividit")', period: 'Kasna antika',
  etym: 'Jedina antička rečenica u kojoj Suebi i nešto što liči na Srbe stoje jedno pored drugog: Laba u Germaniji deli Sueve od Cerveka. Deo istraživača, počev od Hovorta, u Cervetiis vidi Srbe, i to bi bio njihov najstariji pomen. Rukopisni aparat treba navesti tačno, jer se često prepričava pogrešno u oba smera. Oberlinovo izdanje iz 1778. u tekstu štampa Cheruscis, ali u belešci samo popisuje šta rukopisi stvarno imaju: cod. Rev. Cervetiis, cod. Paris. I Cervetiis, cod. Paris. II Servitiis, starije izdanje Cerveciis. NIJEDAN rukopis, dakle, ne nosi Cherusci — to je konjektura (pripisuje se Simleru) koja je preko tog izdanja ušla u kasniju literaturu. Ali ista beleška kaže i drugo: gde izdanja štampaju Suevos, rukopisi imaju Suedos, a završne reči mergitur in oceanum u tri rukopisa uopšte ne stoje. U rečenici su, prema tome, OBA imena uspostavljena uredničkom rukom, i zato ona ne može nositi ni tezu o Srbima ni tezu o Suebima. Presudno je uz to i ono što rečenica kaže i pod najpovoljnijim čitanjem: ako su Cerveci Srbi, ona ih od Sueba RAZLIKUJE i deli rekom — dakle argument je protiv izjednačenja, a ne za njega.',
  link: 'disputed', conf: 'niska',
  src: ['Vibius Sequester, De fluminibus fontibus lacubus (ed. Riese)', 'Oberlin, Vibii Sequestris De fluminibus (1778), aparat uz odrednicu Albis', 'digilibLT, Vibius Sequester (elektronsko izdanje)', 'Howorth, The Spread of the Slaves (1878)', 'Niederle, Slovanské starožitnosti', 'Schuster-Šewc (1985)']
},
{
  id: 'e016', name: 'Sueui non sunt nati sed seminati (Bavarski geograf)', local: 'Sueui n. s. nati s. seminati', family: 'srb',
  modern: 'franački popis, verovatno Regenzburg',
  type: 'etnonim', root: 'sueb', cat: 2, country: 'Nemačka', region: 'Bavarska, Regenzburg',
  lat: 49.0134, lon: 12.1016, attested: 'oko 850. (Descriptio civitatum, Clm 560)', period: 'Rani srednji vek',
  etym: 'Zagonetna zaključna rečenica Bavarskog geografa: „Suebi nisu rođeni nego posejani." U istom spisu stoje i Surbi sa pedeset gradova i tajanstveni Zeriuani, iz kojih po sastavljaču potiču svi slovenski narodi (v. s-korpus). Rečenica se tumači kao učena dosetka, kao izvrtanje neke narodne etimologije, ili kao beleška o mešovitom sastavu suebskog saveza; nijedno tumačenje nije prevladalo. U autohtonističkoj literaturi navodi se kao dokaz da su Suebi „posejani" među Slovene, što spis ne kaže — u njemu su Suebi i Surbi dve odvojene stavke, u dva odvojena dela teksta.',
  link: 'disputed', conf: 'niska',
  src: ['Descriptio civitatum et regionum ad septentrionalem plagam Danubii (Clm 560)', 'Łuczyński, „Geograf Bawarski" — nowe odczytania (2017)', 'Łowmiański, Początki Polski', 'Herrmann, Die Slawen in Deutschland (1985)']
},
{
  id: 'e017', name: 'Kentšinjski i Kujot: teza da su Suebi Sloveni', local: 'Wojciech Kętrzyński, Stanisław Kujot', family: 'srb',
  modern: 'poljska istoriografija XIX i ranog XX veka',
  type: 'etnonim', root: 'sueb', cat: 2, country: 'Poljska', region: 'Poznanj, Pomorje',
  lat: 52.4064, lon: 16.9252, attested: 'druga polovina XIX i početak XX veka', period: 'Moderno doba',
  etym: 'Najozbiljnija naučna verzija izjednačenja Suebi = Sloveni. Kentšinjski i Kujot su, oslanjajući se na Prokopija i na Cezarov opis prostranstva suebskih zemalja, tvrdili da su Suebi bili Sloveni i da je germanska atribucija naknadna. Teza je odbačena, i to jednim jedinim, ali odlučujućim argumentom: sačuvani jezički materijal Sueba — lična imena, nazivi ustanova, i pre svega švapski dijalekt kao neposredni potomak njihovog govora — nema nijednu slovensku crtu. Ovaj unos stoji u bazi kao primer poštene sudbine jedne hipoteze: postavljena je razložno, proverena je i pala je na jezičkom dokazu. To je i standard po kome ova baza radi.',
  link: 'unrelated', conf: 'visoka',
  src: ['Kętrzyński, O Słowianach mieszkających niegdyś między Renem a Łabą', 'Kujot, Dzieje Prus Królewskich', 'Popowska-Taborska, Wczesne dzieje Słowian w świetle ich języka (1991)', 'Rübekeil, Suebica (1992)']
},
{
  id: 'e018', name: 'Jakob Grim: Suevi ~ Suavi ~ Slaveni', local: 'Geschichte der deutschen Sprache', family: 'srb',
  modern: 'nemačka uporedna filologija XIX veka',
  type: 'etnonim', root: 'suav', cat: 2, country: 'Nemačka', region: 'Getingen',
  lat: 51.5413, lon: 9.9158, attested: '1848. (Grimm, Geschichte der deutschen Sprache)', period: 'Moderno doba',
  etym: 'Jakob Grim je zapazio sazvučje kasnoantičkog Suavi (za Sueve) i Sclavi / Sloveni, i o njemu pisao. Zapažanje je tačno kao zapažanje o OBLICIMA u rukopisima; ono nije tvrdnja o srodstvu naroda, i potonja uporedna gramatika ga u tom smislu nije potvrdila. Slovensko *slověne izvodi se iz *slovo „reč" ili *slovǫ „teći" i nema veze sa germanskim *swe-. Unos je uvršten zato što se Grimovo ime u autohtonističkoj literaturi redovno navodi kao autoritet za izjednačenje Sueba i Slovena, a on je govorio o nečemu bitno užem — o tome kako se dva različita imena u latinskim rukopisima počinju pisati slično.',
  link: 'disputed', conf: 'srednja',
  src: ['Grimm, Geschichte der deutschen Sprache (1848)', 'Schuster-Šewc, Porekło i istorija etnonima Serb', 'Popowska-Taborska, Wczesne dzieje Słowian (1991)']
},

/* ==================================================================
   B. LEKSIČKA RODBINA PRASLOVENSKOG *sьrbъ
   ================================================================== */
{
  id: 'e019', name: '*sьrbъ — praslovenska rekonstrukcija', local: '*sьrbъ, mn. *sьrbi', family: 'srb',
  modern: 'porečje Saale, prostor prvog pomena',
  type: 'etnonim', root: 'srb', cat: 2, country: 'Nemačka', region: 'Saale–Labe, Halle–Merzeburg',
  lat: 51.4800, lon: 11.9700, attested: '631. (Fredegar, gens Surbiorum) kao najstarija nesporna potvrda oblika', period: 'Rani srednji vek',
  etym: 'STOŽERNI UNOS BLOKA. Etnonim se rekonstruiše kao praslovensko *sьrbъ, i o njegovom daljem poreklu u struci NEMA saglasnosti — postoje četiri ozbiljne ponude. (1) Šuster-Ševc: koren *sьrb- / *sъrb- „srkati, sisati", odakle polj. sierbać, rus. serbat, lit. surbti, srednjonem. sürfen; značenje bi bilo „mlečno srodstvo", oni koji su sisali isto mleko, pa otuda saplemenici. (2) Fasmer: veza sa *pasъrbъ „pastorak" i ukr. prisérbiti sja „pridružiti se", sa osnovnim značenjem „saveznik". (3) Mošinjski i Popovska-Taborska: ie. *ser-w- „štititi, čuvati". (4) Rospond i Kozjerovski: ie. *ser- „teći", sa osvrtom na vlažna staništa. Prva dva rešenja danas imaju najviše pristalica i oba vode u isto semantičko polje — SRODSTVO. Zanimljivo je i važno da tu istu semantiku ima i germansko *swēbaz „svoji" i da je u ie. etnonimima ona pravilo, a ne izuzetak; zato podudarnost značenja sa Suebima ništa ne dokazuje. Odbačene su: Porfirogenitovo izvođenje od lat. servus, staroindijsko sarbh- „seći, ubiti" i lat. sero „nizati".',
  link: 'direct', conf: 'visoka',
  src: ['Vasmer, Etimologičeskij slovar russkogo jazyka, s.v. серб', 'Schuster-Šewc, Zur Geschichte und Etymologie des ethnischen Namens Sorb/Serb/Sarb/Srb (1985)', 'Popowska-Taborska, Ślady etnonimów słowiańskich z elementem obcym (1993)', 'Sławski, Słownik etymologiczny języka polskiego', 'Gołąb, The Origins of the Slavs (1992)']
},
{
  id: 'e020', name: '*pasъrbъ „pastorak" (pasierb, пасерб)', local: 'pasierb, пасерб, пасръбъ', family: 'srb',
  modern: 'poljski, ruski, beloruski, crkvenoslovenski',
  type: 'etnonim', root: 'pasrb', cat: 2, country: 'Poljska', region: 'zapadnoslovenski i istočnoslovenski prostor',
  lat: 52.2297, lon: 21.0122, attested: 'crkvenoslovensko пасръбъ; polj. pasierb od srednjeg veka', period: 'Srednji vek',
  etym: 'NAJJAČI UNUTARSLOVENSKI DOKAZ. Reč *pasъrbъ „pastorak" gradi se prefiksom pa- od iste osnove *sьrbъ, i posvedočena je u poljskom pasierb, ruskom i beloruskom пасерб, crkvenoslovenskom пасръбъ. Fasmer na njoj zasniva svoje tumačenje etnonima: ako je *sьrbъ „onaj ko je iste krvi, saveznik", onda je *pa-sьrbъ „onaj ko to nije sasvim" — polusrodnik, dete iz drugog braka. Značaj unosa je metodološki: ovo je ono što u etimologiji vredi kao dokaz — reč iz živog jezika, sa istom osnovom, istim glasovnim likom uključujući /r/, i sa značenjem koje se logično slaže sa pretpostavljenim značenjem etnonima. Nijedna pretpostavljena veza sa Suebima, Sarmatima ili Tribalima nema ništa ni približno ovome.',
  link: 'direct', conf: 'visoka',
  src: ['Vasmer, s.v. пасерб', 'Brückner, Słownik etymologiczny języka polskiego, s.v. pasierb', 'Mikkola, AfslPh 42, 91', 'Sławski, Słownik etymologiczny języka polskiego']
},
{
  id: 'e021', name: 'Pasierbiec', local: 'Pasierbiec', family: 'srb',
  modern: '',
  type: 'toponim', root: 'pasrb', cat: 2, country: 'Poljska', region: 'Malopoljsko vojvodstvo, Limanovski okrug',
  lat: 49.8200, lon: 20.4300, attested: 'srednjovekovni i novovekovni malopoljski katastri', period: 'Srednji vek',
  etym: 'Selo u Malopoljskoj čije ime dolazi od pasierb „pastorak", dakle od one iste osnove *sъrb- na kojoj počiva i etnonim, ali preko apelativa, a ne preko imena naroda. Zbog toga je unos dvostruko koristan: potvrđuje da je osnova bila živa i toponimski plodna u poljskom, i istovremeno je upozorenje da svaki poljski toponim sa nizom -sarb-/-serb- nije etnonimski. Popovska-Taborska upravo na malopoljskoj i velikopoljskoj građi pokazuje koliko je teško razlučiti imena od etnonima Serb od imena od apelativa i ličnih imena istog korena.',
  link: 'probable', conf: 'srednja',
  src: ['Słownik geograficzny Królestwa Polskiego', 'Rymut, Nazwy miejscowe Polski', 'Popowska-Taborska (1993)']
},
{
  id: 'e022', name: 'присербитися (prisérbiti sja)', local: 'присербитися', family: 'srb',
  modern: 'ukrajinski dijalekatski glagol',
  type: 'etnonim', root: 'srb', cat: 2, country: 'Ukrajina', region: 'ukrajinski govorni prostor',
  lat: 50.4501, lon: 30.5234, attested: 'dijalekatska građa XIX–XX veka; Mikkola, Fasmer', period: 'Moderno doba',
  etym: 'Ukrajinski glagol prisérbiti sja „pridružiti se, prisajediniti se" sa istom osnovom. Fasmer ga navodi zajedno sa пасерб kao drugi stub svoje etimologije: iz oba se izvodi osnovno značenje „savez, pridruživanje", pa bi *sьrbъ izvorno bio „saveznik". Unos je uvršten zato što pokazuje da osnova nije sačuvana samo u imenici nego i u glagolu, i to u istočnoslovenskom, daleko od svakog srpskog i lužičkog uticaja — što isključuje mogućnost da je reč o poznoj izvedenici od imena naroda.',
  link: 'probable', conf: 'srednja',
  src: ['Vasmer, s.v. серб', 'Mikkola, RFV 48, 273', 'Etymolohičnyj slovnyk ukrajinskoji movy, s.v. серб']
},
{
  id: 'e023', name: 'sebar / *sębrъ u Dušanovom zakoniku', local: 'себрь, сєбарь', family: 'srb',
  modern: 'srednjovekovni srpski pravni pojam',
  type: 'etnonim', root: 'sebr', cat: 1, country: 'Severna Makedonija / Srbija', region: 'Skoplje, sabor 1349.',
  lat: 41.9973, lon: 21.4280, attested: '1349. i 1354. (Dušanov zakonik, čl. 69, 94 i dr.)', period: 'Srednji vek',
  etym: 'Sebar je u Dušanovom zakoniku slobodni zavisni seljak, pripadnik seoske zajednice, nasuprot vlastelinu; reč se izvodi iz praslovenskog *sębrъ, uz beloruski сябар „prijatelj", ruski сябёр, litavski sėbras „ortak". Šuster-Ševc, Preobraženski i Kalima povezuju *sębrъ sa etnonimom, i ta veza je stalno prisutna u literaturi — ali je Fasmer izričito osporava, jer se *sębrъ sa nosnim samoglasnikom ne može svesti na *sьrbъ. Zato unos nosi oznaku SPORNO: semantički se poklapa savršeno („član zajednice"), glasovno ne prolazi. To je čest oblik problema u ovoj bazi — značenje vuče na jednu stranu, glasovni zakoni na drugu, i prednost imaju glasovni zakoni.',
  link: 'disputed', conf: 'visoka',
  src: ['Dušanov zakonik, čl. 69 i 94', 'Vasmer, s.v. серб i s.v. себёр', 'Solmsen, KZ 37, 592–593', 'Kalima, ZfslPh 17, 349–350', 'Skok, Etimologijski rječnik hrvatskoga ili srpskoga jezika']
},
{
  id: 'e024', name: 'сябар / sėbras — beloruski i litavski', local: 'сябар, сябёр, sėbras', family: 'srb',
  modern: 'beloruski „prijatelj", litavski „ortak"',
  type: 'etnonim', root: 'sjabr', cat: 2, country: 'Belorusija / Litvanija', region: 'beloruski i litavski govorni prostor',
  lat: 53.9006, lon: 27.5590, attested: 'staroruska i velikoknjaževska pravna građa; savremeni bel. сябар', period: 'Srednji vek',
  etym: 'Isti *sębrъ na severu: beloruski сябар danas znači prosto „prijatelj", staroruski сябёр je suvlasnik zemlje i ortak u poslu, litavski sėbras je pozajmljenica iz slovenskog. Reč je preživela u živoj upotrebi tamo gde je u srpskom ostala samo u zakoniku i u izvedenicama. Unos deli sudbinu prethodnog: privlačan je i često navođen kao ključ za etnonim, ali ga nosno /ę/ odvaja od *sьrbъ. Uvršten je da bi se videla puna rasprostranjenost reči, jer se u popularnim tekstovima сябар navodi kao „beloruska varijanta imena Srbin", što nije.',
  link: 'disputed', conf: 'srednja',
  src: ['Vasmer, s.v. себёр', 'Etymalahičny sloŭnik belaruskaj movy', 'Fraenkel, Litauisches etymologisches Wörterbuch, s.v. sėbras', 'Trubačev, Etimologičeskij slovar slavjanskih jazykov']
},
{
  id: 'e025', name: 'Semberija', local: 'Семберија', family: 'srb',
  modern: '',
  type: 'horonim', root: 'sebr', cat: 1, country: 'Bosna i Hercegovina', region: 'Republika Srpska, ravnica Bijeljine između Save i Drine',
  lat: 44.8008, lon: 19.2136, attested: '1533. (osmanski izvori) kao najstariji siguran pomen imena oblasti', period: 'Novi vek',
  etym: 'Oblast oko Bijeljine, sa TRI ozbiljne konkurentske etimologije i nijednom prihvaćenom. (1) Filipović: od sember / sebar, po društvenom položaju vlaških težaka naseljenih u XVI veku — to bi je vezalo za *sębrъ i posredno za krug etnonima. (2) Od mađarskog szembe „preko puta, naspram", iz vremena ugarske vlasti, isti pojam kao današnji „prečani". (3) Iz osmanske perspektive „Sirem beru", ovostrani Srem. Unos je uvršten kao uzoran primer poštenog nerešenog slučaja: ime zvuči srodno etnonimu, oblast je danas naseljena Srbima, i baš zato je iskušenje da se prva etimologija uzme zdravo za gotovo najveće. Nijedna od tri nije dokazana i sve tri ostaju u igri.',
  link: 'disputed', conf: 'visoka',
  src: ['Filipović, Postanak i značenje imena Semberija (1967)', 'osmanski defteri 1533', 'Škrivanić, Oblast Semberije', 'Šabanović, Bosanski pašaluk']
},
{
  id: 'e026', name: 'srbati / sierbać / сербать „srkati"', local: 'sierbać, сербать, surbti', family: 'srb',
  modern: 'slovenski i baltički glagoli srkanja',
  type: 'etnonim', root: 'srbat', cat: 2, country: 'Nemačka', region: 'Lužica — Budišin, sedište istraživanja Šuster-Ševca',
  lat: 51.1814, lon: 14.4238, attested: 'opšteslovenska leksika; Šuster-Ševc 1983–1985', period: 'Moderno doba',
  etym: 'Osnova Šuster-Ševcove etimologije, koja je danas verovatno najzastupljenija. Onomatopejski koreni *serbh- / *sirbh- / *surbh- „srkati, sisati, teći" daju polj. sierbać, rus. сербать, srp. srkati, lit. surbti, srednjonemački sürfen i lat. sorbeo. Iz njih Šuster-Ševc izvodi *sьrbъ preko pojma MLEČNOG SRODSTVA — braće po mleku — koji je u ranim zajednicama obuhvatao i nesrodnike, pa je otuda dobio značenja „član iste porodice", „saplemenik" i najzad „narod". Kao lužičkosrpski naučnik koji je pisao i o samom lužičkom imenu, Šuster-Ševc je za ovo pitanje prvorazredan izvor. Uzgredna posledica ove etimologije: latinsko sorbeo „srkati" je daljni srodnik osnove, pa i mnogi zapadnoevropski toponimi iz porodice Sorb- / Sorbo- (v. blok Kat. 4) mogu deliti isti PIE koren, ali kroz fitonim za oskorušu, a ne kroz etnonim.',
  link: 'direct', conf: 'visoka',
  src: ['Schuster-Šewc, Zur Geschichte und Etymologie des ethnischen Namens Sorb/Serb/Sarb/Srb (1985)', 'Schuster-Šewc, Historisch-etymologisches Wörterbuch der ober- und niedersorbischen Sprache', 'Brückner, s.v. sierbać', 'Pokorny, Indogermanisches etymologisches Wörterbuch, s.v. srebh-']
},
{
  id: 'e027', name: 'servula / τζερβουλιανοί — paretimologija u DAI', local: 'σέρβυλα, τζερβουλιανοί', family: 'srb',
  modern: 'carigradska dvorska filologija X veka',
  type: 'etnonim', root: 'zerv', cat: 1, country: 'Turska', region: 'Carigrad, dvor Konstantina VII',
  lat: 41.0082, lon: 28.9784, attested: '949–952. (De administrando imperio, gl. 32)', period: 'Srednji vek',
  etym: 'Porfirogenit tvrdi da Srbi ime nose od latinskog servus „rob", jer su bili carski podanici, i to potkrepljuje rečima σέρβυλα „prosta obuća" i τζερβουλιανοί „oni koji nose opanke". Etimologija je odbačena i predstavlja školski primer paretimologije — učenog naknadnog objašnjenja stranog imena preko domaće reči koja slično zvuči. Ali reči koje navodi su STVARNE: balkansko-latinsko cervula / *tzervulus „opanak" živi dalje kao rumunsko opincă-sinonim ciubotă i, što je za ovu bazu bitno, kao osnova grčkih toponima Ζερβοχώρι, Ζερβάτι i prezimena Ζέρβας (v. b022, b023, b055). Odatle ceo koren zerv- u ovoj bazi: on postoji, plodan je, i sa Srbima nema veze — osim što je jedan car X veka pomislio da ima.',
  link: 'unrelated', conf: 'visoka',
  src: ['Constantine Porphyrogenitus, De administrando imperio, gl. 32 (ed. Moravcsik–Jenkins)', 'Ferjančić, Vizantijski izvori za istoriju naroda Jugoslavije II', 'Ćirković, Srbi među evropskim narodima', 'Skok, Etimologijski rječnik, s.v. cerulja']
},
{
  id: 'e028', name: 'Iranska hipoteza (Trubačov, Loma)', local: '*sar-bai-, skitsko *serv-', family: 'srb',
  modern: 'severnokavkaska i donjovolška postojbina po hipotezi',
  type: 'etnonim', root: 'serb', cat: 3, country: 'Rusija', region: 'Prikubanje i donja Volga',
  lat: 45.0000, lon: 40.0000, attested: 'II vek (Ptolomej, Σέρβοι u Sarmatiji) kao oslonac hipoteze; teza XX vek', period: 'Antika',
  etym: 'Druga velika struja: etnonim nije slovenskog nego iranskog porekla. Trubačov ga izvodi iz indoarijskog *sar- „glava" i *bai- „udariti", odnosno pretpostavlja skitski oblik *serv-, upor. staroindijsko sarva „sav" — sa semantičkom paralelom u germanskom Alamanni „svi ljudi". Aleksandar Loma smatra da ubedljive slovenske etimologije nema i da je ime verovatno iransko. Oslonac hipoteze su Ptolomejevi Σέρβοι u Sarmatiji (v. a-korpus, c050) i sarmatski sloj u slovenskoj onomastici. Protiv nje su Ivanov i Toporov i deo ukrajinske slavistike. Unos nosi oznaku SPORNO jer je to stanje rasprave: hipoteza je ozbiljna i zastupaju je prvorazredni naučnici, ali nije prevagnula nad domaćim slovenskim tumačenjem.',
  link: 'disputed', conf: 'srednja',
  src: ['Trubačev, Etnogenez i kultura drevnejših slavjan', 'Loma, Neki slavistički aspekti srpske etnogeneze (1993)', 'Moszyński, Pierwotny zasiąg języka prasłowiańskiego', 'Ivanov i Toporov, o etnonimima Srbi i Hrvati', 'Gluhak, Hrvatski etimološki rječnik']
},
{
  id: 'e029', name: 'Hidronimska hipoteza (Rospond, Kozjerovski)', local: '*ser- „teći"', family: 'srb',
  modern: 'poljska onomastička škola',
  type: 'etnonim', root: 'srb', cat: 2, country: 'Poljska', region: 'Vroclav, poljska onomastička škola',
  lat: 51.1079, lon: 17.0385, attested: 'radovi Rosponda i Kozjerovskog, XX vek', period: 'Moderno doba',
  etym: 'Stanislav Rospond izvodi ime iz srbati (upor. lat. sorbeo, absorbeo) i iz ie. osnove *ser- „teći", a Kozjerovski u istom smeru pretpostavlja nepotvrđeni apelativ sarb „močvara, bara" — pa bi Srbi bili „ljudi vlažnih staništa". Za bazu koja obuhvata i hidronime ovo je najzanimljivija od svih etimologija, jer bi značila da izvorno ime uopšte nije etnonim nego opis zemljišta, i da su mnoga imena sa korenom sarb-/serb- u Poljskoj i Polablju nastala nezavisno od naroda. Hipoteza nema širu podršku — glavna zamerka je da apelativ sarb nigde nije posvedočen — ali objašnjava zašto je gustina takvih imena najveća baš u nizijskim i močvarnim predelima Velikopoljske i Pomorja.',
  link: 'disputed', conf: 'srednja',
  src: ['Rospond, Słowiańskie nazwy miejscowe z sufiksem -jь-', 'Kozierowski, Badania nazw topograficznych', 'Popowska-Taborska (1993)', 'Rymut, Nazwy miejscowe Polski']
},
{
  id: 'e030', name: 'Mošinjski: *ser-v- „štititi" i skitsko *harv- (Hrvati)', local: '*ser-v- / *xarv-', family: 'srb',
  modern: 'poredbena teza o paru Srbi–Hrvati',
  type: 'etnonim', root: 'serv', cat: 2, country: 'Poljska', region: 'Krakov, Jagelonski univerzitet',
  lat: 50.0647, lon: 19.9450, attested: 'Moszyński, Pierwotny zasiąg języka prasłowiańskiego (1957)', period: 'Moderno doba',
  etym: 'Kazimjež Mošinjski izvodi *sьrbъ i Σέρβοι iz ie. *ser-v- „brižno čuvati, štititi", i uz to pretpostavlja da je isto značenje u klasičnom skitskom dalo *harv-, odakle slovensko *xъrvati. Time bi Srbi i Hrvati bili semantički blizanci — dva imena istog značenja, jedno slovenskog a drugo iranskog porekla. Teza objašnjava zašto se ta dva imena u izvorima tako često javljaju zajedno i na istim prostorima, od Bele Srbije i Bele Hrvatske do Balkana. Ostaje sporna: ukrajinska i ruska slavistika, pre svega Ivanov i Toporov, drže da su etnonimi Srbin i Hrvat etimološki daleki i da ih ne treba objašnjavati u paru.',
  link: 'disputed', conf: 'srednja',
  src: ['Moszyński, Pierwotny zasiąg języka prasłowiańskiego (1957)', 'Vasmer, s.v. серб (Trubačovljeva dopuna)', 'Nalepa, o etnonimima Srba i Hrvata', 'Paščenko, Etnogeneza i mitologija Hrvata (1999)']
},
{
  id: 'e031', name: 'Σπόροι (Sporoi) kod Prokopija', local: 'Σπόροι', family: 'srb',
  modern: 'Sloveni severno od Dunava',
  type: 'etnonim', root: 'spor', cat: 2, country: 'Rumunija / Moldavija', region: 'levo Podunavlje',
  lat: 46.5000, lon: 28.5000, attested: 'oko 550. (Prokopije, De bello Gothico VII.14)', period: 'Kasna antika',
  etym: 'Prokopije kaže da su se Sklavini i Anti nekada zajednički zvali Σπόροι. Starija generacija istraživača u tome je videla iskvareno Serbi — niz Sporoi = Sorpi = Serpi = Serbi — i to čitanje se i danas navodi kao dokaz da je srpsko ime bilo krovno ime svih Slovena. Danas prevladava mnogo jednostavnije objašnjenje: grčko σποράδην „rasuto, razbacano", jer Prokopije odmah u sledećoj rečenici objašnjava da tako žive, u rasutim naseljima. Unos je uvršten zato što je to najčešće navođena „varijanta" srpskog imena koja to nije, i zato što lepo pokazuje kako se od jedne grčke reči, pročitane kao etnonim, izvodi cela teorija.',
  link: 'disputed', conf: 'niska',
  src: ['Prokopije, De bello Gothico VII.14.22–30', 'Ferjančić, Vizantijski izvori I', 'Curta, The Making of the Slavs (2001)', 'Ćirković, Srbi među evropskim narodima']
},

/* ==================================================================
   C. POTVRĐENE SREDNJOVEKOVNE GRAFIJE ETNONIMA
   ================================================================== */
{
  id: 'e032', name: 'Ciervisti / Zerbisti / Kirvisti', local: 'Ciervisti, Zerbisti, Kirvisti', family: 'srb',
  modern: 'Cerbst (Zerbst/Anhalt)',
  type: 'toponim', root: 'zerv', cat: 2, country: 'Nemačka', region: 'Anhalt, župa Serimunt',
  lat: 51.9667, lon: 12.0833, attested: 'X–XI vek (otonske povelje)', period: 'Rani srednji vek',
  etym: 'Tri kancelarijske grafije istog mesta u otonskim poveljama, iz kojih se razvija današnji Cerbst, lužičkosrpski Serbišćo (v. c003). Nidere ih uzima kao trag srpske oblasti između Magdeburga i Lužice i povezuje sa Vibijevim Cervetiis (v. e015). Za pretragu izvora unos vredi kao upozorenje na raspon: isto ime u istoj kancelariji i u istom veku piše se sa Ci-, Ze- i Ki-, jer latinsko pismo nema znak za slovensko /c/ i /č/. Ko traži samo oblike na Serb- i Sorb-, promašiće celu ovu porodicu zapisa.',
  link: 'direct', conf: 'srednja',
  src: ['Otonske povelje, Regesta Imperii II', 'Niederle, Slovanské starožitnosti', 'Eichler, Slawische Ortsnamen zwischen Saale und Neiße', 'Herrmann, Die Slawen in Deutschland (1985)']
},
{
  id: 'e033', name: 'Zribia / Zirbia (Kozma Praški)', local: 'Zribia, Zirbia', family: 'srb',
  modern: 'Mišnjanska marka (Meissen)',
  type: 'horonim', root: 'srb', cat: 2, country: 'Nemačka', region: 'Saksonija, Mišnja',
  lat: 51.1620, lon: 13.4710, attested: 'oko 1120. (Cosmas Pragensis, Chronica Boemorum — više puta)', period: 'Srednji vek',
  etym: 'Kozma Praški u svojoj hronici Mišnjansku oblast dosledno zove Zribia. Oblik je za etimologiju prvorazredan: Zribia pretpostavlja izgovor sa slogotvornim /r/, dakle Srb-, a ne Serb- ni Sorb-, i to iz pera češkog pisca kome je slogotvorno /r/ maternje. Time se potvrđuje da su nemački oblici na So- i Su- (Sorabi, Surbi) samo germanski način da se zapiše suglasnička grupa koju germanski govornik ne može izgovoriti — a ne odraz nekog starijeg samoglasnika u osnovi. To je jedan od ključnih argumenata protiv izvođenja imena iz oblika sa punim samoglasnikom, uključujući i suebski.',
  link: 'direct', conf: 'visoka',
  src: ['Cosmas Pragensis, Chronica Boemorum (MGH SS rer. Germ. NS 2)', 'Vasmer, s.v. серб', 'Eichler, Slawische Ortsnamen zwischen Saale und Neiße', 'Schuster-Šewc (1985)']
},
{
  id: 'e034', name: 'Suurbi / Suurbelant', local: 'Suurbi, Suurbelant', family: 'srb',
  modern: 'franačke i saksonske kancelarije',
  type: 'etnonim', root: 'surb', cat: 2, country: 'Nemačka', region: 'Fulda, Hersfeld i druge skriptorije',
  lat: 50.5558, lon: 9.6808, attested: 'rani srednji vek, latinsko-nemačke isprave', period: 'Rani srednji vek',
  etym: 'Oblik koji zaslužuje posebnu pažnju jer je jedini koji izgleda kao most ka Suebima. Rešenje je prozaično: u srednjovekovnoj latinici pisanoj u nemačkim skriptorijima dvostruko uu redovno beleži glas /w/ ili prosto udvojeno u, jer slovo w još nije ustaljeno. Suurbi je, dakle, samo grafija za Surbi, iste one Fredegarove Surbe, a Suurbelant za Surbenland, „srpska zemlja". Nikakvo /sw/ tu nije bilo. Unos stoji u bazi zato što se upravo ovaj zapis u popularnoj literaturi navodi kao dokaz da su Srbi zapravo Suebi — a on je samo pravopisna navika jedne pisarske škole.',
  link: 'direct', conf: 'srednja',
  src: ['Urkundenbuch des Klosters Fulda', 'Schuster-Šewc (1985)', 'Eichler, Slawische Ortsnamen zwischen Saale und Neiße', 'Łuczyński (2017)']
},
{
  id: 'e035', name: 'Surpe (Alfredov Orosije)', local: 'Surpe', family: 'srb',
  modern: 'staroengleski prevod Orosija',
  type: 'etnonim', root: 'surb', cat: 2, country: 'Ujedinjeno Kraljevstvo', region: 'Vinčester, dvor Alfreda Velikog',
  lat: 51.0632, lon: -1.3080, attested: 'kraj IX veka (Old English Orosius)', period: 'Rani srednji vek',
  etym: 'Staroengleski prevod Orosija, nastao u krugu Alfreda Velikog, u svom opisu srednje Evrope pominje Surpe. To je najzapadnija rana potvrda imena i jedina na nekom narodnom, neromanskom jeziku tog doba. Oblik sa -p- umesto -b- odražava staroenglesku fonetiku, ne neki drugi etnonim. Vrednost unosa je u domašaju: sredinom IX veka za Srbe na Saali zna se u Vinčesteru, na drugom kraju hrišćanske Evrope, i to preko franačkih posrednika.',
  link: 'direct', conf: 'srednja',
  src: ['The Old English Orosius (ed. Bately, EETS 1980)', 'Bately, The Old English Orosius: geographical additions', 'Herrmann, Die Slawen in Deutschland (1985)']
},
{
  id: 'e036', name: 'Sorabici / Sorabiet / Soraborum', local: 'Sorabici, Sorabiet, Soraborum', family: 'srb',
  modern: 'franačka carska kancelarija',
  type: 'etnonim', root: 'sorab', cat: 2, country: 'Nemačka', region: 'Ahen i karolinške kancelarije',
  lat: 50.7753, lon: 6.0839, attested: 'VIII–IX vek (Annales regni Francorum, kapitulari)', period: 'Rani srednji vek',
  etym: 'Kolebanja karolinške kancelarije oko istog imena: Sorabi, Soraborum, Sorabici, Sorabiet, uz limes Sorabicus kao naziv granice (v. c055). Sve su to izvedenice od Sorabi, sa različitim latinskim sufiksima za pridev, genitiv množine i oblast. Unos je grupni i postoji zbog jednog praktičnog razloga koji se u ovoj bazi stalno ponavlja: pretraga po nizu „sorab" hvata sve ove oblike, pretraga po „srb" nijedan. Prvi korak svakog istraživanja srednjovekovnih pomena jeste sastaviti spisak grafija, a ne spisak imena.',
  link: 'direct', conf: 'visoka',
  src: ['Annales regni Francorum a. 782, 806, 816, 822', 'Capitulare de villis i granični kapitulari', 'MGH Diplomata Karolinorum', 'Herrmann, Die Slawen in Deutschland (1985)']
},
{
  id: 'e037', name: 'Sirbia / Sribia / Serbulia / Sorbulia', local: 'Sirbia, Sribia, Serbulia, Sorbulia', family: 'srb',
  modern: 'papska i italijanska kancelarija',
  type: 'horonim', root: 'sirb', cat: 1, country: 'Italija', region: 'Rim, papska kancelarija',
  lat: 41.9028, lon: 12.4964, attested: 'XI–XV vek (papska pisma, italijanske isprave)', period: 'Srednji vek',
  etym: 'Latinske grafije imena Srbije u papskoj i italijanskoj kancelariji. Oblici Serbulia i Sorbulia posebno su zanimljivi jer čuvaju ono isto epentetsko /l/ koje se javlja i u grčkom Σέρβλοι i u starosrpskom срьблинь, odakle Srbljin i Srbljani (v. b006, b049). To znači da je oblik sa -l- bio realan u govoru, a ne grčka posebnost: nezavisno ga beleže Vizantija, srpski pisari i rimska kurija. Za pretragu građe posledica je opipljiva — imena tipa Srbljani i Servlia pripadaju istom korpusu i ne smeju se odvajati.',
  link: 'direct', conf: 'srednja',
  src: ['Acta Albaniae i papska pisma XIII–XIV veka', 'Moravcsik, Byzantinoturcica II', 'Ćirković, Srbi među evropskim narodima', 'Daničić, Rječnik iz književnih starina srpskih']
},
{
  id: 'e038', name: 'Sarbin / Swrbjn — poljske i češke grafije', local: 'Sarbin, Swrbjn, Srbín', family: 'srb',
  modern: 'poljske i češke kancelarije srednjeg veka',
  type: 'etnonim', root: 'sarb', cat: 2, country: 'Poljska / Češka', region: 'Krakov, Gnjezno, Prag',
  lat: 50.0647, lon: 19.9450, attested: 'XIII–XVI vek (poljske i češke isprave i katastri)', period: 'Srednji vek',
  etym: 'Zapadnoslovenske grafije etnonima i od njega izvedenih ličnih imena: poljsko Sarbin sa razvijenim /a/ na mestu slogotvornog /r/, i Swrbjn kao pokušaj da se to isto slogotvorno /r/ zabeleži latinicom bez samoglasnika. Iz prvog tipa niču poljski toponimi Sarbia, Sarbice, Sarbinowo, Sarby (v. c015–c025), iz drugog češki Srbín, Srbeč, Srby (v. c026–c035). Unos objašnjava zašto se ista osnova u Poljskoj javlja sa a a u Češkoj bez samoglasnika: reč je o dva različita ishoda praslovenskog *sьrb-, a ne o dva različita imena.',
  link: 'direct', conf: 'visoka',
  src: ['Rymut, Nazwy miejscowe Polski', 'Słownik staropolskich nazw osobowych', 'Profous, Místní jména v Čechách', 'Popowska-Taborska (1993)']
},
{
  id: 'e039', name: 'Serviani / Servians', local: 'Serviani, Servians, Serviens', family: 'srb',
  modern: 'francuski i engleski srednjovekovni oblici',
  type: 'etnonim', root: 'serv', cat: 4, country: 'Francuska', region: 'Pariz, francuska dvorska i hroničarska tradicija',
  lat: 48.8566, lon: 2.3522, attested: 'XIII–XV vek (francuske hronike, krstaški i diplomatski spisi)', period: 'Srednji vek',
  etym: 'Zapadni oblik imena, izveden iz latinskog Servia, koji u srednjovekovnom francuskom i engleskom daje Serviani i Servians. Otuda i savremeni engleski Serbs preko oblika Servians, i holandski Serviër. Grafija sa -v- je posledica latinskog posredovanja i vizantijskog Σερβία, ne nekog posebnog izgovora. Za bazu je ovo poslednja karika u nizu koji počinje kod Fredegara: Surbi u VII veku, Sorabi u IX, Σέρβλοι u X, Zribia u XII, Servians u XIV — isto ime, sedam vekova i pet pisarskih tradicija.',
  link: 'direct', conf: 'srednja',
  src: ['francuske hronike XIII–XV veka', 'Perugini, Dizionario italiano-latino, s.v. Serbia', 'OnzeTaal, Serf, Serven / Serviër', 'Ćirković, Srbi među evropskim narodima']
},

/* ==================================================================
   D. NOVOVEKOVNA UČENA RECEPCIJA — HRONIKE XVI VEKA I DISPUTACIJA 1675.
   ================================================================== */
{
  id: 'e040', name: 'Disputatio historica de Serbis (Vitenberg 1675)',
  local: 'Disputatio Historica De Serbis, Venedorum Natione vulgo dictis die Wenden', family: 'srb',
  modern: 'Vitenberg (Lutherstadt Wittenberg)',
  type: 'etnonim', root: 'serb', cat: 2, country: 'Nemačka', region: 'Saksonija-Anhalt, Vitenberg — filozofski fakultet',
  lat: 51.8667, lon: 12.6444,
  attested: '1675. (Wittebergae, typis Matthaei Henckelii; „Praeses M. Georgius Krüger / Liberosensis Lusatus & Laurentius Jetze / Rezens. Neo-March. Respondens"); primerci u Sammlung Ponickau (ULB Halle) i u SLUB Dresden',
  period: 'Novi vek',
  etym: 'STOŽERNI UNOS BLOKA. Akademska disputacija odbranjena na luteranskom univerzitetu u Vitenbergu 1675, po današnjoj sorabistici jedna od prvih monografskih obrada Lužičkih Srba uopšte (Polak 2012). Ima šest tačaka — opis, poreklo, jezik, običaji, vera i „republika" Srba — i već u naslovu iznosi ono što je za ovu bazu presudno: Serbi su venedski narod „koji se prostački naziva die Wenden", dakle Wenden je tuđe i, kako spis kaže, iskvareno ime, a Serbi pravo (v. v058, c009). Predsedavajući je bio magistar Georg Krüger (oko 1643–1707), rodom iz Liberoze u Donjoj Lužici, koji se na naslovnoj strani potpisuje kao Lusatus i o Srbima piše u prvom licu množine; branilac je bio Lorenc Jece iz Reca u Novoj marki. Spis nije samostalno istraživanje nego pregled stanja rasprave — ali upravo zato je za ovu bazu koristan: u njemu se na jednom mestu vidi sve što je učena Evropa 1675. mislila o srpskom imenu, sa izvorima koje navodi po imenu (v. e041–e048). UPOZORENJE O AUTORSTVU: disputacija se u novije vreme redovno pripisuje češkom jezuiti Georgiju Krugeriju (Jiří Kruger, 1608–1671), sastavljaču dvanaestotomnog hagiografskog kompendijuma iz Balbinovog kruga. To ne stoji, i to iz tri nezavisna razloga: taj Kruger je umro četiri godine pre disputacije, bio je katolički jezuita u Češkoj, a Vitenberg je bio središte luteranske učenosti — dok vitenberški Krüger posle 1675. postaje pomoćnik Hevelijusa u Danciku i kurlandski dvorski astronom. Podudarno je samo ime.',
  link: 'direct', conf: 'visoka',
  src: ['Krüger–Jetze, Disputatio historica de Serbis, Venedorum natione vulgo dictis die Wenden (Wittenberg 1675)', 'VD17; Deutsche Digitale Bibliothek — ULB Halle (Sammlung Ponickau) i SLUB Dresden (Coll.diss.B.33)', 'Pollack, Die Entdeckung des Fremden. Wahrnehmung und Darstellung der Lausitzer Sorben im gelehrten Schrifttum des 17. und 18. Jahrhunderts (Bautzen 2012)', 'Pollack, „In allen Merkwürdigkeiten der Wenden-Nation", Lětopis 59 (2012)', 'Biografický slovník českých zemí, s.v. Crugerius Georgius 1608–1671 (za razgraničenje od istoimenog jezuite)']
},
{
  id: 'e041', name: 'Samoime Serbi i „Serbski zbor" u saksonskim hronikama',
  local: 'Serbi', family: 'srb',
  modern: 'Rostok — Chytraeusova katedra; opisani prostor: Polablje i stara Lužica',
  type: 'etnonim', root: 'serb', cat: 2, country: 'Nemačka', region: 'Meklenburg, Rostok',
  lat: 54.0887, lon: 12.1404,
  attested: 'druga polovina XVI veka (David Chytraeus, Chronicon Saxoniae et vicini orbis arctoi, knj. 1); citirano u disputaciji iz 1675.',
  period: 'Novi vek',
  etym: 'SVEDOK IZVANA. Rostočki profesor David Chytraeus (1530–1600), pišući o Vandaliji, beleži da se na labskim obalama i u staroj Lužici mogu naći još samo „Eneti ili Sloveni", da se oni MEĐU SOBOM zovu Serbi, a svoj jezik nazivaju „Serbski zbor". Vrednost unosa nije u novom obliku imena nego u tome čiji je zapis: u XVI veku nemačka upotreba poznaje gotovo isključivo Wenden (v. v058), pa potvrda da je samoime Serb- dolazi od stranca koji piše o njima, a ne od njih samih — što je u onomastici uvek teža vrsta dokaza. Tako se zatvara niz koji počinje Fredegarovim Surbima 631. (c001) i traje do današnjeg Serbja / Serby (c002): ime nikada nije prekinuto, samo je nemačka kancelarija vekovima pisala drugo. OPREZ: pomen je ovde uzet iz druge ruke, iz disputacije 1675. koja ga pripisuje Chytraeusu, a oblik naziva jezika ne odgovara današnjem lužičkosrpskom (rěč „jezik"), pa je verovatno reč o posredničkoj grafiji ili o prevodilačkoj slobodi. Unos zato stoji sa smanjenom pouzdanošću i traži proveru u samom Chytraeusovom tekstu.',
  link: 'direct', conf: 'srednja',
  src: ['Chytraeus, Chronicon Saxoniae et vicini orbis arctoi (1593)', 'Krüger–Jetze, Disputatio historica de Serbis (Wittenberg 1675), tačka I.1', 'Schuster-Šewc, Historisch-etymologisches Wörterbuch der ober- und niedersorbischen Sprache', 'Pollack, Die Entdeckung des Fremden (2012)']
},
{
  id: 'e042', name: 'Sirbia / Sorabia — Mišnja pod srpskim imenom',
  local: 'Sirbia, Sorabia', family: 'srb',
  modern: 'Mišnja (Meissen) i Mišnjanska marka',
  type: 'horonim', root: 'sirb', cat: 2, country: 'Nemačka', region: 'Saksonija, Mišnja — od Labe do Gornje Lužice',
  lat: 51.1660, lon: 13.4790,
  attested: 'Aventinus, Annales Boiorum (1554), str. 191; Reineck, Von der Meissner anfenglichem Herkommen (Lajpcig 1570), str. 88 i 97; oba citirana u disputaciji 1675.',
  period: 'Novi vek',
  etym: 'Dve nemačke hronike XVI veka izričito kažu da se Mišnja po Srbima naseljenim između Labe i Saale nazivala Sirbija ili Sorabija, i da se taj „vendski" pojas proteže od Mišnje do Gornje Lužice. Time novovekovna učenost ponavlja ono što je Kozma Praški oko 1120. zapisao kao Zribia (v. e033): srpsko ime nije samo ime sela nego ime ZEMLJE, i to zemlje čije je današnje ime Mišnja, a ne Lužica. Praktična posledica je ona koja se u ovoj bazi stalno vraća: ko građu traži pod Lausitz i Lužica, promašuje mišnjanski korpus, jer je on upisan pod drugim horonimom (upor. c003, c004, c056). Uz to Aventinova napomena da su Srbi „ponekad nazivani Mezima" nije podatak nego arhaizam istog tipa kao vizantijsko Μυσοί za Bugare (v. r004): antičko ime prilepljeno savremenom narodu po položaju zemlje.',
  link: 'direct', conf: 'visoka',
  src: ['Aventinus, Annales Boiorum (1554)', 'Reineck (Reineccius Steinhemius), Von der Meissner anfenglichem Herkommen (Leipzig 1570, 1576)', 'Cosmas Pragensis, Chronica Boemorum', 'Eichler, Slawische Ortsnamen zwischen Saale und Neiße', 'Krüger–Jetze, Disputatio historica de Serbis (1675), tačka I.1']
},
{
  id: 'e043', name: 'Leunclavius: Sirbi od Meotide do Saale',
  local: 'Sirbi Asiatici', family: 'srb',
  modern: 'Frankfurt na Majni — mesto štampanja',
  type: 'etnonim', root: 'sirb', cat: 2, country: 'Nemačka', region: 'Frankfurt na Majni; predmet: od Azovskog mora do Polablja',
  lat: 50.1109, lon: 8.6821,
  attested: '1591. (Johannes Leunclavius, Historiae Musulmanae Turcorum, Frankfurt); citirano u disputaciji 1675., tačka II.2',
  period: 'Novi vek',
  etym: 'NAJSTARIJA RAZVIJENA VERZIJA SEOBENE TEZE. Johanes Leunklavije (Löwenklau, 1533–1593) u svojoj turskoj istoriji spaja Plinijeve i Ptolomejeve Serbe kod Meotide (v. a001, c050) sa srednjovekovnim Srbima i izvodi put: jedan deo krenuo je ka Dunavu i Gornjoj Meziji, drugi ka Sarmatiji i Poljskoj, pa se naselio u širokim ravnicama „sada nazvanim Lužica", između Labe i Saale. To je, dva i po veka pre Šafarika, cela današnja seobena hipoteza u jednoj rečenici. Razlika prema modernoj raspravi (v. e028) nije u zaključku nego u dokazu: Leunklavije radi sa sazvučjem imena i sa geografijom, a današnja rasprava sa glasovnim zakonima i sa svešću da je i sama rukopisna tradicija tih oblika nesigurna (v. a023). Vredi zabeležiti i ogradu koju vitenberška disputacija tu stavlja: tezu prihvata „radi verovatnoće povezivanja, ne da bi odbranio Ptolomeja i Plinija" — dakle 1675. razlikuje verovatno od dokazanog jasnije nego deo literature koja se na nju danas poziva.',
  link: 'disputed', conf: 'srednja',
  src: ['Leunclavius, Historiae Musulmanae Turcorum libri XVIII (Frankfurt 1591)', 'Krüger–Jetze, Disputatio historica de Serbis (1675), tačka II.2', 'Šafařík, Slovanské starožitnosti (1837)', 'Trubačev, Etnogenez i kultura drevnejših slavjan', 'Loma, Neki slavistički aspekti srpske etnogeneze (1993)']
},
{
  id: 'e044', name: '„Serbi Getae" i Sarmatae Limigantes',
  local: 'Sarmatae Limigantes, Serbi Getae', family: 'srb',
  modern: 'sarmatska ravnica između Dunava i Tise',
  type: 'etnonim', root: 'sarmat', cat: 2, country: 'Srbija / Rumunija', region: 'Banat i Bačka, levo Podunavlje',
  lat: 45.6000, lon: 20.5000,
  attested: 'Amijan Marcelin XVII.12–13 i XIX.11 (ustanak i preseljenje 358–359); izjednačenje sa Srbima kod Aventina, Annales Boiorum; citirano u disputaciji 1675.',
  period: 'Kasna antika',
  etym: 'DRUGA OD DVE NOVOVEKOVNE TEZE O POREKLU. Uz azijske Sirbe po Leunklaviju (v. e043), disputacija iz 1675. beleži i suparničko rešenje: da Srbi potiču od „getskih Srba", a kao trag se navode Limiganti koje Amijan Marcelin pominje i koje je Konstancije II pokorio i preselio. Amijan ih, međutim, zove Sarmatae Limigantes i opisuje sasvim određeno: podložnički sloj sarmatskog stanovništva u ravnici između Dunava i Tise, nasuprot slobodnim Sarmatima, koji se 358. diže na ustanak i 359. biva razbijen i preseljen. Izjednačenje sa Srbima ne počiva ni na jednom jezičkom argumentu — u imenu Limigantes nema /r/ koje je u *sьrbъ deo korena (v. e019), ime nema prihvaćenu etimologiju i najčešće se objašnjava kao latinski nadimak za naseljene uz limes, a sam Amijan nijednom ne upotrebi oblik blizak nizu srb-. U raspravu o Srbima ta tvrdnja ulazi preko Aventinovog autoriteta i preko geografskog poklapanja, uz pomoć samog naziva „Serbi Getae", koji spaja etnonim sa getskim arhaizmom (v. r009). Disputacija tu, izuzetno, ne presuđuje: kaže da „dođe na isto" od koga ime potiče — što je i mera koliko je pitanje 1675. bilo otvoreno.',
  link: 'unrelated', conf: 'srednja',
  src: ['Ammianus Marcellinus XVII.12–13, XIX.11', 'Aventinus, Annales Boiorum (1554)', 'Krüger–Jetze, Disputatio historica de Serbis (1675), tačka II.3', 'Barkóczi–Mócsy, Die römischen Inschriften Ungarns (za sarmatsku ravnicu)', 'Papazoglu, Srednjobalkanska plemena (za metod ocene)']
},
{
  id: 'e045', name: 'Daleminci / Glomači naspram Dalmata',
  local: 'Daleminci, Deleminci, Glomaci', family: 'srb',
  modern: 'okolina Lomača (Lommatzsch), Saksonija',
  type: 'etnonim', root: 'dalmat', cat: 2, country: 'Nemačka', region: 'Saksonija, između Mišnje i Labe',
  lat: 51.1992, lon: 13.3061,
  attested: '929. (Vidukind Korvejski, o osvajanju Gane); Titmar Merzeburški I.3: „regionem quam nos Teutonice Deleminci vocamus, Sclavi autem Glomaci appellant"',
  period: 'Rani srednji vek',
  etym: 'DRUGI, NEZAVISAN PUT KOJIM „DALMATINCI" ULAZE U SRPSKO PITANJE. Daleminci su srpsko pleme oko današnjeg Lomača, između Mišnje i Labe; Titmar izričito objašnjava da je Deleminci nemačko ime, a slovensko Glomači, po izvoru i jezeru Glomuzi. U hronikama XVI i XVII veka nemački oblik se piše i Dalmanci, Delmanz, i tako dolazi u opasnu blizinu imena Dalmata — odakle teza da su lužički Srbi doseljeni iz Dalmacije i Bosne (v. e046). Disputacija iz 1675. tu zabunu ne krije nego je zapisuje kao svoju: „sve nas buni blizina Dalmatinaca sa našim Dalamincima". Za ovu bazu unos je uzoran, jer se ime Dalmata prilepljuje srpskom pitanju DVAPUT i po dva potpuno nepovezana puta: jednom kao vizantijski arhaizam Δαλμάται za Srbe u XII veku (v. r007), drugi put kao nemačka grafija imena jednog lužičkog plemena. Ni jedan ni drugi nisu dokaz o poreklu — a njihovo spajanje daje tvrdnju koja izgleda potkrepljena sa dve strane.',
  link: 'unrelated', conf: 'visoka',
  src: ['Thietmari Merseburgensis Chronicon I.3', 'Widukind Korvejski, Res gestae Saxonicae I.17', 'Eichler–Walther, Historisches Ortsnamenbuch von Sachsen', 'Herrmann, Die Slawen in Deutschland (1985)', 'Krüger–Jetze, Disputatio historica de Serbis (1675), tačka II.3']
},
{
  id: 'e046', name: 'Reineck: lužički Srbi od bosanskih Srba',
  local: 'Zirbi, Sirbi, Sorbs', family: 'srb',
  modern: 'pretpostavljena postojbina po toj tezi',
  type: 'etnonim', root: 'sirb', cat: 1, country: 'Bosna i Hercegovina', region: 'srednja Bosna (tačka je konvencionalna)',
  lat: 44.2000, lon: 18.3000,
  attested: '1570/1576. (Reineck, Von der Meissner anfenglichem Herkommen, str. 97); ponovljeno u disputaciji 1675., tačka II.3',
  period: 'Novi vek',
  etym: 'OBRNUT SMER SEOBE. Rajner Rajnek, govoreći o bosanskim Srbima, tvrdi da su mišnjanski Srbi poreklom od njih — Zirbi, Sirbi, Sorbs — i tu istu tvrdnju disputacija iz 1675. navodi kao ono što se „čini najizvesnijim". Danas je odnos suprotan: Porfirogenit u DAI 32 Srbe na Balkan dovodi sa severa, iz „Bojki" (v. c011), najstarije potvrde imena su severne (Fredegar 631, v. c001; Sorabi 822), a balkansko srpsko ime javlja se vekom kasnije. Teza je, dakle, tačna u tome da su dva srpska imena jedno ime, a naopaka u smeru. Poučno je i odakle joj oslonac: Rajnek je do nje došao preko blizine imena Dalmata i Daleminaca (v. e045), dakle preko homonimije, a ne preko izvora. Unos stoji zato što pokazuje da je učena Evropa lužičke i balkanske Srbe povezala dva veka pre Šafarika i pre svakog modernog nacionalizma — i da je i tada veza išla preko sazvučja.',
  link: 'disputed', conf: 'niska',
  src: ['Reineck (Reineccius Steinhemius), Von der Meissner anfenglichem Herkommen (Leipzig 1570, 1576)', 'Krüger–Jetze, Disputatio historica de Serbis (1675), tačka II.3', 'Constantinus Porphyrogenitus, DAI 32', 'Novaković, Odakle su Srbi došli na Balkansko poluostrvo', 'Ćirković, Srbi među evropskim narodima']
},
{
  id: 'e047', name: 'Cureus: Sorabi kao koloni vojvode Čeha',
  local: 'Gentis Silesiae Annales', family: 'srb',
  modern: 'Glogov (Głogów), Šlezija',
  type: 'etnonim', root: 'sorab', cat: 2, country: 'Poljska', region: 'Dolnošlesko vojvodstvo, Glogov',
  lat: 51.6636, lon: 16.0856,
  attested: '1571. (Joachim Cureus, Gentis Silesiae Annales, Wittenberg)',
  period: 'Novi vek',
  etym: 'TREĆA TEZA: SRPSKO IME KAO DEO ČEŠKE OSNIVAČKE PRIČE. Šleski anali glogovskog lekara Joahima Kureusa vezuju srpsko ime za predanje o vojvodi Čehu: on je doveo naseljenike koji se između Labe i Saale zovu Sorabi i sarmatskog su porekla, a druge poslao ka Baltiku, i to su Vindi. Reč je o učenoj genealoškoj konstrukciji tipa Leh–Čeh–Rus, kakvu Kozma Praški postavlja za Bojemiju, a ne o izvoru; disputacija iz 1675. odbacuje je kao „mnogo manje verovatnu" od meotidskog puta (v. e043). Unos je uvršten zbog jednog opšteg nalaza koji se iz njega vidi: sve tri novovekovne teze o poreklu srpskog imena — azijska, getska i češko-kolonizatorska — počivaju na predanju i na sazvučju, i nijedna ne donosi nov izvor. To je isti obrazac koji se u ovoj bazi vidi kod tribalizma (v. r044): rasprava se vekovima obnavlja nad istim, malobrojnim tekstovima.',
  link: 'disputed', conf: 'visoka',
  src: ['Cureus (Curaeus), Gentis Silesiae Annales (Wittenberg 1571)', 'Krüger–Jetze, Disputatio historica de Serbis (1675), tačka II.3', 'Neugebauer, Historia rerum Polonicarum (1618)', 'Cosmas Pragensis, Chronica Boemorum', 'Popowska-Taborska, Wczesne dzieje Słowian w świetle ich języka (1991)']
},
{
  id: 'e048', name: 'Wend, Dan, Sorb, Bohem, Marcoman, Delmanz — stih pripisan Hajnrihu I',
  local: 'Wend, Sorb, Bohem, Marcoman, Delmanz', family: 'srb',
  modern: 'carsko sedište u Kvedlinburgu',
  type: 'etnonim', root: 'sorb', cat: 2, country: 'Nemačka', region: 'Saksonija-Anhalt, Kvedlinburg',
  lat: 51.7886, lon: 11.1417,
  attested: 'stih iz zbirke Melhiora Goldasta (XVII vek), pripisan Hajnrihu I (919–936); citirano u disputaciji 1675., tačka VI.2',
  period: 'Novi vek',
  etym: 'Disputacija iz 1675. navodi, po Goldastu, stih „starog nepouzdanog germanskog pesnika" stavljen u usta Hajnrihu I: Vend, Dan, Sorb, Bomen, Markoman, Delmanc su moji podanici. Kao izvor za X vek stih ne vredi ništa — novovekovni je prenos poznog speva, a i sama disputacija pesnika naziva nepouzdanim. Vrednost mu je druga i vrlo precizna: u istom nizu Vend, Sorb i Delmanc stoje kao TRI odvojene stavke, dakle učena tradicija oko 1600. te nazive razlikuje, dok ih savremena popularna literatura redovno stapa u jedan (v. v058, e045). Za stvarnu potvrdu imena u ranom srednjem veku v. c001 i c055.',
  link: 'disputed', conf: 'niska',
  src: ['Goldast, Rerum Alamannicarum scriptores / Rerum Bohemicarum scriptores (XVII vek)', 'Krüger–Jetze, Disputatio historica de Serbis (1675), tačka VI.2', 'Widukind Korvejski, Res gestae Saxonicae', 'Lübke, Regesten zur Geschichte der Slaven an Elbe und Oder']
},

/* ==================================================================
   E. DOSIJE „SUAVI": PROKOPIJEVA REČENICA I ŠTA JE OD NJE NAPRAVLJENO
   ================================================================== */
{
  id: 'e049', name: 'Prokopije I.15: „ne oni podložni Francima, nego drugi"',
  local: 'Σουάβοι, Σίσκιοι, Suavia provincia', family: 'srb',
  modern: 'porečje Save, provincija Savia',
  type: 'etnonim', root: 'suav', cat: 2, country: 'Hrvatska / Slovenija', region: 'provincija Savia, od Siscije uz Savu',
  lat: 45.4900, lon: 16.5500,
  attested: 'oko 550. (Prokopije, De bello Gothico I.15: Σίσκιοί τε καὶ Σουάβοι — οὐχ οἱ Φράγγων κατήκοοι, ἀλλὰ παρὰ τούτους ἕτεροι); Kasiodor, Variae 4.49, 5.14–15, 9.8 (possessores Suaviae; ad Dalmatiarum atque Suaviae provincias)',
  period: 'Kasna antika',
  etym: 'KLJUČNA REČENICA CELOG SPORA, I NAJČEŠĆE POGREŠNO NAVOĐENA. Prokopije nabraja narode u zaleđu Venetije: Siskijci i Suavi — „ne oni podložni Francima, nego drugi mimo njih" — drže unutrašnju zemlju, a iza njih su Karni i Norici. Ta ograda u zagradi je najvažniji deo: Prokopije zna DVA skupa koja se latinski i grčki pišu isto, franačke podanike (Alamane, tj. Švabe) i ove druge, pa mora da kaže na koje misli. To pokazuje da „Suavi" u VI veku nije ime jednog naroda nego etiketa; ista etiketa se u istom veku upotrebljava i u trećem smislu, za Alamaniju, i to izričito: Suavia, hoc est Alamannorum patria (Pavle Đakon II.15), patria Suavorum, quae et Alamannorum patria (Ravenski geograf IV.26). Šta su onda Prokopijevi Suavi? Kasiodorova kancelarija na to odgovara sasvim prozaično: Suavia je PROVINCIJA — possessores Suaviae, ad Dalmatiarum atque Suaviae provincias — dakle Savia, panonska provincija na Savi, u gotskoj kancelariji pisana germanskije (v. e005, e050). Ko rečenicu citira bez zagrade i bez Kasiodora, dobija „Suave" koji se pojavljuju tamo gde će se javiti Sloveni; ko je citira celu, dobija stanovnike jedne rimske provincije, imenovane po reci.',
  link: 'unrelated', conf: 'srednja',
  src: ['Prokopije, De bello Gothico I.15 (izd. Haury–Wirth)', 'Cassiodorus, Variae 4.49; 5.14–15; 9.8', 'Pavle Đakon, Historia Langobardorum II.15', 'Geographus Ravennas IV.26', 'Zeuss, Die Deutschen und die Nachbarstämme (1837), str. 589–590', 'Mócsy, Pannonia and Upper Moesia (1974)']
},
{
  id: 'e050', name: 'Zeuss 1837, str. 589: Σουάβοι = žitelji provincije Savia',
  local: 'Die Deutschen und die Nachbarstämme', family: 'srb',
  modern: 'Minhen — izdanje iz 1837.',
  type: 'horonim', root: 'suav', cat: 2, country: 'Nemačka', region: 'Minhen; predmet: Savia i Gotšeje',
  lat: 48.1372, lon: 11.5755,
  attested: '1837. (Kaspar Zeuss, Die Deutschen und die Nachbarstämme, str. 589–590 i 315–317)',
  period: 'Moderno doba',
  etym: 'UNOS O CITIRANJU, NE O LOKALITETU — I O JEDNOJ OMILJENOJ POTKREPI. Zeussova strana 589 redovno se navodi kao naučni oslonac za tvrdnju da Prokopijevi Σουάβοι nisu Švabe, pa dalje, u zagradi koju dodaje onaj ko citira, „dakle Sloveni". Prva polovina je tačna i Zeussova; druga nije, i Zeuss je izričito isključuje. Njegove reči na tom mestu su: Σουάβοι kod Prokopija „nikako se ne mogu tumačiti" kao nemačka kolonija u Gotšeju, jer tim nazivom — koji se izjednačio sa nemačkim narodnim imenom — pisac označava, „kao što sa Σίσκιοι žitelje grada Σίσκια, stanovništvo provincije Savia, od Gota germanskije uobličeno u Suavia". Zeussov zaključak je, dakle, da je reč o žiteljima jedne provincije i o imenu izvedenom od reke, a ne o etnonimu — ni germanskom ni slovenskom. Zeuss uz to na str. 315–317 pokazuje i ono što autohtonističko čitanje preskače: Suevi i Suavi se u VI–VIII veku dosledno javljaju uporedo sa Alamanima i kao njihova zamena, prvi put u obliku sa -a- kod Jordanesa, a labski ostatak istog imena su Nordsuevi (v. e007). Obrazac je isti kao kod Jakoba Grima (v. e018): navodi se tačno zapažanje jednog filologa, a njegov zaključak se u zagradi zameni suprotnim.',
  link: 'unrelated', conf: 'visoka',
  src: ['Zeuss, Die Deutschen und die Nachbarstämme (München 1837), str. 589–590 („die Bevölkerung der Provinz Savia, von den Gothen mehr deutsch geformt Suavia")', 'Zeuss, ibid., str. 315–317 (Suevi/Suavi uporedo sa Alamanima; Nordsuevi na Labi)', 'Zeuss, Grammatica Celtica (1853) — za piščev metod', 'Rübekeil, Suebica (1992)']
},
{
  id: 'e051', name: 'Otfridovo Suâbo-rîhhi i vesobrunsko Suapa',
  local: 'Suâbo rîhhi, Suapa', family: 'srb',
  modern: 'Vajsenburg (Wissembourg), Alzas',
  type: 'etnonim', root: 'sueb', cat: 4, country: 'Francuska', region: 'Alzas, Vajsenburg — Otfridov skriptorij',
  lat: 49.0378, lon: 7.9425,
  attested: 'oko 865. (Otfrid iz Vajsenburga, Evangelienbuch — oblik Suâbo, kako ga navodi literatura XIX veka); vesobrunski rukopis: glosa Suapa za Suevi',
  period: 'Rani srednji vek',
  etym: 'KONTROLNI OBLIK ZA GLASOVNI ZAKON. Otfridovo starovisokonemačko Suâbo („Švab") i vesobrunska glosa Suapa najstariji su domaći, neposredni zapisi imena — nisu latinske ni grčke transkripcije nego reč u živom jeziku onih koji su se tako zvali. Zbog toga imaju posebnu težinu u ovom sporu, i to na neočekivanoj strani: u autohtonističkoj literaturi Otfridovo Suâbo-rîhhi navodi se da bi se pokazalo kako antički Suevi nisu isto što i kasniji Švabi (i to je ispravno, v. e049), ali isti oblik istovremeno pokazuje da u tom imenu NEMA nikakvog /r/ — ni u IX veku, ni u pragermanskom *swēbaz, ni u današnjem Schwabe. Ako bi se pretpostavilo da je prvobitni oblik imao /r/ (kako traži izjednačenje sa Srbima), morao bi se objasniti njegov gubitak u celom nizu Suebi > Suâbo > Schwabe, a takvog gubitka nemačka istorijska gramatika ne poznaje. Rečeno kratko: oblik koji se navodi kao potkrepa istovremeno je i najjasniji protivdokaz.',
  link: 'unrelated', conf: 'visoka',
  src: ['Otfrid von Weissenburg, Evangelienbuch (izd. Erdmann, ATB 49)', 'Zeuss, Die Deutschen und die Nachbarstämme (1837), str. 316 (vesobrunska glosa Suapa)', 'Kluge, Etymologisches Wörterbuch der deutschen Sprache, s.v. Schwabe', 'Braune–Reiffenstein, Althochdeutsche Grammatik', 'Rübekeil, Suebica (1992)']
},
{
  id: 'e052', name: '„Gde Suevi nestanu, javljaju se Slavi" — argument iz odsustva',
  local: 'argumentum ex silentio', family: 'srb',
  modern: 'ušće Saale u Labu — granica dvaju imena',
  type: 'etnonim', root: 'sueb', cat: 2, country: 'Nemačka', region: 'Barbi, ušće Saale u Labu',
  lat: 51.9700, lon: 11.8800,
  attested: 'teza panslovenske istoriografije XIX veka (Šembera 1868, Kentšinjski, Kujot); građa protiv nje: Grgur iz Tura 568, Anali iz Meca 748, Fuldski anali 852, Fredegar 631',
  period: 'Moderno doba',
  etym: 'NAJSNAŽNIJI OBLIK IZJEDNAČENJA I NJEGOVA PROVERA. Argument glasi: Suevi iz izvora nestaju oko 500, Slaveni se javljaju odmah potom na istom prostoru, a o njihovom doseljavanju nema nijedne vesti — dakle to su isti ljudi pod novim imenom. Kao postavka pitanja on je legitiman i vredniji od golog sazvučja, jer se poziva na hronologiju i na tišinu izvora. Provera ga, međutim, ne potvrđuje na jednom jedinom mestu na kome se može izvesti — na Labi i Saali, gde se oba imena mogu pratiti u istim kancelarijama. Suevi tu ne nestaju: Grgur iz Tura beleži da Franci 568. u opustelu saksonsku zemlju naseljavaju Suavos et alias gentes, Vidukind ih zna kao Suavi Transbadani sa posebnim pravom, Anali iz Meca ih pominju 748, Fuldski 852 — dakle dva i po veka posle pretpostavljenog nestanka, i to kao suseda Srba, ne kao njih (v. e007). Istovremeno Fredegar u istoj hronici i u istoj godini razlikuje Winide i Surbe (v. c001, v008), a otonske povelje razlikuju Švapsku župu od Serimunta (v. e006, e008). Tišina o doseljavanju je stvarna i zanimljiva, ali tišina nije podatak: iz nje se sme izvesti zahtev za objašnjenjem, a ne izjednačenje koje pisana građa istog prostora izričito obara. Vredi dodati i simetriju: ova teza je proizvod panslovenske politike XIX veka kao što je ilirska teza proizvod albanske (v. r043) — i obe se proveravaju istim merilom, jezičkom građom, koja je u ovom slučaju germanska (v. e017, e051).',
  link: 'unrelated', conf: 'srednja',
  src: ['Šembera, Západní Slované v pravěku (Vídeň 1868)', 'Kętrzyński, O Słowianach mieszkających niegdyś między Renem a Łabą', 'Grgur iz Tura, Historia Francorum IV–V', 'Widukind Korvejski, Res gestae Saxonicae; Annales Mettenses a. 748; Annales Fuldenses a. 852', 'Fredegarii Chronicon IV.48 i IV.68', 'Popowska-Taborska, Wczesne dzieje Słowian w świetle ich języka (1991)']
},
{
  id: 'e053', name: 'Vicos Suavos — kuda su otišli panonski Suavi (568)',
  local: 'Gepidos, Vulgares, Sarmatas, Pannonios, Suavos, Noricos', family: 'srb',
  modern: 'severna Italija — langobardska sela',
  type: 'etnonim', root: 'suav', cat: 4, country: 'Italija', region: 'Furlanija i Padska nizija; predstavna tačka Čedad (Cividale del Friuli)',
  lat: 46.0942, lon: 13.4327,
  attested: '568. (događaj); oko 790. (Pavle Đakon, Historia Langobardorum II.26: „Unde usque hodie eorum in quibus habitant vicos Gepidos, Vulgares, Sarmatas, Pannonios, Suavos, Noricos... appellamus")',
  period: 'Rani srednji vek',
  etym: 'ODGOVOR NA PITANJE „GDE SU SUEVI NESTALI". Nisu nestali — odvedeni su, i to je zapisano. Pavle Đakon nabraja narode koje je Alboin 568. poveo sa sobom iz Panonije u Italiju i dodaje da se u njegovo vreme, dva veka kasnije, sela u kojima žive još uvek zovu gepidskim, bugarskim, sarmatskim, panonskim, SUAVSKIM i noričkim. U istoj knjizi, dvadeset glava ranije, stoji i obrnut smer: pošto su Sasi otišli sa Alboinom, franački kraljevi Hlotar i Sigibert naselili su Suave i druge narode u zemlju koju su Sasi napustili (II.6) — a odatle Švapska župa i Severni Švabi severno od Harca (v. e006, e007). Jedne iste godine, dakle, jedan isti izvor beleži dva pomeranja Suava, u dva suprotna pravca i sa imenima vladara koji su ih izveli. Tvrdnja da oko 500. „Suevi nestaju a da se o seobi ništa ne zna" (v. e052) time gubi svoju premisu: o pomeranjima se zna, zapisana su, i ime je otišlo sa ljudima — u Italiju kao naziv sela, u Saksoniju kao naziv župe.',
  link: 'unrelated', conf: 'niska',
  src: ['Pavle Đakon, Historia Langobardorum II.6 i II.26 (MGH SS rer. Lang.)', 'Grgur iz Tura, Historia Francorum IV–V', 'Jordanes, Getica 273–274', 'Pohl, Die Awaren (1988)', 'Christie, The Lombards (1995)']
},
{
  id: 'e054', name: 'Albis i Sala — voda starija od naselja',
  local: 'Albis, Sala', family: 'srb',
  modern: 'Laba i Saala',
  type: 'hidronim', root: 'sorb', cat: 2, country: 'Nemačka', region: 'Saksonija-Anhalt, Saala kod Merzeburga',
  lat: 51.3550, lon: 11.9930,
  attested: 'Albis od I veka (Strabon, Tacit, Plinije); Sala u franačkim izvorima od VIII veka; slovenski oikonimski sloj od IX–XII veka u ispravama',
  period: 'Antika',
  etym: 'SLOJEVITOST KAO DOKAZ, U SAMOM SREDIŠTU SRPSKOG KORPUSA. U zemlji koja je od VII veka srpska, dve najveće reke ne nose slovenska imena: Albis i Sala su pretslovenski, staroevropski i germanski hidronimi, zabeleženi vekovima pre prvog pomena Srba. Naselja su, naprotiv, gotovo sva slovenska, prepoznatljiva po sufiksima -itz i -ow (v. c006, c007). Taj raspored — stara voda, nova naselja — nije slučajan nego je uobičajen otisak stanovništva koje ulazi u već imenovan predeo: reke se preuzimaju od zatečenih, jer ih zna i onaj ko prolazi, a sela se imenuju iznova, jer ih pravi onaj ko ostaje. Za pitanje o Suebima to je merljiv nalaz: da je reč o jednom istom stanovništvu koje je samo promenilo ime u tuđim spisima, imenski sloj bi bio JEDAN, a on je dvostruk i po starosti i po jezičkoj pripadnosti. Isto pravilo drži i na jugu, gde su Sava, Drava i Drina pretslovenske a sela slovenska, i zato je u ovoj bazi hidronim uvek jači svedok od oikonima.',
  link: 'unrelated', conf: 'visoka',
  src: ['Eichler, Slawische Ortsnamen zwischen Saale und Neiße', 'Eichler–Walther, Historisches Ortsnamenbuch von Sachsen (2001)', 'Udolph, Namenkundliche Studien zum Germanenproblem (1994)', 'Greule, Deutsches Gewässernamenbuch (2014)', 'Herrmann, Die Slawen in Deutschland (1985)']
}

);
