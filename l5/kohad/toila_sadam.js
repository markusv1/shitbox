// Toila sadam: the small harbour at the mouth of the Pühajõgi under the cliff: plank quay and jetty, moored boats, nets and a smokehouse selling smoked fish. Frame: the middle of the yard, +x east to the river, -z to the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 158466, OZ = -4925;
  const PU = 0x8a6a46, PU2 = 0x74583a, TU = 0x4a3424, KI = 0x9a968a, VA = 0xece8dc, PN = 0xb03a2e, SI = 0x2f5a80, ME = 0x3a4448;
  const kala = (nimi, col, L) => ({ n: nimi, sook: 1, make() { const g = new T.Group(), m = new T.MeshLambertMaterial({ color: col }), b = new T.Mesh(new T.SphereGeometry(.07, 7, 5), m); b.scale.set(.8, L, .5); const s = new T.Mesh(new T.ConeGeometry(.06, .1, 4), m); s.position.y = -.07 * L - .03; s.scale.z = .3; g.add(b, s); return g; } });
  Koht({
    id: 'toila_sadam', nimi: 'Toila sadam', x: OX, z: OZ, a: 0, r: 60, kaugus: 500, takso: [158404, -4866, 1.6],
    valis(K) {
      const P = KLINT.pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(OX + x, OZ + z) - K.raam.y;
      const utle = (s, a, t = 2.4) => G().say(s, K.pick(a), t), hiljem = (s, f) => G().hiljem?.(s, f);
      const silt = (t, w, h, x, y, z, a, s) => { const m = K.silt(t, w, h, s); m.position.set(x, y, z); m.rotation.y = a; return m; };
      const D = 1.68 - K.raam.y, V = 1.22 - K.raam.y;
      const G2 = G(); if (G2) { G2.item.suitsuahven ||= kala('suitsuahven', 0xc08a30, 1.7); G2.item.suitsuangerjas ||= kala('suitsuangerjas', 0x8a5a20, 3.6); }
      K.pind(20, -30, 26, 30, D);
      K.pind(17.5, -30, 20, 30, (x, z) => { const a = maa(17.5, z); return Math.max(maa(x, z), a + (D - a) * (x - 17.5) / 2.5); });
      for (let z = -30; z < 29.9; z += 2) P.nel(PU2, [17.5, maa(17.5, z) + .02, z + 1.96], [20, D, z + 1.96], [20, D, z], [17.5, maa(17.5, z) + .02, z]);
      for (let z = -30; z < 29.9; z += 1) P.kast(z % 2 ? PU : PU2, 20, D - .12, z, 26, D, z + .96);
      for (let z = -30; z < 29.9; z += 5) { P.kast(KI, 25.6, V - 2, z, 26.05, D - .12, z + 4.9); P.toru(TU, 26.15, V - 1.5, z + .2, .17, .17, D - V + 1.75, 6); P.toru(ME, 25.4, D, z + 2.6, .13, .1, .34, 7); P.toru(ME, 25.4, D + .34, z + 2.6, .17, .17, .09, 7); K.ring(25.4, z + 2.6, .17, D - 1, D + .5); }
      K.takista(26.05, D - 2, -30, 26.3, D + 1.1, 8.8); K.takista(26.05, D - 2, 11.2, 26.3, D + 1.1, 30);
      K.pind(25.9, 8.8, 40, 11.2, D);
      for (let x = 26; x < 39.9; x += 1) P.kast(x % 2 ? PU : PU2, x, D - .12, 8.8, x + .96, D, 11.2);
      for (let x = 28; x <= 40; x += 4) for (const z of [8.9, 11.1]) P.toru(TU, x - .15, V - 1.5, z, .14, .14, D - V + 1.6, 6);
      K.takista(26.3, D - 2, 8.6, 40, D + 1.1, 8.8); K.takista(26.3, D - 2, 11.2, 40, D + 1.1, 11.4); K.takista(40, D - 2, 8.6, 40.2, D + 1.1, 11.4);
      P.toru(VA, 39.4, D, 10.6, .28, .22, 2.2, 8); P.toru(PN, 39.4, D + 2.2, 10.6, .34, .34, .5, 8); P.toru(0xffe8a0, 39.4, D + 2.7, 10.6, .2, .2, .3, 8); P.toru(PN, 39.4, D + 3, 10.6, .36, 0, .35, 8); K.ring(39.4, 10.6, .3, D - 1, D + 3);
      const paat = (x, z, a, col, L = 5, mast = 0) => {
        const c = Math.cos(a), s = Math.sin(a), q = (u, v, y) => [x + u * c + v * s, V + y, z - u * s + v * c], W = L * .2, pts = [[-W, -L / 2], [W, -L / 2], [W * 1.05, L * .12], [0, L / 2], [-W * 1.05, L * .12]];
        for (let i = 0; i < 5; i++) { const [u0, v0] = pts[i], [u1, v1] = pts[(i + 1) % 5]; P.nel(col, q(u0 * .6, v0 * .9, -.15), q(u1 * .6, v1 * .9, -.15), q(u1, v1, .55), q(u0, v0, .55)); P.nel(VA, q(u0, v0, .55), q(u1, v1, .55), q(u1, v1, .66), q(u0, v0, .66)); P.nel(VA, q(u1, v1, .66), q(u1 * .82, v1 * .9, .66), q(u0 * .82, v0 * .9, .66), q(u0, v0, .66)); P.nel(0x8a7a60, q(u0 * .82, v0 * .9, .66), q(u1 * .82, v1 * .9, .66), q(u1 * .7, v1 * .85, .3), q(u0 * .7, v0 * .85, .3)); P.kolm(PU, q(0, 0, .3), q(u0 * .7, v0 * .85, .3), q(u1 * .7, v1 * .85, .3)); }
        for (const v of [-L * .28, 0]) P.nel(PU2, q(-W * .9, v + .15, .58), q(W * .9, v + .15, .58), q(W * .9, v - .15, .58), q(-W * .9, v - .15, .58));
        if (mast) { P.latt(VA, q(0, .5, .3), q(0, .5, 4.6), .05); P.kolm(0xf4f0e4, q(0, .45, 4.4), q(0, .45, 1.3), q(0, -1.6, 1.3)); P.kolm(0xf4f0e4, q(0, .45, 4.4), q(0, -1.6, 1.3), q(0, .45, 1.3)); }
      };
      paat(28.4, -22, 0, SI, 5.5, 1); paat(28.4, -9, .05, PN, 4.5); paat(28.2, 0, -.06, VA, 4.8); paat(31, 7.2, H2, 0x3a7a5a, 4.4); paat(34.5, 13, H2 + .1, SI, 5, 1); paat(28.4, 21, 0, PN, 5.2);
      K.tegu({ id: 'paat', x: 31.6, z: 9.3, y: D, r: 1.4, label: 'Vaata paati', fn: () => utle(G().P, ['paadil nimi: Mall', 'auk on teibiga kinni', 'mootor kadunud, aerud ka']) });
      const sx = 2, sz = 2, y = maa(sx, sz);
      P.kast(PU2, sx - 3, y - .3, sz - 3, sx + 3, y + 2.7, sz - 2.75); P.kast(PU, sx - 3, y - .3, sz - 3, sx - 2.75, y + 2.7, sz); P.kast(PU, sx + 2.75, y - .3, sz - 3, sx + 3, y + 2.7, sz);
      for (let x = -2.8; x < 3; x += .7) P.kast(TU, sx + x, y, sz - 2.76, sx + x + .05, y + 2.7, sz - 2.72);
      P.nel(0x3a3430, [sx - 3.4, y + 2.45, sz + 1.2], [sx + 3.4, y + 2.45, sz + 1.2], [sx + 3.4, y + 3.5, sz - 3.2], [sx - 3.4, y + 3.5, sz - 3.2]); P.nel(PU2, [sx + 3.4, y + 2.4, sz + 1.2], [sx - 3.4, y + 2.4, sz + 1.2], [sx - 3.4, y + 3.45, sz - 3.2], [sx + 3.4, y + 3.45, sz - 3.2]);
      for (const x of [-3.1, 3.1]) P.latt(TU, [sx + x, y - .3, sz + 1], [sx + x, y + 2.5, sz + 1], .09);
      K.takista(sx - 3, y - 1, sz - 3, sx + 3, y + 2.7, sz - 2.75); K.takista(sx - 3, y - 1, sz - 3, sx - 2.75, y + 2.7, sz); K.takista(sx + 2.75, y - 1, sz - 3, sx + 3, y + 2.7, sz);
      for (const x of [-3.1, 3.1]) K.ring(sx + x, sz + 1, .12, y - 1, y + 2.5);
      P.kast(PU, sx - 1.6, y, sz + .5, sx + 1.6, y + .95, sz + 1); P.kast(VA, sx - 1.7, y + .95, sz + .42, sx + 1.7, y + 1.02, sz + 1.08); K.takista(sx - 1.7, y - 1, sz + .42, sx + 1.7, y + 1.02, sz + 1.08);
      for (let i = 0; i < 6; i++) { P.toru(0xc08a30, sx - 1.3 + i * .32, y + 1.02, sz + .75, .07, .05, .09, 5); }
      P.latt(TU, [sx - 2.6, y + 2.15, sz - .6], [sx + 2.6, y + 2.15, sz - .6], .03);
      for (let i = 0; i < 14; i++) { const x = sx - 2.4 + i * .37, c = i % 4 ? 0xc08a30 : 0x8a5a20; P.toru(c, x, y + 1.78, sz - .6, .02, .07, .18, 5); P.toru(c, x, y + 1.96, sz - .6, .07, .015, .18, 5); }
      silt('SUITSUKALA', 3.4, .6, sx, y + 2.85, sz + 1.24, 0, { bg: '#4a2a14', fg: '#f4dca0' });
      const ax = 7, az = 0, ay = maa(ax, az);
      P.toru(0x2a2624, ax, ay - .1, az, .55, .55, 1.5, 10); P.toru(0x5a4a3a, ax, ay + 1.4, az, .62, .1, .3, 10); P.toru(0x2a2624, ax + .2, ay + 1.5, az, .09, .09, 1, 6); P.kast(0xff7a20, ax - .2, ay + .1, az + .54, ax + .2, ay + .35, az + .57); K.ring(ax, az, .6, ay - 1, ay + 1.6);
      const suits = K.mat(0xc8c8c8, { transparent: true, opacity: .45, emissive: 0x303030 }), puhv = [0, 1, 2, 3, 4].map(i => K.lahti(K.mesh(new T.SphereGeometry(.2, 6, 4), suits, ax + .2, ay + 2.6, az)));
      K.tick((dt, t) => puhv.forEach((m, i) => { const q = (t * .25 + i / 5) % 1; m.position.set(ax + .2 + q * q * 1.6, ay + 2.6 + q * 2.4, az + Math.sin(t + i) * .15 * q); m.scale.setScalar(.5 + q * 2); }));
      const ats = K.inimene({ x: sx + .3, z: sz - .2, y, a: 0, nimi: 'suitsumeister Ats', pose: 'seisab', jutt: ['lepp annab värvi', 'hommikul ujus alles', 'kass ei saa, küsib iga päev', 'sõrmed lakud pärast ise', 'torm tuleb, räim peidab'], look: { top: 0x3a4a5a, hair: 0x8a8278, age: 61 } });
      const ost = (k, hind, nimi) => () => { const g = G(); if (!g.maksa(hind)) return g.say(ats, 'kala ei anta võlgu', 2.4); g.fx?.('cash'); g.take(k); g.say(ats, K.pick(['ettevaatust, luud', 'soe veel', 'paber tuleb kaasa']), 2.4); o.kalu = (o.kalu || 0) + 1; if (o.kalu == 1) g.add(40, 'ostsid ' + nimi); };
      K.tegu({ id: 'ahven', x: sx - .9, z: sz + 1.8, y, r: 1.2, label: 'Osta suitsuahven, 4 €', fn: ost('suitsuahven', 4, 'suitsuahvena') });
      K.tegu({ id: 'angerjas', x: sx + 1.1, z: sz + 1.8, y, r: 1.2, label: 'Osta angerjas, 9 €', fn: ost('suitsuangerjas', 9, 'angerja') });
      K.tegu({ id: 'piilu', x: ax, z: az + 1.3, y: ay, r: 1.2, label: 'Piilu suitsuahju', fn: () => { const g = G(); utle(g.P, ['köhh köhh', 'silmad jooksevad', 'lõhn on kõhu vastu']); g.say(ats, 'kaas kinni', 2); } });
      for (const [x, z] of [[-6, 7], [-1, 9]]) { const h = maa(x, z); K.asi('laud', x, z, 0, { y: h }); for (const s of [-1, 1]) { K.asi('pink', x, z + s * .85, s > 0 ? PI : 0, { y: h }); K.iste(x, z + s * .8, s > 0 ? PI : 0, { h: .45, y: h }); } }
      for (const x of [10, 12.6, 15.2]) { const h = maa(x, -14); P.latt(TU, [x, h - .3, -14], [x, h + 2.1, -14], .07); K.ring(x, -14, .1, h - 1, h + 2); }
      { const h = maa(12.6, -14); for (let i = 0; i <= 5; i++) P.latt(0x3a5a4a, [10, h + .5 + i * .3, -14], [15.2, h + .5 + i * .3 - (i % 2) * .08, -14], .012); for (let x = 10; x <= 15.3; x += .4) P.latt(0x3a5a4a, [x, h + .5, -14], [x + .15, h + 2, -14], .012); for (let x = 10.3; x < 15; x += .9) P.toru(0xe06030, x, h + 1.95, -14, .09, .09, .14, 6); K.takista(10, h - 1, -14.1, 15.2, h + 2, -13.9); }
      for (const [x, z, n] of [[21, -18, 2], [21.2, -17, 1], [21, 17, 3], [9, 4, 1]]) { const h = x >= 20 ? D : maa(x, z); for (let i = 0; i < n; i++) P.kast(i % 2 ? SI : 0x3a7a8a, x - .35, h + i * .3, z - .25, x + .35, h + .27 + i * .3, z + .25); K.takista(x - .35, h - 1, z - .25, x + .35, h + n * .3, z + .25); }
      for (const [x, z] of [[21, 3], [21.6, 3.7], [6, -2.5]]) { const h = x >= 20 ? D : maa(x, z); P.toru(PU2, x, h, z, .32, .32, .85, 9); P.toru(ME, x, h + .2, z, .34, .34, .07, 9); K.ring(x, z, .34, h - 1, h + .85); }
      { const x = -10, z = -6, h = maa(x, z); for (const d of [-1.6, 1.6]) P.latt(TU, [x, h - .3, z + d], [x, h + 2.6, z + d], .08); P.kast(SI, x - .06, h + 1.7, z - 1.8, x + .06, h + 2.65, z + 1.8); silt('TOILA SADAM', 3.4, .75, x - .08, h + 2.18, z, -H2, { bg: '#2f5a80', fg: '#f4f0e4' }); silt('TOILA SADAM', 3.4, .75, x + .08, h + 2.18, z, H2, { bg: '#2f5a80', fg: '#f4f0e4' }); K.takista(x - .1, h - 1, z - 1.7, x + .1, h + .6, z - 1.5); }
      const mees = K.inimene({ x: 37.6, z: 9.6, y: D, a: H2, nimi: 'kapten Valdur', pose: 'seisab', jutt: ['meri on rahulik, naine mitte', 'lest ei hammusta täna', 'paat on suurem kui paistab', 'Soome on seal, usu'], look: { top: 0xc8a02a, hair: 0xd8d8d0, age: 70 } });
      K.tegu({ id: 'ong', x: 36, z: 10.4, y: D, r: 1.6, label: 'Viska õng vette', fn: () => { const g = G(); if (o.ongib) return; o.ongib = 1; g.say(g.P, 'näkka nüüd', 1.8); hiljem(3, () => { o.ongib = 0; const s = K.pick(['saabas', 'särg. lasid lahti', 'vetikas', 'tühi konks', 'LÕHE. kukkus tagasi']); g.say(g.P, s, 2.4); if (!o.puutud) { o.puutud = 1; g.add(30, 'käisid Toilas kalal'); } }); } });
      K.tegu({ id: 'majakas', x: 38.6, z: 9.6, y: D, r: 1.3, label: 'Vaata merd', fn: () => utle(mees, ['seal lõpeb jõgi', 'näed laeva v', 'udu tuleb kella kuueks']) });
      K.tegu({ id: 'kajakas', x: 23, z: -5, y: D, r: 2.2, label: 'Toida kajakat', fn: () => { const g = G(); g.say(g.P, K.pick(['võta, aga ära röögi', 'see oli mu sõrm', 'nüüd tuli neid kakskümmend']), 2.4); hiljem(.8, () => g.toast('KIIIA KIIIA')); } });
      for (const [x, z] of [[21, -5], [21, 24]]) { K.asi('pink', x, z, H2, { y: D }); K.iste(x + .05, z, H2, { h: .45, y: D }); }
      { const gull = (x, y, z) => { P.toru(VA, x, y + .12, z, .05, .12, .14, 6); P.toru(VA, x, y + .26, z, .12, 0, .1, 6); P.kast(VA, x - .05, y + .3, z, x + .05, y + .42, z + .12); P.kast(0xe0a030, x - .02, y + .34, z + .12, x + .02, y + .37, z + .2); P.latt(0xe0a030, [x, y, z], [x, y + .14, z], .012); }; gull(26.15, D + .25, -14.8); gull(26.15, D + .25, 5.2); gull(34, D, 8.9); }
      P.lopp();
    }
  });
}
