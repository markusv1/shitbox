// Mõisaküla museum in the old station master's house (Kesk 4): the memories of the narrow-gauge railway, a boxcar and a pump trolley on a short track outside, two rooms inside. Frame: the middle of the house, +z the way the door looks.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, AX = -31, AZ = 9.5, BX = -19, BZ = -13, L = Math.hypot(BX - AX, BZ - AZ), RA = Math.atan2(BX - AX, BZ - AZ);
  const puit = 0x8a6036, tume = 0x26282c, mess = 0xc9a03a;
  const tuba = (K, B, x0, x1, z0, z1, H, sein) => { K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x8a6a44); for (let x = x0 + .5; x < x1; x += .5) B(x, 0, z0, x + .02, .004, z1, 0x6a4c2e); B(x0, H, z0, x1, H + .2, z1, 0xeae4d4); for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) { B(a, 0, b, c, H, d, sein, true); } B(x0, 0, z0, x0 + .03, 1, z1, 0x4a5a44); B(x1 - .03, 0, z0, x1, 1, z1, 0x4a5a44); B(x0, 0, z0, x1, 1, z0 + .03, 0x4a5a44); };
  Koht({
    id: 'moisakula_muuseum', nimi: 'Mõisaküla muuseum', x: 27968, z: 148352, a: -1.082, r: 36, kaugus: 250, etak: [251940], jata: true, takso: [27957, 148340, 1.7], tapp: [],
    valis(K) {
      const { M, G, maa, B, silt, tegu, heli, pink } = LounaR3k(K);
      const dy = maa(-4.05, 9.3);
      silt('MÕISAKÜLA MUUSEUM', 3.2, .42, -4.05, dy + 4.15, 8.62, 0);
      K.uks(-4.05, 8.6, 0, { to: 'saal', label: 'Mine muuseumi', y: dy, w: 1.2 });
      const at = (s, q = 0) => [AX + Math.sin(RA) * s + Math.cos(RA) * q, AZ + Math.cos(RA) * s - Math.sin(RA) * q];
      for (let s = .4; s < L; s += .8) { const [x, z] = at(s), y = maa(x, z); K.kastR(x, z, RA, .7, .11, y - .1, y + .06, M(0x4a3a2a), false); for (const q of [-.38, .38]) K.kastR(...at(s, q), RA, .03, .41, y + .06, y + .14, M(0x6a5a52), false); }
      { const s = L - 3, [x, z] = at(s), y = maa(x, z), k = (d, q, hw, hd, y0, y1, c, so = false) => K.kastR(...at(s + d, q), RA, hw, hd, y + y0, y + y1, M(c), so);
        k(0, 0, .95, 2.4, .55, 2.5, 0x8a3a2a, true); k(0, 0, 1.05, 2.5, 2.5, 2.68, tume); k(0, 0, .8, 2.3, 2.68, 2.85, tume); k(0, 0, .9, 2.3, .4, .55, tume); for (const d of [-1.6, 1.6]) for (const q of [-.55, .55]) { const [wx, wz] = at(s + d, q), r = K.mesh(new T.CylinderGeometry(.3, .3, .12, 10), M(tume), wx, y + .44, wz); r.rotation.set(0, RA, H2, 'YXZ'); }
        for (const q of [-.97, .97]) { k(0, q, .02, .7, .7, 2.3, 0x6a2a1e); for (const d of [-1.6, 1.6]) k(d, q, .02, .05, .6, 2.45, 0x5a2018); }
        const [px, pz] = at(s, 2); tegu('vagun', px, pz, maa(px, pz), 'Koputa vagunile', ['seest vastas kaja aastast 1975', 'kartulivagun. kartuleid pole', 'TUUT. ei, see olin mina'], 20, 'koputasid kitsarööpmelisele vagunile', () => heli('sammud')); }
      const d = K.lahti(new T.Group()), osa = (g, c, x, y, z) => { const m = new T.Mesh(g, M(c)); m.position.set(x, y, z); d.add(m); return m; };
      osa(new T.BoxGeometry(1.1, .12, 1.8), puit, 0, .42, 0); for (const x of [-.45, .45]) for (const z of [-.6, .6]) osa(new T.CylinderGeometry(.24, .24, .08, 10), tume, x, .34, z).rotation.z = H2;
      osa(new T.BoxGeometry(.18, .55, .18), tume, 0, .72, .15); const kang = osa(new T.BoxGeometry(.06, .06, 1.2), mess, 0, 1.02, .15); for (const z of [-.6, .6]) { const h = new T.Mesh(new T.BoxGeometry(.6, .05, .05), M(tume)); h.position.z = z; kang.add(h); }
      let s = 1.2, soit = null; const pane = () => { const [x, z] = at(s); d.position.set(x, maa(x, z), z); d.rotation.y = RA; }; pane(); K.g.add(d);
      K.tick(dt => {
        if (!soit) return; const q = soit, g = G(); if (g.P.sc !== q.sc) { soit = null; s = 1.2; kang.rotation.x = 0; return pane(); }
        q.t += dt; const u = Math.min(1, q.t / 9); s = 1.2 + Math.sin(u * PI) * (L - 8.5); kang.rotation.x = Math.sin(q.t * 6) * .35; pane();
        const [x, z] = at(s - .55), c = g.koht(K, x, z, RA, maa(x, z) + .48); q.sc.x = c.x; q.sc.y = c.y; q.sc.z = c.z;
        if (u >= 1) { soit = null; g.P.sc = null; kang.rotation.x = 0; g.say(g.P, K.pick(['Viljandisse ei jõudnud', 'käed nagu keedetud vorst', 'kiirem kui opel']), 2.6); if (!K.o.dres) { K.o.dres = 1; g.add(80, 'sõitsid Mõisakülas dresiiniga'); } }
      });
      { const [x, z] = at(1.2, 1.5); K.tegu({ id: 'dresiin', x, z, y: maa(x, z), r: 1.4, label: 'Sõida dresiiniga', on: () => !G().P?.sc, fn: () => { const g = G(), [sx, sz] = at(.65), q = g.koht(K, sx, sz, RA, maa(sx, sz) + .48), out = g.koht(K, x, z, RA - H2, maa(x, z));
        const sc = g.P.sc = { ...q, cam: [q.face + PI + .5, .3, 6], out: [out.x, out.y + .05, out.z, out.face], pose: (m, t) => { const w = Math.sin(t * 6) * .35; m.armL?.rotation.set(-1.2 + w, 0, .15); m.armR?.rotation.set(-1.2 + w, 0, -.15); } }; soit = { sc, t: 0 }; g.say(g.P, 'PUMPA!', 2); } });
        K.tegu({ id: 'maha', x, z, sc: 1, label: 'Hüppa maha', on: () => !!soit, fn: () => { G().P.sc = null; } }); }
      { const [x, z] = at(2, -2.4), y = maa(x, z); B(x - .08, y - .3, z - .08, x + .08, y + 4, z + .08, 0xd8d4c8, true); B(x - .05, y + 3.5, z - .05, x + .9, y + 3.75, z + .05, 0xb8222a); K.mesh(K.sph(.14, 8, 6), K.mat(0xd83a2a, { emissive: 0x8a1a10 }), x, y + 4.15, z); }
      pink(-9, 13, 0); pink(1, 13, 0);
      const m = K.inimene({ x: -7, z: 11, y: maa(-7, 11), a: .3, nimi: 'vana pöörmeseadja Kalju', jutt: ['siit sai Pärnusse ja Viljandisse', 'kitsas rööbas, lai süda', 'viimane kitsas rong läks 75ndal'], look: { top: 0x2a3a5a, age: 77, hair: 0xd8d8d0 } });
      K.tegu({ id: 'rong', x: -6.4, z: 12.3, y: maa(-6.4, 12.3), r: 1.3, label: 'Küsi rongi aega', fn: () => { const g = G(); g.say(m, K.pick(['hilineb. pool sajandit juba', 'oota, kohe tuleb. ära hinga', 'sõiduplaan on muuseumis']), 2.8); if (!K.o.aeg) { K.o.aeg = 1; g.add(20, 'küsisid Mõisakülas rongi aega'); } } });
    },
    sees: {
      saal: { tee(K) {
        const { M, G, B, silt, tegu, heli } = LounaR3k(K), H = 3.2;
        tuba(K, B, -8, 0, .8, 8.6, H, 0xd8ceb4);
        B(-4.65, 0, 8.56, -3.45, 2.3, 8.6, 0x5a3a26); K.uks(-4.05, 8.5, PI, { to: null, w: 1.2 });
        B(-.05, 0, 3.4, 0, 2.3, 4.6, 0x5a3a26); silt('JAAMAÜLEM', 1, .26, -.08, 2.55, 4, -H2, '#e8d8a8', '#3a2010'); K.uks(-.12, 4, -H2, { to: 'kabinet', label: 'Mine kabinetti', w: 1.1 });
        B(-5.6, .75, 3, -2.4, .85, 5.2, 0x4a7a40, true); for (const [x, z] of [[-5.5, 3.1], [-2.6, 3.1], [-5.5, 5], [-2.6, 5]]) B(x, 0, z, x + .1, .75, z + .1, tume);
        const ring = K.mesh(new T.TorusGeometry(.8, .025, 4, 24), M(tume), -4, .87, 4.1); ring.rotation.x = H2; ring.scale.x = 1.5;
        B(-4.3, .85, 3.85, -3.8, 1.15, 4.25, 0xe8dcb8); B(-4.35, 1.15, 3.8, -3.75, 1.22, 4.3, 0xb8222a); for (const [x, z] of [[-5.2, 3.3], [-2.8, 4.9], [-3.3, 3.6]]) K.mesh(new T.ConeGeometry(.12, .35, 6), M(0x2a5a30), x, 1.03, z);
        const rong = [0x1c1c22, 0x8a3a2a, 0x3a6a8a].map((c, i) => { const g = K.lahti(new T.Group()), m = new T.Mesh(new T.BoxGeometry(.12, .13, .24), M(c)); g.add(m); if (!i) { const k = new T.Mesh(new T.CylinderGeometry(.025, .035, .1, 6), M(tume)); k.position.set(0, .11, .06); g.add(k); } K.g.add(g); return g; });
        let u = 0, aeg = 0; const pane = () => rong.forEach((g, i) => { const a = u - i * .25; g.position.set(-4 + Math.cos(a) * 1.2, .96, 4.1 + Math.sin(a) * .8); g.rotation.y = Math.atan2(-Math.sin(a) * 1.2, Math.cos(a) * .8); }); pane();
        K.tick(dt => { if (aeg <= 0) return; aeg -= dt; u += dt * 1.6; pane(); });
        K.tegu({ id: 'mudel', x: -4, z: 6, r: 1.4, label: 'Käivita mudelrong', fn: () => { const g = G(); aeg = 8; heli('klirin'); g.say(g.P, K.pick(['TUUT TUUT', 'sõidab! jäin vahtima', 'see jõuab Viljandisse kiiremini']), 2.4); if (!K.o.mudel) { K.o.mudel = 1; g.add(40, 'panid mudelrongi sõitma'); } } });
        B(-7.6, 0, 1.4, -6.6, 1, 2.2, 0x5a3a26, true); K.mesh(new T.CylinderGeometry(.18, .12, .08, 12), M(0x9a6a2a), -7.1, 1.04, 1.8); B(-7.45, 1, 1.5, -6.75, 1.35, 1.52, 0xbfe0e8); silt('TSAARI VAGUNI TUHATOOS', .95, .16, -7.1, .8, 2.22, 0, '#e8d8a8', '#3a2010');
        tegu('tuhatoos', -6.6, 3, 0, 'Vaata tuhatoosi', ['pronks. tsaar suitsetas peenelt', 'vagun lammutati, tuhatoos jäi', 'ei, sinna ei tohi köhida'], 30, 'vaatasid tsaari tuhatoosi');
        [['PÄRNU 1896', 2.2], ['VILJANDI 1897', 4.4], ['VAGUNITEHAS', 6.6]].forEach(([t, z]) => { B(-7.99, 1.3, z - .8, -7.94, 2.4, z + .8, 0x3a2a1a); B(-7.94, 1.4, z - .7, -7.92, 2.3, z + .7, 0xc8b898); B(-7.92, 1.6, z - .45, -7.91, 1.9, z + .45, 0x4a4038); silt(t, 1.2, .2, -7.9, 1.18, z, H2, '#e8d8a8', '#3a2010'); });
        tegu('pildid', -6.8, 5.5, 0, 'Uuri vanu pilte', ['kõigil on vuntsid', 'vedur on uhkem kui mu opel', 'keegi vaatab pildilt minu poole'], 25, 'uurisid raudtee pilte');
        B(-2.8, 0, 1.9, -.6, 1.05, 2.5, puit, true); silt('PILETIKASSA', 1.4, .26, -1.7, 2.2, 1.05, 0);
        const k = K.inimene({ x: -1.7, z: 1.3, a: 0, nimi: 'kassapidaja Vaike', jutt: ['jalad puhtaks, siin on ajalugu', 'linn sündis raudteest', 'pilet on mälestuseks, rong ka'], look: { top: 0x6a4a6a, woman: true, age: 58, hair: 0x9a8a7a, glasses: 1 } });
        K.tegu({ id: 'pilet', x: -1.7, z: 3.2, r: 1.2, label: 'Osta pilet Viljandisse 1 €', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(k, 'ka 1897 küsiti raha'); g.say(k, K.pick(['palun. rong jäi 1975 maha', 'istekoht vabalt valida', 'tagasipiletit ei soovita v']), 2.8); if (!K.o.pilet) { K.o.pilet = 1; g.add(35, 'ostsid pileti rongile mida pole'); } } });
        K.asi('pink', -1.5, 7.2, -H2, {}); K.valgus(-4, H - .3, 4.5, 0xffe8c0, 8, 12);
      } },
      kabinet: { tee(K) {
        const { M, G, B, silt, tegu, heli } = LounaR3k(K), H = 3.2;
        tuba(K, B, 0, 5.2, .8, 6.8, H, 0xc8c0a0);
        B(0, 0, 3.4, .05, 2.3, 4.6, 0x5a3a26); K.uks(.12, 4, H2, { to: 'saal', label: 'Mine saali', w: 1.1 });
        B(2, .72, 1.6, 4, .8, 2.6, 0x5a3a26, true); for (const x of [2.05, 3.85]) B(x, 0, 1.65, x + .1, .72, 2.55, 0x4a2a1a);
        B(2.3, .8, 1.9, 2.7, .9, 2.2, tume); K.mesh(new T.CylinderGeometry(.06, .06, .08, 8), M(mess), 2.5, .94, 2.05); B(3.2, .8, 1.8, 3.7, .83, 2.3, 0xf4f0e4);
        K.asi('tool', 3, 1.2, 0, {});
        tegu('telegraaf', 2.4, 3.3, 0, 'Saada telegramm', ['TIK TIK: saatke õlut STOP', 'TIK TIK: opel katki STOP', 'vastus: EI STOP'], 35, 'saatsid jaamaülema telegraafilt telegrammi', () => heli('klirin'));
        B(5.1, 1.9, 2.8, 5.2, 2, 3.2, tume); K.mesh(new T.CylinderGeometry(.08, .24, .34, 10), M(mess), 4.95, 1.75, 3);
        tegu('kell', 4.3, 3, 0, 'Löö jaamakella', ['KÕLL. KÕLL. rong väljub', 'kolmas kell. jooksmine!', 'keegi ei roninud peale'], 30, 'lõid jaamakella', () => heli('klirin'), 1.1);
        B(4.5, 0, 5.3, 5.1, 1.2, 5.9, puit, true); K.mesh(new T.CylinderGeometry(.17, .17, .12, 12), M(0xb8222a), 4.8, 1.28, 5.6); B(4.62, 1.22, 5.74, 4.98, 1.25, 5.84, tume);
        tegu('myts', 3.9, 5.6, 0, 'Proovi vormimütsi', ['NÜÜD OLEN MINA ÜLEM', 'pea on suurem kui 1932', 'vilistasin. opel ei tulnud'], 40, 'kandsid jaamaülema mütsi');
        silt('SÕIDUPLAAN 1932', 1.6, .9, 2.6, 1.8, 6.77, PI, '#f0e6c8', '#3a2010'); tegu('plaan', 2.6, 5.7, 0, 'Loe sõiduplaani', ['Pärnu rong kell seitse ja natuke', 'peatus igas karjamaal'], 15, 'lugesid 1932. aasta sõiduplaani');
        K.asi('ahi', .6, 1.4, 0, {}); K.iste(1.2, 5.8, PI, { h: .46 }); B(.7, 0, 5.6, 1.7, .46, 6.1, 0x6a2a2a); B(.7, .46, 6, 1.7, 1.1, 6.15, 0x6a2a2a); K.valgus(2.6, H - .3, 3.6, 0xffe0b0, 7, 10);
      } }
    }, tapp: []
  });
}
