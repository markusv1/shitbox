// Narva linnuse Põhjaõu: the medieval craftsmen's yard inside the north walls of the castle: smithy, mint, herb stall, soup kettle, stocks and hens. Frame: the middle of the yard, turned like the castle (+z towards the convent house).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, A = -.2413, X0 = 196701.8, Z0 = -1465.2;
  const PU = 0x8a6038, TU = 0x54361f, KIVI = 0x8a8478, RA = 0x34343a, OLG = 0xc8a850;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    return { nel, kast, lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } } };
  };

  Koht({
    id: 'narva_pohjaou', nimi: 'Põhjaõu', x: X0, z: Z0, a: A, r: 40, kaugus: 350, takso: [196662, -1459, 1.8],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, y0 = World.ground(X0, Z0), yc = World.ground(196693, -1421);
      const h = (x, z) => Math.max(World.ground(...K.linna(x, z)) + .22, yc - 3) - y0;
      const kast = (x0, z0, x1, z1, a0, a1, m, solid = true) => { const g = h((x0 + x1) / 2, (z0 + z1) / 2); P.kast(m, x0, g + a0, z0, x1, g + a1, z1); if (solid) K.takista(x0, g + a0, z0, x1, g + a1, z1); };
      const toru = (m, x, y, z, r0, r1, t, n = 8) => { const q = K.mesh(new T.CylinderGeometry(r1, r0, t, n), K.mat(m), x, y + t / 2, z); return q; };
      const hele = (geo, c, x, y, z) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); K.g.add(m); K.lahti(m); return m; };
      const heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8), hiljem = (s, f) => G().hiljem?.(s, f);
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: h(x, z), r, label, fn });
      const ese = (id, n, make, more) => G().item[id] ||= { n, make, ...more };
      const inimene = (x, z, a, nimi, look, jutt, pose = 'seisab') => K.inimene({ x, z, y: h(x, z), a, nimi, pose, jutt, look });
      const silt = (t, x, y, z, a, w = 2.2) => { const s = K.silt(t, w, .5, { bg: '#5a3a22', fg: '#f0dca0' }); s.position.set(x, y, z); s.rotation.y = a; K.g.add(s); };
      const varju = (cx, cz, dir, nimi) => {
        const g = h(cx, cz), b = cx - dir * 2.2, f = cx + dir * 1.6, x0 = Math.min(b, f), x1 = Math.max(b, f);
        for (const [x, z] of [[b, cz - 3], [b, cz + 3], [f, cz - 3], [f, cz + 3]]) kast(x - .1, z - .1, x + .1, z + .1, -.5, 2.7, TU);
        kast(b - .08, cz - 3, b + .08, cz + 3, -.5, 2.6, PU);
        P.nel(0x6a4a30, [x0 - .4, g + (dir > 0 ? 3.4 : 2.65), cz + 3.4], [x1 + .4, g + (dir > 0 ? 2.65 : 3.4), cz + 3.4], [x1 + .4, g + (dir > 0 ? 2.65 : 3.4), cz - 3.4], [x0 - .4, g + (dir > 0 ? 3.4 : 2.65), cz - 3.4]);
        P.nel(0x4a3222, [x0 - .4, g + (dir > 0 ? 3.37 : 2.62), cz - 3.4], [x1 + .4, g + (dir > 0 ? 2.62 : 3.37), cz - 3.4], [x1 + .4, g + (dir > 0 ? 2.62 : 3.37), cz + 3.4], [x0 - .4, g + (dir > 0 ? 3.37 : 2.62), cz + 3.4]);
        silt(nimi, f + dir * .15, g + 2.35, cz, dir * H2, 2.6);
      };
      varju(-10.5, -4, 1, 'SEPIKODA');
      const sy = h(-10.5, -4);
      kast(-12.4, -6.6, -11, -4.8, -.3, 1, KIVI); kast(-12.4, -6.6, -12, -4.8, 1, 3.6, KIVI);
      const soed = hele(new T.BoxGeometry(.8, .08, 1.1), 0xff7a20, -11.6, h(-11.7, -5.7) + 1.04, -5.7);
      kast(-10.2, -4.4, -9.6, -3.8, -.3, .55, TU); kast(-10.35, -4.3, -9.45, -3.9, .55, .8, RA, false); P.kast(RA, -9.45, sy + .64, -4.18, -9.1, sy + .76, -4.02);
      kast(-12.2, -2.6, -11.4, -1.8, -.3, .8, PU); toru(0x2a4a5a, -11.8, sy + .8, -2.2, .28, .28, .02);
      for (let i = 0; i < 5; i++) { P.kast(RA, -12.55, sy + 1.5, -3.6 + i * .35, -12.45, sy + 2.1, -3.54 + i * .35); P.kast(RA, -12.57, sy + 1.42, -3.68 + i * .35, -12.45, sy + 1.55, -3.46 + i * .35); }
      const sepp = inimene(-10.9, -3.4, 2.4, 'sepp Mihkel', { top: 0x4a3a2a, hair: 0x6a3a1a, age: 44 }, ['rauda taotakse kuumalt', 'ära katsu seda otsa', 'hobust pole, rauad on', 'opeli põhja ma ei keevita'], 'tootab');
      let sade = 0; const sadeM = []; for (let i = 0; i < 6; i++) { const s = hele(new T.BoxGeometry(.04, .04, .04), 0xffd060, -9.9, sy + .85, -4.1); s.visible = false; sadeM.push(s); }
      tegu('tao', -8.7, -4.1, 'Tao rauda', () => { const g = G(), n = o.tao = (o.tao || 0) + 1; sade = .9; g.fx?.('hit'); heli('klirin'); g.say(g.P, ['KOLKS', 'KOLKS KOLKS', 'vasar on raske', 'BÄNG'][(n - 1) % 4], 1.4);
        if (n % 4 == 0) hiljem(1.4, () => { ese('hobuseraud', 'hobuseraud', () => { const t = new T.Group(); const q = World.mesh(new T.TorusGeometry(.11, .028, 5, 12, PI * 1.45), K.mat(RA), 0, .12, 0, t); q.rotation.z = -PI * .22; return t; }); g.take('hobuseraud'); g.say(sepp, n == 4 ? 'palun. peaaegu hobuseraud' : 'jälle kõver, võta kaasa', 2.6); if (n == 4) g.add(150, 'tagusid hobuseraua'); }); }, 1.6);
      varju(12, -6, -1, 'MÜNDIKODA');
      const my = h(11, -6);
      kast(10.2, -6.45, 10.9, -5.75, -.3, .8, TU); toru(RA, 10.55, h(10.55, -6.1) + .8, -6.1, .16, .14, .16); toru(RA, 10.55, h(10.55, -6.1) + .96, -6.1, .07, .07, .22);
      kast(10.4, -8.6, 11.2, -7.4, -.3, .75, PU); for (let i = 0; i < 9; i++) toru(i % 4 ? 0xc8ccd0 : 0xd8b040, 10.6 + (i % 3) * .2, h(10.8, -8) + .75, -8.3 + (i / 3 | 0) * .28, .08, .08, .02 + (i % 3) * .02);
      const vasar = K.mesh(new T.BoxGeometry(.36, .16, .16), K.mat(RA), 10.55, my + 1.5, -6.1); K.lahti(vasar);
      const meister = inimene(11.6, -5.4, -H2 - .4, 'mündimeister Ignat', { top: 0x2a3a5a, hair: 0xd8d8d8, glasses: 1, age: 66 }, ['päris raha ma ei tee', 'käsi eest ära', 'üks löök, üks münt', 'kuningas on ammu läinud']);
      let looK = 0;
      tegu('munt', 9.2, -6.1, 'Löö münt, 3 €', () => { const g = G(); if (!g.maksa(3)) return g.say(meister, 'raha teen rahast. kolm', 2.4); looK = .6; const n = o.munt = (o.munt || 0) + 1; hiljem(.35, () => { g.fx?.('hit'); heli('klirin'); }); hiljem(.9, () => { ese('vanamunt', 'keskaegne münt', () => { const t = new T.Group(); const q = World.mesh(new T.CylinderGeometry(.07, .07, .015, 12), K.mat(0xd8b040), 0, .05, 0, t); q.rotation.x = H2; return t; }); g.take('vanamunt'); g.say(meister, K.pick(['ilus. natuke viltu', 'poes seda ei võeta', 'üks pool on karu, teine ka']), 2.6); if (n == 1) g.add(120, 'lõid ise mündi'); }); }, 1.6);
      varju(12, 6, -1, 'APTEEK');
      kast(10.2, 4.2, 10.9, 7.8, -.3, .95, PU);
      for (let i = 0; i < 9; i++) toru([0x3a7a4a, 0x7a3a6a, 0xb8862e][i % 3], 10.55, h(10.55, 6) + .95, 4.5 + i * .38, .09, .06, .24 + (i % 2) * .08);
      for (let i = 0; i < 8; i++) P.kast(i % 2 ? 0x5a7a3a : 0x8a7a3a, 12, my + 2 + (i % 3) * .05, 3.8 + i * .55, 12.2, my + 2.5, 4 + i * .55);
      const ravitseja = inimene(11.7, 6, -H2, 'ravitseja Tiiu', { top: 0x3a5a3a, hair: 0xb8b8b8, age: 71, female: 1 }, ['see aitab kõige vastu', 'välja arvatud rumalus', 'koirohi teeb kaineks', 'retsept on vanaemalt']);
      tegu('urt', 9.3, 6, 'Joo ürdijooki, 2 €', () => { const g = G(); if (!g.maksa(2)) return g.say(ravitseja, 'kaks enne', 2); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); g.say(g.P, K.pick(['PÄKAPIKK KIBE', 'maitseb nagu muru', 'silmad läksid lahti']), 2.4); if (!o.urt) { o.urt = 1; g.add(60, 'ravisid end keskaegselt'); } }, 1.5);
      { const g = h(-3, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.kast(KIVI, -3 + Math.sin(a) * .7 - .14, g - .1, 8 + Math.cos(a) * .7 - .14, -3 + Math.sin(a) * .7 + .14, g + .22, 8 + Math.cos(a) * .7 + .14); }
        for (const x of [-4.05, -1.95]) P.kast(TU, x - .05, g, 7.95, x + .05, g + 1.6, 8.05); P.kast(TU, -4.1, g + 1.55, 7.97, -1.9, g + 1.62, 8.03); toru(RA, -3, g + .55, 8, .3, .45, .55, 10); toru(0xa86a2a, -3, g + 1.08, 8, .42, .42, .02, 10); K.ring(-3, 8, .9, g - 1, g + 1.2);
        const leek = hele(new T.ConeGeometry(.25, .45, 6), 0xff8a20, -3, g + .25, 8);
        K.tick((dt, t) => { leek.scale.y = 1 + Math.sin(t * 7) * .12; soed.scale.x = 1 + Math.sin(t * 3) * .05; if (sade > 0) sade -= dt; sadeM.forEach((s, i) => { s.visible = sade > 0; const q = .9 - sade, a = i * 1.1; s.position.set(-9.9 + Math.sin(a) * q * .9, sy + .85 + q * (1.6 - q * 1.9), -4.1 + Math.cos(a) * q * .9); }); if (looK > 0) looK -= dt; vasar.position.y = my + 1.5 - (looK > 0 ? Math.sin((.6 - looK) / .6 * PI) * .3 : 0); }); }
      const kokk = inimene(-4.6, 9.2, 2.2, 'kokk Zoja', { top: 0x8a4a2a, hair: 0x4a2a1a, age: 48, female: 1 }, ['supp on naeris ja lootus', 'kartulit veel ei leiutatud', 'sööge kuni soe', 'lusikas tagasi']);
      tegu('supp', -1.5, 8, 'Söö naerisuppi, 3 €', () => { const g = G(); if (!g.maksa(3)) return g.say(kokk, 'kolm eurot kausitäis', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['kuum kuum', 'naeris nagu naeris', 'lusikas jäi püsti']), 2.4); if (!o.supp) { o.supp = 1; g.add(60, 'sõid keskaegset suppi'); } }, 1.4);
      for (const [z, a] of [[14, 0], [16.2, PI]]) { kast(-5.5, z - .25, -.5, z + .25, .4, .48, PU); for (const x of [-5.3, -.8]) kast(x, z - .2, x + .1, z + .2, -.3, .4, TU, false); K.iste(-3, z, a, { h: .48, y: h(-3, z) }); }
      kast(-5.6, 14.6, -.4, 15.6, .72, .8, PU); for (const x of [-5.3, -.8]) kast(x, 15, x + .15, 15.2, -.3, .72, TU, false); for (let i = 0; i < 5; i++) toru(TU, -5 + i * 1.1, h(-3, 15) + .8, 15 + (i % 2) * .25, .07, .09, .14);
      { const x = 3.5, z = -16, g = h(x, z); for (const s of [-1.1, 1.1]) kast(x + s - .09, z - .09, x + s + .09, z + .09, -.3, 1.6, TU); kast(x - 1.1, z - .07, x + 1.1, z + .07, .75, 1.3, PU); for (const s of [-.55, 0, .55]) P.kast(0x1c1410, x + s - .12, g + .92, z + .072, x + s + .12, g + 1.14, z + .08);
        silt('HÄBIPOST', x, g + 1.85, z, 0, 1.6);
        tegu('pakk', x, z + 1.2, 'Pane käed pakku', () => { const g2 = G(), n = o.pakk = (o.pakk || 0) + 1; g2.say(g2.P, ['lase lahti', 'ma ei teinud midagi', 'kael on kange'][(n - 1) % 3], 2.2); hiljem(2.3, () => g2.say(sepp, K.pick(['seisa, seisa', 'see oli õlle eest', 'munad on laadalt otsas']), 2.4)); if (n == 1) g2.add(40, 'proovisid häbiposti'); }); }
      for (const [x, z, t] of [[-11, 18, 0], [-9.8, 18.4, 0], [-10.4, 18.1, .6], [-11.5, -13, 0]]) kast(x - .55, z - .35, x + .55, z + .35, t ? t : -.2, t ? t + .55 : .6, OLG);
      for (const [x, z] of [[12.6, -11], [13.2, -10], [-11.6, 3], [-11.4, 4]]) { const g = h(x, z); toru(PU, x, g - .1, z, .45, .45, 1.1, 10); toru(RA, x, g + .2, z, .47, .47, .07, 10); toru(RA, x, g + .75, z, .47, .47, .07, 10); K.ring(x, z, .5, g - 1, g + 1.1); }
      { const x = 6, z = 17, g = h(x, z); kast(x - 1.2, z - .7, x + 1.2, z + .7, .55, .65, PU); for (const s of [-.75, .65]) kast(x - 1.2, z + s, x + 1.2, z + s + .1, .65, 1, TU, false); for (const s of [-.85, .85]) { const w = K.mesh(new T.TorusGeometry(.45, .07, 5, 12), K.mat(TU), x - .5, g + .5, z + s); } P.kast(TU, x + 1.2, g + .5, z - .05, x + 2.6, g + .6, z + .05); K.takista(x - 1.2, g - 1, z - .9, x + 1.2, g + 1, z + .9); }
      const kanad = [[1, -4, 0xf0ead8], [3, -1, 0x9a5a2a], [-2, -10, 0x3a3230]].map(([x, z, c], i) => { const k = new T.Group(), osa = (geo, col, a, b, d) => { const m = new T.Mesh(geo, K.mat(col)); m.position.set(a, b, d); k.add(m); }; osa(new T.SphereGeometry(.16, 8, 6), c, 0, .24, 0); osa(new T.SphereGeometry(.08, 6, 5), c, 0, .42, .14); osa(new T.ConeGeometry(.03, .08, 4), 0xd89a20, 0, .41, .24); osa(new T.BoxGeometry(.03, .06, .08), 0xc02a2a, 0, .51, .13); osa(new T.BoxGeometry(.02, .12, .02), 0xd89a20, -.05, .06, 0); osa(new T.BoxGeometry(.02, .12, .02), 0xd89a20, .05, .06, 0); K.g.add(k); K.lahti(k); return { k, x, z, i }; });
      let hirm = 0; K.tick((dt, t) => { hirm = Math.max(0, hirm - dt); for (const q of kanad) { const s = t * (hirm ? 2.2 : .35) + q.i * 2, x = q.x + Math.sin(s) * 1.5, z = q.z + Math.sin(s * 1.7) * 1.1; q.k.position.set(x, h(q.x, q.z) + (hirm ? Math.abs(Math.sin(t * 8 + q.i)) * .25 : 0), z); q.k.rotation.y = Math.atan2(Math.cos(s) * 1.5, Math.cos(s * 1.7) * 1.87); } });
      tegu('kana', 1.5, -4, 'Hirmuta kanu', () => { const g = G(); hirm = 3; g.say(g.P, 'KŠŠ', 1.4); hiljem(.6, () => g.toast('KOOT KOOT KOOT')); if (!o.kana) { o.kana = 1; g.add(30, 'ajasid kanad lendu'); } }, 2.2);
      P.lopp();
    },
    tapp: []
  });
}
