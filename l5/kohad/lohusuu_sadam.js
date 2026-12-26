// Lohusuu harbour: a plank quay on the Avijõgi mouth with fishing boats, drying nets, a smoke oven and a fisherman. Frame: the bank, +z out over the water, +x downstream (south-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PU = 0x8a6844, TU = 0x4a3424;
  Koht({
    id: 'lohusuu_sadam', nimi: 'Lohusuu sadam', x: 133763.5, z: 50122.5, a: -2.55, r: 24, kaugus: 350, takso: [133785, 50120, -1.6], tapp: [],
    valis(K) {
      const q = LounaR3q(K), { M, G, maa, B, tahud, katus, pink, puu, lamp, silt, tegu, heli, mur } = q;
      const vesi = z => { const w = G()?.W?.vesi?.(...K.linna(0, z)); return w == null ? null : w - K.g.position.y; };
      const w = vesi(8) ?? vesi(12) ?? maa(0, 9) + 1.2, h0 = maa(0, -5.4), d = Math.max(w + .35, (vesi(.5) ?? w) - .35);
      for (let i = 0; i < 12; i++) { const z = -5.4 + i * .45, y = h0 + (d - h0) * Math.min(1, (i + 1) / 10); B(-1.4, Math.min(y - .3, maa(0, z) - .2), z, 1.4, y, z + .47, i % 2 ? PU : 0x7a5a3a); K.pind(-1.4, z, 1.4, z + .47, y); }
      B(-1.4, d - .12, 0, 1.4, d, 1.4, PU); K.pind(-1.4, 0, 1.4, 1.4, d);
      for (let x = -9; x < 9; x += .5) B(x, d - .12, 1.4, x + .46, d, 4, (x * 2 & 1) ? PU : 0x7a5a3a); K.pind(-9, 1.4, 9, 4, d);
      for (let z = 4; z < 9; z += .5) B(-1, d - .12, z, 1, d, z + .46, (z * 2 & 1) ? PU : 0x7a5a3a); K.pind(-1, 4, 1, 9, d);
      for (const [x, z] of [[-9, 4], [-6, 4], [-3, 4], [3, 4], [6, 4], [9, 4], [-1, 6.5], [1, 6.5], [-1, 9], [1, 9], [-9, 1.5], [9, 1.5]]) { B(x - .12, w - 2, z - .12, x + .12, d + .45, z + .12, TU); K.ring(x, z, .16, w - 1, d + .9); }
      const paat = (x, z, a, c, nimi) => { const s = Math.sin(a), k = Math.cos(a), P = (u, y, v) => [x + k * u + s * v, w + y, z - s * u + k * v], A = [P(-.75, .4, -1.8), P(.75, .4, -1.8), P(.8, .42, .5), P(0, .55, 2.1), P(-.8, .42, .5)], Bt = [P(-.55, -.1, -1.7), P(.55, -.1, -1.7), P(.55, -.1, .5), P(0, -.05, 1.6), P(-.55, -.1, .5)], keskel = P(0, .2, 0);
        for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; tahud([[A[i], A[j], Bt[j], Bt[i]]], c, keskel); }
        tahud([Bt], 0x5a4030, P(0, 1, 0)); for (const v of [-1, .4]) K.kastR(x + s * v, z + k * v, a, .72, .14, w + .24, w + .3, M(PU), false);
        if (nimi) { const m = silt(nimi, .9, .18, ...P(.82, .27, -.6), a + H2, '#f0ece0', '#223a50'); m.userData.paat = 1; } };
      paat(-5.2, 5.3, H2, 0x2e6a8a, 'LIISU'); paat(4.6, 5.3, -H2 + .1, 0x8a3a30, 'RÄÄBIS'); paat(2.4, 8, .1, 0x3a7a4a);
      const vorr = (x, z) => { const y = maa(x, z); for (const e of [-1.6, 1.6]) { B(x + e - .06, y - .3, z - .06, x + e + .06, y + 2, z + .06, TU); K.ring(x + e, z, .1, y, y + 2); } B(x - 1.7, y + 1.9, z - .04, x + 1.7, y + 1.98, z + .04, TU); for (let i = 0; i <= 12; i++) B(x - 1.5 + i * .25 - .008, y + .5, z - .008, x - 1.5 + i * .25 + .008, y + 1.9, z + .008, 0x5a6a5a); for (let j = 0; j < 6; j++) B(x - 1.5, y + .6 + j * .25, z - .008, x + 1.5, y + .615 + j * .25, z + .008, 0x5a6a5a); for (let i = 0; i < 4; i++) K.mesh(K.sph(.1, 6, 5), M(0xd87a2a), x - 1.1 + i * .7, y + .55, z); };
      vorr(-6.5, -3.5); vorr(-6.5, -5.2);
      const sx = 5.5, sz = -3.5, sy = maa(sx, sz); mur(sx - .7, sz - .6, sx + .7, sz + .6, sy - .3, sy + 1.6, q.laud('#5a4434', '#2a1c12'), { rep: 1.4 }); katus(sx - .7, sz - .6, sx + .7, sz + .6, sy + 1.6, .6, 0x2a2c30, 0x4a3426, .15); B(sx - .3, sy + .5, sz + .6, sx + .3, sy + 1.2, sz + .66, 0x1a1410);
      for (let i = 0; i < 3; i++) K.mesh(K.sph(.18 + i * .09, 6, 5), M(0xc8c8c4), sx + i * .1, sy + 2.6 + i * .5, sz - i * .08);
      for (const [x, z] of [[3.4, -1.6], [4.1, -1.6], [4.8, -1.65]]) K.asi('louna_r3q_kalakast', x, z, 0, { y: maa(x, z) });
      const py = maa(-3.2, -2); for (const x of [-4.2, -2.2]) B(x - .06, py - .3, -2.06, x + .06, py + 2.3, -1.94, TU, true); silt('LOHUSUU SADAM', 2.4, .5, -3.2, py + 2.05, -1.93, 0, '#1f4a66'); silt('LOHUSUU SADAM', 2.4, .5, -3.2, py + 2.05, -2.07, PI, '#1f4a66');
      const mh = maa(3, -3), m = K.inimene({ x: 3, z: -3, y: mh, a: -.4, nimi: 'kalamees Vello', jutt: ['rääbis on peremees, mina olen sulane', 'võrk kuivab, mees ka', 'järv annab, kui ei lärma', 'ahven võtab hommikul. sina magad siis'], look: { top: 0x46604a, age: 61, hair: 0x9a948a } });
      K.tegu({ id: 'kala', x: 6.2, z: -1.8, y: maa(6.2, -1.8), r: 1.3, label: 'Osta suitsukala (3 €)', fn: () => { const g = G(); if (!g.maksa?.(3)) return g.say(m, 'raha enne, kala pärast', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['soe ja rasvane', 'näpud läigivad. väärt asi', 'sõid sabaga koos']), 2.4); if (!K.o.kala) { K.o.kala = 1; g.add(30, 'sõid Lohusuu suitsukala'); } } });
      tegu('paadid', 0, 8, d, 'Vaata paate', ['LIISU loksub rahulikult', 'ühes paadis on vesi sees. tavaline', 'aerud on kellegi kuuris'], 15, 'vaatasid Lohusuu paate', 0, 1.2);
      tegu('ong', -7.5, 2.8, d, 'Viska õng vette', ['ei võta', 'väike ahven. lasid lahti', 'konks jäi posti külge', 'särg. peaaegu'], 25, 'püüdsid Lohusuu sadamas kala', () => heli('tilk'), 1.3);
      tegu('vork', -6.5, -2.2, maa(-6.5, -2.2), 'Nuusuta võrku', ['Peipsi lõhn', 'no kala mis kala', 'jääb ninna terveks päevaks'], 10, 'nuusutasid kalavõrku');
      pink(-3.4, -5.2, 0); lamp(1.9, -2.6); puu(8.5, -6, 6); puu(-10, -2, 7);
    }
  });
}
