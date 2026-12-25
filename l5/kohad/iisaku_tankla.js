// Iisaku village petrol station ("ÕLEREKS"): a red and white canopy over the pumps of the map, a low shop with a sausage grill and coffee behind it. Frame: the middle of the shop house, +z towards the pumps and the main road, +x south.
{
  const T = THREE, PI = Math.PI, PU = 0xc22b24, VA = 0xf0ede4, HA = 0x54565c, H = 3.4, U = -2.4;
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const silt = (K, t, w, h, x, y, z, a = 0, bg = '#c22b24', fg = '#fff') => { const s = K.silt(t, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = a; K.g.add(s); };
  function valis(K) {
    const o = K.o, G = () => K.G, box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    box(-9.2, -.4, -5, U - .8, H, 4.7, VA, true); box(U + .8, -.4, -5, 10.4, H, 4.7, VA, true); box(U - .8, -.4, -5, U + .8, H, 4.3, VA, true); box(U - .8, 2.5, 4.3, U + .8, H, 4.7, VA);
    box(-9.4, H, -5.2, 10.6, H + .55, 4.9, PU); box(-9.45, H + .55, -5.25, 10.65, H + .7, 4.95, HA);
    box(U - .75, 0, 4.3, U + .75, 2.5, 4.38, 0x35424e); box(U - .03, 0, 4.36, U + .03, 2.5, 4.42, VA); box(U - .8, -.2, 4.6, U + .8, .03, 5.3, 0x8a8880);
    for (const x of [-7.2, -4.8, .2, 2.6, 5, 7.6]) { box(x - .95, .7, 4.68, x + .95, 2.5, 4.75, 0x5a7688); box(x - .03, .7, 4.74, x + .03, 2.5, 4.78, VA); }
    silt(K, 'ÕLEREKS  POOD', 5, .42, 0, H + .28, 4.94); silt(K, 'ÕLEREKS', 3, .42, 10.66, H + .28, 0, PI / 2); silt(K, 'ÕLEREKS', 3, .42, -9.46, H + .28, 0, -PI / 2); silt(K, 'KOHV  VIINER', 2.2, .34, -6, .4, 4.78, 0, '#f4f0e0', '#8a2018');
    for (const x of [-5.2, 3.2]) { const h = maa(K, x, 9); box(x - .18, h - .3, 8.8, x + .18, 4.6, 9.2, VA, true); }
    box(-7, 4.6, 5.4, 5, 5.25, 13, VA); box(-7.05, 4.75, 5.35, 5.05, 5.05, 13.05, PU); silt(K, 'ÕLEREKS', 3.6, .5, -1, 4.9, 13.08); silt(K, 'ÕLEREKS', 3, .5, -7.08, 4.9, 9.2, -PI / 2); silt(K, 'ÕLEREKS', 3, .5, 5.08, 4.9, 9.2, PI / 2);
    { const x = -13, z = 15, h = maa(K, x, z); box(x - .14, h - .3, z - .14, x + .14, h + 2.6, z + .14, HA, true); box(x - 1.3, h + 2.6, z - .1, x + 1.3, h + 5, z + .1, PU); for (const s of [-1, 1]) { const a = s > 0 ? 0 : PI; silt(K, 'ÕLEREKS', 2.4, .5, x, h + 4.55, z + s * .12, a); silt(K, '95   1.69', 2.3, .45, x, h + 3.85, z + s * .12, a, '#101418', '#9fe07a'); silt(K, 'D    1.62', 2.3, .45, x, h + 3.2, z + s * .12, a, '#101418', '#9fe07a'); }
      K.tegu({ id: 'hind', x, z: z + 1, y: h, r: 1.4, label: 'Vaata hindu', fn: () => { const g = G(); g.say(g.P, K.pick(['jälle kallim', 'opel joob nagu lehm', 'viiner on odavam']), 2.4); } }); }
    for (let i = 0; i < 5; i++) K.mesh(K.cyl(.18, .18, .9, 8), K.mat(i % 2 ? PU : 0x9da2a8), 6.6 + i * .42, .45, 5.1); K.takista(6.4, -.3, 4.8, 8.6, .9, 5.35);
    for (let i = 0; i < 6; i++) box(8.9 + (i % 2) * .65, (i / 2 | 0) * .35, 4.75, 9.45 + (i % 2) * .65, (i / 2 | 0) * .35 + .32, 5.25, 0x9a7448); K.takista(8.9, -.3, 4.7, 10.1, 1.1, 5.3);
    K.asi('pink', -6, 5.3, 0); K.iste(-6, 5.3, 0, { h: .45 });
    const m = K.inimene({ x: 2.6, z: 5.6, a: .4, pose: 'joob', nimi: 'metsamees Raivo', look: { top: 0xd86a20, hair: 0x6a5030, age: 47, beard: 1 }, jutt: ['järve äärde v. 30 kilti', 'siin on kõige parem viiner', 'saag jäi autosse', 'Iisakus on torn ka, käi ära'] });
    K.tegu({ id: 'teed', x: 2.8, z: 6.8, r: 1.3, label: 'Küsi teed', fn: () => { const g = G(); g.say(m, K.pick(['Alajõele otse, siis järv', 'muuseum on siinsamas üleval', 'mine nina järgi, viineri poole ära tule']), 2.8); if (!o.tee) { o.tee = 1; g.add(20, 'küsisid teed'); } } });
    K.uks(U, 4.45, 0, { to: 'pood', label: 'Mine poodi', w: 1.5 });
  }
  function pood(K) {
    const o = K.o, G = () => K.G, c = col => K.mat(col, { emissive: new T.Color(col).multiplyScalar(.2).getHex() }), box = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    box(-8.8, -.2, -4.6, 10, 0, 4.3, 0xc8c4b8, false); K.pind(-8.8, -4.6, 10, 4.3, 0); box(-8.8, H - .3, -4.6, 10, H - .15, 4.3, 0xeeece4, false);
    box(-9, 0, -4.8, 10.2, H - .3, -4.6, VA); box(-9, 0, -4.6, -8.8, H - .3, 4.5, VA); box(10, 0, -4.6, 10.2, H - .3, 4.5, VA); box(-8.8, 0, 4.3, U - .8, H - .3, 4.5, VA); box(U + .8, 0, 4.3, 10, H - .3, 4.5, VA); box(U - .8, 2.5, 4.3, U + .8, H - .3, 4.5, VA, false); box(U - .75, 0, 4.36, U + .75, 2.5, 4.4, 0x35424e);
    for (const x of [-7.2, -4.8, .2, 2.6, 5, 7.6]) box(x - .95, .9, 4.26, x + .95, 2.4, 4.3, 0xbfe0f0, false);
    box(-8.8, 2.55, -4.6, 10, 2.8, -4.56, PU, false); silt(K, 'KUUM VIINER, KUUM KOHV', 4, .36, 5, 2.3, -4.54);
    K.asi('kylmkapp', -6, -4.1, 0, { n: 4 }); K.asi('riiul_pood', -4.5, -.8, 0, { w: 3.2 }); K.asi('riiul_pood', -8.4, 0, PI / 2, { w: 3.4 }); K.asi('riiul_pood', -4.5, 1.6, 0, { w: 3.2 });
    box(2.8, 0, -2.6, 7.6, 1.05, -2, HA); box(2.7, 1.05, -2.7, 7.7, 1.11, -1.9, PU, false); box(6.8, 1.11, -2.5, 7.3, 1.4, -2.1, 0x2b2a2e, false);
    box(3.2, 1.11, -2.55, 4.6, 1.2, -2.05, 0x54545c, false); for (let i = 0; i < 7; i++) K.mesh(K.cyl(.035, .035, .42, 6), c(0xa8522a), 3.35 + i * .18, 1.24, -2.3).rotation.x = PI / 2;
    K.asi('kohvimasin', 9.5, -3.6, -PI / 2);
    K.asi('laud_ymar', 7.5, 1.8, 0); for (const [x, a] of [[6.6, PI / 2], [8.4, -PI / 2]]) { K.asi('tool', x, 1.8, a); K.iste(x, 1.8, a, { h: .45 }); }
    const myyja = K.inimene({ x: 5, z: -3.6, a: 0, pose: 'seisab', nimi: 'müüja Galja', look: { top: PU, hair: 0xd8b060, age: 49, female: 1 }, jutt: ['kliendikaart on?', 'sinepit või ketšupit', 'viiner on värske, peaaegu', 'kohv teeb mehe', 'tualett on võtmega'] });
    const OST = [['viiner', 'Söö viinerisai, 3 €', 3, 3.9, -1.3, 'gulp', 'kuum! kuum!', 40, 'sõid tanklaviinerit'], ['kohv', 'Joo kohvi, 2 €', 2, 8.8, -2.6, 'gulp', 'silmad lahti', 30, 'jõid tanklakohvi'], ['pirukas', 'Osta pirukas, 2 €', 2, 6.2, -1.3, 'gulp', 'lihapirukas, liha otsi ise', 25, 'sõid piruka']];
    for (const [id, label, hind, x, z, fx, utle, p, tegi] of OST) K.tegu({ id, x, z, r: .9, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(myyja, 'raha enne', 2.4); g.fx(fx); g.say(g.P, utle, 2.4); const n = o[id] = (o[id] || 0) + 1; if (n <= 2) g.add(p, tegi); } });
    K.tegu({ id: 'olu', x: -6, z: -3, r: 1.3, label: 'Võta õlu, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'see pole tasuta', 2.4); g.take('beer'); g.say(myyja, 'roolis ei joo', 2.4); } });
    K.tegu({ id: 'leht', x: -7.4, z: 1.6, r: 1.3, label: 'Loe ajalehte', fn: () => { const g = G(); g.say(g.P, K.pick(['ilm: pilves nagu ikka', 'kuulutus: müüa opel, sõidab veidi', 'järvel on jää õhuke']), 2.6); if (!o.leht) { o.leht = 1; g.add(20, 'lugesid lehte'); } } });
    K.uks(U, 4.1, PI, { to: null, label: 'Mine välja', w: 1.5 });
    K.valgus(-4, 2.7, 0, 0xfff0d8, 9, 12); K.valgus(5, 2.7, -1, 0xfff0d8, 9, 12);
  }
  Koht({ id: 'iisaku_tankla', nimi: 'Iisaku tankla', x: 148095, z: 34010, a: -1.5708, r: 26, kaugus: 350, etak: [6120777], takso: [148104, 34031, 0], valis, sees: { pood: { h: 3.4, tee: pood } }, tapp: [] });
}
