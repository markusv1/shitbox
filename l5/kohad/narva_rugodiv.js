// Narva, Rugodiv culture house (1967) at Peetri plats: cream walls, a tall glazed entrance with slim pillars and a flat canopy; inside the hall with a stage one can perform on. Frame: the front door, +z south.
{
  const PI = Math.PI;
  const PTS = [[42.9, -19.9], [42.7, -6.6], [38.7, -6.9], [38.5, 16.9], [25.3, 16.7], [25.6, -7.4], [10.4, -7.5], [10.3, 0], [-10.2, 0], [-10.2, -8], [-15.5, -8], [-15.3, -22.2], [-8.8, -22.4], [-8.6, -61], [18.3, -60.8], [17.7, -20.2]];
  Koht({
    id: 'narva_rugodiv', nimi: 'Rugodiv', x: 196501.5, z: -1094.1, a: -.058, r: 70, kaugus: 450, etak: [629372], takso: [196503.6, -1055.1, -.058],
    valis(K) {
      const I = window.IDA, P = I.pliiats(K), sein = I.muster(K, 128, 128, g => { g.fillStyle = '#e8e0ce'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#3a5566'; g.fillRect(44, 20, 40, 88); g.fillStyle = '#c8bea6'; g.fillRect(0, 0, 8, 128); });
      I.hoone(K, P, PTS, 0, 13, sein, K.mat(0x6e7276), { bw: 3.6, bh: 4.4, aar: K.mat(0xf6f1e4), sokkel: K.mat(0x8a5a48) });
      const klaas = I.muster(K, 64, 128, g => { g.fillStyle = '#dfe4e4'; g.fillRect(0, 0, 64, 128); g.fillStyle = '#2f5a74'; g.fillRect(4, 3, 56, 122); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(12, 3, 10, 122); });
      P.sein(klaas, -9.6, .12, 9.6, .12, 3.4, 11, 2.4, 3.8); P.sein(klaas, -9.6, .1, -1.7, .1, .2, 3, 2.4, 3); P.sein(klaas, 1.7, .1, 9.6, .1, .2, 3, 2.4, 3);
      P.kast(0xf4efe2, -10.6, 3.1, 0, 10.6, 3.5, 3); P.kast(0xf4efe2, -10.4, 11.2, -.1, 10.4, 12, .8);
      for (const x of [-9.8, -6, -2.6, 2.6, 6, 9.8]) { P.toru(0xf4efe2, x, -.2, 2.6, .16, .16, 3.4, 8); K.ring(x, 2.6, .2, -1, 3); }
      I.uks(K, P, 0, .14, 0, 0x7a3a2a, 2.8);
      I.silt(K, 'RUGODIV', 0, 12.6, .9, 0, 9, 1.4, { bg: '#f4efe2', fg: '#8a2a30' });
      I.silt(K, 'KULTUURIMAJA · ДОМ КУЛЬТУРЫ', 0, 3.3, 3.03, 0, 8, .36, { bg: '#f4efe2', fg: '#4a3a2a' });
      P.kast(0x8a2a30, -8.6, .9, .1, -6.8, 3, .2); I.silt(K, 'TÄNA ÕHTUL: SINA', -7.7, 2, .22, 0, 1.7, .6, { bg: '#f8e8b0', fg: '#8a2a30' });
      P.lopp();
      K.pind(-10.4, -.2, 10.4, 3, .05);
      K.uks(0, .3, 0, { to: 'saal', label: 'Astu kultuurimajja', w: 2.8 });
      K.inimene({ x: 4.4, z: 4, a: -.5, nimi: 'piletimees Arkadi', pose: 'seisab', jutt: ['täna on vaba lava', 'sees lauldakse, väljas külm', 'publik juba ootab', 'tere. здравствуйте'], look: { top: 0x3a1a22, hair: 0xb0b0b0, age: 63 } });
    },
    kauge(K) { World.ground(196501.5, -1094.1); const m = K.mat(0xded6c4); K.box(-9, 0, -60, 18, 13, 0, m, false); K.box(25, 0, -20, 43, 13, 17, m, false); },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xfff0d8, maa: 0x7a6658 }, tee(K) {
        const I = window.IDA, P = I.pliiats(K), G = () => K.G, o = K.o;
        I.tuba(K, P, -9, -18, 9, 0, 6, K.mat(0xd8c4a8), K.mat(0x8d6b48), K.mat(0x4a3a36, { emissive: 0x1a1412 }));
        I.uks(K, P, 0, -.02, PI, 0x7a3a2a, 2.6);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 2.4 });
        P.kast(0x5a3a26, -6.5, 0, -17.9, 6.5, .42, -13); P.kast(0xb89058, -6.5, .42, -17.9, 6.5, .45, -13); K.pind(-6.5, -18, 6.5, -13, .45);
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) P.kast(i % 2 ? 0x9a1f2a : 0x7a1620, s * 6.5 + (s < 0 ? i * .4 : -i * .4 - .4), .45, -17.6 + (i % 2) * .15, s * 6.5 + (s < 0 ? i * .4 + .4 : -i * .4), 4.6, -17.2 + (i % 2) * .15);
        P.kast(0x8a1a24, -6.6, 4.6, -17.7, 6.6, 5.6, -16.9);
        for (const x of [-4, 0, 4]) P.toru(K.mat(0xffffff, { emissive: 0xffe4a0 }), x, 5.7, -13.4, .25, .1, .25, 8);
        P.kast(0x222226, .9, .45, -15.2, .96, 1.85, -15.14); P.toru(0x111114, .93, 1.85, -15.17, .06, .06, .14, 7);
        const read = []; for (let z = -10; z <= -5; z += 1.7) for (const x of [-5.6, -4.6, -3.6, -2.6, 2.6, 3.6, 4.6, 5.6]) read.push([x, z, PI]);
        K.kobar('tool', read, { col: 0x9a1f2a });
        K.iste(-2.6, -5, PI, { h: .46 }); K.iste(3.6, -8.4, PI, { h: .46 });
        const vaataja = K.inimene({ x: -4.6, z: -10, a: PI, nimi: 'tädi Ljuba', pose: 'istub', jutt: ['mina tulin aplodeerima', 'eile laulis keegi kits', 'браво, ütlen ette ära'], look: { top: 0x5a3a7a, hair: 0xd8d8d8, female: 1, age: 70 } });
        K.inimene({ x: 4.6, z: -6.6, a: PI, nimi: 'kriitik Toomas', pose: 'istub', jutt: ['ma kirjutan arvustust', 'hääl oli, noodid mitte', 'kolm tärni viiest'], look: { top: 0x1c1c22, hair: 0x4a3424, glasses: 1, age: 39 } });
        const juht = K.inimene({ x: -7.6, z: -13.6, a: .9, nimi: 'kunstijuht Regina', pose: 'seisab', jutt: ['mikker on sinu', 'lava kannab ka Torjat', 'julgemalt, saal on soe'], look: { top: 0x2f6a5a, hair: 0xb05a2a, female: 1, age: 46 } });
        I.valvur(K);
        const esine = (id, x, silt, rida, pose) => K.tegu({ id, x, z: -13.8, y: .45, r: 1.3, label: silt, fn: () => { const g = G(); if (!I.hoia(K, { x: 0, z: -14.6, y: .45, a: 0, sek: 7, kylg: .35, kalle: .12, kaugus: 4.6, out: [x, -13.8, 0, .45], pose, lopp: () => { g.toast('APLAUS', 'huge'); g.say(vaataja, K.pick(['BRAVOOO', 'veel veel', 'ma nutan']), 2.6); if (!o[id]) { o[id] = 1; g.add(200, 'esinesid Rugodivi laval'); } } })) return; g.fx?.('choir'); for (const [s, t] of rida.entries()) g.hiljem?.(s * 2.2, () => g.say(g.P, t, 2)); g.hiljem?.(3, () => g.say(juht, 'hästi, ära lõpeta', 2)); } });
        esine('laula', -1.6, 'Esine: laula', ['LAA LAA LAAAA', 'minu vana opeel', 'ei käivitu EEEI'], (m, t) => { m.armR?.rotation.set(-1.9, 0, -.2); m.armL?.rotation.set(-.6 + Math.sin(t * 3) * .3, 0, 1.1); });
        esine('tantsi', 1.9, 'Esine: tantsi', ['vaata jalga', 'see on robot', 'selg ütles ei'], (m, t) => { m.armR?.rotation.set(-1.4 + Math.sin(t * 6) * .9, 0, -.6); m.armL?.rotation.set(-1.4 - Math.sin(t * 6) * .9, 0, .6); m.body.rotation.y = Math.sin(t * 2.4) * .8; m.body.position.y = Math.abs(Math.sin(t * 5)) * .08; });
        P.lopp(); K.valgus(0, 4.6, -13, 0xffd8a0, 11, 16); K.valgus(0, 5, -5, 0xfff0d4, 8, 16);
      } }
    }
  });
}
