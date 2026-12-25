// Mäetaguse mõis (1796): pale yellow two-storey manor with a hip roof, two risalits with pediments, a balcony over the door and two wings to the back; stone lions, a park with lindens and a fountain; inside a hotel lobby, a dining room and a room for the night. Frame: the middle of the east front, +z out, +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, Y = .45, KOLL = 0xe6cf8c, VA = 0xf4f0e4, KAT = 0x9a3c2c, PUU = 0x6a4428, KIVI = 0x9a968c;
  const KUJU = [[-19.6, 0], [19.6, 0], [19.6, -24.5], [11.3, -24.5], [11.3, -16.2], [-11.4, -16.2], [-11.4, -24.3], [-19.7, -24.3]];
  Koht({
    id: 'maetaguse_mois', nimi: 'Mäetaguse mõis', x: 145896.75, z: 18316.8, a: 1.815, r: 48, kaugus: 500, etak: [471779], takso: [145901, 18316, 1.8],
    valis(K) {
      const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
      S.seinad(K, P, KUJU, { h: 7.2, sein: KOLL, read: [[1.3, 1.2, 1.9], [4.5, 1.2, 1.9]], vahe: (x, z) => z > -.1 && (Math.abs(x) < 2.3 || Math.abs(Math.abs(x) - 11) < 3.4) });
      P.kelp(KAT, -20.1, 20.1, -16.7, .5, 7.2, 4.4); P.kelp(KAT, 10.9, 20.1, -25, -8, 7.21, 3.4); P.kelp(KAT, -20.2, -11, -24.8, -8, 7.22, 3.4);
      for (const s of [-1, 1]) { const x = s * 11; P.kast(KOLL, x - 3, -2, -.1, x + 3, 7.2, .35); K.takista(x - 3, -2, -.1, x + 3, 7, .35);
        for (const i of [-1.8, 0, 1.8]) for (const y of [1.3, 4.5]) { P.lapp(VA, x + i, y - .1, .35, 0, 1.25, 2.1, .03); P.lapp(0x4a6478, x + i, y, .35, 0, 1.05, 1.9, .06); P.lapp(VA, x + i, y, .35, 0, .07, 1.9, .08); P.kolm(VA, [x + i - .8, y + 2.1, .42], [x + i + .8, y + 2.1, .42], [x + i, y + 2.6, .42]); }
        for (const i of [-2.9, 2.9]) P.kast(VA, x + i - .18, .5, .3, x + i + .18, 6.85, .45);
        P.kast(VA, x - 3.3, 7.05, -.1, x + 3.3, 7.3, .6); P.kolm(KOLL, [x - 3.1, 7.3, .45], [x + 3.1, 7.3, .45], [x, 9.1, .45]); for (const q of [-1, 1]) { const a = [x + q * 3.35, 7.28, .55], b = [x, 9.2, .55], c = [x, 9.5, .55], d = [x + q * 3.35, 7.58, .55]; q < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
        P.kolm(KAT, [x - 3.3, 7.55, .55], [x, 9.45, .55], [x, 9.45, -3]); P.kolm(KAT, [x, 9.45, .55], [x + 3.3, 7.55, .55], [x, 9.45, -3]); }
      S.uksPilt(P, 0, Y, 0, 0, PUU, 2, 3); P.kaar(VA, 0, Y + 2.9, 0, 0, 2.3, 1.2, .06); P.kaar(0x4a6478, 0, Y + 3, 0, 0, 1.9, .95, .12);
      P.kast(VA, -2.2, 4.3, 0, 2.2, 4.5, 1.1); for (const s of [-1.8, 1.8]) P.kast(VA, s - .15, 3.7, 0, s + .15, 4.3, .7); for (let i = 0; i < 11; i++) P.kast(0x2c2c30, -2.15 + i * .43, 4.5, 1, -2.11 + i * .43, 5.4, 1.04); P.kast(0x2c2c30, -2.2, 5.4, .96, 2.2, 5.47, 1.08); S.uksPilt(P, 0, 4.5, 0, 0, PUU, 1.2, 2);
      for (const [x, z] of [[-12, -8], [-4, -9], [6, -8], [15, -12]]) P.kast(VA, x - .4, 9.3, z - .4, x + .4, 12, z + .4);
      S.trepp(K, P, 0, 0, 4.4, Y);
      S.silt(K, 'MÄETAGUSE MÕIS', 0, 6.35, .14, 0, 5, .7, '#f4f0e4', '#5a3a2a'); S.silt(K, 'mõisahotell', -3.6, Y + 1.7, .14, 0, 1.9, .5, '#3a2a1c', '#f0d890');
      K.uks(0, .15, 0, { to: 'fuajee', label: 'Astu mõisa', y: Y, w: 2 });
      for (const s of [-3, 3]) K.asi('ida_lovi', s, 2.2, 0, { y: maa(s, 2.2) });
      const py = maa(0, -24), lehed = [0x8a7a3a, 0x6a6a34];
      P.toru(KIVI, 0, py - .3, -24, 2.4, 2.4, .9, 16); P.toru(0x4a7a92, 0, py + .61, -24, 2.1, 2.1, .02, 16); P.toru(KIVI, 0, py, -24, .25, .18, 1.6, 8); P.toru(KIVI, 0, py + 1.6, -24, .15, .7, .3, 10); K.ring(0, -24, 2.45);
      for (const [x, z] of [[-9, -30], [9, -30], [-24, -20], [24, -20], [-25, -6], [25, -6], [-15, -34], [15, -34], [0, -37]]) { const y = maa(x, z); P.toru(0x4a3a2c, x, y - .2, z, .35, .22, 3.4, 7); P.toru(lehed[0], x, y + 2.6, z, .8, 2.6, 1.8, 9); P.toru(lehed[1], x, y + 4.4, z, 2.6, 1.9, 1.5, 9); P.toru(lehed[0], x, y + 5.9, z, 1.9, .2, 1.5, 9); K.ring(x, z, .4); }
      for (const [x, z, a] of [[-5, -24, H2], [5, -24, -H2], [0, -29.5, 0]]) { S.pink(K, P, x, z, a, maa(x, z)); }
      for (const [x, z] of [[-6, 3.5], [6, 3.5], [-4, -20], [4, -20]]) { const y = maa(x, z); P.toru(0x2c2c30, x, y, z, .09, .06, 2.6, 6); P.toru(K.mat(0xfff0b0, { emissive: 0x8a7020 }), x, y + 2.6, z, .2, .2, .35, 8); P.toru(0x2c2c30, x, y + 2.95, z, .28, .02, .2, 8); K.ring(x, z, .14); }
      P.lopp();
      S.tegu(K, 'lovi', -3, 3.6, 'Silita lõvi', g => { g.say(g.P, K.pick(['nunnu kiisu', 'nina on juba läikima hõõrutud', 'ta ei hammusta. veel']), 2.4); if (!o.lovi) { o.lovi = 1; g.add(50, 'silitasid mõisa lõvi'); } }, 1.4, maa(-3, 3.6));
      S.tegu(K, 'munt', 0, -20.8, 'Viska münt', g => { if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); g.fx('gulp'); g.say(g.P, K.pick(['soovin uut summutit', 'soovin, et Kerb maksaks', 'PLUMPS']), 2.4); if (!o.munt) { o.munt = 1; g.add(60, 'viskasid mündi purskkaevu'); } }, 1.6, py);
    },
    sees: {
      fuajee: { h: 4.2, valgus: { taevas: 0xfff2dc, maa: 0x7a6450 }, tee(K) {
        const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o;
        S.tuba(K, P, -5.5, 5.5, -10, -.2, 4.2, 0xe6cf8c, 0x8a5a34);
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 2 }); S.uksPilt(P, 0, 0, -.22, PI, PUU, 1.8, 2.7);
        K.uks(-5.3, -6, H2, { to: 'resto', label: 'Restorani', w: 1.6 }); S.uksPilt(P, -5.48, 0, -6, H2); S.silt(K, 'restoran', -5.4, 2.9, -6, H2, 1.6, .4);
        K.uks(5.3, -6, -H2, { to: 'number', label: 'Numbrituppa', w: 1.6 }); S.uksPilt(P, 5.48, 0, -6, -H2); S.silt(K, 'tuba nr 7', 5.4, 2.9, -6, -H2, 1.6, .4);
        P.kast(0x7a2a2a, -1.2, 0, -9, 1.2, .02, -.6);
        P.kast(PUU, -2, 0, -8.6, 2, 1.1, -7.9); P.kast(VA, -2.1, 1.1, -8.7, 2.1, 1.18, -7.8); K.takista(-2.1, 0, -8.7, 2.1, 1.2, -7.8); P.toru(0xc9a03a, 1.2, 1.18, -8.1, .14, .03, .14, 10);
        for (const x of [-4.3, 4.3]) { K.asi('ida_lovi', x, -9, 0); P.kast(VA, x - .3, 0, -.9, x + .3, 4.2, -.4); }
        P.lapp(0xc9a03a, 0, 2, -9.99, 0, 3.4, 1.9, .02); P.lapp(0x8ab0d0, 0, 2.1, -9.99, 0, 3.2, 1.7, .04); for (const [x, y, w] of [[-1, 2.8, .9], [.4, 3.2, 1.1], [1.1, 2.5, .7]]) P.kaar(0xf4e8dc, x, y, -9.99, 0, w, .5, .06);
        P.toru(0xc9a03a, 0, 3.4, -5, .04, .04, .8, 5); P.toru(0xc9a03a, 0, 3.3, -5, .9, .7, .15, 10); for (let i = 0; i < 8; i++) P.toru(0xfff2c8, Math.sin(i * PI / 4) * .85, 3.45, -5 + Math.cos(i * PI / 4) * .85, .04, .02, .25, 5);
        K.asi('diivan', -3.9, -2.6, H2, { col: 0x3a5a4a }); K.iste(-3.9, -2.6, H2, { h: .45 });
        const port = K.inimene({ x: .2, z: -9.3, a: 0, nimi: 'administraator Kaire', pose: 'seisab', jutt: ['tere tulemast mõisa', 'krahvi pole, mina olen', 'lae maal on Itaaliast maha joonistatud', 'spaa on teises majas, von Roosa', 'opelit fuajeesse ei lubata'], look: { top: 0x2a2a3a, hair: 0x8a5a2a, female: 1, age: 36 } });
        S.tegu(K, 'kell', 0, -7.3, 'Helista kellukest', g => { g.fx('clank'); g.say(port, K.pick(['ma seisan ju siinsamas', 'JAH, krahv?', 'veel korra ja ma võtan kella ära']), 2.6); });
        S.tegu(K, 'voti', -1.5, -7.3, 'Küsi võtit', g => { g.say(port, o.voti ? 'sul juba on, taskus' : 'tuba seitse, ära voodis söö', 2.6); if (!o.voti) { o.voti = 1; g.add(60, 'said mõisa toa võtme'); } });
        P.lopp(); K.valgus(0, 3.4, -5, 0xffe6bc, 9, 14);
      } },
      resto: { h: 3.8, valgus: { taevas: 0xfff0d8, maa: 0x6a5440 }, tee(K) {
        const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o;
        S.tuba(K, P, -17, -5.7, -10, -.2, 3.8, 0xc8d4c0, 0x7a4c2c);
        K.uks(-5.9, -6, -H2, { to: 'fuajee', label: 'Fuajeesse', w: 1.6 }); S.uksPilt(P, -5.72, 0, -6, -H2);
        for (const x of [-15, -11.5, -8]) { P.lapp(VA, x, .9, -.22, PI, 1.4, 2.2, .02); P.lapp(0x9ab8cc, x, 1, -.22, PI, 1.2, 2, .04); P.lapp(VA, x, 1, -.22, PI, .08, 2, .06); P.lapp(0x8a2a30, x - .85, .7, -.22, PI, .35, 2.6, .08); }
        for (const [x, z] of [[-14, -3.6], [-9.5, -3.6]]) { K.asi('laud_ymar', x, z, 0); P.toru(VA, x, .76, z, .62, .62, .02, 14); P.toru(0xfff2c8, x, .78, z, .03, .02, .25, 5); for (const s of [-1, 1]) { K.asi('tool', x + s, z, -s * H2); K.iste(x + s, z, -s * H2, { h: .46 }); } }
        P.kast(PUU, -16.9, 0, -9.9, -12, 1.05, -9); K.takista(-17, 0, -10, -12, 1.1, -9); K.asi('pudeliriiul', -14.5, -9.8, 0, { y: 1.1 });
        const kamin = -8; P.kast(VA, kamin - 1, 0, -10, kamin + 1, 1.5, -9.4); P.kast(0x1c1412, kamin - .55, .1, -9.45, kamin + .55, 1, -9.38); P.kast(VA, kamin - .7, 1.5, -10, kamin + .7, 3.8, -9.7); K.takista(kamin - 1, 0, -10, kamin + 1, 2, -9.4);
        const leek = new T.Group(); for (const [c, r, h, x] of [[0xff8a20, .18, .55, 0], [0xffd040, .1, .35, .12], [0xff5a10, .09, .3, -.18]]) { const m = new T.Mesh(new T.ConeGeometry(r, h, 6), new T.MeshBasicMaterial({ color: c })); m.position.set(x, h / 2, 0); leek.add(m); } leek.position.set(kamin, .12, -9.32); K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { leek.scale.y = 1 + Math.sin(t * 5) * .12; });
        const kelner = K.inimene({ x: -11.6, z: -7.6, a: 0, nimi: 'kelner Rasmus', pose: 'seisab', jutt: ['täna on metssiga või supp', 'krahv sõi alati kaks korda', 'laudlina on puhas, veel', 'õlu tuleb keldrist, külm'], look: { top: 0x181818, hair: 0x3a2a1a, age: 27 } });
        S.tegu(K, 'supp', -11.8, -4.6, 'Telli supp', g => { if (!g.maksa?.(4)) return g.say(kelner, 'krahvil pole raha v', 2.4); g.fx('gulp'); g.say(g.P, K.pick(['mõisa supp, härra moodi', 'kuum! aga hea', 'lusikas on hõbedane, jätan alles... ei']), 2.6); if (!o.supp) { o.supp = 1; g.add(80, 'sõid mõisas suppi'); } });
        S.tegu(K, 'olu', -14.5, -8.2, 'Osta õlu', g => { if (!g.maksa?.(3)) return g.say(kelner, 'võlgu ei anna', 2.4); g.drink('beer'); g.say(kelner, 'terviseks, härra', 2); });
        S.tegu(K, 'tuli', -8, -8.6, 'Soojenda käsi', g => g.say(g.P, K.pick(['nagu päris krahv', 'ahh, sõrmed ärkavad', 'püksid hakkavad suitsema']), 2.4));
        P.lopp(); K.valgus(-11, 3.1, -4, 0xffdca8, 8, 12); K.valgus(-8, .8, -8.8, 0xff9a40, 5, 6);
      } },
      number: { h: 3.4, valgus: { taevas: 0xf8ecdc, maa: 0x6a5848 }, tee(K) {
        const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o;
        S.tuba(K, P, 5.7, 13.5, -9, -.2, 3.4, 0xd8b8a8, 0x8a6440);
        K.uks(5.9, -6, H2, { to: 'fuajee', label: 'Fuajeesse', w: 1.6 }); S.uksPilt(P, 5.72, 0, -6, H2);
        P.lapp(VA, 9.6, .9, -.22, PI, 1.6, 2, .02); P.lapp(0x9ab8cc, 9.6, 1, -.22, PI, 1.4, 1.8, .04); P.lapp(VA, 9.6, 1, -.22, PI, .08, 1.8, .06);
        K.asi('voodi', 11.6, -7.4, 0, { col: 0x8a2a30 }); K.asi('kummut', 9.6, -8.7, 0); K.asi('kapp', 13.1, -2.4, -H2); K.asi('tugitool', 7, -1.4, 2.4, { col: 0x4a6a4a }); K.iste(7, -1.4, 2.4, { h: .45 }); K.asi('vaip', 9.4, -4.6, 0, { col: 0x7a2a2a });
        P.lapp(0xc9a03a, 7.4, 1.6, -8.99, 0, 1, 1.3, .02); P.lapp(0x3a3448, 7.4, 1.68, -8.99, 0, .85, 1.14, .04); P.kaar(0xd8b890, 7.4, 2.1, -8.99, 0, .4, .55, .06);
        S.tegu(K, 'maga', 10.4, -6.6, 'Viska pikali', g => { if (g.P.sc) return; const c = g.koht(K, 11.6, -7.5, 0, 0); const q = g.P.sc = { x: c.x, y: c.y + .55, z: c.z, face: c.face, cam: [c.face - .9, .55, 3.4], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: m => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); } }; g.say(g.P, 'krahvi voodi. ei tõuse enam', 3); g.hiljem(6, () => { if (g.P.sc !== q) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1], q.out[2]); if (!o.uni) { o.uni = 1; g.add(90, 'tegid mõisas uinaku'); } }); }, 1.6);
        S.tegu(K, 'maal', 7.4, -7.9, 'Vaata maali', g => g.say(g.P, K.pick(['vanaparun vaatab mind', 'silmad liiguvad kaasa', 'tal on Kerbi nina']), 2.4));
        P.lopp(); K.valgus(9.6, 2.8, -4.5, 0xffe6bc, 7, 10);
      } }
    }, tapp: []
  });
}
