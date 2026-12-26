// Kernu mõis: the long white classicist manor by the lake, a portico of four columns with a pediment towards the water and a round column porch at the back; lunch in the dining hall and a kitchen. Frame: the middle of the house, +z to the lake, +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xf1ede0, VA = 0xffffff, KOLL = 0xd9b66a, KAT = 0x6a7268, TU = 0x54301c;
  const abi = K => { const M = c => K.mat(c); return { M, kast: (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), tahk: (c, ...p) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i + 1 < p.length; i++) v.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(v.length / 3 * 2, 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(c, { side: 2 })); } }; };
  Koht({
    id: 'kernu_x', nimi: 'Kernu mõis', x: -13841, z: 30310, a: 1.35, r: 40, kaugus: 400, etak: [37884], takso: [-13825, 30345, -2.9],
    valis(K) {
      const G = () => K.G, o = K.o, { M, kast, tahk } = abi(K), H = 8.4;
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      const plokk = (x0, z0, x1, z1, h) => { kast(x0, -1.6, z0, x1, h, z1, SEIN, true); kast(x0 - .12, -1.6, z0 - .12, x1 + .12, .8, z1 + .12, 0xa8a090); kast(x0 - .2, h - .35, z0 - .2, x1 + .2, h, z1 + .2, VA); };
      const kelp = (x0, z0, x1, z1, e, r) => { const zm = (z0 + z1) / 2, d = (z1 - z0) / 2, A = [x0 - .4, e, z1 + .4], B = [x1 + .4, e, z1 + .4], C = [x1 + .4, e, z0 - .4], D = [x0 - .4, e, z0 - .4], p = [x0 + d * .9, r, zm], q = [x1 - d * .9, r, zm]; tahk(KAT, A, B, q, p); tahk(KAT, B, C, q); tahk(KAT, C, D, p, q); tahk(KAT, D, A, p); };
      plokk(-29.3, -7.4, 24, 8.55, H); kelp(-29.3, -7.4, 24, 8.55, H, 11.6);
      plokk(24, -6.6, 31.8, 5.1, 6.4); kelp(24, -6.6, 31.8, 5.1, 6.4, 8.8); plokk(-33, -6.3, -29.3, 1.8, 6.4); kelp(-33, -6.3, -29.3, 1.8, 6.4, 8.2);
      for (const x of [-22, -2, 14]) { kast(x - .45, 10, -.2, x + .45, 12.6, 1, SEIN); kast(x - .55, 12.6, -.3, x + .55, 12.8, 1.1, KAT); }
      // windows: tall below, smaller above
      const aken = (x, y, z, s, h) => { kast(x - .72, y - .14, z - .05, x + .72, y + h + .14, z + .05, VA); kast(x - .58, y, z + s * .04 - .03, x + .58, y + h, z + s * .04 + .03, 0x2c3a46); kast(x - .035, y, z + s * .08 - .02, x + .035, y + h, z + s * .08 + .02, VA); kast(x - .58, y + h * .66, z + s * .08 - .02, x + .58, y + h * .66 + .06, z + s * .08 + .02, VA); kast(x - .8, y + h + .14, z - .1, x + .8, y + h + .28, z + .1, VA); };
      for (const x of [-27, -23.5, -20, -16.6, -3.4, .2, 3.8, 7.4, 11, 14.6, 18.2, 21.8]) { aken(x, 1.4, 8.55, 1, 2.5); aken(x, 5.4, 8.55, 1, 1.7); }
      for (const x of [26.4, 29.4]) { aken(x, 1.4, 5.1, 1, 2.2); aken(x, 1.4, -6.6, -1, 2.2); }
      for (const x of [-27, -23.5, -20, -16.6, -3.4, .2, 3.8, 7.4, 11, 14.6, 18.2, 21.8]) { aken(x, 1.4, -7.4, -1, 2.5); aken(x, 5.4, -7.4, -1, 1.7); }
      // the front portico: a yellow field behind, four columns, the pediment
      const PX = -10, PZ = 10.7; kast(PX - 5.4, .8, 8.55, PX + 5.4, H - .35, 8.6, KOLL);
      const sammas = (x, z, y0, y1, r) => { K.mesh(K.cyl(r * .85, r, y1 - y0, 12), M(VA), x, (y0 + y1) / 2, z); for (const y of [y0 + .12, y1 - .12]) kast(x - r * 1.35, y - .12, z - r * 1.35, x + r * 1.35, y + .12, z + r * 1.35, VA); K.ring(x, z, r, y0 - 1, y1); };
      const Q = maa(PX, 10) + .3;
      for (const dx of [-4.6, -1.7, 1.7, 4.6]) sammas(PX + dx, PZ, Q, H - .8, .38);
      kast(PX - 5.4, Q - 1.2, 8.55, PX + 5.4, Q, 11.3, 0xb8b0a0); K.pind(PX - 5.4, 8.55, PX + 5.4, 11.3, Q); kast(PX - 3, Q - 1.2, 11.3, PX + 3, Q - .16, 11.8, 0xa8a090); K.pind(PX - 3, 11.3, PX + 3, 12, (x, z) => Math.max(maa(x, z), Q - .16));
      kast(PX - 5.3, H - .8, 8.55, PX + 5.3, H, 11.2, VA);
      tahk(VA, [PX - 5.5, H, 11.25], [PX + 5.5, H, 11.25], [PX, 11, 11.25]); tahk(SEIN, [PX - 4.4, H + .22, 11.27], [PX + 4.4, H + .22, 11.27], [PX, 10.55, 11.27]); tahk(KAT, [PX - 5.5, H, 11.25], [PX, 11, 11.25], [PX, 11, 3], [PX - 5.5, H, 8]); tahk(KAT, [PX, 11, 11.25], [PX + 5.5, H, 11.25], [PX + 5.5, H, 8], [PX, 11, 3]);
      K.mesh(new T.CircleGeometry(.55, 16), M(KOLL), PX, 9.1, 11.29);
      for (const dx of [-3.1, 3.1]) { aken(PX + dx, Q + 1.1, 8.62, 1, 2.3); aken(PX + dx, 5.4, 8.62, 1, 1.7); } aken(PX, 5.4, 8.62, 1, 1.7);
      kast(PX - 1.05, Q, 8.6, PX + 1.05, Q + 3.1, 8.66, VA); kast(PX - .85, Q, 8.63, PX + .85, Q + 2.9, 8.7, TU); kast(PX - .02, Q, 8.7, PX + .02, Q + 2.9, 8.72, 0x1a0e08);
      K.uks(PX, 8.7, 0, { to: 'soogisaal', label: 'Astu mõisa', y: Q });
      // the round porch at the back
      const Qb = maa(PX, -10) + .2; for (const dx of [-3.4, -1.3, 1.3, 3.4]) sammas(PX + dx, -10.2 + Math.abs(dx) * .5, Qb, 4.4, .32);
      const RB = [[PX - 4.3, -7.4], [PX - 3, -9.8], [PX - 1.2, -11], [PX + 1.2, -11], [PX + 3, -9.8], [PX + 4.3, -7.4]];
      tahk(VA, ...RB.map(([x, z]) => [x, 4.4, z])); for (let i = 0; i < 5; i++) { const [a, b] = RB[i], [c, d] = RB[i + 1]; tahk(VA, [a, 4.4, b], [c, 4.4, d], [c, 5, d], [a, 5, b]); tahk(KAT, [a, 5, b], [c, 5, d], [PX, 6.2, -7.45]); }
      for (let x = PX - 4; x <= PX + 4; x += 2) aken(x, 5.6, -7.45, -1, 1.6); aken(PX - 2.4, 1.4, -7.45, -1, 2.4); aken(PX + 2.4, 1.4, -7.45, -1, 2.4); aken(PX, 1.4, -7.45, -1, 2.4);
      K.tegu({ id: 'jarv', x: PX + 3.6, z: 10.2, y: Q, r: 1.3, label: 'Vaata järve', fn: () => { const g = G(); g.say(g.P, K.pick(['järv on inimese kaevatud', 'pardid teevad lõunat', 'siin võiks olla parun']), 2.4); if (!o.jarv) { o.jarv = 1; g.add(30, 'vaatasid mõisajärve'); } } });
    },
    sees: {
      soogisaal: { valgus: { taevas: 0xfff0d8, maa: 0x7a6048, jou: .9 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast } = abi(K), Z0 = -6.5, Z1 = 8.2;
        K.pind(-17, Z0, -3, Z1, 0);
        kast(-17.2, -.1, Z0 - .2, -2.8, 0, Z1 + .2, 0x9a6a40); kast(-17.2, 4.6, Z0 - .2, -2.8, 4.7, Z1 + .2, 0xfaf6ec);
        const V = 0xe8d49a; kast(-17.3, 0, Z0 - .3, -2.7, 4.6, Z0, V, true); kast(-17.3, 0, Z1, -2.7, 4.6, Z1 + .3, V, true); kast(-17.3, 0, Z0, -17, 4.6, Z1, V, true); kast(-3, 0, Z0, -2.7, 4.6, Z1, V, true);
        for (const x of [-14.5, -5.5]) { kast(x - .8, .9, Z1 - .04, x + .8, 3.6, Z1, 0xcfe4f2); for (const q of [-.8, 0, .76]) kast(x + q, .9, Z1 - .07, x + q + .05, 3.6, Z1 - .04, VA); for (const q of [-1, .8]) kast(x + q, .3, Z1 - .2, x + q + .25, 3.9, Z1 - .05, 0x8a2a34); }
        kast(-11.1, 0, Z1 - .05, -8.9, 2.9, Z1, TU); K.uks(-10, Z1, PI, { to: null, label: 'Mine välja' });
        kast(-17, 0, -.7, -16.95, 2.6, .7, TU); K.uks(-17, 0, H2, { to: 'kook', label: 'Piilu kööki' });
        for (const x of [-13.5, -6.5]) { K.valgus(x, 3.6, 1, 0xffe0a8, 9, 10); K.mesh(new T.SphereGeometry(.25, 10, 8), K.mat(0xfff0c0, { emissive: 0xffd070 }), x, 3.8, 1); kast(x - .02, 4, .98, x + .02, 4.6, 1.02, 0x8a7a4a); }
        for (const [x, z] of [[-13.5, 2.8], [-6.5, 2.8], [-13.5, -2.4], [-6.5, -2.4]]) { K.mesh(K.cyl(.75, .75, .06, 18), M(0xf8f4ec), x, .76, z); K.mesh(K.cyl(.06, .25, .74, 8), M(TU), x, .37, z); K.ring(x, z, .75, 0, .8); for (const s of [-1, 1]) { K.mesh(K.cyl(.18, .14, .03, 12), M(0xd8e0ee), x + s * .4, .81, z); kast(x + s * 1.1 - .25, .42, z - .25, x + s * 1.1 + .25, .48, z + .25, 0x8a2a34); kast(x + s * 1.35 - .03, .48, z - .25, x + s * 1.35 + .03, 1.05, z + .25, TU); for (const a of [-.2, .16]) kast(x + s * 1.1 + a, 0, z - .2, x + s * 1.1 + a + .04, .42, z - .16, TU); } K.iste(x - 1.1, z, H2, { h: .48 }); }
        // fireplace and the piano
        kast(-12, 0, Z0, -10.4, 1.4, Z0 + .5, VA, true); kast(-11.7, .1, Z0 + .48, -10.7, .9, Z0 + .52, 0x181010); for (let i = 0; i < 3; i++) K.mesh(new T.ConeGeometry(.1, .35, 5), K.mat(0xff8020, { emissive: 0xd05010 }), -11.5 + i * .3, .3, Z0 + .56);
        kast(-5.6, 0, Z0 + .1, -3.6, 1.2, Z0 + .8, 0x141418, true); kast(-5.5, .78, Z0 + .8, -3.7, .84, Z0 + 1, 0xf4f0e4);
        K.tegu({ id: 'klaver', x: -4.6, z: Z0 + 1.6, r: 1.1, label: 'Löö klaverit', fn: () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .8); g.say(g.P, K.pick(['PLÕNN PLÕNN', 'see oli Beethoven. peaaegu', 'kirjas on: ära puutu']), 2.2); } });
        const E = K.inimene({ x: -8.4, z: .4, a: .2, nimi: 'ettekandja Triin', pose: 'seisab', jutt: ['täna on seljanka ja siga', 'laud akna all vaatab järve', 'parun sõi ka siin. võlgu', 'jootraha läheb katuse heaks'], look: { top: 0x1c1c22, hair: 0xb88a48, age: 27, female: 1 } });
        K.inimene({ x: -5.4, z: -2.4, a: -H2, y: 0, nimi: 'külaline Peeter', pose: 'istub', jutt: ['kolmas praad', 'mina ei sõida enam kuhugi', 'kaste on siin asi omaette'], look: { top: 0x3a5a3a, hair: 0x8a8a8a, age: 57 } });
        const soo = (id, x, z, label, hind, utle, p, tegi) => K.tegu({ id, x, z, r: 1.2, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(E, 'enne raha, siis supp', 2.4); g.fx?.('gulp'); g.varu?.elu?.soo(12); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(p, tegi); } } });
        soo('lounasupp', -8.4, 1.7, 'Söö lõunat (7 €)', 7, 'seljanka päästis elu', 80, 'sõid mõisas lõunat');
        soo('kohv', -10, -1, 'Joo kohvi (2 €)', 2, 'peenike tass, paks kohv', 30, 'jõid mõisakohvi');
      } },
      kook: { valgus: { taevas: 0xffffff, maa: 0x8a8a84, jou: .9 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast } = abi(K);
        K.pind(-23, -3, -17, 3, 0);
        kast(-23.2, -.1, -3.2, -16.8, 0, 3.2, 0x8a8478); kast(-23.2, 3.4, -3.2, -16.8, 3.5, 3.2, 0xf4f4ee);
        const V = 0xdfe8e4; kast(-23.3, 0, -3.3, -16.7, 3.4, -3, V, true); kast(-23.3, 0, 3, -16.7, 3.4, 3.3, V, true); kast(-23.3, 0, -3, -23, 3.4, 3, V, true); kast(-17, 0, -3, -16.7, 3.4, 3, V, true);
        kast(-17.05, 0, -.7, -17, 2.6, .7, TU); K.uks(-17, 0, -H2, { to: 'soogisaal', label: 'Mine saali' });
        K.valgus(-20, 3, 0, 0xfff4e0, 9, 8);
        kast(-23, 0, -3, -19, .9, -2.3, 0xc8ccd0, true); for (const x of [-22.3, -21.1]) { K.mesh(K.cyl(.3, .3, .4, 12), M(0x70757c), x, 1.12, -2.65); K.mesh(K.cyl(.31, .31, .05, 12), M(0x2a2a2e), x, 1.34, -2.65); }
        kast(-23, 0, 2.2, -20, .9, 3, 0x8a6a48, true); for (let i = 0; i < 5; i++) K.mesh(new T.SphereGeometry(.14, 8, 6).scale(1.4, .8, 1), M(0x8a5424), -22.6 + i * .55, 1.01, 2.6);
        for (let i = 0; i < 4; i++) K.mesh(new T.TorusGeometry(.2, .025, 5, 12), M(0x9a6a3a), -22.95, 2.1, -.9 + i * .6).rotation.y = H2;
        const Ko = K.inimene({ x: -21.6, z: -1.5, a: 2.6, nimi: 'kokk Mati', pose: 'tootab', jutt: ['köögis ei hõigata', 'seljanka on kolmapäevast parem', 'sool on seal kus peab', 'ära näpi kaant'], look: { top: 0xf4f4f4, hair: 0x4a3a2a, age: 44 } });
        K.tegu({ id: 'pott', x: -21.1, z: -1.6, r: 1, label: 'Tõsta potikaant', fn: () => { const g = G(); g.say(g.P, 'mmm, hapukurk', 1.6); g.hiljem?.(1.7, () => g.say(Ko, K.pick(['KÄED EEMALE', 'kaas tagasi', 'sa aurasid mu supi ära']), 2.4)); if (!o.pott) { o.pott = 1; g.add(30, 'piilusid potti'); } } });
        K.tegu({ id: 'sai', x: -21.5, z: 1.5, r: 1.1, label: 'Näppa saiake', fn: () => { const g = G(), n = o.sai = (o.sai || 0) + 1; if (n > 3) return g.say(Ko, 'kõht saab otsa enne kui saiad', 2.4); g.fx?.('gulp'); g.say(g.P, ['soe veel', 'kokk ei näinud', 'viimane, ausalt'][n - 1], 2); if (n == 1) g.add(40, 'näppasid saia'); } });
      } }
    }, tapp: []
  });
}
