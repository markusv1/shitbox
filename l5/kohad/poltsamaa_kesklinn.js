// Põltsamaa kesklinn: two low shop houses of the thirties on Kesk tänav with a café-bakery, a bookshop and a hardware shop, a street clock, a signpost to Lossi tänav and an ice cream cart. Frame: the pavement between them, +z north to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KREEM = 0xe6dcc0, ROH = 0xc8d0bc, SK = 0x6e6a64, AK = 0x2c3e50, VA = 0xf2eee2, PU = 0x7a5432, TU = 0x45301e, KA = 0x8a2a2c, KU = 0xd8a830, ME = 0x9aa2a8, SI = 0x35607a;
  const NIMED = ['KOHVIK · PAGAR', 'RAAMATUD', 'RAUAPOOD · KÕIK ON', 'KESK TÄNAV', '← LOSSI TN · loss 600 m', 'ROOSISAAR 200 m →', 'JÄÄTIS'];
  const MAJA = [[[-.2, -9.4], [-.3, .7], [-16, .7], [-26.5, -4.4], [-22.9, -13.7], [-5.4, -10.2]], [[22.6, .6], [4.4, 1.2], [4.2, -5.6], [5.1, -18.3], [10.9, -18.7], [11.4, -9.8], [22, -10.3]]];
  let PILT;
  const sildid = K => PILT ||= K.tex(512, 448, g => { NIMED.forEach((s, i) => { const y = i * 64; g.fillStyle = ['#5a2a1a', '#2e4a32', '#1e3a5a', '#1e3a5a', '#f0e6c8', '#f0e6c8', '#c8486a'][i]; g.fillRect(0, y, 512, 64); g.strokeStyle = '#f0e6c8'; g.lineWidth = 5; g.strokeRect(4, y + 4, 504, 56); g.fillStyle = i == 4 || i == 5 ? '#2a1a10' : '#fff4dc'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, y + 34, 480); }); });
  const Kit = K => {
    const M = c => K.mat(c);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const kast = (c, w, h, d, x, y, z, ry = 0) => pane(new T.BoxGeometry(w, h, d), c, x, y, z, 0, ry);
    const silt = (i, w, h, x, y, z, ry = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 448 - (i + 1) * 64) / 448); return pane(q, sildid(K), x, y, z, 0, ry); };
    const tuba = (x0, z0, x1, z1, H, sein, porand, riba) => { const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; K.pind(x0, z0, x1, z1, 0); kast(porand, w, .06, d, xm, -.03, zm); kast(VA, w, .1, d, xm, H + .05, zm); for (const [x, z, a, b] of [[x0 - .1, zm, .2, d + .4], [x1 + .1, zm, .2, d + .4], [xm, z0 - .1, w + .4, .2], [xm, z1 + .1, w + .4, .2]]) { K.box(x - a / 2, 0, z - b / 2, x + a / 2, H, z + b / 2, M(sein)); kast(riba, a > 1 ? a : .24, .9, b > 1 ? b : .24, x, .45, z); } };
    return { M, pane, kast, silt, tuba };
  };
  Koht({
    id: 'poltsamaa_kesklinn', nimi: 'Põltsamaa kesklinn', x: 72824, z: 84792.5, a: -3.026, r: 34, kaugus: 400, etak: [232194, 241866], takso: [72821.2, 84785.8, 0.12],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, { M, pane, kast, silt } = Kit(K);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      MAJA.forEach((P, m) => {
        const H = m ? 5 : 7.6, V = m ? ROH : KREEM;
        P.forEach(([x0, z0], i) => {
          const [x1, z1] = P[(i + 1) % P.length], l = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z0 - z1, x1 - x0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
          let nx = Math.sin(a), nz = Math.cos(a), sees = false; for (let k = 0, j = P.length - 1, px = cx + nx * .3, pz = cz + nz * .3; k < P.length; j = k++) { const [ax, az] = P[k], [bx, bz] = P[j]; if ((az > pz) != (bz > pz) && px < (bx - ax) * (pz - az) / (bz - az) + ax) sees = !sees; } if (sees) { nx = -nx; nz = -nz; }
          const at = (u, v) => [cx + Math.cos(a) * u + nx * v, cz - Math.sin(a) * u + nz * v], lapp = (c, w, h, d, u, y, v) => { const [x, z] = at(u, v); return kast(c, w, h, d, x, y, z, a); };
          K.kastR(...at(0, -.15), a, l / 2 + .05, .15, -2, H, M(V), true); lapp(SK, l + .12, 1, .34, 0, .1, -.13); lapp(VA, l + .2, .16, .5, 0, H, -.1); lapp(KA, l + .14, .12, .4, 0, H + .12, -.12);
          const esi = nz > .7 && l > 9, n = Math.floor(l / 2.4);
          if (!esi) for (let k = 0; k < n; k++) { const u = (k - (n - 1) / 2) * (l / n); for (const y of m ? [2.3] : [2.3, 5.4]) { lapp(VA, 1.3, 1.55, .08, u, y, .03); lapp(AK, 1.1, 1.35, .1, u, y, .04); lapp(VA, .06, 1.35, .12, u, y, .045); } }
          else {
            lapp(SK, l - .6, .25, .2, 0, .72, .04);
            for (let k = 0; k < n; k++) { const u = (k - (n - 1) / 2) * (l / n); lapp(AK, l / n - .25, 1.75, .08, u, 1.72, .03); lapp(VA, .1, 1.75, .12, u - l / n / 2 + .1, 1.72, .05); lapp(VA, l / n - .25, .1, .12, u, 2.3, .05); }
            lapp(TU, l - .5, .6, .08, 0, 3.05, .02);
            if (!m) { lapp(VA, l - 1, 1.5, .08, 0, 5.4, .02); for (let k = 0; k < n; k++) { const u = (k - (n - 1) / 2) * ((l - 1.2) / n); lapp(AK, (l - 1.2) / n - .15, 1.3, .1, u, 5.4, .04); lapp(VA, .06, 1.3, .12, u, 5.4, .05); } }
          }
        });
        const kat = new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z))); pane(new T.ShapeGeometry(kat).rotateX(-H2), 0x5a5e62, 0, H + .02, 0);
      });
      for (const [x, z, i, to, label, v] of [[-4.5, .7, 0, 'pagar', 'Astu pagari kohvikusse', KA], [-12.5, .7, 1, 'raamat', 'Astu raamatupoodi', 0x2e4a32], [13.4, .9, 2, 'raud', 'Astu rauapoodi', SI]]) {
        kast(VA, 1.9, 2.75, .12, x, 1.37, z + .05); kast(v, 1.6, 2.55, .14, x, 1.28, z + .08); kast(AK, 1.1, 1.3, .16, x, 1.7, z + .08); kast(KU, .08, .24, .1, x + .55, 1.1, z + .18);
        silt(i, 4.2, .52, x, 3.08, z + .16); pane(new T.BoxGeometry(3.6, .08, 1.3), v, x, 2.72, z + .7, .2);
        K.uks(x, z + .2, 0, { to, label, w: 1.6 });
      }
      silt(3, 2.4, .3, -.33, 3.1, -5, H2);
      { const x = 2.3, z = 3.6, y = maa(x, z); pane(new T.CylinderGeometry(.07, .09, 3.2, 8), TU, x, y + 1.6, z); silt(4, 2.2, .3, x, y + 3, z + .09); silt(5, 2, .28, x, y + 2.62, z + .09); kast(TU, 2.25, .32, .1, x, y + 3, z); kast(TU, 2.05, .3, .1, x, y + 2.62, z); K.ring(x, z, .12, y - 1, y + 3);
        K.tegu({ id: 'viit', x, z: z + 1.2, y, r: 1.2, label: 'Loe viita', fn: () => { const g = G(); g.say(g.P, K.pick(['loss on seal. õlu on siin', 'kõik on 600 meetri sees', 'viit keerleb v on see mina']), 2.6); } }); }
      { const x = -20, z = 4.5, y = maa(x, z); pane(new T.CylinderGeometry(.1, .16, 3.4, 8), 0x1c2a24, x, y + 1.7, z); pane(new T.CylinderGeometry(.55, .55, .28, 16), 0x1c2a24, x, y + 3.85, z, H2); for (const s of [-1, 1]) { pane(new T.CircleGeometry(.45, 16), VA, x, y + 3.85, z + s * .15, 0, s < 0 ? PI : 0); kast(0x1c1c1c, .05, .34, .02, x, y + 3.99, z + s * .16); kast(0x1c1c1c, .25, .05, .02, x + s * .1, y + 3.85, z + s * .165); } K.ring(x, z, .2, y - 1, y + 3);
        K.tegu({ id: 'kell', x, z: z + 1.2, y, r: 1.2, label: 'Vaata kella', fn: () => { const g = G(), n = o.kell = (o.kell || 0) + 1; g.fx?.('clank'); g.say(g.P, ['täpselt õlle aeg', 'kell seisab. või mina', 'poed on lahti. vist'][(n - 1) % 3], 2.4); if (n == 1) g.add(20, 'kontrollisid linna kella'); } }); }
      for (const [x, z] of [[-9, 2], [-7.8, 2], [-16, 2.4], [8, 2.3], [18, 2]]) { const y = maa(x, z); kast(0x8c867a, 1, .45, .45, x, y + .22, z); for (let k = 0; k < 5; k++) { pane(new T.SphereGeometry(.13, 6, 4), 0x3f6a32, x - .35 + k * .18, y + .5, z); pane(new T.OctahedronGeometry(.08), k % 2 ? 0xc4243a : 0xf0c030, x - .35 + k * .18, y + .63, z + (k % 3 - 1) * .07); } K.takista(x - .5, y - 1, z - .23, x + .5, y + .5, z + .23); }
      for (const [x, z] of [[-9, 5.2], [18, 4.8]]) K.asi('pink', x, z, PI, { y: maa(x, z) });
      { const x = -9, z = 5.2, y = maa(x, z); K.inimene({ x: x - .45, z, y, a: PI, nimi: 'vanaisa Endel', pose: 'istub', jutt: ['siin oli enne piimapood', 'kõik käivad rauapoes. keegi ei osta', 'istun siin kella kümnest', 'roosid on saarel. mina pingil'], look: { top: 0x5a5a4a, hair: 0xe0e0e0, glasses: 1, age: 81 } }); }
      { const x = 7.5, z = 5, y = maa(x, z); kast(0xf0e0d0, 1.4, .8, .8, x, y + .75, z); kast(0xc8486a, 1.45, .12, .85, x, y + 1.19, z); for (const q of [-.45, .45]) pane(new T.CylinderGeometry(.28, .28, .1, 12), TU, x + q, y + .28, z + .42, H2); kast(VA, .05, 1.3, .05, x - .6, y + 1.8, z); pane(new T.ConeGeometry(1.1, .5, 8), 0xc8486a, x - .6, y + 2.6, z); silt(6, 1, .26, x, y + .8, z + .41); K.takista(x - .75, y - 1, z - .45, x + .75, y + 1.3, z + .45);
        const mees = K.inimene({ x, z: z - .9, y: maa(x, z - .9), a: 0, nimi: 'jäätisetüdruk Kaisa', pose: 'seisab', jutt: ['jäätist saab ka talvel', 'maasikas sai otsa. võta maasikas', 'sulab aeglaselt. täna'], look: { top: 0xe86a8a, hair: 0xe8c060, age: 21, female: 1 } });
        K.tegu({ id: 'jaatis', x, z: z + 1.3, y, r: 1.2, label: 'Osta jäätis (2 €)', fn: () => { const g = G(); if (g.item) g.item.pk_jaatis = { n: 'jäätis', sook: 1, make: () => new T.Mesh(new T.ConeGeometry(.05, .16, 8), K.mat(0xf0c8a0)) }; if (!g.maksa(2)) return g.say(mees, 'kaks eurot. mitte üks', 2); g.drink('pk_jaatis'); g.say(mees, K.pick(['ära keelega kinni jää', 'talvine maitse: külm', 'teine pall on südamest']), 2.4); if (!o.jaatis) { o.jaatis = 1; g.add(30, 'sõid kesklinnas jäätist'); } } }); }
    },
    sees: {
      pagar: { h: 3.2, valgus: { taevas: 0xfff0d8, maa: 0x7a5a40 }, tee(K) {
        const G = () => K.G, o = K.o, { M, pane, kast, silt, tuba } = Kit(K), H = 3.2;
        tuba(-8.4, -8, -.8, .4, H, 0xe8d8b8, 0x8a6242, 0x6a3a2a);
        kast(TU, 1.6, 2.6, .08, -4.5, 1.3, .38);
        kast(PU, 4, 1, .8, -5.6, .5, -6.2); kast(VA, 4.2, .08, 1, -5.6, 1.04, -6.2); K.takista(-7.7, 0, -6.7, -3.5, 1.2, -5.7);
        for (let i = 0; i < 9; i++) { const x = -7.3 + i * .4; pane(new T.SphereGeometry(.14, 8, 5).scale(1.2, .6, .9), i % 3 == 2 ? 0xd8b070 : 0xb8742a, x, 1.18, -6.2, 0, i); }
        for (let j = 0; j < 3; j++) { kast(PU, 4, .06, .4, -5.6, 1.2 + j * .55, -7.75); for (let i = 0; i < 8; i++) pane(new T.SphereGeometry(.17, 8, 5).scale(1.4, .7, .8), [0x9a5a24, 0x6a3a18, 0xc8903a][(i + j) % 3], -7.3 + i * .5, 1.36 + j * .55, -7.75); }
        silt(0, 3, .38, -5.6, 2.9, -7.98);
        const bak = K.inimene({ x: -5.6, z: -7, a: 0, nimi: 'pagar Sirje', pose: 'seisab', jutt: ['kringel tuli just ahjust', 'leib on juuretisega. juuretis on vanem kui sina', 'kohv on kange, küsi piima', 'koogist jäi viimane tükk. vist'], look: { top: VA, hair: 0x8a5a30, age: 50, female: 1 } });
        if (G()?.item) Object.assign(G().item, { pk_kohv: { n: 'kohv', joob: -6, make: () => new T.Mesh(new T.CylinderGeometry(.045, .035, .1, 8), K.mat(VA)) }, pk_kringel: { n: 'kringlitükk', sook: 1, make: () => new T.Mesh(new T.TorusGeometry(.07, .03, 6, 10), K.mat(0xb8742a)) } });
        for (const [id, x, label, hind, ese, utle] of [['kohv', -6.6, 'Joo kohvi (2 €)', 2, 'pk_kohv', 'silmad lahti. mõlemad'], ['kringel', -4.6, 'Söö kringlit (2 €)', 2, 'pk_kringel', 'rosin! võit']])
          K.tegu({ id, x, z: -4.8, r: 1, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(bak, 'raha enne, puru pärast', 2); g.drink(ese); g.say(g.P, utle, 2.4); (o.kohvik ||= {})[id] = 1; if (o.kohvik.kohv && o.kohvik.kringel && !o.kohvikKoik) { o.kohvikKoik = 1; g.add(70, 'pidasid korraliku kohvipausi'); } } });
        for (const z of [-4.6, -1.8]) { K.asi('laud_ymar', -2.2, z, 0, {}); K.asi('taburet', -2.2, z - .85, 0, {}); K.iste(-2.2, z - .85, 0, { h: .45 }); }
        K.inimene({ x: -1.9, z: -3.3, a: -2.6, nimi: 'kohvikukunde Jüri', pose: 'seisab', jutt: ['ma ootan bussi aastast kaks tuhat', 'siin on soe', 'kringel on parem kui naabri oma'], look: { top: 0x3a5a4a, hair: 0x9a9a9a, age: 63 } });
        K.valgus(-4.5, H - .3, -4, 0xffdca8, 8, 11);
        K.uks(-4.5, .4, PI, { to: null, label: 'Mine tänavale', w: 1.6 });
      } },
      raamat: { h: 3.2, valgus: { taevas: 0xfff4e0, maa: 0x5a4a38 }, tee(K) {
        const G = () => K.G, o = K.o, { M, pane, kast, silt, tuba } = Kit(K), H = 3.2;
        tuba(-16, -8, -9, .4, H, 0xd8d0b4, 0x6a4a32, 0x3a4a32);
        kast(TU, 1.6, 2.6, .08, -12.5, 1.3, .38);
        const VARV = [0x8a2a2c, 0x2e4a6a, 0x4a6a32, 0xc89a30, 0x5a3a5a, 0xd8d0c0];
        const riiul = (x, z, a) => { const c = Math.cos(a), s = Math.sin(a), k = (m, w, h, d, u, y, v) => kast(m, w, h, d, x + c * u + s * v, y, z - s * u + c * v, a); k(TU, 3, 2.3, .08, 0, 1.15, -.2); for (let j = 0; j < 4; j++) { k(PU, 3, .06, .42, 0, .2 + j * .55, 0); for (let i = 0; i < 17; i++) k(VARV[(i * 5 + j * 3 + (x > -12 ? 1 : 0)) % 6], .13, .34 + (i * 7 + j) % 4 * .04, .26, -1.36 + i * .17, .42 + j * .55 + (i * 7 + j) % 4 * .02, 0); } K.kastR(x, z, a, 1.52, .24, 0, 2.3, null); };
        riiul(-14, -7.7, 0); riiul(-10.8, -7.7, 0); riiul(-15.7, -4.6, H2); silt(1, 2.6, .33, -12.4, 2.75, -7.98);
        K.asi('laud', -11.2, -3.6, 0, {}); for (let i = 0; i < 6; i++) kast(VARV[i], .26, .05 + i % 2 * .04, .34, -11.7 + i % 3 * .45, .82 + (i / 3 | 0) * .08, -3.6, i * .3);
        const mari = K.inimene({ x: -9.8, z: -5.6, a: -.9, nimi: 'raamatumüüja Mari', pose: 'seisab', jutt: ['krimkad on vasakul', 'see raamat lõpeb halvasti. osta', 'siin ei loeta püsti üle tunni'], look: { top: 0x2e4a6a, hair: 0x3a2a1a, glasses: 1, age: 38, female: 1 } });
        K.tegu({ id: 'loe', x: -14, z: -6.5, r: 1.3, label: 'Sirvi raamatut', fn: () => { const g = G(), n = o.loe = (o.loe || 0) + 1; g.say(g.P, ['«Opel ja meri». kurb', '«101 kurgisuppi». mitte täna', '«Kuidas jääda kaineks». tühjad lehed', '«Põltsamaa lossi kummitus». peatükk 2 puudu'][(n - 1) % 4], 3); if (n == 4) g.add(50, 'lugesid neli raamatut. kaaned'); } });
        K.tegu({ id: 'kaart', x: -11.2, z: -2.4, r: 1.1, label: 'Osta postkaart (1 €)', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(mari, 'üks euro', 2); g.fx?.('cash'); g.say(mari, K.pick(['emale saada. ta ootab', 'pildil on roosid', 'mark on eraldi mure']), 2.4); if (!o.kaart) { o.kaart = 1; g.add(30, 'ostsid Põltsamaa postkaardi'); } } });
        K.asi('tugitool', -15, -1.4, H2, {}); K.iste(-14.95, -1.4, H2, { h: .45 });
        K.valgus(-12.5, H - .3, -4, 0xffe8c0, 8, 11);
        K.uks(-12.5, .4, PI, { to: null, label: 'Mine tänavale', w: 1.6 });
      } },
      raud: { h: 3.2, valgus: { taevas: 0xf0f4ff, maa: 0x5a5a56 }, tee(K) {
        const G = () => K.G, o = K.o, { M, pane, kast, silt, tuba } = Kit(K), H = 3.2;
        tuba(8, -9, 19, .4, H, 0xc8ccd0, 0x7a7872, 0x35607a);
        kast(TU, 1.6, 2.6, .08, 13.4, 1.3, .38);
        for (const x of [10.6, 16]) { kast(TU, .1, 2, 3.6, x, 1, -5.2); for (let j = 0; j < 3; j++) { kast(ME, .8, .05, 3.6, x, .35 + j * .65, -5.2); for (let i = 0; i < 8; i++) for (const s of [-.24, .24]) { const y = .5 + j * .65, z = -6.7 + i * .43, q = (i + j * 3 + (s > 0 ? 1 : 0)) % 4; if (q == 0) pane(new T.CylinderGeometry(.12, .12, .24, 8), KA, x + s, y, z); else if (q == 1) kast(KU, .24, .2, .3, x + s, y, z); else if (q == 2) pane(new T.TorusGeometry(.11, .035, 5, 10), 0x2a2a2e, x + s, y + .02, z, H2); else kast(SI, .26, .28, .18, x + s, y + .04, z); } } K.takista(x - .45, 0, -7, x + .45, 2.1, -3.4); }
        for (let i = 0; i < 5; i++) { const x = 9.2 + i * .45; kast(PU, .05, 1.5, .05, x, .95, -8.85); kast(ME, .3, i % 2 ? .08 : .34, .05, x, i % 2 ? 1.72 : .3, -8.82); }
        kast(PU, 2.6, 1, .8, 16.6, .5, -8); kast(ME, 2.8, .08, 1, 16.6, 1.04, -8); K.takista(15.2, 0, -8.5, 18, 1.2, -7.4); silt(2, 3.4, .43, 13.4, 2.75, -8.98);
        const ants = K.inimene({ x: 16.6, z: -8.7, a: 0, nimi: 'raudvara Ants', pose: 'seisab', jutt: ['kõik on. kus, seda ma ei tea', 'see polt käib igale opelile', 'teip lahendab kõik', 'mutreid loen kaalu järgi'], look: { top: 0x35607a, hair: 0x7a7a7a, age: 59 } });
        K.tegu({ id: 'teip', x: 16.6, z: -6.4, r: 1.2, label: 'Osta teipi (3 €)', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(ants, 'teip ei ole tasuta', 2); g.fx?.('cash'); g.say(ants, K.pick(['nüüd on summuti korras', 'hoiab ka abielu', 'rull on pikem kui Kesk tänav']), 2.4); if (!o.teip) { o.teip = 1; g.add(40, 'ostsid universaalse teibi'); } } });
        K.tegu({ id: 'polt', x: 9, z: -4.6, r: 1.2, label: 'Otsi õiget polti', fn: () => { const g = G(), n = o.polt = (o.polt || 0) + 1; g.fx?.('clank'); g.say(g.P, ['liiga pikk', 'liiga lühike', 'vale keere', 'SEE ON TA. Opel rõõmustab'][(n - 1) % 4], 2.2); if (n == 4) g.add(60, 'leidsid õige poldi'); } });
        K.tegu({ id: 'haamer', x: 10, z: -7.8, r: 1.1, label: 'Proovi haamrit', fn: () => { const g = G(); g.fx?.('hit'); g.say(g.P, 'kopp kopp', 1.4); g.hiljem?.(1.4, () => g.say(ants, K.pick(['riiul pole proov', 'pöial alles v', 'ostad v lihtsalt peksad']), 2.4)); } });
        K.valgus(11, H - .3, -4, 0xf4f8ff, 7, 11); K.valgus(16.5, H - .3, -4, 0xf4f8ff, 7, 11);
        K.uks(13.4, .4, PI, { to: null, label: 'Mine tänavale', w: 1.6 });
      } }
    }
  });
}
