/* ==========================================================================
   app.js — pKa Toolkit Interactive Engine
   ========================================================================== */

(function () {
  'use strict';

  var REFS = window.PKA_REFS;
  var SOLVENTS = window.PKA_SOLVENTS;
  var SUBSTRATES = window.PKA_SUBSTRATES;
  var BASES = window.PKA_BASES;

  // Curated 1-click real-world lab scenarios
  var PRESETS = [
    { label: "Thiazolium NHC + Cs₂CO₃ (DMSO)", sub: "thiazolium_diip", base: "cs2co3", solv: "DMSO", eq: 0.20, conc: 0.10 },
    { label: "Triazolium NHC + DBU (MeCN)", sub: "triazolium_mes", base: "dbu", solv: "MeCN", eq: 0.20, conc: 0.10 },
    { label: "IMes·HCl + KOtBu (THF)", sub: "imes_hcl", base: "kotbu", solv: "THF", eq: 1.05, conc: 0.10 },
    { label: "Acetophenone + LiHMDS (THF)", sub: "acetophenone", base: "lihmds", solv: "THF", eq: 1.10, conc: 0.20 },
    { label: "Diethyl malonate + DBU (MeCN)", sub: "dem", base: "dbu", solv: "MeCN", eq: 1.10, conc: 0.20 },
    { label: "Phenol + K₂CO₃ (MeCN)", sub: "phenol", base: "k2co3", solv: "MeCN", eq: 1.50, conc: 0.20 },
    { label: "Indole + NaH in DMSO (Hazard!)", sub: "indole_nh", base: "nah", solv: "DMSO", eq: 1.20, conc: 0.20 },
    { label: "Benzothiazole C–H + TMPMgCl·LiCl", sub: "benzothiazole_ch", base: "tmpmgcl", solv: "THF", eq: 1.20, conc: 0.25 }
  ];

  // State
  var state = {
    solv: 'DMSO',
    subId: 'thiazolium_diip',
    baseId: 'cs2co3',
    customSub: false,
    customSubVal: 18.9,
    customBase: false,
    customBaseVal: 21.0,
    equiv: 1.10,
    conc: 0.10,
    subClassFilter: 'All',
    subSortKey: 'DMSO',
    subSortAsc: true,
    baseClassFilter: 'All',
    baseNonNucOnly: false,
    baseSortKey: 'DMSO',
    baseSortAsc: true,
    ladderSolv: 'DMSO'
  };

  // ── Theme Toggle ──
  var themeBtn = document.getElementById('theme-toggle');
  if (localStorage.getItem('pka_dark') === '1' || localStorage.getItem('dark') === '1') {
    document.body.classList.add('dark');
  }
  function syncThemeBtn() {
    if (themeBtn) themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  }
  syncThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      document.body.classList.toggle('dark');
      var isDark = document.body.classList.contains('dark');
      localStorage.setItem('pka_dark', isDark ? '1' : '0');
      syncThemeBtn();
      renderCalculator();
    });
  }

  // ── Header Counts ──
  var subCountEl = document.getElementById('hdr-sub-count');
  var baseCountEl = document.getElementById('hdr-base-count');
  var tabSubCnt = document.getElementById('tab-sub-cnt');
  var tabBaseCnt = document.getElementById('tab-base-cnt');
  if (subCountEl) subCountEl.textContent = SUBSTRATES.length + ' Substrates';
  if (baseCountEl) baseCountEl.textContent = BASES.length + ' Lab Bases';
  if (tabSubCnt) tabSubCnt.textContent = SUBSTRATES.length;
  if (tabBaseCnt) tabBaseCnt.textContent = BASES.length;

  // ── Tab Switching ──
  var tabBtns = document.querySelectorAll('.tab-btn');
  var tabPanels = document.querySelectorAll('.tab-panel');
  function switchTab(tabId) {
    tabBtns.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === tabId); });
    tabPanels.forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + tabId); });
    if (tabId === 'ladder') renderLadder();
  }
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchTab(btn.getAttribute('data-tab'));
    });
  });

  // ── 2D Structure Renderer (SmilesDrawer + Clean Inorganic Fallback) ──
  var smilesDrawer = null;
  function getDrawer(w, h) {
    if (typeof window.SmilesDrawer === 'undefined') return null;
    return new window.SmilesDrawer.Drawer({
      width: w || 290,
      height: h || 136,
      bondThickness: 1.65,
      bondLength: 16,
      shortBondLength: 0.82,
      fontSizeLarge: 7.5,
      fontSizeSmall: 5.2,
      padding: 12,
      compactDrawing: false
    });
  }

  var FORMULA_FALLBACKS = {
    '[H-]': 'Na⁺  :H⁻',
    'O': 'H — O — H',
    'CO': 'CH₃ — OH',
    'CCCC': 'CH₃CH₂CH₂CH₂⁻ Li⁺',
    'CC(C)C': '(CH₃)₃C⁻ Li⁺',
    'O=C([O-])[O-]': 'CO₃²⁻  (2 K⁺ / Cs⁺)',
    'O=P([O-])([O-])[O-]': 'PO₄³⁻  (3 K⁺)',
    'C[O-]': 'CH₃O⁻ Na⁺',
    'CC(C)(C)[O-]': '(CH₃)₃C–O⁻ K⁺'
  };

  function drawStructure(canvasId, smiles, labelFallback) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var isDark = document.body.classList.contains('dark');
    var w = 290, h = 136;

    if (!smiles || FORMULA_FALLBACKS[smiles] || typeof window.SmilesDrawer === 'undefined') {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(FORMULA_FALLBACKS[smiles] || labelFallback || 'Custom value', w / 2, h / 2);
      return;
    }

    var drawer = getDrawer(w, h);
    window.SmilesDrawer.parse(smiles, function (tree) {
      drawer.draw(tree, canvasId, isDark ? 'dark' : 'light', false);
    }, function () {
      drawStructure(canvasId, null, labelFallback);
    });
  }

  // ── Exact Mass-Balance Acid–Base Equilibrium Solver ──
  // SH + B <=> S- + BH+ ;  K = 10^(pKa_BH - pKa_SH) = alpha^2 / ((1 - alpha)*(e - alpha))
  function solveEquilibrium(dpka, equiv) {
    var e = Math.max(0.001, equiv);
    if (dpka > 11) {
      // Essentially irreversible up to limiting reagent
      if (e >= 1.00001) {
        var Kbig = Math.pow(10, Math.min(dpka, 18));
        var rem = 1 / (Kbig * (e - 1));
        return Math.max(0, Math.min(1, 1 - rem));
      } else if (Math.abs(e - 1) <= 0.00001) {
        return Math.max(0, Math.min(1, 1 - Math.pow(10, -dpka / 2)));
      } else {
        return e; // Sub-stoichiometric (catalytic) base quantitatively consumed
      }
    }
    if (dpka < -11) {
      return Math.min(e, Math.sqrt(Math.pow(10, dpka) * e));
    }
    if (Math.abs(dpka) < 1e-7) {
      return e / (1 + e);
    }
    var K = Math.pow(10, dpka);
    var a = K - 1;
    var b = -K * (1 + e);
    var c = K * e;
    var disc = Math.max(0, b * b - 4 * a * c);
    // Stable root selection in [0, min(1, e)]
    var root = (-b - Math.sqrt(disc)) / (2 * a);
    return Math.max(0, Math.min(Math.min(1, e), root));
  }

  function formatPct(alpha) {
    var pct = alpha * 100;
    if (pct > 99.99) return '>99.99%';
    if (pct >= 99.0) return pct.toFixed(2) + '%';
    if (pct >= 1.0) return pct.toFixed(1) + '%';
    if (pct >= 0.001) return pct.toFixed(3) + '%';
    if (pct >= 1e-6) return pct.toExponential(1) + '%';
    return '<0.0001%';
  }

  function formatSci(dpka) {
    if (Math.abs(dpka) <= 3) {
      var val = Math.pow(10, dpka);
      return val >= 10 ? val.toFixed(0) : val >= 1 ? val.toFixed(2) : val.toFixed(3);
    }
    var exp = Math.floor(dpka);
    var mant = Math.pow(10, dpka - exp);
    return mant.toFixed(1) + ' × 10^' + exp;
  }

  // ── Populate Calculator Controls & Presets ──
  var subSelect = document.getElementById('calc-sub');
  var baseSelect = document.getElementById('calc-base');
  var equivInput = document.getElementById('calc-equiv');
  var concInput = document.getElementById('calc-conc');
  var customSubWrap = document.getElementById('custom-sub-wrap');
  var customBaseWrap = document.getElementById('custom-base-wrap');
  var customSubInput = document.getElementById('custom-sub-pka');
  var customBaseInput = document.getElementById('custom-base-pka');

  function populateSelects() {
    // Group substrates by class
    var subGroups = {};
    SUBSTRATES.forEach(function (s) {
      if (!subGroups[s.cls]) subGroups[s.cls] = [];
      subGroups[s.cls].push(s);
    });
    subSelect.innerHTML = '';
    Object.keys(subGroups).forEach(function (cls) {
      var og = document.createElement('optgroup');
      og.label = cls;
      subGroups[cls].forEach(function (s) {
        var v = s.pka[state.solv];
        var opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = s.name + (v !== null && v !== undefined ? '  [' + v + ']' : '  [—]');
        if (s.id === state.subId) opt.selected = true;
        og.appendChild(opt);
      });
      subSelect.appendChild(og);
    });

    // Group bases by class
    var baseGroups = {};
    BASES.forEach(function (b) {
      if (!baseGroups[b.cls]) baseGroups[b.cls] = [];
      baseGroups[b.cls].push(b);
    });
    baseSelect.innerHTML = '';
    Object.keys(baseGroups).forEach(function (cls) {
      var og = document.createElement('optgroup');
      og.label = cls;
      baseGroups[cls].forEach(function (b) {
        var v = b.pkaBH[state.solv];
        var opt = document.createElement('option');
        opt.value = b.id;
        opt.textContent = b.short + ' — ' + b.name + (v !== null && v !== undefined ? '  [' + v + ']' : '  [—]');
        if (b.id === state.baseId) opt.selected = true;
        og.appendChild(opt);
      });
      baseSelect.appendChild(og);
    });
  }

  // Presets bar
  var presetsContainer = document.getElementById('presets-bar');
  if (presetsContainer) {
    PRESETS.forEach(function (pr) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'preset-chip';
      chip.textContent = pr.label;
      chip.addEventListener('click', function () {
        state.subId = pr.sub;
        state.baseId = pr.base;
        state.solv = pr.solv;
        state.equiv = pr.eq;
        state.conc = pr.conc;
        state.customSub = false;
        state.customBase = false;
        equivInput.value = pr.eq;
        concInput.value = pr.conc;
        syncSolventButtons();
        syncCustomUI();
        populateSelects();
        renderCalculator();
      });
      presetsContainer.appendChild(chip);
    });
  }

  function syncSolventButtons() {
    document.querySelectorAll('.solv-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-solv') === state.solv);
    });
  }

  document.querySelectorAll('.solv-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.solv = btn.getAttribute('data-solv');
      syncSolventButtons();
      populateSelects();
      renderCalculator();
    });
  });

  subSelect.addEventListener('change', function () {
    state.subId = subSelect.value;
    renderCalculator();
  });

  baseSelect.addEventListener('change', function () {
    state.baseId = baseSelect.value;
    renderCalculator();
  });

  equivInput.addEventListener('input', function () {
    state.equiv = parseFloat(equivInput.value) || 1.0;
    renderCalculator();
  });

  concInput.addEventListener('input', function () {
    state.conc = parseFloat(concInput.value) || 0.1;
    renderCalculator();
  });

  function syncCustomUI() {
    customSubWrap.style.display = state.customSub ? 'block' : 'none';
    subSelect.style.display = state.customSub ? 'none' : 'block';
    document.getElementById('toggle-custom-sub').textContent = state.customSub ? 'Use database list' : '+ Enter custom pKa';

    customBaseWrap.style.display = state.customBase ? 'block' : 'none';
    baseSelect.style.display = state.customBase ? 'none' : 'block';
    document.getElementById('toggle-custom-base').textContent = state.customBase ? 'Use database list' : '+ Enter custom pKa(BH⁺)';
  }

  document.getElementById('toggle-custom-sub').addEventListener('click', function () {
    state.customSub = !state.customSub;
    syncCustomUI();
    renderCalculator();
  });

  document.getElementById('toggle-custom-base').addEventListener('click', function () {
    state.customBase = !state.customBase;
    syncCustomUI();
    renderCalculator();
  });

  customSubInput.addEventListener('input', function () {
    state.customSubVal = parseFloat(customSubInput.value);
    renderCalculator();
  });

  customBaseInput.addEventListener('input', function () {
    state.customBaseVal = parseFloat(customBaseInput.value);
    renderCalculator();
  });

  // ── Render Calculator & Bench Intelligence ──
  function renderCalculator() {
    var sub = SUBSTRATES.find(function (x) { return x.id === state.subId; }) || SUBSTRATES[0];
    var base = BASES.find(function (x) { return x.id === state.baseId; }) || BASES[0];
    var solvInfo = SOLVENTS[state.solv];

    var pkaSub = state.customSub ? state.customSubVal : sub.pka[state.solv];
    var pkaBase = state.customBase ? state.customBaseVal : base.pkaBH[state.solv];

    // Update Substrate Card
    document.getElementById('sub-card-name').textContent = state.customSub ? 'Custom Substrate' : sub.name;
    document.getElementById('sub-card-pka').textContent = (pkaSub !== null && pkaSub !== undefined && !isNaN(pkaSub)) ? 'pKa ' + pkaSub : 'Unmeasured in ' + state.solv;
    document.getElementById('sub-card-site').textContent = state.customSub ? 'Custom X–H' : sub.proton;
    drawStructure('canvas-sub', state.customSub ? null : sub.smiles, 'Custom Acid (SH)');

    var subMini = document.getElementById('sub-solv-mini');
    if (state.customSub) {
      subMini.innerHTML = '<span>Custom user input</span>';
    } else {
      subMini.innerHTML = ['DMSO', 'MeCN', 'THF', 'H2O'].map(function (sk) {
        var val = sub.pka[sk];
        return '<span class="' + (sk === state.solv ? 'is-cur' : '') + '">' + SOLVENTS[sk].label + ': ' + (val !== null && val !== undefined ? val : '—') + '</span>';
      }).join(' · ');
    }

    // Update Base Card
    document.getElementById('base-card-name').textContent = state.customBase ? 'Custom Base' : base.name;
    document.getElementById('base-card-pka').textContent = (pkaBase !== null && pkaBase !== undefined && !isNaN(pkaBase)) ? 'pKaH ' + pkaBase : 'Unmeasured in ' + state.solv;
    document.getElementById('base-card-nuc').textContent = state.customBase ? 'Custom Base' : base.nuc;
    drawStructure('canvas-base', state.customBase ? null : base.smiles, 'Custom Base (B)');

    var baseMini = document.getElementById('base-solv-mini');
    if (state.customBase) {
      baseMini.innerHTML = '<span>Custom user input</span>';
    } else {
      baseMini.innerHTML = ['DMSO', 'MeCN', 'THF', 'H2O'].map(function (sk) {
        var val = base.pkaBH[sk];
        return '<span class="' + (sk === state.solv ? 'is-cur' : '') + '">' + SOLVENTS[sk].label + ': ' + (val !== null && val !== undefined ? val : '—') + '</span>';
      }).join(' · ');
    }

    var verdictPanel = document.getElementById('verdict-panel');
    var alertsEl = document.getElementById('alerts-stack');
    alertsEl.innerHTML = '';

    // Handle missing experimental measurement in chosen solvent gracefully
    if (pkaSub === null || pkaSub === undefined || isNaN(pkaSub) || pkaBase === null || pkaBase === undefined || isNaN(pkaBase)) {
      verdictPanel.className = 'verdict-panel';
      document.getElementById('rxn-arrow').textContent = '?';
      document.getElementById('dpka-chip').textContent = 'ΔpKa —';

      var bestAlt = ['DMSO', 'THF', 'MeCN', 'H2O'].find(function (sk) {
        var sv = state.customSub ? state.customSubVal : sub.pka[sk];
        var bv = state.customBase ? state.customBaseVal : base.pkaBH[sk];
        return sv !== null && sv !== undefined && bv !== null && bv !== undefined;
      });

      document.getElementById('verdict-headline').innerHTML = 'No primary measurement in ' + solvInfo.label + ' for ' +
        (pkaSub === null || pkaSub === undefined ? sub.name : base.short);
      document.getElementById('verdict-sub').innerHTML = bestAlt
        ? 'Both species have verified literature values in <b>' + SOLVENTS[bestAlt].label + '</b> — <button type="button" class="action-btn" id="jump-best-solv">Switch to ' + SOLVENTS[bestAlt].label + ' →</button>'
        : 'Use "+ Enter custom pKa" above if you want to estimate this combination.';
      document.getElementById('pct-fill').style.width = '0%';
      document.getElementById('m-pct').textContent = '—';
      document.getElementById('m-conc').textContent = '—';
      document.getElementById('m-keq').textContent = '—';
      document.getElementById('m-dg').textContent = '—';

      var jumpBtn = document.getElementById('jump-best-solv');
      if (jumpBtn && bestAlt) {
        jumpBtn.addEventListener('click', function () {
          state.solv = bestAlt;
          syncSolventButtons();
          populateSelects();
          renderCalculator();
        });
      }
      renderRecommendedBases(pkaSub);
      return;
    }

    // Core Thermodynamics
    var dpka = pkaBase - pkaSub;
    var alpha = solveEquilibrium(dpka, state.equiv); // fraction of initial [SH] deprotonated
    var activeMolar = alpha * state.conc;
    var activeMM = activeMolar * 1000;
    var dgKcal = -1.364 * dpka; // at 298.15 K

    document.getElementById('dpka-chip').textContent = 'ΔpKa = ' + (dpka >= 0 ? '+' : '') + dpka.toFixed(1);

    var vClass = 'v-weak';
    var headline = '';
    var subText = '';
    var arrowSym = '⇌';

    var maxPossible = Math.min(1, state.equiv);
    var fracOfLimiting = alpha / maxPossible;

    if (dpka >= 3.0 && state.equiv >= 1.0) {
      vClass = 'v-quant';
      arrowSym = '⟶';
      headline = 'Yes — Quantitative Deprotonation (' + formatPct(alpha) + ')';
      subText = base.short + ' is ' + dpka.toFixed(1) + ' pKa units stronger than ' + (state.customSub ? 'substrate' : sub.name) + ' in ' + solvInfo.label + ' — essentially irreversible stoichiometric deprotonation.';
    } else if (dpka >= 2.5 && state.equiv < 1.0) {
      vClass = 'v-quant';
      arrowSym = '⟶';
      headline = 'Quantitative Catalytic Generation (' + formatPct(alpha) + ' of substrate; ~100% of base used)';
      subText = 'All ' + state.equiv + ' equiv of catalytic ' + base.short + ' converts cleanly into active anion/carbene (' + activeMM.toFixed(1) + ' mM).';
    } else if (alpha >= 0.05) {
      vClass = 'v-eq';
      arrowSym = '⇌';
      headline = 'Substantial Reversible Equilibrium (' + formatPct(alpha) + ' deprotonated)';
      subText = 'Significant equilibrium concentration (' + activeMM.toFixed(2) + ' mM active species) — readily pulled to completion if trapped by an electrophile.';
    } else if (alpha >= 0.00005) {
      vClass = 'v-cat';
      arrowSym = '⥄';
      headline = 'Trace / Catalytic Equilibrium (' + formatPct(alpha) + ' deprotonated)';
      subText = 'Too weak for stoichiometric pre-metalation, but generates ' +
        (activeMM >= 0.01 ? activeMM.toFixed(3) + ' mM' : (activeMM * 1000).toFixed(2) + ' µM') +
        ' active intermediate — viable for fast catalytic cycles (NHC catalysis, Michael, HWE, E1cb).';
    } else {
      vClass = 'v-weak';
      arrowSym = '✕';
      headline = 'No — Base Too Weak (' + formatPct(alpha) + ')';
      subText = 'Uphill by +' + Math.abs(dgKcal).toFixed(1) + ' kcal/mol (' + Math.abs(dpka).toFixed(1) + ' pKa units too weak). Choose one of the recommended stronger bases below.';
    }

    verdictPanel.className = 'verdict-panel ' + vClass;
    document.getElementById('rxn-arrow').textContent = arrowSym;
    document.getElementById('verdict-headline').textContent = headline;
    document.getElementById('verdict-sub').textContent = subText;
    document.getElementById('pct-fill').style.width = Math.max(2, Math.min(100, alpha * 100)).toFixed(1) + '%';

    document.getElementById('m-pct').textContent = formatPct(alpha);
    document.getElementById('m-pct-hint').textContent = 'at ' + state.equiv + ' equiv base';
    document.getElementById('m-conc').textContent = activeMM >= 0.1
      ? activeMM.toFixed(2) + ' mM'
      : activeMM >= 0.0001
        ? (activeMM * 1000).toFixed(2) + ' µM'
        : '<0.1 nM';
    document.getElementById('m-conc-hint').textContent = 'from ' + state.conc + ' M substrate';
    document.getElementById('m-keq').textContent = formatSci(dpka);
    document.getElementById('m-dg').textContent = (dgKcal > 0 ? '+' : '') + dgKcal.toFixed(1) + ' kcal/mol';

    // Update Solvent Scale Number Line (-5 to +55)
    var minS = -5, maxS = 55;
    function toPct(val) {
      return Math.max(2, Math.min(98, ((val - minS) / (maxS - minS)) * 100));
    }
    var floorPct = toPct(solvInfo.floor);
    var ceilPct = toPct(solvInfo.ceiling);
    var winEl = document.getElementById('ruler-window');
    var levEl = document.getElementById('ruler-leveled');
    winEl.style.left = floorPct + '%';
    winEl.style.width = Math.max(0, ceilPct - floorPct) + '%';
    levEl.style.left = ceilPct + '%';
    levEl.style.width = (100 - ceilPct) + '%';

    var pinSub = document.getElementById('pin-sub');
    var pinBase = document.getElementById('pin-base');
    pinSub.style.left = toPct(pkaSub) + '%';
    pinBase.style.left = toPct(pkaBase) + '%';
    document.getElementById('pin-sub-lbl').textContent = 'Acid: ' + pkaSub;
    document.getElementById('pin-base-lbl').textContent = (state.customBase ? 'Base' : base.short) + ': ' + pkaBase;
    document.getElementById('ruler-ceil-txt').textContent = solvInfo.label + ' leveling ceiling: ~' + solvInfo.ceiling;

    // ── Smart Bench Warnings & Insights ──
    var alerts = [];

    // 1. Explosive Hazard: NaH in DMSO
    if (!state.customBase && base.hydride && state.solv === 'DMSO') {
      alerts.push({
        level: 'danger',
        tag: 'Runaway Hazard',
        html: '<b>NaH in DMSO (and DMF/DMAc) can undergo violent exothermic thermal runaway above 25–50 °C!</b> (Yang et al., <i>Org. Process Res. Dev.</i> 2019). Keep strictly cooled or switch to THF + KOtBu / KHMDS where possible.'
      });
    }

    // 2. Pyrophoric / THF cleavage warning for t-BuLi / n-BuLi
    if (!state.customBase && base.strongRLi) {
      if (state.solv === 'THF') {
        alerts.push({
          level: 'warn',
          tag: 'Cryogenic Control',
          html: '<b>' + base.short + ' cleaves THF via α-lithiation above −20 °C</b> (rapidly above −40 °C for t-BuLi). Perform metalation at −78 °C under dry N₂/Ar.'
        });
      }
      if (!state.customSub && (sub.esterLike || sub.electrophilic)) {
        alerts.push({
          level: 'danger',
          tag: 'Chemoselectivity',
          html: '<b>' + base.short + ' is strongly nucleophilic</b> and will attack the carbonyl/ester/nitrile of <b>' + sub.name + '</b> faster than deprotonating! Use a sterically hindered non-nucleophilic amide base (<b>LDA</b>, <b>LiHMDS</b>, or <b>TMPMgCl·LiCl</b>).'
        });
      }
    }

    // 3. Solvent Leveling Warning
    if (pkaBase > solvInfo.ceiling + 0.8 && !(base.hydride && state.solv === 'THF')) {
      alerts.push({
        level: 'warn',
        tag: 'Solvent Leveling',
        html: '<b>' + (state.customBase ? 'This base' : base.short) + ' (pKaH ' + pkaBase + ') exceeds the leveling limit of ' + solvInfo.label + ' (~' + solvInfo.ceiling + ').</b> ' + solvInfo.ceilingNote
      });
    }

    // 4. LDA / NaOMe on sensitive esters
    if (!state.customSub && sub.esterLike && !state.customBase) {
      if (base.id === 'naome') {
        alerts.push({
          level: 'warn',
          tag: 'Transesterification',
          html: '<b>NaOMe</b> will scramble ethyl/tert-butyl/aryl esters into methyl esters unless the ester itself is a methyl ester.'
        });
      } else if (base.id === 'lda') {
        alerts.push({
          level: 'info',
          tag: 'Bench Tip',
          html: 'For unhindered esters, add substrate slowly to <b>LDA at −78 °C</b> to prevent Claisen self-condensation, or use <b>LiHMDS</b> for cleaner selectivity.'
        });
      }
    }

    // 5. Heterogeneous Carbonates / Phosphates Note
    if (!state.customBase && base.heterogeneous && state.solv !== 'H2O') {
      alerts.push({
        level: 'info',
        tag: 'Heterogeneous Base',
        html: '<b>' + base.short + '</b> acts primarily at the solid–liquid interface in ' + solvInfo.label + '. Particle size (freshly ground / 325 mesh), vigorous stirring, and trace water strongly influence reaction rate.'
      });
    }

    // 6. Substrate-specific note & reference
    if (!state.customSub && sub.note) {
      var refObj = REFS[sub.ref];
      var refStr = refObj ? ' <i>(' + refObj.short + ')</i>' : '';
      alerts.push({
        level: 'info',
        tag: 'Substrate Note',
        html: sub.note + refStr
      });
    }

    alerts.forEach(function (al) {
      var div = document.createElement('div');
      div.className = 'bench-alert ' + al.level;
      div.innerHTML = '<span class="alert-badge">' + al.tag + '</span><div>' + al.html + '</div>';
      alertsEl.appendChild(div);
    });

    renderRecommendedBases(pkaSub);
  }

  function renderRecommendedBases(pkaSub) {
    var quantWrap = document.getElementById('rec-quant');
    var catWrap = document.getElementById('rec-cat');
    quantWrap.innerHTML = '';
    catWrap.innerHTML = '';

    if (pkaSub === null || pkaSub === undefined || isNaN(pkaSub)) {
      quantWrap.innerHTML = '<span class="brand-sub">Select a measured solvent to rank bases.</span>';
      catWrap.innerHTML = '<span class="brand-sub">—</span>';
      return;
    }

    var ceiling = SOLVENTS[state.solv].ceiling;
    var candidates = BASES.filter(function (b) {
      var v = b.pkaBH[state.solv];
      return v !== null && v !== undefined && v <= ceiling + 2.0;
    }).sort(function (a, b) {
      return a.pkaBH[state.solv] - b.pkaBH[state.solv];
    });

    // Mildest quantitative bases: dpka >= +2.8
    var quantList = candidates.filter(function (b) {
      return (b.pkaBH[state.solv] - pkaSub) >= 2.8 && !b.strongRLi;
    }).slice(0, 5);

    if (!quantList.length) {
      quantList = candidates.filter(function (b) { return (b.pkaBH[state.solv] - pkaSub) >= 2.8; }).slice(0, 4);
    }

    // Catalytic / reversible bases: dpka between -3.5 and +2.7
    var catList = candidates.filter(function (b) {
      var d = b.pkaBH[state.solv] - pkaSub;
      return d >= -3.5 && d < 2.8;
    }).slice(0, 5);

    function makeBaseChip(b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rec-chip';
      btn.innerHTML = '<span>' + b.short + '</span><code>' + b.pkaBH[state.solv] + '</code>';
      btn.addEventListener('click', function () {
        state.customBase = false;
        state.baseId = b.id;
        syncCustomUI();
        populateSelects();
        renderCalculator();
      });
      return btn;
    }

    if (quantList.length) {
      quantList.forEach(function (b) { quantWrap.appendChild(makeBaseChip(b)); });
    } else {
      quantWrap.innerHTML = '<span class="brand-sub">Exceeds ' + SOLVENTS[state.solv].label + ' leveling limit — switch to THF for strong amide/RLi bases.</span>';
    }

    if (catList.length) {
      catList.forEach(function (b) { catWrap.appendChild(makeBaseChip(b)); });
    } else {
      catWrap.innerHTML = '<span class="brand-sub">No standard bases fall in the mild reversible window in ' + SOLVENTS[state.solv].label + '.</span>';
    }
  }

  // ── Tab 2: Substrates Table + Class Filters + CSV ──
  function heatStyle(val) {
    if (val === null || val === undefined) return '';
    // Acidity color scale: <5 red, 5-15 amber, 15-25 teal, >25 blue/indigo
    if (val < 8) return 'background: rgba(220,38,38,0.12); color: #dc2626;';
    if (val < 18) return 'background: rgba(217,119,6,0.12); color: #b45309;';
    if (val < 27) return 'background: rgba(13,148,136,0.12); color: #0f766e;';
    return 'background: rgba(67,56,202,0.12); color: #4338ca;';
  }

  function initSubClassPills() {
    var wrap = document.getElementById('sub-class-pills');
    var classes = ['All'];
    SUBSTRATES.forEach(function (s) {
      if (classes.indexOf(s.cls) === -1) classes.push(s.cls);
    });
    wrap.innerHTML = '';
    classes.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cls-pill' + (c === state.subClassFilter ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', function () {
        state.subClassFilter = c;
        initSubClassPills();
        renderSubTable();
      });
      wrap.appendChild(b);
    });
  }

  function renderSubTable() {
    var q = (document.getElementById('sub-search').value || '').toLowerCase().trim();
    var rows = SUBSTRATES.filter(function (s) {
      if (state.subClassFilter !== 'All' && s.cls !== state.subClassFilter) return false;
      if (!q) return true;
      return (s.name + ' ' + s.cls + ' ' + s.proton + ' ' + (s.note || '')).toLowerCase().indexOf(q) !== -1;
    });

    var sk = state.subSortKey;
    rows.sort(function (a, b) {
      if (sk === 'name' || sk === 'cls') {
        return state.subSortAsc ? a[sk].localeCompare(b[sk]) : b[sk].localeCompare(a[sk]);
      }
      var va = a.pka[sk], vb = b.pka[sk];
      if (va === null || va === undefined) return 1;
      if (vb === null || vb === undefined) return -1;
      return state.subSortAsc ? va - vb : vb - va;
    });

    var tbody = document.querySelector('#sub-table tbody');
    tbody.innerHTML = '';
    rows.forEach(function (s) {
      var ref = REFS[s.ref];
      var refHtml = ref
        ? '<a href="' + (ref.doi ? 'https://doi.org/' + ref.doi : ref.url) + '" target="_blank" rel="noopener">' + ref.short + '</a>'
        : '—';
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><b>' + s.name + '</b><div class="brand-sub">' + s.cls + '</div></td>' +
        '<td><span class="site-pill">' + s.proton + '</span></td>' +
        ['DMSO', 'MeCN', 'THF', 'H2O'].map(function (solvKey) {
          var val = s.pka[solvKey];
          return '<td class="num">' + (val !== null && val !== undefined
            ? '<span class="pka-heat" style="' + heatStyle(val) + '">' + val + '</span>'
            : '<span class="brand-sub">—</span>') + '</td>';
        }).join('') +
        '<td style="font-size:0.78rem;max-width:260px;">' + (s.note || '') + '</td>' +
        '<td style="white-space:nowrap;font-size:0.78rem;">' + refHtml + '</td>' +
        '<td style="white-space:nowrap;">' +
          '<button type="button" class="action-btn btn-inspect" style="margin-right:4px;">2D</button>' +
          '<button type="button" class="action-btn btn-use-sub">Test Base →</button>' +
        '</td>';

      tr.querySelector('.btn-inspect').addEventListener('click', function () {
        openModal(s.name, s.proton, s.smiles, s.pka, s.note);
      });
      tr.querySelector('.btn-use-sub').addEventListener('click', function () {
        state.customSub = false;
        state.subId = s.id;
        // Switch solvent if unmeasured in current solvent
        if (s.pka[state.solv] === null || s.pka[state.solv] === undefined) {
          var firstAvail = ['DMSO', 'MeCN', 'THF', 'H2O'].find(function (k) { return s.pka[k] !== null; });
          if (firstAvail) state.solv = firstAvail;
        }
        syncSolventButtons();
        syncCustomUI();
        populateSelects();
        renderCalculator();
        switchTab('calc');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      tbody.appendChild(tr);
    });
  }

  document.getElementById('sub-search').addEventListener('input', renderSubTable);
  document.querySelectorAll('#sub-table th[data-sort]').forEach(function (th) {
    th.addEventListener('click', function () {
      var k = th.getAttribute('data-sort');
      if (state.subSortKey === k) state.subSortAsc = !state.subSortAsc;
      else { state.subSortKey = k; state.subSortAsc = true; }
      renderSubTable();
    });
  });

  // ── Tab 3: Bases Table ──
  function initBaseClassPills() {
    var wrap = document.getElementById('base-class-pills');
    var classes = ['All'];
    BASES.forEach(function (b) {
      if (classes.indexOf(b.cls) === -1) classes.push(b.cls);
    });
    wrap.innerHTML = '';
    classes.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cls-pill' + (c === state.baseClassFilter ? ' active' : '');
      btn.textContent = c;
      btn.addEventListener('click', function () {
        state.baseClassFilter = c;
        initBaseClassPills();
        renderBaseTable();
      });
      wrap.appendChild(btn);
    });
  }

  function renderBaseTable() {
    var q = (document.getElementById('base-search').value || '').toLowerCase().trim();
    var nonNuc = document.getElementById('base-nonnuc-chk').checked;
    var rows = BASES.filter(function (b) {
      if (state.baseClassFilter !== 'All' && b.cls !== state.baseClassFilter) return false;
      if (nonNuc && b.nuc.toLowerCase().indexOf('non-nuc') === -1 && b.nuc.toLowerCase().indexOf('hindered') === -1) return false;
      if (!q) return true;
      return (b.name + ' ' + b.short + ' ' + b.cls + ' ' + b.nuc + ' ' + (b.note || '')).toLowerCase().indexOf(q) !== -1;
    });

    var sk = state.baseSortKey;
    rows.sort(function (a, b) {
      if (sk === 'name') return state.baseSortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      var va = a.pkaBH[sk], vb = b.pkaBH[sk];
      if (va === null || va === undefined) return 1;
      if (vb === null || vb === undefined) return -1;
      return state.baseSortAsc ? va - vb : vb - va;
    });

    var tbody = document.querySelector('#base-table tbody');
    tbody.innerHTML = '';
    rows.forEach(function (b) {
      var ref = REFS[b.ref];
      var refHtml = ref
        ? '<a href="' + (ref.doi ? 'https://doi.org/' + ref.doi : ref.url) + '" target="_blank" rel="noopener">' + ref.short + '</a>'
        : '—';
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><b>' + b.short + '</b><div class="brand-sub">' + b.name + '</div></td>' +
        '<td><span class="nuc-pill">' + b.nuc + '</span></td>' +
        ['DMSO', 'MeCN', 'THF', 'H2O'].map(function (solvKey) {
          var val = b.pkaBH[solvKey];
          return '<td class="num">' + (val !== null && val !== undefined
            ? '<span class="pka-heat" style="' + heatStyle(val) + '">' + val + '</span>'
            : '<span class="brand-sub">—</span>') + '</td>';
        }).join('') +
        '<td style="font-size:0.78rem;max-width:260px;">' + (b.note || '') + '</td>' +
        '<td style="white-space:nowrap;font-size:0.78rem;">' + refHtml + '</td>' +
        '<td style="white-space:nowrap;">' +
          '<button type="button" class="action-btn btn-inspect-b" style="margin-right:4px;">2D</button>' +
          '<button type="button" class="action-btn btn-use-base">Use Base →</button>' +
        '</td>';

      tr.querySelector('.btn-inspect-b').addEventListener('click', function () {
        openModal(b.name, 'Conjugate acid: ' + b.conjFormula, b.smiles, b.pkaBH, b.note);
      });
      tr.querySelector('.btn-use-base').addEventListener('click', function () {
        state.customBase = false;
        state.baseId = b.id;
        if (b.pkaBH[state.solv] === null || b.pkaBH[state.solv] === undefined) {
          var firstAvail = ['DMSO', 'THF', 'MeCN', 'H2O'].find(function (k) { return b.pkaBH[k] !== null; });
          if (firstAvail) state.solv = firstAvail;
        }
        syncSolventButtons();
        syncCustomUI();
        populateSelects();
        renderCalculator();
        switchTab('calc');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      tbody.appendChild(tr);
    });
  }

  document.getElementById('base-search').addEventListener('input', renderBaseTable);
  document.getElementById('base-nonnuc-chk').addEventListener('change', renderBaseTable);
  document.querySelectorAll('#base-table th[data-sort]').forEach(function (th) {
    th.addEventListener('click', function () {
      var k = th.getAttribute('data-sort');
      if (state.baseSortKey === k) state.baseSortAsc = !state.baseSortAsc;
      else { state.baseSortKey = k; state.baseSortAsc = true; }
      renderBaseTable();
    });
  });

  // ── CSV Export ──
  document.getElementById('export-sub-csv').addEventListener('click', function () {
    var lines = ['"Name","Class","Acidic Site","pKa(DMSO)","pKa(MeCN)","pKa(THF)","pKa(H2O)","Reference"'];
    SUBSTRATES.forEach(function (s) {
      lines.push([
        '"' + s.name.replace(/"/g, '""') + '"',
        '"' + s.cls + '"',
        '"' + s.proton + '"',
        s.pka.DMSO ?? '',
        s.pka.MeCN ?? '',
        s.pka.THF ?? '',
        s.pka.H2O ?? '',
        '"' + (REFS[s.ref] ? REFS[s.ref].short : '') + '"'
      ].join(','));
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'pka-toolkit-substrates.csv';
    a.click();
  });

  // ── Tab 4: Interactive Visual pKa Ladder ──
  document.querySelectorAll('.ladder-solv-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.ladderSolv = btn.getAttribute('data-lsolv');
      document.querySelectorAll('.ladder-solv-btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      renderLadder();
    });
  });

  function renderLadder() {
    var sk = state.ladderSolv;
    var subs = SUBSTRATES.filter(function (s) { return s.pka[sk] !== null && s.pka[sk] !== undefined; })
      .sort(function (a, b) { return a.pka[sk] - b.pka[sk]; });
    var bases = BASES.filter(function (b) { return b.pkaBH[sk] !== null && b.pkaBH[sk] !== undefined; })
      .sort(function (a, b) { return a.pkaBH[sk] - b.pkaBH[sk]; });

    var subCol = document.getElementById('ladder-subs');
    var baseCol = document.getElementById('ladder-bases');
    subCol.innerHTML = '';
    baseCol.innerHTML = '';

    subs.forEach(function (s) {
      var row = document.createElement('div');
      row.className = 'ladder-row' + (s.id === state.subId ? ' selected' : '');
      row.innerHTML = '<span>' + s.name + '</span><span class="pka-heat" style="' + heatStyle(s.pka[sk]) + '">' + s.pka[sk] + '</span>';
      row.addEventListener('click', function () {
        state.subId = s.id;
        state.solv = sk;
        state.customSub = false;
        syncSolventButtons();
        syncCustomUI();
        populateSelects();
        renderCalculator();
        renderLadder();
      });
      subCol.appendChild(row);
    });

    bases.forEach(function (b) {
      var row = document.createElement('div');
      row.className = 'ladder-row' + (b.id === state.baseId ? ' selected' : '');
      row.innerHTML = '<span class="pka-heat" style="' + heatStyle(b.pkaBH[sk]) + '">' + b.pkaBH[sk] + '</span><span><b>' + b.short + '</b> <span class="brand-sub">(' + b.nuc + ')</span></span>';
      row.addEventListener('click', function () {
        state.baseId = b.id;
        state.solv = sk;
        state.customBase = false;
        syncSolventButtons();
        syncCustomUI();
        populateSelects();
        renderCalculator();
        renderLadder();
      });
      baseCol.appendChild(row);
    });

    var curSub = SUBSTRATES.find(function (x) { return x.id === state.subId; });
    var curBase = BASES.find(function (x) { return x.id === state.baseId; });
    var banner = document.getElementById('ladder-compare-bar');
    if (curSub && curBase && curSub.pka[sk] != null && curBase.pkaBH[sk] != null) {
      var d = curBase.pkaBH[sk] - curSub.pka[sk];
      banner.innerHTML = 'Selected in <b>' + SOLVENTS[sk].label + '</b>: <b>' + curSub.name + '</b> (pKa ' + curSub.pka[sk] + ') + <b>' + curBase.short + '</b> (pKaH ' + curBase.pkaBH[sk] + ') → <b>ΔpKa = ' + (d >= 0 ? '+' : '') + d.toFixed(1) + '</b> (' + formatPct(solveEquilibrium(d, 1.1)) + ' at 1.1 equiv) · <button type="button" class="action-btn" id="ladder-open-calc">Open in Calculator →</button>';
      document.getElementById('ladder-open-calc').addEventListener('click', function () { switchTab('calc'); });
    } else {
      banner.textContent = 'Click any substrate on the left and any base on the right to compare them instantly.';
    }
  }

  // ── Tab 5: Populate Bibliography ──
  var refsList = document.getElementById('refs-list');
  if (refsList) {
    Object.keys(REFS).forEach(function (k) {
      var r = REFS[k];
      var li = document.createElement('li');
      li.style.marginBottom = '0.55rem';
      var link = r.doi ? 'https://doi.org/' + r.doi : r.url;
      li.innerHTML = '<b>' + r.short + ':</b> ' + r.txt + ' <a href="' + link + '" target="_blank" rel="noopener">[Link ↗]</a>';
      refsList.appendChild(li);
    });
  }

  // ── 2D Structure Inspector Modal ──
  var modal = document.getElementById('struct-modal');
  function openModal(title, subtitle, smiles, pkaMap, note) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-sub').textContent = subtitle;
    document.getElementById('modal-note').textContent = note || '';
    document.getElementById('modal-solvs').innerHTML = ['DMSO', 'MeCN', 'THF', 'H2O'].map(function (sk) {
      var v = pkaMap[sk];
      return '<div class="metric-box"><div class="metric-k">' + SOLVENTS[sk].label + '</div><div class="metric-v">' + (v !== null && v !== undefined ? v : '—') + '</div></div>';
    }).join('');
    modal.classList.add('open');
    setTimeout(function () {
      drawStructure('canvas-modal', smiles, title);
    }, 20);
  }

  document.getElementById('modal-close').addEventListener('click', function () {
    modal.classList.remove('open');
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.classList.remove('open');
  });

  // ── Initial Boot ──
  syncSolventButtons();
  syncCustomUI();
  populateSelects();
  initSubClassPills();
  renderSubTable();
  initBaseClassPills();
  renderBaseTable();
  renderCalculator();
})();
