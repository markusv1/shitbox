// Toomemägi, the park on the cathedral hill in Tartu: the kissing mound, the old offering stone, the little brick well house, busts of long-gone scholars and students picnicking on the grass. Frame: north of the cathedral ruins, +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 116820, Z0 = 113660, KIVI = 0x8d8a82, TEL = 0xa4553c, PU = 0x6a4a30, VA = 0xd8d2c4, PR = 0x4a5a48;
  const KUHI = { x: -24, z: -6, r: 8, top: 2.4, h: 2.6 }, KAEV = [33.6, 31.8], PIK = [-3, 6];
  let AT;
  const pilt = K => {
    AT ||= K.tex(256, 128, g => { g.fillStyle = '#4a3420'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#f0e6c8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 34px Georgia,serif'; g.fillText('TOOMEMÄGI', 128, 33, 240); g.font = '20px Georgia,serif'; g.fillText('musumägi ←   toomkirik ↓', 128, 92, 240); });
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  Koht({
    id: 'tartu_toomemagi', nimi: 'Toomemägi', x: X0, z: Z0, a: 0, r: 48, kaugus: 350, etak: [725210], takso: [116822, 113621, 0],
    valis(K) {
      pilt(K); const o = K.o, G = () => K.G, maa = (x, z) => World.ground(X0 + x, Z0 + z) - (K.raam || K).y, tegu = (id, x, z, label, fn, r = 1.7, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), kuju = (r0, r1, h, c, x, y, z, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
      { const { x, z, r, top, h } = KUHI, y = maa(x, z), korg = d => d <= top ? h : d >= r ? 0 : h * (r - d) / (r - top);
        kuju(r, top, h, 0x6f8a3e, x, y - .02, z, 20); kuju(r + 1.4, r, .7, 0x6f8a3e, x, y - .72, z, 20); K.pind(x - r, z - r, x + r, z + r, (X, Z) => { const d = Math.hypot(X - x, Z - z); return d > r ? -1e9 : y + korg(d); });
        for (let i = 0; i < 9; i++) { const d = r - .4 - i * .62; box(x + d - .28, y + korg(d) - .2, z - .7, x + d + .28, y + korg(d) + .06, z + .7, KIVI); }
        K.asi('pink', x - .9, z, H2, { y: y + h });
        tegu('musu', x + .8, z, 'Anna musu', () => { const g = G(); o.musu = (o.musu || 0) + 1; g.say(g.P, K.pick(['musi õhku. keegi ei näinud', 'mõtlesin kellegi peale', 'kask sai musi', 'Torja küsis, kas tema ka saab']), 2.8); g.puff?.(g.P.p, 0xff6a88); if (o.musu == 1) g.add(60, 'käisid Musumäel'); }, 1.7, y + h); }
      { const x = 9, z = -11, y = maa(x, z), g = K.mesh(new T.DodecahedronGeometry(1.15, 0), K.mat(KIVI), x, y + .55, z); g.scale.set(1.3, .75, 1.05); for (let i = 0; i < 6; i++) kuju(.09, .09, .03, 0xd8ac3c, x - .5 + i * .2, y + 1.36, z + Math.sin(i * 2) * .25, 7); K.takista(x - 1.3, y - 1, z - 1, x + 1.3, y + 1.3, z + 1);
        tegu('kivi', x, z + 1.8, 'Pane münt kivile', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'isegi münti pole', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['et eksam läheks läbi', 'et opel käivituks', 'et pohmelli ei oleks', 'vanad teadsid, mida teevad']), 2.6); if (!o.kivi) { o.kivi = 1; g.add(50, 'tõid ohvrianni'); } }); }
      for (const [x, z, a] of [[17, 5, -.6], [-12, 17, PI - .4]]) { const y = maa(x, z); box(x - .5, y - .8, z - .5, x + .5, y + .25, z + .5, KIVI); box(x - .32, y + .25, z - .32, x + .32, y + 1.55, z + .32, VA); box(x - .4, y + 1.55, z - .4, x + .4, y + 1.68, z + .4, KIVI); kuju(.34, .18, .42, PR, x, y + 1.68, z); K.mesh(new T.SphereGeometry(.22, 10, 8), K.mat(PR), x, y + 2.27, z); K.takista(x - .5, y - 1, z - .5, x + .5, y + 2.4, z + .5);
        tegu('sammas' + (x > 0 ? 1 : 2), x + Math.sin(a) * 1.3, z + Math.cos(a) * 1.3, 'Vaata sammast', () => { const g = G(); g.say(g.P, 'kiri on kulunud. vana õpetlane', 2.6); }, 1.4); }
      { const [x, z] = KAEV, y = maa(x, z); kuju(1.75, 1.75, 2.6, TEL, x, y - .3, z); kuju(1.85, 1.85, .2, VA, x, y + 2.25, z); kuju(2.05, 0, 2.2, 0x7a3a2c, x, y + 2.42, z); kuju(.07, .03, .7, 0x333333, x, y + 4.5, z, 5);
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8, m = K.mesh(new T.BoxGeometry(.55, 1.2, .06), K.mat(i == 0 ? 0x3a2416 : 0x1c1a1c), x + Math.sin(a) * 1.6, y + 1.05, z + Math.cos(a) * 1.6); m.rotation.y = a; const k = K.mesh(new T.ConeGeometry(.32, .45, 3), m.material, x + Math.sin(a) * 1.6, y + 1.85, z + Math.cos(a) * 1.6); k.rotation.y = a; k.scale.z = .12; }
        K.ring(x, z, 1.75, y - 1, y + 4);
        tegu('kaev', x + Math.sin(PI / 8) * 2.6, z + Math.cos(PI / 8) * 2.6, 'Hõika kaevu', () => { const g = G(); g.say(g.P, 'ON KEEGI KODUS', 1.6); g.hiljem(1.6, () => g.toast(K.pick(['kaevust: ei ole', 'kaevust: ...odus', 'kaevust: tule homme']))); if (!o.kaev) { o.kaev = 1; g.add(30, 'rääkisid kaevuga'); } }); }
      { const [x, z] = PIK, y = maa(x, z); box(x - 1.7, y - .06, z - 1.3, x + 1.7, y + .04, z + 1.3, 0xa03c32); for (let i = -1; i <= 1; i++) { box(x + i * 1.1 - .12, y + .04, z - 1.3, x + i * 1.1 + .12, y + .048, z + 1.3, 0xe8dcc0); }
        box(x - .5, y + .04, z - .2, x + .1, y + .36, z + .25, 0xb8925a); box(x + .4, y + .04, z - .4, x + 1.05, y + .32, z, 0x6a3a22); for (let i = 0; i < 6; i++) kuju(.05, .03, .22, 0x3a5a2a, x + .48 + (i % 3) * .2, y + .2, z - .3 + (i >> 1 & 1) * .2, 6); for (let i = 0; i < 3; i++) box(x - .2 + i * .28, y + .05, z + .6, x + .02 + i * .28, y + .11, z + .84, 0xd9a85a);
        const istu = (dx, dz, nimi, jutt, look) => { const Y = maa(x + dx, z + dz); box(x + dx - .28, Y - .1, z + dz - .28, x + dx + .28, Y + .42, z + dz + .28, 0xc8a870, true); return K.inimene({ x: x + dx, z: z + dz, y: Y, a: Math.atan2(-dx, -dz), nimi, pose: 'istub', jutt, look }); };
        const laura = istu(-2.2, .2, 'tudeng Laura', ['võta võileib, neid on palju', 'eksam on homme, piknik on täna', 'ema tegi, ära küsi mis vahel'], { female: 1, age: 21 }), siim = istu(2.3, .3, 'tudeng Siim', ['üks õlu ja siis raamatukokku', 'see on kolmas üks', 'Toomel õppimine loeb topelt'], { age: 23 });
        istu(.2, -2.2, 'tudeng Kaur', ['kolm akordi, rohkem pole vaja', 'laul on naabertudengist', 'kitarr on häälest ära, mina ka'], { age: 22 });
        const q = maa(x + .2, z - 1.7) + .62; const kit = K.mesh(new T.SphereGeometry(.24, 10, 8), K.mat(0xc8843a), x + .2, q, z - 1.75); kit.scale.z = .4; const kael = K.mesh(new T.BoxGeometry(.75, .07, .05), K.mat(PU), x + .65, q + .14, z - 1.72); kael.rotation.z = .3;
        tegu('voileib', x, z + 1.8, 'Võta võileib', () => { const g = G(); g.fx?.('gulp'); g.say(laura, K.pick(['kilu ja muna, klassika', 'sööge, sööge', 'kolmas juba, ma loen']), 2.4); if (!o.voi) { o.voi = 1; g.add(20, 'said piknikul süüa'); } });
        tegu('ollepk', x + 2.2, z - 1.4, 'Küsi õlut', () => { const g = G(); o.olu = (o.olu || 0) + 1; if (o.olu > 3) return g.say(siim, 'kast sai tühjaks, sinu süü', 2.4); g.take('beer'); g.say(siim, 'võta, aga too tühi tagasi', 2.4); });
        tegu('kitarr', x - 1.2, z - 2.4, 'Laula kaasa', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'LAA LAA LAAAA', 2.2); g.hiljem(2.2, () => g.say(laura, K.pick(['ilus, aga vale laul', 'linnud lendasid ära', 'veel, veel']), 2.4)); if (!o.laul) { o.laul = 1; g.add(30, 'laulsid Toomel'); } }, 1.6); }
      { const x = 3, z = -30, y = maa(x, z); for (const s of [-1, 1]) box(x + s * .85 - .06, y - .5, z - .06, x + s * .85 + .06, y + 1.9, z + .06, PU); const g = K.mesh(new T.PlaneGeometry(1.8, .9), AT, x, y + 1.4, z - .08); g.rotation.y = PI; box(x - .9, y + .95, z - .06, x + .9, y + 1.85, z + .06, PU); K.takista(x - .95, y - 1, z - .12, x + .95, y + 2, z + .12); }
      for (const [x, z] of [[-6, -20], [8, -1], [-15, 3], [24, 22], [10, 18]]) { const y = maa(x, z); kuju(.1, .07, 3, 0x26282a, x, y - .2, z, 6); K.mesh(new T.BoxGeometry(.34, .42, .34), K.mat(0xfff0b8, { emissive: 0x8a7430 }), x, y + 3, z); kuju(.3, 0, .28, 0x26282a, x, y + 3.2, z, 4); K.ring(x, z, .15, y - 1, y + 3); }
      for (const [x, z, a] of [[5, 12, PI], [-9, -14, .5], [26, 28, H2]]) K.asi('pink', x, z, a, { y: maa(x, z) });
    }
  });
}
