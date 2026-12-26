// Räpina paberivabrik: pikk punane telliskivimaja kõrge korstnaga Võhandu kaldal, sees saab ise paberilehe teha. Frame: +z looks north to Pargi street.
{
  const T = THREE, PI = Math.PI;
  const TELLIS = 0x9c4a36, TUME = 0x6e3226, VALGE = 0xeee8d8, KATUS = 0x4a4a50, KLAAS = 0x34444e, KIVI = 0x8a857a, PUU = 0x7a5432, RAUD = 0x50565c, PABER = 0xf4efe0, MASS = 0xcfc6ac;
  const P = [[-3.6, -46.9], [20.3, -46.7], [20.2, -7], [33.7, -6.9], [33.5, 10.7], [19.3, 10.5], [19.4, 19.3], [11.7, 19.5], [11.8, 16.6], [.1, 16.7], [.1, 11.2], [-21.5, 11.2], [-21.5, 8.4], [-50.8, 8.9], [-85.4, 2.6], [-82.5, -15.3], [-50.8, -9], [-21.3, -9.1], [-21.6, -25.3], [-3.9, -25.4]];
  const viil = (K, x, z, a, l, w, y, h) => {
    const s = new T.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(0, h); const g = new T.ExtrudeGeometry(s, { depth: l * 2, bevelEnabled: false }); g.translate(0, 0, -l); g.rotateY(PI / 2);
    const m = K.mesh(g, K.mat(KATUS), x, y, z); m.rotation.y = a;
  };
  const KATUSED = [[9.5, 4, 0, 24.6, 10.4, 3.6], [8.4, -27, PI / 2, 20, 12.4, 3.6], [23, 2, 0, 11, 8.9, 3], [-36, 0, -.02, 15, 9.3, 3], [-67, -5.6, .181, 17.8, 9.4, 3], [-12.7, -17, PI / 2, 8.6, 9.2, 2.8], [-10, 1, 0, 11.5, 10.4, 3.4]];
  let SILT;
  const silt = K => SILT ||= K.tex(512, 128, g => { g.fillStyle = '#eee8d8'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#6e3226'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 118); g.fillStyle = '#3a1c14'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 62px Georgia,serif'; g.fillText('PABERIVABRIK', 256, 50, 480); g.font = '32px Georgia,serif'; g.fillText('paberit 1734. aastast', 256, 100, 480); });
  const tahvel = (K, x, y, z, a, w) => { const m = K.mesh(new T.PlaneGeometry(w, w / 4), silt(K), x, y, z); m.rotation.y = a; };

  Koht({
    id: 'rapina_paberivabrik', nimi: 'paberivabrik', x: 161650, z: 143240, a: -2.86, r: 92, kaugus: 700, etak: [694132], takso: [161651, 143214, 1.57],
    valis(K) {
      const o = K.o, G = () => K.G, M = c => K.mat(c), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const nurk = (x, y, z, geo, c, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz); return m; };
      const sees = (x, z) => { let s = 0; P.forEach((u, j) => { const v = P[(j + 1) % P.length]; if ((u[1] > z) != (v[1] > z) && x < u[0] + (z - u[1]) / (v[1] - u[1]) * (v[0] - u[0])) s ^= 1; }); return s; };
      P.forEach((p, i) => {
        const q = P[(i + 1) % P.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
        let nx = -dz / L, nz = dx / L; if (sees(mx + nx * .4, mz + nz * .4)) { nx = -nx; nz = -nz; }
        const ry = Math.atan2(nx, nz), at = (s, o) => [p[0] + dx * s / L + nx * o, p[1] + dz * s / L + nz * o], riba = (y0, y1, o, c, solid) => K.kastR(mx + nx * o, mz + nz * o, a, L / 2 + .04, .2, y0, y1, M(c), solid);
        riba(-5, 7.8, -.2, TELLIS, true); riba(-5, .6, -.16, KIVI, false); riba(3.8, 4.05, -.14, TUME, false); riba(7.5, 7.9, -.08, TUME, false);
        const n = Math.floor((L - .6) / 3.3);
        for (let k = 0; k < n; k++) {
          const s = L / 2 + (k - (n - 1) / 2) * 3.3, [wx] = at(s, 0), uks = Math.abs(mz - 19.4) < 1 && Math.abs(wx - 15.5) < 1.8;
          for (const y of [2.1, 5.7]) {
            if (uks && y < 4) continue;
            const b = (w, h, t, o, c, yy = y) => { const [x, z] = at(s, o); nurk(x, yy, z, new T.BoxGeometry(w, h, t), c, 0, ry); };
            b(1.4, 1.9, .08, .02, VALGE); b(1.2, 1.7, .08, .05, KLAAS); b(.06, 1.7, .04, .09, VALGE); b(1.2, .06, .04, .09, VALGE, y + .3); b(1.6, .26, .14, .04, TUME, y + 1.08); b(1.5, .12, .18, .06, KIVI, y - 1);
          }
          const [x, z] = at(s + 1.65, .02); if (k < n - 1) nurk(x, 3.5, z, new T.BoxGeometry(.4, 7.4, .12), TUME, 0, ry);
        }
      });
      for (const k of KATUSED) viil(K, k[0], k[1], k[2], k[3], k[4], 7.9, k[5]);
      box(14.3, 0, 19.4, 16.7, 3.2, 19.52, VALGE); for (const x of [14.45, 15.55]) box(x, 0, 19.52, x + 1, 2.9, 19.58, 0x3a5a44); for (const x of [15.35, 15.65]) nurk(x, 1.3, 19.62, new T.SphereGeometry(.05, 8, 6), 0xc8a040);
      box(13.8, -1, 19.4, 17.2, .12, 20.6, KIVI); K.pind(13.8, 19.4, 17.2, 20.6, .12);
      tahvel(K, 15.5, 4.3, 19.56, 0, 5);
      K.uks(15.5, 19.6, 0, { to: 'tsehh', label: 'Mine vabrikusse', w: 2, y: .12 });
      { const x = -40, z = -19; box(x - 2, -5, z - 2, x + 2, 3, z + 2, TELLIS, true); nurk(x, 14, z, new T.CylinderGeometry(.95, 1.55, 22, 14), TELLIS); for (const y of [20, 24]) nurk(x, y, z, new T.CylinderGeometry(1.2 - (y - 20) * .02, 1.2 - (y - 20) * .02, .5, 14), VALGE); nurk(x, 25.2, z, new T.CylinderGeometry(1.15, 1, .5, 14), TUME);
        const sm = new T.MeshBasicMaterial({ color: 0xd8d8d4, transparent: true, opacity: .4, depthWrite: false }), pahv = [0, 1, 2, 3, 4].map(i => { const m = K.mesh(new T.SphereGeometry(1, 7, 5), sm, x, 26, z); K.lahti(m); return m; });
        K.tick((dt, t) => pahv.forEach((m, i) => { const f = (t * .08 + i / 5) % 1; m.position.set(x + f * 7, 26 + f * 8, z + f * 2); m.scale.setScalar(.7 + f * 2.2); })); }
      for (const [x, z, y] of [[5, 18.4, 0], [6.6, 18.3, 0], [8.2, 18.4, 0], [5.8, 18.35, .9], [7.4, 18.35, .9]]) { box(x - .7, y, z - .55, x + .7, y + .9, z + .55, [0xb8a882, 0xc8c0a8, 0xa89870][(x * 3 | 0) % 3], y == 0); for (const q of [-.35, .35]) box(x + q - .03, y, z - .57, x + q + .03, y + .92, z + .57, RAUD); }
      for (const [x, z] of [[24, 12], [25.6, 12.2], [27.2, 11.9]]) { nurk(x, .7, z, new T.CylinderGeometry(.7, .7, 1.4, 14), PABER); nurk(x, 1.42, z, new T.CylinderGeometry(.15, .15, .04, 8), TUME); K.ring(x, z, .75, -1, 1.4); }
      const mees = K.inimene({ x: 11, z: 20.4, a: .2, nimi: 'vahetusmeister Enn', pose: 'seisab', jutt: ['vanim töötav vabrik, mina vanim töötav mees', 'vanapaber sisse, uus välja', 'paisuvesi käis enne ratast, nüüd voolab niisama', 'su võlakirja ka võtame', 'uksest saad sisse, lõunani on aega'], look: { top: 0x2f4a6a, hair: 0x9a9a9a, age: 59 } });
      K.tegu({ id: 'makulatuur', x: 6.6, z: 20, r: 1.7, label: 'Sobra vanapaberis', fn: () => { const g = G(), n = o.sobra = (o.sobra || 0) + 1; g.say(g.P, ['1987. aasta ajaleht', 'kellegi matemaatika kontrolltöö, kaks miinus', 'ristsõna, pooleli', 'armastuskiri. panin tagasi'][(n - 1) % 4], 2.6); if (n == 1) g.add(40, 'sobrasid vanapaberis'); if (n == 4) g.say(mees, 'loed v töötad', 2.2); } });
      K.tegu({ id: 'korsten', x: -34, z: -12, r: 3, label: 'Vaata korstnat', fn: () => { const g = G(); g.say(g.P, 'kael läks kangeks', 2); if (!o.korsten) { o.korsten = 1; g.add(30, 'vaatasid korstna otsa'); } } });
    },
    kauge(K) { const M = c => K.mat(c); K.box(-21, -3, -9, 34, 8, 11, M(TELLIS), false); K.box(-84, -3, -13, -21, 8, 7, M(TELLIS), false); for (const k of KATUSED.slice(0, 5)) viil(K, k[0], k[1], k[2], k[3], k[4], 7.9, k[5]); K.mesh(new T.CylinderGeometry(.95, 1.55, 25, 8), M(TELLIS), -40, 12.5, -19); K.mesh(new T.CylinderGeometry(1.2, 1.2, .8, 8), M(VALGE), -40, 22, -19); },
    sees: {
      tsehh: { tee(K) {
        const o = K.o, G = () => K.G, M = c => K.mat(c), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        const nurk = (x, y, z, geo, c, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz); return m; };
        const X0 = 1, X1 = 19, Z0 = 1, Z1 = 19.2, H = 4.6;
        K.pind(X0, Z0, X1, Z1, .12); box(X0, -.1, Z0, X1, .12, Z1, 0x8a8278);
        const sein = { h: H, t: .2, m: M(0xb8705a), y: .12 };
        K.sein(X0, Z0, X1, Z0, sein); K.sein(X0, Z1, X1, Z1, sein); K.sein(X0, Z0, X0, Z1, sein); K.sein(X1, Z0, X1, Z1, sein); box(X0, H + .12, Z0, X1, H + .3, Z1, 0x6a5848);
        for (let z = 3; z < Z1; z += 4) box(X0, H - .2, z - .15, X1, H + .12, z + .15, PUU);
        for (const x of [X0 + .11, X1 - .11]) for (const z of [4, 9, 14]) { box(x - .02, 1.3, z - .9, x + .02, 3.5, z + .9, VALGE); box(x - .04, 1.4, z - .8, x + .04, 3.4, z + .8, 0xbcd4e0); box(x - .06, 1.4, z - .03, x + .06, 3.4, z + .03, VALGE); box(x - .06, 2.4, z - .8, x + .06, 2.46, z + .8, VALGE); }
        box(14.4, .12, Z1 - .16, 16.6, 3.1, Z1 - .1, 0x3a5a44);
        K.uks(15.5, Z1 - .2, PI, { to: null, label: 'Mine välja', w: 2, y: .12 });
        nurk(15, .62, 11, new T.CylinderGeometry(1.2, 1, 1, 16), PUU); nurk(15, 1.13, 11, new T.CylinderGeometry(1.1, 1.1, .02, 16), MASS); for (const y of [.35, .9]) nurk(15, y, 11, new T.CylinderGeometry(1.22, 1.22, .08, 16), RAUD); K.ring(15, 11, 1.25, 0, 1.3);
        const mola = new T.Group(); mola.add(K.mesh(new T.CylinderGeometry(.04, .04, 1.4, 6), M(PUU), .55, 1.6, 0), K.mesh(new T.BoxGeometry(.3, .4, .06), M(PUU), .55, 1.05, 0)); mola.position.set(15, 0, 11); K.g.add(mola); K.lahti(mola);
        box(12.6, .9, 5.4, 16.2, 1, 6.6, PUU); for (const x of [12.7, 15.95]) box(x, .12, 5.5, x + .15, .9, 6.5, TUME); K.takista(12.6, 0, 5.4, 16.2, 1, 6.6);
        const vorm = new T.Group(); for (const [x, z, w, d] of [[0, -.33, .9, .06], [0, .33, .9, .06], [-.42, 0, .06, .66], [.42, 0, .06, .66]]) vorm.add(K.mesh(new T.BoxGeometry(w, .08, d), M(0x5a3c22), x, 0, z)); const kiht = K.mesh(new T.BoxGeometry(.78, .02, .6), M(MASS), 0, 0, 0); vorm.add(kiht); vorm.position.set(13.6, 1.04, 6); kiht.visible = false; K.g.add(vorm); K.lahti(vorm);
        for (let i = 0; i < 5; i++) box(15, 1 + i * .03, 5.6, 15.9, 1.02 + i * .03, 6.3, i % 2 ? 0x8a8a7a : PABER);
        for (const x of [7.4, 9.2]) box(x, .12, 5.6, x + .14, 2.6, 6, RAUD, true); box(7.4, 2.4, 5.6, 9.34, 2.6, 6, RAUD); box(7.5, .12, 5.4, 9.24, .9, 6.2, PUU, true);
        const press = new T.Group(); press.add(K.mesh(new T.BoxGeometry(1.5, .14, .7), M(RAUD), 0, 0, 0), K.mesh(new T.CylinderGeometry(.07, .07, 1, 8), M(RAUD), 0, .55, 0), K.mesh(new T.BoxGeometry(.9, .06, .06), M(TUME), 0, 1.1, 0)); press.position.set(8.37, 1.4, 5.8); K.g.add(press); K.lahti(press);
        for (const z of [2.2, 3.4]) box(2.5, 2.3, z, 9.5, 2.32, z + .02, TUME);
        const lehed = []; for (let i = 0; i < 12; i++) { const m = K.mesh(new T.BoxGeometry(.7, .9, .015), M(PABER), 3 + (i % 6) * 1.15, 1.85, i < 6 ? 2.21 : 3.41); K.lahti(m); m.visible = i % 3 != 2; lehed.push(m); }
        box(2.4, .12, 8.4, 4.8, .7, 17, 0x3f5a48, true); const rull = [9.2, 10.8, 12.4, 14, 15.8].map((z, i) => { const m = K.mesh(new T.CylinderGeometry(i == 4 ? .75 : .45, i == 4 ? .75 : .45, 2.1, 14), M(i == 4 ? PABER : RAUD), 3.6, i == 4 ? 1.6 : 1.25, z); m.rotation.z = PI / 2; m.add(new T.Mesh(new T.BoxGeometry(.1, 2.14, .1), M(TUME))); m.children[0].position.x = i == 4 ? .7 : .4; K.lahti(m); return m; });
        box(2.7, 1.72, 9.2, 4.5, 1.74, 14, PABER); for (const x of [2.45, 4.65]) for (const z of [9.2, 12.4, 15.8]) box(x, .7, z - .1, x + .1, 2, z + .1, RAUD);
        K.takista(2.4, 0, 8.4, 4.8, 2.2, 17);
        for (const [x, y, z] of [[17.8, .72, 2.4], [16.2, .72, 2.4], [17, 1.95, 2.4], [17.8, .72, 4.2]]) { const m = nurk(x, y, z, new T.CylinderGeometry(.68, .68, 1.5, 14), PABER, PI / 2); nurk(x, y, z + .76, new T.CylinderGeometry(.16, .16, .03, 8), TUME, PI / 2); } K.takista(15.5, 0, 1.6, 18.6, 2.6, 5);
        box(10, .5, 17.9, 12.6, .58, 18.5, PUU); for (const x of [10.1, 12.4]) box(x, .12, 18, x + .1, .5, 18.4, TUME); K.takista(10, 0, 17.9, 12.6, .55, 18.5); K.iste(11.3, 18.2, PI, { h: .46, y: .12 });
        tahvel(K, 10, 3.5, Z0 + .12, 0, 4.5);
        const meistri = K.inimene({ x: 11.4, z: 7.6, y: .12, a: .4, nimi: 'paberimeister Urve', pose: 'seisab', jutt: ['mass, vorm, press, nöör. selles järjekorras', 'käed märjaks, muidu ei tule', 'paber kannatab kõik, mina mitte', 'vanasti tehti kaltsudest', 'ära pane sõrme rulli vahele'], look: { top: 0x3a6a7a, hair: 0x8a5a3a, age: 52, female: 1 } });
        K.inimene({ x: 6, z: 13, y: .12, a: -PI / 2, nimi: 'masinist Kalle', pose: 'tootab', jutt: ['masin käib, mina passin', 'kui peatub, on reede', 'vali on siin, räägi kõvemini', 'see rull kaalub rohkem kui su Opel'], look: { top: 0x4a4a52, hair: 0x2a2018, age: 41 } });
        let samm = o.samm || 0, sega = 0, surve = 0;
        const sea = () => { kiht.visible = samm == 2; for (const i of [2, 5, 8, 11]) lehed[i].visible = i < 2 + (o.lehti || 0) * 3; };
        sea(); K.tick((dt, t) => { sega = Math.max(0, sega - dt); surve = Math.max(0, surve - dt); if (sega) mola.rotation.y += dt * 3; press.position.y = 1.4 - (surve ? Math.sin(Math.min(1, (2 - surve) / 2) * PI) * .4 : 0); if (surve) press.rotation.y += dt * 2; rull.forEach(m => m.rotateY(dt * .9)); });
        const tee = (nr, id, x, z, label, fn) => K.tegu({ id, x, z, y: .12, r: 1.4, label, fn: () => { const g = G(); if (samm != nr) return g.say(meistri, ['enne sega mass', 'ammuta vormiga', 'nüüd pressi alla', 'riputa kuivama'][samm], 2.2); samm = o.samm = (nr + 1) % 4; fn(g); sea(); } });
        tee(0, 'sega', 13.2, 11, 'Sega massi', g => { sega = 2.5; g.say(g.P, 'lurts lurts', 1.8); });
        tee(1, 'ammuta', 13.6, 7.4, 'Ammuta leht vormi', g => { g.say(g.P, K.pick(['käed läksid märjaks', 'tuli peaaegu nelinurkne', 'nagu kaerahelbepuder']), 2.2); });
        tee(2, 'pressi', 8.4, 7.4, 'Keera press alla', g => { surve = 2; g.say(g.P, 'ÄHH', 1.4); });
        tee(3, 'riputa', 7, 4.4, 'Riputa leht nöörile', g => { o.lehti = Math.min(4, (o.lehti || 0) + 1); g.say(meistri, o.lehti == 1 ? 'oma leht. raami ära' : 'veel üks, palka ei saa', 2.4); if (o.lehti == 1) g.add(200, 'tegid ise paberilehe'); });
        K.tegu({ id: 'kirjuta', x: 15.8, z: 7.6, y: .12, r: 1.3, label: 'Kirjuta lehele', on: () => !!o.lehti, fn: () => { const g = G(); g.say(g.P, K.pick(['ema, raha on otsas', 'võlgu kellelegi viis eurot', 'opel on parim auto. allkiri', 'homme enam ei joo']), 2.8); if (!o.kiri) { o.kiri = 1; g.add(60, 'kirjutasid omatehtud paberile'); } } });
        for (const z of [5, 13]) K.valgus(10, 4, z, 0xfff0d4, 9, 17); K.valgus(3.5, 3.6, 12, 0xffdca8, 5, 9);
        for (const x of [6, 14]) for (const z of [5, 13]) { nurk(x, 4.45, z, new T.CylinderGeometry(.02, .02, .5, 5), RAUD); K.mesh(new T.ConeGeometry(.3, .25, 10), M(0x2a3a30), x, 4.15, z); K.mesh(new T.SphereGeometry(.12, 8, 6), new T.MeshBasicMaterial({ color: 0xfff2c0 }), x, 4.02, z); }
      } }
    }, tapp: []
  });
}
