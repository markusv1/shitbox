// Pärnu mudaravila (1927): valge uusklassitsistlik supelasutus, sammastega eeskoda ja kuppel; sees rotund ja mudavannid. Frame: origin eesukse ees, +z uksest välja.
{
  const PI = Math.PI, H2 = PI / 2, H = 10.6;
  const OUT = [[37,-66.7],[31.1,-67],[31,-68.3],[25.5,-68.5],[25.1,-67.5],[7,-67.6],[6.8,-53],[9.2,-52.9],[8.7,-22.6],[9.8,-22.7],[9.7,-20.3],[23.2,-20.2],[23.4,-22.4],[21.9,-23],[21,-24.8],[22,-26.7],[23.4,-27.3],[23.3,-29.3],[21,-29.4],[21.4,-51.4],[23.9,-51.6],[24,-61.6],[26.1,-61.6],[26.1,-65.4],[30.2,-65.5],[30.1,-61.1],[32.5,-61.1],[32.4,-51.5],[37.6,-51.3],[37.5,-44.6],[40,-44.3],[41.1,-43.5],[42.4,-41.3],[42.2,-38.7],[41.4,-37.6],[39.2,-36.3],[37.6,-36.1],[37.3,-29.3],[31.8,-29.2],[31.6,-6.8],[23,-6.9],[22.9,-10.1],[8.7,-10.4],[8.5,0],[-8.4,-.1],[-8.5,-10.5],[-22.5,-10.5],[-22.8,-7.4],[-31.4,-7.8],[-31.4,-25.6],[-34,-25.8],[-34,-31.9],[-35.4,-31.9],[-35.2,-40.8],[-34.2,-40.6],[-34.2,-46.4],[-32.4,-46.3],[-32.3,-47.6],[-24.3,-47.4],[-24.2,-46.3],[-22.4,-46.2],[-22.7,-20.9],[-9.2,-20.8],[-9.2,-22.6],[-8.2,-22.6],[-8.1,-53],[-5.8,-53],[-5.6,-67.7],[-22.7,-62.7],[-32.8,-62.6],[-33,-90],[-12.1,-89.7],[16.3,-99.2],[37.5,-98.9]];
  let AK;
  const aknad = K => { if (AK) return AK; AK = K.tex(256, 256, g => { g.fillStyle = '#f1ede2'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#d8d2c2'; g.fillRect(0, 236, 256, 8); g.fillStyle = '#e3ddcd'; g.fillRect(0, 0, 14, 256); g.fillStyle = '#fff'; g.fillRect(70, 34, 116, 180); g.beginPath(); g.arc(128, 74, 58, PI, 0); g.fill(); g.fillStyle = '#3c5260'; g.fillRect(80, 74, 96, 132); g.beginPath(); g.arc(128, 74, 48, PI, 0); g.fill(); g.fillStyle = '#e8e4d8'; g.fillRect(125, 28, 6, 178); g.fillRect(80, 110, 96, 6); g.fillRect(80, 158, 96, 6); }); AK.map.wrapS = AK.map.wrapT = K.T.RepeatWrapping; return AK; };
  const geo = (T, p, u) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  Koht({
    id: 'parnu_mudaravila', nimi: 'Pärnu mudaravila', x: -12962.4, z: 117286.9, a: 2.6005, r: 110, kaugus: 420, etak: [91941], takso: [-12959, 117280, 1],
    valis(K) {
      const T = K.T, G = () => K.G, valge = K.mat(0xf1ede2), vari = K.mat(0xd8d2c2), katus = K.mat(0x8c9590), vask = K.mat(0x8fa69a), tume = K.mat(0x4a2f22);
      // seinad päris piirjoone peal
      const P = [], U = [], R = [], RU = []; let A = 0; OUT.forEach((a, i) => { const b = OUT[(i + 1) % OUT.length]; A += a[0] * b[1] - b[0] * a[1]; });
      OUT.forEach((a, i) => {
        let b = OUT[(i + 1) % OUT.length]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), L / 2, .15, -1.5, H, null);
        const [p, q] = A > 0 ? [b, a] : [a, b], n = Math.max(1, Math.round(L / 3.2)), u = L < 2 ? .04 : n;
        const nel = (y0, y1, v0, v1) => { P.push(p[0], y0, p[1], q[0], y0, q[1], q[0], y1, q[1], p[0], y0, p[1], q[0], y1, q[1], p[0], y1, p[1]); U.push(0, v0, u, v0, u, v1, 0, v0, u, v1, 0, v1); };
        nel(-1.5, 1, .02, .03); nel(1, 9.4, 0, 2); nel(9.4, H, .93, .94);
      });
      K.mesh(geo(T, P, U), aknad(K));
      for (const f of T.ShapeUtils.triangulateShape(OUT.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = f.map(i => OUT[i]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; for (const q of [a, b, c]) { R.push(q[0], H - .02, q[1]); RU.push(0, 0); } }
      K.mesh(geo(T, R, RU), katus);
      // kuppel kesksaali kohal
      K.mesh(K.cyl(7.2, 7.4, 3, 20), valge, 0, H + 1.5, -13); K.mesh(K.cyl(7.5, 7.5, .3, 20), vari, 0, H + 3.1, -13);
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; K.mesh(new T.BoxGeometry(1, 1.6, .2), K.mat(0x3c5260), Math.sin(a) * 7.28, H + 1.5, -13 + Math.cos(a) * 7.28).rotation.y = a; }
      const k = K.mesh(new T.SphereGeometry(7, 20, 8, 0, PI * 2, 0, H2), vask, 0, H + 3.2, -13); k.scale.y = .72;
      K.mesh(K.cyl(.9, 1, 1.4, 10), valge, 0, H + 8.8, -13); K.mesh(K.cyl(0, 1.1, .9, 10), vask, 0, H + 9.9, -13); K.mesh(K.cyl(.05, .05, 1.4, 6), tume, 0, H + 11, -13);
      // eeskoda: kuus sammast, talastik ja viil
      for (const x of [-7.4, -4.6, -2, 2, 4.6, 7.4]) { K.mesh(K.cyl(.42, .5, 7.4, 14), valge, x, .34 + 3.7, 2.2); K.mesh(new T.BoxGeometry(1.2, .35, 1.2), vari, x, 7.9, 2.2); K.mesh(new T.BoxGeometry(1.2, .25, 1.2), vari, x, .46, 2.2); K.ring(x, 2.2, .52, -1, 8); }
      K.box(-8.4, 8.05, -.1, 8.5, 9.4, 2.9, valge, false); K.box(-8.7, 9.4, -.2, 8.8, 9.7, 3.1, vari, false);
      const V = [-8.7, 9.7, 3, 8.8, 9.7, 3, 0, 12.6, 3], V2 = [-8.7, 9.7, 3, 0, 12.6, 3, 0, 12.6, 0, -8.7, 9.7, 3, 0, 12.6, 0, -8.7, 9.7, 0, 0, 12.6, 3, 8.8, 9.7, 3, 8.8, 9.7, 0, 0, 12.6, 3, 8.8, 9.7, 0, 0, 12.6, 0];
      K.mesh(geo(T, V, [0, 0, 1, 0, .5, 1]), valge); K.mesh(geo(T, V2, new Array(24).fill(0)), katus);
      K.box(-8.4, -1, 0, 8.5, .17, 3.9, vari, false); K.box(-8.4, .17, 0, 8.5, .34, 3.4, valge, false); K.pind(-8.4, 0, 8.5, 3.4, .34); K.pind(-8.4, 3.4, 8.5, 3.9, .17);
      // uks ja sildid
      K.box(-1.3, .34, .02, 1.3, 3.8, .12, tume, false); K.box(-.04, .34, .12, .04, 3.8, .14, vari, false); K.box(-1.6, 3.8, 0, 1.6, 4.15, .3, vari, false);
      const s = K.silt('MUDARAVILA', 7, .8, { bg: '#f1ede2', fg: '#3a3a3a', font: 'Georgia' }); s.position.set(0, 8.72, 2.93);
      const s2 = K.silt('hädon spaa', 2.2, .55, { bg: '#2f5f6f' }); s2.position.set(0, 4.7, .14);
      K.uks(0, .2, 0, { to: 'hall', label: 'Astu mudaravilasse', w: 2.6, y: .34 });
      K.inimene({ x: 5.8, z: 5.2, a: -.3, nimi: 'kuurortlane Heino', pose: 'seisab', jutt: ['muda on siin arstirohi', 'ma käin siin liigeste pärast. ja õlle', 'sees lõhnab nagu meri pärast pidu', 'kuppel on ilus, aga sinna ei saa'], look: { top: 0xc8b890, hair: 0xc0c0c0, age: 69 } });
      K.asi('pink', 11, 4.5, 0); K.asi('pink', -11, 4.5, 0);
    },
    sees: {
      hall: { h: 7, valgus: { taevas: 0xfff6e4, maa: 0x9a8a76 }, tee(K) {
        const T = K.T, G = () => K.G, o = () => K.o, sein = K.mat(0xece6d8, { emissive: 0x24221d }), vari = K.mat(0xcfc8b6), tume = K.mat(0x4a2f22);
        K.pind(-7.8, -16, 7.8, -.4, 0);
        for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) K.box(-7.8 + i * 1.3, -.1, -16 + j * 1.3, -6.5 + i * 1.3, 0, -14.7 + j * 1.3, K.mat((i + j) % 2 ? 0xd9d2c0 : 0x8f9a94), false);
        for (const [x0, z0, x1, z1] of [[-8, -16.2, -7.8, -.2], [7.8, -16.2, 8, -.2], [-8, -.4, 8, -.2], [-8, -16.2, 8, -16]]) K.box(x0, 0, z0, x1, 7, z1, sein);
        K.box(-8, 7, -16.2, 8, 7.1, -.2, K.mat(0xf6f2e6, { emissive: 0x3a372e }), false);
        for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * PI * 2, x = Math.sin(a) * 4.8, z = -8.2 + Math.cos(a) * 4.8; K.mesh(K.cyl(.28, .34, 7, 12), sein, x, 3.5, z); K.mesh(new T.BoxGeometry(.8, .25, .8), vari, x, .12, z); K.ring(x, z, .36, 0, 7); }
        K.mesh(new T.TorusGeometry(4.8, .25, 6, 24), vari, 0, 6.7, -8.2).rotation.x = H2;
        K.mesh(new T.CircleGeometry(3.6, 24), K.mat(0x9fc4d8, { emissive: 0x6a8a9a }), 0, 6.98, -8.2).rotation.x = H2;
        for (const s of [-1, 1]) for (const z of [-4, -8.2, -12.4]) { K.box(s * 7.79 - .03, 1.4, z - .8, s * 7.79 + .03, 4.6, z + .8, K.mat(0x8fb4c8, { emissive: 0x5a7a8a }), false); K.box(s * 7.76 - .02, 1.4, z - .04, s * 7.76 + .02, 4.6, z + .04, K.M.white, false); }
        K.box(-1.2, 0, -.46, 1.2, 3, -.4, tume, false); K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 2.4 });
        K.box(-1.1, 0, -16, 1.1, 2.8, -15.93, K.mat(0x7a5a3a), false); K.uks(0, -16, 0, { to: 'muda', label: 'Mine mudasaali', w: 2 });
        const s = K.silt('HÄDON SPAA\nmuda · vann · rahu', 3.4, 1.2, { bg: '#2f5f6f' }); s.position.set(0, 3.8, -15.94);
        K.asi('baarilett', -5.6, -12.4, H2, { w: 2.6 });
        const silvi = K.inimene({ x: -6.8, z: -12.4, a: H2, nimi: 'administraator Silvi', pose: 'seisab', jutt: ['broneering v. ei ole v. ikka tule', 'muda on täna värske, eilsest', 'rätik on tagasi tuua', 'kingad jäta jalga, siin on külm'], look: { top: 0xf0f0f0, female: 1, age: 47, glasses: 1 } });
        K.tegu({ id: 'ratik', x: -4.4, z: -12.4, r: 1.3, label: 'Küsi rätikut', fn: () => { const n = o().ratik = (o().ratik || 0) + 1; G().say(silvi, ['võta. see on juba peaaegu kuiv', 'teist ei saa', 'mitu sa viid neid'][Math.min(2, n - 1)], 2.4); if (n == 1) G().add(20, 'said rätiku'); } });
        // terviseveekaev
        K.mesh(K.cyl(.7, .5, .9, 14), vari, 5.6, .45, -12.6); K.mesh(K.cyl(.6, .6, .03, 14), K.mat(0x7fb0b8), 5.6, .91, -12.6); K.mesh(K.cyl(.06, .08, .8, 8), K.M.white, 5.6, 1.3, -12.6); K.ring(5.6, -12.6, .72, 0, 1.6);
        K.tegu({ id: 'vesi', x: 4.6, z: -11.9, r: 1.3, label: 'Joo tervisevett', fn: () => { G().fx?.('gulp'); G().say(G().P, K.pick(['maitseb nagu muna', 'tervis tuli kohe tagasi', 'soolane. joon veel', 'see on kraanist v']), 2.4); if (!o().joonud) { o().joonud = 1; G().add(30, 'jõid tervisevett'); } } });
        K.asi('pink', 6.9, -4, -H2); K.asi('pink', -6.9, -4, H2); K.asi('lill', 6.8, -1.6, 0); K.asi('lill', -6.8, -1.6, 0);
        K.inimene({ x: 6.9, z: -4, a: -H2, nimi: 'memm Asta', pose: 'istub', jutt: ['ootan oma aega, kolmas tund', 'põlv sai korda, teine veel mitte', 'noormees, sa lõhnad õlle järele'], look: { top: 0x6a5a7a, hair: 0xe0e0e0, female: 1, age: 79 } });
        K.valgus(0, 6, -8.2, 0xfff0d4, 14, 20);
      } },
      muda: { h: 4, valgus: { taevas: 0xf4ecd8, maa: 0x7a6a58 }, tee(K) {
        const T = K.T, G = () => K.G, o = () => K.o, plaat = K.mat(0xbfd4d2, { emissive: 0x1c2222 }), valge = K.mat(0xf4f1e8), muda = K.mat(0x3a2e22), pind = K.mat(0x4a3b2a);
        K.pind(-7.8, -32, 7.8, -16, 0);
        for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) K.box(-7.8 + i * 1.3, -.1, -32 + j * 1.34, -6.5 + i * 1.3, 0, -30.66 + j * 1.34, K.mat((i + j) % 2 ? 0xd4ccbc : 0xa89c88), false);
        for (const [x0, z0, x1, z1] of [[-8, -32.2, -7.8, -16], [7.8, -32.2, 8, -16], [-8, -32.2, 8, -32], [-8, -16, 8, -15.8]]) { K.box(x0, 0, z0, x1, 4, z1, plaat); }
        K.box(-8, 4, -32.2, 8, 4.1, -15.8, valge, false);
        K.box(-1.1, 0, -16.07, 1.1, 2.8, -16, K.mat(0x7a5a3a), false); K.uks(0, -16, PI, { to: 'hall', label: 'Mine tagasi', w: 2 });
        const vann = (x, z) => { for (const [a, b, c, d] of [[-.7, -1.1, -.55, 1.1], [.55, -1.1, .7, 1.1], [-.55, -1.1, .55, -.95], [-.55, .95, .55, 1.1]]) K.box(x + a, 0, z + b, x + c, .7, z + d, valge); K.box(x - .55, .5, z - .95, x + .55, .56, z + .95, muda, false); K.takista(x - .55, 0, z - .95, x + .55, .7, z + .95); for (let i = 0; i < 7; i++) K.mesh(new T.SphereGeometry(.07 + (i % 3) * .03, 6, 4), pind, x - .4 + (i % 3) * .4, .56, z - .75 + i * .25); };
        for (const x of [-5.5, -2, 5.5]) vann(x, -27);
        const vello = K.inimene({ x: 1, z: -23, a: .2, nimi: 'tohter Vello', pose: 'seisab', jutt: ['muda ravib kõike peale rumaluse', 'viisteist minutit, mitte tundigi rohkem', 'pead muda sisse ei pane', 'see muda on lahest, käsitsi valitud'], look: { top: 0xffffff, hair: 0x9a9288, glasses: 1, age: 58 } });
        K.inimene({ x: -5.5, z: -27.3, y: -.12, a: 0, nimi: 'härra mudas', pose: 'istub', jutt: ['mmm', 'ära sega, ma marineerin', 'olen siin lõunast saati'], look: { top: 0x4a3b2a, age: 61 } });
        K.tegu({ id: 'vann', x: -2, z: -24.9, r: 1.3, label: 'Roni mudavanni (5 €)', on: () => !G().P.sc, fn: () => {
          const g = G(); if (!g.maksa(5)) return g.say(vello, 'raha enne, muda pärast', 2.4);
          const c = g.koht(K, -2, -27.3, 0, .12), v = g.koht(K, -2, -24.9, PI, 0), sc = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, eye: .6, cam: [c.face + .5, .55, 3], out: [v.x, v.y, v.z, v.face], pose: m => { g.sitLow(m, 0); m.armL?.rotation.set(-.5, 0, .4); m.armR?.rotation.set(-.5, 0, -.4); } };
          window.Sound?.fx?.('splash'); g.say(g.P, 'SOE JA LÖGA', 2.4);
          g.hiljem(6, () => { if (g.P.sc !== sc) return; g.varu.elu?.lahe(30); g.varu.elu?.ravi(20); o().must = 1; g.say(vello, 'nüüd oled inimene. peaaegu', 2.6); if (!o().vann) { o().vann = 1; g.add(150, 'käisid Pärnus mudavannis'); } });
        } });
        K.tegu({ id: 'valja', sc: 1, x: -2, z: -25, label: 'Tule mudast välja', on: () => G().P.sc?.eye === .6, fn: () => { const g = G(), q = g.P.sc; g.P.sc = null; g.P.p.set(q.out[0], q.out[1], q.out[2]); } });
        K.asi('dussikabiin', 6.8, -18, -H2);
        K.tegu({ id: 'loputa', x: 5.6, z: -18, r: 1.4, label: 'Loputa end puhtaks', on: () => !G().P.sc, fn: () => { G().say(G().P, o().must ? 'muda läks ära, lõhn jäi' : 'ma ei ole veel mustaks saanud', 2.4); window.Sound?.fx?.('splash'); o().must = 0; } });
        K.asi('pink', -7, -20, H2); K.asi('riiul', -7.4, -30, H2);
        K.valgus(0, 3.6, -24, 0xfff0d4, 10, 16);
      } }
    }
  });
}
