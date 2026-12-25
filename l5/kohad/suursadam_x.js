// Suursadam, the old boat builders' harbour of Hiiumaa: a wooden hull on the stocks, half planked with the ribs bare, timber, a tar pot, a capstan and the old boat builder. Frame: world axes, the water at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0xa87c48, TUME = 0x5a3a22, VANA = 0x8a6438;
  Koht({
    id: 'suursadam_x', nimi: 'Suursadam', x: -104757, z: 50095, a: 0, r: 24, kaugus: 400, etak: [], takso: [-104757, 50110, PI], tapp: [],
    valis(K) {
      const { B, silt, ytle, korra, maa, toru } = LaasKardla(K), L = LAAS_K, P = L.pliiats(K), y = maa(0, 0), N = 10;
      // half breadth and keel line along the hull (z from the bow at -7 to the stern at 7)
      const z = i => -7 + 14 * i / N, lai = i => [.08, 1.3, 2, 2.4, 2.55, 2.55, 2.45, 2.25, 1.9, 1.5, 1.2][i], ule = i => y + 3.1 + Math.pow((i - 5.5) / 5.5, 2) * .9;
      const p = (i, s, k) => [s * lai(i) * [0, .7, .94, 1][k], k == 0 ? y + .7 : k == 1 ? y + 1.15 : k == 2 ? y + 2 : ule(i), z(i)];
      for (let i = 0; i < N; i++) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
        const paljas = s > 0 && k > 0 && i > 1 && i < 8; if (paljas) continue;
        for (const o of [s, -s]) P.nel([PUU, VANA, 0x96703e][(i + k) % 3], p(i, s, k), p(i + 1, s, k), p(i + 1, s, k + 1), p(i, s, k + 1), [o, 0, 0]);
      }
      for (let i = 1; i < N; i++) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const a = p(i, s, k), b = p(i, s, k + 1), d = .07; for (const o of [1, -1]) P.nel(TUME, [a[0], a[1], a[2] - d], [b[0], b[1], b[2] - d], [b[0], b[1], b[2] + d], [a[0], a[1], a[2] + d], [o * s, 0, 0]); }
      for (let i = 0; i < N; i++) for (const s of [-1, 1]) { const a = p(i, s, 3), b = p(i + 1, s, 3); for (const o of [1, -1]) P.nel(TUME, a, b, [b[0], b[1] + .18, b[2]], [a[0], a[1] + .18, a[2]], [o, 0, 0]); }
      // stern board, keel, stem and sternpost
      for (const o of [1, -1]) P.nel(VANA, p(N, -1, 1), p(N, 1, 1), p(N, 1, 3), p(N, -1, 3), [0, 0, o]);
      P.kast(TUME, -.12, y + .5, -7, .12, y + .75, 7); P.kast(TUME, -.12, y + .5, -7.2, .12, ule(0) + .8, -6.9); P.kast(TUME, -.12, y + .5, 6.9, .12, ule(N) + .2, 7.15);
      // the stocks and the shores that hold her up
      for (const q of [-5, -1.7, 1.7, 5]) { P.kast(0x6a5a48, -.7, y - .4, q - .25, .7, y + .5, q + .25); for (const s of [-1, 1]) P.nel(VANA, [s * 3.6, y - .2, q - .09], [s * 3.6, y - .2, q + .09], [s * 2.2, y + 2.1, q + .09], [s * 2.2, y + 2.1, q - .09], [s, 1, 0]), P.nel(VANA, [s * 3.6, y - .2, q + .09], [s * 3.6, y - .2, q - .09], [s * 2.2, y + 2.1, q - .09], [s * 2.2, y + 2.1, q + .09], [-s, -1, 0]); }
      K.takista(-2.6, y - 1, -7, 2.6, y + 4, 7);
      // planks in a stack, shavings, a saw horse, the tar pot and the capstan
      for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) P.kast((i + j) % 2 ? PUU : 0xbc9460, 6 + i * .34 + j % 2 * .1, y + j * .12, -3, 6.3 + i * .34 + j % 2 * .1, y + .1 + j * .12, 2); K.takista(6, y - 1, -3, 7.9, y + .6, 2);
      for (let i = 0; i < 40; i++) { const x = 3 + K.rnd() * 3, q = -5 + K.rnd() * 10; P.kast(0xe0c088, x, y + .01, q, x + .2, y + .06, q + .08); }
      toru(5.4, y, 5.5, .35, .45, .6, 0x1a1a1c); toru(5.4, y + .6, 5.5, .4, .4, .03, 0x0c0c0e); K.ring(5.4, 5.5, .5, y - 1, y + 1);
      toru(-6, y - .3, 4, .55, .4, 1.3, TUME); toru(-6, y + 1, 4, .5, .5, .18, VANA); B(-7.2, y + 1.03, 3.94, -4.8, y + 1.11, 4.06, TUME); K.ring(-6, 4, .6, y - 1, y + 1.3);
      P.lopp();
      const s = silt('SUURSADAM\nsiin ehitati purjelaevu\nbark "Hioma" sõitis ümber maailma', 2.4, 1.1, -6, y + 1.5, -1, H2, { bg: '#2e3a4a' }); s.rotation.y = -H2;
      for (const q of [-2, 0]) B(-6.04, y - .4, q - .05, -5.96, y + 1, q + .05, TUME); K.takista(-6.15, y - 1, -2.2, -5.85, y + 2, .2);
      const meister = K.inimene({ x: 4.4, z: 3, y: maa(4.4, 3), a: -H2, pose: 'tootab', nimi: 'paadimeister Aadu', jutt: ['see saab veekindel. kunagi', 'vanaisa tegi laevu, mina teen ühte', 'tõrv on parim parfüüm', 'vasak külg on veel õhku täis'], look: { top: 0x5a4a38, hair: 0xd8d4cc, age: 72, beard: 1 } });
      K.tegu({ id: 'koputa', x: -3.6, z: 0, y, r: 1.3, label: 'Koputa laevakerele', fn: () => { K.G.fx('clank'); ytle('koputa', ['tok tok. tamm, vist', 'keegi ei vasta, hea märk', 'terve. vähemalt see külg']); } });
      K.tegu({ id: 'torv', x: 5.4, z: 6.8, y, r: 1.3, label: 'Nuusuta tõrvapotti', fn: () => { ytle('torv', ['nina läks lahti', 'sauna ja paadi lõhn', 'Opeli põhja kah määriks']); korra('torv', 20, 'nuusutasid laevatõrva'); } });
      K.tegu({ id: 'aita', x: 4.2, z: 1.4, y, r: 1.3, label: 'Aita plaati naelutada', fn: () => { K.G.fx('clank'); if (ytle('aita', ['üks nael läks sisse', 'üks nael läks sõrme', 'meister vaatab teise ilmega', 'plank püsib. ime']) == 2) K.G.varu.elu?.viga(2, 'haamer'); korra('aita', 40, 'aitasid paati ehitada'); } });
    }
  });
}
