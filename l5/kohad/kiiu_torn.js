// Kiiu torn (about 1520): the little round limestone tower, wooden gallery on beams and a cone roof; inside a winding stair through three floors (hall, sleeping floor with the medieval privy, crossbow floor) out onto the gallery. Frame: the middle of the tower, +z out of the door.
{
  const T = THREE, PI = Math.PI;
  const KIVI = 0xcfc6ae, SERV = 0xe2dac2, PUU = 0x6a4a30, TUME = 0x3c2a1c, KATUS = 0x7a3a2a, RAUD = 0x2e2e32;
  const R = 4.1, G1 = 9.6, RI = 3.1, N = 14;
  let MK, ML;
  const pildid = K => {
    if (MK) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#9c9280'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -r() * 30; while (x < 256) { const w = 18 + r() * 34, v = r(), c = v < .15 ? [190, 166, 130] : v < .5 ? [196, 190, 172] : [214, 208, 190], q = r() * 18 - 9; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 16 + 1.4, w - 2.4, 13.6); if (x + w > 256) g.fillRect(x - 256, j * 16 + 1.4, w - 2.4, 13.6); x += w; } } });
    ML = K.tex(128, 128, g => { g.fillStyle = '#5a3f28'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) { g.fillStyle = `rgb(${120 + r() * 30 | 0},${86 + r() * 20 | 0},${56 + r() * 14 | 0})`; g.fillRect(i * 16 + 1, 0, 14, 128); } });
    for (const m of [MK, ML]) m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
  };
  // round wall with stone every 3 m
  const trumm = (K, r0, r1, y0, y1, m, n = 24, sees = false) => { const g = new T.CylinderGeometry(r1, r0, y1 - y0, n, 1, true), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * Math.round(2 * PI * r0 / 3), u.getY(i) * (y1 - y0) / 3 + y0 / 3); if (sees) { const q = g.index.array; for (let i = 0; i < q.length; i += 3) { const a = q[i]; q[i] = q[i + 2]; q[i + 2] = a; } const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, -nn.getX(i), -nn.getY(i), -nn.getZ(i)); } return K.mesh(g, m, 0, (y0 + y1) / 2, 0); };
  // a thing on the wall at angle t, r from the middle
  const kylge = (K, t, r, y, w, h, d, m, a = 0) => { const q = K.mesh(new T.BoxGeometry(w, h, d), typeof m == 'number' ? K.mat(m) : m, Math.sin(t) * r, y, Math.cos(t) * r); q.rotation.set(0, t, a, 'YXZ'); return q; };
  const kaaruks = (K, t, r, y, w, h) => { kylge(K, t, r, y + h / 2, w + .35, h, .08, SERV); const g = new T.CircleGeometry((w + .35) / 2, 10, 0, PI), q = K.mesh(g, K.mat(SERV), Math.sin(t) * (r + .045), y + h, Math.cos(t) * (r + .045)); q.rotation.y = t; kylge(K, t, r + .04, y + h / 2, w, h, .08, ML); const c = K.mesh(new T.CircleGeometry(w / 2, 10, 0, PI), ML, Math.sin(t) * (r + .085), y + h, Math.cos(t) * (r + .085)); c.rotation.y = t; kylge(K, t, r + .1, y + h * .7, w, .09, .02, RAUD); kylge(K, t, r + .1, y + h * .25, w, .09, .02, RAUD); };
  const kere = (K, lahe, rodul) => {
    if (!lahe) { K.mesh(new T.CylinderGeometry(3.95, R, 13.6, 10, 1, true), K.mat(KIVI), 0, 6.8, 0); K.mesh(new T.CylinderGeometry(5, 5, 1.8, 10, 1, true), K.mat(PUU), 0, G1 + .9, 0); K.mesh(new T.ConeGeometry(4.8, 6.4, 10), K.mat(KATUS), 0, 16.7, 0); return; }
    trumm(K, R, 3.95, -1.5, 13.6, MK);
    for (const [y, r] of [[1.1, R + .08], [13.4, 4.12]]) trumm(K, r, r, y, y + .25, K.mat(SERV));
    // the gallery: deck, braces, posts, board front, its own little roof
    const n = 16, W = 2 * 5.15 * Math.sin(PI / n);
    K.mesh(new T.CylinderGeometry(5.2, 5.2, .18, n), K.mat(TUME), 0, G1 - .1, 0);
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n * PI * 2, u = i / n * PI * 2;
      kylge(K, t, 4.6, G1 - .34, .2, .22, 1.3, TUME);
      { const q = K.mesh(new T.BoxGeometry(.16, 1.5, .16), K.mat(PUU), Math.sin(t) * 4.5, G1 - .9, Math.cos(t) * 4.5); q.rotation.set(.75, t, 0, 'YXZ'); }
      kylge(K, t, 5.05, G1 + .52, W, 1.05, .1, ML); kylge(K, t, 5.05, G1 + 1.1, W + .06, .1, .2, TUME);
      kylge(K, u, 5.14, G1 + 1.15, .14, 2.3, .14, TUME);
    }
    K.mesh(new T.CylinderGeometry(4.02, 5.55, 1.0, n, 1, true), K.mat(KATUS, { side: rodul ? T.BackSide : T.DoubleSide }), 0, G1 + 2.75, 0);
    // the great roof, shingle rings, a ball and a weathercock
    K.mesh(new T.ConeGeometry(4.8, 6.4, n, 1, true), K.mat(KATUS, { side: T.DoubleSide }), 0, 16.75, 0);
    for (let i = 1; i < 6; i++) K.mesh(new T.CylinderGeometry(4.8 * (1 - (i + .25) / 6), 4.8 * (1 - i / 6) + .07, 6.4 * .25 / 6, n, 1, true), K.mat(0x652e22), 0, 13.55 + 6.4 * (i + .125) / 6, 0);
    K.mesh(new T.SphereGeometry(.22, 8, 6), K.mat(0xc8a040), 0, 20.05, 0); K.box(-.03, 20.1, -.03, .03, 21.2, .03, K.mat(RAUD), false); K.box(0, 20.8, -.02, .6, 21.15, .02, K.mat(RAUD), false);
    // slits and the two small windows, a door on the ground
    for (const [t, y] of [[.9, 2.2], [2.4, 2.6], [3.9, 2.0], [5.3, 2.7], [1.5, 5.4], [-.7, 5.6], [3.2, 5.0], [.35, 12.3], [1.9, 12.3], [3.5, 12.3], [5.0, 12.3], [4.4, 7.9], [.2, 8.0]]) { kylge(K, t, 3.99 + (13.6 - y) * .01, y, .42, .95, .12, SERV); kylge(K, t, 4.03 + (13.6 - y) * .01, y, .14, .72, .12, 0x14100e); }
    for (const [t, y] of [[0, 5.0], [-1.6, 6.3], [2.1, 7.6]]) { const r = 4.0 + (13.6 - y) * .01; kylge(K, t, r, y, 1.0, 1.2, .14, SERV); kylge(K, t, r + .05, y, .72, .92, .1, 0x1a1c22); kylge(K, t, r + .11, y, .07, .92, .03, SERV); kylge(K, t, r + .11, y, .72, .07, .03, SERV); }
    kaaruks(K, 0, R - .03, 0, 1.2, 1.85);
  };
  Koht({
    id: 'kiiu_torn', nimi: 'Kiiu torn', x: 36641.3, z: -2807.7, a: .447, r: 16, kaugus: 500, etak: [446], takso: [36655, -2795, 0],
    valis(K) {
      pildid(K); kere(K, 1); const G = () => K.G, o = K.o;
      K.ring(0, 0, R + .02, -2, 13);
      K.box(-1.1, -.4, R - .3, 1.1, .1, R + .9, K.mat(SERV), false); K.pind(-1.1, R - .3, 1.1, R + .9, .1);
      K.uks(0, R + .25, 0, { to: 'saal', label: 'Astu torni', w: 1.6 });
      const vaht = K.inimene({ x: 2.6, z: 5.6, a: .1, nimi: 'tornivaht Priit', pose: 'seisab', jutt: ['Baltimaade pisim linnus. suurim ego', 'neli korrust ja null liftit', 'maletorn, aga malet ei mängi', 'rõdul ära üle serva kummarda', 'keerdtrepp keerab pea ka ära'], look: { top: 0x6a2a2a, hair: 0x7a5a30, age: 44 } });
      K.tegu({ id: 'koputa', x: -2.6, z: 4.9, r: 1.5, label: 'Koputa vastu müüri', fn: () => { const n = o.koput = (o.koput || 0) + 1; G().fx?.('hit'); G().say(G().P, ['au. kivi võitis', 'kaks meetrit paksu', 'keegi ei ava'][(n - 1) % 3], 2.2); if (n == 3) { G().say(vaht, 'uks on seal, geenius', 2.4); G().add(20, 'koputasid keskaega'); } } });
      // a bench and a barrel by the wall
      K.asi('tynn', -4.9, 2.4, .5); K.box(3.9, 0, 3.0, 4.4, .45, 4.6, K.mat(PUU)); K.iste(4.15, 3.8, PI / 2, { h: .45 });
    },
    kauge(K) { kere(K, 0); },
    sees: (() => {
      // one floor: a stone floor, a round wall, beams over; yles: a stair along the back wall
      const korrus = (K, { porand = 0x8a7a66, yles, aknad = [] } = {}) => {
        pildid(K);
        K.pind(-RI, -RI, RI, RI, 0); K.mesh(new T.CircleGeometry(RI + .1, N).rotateX(-PI / 2), K.mat(porand), 0, .005, 0);
        trumm(K, RI + .08, RI + .08, 0, 4.4, MK, 28, true);
        for (let i = 0; i < N; i++) { const t = i / N * PI * 2; K.kastR(Math.sin(t) * (RI + .22), Math.cos(t) * (RI + .22), t, (RI + .2) * Math.tan(PI / N) + .04, .2, 0, 4.4, null); }
        for (let x = -2.4; x <= 2.5; x += 1.2) { const w = Math.sqrt(RI * RI - x * x); K.box(x - .11, 4.0, -w, x + .11, 4.25, w, K.mat(TUME), false); }
        K.mesh(new T.CircleGeometry(RI + .1, N).rotateX(PI / 2), K.mat(0x5a4632), 0, 4.25, 0);
        for (const [t, y = 1.9] of aknad) { kylge(K, t, RI + .06, y, .8, 1.1, .1, SERV); kylge(K, t, RI + .01, y, .34, .86, .04, K.mat(0xcfe0ee, { emissive: 0x8aa0b8 })); }
        if (yles) { // eight steps from 1.55 pi down to the landing
          for (let i = 0; i < 9; i++) { const t = 1.45 * PI - (8 - i) * .098 * PI, h = .2 * (i + 1); K.kastR(Math.sin(t) * (RI - .55), Math.cos(t) * (RI - .55), t, .42, .55, 0, h, K.mat(i % 2 ? 0xb8ae96 : 0xc6bca4)); }
          const t = 1.57 * PI; K.kastR(Math.sin(t) * (RI - .65), Math.cos(t) * (RI - .65), t, .55, .65, 0, 1.8, K.mat(0xa89e88));
          const q = K.mesh(new T.PlaneGeometry(1.0, 1.7), K.mat(0x120e0c), Math.sin(t) * (RI - .02), 2.7, Math.cos(t) * (RI - .02)); q.rotation.y = t + PI;
          K.uks(Math.sin(t) * (RI - .25), Math.cos(t) * (RI - .25), t + PI, { to: yles, label: 'Roni keerdtrepist', y: 1.8, w: 1 });
        }
      };
      const alla = (K, to) => { const t = .3 * PI, x = Math.sin(t) * (RI - .3), z = Math.cos(t) * (RI - .3); K.box(x - .55, 0, z - .55, x + .55, .03, z + .55, K.mat(0x1c1612), false); K.uks(x, z, t + PI, { to, label: 'Roni alla', w: 1 }); };
      const laterna = (K, t, y = 2.6) => { kylge(K, t, RI - .08, y - .25, .09, .5, .09, PUU); kylge(K, t, RI - .14, y + .1, .14, .26, .14, K.mat(0xffb040, { emissive: 0xc86a10 })); };
      const valgus = { taevas: 0xffe8c8, maa: 0x7a6450 };
      return {
        saal: { h: 4.3, valgus, tee(K) {
          korrus(K, { yles: 'magamine', aknad: [[4.0], [-1.0]] }); const G = () => K.G, o = K.o;
          K.uks(0, RI - .15, PI, { to: null, w: 1.2 }); kylge(K, 0, RI - .02, 1.0, 1.25, 2.0, .06, ML);
          // the hearth with a pot
          kylge(K, PI, RI - .3, .25, 1.6, .5, .6, 0x8a8072); kylge(K, PI, RI - .22, 1.55, 1.9, .3, .5, SERV); for (const q of [-.85, .85]) K.box(q - .12, .5, -RI + .02, q + .12, 1.4, -RI + .45, K.mat(SERV), false);
          const tuli = [0, 1, 2].map(i => K.lahti(K.mesh(new T.ConeGeometry(.16 - i * .03, .45, 5), K.mat(i ? 0xffd040 : 0xff7a20, { emissive: i ? 0xc89000 : 0xd04a00 }), -.2 + i * .2, .72, -RI + .42)));
          K.tick((dt, t) => tuli.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 7 + i * 2) * .18));
          K.takista(-1, 0, -RI, 1, .9, -RI + .65);
          K.tegu({ id: 'puder', x: 0, z: -1.6, r: 1.3, label: 'Söö rüütliputru', fn: () => { const g = G(), n = o.puder = (o.puder || 0) + 1; if (n > 3) return g.say(g.P, 'pott on tühi', 2); g.fx?.('gulp'); g.say(g.P, ['maitseb nagu 1520', 'keegi kingsepp pudrus', 'kõht täis, soomus kitsas'][n - 1], 2.4); if (n == 1) g.add(40, 'sõid rüütliputru'); } });
          // the table with mead
          K.asi('laud_ymar', 1.6, .4, 0); K.asi('taburet', 1.6, -.6, 0); K.iste(1.6, -.6, 0, { h: .45 });
          K.mesh(new T.CylinderGeometry(.09, .08, .24, 8), K.mat(0x8a6a3a), 1.7, .9, .45);
          K.tegu({ id: 'modu', x: 1.2, z: .9, r: 1.2, label: 'Joo mõdu', fn: () => { const g = G(), n = o.modu = (o.modu || 0) + 1; g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 10); g.say(g.P, K.pick(['mesi ja kahetsus', 'vasall oleks uhke', 'veel üks ja ründan Narvat', 'magus. liiga magus']), 2.4); if (n == 1) g.add(30, 'jõid mõdu'); } });
          // a shield and two swords on the wall
          kylge(K, -.55, RI - .05, 2.2, .8, .9, .08, 0x8a2a24); kylge(K, -.55, RI - .1, 2.2, .14, .7, .02, 0xd8b040); kylge(K, -.55, RI - .1, 2.3, .6, .14, .02, 0xd8b040); for (const s of [-1, 1]) kylge(K, -.55, RI - .08, 2.2, .07, 1.6, .03, 0x9aa0a8, s * .7);
          laterna(K, .7); laterna(K, -2.3); K.valgus(0, 3.0, 0, 0xffc880, 8, 9);
        } },
        magamine: { h: 4.3, valgus, tee(K) {
          korrus(K, { porand: 0x6e5238, yles: 'amb', aknad: [[0], [2.1]] }); alla(K, 'saal'); const G = () => K.G, o = K.o;
          // the box bed in its niche
          K.box(-1.1, 0, -RI + .1, 1.1, .5, -RI + 1.15, K.mat(PUU)); K.box(-1.05, .5, -RI + .15, 1.05, .62, -RI + 1.1, K.mat(0x8a2a30), false); K.box(-1.0, .62, -RI + .2, -.55, .76, -RI + 1.05, K.mat(0xe8e0cc), false); for (const x of [-1.15, 1.07]) K.box(x, 0, -RI + .1, x + .08, 2.2, -RI + 1.2, K.mat(TUME), false); K.box(-1.15, 2.2, -RI + .1, 1.15, 2.4, -RI + 1.2, K.mat(TUME), false);
          K.iste(0, -RI + 1.0, 0, { h: .62 });
          K.tegu({ id: 'voodi', x: .7, z: -1.4, r: 1.1, label: 'Nuusuta patja', fn: () => { G().say(G().P, K.pick(['viis sajandit pesemata', 'lõhnab nagu rüütli sokk', 'keegi norskas siin enne']), 2.4); if (!o.padi) { o.padi = 1; G().add(20, 'nuusutasid ajalugu'); } } });
          // the privy built into the wall
          { const x = 2.45, z = .25; K.box(x - .3, 0, z - .55, x + .55, .46, z + .55, K.mat(0xb0a690)); K.mesh(new T.CircleGeometry(.19, 10).rotateX(-PI / 2), K.mat(0x14100e), x, .47, z); K.box(x + .02, .46, z + .6, x + .5, 1.9, z + .68, K.mat(ML.color || PUU), false); K.iste(x - .05, z, -PI / 2, { h: .47 }); }
          K.tegu({ id: 'peldik', x: 1.5, z: .25, r: 1.0, label: 'Lase keskaegsesse auku', fn: () => { const g = G(), n = o.auk = (o.auk || 0) + 1; g.fx?.('splash'); if (g.varu.nupud) g.varu.nupud.kusi = 0; g.say(g.P, ['kuulsin plärtsu. kaugel all', 'tuul puhub tagasi', 'siin ei ole paberit', 'esimene veevärk 1520'][(n - 1) % 4], 2.4); if (n == 1) g.add(60, 'kasutasid keskaegset peldikut'); } });
          kylge(K, -.9, RI - .06, 2.1, 1.4, 1.2, .04, 0x7a2a30); kylge(K, -.9, RI - .09, 2.1, .9, .7, .02, 0xc8a860);
          K.asi('kapp', -2.3, 1.2, 2.05, { w: 1, h: 1.6, col: PUU });
          laterna(K, .75); laterna(K, -2.2); K.valgus(0, 3.0, 0, 0xffc880, 8, 9);
        } },
        amb: { h: 4.3, valgus, tee(K) {
          korrus(K, { porand: 0x6a543c, yles: 'rodu', aknad: [[PI, 1.7], [1.9], [-.9]] }); alla(K, 'magamine'); const G = () => K.G, o = K.o;
          // the crossbow on its stand aims at a straw target
          const lx = 2.3, lz = .3, sx = -2.6, sz = .3;
          K.box(1.55, 0, .2, 1.75, 1.0, .4, K.mat(TUME)); K.box(1.0, 1.0, .25, 2.0, 1.12, .35, K.mat(PUU), false); K.box(1.1, 1.06, -.15, 1.22, 1.1, .75, K.mat(TUME), false); K.box(1.55, 1.1, -.0, 1.57, 1.12, .6, K.mat(0xd8d0c0), false);
          for (const [r, c] of [[.55, 0xd8c070], [.38, 0xc8382a], [.2, 0xf0ece0], [.07, 0x1c1c20]]) { const q = K.mesh(new T.CylinderGeometry(r, r, .16 - r * .1 + .06, 14).rotateZ(PI / 2), K.mat(c), sx + (.55 - r) * .06, 1.25, sz); void q; }
          K.takista(sx - .2, 0, sz - .6, sx + .15, 1.9, sz + .6);
          const nool = K.lahti(new T.Group()); K.g.add(nool); K.mesh(new T.BoxGeometry(.6, .03, .03), K.mat(PUU), 0, 0, 0, nool); K.mesh(new T.BoxGeometry(.12, .1, .02), K.mat(0xc8382a), .26, 0, 0, nool); K.mesh(new T.ConeGeometry(.04, .12, 5).rotateZ(PI / 2), K.mat(RAUD), -.34, 0, 0, nool);
          nool.position.set(1.3, 1.15, lz); let lend = 0, siht = 0;
          K.tick(dt => { if (!lend) return; nool.position.x -= dt * 9; nool.position.y += dt * siht; if (nool.position.x < sx + .42) { nool.position.x = sx + .42; lend = 0; const g = G(), d = Math.abs(nool.position.y - 1.25); g.fx?.('hit'); g.say(g.P, d < .08 ? 'KÜMNESSE' : d < .3 ? 'peaaegu keskele' : 'sein sai haavata', 2.2); if (d < .08) g.add(80, 'tabasid ambuga kümnesse'); } });
          K.tegu({ id: 'amb', x: 1.9, z: 1.1, r: 1.3, label: 'Lase ammuga', on: () => !lend, fn: () => { nool.position.set(1.3, 1.15, lz); siht = (Math.random() - .5) * .28 + .023; if (Math.random() < .25) siht = .023; lend = 1; G().fx?.('beep'); o.lask = (o.lask || 0) + 1; if (o.lask == 1) G().add(20, 'lasid ambu'); } });
          // the chest
          K.box(-1.0, 0, RI - 1.0, .0, .5, RI - .45, K.mat(PUU)); K.box(-1.02, .5, RI - 1.02, .02, .62, RI - .43, K.mat(TUME), false); K.box(-.56, .3, RI - 1.04, -.44, .52, RI - 1.0, K.mat(0xc8a040), false);
          K.tegu({ id: 'kirst', x: -.5, z: 1.4, r: 1.2, label: 'Sobra kirstus', fn: () => { const g = G(), n = o.kirst = (o.kirst || 0) + 1; g.say(g.P, ['üks sokk. rüütli oma', 'kolm münti ja ämblik', 'kiri: tooge õlut', 'tühi nagu mu rahakott'][(n - 1) % 4], 2.4); if (n == 2) { g.eur = (g.eur || 0) + 3; g.add(30, 'leidsid kirstust raha'); } } });
          laterna(K, .8); laterna(K, -2.2); K.valgus(0, 3.0, 0, 0xffc880, 8, 9);
        } },
        // out on the wooden gallery, high over the village
        rodu: { h: 2.3, valis: true, auk: false, tee(K) {
          pildid(K); kere(K, 1, 1); const G = () => K.G, o = K.o, Y = G1;
          K.pind(-5, -5, 5, 5, (x, z) => { const r = Math.hypot(x, z); return r > 3.9 && r < 5.05 ? Y : -1e9; });
          K.ring(0, 0, R - .02, Y - .5, Y + 2.4);
          for (let i = 0; i < 20; i++) { const t = (i + .5) / 20 * PI * 2; K.kastR(Math.sin(t) * 5.12, Math.cos(t) * 5.12, t, .84, .1, Y, Y + 1.2, null); }
          kylge(K, 0, 4.03, Y + .95, .9, 1.9, .08, ML);
          K.uks(0, 3.85, 0, { to: 'amb', label: 'Mine tuppa', y: Y, w: 1 });
          // a pot of porridge, the old weapon against guests
          const px = 4.5, pz = 0; K.mesh(new T.CylinderGeometry(.24, .18, .36, 10), K.mat(RAUD), px, Y + .18, pz); K.mesh(new T.CircleGeometry(.2, 10).rotateX(-PI / 2), K.mat(0xd8c890), px, Y + .365, pz); K.ring(px, pz, .24, Y, Y + .4);
          const laga = [0, 1, 2, 3, 4].map(i => { const m = K.lahti(K.mesh(new T.SphereGeometry(.14 - i * .012, 6, 4), K.mat(0xd8c890), 5.6, Y, 0)); m.visible = false; return m; }); let t0 = -1;
          K.tick(dt => { if (t0 < 0) return; t0 += dt; laga.forEach((m, i) => { const t = t0 - i * .09; m.visible = t > 0 && t < 1.5; m.position.set(5.6 + t * .5, Math.max(.1, Y + 1 - 4.5 * t * t), (i - 2) * .1); }); if (t0 > 2) { t0 = -1; laga.forEach(m => m.visible = false); G().fx?.('splash'); G().say(G().P, K.pick(['vaenlane taganes', 'tornivaht sai pudruseks', 'all karjutakse', 'otse kübarasse']), 2.4); } });
          K.tegu({ id: 'puder_alla', x: 4.45, z: .8, y: Y, r: 1.2, label: 'Vala puder alla', on: () => t0 < 0, fn: () => { t0 = 0; o.valas = (o.valas || 0) + 1; if (o.valas == 1) G().add(70, 'kaitsesid torni pudruga'); } });
          K.tegu({ id: 'huua', x: -4.5, z: 0, y: Y, r: 1.4, label: 'Hüüa alla', fn: () => { const g = G(); g.say(g.P, K.pick(['MINU LINNUS', 'TOOGE ÕLUT ÜLES', 'MA NÄEN KÕIKE', 'KES SEAL ON']), 2); g.hiljem?.(2.1, () => g.say(g.P, K.pick(['keegi ei vasta', 'koer haukus vastu', 'all öeldi: tule maha']), 2.2)); if (!o.huuds) { o.huuds = 1; g.add(30, 'kuulutasid end vasalliks'); } } });
          K.tegu({ id: 'vaade', x: 0, z: -4.5, y: Y, r: 1.4, label: 'Vaata kaugele', fn: () => G().say(G().P, K.pick(['jõgi, mets ja üks tankla', 'Tallinn on sinnapoole', 'naabril on muru pikk', 'siit näeb kõrtsi. hea']), 2.6) });
        } }
      };
    })(), tapp: []
  });
}
