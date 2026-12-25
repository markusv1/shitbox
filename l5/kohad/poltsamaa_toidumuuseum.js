// Põltsamaa toidumuuseum in the castle's wine cellar wing: old mustard tubes, jam jars, space food in tubes, a filling machine and a tasting table. Frame: its door in the yard wall, +x out into the castle yard. The house itself is built by poltsamaa_loss.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PU = 0x7a5432, TU = 0x45301e, KL = 0xbfd8dc, ME = 0xaab2b8, VA = 0xece8da, KU = 0xd8a830, PN = 0x8a2a2c;
  const NIMED = ['TOIDUMUUSEUM · 2. korrus, vist', 'SINEP 1960', 'MOOSID', 'KOSMOSETOIT', 'DEGUSTEERIMINE', 'TUUBIMASIN', 'PELIX SINEP'];
  let PILT;
  const sildid = K => PILT ||= K.tex(512, 448, g => { NIMED.forEach((s, i) => { const y = i * 64; g.fillStyle = i == 6 ? '#e8b818' : '#f0e6c8'; g.fillRect(0, y, 512, 64); g.strokeStyle = '#4a2a18'; g.lineWidth = 6; g.strokeRect(3, y + 3, 506, 58); g.fillStyle = i == 6 ? '#8a1c10' : '#3a2010'; g.font = 'bold 38px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, y + 34, 488); }); });
  const Kit = K => {
    const M = c => K.mat(c);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const kast = (c, w, h, d, x, y, z, ry = 0) => pane(new T.BoxGeometry(w, h, d), c, x, y, z, 0, ry);
    const silt = (i, w, h, x, y, z, ry = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 448 - (i + 1) * 64) / 448); return pane(q, sildid(K), x, y, z, 0, ry); };
    const tuub = (x, y, z, s, c = KU, ry = 0) => { pane(new T.CylinderGeometry(.5 * s, .5 * s, 1.6 * s, 10, 1).scale(1, 1, .7), c, x, y + .95 * s, z, 0, ry); kast(c, 1.05 * s, .22 * s, .14 * s, x, y + .1 * s, z, ry); pane(new T.CylinderGeometry(.22 * s, .46 * s, .3 * s, 10), ME, x, y + 1.9 * s, z); pane(new T.CylinderGeometry(.18 * s, .18 * s, .26 * s, 8), PN, x, y + 2.18 * s, z); };
    const purk = (x, y, z, s, c) => { pane(new T.CylinderGeometry(.4 * s, .4 * s, .8 * s, 10), c, x, y + .4 * s, z); pane(new T.CylinderGeometry(.34 * s, .34 * s, .14 * s, 10), ME, x, y + .86 * s, z); pane(new T.CylinderGeometry(.46 * s, .46 * s, .06 * s, 10), 0xd8d0c0, x, y + .8 * s, z); kast(VA, .02 * s, .3 * s, .4 * s, x + .4 * s, y + .4 * s, z); };
    return { M, pane, kast, silt, tuub, purk };
  };
  Koht({
    id: 'poltsamaa_toidumuuseum', nimi: 'Põltsamaa toidumuuseum', x: 72155.2, z: 84664.15, a: -.675, r: 8, kaugus: 250, takso: [72167.0, 84712.2, -0.68],
    valis(K) {
      const G = () => K.G, o = K.o, { M, pane, kast, silt, tuub, purk } = Kit(K);
      kast(TU, .1, 2.8, 2.3, .06, 1.4, 0); kast(0x2e4a32, .1, 2.55, 1.9, .1, 1.28, 0); kast(TU, .04, 2.5, .08, .17, 1.28, 0); for (const z of [-.45, .45]) { kast(KL, .04, .9, .55, .17, 1.7, z); kast(KU, .08, .16, .06, .2, 1.1, z * .25); }
      silt(0, 3.6, .45, .12, 3.25, 0, H2); kast(PN, .9, .08, 2.6, .5, 2.9, 0);
      kast(0x8c867a, 1, .2, 1, .75, .1, 2.6); tuub(.75, .2, 2.6, .85, KU, H2); silt(6, .9, .24, 1.11, 1.1, 2.6, H2); K.ring(.75, 2.6, .5, 0, 2.3);
      kast(0x8c867a, 1.1, .2, 1.1, .75, .1, -3); purk(.75, .2, -3, 1.25, 0xa81830); K.ring(.75, -3, .55, 0, 1.6);
      K.tegu({ id: 'hiid', x: 2.2, z: 2.6, r: 1.3, label: 'Pigista hiigeltuubi', fn: () => { const g = G(), n = o.hiid = (o.hiid || 0) + 1; g.fx?.('swing'); g.say(g.P, ['ei pigistu. betoonsinep', 'selle täis saaks terve vald', 'kork on kõrgemal kui mina'][(n - 1) % 3], 2.6); if (n == 1) g.add(20, 'pigistasid hiigeltuubi'); } });
      K.tegu({ id: 'moos', x: 2.2, z: -3, r: 1.3, label: 'Koputa moosipurki', fn: () => { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['kõmm. maasikas', 'seest keegi ei vasta', 'kaas on kinni. nagu alati']), 2.4); } });
      K.uks(0, 0, H2, { to: 'saal', label: 'Astu toidumuuseumisse', w: 1.9 });
    },
    sees: {
      saal: { h: 3.4, valgus: { taevas: 0xfff0d8, maa: 0x6a5440, jou: .9 }, tee(K) {
        const G = () => K.G, o = K.o, { M, pane, kast, silt, tuub, purk } = Kit(K), X0 = -11.5, X1 = 0, Z0 = -7, Z1 = 7, H = 3.4;
        const V = (x, y, z) => { const [X, Z] = K.linna(x, z); return G().V(X, K.g.position.y + y, Z); };
        K.pind(X0, Z0, X1, Z1, 0);
        for (let i = 0; i < 16; i++) kast(i % 2 ? 0x8a6a48 : 0x7e5f40, (X1 - X0) / 16, .06, Z1 - Z0, X0 + (i + .5) * (X1 - X0) / 16, -.03, 0);
        kast(VA, X1 - X0, .1, Z1 - Z0, (X0 + X1) / 2, H + .05, 0); for (const z of [-4, 0, 4]) kast(TU, X1 - X0, .18, .22, (X0 + X1) / 2, H - .09, z);
        for (const [x, z, w, d] of [[X0 - .1, 0, .2, 14.4], [X1 + .1, 0, .2, 14.4], [(X0 + X1) / 2, Z0 - .1, 11.5, .2], [(X0 + X1) / 2, Z1 + .1, 11.5, .2]]) { K.box(x - w / 2, 0, z - d / 2, x + w / 2, H, z + d / 2, M(0xd8ccae)); kast(0x6a4a34, w > 1 ? w : .24, 1, d > 1 ? d : .24, x, .5, z); }
        kast(TU, .08, 2.6, 2.1, -.03, 1.3, 0); kast(0x2e4a32, .08, 2.45, 1.8, -.07, 1.23, 0); kast(KU, .06, .14, .14, -.13, 1.1, -.55);
        const riiul = (x, z, w, d, y) => kast(PU, w, .06, d, x, y, z);
        for (let j = 0; j < 3; j++) { riiul(X0 + .22, -3.4, .44, 4.4, .75 + j * .65); for (let i = 0; i < 12; i++) tuub(X0 + .24, .78 + j * .65, -5.35 + i * .36, .19 + (i + j) % 3 * .02, [KU, 0xc86a1a, ME, 0xb03a20, 0x6a8a3a][(i + j * 2) % 5], H2); }
        silt(1, 2.4, .38, X0 + .03, 2.85, -3.4, H2); K.takista(X0, 0, -5.7, X0 + .5, 2.4, -1.1);
        K.tegu({ id: 'tuubid', x: X0 + 1.3, z: -3.4, r: 1.3, label: 'Uuri vanu tuube', fn: () => { const g = G(), n = o.tuubid = (o.tuubid || 0) + 1; g.say(g.P, ['1960. veel pigistatav. vist', 'keegi on keskelt pigistanud. karistus', 'see roheline on hambapasta v', 'kange. silt ka nutab'][(n - 1) % 4], 2.8); if (n == 1) g.add(30, 'uurisid vanu sinepituube'); } });
        for (let j = 0; j < 3; j++) { riiul(X0 + .22, 2.4, .44, 4.4, .75 + j * .65); for (let i = 0; i < 11; i++) purk(X0 + .24, .78 + j * .65, .45 + i * .39, .34, [0xa81830, 0xe08a20, 0x4a1a3a, 0x8aa030, 0xc03a50][(i * 2 + j) % 5]); }
        silt(2, 2.4, .38, X0 + .03, 2.85, 2.4, H2); K.takista(X0, 0, .1, X0 + .5, 2.4, 4.7);
        K.tegu({ id: 'purgid', x: X0 + 1.3, z: 2.4, r: 1.3, label: 'Loe moosipurke', fn: () => { const g = G(), n = o.purk = (o.purk || 0) + 1; g.say(g.P, ['kolmkümmend kolm. või neli', 'üks on puudu. mitte mina', 'rabarber, rabarber, RABARBER', 'see siin on käärinud. huvitav'][(n - 1) % 4], 2.6); if (n == 4) g.add(50, 'lugesid moosid üle'); } });
        kast(TU, 2.4, .9, .9, -8, .45, Z0 + .6); kast(0x16202a, 2.3, .05, .8, -8, .93, Z0 + .6); for (let i = 0; i < 6; i++) pane(new T.CylinderGeometry(.07, .07, .5, 8).scale(1, 1, .6), i % 2 ? ME : 0xd8dce0, -8.9 + i * .36, 1.01, Z0 + .6, H2, (i - 3) * .12); pane(new T.BoxGeometry(2.4, .5, .9), K.mat(KL, { transparent: true, opacity: .22 }), -8, 1.22, Z0 + .6);
        silt(3, 2.4, .38, -8, 2.3, Z0 + .03); K.takista(-9.2, 0, Z0, -6.8, 1.5, Z0 + 1.05);
        if (G()?.item) Object.assign(G().item, { kosmosetuub: { n: 'kosmosetuub', sook: 1, make: () => new T.Mesh(new T.CylinderGeometry(.04, .04, .22, 8), K.mat(ME)) }, sinepileib: { n: 'leib sinepiga', sook: 1, make: () => new T.Mesh(new T.BoxGeometry(.16, .05, .11), K.mat(0x5a3418)) }, moosisai: { n: 'sai moosiga', sook: 1, make: () => new T.Mesh(new T.BoxGeometry(.15, .06, .11), K.mat(0xa81830)) } });
        K.tegu({ id: 'kosmos', x: -8, z: Z0 + 1.9, r: 1.2, label: 'Proovi kosmosetoitu (3 €)', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(g.P, 'kosmos on kallis', 2); const n = o.kosmos = (o.kosmos || 0) + 1; g.drink('kosmosetuub'); g.say(g.P, ['borš tuubist. kaaluta olek', 'kohupiim tuubist. houston', 'see maitses nagu 1975'][(n - 1) % 3], 2.8); if (n == 1) g.add(70, 'sõid kosmonaudi lõunat'); } });
        kast(0x3a6a5a, 1.4, .9, 1.1, -3, .45, Z0 + .8); kast(0x3a6a5a, .2, 1.2, .2, -3.55, 1.5, Z0 + .5); kast(0x3a6a5a, .9, .2, .3, -3.2, 2.1, Z0 + .6); pane(new T.CylinderGeometry(.34, .1, .6, 10), ME, -2.85, 1.85, Z0 + .8); for (let i = 0; i < 4; i++) tuub(-3.5 + i * .3, .9, Z0 + 1.15, .1, KU);
        const ratas = K.lahti(new T.Group()); ratas.position.set(-2.22, .75, Z0 + .8); K.g.add(ratas); const v = new T.Mesh(new T.TorusGeometry(.3, .04, 6, 14), M(PN)); v.rotation.y = H2; ratas.add(v); for (let i = 0; i < 2; i++) { const s = new T.Mesh(new T.BoxGeometry(.04, .6, .04), M(PN)); s.rotation.x = i * H2; ratas.add(s); }
        silt(5, 2, .34, -3, 2.65, Z0 + .03); K.takista(-3.8, 0, Z0, -2.05, 2, Z0 + 1.45);
        let keerab = 0; K.tick(dt => { if (keerab > 0) { keerab -= dt; ratas.rotation.x += dt * 7; } });
        K.tegu({ id: 'masin', x: -2.8, z: Z0 + 2.3, r: 1.2, label: 'Vänta tuubimasinat', fn: () => { const g = G(), n = o.vant = (o.vant || 0) + 1; keerab = 2; g.fx?.('crank'); g.say(g.P, ['üks tuub täis', 'teine tuub. sinep põlve peal', 'kolmas läks lakke', 'masin ja mina. tiim'][(n - 1) % 4], 2.6); if (n == 3) { g.add(60, 'täitsid tuubitäie sinepit'); g.puff?.(V(-2.85, 2.3, Z0 + .8), 10, 0xd8a830); } } });
        kast(PU, 3.4, .08, 1.1, -5.6, .9, 3.3); for (const x of [-7.15, -4.05]) kast(TU, .1, .86, .9, x, .43, 3.3); K.takista(-7.3, 0, 2.75, -3.9, 1, 3.85);
        for (let i = 0; i < 4; i++) { purk(-6.9 + i * .34, .94, 3.45, .24, [0xa81830, 0xe08a20, 0x8aa030, 0x4a1a3a][i]); tuub(-5.2 + i * .28, .94, 3.45, .11, i % 2 ? KU : 0xc86a1a); }
        for (let i = 0; i < 6; i++) kast(0x5a3418, .14, .04, .1, -6.6 + i * .2, .96, 3, i * .4);
        silt(4, 2.6, .4, -5.6, 2.4, Z1 - .02, PI);
        const giid = K.inimene({ x: -5.6, z: 4.5, a: PI, nimi: 'giid Aime', pose: 'seisab', jutt: ['sinepit tehti siin juba ammu enne sind', 'tuubi pigistatakse alt. ALT', 'kosmonaudid sõid Põltsamaa tuube', 'moosi ei näpita näpuga', 'kange sinep teeb kaineks. peaaegu'], look: { top: 0x2e4a32, hair: 0xc8c0b0, glasses: 1, age: 58, female: 1 } });
        for (const [id, x, label, hind, ese, utle] of [['sinep', -6.7, 'Maitse kanget sinepit (1 €)', 1, 'sinepileib', 'NINA! NINA PÕLEB'], ['moos', -4.5, 'Maitse moosi (1 €)', 1, 'moosisai', 'nagu vanaema juures. ilma noomimiseta']])
          K.tegu({ id, x, z: 2, r: 1, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(giid, 'euro enne', 2); g.drink(ese); g.say(g.P, utle, 2.6); (o.maitsed ||= {})[id] = 1; if (id == 'sinep' && g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 6); if (o.maitsed.sinep && o.maitsed.moos && !o.koik) { o.koik = 1; g.add(90, 'degusteerisid sinepi ja moosi ära'); g.hiljem?.(2.8, () => g.say(giid, 'ära ainult koos proovi', 2.4)); } } });
        K.asi('pink', -2.6, Z1 - .7, PI, {}); K.inimene({ x: -9.6, z: 6.2, a: 2.2, nimi: 'külastaja Vello', pose: 'seisab', jutt: ['ma tulin maitsmise pärast', 'see on mu kolmas ring', 'naine arvab, et olen tööl'], look: { top: 0x6a3a2a, hair: 0x8a8a8a, age: 66 } });
        K.iste(-2.6, Z1 - .75, PI, { h: .45 });
        for (const [x, z] of [[-8.5, -3], [-8.5, 3], [-3, 0]]) K.valgus(x, H - .4, z, 0xffdca8, 6, 10);
        K.uks(0, 0, -H2, { to: null, label: 'Mine lossihoovi', w: 1.8 });
      } }
    }
  });
}
