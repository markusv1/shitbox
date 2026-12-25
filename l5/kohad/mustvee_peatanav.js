// Mustvee pikk peatänav (Tartu tn) ja sibulaletid: a row of market stalls with onion braids, barrel pickles, honey and dried mushrooms, a samovar table, the old bicycle and the street signs. Frame: beside the road south of it, +z to the road, +x west along the street.
{
  const T = THREE, PI = Math.PI, X = 127761.7, Z = 61130.9;
  const PUU = 0x8a6440, HELE = 0xc09460, TUME = 0x3a3630, SIB = 0xc8762a, PUN = 0x8a2a5a, ROH = 0x4a7a34, VA = 0xf0ece0;
  let SILT;
  const sildid = K => SILT ||= K.tex(512, 320, g => { const R = ['SIBULAD', 'SOOLAKURK', 'MESI JA SEENED', 'TEE SAMOVARIST', 'TARTU TÄNAV']; R.forEach((t, i) => { g.fillStyle = i == 4 ? '#1f4a66' : '#efe2bc'; g.fillRect(0, i * 64, 512, 64); g.fillStyle = i == 4 ? '#f4f0e0' : '#5a2a10'; g.font = 'bold 44px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 64 + 34, 490); }); });

  Koht({
    id: 'mustvee_peatanav', nimi: 'Mustvee peatänav', x: X, z: Z, a: 2.57, r: 26, kaugus: 300, takso: [127766, 61124.3, 1.0],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G;
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const geo = (g, c, x, y, z, ry = 0, rz = 0) => { const m = K.mesh(g, M(c), x, y, z); m.rotation.set(0, ry, rz); return m; };
      const toru = (x, z, y0, y1, r0, r1, c, n = 10) => geo(new T.CylinderGeometry(r1, r0, y1 - y0, n), c, x, (y0 + y1) / 2, z);
      const SG = new T.SphereGeometry(.085, 7, 5), sibul = (x, y, z, c = SIB, s = 1) => geo(SG, c, x, y, z).scale.set(s, s * .85, s);
      const silt = (i, w, x, y, z, ry = 0) => { const q = new T.PlaneGeometry(w, w / 8), uv = q.attributes.uv; for (let k = 0; k < 4; k++) uv.setY(k, 1 - (i + 1 - uv.getY(k)) / 5); const m = K.mesh(q, sildid(K), x, y, z); m.rotation.y = ry; };
      const lett = (x, i, kate) => { const h = maa(x, 0);
        box(x - 1.5, h + .9, -.4, x + 1.5, h + .98, .5, HELE); box(x - 1.45, h - .3, -.35, x + 1.45, h + .9, .4, PUU, true);
        for (const q of [-1.55, 1.48]) for (const z of [-1.1, .5]) box(x + q, h - .3, z, x + q + .07, h + 2.45, z + .07, TUME);
        const k = geo(new T.BoxGeometry(3.5, .08, 2.1), kate, x, h + 2.52, -.3); k.rotation.x = .14; for (let j = 0; j < 8; j++) box(x - 1.75 + j * .44, h + 2.12, .68, x - 1.53 + j * .44, h + 2.36, .7, VA); silt(i, 2.8, x, h + 2.02, .62);
        box(x - 1.55, h + 1.95, -1.08, x + 1.55, h + 2, -1.03, TUME); K.takista(x - 1.55, h - .3, -1.1, x + 1.55, h + .9, .5); return h; };
      const inime = (x, h, nimi, look, jutt) => K.inimene({ x, z: -.8, y: h, a: 0, nimi, pose: 'seisab', look, jutt });
      const ost = (id, x, h, label, hind, m, utle, p, tegi, soi = 1) => K.tegu({ id, x, z: 1.2, y: h, r: 1.1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(m, 'raha enne, kaup pärast', 2.4); if (soi) g.fx?.('gulp'); g.say(g.P, utle, 2.6); if (!o[id]) { o[id] = 1; g.add(p, tegi); } } });
      { const x = 9, h = lett(x, 0, 0x8a2a2a);
        for (let i = 0; i < 9; i++) { const q = x - 1.3 + i * .325; toru(q, -1.02, h + 1.25, h + 1.96, .012, .012, 0xc8b060, 4); for (let j = 0; j < 6; j++) sibul(q + (j % 2 ? .06 : -.06), h + 1.82 - j * .11, -1, i % 3 == 1 ? PUN : SIB); }
        for (const [q, c] of [[-.9, SIB], [0, PUN], [.9, 0xe0b050]]) { toru(x + q, .05, h + .98, h + 1.14, .28, .34, 0xa8804a); for (let i = 0; i < 13; i++) sibul(x + q + Math.sin(i * 2.4) * .045 * Math.sqrt(i) * 1.6, h + 1.16 + (i < 4 ? .08 : 0), .05 + Math.cos(i * 2.4) * .045 * Math.sqrt(i) * 1.6, c); }
        for (const q of [-2, -1.95]) toru(x + q + .1, .9 + q * .1, h, h + .5, .26, .2, 0xc8b88a);
        const m = inime(x, h, 'sibulaeit Praskovja', { top: 0x3a5a8a, hair: 0xd8d4c8, age: 70, female: 1 }, ['sibul on oma, peenar on oma, selg on ka oma', 'see hoiab terve talve', 'linnast tullakse, küsitakse hollandi oma. häbi', 'punane salatisse, kollane supi sisse', 'võta vanik, pane autosse, haiseb ilusti']);
        ost('vanik', x - .8, h, 'Osta sibulavanik (6 €)', 6, m, 'riputad peegli külge. parem kui kuusk', 90, 'ostsid sibulavaniku', 0);
        ost('sibul', x + .8, h, 'Hammusta sibulat (1 €)', 1, m, 'silmad jooksevad. TUGEV', 60, 'sõid toore sibula ära');
      }
      { const x = 4, h = lett(x, 1, 0x2a5a7a);
        for (const q of [-1, 0]) { toru(x + q, 1.15, h - .1, h + .8, .38, .38, PUU, 12); for (const y of [.1, .65]) toru(x + q, 1.15, h + y, h + y + .06, .39, .39, TUME, 12); toru(x + q, 1.15, h + .78, h + .81, .34, .34, 0x7a8a4a, 12); K.ring(x + q, 1.15, .4, h - .1, h + .8); for (let i = 0; i < 6; i++) geo(new T.CapsuleGeometry(.035, .12, 2, 6), ROH, x + q + Math.sin(i) * .2, h + .83, 1.15 + Math.cos(i * 1.7) * .2, i, PI / 2); }
        for (let i = 0; i < 8; i++) { const q = x - 1.2 + i * .33; toru(q, .1, h + .98, h + 1.26, .11, .11, i % 3 ? 0x6a8a3a : 0xb8402a, 8); toru(q, .1, h + 1.26, h + 1.3, .09, .09, 0xd8d8d0, 8); }
        const m = inime(x, h, 'kurgimees Foma', { top: 0x5a6a3a, hair: 0x6a5a4a, age: 55 }, ['tünn on vanaisa oma', 'soolvesi on tasuta, kui peavalu on', 'kurk krõmpsub, muidu pole kurk', 'naine soolab, mina müün. aus jaotus']);
        K.tegu({ id: 'kurk', x: x + .7, z: 2.2, y: h, r: 1.1, label: 'Võta soolakurk (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(m, 'no võta lusikatäis vett siis', 2.4); g.fx?.('gulp'); g.say(g.P, 'KRÕMPS', 2); if (!o.kurk) { o.kurk = 1; g.add(40, 'sõid tünnikurgi'); } } });
        K.tegu({ id: 'vesi', x: x - 1.6, z: 2, y: h, r: 1.1, label: 'Joo soolvett', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 15); g.say(g.P, 'pea läks selgeks', 2.4); if (!o.vesi) { o.vesi = 1; g.add(30, 'jõid soolvett'); } } });
      }
      { const x = -1, h = lett(x, 2, 0x6a5a2a);
        for (let i = 0; i < 6; i++) { const q = x - 1.1 + i * .28; toru(q, 0, h + .98, h + 1.2, .1, .1, 0xe8a820, 8); toru(q, 0, h + 1.2, h + 1.25, .11, .11, i % 2 ? 0xb83a30 : VA, 8); }
        for (let i = 0; i < 4; i++) { const q = x - 1.2 + i * .8; toru(q, -1.04, h + 1.55, h + 1.96, .008, .008, 0xc8b060, 4); for (let j = 0; j < 5; j++) geo(new T.ConeGeometry(.07, .06, 8), 0x7a4a2a, q, h + 1.62 + j * .07, -1.04); }
        toru(x + 1, .05, h + .98, h + 1.16, .25, .3, 0xa8804a); for (let i = 0; i < 9; i++) geo(SG, 0x6a3a20, x + 1 + Math.sin(i * 2.4) * .06 * Math.sqrt(i), h + 1.17, .05 + Math.cos(i * 2.4) * .06 * Math.sqrt(i));
        const m = inime(x, h, 'mesinik Lidia', { top: 0x9a5a2a, hair: 0x4a3020, age: 44, female: 1 }, ['mesi on kanarbikust, mesilased on tujust', 'seened korjasin ise, kohta ei ütle', 'proovi enne, nurise pärast', 'purk tagasi toomata ei loe']);
        ost('mesi', x - .5, h, 'Proovi mett (1 €)', 1, m, 'lusikas jäi suhu kinni', 30, 'proovisid Peipsi mett');
      }
      { const x = -7, h = maa(x, 0);
        toru(x, -.2, h + .74, h + .8, .75, .75, VA, 14); toru(x, -.2, h - .2, h + .74, .09, .07, TUME, 8); K.ring(x, -.2, .75, h - .2, h + .8);
        toru(x, -.2, h + .8, h + .9, .12, .08, 0xc8a040); toru(x, -.2, h + .9, h + 1.3, .2, .2, 0xc8a040, 14); toru(x, -.2, h + 1.3, h + 1.38, .2, .08, 0xc8a040, 14); toru(x, -.2, h + 1.38, h + 1.5, .05, .07, 0x9a7a30); box(x - .3, h + 1.15, -.23, x + .3, h + 1.19, -.17, 0x9a7a30);
        for (const q of [-.45, .45]) { toru(x + q, .05, h + .8, h + .92, .05, .06, VA, 8); geo(new T.TorusGeometry(.09, .025, 5, 12), 0xd8a050, x + q, h + .83, -.45).rotation.x = PI / 2; }
        for (const q of [-1.2, 1.2]) { toru(x + q, -.2, h - .1, h + .46, .2, .22, PUU); K.iste(x + q, -.2, q < 0 ? PI / 2 : -PI / 2, { h: .46, y: h }); }
        for (const q of [-1.2, 1.15]) box(x + q, h - .3, -1.7, x + q + .07, h + 2.3, -1.63, TUME); box(x - 1.2, h + 2.2, -1.7, x + 1.22, h + 2.26, -1.64, TUME); silt(3, 2.4, x, h + 2.02, -1.62);
        const m = K.inimene({ x, z: -1.2, y: h, a: 0, nimi: 'teememm Uljana', pose: 'seisab', look: { top: 0x8a3a4a, hair: 0xc8c0b0, age: 66, female: 1 }, jutt: ['samovar susiseb, jutt tuleb ise', 'kringel kuulub tee juurde', 'istu, tänav ei jookse eest', 'see on linna pikim tänav. peaaegu ainus'] });
        K.tegu({ id: 'tee', x, z: 1.2, y: h, r: 1.1, label: 'Joo teed kringliga (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(m, 'istu niisama, tee lõhn on tasuta', 2.4); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.say(g.P, 'kuum! hea!', 2.2); if (!o.tee) { o.tee = 1; g.add(40, 'jõid tänaval samovariteed'); } } });
      }
      { const x = 13, h = maa(x, .2); K.asi('jalgratas', x, .2, 0, { y: h }); box(x - .95, h + .8, .05, x - .55, h + 1.02, .35, PUU); for (let i = 0; i < 6; i++) sibul(x - .88 + (i % 3) * .13, h + 1.04, .13 + (i / 3 | 0) * .15);
        K.tegu({ id: 'kell', x, z: 1.4, y: h, r: 1.1, label: 'Helista rattakella', fn: () => { const g = G(), n = o.kell = (o.kell || 0) + 1; g.say(g.P, ['TRIN-TRIN', 'keegi ei pööra pead', 'sibulad hüppasid'][(n - 1) % 3], 2); if (n == 1) g.add(20, 'helistasid rattakella'); } }); }
      { const x = -12, h = maa(x, -.3); box(x - 1.2, h + .42, -.55, x + 1.2, h + .5, -.05, HELE); box(x - 1.2, h + .62, -.6, x + 1.2, h + 1, -.53, HELE); for (const q of [-1.1, 1]) box(x + q, h - .3, -.55, x + q + .1, h + .62, -.1, TUME); K.takista(x - 1.2, h - .3, -.6, x + 1.2, h + .48, -.05); K.iste(x, -.3, 0, { h: .5, y: h });
        const taat = K.inimene({ x: x - 1.9, z: -.4, y: h, a: .5, nimi: 'pingitaat Kuzma', pose: 'seisab', look: { top: 0x4a4a44, hair: 0xbab6ac, age: 74 }, jutt: ['autosid läks täna neli. rekord', 'tänav on pikk, jalad on lühikesed', 'üks ots on Tartu poole, teine järve', 'sinu auto teeb imelikku häält. kuulsin juba ennem'] });
        K.tegu({ id: 'liiklus', x: x + .6, z: 1.3, y: h, r: 1.1, label: 'Küsi teed', fn: () => { const g = G(), n = o.tee2 = (o.tee2 || 0) + 1; g.say(taat, ['otse on järv. vasakul ka varsti', 'kirik on seal, kuplitega. ei eksi', 'sadam on ida pool, haisu järgi'][(n - 1) % 3], 2.6); if (n == 1) g.add(20, 'küsisid Mustvees teed'); } }); }
      { const x = 15.5, h = maa(x, 3); toru(x, 3, h - .5, h + 2.9, .05, .05, TUME, 6); silt(4, 2.4, x, h + 2.75, 3.06); silt(4, 2.4, x, h + 2.75, 2.94, PI); K.ring(x, 3, .1, h - .5, h + 2.9);
        K.tegu({ id: 'silt', x: x - .8, z: 3, y: h, r: 1, label: 'Loe tänavasilti', fn: () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['Tartu tänav. Tartust kaugel', 'maja number seitse ja siis veel'][(n - 1) % 2], 2.4); if (n == 1) g.add(10, 'lugesid tänavasilti'); } }); }
    }
  });
}
