/* ==========================================================================
   site-effects.js — Palette Switcher & Motion Polish
   ========================================================================== */

(function () {
  'use strict';

  // ── 1. Saved Theme & Color Shade Initialization ──
  var PALETTES = [
    { id: 'teal',     name: 'Catalytic Teal',  swatch: '#0d7a75', badgeColor: '0d7a75', badgeLabel: '0f3538' },
    { id: 'indigo',   name: 'Royal Indigo',    swatch: '#4f46e5', badgeColor: '4f46e5', badgeLabel: '221e52' },
    { id: 'bordeaux', name: 'Warm Bordeaux',   swatch: '#8c2646', badgeColor: '8c2646', badgeLabel: '421828' },
    { id: 'ocean',    name: 'Fjord Blue',      swatch: '#0369a1', badgeColor: '0369a1', badgeLabel: '102e4a' }
  ];

  function syncVisitorBadge(paletteId) {
    var badge = document.querySelector('footer img[src*="hits.sh"]');
    if (!badge) return;
    var match = PALETTES.find(function (x) { return x.id === paletteId; }) || PALETTES[0];
    badge.src = 'https://hits.sh/sripatijana.github.io.svg?style=flat&label=Visitors&color=' + match.badgeColor + '&labelColor=' + match.badgeLabel;
  }

  var savedPalette = localStorage.getItem('sj_palette') || 'teal';
  document.documentElement.setAttribute('data-palette', savedPalette);

  if (localStorage.getItem('dark') === '1') {
    document.body.classList.add('dark-mode');
  }

  // Ensure any legacy background molecule canvas is removed if present
  var legacyBgCanvas = document.getElementById('molecule-bg');
  if (legacyBgCanvas && legacyBgCanvas.parentNode) {
    legacyBgCanvas.parentNode.removeChild(legacyBgCanvas);
  }

  // ── 2. Inject Scroll Progress Bar into Navbar ──
  var nav = document.querySelector('nav');
  var progressBar = document.getElementById('scroll-progress');
  if (nav && !progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    nav.appendChild(progressBar);
  }

  // ── 3. Inject Compact Color-Shade Switcher Next to Dark Toggle ──
  if (!document.getElementById('palette-picker')) {
    var picker = document.createElement('div');
    picker.id = 'palette-picker';
    picker.className = 'palette-picker';
    picker.setAttribute('aria-label', 'Choose website color shade');

    PALETTES.forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-swatch' + (p.id === savedPalette ? ' is-active' : '');
      btn.setAttribute('data-palette-id', p.id);
      btn.title = 'Shade: ' + p.name;
      btn.setAttribute('aria-label', p.name);
      btn.style.setProperty('--swatch-color', p.swatch);
      btn.addEventListener('click', function () {
        savedPalette = p.id;
        localStorage.setItem('sj_palette', p.id);
        document.documentElement.setAttribute('data-palette', p.id);
        syncVisitorBadge(p.id);
        picker.querySelectorAll('.palette-swatch').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
      });
      picker.appendChild(btn);
    });

    document.body.appendChild(picker);
  }
  syncVisitorBadge(savedPalette);

  // ── 4. Scroll Progress + Cover Parallax ──
  var coverImg = document.getElementById('cover-img') || document.querySelector('.home-cover img');
  function handleScroll() {
    var scrollY = window.scrollY || window.pageYOffset;
    if (progressBar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (scrollY / docH) * 100)) : 0;
      progressBar.style.width = pct + '%';
    }
    if (coverImg && scrollY < 360) {
      coverImg.style.objectPosition = 'center calc(44% + ' + (scrollY * 0.14).toFixed(1) + 'px)';
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ── 5. Staggered Scroll Reveal & Counter ──
  var reveals = document.querySelectorAll('.reveal');
  var counted = false;

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count-to'), 10) || 43;
    var start = performance.now();
    var duration = 1100;
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          var counter = entry.target.querySelector('[data-count-to]');
          if (counter && !counted) {
            counted = true;
            animateCounter(counter);
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ── 6. Spotlight & 3D Tilt on Quick-Nav Cards ──
  document.querySelectorAll('.quicknav-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      var rx = ((y / rect.height) - 0.5) * -5;
      var ry = ((x / rect.width) - 0.5) * 5;
      card.style.transform = 'perspective(650px) translateY(-5px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
})();
