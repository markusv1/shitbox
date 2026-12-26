// "Kerb renoveerib peatuse": junk carried to a sad bus stop, stacked in a small balance game, judged by the bus driver, rebuilt with tape, and an old lady sits in it anyway.
// State: S.lugu.o = { v: concept heard, kaes: thing in the arms, too: { thing: 1 } brought, pandud: [[thing, cm off the middle]] bottom up, libises, kukk: 0 stands | 1 bus called | 2 fallen, rull: tape in hand, pysti: { thing: 1 }, teibitud, memm: 0 | 1 sits, lopp }.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, pick, clamp } = G, PI = Math.PI, o = () => (G.S.lugu.o ||= {});
  const SX = 3712.5, SZ = 46801.4, RULL = [3710.3, 46800.4], BZ = 46797.4, BX = 3710;
  const A = {
    tugitool: { n: 'tugitool', v: 'Võta tugitool', y: 'Tõsta tugitool püsti', s: [3701, 46808], h: .95, w: 90, top: 66, m: 5, p: 40, c: '#a8433a', uut: ['tugitool. keegi on selle sees elanud', 'raske nagu ämm'] },
    koonus: { n: 'koonus', v: 'Võta koonus', y: 'Tõsta koonus püsti', s: [3722, 46800.6], h: .6, w: 36, top: 18, m: 1, p: 32, c: '#e8702a', uut: ['laenan linnalt', 'müts ka olemas'] },
    alus: { n: 'kaubaalus', v: 'Võta kaubaalus', y: 'Tõsta alus püsti', s: [3721.5, 46809], h: .16, w: 110, top: 110, m: 3, p: 14, c: '#b08a52', uut: ['euroalus. disain', 'pinnud tulevad tasuta'] },
    mark: { n: 'liiklusmärk', v: 'Võta liiklusmärk', y: 'Tõsta märk püsti', s: [3699.5, 46800.6], h: .7, w: 46, top: 46, m: 2, p: 30, c: '#f2c522', uut: ['seisis niisama püsti', 'nüüd pole kellelgi eesõigust'] },
    prill: { n: 'prill-laud', v: 'Võta prill-laud', y: 'Tõsta prill-laud püsti', s: [3712, 46813], h: .12, w: 50, top: 40, m: 1, p: 12, c: '#f4f2ea', uut: ['veel soe', 'kaelas istub hästi'] }
  }, K = Object.keys(A);
  const KUHJA = [[-1.7, .3], [-1.5, -1], [-2.1, 1.9], [1.5, 1.7], [1.3, -1.1]], MAAS = { tugitool: [-1.5, -.7], koonus: [1.5, -.7], alus: [-1.4, 1.2], mark: [1.4, 1.2], prill: [0, -1.5] };
  const kerb = () => G.who == 'kerb', muu = (...l) => l.find(k => k != G.who);
  const maa = (x, z) => W.ground(x, z), d = (x, z) => Math.hypot(P.p.x - x, P.p.z - z), jalgsi = () => !P.car && !G.kus.sees;
  const mk = (x, z, h, n) => [x, maa(x, z) + h, z, n], all = () => K.every(k => o().too?.[k]), pandud = () => o().pandud || [], kohal = () => jalgsi() && d(SX, SZ) < 4.5;
  const nupp = (id, label, fn, main) => ({ ...M.op('pt_' + id, label, fn, 0), ...(main ? { pea: 1, jrk: -2 } : {}) });
  const ST = [['boge', 'ma ei istuks'], ['vargas', 'jorr see on ju prügi'], ['euro', 'garantii on null aastat'], ['habe', 'lohista kiiremini, arhitekt'], ['boge', 'sa said selle eest diplomi v'], ['vargas', 'mu onu ehitas sellise. onu pole enam meiega'], ['euro', 'kes selle arve maksab']];
  const KS = ['ettevaatlikult, see on originaal', 'ära kriibi ajalugu', 'sina oled tööjõud, mina olen visioon', 'natuke rohkem hingega', 'nii ei tõsta. nii tõstab amatöör'];
  let kriit = 0;
  const torge = () => { if (M.raagib) return; if (kerb()) { const l = ST[kriit++ % ST.length]; M.say(muu(l[0], 'boge', 'habe'), l[1], 2.4); } else M.say('kerb', KS[kriit++ % KS.length], 2.4); };

  // ---------- the props: every thing is one baked mesh
  let root = null, mm = {}, rull = null, ribad = [], buss = null, juht = null, memm = null, memmS = null, liik = null, kukkA = 1, tel = [], maalid = [], seinad = [];
  const mati = () => root.userData.m ||= new T.MeshLambertMaterial({ vertexColors: true });
  const kypseta = (osad, vanem = root) => {
    const pos = [], nor = [], col = [], c = new T.Color(), M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V1 = new T.Vector3(1, 1, 1), V = new T.Vector3();
    for (const [geo, v, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0] of osad) { const g = geo.index ? geo.toNonIndexed() : geo; M4.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), V1); g.applyMatrix4(M4); c.set(v); const p = g.attributes.position.array, n = g.attributes.normal.array; for (let i = 0; i < p.length; i += 3) { pos.push(p[i], p[i + 1], p[i + 2]); nor.push(n[i], n[i + 1], n[i + 2]); col.push(c.r, c.g, c.b); } if (g !== geo) g.dispose(); geo.dispose(); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    const m = new T.Mesh(g, mati()), q = new T.Group(); q.add(m); vanem.add(q); return q;
  };
  const B = (w, h, dp) => new T.BoxGeometry(w, h, dp), C = (r0, r1, h, n = 10) => new T.CylinderGeometry(r0, r1, h, n), R = (r, t) => new T.TorusGeometry(r, t, 6, 18);
  // each thing stands on y = 0, front to -z (the road)
  const KUJU = {
    tugitool: () => [[B(.9, .24, .72), 0xa8433a, 0, .23, 0], [B(.66, .1, .56), 0xc25a48, 0, .4, -.04], [B(.9, .56, .2), 0x93372f, 0, .67, .3], [B(.16, .32, .72), 0x93372f, -.42, .48, 0], [B(.16, .32, .72), 0x93372f, .42, .48, 0], ...[-1, 1].flatMap(s => [-1, 1].map(u => [B(.09, .12, .09), 0x3a2a1c, s * .36, .06, u * .28])), [B(.2, .14, .02), 0x6a6a3a, .18, .25, -.365]],
    koonus: () => [[B(.4, .05, .4), 0x2a2a2a, 0, .025, 0], [C(.035, .15, .55, 12), 0xe8702a, 0, .32, 0], [C(.075, .1, .11, 12), 0xf4f2ea, 0, .34, 0]],
    alus: () => [...[-.42, -.21, 0, .21, .42].map(z => [B(1.2, .03, .15), 0xc09a62, 0, .145, z]), ...[-.5, 0, .5].flatMap(x => [-.42, 0, .42].map(z => [B(.14, .1, .14), 0x8a6a3e, x, .08, z])), ...[-.42, 0, .42].map(z => [B(1.2, .03, .15), 0xa8844e, 0, .015, z])],
    mark: () => [[C(.035, .035, .7, 8), 0x9a9ea2, 0, .35, 0], [B(.4, .4, .03), 0xf4f2ea, 0, .42, -.05, 0, 0, PI / 4], [B(.3, .3, .03), 0xf2c522, 0, .42, -.07, 0, 0, PI / 4]],
    prill: () => [[R(.2, .05), 0xf4f2ea, 0, .05, 0, PI / 2], [B(.1, .05, .08), 0xcfccc0, 0, .05, .25]]
  };
  const silt = (w, h, x, y, z, joon) => { const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); joon(c.getContext('2d'), c.width, c.height); const t = new T.CanvasTexture(c), m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = PI; root.add(m); maalid.push(t, m.material, m.geometry); return m; };
  const sein = (a, b, w, l) => ({ p: new T.Vector3(a, 0, b), face: 0, w, l, v: 0, liik: 'sein' });
  const ehita = () => {
    if (root) return; root = new T.Group(); G.scene.add(root);
    seinad = [sein(SX - 4, SZ + 1.68, 1.45, .1), sein(SX - 5.42, SZ + 1.1, .1, .5), sein(SX, SZ + .05, .55, .45)];
    // the sad old shelter and its sign
    const v = new T.Group(); root.add(v); v.position.set(SX - 4, 0, SZ + 1); tel = [v];
    kypseta([[B(3, .1, 1.5), 0x5a6a5a, 0, 2.3, 0, 0, 0, .07], ...[-1.4, 1.4].flatMap(x => [[B(.09, 2.3, .09), 0x6a7074, x, 1.15, .65], [B(.09, 2.3, .09), 0x6a7074, x, 1.15, -.6]]), [B(2.8, 1.5, .06), 0x7a9486, 0, 1.15, .68], [B(.06, 1.2, 1), 0x7a9486, -1.42, 1.1, .1], [B(1.1, .06, .34), 0x8a6a3e, -.6, .42, .45, 0, 0, -.22], [B(.08, .4, .28), 0x5a5a5a, -1.05, .2, .45], [C(.045, .045, 2.6, 8), 0x8a9094, 2, 1.3, -1.5]], v);
    const q = silt(.95, .5, 2, 2.55, -1.55, (g, w, h) => { g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 54px Arial'; g.textAlign = 'center'; g.fillText('PEATUS', w / 2, 62); g.font = 'bold 28px Arial'; g.fillText('buss: millalgi', w / 2, 112); }); v.add(q);
    for (const k of K) mm[k] = kypseta(KUJU[k]());
    rull = kypseta([[R(.16, .065), 0x9a9ea6, 0, .07, 0, PI / 2], [C(.09, .09, .1, 12), 0x8a6a3e, 0, .06, 0]]);
    for (let i = 0; i < 6; i++) { const r = kypseta([[B(.66, .07, .035), 0xa8acb4, 0, 0, -.32], [B(.66, .07, .035), 0xa8acb4, 0, 0, .32], [B(.035, .07, .66), 0xa8acb4, -.32, 0, 0], [B(.035, .07, .66), 0xa8acb4, .32, 0, 0]]); r.visible = false; ribad.push(r); }
  };
  // where a thing of the tower stands: [x, height over the ground, z]
  const torn = i => { const l = pandud(); let y = 0, tool = 0; for (let k = 0; k < i; k++) { y += A[l[k][0]].h; if (l[k][0] == 'tugitool') tool = .3; } return [SX - l[i][1] / 100, y, SZ + tool]; };
  const korgus = () => pandud().reduce((s, [k]) => s + A[k].h, 0);
  const paiguta = dt => {
    const x = o(), l = pandud(); kukkA = Math.min(1, kukkA + dt / 1.1);
    for (const v of tel) v.position.y = maa(SX - 4, SZ + 1);
    seinad.forEach((q, i) => { q.p.y = maa(q.p.x, q.p.z); if (i < 2 || l.length && (x.kukk != 2 || K.some(k => x.pysti?.[k]))) W.liikuv.add(q); else W.liikuv.delete(q); });
    const s = G.ALL[G.who]?.m?.suurus || 1, fx = Math.sin(P.face), fz = Math.cos(P.face), sl = G.S.lugu.i;
    K.forEach((k, n) => {
      const g = mm[k], i = l.findIndex(q => q[0] == k); g.rotation.set(0, 0, 0); g.scale.setScalar(1);
      if (x.kaes == k) { const [f, y, rx] = { tugitool: [-.05, 1.82, -.1], alus: [0, 1.95, 0], mark: [.05, 1.75, .3], koonus: [0, 1.78, 0], prill: [.02, 1.45, 0] }[k]; g.visible = !P.car; g.position.set(P.p.x + fx * f * s, P.p.y + y * s, P.p.z + fz * f * s); g.rotation.set(rx, P.face + (k == 'tugitool' ? PI : 0), 0, 'YXZ'); return; }
      g.visible = true;
      if (i >= 0) { const [a, y, b] = torn(i); if (x.kukk == 2 && !x.pysti?.[k]) { const [mx, mz] = MAAS[k], X = SX + mx, Z = SZ + mz, q = kukkA; g.position.set(a + (X - a) * q, maa(a, b) + y * (1 - q) + Math.sin(q * PI) * .8 + (maa(X, Z) - maa(a, b)) * q + (k == 'tugitool' ? .4 * q : 0), b + (Z - b) * q); g.rotation.set(0, n * 1.3 * q, (k == 'alus' || k == 'prill' ? .15 : 1.45) * q); } else g.position.set(a, maa(a, b) + y, b); }
      else if (x.too?.[k]) { const [a, b] = KUHJA[n]; g.position.set(SX + a, maa(SX + a, SZ + b), SZ + b); }
      else { const [a, b] = A[k].s; g.position.set(a, maa(a, b), b); }
    });
    rull.visible = sl <= 4 && !x.rull; rull.position.set(RULL[0], maa(...RULL), RULL[1]);
    const h = korgus(), n = x.teibitud ? 6 : x.mahk || 0; ribad.forEach((r, i) => { r.visible = i < n; r.position.set(SX + Math.sin(i * 2.1) * .07, maa(SX, SZ) + .12 + i * (h - .3) / 5.5, SZ + .06); r.rotation.set(Math.sin(i * 3) * .1, i * .2, Math.cos(i * 4) * .14); r.scale.set(1.3 - i * .06, 1, 1.2); });
  };
  // the friends stand by and have opinions; the taped one stands against the tower
  const SEIS = [[3716.4, 46801], [3716.8, 46803], [3705.6, 46800], [3717.6, 46801.8]];
  const ohver = () => muu('euro', 'boge', 'vargas');
  let laval = 0, teipiS = null;
  const sobrad = () => {
    const near = d(SX, SZ) < 14 && jalgsi(); if (!near) { if (laval) { laval = 0; for (const g of Object.values(G.ALL)) M.vabaks(g); } return; }
    if (laval) return; laval = 1; let i = 0; const k = ohver(), x = o();
    for (const g of G.crew) { const teip = G.ALL[k] === g && x.teibitud, [a, b] = teip ? [SX - 1.25, SZ] : SEIS[i++ % 4]; M.laval(g, { x: a, z: b, face: teip ? PI : Math.atan2(SX - a, SZ - b) }); }
    if (teipiS) { teipiS.removeFromParent(); teipiS = null; } if (x.teibitud) { teipiS = kypseta([.75, 1, 1.25].map((y, j) => [R(.34, .035), 0xa8acb4, 0, y, 0, PI / 2 + (j - 1) * .15])); teipiS.position.set(SX - 1.25, maa(SX - 1.25, SZ), SZ); }
  };
  const uuesti = () => { laval = 0; for (const g of Object.values(G.ALL)) M.vabaks(g); };

  // ---------- the bus, on the real road, drives east and stops with its door to the stop
  const tee = () => {
    if (buss) return; const b = [[B(2.4, 2.1, 9), 0xf2f0e8, 0, 1.6, 0], [B(2.44, .55, 9.04), 0x2a5a8a, 0, .85, 0], [B(2.46, .14, 9.06), 0xf2b92a, 0, 1.18, 0], [B(2.45, .85, 7.2), 0x26404e, 0, 1.95, -.7], [B(2.2, 1.1, .06), 0x26404e, 0, 1.9, 4.5], [B(.05, 1.9, 1), 0x14222c, -1.22, 1.35, 3.45], ...[-1, 1].flatMap(s => [2.9, -2.9].map(z => [C(.48, .48, .3, 12), 0x1c1c1e, s * 1.08, .48, z, 0, 0, PI / 2])), ...[-1, 1].map(s => [B(.3, .16, .06), 0xfff2c0, s * .8, .85, 4.53])];
    buss = kypseta(b); buss.rotation.y = PI / 2; buss.userData.x = 3668; buss.userData.ara = 0; buss.position.set(3668, maa(3668, BZ), BZ); G.fx('horn');
  };
  const bussAra = () => { if (liik) { W.liikuv.delete(liik); liik = null; } if (buss) { buss.removeFromParent(); buss.children[0].geometry.dispose(); buss = null; } if (juht) { M.rahvasAra(juht); juht = null; } };
  const soida = dt => {
    if (!buss) return; const u = buss.userData; let x = u.x;
    if (u.ara) { x += (u.v = Math.min(11, (u.v || 0) + dt * 4)) * dt; if (x > 3738) return bussAra(); }
    else x += Math.min((BX - x) * 1.3, 10) * dt;
    u.x = x; buss.position.set(x, maa(x, BZ), BZ); liik ||= { p: new T.Vector3(), face: PI / 2, w: 1.2, l: 4.5, pauk() { } }; liik.p.copy(buss.position); W.liikuv.add(liik);
  };
  const HINNE = ['null', 'üks', 'kaks', 'kolm', 'neli'];
  const hinne = () => { const l = pandud(); let s = 0; for (let i = 1; i < l.length; i++) s += Math.abs(l[i][1] - l[i - 1][1]); return clamp(4 - Math.floor(s / 4 / 7) - (o().libises > 1 ? 1 : 0), 1, 4); };
  const kukuta = () => { o().kukk = 2; kukkA = 0; G.fx('smash'); G.toast('PRAUH', 'bad'); };
  const vaata = () => { const gy = maa(SX, SZ), far = innerHeight > innerWidth ? 9 : 7; M.hold({ x: SX + 2.1, y: maa(SX + 2.1, SZ + .4), z: SZ + .4, face: -PI * .7, vaade: M.vaade([SX + .8, gy + 4.6, SZ + far], [SX + .4, gy + .9, SZ - 1], [66, 50]) }, { out: [SX + 2.1, maa(SX + 2.1, SZ - .2), SZ - .2, -PI / 2] }); };
  const kohtus = () => {
    if (jalgsi() && d(SX, SZ) < 20) vaata(); juht = M.inimene({ x: BX + 3.5, z: BZ + 1.9, a: -.3, nimi: 'bussijuht', look: { top: 0x2a4a7a, hair: 0x8a8a8a, age: 56 } });
    const n = hinne(), j = (t, s) => () => juht && G.say(juht, t, s || 2.4), oot = s => s;
    M.jutt([j('mis asi see on'), oot(2.6), ['P', 'uus ootepaviljon'], j('ma olen siin kakskümmend aastat peatunud'), oot(2.8), j('esimest korda tahan edasi sõita'), oot(2.8), j(`hinne: ${HINNE[n]} viiest`), oot(2.4), [muu('kerb', 'habe'), n > 2 ? 'see on rohkem kui koolis' : 'sa ei tunne kunsti'], j('panen tuututi. kontrollin konstruktsiooni', 2.4), oot(2.6),
      () => G.fx('horn'), oot(.7), () => kukuta(), oot(1.5), ['P', kerb() ? 'see oli kavandatud' : 'arhitekt ütleb, et see oli kavandatud'], j('homme samal ajal. kiivriga'), oot(2.6), () => { if (buss) buss.userData.ara = 1; if (juht) { M.rahvasAra(juht); juht = null; } G.add(25, 'bussijuht andis hinde'); }, [muu('boge', 'habe'), 'teip. autos pole, aga siin on']], () => { o().bussOk = 1; M.lase(); });
  };

  // ---------- the building game: the thing in the hands sways, move and let go
  const alustaMang = () => {
    let valik = 0, b = pick([-1, 1]) * (30 + Math.random() * 30), t = Math.random() * 6, sonum = '', st = 0, g2 = null;
    const jarel = () => K.filter(k => !pandud().some(q => q[0] == k)), asi = () => jarel()[valik % Math.max(1, jarel().length)];
    const toetus = () => { const l = pandud(); return l.length ? { u: l[l.length - 1][1], w: A[l[l.length - 1][0]].top } : null; };
    const x = () => clamp(b + Math.sin(t * 2.1) * (8 + M.purju() * 20), -95, 95);
    const kindel = l => { for (let i = 1; i < l.length; i++) { let m = 0, s = 0; for (let j = i; j < l.length; j++) { m += A[l[j][0]].m; s += A[l[j][0]].m * l[j][1]; } if (Math.abs(s / m - l[i - 1][1]) > A[l[i - 1][0]].top / 2) return false; } return true; };
    const pane = () => {
      const k = asi(); if (!k) return; let u = Math.round(x()); const s = toetus(), l = [...pandud(), [k, u]];
      if (!kindel(l)) {
        const n = o().libises = (o().libises || 0) + 1; G.fx('hit'); if (n < 3) { sonum = pick(['maas see on', 'gravitatsioon on vastu', 'libises maha']); st = 1.6; b = pick([-1, 1]) * (30 + Math.random() * 30); if (kerb()) M.say(muu('boge', 'habe'), pick(['ilus kukkumine', 'see on su kontsept v', 'röntgenisse sellega']), 2.2); else M.say('kerb', pick(['tunneta raskust, mees', 'see on kandev asi', 'EI EI EI']), 2.2); return; }
        u = s ? s.u : 0; G.toast('noh, teip hoiab. jäi paika');
      }
      (o().pandud ||= []).push([k, u]); G.fx('clank'); M.toon(300 + pandud().length * 80, .15, .1); valik = 0; b = pick([-1, 1]) * (30 + Math.random() * 30); if (pandud().length < 5 && Math.random() < .7) torge();
      if (pandud().length >= 5) { M.lopp(); M.lase(); G.add(30, 'peatus sai ümber ehitatud'); M.jutt([['kerb', kerb() ? 'valmis. arhitektuuriauhind tuleb postiga' : 'ärge hingake. see on valmis'], [muu('euro', 'boge'), 'see kõigub']]); }
    };
    const kuju = (k, u, y) => { const a = A[k], X = 180 + u, h = a.p, g = g2; g.fillStyle = a.c; const r = (x, y, w, h) => g.fillRect(x, y, w, h);
      if (k == 'alus') { r(X - 55, y - h, 110, 4); r(X - 55, y - 3, 110, 3); for (const q of [-55, -7, 41]) r(X + q, y - h + 4, 14, h - 7); }
      else if (k == 'tugitool') { r(X - 45, y - 22, 90, 17); r(X - 33, y - h, 66, h - 20); r(X - 45, y - 30, 14, 12); r(X + 31, y - 30, 14, 12); r(X - 40, y - 5, 8, 5); r(X + 32, y - 5, 8, 5); }
      else if (k == 'koonus') { r(X - 18, y - 4, 36, 4); g.beginPath(); g.moveTo(X - 14, y - 3); g.lineTo(X - 9, y - h); g.lineTo(X + 9, y - h); g.lineTo(X + 14, y - 3); g.fill(); g.fillStyle = '#fff'; r(X - 12, y - 18, 24, 6); }
      else if (k == 'mark') { g.fillStyle = '#9a9ea2'; r(X - 3, y - h, 6, h); g.fillStyle = a.c; g.beginPath(); g.moveTo(X, y - h); g.lineTo(X + 23, y - h + 13); g.lineTo(X, y - h + 26); g.lineTo(X - 23, y - h + 13); g.fill(); r(X - 22, y - h, 44, 3); }
      else { g.beginPath(); g.ellipse(X, y - h / 2, 25, h / 2, 0, 0, 7); g.fill(); g.fillStyle = '#241811'; g.beginPath(); g.ellipse(X, y - h / 2, 13, 2.5, 0, 0, 7); g.fill(); } };
    const kiri = (s, X, y, px, c, al = 'center') => { g2.font = `700 ${px}px "PT Sans",Arial,sans-serif`; g2.textAlign = al; g2.fillStyle = c; g2.fillText(s, X, y); };
    const gy = maa(SX, SZ);
    const pysti = innerHeight > innerWidth, taht = pysti ? [SX - .2, gy + 3.7, SZ] : [SX, gy + (innerHeight < 500 ? 1.85 : 1.75), SZ];
    M.hold({ x: SX + 2, y: gy, z: SZ + .3, face: -PI / 2, vaade: M.vaade([SX, gy + 2.8, SZ - (pysti ? 8 : 6)], taht, [72, 58]) }, { out: [SX + 2, gy, SZ - .2, -PI / 2] });
    M.alusta({ nimi: 'ehita', joon: 1, get x() { return x(); }, get siht() { return toetus()?.u ?? 0; }, get asi() { return asi(); },
      tick(dt) {
        t += dt; st -= dt; b = clamp(b + (G.inp?.x || 0) * dt * 60, -85, 85); g2 ||= document.getElementById('lmP').getContext('2d'); const g = g2, k = asi(); g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); g.fillStyle = '#5b4a3a'; g.fillRect(20, 160, 320, 4);
        let y = 160; for (const [q, u] of pandud()) { kuju(q, u, y); y -= A[q].p; }
        const s = toetus(); if (s) { g.fillStyle = '#5aa84a'; g.fillRect(180 + s.u - s.w / 2, y - 2, s.w, 3); }
        if (k) { g.globalAlpha = .9; kuju(k, x(), y - 5); g.globalAlpha = 1; g.strokeStyle = '#ffd23f'; g.lineWidth = 1; g.beginPath(); g.moveTo(180 + x(), y - 4); g.lineTo(180 + x(), 162); g.stroke(); }
        kiri(st > 0 ? sonum : k ? A[k].n : '', 10, 18, 16, st > 0 ? '#ff9a8a' : '#ffd23f', 'left'); kiri(`${pandud().length}/5`, 350, 18, 16, '#fff6df', 'right'); if (!pandud().length) kiri('vii paika, lase lahti', 350, 36, 12, '#fff6df', 'right');
      },
      nupud: () => [['Vasakule', () => { b = clamp(b - 12, -85, 85); }], ['Paremale', () => { b = clamp(b + 12, -85, 85); }], ['Lase lahti', pane], jarel().length > 1 && ['Võta teine asi', () => { valik++; G.fx('pick'); }], ['Astu eemale', () => { M.lopp(); M.lase(); }]].filter(Boolean) });
  };
  const teibi = () => { o().mahk = 0; M.vahel({ nimi: 'teibi kinni', nupud: ['Siit ümber', 'Sealt ümber'], mitu: 12, teeb: k => { o().mahk = Math.floor(k * 6); G.fx('swing'); if (k == .5) M.say(ohver(), 'oot, see on minu käsi', 2.4); }, lopp: () => { o().teibitud = 1; o().mahk = 6; uuesti(); G.fx('pick'); G.add(20, 'kõik on teibis, üks sõber ka'); M.jutt([[ohver(), 'MA OLEN KA SEAL SEES'], [muu('kerb', 'habe'), kerb() ? 'sa oled nüüd kandekonstruktsioon' : 'arhitekt ütleb, et sa toetad']]); } }); };

  // ---------- the old lady comes from the east, climbs into the armchair and sits
  const istekoht = () => { const i = pandud().findIndex(q => q[0] == 'tugitool'); const [x, y, z] = i < 0 ? [SX, 0, SZ] : torn(i); return [x, maa(x, z) + y + .46, z - .08]; };
  const LOOK = { top: 0x8a5a86, hair: 0xd8d4cc, age: 82, woman: true, hairStyle: 'bun', height: .9 };
  let kond = null;
  const memmeAra = () => { if (memm) { M.rahvasAra(memm); memm = null; } kond = null; memmS = null; };
  const memmTick = dt => {
    const x = o(); if (x.memm) { if (memmS != 'istub') { memmeAra(); const [a, y, b] = istekoht(); memm = M.inimene({ x: a, y, z: b, a: PI, nimi: 'memm', look: LOOK, pose: 'istub' }); memmS = 'istub'; } const [a, y, b] = istekoht(); memm.p.set(a, y, b); return; }
    if (memmS != 'kond') { memmeAra(); kond = [SX + 9, SZ - .9]; memm = M.inimene({ x: kond[0], y: maa(...kond), z: kond[1], a: -PI / 2, nimi: 'memm', look: LOOK }); memm.ise = true; memm.g.rotation.y = -PI / 2; memmS = 'kond'; }
    kond[0] -= dt * 1.5; if (kond[0] <= SX + .2) { x.memm = 1; G.fx('pick'); memmTick(0); M.jutt([() => G.say(memm, 'oi. lõpuks pink', 2.4), 2.6, ['P', 'see pole veel valmis'], () => G.say(memm, 'mina ka mitte', 2.4)]); return; }
    memm.p.set(kond[0], maa(...kond) + Math.abs(Math.sin(kond[0] * 7)) * .05, kond[1]);
  };

  // ---------- the steps
  const alg = () => { G.varu.rahu = G.varu.vait = true; };
  const uldine = dt => { ehita(); paiguta(dt); sobrad(); soida(dt); };
  const samm = q => ({ ...q, start() { alg(); q.start?.(); }, cont() { alg(); uuesti(); ehita(); paiguta(1); q.cont?.(); }, tick(dt, t) { M.tick(dt, t); uldine(dt); q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; q.opts(l); } });
  const tagasi = l => l.push(nupp('peatus', 'Jaluta peatuse juurde', () => G.tele(SX + 1, SZ - 1.6, 0), 1));

  const kontsept = samm({
    id: 'kontsept', todo: () => 'kuula ära, mis plaan on', mark: () => mk(SX - 2, SZ, 2.4, 'PEATUS'),
    opts(l) { if (kohal() && !M.raagib) l.push(nupp('plaan', kerb() ? 'Esitle kontsepti' : 'Küsi, mis plaan on', () => M.jutt([['kerb', 'vaadake seda peatust'], ['kerb', 'ta karjub abi järele'], [muu('boge', 'habe'), 'see on post ja katkine pink'], ['kerb', 'praegu küll. minu kontsept: ISTUV OOTUS'], [muu('vargas', 'boge'), 'jorr mobokas kontsept'], [muu('euro', 'vargas'), 'mis eelarve on'], ['kerb', 'null eurot. materjal vedeleb ümberringi'], [muu('habe', 'euro'), 'varastame siis'], ['kerb', 'TAASKASUTAME']], () => { o().v = 1; }), 1)); else if (jalgsi() && d(SX, SZ) > 14) tagasi(l); },
    ok: () => !!o().v && !M.raagib, skip() { o().v = 1; }
  });
  const lahim = () => K.filter(k => !o().too?.[k]).sort((a, b) => d(...A[a].s) - d(...A[b].s))[0];
  const korje = samm({
    id: 'korje', todo: () => o().kaes ? `vii ${A[o().kaes].n} peatuse juurde` : `too peatusele kraami (${K.filter(k => o().too?.[k]).length}/5)`,
    mark: () => { const k = o().kaes; if (k) return mk(SX, SZ, 1.4, 'PEATUS'); const n = lahim(); return n ? mk(...A[n].s, 1.6, A[n].n.toUpperCase()) : null; },
    tick() { P.kiirus = o().kaes == 'tugitool' || o().kaes == 'alus' ? .75 : 1; },
    opts(l) {
      if (!jalgsi()) return; const k = o().kaes;
      if (k) { if (d(SX, SZ) < 4.5) l.push(nupp('maha', 'Pane maha', () => { (o().too ||= {})[k] = 1; o().kaes = null; P.kiirus = 1; G.fx('hit'); G.add(5, `${A[k].n} on kohal`); torge(); }, 1)); l.push({ ...nupp('viska', 'Viska käest', () => { o().kaes = null; P.kiirus = 1; G.fx('hit'); M.say('P', 'läks tagasi oma kohale. ise', 2.2); }), lopp: 1 }); return; }
      const n = K.find(q => !o().too?.[q] && d(...A[q].s) < 2.2); if (n) l.push(nupp('vota', A[n].v, () => { o().kaes = n; G.fx('pick'); M.say('P', pick(A[n].uut), 2.4); }, 1));
    },
    ok: () => { if (!all()) return false; P.kiirus = 1; return true; }, skip() { o().too = Object.fromEntries(K.map(k => [k, 1])); o().kaes = null; P.kiirus = 1; }
  });
  const ehitus = samm({
    id: 'ehitus', todo: () => `lao peatus valmis (${pandud().length}/5)`, mark: () => mk(SX, SZ, 1.8, 'EHITUS'),
    opts(l) { if (kohal() && pandud().length < 5) l.push(nupp('ehita', pandud().length ? 'Ehita edasi' : 'Alusta ehitamist', alustaMang, 1)); else if (jalgsi() && d(SX, SZ) > 14) tagasi(l); },
    ok: () => pandud().length >= 5 && !M.nyyd && !M.raagib, skip() { M.lopp(); M.lase(); o().pandud = [['alus', 0], ['tugitool', 0], ['mark', 0], ['koonus', 0], ['prill', 0]]; }
  });
  let kaimas = 0, joudis = 0;
  const bussS = samm({
    id: 'buss', todo: () => o().kukk ? 'kuula, mis bussijuht arvab' : 'oota bussi ja lase peatus hinnata', mark: () => mk(SX + 2, SZ - 1.5, 2, 'BUSS'),
    cont() { kaimas = joudis = 0; if (o().kukk == 2 && !o().bussOk) o().kukk = 1; kukkA = 1; },
    tick() {
      const x = o(); if (!x.kukk) return;
      if (!x.bussOk && !kaimas && d(SX, SZ) < 30) { kaimas = 1; joudis = 0; tee(); }
      if (kaimas && !joudis && buss && BX - buss.userData.x < .4) { joudis = 1; kohtus(); }
    },
    opts(l) { if (kohal() && !o().kukk) l.push(nupp('oota', 'Oota bussi', () => { o().kukk = 1; kaimas = 0; M.say('P', 'nüüd vaatame', 2); }, 1)); else if (jalgsi() && d(SX, SZ) > 14) tagasi(l); },
    ok: () => !!o().bussOk && o().kukk == 2 && !M.raagib, skip() { M.jutt([]); M.lase(); bussAra(); o().kukk = 2; o().bussOk = 1; kukkA = 1; }
  });
  const pysti = () => K.filter(k => !o().pysti?.[k]), maasK = k => [SX + MAAS[k][0], SZ + MAAS[k][1]];
  const jargmine = () => pysti().sort((a, b) => d(...maasK(a)) - d(...maasK(b)))[0];
  const teip = samm({
    id: 'teip', todo: () => !o().rull ? 'võta teibirull' : pysti().length ? `tõsta kraam püsti (${5 - pysti().length}/5)` : 'teibi kogu asi kokku',
    mark: () => !o().rull ? mk(...RULL, .9, 'TEIP') : pysti().length ? mk(...maasK(jargmine()), 1.2, A[jargmine()].n.toUpperCase()) : mk(SX, SZ, 1.8, 'TEIBI'),
    opts(l) {
      if (!jalgsi()) return; if (d(SX, SZ) > 14) return tagasi(l);
      if (!o().rull) { if (d(...RULL) < 2.4) l.push(nupp('rull', 'Võta teip', () => { o().rull = 1; G.fx('pick'); M.say('P', 'hõbedane. lahendab kõik', 2.2); }, 1)); return; }
      const k = pysti().length && jargmine();
      if (k) { if (d(...maasK(k)) < 2.4) l.push(nupp('pysti', A[k].y, () => { (o().pysti ||= {})[k] = 1; G.fx('clank'); G.puff?.(); torge(); }, 1)); }
      else if (kohal() && !o().teibitud) l.push(nupp('teibi', 'Teibi kinni', teibi, 1));
    },
    ok: () => !!o().teibitud && !M.nyyd && !M.raagib, skip() { M.lopp(); o().rull = 1; o().pysti = Object.fromEntries(K.map(k => [k, 1])); o().teibitud = 1; uuesti(); }
  });
  const memmSamm = samm({
    id: 'memm', todo: () => o().memm ? 'küsi memmelt, kuidas istub' : 'keegi tuleb. oota', mark: () => memm ? [memm.p.x, memm.p.y + 1.6, memm.p.z, 'MEMM'] : mk(SX, SZ, 2, 'PEATUS'),
    tick(dt) { memmTick(dt); },
    opts(l) {
      if (!jalgsi()) return; if (d(SX, SZ) > 14) return tagasi(l); if (!o().memm || M.raagib) return;
      const m = (t, s) => () => memm && G.say(memm, t, s || 2.4);
      if (!o().kysis) { if (d(SX, SZ) < 4.5) l.push(nupp('kysi', 'Küsi, kas on mugav', () => M.jutt([['P', 'kas on mugav v'], m('pehmem kui eelmine peatus'), 2.6, m('prill-laud on täpselt minu oma'), 2.6, [muu('boge', 'habe'), 'ma ei küsiks edasi'], ['kerb', kerb() ? 'näete. KASUTAJA ON RAHUL' : 'KASUTAJA ON RAHUL'], m('millal buss tuleb v'), 2.4, [muu('euro', 'vargas'), 'ta käis just ära. ja ei tule enam']], () => { o().kysis = 1; }), 1)); }
      else l.push({ ...nupp('jata', 'Jäta memm istuma', () => { o().lopp = 1; G.toast('peatus on renoveeritud. vald juba helistab lammutajale', 'huge'); }, 1), lopp: 1 });
    },
    ok: () => !!o().lopp, skip() { o().memm = 1; o().lopp = 1; }
  });
  return {
    id: 'rapla_peatus', nimi: 'Kerb renoveerib peatuse', sammud: [kontsept, korje, ehitus, bussS, teip, memmSamm],
    lopp() { M.kinni(); juht = memm = null; memmS = null; kond = null; bussAra(); for (const q of seinad) W.liikuv.delete(q); seinad = []; if (root) { root.removeFromParent(); root.traverse(q => q.geometry?.dispose()); root.userData.m?.dispose(); for (const q of maalid) q.dispose(); root = null; } mm = {}; ribad = []; rull = teipiS = null; tel = []; maalid = []; laval = 0; kaimas = joudis = 0; P.kiirus = 1; G.varu.rahu = G.varu.vait = false; }
  };
});
