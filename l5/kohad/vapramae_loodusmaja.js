// The Vapramäe nature house by the old valley of the Elva river: a brown log house with a big gable roof and a terrace, trail boards, a village swing and the white-red-white trail marks; inside a room of exhibits. Frame: the middle of the house, +z to the door end.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 102504.3, Z0 = 128468.4, A0 = -2.496;
  const PALK = 0x8a5c36, PALK2 = 0x7a4e2c, KATUS = 0x3c4238, VALGE = 0xe8e0cc, KLAAS = 0x3a5868, TUME = 0x4a3422;
  Koht({
    id: 'vapramae_loodusmaja', nimi: 'Vapramäe loodusmaja', x: X0, z: Z0, a: A0, r: 45, kaugus: 350, etak: [7062993], takso: [102502, 128436, -2.28], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G.W, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y;
      B(-4.5, -2, -10, 4.5, .3, 8, 0x7a7670, true);
      for (let i = 0; i < 9; i++) B(-4.5 - (i % 2) * .03, .3 + i * .34, -10 - (i % 2) * .03, 4.5 + (i % 2) * .03, .3 + (i + 1) * .34, 8 + (i % 2) * .03, i % 2 ? PALK : PALK2);
      K.takista(-4.5, -2, -10, 4.5, 3.4, 8);
      for (const x of [-4.5, 4.5]) for (const z of [-10, 8]) B(x - .18, 0, z - .18, x + .18, 3.36, z + .18, TUME);
      { const tri = z => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(z > 0 ? [-4.5, 3.36, z, 4.5, 3.36, z, 0, 6.5, z] : [4.5, 3.36, z, -4.5, 3.36, z, 0, 6.5, z], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); g.computeVertexNormals(); K.mesh(g, c(PALK)); }; tri(8); tri(-10); }
      for (const s of [-1, 1]) { const L = Math.hypot(5.3, 3.7), m = K.mesh(new T.BoxGeometry(L, .16, 20.4), c(KATUS), s * 2.65, 4.75, -1); m.rotation.z = -s * Math.atan2(3.7, 5.3); }
      B(-.2, 6.55, -11.3, .2, 6.75, 9.3, TUME); B(1.6, 4.5, -4.5, 2.2, 7, -3.9, 0x8a4a3a);
      for (const s of [-1, 1]) for (const z of [-7, -3.5, 0, 3.5, 6]) { B(s * 4.5 - .06, 1.1, z - .75, s * 4.5 + .06, 2.6, z + .75, VALGE); B(s * 4.5 - .09, 1.2, z - .65, s * 4.5 + .09, 2.5, z + .65, KLAAS); B(s * 4.5 - .11, 1.2, z - .03, s * 4.5 + .11, 2.5, z + .03, VALGE); }
      B(-1.6, 3.9, 8, 1.6, 5.2, 8.08, KLAAS); B(-.04, 3.9, 8.08, .04, 5.2, 8.1, VALGE);
      for (const x of [-2.9, 2.9]) { B(x - .95, 1, 8, x + .95, 2.8, 8.06, VALGE); B(x - .85, 1.1, 8, x + .85, 2.7, 8.09, KLAAS); }
      B(-.75, .3, 8, .75, 2.6, 8.08, 0x3a5a3a); B(.45, 1.35, 8.08, .55, 1.45, 8.14, 0xd8c070); B(-.45, 1.6, 8.08, .45, 2.35, 8.1, KLAAS);
      B(-4.5, -1.5, 8, 4.5, .3, 11, 0xa07a50); K.pind(-4.5, 8, 4.5, 11, .3);
      const yt = maa(0, 13.4); { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1.4, yt, 13.4, 1.4, yt, 13.4, 1.4, .3, 11, -1.4, yt, 13.4, 1.4, .3, 11, -1.4, .3, 11], 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(12).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, c(0x96724a)); } K.pind(-1.4, 11, 1.4, 13.4, (x, z) => .3 + (yt - .3) * (z - 11) / 2.4);
      for (const [x0, x1] of [[-4.5, -1.4], [1.4, 4.5]]) { B(x0, 1.2, 10.9, x1, 1.3, 11, TUME); for (let x = x0; x <= x1; x += .5) B(x - .03, .3, 10.92, x + .03, 1.2, 10.98, TUME); K.takista(x0, .3, 10.9, x1, 1.4, 11); }
      for (const x of [-4.5, 4.44]) { B(x, 1.2, 8, x + .06, 1.3, 11, TUME); K.takista(x, .3, 8, x + .06, 1.4, 11); B(x, .3, 10.94, x + .1, 3.3, 11, TUME); }
      B(-4.7, 3.2, 8, 4.7, 3.36, 11.2, KATUS);
      K.uks(0, 8.08, 0, { to: 'tuba', label: 'Mine loodusmajja', y: .3, w: 1.5 });
      const silt = (t, x, y, z, w, h, a, q) => { const m = K.silt(t, w, h, q); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
      silt('VAPRAMÄE LOODUSMAJA', 0, 3.6, 11.22, 6, .55, 0, { bg: '#2f5a3a', fg: '#f2ecd8' });
      B(2.6, .7, 8.3, 4.2, .78, 8.8, 0xa07a50); B(2.6, .78, 8.14, 4.2, 1.2, 8.2, 0xa07a50); B(2.7, .3, 8.35, 2.8, .7, 8.75, TUME); B(4, .3, 8.35, 4.1, .7, 8.75, TUME); K.takista(2.6, .3, 8.14, 4.2, .76, 8.8); K.iste(3.4, 8.5, 0, { h: .48, y: .3 });
      const rada = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 1.6), h = Math.atan2(bx - ax, bz - az); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t, u = (bx - ax) / L, v = (bz - az) / L, q = K.mesh(new T.BoxGeometry(1.4, .12, L / n + .06), c(0x86745a), x, maa(x, z) - .02, z); q.rotation.set(-Math.atan2(maa(x + u, z + v) - maa(x - u, z - v), 2), h, 0, 'YXZ'); } };
      rada(0, 13.4, -3, 18); rada(-3, 18, -17, 27); rada(-3, 18, 12, 14); rada(12, 14, 14, -2); rada(14, -2, 24, -16);
      const tahvel = (id, x, z, a, txt, jutt) => { const y = maa(x, z), cs = Math.cos(a), sn = Math.sin(a); for (const u of [-.65, .65]) B(x + u * cs - .06, y - .4, z - u * sn - .06, x + u * cs + .06, y + 1.6, z - u * sn + .06, TUME); const k = K.mesh(new T.BoxGeometry(1.5, .86, .05), c(TUME), x, y + 1.25, z); k.rotation.y = a; silt(txt, x + sn * .04, y + 1.25, z + cs * .04, 1.4, .76, a, { bg: '#2f5a3a', fg: '#f2ecd8' }); K.takista(x - .25, y, z - .25, x + .25, y + 1.7, z + .25); K.tegu({ id, x: x + sn * 1, z: z + cs * 1, y: maa(x + sn, z + cs), r: 1.2, label: 'Loe tahvlit', fn() { G().say(G().P, K.pick(jutt), 3); } }); };
      tahvel('r1', -6, 16, .6, 'VAPRAMÄE RADA\n3,5 km, valge-punane', ['rada käib mööda oosi', 'põlismänd on kuskil eespool', 'eksida on ka võimalik']); tahvel('r2', 14.5, 7, -H2, 'ELVA JÕE\nÜRGORG', ['jõgi uuristas selle ise', 'nõlv on järsem kui paistab', 'all voolab vaikselt']);
      for (const [x, z] of [[-3.8, 17], [-10, 23.6], [-17, 28.6], [7, 16.4], [13.6, 4], [17, -6], [24, -17.5]]) { const y = maa(x, z); B(x - .07, y - .4, z - .07, x + .07, y + .9, z + .07, TUME); for (const [h, col] of [[.62, VALGE], [.7, 0xc0302a], [.78, VALGE]]) B(x - .08, y + h, z - .08, x + .08, y + h + .08, z + .08, col); }
      const mand = (x, z, h) => { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.13, .28, h * .78, 6), c(0x6a4632), x, y + h * .39 - .3, z); for (const [q, r] of [[.74, 1.8], [.86, 1.3], [.98, .8]]) K.mesh(new T.CylinderGeometry(r * .2, r, h * .11, 7), c(q > .8 ? 0x3a5a36 : 0x2f4c30), x, y + h * q, z); K.ring(x, z, .3, y - .5, y + 4); };
      let s = 17; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (const [x, z] of [[-9, 6], [-11, -4], [-8, -13], [2, -15], [9, -10], [19, 2], [18, 16], [8, 22], [-8, 30], [-22, 20], [22, -10], [11, -22], [-16, 3], [30, -8]]) mand(x + r() * 2 - 1, z + r() * 2 - 1, 11 + r() * 6);
      { const x = -12, z = 13, y = maa(x, z); for (const u of [-1.8, 1.8]) for (const v of [-1, 1]) tala(x + u, y - .3, z + v, x + u, y + 3.2, z, .16); tala(x - 2, y + 3.2, z, x + 2, y + 3.2, z, .18); for (const u of [-1.8, 1.8]) K.takista(x + u - .12, y, z - .9, x + u + .12, y + 3, z + .9);
        const kiik = K.lahti(new T.Group()); kiik.position.set(x, y + 3.2, z); K.g.add(kiik); const m = (w, h, d, px, py) => K.mesh(new T.BoxGeometry(w, h, d), c(0xa07a50), px, py, 0, kiik); m(2.2, .1, .5, 0, -2.6); for (const u of [-1.1, 1.1]) m(.08, 2.6, .08, u, -1.3);
        let hoog = 0, sc = null; K.tick((dt, t) => { const g = G(); if (!sc || g.P.sc !== sc) { hoog = Math.max(0, hoog - dt * .2); if (sc) sc = null; } kiik.rotation.x = Math.sin(t * 2.1) * hoog; if (sc) { const h = kiik.rotation.x, q = g.koht(K, x, z - Math.sin(h) * 2.6, 0, y + 3.2 - Math.cos(h) * 2.6 + .05); sc.x = q.x; sc.y = q.y; sc.z = q.z; } });
        K.tegu({ id: 'kiik', x, z: z + 1.4, y: maa(x, z + 1.4), r: 1.3, label: 'Istu külakiigele', fn() { const g = G(), q = g.koht(K, x, z, 0, y + .65); hoog = .2; const [ox, oz] = K.linna(x, z + 1.5); sc = g.P.sc = { ...q, pose: g.sit ? (mm, t) => g.sit(mm, t) : undefined, cam: [K.raam.a + H2, .2, 5.5], out: [ox, K.raam.y + maa(x, z + 1.5), oz, K.raam.a] }; } });
        K.tegu({ id: 'hoog', x, z, r: 9, y, sc: 1, on: () => !!sc && G().P.sc === sc, label: 'Anna hoogu', fn() { const g = G(); hoog = Math.min(.9, hoog + .18); g.say(g.P, K.pick(['HOPP', 'veel veel veel', 'kõht jäi alla', 'üle võlli ei lähe']), 1.6); if (hoog > .8 && !o.kiik) { o.kiik = 1; g.add(40, 'andsid külakiigele hoogu'); } } });
        K.tegu({ id: 'maha', x, z, r: 9, y, sc: 1, on: () => !!sc && G().P.sc === sc, label: 'Tule maha', fn() { sc = null; G().pysti(); } }); }
      function tala(ax, ay, az, bx, by, bz, w) { const d = new T.Vector3(bx - ax, by - ay, bz - az), L = d.length(), m = K.mesh(new T.BoxGeometry(w, L, w), c(TUME), (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); }
    },
    sees: {
      tuba: { h: 3, tee(K) {
        const G = () => K.G, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
        const x0 = -4.1, x1 = 4.1, z0 = -1, z1 = 7.8, y = .3;
        K.pind(x0, z0, x1, z1, y); B(x0, y - .2, z0, x1, y, z1, 0xa07a50);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) { for (let i = 0; i < 9; i++) B(a, y + i * .34, b, d, y + (i + 1) * .34, e, i % 2 ? 0xc89a66 : 0xbc8e5a); K.takista(a, y, b, d, y + 3, e); }
        B(x0, y + 3.06, z0, x1, y + 3.16, z1, 0xd8b888); for (const z of [1, 3.4, 5.8]) B(x0, y + 2.85, z - .1, x1, y + 3.06, z + .1, TUME);
        K.uks(0, z1 - .08, PI, { to: null, label: 'Mine õue', y, w: 1.5 }); B(-.75, y, z1 - .05, .75, y + 2.3, z1, 0x3a5a3a);
        for (const s of [-1, 1]) for (const z of [.6, 5.2]) B(s * 4.1 - .03, y + 1, z - .7, s * 4.1 + .03, y + 2.2, z + .7, KLAAS);
        B(-4, y, 2, -3.1, y + .9, 4, TUME, true);
        const loom = (px, pz, col, k) => { K.mesh(new T.SphereGeometry(.18 * k, 8, 6).scale(1, 1.3, 1), c(col), px, y + .9 + .22 * k, pz); K.mesh(new T.SphereGeometry(.13 * k, 8, 6), c(col), px, y + .9 + .52 * k, pz); for (const s of [-1, 1]) { K.mesh(new T.SphereGeometry(.035 * k, 5, 4), c(0xf0c020), px + .11 * k, y + .9 + .55 * k, pz + s * .055 * k); K.mesh(new T.ConeGeometry(.04 * k, .1 * k, 4), c(col), px, y + .9 + .66 * k, pz + s * .08 * k); } };
        loom(-3.55, 2.4, 0x8a6a4a, 1); loom(-3.55, 3.5, 0xc8702a, .8);
        K.tegu({ id: 'kakk', x: -2.5, z: 2.4, y, r: 1, label: 'Silita kakku', fn() { G().say(G().P, K.pick(['topis, ei hammusta', 'ta vaatab mind ikka', 'pehme ja tolmune']), 2.6); } });
        K.tegu({ id: 'rebane', x: -2.5, z: 3.6, y, r: 1, label: 'Vaata rebast', fn() { G().say(G().P, K.pick(['kaval nägu', 'see vist naeratab']), 2.4); } });
        B(3, y, .5, 4, y + .8, 3.6, TUME, true); for (let i = 0; i < 6; i++) K.mesh(new T.IcosahedronGeometry(.12 + i % 3 * .04, 0), c([0x8a8884, 0xa8605a, 0x6a6a6e, 0xc8c0a8][i % 4]), 3.5, y + .95, .85 + i * .46);
        K.tegu({ id: 'kivi', x: 2.4, z: 1.6, y, r: 1.1, label: 'Uuri kive', fn() { G().say(G().P, K.pick(['see üks on jääajast', 'raske nagu pühapäev', 'kivi nagu kivi']), 2.6); } });
        B(-1.1, y + .7, 2.6, 1.1, y + .8, 4.2, 0xa07a50); for (const x of [-.95, .85]) for (const z of [2.7, 4]) B(x, y, z, x + .1, y + .7, z + .1, TUME); K.takista(-1.1, y, 2.6, 1.1, y + .8, 4.2);
        B(-.9, y + .8, 2.8, .9, y + .83, 4, 0x8ab060); B(-.9, y + .83, 3.2, .1, y + .85, 3.4, 0x5a90c8); B(0, y + .83, 3.3, .9, y + .85, 3.55, 0x5a90c8); for (const [x, z] of [[-.5, 3], [.4, 3.8], [.6, 2.9]]) K.mesh(new T.ConeGeometry(.06, .18, 6), c(0x2f5a36), x, y + .92, z);
        K.tegu({ id: 'kaart', x: 0, z: 4.9, y, r: 1, label: 'Uuri raja kaarti', fn() { const g = G(); g.say(g.P, K.pick(['oled siin, ikka veel', 'sinine on Elva jõgi', 'mäed on siin näpu suurused']), 2.6); if (!o.kaart) { o.kaart = 1; g.add(15, 'õppisid Vapramäe raja selgeks'); } } });
        const juht = K.inimene({ x: 2, z: -.1, y, a: -.4, pose: 'seisab', nimi: 'loodusgiid Kadri', look: { age: 34, woman: true, hair: 0x7a5a28, top: 0x3a6a3a, skin: 0xecc4a4 }, jutt: ['jalad puhtaks, palun', 'kured juba läksid', 'rajal prügi ei maha', 'siil käib õhtuti trepil'] });
        B(-4, y, -.9, -2.2, y + .9, -.2, TUME, true); K.mesh(new T.CylinderGeometry(.16, .18, .34, 10), c(0xc8ccd0), -3.4, y + 1.07, -.55); for (const x of [-2.9, -2.6]) B(x, y + .9, -.6, x + .14, y + 1.06, -.46, VALGE);
        K.tegu({ id: 'tee', x: -3.1, z: .5, y, r: 1, label: 'Võta metsateed', fn() { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['männikasv ja mesi', 'maitseb nagu mets', 'kuum, aga hea']), 2.6); } });
        K.tegu({ id: 'linnud', x: 1.2, z: .7, y, r: 1.1, label: 'Kuula linnulaulu', fn() { const g = G(), n = o.lind = (o.lind || 0) + 1; g.fx('beep'); g.say(juht, ['see on tihane', 'see on rähn', 'see on metsis, harv külaline', 'see oli mu telefon'][(n - 1) % 4], 2.6); } });
        for (const x of [1.6, 3]) { B(x - .3, y + .38, 6, x + .3, y + .46, 6.6, TUME); B(x - .22, y, 6.08, x + .22, y + .38, 6.52, 0x8a6a48); K.takista(x - .3, y, 6, x + .3, y + .46, 6.6); K.iste(x, 6.3, PI, { h: .46, y }); }
        K.valgus(0, y + 2.6, 3, 0xffe0b0, 8, 10);
      } }
    }
  });
}
