// Sillamäe muuseum, Kajaka 17a: a late-fifties Stalin-style house, ochre with a white four-column porch and a green hip roof; inside a room of the closed town (a fifties flat) and a room of stones and the factory. Frame: the middle of the west front, +z out, +x along the front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, Y = .5, OKR = 0xd8a85a, VA = 0xf4f0e4, KAT = 0x54705c, PUU = 0x6a4428, KIVI = 0x9a968c, MET = 0x70767c;
  const KUJU = [[-15.1, -12.8], [15.2, -12.8], [15.2, 0], [-15.1, 0]];
  Koht({
    id: 'sillamae_muuseum', nimi: 'Sillamäe muuseum', x: 171531.75, z: -2555, a: 4.328, r: 30, kaugus: 450, etak: [427350], takso: [171512, -2546, 4.3],
    valis(K) {
      const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
      S.seinad(K, P, KUJU, { h: 9.4, sein: OKR, read: [[1.6, 1.3, 2.1], [5.6, 1.3, 2.4]], samm: 3, vahe: (x, z) => z > -.1 && Math.abs(x) < 4.6 });
      P.kelp(KAT, -15.8, 15.9, -13.5, .7, 9.4, 3.8);
      for (const x of [-15, -10.2, 10.3, 15.1]) P.kast(VA, x - .25, .7, -.05, x + .25, 9.05, .18);
      for (const x of [-4.2, -1.6, 1.6, 4.2]) { P.kast(VA, x - .45, Y, .9, x + .45, Y + .25, 1.8); P.toru(VA, x, Y + .25, 1.35, .32, .26, 6.6, 10); P.kast(VA, x - .42, Y + 6.85, .95, x + .42, Y + 7.15, 1.75); K.ring(x, 1.35, .34); }
      P.kast(VA, -4.8, Y + 7.15, 0, 4.8, Y + 8, 1.9); P.kolm(OKR, [-4.7, Y + 8, 1.85], [4.7, Y + 8, 1.85], [0, Y + 10.3, 1.85]);
      for (const s of [-1, 1]) { const a = [s * 4.95, Y + 7.98, 1.95], b = [0, Y + 10.4, 1.95], c = [0, Y + 10.75, 1.95], d = [s * 4.95, Y + 8.33, 1.95]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
      P.kolm(KAT, [-4.9, Y + 8.3, 1.95], [0, Y + 10.7, 1.95], [0, Y + 10.7, -3]); P.kolm(KAT, [0, Y + 10.7, 1.95], [4.9, Y + 8.3, 1.95], [0, Y + 10.7, -3]);
      P.toru(VA, 0, Y + 8.5, 1.88, .5, .5, .05, 12);
      S.uksPilt(P, 0, Y, 0, 0, PUU, 2, 2.9); for (const x of [-2.9, 2.9]) { P.lapp(VA, x, Y + .6, 0, 0, 1.2, 2.3, .07); P.lapp(0x4a6478, x, Y + .7, 0, 0, 1, 2.1, .1); }
      for (const x of [-2.9, 0, 2.9]) { P.lapp(VA, x, 5.5, 0, 0, 1.5, 2.6, .07); P.lapp(0x4a6478, x, 5.6, 0, 0, 1.3, 2.4, .1); P.lapp(VA, x, 5.6, 0, 0, .08, 2.4, .12); }
      S.trepp(K, P, 0, 0, 9.6, Y);
      S.silt(K, 'SILLAMÄE MUUSEUM', 0, Y + 7.57, 1.93, 0, 6.4, .7, '#f4f0e4', '#5a3a2a'); S.silt(K, 'vana linn, vanad asjad', 2.9, Y + 3.3, .14, 0, 2.6, .4);
      K.uks(0, .15, 0, { to: 'linn', label: 'Astu muuseumi', y: Y, w: 2 });
      const y = maa(-10, 3); P.kast(MET, -11.4, y, 2.4, -8.6, y + .5, 3.6); P.kast(0x6a8a9a, -11.2, y + .5, 2.5, -8.8, y + 1.3, 3.5); P.kast(0x6a8a9a, -10.6, y + 1.3, 2.6, -9.4, y + 1.8, 3.4); for (const x of [-10.9, -9.1]) for (const z of [2.45, 3.55]) P.toru(0x222222, x, y, z, .35, .35, .5, 8); K.takista(-11.5, y - 1, 2.3, -8.5, y + 2, 3.7);
      P.lopp();
      S.tegu(K, 'auto', -10, 4.6, 'Uuri vana autot', g => { g.say(g.P, K.pick(['vanem kui mu opel', 'roostet on vähem kui mul', 'käib vist vändaga']), 2.4); if (!o.auto) { o.auto = 1; g.add(40, 'leidsid vanema auto kui oma'); } }, 1.5, y);
    },
    sees: {
      linn: { h: 3.8, valgus: { taevas: 0xf6f0e4, maa: 0x786c5c }, tee(K) {
        const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o;
        S.tuba(K, P, -10, 5, -10.5, -.2, 3.8, 0xc8b890, 0x8a5a34);
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 2 }); S.uksPilt(P, 0, 0, -.22, PI, PUU, 1.8, 2.7);
        K.uks(4.8, -6, -H2, { to: 'kivid', label: 'Kivide tuppa', w: 1.6 }); S.uksPilt(P, 4.98, 0, -6, -H2); S.silt(K, 'kivid ja tehas', 4.9, 2.9, -6, -H2, 2.2, .4);
        S.silt(K, 'KINNINE LINN', -2.5, 3.1, -10.45, 0, 3.6, .55, '#8a2a24', '#fff'); S.silt(K, 'sisse ainult loaga', -2.5, 2.5, -10.45, 0, 2.6, .4);
        P.lapp(0x7a9a80, -9.98, 0, -6.5, H2, 7, 3, .01); for (let i = 0; i < 9; i++) P.lapp(0xd8d0a8, -9.97, .2, -9.7 + i * .78, H2, .1, 2.6, .02);
        P.lapp(0x8a2a30, -9.95, 1, -7, H2, 2.6, 1.8, .03); P.lapp(0xc9a03a, -9.95, 1.3, -7, H2, 2, 1.2, .05); P.lapp(0x8a2a30, -9.95, 1.5, -7, H2, 1.2, .8, .07);
        K.asi('diivan', -9.3, -7, H2, { col: 0x6a4a3a }); K.iste(-9.3, -7, H2, { h: .45 });
        K.asi('kummut', -7, -10.1, 0); P.kast(PUU, -7.45, .85, -10.35, -6.55, 1.35, -10); P.kast(0xd8c890, -7.35, .95, -10, -6.95, 1.25, -9.98); P.toru(0xc9a03a, -6.75, 1.05, -9.98, .06, .06, .03, 8);
        P.kast(PUU, -5.6, 0, -10.4, -4.6, .7, -9.8); P.kast(0x3a2c20, -5.55, .7, -10.35, -4.65, 1.45, -9.9); P.kast(0x8ab0b0, -5.45, .82, -9.9, -4.95, 1.32, -9.86); K.takista(-5.6, 0, -10.4, -4.6, 1.5, -9.8);
        K.asi('laud_ymar', -6.5, -4.6, 0); P.toru(0xc9c4b0, -6.5, .76, -4.6, .18, .24, .25, 10); P.toru(0xc9c4b0, -6.5, 1.01, -4.6, .24, .08, .2, 10); P.toru(0xe09a40, -6.5, 2.3, -4.6, .5, .2, .35, 10); P.toru(MET, -6.5, 2.65, -4.6, .02, .02, 1.15, 4); for (const s of [-1, 1]) { K.asi('tool', -6.5 + s, -4.6, -s * H2); K.iste(-6.5 + s, -4.6, -s * H2, { h: .46 }); }
        P.kast(0x3a5a8a, 1.6, 0, -10.4, 2.4, 1.4, -10); P.kast(0x1a1a1a, 1.75, 1.05, -10, 2.25, 1.15, -9.98); K.takista(1.6, 0, -10.4, 2.4, 1.5, -10); S.silt(K, 'POST 1', 2, 1.75, -10.45, 0, .9, .3, '#3a5a8a', '#fff');
        const vana = K.inimene({ x: -1.5, z: -8.2, a: .2, nimi: 'giid Ljudmila', pose: 'seisab', jutt: ['linna polnud isegi kaardil', 'kirjad käisid numbri peale', 'poes oli vorsti, teistel polnud', 'isa ei rääkinud, mida ta teeb', 'nüüd võib kõik tulla'], look: { top: 0x6a3a5a, hair: 0xc8c0b0, female: 1, glasses: 1, age: 68 } });
        S.tegu(K, 'raadio', -7, -9, 'Keera raadiot', g => { g.fx('clank'); g.say(g.P, K.pick(['krrr... valss... krrr', 'keegi loeb viisaastaku plaani', 'ainult sahin, nagu opelis']), 2.6); });
        S.tegu(K, 'telekas', -5.1, -9, 'Klõpsa telekat', g => g.say(g.P, K.pick(['üks kanal ja seegi udune', 'ekraan nagu postkaart', 'antenn on puudu']), 2.4));
        S.tegu(K, 'post', 2, -9.2, 'Viska postkaart', g => { g.say(vana, o.post ? 'enne vastust läheb kuu' : 'aadress: Sillamäe, post number üks', 2.8); if (!o.post) { o.post = 1; g.add(60, 'saatsid kirja salalinnast'); } });
        P.lopp(); K.valgus(-6.5, 2.2, -4.6, 0xffc070, 6, 8); K.valgus(0, 3.4, -6, 0xfff2dc, 7, 14);
      } },
      kivid: { h: 3.8, valgus: { taevas: 0xf0f4f8, maa: 0x686870 }, tee(K) {
        const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o;
        S.tuba(K, P, 5.2, 14.9, -10.5, -.2, 3.8, 0xb8c0c4, 0x6a6258);
        K.uks(5.4, -6, H2, { to: 'linn', label: 'Tagasi linna', w: 1.6 }); S.uksPilt(P, 5.22, 0, -6, H2);
        const kivi = (x, y, z, r, c) => { P.toru(c, x, y, z, r, r * .7, r, 5, x); P.toru(c, x, y + r, z, r * .7, 0, r * .8, 5, x); };
        for (const [x, cs] of [[7.5, [0x8a5ab0, 0x5a9a7a, 0xd8d0c0]], [10.2, [0xc87840, 0x404448, 0xd0b040]], [12.9, [0x9ab8d0, 0xa04840, 0x70a050]]]) { P.kast(PUU, x - 1, 0, -10.3, x + 1, .9, -9.3); for (let i = 0; i < 3; i++) kivi(x - .6 + i * .6, .9, -9.8, .2, cs[i]); P.kast(0xcfe0e8, x - 1, 1.6, -10.3, x + 1, 1.63, -9.3); for (const s of [-.98, .98]) P.kast(MET, x + s - .02, .9, -9.34, x + s + .02, 1.6, -9.3); K.takista(x - 1, 0, -10.3, x + 1, 1.7, -9.3); }
        const bx = 13.2; P.toru(MET, bx, 0, -4, .9, .9, 1.9, 12); P.toru(0x565a60, bx, 1.9, -4, .9, .2, .4, 12); P.toru(0x8a4a30, bx, 2.3, -4, .14, .14, 1.5, 7); P.toru(0xc03028, bx - .95, 1, -4, .2, .2, .06, 10); K.ring(bx, -4, .95);
        const sx = 9, sz = -4; P.toru(PUU, sx, 0, sz, .35, .3, .9, 8); const helk = new T.Mesh(new T.DodecahedronGeometry(.25), new T.MeshBasicMaterial({ color: 0x9ad050 })); helk.position.set(sx, 1.15, sz); K.g.add(helk); K.lahti(helk); K.ring(sx, sz, .45); K.tick((dt, t) => { helk.rotation.y = t * .4; helk.material.color.setHSL(.24, .6, .5 + Math.sin(t * 1.5) * .08); });
        S.silt(K, 'mineraalid', 10.2, 2.6, -10.45, 0, 2.6, .5, '#2a3a4a', '#fff'); S.silt(K, 'tehase katel', 14.85, 2.6, -4, -H2, 2, .45); S.silt(K, 'ära lakku kive', 10, 2.4, -.25, PI, 2.4, .45, '#a8322a', '#fff');
        const mees = K.inimene({ x: 11, z: -6.4, a: -2.2, nimi: 'keemik Arvo', pose: 'seisab', jutt: ['tehas tegi asju, millest ei räägitud', 'roheline on klaas, ära karda', 'mina pesin katseklaase 30 aastat', 'see katel oli kunagi soe'], look: { top: 0xe8e8e4, hair: 0x9a9a9a, glasses: 1, age: 70 } });
        S.tegu(K, 'helk', sx, sz + 1, 'Vaata helendavat kivi', g => { g.say(g.P, K.pick(['kas mu käsi helendab v', 'ilus. liiga ilus', 'selle võtaks öölambiks']), 2.4); if (!o.helk) { o.helk = 1; g.add(70, 'nägid helendavat kivi'); g.hiljem(2.4, () => g.say(mees, 'patarei on all, rahu', 2.6)); } });
        S.tegu(K, 'katel', 11.8, -4, 'Keera katla ratast', g => { g.fx('clank'); g.say(g.P, K.pick(['PSSSS', 'kinni roostetanud', 'midagi kolksatas']), 2.2); });
        S.tegu(K, 'kivid', 10.2, -8.6, 'Uuri kive', g => g.say(g.P, K.pick(['lilla on ametüst, vist', 'kuldne, aga mitte kuld', 'see on lihtsalt telliskivi']), 2.4));
        P.lopp(); K.valgus(10, 3.3, -5, 0xf0f6ff, 9, 14);
      } }
    }, tapp: []
  });
}
