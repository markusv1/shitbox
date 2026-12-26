// "Itaalia trühvlid": a sack of potatoes from onu Ülo, a potato dressed up as a truffle (polish, dirt, label, velvet), three invented buyers, the market warden, a chef who fries one, a run and the cucumber barrel.
// State: S.lugu.o (all JSON). Where the warden, the buyers and the chef walk is not saved: after continuing they set off again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, V, clamp, pick, wrap } = G, PI = Math.PI, o = () => (G.S.lugu.o ||= {}), say = M.say;
  const op = (id, l, fn, q) => ({ ...G.op('rk:' + id, l, fn), ...q }), PEA = { pea: 1, jrk: -2 };
  const muud = () => ['habe', 'kerb', 'euro', 'vargas', 'boge'].filter(q => q != G.who), S0 = i => muud()[i];
  // the market's own frame: x east, z south from the middle of the square
  const X = 3525, Z = 47137, maa = (x, z) => W.support(x, z, W.ground(x, z) + 1.2), K = (u, v, h = 0) => { const x = X + u, z = Z + v; return [x, maa(x, z) + h, z]; }, mk = (u, v, nimi, h = 1.7) => [...K(u, v, h), nimi];
  const LETT = [2, -1], KOTT = [9.6, 2.6], TYNN = [-8, 1], PINK = [-8, -2.55], uni = (u, v, r = 1.6) => !P.car && Math.hypot(P.p.x - X - u, P.p.z - Z - v) < r;
  const ULO = { p: V(0, 0, 0) };
  const oeldud = {}, uus = (k, l) => l[(oeldud[k] = (oeldud[k] ?? -1) + 1) % l.length];

  // ---------- the things in the world, made again whenever they are missing
  const mm = {}; let SILT = null, siltTekst = '';
  const omad = new Map(), mat = c => omad.get(c) || omad.set(c, new T.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0, flatShading: true })).get(c), kast = (g, w, h, d, c, x, y, z, ry = 0) => { const q = G.mesh(new T.BoxGeometry(w, h, d), mat(c), x, y, z, g); q.rotation.y = ry; return q; };
  const mugul = (g, x, y, z, c, s = 1, k = 0) => { const q = G.mesh(new T.SphereGeometry(.075 * s, 7, 5), mat(c), x, y, z, g); q.scale.set(1.3, .8, 1); q.rotation.y = k; return q; };
  const grupp = (nimi, fn) => { if (!mm[nimi]) { const g = new T.Group(); fn(g); G.scene.add(g); mm[nimi] = g; } return mm[nimi]; };
  const ara = nimi => { mm[nimi]?.removeFromParent(); delete mm[nimi]; };
  const sildiPilt = () => { const t = o().nimi || 'TARTUFO DI RAPLA'; if (SILT && siltTekst == t) return SILT; const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#f4ecd4'; g.fillRect(0, 0, 256, 64); g.strokeStyle = '#8a6a20'; g.lineWidth = 5; g.strokeRect(4, 4, 248, 56); g.fillStyle = '#2a1a08'; g.font = 'italic bold 26px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 128, 34, 232); siltTekst = t; SILT = new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }); return SILT; };
  const lettLk = { p: V(0, 0, 0), face: 0, w: .68, l: .38, v: 0, liik: 'sein' };
  // the sack by Ülo's stall or on its way, the stand (an upturned crate) and the tray of goods
  function asjad() {
    const x = o(), i = G.S.lugu.i;
    if (i == 0) { const g = grupp('kott', g => { G.mesh(new T.CylinderGeometry(.24, .3, .55, 9), mat(0xa8875a), 0, .28, 0, g); G.mesh(new T.CylinderGeometry(.1, .22, .14, 9), mat(0x8a6c42), 0, .6, 0, g); for (let k = 0; k < 5; k++) mugul(g, Math.sin(k * 1.9) * .34, .06, Math.cos(k * 1.9) * .34, 0xb89058, 1, k); }); if (x.kott) g.position.set(P.p.x + Math.sin(P.face) * .42, P.p.y + .55, P.p.z + Math.cos(P.face) * .42); else g.position.set(...K(...KOTT)); g.scale.setScalar(x.kott ? .7 : 1); } else ara('kott');
    const lett = grupp('lett', g => { kast(g, 1.3, .7, .7, 0x9a7440, 0, .35, 0); for (const q of [-.66, .66]) kast(g, .04, .7, .72, 0x54361f, q, .35, 0); }); lett.position.set(...K(...LETT)); lettLk.p.copy(lett.position); W.liikuv.add(lettLk);
    if (x.samet && !mm.samet) { grupp('samet', g => { kast(g, 1.42, .04, .82, 0x6e1030, 0, .72, 0); kast(g, 1.42, .34, .03, 0x6e1030, 0, .55, .41); kast(g, 1.42, .34, .03, 0x6e1030, 0, .55, -.41); }); } mm.samet?.position.copy(lett.position);
    if (x.faas == 3 && mm.silt?.userData.t != x.nimi) { ara('silt'); grupp('silt', g => { const q = new T.Mesh(new T.PlaneGeometry(.62, .155), sildiPilt()); q.position.set(0, .52, .435); g.add(q); g.userData.t = x.nimi; }); } mm.silt?.position.copy(lett.position);
    const t = grupp('alus', g => { kast(g, .9, .04, .5, 0xc8ced2, 0, 0, 0); g.userData.m = []; for (let k = 0; k < 9; k++) g.userData.m.push(mugul(g, -.32 + k % 5 * .16, .07, k < 5 ? -.1 : .11, 0xb89058, 1, k)); });
    const must = (x.faas || 0) >= 2 ? 0x241a12 : x.faas == 1 ? 0x0e0c0c : 0xb89058; if (t.userData.c !== must) { t.userData.c = must; for (const q of t.userData.m) q.material = mat(must); }
    const alles = 9 - (x.k || 0) * 2 - (x.praad ? 1 : 0); t.userData.m.forEach((q, k) => q.visible = k < alles);
    t.visible = i >= 1 && x.peit != 'tynn';
    if (x.peit == 'kaes') t.position.set(P.p.x + Math.sin(P.face) * .45, P.p.y + 1.05, P.p.z + Math.cos(P.face) * .45), t.rotation.y = P.face;
    else if (x.peit == 'pink') t.position.set(...K(PINK[0], PINK[1], .5)), t.rotation.y = 0;
    else t.position.set(...K(LETT[0], LETT[1], x.samet ? .77 : .73)), t.rotation.y = 0;
  }

  // ---------- somebody who walks up to the stand. Not saved: made again when he is missing
  let kaija = null, kaijaK = '', tee = null, kohal = false;
  function tule(nimi, look, a, b, kiirus = 1.3) { if (kaijaK != nimi) { mine(); kaijaK = nimi; kaija = M.inimene({ x: X + a[0], z: Z + a[1], look, nimi, a: PI / 2 }); tee = [X + b[0], Z + b[1], kiirus]; kohal = false; kaija.ise = 1; } }
  function mine() { if (kaija) M.rahvasAra(kaija); kaija = null; kaijaK = ''; tee = null; kohal = false; }
  function kond(dt) { if (!kaija || !tee) return; const [x, z, v] = tee, p = kaija.p, d = Math.hypot(x - p.x, z - p.z); if (d < .15) { tee = null; kohal = true; kaija.g.rotation.y = Math.atan2(P.p.x - p.x, P.p.z - p.z); kaija.ise = 0; return; } const n = Math.min(d, v * dt); p.x += (x - p.x) / d * n; p.z += (z - p.z) / d * n; p.y = maa(p.x, p.z); kaija.g.rotation.y = Math.atan2(x - p.x, z - p.z); }
  // somebody who goes away is not waited for
  let lahkujad = [];
  function lahku(a) { if (!kaija) return; const q = kaija; q.ise = 1; lahkujad.push({ q, x: X + a[0], z: Z + a[1] }); kaija = null; kaijaK = ''; tee = null; kohal = false; }
  function lahkub(dt) { for (const l of [...lahkujad]) { const p = l.q.p, d = Math.hypot(l.x - p.x, l.z - p.z); if (d < .3) { M.rahvasAra(l.q); lahkujad.splice(lahkujad.indexOf(l), 1); continue; } p.x += (l.x - p.x) / d * 2.6 * dt; p.z += (l.z - p.z) / d * 2.6 * dt; l.q.g.rotation.y = Math.atan2(l.x - p.x, l.z - p.z); } }

  // ---------- stand at the crate with the camera on it
  const leti = () => { const [x, y, z] = K(LETT[0], LETT[1] - .85); M.hold({ x, y, z, face: 0, pose() { } , vaade: M.vaade(K(LETT[0] + 2.2, LETT[1] + 2.6, 2.3), K(LETT[0], LETT[1], .8), [70, 50]) }, { out: [x, y, z, 0] }); };

  // ---------- the potato: polish all round, the right amount of dirt, the label straight
  function trhv() {
    const x = o(), PW = 360; let t = 0, faas = x.faas || 0, v = [0, 0, 0, 0, 0, 0], mull = 0, vigu = 0, tekst = '', tt = 0, kt = 0;
    const ees = () => (Math.floor(t * 1.5 / (PI / 3)) % 6 + 6) % 6, kalle = () => .65 * Math.sin(t * 2.1), lubab = () => .13 + Math.min(.2, vigu * .06), utle = (s, d = 1.4) => { tekst = s; tt = d; };
    const faasi = () => { x.faas = ++faas; if (faas >= 3) x.toos = 0; vigu = 0; t = 0; G.fx('pick'); G.save(); if (faas >= 3) { M.lopp(); M.lase(); G.add(90, 'tegid kartulist itaallase'); say('P', 'üks tehtud. ülejäänud kaheksa samamoodi, silmad kinni', 2.8); } };
    const q = M.alusta({ nimi: 'trhv', joon: 1, get faas() { return faas; }, get ees() { return ees(); }, get tehtud() { return v; }, get mull() { return mull; }, get kalle() { return kalle(); },
      tick(dt) {
        t += dt; tt -= dt; const g = document.getElementById('lmP').getContext('2d'), kiri = (s, X0, Y, sz, c = '#fff6df', al = 'center', lai = 330) => { g.font = `400 ${sz}px "Lilita One","Arial Black",sans-serif`; g.fillStyle = c; g.textAlign = al; g.fillText(s, X0, Y, lai); }, kk = (X0, Y, w, h, c) => { g.fillStyle = c; g.fillRect(X0, Y, w, h); };
        g.clearRect(0, 0, PW, 170); kk(0, 0, PW, 170, '#241811ee');
        kiri(faas == 0 ? 'SAAPAVIKS: määri iga külg üks kord' : faas == 1 ? 'MULD: parajalt, mitte peenar' : 'SILT: kleebi kui on sirge', PW / 2, 24, 18, '#ffd23f');
        const cx = faas == 1 ? 130 : 180, cy = 98, ov = (c, rx, ry, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(cx, cy, rx, ry, a, 0, 7); g.fill(); };
        ov(faas ? '#7a5a30' : '#d8b070', 77, 51); ov(faas ? '#1c1410' : '#b89058', 74, 48);
        g.save(); g.beginPath(); g.ellipse(cx, cy, 74, 48, 0, 0, 7); g.clip();
        if (faas == 0) { const a = t * 1.5; for (let k = 0; k < 6; k++) { const m = k * PI / 3 - a + PI / 6, c = Math.cos(m); if (c <= 0) continue; const X0 = cx + Math.sin(m) * 66; if (v[k]) kk(X0 - 24 * c, cy - 50, 48 * c, 100, v[k] > 1 ? '#3a3442' : '#140f0d'); g.fillStyle = '#7a5a30'; g.fillRect(X0 - 2 * c, cy - 20 + k * 6, 6 * c, 6); } }
        if (faas >= 1) for (let k = 0; k < Math.round(faas == 1 ? mull : 68); k++) { const a = k * 2.4, r = Math.sqrt((k % 50 + .5) / 50); g.fillStyle = k % 3 ? '#6a4a2a' : '#8a6a3a'; g.fillRect(cx + Math.cos(a + k) * r * 70, cy + Math.sin(a + k) * r * 44, 5, 4); }
        g.restore();
        if (faas == 0) { kk(cx - 2, 46, 4, 14, '#ffd23f'); for (let k = 0; k < 6; k++) kk(132 + k * 17, 152, 13, 9, v[k] ? '#5aa84a' : '#5b4a3a'); }
        if (faas == 1) { kk(250, 40, 30, 118, '#5b4a3a'); kk(250, 158 - 118 * .8, 30, 118 * .25, '#5aa84a'); kk(244, 158 - 118 * clamp(mull, 0, 100) / 100 - 2, 42, 4, '#ffd23f'); }
        if (faas >= 2) { g.save(); g.translate(cx, cy + 4); g.rotate(kalle()); kk(-52, -14, 104, 28, '#f4ecd4'); kiri(x.nimi || 'TARTUFO', 0, 5, 12, '#2a1a08', 'center', 94); g.restore(); g.strokeStyle = '#5aa84a'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 92, cy + 4); g.lineTo(cx - 78, cy + 4); g.moveTo(cx + 78, cy + 4); g.lineTo(cx + 92, cy + 4); g.stroke(); }
        if (tt > 0) kiri(tekst, PW / 2, faas == 0 ? 146 : 44, 14, '#b8ff9a');
      },
      nupud: () => faas == 0 ? [['Määri viksi', () => { if (t - kt < .15) return; kt = t; const k = ees(); if (v[k]) { v[k]++; utle(uus('topelt', ['läigib nagu peigmehe king', 'see külg on juba itaallane', 'topelt viks, topelt hind'])); G.fx('hit'); return; } v[k] = 1; G.fx('swing'); if (v.every(Boolean)) faasi(); else utle(uus('viks', ['must nagu maksuamet', 'ilus. peaaegu seen', 'haiseb nagu kirikukingad', 'ära lakku'])); }]]
        : faas == 1 ? [['Raputa mulda', () => { mull = Math.min(100, mull + 17 + Math.random() * 9); G.fx('swing'); utle(uus('mull', ['ehtne Rapla muld', 'seal on vihmauss. lisandväärtus', 'veel natuke päritolu', 'see on juba peenar'])); }], ['Puhu maha', () => { mull = Math.max(0, mull - 11 - Math.random() * 7); G.fx('swing'); utle(uus('puhu', ['puhusid endale silma', 'pool Itaaliat lendas minema'])); }], ['Valmis muld', () => { if (mull >= 55 && mull <= 82 || vigu >= 2) return faasi(); vigu++; utle(mull < 55 ? 'liiga puhas, keegi ei usu' : 'see on lillepott, mitte trühvel', 2); G.fx('hit'); }]]
          : [['Kleebi silt', () => { if (Math.abs(kalle()) < lubab()) return faasi(); vigu++; utle(uus('silt', ['viltu. nagu su elu', 'silt jäi näpu külge', 'proovi uuesti, käsi väriseb'])); G.fx('hit'); }]]
    });
    return q;
  }

  // ---------- step 1: an idea and a sack
  const samm = q => ({ ...q, tick(dt, t) { M.tick(dt, t); if (W.on(X, Z)) { asjad(); ULO.p.set(...K(10.9, 2)); omad.forEach(m => m.emissiveIntensity = .4 * W.U.uOo.value); } kond(dt); lahkub(dt); q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; if ((!M.raagib && !P.sc) || q.alati) q.nupud?.(l); }, cont() { q.cont?.(); }, start() { q.start?.(); } });
  const hakka = (k, l) => { if (!o()[k]) { o()[k] = 1; M.jutt(l); } };
  const kott = samm({
    id: 'kott', todo: () => o().kott ? 'vii kartulikott turuplatsi kastile' : 'onu Ülo müüb kõike muud. ka kartuleid. osta kott',
    mark: () => o().kott ? mk(...LETT, 'KAST') : mk(...KOTT, 'KARTUL'),
    tick() { if (!o().kott && uni(2, 0, 14)) hakka('idee', [[S0(0), 'mul on neli senti ja äriidee'], [S0(1), 'see on halb järjekord'], [S0(0), 'itaalia trühvlid. tonn kilo'], ['P', 'meil pole trühvleid'], [S0(0), 'keegi pole trühvlit näinud. TÄPSELT']]); },
    nupud(l) { const x = o();
      if (!x.kott && uni(...KOTT, 2.4)) l.push(op('osta', G.S.eur >= 2 ? 'Osta kartulikott (2 €)' : 'Võta kott võlgu', () => { G.maksa(2); x.kott = 1; G.fx('pick'); G.add(40, 'ostsid koti mulda ja kartulit'); G.save(); M.jutt([[ULO, 'mis sa nii paljuga teed, sul pole naistki'], ['P', 'eksport'], [ULO, G.S.eur ? 'ekspordi siis kott tagasi ka' : 'kirjutan su võla seina peale']]); }, PEA));
      if (x.kott && uni(...LETT, 2.2)) l.push(op('kast', 'Pane kott kasti peale', () => { x.kott = 0; x.valmis = 1; G.fx('hit'); G.save(); }, PEA)); },
    ok: () => !!o().valmis && !M.raagib, skip() { o().valmis = 1; o().kott = 0; }
  });

  // ---------- step 2: the potato becomes a truffle
  const NIMED = ['TARTUFO DI RAPLA', 'PIEMONTE PREMIUM', 'ITAALIA (PEAAEGU)'];
  const teo = samm({
    id: 'tee', todo: () => (o().faas || 0) < 3 ? 'tee kartulist trühvel: viks, muld, silt' : 'kata kast sametiga',
    mark: () => mk(...LETT, (o().faas || 0) < 3 ? 'TÖÖKODA' : 'SAMET'),
    start() { o().valmis = 0; }, cont() { },
    tick() { hakka('tj', [[S0(0), 'viks on. muld on. silt on'], [S0(1), 'häbi ei ole'], [S0(0), 'seda pole retseptis']]); if (o().toos && !M.nyyd && uni(...LETT, 4)) { leti(); trhv(); } },
    nupud(l) { const x = o(); if (!uni(...LETT, 2.6)) return;
      if ((x.faas || 0) < 3) l.push(op('tee', x.faas ? 'Tee trühvel edasi' : 'Tee trühvel', () => { if (!x.nimi) return G.vali('Mis sildile kirjutad', NIMED.map(n => ({ label: n, fn: () => { x.nimi = n; x.toos = 1; G.save(); leti(); trhv(); } }))); x.toos = 1; G.save(); leti(); trhv(); }, PEA));
      else l.push(op('samet', 'Laota samet', () => { x.samet = 1; G.fx('swing'); G.add(30, 'kartul sai sametist voodi'); G.save(); M.jutt([['P', 'vanaema kardin. tema enam ei vaata'], [S0(1), 'ta vaatab. ülevalt. häbeneb']]); }, PEA)); },
    ok: () => !!o().samet && (o().faas || 0) >= 3 && !M.raagib && !M.nyyd, skip() { Object.assign(o(), { faas: 3, samet: 1, nimi: NIMED[0] }); M.lopp(); M.lase(); }
  });

  // ---------- step 3: three buyers, each with a weak spot
  const OSTJAD = [
    { nimi: 'proua Virve', look: { woman: true, age: 66, hair: 0xc9a86a, hairStyle: 'bun', top: 0x5a2a5a, pants: 0x2a1a2a }, silt: 'kübarata kuninganna', hind: 9,
      tere: ['mu naabril on kaaviar', 'mul peab olema midagi, mis ta vihale ajab'], oige: ['Üks parun Itaalias sööb ainult neid', 'parun. KAS TA ON VALLALINE', 'parun'], valed: [['Väga soodne, kilohind', 'soodne. ma ei ole mingi soodne inimene'], ['Kasvas meie oma aias', 'aias. nagu mingi porgand. fui']], lopp: ['panen selle vitriini ja naabri akna poole', 'kui parun helistab, anna mu number'] },
    { nimi: 'härra Arvo', look: { age: 61, hair: 0x8a8a8a, hairStyle: 'short', stache: true, top: 0x3a5a3a, belly: .7 }, silt: 'termos ja umbusk', hind: 12,
      tere: ['kas siin keemiat on', 'ma ei söö midagi, mis pole mullas olnud'], oige: ['Mulda on siin rohkem kui trühvlit', 'ausalt öeldud. ma tunnen ausa mulla ära', 'muld'], valed: [['Laboris kontrollitud', 'LABORIS. nad on sulle kiibi sisse pannud'], ['Läigib nagu uus auto', 'auto. mina käin rattaga ja sööki ei poleeri']], lopp: ['ta lakkus seda. maitseb saapaviksi järele. HEA', 'selline maitse, nagu lapsepõlves isa saabas'] },
    { nimi: 'Siim, toidukriitik', look: { age: 29, hair: 0x2a1c14, hairStyle: 'mullet', beard: true, top: 0x1c1c20, pants: 0x4a3a2a }, silt: 'märkmik ja arvamus', hind: 15,
      tere: ['ma söön ainult looga toitu', 'kes selle leidis'], oige: ['Vana emis Rosalinda, ta on nüüd pensionil', 'emis pensionil. ma nutan. see läheb artiklisse', 'Rosalinda'], valed: [['Onu Ülo kastist', 'ülo. kas see on mingi Itaalia piirkond. ei ole'], ['Ise leidsin, ninaga', 'sa ei näe välja nagu keegi, kellel on nina jaoks aega']], lopp: ['maitse on sügav, natuke jalatsine', 'annan viis kartulit. tähti. ma mõtlesin tähti'] }
  ];
  const praegu = () => OSTJAD[o().k || 0];
  function nagu() {
    const x = o(), Q = praegu(); leti(); M.noel({ nimi: 'HOIA NÄGU', nupp: 'HOIA', mitu: 3, vaja: 2, laius: .25 + Math.min(.2, (x.naerd || 0) * .08), kiirus: 1.05, valja: 'Aitab küll',
      teeb(ok) { if (kaija) say(kaija, ok ? uus('usk', ['hm. tõsine nägu', 'ta ei pilguta. professionaal', 'aus silmavaade']) : uus('naer', ['miks su suunurk tõmbleb', 'kas sa naersid', 'sul tuli ninast õhku']), 2); },
      lopp(h, i, katki) { M.lase(); if (katki) return; if (h < 2 && (x.naerd || 0) < 2) { x.naerd = (x.naerd || 0) + 1; G.toast('purskasid naerma. võta nägu kokku, uuesti', 'bad'); say('P', 'see oli aevastus. itaalia aevastus', 2.6); G.save(); return; }
        G.eur = G.S.eur + Q.hind; G.fx('cash'); G.add(100, `müüsid kartuli ${Q.hind} euroga`); if (h < 2) say(kaija, 'naerad rõõmust. ma saan aru. mina ka', 2.8); x.k = (x.k || 0) + 1; x.jutt = 0; x.naerd = 0; G.save(); const l = kaija; M.jutt([[l, Q.lopp[0]], [l, Q.lopp[1]], () => lahku([-19, 6])]); } });
  }
  const myyk = samm({
    id: 'myyk', todo: () => !praegu() ? 'kaup on müüdud. lase tal minna' : !kohal ? `seisa kasti juures, ostja tuleb (${(o().k || 0) + 1}/3)` : o().jutt ? `hoia nägu sirge: ${praegu().nimi}` : `${praegu().nimi}: ${praegu().silt}. vali õige jutt`,
    mark: () => kaija && kohal && praegu() ? [kaija.p.x, kaija.p.y + 2.1, kaija.p.z, praegu().nimi.replace(/,.*/, '').split(' ').pop().toUpperCase()] : mk(...LETT, 'LETT'),
    start() { o().k = 0; o().jutt = 0; o().naerd = 0; }, cont() { o().oeld = -1; },
    tick() { const x = o(), Q = praegu(); if (!Q) return; if (!M.raagib) tule(Q.nimi, Q.look, [-11, 3], [LETT[0] - .2, LETT[1] + 1.4], 3.4); if (kohal && kaija && x.oeld !== x.k && !M.raagib && !M.nyyd && uni(...LETT, 9)) { x.oeld = x.k; M.jutt([[kaija, Q.tere[0]], [kaija, Q.tere[1]]]); } },
    nupud(l) { const x = o(), Q = praegu(); if (!Q || !kohal || !uni(...LETT, 4)) return; if (x.jutt) { l.push(op('nagu', 'Hoia nägu', nagu, PEA)); return; }
      const v = [[Q.oige[0], Q.oige[1], 1], ...Q.valed]; [1, 0, 2].map(i => (i + (x.k || 0)) % 3).forEach(i => { const [t, vastus, ok] = v[i]; if (x.vale?.includes(x.k + ':' + i)) return; l.push(op('lugu' + i, 'Ütle: ' + t, () => { say('P', t.toLowerCase(), 2.2); if (ok) { x.jutt = 1; G.save(); M.jutt([2.2, [kaija, vastus], [kaija, 'vaata mulle silma ja ütle, et see on päris']]); } else { (x.vale ||= []).push(x.k + ':' + i); G.fx('hit'); M.jutt([2.2, [kaija, vastus], [S0(x.k % 4), uus('aita', ['loe ta nägu, mitte hinnasilti', 'proovi midagi, mis talle korda läheb', 'ta pole veel läinud. jätka valetamist'])]]); } })); }); },
    ok: () => (o().k || 0) >= 3 && !M.raagib, skip() { o().k = 3; mine(); M.lopp(); M.lase(); }
  });

  // ---------- step 4: the market warden
  let tuli = 0;
  const AILI = { woman: true, age: 55, hair: 0x6a2a1a, hairStyle: 'short', top: 0xd8e020, pants: 0x22262c, belly: .6 };
  const PEIDUD = { tynn: ['Uputa trühvlid tünni', TYNN, 'KURGITÜNN'], pink: ['Istu trühvlite peale', PINK, 'PINK'] };
  let uuesti = 0;
  const istuPingile = () => { const [a, y, b] = K(...PINK); M.hold({ x: a, y, z: b + .05, face: 0, pose: G.sit, eye: 1.1 }, { out: [a, maa(a, b + 1.1), b + 1.1, 0] }); };
  function peida(k) { const x = o(); x.peit = k; G.fx(k == 'tynn' ? 'splash' : 'hit'); G.save(); if (k == 'pink') { istuPingile(); say('P', 'soe ja muljutud. nagu peab', 2.4); } else say('P', 'nad ujuvad. trühvel ei tohiks ujuda', 2.6); }
  function vilista() {
    const x = o(); M.noel({ nimi: 'VILISTA SÜÜTULT', nupp: 'VILISTA', mitu: 3, vaja: 2, laius: .26 + Math.min(.2, (x.vilin || 0) * .08), kiirus: .95, valja: 'Aitab küll',
      teeb(ok) { M.toon(ok ? 1400 : 500, .25, .08, 'sine', 0, ok ? 1900 : 300); if (kaija) say(kaija, ok ? uus('vil', ['ilus viis', 'mu kadunud mees vilistas ka. enne kui kadus']) : uus('vil2', ['see oli peer v vile', 'sa puhud õhku ja sülge']), 2); },
      lopp(h, i, katki) { if (katki) return; if (h < 2 && (x.vilin || 0) < 2) { x.vilin = (x.vilin || 0) + 1; say(kaija, 'inimene, kes nii halvasti vilistab, varjab midagi. veel kord', 3); G.save(); return; }
        x.lainud = 1; G.add(120, 'Aili ei leidnud midagi peale sinu'); G.save(); M.jutt([[kaija, x.peit == 'pink' ? 'sa istud imelikult. käi arsti juures' : 'keegi on mu kurgivee mustaks teinud'], [kaija, x.peit == 'pink' ? 'mitte Boge juures' : 'ma joon seda hommikuti'], [kaija, 'ja kui ma siin itaallasi näen, saavad nad trahvi'], () => lahku([-20, -2])]); } });
  }
  const korra = samm({
    id: 'korrapidaja', alati: true, todo: () => !o().lainud && Math.hypot(P.p.x - X, P.p.z - Z) > 40 ? 'mine turule tagasi, korrapidaja nuusib su kauba kallal' : o().lainud ? o().peit == 'kaes' ? 'vii trühvlid kasti peale tagasi' : 'korrapidaja läks. võta trühvlid peidust' : !o().peit ? 'KORRAPIDAJA TULEB. korja trühvlid kastilt' : o().peit == 'kaes' ? 'peida trühvlid: kurgitünni või pingi alla istudes' : tuli ? 'vilista, nagu oleks süda puhas' : 'oota, näo pealt ei tohi midagi näha olla',
    mark: () => { const x = o(); if (Math.hypot(P.p.x - X, P.p.z - Z) > 40) return mk(...LETT, 'TURG'); if (x.lainud) return x.peit == 'kaes' ? mk(...LETT, 'KAST') : mk(...PEIDUD[x.peit]?.slice(1, 2)[0] || LETT, 'TRÜHVLID', 1.6); if (x.peit == 'kaes') { const k = Math.hypot(P.p.x - X - TYNN[0], P.p.z - Z - TYNN[1]) < Math.hypot(P.p.x - X - PINK[0], P.p.z - Z - PINK[1]) ? 'tynn' : 'pink'; return mk(...PEIDUD[k][1], PEIDUD[k][2], 1.6); } if (!x.peit) return mk(...LETT, 'TRÜHVLID'); return kaija ? [kaija.p.x, kaija.p.y + 2.1, kaija.p.z, 'AILI'] : mk(...PEIDUD[x.peit][1], 'PEIDUS'); },
    start() { Object.assign(o(), { peit: 0, lainud: 0, vahel: 0, vilin: 0 }); }, cont() { tuli = 0; uuesti = 1; },
    tick(dt) { const x = o(); if (uuesti && W.on(X, Z)) { uuesti = 0; if (x.peit == 'pink' && !P.sc && uni(...PINK, 4)) istuPingile(); } if (x.lainud) return; if (Math.hypot(P.p.x - X, P.p.z - Z) > 40) { if (kaija) { mine(); tuli = 0; } return; } if (!kaija && !M.raagib) { tuli = 0; tule('Aili, turu korrapidaja', AILI, [-17, 4], [LETT[0] - .3, LETT[1] + 1.5], 2.2 - (x.vahel || 0) * .2); G.fx('ring'); M.jutt([[S0(1), 'KOLLANE VEST. PEIDA ÄRA'], [kaija, 'kellel siin luba on']]); }
      if (tee && x.peit && x.peit != 'kaes') tee[2] = 3.6;
      if (kohal && kaija && !tuli && !M.raagib) { tuli = 1;
        if (x.peit && x.peit != 'kaes') M.jutt([[kaija, 'mulle öeldi, et siin müüakse seeni'], ['P', 'mis seeni'], [kaija, 'sa näed välja liiga rahulik']]);
        else { x.vahel = (x.vahel || 0) + 1; if (x.vahel >= 3) { x.lainud = 1; x.peit = 'kaes'; M.jutt([[kaija, 'need on kartulid ju. ma ei viitsi'], [kaija, 'mul lõppeb tööaeg. tee mis tahad'], () => lahku([-20, -2])]); G.save(); } else { x.peit = 0; G.fx('hit'); M.jutt([[kaija, 'mis need mustad asjad on. ma võtan ühe proovi'], [kaija, 'käin tualetis ja tulen tagasi. ära liiguta'], () => mine()]); G.toast('jäid vahele. ta tuleb kohe uuesti', 'bad'); } } } },
    nupud(l) { const x = o();
      if (M.nyyd) return;
      if (!x.lainud) { if (!x.peit && uni(...LETT, 2.6)) l.push(op('korja', 'Korja trühvlid kokku', () => { x.peit = 'kaes'; G.fx('pick'); G.save(); }, PEA));
        if (x.peit == 'kaes') for (const [k, q] of Object.entries(PEIDUD)) if (uni(...q[1], 1.9)) l.push(op('peida_' + k, q[0], () => peida(k), PEA));
        if (x.peit && x.peit != 'kaes' && tuli && kaija) l.push(op('vile', 'Vilista süütult', vilista, { ...PEA, sc: 1 })); }
      else if (x.peit && x.peit != 'kaes' && uni(...PEIDUD[x.peit][1], 2.2)) l.push(op('vota', 'Võta trühvlid tagasi', () => { x.peit = 'kaes'; M.lase(); G.fx('pick'); G.save(); }, { ...PEA, sc: 1 }));
      else if (x.peit == 'kaes' && uni(...LETT, 2.6)) l.push(op('tagasi', 'Pane trühvlid letile', () => { x.peit = 0; x.valmis2 = 1; G.fx('hit'); G.save(); }, PEA)); },
    ok: () => !!o().valmis2 && !M.raagib, skip() { Object.assign(o(), { peit: 0, lainud: 1, valmis2: 1 }); mine(); M.lopp(); M.lase(); }
  });

  // ---------- step 5: a chef who fries one on the spot
  const RAUL = { age: 47, hair: 0x3a2a1a, hairStyle: 'bald', stache: true, top: 0xf0f0ea, pants: 0x2a2a30, belly: 1 };
  let auruT = 0;
  const pliit = () => grupp('pliit', g => { kast(g, .5, .6, .5, 0x54361f, 0, .3, 0); kast(g, .42, .12, .34, 0x2a5a9a, 0, .66, 0); G.mesh(new T.CylinderGeometry(.2, .16, .06, 12), mat(0x1c1c20), 0, .75, 0, g); kast(g, .05, .03, .3, 0x1c1c20, 0, .76, .32); for (let k = 0; k < 4; k++) G.mesh(new T.CylinderGeometry(.045, .045, .015, 8), mat(0xe8c060), Math.sin(k * 1.7) * .08, .79, Math.cos(k * 1.7) * .08, g); });
  const lehvita = () => { leti(); M.vahel({ nimi: 'LEHVITA LÕHN MINEMA', nupud: ['Lehvita vasakule', 'Lehvita paremale'], mitu: 14, teeb(k) { G.fx('swing'); if (kaija && (k == .5)) say(kaija, 'miks sa mu panni tuulutad', 2.4); }, lopp() { const x = o(); x.lehv = 1; M.lase(); G.save(); M.jutt([[kaija, 'ja nüüd maitsen'], 1, [kaija, '...'], 1.2, [kaija, 'see on KARTUL'], [kaija, 'see on Rapla kartul. ma kasvatasin selle'], ['P', 'Rosalinda eksis'], () => { x.jooks = 1; G.fx('smash'); }]); } }); };
  const kokk = samm({
    id: 'kokk', todo: () => !o().praad ? 'kokk tahab trühvlit. müü talle üks' : 'ta praeb seda. lehvita praekartuli lõhn minema',
    mark: () => kaija && kohal ? [kaija.p.x, kaija.p.y + 2.1, kaija.p.z, 'KOKK'] : mk(...LETT, 'LETT'),
    start() { Object.assign(o(), { praad: 0, lehv: 0, jooks: 0 }); }, cont() { o().oeld2 = 0; if (o().lehv) o().jooks = 1; },
    tick(dt) { const x = o(); if (!x.jooks) tule('meisterkokk Raul', RAUL, [-12, 3], [LETT[0] + 1.3, LETT[1] + 1.2], 3.2); if (kohal && !x.oeld2 && !M.raagib && uni(...LETT, 9)) { x.oeld2 = 1; if (!x.praad) M.jutt([[kaija, 'kuulsin, et siin on trühvlid'], [kaija, 'olen neid söönud kaks korda. ühe korra unes']]); }
      if (x.praad) { const g = pliit(); g.position.set(...K(LETT[0] + 1.3, LETT[1] + .2)); if ((auruT -= dt) < 0 && !x.lehv) { auruT = .5; G.puff(V(g.position.x, g.position.y + .85, g.position.z), 3, 0xd8d8d0, { sp: .3, up: 1.2 }); } } },
    nupud(l) { const x = o(); if (!kohal || !uni(...LETT, 4)) return;
      if (!x.praad) l.push(op('myy', 'Müü talle trühvel (20 €)', () => { x.praad = 1; G.eur = G.S.eur + 20; G.fx('cash'); G.save(); M.jutt([[kaija, 'kakskümmend. odav'], [kaija, 'aga päris asja proovitakse kohapeal, praetult'], [S0(0), 'EI ole vaja'], [kaija, 'mul on pliit kotis. alati']]); }, PEA));
      else if (!x.lehv) l.push(op('lehvita', 'Lehvita lõhna', lehvita, PEA)); },
    ok: () => !!o().jooks && !M.raagib && !M.nyyd, skip() { Object.assign(o(), { praad: 1, lehv: 1, jooks: 1 }); M.lopp(); M.lase(); }
  });

  // ---------- step 6: run round the market, into the cucumber barrel
  const RING = [[-13, 12, 'SOKILETI TAGA'], [13, -4, 'ÜLE PLATSI']];
  let laks = 0, seisab = 0, pann = null, tunnis = 0, moodas = 0;
  const tunni = () => { const [a, y, b] = K(...TYNN), [u, , w] = K(TYNN[0], TYNN[1] + 1.3); M.hold({ x: a, y: y - .42, z: b, face: PI / 2, eye: 1.5, pose: m => { m.armL.rotation.z = 1.1; m.armR.rotation.z = -1.1; }, vaade: M.vaade(K(TYNN[0] + 3.2, TYNN[1] + 2.6, 2.2), K(TYNN[0], TYNN[1], .9), [68, 48]) }, { out: [u, maa(u, w), w, 0] }); };
  const jooks = samm({
    id: 'jooks', todo: () => { const x = o(); return x.sees ? 'istu kurgivees ja ole kurk' : (x.punkt || 0) < 2 ? `JOOKSE. Raul ajab panniga taga, ${(x.punkt || 0) + 1}/3` : 'hüppa kurgitünni'; },
    mark: () => { const n = o().punkt || 0; return n < 2 ? mk(RING[n][0], RING[n][1], RING[n][2], 1.5) : mk(...TYNN, 'KURGITÜNN', 1.6); },
    start() { Object.assign(o(), { punkt: 0, sees: 0, pannid: 0 }); seisab = 2; moodas = 0; }, cont() { seisab = 2.5; tunnis = 0; moodas = 0; },
    tick(dt, t) { const x = o(); if (!uni(0, 0, 60) && !P.car && !kaija) return; if (!kaija && !moodas) { const a = Math.atan2(P.p.x - X, P.p.z - Z); const koht = k => [clamp(P.p.x - X - Math.sin(a + k) * 8, -18, 16), clamp(P.p.z - Z - Math.cos(a + k) * 8, -5, 9)], vaba = [1, -1, .4, -.4, 2, -2].find(k => { const [u, v] = koht(k); return !W.hits(X + u, maa(X + u, Z + v) + .2, Z + v, .3, 1.2); }); tule('meisterkokk Raul', RAUL, koht(vaba ?? 1), [0, 0]); tee = null; seisab = Math.max(seisab, 2); M.jutt([[kaija, 'TULE SIIA, TRÜHVEL']]); }
      if (!pann && kaija) { pann = new T.Group(); G.mesh(new T.CylinderGeometry(.19, .16, .06, 12), mat(0x1c1c20), 0, 0, 0, pann); kast(pann, .05, .04, .32, 0x1c1c20, 0, 0, -.3); G.scene.add(pann); }
      if (pann) pann.visible = !!kaija; if (!kaija) return; const p = kaija.p; seisab -= dt;
      if (!x.sees) { const d = Math.hypot(P.p.x - p.x, P.p.z - p.z), a = Math.atan2(P.p.x - p.x, P.p.z - p.z); if (seisab <= 0 && d > .9) { const v = Math.max(1.6, 2.9 - (x.pannid || 0) * .45) * dt; for (const k of [0, .8, -.8, 1.6, -1.6]) { const nx = p.x + Math.sin(a + k) * v, nz = p.z + Math.cos(a + k) * v; if (!W.hits(nx, maa(nx, nz) + .2, nz, .25, 1.2)) { p.x = nx; p.z = nz; p.y = maa(nx, nz); break; } } } kaija.g.rotation.y = a;
        if (d < 1.15 && seisab <= 0 && !P.car) { seisab = 3; x.pannid = (x.pannid || 0) + 1; G.fx('hit'); G.puff(V(P.p.x, P.p.y + 1.4, P.p.z), 14, 0xffe060, { sp: 2 }); say(kaija, uus('pann', ['PANN', 'see oli Piemonte tervitus', 'ja see on kuumuse eest']), 2); say('P', uus('ai', ['ai mu kukal', 'see oli teflon', 'ma maksan ühe euro tagasi']), 2.2); }
        else if (seisab <= 0 && (laks -= dt) < 0) { laks = 4.5; say(kaija, uus('huud', ['ma praen SU ära', 'kakskümmend eurot, sa vorst', 'Rosalindat pole olemas', 'ma kirjutan sellest toidublogisse']), 2.2); }
        const n = x.punkt || 0; if (n < 2 && uni(...RING[n].slice(0, 2), 2.5)) { x.punkt = n + 1; G.fx('pick'); G.save(); } }
      else { if (!tunnis) { tunnis = 1; tunni(); moodas = 0; tee = [X + TYNN[0] + 1.4, Z + TYNN[1] + .4, 2.6]; M.jutt([2, [kaija, 'kuhu ta läks'], [kaija, 'keegi on tünni jätnud suure kurgi'], ['P', 'krõks'], [kaija, 'elus kurk. täna ei ole minu päev'], () => { moodas = 1; lahku([-22, 6]); G.add(150, 'olid veerand tundi soolakurk'); }]); } else if (!M.raagib && !moodas && !tee) moodas = 1;
        if (tunnis && !M.hoiab && !x.valja) tunni(); }
      if (pann) { pann.visible = !!kaija; if (kaija) pann.position.set(p.x + Math.sin(kaija.g.rotation.y) * .35, p.y + 1.45 + (seisab > 2.5 ? -.4 : Math.sin(t * 8) * .08), p.z + Math.cos(kaija.g.rotation.y) * .35), pann.rotation.y = kaija.g.rotation.y; } },
        ok: () => !!o().valja, skip() { o().valja = 1; mine(); M.lase(); }
  });
  // in the barrel he is held: the button to climb out has to come through the pose
  const tynni = () => { const x = o(); x.sees = 1; G.fx('splash'); G.puff(V(...K(TYNN[0], TYNN[1], 1.1)), 24, 0x8aa040, { sp: 2, up: 3 }); G.save(); };
  jooks.opts = l => { if (M.opts(l)) return; const x = o(); if (x.sees) { if (moodas && !M.raagib) l.push(op('roni', 'Roni tünnist välja', () => { x.valja = 1; M.lase(); G.fx('splash'); say('P', 'haisen nagu pühapäeva hommik', 2.8); }, { ...PEA, sc: 1, lopp: 1 })); return; } if (!P.sc && (x.punkt || 0) >= 2 && uni(...TYNN, 2)) l.push(op('tynni', 'Hüppa kurgitünni', tynni, PEA)); };

  return {
    id: 'rapla_kartul', nimi: 'Itaalia trühvlid',
    sammud: [kott, teo, myyk, korra, kokk, jooks],
    lopp() { M.kinni(); for (const k of Object.keys(mm)) ara(k); W.liikuv.delete(lettLk); omad.forEach(m => m.dispose()); omad.clear(); pann?.removeFromParent(); pann = null; kaija = null; kaijaK = ''; tee = null; kohal = false; lahkujad = []; SILT?.map.dispose(); SILT?.dispose(); SILT = null; tuli = tunnis = moodas = 0; }
  };
});
