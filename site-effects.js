/* ==========================================================================
   site-effects.js — Floating ChemDraw Molecules Background, Palette Switcher & Motion
   Loads your custom ChemDraw structures from bg-molecules/ (1.png – 4.png),
   automatically removes any white background, adapts dark strokes for Dark Mode,
   and floats them weightlessly across the page.
   ========================================================================== */

(function () {
  'use strict';

  // Add or remove molecule image paths here anytime:
  var MOLECULE_IMAGES = [
    'bg-molecules/1.png',
    'bg-molecules/2.png',
    'bg-molecules/3.png',
    'bg-molecules/4.png'
  ];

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

  // ── 2. Inject Full-Viewport Molecular Background Canvas ──
  var bgCanvas = document.getElementById('molecule-bg');
  if (!bgCanvas) {
    bgCanvas = document.createElement('canvas');
    bgCanvas.id = 'molecule-bg';
    bgCanvas.className = 'molecule-bg-canvas';
    bgCanvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(bgCanvas, document.body.firstChild);
  }

  // ── 3. Inject Scroll Progress Bar into Navbar ──
  var nav = document.querySelector('nav');
  var progressBar = document.getElementById('scroll-progress');
  if (nav && !progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    nav.appendChild(progressBar);
  }

  // ── 4. Inject Compact Color-Shade Switcher Next to Dark Toggle ──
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

  // ── 5. Scroll Progress + Cover Parallax ──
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

  // ── 6. Staggered Scroll Reveal & Counter ──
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

  // ── 7. Spotlight & 3D Tilt on Quick-Nav Cards ──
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

  // ── 8. Load & Process ChemDraw PNGs into Crisp Transparent Light/Dark Sprites ──
  var loadedSprites = [];

  function buildSpritesFromImage(img) {
    var w = img.naturalWidth;
    var h = img.naturalHeight;

    // Downscale ultra-large exports slightly to ~900px max width for silky 60fps + razor-sharp Retina quality
    var maxTexW = 920;
    if (w > maxTexW) {
      var ratio = maxTexW / w;
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }

    var lightCanvas = document.createElement('canvas');
    lightCanvas.width = w;
    lightCanvas.height = h;
    var lCtx = lightCanvas.getContext('2d');
    lCtx.imageSmoothingEnabled = true;
    lCtx.imageSmoothingQuality = 'high';
    lCtx.drawImage(img, 0, 0, w, h);

    var darkCanvas = document.createElement('canvas');
    darkCanvas.width = w;
    darkCanvas.height = h;
    var dCtx = darkCanvas.getContext('2d');

    try {
      var imgData = lCtx.getImageData(0, 0, w, h);
      var src = imgData.data;
      var darkImgData = dCtx.createImageData(w, h);
      var dstDark = darkImgData.data;

      for (var i = 0; i < src.length; i += 4) {
        var r = src[i];
        var g = src[i + 1];
        var b = src[i + 2];
        var a = src[i + 3];

        if (a === 0) {
          dstDark[i + 3] = 0;
          continue;
        }

        // Smoothly strip white / near-white background pixels while preserving colored anti-aliased edges
        var minCh = Math.min(r, g, b);
        var maxCh = Math.max(r, g, b);
        var saturation = maxCh - minCh;
        var lum = 0.299 * r + 0.587 * g + 0.114 * b;

        var newAlpha = a;
        if (lum > 248 && saturation < 12) {
          newAlpha = 0;
        } else if (lum > 232 && saturation < 22) {
          // Feather white halo on anti-aliased stroke edges without thinning bonds
          var factor = (249 - lum) / 17;
          newAlpha = Math.round(a * Math.max(0, Math.min(1, factor)));
        }

        // Darken & enrich bond colors on Light Mode so structures look deeper and sharper
        if (newAlpha > 0) {
          src[i]     = Math.round(r * 0.74);
          src[i + 1] = Math.round(g * 0.74);
          src[i + 2] = Math.round(b * 0.74);
        }
        src[i + 3] = newAlpha;

        // Build Dark-Mode sprite: lift near-black wedges/carbonyls & very dark navy text so they glow cleanly on dark backgrounds
        if (newAlpha > 0) {
          var dr = r, dg = g, db = b;
          if (lum < 55 && saturation < 45) {
            // Black stereochemical wedges & =O bonds -> soft luminous ice-slate
            dr = 226;
            dg = 238;
            db = 245;
          } else if (b > 100 && r < 55 && g < 55) {
            // Dark navy 'Ph' -> bright sky-indigo
            dr = 135;
            dg = 175;
            db = 255;
          } else {
            // Slightly brighten teal, purple, and red bonds for dark backdrop legibility
            dr = Math.min(255, Math.round(r * 1.18 + 22));
            dg = Math.min(255, Math.round(g * 1.18 + 22));
            db = Math.min(255, Math.round(b * 1.18 + 22));
          }
          dstDark[i] = dr;
          dstDark[i + 1] = dg;
          dstDark[i + 2] = db;
          dstDark[i + 3] = newAlpha;
        }
      }

      lCtx.putImageData(imgData, 0, 0);
      dCtx.putImageData(darkImgData, 0, 0);
    } catch (err) {
      // Fallback if canvas pixel read is ever restricted
      dCtx.drawImage(img, 0, 0, w, h);
    }

    return {
      light: lightCanvas,
      dark: darkCanvas,
      aspect: w / h,
      w: w,
      h: h
    };
  }

  // ── 9. Floating Molecule Scene Setup & Animation ──
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ctx = bgCanvas.getContext('2d');
  var floaters = [];
  var pointer = { x: -9999, y: -9999 };
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeScene() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    bgCanvas.width = w * dpr;
    bgCanvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    populateFloaters();
  }

  function populateFloaters() {
    if (!loadedSprites.length) return;
    var w = window.innerWidth;
    var h = window.innerHeight;

    // Distribute molecules across well-balanced screen zones so they frame the page without clumping
    var zones = w >= 900 ? [
      { cx: 0.14, cy: 0.20 },
      { cx: 0.85, cy: 0.22 },
      { cx: 0.16, cy: 0.56 },
      { cx: 0.84, cy: 0.58 },
      { cx: 0.22, cy: 0.87 },
      { cx: 0.78, cy: 0.88 },
      { cx: 0.50, cy: 0.38 },
      { cx: 0.50, cy: 0.76 }
    ] : [
      { cx: 0.24, cy: 0.18 },
      { cx: 0.76, cy: 0.38 },
      { cx: 0.25, cy: 0.64 },
      { cx: 0.75, cy: 0.86 }
    ];

    floaters = [];
    for (var i = 0; i < zones.length; i++) {
      var sprite = loadedSprites[i % loadedSprites.length];
      var z = zones[i];

      // Scale wide linear structures (e.g. Vitamin E / Cholesterol) wider than compact polycycles
      var baseWidth = sprite.aspect > 2.4
        ? (w < 640 ? 210 : 320)
        : (w < 640 ? 155 : 230);

      var jitterX = (Math.random() - 0.5) * (w * 0.08);
      var jitterY = (Math.random() - 0.5) * (h * 0.08);

      // Center-zone molecules stay slightly softer so text readability stays effortless
      var isCenterZone = Math.abs(z.cx - 0.5) < 0.15;

      floaters.push({
        sprite: sprite,
        x: z.cx * w + jitterX,
        y: z.cy * h + jitterY,
        vx: (Math.random() > 0.5 ? 1 : -1) * (0.12 + Math.random() * 0.14),
        vy: (Math.random() > 0.5 ? 1 : -1) * (0.09 + Math.random() * 0.12),
        drawW: baseWidth * (0.92 + Math.random() * 0.18),
        baseTilt: (Math.random() - 0.5) * 0.24, // Gentle upright tilt (-7 deg to +7 deg) so atom labels never flip upside-down!
        swayAmp: 0.04 + Math.random() * 0.045,
        swaySpeed: 0.00045 + Math.random() * 0.00035,
        bobAmp: 6 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        opacity: isCenterZone ? 0.27 : 0.40
      });
    }
  }

  window.addEventListener('mousemove', function (e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', function () {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  window.addEventListener('resize', resizeScene);

  // Load all ChemDraw PNGs
  var pending = MOLECULE_IMAGES.length;
  MOLECULE_IMAGES.forEach(function (srcUrl, idx) {
    var img = new Image();
    img.onload = function () {
      loadedSprites[idx] = buildSpritesFromImage(img);
      pending--;
      if (pending <= 0) {
        loadedSprites = loadedSprites.filter(Boolean);
        resizeScene();
        requestAnimationFrame(animate);
      }
    };
    img.onerror = function () {
      pending--;
      if (pending <= 0) {
        loadedSprites = loadedSprites.filter(Boolean);
        resizeScene();
        requestAnimationFrame(animate);
      }
    };
    img.src = srcUrl;
  });

  function animate(now) {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var isDark = document.body.classList.contains('dark-mode');

    ctx.clearRect(0, 0, w, h);

    for (var i = 0; i < floaters.length; i++) {
      var f = floaters[i];

      if (!prefersReduced) {
        f.x += f.vx;
        f.y += f.vy;

        // Soft cursor interaction
        var dx = pointer.x - f.x;
        var dy = pointer.y - f.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 210 && dist > 1) {
          var push = (1 - dist / 210) * 0.45;
          f.x -= (dx / dist) * push;
          f.y -= (dy / dist) * push;
        }

        // Smooth wrap-around with generous padding so structures glide seamlessly off/on screen
        var padX = f.drawW * 0.65;
        var padY = (f.drawW / f.sprite.aspect) * 0.65 + 30;
        if (f.x < -padX) f.x = w + padX;
        if (f.x > w + padX) f.x = -padX;
        if (f.y < -padY) f.y = h + padY;
        if (f.y > h + padY) f.y = -padY;
      }

      var bobY = prefersReduced ? 0 : Math.sin(now * f.swaySpeed * 1.4 + f.phase) * f.bobAmp;
      var angle = prefersReduced ? f.baseTilt : f.baseTilt + Math.sin(now * f.swaySpeed + f.phase) * f.swayAmp;
      var drawH = f.drawW / f.sprite.aspect;
      var tex = isDark ? f.sprite.dark : f.sprite.light;

      ctx.save();
      ctx.globalAlpha = isDark ? f.opacity * 1.08 : f.opacity;
      ctx.translate(f.x, f.y + bobY);
      ctx.rotate(angle);
      ctx.drawImage(tex, -f.drawW / 2, -drawH / 2, f.drawW, drawH);
      ctx.restore();
    }

    if (!prefersReduced) {
      requestAnimationFrame(animate);
    }
  }
})();
