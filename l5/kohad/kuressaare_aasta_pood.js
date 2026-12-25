// Kuressaare kaubakeskus: the island's shopping centre (the map's big house stays), our own sign and canopy at its door and one room of shop inside where one can buy everything. Frame: the door, +z out to the car park.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SI = 0x1f4a6e, KO = 0xf2b62a, VA = 0xf2f0ea;
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const KAUP = [['leib', 'Osta saare leib', 3, -6.6, -4, 'leib', 'päts saare leiba', 0x4a2c16, 'lõhnab nagu vanaema köök', 1], ['juust', 'Osta juust', 4, -6.6, -8.4, 'juust', 'juustutükk', 0xe8c450, 'auke sees. raha eest', 1], ['olu', 'Osta saare õlu', 3, -2.6, -12.6, null, 'õlu', 0, 'kohalik. ära ütle mandril', 0], ['sokid', 'Osta sokid', 5, 2.8, -12.6, 'sokid', 'sokipaar', 0xb8332c, 'kaks tükki. luksus', 0], ['part', 'Osta kummipart', 6, 6.6, -8.4, 'part', 'kummipart', 0xf2d020, 'ta teeb piiks. PIIKS', 0], ['kartul', 'Osta kartulikott', 7, 6.6, -4, 'kartul', 'kartulikott', 0xa8875a, 'opeli pagas rõõmustab', 0]];
  const asjad = K => { const I = K.G?.item; if (!I) return; for (const [, , , , , id, n, col, , sook] of KAUP) if (id) I['kuressaare_' + id] ||= { n, sook, make: () => { const g = new T.Group(), m = new T.Mesh(id == 'juust' ? new T.CylinderGeometry(.11, .11, .07, 8, 1, false, 0, 1.6) : id == 'part' ? new T.SphereGeometry(.09, 8, 6) : new T.BoxGeometry(.16, .12, .1), K.mat(col)); m.position.y = .08; g.add(m); return g; } }; };
  function valis(K) {
    const y = maa(K, 0, .6), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    box(-4.5, y + 3.3, 0, 4.5, y + 3.65, 2.4, SI); box(-4.55, y + 3.4, 2.36, 4.55, y + 3.55, 2.46, KO);
    for (const x of [-4.3, 4.3]) box(x - .1, y - .5, 2.1, x + .1, y + 3.3, 2.3, VA, true);
    const s = K.silt('AURIK KESKUS', 5, .75, { bg: '#1f4a6e', fg: '#ffd060' }); s.position.set(0, y + 4.02, 2.48);
    box(-1.4, y, .02, 1.4, y + 2.9, .09, 0x35526a); box(-.03, y, .09, .03, y + 2.9, .12, VA); box(-1.5, y + 2.9, .02, 1.5, y + 3.05, .14, VA);
    for (let i = 0; i < 3; i++) K.asi('kary', 2.6 + i * .5, 1.1, H2, { y });
    K.asi('pink', -3, .8, 0, { y });
    K.uks(0, .15, 0, { to: 'pood', label: 'Mine kaubakeskusse', w: 2.4, y });
  }
  function pood(K) {
    asjad(K); const G = () => K.G, o = K.o, h = maa(K, 0, .6), c = col => K.mat(col, { emissive: new T.Color(col).multiplyScalar(.2).getHex() }), box = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    o.ost ||= {};
    box(-9, h - .2, -15, 9, h, -.2, 0xd8d4c8, false); K.pind(-9, -15, 9, -.2, h); box(-9, h + 4, -15, 9, h + 4.2, -.2, 0xf4f2ec, false);
    box(-9.2, h, -15.2, 9.2, h + 4, -15, VA); box(-9.2, h, -15, -9, h + 4, -.2, VA); box(9, h, -15, 9.2, h + 4, -.2, VA); box(-9, h, -.2, 9, h + 4, 0, VA);
    box(-1.2, h, -.26, 1.2, h + 2.8, -.2, 0x35526a, false); box(-9, h + 3, -14.98, 9, h + 3.3, -14.94, KO, false);
    const s = K.silt('KÕIK MIDA VAJA EI OLE', 7, .8, { bg: '#1f4a6e', fg: '#ffffff' }); s.position.set(0, h + 3.45, -14.9);
    K.asi('riiul_pood', -8.5, -4.4, H2, { w: 2.6, y: h }); K.asi('riiul_pood', -8.5, -8.6, H2, { w: 2.6, y: h }); K.asi('kylmkapp', -3, -14.4, 0, { n: 3, y: h }); K.asi('riidestange', 3, -14, 0, { y: h }); K.asi('riiul_pood', 8.5, -8.6, -H2, { w: 2.6, y: h }); K.asi('puuviljalett', 8.2, -4, -H2, { y: h });
    for (const x of [-3, 3]) K.asi('riiul_pood', x, -7.6, 0, { w: 2.6, y: h });
    for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.14, 8, 6), c(0xf2d020), 7.6 + (i % 3) * .3, h + 1.2, -10 + (i / 3 | 0) * .3);
    box(-6.4, h, -2.9, -4, h + 1, -2.2, SI); box(-6.5, h + 1, -3, -3.9, h + 1.06, -2.1, KO, false); box(-4.6, h + 1.06, -2.7, -4.2, h + 1.35, -2.4, 0x2b2a2e, false);
    const myyja = K.inimene({ x: -5.4, z: -3.6, y: h, a: 0, pose: 'seisab', nimi: 'kassapidaja Triinu', look: { woman: true, top: 0x1f4a6e, hair: 0x8a5a2a, age: 33 }, jutt: ['kilekotti soovid v', 'kliendikaart on v', 'mandrilt tuli uus kaup. eelmisel nädalal', 'ära part kotti pane, ta piiksub', 'me oleme üheksani lahti'] });
    K.inimene({ x: 5.5, z: -11.2, y: h, a: -1, pose: 'seisab', nimi: 'vanamees Endel', look: { top: 0x5a6a4a, hair: 0xd0d0d0, age: 76, hat: 1 }, jutt: ['ma tulin ainult leiva järele', 'naine saatis. nimekiri kadus', 'siin on soojem kui kodus', 'vanasti oli üks pood ja aitas küll'] });
    for (const [id, label, hind, x, z, asi, , , utle] of KAUP) K.tegu({ id, x, z, y: h, r: 1.4, label: `${label}, ${hind} €`, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(myyja, 'raha loe enne üle', 2.4); g.take?.(asi ? 'kuressaare_' + asi : 'beer'); g.fx?.('cash'); g.say(g.P, utle, 2.4); if (!o.ost[id]) { o.ost[id] = 1; g.add(30, 'tegid kaubakeskuses ostu'); if (Object.keys(o.ost).length == KAUP.length) g.add(150, 'ostsid kaubakeskuse tühjaks'); } } });
    K.tegu({ id: 'kott', x: -4.6, z: -1.6, y: h, r: 1.2, label: 'Küsi kilekotti', fn: () => G().say(myyja, K.pick(['30 senti. saare hind', 'taskud on tasuta', 'kott sai otsa. võta sülle']), 2.4) });
    K.uks(0, -.3, PI, { to: null, label: 'Mine välja', w: 2.4, y: h });
    K.valgus(-4, h + 3.5, -8, 0xfff6e8, 12, 14); K.valgus(4, h + 3.5, -8, 0xfff6e8, 12, 14);
  }
  Koht({ id: 'kuressaare_aasta_pood', nimi: 'Kuressaare kaubakeskus', x: -129130.6, z: 128667.7, a: -2.077, r: 18, kaugus: 350, etak: [5582453], jata: true, takso: [-129137, 128668, -.47], tapp: [], valis, sees: { pood: { h: 4.2, tee: pood } } });
}
