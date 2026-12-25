// Tartu observatoorium at Tõravere: the tall white tower of the 1.5 m telescope with its silver dome and the Stellaarium exhibition inside, the small dome huts on the meadow. Frame: the middle of the big tower, +z north to the door, +x west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 102331.6, Z0 = 127017;
  const VALGE = 0xeeece4, HALL = 0x9aa0a6, TUME = 0x39424c, HOBE = 0xcfd6dc, KOLL = 0xf0c040, SIN = 0x2e5c9a, PUNA = 0xb84a32;
  const VAIKE = [[102579, 127061.7, 4, 'a'], [102549, 127062.2, 3.1, 'b'], [102581.1, 127120.8, 4.1, 'c']];
  const abid = K => {
    const c = (col, o) => typeof col == 'number' ? K.mat(col, o) : col;
    return { c,
      C: (col, x, y, z, r0, r1, h, n = 12, o) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), c(col, o), x, y + h / 2, z),
      S: (col, x, y, z, r, o, a = 0, b = PI * 2, t0 = 0, t1 = PI, n = 16) => K.mesh(new T.SphereGeometry(r, n, 8, a, b, t0, t1), c(col, o), x, y, z),
      B: (col, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s),
      silt: (t, x, y, z, w, h, a = 0, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; } };
  };
  const kuppel = (K, x, y, z, r) => { const { S } = abid(K); S(HOBE, x, y, z, r, undefined, H2 + .15, PI * 2 - .3, 0, H2, 20); S(TUME, x, y, z, r * .97, undefined, H2 - .25, .5, 0, H2, 3); };
  const torn = (K, lahe) => {
    const { C, B } = abid(K);
    C(VALGE, 0, -1, 0, 9.3, 9.3, 16, lahe ? 20 : 10); C(HALL, 0, 15, 0, 10.2, 10.2, .4, lahe ? 20 : 10); C(VALGE, 0, 15.4, 0, 7.4, 7.4, .8, 16); kuppel(K, 0, 16.2, 0, 7.4);
    B(VALGE, -7.2, -1, -13, 7.1, 7, -5.5); B(HALL, -7.4, 7, -13.2, 7.3, 7.3, -5.3);
    B(VALGE, -2, -1, 8, 2.8, 3.6, 15); B(HALL, -2.3, 3.6, 8, 3.1, 3.9, 15.3);
  };
  Koht({
    id: 'toravere_observatoorium', nimi: 'Tõravere observatoorium', x: X0, z: Z0, a: PI, r: 270, kaugus: 900, etak: [669965, 670067, 670027, 670171], takso: [102352, 127013, -2.12], tapp: [],
    valis(K) {
      const { c, C, B, silt, S } = abid(K), W = K.G.W, h0 = W.ground(X0, Z0);
      torn(K, 1);
      C(HALL, 0, -1, 0, 9.5, 9.5, 2, 20);
      for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2, s = Math.sin(a), q = Math.cos(a); B(HALL, s * 10 - .06, 15.4, q * 10 - .06, s * 10 + .06, 16.5, q * 10 + .06); if (i % 2) for (const y of [2.6, 6.4, 10.2]) K.kastR(s * 9.22, q * 9.22, a, .45, .1, y, y + 1.7, c(TUME), false); }
      const rail = K.mesh(new T.TorusGeometry(10, .07, 4, 40), c(HALL), 0, 16.5, 0); rail.rotation.x = H2;
      for (let x = -6; x <= 6; x += 3) for (const y of [1.2, 4.4]) B(TUME, x - .7, y, -13.1, x + .7, y + 1.6, -12.98);
      for (const s of [-1, 1]) for (const y of [1.2, 4.4]) B(TUME, s * 7.2 - .1, y, -11.8, s * 7.2 + .1, y + 1.6, -9.8);
      B(TUME, -.8, 0, 14.95, 1.6, 2.6, 15.08); B(HALL, .37, 0, 15.06, .43, 2.6, 15.12);
      silt('STELLAARIUM', .4, 3.15, 15.36, 4, .7, 0, { bg: '#1c2d55', fg: '#ffe9a0' });
      silt('TARTU OBSERVATOORIUM', 0, 13.4, 9.5, 8, .9, 0, { bg: '#eeece4', fg: '#1c2d55' });
      K.ring(0, 0, 9.35, -2, 15); K.takista(-7.2, -2, -13, 7.1, 7, -5.5); K.takista(-2, -2, 8, -.9, 3.6, 15); K.takista(1.7, -2, 8, 2.8, 3.6, 15); K.takista(-.9, -2, 8, 1.7, 3.6, 14.9);
      for (const [x, y, z, r, col] of [[7, 1.6, 17, 1, KOLL], [9.4, 1, 17.5, .35, 0x8fa8c0], [11, 1.1, 17.5, .55, PUNA]]) { C(HALL, x, 0, z, .08, .08, y - r, 6); S(col, x, y, z, r); K.ring(x, z, r * .8, 0, 2); }
      for (const [X, Z, r, id] of VAIKE) {
        const x = X0 - X, z = Z0 - Z, y = W.ground(X, Z) - h0;
        C(VALGE, x, y - 1, z, r, r, 3.6, 12); C(HALL, x, y + 2.6, z, r + .2, r + .2, .2, 12); kuppel(K, x, y + 2.8, z, r - .1); B(TUME, x - .55, y, z + r - .12, x + .55, y + 2, z + r + .05); K.ring(x, z, r, y - 1, y + 4);
        K.tegu({ id: 'uks_' + id, x, z: z + r + .9, y, r: 1.5, label: 'Koputa kuplile', fn: () => { K.G.say(K.G.P, K.pick(['seest kostab norskamist', 'ära sega, mõõdetakse', 'keegi ütles: päike', 'luuk on kinni']), 2.4); if (!K.o[id]) { K.o[id] = 1; K.G.add(25, 'koputasid teleskoobile'); } } });
      }
      K.uks(.4, 15.15, 0, { to: 'naitus', label: 'Mine Stellaariumi', w: 2.4 });
      const giid = K.inimene({ x: -4, z: 17, a: .3, nimi: 'giid', pose: 'seisab', look: { top: SIN, hair: 0x4a3420, glasses: 1, age: 31, female: 1 }, jutt: ['suur kuppel, suur peegel', 'poolteist meetrit peeglit', 'päeval tähti ei näe, muud näed', 'tule sisse, maakera on soojas'] });
      K.tegu({ id: 'vaata', x: 5, z: 20, r: 2.5, label: 'Vaata kuplit', fn: () => { K.G.say(K.G.P, K.pick(['nagu hiiglase muna', 'selle saaks sauna katuseks', 'see vaatab vastu v']), 2.4); if (!K.o.kuppel) { K.o.kuppel = 1; K.G.say(giid, 'ära kaela välja väända', 2.4); K.G.add(30, 'imetlesid kuplit'); } } });
    },
    kauge(K) { World.ground(X0, Z0); torn(K, 0); },
    sees: {
      naitus: { h: 6, valgus: { taevas: 0xdfe8ff, maa: 0x50566a }, tee(K) {
        const { c, C, B, S, silt } = abid(K), G = () => K.G, o = K.o, R = 8.6, SE = c(0x23304e, { emissive: 0x0c1020 });
        for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; K.kastR(Math.sin(a) * (R + .15), Math.cos(a) * (R + .15), a, 1.16, .15, 0, 5.4, SE, true); }
        K.pind(-R, -R, R, R, 0); C(0x6a6f7a, 0, -.2, 0, R + .2, R + .2, .2, 24); C(0x141a2c, 0, 5.4, 0, R + .2, R + .2, .15, 24);
        for (let i = 0; i < 90; i++) { const a = K.rnd() * PI * 2, y = 1.8 + K.rnd() * 3.4, s = .03 + K.rnd() * .04; K.kastR(Math.sin(a) * (R - .02), Math.cos(a) * (R - .02), a, s, .01, y, y + s * 2, c(0xfff6c8, { emissive: 0xfff6c8 }), false); }
        for (const [x, y, z, r, col] of [[0, 4.2, 0, .9, KOLL], [1.8, 4.3, .4, .14, 0xa8a29a], [-2.4, 4, -.8, .22, 0xd8b070], [1.2, 3.9, -3, .24, 0x3f7fc0], [-3.6, 4.4, 2, .18, PUNA], [4, 4.2, 2.4, .65, 0xc89868], [-4.4, 3.9, -3.2, .5, 0xdcc48c], [5.2, 4.3, -3.4, .34, 0x7fd0d8], [-1, 4.5, 5.6, .33, 0x3858b8]]) { S(col, x, y, z, r, col == KOLL ? { emissive: 0x806000 } : undefined); C(HALL, x, y + r, z, .012, .012, 5.4 - y - r, 4); }
        const ring = K.mesh(new T.TorusGeometry(.8, .06, 4, 24), c(0xe8d8a8), -4.4, 3.9, -3.2); ring.rotation.x = 1.2;
        C(TUME, -5, 0, 2.4, .5, .4, .9, 8); const kivi = K.mesh(new T.DodecahedronGeometry(.34), c(0x5a4a40), -5, 1.18, 2.4); kivi.rotation.set(.4, 1, .2); K.ring(-5, 2.4, .55, 0, 1.5); silt('METEORIIT', -5, .6, 2.91, .8, .2, 0);
        B(HALL, 4.4, 0, 2, 5.6, .15, 3.2, true); B(TUME, 4.95, .15, 1.95, 5.05, 1.4, 2.05); silt('KUU KAAL', 5, 1.5, 2.08, .9, .3, 0, { bg: '#141414', fg: '#7dff8a' });
        C(VALGE, 5.4, 0, -3.6, .5, .5, .1, 10); for (const s of [-.18, .18]) C(VALGE, 5.4 + s, .1, -3.6, .15, .14, .8, 8); C(VALGE, 5.4, .9, -3.6, .34, .3, .75, 10); S(VALGE, 5.4, 1.98, -3.6, .3); S(0xc8962c, 5.33, 1.98, -3.42, .18); K.ring(5.4, -3.6, .55, 0, 2.3);
        C(VALGE, -2.2, 0, -6.4, .7, .5, 2.6, 12); C(PUNA, -2.2, 2.6, -6.4, .5, 0, 1.1, 12); for (const s of [-1, 1]) B(PUNA, -2.2 + s * .6 - .25, 0, -6.45, -2.2 + s * .6 + .25, .8, -6.35); S(SIN, -2.2, 1.7, -5.78, .2); K.ring(-2.2, -6.4, .85, 0, 4);
        B(TUME, 1.9, 0, -6.1, 2.9, .45, -5.2, true); B(PUNA, 1.9, .45, -6.3, 2.9, 1.6, -6.05); for (const x of [1.82, 2.86]) B(HALL, x, .45, -6.1, x + .12, .75, -5.3);
        silt('PÄIKESESÜSTEEM', 0, 2.9, -R + .2, 4.4, .6, 0, { bg: '#10162a', fg: '#ffe9a0' });
        for (let i = 0; i < 9; i++) B(HALL, -6.9 + i * .08, i * .34, -2.6 + i * .42, -5.9 + i * .08, i * .34 + .1, -2.1 + i * .42); K.takista(-7, 0, -2.6, -5.2, 3, 1.4);
        K.uks(-5.4, -3.4, H2, { to: 'kuppel', label: 'Mine kuplisse' });
        silt('KUPPEL ↑', -7.2, 2.6, -3.6, 1.6, .4, H2);
        K.uks(.4, R - .2, PI, { to: null, label: 'Mine välja', w: 2.4 }); B(TUME, -.8, 0, R - .12, 1.6, 2.6, R - .04);
        K.valgus(0, 4.2, 0, 0xffe0a0, 8, 20); K.valgus(0, 3.5, 5, 0xbcd0ff, 4, 12);
        const giid = K.inimene({ x: 2.6, z: 3.4, a: -2.4, nimi: 'giid', pose: 'seisab', look: { top: SIN, hair: 0x4a3420, glasses: 1, age: 31, female: 1 }, jutt: ['päike on see suur kollane', 'kuu peal kaalud kuus korda vähem', 'meteoriiti võib katsuda', 'raketiga sõitu ei anna', 'kuppel on trepist üles'] });
        K.tegu({ id: 'kivi', x: -4.2, z: 2.6, r: 1.3, label: 'Katsu meteoriiti', fn: () => { G().say(G().P, K.pick(['külm nagu eks', 'raske, kuradi raske', 'see tuli kaugemalt kui Kerb']), 2.4); if (!o.kivi) { o.kivi = 1; G().add(60, 'katsusid tähetolmu'); } } });
        K.tegu({ id: 'kaal', x: 5, z: 3.4, r: 1.3, label: 'Astu kuukaalule', fn: () => { G().toast(K.pick(['13 KILO', '14 KILO, peale lõunat', '12 KILO, pükstega'])); G().say(G().P, 'kolin kuu peale', 2.4); if (!o.kaal) { o.kaal = 1; G().add(50, 'kaalusid kuul'); } } });
        K.tegu({ id: 'skafander', x: 4.4, z: -3.2, r: 1.4, label: 'Küsi skafandrilt teed', fn: () => G().say(G().P, K.pick(['ei vasta, raadio maas', 'keegi on sees v', 'see pissib kuhu']), 2.4) });
        K.iste(2.4, -5.6, 0, { h: .45 });
        K.tegu({ id: 'start', x: 2.4, z: -4.2, r: 1.4, label: 'Vajuta STARDINUPPU', fn: () => { const n = [10, 3, 2, 1]; n.forEach((v, i) => G().hiljem(i * .6, () => G().toast(String(v)))); G().hiljem(2.6, () => { G().toast('LÕKS LAHTI', 'huge'); G().say(giid, 'keegi vajutab seda iga päev', 2.6); if (!o.start) { o.start = 1; G().add(40, 'saatsid raketi teele'); } }); } });
      } },
      kuppel: { h: 10, valgus: { taevas: 0x9ab0e0, maa: 0x3a3a48 }, tee(K) {
        const { c, C, B, S, silt } = abid(K), G = () => K.G, o = K.o, R = 8.4, SE = c(0xd8d8d2), IN = c(0xaab2bc, { side: T.BackSide, emissive: 0x141820 });
        for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; K.kastR(Math.sin(a) * (R + .15), Math.cos(a) * (R + .15), a, 1.13, .15, 0, 2.8, SE, true); }
        K.pind(-R, -R, R, R, 0); C(0x7a5a3c, 0, -.2, 0, R + .2, R + .2, .2, 24);
        S(IN, 0, 2.8, 0, R + .2, undefined, 0, PI * 2, 0, H2, 24);
        const taevas = new T.Group(), osa = (g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); taevas.add(q); return q; };
        osa(new T.SphereGeometry(R + .12, 3, 8, -H2 - .2, .4, .1, H2 - .3), new T.MeshBasicMaterial({ color: 0x0b1436, side: T.BackSide }), 0, 2.8, 0);
        for (let i = 0; i < 24; i++) { const t = .2 + K.rnd() * 1, p = -.14 + K.rnd() * .28, r = R; osa(new T.OctahedronGeometry(.05 + K.rnd() * .06), new T.MeshBasicMaterial({ color: 0xfff6c8 }), Math.sin(p) * Math.sin(t) * r, 2.8 + Math.cos(t) * r, -Math.cos(p) * Math.sin(t) * r); }
        taevas.visible = !!o.luuk; K.g.add(taevas); K.lahti(taevas);
        C(TUME, 0, 0, -1, 1.6, 1.3, 1, 12); for (const s of [-1, 1]) B(SIN, s * 1.15 - .18, 1, -1.5, s * 1.15 + .18, 3.6, -.5);
        const toru = K.mesh(new T.CylinderGeometry(.85, .85, 5.2, 16), c(VALGE), 0, 3.5, -1); toru.rotation.x = -.75;
        for (const k of [-2.6, 0, 2.6]) { const v = K.mesh(new T.CylinderGeometry(.95, .95, .3, 16), c(k > 0 ? TUME : HALL), 0, 3.5 + Math.cos(.75) * k, -1 - Math.sin(.75) * k); v.rotation.x = -.75; }
        C(TUME, 0, 1.2, .9, .09, .09, .6, 8); const ok = K.mesh(new T.CylinderGeometry(.09, .09, .5, 8), c(0x151517), 0, 1.75, 1.1); ok.rotation.x = .9;
        K.takista(-1.6, 0, -2.6, 1.6, 4, .6);
        B(TUME, 4.2, 0, -2, 5.4, .9, 0, true); for (const z of [-1.6, -.6]) B(0x0e2a1c, 5.1, .9, z - .35, 5.18, 1.5, z + .35); silt('1,5 m', 4.19, .5, -1, 1.2, .4, -H2, { bg: '#141414', fg: '#7dff8a' });
        K.uks(-6.6, -3, H2, { to: 'naitus', label: 'Mine alla' }); B(TUME, -7.9, 0, -4, -7.5, .06, -2); for (const z of [-4, -2]) B(HALL, -7.6, 0, z - .04, -7.4, 1.1, z + .04);
        K.valgus(0, 6, 3, 0xffe8c0, 10, 20); K.valgus(-3, 3, -4, 0xbcd0ff, 4, 10);
        const astro = K.inimene({ x: 3.4, z: .6, a: -1.9, nimi: 'astronoom', pose: 'seisab', look: { top: 0x5a3a2a, hair: 0x9a9288, age: 58 }, jutt: ['öösiti olen mina üleval', 'spektrit mõõdame, mitte horoskoopi', 'pilves ilmaga joome teed', 'ära hinga peeglile', 'luuk käib nupust'] });
        K.tegu({ id: 'luuk', x: 3.6, z: 1.6, r: 1.9, label: () => o.luuk ? 'Sulge luuk' : 'Ava luuk', fn: () => { o.luuk = !o.luuk; taevas.visible = o.luuk; G().fx?.('pick'); G().toast(o.luuk ? 'KRRRR... taevas' : 'KOLKS'); if (o.luuk && !o.luuk1) { o.luuk1 = 1; G().add(60, 'avasid kupli luugi'); } } });
        K.tegu({ id: 'okulaar', x: 0, z: 1.8, r: 1.5, label: 'Vaata teleskoopi', fn: () => { if (!o.luuk) return G().say(astro, 'ava enne luuk', 2.2); const [t, s] = K.pick([['SATURN', 'rõngad on päris'], ['KUU', 'auke täis nagu meie tee'], ['JUPITER', 'neli kuud kõrval'], ['üks täpp', 'väga kallis täpp']]); G().toast(t); G().say(G().P, s, 2.4); if (!o.vaatas) { o.vaatas = 1; G().add(120, 'vaatasid tähti'); } } });
        K.iste(3.2, 3.6, PI, { h: .45 }); B(0x8a5a2f, 2.9, 0, 3.4, 3.5, .45, 3.9);
      } }
    }
  });
}
