// A canoe landing on the Võhandu by road 25233: the sign, the jetty, canoes (one goes out on the river), the rod, the beer crate and a marathon man who never finished. +z is the road, -z the river.
{
  const T = THREE, PI = Math.PI, PUU = 0x9a7c5b, TUME = 0x5a432b, VESI = -.34, DY = .02;
  const TEE = [[1.45, -11], [3, -17], [-4, -22], [-13, -25], [-6, -20], [8, -20], [20, -17], [10, -19], [2.5, -17], [1.45, -11]];
  const PIKK = TEE.slice(1).map((p, i) => Math.hypot(p[0] - TEE[i][0], p[1] - TEE[i][1])), KOKKU = PIKK.reduce((a, b) => a + b, 0);
  const koht = s => { let i = 0; while (i < PIKK.length - 1 && s > PIKK[i]) s -= PIKK[i++]; const q = Math.min(1, s / PIKK[i]), a = TEE[i], b = TEE[i + 1]; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, Math.atan2(b[0] - a[0], b[1] - a[1])]; };
  function kanuuG(col) { // a pointed open hull, 4.4 m, z forward
    const P = [], lai = [0, .26, .41, .46, .41, .26, 0], Z = [-2.2, -1.6, -.8, 0, .8, 1.6, 2.2], Y = [.42, .32, .27, .26, .27, .32, .42];
    const nelik = (a, b, c, d) => P.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const u = [s * lai[i], Y[i], Z[i]], v = [s * lai[i + 1], Y[i + 1], Z[i + 1]], a = [s * lai[i] * .62, -.05, Z[i] * .9], b = [s * lai[i + 1] * .62, -.05, Z[i + 1] * .9]; nelik(a, b, v, u); nelik([0, -.05, Z[i] * .9], [0, -.05, Z[i + 1] * .9], b, a); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(P.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return g;
  }
  function valis(K) {
    const G = K.G, c = (col, o) => K.mat(col, o), kast = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), maa = (x, z) => G.W.ground(...K.linna(x, z)) - K.raam.y;
    const vaba = () => !G.P?.sc && !G.P?.car, ring = (k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)], mina = (t, s = 2.6) => G.say(G.P, t, s);
    const kanuu = (col, x, y, z, a, p = K.g) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; p.add(g); K.mesh(kanuuG(), c(col, { side: T.DoubleSide }), 0, 0, 0, g); for (const q of [-.7, .7]) K.mesh(new T.BoxGeometry(.78, .04, .22), c(TUME), 0, .17, q, g); return g; };
    const mola = (x, y, z, a, p = K.g) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; p.add(g); K.mesh(new T.BoxGeometry(.04, .04, 1.5), c(0xd8b45c), 0, 0, 0, g); K.mesh(new T.BoxGeometry(.18, .025, .4), c(0xd8b45c), 0, 0, .9, g); return g; };
    { const P = []; for (let i = 0; i < 20; i++) { const z = -1 + i * .9, z1 = z + .9, v = (x, q) => [x, maa(x, q) + .05, q]; P.push(...v(-.8, z), ...v(-.8, z1), ...v(.8, z), ...v(.8, z), ...v(-.8, z1), ...v(.8, z1)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(P.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, c(0xb8a888)); }
    const silt = (t, w, h, x, y, z, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); return m; };
    for (const x of [1.6, 4.4]) { kast(x - .07, maa(x, 14) - .2, 13.93, x + .07, maa(x, 14) + 2.7, 14.07, TUME); K.ring(x, 14, .1, -2, 4); }
    const sy = maa(3, 14); silt('VÕHANDU', 3.2, .8, 3, sy + 2.4, 14.09, { bg: '#1c5fae' }); kast(1.4, sy + 2, 14.02, 4.6, sy + 2.8, 14.08, 0x14457e);
    silt('kanuumaraton 100 km\nstart siit, finiš kunagi', 2.6, .8, 3, sy + 1.4, 14.09, { bg: '#fff6df', fg: '#33261b' });
    K.tegu({ id: 'silt', x: 3, z: 14.8, y: sy, r: 1.6, label: 'Loe maratoni silti', on: vaba, fn: () => mina(ring('silt', ['sada kilomeetrit v', 'ma lähen autoga', 'kes viimane, see ostab', 'finiš on Võõpsus, Võõpsu on kaugel'])) });
    kast(-.8, DY - .12, -13, .8, DY, -3.6, PUU); for (let z = -12.6; z < -3.6; z += .5) kast(-.82, DY, z, .82, DY + .012, z + .05, TUME);
    for (const z of [-12.8, -9, -5.4]) for (const x of [-.82, .82]) K.mesh(K.cyl(.09, .1, 2.2, 7), c(TUME), x, DY - .9, z);
    K.pind(-.8, -13, .8, -3.6, DY); const y0 = maa(0, -.8); K.pind(-.8, -3.6, .8, -.8, (x, z) => DY + (y0 - DY) * Math.max(0, Math.min(1, (z + 3.6) / 2.8)));
    { const m = K.mesh(new T.BoxGeometry(1.6, .08, Math.hypot(2.8, DY - y0)), c(PUU), 0, (DY + y0) / 2 - .03, -2.2); m.rotation.x = Math.atan2(DY - y0, 2.8); }
    kanuu(0xc23a2e, -1.45, VESI, -10.5, .04); kast(-1.1, .16, -9, -.8, .19, -8.96, 0xd8c49a);
    for (const [col, x, z, a] of [[0x2f7f4f, -5, -.6, .25], [0xf3c22b, -6.6, -.2, .35], [0x1f6fc4, -8.2, .2, .45]]) { const y = maa(x, z) + .08, g = kanuu(col, x, y, z, a); g.rotation.x = -Math.atan2(maa(x, z + 1.6) - maa(x, z - 1.6), 3.2); K.takista(x - .5, y - 1, z - 1.6, x + .5, y + .5, z + 1.6); }
    for (let i = 0; i < 3; i++) mola(-3.4 - i * .22, maa(-3.4, 0) + .75, .2, .1).rotation.x = 1.2;
    kast(-4.2, maa(-3.4, 0) - .2, -.05, -3.1, maa(-3.4, 0) + .6, .03, TUME);
    const paat = K.lahti(kanuu(0xe0742a, TEE[0][0], VESI, TEE[0][1], PI)), aer = mola(.42, .42, .1, 0, paat); aer.visible = false;
    let s = null, lonks = 0;
    const maha = () => { s = null; aer.visible = false; paat.position.set(TEE[0][0], VESI, TEE[0][1]); paat.rotation.y = PI; G.pysti(); };
    K.tegu({ id: 'kanuu', x: .55, z: -11, y: DY, r: 1.3, label: 'Istu kanuusse', on: vaba, fn: () => {
      const q = G.koht(K, TEE[0][0], TEE[0][1], PI, VESI + .2), o = G.koht(K, .2, -11, PI, DY);
      G.P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, pose: G.sitLow, eye: 1, out: [o.x, o.y + .02, o.z, o.face], kanuu: 1 }; s = -1; G.say(G.P, ring('istu', ['kõigub krt', 'ainult ära püsti tõuse', 'mina olen kapten']), 2.4);
    } });
    K.tegu({ id: 'aeruta', x: 0, z: -11, sc: 1, label: 'Aeruta jõele', on: () => G.P.sc?.kanuu && s === -1, fn: () => { s = 0; aer.visible = true; G.fx('splash'); G.say(G.P, ring('aer', ['üks, kaks, üks, kaks', 'maraton algab', 'vool teeb töö ära']), 2.4); } });
    K.tegu({ id: 'valja', x: 0, z: -11, sc: 1, label: 'Tule kanuust välja', on: () => !!G.P.sc?.kanuu, fn: maha });
    let ootab = 0;
    kast(-.62, DY, -12.75, -.42, DY + .18, -12.55, 0x3f7a45); K.mesh(new T.BoxGeometry(.025, .025, 2.2), c(TUME), -.5, DY + .65, -13.4).rotation.x = .5;
    K.tegu({ id: 'ong', x: 0, z: -12.4, y: DY, r: 1.1, label: 'Viska õng sisse', on: () => vaba() && !ootab, fn: () => { ootab = 1; G.fx('splash'); mina('nüüd vaikus'); G.hiljem(4, () => { ootab = 0; const [t, p] = ring('kala', [['mingi särg, väike nagu mu palk', 40], ['vana saabas, number 44', 15], ['haug vaatas ja läks ära', 10], ['AHVEN, pane pilti', 60], ['õllepudel, tühi muidugi', 20]]); mina(t); G.add(p, 'käisid kalal'); }); } });
    const oy = maa(2.2, -1); kast(1.9, oy - .2, -1.3, 2.5, oy + .3, -.7, 0xb53a32, true); for (let i = 0; i < 9; i++) K.mesh(K.cyl(.045, .05, .18, 6), c(0x3f7a3a), 2.02 + (i % 3) * .18, oy + .39, -1.18 + (i / 3 | 0) * .18);
    silt('2 € purki', .8, .24, 2.2, oy + .16, -.69, { bg: '#fff6df', fg: '#33261b' });
    K.tegu({ id: 'olu', x: 1.4, z: -.6, y: oy, r: 1.5, label: 'Võta õlu, 2 €', on: vaba, fn: () => { if (!G.maksa(2)) return mina('raha pole, janu on'); G.take('beer'); G.add(15, 'võtsid jõekülma õlu'); } });
    const my = maa(-2.6, -.6); K.mesh(K.cyl(.22, .22, 1.4, 9), c(0x6a4a2a), -2.6, my + .22, -1).rotation.z = PI / 2; K.takista(-3.3, my - 1, -1.22, -1.9, my + .44, -.78);
    K.inimene({ x: -2.6, y: my, z: -.95, a: 0, pose: 'istub', nimi: 'maratoni mees', look: { woman: false, hair: 0xb8b4ac, beard: true, top: 0xf3c22b, bottom: 0x2b3a55, age: 55 }, jutt: ['ma stardisin juulis', 'finiš pidi siinsamas olema', 'käed said otsa, istun', 'sada kilti, kes selle välja mõtles', 'kui näed mu kaaslast, ta läks paremale', 'õlu on kastis, raha ka sinna'] });
    K.tick((dt, t) => {
      if (s === null) return; const q = G.P.sc; if (!q?.kanuu) { s = null; aer.visible = false; paat.position.set(TEE[0][0], VESI, TEE[0][1]); paat.rotation.y = PI; return; } if (s < 0) return;
      s += dt * 2.2; if (s >= KOKKU) { maha(); G.add(250, 'aerutasid ringi ära'); return mina(ring('finis', ['tehtud, ainult 99 km veel', 'käed on läbi', 'ma olen nüüd sportlane'])); }
      const [x, z, a] = koht(s); paat.position.set(x, VESI + Math.sin(t * 2) * .015, z); paat.rotation.y = a; aer.position.set(Math.sin(t * 2.4) > 0 ? .5 : -.5, .42, .1 + Math.cos(t * 2.4) * .3); aer.rotation.x = .45;
      const w = G.koht(K, x, z, a, VESI + .2); q.x = w.x; q.z = w.z; q.face = w.face;
      if ((lonks -= dt) < 0) { lonks = 2.6; G.puff(G.V(w.x, K.raam.y + VESI + .1, w.z), 8, 0xbfe4f2, { sp: 1, up: 1.4, g: 9, s: .06, life: .5 }); }
    });
  }
  Koht({ id: 'voru_vohandu', nimi: 'Võhandu kanuusild', x: 135049, z: 170118, a: 146 * PI / 180, r: 34, kaugus: 420, etak: [], takso: [135061, 170103, 0.99], valis });
}
