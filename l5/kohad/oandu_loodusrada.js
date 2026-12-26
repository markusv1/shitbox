// Oandu looduskeskus ja rada: the dark wooden forest house with a porch and a room of animals inside; outside the beaver trail with a plank walk to the pond, a dam and lodge of sticks, gnawed stumps and bear tracks to find. Frame: +z south, +x east to the pond.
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
  const X0 = -11, X1 = 11, Z0 = -5, Z1 = 5, SEIN = 0x8a6442, TU = 0x4a3424, VA = 0xe8e2d0, PU = 0x9a7a52;
  Koht({
    id: 'oandu_loodusrada', nimi: 'Oandu looduskeskus', x: 76814, z: -16922, a: .096, r: 70, kaugus: 350, etak: [316042], takso: [76795, -16897, -2.57], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa, say, G } = h, E = 3.2, R = 6;
      B(X0, -1.5, Z0, X1, E, Z1, SEIN, true); B(X0 - .1, -1.5, Z0 - .1, X1 + .1, .3, Z1 + .1, 0x8a867c);
      for (let y = .55; y < E; y += .3) for (const s of [Z0 - .025, Z1 + .025]) B(X0, y, s - .01, X1, y + .03, s + .01, TU);
      F([[[X0 - .5, E - .1, Z1 + .6], [X1 + .5, E - .1, Z1 + .6], [X1 + .5, R, 0], [X0 - .5, R, 0]], [[X1 + .5, E - .1, Z0 - .6], [X0 - .5, E - .1, Z0 - .6], [X0 - .5, R, 0], [X1 + .5, R, 0]]], 0x3e4a3a);
      F([[[X1, E, Z1], [X1, E, Z0], [X1, R - .1, 0]], [[X0, E, Z0], [X0, E, Z1], [X0, R - .1, 0]]], SEIN);
      const aken = (x, z, n) => { const s = Math.sin(n), c = Math.cos(n); K.kastR(x, z, n, .7, .04, 1, 2.35, K.mat(VA), false); K.kastR(x + s * .03, z + c * .03, n, .58, .045, 1.1, 2.25, K.mat(0x34465a), false); K.kastR(x + s * .05, z + c * .05, n, .03, .045, 1.1, 2.25, K.mat(VA), false); };
      for (const x of [-9, -6, -3, 6, 9]) aken(x, Z1, 0); for (const x of [-8, -3, 3, 8]) aken(x, Z0, PI); for (const z of [-2.3, 2.3]) { aken(X1, z, H2); aken(X0, z, -H2); }
      // porch and door
      B(-.9, 0, Z1, 1.9, 2.4, Z1 + .06, TU); B(-.7, 0, Z1 + .06, .5, 2.2, Z1 + .09, 0x3f6a46);
      B(-1.6, -.8, Z1, 2.6, .12, Z1 + 2.6, PU); K.pind(-1.6, Z1 - .2, 2.6, Z1 + 2.6, .12);
      for (const x of [-1.5, 2.5]) { B(x - .08, 0, Z1 + 2.35, x + .08, 2.7, Z1 + 2.5, TU); K.ring(x, Z1 + 2.42, .12, 0, 2.5); }
      F([[[-1.9, 2.7, Z1 + 2.8], [2.9, 2.7, Z1 + 2.8], [2.9, 3.35, Z1], [-1.9, 3.35, Z1]]], 0x3e4a3a); F([[[-1.9, 3.34, Z1], [2.9, 3.34, Z1], [2.9, 2.69, Z1 + 2.8], [-1.9, 2.69, Z1 + 2.8]]], TU);
      const s = K.silt('OANDU LOODUSKESKUS', 3.4, .42, { bg: '#2e5a34', fg: '#f4eede' }); s.position.set(.5, 2.6, Z1 + 2.55);
      K.uks(-.1, Z1 + .15, 0, { to: 'tuba', label: 'Astu metsamajja', w: 1.2 });
      // the pond: where it starts east of the house
      const W = K.G?.W, marg = (x, z) => W?.mask?.(...K.linna(x, z)) == 2;
      let xv = X1 + 8; while (xv < 90 && !marg(xv, 8)) xv += 1; if (xv >= 90) xv = 48; const vesi = maa(xv + 4, 8) + 1.5;
      // the plank walk from the porch to the water
      const Zr = 9; while (xv > X1 + 6 && marg(xv - .5, Zr)) xv -= .5; while (xv < 90 && !marg(xv, Zr)) xv += .5;
      const x1 = xv + 3, tekk = x => Math.max(vesi + .25, maa(x, Zr) + 1.2), y = x => { if (x >= xv - .5) return tekk(x); const u = Math.max(0, (x - xv + 5) / 4.5); return maa(x, Zr) + .08 + (tekk(xv) - maa(x, Zr) - .08) * u; };
      for (let x = 3; x < x1; x += .55) B(x, y(x + .25) - .09, Zr - .65, x + .48, y(x + .25), Zr + .65, PU);
      K.pind(3, Zr - .7, x1, Zr + .7, x => y(x));
      for (let x = xv - 2; x <= x1; x += 1.8) for (const z of [Zr - .55, Zr + .55]) B(x - .06, maa(x, z) - .3, z - .06, x + .06, y(x) - .05, z + .06, TU);
      B(x1 - .1, y(x1) + .6, Zr - .7, x1, y(x1) + .7, Zr + .7, TU); for (const z of [Zr - .7, Zr + .62]) B(x1 - .1, maa(x1, z) - .3, z, x1, y(x1) + .7, z + .08, TU); K.takista(x1 - .1, maa(x1, Zr) - 2, Zr - .85, x1 + .2, y(x1) + 1.5, Zr + .85);
      // beaver dam and lodge of sticks, a head swimming by
      const oks = (x, yy, z, l, a, t) => { const q = K.mesh(new T.CylinderGeometry(.06, .08, l, 5), K.mat(K.rnd() < .5 ? 0x6a4a2e : 0x8a6a4a), x, yy, z); q.rotation.set(0, a, H2 + t); };
      for (let i = 0; i < 60; i++) oks(xv + 5 + K.rnd() * .8, vesi + K.rnd() * .35, Zr + 2 + K.rnd() * 5, 1.2 + K.rnd(), K.rnd() * 3, K.rnd() * .5 - .25);
      for (let i = 0; i < 80; i++) { const a = K.rnd() * PI * 2, r = K.rnd() * 1.6; oks(xv + 6 + Math.sin(a) * r, vesi + (1.6 - r) * .65 * K.rnd(), Zr - 5 + Math.cos(a) * r, 1.1, K.rnd() * 3, K.rnd() - .5); }
      const pea = new T.Group(), t = (r, col, px, py, pz) => { const q = K.mesh(new T.SphereGeometry(r, 8, 6), K.mat(col), px, py, pz); pea.add(q); }; t(.2, 0x5a3a24, 0, 0, 0); t(.11, 0x5a3a24, 0, -.02, .2); t(.04, 0x1a1410, 0, .02, .31); for (const u of [-.1, .1]) t(.05, 0x4a2a1a, u, .17, -.04); pea.visible = false; K.g.add(pea); K.lahti(pea);
      let uju = 0; K.tick(dt => { if (uju <= 0) return; uju -= dt; pea.visible = uju > 0; const a = uju * .8; pea.position.set(xv + 3.6 + Math.sin(a) * 1.4, vesi + .04, Zr + Math.cos(a) * 3); pea.rotation.y = a - H2; });
      K.tegu({ id: 'kobras', x: x1 - .7, z: Zr, y: y(x1 - 1), r: 1.3, on: () => uju <= 0, label: 'Oota kobrast', fn: () => { uju = 9; say('pssst... näe!'); h.once('kobras', 80, 'nägid Oandu kobrast'); } });
      for (const [x, z] of [[xv - 6, Zr + 2.5], [xv - 4, Zr - 2.4], [xv - 9, Zr - 3]]) { const g = maa(x, z); K.mesh(new T.CylinderGeometry(.1, .24, .45, 7), K.mat(SEIN), x, g + .2, z); K.mesh(new T.ConeGeometry(.1, .3, 7), K.mat(0xe0c896), x, g + .57, z); K.ring(x, z, .28, g - .5, g + .7); }
      // bear tracks in the yard towards the forest
      const jalg = (x, z) => { const g = maa(x, z) + .05, o = (dx, dz, r) => { const q = K.mesh(new T.CylinderGeometry(r, r, .02, 8), K.mat(0x3a2c1e), x + dx, g, z + dz); }; o(0, 0, .16); for (let i = 0; i < 5; i++) o(-.17 + i * .085, -.22 - Math.sin(i / 4 * PI) * .07, .042); };
      const J = [[6, Zr + 4.5], [-6, Zr + 6], [-15, 6]];
      J.forEach(([x, z], i) => { jalg(x, z); jalg(x - .5, z - .8); K.tegu({ id: 'jalg' + i, x, z: z + .8, y: maa(x, z + .8), r: 1.5, label: 'Uuri jälge', fn: () => { const o = K.o.j ||= []; if (!o.includes(i)) o.push(i); say(o.length < 3 ? `karu! leitud ${o.length}/3` : 'kõik jäljed. ta on suur'); if (o.length == 3) h.once('karu', 100, 'leidsid kõik karu jäljed'); } }); });
      { const g = maa(4, Zr - 1.4); B(3.94, g - .2, Zr - 1.46, 4.06, g + 1.5, Zr - 1.34, TU, true); const q = K.silt('KOPRARADA →', 1.3, .32, { bg: '#2e5a34', fg: '#f4eede' }); q.position.set(4, g + 1.35, Zr - 1.32); }
    },
    sees: { tuba: { h: 3, tee(K) {
      const h = H(K), { B, F, say } = h, x0 = -6, x1 = 6, z0 = -4.6, z1 = 4.85, Y = 3;
      K.pind(x0, z0, x1, z1, 0); for (let i = 0; i < 12; i++) B(x0 + i, -.06, z0, x0 + i + 1, 0, z1, i % 2 ? PU : 0x8c6e48);
      F([[[x0, 0, z0], [x1, 0, z0], [x1, Y, z0], [x0, Y, z0]], [[x1, 0, z1], [x0, 0, z1], [x0, Y, z1], [x1, Y, z1]], [[x0, 0, z1], [x0, 0, z0], [x0, Y, z0], [x0, Y, z1]], [[x1, 0, z0], [x1, 0, z1], [x1, Y, z1], [x1, Y, z0]]], 0xb8966a);
      F([[[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]]], 0xd8c8a0);
      for (const [a, b, c, d] of [[x0 - .5, z0 - .5, x1 + .5, z0], [x0 - .5, z1, x1 + .5, z1 + .5], [x0 - .5, z0, x0, z1], [x1, z0, x1 + .5, z1]]) K.takista(a, -1, b, c, Y, d);
      for (const x of [-3.5, 3.5]) { B(x - .7, 1, z1 - .03, x + .7, 2.3, z1, 0xbcd4e4); B(x - .03, 1, z1 - .05, x + .03, 2.3, z1 - .02, VA); }
      // the brown bear on its stand
      const S = (r, col, x, y, z, sy = 1) => { const q = K.mesh(new T.SphereGeometry(r, 9, 7), K.mat(col), x, y, z); q.scale.y = sy; }, KA = 0x5a3a22;
      B(-4.9, 0, -4.2, -3.1, .25, -2.8, TU, true); for (const u of [-.3, .3]) { B(-4 + u - .18, .25, -3.6, -4 + u + .18, .9, -3.25, KA); B(-4 + u * 2 - .12, 1.15, -3.5, -4 + u * 2 + .12, 1.8, -3.25, KA); S(.12, KA, -4 + u * .7, 2.45, -3.45); } S(.55, KA, -4, 1.35, -3.5, 1.3); S(.32, KA, -4, 2.2, -3.4); S(.15, 0x8a6a48, -4, 2.12, -3.12); S(.05, 0x14100c, -4, 2.16, -2.98); for (const u of [-.1, .1]) S(.035, 0x14100c, -4 + u, 2.3, -3.1);
      K.tegu({ id: 'karu', x: -4, z: -2, r: 1.4, label: 'Paita karu', fn: () => { say(K.pick(['pehme. ja ei hammusta', 'ta on topis, ma kontrollisin', 'nina on külm'])); h.once('karu_tuba', 20, 'paitasid karutopist'); } });
      // the beaver on a log
      B(2.8, 0, -4.3, 5, .8, -3.4, TU, true); S(.3, 0x6a4628, 3.8, 1.05, -3.85); S(.18, 0x6a4628, 4.1, 1.3, -3.8); B(4.2, 1.2, -3.68, 4.3, 1.3, -3.62, 0xe8a030); B(3.2, .8, -4, 3.55, .86, -3.65, 0x2c2420);
      K.tegu({ id: 'kobras', x: 3.9, z: -2.7, r: 1.3, label: 'Uuri kobrast', fn: () => say(K.pick(['hambad on oranžid', 'saba nagu pannkoogilabidas', 'see ehitas tammi ilma loata'])) });
      // wall board with tracks, desk and benches
      B(-1.6, 1, z0 + .01, 1.6, 2.4, z0 + .05, 0x2e5a34); const s = K.silt('KELLE JÄLG SEE ON?', 2.8, .36, { bg: '#f4eede', fg: '#2e2a20' }); s.position.set(0, 2.2, z0 + .07);
      for (let i = 0; i < 3; i++) { const x = -1 + i; B(x - .3, 1.2, z0 + .05, x + .3, 1.9, z0 + .07, VA); if (i == 0) { B(x - .13, 1.35, z0 + .07, x + .13, 1.58, z0 + .08, TU); for (let k = 0; k < 4; k++) B(x - .17 + k * .1, 1.64, z0 + .07, x - .12 + k * .1, 1.72, z0 + .08, TU); } else for (const u of [-.09, .09]) B(x + u - .04 * i, 1.35, z0 + .07, x + u + .04 * i, 1.75, z0 + .08, TU); }
      K.tegu({ id: 'tahvel', x: 0, z: -3.4, r: 1.3, label: 'Arva jälge', fn: () => { say(K.pick(['karu. või Kerbi saabas', 'põder, kindel põder', 'see on siga, ma tunnen'])); h.once('tahvel', 30, 'arvasid metsalooma jälge'); } });
      B(3.6, 0, .4, 5.4, 1, 1.4, SEIN, true); B(3.5, 1, .3, 5.5, 1.06, 1.5, PU); for (let i = 0; i < 3; i++) B(3.8 + i * .5, 1.06, .7, 4.1 + i * .5, 1.09, 1.1, VA);
      K.inimene({ x: 4.6, z: 2.2, a: PI + .6, nimi: 'metsavaht Triin', look: { top: 0x4a5a32, hair: 0xa86a2a, female: 1, age: 36 }, jutt: ['rada algab ukse kõrvalt', 'karu jälgi on õues kolm', 'kobras tuleb, kui vait oled', 'metsas ei karju'] });
      for (const [x, z] of [[-4, 1.6], [-4, 3.2]]) { B(x - 1.1, .38, z - .2, x + 1.1, .46, z + .2, PU); for (const u of [-.9, .9]) B(x + u - .07, 0, z - .16, x + u + .07, .38, z + .16, TU); K.takista(x - 1.1, 0, z - .2, x + 1.1, .46, z + .2); K.iste(x, z, PI, { h: .46 }); }
      B(-.7, 0, z1 - .04, .5, 2.2, z1 - .01, 0x3f6a46); K.uks(-.1, z1 - .1, PI, { to: null, label: 'Mine välja', w: 1.2 });
      K.valgus(0, 2.6, -1, 0xfff0d4, 6, 14);
    } } }
  });
}
