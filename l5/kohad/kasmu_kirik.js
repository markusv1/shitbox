// Käsmu kirik (1863): the white boarded wooden chapel the villagers built, small windows, dark roof, a little tower on the west gable, big boulders around; inside plain benches, the old organ, a model ship and the altar. Frame: +z west (the door), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const H = K => {
    const W = K.G?.W, G = () => K.G, m = c => typeof c == 'number' ? K.mat(c) : c;
    return {
      G, m,
      maa: (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0,
      B: (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, m(c), s),
      F(list, c) { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, m(c)); },
      say: (t, s = 2.4) => G().say(G().P, t, s),
      once(k, n, t) { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } }
    };
  };
  const VA = 0xf0eee6, TU = 0x454248, PU = 0x8a6a44, X = 5.1, Z = 7.6;
  Koht({
    id: 'kasmu_kirik', nimi: 'Käsmu kirik', x: 66284.4, z: -20786.1, a: -1.745, r: 26, kaugus: 400, etak: [56293], takso: [66254, -20791, 2.59], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa } = h, R = 7.4, E = 4;
      B(-X, -1, -Z, X, E, Z, VA); B(-X - .08, -1, -Z - .08, X + .08, .35, Z + .08, 0x8f8a80);
      for (let x = -X + .3; x < X; x += .6) for (const s of [-1, 1]) if (Math.abs(x) > 1 || s < 0) B(x - .02, .35, s * Z - .03, x + .02, E, s * Z + .03, 0xd2cfc4);
      for (let z = -Z + .3; z < Z; z += .6) for (const s of [-1, 1]) B(s * X - .03, .35, z - .02, s * X + .03, E, z + .02, 0xd2cfc4);
      F([[[-X - .4, E - .15, -Z - .4], [-X - .4, E - .15, Z + .4], [0, R, Z + .4], [0, R, -Z - .4]], [[X + .4, E - .15, Z + .4], [X + .4, E - .15, -Z - .4], [0, R, -Z - .4], [0, R, Z + .4]]], TU);
      F([[[-X, E, Z], [X, E, Z], [0, R - .1, Z]], [[X, E, -Z], [-X, E, -Z], [0, R - .1, -Z]]], VA);
      B(-.9, 6.2, 5.4, .9, 8.9, 7.2, VA); F([[[-1.1, 8.9, 7.4], [1.1, 8.9, 7.4], [0, 12, 6.3]], [[1.1, 8.9, 7.4], [1.1, 8.9, 5.2], [0, 12, 6.3]], [[1.1, 8.9, 5.2], [-1.1, 8.9, 5.2], [0, 12, 6.3]], [[-1.1, 8.9, 5.2], [-1.1, 8.9, 7.4], [0, 12, 6.3]]], TU);
      B(-.3, 7.5, 7.2, .3, 8.4, 7.24, TU); B(-.04, 11.9, 6.26, .04, 12.9, 6.34, 0x222222); B(-.3, 12.45, 6.27, .3, 12.53, 6.33, 0x222222);
      const aken = (x, z, n) => { const s = Math.sin(n), c = Math.cos(n), k = (u, t, w, y0, y1, col) => K.kastR(x + u * c + t * s, z - u * s + t * c, n, w / 2, .025, y0, y1, K.mat(col), false); k(0, .04, 1.1, 1.2, 3.1, 0x6a5a48); k(0, .06, .9, 1.3, 3, 0x34465a); k(0, .08, .06, 1.3, 3, VA); k(0, .08, .9, 2.1, 2.16, VA); };
      for (const z of [-4.6, -.8, 3]) { aken(X, z, H2); aken(-X, z, -H2); } aken(-2.6, -Z, PI); aken(2.6, -Z, PI); aken(-3.2, Z, 0); aken(3.2, Z, 0);
      B(-.9, 0, Z, .9, 2.5, Z + .07, 0x6a4a2e); B(-.02, 0, Z + .07, .02, 2.5, Z + .09, 0x222222); B(-1.3, -.6, Z, 1.3, .08, Z + .9, 0x8f8a80);
      K.pind(-1.3, Z - .2, 1.3, Z + .9, .08);
      K.uks(0, Z + .1, 0, { to: 'saal', label: 'Astu kirikusse', w: 1.6 });
      for (const [x, z, r] of [[8.5, 9, 1.2], [-9, 6, .8], [-8, -9, 1.5], [9.5, -4, .7], [-9.5, -2, .5]]) { const y = maa(x, z), s = K.mesh(new T.DodecahedronGeometry(r), K.mat(0x8f8b84), x, y + r * .35, z); s.scale.y = .7; K.ring(x, z, r * .85, y - .5, y + r); }
    },
    sees: { saal: { h: 4.4, valgus: { taevas: 0xfff4e0, maa: 0x8a7a66 }, tee(K) {
      const h = H(K), { B, F, say } = h, x = X - .12, z = Z - .12;
      K.pind(-x, -z, x, z, 0);
      for (let i = 0; i < 10; i++) B(-x + i * x / 5, -.06, -z, -x + (i + 1) * x / 5, 0, z, i % 2 ? 0x97764f : 0x8b6c48);
      F([[[-x, 0, -z], [x, 0, -z], [x, 3.6, -z], [-x, 3.6, -z]], [[x, 0, z], [-x, 0, z], [-x, 3.6, z], [x, 3.6, z]], [[-x, 0, z], [-x, 0, -z], [-x, 3.6, -z], [-x, 3.6, z]], [[x, 0, -z], [x, 0, z], [x, 3.6, z], [x, 3.6, -z]]], 0xece8da);
      F([[[-x, 3.6, z], [-x, 3.6, -z], [-2.5, 4.6, -z], [-2.5, 4.6, z]], [[-2.5, 4.6, z], [-2.5, 4.6, -z], [2.5, 4.6, -z], [2.5, 4.6, z]], [[2.5, 4.6, z], [2.5, 4.6, -z], [x, 3.6, -z], [x, 3.6, z]]], 0xc9d4da);
      F([[[-x, 3.6, -z], [x, 3.6, -z], [2.5, 4.6, -z], [-2.5, 4.6, -z]], [[x, 3.6, z], [-x, 3.6, z], [-2.5, 4.6, z], [2.5, 4.6, z]]], 0xece8da);
      for (const [a, b, c, d] of [[-X, -Z, X, -z], [-X, z, X, Z], [-X, -Z, -x, Z], [x, -Z, X, Z]]) K.takista(a, -1, b, c, 5, d);
      for (const wz of [-4.6, -.8, 3]) for (const s of [-1, 1]) { B(s * x - .03, 1.1, wz - .55, s * x + .03, 3.1, wz + .55, 0xbcd4e4); B(s * x - .05, 1.1, wz - .03, s * x + .05, 3.1, wz + .03, VA); B(s * x - .05, 2.1, wz - .55, s * x + .05, 2.16, wz + .55, VA); }
      // benches, the aisle runner, altar and cross
      B(-.6, 0, -4.4, .6, .012, z, 0x7a2a2e);
      for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const bz = -2.6 + i * 1.35, a = s * .8, b = s * 3.9, x0 = Math.min(a, b), x1 = Math.max(a, b); B(x0, .4, bz - .2, x1, .46, bz + .2, 0x8faab0); B(x0, .46, bz + .16, x1, 1, bz + .22, 0x8faab0); for (const u of [x0 + .1, x1 - .1]) B(u - .05, 0, bz - .2, u + .05, .4, bz + .2, PU); K.takista(x0, 0, bz - .2, x1, .5, bz + .22); }
      K.iste(2, -2.6, PI, { h: .46 }); K.iste(-2.4, 1.45, PI, { h: .46 });
      B(-1.2, 0, -7.1, 1.2, 1, -6.3, VA, true); B(-1.25, 1, -7.15, 1.25, 1.06, -6.25, 0x7a2a2e); B(-.07, 1.3, -7.4, .07, 3.2, -7.3, 0x3a2a1c); B(-.55, 2.55, -7.4, .55, 2.69, -7.3, 0x3a2a1c);
      for (const s of [-1, 1]) { B(s * .8 - .03, 1.06, -6.75, s * .8 + .03, 1.5, -6.69, 0xf4eede); B(s * .8 - .02, 1.5, -6.73, s * .8 + .02, 1.6, -6.71, 0xffc860); }
      // the old organ
      B(-4.7, 0, -6.6, -2.8, 1.9, -5.8, 0x6a4a2e, true); for (let i = 0; i < 9; i++) B(-4.55 + i * .2, 1.9, -6.35, -4.43 + i * .2, 2.4 + .7 * Math.sin((i + .5) / 9 * PI), -6.23, 0xc4ccd2); B(-4.3, .8, -5.8, -3.2, .86, -5.6, 0xf4eede);
      // a model ship hangs from the ceiling: the captains of the village
      { const g = new T.Group(); const t = (a, b, c, col, px, py) => { const q = K.mesh(new T.BoxGeometry(a, b, c), K.mat(col), px, py, 0); g.add(q); }; t(1.1, .22, .3, 0x4a2a1a, 0, 0); for (const px of [-.3, .05, .35]) { t(.03, .8, .03, 0x3a2a1c, px, .45); t(.02, .4, .42, 0xf4eede, px, .5); } t(.02, .9, .02, 0x3a3a3a, 0, 1.15); g.position.set(2.8, 2.9, -4.4); g.rotation.y = .5; K.g.add(g); K.lahti(g); let k = 0; K.tick((dt, t) => { k = Math.max(0, k - dt); g.rotation.z = Math.sin(t * 2.4) * k * .06; });
        K.tegu({ id: 'laev', x: 2.8, z: -4.4, r: 1.4, label: 'Vaata laevukest', fn: () => { k = 4; say(K.pick(['kaptenite küla, noh', 'see sõitis kaugemale kui mina', 'purjed peal, tuult pole']), 2.6); h.once('laev', 20, 'vaatasid kiriku laeva'); } }); }
      K.tegu({ id: 'orel', x: -3.7, z: -5, r: 1.3, label: 'Vajuta orelit', fn: () => { K.G.varu.helid?.mangi?.('orel', K.G.P.p.x, K.G.P.p.z, .7); say(K.pick(['üks vaikne toon', 'vana pill, ära peksa', 'kõlas nagu ohe'])); h.once('orel', 30, 'vajutasid vana orelit'); } });
      K.tegu({ id: 'kyynal', x: 1.8, z: -6, r: 1.3, label: 'Süüta küünal', fn: () => { say(K.pick(['merel olijatele', 'et kõik koju jõuaks', 'vanaema pärast'])); h.once('kyynal', 30, 'süütasid küünla'); } });
      K.inimene({ x: 3, z: -6, a: -.4, nimi: 'kirikutädi Leida', look: { top: 0x3a3a52, hair: 0xd8d8d8, age: 74, female: 1, glasses: 1 }, jutt: ['küla ehitas ise, oma rahaga', 'kaptenid puhkavad siinsamas aias', 'istu natuke, kuhugi pole kiiret', 'orel on vanem kui kirik'] });
      B(-1, 0, z - .06, 1, 2.6, z - .02, 0x6a4a2e); K.uks(0, z - .05, PI, { to: null, label: 'Mine välja', w: 1.6 });
      K.valgus(0, 3.4, -4, 0xffeccc, 7, 14); K.valgus(0, 3.4, 3, 0xfff0d4, 5, 12);
    } } }
  });
}
