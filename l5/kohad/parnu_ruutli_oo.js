// Pärnu Rüütli öösel: saialuuk, õnnekraana, kaal, postkast, lükatav prügikonteiner, kõlar ja lahtised asjad parnu_ruutli_tanav.js kõrval. Frame: x east, +z south.
{
  const PI = Math.PI, H2 = PI / 2, X0 = -12725, Z0 = 116316;
  const TEE = [[-12899, 116331], [-12830, 116325], [-12800, 116323], [-12781, 116321], [-12681, 116313], [-12674, 116312], [-12619, 116306], [-12544, 116299]];
  const zc = X => { for (let i = 1; i < TEE.length; i++) { const [a, b] = TEE[i - 1], [c, d] = TEE[i]; if (X <= c) return b + (d - b) * (X - a) / (c - a); } return 116299; };
  const koht = (X, d) => [X - X0, zc(X) + d - Z0];
  Koht({
    id: 'parnu_ruutli_oo', nimi: 'Rüütli öö', x: X0, z: Z0, a: 0, r: 120, kaugus: 200, jata: true, etak: [], takso: [-12737, 116317.5, 1.65],
    valis(K) {
      const T = K.T, G = () => K.G, o = K.o, Q = Samm.parnu_oo(K), { maa, utle, hiljem, pt, sober, vorm, viska, hoia, myts, tegu, inim } = Q, P = () => G().P;
      const tume = 0x26262a, valge = 0xf2efe6, punane = 0xc8423a, kollane = 0xe0b040;
      const sööb = () => { G().fx?.('gulp'); G().S.drunk = Math.max(0, (G().S.drunk || 0) - 8); };

      // saialuuk: haagis, mille aknast saab ööbkebabi
      { const [x, z] = koht(-12703, 2.7), y = maa(x, z), H = vorm(x, y, z);
        H.k(2.6, 1.7, 1.2, 0, .45, 0, 0xd8a83a); H.k(2.7, .12, 1.3, 0, 2.15, 0, valge); H.k(1.3, .7, .05, 0, 1.15, -.62, 0x2a1c14); H.k(1.5, .07, .3, 0, 1.1, -.74, 0x8a6038); H.k(1.5, .05, .5, 0, 1.95, -.82, punane).rotation.x = -.35; for (const u of [-.9, .9]) H.t(.28, .28, .14, u, .16, -.55, tume, 10).rotation.x = H2; H.t(.16, .12, .5, .45, 1.2, -.55, 0x8a4a24); H.t(.04, .04, .6, .45, 1.15, -.55, 0x9a9a9a);
        const s = K.silt('ÖÖSAI\nkebab burger sai', 2.2, .55, { bg: '#7a2f28' }); s.position.set(x, y + 2.5, z - .66); s.rotation.y = PI;
        K.takista(x - 1.35, y, z - .65, x + 1.35, y + 2.2, z + .65);
        const myyja = inim(x + 1.9, z - .2, PI, 'luugimees Ferdi', ['meil on kõik saia sees', 'kaste on kaste, küsimusi ei võta', 'kell neli lõpetan. või kell kuus', 'eile üks mees magas minu treppi vastu. andsin padja'], { top: 0xf2f0e8, hair: 0x1c1c1c, age: 37, stache: 1 });
        const telli = (nimi, hind) => () => { const g = G(); if (!g.maksa(hind)) return g.say(myyja, 'ilma rahata saad ainult lõhna', 2.4); const alx = g.who == 'vargas'; if (alx) { utle(0, 'alx', [`jorr, üks saia`, 'veel saia', 'saia, suur, kastmega']); hiljem(2.4, () => g.say(myyja, `see on ${nimi}`, 2)); hiljem(4.6, () => g.say(g.P, 'saia jah', 2)); } else { g.say(myyja, `üks ${nimi}. palun`, 2); const a = sober(x, z); if (a?.id == 'vargas') hiljem(2.2, () => g.say(a, 'anna ampsu saia', 2.2)); hiljem(alx ? 6 : 4.4, () => utle(0, 'soon', ['kaste jõudis küünarnukini', 'ma ei küsi mis liha', 'parim otsus täna. ainus', 'sool aitab seista'])); } sööb(); pt('oosai', 40, 'sõid öösaia'); };
        tegu('kebab', x - .6, z - 1.5, 'Telli kebab (4 €)', telli('kebab', 4)); tegu('burger', x + .8, z - 1.6, 'Telli burger (3 €)', telli('burger', 3)); }

      // õnnekraana: kummipart pähe
      { const [x, z] = koht(-12769, -2.6), y = maa(x, z), M = vorm(x, y, z);
        M.k(.9, .9, .8, 0, 0, 0, 0x6a3a8a); M.k(.9, .08, .8, 0, 1.75, 0, 0x6a3a8a); for (const a of [-.42, .42]) for (const b of [-.37, .37]) M.k(.05, .85, .05, a, .9, b, 0xc8c8c8); for (let i = 0; i < 6; i++) M.s(.11, -.3 + (i % 3) * .3, .98, i < 3 ? -.15 : .15, i % 2 ? kollane : 0x4a90b0); M.k(.04, .4, .04, 0, 1.35, 0, 0x888890); M.k(.2, .05, .05, 0, 1.33, 0, 0x888890);
        K.takista(x - .45, y, z - .4, x + .45, y + 1.85, z + .4);
        const part = () => { const g = new T.Group(), v = (r, c, a, b, d) => { const m = new T.Mesh(new T.SphereGeometry(r, 8, 6), K.mat(c)); m.position.set(a, b, d); g.add(m); }; v(.16, kollane, 0, .08, 0); v(.1, kollane, 0, .26, .1); v(.05, 0xf08020, 0, .24, .21); return g; };
        tegu('kraana', x, z + 1.1, 'Proovi õnne (1 €)', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'kraana tahab päris raha', 2); const n = o.kraana = (o.kraana || 0) + 1; g.fx?.('clank'); if (n % 3) return utle(0, 'kraana', ['haaras õhku', 'peaaegu. ei olnud peaaegu', 'kraana on purjus']); hiljem(.8, () => { myts(part()); g.fx?.('boing'); g.say(g.P, 'PART. ta istub nüüd mu peas', 2.6); pt('part', 60, 'võitsid kummipardi'); }); }); }

      // kaal tänaval: ütleb halvasti, numbreid mitte
      { const [x, z] = koht(-12735, 2.9), y = maa(x, z), M = vorm(x, y, z); M.k(.6, .12, .6, 0, 0, -.2, 0x888890); M.k(.1, 1.3, .1, 0, 0, .18, punane); M.t(.24, .24, .1, 0, 1.18, .13, valge, 14).rotation.x = H2; M.k(.03, .18, .02, 0, 1.3, .07, tume);
        K.takista(x - .1, y, z + .05, x + .1, y + 1.4, z + .3);
        tegu('kaal', x, z - .7, 'Astu kaalule (1 €)', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'kaalumine on rikaste lõbu', 2); g.fx?.('ring'); g.toast({ habe: 'kaal: habe arvatud sisse', kerb: 'kaal: kas seal on keegi', vargas: 'kaal: saia', euro: 'kaal: rup', boge: 'kaal: arst, ravi ennast' }[g.who] || 'kaal: ei'); pt('kaal', 20, 'käisid avalikul kaalul'); }); }

      // postkast, kuhu karjuda
      { const [x, z] = koht(-12787, -2.8), y = maa(x, z), M = vorm(x, y, z); M.t(.06, .06, .8, 0, 0, 0, tume); M.k(.5, .6, .36, 0, .8, 0, 0xe07a30); M.k(.54, .12, .4, 0, 1.4, 0, 0xc86020); M.k(.3, .04, .02, 0, 1.22, .19, tume); K.ring(x, z, .25, y - .5, y + 1.5);
        tegu('post', x, z + .9, 'Karju postkasti', () => { utle(0, 'postkasti', ['KÕIK ON VALE', 'ALX VÕLGNEB MULLE', 'MA ARMASTAN PÄRNUT', 'TAGASTA MU SOKK']); hiljem(2.2, () => G().say({ p: P().p }, K.pick(['postkast: võtsin teadmiseks', 'postkast: mul on ka raske', 'postkast: saada kirjalikult']), 2.6)); pt('postkast', 25, 'avaldasid postiga arvamust'); });
        Q.kusebSiin(x, z, 2, () => { G().toast('see oli kirjasaladuse rikkumine'); pt('kirisaladus', 30, 'saatsid märja kirja'); }); }

      // lükatav prügikonteiner
      { const [x, z] = koht(-12776, 2.5), y = maa(x, z), M = vorm(x, y, z, 0, true); M.k(1.3, .85, .8, 0, .15, 0, 0x3f5a48); M.k(1.36, .1, .86, 0, 1, 0, 0x2a3a2e); for (const a of [-.5, .5]) for (const b of [-.3, .3]) M.t(.09, .09, .08, a, .03, b, tume).rotation.x = H2; M.sula();
        let siht = 0, tagasi = 0; K.tick(dt => { if (siht && (tagasi -= dt) < 0) siht = 0; M.g.position.x += (x + siht - M.g.position.x) * Math.min(1, dt * 3); });
        const tk = () => M.g.position.x - x; K.takista(x - .65, y, z - .4, x + .65, y + 1.1, z + .4);
        tegu('lukka', x - 1.3, z, 'Lükka konteinerit', () => { siht = Math.min(6, siht + 2); tagasi = 12; G().fx?.('clank'); utle(0, 'lukka', ['ta veereb. ta on vaba', 'keegi sees ütles aitäh', 'naabruskond ärkas']); if (siht >= 6) pt('konteiner', 35, 'viisid prügi jalutama'); }, { r: 1.6, on: () => tk() < 1 });
        tegu('kaant', x, z - 1.1, 'Vaata kaane alla', () => { G().fx?.('hit'); utle(0, 'kaas', ['üks suss ja kolm saiakotti', 'kass vaatas vastu nagu omanik', 'siin lõhnab nagu Kerbi kott']); }, { on: () => tk() < 1 }); }

      // kõlar, mille järgi tantsida
      { const [x, z] = koht(-12672, -2.4), y = maa(x, z), M = vorm(x, y, z, .4); M.k(.55, .75, .4, 0, 0, 0, tume); M.t(.17, .17, .05, 0, .2, .2, 0x55565c, 12).rotation.x = H2; M.t(.08, .08, .05, 0, .55, .2, 0x55565c, 10).rotation.x = H2; K.takista(x - .3, y, z - .25, x + .3, y + .8, z + .25);
        tegu('tants', x, z + 1.3, 'Tantsi kõlari ees', () => { if (!hoia({ x, z: z + 1.6, a: PI, y, kestus: 9, nupp: 'Lõpeta tantsimine', eye: 1.6, cam: [2.8, .3, 3.8], pose: (m, t) => { G().pose(m, t, 0); m.body.position.y = Math.abs(Math.sin(t * 4)) * .1; m.torso.rotation.z = Math.sin(t * 2) * .25; for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) a.rotation.set(-1.2 + Math.sin(t * 4 + s) * .9, 0, s * .5); }, tiks: (t, sc) => { sc.face = K.raam.a + PI + Math.sin(t * .9) * 1.6; } })) return; G().fx?.('accordion'); utle(0, 'tants', ['puusad läksid omapäi', 'see on spordiala', 'ära filmi. või filmi', 'põlved helistavad hiljem']); pt('tants', 30, 'tantsisid keset Rüütlit'); }); }

      // papist rüütel, kelle taha peituda
      { const [x, z] = koht(-12646, 2.6), y = maa(x, z), M = vorm(x, y, z); M.k(.9, 1.4, .06, 0, 0, 0, 0x9aa0a8); M.k(.6, .5, .06, 0, 1.4, 0, 0x9aa0a8); M.k(.3, .28, .08, 0, 1.5, 0, 0x1c1c1e); M.k(.14, .4, .07, 0, 1.9, 0, punane); M.k(.5, .6, .07, -.2, .5, -.01, 0x3a5aa0); K.takista(x - .45, y, z - .06, x + .45, y + 1.8, z + .06);
        tegu('rüütel', x, z + .8, 'Pista nägu rüütli sisse', () => { if (!hoia({ x, z: z + .22, a: PI, y, kestus: 12, nupp: 'Võta nägu välja', eye: 1.6, cam: [0, .12, 3], out: [x, z + 1] })) return; const a = sober(x, z); G().say(a || { p: P().p }, K.pick(['nüüd oled lõpuks keegi', 'rüütel, mine osta õlut', 'soomus sobib, nägu ei']), 2.6); hiljem(2.8, () => utle(0, 'rüütel', ['mu mõõk on pandimajas', 'kus on mu hobune. kus on opel', 'ma kaitsen seda saialuuki surmani'])); pt('ruutel', 35, 'olid Rüütli rüütel'); }); }

      // lahtised asjad: koonused pähe, pink sõbraga, käru sõiduks, mannekeen tantsuks, redel, toolid
      const asi = (n, X, d, a = 0) => { const [x, z] = koht(X, d); K.asi(n, x, z, a, { y: maa(x, z) }); };
      asi('koonus', -12697.5, -2.2); asi('koonus', -12696.7, -2.6, .7); asi('koonus', -12642, 1.8);
      asi('kary', -12731.5, 2.2, 1.9); asi('pink', -12747, -1.8, .15); asi('mannekeen', -12715, -3, .2); asi('redel', -12678.5, 2.8, H2); asi('tool', -12700.6, -.4, 2); asi('tool', -12705.5, .2, -1.1);

      // inimesed
      const kohta = (X, d, a, nimi, jutt, look, pose) => { const [x, z] = koht(X, d); return inim(x, z, a, nimi, jutt, look, pose); };
      kohta(-12709, 1.2, .9, 'peigmees Timo', ['pulmad on homme. vist minu', 'see loor ei ole minu. enam on', 'kui keegi küsib, ma olen kaubanduskeskuses'], { top: 0xf2f0e8, hair: 0x6a4a2a, age: 31 });
      kohta(-12742, 2.3, -2.4, 'taksoootaja Kai', ['takso tuleb viie minuti pärast. juba tund', 'kingad on käes, jalad on läinud', 'ära räägi minuga, ma loen aknaid'], { top: 0xd86a9a, female: 1, hair: 0xd8b870, age: 27 });
      kohta(-12664, 1.5, 2.2, 'öövaht Elmar', ['siin ei tohi midagi. tehke vaikselt', 'eile viidi üks pink ära. kahekesi', 'koonus peas pole veel kuritegu'], { top: 0x2a3448, hair: 0xc8c8c8, age: 63 });
    }, tapp: []
  });
}
