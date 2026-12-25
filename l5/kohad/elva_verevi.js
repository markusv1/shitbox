// Lake Verevi beach in Elva: the sand, the boardwalk along the shore, pines on the slope, changing cabins, the lifeguard chair, the jetty and the little beach cafe. Frame: at the south end of the beach, +z south, the lake lies north-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 99315, Z0 = 131255;
  const LAUD = 0xb08a5c, TUME = 0x6a4a30, VALGE = 0xf4f1e8;
  function abid(K) {
    const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    const P = (col, ...q) => { const p = []; for (let i = 1; i + 1 < q.length; i++) p.push(...q[0], ...q[i], ...q[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return K.mesh(g, c(col)); };
    const C = (x, y, z, r0, r1, h, col, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), c(col), x, y, z);
    const silt = (t, x, y, z, w, h, a = 0, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    return { c, B, P, C, silt };
  }
  Koht({
    id: 'elva_verevi', nimi: 'Verevi rand', x: X0, z: Z0, a: 0, r: 75, kaugus: 350, etak: [], jata: true, takso: [99315, 131289.5, H2], tapp: [],
    valis(K) {
      const { c, B, P, C, silt } = abid(K), G = () => K.G, W = K.G.W, h0 = W.ground(X0, Z0), maa = (x, z) => W.ground(X0 + x, Z0 + z) - h0, vesi = 49.85 - h0;
      const rada = [[-36, 0], [-20, 1], [-7, -2], [2, -13], [9, -34], [16, -50], [29, -72]];
      for (let i = 0; i + 1 < rada.length; i++) {
        const [ax, az] = rada[i], [bx, bz] = rada[i + 1], l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l / 2), a = Math.atan2(bx - ax, bz - az), sx = Math.cos(a), sz = -Math.sin(a);
        for (let k = 0; k < n; k++) { const u = k / n, v = (k + 1) / n, x = ax + (bx - ax) * u, z = az + (bz - az) * u, X = ax + (bx - ax) * v, Z = az + (bz - az) * v, y = maa(x, z) + .1, Y = maa(X, Z) + .1;
          P(k % 2 ? LAUD : 0xa27e52, [X - sx * 1.1, Y, Z - sz * 1.1], [X + sx * 1.1, Y, Z + sz * 1.1], [x + sx * 1.1, y, z + sz * 1.1], [x - sx * 1.1, y, z - sz * 1.1]); }
      }
      const dy = vesi + 1.2, PX = -18;
      const kald = (z0, z1, y0, y1) => P(LAUD, [PX - 1, y0, z0], [PX + 1, y0, z0], [PX + 1, y1, z1], [PX - 1, y1, z1]);
      const ya = maa(PX, -2) + .12; kald(-2, -6, ya, dy); B(PX - 1, dy - .15, -30, PX + 1, dy, -6, LAUD); B(PX - 4, dy - .15, -34, PX + 4, dy, -30, LAUD);
      K.pind(PX - 1, -6, PX + 1, -2, (x, z) => ya + (dy - ya) * (-2 - z) / 4); K.pind(PX - 1, -30, PX + 1, -6, dy); K.pind(PX - 4, -34, PX + 4, -30, dy);
      for (let z = -10; z >= -34; z -= 4) for (const x of [PX - .95, PX + .95]) C(x, dy - 1.3, z, .12, .12, 2.8, TUME, 6);
      for (const s of [-1, 1]) { for (let z = -12; z >= -28; z -= 4) B(PX + s - .05, dy, z - .05, PX + s + .05, dy + .9, z + .05, VALGE); B(PX + s - .06, dy + .9, -28, PX + s + .06, dy + .98, -12, VALGE); K.takista(PX + s - .1, dy, -30, PX + s + .1, dy + 1, -10); }
      B(PX + 2.2, dy, -35.4, PX + 3, dy + .12, -32.6, VALGE); B(PX + 2.3, dy, -33, PX + 2.9, dy + .08, -32.2, 0x4a78b0);
      K.tegu({ id: 'ong', x: PX + 2.5, z: -32, y: dy, r: 1.6, label: 'Viska õng vette', fn() { const g = G(), q = K.o; g.fx('splash'); q.kala = (q.kala || 0) + 1; g.say(g.P, K.pick(['näkkab, ei näkka', 'sain ühe vana plätu', 'ahven, suurem kui mu pöial', 'kala naeris mind välja']), 2.6); if (q.kala == 3) g.add(30, 'said Verevist kalamehejutu'); } });
      for (let i = 0; i < 3; i++) { const x = -34 + i * 2.6, z = 5.5, y = maa(x, z), col = [0xd8503a, 0x3a7ab8, 0xe8b838][i];
        B(x - 1, y - .5, z + .7, x + 1, y + 2.2, z + .8, col, true); for (const s of [-1, 1]) B(x + s * .95 - .05, y + .3, z - .7, x + s * .95 + .05, y + 2.2, z + .7, col, true); B(x - 1, y + .5, z - .75, x + .3, y + 2, z - .7, VALGE); B(x - 1.1, y + 2.2, z - .8, x + 1.1, y + 2.3, z + .85, TUME); }
      K.tegu({ id: 'kabiin', x: -31.4, z: 4, y: maa(-31.4, 4), r: 2.2, label: 'Vaheta püksid', fn() { const g = G(); g.say(g.P, K.pick(['keegi piilus alt', 'püksid tagurpidi, sobib', 'kabiinis haiseb kalale', 'jalad paistsid kõigile']), 2.6); if (!K.o.kab) { K.o.kab = 1; g.add(15, 'vahetasid püksid ära'); } } });
      const lx = -9, lz = -7, ly = maa(lx, lz); for (const [a, b] of [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]]) B(lx + a - .07, ly - .3, lz + b - .07, lx + a + .07, ly + 1.8, lz + b + .07, VALGE); B(lx - .85, ly + 1.8, lz - .85, lx + .85, ly + 1.9, lz + .85, 0xd8503a); B(lx - .85, ly + 1.9, lz + .75, lx + .85, ly + 2.8, lz + .85, 0xd8503a); K.takista(lx - .8, ly, lz - .8, lx + .8, ly + 1.8, lz + .8);
      const valvur = K.inimene({ x: lx, z: lz, y: ly + 1.9, a: PI + .6, pose: 'seisab', nimi: 'rannavalve', look: { age: 24, hair: 0xd8b060, top: 0xd8301a, skin: 0xd9a27c }, jutt: ['ära jookse kail', 'ma näen kõike', 'uppumine on keelatud', 'vesi on kakskümmend kraadi, umbes'] });
      K.tegu({ id: 'valve', x: lx, z: lz + 1.8, y: maa(lx, lz + 1.8), r: 1.5, label: 'Küsi vee kohta', fn() { G().say(valvur, K.pick(['soe, kui sa ise oled soe', 'haug hammustas eile ühte varvast', 'kai otsast on sügav, sina oled madal']), 2.8); } });
      const vari = (x, z, col) => { const y = maa(x, z); C(x, y + 1, z, .04, .04, 2.1, 0xc8c8c8, 6); C(x, y + 2.1, z, 1.3, .05, .45, col, 10); B(x - .5, y - .02, z + .5, x + .5, y + .05, z + 2.4, col); K.ring(x, z, .1, y, y + 2); };
      vari(-27, -2.2, 0xe86a3a); vari(5, -28, 0x3a9ad0); vari(12, -44, 0xe8c838);
      for (const [x, z] of [[-24, -1.6], [8, -26.5]]) { const y = maa(x, z); B(x - .45, y - .02, z - .9, x + .45, y + .06, z + .9, 0x8ac04a); K.iste(x, z, -PI * .75, { h: .12, y, low: 1 }); }
      const onu = K.inimene({ x: -28, z: -1, y: maa(-28, -1), a: PI, pose: 'istub', nimi: 'Uno', look: { age: 58, hair: 0x8a8278, top: 0xe0b090, skin: 0xd8806a }, jutt: ['olen siin juunist saati', 'põlesin ära, väga mõnus', 'vesi on liiga märg', 'männi all on parem'] });
      K.inimene({ x: 6, z: -27, y: maa(6, -27), a: -H2, pose: 'istub', nimi: 'Triin', look: { age: 27, woman: true, hair: 0x5a2a18, top: 0x2aa0a0, skin: 0xecc4a4 }, jutt: ['ära pritsi mind', 'loen, ära sega', 'kohvikus on jäätist'] });
      K.tegu({ id: 'kreem', x: -26.8, z: .2, y: maa(-26.8, .2), r: 1.4, label: 'Määri Uno selga', fn() { G().say(onu, K.pick(['aa jah, natuke vasakule', 'see oli sinep v', 'aitäh, võõras mees']), 2.6); if (!K.o.kreem) { K.o.kreem = 1; G().add(20, 'päästsid ühe selja'); } } });
      { const x = -30, z = 11, y = maa(x, z); for (const s of [-3, 3]) { B(x + s - .06, y - .5, z - .06, x + s + .06, y + 2.4, z + .06, 0x3a3d42, true); } for (let h = 1.5; h <= 2.3; h += .2) B(x - 3, y + h, z - .01, x + 3, y + h + .025, z + .01, VALGE); const pall = K.lahti(K.mesh(new T.SphereGeometry(.22, 8, 6), c(0xf8d830), x + 1, y + .22, z - 1.5)); let t0 = -9, T1 = 0; K.tick((dt, t) => { T1 = t; const u = t - t0; pall.position.y = y + .22 + (u < 2 ? Math.abs(Math.sin(u * PI)) * 3 * (1 - u / 2) : 0); });
        K.tegu({ id: 'pall', x: x + 1, z: z - 2.5, y, r: 1.5, label: 'Löö palli', fn() { t0 = T1; G().fx('clank'); G().say(G().P, K.pick(['SERV', 'see läks järve v', 'ma olen proff']), 2); } }); }
      const mand = (x, z, h) => { const y = maa(x, z); C(x, y + h * .36 - .3, z, .24, .16, h * .72 + .6, 0x6a4632, 6); C(x, y + h * .68, z, .17, .12, h * .36, 0xb06a3a, 6); for (const [dy, r, dx, dz] of [[.74, 1.9, .3, 0], [.86, 1.5, -.3, .2], [.97, 1, 0, -.1]]) C(x + dx, y + h * dy, z + dz, r, r * .25, h * .1, dy > .8 ? 0x3a5a36 : 0x2f4c30, 7); K.ring(x, z, .28, y - .5, y + 4); };
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (const [x, z] of [[-42, 9], [-38, 15], [-24, 9], [-19, 14], [-12, 8], [-6, 13], [6, 3], [10, -8], [13, -3], [15, -17], [21, -14], [17, -29], [23, -40], [26, -33], [24, -53], [31, -60], [36, -48], [38, -68], [33, -22], [28, -5], [-45, 2], [-14, 20], [8, 16]]) mand(x + r() * 2 - 1, z + r() * 2 - 1, 11 + r() * 5);
      { const x = -3, z = 6, y = maa(x, z); for (const s of [-1.2, 1.2]) B(x + s - .06, y - .5, z - .06, x + s + .06, y + 2.6, z + .06, TUME, true); silt('VEREVI RAND\nprügi võta kaasa', x, y + 2.05, z + .08, 2.8, 1, 0, { bg: '#2a5a48', fg: '#fff' }); silt('VEREVI RAND\nvesi on märg', x, y + 2.05, z - .08, 2.8, 1, PI, { bg: '#2a5a48', fg: '#fff' }); }
      for (const [x, z, a] of [[-14, 3.2, PI], [5, -12, -H2 - .6], [13, -37, -H2 - .4]]) { const y = maa(x, z) + .08, cs = Math.cos(a), sn = Math.sin(a), p = (dx, h, dz, w, hh, d, col) => { const m = K.mesh(new T.BoxGeometry(w, hh, d), c(col), x + dx * cs + dz * sn, y + h, z - dx * sn + dz * cs); m.rotation.y = a; }; p(0, .43, 0, 1.8, .07, .46, LAUD); p(0, .8, -.22, 1.8, .3, .06, LAUD); for (const e of [-.75, .75]) p(e, .2, 0, .08, .45, .4, TUME); K.iste(x, z, a, { h: .46, y }); }
      const kx = 20, kz = 8, ky = maa(kx, 5);
      B(kx - 3, ky - 2, kz - 2.5, kx + 3, ky + 2.8, kz + 2.5, 0x4a8a8a, true); for (let x = kx - 2.8; x < kx + 3; x += .5) B(x, ky, kz - 2.53, x + .04, ky + 2.8, kz - 2.5, 0x3a7070);
      P(0xc0503a, [kx - 3.4, ky + 2.75, kz - 4], [kx - 3.4, ky + 3.9, kz], [kx + 3.4, ky + 3.9, kz], [kx + 3.4, ky + 2.75, kz - 4]); P(0xb04834, [kx + 3.4, ky + 2.75, kz + 3], [kx + 3.4, ky + 3.9, kz], [kx - 3.4, ky + 3.9, kz], [kx - 3.4, ky + 2.75, kz + 3]);
      for (const s of [-1, 1]) { const q = [[kx + s * 3, ky + 2.8, kz + 2.5], [kx + s * 3, ky + 2.8, kz - 2.5], [kx + s * 3, ky + 3.8, kz]]; P(0x4a8a8a, ...(s > 0 ? q : q.reverse())); }
      B(kx - 2.3, ky + 1.1, kz - 2.56, kx - .7, ky + 2.1, kz - 2.52, 0x2a4050); B(kx - 2.4, ky + 1, kz - 2.75, kx - .6, ky + 1.1, kz - 2.5, VALGE); B(kx + .5, ky, kz - 2.55, kx + 1.7, ky + 2.2, kz - 2.52, VALGE);
      silt('RANNAPUHVET', kx, ky + 2.55, kz - 2.58, 3.4, .45, PI, { bg: '#f4f1e8', fg: '#c0503a' });
      K.pind(kx - 2, kz - 4.5, kx + 3, kz - 2.5, ky);
      K.uks(kx + 1.1, kz - 2.52, PI, { to: 'puhvet', label: 'Mine puhvetisse', y: ky, w: 1.2 });
    },
    sees: {
      puhvet: { h: 3, tee(K) {
        const { B, C, silt } = abid(K), G = () => K.G, x0 = 17, x1 = 23.6, z0 = 5.6, z1 = 11.4;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0xb08a5c);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 3, e, 0xa8d0c8, true);
        B(x0, 3, z0, x1, 3.1, z1, VALGE); C(20.3, 2.7, 8.4, .3, .1, .25, 0xfff0c0); K.valgus(20.3, 2.5, 8.4, 0xfff0d0, 7, 9);
        K.uks(21.1, z0 + .08, 0, { to: null, label: 'Mine randa', w: 1.2 }); B(20.5, 0, z0, 21.7, 2.2, z0 + .04, VALGE);
        B(18, 0, 9.4, 22.6, 1.05, 10, 0x4a8a8a, true); B(17.95, 1.05, 9.35, 22.65, 1.12, 10.05, 0xe8dcc0);
        for (const [x, col] of [[18.4, 0xf8a0b0], [18.9, 0xf8f0c0], [19.4, 0x6a4030]]) { C(x, 1.22, 9.7, .18, .2, .2, col, 10); }
        for (let x = 17.6; x < 23; x += .3) for (const y of [1.6, 2.1]) C(x, y + .15, 11.25, .07, .03, .3, [0x6a9a3a, 0xc07a30, 0x3a6ac0, 0xc03a3a][(x * 3.3 + y | 0) % 4], 6); for (const y of [1.55, 2.05]) B(17.4, y, 11.1, 23.2, y + .05, 11.4, 0x6a4a30);
        const Sirje = K.inimene({ x: 20.6, z: 10.6, a: PI, pose: 'tootab', nimi: 'Sirje', look: { age: 52, woman: true, hair: 0xc04a2a, top: 0xf4f1e8, skin: 0xecc4a4 }, jutt: ['jäätis sulab, otsusta', 'liivaga sisse ei tule', 'kalja on külm', 'eile oli järjekord ukseni'] });
        const ost = (id, x, label, hind, txt) => K.tegu({ id, x, z: 8.7, r: .9, label: `${label} ${hind} €`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(Sirje, 'raha jäi randa v'); g.fx('gulp'); g.say(g.P, K.pick(txt), 2.4); } });
        ost('jaatis', 18.5, 'Söö jäätist', 2, ['aju külmus ära', 'vanilje, mitte liiv', 'tilkus varvastele']); ost('kali', 20.4, 'Joo kalja', 2, ['kali nagu vanaema tegi', 'mullid ninas', 'peaaegu nagu õlu']); ost('viiner', 22.2, 'Võta viineripirukas', 3, ['kuum seest, külm väljast', 'viiner põgenes', 'ketšup maksab eraldi v']);
        for (const [x, z] of [[18.2, 7.2]]) { C(x, .72, z, .55, .55, .06, VALGE, 12); C(x, .35, z, .06, .06, .7, 0x6a6e74, 6); K.ring(x, z, .5, 0, .8); for (const s of [-1, 1]) { B(x - .25, .42, z + s * .95 - .22, x + .25, .47, z + s * .95 + .22, 0xd8503a); B(x - .04, 0, z + s * .95 - .04, x + .04, .42, z + s * .95 + .04, 0x6a6e74); K.iste(x, z + s * .95, s > 0 ? PI : 0, { h: .47 }); } }
        silt('MENÜÜ\nkõik on otsas\nvälja arvatud see mis on', x0 + .03, 2, 9, 2.2, 1, H2, { bg: '#22302a', fg: '#f4f1e8' });
      } }
    }
  });
}
