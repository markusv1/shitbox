// Rebala: the little heritage museum by the Narva road (pale old house, red roof) and behind it the stone cist graves of Jõelähtme: rings of limestone, quiet. Frame: the middle of the house, +z its door (north), the graves towards -x.
{
  const T = THREE, PI = Math.PI, W2 = 9.6, D = 5.15, VA = 0xe6dcc4, KV = 0x9a968a, PU = 0x6a4a30, KAT = 0x93392c, TU = 0x2c2a28;
  // the rings: x, z, radius
  const R = [[-28, -6, 3.2], [-35.5, -2.5, 3.6], [-30, 3, 2.7], [-43, -7, 2.9], [-43.5, 2.5, 3.3], [-36, 7.5, 2.5], [-50, -2, 3.4], [-37, -11, 2.4], [-50.5, 8, 2.6], [-27, 10, 2.2], [-57, -8.5, 2.8]];
  const maja = (K, lahe) => {
    const M = c => K.mat(c);
    K.box(-W2, -.4, -D, W2, 3.3, D, M(VA));
    for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(2 * W2 + .5, .14, 6.3), M(KAT), 0, 4.35, s * 2.65).rotation.x = s * .42;
    for (const x of [-W2 + .05, W2 - .05]) K.mesh(new T.CylinderGeometry(1, 1, .1, 3).rotateZ(PI / 2).rotateX(-PI / 2).scale(1, 2.3 / 1.5, D / .866), M(VA), x, 3.3 + 2.3 / 3, 0);
    for (const x of [-4.5, 4.5]) K.box(x - .35, 4.4, -.3, x + .35, 6, .3, M(0x8a5a48), false);
    if (!lahe) return;
    K.box(-W2 - .06, -.4, -D - .06, W2 + .06, .5, D + .06, M(KV), false);
    for (const s of [-1, 1]) for (const x of [-7.5, -4.8, -2.1, 2.1, 4.8, 7.5]) { K.box(x - .6, 1, s * D - .08, x + .6, 2.55, s * D + .08, M(0xf4f0e6), false); K.box(x - .48, 1.1, s * D - .1, x + .48, 2.45, s * D + .1, M(0x3a4650), false); K.box(x - .04, 1.1, s * D - .12, x + .04, 2.45, s * D + .12, M(0xf4f0e6), false); }
  };
  Koht({
    id: 'rebala_muuseum', nimi: 'Rebala muuseum', x: 22345.4, z: -1700.3, a: 2.845, r: 70, kaugus: 250, etak: [554073], takso: [22370, -1725, -1.85],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      maja(K, 1);
      K.box(-.8, 0, D - .05, .8, 2.45, D + .07, M(PU), false); K.box(-1.4, -.3, D, 1.4, .08, D + 1.4, M(KV), false); K.box(-1.3, 2.6, D, 1.3, 2.75, D + .8, M(KAT), false);
      K.uks(0, D, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.8 });
      { const s = K.silt('REBALA MUUSEUM', 3, .5, { bg: '#f0e6cc', fg: '#4a2a18' }); s.position.set(0, 3.02, D + .09); K.g.add(s); K.lahti(s); }
      // the path to the graves
      for (let x = -12; x >= -24; x -= 1.7) { const z = D + 2.5 + (x + 12) * .5; K.kastR(x, z, 1.1, .8, 1, maa(x, z) - .3, maa(x, z) + .05, M(0xb4ac96), false); }
      // the graves: a low round wall of flat stones, a stone cist of four slabs in the middle
      let s = 7; const juh = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (const [cx, cz, r] of R) {
        const n = Math.round(r * 6.5);
        for (let i = 0; i < n; i++) { const a = i / n * PI * 2, x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r, y = maa(x, z), h = .28 + juh() * .2; K.kastR(x, z, a + juh() * .2 - .1, PI * r / n * .96, .2 + juh() * .1, y - .3, y + h, M([0xb0ac9e, 0x98958a, 0xc0bbaa][i % 3]), false);
          if (i % 2 == 0) K.kastR(x * .985 + cx * .015, z * .985 + cz * .015, a + juh() * .3 - .15, PI * r / n * .7, .18, y + h - .02, y + h + .13 + juh() * .1, M(0xa8a496), false); }
        const y = maa(cx, cz), k = juh() * PI, at = (u, v) => [cx + u * Math.cos(k) + v * Math.sin(k), cz - u * Math.sin(k) + v * Math.cos(k)];
        for (const [u, v, hw, hd] of [[-.45, 0, .08, 1], [.45, 0, .08, 1], [0, -1.05, .5, .08], [0, 1.05, .5, .08]]) K.kastR(...at(u, v), k, hw, hd, y - .2, y + .45, M(0x8a877c), false);
        K.kastR(...at(0, 0), k, .38, .98, y - .2, y + .05, M(0x5a5448), false);
        for (let i = 0; i < 5; i++) { const a = juh() * 6.3, d = 1.3 + juh() * (r - 1.8); K.kastR(cx + Math.sin(a) * d, cz + Math.cos(a) * d, a, .2, .16, y - .1, y + .12, M(0xaaa698), false); }
        K.ring(cx, cz, r + .2, y - 1, y + 1.4);
      }
      { const x = -23, z = -1, y = maa(x, z); for (const d of [-.9, .9]) K.box(x - .05, y - .2, z + d - .05, x + .05, y + 1.1, z + d + .05, M(TU)); const q = K.silt('KIVIKIRSTKALMED', 2.4, .5, { bg: '#e8e4d8', fg: '#2c2a28' }); q.position.set(x + .07, y + 1.2, z); q.rotation.y = PI / 2; K.g.add(q); K.lahti(q);
        K.tegu({ id: 'silt', x: x + 1, z, y, r: 1.5, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, ['umbes kolm tuhat aastat vana', 'kirst kivist, ring ümber', 'leiti tee ehitusel, tõsteti siia'][(o.silt = (o.silt || 0) + 1) % 3], 3.2); if (!o.loetud) { o.loetud = 1; g.add(40, 'lugesid kalmete silti'); } } }); }
      K.tegu({ id: 'vaikus', x: -33, z: 1, y: maa(-33, 1), r: 2.2, label: 'Seisa vaikselt', fn: () => { const g = G(); g.say(g.P, '...', 3.5); if (g.S) g.S.stress = Math.max(0, (g.S.stress || 0) - 8); if (!o.vaikus) { o.vaikus = 1; g.add(60, 'seisid vaikselt kalmete juures'); } } });
    },
    kauge(K) { maja(K, 0); },
    sees: {
      saal: { h: 3.2, valgus: { taevas: 0xfff4e0, maa: 0x7a6a56 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), SE = M(0xe4dccc), H = 3.2, x1 = W2 - .35, z1 = D - .35;
        K.pind(-x1, -z1, x1, z1, 0); K.box(-x1, -.1, -z1, x1, 0, z1, M(0x8a6a48), false); K.box(-x1, H, -z1, x1, H + .1, z1, M(0xf0ece0), false);
        K.box(-x1 - .2, 0, -z1 - .2, x1 + .2, H, -z1, SE); K.box(-x1 - .2, 0, z1, x1 + .2, H, z1 + .2, SE); K.box(-x1 - .2, 0, -z1, -x1, H, z1, SE); K.box(x1, 0, -z1, x1 + .2, H, z1, SE);
        K.box(-.7, 0, z1 - .06, .7, 2.35, z1, M(PU), false); K.uks(0, z1 - .1, PI, { to: null, label: 'Mine välja', w: 1.6 });
        for (const x of [-6, -3, 3, 6]) { K.box(x - .6, 1, -z1, x + .6, 2.4, -z1 + .04, K.mat(0xbcd8e8, { emissive: 0x40545c }), false); }
        const at = (id, x, z, label, fn) => K.tegu({ id, x, z, r: 1.3, label, fn });
        const vitriin = (x, z, sisu) => { K.box(x - .7, 0, z - .4, x + .7, .85, z + .4, M(PU)); K.box(x - .66, .85, z - .36, x + .66, .9, z + .36, M(0x3a2a22), false); sisu(); for (const dx of [-.69, .66]) for (const dz of [-.39, .36]) K.box(x + dx, .85, z + dz, x + dx + .03, 1.35, z + dz + .03, M(0xc8ced2), false); K.box(x - .7, 1.33, z - .4, x + .7, 1.36, z - .36, M(0xc8ced2), false); K.box(x - .7, 1.33, z + .36, x + .7, 1.36, z + .4, M(0xc8ced2), false); };
        // pots
        vitriin(-6, -3.6, () => { for (const [dx, s] of [[-.35, 1], [.1, .7], [.45, .85]]) { K.mesh(new T.SphereGeometry(.16 * s, 10, 6).scale(1, .85, 1), M(0x9a5a38), -6 + dx, .9 + .13 * s, -3.6); K.mesh(new T.CylinderGeometry(.09 * s, .07 * s, .1 * s, 8), M(0x8a4a30), -6 + dx, .9 + .28 * s, -3.6); } });
        at('potid', -6, -2.6, 'Uuri savipotte', () => { const g = G(); g.say(g.P, K.pick(['vana pott. kaas kadunud', 'selle sees keedeti putru', 'mu kapis on vanemaid']), 2.4); if (!o.pott) { o.pott = 1; g.add(30, 'uurisid savipotte'); } });
        // bronze and amber
        vitriin(-3, -3.6, () => { K.mesh(new T.TorusGeometry(.15, .025, 6, 14).rotateX(PI / 2), M(0xb08a3a), -3.35, .93, -3.6); K.kastR(-2.95, -3.6, .5, .04, .25, .9, .94, M(0x6a8a6a), false); for (let i = 0; i < 7; i++) K.mesh(new T.SphereGeometry(.035, 6, 4), K.mat(0xe89a20, { emissive: 0x402000 }), -2.6 + Math.sin(i * .9) * .14, .93, -3.6 + Math.cos(i * .9) * .14); });
        at('pronks', -3, -2.6, 'Vaata pronksi', () => { const g = G(); g.say(g.P, K.pick(['käevõru. ei mahu', 'merevaik. vana vaik', 'pronksist habemenuga. peen']), 2.4); });
        // the model of a grave
        { K.box(2.2, 0, -4.3, 4.2, .8, -2.6, M(PU)); K.box(2.25, .8, -4.25, 4.15, .84, -2.65, M(0x5a7a3a), false); for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; K.kastR(3.2 + Math.sin(a) * .65, -3.45 + Math.cos(a) * .65, a, .09, .05, .84, .93, M(0xb0ac9e), false); } for (const d of [-.09, .09]) K.box(3.2 + d - .02, .84, -3.65, 3.2 + d + .02, .94, -3.25, M(0x8a877c), false); }
        at('makett', 3.2, -1.9, 'Vaata maketti', () => { const g = G(); g.say(g.P, 'kivid ringis, kirst keskel', 2.8); });
        // the grinding stone
        { K.box(6, 0, -3.9, 7.4, .45, -2.9, M(PU)); K.mesh(new T.SphereGeometry(.45, 10, 6).scale(1.3, .35, .9), M(0x8d8a82), 6.7, .58, -3.4); K.mesh(new T.SphereGeometry(.16, 8, 6), M(0x6a675e), 6.55, .82, -3.4); }
        at('jahvata', 6.7, -2.2, 'Jahvata vilja', () => { const g = G(), n = o.jahu = (o.jahu || 0) + 1; K.G?.varu?.helid?.mangi('sammud', g.P?.p?.x, g.P?.p?.z, .8); g.say(g.P, ['krõks. krõks', 'käed juba valutavad', 'terve näputäis jahu', 'pronksiaeg oli raske'][(n - 1) % 4], 2.2); if (n == 4) g.add(70, 'jahvatasid näputäie jahu'); });
        // an old loom weight corner, a bench, the lady at the desk
        K.box(-x1 + .3, 0, -.6, -x1 + .9, .45, 1.6, M(PU)); K.iste(-x1 + .6, .5, PI / 2, { h: .48 });
        { K.box(4.6, 0, 1.3, 7.2, 1, 2, M(PU)); K.box(4.6, 1, 1.25, 7.2, 1.06, 2.05, M(0x3a2a22), false); K.box(5, 1.06, 1.5, 5.5, 1.12, 1.85, M(0xf4eede), false); K.mesh(new T.CylinderGeometry(.14, .14, .3, 10), M(0xc8ced2), 6.6, 1.21, 1.65); }
        const tadi = K.inimene({ x: 5.9, z: 2.7, a: PI, nimi: 'giid Tiina', pose: 'seisab', jutt: ['kalmed on õues, palun vaikselt', 'tee ääres elame, ajalugu ka', 'ärge vitriini peale hingake', 'kivi on meil kõige uuem asi', 'kohvi on. pronksi ei müü'], look: { top: 0x7a3a5a, hair: 0x8a6a4a, glasses: 1, age: 55, female: 1 } });
        at('kohv', 6.6, .6, 'Joo muuseumi kohvi (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(tadi, 'üks euro. ka ajaloolastele', 2.4); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); g.say(g.P, 'lahustuv. aus', 2.2); });
        { const q = K.silt('3000 AASTAT TAGASI', 3, .5, { bg: '#4a2a18', fg: '#f0e6cc' }); q.position.set(0, 2.7, -z1 + .06); K.g.add(q); K.lahti(q); }
        K.valgus(-4, 2.8, -1, 0xfff0d4, 6, 9); K.valgus(4, 2.8, -1, 0xfff0d4, 6, 9);
      } }
    }, tapp: []
  });
}
