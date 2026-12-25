// Kärdla harbour and beach park: a pontoon with yachts off the quay, and by the shore south of it a swing, a grill and a bathing hut. Frame: +x to the sea, +z along the quay to the south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xeef0f2, TUME = 0x22343f, PUIT = 0x9a7048, HALL = 0x7c8288, PUNANE = 0xc23a30, SININE = 0x1f4f8a;
  Koht({
    id: 'kardla_sadam', nimi: 'Kärdla sadam ja rannapark', x: -113678, z: 46285, a: .263, r: 110, kaugus: 450, etak: [], jata: true, takso: [-113715, 46366, -2.3], tapp: [],
    valis(K) {
      const A = LaasKardla(K), { B, toru, silt, ytle, korra, maa, osta, nelik } = A, G = () => K.G, v = -K.raam.y, d = v + .6;
      // gangway and pontoon
      const yk = maa(19, -70), ramp = x => yk + (d - yk) * Math.max(0, Math.min(1, (x - 19) / 4));
      K.pind(19, -71.2, 23.2, -68.8, x => ramp(x)); K.pind(23, -92, 25.6, -48, d);
      for (let i = 0; i < 8; i++) { const x = 19 + i * .5, y = ramp(x + .25); B(x, y - .14, -71.2, x + .5, y + .02, -68.8, i % 2 ? PUIT : 0x8a6440); for (const z of [-71.3, -68.8]) { B(x, y, z, x + .08, y + 1, z + .08, VALGE); K.takista(x, v - 2, z, x + .5, y + 1.2, z + .1); } }
      for (let z = -92; z < -48; z += 1) B(23, d - .2, z, 25.6, d, z + .96, z & 1 ? PUIT : 0x8a6440);
      for (const [a, b] of [[-92, -71.2], [-68.8, -48]]) { B(23, d + .9, a, 23.08, d + .96, b, VALGE); for (let z = a; z <= b; z += 2) B(23, d, z - .04, 23.08, d + .9, z + .04, VALGE); K.takista(22.9, v - 2, a, 23.1, d + 1.2, b); }
      K.takista(25.5, v - 2, -92, 25.75, d + 1.2, -48); K.takista(23, v - 2, -92.2, 25.6, d + 1.2, -91.9); K.takista(23, v - 2, -48.1, 25.6, d + 1.2, -47.8);
      for (let z = -90; z <= -50; z += 8) toru(25.5, v - 1, z, .14, .14, 2.1, 0x2a2c30);
      // the yachts, sterns to the pontoon
      [[-87, VALGE, SININE, 'TUULE TÜTAR'], [-79, SININE, VALGE, 'PAKS HÜLJES'], [-70, VALGE, PUNANE, 'OLGU PEALE'], [-61, PUNANE, VALGE, 'HILJEM'], [-53, VALGE, TUME, 'EI KIIRUSTA']].forEach(([z, c, c2, nimi]) => {
        B(26, v - .3, z - 1.35, 32, v + .85, z + 1.35, c); nelik([[32, v + .85, z - 1.35], [35, v + .9, z], [32, v + .85, z + 1.35]], c); for (const s of [-1.35, 1.35]) nelik([[32, v - .2, z + s], [35, v + .9, z], [32, v + .85, z + s]], c);
        B(26, v + .6, z - 1.37, 32, v + .72, z + 1.37, c2); B(28, v + .85, z - .85, 31, v + 1.4, z + .85, VALGE); B(28.3, v + 1.05, z - .87, 30.7, v + 1.25, z + .87, TUME);
        toru(30, v + 1.4, z, .07, .05, 9, 0xc8ccd0, 6); B(27, v + 2.3, z - .05, 30, v + 2.38, z + .05, 0xc8ccd0); B(27.2, v + 2.38, z - .14, 29.8, v + 2.65, z + .14, c2); silt(nimi, 2.4, .32, 25.95, v + .35, z, -H2, { bg: '#eef0f2', fg: '#1f3f7a' }); });
      const kapt = K.inimene({ x: 24.3, z: -62, y: d, a: -H2, nimi: 'kapten Heino', jutt: ['mootor on katki, puri terve', 'tuult pole, homme on', 'Stockholmi v. milleks', 'minu jaht on maksmata, aga minu'], look: { top: 0x1f3f7a, hat: 1, beard: 1, age: 66 } });
      K.tegu({ id: 'jaht', x: 24.4, z: -79, y: d, r: 1.5, label: 'Vaata jahte', fn: () => { ytle('jaht', ['see maksab rohkem kui meie opel. kõik maksab', 'PAKS HÜLJES, Kerbi nimeline', 'keegi norskab kajutis', 'lähme kruiisile. kes sõuab']); korra('jaht', 30, 'käisid Kärdla jahisadamas'); } });
      K.tegu({ id: 'kajakas', x: 24.4, z: -52, y: d, r: 1.5, label: 'Sööda kajakat', fn: () => { G().fx('pick'); ytle('kajakas', ['võttis saia ja näpu', 'kajakas tahab nüüd raha ka', 'tuli kogu suguvõsa']); } });
      // harbour board, lamp posts and benches on the quay
      { const y = maa(14, -64); for (const z of [-65.3, -62.7]) B(13.95, y - .3, z - .06, 14.07, y + 2.4, z + .06, TUME, true); silt('KÄRDLA SADAM\njahid · slipp · suits', 2.8, 1.1, 14.08, y + 2, -64, H2, { bg: '#1f4f8a' }); silt('KÄRDLA SADAM\nära kiirusta', 2.8, 1.1, 13.94, y + 2, -64, -H2, { bg: '#1f4f8a' }); }
      for (const z of [-84, -44]) { const y = maa(17, z); toru(17, y - .2, z, .09, .06, 4, HALL); B(16.8, y + 3.7, z - .2, 17.2, y + 4.1, z + .2, 0xfff0c0); K.ring(17, z, .15, y - 1, y + 3); }
      for (const [x, z] of [[18.3, -78], [18.3, -58]]) { toru(x, maa(x, z) - .1, z, .22, .18, .5, 0x1b1c1e); K.ring(x, z, .25, maa(x, z) - 1, maa(x, z) + .6); }
      // the park: sand by the water, a swing, a grill with its table and a bathing hut
      for (let z = 54; z < 78; z += 2) { nelik([[-11.5, maa(-11.5, z) + .04, z], [-8, maa(-8, z) + .04, z], [-8, maa(-8, z + 2) + .04, z + 2], [-11.5, maa(-11.5, z + 2) + .04, z + 2]], 0xd9c590); }
      { const x = -20, z = 57, y = maa(x, z); for (const s of [-1.3, 1.3]) for (const q of [-1, 1]) { const m = toru(x + s, y - .1, z + q * .45, .08, .08, 2.7, 0x2c6ab0, 6); m.rotation.x = -q * .33; m.position.z = z + q * .42; } B(x - 1.45, y + 2.45, z - .08, x + 1.45, y + 2.6, z + .08, 0x2c6ab0); for (const s of [-1.3, 1.3]) K.takista(x + s - .12, y - 1, z - .8, x + s + .12, y + 2.4, z + .8);
        const g = new T.Group(); for (const s of [-.4, .4]) { const q = new T.Mesh(new T.CylinderGeometry(.02, .02, 1.85, 4), K.mat(TUME)); q.position.set(s, -.92, 0); g.add(q); } const l = new T.Mesh(new T.BoxGeometry(1, .08, .35), K.mat(PUNANE)); l.position.y = -1.85; g.add(l); g.position.set(x, y + 2.45, z); K.g.add(g); K.lahti(g);
        let hoog = 0; K.tick((dt, t) => { hoog = Math.max(0, hoog - dt * .1); g.rotation.x = Math.sin(t * 2.5) * hoog * .8; });
        K.tegu({ id: 'kiik', x, z: z + 1.6, y, r: 1.6, label: 'Lükka kiike', fn: () => { hoog = 1; ytle('kiik', ['kiik käib mere poole ja tagasi', 'Torja palus kõrgemale', 'kriuks. nagu memme põlv']); korra('kiik', 10, 'lükkasid rannapargi kiike'); } }); }
      { const x = -19, z = 68, y = maa(x, z); toru(x, y - .1, z, .1, .1, .8, TUME); toru(x, y + .7, z, .34, .45, .3, 0x1b1c1e, 10); for (let i = 0; i < 4; i++) { const m = toru(x, y + 1, z - .24 + i * .16, .05, .05, .34, 0xa8482c, 6); m.rotation.z = H2; m.position.y = y + 1.04; } K.ring(x, z, .5, y - 1, y + 1.1);
        const vm = K.inimene({ x: x - 1, z, y: maa(x - 1, z), a: H2, pose: 'tootab', nimi: 'grillimees Aivar', jutt: ['pole veel valmis', 'süsi on märg, mees kuiv', 'vorst tuli praamiga', 'sinepit ei ole, on tuul'], look: { top: PUNANE, stache: 1, age: 45 } });
        osta('vorst', x + 1.2, z, 'Osta grillvorst', 3, vm, ['väljast süsi, seest külm', 'rasv tilgub varbale', 'parim vorst saarel. ainus ka'], 20, 'sõid rannas grillvorsti', { y });
        const lx = -23, lz = 66, ly = maa(lx, lz); B(lx - .5, ly + .7, lz - 1.1, lx + .5, ly + .78, lz + 1.1, PUIT); for (const s of [-.85, .85]) B(lx - .06, ly - .1, lz + s - .06, lx + .06, ly + .7, lz + s + .06, TUME); K.takista(lx - .5, ly - 1, lz - 1.1, lx + .5, ly + .8, lz + 1.1);
        for (const s of [-1, 1]) { const bx = lx + s * .9, by = maa(bx, lz); B(bx - .18, by + .4, lz - 1.1, bx + .18, by + .46, lz + 1.1, PUIT); for (const q of [-.8, .8]) B(bx - .06, by - .1, lz + q - .06, bx + .06, by + .4, lz + q + .06, TUME); K.iste(bx, lz, -s * H2, { h: .46, y: by }); K.tegu({ id: 'vaata' + s, x: bx, z: lz, y: by, sc: 1, on: () => !!K.G.P.sc?.iste, r: 1.3, label: 'Vaata merd', fn: () => ytle('meri', ['meri on seal, kus jätsid', 'laine tuli, laine läks', 'vaikus. Kak rikkus ära']) }); } }
      { const x = -15, z = 73, y = maa(x, z); for (let i = 0; i < 6; i++) { const q = z - 1 + i * .34, c = i % 2 ? VALGE : SININE; B(x - .9, y + .35, q, x - .8, y + 2.1, q + .34, c); B(x - .9, y + .35, z + 1 + .04, x - .9 + (i + 1) * .3, y + 2.1, z + 1.12, c); B(x - .9, y + .35, z - 1.12, x - .9 + (i + 1) * .3, y + 2.1, z - 1.04, c); } K.takista(x - .95, y - 1, z - 1.15, x - .75, y + 2.1, z + 1.15); for (const s of [-1.08, 1.08]) K.takista(x - .9, y - 1, z + s - .06, x + .9, y + 2.1, z + s + .06);
        silt('RIIETUS', 1.2, .3, x - .93, y + 1.8, z, -H2, { bg: '#eef0f2', fg: '#1f4f8a' });
        K.tegu({ id: 'kabiin', x: x + .2, z, y, r: 1.2, label: 'Piilu kabiini', fn: () => ytle('kabiin', ['Boge: HEI! võtan sokke!', 'ainult unustatud kalossid', 'liiv, liiv ja üks sukk']) }); }
      for (const [x, z, a] of [[-12.5, 58, .2], [-12.8, 63, -.3]]) { const y = maa(x, z); const m = K.mesh(new T.BoxGeometry(1.9, .04, .9), K.mat(a > 0 ? 0xf0b030 : 0x40a0a8), x, y + .06, z); m.rotation.y = a; }
      K.inimene({ x: -13.5, z: 60.5, y: maa(-13.5, 60.5), a: H2, nimi: 'suvitaja Tiiu', jutt: ['vesi on kakskümmend, kolm kraadi', 'ära mu päikese ette seisa', 'mandrilt v. näha on'], look: { top: 0xf2a0b0, woman: true, hair: 0xd8b060, glasses: 1, age: 50 } });
      K.tegu({ id: 'vesi', x: -9, z: 66, y: maa(-9, 66), r: 1.8, label: 'Katsu vett', fn: () => { ytle('vesi', ['KÜLM', 'soe. Kak ajas sisse', 'maad on põlvini veel sada meetrit']); korra('vesi', 10, 'katsusid Läänemerd'); } });
      { const x = -17, z = 50, y = maa(x, z); B(x - .07, y - .2, z - .07, x + .07, y + 1.5, z + .07, TUME, true); for (const [a, q] of [[0, .09], [PI, -.09]]) silt('RANNAPARK\ngrill · kiik · meri', 1.9, .8, x, y + 1.8, z + q, a, { bg: '#2e4a34', fg: '#f4ecd0' }); }
    }
  });
}
