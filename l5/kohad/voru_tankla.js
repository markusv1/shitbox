// The petrol station of level 2 again, on the main road before Võru: road.js's own numbers (+z along the road, the station on -x), the shop with the sliding door, till and clerk, coolers, baskets, car wash, WC, the beer truck.
{
  const T = THREE, PI = Math.PI;
  const WH = 0xeef0f2, BL = 0x1c4a9c, OR = 0xf07c1e, DK = 0x2b2a2e, GY = 0x9da2a8, PUU = 0x85522c, PUNANE = 0xd6342c, MUST = 0x151517;
  const HIND = [['beer', 'õlu', 2], ['laua', 'Laudur', 5], ['monster', 'Monster', 3], ['longero', 'longero', 3]];
  const RAHA = [[-42.6, 5], [-37, 27.2], [-41.2, -21.7], [-16.8, -31], [-46, 20]];
  const SILDID = { statoil: [0, 0, 512, 96], hinnad: [0, 100, 256, 356], vedu: [260, 100, 252, 44], kassa: [260, 148, 150, 34], wc: [414, 148, 96, 48], pesu: [260, 200, 252, 38], n95: [260, 242, 64, 46], korvid: [260, 292, 252, 88], kaart: [260, 386, 128, 64], geg: [392, 386, 120, 74], rida: [0, 460, 512, 50] };
  function joonis(g) {
    const t = (k, txt, bg, fg, fs) => { const [x, y, w, h] = SILDID[k]; g.fillStyle = bg; g.fillRect(x, y, w, h); g.fillStyle = fg; g.font = `${fs}px "Lilita One",sans-serif`; g.textBaseline = 'middle'; const l = txt.split('\n'); l.forEach((r, i) => g.fillText(r, x + w / 2, y + h * (i + .54) / l.length, w - 8)); };
    t('statoil', 'STATOIL', '#1c4a9c', '#fff', 82); t('vedu', 'ÕLU VEDU', '#e8e4d8', '#a3271f', 40); t('kassa', 'KASSA', '#f07c1e', '#fff', 30); t('wc', 'WC', '#f3f1ea', '#222', 40); t('pesu', 'AUTOPESU', '#f07c1e', '#fff', 34); t('n95', '95', '#10141c', '#9fe07a', 36); t('korvid', 'POEKORVID', '#f07c1e', '#fff', 46);
    t('kaart', 'SAA TASUTA\nVANGLAST\nVÄLJA', '#f07c1e', '#3a1c05', 19); t('geg', 'OTSITAKSE\nGEG', '#f3f1ea', '#222', 24); t('rida', 'Laudur 5   õlu 2   monsu 3   longero 3', '#10141c', '#ffd23f', 30);
    g.fillStyle = '#1c4a9c'; g.fillRect(0, 100, 256, 356); g.fillStyle = '#fff'; g.font = '54px "Lilita One",sans-serif'; g.fillText('STATOIL', 128, 165, 240); g.fillStyle = '#ffd23f'; g.font = '46px "Lilita One",sans-serif'; g.fillText('95   69.69', 128, 250, 236); g.fillText('D   42.00', 128, 325, 236); g.fillText('ÕLU   2 €', 128, 400, 236);
  }
  function valis(K) {
    const G = K.G, c = (col, o) => K.mat(col, o), kast = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = () => G.P;
    const sise = col => c(col, { emissive: new T.Color(col).multiplyScalar(.22).getHex() });
    const atlas = K.tex(512, 512, joonis); atlas.emissiveIntensity = .3;
    const silt = (k, w, h, x, y, z, a, p) => { const [sx, sy, sw, sh] = SILDID[k], q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (sx + u.getX(i) * sw) / 512, 1 - (sy + (1 - u.getY(i)) * sh) / 512); const m = K.mesh(q, atlas, x, y, z, p); m.rotation.y = a; return m; };
    const toru = (r0, r1, h, n, col, x, y, z, p) => K.mesh(K.cyl(r0, r1, h, n), typeof col == 'number' ? c(col) : col, x, y, z, p);
    const koht = () => G.W.kohalik(K.raam, P().p.x, P().p.z), maas = () => !P()?.sc && !P()?.car;
    const autoKohal = () => G.car?.p ? G.W.kohalik(K.raam, G.car.p.x, G.car.p.z) : [999, 999];
    const sober = () => { const l = (G.crew || []).filter(g => g.m?.g.visible && g.p && g.p.distanceTo(P().p) < 16); return l.length ? G.pick(l) : null; }, hyyab = (t, s = 2.6) => G.say(sober() || P(), t, s);
    const ring = (k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
    const tegu = (id, x, z, label, fn, r = 1.4, on) => K.tegu({ id, x, z, r, label, fn, on: () => maas() && (!on || on()) });
    kast(-50, -.45, -39, -6, .02, 39, 0x54565b, false); K.pind(-50, -39, -6, 39, .02);
    for (let i = 0; i < 6; i++) kast(-27.8, .02, -15.26 + i * 3, -22.8, .028, -15.14 + i * 3, 0xf2f2ea, false);
    kast(-22, 4.9, -10, -10, 5.7, 10, WH); kast(-22.1, 5.1, -10.1, -9.9, 5.35, 10.1, OR, false); kast(-21.6, 4.86, -9.6, -10.4, 4.9, 9.6, c(0x444444, { emissive: 0xbbb8a8 }), false);
    for (const q of [-7, 7]) kast(-16.25, 0, q - .25, -15.75, 4.9, q + .25, WH);
    for (const q of [-4, 4]) {
      kast(-16.7, 0, q - 1.7, -15.3, .15, q + 1.7, GY, false); for (const s of [-.8, .8]) { kast(-16.4, .1, q + s - .35, -15.6, 1.9, q + s + .35, s < 0 ? BL : OR); silt('n95', .5, .35, -15.59, 1.45, q + s, PI / 2); silt('n95', .5, .35, -16.41, 1.45, q + s, -PI / 2); kast(-15.62, .7, q + s - .12, -15.52, 1.1, q + s + .12, DK, false); }
      tegu('tankur' + q, -15, q, 'Uuri tankurit', () => { G.fx('click'); hyyab(ring('tankur', ['küttekulu null', '95 on 69.69 v', 'opel ei joo nii kallist', 'diisel on odavam kui õlu v'])); });
    }
    silt('statoil', 9, 1.5, -9.88, 5.3, 0, PI / 2); for (const s of [-1, 1]) silt('statoil', 8, 1.4, -16, 5.3, s * 10.12, s > 0 ? 0 : PI);
    kast(-10.8, -.3, -29.7, -10.4, 8, -29.3, GY); kast(-8, -.3, -29.7, -7.6, 8, -29.3, GY); kast(-11.1, 3, -29.75, -7.3, 8.2, -29.25, BL);
    for (const s of [0, 1]) silt('hinnad', 3.7, 5.1, -9.2, 5.6, -29.5 + (s ? .27 : -.27), s ? 0 : PI);
    tegu('hinnad', -9.2, -28.4, 'Vaata hindu', () => hyyab(ring('hind', ['95 kuuskümmend üheksa v', 'õlu kaks eurot, normaalne', 'kes selle eest maksab'])), 2);
    const F = -28, B = -40, H = 3.6, klaas = c(0xa8d4e8, { transparent: true, opacity: .26, depthWrite: false, side: T.DoubleSide });
    kast(B, 0, -9, F, .06, 9, sise(0xd8d4c8), false); K.pind(B, -9, F, 9, .06);
    kast(B - .2, 0, -9.2, B, H, 9.2, sise(WH)); kast(B, 0, -9.2, F, H, -9, sise(WH)); kast(B, 0, 9, F, H, 9.2, sise(WH)); kast(B - .4, H, -9.4, F + .4, H + .35, 9.4, DK);
    kast(B + .05, H - .06, -8.95, F - .1, H - .01, 8.95, c(0x111111, { emissive: 0xd8d5ca }), false);
    kast(F + .1, H - .1, -9.45, F + .55, H + .9, 9.45, BL, false); silt('statoil', 8, 1, F + .57, H + .42, 0, PI / 2);
    for (const [a, b] of [[-9, -1.4], [1.4, 9]]) { kast(F - .1, 0, a, F + .1, .7, b, BL, false); K.takista(F - .1, 0, a, F + .1, H, b); kast(F - .03, .7, a, F + .03, H - .1, b, klaas, false); for (let q = a; q <= b + .01; q += (b - a) / 3) kast(F - .08, .7, Math.min(b - .1, q), F + .08, H - .1, Math.min(b, q + .1), WH, false); }
    kast(F - .1, 2.6, -1.4, F + .1, H, 1.4, WH);
    const uksed = [-1, 1].map(s => K.lahti(K.mesh(new T.BoxGeometry(.05, 2.5, 1.36), klaas, F, 1.3, s * .7)));
    kast(-33.5, 0, 4.6, -32.7, 1.05, 8.4, OR); kast(-33.6, 1.05, 4.5, -32.6, 1.12, 8.5, WH, false); kast(-33.4, 1.12, 5.6, -32.9, 1.5, 6.2, DK, false); silt('kassa', 2.4, .5, -32.68, .6, 6.5, PI / 2); silt('rida', 4.6, .7, -39.98, 2.9, 6.5, PI / 2);
    const myyja = K.inimene({ x: -34.4, y: .06, z: 6.5, a: PI / 2, pose: 'seisab', nimi: 'müüja', look: { woman: false, hair: 0x8a4a2a, stache: true, belly: .3, top: OR, bottom: 0x2b3a55, age: 38 }, jutt: ['kilekotti vaja?', 'dokument on? nali', 'tsekki soovid?', 'kes roolis on?', 'veel midagi?'] });
    const VARV = [0xe0452f, 0xf3c22b, 0x3f8f45, 0x1f6fc4, 0xf2951f, 0xf3f1ea];
    for (const q of [-6.6, -3.4]) { kast(-37, 0, q - .4, -31, 1.7, q + .4, sise(GY)); for (let i = 0; i < 26; i++) for (const s of [-.42, .42]) kast(-36.86 + (i % 13) * .45, i < 13 ? .6 : 1.2, q + s - .1, -36.54 + (i % 13) * .45, i < 13 ? .9 : 1.5, q + s + .1, sise(VARV[i * 7 % 6]), false); }
    kast(-39.9, 0, -8.6, -39.45, 2.7, 3, sise(0xdff2ff)); K.takista(-39.45, 0, -8.6, -39.05, 2.7, 3); kast(-39.45, 0, -8.6, -39.05, .15, 3, sise(WH), false); kast(-39.45, 2.55, -8.6, -39.05, 2.7, 3, sise(WH), false);
    for (let i = 1; i < 4; i++) kast(-39.45, .1 + i * .55, -8.5, -39.05, .14 + i * .55, 2.9, sise(GY), false);
    for (let n = 0; n <= 4; n++) kast(-39.1, 0, -8.6 + n * 2.9 - .03, -39.04, 2.7, -8.6 + n * 2.9 + .03, WH, false);
    [[0xd8b23a, .07, .24], [0x6fc4d8, .065, .25], [0xbfe0d0, .07, .26], [0x1d241d, .08, .3]].forEach(([col, r, h], n) => { for (let i = 0; i < 4; i++) for (let q = 0; q < 4; q++) { const y = .15 + i * .55, z = -8 + (n * 4 + q) * .7; toru(r, r, h, 7, sise(col), -39.22, y + h / 2, z); if (n == 2) toru(.022, .03, .12, 6, sise(PUNANE), -39.22, y + h + .06, z); else if (n == 3) kast(-39.14, y + .08, z - .03, -39.13, y + .22, z + .03, sise(0x4fd83a), false); } });
    kast(-33.4, 0, .2, -32.6, .5, 1, BL);
    for (let i = 0; i < 5; i++) { const y = .52 + i * .1, col = i % 2 ? 0xc22b24 : 0xe23a30; kast(-33.32, y, .3, -32.68, y + .03, .9, col, false); for (const [x0, z0, x1, z1] of [[-33.35, .27, -33.32, .93], [-32.68, .27, -32.65, .93], [-33.35, .27, -32.65, .3], [-33.35, .9, -32.65, .93]]) kast(x0, y, z0, x1, y + .24, z1, col, false); }
    kast(-33.04, 0, 1.02, -32.96, 2.5, 1.1, GY, false); kast(-33.03, 1.95, -.2, -32.97, 2.55, 1.4, OR, false); for (const s of [-1, 1]) silt('korvid', 1.6, .56, -33 + s * .04, 2.25, .6, s * PI / 2);
    const korvN = () => (K.o.korv || []).length; let autoLahedal = false;
    for (const [k, n, h] of HIND) tegu('osta_' + k, -32.1, 6.5, `Osta ${n} ${h} €`, () => {
      if (K.o.korv && korvN() >= 12) return G.toast('Korv on täis', 'bad');
      if (!G.maksa(h)) { G.say(myyja, G.pick(['raha pole, juua pole', 'võlgu ei anna']), 2.4); G.toast('Raha on puudu. Otsi tankla ümbert viiekaid', 'bad'); K.o.raha = 0; return; }
      if (K.o.korv) K.o.korv.push(k); else G.take(k); G.toast(`-${h} €  ${n}`); G.say(myyja, G.pick(['palun', 'veel midagi?', 'kilekotti vaja?', 'dokument on? nali', 'tsekki soovid?', 'kes roolis on?']), 2.4);
    }, 2.1);
    tegu('korv', -32.1, .6, () => K.o.korv ? 'Pane korv tagasi' : 'Võta poekorv', () => { if (K.o.korv) { if (korvN()) return G.toast('Korvis on joogid sees', 'bad'); delete K.o.korv; } else { K.o.korv = []; G.toast('Poekorv käes, joogid lähevad sinna', 'huge'); } G.fx('pick'); }, 1.7);
    const pagas = tegu('pagas', -26, -2, () => `Pane joogid autosse (${korvN()})`, () => {
      const n = korvN(); if (!n) return; (G.pagas ||= []).push(...K.o.korv); delete K.o.korv; G.fx('clank'); const oli = K.o.viidud || 0; K.o.viidud = oli + n; G.add(100 * n, n > 1 ? `${n} jooki autos` : 'jook autos');
      if (K.o.viidud < 5) { hyyab('TOO JUURDE'); G.toast(`Too rohkem juua, autos ${K.o.viidud}/5`, 'huge'); } else if (oli < 5) { hyyab('nüüd saab hakata', 3); G.add(500, 'poistel on juua'); }
    }, 2.2, () => korvN() > 0 && autoLahedal);
    kast(-38, 0, 18, -28, 4, 18.25, WH); kast(-38, 0, 24.75, -28, 4, 25, WH); kast(-38.2, 4, 17.8, -27.8, 4.4, 25.2, BL); silt('pesu', 5.4, .8, -27.78, 4.2, 21.5, PI / 2);
    const harjad = [19.25, 23.75].map(q => { const g = K.lahti(new T.Group()); g.position.set(-33, 1.6, q); K.g.add(g); toru(.38, .38, 3, 9, 0xd8402f, 0, 0, 0, g); for (let i = 0; i < 6; i++) K.mesh(new T.BoxGeometry(.1, 2.8, 1.1), c(0xe86a4a), 0, 0, 0, g).rotation.y = i * PI / 6; return g; });
    let pesu = 0, piisk = 0;
    const peseb = () => { const [x, z] = autoKohal(); return x > -39 && x < -27 && z > 18 && z < 25; };
    tegu('pesu', -28.2, 21.5, () => peseb() ? 'Pese auto ära, 3 €' : 'Käi pesust läbi', () => {
      if (peseb()) { if (!G.maksa(3)) return G.say(P(), 'raha pole, opel jääb mustaks', 2.4); pesu = 7; G.fx('splash'); hyyab(ring('pesu', ['opel läigib esimest korda', 'aknad kinni rsk', 'rooste tuleb välja'])); G.hiljem(7, () => G.add(150, 'auto sai puhtaks')); }
      else { pesu = 5; G.fx('splash'); G.say(P(), ring('pesu2', ['too auto siia sisse', 'harjad on näljased', 'ma pesen ennast ka ära v']), 2.4); }
    }, 2.6);
    for (const [z0, z1] of [[-15.2, -15], [-18, -17.8]]) kast(-39.6, 0, z0, -36.6, 2.6, z1, PUU);
    kast(-39.8, 0, -18, -39.6, 2.6, -15, PUU); kast(-39.9, 2.6, -18.1, -36.4, 2.75, -14.9, DK); silt('wc', 1, .5, -37.4, 2.1, -14.98, 0); silt('wc', 1, .5, -36.38, 2.67, -16.5, PI / 2); toru(.25, .2, .45, 10, 0xf3f1ea, -39, .25, -16.4); K.ring(-39, -16.4, .28);
    tegu('wc', -38.3, -16.4, 'Kasuta peldikut', () => { const q = G.varu.nupud; if (q) q.kusi = 0; G.fx('splash'); G.say(P(), ring('wc', ['ohh, kergem', 'prilllaud on jääs', 'paber on otsas', 'keegi on seinale kirjutanud GEG']), 2.4); G.add(20, 'käisid peldikus'); }, 1.2);
    for (const [q, m] of [[-22.6, 0x3f7a45], [-20.8, 0x2f5f9a]]) { kast(-39.2, .1, q - .75, -37.8, 1.5, q + .75, m); kast(-39.25, 1.5, q - .8, -37.75, 1.62, q + .8, DK, false); }
    tegu('prygi', -37.1, -21.7, 'Sobra prügikastis', () => { G.fx('clank'); G.say(P(), ring('prygi', ['tühi purk', 'keegi sõi siin viineri', 'pandita pudel, petukas']), 2.4); }, 1.2);
    K.takista(-27.5, 0, 10.2, -26.3, 1.7, 12.6); for (let i = 0; i <= 8; i++) for (const x of [-27.5, -26.3]) kast(x - .015, 0, 10.2 + i * .3 - .015, x + .015, 1.7, 10.2 + i * .3 + .015, 0xb9c0c5, false); for (const y of [.06, .9, 1.7]) kast(-27.52, y - .02, 10.18, -26.28, y + .02, 12.62, 0xb9c0c5, false);
    for (let i = 0; i < 6; i++) toru(.2, .2, 1.1, 9, 0xe8b52f, -27.2 + (i % 2) * .6, .6, 10.6 + (i >> 1) * .75);
    tegu('gaas', -25.4, 11.4, 'Koputa gaasiballooni', () => { G.fx('clank'); hyyab(ring('gaas', ['ära näpi, plahvatab', 'see on täis', 'saunas läheks ära'])); }, 1.3);
    const kumm = (x, y, z) => { const m = K.mesh(new T.TorusGeometry(.32, .14, 6, 11), c(MUST), x, y, z); m.rotation.x = PI / 2; };
    for (let i = 0; i < 4; i++) kumm(-22, .16 + i * .27, 28.6); for (let i = 0; i < 2; i++) kumm(-22.9, .16 + i * .27, 28.2); K.ring(-22, 28.6, .5, 0, 1.2); K.ring(-22.9, 28.2, .46, 0, .5); K.iste(-22.9, 28.2, PI / 2, { h: .55 });
    kast(-20.4, .7, -36, -17.9, 3.7, -25, 0xe8e4d8); kast(-20.3, .5, -24.8, -18, 3, -22.4, 0xd6342c); kast(-20.1, 1.7, -22.42, -18.2, 2.7, -22.36, DK, false);
    for (const x of [-20.2, -18.1]) for (const z of [-34.5, -33.4, -26.4, -23.5]) toru(.5, .5, .35, 12, MUST, x, .5, z).rotation.z = PI / 2;
    K.takista(-20.4, 0, -36, -17.9, .7, -22.4); for (const s of [0, 1]) silt('vedu', 8, 1.4, s ? -17.88 : -20.42, 2.3, -30.5, s ? PI / 2 : -PI / 2);
    tegu('vedu', -16.8, -29, 'Koputa õlu veokile', () => { G.fx('hit'); hyyab(ring('vedu', ['see kõik on meile v', 'uks on lukus, raisk', 'juht magab, võtame veoki', 'ma elan nüüd siin'])); G.add(5, 'kuulasid kuidas õlu loksub'); }, 1.8);
    const mynt = RAHA.map(([x, z], i) => { const g = K.lahti(new T.Group()); g.position.set(x, .45, z); K.g.add(g); toru(.22, .22, .05, 12, c(0xf3c22b, { emissive: 0x6a5200 }), 0, 0, 0, g).rotation.x = PI / 2; tegu('raha' + i, x, z, 'Võta raha', () => { K.o.raha = (K.o.raha || 0) | 1 << i; G.eur += 5; G.fx('cash'); G.add(50, 'leidsid viieka'); }, 1.6, () => !((K.o.raha || 0) >> i & 1)); return g; });
    const kaart = K.lahti(new T.Group()); kaart.position.set(-41.3, .42, 14); kaart.rotation.set(-.25, -PI / 2, 0, 'YXZ'); K.g.add(kaart); for (const s of [0, 1]) silt('kaart', 1, .5, 0, 0, s ? .012 : -.012, s ? 0 : PI, kaart);
    tegu('kaart', -41.3, 14, 'Võta oranž kaart', () => { K.o.kaart = 1; G.add(200, 'saa tasuta vanglast välja'); G.toast('Seda võib vaja minna', 'huge'); G.fx('cash'); }, 2, () => !K.o.kaart);
    silt('geg', 1.1, .7, F + .12, 1.6, 2.6, PI / 2);
    tegu('geg', -27.1, 2.6, 'Loe kuulutust', () => { const n = G.pick(['geg', 'greg', 'grego', 'gergor']); hyyab(ring('geg', [`võta ${n} peale`.toUpperCase(), 'OU GREGO SEISAB TEE ÄÄRES', 'keegi pole ta nimes kindel', 'ta on järgmise ristmiku juures'])); }, 1.3);
    K.tick((dt, t) => {
      const p = P(); if (!p) return; const [x, z] = koht(), lahti = Math.abs(z) < 3 && x > -31 && x < -25; uksed.forEach((d, i) => { const s = i ? 1 : -1; d.position.z += (s * (lahti ? 2.02 : .7) - d.position.z) * Math.min(1, dt * 6); });
      mynt.forEach((g, i) => { g.visible = !((K.o.raha || 0) >> i & 1); g.rotation.y += dt * 1.4; }); kaart.visible = !K.o.kaart;
      const a = autoKohal(); if (Math.hypot(a[0], a[1]) < 90 && G.car) { const k = G.W.kohalik(K.raam, G.car.p.x - Math.sin(G.car.face) * 2.5, G.car.p.z - Math.cos(G.car.face) * 2.5); pagas.x = k[0]; pagas.z = k[1]; autoLahedal = true; } else autoLahedal = false;
      if (pesu > 0) { pesu -= dt; harjad.forEach((h, i) => { h.rotation.y += dt * (i ? -5 : 5); h.position.z = (i ? 23.75 : 19.25) + (i ? -1 : 1) * Math.max(0, Math.sin(t * .9)) * 1.1; }); if ((piisk -= dt) < 0) { piisk = .12; const [X, Z] = K.linna(-33 + (G.rnd(-3, 3)), 21.5 + G.rnd(-2, 2)); G.puff(G.V(X, K.raam.y + 3.4, Z), 4, 0xbfe4f2, { sp: 1.4, up: .4, g: 9, s: .08, life: .7 }); } }
    });
  }
  Koht({ id: 'voru_tankla', nimi: 'Statoil Võru maanteel', x: 131222.4, z: 169747.2, a: 1.314, r: 56, kaugus: 420, etak: [], takso: [131222.4, 169747.2, 1.314], valis });
}
