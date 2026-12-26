// Mooste mõis: the 1909 manor house with its slate roofs and many chimneys (a school now), the brick distillery with the tall chimney and the kitchen restaurant, and a fieldstone workshop. Frame: the yard between them, +z south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe6e0cc, TU = 0x4a3524, PU = 0x8a6440, KV = 0x6a645c, SI = 0x4a5058, RAUD = 0x26282a, KLA = 0x2c3c48, KR = 0xe4d8b8, PN = 0x8a3426, VASK = 0xb8703a;
  const Pliiats = K => {
    const W = K.G?.W, M = c => typeof c == 'number' ? K.mat(c) : c;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const tex = (mw, mh, draw) => { const m = K.tex(128, 128, draw); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(1 / mw, 1 / mh); m.map.needsUpdate = true; return m; };
    const tellis = () => tex(2, 2, g => { g.fillStyle = '#b8a894'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 16; j++) for (let i = -1; i < 4; i++) { g.fillStyle = ['#9c3e2c', '#8a3426', '#a84a32', '#923a2a'][(i * 7 + j * 3 + 28) % 4]; g.fillRect(i * 32 + (j % 2) * 16, j * 8, 30, 6.6); } });
    const kivi = () => tex(2.4, 2.4, g => { g.fillStyle = '#c0b8a8'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 6; j++) for (let i = -1; i < 4; i++) { g.fillStyle = ['#77726a', '#8a8070', '#6c6a66', '#8c7a6c'][(i * 3 + j + 4) % 4]; g.beginPath(); g.ellipse(i * 34 + (j % 2) * 17 + 16, j * 21.3 + 11, 16, 9.5, 0, 0, 7); g.fill(); } });
    const laud = () => tex(1.6, 1.6, g => { g.fillStyle = '#a87a48'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 10; i++) { g.fillStyle = i % 3 ? '#987040' : '#b88a54'; g.fillRect(i * 12.8, 0, 11, 128); g.fillStyle = '#4a3018'; g.fillRect(i * 12.8 + 11, 0, 1.8, 128); } });
    const kast = (m, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(m), s);
    const geo = (m, p) => { const u = []; for (let i = 0; i < p.length; i += 3) u.push(p[i] + p[i + 2], p[i + 1]); const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); q.computeVertexNormals(); return K.mesh(q, typeof m == 'number' ? K.mat(m, { side: 2 }) : m, 0, 0, 0); };
    const aken = (x, z, a, y, w = 1, h = 1.4, r = VA) => { const s = Math.sin(a), c = Math.cos(a), t = (d, m, ww, hh, yy, dd) => K.kastR(x + s * d, z + c * d, a, ww / 2, dd, yy, yy + hh, M(m), false); t(.03, r, w, h, y, .03); t(.05, KLA, w - .18, h - .18, y + .09, .025); t(.07, r, .06, h - .1, y + .05, .015); t(.07, r, w - .1, .06, y + h * .62, .015); };
    return { maa, tex, tellis, kivi, laud, kast, geo, aken, M };
  };

  Koht({
    id: 'mooste_mois', nimi: 'Mooste mõis', x: 145745, z: 136800, a: 46 * PI / 180, r: 130, kaugus: 550, etak: [500959, 466833, 435277], takso: [145808.9, 136914.2, 2.3],
    valis(K) {
      const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, geo, aken, M } = P, tellis = P.tellis(), kivi = P.kivi();
      const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
      const katus = (x0, z0, x1, z1, y0, y1, k, ots = SI) => { const pikk = x1 - x0 > z1 - z0, x = (x0 + x1) / 2, z = (z0 + z1) / 2, A = pikk ? [x0 + k, y1, z] : [x, y1, z0 + k], B = pikk ? [x1 - k, y1, z] : [x, y1, z1 - k], a = [x0, y0, z0], b = [x1, y0, z0], c = [x1, y0, z1], d = [x0, y0, z1];
        if (pikk) { geo(SI, [...a, ...b, ...B, ...a, ...B, ...A, ...d, ...c, ...B, ...d, ...B, ...A]); geo(k ? SI : ots, [...a, ...d, ...A, ...b, ...c, ...B]); } else { geo(SI, [...a, ...d, ...B, ...a, ...B, ...A, ...b, ...c, ...B, ...b, ...B, ...A]); geo(k ? SI : ots, [...a, ...b, ...A, ...d, ...c, ...B]); } };
      const korsten = (x, z, y0, y1) => { kast(tellis, x - .4, y0, z - .4, x + .4, y1, z + .4); kast(RAUD, x - .5, y1, z - .5, x + .5, y1 + .18, z + .5); };
      {
        const h = maa(-28, 98), W = (x0, z0, x1, z1, eaves, ridge, k) => { kast(kivi, x0 - .15, h - 3, z0 - .15, x1 + .15, h + 1.6, z1 + .15, true); kast(M(KR), x0, h + 1.6, z0, x1, h + eaves, z1, true); kast(M(PN), x0 - .25, h + eaves, z0 - .25, x1 + .25, h + eaves + .3, z1 + .25); katus(x0 - .4, z0 - .4, x1 + .4, z1 + .4, h + eaves + .3, h + ridge, k, M(KR)); };
        W(-37.2, 76.5, -17.2, 89.5, 8.6, 14.5, 4); W(-37, 101.5, -17.2, 110.5, 8.6, 13.5, 0); W(-30, 110.5, -22, 119, 7, 10.5, 0); W(-34.4, 89.5, -21, 101.5, 5.2, 9, 0);
        const rida = (x, z, a, y) => { kast(tellis, x - .03, h + y - .12, z - .03, x + .03, h + y, z + .03); const s = Math.sin(a), c = Math.cos(a); K.kastR(x + s * .02, z + c * .02, a, .78, .02, h + y - .15, h + y + 2.05, tellis, false); aken(x + s * .03, z + c * .03, a, h + y, 1.2, 1.9); };
        for (const y of [2.3, 5.6]) { for (const z of [79, 82.5, 86]) rida(-37.2, z, -H2, y); for (const z of [103.5, 108]) rida(-37, z, -H2, y); for (const z of [79, 83, 87, 104, 108]) rida(-17.2, z, H2, y); for (const x of [-33, -27, -21]) rida(x, 76.5, PI, y); for (const x of [-34, -20]) rida(x, 110.5, 0, y); for (const x of [-28, -24]) rida(x, 119, 0, y); }
        for (const z of [92.5, 98.5]) { rida(-34.4, z, -H2, 2.3); rida(-21, z, H2, 2.3); }
        for (const [x, z, a] of [[-35.4, 80, -H2], [-35.4, 86, -H2], [-35, 106, -H2], [-19, 83, H2], [-19, 106, H2]]) { kast(M(KR), x - .7, h + 9.2, z - .7, x + .7, h + 10.9, z + .7); katus(x - .9, z - .9, x + .9, z + .9, h + 10.9, h + 11.8, 0, M(KR)); aken(x + Math.sin(a) * .7, z, a, h + 9.5, .8, 1.1); }
        for (const [x, z, y] of [[-30, 80, 14], [-24, 84, 14.2], [-30, 86.5, 14.2], [-31, 106, 13.6], [-23, 106, 13.6], [-27, 95.5, 8.8], [-26, 116, 10.3]]) korsten(x, z, h + y - 2, h + y + 1.2);
        const y = maa(-41, 94); K.pind(-37.8, 91.5, -34.4, 97.5, h + .45); kast(KV, -37.8, y - 1, 91.5, -34.4, h + .45, 97.5); K.pind(-38.6, 92, -37.8, 97, (h + .45 + y) / 2); kast(KV, -38.6, y - 1, 92, -37.8, (h + .45 + y) / 2, 97);
        for (const z of [91.8, 97.2]) { kast(VA, -37.6, h + .45, z - .18, -37.24, h + 3.7, z + .18, true); }
        kast(M(PN), -38, h + 3.7, 91.2, -34.4, h + 4, 97.8); katus(-38.2, 91, -34.4, 98, h + 4, h + 5.6, 0, M(KR));
        kast(VA, -34.52, h + .45, 93.3, -34.4, h + 3.3, 95.7); kast(0x5a2a1c, -34.6, h + .45, 93.5, -34.5, h + 3.1, 95.5); kast(TU, -34.63, h + .45, 94.47, -34.6, h + 3.1, 94.53);
        const s = K.silt('MOOSTE MÕISAKOOL', 3.4, .45, { bg: '#f0e8d0', fg: '#4a1c14' }); s.position.set(-38.02, h + 3.85, 94.5); s.rotation.y = -H2;
        const d = K.inimene({ x: -36.4, z: 96.2, y: h + .45, a: -H2, nimi: 'majahoidja Tiiu', jutt: ['koolis käivad lapsed, mitte teie', 'mõis on 1909, katus kiltkivi', 'seitse korstent, ma loen igal hommikul', 'restoran on viinavabrikus, korstna all', 'jalad pühi puhtaks, isegi õues'], look: { top: 0x4a6a5a, hair: 0x9a8a7a, age: 62, female: 1 } });
        K.tegu({ id: 'uks', x: -35.6, z: 94.5, y: h + .45, r: 1.5, label: 'Koputa koolimaja uksele', fn: () => { const g = G(); g.fx?.('click'); g.say(g.P, 'kop kop', 1.2); g.hiljem?.(1.3, () => g.say(d, K.pick(['tund käib. mine ära', 'sind koolis juba oli, ei aidanud', 'vahetunnini kakskümmend aastat']), 2.6)); kord('uks', 30, 'koputasid mõisakooli uksele'); } });
      }
      {
        const h = maa(-37, -23), mad = Math.min(0, maa(-54, -40) - h) - 2, W = (x0, z0, x1, z1, eaves, ridge) => { kast(kivi, x0 - .1, h + mad, z0 - .1, x1 + .1, h + 1, z1 + .1, true); kast(tellis, x0, h + 1, z0, x1, h + eaves, z1, true); kast(M(0xc06040), x0 - .2, h + eaves - .4, z0 - .2, x1 + .2, h + eaves, z1 + .2); katus(x0 - .4, z0 - .4, x1 + .4, z1 + .4, h + eaves, h + ridge, 0, tellis); };
        W(-55, -40, -44, -25, 10.4, 13.6); W(-44, -39, -21, -26, 7, 10.6);
        for (const y of [1.6, 4.4]) for (let x = -41.5; x <= -23; x += 3.4) { if (y < 2 && Math.abs(x + 37.5) < 2.4) continue; aken(x, -26, 0, h + y, 1.1, 1.7); aken(x, -39, PI, h + y, 1.1, 1.7); }
        for (const y of [1.6, 4.6, 7.6]) for (const x of [-52.5, -49.5, -46.5]) { aken(x, -25, 0, h + y, 1.1, 1.7); aken(x, -40, PI, h + y, 1.1, 1.7); }
        for (const z of [-35.5, -29.5]) { aken(-21, z, H2, h + 2, 1.1, 1.7); aken(-55, z, -H2, h + 2, 1.1, 1.7); aken(-55, z, -H2, h + 6, 1.1, 1.7); }
        const kx = -57.5, kz = -34.2, ky = maa(kx, kz), toru = (r0, r1, y0, y1, m) => { const g = new T.CylinderGeometry(r1, r0, y1 - y0, 10); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 8, u.getY(i) * (y1 - y0)); K.mesh(g, m, kx, (y0 + y1) / 2, kz); };
        toru(1.5, 1.5, ky - 1, ky + 3, kivi); toru(1.25, .75, ky + 3, ky + 24, tellis); toru(.95, .95, ky + 24, ky + 24.8, M(PN)); K.ring(kx, kz, 1.55, ky - 1, ky + 20);
        const suits = [0, 1, 2].map(() => { const m = new T.Mesh(new T.SphereGeometry(.7, 7, 5), K.mat(0xc8c4c0)); K.g.add(m); K.lahti(m); return m; });
        K.tick((dt, t) => suits.forEach((m, i) => { const q = (t * .12 + i / 3) % 1; m.position.set(kx + q * 3, ky + 25.5 + q * 4, kz); m.scale.setScalar(.5 + q * 1.3); }));
        kast(VA, -38.6, h, -26.05, -36.4, h + 2.75, -25.9); kast(0x3a4a3a, -38.4, h, -25.95, -36.6, h + 2.55, -25.86); kast(TU, -37.53, h, -25.88, -37.47, h + 2.55, -25.82);
        K.pind(-39.2, -26, -35.8, -23.6, h + .04); kast(KV, -39.2, h - 1.5, -26, -35.8, h + .04, -23.6);
        K.uks(-37.5, -25.85, 0, { to: 'restoran', label: 'Astu restorani', w: 1.8, y: h });
        const s = K.silt('VIINAVABRIKU KÖÖK', 3.6, .5, { bg: '#2a1810', fg: '#f0d8a0' }); s.position.set(-37.5, h + 3.15, -25.88);
        const t = maa(-33, -22); K.asi('laud_baar', -32.5, -22.6, 0, { y: t }); K.asi('pink', -32.5, -23.8, 0, { y: t }); K.iste(-32.5, -23.8, 0, { h: .45, y: t });
        const s2 = K.silt('PÄEVAPRAAD\nküsi kokalt', .9, .6, { bg: '#1c1c1c', fg: '#e8e8e0', font: 'Georgia' }); s2.position.set(-40, h + 1.5, -25.88);
        K.tegu({ id: 'korsten', x: kx + 2.6, z: kz + 1, y: ky, r: 1.8, label: 'Vaata korstnat', fn: () => { const g = G(); g.say(g.P, K.pick(['pikk mis pikk', 'siit tuli viinaaur, pea käib ringi', 'kael jäi kangeks']), 2.4); kord('korsten', 40, 'vaatasid viinavabriku korstent'); } });
      }
      {
        const h = maa(56, -5), x0 = 57, x1 = 65, z0 = -13, z1 = 2;
        kast(kivi, x0, h - 3, z0, x1, h + 3.6, z1, true); katus(x0 - .5, z0 - .5, x1 + .5, z1 + .5, h + 3.6, h + 6.6, 0, kivi);
        for (const x of [x0, x1]) for (const z of [z0, z1]) kast(tellis, x - .22, h - 1, z - .22, x + .22, h + 3.6, z + .22);
        for (const z of [-11, -8.6, -2.4, 0]) { K.kastR(x0 - .02, z, -H2, .7, .02, h + .9, h + 2.6, tellis, false); aken(x0 - .03, z, -H2, h + 1.05, 1.05, 1.4); aken(x1, z, H2, h + 1.05, 1.05, 1.4); }
        K.kastR(x0 - .02, -5.5, -H2, 1.15, .02, h, h + 2.85, tellis, false); kast(0x5a4028, x0 - .08, h, -6.4, x0 - .03, h + 2.6, -4.6); for (const y of [.5, 2]) kast(RAUD, x0 - .11, h + y, -6.35, x0 - .08, h + y + .08, -4.65);
        K.pind(54.8, -6.8, 57, -4.2, h + .04); kast(KV, 54.8, h - 1.5, -6.8, 57, h + .04, -4.2);
        K.uks(x0 - .1, -5.5, -H2, { to: 'tookoda', label: 'Astu töökotta', w: 1.6, y: h });
        const s = K.silt('TÖÖKOJAD', 2, .45, { bg: '#f0e8d0', fg: '#3a2818' }); s.position.set(x0 - .08, h + 3.15, -5.5); s.rotation.y = -H2;
        for (let z = 4; z < 16; z += 2) { const y = maa(57, z); kast(kivi, 56.6, y - 1, z, 57.4, y + 1.1, z + 2, true); }
        const y = maa(55, 1); K.asi('puuriit', 55.8, .2, H2, { y });
        K.tegu({ id: 'halg', x: 54.6, z: .2, y, r: 1.5, label: 'Lõhu halgu', fn: () => { const g = G(); g.fx?.('click'); g.say(g.P, K.pick(['PRAKS', 'mööda. kand oli lähedal', 'üks halg, kaks kildu, kolm villi']), 2.4); kord('halg', 40, 'lõhkusid mõisa puid'); } });
      }
    },
    sees: {
      restoran: { h: 3.6, valgus: { taevas: 0xffe8c8, maa: 0x6a4a34, jou: .95 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, aken, M } = P, y = maa(-37, -23), sein = P.tellis(), x0 = -45, x1 = -28, z0 = -38.4, z1 = -26.4;
        const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
        kast(P.laud(), x0, y - .2, z0, x1, y, z1); K.pind(x0, z0, x1, z1, y); kast(M(0x5a3c24), x0, y + 3.6, z0, x1, y + 3.7, z1);
        kast(sein, x0 - .2, y, z0, x0, y + 3.6, z1, true); kast(sein, x1, y, z0, x1 + .2, y + 3.6, z1, true); kast(sein, x0, y, z0 - .2, x1, y + 3.6, z0, true); kast(sein, x0, y, z1, x1, y + 3.6, z1 + .2, true);
        for (const x of [-42, -33.5, -30]) aken(x, z1, PI, y + 1, 1.1, 1.7); for (const x of [-42, -30]) aken(x, z0, 0, y + 1, 1.1, 1.7);
        for (const x of [-41, -37, -33, -29.5]) kast(TU, x - .12, y + 3.35, z0, x + .12, y + 3.6, z1);
        kast(TU, -38.4, y, z1 - .07, -36.6, y + 2.5, z1); K.uks(-37.5, z1, PI, { to: null, label: 'Mine õue', w: 1.7, y });
        K.mesh(new T.SphereGeometry(.9, 12, 9).scale(1, .9, 1), M(VASK), -43.4, y + 1.1, -36); K.mesh(new T.CylinderGeometry(.7, .85, .55, 12), M(KV), -43.4, y + .27, -36); K.mesh(new T.ConeGeometry(.5, .8, 10), M(VASK), -43.4, y + 2.2, -36); const toru = K.mesh(new T.CylinderGeometry(.08, .08, 2, 6), M(VASK), -43.4, y + 2.5, -35); toru.rotation.x = H2; K.mesh(new T.CylinderGeometry(.45, .45, 1.2, 10), M(VASK), -43.4, y + .6, -33.8); K.ring(-43.4, -36, .95, y, y + 2.6); K.ring(-43.4, -33.8, .5, y, y + 1.3);
        K.asi('baarilett', -36, -36.2, 0, { y, w: 4 }); K.asi('pudeliriiul', -36, -38.1, 0, { y, w: 3.6 }); K.asi('pliit', -31.2, -37.8, 0, { y }); K.asi('kylmik', -29.8, -37.8, 0, { y });
        const lauad = [[-41.5, -30], [-33, -29.6], [-30, -32.8]];
        for (const [x, z] of lauad) { K.asi('laud_ymar', x, z, 0, { y }); for (const d of [-1, 1]) { K.asi('tool', x + d * .95, z, -d * H2, { y }); } K.mesh(new T.CylinderGeometry(.14, .12, .02, 10), M(VA), x + .2, y + .78, z); K.mesh(new T.CylinderGeometry(.03, .03, .18, 6), M(0xf0e0a0), x - .15, y + .86, z); K.iste(x - .95, z, H2, { h: .45, y }); }
        const kokk = K.inimene({ x: -32, z: -36.4, y, a: .3, nimi: 'kokk Mart', jutt: ['kõik kohalik. isegi mure', 'viina enam ei tehta, lõhn jäi', 'rukkileib on tasuta, järjekord mitte', 'siga oli naabri oma, naaber on rahul', 'soola küsid, saad näkku. naljaga'], look: { top: 0xf0ece0, hair: 0x5a3a2a, age: 41 } });
        K.inimene({ x: -30, z: -33.75, y, a: 0, pose: 'istub', nimi: 'sööja Aivar', jutt: ['kolmas praad. uurin asja', 'siin keedeti viina, nüüd kartulit', 'ma olen restoranikriitik. enda arust'], look: { top: 0x6a4a3a, hair: 0x8a8a8a, age: 54 } });
        const soogid = [['Söö päevapraadi (6 €)', 6, 'liha kukkus ise ära', 90, 'sõid viinavabriku päevaprae', -34.4], ['Söö kamavahtu (3 €)', 3, 'mõisnik oleks nutnud', 50, 'sõid kamavahtu', -36.2], ['Joo rukkipits (2 €)', 2, 'ahh. ajalugu põletab', 40, 'maitsesid mõisa pitsi', -38]];
        soogid.forEach(([label, hind, utle, p, tegi, x], i) => K.tegu({ id: 'sook' + i, x, z: -35.2, y, r: 1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(kokk, 'raha enne, lusikas pärast', 2.4); g.fx?.('gulp'); if (i == 2 && g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(g.P, utle, 2.4); kord('sook' + i, p, tegi); } }));
        K.tegu({ id: 'katel', x: -41.8, z: -35.2, y, r: 1.3, label: 'Koputa vaskkatelt', fn: () => { const g = G(); g.fx?.('click'); g.say(g.P, K.pick(['KÕMM. tühi', 'nuusutasin, viimane tilk 1940', 'näen ennast, laiem kui enne']), 2.4); kord('katel', 30, 'koputasid viinakatelt'); } });
        K.valgus(-41, y + 3, -33, 0xffd8a0, 9, 13); K.valgus(-33, y + 3, -32, 0xffd8a0, 9, 13); K.valgus(-36, y + 2.8, -36.5, 0xffc880, 5, 8);
      } },
      tookoda: { h: 3.2, valgus: { taevas: 0xf4ecd8, maa: 0x6a5a48, jou: .95 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, aken, M } = P, y = maa(56, -5), sein = P.kivi(), x0 = 57.3, x1 = 64.7, z0 = -12.7, z1 = 1.7;
        const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
        kast(M(0x7a6248), x0, y - .2, z0, x1, y, z1); K.pind(x0, z0, x1, z1, y); kast(M(TU), x0, y + 3.2, z0, x1, y + 3.3, z1);
        kast(sein, x0 - .2, y, z0, x0, y + 3.2, z1, true); kast(sein, x1, y, z0, x1 + .2, y + 3.2, z1, true); kast(sein, x0, y, z0 - .2, x1, y + 3.2, z0, true); kast(sein, x0, y, z1, x1, y + 3.2, z1 + .2, true);
        for (const z of [-10, -2.5]) { aken(x0, z, H2, y + 1, 1, 1.4); aken(x1, z, -H2, y + 1, 1, 1.4); }
        kast(TU, x0, y, -6.4, x0 + .07, y + 2.4, -4.6); K.uks(x0, -5.5, H2, { to: null, label: 'Mine õue', w: 1.6, y });
        K.asi('tookoda_pink', 64.2, -9.5, -H2, { y }); K.asi('tooriistakapp', 64.3, -7.4, -H2, { y }); K.asi('redel', 64.4, -1.8, -H2, { y }); K.asi('tynn', 58, .9, 0, { y }); K.asi('puuriit', 61, -12.3, 0, { y });
        K.asi('pink', 58, -10.4, H2, { y }); K.iste(58, -10.4, H2, { h: .45, y });
        K.mesh(new T.CylinderGeometry(.22, .3, .65, 8), M(TU), 63, y + .32, 0); const ratas = new T.Group(); ratas.add(new T.Mesh(new T.CylinderGeometry(.34, .34, .06, 14), K.mat(PU))); const savi = new T.Mesh(new T.CylinderGeometry(.09, .16, .3, 9), K.mat(0xb06a44)); savi.position.y = .18; ratas.add(savi); const nupp = new T.Mesh(new T.BoxGeometry(.08, .06, .08), K.mat(0xb06a44)); nupp.position.set(.11, .2, 0); ratas.add(nupp); ratas.position.set(63, y + .68, 0); K.g.add(ratas); K.lahti(ratas); K.ring(63, 0, .36, y, y + 1);
        let poorab = 0, kyps = 0; K.tick(dt => { poorab = Math.max(0, poorab - dt); if (poorab) ratas.rotation.y += dt * 9; });
        for (let i = 0; i < 5; i++) K.mesh(new T.CylinderGeometry(.1 + (i % 2) * .04, .08, .2 + (i % 3) * .08, 8), M(0xa85a38), 64.4, y + 1.6, .9 - i * .45); kast(PU, 64.2, y + 1.4, -1.2, 64.7, y + 1.46, 1.2);
        kast(PU, 60.3, y, -.5, 60.9, y + .55, .1, true); kast(RAUD, 60.2, y + .55, -.4, 61, y + .8, 0); K.mesh(new T.ConeGeometry(.12, .4, 6).rotateZ(-H2), M(RAUD), 61.2, y + .72, -.2);
        const m = K.inimene({ x: 62.6, z: -9.4, y, a: H2, pose: 'tootab', nimi: 'meister Kalju', jutt: ['höövel ei valeta, sina küll', 'mõõda üheksa korda, lõika ikka viltu', 'kaks ja pool sõrme jäi terveks. nalja teen', 'savi on kannatlik, ma mitte'], look: { top: 0x6a5a3a, hair: 0xc0b8b0, glasses: 1, age: 63 } });
        K.tegu({ id: 'savi', x: 62.2, z: .2, y, r: 1.3, label: 'Voola potti', fn: () => { const g = G(); poorab = 3.5; g.say(g.P, K.pick(['see pidi kauss olema', 'sai vaas. kui nii nimetada', 'savi lendas seina']), 2.4); kord('savi', 60, 'voolisid savist midagi'); } });
        K.tegu({ id: 'alasi', x: 59.6, z: -.3, y, r: 1.2, label: 'Löö alasile', fn: () => { const g = G(); g.fx?.('click'); g.say(g.P, K.pick(['PLÄNN', 'pöial sai ka', 'hobuseraud tuli kandiline']), 2.4); kord('alasi', 40, 'tagusid sepatööd'); } });
        K.tegu({ id: 'hoovel', x: 63, z: -9.9, y, r: 1.2, label: 'Höövelda lauda', fn: () => { const g = G(); g.fx?.('click'); kyps++; g.say(g.P, kyps > 2 ? 'laud sai otsa' : 'laast tuleb nagu juust', 2.4); g.hiljem?.(1.5, () => g.say(m, kyps > 2 ? 'see oli mu viimane tamm' : 'päripuud, mitte vastu', 2.4)); kord('hoovel', 50, 'hööveldasid mõisa töökojas'); } });
        K.valgus(61, y + 2.8, -9, 0xffe6bc, 8, 11); K.valgus(61, y + 2.8, -1, 0xffe6bc, 8, 11);
      } }
    }, tapp: []
  });
}
