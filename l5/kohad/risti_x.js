// Risti station and the memorial to the deported of western Estonia, "the rails remember": a small freight platform with stone steps at both ends, four rails rising from its corners and tied by a double cross of rail. A quiet place. Frame: +x along the railway, +z towards the track.
{
  const T = THREE, PI = Math.PI;
  const X = -39157, Z = 48156, A = .245;
  Koht({
    id: 'risti_x', nimi: 'Risti raudteejaam ja küüditatute mälestusmärk', x: X, z: Z, a: A, r: 40, kaugus: 500, takso: [-39131, 48231, 2.13],
    valis(K) {
      const P = LAAS_K.pliiats(K), G = () => K.G, o = K.o, KI = 0x8e8a80, KI2 = 0xa6a196, RO = 0x5a3c30, H = .8;
      // the platform and its steps
      P.kast(KI, -3, -.6, -2, 3, H, 2); P.kast(KI2, -3.08, H - .12, -2.08, 3.08, H + .02, 2.08);
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) P.kast(i % 2 ? KI : KI2, Math.min(s * (3 + i * .35), s * (3.35 + i * .35)), -.6, -1, Math.max(s * (3 + i * .35), s * (3.35 + i * .35)), H - i * .2, 1);
      K.pind(-4.4, -1, 4.4, 1, x => Math.abs(x) <= 3 ? H : Math.max(0, H - Math.floor((Math.abs(x) - 3) / .35) * .2));
      K.pind(-3, -2, 3, 2, H); K.takista(-3.08, -1, -2.08, 3.08, H - .3, -1); K.takista(-3.08, -1, 1, 3.08, H - .3, 2.08);
      // a rail as a beam between two points: flanges and web
      const latt = (a, b, w = .09) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), g = new T.Group(); for (const [u, v, y] of [[w * 2, w * .45, -w], [w * .5, w * 2, 0], [w * 1.3, w * .7, w]]) g.add(K.mesh(new T.BoxGeometry(u, L, v), K.mat(RO), 0, 0, y)); g.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); K.g.add(g); };
      for (const x of [-1, 1]) for (const z of [-1, 1]) { latt([x * 2.8, H, z * 1.8], [x * .22, 8.6, z * .14]); K.ring(x * 2.75, z * 1.75, .22, H - .5, H + 2); }
      for (const [y, w] of [[7.2, 1.5], [6.2, 1]]) latt([-w, y, 0], [w, y, 0], .08); latt([0, 5.4, 0], [0, 10, 0], .08);
      // the memorial stone before it
      P.kast(0x6a6862, -.9, -.3, -3.6, .9, 1.05, -3.25); K.takista(-.9, -1, -3.6, .9, 1.1, -3.25);
      const kiri = K.tex(256, 144, g => { g.fillStyle = '#56544e'; g.fillRect(0, 0, 256, 144); g.fillStyle = '#e8e4d8'; g.textAlign = 'center'; g.font = 'bold 22px Georgia,serif'; g.fillText('RAUDTEERÖÖPAD', 128, 34); g.fillText('MÄLETAVAD', 128, 60); g.font = '16px Georgia,serif'; g.fillText('Lääne-Eestist küüditatutele', 128, 96); g.fillText('1941 · 1949', 128, 124); });
      K.mesh(new T.PlaneGeometry(1.6, .9), kiri, 0, .52, -3.62).rotation.y = PI;
      // the name board of the station by the old station house
      const nimi = K.tex(256, 72, g => { g.fillStyle = '#f2eede'; g.fillRect(0, 0, 256, 72); g.fillStyle = '#1d2a3a'; g.textAlign = 'center'; g.font = 'bold 48px Georgia,serif'; g.fillText('RISTI', 128, 54); });
      { const x = -88, z = -23, y = World.ground(...K.linna(x, z)) - World.ground(X, Z); for (const u of [-.9, .9]) P.toru(0x3c2a1c, x + u, y - .4, z, .07, .07, 2.5, 6); for (const [d, a] of [[-.06, PI], [.06, 0]]) K.mesh(new T.PlaneGeometry(2.2, .62), nimi, x, y + 1.8, z + d).rotation.y = a; K.takista(x - 1, y - 2, z - .1, x + 1, y + 2, z + .1); }
      P.lopp();
      // candles
      const leegid = new T.Group(); for (let i = 0; i < 5; i++) { P.toru(0x8a2a24, -.6 + i * .3, 0, -3.95, .07, .07, .16, 7); const f = K.mesh(new T.ConeGeometry(.035, .1, 5), new T.MeshBasicMaterial({ color: 0xffd060 }), -.6 + i * .3, .22, -3.95); f.visible = i < (o.kuunal || 0); leegid.add(f); } P.lopp(); K.g.add(leegid); K.lahti(leegid);
      K.tegu({ id: 'kivi', x: 0, z: -4.8, r: 1.4, label: 'Loe kivi', fn: () => { const g = G(), n = o.kivi = (o.kivi || 0) + 1; g.say(g.P, ['siit viidi Siberisse ligi 3000 inimest', 'paljud ei tulnud tagasi', 'rööpad mäletavad'][(n - 1) % 3], 3); if (n == 1) g.add(30, 'lugesid mälestuskivi'); } });
      K.tegu({ id: 'kuunal', x: 1.6, z: -4.4, r: 1.3, label: 'Süüta küünal', on: () => (o.kuunal || 0) < 5, fn: () => { const n = o.kuunal = (o.kuunal || 0) + 1; leegid.children[n - 1].visible = true; if (n == 1) G().add(30, 'süütasid mälestusküünla'); } });
      K.tegu({ id: 'seisa', x: -1.8, z: -4.4, r: 1.3, label: 'Seisa vaikselt', fn: () => { const g = G(); if (g.P.sc) return; const c = g.koht(K, -1.8, -4.4, 0), q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI - .5, .15, 5], out: [c.x, c.y, c.z, c.face], pose: m => { if (m.head) m.head.rotation.x = .35; } }; s = q; g.hiljem(6, lopp); } });
      let s = null; const lopp = () => { const g = G(); if (s && g.P.sc === s) { g.P.sc = null; g.P.p.set(s.x, s.y + .05, s.z); } s = null; };
      K.tegu({ id: 'edasi', x: -1.8, z: -4.4, sc: 1, label: 'Mine edasi', on: () => !!s && K.G.P.sc === s, fn: lopp });
      K.inimene({ x: 3.4, z: -4.6, a: -.6, nimi: 'vanem proua', pose: 'seisab', jutt: ['mu ema läks siit vagunisse', 'ma käin siin igal suvel', 'aitäh, et peatusid'], look: { top: 0x1e2026, hair: 0xd8d8d8, age: 82, female: 1 } });
    }, tapp: []
  });
}
