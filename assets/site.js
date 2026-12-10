/* Cena Studio · site público */
(function () {
  'use strict';

  // Base de dados das candidaturas (Supabase da Cena). Chave pública: só permite inserir.
  var DB_URL = 'https://pwnyitzqdcqcbcbxdxwq.supabase.co';
  var DB_KEY = 'sb_publishable_QXH47CffXv32Hoa2FnTp4A_ktHCHQZw';

  var VIDEOS = [
    { id: 'reel-02', cat: 'reels', badge: 'Reel', title: 'Na loja', sub: 'Kaleb Perfumes', top: 1 },
    { id: 'motion-05', cat: 'motion', badge: 'Motion', title: 'Vídeo de autoridade', sub: 'Motion design', top: 2 },
    { id: 'motion-02', cat: 'motion', badge: 'Motion', title: 'Equipamento', sub: 'Igor França', top: 3 },
    { id: 'motion-01', cat: 'motion', badge: 'Motion', title: 'Vender para o mundo', sub: 'Motion design', top: 4 },
    { id: 'casamento-01', cat: 'casamentos', badge: 'Casamento', title: 'Filme de casamento', sub: 'Casamentos e eventos', wide: true, top: 5 },
    { id: 'reel-04', cat: 'reels', badge: 'Reel', title: 'Na rua', sub: 'Kaleb Perfumes', top: 6 },
    { id: 'reel-01', cat: 'reels', badge: 'Reel', title: 'Como me sequestrar', sub: 'Kaleb Perfumes', top: 7 },
    { id: 'reel-05', cat: 'reels', badge: 'Reel', title: 'Inverno europeu', sub: 'Kaleb Perfumes' },
    { id: 'reel-03', cat: 'reels', badge: 'Reel', title: 'A entrega', sub: 'Kaleb Perfumes' },
    { id: 'reel-06', cat: 'reels', badge: 'Reel', title: 'Reações', sub: 'Kaleb Perfumes' },
    { id: 'motion-03', cat: 'motion', badge: 'Motion', title: 'Objeções', sub: 'Motion design' },
    { id: 'motion-04', cat: 'motion', badge: 'Motion', title: 'Vender para este cliente', sub: 'Motion design' }
  ];

  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  doc.documentElement.classList.remove('no-js');

  /* nav */
  var nav = $('#nav');
  var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 24); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* entrada das secções */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var sibs = $$(':scope > .reveal', el.parentElement);
        var i = Math.max(0, sibs.indexOf(el));
        el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* faixa de marcas: duplica para o loop ficar contínuo */
  var track = $('#marquee-track');
  if (track) {
    $$('img', track).forEach(function (img) {
      var c = img.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.alt = '';
      track.appendChild(c);
    });
  }

  /* parede de vídeos da secção de prova */
  var wall = $('.proof__wall');
  if (wall && !saveData && !reduceMotion) {
    var wallVideos = $$('video', wall);
    var small = window.innerWidth < 820;
    var allowed = wallVideos.filter(function (v, i) { return small ? (i >= 2 && i <= 4) : true; });
    var started = false;
    var wio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          allowed.forEach(function (v, i) {
            if (!v.src) v.src = v.getAttribute('data-src');
            var play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
            if (started) play(); else setTimeout(play, i * 220);
          });
          started = true;
        } else {
          allowed.forEach(function (v) { v.pause(); });
        }
      });
    }, { threshold: 0.12 });
    wio.observe(wall);
  }

  /* portfólio em vídeo */
  var grid = $('#videos');
  var lightbox = $('#lightbox');
  var lbVideo = $('#lightbox-video');

  function card(v) {
    var b = doc.createElement('button');
    b.type = 'button';
    b.className = 'vcard' + (v.wide ? ' vcard--wide' : '');
    b.setAttribute('aria-label', 'Ver vídeo: ' + v.title + ', ' + v.sub);
    b.innerHTML =
      '<img src="/assets/' + v.id + '.jpg" alt="" loading="lazy">' +
      '<span class="pill vcard__badge">' + v.badge + '</span>' +
      '<span class="vcard__play"><svg><use href="#i-play"/></svg></span>' +
      '<span class="vcard__cap"><strong>' + v.title + '</strong><span>' + v.sub + '</span></span>';
    b.addEventListener('click', function () { openVideo(v); });
    if (finePointer && !saveData) {
      var pv = null;
      b.addEventListener('mouseenter', function () {
        if (!pv) {
          pv = doc.createElement('video');
          pv.muted = true; pv.loop = true; pv.playsInline = true; pv.preload = 'auto';
          pv.src = '/assets/' + v.id + '.mp4';
          b.insertBefore(pv, b.children[1]);
        }
        var p = pv.play();
        if (p && p.then) p.then(function () { b.classList.add('is-live'); }).catch(function () {});
      });
      b.addEventListener('mouseleave', function () {
        b.classList.remove('is-live');
        if (pv) pv.pause();
      });
    }
    return b;
  }

  function render(tab) {
    if (!grid) return;
    var list = tab === 'todos'
      ? VIDEOS.filter(function (v) { return v.top; }).sort(function (a, b) { return a.top - b.top; })
      : VIDEOS.filter(function (v) { return v.cat === tab; });
    grid.innerHTML = '';
    list.forEach(function (v) { grid.appendChild(card(v)); });
    grid.scrollLeft = 0;
  }

  $$('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.tab').forEach(function (o) {
        var on = o === t;
        o.classList.toggle('is-on', on);
        o.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      render(t.getAttribute('data-tab'));
    });
  });
  render('todos');

  function openVideo(v) {
    lbVideo.src = '/assets/' + v.id + '.mp4';
    lbVideo.poster = '/assets/' + v.id + '.jpg';
    lightbox.hidden = false;
    doc.body.style.overflow = 'hidden';
    var p = lbVideo.play();
    if (p && p.catch) p.catch(function () {});
  }
  function closeVideo() {
    lbVideo.pause();
    lbVideo.removeAttribute('src');
    lbVideo.load();
    lightbox.hidden = true;
    doc.body.style.overflow = '';
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) { if (e.target !== lbVideo) closeVideo(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lightbox.hidden) closeVideo(); });
  }

  /* cartões de serviço: já deixam o serviço escolhido no formulário */
  var form = $('#form-proposta');
  $$('[data-servico]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!form) return;
      form.elements.servico.value = a.getAttribute('data-servico');
      form.setAttribute('data-origem', 'site-servico');
    });
  });
  $$('a[href="#proposta"]').forEach(function (a) {
    a.addEventListener('click', function () {
      setTimeout(function () {
        if (form && window.innerWidth > 1080) form.elements.nome.focus({ preventScroll: true });
      }, 650);
    });
  });

  /* formulário */
  if (form) {
    var errBox = $('.form__error', form);
    var btn = $('button[type="submit"]', form);
    var done = $('.formcard__done');

    var bad = function (el, on) {
      var f = el.closest('.field') || el.closest('.consent');
      if (f) f.classList.toggle('is-bad', on);
    };
    $$('input,select,textarea', form).forEach(function (el) {
      el.addEventListener('input', function () { bad(el, false); errBox.hidden = true; });
      el.addEventListener('change', function () { bad(el, false); errBox.hidden = true; });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var nome = f.nome.value.trim();
      var email = f.email.value.trim();
      var tel = f.telemovel.value.replace(/[^\d ]/g, '').trim();
      var first = null;
      var check = function (el, ok) { bad(el, !ok); if (!ok && !first) first = el; };

      check(f.nome, nome.length >= 2);
      check(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email));
      check(f.telemovel, tel.replace(/\s/g, '').length >= 7);
      check(f.servico, !!f.servico.value);
      check(f.quando, !!f.quando.value);
      check(f.consentimento, f.consentimento.checked);

      if (first) {
        errBox.textContent = 'Falta preencher os campos marcados.';
        errBox.hidden = false;
        first.focus();
        return;
      }
      if (f.website.value) { showDone(); return; } // armadilha para robôs

      var payload = {
        nome: nome,
        email: email,
        telemovel: f.prefixo.value + ' ' + tel,
        negocio: f.negocio.value.trim() || null,
        servico: f.servico.value,
        quando: f.quando.value,
        mensagem: f.mensagem.value.trim() || null,
        origem: form.getAttribute('data-origem') || 'site-hero',
        pagina: (location.host + location.pathname).slice(0, 300),
        consentimento: true
      };

      btn.disabled = true;
      var label = btn.textContent;
      btn.textContent = 'A enviar...';

      fetch(DB_URL + '/rest/v1/candidaturas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: DB_KEY, Prefer: 'return=minimal' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        showDone();
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = label;
        errBox.innerHTML = 'Não foi possível enviar agora. Tenta de novo ou escreve para <a href="mailto:cenastudiopt@gmail.com" style="text-decoration:underline">cenastudiopt@gmail.com</a>.';
        errBox.hidden = false;
      });
    });

    function showDone() {
      form.hidden = true;
      done.hidden = false;
      done.setAttribute('tabindex', '-1');
      done.focus({ preventScroll: true });
    }
  }
})();
