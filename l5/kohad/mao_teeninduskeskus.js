// Mäo roadside station halfway to Tartu: a long low white house with a red band and glass front, a flat canopy over four pumps, a price pole; inside the shop with a hot counter and tables, and the toilets. Frame: the middle of the front wall, +z to the pumps.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe8e9ea, HA = 0x9aa0a6, TU = 0x3a3d42, PU = 0xc22a30, KL = 0x6fa0b8, AS = 0x74767a, KO = 0xc8a070;
  const SILT = ['SIRKEL K', 'KOHV  VIINER  WC', '95  1.679', 'D  1.589', 'TARTU 89   TALLINN 87', 'WC', 'TÄNA: SELJANKA', 'PESULA'];
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => SILT.forEach((t, i) => { const y = i * 64; g.fillStyle = i == 0 ? '#c22a30' : i == 2 || i == 3 ? '#16181c' : i == 4 ? '#1c4f8a' : '#f2f0ea'; g.fillRect(0, y, 512, 64); g.fillStyle = i == 2 ? '#7dff7a' : i == 3 ? '#ffd24a' : i == 0 || i == 4 ? '#fff' : '#22262c'; g.font = 'bold 44px Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, y + 34, 490); }));
  const silt = (K, i, w, h, x, y, z, a = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, pildid(K), x, y, z); m.rotation.y = a; return m; };
  const ruut = (K, x, y, z, w, h, a, c) => { K.mesh(new T.PlaneGeometry(w, h), K.mat(c), x, y, z).rotation.y = a; };
  const PUMBAD = [[-6, 10.5], [-6, 15.5], [6, 10.5], [6, 15.5]];

  Koht({
    id: 'mao_teeninduskeskus', nimi: 'Mäo tankla', x: 50788.65, z: 55850, a: .418, r: 34, kaugus: 600, etak: [6089487], takso: [50754, 55858, 2.7],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      // the house: walls, the glass front, the red band
      box(-13.5, -.6, -11.2, 13.5, 4.6, -11, VA); box(-13.5, -.6, -11, -13.3, 4.6, 0, VA); box(13.3, -.6, -11, 13.5, 4.6, 0, VA); box(8, -.6, -12.5, 13.5, 4.2, -11.2, HA);
      box(-13.5, -.6, -.2, 13.5, .35, 0, TU); box(-13.5, 3.2, -.2, 13.5, 4.6, 0, VA); box(-13.6, 3.5, -11.3, 13.6, 4.15, .12, PU); box(-13.5, 4.6, -11.2, 13.5, 4.75, 0, TU);
      for (let i = 0; i <= 12; i++) { const x = -13.4 + i * 2.233; box(x - .07, .35, -.16, x + .07, 3.2, .02, HA); }
      box(-13.4, .35, -.14, -3.4, 3.2, -.1, KL); box(-.6, .35, -.14, 13.4, 3.2, -.1, KL); box(-3.4, 2.7, -.14, -.6, 3.2, -.1, KL);
      box(-3.3, 0, -.12, -.7, 2.6, -.08, TU); box(-2.04, 0, -.07, -1.96, 2.6, -.05, VA); box(-3.6, 2.75, 0, -.4, 2.9, 1.3, PU);
      silt(K, 0, 7, .875, 5.5, 3.83, .14); silt(K, 1, 6.4, .8, -7, 3.83, .14); silt(K, 0, 7, .875, -13.62, 3.83, -5.6, -H2);
      for (const [x, z] of [[-9, -5], [2, -7], [9, -3]]) box(x, 4.75, z, x + 2.2, 5.4, z + 1.4, HA);
      // the canopy over the pumps
      box(-11, 4.9, 6.6, 11, 5.5, 19.4, VA); box(-11.05, 5.05, 6.55, 11.05, 5.4, 19.45, PU); box(-10.7, 4.86, 6.9, 10.7, 4.9, 19.1, TU);
      for (const x of [-6, 6]) for (let z = 8.6; z < 19; z += 4.4) box(x - .5, 4.82, z, x + .5, 4.86, z + 1.2, 0xfff6c8);
      silt(K, 0, 5, .625, 0, 5.22, 19.47);
      for (const x of [-6, 6]) { const h = maa(x, 13); box(x - .6, h - .2, 8.6, x + .6, h + .18, 17.4, 0xb8b8b0); for (const z of [8.9, 17.1]) box(x - .2, h, z - .2, x + .2, 4.9, z + .2, HA, true); }
      for (const [x, z] of PUMBAD) { const h = maa(x, z); box(x - .38, h + .18, z - .45, x + .38, h + 1.75, z + .45, PU, true); box(x - .4, h + 1.75, z - .47, x + .4, h + 2.1, z + .47, VA); for (const s of [-1, 1]) { box(x + s * .39, h + 1.2, z - .25, x + s * .41, h + 1.55, z + .25, 0x16181c); box(x + s * .39, h + .7, z + .18, x + s * .46, h + 1.05, z + .32, TU); K.mesh(new T.TorusGeometry(.28, .025, 4, 10, PI), K.mat(0x1a1a1c), x + s * .44, h + .75, z + .02).rotation.set(0, H2, PI); } }
      // price pole, air pump, bins, a picnic table, the road board
      { const h = maa(18, 17); box(17.85, h, 16.9, 18.15, h + 5, 17.1, HA, true); box(16.5, h + 5, 16.8, 19.5, h + 8.4, 17.2, TU); for (const s of [[17.215, 0], [16.785, PI]]) { silt(K, 0, 2.8, .7, 18, h + 7.9, s[0], s[1]); silt(K, 2, 2.8, .7, 18, h + 6.9, s[0], s[1]); silt(K, 3, 2.8, .7, 18, h + 6, s[0], s[1]); } }
      { const h = maa(-17, 6); box(-17.3, h, 5.7, -16.7, h + 1.3, 6.3, 0x2a5a9a, true); box(-17.15, h + .95, 6.31, -16.85, h + 1.15, 6.33, VA); }
      for (const x of [-4.4, .4]) { const h = maa(x, 1); box(x - .25, h, .6, x + .25, h + .9, 1.1, TU, true); box(x - .27, h + .9, .58, x + .27, h + 1, 1.12, PU); }
      { const h = maa(18, 2); box(17, h + .72, 1.4, 19, h + .8, 2.6, 0x8a6a44); for (const z of [.9, 3.1]) box(17, h + .42, z - .18, 19, h + .48, z + .18, 0x8a6a44); for (const x of [17.3, 18.7]) box(x - .06, h, .9, x + .06, h + .72, 3.1, TU); K.takista(17, h, 1.3, 19, h + .8, 2.7); K.iste(18, .9, 0, { h: .48, y: h }); }
      { const h = maa(-18, 16); for (const x of [-19.8, -16.2]) box(x - .08, h, 15.9, x + .08, h + 2.6, 16.1, HA, true); box(-20, h + 2.6, 15.92, -16, h + 3.4, 16.08, 0x1c4f8a); silt(K, 4, 3.9, .7, -18, h + 3, 16.1); silt(K, 4, 3.9, .7, -18, h + 3, 15.9, PI); }
      // collisions of the house
      K.takista(-13.5, -2, -11.2, 13.5, 6, -.0); K.takista(8, -2, -12.5, 13.5, 5, -11.2);
      K.uks(-2, .1, 0, { to: 'saal', label: 'Astu tanklasse', w: 2.4 });
      // at the pumps
      const auto = (x, z) => { const c = G().car, [X, Z] = K.linna(x, z); return c?.p && Math.hypot(c.p.x - X, c.p.z - Z) < 6.5; };
      PUMBAD.forEach(([x, z], i) => { const s = x < 0 ? 1 : -1; K.tegu({ id: 'paak' + i, x: x + s * 1.2, z, y: maa(x + s * 1.2, z), r: 1.2, label: 'Tangi (20 €)', fn: () => {
        const g = G(); if (!g.maksa?.(20)) return g.say(g.P, 'raha ei ole, bensu ka mitte', 2.4);
        g.fx?.('milk'); o.paak = (o.paak || 0) + 1;
        if (auto(x, z)) { g.say(g.P, K.pick(['opel joob nagu Torja', 'paak täis, rahakott tühi', 'kuni Tartuni jätkub. vist']), 2.6); if (o.paak <= 2) g.add(90, 'tankisid Mäos'); }
        else { g.say(g.P, K.pick(['autot pole. valasin maha', 'tankisin iseennast', 'kanister? mis kanister']), 2.6); if (o.paak == 1) g.add(30, 'tankisid ilma autota'); }
      } }); });
      K.tegu({ id: 'ohk', x: -17, z: 7.2, y: maa(-17, 7.2), r: 1.3, label: 'Pumpa rehve', fn: () => { const g = G(); g.fx?.('susin'); g.say(g.P, K.pick(['PSSSS', 'liiga palju, kohe pauk', 'rehv ohkas kergendatult']), 2.2); if (!o.ohk) { o.ohk = 1; g.add(40, 'pumpasid rehvi'); } } });
      K.inimene({ x: -9.5, z: 2.2, y: maa(-9.5, 2.2), a: .3, nimi: 'kaugsõidujuht Ain', pose: 'seisab', jutt: ['pool teed tehtud. kumbapidi', 'siin peatuvad kõik', 'viinerit sööd, hing püsib', 'buss ootab kümme minutit'], look: { top: 0xd87a1a, hair: 0x6a5a4a, age: 52 } });
    },
    sees: {
      saal: { h: 3.4, valgus: { taevas: 0xffffff, maa: 0x9a9690 }, tee(K) {
        const G = () => K.G, o = K.o, H = 3.4;
        const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-13, -10.8, 7.6, -.4, 0);
        box(-13.2, -.2, -11, 7.8, 0, -.2, 0xb4b0a8); box(-13.2, H, -11, 7.8, H + .1, -.2, VA);
        box(-13.2, 0, -11, 7.8, H, -10.8, VA, true); box(-13.2, 0, -10.8, -13, H, -.2, VA, true); box(7.6, 0, -10.8, 7.8, H, -6.8, VA, true); box(7.6, 0, -5.2, 7.8, H, -.2, VA, true); box(7.6, 2.3, -6.8, 7.8, H, -5.2, VA);
        box(-13, 0, -.4, -3.2, .4, -.2, TU, true); box(-.8, 0, -.4, 7.6, .4, -.2, TU, true); box(-13, 3, -.4, 7.6, H, -.2, VA); for (let i = 0; i < 10; i++) { const x = -13 + i * 2.29; if (x > -3.4 && x < -.6) continue; box(x - .05, .4, -.36, x + .05, 3, -.24, HA); } K.takista(-13, .4, -.4, -3.2, 3, -.2); K.takista(-.8, .4, -.4, 7.6, 3, -.2);
        box(-13, 2.5, -10.79, 7.6, 3, -10.74, PU);
        { const ilm = K.mat(0xbcd8ee, { emissive: 0x506878 }); for (const [x0, x1] of [[-13, -3.4], [-.6, 7.6]]) { K.mesh(new T.PlaneGeometry(x1 - x0, 2.6), ilm, (x0 + x1) / 2, 1.7, -.24).rotation.y = PI; ruut(K, (x0 + x1) / 2, .75, -.27, x1 - x0, .7, PI, 0x8a8c8e); } }
        ruut(K, -2, 1.5, -.26, 2.8, 3, PI, 0xbcd8ee); for (const x of [-3.16, -2, -.84]) ruut(K, x, 1.5, -.28, .08, 3, PI, TU); ruut(K, -2, 2.64, -.28, 2.4, .08, PI, TU);
        K.uks(-2, -.5, PI, { to: null, label: 'Mine välja', w: 2.4 });
        // hot counter along the back wall with the coffee machine and rollers
        box(-4.6, 0, -9.2, 3.6, 1.05, -8.4, PU, true); box(-4.7, 1.05, -9.3, 3.7, 1.12, -8.3, 0xd8d0c0);
        box(-4.6, 1.12, -9.25, -2.6, 1.55, -8.7, 0xbcd8e0); for (let i = 0; i < 7; i++) { const m = K.mesh(new T.CylinderGeometry(.045, .045, .5, 6), K.mat(i % 2 ? 0xa8442a : 0xb85a30), -4.4 + i * .26, 1.6, -8.9); m.rotation.x = H2; }
        box(-1.8, 1.12, -9.25, -1.1, 1.85, -8.8, 0x1c1c20); box(-1.65, 1.5, -8.79, -1.25, 1.7, -8.77, 0x58c0ff); for (let i = 0; i < 5; i++) K.mesh(new T.CylinderGeometry(.06, .045, .14, 7), K.mat(VA), -.8 + i * .18, 1.19, -8.6);
        box(.6, 1.12, -9.15, 1.5, 1.4, -8.65, HA); K.mesh(new T.CylinderGeometry(.3, .26, .34, 10), K.mat(0x55585c), 2.6, 1.29, -8.9); K.mesh(new T.CylinderGeometry(.27, .27, .03, 10), K.mat(0xa8381c), 2.6, 1.47, -8.9);
        silt(K, 1, 4.4, .55, -2.4, 2.75, -10.72); silt(K, 6, 3.6, .45, 2, 2.75, -10.72); silt(K, 5, .9, .45, 7.58, 2.55, -6, -H2);
        const myyja = K.inimene({ x: 0, z: -9.9, a: 0, nimi: 'teenindaja Kätlin', pose: 'tootab', jutt: ['kliendikaart on v', 'viiner või viiner', 'pooltel teel oleme kõik', 'kuuma koera sinepiga v', 'WC võti on lahti, pole võtit'], look: { top: PU, hair: 0xd8b050, age: 27, female: 1 } });
        const osta = (id, x, z, label, hind, utle, p, tegi, soo) => tegu(id, x, z, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(myyja, 'ilma rahata ainult õhk', 2.4); g.fx?.(soo ? 'gulp' : 'klirin'); g.say(g.P, Array.isArray(utle) ? K.pick(utle) : utle, 2.4); o[id] = (o[id] || 0) + 1; if (o[id] <= 2) g.add(p, tegi); });
        osta('viiner', -3.6, -7.7, 'Osta viiner saias (3 €)', 3, ['sinep nina sees', 'viiner oli siin eilsest'], 50, 'sõid teeviineri', 1);
        osta('kohv', -1.4, -7.7, 'Joo kohvi (2 €)', 2, ['nüüd jõuan Tartusse', 'see on bensiin topsis'], 40, 'jõid teekohvi', 1);
        osta('seljanka', 2.4, -7.7, 'Söö seljankat (6 €)', 6, ['oliiv, sidrun, saladus', 'kõht läks sõiduvalmis'], 90, 'sõid Mäo seljankat', 1);
        // shelves of the shop
        for (const x of [-11.2, -8.2]) { box(x - .4, 0, -7.6, x + .4, .12, -3, TU); box(x - .04, 0, -7.6, x + .04, 1.6, -3, HA); for (let k = 0; k < 3; k++) { box(x - .4, .5 + k * .45, -7.6, x + .4, .54 + k * .45, -3, VA); for (let i = 0; i < 11; i++) for (const s of [-1, 1]) box(x + s * .1, .54 + k * .45, -7.5 + i * .41, x + s * .36, .76 + k * .45 + (i % 3) * .05, -7.22 + i * .41, [0xc83a2a, 0xe0b020, 0x2a7a4a, 0x2a5aa0, 0x8a3a7a, 0xf0e8d0][(i + k * 2 + (s > 0 ? 1 : 0)) % 6]); } K.takista(x - .45, 0, -7.65, x + .45, 1.6, -2.95); }
        box(-13, 0, -10.6, -7.4, 2.2, -10, TU, true); for (let i = 0; i < 16; i++) for (let k = 0; k < 4; k++) K.mesh(new T.CylinderGeometry(.07, .07, .3, 6), K.mat([0x3a8a3a, 0x8a5a20, 0x2a6ab0, 0xc83a2a][(i + k) % 4]), -12.8 + i * .34, .45 + k * .45, -9.92);
        osta('pesu', -9.7, -3.6, 'Osta klaasipesuvedelik (5 €)', 5, ['sinine, mitte juua', 'opel saab silmad puhtaks'], 40, 'ostsid klaasipesu');
        osta('kommid', -9.7, -6.2, 'Osta kommid (2 €)', 2, ['reisi jaoks. otsas juba', 'põsed täis'], 30, 'ostsid reisikommid', 1);
        tegu('ajakiri', -12.2, -5, 'Sirvi ajakirju', () => { const g = G(); g.say(g.P, K.pick(['ristsõnad on tehtud', 'kalastaja kuukiri', 'horoskoop ütleb: ära sõida']), 2.4); }, 1.1);
        // tables by the window
        for (const x of [2, 5.4]) { box(x - .6, .72, -3.4, x + .6, .78, -2.2, KO); box(x - .06, 0, -2.86, x + .06, .72, -2.74, TU); K.takista(x - .6, 0, -3.4, x + .6, .78, -2.2); for (const [z, a] of [[-4, 0], [-1.6, PI]]) { box(x - .3, .42, z - .24, x + .3, .47, z + .24, PU); box(x - .04, 0, z - .04, x + .04, .42, z + .04, TU); const bz = z + (a ? .24 : -.24); box(x - .3, .47, bz - .03, x + .3, .95, bz + .03, PU); K.iste(x, z, a, { h: .47 }); } K.mesh(new T.CylinderGeometry(.14, .12, .06, 10), K.mat(VA), x - .2, .82, -2.8); K.mesh(new T.CylinderGeometry(.04, .04, .2, 6), K.mat(0xd8b020), x + .25, .89, -2.8); }
        K.inimene({ x: 5.4, z: -4, a: 0, nimi: 'bussireisija Heino', pose: 'istub', jutt: ['buss läks ilma minuta', 'kolmas seljanka juba', 'Tartus pole midagi, istu siin'], look: { top: 0x4a5a3a, hair: 0xc8c8c8, age: 66 } });
        const masin = K.mat(0x2a2a30); K.box(6.6, 0, -10.6, 7.5, 1.9, -9.8, masin, true); box(6.72, .9, -9.8, 7.38, 1.7, -9.77, 0x3adb8a);
        tegu('masin', 6.9, -9.1, 'Mängi mänguautomaati (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'taskud tühjad', 2); const v = K.rnd(); if (v < .15) { g.eur += 5; g.fx?.('big'); g.say(g.P, 'VIIS EURI', 2.2); g.add(60, 'võitsid tankla automaadist'); } else g.say(g.P, K.pick(['peaaegu', 'masin naeris', 'kolm sidrunit, null raha']), 2.2); });
        K.valgus(-8, 3, -5, 0xfff4e0, 8, 14); K.valgus(1, 3, -6, 0xfff4e0, 9, 14); K.valgus(5, 3, -2, 0xffe8c0, 4, 8);
        ruut(K, 7.7, 1.15, -6, 1.6, 2.3, -H2, HA); ruut(K, 7.68, 1.04, -5.47, .15, .08, -H2, TU);
        K.uks(7.5, -6, -H2, { to: 'vets', label: 'Mine vetsu', w: 1.4 });
      } },
      vets: { h: 3, valgus: { taevas: 0xf0f8ff, maa: 0x8a9098 }, tee(K) {
        const G = () => K.G, o = K.o, H = 3;
        const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        K.pind(7.6, -10.8, 13, -.6, 0);
        box(7.6, -.2, -11, 13.2, 0, -.4, 0x8a9498); box(7.6, H, -11, 13.2, H + .1, -.4, VA);
        box(7.6, 0, -11, 13.2, H, -10.8, KL, true); box(13, 0, -10.8, 13.2, H, -.4, VA, true); box(7.6, 0, -.6, 13.2, H, -.4, VA, true); box(7.4, 0, -10.8, 7.6, H, -6.8, VA, true); box(7.4, 0, -5.2, 7.6, H, -.6, VA, true); box(7.4, 2.3, -6.8, 7.6, H, -5.2, VA);
        ruut(K, 7.5, 1.15, -6, 1.6, 2.3, H2, HA); ruut(K, 7.52, 1.04, -5.47, .15, .08, H2, TU);
        K.uks(7.6, -6, H2, { to: 'saal', label: 'Tagasi poodi', w: 1.4 });
        // two cubicles at the back
        for (const x of [9.6, 11.3, 13]) box(x - .04, .15, -10.8, x + .04, 2.2, -8.8, HA, true);
        for (const [x0, x1] of [[9.64, 9.9], [11, 11.26], [11.34, 11.6], [12.7, 12.96]]) box(x0, .15, -8.86, x1, 2.2, -8.8, HA, true);
        for (const x of [10.45, 12.15]) { K.asi('pott', x, -10.4, 0); }
        const istu = (id, x, label, utle, tegi) => { K.tegu({ id, x, z: -9.3, r: 1, label, fn: () => { const g = G(), c = g.koht?.(K, x, -10.3, 0); if (!c || g.P.sc) return; const sc = g.P.sc = { x: c.x, y: c.y + .5, z: c.z, face: c.face, cam: [c.face + PI, .5, 3], out: [...(q => [q.x, q.y, q.z])(g.koht(K, x, -9.3, 0)), c.face], pose: g.sit }; g.fx?.('splash'); if (g.varu?.nupud) g.varu.nupud.kusi = 0; g.say(g.P, K.pick(utle), 2.6); g.hiljem?.(5, () => { if (g.P.sc === sc) { g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); if (!o[id]) { o[id] = 1; g.add(50, tegi); } } }); } }); };
        istu('pott1', 10.45, 'Istu potile', ['lõpuks ometi', 'iste on soe. miks', 'kuskil Kose juures juba hakkas'], 'kergendasid poole tee peal');
        istu('pott2', 12.15, 'Istu teisele potile', ['paber on otsas', 'seinal: TARTU ON VALE SUUND', 'lukk ei tööta, laulan'], 'leidsid paberita kabiini');
        // basins, mirror, dryer
        box(12.35, .8, -6.8, 13, .9, -2.6, VA, true); box(12.97, 1.15, -6.6, 12.99, 2.2, -2.8, 0xb8d8e8); for (const z of [-5.8, -3.6]) { K.mesh(new T.CylinderGeometry(.24, .18, .08, 10), K.mat(0xd8e0e4), 12.65, .93, z); box(12.82, .9, z - .02, 12.86, 1.14, z + .02, HA); box(12.68, 1.1, z - .02, 12.86, 1.14, z + .02, HA); }
        box(12.6, 1.2, -1.8, 13, 1.65, -1.3, HA);
        K.tegu({ id: 'kraan', x: 11.6, z: -3.6, r: 1.1, label: 'Pese käsi', fn: () => { const g = G(); g.fx?.('splash'); g.say(g.P, K.pick(['seebi asemel õhk', 'esimest korda sel nädalal', 'vesi on jääkülm']), 2.4); if (!o.kasi) { o.kasi = 1; g.add(40, 'pesid käsi, päriselt'); } } });
        K.tegu({ id: 'kuivati', x: 12, z: -1.6, r: 1.1, label: 'Kuivata käed', fn: () => { const g = G(); g.fx?.('susin'); g.say(g.P, 'VUUUUUUU', 2); } });
        K.tegu({ id: 'sein', x: 8.3, z: -2.4, r: 1.1, label: 'Loe seina', fn: () => { const g = G(); g.toast(K.pick(['seinal: Kerb käis siin', 'seinal: tartlane, mine koju', 'seinal: kes luges, see maksab kohvi'])); } });
        K.valgus(10.3, 2.7, -4, 0xf4f8ff, 7, 9); K.valgus(11, 2.7, -9.5, 0xf4f8ff, 4, 6);
      } }
    }, tapp: []
  });
}
