/* ==========================================================================
   ChemStudio — Unified Mobile Hub & Offline PWA Controller
   ========================================================================== */

(function () {
  'use strict';

  var CACHE_NAME = 'chemstudio-pwa-v1';

  var TOOLS = [
    {
      id: 'pka',
      name: 'pKa Toolkit',
      cat: 'Bench & Setup',
      path: '/pka-toolkit/',
      mobileFit: 'Phone + Desktop',
      desc: 'Multi-solvent organic pKa database (DMSO, MeCN, THF, H2O) with 2D structures, equilibrium % deprotonation & bench safety alerts.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#be123c"/><line x1="10" y1="22" x2="38" y2="22" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/><polyline points="33,18 38,22 33,26" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><line x1="38" y1="30" x2="10" y2="30" stroke="#fda4af" stroke-width="2.1" stroke-linecap="round"/><polyline points="15,26 10,30 15,34" fill="none" stroke="#fda4af" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><text x="24" y="15.5" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700" fill="#fff">H⁺</text><text x="24" y="42.5" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="8.5" font-weight="700" fill="#ffe4e6">pKₐ</text></svg>'
    },
    {
      id: 'photoredox',
      name: 'Photoredox Toolkit',
      cat: 'Photoredox & EnT',
      path: '/photoredox-toolkit/',
      mobileFit: 'Phone + Desktop',
      desc: 'Converts redox potentials (SCE, Fc+/Fc, NHE, Ag/AgCl), calculates excited-state potentials, and checks SET ΔG feasibility.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#c2410c"/><circle cx="24" cy="24" r="7" fill="#fff"/><g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><line x1="24" y1="7" x2="24" y2="12"/><line x1="24" y1="36" x2="24" y2="41"/><line x1="7" y1="24" x2="12" y2="24"/><line x1="36" y1="24" x2="41" y2="24"/><line x1="12" y1="12" x2="15.5" y2="15.5"/><line x1="32.5" y1="32.5" x2="36" y2="36"/><line x1="12" y1="36" x2="15.5" y2="32.5"/><line x1="32.5" y1="15.5" x2="36" y2="12"/></g><text x="24" y="27.5" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700" fill="#c2410c">e⁻</text></svg>'
    },
    {
      id: 'named',
      name: 'Named Reactions',
      cat: 'Bench & Setup',
      path: '/Named-Reactions/',
      mobileFit: 'Phone + Desktop',
      desc: 'Curated organic chemistry named reactions with mechanisms, conditions, and synthetic scope.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#2c5f8a"/><polygon points="24,9 37,16.5 37,31.5 24,39 11,31.5 11,16.5" fill="none" stroke="#fff" stroke-width="2.6"/><text x="24" y="29" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" fill="#fff">NR</text></svg>'
    },
    {
      id: 'chemradar',
      name: 'Chem Radar',
      cat: 'Quantum & Writing',
      path: '/chemradar/',
      mobileFit: 'Phone + Desktop',
      desc: 'Live hourly feed of newest ASAP and early-view articles from 30 leading chemistry journals.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0f766e"/><circle cx="24" cy="24" r="14" fill="none" stroke="#fff" stroke-width="2.2" opacity="0.55"/><circle cx="24" cy="24" r="8" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="24" cy="24" r="2.8" fill="#fff"/><path d="M24 24 L35 13" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>'
    },
    {
      id: 'chemdataproof',
      name: 'ChemDataProof',
      cat: 'Quantum & Writing',
      path: '/chemdataproof/',
      mobileFit: 'Phone + Desktop',
      desc: 'Audits NMR and HRMS characterization data in SIs, manuscripts, and theses with annotated Word output.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#1a2e4a"/><path d="M8 33 L14 33 L17 22 L20 33 L23 14 L26 33 L29 27 L32 33 L40 33" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="36" cy="14" r="6" fill="#3fb37f"/><path d="M33.2 14 l2 2 l3.6-3.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    {
      id: 'tripletent',
      name: 'TripletEnT Studio',
      cat: 'Photoredox & EnT',
      path: '/tripletent/',
      mobileFit: 'Tablet / Phone',
      desc: 'Dexter triplet energy transfer (EnT) vs competing SET compatibility matrix, E→Z PSS predictor & [2+2] orthogonality.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0c4a6e"/><line x1="9" y1="15" x2="21" y2="15" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/><line x1="27" y1="23" x2="39" y2="23" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><line x1="9" y1="35" x2="21" y2="35" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/><line x1="27" y1="35" x2="39" y2="35" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/><path d="M19 16 C24 16, 24 22, 29 22" fill="none" stroke="#34d399" stroke-width="2.3" stroke-linecap="round"/><circle cx="29" cy="22" r="2.6" fill="#34d399"/></svg>'
    },
    {
      id: 'quantumfmo',
      name: 'QuantumFMO Studio',
      cat: 'Quantum & Writing',
      path: '/quantumfmo/',
      mobileFit: 'Tablet / Desktop',
      desc: '3D STO-3G quantum secular solver, volumetric orbitals, Fukui & Klopman–Salem regioselectivity, SOMO polarity & BDE predictor.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#5b21b6"/><ellipse cx="24" cy="15" rx="7.5" ry="9" fill="#f87171"/><ellipse cx="24" cy="33" rx="7.5" ry="9" fill="#38bdf8"/><ellipse cx="24" cy="24" rx="16.5" ry="5.5" fill="none" stroke="#e9d5ff" stroke-width="1.6" stroke-dasharray="3 2.5"/><circle cx="24" cy="24" r="3" fill="#fff"/></svg>'
    },
    {
      id: 'rxnopt',
      name: 'RxnOpt Studio',
      cat: 'Optimization & ML',
      path: '/rxnopt/',
      mobileFit: 'Tablet / Desktop',
      desc: 'Closed-loop Bayesian Optimization and HTE plate designer for organic reaction discovery with RDKit structures & Excel I/O.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#4338ca"/><g fill="#fff" opacity="0.45"><circle cx="13" cy="15" r="2.3"/><circle cx="21" cy="15" r="2.3"/><circle cx="13" cy="23" r="2.3"/><circle cx="21" cy="23" r="2.3"/></g><path d="M10 36 Q20 35 26 26 T38 13" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="38" cy="13" r="3.2" fill="#34d399"/></svg>'
    },
    {
      id: 'rxnml',
      name: 'RxnML Studio',
      cat: 'Optimization & ML',
      path: '/rxnml/',
      mobileFit: 'Tablet / Desktop',
      desc: 'Train GP, Random Forest, Gradient Boosting & Sigman ΔΔG‡ ML models on reaction data and screen virtual chiral catalysts.',
      svg: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#065f46"/><path d="M15 15 L25 24 M15 33 L25 24 M25 24 L35 16 M25 24 L35 32" stroke="#a7f3d0" stroke-width="2.2" stroke-linecap="round"/><circle cx="13" cy="15" r="3.6" fill="#34d399"/><circle cx="13" cy="33" r="3.6" fill="#34d399"/><circle cx="25" cy="24" r="4.2" fill="#fff"/><circle cx="36" cy="16" r="3.6" fill="#38bdf8"/><circle cx="36" cy="32" r="3.6" fill="#fbbf24"/></svg>'
    }
  ];

  // State
  var pinned = [];
  try {
    pinned = JSON.parse(localStorage.getItem('cs_pinned') || '["pka","photoredox","named"]');
  } catch (e) {
    pinned = ['pka', 'photoredox', 'named'];
  }

  var cachedStatus = {};
  var activeCat = 'All';
  var activeToolId = null;
  var loadedFrames = {};
  var deferredInstallPrompt = null;

  // ── 1. Register Root Service Worker ──
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).then(function () {
      checkCachedTools();
    }).catch(function () {});
  }

  // ── 2. Theme Toggle ──
  var themeBtn = document.getElementById('cs-theme-btn');
  if (localStorage.getItem('cs_dark') === '1' || localStorage.getItem('dark') === '1') {
    document.body.classList.add('dark');
  }
  function updateThemeBtn() {
    if (themeBtn) themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  }
  updateThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      document.body.classList.toggle('dark');
      localStorage.setItem('cs_dark', document.body.classList.contains('dark') ? '1' : '0');
      updateThemeBtn();
    });
  }

  // ── 3. Online / Offline Status Pill ──
  var netPill = document.getElementById('net-pill');
  var netTxt = document.getElementById('net-txt');
  function syncOnlineStatus() {
    var on = navigator.onLine !== false;
    netPill.classList.toggle('offline', !on);
    netTxt.textContent = on ? 'Online · Offline Ready' : 'Offline Mode';
  }
  window.addEventListener('online', syncOnlineStatus);
  window.addEventListener('offline', syncOnlineStatus);
  syncOnlineStatus();

  // ── 4. Bottom Navigation Switching ──
  var navTabs = document.querySelectorAll('.nav-tab');
  var views = {
    hub: document.getElementById('view-hub'),
    workspace: document.getElementById('view-workspace'),
    pocket: document.getElementById('view-pocket'),
    offline: document.getElementById('view-offline')
  };

  function switchView(viewName) {
    Object.keys(views).forEach(function (k) {
      views[k].classList.toggle('active', k === viewName);
    });
    navTabs.forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-view') === viewName);
    });
    if (viewName === 'offline') {
      checkCachedTools();
    }
  }

  navTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      switchView(tab.getAttribute('data-view'));
    });
  });

  // ── 5. Install Prompt Handling (Android/Desktop beforeinstallprompt + iOS detection) ──
  var installHero = document.getElementById('install-hero');
  var installNowBtn = document.getElementById('btn-install-now');
  var isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  if (isStandalone && installHero) {
    installHero.style.display = 'none';
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installNowBtn) installNowBtn.textContent = 'Install App Now';
    var offBtn = document.getElementById('btn-install-offline-tab');
    if (offBtn) offBtn.style.display = 'inline-flex';
  });

  function triggerInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(function () {
        deferredInstallPrompt = null;
      });
    } else {
      switchView('offline');
    }
  }

  if (installNowBtn) installNowBtn.addEventListener('click', triggerInstall);
  var offInstallBtn = document.getElementById('btn-install-offline-tab');
  if (offInstallBtn) offInstallBtn.addEventListener('click', triggerInstall);

  var syncHeroBtn = document.getElementById('btn-hero-sync');
  if (syncHeroBtn) {
    syncHeroBtn.addEventListener('click', function () {
      switchView('offline');
      syncAllToolsOffline();
    });
  }

  // ── 6. Render Hub Grid & Pinned Tools ──
  var cats = ['All', 'Bench & Setup', 'Photoredox & EnT', 'Optimization & ML', 'Quantum & Writing'];
  var catStrip = document.getElementById('cat-strip');
  cats.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cat-btn' + (c === activeCat ? ' active' : '');
    b.textContent = c === 'All' ? 'All 9 Tools' : c;
    b.addEventListener('click', function () {
      activeCat = c;
      catStrip.querySelectorAll('.cat-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
      renderHub();
    });
    catStrip.appendChild(b);
  });

  document.getElementById('tool-search').addEventListener('input', renderHub);

  function togglePin(id, ev) {
    ev.stopPropagation();
    var idx = pinned.indexOf(id);
    if (idx >= 0) pinned.splice(idx, 1);
    else pinned.push(id);
    localStorage.setItem('cs_pinned', JSON.stringify(pinned));
    renderHub();
  }

  function buildToolCard(t) {
    var isPinned = pinned.indexOf(t.id) !== -1;
    var isCached = !!cachedStatus[t.id];
    var div = document.createElement('article');
    div.className = 'tool-card';
    div.innerHTML =
      '<div class="tool-icon">' + t.svg + '</div>' +
      '<div class="tool-body">' +
        '<div class="tool-top">' +
          '<span class="tool-name">' + t.name + '</span>' +
          '<button type="button" class="pin-btn ' + (isPinned ? 'pinned' : '') + '" title="Pin to Favorites" aria-label="Pin ' + t.name + '">' + (isPinned ? '★' : '☆') + '</button>' +
        '</div>' +
        '<p class="tool-desc">' + t.desc + '</p>' +
        '<div class="tool-badges">' +
          '<span class="mini-badge">' + t.cat + '</span>' +
          '<span class="mini-badge">' + t.mobileFit + '</span>' +
          (isCached ? '<span class="mini-badge cached">✓ Offline</span>' : '') +
        '</div>' +
      '</div>';

    div.querySelector('.pin-btn').addEventListener('click', function (e) {
      togglePin(t.id, e);
    });
    div.addEventListener('click', function () {
      openToolInWorkspace(t.id);
    });
    return div;
  }

  function renderHub() {
    var q = (document.getElementById('tool-search').value || '').toLowerCase().trim();
    var pinnedWrap = document.getElementById('pinned-wrap');
    var pinnedGrid = document.getElementById('pinned-grid');
    var allGrid = document.getElementById('all-tools-grid');

    pinnedGrid.innerHTML = '';
    allGrid.innerHTML = '';

    var filtered = TOOLS.filter(function (t) {
      if (activeCat !== 'All' && t.cat !== activeCat) return false;
      if (!q) return true;
      return (t.name + ' ' + t.cat + ' ' + t.desc).toLowerCase().indexOf(q) !== -1;
    });

    if (!q && activeCat === 'All' && pinned.length > 0) {
      pinnedWrap.style.display = 'block';
      pinned.forEach(function (pid) {
        var t = TOOLS.find(function (x) { return x.id === pid; });
        if (t) pinnedGrid.appendChild(buildToolCard(t));
      });
    } else {
      pinnedWrap.style.display = 'none';
    }

    filtered.forEach(function (t) {
      allGrid.appendChild(buildToolCard(t));
    });
  }

  // ── 7. Embedded Tool Workspace (Preserves State Across Tool Switches!) ──
  var wsSelect = document.getElementById('ws-tool-select');
  var wsStage = document.getElementById('ws-stage');
  var wsEmpty = document.getElementById('ws-empty');
  var wsOpenExt = document.getElementById('ws-open-ext');
  var wsReload = document.getElementById('ws-reload');

  TOOLS.forEach(function (t) {
    var opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.name;
    wsSelect.appendChild(opt);
  });

  wsSelect.addEventListener('change', function () {
    openToolInWorkspace(wsSelect.value);
  });

  document.getElementById('ws-back-hub').addEventListener('click', function () {
    switchView('hub');
  });

  wsReload.addEventListener('click', function () {
    if (activeToolId && loadedFrames[activeToolId]) {
      loadedFrames[activeToolId].src = loadedFrames[activeToolId].src;
    }
  });

  function openToolInWorkspace(toolId) {
    var tool = TOOLS.find(function (x) { return x.id === toolId; });
    if (!tool) return;
    activeToolId = toolId;
    wsSelect.value = toolId;
    wsOpenExt.href = tool.path;
    wsEmpty.style.display = 'none';

    Object.keys(loadedFrames).forEach(function (k) {
      loadedFrames[k].classList.toggle('active', k === toolId);
    });

    if (!loadedFrames[toolId]) {
      // Keep at most 4 live iframes in memory for mobile RAM efficiency
      var keys = Object.keys(loadedFrames);
      if (keys.length >= 4) {
        var oldest = keys[0];
        loadedFrames[oldest].remove();
        delete loadedFrames[oldest];
      }
      var ifr = document.createElement('iframe');
      ifr.className = 'tool-iframe active';
      ifr.src = tool.path;
      ifr.title = tool.name;
      wsStage.appendChild(ifr);
      loadedFrames[toolId] = ifr;
    }

    switchView('workspace');
  }

  // Support deep link ?tool=pka from PWA home-screen shortcuts
  var urlParams = new URLSearchParams(window.location.search);
  var initialTool = urlParams.get('tool');

  // ── 8. Pocket Bench Stoichiometry & Stock-Solution Calculator ──
  var mwIn = document.getElementById('pk-mw');
  var mmolIn = document.getElementById('pk-mmol');
  var eqIn = document.getElementById('pk-eq');
  var purIn = document.getElementById('pk-pur');
  var densIn = document.getElementById('pk-dens');
  var molIn = document.getElementById('pk-molarity');

  function updatePocketCalc() {
    var mw = parseFloat(mwIn.value) || 0;
    var baseMmol = parseFloat(mmolIn.value) || 0;
    var eq = parseFloat(eqIn.value) || 1;
    var purity = Math.max(0.01, Math.min(100, parseFloat(purIn.value) || 100)) / 100;
    var dens = parseFloat(densIn.value) || 0;
    var molarity = parseFloat(molIn.value) || 0;

    var targetMmol = baseMmol * eq;
    var pureMg = targetMmol * mw;
    var weighMg = pureMg / purity;

    document.getElementById('out-mmol').textContent = targetMmol.toFixed(3) + ' mmol';
    document.getElementById('out-mg').textContent = weighMg >= 10 ? weighMg.toFixed(1) + ' mg' : weighMg.toFixed(2) + ' mg';

    if (dens > 0 && mw > 0) {
      var ul = (weighMg / dens); // since mg / (g/mL) = µL!
      document.getElementById('out-ul').textContent = ul >= 100 ? ul.toFixed(0) + ' µL' : ul.toFixed(1) + ' µL';
    } else {
      document.getElementById('out-ul').textContent = 'Enter density';
    }

    if (molarity > 0) {
      var solUl = (targetMmol / molarity) * 1000;
      document.getElementById('out-sol').textContent = solUl >= 1000 ? (solUl / 1000).toFixed(2) + ' mL' : solUl.toFixed(0) + ' µL';
    } else {
      document.getElementById('out-sol').textContent = 'Enter M (optional)';
    }

    var stockHint = document.getElementById('stock-hint');
    if (weighMg > 0 && weighMg < 3.0) {
      var mult = 10;
      stockHint.style.display = 'block';
      stockHint.innerHTML = '<b>Micro-Scale Stock Tip:</b> ' + weighMg.toFixed(2) + ' mg is hard to weigh accurately. Dissolve <b>' + (weighMg * mult).toFixed(1) + ' mg</b> in <b>1000 µL</b> dry solvent and dispense <b>100 µL</b> per reaction.';
    } else {
      stockHint.style.display = 'none';
    }
  }

  [mwIn, mmolIn, eqIn, purIn, densIn, molIn].forEach(function (el) {
    if (el) el.addEventListener('input', updatePocketCalc);
  });
  updatePocketCalc();

  // ── 9. Offline Sync Engine for All 9 Tools ──
  async function checkCachedTools() {
    if (!('caches' in window)) return;
    try {
      var cache = await caches.open(CACHE_NAME);
      for (var i = 0; i < TOOLS.length; i++) {
        var t = TOOLS[i];
        var hit = (await cache.match(t.path)) || (await cache.match(t.path + 'index.html'));
        cachedStatus[t.id] = !!hit;
      }
      renderHub();
      renderSyncChecklist();
    } catch (e) {}
  }

  function renderSyncChecklist() {
    var list = document.getElementById('sync-list');
    if (!list) return;
    list.innerHTML = '';
    TOOLS.forEach(function (t) {
      var ok = !!cachedStatus[t.id];
      var row = document.createElement('div');
      row.className = 'sync-item';
      row.innerHTML =
        '<span><b>' + t.name + '</b> <span style="color:var(--muted);font-size:0.75rem;">(' + t.path + ')</span></span>' +
        '<span class="mini-badge ' + (ok ? 'cached' : '') + '">' + (ok ? '✓ Cached Offline' : 'Not synced yet') + '</span>';
      list.appendChild(row);
    });
  }

  async function syncAllToolsOffline() {
    if (!('caches' in window)) return;
    var btn = document.getElementById('btn-sync-all');
    var statusTxt = document.getElementById('sync-status-txt');
    btn.disabled = true;
    btn.textContent = 'Syncing all 9 tools…';

    try {
      var cache = await caches.open(CACHE_NAME);
      for (var i = 0; i < TOOLS.length; i++) {
        var t = TOOLS[i];
        statusTxt.textContent = 'Caching ' + (i + 1) + ' / ' + TOOLS.length + ': ' + t.name + '…';
        try {
          var res = await fetch(t.path, { cache: 'reload' });
          if (res.ok) {
            var html = await res.clone().text();
            await cache.put(t.path, res);
            cachedStatus[t.id] = true;

            // Also parse & cache relative local scripts and stylesheets inside sibling-repo tools
            var assetRegex = /(?:src|href)=["']([^"']+\.(?:js|css|json|wasm))["']/gi;
            var match;
            var subUrls = [];
            while ((match = assetRegex.exec(html)) !== null) {
              var rawUrl = match[1];
              if (!rawUrl.startsWith('http://') && !rawUrl.startsWith('https://') && !rawUrl.startsWith('//')) {
                var resolved = new URL(rawUrl, window.location.origin + t.path).href;
                subUrls.push(resolved);
              }
            }
            await Promise.allSettled(
              subUrls.map(function (u) {
                return fetch(u).then(function (r) {
                  if (r.ok) return cache.put(u, r);
                });
              })
            );
          }
        } catch (err) {}
        renderSyncChecklist();
      }
      statusTxt.textContent = 'All available tools are synced into your device cache for offline lab use!';
      renderHub();
    } finally {
      btn.disabled = false;
      btn.textContent = '↻ Re-Sync All 9 Tools Offline';
    }
  }

  var syncBtn = document.getElementById('btn-sync-all');
  if (syncBtn) syncBtn.addEventListener('click', syncAllToolsOffline);

  // Boot
  renderHub();
  renderSyncChecklist();
  checkCachedTools();

  if (initialTool) {
    openToolInWorkspace(initialTool);
  }
})();
