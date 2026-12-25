// Animals of the countryside near the player: moose, deer, boar and fox by the woods, cows, sheep, storks and cranes on fields and meadows, dogs and cats by the houses. A bump with the car is only a bump; dogs are never touched.
Osa(G => {
  const { T, W, P, pick, wrap, clamp } = G, PI = Math.PI, rnd = (a, b) => a + Math.random() * (b - a);
  // ---------- shapes: boxes with a colour; part 0 body, 1 and 2 legs, 3 head and neck, 4 and 5 wings; a part turns about its pivot
  const C = new T.Color();
  function kuju(kastid) {
    const p = [], n = [], c = [], a = [];
    for (const [x, y, z, w, h, d, col, osa = 0, py = 0, pz = 0, rx = 0] of kastid) {
      const g = new T.BoxGeometry(w, h, d).toNonIndexed(); if (rx) g.rotateX(rx); g.translate(x, y, z); C.set(col);
      p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) { c.push(C.r, C.g, C.b); a.push(osa, py, pz); } g.dispose();
    }
    const g = new T.InstancedBufferGeometry(); for (const [k, v] of [['position', p], ['normal', n], ['aC', c], ['aP', a]]) g.setAttribute(k, new T.Float32BufferAttribute(v, 3)); return g;
  }
  const jalad = (x, z, y, w, col, kabi) => [[x, z, 1], [-x, z, 2], [x, -z, 2], [-x, -z, 1]].flatMap(([X, Z, o]) => [[X, y / 2 + .04, Z, w, y - .08, w, col, o, y, Z], [X, .05, Z, w * 1.15, .1, w * 1.2, kabi, o, y, Z]]);
  const MUST = 0x141414, VALGE = 0xeeeae0;
  const K = {
    pod: () => [[0, 1.55, 0, .7, .78, 1.6, 0x4a3426], [0, 1.95, .5, .6, .3, .6, 0x3e2b1f], ...jalad(.24, .62, 1.2, .17, 0x8a7a68, 0x2a2420), [0, 1.95, 1.0, .34, .38, .75, 0x45301f, 3, 1.75, .75, -.55], [0, 2.22, 1.45, .32, .36, .62, 0x4a3426, 3, 1.75, .75], [0, 2.12, 1.82, .3, .26, .24, 0x2e2118, 3, 1.75, .75], [0, 1.95, 1.3, .1, .3, .12, 0x2e2118, 3, 1.75, .75],
      ...[1, -1].flatMap(s => [[s * .42, 2.52, 1.28, .5, .07, .34, 0xc8b48c, 3, 1.75, .75], [s * .68, 2.62, 1.3, .12, .26, .5, 0xc8b48c, 3, 1.75, .75], [s * .17, 2.48, 1.22, .09, .2, .09, 0x45301f, 3, 1.75, .75]]), [0, 1.7, -.84, .14, .18, .1, 0x8a7a68]],
    kits: () => [[0, .72, 0, .3, .34, .8, 0xa06a3c], ...jalad(.11, .3, .58, .07, 0x8a5c36, 0x2a2420), [0, .95, .46, .13, .42, .15, 0xa06a3c, 3, .8, .38, .5], [0, 1.16, .64, .17, .17, .28, 0xa9744a, 3, .8, .38], [0, 1.12, .8, .1, .1, .08, MUST, 3, .8, .38], ...[1, -1].map(s => [s * .11, 1.3, .57, .07, .18, .05, 0x8a5c36, 3, .8, .38]), [0, .76, -.42, .24, .22, .06, VALGE]],
    siga: () => [[0, .62, -.05, .55, .6, 1.05, 0x3b332c], [0, .95, -.05, .14, .08, .8, 0x1f1a16], ...jalad(.18, .34, .34, .13, 0x2a241f, MUST), [0, .6, .62, .4, .42, .4, 0x3b332c, 3, .65, .45], [0, .52, .92, .22, .22, .28, 0x4a4038, 3, .65, .45], [0, .52, 1.07, .2, .18, .04, 0x8a6a5c, 3, .65, .45], ...[1, -1].flatMap(s => [[s * .15, .86, .62, .1, .16, .07, 0x2a241f, 3, .65, .45], [s * .13, .5, .98, .04, .12, .04, VALGE, 3, .65, .45]]), [0, .72, -.62, .05, .3, .05, 0x1f1a16]],
    rebane: () => [[0, .36, 0, .22, .22, .55, 0xd0631e], ...jalad(.08, .2, .28, .06, 0x2a1c14, MUST), [0, .5, .34, .22, .2, .22, 0xd0631e, 3, .42, .26], [0, .45, .5, .1, .09, .16, VALGE, 3, .42, .26], [0, .46, .59, .05, .05, .03, MUST, 3, .42, .26], ...[1, -1].map(s => [s * .08, .65, .32, .06, .12, .04, 0x2a1c14, 3, .42, .26]), [0, .4, -.48, .17, .17, .44, 0xc8581a, 0, 0, 0, .25], [0, .33, -.76, .14, .14, .16, VALGE, 0, 0, 0, .25]],
    lehm: () => [[0, 1.02, 0, .76, .76, 1.65, VALGE], [.02, 1.12, .25, .79, .5, .5, 0x1b1b1d], [-.05, .98, -.5, .79, .55, .42, 0x1b1b1d], [.1, 1.42, -.15, .4, .02, .45, 0x1b1b1d], [0, .58, -.4, .38, .18, .42, 0xe0a0a0], ...jalad(.25, .66, .68, .17, VALGE, 0x2a2420), [0, 1.3, .98, .42, .44, .46, 0x1b1b1d, 3, 1.25, .8], [0, 1.2, 1.28, .34, .26, .2, 0xe0a8a0, 3, 1.25, .8], [0, 1.45, 1.16, .12, .22, .12, VALGE, 3, 1.25, .8], ...[1, -1].flatMap(s => [[s * .3, 1.46, .92, .2, .1, .07, 0x1b1b1d, 3, 1.25, .8], [s * .14, 1.6, .94, .06, .18, .06, 0xd8cca8, 3, 1.25, .8]]), [0, .98, -.86, .07, .8, .07, VALGE], [0, .55, -.86, .12, .2, .1, 0x1b1b1d]],
    lammas: () => [[0, .66, 0, .52, .52, .86, 0xe6e0d0], [0, .9, -.05, .42, .14, .66, 0xf2ecdc], ...jalad(.15, .28, .44, .09, 0x2c2622, MUST), [0, .84, .52, .24, .28, .34, 0x2c2622, 3, .8, .4], [0, 1.0, .48, .2, .12, .18, 0xe6e0d0, 3, .8, .4], ...[1, -1].map(s => [s * .17, .9, .48, .14, .07, .05, 0x2c2622, 3, .8, .4])],
    kurg: () => lind(VALGE, MUST, 0xd8341c, 0xd8341c, MUST),
    sookurg: () => lind(0x9a9c9e, 0x55585c, 0x3a3a38, 0x3a3a38, 0x1c1c1c),
    koer: () => [[0, .46, 0, .26, .26, .6, 0xb8813c], [0, .5, .22, .28, .28, .22, VALGE], ...jalad(.09, .22, .34, .08, 0xb8813c, VALGE), [0, .7, .38, .24, .22, .24, 0xb8813c, 3, .58, .28], [0, .65, .55, .13, .11, .16, 0xe8d8b8, 3, .58, .28], [0, .67, .64, .07, .06, .04, MUST, 3, .58, .28], ...[1, -1].map(s => [s * .14, .72, .35, .06, .18, .1, 0x6a4420, 3, .58, .28]), [0, .7, -.34, .07, .3, .07, 0xb8813c, 0, 0, 0, -.6]],
    kass: () => [[0, .24, 0, .15, .15, .38, 0x6a6660], ...jalad(.05, .13, .18, .045, 0x6a6660, VALGE), [0, .37, .23, .17, .15, .14, 0x6a6660, 3, .3, .18], [0, .34, .31, .08, .05, .02, VALGE, 3, .3, .18], ...[1, -1].map(s => [s * .055, .48, .22, .05, .08, .03, 0x4a4640, 3, .3, .18]), [0, .42, -.22, .045, .34, .045, 0x4a4640, 0, 0, 0, -.35]]
  };
  function lind(keha, tiib, jalg, nokk, saba) { return [[0, .72, 0, .26, .26, .52, keha], [0, .7, -.33, .2, .16, .22, saba], ...[1, -1].flatMap((s, i) => [[s * .07, .32, 0, .04, .62, .04, jalg, i + 1, .62, 0], [s * .07, .02, .06, .05, .03, .16, jalg, i + 1, .62, 0], [s * .16, .76, -.02, .06, .2, .5, tiib, i + 4, .84, s * .13], [s * .44, .84, -.04, .52, .04, .34, tiib, i + 4, .84, s * .13]]), [0, .98, .3, .09, .42, .09, keha, 3, .8, .24, .35], [0, 1.2, .42, .13, .13, .18, keha, 3, .8, .24], [0, 1.17, .65, .045, .045, .32, nokk, 3, .8, .24, .12]]; }
  const VP = 'attribute vec3 aC, aP; attribute vec4 iB; varying vec3 vC;\n', VV = `vC = aC; if (aP.x > 3.5) { float a = aP.x < 4.5 ? iB.z : -iB.z, open = step(.001, abs(iB.z) + iB.w); if (open < .5) { if (abs(transformed.x) > .2) transformed = vec3(0., .7, 0.); } else { vec2 q = transformed.xy - vec2(aP.z, aP.y); transformed.xy = vec2(aP.z, aP.y) + vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); } } else if (aP.x > .5) { float a = aP.x < 1.5 ? iB.x : aP.x < 2.5 ? -iB.x : iB.y; vec2 q = transformed.yz - aP.yz; transformed.yz = aP.yz + vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); }\n`;
  const mat = W.vmat({}, { vp: VP, v: VV, fp: 'varying vec3 vC;', f: 'diffuseColor.rgb = vC * valgus;', key: 'loom' });
  // ---------- kinds: r reach of fear, v speed of flight, big ones stop the car (w, l half sizes), h the herd
  const LIIK = {
    pod: { n: 2, h: [1, 2], r: 16, v: 8, w: .5, l: 1.2, maa: 'mets', pea: 1.1, samm: 1.3, heli: 'pod', nimi: 'põder', op: 'Ütle põdrale tere' },
    kits: { n: 4, h: [1, 3], r: 24, v: 10, w: .25, l: .6, maa: 'mets', pea: 1.6, samm: 1.4, nimi: 'kits', op: 'Hüüa kitsele' },
    siga: { n: 5, h: [2, 5], r: 14, v: 7, w: .35, l: .8, maa: 'mets', pea: .5, samm: 1, heli: 'siga', nimi: 'metssiga', op: 'Ruigu seale' },
    rebane: { n: 1, h: [1, 1], r: 18, v: 8, maa: 'mets', pea: .9, samm: 1.2, nimi: 'rebane', op: 'Kutsu rebast' },
    lehm: { n: 6, h: [3, 6], r: 3.5, v: 2.2, w: .5, l: 1.2, maa: 'nurm', pea: 1, samm: .5, heli: 'lehm', nimi: 'lehm', op: 'Moo lehmale' },
    lammas: { n: 8, h: [4, 8], r: 6, v: 3.5, w: .35, l: .55, maa: 'nurm', pea: 1.1, samm: .6, heli: 'lammas', nimi: 'lammas', op: 'Määgi lambale' },
    kurg: { n: 3, h: [1, 3], r: 13, v: 6, lind: 1, maa: 'nurm', pea: 1.7, samm: .6, heli: 'kurg', nimi: 'toonekurg', op: 'Küsi kurelt last' },
    sookurg: { n: 5, h: [2, 5], r: 30, v: 7, lind: 1, maa: 'nurm', pea: 1.7, samm: .6, heli: 'sookurg', nimi: 'sookurg', op: 'Tantsi kurele' },
    koer: { n: 2, h: [1, 1], r: 0, v: 5, ohutu: 1, maa: 'ou', pea: .6, samm: 1, heli: 'koer', nimi: 'koer', op: 'Paita koera', s: 1.1 },
    kass: { n: 2, h: [1, 1], r: 5, v: 6, ohutu: 1, maa: 'ou', pea: .5, samm: .6, heli: 'kass', nimi: 'kass', op: 'Kutsu kassi', s: 1.2 }
  };
  const M = {}; for (const [k, L] of Object.entries(LIIK)) { const g = kuju(K[k]()), a = new T.InstancedBufferAttribute(new Float32Array(L.n * 4), 4); a.setUsage(T.DynamicDrawUsage); g.setAttribute('iB', a); const m = new T.InstancedMesh(g, mat, L.n); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; m.castShadow = false; m.matrixAutoUpdate = false; m.count = 0; m.visible = false; G.scene.add(m); M[k] = m; }
  const HAAL = {
    lehm: (t, o, k) => k.haal(3, rnd(120, 150), 92, 1.3, .7, t, o, .75), lammas: (t, o, k) => { const f = rnd(330, 430); for (let i = 0; i < 6; i++) k.haal(2, f * (i % 2 ? .93 : 1), f * .9, .1, .4, t + i * .09, o, 1.2); },
    pod: (t, o, k) => k.haal(3, 95, 68, 1.6, .7, t, o, .65), siga: (t, o, k) => { for (let i = 0; i < 3; i++) { k.haal(5, 130, 80, .14, .55, t + i * .2, o, .8); k.noise('bandpass', 600, 1.5, .12, .5, t + i * .2, o); } },
    kurg: (t, o, k) => { for (let i = 0; i < 14; i++) k.tone('triangle', 900, 700, .04, .2, t + i * .07, o, .001); }, sookurg: (t, o, k) => { for (let i = 0; i < 3; i++) { k.tone('sawtooth', 700, 980, .25, .08, t + i * .34, o, .02); k.tone('square', 1050, 720, .2, .03, t + i * .34 + .12, o, .02); } }
  };
  const heli = (e, v = .6) => { const h = e.L.heli; if (h) G.varu.helid?.mangi(h, e.x, e.z, v, HAAL[h] ? { f: HAAL[h], R: 80 } : { R: 60 }); };
  const JUTT = {
    pod: ['PÕDER', 'vaata kui suur', 'see on metsa opel', 'ära tee silmsidet', 'tal on kännu peas'], kits: ['kitsed', 'vaata, valge perse', 'jookseb nagu võlglane'], siga: ['SEAD, uksed kinni', 'põrsad ka, armas', 'seal jookseb sült'], rebane: ['rebane, vaata kanu', 'punane kaval raisk', 'tal on parem kasukas kui sul'],
    lehm: ['lehmad', 'see vaatab mind', 'MUU ise ka', 'piim otse tootjalt'], lammas: ['lambad, nagu meie', 'üks lammas vaatab erki moodi', 'sokid jooksevad ringi'], kurg: ['toonekurg, keegi saab lapse', 'kurg, peida rahakott', 'mitte minu maja juurde'], sookurg: ['sookured tantsivad', 'nemad oskavad tantsida, sina mitte', 'kurjad kanad pikkade jalgadega'],
    koer: ['kuts', 'koer, pai tahab', 'tema on siin boss'], kass: ['kiisu', 'kass ei hooli', 'must kass v. ei, hall']
  };
  const PAUK = { pod: ['põder ei saanud arugi', 'põder kirjutas su numbri üles', 'opel kaotas põdrale'], kits: ['kits sai müksu ja solvus', 'kits läks advokaadi juurde'], siga: ['siga sai jalaga pidurit', 'siga naeris su üle'], lehm: ['lehm ei liigu, liigu ise', 'müksasid lehma, lehm mäletab', 'piim läks kohevile'], lammas: ['lammas määgis sulle näkku', 'vill pehmendas'] };
  const PAI = { pod: ['ta mõtleb', 'tere põder', 'ta haiseb, aga soliidne'], kits: ['läks ära', 'kitsel pole aega'], siga: ['RÖHH', 'ära räägi seaga nii'], rebane: ['ta küsib süüa', 'ei ole kana, mine'], lehm: ['muuu', 'ta saab sinust aru', 'keel on nagu liivapaber'], lammas: ['mää', 'sama jutt mis eile', 'ta nõustus'], kurg: ['lapsi täna ei anna', 'klõbistas. see oli ei'], sookurg: ['nad lahkusid peolt', 'su tants ajas nad ära'], koer: ['saba käib', 'hea poiss', 'ta armastab sind juba', 'lakkus su käe ära'], kass: ['mjäu', 'kass lubas. korra', 'kass nurrub, ime'] };
  const loomad = []; let T1 = 0, kudeT = 1, juttT = 0, paus = {}, vP = null, vx = 0, vz = 0;
  const vaikne = () => !!(G.varu.rahu || G.varu.vait || G.varu.seltskond?.vaikne || G.lugu1);
  const utle = (tekst, o) => { const l = G.crew.filter(g => !g.own && !g.job && (P.car ? g.st == 'sees' : g.m.g.visible && g.st != 'ootab')); G.say(o || (l.length ? pick(l) : P), tekst, 2.6); };
  const Z = () => G.S.loomad ||= { paid: {}, pauke: 0 };
  const mets = m => m == 3, nurm = m => m == 0 || m == 4 || m == 12, ou = m => m == 11 || m == 4 || m == 0;
  const tile = (x, z) => W.tiles.get(Math.floor(x / 256) * 4096 + Math.floor(z / 256));
  const vaba = (x, z, maa) => { if (!W.on(x, z)) return false; const m = W.mask(x, z); if (!(maa == 'mets' ? mets(m) || nurm(m) : maa == 'nurm' ? nurm(m) : ou(m))) return false; return !W.hits(x, W.ground(x, z) + .5, z, .7, 1); };
  function lisa(liik, x, z, kari) {
    const L = LIIK[liik], e = { liik, L, x, z, kx: x, kz: z, kari, face: rnd(0, 6.3), v: 0, ph: rnd(0, 6), t: rnd(0, 9), aeg: rnd(1, 4), st: 'soob', y: 0, lend: 0, pea: 0, amp: 0, cd: 0, s: (L.s || 1) * rnd(.9, 1.1) };
    loomad.push(e); if (L.w && !L.lind) { const q = e.lk = { p: new T.Vector3(x, W.ground(x, z), z), face: e.face, w: L.w, l: L.l, v: 0, liik: 'loom', pauk: sp => pauk(e, sp) }; W.liikuv.add(q); } return e;
  }
  const ara = e => { loomad.splice(loomad.indexOf(e), 1); if (e.lk) W.liikuv.delete(e.lk); };
  const tyhjaks = () => { while (loomad.length) ara(loomad[0]); for (const m of Object.values(M)) { m.count = 0; m.visible = false; } };
  // a herd beside a road ahead of the player (or at a yard, for dogs and cats)
  function kude(alg) {
    const auto = P.car, sp = Math.hypot(vx, vz), eel = sp > 3 ? Math.atan2(vx, vz) : null, kand = [];
    for (const t of W.tiles.values()) { if (!t.r || Math.abs(t.x + 128 - P.p.x) > 330 || Math.abs(t.z + 128 - P.p.z) > 330) continue; for (const r of t.r) if (r.c <= 2 && !r.lvl) for (let i = 1; i < r.pts.length; i++) { const [a, b] = r.pts[i - 1], [c, d] = r.pts[i], u = Math.random(), x = t.x + a + (c - a) * u, z = t.z + b + (d - b) * u, D = Math.hypot(x - P.p.x, z - P.p.z); if (D < (alg ? 25 : auto ? 80 : 45) || D > 170) continue; if (!alg && eel != null && Math.abs(wrap(Math.atan2(x - P.p.x, z - P.p.z) - eel)) > 1) continue; kand.push([x, z, Math.atan2(c - a, d - b), r.w, t]); } }
    if (!kand.length) return;
    for (let katse = 0; katse < 24; katse++) {
      const [x0, z0, a, w, t] = pick(kand), pool = Math.random() < .5 ? 1 : -1, d = w / 2 + rnd(5, 24), x = x0 + Math.cos(a) * d * pool, z = z0 - Math.sin(a) * d * pool, tt = tile(x, z); if (!tt) continue;
      if (window.TASE?.tallinnas(x, z)) continue; const maju = tt.b?.length || 0; let liigid;
      const m = W.mask(x, z); liigid = maju > 45 ? ['kass', 'koer'] : m == 11 ? ['koer', 'kass'] : m == 3 ? ['pod', 'kits', 'siga', 'rebane', 'kits'] : nurm(m) ? maju > 8 ? ['lehm', 'lammas', 'koer', 'kurg', 'kass'] : ['lehm', 'lammas', 'kurg', 'sookurg', 'kits', 'lehm', 'rebane', 'pod'] : null; if (!liigid) continue;
      const liik = pick(liigid), L = LIIK[liik], on = loomad.filter(e => e.liik == liik).length; if (on >= L.n || loomad.some(e => Math.hypot(e.x - x, e.z - z) < 45) || !vaba(x, z, L.maa)) continue;
      const n = Math.min(L.n - on, Math.round(rnd(L.h[0], L.h[1]))), kari = {}; for (let i = 0; i < n; i++) { const X = i ? x + rnd(-6, 6) : x, Z2 = i ? z + rnd(-6, 6) : z; if (!i || vaba(X, Z2, L.maa)) lisa(liik, X, Z2, kari); } return;
    }
  }
  function pogene(e, x, z, aeg = rnd(2.5, 4)) { if (e.st == 'poge' && e.aeg > 1) return; e.st = 'poge'; e.aeg = aeg; e.siht = Math.atan2(e.x - x, e.z - z) + rnd(-.5, .5); }
  function pauk(e, sp) {
    if (e.cd > T1 || sp < 1) return; e.cd = T1 + 4; pogene(e, G.car.p.x, G.car.p.z); heli(e, .9); e.hype = .5; Z().pauke++;
    if (PAUK[e.liik]) G.toast(pick(PAUK[e.liik]), 'bad'); G.hiljem(.7, () => { if (!vaikne()) utle(pick(['kõik elus, keegi ei nuta', 'loom on terve, stange mitte', 'vabanda ometi', 'sa sõidad nagu lehm', 'kes sulle load andis'])); });
  }
  function ehmata(x, z, r) { let n = 0; for (const e of loomad) if (Math.hypot(e.x - x, e.z - z) < r) { if (e.liik == 'koer') { e.st = 'haugub'; e.aeg = 3; } else if (e.L.r > 6 || e.L.lind) pogene(e, x, z); else { e.pea = 0; e.st = 'vaatab'; e.aeg = 2.5; e.face = Math.atan2(x - e.x, z - e.z); } if (n++ < 2) G.hiljem(rnd(.2, .9), () => loomad.includes(e) && heli(e)); } }
  function liigu(e, dt) {
    const L = e.L, dx = P.p.x - e.x, dz = P.p.z - e.z, d = Math.hypot(dx, dz), sp = Math.hypot(vx, vz); e.t += dt; e.aeg -= dt; if (e.hype > 0) e.hype -= dt;
    // dogs, cats and the small ones step out of the way of a car, whatever they were doing
    if (!e.lk && !e.lend && Math.abs(G.car.s) > .3 && G.car.g.visible) { const c = G.car, s = Math.sin(c.face), k = Math.cos(c.face), u = (e.x - c.p.x) * k - (e.z - c.p.z) * s, v = ((e.x - c.p.x) * s + (e.z - c.p.z) * k) * Math.sign(c.s); if (v > -c.l - 1 && v < c.l + 2 + Math.abs(c.s) * .5 && Math.abs(u) < c.w + 1.1) { const q = (u < 0 ? -1 : 1) * (c.w + 1.15 - Math.abs(u)); e.x += k * q; e.z -= s * q; pogene(e, c.p.x, c.p.z, 1.5); if (L.ohutu && e.cd < T1) { e.cd = T1 + 6; heli(e, .8); } } }
    if (L.r && d < L.r + (P.car ? sp * .8 : P.jooks ? 3 : -L.r * .35) && e.st != 'poge' && !(e.tuttav > T1)) { pogene(e, P.p.x, P.p.z); if (Math.random() < .5) heli(e); }
    if (e.st == 'haugub') { e.face += clamp(wrap(Math.atan2(dx, dz) - e.face), -4 * dt, 4 * dt); e.v = 0; if (Math.random() < dt * .8) heli(e, .5); if (e.aeg < 0) e.st = 'soob'; }
    else if (e.st == 'poge') { e.v = Math.min(L.v, e.v + dt * L.v * 2); if (e.aeg < 0) { e.st = 'vaatab'; e.aeg = rnd(1.5, 3); e.kx = e.x; e.kz = e.z; } else e.face += clamp(wrap(e.siht - e.face), -5 * dt, 5 * dt); }
    else if (e.st == 'koer_tuleb') { e.face = Math.atan2(dx, dz); e.v = d > 1.3 ? 2.6 : 0; if (e.aeg < 0 || d > 16 || P.car) { e.st = 'soob'; e.kx = e.x; e.kz = e.z; } }
    else {
      if (e.st == 'kond') { e.v = L.samm; if (e.aeg < 0) { e.st = 'soob'; e.aeg = rnd(3, 8); } } else e.v = Math.max(0, e.v - dt * 8);
      if (e.aeg < 0) { if (e.st == 'soob' && Math.random() < .5) { e.st = 'kond'; e.aeg = rnd(2, 5); e.face = Math.hypot(e.x - e.kx, e.z - e.kz) > 8 ? Math.atan2(e.kx - e.x, e.kz - e.z) : rnd(0, 6.3); } else { e.st = e.st == 'soob' && Math.random() < .4 ? 'vaatab' : 'soob'; e.aeg = rnd(2, 6); } }
      if (e.liik == 'koer' && !P.car && d < 9 && e.cd < T1) { e.cd = T1 + 20; e.st = 'koer_tuleb'; e.aeg = 12; heli(e, .6); }
    }
    if (e.v > .05) { const x = e.x + Math.sin(e.face) * e.v * dt, z = e.z + Math.cos(e.face) * e.v * dt, m = W.on(x, z) ? W.mask(x, z) : 1; if (m == 1 || m == 2 || W.hits(x + Math.sin(e.face) * .8, W.ground(x, z) + .5, z + Math.cos(e.face) * .8, .35, .8)) { e.siht = e.face += PI * .6; e.v *= .5; } else { e.x = x; e.z = z; } }
    // birds rise when they flee and settle again
    if (L.lind) e.lend = clamp(e.lend + (e.st == 'poge' ? dt * 2.2 : -dt * 2.6), 0, 6);
    e.y = W.ground(e.x, e.z) + e.lend + (e.hype > 0 ? Math.sin((.5 - e.hype) * 2 * PI) * .35 : 0);
    e.ph += dt * e.v * (e.liik == 'kass' || e.liik == 'koer' || e.liik == 'rebane' ? 7 : L.lind ? 5 : 3.2); e.amp += (Math.min(.65, e.v * .22) - e.amp) * Math.min(1, dt * 6); e.pea += ((e.st == 'soob' && e.v < .1 ? L.pea : e.st == 'haugub' ? -.25 : 0) - e.pea) * Math.min(1, dt * 3);
    if (e.lk) { e.lk.p.set(e.x, e.y, e.z); e.lk.face = e.face; e.lk.v = e.v; }
  }
  const O = new T.Object3D();
  function pilt() {
    const ax = Math.round(G.cam.position.x), ay = Math.round(G.cam.position.y), az = Math.round(G.cam.position.z); for (const m of Object.values(M)) { m.count = 0; m.matrix.makeTranslation(ax, ay, az); m.matrixWorld.copy(m.matrix); }
    for (const e of loomad) { if (Math.hypot(e.x - G.cam.position.x, e.z - G.cam.position.z) > 200) continue; const m = M[e.liik], i = m.count++; O.position.set(e.x - ax, e.y - ay, e.z - az); O.rotation.y = e.face; O.scale.setScalar(e.s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); const lendab = e.lend > .15; m.geometry.attributes.iB.setXYZW(i, lendab ? 1.3 : Math.sin(e.ph) * e.amp + (e.liik == 'koer' && e.st == 'haugub' ? Math.sin(e.t * 12) * .05 : 0), e.pea + (e.st == 'soob' ? Math.sin(e.t * 2.3) * .07 : 0), lendab ? Math.sin(e.t * 13) * .7 : 0, lendab ? 1 : 0); }
    for (const m of Object.values(M)) { m.visible = m.count > 0; if (m.count) { m.instanceMatrix.needsUpdate = true; m.geometry.attributes.iB.needsUpdate = true; } }
  }
  function jutud(dt) {
    if ((juttT -= dt) > 0 || vaikne()) return; juttT = 1; let b = null, bd = 40;
    for (const e of loomad) { const d = Math.hypot(e.x - P.p.x, e.z - P.p.z); if (d < bd && !(paus[e.liik] > T1)) { const f = Math.atan2(e.x - G.cam.position.x, e.z - G.cam.position.z), v = Math.atan2(P.p.x - G.cam.position.x, P.p.z - G.cam.position.z); if (Math.abs(wrap(f - v)) < .8) { b = e; bd = d; } } }
    if (b) { paus[b.liik] = T1 + 120; juttT = 9; utle(pick(JUTT[b.liik])); if (Math.random() < .7) heli(b); }
  }
  function pai(e) {
    e.tuttav = T1 + 8; e.face = Math.atan2(P.p.x - e.x, P.p.z - e.z); e.v = 0; heli(e, .8);
    if (e.L.lind || e.liik == 'kits' || e.liik == 'rebane') { e.tuttav = 0; pogene(e, P.p.x, P.p.z); } else { e.st = 'vaatab'; e.aeg = 3; }
    G.toast(pick(PAI[e.liik])); const m = Z().paid; if (!m[e.liik]) { m[e.liik] = 1; G.add(15, `sõbrunesid: ${e.L.nimi}`); G.save(); }
  }
  G.varu.loomad = { list: loomad, lisa }; // for tests and other parts
  return {
    id: 'loomad', fresh: () => ({ paid: {}, pauke: 0 }), start() { tyhjaks(); vP = null; }, cont() { tyhjaks(); vP = null; }, sisse() { tyhjaks(); vP = null; },
    tuut() { ehmata(P.p.x, P.p.z, 40); }, karje() { ehmata(P.p.x, P.p.z, 18); },
    opts(o) { if (P.car || P.f || P.sc || W.ilm) return; let b = null, bd = 3.2; for (const e of loomad) { if (e.lend > .2 || e.tuttav > T1) continue; const d = Math.hypot(e.x - P.p.x, e.z - P.p.z) - (e.L.l || .4) * .7; if (d < bd) { bd = d; b = e; } } if (b) o.push(G.op('loom', b.L.op, () => pai(b))); },
    tick(dt) {
      T1 += dt; if (W.tuba || W.ilm) { if (loomad.length) tyhjaks(); return; }
      let alg = false; if (!vP || Math.hypot(P.p.x - vP.x, P.p.z - vP.z) > 60) { tyhjaks(); vx = vz = 0; alg = true; vP = P.p.clone(); kudeT = 0; } else if (dt > 0) { vx += ((P.p.x - vP.x) / dt - vx) * Math.min(1, dt * 3); vz += ((P.p.z - vP.z) / dt - vz) * Math.min(1, dt * 3); vP.copy(P.p); }
      for (const e of loomad.slice()) if (Math.hypot(e.x - P.p.x, e.z - P.p.z) > 210) ara(e);
      if ((kudeT -= dt) < 0) { kudeT = loomad.length < 6 ? .4 : 1.5; if (W.tiles.size < 4) kudeT = .2; else if (loomad.length < 16) kude(alg || loomad.length == 0 && Math.hypot(vx, vz) < 1); }
      for (const e of loomad) liigu(e, dt); jutud(dt); pilt();
    }
  };
});
