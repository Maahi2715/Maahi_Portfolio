/* Editorial geometric fallback plates aligned to Maahi Patel's color system.
   Used if an image asset fails to load or for custom unpopulated slots. */
(function () {
  'use strict';

  var PAL = {
    blue:     { bg: '#E8ECFF', a: '#465BFF', b: '#C8B8FF', c: '#202020' },
    lavender: { bg: '#EFEAFF', a: '#C8B8FF', b: '#465BFF', c: '#202020' },
    orange:   { bg: '#FFEBE4', a: '#FF7955', b: '#D7F36B', c: '#202020' },
    lime:     { bg: '#F2FBE0', a: '#D7F36B', b: '#465BFF', c: '#202020' },
    paper:    { bg: '#F8F5EF', a: '#FF7955', b: '#C8B8FF', c: '#202020' }
  };

  var MEDIA = {};
  function add(id, pal, seed, alt) {
    MEDIA[id] = { id: id, palette: pal, seed: seed, imageUrl: null, alt: alt };
  }
  add('maahi-profile', 'paper', 11, 'Creative UI/UX designer studio desk placeholder — replace with your profile photo');
  add('project-01-cover', 'blue', 21, 'Minimalist mobile device mockup placeholder for Project 01');
  add('project-02-cover', 'lavender', 31, 'Minimalist laptop and tablet mockup placeholder for Project 02');
  add('project-03-cover', 'orange', 41, 'Color swatches and modular grid cards placeholder for Project 03');
  add('project-04-cover', 'lime', 51, 'Wireframe sheets and connected UX flow blocks placeholder for Project 04');

  var cache = {};
  function render(id, ratio) {
    var override = window.getMediaUrl ? window.getMediaUrl(id) : '';
    if (override) return override;
    var m = MEDIA[id] || { palette: 'paper', seed: 1 };
    if (m.imageUrl) return m.imageUrl;
    ratio = ratio || 0.75;
    var key = id + '|' + ratio.toFixed(2);
    if (cache[key]) return cache[key];
    var w = 640, h = Math.round(w * ratio);
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    var p = PAL[m.palette] || PAL.paper;
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    // subtle dot grid
    ctx.fillStyle = 'rgba(32,32,32,0.08)';
    for (var y = 28; y < h; y += 36) {
      for (var x = 28; x < w; x += 36) {
        ctx.beginPath(); ctx.arc(x, y, 1.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // balanced geometric composition
    ctx.fillStyle = p.a;
    ctx.beginPath();
    ctx.roundRect(w * 0.14, h * 0.18, w * 0.42, h * 0.48, 28);
    ctx.fill();

    ctx.fillStyle = p.b;
    ctx.beginPath();
    ctx.arc(w * 0.68, h * 0.56, Math.min(w, h) * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = p.c;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(w * 0.24, h * 0.34, w * 0.52, h * 0.38, 22);
    ctx.stroke();

    var url = '';
    try { url = c.toDataURL('image/png'); } catch (e) { url = ''; }
    cache[key] = url;
    return url;
  }

  function paint(img) {
    if (!img) return;
    var id = img.getAttribute('data-media');
    var ratio = parseFloat(img.getAttribute('data-ratio')) || 0.75;
    var m = MEDIA[id];
    img.setAttribute('referrerpolicy', 'no-referrer');
    if (m && m.alt && !img.alt) img.alt = m.alt;
    img.onerror = function () {
      if (img.__fb) return;
      img.__fb = true;
      var prev = window.getMediaUrl ? window.getMediaUrl(id) : null;
      if (prev && m) m.imageUrl = null;
      img.src = renderFallbackOnly(id, ratio);
    };
    img.src = render(id, ratio);
  }

  function renderFallbackOnly(id, ratio) {
    var m = MEDIA[id] || { palette: 'paper', seed: 1 };
    var p = PAL[m.palette] || PAL.paper;
    var w = 640, h = Math.round(w * (ratio || 0.75));
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    ctx.fillStyle = p.bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = p.a; ctx.beginPath(); ctx.roundRect(w * 0.16, h * 0.2, w * 0.4, h * 0.44, 24); ctx.fill();
    ctx.fillStyle = p.b; ctx.beginPath(); ctx.arc(w * 0.66, h * 0.58, Math.min(w, h) * 0.2, 0, Math.PI * 2); ctx.fill();
    try { return c.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function hydrate(root) {
    var imgs = (root || document).querySelectorAll('img[data-media]');
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].loading = 'lazy';
      imgs[i].decoding = 'async';
      paint(imgs[i]);
    }
  }

  window.MEDIA = MEDIA;
  window.Plates = { render: render, hydrate: hydrate, paint: paint };
})();
