// Viljandi rippsild: the white swinging footbridge between the castle hills, on the outline of the real one (48 m), walked from end to end. Frame: the middle of the bridge, +z along it towards the castle side (east).
{
  const T = THREE, PI = Math.PI, P = 24;
  Koht({
    id: 'viljandi_rippsild', nimi: 'Viljandi rippsild', x: 51291.4, z: 118174.3, a: 1.2685, r: 34, kaugus: 450, takso: [51370, 118090, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      const g0 = maa(0, -P), g1 = maa(0, P), pehme = t => t * t * (3 - 2 * t);
      const korg = z => { const t = (z + P) / (2 * P), s = Math.max(0, Math.min(1, (z + P) / 9, (P - z) / 9)); return Math.max(maa(0, z) + .04, g0 + (g1 - g0) * t + pehme(s) * 1.6 - (1 - (2 * t - 1) ** 2) * .4 * pehme(s)); };
      const vaip = new Map(), m4 = new T.Matrix4(), q = new T.Quaternion(), yks = new T.Vector3(1, 1, 1), ylos = new T.Vector3(0, 1, 0);
      const tulp = (col, a, b, w, h = w) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), g = new T.BoxGeometry(w, L, h).toNonIndexed(); q.setFromUnitVectors(ylos, d.normalize()); g.applyMatrix4(m4.compose(new T.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), q, yks)); let v = vaip.get(col); if (!v) vaip.set(col, v = [[], []]); for (const x of g.attributes.position.array) v[0].push(x); for (const x of g.attributes.normal.array) v[1].push(x); g.dispose(); };
      const VA = 0xeef0ea, PU = 0x8a6844, TR = 0xc4c8c4;
      for (let z = -P; z < P - .01; z += .4) tulp(z / .4 & 1 ? PU : 0x7a5a3a, [-1.35, korg(z + .2) - .04, z + .2], [1.35, korg(z + .2) - .04, z + .2], .08, .36);
      const kaabel = z => { const u = z / 22.8; return korg(z) + 1.25 + (maa(0, z < 0 ? -22.8 : 22.8) + 6.2 - korg(z) - 1.25) * u * u; };
      for (const s of [-1.33, 1.33]) {
        for (let z = -P; z < P - .1; z += 1.5) { const b = Math.min(P, z + 1.5), y = korg(z), Y = korg(b); tulp(VA, [s, y - .15, z], [s, y + 1.08, z], .08); tulp(VA, [s, y + 1.08, z], [s, Y + 1.08, b], .09); tulp(VA, [s, y + .55, z], [s, Y + .55, b], .05); tulp(VA, [s, y + .1, z], [s, Y + 1.05, b], .035); tulp(VA, [s, y + 1.05, z], [s, Y + .1, b], .035); tulp(TR, [s * 1.02, y - .14, z], [s * 1.02, Y - .14, b], .1, .14); }
        for (let z = -22.8; z < 22.7; z += 1.9) tulp(VA, [s * 1.06, kaabel(z), z], [s * 1.06, kaabel(z + 1.9), z + 1.9], .1);
        for (let z = -20.9; z < 21; z += 1.9) tulp(TR, [s * 1.06, korg(z), z], [s * 1.06, kaabel(z), z], .04);
      }
      const liigub = K.lahti(new T.Group()); K.g.add(liigub);
      for (const [col, [p, n]] of vaip) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); K.mesh(g, K.mat(col), 0, 0, 0, liigub); }
      const pulk = (m, a, b, r) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), c = K.mesh(K.cyl(r, r, L, 7), K.mat(m), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.quaternion.setFromUnitVectors(ylos, d.normalize()); };
      for (const e of [-1, 1]) {
        const z = e * 22.8, y = maa(0, z);
        for (const s of [-1.6, 1.6]) { pulk(VA, [s, maa(s, z) - .5, z], [s * .88, y + 6.2, z], .17); pulk(VA, [s * .88, y + 6.2, z], [s, maa(s, e * 29) + .1, e * 29], .05); K.box(s - .4, maa(s, e * 29) - .5, e * 29 - .4, s + .4, maa(s, e * 29) + .35, e * 29 + .4, K.mat(0x8d8578)); K.takista(s - .2, y - 1, z - .2, s + .2, y + 6, z + .2); }
        pulk(VA, [-1.45, y + 6.2, z], [1.45, y + 6.2, z], .14); pulk(VA, [-1.5, y + 5.2, z], [1.5, y + 5.2, z], .08); pulk(VA, [-1.5, y + 5.2, z], [0, y + 6.2, z], .06); pulk(VA, [0, y + 6.2, z], [1.5, y + 5.2, z], .06);
      }
      K.pind(-1.25, -P, 1.25, P, (x, z) => korg(z));
      for (let z = -P + .6; z < P - .7; z += 2) { const b = Math.min(P - .6, z + 2), y = Math.max(korg(z), korg(b)) + 1.15, lo = Math.min(maa(0, z), maa(0, b)) - 1.5; for (const s of [-1, 1]) K.takista(s * 1.25, lo, z, s * 1.45, y, b); }
      for (let i = 0; i < 46; i++) { const z = -17 + K.rnd() * 34, x = (K.rnd() < .5 ? -1 : 1) * (2 + K.rnd() * 3.5), r = .3 + K.rnd() * .5, y = maa(x, z); if (i % 6) K.mesh(new T.IcosahedronGeometry(r, 0), K.mat(i % 2 ? 0x3d5230 : 0x4a5c34), x, y + r * .35, z); else K.mesh(new T.DodecahedronGeometry(r * .7, 0), K.mat(0x7a756a), x, y + .1, z); }
      let amp = 0, t = 0; const kesk = korg(0), sees = () => { const p = G()?.P?.p; if (!p) return false; const [ax, az] = K.linna(0, -P), [bx, bz] = K.linna(0, P), dx = bx - ax, dz = bz - az, u = ((p.x - ax) * dx + (p.z - az) * dz) / (dx * dx + dz * dz); return u > .05 && u < .95 && Math.hypot(p.x - ax - dx * u, p.z - az - dz * u) < 1.6; };
      let kaidud = 0;
      K.tick(dt => { t += dt; const peal = sees(); amp += ((peal && G().P.v.lengthSq() > 1 ? .07 : .015) - amp) * Math.min(1, dt * (amp > .1 ? .25 : 1.5)); liigub.position.x = Math.sin(t * 2.4) * amp; liigub.position.y = Math.sin(t * 4.8) * amp * .25; if (peal && !o.ylle) { const [lx, lz] = K.linna(0, 0); if (Math.hypot(G().P.p.x - lx, G().P.p.z - lz) < 3) { o.ylle = 1; G().add(60, 'julgesid rippsillale minna'); } } });
      K.tegu({ id: 'kiiguta', x: 0, z: 2, y: korg(2), r: 2.2, label: 'Kiiguta silda', fn: () => { const g = G(), n = o.kiigu = (o.kiigu || 0) + 1; amp = .28; g.say(g.P, ['HOI HOI HOI', 'põlved ei ole nõus', 'sild kõigub rohkem kui mina reedel', 'keegi karjus. mina'][(n - 1) % 4], 2.4); if (n == 1) g.add(40, 'kiigutasid rippsilda'); if (n == 3) g.say(ants, 'LÕPETA ÄRA', 2.4); } });
      K.tegu({ id: 'alla', x: 0, z: -3, y: korg(-3), r: 2, label: 'Vaata alla', fn: () => { const g = G(), n = o.alla = (o.alla || 0) + 1; g.say(g.P, ['päris kõrge. vist', 'vanasti oli siin sügav kraav', 'põõsas vaatab vastu', 'telefoni ma siin välja ei võta'][(n - 1) % 4], 2.4); if (n == 1) g.add(20, 'vaatasid sillalt alla'); } });
      const lukk = i => { const z = 9 + (i % 7) * .22, y = korg(z) + .72 - Math.floor(i / 7) * .2, v = [0xc9a44a, 0xb03a3a, 0x3a5a8a, 0x8a8f94][i % 4]; K.mesh(new T.BoxGeometry(.06, .11, .12), K.mat(v), 1.26, y, z, liigub); K.mesh(new T.TorusGeometry(.045, .012, 4, 8, PI), K.mat(0x55585c), 1.26, y + .06, z, liigub).rotation.y = PI / 2; };
      for (let i = 0; i < Math.min(14, (o.lukud || 0) + 3); i++) lukk(i);
      K.tegu({ id: 'lukk', x: .6, z: 9.6, y: korg(9.6), r: 1.6, label: 'Pane tabalukk (4 €)', on: () => (o.lukud || 0) < 3, fn: () => { const g = G(); if (!g.maksa(4)) return g.say(g.P, 'armastus on praegu liiga kallis', 2.4); o.lukud = (o.lukud || 0) + 1; lukk(o.lukud + 2); g.say(g.P, ['võti läks kraavi', 'teine lukk. ära küsi kellele', 'kolmas. see on juba hobi'][o.lukud - 1], 2.6); g.add(50, 'panid sillale tabaluku'); } });
      const ants = K.inimene({ x: 2.3, z: -P - .6, y: maa(2.3, -P - .6), a: -.4, nimi: 'Priit, kes ei julge', pose: 'seisab', look: { top: 0x2a4a6a, hair: 0x8a5a2a, age: 31 }, jutt: ['ma ootan kuni ta ei kõigu', 'olen siin lõunast saati', 'naine läks üle. tagasi ei tulnud. käis poes', 'sina mine ees, ma vaatan kuidas sa kukud'] });
      K.inimene({ x: -2.3, z: P + .5, y: maa(-2.3, P + .5), a: PI - .4, nimi: 'proua Õie', pose: 'seisab', look: { top: 0x8a3a5a, hair: 0xd8d8d8, female: 1, age: 77 }, jutt: ['ma käisin siin juba pioneerina', 'valge värv ja hea tross, rohkem pole vaja', 'poisid kiigutasid. poisid ei muutu', 'käsipuust hoia, nooruk'] });
    }
  });
}
