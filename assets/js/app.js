(function () {
  'use strict';

  var C = window.BILLET || {};
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ─────────── Invité (lu dans le lien) ─────────── */
  var q = new URLSearchParams(window.location.search);
  var demo = C.invitéDémo || {};
  var nomBrut = (q.get('nom') || demo.nom || '').trim();
  var cat = (q.get('cat') || demo.cat || '').trim();
  var code = (q.get('code') || demo.code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  var codeComplet = (C.prefixeCode || 'MJ27') + '-' + code;

  // « franck FOTSO » → « Franck Fotso » (noms composés compris : Jean-Paul)
  var nom = nomBrut.toLowerCase().replace(/(^|[\s\-'’])(\p{L})/gu, function (m, sep, ch) { return sep + ch.toUpperCase(); });

  var vals = { nom: nom, cat: cat, codeComplet: codeComplet };
  $$('[data-bind]').forEach(function (el) { el.textContent = vals[el.getAttribute('data-bind')] || ''; });
  if (nom) document.title = 'Manuela & Jorel · Invitation de ' + nom;

  /* ─────────── QR code ─────────── */
  // Le QR contient le code d'entrée (ex. MJ27-HS8C), lu par l'application de scan le jour J.
  function qrSvg(text) {
    if (!window.qrcode) return '';
    var qr = window.qrcode(0, 'M'); qr.addData(text); qr.make();
    var n = qr.getModuleCount(), d = '';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += 'M' + c + ' ' + r + 'h1v1h-1z';
    return '<svg viewBox="0 0 ' + n + ' ' + n + '" width="100%" height="100%" shape-rendering="crispEdges" style="display:block" role="img" aria-label="QR code du billet"><path d="' + d + '" fill="#3F322D"/></svg>';
  }
  var svg = qrSvg(codeComplet);
  $$('[data-qr]').forEach(function (el) { el.innerHTML = svg; });

  /* ─────────── Enveloppe ─────────── */
  var env = $('#env'), envBtn = $('#envBtn'), timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  // Verrou de défilement : seulement pour la visionneuse photo.
  // L'enveloppe, elle, ne verrouille jamais la page (c'était la cause des blocages au premier défilement).
  function lock(on) { document.documentElement.classList.toggle('is-locked', on); }

  // Toujours repartir du haut de la page à l'ouverture (pas de position restaurée sous l'enveloppe)
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function openEnvelope() {
    if (env.getAttribute('data-phase') !== 'closed') return;
    clearTimers();
    env.setAttribute('data-phase', 'seal');
    envBtn.setAttribute('aria-label', 'Invitation ouverte');
    if (C.musique && !playing) playMusic();
    window.scrollTo(0, 0);
    later(function () { env.setAttribute('data-phase', 'flaps'); }, 320);
    // Rabats terminés vers 1,85 s : l'enveloppe est retirée aussitôt
    later(function () { env.hidden = true; }, 1900);
  }

  function replay() {
    clearTimers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    later(function () {
      env.setAttribute('data-phase', 'closed');
      envBtn.setAttribute('aria-label', 'Ouvrir l’invitation de Manuela et Jorel');
      env.hidden = false;
      window.scrollTo(0, 0);
    }, 520);
  }

  envBtn.addEventListener('click', openEnvelope);
  $('#replayBtn').addEventListener('click', replay);
  // Enveloppe fermée : la molette ne fait pas défiler la page cachée dessous
  env.addEventListener('wheel', function (e) { if (env.getAttribute('data-phase') === 'closed') e.preventDefault(); }, { passive: false });

  // ?ouvert=1 dans le lien = arrive directement sur le site, sans l'enveloppe
  if (q.get('ouvert') === '1') env.hidden = true;

  /* ─────────── Musique ─────────── */
  var audio = null, playing = false, musicBtn = $('#musicBtn');
  function ensureAudio() { if (!audio) { audio = new Audio(C.musique); audio.loop = true; } }
  function setPlaying(on) {
    playing = on;
    musicBtn.textContent = on ? '❙❙' : '▶';
    musicBtn.setAttribute('aria-label', on ? 'Mettre la musique en pause' : 'Écouter notre chanson');
  }
  function playMusic() { ensureAudio(); setPlaying(true); audio.play().catch(function () { setPlaying(false); }); }
  if (C.musique) {
    $('#musicBar').hidden = false;
    musicBtn.addEventListener('click', function () {
      ensureAudio();
      if (playing) { audio.pause(); setPlaying(false); } else playMusic();
    });
  }

  /* ─────────── Compte à rebours ─────────── */
  var target = new Date(C.dateEvenement || '2027-02-06T09:30:00+01:00').getTime();
  var cd = [$('#cdD'), $('#cdH'), $('#cdM'), $('#cdS')];
  function pad(v) { return (v < 10 ? '0' : '') + v; }
  var last = [];
  function tick() {
    if (document.hidden) return;
    var s = Math.floor(Math.max(0, target - Date.now()) / 1000);
    [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
      .forEach(function (v, i) { var t = pad(v); if (last[i] !== t) { cd[i].textContent = t; last[i] = t; } });
  }
  tick(); setInterval(tick, 1000);
  document.addEventListener('visibilitychange', tick);

  /* ─────────── Agenda (.ics) ─────────── */
  function icsDate(t) { return new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  var ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Manuela et Jorel//Invitation//FR', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT', 'UID:' + codeComplet.toLowerCase() + '@manuela-jorel', 'DTSTAMP:' + icsDate(Date.now()),
    'DTSTART:' + icsDate(target), 'DTEND:' + icsDate(target + 8.5 * 3600 * 1000),
    'SUMMARY:Mariage de Manuela et Jorel', 'LOCATION:' + (C.adresse || '').replace(/,/g, '\\,'),
    'DESCRIPTION:Billet ' + codeComplet + '. A presenter a l entree. Accueil des 9h30.',
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Mariage de Manuela et Jorel demain', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  $('#icsBtn').href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);

  /* ─────────── Copier l'adresse, partager ─────────── */
  function flash(btn, txt) {
    var orig = btn.getAttribute('data-orig') || btn.textContent;
    btn.setAttribute('data-orig', orig);
    btn.textContent = txt;
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.textContent = orig; }, 2200);
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (ok) {
      var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(t); ok();
    });
  }

  var shareBtn = $('#shareBtn');
  shareBtn.addEventListener('click', function () {
    var url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: 'Mariage de Manuela et Jorel', text: 'Mon billet pour le 6 février 2027, à Yaoundé.', url: url }).catch(function () {});
      return;
    }
    var done = function () { flash(shareBtn, 'Copié'); };
    copy(url).then(done, done);
  });

  /* ─────────── Inspirations de tenues ─────────── */
  [['#inspDames', C.inspirationsDames], ['#inspMessieurs', C.inspirationsMessieurs]].forEach(function (p) {
    var a = $(p[0]);
    if (p[1]) a.href = p[1]; else a.hidden = true;
  });
  if (!C.inspirationsDames && !C.inspirationsMessieurs) $('#inspBlock').hidden = true;

  /* ─────────── Hébergement : flèches du slider ─────────── */
  var slider = $('#staySlider'), prevB = $('#stayPrev'), nextB = $('#stayNext'), navTick = false;
  function step() { var c = slider.querySelector('.stay-card'); return c ? c.offsetWidth + 12 : 240; }
  function updateNav() {
    navTick = false;
    var max = slider.scrollWidth - slider.clientWidth - 2;
    prevB.disabled = slider.scrollLeft <= 2;
    nextB.disabled = slider.scrollLeft >= max;
  }
  prevB.addEventListener('click', function () { slider.scrollBy({ left: -step(), behavior: 'smooth' }); });
  nextB.addEventListener('click', function () { slider.scrollBy({ left: step(), behavior: 'smooth' }); });
  slider.addEventListener('scroll', function () { if (!navTick) { navTick = true; requestAnimationFrame(updateNav); } }, { passive: true });
  updateNav();

  /* ─────────── Cadeaux (numéro de compte) ─────────── */
  var gift = C.cadeau || {};
  if (gift.numero) {
    $('#giftBank').textContent = gift.banque || '';
    $('#giftNumber').textContent = gift.numero;
    $('#giftHolder').textContent = gift.titulaire ? 'Au nom de ' + gift.titulaire : '';
    $('#giftInfo').hidden = false;
    $('#giftSoon').hidden = true;
    var giftCopy = $('#giftCopy');
    giftCopy.addEventListener('click', function () {
      var done = function () { flash(giftCopy, 'Numéro copié'); };
      copy(gift.numero).then(done, done);
    });
  }

  var siteLink = $('#siteLink');
  if (C.siteUrl) {
    siteLink.href = C.siteUrl;
    siteLink.textContent = C.siteLabel || C.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
    siteLink.hidden = false;
  }

  /* ─────────── QR plein écran ─────────── */
  var modal = $('#qrModal'), lastFocus = null;
  function openQr() { lastFocus = document.activeElement; modal.hidden = false; $('#qrClose').focus(); }
  function closeQr() { modal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  $$('[data-open-qr]').forEach(function (b) { b.addEventListener('click', openQr); });
  $('#qrClose').addEventListener('click', closeQr);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeQr(); });

  /* ─────────── RSVP (réponse envoyée par WhatsApp) ─────────── */
  var rsvp = '', choice = $('#rsvpChoice'), note = $('#rsvpNote'), msg = $('#rsvpMsg'), send = $('#rsvpSend');
  var waDigits = String(C.whatsapp || '').replace(/[^0-9]/g, '');
  function rsvpHref() {
    var body = rsvp === 'yes'
      ? 'Je serai présent(e) au mariage de Manuela et Jorel le 6 février 2027.'
      : 'Je ne pourrai malheureusement pas être présent(e) le 6 février 2027.';
    var mot = msg.value.trim();
    var text = 'Bonjour, c’est ' + nom + '. ' + body + ' Billet ' + codeComplet + '.' + (mot ? ' ' + mot : '');
    return 'https://wa.me/' + waDigits + '?text=' + encodeURIComponent(text);
  }
  function renderRsvp() {
    var yes = rsvp === 'yes';
    choice.hidden = rsvp !== '';
    note.hidden = rsvp === '';
    $('#rsvpTitle').textContent = yes ? 'Quelle joie' : 'Nous comprenons';
    $('#rsvpSub').textContent = yes ? 'Votre place est gardée, gardez ce billet avec vous' : 'Vous nous manquerez, laissez-nous un mot';
    send.href = rsvpHref();
  }
  $$('[data-rsvp]').forEach(function (b) {
    b.addEventListener('click', function () { rsvp = b.getAttribute('data-rsvp'); renderRsvp(); });
  });
  msg.addEventListener('input', function () { send.href = rsvpHref(); });
  $('#rsvpReset').addEventListener('click', function () { rsvp = ''; renderRsvp(); });

  /* ─────────── Photos en grand ─────────── */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), tiles = $$('.gallery .photo'), cur = 0, lbFrom = null;
  function showPhoto(i) {
    cur = (i + tiles.length) % tiles.length;
    var img = tiles[cur].querySelector('img');
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
  }
  function openLb(i) { lbFrom = document.activeElement; showPhoto(i); lb.hidden = false; lock(true); $('#lbClose').focus(); }
  function closeLb() { lb.hidden = true; lock(false); if (lbFrom && lbFrom.focus) lbFrom.focus(); }
  tiles.forEach(function (t, i) { t.addEventListener('click', function () { openLb(i); }); });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { showPhoto(cur - 1); });
  $('#lbNext').addEventListener('click', function () { showPhoto(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') showPhoto(cur - 1);
    else if (e.key === 'ArrowRight') showPhoto(cur + 1);
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) showPhoto(cur + (dx < 0 ? 1 : -1));
  });

  /* ─────────── Apparition douce au défilement ─────────── */
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
    // Sécurité : une seule vérification peu après l'ouverture (aucun calcul pendant le défilement)
    setTimeout(function () {
      var vh = window.innerHeight, els = $$('.reveal:not(.in)'), tops = els.map(function (el) { return el.getBoundingClientRect().top; });
      els.forEach(function (el, i) { if (tops[i] < vh) { el.classList.add('in'); io.unobserve(el); } });
    }, 1500);
  }
})();
