// Gerassimovi kultuuripalee (1957, Joala tn 8): kulunud sammastega kultuuripalee ärklikatuse ja tiibadega, sees suur tühi saal lavaga. Raam: fassaad +z (itta), x põhja.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196358, OZ = -349;
  const KR = 0xc9b489, VA = 0xddd6c4, TU = 0x231f1c, PL = 0x8a6a4a, KT = 0x55524e, PU = 0x8a2a24, LP = 0x7a5a3a;
  const YM = [[-5.8, -35.2], [-5.8, -37.7], [12.2, -36.7], [12, -34.7], [18.7, -34.5], [16.5, 7.5], [24.5, 8], [22.7, 39.5], [11.7, 39], [12.5, 21.5], [-12.3, 20.5], [-13, 38], [-23.8, 37.5], [-22.3, 6], [-14.5, 6.3], [-12.5, -35.7]];
  const kolm = (K, col, pts) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(pts.flatMap(() => [0, 0]), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(col, { side: T.DoubleSide })); };
  const viil = (K, col, x0, x1, z, y, h) => kolm(K, col, [[x0, y, z], [x1, y, z], [(x0 + x1) / 2, y + h, z]]);
  const G = K => K.G, heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, .8);
  Koht({
    id: 'narva_gerassimov', nimi: 'Gerassimovi kultuuripalee', x: OX, z: OZ, a: H2, r: 45, kaugus: 450, etak: [630466], takso: [196437, -345, 0],
    valis(K) {
      const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      YM.forEach(([x0, z0], i) => {
        const [x1, z1] = YM[(i + 1) % YM.length], L = Math.hypot(x1 - x0, z1 - z0), tiib = Math.max(z0, z1) > 22, h = tiib ? 7.2 : 9;
        K.sein(x0, z0, x1, z1, { h, t: .4, m: M(KR) });
        const a = Math.atan2(-(z1 - z0), x1 - x0), nx = (z1 - z0) / L, nz = -(x1 - x0) / L, s = ((YM.reduce((s, [x, z], j) => { const q = YM[(j + 1) % YM.length]; return s + x * q[1] - q[0] * z; }, 0)) > 0 ? 1 : -1);
        for (const [y, H, c, t] of [[.0, .7, 0x8a8274, .52], [h - .35, .4, VA, .7], [3.9, .2, VA, .56]]) K.mesh(new T.BoxGeometry(L, H, t), M(c), (x0 + x1) / 2, y + H / 2, (z0 + z1) / 2).rotation.y = a;
        const n = Math.floor((L - 1) / 3.6); for (let k = 0; k < n; k++) { const q = (L / 2 + (k - (n - 1) / 2) * 3.6) / L, x = x0 + (x1 - x0) * q + nx * s * .22, z = z0 + (z1 - z0) * q + nz * s * .22; if (i == 9 && Math.abs(x) < 10) continue; for (const [y, hh] of [[1.2, 2.2], [4.7, h - 5.7]]) { const c = (k * 7 + i + (y > 2 ? 3 : 0)) % 5 ? TU : PL; K.mesh(new T.BoxGeometry(1.5, hh, .08), M(VA), x - nx * s * .01, y + hh / 2, z - nz * s * .01).rotation.y = a; K.mesh(new T.BoxGeometry(1.25, hh - .2, .14), M(c), x, y + hh / 2, z).rotation.y = a; } }
      });
      for (const [x0, z0, x1, z1] of [[-23.5, 6.5, -13, 37.5], [12, 8, 23.5, 39]]) { B(x0, 7.2, z0, x1, 7.4, z1, KT); viil(K, VA, x0, x1, z1 + .05, 7.2, 2); }
      B(-13, 9, -35, 13, 9.2, 20.8, KT); B(-12, 9, -35, 13, 13, -20, KR); B(-12.3, 13, -35.3, 13.3, 13.3, -19.7, KT);
      for (let i = 0; i < 3; i++) B(-11.5 + i * .4, 0, 21.3, 11.5 - i * .4, .15 * (i + 1), 26.4 - i * .45, 0x9a948a, true);
      for (const x of [-8.8, -5.3, -1.8, 1.8, 5.3, 8.8]) { K.cyl(.45, .55, 7.6, 12); K.mesh(new T.CylinderGeometry(.42, .55, 7.4, 12), M(VA), x, 4.2, 24.6); B(x - .7, .45, 23.9, x + .7, .8, 25.3, VA); B(x - .7, 7.9, 23.9, x + .7, 8.3, 25.3, VA); K.ring(x, 24.6, .6); }
      B(-10, 8.3, 21.2, 10, 9.6, 25.4, VA); B(-10.4, 9.6, 21, 10.4, 9.85, 25.8, KR); viil(K, VA, -10.4, 10.4, 25.7, 9.85, 3); viil(K, KR, -8, 8, 25.73, 10.1, 2.1);
      for (const s of [-1, 1]) kolm(K, KT, [[s * 10.5, 9.85, 25.8], [0, 12.9, 25.8], [0, 12.9, 21], [s * 10.5, 9.85, 25.8], [0, 12.9, 21], [s * 10.5, 9.85, 21]]);
      const silt = K.silt('KULTUURIPALEE', 11, 1, { bg: '#ddd6c4', fg: '#6a2a22' }); silt.position.set(0, 8.95, 25.45);
      B(-1.6, .45, 20.9, 1.6, 4, 21.15, VA); B(-1.3, .45, 21, 1.3, 3.6, 21.2, LP);
      B(-.05, .45, 21.15, .05, 3.6, 21.25, TU); for (const x of [-5.5, 5.5]) { B(x - 1, 1.2, 20.9, x + 1, 5.5, 21.2, VA); B(x - .8, 1.4, 21, x + .8, 5.3, 21.25, TU); }
      for (const [x, z, w] of [[-14, 30, 1.4], [15, 24, 1], [-18, 22, .9], [8, 30, .7]]) { K.mesh(new T.SphereGeometry(w * .5, 6, 4), M(0x5a6a3a), x, .1, z).scale.y = .5; }
      K.pind(-11, 21, 11, 26.4, (x, z) => z < 25.6 ? .45 : .2);
      K.uks(0, 21.6, 0, { to: 'saal', label: 'Astu paleesse', w: 2.4, y: .45 });
      const vana = K.inimene({ x: 5, z: 28, a: -.6, nimi: 'proua Valentina', pose: 'seisab', jutt: ['siin ma tantsisin noorena', 'lühtrid olid nagu päike', 'nüüd käivad ainult tuvid'] });
      K.tegu({ id: 'sammas', x: 1.8, z: 26.2, r: 1.4, label: 'Kallista sammast', fn() { G(K).say(G(K).P, K.pick(['ei ulatu ümber', 'külm ja uhke', 'krohv jäi käisele']), 2.4); } });
    },
    sees: {
      saal: { h: 8.6, tee(K) {
        const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), o = K.o, P = () => G(K).P;
        K.sein(-11.5, -26, -11.5, 20.6, { h: 8.6, t: .3, m: M(0xb8a67e) }); K.sein(11.5, -26, 11.5, 20.6, { h: 8.6, t: .3, m: M(0xb8a67e) }); K.sein(-11.5, -26, 11.5, -26, { h: 8.6, t: .3, m: M(0x4a3a34) }); K.sein(-11.5, 20.6, 11.5, 20.6, { h: 8.6, t: .3, m: M(0xb8a67e), y: .45, uks: [[11.5, 2]] });
        B(-11.5, .25, -26, 11.5, .45, 20.6, 0x6a4c34); for (let z = -12; z < 20; z += 2.4) B(-11.3, .45, z, 11.3, .456, z + .06, 0x4a3424);
        K.pind(-11.3, -25.8, 11.3, 20.4, .45);
        for (const [x0, z0, x1, z1] of [[-11.5, -26, 11.5, -6], [-11.5, -6, -3, 4], [4, -6, 11.5, 4], [-11.5, 4, 11.5, 20.6]]) B(x0, 8.6, z0, x1, 8.8, z1, 0x9a8c6e);
        for (let x = -3; x < 4.1; x += 1.75) B(x - .1, 8.5, -6, x + .1, 8.7, 4, 0x4a3a2a);
        K.mesh(new T.BoxGeometry(7, .05, 10), new T.MeshBasicMaterial({ color: 0x9db8d4 }), .5, 8.85, -1);
        for (const s of [-1, 1]) for (let z = -8; z < 20; z += 6) { K.mesh(new T.CylinderGeometry(.32, .36, 8, 10), M(VA), s * 10.7, 4.45, z); K.ring(s * 10.7, z, .4, .45, 3); B(s * 11.34 - .02, 2.4, z + 2, s * 11.34 + .02, 6, z + 4, 0x16202e); }
        B(-9, .45, -25.8, 9, 1.45, -15, 0x5a3c28, true); B(-9.1, 1.35, -15.1, 9.1, 1.47, -14.9, 0x8a6a40);
        K.pind(-9, -25.6, 9, -15, 1.45);
        for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) B(s * 9, .45, -18 + i * .0, s * (10.6), .45 + .25 * (4 - i), -18 + 0, 0x5a3c28); for (let i = 0; i < 4; i++) B(Math.min(s * 9, s * 10.6), .45, -15 - (i + 1) * .5, Math.max(s * 9, s * 10.6), .45 + .25 * (i + 1), -15 - i * .5, 0x5a3c28); K.pind(Math.min(s * 8.8, s * 10.6), -25, Math.max(s * 8.8, s * 10.6), -15, (x, z) => Math.min(1.45, .45 + (-15 - z) * .5)); }
        for (const s of [-1, 1]) B(s * 9 - .3, .45, -14.9, s * 9 + .3, 8.6, -14.5, 0xb8a67e, true); B(-9, 6.9, -15, 9, 8.6, -14.6, PU);
        const kard = [-1, 1].map(s => { const g = new T.Group(); K.g.add(g); K.lahti(g); for (let i = 0; i < 9; i++) K.mesh(new T.CylinderGeometry(.5, .55, 5.5, 8, 1, false), M(i % 2 ? PU : 0x6e201c), s * (.5 + i), 4.2, -15.4, g).scale.z = .35; return g; });
        let lahti = o.lahti ? 1 : 0; K.tick(dt => { lahti += Math.sign((o.lahti ? 1 : 0) - lahti) * Math.min(dt * .5, Math.abs((o.lahti ? 1 : 0) - lahti)); kard.forEach((g, i) => { g.scale.x = 1 - .72 * lahti; g.position.x = (i ? 1 : -1) * 8.6 * .72 * lahti; }); });
        B(-7, 1.45, -25.6, 7, 6.6, -25.5, 0x2a3a52); K.mesh(new T.CircleGeometry(1.2, 16), M(0xe8d8a0), 3.5, 5, -25.45); for (let i = -6; i < 7; i += 1.7) K.mesh(new T.ConeGeometry(.8, 2 + (i * i % 3) * .5, 6), M(0x1e3a2e), i, 2.6, -25.4).scale.z = .1;
        B(4.6, 1.45, -21.4, 6.8, 2.35, -20.2, 0x141210, true); B(4.6, 2.35, -21.4, 6.8, 2.45, -20.6, 0x1e1a18); B(4.7, 2.0, -20.2, 6.7, 2.1, -19.9, 0xe8e4da); B(5.4, 1.45, -19.3, 6, 1.95, -18.8, 0x5a2a20, true);
        for (let r = 0; r < 6; r++) for (let i = -4; i <= 4; i++) { if (!i || (r * 5 + i + 9) % 6 == 0) continue; const x = i * 1.1 + Math.sign(i) * .5, z = -8 + r * 1.9, k = (r + i + 8) % 9 == 0 ? .5 : 0; B(x - .42, .45, z - .25, x + .42, .9 - k * .3, z + .25, 0x6e201c, true); B(x - .42, .9 - k * .3, z + .18, x + .42, 1.5 - k, z + .3, 0x7a2a24); if (!k) K.iste(x, z, PI, { h: .45, y: .45 }); }
        const luht = new T.Group(); K.g.add(luht); K.lahti(luht); K.mesh(new T.TorusGeometry(1, .08, 6, 16), M(0xc9a03a), 0, 0, 0, luht).rotation.x = H2; for (let i = 0; i < 10; i++) K.mesh(new T.OctahedronGeometry(.14), K.mat(0xfff2c8, { emissive: 0x887040 }), Math.sin(i * PI / 5), -.25, Math.cos(i * PI / 5), luht); K.mesh(new T.CylinderGeometry(.02, .02, 2.4), M(TU), 0, 1.2, 0, luht); luht.position.set(0, 6.2, 6);
        let kiik = 0; K.tick((dt, t) => { kiik = Math.max(0, kiik - dt * .4); luht.rotation.z = Math.sin(t * 2.2) * .12 * Math.min(1, kiik); });
        K.valgus(0, 6, 6, 0xffe2b0, 9, 22); K.valgus(0, 5.5, -18, 0xffd0a0, 8, 16); K.valgus(0, 8, -2, 0xbcd4ff, 7, 16);
        K.uks(0, 20.4, PI, { to: null, label: 'Mine välja', w: 2, y: .45 }); B(-1, .45, 20.4, 1, 2.6, 20.5, LP);
        const ark = K.inimene({ x: -3, z: 16, y: .45, a: PI, nimi: 'valvur Arkadi', pose: 'seisab', jutt: ['saal on tühi, kaja mitte', 'katus laseb taevast sisse', 'viimane ball oli ammu', 'laulda tohib, plaksutan ise'] });
        K.tegu({ id: 'eesriie', x: -7.6, z: -13.4, y: .45, r: 1.6, label: () => o.lahti ? 'Sulge eesriie' : 'Tõmba eesriie', fn() { o.lahti = !o.lahti; heli(K, 'klirin'); G(K).say(ark, K.pick(['tolm on originaal', 'ettevaatust, koid', 'ta veel liigub!']), 2.4); } });
        K.tegu({ id: 'laul', x: 0, z: -17, y: 1.45, r: 2, label: 'Laula laval', fn() { const g = G(K); g.cheer?.(g.P); g.fx('choir'); g.say(g.P, K.pick(['LAA LAA LAAA', 'oo mu südamees', 'üks kord veel']), 2.4); g.hiljem(2.2, () => g.say(ark, K.pick(['BRAVOO', 'noh, peaaegu', 'tuvid lahkusid']), 2.4)); if (!o.laul) { o.laul = 1; g.add(30, 'laulsid kultuuripalee laval'); } } });
        K.tegu({ id: 'klaver', x: 5.7, z: -19.2, y: 1.45, r: 1.3, label: 'Mängi klaverit', fn() { G(K).fx('clank'); G(K).say(ark, K.pick(['üks klahv töötab', 'häälest ära, aga julge', 'seda lugu ma tean']), 2.4); } });
        K.tegu({ id: 'huuda', x: 0, z: 9, y: .45, r: 2.4, label: 'Hüüa saali', fn() { const g = G(K), s = K.pick(['HALLOO', 'ENCORE', 'ON SIIN KEEGI']); g.say(g.P, s, 1.4); g.hiljem(1.5, () => g.say(ark, s.toLowerCase() + '... oo... oo', 2.2)); kiik = 3; } });
      } }
    }
  });
}
