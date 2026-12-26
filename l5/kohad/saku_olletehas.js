// The brewery at Saku (here Paku): a red brick brewhouse with a tower, a white hall behind it, a yard of tall steel tanks and stacks of crates; inside a tasting cellar pub with old bottles and a brewing hall with copper kettles and a bottling line. Frame: the middle of the west front, +z out to the yard, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const TE = 0xa4503a, TT = 0x7a3626, VA = 0xe8e4d8, KL = 0x34505e, RO = 0x5c6064, ST = 0xc3cace, SS = 0x8d969c, VK = 0xb8733a, PU = 0x2f6b3a, KO = 0x8a6238, TU = 0x2a1e16, KU = 0xd0a840;
  const SILT = ['PAKU ÕLU', 'ÕLLEMUUSEUM  PUBI', 'PAKU ORIGINAAL', 'TSEHH  →', 'HELE   TUME   SIIDER', 'ÄRA JOO TANKIST', 'EST. 1820', 'EKSKURSIOON'];
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => SILT.forEach((t, i) => { const y = i * 64; g.fillStyle = i == 5 ? '#e8c020' : i % 2 ? '#f0e8d0' : '#1f5a30'; g.fillRect(0, y, 512, 64); g.strokeStyle = '#c8a038'; g.lineWidth = 6; g.strokeRect(3, y + 3, 506, 58); g.fillStyle = i == 5 || i % 2 ? '#22180e' : '#f8e8b0'; g.font = 'bold 42px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, y + 34, 480); }));
  const silt = (K, i, w, h, x, y, z, a = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, pildid(K), x, y, z); m.rotation.y = a; return m; };
  const TANGID = []; for (const x of [-4.8, -11.4]) for (let i = 0; i < 4; i++) TANGID.push([x, -20.5 - i * 7]);

  // what stands outside: lahe with the trimmings, else the far shape
  const kere = (K, lahe, maa = () => 0) => {
    const box = (x0, y0, z0, x1, y1, z1, c) => K.mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), K.mat(c), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const cyl = (r0, r1, h, n, c, x, y, z) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const katus = (x0, x1, z0, z1, y, h, c) => { const s = new T.Shape([new T.Vector2(x0, 0), new T.Vector2(x1, 0), new T.Vector2((x0 + x1) / 2, h)]), g = new T.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); K.mesh(g, K.mat(c), 0, y, z0); };
    box(-13.5, -.6, -15.5, 14, 12, 0, TE); box(1.8, -.6, -52, 14, 9, -15.5, VA); box(7.2, -.6, -6.5, 14.1, 23, .25, TE);
    katus(-14, 7.2, -15.8, .3, 12, 3.4, RO); katus(1.5, 14.3, -52.3, -15.5, 9, 2, RO);
    K.mesh(new T.ConeGeometry(5, 5, 4), K.mat(RO), 10.65, 25.5, -3.1).rotation.y = PI / 4;
    for (const [x, z] of TANGID) { cyl(.5, 2.5, 2, lahe ? 12 : 6, SS, x, 1, z); cyl(2.5, 2.5, 11, lahe ? 12 : 6, ST, x, 3, z); cyl(2.5, .4, 1.1, lahe ? 12 : 6, ST, x, 14, z); if (!lahe) continue; for (const y of [5.5, 9, 12.5]) cyl(2.56, 2.56, .14, 12, SS, x, y, z); for (const d of [-1.6, 1.6]) for (const e of [-1.6, 1.6]) box(x + d - .12, -.3, z + e - .12, x + d + .12, 3.2, z + e + .12, RO); }
    silt(K, 0, 6.4, .8, 10.65, 18.5, .3);
    if (!lahe) return;
    // brick trim, windows, the clock, pipes
    for (const y of [4.4, 8.4, 11.7]) box(-13.6, y, -15.6, 14.1, y + .3, .1, VA);
    for (let i = 0; i < 6; i++) { const x = -11.6 + i * 3.6; for (const y of [1.2, 5.6, 9]) { if (y == 1.2 && Math.abs(x) < 2.6) continue; if (x > 6) continue; const h = y == 9 ? 2 : 2.4; box(x - .85, y - .1, -.02, x + .85, y + h + .1, .08, VA); box(x - .72, y, .08, x + .72, y + h, .12, KL); box(x - .04, y, .12, x + .04, y + h, .14, VA); box(x - .72, y + h * .55, .12, x + .72, y + h * .55 + .08, .14, VA); K.mesh(new T.CircleGeometry(.85, 8, 0, PI), K.mat(VA), x, y + h + .08, .09); } }
    for (const x of [9, 12.3]) for (const y of [1.2, 5.6, 9.2, 13]) { box(x - .7, y - .1, .25, x + .7, y + 2.1, .3, VA); box(x - .58, y, .3, x + .58, y + 2, .33, KL); }
    { K.mesh(new T.CircleGeometry(1.3, 20), K.mat(0xf4f0e4), 10.65, 20.8, .3); box(10.6, 20.8, .31, 10.7, 21.8, .34, TU); box(10.65, 20.75, .31, 11.4, 20.85, .34, TU); }
    for (let i = 0; i < 8; i++) { const z = -19 - i * 4.2; box(14, 1.5, z - 1.2, 14.08, 4, z + .2, KL); box(14, 5.5, z - 1.2, 14.08, 7.6, z + .2, KL); }
    for (const x of [-4.8, -11.4]) { const r = cyl(.18, .18, 25, 6, SS, x, 0, 0); r.rotation.x = H2; r.position.set(x, 15.4, -31); }
    box(-11.4, 15.3, -15.6, -4.8, 15.5, -15.3, SS); box(-4.9, 12, -15.6, -4.6, 15.5, -15.3, SS);
    // the door: a porch of green with the pub sign
    box(-1.8, -.1, .02, 1.8, 3.3, .14, VA); box(-1.3, 0, .14, 1.3, 2.9, .18, TU); box(-.04, 0, .18, .04, 2.9, .2, KU); box(-2.4, 3.3, 0, 2.4, 3.55, 1.8, PU);
    silt(K, 1, 4.8, .6, 0, 4.0, .16); silt(K, 0, 10, 1.25, -5, 10.55, .16);
    // crates, barrels and the beer lorry in the yard
    const kast = (x, y, z, c) => { box(x - .3, y, z - .2, x + .3, y + .3, z + .2, c); box(x - .24, y + .3, z - .14, x + .24, y + .38, z + .14, 0x5a3a18); };
    for (const [X, Z, n] of [[-7.5, 2.2, 5], [-9, 2.2, 3], [4.5, 2, 4], [-16, -3, 5], [-16, -6, 4]]) { const h = maa(X, Z); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) kast(X - .32 + j * .65, h + i * .4, Z, i % 3 == 2 ? 0xd8a820 : PU); }
    for (const [X, Z] of [[6.6, 1.6], [7.7, 1.8], [7.1, 2.8]]) { const h = maa(X, Z); cyl(.45, .45, 1, 10, KO, X, h, Z); cyl(.48, .48, .08, 10, TU, X, h + .2, Z); cyl(.48, .48, .08, 10, TU, X, h + .75, Z); }
    { const h = maa(-12, 10); box(-16.5, h + .9, 8.8, -10.5, h + 3.4, 11.2, VA); box(-10.3, h + .7, 8.8, -8.3, h + 2.8, 11.2, PU); box(-8.32, h + 1.8, 9, -8.28, h + 2.6, 11, KL); box(-16.5, h + .6, 9, -8.4, h + .9, 11, TU); for (const x of [-15.5, -14, -9.4]) for (const z of [8.8, 11.2]) { const w = K.mesh(new T.CylinderGeometry(.55, .55, .35, 10), K.mat(0x17171a), x, h + .55, z); w.rotation.x = H2; } silt(K, 2, 5.4, .68, -13.5, h + 2.3, 11.22); silt(K, 2, 5.4, .68, -13.5, h + 2.3, 8.78, PI); }
  };

  Koht({
    id: 'saku_olletehas', nimi: 'Paku õlletehas', x: -3950, z: 14262, a: -H2, r: 62, kaugus: 600, etak: [552107], takso: [-3985, 14133, 1.4],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(K, 1, maa);
      K.takista(-13.5, -2, -15.5, 14, 14, 0); K.takista(1.8, -2, -52, 14, 9, -15.5);
      for (const [x, z] of TANGID) K.ring(x, z, 2.6, -1, 8);
      K.takista(-9.6, -1, 1.9, -6.9, 1.6, 2.5); K.takista(3.9, -1, 1.7, 5.3, 1.6, 2.3); K.takista(-16.9, -1, -6.3, -15.1, 2, -2.7); K.takista(6.1, -1, 1.1, 8.2, 1.2, 3.3); K.takista(-16.6, -1, 8.8, -8.3, 3.4, 11.2);
      for (const x of [-8, -4, 0, 4]) for (const z of [2.6, 6.6]) K.ring(x, z, 2, -1, maa(x, z) + .4);
      K.uks(0, .2, 0, { to: 'pubi', label: 'Astu õlletehasesse', w: 2.6 });
      const valvur = K.inimene({ x: 2.6, z: 2.6, y: maa(2.6, 2.6), a: -.3, nimi: 'väravamees Ants', pose: 'seisab', jutt: ['pubi uks on lahti', 'tankid on täis, ära küsi', 'haisu järgi teisipäev', 'kaste loen kolm korda päevas', 'autoga sees käid, jala välja'], look: { top: PU, hair: 0x9a9a9a, age: 63 } });
      K.tegu({ id: 'tank', x: -4.8, z: -16.6, y: maa(-4.8, -16.6), r: 1.6, label: 'Koputa tanki', fn: () => { const g = G(), n = o.tank = (o.tank || 0) + 1; g.varu?.helid?.mangi('kell', g.P?.p?.x, g.P?.p?.z, .5); g.say(g.P, ['PÕMM. täis', 'keegi koputas vastu', 'kümme tuhat liitrit õlut'][(n - 1) % 3], 2.4); if (n == 1) g.add(50, 'koputasid õlletanki'); } });
      K.tegu({ id: 'kast', x: -7.5, z: 3.4, y: maa(-7.5, 3.4), r: 1.4, label: 'Loe kaste', fn: () => { const g = G(); g.say(g.P, K.pick(['üks kast puudu. polnud mina', 'kõik tühjad', 'siit saaks tagatisraha eest auto']), 2.4); if (!o.kast) { o.kast = 1; g.add(30, 'lugesid kaste'); } } });
    },
    kauge(K) { World.ground(-3950, 14262); kere(K, 0); },
    sees: {
      pubi: { h: 4, valgus: { taevas: 0xfff0d8, maa: 0x6a5240 }, tee(K) {
        const G = () => K.G, o = K.o, H = 4;
        const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        const cyl = (r0, r1, h, n, c, x, y, z) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
        const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-12.6, -14.6, 12.6, -.4, 0);
        for (let i = 0; i < 14; i++) box(-12.8 + i * 1.83, -.2, -14.8, -10.97 + i * 1.83, 0, -.2, i % 2 ? 0x6e4a2e : 0x64422a);
        box(-12.8, H, -14.8, 12.8, H + .1, -.2, 0xd8ccb0); for (let z = -12; z < -1; z += 3.6) box(-12.6, H - .3, z, 12.6, H, z + .25, TU);
        box(-13, 0, -15, -12.6, H, -.2, TE, true); box(12.6, 0, -15, 13, H, -.2, TE, true); box(-12.6, 0, -15, 7.2, H, -14.6, TE, true); box(8.8, 0, -15, 12.6, H, -14.6, TE, true); box(7.2, 2.5, -15, 8.8, H, -14.6, TE); box(-12.6, 0, -.4, -1.3, H, -.2, TE, true); box(1.3, 0, -.4, 12.6, H, -.2, TE, true); box(-1.3, 2.7, -.4, 1.3, H, -.2, TE);
        for (const x of [-9, -5, 5, 9]) { box(x - .8, 1.3, -.43, x + .8, 3.1, -.4, VA); box(x - .68, 1.42, -.45, x + .68, 2.98, -.43, 0x9cc4e0); box(x - .03, 1.42, -.47, x + .03, 2.98, -.45, VA); }
        K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 2.4 });
        K.uks(8, -14.5, 0, { to: 'tsehh', label: 'Mine tsehhi', w: 1.6 }); silt(K, 3, 2, .25, 8, 2.8, -14.58);
        // the bar with its taps and bottles
        box(-10, 0, -11.6, -1.6, 1.05, -10.8, KO, true); box(-10.15, 1.05, -11.75, -1.45, 1.13, -10.65, TU);
        for (const [x, c] of [[-8, KU], [-5.8, 0x4a2410], [-3.6, 0xc8d048]]) { cyl(.05, .05, .42, 6, ST, x, 1.13, -11.3); box(x - .07, 1.55, -11.38, x + .07, 1.82, -11.22, c); cyl(.06, .07, .17, 7, 0xd89a20, x + .45, 1.13, -11); cyl(.075, .065, .05, 7, 0xf8f4e8, x + .45, 1.3, -11); }
        box(-10, 0, -14.6, -1.6, 1, -14.15, TU, true); for (let k = 0; k < 3; k++) { box(-10, 1.4 + k * .6, -14.6, -1.6, 1.46 + k * .6, -14.25, TU); for (let i = 0; i < 20; i++) { const x = -9.8 + i * .42; cyl(.09, .09, .24, 6, [0x4a2a10, 0x2a5a24, 0x6a4a18][(i + k) % 3], x, 1.46 + k * .6, -14.42); cyl(.03, .03, .12, 5, KU, x, 1.7 + k * .6, -14.42); } }
        silt(K, 4, 6.4, .6, -5.8, 3.45, -14.57); silt(K, 0, 4.6, .58, 2.5, 3.2, -14.57); silt(K, 6, 3, .38, 2.5, 2.6, -14.57);
        const baar = K.inimene({ x: -5.8, z: -12.6, a: 0, nimi: 'kraanimees Tõnu', pose: 'tootab', jutt: ['hele on nagu hommik', 'tume on nagu november', 'siider on neile kes ei tunnista', 'kolm proovi ja siis maksad'], look: { top: 0x222a22, hair: 0x5a3a22, age: 41 } });
        const PROOV = [['hele', -8, 'Degusteeri heledat', ['humal ja heinamaa', 'maitseb nagu õlu. üllatus']], ['tume', -5.8, 'Degusteeri tumedat', ['leib klaasis', 'must nagu Opeli õli']], ['siider', -3.6, 'Degusteeri siidrit', ['õun tegi karjääri', 'magus, ära räägi kellelegi']]];
        for (const [id, x, label, jutt] of PROOV) tegu('proov_' + id, x, -10, label, () => { const g = G(); if (g.who == 'habe') return g.say(g.P, 'ma joon ainult viina', 2.4); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 5); g.say(g.P, K.pick(jutt), 2.4); if (!o['p_' + id]) { o['p_' + id] = 1; g.add(40, 'degusteerisid: ' + id); if (o.p_hele && o.p_tume && o.p_siider) hiljem(g, () => { g.say(baar, 'kolm tehtud. sa oled nüüd spetsialist', 3); g.add(150, 'õllespetsialisti paber'); }); } }, 1.05);
        const hiljem = (g, f) => g.hiljem?.(2.5, f);
        tegu('kann', -2, -9.8, 'Osta kann õlut (4 €)', () => { const g = G(); if (g.who == 'habe') return g.say(baar, 'sulle valan viina, mitte õlut', 2.4); if (!g.maksa?.(4)) return g.say(baar, 'proovid olid tasuta, see mitte', 2.4); g.take?.('beer'); g.say(baar, 'joo kohapeal', 2); }, .9);
        // the museum wall: old bottles, a copper pot, a hand capping machine
        box(11.6, 0, -11, 12.6, .9, -3, TU, true); for (let i = 0; i < 9; i++) { const z = -10.6 + i * .9; cyl(.11, .11, .34, 7, [0x3a2410, 0x1f4a2a, 0x8a9a8a][i % 3], 12.1, .9, z); cyl(.035, .035, .18, 5, 0x3a2410, 12.1, 1.24, z); box(11.98, .98, z - .08, 12, 1.12, z + .08, VA); }
        for (let i = 0; i < 4; i++) { box(12.55, 1.9, -10.6 + i * 2.1, 12.58, 3, -9.3 + i * 2.1, KU); box(12.52, 2, -10.5 + i * 2.1, 12.55, 2.9, -9.4 + i * 2.1, [0xb8a888, 0x8a7a62, 0xc8b898, 0x6a5a4a][i]); }
        cyl(.6, .6, .8, 10, VK, 11.4, 0, -12.6); cyl(.62, .1, .5, 10, VK, 11.4, .8, -12.6); K.ring(11.4, -12.6, .65, 0, 1.3);
        tegu('pudelid', 10.7, -7, 'Vaata vanu pudeleid', () => { const g = G(); g.say(g.P, K.pick(['1913. veel täis v', 'vanaisa jõi sellest', 'silt on ilusam kui sisu']), 2.6); if (!o.pudel) { o.pudel = 1; g.add(50, 'käisid õllemuuseumis'); } });
        tegu('katel_vana', 10.4, -12.6, 'Piilu vanasse katlasse', () => { const g = G(); g.say(g.P, K.pick(['seal on münt. ja sokk', 'kaja ütles PAKU']), 2.4); });
        // long tables and benches
        for (const x of [-7, 0, 6]) { box(x - .55, .74, -7, x + .55, .82, -3, KO); for (const z of [-6.6, -3.4]) box(x - .08, 0, z - .08, x + .08, .74, z + .08, TU); K.takista(x - .55, 0, -7, x + .55, .82, -3); for (const s of [-1, 1]) { box(x + s * .95 - .2, .4, -7, x + s * .95 + .2, .47, -3, KO); for (const z of [-6.6, -3.4]) box(x + s * .95 - .06, 0, z - .06, x + s * .95 + .06, .4, z + .06, TU); K.iste(x + s * .95, -5, -s * H2, { h: .47 }); } for (const z of [-6, -4.2]) cyl(.07, .08, .18, 7, 0xd89a20, x + .2, .82, z); }
        K.inimene({ x: -7.95, z: -4, a: H2, nimi: 'proovija Meelis', pose: 'istub', jutt: ['ekskursioon algas kell üks', 'mina jäin siia', 'kaheksas proov. teaduslik', 'Torja jõi proovid korraga'], look: { top: 0x6a2a2a, hair: 0x7a5a3a, age: 48 } });
        const giid = K.inimene({ x: 6.2, z: -12, a: -.3, nimi: 'giid Kristel', pose: 'seisab', jutt: ['ekskursioon: neli peatust tsehhis', 'linnas, katel, tank, liin', 'pruulime siin 1820 saati', 'tanki ei tohi ronida', 'lõpus on auhind'], look: { top: PU, hair: 0xc89a48, age: 33, female: 1 } });
        tegu('ekskursioon', 5.6, -10.9, 'Alusta ekskursiooni', () => { const g = G(); if (o.tehtud) return g.say(giid, 'sul on juba tehtud', 2.4); o.eks = 1; g.say(giid, 'tsehhi. linnas, katel, tank, liin', 3.2); g.toast('leia neli peatust tsehhis'); }, 1.2);
        silt(K, 7, 2.4, .3, 6.2, 2.5, -14.57);
        K.valgus(-6, 3.3, -10, 0xffd8a0, 8, 12); K.valgus(3, 3.4, -6, 0xffe4b8, 9, 14); K.valgus(10, 3.2, -10, 0xffd090, 4, 9);
      } },
      tsehh: { h: 7, valgus: { taevas: 0xf4f8ff, maa: 0x7a7a72 }, tee(K) {
        const G = () => K.G, o = K.o, H = 7;
        const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        const cyl = (r0, r1, h, n, c, x, y, z) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
        const tk = (x0, z0, x1, z1, y1 = 2) => K.takista(x0, 0, z0, x1, y1, z1);
        K.pind(-13, -40, 13, -15.4, 0);
        for (let i = 0; i < 13; i++) for (let j = 0; j < 12; j++) box(-13 + i * 2, -.2, -40.2 + j * 2.08, -11 + i * 2, 0, -38.12 + j * 2.08, (i + j) % 2 ? 0x9a9488 : 0x8e887c);
        box(-13.2, H, -40.4, 13.2, H + .1, -15, 0xdcdcd4);
        box(-13.4, 0, -40.4, -13, H, -15, VA, true); box(13, 0, -40.4, 13.4, H, -15, VA, true); box(-13, 0, -40.4, 13, H, -40, VA, true); box(-13, 0, -15.4, 7.2, H, -15, VA, true); box(8.8, 0, -15.4, 13, H, -15, VA, true); box(7.2, 2.5, -15.4, 8.8, H, -15, VA);
        box(-13, 0, -39.99, 13, 1.4, -39.95, PU);
        for (const x of [-9, -3, 3, 9]) box(x - 1.2, 4.6, -39.99, x + 1.2, 6.2, -39.95, 0x9cc4e0);
        K.uks(8, -15.5, PI, { to: 'pubi', label: 'Tagasi pubisse', w: 1.6 });
        const eks = (id, utle, tegi) => { const g = G(); g.say(g.P, utle, 2.6); if (o['e_' + id]) return; o['e_' + id] = 1; g.add(30, tegi); if (o.eks && !o.tehtud) { const n = ['linnas', 'katel', 'tank', 'liin'].filter(k => o['e_' + k]).length; if (n < 4) g.toast(`ekskursioon ${n}/4`); else { o.tehtud = 1; g.toast('EKSKURSIOON TEHTUD', 'huge'); g.add(200, 'said õlletehase ekskursiooni kätte'); g.eur += 5; } } };
        const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        // two copper kettles with their hoods and a gallery rail
        for (const z of [-22, -30]) { cyl(2.1, 2.1, 1.9, 16, VK, -8.6, .2, z); const k = K.mesh(new T.SphereGeometry(2.1, 16, 6, 0, PI * 2, 0, H2), K.mat(VK), -8.6, 2.1, z); k.scale.y = .7; cyl(.35, .35, 3.5, 8, VK, -8.6, 3.4, z); for (const y of [.25, 2]) cyl(2.16, 2.16, .12, 16, KU, -8.6, y, z); const q = K.mesh(new T.CircleGeometry(.42, 12), K.mat(TU), -6.48, 1.5, z); q.rotation.y = H2; const r = K.mesh(new T.TorusGeometry(.46, .07, 5, 14), K.mat(KU), -6.47, 1.5, z); r.rotation.y = H2; K.ring(-8.6, z, 2.2, 0, 4); }
        tegu('katel', -5.7, -22, 'Piilu katlasse', () => eks('katel', 'kuum supp, aga õlle oma', 'vaatasid virdekatelt'), 1.2);
        tegu('humal', -5.7, -30, 'Nuusuta humalat', () => { const g = G(); g.say(g.P, K.pick(['lõhnab nagu pühapäev', 'aevastasin katlasse']), 2.4); });
        // malt sacks
        for (let i = 0; i < 10; i++) { const x = -11.8 + (i % 4) * .9, z = -37.8 - (i % 2) * .9, y = i > 7 ? .7 : 0; box(x - .38, y, z - .34, x + .38, y + .72, z + .34, i % 3 ? 0xc8ac78 : 0xb89c68); box(x - .1, y + .72, z - .08, x + .1, y + .86, z + .08, 0x8a7248); } tk(-12.3, -39.2, -8.6, -37.4, 1.6);
        tegu('linnas', -10, -36.6, 'Katsu linnaseid', () => eks('linnas', 'näksisin teri. nagu lind', 'mekkisid linnaseid'), 1.3);
        // steel tanks along the far wall
        for (const x of [-4.4, -1.2, 2, 5.2]) { cyl(1.35, 1.35, 4.2, 12, ST, x, 1, -38.4); cyl(1.35, .25, .6, 12, ST, x, 5.2, -38.4); cyl(.3, 1.35, .7, 12, SS, x, .35, -38.4); for (const y of [2.2, 4]) cyl(1.39, 1.39, .1, 12, SS, x, y, -38.4); box(x - .08, 1.3, -37.1, x + .08, 1.45, -36.9, 0xc22a30); K.ring(x, -38.4, 1.4, 0, 6); }
        silt(K, 5, 4.4, .55, .4, 5.8, -36.95);
        tegu('tank', .4, -36, 'Võta tankist proov', () => { const g = G(); if (g.who == 'habe') return eks('tank', 'viinatanki pole v', 'uurisid käärimistanki'); g.fx?.('gulp'); if (g.S && (o.tankist || 0) < 3) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 6); o.tankist = (o.tankist || 0) + 1; eks('tank', K.pick(['filtreerimata õnn', 'soe ja hägune, hea']), 'jõid otse tanki kraanist'); }, 1.4);
        // the bottling line: a belt, a filler, bottles that move, crates at the end
        box(-3, .85, -27.6, 10, .95, -27, 0x2a2e32); box(-3, .95, -27.66, 10, 1.05, -27.6, ST); box(-3, .95, -27, 10, 1.05, -26.94, ST); for (let x = -2.6; x < 10; x += 2) for (const z of [-27.55, -27.05]) box(x - .05, 0, z - .05, x + .05, .85, z + .05, SS); tk(-3, -27.7, 10, -26.9, 1.4);
        box(1.4, .95, -28.3, 3.4, 2.6, -27.7, ST); box(1.4, 2.6, -28.3, 3.4, 2.75, -26.7, PU); for (let i = 0; i < 5; i++) cyl(.04, .04, .5, 6, SS, 1.6 + i * .4, 2.1, -27.3);
        const pg = new T.CylinderGeometry(.06, .09, .42, 6), pudelid = new T.InstancedMesh(pg, K.mat(0x4a2a10), 26), M4 = new T.Matrix4(); K.g.add(pudelid); K.lahti(pudelid); pudelid.frustumCulled = false;
        let nihe = 0; const sea = () => { for (let i = 0; i < 26; i++) { M4.makeTranslation(-2.8 + (i * .49 + nihe) % 12.7, 1.17, -27.3); pudelid.setMatrixAt(i, M4); } pudelid.instanceMatrix.needsUpdate = true; }; sea(); K.tick(dt => { nihe += dt * .5; sea(); });
        for (let i = 0; i < 12; i++) { const x = 10.9 + (i % 2) * .7, y = Math.floor(i / 4) * .42, z = -28 + (i >> 1 & 1) * .5; box(x - .3, y, z - .2, x + .3, y + .34, z + .2, i % 5 ? PU : 0xd8a820); box(x - .24, y + .34, z - .14, x + .24, y + .4, z + .14, TU); } tk(10.5, -28.3, 12, -27.2, 1.4);
        const tootaja = K.inimene({ x: 4.6, z: -28.6, a: 0, nimi: 'villija Sirje', pose: 'tootab', jutt: ['kakskümmend tuhat pudelit päevas', 'üks läks viltu, see on sinu', 'liin ei maga', 'käed eemale, korgib ära'], look: { top: 0x2a5a8a, hair: 0x3a2a1a, age: 45, female: 1 } });
        tegu('liin', 6.5, -26.2, 'Näppa pudel liinilt', () => { const g = G(); if (!o.napp) { o.napp = 1; if (g.who != 'habe') g.take?.('beer'); g.say(tootaja, 'ma nägin seda', 2.4); } else g.say(tootaja, 'üks on piir', 2.4); eks('liin', 'soe pudel, korgita uhkus', 'uurisid villimisliini'); }, 1.2);
        // a fork lift and barrels by the near wall
        box(-9.6, .35, -18.6, -7.8, 1.2, -17.2, 0xe8a818, true); box(-7.78, .1, -18.4, -7.66, 2.4, -18.25, TU); box(-7.78, .1, -17.55, -7.66, 2.4, -17.4, TU); box(-7.7, .1, -18.4, -6.7, .16, -17.4, TU); box(-9.6, 1.2, -18.5, -9.45, 2.2, -18.3, TU); box(-9.6, 2.2, -18.6, -8.3, 2.3, -17.2, TU); for (const x of [-9.2, -8.2]) for (const z of [-18.65, -17.15]) { const w = K.mesh(new T.CylinderGeometry(.35, .35, .2, 10), K.mat(0x17171a), x, .35, z); w.rotation.x = H2; } tk(-9.7, -18.8, -6.7, -17);
        tegu('tostuk', -6, -17.8, 'Tuututa tõstukiga', () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .8); g.say(g.P, 'PIIP PIIP', 2); g.hiljem?.(2, () => g.say(tootaja, 'ära näpi', 2)); }, 1.3);
        for (let i = 0; i < 6; i++) { const x = 1 + (i % 3) * 1.1, y = i > 2 ? 1 : 0; cyl(.48, .48, 1, 10, ST, x + (i > 2 ? .55 : 0), y, -17); cyl(.5, .5, .08, 10, SS, x + (i > 2 ? .55 : 0), y + .5, -17); } tk(.4, -17.6, 4.3, -16.4);
        K.valgus(-8, 6, -26, 0xf4f8ff, 10, 16); K.valgus(3, 6, -33, 0xf4f8ff, 10, 16); K.valgus(5, 5, -21, 0xfff0d8, 9, 16);
      } }
    }, tapp: []
  });
}
