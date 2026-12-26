// Nigula raba: the boardwalk, the wooden watch tower, a bathing deck with a shallow corner in a bog pool, a plank walk to a bog island (swimming is the city's own, off the deck). Frame: the foot of the tower, +x east, +z south.
{
  const T = THREE, PI = Math.PI, X = -109, Z = 157765;
  const LAUD = 0x9a8466, LAUD2 = 0x8a7458, PALK = 0x6a5440, TUME = 0x43362a, MAND = 0x4a5a32, TYVI = 0x7a5a40, H = 7;
  const TEE = [[0, 158059], [-2, 158052], [-10, 158039], [-24, 158033], [-48, 158015], [-57, 158001], [-74, 157961], [-77, 157952], [-83, 157929], [-86, 157912], [-86, 157904], [-83, 157892], [-79, 157887], [-78, 157881], [-84, 157871], [-86, 157839], [-83, 157791], [-90, 157776], [-101, 157765]];
  const tee = TEE.map(([x, z]) => [x - X, z - Z]);
  const vahend = K => {
    const M = c => K.mat(c), maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    return { M, maa, box, pane };
  };
  const torn = (V, b, lahe) => {
    const { box, pane } = V, k = (x0, y0, z0, x1, y1, z1, c) => box(x0, b + y0, z0, x1, b + y1, z1, c);
    for (const px of [-2.4, 2.25]) for (const pz of [-3.2, 1.7]) k(px, -1.5, pz, px + .15, H + 2.6, pz + .15, TUME);
    k(-2.4, H - .12, -3.2, 2.4, H, -.1, LAUD); k(1.1, H - .12, -.1, 2.4, H, 1.85, LAUD);
    pane(new T.ConeGeometry(3.6, 1.2, 4).rotateY(PI / 4).scale(1, 1, 1.04), PALK, 0, b + H + 3.2, -.7);
    if (!lahe) return;
    for (const px of [-2.33, 2.33]) for (let y = 0; y < H - 2; y += 2.33) pane(new T.BoxGeometry(.08, 4.6, .08), PALK, px, b + y + 1.6, -.7, px > 0 ? .98 : -.98);
    for (const y of [2.33, 4.66, H]) { k(-2.4, y - .18, -3.2, 2.4, y - .1, -3.05, PALK); k(-2.4, y - .18, 1.75, 2.4, y - .1, 1.85, PALK); }
  };
  const mand = (V, K, x, y, z, h) => { V.pane(new T.CylinderGeometry(.05, .1, h * .6, 5), TYVI, x, y + h * .3, z); V.pane(new T.ConeGeometry(h * .2, h * .6, 6), MAND, x, y + h * .72, z); K.ring(x, z, .2, y - 1, y + 2); };
  Koht({
    id: 'nigula_raba', nimi: 'Nigula raba', x: X, z: Z, a: 0, r: 340, kaugus: 650, takso: [225, 158255, -2],
    valis(K) {
      const V = vahend(K), { maa, box, pane, M } = V, o = K.o, G = () => K.G;
      // the boardwalk: two planks on sleepers, following the path of the map
      for (let i = 0; i + 1 < tee.length; i++) {
        const [ax, az] = tee[i], [bx, bz] = tee[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 2.5)), a = Math.atan2(bx - ax, bz - az), c = Math.cos(a), s = Math.sin(a);
        for (let j = 0; j < n; j++) {
          const at = (u, v) => [ax + (bx - ax) * u + v * c, az + (bz - az) * u - v * s], [x0, z0] = at(j / n, 0), [x1, z1] = at((j + 1) / n, 0), y0 = maa(x0, z0), y1 = maa(x1, z1), l = L / n, kalle = -Math.atan2(y1 - y0, l);
          for (const v of [-.34, .34]) { const [x, z] = at((j + .5) / n, v); pane(new T.BoxGeometry(.6, .1, Math.hypot(l, y1 - y0) - .04), (j + (v > 0)) % 2 ? LAUD : LAUD2, x, (y0 + y1) / 2 + .03, z, kalle, a); }
          pane(new T.BoxGeometry(1.6, .1, .2), TUME, x0, y0 - .02, z0, 0, a);
        }
      }
      // the tower
      const b = Math.max(maa(0, 0), maa(-2, -2), maa(2, -2), maa(2, 2), maa(-2, 2)) + .1;
      torn(V, b, 1); box(-3.2, b - 1.2, -3.8, 3.4, b - .02, 2.6, LAUD2); K.pind(-3.2, -3.8, 3.4, 2.6, b);
      const lend = (x0, x1, z0, z1, y0, y1) => {
        K.pind(x0, z0, x1, z1, px => b + y0 + (y1 - y0) * Math.max(0, Math.min(1, (px - x0) / (x1 - x0))));
        for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, y = b + y0 + (y1 - y0) * u, px = x0 + (x1 - x0) * u; box(px - .11, y - .07, z0 + .12, px + .11, y, z1 - .1, i % 2 ? LAUD : LAUD2); }
        for (const q of [z0 + .08, z1 - .08]) { const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy); for (const [u, w] of [[-.14, .18], [1, .08]]) pane(new T.BoxGeometry(len, w, .08), PALK, (x0 + x1) / 2, b + (y0 + y1) / 2 + u, q, 0, 0, Math.atan2(dy, dx)); }
      };
      lend(-1.1, 1.1, .1, 1.8, 0, 2.33); lend(-1.1, 1.1, -1.8, -.1, 4.66, 2.33); lend(-1.1, 1.1, .1, 1.8, 4.66, H);
      const maandu = (x0, x1, z0, z1, y) => { K.pind(x0, z0, x1, z1, b + y); box(x0, b + y - .1, z0, x1, b + y, z1, LAUD); };
      maandu(1.1, 2.4, -1.8, 1.85, 2.33); maandu(-2.4, -1.1, -1.8, 1.85, 4.66);
      K.pind(-2.4, -3.2, 2.4, -.1, b + H); K.pind(1.1, -.1, 2.4, 1.85, b + H);
      const piire = (x0, z0, x1, z1, y0, y1, joon) => { K.takista(x0, b + y0, z0, x1, b + y1, z1); if (joon) box(x0, b + y1 - .08, z0, x1, b + y1, z1, PALK); };
      piire(-1.1, -.08, 1.1, .08, 0, 8); for (const y of [3.4, 5.8]) box(-1.1, b + y, -.05, 1.1, b + y + .07, .05, PALK);
      piire(-2.4, 1.85, -1.1, 1.95, .6, 8); piire(1.1, 1.85, 2.4, 1.95, .6, 8); piire(-1.1, -1.9, 2.4, -1.8, 2.3, 5.8); piire(-2.4, -1.9, -1.1, -1.8, 4.6, 5.8);
      piire(2.4, -1.8, 2.5, 1.85, 2.33, 3.33, 1); piire(-2.5, -1.8, -2.4, 1.85, 4.66, 5.66, 1);
      piire(-2.5, -3.2, -2.4, -.1, H, H + 1, 1); piire(2.4, -3.2, 2.5, 1.85, H, H + 1, 1); piire(-2.4, -3.3, 2.4, -3.2, H, H + 1, 1); piire(-2.4, -.14, -1.1, -.04, H, H + 1, 1); piire(1.1, 1.85, 2.4, 1.95, H, H + 1, 1);
      const y7 = b + H, tegu = (id, x, z, y, label, fn, r = 1.3, on) => K.tegu({ id, x, z, y, r, label, fn, on }), toll = (id, x, z, y, label, lines, p, tegi, r) => tegu(id, x, z, y, label, () => { const g = G(), n = o[id] = (o[id] || 0) + 1; g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); }, r);
      toll('vaade', -1.5, -2.5, y7, 'Vaata üle raba', ['laukad ja männid, ei midagi muud', 'saared keset sood. ilus', 'telefonil pole levi'], 120, 'ronisid rabatorni', 1.5);
      toll('karje', 1.5, -2.5, y7, 'Karju rabasse', ['EHEEEI', 'KUS MU ÕLU ON', 'sookurg vastas. solvavalt'], 40, 'karjusid rabatornist', 1.2);
      box(-.6, y7 + .42, -1.2, .6, y7 + .5, -.8, LAUD2); K.iste(0, -1, PI, { h: .5, y: y7 });
      { const px = 4.6, pz = 1.5, y = maa(px, pz); for (const q of [-.7, .7]) box(px + q - .05, y - .2, pz - .05, px + q + .05, y + 1.6, pz + .05, TUME, true); box(px - .85, y + .9, pz - .03, px + .85, y + 1.65, pz + .03, 0x2e5a3a); const s = K.silt('NIGULA RABA', 1.5, .5, { bg: '#2e5a3a', fg: '#f0ead8' }); s.position.set(px, y + 1.28, pz + .05); K.g.add(s);
        toll('silt', px, pz + 1, y, 'Loe silti', ['püsi laudteel', 'turvas kasvab millimeeter aastas', 'laukasse kukkunud saapaid ei tagastata'], 20, 'lugesid rabasilti', 1.2); }
      // the pool: its water lies 1.4 over the ground of the map
      const vesi = (x, z) => maa(x, z) + 1.4, W0 = vesi(4, 92);
      const sild = (x0, z0, x1, z1, y0, y1 = y0) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0), c = Math.cos(a), s = Math.sin(a), n = Math.ceil(L / .5);
        for (let i = 0; i < n; i++) { const u = (i + .5) / n; pane(new T.BoxGeometry(1.5, .09, L / n - .05), i % 2 ? LAUD : LAUD2, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - .045, z0 + (z1 - z0) * u, -Math.atan2(y1 - y0, L), a); }
        for (let i = 0; i <= L / 2.5; i++) for (const v of [-.65, .65]) { const u = i * 2.5 / L, x = x0 + (x1 - x0) * u + v * c, z = z0 + (z1 - z0) * u - v * s; box(x - .07, y0 + (y1 - y0) * u - 2, z - .07, x + .07, y0 + (y1 - y0) * u - .05, z + .07, TUME); }
        K.pind(Math.min(x0, x1) - 1, Math.min(z0, z1) - 1, Math.max(x0, x1) + 1, Math.max(z0, z1) + 1, (px, pz) => { const u = ((px - x0) * (x1 - x0) + (pz - z0) * (z1 - z0)) / (L * L), v = (px - x0) * c - (pz - z0) * s; return u < -.04 || u > 1.02 || Math.abs(v) > .75 ? -1e9 : y0 + (y1 - y0) * Math.max(0, Math.min(1, u)); });
      };
      // from the path to the deck in the pool
      const DZ = 92, DY = Math.max(W0 + .3, maa(22.6, DZ) + .06);
      sild(22.6, DZ, 15, DZ, maa(22.6, DZ) + .06, DY);
      const lava = (x0, z0, x1, z1, y) => { for (let x = x0, i = 0; x < x1 - .01; x += .5, i++) box(x + .02, y - .09, z0, Math.min(x1, x + .5) - .02, y, z1, i % 2 ? LAUD : LAUD2); for (const x of [x0 + .1, x1 - .1]) for (const z of [z0 + .1, z1 - .1]) box(x - .09, y - 2.2, z - .09, x + .09, y - .08, z + .09, TUME); K.pind(x0, z0, x1, z1, y); };
      lava(9, DZ - 3, 15.2, DZ + 3, DY);
      // the shallow corner: knee deep, roped off
      const Y1 = DY - .28, Y2 = DY - .62;
      K.pind(9, DZ + 2.9, 15, DZ + 3.9, Y1); box(9, Y1 - .1, DZ + 3, 15, Y1, DZ + 3.9, LAUD2); K.pind(9, DZ + 3.8, 15, DZ + 8, Y2); box(9, Y2 - .2, DZ + 3.9, 15, Y2, DZ + 8, 0x4a3a22);
      const koys = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 1.6); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; box(x - .06, Y2 - 1.5, z - .06, x + .06, DY + .55, z + .06, TUME); } box(Math.min(x0, x1) - .02, DY + .4, Math.min(z0, z1) - .02, Math.max(x0, x1) + .02, DY + .46, Math.max(z0, z1) + .02, 0xc8b184); K.takista(Math.min(x0, x1) - .1, Y2 - 2, Math.min(z0, z1) - .1, Math.max(x0, x1) + .1, DY + 1, Math.max(z0, z1) + .1); };
      koys(9, DZ + 3, 9, DZ + 8); koys(15, DZ + 3, 15, DZ + 8); koys(9, DZ + 8, 15, DZ + 8);
      // the plank walk to the bog island
      const SX = -12, SZ = 92, SY = DY;
      sild(9.2, DZ, SX + 4.6, SZ, DY, SY);
      const saar = K.mesh(new T.CylinderGeometry(5.2, 6.4, 2.4, 16), M(0x6a6a30), SX, SY - 1.21, SZ); saar.scale.z = .85;
      K.pind(SX - 5.2, SZ - 4.5, SX + 5.2, SZ + 4.5, (x, z) => Math.hypot(x - SX, (z - SZ) / .85) < 5.1 ? SY : -1e9);
      for (let i = 0; i < 9; i++) { const a = .5 + i * .6 + (i > 3 ? 1.2 : 0), r = 3.2 + (i % 3) * .5; mand(V, K, SX + Math.sin(a) * r, SY - .05, SZ + Math.cos(a) * r * .85, 1.4 + (i % 4) * .6); }
      for (let i = 0; i < 40; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / 40) * 4.8; pane(new T.SphereGeometry(.22 + (i % 3) * .08, 5, 3).scale(1, .4, 1), i % 5 ? 0x7a7a34 : 0x8a4a34, SX + Math.sin(a) * r, SY, SZ + Math.cos(a) * r * .85); }
      for (const [dx, dz, r] of [[-22, -20, 3], [-30, 26, 4], [2, -34, 2.4], [-48, 6, 5]]) { const x = SX + dx, z = SZ + dz, y = W0; const m = pane(new T.CylinderGeometry(r, r + 1, 1.8, 11), 0x6a6a30, x, y - .7, z); m.scale.z = .8; for (let i = 0; i < 4; i++) mand(V, K, x + Math.sin(i * 1.7) * r * .6, y + .15, z + Math.cos(i * 1.7) * r * .45, 1.2 + (i % 3) * .7); }
      box(SX - 1, SY + .4, SZ - 2.6, SX + 1, SY + .48, SZ - 2.1, LAUD); for (const q of [-.9, .8]) box(SX + q, SY, SZ - 2.55, SX + q + .1, SY + .4, SZ - 2.15, TUME); K.takista(SX - 1, SY, SZ - 2.6, SX + 1, SY + .5, SZ - 2.1); K.iste(SX, SZ - 2.35, 0, { h: .48, y: SY });
      toll('saar', SX, SZ + 1, SY, 'Korja jõhvikaid', ['hapu. nägu läks kortsu', 'peotäis. terve saak', 'sääsk tahtis ka'], 60, 'käisid rabasaarel', 2);
      toll('konn', SX - 3, SZ, SY, 'Tervita konna', ['krooks', 'ta ei tunne sind', 'konn hüppas laukasse'], 20, 'tervitasid konna', 1.6);
      toll('jalg', 12, DZ + 6, Y2, 'Sumpa laukas', ['põlvini. pehme põhi', 'KÜLM!', 'midagi näksas varvast'], 60, 'sumpasid rabalaukas', 2.8);
      const eit = K.inimene({ x: 13.6, z: DZ - 2.2, y: DY, a: -.8, nimi: 'jõhvikamemm Linda', pose: 'seisab', look: { top: 0x7a3a3a, hair: 0xd8d8d8, age: 74, female: 1 }, jutt: ['laugas teeb naha siledaks', 'lavalt võib vette hüpata', 'köie taha ära roni, põhja pole', 'saarele saab mööda laudu', 'torn on seal kus laudtee lõpeb', 'jõhvikas on hapu nagu mu naaber'] });
      tegu('naps', 13.4, DZ - 1.2, DY, 'Küsi jõhvikanapsu', () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 14); g.say(eit, 'arsti vastu. ennetavalt', 2.4); if (!o.naps) { o.naps = 1; g.add(50, 'jõid rabas jõhvikanapsu'); } }, 1.1);
      // stunted bog pines and tufts
      let n = 0;
      for (let i = 0; i < 900 && n < 150; i++) {
        const k = K.rnd() * (tee.length - 1) | 0, u = K.rnd(), [ax, az] = tee[k], [bx, bz] = tee[k + 1], x = ax + (bx - ax) * u + (K.rnd() < .5 ? -1 : 1) * (3 + K.rnd() ** 2 * 45), z = az + (bz - az) * u + (K.rnd() - .5) * 20, r = K.rnd(), s = K.rnd();
        if (Math.hypot(x, z) < 8 || Math.abs(z - DZ) < 3 && x > 8 && x < 26) continue; const m = World.mask(...K.linna(x, z)); if (m == 2 || m >= 20) continue; n++;
        const y = maa(x, z), hh = .8 + r * r * 2.8;
        if (s < .65) { pane(new T.CylinderGeometry(.04, .07, hh * .6, 4), TYVI, x, y + hh * .3 - .1, z); pane(new T.ConeGeometry(hh * .2, hh * .65, 5), MAND, x, y + hh * .72, z, 0, r * 6); }
        else pane(new T.SphereGeometry(.35 + r * .3, 5, 3).scale(1, .5, 1), s < .85 ? 0x8a7a3a : 0x6a4a3a, x, y + .05, z);
      }
    },
    kauge(K) { World.ground(X, Z); const V = vahend(K), b = V.maa(0, 0) + .1; torn(V, b, 0); },
    tapp: []
  });
}
