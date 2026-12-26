// Räpina Miikaeli kirik: the big white church of 1785 by the dam lake, west front with a gable and two wooden figures, slender tower with a dark red baroque spire; inside the altar with columns, pulpit, organ and pews. Frame: the middle of the nave, +x east, the door at -x.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf3f0e6, KR = 0xe6dcc0, TE = 0x6e3428, PU = 0x5a3822, TU = 0x33261c, KU = 0xc9a03a, KL = 0x3c4a58, SE = 0xdcc390, PK = 0xc9c6b4, HA = 0x9a968c;
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const geo = (g, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(g, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const sil = (c, x, y, z, r0, r1, h, n = 8, ry = 0) => geo(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z, 0, ry);
    const kaar = (c, x, y, z, ry, w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, PI, false); s.lineTo(-w / 2, 0); return geo(new T.ShapeGeometry(s, 8), c, x, y, z, 0, ry); };
    const aken = (x, y, z, ry, w, h, raam = VA) => { const dx = Math.sin(ry), dz = Math.cos(ry); kaar(raam, x + dx * .02, y - .12, z + dz * .02, ry, w + .24, h + .24); kaar(KL, x + dx * .05, y, z + dz * .05, ry, w, h); geo(new T.BoxGeometry(.06, h - .05, .02), raam, x + dx * .07, y + h / 2, z + dz * .07, 0, ry); for (let i = 1; i < 4; i++) geo(new T.BoxGeometry(w, .05, .02), raam, x + dx * .07, y + i * (h - w / 2) / 3, z + dz * .07, 0, ry); };
    const kolm = (c, l) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l.flat(), 3)); g.computeVertexNormals(); K.mesh(g, K.mat(c, { side: T.DoubleSide })); };
    const G = () => K.G, o = K.o, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    return { M, kast, geo, sil, kaar, aken, kolm, G, o, punkt, tegu };
  };
  Koht({
    id: 'rapina_kirik', nimi: 'Räpina Miikaeli kirik', x: 161828, z: 142942, a: .144, r: 34, kaugus: 500, etak: [697580], takso: [161776.8, 142939.1, 1.71],
    valis(K) {
      const { M, kast, geo, sil, kaar, aken, kolm, G, o, punkt, tegu } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      for (const [x0, x1, z0, z1, h] of [[-22.4, 15.8, -7.8, 8.6, 9.6], [15.8, 22.1, -5.6, 6.1, 5.4]]) { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; kast(VA, cx, -1.2, cz, w, h + 1.2, d, true); kast(HA, cx, -1.2, cz, w + .16, 1.7, d + .16); kast(KR, cx, h - .3, cz, w + .5, .35, d + .5); }
      const viil = (x0, x1, z0, z1, y, h, i0, i1) => { const z = (z0 + z1) / 2, A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0], R = [x0 + i0, y + h, z], S = [x1 - i1, y + h, z]; kolm(TE, [A, B, S, A, S, R, C, D, R, C, R, S, B, C, S, D, A, R]); };
      viil(-22.4, 16.3, -8.3, 9.1, 9.6, 5.2, 0, 6); viil(15.8, 22.5, -6, 6.5, 5.4, 2.8, 0, 3.5);
      for (const [z, ry, n] of [[-7.8, PI, -1], [8.6, 0, 1]]) for (let i = 0; i < 6; i++) { const x = -17.2 + i * 5.9; aken(x, 2.6, z, ry, 1.6, 5); if (i < 5) kast(KR, x + 2.95, .5, z + n * .08, .6, 8.8, .16); }
      for (const z of [-3, 3.5]) aken(22.12, 1.8, z, H2, 1, 2.4);
      const X = -22.45, z0 = .4;
      for (const z of [-7.4, -3.4, 4.2, 8.2]) { kast(KR, X - .06, .5, z, .2, 8.6, .8); kast(VA, X - .12, 9, z, .3, .4, 1.05); }
      kast(KR, X, 9.3, z0, .5, .5, 17); 
      kolm(VA, [[X, 9.7, -6], [X, 9.7, 6.8], [X, 14.2, 3.2], [X, 9.7, -6], [X, 14.2, 3.2], [X, 14.2, -2.4]]); kolm(VA, [[X + .5, 9.7, -6], [X + .5, 9.7, 6.8], [X + .5, 14.2, 3.2], [X + .5, 9.7, -6], [X + .5, 14.2, 3.2], [X + .5, 14.2, -2.4]]);
      for (const s of [-1, 1]) { const g = geo(new T.TorusGeometry(.7, .18, 5, 14, PI * 1.5), KR, X - .05, 10.5, z0 + s * 5.6, 0, H2); g.scale.set(s, 1, 1); sil(VA, X, 9.7, z0 + s * 7.7, .3, .22, .9, 6); geo(new T.SphereGeometry(.28, 8, 6), KR, X, 10.85, z0 + s * 7.7); }
      const tx = -19.6;
      kast(VA, tx, 9.6, z0, 6, 12.6, 6); for (const y of [14.4, 22.1]) kast(KR, tx, y, z0, 6.5, .4, 6.5); for (const a of [-1, 1]) for (const b of [-1, 1]) kast(KR, tx + a * 2.8, 14.8, z0 + b * 2.8, .5, 7.3, .5);
      for (const [dx, dz, ry] of [[-3.02, 0, -H2], [3.02, 0, H2], [0, -3.02, PI], [0, 3.02, 0]]) { aken(tx + dx, 16.4, z0 + dz, ry, 1.6, 4.2); const k = geo(new T.CircleGeometry(.55, 14), KL, tx + dx * 1.015, 13, z0 + dz * 1.015, 0, ry); void k; }
      sil(TE, tx, 22.5, z0, 4.4, 2.9, 1.3, 4, PI / 4); sil(TE, tx, 23.8, z0, 2.9, 2.1, 1.6, 8);
      sil(VA, tx, 25.4, z0, 1.9, 1.9, 3.6, 8); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8; kaar(KL, tx + Math.sin(a) * 1.78, 26, z0 + Math.cos(a) * 1.78, a, .75, 2.4); }
      sil(KR, tx, 29, z0, 2.2, 2.2, .3, 8); sil(TE, tx, 29.3, z0, 2.2, 1, 1.5, 8); sil(TE, tx, 30.8, z0, 1.2, .08, 13, 8); geo(new T.SphereGeometry(.42, 8, 6), KU, tx, 44, z0); kast(KU, tx, 44.2, z0, .07, 1.2, .07); kast(KU, tx, 45.2, z0, .08, .45, .9);
      kaar(KR, X - .03, 0, z0, -H2, 3, 4.7); kaar(PU, X - .06, 0, z0, -H2, 2.2, 4); kast(TU, X - .09, 0, z0, .03, 3, .06); for (const s of [-.25, .25]) geo(new T.SphereGeometry(.07, 6, 5), KU, X - .12, 1.3, z0 + s);
      kast(KU, X - .1, 5.1, z0, .1, 1, .14); kast(KU, X - .1, 5.65, z0, .1, .14, .6); aken(X, 6.4, z0, -H2, 1.4, 2.6); for (const z of [-5.4, 6.2]) aken(X, 2.6, z, -H2, 1.5, 4.6);
      [-1, 1].forEach(s => { const z = z0 + s * 2.35, x = X - .55; kast(HA, x, 0, z, .7, .9, .7, true); sil(PK, x, .9, z, .34, .17, 1.3); geo(new T.SphereGeometry(.17, 8, 6), PK, x, 2.4, z); kast(PK, x - .1, 1.75, z - s * .12, .3, .12, .28);
        if (s < 0) { kast(TU, x - .2, .95, z - .35, .06, 1.3, .06); kast(TU, x - .2, 1.9, z - .35, .06, .06, .4); geo(new T.TorusGeometry(.2, .03, 4, 10, PI), TU, x - .2, 1.15, z - .35, 0, H2, PI); } else geo(new T.SphereGeometry(.09, 8, 6), 0xb03a3a, x - .28, 1.9, z); });
      K.pind(-23.9, z0 - 1.6, -22.4, z0 + 1.6, .08); kast(HA, -23.2, -.2, z0, 1.5, .28, 3.4);
      K.uks(-22.65, z0, -H2, { to: 'saal', label: 'Astu kirikusse', w: 2 });
      tegu('kujud', -24.6, z0 - 2.4, 'Vaata kujusid', () => { const g = G(), n = o.kujud = (o.kujud || 0) + 1; g.say(g.P, ['see ankruga on Lootus', 'käsi südamel on Armastus', 'Usk on ukse kohal. ma ei leidnud enne', 'Boge, sina võiksid olla Lootus. ankur on juba'][(n - 1) % 4], 2.8); punkt('kujud', 40, 'uurisid kiriku puukujusid'); }, maa(-24.6, z0 - 2.4));
      tegu('torn', -26, z0 + 2.5, 'Vaata torni', () => { const g = G(); g.say(g.P, K.pick(['kukk on üleval. tema ei karda', 'kael jäi kangeks', 'varem oli torn lühem. nagu mina']), 2.4); punkt('torn', 20, 'vahtisid Räpina torni'); }, maa(-26, z0 + 2.5));
      for (const s of [-1, 1]) { const x = -27, z = z0 + s * 5.5, y = maa(x, z); K.asi('rongipink', x, z, -H2, { y, w: 2 }); K.iste(x, z, -H2, { h: .45, y }); const zz = z0 + s * 3.4, yy = maa(-25.5, zz); sil(TU, -25.5, yy, zz, .08, .06, 3, 6); geo(new T.SphereGeometry(.2, 8, 6), K.mat(0xfff0c0, { emissive: 0x8a7a40 }), -25.5, yy + 3.15, zz); K.ring(-25.5, zz, .14, yy, yy + 3); }
    },
    kauge(K) {
      const b = (c, x, y, z, w, h, d) => K.mesh(new T.BoxGeometry(w, h, d), K.mat(c), x, y + h / 2, z);
      b(VA, -3, 0, .4, 38, 9.6, 16.4); b(TE, -5, 9.6, .4, 32, 3.5, 9); b(VA, -19.6, 9, .4, 6, 20, 6); K.mesh(new T.ConeGeometry(2.4, 15, 8), K.mat(TE), -19.6, 36.5, .4);
    },
    sees: {
      saal: { h: 9, valgus: { taevas: 0xfdf6e8, maa: 0x8a7a60, jou: 1.05 }, tee(K) {
        const { M, kast, geo, sil, kaar, aken, G, o, punkt, tegu } = abi(K);
        K.pind(-21.8, -7.2, 15.2, 8, 0); kast(0x8a6a48, -3.3, -.2, .4, 37.2, .2, 15.4); kast(0xa83a30, -5, 0, .4, 30, .012, 1.8);
        for (const [x, z, w, d] of [[-3.3, -7.3, 37.2, .2], [-3.3, 8.1, 37.2, .2], [-21.9, .4, .2, 15.4], [15.3, .4, .2, 15.4]]) kast(SE, x, 0, z, w, 9, d, true);
        kast(0xb8d4e4, -3.3, 9, .4, 37.4, .15, 15.6); for (let x = -18; x <= 12; x += 6) { kast(VA, x, 8.75, .4, .3, .25, 15.4); for (const z of [-7, 7.8]) kast(VA, x, 8.2, z, .3, .6, .4); }
        for (let i = 0; i < 5; i++) { const x = -15 + i * 5.9; for (const [z, ry] of [[-7.19, 0], [7.99, PI]]) { const dz = Math.cos(ry); kaar(VA, x, 2.3, z, ry, 1.9, 5.3); kaar(K.mat(0xdcecf4, { emissive: 0x6a7880 }), x, 2.42, z + dz * .02, ry, 1.6, 5); kast(VA, x, 2.42, z + dz * .04, .06, 4.9, .02); for (let k = 1; k < 4; k++) kast(VA, x, 2.42 + k * 1.3, z + dz * .04, 1.6, .05, .02); } }
        kaar(PU, -21.78, 0, .4, H2, 2.2, 3.4); K.uks(-21.8, .4, H2, { to: null });
        for (const z of [-4.6, -2.3, 3.1, 5.4]) { const s = Math.abs(z - .4) < 3; sil(VA, s ? 14.3 : 15, .9, z, .28, .24, 5.6, 10); kast(VA, s ? 14.3 : 15, 0, z, .7, .9, .7); kast(KU, s ? 14.3 : 15, 6.5, z, .66, .4, .66); }
        kast(VA, 14.7, 6.9, .4, 1.2, .5, 11); kast(VA, 14.75, 7.4, .4, 1.1, .35, 6.4); for (const z of [-3.45, 4.25]) for (const y of [1.2, 4]) kast(VA, 15.17, y, z, .06, 2.4, 1.4);
        kaar(KU, 15.18, 2.2, .4, -H2, 3.4, 4.5); kaar(0x2a3444, 15.16, 2.35, .4, -H2, 3.1, 4.2);
        const fig = (x, y, z, c, h) => { sil(c, x, y, z, h * .22, h * .09, h, 6); geo(new T.SphereGeometry(h * .13, 8, 6), 0xd8b090, x, y + h * 1.1, z); };
        fig(15.05, 3.2, .1, 0xe8e0d0, 1.8); fig(15.05, 2.9, 1.3, 0xa03838, 1.1); kaar(0xf0d890, 15.14, 4.6, .4, -H2, 1.1, 1.3);
        kast(TU, 15.12, 1.3, .4, .06, .8, 2.6); kast(0xe0d8c8, 15.07, 1.5, .4, .04, .3, 1.6);
        geo(new T.ConeGeometry(.8, .7, 3), KU, 14.6, 8.2, .4, 0, H2); for (let i = 0; i < 12; i++) geo(new T.BoxGeometry(.04, 1.7, .08), KU, 14.95, 8.2, .4, i * PI / 12);
        kast(VA, 14.4, 0, .4, 1.1, 1.15, 2.8, true); kast(0xfaf8f0, 14.35, 1.15, .4, 1.25, .06, 3); kast(KU, 14.4, 1.21, .4, .08, .7, .08); kast(KU, 14.4, 1.66, .4, .08, .08, .4);
        for (const z of [-.7, 1.5]) for (const dz of [-.15, 0, .15]) { kast(KU, 14.2, 1.21, z + dz, .04, .25, .04); kast(0xfff8d0, 14.2, 1.46, z + dz, .05, .2, .05); }
        const piire = (x0, z0, x1, z1) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / .3); for (let i = 0; i <= n; i++) sil(VA, x0 + (x1 - x0) * i / n, 0, z0 + (z1 - z0) * i / n, .06, .04, .75, 6); kast(VA, (x0 + x1) / 2, .75, (z0 + z1) / 2, Math.abs(x1 - x0) + .14, .1, Math.abs(z1 - z0) + .14); K.takista(Math.min(x0, x1) - .07, 0, Math.min(z0, z1) - .07, Math.max(x0, x1) + .07, .85, Math.max(z0, z1) + .07); };
        piire(12.2, -2.2, 12.2, -.4); piire(12.2, 1.2, 12.2, 3); piire(12.2, -2.2, 14, -2.2); piire(12.2, 3, 14, 3);
        { const x = 11.2, z = -4.9; kast(VA, x, 0, z, .5, 2, .5, true); sil(0xe4dcc4, x, 1.9, z, .35, .95, .5, 8); sil(0xe4dcc4, x, 2.4, z, .95, 1, 1.2, 8); sil(KU, x, 2.35, z, 1.02, 1.02, .1, 8); sil(KU, x, 3.55, z, 1.06, 1.06, .1, 8); for (let i = 0; i < 5; i++) geo(new T.SphereGeometry(.14, 6, 5), KU, x - .97 * Math.cos(i * .7 - 1.4), 2.9, z + .97 * Math.sin(i * .7 - 1.4) + .03);
          sil(0xe4dcc4, x, 5.4, z, 1.15, .9, .35, 8); sil(0x8ab0d0, x, 5.36, z, 1.05, 1.05, .04, 8); sil(KU, x, 5.75, z, .5, .05, .6, 8); kast(0xe4dcc4, x, 3.6, z - 1.1, 1, 1.8, .2); for (let i = 0; i < 7; i++) kast(0xd8d0b8, x + 2.2 - i * .25, i * .34, z - 1.6, .3, .34, .9); K.takista(x - 1, 0, z - 2.1, x + 2.4, 3, z + 1);
          tegu('kantsel', x - 1.8, z + .3, 'Vaata kantslit', () => { const g = G(); g.say(g.P, K.pick(['kuldne ja ümmargune. nagu õllevaat, vabandust', 'sealt näeb kõiki kes tukuvad', 'Greg, ära mõtlegi sinna ronida']), 2.8); punkt('kantsel', 30, 'imetlesid vana kantslit'); }); }
        { const x = 11.2, z = 5.6; sil(VA, x, 0, z, .35, .18, .9, 8); sil(VA, x, .9, z, .2, .45, .25, 8); K.ring(x, z, .45, 0, 1.2);
          tegu('ristimine', x - 1.1, z, 'Vaata ristimisvaagnat', () => { const g = G(); g.say(g.P, K.pick(['valge marmor. käed taskus', 'vett ei joo. ma tean', 'ilus kingitus aastast 1905']), 2.4); punkt('vaagen', 20, 'vaatasid marmorist ristimiskivi'); }); }
        for (const x of [-9, 2, 10]) { kast(TU, x, 6.3, .4, .03, 2.7, .03); geo(new T.SphereGeometry(.28, 8, 6), KU, x, 6, .4); for (const [r, y, n] of [[.95, 5.8, 10], [.55, 6.4, 6]]) { geo(new T.TorusGeometry(r, .035, 4, 18), KU, x, y, .4, H2); for (let i = 0; i < n; i++) { const a = i / n * PI * 2; kast(0xf8f0d8, x + Math.cos(a) * r, y, .4 + Math.sin(a) * r, .05, .25, .05); geo(new T.SphereGeometry(.045, 5, 4), K.mat(0xffd060, { emissive: 0xc08020 }), x + Math.cos(a) * r, y + .3, .4 + Math.sin(a) * r); } } }
        for (let x = -12; x <= 8; x += 1.6) for (const s of [-1, 1]) { const z = .4 + s * 3.6; kast(PK, x, .42, z, .45, .08, 4.6); kast(PK, x - .26, .3, z, .08, .85, 4.6); for (const q of [-2.3, 2.3]) kast(PK, x - .05, 0, z + q, .6, .95, .1); K.takista(x - .32, 0, z - 2.35, x + .25, .95, z + 2.35); K.iste(x + .03, .4 + s * 1.7, H2, { h: .5 }); }
        kast(VA, -19.4, 4, .4, 4.8, .3, 15.4); for (const z of [-4, 4.8]) { sil(VA, -17.3, 0, z, .2, .2, 4, 8); K.ring(-17.3, z, .25, 0, 4); } kast(VA, -17.05, 4.3, .4, .12, 1, 15.4);
        kast(0x6a8aa0, -20.9, 4.3, .4, 1.4, 1.2, 6.4); for (let i = 0; i < 21; i++) { const d = Math.abs(i - 10), h = 1.4 + (d < 3 ? 1.4 : d > 7 ? 1 : .2) - (d % 3) * .15; sil(0xc8ccd0, -20.5, 5.5, .4 + (i - 10) * .28, .09, .09, h, 6); } for (const z of [-2.9, -.8, 1.6, 3.7]) kast(VA, -20.6, 5.5, z, .5, 3, .18); kast(VA, -20.7, 8.4, .4, .8, .25, 6.8); for (const z of [-2.9, .4, 3.7]) geo(new T.SphereGeometry(.2, 8, 6), KU, -20.6, 8.8, z);
        tegu('orel', -15.6, .4, 'Kuula orelit', () => { const g = G(); g.fx?.('choir'); g.say(g.P, K.pick(['üks klahv, sada neliteist vilet', 'see tuli kõhtu', 'kaks tuhat vilet. Kerb vilistab ühega']), 2.8); punkt('orel', 60, 'kuulasid Räpina orelit'); });
        kast(TU, -14.5, 0, -5.4, .5, .9, 1.2, true); const leegid = [0, 1, 2, 3, 4, 5].map(i => { kast(0xf8f0d8, -14.5, .9, -5.85 + i * .18, .05, .18, .05); const m = new T.Mesh(new T.SphereGeometry(.04, 5, 4), K.mat(0xffd060, { emissive: 0xc08020 })); m.position.set(-14.5, 1.13, -5.85 + i * .18); K.g.add(m); K.lahti(m); return m; }); const sytti = () => leegid.forEach((m, i) => m.visible = i < (o.kyynal || 0)); sytti();
        tegu('kyynal', -13.5, -5.4, 'Süüta küünal (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'järgmine kord', 1.8); o.kyynal = Math.min(6, (o.kyynal || 0) + 1); sytti(); g.say(g.P, ['poistele', 'Opelile, et käima läheks', 'emale', 'iseendale ka', 'maksa ikka terveks', 'kõigile'][o.kyynal - 1], 2.4); punkt('kyynal', 40, 'süütasid küünla'); });
        kast(PU, -16.2, 0, 3, .5, 1, .5, true); kast(TU, -16.2, 1, 3, .3, .02, .06);
        const koster = K.inimene({ x: -13.6, z: 3.2, a: -H2, nimi: 'köster Aavo', pose: 'seisab', jutt: ['müts peast', 'saalkirik. võlve pole, ära otsi', 'see lagi on sinine, et taevast meenutada', 'korjanduskarp on aastast 1811. münt sobib ikka'], look: { top: 0x1c1c20, hair: 0xb8b8b8, glasses: 1, age: 69 } });
        tegu('karp', -16.2, 1.9, 'Pane münt karpi (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(koster, 'hea mõte loeb ka', 2); g.say(koster, K.pick(['aitäh, poeg', 'klõnks. ilus hääl', 'taevas paneb kirja']), 2.4); punkt('annetus', 50, 'annetasid kirikule'); });
        K.valgus(-12, 6, .4, 0xffedd0, 8, 16); K.valgus(3, 6, .4, 0xffedd0, 8, 16); K.valgus(12, 5, .4, 0xffedd0, 7, 12);
      } }
    }, tapp: []
  });
}
