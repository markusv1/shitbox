// Osmussaare tuletorn: the 35 m round concrete tower, white with black bands, on the north-west end of the island; climb to the gallery. Frame: the door looks +z (south).
{
  const PI = Math.PI, VA = 0xf0eee6, MU = 0x24262a, KI = 0x9a958a, X = -78395, Z = 13890, H = 30.5;
  const R = y => 3.4 - .9 * y / H;
  const keha = (K, P, lahe) => {
    P.toru(KI, 0, -2, 0, 4.2, 4.1, 2.5, 16);
    const n = 7, h = (H - .5) / n; for (let i = 0; i < n; i++) { const y = .5 + i * h; P.toru(i % 2 ? MU : VA, 0, y, 0, R(y), R(y + h), h, lahe ? 16 : 8); }
    if (lahe) { for (const y of [6.5, 15.2, 24]) { P.kast(0x8aa0b0, -.3, y, R(y) - .15, .3, y + 1, R(y) + .04); } LAAS.latern(K, P, { y: H, g: 3.7, r: 1.8, h: 3, kate: MU, sein: VA }); }
    else { P.toru(0x3a3a3e, 0, H - .2, 0, 3.6, 3.6, .4, 8); P.toru(0x9fd0e0, 0, H + .2, 0, 1.8, 1.8, 2.8, 8); P.toru(MU, 0, H + 3, 0, 2.1, .1, 2, 8); }
  };
  const uks = P => { P.kast(KI, -.85, 0, 3.2, .85, 2.7, 3.62); P.kast(0x5a3422, -.6, 0, 3.5, .6, 2.4, 3.66); P.kast(0x22262a, .3, 1.1, 3.66, .4, 1.2, 3.69); };
  Koht({
    id: 'osmussaare_tuletorn', nimi: 'Osmussaare tuletorn', x: X, z: Z, a: 0, r: 25, kaugus: 700, etak: [], takso: [-78372, 13930, 0],
    valis(K) {
      const P = LAAS.pliiats(K); keha(K, P, 1); uks(P);
      const s = K.silt('OSMUSSAARE TULETORN 35 m', 2.4, .45, { bg: '#f0eee6', fg: '#24262a' }); s.position.set(3.6, 1.5, 5.06); K.g.add(s); P.kast(0x5a4636, 3.55, -.5, 4.95, 3.65, 1.3, 5.04);
      P.lopp(); LAAS.kiir(K, H + 1.8);
      K.ring(0, 0, 3.5, -3, 36); K.takista(-.85, -1, 3.2, .85, 3, 3.6); K.takista(3.55, -1, 4.95, 3.65, 1.3, 5.04);
      K.uks(0, 3.7, 0, { to: 'rodu', label: 'Roni torni', w: 1.2 });
      LAAS.tegu(K, 'vaata', -3, 6, 'Vaata üles', () => LAAS.ytle(K, 'yles', ['triibuline nagu meremehe särk', 'kõrge. ja meie alles all', 'keegi peab selle üles jooksma. mitte mina']));
      K.inimene({ x: 2.4, z: 5.6, a: -.5, nimi: 'majakavaht Ruudi', pose: 'seisab', jutt: ['saarele tullakse paadiga. tagasi ka', 'torn on betoonist, mina mitte', 'üles 35 meetrit. alla sama palju', 'tuul on siin tasuta', 'lambaid on rohkem kui inimesi'], look: { top: 0x2f3a58, hair: 0xb8b0a0, beard: 1, age: 63 } });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS.pliiats(K); keha(K, P, 0); P.lopp(); },
    sees: {
      rodu: { h: 9, valis: true, auk: false, tee(K) {
        const P = LAAS.pliiats(K); keha(K, P, 1); uks(P); P.lopp(); LAAS.kiir(K, H + 1.8); LAAS.rodu(K, H, 3.7, 1.8);
        P.kast(0x5a3422, -.5, H, 1.7, .5, H + 2.1, 1.9); P.lopp();
        K.uks(0, 1.95, 0, { to: null, label: 'Mine alla', w: 1, y: H });
        const G = () => K.G, ronis = () => { if (!K.o.sada) { K.o.sada = 1; G().toast('TORNI OTSAS', 'huge'); G().add(200, 'ronisid Osmussaare torni'); } };
        let n = 0; K.tick(() => { if (!n && K.G?.P?.f && K.G.P.p.y - K.G.P.f.y > H - 1) { n = 1; ronis(); K.G.say(K.G.P, 'jalad... on... läbi', 2.6); } });
        [[0, 'Vaata lõunasse', ['mandri mets paistab. kodu on kuskil seal', 'seal all on kuurid ja vaikus']], [PI / 2, 'Vaata itta', ['meri. ja Põõsaspea neem', 'linnud lendavad meist allpool']], [PI, 'Vaata põhja', ['Soome on seal. ei paista, aga on', 'ainult vesi. palju vett']], [-PI / 2, 'Vaata läände', ['üks laev. või väga suur part', 'päike läheb sinna magama']]].forEach(([a, l, t], i) => { const x = Math.sin(a) * 2.8, z = Math.cos(a) * 2.8; LAAS.tegu(K, 'vaade' + i, x, z, l, () => { LAAS.hoia(K, x, z, a, { y: H, kaua: 3, cam: [0, .25, 2.4] }); LAAS.ytle(K, 'v' + i, t); }, { y: H, r: 1.3 }); });
      } }
    }, tapp: []
  });
}
