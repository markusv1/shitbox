// Pärnu muuseum (Aida 3): the old limestone storehouse with its red tile roof and glass entrance, a little stone age village in the yard on the river side; inside 11 000 years from the flint to the mud bath. Frame: the house, +x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const M = (K, c) => typeof c == 'number' ? K.mat(c) : c;
  // one flat polygon, corners counter-clockwise as seen from its front
  const nurk = (K, c, p) => { const P = []; for (let i = 1; i < p.length - 1; i++) P.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, M(K, c)); };
  // shape in (right, up) laid on a wall that looks at a, d out of it
  const plaat = (K, c, x, y, z, a, d, l) => nurk(K, c, l.map(([u, v]) => [x + u * Math.cos(a) + d * Math.sin(a), y + v, z - u * Math.sin(a) + d * Math.cos(a)]));
  const ruut = (w, h) => [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
  const kaar = (w, h) => { const l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); return l; };
  const klaas = K => K.mat(0x36505e, { emissive: 0x14222c });
  // window: surround, glass, glazing bars
  const aken = (K, x, y, z, a, w, h, o = {}) => { const s = o.kaar ? kaar : ruut; plaat(K, o.raam ?? 0xf8f5ec, x, y - .14, z, a, .03, s(w + .32, h + .3)); plaat(K, o.klaas ?? klaas(K), x, y, z, a, .06, s(w, h)); for (const [u, v, q, r] of [[0, 0, .07, h - .05], [0, h * .42, w, .07], [0, h * .72, w, .07]]) plaat(K, o.raam ?? 0xf8f5ec, x + u * Math.cos(a), y + v, z - u * Math.sin(a), a, .08, ruut(q, r)); };
  const kast = (K, c, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(K, c), s);
  // hip roof over a rectangle, ridge along the longer side; in = how far the ridge ends stand in
  const kelp = (K, c, x0, z0, x1, z1, y, h, sees) => { const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, pikk = x1 - x0 >= z1 - z0, s = sees ?? Math.min(x1 - x0, z1 - z0) / 2, r0 = pikk ? [x0 + s, y + h, mz] : [mx, y + h, z0 + s], r1 = pikk ? [x1 - s, y + h, mz] : [mx, y + h, z1 - s], A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (pikk) { nurk(K, c, [A, B, r1, r0]); nurk(K, c, [C, D, r0, r1]); nurk(K, c, [B, C, r1]); nurk(K, c, [D, A, r0]); } else { nurk(K, c, [A, B, r1]); nurk(K, c, [C, D, r0]); nurk(K, c, [B, C, r0, r1]); nurk(K, c, [D, A, r1, r0]); } };
  const keha = (K, c, x0, z0, x1, z1, h, s) => K.box(x0, -.6, z0, x1, h, z1, M(K, c), s);
  const sibul = (K, c, x, y, z, l, n = 12) => K.mesh(new T.LatheGeometry(l.map(([r, h]) => new T.Vector2(r, h)), n), M(K, c), x, y, z);
  const silt = (K, s, w, h, x, y, z, a, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
  const PA = 0xd8d0bc, VA = 0xf4f0e4, RK = 0x9e4a34, KV = 0x8c8474, PU = 0x6a4428, PT = 0x4a2e1c, RO = 0xb89c5c, NA = 0x9a7c52;
  const W2 = 24.6;
  const kere = (K, lahe) => {
    keha(K, PA, -24.8, -9.6, 24.4, 9.4, 9.2, false); kast(K, VA, -25.1, 8.8, -9.9, 24.7, 9.2, 9.7); kast(K, KV, -24.9, -.5, -9.7, 24.5, .8, 9.5);
    kelp(K, RK, -25.4, -10.2, 25, 10, 9.2, 5, 3);
    if (!lahe) return;
    // limestone blocks, windows and hatches
    let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 170; i++) { const n = i % 2, x = -23.5 + r() * 46, y = 1 + r() * 7, w = .6 + r(); plaat(K, i % 3 ? 0xc6bca4 : 0xe4dccb, x, y, n ? 9.4 : -9.6, n ? 0 : PI, .02, ruut(w, .3)); }
    for (const x of [-22, -18.5, -11.5, -8, -4.5, 6, 9.5, 13, 16.5, 20]) for (const y of [1.6, 4.3, 7]) { aken(K, x, y, 9.4, 0, 1.1, 1.3, { raam: VA }); if (x > -15) aken(K, x, y, -9.6, PI, 1.1, 1.3, { raam: VA }); }
    for (const y of [1, 4.2, 7]) for (const [z, a] of [[9.4, 0], [-9.6, PI]]) { plaat(K, VA, 1, y - .1, z, a, .05, kaar(2.1, 2.2)); plaat(K, PU, 1, y, z, a, .1, kaar(1.7, 1.9)); }
    for (const z of [-5, 0, 5]) for (const y of [1.6, 4.3, 7]) { aken(K, -24.8, y, z, -H2, 1.1, 1.3); aken(K, 24.4, y, z, H2, 1.1, 1.3); }
    for (const x of [-12, 0, 12]) for (const [z, a, q] of [[6.3, 0, 1], [-6.5, PI, -1]]) { kast(K, VA, x - 1, 10.4, z - .9 * q - .5, x + 1, 12, z - .9 * q + .5); aken(K, x, 10.6, z - .9 * q + .5 * q, a, 1, 1); nurk(K, RK, q > 0 ? [[x - 1.3, 12, z - .3], [x + 1.3, 12, z - .3], [x, 13, z - .9]] : [[x + 1.3, 12, z + .3], [x - 1.3, 12, z + .3], [x, 13, z + .9]]); }
    // glass entrance on the north side
    const g = klaas(K); for (let x = -21; x < -12.8; x += 1.4) kast(K, g, x + .05, .1, -9.72, x + 1.35, 4.2, -9.6);
    kast(K, 0x2c3034, -21.2, 4.2, -10.4, -12.6, 4.55, -9.6); for (const x of [-18, -15.6]) kast(K, 0x2c3034, x - .07, 0, -9.8, x + .07, 4.2, -9.72);
    silt(K, 'PÄRNU MUUSEUM', 7.6, .9, -16.8, 5.3, -9.76, PI, { bg: '#2c3034', fg: '#f4f0e4' }); silt(K, '11 000 AASTAT', 4, .6, 9, 3.55, -9.74, PI, { bg: '#f4f0e4', fg: '#6a3020' });
  };
  // the stone age village in the yard
  const HUTS = [[-1, -16.5, 2], [6.5, -18.5, 1.7], [15, -16, 2.2]];
  const kyla = (K) => {
    for (const [x, z, r] of HUTS) { K.mesh(new T.ConeGeometry(r, r * 1.5, 9), K.mat(RO), x, r * .75, z); K.mesh(new T.ConeGeometry(r * .5, r * .5, 9), K.mat(NA), x, r * 1.33, z); for (let i = 0; i < 3; i++) { const m = K.mesh(new T.CylinderGeometry(.05, .05, r * .9, 5), K.mat(PT), x, r * 1.6, z); m.rotation.set(Math.sin(i * 2.1) * .45, 0, Math.cos(i * 2.1) * .45); } plaat(K, 0x241408, x, 0, z, 0, r * .93, [[-r * .28, 0], [r * .28, 0], [0, r * .65]]); K.ring(x, z, r * .9, -1, 3); }
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; kast(K, KV, 7 + Math.sin(a) * .6 - .14, -.1, -13.5 + Math.cos(a) * .6 - .14, 7 + Math.sin(a) * .6 + .14, .18, -13.5 + Math.cos(a) * .6 + .14); }
    for (const a of [.4, 1.9]) K.mesh(new T.CylinderGeometry(.09, .09, .9, 6), K.mat(PT), 7, .18, -13.5).rotation.set(H2, a, 0, 'YXZ');
    // dugout canoe and drying fish
    kast(K, PT, 19, 0, -12.4, 22.6, .25, -11.6, true); for (const z of [-12.45, -11.65]) kast(K, PU, 19.3, .25, z, 22.3, .55, z + .1); for (const [x, q] of [[19, -1], [22.6, 1]]) K.mesh(new T.ConeGeometry(.4, 1, 4), K.mat(PU), x + q * .4, .28, -12).rotation.z = -q * H2;
    for (const x of [-6, -3.4]) kast(K, PU, x - .06, 0, -12.06, x + .06, 1.7, -11.94, true); kast(K, PU, -6.2, 1.7, -12.05, -3.2, 1.78, -11.95); for (let i = 0; i < 7; i++) K.mesh(new T.ConeGeometry(.08, .45, 4), K.mat(0x8a9298), -5.7 + i * .36, 1.47, -12).rotation.z = PI;
    silt(K, 'KIVIAJA KÜLA', 2.6, .45, 3, 1.5, -20.4, PI, { bg: '#6a4428', fg: '#f4e8c8' }); for (const x of [1.9, 4.1]) kast(K, PT, x - .05, 0, -20.37, x + .05, 1.3, -20.29, true);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  Koht({
    id: 'parnu_muuseum', nimi: 'Pärnu muuseum', x: -12793, z: 116077, a: .061, r: 36, kaugus: 450, etak: [86256], takso: [-12812, 116049.8, H2],
    valis(K) {
      const o = K.o, G = () => K.G, ytle = (w, s) => G().say(w, s, 2.6);
      kere(K, 1); kyla(K);
      K.takista(-24.8, -2, -9.6, 24.4, 14, 9.4);
      K.pind(-18.4, -11, -15.2, -9.6, .02);
      K.uks(-16.8, -9.8, PI, { to: 'naitus', label: 'Mine muuseumi', w: 2.4 });
      const tuli = new T.MeshBasicMaterial({ color: 0xffa030 }), leek = [0, 1, 2].map(i => { const m = K.mesh(new T.ConeGeometry(.2 - i * .04, .7 - i * .12, 6), tuli, 7 + (i - 1) * .18, .45, -13.5 + (i % 2) * .15); K.lahti(m); m.visible = !!o.loke; return m; });
      K.tick((dt, t) => leek.forEach((m, i) => { if (m.visible) m.scale.y = 1 + Math.sin(t * 7 + i * 2) * .2; }));
      const urr = K.inimene({ x: 9, z: -13.2, a: -H2, nimi: 'kütt Urr', pose: 'seisab', jutt: ['URR. tere', 'põder jooksis minema', 'tulekivi on parem kui su telefon', 'me elasime siin enne õlut', 'sinu kaaslane sööb palju v'], look: { top: 0x7a5a30, hair: 0x4a3018, age: 33 } });
      K.tegu({ id: 'loke', x: 7, z: -12.2, r: 1.4, label: 'Süüta lõke', fn: () => { if (leek[0].visible) return ytle(urr, 'juba põleb. ära puhu'); heli(K, 'praks'); o.tri = (o.tri || 0) + 1; if (o.tri < 3) return ytle(G().P, ['säde. ei võtnud', 'käed on villis'][o.tri - 1]); o.loke = 1; leek.forEach(m => m.visible = true); ytle(urr, 'URR! sa oled meie mees'); G().add(120, 'tegid tulekiviga tuld'); } });
      K.tegu({ id: 'oda', x: 13, z: -12.6, r: 1.6, label: 'Viska oda', fn: () => { heli(K, 'sammud'); const n = o.oda = (o.oda || 0) + 1; ytle(G().P, ['mööda', 'peaaegu onni pihta', 'PIHTAS. vist puu'][(n - 1) % 3]); hiljem(K, 1.4, () => ytle(urr, 'täna sööme marju')); } });
      K.tegu({ id: 'paat', x: 20.8, z: -13.4, r: 1.6, label: 'Istu ühepuupaati', fn: () => ytle(G().P, K.pick(['aer on puudu', 'sellega Kihnu ei sõida', 'Opelist kuivem'])) });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      naitus: { h: 4.2, valgus: { taevas: 0xfff6e8, maa: 0x7a6a58 }, tee(K) {
        const G = () => K.G, o = K.o, ytle = (w, s) => G().say(w, s, 2.8), sein = K.mat(0xd8cfba, { emissive: 0x1e1b14 }), kuld = K.mat(0xd4a83c, { emissive: 0x2a1e06 });
        const aeg = (x, z, a, t, c) => silt(K, t, 3.4, .5, x, 3.1, z, a, { bg: c, fg: '#ffffff' }), tk = (x0, z0, x1, z1, h = 1.1) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-23.6, -8.6, 23.2, 8.4, 0);
        for (let i = 0; i < 48; i++) kast(K, i % 2 ? 0x8a6a48 : 0x7e5e3e, -24 + i, -.1, -8.8, -23 + i, 0, 8.6);
        for (const [a, b, c, d] of [[-23.8, -8.8, 23.4, -8.8], [-23.8, 8.6, 23.4, 8.6], [-23.8, -8.8, -23.8, 8.6], [23.4, -8.8, 23.4, 8.6]]) K.sein(a, b, c, d, { h: 4.2, m: sein, t: .2 });
        kast(K, 0xe8e0cc, -23.8, 4.2, -8.8, 23.4, 4.3, 8.6);
        for (const x of [-20, -12, -4, 4, 12, 20]) { kast(K, PT, x - .15, 3.9, -8.7, x + .15, 4.2, 8.5); for (const z of [-3.2, 3]) { kast(K, PT, x - .15, 0, z - .15, x + .15, 4, z + .15); K.ring(x, z, .22, 0, 4); } }
        K.uks(-16.8, -8.65, 0, { to: null, label: 'Mine välja', w: 2.4 }); kast(K, klaas(K), -18, 0, -8.72, -15.6, 2.8, -8.68);
        // ticket desk
        kast(K, PU, -22, 0, -5, -19.4, 1.05, -4.4, true); silt(K, 'PILETID', 2, .4, -21, 2.6, -8.68, 0, { bg: '#2c3034', fg: '#ffffff' });
        const tiina = K.inimene({ x: -20.7, z: -5.9, a: 0, nimi: 'piletimüüja Tiina', pose: 'seisab', jutt: ['tere. alusta kiviajast', 'näpuga ei puutu', '11 tuhat aastat, võta aega', 'kohvik on kinni, ajalugu lahti'], look: { top: 0x3a4a3a, hair: 0x8a3a20, glasses: 1, age: 41, female: 1 } });
        K.tegu({ id: 'pilet', x: -20.7, z: -3.4, r: 1.4, label: 'Osta pilet (3 €)', fn: () => { if (o.pilet) return ytle(tiina, 'sul on juba'); if (!G().maksa(3)) return ytle(tiina, 'vaata siis uksest'); o.pilet = 1; heli(K, 'klirin'); ytle(tiina, 'ole kultuurne'); G().add(40, 'ostsid muuseumipileti'); } });
        // stone age: painted forest, elk, flint case, hut
        aeg(-9, 8.48, PI, 'KIVIAEG', '#6a4428'); kast(K, K.mat(0x3a5a48, { emissive: 0x101c14 }), -14, .2, 8.44, -4, 2.8, 8.49); for (let i = 0; i < 9; i++) plaat(K, 0x1c3428, -13.4 + i * 1.1, .4, 8.42, PI, 0, [[-.45, 0], [.45, 0], [0, 1.4 + (i % 3) * .4]]);
        { const x = -9, z = 6.4; kast(K, 0x6a7a44, x - 2, 0, z - 1, x + 2, .15, z + 1); kast(K, 0x5a4030, x - .8, 1.1, z - .3, x + .7, 1.85, z + .3); for (const dx of [-.7, .5]) for (const dz of [-.25, .15]) kast(K, 0x3a2818, x + dx, .15, z + dz, x + dx + .12, 1.15, z + dz + .1); kast(K, 0x5a4030, x + .55, 1.6, z - .18, x + .95, 2.3, z + .18); kast(K, 0x4a3424, x + .75, 2.05, z - .17, x + 1.4, 2.4, z + .17); for (const q of [-1, 1]) { kast(K, 0xd8c8a0, x + .8, 2.4, z + q * .15 - .04, x + .9, 2.75, z + q * .15 + .04); kast(K, 0xd8c8a0, x + .65, 2.65, Math.min(z + q * .15, z + q * .7), x + 1.15, 2.75, Math.max(z + q * .15, z + q * .7)); } tk(x - 2, z - 1, x + 2, z + 1, 2.4); }
        const vitriin = (x, z, f) => { kast(K, PT, x - .7, 0, z - .45, x + .7, .9, z + .45, true); kast(K, 0x2a4a5a, x - .65, .9, z - .4, x + .65, .93, z + .4); f(x, .93, z); for (const dx of [-.68, .64]) for (const dz of [-.43, .39]) kast(K, 0xc8d4d8, x + dx, .9, z + dz, x + dx + .04, 1.4, z + dz + .04); };
        vitriin(-12.5, 3.4, (x, y, z) => { for (let i = 0; i < 5; i++) K.mesh(new T.ConeGeometry(.07, .2, 4), K.mat(0x4a4e54), x - .45 + i * .22, y + .05, z + (i % 2) * .2 - .1).rotation.z = H2; });
        vitriin(-6, 3.4, (x, y, z) => { for (let i = 0; i < 7; i++) K.mesh(new T.ConeGeometry(.03, .14, 4), K.mat(0xf0e8d0), x - .4 + i * .13, y + .08, z).rotation.z = PI; });
        K.tegu({ id: 'tulekivi', x: -12.5, z: 2.2, r: 1.2, label: 'Uuri tulekivi', fn: () => ytle(G().P, 'see on 11 000 aastat terav olnud') });
        K.tegu({ id: 'poder', x: -9, z: 4.6, r: 1.6, label: 'Patsuta põtra', fn: () => { heli(K, 'sammud'); ytle(tiina, 'ÄRA PATSUTA PÕTRA'); if (!o.poder) { o.poder = 1; G().add(30, 'patsutasid muuseumipõtra'); } } });
        // Hanseatic town: a cog, barrels, a chest of coins
        aeg(2, -8.68, 0, 'HANSALINN', '#24466a'); { const x = 2, z = -6.6; kast(K, PT, x - 1.6, 0, z - .7, x + 1.6, .8, z + .7, true); kast(K, PU, x - 1.2, .8, z - .35, x + 1.2, 1.3, z + .35); for (const q of [-1, 1]) kast(K, PU, x + q * 1.2 - .3, 1.3, z - .4, x + q * 1.2 + .3, 1.7, z + .4); kast(K, PT, x - .04, 1.3, z - .04, x + .04, 3, z + .04); for (const [a, dz] of [[0, .06], [PI, -.06]]) { plaat(K, 0xf0e8d0, x, 1.7, z + dz, a, 0, ruut(1.4, 1.1)); plaat(K, 0xc03a30, x, 2.15, z + dz, a, .01, ruut(1.4, .22)); } }
        for (const [x, z] of [[5.4, -7.8], [6.3, -7.8], [5.85, -6.9]]) K.asi('tynn', x, z, 0);
        kast(K, PT, -1.9, 0, -8, -.9, .5, -7.3, true); for (let i = 0; i < 14; i++) K.mesh(new T.CylinderGeometry(.07, .07, .025, 8), kuld, -1.75 + (i % 5) * .18, .52 + (i % 3) * .02, -7.85 + (i % 4) * .14);
        K.tegu({ id: 'munt', x: -1.4, z: -6.2, r: 1.2, label: 'Hammusta münti', fn: () => { heli(K, 'klirin'); ytle(G().P, K.pick(['päris. hammas ka veel', 'hõbe maitseb vanalt', 'sellega õlut ei saa'])); } });
        K.tegu({ id: 'koge', x: 2, z: -4.8, r: 1.4, label: 'Puhu purje', fn: () => ytle(G().P, 'koge ei liikunud. nagu Opel talvel') });
        // resort town: a mud bath, beach cabin and a striped bathing suit
        aeg(10, 8.48, PI, 'KUURORT', '#2a7a7a'); { const x = 9, z = 6; kast(K, VA, x - 1.2, .25, z - .65, x + 1.2, .85, z + .65); kast(K, 0x4a3a28, x - 1.05, .85, z - .5, x + 1.05, .88, z + .5); for (const dx of [-1.05, .9]) for (const dz of [-.55, .4]) kast(K, 0xb89040, x + dx, 0, z + dz, x + dx + .14, .25, z + dz + .14); tk(x - 1.25, z - .7, x + 1.25, z + .7); }
        for (let i = 0; i < 6; i++) kast(K, i % 2 ? VA : 0x2a5a9a, 12.6 + i * .3, 0, 7.7, 12.9 + i * .3, 2.3, 8.3); tk(12.6, 7.6, 14.4, 8.4, 2.3); K.asi('mannekeen', 11.4, 7.4, PI);
        const juta = K.inimene({ x: 9.2, z: 3.8, a: PI - .3, nimi: 'giid Juta', pose: 'seisab', jutt: ['muda ravib kõike', 'keiser ei käinud, aga oleks võinud', 'suvepealinn alates aastast palju', 'see vann on pestud. vist'], look: { top: 0x8a2a4a, hair: 0xd8d0c0, age: 63, female: 1 } });
        K.tegu({ id: 'muda', x: 7.2, z: 5.6, r: 1.3, label: 'Torka sõrm muda sisse', fn: () => { ytle(G().P, 'soe. see pole hea märk'); hiljem(K, 1.6, () => ytle(juta, 'see on eksponaat!')); if (!o.muda) { o.muda = 1; G().add(30, 'said tervisemuda'); } } });
        // the last century: radio, kiosk, a bench to sit
        aeg(17, -8.68, 0, 'MEIE AEG', '#8a3a30'); kast(K, PU, 15, 0, -8, 16.4, .8, -7.3, true); kast(K, 0x5a3420, 15.3, .8, -7.9, 16.1, 1.3, -7.45); kast(K, 0xd8c8a0, 15.38, .9, -7.45, 15.75, 1.2, -7.43); for (const x of [15.85, 16]) kast(K, 0x1c1a18, x, .92, -7.45, x + .08, 1, -7.42);
        kast(K, 0x3a7a9a, 18.6, 0, -8.4, 20.6, 2.3, -7.2, true); kast(K, 0x1c2a30, 18.9, 1, -7.2, 20.3, 1.9, -7.17); silt(K, 'KALI', 1.2, .35, 19.6, 2.08, -7.15, 0, { bg: '#f4c430', fg: '#2a1c0c' });
        let raadio = 0; K.tick(dt => raadio = Math.max(0, raadio - dt));
        K.tegu({ id: 'raadio', x: 15.7, z: -6.2, r: 1.2, label: 'Keera raadiot', fn: () => { if (!raadio) { raadio = 5; heli(K, 'valss'); } ytle(G().P, K.pick(['krrr... ilmateade', 'mängib valssi', 'keegi räägib kartulist'])); } });
        kast(K, PU, 21.8, .42, -1.4, 22.4, .5, 1.4, true); for (const z of [-1.3, 1.15]) kast(K, PT, 21.85, 0, z, 22.35, .42, z + .15); K.iste(22.05, 0, -H2, { h: .5 });
        K.inimene({ x: 17, z: 1.5, a: -H2, nimi: 'vanataat Heino', pose: 'seisab', jutt: ['mul oli selline raadio', 'ma olen ise eksponaat', 'kus siin peldik on'], look: { top: 0x5a5a4a, hair: 0xd0d0d0, age: 78 } });
        K.valgus(-15, 3.7, 0, 0xfff0d8, 10, 20); K.valgus(0, 3.7, 0, 0xfff0d8, 10, 20); K.valgus(15, 3.7, 0, 0xfff0d8, 10, 20);
      } }
    }, tapp: []
  });
}
