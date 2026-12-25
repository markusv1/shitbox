// Rannu-Jõesuu sadam, where the Emajõgi starts from Võrtsjärv: a plank jetty with boats and fishermen, a smoke oven, nets and a fisherman's shed on the east bank below the bridge. Frame: the bank, +z out over the river (west), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUU = 0x8a6a48, HELE = 0xb09068, TU = 0x3e2e20, VA = 0xe4e2da, KALA = 0xc08a30, TE = 0x4a5a5e, PUN = 0xa83a2e, KOL = 0x7a2e24, MU = 0x1e2024;
  const D = .2, VESI = -.16;
  const abi = K => {
    const M = c => K.mat(c), G = () => K.G;
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, y, label, lines, p, tegi, fx) => K.tegu({ id, x, z, y, r: 1.2, label, fn: () => { const g = G(), n = K.o[id] = (K.o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
    const heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
    const kala = (x, y, z, s, ry = 0, rz = 0) => { pane(new T.SphereGeometry(.09 * s, 7, 5).scale(.5, 3, 1), KALA, x, y, z, 0, ry, rz); pane(new T.ConeGeometry(.09 * s, .14 * s, 4).scale(.4, 1, 1), 0x8a5a1e, x + Math.sin(rz) * .33 * s * Math.cos(ry), y - Math.cos(rz) * .33 * s, z - Math.sin(rz) * .33 * s * Math.sin(ry), 0, ry, rz); };
    const vork = (x0, x1, y0, y1, z, c = 0x4a5a48) => { for (let x = x0; x <= x1 + .01; x += .25) B(x - .008, y0, z - .008, x + .008, y1, z + .008, c); for (let y = y0; y <= y1 + .01; y += .25) B(x0, y - .008, z - .008, x1, y + .008, z + .008, c); };
    return { M, G, B, pane, silt, tegu, heli, kala, vork };
  };
  Koht({
    id: 'rannu_joesuu', nimi: 'Rannu-Jõesuu sadam', x: 82862, z: 114482, a: -H2, r: 30, kaugus: 350, takso: [82897, 114482, 0.37],
    valis(K) {
      const { M, G, B, pane, silt, tegu, heli, kala, vork } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o;
      { const h = maa(0, -7); K.pind(-1.4, -7, 1.4, -1, (x, z) => h + (D - h) * Math.max(0, Math.min(1, (z + 7) / 6))); for (let i = 0; i < 15; i++) { const z = -7 + i * .4; B(-1.4, -.6, z, 1.4, h + (D - h) * (i + .7) / 15, z + .38, i % 2 ? PUU : HELE); } }
      K.pind(-1.4, -1.05, 1.4, 16, D); K.pind(-8, 15.9, 8, 19, D);
      for (let z = -1; z < 16; z += .42) B(-1.4, D - .1, z, 1.4, D, z + .39, Math.round(z / .42) % 3 ? PUU : HELE);
      for (let x = -8; x < 8; x += .42) B(x, D - .1, 16, x + .39, D, 19, Math.round(x / .42) % 3 ? PUU : HELE);
      for (let z = -1; z < 16; z += 3) for (const x of [-1.35, 1.35]) pane(new T.CylinderGeometry(.12, .12, 3, 7), TU, x, D - 1.45, z);
      for (let x = -7.8; x < 8; x += 2.6) for (const z of [16.15, 18.85]) pane(new T.CylinderGeometry(.13, .13, 3.5, 7), TU, x, D - 1.2, z);
      K.takista(-8.15, -1, 18.95, 8.15, D + 1, 19.1); for (const x of [-8.15, 8.05]) K.takista(x, -1, 15.9, x + .1, D + 1, 19); for (const x of [-8, 1.45]) K.takista(x, -1, 15.8, x + 6.55, D + 1, 15.9); for (const x of [-1.55, 1.45]) K.takista(x, -1, -3, x + .1, D + 1, 15.9);
      for (let x = -8; x <= 8; x += 2) B(x - .05, D, 18.9, x + .05, D + .9, 19, TU); B(-8, D + .85, 18.9, 8, D + .93, 19, TU);
      const paat = (x, z, a, c) => { const s = new T.Shape([[-.75, -1.9], [.75, -1.9], [.85, .5], [0, 2.1], [-.85, .5]].map(p => new T.Vector2(...p))), kere = (k, d, y, col) => { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.scale(k, k, 1); g.rotateX(H2); pane(g, col, x, y + d, z, 0, a); };
        kere(1, .45, VESI - .15, c); kere(1.05, .08, VESI + .3, VA); kere(.85, .02, VESI + .39, TU); const cs = Math.cos(a), sn = Math.sin(a); for (const v of [-1, .3]) pane(new T.BoxGeometry(1.45, .06, .24), HELE, x + v * sn, VESI + .48, z + v * cs, 0, a); };
      paat(-2.6, 3, 0, PUN); paat(2.6, 7, PI, 0x2a5a8a); paat(-2.6, 11.5, 0, 0x3a6a4a);
      { const [x, z] = [2.6, 11.8]; paat(x, z, PI, 0x5a5a60); B(x - .2, VESI + .4, z + 1.9, x + .2, VESI + .9, z + 2.2, MU); }
      K.iste(1.15, 8.5, H2, { h: .35, y: D });
      tegu('aer', -1, 3, D, 'Kõiguta paati', ['loks loks', 'paat on kellegi teise oma', 'vett sees. normaalne'], 20, 'kõigutasid võõrast paati', () => heli('sammud'));
      const kalur = (x, a, nimi, look, jutt) => K.inimene({ x, z: 18.3, y: D, a, nimi, pose: 'seisab', look, jutt });
      const aare = kalur(-5, 0, 'Aare', { top: 0x3a5a3a, hair: 0x9a9a9a, age: 66 }, ['vait, latikas kuulab', 'eile oli nii suur. käed ei ulatu', 'järv annab, naine võtab', 'siit algab Emajõgi, mina lõpetan siin']);
      kalur(5, .2, 'Sass', { top: 0xc8a030, hair: 0x5a3a1a, age: 39 }, ['uss otsas, mees mõnus', 'koha ei näkka, koht näkkab', 'kolm tundi. kaks kiiska']);
      for (const x of [-5, 5]) { pane(new T.CylinderGeometry(.012, .025, 2.6, 5), TU, x + .25, D + 1.6, 19.2, .9); B(x + .245, VESI, 20.2, x + .255, D + 2.4, 20.21, 0xd0d0d0); pane(new T.SphereGeometry(.09, 7, 5), PUN, x + .25, VESI + .1, 20.2); }
      for (let i = 0; i < 2; i++) { B(-6.6 + i * 12.2, D, 17.2, -6 + i * 12.2, D + .4, 17.8, 0x6a8a9a); kala(-6.3 + i * 12.2, D + .45, 17.5, .9, .5, H2); }
      K.tegu({ id: 'ong', x: -1.5, z: 18.2, y: D, r: 1.3, label: 'Viska õng sisse', fn: () => { const g = G(); if (o.ootab) return; o.ootab = 1; heli('sammud'); g.say(g.P, 'ootan...', 1.6); g.hiljem?.(2.2, () => { o.ootab = 0; const n = o.saak = (o.saak || 0) + 1, [t, p] = [['kiisk. terve', 10], ['ahven', 30], ['vana kalosh', 5], ['LATIKAS', 60], ['haug. vaatab vihaselt', 80], ['mitte midagi', 0]][K.pick([0, 1, 2, 3, 4, 5])]; g.say(g.P, t, 2.4); if (n == 1) g.add(40, 'püüdsid Emajõe alguses'); if (p == 80 && !o.haug) { o.haug = 1; g.add(p, 'püüdsid haugi'); } }); } });
      tegu('aare', -5, 17.2, D, 'Küsi näkkamist', ['ta näitas käega. poolteist meetrit', 'vastas ainult: tss', 'näkkab siis, kui sa ära lähed'], 20, 'segasid kalameest');
      { const x = 4, z = -5, h = maa(x, z); pane(new T.DodecahedronGeometry(.75).scale(1, 1.1, .7), 0x8a867c, x, h + .6, z); K.ring(x, z, .6, h, h + 1.2); silt('EMAJÕGI\n0. kilomeeter', 1.1, .55, x, h + .75, z - .62, PI, { bg: '#3a4a55', fg: '#f4f0e0' });
        tegu('algus', x, z - 1.7, h, 'Patsuta jõe algust', ['siit hakkab voolama', 'Tartu saab selle vee homme. vabandust', 'kilomeeter null, jalad väsinud'], 50, 'käisid Emajõe alguses'); }
      { const x = -3.4, z = -7, h = maa(x, z); for (const q of [-1.3, 1.2]) B(x + q, h - .3, z, x + q + .1, h + 2.2, z + .1, TU); silt('RANNU-JÕESUU SADAM', 3, .5, x, h + 2.2, z - .01, PI, { bg: '#f0ead8', fg: '#1f4a66' }); }
      { const x = -7, z = -9, h = maa(x, z); B(x - .6, h - .3, z - .5, x + .6, h + 1.5, z + .5, 0x5a4634, true); pane(new T.BoxGeometry(1.5, .1, 1.3), TU, x, h + 1.6, z, -.1); pane(new T.CylinderGeometry(.13, .13, .9, 8), MU, x - .3, h + 2, z); B(x - .4, h + .3, z - .53, x + .4, h + 1.2, z - .5, MU);
        const s = K.lahti(pane(new T.SphereGeometry(.25, 8, 6), 0xb8b8b4, x - .3, h + 2.6, z)); K.tick((dt, t) => { const q = t * .25 % 1; s.position.y = h + 2.5 + q * 1.6; s.scale.setScalar(.3 + q * .9 - q * q * .6); });
        B(x + 1, h + .7, z - .5, x + 2.6, h + .78, z + .3, HELE); for (const q of [1.05, 2.5]) B(x + q, h - .2, z - .45, x + q + .08, h + .7, z + .25, TU); for (let i = 0; i < 4; i++) kala(x + 1.3 + i * .35, h + .83, z - .1, .8, H2, H2); K.takista(x + 1, h, z - .5, x + 2.6, h + .8, z + .3);
        const m = K.inimene({ x: x + 1.8, z: z + .8, y: maa(x + 1.8, z + .8), a: PI, nimi: 'Maimu', pose: 'seisab', look: { top: 0x8a3a4a, hair: 0xd0c8b8, age: 68, female: 1 }, jutt: ['angerjas on otsas, alati on otsas', 'lepp annab maitse, mees ainult suitsu', 'Võrtsu latikas, mitte mingi poekala'] });
        K.tegu({ id: 'suits', x: x + 1.8, z: z - 1.4, y: maa(x + 1.8, z - 1.4), r: 1.2, label: 'Osta suitsukala (4 €)', fn: () => { const g = G(); if (!g.maksa?.(4)) return g.say(m, 'raha enne, kala pärast', 2.4); g.fx?.('gulp'); g.say(g.P, 'sõrmed lõhnavad nädala', 2.4); if (!o.suits) { o.suits = 1; g.add(80, 'sõid Võrtsjärve suitsukala'); } } }); }
      { const h = maa(-11, -5); for (const x of [-13, -11, -9]) B(x - .06, h - .4, -4.56, x + .06, h + 1.9, -4.44, TU); B(-13, h + 1.85, -4.55, -9, h + 1.92, -4.45, TU); vork(-13, -9, h + .35, h + 1.85, -4.5); K.takista(-13, h, -4.6, -9, h + 1.9, -4.4);
        tegu('vork', -11, -5.7, maa(-11, -5.7), 'Harutada võrku', ['üks sõlm vähem, sada veel', 'leidsid lusikalandi. ja näpu', 'see võrk on seotud iseendaga'], 30, 'harutasid võrku'); }
      { const x = 7.5, z = -11, h = maa(x, z), y = h + 2.6;
        B(x - 2.5, h - 1, z - 2, x + 2.5, y, z + 2, KOL); K.takista(x - 2.5, h - 1, z - 2, x + 2.5, y + 1.5, z + 2);
        for (let q = -2.5; q <= 2.51; q += .5) B(x + q - .03, h, z + 2, x + q + .03, y, z + 2.03, 0x6a241c);
        for (const s of [1, -1]) pane(new T.BoxGeometry(5.6, .12, 2.6), TE, x, y + .55, z + s * 1.1, s * .5); for (const q of [-2.48, 2.48]) for (let i = 0; i < 4; i++) B(x + q - .04, y + i * .26, z - 2 + i * .48, x + q + .04, y + (i + 1) * .26, z + 2 - i * .48, KOL);
        B(x - .65, h, z + 2.02, x + .65, h + 2.15, z + 2.08, VA); B(x - .55, h, z + 2.08, x + .55, h + 2.05, z + 2.1, TU);
        B(x + 1.3, h + 1.1, z + 2.02, x + 2.1, h + 1.8, z + 2.08, VA); B(x + 1.38, h + 1.18, z + 2.08, x + 2.02, h + 1.72, z + 2.1, 0x33424e);
        pane(new T.TorusGeometry(.33, .09, 6, 14), PUN, x - 1.6, h + 1.5, z + 2.12);
        K.uks(x, z + 2.5, 0, { to: 'kuur', label: 'Mine kalurikuuri', w: 1.1, y: h }); }
      { const h = maa(2.6, -9.5); B(1.9, h + .35, -10, 3.3, h + .45, -9.5, TU); for (const x of [2, 3.1]) B(x, h - .1, -9.95, x + .1, h + .35, -9.55, TU); K.takista(1.9, h, -10, 3.3, h + .45, -9.5); K.iste(2.6, -9.7, 0, { h: .46, y: h }); }
    },
    sees: {
      kuur: { tee(K) {
        const { M, G, B, pane, silt, tegu, heli, kala, vork } = abi(K), H = 2.7, x0 = 4, x1 = 11, z0 = -15, z1 = -9, o = K.o;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x6a5238); B(x0, H, z0, x1, H + .2, z1, 0x7a6248); for (let z = z0 + 1; z < z1; z += 1.4) B(x0, H - .16, z, x1, H, z + .14, TU);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, 0, b, c, H, d, 0x9a7a54, true);
        B(6.9, 0, z1 - .06, 8.1, 2.2, z1, TU); K.uks(7.5, z1 - .1, PI, { to: null, w: 1.1 }); K.valgus(7.5, H - .3, -12, 0xffd8a0, 7, 12);
        vork(4.4, 7.4, .9, 2.3, z0 + .06, 0x8a9a80); for (let i = 0; i < 4; i++) pane(new T.SphereGeometry(.11, 8, 6), i % 2 ? PUN : VA, 4.8 + i * .8, 2.3, z0 + .14);
        K.asi('ahi', 10.3, -14.2, 0, {});
        tegu('soe', 10.1, -12.9, 0, 'Soojenda näppe', ['nüüd tunnen jälle sõrmi', 'särts. ahi hammustab'], 20, 'soojendasid end kuuris');
        B(x0 + .9, .72, -12.6, x0 + 2.3, .8, -11.4, HELE); for (const x of [x0 + .95, x0 + 2.15]) for (const z of [-12.55, -11.53]) B(x, 0, z, x + .08, .72, z + .08, TU); K.takista(x0 + .9, 0, -12.6, x0 + 2.3, .8, -11.4);
        pane(new T.CylinderGeometry(.06, .06, .26, 8), 0xc8e0e8, x0 + 1.4, .93, -12); pane(new T.CylinderGeometry(.025, .025, .1, 8), VA, x0 + 1.4, 1.1, -12); for (const q of [1.7, 1.95]) pane(new T.CylinderGeometry(.035, .028, .08, 8), VA, x0 + q, .84, -11.8); kala(x0 + 1.8, .84, -12.3, .9, .4, H2);
        K.iste(x0 + 1.6, -10.9, PI, { h: .45 }); B(x0 + 1.25, .37, -11.1, x0 + 1.95, .45, -10.7, TU);
        const m = K.inimene({ x: x0 + 1.6, z: -13.2, a: 0, nimi: 'vana Juhan', pose: 'seisab', look: { top: 0x2a3a5a, hair: 0xe8e8e8, age: 79 }, jutt: ['talvel käin jääl, suvel valetan', 'järv on madal, jutud sügavad', 'ma nägin säga. sohval pikem ei maga', 'kummikud jäta jalga'] });
        K.tegu({ id: 'naps', x: x0 + 3, z: -12, r: 1.2, label: 'Võta kalamehe naps', fn: () => { const g = G(), n = o.naps = (o.naps || 0) + 1; if (n > 3) return g.say(m, 'aitab, muidu ujud koju', 2.4); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(g.P, ['terviseks. ja kalale', 'ohh, petrooleum v', 'nüüd näkkab küll'][n - 1], 2.4); if (n == 1) g.add(40, 'jõid kalamehega napsi'); } });
        B(x1 - .5, 1.2, -12.5, x1 - .02, 1.26, -10.5, TU); for (let i = 0; i < 5; i++) pane(new T.CylinderGeometry(.14, .12, .24, 8), 0x6a7a80, x1 - .28, 1.38, -12.2 + i * .38);
        tegu('purk', x1 - 1.2, -11.5, 0, 'Piilu ussipurki', ['nad liiguvad', 'üks vaatas vastu', 'see polnud moos'], 20, 'vaatasid usse');
        for (let i = 0; i < 4; i++) B(x1 - .2 - i * .18, 0, -10.2 + i * .02, x1 - .14 - i * .18, 2.2 - i * .1, -10.14 + i * .02, PUU);
        B(8.3, 1.3, z0 + .02, 9.5, 2.1, z0 + .05, VA); silt('SUURIM KALA 1987', 1.1, .2, 8.9, 1.17, z0 + .07, 0, { bg: '#e8d8a8', fg: '#3a2010' }); kala(8.9, 1.7, z0 + .12, 2.2, 0, H2);
        tegu('troffee', 8.9, -13.9, 0, 'Mõõda trofeekala', ['täpselt üks Juhani käsi', 'pildil oli suurem', 'kips. ikka austan'], 30, 'mõõtsid trofee üle');
      } }
    }, tapp: []
  });
}
