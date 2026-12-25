// Haapsalu market by Karja street among the old wooden houses: stalls with smoked flounder and its smoking barrel, vegetables, honey, lace shawls and a flea stall. Frame: +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUIT = 0x7a5230, TUME = 0x4a3220, VALGE = 0xf3ecda, KULD = 0xc99a3a;
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const kord = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };
  const soo = (K, id, nimi, hind, make, repl) => { const g = K.G; if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(hind)) return g.say(g.P, 'raha on otsas', 2); g.item[id] ||= { n: nimi, sook: 1, make }; g.take(id); g.fx('pick'); g.say(g.P, repl, 2.4); return true; };

  Koht({
    id: 'haapsalu_turg', nimi: 'Haapsalu turg ja Karja tänav', x: -68670, z: 54484, a: 0, r: 34, kaugus: 320, takso: [-68700, 54490, .37], tapp: [],
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-68670, 54484) : 0, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      const tahk = (q, col) => { const p = []; for (let i = 1; i < q.length - 1; i++) p.push(...q[0], ...q[i], ...q[i + 1], ...q[0], ...q[i + 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, c(col)); };
      const pall = (x, y, z, r, col) => K.mesh(new T.SphereGeometry(r, 6, 5), c(col), x, y, z);
      // a stall: counter towards dir (+1 east, -1 west), striped awning
      const lett = (x, z, s, col, nimi) => { const y = maa(x, z), X = (a, b) => [Math.min(x + s * a, x + s * b), Math.max(x + s * a, x + s * b)];
        const k = (a, b, y1, y2, z1, z2, co, so) => { const [p, q] = X(a, b); B(p, y + y1, z + z1, q, y + y2, z + z2, co, so); };
        k(.2, .9, 0, .92, -1.3, 1.3, PUIT, true); k(.15, .98, .92, 1, -1.38, 1.38, TUME);
        for (const e of [-1.4, 1.32]) { k(-.9, -.82, 0, 2.6, e, e + .08, TUME, true); k(.95, 1.03, 0, 2.2, e, e + .08, TUME, true); }
        for (let i = 0; i < 6; i++) { const z1 = z - 1.55 + i * .517, z2 = z1 + .517; tahk([[x - s * 1, y + 2.75, z1], [x - s * 1, y + 2.75, z2], [x + s * 1.3, y + 2.15, z2], [x + s * 1.3, y + 2.15, z1]], i % 2 ? VALGE : col); tahk([[x + s * 1.3, y + 2.15, z1], [x + s * 1.3, y + 2.15, z2], [x + s * 1.3, y + 1.95, (z1 + z2) / 2]], i % 2 ? VALGE : col); }
        if (nimi) teksti(K, nimi, x + s * 1.34, y + 2.38, z, s * H2, 2.2, .36, { bg: '#f3ecda', fg: '#3a241a' }); return y; };
      // smoked fish
      const ka = lett(-12, 0, 1, 0x2f5a8a, 'SUITSUKALA');
      for (let i = 0; i < 8; i++) { const x = -11.55 + (i % 2) * .35, z = -1.1 + (i >> 1) * .5; const m = pall(x, ka + 1.04, z, .14, 0xb8742a); m.scale.set(1.1, .25, 1.4); B(x - .05, ka + 1, z + .18, x + .05, ka + 1.04, z + .28, 0x8a5220); }
      const by = maa(-12, -4); K.mesh(new T.CylinderGeometry(.55, .5, 1.3, 14), c(0x4a4c50), -12, by + .65, -4); for (const h of [.2, 1.05]) K.mesh(new T.CylinderGeometry(.58, .58, .08, 14), c(0x2b2e33), -12, by + h, -4); K.mesh(new T.CylinderGeometry(.6, .6, .1, 14), c(0x2b2e33), -12, by + 1.36, -4); K.ring(-12, -4, .65);
      const suits = []; for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.SphereGeometry(.2, 6, 5), c(0xc8c8c8, { transparent: true, opacity: .4, depthWrite: false })); K.g.add(m); K.lahti(m); suits.push(m); }
      K.tick((dt, t) => suits.forEach((m, i) => { const k = (t * .22 + i / 6) % 1; m.position.set(-12 + Math.sin(k * 7 + i) * .25 * k, by + 1.5 + k * 2.2, -4 + k * .5); m.scale.setScalar(.5 + k * 1.6); }));
      // vegetables, honey and jam, lace shawls, flea
      const kv = lett(-12, 9, 1, 0x3a7a3a, 'KÖÖGIVILI');
      [0xd83a2a, 0xe8802a, 0x4a8a2a, 0xd8c890].forEach((col, i) => { const z = 9 - .95 + i * .63; B(-11.75, kv + 1, z - .26, -11.1, kv + 1.08, z + .26, 0x8a6a48); for (let j = 0; j < 8; j++) pall(-11.62 + (j % 3) * .2, kv + 1.13 + (j > 5 ? .09 : 0), z - .15 + (j % 4) * .1, .085, col); });
      const me = lett(-2, 1, -1, 0xd8a030, 'MESI ja MOOS');
      for (let i = 0; i < 12; i++) { const x = -2.75 + (i % 2) * .3, z = -.2 + (i >> 1) * .42; K.mesh(new T.CylinderGeometry(.09, .09, .2, 8), c(i % 3 ? 0xe0a020 : 0x8e2430), x, me + 1.1, z); K.mesh(new T.CylinderGeometry(.095, .095, .04, 8), c(VALGE), x, me + 1.22, z); }
      const sa = lett(-2, 10, -1, 0x8e2430, 'PITSSALLID');
      for (let i = 0; i < 5; i++) { const z = 9 + i * .48; tahk([[-1.6, sa + 2.1, z], [-1.6, sa + 2.1, z + .42], [-1.6, sa + 1.25, z + .21]], [VALGE, 0xe8dcc8, 0xd8d0c4][i % 3]); B(-2.75, sa + 1, z, -2.15, sa + 1.06, z + .4, [VALGE, 0xe8dcc8][i % 2]); }
      const va = lett(-12, 18, 1, 0x6a6a68, 'VANA KRAAM');
      B(-11.7, va + 1, 17, -11.2, va + 1.3, 17.6, 0x2b2e33); K.mesh(new T.CylinderGeometry(.14, .1, .34, 10), c(KULD), -11.45, va + 1.17, 18.1); pall(-11.45, va + 1.12, 18.6, .12, 0x2a7a9a); B(-11.6, va + 1, 18.9, -11.3, va + 1.45, 19, 0x8a5220); K.mesh(new T.TorusGeometry(.18, .04, 6, 12), c(0xd83a2a), -11.45, va + 1.2, 19.1);
      // crates, benches, gate sign, street sign
      for (const [x, z] of [[-13.3, 7.3], [-13.2, 7.9], [-.6, 3], [-13.4, 11]]) { const y = maa(x, z); B(x - .3, y, z - .25, x + .3, y + .38, z + .25, 0x9a7448, true); }
      for (const [x, z, a] of [[-7, -8, 0], [-7, 26, PI]]) { const y = maa(x, z); B(x - 1, y + .4, z - .22, x + 1, y + .47, z + .22, 0x2f5a3c); const d = a ? .24 : -.3; B(x - 1, y + .6, z + d, x + 1, y + .98, z + d + .06, 0x2f5a3c); for (const e of [-.85, .8]) B(x + e, y, z - .18, x + e + .06, y + .4, z + .18, 0x1d1f22); K.iste(x, z, a, { h: .47, y }); }
      const vy = maa(-7, 30); for (const x of [-11, -3]) B(x - .12, vy, 30, x + .12, vy + 3.6, 30.24, TUME, true); B(-11.3, vy + 2.9, 30.04, -2.7, vy + 3.7, 30.2, PUIT);
      for (const [z, a] of [[30.22, 0], [30.02, PI]]) teksti(K, 'HAAPSALU TURG', -7, vy + 3.3, z, a, 7, .66, { bg: '#f3ecda', fg: '#6a1a26' });
      const ky = maa(-19, 12); B(-19.04, ky, 11.96, -18.96, ky + 2.6, 12.04, 0x1d1f22, true); for (const [z, a] of [[12.05, 0], [11.95, PI]]) teksti(K, 'Karja tn', -19, ky + 2.45, z, a, 1.3, .34, { bg: '#f3ecda', fg: '#1d1f22' });
      // flower tubs
      for (const [x, z] of [[-11.8, 30], [-2.2, 30], [-14, -8]]) { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.35, .28, .5, 10), c(PUIT), x, y + .25, z); for (let i = 0; i < 7; i++) pall(x + Math.sin(i * 2.4) * .2, y + .58 + (i % 2) * .08, z + Math.cos(i * 2.4) * .2, .1, [0xd83a6a, 0xe8c24a, 0x4a8a2a][i % 3]); K.ring(x, z, .38, y, y + .6); }
      const inim = (x, z, a, nimi, jutt, look, pose = 'seisab') => K.inimene({ x, z, y: maa(x, z), a, nimi, pose, jutt, look });
      const kala = inim(-12.6, 0, H2, 'kalamees Ants', ['lest on hommikune', 'lepasuits, mitte mingi vedelik', 'silmad on mõlemal pool üleval', 'kes ei osta, see nuusutab ka raha eest', 'vähemaga ma ei müü'], { top: 0x2a3a2a, hair: 0x9a9288, age: 61 });
      inim(-12.6, 9, H2, 'aiaema Tiiu', ['kurk oma peenrast', 'porgand on kõver, maitse sirge', 'kartulit kotiga v', 'tilli saad kauba peale'], { top: 0x6a3a5a, hair: 0xd0c8b8, age: 68, female: 1 });
      inim(-1.4, 10, -H2, 'pitsiproua Maie', ['sall läheb sõrmusest läbi', 'kuu aega kudusin', 'ära näpi rasvaste näppudega', 'kala ja sall ei käi kokku'], { top: 0xd8d0c4, hair: 0xe0e0e0, glasses: 1, age: 74, female: 1 });
      const vana = inim(-12.6, 18, H2, 'kaupmees Rein', ['see kell käib kaks korda päevas', 'antiik. eelmisest nädalast', 'osta samovar, saad loo kaasa', 'kõik on päris vana vist'], { top: 0x3a3a40, hair: 0x6a5a4a, age: 55 });
      inim(-7.4, 4, -1.9, 'ostja Helmi', ['mesi läks kalliks', 'enne oli turg suurem', 'lest või latikas, ei tea'], { top: 0x2f5a8a, hair: 0xb0b0b0, age: 70, female: 1 });
      const kass = [-10.6, -2.8], ky2 = maa(...kass); B(kass[0] - .25, ky2, kass[1] - .12, kass[0] + .2, ky2 + .22, kass[1] + .12, 0xd8842a); pall(kass[0] + .25, ky2 + .3, kass[1], .13, 0xd8842a); for (const e of [-.07, .07]) K.mesh(new T.ConeGeometry(.045, .1, 4), c(0xd8842a), kass[0] + .25, ky2 + .45, kass[1] + e); B(kass[0] - .5, ky2 + .15, kass[1] - .03, kass[0] - .25, ky2 + .2, kass[1] + .03, 0xd8842a);
      const lest = () => { const m = new T.Group(), o = World.mesh(new T.SphereGeometry(.12, 8, 6), c(0xb8742a), 0, .03, 0, m); o.scale.set(1, .25, 1.5); World.mesh(new T.BoxGeometry(.09, .025, .07), c(0x8a5220), 0, .03, .2, m); return m; };
      const t = (id, x, z, label, fn) => K.tegu({ id, x, z, y: maa(x, z), r: 1.4, label, fn });
      t('lest', -10.4, 0, 'Osta suitsulest (4 €)', () => { if (soo(K, 'lest', 'suitsulest', 4, lest, 'veel soe ja rasvane')) { const g = G(); if (!K.o.lest) { K.o.lest = 1; g.add(100, 'ostsid turult suitsulesta'); } g.hiljem(2.4, () => g.say(kala, 'luud sülita kõrvale', 2.4)); } });
      t('nuusuta', -12, -2.8, 'Nuusuta suitsutünni', () => { const g = G(), [n, s] = kord(K, 'tynn', ['oi kurat, hea lõhn', 'riided haisevad nädala', 'kulmud kõrbesid']); g.say(g.P, s, 2.4); if (n == 3) g.say(kala, 'kaant ära puutu', 2.4); });
      t('kassike', -9.8, -2.8, 'Tee kassile pai', () => { const g = G(), [n, s] = kord(K, 'kass', ['nurr', 'ta vaatab ainult kala', 'hammustas. armastusega']); g.say(g.P, s, 2.2); if (n == 1) g.add(30, 'tegid turukassile pai'); });
      t('porgand', -10.4, 9, 'Osta porgand (1 €)', () => soo(K, 'porgand', 'turu porgand', 1, () => { const m = new T.Group(); World.mesh(new T.ConeGeometry(.035, .22, 7), c(0xe8802a), 0, .05, 0, m).rotation.x = H2; return m; }, 'krõmps, muld kaasas'));
      t('mesi', -3.8, 1, 'Maitse mett', () => { const g = G(), [n, s] = kord(K, 'mesi', ['magus nagu puhkus', 'lusikas jäi suhu', 'kolmas proov, müüja köhib']); g.fx('gulp'); g.say(g.P, s, 2.4); if (n == 1) g.add(30, 'maitsesid saare mett'); });
      t('sall', -3.8, 10, 'Proovi pitssalli', () => { const g = G(), [n, s] = kord(K, 'sall', ['nagu vana daam', 'läks läbi sõrmuse. mina ei lähe', 'sobib silmadega']); g.say(g.P, s, 2.4); if (n == 1) g.add(50, 'proovisid Haapsalu salli'); });
      t('kraam', -10.4, 18, 'Sobra vanas kraamis', () => { const g = G(), [n, s] = kord(K, 'kraam', ['üks saabas. ainult vasak', 'kassett: suvehitid 1996', 'opeli tuhatoos!', 'hambaproteesid. panen tagasi']); g.fx('clank'); g.say(g.P, s, 2.4); if (n == 3) { g.say(vana, 'see pole müügiks', 2.4); g.add(60, 'leidsid opeli tuhatoosi'); } });
    }
  });
}
