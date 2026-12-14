/*
 * map-gl.js — small MapLibre GL wrapper shared by vinca.do.rs and srb.do.rs.
 * The same file is copied into both repos (no shared build). Keep the copies
 * identical: fix here, then copy to the other repo.
 *
 *   var m = MapGL.create({ container, center, zoom, minZoom, basemap,
 *                          sets: [{ id, cluster, tooltip, onClick, stackLabel }],
 *                          text: { stack(n), relief, … } });
 *   m.ensure();            // loads MapLibre (lazily) and builds the map
 *   m.setPoints(setId, features);   // GeoJSON Point features, see below
 *   m.setVisible(setId, bool);
 *   m.setBasemap(key); m.setHillshade(bool); m.setLabelLang(code); m.resize();
 *
 * On Save-Data or a 2g/3g connection a vector default starts as the OSM raster
 * (m.lightStart is then true); pass lightOnSlow: false to turn that off.
 *
 * Feature properties the module reads:
 *   id      unique id passed back to onClick / tooltip
 *   shape   circle | triangle | diamond | halfdisc | star | square | dashed |
 *           dashedsq | museum | museum-active
 *   color   CSS hex colour
 *   hollow  true → outline only
 *   size    icon size in CSS px (default 15)
 *   opacity 0–1 (default 1)
 *
 * Everything is free: MapLibre from a CDN, OpenFreeMap vector tiles (no key),
 * AWS Terrain Tiles for hillshade, OpenStreetMap / OpenTopoMap raster tiles.
 * No cookies are set by any of them.
 */
(function () {
  'use strict';

  var MAPLIBRE_VERSION = '5.24.2';
  var LIB_URLS = [
    'https://unpkg.com/maplibre-gl@' + MAPLIBRE_VERSION + '/dist/',
    'https://cdn.jsdelivr.net/npm/maplibre-gl@' + MAPLIBRE_VERSION + '/dist/'
  ];
  var OFM_GLYPHS = 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf';

  var OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
  var TOPO_ATTR = 'Map data: ' + OSM_ATTR + ', SRTM | Map style: &copy; ' +
    '<a href="https://opentopomap.org" target="_blank" rel="noopener">OpenTopoMap</a> ' +
    '(<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC-BY-SA</a>)';
  var DEM_ATTR = 'Hillshade: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" ' +
    'target="_blank" rel="noopener">Mapzen Terrain Tiles</a> (AWS Open Data)';

  function rasterStyle(tiles, attribution, maxzoom, bg) {
    return {
      version: 8,
      glyphs: OFM_GLYPHS,
      metadata: { 'historic:dark': false },
      sources: { raster: { type: 'raster', tiles: tiles, tileSize: 256, maxzoom: maxzoom, attribution: attribution } },
      layers: [
        { id: 'background', type: 'background', paint: { 'background-color': bg } },
        { id: 'raster', type: 'raster', source: 'raster' }
      ]
    };
  }

  /* Basemaps. `vector: true` means OpenFreeMap tiles: those get the raster
     fallback if they fail. `stylesBase` (option) is prefixed to local files. */
  var BASEMAPS = {
    'dark-historic': { local: 'dark-historic.json', vector: true, dark: true },
    'light-historic': { local: 'light-historic.json', vector: true, dark: false },
    liberty: { url: 'https://tiles.openfreemap.org/styles/liberty', vector: true, dark: false },
    positron: { url: 'https://tiles.openfreemap.org/styles/positron', vector: true, dark: false },
    dark: { url: 'https://tiles.openfreemap.org/styles/dark', vector: true, dark: true },
    topo: { style: function () {
      return rasterStyle(['a', 'b', 'c'].map(function (s) {
        return 'https://' + s + '.tile.opentopomap.org/{z}/{x}/{y}.png';
      }), TOPO_ATTR, 17, '#f2efe9');
    }, dark: false },
    osm: { style: function () {
      return rasterStyle(['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], OSM_ATTR, 19, '#f2efe9');
    }, dark: false }
  };
  var FALLBACK = 'osm';

  /* ------------------------------------------------------------------ */
  /* Library loading                                                     */

  var libPromise = null;
  function loadLib() {
    if (window.maplibregl) return Promise.resolve(window.maplibregl);
    if (libPromise) return libPromise;
    function tryBase(i) {
      if (i >= LIB_URLS.length) return Promise.reject(new Error('MapLibre GL could not be loaded'));
      var base = LIB_URLS[i];
      return new Promise(function (resolve, reject) {
        var css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = base + 'maplibre-gl.css';
        document.head.appendChild(css);
        var s = document.createElement('script');
        s.src = base + 'maplibre-gl.js';
        s.async = true;
        s.onload = function () { window.maplibregl ? resolve(window.maplibregl) : reject(new Error('no maplibregl')); };
        s.onerror = function () { css.remove(); s.remove(); reject(new Error('load failed: ' + base)); };
        document.head.appendChild(s);
      }).catch(function () { return tryBase(i + 1); });
    }
    libPromise = tryBase(0);
    return libPromise;
  }

  /* ------------------------------------------------------------------ */
  /* Icons: drawn on a canvas on demand (styleimagemissing).             */

  var DPR = 2;

  function iconName(p) {
    return 'pin|' + (p.shape || 'circle') + '|' + (p.color || '#c9a227') + '|' +
      (p.hollow ? 1 : 0) + '|' + (p.size || 15);
  }
  var ICON_EXPR = ['concat', 'pin|',
    ['coalesce', ['get', 'shape'], 'circle'], '|',
    ['coalesce', ['get', 'color'], '#c9a227'], '|',
    ['case', ['to-boolean', ['get', 'hollow']], 1, 0], '|',
    ['coalesce', ['get', 'size'], 15]];

  function shapePath(ctx, shape, x, y, w) {
    var r = w / 2, cx = x + r, cy = y + r, i;
    ctx.beginPath();
    switch (shape) {
      case 'triangle':
        ctx.moveTo(cx, y); ctx.lineTo(x + w, y + w); ctx.lineTo(x, y + w); ctx.closePath(); break;
      case 'diamond':
        ctx.moveTo(cx, y); ctx.lineTo(x + w, cy); ctx.lineTo(cx, y + w); ctx.lineTo(x, cy); ctx.closePath(); break;
      case 'halfdisc':
        ctx.moveTo(x, y); ctx.lineTo(cx, y); ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x, y + w); ctx.closePath(); break;
      case 'star':
        for (i = 0; i < 10; i++) {
          var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
          ctx[i ? 'lineTo' : 'moveTo'](cx + rr * Math.cos(a), cy + rr * Math.sin(a));
        }
        ctx.closePath(); break;
      case 'square': case 'dashedsq': case 'museum': case 'museum-active':
        var rad = Math.min(3, w / 6);
        ctx.moveTo(x + rad, y); ctx.arcTo(x + w, y, x + w, y + w, rad); ctx.arcTo(x + w, y + w, x, y + w, rad);
        ctx.arcTo(x, y + w, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath(); break;
      default:
        ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.closePath();
    }
  }

  function drawIcon(name) {
    var parts = name.split('|');
    var shape = parts[1], color = parts[2], hollow = parts[3] === '1', size = +parts[4] || 15;
    var pad = 4;                                  // room for the dark ring / shadow
    var W = size + pad * 2;
    var c = document.createElement('canvas');
    c.width = c.height = W * DPR;
    var ctx = c.getContext('2d');
    ctx.scale(DPR, DPR);
    var x = pad, y = pad, w = size;
    var museum = shape === 'museum' || shape === 'museum-active';
    var thin = shape === 'triangle' || shape === 'star';     // CSS clip-path shapes: thin outline

    // drop shadow + dark ring, as in the old CSS box-shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 4; ctx.shadowOffsetY = 1;
    shapePath(ctx, shape, x, y, w);
    ctx.lineWidth = museum ? 2 : (thin ? 1.5 : 3.5);
    ctx.strokeStyle = 'rgba(0,0,0,.6)';
    ctx.stroke();
    ctx.restore();

    shapePath(ctx, shape, x, y, w);
    if (museum) {
      ctx.fillStyle = color; ctx.fill();
      ctx.lineWidth = shape === 'museum-active' ? 2.5 : 2;
      ctx.strokeStyle = shape === 'museum-active' ? '#ffffff' : 'rgba(18,21,27,.92)';
      ctx.stroke();
    } else if (hollow) {
      if (thin) { ctx.fillStyle = color + '40'; ctx.fill(); }
      ctx.lineWidth = thin ? 2 : 3;
      ctx.strokeStyle = color;
      ctx.stroke();
    } else {
      ctx.fillStyle = color; ctx.fill();
      ctx.lineWidth = thin ? 1 : 2;
      ctx.strokeStyle = thin ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.82)';
      if (shape === 'dashed' || shape === 'dashedsq') ctx.setLineDash([2.5, 2]);
      ctx.stroke();
    }
    var img = ctx.getImageData(0, 0, c.width, c.height);
    return { width: c.width, height: c.height, data: new Uint8Array(img.data.buffer) };
  }

  /* The browser says data is expensive or slow (Save-Data, or an effective
     connection type of 2g/3g; Network Information API, Chromium only). Vector
     tiles cost ~1–2 MB for the first view, the OSM raster a few hundred KB, so
     such visitors start on the raster and can still pick any basemap. */
  function slowConnection() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!c) return false;
    return !!c.saveData || /^(slow-2g|2g|3g)$/.test(c.effectiveType || '');
  }

  /* ------------------------------------------------------------------ */

  function create(opts) {
    opts = opts || {};
    var sets = opts.sets || [];
    var text = opts.text || {};
    var state = {
      basemap: BASEMAPS[opts.basemap] ? opts.basemap : 'dark-historic',
      hillshade: !!opts.hillshade,
      labelLang: opts.labelLang || null,
      data: {},          // setId → FeatureCollection
      visible: {},       // setId → bool
      fellBack: false,
      chosen: false,     // basemap set through setBasemap before the build
      lightStart: false  // started on the raster because of a slow connection
    };
    sets.forEach(function (s) {
      state.data[s.id] = { type: 'FeatureCollection', features: [] };
      state.visible[s.id] = s.visible !== false;
    });

    var map = null, ml = null, loading = null;
    var hoverPopup = null, listPopup = null, hoverKey = null;
    var fallbackTimer = null, vectorOk = false;
    var canHover = window.matchMedia ? window.matchMedia('(hover: hover)').matches : true;
    var listeners = { basemap: [] };

    function emit(ev, arg) { (listeners[ev] || []).forEach(function (fn) { try { fn(arg); } catch (e) { console.error(e); } }); }

    function styleFor(key) {
      var b = BASEMAPS[key];
      if (b.local) return (opts.stylesBase || 'styles/') + b.local;
      if (b.url) return b.url;
      return b.style();
    }

    function pointLayerIds() {
      return sets.map(function (s) { return s.id + '-points'; });
    }

    /* Our sources and layers are re-added after every style change. */
    function installOverlays() {
      if (!map) return;
      var dark = !!(BASEMAPS[state.basemap] && BASEMAPS[state.basemap].dark);
      installHillshade(dark);
      sets.forEach(function (s) {
        var src = 'set-' + s.id;
        if (map.getSource(src)) return;
        var srcDef = { type: 'geojson', data: state.data[s.id], promoteId: 'id' };
        if (s.cluster) {
          srcDef.cluster = true;
          srcDef.clusterRadius = s.clusterRadius || 40;
          srcDef.clusterMaxZoom = s.clusterMaxZoom == null ? 8 : s.clusterMaxZoom;
        }
        map.addSource(src, srcDef);
        var vis = state.visible[s.id] ? 'visible' : 'none';
        if (s.cluster) {
          map.addLayer({
            id: s.id + '-clusters', type: 'circle', source: src, filter: ['has', 'point_count'],
            layout: { visibility: vis },
            paint: {
              'circle-color': 'rgba(201,162,39,.9)',
              'circle-radius': ['step', ['get', 'point_count'], 14, 10, 17, 50, 21, 150, 25],
              'circle-stroke-width': ['step', ['get', 'point_count'], 5, 10, 6, 50, 7],
              'circle-stroke-color': 'rgba(201,162,39,.25)'
            }
          });
          map.addLayer({
            id: s.id + '-count', type: 'symbol', source: src, filter: ['has', 'point_count'],
            layout: {
              visibility: vis,
              'text-field': ['get', 'point_count_abbreviated'],
              'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-allow-overlap': true
            },
            paint: { 'text-color': '#12151b' }
          });
        }
        map.addLayer({
          id: s.id + '-points', type: 'symbol', source: src,
          filter: s.cluster ? ['!', ['has', 'point_count']] : ['boolean', true],
          layout: {
            visibility: vis,
            'icon-image': ICON_EXPR,
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
            // bigger icons on top
            'symbol-sort-key': ['-', 0, ['coalesce', ['get', 'size'], 15]]
          },
          paint: { 'icon-opacity': ['coalesce', ['get', 'opacity'], 1] }
        });
      });
      applyLabelLang();
    }

    function firstSymbolLayer() {
      var layers = map.getStyle().layers || [];
      for (var i = 0; i < layers.length; i++) if (layers[i].type === 'symbol') return layers[i].id;
      return undefined;
    }

    function installHillshade(dark) {
      if (!map.getSource('terrain-dem')) {
        map.addSource('terrain-dem', {
          type: 'raster-dem', encoding: 'terrarium', tileSize: 256, maxzoom: 12,
          tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
          attribution: DEM_ATTR
        });
      }
      if (map.getLayer('hillshade')) map.removeLayer('hillshade');
      var before = map.getLayer('water') ? 'water' : firstSymbolLayer();
      map.addLayer({
        id: 'hillshade', type: 'hillshade', source: 'terrain-dem',
        layout: { visibility: state.hillshade ? 'visible' : 'none' },
        paint: dark
          ? { 'hillshade-exaggeration': 0.45, 'hillshade-shadow-color': '#000000',
              'hillshade-highlight-color': 'rgba(255,255,255,.18)', 'hillshade-accent-color': '#000000' }
          : { 'hillshade-exaggeration': 0.4, 'hillshade-shadow-color': '#4b3d2c',
              'hillshade-highlight-color': 'rgba(255,255,255,.5)', 'hillshade-accent-color': '#4b3d2c' }
      }, before);
    }

    /* Label language on vector styles. Our historic styles mark label layers
       with metadata "historic:label"; OpenFreeMap's own styles are left as
       they are (bilingual Latin + local script). */
    function labelExpr(code) {
      var keys = [];
      if (code === 'sr-cyr' || code === 'cyr') keys = ['name:sr', 'name:nonlatin', 'name:latin'];
      else if (code === 'sr-lat' || code === 'lat') keys = ['name:sr-Latn', 'name:latin'];
      else if (code) keys = ['name:' + code, 'name:latin'];
      else keys = ['name:latin'];
      var expr = ['coalesce'];
      keys.forEach(function (k) { expr.push(['get', k]); });
      expr.push(['get', 'name']);
      return expr;
    }
    function applyLabelLang() {
      if (!map || !state.labelLang) return;
      var expr = labelExpr(state.labelLang);
      (map.getStyle().layers || []).forEach(function (l) {
        if (!l.metadata || !l.metadata['historic:label']) return;
        var field = expr;
        if (l.metadata['historic:peak']) {
          field = ['concat', '▲ ', expr, ['case', ['has', 'ele'], ['concat', '\n', ['to-string', ['get', 'ele']], ' m'], '']];
        }
        map.setLayoutProperty(l.id, 'text-field', field);
      });
    }

    /* ---- basemap with automatic raster fallback ---- */

    function clearFallbackWatch() {
      if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
      document.removeEventListener('visibilitychange', onVisible);
    }
    /* No vector tile within 12 s of a visible, drawing page → the service is
       unreachable. A hidden tab (or a page whose frames are paused) does not
       load tiles, so that time does not count: the watch starts again. */
    function onVisible() {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onVisible);
      armFallbackWatch();
    }
    function armFallbackWatch() {
      clearFallbackWatch();
      fallbackTimer = setTimeout(function () {
        fallbackTimer = null;
        if (vectorOk) return;
        if (document.hidden) { document.addEventListener('visibilitychange', onVisible); return; }
        // Only a page that is drawing frames can be judged: wait one frame.
        var drawn = false;
        requestAnimationFrame(function () { drawn = true; });
        fallbackTimer = setTimeout(function () {
          fallbackTimer = null;
          if (vectorOk) return;
          if (!drawn) { armFallbackWatch(); return; }
          fallBack('timeout');
        }, 1000);
      }, 12000);
    }
    function fallBack(reason) {
      clearFallbackWatch();
      if (state.basemap === FALLBACK) return;
      console.warn('map-gl: vector basemap failed (' + reason + '), using raster fallback');
      state.fellBack = true;
      applyStyle(FALLBACK);
      emit('basemap', { key: FALLBACK, fallback: true });
    }
    function applyStyle(key) {
      state.basemap = key;
      vectorOk = false;
      clearFallbackWatch();
      var b = BASEMAPS[key];
      if (b.vector) armFallbackWatch();
      map.setStyle(styleFor(key), { diff: false });
    }

    function onError(e) {
      var b = BASEMAPS[state.basemap];
      if (!b || !b.vector || vectorOk) return;
      var err = e && e.error;
      var msg = err && (err.message || String(err));
      if (err && err.name === 'AbortError') return; // a request cancelled by a style switch
      // Only the vector service counts: a failed hillshade, relief or point
      // source must not switch the basemap. Errors without a source are the
      // style JSON (or its sprite/glyphs) failing before any tile arrived.
      if (e.sourceId && e.sourceId !== 'openmaptiles') return;
      fallBack(msg || 'error');
    }

    /* ---- interaction ---- */

    function featureKey(f) { return f.layer.id + ':' + f.properties.id; }
    function setOf(layerId) {
      for (var i = 0; i < sets.length; i++) if (layerId.indexOf(sets[i].id + '-') === 0) return sets[i];
      return null;
    }

    function hitBox(pt, touch) {
      var r = touch ? 10 : 3;
      return [[pt.x - r, pt.y - r], [pt.x + r, pt.y + r]];
    }

    /* Features under the pointer, topmost set first, unique by set+id. */
    function pointsAt(pt, touch) {
      var ids = pointLayerIds().filter(function (id) { return map.getLayer(id); }).reverse();
      if (!ids.length) return [];
      var fs = map.queryRenderedFeatures(hitBox(pt, touch), { layers: ids });
      var seen = {}, out = [];
      fs.forEach(function (f) {
        var k = featureKey(f);
        if (seen[k]) return;
        seen[k] = 1; out.push(f);
      });
      // keep only the topmost set when sets overlap (sites above museums)
      if (out.length) {
        var top = out[0].layer.id;
        out = out.filter(function (f) { return f.layer.id === top; });
      }
      return out;
    }

    function hideHover() {
      hoverKey = null;
      if (hoverPopup) hoverPopup.remove();
      map.getCanvas().style.cursor = '';
    }

    function onMove(e) {
      var fs = pointsAt(e.point, false);
      var clusters = clusterLayerIds();
      var onCluster = !fs.length && clusters.length &&
        map.queryRenderedFeatures(hitBox(e.point, false), { layers: clusters }).length;
      map.getCanvas().style.cursor = (fs.length || onCluster) ? 'pointer' : '';
      if (!canHover) return;
      if (!fs.length) { if (hoverKey) hideHover(); return; }
      var f = fs[0];
      var key = featureKey(f) + '#' + fs.length;
      if (key === hoverKey) return;
      hoverKey = key;
      var s = setOf(f.layer.id);
      if (!s || !s.tooltip) return;
      var html = s.tooltip(f.properties.id);
      if (fs.length > 1 && text.stackHint) html += '<div class="t-stack">' + text.stackHint(fs.length) + '</div>';
      if (!hoverPopup) {
        hoverPopup = new ml.Popup({ closeButton: false, closeOnClick: false, className: 'tip tip-hover',
          maxWidth: 'none', offset: 14, focusAfterOpen: false });
      }
      hoverPopup.setLngLat(f.geometry.coordinates).setHTML(html).addTo(map);
    }

    function clusterLayerIds() {
      return sets.filter(function (s) { return s.cluster && map.getLayer(s.id + '-clusters'); })
        .map(function (s) { return s.id + '-clusters'; });
    }

    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    function showList(fs, lngLat) {
      var s = setOf(fs[0].layer.id);
      if (!s) return;
      var items = fs.map(function (f) {
        var lab = s.stackLabel ? s.stackLabel(f.properties.id) : { name: f.properties.id };
        return '<li><button type="button" data-set="' + esc(s.id) + '" data-id="' + esc(f.properties.id) + '">' +
          '<span class="dot" style="background:' + esc(lab.color || f.properties.color || '#999') + '"></span>' +
          '<span data-lat>' + esc(lab.name) + '</span>' +
          (lab.sub ? ' <small>' + esc(lab.sub) + '</small>' : '') + '</button></li>';
      }).join('');
      var title = text.stack ? text.stack(fs.length) : fs.length + '';
      if (listPopup) listPopup.remove();
      listPopup = new ml.Popup({ closeButton: true, closeOnClick: true, className: 'tip tip-stack',
        maxWidth: 'none', offset: 12 })
        .setLngLat(lngLat)
        .setHTML('<div class="t-name">' + esc(title) + '</div><ul class="t-stacklist">' + items + '</ul>')
        .addTo(map);
      listPopup.getElement().addEventListener('click', function (ev) {
        var b = ev.target.closest('button[data-id]');
        if (!b) return;
        var set = sets.filter(function (x) { return x.id === b.getAttribute('data-set'); })[0];
        if (set && set.onClick) set.onClick(b.getAttribute('data-id'));
        listPopup.remove();
      });
    }

    function onClick(e) {
      var touch = !canHover;
      var fs = pointsAt(e.point, touch);
      if (fs.length) {
        if (hoverPopup) hideHover();
        if (fs.length > 1) { showList(fs, fs[0].geometry.coordinates); return; }
        var s = setOf(fs[0].layer.id);
        if (s && s.onClick) s.onClick(fs[0].properties.id);
        return;
      }
      var cl = clusterLayerIds();
      if (!cl.length) return;
      var cs = map.queryRenderedFeatures(hitBox(e.point, touch), { layers: cl });
      if (!cs.length) return;
      var c = cs[0];
      var src = map.getSource(c.layer.source);
      Promise.resolve(src.getClusterExpansionZoom(c.properties.cluster_id)).then(function (z) {
        map.easeTo({ center: c.geometry.coordinates, zoom: Math.min(z, map.getMaxZoom()) });
      }).catch(function () { /* cluster gone after a filter change */ });
    }

    /* ---- build ---- */

    function build(lib) {
      ml = lib;
      if (opts.lightOnSlow !== false && !state.chosen && BASEMAPS[state.basemap].vector && slowConnection()) {
        state.basemap = FALLBACK;
        state.lightStart = true;
      }
      var el = typeof opts.container === 'string' ? document.getElementById(opts.container) : opts.container;
      map = new ml.Map({
        container: el,
        style: styleFor(state.basemap),
        center: opts.center || [20, 44],
        zoom: opts.zoom == null ? 5 : opts.zoom,
        minZoom: opts.minZoom == null ? 1 : opts.minZoom,
        maxZoom: 18,
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        cooperativeGestures: false,
        fadeDuration: 150
      });
      map.touchZoomRotate.disableRotation();
      map.addControl(new ml.NavigationControl({ showCompass: false }), 'top-right');
      map.addControl(new ml.AttributionControl({ compact: true }), 'bottom-right');
      map.addControl(new ml.ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-right');
      // On a narrow screen the full attribution would cover the map's bottom
      // edge: start it folded into its (i) button, which opens it again.
      map.once('load', function () {
        if (!window.matchMedia || !window.matchMedia('(max-width: 700px)').matches) return;
        var at = map.getContainer().querySelector('.maplibregl-ctrl-attrib.maplibregl-compact-show');
        var btn = at && at.querySelector('.maplibregl-ctrl-attrib-button');
        if (btn) btn.click();
      });

      if (BASEMAPS[state.basemap].vector) armFallbackWatch();
      map.on('style.load', installOverlays);
      map.on('styleimagemissing', function (e) {
        if (e.id.indexOf('pin|') !== 0 || map.hasImage(e.id)) return;
        map.addImage(e.id, drawIcon(e.id), { pixelRatio: DPR });
      });
      map.on('error', onError);
      map.on('data', function (e) {
        if (!vectorOk && e.sourceId === 'openmaptiles' && e.tile) { vectorOk = true; clearFallbackWatch(); }
      });
      map.on('mousemove', onMove);
      map.on('mouseout', function () { if (hoverKey) hideHover(); });
      map.on('click', onClick);
      map.on('movestart', function () { if (hoverKey) hideHover(); });
      // Timing hooks for tools/measure scripts: first frame with the style and
      // points drawn (tiles may still be arriving), then everything loaded.
      map.once('load', function () {
        if (!window.__mapFirstRenderAt) window.__mapFirstRenderAt = performance.now();
      });
      map.once('idle', function () {
        if (!window.__mapReadyAt) window.__mapReadyAt = performance.now();
        if (opts.onReady) opts.onReady(api);
      });
      // The page's basemap menu follows, as it does after a fallback.
      if (state.lightStart) emit('basemap', { key: state.basemap, slow: true });
      return api;
    }

    var api = {
      BASEMAPS: BASEMAPS,
      get map() { return map; },
      get basemap() { return state.basemap; },
      get lightStart() { return state.lightStart; },
      options: opts,
      /* Load MapLibre and build the map. Safe to call many times. */
      ensure: function () {
        if (map) return Promise.resolve(api);
        if (!loading) {
          loading = loadLib().then(build).catch(function (err) {
            console.error('map-gl:', err);
            var el = typeof opts.container === 'string' ? document.getElementById(opts.container) : opts.container;
            if (el && text.failed) el.setAttribute('data-map-error', text.failed);
            throw err;
          });
        }
        return loading;
      },
      setPoints: function (setId, features) {
        state.data[setId] = { type: 'FeatureCollection', features: features };
        var src = map && map.getSource('set-' + setId);
        if (src) src.setData(state.data[setId]);
        if (listPopup) listPopup.remove();
        if (hoverKey) hideHover();
      },
      getPoints: function (setId) { return state.data[setId]; },
      setVisible: function (setId, on) {
        state.visible[setId] = !!on;
        if (!map) return;
        ['-clusters', '-count', '-points'].forEach(function (suf) {
          if (map.getLayer(setId + suf)) map.setLayoutProperty(setId + suf, 'visibility', on ? 'visible' : 'none');
        });
      },
      setBasemap: function (key) {
        if (!BASEMAPS[key]) return;
        state.fellBack = false;
        if (!map) { state.basemap = key; state.chosen = true; return; }
        if (key === state.basemap) return;
        if (hoverKey) hideHover();
        applyStyle(key);
      },
      setHillshade: function (on) {
        state.hillshade = !!on;
        if (map && map.getLayer('hillshade')) map.setLayoutProperty('hillshade', 'visibility', on ? 'visible' : 'none');
      },
      setLabelLang: function (code) {
        state.labelLang = code;
        if (map && map.isStyleLoaded()) applyLabelLang();
      },
      resize: function () { if (map) map.resize(); },
      on: function (ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      iconName: iconName
    };
    return api;
  }

  window.MapGL = { create: create, BASEMAPS: BASEMAPS, loadLib: loadLib, iconName: iconName, version: MAPLIBRE_VERSION };
})();
