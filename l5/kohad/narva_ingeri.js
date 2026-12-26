// Narva, the house of the Ingrian Finns (Vaksali 19): a yellow culture house with white trim, a gable over the door and the Ingrian flag (yellow with a blue and red cross); inside a table with pies, a kantele and a granny who sings. Frame: the front door, +z north-northeast.
{
  const PI = Math.PI;
  const PTS = [[6.3, 0], [-6.3, 0], [-6.6, -26.2], [12.1, -26.5], [12.4, -9.7], [6.2, -9.8]];
  Koht({
    id: 'narva_ingeri', nimi: 'Ingeri maja', x: 196555.8, z: -759.5, a: 2.82, r: 35, kaugus: 300, etak: [628813], takso: [196556.5, -772.2, 2.82],
    valis(K) {
      const I = window.IDA, P = I.pliiats(K), sein = I.muster(K, 128, 128, g => { g.fillStyle = '#e8c45a'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 128; i += 10) g.fillRect(i, 0, 1.5, 128); g.fillStyle = '#fbf6e8'; g.fillRect(34, 28, 60, 72); g.fillStyle = '#34566c'; g.fillRect(40, 34, 48, 60); g.fillStyle = '#fbf6e8'; g.fillRect(62, 34, 4, 60); g.fillRect(40, 56, 48, 4); });
      I.hoone(K, P, PTS, 0, 9, sein, K.mat(0x8a3e34), { bw: 3.1, bh: 3, aar: K.mat(0xfbf6e8), sokkel: K.mat(0x6a645e) });
      P.kolm(0xe8c45a, [-6.3, 9, .02], [6.3, 9, .02], [0, 12.4, .02]);
      for (const s of [-1, 1]) { const q = [[s * 6.8, 8.85, .2], [0, 12.6, .2], [0, 12.95, .2], [s * 6.8, 9.2, .2]]; s > 0 ? P.nel(0xfbf6e8, q[0], q[3], q[2], q[1]) : P.nel(0xfbf6e8, ...q); P.nel(0x8a3e34, ...(s > 0 ? [[s * 6.8, 9.2, .2], [s * 6.8, 9.2, -5], [0, 12.95, -5], [0, 12.95, .2]] : [[s * 6.8, 9.2, -5], [s * 6.8, 9.2, .2], [0, 12.95, .2], [0, 12.95, -5]])); }
      P.kolm(0xe8c45a, [6.3, 9, -5], [-6.3, 9, -5], [0, 12.4, -5]);
      I.uks(K, P, 0, .03, 0, 0x34566c, 2);
      P.kast(0x8a3e34, -1.7, 2.75, 0, 1.7, 2.95, 1.2);
      I.silt(K, 'INGERI MAJA', 0, 3.4, .15, 0, 4.4, .7, { bg: '#fbf6e8', fg: '#8a2a30' }); I.silt(K, 'INKERIN TALO', 0, 9.8, .08, 0, 3.6, .5, { bg: '#fbf6e8', fg: '#34566c' });
      const lipp = (x) => { P.toru(0xc8ced2, x, -.2, 1.4, .05, .05, 5.2, 6); K.ring(x, 1.4, .1, -1, 3); for (const z of [1.39, 1.41]) { const r = (m, u0, u1, y0, y1, e) => { const d = z + (z > 1.4 ? e : -e), q = [[x + u0, y0, d], [x + u1, y0, d], [x + u1, y1, d], [x + u0, y1, d]]; z > 1.4 ? P.nel(m, ...q) : P.nel(m, q[1], q[0], q[3], q[2]); }; r(0xf0c830, 0, 1.6, 3.9, 5, 0); r(0xc8323a, .4, .8, 3.9, 5, .004); r(0xc8323a, 0, 1.6, 4.27, 4.63, .006); r(0x2a50a0, .5, .7, 3.9, 5, .01); r(0x2a50a0, 0, 1.6, 4.36, 4.54, .012); } };
      lipp(4);
      P.lopp();
      K.pind(-1.7, -.2, 1.7, 1.4, .05);
      K.uks(0, .2, 0, { to: 'tuba', label: 'Astu sisse', w: 2 });
      K.inimene({ x: -3.4, z: 2.4, a: .4, nimi: 'peremees Toivo', pose: 'seisab', jutt: ['terve, astu sisse', 'pirukad on veel soojad', 'see lipp on meie oma'], look: { top: 0xf0ead8, hair: 0x9a8a6a, age: 57 } });
    },
    sees: {
      tuba: { h: 3.4, valgus: { taevas: 0xfff2dc, maa: 0x8a7258 }, tee(K) {
        const I = window.IDA, P = I.pliiats(K), G = () => K.G, o = K.o;
        I.tuba(K, P, -5, -9, 5, 0, 3.4, K.mat(0xf0e0b0), K.mat(0x96754f), K.mat(0xf4efe0, { emissive: 0x2e2a20 }));
        P.nel(0xa03c32, [-1.6, .012, -2], [1.6, .012, -2], [1.6, .012, -7], [-1.6, .012, -7]);
        I.uks(K, P, 0, -.02, PI, 0x34566c, 2);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 2 });
        K.asi('laud', -2.6, -5, 0); for (const [x, z] of [[-2.9, -5], [-2.3, -5.15], [-2.55, -4.8]]) { P.toru(0xc8903a, x, .76, z, .14, .1, .05, 8); P.toru(0xf0e4c0, x, .81, z, .08, .02, .03, 8); }
        K.asi('tool', -2.6, -6, 0); K.iste(-2.6, -6, 0, { h: .46 }); K.asi('ahi', 4.4, -7.8, -PI / 2); K.asi('kummut', -4.6, -8, PI / 2);
        P.kast(0xb8864a, 1.9, .7, -8.5, 3.3, .76, -7.9); P.kast(0x6a4424, 2, 0, -8.4, 2.1, .7, -8); P.kast(0x6a4424, 3.1, 0, -8.4, 3.2, .7, -8); for (let i = 0; i < 6; i++) P.kast(0xe8e8e8, 2.05, .77, -8.45 + i * .1, 3.15, .775, -8.44 + i * .1); K.takista(1.9, 0, -8.5, 3.3, .8, -7.9);
        P.nel(0xf0c830, [-1.2, 1.7, -8.98], [1.2, 1.7, -8.98], [1.2, 2.7, -8.98], [-1.2, 2.7, -8.98]); for (const [m, a, b, c, d, z] of [[0xc8323a, -.6, -.2, 1.7, 2.7, -8.975], [0xc8323a, -1.2, 1.2, 2.02, 2.38, -8.97], [0x2a50a0, -.5, -.3, 1.7, 2.7, -8.965], [0x2a50a0, -1.2, 1.2, 2.11, 2.29, -8.96]]) P.nel(m, [a, c, z], [b, c, z], [b, d, z], [a, d, z]);
        const memm = K.inimene({ x: -1, z: -5.4, a: .6, nimi: 'memm Aino', pose: 'seisab', jutt: ['syö, syö. söö, kulta', 'minu ema laulis seda', 'Ingeris olid samad pirukad', 'külaline on alati näljane'], look: { top: 0xa03c32, hair: 0xe0e0e0, female: 1, age: 79 } });
        K.tegu({ id: 'pirukas', x: -1.6, z: -4.2, r: 1.4, label: 'Võta pirukas', fn: () => { const g = G(); g.item.karjalapirukas ||= { n: 'karjala pirukas', sook: 1, make() { const t = new K.T.Group(), q = World.mesh(new K.T.SphereGeometry(.07, 8, 5), K.mat(0xc8903a), 0, .06, 0, t); q.scale.set(1, .45, 1.6); return t; } }; g.take('karjalapirukas'); g.say(memm, 'võta teine ka', 2.2); if (!o.pirukas) { o.pirukas = 1; g.add(60, 'said memmelt piruka'); } } });
        K.tegu({ id: 'kannel', x: 2.6, z: -6.9, r: 1.3, label: 'Näpi kannelt', fn: () => { const g = G(), n = o.kannel = (o.kannel || 0) + 1; g.fx?.('choir'); g.say(g.P, 'plim plõm plim', 2); g.hiljem?.(1.8, () => g.say(memm, K.pick(['ilus, peaaegu viis', 'tasa, keeled on vanad', 'sul on näppe liiga palju']), 2.4)); if (n == 1) g.add(80, 'mängisid kannelt'); } });
        P.lopp(); K.valgus(0, 2.9, -5, 0xffe4bc, 7, 12);
      } }
    }
  });
}
