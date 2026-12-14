/* PORODICA: PAL — Paleobalkanski narodi i iz njih izvedena geografija
 *
 * Ovo su STVARNI gvozdenodopski narodi Balkana, njihove teritorije i rimske
 * provincije i gradovi izvedeni iz tih imena. Porodicu treba čitati zajedno sa
 * porodicom ARH (arhaizirajući egzonimi) i strogo odvojeno od nje: ista imena —
 * Tribali, Mizijci, Dardanci — stižu do savremene rasprave o Srbima dvama
 * potpuno nepovezanim putevima, i njihovo brkanje je izvor tvrdnje da Srbi
 * potiču od Tribala.
 *
 * Sudbina ovih naroda nije bilo poslovenjavanje nego ROMANIZACIJA (severno od
 * Jirečekove linije) odnosno HELENIZACIJA (južno od nje). Njihovi jezički
 * potomci su Vlasi i Aromuni, delimično i Albanci — ne Sloveni.
 *
 * Ono što jeste prešlo Slovenima jesu IMENA MESTA, i to preko romanskih
 * govornika kao posrednika: Naissus → Niš, Scupi → Skopje, Ulpiana → Lipljan,
 * Doclea → Duklja, Astibo → Štip, Serdica → Sredec. To je jedini dokaziv oblik
 * kontinuiteta i ova porodica postoji da bi ga učinila vidljivim.
 *
 * Polje `link` ovde meri vezu sa etnonimom same porodice: `direct` znači da je
 * ime izvedeno iz paleobalkanskog etnonima (Dardania < Dardani), `unrelated`
 * da je reč o imenu mesta koje sa etnonimom nema veze (Naissus, Scupi).
 * Polje `group` daje jezičku pripadnost naroda.
 */
window.HIDROTOP = window.HIDROTOP || { places: [] };
window.HIDROTOP.places.push(

/* ==================================================================
   A. CENTRALNI BALKAN — TRAČKO-MEZIJSKI I DARDANSKI KRUG
   ================================================================== */
{
  id: 'p001', name: 'Triballi (Τριβαλλοί)', local: 'Τριβαλλοί / Triballi', family: 'pal',
  modern: 'dolina Južne i Velike Morave, Timok, Porečje Iskra',
  type: 'etnonim', root: 'tribal', group: 'tracka', cat: 1, country: 'Srbija / Bugarska', region: 'između Morave i Iskra',
  lat: 43.6000, lon: 22.3000, attested: 'oko 424. p.n.e. (Herodot IV.49); Tukidid II.96; Teopomp', period: 'Antika',
  etym: 'STOŽERNI UNOS PORODICE. Tribali su bili moćan tračko-mezijski narod centralnog Balkana, prvi put pomenut kod Herodota kao stanovnici Tribalske ravnice kroz koju teče Angros (Južna Morava). Godine 424. p.n.e. potukli su odrisku vojsku Sitalka, 376. prodrli do Abdere, a 339. su naneli poraz Filipu II Makedonskom pri povratku iz skitskog pohoda i ranili ga u nogu; Aleksandar Veliki ih je pokorio 335. p.n.e. u pohodu preko Hemusa. Rimljani su ih konačno slomili do 29. p.n.e. (pohod Marka Licinija Krasa) i uklopili u Meziju. Posle I veka n.e. Tribali kao politički činilac nestaju; ime preživljava samo kao ime rimskog civitas i kasnije kao ČISTO KNJIŽEVNA reč. KRITIČNO: sve što vizantijski pisci od XI veka pišu o „Tribalima" odnosi se na Srbe i pripada porodici ARH, a ne ovom unosu. Između stvarnih Tribala (nestali oko I veka) i Halkokondilovih „Tribala" (XV vek) stoji hiljadu godina i nijedan dokaz kontinuiteta stanovništva ili jezika.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot IV.49', 'Tukidid II.96', 'Diodor XV.36', 'Arijan, Anabaza I.1–4', 'Papazoglu, Srednjobalkanska plemena u predrimsko doba (1969)', 'Fanula Papazoglu, The Central Balkan Tribes in Pre-Roman Times (1978)']
},
{
  id: 'p002', name: 'Triballia / Τριβαλλική', local: 'Triballia', family: 'pal',
  modern: 'istočna Srbija i severozapadna Bugarska',
  type: 'horonim', root: 'tribal', group: 'tracka', cat: 1, country: 'Srbija / Bugarska', region: 'Timočka krajina, Vidinsko',
  lat: 43.8000, lon: 22.6000, attested: 'IV vek p.n.e. (Teopomp); rimski civitas Triballorum', period: 'Antika',
  etym: 'Oblast Tribala. Pod Rimom postaje civitas Triballorum u sastavu Mezije, sa središtem verovatno u Ratiariji (Arčar kod Vidina), koja od Trajana postaje colonia Ulpia Traiana Ratiaria i kasnije prestonica provincije Dacia Ripensis. Horonim je za ovu bazu važan iz jednog razloga: on je jedina karika koja povezuje stvarne Tribale sa vizantijskim Τριβαλλία kojim se od XII veka označava Srbija. Ali karika je isključivo GEOGRAFSKA i KNJIŽEVNA — vizantijski pisci uzimaju antički naziv oblasti i primenjuju ga na narod koji tu zatiču, po istom obrascu po kome Bugare zovu Mizijcima a Mađare Peoncima.',
  link: 'direct', conf: 'srednja',
  src: ['Teopomp, FGrH 115', 'Ptolomej, Geographia III.9', 'Papazoglu, Srednjobalkanska plemena', 'Mócsy, Pannonia and Upper Moesia (1974)']
},
{
  id: 'p003', name: 'Moesi (Μοισοί / Mysi)', local: 'Μυσοί / Moesi', family: 'pal',
  modern: 'severna Bugarska između Dunava i Balkana',
  type: 'etnonim', root: 'moes', group: 'tracka', cat: 1, country: 'Bugarska / Srbija', region: 'Podunavlje između Timoka i Jantre',
  lat: 43.6000, lon: 24.5000, attested: '29. p.n.e. (Kasije Dion LI.23); Strabon VII.3.2', period: 'Antika',
  etym: 'Tračko pleme donjeg Podunavlja po kome je nazvana provincija Mezija. Strabon izričito tvrdi da su evropski Mezi i maloazijski Mizijci (Μυσοί) isti narod razdvojen seobom preko Bospora — tvrdnja koju moderna nauka odbacuje, ali koja je u antici bila opšte mesto i koja je omogućila kasniju vizantijsku zamenu Μοισοί / Μυσοί. Ta zamena je presudna za ovu bazu: kada Ana Komnina i Nikita Honijat Bugare zovu Μυσοί, oni se pozivaju upravo na taj Strabonov identitet imena, a ne na bilo kakvo znanje o poreklu Bugara. Mezi su romanizovani već u II veku; Mezija je kasnije jedno od jezgara balkanskog romaniteta.',
  link: 'direct', conf: 'visoka',
  src: ['Strabon VII.3.2, XII.3.3', 'Kasije Dion LI.23–27', 'Plinije, NH III.149', 'Mócsy, Gesellschaft und Romanisation in der römischen Provinz Moesia Superior (1970)']
},
{
  id: 'p004', name: 'Moesia (provincija)', local: 'Provincia Moesia', family: 'pal',
  modern: 'Srbija, severna Bugarska, delovi Makedonije',
  type: 'horonim', root: 'moes', group: 'romanska', cat: 1, country: 'Srbija / Bugarska', region: 'Podunavlje južno od Dunava',
  lat: 43.9000, lon: 22.0000, attested: 'oko 6. n.e. (uspostavljena kao provincija)', period: 'Antika',
  etym: 'Rimska provincija imenovana po Mezima, obrazovana pod Avgustom i Tiberijem posle Krasovih pohoda. Obuhvatala je čitav pojas južno od Dunava od ušća Save do Crnog mora. Onomastički je važna kao školski primer izvođenja provincijskog imena iz etnonima pokorenog naroda — isti obrazac daje Dardaniju, Dalmaciju, Panoniju, Trakiju i Dakiju. Domicijan je 86. deli na Gornju i Donju Meziju.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.149', 'Ptolomej III.9–10', 'CIL III', 'Mócsy, Pannonia and Upper Moesia']
},
{
  id: 'p005', name: 'Moesia Superior', local: 'Moesia Superior', family: 'pal',
  modern: 'centralna i istočna Srbija, severna Makedonija, Kosovo',
  type: 'horonim', root: 'moes', group: 'romanska', cat: 1, country: 'Srbija / Severna Makedonija', region: 'Pomoravlje, Kosovo, Skopska kotlina',
  lat: 43.3000, lon: 21.4000, attested: '86. n.e. (Domicijanova podela)', period: 'Antika',
  etym: 'Gornja Mezija — provincija sa središtem u Viminacijumu, koja obuhvata Pomoravlje, Kosovo i Skopsku kotlinu, dakle teritorije Tribala, Dardanaca, Mezā i Skordiska. Njena romanizacija u II–IV veku presudna je za ovu bazu: upravo tu nastaje sloj romanskih govornika preko kojih će antička imena gradova (Naissus, Scupi, Ulpiana, Horreum Margi) preći u slovenske oblike Niš, Skopje, Lipljan, Ćuprija. Kontinuitet je jezički posredan, nikako etnički neposredan.',
  link: 'direct', conf: 'visoka',
  src: ['Ptolomej III.9', 'Notitia Dignitatum, Or. XLI', 'Mócsy, Gesellschaft und Romanisation', 'Petrović, Inscriptions de la Mésie Supérieure']
},
{
  id: 'p006', name: 'Moesia Inferior', local: 'Moesia Inferior', family: 'pal',
  modern: 'severna Bugarska i Dobrudža',
  type: 'horonim', root: 'moes', group: 'romanska', cat: 1, country: 'Bugarska / Rumunija', region: 'Donje Podunavlje, Dobrudža',
  lat: 43.6000, lon: 26.5000, attested: '86. n.e. (Domicijanova podela)', period: 'Antika',
  etym: 'Donja Mezija sa središtem u Tomisu i Durostorumu; obuhvata donji tok Dunava do Crnog mora. Ovde je romanizacija bila slabija nego u Gornjoj Meziji, a grčki gradovi na obali (Tomis, Kalatis, Istros) zadržali su helenski karakter — to je jedan od razloga zbog kojih Jirečekova linija ovde skreće ka severu.',
  link: 'direct', conf: 'visoka',
  src: ['Ptolomej III.10', 'Notitia Dignitatum, Or. XL', 'Velkov, Cities in Thrace and Dacia in Late Antiquity']
},
{
  id: 'p007', name: 'Dacia Ripensis', local: 'Dacia Ripensis', family: 'pal',
  modern: 'severozapadna Bugarska i istočna Srbija',
  type: 'horonim', root: 'dak', group: 'romanska', cat: 1, country: 'Bugarska / Srbija', region: 'Podunavlje od Timoka do Ciborusa',
  lat: 43.8500, lon: 22.9000, attested: 'oko 271–275. (Aurelijanova reorganizacija)', period: 'Kasna antika',
  etym: 'Kada je Aurelijan oko 271. napustio Trajanovu Dakiju severno od Dunava, ime provincije preneto je JUŽNO od reke, na teritoriju odsečenu od Mezije, sa prestonicom u Ratiariji. To je onomastički vrlo poučan slučaj: ime izvedeno iz etnonima Dačana nastavlja da postoji na prostoru na kome Dačani nikada nisu živeli. Isti mehanizam — ime preživljava seobu i menja referenta — objašnjava zašto se iz postojanja imena nikada ne sme zaključivati o postojanju naroda.',
  link: 'direct', conf: 'visoka',
  src: ['Eutropije IX.15', 'Notitia Dignitatum', 'Velkov, Cities in Thrace and Dacia in Late Antiquity']
},
{
  id: 'p008', name: 'Dacia Mediterranea', local: 'Dacia Mediterranea', family: 'pal',
  modern: 'jugoistočna Srbija i zapadna Bugarska',
  type: 'horonim', root: 'dak', group: 'romanska', cat: 1, country: 'Srbija / Bugarska', region: 'Niš, Sofija, Pirot',
  lat: 42.9000, lon: 22.6000, attested: 'oko 275. (Aurelijanova reorganizacija)', period: 'Kasna antika',
  etym: 'Druga polovina „prenete" Dakije, sa prestonicom u Serdici (v. b002) i sa Naissusom kao drugim središtem. Time se u kasnoj antici u samom srcu Balkana našla provincija sa dačkim imenom, čije stanovništvo nisu bili Dačani nego romanizovani Dardanci, Mezi i Tribali. Justinijan I, rođen u Tauresiumu kod Skoplja, obrazovaće 535. iz ovog prostora Iustiniana Prima i njoj podređene provincije.',
  link: 'direct', conf: 'visoka',
  src: ['Hierokle, Synekdemos', 'Notitia Dignitatum', 'Iustiniani Novella XI (535)', 'Velkov, Cities in Thrace and Dacia']
},
{
  id: 'p009', name: 'Dardani (Δαρδάνιοι)', local: 'Δαρδάνιοι / Dardani', family: 'pal',
  modern: 'Kosovo, Skopska kotlina, južna Srbija',
  type: 'etnonim', root: 'dardan', group: 'neutvrdjena', cat: 1, country: 'Kosovo / Severna Makedonija / Srbija', region: 'Kosovo i Metohija, Skopska kotlina, Pčinja',
  lat: 42.6000, lon: 21.3000, attested: '284. p.n.e. (Justin XXIV.4); Livije, Polibije, Strabon', period: 'Antika',
  etym: 'Najznačajniji narod centralnog Balkana i jedini čija jezička pripadnost do danas nije rešena. Antički izvori ih naizmenično svrstavaju među Ilire i među Tračane, a onomastička građa je izmešana: zapadna Dardanija daje pretežno ilirska lična imena, istočna tračka. Papazoglu i Katičić zato govore o dardanskom kao o zasebnoj oblasti između dva jezička kruga. Dardanci su vodili duge ratove sa Makedonijom, pobedili Kelte 279. p.n.e., a Rim ih pokorava 28. p.n.e. Ime se najčešće izvodi iz indoevropskog *dhereg- „mutan, taman" ili se povezuje sa albanskim dardhë „kruška" — poslednje je popularno u albanskoj istoriografiji, ali je fonetski moguće i etnički nedokazivo. NAPOMENA: trojanski Dardanci Homerovog epa nemaju veze sa balkanskim; podudarnost imena je stara zagonetka bez rešenja.',
  link: 'direct', conf: 'visoka',
  src: ['Strabon VII.5.7', 'Livije XXVI–XLV', 'Papazoglu, Srednjobalkanska plemena (1969)', 'Katičić, Ancient Languages of the Balkans (1976)', 'Wilkes, The Illyrians (1992)']
},
{
  id: 'p010', name: 'Dardania (provincija)', local: 'Provincia Dardania', family: 'pal',
  modern: 'Kosovo i severna Makedonija',
  type: 'horonim', root: 'dardan', group: 'romanska', cat: 1, country: 'Kosovo / Severna Makedonija', region: 'Kosovo, Skopska kotlina',
  lat: 42.5000, lon: 21.2000, attested: 'oko 293. (Dioklecijanova reorganizacija)', period: 'Kasna antika',
  etym: 'Provincija obrazovana pod Dioklecijanom izdvajanjem iz Gornje Mezije, sa prestonicom u Skupima, kasnije u Iustiniani Primi. Ime je izvedeno neposredno iz etnonima Dardani. Horonim je preživeo antiku: srednjovekovni vizantijski i latinski pisci povremeno ga koriste za Kosovo, a od XX veka postaje političko-simbolički naziv u albanskoj upotrebi. Taj poslednji sloj je novovekovni i pripada istoj vrsti pojava kao vizantijsko „Tribalija" za Srbiju — oživljavanje antičkog horonima, ne dokaz kontinuiteta.',
  link: 'direct', conf: 'visoka',
  src: ['Hierokle, Synekdemos 655', 'Notitia Dignitatum', 'Iustiniani Novella XI', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p011', name: 'Scordisci (Σκορδίσκοι)', local: 'Scordisci', family: 'pal',
  modern: 'Beograd, Srem, Pomoravlje',
  type: 'etnonim', root: 'skordisk', group: 'keltska', cat: 1, country: 'Srbija', region: 'ušće Save u Dunav, Srem, Braničevo',
  lat: 44.8000, lon: 20.4500, attested: 'oko 279. p.n.e. (posle keltskog pohoda na Delfe); Strabon VII.5.2', period: 'Antika',
  etym: 'Keltski narod nastao posle propalog pohoda na Delfe 279. p.n.e., koji se naselio na ušću Save u Dunav i osnovao Singidunum. Strabon ih deli na Velike i Male Skordiske. Vekovima su bili glavna sila centralnog Balkana i najozbiljniji protivnik Rima u ovim krajevima do poraza 15. p.n.e. Onomastički su presudni za razumevanje sloja imena na -dunum (Singidunum, Noviodunum, Sorviodunum) — keltski dūnon „utvrđenje" gradi imena od Britanije do Male Azije i jedan je od najproduktivnijih generatora fonetski varljivih toponima u ovoj bazi (v. z-unose za Sorviodunum).',
  link: 'direct', conf: 'visoka',
  src: ['Strabon VII.5.2, VII.5.12', 'Livije, Periochae 63', 'Papazoglu, Srednjobalkanska plemena', 'Todorović, Skordisci (1974)']
},
{
  id: 'p012', name: 'Timachi', local: 'Timachi', family: 'pal',
  modern: 'sliv Timoka',
  type: 'etnonim', root: 'timah', group: 'tracka', cat: 1, country: 'Srbija', region: 'Timočka krajina, Knjaževac—Zaječar',
  lat: 43.8500, lon: 22.2000, attested: '33. p.n.e. (Plinije, NH III.149)', period: 'Antika',
  etym: 'Malo tračko pleme u slivu Timoka, poznato iz Plinijevog popisa mezijskih naroda i iz natpisa (civitas Timachorum). Ime naroda i ime reke stoje u istom odnosu koji je u paleobalkanskoj onomastici pravilo, a ne izuzetak: hidronim je stariji, etnonim izveden iz njega. Timacus > Timok jedan je od najčistijih primera neprekinutog prenosa hidronima kroz romanski u slovenski na tlu Srbije.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.149', 'CIL III 8261', 'Papazoglu, Srednjobalkanska plemena', 'Loma, Toponimija Banjske hrisovulje']
},
{
  id: 'p013', name: 'Picensii', local: 'Picensii', family: 'pal',
  modern: 'severoistočna Srbija / severozapadna Bugarska',
  type: 'etnonim', root: 'trak', group: 'tracka', cat: 1, country: 'Srbija / Bugarska', region: 'Ključ, Negotinska krajina',
  lat: 44.0500, lon: 22.6000, attested: '33. p.n.e. (Plinije, NH III.149)', period: 'Antika',
  etym: 'Jedno od plemena iz Plinijevog popisa Mezije, uz Tribale, Timahe, Dardance i Mezе. O njima se gotovo ništa ne zna osim imena i položaja — što je tipično za većinu paleobalkanskih naroda i važan metodološki podsetnik: spisak plemena kod Plinija i Ptolomeja nije etnografski opis nego poreski i administrativni popis civitates, i iz njega se ne sme izvoditi zaključak o jeziku ili identitetu.',
  link: 'direct', conf: 'niska',
  src: ['Plinije, NH III.149', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p014', name: 'Dentheletae (Δανθηλῆται)', local: 'Δανθηλῆται', family: 'pal',
  modern: 'gornji tok Strume, Ćustendil',
  type: 'etnonim', root: 'dentelet', group: 'tracka', cat: 1, country: 'Bugarska', region: 'Kjustendilska kotlina, gornja Struma',
  lat: 42.2800, lon: 22.6800, attested: '89. p.n.e. (Livije, Periochae 76); Kasije Dion LI.22', period: 'Antika',
  etym: 'Tračko pleme gornje Strume, saveznici Rima protiv Bastarna i Skordiska. Njihovo središte Pautalia (danas Ćustendil) postalo je pod Trajanom Ulpia Pautalia. Ime Pautalia > slovensko Velbužd nije preživelo, za razliku od Serdice > Sredec: to pokazuje da prenos antičkog imena nije bio pravilo nego posledica postojanja neprekinute romanske zajednice na tom mestu.',
  link: 'direct', conf: 'visoka',
  src: ['Kasije Dion LI.22–25', 'Ptolomej III.11', 'Papazoglu, Srednjobalkanska plemena', 'Gerov, Beiträge zur Geschichte der römischen Provinzen Moesien und Thrakien']
},
{
  id: 'p015', name: 'Maedi (Μαῖδοι)', local: 'Μαῖδοι / Maedi', family: 'pal',
  modern: 'srednji tok Strume, Sandanski—Blagoevgrad',
  type: 'etnonim', root: 'maid', group: 'tracka', cat: 1, country: 'Bugarska', region: 'srednja Struma, Pirin',
  lat: 41.6000, lon: 23.2000, attested: '211. p.n.e. (Livije XXVI.25)', period: 'Antika',
  etym: 'Ratoborno tračko pleme srednje Strume, poznato po pohodima na Makedoniju. Prema jednoj tradiciji (Apijan, Plutarh) iz Meda potiče Spartak. Rimljani ih pokoravaju u I veku p.n.e. Grad Medi u njihovoj oblasti nosi ime naroda — obrnut smer od uobičajenog, gde narod uzima ime po reci.',
  link: 'direct', conf: 'srednja',
  src: ['Livije XXVI.25, XL.22', 'Apijan, Bella Civilia I.116', 'Plutarh, Crassus 8', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p016', name: 'Agrianes (Ἀγρίανες)', local: 'Ἀγρίανες', family: 'pal',
  modern: 'gornja Struma, Ćustendil—Kriva Palanka',
  type: 'etnonim', root: 'agrijan', group: 'tracka', cat: 1, country: 'Bugarska / Severna Makedonija', region: 'izvorište Strume, Osogovo',
  lat: 42.1000, lon: 22.7000, attested: 'V–IV vek p.n.e. (Herodot V.16; Arijan)', period: 'Antika',
  etym: 'Peonsko ili tračko pleme izvorišta Strume, najpoznatije kao elitna laka pešadija Aleksandra Velikog — Agrijani su u Arijanovoj Anabazi najpouzdanija jedinica makedonske vojske. Njihova pripadnost je sporna upravo kao i dardanska: Herodot ih smešta među Peonce, Strabon među Tračane. To kolebanje je pravilo u zoni između Vardara i Strume i najbolji dokaz da su antički etnički spiskovi administrativni, a ne jezički.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot V.16', 'Arijan, Anabaza I.5, IV.25', 'Strabon VII fr. 36', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p017', name: 'Bessi (Βέσσοι)', local: 'Βέσσοι / Bessi', family: 'pal',
  modern: 'Rodopi, oblast Plovdiva i Pazardžika',
  type: 'etnonim', root: 'bes', group: 'tracka', cat: 1, country: 'Bugarska / Grčka', region: 'Rodopi, gornja Marica',
  lat: 41.9000, lon: 24.4000, attested: 'V vek p.n.e. (Herodot VII.111)', period: 'Antika',
  etym: 'Najbrojnije rodopsko pleme, kod Herodota sveštenički rod pri Dionisovom proročištu. Za ovu bazu presudni su iz jednog razloga: BESI SU JEDINI PALEOBALKANSKI NAROD ZA KOJI POSTOJI POTVRDA DA SE NJIHOV JEZIK PISAO. U VI veku Jovan iz Efesa i Kirilo Skitopoljski beleže monahe koji u palestinskim manastirima služe „bessa lingua", a postojao je i prevod liturgije na besijski. To je najbliže što imamo dokazu da je neki tračko-dački jezik preživeo u kasnoj antici — i istovremeno dokaz da je do VII veka i on nestao, jer posle toga o njemu nema ni traga.',
  link: 'direct', conf: 'visoka',
  src: ['Herodot VII.111', 'Strabon VII.5.12', 'Kirilo Skitopoljski, Vita Sabae', 'Velkov, Cities in Thrace and Dacia', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p018', name: 'Odrysae (Ὀδρύσαι)', local: 'Ὀδρύσαι', family: 'pal',
  modern: 'Trakija — Marička nizija',
  type: 'etnonim', root: 'odriz', group: 'tracka', cat: 1, country: 'Bugarska / Turska / Grčka', region: 'dolina Marice, Kazanlački basen',
  lat: 42.6200, lon: 25.4000, attested: 'oko 470. p.n.e. (Herodot IV.92; Tukidid II.29)', period: 'Antika',
  etym: 'Vodeće tračko pleme i nosilac Odriskog kraljevstva, najmoćnije tračke države (V–I vek p.n.e.), sa prestonicama u Seutopolisu i kasnije u Kabylе. Rim ga ukida 45/46. n.e. i obrazuje provinciju Trakiju. Odrisi su primer paleobalkanskog naroda sa razvijenom državnošću, pismenošću na grčkom i monetarnim sistemom — što čini još upadljivijim to da od njihovog jezika nije ostalo ništa osim ličnih imena i glosa.',
  link: 'direct', conf: 'visoka',
  src: ['Tukidid II.29, II.95–101', 'Herodot IV.92', 'Diodor XII.50', 'Archibald, The Odrysian Kingdom of Thrace (1998)']
},
{
  id: 'p019', name: 'Thraces (Θρᾷκες)', local: 'Θρᾷκες / Thraces', family: 'pal',
  modern: 'Bugarska, evropska Turska, severna Grčka',
  type: 'etnonim', root: 'trak', group: 'tracka', cat: 1, country: 'Bugarska / Turska / Grčka', region: 'Trakija',
  lat: 42.0000, lon: 25.5000, attested: 'VIII vek p.n.e. (Homer, Ilijada II.844)', period: 'Antika',
  etym: 'Krovno ime za desetine plemena između Dunava, Egeja i Crnog mora; kod Herodota „najbrojniji narod na svetu posle Indijaca, i kad bi njima vladao jedan čovek, bili bi nepobedivi". Tračani su romanizovani i helenizovani tokom prvih vekova naše ere; poslednji trag jezika su Besi u VI veku. Za ovu bazu Tračani su važni kao kontrolni slučaj: to je narod sa ogromnim onomastičkim tragom i bez ijednog potomka koji sebe tako naziva — najbolji mogući dokaz da ime i narod nisu ista stvar.',
  link: 'direct', conf: 'visoka',
  src: ['Homer, Ilijada II.844', 'Herodot V.3', 'Strabon VII', 'Detschew, Die thrakischen Sprachreste (1957)', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p020', name: 'Thracia (provincija)', local: 'Provincia Thracia', family: 'pal',
  modern: 'južna Bugarska, evropska Turska, Zapadna Trakija',
  type: 'horonim', root: 'trak', group: 'grcka', cat: 1, country: 'Bugarska / Turska / Grčka', region: 'Trakija',
  lat: 41.9000, lon: 25.9000, attested: '46. n.e. (Klaudijeva aneksija)', period: 'Antika',
  etym: 'Provincija obrazovana ukidanjem Odriskog kraljevstva. Za razliku od Mezije i Dardanije, Trakija ostaje pretežno grčkojezična — ona leži JUŽNO od Jirečekove linije. Ta razlika objašnjava zašto se antička imena gradova u Meziji prenose Slovenima preko romanskog (Naissus > Niš), a u Trakiji preko grčkog (Φιλιππούπολις > Plovdiv < trač. Pulpudeva).',
  link: 'direct', conf: 'visoka',
  src: ['Tacit, Anali', 'Ptolomej III.11', 'Jireček, Die Romanen in den Städten Dalmatiens (1901–04)', 'Velkov, Cities in Thrace and Dacia']
},
{
  id: 'p021', name: 'Getae (Γέται)', local: 'Γέται / Getae', family: 'pal',
  modern: 'donje Podunavlje, Vlaška i Dobrudža',
  type: 'etnonim', root: 'get', group: 'dackogetska', cat: 2, country: 'Rumunija / Bugarska', region: 'Vlaška ravnica, Dobrudža',
  lat: 44.2000, lon: 27.0000, attested: '513. p.n.e. (Herodot IV.93)', period: 'Antika',
  etym: 'Narod donjeg Podunavlja, kod Herodota „najhrabriji i najpravedniji među Tračanima", poznat po veri u besmrtnost i božanstvu Zalmoksisu. Strabon izričito kaže da Geti i Dačani govore istim jezikom. Ime Getae je za ovu bazu važno kao PRVI I NAJUTICAJNIJI ARHAIZAM u istoriji Balkana: Jordanes u Getici (551) svesno izjednačava Gote sa Getima i time gotsku istoriju gura hiljadu godina unazad. To je isti postupak kojim će Vizantinci Srbe zvati Tribalima — i najbolji dokaz da je arhaizirajuće imenovanje bilo standardni književni alat, a ne greška.',
  link: 'direct', conf: 'visoka',
  src: ['Herodot IV.93–96', 'Strabon VII.3.13', 'Jordanes, Getica', 'Goffart, The Narrators of Barbarian History (1988)']
},

/* ==================================================================
   B. GRADOVI CENTRALNOG BALKANA — LANAC TOPONIMIJSKOG PRENOSA
   ================================================================== */
{
  id: 'p022', name: 'Naissus', local: 'Ναϊσσός / Naissus', modern: 'Niš', family: 'pal',
  type: 'toponim', root: 'nais', group: 'romanska', cat: 1, country: 'Srbija', region: 'Nišava, ušće u Južnu Moravu',
  lat: 43.3209, lon: 21.8958, attested: '75. p.n.e. (Livije, Periochae 91); Ptolomej III.9', period: 'Antika',
  etym: 'ŠKOLSKI PRIMER KONTINUITETA IMENA BEZ KONTINUITETA NARODA. Naissus je dardansko-tračko ime, najverovatnije od hidronima Navissos (Nišava) i indoevropskog korena *neid- / *nei- „teći". Grad je rodno mesto Konstantina Velikog, razoren od Huna 441, obnovljen pod Justinijanom, a Slovenima pada u VII veku. Prelaz Naissus > Niš fonetski je moguć SAMO preko romanskog posrednika: latinsko Naissus daje kasnoromansko Naisu, odatle slovensko Nišь sa pravilnom palatalizacijom -ss- > š pred prednjim vokalom. Da su Sloveni ime primili neposredno od Tračana, oblik bi bio drugačiji. Otuda ključni zaključak čitave porodice PAL: Sloveni nisu nasledili paleobalkanske narode, nego su od njihovih romanizovanih potomaka nasledili imena njihovih gradova.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.9.4', 'Prokopije, De aedificiis IV.1', 'Skok, Etimologijski rječnik II', 'Loma, Serbisches und kroatisches Sprachgut bei Konstantin Porphyrogennetos', 'Jireček, Die Romanen in den Städten Dalmatiens']
},
{
  id: 'p023', name: 'Scupi', local: 'Σκοῦποι / Scupi', modern: 'Skopje', family: 'pal',
  type: 'toponim', root: 'skup', group: 'romanska', cat: 1, country: 'Severna Makedonija', region: 'Skopska kotlina, Vardar',
  lat: 42.0167, lon: 21.3833, attested: 'I vek n.e. (Plinije, NH III.149); Ptolomej III.9', period: 'Antika',
  etym: 'Glavni grad Dardanije i sedište colonia Flavia Scupi, naseljene veteranima VII legije. Razoren zemljotresom 518. Ime je dardansko, nepoznate etimologije (pokušaji preko ilirskog *skup- „grupa, skup" nisu uverljivi). Prelaz Scupi > Skopje ide preko srednjovekovnog grčkog Σκόπια i romanskog izgovora; slovenski oblik Skoplje ima sekundarno -lj- po ugledu na tip Rimlje/Solunje. Kao i Naissus, dokaz posrednog prenosa: ime je preživelo, narod nije.',
  link: 'unrelated', conf: 'visoka',
  src: ['Plinije, NH III.149', 'Ptolomej III.9.6', 'Prokopije, De aedificiis IV.1', 'Papazoglu, Srednjobalkanska plemena', 'Skok, Etimologijski rječnik III']
},
{
  id: 'p024', name: 'Ulpiana', local: 'Ulpiana / Iustiniana Secunda', modern: 'Lipljan', family: 'pal',
  type: 'toponim', root: 'ulpian', group: 'romanska', cat: 1, country: 'Kosovo', region: 'Kosovo polje, Gračanica—Lipljan',
  lat: 42.5997, lon: 21.1806, attested: 'II vek n.e. (Ptolomej III.9); municipium pod Trajanom', period: 'Antika',
  etym: 'Municipium Ulpianum, drugi grad Dardanije, središte rudarskog okruga Kosova. Ime je čisto rimsko — po Trajanovom gentilnom imenu Ulpius — što ga čini posebno vrednim: ovde je i sam antički oblik latinski, pa je romanski posrednik u prenosu nesporan. Justinijan ga obnavlja kao Iustiniana Secunda. Prelaz Ulpiana > Lipljan podrazumeva romansko Ulpiana > *Ulpjan, gubljenje početnog u- i metatezu; oblik je zabeležen u srpskim srednjovekovnim izvorima kao Lipljan, sedište episkopije.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.9.6', 'Prokopije, De aedificiis IV.1', 'Hierokle, Synekdemos 656', 'Loma, Toponimija Banjske hrisovulje', 'Skok, Etimologijski rječnik']
},
{
  id: 'p025', name: 'Remesiana', local: 'Romatiana / Remesiana', modern: 'Bela Palanka', family: 'pal',
  type: 'toponim', root: 'remesian', group: 'romanska', cat: 1, country: 'Srbija', region: 'Nišava, Ponišavlje',
  lat: 43.2181, lon: 22.3125, attested: 'II vek n.e. (Ptolomej III.9); Itinerarium Burdigalense 333.', period: 'Antika',
  etym: 'Grad na Via Militaris između Naissusa i Serdice, poznat po episkopu Nikiti Remesijanskom (oko 335–414), koji je hristijanizovao Bese i za koga se pretpostavlja da je autor himne Te Deum. Nikita je za ovu bazu prvorazredan svedok: on je latinski pisac u srcu Balkana koji propoveda tračkom stanovništvu — tačna slika jezičkog stanja severno od Jirečekove linije uoči slovenskog doseljenja.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.9.4', 'Paulin iz Nole, Carmen XVII', 'Jeronim, De viris illustribus 122', 'Petrović, Inscriptions de la Mésie Supérieure IV']
},
{
  id: 'p026', name: 'Viminacium', local: 'Viminacium', modern: 'Kostolac (arheološki lokalitet)', family: 'pal',
  type: 'toponim', root: 'viminac', group: 'romanska', cat: 1, country: 'Srbija', region: 'ušće Mlave u Dunav, Braničevo',
  lat: 44.7333, lon: 21.2167, attested: 'I vek n.e.; Ptolomej III.9; colonia od 239.', period: 'Antika',
  etym: 'Prestonica Gornje Mezije, logor VII legije Claudia i najveći rimski grad na tlu današnje Srbije. Ime je verovatno keltsko ili latinsko (od viminis „pruće"). Razoren od Huna 441. i konačno od Avara 582. Za razliku od Naissusa i Skupa, ovde prenosa imena NEMA: slovensko naselje na tom mestu zove se Braničevo, a ne izvedenica od Viminacijuma. To je važna kontrolna tačka — prenos imena dogodio se samo tamo gde je romansko stanovništvo preživelo u kontinuitetu, a ne svuda gde je grad postojao.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.9.3', 'Notitia Dignitatum, Or. XLI', 'Mirković, Rimski gradovi na Dunavu u Gornjoj Meziji', 'Mócsy, Pannonia and Upper Moesia']
},
{
  id: 'p027', name: 'Singidunum', local: 'Σιγγίδουνον / Singidunum', modern: 'Beograd', family: 'pal',
  type: 'toponim', root: 'singidun', group: 'keltska', cat: 1, country: 'Srbija', region: 'ušće Save u Dunav',
  lat: 44.8225, lon: 20.4500, attested: 'I vek n.e. (Plinije); Ptolomej III.9; logor IV legije Flavia', period: 'Antika',
  etym: 'Keltsko ime skordiskog porekla: -dunum < keltsko dūnon „utvrđenje", prvi deo nejasan (možda od singi- „okrugao" ili od predkeltskog sloja). Isti sufiks nose Noviodunum, Lugdunum, Sorviodunum u Britaniji i Sorviodurum u Reciji — poslednja dva su u ovoj bazi zavedena kao izvor lažnih pogodaka za koren sorb- (v. z-unose). Singidunum je slovensko ime izgubio potpuno: Beograd je novo slovensko ime, prvi put zabeleženo 878. u pismu pape Jovana VIII. Još jedan dokaz da prenos antičkog imena nije bio automatski.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.9.3', 'Notitia Dignitatum, Or. XLI', 'Rivet–Smith, The Place-Names of Roman Britain (za tip -dunum)', 'Mirković, Rimski gradovi na Dunavu']
},
{
  id: 'p028', name: 'Horreum Margi', local: 'Horreum Margi', modern: 'Ćuprija', family: 'pal',
  type: 'toponim', root: 'margum', group: 'romanska', cat: 1, country: 'Srbija', region: 'Velika Morava, Pomoravlje',
  lat: 43.9275, lon: 21.3714, attested: 'II vek n.e. (Ptolomej III.9); Tabula Peutingeriana', period: 'Antika',
  etym: 'Rimski grad i državna oružarnica na Velikoj Moravi; ime znači „žitnica na Margu". Antički hidronim Margus (Morava) potiče od indoevropskog *mory- / *marg- „granica, međa, močvarno tlo" i preživeo je u slovenskom obliku Morava — što je uz Timok i Drinu najvažniji primer preuzimanja paleobalkanskog hidronima. Ime samog grada nije preživelo: današnja Ćuprija je turcizam (köprü „most"). Hidronimi se prenose, oikonimi ne moraju — to je opšte pravilo balkanske toponimije.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.9.4', 'Tabula Peutingeriana, segm. VII', 'Skok, Etimologijski rječnik II', 'Loma, Prakosovo — slovenski i indoevropski koreni srpske epike']
},
{
  id: 'p029', name: 'Timacum Minus', local: 'Timacum Minus', modern: 'Ravna kod Knjaževca', family: 'pal',
  type: 'toponim', root: 'timah', group: 'romanska', cat: 1, country: 'Srbija', region: 'Timok, Knjaževac',
  lat: 43.6472, lon: 22.2167, attested: 'II vek n.e.; Tabula Peutingeriana; Itinerarium Antonini', period: 'Antika',
  etym: 'Rimski logor i naselje na Timoku, središte civitas Timachorum. Ime grada izvedeno je iz hidronima Timacus, a hidronim je dao i etnonim Timachi — trostruki niz reka → narod → grad koji je u paleobalkanskoj onomastici najčešći. Od sva tri člana preživeo je samo prvi: Timok. To pokazuje redosled trajnosti balkanskih imena, koji je uvek isti — hidronimi, pa oronimi, pa horonimi, pa tek na kraju imena naselja.',
  link: 'direct', conf: 'visoka',
  src: ['Tabula Peutingeriana', 'CIL III 8261', 'Petrović, Inscriptions de la Mésie Supérieure III', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p030', name: 'Astibo', local: 'Ἀστίβος / Astibus', modern: 'Štip', family: 'pal',
  type: 'toponim', root: 'astib', group: 'romanska', cat: 1, country: 'Severna Makedonija', region: 'Bregalnica, istočna Makedonija',
  lat: 41.7361, lon: 22.1917, attested: '176. p.n.e. (Livije XL.21); Prokopije, De aedificiis IV.4', period: 'Antika',
  etym: 'Peonsko-dardanski grad na reci Astibus (Bregalnica), gde su makedonski kraljevi obavljali obred pročišćenja vojske. Ime sadrži isti koren kao hidronim. Prelaz Astibo > Štip fonetski je težak i moguć samo preko romanskog: Astibus > *Stibus > Štip, sa gubljenjem početnog a- i slovenskom palatalizacijom st- > št-. Ovo je uz Naissus > Niš i Scupi > Skopje treći stub argumenta o romanskom posredovanju, i najuverljiviji, jer je fonetski put najkomplikovaniji i ne može se objasniti neposrednim preuzimanjem.',
  link: 'unrelated', conf: 'visoka',
  src: ['Livije XL.21', 'Prokopije, De aedificiis IV.4', 'Skok, Etimologijski rječnik III', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p031', name: 'Stobi', local: 'Στόβοι / Stobi', modern: 'Gradsko (arheološki lokalitet)', family: 'pal',
  type: 'toponim', root: 'stobi', group: 'romanska', cat: 1, country: 'Severna Makedonija', region: 'ušće Crne reke u Vardar',
  lat: 41.5561, lon: 21.9736, attested: '197. p.n.e. (Livije XXXIII.19)', period: 'Antika',
  etym: 'Glavni grad Paeonije, kasnije prestonica provincije Macedonia Secunda i značajno rano hrišćansko središte sa čuvenom sinagogom i bazilikama. Ime je peonsko i najverovatnije srodno sa slovenskim stьlbъ / stobor „stub, stubovi" — što je jedan od retkih slučajeva gde se paleobalkanski i slovenski koren stvarno dodiruju, ali NE zato što su Peonci bili Sloveni, nego zato što oba jezika baštine isti indoevropski koren *stebh-. Ovo je najvažniji tip greške koji ova baza pokušava da izbegne: srodstvo korena u dva indoevropska jezika nije dokaz srodstva naroda.',
  link: 'unrelated', conf: 'visoka',
  src: ['Livije XXXIII.19, XXXIX.53', 'Hierokle, Synekdemos 641', 'Wiseman, Stobi: A Guide to the Excavations', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p032', name: 'Serdica i Serdi — unakrsna napomena', local: 'Σερδική / Serdica', modern: 'Sofija', family: 'pal',
  type: 'toponim', root: 'serd', group: 'tracka', cat: 1, country: 'Bugarska', region: 'Sofijska kotlina',
  lat: 42.6977, lon: 23.3219, attested: 'I vek p.n.e. (Serdi kod Kasija Diona LI.25)', period: 'Antika',
  etym: 'UNAKRSNA NAPOMENA, NE DUPLIKAT. Serdica i tračko pleme Serdi već su u bazi pod porodicom SRB (v. b002 Serdica i b004 Serdi), gde su zavedeni upravo zato što se njihovo ime redovno navodi kao navodni dokaz srpskog prisustva u antici. Ovde ih beležimo iz suprotnog ugla: Serdi su običan tračko-keltski narod Sofijske kotline, potpuno uporediv sa Dentheletima ili Timasima, a Serdica je grad koji Konstantin naziva „mojim Rimom" i koji od 275. postaje prestonica Dacije Mediterranee (v. p008). Prelaz Serdica > Sredec > Sofija još je jedan primer romanskog posredovanja: slovensko Sredec nastalo je od kasnolatinskog Serdica preko metateze likvida, a ne od slovenskog srěda „sredina", kako se često tvrdi. Podudarnost sa nizom s-r-d je slučajna i u toj tački se dve porodice, SRB i PAL, dodiruju samo prividno.',
  link: 'unrelated', conf: 'visoka',
  src: ['Kasije Dion LI.25', 'Ptolomej III.11.7', 'Skok, Etimologijski rječnik III', 'Georgiev, Trakite i tehniyat ezik', 'v. unose b002 i b004 u ovoj bazi']
},

/* ==================================================================
   C. ILIRSKI KRUG — NARODI
   ================================================================== */
{
  id: 'p033', name: 'Illyrii proprie dicti', local: 'Ἰλλυριοί / Illyrii', family: 'pal',
  modern: 'Skadarsko jezero, severna Albanija, južna Crna Gora',
  type: 'etnonim', root: 'ilir', group: 'ilirska', cat: 1, country: 'Albanija / Crna Gora', region: 'oko Skadarskog jezera i Lisa',
  lat: 42.0000, lon: 19.5000, attested: 'I vek n.e. (Plinije, NH III.144); Apijan, Illyrike', period: 'Antika',
  etym: 'STOŽERNI UNOS ILIRSKOG KRUGA. Plinije izričito razlikuje „Illyrii proprie dicti" — Ilire u pravom smislu, malo pleme oko Lisa i Skadarskog jezera — od Illyricuma kao rimskog administrativnog pojma koji obuhvata desetine naroda od Istre do Epira. Ta razlika je najvažnija u čitavoj paleobalkanskoj onomastici i najčešće se prećutkuje: „Iliri" nikada nisu bili jedan narod sa jednim jezikom i jednom svešću, nego rimska zbirna oznaka. Zbog toga je i tvrdnja o ilirskom kontinuitetu — bilo albanskom, bilo južnoslovenskom — metodološki pogrešno postavljena: ne postoji jedan predmet o čijem se kontinuitetu može govoriti.',
  link: 'direct', conf: 'srednja',
  src: ['Plinije, NH III.144', 'Apijan, Illyrike', 'Wilkes, The Illyrians (1992)', 'Katičić, Ancient Languages of the Balkans', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p034', name: 'Illyricum', local: 'Illyricum / Praefectura Illyrici', family: 'pal',
  modern: 'zapadni Balkan',
  type: 'horonim', root: 'ilirik', group: 'romanska', cat: 1, country: 'Hrvatska / BiH / Srbija / Crna Gora / Albanija', region: 'od Istre do Epira',
  lat: 43.5000, lon: 18.5000, attested: 'I vek p.n.e.; provincija od 27. p.n.e.; prefektura od IV veka', period: 'Antika',
  etym: 'Rimski administrativni pojam koji se tokom pet vekova širio od male provincije do prefekture Ilirik, jedne od četiri najviše upravne jedinice Carstva, sa sedištem u Sirmijumu pa u Solunu. To administrativno, a ne etničko, značenje objašnjava zašto ime Illyria ima najduži i najburniji zagrobni život od svih paleobalkanskih imena: habzburška Privilegia Illyrica i Natio Illyrica za Srbe, Napoleonove Ilirske provincije, austrijska Kraljevina Ilirija, Gajev ilirski pokret. Sav taj sloj pripada porodici ARH i tamo je razveden po unosima; ovde stoji samo antički original.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III', 'Notitia Dignitatum', 'Wilkes, Dalmatia (1969)', 'Šašel Kos, Appian and Illyricum (2005)']
},
{
  id: 'p035', name: 'Autariatae (Αὐταριᾶται)', local: 'Αὐταριᾶται', family: 'pal',
  modern: 'gornja Drina, Tara, Lim',
  type: 'etnonim', root: 'autarijat', group: 'ilirska', cat: 1, country: 'Srbija / Crna Gora / BiH', region: 'Podrinje, Polimlje, Tara',
  lat: 43.4000, lon: 19.5000, attested: 'IV vek p.n.e. (Strabon VII.5.11; Apijan)', period: 'Antika',
  etym: 'Najmoćniji ilirski narod IV veka p.n.e., po Strabonu nekada „najveći i najbolji od Ilira", koji je pobedio Tribale i vladao od Jadrana do Morave. Njihova propast oko 310. p.n.e. — Strabon i Apijan pominju najezdu žaba i miševa, verovatno epidemiju — predanje je koje pokazuje koliko malo pouzdanog znamo. Ime se izvodi iz hidronima Tara (*Autarios). Autarijati su primer velikog naroda koji je nestao pre rimskog osvajanja i za sobom nije ostavio nijedan toponim koji bi se danas mogao pokazati.',
  link: 'direct', conf: 'srednja',
  src: ['Strabon VII.5.11', 'Apijan, Illyrike 4', 'Papazoglu, Srednjobalkanska plemena', 'Wilkes, The Illyrians']
},
{
  id: 'p036', name: 'Ardiaei (Ἀρδιαῖοι) / Vardaei', local: 'Ἀρδιαῖοι', family: 'pal',
  modern: 'Neretva, Hercegovina, Boka Kotorska',
  type: 'etnonim', root: 'ardijej', group: 'ilirska', cat: 1, country: 'BiH / Hrvatska / Crna Gora', region: 'donja Neretva, primorje do Boke',
  lat: 43.0500, lon: 17.7000, attested: 'III vek p.n.e. (Polibije II.2–12; Livije)', period: 'Antika',
  etym: 'Nosioci Ilirskog kraljevstva Agrona i Teute, protiv kojih Rim vodi Prvi i Drugi ilirski rat (229. i 219. p.n.e.). Poslednji kralj Gencije poražen je 168. p.n.e. u Skodri, čime prestaje ilirska državnost. Ardijeji su bili gusarski narod Jadrana; posle poraza Rimljani su ih preselili u unutrašnjost. Njihova prestonica Rhizon (danas Risan u Boki) jedno je od retkih ilirskih imena koje se u gotovo nepromenjenom obliku održalo do danas.',
  link: 'direct', conf: 'visoka',
  src: ['Polibije II.2–12', 'Livije XLIV.30–32', 'Apijan, Illyrike 7–10', 'Wilkes, The Illyrians']
},
{
  id: 'p037', name: 'Delmatae (Δελμάται)', local: 'Delmatae / Dalmatae', family: 'pal',
  modern: 'Dalmatinska zagora, Duvanjsko i Livanjsko polje',
  type: 'etnonim', root: 'delmat', group: 'ilirska', cat: 1, country: 'Hrvatska / BiH', region: 'Zagora, Sinjsko, Duvanjsko i Livanjsko polje',
  lat: 43.7500, lon: 16.9000, attested: '156. p.n.e. (Polibije XXXII.9); Strabon VII.5.5', period: 'Antika',
  etym: 'Narod po kome je nazvana Dalmacija. Ime se izvodi iz ilirskog *delme- „ovca" (upor. albansko delme „ovca") — jedna od najuverljivijih ilirsko-albanskih leksičkih podudarnosti i jedan od glavnih argumenata u raspravi o albanskoj etnogenezi. Njihovo središte bilo je Delminium (v. p052). Rim je protiv njih vodio ratove od 156. p.n.e. do Batonovog ustanka 9. n.e.; posle toga sledi brza romanizacija i Dalmacija postaje jedno od jezgara balkanskog romaniteta, iz koga će nastati dalmatski jezik.',
  link: 'direct', conf: 'visoka',
  src: ['Polibije XXXII.9', 'Strabon VII.5.5', 'Wilkes, Dalmatia (1969)', 'Katičić, Ancient Languages of the Balkans', 'Bartoli, Das Dalmatische (1906)']
},
{
  id: 'p038', name: 'Daesitiates', local: 'Daesitiates', family: 'pal',
  modern: 'srednja Bosna, Sarajevsko polje, Breza',
  type: 'etnonim', root: 'desitijat', group: 'ilirska', cat: 1, country: 'Bosna i Hercegovina', region: 'srednja Bosna, dolina Bosne',
  lat: 43.9000, lon: 18.2500, attested: 'I vek n.e. (Plinije, NH III.142); natpisi iz Breze', period: 'Antika',
  etym: 'Ilirski narod srednje Bosne, predvodnik Batonovog ustanka 6–9. n.e. Njihov vođa Baton Dezitijatski je zajedno sa Batonom Breučkim vodio poslednji i najteži ustanak protiv Rima na Balkanu; Svetonije ga naziva najtežim ratom posle punskih. Posle poraza sledi potpuna romanizacija. Natpis iz Breze sa spiskom dekuriona civitas Daesitiatium jedini je neposredan izvor o njihovoj unutrašnjoj organizaciji.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.142', 'Velej Paterkul II.110–115', 'Svetonije, Tiberius 16', 'CIL III 12766 (Breza)', 'Bojanovski, Bosna i Hercegovina u antičko doba (1988)']
},
{
  id: 'p039', name: 'Breuci', local: 'Breuci', family: 'pal',
  modern: 'Posavina, Slavonski Brod—Županja',
  type: 'etnonim', root: 'breuk', group: 'ilirska', cat: 1, country: 'Hrvatska / BiH', region: 'donja Sava, Posavina',
  lat: 45.1000, lon: 18.3000, attested: 'I vek n.e. (Plinije, NH III.147); Kasije Dion LV', period: 'Antika',
  etym: 'Panonsko-ilirski narod donje Save, drugi nosilac Batonovog ustanka pod Batonom Breučkim. Posle sloma daju Rimu osam kohorti pomoćnih trupa (cohortes Breucorum), koje su služile od Britanije do Egipta — što je najbolji ilustrativan primer mehanizma romanizacije: pobeđeni narod se raseljava kroz vojsku i za dve generacije gubi jezik.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.147', 'Kasije Dion LV.29–34', 'Mócsy, Pannonia and Upper Moesia', 'Wilkes, The Illyrians']
},
{
  id: 'p040', name: 'Iapodes (Ἰάποδες)', local: 'Ἰάποδες / Iapodes', family: 'pal',
  modern: 'Lika, Gorski kotar, Pounje',
  type: 'etnonim', root: 'japod', group: 'ilirska', cat: 1, country: 'Hrvatska / BiH', region: 'Lika, gornja Una, Kapela',
  lat: 44.8500, lon: 15.4500, attested: 'Strabon IV.6.10, VII.5.4; Apijan, Illyrike 18', period: 'Antika',
  etym: 'Narod Like i Pounja, koga Strabon opisuje kao mešavinu Kelta i Ilira — što potvrđuje i arheologija i onomastika. Oktavijan ih pokorava 35. p.n.e. u teškom pohodu na Metulum. Japodi su najbolji primer da su „ilirska" plemena često bila jezički mešovita, i još jedan razlog zbog koga zbirno ime Illyrii nema jezičku vrednost.',
  link: 'direct', conf: 'visoka',
  src: ['Strabon IV.6.10, VII.5.4', 'Apijan, Illyrike 18–21', 'Drechsler-Bižić, Japodska kulturna grupa', 'Wilkes, The Illyrians']
},
{
  id: 'p041', name: 'Liburni', local: 'Liburni / Λιβυρνοί', family: 'pal',
  modern: 'severna Dalmacija i Kvarner',
  type: 'etnonim', root: 'liburn', group: 'neutvrdjena', cat: 1, country: 'Hrvatska', region: 'Ravni kotari, Bukovica, Kvarner',
  lat: 44.1500, lon: 15.4000, attested: 'VI vek p.n.e. (Hekatej); Strabon VII.5.4; Plinije III.139', period: 'Antika',
  etym: 'Pomorski narod severnog Jadrana, po kome je nazvan brod liburna, kasnije standardni tip rimske ratne lađe. Njihov jezik nije bio ilirski u užem smislu: onomastika Liburnije bliža je venetskoj i severnoitalskoj nego južnoilirskoj, pa Katičić govori o posebnoj liburnskoj onomastičkoj oblasti. To je važno i za porodicu VEN u ovoj bazi — Liburni su tačka gde se ilirski i venetski onomastički krug stvarno dodiruju, za razliku od pretpostavljenih veza jadranskih Veneta sa Slovenima, koje ne postoje.',
  link: 'direct', conf: 'visoka',
  src: ['Strabon VII.5.4', 'Plinije, NH III.139–141', 'Katičić, Ancient Languages of the Balkans', 'Wilkes, Dalmatia']
},
{
  id: 'p042', name: 'Liburnia', local: 'Liburnia', family: 'pal',
  modern: 'severna Dalmacija',
  type: 'horonim', root: 'liburn', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'od Raše do Krke',
  lat: 44.5000, lon: 15.1000, attested: 'I vek n.e. (Plinije, NH III.139); conventus Scardonitanus', period: 'Antika',
  etym: 'Oblast Liburna, rimski sudski okrug sa središtem u Skardoni. Horonim je preživeo antiku i u srednjem veku se povremeno javlja u latinskim ispravama; danas postoji samo kao istorijski i književni naziv. Kao i Dardanija, primer horonima koji nadživi narod po kome je nazvan.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.139', 'Ptolomej II.16', 'Wilkes, Dalmatia', 'Suić, Antički grad na istočnom Jadranu']
},
{
  id: 'p043', name: 'Mazaei / Maezaei', local: 'Maezaei', family: 'pal',
  modern: 'srednja Bosna, sliv Sane i Vrbasa',
  type: 'etnonim', root: 'mezej', group: 'ilirska', cat: 1, country: 'Bosna i Hercegovina', region: 'Sana, Vrbas, Ključ—Sanski Most',
  lat: 44.5500, lon: 16.7000, attested: 'I vek n.e. (Plinije, NH III.142); natpisi', period: 'Antika',
  etym: 'Ilirsko pleme severozapadne Bosne, poznato po rudnicima gvožđa u dolini Sane. UPOZORENJE NA HOMONIMIJU: Maezaei nemaju nikakve veze sa Mezima (Moesi) donjeg Podunavlja, iako se imena u latinskoj transkripciji gotovo poklapaju. Reč je o dva različita naroda u dva različita jezička kruga, ilirskom i tračkom, razdvojena hiljadu kilometara. Ova podudarnost je unutar same porodice PAL isto što je Sardinija za koren srb-: opomena da sličnost oblika ne znači ništa.',
  link: 'direct', conf: 'srednja',
  src: ['Plinije, NH III.142', 'CIL III', 'Bojanovski, Bosna i Hercegovina u antičko doba', 'Wilkes, Dalmatia']
},
{
  id: 'p044', name: 'Pirustae', local: 'Pirustae', family: 'pal',
  modern: 'Metohija i severna Albanija',
  type: 'etnonim', root: 'pirust', group: 'ilirska', cat: 1, country: 'Kosovo / Albanija / Crna Gora', region: 'rudarski okrug Metohije i Prokletija',
  lat: 42.5000, lon: 19.9000, attested: 'Livije XLV.26; Cezar, De bello Gallico V.1; voštane tablice iz Alburnus Maior', period: 'Antika',
  etym: 'Ilirsko rudarsko pleme, čuveno po veštini u rudnicima. Rimljani su ih preseljavali u Dakiju da rade u zlatnim rudnicima Alburnus Maior (Roșia Montană), gde su njihova imena zabeležena na voštanim tablicama iz II veka — jedan od najboljih dokaza o organizovanom preseljavanju paleobalkanskog stanovništva unutar Carstva. Za pitanje kontinuiteta to je presudno: rimska država je narode raseljavala sistematski, pa je pretpostavka o neprekinutom sedenju jednog naroda na jednom mestu od antike do danas već i po tome neodrživa.',
  link: 'direct', conf: 'srednja',
  src: ['Livije XLV.26', 'Cezar, De bello Gallico V.1', 'CIL III, tabulae ceratae Dacicae', 'Wilkes, Dalmatia', 'Mirković, Rimski gradovi']
},
{
  id: 'p045', name: 'Docleatae', local: 'Docleatae', family: 'pal',
  modern: 'Zeta, okolina Podgorice',
  type: 'etnonim', root: 'dokleat', group: 'ilirska', cat: 1, country: 'Crna Gora', region: 'Zetska ravnica, ušće Zete u Moraču',
  lat: 42.4600, lon: 19.2600, attested: 'I vek n.e. (Plinije, NH III.143); Ptolomej II.16', period: 'Antika',
  etym: 'Ilirsko pleme Zetske ravnice, po kome je nazvana Doclea (v. p053) i, preko nje, srednjovekovna Duklja. Ovo je jedini slučaj u čitavoj bazi u kome je paleobalkanski ETNONIM — preko imena grada — postao ime srpske srednjovekovne države. Lanac je Docleatae → Doclea → Dioclea → Dukļa → Duklja, i svaka karika je dokumentovana. Ali lanac je onomastički, ne etnički: Dukljani X veka su Sloveni koji su nasledili ime rimskog grada, a ne potomci Dokleata.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.143', 'Ptolomej II.16', 'Konstantin VII, DAI 35', 'Skok, Etimologijski rječnik I', 'Wilkes, Dalmatia']
},
{
  id: 'p046', name: 'Labeates', local: 'Labeatae', family: 'pal',
  modern: 'Skadarsko jezero',
  type: 'etnonim', root: 'labeat', group: 'ilirska', cat: 1, country: 'Albanija / Crna Gora', region: 'oko Skadarskog jezera',
  lat: 42.2000, lon: 19.3500, attested: 'Livije XLIV.31; Plinije, NH III.144', period: 'Antika',
  etym: 'Pleme oko Skadarskog jezera, koje su antički pisci zvali lacus Labeatis. Njihov grad Scodra bio je poslednja prestonica ilirskog kralja Gencija. Hidronim i etnonim ponovo stoje u istom odnosu kao Timok/Timahi. Ime jezera nije preživelo — današnje Skadarsko jezero nazvano je po gradu, ne po plemenu.',
  link: 'direct', conf: 'visoka',
  src: ['Livije XLIV.31', 'Plinije, NH III.144', 'Wilkes, The Illyrians']
},
{
  id: 'p047', name: 'Taulantii (Ταυλάντιοι)', local: 'Ταυλάντιοι', family: 'pal',
  modern: 'okolina Drača, srednja Albanija',
  type: 'etnonim', root: 'taulant', group: 'ilirska', cat: 1, country: 'Albanija', region: 'primorje oko Epidamna/Dyrrachiuma',
  lat: 41.3200, lon: 19.5500, attested: 'V vek p.n.e. (Tukidid I.24); Arijan I.5', period: 'Antika',
  etym: 'Ilirsko pleme zaleđa Epidamna (Drača), umešano u sukobe oko tog grada koji su bili neposredan povod Peloponeskom ratu. Njihov kralj Glaukija je štitio maloletnog Pira Epirskog. Ime se povezuje sa albanskim dallëndyshe „lastavica", preko grčkog prevoda χελιδόνες kod Hesihija — ako je tačno, to je najstarija zabeležena podudarnost ilirskog i albanskog, ali je zasnovana na jednoj glosi i nije dovoljna za zaključak.',
  link: 'direct', conf: 'srednja',
  src: ['Tukidid I.24–26', 'Arijan, Anabaza I.5', 'Hesihije, Lexicon', 'Wilkes, The Illyrians', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p048', name: 'Enchelei (Ἐγχελεῖς)', local: 'Ἐγχελεῖς', family: 'pal',
  modern: 'Ohridsko jezero, Lihnid',
  type: 'etnonim', root: 'enhelej', group: 'ilirska', cat: 1, country: 'Severna Makedonija / Albanija', region: 'Ohridsko jezero, Lihnid',
  lat: 41.0500, lon: 20.7000, attested: 'V vek p.n.e. (Herodot V.61, IX.43); Hekatej', period: 'Antika',
  etym: 'Najstarije zabeleženo ilirsko pleme uopšte, vezano za mit o Kadmu i Harmoniji koji su, prema predanju, kod njih završili život pretvoreni u zmije. Ime znači „jegulje" (grč. ἔγχελυς) — verovatno grčki prevod domaćeg imena, po jeguljama Ohridskog jezera. Njihov grad Lychnidos danas je Ohrid; ime nije preživelo, slovensko Ohrid izvodi se iz oblika Lychnidos preko *Ohridъ, dakle opet preko romanskog posrednika.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot V.61, IX.43', 'Strabon VII.7.8', 'Skok, Etimologijski rječnik II', 'Wilkes, The Illyrians']
},
{
  id: 'p049', name: 'Dassaretae', local: 'Dassaretii', family: 'pal',
  modern: 'jugoistočna Albanija, Korča—Pogradec',
  type: 'etnonim', root: 'dasaret', group: 'ilirska', cat: 1, country: 'Albanija', region: 'Korčanska kotlina, jugozapadna obala Ohrida',
  lat: 40.8500, lon: 20.7000, attested: 'Livije XXVII.32, XXXI.33; Strabon VII.7.8', period: 'Antika',
  etym: 'Ilirsko pleme jugoistočne Albanije, na granici prema Epiru i Makedoniji. Njihovo područje leži tačno na budućoj Jirečekovoj liniji, pa je onomastika te oblasti mešovita — što tu granicu čini vidljivom i u samom paleobalkanskom sloju, vekovima pre nego što će je Jireček definisati po natpisima.',
  link: 'direct', conf: 'srednja',
  src: ['Livije XXVII.32', 'Strabon VII.7.8', 'Wilkes, The Illyrians', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p050', name: 'Daorsi (Δαόρσιοι)', local: 'Daorsi / Daversi', family: 'pal',
  modern: 'donja Neretva, Stolac (Ošanići)',
  type: 'etnonim', root: 'daors', group: 'ilirska', cat: 1, country: 'Bosna i Hercegovina', region: 'Hercegovina, Bregava i donja Neretva',
  lat: 43.0500, lon: 17.9500, attested: 'Polibije XXXII.9; Livije XLV.26; sopstveni novac', period: 'Antika',
  etym: 'Ilirsko pleme donje Neretve, jedno od retkih koje je kovalo sopstveni novac sa legendom ΔΑΟΡΣΩΝ. Njihovo utvrđeno naselje Daorson kod Ošanića ima kiklopske zidine helenističkog tipa — dokaz visokog stepena helenizacije još pre rimskog osvajanja. Daorsi su prešli na rimsku stranu 168. p.n.e. i za nagradu dobili imunitet.',
  link: 'direct', conf: 'visoka',
  src: ['Polibije XXXII.9', 'Livije XLV.26', 'Marić, Ošanići kod Stoca', 'Wilkes, The Illyrians']
},
{
  id: 'p051', name: 'Civitates Dalmatiae — Plinijev popis', local: 'Ditiones, Deraemestae, Deuri, Glinditiones, Melcumani, Naresii, Siculotae', family: 'pal',
  modern: 'unutrašnjost Dalmacije i Hercegovine',
  type: 'etnonim', root: 'dalmat', group: 'ilirska', cat: 1, country: 'BiH / Hrvatska', region: 'conventus Naronitanus i Salonitanus',
  lat: 43.6000, lon: 17.3000, attested: '77. n.e. (Plinije, NH III.142–143)', period: 'Antika',
  etym: 'Plinije u trećoj knjizi popisuje desetine dalmatinskih civitates po broju dekurija: Ditiones (239 dekurija), Deraemestae (30), Deuri (25), Glinditiones (44), Melcumani (24), Naresii (102), Siculotae (24), Sardeates (52) i druge. Ovaj popis je poreski dokument, ne etnografija. NAPOMENA O SARDEATIMA: Sardeati su već u bazi pod porodicom SRB (v. b003), zavedeni tamo jer se njihovo ime redovno navodi kao navodni antički trag Srba; njihovo pravo mesto je upravo ovde, među dvadesetak bezimenih dalmatinskih zajednica sa kojima dele sudbinu i o kojima se ne zna ništa osim broja dekurija.',
  link: 'direct', conf: 'niska',
  src: ['Plinije, NH III.142–143', 'Wilkes, Dalmatia', 'Bojanovski, Bosna i Hercegovina u antičko doba', 'v. unos b003 u ovoj bazi']
},
{
  id: 'p052', name: 'Panonske civitates', local: 'Amantini, Andizetes, Colapiani, Iasi, Oseriates, Varciani, Segestani', family: 'pal',
  modern: 'Slavonija, Srem, Pokuplje, Podravina',
  type: 'etnonim', root: 'panon', group: 'ilirska', cat: 1, country: 'Hrvatska / Srbija / Mađarska', region: 'međurečje Save, Drave i Dunava',
  lat: 45.4000, lon: 17.8000, attested: '77. n.e. (Plinije, NH III.147–148)', period: 'Antika',
  etym: 'Zajednički unos za panonska plemena poznata gotovo isključivo iz Plinijevog popisa: Amantini u Sremu (oko Sirmijuma, v. b047), Andizetes oko Murse, Colapiani na Kupi, Iasi oko Aquae Iasae (Varaždinske Toplice), Oseriates, Varciani, Segestani oko Siscije. Njihova jezička pripadnost je panonska — po Katičiću zaseban onomastički krug između ilirskog i keltskog. Svi su romanizovani do II veka. NAPOMENA O SIRMIJUMU: Sirmium je već u bazi pod porodicom SRB (v. b047), gde stoji zato što se njegovo ime redovno navodi kao navodni trag etnonima; u stvarnosti je to grad Amantina, čije ime pripada panonskom onomastičkom sloju i sa nizom srb- nema veze.',
  link: 'direct', conf: 'srednja',
  src: ['Plinije, NH III.147–148', 'Katičić, Ancient Languages of the Balkans', 'Mócsy, Pannonia and Upper Moesia', 'v. unos b047 u ovoj bazi']
},

/* ==================================================================
   D. ILIRSKI GRADOVI I PROVINCIJE
   ================================================================== */
{
  id: 'p053', name: 'Delminium', local: 'Δελμίνιον / Delminium', modern: 'Tomislavgrad (Duvno)', family: 'pal',
  type: 'toponim', root: 'delmat', group: 'ilirska', cat: 1, country: 'Bosna i Hercegovina', region: 'Duvanjsko polje',
  lat: 43.7167, lon: 17.2264, attested: '156. p.n.e. (Polibije XXXII.9; Strabon VII.5.5)', period: 'Antika',
  etym: 'Središte Delmata i grad po kome su i narod i cela provincija dobili ime — jedan od retkih slučajeva gde je smer izvođenja grad → narod → provincija, a ne obrnuto. Rimljani ga razaraju 155. p.n.e. Slovensko ime Duvno nastalo je od Delminium preko romanskog *Dělmno > Dlъmno > Dumno > Duvno, i to je jedan od najstarijih dokumentovanih prenosa antičkog imena u hrvatskoj toponimiji. Porfirogenit ga u DAI 30 beleži kao τὸ Δελμᾶ.',
  link: 'direct', conf: 'srednja',
  src: ['Polibije XXXII.9', 'Strabon VII.5.5', 'Konstantin VII, DAI 30', 'Skok, Etimologijski rječnik I', 'Wilkes, Dalmatia']
},
{
  id: 'p054', name: 'Doclea', local: 'Δόκλεα / Doclea', modern: 'Duklja kod Podgorice', family: 'pal',
  type: 'toponim', root: 'dokleat', group: 'romanska', cat: 1, country: 'Crna Gora', region: 'ušće Zete u Moraču',
  lat: 42.4703, lon: 19.2547, attested: 'II vek n.e. (Ptolomej II.16); municipium pod Flavijevcima', period: 'Antika',
  etym: 'Rimski municipij na ušću Zete u Moraču, glavni grad Dokleata i kasnije provincije Prevalitane. Razoren u zemljotresu i avarsko-slovenskim najezdama VI–VII veka. Ime je preko vizantijskog Διόκλεια (sa naslonom na ime cara Dioklecijana, dakle narodnom etimologijom) prešlo u slovensko Duklja, koje Porfirogenit beleži u DAI 35 kao Διόκλεια i koje postaje ime prve srpske primorske države X–XII veka. Ovo je najvažniji pojedinačni primer u bazi da ime paleobalkanskog naroda može dospeti u srednjovekovnu srpsku istoriju — ali samo kao IME, prenetо preko rimskog grada i grčke kancelarije.',
  link: 'direct', conf: 'visoka',
  src: ['Ptolomej II.16', 'Konstantin VII, DAI 35', 'Ljetopis popa Dukljanina', 'Skok, Etimologijski rječnik I', 'Wilkes, Dalmatia']
},
{
  id: 'p055', name: 'Scodra', local: 'Σκόδρα / Scodra', modern: 'Skadar (Shkodër)', family: 'pal',
  type: 'toponim', root: 'skodr', group: 'ilirska', cat: 1, country: 'Albanija', region: 'ušće Drima i Bojane, Skadarsko jezero',
  lat: 42.0683, lon: 19.5126, attested: '168. p.n.e. (Livije XLIV.31); Polibije', period: 'Antika',
  etym: 'Poslednja prestonica ilirskog kraljevstva, mesto gde se kralj Gencije predao Rimljanima 168. p.n.e. i time završio ilirsku državnost. Kasnije glavni grad Prevalitane. Ime je ilirsko, nepoznate etimologije, i preživelo je u sva tri jezika koja su ga nasledila: albansko Shkodër, srpsko Skadar, italijansko Scutari. Jedno od najstabilnijih imena na Balkanu i primer da neprekinut gradski život čuva ime bez obzira na promene stanovništva.',
  link: 'direct', conf: 'visoka',
  src: ['Livije XLIV.31–32', 'Polibije XXIX', 'Wilkes, The Illyrians', 'Skok, Etimologijski rječnik III']
},
{
  id: 'p056', name: 'Salona', local: 'Salona / Σάλωνα', modern: 'Solin', family: 'pal',
  type: 'toponim', root: 'salon', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'Kaštelanski zaljev, ušće Jadra',
  lat: 43.5397, lon: 16.4875, attested: 'I vek p.n.e.; colonia Martia Iulia Salona', period: 'Antika',
  etym: 'Glavni grad provincije Dalmacije i najveći antički grad na istočnom Jadranu. Napušten oko 614. pred Avarima i Slovenima; stanovništvo beži u Dioklecijanovu palatu, iz čega nastaje Split. Salona je ključna za razumevanje dalmatskog romaniteta: Porfirogenit u DAI 29 opisuje upravo to bekstvo, a jezik izbeglih Salonitanaca razviće se u dalmatski, romanski jezik koji je na Krku izumro tek 1898. sa Antonijem Udinom Burburom. Taj jezik je živi dokaz da romanizovani paleobalkanski živalj nije nestao — nego se povukao u gradove i ostrva, gde je i predao Slovenima imena mesta.',
  link: 'unrelated', conf: 'visoka',
  src: ['Konstantin VII, DAI 29', 'Toma Arhiđakon, Historia Salonitana', 'Bartoli, Das Dalmatische (1906)', 'Wilkes, Dalmatia', 'Jireček, Die Romanen in den Städten Dalmatiens']
},
{
  id: 'p057', name: 'Dalmatia (provincija)', local: 'Provincia Dalmatia', family: 'pal',
  modern: 'Dalmacija, Bosna i Hercegovina, Crna Gora',
  type: 'horonim', root: 'dalmat', group: 'romanska', cat: 1, country: 'Hrvatska / BiH / Crna Gora', region: 'od Raše do Drima, do Drine na severu',
  lat: 43.7000, lon: 17.2000, attested: 'oko 9. n.e. (posle Batonovog ustanka)', period: 'Antika',
  etym: 'Provincija nazvana po Delmatima, obrazovana podelom Ilirika posle Batonovog ustanka. Ime je od svih paleobalkanskih provincijskih imena imalo najsrećniju sudbinu: preživelo je antiku, srednji vek i savremeno doba u neprekinutoj upotrebi, i danas je jedino koje označava živu i opštepriznatu geografsku oblast. Razlog je isti kao kod Skadra — neprekinut život primorskih gradova i njihovog romanskog stanovništva.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III', 'Ptolomej II.16', 'Wilkes, Dalmatia', 'Šašel Kos, Appian and Illyricum']
},
{
  id: 'p058', name: 'Pannonia (provincija)', local: 'Provincia Pannonia', family: 'pal',
  modern: 'zapadna Mađarska, istočna Austrija, Slavonija, Srem',
  type: 'horonim', root: 'panon', group: 'romanska', cat: 2, country: 'Mađarska / Austrija / Hrvatska / Srbija', region: 'međurečje Dunava, Save i Drave',
  lat: 46.5000, lon: 17.5000, attested: '10. n.e. (podela Ilirika); Plinije, NH III.147', period: 'Antika',
  etym: 'Provincija nazvana po Panonima, koje Apijan i Strabon izričito razlikuju od Ilira. Trajan je 106. deli na Gornju i Donju, Dioklecijan na četiri. Ime je preživelo kao geografski i književni pojam (Panonska nizija) i, što je za ovu bazu važno, kao arhaizirajući egzonim: vizantijski pisci Mađare zovu Παίονες, a zapadni humanisti Ugarsku redovno nazivaju Pannonia — još jedan slučaj koji pripada porodici ARH.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.147', 'Apijan, Illyrike 22', 'Mócsy, Pannonia and Upper Moesia', 'Fitz, Die Verwaltung Pannoniens']
},
{
  id: 'p059', name: 'Praevalitana', local: 'Praevalitana / Praevalis', family: 'pal',
  modern: 'Crna Gora i severna Albanija',
  type: 'horonim', root: 'praevalit', group: 'romanska', cat: 1, country: 'Crna Gora / Albanija / Kosovo', region: 'Zeta, Skadarsko jezero, severna Albanija',
  lat: 42.3000, lon: 19.4000, attested: 'oko 297. (Dioklecijanova reorganizacija); Notitia Dignitatum', period: 'Kasna antika',
  etym: 'Provincija izdvojena iz Dalmacije pod Dioklecijanom, sa prestonicom u Skodri; obuhvatala je Duklju, Lisu i severnu Albaniju. Ime je latinsko (praevalis „vrlo strm, planinski"), ne izvedeno iz etnonima — po čemu se razlikuje od Dardanije, Dalmacije i Mezije. Zato je i nestalo bez traga: horonimi izvedeni iz imena naroda preživljavaju, čisto opisni administrativni nazivi ne.',
  link: 'unrelated', conf: 'visoka',
  src: ['Notitia Dignitatum', 'Hierokle, Synekdemos', 'Wilkes, Dalmatia', 'Jones, The Later Roman Empire']
},
{
  id: 'p060', name: 'Rhizon / Risinium', local: 'Ῥίζων / Risinium', modern: 'Risan', family: 'pal',
  type: 'toponim', root: 'ardijej', group: 'ilirska', cat: 1, country: 'Crna Gora', region: 'Boka Kotorska, Risanski zaliv',
  lat: 42.5147, lon: 18.6939, attested: 'IV vek p.n.e. (Pseudo-Skilaks); Polibije II.11', period: 'Antika',
  etym: 'Prestonica kraljice Teute i najznačajnije ardijejsko središte, po kome je Risanski zaliv u antici zvan sinus Rhizonicus. Grčko ime se izvodi iz ῥίζα „koren, podnožje", ali je verovatnije domaće ilirsko. Ime je preživelo u gotovo nepromenjenom obliku više od dva i po milenijuma — Rhizon > Risinium > Risan — što ga čini jednim od najstabilnijih toponima na istočnom Jadranu.',
  link: 'direct', conf: 'visoka',
  src: ['Polibije II.11', 'Plinije, NH III.144', 'Skok, Etimologijski rječnik III', 'Wilkes, Dalmatia']
},
{
  id: 'p061', name: 'Lychnidos', local: 'Λυχνιδός', modern: 'Ohrid', family: 'pal',
  type: 'toponim', root: 'enhelej', group: 'grcka', cat: 1, country: 'Severna Makedonija', region: 'Ohridsko jezero',
  lat: 41.1172, lon: 20.8019, attested: 'II vek p.n.e. (Polibije); Livije XXVII.32', period: 'Antika',
  etym: 'Grad Enhelejaca na Via Egnatia, glavna stanica između Drača i Soluna. Grčko ime se dovodi u vezu sa λύχνος „svetiljka". Prelaz Lychnidos > Ohrid ide preko oblika *Lychridos i romanskog izgovora, sa gubljenjem početnog l- i metatezom; prvi slovenski oblik Ohridъ javlja se u IX veku. Ovo je uz Naissus i Astibo najsloženiji fonetski put u čitavoj bazi i još jedan dokaz da su Sloveni imena preuzimali od romanskih i grčkih govornika, a ne od Ilira.',
  link: 'unrelated', conf: 'visoka',
  src: ['Livije XXVII.32', 'Hierokle, Synekdemos 641', 'Skok, Etimologijski rječnik II', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p062', name: 'Lissus', local: 'Λισσός / Lissus', modern: 'Lješ (Lezhë)', family: 'pal',
  type: 'toponim', root: 'ilir', group: 'ilirska', cat: 1, country: 'Albanija', region: 'ušće Drima, severna Albanija',
  lat: 41.7836, lon: 19.6436, attested: '385. p.n.e. (Diodor XV.13); Polibije VIII.13', period: 'Antika',
  etym: 'Grčka kolonija Dionisija Sirakuškog u ilirskoj zemlji, kasnije ilirsko utvrđenje. Za ovu bazu Lissus ima poseban značaj: on je ZAPADNA TAČKA JIREČEKOVE LINIJE. Jireček je 1901. povukao granicu latinskih i grčkih natpisa od Lisa preko Skoplja i Sofije do Crnog mora; sve severno od nje bilo je latinsko, sve južno grčko. Ta linija objašnjava zašto se antička imena severno od nje prenose Slovenima preko romanskog, a južno preko grčkog, i zašto su Vlasi nastali baš na severnoj strani.',
  link: 'unrelated', conf: 'visoka',
  src: ['Diodor XV.13', 'Polibije VIII.13', 'Jireček, Die Romanen in den Städten Dalmatiens I (1901)', 'Wilkes, The Illyrians']
},
{
  id: 'p063', name: 'Bellum Batonianum', local: 'Bellum Batonianum / Batonov ustanak', family: 'pal',
  modern: 'Bosna, Slavonija, Srem',
  type: 'horonim', root: 'desitijat', group: 'ilirska', cat: 1, country: 'BiH / Hrvatska / Srbija', region: 'Dalmacija i Panonija',
  lat: 44.1000, lon: 18.0000, attested: '6–9. n.e. (Velej Paterkul II.110–116; Kasije Dion LV–LVI)', period: 'Antika',
  etym: 'Poslednji i najveći ustanak paleobalkanskih naroda protiv Rima, koji je Svetonije nazvao najtežim ratom posle punskih; Rim je protiv dva Batona — dezitijatskog i breučkog — angažovao petnaest legija. Slom 9. n.e. je prelomni datum čitave porodice PAL: posle njega nema više ilirske ni panonske politike, nego samo romanizacija. Sve što se o „kontinuitetu" Ilira tvrdi mora proći kroz ovu tačku, jer od 9. n.e. do doseljenja Slovena stoji šest vekova rimske uprave, vojne službe, gradskog života i latinskog jezika.',
  link: 'direct', conf: 'visoka',
  src: ['Velej Paterkul II.110–116', 'Kasije Dion LV.29–LVI.17', 'Svetonije, Tiberius 16', 'Wilkes, Dalmatia', 'Mócsy, Pannonia and Upper Moesia']
},

/* ==================================================================
   E. DAČKO-GETSKI KRUG
   ================================================================== */
{
  id: 'p064', name: 'Daci (Δάκοι)', local: 'Δάκοι / Daci', family: 'pal',
  modern: 'Transilvanija, Banat, Oltenija',
  type: 'etnonim', root: 'dak', group: 'dackogetska', cat: 2, country: 'Rumunija', region: 'Transilvanija, Karpati',
  lat: 45.8000, lon: 23.5000, attested: 'I vek p.n.e. (Cezar, De bello Gallico VI.25); Strabon VII.3', period: 'Antika',
  etym: 'Narod Karpatskog basena, po Strabonu istog jezika kao Geti. Pod Burebistom (I vek p.n.e.) i Decebalom stvaraju moćnu državu, koju Trajan uništava u dva rata 101–106; osvajanje je ovekovečeno na Trajanovom stubu. Dačko pitanje je za ovu bazu poučno jer je u Rumuniji tokom XX veka odigralo istu ulogu koju u srpskom slučaju igra tribalsko: dakizam je tražio neprekinut kontinuitet Dačana do modernih Rumuna, dok ozbiljna nauka govori o romanizaciji i o spornom pitanju kontinuiteta severno od Dunava posle Aurelijanovog povlačenja 271.',
  link: 'direct', conf: 'visoka',
  src: ['Strabon VII.3.11–13', 'Kasije Dion LXVII–LXVIII', 'Jordanes, Getica', 'Georgiev, Trakite i tehniyat ezik', 'Schramm, Nordpontische Ströme']
},
{
  id: 'p065', name: 'Dacia Traiana', local: 'Dacia Traiana', family: 'pal',
  modern: 'Transilvanija, Banat, Oltenija',
  type: 'horonim', root: 'dak', group: 'romanska', cat: 2, country: 'Rumunija', region: 'severno od Dunava',
  lat: 46.0000, lon: 24.0000, attested: '106. n.e. (Trajanovo osvajanje)', period: 'Antika',
  etym: 'Rimska provincija severno od Dunava, jedina koju je Carstvo osvojilo preko te granice i jedina koju je zvanično napustilo (271/275). Kratkoća rimske vlasti — svega 165 godina — jezgro je rasprave o rumunskom kontinuitetu: da li je romanizovano stanovništvo ostalo u Karpatima, ili su Rumuni nastali južno od Dunava i doselili se kasnije. Za ovu bazu spor je važan kao paralela: i tu se iz postojanja imena pokušava izvesti postojanje naroda.',
  link: 'direct', conf: 'visoka',
  src: ['Eutropije VIII.6, IX.15', 'CIL III', 'Schramm, Ein Damm bricht (1997)', 'Vékony, Dacians, Romans, Romanians']
},
{
  id: 'p066', name: 'Sarmizegetusa Regia', local: 'Σαρμιζεγέθουσα', modern: 'Grădiștea Muncelului', family: 'pal',
  type: 'toponim', root: 'sarmizeget', group: 'dackogetska', cat: 2, country: 'Rumunija', region: 'planine Orăștie, Hunedoara',
  lat: 45.6211, lon: 23.3117, attested: 'II vek n.e. (Ptolomej III.8); Trajanov stub', period: 'Antika',
  etym: 'Prestonica dačke države i najveće dačko utvrđenje, sa svetilištima i kalendarskim krugom. Razoreno 106. Ime je dačko, sa drugim delom -zegethusa koji se povezuje sa dačkim „utvrđenje"; prvi deo je nejasan. Nijedan oblik imena nije preživeo u rumunskom — današnji naziv je moderna rekonstrukcija iz antičkih izvora, što je važan podsetnik da savremena upotreba antičkog imena nije isto što i njegovo preživljavanje.',
  link: 'direct', conf: 'visoka',
  src: ['Ptolomej III.8', 'Kasije Dion LXVIII', 'Daicoviciu, Dacica', 'Georgiev, Trakite i tehniyat ezik']
},
{
  id: 'p067', name: 'Ulpia Traiana Sarmizegetusa', local: 'Colonia Ulpia Traiana Augusta Dacica Sarmizegetusa', modern: 'Sarmizegetusa (Hunedoara)', family: 'pal',
  type: 'toponim', root: 'sarmizeget', group: 'romanska', cat: 2, country: 'Rumunija', region: 'Hunedoara, Železna vrata Transilvanije',
  lat: 45.5147, lon: 22.7869, attested: 'oko 108. n.e. (osnivanje kolonije)', period: 'Antika',
  etym: 'Rimska prestonica Dakije, osnovana četrdesetak kilometara od razorene dačke Sarmizegetuse, sa čijim je imenom svesno povezana. To je redak i vredan slučaj: rimska država sama izvodi ARHAIZIRAJUĆE imenovanje, preuzimajući ime pobeđene prestonice za novoosnovanu koloniju radi legitimacije. Isti postupak koji će hiljadu godina kasnije Vizantinci primeniti kada Srbe nazovu Tribalima.',
  link: 'direct', conf: 'visoka',
  src: ['CIL III', 'Ptolomej III.8', 'Étienne–Piso, Ulpia Traiana Sarmizegetusa', 'Mócsy, Pannonia and Upper Moesia']
},
{
  id: 'p068', name: 'Carpi', local: 'Καρποί / Carpi', family: 'pal',
  modern: 'Moldavija i istočna Rumunija',
  type: 'etnonim', root: 'karp', group: 'dackogetska', cat: 2, country: 'Rumunija / Moldavija', region: 'istočni Karpati, Moldavska visoravan',
  lat: 46.7000, lon: 27.0000, attested: 'II vek n.e. (Ptolomej III.5); Zosim I', period: 'Antika',
  etym: 'Slobodno dačko pleme istočno od rimske Dakije, koje je u III veku vodilo teške ratove sa Carstvom; Aurelijan i Dioklecijan nose pridevak Carpicus Maximus. Ime se povezuje sa oronimom Karpati, ali smer izvođenja nije siguran. Carpicus Maximus je dobra paralela Justinijanovom Anticus Maximus iz porodice ANT: carski pobednički pridevci su najpouzdaniji spoljni dokaz da je neko ime u datom trenutku označavalo stvarnu političku silu.',
  link: 'direct', conf: 'srednja',
  src: ['Ptolomej III.5', 'Zosim I.20', 'Historia Augusta', 'Bichir, Cultura carpică']
},
{
  id: 'p069', name: 'Costoboci', local: 'Κοστωβῶκοι / Costoboci', family: 'pal',
  modern: 'severni Karpati, Zakarpatje',
  type: 'etnonim', root: 'kostobok', group: 'dackogetska', cat: 2, country: 'Ukrajina / Rumunija', region: 'severni Karpati, gornji Dnjestar',
  lat: 48.2000, lon: 24.5000, attested: 'II vek n.e. (Ptolomej III.5); Kasije Dion LXXI', period: 'Antika',
  etym: 'Dačko ili sarmatsko pleme severnih Karpata, koje je 170/171. provalilo duboko u Carstvo, sve do Elefsine u Grčkoj. Ime je nesigurne pripadnosti, a upravo zbog te nesigurnosti i položaja na prostoru gde će kasnije živeti Sloveni, Kostoboci se u XIX i XX veku povremeno proglašavaju Slovenima. Za to nema nikakvog osnova; njihova imena zabeležena na natpisima nisu slovenska.',
  link: 'direct', conf: 'niska',
  src: ['Ptolomej III.5', 'Kasije Dion LXXI', 'Pausanija X.34', 'Schramm, Nordpontische Ströme']
},
{
  id: 'p070', name: 'Bastarnae / Peucini', local: 'Βαστάρναι / Bastarnae', family: 'pal',
  modern: 'međurečje Pruta i Dnjestra, delta Dunava',
  type: 'etnonim', root: 'bastarn', group: 'neutvrdjena', cat: 2, country: 'Moldavija / Ukrajina / Rumunija', region: 'Prut, Dnjestar, delta Dunava',
  lat: 47.2000, lon: 28.2000, attested: 'III vek p.n.e. (Polibije XXV); Tacit, Germania 46', period: 'Antika',
  etym: 'Narod za koji Tacit u Germaniji 46 kaže da po jeziku, načinu života i staništu liči na Germane, ali da se mešanjem sa Sarmatima izobličio — u istom poglavlju u kome se koleba i oko Veneta. To poglavlje je jedan od najvažnijih tekstova čitave ove baze, jer u njemu antički pisac otvoreno priznaje da ne ume da razvrsta narode na granici. Peucini su ogranak Bastarna u delti Dunava (po ostrvu Peuke).',
  link: 'direct', conf: 'srednja',
  src: ['Tacit, Germania 46', 'Polibije XXV.6', 'Strabon VII.3.17', 'Schramm, Nordpontische Ströme']
},
{
  id: 'p071', name: 'Tyragetae', local: 'Τυραγέται', family: 'pal',
  modern: 'donji Dnjestar',
  type: 'etnonim', root: 'get', group: 'dackogetska', cat: 2, country: 'Ukrajina / Moldavija', region: 'donji tok Dnjestra (Tyras)',
  lat: 46.5000, lon: 30.0000, attested: 'Strabon VII.3.17; Plinije, NH IV.82', period: 'Antika',
  etym: 'Geti sa Dnjestra (Tyras) — složenica hidronima i etnonima, tipičan način imenovanja u antičkoj etnografiji stepe. Isti obrazac daje Thyssagetae i Massagetae. Za ovu bazu je važan kao podsetnik da je u zoni severno od Crnog mora, gde Ptolomej smešta i Σέρβοι (v. a-unose), etnografska nomenklatura bila kombinatorna i konvencionalna, pa se iz nje ne mogu izvoditi zaključci o stvarnim narodima.',
  link: 'direct', conf: 'niska',
  src: ['Strabon VII.3.17', 'Plinije, NH IV.82', 'Ptolomej III.10', 'Schramm, Nordpontische Ströme']
},
{
  id: 'p072', name: 'Scythia Minor', local: 'Scythia Minor / Μικρὰ Σκυθία', family: 'pal',
  modern: 'Dobrudža',
  type: 'horonim', root: 'skit', group: 'romanska', cat: 2, country: 'Rumunija / Bugarska', region: 'Dobrudža, između Dunava i Crnog mora',
  lat: 44.5000, lon: 28.2000, attested: 'oko 293. (Dioklecijanova reorganizacija); Strabon VII.4.5', period: 'Kasna antika',
  etym: 'Provincija Dobrudže, nazvana po Skitima koji tu u kasnoj antici odavno nisu živeli. To je najčistiji primer ADMINISTRATIVNOG ARHAIZMA u rimskoj upravi: država sama zadržava zastarelo etničko ime za teritoriju. Odatle i vizantijska navika da sve narode koji dolaze iz te zone — Bugare, Pečenege, Kumane, Ruse, konačno i Osmanlije — naziva Σκύθαι, što je jedan od najproduktivnijih arhaizama u čitavoj vizantijskoj književnosti (v. porodicu ARH).',
  link: 'direct', conf: 'visoka',
  src: ['Strabon VII.4.5', 'Notitia Dignitatum, Or. XXXIX', 'Hierokle, Synekdemos', 'Moravcsik, Byzantinoturcica II']
},
{
  id: 'p073', name: 'Sarmatae Iazyges', local: 'Ἰάζυγες / Iazyges', family: 'pal',
  modern: 'Banat i Alföld između Dunava i Tise',
  type: 'etnonim', root: 'sarmat', group: 'neutvrdjena', cat: 2, country: 'Mađarska / Srbija / Rumunija', region: 'Potisje, Banat, Bačka',
  lat: 46.5000, lon: 20.2000, attested: 'I vek n.e. (Plinije, NH IV.80); Tacit, Anali XII', period: 'Antika',
  etym: 'Iranski nomadski narod naseljen između Dunava i Tise, glavni protivnik Rima u markomanskim ratovima. Za ovu bazu su važni iz dva razloga: prvo, oni su nosioci iranskog sloja u Podunavlju, iz koga se izvodi jedna od predloženih etimologija etnonima Srb (v. b-unose i a-unose); drugo, ime Sarmatae postaće u vizantijskoj i renesansnoj književnosti standardni arhaizam za Poljake i Ruse — poljski sarmatizam XVI–XVIII veka je najrazvijeniji primer takve ideologije u Evropi i pravi je pandan ilirizmu.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH IV.80', 'Tacit, Anali XII.29–30', 'Kasije Dion LXXI', 'Harmatta, Studies in the History of the Sarmatians', 'Moravcsik, Byzantinoturcica']
},

/* ==================================================================
   F. PAJONSKI I MAKEDONSKI KRUG
   ================================================================== */
{
  id: 'p074', name: 'Paeones (Παίονες)', local: 'Παίονες', family: 'pal',
  modern: 'Povardarje, srednja i istočna Makedonija',
  type: 'etnonim', root: 'paion', group: 'pajonska', cat: 1, country: 'Severna Makedonija / Bugarska', region: 'srednji Vardar, Bregalnica, Strumica',
  lat: 41.7500, lon: 21.9000, attested: 'VIII vek p.n.e. (Homer, Ilijada II.848); Herodot V.1–16', period: 'Antika',
  etym: 'Narod Povardarja, kod Homera saveznici Trojanaca. Herodot opisuje Darijevo preseljavanje Peonaca u Aziju 511. p.n.e. Njihova jezička pripadnost nije rešena: nije ni ilirska ni tračka ni makedonska, nego verovatno zaseban indoevropski ogranak. Peonija je od Filipa II makedonski vazal, a od 168. p.n.e. rimska. Za ovu bazu su presudni jer je Παίονες postalo standardni vizantijski arhaizam za MAĐARE, po pukoj geografskoj asocijaciji sa Panonijom — što je jedan od najjasnijih dokaza da arhaizirajuće imenovanje ne pretenduje ni na kakvu etničku tačnost.',
  link: 'direct', conf: 'visoka',
  src: ['Homer, Ilijada II.848', 'Herodot V.1–16', 'Strabon VII fr. 38–41', 'Papazoglu, Srednjobalkanska plemena', 'Moravcsik, Byzantinoturcica II']
},
{
  id: 'p075', name: 'Paeonia', local: 'Παιονία', family: 'pal',
  modern: 'srednje Povardarje',
  type: 'horonim', root: 'paion', group: 'pajonska', cat: 1, country: 'Severna Makedonija', region: 'od Demir Kapije do Skopske kotline',
  lat: 41.8000, lon: 21.8000, attested: 'V vek p.n.e. (Herodot V.13); Livije XL.21', period: 'Antika',
  etym: 'Oblast Peonaca sa središtima u Bylazori i Stobima. Posle rimskog osvajanja postaje deo Makedonije. Ime je nestalo iz žive upotrebe, ali se u vizantijskoj književnosti održalo kao arhaizam — i to ne za ovu oblast, nego za Ugarsku. To razdvajanje geografskog referenta i imena je definicija arhaizirajućeg egzonima.',
  link: 'direct', conf: 'visoka',
  src: ['Herodot V.13', 'Livije XL.21', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p076', name: 'Bylazora', local: 'Βυλάζωρα', modern: 'Veles (Knežje, Sveti Nikole)', family: 'pal',
  type: 'toponim', root: 'paion', group: 'pajonska', cat: 1, country: 'Severna Makedonija', region: 'gornji Vardar',
  lat: 41.8700, lon: 21.7000, attested: '217. p.n.e. (Polibije V.97)', period: 'Antika',
  etym: 'Najveći grad Peonije, koji Filip V zauzima 217. p.n.e. da bi zatvorio dardanski prodor u Makedoniju. Ime je peonsko, verovatno od korena *bylazora „belo tlo" ili slično; sigurne etimologije nema. Grad je napušten u rimsko doba i ime nije preživelo — današnji Veles je slovensko ime. Kao i Viminacijum, kontrolni primer: prekid gradskog života znači i prekid imena.',
  link: 'direct', conf: 'srednja',
  src: ['Polibije V.97', 'Livije XLIV.26', 'Papazoglu, Srednjobalkanska plemena', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p077', name: 'Pelagones', local: 'Πελαγόνες', family: 'pal',
  modern: 'Pelagonija, Bitolj—Prilep',
  type: 'etnonim', root: 'pelagon', group: 'pajonska', cat: 1, country: 'Severna Makedonija / Grčka', region: 'Pelagonijska ravnica',
  lat: 41.3000, lon: 21.4000, attested: 'V vek p.n.e. (Tukidid II.99); Strabon VII fr. 38', period: 'Antika',
  etym: 'Narod Pelagonijske ravnice, čija je pripadnost sporna između peonske i gornjomakedonske. Tukidid ih navodi među narodima koje su Makedonci pokorili. Ime se dovodi u vezu sa grčkim πέλαγος „ravan, pučina" — ako je tačno, to je grčko ime za oblast, a ne domaće.',
  link: 'direct', conf: 'srednja',
  src: ['Tukidid II.99', 'Strabon VII fr. 38', 'Papazoglu, Srednjobalkanska plemena', 'Hammond, A History of Macedonia I']
},
{
  id: 'p078', name: 'Pelagonia', local: 'Πελαγονία', family: 'pal',
  modern: 'Pelagonija',
  type: 'horonim', root: 'pelagon', group: 'grcka', cat: 1, country: 'Severna Makedonija / Grčka', region: 'Bitolj, Prilep, Lerin',
  lat: 41.2500, lon: 21.4000, attested: 'V vek p.n.e.; vizantijska tema od XI veka', period: 'Antika',
  etym: 'Oblast Pelagonaca, koja je od svih paleobalkanskih horonima na jugu imala najduži život: preživela je antiku, bila vizantijska episkopija i tema, i još je u živoj upotrebi kao geografski naziv. Razlog je isti kao kod Dalmacije — ime je vezano za jasno omeđenu prirodnu celinu, a ne za narod koji može nestati.',
  link: 'direct', conf: 'visoka',
  src: ['Hierokle, Synekdemos 641', 'Ana Komnina, Aleksijada', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p079', name: 'Lyncestae', local: 'Λυγκησταί', family: 'pal',
  modern: 'Bitoljsko polje',
  type: 'etnonim', root: 'lynkest', group: 'grcka', cat: 1, country: 'Severna Makedonija', region: 'Lynkestis, Bitoljsko polje',
  lat: 41.0300, lon: 21.3400, attested: 'V vek p.n.e. (Tukidid II.99, IV.83)', period: 'Antika',
  etym: 'Gornjomakedonsko pleme Bitoljskog polja, iz koga potiče Aleksandar Linkestidski, savremenik Aleksandra Velikog. Linkestida je jedna od gornjomakedonskih kneževina koje je Filip II uklopio u makedonsku državu. Njihova pripadnost je verovatno grčko-makedonska, moguće sa ilirskom primesom — još jedna zona jezičkog prelaza.',
  link: 'direct', conf: 'srednja',
  src: ['Tukidid II.99, IV.83', 'Strabon VII.7.8', 'Hammond, A History of Macedonia I', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p080', name: 'Heraclea Lyncestis', local: 'Ἡράκλεια Λυγκηστίς', modern: 'Bitolj (arheološki lokalitet)', family: 'pal',
  type: 'toponim', root: 'lynkest', group: 'grcka', cat: 1, country: 'Severna Makedonija', region: 'Bitolj, Via Egnatia',
  lat: 41.0111, lon: 21.3167, attested: 'IV vek p.n.e. (osnovao Filip II)', period: 'Antika',
  etym: 'Grad koji je Filip II osnovao u Linkestidi, značajna stanica na Via Egnatia i kasnije episkopsko središte sa čuvenim ranohrišćanskim mozaicima. Ime je grčko (po Heraklu) sa etničkim determinativom po Linkestima — obrazac Ἡράκλεια + oblast koji Grci koriste da razlikuju desetine istoimenih gradova. Isti problem razlikovanja istoimenih mesta postoji i u ovoj bazi i rešava se navođenjem države i oblasti uz svaki unos.',
  link: 'direct', conf: 'visoka',
  src: ['Livije XLII.51', 'Hierokle, Synekdemos 641', 'Hammond, A History of Macedonia', 'Wiseman, Stobi']
},
{
  id: 'p081', name: 'Orestae', local: 'Ὀρέσται', family: 'pal',
  modern: 'Kostur (Kastoria), zapadna Makedonija',
  type: 'etnonim', root: 'orest', group: 'grcka', cat: 1, country: 'Grčka', region: 'Orestis, Kostursko jezero',
  lat: 40.5200, lon: 21.2700, attested: 'V vek p.n.e. (Tukidid II.80); Strabon IX.5.11', period: 'Antika',
  etym: 'Gornjomakedonsko pleme oko Kosturskog jezera. Strabon ih smešta među molosko-epirske narode, Tukidid među makedonske. Iz Orestide potiče Ptolemej I Soter. Ime su Grci povezivali sa mitskim Orestom, što je narodna etimologija; verovatnije je od ὄρος „planina".',
  link: 'direct', conf: 'srednja',
  src: ['Tukidid II.80', 'Strabon IX.5.11', 'Hammond, A History of Macedonia I']
},
{
  id: 'p082', name: 'Derrones i pajonska plemena', local: 'Δέρρωνες, Λαιαῖοι, Δόβηρες, Ἀγριᾶνες', family: 'pal',
  modern: 'gornja Struma i Osogovo',
  type: 'etnonim', root: 'paion', group: 'pajonska', cat: 1, country: 'Severna Makedonija / Bugarska', region: 'Osogovo, gornja Struma, Kriva Palanka',
  lat: 42.0500, lon: 22.4000, attested: 'V vek p.n.e. (Herodot V.16; numizmatika)', period: 'Antika',
  etym: 'Zajednički unos za peonska plemena poznata pretežno iz novca: Deroni su kovali najteže srebrne novce arhajske Grčke (dekadrahme od preko 40 grama), Lajeji i Doberi javljaju se kod Tukidida i Herodota. Njihov novac je najbogatiji materijalni trag Peonaca i pokazuje visok stepen ekonomske razvijenosti u V veku p.n.e. — što čini upadljivijim to koliko je malo od njihovog jezika ostalo.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot V.16', 'Tukidid II.98–100', 'Papazoglu, Srednjobalkanska plemena', 'Gaebler, Die antiken Münzen Nord-Griechenlands']
},
{
  id: 'p083', name: 'Bisaltae', local: 'Βισάλται', family: 'pal',
  modern: 'donja Struma, oblast Sera',
  type: 'etnonim', root: 'trak', group: 'tracka', cat: 1, country: 'Grčka', region: 'donja Struma, Serska ravnica',
  lat: 40.9500, lon: 23.5500, attested: 'V vek p.n.e. (Herodot VII.115; Tukidid IV.109)', period: 'Antika',
  etym: 'Tračko pleme donje Strume, poznato po rudnicima srebra i po sopstvenom novcu. Herodot beleži da je njihov kralj odbio da se pokori Kserksu. Bisaltija je kasnije makedonska, pa rimska. Kao i kod Derona, materijalni trag je bogat, jezički trag nikakav.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot VII.115, VIII.116', 'Tukidid IV.109', 'Hammond, A History of Macedonia I']
},
{
  id: 'p084', name: 'Macedones (Μακεδόνες)', local: 'Μακεδόνες', family: 'pal',
  modern: 'Egejska Makedonija i Pirinska Makedonija',
  type: 'etnonim', root: 'makedon', group: 'grcka', cat: 1, country: 'Grčka / Severna Makedonija', region: 'Ematija, Pijerija, Bottiaia',
  lat: 40.7500, lon: 22.4000, attested: 'VII vek p.n.e. (Herodot V.22, VIII.137)', period: 'Antika',
  etym: 'Narod koji je pod Filipom II i Aleksandrom pokorio Balkan i Persiju. Pitanje jezika Makedonaca — grčki dijalekat ili srodan ali zaseban indoevropski jezik — jedno je od najstarijih i politički najopterećenijih u paleobalkanistici; preovlađujuće mišljenje danas je da je reč o severnogrčkom dijalektu. Ime se izvodi iz grčkog μακεδνός „visok, vitak". Za ovu bazu Makedonci su važni kao krajnji primer imena čija je moderna upotreba potpuno nezavisna od antičkog referenta.',
  link: 'direct', conf: 'visoka',
  src: ['Herodot V.22, VIII.137', 'Hammond, A History of Macedonia I–III', 'Katičić, Ancient Languages of the Balkans', 'Masson, Oxford Classical Dictionary s.v. Macedonian language']
},
{
  id: 'p085', name: 'Macedonia (provincija)', local: 'Provincia Macedonia', family: 'pal',
  modern: 'severna Grčka i Severna Makedonija',
  type: 'horonim', root: 'makedon', group: 'grcka', cat: 1, country: 'Grčka / Severna Makedonija / Albanija', region: 'od Jadrana do Neste',
  lat: 40.9000, lon: 22.3000, attested: '146. p.n.e. (rimska provincija)', period: 'Antika',
  etym: 'Prva rimska provincija na Balkanu, obrazovana posle ukidanja makedonskog kraljevstva. Kroz nju prolazi Via Egnatia. Dioklecijan je deli na Macedonia Prima i Secunda (Salutaris). Provincija leži JUŽNO od Jirečekove linije i ostaje grčkojezična — što je razlog zbog koga su antička imena u Makedoniji Slovenima prenošena preko grčkog (Lychnidos > Ohrid, Thessalonike > Solun), a u Meziji preko latinskog.',
  link: 'direct', conf: 'visoka',
  src: ['Livije XLV.29–30', 'Hierokle, Synekdemos', 'Papazoglu, Les villes de Macédoine à l\'époque romaine', 'Jireček, Die Romanen in den Städten Dalmatiens']
},

/* ==================================================================
   G. ROMANIZACIJA, JIREČEKOVA LINIJA I VLAŠKI KONTINUITET
   Tumačna sidra porodice: mehanizam kojim su paleobalkanska imena
   stvarno dospela do Slovena.
   ================================================================== */
{
  id: 'p086', name: 'Jirečekova linija', local: 'Jireček-Linie / linea Jireček', family: 'pal',
  modern: 'Lissus — Naissus — Serdica — Odessos',
  type: 'horonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Albanija / Srbija / Bugarska', region: 'od Lisa preko Skoplja i Sofije do Crnog mora',
  lat: 42.5000, lon: 21.5000, attested: '1901. (Konstantin Jireček, Die Romanen in den Städten Dalmatiens)', period: 'Moderno doba',
  etym: 'TUMAČNO SIDRO PORODICE. Jireček je 1901. na osnovu rasporeda latinskih i grčkih natpisa povukao granicu između latinskog i grčkog kulturnog uticaja na Balkanu: od Lisa na Jadranu, preko Skoplja, Serdice i Stare planine do Crnog mora. Severno od nje latinski je bio jezik uprave, vojske i grada; južno grčki. Ta linija je najvažniji jedan podatak za razumevanje čitave ove porodice, jer objašnjava četiri stvari odjednom: zašto su Vlasi nastali severno a ne južno od nje; zašto se antička imena severno prenose Slovenima preko romanskog (Naissus > Niš), a južno preko grčkog (Lychnidos > Ohrid); zašto je paleobalkanskih jezičkih ostataka toliko malo; i zašto tvrdnja o neposrednom slovensko-paleobalkanskom kontinuitetu nema mehanizam kojim bi se objasnila. Napomena: linija nije oštra granica nego široki pojas, i kasnija istraživanja (Skok, Mihăescu, Gerov) su je više puta pomerala.',
  link: 'unrelated', conf: 'srednja',
  src: ['Jireček, Die Romanen in den Städten Dalmatiens während des Mittelalters I (1901)', 'Skok, Dolazak Slovena na Mediteran', 'Mihăescu, La langue latine dans le sud-est de l\'Europe (1978)', 'Gerov, Die lateinisch-griechische Sprachgrenze auf der Balkanhalbinsel']
},
{
  id: 'p087', name: 'Romanizacija Mezije i Dardanije', local: 'Romanisatio', family: 'pal',
  modern: 'centralni Balkan',
  type: 'horonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Srbija / Bugarska / Severna Makedonija', region: 'Pomoravlje, Kosovo, Ponišavlje',
  lat: 43.2000, lon: 21.9000, attested: 'I–IV vek n.e. (natpisi, vojni diplomi, Notitia Dignitatum)', period: 'Antika',
  etym: 'Mehanizam kojim su paleobalkanski narodi prestali da postoje kao jezičke zajednice. Njegovi nosioci su bili vojska (domaći regruti služe dvadeset pet godina na latinskom i vraćaju se kao rimski građani), rudnici, gradovi i putevi — pre svega Via Militaris od Singidunuma do Konstantinopolja. Do IV veka natpisi u Gornjoj Meziji su gotovo isključivo latinski, a domaća lična imena nestaju iz epigrafije. Ono što ostaje jeste romanski govor lokalnog stanovništva, iz koga će nastati istočnoromanski jezici i preko koga će Sloveni preuzeti imena mesta.',
  link: 'unrelated', conf: 'visoka',
  src: ['Mócsy, Gesellschaft und Romanisation in der römischen Provinz Moesia Superior (1970)', 'Mihăescu, La langue latine dans le sud-est de l\'Europe', 'Petrović, Inscriptions de la Mésie Supérieure', 'Velkov, Cities in Thrace and Dacia']
},
{
  id: 'p088', name: 'Vlasi / Aromuni (Pind)', local: 'Ἀρμᾶνji / Aromâni / Βλάχοι', family: 'pal',
  modern: 'Pind, Tesalija, Epir',
  type: 'etnonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Grčka / Albanija / Severna Makedonija', region: 'planine Pinda, Tesalija, Epir',
  lat: 39.8000, lon: 21.3000, attested: 'oko 976. (Jovan Skilica, o Vlasima kod jezera Prespa)', period: 'Srednji vek',
  etym: 'JEZIČKI POTOMCI PALEOBALKANSKIH NARODA. Aromuni govore istočnoromanskim jezikom koji je nastao iz balkanskog latiniteta, sa supstratnim slojem tračko-ilirskog porekla i sa istim tipom supstratnih reči kakve ima albanski. Njihovo prvo pominjanje je kod Skilice 976, u vezi sa ubistvom Davida Komitopula „na Lepim Hrastovima" između Kastorije i Prespe. Vizantinci ih zovu Βλάχοι, Sloveni Vlasi, sve od germanskog *walhaz „stranac, Rimljanin" — iste reči od koje su Welsh, Wallonia i Wallachia. Ovaj unos je odgovor na pitanje šta se dogodilo sa Tribalima, Dardancima i Mezima: nisu postali Sloveni, nego romanski govornici, i njihovi potomci govore aromunski.',
  link: 'unrelated', conf: 'visoka',
  src: ['Jovan Skilica, Synopsis Historion', 'Kekaumen, Strategikon', 'Weigand, Die Aromunen (1894–95)', 'Winnifrith, The Vlachs: The History of a Balkan People (1987)', 'Mihăescu, La langue latine dans le sud-est de l\'Europe']
},
{
  id: 'p089', name: 'Meglenoromuni', local: 'Vlaș / Μεγλενίτες', family: 'pal',
  modern: 'Meglen (Moglena), grčko-makedonsko pograničje',
  type: 'etnonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Grčka / Severna Makedonija', region: 'Meglen, dolina Mogleničke reke',
  lat: 41.0800, lon: 22.2500, attested: 'XII vek posredno; naučno opisani u XIX veku', period: 'Srednji vek',
  etym: 'Najmanja i najizolovanija istočnoromanska zajednica, čiji jezik zauzima poseban položaj između dakorumunskog i aromunskog. Njihovo postojanje je važan argument u raspravi o mestu nastanka istočnoromanskih jezika: raspored Aromuna, Meglenoromuna i Istrorumuna ukazuje na to da je jezgro balkanskog latiniteta bilo južno od Dunava, a ne u Karpatima.',
  link: 'unrelated', conf: 'srednja',
  src: ['Weigand, Vlacho-Meglen (1892)', 'Capidan, Meglenoromânii', 'Winnifrith, The Vlachs']
},
{
  id: 'p090', name: 'Istrorumuni', local: 'Vlåš / Žejånci', family: 'pal',
  modern: 'Ćićarija i Učka, Istra',
  type: 'etnonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'Žejane, Šušnjevica, Istra',
  lat: 45.2600, lon: 14.2300, attested: 'XII–XIII vek (istarske isprave o „Rumerima")', period: 'Srednji vek',
  etym: 'Najzapadnija i danas gotovo izumrla istočnoromanska zajednica u Istri, sa manje od dvesta govornika. Njihov jezik je najbliži dakorumunskom, što ukazuje na seobu iz Podunavlja preko Like u kasnom srednjem veku. Za ovu bazu su važni jer pokazuju da su Vlasi bili pokretno pastirsko stanovništvo koje se kretalo čitavim Balkanom — pa se ni njihovo prisustvo na nekom mestu ne sme čitati kao dokaz kontinuiteta od antike na tom istom mestu.',
  link: 'unrelated', conf: 'visoka',
  src: ['Pușcariu, Studii istroromâne', 'Kovačec, Descrierea istroromânei actuale', 'Winnifrith, The Vlachs']
},
{
  id: 'p091', name: 'Timočki Vlasi', local: 'Rumâni / Vlasi', family: 'pal',
  modern: 'istočna Srbija, Negotinska krajina i Homolje',
  type: 'etnonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Srbija', region: 'Timočka krajina, Homolje, Ključ',
  lat: 44.1000, lon: 22.2000, attested: 'XVIII–XIX vek (austrijski i srpski popisi)', period: 'Novi vek',
  etym: 'Govornici dakorumunskih dijalekata u istočnoj Srbiji, na prostoru nekadašnjih Tribala i Timaha. VAŽNO METODOLOŠKO UPOZORENJE: iako se nalaze tačno na teritoriji antičkih Tribala i govore romanski, oni NISU njihovi neprekinuti potomci — istorijski i dijalektološki dokazi upućuju na doseljavanje iz Vlaške i Banata tokom XVIII i početkom XIX veka, posle austro-turskih ratova. Ovo je najbolji primer u čitavoj bazi zašto se podudaranje jezika i prostora ne sme čitati kao kontinuitet: sve tri komponente — mesto, jezik i tip privrede — poklapaju se sa antičkom slikom, a ipak je reč o novovekovnoj seobi.',
  link: 'unrelated', conf: 'visoka',
  src: ['Cvijić, Balkansko poluostrvo', 'Weigand, Die rumänischen Dialekte der kleinen Walachei', 'Sikimić, Vlasi u Srbiji', 'Winnifrith, The Vlachs']
},
{
  id: 'p092', name: 'Vlasi u srpskim srednjovekovnim poveljama', local: 'Vlasi — Žička, Dečanska i Banjska hrisovulja', family: 'pal',
  modern: 'Raška, Metohija, Polimlje',
  type: 'etnonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Srbija / Kosovo', region: 'Studenica, Banjska, Dečani',
  lat: 43.0000, lon: 20.5000, attested: '1219–1330. (Žička, Banjska i Dečanska hrisovulja)', period: 'Srednji vek',
  etym: 'Srpske vladarske povelje XIII i XIV veka dosledno razlikuju Srbe od Vlaha kao dve pravno različite kategorije stanovništva, sa različitim obavezama: Srbi su ratari, Vlasi stočari sa obavezom prenosa robe. Dečanska hrisovulja popisuje čitava vlaška katuna sa ličnim imenima, u kojima se romanska imena (Bukor, Sarban, Ursul, Radul, Šarban) mešaju sa slovenskim. To je najneposredniji dokaz da su romanski govornici — jezički potomci romanizovanih paleobalkanskih naroda — u srednjovekovnoj Srbiji postojali kao posebna, prepoznata skupina, i da su se tokom XIV–XVI veka posrbili. Kontinuitet postoji, ali ide ovim putem, a ne preko izmišljenog tribalskog nasleđa.',
  link: 'unrelated', conf: 'visoka',
  src: ['Dečanske hrisovulje (ed. Milojević)', 'Svetostefanska (Banjska) hrisovulja', 'Novaković, Zakonski spomenici srpskih država srednjega veka', 'Loma, Toponimija Banjske hrisovulje', 'Ćirković, Srbi među evropskim narodima']
},
{
  id: 'p093', name: 'Supstratni rečnik — albansko-rumunske podudarnosti', local: 'substratum balcanicum', family: 'pal',
  modern: 'centralni Balkan',
  type: 'horonim', root: 'vlah', group: 'neutvrdjena', cat: 1, country: 'Albanija / Rumunija / Severna Makedonija', region: 'zona ranog kontakta, verovatno oko Jirečekove linije',
  lat: 41.5000, lon: 20.6000, attested: 'utvrđeno lingvističkom analizom od XIX veka (Miklošič, Hasdeu)', period: 'Moderno doba',
  etym: 'Oko stotinu reči koje rumunski i albanski dele, a koje ne potiču ni iz latinskog, ni iz grčkog, ni iz slovenskog: brad/bredh „jela", mal/mal „obala, brdo", copil/kopil „dete", vatră/vatër „ognjište", ţap/cjap „jarac", brânză. To je najopipljiviji preostatak paleobalkanskih jezika i najjači dokaz da su preci Albanaca i preci Rumuna bili u dugotrajnom kontaktu u istoj zoni. Za ovu bazu je presudan zbog onoga što u tom spisku NE POSTOJI: nijedna od tih reči nema slovensku paralelu istog porekla. Ako bi Sloveni bili potomci ili neposredni naslednici Tribala i Dardanaca, taj supstratni sloj bi morao postojati i u srpskom — a ne postoji.',
  link: 'unrelated', conf: 'srednja',
  src: ['Miklosich, Die slavischen Elemente im Rumunischen', 'Hasdeu, Etymologicum Magnum Romaniae', 'Rosetti, Istoria limbii române', 'Katičić, Ancient Languages of the Balkans', 'Demiraj, Gjuhësi ballkanike']
},
{
  id: 'p094', name: 'Dardansko pitanje u albanskoj etnogenezi', local: 'quaestio Dardanica', family: 'pal',
  modern: 'Kosovo i severna Albanija',
  type: 'horonim', root: 'dardan', group: 'neutvrdjena', cat: 1, country: 'Kosovo / Albanija', region: 'Kosovo, Prokletije, severna Albanija',
  lat: 42.4000, lon: 20.5000, attested: 'rasprava od XIX veka (Hahn 1854) do danas', period: 'Moderno doba',
  etym: 'Najstarija i najžešća rasprava o paleobalkanskom kontinuitetu na ovom prostoru. Teza o albanskom poreklu od Ilira postavljena je kod Hahna 1854, a kasnije sužena na Dardance zbog položaja i onomastike. Argumenti za: albanski ima supstratni sloj koji odgovara paleobalkanskom, i geografski položaj se poklapa. Argumenti protiv: albanski ima romanske pozajmljenice koje ukazuju na dodir sa latinskim severno od Jirečekove linije, ali i pomorsku terminologiju koja je pretežno pozajmljena, što upućuje na planinsko a ne primorsko poreklo; nema albanskih toponima antičkog oblika u primorju; a prvo pominjanje Albanaca (Ἀλβανοί kod Mihaila Atalijata, 1079) dolazi tek u XI veku. Zaključak koji ova baza usvaja: pitanje je nerešeno i verovatno nerešivo raspoloživom građom, i svako korišćenje dardanskog imena kao gotovog dokaza — u bilo kom smeru — pripada politici, ne nauci.',
  link: 'disputed', conf: 'srednja',
  src: ['Hahn, Albanesische Studien (1854)', 'Jokl, Albaner (u Ebert, Reallexikon)', 'Katičić, Ancient Languages of the Balkans', 'Ölberg / Demiraj, o albanskoj etnogenezi', 'Mihailo Atalijat, Historia']
},
{
  id: 'p095', name: 'Moscopole (Voskopoja)', local: 'Moscopole / Moscopolea', modern: 'Voskopojë', family: 'pal',
  type: 'toponim', root: 'vlah', group: 'romanska', cat: 1, country: 'Albanija', region: 'jugoistočna Albanija, kod Korče',
  lat: 40.6300, lon: 20.5900, attested: 'XVII–XVIII vek (aromunska štamparija od 1731)', period: 'Novi vek',
  etym: 'Aromunski grad koji je u XVIII veku bio jedno od najvećih i najbogatijih naselja Balkana, sa štamparijom, Novom akademijom i prvim štampanim aromunskim tekstovima. Razoren 1769. i 1788. Za ovu bazu je važan kao dokaz da romanski govornici Balkana nisu bili samo pastirska periferija nego su imali i sopstvenu gradsku i književnu kulturu — i kao mera onoga što je izgubljeno kada se paleobalkansko nasleđe traži na pogrešnom mestu.',
  link: 'unrelated', conf: 'visoka',
  src: ['Peyfuss, Die Druckerei von Moschopolis (1989)', 'Winnifrith, The Vlachs', 'Weigand, Die Aromunen']
},
{
  id: 'p096', name: 'Tauresium', local: 'Ταυρήσιον', modern: 'Taor kod Skoplja', family: 'pal',
  type: 'toponim', root: 'dardan', group: 'romanska', cat: 1, country: 'Severna Makedonija', region: 'Skopska kotlina, Zelenikovo',
  lat: 41.8683, lon: 21.5347, attested: 'VI vek (Prokopije, De aedificiis IV.1)', period: 'Kasna antika',
  etym: 'Rodno selo Justinijana I u Dardaniji, pored koga je car podigao Iustiniana Prima. Justinijan je, dakle, po rođenju romanizovani Dardanac — poslednji car čiji je maternji jezik bio latinski. To je najjasnija tačka u kojoj se paleobalkanski sloj i istorija Carstva dodiruju, i istovremeno mera koliko je romanizacija bila potpuna: iz dardanskog sela dolazi vladar koji zakone piše na latinskom, a od dardanskog jezika u njegovim spisima nema ni traga.',
  link: 'unrelated', conf: 'srednja',
  src: ['Prokopije, De aedificiis IV.1', 'Iustiniani Novella XI (535)', 'Papazoglu, Srednjobalkanska plemena', 'Mihăescu, La langue latine dans le sud-est de l\'Europe']
},
{
  id: 'p097', name: 'Iustiniana Prima', local: 'Iustiniana Prima', modern: 'Caričin grad kod Lebana', family: 'pal',
  type: 'toponim', root: 'dardan', group: 'romanska', cat: 1, country: 'Srbija', region: 'Leskovačka kotlina, Pusta reka',
  lat: 42.9950, lon: 21.4083, attested: '535. (Iustiniani Novella XI)', period: 'Kasna antika',
  etym: 'Grad koji je Justinijan podigao blizu rodnog mesta i učinio ga sedištem arhiepiskopije nadležne za sve podunavske provincije. Napušten početkom VII veka pred Avarima i Slovenima. Ime nije preživelo, ali je titula arhiepiskopa Iustiniane Prime imala neobičan zagrobni život: Ohridska arhiepiskopija se od XI veka pozivala na nju kao na svoje pravno poreklo, a preko nje i kasnije crkvene polemike. To je crkveno-pravni pandan arhaizirajućem imenovanju — pozivanje na antički naslov radi legitimacije, bez ikakvog stvarnog kontinuiteta ustanove.',
  link: 'unrelated', conf: 'visoka',
  src: ['Iustiniani Novella XI (535)', 'Prokopije, De aedificiis IV.1', 'Bavant–Ivanišević, Caričin Grad — Justiniana Prima', 'Ostrogorski, Istorija Vizantije']
},

/* ==================================================================
   H. DOPUNSKI SLOJ — MANJA PLEMENA, GRADOVI I MEHANIZMI PRENOSA
   ================================================================== */
{
  id: 'p098', name: 'Ratiaria', local: 'Colonia Ulpia Traiana Ratiaria', modern: 'Arčar kod Vidina', family: 'pal',
  type: 'toponim', root: 'tribal', group: 'romanska', cat: 1, country: 'Bugarska', region: 'Podunavlje kod Vidina',
  lat: 43.8189, lon: 22.9847, attested: 'I vek n.e.; colonia pod Trajanom; Ptolomej III.9', period: 'Antika',
  etym: 'Središte civitas Triballorum i kasnije prestonica provincije Dacia Ripensis, logor XIII legije Gemina. Ime je verovatno keltsko (od ratis „paprat" ili od latinskog ratis „splav", po dunavskoj prevoznici). Za ovu bazu je važno da je administrativno središte Tribala nosilo NETRIBALSKO ime: ni tu ime naroda nije prešlo na grad. Razoren od Huna 447. i konačno u avarskim provalama.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.9', 'Notitia Dignitatum, Or. XLII', 'Velkov, Cities in Thrace and Dacia', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p099', name: 'Pautalia', local: 'Ulpia Pautalia', modern: 'Ćustendil (Kyustendil)', family: 'pal',
  type: 'toponim', root: 'dentelet', group: 'romanska', cat: 1, country: 'Bugarska', region: 'Kjustendilska kotlina, gornja Struma',
  lat: 42.2833, lon: 22.6833, attested: 'II vek n.e. (municipium pod Trajanom); Ptolomej III.11', period: 'Antika',
  etym: 'Glavni grad Dentheleta, poznat po termama. Slovensko ime grada nije izvedeno iz antičkog: srednjovekovni Velbužd (od slovenskog velbǫdъ „kamila") potpuno je nov naziv, a današnje Ćustendil je turcizam po Konstantinu Dejanoviću. Tri imena bez ijedne veze među njima, na istom mestu — najbolji dokaz da toponimijski kontinuitet nije zakon prirode nego posledica neprekinutog života govorne zajednice.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.11', 'Prokopije, De aedificiis IV.1', 'Gerov, Beiträge zur Geschichte der römischen Provinzen Moesien und Thrakien', 'Skok, Etimologijski rječnik III']
},
{
  id: 'p100', name: 'Tricornenses', local: 'Tricornenses / Tricornium', family: 'pal',
  modern: 'Ritopek kod Beograda',
  type: 'etnonim', root: 'trak', group: 'tracka', cat: 1, country: 'Srbija', region: 'Podunavlje istočno od Beograda',
  lat: 44.7300, lon: 20.6600, attested: 'I–II vek n.e. (natpisi; Notitia Dignitatum)', period: 'Antika',
  etym: 'Malo tračko pleme u neposrednom zaleđu Singidunuma, poznato iz natpisa kao civitas Tricornensium sa središtem u Tricorniumu (Ritopek). Ime je latinsko-opisno („tri roga", po tri brežuljka). Ovo je koristan primer mešanja slojeva u jednom imenu: tračko stanovništvo, keltsko susedstvo, latinsko ime, rimska administracija — i nijedan trag u današnjoj toponimiji.',
  link: 'direct', conf: 'srednja',
  src: ['CIL III', 'Notitia Dignitatum, Or. XLI', 'Mirković, Rimski gradovi na Dunavu u Gornjoj Meziji', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p101', name: 'Celegeri', local: 'Celegeri', family: 'pal',
  modern: 'zapadno Pomoravlje i Kolubara',
  type: 'etnonim', root: 'trak', group: 'neutvrdjena', cat: 1, country: 'Srbija', region: 'Mačva, Kolubara, Rudnik',
  lat: 44.2500, lon: 20.2000, attested: '77. n.e. (Plinije, NH III.149); natpisi', period: 'Antika',
  etym: 'Pleme severozapadne Srbije, poznato iz Plinijevog popisa i iz nekoliko natpisa. Ime izgleda keltsko, ali onomastika oblasti je mešovita ilirsko-keltsko-tračka — što je pravilo u širem pojasu oko Zapadne Morave. Uz Picensije i Tricornense, spada u najslabije poznata plemena i navodi se ovde upravo zbog toga: većina paleobalkanskih naroda su za nas samo imena na spisku, i svaka tvrdnja o njihovoj sudbini mora računati sa tom prazninom.',
  link: 'direct', conf: 'niska',
  src: ['Plinije, NH III.149', 'CIL III', 'Papazoglu, Srednjobalkanska plemena']
},
{
  id: 'p102', name: 'Crobyzi', local: 'Κρόβυζοι', family: 'pal',
  modern: 'severoistočna Bugarska i južna Dobrudža',
  type: 'etnonim', root: 'get', group: 'tracka', cat: 1, country: 'Bugarska', region: 'Ludogorje, primorje kod Varne',
  lat: 43.4000, lon: 27.4000, attested: 'V vek p.n.e. (Herodot IV.49); Strabon VII.5.12', period: 'Antika',
  etym: 'Tračko-getsko pleme između Balkana i Dunava, u dodiru sa grčkim gradovima crnomorske obale. Herodot ih pominje uz reke koje se ulivaju u Ister. Njihova oblast je zona najranijeg grčkog uticaja u unutrašnjosti, pa je i njihova helenizacija počela vekovima pre romanizacije unutrašnjosti — dokaz da Balkan nikada nije bio jedinstven jezički prostor koji bi se mogao „nasleđivati" u celini.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot IV.49', 'Strabon VII.5.12', 'Ptolomej III.10', 'Detschew, Die thrakischen Sprachreste']
},
{
  id: 'p103', name: 'Rodopska plemena — Dii, Satrae, Trausi', local: 'Δίοι, Σάτραι, Τραυσοί', family: 'pal',
  modern: 'Rodopi',
  type: 'etnonim', root: 'bes', group: 'tracka', cat: 1, country: 'Bugarska / Grčka', region: 'Rodopi, gornja Arda i Mesta',
  lat: 41.5500, lon: 24.7000, attested: 'V vek p.n.e. (Herodot VII.110–111; Tukidid II.96, VII.27)', period: 'Antika',
  etym: 'Planinska tračka plemena Rodopa, koja Rim nikada nije potpuno pokorio. Satri su, po Herodotu, jedini Tračani koji nikada nisu bili nikome podanici; Diji su bili najpoznatiji tračka najamnička pešadija, a Tukidid opisuje njihov pokolj u Mikalesu 413. p.n.e. kao najgori zločin rata. Njihova izolovanost objašnjava zašto su Besi u istim planinama sačuvali jezik do VI veka duže nego iko drugi na Balkanu.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot VII.110–111', 'Tukidid II.96, VII.27–30', 'Detschew, Die thrakischen Sprachreste', 'Velkov, Cities in Thrace and Dacia']
},
{
  id: 'p104', name: 'Edoni, Sinti i Odomanti', local: 'Ἠδωνοί, Σιντοί, Ὀδόμαντες', family: 'pal',
  modern: 'donja Strimon i Pangej',
  type: 'etnonim', root: 'trak', group: 'tracka', cat: 1, country: 'Grčka', region: 'Pangej, Amfipolj, donji Strimon',
  lat: 40.8500, lon: 24.0000, attested: 'V vek p.n.e. (Herodot V.11, VII.110; Tukidid I.100)', period: 'Antika',
  etym: 'Tračka plemena oko rudnika zlata i srebra Pangeja, zbog kojih su Atina i Makedonija vodile duge ratove; atinski poraz kod Drabeska 465. p.n.e. i osnivanje Amfipolja 437. deo su iste borbe. Ova plemena su primer paleobalkanskog naroda koji je nestao ne romanizacijom nego HELENIZACIJOM — južno od Jirečekove linije mehanizam je bio isti, ali je jezik bio drugi.',
  link: 'direct', conf: 'srednja',
  src: ['Herodot V.11, VII.110–113', 'Tukidid I.100, IV.102–108', 'Hammond, A History of Macedonia I']
},
{
  id: 'p105', name: 'Histri', local: 'Ἴστροι / Histri', family: 'pal',
  modern: 'Istra',
  type: 'etnonim', root: 'ilir', group: 'ilirska', cat: 1, country: 'Hrvatska / Slovenija', region: 'Istarsko poluostrvo',
  lat: 45.2000, lon: 13.9000, attested: '221. p.n.e. (Livije X, XLI); Plinije, NH III.129', period: 'Antika',
  etym: 'Narod po kome je Istra dobila ime, pokoren 177. p.n.e. posle pada Nezakcija. Njihova onomastika je bliža venetskoj i liburnskoj nego južnoilirskoj, pa Katičić i njih izdvaja u posebnu skupinu. Ime Histri antički pisci su pogrešno povezivali sa Istrom (Dunavom), verujući da se jedan krak reke uliva u Jadran — školski primer antičke narodne etimologije i podsetnik koliko su geografska imena u izvorima često rezultat pogrešnog zaključivanja, a ne obaveštenja.',
  link: 'direct', conf: 'visoka',
  src: ['Livije XLI.1–11', 'Plinije, NH III.129', 'Katičić, Ancient Languages of the Balkans', 'Wilkes, The Illyrians']
},
{
  id: 'p106', name: 'Metulum i Arupium', local: 'Metulum, Arupium', modern: 'Josipdol / Prozor kod Otočca', family: 'pal',
  type: 'toponim', root: 'japod', group: 'ilirska', cat: 1, country: 'Hrvatska', region: 'Lika, Gacka, Kapela',
  lat: 45.1800, lon: 15.2900, attested: '35. p.n.e. (Apijan, Illyrike 19–21); Ptolomej II.16', period: 'Antika',
  etym: 'Japodska uporišta koja je Oktavijan osvojio 35. p.n.e.; Apijan opisuje kako su branioci Metuluma zapalili grad i pobili sopstvene porodice pre nego što su se predali. Arupium je preživeo kao rimski municipij. Nijedno od dva imena nije prešlo u hrvatsku toponimiju — u Lici je prekid naseljenosti između antike i srednjeg veka bio potpun, za razliku od primorja.',
  link: 'direct', conf: 'srednja',
  src: ['Apijan, Illyrike 19–21', 'Ptolomej II.16', 'Wilkes, Dalmatia', 'Drechsler-Bižić, Japodska kulturna grupa']
},
{
  id: 'p107', name: 'Iader i Aenona', local: 'Iader, Aenona', modern: 'Zadar i Nin', family: 'pal',
  type: 'toponim', root: 'liburn', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'Ravni kotari, severna Dalmacija',
  lat: 44.1194, lon: 15.2314, attested: 'I vek p.n.e. (Plinije, NH III.140); colonia Iulia Iader', period: 'Antika',
  etym: 'Dva liburnska grada sa neprekinutim životom od antike do danas i sa imenima koja su preživela: Iader > Zadar (preko romanskog Jadera i mletačkog Zara), Aenona > Nin. Njihova sudbina je suprotna Metulumu i Bylazori i potvrđuje pravilo čitave porodice: ime preživljava tamo gde preživljava gradska zajednica koja ga izgovara. Nin je uz to i mesto prve hrvatske biskupije, pa se u njemu antički i slovenski sloj dodiruju neposredno.',
  link: 'direct', conf: 'visoka',
  src: ['Plinije, NH III.140', 'Konstantin VII, DAI 29–30', 'Skok, Etimologijski rječnik I', 'Suić, Antički grad na istočnom Jadranu']
},
{
  id: 'p108', name: 'Siscia', local: 'Segestica / Siscia', modern: 'Sisak', family: 'pal',
  type: 'toponim', root: 'panon', group: 'romanska', cat: 2, country: 'Hrvatska', region: 'ušće Kupe u Savu, Pokuplje',
  lat: 45.4869, lon: 16.3736, attested: '35. p.n.e. (Apijan, Illyrike 22–24); Strabon VII.5.2', period: 'Antika',
  etym: 'Panonski grad Segestana na ušću Kupe u Savu, koji Oktavijan osvaja 35. p.n.e. i pretvara u glavnu rečnu bazu za prodor u Panoniju; kasnije colonia Flavia Siscia i jedna od najvažnijih kovnica novca u Carstvu. Ime je preživelo u obliku Sisak, sa pravilnim slovenskim razvojem iz kasnolatinskog Siscia — još jedan slučaj romanskog posredovanja, ovoga puta u Panoniji.',
  link: 'direct', conf: 'visoka',
  src: ['Apijan, Illyrike 22–24', 'Strabon VII.5.2', 'Mócsy, Pannonia and Upper Moesia', 'Skok, Etimologijski rječnik III']
},
{
  id: 'p109', name: 'Mursa', local: 'Colonia Aelia Mursa', modern: 'Osijek', family: 'pal',
  type: 'toponim', root: 'panon', group: 'romanska', cat: 2, country: 'Hrvatska', region: 'Drava, Slavonija',
  lat: 45.5511, lon: 18.6939, attested: '133. n.e. (colonia pod Hadrijanom); Ptolomej II.15', period: 'Antika',
  etym: 'Grad Andizeta na Dravi, mesto najkrvavije bitke IV veka između Konstancija II i Magnencija 351. Ime je panonsko, verovatno od korena *mursa „močvara" — isti koren daje i savremeni hidronim Mursa/Mrsunja. Grad je uništen u avarskim provalama i ime je nestalo: Osijek je slovensko ime od oseka „nasip". Uz Viminacijum i Bylazoru, treći kontrolni primer prekida.',
  link: 'direct', conf: 'srednja',
  src: ['Ptolomej II.15', 'Amijan Marcelin XV.5', 'Mócsy, Pannonia and Upper Moesia', 'Skok, Etimologijski rječnik II']
},
{
  id: 'p110', name: 'Narona', local: 'Νάρωνα / Narona', modern: 'Vid kod Metkovića', family: 'pal',
  type: 'toponim', root: 'ilir', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'donja Neretva',
  lat: 43.0517, lon: 17.6167, attested: 'II vek p.n.e. (Polibije XXXII.9); colonia Iulia Narona', period: 'Antika',
  etym: 'Glavna rimska luka donje Neretve i središte conventus Naronitanus, sa čuvenim Avgusteumom. Ime je izvedeno iz hidronima Naron (Neretva) — još jedan slučaj reka → grad. Grad je nestao u VII veku, ali je hidronim preživeo: Naron > Neretva. To potvrđuje redosled trajnosti balkanskih imena — hidronim nadživi i grad i narod.',
  link: 'unrelated', conf: 'visoka',
  src: ['Polibije XXXII.9', 'Plinije, NH III.142', 'Wilkes, Dalmatia', 'Skok, Etimologijski rječnik II']
},
{
  id: 'p111', name: 'Epidaurum', local: 'Ἐπίδαυρος / Epidaurum', modern: 'Cavtat (i Dubrovnik kao naslednik)', family: 'pal',
  type: 'toponim', root: 'ilir', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'Konavle, Župa dubrovačka',
  lat: 42.6478, lon: 18.2131, attested: 'I vek p.n.e. (Plinije, NH III.143); colonia', period: 'Antika',
  etym: 'Rimska kolonija u Konavlima, razorena u VII veku, čije se stanovništvo prema Porfirogenitu (DAI 29) sklonilo na obližnju stenu i osnovalo Ragusium — Dubrovnik. To je najbolje dokumentovan slučaj romanskog gradskog kontinuiteta na istočnom Jadranu: dubrovački patriciji su govorili dalmatski još u XV veku, a statut je zabranjivao raspravu u Velikom veću na slovenskom. Uz Salonu i Split, dokaz da su romanski govornici bili posrednici između antike i slovenskog srednjeg veka.',
  link: 'unrelated', conf: 'visoka',
  src: ['Konstantin VII, DAI 29', 'Plinije, NH III.143', 'Jireček, Die Romanen in den Städten Dalmatiens', 'Bartoli, Das Dalmatische']
},
{
  id: 'p112', name: 'Burnum i Andetrium', local: 'Burnum, Andetrium', modern: 'Ivoševci i Muć', family: 'pal',
  type: 'toponim', root: 'delmat', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'Krka, Petrovo polje, Zagora',
  lat: 44.0167, lon: 16.0333, attested: 'I vek n.e.; logor XI legije Claudia', period: 'Antika',
  etym: 'Legijski logor na Krki i delmatsko uporište kod Muća, dve tačke rimskog nadzora nad Delmatima. Andetrium je poslednje uporište Batonovog ustanka, koje je Tiberije osvojio 9. n.e. Njihova mreža — logor, put, rudnik, grad — jeste konkretni mehanizam romanizacije koji se u raspravi o kontinuitetu najčešće prećutkuje, jer se o njemu govori kao o „rimskoj vlasti", a ne kao o promeni jezika stanovništva.',
  link: 'direct', conf: 'visoka',
  src: ['Kasije Dion LVI.12', 'CIL III', 'Wilkes, Dalmatia', 'Zaninović, Ilirsko pleme Delmati']
},
{
  id: 'p113', name: 'Apulum', local: 'Apulum', modern: 'Alba Iulia', family: 'pal',
  type: 'toponim', root: 'dak', group: 'romanska', cat: 2, country: 'Rumunija', region: 'dolina Mureša, Transilvanija',
  lat: 46.0667, lon: 23.5833, attested: 'II vek n.e. (Ptolomej III.8); logor XIII legije Gemina', period: 'Antika',
  etym: 'Najveći rimski grad Dakije, na mestu dačkog naselja Apoulon. Ime je dačko i preživelo je u mađarskom Gyulafehérvár i rumunskom Bălgrad / Alba Iulia samo posredno, preko slovenskog Belgrad („beli grad") — dakle sa potpunom promenom značenja. Ovo je poučna paralela Beogradu i Belgrаdu u Podunavlju: isto slovensko ime nastalo je nezavisno na više mesta, pa ni ono ne dokazuje nikakvu vezu.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej III.8', 'CIL III', 'Mócsy, Pannonia and Upper Moesia', 'Vékony, Dacians, Romans, Romanians']
},
{
  id: 'p114', name: 'Alburnus Maior', local: 'Alburnus Maior', modern: 'Roșia Montană', family: 'pal',
  type: 'toponim', root: 'pirust', group: 'romanska', cat: 2, country: 'Rumunija', region: 'Apuseni, zlatni rudnici Transilvanije',
  lat: 46.3078, lon: 23.1339, attested: '131–167. n.e. (voštane tablice iz rudnika)', period: 'Antika',
  etym: 'Rimski rudarski centar u kome su radili doseljeni ilirski Pirusti i Delmate (v. p044). Voštane tablice pronađene u rudnicima sadrže ugovore, priznanice i spiskove imena — među najvrednijim dokumentima o svakodnevnom životu u Carstvu i najneposredniji dokaz PLANSKOG PRESELJAVANJA paleobalkanskog stanovništva stotinama kilometara od zavičaja. Svaka teza o neprekinutom sedenju jednog naroda na jednom mestu mora objasniti ovaj dokument.',
  link: 'direct', conf: 'visoka',
  src: ['CIL III, tabulae ceratae Dacicae', 'Wilkes, Dalmatia', 'Mihăescu, La langue latine dans le sud-est de l\'Europe']
},
{
  id: 'p115', name: 'Tomis i pontski gradovi', local: 'Τόμις, Ἴστρος, Καλλατις, Ὀδησσός', family: 'pal',
  modern: 'Konstanca, Histria, Mangalija, Varna',
  type: 'toponim', root: 'skit', group: 'grcka', cat: 2, country: 'Rumunija / Bugarska', region: 'zapadna obala Crnog mora',
  lat: 44.1733, lon: 28.6383, attested: 'VII–VI vek p.n.e. (milećanske kolonije); Ovidije, Tristia', period: 'Antika',
  etym: 'Grčke kolonije zapadnog Pontosa, u čijem su zaleđu živeli Geti i Krobizi. Ovidije, prognan u Tomis 8. n.e., ostavio je jedinstveno svedočanstvo: piše da je naučio getski i sarmatski i da je na getskom čak sastavio pesmu. To je najbliže neposrednom svedočanstvu o nekom paleobalkanskom jeziku iz pera rimskog pisca — i istovremeno mera koliko malo znamo, jer od te pesme nije ostalo ništa.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ovidije, Tristia V.7, V.12; Epistulae ex Ponto', 'Strabon VII.6', 'Pippidi, Scythica Minora', 'Velkov, Cities in Thrace and Dacia']
},
{
  id: 'p116', name: 'Via Militaris i Via Egnatia', local: 'Via Militaris (Diagonalis), Via Egnatia', family: 'pal',
  modern: 'Beograd—Niš—Sofija—Carigrad; Drač—Ohrid—Solun',
  type: 'horonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Srbija / Bugarska / Albanija / Severna Makedonija / Grčka / Turska', region: 'dve glavne rimske balkanske magistrale',
  lat: 42.7000, lon: 22.5000, attested: 'II vek p.n.e. (Via Egnatia); I vek n.e. (Via Militaris)', period: 'Antika',
  etym: 'Dva puta koja su odredila jezičku kartu Balkana. Via Egnatia od Drača preko Ohrida do Soluna nosila je grčki; Via Militaris od Singidunuma preko Naissusa i Serdice do Konstantinopolja nosila je latinski. Gotovo svi gradovi čija su antička imena prešla u slovenske oblike leže na jednom od ta dva puta — Niš, Sofija, Skoplje, Ohrid, Solun, Plovdiv. Tu je i konkretno objašnjenje Jirečekove linije: ona nije etnička granica nego trag saobraćaja, vojske i uprave.',
  link: 'unrelated', conf: 'visoka',
  src: ['Itinerarium Antonini', 'Tabula Peutingeriana', 'Jireček, Die Heerstrasse von Belgrad nach Constantinopel (1877)', 'Mihăescu, La langue latine dans le sud-est de l\'Europe']
},
{
  id: 'p117', name: 'Dalmatski jezik (veljotski)', local: 'lingua dalmatica / vegliot', family: 'pal',
  modern: 'Krk, Rab, Zadar, Dubrovnik',
  type: 'horonim', root: 'dalmat', group: 'romanska', cat: 1, country: 'Hrvatska', region: 'istočnojadranska obala i ostrva',
  lat: 45.0300, lon: 14.5700, attested: '1897–98. (poslednji govornik Antonio Udina Burbur, Krk)', period: 'Novi vek',
  etym: 'Romanski jezik istočnog Jadrana, potomak latinskog govora dalmatinskih gradova, izumro 10. juna 1898. smrću Antonija Udine Burbura na Krku. Zabeležio ga je Matteo Bartoli neposredno pred nestanak. Za ovu porodicu je ovo završna tačka argumenta: romanizovano stanovništvo Balkana nije nestalo doseljenjem Slovena nego se održalo u gradovima i na ostrvima još hiljadu i trista godina, i tek je u XIX veku prestalo da postoji. Ono, a ne Sloveni, jeste neposredni naslednik paleobalkanskog sveta — i ono je Slovenima predalo imena.',
  link: 'unrelated', conf: 'visoka',
  src: ['Bartoli, Das Dalmatische (1906)', 'Muljačić, Das Dalmatische: Studien zu einer untergegangenen Sprache', 'Jireček, Die Romanen in den Städten Dalmatiens']
},
{
  id: 'p118', name: 'Paleobalkanski hidronimi — Danubius, Savus, Dravus, Drinus', local: 'Δανούβιος, Σάουος, Δράβος, Δρῖνος', family: 'pal',
  modern: 'Dunav, Sava, Drava, Drina',
  type: 'hidronim', root: 'ilir', group: 'neutvrdjena', cat: 1, country: 'Srbija / Hrvatska / BiH / Mađarska / Austrija', region: 'slivovi Dunava, Save, Drave i Drine',
  lat: 44.8700, lon: 20.2700, attested: 'I vek p.n.e. — II vek n.e. (Strabon, Plinije, Ptolomej)', period: 'Antika',
  etym: 'NAJTRAJNIJI SLOJ BALKANSKE ONOMASTIKE. Sve četiri velike reke nose imena starija od svih naroda u ovoj bazi: Danubius (keltsko-iranski koren *dānu- „reka"), Savus, Dravus i Drinus (indoevropski *dreu- / *sreu- „teći"). Sloveni su ih preuzeli sa pravilnim glasovnim razvojem i bez prekida. Ovo je istinski kontinuitet paleobalkanskog nasleđa u srpskom jeziku — ne etnički, nego čisto jezički prenos imena, i to najotpornije vrste imena. Pravilo koje iz toga sledi važi za čitavu bazu: što je objekat veći i nepokretniji, to mu je ime starije i otpornije; imena reka nadživljavaju imena naroda po pravilu za više od hiljadu godina.',
  link: 'unrelated', conf: 'visoka',
  src: ['Strabon VII.5', 'Plinije, NH III', 'Ptolomej II–III', 'Skok, Etimologijski rječnik', 'Loma, Prakosovo', 'Katičić, Ancient Languages of the Balkans']
},
{
  id: 'p119', name: 'Onomastičke oblasti Balkana (Katičić)', local: 'onomastica Illyrica et Thracica', family: 'pal',
  modern: 'epigrafski korpus centralnog Balkana',
  type: 'horonim', root: 'ilir', group: 'neutvrdjena', cat: 1, country: 'Srbija / BiH / Bugarska / Albanija', region: 'natpisi Dalmacije, Mezije i Trakije',
  lat: 43.5000, lon: 19.5000, attested: 'I–IV vek n.e. (CIL III; IMS; IGBulg)', period: 'Antika',
  etym: 'Ono što o paleobalkanskim jezicima uopšte znamo, znamo gotovo isključivo iz ličnih imena na rimskim natpisima i iz nekoliko desetina glosa. Katičić je na osnovu njihovog rasporeda izdvojio nekoliko onomastičkih oblasti — južnoilirsku, srednjodalmatinsku, liburnsko-venetsku, panonsku, dardansku i tračku — koje se ne poklapaju sa antičkim etničkim spiskovima. To je najvažniji metodološki nalaz čitave paleobalkanistike: granice jezika i granice plemena na Balkanu nikada se nisu poklapale, pa se ni pitanje „čiji su potomci" ne može postaviti onako kako ga postavljaju nacionalne istoriografije.',
  link: 'unrelated', conf: 'visoka',
  src: ['Katičić, Ancient Languages of the Balkans (1976)', 'Alföldy, Die Personennamen in der römischen Provinz Dalmatia (1969)', 'Detschew, Die thrakischen Sprachreste', 'Petrović, Inscriptions de la Mésie Supérieure']
},
{
  id: 'p120', name: 'Sklavinije na paleobalkanskom tlu', local: 'Σκλαβηνίαι', family: 'pal',
  modern: 'Balkan VII–IX veka',
  type: 'horonim', root: 'vlah', group: 'romanska', cat: 1, country: 'Grčka / Severna Makedonija / Albanija / Srbija', region: 'prostor nekadašnjih rimskih provincija',
  lat: 41.6000, lon: 22.5000, attested: 'VII–IX vek (Teofan, Nikifor, Miracula S. Demetrii)', period: 'Rani srednji vek',
  etym: 'ZAVRŠNI UNOS PORODICE — TAČKA SUSRETA. Slovenske Sklavinije nastaju na prostoru rimskih provincija čije stanovništvo je bilo romanizovano potomstvo Tribala, Dardanaca, Meza i Ilira. Susret nije bio ni zamena ni nasleđivanje nego trostruki proces: deo starosedelaca se povukao u gradove i na ostrva (odatle dalmatski jezik i Dubrovnik), deo u planine kao pastiri (odatle Vlasi i Aromuni), a deo se postepeno poslovenio, predajući Slovenima imena reka, planina i gradova. Zato je jedini kontinuitet koji ova baza može da dokumentuje ONOMASTIČKI — i zato porodice PAL i SLAV stoje jedna pored druge u ovoj bazi, a ne jedna iz druge. Za samu porodicu Sklavina v. s-unose.',
  link: 'unrelated', conf: 'srednja',
  src: ['Teofan Ispovednik, Chronographia', 'Miracula Sancti Demetrii II', 'Konstantin VII, DAI 29–36', 'Ostrogorski, Istorija Vizantije', 'Curta, The Making of the Slavs (2001)', 'v. s-unose u ovoj bazi']
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */
{
  id: 'p121', name: 'Bononia', local: 'Bononia / Βονωνία', modern: 'Vidin',
  type: 'toponim', family: 'pal', root: 'moes', group: 'keltska', cat: 1, country: 'Bugarska', region: 'Dacia Ripensis — dunavski limes uzvodno od Ratiarije',
  lat: 43.9932, lon: 22.8759, attested: 'III–IV vek (Itinerarium Antonini; Notitia Dignitatum, Or. XLII); VI vek Prokopije, De aedificiis IV.6; slovenski oblik Βιδίνη/Βιδύνη kod Skilice i Ane Komnine (XI–XII vek)', period: 'Kasna antika',
  etym: 'Rimsko utvrđenje na dunavskom limesu, kasnije u provinciji Dacia Ripensis. Ime je keltsko (isti lik nose Bononia/Bolonja i Bononia/Bulonj), od osnove bona „osnova, naselje“ koju ima i Vindobona; često navođeni stariji lik „Dunonia“ nema potvrdu u antičkim izvorima i ovde se ne uzima kao dokazan. Niz Bononia > *Bъdynь > Bdin > Vidin (grč. Βιδίνη, rum. Diiu) jedan je od najčistijih primera prenosa imena utvrđenja preko romanskog posrednika u slovenski, uz Naissus > Niš. Sa etnonimima Tribala ili Meza ime nema veze: i ovde je grad na tribalskom tlu poneo netribalsko ime (up. Ratiaria, p098).',
  link: 'unrelated', conf: 'visoka',
  src: ['Itinerarium Antonini (ed. Cuntz)', 'Notitia Dignitatum, Or. XLII', 'Prokopije, De aedificiis IV.6', 'Barrington Atlas, karta 21 E5', 'Mócsy, Pannonia and Upper Moesia (1974)']
},
{
  id: 'p122', name: 'Pulpudeva / Philippopolis', local: 'Pulpudeva / Φιλιππόπολις / Trimontium', modern: 'Plovdiv',
  type: 'toponim', family: 'pal', root: 'trak', group: 'tracka', cat: 1, country: 'Bugarska', region: 'Gornjotračka nizija, na Hebru (Marici)',
  lat: 42.1456, lon: 24.7495, attested: 'Philippopolis: II vek p.n.e. (Polibije, uz pohod Filipa V); Trimontium: I vek (Plinije); Pulpudeva: VI vek (Jordanes, Romana); slovenski oblici Plъpdivъ / Plovdiv od IX veka', period: 'Antika',
  etym: 'Grad koji je Filip II 342/341. p.n.e. utvrdio i nazvao po sebi nosi u tračkoj upotrebi ime Pulpudeva — tračku prevedenicu ili adaptaciju grčkog imena, sa drugim članom -deva/-dava „grad“. Presudno je šta su Sloveni preuzeli: ne grčko Φιλιππόπολις (koje daje tursko Filibe), nego upravo domaći trački lik, iz koga izlazi Plъpdivъ > Plovdiv. To je retko jasan dokaz da je tračko ime bilo u živoj upotrebi do slovenskog naseljavanja — kontinuitet IMENA preko lokalnog stanovništva, ne kontinuitet naroda. Jordanesov podatak je pozan (VI vek), pa nije sigurno da li je Pulpudeva starija od grčkog imena ili njegov trački prevod.',
  link: 'unrelated', conf: 'visoka',
  src: ['Jordanes, Romana (MGH AA V.1)', 'Detschew, Die thrakischen Sprachreste (1957)', 'Duridanov, Die Sprache der Thraker (1985)', 'Barrington Atlas, karta 22 B6']
},
{
  id: 'p123', name: 'Dierna / Tierna', local: 'Δίερνα / Tierna / Tsierna / Zerna', modern: 'Oršava (Orșova) i reka Černa (Cerna)',
  type: 'toponim', family: 'pal', root: 'dak', group: 'dackogetska', cat: 2, country: 'Rumunija', region: 'Banat — Đerdap, ušće Černe u Dunav',
  lat: 44.7317, lon: 22.4019, attested: 'II vek (Ptolomej, Geographia III.8: Δίερνα; Tabula Peutingeriana: Tierna); Ulpijan, Digesta L.15.1.8 (Zernensium colonia); natpisi (statio Tsiernensis)', period: 'Antika',
  etym: 'Dačko, zatim rimsko naselje i carinska stanica na ušću Černe; antički grad danas leži pod vodom đerdapske akumulacije. Kolebanje pisanja (Dierna, Tierna, Tsierna, Zerna) pokazuje da su Grci i Rimljani beležili glas koji nisu imali — afrikatu, što je argument za domaće dačko ime. Ono se obično izvodi iz ie. osnove za „crn“ (*kʷr̥s-no-), iste iz koje je i slovensko *čьrnъ, pa bi današnji hidronim Cerna/Černa bio ili slovenski prevod ili glasovno prilagođen nastavak antičkog imena. KRITIČNO: podudarnost je upravo zato dvosmislena — ne može se razlučiti kontinuitet od naknadne slovenske narodne etimologije, i unos se navodi kao verovatan, ne dokazan, primer prenosa.',
  link: 'unrelated', conf: 'visoka',
  src: ['Ptolomej, Geographia III.8', 'Tabula Peutingeriana', 'Ulpijan, Digesta L.15.1.8', 'Russu, Limba traco-dacilor (1967)', 'Barrington Atlas, karta 21 E5']
},
{
  id: 'p124', name: 'Butua / Bouthoe', local: 'Βουθόη / Butua / Butuanum', modern: 'Budva',
  type: 'toponim', family: 'pal', root: 'ilir', group: 'ilirska', cat: 1, country: 'Crna Gora', region: 'Primorje — južno od Boke Kotorske',
  lat: 42.2797, lon: 18.8318, attested: 'IV vek p.n.e. (Pseudo-Skilak, Periplus 24–25: Βουθόη); Plinije, NH III.144 (Butuanum); X vek Konstantin Porfirogenit, DAI 29 (Βούτοβα)', period: 'Antika',
  etym: 'Jedno od najstarijih pomenutih naselja istočnog Jadrana, koje grčko predanje vezuje za Kadma i Harmoniju među Enhelejcima. Grčka narodna etimologija (βοῦς „vo“, po Kadmovoj zaprezi) je naknadna; ime je po svemu sudeći domaće, ilirsko. Niz Bouthoe > Butua > romansko Budua > slovensko Budva pokazuje ozvučenje t > d svojstveno dalmatoromanskom i uobičajen slovenski prelaz -ua > -va. Grad pripada pojasu gde je romansko stanovništvo preživelo doseobu Slovena, pa je ime preneto bez prekida — isti obrazac kao Risan (p060) i Ulcinj.',
  link: 'unrelated', conf: 'visoka',
  src: ['Pseudo-Skilak, Periplus 24–25', 'Plinije, NH III.144', 'Konstantin Porfirogenit, De administrando imperio 29', 'Wilkes, The Illyrians (1992)', 'Barrington Atlas, karta 49 A1']
},
{
  id: 'p125', name: 'Olcinium', local: 'Olcinium / Οὐλκίνιον', modern: 'Ulcinj (Ulqin)',
  type: 'toponim', family: 'pal', root: 'ilir', group: 'ilirska', cat: 1, country: 'Crna Gora', region: 'Primorje — između Bara i ušća Bojane',
  lat: 41.9296, lon: 19.2243, attested: '168/167. p.n.e. (Livije XLV.26: Olciniatae); Plinije, NH III.144 (Olcinium, quod antea Colchinium dictum est)', period: 'Antika',
  etym: 'Ilirski grad čiji su stanovnici, Olcinijati, po Liviju posle pada Gencija 168. p.n.e. dobili slobodu i oslobođenje od poreza jer su na vreme prešli Rimljanima. Plinijeva priča da su ga osnovali Kolhiđani i da se ranije zvao Colchinium je učena etimologija po sazvučju i nema istorijsku vrednost. Ime se često vezuje za albansko ujk / ulk „vuk“ (< ie. *wl̥kʷos); to je moguće, ali počiva samo na jednom imenu i ne može se dokazati. Kontinuitet imena je, naprotiv, siguran: Olcinium > stsrp. Lьcinь / Ocinj, alb. Ulqin, ital. Dulcigno.',
  link: 'unrelated', conf: 'visoka',
  src: ['Livije XLV.26', 'Plinije, NH III.144', 'Wilkes, The Illyrians (1992)', 'Barrington Atlas, karta 49 B2']
},
{
  id: 'p126', name: 'Epidamnos / Dyrrhachium', local: 'Ἐπίδαμνος / Δυρράχιον / Dyrrachium', modern: 'Drač (Durrës)',
  type: 'toponim', family: 'pal', root: 'taulant', group: 'grcka', cat: 1, country: 'Albanija', region: 'srednja Albanija — jadranska obala, početak Via Egnatia',
  lat: 41.3163, lon: 19.4474, attested: 'oko 627. p.n.e. (osnivanje); Tukidid I.24 (Epidamnos, u susedstvu ilirskih Taulantija); Plinije, NH III.145 (promena imena u Dyrrachium)', period: 'Antika',
  etym: 'Korkirsko-korintska kolonija u zemlji Taulantija (v. p047). Grad ima dva imena: Epidamnos i Dyrrhachion, od kojih su Rimljani zadržali drugo — po Pliniju zato što je prvo zvučalo zlokobno (damnum „šteta“). Dyrrhachion se tumači grčki (δυσ- + ῥαχία „zao greben, zla obala“), ali nije isključeno da je to grčko preosmišljenje domaćeg imena; pitanje je otvoreno. Za bazu je važan ishod: latinsko Dyrrachium daje i slovensko Drač i albansko Durrës i italijansko Durazzo. Grad je zapadni početak Via Egnatia (v. p116) i jedno od retkih mesta južno od Jirečekove linije gde je ime išlo preko latinskog.',
  link: 'unrelated', conf: 'visoka',
  src: ['Tukidid I.24–26', 'Plinije, NH III.145', 'Wilkes, The Illyrians (1992)', 'Cabanes, Les Illyriens de Bardylis à Genthios (1988)']
},
{
  id: 'p127', name: 'Tragurium', local: 'Τραγύριον / Tragurium', modern: 'Trogir',
  type: 'toponim', family: 'pal', root: 'dalmat', group: 'grcka', cat: 1, country: 'Hrvatska', region: 'srednja Dalmacija — Kaštelanski zaliv',
  lat: 43.5176, lon: 16.2506, attested: '158/157. p.n.e. (Polibije XXXII: Tragirion i Epetion pod napadom Delmata); Plinije, NH III.141 (Tragurium civium Romanorum, marmore notum); DAI 29 (Τετραγγούριν)', period: 'Antika',
  etym: 'Naseobina Isejaca (Vis) na kopnu, prvi put pomenuta kada Delmati (v. p037) napadaju Tragirion i Epetion, što je povod prvom rimskom pohodu na njih. Ime se objašnjava grčkim τράγος „jarac“, ali završetak -urion ima paralele u domaćoj toponimiji, pa je moguće da je grčko tumačenje naknadno. Tragurium > Trogir ide preko dalmatoromanskog posrednika (ital. Traù). Trogir je uz Zadar i Split grad u kome je romanska zajednica preživela VII vek — zato ime stoji, dok je obližnja Salona (p056) postala Solin tek kao ruševina.',
  link: 'unrelated', conf: 'visoka',
  src: ['Polibije XXXII', 'Plinije, NH III.141', 'Konstantin Porfirogenit, De administrando imperio 29', 'Wilkes, Dalmatia (1969)', 'Barrington Atlas, karta 20 D6']
},
{
  id: 'p128', name: 'Poetovio', local: 'Poetovio / Ποιτόβιον', modern: 'Ptuj',
  type: 'toponim', family: 'pal', root: 'panon', group: 'keltska', cat: 1, country: 'Slovenija', region: 'Pannonia Superior — prelaz preko Drave',
  lat: 46.4200, lon: 15.8700, attested: '69. n.e. (Tacit, Historiae III.1: zimovnik XIII legije); Colonia Ulpia Traiana Poetovio pod Trajanom; oko 870. Conversio Bagoariorum et Carantanorum (ad Bettobiam)', period: 'Antika',
  etym: 'Legijski logor, pa Trajanova kolonija na jantarnom putu, mesto gde su 69. godine flavijevski zapovednici odlučili da krenu na Italiju. Ime je predrimsko; pripisuje se keltskom ili panonskom sloju, bez opšteprihvaćene etimologije — pripadnost je ovde označena kao keltska uslovno, po noričko-tauriskom okruženju. Niz Poetovio > *Petoviu > slov. *Pьtujь > Ptuj moguć je samo uz romanskog posrednika; karolinško Bettobia iz IX veka čuva međustupanj. Ptuj je tako severozapadna tačka istog obrasca koji na jugu daju Niš i Skopje: grad na prelazu reke, neprekinuta naseljenost, sačuvano ime.',
  link: 'unrelated', conf: 'visoka',
  src: ['Tacit, Historiae III.1', 'Conversio Bagoariorum et Carantanorum', 'Mócsy, Pannonia and Upper Moesia (1974)', 'Snoj, Etimološki slovar slovenskih zemljepisnih imen (2009)']
},
{
  id: 'p129', name: 'Municipium DD', local: 'Municipium D(ardanorum?) / D(ardanicum?)', modern: 'Sočanica kod Leposavića',
  type: 'toponim', family: 'pal', root: 'dardan', group: 'romanska', cat: 1, country: 'Kosovo', region: 'dolina Ibra — rudnici Kopaonika i Rogozne',
  lat: 43.0547, lon: 20.8100, attested: 'II–IV vek (natpisi iz Sočanice sa skraćenicom DD; ploča sa posvetom iz Hadrijanovog doba)', period: 'Antika',
  etym: 'Rudarski municipij na Ibru, središte carskih rudnika olova i srebra. Ime je poznato ISKLJUČIVO u skraćenom obliku DD; razrešenja Dardanorum i Dardanicum su moderna i nijedno nije potvrđeno ispisanim natpisom. Ako je ijedno tačno, ovo je jedini grad Gornje Mezije koji u imenu nosi dardanski etnonim — i tada pokazuje da ga je rimska uprava upotrebila kao administrativnu oznaku rudničkog okruga, ne kao izraz plemenske samosvesti. Grad se gasi u IV veku i ime nema nikakav nastavak: Sočanica je slovensko ime.',
  link: 'probable', conf: 'visoka',
  src: ['Čerškov, Municipium DD kod Sočanice (1970)', 'Mócsy, Pannonia and Upper Moesia (1974)', 'Dušanić, Aspects of Roman Mining in Noricum, Pannonia, Dalmatia and Moesia Superior, ANRW II.6 (1977)', 'Wilkes, The Illyrians (1992)']
},
{
  id: 'p130', name: 'Domavia / Argentaria', local: 'Domavia / Argentaria', modern: 'Gradina kod Sasa, Srebrenica',
  type: 'toponim', family: 'pal', root: 'dalmat', group: 'ilirska', cat: 1, country: 'Bosna i Hercegovina', region: 'srednje Podrinje — rudnici srebra',
  lat: 44.1440, lon: 19.3627, attested: 'III vek (natpisi: municipium, zatim colonia); Tabula Peutingeriana (Argentaria); Srebrenica od sredine XIV veka', period: 'Antika',
  etym: 'Sedište uprave panonskih i dalmatinskih rudnika srebra, sa sudnicom i velikim termama; grad traje od II do kraja IV veka. Ime Domavia je domaće, predrimsko, bez sigurne etimologije. Zanimljiviji je drugi niz: rudnički okrug se latinski zvao Argentaria („srebrnara“), a srednjovekovni rudarski grad na istom mestu je Srebr(e)nica. Podudarnost je SEMANTIČKA, ne glasovna, i ne dokazuje prenos: oba imena motivisana su istom rudom, pa su mogla nastati nezavisno, sa hiljadu godina razmaka. Unos se zato navodi kao kontrolni primer — isto značenje nije isto što i kontinuitet. Samo ime Domavia nije preživelo.',
  link: 'unrelated', conf: 'visoka',
  src: ['Bojanovski, Bosna i Hercegovina u antičko doba (1988)', 'Dušanić, Aspects of Roman Mining in Noricum, Pannonia, Dalmatia and Moesia Superior, ANRW II.6 (1977)', 'Wilkes, Dalmatia (1969)', 'Barrington Atlas, karta 21 B5']
},
{
  id: 'p131', name: 'Scardus mons', local: 'Σκάρδον ὄρος / Scordus mons', modern: 'Šar-planina (Sharr)',
  type: 'oronim', family: 'pal', root: 'skordisk', group: 'ilirska', cat: 1, country: 'Kosovo / Severna Makedonija / Albanija', region: 'razvođe Vardara i Drima, južna granica Dardanije',
  lat: 41.9921, lon: 20.7982, attested: 'II vek p.n.e. (Polibije XXVIII.8: Σκάρδον ὄρος); Livije XLIII.20 i XLIV.31 (Scordus mons)', period: 'Antika',
  etym: 'Planinski venac koji u Polibijevom i Livijevom opisu Trećeg makedonskog rata deli Ilire od Dardanaca i Makedonije. Dva pitanja treba razdvojiti. Prvo, veza sa etnonimom Scordisci (v. p011) počiva samo na sličnosti Scordus : Scordisci; Skordisci su keltski savez na ušću Save, četiri stotine kilometara severnije, i veza je sporna. Drugo, kontinuitet Scardus > Šar je opšteprihvaćen, ali prelaz sk- > š- nije slovenski glasovni zakon; objašnjava se predslovenskim posrednikom (alb. Sharr), o čemu nema saglasnosti. Pouzdano je samo da je ime predslovensko i da je, kao i kod reka, oronim nadživeo sve narode koji su pod njim živeli.',
  link: 'disputed', conf: 'visoka',
  src: ['Polibije XXVIII.8', 'Livije XLIII.20, XLIV.31', 'Papazoglu, The Central Balkan Tribes in Pre-Roman Times (1978)']
},
{
  id: 'p132', name: 'Haemus mons', local: 'Αἷμος / Haemus', modern: 'Stara planina (Balkan); trag u imenu rta Emine',
  type: 'oronim', family: 'pal', root: 'trak', group: 'tracka', cat: 1, country: 'Bugarska / Srbija', region: 'razvođe Podunavlja i Trakije',
  lat: 42.7175, lon: 24.9167, attested: 'V vek p.n.e. (Herodot IV.49: reke koje teku sa Hema); Tukidid II.96', period: 'Antika',
  etym: 'Planina koja deli Meziju od Trakije i po kojoj je u novom veku — preko turskog balkan „šumovita planina“ — nazvano celo poluostrvo. Grci su ime tumačili po reči αἷμα „krv“ (mit o Tifonu); u nauci se izvodi iz tračkog *saimon „greben“, što je verovatno, ali nedokazivo. KONTROLNI UNOS: za razliku od Skarda > Šar, ovde oronim NIJE preživeo. Sloveni su planinu nazvali Stara planina, Turci Balkan, i antičko ime se po uobičajenom tumačenju čuva samo na jednoj tački — rtu Emine na Crnom moru, gde je grčka primorska sredina trajala. To je isto pravilo kao kod gradova: ime ostaje tamo gde ostaje zajednica koja ga izgovara.',
  link: 'unrelated', conf: 'visoka',
  src: ['Herodot IV.49', 'Tukidid II.96', 'Detschew, Die thrakischen Sprachreste (1957)', 'Barrington Atlas, karta 22']
},
{
  id: 'p133', name: 'Oescus', local: 'Οἶσκος / Ὄσκιος / Σκίος / Oescus', modern: 'reka Iskar; grad kod sela Gigen',
  type: 'hidronim', family: 'pal', root: 'tribal', group: 'tracka', cat: 1, country: 'Bugarska', region: 'ušće Iskra u Dunav, Plevenska oblast',
  lat: 43.7104, lon: 24.4661, attested: 'V vek p.n.e. (Herodot IV.49: Σκίος; Tukidid II.96: Ὄσκιος); Plinije, NH III.149; Ptolomej III.10 (Οἶσκος Τριβαλλῶν)', period: 'Antika',
  etym: 'Reka koja izvire na Rili i jedina probija Hem, i grad na njenom ušću — legijski logor, od Trajana Colonia Ulpia Oescus. Ptolomej ga zove „Oiskos Tribalski“, što je redak slučaj da gradsko ime u izvorima nosi tribalski etnonim kao odredbu; samo ime grada je, kao i obično, uzeto od reke. Hidronim je trački, bez sigurne etimologije. Oescus > Iskar (Iskъr) je priznat kontinuitet, ali završno -r nema objašnjenje u antičkim likovima, pa se pretpostavlja neposvedočen domaći oblik. I ovde važi redosled trajnosti: reka je ime sačuvala, grad nije (Gigen).',
  link: 'unrelated', conf: 'visoka',
  src: ['Herodot IV.49', 'Tukidid II.96', 'Plinije, NH III.149', 'Ptolomej, Geographia III.10', 'Papazoglu, The Central Balkan Tribes in Pre-Roman Times (1978)']
},
{
  id: 'p134', name: 'Strymon', local: 'Στρυμών', modern: 'Struma (grč. Strimonas)',
  type: 'hidronim', family: 'pal', root: 'trak', group: 'tracka', cat: 1, country: 'Bugarska / Grčka', region: 'od Vitoše do Egejskog mora; granica Makedonije i Trakije do Filipa II',
  lat: 41.8095, lon: 23.1612, attested: 'oko 700. p.n.e. (Hesiod, Teogonija 339); Herodot; Tukidid', period: 'Antika',
  etym: 'Reka Meda, Denteleta, Agrijana i Bisalta (v. p014–p016, p083) i najbolji balkanski primer hidronima koji je kroz tri jezika prošao gotovo nepromenjen. Izvodi se iz ie. *sreu- „teći“ sa umetnutim t u skupu sr- (kao u slovenskom struja, ostrvo), što ga čini jednim od retkih tračkih imena sa prozirnom etimologijom. Slovensko Struma po vokalu u nastavlja domaći, a ne grčki izgovor imena, što upućuje na preuzimanje od stanovništva u unutrašnjosti — isti zaključak koji daje Plovdiv.',
  link: 'unrelated', conf: 'visoka',
  src: ['Hesiod, Teogonija 339', 'Detschew, Die thrakischen Sprachreste (1957)', 'Duridanov, Die Sprache der Thraker (1985)']
},
{
  id: 'p135', name: 'Galabri i Thunatae', local: 'Γαλάβριοι / Θουνάται', modern: 'istočna Dardanija (tačan položaj nepoznat)',
  type: 'etnonim', family: 'pal', root: 'dardan', group: 'neutvrdjena', cat: 1, country: 'Kosovo / Severna Makedonija / Srbija', region: 'Dardanija — između Skopske kotline i gornje Strume',
  lat: 42.3000, lon: 21.7000, attested: 'početak I veka n.e. (Strabon VII.5.7)', period: 'Antika',
  etym: 'Jedina dva dardanska plemena koja antika pominje po imenu, i to u jednoj jedinoj Strabonovoj rečenici: Galabri, „kod kojih je star grad“, i Tunati, koji se graniče sa tračkim Medima (v. p015). Više se o njima ne zna ništa. Ime Galabri se povezuje sa mesapskim Kalabrima u južnoj Italiji, kao argument za ilirsko-mesapsku vezu preko Jadrana, a u novije vreme i sa oblasnim imenom Galap/Golak; obe veze počivaju na sazvučju jednog imena i ne mogu se proveriti. Položaj na karti je uslovan — „stari grad“ se traži i na skopskom Kaleu, bez dokaza. Unos pokazuje koliko je uzak izvorni temelj svake tvrdnje o unutrašnjoj podeli Dardanaca.',
  link: 'direct', conf: 'niska',
  src: ['Strabon VII.5.7', 'Papazoglu, The Central Balkan Tribes in Pre-Roman Times (1978)', 'Šašel Kos, Peoples on the Northern Fringes of the Greek World: Illyria as Seen by Strabo (2010)']
}

);
