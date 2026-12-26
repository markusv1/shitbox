// Mõniste farm museum at Kuutsi: the thatched barn-dwelling (walk in), the smoke sauna (walk in), granary, cart shed, the old co-op shop, the village swing and a sweep well. Frame: the middle of the yard, +z east-southeast.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PALK = 0x6e5034, VUUK = 0x3e2c1c, OLG = 0xa8904e, LAUD = 0x6a665e;
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const tuba = (K, x0, z0, x1, z1, h, sein, lagi) => { const B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, K.mat(col), !!s);
    B(x0, -.2, z0, x1, 0, z1, 0x7a6248); K.pind(x0, z0, x1, z1, 0); B(x0, h, z0, x1, h + .15, z1, lagi);
    B(x0 - .25, 0, z0 - .25, x1 + .25, h, z0, sein, 1); B(x0 - .25, 0, z1, x1 + .25, h, z1 + .25, sein, 1); B(x0 - .25, 0, z0, x0, h, z1, sein, 1); B(x1, 0, z0, x1 + .25, h, z1, sein, 1);
    for (let y = .3; y < h; y += .32) { B(x0, y, z0, x1, y + .025, z0 + .012, VUUK); B(x0, y, z1 - .012, x1, y + .025, z1, VUUK); B(x0, y, z0, x0 + .012, y + .025, z1, VUUK); B(x1 - .012, y, z0, x1, y + .025, z1, VUUK); }
  };
  Koht({
    id: 'moniste_muuseum', nimi: 'Mõniste talurahvamuuseum', x: 110490, z: 201558, a: 1.95, r: 40, kaugus: 450, etak: [6079435, 56237, 7825802, 8453040, 6079432], takso: [110510, 201587.5, 2.7],
    valis(K) {
      const { M, G, maa, B, katus, aken, silt, tegu, pink, puu } = LounaR3k(K);
      const maja = (x0, z0, x1, z1, h, rc, rh, ots, c = PALK) => { const y = maa((x0 + x1) / 2, (z0 + z1) / 2), f = Math.max(y, maa((x0 + x1) / 2, z1 + .5)) + .12;
        B(x0 - .1, y - 3, z0 - .1, x1 + .1, f, z1 + .1, 0x84807a); B(x0, f, z0, x1, y + h, z1, c); K.takista(x0, y - 3, z0, x1, y + h, z1);
        for (let q = f + .25; q < y + h - .1; q += .3) B(x0 - .015, q, z0 - .015, x1 + .015, q + .035, z1 + .015, VUUK);
        for (const x of [x0, x1]) for (const z of [z0, z1]) for (let q = f + .08; q < y + h - .2; q += .3) B(x - .16, q, z - .16, x + .16, q + .18, z + .16, 0x7c5c3c);
        katus(x0, z0, x1, z1, y + h, rh, rc, ots, .6); return { y, f }; };
      const uks = (x, z, f, w = 1.2, h = 1.85) => { B(x - w / 2 - .1, f, z, x + w / 2 + .1, f + h + .12, z + .04, VUUK); B(x - w / 2, f, z + .02, x + w / 2, f + h, z + .08, 0x4a3420); for (const q of [.4, h - .45]) B(x - w / 2, f + q, z + .08, x + w / 2 - .2, f + q + .09, z + .1, 0x26211c); };
      const aste = (x, z, f, w = 1.6) => { const y = maa(x, z + 1), n = Math.max(1, Math.ceil((f - y) / .3)); for (let i = 0; i < n; i++) { const t = f - i * (f - y) / n, z0 = z + i * .4; B(x - w / 2, y - 1, z0, x + w / 2, t, z0 + .45, 0x8a8478); K.pind(x - w / 2, z0, x + w / 2, z0 + .45, t); } };
      const re = maja(-21.2, -7, -11.4, 7.6, 2.5, OLG, 4.6); uks(-16.2, 7.6, re.f); aste(-16.2, 7.7, re.f); K.uks(-16.2, 7.75, 0, { to: 'tare', label: 'Astu rehetarre', w: 1.3, y: re.f });
      for (const z of [-3.5, 1.5]) aken(-11.4, z, re.y + 1.1, .7, .55, H2, { ra: 0x8a6a46 });
      B(-18.6, re.y + 3, 7.5, -17.4, re.y + 3.2, 8, VUUK);
      const sa = maja(-8, 15.3, -.5, 21.6, 2.2, LAUD, 2.2, PALK, 0x4e3a2a); uks(-4.3, 21.6, sa.f, 1, 1.6); aste(-4.3, 21.7, sa.f); K.uks(-4.3, 21.75, 0, { to: 'saun', label: 'Poe suitsusauna', w: 1.1, y: sa.f });
      B(-5.2, sa.f + 1.6, 21.6, -3.4, sa.f + 2.3, 21.63, 0x17130f);
      for (let i = 0; i < 26; i++) { const x = -9.3 + (i % 3) * .28, y = maa(-9.3, 17) + .12 + (i / 9 | 0) * .24, z = 16.2 + (i % 9) * .34; const m = K.mesh(new T.CylinderGeometry(.11, .11, .8, 6), M(i % 2 ? 0xc8a878 : 0x9a7a50), x - .1, y, z); m.rotation.z = H2; } K.takista(-10, maa(-9, 17) - .5, 16, -8.6, maa(-9, 17) + .9, 19.2);
      const ai = maja(4.5, -6, 11.8, 5, 2.6, LAUD, 2.6, PALK); uks(8, 5, ai.f, 1.1, 1.7); aste(8, 5.1, ai.f);
      for (const x of [6, 10]) B(x - .08, ai.f, 6, x + .08, ai.f + 2.35, 6.16, PALK); B(4.3, ai.f + 2.3, 4.9, 12, ai.f + 2.45, 6.3, 0x57534c);
      tegu('ait', 8, 6.4, maa(8, 6.4), 'Piilu aita', ['salved, vakad, hiir', 'jahu lõhn. ja hiir', 'siin hoiti vara. mitte sinu oma'], 20, 'piilusid talu aita');
      { const y = maa(13.8, 20.5); B(7, y - 3, 17.9, 20.7, y + .05, 23, 0x8a7a5a); B(7, y, 17.9, 20.7, y + 2.3, 18.15, PALK); K.takista(7, y - 1, 17.9, 20.7, y + 2.3, 18.15);
        for (const x of [7.1, 10.5, 13.9, 17.3, 20.6]) { B(x - .1, y, 22.8, x + .1, y + 2.3, 23, PALK); K.ring(x, 22.9, .14, y - .5, y + 2); } katus(7, 17.9, 20.7, 23, y + 2.3, 1.7, LAUD, PALK, .4); K.pind(7, 18.2, 20.7, 23, y + .05);
        B(8.2, y + .55, 19.2, 10.6, y + .95, 20.4, 0x8a6a40); K.takista(8.2, y, 19.2, 10.6, y + 1, 20.4); for (const x of [8.6, 10.2]) for (const z of [19.1, 20.5]) { const m = K.mesh(new T.TorusGeometry(.42, .06, 5, 14), M(0x3a2a1a), x, y + .45, z); m.rotation.y = 0; }
        for (let i = 0; i < 5; i++) { const x = 12 + i * 1.6; B(x, y + .3, 18.15, x + .06, y + 1.9, 18.24, 0x9a7a50); B(x - .25, y + 1.9, 18.15, x + .3, y + 2, 18.26, 0x3a3a3c); }
        tegu('vanker', 9.4, 21.4, y, 'Istu mõttes vankrile', ['sõidab paremini kui Opel', 'hobust pole. tüüpiline', 'kütust ei võta. ost!'], 20, 'uurisid talumehe vankrit');
        tegu('riist', 15, 21.6, y, 'Katsu tööriistu', ['reha. ära peale astu', 'see on koot. käib vopsti', 'sepa tehtud. peab veel sada aastat'], 20, 'katsusid vanu tööriistu'); }
      { const sh = maja(-22, -28, -10, -20, 2.8, 0x8a3a2a, 2.4, 0xc0a878, 0xc0a878); uks(-16, -20, sh.f, 1.2, 2); aste(-16, -19.9, sh.f); for (const x of [-20, -12]) aken(x, -20, sh.f + .8, 1.2, 1.1, 0); silt('TARVITAJATE ÜHISUS', 3.4, .42, -16, sh.f + 2.4, -19.93, 0, '#efe6cc', '#3a2a18');
        tegu('pood1930', -16, -18.6, maa(-16, -18.6), 'Koputa poeuksele', ['lett on 1930. aastast. hinnad ka', 'heeringas otsas. sajand hilja', 'võlgu ei anta. juba tollal'], 20, 'käisid vana külapoe ukse taga', () => heli(K, 'sammud')); }
      { const x = 0, z = -13, y = maa(x, z), K2 = 0x8a6a40;
        for (const s of [-1, 1]) { for (const d of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(.2, 4.4, .2), M(K2), x + s * 2, y + 2, z + d * .7); m.rotation.x = -d * .32; K.ring(x + s * 2, z + d * 1.3, .2, y - 1, y + 2); } }
        B(x - 2.2, y + 3.95, z - .1, x + 2.2, y + 4.15, z + .1, K2);
        const kiik = new T.Group(), osa = (w, h, d, c, px, py, pz) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(px, py, pz); kiik.add(m); };
        for (const px of [-1.4, 1.4]) for (const pz of [-.45, .45]) osa(.08, 3.4, .08, 0x6a4a2a, px, -1.7, pz); osa(3.1, .12, 1.1, K2, 0, -3.45, 0); kiik.position.set(x, y + 4, z); K.g.add(kiik); K.lahti(kiik);
        let hoog = 0; K.tick((dt, t) => { hoog = Math.max(.04, hoog * (1 - dt * .12)); kiik.rotation.x = Math.sin(t * 1.9) * hoog; });
        K.takista(x - 1.5, y - .5, z - .5, x + 1.5, y + 1, z + .5);
        tegu('kiik', x, z + 1.7, maa(x, z + 1.7), 'Lükka külakiike', ['HOOGU', 'üle võlli ei lähe. proovisin', 'kõht käis alt läbi', 'kiik kriuksub rahvalaulu'], 40, 'kiigutasid küla kiike', () => { hoog = Math.min(.5, hoog + .2); heli(K, 'sammud'); }, 1.5);
      }
      { const x = -5, z = 2, y = maa(x, z); K.mesh(K.cyl(.75, .8, 1, 10), M(PALK), x, y + .3, z); K.mesh(K.cyl(.6, .6, .04, 10), M(0x1e2a30), x, y + .82, z); B(x - 2.3, y - .5, z - .12, x - 2.05, y + 3, z + .12, PALK); const v = K.mesh(new T.BoxGeometry(5.2, .14, .14), M(PALK), x - 1.2, y + 3.5, z); v.rotation.z = .3; B(x + 1.2, y + 1.7, z - .02, x + 1.24, y + 4.2, z + .02, 0x26211c); K.mesh(K.cyl(.18, .14, .28, 8), M(0x9a7a50), x + 1.22, y + 1.6, z); K.ring(x, z, .85, y - .5, y + 1.1); K.ring(x - 2.18, z, .2, y - .5, y + 2);
        tegu('koogukaev', x, z + 1.5, maa(x, z + 1.5), 'Tõmba koogust', ['vesi nagu jää. peast läks läbi', 'jõin ämbrist. keegi ei näinud', 'kook kriuksus. mina ka'], 30, 'jõid koogukaevust', g => { g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); }); }
      const vy = maa(1, 9), v = K.inimene({ x: 1, z: 9, y: vy, a: .3, nimi: 'muuseumitädi Vaike', pose: 'seisab', jutt: ['rehetare on seal suure õlgkatuse all', 'saun on soe. suitsusilmad tulevad tasuta', 'kiike võid lükata. üle võlli mitte', 'pilet on naeratus. sinul siis võlg'], look: { top: 0x7a3a3a, hair: 0xc8c4bc, age: 63, female: 1 } });
      silt('MÕNISTE TALURAHVAMUUSEUM', 3.6, .5, 2, maa(2, 30) + 1.5, 30, 0, '#efe6cc', '#3a2a18'); for (const x of [.3, 3.7]) B(x - .06, maa(x, 30) - .3, 29.9, x + .06, maa(2, 30) + 1.75, 29.98, PALK);
      pink(3, 12, 0); for (let x = -2; x <= 14; x += .55) { if (x > 6) break; const y = maa(x, -20); B(x, y - .2, -20.05, x + .1, y + 1 + (x * 7 % 2 > 1 ? .15 : 0), -19.95, 0x7a6a4a); }
      for (const [x, z] of [[-26, 2], [-25, 16], [16, -14], [-4, -25], [6, -24], [24, 8], [-14, 24]]) puu(x, z, 6 + Math.abs(x % 3));
    },
    sees: {
      tare: { h: 2.6, valgus: { taevas: 0xffe8c0, maa: 0x6a5440 }, tee(K) {
        const { M, silt, tegu } = LounaR3k(K), B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, M(col), !!s);
        tuba(K, -21, -6.8, -11.6, 7.4, 2.6, PALK, 0x3a2c1e); for (const z of [-4, -.5, 3]) B(-21, 2.4, z, -11.6, 2.6, z + .2, 0x2e2216);
        B(-21, 0, -6.8, -18.4, 1.3, -4.2, 0xb8b0a0, 1); B(-20.6, 1.3, -6.8, -18.8, 2.6, -5.2, 0xa8a090); B(-19.6, .35, -4.22, -18.9, .95, -4.18, 0x17130f);
        const tuli = K.mesh(new T.ConeGeometry(.18, .36, 6), new T.MeshBasicMaterial({ color: 0xff9030 }), -19.25, .55, -4.16); K.lahti(tuli); K.tick((dt, t) => { tuli.scale.y = 1 + Math.sin(t * 7) * .12; }); K.valgus(-19.2, 1, -3.6, 0xffa050, 5, 6);
        K.asi('laud', -13.6, -3, 0, { w: 1.8, d: .9 }); for (const z of [-4, -2]) { B(-14.5, .4, z - .18, -12.7, .48, z + .18, 0x8a5c34, 1); for (const x of [-14.4, -12.8]) B(x - .05, 0, z - .15, x + .05, .4, z + .15, 0x5a3c22); K.iste(-13.6, z, z < -3 ? 0 : PI, { h: .48 }); }
        for (let i = 0; i < 3; i++) K.mesh(K.cyl(.14, .1, .1, 9), M(0xa86a3a), -14.1 + i * .5, .83, -3);
        K.asi('voodi', -20.3, 4.6, 0, { w: 1.1, d: 2 }); K.asi('kummut', -12.2, 4.5, -H2);
        B(-16.8, .1, 1.4, -15.8, .5, 2.2, 0x9a6a3c, 1); B(-16.7, .5, 1.5, -15.9, .55, 2.1, 0xf0eadc);
        for (let i = 0; i < 9; i++) K.mesh(K.sph(.08, 6, 4), M(0xc8862e), -12 - i * .02, 2.3 - i * .12, -6.6);
        B(-12.4, 0, -.8, -11.65, .9, .8, 0x6a4a2a, 1); for (let i = 0; i < 3; i++) K.mesh(K.cyl(.2, .16, .34, 10), M(0x8a6a40), -12.05, 1.07, -.5 + i * .5);
        const p = K.inimene({ x: -18.2, z: -2.6, a: 2.6, nimi: 'perenaine Maali', pose: 'seisab', jutt: ['ahi on kütnud hommikust saati', 'suits läheb, kuhu tahab', 'jalad puhtaks. muldpõrand ka', 'söö, muidu oled nagu reha'], look: { top: 0x4a5a3a, hair: 0x8a7a6a, age: 58, female: 1 } });
        tegu('puder', -13.6, -.9, 0, 'Söö kaerakilet', ['hall ja hea', 'kleepis suulakke. autentne', 'kolmas kauss. perenaine on uhke'], 30, 'sõid rehetares kilet', g => g.fx?.('gulp'));
        tegu('kali', -12.9, 0, 0, 'Joo kalja', ['hapu. õige', 'külm kali päästab hommiku', 'kapp on põhjatu'], 20, 'jõid talu kalja', g => { g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 5); });
        tegu('hall', -16.3, 2.9, 0, 'Kiiguta hälli', ['tühi. jumal tänatud', 'kriuks. kriuks. uni tuleb', 'sellist voodit tahaks täismõõdus'], 20, 'kiigutasid tühja hälli', () => heli(K, 'sammud'));
        tegu('ahi', -19.2, -3, 0, 'Soojenda käsi', ['lõpuks soe', 'kulm kärssas natuke', 'ahju peale tahaks magama'], 20, 'soojendasid käsi rehe ahjul');
        K.uks(-16.2, 7.4, PI, { to: null, label: 'Mine õue', w: 1.3 });
      } },
      saun: { h: 2.1, valgus: { taevas: 0xffe0b8, maa: 0x6a5440 }, tee(K) {
        const { M, tegu } = LounaR3k(K), B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, M(col), !!s);
        tuba(K, -7.8, 15.5, -.7, 21.4, 2.1, 0x58402c, 0x17130f);
        for (const [y, z] of [[.45, 16.7], [1, 16.1]]) { B(-7.8, y - .1, 15.5, -3.6, y, z, 0x8a6a46); for (const x of [-7.6, -5.7, -3.8]) B(x, 0, z - .15, x + .1, y - .1, z - .05, 0x4a3420); } K.takista(-7.8, 0, 15.5, -3.6, 1, 16.7);
        K.iste(-6.6, 16.45, 0, { h: .45 }); K.iste(-4.8, 16.45, 0, { h: .45 });
        B(-2.2, 0, 15.5, -.7, .8, 17, 0x6a665e, 1); for (let i = 0; i < 24; i++) K.mesh(K.sph(.17, 6, 4), M(i % 2 ? 0x55514a : 0x6e6a62), -2 + (i % 4) * .36, .86 + (i / 12 | 0) * .18, 15.75 + (i / 4 | 0) % 3 * .45);
        K.valgus(-1.6, .6, 17.3, 0xff7030, 4, 5);
        B(-1.5, 0, 19.4, -.8, .5, 20.6, 0x9a7a50, 1); K.mesh(K.cyl(.22, .18, .24, 10), M(0x7a5a38), -1.15, .62, 19.8);
        for (let i = 0; i < 3; i++) { const x = -7.6, z = 18 + i * .6; B(x, 1.1, z, x + .08, 1.7, z + .06, 0x6a4a2a); K.mesh(K.sph(.2, 6, 4), M(0x5a7a34), x + .1, 1.1, z + .03).scale.set(.5, 1.3, 1); }
        const aur = []; for (let i = 0; i < 5; i++) { const m = K.mesh(K.sph(.2, 7, 5), new T.MeshBasicMaterial({ color: 0xe8e4dc, transparent: true, opacity: 0, depthWrite: false }), -1.6 + i * .15, 1.2, 16.4 + i * .1); K.lahti(m); aur.push(m); }
        let leil = 0; K.tick(dt => { leil = Math.max(0, leil - dt * .4); aur.forEach((m, i) => { m.material.opacity = leil * .35; m.position.y = 1.2 + (1 - leil) * (1 + i * .12); m.scale.setScalar(1 + (1 - leil) * 2); }); });
        K.inimene({ x: -6.2, z: 20.4, a: 2.3, nimi: 'saunamees Juhan', pose: 'seisab', jutt: ['suits silmas, tervis majas', 'see saun on vanem kui sinu võlad', 'leili visatakse, mitte ei valata', 'uks kinni, soe läheb välja'], look: { top: 0xd8d0c0, hair: 0x9a9a98, age: 66 } });
        tegu('leil', -1.8, 17.8, 0, 'Viska leili', ['SSSSS', 'kõrvad kärssavad', 'veel. ei. jah. ei'], 40, 'viskasid suitsusaunas leili', g => { leil = 1; heli(K, 'klirin'); });
        tegu('viht', -6.7, 18.6, 0, 'Vihtle end', ['plaks plaks. puhas mees', 'kaseleht jäi kurat teab kuhu', 'patud tulid välja. osa'], 30, 'vihtlesid talu moodi', () => heli(K, 'sammud'));
        tegu('kapp', -2, 20, 0, 'Kalla vett pähe', ['KÜLM', 'nüüd olen ärkvel aastani kolm', 'vesi läks püksi. pole pükse'], 20, 'kastsid end saunas', g => g.fx?.('gulp'));
        K.uks(-4.3, 21.4, PI, { to: null, label: 'Mine õue', w: 1.1 });
      } }
    }, tapp: []
  });
}
