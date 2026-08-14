/* PRESLOVLJAVANJE — srpska latinica <-> ćirilica
 *
 * Baza je pisana latinicom i puna je latiničnih STRANIH oblika koje
 * preslovljavanje ne sme da pokvari: Rascia, Suebi, meχlum rasnal, Codex
 * diplomaticus, Ráckeve, Vasmer. Zato ovo nije obično preslovljavanje celog
 * teksta nego preslovljavanje sa tri sloja zaštite.
 *
 *   1. CITATNA POLJA OSTAJU LATINICOM U CELOSTI. Naziv unosa, izvorni oblik,
 *      današnji naziv, koren, prvi pisani trag i spisak izvora nose u DOM-u
 *      atribut `data-lat` i ne diraju se nikada. To je i uobičajena praksa u
 *      srpskim naučnim izdanjima: ćirilični tekst sa latiničnim stranim
 *      imenima i latiničnom bibliografijom.
 *   2. REČI KOJE SRPSKA AZBUKA NE MOŽE DA ZAPIŠE OSTAJU LATINICOM. Svaka reč
 *      sa q, w, x, y ili sa dijakritikom koji nije č ć đ š ž prepoznaje se kao
 *      strana i preskače: Wolański, Rácalmás, Râșnov, Székesfehérvár.
 *   3. IMENOVANI IZUZECI. Strane reči koje se pišu isključivo srpskim slovima
 *      pa ih pravilo 2 ne hvata (Rascia, Suebi, Naissus). Spisak je namerno
 *      kratak i dopunjuje se po potrebi — v. STRANE_REČI.
 *
 * Grčki, arapski i svako drugo nelatinično pismo ostaju netaknuti sami po
 * sebi, jer se preslovljava samo latinica.
 *
 * Izvoz podataka (CSV, JSON, GeoJSON) uvek daje latinicu, jer čita iz baze a
 * ne iz prikaza. Latinični prikaz je merodavan.
 */
(function () {
  'use strict';

  var KEY = 'hidrotop.pismo';

  /* ---------------------------------------------------------------- MAPE */

  // Digrafi moraju ići pre pojedinačnih slova, inače bi lj postalo лј.
  var LAT_CYR = [
    ['DŽ', 'Џ'], ['Dž', 'Џ'], ['dž', 'џ'],
    ['LJ', 'Љ'], ['Lj', 'Љ'], ['lj', 'љ'],
    ['NJ', 'Њ'], ['Nj', 'Њ'], ['nj', 'њ'],
    ['A', 'А'], ['B', 'Б'], ['C', 'Ц'], ['Č', 'Ч'], ['Ć', 'Ћ'], ['D', 'Д'],
    ['Đ', 'Ђ'], ['E', 'Е'], ['F', 'Ф'], ['G', 'Г'], ['H', 'Х'], ['I', 'И'],
    ['J', 'Ј'], ['K', 'К'], ['L', 'Л'], ['M', 'М'], ['N', 'Н'], ['O', 'О'],
    ['P', 'П'], ['R', 'Р'], ['S', 'С'], ['Š', 'Ш'], ['T', 'Т'], ['U', 'У'],
    ['V', 'В'], ['Z', 'З'], ['Ž', 'Ж'],
    ['a', 'а'], ['b', 'б'], ['c', 'ц'], ['č', 'ч'], ['ć', 'ћ'], ['d', 'д'],
    ['đ', 'ђ'], ['e', 'е'], ['f', 'ф'], ['g', 'г'], ['h', 'х'], ['i', 'и'],
    ['j', 'ј'], ['k', 'к'], ['l', 'л'], ['m', 'м'], ['n', 'н'], ['o', 'о'],
    ['p', 'п'], ['r', 'р'], ['s', 'с'], ['š', 'ш'], ['t', 'т'], ['u', 'у'],
    ['v', 'в'], ['z', 'з'], ['ž', 'ж']
  ];

  var CYR_LAT = {
    'Џ': 'Dž', 'Љ': 'Lj', 'Њ': 'Nj', 'џ': 'dž', 'љ': 'lj', 'њ': 'nj',
    'А': 'A', 'Б': 'B', 'Ц': 'C', 'Ч': 'Č', 'Ћ': 'Ć', 'Д': 'D', 'Ђ': 'Đ',
    'Е': 'E', 'Ф': 'F', 'Г': 'G', 'Х': 'H', 'И': 'I', 'Ј': 'J', 'К': 'K',
    'Л': 'L', 'М': 'M', 'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S',
    'Ш': 'Š', 'Т': 'T', 'У': 'U', 'В': 'V', 'З': 'Z', 'Ж': 'Ž',
    'а': 'a', 'б': 'b', 'ц': 'c', 'ч': 'č', 'ћ': 'ć', 'д': 'd', 'ђ': 'đ',
    'е': 'e', 'ф': 'f', 'г': 'g', 'х': 'h', 'и': 'i', 'ј': 'j', 'к': 'k',
    'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's',
    'ш': 'š', 'т': 't', 'у': 'u', 'в': 'v', 'з': 'z', 'ж': 'ž'
  };

  // Slova koja srpska latinica poznaje. Sve van ovoga (q, w, x, y, ali i
  // á é í ó ú ä ö ü ß ș ț ă â ł ń ż) znači da reč nije srpska.
  var SRPSKA_SLOVA = 'abcdefghijklmnoprstuvzčćđšž';

  // Mesta gde se d+ž, l+j i n+j slučajno sretnu a NISU digraf, nego dva
  // zasebna glasa: nadživeti nije наџивети nego надживети. Broj je položaj
  // na koji se ubacuje razdvajač.
  var RAZDVOJI = [
    ['nadž', 3], ['podž', 3], ['odžive', 2], ['predž', 4], ['nadj', 3],
    ['injek', 2], ['konjug', 3], ['konjunk', 3], ['vanjez', 3],
    ['anjon', 2], ['tanjug', 3]
  ];

  /* Strane reči pisane isključivo srpskim slovima, pa ih provera znakova ne
   * prepoznaje kao strane. Dodaje se samo ono što se stvarno javlja u prozi
   * unosa; imena, izvori i potvrde su ionako zaštićeni preko `data-lat`. */
  var STRANE_REČI = ('rascia rasciani rascie rasna rasnal rasneas rasenna ' +
    'suebi suebicum suevi suavi suavia semnones suiones ' +
    'surbi surbiorum sorabi sorabici sorabos zeriuani ' +
    // panonski niz oko Ptolomejevog Σέρβινον i stanice na Savi
    'serbinon serbinum serbitium seruitio servitii servitium altinom ' +
    'certissa certissia jovallum berbis iazyges ravennatis cosmographia ' +
    // rečenica Bavarskog geografa o Zeriuanima, koja se navodi u celini
    'quod tantum est ut eo et cunctae gentes sclavorum sint originem sicut affirmant ducant ' +
    'servia serbia serboi servus servi sclavus sclavi sclaveni sclavonia ' +
    'sclavinia saqaliba veneti venedi venethi venetae enetoi antes antae ' +
    'naissus scupi ulpiana viminacium singidunum astibo stobi salona ' +
    'doclea sirmium siscia arsia bylazora mursa lychnidos serdica ' +
    'etruria tuscia etrusci tusci raeti raetia tyrsenoi tyrrhenoi ' +
    'triballoi mysoi paiones skythai illyricum illyrica illyrii ' +
    'dalmatia pannonia moesia dacia dardania praevalitana ' +
    'codex diplomaticus chronicon getica geographia germania historia ' +
    'de bello gallico administrando imperio aedificiis natio regnum ' +
    'ab una stirpe exorti tria nunc nomina ediderunt id est ' +
    'dux gente rex civitas provincia terra marca pagus villa castellum ' +
    'privilegia hofdeputation raizen ratzen ' +
    'liber linteus cippus perusinus tular mechlum ' +
    'non sunt nati sed seminati albis dividit ' +
    // jezik starih karata i naslova: Servia olim Moesia Superior
    'olim sive superior inferior tabula descriptio universalis orbis ' +
    'terrarum theatrum mappa ducatus comitatus ' +
    'sorbus torminalis aucuparia domestica ' +
    // nazivi formata, marki i servisa u sučelju
    'csv json geojson openstreetmap opentopomap cartodb carto positron ' +
    'google maps esri mapbox leaflet contributors').split(' ');

  /* Ručni spisak ne bi mogao da isprati bazu, pa se dopunjuje iz nje same:
   * polje `local` po definiciji sadrži IZVORNI oblik imena, dakle upravo ono
   * što ne sme da se preslovi. Iz njega se izvlači oko 560 latiničnih oblika
   * (Seruia, Sorbenland, Raitzenstadt) koje niko ne bi popisao ručno.
   *
   * Polja `name` i `src` se namerno NE koriste. `name` sadrži i srpska imena
   * (Rašan, Srbinovo), a `src` srpske naslove — pa bi iz njih u zaštitu upale
   * obične srpske reči i pola sajta bi ostalo latinicom. */
  var IZ_BAZE_STOP = ('narod sloveni slovensko slovenska sloven slovenci ' +
    'slovaci slavonija slavonski srbi drugi najstariji ilirski ilirske ' +
    'teći pismo vlasi slava brod teorija slovo lat rosa raša ustanak ' +
    'vandali vene gradec šamra jireček ras sar ser sorb serv ros').split(' ');

  var STRANE = {};
  STRANE_REČI.forEach(function (w) { if (w) STRANE[w] = 1; });

  function dopuniIzBaze() {
    if (!window.HIDROTOP || !window.HIDROTOP.places) return;
    var stop = {};
    IZ_BAZE_STOP.forEach(function (w) { stop[w] = 1; });
    window.HIDROTOP.places.forEach(function (p) {
      var reči = String(p.local || '').match(REČ) || [];
      for (var i = 0; i < reči.length; i++) {
        var w = reči[i].toLowerCase();
        if (w.length > 2 && !stop[w]) STRANE[w] = 1;
      }
    });
  }

  /* ------------------------------------------------------- PRESLOVLJAVANJE */

  var SEP = '\u0001';

  function jeSrpska(reč) {
    var d = reč.toLowerCase();
    if (STRANE[d]) return false;
    for (var i = 0; i < d.length; i++) {
      if (SRPSKA_SLOVA.indexOf(d.charAt(i)) < 0) return false;
    }
    return true;
  }

  function slova(reč) {
    var s = reč;
    for (var i = 0; i < RAZDVOJI.length; i++) {
      var stem = RAZDVOJI[i][0], poz = RAZDVOJI[i][1];
      var re = new RegExp(stem, 'gi');
      s = s.replace(re, function (m) { return m.slice(0, poz) + SEP + m.slice(poz); });
    }
    for (var j = 0; j < LAT_CYR.length; j++) {
      s = s.split(LAT_CYR[j][0]).join(LAT_CYR[j][1]);
    }
    return s.split(SEP).join('');
  }

  // Tekst se cepa na nizove slova i sve ostalo; preslovljavaju se samo nizovi
  // koji prođu kao srpska reč. Time brojevi, znaci i strane reči ostaju kakvi
  // jesu, a rečenica oko njih prelazi u ćirilicu.
  var REČ = /[A-Za-zČčĆćĐđŠšŽž\u00C0-\u024F]+/g;

  /* Niz slova spojen sa cifrom nije reč nego oznaka: haplogrupe (R1a, E-V13,
   * I2a-CTS10228, PH908) i unutrašnje oznake zapisa (b061, e041). Takve oznake
   * se citiraju kao oblici i ostaju latinicom — „И2а-ЦТС10228" ne znači ništa.
   * Traži se po celoj grozdi vezanoj crticama, jer je u E-V13 slovo E odvojeno
   * od cifre pa bi samo ono prešlo u ćirilicu i dalo mešavinu pisama. */
  var GROZD = /[A-Za-z0-9-]/;

  function jeOznaka(tekst, poč, kraj) {
    var i = poč, j = kraj;
    while (i > 0 && GROZD.test(tekst.charAt(i - 1))) i--;
    while (j < tekst.length && GROZD.test(tekst.charAt(j))) j++;
    return /\d/.test(tekst.slice(i, j));
  }

  /* Rimski brojevi se u srpskom ćiriličnom tekstu pišu latinicom — „II vek",
   * ne „ИИ век". Provera ide pravim obrascem rimskog broja, a ne spiskom
   * slova, da reči kao ILI ne bi upale u zaštitu. Izuzetak je samo jednoslovno
   * „I", koje je u srpskom veznik i mnogo češće nego rimska jedinica. */
  var RIMSKI = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

  function jeRimskiBroj(reč) {
    return reč !== 'I' && RIMSKI.test(reč);
  }

  function uĆirilicu(tekst) {
    if (!tekst) return tekst;
    return tekst.replace(REČ, function (w, poč, ceo) {
      if (jeRimskiBroj(w)) return w;
      if (jeOznaka(ceo, poč, poč + w.length)) return w;
      return jeSrpska(w) ? slova(w) : w;
    });
  }

  function uLatinicu(tekst) {
    if (!tekst) return tekst;
    var out = '';
    for (var i = 0; i < tekst.length; i++) {
      var c = tekst.charAt(i);
      out += CYR_LAT[c] !== undefined ? CYR_LAT[c] : c;
    }
    return out;
  }

  /* ------------------------------------------------------------ DOM SLOJ */

  // <code> u metodologiji drži jezičke oblike (korene, rekonstrukcije), koji
  // se navode kao oblici i zato ostaju latinicom.
  var PRESKOČI = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1 };

  // Leafletovo sopstveno sučelje je tuđi tekst pun imena marki (OpenStreetMap,
  // CARTO, Esri) i ne tiče nas se. Oblačići nad markerima nisu ovde jer oni
  // jesu naš sadržaj i treba da se preslovljavaju.
  var PRESKOČI_KLASE = ['leaflet-control-attribution', 'leaflet-control-layers'];
  var pismo = 'cyr';

  function zaštićen(čvor) {
    for (var el = čvor.parentNode; el && el.nodeType === 1; el = el.parentNode) {
      if (PRESKOČI[el.tagName]) return true;
      if (el.hasAttribute && el.hasAttribute('data-lat')) return true;
      for (var i = 0; i < PRESKOČI_KLASE.length; i++) {
        if (el.classList && el.classList.contains(PRESKOČI_KLASE[i])) return true;
      }
    }
    return false;
  }

  // Izvorna latinica se pamti na samom čvoru, pa je povratak na latinicu
  // vraćanje originala, a ne obrnuto preslovljavanje. Time se ništa ne gubi
  // ni posle proizvoljno mnogo prebacivanja.
  function obradi(t) {
    if (t.__lat === undefined) t.__lat = t.nodeValue;
    t.nodeValue = pismo === 'cyr' ? uĆirilicu(t.__lat) : t.__lat;
  }

  function primeni(koren) {
    if (!koren) return;
    if (koren.nodeType === 3) { if (!zaštićen(koren)) obradi(koren); return; }
    if (koren.nodeType !== 1 && koren.nodeType !== 9 && koren.nodeType !== 11) return;

    var hod = document.createTreeWalker(koren, NodeFilter.SHOW_TEXT, null, false);
    var spisak = [], n;
    while ((n = hod.nextNode())) spisak.push(n);
    for (var i = 0; i < spisak.length; i++) {
      if (!zaštićen(spisak[i])) obradi(spisak[i]);
    }

    // Tekst u atributima ne hvata TreeWalker.
    var polja = koren.querySelectorAll ? koren.querySelectorAll('[placeholder]') : [];
    for (var j = 0; j < polja.length; j++) {
      var p = polja[j];
      if (p.__latPh === undefined) p.__latPh = p.getAttribute('placeholder');
      p.setAttribute('placeholder', pismo === 'cyr' ? uĆirilicu(p.__latPh) : p.__latPh);
    }
  }

  function postavi(novo, pamti) {
    pismo = novo === 'lat' ? 'lat' : 'cyr';
    document.documentElement.lang = pismo === 'cyr' ? 'sr-Cyrl' : 'sr-Latn';
    primeni(document.body);

    var dugmad = document.querySelectorAll('#pismo button[data-pismo]');
    for (var i = 0; i < dugmad.length; i++) {
      dugmad[i].classList.toggle('active', dugmad[i].getAttribute('data-pismo') === pismo);
    }
    if (pamti) { try { localStorage.setItem(KEY, pismo); } catch (e) { /* privatni režim */ } }
  }

  function start() {
    dopuniIzBaze();

    var sačuvano = null;
    try { sačuvano = localStorage.getItem(KEY); } catch (e) { /* privatni režim */ }
    postavi(sačuvano || 'cyr', false);

    var prekidač = document.getElementById('pismo');
    if (prekidač) {
      prekidač.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('button[data-pismo]') : null;
        if (b) postavi(b.getAttribute('data-pismo'), true);
      });
    }

    // Karta, tabele i detaljni panel se stalno iscrtavaju iznova, a Leaflet
    // sam pravi oblačiće nad markerima. Umesto kačenja na svaku od tih tačaka,
    // posmatra se dodavanje čvorova. Izmena nodeValue ne pokreće childList
    // događaj, pa se posmatrač ne može uhvatiti u petlju sa samim sobom.
    if (typeof MutationObserver === 'function') {
      new MutationObserver(function (izmene) {
        if (pismo !== 'cyr') return;
        for (var i = 0; i < izmene.length; i++) {
          var dodati = izmene[i].addedNodes;
          for (var j = 0; j < dodati.length; j++) primeni(dodati[j]);
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.HIDROTOP_PISMO = {
    uĆirilicu: uĆirilicu,
    uLatinicu: uLatinicu,
    tekuće: function () { return pismo; }
  };

  // Skripta stoji na kraju body-ja, iza app.js, pa je prikaz već iscrtan i
  // nema šta da se čeka; DOMContentLoaded je samo mreža za drugačiji redosled.
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
