/* Maahi Patel — Personal UI/UX Designer Portfolio application (v2).
   Showcases exactly four real uploaded projects with visually distinct case-study layouts:
   01. MN Engineering  ·  02. Rangrez Cafe  ·  03. Jobs  ·  04. TripMind */
(function () {
  'use strict';

  var P = window.Plates;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var view = $('#view');
  var hdr = $('#hdr');
  var curtain = $('#curtain');
  var curtainL = $('#curtainL');
  var floatEl = $('#float');
  var floatImg = floatEl.querySelector('img');
  var cur = $('#cur');
  var curT = $('.cur-t', cur);
  var menu = $('#menu');
  var menuBtn = $('#menuBtn');
  var toastEl = $('#toast');

  var editorBackdrop = $('#editorBackdrop');
  var editorDrawer = $('#editorDrawer');
  var editorBody = $('#editorBody');
  var editorClose = $('#editorClose');
  var resumeModal = $('#resumeModal');
  var resumeBody = $('#resumeBody');
  var resumeClose = $('#resumeClose');

  var lightbox = $('#lightbox');
  var lightboxImg = $('#lightboxImg');
  var lightboxCap = $('#lightboxCap');
  var lightboxClose = $('#lightboxClose');

  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function D() { return window.PORTFOLIO_DATA; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function pad(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function imgUrl(key) { return window.getMediaUrl ? window.getMediaUrl(key) : ''; }

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------- clean inline SVG icons ---------- */
  var ARROW_RIGHT = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var PROC_ICONS = [
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4.5a3 3 0 0 1 3 3V14"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.3L21 8"/><path d="M21 3v5h-5"/></svg>'
  ];

  /* ---------- lightbox ---------- */
  function openLightbox(src, caption) {
    if (!src) return;
    lightboxImg.src = src;
    lightboxCap.textContent = caption || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });

  /* ---------- image compression for user uploads ---------- */
  function readAndCompressImage(file, maxW, callback) {
    if (!file || !file.type.startsWith('image/')) { toast('Please select an image file.'); return; }
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        var w = img.width, h = img.height, limit = maxW || 1280;
        if (w > limit) { h = Math.round(h * (limit / w)); w = limit; }
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        callback(c.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = function () { toast('Could not load that image.'); };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- bespoke real-screenshot device mockup renderer ---------- */
  function renderMockup(p) {
    if (p.mockupType === 'browser') {
      return '<div class="mk-stage mk-stage-' + esc(p.themeKey) + '">' +
        '<div class="mk-browser">' +
          '<div class="mk-browser-bar"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span></div>' +
          '<div class="mk-browser-screen"><img src="' + esc(imgUrl(p.coverKey)) + '" alt="' + esc(p.title + ' — ' + p.subtitle) + '" referrerpolicy="no-referrer"></div>' +
        '</div>' +
      '</div>';
    }
    if (p.mockupType === 'trio-browser') {
      var s0 = p.screens[0], s1 = p.screens[1], s2 = p.screens[2];
      return '<div class="mk-stage mk-stage-' + esc(p.themeKey) + '">' +
        '<div class="mk-trio-web">' +
          '<div class="mk-web-card mk-web-left"><img src="' + esc(imgUrl(s2.key)) + '" alt="' + esc(s2.label) + '" referrerpolicy="no-referrer"></div>' +
          '<div class="mk-web-card mk-web-right"><img src="' + esc(imgUrl(s1.key)) + '" alt="' + esc(s1.label) + '" referrerpolicy="no-referrer"></div>' +
          '<div class="mk-web-card mk-web-main"><img src="' + esc(imgUrl(s0.key)) + '" alt="' + esc(s0.label) + '" referrerpolicy="no-referrer"></div>' +
        '</div>' +
      '</div>';
    }
    var ph0 = p.screens[0], ph1 = p.screens[1], ph2 = p.screens[2];
    return '<div class="mk-stage mk-stage-' + esc(p.themeKey) + '">' +
      '<div class="mk-phones">' +
        '<div class="mk-phone mk-phone-side mk-phone-left"><img src="' + esc(imgUrl(ph0.key)) + '" alt="' + esc(ph0.label) + '" referrerpolicy="no-referrer"></div>' +
        '<div class="mk-phone mk-phone-mid"><img src="' + esc(imgUrl(ph1.key)) + '" alt="' + esc(ph1.label) + '" referrerpolicy="no-referrer"></div>' +
        '<div class="mk-phone mk-phone-side mk-phone-right"><img src="' + esc(imgUrl(ph2.key)) + '" alt="' + esc(ph2.label) + '" referrerpolicy="no-referrer"></div>' +
      '</div>' +
    '</div>';
  }

  function profileImg(alt) {
    return '<img data-media="maahi-profile" src="' + esc(imgUrl('maahi-profile')) + '" alt="' + esc(alt) + '" referrerpolicy="no-referrer">';
  }

  function projectCard(p) {
    return '<article class="pj-card" data-cat="' + esc(p.category) + '" style="--pj-surface:' + esc(p.surface) + ';--pj-accent:' + esc(p.accent) + ';--pj-accent-ink:' + esc(p.accentInk) + '">' +
      '<span class="pj-row-num">' + esc(p.num) + '</span>' +
      '<a class="pj-media" href="#case/' + esc(p.slug) + '" data-cur="Case Study">' +
        renderMockup(p) +
      '</a>' +
      '<div class="pj-body">' +
        '<div class="meta-line"><span>' + esc(p.num) + '</span><span class="sep" aria-hidden="true">·</span><span>' + esc(p.category) + '</span><span class="sep" aria-hidden="true">·</span><span>' + esc(p.subtitle) + '</span></div>' +
        '<h3 class="pj-title"><a href="#case/' + esc(p.slug) + '">' + esc(p.title) + '</a></h3>' +
        '<p class="pj-desc">' + esc(p.description) + '</p>' +
        '<div class="pj-meta-grid">' +
          '<div class="pj-meta-item"><span class="pj-meta-k">Role</span><span class="pj-meta-v">' + esc(p.role.replace(' (editable)', '')) + '</span></div>' +
          '<div class="pj-meta-item"><span class="pj-meta-k">Tools</span><span class="pj-meta-v">' + esc(p.tools.split('·')[0].trim()) + '</span></div>' +
          '<div class="pj-meta-item"><span class="pj-meta-k">Duration</span><span class="pj-meta-v">' + esc(p.duration) + '</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="pj-row-meta">' + esc(p.category) + '</div>' +
      '<div class="pj-foot">' +
        '<span class="meta-line"><span>' + esc(p.tools) + '</span></span>' +
        '<a class="pj-cta btn-arrow" href="#case/' + esc(p.slug) + '"><span>View Case Study</span>' + ARROW_RIGHT + '</a>' +
      '</div>' +
    '</article>';
  }

  function footer() {
    var pr = D().profile;
    return '<footer class="ft"><div class="container">' +
      '<div class="ft-top">' +
        '<div class="ft-col">' +
          '<span class="ft-brand">' + esc(pr.name) + '</span>' +
          '<p class="lead" style="font-size:0.95rem;max-width:34ch">' + esc(pr.title) + '. ' + esc(pr.availability) + '.</p>' +
        '</div>' +
        '<div class="ft-col">' +
          '<span class="kicker">Navigation</span>' +
          '<a href="#home">Home</a>' +
          '<a href="#work">Work</a>' +
          '<a href="#about">About</a>' +
          '<a href="#process">Process</a>' +
          '<a href="#contact">Contact</a>' +
        '</div>' +
        '<div class="ft-col">' +
          '<span class="kicker">Connect</span>' +
          '<a href="mailto:' + esc(pr.email) + '">' + esc(pr.email) + '</a>' +
          '<a href="' + esc(pr.linkedin) + '" target="_blank" rel="noreferrer">' + esc(pr.linkedinLabel) + '</a>' +
          '<button class="ft-link-btn" type="button" data-open-resume>Download Resume</button>' +
        '</div>' +
        '<div class="ft-col">' +
          '<span class="kicker">Portfolio Controls</span>' +
          '<button class="ft-link-btn" type="button" data-open-editor="profile">Edit Profile &amp; Photo</button>' +
          '<button class="ft-link-btn" type="button" data-open-editor="projects">Edit Project Details</button>' +
          '<button class="ft-link-btn" type="button" data-open-editor="export">Backup or Reset Data</button>' +
        '</div>' +
      '</div>' +
      '<div class="ft-bottom">' +
        '<span>' + esc(pr.name) + ' — Personal UI/UX designer portfolio featuring MN Engineering, Rangrez Cafe, Jobs, and TripMind.</span>' +
        '<button class="ul" type="button" data-top>Back to top</button>' +
      '</div>' +
    '</div></footer>';
  }

  /* ================= HOME, WORK, ABOUT, PROCESS, CONTACT ================= */
  var T = {};

  T.home = function () {
    var data = D();
    var pr = data.profile;
    var cats = ['All'].concat(data.categories);
    var ribbonWords = ['MN Engineering', 'Rangrez Cafe', 'Jobs Platform', 'TripMind Product', 'Website UX', 'Mobile Product Design', 'Information Architecture', 'Visual Craft'];
    return '' +
      '<section class="hero"><div class="container">' +
        '<div class="hero-grid">' +
          '<div class="hero-copy">' +
            '<p class="hero-kicker">' + esc(pr.title) + ' · ' + esc(pr.location) + '</p>' +
            '<h1 class="display-xl">' + esc(pr.heroHeadline) + '</h1>' +
            '<p class="lead">' + esc(pr.heroSub) + '</p>' +
            '<div class="hero-actions">' +
              '<a class="btn-primary btn-arrow" href="#work"><span>Explore My Work</span>' + ARROW_RIGHT + '</a>' +
              '<a class="btn-outline" href="#contact">Let\'s Connect</a>' +
            '</div>' +
          '</div>' +
          '<div class="hero-visual">' +
            '<div class="hero-geo hero-geo-lime" aria-hidden="true"></div>' +
            '<div class="hero-geo hero-geo-orange" aria-hidden="true"></div>' +
            '<div class="hero-geo hero-geo-blue" aria-hidden="true"></div>' +
            '<div class="hero-photo-card">' +
              profileImg('Creative designer workspace and profile photo placeholder for ' + pr.name) +
              '<button class="hero-photo-hint" type="button" data-open-editor="profile">Replace Photo</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<div class="ribbon" aria-hidden="true"><div class="ribbon-track">' +
        ribbonWords.concat(ribbonWords).map(function (w) {
          return '<span class="ribbon-item"><span>' + esc(w) + '</span><span class="ribbon-sep">✦</span></span>';
        }).join('') +
      '</div></div>' +

      '<section class="section" id="homeWork"><div class="container">' +
        '<div class="sec-head" data-rv>' +
          '<div class="sec-head-copy">' +
            '<p class="kicker">Selected Projects · 04 Case Studies</p>' +
            '<h2 class="display-lg">Four real projects across web and mobile product design.</h2>' +
            '<p class="lead">Showcasing my actual uploaded UI designs for MN Engineering, Rangrez Cafe, Jobs, and TripMind — with zero fabricated stats or testimonials.</p>' +
          '</div>' +
          '<button class="btn-outline btn-sm" type="button" data-open-editor="projects">Edit Project Info</button>' +
        '</div>' +

        '<div class="ctrl-bar" data-rv>' +
          '<div class="seg" role="group" aria-label="Filter projects by category">' +
            cats.map(function (c, i) {
              return '<button class="seg-btn' + (i === 0 ? ' is-on' : '') + '" type="button" data-home-cat="' + esc(c) + '">' + esc(c) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="seg" role="group" aria-label="Change layout view">' +
            '<button class="seg-btn is-on" type="button" data-home-view="grid">Gallery</button>' +
            '<button class="seg-btn" type="button" data-home-view="strip">Strip</button>' +
            '<button class="seg-btn" type="button" data-home-view="index">Index</button>' +
          '</div>' +
        '</div>' +

        '<div class="pj-list view-grid" id="homePjList">' +
          data.projects.map(projectCard).join('') +
        '</div>' +
      '</div></section>' +

      '<section class="section-tight"><div class="container">' +
        '<div class="process-band" data-rv>' +
          '<div class="sec-head" style="margin-bottom:0">' +
            '<div class="sec-head-copy">' +
              '<p class="kicker">My Design Process</p>' +
              '<h2 class="display-lg">Seven thoughtful steps from curiosity to clarity.</h2>' +
            '</div>' +
            '<a class="btn-outline-dark btn-sm btn-arrow" href="#process"><span>Explore Full Process</span>' + ARROW_RIGHT + '</a>' +
          '</div>' +
          '<div class="proc-grid" id="homeProcGrid">' +
            data.process.map(function (st, i) {
              return '<button class="proc-card' + (i === 0 ? ' is-on' : '') + '" type="button" data-pstep="' + i + '" style="--p-accent:' + esc(st.accent) + ';--p-ink:' + esc(st.accentInk) + '">' +
                '<span class="mono">' + esc(st.num) + '</span>' +
                '<span class="proc-icon">' + PROC_ICONS[i % PROC_ICONS.length] + '</span>' +
                '<span class="proc-name">' + esc(st.name) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
          '<div class="proc-detail" id="homeProcDetail">' +
            '<div class="proc-detail-copy">' +
              '<h3 class="display-sm">' + esc(data.process[0].num + '. ' + data.process[0].name) + '</h3>' +
              '<p>' + esc(data.process[0].summary) + '</p>' +
            '</div>' +
            '<span class="proc-detail-out">' + esc(data.process[0].outputs) + '</span>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="about-split" data-rv>' +
          '<div class="about-photo">' + profileImg(pr.name + ' studio portrait placeholder') + '</div>' +
          '<div class="about-copy">' +
            '<p class="kicker">About Me</p>' +
            '<h2 class="display-lg">Designing with empathy, structure, and a playful eye.</h2>' +
            '<p class="lead">' + esc(pr.aboutIntro) + '</p>' +
            '<p style="color:var(--ink-2);max-width:56ch">' + esc(pr.philosophy) + '</p>' +
            '<div class="hero-actions">' +
              '<a class="btn-solid btn-arrow" href="#about"><span>More About Me &amp; Skills</span>' + ARROW_RIGHT + '</a>' +
              '<button class="btn-outline" type="button" data-open-resume>View Resume</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section-tight"><div class="container">' +
        '<div class="cta-band" data-rv>' +
          '<div class="cta-band-copy">' +
            '<p class="kicker">Let\'s Work Together</p>' +
            '<h2 class="display-lg">Have an interesting idea? Let\'s create something meaningful.</h2>' +
          '</div>' +
          '<div class="cta-band-actions">' +
            '<a class="btn-lime btn-arrow" href="#contact"><span>Start a Conversation</span>' + ARROW_RIGHT + '</a>' +
            '<button class="btn-outline-dark" type="button" data-open-resume>Resume</button>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  };

  T.work = function () {
    var data = D();
    var cats = ['All'].concat(data.categories);
    return '<section class="section"><div class="container">' +
      '<div class="sec-head" data-rv>' +
        '<div class="sec-head-copy">' +
          '<p class="kicker">Selected Work</p>' +
          '<h1 class="display-xl">Four Featured Projects</h1>' +
          '<p class="lead">Hover any title to preview its mockup, filter by platform, or open its tailored case study to explore every uploaded screen.</p>' +
        '</div>' +
        '<button class="btn-primary btn-sm" type="button" data-open-editor="projects">Edit Project Info</button>' +
      '</div>' +

      '<div class="ctrl-bar" data-rv>' +
        '<div class="seg" role="group" aria-label="Filter projects">' +
          cats.map(function (c, i) {
            return '<button class="seg-btn' + (i === 0 ? ' is-on' : '') + '" type="button" data-wk-cat="' + esc(c) + '">' + esc(c) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="seg" role="group" aria-label="Sort projects">' +
          '<button class="seg-btn is-on" type="button" data-wk-sort="order">Featured</button>' +
          '<button class="seg-btn" type="button" data-wk-sort="az">A–Z</button>' +
          '<button class="seg-btn" type="button" data-wk-sort="cat">Category</button>' +
        '</div>' +
      '</div>' +

      '<div class="wk-split">' +
        '<div class="wk-sticky">' +
          '<div class="wk-stage">' +
            data.projects.map(function (p, i) {
              return '<div class="plate' + (i === 0 ? ' is-on' : '') + '" data-wk-slug="' + esc(p.slug) + '">' + renderMockup(p) + '</div>';
            }).join('') +
          '</div>' +
          '<div class="wk-stage-cap">' +
            '<span class="mono" id="wkCounter">01 / 04</span>' +
            '<span id="wkCaption">' + esc(data.projects[0].subtitle) + '</span>' +
          '</div>' +
        '</div>' +

        '<div class="wk-list" id="wkList">' +
          data.projects.map(function (p, i) {
            return '<a class="wk-row" href="#case/' + esc(p.slug) + '" data-slug="' + esc(p.slug) + '" data-cat="' + esc(p.category) + '" data-idx="' + i + '" data-title="' + esc(p.title) + '" data-short="' + esc(p.subtitle) + '" data-cur="Read">' +
              '<span class="wk-row-n">' + esc(p.num) + '</span>' +
              '<span class="wk-row-b">' +
                '<span class="wk-row-thumb">' + renderMockup(p) + '</span>' +
                '<span class="meta-line"><span>' + esc(p.category) + '</span><span class="sep" aria-hidden="true">·</span><span>' + esc(p.role.replace(' (editable)', '')) + '</span><span class="sep" aria-hidden="true">·</span><span>' + esc(p.duration) + '</span></span>' +
                '<span class="display-md">' + esc(p.title) + ' — ' + esc(p.subtitle) + '</span>' +
                '<span style="color:var(--ink-2);font-size:0.95rem">' + esc(p.description) + '</span>' +
                '<span class="btn-ghost btn-arrow" style="width:max-content"><span>View Case Study</span>' + ARROW_RIGHT + '</span>' +
              '</span>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div></section>';
  };

  /* ================= 4 DISTINCT CASE-STUDY PAGES ================= */
  function caseHero(p) {
    return '<div class="cs-hero-card cs-hero-' + esc(p.themeKey) + '">' +
      '<div class="cs-top-bar">' +
        '<a class="btn-outline btn-sm" href="#work">← All Projects</a>' +
        '<button class="btn-solid btn-sm" type="button" data-edit-project="' + esc(p.slug) + '">Edit Project Info</button>' +
      '</div>' +
      '<div>' +
        '<p class="meta-line" style="margin-bottom:12px"><span>Case Study ' + esc(p.num) + '</span><span class="sep" aria-hidden="true">·</span><span>' + esc(p.category) + '</span><span class="sep" aria-hidden="true">·</span><span>' + esc(p.subtitle) + '</span></p>' +
        '<h1 class="display-xl">' + esc(p.title) + '</h1>' +
        '<p class="lead" style="margin-top:16px">' + esc(p.description) + '</p>' +
      '</div>' +
      '<div class="cs-meta-row">' +
        '<div class="cs-meta-cell"><span class="cs-meta-k">My Role</span><span class="cs-meta-v">' + esc(p.role) + '</span></div>' +
        '<div class="cs-meta-cell"><span class="cs-meta-k">Tools Used</span><span class="cs-meta-v">' + esc(p.tools) + '</span></div>' +
        '<div class="cs-meta-cell"><span class="cs-meta-k">Duration</span><span class="cs-meta-v">' + esc(p.duration) + '</span></div>' +
        '<div class="cs-meta-cell"><span class="cs-meta-k">Focus Areas</span><span class="cs-meta-v">' + esc(p.details.focusAreas.slice(0, 3).join(' · ')) + '</span></div>' +
      '</div>' +
    '</div>';
  }

  function caseNext(p) {
    var list = D().projects;
    var next = list[(list.indexOf(p) + 1) % list.length];
    return '<a class="cs-next-card" href="#case/' + esc(next.slug) + '">' +
      '<div><p class="kicker">Next Case Study · ' + esc(next.num) + '</p><h2 class="display-lg" style="margin-top:6px">' + esc(next.title) + ' — ' + esc(next.subtitle) + '</h2></div>' +
      '<span class="btn-lime btn-arrow"><span>View Case Study</span>' + ARROW_RIGHT + '</span>' +
    '</a>';
  }

  function paletteBlock(palette, note, accent) {
    return '<section class="cs-block" style="--cs-accent:' + esc(accent) + '" data-rv>' +
      '<div class="cs-block-head"><span class="cs-accent-tag">Visual Identity</span><h2 class="display-md">Color Palette Observed in the UI</h2><p class="cs-prose">' + esc(note) + '</p></div>' +
      '<div class="swatch-grid">' +
        palette.map(function (sw) {
          return '<div class="swatch-card"><div class="swatch-color" style="background:' + esc(sw.hex) + '"></div><div class="swatch-meta"><strong>' + esc(sw.name) + '</strong><span class="mono" style="color:var(--ink-2)">' + esc(sw.hex) + '</span></div></div>';
        }).join('') +
      '</div>' +
    '</section>';
  }

  function editableNotesBlock(notes, slug) {
    return '<section class="cs-block" data-rv>' +
      '<div class="cs-box cs-box-soft">' +
        '<p class="kicker">Honest Scope &amp; Editable Notes</p>' +
        '<ul class="cs-list" style="margin-top:6px">' + notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '<div style="margin-top:10px"><button class="btn-outline btn-sm" type="button" data-edit-project="' + esc(slug) + '">Update Duration, Tools or Notes</button></div>' +
      '</div>' +
    '</section>';
  }

  /* 01. MN ENGINEERING — Industrial Blueprint & Full-Page Scrollable Showcase */
  function renderMNCase(p) {
    var d = p.details;
    return '<section class="section-tight"><div class="container">' +
      caseHero(p) +
      '<div class="cs-body-stack" style="--cs-accent:#F26B1D">' +
        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">01 · Uploaded Website Design</span><h2 class="display-md">Scrollable Full-Page Layout</h2><p class="cs-prose">' + esc(d.overview) + '</p></div>' +
          '<div class="cs-scroll-frame">' +
            '<div class="cs-scroll-bar"><span>Maruti Nandan Engineering Works — Full Desktop Screenshot</span><span class="mono">Scroll inside · Click to zoom</span></div>' +
            '<div class="cs-scroll-viewport" data-zoom="' + esc(imgUrl('mn-full')) + '" data-zoom-cap="' + esc(p.screens[0].caption) + '">' +
              '<img src="' + esc(imgUrl('mn-full')) + '" alt="Maruti Nandan Engineering Works full website design" referrerpolicy="no-referrer">' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">02 · Core Services Highlighted</span><h2 class="display-md">Four Primary Capabilities</h2></div>' +
          '<div class="cs-cards-4">' + d.servicesShown.map(function (s, i) {
            return '<div class="cs-box"><span class="mono" style="color:#F26B1D">0' + (i + 1) + '</span><h3 class="display-sm">' + esc(s.title) + '</h3><p style="font-size:0.9rem;color:var(--ink-2)">' + esc(s.text) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">03 · Information Architecture</span><h2 class="display-md">Page Hierarchy from First Glance to Enquiry</h2></div>' +
          '<div class="cs-cards-2">' + d.iaSections.map(function (sec) {
            return '<div class="cs-box"><span class="mono" style="color:#0F2942">' + esc(sec.num) + '</span><h3 class="display-sm">' + esc(sec.title) + '</h3><p style="font-size:0.92rem;color:var(--ink-2)">' + esc(sec.note) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-cards-2">' +
            '<div class="cs-box" style="background:#EDF2F7;border-color:transparent"><span class="cs-accent-tag">04 · Navigation UX</span><h3 class="display-sm">Single-Row Anchor Menu</h3><p class="cs-prose" style="font-size:0.96rem">' + esc(d.navigationNote) + '</p><p class="meta-line" style="margin-top:8px;font-weight:600;color:#0F2942"><span>' + esc(d.navItems.join(' · ')) + '</span></p></div>' +
            '<div class="cs-box"><span class="cs-accent-tag">05 · Responsive Design Plan</span><h3 class="display-sm">Adapting Across Screens</h3><ul class="cs-list" style="font-size:0.92rem">' + d.responsivePlan.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
        '</section>' +

        paletteBlock(d.palette, d.visualIdentity, '#F26B1D') +
        editableNotesBlock(d.editableNotes, p.slug) +
      '</div>' +
      caseNext(p) +
    '</div></section>';
  }

  /* 02. RANGREZ CAFE — Heritage Editorial Gallery with Interactive Screen Switcher */
  function renderRangrezCase(p) {
    var d = p.details;
    return '<section class="section-tight"><div class="container">' +
      caseHero(p) +
      '<div class="cs-body-stack" style="--cs-accent:#64233C">' +
        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">01 · Interactive Screen Explorer</span><h2 class="display-md">Three Linked Website Views</h2><p class="cs-prose">' + esc(d.overview) + '</p></div>' +
          '<div class="seg" role="group" aria-label="Switch Rangrez Cafe screenshot" id="rangrezTabs">' +
            p.screens.map(function (sc, i) {
              return '<button class="seg-btn' + (i === 0 ? ' is-on' : '') + '" type="button" data-rg-idx="' + i + '">' + esc(sc.label) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="cs-screen-viewer">' +
            '<div class="cs-screen-stage" id="rangrezStage" data-zoom="' + esc(imgUrl(p.screens[0].key)) + '" data-zoom-cap="' + esc(p.screens[0].caption) + '">' +
              '<img id="rangrezStageImg" src="' + esc(imgUrl(p.screens[0].key)) + '" alt="' + esc(p.screens[0].label) + '" referrerpolicy="no-referrer">' +
            '</div>' +
            '<div class="cs-screen-cap"><p id="rangrezStageCap" style="color:var(--ink-2);font-size:0.95rem;max-width:64ch">' + esc(p.screens[0].caption) + '</p><span class="mono" style="font-size:0.78rem;color:var(--ink-3)">Click image to zoom full-res</span></div>' +
          '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">02 · Menu Content Designed</span><h2 class="display-md">Rangrez Special Coffee Screen</h2><p class="cs-prose">Actual menu items, descriptions, and ₹ pricing designed in the "A Palette of Flavours" screen.</p></div>' +
          '<div class="cs-box" style="background:#FBF6EC;border-color:rgba(100,35,60,0.16)">' +
            '<div class="cs-menu-table">' + d.menuPreview.map(function (m) {
              return '<div class="cs-menu-row"><div><strong style="color:#3D5E47">' + esc(m.name) + '</strong><p style="font-size:0.9rem;color:var(--ink-2)">' + esc(m.desc) + '</p></div><span class="mono" style="color:#64233C;font-weight:600">' + esc(m.price) + '</span></div>';
            }).join('') + '</div>' +
          '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">03 · Information Architecture</span><h2 class="display-md">Balancing Story &amp; Menu Usability</h2></div>' +
          '<div class="cs-cards-2">' + d.iaSections.map(function (sec) {
            return '<div class="cs-box" style="background:#FBF6EC;border-color:rgba(100,35,60,0.14)"><span class="mono" style="color:#64233C">' + esc(sec.num) + '</span><h3 class="display-sm" style="color:#64233C">' + esc(sec.title) + '</h3><p style="font-size:0.92rem;color:var(--ink-2)">' + esc(sec.note) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-cards-2">' +
            '<div class="cs-box" style="background:#F1E6D4;border-color:transparent"><span class="cs-accent-tag">04 · Navigation UX</span><h3 class="display-sm">Deck-Style Browsing</h3><p class="cs-prose" style="font-size:0.96rem">' + esc(d.navigationNote) + '</p><p class="meta-line" style="margin-top:8px;font-weight:600;color:#64233C"><span>' + esc(d.navItems.join(' · ')) + '</span></p></div>' +
            '<div class="cs-box"><span class="cs-accent-tag">05 · Responsive Design Considerations</span><h3 class="display-sm">Preserving Artwork on Mobile</h3><ul class="cs-list" style="font-size:0.92rem">' + d.responsivePlan.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
        '</section>' +

        paletteBlock(d.palette, d.visualIdentity, '#64233C') +
        editableNotesBlock(d.editableNotes, p.slug) +
      '</div>' +
      caseNext(p) +
    '</div></section>';
  }

  /* 03. JOBS — Mobile App Candidate Journey & 3-Phone Storyboard */
  function renderJobsCase(p) {
    var d = p.details;
    return '<section class="section-tight"><div class="container">' +
      caseHero(p) +
      '<div class="cs-body-stack" style="--cs-accent:#045930">' +
        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">01 · Uploaded App Screens</span><h2 class="display-md">Three-Screen Candidate Journey</h2><p class="cs-prose">' + esc(d.overview) + '</p></div>' +
          '<div class="cs-phone-board">' + p.screens.map(function (sc) {
            return '<div class="cs-phone-col">' +
              '<div class="cs-phone-bezel"><div class="cs-phone-scroll" data-zoom="' + esc(imgUrl(sc.key)) + '" data-zoom-cap="' + esc(sc.caption) + '"><img src="' + esc(imgUrl(sc.key)) + '" alt="' + esc(sc.label) + '" referrerpolicy="no-referrer"></div></div>' +
              '<div><h3 class="display-sm">' + esc(sc.label) + '</h3><p style="font-size:0.9rem;color:var(--ink-2);margin-top:4px">' + esc(sc.caption) + '</p></div>' +
            '</div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">02 · User Problems &amp; Job Discovery</span><h2 class="display-md">Designing for Faster First-Glance Scanning</h2></div>' +
          '<div class="cs-cards-3">' + d.userProblems.map(function (prb, i) {
            return '<div class="cs-box" style="background:#E4FBE2;border-color:transparent"><span class="mono" style="color:#045930">0' + (i + 1) + '</span><p style="font-size:0.94rem;color:#123620">' + esc(prb) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">03 · Candidate Journey &amp; Application Flow</span><h2 class="display-md">From Launch to Apply in Clear Steps</h2></div>' +
          '<div class="flow-row">' + d.journeySteps.map(function (st) {
            return '<div class="flow-node" style="border-color:rgba(4,89,48,0.22)"><span class="mono" style="color:#045930">' + esc(st.num) + ' · ' + esc(st.screen) + '</span><strong style="font-size:1.05rem">' + esc(st.stage) + '</strong><p style="font-size:0.88rem;color:var(--ink-2)">' + esc(st.note) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">04 · Sample Roles Visible in the Mockup</span><h2 class="display-md">Card Information Architecture</h2></div>' +
          '<div class="cs-cards-3">' + d.sampleListings.map(function (job) {
            return '<div class="cs-box"><h3 class="display-sm" style="color:#045930">' + esc(job.company) + '</h3><p class="meta-line"><span>' + esc(job.loc) + '</span><span class="sep">·</span><span>' + esc(job.type) + '</span></p><p class="mono" style="font-weight:600;margin-top:4px">' + esc(job.salary) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">05 · Honest UX Observations</span><h2 class="display-md">Practical Next-Step Improvements</h2></div>' +
          '<ul class="cs-list">' + d.uxObservations.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '</section>' +

        paletteBlock(d.palette, 'A confident forest-green framing container draws attention straight to bright mint listing cards, while a vivid lime-green button isolates the single Apply action.', '#045930') +
        editableNotesBlock(d.editableNotes, p.slug) +
      '</div>' +
      caseNext(p) +
    '</div></section>';
  }

  /* 04. TRIPMIND — Travel Product Exploration & Scrollable Mobile Story */
  function renderTripMindCase(p) {
    var d = p.details;
    return '<section class="section-tight"><div class="container">' +
      caseHero(p) +
      '<div class="cs-body-stack" style="--cs-accent:#465BFF">' +
        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">01 · Uploaded Product Screens</span><h2 class="display-md">Scrollable Mobile Experience</h2><p class="cs-prose">' + esc(d.overview) + '</p></div>' +
          '<div class="cs-phone-board">' + p.screens.map(function (sc, i) {
            return '<div class="cs-phone-col">' +
              '<div class="cs-phone-bezel"><div class="cs-phone-scroll" data-zoom="' + esc(imgUrl(sc.key)) + '" data-zoom-cap="' + esc(sc.caption) + '"><img src="' + esc(imgUrl(sc.key)) + '" alt="' + esc(sc.label) + '" referrerpolicy="no-referrer"></div></div>' +
              '<div><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><h3 class="display-sm">' + esc(sc.label) + '</h3>' + (i > 0 ? '<span class="cs-phone-hint">Scroll ↕</span>' : '') + '</div><p style="font-size:0.9rem;color:var(--ink-2);margin-top:4px">' + esc(sc.caption) + '</p></div>' +
            '</div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">02 · Trip Discovery Destinations</span><h2 class="display-md">Visual Mood Cards Featured in Explore</h2></div>' +
          '<div class="cs-cards-4">' + d.destinationsShown.map(function (dst) {
            return '<div class="cs-box" style="background:linear-gradient(155deg,#EBF2FA,#F6EEF5);border-color:transparent"><h3 class="display-sm" style="color:#1F3854">' + esc(dst.name) + '</h3><p class="meta-line" style="font-weight:600">' + esc(dst.country) + '</p><p style="font-size:0.88rem;color:var(--ink-2)">' + esc(dst.note) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">03 · Travel Planning User Journey</span><h2 class="display-md">From Inspiration to Booking</h2></div>' +
          '<div class="flow-row">' + d.journeySteps.map(function (st) {
            return '<div class="flow-node"><span class="mono" style="color:#465BFF">' + esc(st.num) + ' · ' + esc(st.screen) + '</span><strong style="font-size:1.05rem">' + esc(st.stage) + '</strong><p style="font-size:0.88rem;color:var(--ink-2)">' + esc(st.note) + '</p></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="cs-block" data-rv>' +
          '<div class="cs-block-head"><span class="cs-accent-tag">04 · Product UX Notes</span><h2 class="display-md">Design Highlights &amp; Honesty Check</h2></div>' +
          '<ul class="cs-list">' + d.productNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '</section>' +

        paletteBlock(d.palette, 'Calm coastal sky blue, soft blush-lavender accents, and deep navy anchors create an inviting, serene travel-planning atmosphere across photography-heavy screens.', '#465BFF') +
        editableNotesBlock(d.editableNotes, p.slug) +
      '</div>' +
      caseNext(p) +
    '</div></section>';
  }

  T['case'] = function (r) {
    var p = r.p;
    if (p.slug === 'mn-engineering') return renderMNCase(p);
    if (p.slug === 'rangrez-cafe') return renderRangrezCase(p);
    if (p.slug === 'jobs') return renderJobsCase(p);
    return renderTripMindCase(p);
  };

  /* ================= ABOUT, PROCESS, CONTACT ================= */
  T.about = function () {
    var data = D(), pr = data.profile;
    return '<section class="section"><div class="container">' +
      '<div class="about-split">' +
        '<div class="about-photo">' + profileImg(pr.name + ' profile photo placeholder') + '<button class="hero-photo-hint" type="button" data-open-editor="profile">Replace Photo</button></div>' +
        '<div class="about-copy">' +
          '<p class="kicker">About Me</p>' +
          '<h1 class="display-xl">' + esc(pr.name) + '</h1>' +
          '<p class="meta-line"><span>' + esc(pr.title) + '</span><span class="sep" aria-hidden="true">·</span><span>' + esc(pr.location) + '</span></p>' +
          '<p class="lead">' + esc(pr.aboutIntro) + '</p>' +
          '<div class="hero-actions">' +
            '<button class="btn-primary" type="button" data-open-resume>View &amp; Download Resume</button>' +
            '<button class="btn-outline" type="button" data-open-editor="profile">Edit Bio &amp; Photo</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="about-pillars" data-rv>' +
        '<div class="pillar-card c-blue"><p class="kicker">Design Philosophy</p><h2 class="display-sm">Simple, welcoming, human-first.</h2><p style="color:var(--ink-2)">' + esc(pr.philosophy) + '</p></div>' +
        '<div class="pillar-card c-lavender"><p class="kicker">Problem-Solving Approach</p><h2 class="display-sm">Ask first, sketch early, refine calmly.</h2><p style="color:var(--ink-2)">' + esc(pr.approach) + '</p></div>' +
        '<div class="pillar-card c-orange"><p class="kicker">Interests</p><h2 class="display-sm">What keeps me curious.</h2><ul class="pillar-list">' + pr.interests.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="pillar-card c-lime"><p class="kicker">Career Goals</p><h2 class="display-sm">Where I am headed next.</h2><p style="color:var(--ink-2)">' + esc(pr.careerGoals) + '</p></div>' +
      '</div>' +
    '</div></section>' +

    '<section class="section-tight" id="skills"><div class="container">' +
      '<div class="sec-head" data-rv>' +
        '<div class="sec-head-copy">' +
          '<p class="kicker">Skills &amp; Tools</p>' +
          '<h2 class="display-lg">Editable toolkit shaped around my design practice.</h2>' +
          '<p class="lead">Listed transparently without exaggerated expert ratings. Update categories anytime to reflect your confirmed tools and strengths.</p>' +
        '</div>' +
        '<button class="btn-outline btn-sm" type="button" data-open-editor="skills">Edit Skills &amp; Tools</button>' +
      '</div>' +
      '<div class="skills-grid" data-rv>' +
        data.skills.map(function (sk) {
          return '<div class="skill-card"><div class="skill-card-head"><h3 class="display-md">' + esc(sk.category) + '</h3><p style="font-size:0.84rem;color:var(--ink-3)">' + esc(sk.note) + '</p></div><ul class="skill-items">' + sk.items.map(function (item) { return '<li><span>' + esc(item) + '</span></li>'; }).join('') + '</ul></div>';
        }).join('') +
      '</div>' +
    '</div></section>';
  };

  T.process = function () {
    var data = D();
    return '<section class="section"><div class="container">' +
      '<div class="sec-head" data-rv>' +
        '<div class="sec-head-copy">' +
          '<p class="kicker">My Design Process</p>' +
          '<h1 class="display-xl">How I turn ideas into thoughtful interfaces.</h1>' +
          '<p class="lead">A flexible, human-centered seven-stage rhythm that keeps me grounded in real needs from early discovery through testing and refinement.</p>' +
        '</div>' +
      '</div>' +
      '<div class="proc-page-list">' +
        data.process.map(function (st, i) {
          return '<article class="proc-step-row" data-rv style="--p-surface:' + esc(st.surface) + ';--p-accent:' + esc(st.accent) + ';--p-ink:' + esc(st.accentInk) + '">' +
            '<div class="proc-step-icon">' + PROC_ICONS[i % PROC_ICONS.length] + '</div>' +
            '<div class="proc-step-head"><span class="mono" style="font-size:0.82rem;color:var(--ink-3)">Step ' + esc(st.num) + '</span><h2 class="display-md">' + esc(st.name) + '</h2></div>' +
            '<div class="proc-step-body"><p style="color:var(--ink-2);font-size:1rem">' + esc(st.summary) + '</p><p class="meta-line" style="font-weight:600;color:var(--ink)"><span>' + esc(st.outputs) + '</span></p></div>' +
          '</article>';
        }).join('') +
      '</div>' +
    '</div></section>' +
    '<section class="section-tight"><div class="container">' +
      '<div class="cta-band" data-rv><div class="cta-band-copy"><p class="kicker">Next Step</p><h2 class="display-lg">Explore how these ideas come together across my four real projects.</h2></div><div class="cta-band-actions"><a class="btn-lime btn-arrow" href="#work"><span>Browse Projects</span>' + ARROW_RIGHT + '</a></div></div>' +
    '</div></section>';
  };

  T.contact = function () {
    var data = D(), pr = data.profile;
    return '<section class="section"><div class="container">' +
      '<div class="sec-head" data-rv><div class="sec-head-copy"><p class="kicker">Contact</p><h1 class="display-xl">Have an interesting idea? Let\'s create something meaningful.</h1><p class="lead">Reach out about junior UI/UX opportunities, design studio collaborations, freelance projects, or just to say hello.</p></div></div>' +
      '<div class="ct-card" data-rv>' +
        '<form class="ct-form" id="ctForm" novalidate>' +
          'Hi Maahi, my name is <input class="ct-in" name="name" placeholder="your name" aria-label="Your name"> and I\'m reaching out about ' +
          '<span class="ct-chips" data-group="topic">' +
            '<button class="ct-chip" type="button" aria-pressed="false" data-v="a junior role">a junior role</button><span class="ct-slash">/</span>' +
            '<button class="ct-chip" type="button" aria-pressed="false" data-v="a freelance project">a freelance project</button><span class="ct-slash">/</span>' +
            '<button class="ct-chip" type="button" aria-pressed="false" data-v="a collaboration">a collaboration</button>' +
          '</span>. Here is a quick note: <input class="ct-in" name="note" placeholder="project or role details" aria-label="Project or role details">. You can reach me at <input class="ct-in" type="email" name="email" placeholder="your email" aria-label="Your email">.' +
          '<span class="ct-measure" id="ctMeasure" aria-hidden="true"></span>' +
          '<div class="ct-actions"><button class="btn-primary btn-arrow" type="submit"><span>Send Message</span>' + ARROW_RIGHT + '</button><a class="btn-outline" href="mailto:' + esc(pr.email) + '">Open Email Client</a></div>' +
          '<span class="ct-err" id="ctErr" role="alert"></span>' +
        '</form>' +
        '<div class="ct-done" id="ctDone" aria-live="polite"></div>' +
      '</div>' +
      '<div class="ct-info-grid" data-rv>' +
        '<div class="ct-info-card c-blue"><p class="kicker">Email</p><h2 class="display-sm">' + esc(pr.email) + '</h2><p style="font-size:0.88rem;color:var(--ink-2)">Editable placeholder — update in Customize Drawer.</p><a class="btn-ghost" href="mailto:' + esc(pr.email) + '">Send an email →</a></div>' +
        '<div class="ct-info-card c-lav"><p class="kicker">LinkedIn</p><h2 class="display-sm">' + esc(pr.linkedinLabel) + '</h2><p style="font-size:0.88rem;color:var(--ink-2)">Editable placeholder link to your profile.</p><a class="btn-ghost" href="' + esc(pr.linkedin) + '" target="_blank" rel="noreferrer">Open LinkedIn →</a></div>' +
        '<div class="ct-info-card c-lime"><p class="kicker">Resume</p><h2 class="display-sm">Editable UX Resume</h2><p style="font-size:0.88rem;color:var(--ink-2)">Preview, print as PDF, or download a clean HTML copy.</p><button class="btn-ghost" type="button" data-open-resume>View &amp; Download →</button></div>' +
      '</div>' +
      '<div class="section-tight" style="padding-bottom:0"><h2 class="display-lg" data-rv>Quick Notes</h2><div class="faq-list">' +
        data.faq.map(function (f, i) { return '<div class="qa"><button class="qa-q" type="button" aria-expanded="false"><span class="mono" style="color:var(--ink-3);font-size:0.85rem">' + pad(i + 1) + '</span><span class="display-sm">' + esc(f.q) + '</span><span class="qa-plus" aria-hidden="true"></span></button><div class="qa-a"><div><p>' + esc(f.a) + '</p></div></div></div>'; }).join('') +
      '</div></div>' +
    '</div></section>';
  };

  /* ================= ROUTER & TRANSITIONS ================= */
  function parse() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (!h || h === 'home') return { name: 'home' };
    if (h === 'work') return { name: 'work' };
    if (h === 'about') return { name: 'about' };
    if (h === 'process') return { name: 'process' };
    if (h === 'contact') return { name: 'contact' };
    var m = h.match(/^case\/([\w-]+)$/);
    if (m) {
      var p = D().projects.filter(function (x) { return x.slug === m[1]; })[0];
      return p ? { name: 'case', p: p } : { name: 'work' };
    }
    return { name: 'home' };
  }

  function routeLabel(r) {
    if (r.name === 'home') return ['01', D().profile.name];
    if (r.name === 'work') return ['02', 'Selected Work'];
    if (r.name === 'about') return ['03', 'About Me'];
    if (r.name === 'process') return ['04', 'Design Process'];
    if (r.name === 'contact') return ['05', 'Contact'];
    return [r.p.num, r.p.title];
  }

  var curRoute = null, revealIO = null;
  var INIT = {};

  function mount(r) {
    setHover(null);
    curRoute = r;
    view.innerHTML = T[r.name](r) + footer();
    document.title = r.name === 'case'
      ? r.p.title + ' Case Study — ' + D().profile.name
      : D().profile.name + ' — ' + (r.name === 'home' ? 'UI/UX Designer Portfolio' : routeLabel(r)[1]);
    $$('[data-nav]').forEach(function (a) {
      var n = a.getAttribute('data-nav');
      a.classList.toggle('is-on', n === r.name || (n === 'work' && r.name === 'case'));
    });
    window.scrollTo(0, 0);
    if (P) P.hydrate(view);
    if (INIT[r.name]) INIT[r.name](r);
    bindViewCommon();
    startReveals();
  }

  function startReveals() {
    if (revealIO) revealIO.disconnect();
    var els = $$('[data-rv]', view);
    if (RM || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.05 });
    els.forEach(function (el) { revealIO.observe(el); });
  }

  var first = true, busy = false;
  function go() {
    var r = parse();
    closeMenu();
    if (first) {
      first = false;
      mount(r);
      if (RM) { curtain.className = 'curtain'; document.body.classList.remove('is-loading'); return; }
      curtainL.innerHTML = '<span>' + esc(D().profile.name) + '</span>';
      setTimeout(function () {
        curtain.classList.add('anim-out');
        document.body.classList.remove('is-loading');
        setTimeout(function () { curtain.className = 'curtain'; }, 580);
      }, 380);
      return;
    }
    if (busy) return;
    if (RM) { mount(r); return; }
    busy = true;
    var lab = routeLabel(r);
    curtainL.innerHTML = '<span class="c-num">' + esc(lab[0]) + '</span><span>' + esc(lab[1]) + '</span>';
    curtain.className = 'curtain';
    void curtain.offsetWidth;
    curtain.classList.add('anim-in');
    setTimeout(function () {
      mount(r);
      setTimeout(function () {
        curtain.classList.add('anim-out');
        setTimeout(function () { curtain.className = 'curtain'; busy = false; }, 580);
      }, 120);
    }, 460);
  }

  /* ================= VIEW INITIALISERS ================= */
  function bindViewCommon() {
    var topBtn = $('[data-top]', view);
    if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });

    $$('[data-zoom]', view).forEach(function (el) {
      el.addEventListener('click', function () {
        openLightbox(el.getAttribute('data-zoom'), el.getAttribute('data-zoom-cap'));
      });
    });

    $$('[data-edit-project]', view).forEach(function (btn) {
      btn.addEventListener('click', function () { openEditor('projects', btn.getAttribute('data-edit-project')); });
    });
  }

  INIT.home = function () {
    var list = $('#homePjList', view);
    var cards = $$('.pj-card', list);
    var catBtns = $$('[data-home-cat]', view);
    var viewBtns = $$('[data-home-view]', view);

    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-home-cat');
        catBtns.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        cards.forEach(function (c) { c.classList.toggle('is-hidden', cat !== 'All' && c.getAttribute('data-cat') !== cat); });
      });
    });

    viewBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var v = btn.getAttribute('data-home-view');
        viewBtns.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        list.className = 'pj-list view-' + v;
      });
    });

    var procBtns = $$('[data-pstep]', view);
    var detail = $('#homeProcDetail', view);
    procBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-pstep'), 10);
        var st = D().process[i];
        procBtns.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        detail.innerHTML = '<div class="proc-detail-copy"><h3 class="display-sm">' + esc(st.num + '. ' + st.name) + '</h3><p>' + esc(st.summary) + '</p></div><span class="proc-detail-out">' + esc(st.outputs) + '</span>';
      });
    });
  };

  INIT.work = function () {
    var list = $('#wkList', view);
    var rows = $$('.wk-row', list);
    var plates = $$('.wk-stage .plate', view);
    var counter = $('#wkCounter', view);
    var caption = $('#wkCaption', view);
    var state = { cat: 'All', sort: 'order' };

    function visibleRows() { return rows.filter(function (r) { return !r.classList.contains('is-hidden'); }); }
    function activate(slug) {
      rows.forEach(function (r) { r.classList.toggle('is-on', r.getAttribute('data-slug') === slug); });
      list.classList.add('has-active');
      plates.forEach(function (pl) { pl.classList.toggle('is-on', pl.getAttribute('data-wk-slug') === slug); });
      var vis = visibleRows();
      var idx = vis.findIndex(function (r) { return r.getAttribute('data-slug') === slug; });
      var target = rows.find(function (r) { return r.getAttribute('data-slug') === slug; });
      if (counter && vis.length) counter.textContent = pad(Math.max(0, idx) + 1) + ' / ' + pad(vis.length);
      if (caption && target) caption.textContent = target.getAttribute('data-short') || '';
    }
    rows.forEach(function (r) {
      r.addEventListener('pointerenter', function () { activate(r.getAttribute('data-slug')); });
      r.addEventListener('focus', function () { activate(r.getAttribute('data-slug')); });
    });
    function apply() {
      var sorted = rows.slice().sort(function (a, b) {
        if (state.sort === 'az') return (a.getAttribute('data-title') || '').localeCompare(b.getAttribute('data-title') || '');
        if (state.sort === 'cat') return (a.getAttribute('data-cat') || '').localeCompare(b.getAttribute('data-cat') || '');
        return (+a.getAttribute('data-idx')) - (+b.getAttribute('data-idx'));
      });
      sorted.forEach(function (r) {
        list.appendChild(r);
        r.classList.toggle('is-hidden', state.cat !== 'All' && r.getAttribute('data-cat') !== state.cat);
      });
      rows = sorted;
      var vis = visibleRows();
      if (vis[0]) activate(vis[0].getAttribute('data-slug'));
    }
    $$('[data-wk-cat]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        state.cat = b.getAttribute('data-wk-cat');
        $$('[data-wk-cat]', view).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        apply();
      });
    });
    $$('[data-wk-sort]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        state.sort = b.getAttribute('data-wk-sort');
        $$('[data-wk-sort]', view).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        apply();
      });
    });
    if (rows[0]) activate(rows[0].getAttribute('data-slug'));
  };

  INIT['case'] = function (r) {
    if (r.p.slug === 'rangrez-cafe') {
      var tabs = $$('[data-rg-idx]', view);
      var stage = $('#rangrezStage', view);
      var stageImg = $('#rangrezStageImg', view);
      var stageCap = $('#rangrezStageCap', view);
      tabs.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sc = r.p.screens[parseInt(btn.getAttribute('data-rg-idx'), 10)];
          tabs.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
          var src = imgUrl(sc.key);
          stageImg.src = src;
          stageImg.alt = sc.label;
          stageCap.textContent = sc.caption;
          stage.setAttribute('data-zoom', src);
          stage.setAttribute('data-zoom-cap', sc.caption);
        });
      });
    }
  };

  INIT.contact = function () {
    var form = $('#ctForm', view);
    var meas = $('#ctMeasure', view);
    var err = $('#ctErr', view);
    var done = $('#ctDone', view);
    var inputs = $$('.ct-in', form);

    function fit(inp) {
      meas.textContent = inp.value || inp.placeholder;
      inp.style.width = Math.min(Math.max(140, form.clientWidth - 16), meas.offsetWidth + 24) + 'px';
    }
    inputs.forEach(function (inp) {
      fit(inp);
      inp.addEventListener('input', function () { fit(inp); inp.classList.remove('is-err'); err.textContent = ''; });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { inputs.forEach(fit); });

    $$('.ct-chip', form).forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('.ct-chip', form).forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
        chip.classList.add('is-on'); chip.setAttribute('aria-pressed', 'true');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name, email = form.elements.email, note = form.elements.note;
      var topicBtn = $('.ct-chip.is-on', form);
      var bad = [];
      if (!name.value.trim()) { name.classList.add('is-err'); bad.push('your name'); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { email.classList.add('is-err'); bad.push('a valid email'); }
      if (bad.length) { err.textContent = 'Please add ' + bad.join(' and ') + '.'; return; }

      var subject = encodeURIComponent('Portfolio inquiry from ' + name.value.trim() + (topicBtn ? ' — ' + topicBtn.getAttribute('data-v') : ''));
      var bodyText = encodeURIComponent('Hi Maahi,\n\n' + (note.value.trim() || 'I would love to connect.') + '\n\nBest,\n' + name.value.trim() + '\n' + email.value.trim());
      var mailtoHref = 'mailto:' + D().profile.email + '?subject=' + subject + '&body=' + bodyText;

      form.style.display = 'none';
      done.innerHTML = '<p class="kicker" style="color:var(--blue)">Ready to Send</p><h2 class="display-lg">Thanks, ' + esc(name.value.trim().split(' ')[0]) + '!</h2><p class="lead">Your message is ready to send via your email app to <strong>' + esc(D().profile.email) + '</strong>.</p><div class="hero-actions"><a class="btn-primary" href="' + mailtoHref + '">Open in Email App</a><button class="btn-outline" type="button" id="ctReset">Write Another Note</button></div>';
      done.classList.add('is-on');
      $('#ctReset', done).addEventListener('click', function () {
        form.reset();
        $$('.ct-chip', form).forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
        inputs.forEach(fit);
        done.classList.remove('is-on');
        form.style.display = '';
      });
    });

    $$('.qa', view).forEach(function (qa) {
      var q = $('.qa-q', qa);
      q.addEventListener('click', function () {
        var open = !qa.classList.contains('is-open');
        qa.classList.toggle('is-open', open);
        q.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  };

  /* ================= HOVER PREVIEW & CURSOR ================= */
  var hoverEl = null, curOn = false, floatOn = false;
  var mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my, fx = mx, fy = my;

  function setHover(el) {
    if (el === hoverEl) return;
    hoverEl = el;
    if (!el || !FINE) { cur.classList.remove('is-on'); floatEl.classList.remove('is-on'); curOn = floatOn = false; return; }
    var fl = el.getAttribute('data-float');
    if (fl) {
      floatImg.src = imgUrl(fl);
      if (!floatOn) { fx = mx; fy = my; }
      floatEl.classList.add('is-on'); floatOn = true;
    } else { floatEl.classList.remove('is-on'); floatOn = false; }
    var lab = el.getAttribute('data-cur');
    if (lab) {
      curT.textContent = lab;
      if (!curOn) { cx = mx; cy = my; }
      cur.classList.add('is-on'); curOn = true;
    } else { cur.classList.remove('is-on'); curOn = false; }
  }
  document.addEventListener('pointerover', function (e) { setHover(e.target && e.target.closest ? e.target.closest('[data-cur],[data-float]') : null); });
  document.addEventListener('pointerleave', function () { setHover(null); });
  document.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });

  function frame() {
    var y = window.scrollY || 0;
    hdr.classList.toggle('is-scrolled', y > 10);
    if (curOn) { cx += (mx - cx) * 0.24; cy += (my - cy) * 0.24; cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)'; }
    if (floatOn) {
      fx += (mx - fx) * 0.16; fy += (my - fy) * 0.16;
      floatEl.style.transform = 'translate3d(' + clamp(fx + 24, 12, window.innerWidth - 260).toFixed(1) + 'px,' + clamp(fy - 90, 12, window.innerHeight - 196).toFixed(1) + 'px,0)';
    }
    requestAnimationFrame(frame);
  }

  /* ================= MOBILE MENU ================= */
  function closeMenu() {
    if (!menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false'); $('.hdr-menu-t', menuBtn).textContent = 'Menu';
  }
  menuBtn.addEventListener('click', function () {
    var open = !menu.classList.contains('is-open');
    if (!open) { closeMenu(); return; }
    menu.classList.add('is-open'); menu.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true'); $('.hdr-menu-t', menuBtn).textContent = 'Close';
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setTimeout(closeMenu, 30); });

  /* ================= RESUME MODAL & DOWNLOAD ================= */
  function resumeHTML() {
    var data = D(), pr = data.profile;
    return '<div class="resume-sheet">' +
      '<div class="resume-top">' +
        '<div><h2 class="display-lg" style="font-size:2rem">' + esc(pr.name) + '</h2><p style="font-weight:600;color:var(--blue);margin-top:4px">' + esc(pr.title) + '</p></div>' +
        '<div style="text-align:right;font-size:0.88rem;color:var(--ink-2)"><div>' + esc(pr.email) + '</div><div>' + esc(pr.linkedinLabel) + '</div><div>' + esc(pr.location) + '</div></div>' +
      '</div>' +
      '<div class="resume-sec"><h3>Summary</h3><p style="color:var(--ink-2);font-size:0.95rem">' + esc(pr.resumeSummary) + '</p></div>' +
      '<div class="resume-sec"><h3>Skills &amp; Tools</h3><div class="resume-cols">' +
        data.skills.map(function (sk) { return '<div><strong style="font-size:0.88rem">' + esc(sk.category) + '</strong><p style="font-size:0.86rem;color:var(--ink-2);margin-top:4px">' + esc(sk.items.join(', ')) + '</p></div>'; }).join('') +
      '</div></div>' +
      '<div class="resume-sec"><h3>Selected Projects</h3>' +
        data.projects.map(function (p) { return '<div style="margin-bottom:8px"><strong style="font-size:0.94rem">' + esc(p.title + ' — ' + p.subtitle) + '</strong> <span style="font-size:0.82rem;color:var(--ink-3)">(' + esc(p.category + ' · ' + p.duration) + ')</span><p style="font-size:0.86rem;color:var(--ink-2)">' + esc(p.description) + '</p></div>'; }).join('') +
      '</div>' +
      '<div class="resume-sec"><h3>Experience</h3><p style="font-size:0.92rem;color:var(--ink-2)">' + esc(pr.resumeExperience) + '</p></div>' +
      '<div class="resume-sec"><h3>Education</h3><p style="font-size:0.92rem;color:var(--ink-2)">' + esc(pr.resumeEducation) + '</p></div>' +
    '</div>';
  }
  function openResume() { closeMenu(); resumeBody.innerHTML = resumeHTML(); resumeModal.classList.add('is-open'); resumeModal.setAttribute('aria-hidden', 'false'); editorBackdrop.classList.add('is-open'); }
  function closeResume() { resumeModal.classList.remove('is-open'); resumeModal.setAttribute('aria-hidden', 'true'); if (!editorDrawer.classList.contains('is-open')) editorBackdrop.classList.remove('is-open'); }
  function downloadResumeFile() {
    var html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' + esc(D().profile.name) + ' — Resume</title><style>body{font-family:system-ui,-apple-system,sans-serif;max-width:780px;margin:40px auto;padding:0 24px;color:#202020;line-height:1.55}h2{margin:0;font-size:2rem}h3{color:#465BFF;border-bottom:1px solid #ddd;padding-bottom:6px;margin-top:24px}.resume-top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #202020;padding-bottom:16px}.resume-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}</style></head><body>' + resumeHTML() + '</body></html>';
    var blob = new Blob([html], { type: 'text/html' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Maahi-Patel-UX-Resume.html'; document.body.appendChild(a); a.click(); a.remove();
    toast('Downloaded Maahi-Patel-UX-Resume.html');
  }
  $('#resumePrintBtn').addEventListener('click', function () { window.print(); });
  $('#resumeDownloadBtn').addEventListener('click', downloadResumeFile);
  resumeClose.addEventListener('click', closeResume);

  /* ================= PORTFOLIO CUSTOMIZER DRAWER ================= */
  var activeEditorTab = 'profile', activeEditSlug = null;
  function openEditor(tab, slug) {
    closeMenu();
    activeEditorTab = tab || 'profile';
    activeEditSlug = slug || D().projects[0].slug;
    $$('.drawer-tab', editorDrawer).forEach(function (t) { t.classList.toggle('is-on', t.getAttribute('data-etab') === activeEditorTab); });
    renderEditorTab();
    editorDrawer.classList.add('is-open'); editorDrawer.setAttribute('aria-hidden', 'false'); editorBackdrop.classList.add('is-open');
  }
  function closeEditor() {
    editorDrawer.classList.remove('is-open'); editorDrawer.setAttribute('aria-hidden', 'true');
    if (!resumeModal.classList.contains('is-open')) editorBackdrop.classList.remove('is-open');
  }
  editorClose.addEventListener('click', closeEditor);
  editorBackdrop.addEventListener('click', function () { closeEditor(); closeResume(); });
  $$('.drawer-tab', editorDrawer).forEach(function (t) {
    t.addEventListener('click', function () {
      activeEditorTab = t.getAttribute('data-etab');
      $$('.drawer-tab', editorDrawer).forEach(function (x) { x.classList.toggle('is-on', x === t); });
      renderEditorTab();
    });
  });

  function renderEditorTab() {
    var data = D();
    if (activeEditorTab === 'profile') {
      var pr = data.profile;
      editorBody.innerHTML = '' +
        '<div class="edit-group"><p class="kicker">Profile Photo</p><label class="file-btn">Upload Profile Photo<input type="file" accept="image/*" id="edProfilePhoto"></label></div>' +
        '<div class="field"><label>Your Name</label><input id="ep_name" value="' + esc(pr.name) + '"></div>' +
        '<div class="field"><label>Professional Title</label><input id="ep_title" value="' + esc(pr.title) + '"></div>' +
        '<div class="field"><label>Location</label><input id="ep_loc" value="' + esc(pr.location) + '"></div>' +
        '<div class="field"><label>Email</label><input id="ep_email" value="' + esc(pr.email) + '"></div>' +
        '<div class="field"><label>LinkedIn URL</label><input id="ep_li" value="' + esc(pr.linkedin) + '"></div>' +
        '<div class="field"><label>LinkedIn Label</label><input id="ep_lil" value="' + esc(pr.linkedinLabel) + '"></div>' +
        '<div class="field"><label>About Me Intro</label><textarea id="ep_about">' + esc(pr.aboutIntro) + '</textarea></div>' +
        '<div class="field"><label>Resume Experience</label><textarea id="ep_rexp">' + esc(pr.resumeExperience) + '</textarea></div>' +
        '<div class="field"><label>Resume Education</label><input id="ep_redu" value="' + esc(pr.resumeEducation) + '"></div>' +
        '<button class="btn-primary" type="button" id="ep_save">Save Profile Changes</button>';
      $('#edProfilePhoto', editorBody).addEventListener('change', function (e) {
        readAndCompressImage(e.target.files[0], 1100, function (url) { window.setPortfolioMedia('maahi-profile', url); mount(curRoute); toast('Profile photo updated!'); });
      });
      $('#ep_save', editorBody).addEventListener('click', function () {
        pr.name = $('#ep_name').value.trim() || 'Maahi Patel';
        pr.title = $('#ep_title').value.trim();
        pr.location = $('#ep_loc').value.trim();
        pr.email = $('#ep_email').value.trim();
        pr.linkedin = $('#ep_li').value.trim();
        pr.linkedinLabel = $('#ep_lil').value.trim();
        pr.aboutIntro = $('#ep_about').value.trim();
        pr.resumeExperience = $('#ep_rexp').value.trim();
        pr.resumeEducation = $('#ep_redu').value.trim();
        window.savePortfolioData(data); mount(curRoute); toast('Profile saved!');
      });
      return;
    }

    if (activeEditorTab === 'projects') {
      var p = data.projects.filter(function (x) { return x.slug === activeEditSlug; })[0] || data.projects[0];
      editorBody.innerHTML = '' +
        '<div class="field"><label>Select Project</label><select id="pjSelect">' +
          data.projects.map(function (x) { return '<option value="' + esc(x.slug) + '"' + (x.slug === p.slug ? ' selected' : '') + '>' + esc(x.num + ' — ' + x.title) + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="field"><label>My Role</label><input id="pj_role" value="' + esc(p.role) + '"></div>' +
        '<div class="field"><label>Tools Used</label><input id="pj_tools" value="' + esc(p.tools) + '"></div>' +
        '<div class="field"><label>Project Duration (editable placeholder)</label><input id="pj_dur" value="' + esc(p.duration) + '"></div>' +
        '<div class="field"><label>Short Description</label><textarea id="pj_desc">' + esc(p.description) + '</textarea></div>' +
        '<div class="field"><label>Case Study Overview</label><textarea id="pj_ov">' + esc(p.details.overview) + '</textarea></div>' +
        '<button class="btn-primary" type="button" id="pj_save">Save Project Details</button>';
      $('#pjSelect', editorBody).addEventListener('change', function (e) { activeEditSlug = e.target.value; renderEditorTab(); });
      $('#pj_save', editorBody).addEventListener('click', function () {
        p.role = $('#pj_role').value.trim() || p.role;
        p.tools = $('#pj_tools').value.trim() || p.tools;
        p.duration = $('#pj_dur').value.trim() || p.duration;
        p.description = $('#pj_desc').value.trim() || p.description;
        p.details.overview = $('#pj_ov').value.trim() || p.details.overview;
        window.savePortfolioData(data); mount(curRoute); toast('Saved ' + p.title + '!');
      });
      return;
    }

    if (activeEditorTab === 'skills') {
      editorBody.innerHTML = data.skills.map(function (sk, i) {
        return '<div class="field"><label>' + esc(sk.category) + ' (one per line)</label><textarea data-sk-idx="' + i + '">' + esc(sk.items.join('\n')) + '</textarea></div>';
      }).join('') + '<button class="btn-primary" type="button" id="sk_save">Save Skills &amp; Tools</button>';
      $('#sk_save', editorBody).addEventListener('click', function () {
        $$('[data-sk-idx]', editorBody).forEach(function (ta) {
          var i = parseInt(ta.getAttribute('data-sk-idx'), 10);
          data.skills[i].items = ta.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        });
        window.savePortfolioData(data); mount(curRoute); toast('Skills & Tools updated!');
      });
      return;
    }

    editorBody.innerHTML = '<div class="edit-group"><p class="kicker">Export Your Edits</p><p style="font-size:0.9rem;color:var(--ink-2)">Download your customized text and project details as JSON.</p><button class="btn-primary btn-sm" type="button" id="ex_json">Download portfolio-data.json</button></div>' +
      '<div class="edit-group"><p class="kicker">Reset Portfolio</p><p style="font-size:0.9rem;color:var(--ink-2)">Restore defaults for all four projects and profile details.</p><button class="btn-outline btn-sm" type="button" id="ex_reset">Reset to Defaults</button></div>';
    $('#ex_json', editorBody).addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(D(), null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'maahi-portfolio-data.json'; document.body.appendChild(a); a.click(); a.remove();
      toast('Exported maahi-portfolio-data.json');
    });
    $('#ex_reset', editorBody).addEventListener('click', function () {
      window.resetPortfolioData(); mount(curRoute); toast('Portfolio reset to defaults.'); closeEditor();
    });
  }

  /* ================= GLOBAL TRIGGERS ================= */
  document.addEventListener('click', function (e) {
    var rBtn = e.target.closest('[data-open-resume]');
    if (rBtn) { e.preventDefault(); openResume(); return; }
    var eBtn = e.target.closest('[data-open-editor]');
    if (eBtn) { e.preventDefault(); openEditor(eBtn.getAttribute('data-open-editor') || 'profile'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLightbox(); closeMenu(); closeEditor(); closeResume(); setHover(null); }
  });

  window.addEventListener('hashchange', go);
  go();
  requestAnimationFrame(frame);
})();
