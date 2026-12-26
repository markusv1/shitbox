// The big shop on Riia tänav in Valga: a three floor house of 1990 with shop windows below, and inside the shelves the southern neighbours come to empty. Frame: +z out of the front door (east), +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd9cdb4, PUNA = 0x9a2e2a, TUME = 0x2b2e34, KLAAS = 0x2c4456, VALGE = 0xf2efe6;
  const P = [[-9.5, 1.3], [-16.8, 1], [-16.8, -.7], [-21.5, -1], [-19.3, -43], [21.7, -55.5], [18.7, 1.3], [-9.5, -.2]];
  const X = 11.6, ZF = -.2 + (X + 9.5) * .0532;
  const maaF = K => { const W = K.G?.W; return (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
  Koht({
    id: 'valga_kaubamaja', nimi: 'Valga kaubamaja', x: 78683, z: 182188, a: H2, r: 62, kaugus: 400, etak: [393432], jata: false, takso: [78702, 182178, 0.0], tapp: [],
    valis(K) {
      const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), silt = (t, w, h, x, y, z, a = 0, bg = '#9a2e2a', fg = '#ffffff') => { const s = K.silt(t, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = a; };
      const maa = maaF(K), y = maa(X, ZF + 1);
      for (let i = 0; i < P.length; i++) {
        const [x0, z0] = P[i], [x1, z1] = P[(i + 1) % P.length], L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, a = Math.atan2(-tz, tx);
        let nx = -tz, nz = tx; { const mx = (x0 + x1) / 2 + nx * .3, mz = (z0 + z1) / 2 + nz * .3; let s = false; for (let k = 0, j = P.length - 1; k < P.length; j = k++) if (P[k][1] > mz != P[j][1] > mz && mx < (P[j][0] - P[k][0]) * (mz - P[k][1]) / (P[j][1] - P[k][1]) + P[k][0]) s = !s; if (s) { nx = -nx; nz = -nz; } }
        const osa = (q, o, w, y0, y1, d, col, s = false) => K.kastR(x0 + tx * q + nx * o, z0 + tz * q + nz * o, a, w / 2, d / 2, y0, y1, c(col), s);
        osa(L / 2, -.25, L, y - 2, y + 13, .5, SEIN, true); osa(L / 2, .05, L + .1, y + 3.4, y + 4.4, .14, PUNA); osa(L / 2, .08, L + .2, y + 12.6, y + 13.2, .24, TUME);
        if (L < 3) continue;
        for (const h of [5.4, 9.1]) { osa(L / 2, .03, L - 1.2, y + h, y + h + 2, .06, KLAAS); for (let q = .6; q < L - .5; q += 2.1) osa(q, .08, .14, y + h, y + h + 2, .06, VALGE); }
        const n = Math.floor((L - 1) / 3.6); for (let k = 0; k < n; k++) { const q = (L - n * 3.6) / 2 + (k + .5) * 3.6; if (i == 6 && Math.abs(x0 + tx * q - X) < 3.4) continue; osa(q, .03, 3, y + .5, y + 2.9, .06, KLAAS); osa(q, .07, .08, y + .5, y + 2.9, .03, VALGE); }
      }
      const kuju = new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z))), lagi = K.mesh(new T.ShapeGeometry(kuju), c(0x55585e), 0, y + 12.9, 0); lagi.rotation.x = -H2;
      for (const [x, z] of [[-10, -20], [2, -34], [10, -15]]) B(x - 1.5, y + 12.9, z - 1.2, x + 1.5, y + 14.1, z + 1.2, 0x9a9a96);
      B(X - 1.5, y, ZF - .02, X + 1.5, y + 2.8, ZF + .06, TUME); for (const x of [-.7, .7]) { B(X + x - .62, y + .1, ZF + .06, X + x + .62, y + 2.6, ZF + .09, 0x9fc4d8); B(X + x - .04, y + .9, ZF + .09, X + x + .04, y + 1.6, ZF + .13, VALGE); }
      B(X - 3, y + 3, ZF - .1, X + 3, y + 3.3, ZF + 1.9, PUNA); for (const x of [-2.8, 2.8]) B(X + x - .07, y - .4, ZF + 1.7, X + x + .07, y + 3, ZF + 1.84, TUME, true);
      silt('KAUBAMAJA', 9, 1.2, 4, y + 8.2, 1.2, .053); silt('VALGA KAUBAMAJA', 5, .55, X, y + 3.65, ZF + 1.94);
      silt('SVEIKI!\nodavam kui seal', 2.2, 1, 4.6, y + 1.7, ZF - .3, .053, '#f2c230', '#7a1a14'); silt('KAUBAMAJA', 8, 1.1, -20.3, y + 8.2, -22, -H2 - .052);
      K.pind(X - 3, ZF - .3, X + 3, ZF + 2, y);
      K.uks(X, ZF + .4, 0, { to: 'pood', label: 'Mine poodi', y, w: 2.4 });
      for (let i = 0; i < 4; i++) K.asi('kary', 6.4 + i * .36, ZF + .9, H2, { y: maa(6.4 + i * .36, ZF + .9) });
      const G = () => K.G, janis = K.inimene({ x: 15.6, z: ZF + 1.6, y: maa(15.6, ZF + 1.6), a: -H2 / 2, nimi: 'ostja Andris', jutt: ['labdien. auto on pooltühi, mahub veel', 'naine saatis juustu järele, võtsin õlut', 'piir on sealsamas, käin jala'], look: { top: 0x2a4a6a, age: 46, beard: 1, hair: 0x8a6a3a } });
      K.tegu({ id: 'kastid', x: 15, z: ZF + 2.6, y: maa(15, ZF + 2.6), r: 1.3, label: 'Aita kaste tõsta', fn() { const g = G(), o = K.o; g.fx('clank'); g.say(janis, K.pick(['paldies, selg oli läbi', 'ettevaatust, need kõlisevad', 'veel kaheksa ja valmis']), 2.6); if (!o.kastid) { o.kastid = 1; g.add(20, 'tõstsid naabri kastid autosse'); } } });
    },
    sees: {
      pood: {
        h: 3.6, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, y = maaF(K)(X, ZF + 1), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y + y0, z0, x1, y + y1, z1, c(col), s), silt = (t, w, h, x, yy, z, a = 0, bg = '#9a2e2a', fg = '#ffffff') => { const s = K.silt(t, w, h, { bg, fg }); s.position.set(x, y + yy, z); s.rotation.y = a; };
          const x0 = -7, x1 = 16, z0 = -16, z1 = -.3, asi = (n, x, z, a, q) => K.asi(n, x, z, a, { y, ...q });
          K.pind(x0, z0, x1, z1, y); B(x0, -.2, z0, x1, 0, z1 + .2, 0xc8c2b4); B(x0, 3.6, z0, x1, 3.75, z1 + .2, VALGE);
          for (const [a, b, d, e] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) { B(a, 0, b, d, 3.6, e, 0xe8e2d2, true); B(a - .02, 2.7, b - .02, d + .02, 2.95, e + .02, PUNA); }
          B(X - 1.2, 0, z1 - .05, X + 1.2, 2.7, z1, TUME); for (const x of [-.55, .55]) B(X + x - .5, .1, z1 - .07, X + x + .5, 2.5, z1 - .05, 0x9fc4d8); silt('VÄLJA · IZEJA', 1.8, .3, X, 2.95, z1 - .08, PI, '#1f5a38');
          K.uks(X, z1 - .08, PI, { to: null, label: 'Mine õue', y, w: 2.2 });
          for (const x of [-3.6, 1.2]) for (const z of [-10.8, -7]) asi('riiul_pood', x, z, 0, { w: 3.2 });
          for (const x of [-4.6, -1]) asi('kylmlett', x, z0 + .65, 0, { w: 3.4 });
          asi('leivariiul', 3.2, z0 + .5, 0, { w: 3 }); asi('puuviljalett', 15, -11, -H2); asi('puuviljalett', 15, -8.4, -H2);
          for (const x of [3, 6]) asi('kassalint', x, -3.6, 0);
          for (let i = 0; i < 3; i++) asi('kary', 14.6, -2.2 - i * .9, 0);
          for (let i = 0; i < 24; i++) { const x = 7.6 + i % 4 * .62, z = -15.6 + (i >> 2) % 2 * .5, h = (i >> 3) * .42; B(x, h, z, x + .56, h + .4, z + .44, [0x2f6a3a, 0x8a2a28, 0xc8a040][i % 3]); } K.takista(7.6, y, -15.6, 10.1, y + 1.3, -14.6);
          silt('ÕLU · ALUS KORRAGA', 3, .45, 8.85, 1.9, z0 + .06, 0, '#f2c230', '#7a1a14'); silt('PIIMAKÜLM · PIENS', 3.4, .45, -2.8, 2.5, z0 + .06); silt('LEIB · MAIZE', 2.4, .45, 3.2, 2.5, z0 + .06); silt('KASSA · KASE', 2.2, .4, 4.5, 3.2, -3.6); silt('PUUVILI', 2, .4, x1 - .06, 2.3, -9.7, -H2);
          B(x0, 0, -4.4, x0 + .8, 1.8, -3, 0x2e6a48, true); B(x0 + .8, 1, -3.95, x0 + .83, 1.3, -3.45, 0x14161a); silt('TAARA', 1, .3, x0 + .85, 1.55, -3.7, H2, '#f2efe6', '#1f5a38');
          const kassa = K.inimene({ x: 1.9, z: -3.6, y, a: H2, pose: 'tootab', nimi: 'kassapidaja Ülle', jutt: ['eesti keeles, läti keeles v näpuga', 'kliendikaart v', 'kott on lisaraha', 'naabrid ostsid jälle suhkru otsa'], look: { top: PUNA, woman: true, age: 48, hair: 0x5a2a1a } });
          K.tegu({ id: 'saba', x: 4.5, z: -2.2, y, r: 1.2, label: 'Seisa sabas', fn() { const g = G(); g.say(kassa, K.pick(['ees on kolm alust õlut', 'järgmine, nākamais', 'mine teise, see on aeglane. teist pole'])); if (!o.saba) { o.saba = 1; g.add(15, 'seisid Valga kassasabas'); } } });
          const osta = (id, x, z, label, hind, jook, read) => K.tegu({ id, x, z, y, r: 1.3, label: `${label} ${hind} €`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(kassa, 'raha enne, sõber'); if (jook) g.drink(jook); else g.fx('gulp'); g.say(g.P, K.pick(read)); } });
          osta('olu', 8.8, -13.8, 'Võta aluselt õlu', 2, 'beer', ['alus jäi viltu', 'kohe parem ostlemine', 'kassas maksan, ausõna']);
          osta('monster', -4.6, -14.4, 'Võta külmast Monster', 2, 'monster', ['süda teeb trummi', 'roheline jõud', 'nüüd käin piiril joostes']);
          osta('kohuke', -1, -14.4, 'Osta kohuke', 1, null, ['kadus ühe ampsuga', 'lätlased võtsid viimased kakskümmend', 'külm ja magus, korras']);
          osta('leib', 3.2, -14.4, 'Osta must leib', 2, null, ['köömned, nagu peab', 'pool söödud enne kassat', 'maize on ka hea sõna']);
          K.tegu({ id: 'taara', x: x0 + 1.7, z: -3.7, y, r: 1.2, label: 'Anna pudel ära', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['masin sülitas tagasi', 'läti pudel, ei võta', 'kviitung: aitäh ja mitte midagi'])); } });
          const inga = K.inimene({ x: 1.2, z: -8.9, y, a: PI, nimi: 'ostja Inga', jutt: ['sveiki. kus teil kilu on', 'võtan kümme kohvipakki, mitte küsi', 'Valkas on pood ka, aga siin on seltskond'], look: { top: 0x6a3a7a, woman: true, age: 39, hair: 0xd0a860 } });
          K.tegu({ id: 'kilu', x: 1.2, z: -7.9, y, r: 1.1, label: 'Näita kilu kätte', fn() { const g = G(); g.say(inga, K.pick(['paldies! sa oled hea inimene', 'see on räim, aga käib', 'nii väike kala, nii suur hind'])); if (!o.kilu) { o.kilu = 1; g.add(15, 'juhatasid naabri kiluni'); } } });
          K.valgus(-2, 3, -9, 0xfff6ea, 8, 14); K.valgus(9, 3, -9, 0xfff6ea, 8, 14); K.valgus(8, 3, -3, 0xfff6ea, 5, 10);
        }
      }
    }
  });
}
