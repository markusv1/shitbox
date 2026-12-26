// Suure-Jaani Kappide muuseum: the composers' wooden house on Tallinna tänav with a plaque and a garden bench; inside the music room with the grand piano and a study. Frame: the front door, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd8b868, VA = 0xf0ece0, PU = 0x7a4a2a, TU = 0x2c241c, KAT = 0x7a3a30, KL = 0x34505e;
  const P = [[6.5, -14.5], [6.9, 0], [-6.8, 0], [-6.8, -10.5], [1.2, -10.7], [1.4, -14.4]];
  const abi = K => {
    const M = c => K.mat(c), o = K.o, G = () => K.G;
    const kast = (c, x, y, z, w, h, d, s = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), s);
    const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
    const jutud = (k, l, p, t) => () => { const n = o[k] = (o[k] || 0) + 1; G().say(G().P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c241c', fg = '#f4ecd8') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const ruum = (x0, z0, x1, z1, h, p, s) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      K.pind(x0, z0, x1, z1, 0); kast(p, cx, -.2, cz, w, .2, d); kast(VA, cx, h, cz, w, .12, d);
      kast(s, cx, 0, z0 - .1, w + .4, h, .2, true); kast(s, cx, 0, z1 + .1, w + .4, h, .2, true); kast(s, x0 - .1, 0, cz, .2, h, d, true); kast(s, x1 + .1, 0, cz, .2, h, d, true); };
    const aken = (x, y, z, ry) => { const q = new T.Group(); q.position.set(x, y, z); q.rotation.y = ry; K.g.add(q);
      for (const [c, w, h, d] of [[VA, 1.2, 1.5, .03], [KL, 1.04, 1.34, .05], [VA, .06, 1.34, .07], [VA, 1.04, .06, .07]]) K.mesh(new T.BoxGeometry(w, h, d), M(c), 0, 0, 0, q); };
    return { M, o, G, kast, punkt, tegu, jutud, silt, ruum, aken };
  };
  const portree = (A, x, y, z, ry, i) => { const g = A.silt('', .7, .9, x, y, z, ry, '#5a4020'); const c = [[0x2a2a30, 0xc8c8c8], [0x3a2a20, 0x6a4a30], [0x202838, 0x2a2018]][i];
    const s = Math.sin(ry), k = Math.cos(ry); A.kast(c[0], x + s * .02, y - .38, z + k * .02, .45 - Math.abs(s) * .43, .34, .45 - Math.abs(k) * .43); A.kast(0xe0b898, x + s * .025, y - .05, z + k * .025, .24 - Math.abs(s) * .22, .28, .24 - Math.abs(k) * .22); A.kast(c[1], x + s * .03, y + .2, z + k * .03, .28 - Math.abs(s) * .26, .1, .28 - Math.abs(k) * .26); return g; };
  Koht({
    id: 'suure_jaani_kappide_muuseum', nimi: 'Suure-Jaani Kappide muuseum', x: 43711.9, z: 98259.3, a: .873, r: 30, kaugus: 300, etak: [222276], takso: [43722, 98268, 2.47],
    valis(K) {
      const A = abi(K), { M, G, kast, punkt, tegu, jutud, silt, aken } = A, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      P.forEach(([x0, z0], i) => { const [x1, z1] = P[(i + 1) % P.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const at = (u, out) => [x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out];
        K.kastR(...at(L / 2, -.16), a, L / 2, .16, -1.6, 3.4, M(SEIN), true); K.kastR(...at(L / 2, .02), a, L / 2, .03, -1.6, .3, M(0x8a867a), false); K.kastR(...at(L / 2, .03), a, L / 2 + .05, .04, 3.15, 3.4, M(VA), false);
        for (const u of [0, L]) K.kastR(...at(u, .02), a, .09, .05, .3, 3.2, M(VA), false);
        const n = Math.floor((L - 1) / 2.6); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 2.6, [x, z] = at(u, .03); if (Math.hypot(x, z) > 1.5) aken(x, 1.75, z, Math.atan2(nx, nz)); } });
      { const s = new T.ShapeGeometry(new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(KAT), 0, 3.42, 0); }
      for (const q of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(13.9, .14, 6.2), M(KAT), 0, 4.75, -5.3 + q * 2.75); m.rotation.x = q * .47; }
      { const s = new T.Shape([new T.Vector2(-5.3, 0), new T.Vector2(5.3, 0), new T.Vector2(0, 2.7)]); for (const x of [-6.79, 6.75]) { const g = new T.ShapeGeometry(s); g.rotateY(x < 0 ? -H2 : H2); K.mesh(g, M(SEIN), x, 3.4, -5.3); } }
      kast(0x8a4a3a, -2.5, 5.2, -5.3, .6, 1.4, .6);
      kast(VA, 0, 0, .02, 1.4, 2.5, .05); kast(PU, 0, .04, .06, 1.14, 2.3, .04); kast(0xc9a640, .4, 1.1, .1, .08, .08, .05); K.uks(0, .05, 0, { to: 'saal', label: 'Astu muuseumisse', w: 1.2 });
      kast(0x9a958a, 0, Math.min(-.12, maa(0, .6) - .1), .6, 2, .12 - Math.min(0, maa(0, .6)), 1.1); K.pind(-1, .1, 1, 1.15, 0);
      silt('KAPPIDE MUUSEUM', 3.4, .5, 0, 2.95, .08);
      silt('heliloojate\nkodu', .9, .7, 1.7, 1.7, .08, 0, '#3a3a40', '#e8d8a0');
      tegu('tahvel', 1.7, .9, 'Loe tahvlit', jutud('tahvel', ['siin elasid heliloojad', 'terve suguvõsa oskas nooti', 'minu suguvõsa oskab signaali'], 20, 'lugesid muuseumi tahvlit'));
      { const x = -4.6, z = 2.2, y = maa(x, z); K.asi('pink', x, z, 0, { y, w: 2 }); K.iste(x, z, 0, { h: .45, y }); tegu('viis', x + 1.6, z + .3, 'Vilista viisi', jutud('viis', ['fiu fiu', 'see oli ühe auto signaal', 'aknast vaadati kurjalt'], 20, 'vilistasid heliloojate aias')); }
      { const x = 4.8, z = 2, y = maa(x, z); K.mesh(K.cyl(.05, .07, 5, 6), M(VA), x, y + 2.4, z); [0x2a5ab0, 0x181818, 0xf4f4f4].forEach((c, i) => kast(c, x + .65, y + 4.55 - i * .25, z, 1.2, .25, .03)); K.ring(x, z, .1, y - .3, y + 4); }
    },
    sees: {
      saal: { tee(K) {
        const A = abi(K), { M, o, G, kast, punkt, tegu, jutud, ruum, aken, silt } = A;
        ruum(-6.2, -9.8, 3, -.4, 3.1, 0xa87a4a, 0xd8cca8);
        K.uks(0, -.42, PI, { to: null, label: 'Mine välja' }); kast(PU, 0, 0, -.42, 1.1, 2.3, .04);
        K.uks(2.98, -6, -H2, { to: 'tuba', label: 'Mine töötuppa' }); kast(PU, 2.98, 0, -6, .04, 2.3, 1.1);
        for (const x of [-4.2, -2]) aken(x, 1.7, -.42, PI);
        kast(0x7a2a2a, -2.6, 0, -6, 4.4, .015, 3.6);
        { const x = -3.4, z = -6.6; kast(0x101014, x, .72, z, 1.6, .28, 2.1, true); for (const [a, b] of [[-.65, .85], [.65, .85], [0, -.9]]) kast(0x101014, x + a, 0, z + b, .14, .72, .14);
          kast(0x101014, x, .72, z + 1.2, 1.6, .1, .34); kast(VA, x, .83, z + 1.24, 1.4, .02, .22); for (let i = 0; i < 9; i++) if (i % 7 != 2 && i % 7 != 6) kast(0x101014, x - .62 + i * .155, .85, z + 1.19, .07, .02, .12);
          const kaas = K.mesh(new T.BoxGeometry(1.5, .04, 1.7), M(0x181820), x - .25, 1.45, z - .15); kaas.rotation.z = .6; kast(0x101014, x + .35, 1, z, .04, .8, .04); kast(TU, x, 0, z + 1.85, .9, .5, .4);
          K.takista(x - .8, 0, z + 1, x + .8, .9, z + 1.4);
          const noot = new T.Group(); for (let i = 0; i < 5; i++) { const n = new T.Group(); K.mesh(new T.SphereGeometry(.07, 6, 5), M(0x202020), 0, 0, 0, n); K.mesh(new T.BoxGeometry(.02, .26, .02), M(0x202020), .06, .13, 0, n); noot.add(n); } K.g.add(noot); K.lahti(noot); noot.visible = false; let t0 = 0;
          K.tick(dt => { if (t0 <= 0) return; t0 -= dt; noot.visible = t0 > 0; noot.children.forEach((n, i) => n.position.set(x - .6 + i * .3 + Math.sin(t0 * 2 + i) * .1, 1.5 + ((3 - t0) * .35 + i * .17) % 1.1, z + .4)); });
          tegu('klaver', x + 1.3, z + 1.7, 'Mängi klaverit', () => { const n = o.klaver = (o.klaver || 0) + 1; t0 = 3; G().say(G().P, ['pling. plong', 'kirbuvalss. ainus mis oskan', 'must klahv kinni', 'PÄRIS KONTSERT'][(n - 1) % 4], 2.4); if (n == 4) punkt('kontsert', 80, 'andsid heliloojate klaveril kontserdi'); }, 1.5); }
        [-5.2, -3.4, -1.6].forEach((x, i) => portree(A, x, 1.9, -9.76, 0, i));
        tegu('pildid', -1.6, -8.9, 'Vaata portreesid', jutud('pildid', ['kõigil tõsine nägu', 'see vaatab mu sõrmi', 'üks noogutas vist'], 20, 'vaatasid heliloojate portreed üle'));
        { const x = -5.7, z = -3.4; kast(PU, x, 0, z, .6, 1.1, 1.3, true); kast(0x2a2a2a, x, 1.1, z, .45, .1, .45); K.mesh(new T.CylinderGeometry(.45, .08, .6, 10, 1, true), K.mat(0xc9a640, { side: T.DoubleSide }), x + .15, 1.55, z).rotation.z = -.7;
          tegu('grammofon', x + 1, z, 'Keera grammofoni', jutud('gramm', ['krõps. kohin. koor', 'plaat hüppab. koor kordab', 'vana lugu. paremini tehtud kui raadios'], 30, 'kuulasid grammofoni')); }
        for (const z of [-2.6, -4]) { K.asi('tool', 1.6, z, -H2); K.iste(1.6, z, -H2, { h: .45 }); }
        K.inimene({ x: 1.8, z: -8.4, a: -.7, nimi: 'giid Õie', pose: 'seisab', jutt: ['klaverit tohib, õrnalt', 'jalad puhtaks', 'heliloojaid oli siin mitu', 'ei, tümpsu nad ei kirjutanud'], look: { top: 0x3a4a6a, hair: 0xb8b8b8, age: 66, female: 1 } });
        K.valgus(-2, 2.8, -5, 0xffe2b0, 8, 9);
      } },
      tuba: { tee(K) {
        const A = abi(K), { M, G, kast, punkt, tegu, jutud, ruum, aken, silt } = A;
        ruum(3, -9.8, 6.3, -.4, 3, 0x946a42, 0x9aa888);
        K.uks(3.02, -6, H2, { to: 'saal', label: 'Tagasi saali' }); kast(PU, 3.02, 0, -6, .04, 2.3, 1.1);
        aken(4.6, 1.7, -.42, PI);
        K.asi('kirjutuslaud', 4.6, -9.2, 0); kast(VA, 4.4, .78, -9.1, .3, .012, .4); kast(VA, 4.85, .78, -9.2, .3, .012, .4);
        tegu('noot', 4.6, -8.3, 'Kirjuta noot', jutud('noot', ['üks noot olemas', 'teine läks viltu', 'sümfoonia "Opel". pooleli'], 40, 'kirjutasid töölaual poole sümfooniat'));
        K.asi('raamaturiiul', 5.95, -3.4, -H2); tegu('raamat', 5.1, -3.4, 'Sirvi noote', jutud('sirvi', ['palju täppe', 'tagurpidi sama ilus', 'koorilaulud. keegi ei karju'], 20, 'sirvisid noote'));
        K.asi('tugitool', 5.6, -6.6, -H2); K.iste(5.6, -6.6, -H2, { h: .42 });
        { const x = 3.5, z = -8.4; kast(PU, x, 0, z, .5, .7, .5, true); K.mesh(new T.ConeGeometry(.14, .4, 4), M(TU), x, .9, z); const v = K.mesh(new T.BoxGeometry(.02, .34, .02), M(0xc9a640), x + .1, .95, z); K.lahti(v); let t0 = 0; K.tick((dt, t) => { if (t0 > 0) { t0 -= dt; v.rotation.x = Math.sin(t * 6) * .5; } });
          tegu('metronoom', x + .8, z + .5, 'Käivita metronoom', () => { t0 = 6; G().say(G().P, K.pick(['tiks. taks', 'kiirem kui mu süda', 'ei pea rütmi. tema ka mitte']), 2.4); punkt('tiks', 20, 'käivitasid metronoomi'); }); }
        silt('mitte istuda\n(toolil istu)', 1, .6, 6.26, 1.9, -6.6, -H2);
        K.valgus(4.6, 2.6, -6, 0xffdca0, 6, 7);
      } }
    }, tapp: []
  });
}
