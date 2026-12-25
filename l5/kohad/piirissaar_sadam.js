// Piirissaare harbour, the onion island in Lake Peipsi: plank quay with bollards, nets and boats, onion beds and drying racks, a smoke oven and a blue log house with a samovar. Frame: east of the quay, +x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 163360, Z0 = 111990;
  const PUU = 0x8a6a46, TU = 0x54402c, VA = 0xf0ece0, SI = 0x3a6a9a, SIB = 0xc08a2c, PUN = 0x9a4a6a, RO = 0x5a9a3a, MULD = 0x5a4332, HALL = 0x8a8a84;
  const abid = K => {
    const M = c => K.mat(c), W = () => K.G?.W, maa = (x, z) => W()?.ground ? W().ground(...K.linna(x, z)) - K.g.position.y : 0;
    const pane = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    return { M, maa, pane, kast: (c, x, y, z, w, h, d, ry, rx, rz) => pane(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, rx, rz), sil: (c, x, y, z, r0, r1, h, n = 8) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z), silt: (s, w, h, x, y, z, ry = 0, bg = '#1f5a7a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; } };
  };
  const majake = (A, K, x, z, y) => {
    const { kast } = A; for (let i = 0; i < 10; i++) kast(i % 2 ? 0x4a78a0 : 0x426c92, x, y - .2 + i * .28, z, 6, .28, 4.6);
    for (const s of [-1, 1]) { kast(0x8a8f92, x, y + 3.15, z + s * 1.2, 6.5, .14, 3, 0, s * .6); kast(VA, x + s * 3.02, y, z - 2.3, .14, 2.6, .14); kast(VA, x + s * 3.02, y, z + 2.3, .14, 2.6, .14); }
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) kast(0x426c92, x + s * 2.95, y + 2.6 + i * .28, z, .1, .28, 4 - i * .7);
    for (const dx of [-1.9, 1.9]) { kast(VA, x + dx, y + .85, z - 2.33, 1.15, 1.25, .06); kast(0x2a3a4a, x + dx, y + .97, z - 2.37, .85, .95, .04); kast(VA, x + dx, y + .97, z - 2.4, .06, .95, .03); kast(VA, x + dx, y + 2.1, z - 2.36, 1.35, .22, .08); }
    kast(0x9a4a36, x + 1.5, y + 3.3, z + .3, .45, 1.1, .45); kast(VA, x, y, z - 2.34, 1.3, 2.25, .07); kast(TU, x, y, z - 2.39, 1.05, 2.1, .05); kast(SIB, x + .35, y + 1, z - 2.43, .07, .14, .05);
  };
  Koht({
    id: 'piirissaar_sadam', nimi: 'Piirissaare sadam', x: X0, z: Z0, a: 0, r: 55, kaugus: 450, etak: [], takso: [163360, 112001, 3.05],
    valis(K) {
      const A = abid(K), { kast, sil, pane, silt, maa } = A, G = () => K.G, o = K.o;
      const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      for (let z = -12; z <= 34; z += .55) { const x = -8.2 - (z + 12) * .1; kast(Math.round(z / .55) % 2 ? PUU : 0x7c5e3e, x + .9, maa(x + 1.2, z) + .01, z, 2.2, .07, .5); }
      for (let z = -10; z <= 32; z += 6) { const x = -8.2 - (z + 12) * .1 + .25, y = maa(x + .6, z); sil(0x2c2c2e, x, y - .4, z, .14, .14, .85); sil(0x2c2c2e, x, y + .45, z, .2, .2, .1); K.ring(x, z, .22, y - .5, y + .6); }
      { const x = -3, z = -12, y = maa(x, z); for (const q of [-1.4, 1.4]) { sil(TU, x + q, y - .2, z, .08, .08, 3); K.ring(x + q, z, .12, y - .5, y + 2.6); } silt('PIIRISSAARE SADAM\nsaarel sõidetakse tasa', 3.4, 1, x, y + 2.3, z + .05); silt('PIIRISSAARE SADAM\nsibul müüa', 3.4, 1, x, y + 2.3, z - .05, PI); }
      for (const [x0, z0, n] of [[12, -2, 7], [12, 12, 6]]) for (let r = 0; r < 4; r++) { const x = x0 + 3.5, z = z0 + r * 1.5, y = maa(x, z); kast(MULD, x, y - .25, z, n, .4, .8); for (let i = 0; i < n * 2.6; i++) { const X = x - n / 2 + .25 + i * .38, Y = maa(X, z) + .15; pane(new T.SphereGeometry(.09, 5, 4), i % 5 ? SIB : PUN, X, Y + .03, z + (i % 2 - .5) * .25); for (const q of [-.3, .25]) kast(RO, X, Y, z + (i % 3 - 1) * .18, .035, .45, .035, 0, q * .5, q); } K.takista(x - n / 2, y - .5, z - .4, x + n / 2, y + .4, z + .4); }
      for (const [x, z] of [[9, 3], [9, 9]]) { const y = maa(x, z); for (const q of [-1.2, 1.2]) { kast(TU, x, y - .2, z + q, .12, 2.3, .12); K.ring(x, z + q, .14, y - .5, y + 2); } for (const h of [1.95, 1.3]) { kast(TU, x, y + h, z, .08, .08, 2.7); for (let i = -5; i <= 5; i++) for (let j = 0; j < 4; j++) pane(new T.SphereGeometry(.085 - j * .008, 5, 4), (i + j) % 4 ? SIB : PUN, x + (j % 2 - .5) * .08, y + h - .09 - j * .13, z + i * .21); } }
      { const x = 6.5, z = 6, y = maa(x, z); kast(PUU, x, y + .75, z, 1.1, .1, 2); for (const q of [-.45, .45]) for (const r of [-.9, .9]) kast(TU, x + q, y - .1, z + r, .08, .9, .08); for (let i = 0; i < 16; i++) pane(new T.SphereGeometry(.1, 6, 5), i % 3 ? SIB : PUN, x + (i % 3 - 1) * .26, y + .94, z - .75 + i * .1); K.takista(x - .6, y - .3, z - 1, x + .6, y + .95, z + 1); silt('SIBUL 2 €\nvanik 5 €', 1.3, .7, x - .58, y + .5, z, -H2, '#f0e6cc', '#3a2010');
        const m = K.inimene({ x: x + 1.2, z, y, a: -H2, nimi: 'sibulamemm Agafja', pose: 'seisab', jutt: ['sibul ei valeta kunagi', 'meil kasvab peenar kõrgel, vesi lähedal', 'järv annab kala, muld annab sibula', 'nuta rahulikult, see on terviseks'], look: { top: 0x8a3a5a, hair: 0xd8d8d0, age: 74, female: 1 } });
        tegu('ost', x - 1.3, z - .5, 'Osta sibul (2 €)', () => { if (!G().maksa(2)) return utle('raha pole, käi siis niisama', m); G().fx?.('gulp'); utle(K.pick(['HAMMUSTASIN NAGU ÕUNA', 'silmad jooksevad', 'magus sibul. ausalt', 'keegi ei musita mind täna'])); punkt('sibul', 50, 'sõid saare sibula'); });
        tegu('vanik', x - 1.3, z + .7, 'Osta sibulavanik (5 €)', () => { if (!G().maksa(5)) return utle('viis euri, kullake', m); utle(K.pick(['kaelas nagu medal', 'Opel lõhnab nüüd kodu järele', 'vampiire täna pole'])); punkt('vanik', 60, 'said sibulavaniku'); }); }
      tegu('kitku', 11, 3.5, 'Kitku umbrohtu', () => { const n = o.rohi = (o.rohi || 0) + 1; utle(['üks ohakas', 'see oli vist sibul', 'selg ütles krõks', 'peenar puhas. peaaegu'][(n - 1) % 4]); if (n == 4) G().add(70, 'rohisid sibulapeenart'); });
      { const x = 2, z = 22, y = maa(x, z); for (const q of [-2, 0, 2]) { sil(TU, x, y - .2, z + q, .06, .06, 2.4); K.ring(x, z + q, .1, y - .5, y + 2); } kast(TU, x, y + 2.1, z, .06, .06, 4.2); for (let k = -10; k <= 10; k++) kast(HALL, x, y + .7, z + k * .2, .015, 1.4, .015); for (let k = 0; k < 6; k++) kast(HALL, x, y + .75 + k * .26, z, .015, .015, 4); for (const q of [-1.4, -.2, 1.1]) pane(new T.SphereGeometry(.09, 6, 4), 0xd8622c, x, y + .72, z + q);
        tegu('vork', x - 1, z, 'Näpi võrku', () => { utle(K.pick(['nööp jäi kinni. jäin ise ka', 'üks kuivanud särg, au talle', 'kalamees vaatab aknast halvasti'])); punkt('vork', 20, 'näppisid kalavõrku'); }); }
      { const x = 4, z = -4, y = maa(x, z); kast(TU, x, y - .2, z, 1.4, 1.9, 1.2); kast(0x2a2420, x, y + 1.7, z, 1.6, .15, 1.4); kast(0x15100c, x - .71, y + .5, z, .03, .7, .7); sil(HALL, x + .3, y + 1.85, z, .12, .12, .7); K.takista(x - .7, y - .5, z - .6, x + .7, y + 1.8, z + .6);
        const suits = [0, 1, 2].map(() => { const m = new T.Mesh(new T.SphereGeometry(.18, 6, 5), K.mat(0xd0d0d0, { transparent: true, opacity: .35, depthWrite: false })); K.g.add(m); K.lahti(m); return m; }); K.tick((dt, t) => suits.forEach((m, i) => { const k = (t * .25 + i / 3) % 1; m.position.set(x + .3 + k * .6, y + 2.6 + k * 1.8, z); m.scale.setScalar(.4 + k); }));
        tegu('kala', x - 1.6, z, 'Söö suitsukala (3 €)', () => { if (!G().maksa(3)) return utle('lõhn on tasuta'); G().fx?.('gulp'); utle(K.pick(['latikas. sõrmed läigivad', 'luu kurgus, kõik korras', 'suits on riietes nädal aega'])); punkt('kala', 40, 'sõid Peipsi suitsukala'); }); }
      for (const [x, z, a, c] of [[-4.5, 27, .5, SI], [-3, 30.5, .3, 0x4a7a4a]]) { const y = maa(x, z); kast(c, x, y - .1, z, 1.5, .5, 3.6, a); kast(TU, x, y + .4, z, .15, .12, 3.9, a); for (const q of [-1, 0, 1]) K.ring(x + Math.sin(a) * q * 1.2, z + Math.cos(a) * q * 1.2, .7, y - .5, y + .6); }
      tegu('jarv', -6.8, 14, 'Vaata järve', () => { utle(K.pick(['teist kallast pole. ongi meri', 'paat loksub, kõht kaasa', 'kajakas sihib sibulat', 'siin võiks vanaks saada. või nädalavahetuse'])); punkt('jarv', 20, 'vahtisid Peipsit'); }, 1.8);
      { const x = 19, z = 29, y = maa(x, z); majake(A, K, x, z, y); K.takista(x - 3, y - .5, z - 2.3, x + 3, y + 3, z + 2.3); K.uks(x, z - 2.4, PI, { to: 'tare', label: 'Mine tarre', y });
        silt('TARE\nteed saab alati', 1.5, .6, x - 1.9, y + 2.55, z - 2.45, PI, '#f0e6cc', '#3a2010'); const py = maa(x - 4.2, z - 2); K.asi('pink', x - 4.2, z - 2, H2, { y: py }); K.iste(x - 4.2, z - 2, H2, { h: .45, y: py }); }
      for (const [x, z] of [[24, 18], [27, -6], [3, 33], [26, 34]]) { const y = maa(x, z); sil(0x6a5038, x, y - .3, z, .22, .15, 2.2, 6); for (const [dx, dy, r] of [[0, 2.8, 1.4], [.8, 2.3, .9], [-.7, 2.4, 1]]) pane(new T.IcosahedronGeometry(r, 0), 0x6a9a4a, x + dx, y + dy, z); K.ring(x, z, .3, y - .5, y + 2); }
    },
    sees: {
      tare: { h: 2.6, tee(K) {
        const A = abid(K), { kast, sil, pane, silt, maa } = A, G = () => K.G, o = K.o, x = 19, z = 29, y = 0, x0 = x - 3.2, x1 = x + 3.2, z0 = z - 2.4, z1 = z + 3;
        const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, tegu = (id, px, pz, label, fn) => K.tegu({ id, x: px, z: pz, y, r: 1.3, label, fn });
        for (let i = 0; i < 12; i++) kast(i % 2 ? PUU : 0x96744e, x0 + .27 + i * .533, y - .1, (z0 + z1) / 2, .52, .1, z1 - z0); K.pind(x0, z0, x1, z1, y);
        for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h: 2.6, m: K.mat(0xb0906a), t: .14 }); kast(0xd8ccb0, x, y + 2.6, (z0 + z1) / 2, 6.5, .08, z1 - z0);
        kast(TU, x, y, z0 + .1, 1.05, 2.1, .06); kast(SIB, x + .35, y + 1, z0 + .15, .07, .14, .05); K.uks(x, z0 + .1, 0, { to: null, label: 'Mine välja', y });
        for (const [px, pz, ry] of [[x0 + .09, z + .3, H2], [x1 - .09, z - .6, H2], [x - 1, z1 - .09, 0]]) { kast(VA, px, y + .9, pz, 1.1, 1.05, .04, ry); kast(0x9ac4d8, px, y + 1, pz, .9, .85, .06, ry); kast(VA, px, y + 1, pz, .05, .85, .08, ry); for (const q of [-.66, .66]) kast(0xa03c32, px + (ry ? 0 : q), y + .8, pz + (ry ? q : 0), ry ? .08 : .3, 1.25, ry ? .3 : .08); }
        { const px = x + 2.35, pz = z + 2.15; kast(VA, px, y, pz, 1.6, 1.15, 1.6); kast(VA, px + .35, y + 1.15, pz + .35, .9, 1.45, .9); kast(0x1a1410, px - .82, y + .35, pz, .05, .5, .55); const leek = new T.Mesh(new T.ConeGeometry(.14, .3, 6), new T.MeshBasicMaterial({ color: 0xff8a30 })); leek.position.set(px - .86, y + .55, pz); K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { leek.scale.y = 1 + Math.sin(t * 7) * .15; }); K.takista(px - .8, y, pz - .8, px + .8, y + 2.6, pz + .8);
          tegu('ahi', px - 1.5, pz, 'Soojenda selga', () => { G().varu?.elu?.lahe?.(12); utle(K.pick(['selg sulab', 'memm ütles, et magada ahju peal', 'siit ma ei lähe'])); punkt('ahi', 30, 'soojendasid ahju juures'); }); }
        { const px = x - 1.7, pz = z + 1.5; kast(TU, px, y + .72, pz, 1.5, .08, 1); for (const q of [-.65, .65]) for (const r of [-.4, .4]) kast(TU, px + q, y, pz + r, .08, .72, .08); K.takista(px - .75, y, pz - .5, px + .75, y + .8, pz + .5);
          sil(0xc8a040, px, y + .8, pz, .12, .2, .12); sil(0xd8b450, px, y + .92, pz, .22, .2, .34); sil(0xc8a040, px, y + 1.26, pz, .14, .05, .12); sil(0xf0ece0, px, y + 1.38, pz, .07, .09, .12); for (const q of [-.45, .45]) sil(VA, px + q, y + .8, pz + .15, .06, .07, .11); for (let i = 0; i < 7; i++) pane(new T.TorusGeometry(.055, .022, 5, 8), 0xc89a50, px - .5 + i * .07, y + .83, pz - .3, 0, H2);
          tegu('samovar', px, pz - 1, 'Joo samovariteed', () => { G().fx?.('gulp'); const n = o.tee = (o.tee || 0) + 1; utle(['kuum. KUUM', 'barankaga läheb alla', 'kolmas tass, hakkan juba aru saama', 'põis protestib'][(n - 1) % 4]); if (n == 3) G().add(70, 'jõid saarel kolm tassi teed'); });
          kast(PUU, px, y + .42, pz + .9, 1.5, .08, .35); K.iste(px, pz + .9, PI, { h: .5, y }); }
        { const px = x + 2.6, pz = z - 1.4; kast(TU, px + .25, y, pz, .5, .5, 1.6); for (let i = 0; i < 26; i++) pane(new T.SphereGeometry(.1, 5, 4), i % 4 ? SIB : PUN, px + .1 + (i % 3) * .14, y + .58 + (i % 2) * .08, pz - .7 + i * .055); K.takista(px, y, pz - .8, px + .5, y + .7, pz + .8);
          tegu('loe', px - .8, pz, 'Loe sibulaid', () => { utle(K.pick(['sada kakskümmend... ei, uuesti', 'üks veeres voodi alla', 'neid on rohkem kui saarel inimesi'])); punkt('loe', 20, 'lugesid sibulaid'); }); }
        silt('KALA JA SIBUL\nmuu on lisa', 1.4, .55, x + .9, y + 1.8, z1 - .1, PI, '#f0e6cc', '#3a2010');
        K.inimene({ x: x - .2, z: z + 2.2, y, a: PI, nimi: 'taat Feodor', pose: 'seisab', jutt: ['istu, tee on valmis', 'talvel tullakse jääd mööda', 'habe on mul pikem kui sinul', 'paat läheb siis, kui läheb'], look: { top: 0x3a4a5a, hair: 0xc8c8c0, age: 81, beard: 1 } });
        K.valgus(x, y + 2.35, z + .3, 0xffd8a0, 8, 9);
      } }
    }, tapp: []
  });
}
