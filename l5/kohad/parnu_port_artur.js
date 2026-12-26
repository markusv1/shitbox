// Port Aadu kaubamaja by the Pärnu bus station: two glass department stores on their real outlines; clothes in the new one, food in the old one. Frame: the middle of the south face of the big new house, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe6e4de, KL = 0x4a7088, HA = 0x55595f, PU = 0x8a6038, LI = 0xc8323c;
  // outlines: the new one (4 floors, 18 m) and the old one (4 floors, 20 m)
  const UUS = [[52.4, 0], [-52.4, 0], [-63, -51], [16.6, -51.14], [16.6, -49.6], [19.8, -49.6], [19.8, -51.14], [52.3, -51.2]], VANA = [[-92.7, 104.4], [-106.5, 107.4], [-115.3, 66.1], [-76.1, 57.9], [-76, 63.1], [-75.2, 72], [-73.3, 80.1], [-68.6, 93.5], [-94.1, 99.1]];
  const silt = (K, s, w, h, x, y, z, a = 0, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  const sees = (P, x, z) => { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[i], [bx, bz] = P[j]; if (az > z != bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) s = !s; } return s; };
  const maja = (K, P, H, sein, lahe) => {
    const klaas = K.mat(KL, { emissive: 0x1a2a36 });
    P.forEach(([ax, az], i) => {
      const [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), mx = (ax + bx) / 2, mz = (az + bz) / 2;
      let nx = Math.sin(a), nz = Math.cos(a); if (sees(P, mx + nx * .4, mz + nz * .4)) { nx = -nx; nz = -nz; }
      K.kastR(mx - nx * .2, mz - nz * .2, a, L / 2, .2, -.5, H, K.mat(sein), lahe);
      if (!lahe) return;
      for (const y of [.8, 5.2, 9.6, 14]) if (y + 3 < H) { K.kastR(mx, mz, a, L / 2 - .5, .04, y, y + 2.9, klaas, false); for (let j = 1, n = Math.round(L / 3.5); j < n; j++) K.kastR(ax + (bx - ax) * j / n + nx * .05, az + (bz - az) * j / n + nz * .05, a, .06, .03, y, y + 2.9, K.mat(VA), false); }
      K.kastR(mx, mz, a, L / 2 + .1, .15, H - .5, H + .2, K.mat(HA), false);
    });
    const s = new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z))), g = new T.ShapeGeometry(s); g.rotateX(-H2); K.mesh(g, K.mat(0x6a6e72), 0, H, 0);
  };
  const hoone = (K, lahe) => { maja(K, UUS, 18, 0xdedcd6, lahe); maja(K, VANA, 20, 0x9a4a3a, lahe); };
  // the door of the old house on its east wall
  const UA = Math.atan2(.974, -.228), UX = -74.25, UZ = 76;
  const esemed = G => {
    const mk = (n, f) => ({ n, sook: 1, joob: 0, make: () => { const g = new T.Group(); f(g); return g; } }), W = World;
    G.item.aadu_burger ||= mk('kaubamaja burger', g => { for (const [y, r, c] of [[0, .08, 0xd89a48], [.03, .09, 0x5a3020], [.055, .09, 0x4a8a2a], [.09, .08, 0xd89a48]]) W.mesh(new T.CylinderGeometry(r, r, .03, 10), W.mat?.(c) || new T.MeshLambertMaterial({ color: c }), 0, y, 0, g); });
  };
  const tuba = (K, x0, z0, x1, z1, c, a, b) => {
    const B = (p, y0, q, r, y1, s, col, solid = false) => K.box(p, y0, q, r, y1, s, typeof col == 'number' ? K.mat(col) : col, solid);
    K.pind(x0, z0, x1, z1, 0);
    const nx = Math.round((x1 - x0) / 2), nz = Math.round((z1 - z0) / 2), dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) B(x0 + i * dx, -.1, z0 + j * dz, x0 + (i + 1) * dx, 0, z0 + (j + 1) * dz, (i + j) % 2 ? a : b);
    const m = K.mat(c, { emissive: 0x17160f });
    for (const [p, q, r, s] of [[x0, z0, x1, z0], [x0, z1, x1, z1], [x0, z0, x0, z1], [x1, z0, x1, z1]]) K.sein(p, q, r, s, { m, h: 4.2 });
    B(x0, 4.2, z0, x1, 4.3, z1, 0xd8d6d0); for (let x = x0 + 4; x < x1 - 2; x += 6) for (let z = z0 + 4; z < z1 - 2; z += 6) B(x - .7, 4.12, z - .2, x + .7, 4.2, z + .2, K.mat(0xffffff, { emissive: 0xd8d4c8 }));
    return B;
  };

  Koht({
    id: 'parnu_port_artur', nimi: 'Port Aadu kaubamaja', x: -12488.25, z: 116024.8, a: .0765, r: 140, kaugus: 420, etak: [5386386, 88197], takso: [-12486, 116036, 1.65],
    valis(K) {
      hoone(K, 1);
      K.box(16.9, 0, -49.66, 19.5, 2.8, -49.6, K.mat(HA), false); // the loading bay where the yard road ends
      for (const x of [-1.6, .1]) K.box(x, 0, -.1, x + 1.5, 2.8, .08, K.mat(0x1d2a34), false);
      K.box(-3, 3.1, 0, 3, 3.3, 1.8, K.mat(LI), false);
      silt(K, 'PORT AADU', 14, 2.2, 0, 15.9, .2, 0, { bg: '#c8323c', fg: '#ffffff' }); silt(K, 'RIIDED · KINGAD', 6, .6, 0, 3.75, .14, 0, { bg: '#ffffff', fg: '#c8323c' }); silt(K, '-70% (mõnest asjast)', 8, 1, 18, 3.9, .14, 0, { bg: '#f4c430', fg: '#2a1c0c' });
      K.uks(0, .15, 0, { to: 'riided', label: 'Mine riidepoodi', w: 3 });
      const nx = Math.sin(UA), nz = Math.cos(UA), P = (d, y) => [UX + nx * d, y, UZ + nz * d];
      K.kastR(UX + nx * .02, UZ + nz * .02, UA, 1.5, .1, 0, 2.8, K.mat(0x1d2a34), false); K.kastR(UX + nx, UZ + nz, UA, 2.6, 1, 3.1, 3.3, K.mat(LI), false);
      silt(K, 'PORT AADU 1', 9, 1.5, ...P(.45, 17.4), UA, { bg: '#c8323c', fg: '#ffffff' }); silt(K, 'SÖÖK · TOIT', 4.5, .6, ...P(.2, 3.8), UA, { bg: '#ffffff', fg: '#c8323c' });
      K.uks(UX + nx * .25, UZ + nz * .25, UA, { to: 'toit', label: 'Mine sööma', w: 3 });
      for (const x of [-12, -8, 8, 12]) { K.asi('pink', x, 2.2, 0); }
      K.inimene({ x: 4, z: 3, a: 0, nimi: 'kotikandja Margus', pose: 'seisab', jutt: ['naine ütles viis minutit. see oli kell kaks', 'ma olen siin kottide pärast', 'buss läheb kohe. naine ei lähe'], look: { top: 0x3a4a5a, hair: 0x5a4a3a, age: 46 } });
    },
    kauge(K) { hoone(K, 0); },
    sees: {
      riided: { h: 4.2, valgus: { taevas: 0xfff8ee, maa: 0x80786c }, tee(K) {
        const G = () => K.G, o = K.o, B = tuba(K, -14, -20, 14, 0, 0xe8e4dc, 0xb8aa94, 0xc4b6a0), ytle = (w, s) => G().say(w, s, 2.6);
        B(-1.6, 0, -.09, 1.6, 2.8, -.07, 0x1d2a34); K.uks(0, -.1, PI, { to: null, label: 'Mine tänavale', w: 3 });
        for (const [x, z] of [[-9, -6], [-9, -11], [9, -6], [9, -11], [-3.5, -11]]) K.asi('riidestange', x, z, 0);
        for (const [x, col] of [[-4, LI], [4, 0x2a5a8a]]) K.asi('mannekeen', x, -5, 0, { col });
        K.asi('kassa', 9.5, -2.6, PI);
        const mya = K.inimene({ x: 9.5, z: -1.4, a: PI, nimi: 'müüja Kristel', pose: 'seisab', jutt: ['see värv on just sinu', 'see on viimane. neid on laos sada', 'kliendikaart on v', 'tagasi võtame, tšeki olemasolul ja kuu seisuga'], look: { top: 0x1c1c20, hair: 0xc89a50, age: 27, female: 1 } });
        // fitting cabins at the back wall
        for (const x of [-12, -10, -8]) B(x - .05, 0, -20, x + .05, 2.3, -18.4, VA, true);
        for (const x of [-11, -9]) { B(x - .9, 2.2, -18.45, x + .9, 2.26, -18.39, HA); B(x - .9, .25, -18.45, x - .3, 2.2, -18.41, 0x7a2a5a); }
        silt(K, 'PROOVIKABIINID', 3.4, .45, -10, 2.8, -19.86);
        B(2, 0, -19.9, 2.1, 2.2, -19.8, 0xbfd8e0); B(2.1, .2, -19.92, 3.4, 2.2, -19.86, K.mat(0xcfe4ee, { emissive: 0x506a78 }));
        K.tegu({ id: 'proovi', x: -10, z: -17.6, r: 1.6, label: 'Proovi teksaseid', fn: () => { const n = o.proov = (o.proov || 0) + 1; ytle(G().P, ['ei lähe üle reie', 'need on teise inimese jalgadele', 'nööp lendas ära', 'ideaalne. kahjuks roosa'][(n - 1) % 4]); if (n == 1) G().add(30, 'proovisid teksaseid'); } });
        K.tegu({ id: 'peegel', x: 2.8, z: -18.6, r: 1.4, label: 'Vaata peeglisse', fn: () => ytle(G().P, K.pick(['no tere ilus', 'peegel on katki v', 'külje pealt parem', 'opel sobiks selle jakiga'])) });
        const osta = (id, x, z, label, hind, utle, p, tegi) => K.tegu({ id, x, z, r: 1.4, label, fn: () => { const g = G(); if (!g.maksa(hind)) return ytle(mya, 'kaardil pole katet'); g.fx?.('clank'); ytle(g.P, utle); if (!o[id]) { o[id] = 1; g.add(p, tegi); } } });
        osta('sokid', -9, -4.8, 'Osta sokipakk (5 €)', 5, 'viis paari. neli jääb kadunuks', 30, 'ostsid sokke');
        osta('muts', 9, -4.8, 'Osta suvemüts (8 €)', 8, 'nüüd olen ametlik suvitaja', 60, 'ostsid suvemütsi');
        K.tegu({ id: 'sale', x: -3.5, z: -9.6, r: 1.4, label: 'Sobra allahindluses', fn: () => ytle(G().P, K.pick(['üks kinnas', 'suurus XXXXL', 'kampsun põdraga, juulis', 'ujukad hinnaga mantel'])) });
        K.inimene({ x: 4, z: -15, a: 0, nimi: 'ootav mees', pose: 'istub', jutt: ['olen siin esmaspäevast', '"ainult vaatan" tähendab kolm tundi', 'ütle talle et sobib. kõik sobib'], look: { top: 0x55606a, hair: 0x8a8a8a, age: 52 } });
        K.asi('taburet', 4, -15, 0); K.iste(5.2, -15, 0, { h: .45 }); K.asi('taburet', 5.2, -15, 0);
        K.valgus(-7, 3.5, -9, 0xfff4e0, 9, 15); K.valgus(7, 3.5, -9, 0xfff4e0, 9, 15); K.valgus(0, 3.5, -16, 0xfff4e0, 7, 13);
      } },
      toit: { h: 4.2, valgus: { taevas: 0xfff0dc, maa: 0x6a5a48 }, tee(K) {
        const G = () => K.G, o = K.o, B = tuba(K, -92, 66, -76, 86, 0xd8c8a8, 0x8a5c36, 0x7d5230), ytle = (w, s) => G().say(w, s, 2.6);
        B(-76.09, 0, 74.5, -76.07, 2.8, 77.5, 0x1d2a34); K.uks(-76.1, 76, -H2, { to: null, label: 'Mine tänavale', w: 3 });
        B(-89.2, 0, 70, -88.2, 1.05, 82, PU, true); B(-89.3, 1.05, 69.9, -88.1, 1.12, 82.1, VA);
        silt(K, 'BURGER · SUPP · SMUUTI', 7, .7, -91.85, 3.2, 76, H2, { bg: '#c8323c', fg: '#ffffff' });
        for (let z = 71; z < 82; z += 1.6) { K.mesh(new T.CylinderGeometry(.14, .14, .14, 8), K.mat(0xd89a48), -88.6, 1.2, z); }
        const kokk = K.inimene({ x: -90.4, z: 76, a: H2, nimi: 'kokk Raido', pose: 'seisab', jutt: ['friikad on praegu teel', 'supp on eilne, maitseb paremini', 'ketšup eraldi euro. nali. poolteist'], look: { top: 0xf0f0ea, hair: 0x3a2a1a, age: 31 } });
        for (const z of [70, 82]) for (const x of [-83, -79.5]) { K.asi('laud_ymar', x, z, 0); K.asi('tool', x - 1.1, z, H2); K.iste(x - 1.1, z, H2, { h: .46 }); }
        K.asi('automaat', -84, 85.5, PI); K.asi('kylmkapp', -88, 85.4, PI); K.asi('prygikast', -77, 68, 0);
        K.tegu({ id: 'burger', x: -87.2, z: 74, r: 1.4, label: 'Telli burger (6 €)', fn: () => { if (G().S.hand) return ytle(G().P, 'käed on täis'); if (!G().maksa(6)) return ytle(kokk, 'vaatamine on tasuta'); esemed(G()); G().take('aadu_burger'); ytle(kokk, 'head isu. salvrätti pole'); if (!o.burger) { o.burger = 1; G().add(30, 'tellisid burgeri'); } } });
        K.tegu({ id: 'supp', x: -87.2, z: 78, r: 1.4, label: 'Söö seljanka (4 €)', fn: () => { if (!G().maksa(4)) return ytle(kokk, 'supp ei ole võlgu'); G().fx?.('gulp'); ytle(G().P, 'sidrunit on rohkem kui vorsti'); if (!o.supp) { o.supp = 1; G().add(40, 'sõid seljankat'); } } });
        K.asi('tool', -79.5, 83.2, PI);
        const tydruk = K.inimene({ x: -79.5, z: 83.2, a: PI, nimi: 'bussiootaja Kadri', pose: 'istub', jutt: ['buss läheb kahekümne pärast', 'ma istun siin sooja pärast', 'Tallinnas on sama burger, ainult kallim'], look: { top: 0x3a8a7a, hair: 0x2a1a10, age: 22, female: 1 } });
        K.tegu({ id: 'friik', x: -79.5, z: 80.8, r: 1.2, label: 'Näppa friikartul', fn: () => ytle(tydruk, 'MA NÄGIN') });
        K.valgus(-86, 3.5, 76, 0xffe8c0, 9, 14); K.valgus(-80, 3.5, 70, 0xffe8c0, 7, 12); K.valgus(-80, 3.5, 82, 0xffe8c0, 7, 12);
      } }
    }, tapp: []
  });
}
