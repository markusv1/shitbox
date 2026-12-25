// Virtsu: the last petrol station and shop before the ferry ("Jettõli"): a canopy over the pumps of the map and a little shop behind it. Frame: the pumps, +z to the main road.
{
  const T = THREE, PI = Math.PI;
  const RIDA = ['JETTÕLI', 'VIIMANE POOD ENNE MERD', '95  1.79   D  1.69', 'KOHV  VIINER  ÕLU', 'PRAAMINI 4 KM', 'WC ON VÕTMEGA'];
  let AT;
  const atlas = K => AT ||= K.tex(512, 384, g => RIDA.forEach((t, i) => { g.fillStyle = i ? i == 2 ? '#10141c' : '#f4f1e8' : '#f2c21c'; g.fillRect(0, i * 64, 512, 64); g.fillStyle = i == 2 ? '#9fe07a' : '#16325c'; g.font = `bold ${i ? 36 : 50}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 64 + 34, 490); }));
  const silt = (K, i, x, y, z, w, h, a = 0) => { const q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let k = 0; k < u.count; k++) u.setY(k, (u.getY(k) * 64 + 320 - i * 64) / 384); const m = K.mesh(q, atlas(K), x, y, z); m.rotation.y = a; return m; };
  const KOL = 0xf2c21c, SI = 0x16325c, VA = 0xf4f1e8;
  function valis(K) {
    const o = K.o, G = () => K.G, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    // canopy on two posts beside the pumps
    for (const z of [-5.5, 5.5]) { const h = maa(3, z); box(2.8, h - .3, z - .2, 3.2, 4.7, z + .2, VA, true); }
    box(-4.5, 4.7, -8, 4.5, 5.35, 8, VA); box(-4.55, 4.85, -8.05, 4.55, 5.05, 8.05, KOL);
    for (const s of [-1, 1]) { silt(K, 0, s * 4.57, 5.02, 0, 5, .6, s * PI / 2); silt(K, 0, 0, 5.02, s * 8.07, 5, .6, s > 0 ? 0 : PI); }
    // the price pole at the road
    { const x = -9, z = 17, h = maa(x, z); box(x - .15, h - .3, z - .15, x + .15, h + 3, z + .15, 0x9da2a8, true); box(x - 1.5, h + 3, z - .12, x + 1.5, h + 4.4, z + .12, SI); for (const s of [-1, 1]) { silt(K, 0, x, h + 4.05, z + s * .14, 2.8, .55, s > 0 ? 0 : PI); silt(K, 2, x, h + 3.4, z + s * .14, 2.8, .45, s > 0 ? 0 : PI); silt(K, 4, x, h + 2.5, z + s * .17, 2.4, .36, s > 0 ? 0 : PI); }
      K.tegu({ id: 'hind', x, z: z - 1.2, y: h, r: 1.3, label: 'Vaata hindu', fn: () => { const g = G(); g.say(g.P, K.pick(['enne merd on kõik kallim', 'saarel on veel hullem', 'opel joob odavat juttu ka']), 2.4); } }); }
    // the shop from outside
    const h = Math.max(maa(0, -14), maa(-6, -14), maa(6, -14));
    for (const [a, b, c, d] of [[-7, -23, 7, -22.8], [-7, -22.8, -6.8, -14], [6.8, -22.8, 7, -14], [-6.8, -14.2, -.7, -14], [.7, -14.2, 6.8, -14]]) box(a, h - 1, b, c, h + 3.2, d, VA, true);
    box(-.7, h + 2.3, -14.2, .7, h + 3.2, -14, VA); box(-.66, h, -14.14, .66, h + 2.3, -14.08, 0x35424e, true); box(-7.3, h + 3.2, -23.3, 7.3, h + 3.45, -13.2, 0x3a3c42); box(-7.35, h + 2.9, -13.28, 7.35, h + 3.2, -13.18, KOL);
    for (const x of [-4.6, -2.4, 2.4, 4.6]) { box(x - .9, h + .7, -14.02, x + .9, h + 2.3, -13.96, 0x5a7688); box(x - .03, h + .7, -13.97, x + .03, h + 2.3, -13.94, VA); }
    silt(K, 1, 0, h + 2.66, -13.97, 6, .42); silt(K, 3, 4.6, h + .42, -13.97, 2.4, .32); silt(K, 5, 7.02, h + 1.8, -19, 1.8, .3, PI / 2);
    // gas bottles, firewood nets and a bench
    for (let i = 0; i < 5; i++) K.mesh(K.cyl(.18, .18, .9, 8), K.mat(i % 2 ? 0xc22b24 : 0x9da2a8), -6 + i * .42, h + .45, -13.5); K.takista(-6.2, h, -13.75, -4.1, h + .9, -13.3);
    box(2.2, h + .42, -13.6, 3.9, h + .5, -13.15, 0x85522c); for (const x of [2.3, 3.7]) box(x, h - .3, -13.55, x + .1, h + .42, -13.2, 0x2b2a2e); K.takista(2.2, h, -13.6, 3.9, h + .45, -13.15); K.iste(3, -13.35, 0, { h: .5, y: h });
    const mees = K.inimene({ x: 5.6, z: -12.6, y: maa(5.6, -12.6), a: -.4, pose: 'joob', nimi: 'saarlane Uudo', look: { top: 0x3a5a7a, hair: 0xb0a890, age: 61, beard: 1 }, jutt: ['ootan praami. kolmapäevast', 'mandril müüakse kallimat kohvi', 'kui praam läheb, siis mina ei jookse', 'Muhus on jaanalinnud. ära imesta'] });
    K.tegu({ id: 'praam', x: 5.4, z: -11.4, y: maa(5.4, -11.4), r: 1.3, taga: 1, label: 'Küsi praami kohta', fn: () => { const g = G(); g.say(mees, K.pick(['just läks', 'kohe tuleb, ütles eile', 'sadam on edasi, silti näed']), 2.6); if (!o.praam) { o.praam = 1; g.add(30, 'küsisid praami aega'); } } });
    K.uks(0, -13.9, 0, { to: 'pood', label: 'Mine poodi', w: 1.3, y: h });
  }
  function pood(K) {
    const o = K.o, G = () => K.G, c = col => K.mat(col, { emissive: new T.Color(col).multiplyScalar(.2).getHex() }), box = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    const h = K.G?.W?.ground ? Math.max(...[0, -6, 6].map(x => K.G.W.ground(...K.linna(x, -14)))) - K.g.position.y : 0, Y = 3;
    box(-6.8, h - .2, -22.8, 6.8, h, -14.2, 0xc8c4b8, false); K.pind(-6.8, -22.8, 6.8, -14.2, h); box(-6.8, h + Y, -22.8, 6.8, h + Y + .15, -14.2, 0xeeece4, false);
    box(-7, h, -23, 7, h + Y, -22.8, VA); box(-7, h, -22.8, -6.8, h + Y, -14.2, VA); box(6.8, h, -22.8, 7, h + Y, -14.2, VA); box(-6.8, h, -14.2, -.7, h + Y, -14, VA); box(.7, h, -14.2, 6.8, h + Y, -14, VA); box(-.7, h + 2.3, -14.2, .7, h + Y, -14, VA, false); box(-.66, h, -14.1, .66, h + 2.3, -14.04, 0x35424e);
    for (const x of [-4.6, -2.4, 2.4, 4.6]) box(x - .9, h + .9, -14.24, x + .9, h + 2.3, -14.2, 0xbfe0f0, false);
    box(-6.8, h + 2.6, -22.8, 6.8, h + 2.85, -22.76, KOL, false); silt(K, 0, 3.8, h + 2.3, -22.73, 2.6, .4); silt(K, 3, -3, h + 2.3, -22.73, 3.4, .45);
    K.asi('kylmkapp', -3.4, -22.3, 0, { n: 4, y: h }); K.asi('riiul_pood', -3.6, -19, 0, { w: 3.2, y: h }); K.asi('riiul_pood', -6.4, -18.6, PI / 2, { w: 3, y: h });
    // till, sausage grill, coffee machine
    box(2.6, h, -20.4, 6, h + 1.05, -19.8, SI); box(2.5, h + 1.05, -20.5, 6.1, h + 1.11, -19.7, KOL, false); box(5.4, h + 1.11, -20.3, 5.9, h + 1.4, -19.9, 0x2b2a2e, false);
    box(3, h + 1.11, -20.4, 4.2, h + 1.2, -19.9, 0x54545c, false); for (let i = 0; i < 6; i++) K.mesh(K.cyl(.035, .035, .42, 6), c(0xa8522a), 3.15 + i * .18, h + 1.24, -20.15).rotation.x = PI / 2;
    K.asi('kohvimasin', 6.35, -22, -PI / 2, { y: h });
    const myyja = K.inimene({ x: 4.6, z: -21.2, y: h, a: 0, pose: 'seisab', nimi: 'müüja Kätlin', look: { top: KOL, hair: 0x3a2a1a, age: 27, female: 1 }, jutt: ['kliendikaart on?', 'viiner on pöörelnud hommikust', 'pärast mind on ainult meri', 'praamipiletit mina ei müü, ära küsi', 'WC võti on kulbi küljes'] });
    const OST = [['kohv', 'Joo kohvi, 2 €', 2, 6, -19.8, 'gulp', 'silmad lahti kuni Muhuni', 30, 'jõid teekohvi'], ['viiner', 'Söö viinerisai, 3 €', 3, 3.6, -19, 'gulp', 'viiner tegi prõks', 40, 'sõid tanklaviineri'], ['komm', 'Osta kalev-kommid, 2 €', 2, 5.2, -19, 'cash', 'saarele külakostiks. või endale', 25, 'ostsid kommikoti']];
    for (const [id, label, hind, x, z, fx, utle, p, tegi] of OST) K.tegu({ id, x, z, y: h, r: .75, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(myyja, 'raha pole, merd on küll', 2.4); g.fx(fx); g.say(g.P, utle, 2.4); const n = o[id] = (o[id] || 0) + 1; if (n <= 2) g.add(p, tegi); } });
    K.tegu({ id: 'olu', x: -3.4, z: -21.2, y: h, r: 1.4, label: 'Võta õlu, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'see pole tasuta riiul', 2.4); g.take('beer'); g.say(myyja, 'praamil juua ei tohi. mina ei näinud', 2.6); } });
    K.tegu({ id: 'kaart', x: 0, z: -21.4, y: h, r: 1.2, label: 'Uuri saarte kaarti', fn: () => { const g = G(); g.say(g.P, K.pick(['Saaremaa on suurem kui arvasin', 'Muhu on tee peal ees', 'Hiiumaale vale praam', 'siin on kohviplekk, mitte saar']), 2.4); if (!o.kaart) { o.kaart = 1; g.add(30, 'uurisid kaarti'); } } });
    box(-1, h + 1, -22.78, 1, h + 2.2, -22.74, 0x8abcd8, false); for (const [x, y, w, d] of [[-.6, 1.4, .8, .45], [.3, 1.6, .25, .2], [.55, 1.15, .3, .5]]) box(x, h + y, -22.74, x + w, h + y + d, -22.72, 0x6a9a4a, false);
    K.uks(0, -14.25, PI, { to: null, label: 'Mine välja', w: 1.3, y: h });
    K.valgus(-3, h + 2.6, -18.5, 0xfff0d8, 9, 11); K.valgus(3.5, h + 2.6, -18.5, 0xfff0d8, 9, 11);
  }
  Koht({ id: 'virtsu_tankla', nimi: 'Virtsu tankla', x: -70264.5, z: 95497.4, a: PI, r: 26, kaugus: 350, etak: [], takso: [-70252, 95472, -1.57], valis, sees: { pood: { h: 3.4, tee: pood } }, tapp: [] });
}
