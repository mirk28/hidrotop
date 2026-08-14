(function () {
  'use strict';

  var DB = window.HIDROTOP;
  var META = DB.meta;
  var famOrder = function (f) { return META.families[f].order; };
  var FAM_KEYS = Object.keys(META.families).sort(function (a, b) { return famOrder(a) - famOrder(b); });

  // Zapisi bez izričite porodice pripadaju izvornom srb- korpusu.
  DB.places.forEach(function (p) { if (!p.family) p.family = 'srb'; });

  var ALL = DB.places.slice().sort(function (a, b) {
    return (famOrder(a.family) - famOrder(b.family)) || (a.cat - b.cat) || a.id.localeCompare(b.id);
  });

  var state = {
    q: '',
    family: new Set(), cat: new Set(), link: new Set(), linkAuto: new Set(),
    type: new Set(), root: new Set(), period: new Set(), group: new Set(),
    colorMode: 'family',
    filtered: ALL
  };

  // Ocena po kontinuitetnom modelu. Gde je polje izostavljeno, dva modela
  // čitaju naziv isto, pa se vraća ocena migracionističkog — tako se `linkAuto`
  // dopisuje samo tamo gde razlika stvarno postoji.
  function linkAutoOf(p) { return p.linkAuto || p.link; }
  function modelsDiffer(p) { return linkAutoOf(p) !== p.link; }

  var PERIOD_ORDER = ['Antika', 'Kasna antika', 'Rani srednji vek', 'Srednji vek', 'Novi vek', 'Moderno doba'];
  var CONF_LABEL = { visoka: 'pouzdanost visoka', srednja: 'pouzdanost srednja', niska: 'pouzdanost niska' };
  var NUM = { 1: 'Jedna', 2: 'Dve', 3: 'Tri', 4: 'Četiri', 5: 'Pet', 6: 'Šest', 7: 'Sedam', 8: 'Osam' };

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ============================ MAPA ============================ */

  var TILES = {
    carto: ['https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', '&copy; OpenStreetMap, &copy; CARTO'],
    light: ['https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', '&copy; OpenStreetMap, &copy; CARTO'],
    osm: ['https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', '&copy; OpenStreetMap contributors'],
    topo: ['https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', '&copy; OpenTopoMap (CC-BY-SA)']
  };

  var map = L.map('map', { worldCopyJump: true, zoomControl: true, minZoom: 2 })
    .setView([44.5, 20.0], 5);

  var tileLayer = L.tileLayer(TILES.carto[0], { attribution: TILES.carto[1], maxZoom: 18 }).addTo(map);

  $('#basemap').addEventListener('change', function (e) {
    var t = TILES[e.target.value];
    map.removeLayer(tileLayer);
    tileLayer = L.tileLayer(t[0], { attribution: t[1], maxZoom: 18 }).addTo(map);
  });

  var cluster = L.markerClusterGroup({
    maxClusterRadius: 42,
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    disableClusteringAtZoom: 11
  }).addTo(map);

  function dms(v, isLat) {
    var hemi = isLat ? (v >= 0 ? 'N' : 'S') : (v >= 0 ? 'E' : 'W');
    // Round to tenths of a second first, then carry, so 0.3° never prints as 17'60.0"
    var total = Math.round(Math.abs(v) * 36000) / 10;
    var d = Math.floor(total / 3600);
    var m = Math.floor((total - d * 3600) / 60);
    var s = total - d * 3600 - m * 60;
    return d + '°' + String(m).padStart(2, '0') + "'" + s.toFixed(1).padStart(4, '0') + '"' + hemi;
  }
  function coordText(p) { return p.lat.toFixed(4) + ', ' + p.lon.toFixed(4); }

  // U režimu "po porodici" boja nosi porodicu, a šupalj marker označava
  // homonimiju po OBA modela, tako da su obe analitičke ose vidljive
  // istovremeno. Imena oko kojih se modeli ne slažu ostaju puna, jer ih jedan
  // od dva modela drži za etnonimska.
  function pinColor(p) {
    if (state.colorMode === 'link') return META.links[p.link].color;
    if (state.colorMode === 'linkauto') return META.links[linkAutoOf(p)].color;
    return META.families[p.family].color;
  }
  function pinHtml(p) {
    var color = pinColor(p);
    var hollow = state.colorMode === 'family' &&
      p.link === 'unrelated' && linkAutoOf(p) === 'unrelated';
    // Oronim je isečen clip-path-om pa nema ivicu koja bi nosila "šuplji" prikaz;
    // za njega homonimiju označavamo prozirnom ispunom uz obojen obris.
    var style = !hollow
      ? 'background:' + color + (p.type === 'oronim' ? ';border-color:' + color : '')
      : p.type === 'oronim'
        ? 'background:' + color + '40;outline-color:' + color
        : 'background:transparent;border-color:' + color + ';border-width:3px';
    return '<div class="pin ' + p.type + (hollow ? ' hollow' : '') + '" style="' + style + '"></div>';
  }

  // Oznaka ocene: jedna kad se modeli slažu, dve kad se razilaze — jer je
  // razlika između njih glavni podatak takvog unosa, a ne fusnota.
  function badgeHtml(o, key, prefix) {
    var lk = META.links[key], tag = o.tag || 'div';
    return '<' + tag + ' class="' + o.cls + '" style="background:' + lk.color + '22;color:' + lk.color +
      ';border:1px solid ' + lk.color + '55">' + (prefix ? esc(prefix) + ' ' : '') +
      esc(lk[o.text || 'short']) + '</' + tag + '>';
  }
  function badgesHtml(p, o) {
    return modelsDiffer(p)
      ? badgeHtml(o, p.link, 'mig.') + badgeHtml(o, linkAutoOf(p), 'kont.')
      : badgeHtml(o, p.link);
  }

  function markerFor(p) {
    var icon = L.divIcon({ className: '', html: pinHtml(p), iconSize: [15, 15], iconAnchor: [7, 7] });
    var m = L.marker([p.lat, p.lon], { icon: icon, riseOnHover: true });

    m.bindTooltip(
      '<div class="t-name" data-lat>' + esc(p.name) + '</div>' +
      (p.modern ? '<div class="t-modern">danas: <span data-lat>' + esc(p.modern) + '</span></div>' : '') +
      '<div class="t-meta">' +
        '<b>' + META.types[p.type].icon + ' ' + p.type + '</b> &middot; koren <b data-lat>' + esc(p.root) + '-</b>' +
        ' &middot; <span style="color:' + META.families[p.family].color + '">' + esc(META.families[p.family].short) + '</span><br>' +
        esc(p.country) + (p.region ? ' — ' + esc(p.region) : '') + '<br>' +
        'Prvi trag: <span data-lat>' + esc(p.attested) + '</span>' +
      '</div>' +
      '<div class="t-coord">' + coordText(p) + '  ·  ' + dms(p.lat, true) + ' ' + dms(p.lon, false) + '</div>' +
      badgesHtml(p, { cls: 't-badge' }) +
      '<div class="t-cta">klik za etimološku analizu i izvore</div>',
      { className: 'tip', direction: 'auto', offset: [0, 0], sticky: false }
    );

    m.on('click', function () { openDetail(p); });
    m.placeRef = p;
    return m;
  }

  var markerIndex = {};
  ALL.forEach(function (p) { markerIndex[p.id] = markerFor(p); });

  /* ============================ DETALJ ============================ */

  function openDetail(p) {
    var ct = META.categories[p.cat], fm = META.families[p.family];
    var mm = META.models.mig, mk = META.models.cont;
    var wikiQ = encodeURIComponent(p.name.replace(/\s*\(.*?\)\s*/g, '').split('/')[0].trim());
    var html =
      '<span class="d-root">koren <span data-lat>' + esc(p.root) + '-</span></span>' +
      '<h2 data-lat>' + esc(p.name) + '</h2>' +
      (p.local ? '<div class="d-local" data-lat>' + esc(p.local) + '</div>' : '') +
      '<div class="d-badges">' +
        '<span class="d-badge" style="background:' + fm.color + '22;color:' + fm.color + ';border:1px solid ' + fm.color + '55">' + esc(fm.label) + '</span>' +
        badgesHtml(p, { cls: 'd-badge', tag: 'span', text: 'label' }) +
        '<span class="d-badge" style="background:' + ct.color + '22;color:' + ct.color + ';border:1px solid ' + ct.color + '55">Kat. ' + p.cat + ' — ' + esc(ct.short) + '</span>' +
        '<span class="d-badge" style="background:#ffffff10;color:var(--fg-dim);border:1px solid var(--line)">' + esc(CONF_LABEL[p.conf]) + '</span>' +
        (p.group && META.groups[p.group]
          ? '<span class="d-badge" style="background:' + META.groups[p.group].color + '22;color:' + META.groups[p.group].color +
            ';border:1px solid ' + META.groups[p.group].color + '55">jezik: ' + esc(META.groups[p.group].label) + '</span>'
          : '') +
      '</div>' +
      '<dl class="d-grid">' +
        '<dt>Današnji naziv</dt><dd>' + (p.modern ? '<span data-lat>' + esc(p.modern) + '</span>' : '<em style="color:var(--fg-dim)">nepromenjen</em>') + '</dd>' +
        '<dt>Tip</dt><dd>' + META.types[p.type].icon + ' ' + esc(META.types[p.type].label) + '</dd>' +
        '<dt>Lokacija</dt><dd>' + esc(p.country) + (p.region ? '<br><span style="color:var(--fg-dim)">' + esc(p.region) + '</span>' : '') + '</dd>' +
        '<dt>Koordinate</dt><dd class="d-coord">' + coordText(p) + '<br>' + dms(p.lat, true) + ' &nbsp; ' + dms(p.lon, false) + '</dd>' +
        '<dt>Prvi pisani trag</dt><dd data-lat>' + esc(p.attested) + '</dd>' +
        '<dt>Period</dt><dd>' + esc(p.period) + '</dd>' +
      '</dl>' +
      // Gde postoji drugo čitanje, naslov prvog mora reći čije je — inače bi
      // migracionističko izgledalo kao ocena baze, a drugo kao primedba na nju.
      (p.etymAuto || modelsDiffer(p)
        ? '<div class="d-two-models">' + esc(mm.label) + ' i ' + esc(mk.label) +
          (modelsDiffer(p)
            ? ' ovaj naziv ocenjuju različito.'
            : ' ovaj naziv ocenjuju isto, ali iz njega ne izvode isto.') + '</div>' +
          '<div class="d-section-title">Čitanje po migracionističkom modelu</div>' +
          '<p class="d-etym">' + esc(p.etym) + '</p>' +
          (p.etymAuto
            ? '<div class="d-section-title">Čitanje po kontinuitetnom modelu</div>' +
              '<p class="d-etym">' + esc(p.etymAuto) + '</p>'
            : '')
        : '<div class="d-section-title">Etimologija i kritička beleška</div>' +
          '<p class="d-etym">' + esc(p.etym) + '</p>') +
      '<div class="d-section-title">Izvori i literatura</div>' +
      '<ul class="d-src" data-lat>' + p.src.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '<div class="d-links">' +
        '<a href="https://www.openstreetmap.org/?mlat=' + p.lat + '&mlon=' + p.lon + '#map=11/' + p.lat + '/' + p.lon + '" target="_blank" rel="noopener" data-lat>OpenStreetMap</a>' +
        '<a href="https://www.google.com/maps/search/?api=1&query=' + p.lat + ',' + p.lon + '" target="_blank" rel="noopener" data-lat>Google Maps</a>' +
        '<a href="https://sr.wikipedia.org/w/index.php?search=' + wikiQ + '" target="_blank" rel="noopener">Vikipedija</a>' +
      '</div>';

    $('#detail-body').innerHTML = html;
    $('#detail').classList.add('open');
  }

  $('#detail-close').addEventListener('click', function () { $('#detail').classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('#detail').classList.remove('open'); });

  /* ============================ FILTERI ============================ */

  function facet(key) {
    var counts = {};
    ALL.forEach(function (p) { counts[p[key]] = (counts[p[key]] || 0) + 1; });
    return counts;
  }

  function buildChips(containerId, key, entries) {
    var el = $(containerId);
    el.innerHTML = entries.map(function (e) {
      return '<span class="chip" data-key="' + key + '" data-val="' + esc(e.val) + '">' +
        (e.color ? '<span class="dot" style="background:' + e.color + '"></span>' : '') +
        esc(e.label) + ' <span class="n">' + e.n + '</span></span>';
    }).join('');
    el.addEventListener('click', function (ev) {
      var chip = ev.target.closest('.chip');
      if (!chip) return;
      var v = chip.dataset.val, set = state[key];
      if (set.has(v)) set.delete(v); else set.add(v);
      chip.classList.toggle('on');
      apply();
    });
  }

  var catCounts = facet('cat'), linkCounts = facet('link'), typeCounts = facet('type'),
      rootCounts = facet('root'), periodCounts = facet('period'), famCounts = facet('family');

  buildChips('#f-family', 'family', FAM_KEYS.map(function (k) {
    return { val: k, label: META.families[k].short, n: famCounts[k] || 0, color: META.families[k].color };
  }));
  buildChips('#f-cat', 'cat', Object.keys(META.categories).map(function (k) {
    return { val: k, label: k + '. ' + META.categories[k].short, n: catCounts[k] || 0, color: META.categories[k].color };
  }));
  buildChips('#f-link', 'link', Object.keys(META.links).map(function (k) {
    return { val: k, label: META.links[k].short, n: linkCounts[k] || 0, color: META.links[k].color };
  }));
  // Druga osa: ista pet vrednosti, ali po kontinuitetnom modelu. Brojači se
  // računaju preko linkAutoOf, pa unosi bez tog polja ulaze u istu klasu kao
  // po migracionističkom.
  var linkAutoCounts = {};
  ALL.forEach(function (p) {
    var k = linkAutoOf(p);
    linkAutoCounts[k] = (linkAutoCounts[k] || 0) + 1;
  });
  buildChips('#f-linkauto', 'linkAuto', Object.keys(META.links).map(function (k) {
    return { val: k, label: META.links[k].short, n: linkAutoCounts[k] || 0, color: META.links[k].color };
  }));
  buildChips('#f-type', 'type', Object.keys(META.types).map(function (k) {
    return { val: k, label: META.types[k].icon + ' ' + k, n: typeCounts[k] || 0 };
  }).filter(function (e) { return e.n; }));
  buildChips('#f-root', 'root', Object.keys(rootCounts).sort().map(function (k) {
    return { val: k, label: k + '-', n: rootCounts[k] };
  }));
  // Jezička pripadnost postoji samo za paleobalkanski sloj; panel se sakriva
  // ako nijedan zapis ne nosi to polje.
  var groupCounts = facet('group');
  var groupKeys = Object.keys(META.groups).filter(function (k) { return groupCounts[k]; });
  if (groupKeys.length) {
    buildChips('#f-group', 'group', groupKeys.map(function (k) {
      return { val: k, label: META.groups[k].label, n: groupCounts[k], color: META.groups[k].color };
    }));
  } else {
    $('#panel-group').style.display = 'none';
  }
  buildChips('#f-period', 'period', PERIOD_ORDER.filter(function (k) { return periodCounts[k]; }).map(function (k) {
    return { val: k, label: k, n: periodCounts[k] };
  }));

  document.querySelectorAll('.mini[data-all]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.dataset.all;
      state[key].clear();
      document.querySelectorAll('.chip[data-key="' + key + '"]').forEach(function (c) { c.classList.remove('on'); });
      apply();
    });
  });

  var qEl = $('#q'), qTimer;
  qEl.addEventListener('input', function () {
    clearTimeout(qTimer);
    qTimer = setTimeout(function () {
      // Baza je pisana latinicom, pa se ćirilični upit prevodi pre poređenja —
      // inače pretraga ne bi radila u ćiriličnom prikazu.
      var q = qEl.value.trim();
      if (window.HIDROTOP_PISMO) q = window.HIDROTOP_PISMO.uLatinicu(q);
      state.q = q.toLowerCase();
      apply();
    }, 160);
  });

  function matches(p) {
    if (state.family.size && !state.family.has(p.family)) return false;
    if (state.cat.size && !state.cat.has(String(p.cat))) return false;
    if (state.link.size && !state.link.has(p.link)) return false;
    if (state.linkAuto.size && !state.linkAuto.has(linkAutoOf(p))) return false;
    if (state.type.size && !state.type.has(p.type)) return false;
    if (state.root.size && !state.root.has(p.root)) return false;
    if (state.period.size && !state.period.has(p.period)) return false;
    if (state.group.size && !state.group.has(p.group)) return false;
    if (state.q) {
      var hay = [p.name, p.local, p.modern, p.country, p.region, p.etym, p.etymAuto || '',
                 p.attested, p.root,
                 META.families[p.family].label,
                 p.group && META.groups[p.group] ? META.groups[p.group].label : '',
                 p.src.join(' ')].join(' ').toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function apply() {
    state.filtered = ALL.filter(matches);
    cluster.clearLayers();
    cluster.addLayers(state.filtered.map(function (p) { return markerIndex[p.id]; }));
    var hy = state.filtered.filter(function (p) { return p.type === 'hidronim'; }).length;
    $('#resultcount').innerHTML = '<b>' + state.filtered.length + '</b> / ' + ALL.length +
      ' unosa &nbsp;·&nbsp; <b>' + hy + '</b> hidronima';
    // Dno fioke na telefonu: brojač je na vrhu, van vidokruga posle biranja
    // filtera, pa se ponavlja na dugmetu kojim se fioka zatvara.
    $('#drawer-apply').innerHTML = 'Prikaži <b>' + state.filtered.length + '</b> unosa';
    renderTable();
  }

  /* ============================ TABELE ============================ */

  var CAT_INTRO = {
    1: 'Jezgro korpusa, i sloj u kome se dva modela najviše razilaze. Sadrži: (a) antički — Servitium/Serbinum, Serdica, Sardeati, Serretes; po migracionističkom modelu tu nijedno ime nije etnonimsko, po kontinuitetnom je to najstarija građa; (b) srednjovekovni, potvrđen u vizantijskim spisima, srpskim poveljama i osmanskim defterima, gde je etnonimsko imenovanje nesumnjivo za oba modela; (c) moderni sloj političkih preimenovanja 1848–2004, onomastički najmlađi i za pitanje starine imena bezvredan.',
    2: 'Ovde je pomen koji migracionistički model drži za najstariji nesporni — Fredegarovi Surbi iz 631 — i najbolje dokumentovani etnonimski toponimi u Evropi (Zerbst 949, Zörbig 961). Tu je i Zeriuani Bavarskog geografa, jedini izvor koji izričito kaže da iz jednog kraljevstva potiču svi slovenski narodi, i glavni pisani oslonac kontinuitetnog modela. Ključna napomena: Nemci su Srbe vekovima zvali Wenden, pa se veliki deo korpusa krije pod korenom Wend-, a ne Sorb-.',
    3: 'Kategorija najvećeg raskoraka između očekivanja i nalaza. Postoje dva antička pomena imena (Plinije, Ptolomej) i jedna stvarna vizantijska naseobina (Gordoservon), a sve ostalo su nezavisni anadolski, semitski i iranski koreni. Ta dva pomena su za kontinuitetni model dokaz da je ime starije od seoba, a za migracionistički svedočanstvo o nekoj drugoj, verovatno iranskoj skupini. Persijski prefiks sar- („glava, čelo") i lidijsko Sfard sami proizvode desetine lažnih pogodaka.',
    4: 'Zapad nema nijedan etnonimski toponim. Umesto toga postoje tri moćna generatora fonetski sličnih imena: latinski sorbus (oskoruša), rimski antroponim Servius, i predindoevropski Sard- na Sardiniji. Kategorija je zato metodološki najvrednija — pokazuje šta se sve mora eliminisati pre nego što se neka podudarnost proglasi značajnom.',
    5: 'Dodatak izvan traženog geografskog okvira. Sadrži jedan izuzetno vredan slučaj: Serbin u Teksasu, jedino naselje na svetu kome su ime dali sami Srbi (lužički), a ne njihovi susedi.'
  };

  var sortKey = 'name', sortDir = 1;

  function renderTable() {
    var byFam = {};
    state.filtered.forEach(function (p) {
      (byFam[p.family] = byFam[p.family] || {});
      (byFam[p.family][p.cat] = byFam[p.family][p.cat] || []).push(p);
    });

    var html = '';
    FAM_KEYS.forEach(function (f) {
      if (!byFam[f]) return;
      var fm = META.families[f];
      var famTotal = Object.keys(byFam[f]).reduce(function (n, c) { return n + byFam[f][c].length; }, 0);

      html += '<div class="fam-head" style="border-color:' + fm.color + '">' +
        '<h1 style="color:' + fm.color + '">' + esc(fm.label) + '</h1>' +
        '<span class="count">' + famTotal + ' unosa · ' + esc(fm.note) + '</span>' +
        '<p class="fam-intro">' + esc(fm.intro) + '</p></div>';

      Object.keys(META.categories).forEach(function (c) {
        var rows = byFam[f][c];
        if (!rows || !rows.length) return;
        var ct = META.categories[c];
        rows = rows.slice().sort(function (a, b) {
          if (sortKey === 'lat') return (a.lat - b.lat) * sortDir;
          if (sortKey === 'link') return (META.links[a.link].rank - META.links[b.link].rank) * sortDir;
          return String(a[sortKey] || '').localeCompare(String(b[sortKey] || ''), 'sr') * sortDir;
        });

      html += '<div class="cat-block">' +
        '<div class="cat-head"><span class="bar" style="background:' + ct.color + '"></span>' +
        '<h2>Kategorija ' + c + ' — ' + esc(ct.label) + '</h2>' +
        '<span class="count">' + rows.length + ' unosa</span></div>' +
        (f === 'srb' ? '<p class="cat-intro">' + CAT_INTRO[c] + '</p>' : '') +
        '<table class="db"><thead><tr>' +
          '<th data-sort="name">Naziv (originalni / istorijski)</th>' +
          '<th data-sort="modern">Današnji naziv</th>' +
          '<th data-sort="type">Tip</th>' +
          '<th data-sort="country">Lokacija</th>' +
          '<th data-sort="lat">Koordinate</th>' +
          '<th data-sort="attested">Prvi pisani trag / period</th>' +
          '<th data-sort="link">Etimologija / beleška</th>' +
        '</tr></thead><tbody>';

      rows.forEach(function (p) {
        html += '<tr data-id="' + p.id + '">' +
          '<td class="nm" data-lat>' + esc(p.name) + (p.local && p.local !== p.name ? '<br><span style="color:var(--fg-dim);font-weight:400">' + esc(p.local) + '</span>' : '') + '</td>' +
          '<td data-label="Danas">' + (p.modern ? '<span data-lat>' + esc(p.modern) + '</span>' : '<span style="color:#5c6473">—</span>') + '</td>' +
          '<td data-label="Tip">' + META.types[p.type].icon + ' ' + esc(p.type) + '</td>' +
          '<td data-label="Lokacija">' + esc(p.country) + '<br><span style="color:var(--fg-dim)">' + esc(p.region) + '</span></td>' +
          '<td class="co" data-label="Koordinate">' + coordText(p) + '</td>' +
          '<td data-label="Prvi trag"><span data-lat>' + esc(p.attested) + '</span><br><span style="color:var(--fg-dim)">' + esc(p.period) + '</span></td>' +
          '<td class="et" data-label="Etimologija">' +
            badgesHtml(p, { cls: 'tag', tag: 'span' }) + '<br>' +
            esc(p.etym.length > 230 ? p.etym.slice(0, 230).replace(/\s\S*$/, '') + '…' : p.etym) + '</td>' +
        '</tr>';
      });
      html += '</tbody></table></div>';
      });
    });

    if (!html) html = '<p style="color:var(--fg-dim);padding:40px 0">Nijedan unos ne odgovara filterima.</p>';
    $('#tablewrap').innerHTML = html;

    $('#tablewrap').querySelectorAll('th[data-sort]').forEach(function (th) {
      th.addEventListener('click', function () {
        var k = th.dataset.sort;
        if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = 1; }
        renderTable();
      });
    });
    $('#tablewrap').querySelectorAll('tr[data-id]').forEach(function (tr) {
      tr.addEventListener('click', function () {
        var p = ALL.find(function (x) { return x.id === tr.dataset.id; });
        openDetail(p);
      });
    });
  }

  /* ============================ METODOLOGIJA ============================ */

  function renderAbout() {
    var n = ALL.length;
    var byLink = facet('link'), byType = facet('type'), byCat = facet('cat'), byFam = facet('family');
    var byLinkAuto = {}, divergent = [];
    ALL.forEach(function (p) {
      var k = linkAutoOf(p);
      byLinkAuto[k] = (byLinkAuto[k] || 0) + 1;
      if (modelsDiffer(p)) divergent.push(p);
    });
    // Zapisi koji leže preko granica nose složeno polje ("Rumunija / Ukrajina"),
    // pa se mora razložiti da brojač ne bi svaku kombinaciju računao kao državu.
    var cset = new Set();
    ALL.forEach(function (p) {
      p.country.split('/').forEach(function (c) { cset.add(c.trim()); });
    });
    var countries = cset.size;

    $('#aboutwrap').innerHTML =
      '<h2>Obim, metod i granice ovog kataloga</h2>' +
      '<div class="statgrid">' +
        '<div class="stat"><div class="v">' + n + '</div><div class="k">ukupno unosa</div></div>' +
        '<div class="stat"><div class="v">' + countries + '</div><div class="k">država i teritorija</div></div>' +
        FAM_KEYS.map(function (k) {
          var fm = META.families[k];
          return '<div class="stat"><div class="v" style="color:' + fm.color + '">' + (byFam[k] || 0) +
            '</div><div class="k">' + esc(fm.stat) + '</div></div>';
        }).join('') +
        '<div class="stat"><div class="v">' + (byLink.direct || 0) + '</div><div class="k">potvrđena veza sa etnonimom</div></div>' +
        '<div class="stat"><div class="v">' + (byLink.probable || 0) + '</div><div class="k">verovatna veza</div></div>' +
        '<div class="stat"><div class="v">' + (byLink.disputed || 0) + '</div><div class="k">sporni slučajevi</div></div>' +
        '<div class="stat"><div class="v">' + (byLink.unrelated || 0) + '</div><div class="k">homonimija (nepovezano)</div></div>' +
        '<div class="stat"><div class="v" style="color:' + META.links.literary.color + '">' + (byLink.literary || 0) + '</div><div class="k">arhaizirajući egzonimi</div></div>' +
        '<div class="stat"><div class="v" style="color:var(--accent2)">' + divergent.length + '</div><div class="k">naziva sa dve različite ocene</div></div>' +
        '<div class="stat"><div class="v">' + (byType.hidronim || 0) + '</div><div class="k">hidronima</div></div>' +
        '<div class="stat"><div class="v">' + (byType.oronim || 0) + '</div><div class="k">oronima</div></div>' +
      '</div>' +

      '<div class="callout"><strong>Osnovni nalaz.</strong> Ocena veze sa etnonimom izvedena je dvaput, po jednom za svaki model porekla. Po <strong>migracionističkom</strong> modelu ' +
      ((byLink.direct || 0) + (byLink.probable || 0)) + ' naziva od ' + n + ' ima potvrđenu ili verovatnu vezu, a ' +
      (byLink.unrelated || 0) + ' je nepovezano; po <strong>kontinuitetnom</strong> je odnos ' +
      ((byLinkAuto.direct || 0) + (byLinkAuto.probable || 0)) + ' prema ' + (byLinkAuto.unrelated || 0) +
      '. Razlika je <strong>' + divergent.length + ' naziva</strong>, i u njoj je cela rasprava — sve ostalo dva modela čitaju isto. Vredi izdvojiti upravo to zajedničko, jer se u polemici obično izgubi: većina „srpski zvučnih" imena na svetu nastala je nezavisno, iz latinskog <code>sorbus</code> (oskoruša), rimskog imena <code>Servius</code>, persijskog <code>sar-</code> („čelo, glava"), lidijskog <code>Sfard</code> i grčkog <code>zervós</code> („levi"). Nijedan model od tih imena ne dobija ništa. Uz to stoji ' +
      (byLink.literary || 0) + ' naziva treće vrste: imena koja jesu primenjivana na Srbe i Slovene, ali kao <em>arhaizirajuća književna konvencija</em> — Tribali, Mizijci, Iliri, Skiti. Ona nisu ni veza ni homonimija i zato nose zasebnu oznaku.</div>' +

      '<h2>Dva modela, jedna baza</h2>' +
      '<p>Rasprava o poreklu Srba i Slovena na Balkanu vodi se između dva modela. Ova baza <strong>ne presuđuje između njih</strong> nego oba primenjuje na istu građu, dosledno i do kraja, pa se razlika može izmeriti umesto prepričavati.</p><ul>' +
        '<li><strong>' + esc(META.models.mig.label) + '.</strong> ' + esc(META.models.mig.claim) +
          ' <em>' + esc(META.models.mig.evidence) + '</em> Nosioci: ' + esc(META.models.mig.holders) + '</li>' +
        '<li><strong>' + esc(META.models.cont.label) + '.</strong> ' + esc(META.models.cont.claim) +
          ' <em>' + esc(META.models.cont.evidence) + '</em> Nosioci: ' + esc(META.models.cont.holders) + '</li>' +
      '</ul>' +
      '<p>Otuda dve ose u podacima: polje <code>link</code> nosi ocenu po migracionističkom modelu, polje <code>linkAuto</code> po kontinuitetnom, a gde drugog polja nema — dakle za veliku većinu unosa — oba modela naziv čitaju isto. Zerbst, Wrocław i Ras Šamra ne zavise od datuma seoba. Razilaženje je usredsređeno na jedan sloj: <strong>antičke potvrde starije od 631.</strong> Prekidač <em>Boja markera</em> u levoj traci prebacuje kartu sa jedne ose na drugu, pa se sporni sloj vidi kao razlika između dve slike.</p>' +
      '<div class="callout"><strong>Šta ova dvojnost ne znači.</strong> Dve ocene nisu „tačna i netačna", ali nisu ni dva jednako potvrđena stanovišta. Migracionistički model je <strong>većinsko stanovište struke</strong> i baza to izričito beleži svuda gde je važno; kontinuitetni je manjinski, sa jakim mestima (antičke potvrde imena, neprekinuta hidronimija, populacijski kontinuitet u arheogenetici) i sa jednim slabim koje se ne prećutkuje: u obilnoj antičkoj epigrafiji Gornje Mezije i Dardanije nema slovenskih jezičkih tragova. Ko iz baze izvodi zaključak, mora da izabere pretpostavku i to kaže.</div>' +

      '<h2>' + NUM[FAM_KEYS.length] + ' porodica imena</h2>' +
      '<p>Baza je podeljena na ' + NUM[FAM_KEYS.length].toLowerCase() + ' imenskih porodica, obojene različito na karti. Odnos četiri jordanesovske — <strong>SRB</strong>, <strong>VEN</strong>, <strong>ANT</strong> i <strong>SLAV</strong> — nije proizvoljan: postavio ga je <strong>Jordanes 551. godine</strong> u <em>Getici</em>, jednom rečenicom koja je i danas polazište svake rasprave o etnogenezi Slovena — <em>„ab una stirpe exorti, tria nunc nomina ediderunt, id est Venethi, Antes, Sclaveni"</em> (iz jednog korena potekli, danas nose tri imena). Preostale tri ne pripadaju tom okviru i svaka ima svoj razlog. <strong>RAS</strong> stoji odmah uz SRB zato što je to ime pod kojim Zapad Srbiju vekovima i zove — <em>Rascia</em>, <em>Rác</em>, <em>Raizen</em> — pa se bez njega gubi polovina zapadnih izvora; a uz to razdvaja četiri nezavisna korena koja se pod nizom <em>ras-</em> stalno mešaju. <strong>ARH</strong> i <strong>PAL</strong> postoje da bi se razdvojila dva potpuno nepovezana puta kojima antička imena poput <em>Tribali</em> stižu do savremene rasprave o Srbima.</p><ul>' +
        FAM_KEYS.map(function (k) {
          var fm = META.families[k];
          return '<li><strong style="color:' + fm.color + '">' + esc(fm.label) + ' (' + (byFam[k] || 0) +
            ')</strong>. ' + fm.desc + '</li>';
        }).join('') +
      '</ul>' +
      '<div class="callout"><strong>Zašto je važno da su prikazani zajedno.</strong> Sve tri grane Jordanesove trijade sada su u bazi, a uz njih i ime jednog konkretnog naroda — Srbi — koje se u izvorima javlja <em>unutar</em> tog okvira, nikada umesto njega. Hijerarhija je potvrđena iz tri nezavisna pravca: Jordanes (551) Venethima nadređuje Ante i Sklavine; Fredegar (631) u istom poglavlju naziva Samove podanike <em>Winidi</em>, a Drvanove <em>Surbi</em>; Ajnhard (oko 830) navodi <em>Sorabi</em> kao jedno od četiri plemena pod krovnim imenom <em>Sclavi</em>. Uz to isti Ptolomej beleži Οὐενέδαι na Visli i Σέρβοι iza Volge. Odatle hronologija <em>prvih pomena</em>: <em>Venedi</em> od I veka, <em>Anti</em> i <em>Sclaveni</em> od VI, <em>Surbi</em> od VII — i tu se dva modela razilaze u onome što iz nje sledi. Za migracionistički model to je i hronologija samih naroda. Za kontinuitetni je to hronologija <em>franačkih i vizantijskih kancelarija</em>, a ne naroda, i on joj suprotstavlja Ptolomejev Σέρβινον u Panoniji iz II veka i <em>Zeriuani</em> Bavarskog geografa — jedini izvor koji izričito kaže da iz jednog kraljevstva potiču sva slovenska plemena. Tabula Peutingeriana <em>Venedi</em> navodi dvaput a Srbe nijednom, što je stvarna asimetrija; njena dokazna vrednost je ipak ograničena, jer je to putna karta i narode ne popisuje sistematski.</div>' +
      '<div class="callout"><strong>Ista sudbina u vladarskim titulama.</strong> Svako od četiri imena završilo je u titulaturi ili carskoj ikonografiji — i nijedna od tih titula nije opisivala stvarnu vlast: Justinijanov <em>Anticus Maximus</em> (533), danski i švedski „kralj Venda" (do 1972. odnosno 1973), personifikacija <em>Sclavinia</em> koja se klanja caru na minijaturi Otona III (oko 1000), i ugarsko-habzburška titula u kojoj <em>Servia</em> i <em>Sclavonia</em> stoje jedna pored druge sve do 1918.</div>' +

      '<h2>Aticizirajuća konvencija — zašto „Tribali" nisu dokaz porekla</h2>' +
      '<p>Vizantijska visoka proza pisala se na veštački arhaizovanom grčkom, po uzoru na Tukidida i Herodota. Norma je tražila da se savremena „varvarska" imena zamene klasičnim ekvivalentima <em>po geografskom položaju</em>: ko živi tamo gde su nekada bili Tribali, taj se u tekstu zove <em>Τριβαλλοί</em>. Halkokondil i Kritovul tako Srbe dosledno nazivaju Tribalima, Ana Komnina i Honijat Bugare <em>Μυσοί</em>, Mađare <em>Παίονες</em>, a sve što dolazi sa severa <em>Σκύθαι</em>. Ovo je odeljak u kome se <strong>oba modela slažu</strong>, i to je važno reći: ni jedan ni drugi iz aticizma ne izvodi poreklo, jer tri obeležja te konvencije isključuju svaku njenu upotrebu kao dokaza:</p><ul>' +
        '<li><strong>Isti narod dobija različita imena kod različitih pisaca.</strong> Srbi su u XII veku <em>Δαλμάται</em>, u XV <em>Τριβαλλοί</em> — menja se književna moda, ne narod.</li>' +
        '<li><strong>Isto ime označava različite narode.</strong> <em>Σκύθαι</em> je kroz devet vekova redom Huni, Avari, Bugari, Mađari, Pečenezi, Kumani, Mongoli, Rusi i Osmanlije.</li>' +
        '<li><strong>Isti pisac zna i tačno ime.</strong> Halkokondil, koji Srbe zove Tribalima, izričito piše da Tribali, Bugari, Poljaci, Rusi i Iliri govore istim jezikom — dakle zna da su Sloveni. A u istom XV veku zvanične vizantijske povelje Đurđa Brankovića nazivaju <em>δεσπότης Σερβίας</em>. Gde je bilo važno da bude tačno, pisalo je Σερβία; Τριβαλλοί se javlja samo tamo gde je važno bilo da bude lepo.</li>' +
      '</ul>' +
      '<div class="callout"><strong>Kako nastaje tvrdnja da Srbi potiču od Tribala.</strong> U tri koraka, i svaki se može tačno pokazati. Halkokondil i Kritovul u XV veku iz stilskih razloga Srbe zovu Tribalima; <strong>Jovan Rajić 1794.</strong> u <em>Istoriji raznih slavenskih narodov</em> taj naziv preuzima kao istorijski podatak; savremena publicistika iz Rajića izvodi zaključak o poreklu. Nijedan korak ne dodaje nov izvor — sva tri se pozivaju na isti tekst iz XV veka. Između stvarnih Tribala, koji nestaju iz izvora u I veku, i prvog pisca koji tim imenom naziva Srbe stoji <strong>hiljadu i trista godina bez ijednog pomena</strong>. Zato su te dve pojave u ovoj bazi razdvojene u dve porodice i dve boje: <span style="color:' + META.families.pal.color + '">PAL</span> za stvarne narode, <span style="color:' + META.families.arh.color + '">ARH</span> za književnu konvenciju. Ostaje jedno pitanje koje aticizam ne rešava ni u jednu stranu: zašto je konvencija bila tako žilava. Migracionistički odgovor je da se ime dodeljivalo po zemlji; kontinuitetni dodaje da je i stanovništvo te zemlje ostajalo isto, pa je pisac imao šta da prepozna. To je pitanje o ljudima, a ovaj odeljak govori o rečima.</div>' +

      '<h2>Romanizacija i Jirečekova linija — dva čitanja istog niza imena</h2>' +
      '<p>Ovo je najvažniji spor u celoj bazi i zato je izložen kao spor, a ne kao zaključak. Po migracionističkom modelu sudbina paleobalkanskih naroda nije bilo poslovenjavanje nego <strong>romanizacija</strong> severno od Jirečekove linije i <strong>helenizacija</strong> južno od nje. Konstantin Jireček je 1901. na osnovu rasporeda latinskih i grčkih natpisa povukao tu granicu od <em>Lisa</em> na Jadranu, preko Skoplja i Serdice, do Crnog mora. Njeni nosioci bili su vojska, rudnici, gradovi i dva puta — <em>Via Militaris</em> od Singidunuma do Konstantinopolja i <em>Via Egnatia</em> od Drača do Soluna. Do IV veka natpisi u Gornjoj Meziji su gotovo isključivo latinski, a domaća lična imena nestaju iz epigrafije.</p>' +
      '<p>Jezički potomci Tribala, Dardanaca i Meza zato nisu Sloveni nego <strong>Vlasi i Aromuni</strong>, delimično i Albanci. Presudan negativan dokaz je supstratni rečnik: rumunski i albanski dele oko stotinu reči koje ne potiču ni iz latinskog, ni iz grčkog, ni iz slovenskog (<em>brad / bredh</em>, <em>vatră / vatër</em>, <em>ţap / cjap</em>). U srpskom takvog sloja nema. Da su Sloveni bili neposredni naslednici paleobalkanskih naroda, on bi morao postojati.</p>' +
      '<p>Kontinuitetni model na to odgovara u tri koraka. Prvo, romanizacija je bila gradska, vojna i upravna, a ne seoska — Nikita Remesijanski oko 400. godine propoveda <em>tračkom</em> stanovništvu, i to na latinskom, dakle stanovništvo nije bilo latinsko. Drugo, hidronimija ostaje neprekinuta, a imena reka se ne prenose iz knjiga nego od ljudi koji su na mestu ostali. Treće, supstrata u srpskom nema zato što zatečeni govor nije bio tuđ. <strong>Prvi korak stoji, drugi stoji, treći je sporan</strong> — jer da se na Balkanu pre VI veka govorilo slovenski, očekivali bismo bar jednu slovensku glosu u obilnoj epigrafiji Gornje Mezije i Dardanije, a nemamo je. Ovde baza staje i ne presuđuje.</p>' +
      '<p>Poseban oprez traže <strong>timočki Vlasi</strong>: govore romanski, žive tačno na teritoriji antičkih Tribala, a ipak nisu njihovi neprekinuti potomci — istorijski i dijalektološki dokazi upućuju na doseljavanje iz Vlaške i Banata u XVIII veku. Mesto, jezik i tip privrede poklapaju se sa antičkom slikom, a reč je o novovekovnoj seobi. To je najjasnija opomena koliko je opasno iz zatečenog stanja izvoditi kontinuitet, i ona važi za oba modela.</p>' +
      '<div class="callout"><strong>Šta je nesporno prešlo: imena.</strong> Naissus → Niš, Scupi → Skopje, Ulpiana → Lipljan, Doclea → Duklja, Astibo → Štip, Serdica → Sredec, Lychnidos → Ohrid, Siscia → Sisak, Iader → Zadar. Svaki od tih prelaza fonetski je moguć <em>samo preko romanskog ili grčkog posrednika</em> — Astibo &gt; *Stibus &gt; Štip ne može se objasniti neposrednim preuzimanjem od Peonaca. Kontrolni primeri to potvrđuju sa druge strane: tamo gde je gradski život prekinut, ime je nestalo (Viminacium → Braničevo, Bylazora → Veles, Mursa → Osijek). A najtrajniji sloj su <strong>hidronimi</strong> — Dunav, Sava, Drava, Drina, Morava, Timok — koji su Slovenima prešli bez prekida i nadživeli sve narode iz ove baze. Onomastički kontinuitet je time dokazan; spor je o tome šta iz njega sledi o ljudima.</div>' +

      '<h2>Arheogenetika — šta ona o imenima može, a šta ne može reći</h2>' +
      '<p>Kontinuitetni model se u zadnjih dvadeset godina najviše poziva na genetiku, pa je pošteno izložiti i šta ti podaci pokazuju i gde im je granica. Odeljak je ovde zato što se u popularnoj raspravi genetski nalazi redovno navode kao dokaz o <em>imenima</em>, a to je jedno što oni ne mogu biti.</p>' +
      '<p><strong>Što stoji.</strong> Muška linija <code>I2a-PH908</code> (starije oznake: I2a1b, CTS10228) najčešća je kod Srba i dostiže najviše poznate učestalosti u dinarskim visoravnima, a raznovrsnost joj je najveća na Balkanu, ne na severu. Kod mezolitskih lovaca sa Lepenskog Vira i Vlasca u Đerdapu zabeležena je grana istog šireg roda I2a, a majčinske linije <code>K1</code>, <code>U4</code> i <code>H</code> potvrđene u tim grobovima javljaju se i danas. Neolitski doseljenici iz Anadolije (<code>E1b1b-V13</code>, <code>G2a</code>, <code>J2</code>) stopili su se sa domaćim stanovništvom umesto da ga zamene, i iz te mešavine izrasla je vinčanska kultura. Stepske seobe posle 3000. p.n.e. donele su autozomni uticaj, ali Srbija ima jednu od najnižih učestalosti <code>R1b</code> u Evropi. A Rim je, uz hiljadu godina vlasti, ostavio zapanjujuće mali italski trag: sekvencirani ostaci iz Viminacijuma daju anadolsko, levantsko i severnoafričko poreklo pomoćnih trupa i doseljenika, ne latinsko. <strong>Populacijski kontinuitet na Balkanu je dobro potvrđen</strong>, i to je ozbiljan nalaz koji nijedan model ne sme da prećuti.</p>' +
      '<p><strong>Kako se genetikom ipak nešto može proveriti: sarmatski test.</strong> Postoji jedan način na koji arheogenetika u ovoj raspravi radi pouzdano — ne da potvrdi poreklo, nego da <em>obori</em> tvrdnju o njemu. Svaka tvrdnja o poreklu od nekog antičkog naroda daje proverljivo predviđanje: ako narod A potiče od naroda B, muške linije koje su kod B izmerene moraju se u znatnoj meri naći i kod A. Najpoznatiji primer je tvrdnja da su preci Srba Herodotovi Sauromati, odnosno Sarmati. Sarmatski uzorci su sekvencirani i njihova očinska linija je poznata: preovlađuje <code>R1a-Z93</code> (sa granom Z2124), koja se u sarmatskom periodu naglo javlja i u Karpatskom basenu, gde je pre toga gotovo nema. Kod Srba je najčešća linija <code>I2a-P37.2 / CTS10228</code>, uz <code>E-V13</code>, a domaće <code>R1a</code> pripada evropskim granama <code>Z282</code> — <code>M458</code> i <code>Z280 / CTS1211</code>; <code>Z93</code> je retka i ono malo što je ima obično se pripisuje mnogo poznijem hunsko-avarskom sloju. Predviđanje, dakle, ne prolazi, i to je uredan negativan nalaz — v. unos e041, gde je tvrdnja proverena i sa strane imena i jezika.</p>' +
      '<div class="callout"><strong>Gde je granica.</strong> Grananje same dinarske linije <code>I2a-CTS10228</code> datuje se u zadnje dve hiljade godina, a ne u mezolit — današnja učestalost potiče iz relativno pozne ekspanzije i efekta osnivača u dinarskim zbegovima, a ne iz neprekinute prevlasti od Lepenskog Vira. Autozomne procene istovremeno pripisuju savremenim Srbima znatan deo porekla vezanog za seobe ranog srednjeg veka. I najvažnije za ovu bazu: <strong>genetika datuje ljude, ne jezik i ne imena.</strong> Najbolji primer su Etrurci — genetski istovetni sa susednim Latinima, a govorili su jezik koji sa tim poreklom nema nikakve veze. Zato se nijedan unos ovde ne ocenjuje genetikom: ocena počiva na potvrdama i glasovnim zakonima, a arheogenetika stoji uz nju kao okvir.</div>' +

      '<h2>Etimologija imena <em>Srb</em> i suebska zamka</h2>' +
      '<p>O poreklu samog imena struka nema saglasnost, ali ima <em>uređen spisak</em> ozbiljnih ponuda, i sve polaze od praslovenskog <em>*sьrbъ</em>. Šuster-Ševc ga izvodi iz onomatopejskog korena <em>*serbh- / *surbh-</em> „srkati, sisati" (polj. <em>sierbać</em>, rus. <em>сербать</em>, lit. <em>surbti</em>, lat. <em>sorbeo</em>), preko pojma <strong>mlečnog srodstva</strong> — braće po mleku, otuda saplemenika. Fasmer polazi od <em>*pasъrbъ</em> „pastorak" (polj. <em>pasierb</em>, rus. <em>пасерб</em>) i ukr. <em>присербитися</em> „pridružiti se", pa bi izvorno značenje bilo <strong>saveznik</strong>. Mošinjski i Popovska-Taborska nude ie. <em>*ser-w-</em> „štititi, čuvati", Rospond i Kozjerovski ie. <em>*ser-</em> „teći" sa osvrtom na močvarna staništa, a Trubačov i Loma drže da slovenske etimologije nema i da je ime iransko. Odbačeni su Porfirogenitov <em>servus</em>, staroindijsko <em>sarbh-</em> i latinsko <em>sero</em>.</p>' +
      '<p>Dva vodeća rešenja, ma koliko se razlikovala u glasovima, vode u <strong>isto značenje: rod, svojta, savez</strong>. To nije neobično — u indoevropskim etnonimima je pravilo. <em>Alamanni</em> su „svi ljudi", <em>Venedi</em> se izvode iz <em>*wen-</em> „srodstvo", a germansko <em>*swēbaz</em> (Suebi) iz <em>*swe-</em> „svoj". Odatle i najčešće postavljano pitanje ove baze: ako <em>Suebi</em> i <em>Srbi</em> znače isto, nisu li to dva oblika istog imena?</p>' +
      '<div class="callout"><strong>Nisu — i razlog je jedan jedini suglasnik.</strong> U <em>*sьrbъ</em> je <em>r</em> deo korena i stoji u <em>svakoj</em> potvrdi kroz sedam vekova i pet pisarskih tradicija: <em>Surbi</em> (631), <em>Sorabi</em> (822), <em>Σέρβλοι</em> (950), <em>Zribia</em> (1120), <em>Servians</em> (XIV vek). U germanskom <em>*swēb-</em> tog <em>r</em> nema, i ne postoji glasovni zakon — ni germanski, ni slovenski, ni pozajmljenički — koji bi ga proizveo. Poznat nam je, štaviše, svaki korak razvoja <em>*swēbaz &gt; Swāb- &gt; Schwabe</em>, i ni na jednom se ne pojavljuje. Podudarnost je, dakle, u <em>značenju</em>, a značenje se u etimologiji nikada ne uzima kao dokaz protiv glasova. Suebi su govorili germanski, što potvrđuju sva njihova lična imena i švapski dijalekt kao njihov neposredni potomak; poljski istraživači Kentšinjski i Kujot koji su u XIX veku tvrdili suprotno oboreni su upravo tim materijalom.</div>' +
      '<p>Zabuna ipak nije nastala ni iz čega, i baza pokazuje odakle. Prvo, <strong>pravopisno</strong>: između 300. i 600. zapadnogermanski pomak menja <em>Suebi</em> u <em>Suavi</em>, baš kada se Sloveni javljaju kao <em>Sclavi</em>, pa u istim kancelarijama postoje dva slična latinska niza — na to je ukazao još Jakob Grim. Drugo, <strong>geografski</strong>: župa <em>Suavia</em> (Schwabengau) leži na zapadnoj obali Saale, a slovenski Serimunt sa Cerbstom na istočnoj, često na istom pergamentu. Treće, <strong>grafijski</strong>: oblik <em>Suurbi</em> izgleda kao most ka Suebima, a zapravo je obično <em>Surbi</em>, jer udvojeno <em>uu</em> u tim skriptorijama beleži <em>w</em>. Sva tri sloja su u bazi kao kontrolna grupa, sa oznakom „nepovezano" — ne zato što pitanje nije vredno, nego zato što je provereno.</p>' +
      '<div class="callout"><strong>Jedna podudarnost koju vredi zabeležiti.</strong> Rad koji najizričitije odbacuje „prasrpsko" čitanje Ptolomejevog Σέρβινον izvodi to ime iz indoevropskog <code>*serbh-</code> „srkati, gutati; grlo, ždrelo" sa ilirskim sufiksom <em>-inom</em>, dakle kao panonsko-ilirski oikonim sa značenjem „mesto izvora, ždrelo sa hučnom vodom". Ali <code>*serbh-</code> je isti koren iz koga Šuster-Ševc izvodi i sam etnonim <em>*sьrbъ</em>. Odatle ne sledi da je Σέρβινον srpsko ime — dva izvođenja iz istog korena mogu biti potpuno nezavisna, kao <em>Sirmium</em> i <em>Sirmio</em> iz <code>*ser-</code> „teći". Sledi nešto drugo, i manje: da razlika između dva modela ovde <em>nije</em> u glasovima. Oba imena su fonetski moguća iz istog indoevropskog korena, pa spor pada na hronologiju i na sufiks, gde se i vodi.</div>' +

      '<h2>Rašani i <em>Rasna</em> — etrursko pitanje</h2>' +
      '<p>Niz <code>ras-</code> zaslužuje sopstvenu porodicu iz dva razloga koji nemaju veze jedan sa drugim. Prvi je praktičan i tiče se same građe: <strong>Zapad Srbiju vekovima ne zove Srbijom</strong>. Od kotorske povelje iz 1186. papska kancelarija piše <em>Rascia</em>, Ugari <em>Rácország</em>, Nemci <em>Raizen</em>, a habzburška uprava svoje srpske podanike vodi kao <em>Natio Rasciana</em>. Sve to izvire iz jednog jedinog mesta — tvrđave <strong>Ras</strong> kod Novog Pazara, koja je od IX do XIII veka bila središte srpske države. Ko traži samo koren <em>srb-</em>, taj gubi ceo latinski, ugarski i nemački korpus, a to je otprilike polovina zapadnih izvora o srpskoj srednjovekovnoj državi.</p>' +
      '<p>Drugi razlog je suprotan: isti niz slova stalno privlači ono što mu ne pripada. Etrurci su sami sebe nazivali <em>Rasna</em>, i odatle najraširenija tvrdnja srpske autohtonističke literature — od Volanjskog 1846, preko Bilbije 1984, do Pešića i Luković-Pjanović — da su Etrurci i Rašani jedan narod. Tvrdnja pada na tri nezavisna mesta, od kojih svako pojedinačno dostaje.</p>' +
      '<div class="callout"><strong>Prvo, <em>rasna</em> u etrurskim natpisima znači „narod".</strong> To se ne zaključuje iz sazvučja nego iz ponovljenih formula na spomenicima poznate namene: <em>meχlum rasnal</em> „zajednica naroda", <em>tular rasnal</em> „međa naroda", a naročito <em>meχlum rasneas clevsinsl</em> — „zajednica naroda grada Klusija", što se kao „Etrurija Klusija" ne može pročitati. Reč je o istom tipu samoimena kao slovensko <em>*sьrbъ</em> ili germansko <em>*swēbaz</em>: o običnoj reči za „naše ljude". <strong>Drugo, hronologija ide naopako.</strong> Etrurski natpisi prestaju sredinom I veka n.e.; ime Ras javlja se kod Prokopija u VI veku kao <em>Ἄρσα</em>, a horonim Raška tek krajem XII. Između stoji hiljadu i dvesta godina, i to na strani koja bi trebalo da bude starija. <strong>Treće, i konačno: etrurski nije indoevropski jezik.</strong> Nema indoevropsku morfologiju, zamenice ni brojeve — <em>θu, zal, ci, śa, maχ, huθ</em> za jedan do šest. Od Riksa 1998. svrstan je u tirsensku porodicu, sa retskim iz Alpa i lemnoskim iz Egeja. Rodbina Etruraca postoji i poznata je po imenu; Sloveni u njoj nisu.</div>' +
      '<p>Reti su, uzgred, najkorisniji kontrolni primer u celoj bazi. Livije prenosi predanje da su bili Etrurci koje su Gali potisnuli u Alpe — i to predanje se, jedinstveno među antičkim vestima o srodstvu naroda, <em>obistinilo</em>: retski jeste u srodstvu sa etrurskim. Razlika u odnosu na sve ostale takve priče nije u uverljivosti nego u tome što ovde postoji trista sačuvanih natpisa koji se mogu uporediti, i oni se slažu. Isto važi za genetiku: studija iz 2021. pokazala je da kod Etruraca nema traga anadolske primese, pa je Herodotova priča o seobi iz Lidije otpala — ali je pokazala i da su Etrurci genetski istovetni sa susednim Latinima, dakle da su govorili jezik koji se sa njihovim poreklom ne poklapa. Geni i jezik idu svojim putevima, i nijedno se ne sme uzeti kao dokaz za ono treće.</p>' +
      '<p>Ostaje pitanje otkud uopšte toliko imena na <code>ras-</code>. Odgovor je da ih proizvode <strong>najmanje četiri nezavisna korena</strong>, i porodica je sastavljena tako da se svaki može videti zasebno: raški kompleks; etrursko <em>rasna</em>; semitsko <em>raʾs</em> „glava, rt", koje samo na arapskim obalama daje desetine imena od Ras Šamre do Ras Tanure, a u Etiopiji vrh Ras Dašen i plemićku titulu iz koje je nastalo rastafarijanstvo; i indoevropsko <em>*ros-</em> „rosa, vlaga", odakle Rasina, istarska Raša, Ptolomejevo <em>Ῥᾶ</em> za Volgu, vedska <em>Rasā</em> i litavsko <em>rasà</em>. Kad se ta četiri sloja razdvoje, od „svetskog rasprostiranja Rašana" ne ostane ništa osim jedne tvrđave u Raškoj oblasti — koja i sama nosi ime koje su Sloveni zatekli.</p>' +

      '<h2>Pregledani izvori</h2>' +
      '<h3>Antika i kasna antika</h3><ul>' +
        '<li><strong>Klaudije Ptolomej, <em>Geographia</em> V.8.13</strong> — Σέρβοι u Azijskoj Sarmatiji, između Keraunskih gora i Volge; rukopisna tradicija nesigurna.</li>' +
        '<li><strong>Klaudije Ptolomej, <em>Geographia</em> 2.16.5</strong> — Σέρβινον u Panoniji Inferior, uz Βέρβις, Ἰού(β)ολ(λ)ον i Κέρτισσα, i na samoj Ptolomejevoj karti. Po njegovim koordinatama ne pada u Gradišku nego severnije, kod Cabune i Gradine blizu Virovitice u Hrvatskoj. Najstarija potvrda niza <em>serb-</em> na ovom prostoru i središnji dokaz kontinuitetnog modela.</li>' +
        '<li><strong>Plinije Stariji, <em>Naturalis Historia</em> VI.19</strong> — <em>Serbi</em> iznad Meotide (varijante: Serri, Sirbi).</li>' +
        '<li><strong>Itinerarium Antonini</strong> (265,6), <strong>Tabula Peutingeriana</strong> (<em>Seruitio</em>), <strong>Notitia Dignitatum</strong> (<em>Servitii</em>) i <strong>Anonymi Ravennatis Cosmographia</strong> IV.19 (<em>Serbitium</em>) — četiri zapisa iste panonske stanice; niz oblika sa <em>-b-</em> je središnji argument u sporu o tom imenu.</li>' +
        '<li><strong>Tabula Peutingeriana</strong> — pregledana u celini; <em>negativan nalaz</em>: nijedan etnonimski zapis, samo panonska stanica <em>Seruitio</em>. Dokazna vrednost ograničena: putna karta narode ne popisuje sistematski.</li>' +
        '<li><strong>Itinerarium Antonini</strong> i <strong>Notitia Dignitatum</strong> — daju i <em>Sorviodunum</em> (Britanija) i <em>Sorviodurum</em> (Recija), oba keltska.</li>' +
        '<li><strong>Herodot IV.21 i IV.110–117</strong> — Σαυρομάται iza Tanaisa; u IV.117 izričito da govore skitski, „samo ne čistim starim govorom". Osnovni tekst za tvrdnju da Herodot pominje pretke Srba — i za njenu proveru.</li>' +
        '<li><strong>Strabon, Herodot, Diodor</strong> — za jezero Sirbonis i Sardis; kod Herodota je Σιρβωνίς jedina reč koja liči na niz <em>srb-</em>.</li>' +
      '</ul>' +
      '<h3>Izvori za Venede i Ante</h3><ul>' +
        '<li><strong>Plinije Stariji, <em>NH</em> IV.97 (77. n.e.)</strong> — <em>Venedi</em> uz Vislu; najstariji pomen imena u Evropi.</li>' +
        '<li><strong>Tacit, <em>Germania</em> 46 (98)</strong> — <em>Venethi</em>; izričito kolebanje da li ih svrstati među Germane ili Sarmate.</li>' +
        '<li><strong>Ptolomej, <em>Geographia</em> III.5</strong> — Οὐενέδαι kao „najveći narod" Sarmatije, plus <em>Venedski zaliv</em> i <em>Venedske planine</em>.</li>' +
        '<li><strong>Tabula Peutingeriana</strong> — <em>pozitivan nalaz</em>: „Venadi Sarmatae" i „Venedi", na dva mesta. Ista karta ne poznaje nijedno srpsko ime.</li>' +
        '<li><strong>Jordanes, <em>Getica</em> V.34–35 (551)</strong> — trojna formula Venethi / Antes / Sclaveni; Anti „od Dnjestra do Dnjepra".</li>' +
        '<li><strong>Prokopije, <em>De Bello Gothico</em> VII.14</strong> — etnografija Anta i Sklavina, i pasus o zajedničkom starijem imenu Σπόροι. Da su obe grane nekada nosile jedno ime, tu stoji izričito i nijedan model to ne spori; sporno je samo da li je to ime bilo <em>Σέρβοι</em>, kako je Šafarik predložio ispravljajući tekst.</li>' +
        '<li><strong>Menandar Protiktor, fr. 5</strong> — antsko poslanstvo Avarima; imena Mezamir, Idarizije, Kelagast — najstariji sloj slovenske antroponimije.</li>' +
        '<li><strong>Teofilakt Simokata VIII.5 (602)</strong> — avarski pohod Apsiha; poslednji pomen Anta uopšte.</li>' +
        '<li><strong>Fredegarova hronika IV.48</strong> — <em>Sclavi cognomento Winidi</em>, Samo kao <em>rex Winidorum</em>.</li>' +
        '<li><strong>Henrik Livonski, <em>Chronicon Livoniae</em> X.14, XVI.3</strong> — baltički Vendi kod reke Vinde (Vente) i njihova seoba ka Cesisu.</li>' +
        '<li><strong>Venetski natpisi iz Estea</strong> (Pellegrini–Prosdocimi, Lejeune) — preko 300 tekstova; osnov za razgraničenje jadranskih Veneta od vislanskih Venedā.</li>' +
      '</ul>' +
      '<h3>Izvori za Sklavine</h3><ul>' +
        '<li><strong>Pseudo-Cezarije, <em>Erotapokriseis</em> 110 (oko 525–550)</strong> — Σκλάβοι; najstariji grčki pomen, stariji i od Prokopija.</li>' +
        '<li><strong>Prokopije, <em>De Bello Gothico</em> VII.14</strong> — Σκλαβηνοί; grčko umetnuto -κ- koje objašnjava sve zapadne oblike (Sclavonia, schiavo, esclave, Sklave).</li>' +
        '<li><strong>Menandar Protiktor, fr. 21 (oko 578)</strong> — odgovor kneza Davrentija avarskim izaslanicima.</li>' +
        '<li><strong>Teofilakt Simokata VI–VII</strong> — imenovani sklavinski arhonti Ardagast, Musokije, Peiragast.</li>' +
        '<li><strong>Pseudo-Mavrikijev <em>Strategikon</em> XI.4</strong> — „O Sklavima i Antima"; najbolji etnografski opis ranih Slovena.</li>' +
        '<li><strong>Teofan i Nikifor</strong> — <em>Σκλαβηνίαι</em> kao vizantijska odrednica; deportacije u Bitiniju (uz olovni pečat iz 694/695).</li>' +
        '<li><strong>Miracula Sancti Demetrii</strong> — imenovana slovenska plemena pod Solunom; <strong>DAI 50</strong> — Milinzi i Jezerci na Tajgetu.</li>' +
        '<li><strong>Ajnhard, <em>Vita Karoli</em> 15</strong>; <strong>Bavarski geograf</strong> (oko 850); <strong>Ljetopis popa Dukljanina</strong> (<em>Regnum Sclavorum</em>).</li>' +
        '<li><strong>Evanđelistar Otona III</strong> (Clm 4453) — personifikacija <em>Sclavinia</em> uz Germaniju, Galiju i Rim.</li>' +
        '<li><strong>Arapski i persijski geografi</strong> — Ibn Hordadbeh, Ibn Rusta, al-Masudi, Ibn Fadlan (922), Ibrahim ibn Jakub (965), <em>Ḥudūd al-ʿālam</em> (982): <em>Ṣaqāliba</em>.</li>' +
        '<li><strong>Verlinden, <em>L\'esclavage dans l\'Europe médiévale</em></strong> i <strong>Du Cange</strong> — za prelaz <em>sclavus</em> → „rob".</li>' +
      '</ul>' +
      '<h3>Rani srednji vek</h3><ul>' +
        '<li><strong>Fredegarova hronika IV.68 (631/632)</strong> — <em>Dervanus dux gente Surbiorum</em>. Najstariji nesporni pomen etnonima. Sve kasnije rasprave polaze odavde.</li>' +
        '<li><strong>Annales regni Francorum, a. 822</strong> — Ljudevit Posavski beži <em>ad Sorabos</em>; prvi pomen Srba na jugu.</li>' +
        '<li><strong>Konstantin VII Porfirogenit, <em>De administrando imperio</em>, gl. 29–36</strong> — Σέρβλοι, Σερβλία, Bojki, i poznata (netačna) etimologija od latinskog <em>servus</em>.</li>' +
        '<li><strong>Diedenhofenski kapitular Karla Velikog (805)</strong> — granica poznata kao <em>limes Sorabicus</em>.</li>' +
        '<li><strong>Diplome Otona I (949, 961)</strong> — <em>Ciervisti</em> (Zerbst) i <em>Zurbici</em> (Zörbig).</li>' +
        '<li><strong>Titmar Merzeburški, Teofan Ispovednik, Nikifor, akta Trulskog sabora (680/681)</strong> — za Lužicu i za Gordoservon u Bitiniji.</li>' +
      '</ul>' +
      '<h3>Srednji vek, povelje i defteri</h3><ul>' +
        '<li><strong>Osmanski <em>tapu tahrir</em> defteri</strong> — naročito <em>Oblast Brankovića, opširni katastarski popis iz 1455.</em>, popisi Prizrenskog, Vučitrnskog, Bosanskog i Vidinskog sandžaka.</li>' +
        '<li><strong>Ugarske isprave</strong> — Csánki, <em>Magyarország történelmi földrajza</em>; Suciu za Transilvaniju.</li>' +
        '<li><strong>Codex diplomaticus regni Croatiae</strong> — župa Srb 1345.</li>' +
        '<li><strong>Mletački arhivi</strong> — Srbija se dosledno piše <em>Servia</em>, što menja strategiju pretrage.</li>' +
      '</ul>' +
      '<h3>Onomastička literatura</h3><ul>' +
        '<li>Skok, <em>Etimologijski rječnik hrvatskoga ili srpskoga jezika</em>; Loma za istočnu Srbiju</li>' +
        '<li>Profous, <em>Místní jména v Čechách</em>; Hosák–Šrámek za Moravsku</li>' +
        '<li>Rymut i Rospond za Poljsku; Eichler i Hey za slovenska imena između Saale i Nise</li>' +
        '<li>Vasmer, <em>Die Slaven in Griechenland</em>; Zgusta, <em>Kleinasiatische Ortsnamen</em></li>' +
        '<li>Dauzat–Rostaing i Nègre za Francusku; Wagner i Paulis za Sardiniju; Rivet–Smith za rimsku Britaniju</li>' +
        '<li>Sciaretta, <em>Toponymy — Ancient Toponymy: Pannonia</em>, i Veljković–Ilić-Pisum u <em>Keria</em> 24/1 (2022), 145–155, za Σέρβινον; dve suprotne ocene istog imena</li>' +
        '<li>Relja Novaković, <em>Odakle su Sloveni došli na Balkan</em> i <em>Srbi i njihovi preci</em>; Luković-Pjanović, Pešić, Deretić — kao <em>imenovani</em> zastupnici kontinuitetnog modela, sa naznakom šta u njihovim navodima jeste izvor a šta je zaključak</li>' +
        '<li>Arheogenetika: studije Rajhove laboratorije i Instituta Maks Plank o balkanskom neolitu i mezolitu, radovi o đerdapskim nalazištima i o rimskim ostacima iz Viminacijuma; za dinarsku granu I2a radovi o dataciji CTS10228</li>' +
      '</ul>' +

      '<h2>Kako je ocenjivana veza sa etnonimom</h2>' +
      '<p>Svaki unos je svrstan u jednu od pet klasa, prema tome šta izvori i glasovni zakoni dopuštaju — ne prema tome šta zvuči slično. Klase su iste za oba modela; razlikuje se ono što se u njih svrstava, pa ' + divergent.length + ' naziva nosi <strong>dve oznake</strong>, uvedene sa <em>mig.</em> i <em>kont.</em> Gde je oznaka jedna, oba modela naziv čitaju isto.</p><ul>' +
        '<li><strong style="color:#2ecc71">Potvrđena veza</strong> — ime je izvedeno iz etnonima <em>Srb / Sorb</em>, sa dokumentovanom tvorbom i istorijskim kontekstom (Zerbst, Srbljani, Srpci, Nova Srbija).</li>' +
        '<li><strong style="color:#3ba7f0">Verovatna veza</strong> — tvorba upućuje na etnonim, obično preko ličnog imena <em>Srb / Sarb / Sârbu</em>, ali neposredan dokaz izostaje (poljska Sarbia, češke Srbice u Pošumavlju).</li>' +
        '<li><strong style="color:#e6b422">Sporno</strong> — nauka je podeljena i obe strane imaju ozbiljne argumente (grčka Servia, Ptolomejevi Serboi, rumunska Sârbi). Tu po pravilu završava i najveći deo onoga što kontinuitetni model podiže sa oznake „nepovezano": pretpostavka sama ne stvara potvrdu, pa ime bez sopstvenog svedočanstva ne može preko „spornog" (Serdica, Sardeati, stanica na Savi). „Verovatna veza" mu se priznaje samo tamo gde postoji zapis u obliku koji se traži — Ptolomejev Σέρβινον, Plinijevi Serbi — a „potvrđena" ne pripada nijednom antičkom unosu ni po jednom modelu.</li>' +
        '<li><strong style="color:#e0574f">Nepovezano</strong> — etimologija je poznata i vodi drugom korenu; sličnost je slučajna (Sardis, Sardinija, Sorbiodunum, Serbal, Sarbaz, Srebrenica).</li>' +
        '<li><strong style="color:' + META.links.literary.color + '">Arhaizirajući egzonim</strong> — ime jeste svesno primenjeno na dati narod, ali kao <em>književna ili kancelarijska konvencija</em>, bez ikakve tvrdnje o poreklu (Τριβαλλοί za Srbe, Μυσοί za Bugare, Natio Illyrica u habzburškim diplomama). Ova klasa je uvedena zato što je za takve slučajeve i „potvrđena veza" i „nepovezano" podjednako pogrešno: prvo bi im pripisalo etničku sadržinu koju nemaju, drugo bi zanemarilo da su vekovima bila zvanično ime jednog naroda.</li>' +
      '</ul>' +

      '<h2>Sistematske greške koje ovaj katalog izbegava</h2><ol>' +
        '<li><strong>Pretraga po slovima umesto po etimologiji.</strong> Niz <code>s-r-b</code> nastaje nezavisno u najmanje šest jezičkih porodica. Sam po sebi ne znači ništa.</li>' +
        '<li><strong>Zanemarivanje egzonima.</strong> Srbi se u izvorima kriju i pod <em>Wenden</em>, <em>Rác</em>, <em>Rasciani</em>, <em>Servia</em>, <em>Sırp</em>. Pretraga samo po „srb" propušta većinu građe.</li>' +
        '<li><strong>Mešanje slojeva.</strong> Srbinje (1994) i Zerbst (949) nisu iste vrste dokaza, iako oba sadrže etnonim.</li>' +
        '<li><strong>Obrnuta logika gustine.</strong> Etnonimski toponimi nastaju tamo gde je grupa <em>manjina</em>, radi razlikovanja. Zato ih u samoj Lužici i centralnoj Srbiji ima malo, a na granicama mnogo. Karta „srpskih" imena nije karta srpske naseljenosti — u velikoj meri je njena negativna slika.</li>' +
        '<li><strong>Brkanje etnonima sa ličnim imenom istog korena.</strong> Najmasovniji izvor grešaka u bazi. Praslovensko <em>*slava</em> gradi dvočlana lična imena (Vratislav, Braslav, Slavek), a iz njih hiljade toponima — Wrocław, Bratislava, Slavkov, Sławno. Nijedan nije etnonimski, iako svi sadrže niz <code>slav</code>; odnos je oko sto prema jedan u korist antroponimskih.</li>' +
        '<li><strong>Zanemarivanje smera izvođenja.</strong> Porfirogenit izvodi Srbe iz latinskog <em>servus</em> „rob" — netačno. Latinsko <em>sclavus</em> „Sloven" zaista je dalo <em>slave</em>, <em>esclave</em>, <em>schiavo</em> „rob" — tačno. Isti odnos dve reči može biti tačan u jednom smeru i lažan u drugom; razlikuje ih samo hronologija potvrda, nikako sličnost oblika.</li>' +
        '<li><strong>Semantička paralela umesto glasovnog zakona.</strong> Zaključivanje o srodstvu imena iz podudarnog <em>značenja</em>. Germansko <em>Suebi</em> („svoji"), slovensko <em>Srbi</em> („rod, saveznici"), <em>Alamanni</em> („svi ljudi") i <em>Venedi</em> („srodnici") znače praktično isto, jer je „mi, naši" najobičniji način na koji se narod imenuje — pa podudarnost značenja ne kazuje ništa. Odlučuju glasovi, i oni su nemilosrdni: <em>*swēb-</em> nema <em>r</em> koje je u <em>*sьrbъ</em> deo korena. Isti test obara i izjednačenje sa <em>*sębrъ</em> („sebar"), koje semantički pristaje savršeno, ali ga nosno <em>ę</em> odvaja. Pravilo je jednostavno: značenje sme da <em>podrži</em> etimologiju, nikada da je zameni.</li>' +
        '<li><strong>Arhaizirajuća zamka.</strong> Čitanje književne konvencije kao etnografskog podatka. Kada Halkokondil Srbe zove <em>Τριβαλλοί</em>, Ana Komnina Bugare <em>Μυσοί</em>, a Leopold I Srbe <em>Natio Illyrica</em>, nijedan od njih ne tvrdi ništa o poreklu — svi troje koriste zatečeni registar svoje sredine. Zamka je utoliko opasnija što ta imena <em>jesu</em> autentična i <em>jesu</em> se odnosila na dati narod, pa deluju kao dokaz. Provera je jednostavna i uvek ista: ako isti pisac na drugom mestu koristi i savremeno ime, reč je o arhaizmu. Zato ova baza takve slučajeve drži u posebnoj porodici (ARH) i pod posebnom oznakom, odvojeno od stvarnih naroda iz kojih su imena pozajmljena (PAL).</li>' +
        '<li><strong>Spisak sazvučja umesto jedne etimologije.</strong> Najčešći oblik u kome se tvrdnja iznosi nije jedno ime nego <em>spisak</em>: desetine imena na <code>ras-</code> od Etiopije do Litvanije, ili na <code>srb-</code> od Sahare do Sibira, poređanih tako da sam njihov broj deluje kao dokaz. Zamka je u tome što se argument ovde ponaša suprotno od svakog drugog: <strong>što je spisak duži, to je slabiji</strong>, jer svaka nova stavka mora imati sopstveno objašnjenje, a čim ga dobije, ispada iz spiska. Ras Dašen je amharski „vrh", Ras Šamra arapski „rt", Rasos litavska „rosa", Râșnov nemački Rosenau, Razgrad od Hrazgrad. Kada se svaka stavka proveri pojedinačno, od spiska po pravilu ostane pregršt imena, i tek nad njima rasprava može da počne. Zato ova baza svaki lažni pogodak <em>uvršćuje</em> umesto da ga prećuti — jedini način da se spisak obori jeste da se prođe do kraja.</li>' +
        '<li><strong>Konjektura umesto zapisa.</strong> Kad se tvrdnja oslanja na <em>ispravku</em> teksta a ne na tekst, teret dokazivanja se prenosi, i to se lako izgubi iz vida. Dva primera u ovoj bazi su ogledalna, pa se dobro vide jedan uz drugi. Šafarikovo čitanje Prokopijevih <em>Σπόροι</em> kao iskvarenog <em>Σέρβοι</em> ide u korist kontinuitetnog modela, ali svi rukopisi imaju Σπόροι, a Prokopije u sledećoj rečenici sam objašnjava reč (žive <em>σποράδην</em>, rasuto). Oberlinova konjektura <em>Cherusci</em> u Vibijevom Sekvesteru ide u korist migracionističkog, a njen jedini oslonac je pretpostavka da prepisivač nije mogao znati ime koje je zapisao. Pravilo je isto za oba: emendacija je legitiman filološki postupak i sme se predložiti, ali u <em>sledećem</em> koraku ne sme biti citirana kao zapis. Zato takvi unosi ovde nose oznaku „sporno" i po jednom i po drugom modelu — ispravka teksta ne stvara potvrdu.</li>' +
        '<li><strong>Prvi pomen umesto starosti imena, i tišina umesto dokaza.</strong> Ova greška je simetrična svima gornjima i pravi je onaj koji migracionistički model brani bez opreza. Iz toga što je <em>Surbi</em> prvi put zapisano 631. ne sledi da je ime tada nastalo, nego samo da je tada prvi put zapisano — a pisani izvori za Podunavlje pre VII veka su retki, posredni i pisani sa strane. Odsustvo pomena je slab dokaz uvek kada je i sam korpus izvora slab. Zato negativni nalazi u ovoj bazi stoje kao <em>negativni nalazi</em>, sa naznakom šta bi ih oborilo, a ne kao dokaz nepostojanja. Ista strogost koja od kontinuitetnog modela traži potvrdu traži i od migracionističkog da tišinu ne čita kao svedočenje.</li>' +
      '</ol>' +

      '<h2>Ograničenja</h2>' +
      '<p>Baza ne presuđuje između dva modela i ne treba je citirati kao da presuđuje. Dve ocene uz naziv nisu „tačna i netačna" nego dve dosledno izvedene posledice dve pretpostavke. Migracionistički model je i dalje većinsko stanovište struke; kontinuitetni je manjinski, sa jakim mestima i sa jednim slabim koje se ovde ne prećutkuje. Ko iz baze izvodi zaključak, mora da izabere pretpostavku i to kaže.</p>' +
      '<p>Koordinate za antičke i neubicirane lokalitete (Gordoservon, Ptolomejevi Serboi, Bela Srbija) predstavljaju najprihvaćeniju naučnu pretpostavku, a ne merenje — takvi unosi nose oznaku niske pouzdanosti, koja se odnosi na lokaciju i identifikaciju, ne na etimologiju. Mikrotoponimi iz katastara i deftera navedeni su reprezentativnim tačkama, jer ih ima previše za pojedinačno kartiranje. Svaki unos pre naučne upotrebe treba proveriti u navedenoj primarnoj literaturi.</p>';
  }

  /* ============================ IZVOZ ============================ */

  function download(name, text, mime) {
    var b = new Blob(['\ufeff' + text], { type: mime + ';charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  $('#exp-csv').addEventListener('click', function () {
    // `linkAuto` se u izvozu razrešava, a ne prazni: korisnik tabele nema
    // pravilo o podrazumevanoj vrednosti, pa mu se daje ocena za svaki red.
    var cols = ['id', 'name', 'local', 'modern', 'family', 'type', 'root', 'group', 'cat', 'country', 'region',
                'lat', 'lon', 'attested', 'period', 'link', 'linkAuto', 'conf', 'etym', 'etymAuto', 'src'];
    var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
    var csv = cols.join(';') + '\n' + state.filtered.map(function (p) {
      return cols.map(function (c) {
        if (c === 'src') return q(p.src.join(' | '));
        if (c === 'linkAuto') return q(linkAutoOf(p));
        return q(p[c]);
      }).join(';');
    }).join('\n');
    download('srb-onomasticon.csv', csv, 'text/csv');
  });

  $('#exp-json').addEventListener('click', function () {
    download('srb-onomasticon.json', JSON.stringify(state.filtered, null, 2), 'application/json');
  });

  $('#exp-geojson').addEventListener('click', function () {
    var gj = {
      type: 'FeatureCollection',
      features: state.filtered.map(function (p) {
        var props = {}; Object.keys(p).forEach(function (k) { if (k !== 'lat' && k !== 'lon') props[k] = p[k]; });
        props.linkAuto = linkAutoOf(p);
        return { type: 'Feature', geometry: { type: 'Point', coordinates: [p.lon, p.lat] }, properties: props };
      })
    };
    download('srb-onomasticon.geojson', JSON.stringify(gj, null, 2), 'application/geo+json');
  });

  /* ============================ VIEW SWITCH ============================ */

  var tabs = { '#tab-map': '#view-map', '#tab-table': '#view-table', '#tab-about': '#view-about' };
  Object.keys(tabs).forEach(function (t) {
    $(t).addEventListener('click', function () {
      Object.keys(tabs).forEach(function (x) {
        $(x).classList.toggle('active', x === t);
        $(tabs[x]).classList.toggle('active', x === t);
      });
      if (t === '#tab-map') setTimeout(function () { map.invalidateSize(); }, 30);
      zatvoriFioku();
    });
  });

  /* ======================= FIOKA I LEGENDA (uži ekrani) ======================= */

  var uzak = window.matchMedia('(max-width: 900px)');
  var telefon = window.matchMedia('(max-width: 700px)');

  function otvoriFioku() {
    $('#sidebar').classList.add('open');
    $('#scrim').hidden = false;
    $('#drawer-open').setAttribute('aria-expanded', 'true');
    $('#drawer-close').focus();
  }
  function zatvoriFioku(vratiFokus) {
    if (!$('#sidebar').classList.contains('open')) return;
    $('#sidebar').classList.remove('open');
    $('#scrim').hidden = true;
    $('#drawer-open').setAttribute('aria-expanded', 'false');
    if (vratiFokus) $('#drawer-open').focus();
  }

  $('#drawer-open').addEventListener('click', otvoriFioku);
  $('#drawer-close').addEventListener('click', function () { zatvoriFioku(true); });
  $('#drawer-apply').addEventListener('click', function () { zatvoriFioku(true); });
  $('#scrim').addEventListener('click', function () { zatvoriFioku(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zatvoriFioku(true); });

  // Kad se prozor proširi, bočna traka opet postaje stalna kolona; zaostalo
  // stanje „otvoreno" bi tada ostavilo zastor preko celog sadržaja.
  uzak.addEventListener('change', function (e) { if (!e.matches) zatvoriFioku(); });

  var legToggle = $('#legend-toggle');
  legToggle.addEventListener('click', function () {
    if (!telefon.matches) return;
    legToggle.setAttribute('aria-expanded',
      legToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  });
  function legendaPremaSirini() {
    legToggle.setAttribute('aria-expanded', telefon.matches ? 'false' : 'true');
  }
  telefon.addEventListener('change', legendaPremaSirini);
  legendaPremaSirini();

  /* ============================ INIT ============================ */

  function renderLegend() {
    var byFam = state.colorMode === 'family';
    var src = byFam ? META.families : META.links;
    $('#legend-title').textContent = byFam
      ? 'Legenda — porodica etnonima'
      : state.colorMode === 'linkauto'
        ? 'Legenda — veza po kontinuitetnom modelu'
        : 'Legenda — veza sa etnonimom (migracionistički model)';
    // Redosled mora pratiti isti ključ kao filteri i tabele — `order` za
    // porodice, `rank` za vrednosti veze — a ne redosled pisanja u core.js.
    var keys = byFam ? FAM_KEYS : Object.keys(src).sort(function (a, b) {
      return src[a].rank - src[b].rank;
    });
    $('#legend-list').innerHTML = keys.map(function (k) {
      return '<li><span class="dot" style="background:' + src[k].color + '"></span>' +
        src[k].label + '</li>';
    }).join('') + (byFam
      ? '<li><span class="dot" style="background:transparent;border:2px solid var(--fg-dim)"></span>šupalj marker = homonimija po oba modela</li>'
      : '');
    $('#legend-note').textContent = byFam
      ? 'Oblik ikone označava tip objekta. Pređite mišem preko markera za brzi pregled, kliknite za punu analizu.'
      : state.colorMode === 'linkauto'
        ? 'Isti nazivi, ocenjeni po kontinuitetnom modelu. Uporedite sa režimom „po vezi": razlika su unosi oko kojih se dva modela ne slažu.'
        : 'Boja prikazuje da li ime potiče od etnonima po većinskom stanovištu struke. Oblik ikone označava tip objekta.';
  }

  // setIcon ne dopire do markera koji su trenutno sakriveni unutar klastera,
  // pa posle izmene ikona klaster mora da se ponovo izgradi.
  function refreshIcons() {
    ALL.forEach(function (p) {
      markerIndex[p.id].setIcon(L.divIcon({
        className: '', html: pinHtml(p), iconSize: [15, 15], iconAnchor: [7, 7]
      }));
    });
    cluster.clearLayers();
    cluster.addLayers(state.filtered.map(function (p) { return markerIndex[p.id]; }));
  }

  $('#colormode').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-mode]');
    if (!b || b.dataset.mode === state.colorMode) return;
    state.colorMode = b.dataset.mode;
    $('#colormode').querySelectorAll('button').forEach(function (x) {
      x.classList.toggle('active', x === b);
    });
    refreshIcons();
    renderLegend();
  });

  renderLegend();
  renderAbout();
  apply();

  console.log('SRB-ONOMASTICON: ' + ALL.length + ' unosa učitano.');
})();
