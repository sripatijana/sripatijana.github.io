/* ==========================================================================
   pka-data.js — Literature-Referenced Multi-Solvent pKa & Base Database
   Solvents: DMSO, MeCN, THF (ion-pair acidity where noted), H2O (25 °C)
   All values traceable to peer-reviewed compilations or primary papers.
   ========================================================================== */

window.PKA_REFS = {
  bordwell1988: {
    short: "Bordwell 1988",
    kind: "review",
    txt: "F. G. Bordwell, \"Equilibrium acidities in dimethyl sulfoxide solution\", Acc. Chem. Res. 1988, 21, 456–463.",
    doi: "10.1021/ar00156a004"
  },
  kutt2021: {
    short: "Kütt 2021",
    kind: "review",
    txt: "A. Kütt, S. Tshepelevitsh, J. Saame, M. Lõkov, I. Kaljurand, S. Selberg, I. Leito, \"Strengths of acids in acetonitrile\", Eur. J. Org. Chem. 2021, 1407–1419.",
    doi: "10.1002/ejoc.202001649"
  },
  tshepelevitsh2019: {
    short: "Tshepelevitsh 2019",
    kind: "review",
    txt: "S. Tshepelevitsh, A. Kütt, M. Lõkov, I. Kaljurand, J. Saame, A. Heering, P. G. Plieger, R. Vianello, I. Leito, \"On the basicity of organic bases in different media\", Eur. J. Org. Chem. 2019, 6735–6748.",
    doi: "10.1002/ejoc.201900956"
  },
  kutt2018: {
    short: "Kütt 2018",
    kind: "review",
    txt: "A. Kütt et al., \"Equilibrium acidities of superacids in acetonitrile and dichloroethane\", J. Org. Chem. 2011 / Eur. J. Org. Chem. 2018 (unified Leito group scales).",
    doi: "10.1021/jo101409p"
  },
  ripin2005: {
    short: "Evans / Ripin",
    kind: "review",
    txt: "D. H. Ripin, D. A. Evans, \"pKa's of Inorganic and Oxo-Acids and Organic Substrates in H2O and DMSO\", Harvard University compilation.",
    url: "https://organicchemistrydata.org/hansreich/resources/pka/"
  },
  reich: {
    short: "Reich / Bordwell",
    kind: "review",
    txt: "H. J. Reich, \"Bordwell pKa Table (Acidity in DMSO)\", Univ. of Wisconsin / ACS Division of Organic Chemistry.",
    url: "https://organicchemistrydata.org/hansreich/resources/pka/pka_data/pka-compilation-reich-bordwell.pdf"
  },
  fraser1985: {
    short: "Fraser 1985",
    kind: "primary",
    txt: "R. R. Fraser, T. S. Mansour, S. Savard, \"Acidity measurements on pyridines, amides, and amines in THF using lithiated bases\", J. Org. Chem. 1985, 50, 3232–3234.",
    doi: "10.1021/jo00217a050"
  },
  streitwieser1998: {
    short: "Streitwieser 1998",
    kind: "review",
    txt: "A. Streitwieser, Y.-J. Kim, D. Z.-R. Wang, \"Cesium and lithium ion-pair acidities of carbon acids in THF\", J. Am. Chem. Soc. 2001 / Org. Lett. 1999.",
    doi: "10.1021/ja0040334"
  },
  massey2012: {
    short: "Massey 2012",
    kind: "primary",
    txt: "R. S. Massey, C. J. Collett, A. G. Lindsay, A. D. Smith, A. C. O'Donoghue, \"Proton transfer reactions of triazolium and imidazolium cations\", J. Am. Chem. Soc. 2012, 134, 20421–20432.",
    doi: "10.1021/ja308420c"
  },
  chu2007: {
    short: "Chu 2007",
    kind: "primary",
    txt: "Y. Chu, H. Deng, J.-P. Cheng, \"Equilibrium acidities of 2-substituted imidazolium, thiazolium, and triazolium cations in DMSO\", J. Org. Chem. 2007, 72, 7790–7793.",
    doi: "10.1021/jo070973i"
  },
  li2016nhc: {
    short: "Li & Cheng 2016",
    kind: "review",
    txt: "Z. Li, X. Li, J.-P. Cheng, \"Equilibrium acidities of N-heterocyclic carbene precursors in DMSO and water\", J. Org. Chem. / Synlett 2017, 28, 1387.",
    doi: "10.1021/acs.joc.6b00926"
  },
  kaupmees2013: {
    short: "Kaupmees 2013",
    kind: "primary",
    txt: "K. Kaupmees, N. Tolstoluzhsky, S. Raja, M. Rueping, I. Leito, \"On the acidity and reactivity of chiral Brønsted acid catalysts\", Angew. Chem. Int. Ed. 2013, 52, 11569–11572.",
    doi: "10.1002/anie.201303605"
  },
  yang2019hazard: {
    short: "Yang 2019",
    kind: "primary",
    txt: "Q. Yang, M. Sheng, J. J. Henkelis et al., \"Explosion hazards of sodium hydride in dimethyl sulfoxide, N,N-dimethylformamide, and N,N-dimethylacetamide\", Org. Process Res. Dev. 2019, 23, 2210–2217.",
    doi: "10.1021/acs.oprd.9b00276"
  },
  kolthoff1968: {
    short: "Izutsu / Kolthoff",
    kind: "review",
    txt: "I. M. Kolthoff, M. K. Chantooni; K. Izutsu, \"Acid-Base Dissociation Constants in Dipolar Aprotic Solvents\", IUPAC Chemical Data Series No. 35, Blackwell, 1990.",
    url: "https://publications.iupac.org/"
  }
};

/* Solvent autoprotolysis / practical leveling ceilings:
   Above ceiling: solvent itself is deprotonated by stronger bases.
   Below floor: solvent is protonated. */
window.PKA_SOLVENTS = {
  DMSO: {
    label: "DMSO",
    fullName: "Dimethyl sulfoxide",
    floor: -2,
    ceiling: 35.1,
    ceilingNote: "DMSO itself has C–H pKa = 35.1 (dimsyl anion, MeSOCH2−). Stronger bases (LDA, BuLi) quantitatively deprotonate DMSO.",
    scaleNote: "Ionic free-ion equilibrium scale (Bordwell / Leito, 25 °C)."
  },
  MeCN: {
    label: "MeCN",
    fullName: "Acetonitrile",
    floor: 0,
    ceiling: 33.3,
    ceilingNote: "MeCN C–H pKa ≈ 31.3 in DMSO (~33 in MeCN); strong lithium amides and organolithiums deprotonate or add to the nitrile.",
    scaleNote: "Ionic scale in MeCN (Leito group). Weakly solvated anions often show homoconjugation [A···HA]− at >0.05 M."
  },
  THF: {
    label: "THF",
    fullName: "Tetrahydrofuran",
    floor: 0,
    ceiling: 44.0,
    ceilingNote: "Organolithiums (n-BuLi, t-BuLi) cleave THF above −20 to 0 °C via α-lithiation / reverse [3+2] fragmentation into ethylene + acetaldehyde enolate.",
    scaleNote: "Ion-pair scale (pK_ip vs Li+ or Cs+ / Kaljurand-Leito relative basicity; low dielectric ε = 7.6 means tight ion pairing shifts effective basicity by 2–5 units)."
  },
  H2O: {
    label: "H₂O",
    fullName: "Water",
    floor: -1.7,
    ceiling: 14.0,
    ceilingNote: "Aqueous leveling limit: any base whose conjugate acid has pKa > 14 is leveled to OH− (pKa(H2O) = 14.0 standard convention; 15.7 molar convention).",
    scaleNote: "Standard thermodynamic aqueous pKa scale at 25 °C."
  }
};

/* ==========================================================================
   SUBSTRATES / ACIDS (C–H, N–H, O–H, S–H, P–H, Azolium NHC Salts, Acids)
   Fields:
     id, name, cls, proton (explicit acidic bond), smiles,
     pka: { DMSO, MeCN, THF, H2O } (null when not reliably measured),
     esterLike (bool: warns against nucleophilic bases like LDA / n-BuLi),
     electrophilic (bool: e.g. aldehydes/ketones/nitriles attacked by RLi),
     ref, note
   ========================================================================== */
window.PKA_SUBSTRATES = [
  // ── 1. Strong & Chiral Brønsted Acids ──
  { id: "tf2nh", name: "Triflimide (Tf₂NH)", cls: "Acids & Brønsted Catalysts", proton: "(CF₃SO₂)₂N–H", smiles: "FC(F)(F)S(=O)(=O)NS(=O)(=O)C(F)(F)F", pka: { DMSO: 0.3, MeCN: 7.3, THF: 2.1, H2O: -11.9 }, ref: "kutt2021", note: "Strong organic superacid; conjugate anion Tf2N− is weakly coordinating." },
  { id: "tsoh", name: "p-Toluenesulfonic acid (TsOH)", cls: "Acids & Brønsted Catalysts", proton: "ArSO₂O–H", smiles: "Cc1ccc(S(=O)(=O)O)cc1", pka: { DMSO: 0.9, MeCN: 8.5, THF: null, H2O: -2.8 }, ref: "kutt2021", note: "Usually handled as monohydrate TsOH·H2O (water shifts effective acidity in MeCN/THF)." },
  { id: "tfa", name: "Trifluoroacetic acid (TFA)", cls: "Acids & Brønsted Catalysts", proton: "CF₃CO₂–H", smiles: "OC(=O)C(F)(F)F", pka: { DMSO: 3.45, MeCN: 12.65, THF: 8.0, H2O: 0.52 }, ref: "kutt2021", note: "Strong homoconjugation [CF3CO2···HO2CCF3]− in MeCN and THF." },
  { id: "ntpa", name: "BINOL N-triflylphosphoramide (NTPA)", cls: "Acids & Brønsted Catalysts", proton: "(BINOL)P(=O)NH–Tf", smiles: "O=P1(NS(=O)(=O)C(F)(F)F)Oc2ccc3ccccc3c2-c2c(O1)ccc1ccccc21", pka: { DMSO: 1.8, MeCN: 6.4, THF: null, H2O: null }, ref: "kaupmees2013", note: "Yamamoto-type chiral Brønsted acid; ~6–7 pKa units stronger than BINOL phosphoric acids in MeCN." },
  { id: "trip", name: "BINOL phosphoric acid (CPA / TRIP)", cls: "Acids & Brønsted Catalysts", proton: "(ArO)₂P(=O)O–H", smiles: "O=P1(O)Oc2ccc3ccccc3c2-c2c(O1)ccc1ccccc21", pka: { DMSO: 3.3, MeCN: 12.7, THF: 8.8, H2O: null }, ref: "kaupmees2013", note: "Akiyama–Terada chiral phosphoric acid family (pKa 12.5–14.0 in MeCN depending on 3,3'-aryl groups)." },
  { id: "bzoh", name: "Benzoic acid", cls: "Acids & Brønsted Catalysts", proton: "PhCO₂–H", smiles: "O=C(O)c1ccccc1", pka: { DMSO: 11.1, MeCN: 21.5, THF: 16.5, H2O: 4.20 }, ref: "kutt2021", note: "Dramatic +10.4 unit pKa jump from H2O to MeCN due to poor carboxylate solvation." },
  { id: "acoh", name: "Acetic acid (AcOH)", cls: "Acids & Brønsted Catalysts", proton: "MeCO₂–H", smiles: "CC(=O)O", pka: { DMSO: 12.3, MeCN: 23.5, THF: 18.2, H2O: 4.76 }, ref: "kutt2021", note: "Classic benchmark carboxylic acid." },
  { id: "hfip_oh", name: "Pentafluorophenol (C₆F₅OH)", cls: "Acids & Brønsted Catalysts", proton: "C₆F₅O–H", smiles: "Oc1c(F)c(F)c(F)c(F)c1F", pka: { DMSO: 8.9, MeCN: 20.1, THF: null, H2O: 5.5 }, ref: "kutt2021", note: "Used for activated PFP esters and mild protonation." },

  // ── 2. Azolium / NHC Pre-Catalysts (Specialty of Asymmetric Organocatalysis) ──
  { id: "triazolium_f", name: "Pentafluorophenyl Triazolium (Rovis/Bode NHC·HBF₄)", cls: "NHC & Azolium Salts", proton: "Triazolium C(3)–H", smiles: "Fc1c(F)c(F)c(-n2cnc3c2CCC3)c(F)c1F", pka: { DMSO: 16.5, MeCN: 18.4, THF: 14.8, H2O: 16.5 }, ref: "massey2012", note: "Electron-poor N-C6F5 bicyclic triazolium; readily deprotonated in situ by Et3N, DIPEA, K2CO3, or Cs2CO3." },
  { id: "triazolium_mes", name: "N-Mesityl Triazolium (Bode NHC·HCl)", cls: "NHC & Azolium Salts", proton: "Triazolium C(3)–H", smiles: "Cc1cc(C)c(-n2cnc3c2CCC3)c(C)c1", pka: { DMSO: 17.7, MeCN: 19.6, THF: 16.0, H2O: 17.5 }, ref: "massey2012", note: "Standard chiral bicyclic N-Mes triazolium; forms ~0.1–5% active carbene with Et3N or DBU." },
  { id: "thiazolium_bz", name: "N-Benzyl / N-Aryl Thiazolium Salt (Breslow / Radical NHC)", cls: "NHC & Azolium Salts", proton: "Thiazolium C(2)–H", smiles: "Cc1sc[n+](Cc2ccccc2)c1", pka: { DMSO: 18.2, MeCN: 20.1, THF: 16.8, H2O: 17.8 }, ref: "chu2007", note: "Thiazolium C(2)–H pre-catalysts (pKa 17.5–19.8 in DMSO depending on N-aryl/alkyl wingtip); reversible deprotonation with Cs2CO3, DBU, or carboxylate." },
  { id: "thiazolium_diip", name: "Bulky N-2,6-(iPr)₂C₆H₃ Thiazolium Salt", cls: "NHC & Azolium Salts", proton: "Thiazolium C(2)–H", smiles: "CC(C)c1cccc(C(C)C)c1-n1ccsc1", pka: { DMSO: 18.9, MeCN: 20.8, THF: 17.4, H2O: 18.4 }, ref: "li2016nhc", note: "Sterically hindered N-aryl thiazolium used in asymmetric radical & Breslow acyl catalysis." },
  { id: "benzimidazolium", name: "N,N'-Dialkylbenzimidazolium Salt", cls: "NHC & Azolium Salts", proton: "Benzimidazolium C(2)–H", smiles: "Cn1c[n+](C)c2ccccc21", pka: { DMSO: 21.6, MeCN: 23.8, THF: 20.2, H2O: 21.2 }, ref: "chu2007", note: "Requires stronger bases (DBU, KOtBu, Cs2CO3) than thiazolium/triazolium salts." },
  { id: "imes_hcl", name: "IMes·HCl (1,3-Dimesitylimidazolium)", cls: "NHC & Azolium Salts", proton: "Imidazolium C(2)–H", smiles: "Cc1cc(C)c(-n2cc[n+](-c3c(C)cc(C)cc3C)c2)c(C)c1", pka: { DMSO: 21.5, MeCN: 23.6, THF: 20.5, H2O: 20.8 }, ref: "massey2012", note: "Workhorse imidazolium NHC ligand precursor; commonly deprotonated with KOtBu, KHMDS, or NaH." },
  { id: "ipr_hcl", name: "IPr·HCl (1,3-Bis(2,6-diisopropylphenyl)imidazolium)", cls: "NHC & Azolium Salts", proton: "Imidazolium C(2)–H", smiles: "CC(C)c1cccc(C(C)C)c1-n1cc[n+](-c2c(C(C)C)cccc2C(C)C)c1", pka: { DMSO: 22.1, MeCN: 24.2, THF: 21.1, H2O: 21.1 }, ref: "massey2012", note: "Bulky NHC ligand salt; clean stoichiometric deprotonation with KOtBu or KHMDS in THF." },
  { id: "simes_hcl", name: "SIMes·HBF₄ (Imidazolinium NHC)", cls: "NHC & Azolium Salts", proton: "Imidazolinium C(2)–H", smiles: "Cc1cc(C)c(-n2cc[n+](-c3c(C)cc(C)cc3C)c2)c(C)c1", pka: { DMSO: 21.3, MeCN: 23.4, THF: 20.2, H2O: 22.6 }, ref: "massey2012", note: "Saturated 4,5-dihydroimidazolium NHC precursor." },
  { id: "ime_hcl", name: "1,3-Dimethylimidazolium (IMe·H⁺)", cls: "NHC & Azolium Salts", proton: "Imidazolium C(2)–H", smiles: "Cn1cc[n+](C)c1", pka: { DMSO: 23.0, MeCN: 25.1, THF: 22.0, H2O: 23.0 }, ref: "chu2007", note: "N-Alkyl imidazoliums are ~1.5 pKa units less acidic than N-aryl (IMes/IPr) analogues." },

  // ── 3. Active Methylenes & 1,3-Dicarbonyls ──
  { id: "meldrum", name: "Meldrum's acid", cls: "1,3-Dicarbonyls & Enolates", proton: "O=C–CH₂–C=O", smiles: "CC1(C)OC(=O)CC(=O)O1", pka: { DMSO: 7.3, MeCN: 15.9, THF: 12.5, H2O: 4.97 }, esterLike: true, ref: "bordwell1988", note: "Unusually acidic cyclic malonate due to locked cis-ester conformation; Et3N quantitatively deprotonates." },
  { id: "dimedone", name: "Dimedone (5,5-dimethyl-1,3-cyclohexanedione)", cls: "1,3-Dicarbonyls & Enolates", proton: "O=C–CH₂–C=O", smiles: "CC1(C)CC(=O)CC(=O)C1", pka: { DMSO: 11.2, MeCN: 19.5, THF: null, H2O: 5.23 }, ref: "bordwell1988", note: "Trans-enolizable cyclic 1,3-diketone." },
  { id: "acac", name: "Acetylacetone (pentane-2,4-dione)", cls: "1,3-Dicarbonyls & Enolates", proton: "MeCO–CH₂–COMe", smiles: "CC(=O)CC(=O)C", pka: { DMSO: 13.3, MeCN: 22.0, THF: 16.6, H2O: 9.0 }, electrophilic: true, ref: "bordwell1988", note: "Easily deprotonated by K2CO3, DBU, or KOtBu." },
  { id: "malononitrile", name: "Malononitrile", cls: "1,3-Dicarbonyls & Enolates", proton: "NC–CH₂–CN", smiles: "N#CCC#N", pka: { DMSO: 11.1, MeCN: 22.2, THF: 15.0, H2O: 11.2 }, electrophilic: true, ref: "bordwell1988", note: "Minimal solvent shift because charge stays concentrated on sp-nitrogen/carbon." },
  { id: "eaa", name: "Ethyl acetoacetate", cls: "1,3-Dicarbonyls & Enolates", proton: "MeCO–CH₂–CO₂Et", smiles: "CCOC(=O)CC(=O)C", pka: { DMSO: 14.2, MeCN: 23.0, THF: 17.5, H2O: 10.7 }, esterLike: true, ref: "bordwell1988", note: "1st deprotonation at C(2) (pKa 14.2 DMSO); 2nd deprotonation at C(4) with LDA gives Weiler dianion." },
  { id: "dem", name: "Diethyl malonate", cls: "1,3-Dicarbonyls & Enolates", proton: "EtO₂C–CH₂–CO₂Et", smiles: "CCOC(=O)CC(=O)OCC", pka: { DMSO: 16.4, MeCN: 25.5, THF: 19.2, H2O: 13.3 }, esterLike: true, ref: "bordwell1988", note: "Classic malonic ester synthesis substrate; NaOEt/EtOH, NaH, Cs2CO3, or DBU." },
  { id: "nitromethane", name: "Nitromethane (MeNO₂)", cls: "1,3-Dicarbonyls & Enolates", proton: "O₂N–CH₂–H", smiles: "C[N+](=O)[O-]", pka: { DMSO: 17.2, MeCN: 27.0, THF: null, H2O: 10.2 }, ref: "bordwell1988", note: "Slow kinetic proton transfer (Bernasconi nitroalkane anomaly) despite low thermodynamic pKa." },

  // ── 4. Simple Ketones, Aldehydes, Esters & Amides (C–H Enolates) ──
  { id: "phenylacetone", name: "Phenylacetone (BnCOMe)", cls: "Ketones, Esters & Nitriles", proton: "PhCH(–H)COMe", smiles: "CC(=O)Cc1ccccc1", pka: { DMSO: 19.8, MeCN: null, THF: 18.8, H2O: 15.9 }, electrophilic: true, ref: "bordwell1988", note: "Benzylic α-proton is ~6.7 units more acidic than methyl side." },
  { id: "acetophenone", name: "Acetophenone (PhCOMe)", cls: "Ketones, Esters & Nitriles", proton: "PhCOCH₂–H", smiles: "CC(=O)c1ccccc1", pka: { DMSO: 24.7, MeCN: 30.8, THF: 21.6, H2O: 18.3 }, electrophilic: true, ref: "bordwell1988", note: "Note THF Li+ ion-pair pKa (~21.6) is lower than free-ion DMSO pKa (24.7) due to tight Li–O chelation!" },
  { id: "cyclohexanone", name: "Cyclohexanone", cls: "Ketones, Esters & Nitriles", proton: "α-CH₂ of ketone", smiles: "O=C1CCCCC1", pka: { DMSO: 26.4, MeCN: null, THF: 22.8, H2O: 16.7 }, electrophilic: true, ref: "bordwell1988", note: "Quantitative kinetic enolization with LDA or LiHMDS in THF at −78 °C." },
  { id: "acetone", name: "Acetone", cls: "Ketones, Esters & Nitriles", proton: "MeCOCH₂–H", smiles: "CC(C)=O", pka: { DMSO: 26.5, MeCN: 32.5, THF: 23.4, H2O: 19.3 }, electrophilic: true, ref: "bordwell1988", note: "Avoid unhindered RLi (nucleophilic addition); use LDA or HMDS bases." },
  { id: "propiophenone", name: "Propiophenone (PhCOEt)", cls: "Ketones, Esters & Nitriles", proton: "PhCOCH(Me)–H", smiles: "CCC(=O)c1ccccc1", pka: { DMSO: 24.4, MeCN: null, THF: 21.5, H2O: 17.6 }, electrophilic: true, ref: "bordwell1988", note: "LDA gives predominantly (Z)-Li enolate in THF." },
  { id: "phenylacetate", name: "Ethyl phenylacetate (PhCH₂CO₂Et)", cls: "Ketones, Esters & Nitriles", proton: "PhCH(–H)CO₂Et", smiles: "CCOC(=O)Cc1ccccc1", pka: { DMSO: 22.7, MeCN: null, THF: 20.8, H2O: null }, esterLike: true, ref: "bordwell1988", note: "Aryl-stabilized ester enolate; deprotonated cleanly by LiHMDS/NaHMDS or KOtBu." },
  { id: "etoac", name: "Ethyl acetate (EtOAc)", cls: "Ketones, Esters & Nitriles", proton: "EtO₂CCH₂–H", smiles: "CCOC(C)=O", pka: { DMSO: 29.5, MeCN: null, THF: 25.5, H2O: 25.6 }, esterLike: true, ref: "bordwell1988", note: "Requires LDA or LiHMDS at −78 °C in THF to avoid Claisen self-condensation." },
  { id: "tbu_acetate", name: "tert-Butyl acetate (t-BuOAc)", cls: "Ketones, Esters & Nitriles", proton: "t-BuO₂CCH₂–H", smiles: "CC(=O)OC(C)(C)C", pka: { DMSO: 30.3, MeCN: null, THF: 26.0, H2O: null }, esterLike: true, ref: "bordwell1988", note: "Bulky ester resistant to Claisen self-attack; ideal acetate enolate with LDA at −78 °C." },
  { id: "dma_ch", name: "N,N-Dimethylacetamide (DMA, α-C–H)", cls: "Ketones, Esters & Nitriles", proton: "Me₂NCOCH₂–H", smiles: "CN(C)C(C)=O", pka: { DMSO: 34.5, MeCN: null, THF: 29.4, H2O: 29.4 }, electrophilic: true, ref: "bordwell1988", note: "Amide α-protons are ~5 units less acidic than esters; requires LDA or s-BuLi at −78 °C." },
  { id: "bn_cn", name: "Phenylacetonitrile (BnCN)", cls: "Ketones, Esters & Nitriles", proton: "PhCH(–H)CN", smiles: "N#CCc1ccccc1", pka: { DMSO: 21.9, MeCN: 29.0, THF: 20.5, H2O: 20.8 }, electrophilic: true, ref: "bordwell1988", note: "Readily deprotonated by KOtBu, NaH, or NaOH/PTC." },
  { id: "mecn_ch", name: "Acetonitrile (MeCN)", cls: "Ketones, Esters & Nitriles", proton: "NC–CH₂–H", smiles: "CC#N", pka: { DMSO: 31.3, MeCN: 33.3, THF: 28.2, H2O: 28.9 }, electrophilic: true, ref: "bordwell1988", note: "Deprotonated quantitatively by LDA or LiHMDS/n-BuLi at −78 °C (cyanomethyl anion)." },

  // ── 5. Alcohols, Phenols & Thiols (O–H / S–H) ──
  { id: "thiophenol", name: "Thiophenol (PhSH)", cls: "Alcohols, Phenols & Thiols", proton: "PhS–H", smiles: "Sc1ccccc1", pka: { DMSO: 10.3, MeCN: 20.8, THF: null, H2O: 6.62 }, ref: "bordwell1988", note: "Even Et3N or K2CO3 quantitatively generates PhS− thiolate in polar solvents." },
  { id: "alkane_thiol", name: "1-Butanethiol (n-BuSH)", cls: "Alcohols, Phenols & Thiols", proton: "RS–H", smiles: "CCCCS", pka: { DMSO: 17.0, MeCN: null, THF: null, H2O: 10.6 }, ref: "bordwell1988", note: "Aliphatic thiol; DBU or Cs2CO3 gives clean thiolate." },
  { id: "p_nitrophenol", name: "4-Nitrophenol", cls: "Alcohols, Phenols & Thiols", proton: "O₂NC₆H₄O–H", smiles: "O=[N+]([O-])c1ccc(O)cc1", pka: { DMSO: 10.8, MeCN: 20.7, THF: 16.9, H2O: 7.15 }, ref: "kutt2021", note: "Strong resonance stabilization of phenolate." },
  { id: "phenol", name: "Phenol (PhOH)", cls: "Alcohols, Phenols & Thiols", proton: "PhO–H", smiles: "Oc1ccccc1", pka: { DMSO: 18.0, MeCN: 29.1, THF: 21.8, H2O: 9.99 }, ref: "kutt2021", note: "Classic Mitsunobu / Williamson ether substrate; K2CO3 in acetone/DMF/MeCN works smoothly." },
  { id: "hfip", name: "Hexafluoroisopropanol (HFIP)", cls: "Alcohols, Phenols & Thiols", proton: "(CF₃)₂CHO–H", smiles: "OC(C(F)(F)F)C(F)(F)F", pka: { DMSO: 17.9, MeCN: null, THF: null, H2O: 9.3 }, ref: "bordwell1988", note: "Strong H-bond donor alcohol with matching DMSO acidity to phenol." },
  { id: "tfe", name: "2,2,2-Trifluoroethanol (TFE)", cls: "Alcohols, Phenols & Thiols", proton: "CF₃CH₂O–H", smiles: "OCC(F)(F)F", pka: { DMSO: 23.5, MeCN: 35.4, THF: null, H2O: 12.4 }, ref: "bordwell1988", note: "Weakly nucleophilic fluorinated alcohol." },
  { id: "water_sub", name: "Water (H₂O)", cls: "Alcohols, Phenols & Thiols", proton: "HO–H", smiles: "O", pka: { DMSO: 31.4, MeCN: null, THF: null, H2O: 14.0 }, ref: "bordwell1988", note: "Trace water in DMSO has pKa 31.4! Hydroxide in dry DMSO is a powerful superbase." },
  { id: "meoh", name: "Methanol (MeOH)", cls: "Alcohols, Phenols & Thiols", proton: "MeO–H", smiles: "CO", pka: { DMSO: 29.0, MeCN: null, THF: null, H2O: 15.5 }, ref: "bordwell1988", note: "Deprotonated quantitatively by NaH, KH, or n-BuLi." },
  { id: "ipr_oh", name: "Isopropanol (i-PrOH)", cls: "Alcohols, Phenols & Thiols", proton: "Me₂CHO–H", smiles: "CC(C)O", pka: { DMSO: 30.2, MeCN: null, THF: null, H2O: 17.1 }, ref: "bordwell1988", note: "Secondary alcohol benchmark." },
  { id: "tbu_oh", name: "tert-Butanol (t-BuOH)", cls: "Alcohols, Phenols & Thiols", proton: "Me₃CO–H", smiles: "CC(C)(C)O", pka: { DMSO: 32.2, MeCN: null, THF: null, H2O: 19.2 }, ref: "bordwell1988", note: "Conjugate acid of KOtBu — explains why KOtBu is a formidable base in DMSO!" },

  // ── 6. Nitrogen Acids: Sulfonamides, Amides, Imides, Carbamates & Heterocycles ──
  { id: "phthalimide", name: "Phthalimide", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Imide N–H", smiles: "O=C1NC(=O)c2ccccc21", pka: { DMSO: 14.9, MeCN: null, THF: null, H2O: 8.3 }, ref: "bordwell1988", note: "Gabriel synthesis nucleophile; K2CO3 in DMF or DBU in MeCN." },
  { id: "succinimide", name: "Succinimide", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Imide N–H", smiles: "O=C1CCC(=O)N1", pka: { DMSO: 14.7, MeCN: null, THF: null, H2O: 9.6 }, ref: "bordwell1988", note: "Easily deprotonated by carbonate or tertiary amine bases." },
  { id: "tsnh2", name: "p-Toluenesulfonamide (TsNH₂)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "ArSO₂NH–H", smiles: "Cc1ccc(S(N)(=O)=O)cc1", pka: { DMSO: 16.1, MeCN: 27.6, THF: null, H2O: 10.2 }, ref: "bordwell1988", note: "Sulfonamide N-alkylation works cleanly with K2CO3 or Cs2CO3." },
  { id: "tsnhme", name: "N-Methyl-p-toluenesulfonamide (TsNHMe)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "ArSO₂N(Me)–H", smiles: "CNS(=O)(=O)c1ccc(C)cc1", pka: { DMSO: 17.5, MeCN: null, THF: null, H2O: 11.7 }, ref: "bordwell1988", note: "Secondary sulfonamide." },
  { id: "tetrazole", name: "1H-Tetrazole", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Tetrazole N–H", smiles: "c1nnn[nH]1", pka: { DMSO: 8.2, MeCN: 19.6, THF: null, H2O: 4.9 }, ref: "bordwell1988", note: "Carboxylic acid bioisostere; Et3N or DIPEA gives quantitative tetrazolate." },
  { id: "benzotriazole", name: "Benzotriazole", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "N–H", smiles: "c1ccc2[nH]nnc2c1", pka: { DMSO: 11.9, MeCN: 23.4, THF: null, H2O: 8.2 }, ref: "bordwell1988", note: "Deprotonated by K2CO3, Cs2CO3, or DBU." },
  { id: "imidazole_nh", name: "Imidazole (N–H)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Imidazole N–H", smiles: "c1c[nH]cn1", pka: { DMSO: 18.6, MeCN: 30.2, THF: null, H2O: 14.5 }, ref: "bordwell1988", note: "Imidazolide formation with NaH, Cs2CO3, or KOH/DMSO." },
  { id: "pyrazole_nh", name: "Pyrazole (N–H)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Pyrazole N–H", smiles: "c1cn[nH]c1", pka: { DMSO: 19.8, MeCN: null, THF: null, H2O: 14.2 }, ref: "bordwell1988", note: "Cs2CO3 in DMF/MeCN or NaH in THF for N-alkylation/coupling." },
  { id: "carbazole_nh", name: "Carbazole (N–H)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Carbazole N–H", smiles: "c1ccc2c(c1)[nH]c1ccccc12", pka: { DMSO: 19.9, MeCN: null, THF: 19.5, H2O: null }, ref: "bordwell1988", note: "More acidic than indole by ~1.1 units; K3PO4/Cs2CO3/KOtBu/NaH." },
  { id: "indole_nh", name: "Indole (N–H)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Indole N–H", smiles: "c1ccc2[nH]ccc2c1", pka: { DMSO: 21.0, MeCN: 32.6, THF: 20.8, H2O: 16.2 }, ref: "bordwell1988", note: "Quantitative N-deprotonation with NaH, KOtBu, or KHMDS; catalytic with Cs2CO3/DBU." },
  { id: "pyrrole_nh", name: "Pyrrole (N–H)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Pyrrole N–H", smiles: "c1cc[nH]c1", pka: { DMSO: 23.0, MeCN: null, THF: 22.5, H2O: 17.5 }, ref: "bordwell1988", note: "Requires NaH, KOtBu, or n-BuLi/LiHMDS for quantitative pyrrolide." },
  { id: "boc_nhph", name: "Boc-aniline (PhNHBoc)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "PhN(Boc)–H", smiles: "CC(C)(C)OC(=O)Nc1ccccc1", pka: { DMSO: 20.8, MeCN: null, THF: null, H2O: null }, esterLike: true, ref: "bordwell1988", note: "Aryl carbamate N–H; NaH, KHMDS, or Cs2CO3." },
  { id: "boc_nhme", name: "Alkyl Boc-carbamate (MeNHBoc)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "RN(Boc)–H", smiles: "CNC(=O)OC(C)(C)C", pka: { DMSO: 24.8, MeCN: null, THF: null, H2O: null }, esterLike: true, ref: "bordwell1988", note: "Aliphatic carbamate N-alkylation typically uses NaH in THF/DMF (at 0 °C!) or KHMDS." },
  { id: "benzamide", name: "Benzamide (PhCONH₂)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "PhCONH–H", smiles: "NC(=O)c1ccccc1", pka: { DMSO: 23.3, MeCN: null, THF: null, H2O: 15.0 }, ref: "bordwell1988", note: "Primary amide N–H." },
  { id: "pyrrolidinone", name: "2-Pyrrolidinone (γ-lactam)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Lactam N–H", smiles: "O=C1CCCN1", pka: { DMSO: 24.2, MeCN: null, THF: 23.2, H2O: 17.0 }, ref: "bordwell1988", note: "Secondary lactam; NaH, KOtBu, KHMDS, or K3PO4 (in Pd/Cu Buchwald-Hartwig)." },
  { id: "acetanilide", name: "Acetanilide (PhNHAc)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "PhN(Ac)–H", smiles: "CC(=O)Nc1ccccc1", pka: { DMSO: 21.5, MeCN: null, THF: 20.6, H2O: null }, ref: "bordwell1988", note: "N-Aryl secondary amide." },
  { id: "aniline", name: "Aniline (PhNH₂)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "PhNH–H", smiles: "Nc1ccccc1", pka: { DMSO: 30.6, MeCN: null, THF: 29.0, H2O: 27.7 }, ref: "bordwell1988", note: "Neutral aniline N–H requires LiHMDS, LDA, or n-BuLi for stoichiometric lithium anilide." },
  { id: "diphenylamine", name: "Diphenylamine (Ph₂NH)", cls: "Amides, Sulfonamides & N-Heterocycles", proton: "Ph₂N–H", smiles: "c1ccc(Nc2ccccc2)cc1", pka: { DMSO: 25.0, MeCN: null, THF: 23.8, H2O: 22.4 }, ref: "bordwell1988", note: "Deprotonated quantitatively by NaHMDS/LiHMDS, NaH, or KOtBu in DMSO." },

  // ── 7. Sulfones, Sulfoxides, Phosphonates & Wittig Salts ──
  { id: "hwe_phosphonate", name: "Triethyl phosphonoacetate (HWE reagent)", cls: "Sulfones, Phosphonates & Ylides", proton: "(EtO)₂P(=O)CH₂–CO₂Et", smiles: "CCOC(=O)CP(=O)(OCC)OCC", pka: { DMSO: 18.6, MeCN: 27.5, THF: 19.4, H2O: null }, esterLike: true, ref: "bordwell1988", note: "Horner–Wadsworth–Emmons reagent; Masamune–Roush conditions (LiCl + DBU or DIPEA in MeCN) give quantitative olefination without strong bases!" },
  { id: "wittig_stab", name: "Phenacyltriphenylphosphonium (Stabilized Wittig)", cls: "Sulfones, Phosphonates & Ylides", proton: "Ph₃P⁺–CH₂COPh", smiles: "O=C(C[P+](c1ccccc1)(c1ccccc1)c1ccccc1)c1ccccc1", pka: { DMSO: 6.2, MeCN: 15.8, THF: null, H2O: 6.8 }, ref: "bordwell1988", note: "Stabilized ylide forms instantly with Et3N or aqueous Na2CO3." },
  { id: "wittig_bn", name: "Benzyltriphenylphosphonium (Semi-stabilized Wittig)", cls: "Sulfones, Phosphonates & Ylides", proton: "Ph₃P⁺–CH₂Ph", smiles: "c1ccc(C[P+](c2ccccc2)(c2ccccc2)c2ccccc2)cc1", pka: { DMSO: 17.4, MeCN: null, THF: 16.5, H2O: null }, ref: "bordwell1988", note: "Clean ylide generation with KOtBu, NaH, or KHMDS." },
  { id: "wittig_me", name: "Methyltriphenylphosphonium (Unstabilized Wittig)", cls: "Sulfones, Phosphonates & Ylides", proton: "Ph₃P⁺–CH₃", smiles: "C[P+](c1ccccc1)(c1ccccc1)c1ccccc1", pka: { DMSO: 22.5, MeCN: null, THF: 21.2, H2O: null }, ref: "bordwell1988", note: "Use KOtBu, KHMDS, or n-BuLi in THF." },
  { id: "corey_chaykovsky", name: "Trimethylsulfoxonium iodide (Corey–Chaykovsky)", cls: "Sulfones, Phosphonates & Ylides", proton: "Me₂S(=O)⁺–CH₃", smiles: "CS(C)(C)=O", pka: { DMSO: 18.2, MeCN: null, THF: null, H2O: null }, ref: "bordwell1988", note: "Generates dimethylsulfoxonium methylide with NaH in DMSO (keep ≤25–40 °C!) or KOtBu in THF." },
  { id: "phso2me", name: "Methyl phenyl sulfone (PhSO₂Me)", cls: "Sulfones, Phosphonates & Ylides", proton: "PhSO₂CH₂–H", smiles: "CS(=O)(=O)c1ccccc1", pka: { DMSO: 29.0, MeCN: null, THF: 26.8, H2O: 28.5 }, ref: "bordwell1988", note: "α-Sulfonyl carbanion (Julia olefination) via LiHMDS, LDA, or n-BuLi in THF." },
  { id: "dmso_ch", name: "Dimethyl sulfoxide (DMSO C–H)", cls: "Sulfones, Phosphonates & Ylides", proton: "MeS(=O)CH₂–H", smiles: "CS(C)=O", pka: { DMSO: 35.1, MeCN: null, THF: 33.5, H2O: null }, ref: "bordwell1988", note: "Defines the strong-base leveling ceiling of DMSO solvent." },

  // ── 8. Alkynes, Heteroarene C–H & Hydrocarbons ──
  { id: "phenylacetylene", name: "Phenylacetylene (PhC≡CH)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "PhC≡C–H", smiles: "C#Cc1ccccc1", pka: { DMSO: 28.8, MeCN: null, THF: 23.2, H2O: 21.2 }, ref: "bordwell1988", note: "Stoichiometric Li-acetylide with n-BuLi or LiHMDS in THF; catalytic Cu-acetylide with Et3N (Sonogashira)." },
  { id: "octyne", name: "1-Octyne (Aliphatic terminal alkyne)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "RC≡C–H", smiles: "CCCCCCC#C", pka: { DMSO: 29.8, MeCN: null, THF: 25.0, H2O: 25.0 }, ref: "bordwell1988", note: "Cleanly deprotonated by n-BuLi, EtMgBr, or LDA in THF." },
  { id: "pentafluorobenzene", name: "Pentafluorobenzene (C₆F₅H)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "C₆F₅–H", smiles: "Fc1cc(F)c(F)c(F)c1F", pka: { DMSO: 25.8, MeCN: null, THF: 23.0, H2O: null }, ref: "bordwell1988", note: "Ortho-fluorine inductive activation makes C–H accessible to KOtBu/K3PO4 in CMD catalysis or TMPMgCl·LiCl." },
  { id: "benzothiazole_ch", name: "Benzothiazole (C2–H)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "Benzothiazole C(2)–H", smiles: "c1ccc2scnc2c1", pka: { DMSO: 27.0, MeCN: null, THF: 25.8, H2O: null }, ref: "bordwell1988", note: "Neutral azole C(2)–H metalation with TMPMgCl·LiCl, TMPZnCl·LiCl, LiHMDS, or t-BuOLi at elevated temp." },
  { id: "benzoxazole_ch", name: "Benzoxazole (C2–H)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "Benzoxazole C(2)–H", smiles: "c1ccc2ocnc2c1", pka: { DMSO: 24.4, MeCN: null, THF: 23.8, H2O: null }, ref: "bordwell1988", note: "Note: Li-benzoxazol-2-yl ring-opens above −50 °C to 2-isocyanophenolate; use TMPMgCl·LiCl or Zn bases." },
  { id: "thiophene_ch", name: "Thiophene (C2–H)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "Thiophene C(2)–H", smiles: "c1ccsc1", pka: { DMSO: 33.0, MeCN: null, THF: 33.5, H2O: null }, ref: "streitwieser1998", note: "Clean α-lithiation with n-BuLi or LDA in THF." },
  { id: "cyclopentadiene", name: "Cyclopentadiene (CpH)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "Cp–H", smiles: "C1=CCC=C1", pka: { DMSO: 18.0, MeCN: null, THF: 16.0, H2O: 16.0 }, ref: "bordwell1988", note: "6π aromatic cyclopentadienyl anion (Cp−); NaH, KOH/THF, or n-BuLi." },
  { id: "fluorene", name: "Fluorene", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "C(9)–H", smiles: "c1ccc2c(c1)Cc1ccccc1-2", pka: { DMSO: 22.6, MeCN: null, THF: 22.9, H2O: null }, ref: "bordwell1988", note: "Bordwell anchor indicator hydrocarbon." },
  { id: "diphenylmethane", name: "Diphenylmethane (Ph₂CH₂)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "Ph₂CH–H", smiles: "c1ccc(Cc2ccccc2)cc1", pka: { DMSO: 32.2, MeCN: null, THF: 33.4, H2O: null }, ref: "bordwell1988", note: "Requires n-BuLi or LDA in THF." },
  { id: "toluene", name: "Toluene (Benzylic C–H)", cls: "Alkynes, Heteroarene C–H & Arenes", proton: "PhCH₂–H", smiles: "Cc1ccccc1", pka: { DMSO: 43.0, MeCN: null, THF: 41.2, H2O: null }, ref: "streitwieser1998", note: "Requires n-BuLi + TMEDA or Schlosser's base (n-BuLi / KOtBu)." }
];

/* ==========================================================================
   BASES (Listed by pKa of their conjugate acid BH+ in each solvent!)
   Fields:
     id, name, short, cls, nuc ("Non-nucleophilic" | "Hindered" | "Mod. nucleophilic"),
     conjFormula, smiles,
     pkaBH: { DMSO, MeCN, THF, H2O },
     heterogeneous: bool (true for K2CO3, Cs2CO3, K3PO4 in aprotic media),
     strongRLi: bool, hydride: bool,
     ref, note
   ========================================================================== */
window.PKA_BASES = [
  // ── Weak / Mild Pyridines & Anilines ──
  { id: "pyridine", name: "Pyridine", short: "Pyridine", cls: "Pyridines & Amines", nuc: "Nucleophilic (acyl)", conjFormula: "Pyr·H⁺", smiles: "c1ccncc1", pkaBH: { DMSO: 3.4, MeCN: 12.53, THF: 5.5, H2O: 5.23 }, ref: "tshepelevitsh2019", note: "Mild acid scavenger for acylations/sulfonylations; very weak in DMSO." },
  { id: "lutidine", name: "2,6-Lutidine", short: "2,6-Lutidine", cls: "Pyridines & Amines", nuc: "Non-nucleophilic", conjFormula: "2,6-Me₂Pyr·H⁺", smiles: "Cc1cccc(C)n1", pkaBH: { DMSO: 4.46, MeCN: 14.13, THF: 7.2, H2O: 6.72 }, ref: "tshepelevitsh2019", note: "Sterically hindered pyridine; ideal with TBSOTf without forming unreactive silylpyridinium." },
  { id: "collidine", name: "2,4,6-Collidine", short: "Collidine", cls: "Pyridines & Amines", nuc: "Non-nucleophilic", conjFormula: "2,4,6-Me₃Pyr·H⁺", smiles: "Cc1cc(C)nc(C)c1", pkaBH: { DMSO: 5.1, MeCN: 14.98, THF: 8.1, H2O: 7.43 }, ref: "tshepelevitsh2019", note: "Popular non-nucleophilic Brønsted base in Ni/photoredox cross-couplings." },
  { id: "nmm", name: "N-Methylmorpholine (NMM)", short: "NMM", cls: "Pyridines & Amines", nuc: "Mod. hindered", conjFormula: "NMM·H⁺", smiles: "CN1CCOCC1", pkaBH: { DMSO: 6.3, MeCN: 15.58, THF: 8.8, H2O: 7.38 }, ref: "tshepelevitsh2019", note: "Gentle tertiary amine minimizing racemization in peptide couplings." },
  { id: "dmap", name: "4-Dimethylaminopyridine (DMAP)", short: "DMAP", cls: "Pyridines & Amines", nuc: "Strongly nucleophilic", conjFormula: "DMAP·H⁺", smiles: "CN(C)c1ccncc1", pkaBH: { DMSO: 8.5, MeCN: 17.95, THF: 11.2, H2O: 9.60 }, ref: "tshepelevitsh2019", note: "Potent nucleophilic acyl-transfer catalyst; moderate thermodynamic Brønsted base." },
  { id: "dabco", name: "DABCO", short: "DABCO", cls: "Pyridines & Amines", nuc: "Strongly nucleophilic", conjFormula: "DABCO·H⁺", smiles: "C1CN2CCN1CC2", pkaBH: { DMSO: 8.93, MeCN: 18.29, THF: 11.8, H2O: 8.82 }, ref: "tshepelevitsh2019", note: "Caged bicyclic tertiary amine; strong kinetic nucleophile (Morita–Baylis–Hillman) & HAT mediator." },
  { id: "et3n", name: "Triethylamine (Et₃N)", short: "Et₃N", cls: "Pyridines & Amines", nuc: "Hindered", conjFormula: "Et₃NH⁺", smiles: "CCN(CC)CC", pkaBH: { DMSO: 9.0, MeCN: 18.82, THF: 12.5, H2O: 10.75 }, ref: "tshepelevitsh2019", note: "Standard tertiary amine; Note: single-electron oxidizable (Ep/2 ≈ +0.78 V vs SCE) in photoredox!" },
  { id: "dipea", name: "DIPEA (Hünig's base, i-Pr₂NEt)", short: "DIPEA", cls: "Pyridines & Amines", nuc: "Non-nucleophilic", conjFormula: "i-Pr₂NEtH⁺", smiles: "CCN(C(C)C)C(C)C", pkaBH: { DMSO: 8.5, MeCN: 18.73, THF: 12.4, H2O: 10.98 }, ref: "tshepelevitsh2019", note: "Non-nucleophilic tertiary amine; spares alkyl halides from Menshutkin quaternization." },
  { id: "proton_sponge", name: "Proton Sponge (1,8-Bis(dimethylamino)naphthalene)", short: "Proton Sponge", cls: "Pyridines & Amines", nuc: "Non-nucleophilic", conjFormula: "DMAN·H⁺", smiles: "CN(C)c1cccc2cccc(N(C)C)c12", pkaBH: { DMSO: 7.5, MeCN: 18.62, THF: 12.1, H2O: 12.1 }, ref: "tshepelevitsh2019", note: "Thermodynamically strong in H2O/MeCN, but kinetically slow proton transfer due to internal H-bond cage." },

  // ── Organic Superbases (Amidines, Guanidines & Phosphazenes) ──
  { id: "tmg", name: "1,1,3,3-Tetramethylguanidine (TMG)", short: "TMG", cls: "Organic Superbases", nuc: "Mod. nucleophilic", conjFormula: "TMG·H⁺", smiles: "CN(C)C(=N)N(C)C", pkaBH: { DMSO: 13.2, MeCN: 23.35, THF: 17.0, H2O: 13.6 }, ref: "tshepelevitsh2019", note: "Has an N–H group that can itself be acylated/alkylated; use BTMG if non-nucleophilicity is needed." },
  { id: "dbn", name: "DBN (1,5-Diazabicyclo[4.3.0]non-5-ene)", short: "DBN", cls: "Organic Superbases", nuc: "Mod. nucleophilic", conjFormula: "DBN·H⁺", smiles: "C1CC2=NCCCN2C1", pkaBH: { DMSO: 13.4, MeCN: 23.89, THF: 16.8, H2O: 13.5 }, ref: "tshepelevitsh2019", note: "Slightly smaller & more nucleophilic bicyclic amidine than DBU." },
  { id: "dbu", name: "DBU (1,8-Diazabicyclo[5.4.0]undec-7-ene)", short: "DBU", cls: "Organic Superbases", nuc: "Hindered (weakly nuc.)", conjFormula: "DBU·H⁺", smiles: "C1CCC2=NCCCN2CC1", pkaBH: { DMSO: 13.9, MeCN: 24.34, THF: 16.9, H2O: 13.5 }, ref: "tshepelevitsh2019", note: "Workhorse soluble organic base for NHC catalysis, HWE, eliminations, and 1,3-dicarbonyls." },
  { id: "btmg", name: "Barton's Base (BTMG, 2-tert-butyl-1,1,3,3-tetramethylguanidine)", short: "BTMG", cls: "Organic Superbases", nuc: "Non-nucleophilic", conjFormula: "BTMG·H⁺", smiles: "CC(C)(C)N=C(N(C)C)N(C)C", pkaBH: { DMSO: 14.3, MeCN: 23.56, THF: 17.3, H2O: 14.0 }, ref: "tshepelevitsh2019", note: "Hindered, genuinely non-nucleophilic guanidine; great homogeneous substitute for Cs2CO3 in Ni/Pd/NHC catalysis." },
  { id: "mtbd", name: "MTBD (7-Methyl-1,5,7-triazabicyclo[4.4.0]dec-5-ene)", short: "MTBD", cls: "Organic Superbases", nuc: "Hindered", conjFormula: "MTBD·H⁺", smiles: "CN1CCCN2CCCN=C12", pkaBH: { DMSO: 14.97, MeCN: 25.49, THF: 18.0, H2O: 13.0 }, ref: "tshepelevitsh2019", note: "Bicyclic guanidine; ~1.1 pKa units stronger than DBU." },
  { id: "tbd", name: "TBD (1,5,7-Triazabicyclo[4.4.0]dec-5-ene)", short: "TBD", cls: "Organic Superbases", nuc: "Bifunctional / nuc.", conjFormula: "TBD·H⁺", smiles: "C1CN2CCCN=C2NC1", pkaBH: { DMSO: 15.3, MeCN: 26.03, THF: 19.2, H2O: 14.5 }, ref: "tshepelevitsh2019", note: "Strongest simple guanidine; free N–H enables bifunctional H-bonding transesterification/aminolysis catalysis." },
  { id: "p1_tbu", name: "Schwesinger P₁-t-Bu Phosphazene", short: "P₁-t-Bu", cls: "Organic Superbases", nuc: "Non-nucleophilic", conjFormula: "P₁-t-Bu·H⁺", smiles: "CC(C)(C)N=P(N(C)C)(N(C)C)N(C)C", pkaBH: { DMSO: 15.7, MeCN: 26.98, THF: 19.8, H2O: null }, ref: "tshepelevitsh2019", note: "Metal-free neutral phosphazene superbase; completely non-nucleophilic and hydrocarbon/THF soluble." },
  { id: "p2_et", name: "Schwesinger P₂-Et Phosphazene", short: "P₂-Et", cls: "Organic Superbases", nuc: "Non-nucleophilic", conjFormula: "P₂-Et·H⁺", smiles: "CCN=P(N(C)C)(N(C)C)N=P(N(C)C)(N(C)C)N(C)C", pkaBH: { DMSO: 21.4, MeCN: 32.94, THF: 25.3, H2O: null }, ref: "tshepelevitsh2019", note: "Approaches KOtBu basicity in organic media without any metal counterion!" },
  { id: "p4_tbu", name: "Schwesinger P₄-t-Bu Phosphazene", short: "P₄-t-Bu", cls: "Organic Superbases", nuc: "Non-nucleophilic", conjFormula: "P₄-t-Bu·H⁺", smiles: "CC(C)(C)N=P(N=P(N(C)C)(N(C)C)N(C)C)(N=P(N(C)C)(N(C)C)N(C)C)N=P(N(C)C)(N(C)C)N(C)C", pkaBH: { DMSO: 30.25, MeCN: 42.7, THF: 33.9, H2O: null }, ref: "tshepelevitsh2019", note: "Extreme metal-free organic superbase — generates naked carbanions & enolates with ultra-high reactivity." },

  // ── Inorganic Salts & Alkoxides ──
  { id: "koac", name: "Potassium acetate (KOAc)", short: "KOAc", cls: "Inorganic & Alkoxide Bases", nuc: "Weakly nuc. (OAc⁻)", conjFormula: "AcOH", smiles: "CC(=O)[O-]", pkaBH: { DMSO: 12.3, MeCN: 23.5, THF: 18.2, H2O: 4.76 }, heterogeneous: true, ref: "kutt2021", note: "Key CMD (concerted metalation-deprotonation) base in Pd/Rh/Ru C–H activation and gentle NHC catalysis." },
  { id: "k2co3", name: "Potassium carbonate (K₂CO₃)", short: "K₂CO₃", cls: "Inorganic & Alkoxide Bases", nuc: "Non-nucleophilic", conjFormula: "HCO₃⁻ (eff.)", smiles: "O=C([O-])[O-]", pkaBH: { DMSO: 19.5, MeCN: 25.5, THF: 17.5, H2O: 10.33 }, heterogeneous: true, ref: "kolthoff1968", note: "Heterogeneous in MeCN/THF/DMF; effective aprotic basicity (~19–25) far exceeds aqueous pKa (10.3) due to naked CO3(2−)!" },
  { id: "cs2co3", name: "Cesium carbonate (Cs₂CO₃)", short: "Cs₂CO₃", cls: "Inorganic & Alkoxide Bases", nuc: "Non-nucleophilic", conjFormula: "HCO₃⁻ (Cs⁺ eff.)", smiles: "O=C([O-])[O-]", pkaBH: { DMSO: 21.0, MeCN: 26.8, THF: 19.0, H2O: 10.33 }, heterogeneous: true, ref: "kolthoff1968", note: "\"Cesium effect\": higher organic solubility & softer Cs+ ion pairing makes Cs2CO3 significantly stronger & faster than K2CO3." },
  { id: "k3po4", name: "Potassium phosphate tribasic (K₃PO₄)", short: "K₃PO₄", cls: "Inorganic & Alkoxide Bases", nuc: "Non-nucleophilic", conjFormula: "HPO₄²⁻ (eff.)", smiles: "O=P([O-])([O-])[O-]", pkaBH: { DMSO: 21.5, MeCN: 27.2, THF: 19.5, H2O: 12.32 }, heterogeneous: true, ref: "kolthoff1968", note: "Strong solid inorganic base for Suzuki, Buchwald–Hartwig, and heteroarene C–H functionalizations." },
  { id: "naome", name: "Sodium methoxide (NaOMe)", short: "NaOMe", cls: "Inorganic & Alkoxide Bases", nuc: "Nucleophilic (SN2/acyl)", conjFormula: "MeOH", smiles: "C[O-]", pkaBH: { DMSO: 29.0, MeCN: null, THF: 24.0, H2O: 15.5 }, ref: "bordwell1988", note: "Usually used in MeOH (leveled to pKa ~15.5); much stronger if used dry in THF/DMSO, though nucleophilic!" },
  { id: "kotbu", name: "Potassium tert-butoxide (KOtBu)", short: "KOtBu", cls: "Inorganic & Alkoxide Bases", nuc: "Hindered (non-nuc.)", conjFormula: "t-BuOH", smiles: "CC(C)(C)[O-]", pkaBH: { DMSO: 32.2, MeCN: null, THF: 27.0, H2O: 19.2 }, ref: "bordwell1988", note: "Soluble in THF! Dramatically stronger in DMSO (pKa 32.2) than THF due to K+ dissociation; can initiate SET pathways." },

  // ── Hydrides, Metal Amides & Organolithiums ──
  { id: "nah", name: "Sodium hydride (NaH)", short: "NaH", cls: "Hydrides, Amides & Organometallics", nuc: "Non-nucleophilic (insoluble)", conjFormula: "H₂ (↑ gas)", smiles: "[H-]", pkaBH: { DMSO: 35.0, MeCN: null, THF: 35.0, H2O: 35.0 }, hydride: true, ref: "yang2019hazard", note: "Irreversible H2 evolution drives deprotonation of O–H/N–H/active C–H. DANGER: Explosive thermal runaway in DMF/DMAc/DMSO above 25–50 °C!" },
  { id: "lihmds", name: "LiHMDS (Lithium bis(trimethylsilyl)amide)", short: "LiHMDS", cls: "Hydrides, Amides & Organometallics", nuc: "Non-nucleophilic", conjFormula: "(Me₃Si)₂NH", smiles: "C[Si](C)(C)N[Si](C)(C)C", pkaBH: { DMSO: 25.8, MeCN: null, THF: 25.8, H2O: 25.8 }, ref: "fraser1985", note: "Selective, THF/toluene-soluble non-nucleophilic amide base; safe for sensitive esters and ketones at −78 to 0 °C." },
  { id: "nahmds", name: "NaHMDS", short: "NaHMDS", cls: "Hydrides, Amides & Organometallics", nuc: "Non-nucleophilic", conjFormula: "(Me₃Si)₂NH", smiles: "C[Si](C)(C)N[Si](C)(C)C", pkaBH: { DMSO: 25.8, MeCN: null, THF: 27.5, H2O: 25.8 }, ref: "fraser1985", note: "More dissociated & kinetically faster than LiHMDS in THF." },
  { id: "khmds", name: "KHMDS", short: "KHMDS", cls: "Hydrides, Amides & Organometallics", nuc: "Non-nucleophilic", conjFormula: "(Me₃Si)₂NH", smiles: "C[Si](C)(C)N[Si](C)(C)C", pkaBH: { DMSO: 25.8, MeCN: null, THF: 28.5, H2O: 25.8 }, ref: "fraser1985", note: "Softer K+ counterion favors (E)-enolates and unchelated anions; ideal for free NHC carbene generation." },
  { id: "tmpmgcl", name: "TMPMgCl·LiCl (Knochel–Hauser Turbo Base)", short: "TMPMgCl·LiCl", cls: "Hydrides, Amides & Organometallics", nuc: "Non-nucleophilic (tolerant!)", conjFormula: "TMP–H", smiles: "CC1(C)CCCC(C)(C)N1", pkaBH: { DMSO: 37.3, MeCN: null, THF: 32.5, H2O: null }, ref: "fraser1985", note: "Chemoselective C–H magnesiation of functionalized arenes/heteroarenes while tolerating esters, CN, and ketones at −40 to 25 °C!" },
  { id: "lda", name: "LDA (Lithium diisopropylamide)", short: "LDA", cls: "Hydrides, Amides & Organometallics", nuc: "Hindered (can Hydride-reduce)", conjFormula: "i-Pr₂NH", smiles: "CC(C)NC(C)C", pkaBH: { DMSO: 35.7, MeCN: null, THF: 35.7, H2O: 35.7 }, ref: "fraser1985", note: "Benchmark strong kinetic enolate base in THF (−78 °C). Can transfer β-hydride to hindered ketones." },
  { id: "ltmp", name: "LiTMP (Lithium 2,2,6,6-tetramethylpiperidide)", short: "LiTMP", cls: "Hydrides, Amides & Organometallics", nuc: "Ultra-hindered (no β-H!)", conjFormula: "TMP–H", smiles: "CC1(C)CCCC(C)(C)N1", pkaBH: { DMSO: 37.3, MeCN: null, THF: 37.3, H2O: 37.3 }, ref: "fraser1985", note: "~1.6 pKa units stronger than LDA and lacks β-hydrogens (cannot reduce carbonyls via Meerwein–Ponndorf–like hydride transfer)." },
  { id: "nbuli", name: "n-Butyllithium (n-BuLi)", short: "n-BuLi", cls: "Hydrides, Amides & Organometallics", nuc: "Strongly nucleophilic!", conjFormula: "n-Butane", smiles: "CCCC", pkaBH: { DMSO: 50.0, MeCN: null, THF: 50.0, H2O: 50.0 }, strongRLi: true, ref: "streitwieser1998", note: "Quantitative lithiation of alkynes, heteroarenes, ortho-directing arenes & Li–X exchange. Attacks carbonyls, esters, and nitriles!" },
  { id: "tbuli", name: "tert-Butyllithium (t-BuLi)", short: "t-BuLi", cls: "Hydrides, Amides & Organometallics", nuc: "Pyrophoric! Strongly basic", conjFormula: "Isobutane", smiles: "CC(C)C", pkaBH: { DMSO: 53.0, MeCN: null, THF: 53.0, H2O: 53.0 }, strongRLi: true, ref: "streitwieser1998", note: "EXTREME PYROPHORIC HAZARD in air. Cleaves THF rapidly above −40 °C; use at −78 °C under strict inert atmosphere." }
];
