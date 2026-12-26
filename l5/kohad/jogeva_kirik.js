// Jõgeva luteri kirik: the new white church with its curved rising roof built around the old water tower, now the bell tower with a viewing deck and a lit cross. Outside only. Frame: the middle of the house, +z its door (west).
{
  const T = THREE, PI = Math.PI;
  const VALGE = 0xf0eee8, HALL = 0x8c9094, KATUS = 0x5a6066, KLAAS = 0x44687c, PUIT = 0xa87a48, KIVI = 0x9a968e, TUME = 0x34383c;
  const nurk = (K, m, pts, o) => { const p = [], [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], d = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = d < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); };
  const X0 = -9.6, X1 = 6.4, Z0 = -17, Z1 = 16.2, TX = -.9, TZ = 6;
  const H = z => 4.2 + 8.5 * ((Z1 - z) / (Z1 - Z0)) ** 2;
  Koht({
    id: 'jogeva_kirik', nimi: 'Jõgeva kirik', x: 96766, z: 74012, a: 5.027, r: 35, kaugus: 700, etak: [8819813], jata: false, takso: [96721, 74024, 0.33], tapp: [],
    valis(K) {
      const G = () => K.G, o = () => K.o, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const silt = (t, w, h, x, y, z, a, so) => { const q = K.silt(t, w, h, so); q.position.set(x, y, z); q.rotation.y = a; };
      B(X0, -2, Z0, X1, 4.2, Z1, VALGE, true);
      const n = 12; for (let i = 0; i < n; i++) { const a = Z0 + (Z1 - Z0) * i / n, b = Z0 + (Z1 - Z0) * (i + 1) / n;
        nurk(K, KATUS, [[X0 - .4, H(a), a], [X1 + .4, H(a), a], [X1 + .4, H(b), b], [X0 - .4, H(b), b]], [0, 1, 0]); nurk(K, PUIT, [[X0 - .4, H(a) - .25, a], [X1 + .4, H(a) - .25, a], [X1 + .4, H(b) - .25, b], [X0 - .4, H(b) - .25, b]], [0, -1, 0]);
        for (const [x, s] of [[X0, -1], [X1, 1]]) { nurk(K, VALGE, [[x, 4.2, a], [x, H(a) - .2, a], [x, H(b) - .2, b], [x, 4.2, b]], [s, 0, 0]); B(x + s * .42 - .06, H(b) - .25, a, x + s * .42 + .06, H(a), b, TUME); } }
      nurk(K, VALGE, [[X0, 4.2, Z0], [X1, 4.2, Z0], [X1, H(Z0) - .2, Z0], [X0, H(Z0) - .2, Z0]], [0, 0, -1]);
      for (const [x, s] of [[X0, -1], [X1, 1]]) for (let z = -15; z < 14; z += 3.4) { const h = Math.min(H(z + 1.4), H(z)) - 1.2; B(x + s * .02 - .04, .9, z, x + s * .02 + .04, h, z + 1.4, KLAAS); B(x + s * .05 - .03, .9, z + .66, x + s * .05 + .03, h, z + .74, VALGE); }
      { const c = (r0, r1, h, y, m) => K.mesh(new T.CylinderGeometry(r1, r0, h, 14), K.mat(m), TX, y + h / 2, TZ);
        c(2.9, 2.7, 21, 0, VALGE); for (const [y, i] of [[9, 0], [12.5, 1], [16, 2], [18.6, 3]]) for (let k = 0; k < 3; k++) { const u = i * .8 + k * PI * 2 / 3; K.kastR(TX + Math.sin(u) * 2.76, TZ + Math.cos(u) * 2.76, u, .28, .08, y, y + 1.3, K.mat(KLAAS), false); }
        c(3.7, 3.7, .35, 21, HALL); for (let i = 0; i < 14; i++) { const u = i / 14 * PI * 2; B(TX + Math.sin(u) * 3.55 - .05, 21.35, TZ + Math.cos(u) * 3.55 - .05, TX + Math.sin(u) * 3.55 + .05, 22.4, TZ + Math.cos(u) * 3.55 + .05, TUME); }
        const t = K.mesh(new T.TorusGeometry(3.55, .06, 5, 28), K.mat(TUME), TX, 22.4, TZ); t.rotation.x = PI / 2;
        c(2.3, 2.3, 2.6, 21.35, KLAAS); K.mesh(new T.SphereGeometry(2.4, 14, 7, 0, PI * 2, 0, PI / 2), K.mat(0x9fc4d4), TX, 23.95, TZ);
        const risti = K.mat(0xfff6d0, { emissive: 0xffe9a0, emissiveIntensity: .7 }); K.mesh(new T.BoxGeometry(.32, 4.4, .32), risti, TX, 28.4, TZ); K.mesh(new T.BoxGeometry(2.3, .32, .32), risti, TX, 29.3, TZ); }
      const dy = maa(-1.6, 17); B(-3.6, dy - .1, Z1, .4, 3.7, Z1 + .05, KLAAS); B(-2.7, dy - .1, Z1 + .05, -.5, 2.9, Z1 + .1, PUIT); B(-1.62, dy, Z1 + .1, -1.58, 2.9, Z1 + .12, TUME); for (const x of [-1.85, -1.35]) B(x - .03, dy + 1, Z1 + .1, x + .03, dy + 1.35, Z1 + .2, TUME);
      B(-4.4, 3.7, Z1, 1.2, 3.95, Z1 + 2, KATUS); for (const x of [-4.2, 1]) B(x - .07, dy - .3, Z1 + 1.8, x + .07, 3.7, Z1 + 1.94, VALGE, true);
      silt('EELK JÕGEVA KIRIK', 3.6, .45, 3.6, 2.6, Z1 + .04, 0, { bg: '#f0eee8', fg: '#2a3040' });
      K.tegu({ id: 'uks', x: -1.6, z: Z1 + 1.1, y: dy, r: 1.3, label: 'Koputa uksele', fn() { G().say(G().P, K.pick(['vaikne. teenistus on pühapäeval', 'seest kostab orelit', 'keegi harjutab koori. ei sega']), 2.8); } });
      K.tegu({ id: 'torn', x: 4, z: Z1 + 5, y: maa(4, Z1 + 5), r: 1.6, label: 'Vaata torni', fn() { const g = G(), s = o(); g.say(g.P, K.pick(['ennem oli veetorn, nüüd kellatorn', 'rist paistab üle terve linna', 'sealt näeks minu Opeli ka ära']), 2.8); if (!s.v) { s.v = 1; g.add(30, 'vaatasid veetorni, millest sai kirik'); } } });
      { const x = 4.6, z = Z1 + 2, by = maa(x, z); B(x - .9, by + .42, z - .22, x + .9, by + .5, z + .22, PUIT); B(x - .9, by + .55, z - .28, x + .9, by + .98, z - .22, PUIT); for (const e of [-.75, .68]) B(x + e, by - .2, z - .2, x + e + .08, by + .42, z + .2, TUME); K.takista(x - .9, by, z - .28, x + .9, by + .48, z + .22); K.iste(x, z + .02, 0, { h: .5, y: by }); }
      { const x = -7, z = Z1 + 3, by = maa(x, z); B(x - .07, by - .3, z - .07, x + .07, by + 2.2, z + .07, PUIT, true); B(x - .5, by + 1.5, z - .05, x + .5, by + 1.64, z + .05, PUIT);
        K.tegu({ id: 'palve', x, z: z + 1, y: by, r: 1.2, label: 'Ütle vaikne soov', fn() { G().say(G().P, K.pick(['et Opel käivituks', 'et sõbrad terveks jääks', 'et pea homme ei valutaks']), 2.8); } }); }
    },
    kauge(K) { const c = (r, h, y, m) => K.mesh(new T.CylinderGeometry(r, r, h, 8), K.mat(m), TX, y, TZ); K.box(X0, 0, Z0, X1, 6, Z1, K.mat(VALGE), false); c(2.8, 24, 12, VALGE); c(3.5, .5, 21.2, HALL); K.box(TX - .2, 24, TZ - .2, TX + .2, 30.6, TZ + .2, K.mat(0xfff6d0), false); K.box(TX - 1.2, 29, TZ - .2, TX + 1.2, 29.5, TZ + .2, K.mat(0xfff6d0), false); }
  });
}
