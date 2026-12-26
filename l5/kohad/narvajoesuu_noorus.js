// Narva-Jõesuu, the new spa hotel by the beach as "Noorvõitu spaa": a seven-floor white hotel with balconies behind a low glazed pool house with a rounded end, wooden trim; inside the lobby, the pools and the bowling lanes. Frame: the front door on the east side of the pool house, +z out.
{
  const PI = Math.PI, H = PI / 2;
  const BASS = [[-17.8, 11.2], [-33.5, 11.3], [-33.1, -46.3], [-1.6, -46.1], [-1.6, -42.5], [6.4, -42.5], [9.7, -44.8], [14.6, -46.7], [20, -46.8], [25, -45.3], [29.3, -42.3], [32.7, -38.1], [34.3, -33.1], [34.6, -27.7], [33.2, -22.7], [30.1, -18.4], [26, -15], [23.3, -14.1], [17.8, -13.7], [17.9, -.1], [-17.8, -.2]];
  const TIIB = [[-33.2, -31.4], [-33.4, -.6], [-41.3, -.4], [-41.3, 1.5], [-84.9, 1.2], [-84.5, -28.4], [-41.4, -28.1], [-41.1, -31.3]];
  const HOT1 = [[57.9, -82.1], [65.1, -82], [64.9, -85.9], [71, -85.8], [70.8, -63.3], [82.4, -63.3], [82.7, -39.5], [68.2, -39.3], [68.3, -45], [58.3, -45]];
  const HOT2 = [[56.9, -45], [68.3, -45], [68.2, -39.3], [94.3, -39.6], [94.4, -23.7], [88, -23.6], [88, -20.8], [60.5, -20.6], [60.4, -23.4], [56.9, -23.4], [57, -24.9], [55, -25], [54.8, -43.9], [56.9, -43.9]];
  const VAHE = [[34.3, -30.4], [40, -30.4], [39.8, -32.9], [52, -33], [52.3, -30.5], [55, -30.7], [55, -25], [57, -24.9], [57, -17.7], [39.4, -17.6], [39.4, -22.7], [33.2, -22.7], [34.6, -27.7]];
  Koht({
    id: 'narvajoesuu_noorus', nimi: 'Noorvõitu spaa', x: 185693, z: -8444, a: 1.07, r: 115, kaugus: 800, etak: [6638483, 8584087, 6147164, 633955, 7478911], takso: [185700, -8440, 1.07],
    valis(K) {
      const IDA = window.IDA, P = IDA.pliiats(K);
      const toad = IDA.muster(K, 128, 128, g => { g.fillStyle = '#f2f1ec'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#2f4654'; g.fillRect(20, 22, 88, 88); g.fillStyle = '#5f8496'; g.fillRect(20, 22, 42, 40); g.fillStyle = '#b07c48'; g.fillRect(108, 14, 12, 100); g.fillStyle = 'rgba(190,225,235,.75)'; g.fillRect(10, 74, 108, 36); g.fillStyle = '#8a9296'; g.fillRect(8, 70, 112, 5); g.fillRect(8, 110, 112, 8); });
      const klaas = IDA.muster(K, 128, 128, g => { const q = g.createLinearGradient(0, 0, 128, 128); q.addColorStop(0, '#8fcade'); q.addColorStop(.5, '#2f6886'); q.addColorStop(1, '#4a90ac'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); g.fillStyle = '#e4e8e8'; g.fillRect(0, 0, 128, 14); for (const x of [0, 42, 85]) g.fillRect(x, 0, 4, 128); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(20, 128); g.lineTo(60, 14); g.lineTo(78, 14); g.lineTo(38, 128); g.fill(); });
      const VA = K.mat(0xf2f1ec), KA = K.mat(0x7a7e84), PUU = K.mat(0xb07c48);
      IDA.hoone(K, P, BASS, 0, 4.4, klaas, KA, { bw: 3.6, bh: 4.4, aar: PUU, sokkel: K.mat(0x55595e) });
      IDA.hoone(K, P, BASS, 4.4, 8.8, VA, KA, { kova: false, aar: PUU });
      const YLA = [[-17.8, -3], [-30, -3], [-30, -43], [-3, -43], [8, -39], [16, -43], [26, -40], [31, -33], [29, -22], [22, -17], [15, -17], [15, -3]];
      IDA.hoone(K, P, YLA, 8.8, 17.4, toad, KA, { bw: 3.4, bh: 4.3, aar: VA, kova: false });
      IDA.hoone(K, P, TIIB, 0, 17.4, toad, KA, { bw: 3.4, bh: 4.35, aar: PUU, sokkel: K.mat(0x55595e) });
      for (const p of [HOT1, HOT2]) IDA.hoone(K, P, p, 0, 24.6, toad, KA, { bw: 3.4, bh: 3.5, aar: PUU, sokkel: K.mat(0x55595e) });
      IDA.hoone(K, P, VAHE, 0, 9, klaas, KA, { bw: 3.6, bh: 4.5, aar: VA });
      for (const [x, z] of [[-24, -20], [6, -28], [70, -30], [-60, -14]]) { const y = x > 40 ? 24.6 : 17.4; P.kast(0xc8ccd0, x - 3, y, z - 2, x + 3, y + 1.4, z + 2); }
      P.kast(PUU, -6.5, 3.6, -.3, 6.5, 4.1, 5); P.kast(VA, -6.6, 4.1, -.3, 6.6, 4.35, 5.1); for (const x of [-5.9, 5.9]) { P.toru(0xc8ced2, x, -.3, 4.4, .14, .14, 3.9, 8); K.ring(x, 4.4, .18, -1, 3.5); }
      IDA.uks(K, P, 0, .03, 0, 0x1f4a62, 3); IDA.silt(K, 'SPAA · BASSEINID · BOWLING', 0, 4.95, 5.12, 0, 10, .85, { bg: '#f2f1ec', fg: '#1f4a62' });
      IDA.silt(K, 'NOORVÕITU SPAA', 0, 7, .1, 0, 16, 2, { bg: '#1f4a62', fg: '#ffffff' });
      IDA.silt(K, 'NOORVÕITU', 74, 22.9, -20.45, 0, 14, 2, { bg: '#1f4a62', fg: '#ffffff' });
      P.kast(0xc8ccd0, 6, -.3, 8, 16, .35, 15); P.kast(0x3a7a9a, 6.4, .35, 8.4, 15.6, .42, 14.6); for (let x = 7.5; x < 15; x += 1.6) P.kast(0x2a5a78, x, .42, 8.4, x + .08, .46, 14.6); K.takista(6, -1, 8, 16, .9, 15);
      IDA.silt(K, 'SUVEBASSEIN ON MAGAMA', 11, 1.1, 15.1, 0, 5.5, .5, { bg: '#fff', fg: '#1f4a62' }); P.kast(0x8a8e94, 8.9, -.3, 15.02, 9, .9, 15.08); P.kast(0x8a8e94, 13, -.3, 15.02, 13.1, .9, 15.08);
      for (const x of [-12, -10.4, -8.8]) { P.toru(0xc8ced2, x, -.3, 9, .06, .05, 7, 6); P.kast(x == -10.4 ? 0x2a7ab0 : 0xf2f1ec, x + .05, 5.4, 8.98, x + 1.1, 6.6, 9.02); K.ring(x, 9, .1, -1, 3); }
      P.nel(0xb8b4aa, [-2.6, .05, 14], [2.6, .05, 14], [2.6, .05, 0], [-2.6, .05, 0]);
      for (const x of [-4.4, 4.4]) { P.kast(0xb07c48, x - .7, -.3, 5.8, x + .7, .5, 7.2); P.toru(0x3f7a44, x, .5, 6.5, .6, 0, 1.3, 7); K.takista(x - .7, -1, 5.8, x + .7, .8, 7.2); }
      P.lopp();
      K.pind(-2.6, -.2, 2.6, 2.6, .06);
      K.uks(0, .25, 0, { to: 'fuajee', label: 'Astu spaasse', w: 3 });
      K.inimene({ x: -4.6, z: 3, a: .5, nimi: 'uksehoidja Sergei', pose: 'seisab', jutt: ['Noorvõitu, nooremaks ei tee', 'meri on seal taga, mändide vahel', 'bowling on vee all, peaaegu', 'kohvrid ise, lift oota'], look: { top: 0x1f4a62, hair: 0x6a4a2a, age: 41 } });
      K.tegu({ id: 'kaas', x: 11, z: 16.6, r: 1.8, label: 'Kergita basseini katet', fn: () => { const g = K.G; g.say(g.P, K.pick(['all on lehed ja üks plätu', 'jää. pole ujumisilm', 'keegi all ütles tere, ei ütelnud']), 2.6); } });
    },
    kauge(K) { World.ground(185693, -8444); K.box(-33, 0, -44, 18, 17.4, -1, K.mat(0xdfe4e6), false); K.box(-85, 0, -28, -33, 17.4, 0, K.mat(0xdfe4e6), false); K.box(57, 0, -82, 90, 24.6, -23, K.mat(0xeeede8), false); },
    sees: {
      fuajee: { h: 4.2, valgus: { taevas: 0xfff8ee, maa: 0x8a8070 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        const x0 = -10, x1 = 10, z0 = -12, z1 = 0;
        IDA.tuba(K, P, x0, z0, x1, z1, 4.2, K.mat(0xeeeae0), K.mat(0x9a7450), K.mat(0xf6f4ee, { emissive: 0x302c24 }));
        for (let x = -9.6; x < -2; x += .8) P.kast(0xb07c48, x, 0, z0, x + .4, 4.2, z0 + .08);
        for (const x of [-5, 5]) for (const z of [-9, -3]) { P.toru(0xd8c060, x, 3.6, z, .015, .015, .6, 4); P.toru(K.mat(0xfff0c0, { emissive: 0xffe0a0 }), x, 3.3, z, .5, .25, .3, 10); }
        IDA.uks(K, P, 0, z1 - .02, PI, 0x1f4a62, 2.6); K.uks(0, z1, PI, { to: null, label: 'Mine välja', w: 2.6 });
        IDA.uks(K, P, 0, z0 + .1, 0, 0x2f8fb8, 2.4); K.uks(0, z0, 0, { to: 'basseinid', label: 'Mine basseini', w: 2.4 });
        IDA.uks(K, P, x1 - .02, -6, -H, 0xc85a1a); K.uks(x1, -6, -H, { to: 'keegel', label: 'Mine bowlingusse' });
        IDA.silt(K, 'BASSEINID', 0, 3.3, z0 + .14, 0, 3, .55, { bg: '#2f8fb8', fg: '#fff' }); IDA.silt(K, 'BOWLING', x1 - .06, 3.1, -6, -H, 2.4, .5, { bg: '#c85a1a', fg: '#fff' });
        P.kast(0xb07c48, 3.6, 0, -9.6, 8.4, 1.05, -8.8); P.kast(0xf2f1ec, 3.5, 1.05, -9.7, 8.5, 1.14, -8.7); K.takista(3.5, 0, -9.7, 8.5, 1.2, -8.7); K.asi('arvuti', 7.4, -9.2, PI, { y: 1.14 });
        IDA.silt(K, 'VASTUVÕTT', 6, 3, z0 + .06, 0, 3.4, .55, { bg: '#f2f1ec', fg: '#1f4a62' });
        const olga = K.inimene({ x: 5.6, z: -10.5, a: 0, nimi: 'vastuvõtu Olga', pose: 'seisab', jutt: ['tuba on merevaatega, kui kallutad', 'hommikusöök lõpeb enne kui ärkad', 'rätik on tasuline, teine ka', 'vaikusetund, ka teile'], look: { woman: true, top: 0x1f4a62, hair: 0xd8b060, age: 37 } });
        K.tegu({ id: 'voti', x: 6, z: -7.4, r: 1.6, label: () => o.voti ? 'Küsi tuba' : 'Küsi võtit', fn: () => { const g = G(); if (o.voti) return g.say(olga, K.pick(['tuba koristatakse veel', 'sul on juba kaart, taskus']), 2.4); o.voti = 1; g.say(olga, 'tuba 413, ära küsi 414', 2.6); g.add(30, 'said toakaardi'); } });
        K.asi('diivan', -6, -1, PI, { col: 0x2f6f8a }); K.iste(-6, -1.05, PI, { h: .45 }); K.asi('diivan', -9, -5, H, { col: 0x2f6f8a }); K.iste(-8.95, -5, H, { h: .45 }); K.asi('laud_ymar', -6.6, -4.6, 0); K.asi('akvaarium', -9.4, -9, H); K.asi('lill', 9.3, -1, 0); K.asi('lill', -9.3, -1, 0);
        K.inimene({ x: -6, z: -1, a: PI, pose: 'istub', nimi: 'puhkaja Raivo', jutt: ['kolm päeva hommikumantlis', 'ma ei tea enam mis päev on', 'naine läks mudavanni, ma ootan'], look: { top: 0xf4f2ea, hair: 0x8a8a84, age: 55, belly: 1.15 } });
        K.tegu({ id: 'kalad', x: -8, z: -9, r: 1.3, label: 'Koputa akvaariumile', fn: () => { const g = G(); g.say(g.P, K.pick(['kala keeras selja', 'see kala teenib rohkem kui mina', 'ta ütles mulb']), 2.4); } });
        IDA.valvur(K); P.lopp(); K.valgus(0, 3.5, -6, 0xfff0d4, 10, 20);
      } },
      basseinid: { h: 6, valgus: { taevas: 0xf2fbff, maa: 0x6a8a90 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        const x0 = -15, x1 = 15, z0 = -42, z1 = -13, h = 6;
        const kahl = IDA.muster(K, 64, 64, g => { g.fillStyle = '#eceae2'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c4c0b4'; g.fillRect(0, 0, 64, 2); g.fillRect(0, 0, 2, 64); });
        const pohi = IDA.muster(K, 64, 64, g => { g.fillStyle = '#48b4d0'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#e0f4f8'; g.fillRect(0, 0, 64, 3); g.fillRect(0, 0, 3, 64); });
        const vaade = IDA.muster(K, 256, 256, g => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#a8cce4'); q.addColorStop(.55, '#dfeaf0'); q.addColorStop(.56, '#4a7890'); q.addColorStop(.75, '#7aa0b0'); q.addColorStop(.76, '#dcc89c'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 6; i++) { const x = i * 46 + (i % 2) * 14; g.fillStyle = '#8a5a3a'; g.fillRect(x + 8, 90, 5, 166); g.fillStyle = '#2f5a3c'; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x + 10, 86 + k * 16, 20 - k * 3, 11, 0, 0, 7); g.fill(); } } g.fillStyle = '#eef0f0'; g.fillRect(0, 0, 6, 256); g.fillRect(0, 0, 256, 6); });
        IDA.tuba(K, P, x0, z0, x1, z1, h, kahl, null, K.mat(0xc89a64, { emissive: 0x2a1c0c }));
        P.sein(vaade, x0 + .02, z1 - 1, x0 + .02, z0 + 1, .3, 5.6, 5.4, 5.3); P.sein(vaade, x0 + 1, z0 + .02, x1 - 1, z0 + .02, .3, 5.6, 5.6, 5.3);
        const [a, b, c, d] = [-9, -37, 6, -20], deck = (u, v, w, q) => { P.nel(kahl, [u, 0, q], [w, 0, q], [w, 0, v], [u, 0, v], [[u, q], [w, q], [w, v], [u, v]]); K.pind(u, v, w, q, 0); };
        deck(x0, z0, a, z1); deck(c, z0, x1, z1); deck(a, z0, c, b); deck(a, d, c, z1);
        P.nel(pohi, [a, -1, d - 3], [c, -1, d - 3], [c, -1, b], [a, -1, b], [[0, 14], [15, 14], [15, 0], [0, 0]]);
        P.sein(pohi, a, b, c, b, -1, 0, 1, 1); P.sein(pohi, c, d, a, d, -1, 0, 1, 1); P.sein(pohi, a, d, a, b, -1, 0, 1, 1); P.sein(pohi, c, b, c, d, -1, 0, 1, 1);
        for (let i = 0; i < 6; i++) { const z = d - 3 + i * .5, y = -1 + (i + 1) / 6; P.kast(0xe4eef0, -4, -1, z, 1, y - .02, z + .5); }
        K.pind(a, b, c, d - 3, -1); K.pind(a, d - 3, c, d, (x, z) => x > -4 && x < 1 ? -1 + (z - (d - 3)) / 3 : -1);
        for (const [u, v, w, q] of [[a, b - .2, c, b], [a - .2, b, a, d], [c, b, c + .2, d], [a, d, -4, d + .2], [1, d, c, d + .2]]) { P.kast(0xb07c48, u, 0, v, w, .14, q); K.takista(u, -1, v, w, .8, q); }
        K.takista(-4.2, -1, d - 3, -4, .8, d); K.takista(1, -1, d - 3, 1.2, .8, d);
        IDA.vesi(K, a, b, c, d, -.22);
        for (const x of [-5.5, -1.5, 2.5]) for (let i = 0; i < 17; i++) P.kast(i % 3 ? 0xffffff : 0x1f4a62, x - .07, -.24, b + .5 + i * .72, x + .07, -.14, b + .9 + i * .72);
        IDA.uks(K, P, 0, z1 - .02, PI, 0x2f8fb8, 2.4); K.uks(0, z1, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.4 });
        IDA.silt(K, 'ÄRA HÜPPA VANAEMA PEALE', 6, 3.6, z1 - .04, PI, 6.5, .7, { bg: '#fff', fg: '#c02a20' });
        P.kast(0xf2f1ec, 6.1, 0, -29, 7.3, .55, -28); P.kast(0x1f4a62, 6.05, .55, -29.05, 7.35, .65, -27.95); K.takista(6.05, 0, -29, 7.35, .65, -28);
        K.tegu({ id: 'pomm', x: 8, z: -28.5, r: 1.3, label: 'Hüppa pommi', fn: () => { const g = G(); IDA.liug(K, [[6.6, .7, -28.5], [3, 1.9, -28.5], [1, -.9, -28.5]], 1.6, [2, -21, PI, -1], () => { g.fx?.('splash'); const q = g.koht(K, 1, -28.5, 0, -.1); g.puff?.(g.V(q.x, q.y, q.z), 34, 0xd6f4ff, { sp: 3, up: 2.6, life: .9 }); g.say(memm, K.pick(['MU SOENG', 'ma just kuivasin', 'kuue punkti hüpe']), 2.4); if (!o.pomm) { o.pomm = 1; g.add(80, 'tegid pommi'); } }); } });
        P.toru(0xb07c48, 10.5, 0, -22, 2.2, 2.2, .65, 16); P.toru(0x6fd0dc, 10.5, .65, -22, 1.9, 1.9, .02, 16); K.ring(10.5, -22, 2.25, -1, 1.5);
        const q = [];
        K.tick(dt => { if ((q.t = (q.t || 0) - dt) > 0) return; q.t = .5; const g = G(), p = g.koht(K, 10.5 + (K.rnd() - .5) * 2.4, -22 + (K.rnd() - .5) * 2.4, 0, .75); g.puff?.(g.V(p.x, p.y, p.z), 3, 0xffffff, { sp: .2, up: .5, s: .07, life: .8 }); });
        K.tegu({ id: 'mull', x: 10.5, z: -18.9, r: 1.5, label: 'Mine mullivanni', fn: () => { const g = G(); IDA.hoia(K, { x: 10.5, z: -21.3, y: .15, a: 0, out: [10.5, -18.8, PI, 0], sek: 7, kalle: .65, kaugus: 4.2, pose: (m, t) => { g.sitLow?.(m, t); m.armL?.rotation.set(0, 0, 1.4); m.armR?.rotation.set(0, 0, -1.4); }, lopp: () => { g.say(g.P, K.pick(['mullid läksid püksi', 'nahk on rosin', 'siit ma ei tõuse']), 2.4); if (g.S) g.S.stress = Math.max(0, (g.S.stress || 0) - 25); if (!o.mull) { o.mull = 1; g.add(60, 'mullitasid'); } } }); g.fx?.('splash'); } });
        const memm = IDA.ujuja(K, { x: -6, z: -25, y: -1, a: H, pose: 'tantsib', naine: 1, varv: 0xd0406f, age: 74, hair: 0xd8d4cc, nimi: 'memm Zoja', jutt: ['vesi on täpselt paras, ma kurdan niisama', 'ujun pea püsti, soeng on kallis', 'eile oli soojem'] });
        IDA.ujuja(K, { x: 3, z: -33, y: -1, a: -H, pose: 'seisab', varv: 0x2a5ab0, age: 45, belly: 1.2, nimi: 'ujuja Pavel', jutt: ['kakssada meetrit ja õlu', 'ma ei seisa, ma puhkan', 'siin sügavam ei lähe'] });
        IDA.ujuja(K, { x: 13, z: -34, a: -H, pose: 'seisab', varv: 0xd0402f, age: 29, naine: 0, nimi: 'vetelpäästja Maks', jutt: ['joosta ei tohi', 'vile on päris, ära proovi', 'uppujaid täna null, hea päev'] });
        for (const z of [-39, -35, -31]) { K.asi('ida_lamamistool', -12.8, z, H, { col: 0x1f4a62 }); K.iste(-12.6, z, H, { h: .4 }); }
        for (const [x, z] of [[13.6, -40.5], [-13.6, -15]]) K.asi('lill', x, z, 0);
        IDA.valvur(K); P.lopp(); K.valgus(0, 5, -28, 0xfff0d4, 11, 30); K.valgus(10.5, 2, -22, 0xbfeee0, 4, 8);
      } },
      keegel: { h: 3.6, valgus: { taevas: 0xffe0c0, maa: 0x5a3a50 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o, T = K.T;
        const x0 = -22, x1 = -10, z0 = -22, z1 = 0;
        IDA.tuba(K, P, x0, z0, x1, z1, 3.6, K.mat(0x3a2a4a), K.mat(0x4a4048), K.mat(0x241c30));
        IDA.uks(K, P, x1 - .02, -6, -H, 0xc85a1a); K.uks(x1, -6, -H, { to: 'fuajee', label: 'Mine fuajeesse' });
        const rajad = [-19.5, -16.5, -13.5];
        for (const x of rajad) { P.nel(0xd8a866, [x - .6, .012, -8], [x + .6, .012, -8], [x + .6, .012, -20.5], [x - .6, .012, -20.5]); for (const s of [-1, 1]) P.kast(0x1a1420, x + s * .62 - .12, 0, -20.5, x + s * .62 + .12, .05, -8); P.kast(0x1a1420, x - .9, .9, -22, x + .9, 3.6, -20.9); P.kast(K.mat(0xff8ad0, { emissive: 0xb02a80 }), x - .8, 1.55, -20.9, x + .8, 1.68, -20.85); K.takista(x - .8, 0, -22, x + .8, 1, -9); }
        IDA.silt(K, 'POMBEI BOWLING', -16.5, 2.5, -20.84, 0, 6, .7, { bg: '#1a1420', fg: '#ff8ad0' });
        const keegel = new T.CylinderGeometry(.06, .09, .38, 8), kv = K.mat(0xf4f2ea);
        const pinid = [[0, 0], [-.14, -.25], [.14, -.25], [-.28, -.5], [0, -.5], [.28, -.5]].map(([dx, dz]) => { const m = K.lahti(K.mesh(keegel, kv, -16.5 + dx, .2, -19.2 + dz)); m.userData.x = -16.5 + dx; return m; });
        for (const x of [-19.5, -13.5]) for (const [dx, dz] of [[0, 0], [-.14, -.25], [.14, -.25], [-.28, -.5], [0, -.5], [.28, -.5]]) P.toru(0xf4f2ea, x + dx, 0, -19.2 + dz, .09, .05, .38, 6);
        const pall = K.lahti(K.mesh(K.sph(.16, 12, 9), K.mat(0x2a5ab0), -16.5, .17, -8.2));
        let veer = 0, maha = [], pusti = 0;
        const viimane = K.inimene({ x: -11.6, z: -8.6, a: -2.4, nimi: 'bowlingu Vitja', pose: 'seisab', jutt: ['kingad on 44, kõigil', 'pall ei ole õlu, ära sülita peale', 'rekord on 300, sinul mitte'], look: { top: 0xc85a1a, hair: 0x2a1c14, age: 35 } });
        K.tegu({ id: 'viska', x: -16.5, z: -7, r: 1.6, label: 'Veereta palli', on: () => !veer && !pusti, fn: () => { veer = .001; maha = pinid.filter(() => K.rnd() < .65); if (K.rnd() < .2) maha = [...pinid]; if (K.rnd() < .12) maha = []; G().fx?.('hit'); } });
        K.tick(dt => { const g = G(); if (veer) { veer += dt; const k = Math.min(1, veer / 1.8); pall.position.set(-16.5 + (maha.length ? Math.sin(k * 3) * .12 : k * k * .75), .17, -8.2 - k * 11.2); pall.rotation.x -= dt * 14; if (k >= 1) { veer = 0; pusti = 3; maha.forEach((m, i) => { m.rotation.z = (i % 2 ? 1 : -1) * 1.4; m.position.y = .08; }); if (maha.length) g.fx?.('clank'); const n = maha.length; g.say(viimane, n == 6 ? 'STRIKE, ma ei usu' : n ? n + ' maha, ülejäänud naeravad' : 'renni, nagu alati', 2.4); o.parim = Math.max(o.parim || 0, n); if (n) g.add(n * 10, 'veeretasid keeglid'); } } else if (pusti && (pusti -= dt) <= 0) { pusti = 0; pall.position.set(-16.5, .17, -8.2); for (const m of pinid) { m.rotation.z = 0; m.position.y = .2; } } });
        K.asi('jukebox', -21.4, -2, H); K.asi('baarilett', -13.5, -2.2, 0, { w: 2.6 });
        const baar = K.inimene({ x: -13.5, z: -1.2, a: PI, nimi: 'baaridaam Nelli', pose: 'seisab', jutt: ['õlu on külm, rada soe', 'vee all on parem akustika', 'jootraha läheb kassile'], look: { woman: true, top: 0x6a2a8a, hair: 0x8a2a2a, age: 31 } });
        K.tegu({ id: 'olu', x: -13.5, z: -3.6, r: 1.4, label: 'Osta õlu, 3 €', fn: () => { const g = G(); if (!g.maksa?.(3)) return g.say(baar, 'võlgu ei kalla', 2.2); g.take?.('beer'); g.say(baar, 'ära rajale vala', 2.2); } });
        for (const x of [-20, -18]) { K.asi('pink', x, -5, PI); K.iste(x, -5.05, PI, { h: .45 }); }
        K.tegu({ id: 'jukebox', x: -20.3, z: -2, r: 1.3, label: 'Pane lugu peale', fn: () => { const g = G(); g.say(g.P, K.pick(['kolm korda sama lugu järjest', 'see oli mu pulmalugu, kellegi teise oma', 'nupp 14, alati 14']), 2.4); } });
        IDA.valvur(K); P.lopp(); K.valgus(-16.5, 2.8, -18, 0xff8ad0, 7, 12); K.valgus(-16, 3, -5, 0xffdcae, 8, 16);
      } }
    }, tapp: []
  });
}
