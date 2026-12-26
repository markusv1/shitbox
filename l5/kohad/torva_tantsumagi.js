// Tõrva Tantsumäe laululava: the party ground in the forest: a wooden stage under an arched shell, rows of benches, a dance floor, a sausage hut and light strings. Frame: the middle of the clearing, +z south, the stage at the north end.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 71347, Z0 = 158067;
  const PU = 0xa87a48, TU = 0x5a3c22, VA = 0xf1ece0, KA = 0x6a3428, KO = 0xe8c030;
  const maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
  const kaar = (K, taie) => {
    const R = K.mat(KA, { side: T.DoubleSide }), y0 = maa(0, -24);
    const p = (i, z) => { const a = -H2 + i * PI / 10, k = z > -26 ? 1 : .72; return [Math.sin(a) * 10.5 * k, y0 + 1 + Math.cos(a) * 7.5 * k, z]; };
    const q = []; for (let i = 0; i < 10; i++) { const a = p(i, -22), b = p(i + 1, -22), c = p(i + 1, -31), d = p(i, -31); q.push(...a, ...b, ...c, ...a, ...c, ...d); if (taie) { const e = p(i, -22), f = p(i + 1, -22); K.kastR((e[0] + f[0]) / 2, -22, 0, .12, .2, Math.min(e[1], f[1]) - .1, Math.max(e[1], f[1]) + .2, K.mat(VA), false); } }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(q, 3)); G.computeVertexNormals(); K.mesh(G, R);
    const t = new T.Shape(); t.moveTo(-7.5, 0); for (let i = 0; i <= 10; i++) { const a = -H2 + i * PI / 10; t.lineTo(Math.sin(a) * 7.5, Math.cos(a) * 5.4); }
    K.mesh(new T.ShapeGeometry(t), K.mat(PU, { side: T.DoubleSide }), 0, y0 + 1, -30.9);
  };
  Koht({
    id: 'torva_tantsumagi', nimi: 'Tõrva Tantsumäe laululava', x: X0, z: Z0, a: 0, r: 45, kaugus: 300, jata: true, takso: [71348, 158108, 0.04],
    valis(K) {
      const g = () => K.G, o = K.o, b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      const y0 = maa(0, -24), L = y0 + .8;
      kaar(K, 1);
      b(-9.5, y0 - 2, -31, 9.5, L, -21, TU); b(-9.5, L - .05, -31, 9.5, L, -21, PU);
      K.pind(-9.5, -30.6, 9.5, -21, L); K.takista(-9.6, y0 - 1, -31.2, 9.6, L + 6, -30.9);
      for (const s of [-1, 1]) K.takista(s * 10.6 - .15, y0 - 1, -31, s * 10.6 + .15, L + 2, -22);
      const e = maa(0, -18); K.pind(-2, -21, 2, -17.6, (x, z) => L + (e + .02 - L) * Math.min(1, Math.max(0, (z + 21) / 3.4)));
      for (let i = 0; i < 4; i++) b(-2, e - .5, -21 + i * .85, 2, L + (e - L) * (i + .5) / 4, -20.15 + i * .85, i % 2 ? PU : 0x8a6238);
      { const s = K.silt('TANTSUMÄGI', 5, 1, { bg: '#5a3c22', fg: '#f4e8c0' }); s.position.set(0, y0 + 5.4, -30.7); }
      for (let x = -9; x <= 9; x += 2) for (let z = -13; z <= -5; z += 2) b(x - 1, maa(x, z) - .3, z - 1, x + 1, maa(x, z) + .03, z + 1, (x + z) / 2 % 2 ? PU : 0x8a6238);
      for (let z = 0; z <= 12; z += 3) for (const x of [-5.5, 5.5]) { const y = maa(x, z); for (const s of [-3, 0, 3]) b(x + s - .08, y - .3, z - .15, x + s + .08, y + .4, z + .15, TU); b(x - 3.4, y + .4, z - .2, x + 3.4, y + .48, z + .2, PU); K.takista(x - 3.4, y - .2, z - .2, x + 3.4, y + .48, z + .2); if (z % 6 == 0) K.iste(x + (x < 0 ? 1.5 : -1.5), z, PI, { h: .48, y }); }
      for (const x of [-12, 12]) for (const z of [-16, -3]) { const y = maa(x, z); b(x - .1, y - .3, z - .1, x + .1, y + 4.2, z + .1, TU, true); }
      for (const [x0, z0, x1, z1] of [[-12, -16, 12, -16], [-12, -3, 12, -3], [-12, -16, -12, -3], [12, -16, 12, -3]]) for (let i = 1; i < 12; i++) { const t = i / 12, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; K.mesh(K.sph(.09, 6, 4), new T.MeshBasicMaterial({ color: [0xffd860, 0xff7860, 0x80d0ff][i % 3] }), x, maa(x0, z0) + (maa(x1, z1) - maa(x0, z0)) * t + 4.1 - Math.sin(t * PI) * .7, z); }
      for (const [x, z, h] of [[-17, -28, 11], [-20, -14, 9], [-18, 4, 10], [17, -27, 10], [20, -12, 12], [18, 8, 9], [-9, -37, 12], [4, -38, 10], [14, -35, 11]]) { const y = maa(x, z); K.mesh(K.cyl(.2, .32, h, 6), K.mat(0x8a5030), x, y + h / 2 - .3, z); K.mesh(new T.ConeGeometry(2.4, 4.5, 8), K.mat(0x2e5434), x, y + h, z); K.mesh(new T.ConeGeometry(1.8, 3, 8), K.mat(0x3a6a3e), x, y + h + 2, z); K.ring(x, z, .35, y - 1, y + h); }
      const dir = K.inimene({ x: -3.5, z: -22.8, y: L, a: 0, nimi: 'koorijuht Helgi', pose: 'seisab', jutt: ['kõigepealt hingame', 'alt on vaja rohkem bassi', 'mets laulab kaasa, sina ka', 'seda lava on mitu korda tehtud', 'ära vaata sõnu, vaata mind'], look: { top: 0x8e2430, hair: 0xc8c8c8, female: 1, age: 68 } });
      K.tegu({ id: 'laula', x: 0, z: -23.5, y: L, r: 1.6, label: 'Laula lavalt', fn: () => { const G = g(); G.cheer?.(G.P); G.fx?.('choir'); G.say(G.P, K.pick(['MU ISAMAA ON ÕLLEPUDEL', 'MEIL AIAÄÄRNE TÄNAVAS', 'üks hääl, terve mets kuuleb', 'LAA LAA LAAAA']), 2.6); G.say(dir, K.pick(['kuused said aru', 'pool tooni mööda, aga julge', 'veel kord, nüüd koos']), 2.8); if (!o.laul) { o.laul = 1; G.add(80, 'laulsid Tantsumäe lavalt'); } } });
      K.tegu({ id: 'tantsi', x: 0, z: -9, y: maa(0, -9), r: 2, label: 'Tantsi platsil', fn: () => { const G = g(); G.cheer?.(G.P); G.say(G.P, K.pick(['muusikat pole, pole vaja', 'sääsed tantsivad kaasa', 'valss. vist']), 2.4); if (!o.tants) { o.tants = 1; G.add(40, 'tantsisid Tantsumäel'); } } });
      for (const [x, z, f, age] of [[-4, -8, 1, 24], [4.5, -10, 0, 72]]) K.inimene({ x, z, y: maa(x, z), a: K.rnd() * 6, pose: 'tantsib', nimi: f ? 'rahvatantsija Liis' : 'taat Endel', jutt: ['jalg kergeks', 'jaanipäev on alati lähedal', 'mina alustasin siin, lõpetan ka', 'paariline kadus vorstisappa'], look: { top: f ? 0xf0ece0 : 0x3a4a6a, hair: f ? 0xd8b060 : 0xd8d8d8, female: f, age } });
      { const x = 15, z = -5, y = maa(x, z); b(x - 1.4, y - .3, z - 1.4, x - .9, y + 1.05, z + 1.4, PU, true); b(x + 1.2, y - .3, z - 1.4, x + 1.4, y + 2.5, z + 1.4, TU, true); for (const s of [-1.4, 1.3]) b(x - 1.4, y, z + s, x - 1.25, y + 2.5, z + s + .1, TU); b(x - 1.8, y + 2.5, z - 1.7, x + 1.6, y + 2.7, z + 1.7, KA);
        const s = K.silt('VORST JA ÕLU', 2.4, .5, { bg: '#f4ecd0', fg: '#5a3c22' }); s.position.set(x - 1.83, y + 2.35, z); s.rotation.y = -H2;
        const p = K.inimene({ x: x + .1, z, y, a: -H2, nimi: 'grillmeister Uno', pose: 'tootab', jutt: ['vorst on valmis kui must', 'sinep on tasuta, teine mitte', 'õlu soojeneb, tee otsus'], look: { top: 0x3a3a3a, hair: 0x6a4a2a, age: 47 } });
        const ost = (h, f) => () => { const G = g(); if (!G.maksa?.(h)) return G.say(p, 'raha on otsas', 2); G.fx?.('cash'); f(G); };
        K.tegu({ id: 'vorst', x: x - 2.2, z: z - .7, y: maa(x - 2.2, z), r: 1, label: 'Osta vorst (3 €)', fn: ost(3, G => { if (G.item) { G.item.tants_vorst ||= { n: 'grillvorst', joob: 0, sook: 1, make: () => { const gr = new T.Group(); gr.add(new T.Mesh(new T.CylinderGeometry(.035, .035, .24, 8), K.mat(0x8a3a20))); return gr; } }; G.take('tants_vorst'); } G.say(p, 'ettevaatust, pritsib', 2); }) });
        K.tegu({ id: 'olu', x: x - 2.2, z: z + .9, y: maa(x - 2.2, z + .9), r: 1, label: 'Osta õlu (3 €)', fn: ost(3, G => G.take('beer')) }); }
      { const s = K.silt('TANTSUMÄE LAULULAVA', 3.6, .7, { bg: '#5a3c22', fg: '#f4e8c0' }), y = maa(3, 20); for (const x of [1.4, 4.6]) b(x - .09, y - .4, 19.9, x + .09, y + 2.3, 20.1, TU, true); s.position.set(3, y + 2, 20.12); const t = K.silt('TANTSUMÄE LAULULAVA', 3.6, .7, { bg: '#5a3c22', fg: '#f4e8c0' }); t.position.set(3, y + 2, 19.88); t.rotation.y = PI; }
    },
    kauge(K) { kaar(K, 0); }
  });
}
