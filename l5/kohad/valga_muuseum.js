// Valga muuseum: the Säde society house of 1911, a long late Art Nouveau house with two curved gables; the museum hall and the theatre hall inside the left wing. Frame: the middle of the house, +z the street front (north-east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd9c08e, VALGE = 0xf2eee2, KLAAS = 0x35444f, KATUS = 0x8a3c30, SOKKEL = 0x77736c, PUIT = 0x6e4428, TUME = 0x2a2622, PUNA = 0x8a2430;
  const A = [[-21.6, -8.7], [-.4, -7.7], [-.4, 8.5], [-29.4, 8.5], [-26.8, -7.5], [-21.5, -7.6]], B = [[-.4, 8.5], [-.4, -5.4], [19.8, -5], [19.9, -12.9], [29.7, -12.9], [29.4, 8.5]];
  const tyk = list => { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; };
  const sees = (P, x, z) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return (p[1] > z) != (q[1] > z) && x < p[0] + (z - p[1]) / (q[1] - p[1]) * (q[0] - p[0]) ? !s : s; }, false);
  const kelp = (K, x0, x1, z0, z1, y, h, i, col) => { const zm = (z0 + z1) / 2, a = x0 + i, b = x1 - i; K.mesh(tyk([[[x0, y, z1], [x1, y, z1], [b, y + h, zm], [a, y + h, zm]], [[x1, y, z0], [x0, y, z0], [a, y + h, zm], [b, y + h, zm]], [[x1, y, z1], [x1, y, z0], [b, y + h, zm]], [[x0, y, z0], [x0, y, z1], [a, y + h, zm]]]), K.mat(col)); };
  const tuba = (K, x0, z0, x1, z1, h, sein, porand) => { const B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, K.mat(col), !!s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); B(x0, h, z0, x1, h + .15, z1, 0xede6d4); B(x0 - .2, 0, z0, x0, h, z1, sein, 1); B(x1, 0, z0, x1 + .2, h, z1, sein, 1); B(x0, 0, z0 - .2, x1, h, z0, sein, 1); B(x0, 0, z1, x1, h, z1 + .2, sein, 1); };
  Koht({
    id: 'valga_muuseum', nimi: 'Valga muuseum', x: 79199, z: 182249, a: 2.5866, r: 40, kaugus: 450, etak: [6126769, 6126768], takso: [79207.8, 182235.7, -0.56], tapp: [],
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), H = 8.6;
      for (const P of [A, B]) {
        P.forEach((p, i) => {
          const q = P[(i + 1) % P.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2, r = Math.atan2(-dz, dx);
          K.kastR(mx, mz, r, L / 2, .15, -1.5, H, c(SEIN), true); K.kastR(mx, mz, r, L / 2 + .1, .2, -1.5, .8, c(SOKKEL), false);
          for (const [y, h] of [[4.35, .18], [H - .3, .45]]) K.kastR(mx, mz, r, L / 2 + .12, .24, y, y + h, c(VALGE), false);
          if (L < 4) return;
          let nx = -dz / L, nz = dx / L; if (sees(P, mx + nx * .4, mz + nz * .4)) { nx = -nx; nz = -nz; }
          if (Math.abs(p[0] + .4) < .1 && Math.abs(q[0] + .4) < .1) return;
          const a = Math.atan2(nx, nz), n = Math.floor((L - .8) / 2.9);
          for (let k = 0; k < n; k++) for (const [y, h, w] of [[1.3, 2.2, 1.3], [5.2, 2.4, 1.4]]) {
            const t = (k + .5) / n, x = p[0] + dx * t, z = p[1] + dz * t, osa = (u, off, hw, y0, y1, col) => K.kastR(x + nx * off + nz * u, z + nz * off - nx * u, a, hw, .02, y0, y1, c(col), false);
            if (mz > 8 && y < 2 && (Math.abs(x + 18) < 2 || Math.abs(x - 15) < 2)) continue;
            osa(0, .17, w / 2 + .14, y - .14, y + h + .14, VALGE); osa(0, .2, w / 2, y, y + h, KLAAS); osa(0, .23, .04, y, y + h, VALGE); osa(0, .23, w / 2, y + h * .68, y + h * .68 + .08, VALGE);
            if (y > 4) { const m = K.mesh(new T.CircleGeometry(w / 2 + .14, 10, 0, PI), c(VALGE), x + nx * .2, y + h + .12, z + nz * .2); m.rotation.y = a; const m2 = K.mesh(new T.CircleGeometry(w / 2, 10, 0, PI), c(KLAAS), x + nx * .22, y + h + .12, z + nz * .22); m2.rotation.y = a; }
          }
        });
        K.mesh(new T.ShapeGeometry(new T.Shape(P.map(p => new T.Vector2(p[0], -p[1])))).rotateX(-H2), c(SOKKEL), 0, H, 0);
      }
      kelp(K, -28, .2, -8, 9.1, H, 5.4, 6, KATUS); kelp(K, -.4, 30, -6, 9.1, H, 4.8, 5, KATUS); kelp(K, 19.4, 30.3, -13.4, 4, H, 3.6, 3, KATUS);
      for (const x of [-15, 14]) {
        const s = new T.Shape(); s.moveTo(-4.6, 0); s.lineTo(4.6, 0); s.lineTo(4.6, 1); s.quadraticCurveTo(2.6, 1.2, 2.6, 2.8); s.absarc(0, 2.8, 2.6, 0, PI, false); s.quadraticCurveTo(-2.6, 1.2, -4.6, 1); s.lineTo(-4.6, 0);
        const ex = d => new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 8 });
        K.mesh(ex(.4), c(VALGE), x, H, 8.35); const m = K.mesh(ex(.1), c(SEIN), x, H + .12, 8.72); m.scale.set(.92, .93, 1);
        K.mesh(new T.CircleGeometry(1.15, 16), c(VALGE), x, H + 2.9, 8.86); K.mesh(new T.CircleGeometry(.95, 16), c(KLAAS), x, H + 2.9, 8.88); X(x - .04, H + 1.95, 8.88, x + .04, H + 3.85, 8.9, VALGE); X(x - .95, H + 2.86, 8.88, x + .95, H + 2.94, 8.9, VALGE);
        for (const u of [-4.3, 4.3]) X(x + u - .3, -.2, 8.5, x + u + .3, H + 1.3, 8.85, VALGE);
      }
      for (const x of [-22, -7, 7, 23]) { X(x - .45, H + 2, -1, x + .45, H + 6.4, .1, 0x9a5a44); X(x - .55, H + 6.4, -1.1, x + .55, H + 6.65, .2, TUME); }
      for (const [x, w] of [[-18, 1.9], [15, 1.6]]) { X(x - w / 2 - .25, 0, 8.55, x + w / 2 + .25, 3.3, 8.7, VALGE); X(x - w / 2, 0, 8.7, x - .03, 2.8, 8.76, PUIT); X(x + .03, 0, 8.7, x + w / 2, 2.8, 8.76, PUIT); for (const s of [-1, 1]) X(x + s * .45 - .25, 1.5, 8.76, x + s * .45 + .25, 2.5, 8.78, KLAAS); X(x - w / 2 - .5, 3.3, 8.6, x + w / 2 + .5, 3.45, 9.5, KATUS); X(x - 1.5, -1, 8.6, x + 1.5, .08, 9.7, SOKKEL); }
      const s = K.silt('VALGA MUUSEUM', 5.2, .75, { bg: '#f2eee2', fg: '#4a2a1c' }); s.position.set(-15, 4.1, 8.95);
      const s2 = K.silt('SÄDE 1911', 3, .55, { bg: '#d9c08e', fg: '#4a2a1c' }); s2.position.set(-15, H + .7, 8.86);
      K.uks(-18, 8.9, 0, { to: 'naitus', label: 'Astu muuseumisse', w: 1.9 });
      K.tegu({ id: 'viil', x: -10, z: 13, r: 2, label: 'Imetle viilu', fn: () => { const g = G(); g.say(g.P, K.pick(['kaardus nagu õllekõht', 'juugend. keegi näris nurgad maha', 'ilusam kui meie garaaž']), 2.6); if (!o.viil) { o.viil = 1; g.add(20, 'vaatasid Säde maja üle'); } } });
      K.tegu({ id: 'hotell', x: 15, z: 10.2, r: 1.5, label: 'Kopi parempoolsele uksele', fn: () => { const g = G(); g.fx('click'); g.say(g.P, K.pick(['siin oli vanasti hotell', 'tuba ei anta, sada aastat hiljaks jäid', 'keegi ei ava']), 2.6); } });
    },
    sees: {
      naitus: {
        h: 4, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          tuba(K, -26, -6.6, -13, 8.3, 4, 0xb9c4b4, 0x8a6038);
          K.uks(-18, 8.2, PI, { to: null, label: 'Mine tänavale', w: 1.9 });
          K.uks(-13.1, 0, -H2, { to: 'saal', label: 'Mine teatrisaali', w: 1.5 });
          for (const x of [-22.5, -17]) { X(x - .9, 1, -6.6, x + .9, 3.1, -6.55, VALGE); X(x - .8, 1.1, -6.55, x + .8, 3, -6.53, 0xbcd4ea); }
          for (const z of [-2.5, 2.5]) K.valgus(-19.5, 3.4, z, 0xfff0d8, 7, 12);
          X(-25.8, 0, -6.4, -23.4, .35, -4.4, PUNA, true); for (const x of [-24.9, -24.3]) X(x - .16, .35, -5.5, x + .16, 1.15, -5.2, 0xe8b890); X(-25, 1.15, -5.55, -24.2, 2, -5.15, 0x2a4a8a); K.mesh(K.sph(.22, 8, 6), c(0xf0c8a0), -24.6, 2.25, -5.35); for (const x of [-25.15, -24.05]) X(x - .09, 1.7, -5.45, x + .09, 2.65, -5.25, 0xf0c8a0); X(-25.6, 2.65, -5.38, -23.6, 2.72, -5.32, 0x8a8f94); for (const x of [-25.55, -23.65]) K.mesh(new T.CylinderGeometry(.3, .3, .14, 12), c(TUME), x, 2.68, -5.35).rotation.z = H2;
          K.tegu({ id: 'vaha', x: -23, z: -4, r: 1.3, label: 'Tõsta vahamehe kangi', fn: () => { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['ei liigu. ta on tugevam', 'vaha, aga uhke vaha', 'selg ütles ei']), 2.6); if (!o.vaha) { o.vaha = 1; g.add(30, 'proovisid vana tõstja kangi'); } } });
          X(-25.98, 2, 1.2, -25.9, 3, 2.8, PUIT); X(-25.9, 2.1, 1.75, -25.3, 2.8, 2.25, 0x5a3c26); X(-25.3, 2.1, 1.8, -24.9, 2.45, 2.2, 0x4a3020); for (const s of [-1, 1]) { X(-25.7, 2.8, 2 + s * .3 - .25, -25.55, 2.9, 2 + s * .3 + .25, 0xd8c8a0); X(-25.7, 2.8, 2 + s * .6 - .05, -25.55, 3.3, 2 + s * .6 + .05, 0xd8c8a0); X(-25.35, 2.5, 2 + s * .26 - .03, -25.3, 2.57, 2 + s * .26 + .03, 0x101010); }
          K.tegu({ id: 'poder', x: -24.7, z: 2, r: 1.3, label: 'Silita põtra', fn: () => { const g = G(); g.say(g.P, K.pick(['tolmune sõber', 'ta vaatab mu rahakotti', 'põder ei vasta. hea põder']), 2.4); } });
          for (let i = 0; i < 6; i++) X(-13.9, i * .3, -5.9, -13.7, i * .3 + .3, -5.7, i % 2 ? 0xf0f0e8 : 0xb02a2a); X(-14, 1.8, -6, -13.6, 2, -5.6, TUME); K.takista(-14, 0, -6, -13.6, 1.8, -5.6);
          K.tegu({ id: 'piir', x: -14.6, z: -5, r: 1.2, label: 'Astu üle piiri', fn: () => { const g = G(); g.say(g.P, K.pick(['nüüd olen lätlane', 'sveiki. kuidas tagasi saab', 'piir on nii kitsas, et jalg jäi kahte riiki']), 2.6); if (!o.piir) { o.piir = 1; g.add(25, 'ületasid piiri muuseumis'); } } });
          for (const [x, z] of [[-21, -.5], [-17, -.5]]) { X(x - .8, 0, z - .45, x + .8, .9, z + .45, PUIT, true); X(x - .75, .9, z - .4, x + .75, .93, z + .4, 0x2f5a3a); K.mesh(new T.BoxGeometry(1.5, .45, .8), c(0xcfe8ee, { transparent: true, opacity: .22 }), x, 1.16, z); }
          X(-21.5, .93, -.7, -21.2, 1.03, -.4, 0x6a6e74); K.mesh(K.sph(.12, 8, 6), c(0xb8902e), -20.6, 1.03, -.5); X(-17.5, .93, -.7, -16.6, .96, -.3, 0xe8dcb8);
          K.tegu({ id: 'vitriin', x: -19, z: .8, r: 1.4, label: 'Uuri vitriine', fn: () => { const g = G(), n = o.vit = (o.vit || 0) + 1; g.say(g.P, ['triikraud, raskem kui mu elu', 'medal. keegi oli tubli', 'vana kiri: tule koju, supp jahtub'][(n - 1) % 3], 2.8); if (n == 3) g.add(40, 'vaatasid kõik vitriinid läbi'); } });
          K.asi('jalgratas', -24.8, 6, H2); K.asi('pink', -19.5, -3.2, 0); K.iste(-19.5, -3.2, 0, { h: .48 });
          const m = K.inimene({ x: -15, z: 5.6, a: -2.2, pose: 'seisab', nimi: 'muuseumitädi Aime', look: { age: 64, female: 1, glasses: 1, hair: 0xb8b0a8, top: 0x5a3a5a }, jutt: ['näpud vitriinist eemale', 'maja põles kord ära, ära suitseta', 'Valga ja Valka olid kunagi üks linn', 'saali uks on seal, laval ära hüppa'] });
          K.tegu({ id: 'pilet', x: -15.8, z: 4.6, r: 1.1, label: 'Osta pilet (3 €)', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(m, 'siis vaata vaikselt ja kiiresti', 2.6); g.fx('click'); g.say(m, 'palun. kleeps rinda', 2.4); if (!o.pilet) { o.pilet = 1; g.add(20, 'ostsid muuseumipileti'); } } });
        }
      },
      saal: {
        h: 4.6, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          tuba(K, -13, -6.6, -1, 7.6, 4.6, 0xd8c8a4, 0x7a5030);
          K.uks(-12.9, 0, H2, { to: 'naitus', label: 'Mine näitusele', w: 1.5 });
          for (const z of [-1, 4]) K.valgus(-7, 4, z, 0xffe8c0, 7, 12);
          X(-12.9, 0, -6.6, -3, .6, -3, PUIT, true); K.pind(-12.9, -6.6, -3, -3, .6); X(-3, 0, -4.2, -1.1, .3, -3, PUIT); K.pind(-3, -6.6, -1.1, -3, .3);
          for (let x = -12.8; x < -3; x += .5) X(x, .6, -6.6, x + .3, 4, -6.4, (x * 2 | 0) % 2 ? PUNA : 0x741c28); for (const x of [-12.9, -3.9]) X(x, .6, -6.4, x + .9, 4, -3.2, PUNA); X(-12.9, 3.7, -3.2, -3, 4.6, -3.05, PUNA);
          for (let z = -.6; z < 4.5; z += 1.5) for (let x = -10.6; x < -3; x += .95) K.asi('tool', x, z, PI);
          X(-2.2, 0, -5.9, -1.2, 1.25, -4.2, 0x18151a, true); X(-2.5, .75, -5.8, -2.2, .85, -4.3, VALGE);
          K.tegu({ id: 'klaver', x: -2.4, z: -3.6, y: .3, r: 1.3, label: 'Mängi klaverit', fn: () => { const g = G(); g.fx('click'); g.say(g.P, K.pick(['PLÖNN', 'kirbuvalss, ainus mida oskan', 'häälest ära nagu Greg']), 2.4); } });
          K.tegu({ id: 'lava', x: -7.5, z: -4.4, y: .6, r: 1.6, label: 'Loe lavalt luuletust', fn: () => { const g = G(); g.say(g.P, K.pick(['oh Opel, sa roostes roos', 'ma tulin, ma nägin, ma unustasin teksti', 'Valga, Valga, kus su pool']), 2.8); g.hiljem?.(2.9, () => g.say(r, K.pick(['braavo. enam ära tee', 'aplaus, üks inimene', 'kes selle sisse lasi']), 2.6)); if (!o.lava) { o.lava = 1; g.add(60, 'esinesid Säde laval'); } } });
          const r = K.inimene({ x: -8.5, z: 6.2, a: PI, pose: 'seisab', nimi: 'lavameister Uno', look: { age: 56, hair: 0x6a6a6a, beard: true, top: 0x2a2a30 }, jutt: ['seltsimaja, siin lauldi ja tülitseti', 'eesriie on raskem kui sina', 'proov on neljapäeval, kes tuleb'] });
          K.tegu({ id: 'plaks', x: -5, z: 6, r: 1.3, label: 'Plaksuta', fn: () => { const g = G(); g.cheer?.(g.P); g.say(g.P, 'BRAAVO', 2); } });
        }
      }
    }
  });
}
