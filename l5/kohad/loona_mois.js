// Loona mõis by the gate of Vilsandi national park: the generated manor, a sign and a birder outside; inside a small hostel room where one can stay the night. Frame: the front door, +z out of it.
{
  const PI = Math.PI, H2 = PI / 2, X = -157885.9, Z = 120481.9;
  Koht({
    id: 'loona_mois', nimi: 'Loona mõis', x: X, z: Z, a: 5.48, r: 30, kaugus: 420, etak: [504322], jata: true, takso: [-157902, 120491, 2.2], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      K.uks(0, .1, 0, { to: 'tuba', label: 'Astu mõisa', w: 1.8 });
      const post = (x, z, h) => K.box(x - .08, maa(x, z) - .5, z - .08, x + .08, maa(x, z) + h, z + .08, K.mat(0x6a4a2c)), silt = (t, w, h, x, y, z, o) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); K.g.add(s); };
      post(-4.4, 6, 2); post(-2.4, 6, 2); silt('VILSANDI\nRAHVUSPARK', 2.3, .8, -3.4, maa(-3.4, 6) + 1.7, 6.1, { bg: '#2f5a3a', fg: '#f4efe0' });
      post(2.6, 2.4, 1.1); silt('LOONA MÕIS\nöömaja', 1.3, .5, 2.6, maa(2.6, 2.4) + 1.3, 2.5, { bg: '#f1ebda', fg: '#3a2418' });
      const lind = K.inimene({ x: -2.4, z: 8, y: maa(-2.4, 8), a: .6, pose: 'seisab', nimi: 'linnumees Urmas', look: { age: 50, beard: true, top: 0x4a5a3a, hair: 0x7a6a50 }, jutt: ['hahk, hahk, meri täis hahkasid', 'Vilsandile saab paadiga või kuivaga jala', 'hülged magavad laidudel nagu teie', 'vaikselt, merikotkas'] });
      K.tegu({ id: 'binokkel', x: -5, z: 8, y: maa(-5, 8), r: 1.6, label: 'Vaata binokliga', fn: () => { const g = G(); g.say(g.P, K.pick(['hani. suur hani', 'merikotkas. või kilekott', 'seal ujub hüljes ja haigutab', 'Urmase auto, väga haruldane']), 2.6); if (!K.o.lind) { K.o.lind = 1; g.add(40, 'piilusid linde'); g.say(lind, 'algaja silm on terav', 2.4); } } });
    },
    sees: {
      tuba: { h: 3.3, valgus: { taevas: 0xfff0d8, maa: 0x6a5a44 }, tee(K) {
        const G = () => K.G, o = K.o, say = (w, s = 2.6) => G().say(G().P, w, s), R = LaasSaare(K);
        R.tuba(-5, 5, -8, 0, 3.3, 0, 0x8a623e, 0xd8c6a0);
        for (const x of [-3, 0, 3]) { R.kast(x - .7, 1.1, -7.97, x + .7, 2.5, -7.92, 0xf4f1e8); R.kast(x - .6, 1.2, -7.95, x + .6, 2.4, -7.9, 0x8ab0cc); R.kast(x - .03, 1.2, -7.94, x + .03, 2.4, -7.89, 0xf4f1e8); }
        R.kast(-1, .002, -6.5, 1, .015, -1, 0x8a2a2a);
        const V = [[-3.9, -6.6], [-1.9, -6.6]]; for (const [x, z] of V) K.asi('voodi', x, z, 0, { w: 1.1, col: 0x6a8a9a });
        K.asi('nari', -4.3, -2.6, H2); K.asi('ahi', 4.4, -6.8, -H2); K.asi('laud', 2.6, -5, 0); K.asi('tool', 1.7, -5, H2); K.asi('tool', 3.5, -5, -H2); K.iste(1.7, -5, H2); K.asi('baarilett', 3.4, -2.4, -H2, { w: 2 }); K.asi('kapp', 1.2, -7.6, 0);
        const perenaine = K.inimene({ x: 4.45, z: -2.4, a: -H2, pose: 'seisab', nimi: 'perenaine Tiiu', look: { age: 56, female: 1, hair: 0x9a6a3a, top: 0x3a6a5a }, jutt: ['voodi on kahekümne viiega, uni tasuta', 'saapad ukse taha, liiv jääb õue', 'mõisapreili kummitab ainult reedeti', 'hommikul on puder, ära virise'] });
        let uni = null;
        const yles = () => { const g = G(); if (uni && g.P.sc === uni) { g.P.sc = null; g.P.p.set(...uni.out.slice(0, 3)); g.P.face = uni.out[3]; g.P.v.set(0, 0, 0); } uni = null; };
        K.tegu({ id: 'oobi', x: -2.9, z: -5.2, r: 1.5, label: 'Jää ööseks (25 €)', on: () => !G().P.sc, fn: () => { const g = G(); if (!g.maksa(25)) return g.say(perenaine, 'ilma rahata on õues pink', 2.6);
          const q = g.koht(K, -3.9, -6.5, 0, .55), v = g.koht(K, -2.9, -5.2, 0, 0), f = g.koht(K, -3.9, -3, 0, 0);
          uni = g.P.sc = { ...q, pose: m => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); }, cam: [g.koht(K, 0, 0, .7, 0).face, .8, 3.4], eye: .5, out: [v.x, v.y, v.z, f.face] };
          say(K.pick(['pehme. liiga pehme', 'krrr', 'äratage mind pudruks']), 2.4);
          g.hiljem(3.5, () => { if (g.P.sc !== uni || !uni) return; g.kell = 8; g.S.drunk = 0; g.varu.elu?.ravi(100); g.varu.elu?.lahe(60); g.fx('pick'); g.toast('hommik Loonal'); g.say(perenaine, 'puder on laual, tõuse üles', 2.6); if (!o.uni) { o.uni = 1; g.add(90, 'ööbisid mõisas'); } }); } });
        K.tegu({ id: 'yles', x: -3.9, z: -6.5, r: 6, sc: 1, label: 'Tõuse üles', on: () => !!uni && G().P.sc === uni, fn: yles });
        K.tegu({ id: 'puder', x: 2.6, z: -3.8, r: 1.2, label: 'Söö putru (3 €)', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(perenaine, 'kolm eurot, muidu nuusuta', 2.4); g.fx('gulp'); say(K.pick(['võisilm ka sees', 'nagu vanaema juures', 'kauss on puhas'])); } });
        K.tegu({ id: 'kaart', x: 1.2, z: -6.6, r: 1.2, label: 'Uuri saarte kaarti', fn: () => say(K.pick(['üle saja laiu. enamik märjad', 'siia on Vilsandile kiviga visata', 'sina oled siin. kahjuks'])) });
      } }
    }
  });
}
