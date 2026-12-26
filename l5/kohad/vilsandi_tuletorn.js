// Vilsandi tuletorn (1809): the round white stone tower, narrowing upwards, with a black gallery and lantern at the west end of the country; a wind porch on the east side, a spiral stair and the walk round the top. Frame: +z east (the door), +x north.
{
  const PI = Math.PI, VA = 0xf4f2ea, V2 = 0xe4e2da, KI = 0x8d8a80, MU = 0x222428, AK = 0x2a3440, X = -169926.7, Z = 114535.8, H = 31.5, rr = y => 6.3 - 3.2 * Math.max(0, y) / 30;
  const keha = (K, P, lahe) => {
    if (!lahe) { P.toru(VA, 0, -2, 0, 6.3, 3.1, 33, 8); P.toru(MU, 0, 31, 0, 4.2, 4.2, .6, 8); P.toru(0x9fd0e0, 0, 31.6, 0, 2.2, 2.2, 3.2, 8); P.toru(MU, 0, 34.8, 0, 2.7, .1, 2.2, 8); return; }
    P.toru(KI, 0, -2, 0, 6.55, 6.5, 2.7, 20);
    for (let y = .7, i = 0; y < 30; i++, y += 4.9) { const y1 = Math.min(30, y + 4.9); P.toru(i % 2 ? VA : 0xf0eee6, 0, y, 0, rr(y), rr(y1), y1 - y, 20); }
    P.toru(V2, 0, 30, 0, 3.15, 3.5, .5, 20); P.toru(VA, 0, 30.5, 0, 3.5, 3.5, .35, 20);
    for (const [y, a] of [[4, -1.1], [8, .5], [12, 2.4], [15, -.4], [19, -1.9], [22, .2], [26, 1.5], [27, -2.8]]) { const R = rr(y) + .06, c = Math.cos(a), s = Math.sin(a), q = (u, v, o) => [s * (R + o) + c * u, y + v, c * (R + o) - s * u]; P.nel(KI, q(-.5, -.15, 0), q(.5, -.15, 0), q(.44, 1.25, -.08), q(-.44, 1.25, -.08)); P.nel(AK, q(-.32, 0, .05), q(.32, 0, .05), q(.3, 1.05, -.04), q(-.3, 1.05, -.04)); }
    LAAS.latern(K, P, { y: H, g: 4.3, r: 2.2, h: 3.4, kate: MU, sein: MU, pelgud: 20 });
    // the rare wind vane on top
    P.kast(MU, -.7, H + 7.4, -.04, .7, H + 7.5, .04); P.kast(MU, .4, H + 7.3, -.02, 1.1, H + 7.75, .02);
  };
  const uks = P => { P.kast(VA, -1.6, -1, 5.6, 1.6, 2.9, 8); P.nel(0x3a3c40, [-1.8, 2.85, 8.25], [1.8, 2.85, 8.25], [0, 3.9, 8.25], [0, 3.9, 8.25]); for (const s of [-1, 1]) P.nel(0x3a3c40, s > 0 ? [1.8, 2.85, 8.25] : [0, 3.9, 8.25], s > 0 ? [1.8, 2.85, 5.6] : [0, 3.9, 5.6], s > 0 ? [0, 3.9, 5.6] : [-1.8, 2.85, 5.6], s > 0 ? [0, 3.9, 8.25] : [-1.8, 2.85, 8.25]); P.kast(0x5a3422, -.7, 0, 8, .7, 2.3, 8.06); P.kast(KI, -1, -1, 8, 1, .1, 9); P.kast(0xc8a040, .4, 1.1, 8.06, .5, 1.22, 8.1); };
  const RAND = ['ainult meri ja kadakad', 'siit edasi on Rootsi, ujuda ei soovita', 'tuul puhub mõtted peast välja', 'kõige läänepoolsem õlu oleks tore'];
  Koht({
    id: 'vilsandi_tuletorn', nimi: 'Vilsandi tuletorn', x: X, z: Z, a: PI / 2, r: 32, kaugus: 900, etak: [8699357], takso: [-169963, 114586, PI / 2],
    valis(K) {
      const g0 = World.ground(X, Z), maa = (x, z) => World.ground(X + z, Z - x) - g0;
      const P = LAAS.pliiats(K); keha(K, P, 1); uks(P);
      P.kast(0x4a3420, 3.9, -.6, 11, 4.02, 1.3, 11.12); const s = K.silt('VILSANDI TULETORN\n1809', 2.2, .7, { bg: '#f1eee4', fg: '#1c2a3a' }); s.position.set(3.96, 1.6, 11.14);
      P.lopp(); LAAS.kiir(K, H + 2);
      K.ring(0, 0, 6.5, -3, 40); K.takista(-1.6, -2, 5.6, 1.6, 4, 8); K.takista(3.9, -1, 11, 4.02, 1.3, 11.12);
      K.uks(0, 8.1, 0, { to: 'trepp', label: 'Mine torni', w: 1.5 });
      const by = maa(-4, 10); K.asi('pink', -4, 10, 0, { y: by });
      const vaht = K.inimene({ x: -2.6, z: 9.6, y: maa(-2.6, 9.6), a: .2, nimi: 'saarevaht Endel', pose: 'seisab', jutt: ['37 meetrit valget kivi', 'kõige läänepoolsem torn. edasi on ainult märg', 'siin on rohkem hanesid kui inimesi', 'traktor viib tagasi, kui traktorist ärkab', 'tuulelipp näitab, kust külm tuleb'], look: { top: 0x3a5a4a, hair: 0xc8c4bc, age: 68 } });
      LAAS.tegu(K, 'linnud', 8, 3, 'Vaata linde', () => { LAAS.ytle(K, 'linnud', ['hahk. või part ülikonnas', 'kakssada hane ja kõik sõimavad', 'luik vaatab nagu võlausaldaja', 'kajakas pihtas. õnneks mitte mind']); if (!K.o.linnud) { K.o.linnud = 1; K.G.add(40, 'vaatasid Vilsandi linde'); } }, { y: maa(8, 3), r: 1.6 });
      LAAS.tegu(K, 'kadakas', -8, 5, 'Korja kadakamarju', () => { K.G.fx('pick'); LAAS.ytle(K, 'kadakas', ['mõru nagu hommik', 'see läheks viina sisse', 'torkas. kadakas võitis']); }, { y: maa(-8, 5), r: 1.5 });
      for (const [x, z, q] of [[-8.6, 5.8, .8], [9.5, 2, .6], [-7, -8, 1], [8, -6, .7]]) { const y = maa(x, z); P.toru(0x3f5a34, x, y - .2, z, q * .7, q, q * .7, 7); P.toru(0x4a6a3c, x, y - .2 + q * .7, z, q, .05, q * .9, 7); K.ring(x, z, q * .7, y - 1, y + 1); }
      P.lopp(); void vaht;
    },
    kauge(K) { World.ground(X, Z); const P = LAAS.pliiats(K); keha(K, P, 0); P.lopp(); },
    sees: {
      trepp: { h: 9, valgus: { taevas: 0xfff0d8, maa: 0x9a8a76 }, tee(K) {
        const t = LAAS_T.keerd(K, { H: 5, sein: 0xe8e4d8, aste: 0x55606a, ules: 'Roni üles rõdule' });
        const [ax, ay, az] = t.kus(3.1, 1.9); LAAS.tegu(K, 'aste', ax, az, 'Loe astmeid', () => LAAS.ytle(K, 'aste', ['üks... kaks... kus ma olin', 'uued metallastmed aastast 1870. uued', 'põlved küsivad lisatasu']), { y: ay, r: 1 });
        const [bx, , bz] = t.kus(.3, 2); LAAS.tegu(K, 'kaja', bx, bz, 'Hõika torni', () => { K.G.fx('swear'); LAAS.ytle(K, 'kaja', ['HOOOI... OOI... oi', 'torn vastas: ise oled', 'kaja jäi üles elama']); }, { r: 1.1 });
        K.tick(() => { const G = K.G; if (G?.P?.f && !K.o.ules && G.P.p.y - G.P.f.y > 4.8) { K.o.ules = 1; G.add(80, 'ronisid Vilsandi torni trepist üles'); } });
      } },
      rodu: { h: 9, valis: true, auk: false, tee(K) {
        const P = LAAS.pliiats(K); keha(K, P, 1); uks(P); P.kast(0x5a3422, -.5, H, 2.14, .5, H + 2.1, 2.3); P.lopp(); LAAS.kiir(K, H + 2); LAAS.rodu(K, H, 4.3, 2.2);
        K.uks(0, 2.35, 0, { to: 'trepp', label: 'Roni alla', w: 1.1, y: H });
        if (!K.o.kaidud) { K.o.kaidud = 1; K.G.hiljem(.8, () => { K.G.toast('LÄÄNE KÕIGE LÄÄNES', 'huge'); K.G.add(150, 'ronisid Vilsandi tuletorni'); }); }
        [[PI, 'Vaata läände', RAND], [PI / 2, 'Vaata põhja', ['laiud nagu pudenenud leib', 'seal on hülge-rand. hülged magavad']], [0, 'Vaata itta', ['Saaremaa paistab. sealt me tulime', 'traktor on nii väike, et mahub taskusse']]].forEach(([a, l, t], i) => { const x = Math.sin(a) * 3.5, z = Math.cos(a) * 3.5; LAAS.tegu(K, 'v' + i, x, z, l, () => { LAAS.hoia(K, x, z, a, { y: H, kaua: 3, cam: [PI, .2, 3.2] }); LAAS.ytle(K, 'v' + i, t); }, { y: H, r: 1.2 }); });
      } }
    }, tapp: []
  });
}
