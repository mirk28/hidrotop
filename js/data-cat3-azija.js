/* KATEGORIJA 3 — KAVKAZ, MALA AZIJA I BLISKI ISTOK (antički spisi: Ptolomej, Plinije, vizantijski izvori) */
window.HIDROTOP = window.HIDROTOP || { places: [] };
window.HIDROTOP.places.push(

/* ---------- ANTIČKI ETNONIMSKI POMENI ---------- */
{
  id: 'a001', name: 'Serboi (Σέρβοι) — Ptolomej', local: 'Σέρβοι', modern: 'severni Kavkaz / Stavropoljski kraj — Dagestan',
  type: 'etnonim', root: 'serb', cat: 3, country: 'Rusija', region: 'Azijska Sarmatija, između Keraunskih planina i reke Rhe (Volge)',
  lat: 44.5000, lon: 44.5000, attested: 'oko 150. n.e. (Claudius Ptolemaeus, Geographia V.8.13)', period: 'Antika',
  etym: 'KLJUČNI ANTIČKI POMEN. Ptolomej u opisu Azijske Sarmatije nabraja plemena između Keraunskih gora i Volge i navodi Σέρβοι (Serboi) uz Orinaje i Vale. Rasprava traje od Šafarika (1837): (a) romantičarska škola vidi u njima pretke Slovena-Srba, tvrdeći kavkasko-sarmatsku prapostojbinu; (b) savremena nauka (Trubačev delimično, većina slavista i iranista) smatra da je reč o iranofonom sarmatskom plemenu čije ime je fonetski slično, ali genetski nepovezano sa slovenskim *sьrbъ; (c) srednja pozicija dopušta da je slovenski etnonim iranskog (sarmatskog) porekla, preuzet u epohi slovensko-iranskih dodira u Podnjeprovlju. Nijedna varijanta nije dokazana; jezički materijal je preoskudan. Koordinate su rekonstrukcija Ptolomejevog opisa, ne merenje.',
  link: 'disputed', conf: 'srednja',
  src: ['Ptolemaeus, Geographia V.8.13 (ed. Müller)', 'Šafařík, Slovanské starožitnosti (1837)', 'Trubačev, Etnogenez i kultura drevnejših slavjan', 'Popović, Prilog o Serbima kod Ptolomeja']
},
{
  id: 'a002', name: 'Serbi — Plinije Stariji', local: 'Serbi', modern: 'severno priobalje Azovskog mora / Kubanj',
  type: 'etnonim', root: 'serb', cat: 3, country: 'Rusija', region: 'iza Meotide (Azovsko more), uz Kimerijski Bospor',
  lat: 45.3000, lon: 37.5000, attested: '77. n.e. (Plinius, Naturalis Historia VI.19)', period: 'Antika',
  etym: 'Plinije, nabrajajući narode iznad Meotide, pominje „Serbi" (u nekim rukopisima Serri, Serboi) pored Arreha i Zinha. Zapis je stariji od Ptolomejevog za oko 70 godina i lokalizuje ime u kubanjsko-azovsku zonu. Isti problemi kao kod a001: rukopisna tradicija je nesigurna (varijante Serbi/Serri/Sirbi), a kontekst je nedvosmisleno severnokavkaski i iranofoni. Za ozbiljno istraživanje etnonima ovo je, uz Ptolomeja i Fredegara, jedan od tri stožerna teksta.',
  link: 'disputed', conf: 'srednja',
  src: ['Plinius, Naturalis Historia VI.19 (ed. Mayhoff)', 'Šafařík, Slovanské starožitnosti', 'Ćirković, Srbi među evropskim narodima']
},
{
  id: 'a003', name: 'Sarmatia Asiatica', local: 'Σαρματία ἡ ἐν Ἀσίᾳ', modern: 'severni Kavkaz, Podonje, Povolžje',
  type: 'horonim', root: 'sard', cat: 3, country: 'Rusija / Ukrajina / Kazahstan', region: 'stepa između Dona, Volge i Kavkaza',
  lat: 47.0000, lon: 44.0000, attested: 'I–II vek n.e. (Strabon, Plinije, Ptolomej)', period: 'Antika',
  etym: 'Okvirni horonim u kojem se javljaju svi navedeni „srpski" etnonimi antike. Sam naziv Sarmati je iranski (*sar(a)ma- „ratnik" ili „ženom vođen"), bez veze sa Srbima; ali je u XVI–XVIII veku „sarmatizam" u Poljskoj i „ilirizam"/„sarmatizam" kod Srba stvorio ideološku vezu koja i danas kontaminira literaturu. Neophodno razdvojiti antički izvor od barokne ideologije.',
  link: 'unrelated', conf: 'visoka',
  src: ['Strabo, Geographica XI', 'Ptolemaeus, Geographia V.8', 'Harmatta, Studies in the History of the Sarmatians']
},
{
  id: 'a004', name: 'Savir / Sabir (Σάβιροι)', local: 'Σάβειροι / Savirk\'', modern: 'Dagestan, severno od Derbenta',
  type: 'etnonim', root: 'sirb', cat: 3, country: 'Rusija', region: 'Dagestan, prikaspijski Kavkaz',
  lat: 42.9000, lon: 47.3000, attested: 'V–VII vek (Prisk, Prokopije, Jordanes, jermenski izvori)', period: 'Kasna antika',
  etym: 'Hunsko-ugarsko pleme prikaspijskog Kavkaza. Vernadski i pojedini istraživači predlagali su metatezu Savir → Sarbi/Serbi kao objašnjenje za pojavu „Srba" na Kavkazu. Hipoteza nije prihvaćena: Savir se pouzdano izvodi iz turkijsko-ugarskog korpusa (upor. mađarsko samoime „Szavárd"/Sabartoi asphaloi kod Porfirogenita), a metateza r/v nije regularna. Uvršteno jer je jedna od najčešće citiranih pseudo-veza u literaturi o kavkaskim Srbima.',
  link: 'unrelated', conf: 'visoka',
  src: ['Priscus, fragmenta', 'Procopius, De Bello Persico', 'Constantinus Porphyrogenitus, DAI 38', 'Vernadsky, Ancient Russia (1943)']
},

/* ---------- VIZANTIJSKA MALA AZIJA: SRPSKA NASEOBINA ---------- */
{
  id: 'a005', name: 'Gordoservon', local: 'Γορδοσέρβων / Γορδοσέρβα', modern: 'okolina İnegöl–Yenişehir (Bursa)',
  type: 'toponim', root: 'serb', cat: 3, country: 'Turska', region: 'Bitinija, provincija Bursa',
  lat: 40.2700, lon: 29.6500, attested: '680/681. (akta Šestog vaseljenskog sabora — episkop Gordoservona)', period: 'Rani srednji vek',
  etym: 'NAJVAŽNIJI UNOS KATEGORIJE. Grad u Bitiniji čije ime sadrži drugi element -σερβα/-σερβων. Nastanak se povezuje sa preseljenjem Slovena (i izričito Srba) u Malu Aziju: car Konstans II je oko 649/667. preselio sklavinske grupe u Opsikijsku temu, a Konstantin V ponovo 762. Episkop Gordoservona potpisuje akta Trulskog/Šestog sabora, čime je grad nesumnjivo postojao u VII veku. Prvi element Gordo- tumači se kao trački/frigijski gord- „grad, utvrđenje" (upor. Gordion) ili kao slovensko *gordъ „grad" — u drugom slučaju čitavo ime znači doslovno „Srpski grad", što bi bio jedinstven slučaj slovenske složenice zabeležene u vizantijskim aktima VII veka. Tačna lokacija nije arheološki utvrđena; koordinate su najprihvaćenija pretpostavka (oblast između Inegela i Jenišehira).',
  link: 'direct', conf: 'srednja',
  src: ['Mansi, Sacrorum conciliorum collectio XI (Trullanum, 680/681)', 'Theophanes Confessor, Chronographia AM 6171', 'Ostrogorski, Istorija Vizantije', 'Ditten, Ethnische Verschiebungen zwischen der Balkanhalbinsel und Kleinasien']
},
{
  id: 'a006', name: 'Servochoria / Serbia u Bitiniji', local: 'Σερβοχώρια', modern: 'Bitinija (neubicirano)',
  type: 'toponim', root: 'serb', cat: 3, country: 'Turska', region: 'Bitinija, sliv Sangarija (Sakarya)',
  lat: 40.4000, lon: 30.2000, attested: 'vizantijski izvori VIII–X veka (posredno)', period: 'Rani srednji vek',
  etym: 'Naziv „srpska sela" koji se u literaturi vezuje za isti kolonizacioni sloj kao Gordoservon. Postoje pomeni oblasti „Servia" u Opsikiju. Ubikacija je nesigurna i deo referenci je posredan — zato niska pouzdanost. Onomastički, međutim, jasno svedoči da je vizantijska administracija imala i toponimske i vojne (tema Opsikion, sklavinski arhonti) kategorije za preseljene Slovene.',
  link: 'probable', conf: 'niska',
  src: ['Ditten, Ethnische Verschiebungen (1993)', 'Charanis, The Slavic Element in Byzantine Asia Minor']
},
{
  id: 'a007', name: 'Sklavinije u Opsikiju (preseljenja Slovena)', local: 'Σκλαβηνίαι', modern: 'severozapadna Anadolija',
  type: 'horonim', root: 'serb', cat: 3, country: 'Turska', region: 'Bitinija i Mizija (teme Opsikion)',
  lat: 40.1000, lon: 29.9000, attested: '649/667, 688/689, 762. (Teofan Ispovednik, Nikifor)', period: 'Rani srednji vek',
  etym: 'Kontekstualni unos bez sopstvenog imena sa traženim korenom, ali neophodan za razumevanje Gordoservona: Vizantija je u više navrata masovno preseljavala slovenske grupe s Balkana u Malu Aziju (Justinijan II preselio 30.000 Slovena 688/689; Konstantin V oko 208.000 „Slovena" 762). Otud „srpska" imena u Anadoliji nisu ni čudo ni dokaz autohtonosti, nego posledica dokumentovane deportacione politike.',
  link: 'direct', conf: 'visoka',
  src: ['Theophanes Confessor, Chronographia', 'Nicephorus Patriarcha, Breviarium', 'Charanis, The Slavic Element in Byzantine Asia Minor (1946)']
},

/* ---------- MALA AZIJA: LAŽNI PRIJATELJI ---------- */
{
  id: 'a008', name: 'Sardis (Σάρδεις)', local: 'Σάρδεις / 𐤳𐤱𐤠𐤭𐤣 Sfard', modern: 'Sart (Salihli, Manisa)',
  type: 'toponim', root: 'sard', cat: 3, country: 'Turska', region: 'Lidija, dolina Hermosa (Gediz)',
  lat: 38.4886, lon: 28.0403, attested: 'VII vek p.n.e. (Herodot; persijski natpisi kao Sparda)', period: 'Antika',
  etym: 'NAJPOZNATIJI LAŽNI PRIJATELJ. Prestonica Lidije, grad Kreza. Izvorni lidijski oblik je Sfard (𐤳𐤱𐤠𐤭𐤣), staropersijski Sparda, jevrejski Sefarad (Avdija 1,20 — otuda „Sefardi"), grčki Sardeis. Osnova je anadolska (lidijska), sa inicijalnom grupom sf-/sp-, koja u grčkom daje s-. Dakle izvorno nije ni „sard-" nego „sfard-", što fonetski u potpunosti isključuje vezu sa slovenskim *sьrbъ. Uprkos tome, Sardis je stožer čitave jedne grane pseudoistorijske literature.',
  link: 'unrelated', conf: 'visoka',
  src: ['Herodotus I.7–94', 'Darijev natpis u Bisutunu (DB I.15: Sparda)', 'Gusmani, Lydisches Wörterbuch (1964)', 'Hanfmann, Sardis from Prehistoric to Roman Times']
},
{
  id: 'a009', name: 'Sirbis (Σίρβις) — reka Ksant', local: 'Σίρβις / Ξάνθος / likijski Arñna', modern: 'Eşen Çayı',
  type: 'hidronim', root: 'sirb', cat: 3, country: 'Turska', region: 'Likija, provincija Muğla/Antalya',
  lat: 36.3500, lon: 29.3000, attested: 'I vek n.e. (Plinije, NH V.28: „Xanthus amnis, qui Sirbis vocatus est")', period: 'Antika',
  etym: 'HIDRONIM. Plinije izričito beleži da se reka Ksant ranije zvala Sirbis. Ime je likijsko (anadolski jezik indoevropske porodice), verovatno srodno likijskom hidronimskom sloju; grčko Ksant („žut") je prevod ili nezavisno ime. Koren sirb- je ovde autentično anadolski i najstariji je zabeleženi „sirb-" hidronim uopšte — ali bez ikakve veze sa etnonimom. Odličan primer zašto puko poklapanje slova nije dokaz.',
  link: 'unrelated', conf: 'visoka',
  src: ['Plinius, NH V.28', 'Zgusta, Kleinasiatische Ortsnamen (1984)', 'Neumann, Lykisch (HdO)']
},
{
  id: 'a010', name: 'Sardeis — grad Sardes u Pizidiji / Sardessos', local: 'Σάρδησσος', modern: 'jugozapadna Anadolija (neubicirano)',
  type: 'toponim', root: 'sard', cat: 3, country: 'Turska', region: 'Pizidija / Likija',
  lat: 37.2000, lon: 30.0000, attested: 'antički geografski spisi (uzgredni pomeni)', period: 'Antika',
  etym: 'Anadolija sadrži nekoliko manjih toponima na Sard-/Sardes- (Sardessos, Sardis u Pizidiji), što potvrđuje da je Sard- domaći anadolski toponimski element, a ne izolovana slučajnost. To je najjači argument protiv „srpskog" tumačenja Sardisa: koren je produktivan u anadolskom, a ne u slovenskom.',
  link: 'unrelated', conf: 'niska',
  src: ['Zgusta, Kleinasiatische Ortsnamen (1984)', 'Ruge, RE s.v. Sardessos']
},
{
  id: 'a011', name: 'Sirvan / Širvan', local: 'شروان / Şirvan', modern: 'Širvan (istorijska oblast)',
  type: 'horonim', root: 'sirv', cat: 3, country: 'Azerbejdžan', region: 'istočni Kavkaz, između Kure i Kaspijskog mora',
  lat: 40.6000, lon: 48.7000, attested: 'VI vek (sasanidski izvori); Širvanšahovi od VIII v.', period: 'Kasna antika',
  etym: 'LAŽNI PRIJATELJ. Persijsko ime, najverovatnije od sasanidske titule/ličnog imena (Anuširvan — Hozroje I) ili od persijskog šir „lav". Redovno se navodi u kavkaskim „srpskim" spiskovima zbog niza s-r-v. Iranska etimologija je čvrsta i nesporna.',
  link: 'unrelated', conf: 'visoka',
  src: ['Minorsky, A History of Sharvan and Darband', 'Bosworth, EIr s.v. Šervān']
},
{
  id: 'a012', name: 'Zeravšan (reka)', local: 'Зарафшон / زرافشان', modern: '',
  type: 'hidronim', root: 'zerv', cat: 3, country: 'Tadžikistan / Uzbekistan', region: 'Sogdijana, sliv Amu-Darje',
  lat: 39.6000, lon: 66.5000, attested: 'antika kao Polytimetos (Arijan, Kvint Kurcije); Zarafšan od XVIII v.', period: 'Antika',
  etym: 'LAŽNI PRIJATELJ. Persijski zar-afšān „koji rasipa zlato", po zlatonosnom pesku. Antičko ime bilo je Polytimetos („veoma cenjena"). Nema ni fonetske ni istorijske veze sa korenom zerv-; uvršteno jer se u nekritičkim spiskovima pojavljuje kao „srpska reka u Aziji".',
  link: 'unrelated', conf: 'visoka',
  src: ['Arrianus, Anabasis IV', 'Quintus Curtius VII', 'Bartold, Turkestan v epohu mongolskogo našestvija']
},
{
  id: 'a013', name: 'Jezero Sirbonis', local: 'Σιρβωνὶς λίμνη', modern: 'Sabkhat al-Bardawil (Bardavilska laguna)',
  type: 'hidronim', root: 'sirb', cat: 3, country: 'Egipat', region: 'severni Sinaj, uz Sredozemno more',
  lat: 31.1500, lon: 33.2000, attested: 'V vek p.n.e. (Herodot II.6, III.5); Strabon XVI', period: 'Antika',
  etym: 'HIDRONIM, LAŽNI PRIJATELJ. Velika priobalna laguna na Sinaju; Herodot je smešta na granicu Egipta i Sirije, Diodor opisuje njene smrtonosne živе peskove („Serbonsko blato" kod Miltona, Paradise Lost II.592). Ime je semitsko/egipatsko, verovatno od korena povezanog sa „spaljeno, sprženo" ili od lokalnog imena; grčki oblik Σιρβωνίς je adaptacija. Za pretragu po korenu sirb- ovo je najstariji hidronim uopšte (V vek p.n.e.), i potpuno nepovezan sa etnonimom.',
  link: 'unrelated', conf: 'visoka',
  src: ['Herodotus II.6, III.5', 'Strabo, Geographica XVI.2.32', 'Diodorus Siculus I.30', 'Gauthier, Dictionnaire des noms géographiques']
},
{
  id: 'a014', name: 'Džebel Serbal (Mount Serbal)', local: 'جبل سربال / Ǧabal Sirbāl', modern: '',
  type: 'oronim', root: 'serb', cat: 3, country: 'Egipat', region: 'južni Sinaj, kod Wadi Feirana',
  lat: 28.6500, lon: 33.6500, attested: 'ranohrišćanski hodočasnički spisi IV–VI v. (Etherija, Kozma Indikoplov)', period: 'Kasna antika',
  etym: 'ORONIM, LAŽNI PRIJATELJ. Vrh od 2070 m, u ranom hrišćanstvu smatran biblijskim Sinajem (pre nego što je ta uloga pripala Džebel Musi). Ime je semitsko, tumači se kao „palmin gaj Baalov" (sar/sirb + Baal) ili od arapskog korena za „kamenit". Nema veze sa etnonimom, ali je najistaknutiji „serb-" oronim na svetu i redovno se navodi u popularnim spiskovima.',
  link: 'unrelated', conf: 'visoka',
  src: ['Itinerarium Egeriae', 'Cosmas Indicopleustes, Topographia Christiana V', 'Palmer, The Desert of the Exodus (1871)']
},
{
  id: 'a015', name: 'Sarba (Liban)', local: 'صربا / Sarba', modern: 'predgrađe Džunije (Jounieh)',
  type: 'toponim', root: 'sarb', cat: 3, country: 'Liban', region: 'Keserwan, Mont Liban',
  lat: 33.9700, lon: 35.6300, attested: 'srednji vek (maronitski izvori)', period: 'Srednji vek',
  etym: 'LAŽNI PRIJATELJ. Aramejsko-sirijački toponim; koren s-r-b u aramejskom vezuje se za značenje „strmina, kosina" ili za lično ime. Levant ima nekoliko toponima Sarba/Sarba el-... Uvršteno jer izgovor gotovo savršeno odgovara traženom „sarba".',
  link: 'unrelated', conf: 'srednja',
  src: ['Freyha, Mu\'jam asma\' al-mudun wa-l-qura al-lubnaniyya', 'Wild, Libanesische Ortsnamen (1973)']
},
{
  id: 'a016', name: 'Sarbaz', local: 'سرباز', modern: '',
  type: 'toponim', root: 'sarb', cat: 3, country: 'Iran', region: 'Sistan i Beludžistan',
  lat: 26.6300, lon: 61.2500, attested: 'islamski geografi; savremeni grad', period: 'Srednji vek',
  etym: 'LAŽNI PRIJATELJ. Persijski sarbāz „vojnik" (doslovno „koji igra glavom": sar „glava" + bāz). Postoji i istoimena reka Sarbaz (Sarbaz Rud) — dakle i toponim i hidronim. Iranska etimologija je transparentna.',
  link: 'unrelated', conf: 'visoka',
  src: ['Dehkhoda, Loghatnāmeh', 'Encyclopaedia Iranica s.v. Sarbāz']
},
{
  id: 'a017', name: 'Sarbaz Rud (reka)', local: 'رود سرباز', modern: '',
  type: 'hidronim', root: 'sarb', cat: 3, country: 'Iran', region: 'Beludžistan, sliv Omanskog zaliva',
  lat: 26.2000, lon: 61.5000, attested: 'srednjovekovni islamski geografi', period: 'Srednji vek',
  etym: 'HIDRONIM, LAŽNI PRIJATELJ. Reka koja daje ime gradu i okrugu Sarbaz. Ista persijska etimologija kao a016.',
  link: 'unrelated', conf: 'srednja',
  src: ['Le Strange, The Lands of the Eastern Caliphate', 'Iranian National Cartographic Center']
},
{
  id: 'a018', name: 'Sarbisheh', local: 'سربیشه', modern: '',
  type: 'toponim', root: 'sarb', cat: 3, country: 'Iran', region: 'Južni Horasan',
  lat: 32.5700, lon: 59.7900, attested: 'srednji vek', period: 'Srednji vek',
  etym: 'LAŽNI PRIJATELJ. Persijski sar-bīše „na čelu/iznad šumarka" (sar „vrh, čelo" + bīše „gaj"). Kao i Sarbaz, tipičan persijski složeni toponim sa prefiksom sar-, koji generiše stotine imena (Sarband, Sarpol, Sarab, Sardasht) — sva fonetski „srpska", nijedno etnonimsko.',
  link: 'unrelated', conf: 'visoka',
  src: ['Dehkhoda, Loghatnāmeh', 'Farhang-e joghrāfiyā\'i-ye Irān']
},
{
  id: 'a019', name: 'Sarband (Levakant)', local: 'Сарбанд / سربند', modern: 'Levakant',
  type: 'toponim', root: 'sarb', cat: 3, country: 'Tadžikistan', region: 'Hatlonska oblast, dolina Vahša',
  lat: 37.9200, lon: 68.7800, attested: 'XX vek (ime do 2018)', period: 'Moderno doba',
  etym: 'LAŽNI PRIJATELJ. Persijski/tadžički sar-band „čelo brane, ustava" — grad je nastao uz hidrocentralu na Vahšu. Preimenovan 2018. u Levakant. Ilustruje persijski model sar- + imenica.',
  link: 'unrelated', conf: 'visoka',
  src: ['Encyclopaedia Iranica s.v. sar-', 'Tadžikistan: Zakon o preimenovanju (2018)']
},
{
  id: 'a020', name: 'Sardasht', local: 'سردشت', modern: '',
  type: 'toponim', root: 'sard', cat: 3, country: 'Iran', region: 'Zapadni Azerbejdžan, Kurdistan',
  lat: 36.1550, lon: 45.4800, attested: 'srednji vek', period: 'Srednji vek',
  etym: 'LAŽNI PRIJATELJ. Kurdski/persijski ser-dešt „čelo ravnice, gornja ravnica". Isti prefiks kao Sarbaz/Sarband. Naveden kao reprezentativan za iranski „sard-" korpus, koji uključuje i Sardrud, Sard-ab („hladna voda" — od zasebnog korena sard „hladan").',
  link: 'unrelated', conf: 'visoka',
  src: ['Dehkhoda, Loghatnāmeh', 'Encyclopaedia Iranica']
},
{
  id: 'a021', name: 'Sardab / Sard (persijski „hladan")', local: 'سرد / سرداب', modern: 'razuđeno u Iranu i Centralnoj Aziji',
  type: 'hidronim', root: 'sard', cat: 3, country: 'Iran / Avganistan / Azerbejdžan', region: 'Iranska visoravan',
  lat: 35.7000, lon: 51.4000, attested: 'srednji vek do danas', period: 'Srednji vek',
  etym: 'LAŽNI PRIJATELJ — SISTEMSKO OBJAŠNJENJE. Persijski sard znači „hladan"; sard-āb „hladna voda" daje stotine hidronima i toponima (Sardab, Sardrud, Sardasht-e...). To znači da praktično svaki „sard-" toponim istočno od Anadolije ima transparentnu iransku etimologiju. Ovo je najproduktivniji izvor lažnih pogodaka za koren „sard" u globalnoj pretrazi.',
  link: 'unrelated', conf: 'visoka',
  src: ['Horn, Grundriss der neupersischen Etymologie', 'Encyclopaedia Iranica s.v. sard']
},
{
  id: 'a022', name: 'Serbet / Sırp mahalle (osmanski defteri Anadolije)', local: 'Sırp mahallesi', modern: 'razuđeno',
  type: 'toponim', root: 'srb', cat: 3, country: 'Turska', region: 'Anadolija (Bursa, Konya, Ankara)',
  lat: 39.9000, lon: 32.8500, attested: 'XV–XVII vek (tapu tahrir defterleri)', period: 'Novi vek',
  etym: 'Osmanski katastarski defteri Anadolije beleže mahale i cemate sa etničkim odrednicama, uključujući „Sırp" (Srbin) — za robove, zarobljenike i preseljene grupe posle balkanskih pohoda, kao i za devširme-poreklo. Ovaj sloj je slabo istražen i skoro ga nema na kartama; navodi se kao istraživački pravac sa reprezentativnom tačkom.',
  link: 'direct', conf: 'niska',
  src: ['Başbakanlık Osmanlı Arşivi, Tapu Tahrir Defterleri', 'Barkan, Osmanlı İmparatorluğunda bir iskân ve kolonizasyon metodu olarak sürgünler']
},
{
  id: 'a023', name: 'Sirbi / Sirbes — varijante rukopisa', local: 'Sirbi, Serri, Sirboi', modern: 'tekstualna varijanta, bez lokacije',
  type: 'etnonim', root: 'sirb', cat: 3, country: '—', region: 'rukopisna tradicija Plinija i Ptolomeja',
  lat: 45.0000, lon: 40.0000, attested: 'rukopisi IX–XV veka', period: 'Antika',
  etym: 'METODOLOŠKA NAPOMENA KAO UNOS. Oblici Serbi/Sirbi/Serri u Pliniju i Ptolomeju razlikuju se od rukopisa do rukopisa; kritička izdanja (Mayhoff, Müller) beleže varijante. Svako čvrsto zaključivanje o „Srbima u antici" mora poći od činjenice da čitav dokaz počiva na nekoliko slova u prepisima nastalim hiljadu godina posle originala. Tačka je konvencionalna.',
  link: 'disputed', conf: 'niska',
  src: ['Mayhoff (ed.), C. Plinii Naturalis Historia (Teubner)', 'Müller (ed.), Claudii Ptolemaei Geographia (1883–1901)']
},
{
  id: 'a024', name: 'Serboi na Tabuli Peutingerijani (odsustvo)', local: 'Tabula Peutingeriana', modern: 'kartografski izvor',
  type: 'horonim', root: 'serb', cat: 3, country: '—', region: 'rimska putna karta (kopija XII–XIII v. po originalu IV–V v.)',
  lat: 44.0000, lon: 22.0000, attested: 'IV–V vek (original), XIII vek (sačuvana kopija)', period: 'Kasna antika',
  etym: 'NEGATIVAN NALAZ — VAŽAN ZA METODU. Na Tabuli Peutingerijani nema nijednog etnonimskog zapisa „Serbi/Sorabi"; jedini relevantan zapis je stanica Servitium u Panoniji (v. b001). Odsustvo je informativno: rimska putna kartografija IV veka ne poznaje Srbe ni na Balkanu ni u Podunavlju, što je saglasno sa datovanjem prvog pomena u 631. (Fredegar). Tačka je postavljena na deonicu Panonije radi vizuelne reference.',
  link: 'unrelated', conf: 'visoka',
  src: ['Tabula Peutingeriana (Codex Vindobonensis 324)', 'Miller, Itineraria Romana (1916)', 'Talbert, Rome\'s World: The Peutinger Map Reconsidered (2010)']
},
{
  id: 'a025', name: 'Sarpi', local: 'სარფი / Sarp', modern: '',
  type: 'toponim', root: 'sarb', cat: 3, country: 'Gruzija / Turska', region: 'Adžarija, granica kod Batumija',
  lat: 41.5200, lon: 41.5500, attested: 'novi vek', period: 'Novi vek',
  etym: 'LAŽNI PRIJATELJ. Lazsko/gruzijsko primorsko selo na turskoj granici; ime je lazskog (kartvelskog) porekla. Uvršteno jer je jedini kavkaski toponim koji fonetski liči na „sarb-", pa se pojavljuje u pretragama za kavkaskim Srbima.',
  link: 'unrelated', conf: 'srednja',
  src: ['Gruzijski toponimski rečnik (Tbilisi)', 'Bryer–Winfield, The Byzantine Monuments and Topography of the Pontos']
},
{
  id: 'a026', name: 'Serbia / Servia u krstaškim izvorima', local: 'Servia', modern: 'Levant (neubicirano)',
  type: 'toponim', root: 'serv', cat: 3, country: 'Izrael / Palestina / Sirija', region: 'krstaške države',
  lat: 32.5000, lon: 35.3000, attested: 'XII–XIII vek (krstaški kartulari)', period: 'Srednji vek',
  etym: 'Krstaški izvori beleže niz latinizovanih arapskih toponima sa nizom s-r-b (Sarba, Serva, Serbelli). Reč je o latinskim adaptacijama arapskih imena, a ne o etnonimu; deo se ne može ubicirati. Naveden kao otvoren istraživački pravac uz izričitu ogradu i konvencionalnu tačku.',
  link: 'unrelated', conf: 'niska',
  src: ['Röhricht, Regesta Regni Hierosolymitani', 'Prawer, The Latin Kingdom of Jerusalem']
},
{
  id: 'a027', name: 'Sarband / Sarbandi (Avganistan)', local: 'سربند', modern: '',
  type: 'toponim', root: 'sarb', cat: 3, country: 'Avganistan', region: 'Baglan / severni Avganistan',
  lat: 36.0000, lon: 68.7000, attested: 'novi vek', period: 'Novi vek',
  etym: 'LAŽNI PRIJATELJ. Isti persijski model sar-band („čelo kanala/brane"). Naveden radi pokazivanja rasprostranjenosti obrasca od Anadolije do Hindukuša; lokacija približna.',
  link: 'unrelated', conf: 'niska',
  src: ['Adamec, Historical and Political Gazetteer of Afghanistan']
},
{
  id: 'a028', name: 'Sefarad (Σφάρδ / ספרד)', local: 'ספרד', modern: 'biblijski naziv, kasnije = Španija',
  type: 'horonim', root: 'sard', cat: 3, country: 'Turska / Španija', region: 'izvorno Lidija; od srednjeg veka Iberija',
  lat: 38.4886, lon: 28.0403, attested: 'oko VI–V vek p.n.e. (Knjiga proroka Avdije 1,20)', period: 'Antika',
  etym: 'Biblijski Sefarad je, prema većini istraživača, upravo Sardis/Sfard u Lidiji (mesto jevrejske dijaspore). U srednjem veku ime je preneto na Iberijsko poluostrvo, otkuda „Sefardi". Onomastički dragocen unos: pokazuje da je izvorna osnova Sf-r-d, a ne S-r-b — što definitivno razdvaja porodicu Sardis/Sefarad od svega srpskog. Koordinate su Sardisa, izvornog referenta.',
  link: 'unrelated', conf: 'visoka',
  src: ['Obadja 1,20', 'Gusmani, Lydisches Wörterbuch', 'Neubauer, La géographie du Talmud']
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */
{
  id: 'a029', name: 'Sarbane (Sisauranon)', local: 'Sarbane; Σισαυράνων; τὸ Σαρβανῶν', modern: 'Şirvan (Sirvan), kod Nusajbina',
  type: 'toponim', root: 'sarb', cat: 3, country: 'Turska', region: 'gornja Mesopotamija, istočno od Nisibisa (pokrajina Mardin, tursko-sirijska granica)',
  lat: 37.1126, lon: 41.6281, attested: 'Tabula Peutingeriana (polje 10B5): Sarbane, 10 milja iza Nisibisa; VI vek Prokopije (Sisauranon); Teofan (τὸ Σαρβανῶν)', period: 'Kasna antika',
  etym: 'Putna stanica na Tabuli Peutingerijani i potonja sasanidska pogranična tvrđava istočno od Nisibisa. Oblici Sarbane, Sarbanon, Sisarbanon, Sisauranon, Sisara i sirijsko Sīrwān su varijante jednog mesopotamskog imena, iz kojeg verovatno potiče i današnje Şirvan. Ime je zabeleženo u aramejsko-iranskoj sredini rimsko-persijske granice, bez ikakvog dodira sa Slovenima; sličnost sa sarb- je slučajna i nestaje čim se pogledaju ostale varijante. Korisno je uz a024: Tabula zaista ima jedno „Sarb-“, ali ono nije etnonim.',
  link: 'unrelated', conf: 'srednja',
  src: ['Tabula Peutingeriana (Talbert 10B5); Miller, Itineraria Romana (1916), kol. 742', 'Weissbach, F. H., „Sarbane“, RE I A.2 (1920), kol. 2433', 'Barrington Atlas, karta 89 D3 (Sarbane/Sisara)']
},
{
  id: 'a030', name: 'Sardarapat (Sardarabad)', local: 'Սարդարապատ', modern: 'Sardarapat (1935–2009 Hoktember), kod Armavira',
  type: 'toponim', root: 'sard', cat: 3, country: 'Jermenija', region: 'Araratska ravnica, pokrajina Armavir',
  lat: 40.1361, lon: 44.0139, attested: 'maj 1918. (bitka kod Sardarapata); tvrđava erivanskog sardara Hosein-hana po predanju oko 1810, bez proverenog izvora', period: 'Novi vek',
  etym: 'Ime znači „Sardarov grad“: persijsko sardār „zapovednik, vojskovođa“ (sar „glava“ + -dār „koji drži“) i -ābād „naselje“, u jermenskom izgovoru -apat. Tvrđavu je početkom XIX veka podigao erivanski sardar Hosein-han, pa je ime titula, a ne etnonim. Niz sard- ovde nije ni koren: granica morfema je sar-dar. Unosi se kao kontrolni primer uz a019–a021 i a027, jer se zbog bitke iz 1918. sreće u spiskovima „sard-“ imena na Kavkazu.',
  link: 'unrelated', conf: 'visoka',
  src: ['Hovannisian, Armenia on the Road to Independence, 1918 (Berkeley 1967)']
},
{
  id: 'a031', name: 'Serdar (Gyzylarbat)', local: 'Serdar', modern: 'Gyzylarbat (Kizil-Arvat)',
  type: 'toponim', root: 'serd', cat: 3, country: 'Turkmenistan', region: 'Balkanski velajat, podnožje Kopet-Daga',
  lat: 38.9833, lon: 56.2833, attested: '29. decembar 1999. (preimenovanje Kizil-Arvata u Serdar); staro ime vraćeno novembra 2022.', period: 'Moderno doba',
  etym: 'Grad Kizil-Arvat nosio je 1999–2022. ime Serdar, u čast prvog predsednika Saparmurata Nijazova. Serdar je turkmenski lik persijske pozajmljenice sardār „vođa, zapovednik“ — iste reči koja stoji u imenu Sardarapat i koja je preko osmanskog dala srpsko „serdar“. Ime je dakle titula, staro dvadesetak godina, i sa etnonimom nema veze; uneto je jer se koren serd- izričito traži.',
  link: 'unrelated', conf: 'visoka',
  src: ['Odluka Medžlisa Turkmenistana o vraćanju imena Gyzylarbat (novembar 2022), objavljena u listu Zolotoj vek 10. 11. 2022 — navedeno po Wikipediji']
}

);
