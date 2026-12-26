// "Pakime ja lähme Pärnu": a heap of stuff by the Opel, a shape game at the boot (what does not fit goes on the roof), three straps over the rolled boat, a stretch of Rapla where the roof sheds, the long middle skipped, and Greg in the boat.
// State: S.lugu.o = { kus: { item: 'sees' | 'katus' | 'maas' } (none: still in the heap; the boat 'paat' too), kaes: item in the arms, ruut: 15 cells of the boot and back seat, rihm: [3 tensions], wp, maas: { item: [x, z] }, kukk: falls, kohal, lahti: [3], rull: pushes, greg }.
Lugu(G => {
  const M = Samm.lovi_mang(G), { W, P, T, pick, clamp, wrap } = G, PI = Math.PI, say = M.say, o = () => (G.S.lugu.o ||= {});
  const oeldud = {}, uus = (k, l) => { const q = oeldud[k] ||= []; if (q.length >= l.length) q.length = 0; const x = pick(l.filter(x => !q.includes(x))); q.push(x); return x; };
  const op = (id, l, fn) => G.op('pak:' + id, l, fn), PAIK = [3665, 46811, -PI / 2], PARKLA = [-15200.9, 139279.3, -1.82], HOOV = [-15214.2, 139270.7];
  const TEE = [[3638, 46822], [3650, 46875], [3641, 46955], [3627, 47000], [3603, 47122], [3586, 47212], [3560, 47385], [3541, 47550]], AUK = [2, 5];
  // the stuff: cells in the boot, where in the heap (metres of the car), what is said
  const ASJAD = {
    viin: { n: 'viinakast', v: '#c2413a', k: [[0, 0], [1, 0]], h: [1.7, -4.2], r: ['see läheb enne inimesi', 'kast. ettevaatlikult, nagu vastsündinu', 'kui see puruneb, sõidame koju'] },
    longer: { n: 'longerokülmik', v: '#3a7ac0', k: [[0, 0], [1, 0], [0, 1], [1, 1]], h: [-1.8, -4.4], r: ['jää on juba vesi', 'raske nagu kaineks saamine', 'külmik ilma juhtmeta. ehk kapp'] },
    grill: { n: 'grill', v: '#7d7f84', k: [[0, 0], [0, 1], [0, 2], [1, 2]], h: [-3.7, -2.4], r: ['eelmise aasta vorst on veel sees', 'grill haiseb nagu suvi', 'üks jalg on lühem. nagu Boge jutul'] },
    luik: { n: 'roosa luik', v: '#ff7ab8', k: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], h: [3.6, -1.6], r: ['ta vaatab mind. kogu aeg', 'õhku välja ei lase, mul pole nii palju kopsu', 'luik on täiskasvanud mehe otsus'] },
    toru: { n: 'joonistustoru', v: '#4a4d55', k: [[0, 0], [1, 0], [2, 0], [3, 0]], h: [-3, .9], r: ['seal on projekt. tähtaeg oli teisipäev', 'arhitekt võtab töö kaasa ja ei ava', 'toru sees võib olla ka vorst'] },
    sai: { n: 'Alxi saiakott', v: '#d9a35a', k: [[0, 0], [1, 0], [2, 0], [1, 1]], h: [.5, -5.4], r: ['jorr, ära istu saia peale', 'saia on viie päeva jagu. kaheks tunniks', 'siin on vorst, kurk ja saia. kõik saia'] },
    virsik: { n: 'Virsik', v: '#9a4820', h: [-1.5, 3.6], r: ['tule, sa ei lähe pagasnikku', 'ta on täis vorsti ja põhimõtteid', 'ta limpsib mu kõrva. see on leping'] },
    paat: { n: 'paadirull', v: '#44563f', h: [3.9, 2.2] }
  };
  const PAKITAV = Object.keys(ASJAD).filter(k => k != 'paat'), kus = k => o().kus?.[k], paki = k => { (o().kus ||= {})[k[0]] = k[1]; }, katusel = () => Object.keys(ASJAD).filter(k => kus(k) == 'katus');

  // ---------- the models
  const mm = {}, B = (g, c, w, h, d, x, y, z) => G.mesh(new T.BoxGeometry(w, h, d), G.mat(c), x, y, z, g), C = (g, c, r0, r1, h, x, y, z, rx = 0, rz = 0) => { const m = G.mesh(new T.CylinderGeometry(r0, r1, h, 9), G.mat(c), x, y, z, g); m.rotation.set(rx, 0, rz); return m; }, S = (g, c, r, x, y, z) => G.mesh(new T.SphereGeometry(r, 8, 6), G.mat(c), x, y, z, g);
  const kuju = {
    viin(g) { B(g, 0x8c2a24, .6, .28, .4, 0, .14, 0); for (let i = 0; i < 6; i++) { const x = -.2 + i % 3 * .2, z = i < 3 ? -.09 : .09; C(g, 0xdfeef4, .045, .05, .16, x, .34, z); C(g, 0xc2413a, .02, .02, .05, x, .45, z); } },
    longer(g) { B(g, 0x2a5d8f, .7, .4, .45, 0, .2, 0); B(g, 0xf0ede4, .73, .08, .48, 0, .44, 0); B(g, 0x26282b, .3, .03, .04, 0, .52, 0); },
    grill(g) { S(g, 0x26282b, .32, 0, .62, 0).scale.y = .62; for (const [x, z] of [[-.2, -.15], [.2, -.15], [0, .22]]) C(g, 0x9aa0a6, .02, .02, .55, x, .27, z); C(g, 0x9aa0a6, .03, .03, .2, 0, .86, 0, 0, PI / 2); },
    luik(g) { const t = G.mesh(new T.TorusGeometry(.36, .2, 8, 14), G.mat(0xff7ab8), 0, .2, 0, g); t.rotation.x = PI / 2; C(g, 0xff7ab8, .08, .12, .6, 0, .55, .44, .25); S(g, 0xff7ab8, .15, 0, .9, .55); C(g, 0xf0a83a, .01, .06, .2, 0, .86, .74, PI / 2); for (const x of [-.09, .09]) S(g, 0x17110f, .025, x, .95, .66); },
    toru(g) { C(g, 0x3a3d44, .07, .07, 1.2, 0, .08, 0, PI / 2); for (const z of [-.62, .62]) C(g, 0xc2413a, .085, .085, .06, 0, .08, z, PI / 2); },
    sai(g) { B(g, 0xb08a58, .55, .35, .35, 0, .18, 0); for (const [x, y] of [[-.15, .4], [.05, .43]]) C(g, 0xd9a35a, .07, .07, .34, x, y, 0, .5); C(g, 0xa3402c, .035, .035, .4, .2, .42, 0, -.3, .5); C(g, 0x4c8a34, .05, .05, .25, .12, .4, .12, .9); },
    virsik(g) { const k = G.varu.virsik?.kuju?.(); if (k) { k.g.position.set(0, 0, 0); g.add(k.g); return 1; } B(g, 0xf7f0e4, .2, .18, .4, 0, .24, 0); S(g, 0x9a4820, .12, 0, .42, .24); for (const x of [-.1, .1]) B(g, 0x7a3616, .05, .18, .08, x, .38, .22); for (const x of [-.07, .07]) for (const z of [-.14, .14]) B(g, 0xf7f0e4, .05, .16, .05, x, .08, z); },
    paat(g) { C(g, 0x44563f, .24, .24, 1.9, 0, .24, 0, PI / 2); for (const z of [-.97, .97]) C(g, 0x2c382a, .2, .2, .08, 0, .24, z, PI / 2); for (const z of [-.5, .5]) C(g, 0xc9a46a, .252, .252, .06, 0, .24, z, PI / 2); B(g, 0x26282b, .12, .08, .7, .2, .4, 0); }
  };
  const asi = k => mm[k] || (mm[k] = (() => { const g = new T.Group(); if (!kuju[k](g)) W.sulata(g); return g; })());
  // where the things lie on the roof: beside the boat and in a tower on top of it
  const KATUS = { paat: [0, 1.7, -.8], luik: [0, 2.14, -1.3], grill: [0, 2.1, -.2], longer: [-.45, 1.72, -1.3], toru: [.42, 1.72, -.6], viin: [-.42, 1.72, -.5], sai: [.4, 1.72, -1.4] };
  let lend = {};
  const maa = (x, z) => W.support(x, z, W.ground(x, z) + 1.5);
  const kuhi = k => { const [x, z] = ASJAD[k].h, c = Math.cos(PAIK[2]), s = Math.sin(PAIK[2]); return [PAIK[0] + x * c + z * s, PAIK[1] - x * s + z * c]; };
  // every frame the things are where the state says
  const sea = (g, p) => { if (g.parent !== p) p.add(g); };
  const pilt = (dt, t) => {
    const x = o(); for (const k in ASJAD) {
      const s = kus(k), kaes = x.kaes == k; let g = mm[k];
      if (s == 'sees') { g?.removeFromParent(); continue; }
      if (k == 'paat' && x.rull >= 0) { g?.removeFromParent(); continue; }
      if (!s && !kaes) { const [X, Z] = kuhi(k); if (!W.on(X, Z) || Math.hypot(P.p.x - X, P.p.z - Z) > 150) { g?.removeFromParent(); continue; } g = asi(k); sea(g, G.scene); g.position.set(X, maa(X, Z), Z); g.rotation.set(0, PAIK[2] + k.length * .9, 0); if (k == 'virsik') g.position.y += Math.abs(Math.sin(t * 5)) * .02; continue; }
      g = asi(k);
      if (kaes) { sea(g, G.scene); const f = P.face; g.position.set(P.p.x + Math.sin(f) * .55, P.p.y + .75 + Math.sin(t * 7) * .02, P.p.z + Math.cos(f) * .55); g.rotation.set(0, f + (k == 'toru' || k == 'paat' ? PI / 2 : 0), 0); continue; }
      const L = lend[k], u = L ? Math.min(1, (L.t += dt) / .7) : 1;
      if (s == 'katus') { sea(g, G.car.g); const q = KATUS[k]; g.position.set(q[0], q[1] + Math.sin(u * PI) * 1.4, q[2]); g.rotation.set(L && u < 1 ? u * PI * 2 : 0, 0, k == 'paat' && (x.rihm || []).some(v => v < 45) ? Math.sin(t * 6) * .04 * Math.min(1, Math.abs(G.car.s) / 5) : 0); }
      else { sea(g, G.scene); const [X, Z] = x.maas[k], y = W.on(X, Z) ? maa(X, Z) : P.p.y; g.position.set(X, y, Z); g.rotation.set(0, k.length, k == 'paat' ? 0 : .5 * u); if (L && u < 1) { g.position.set(L.x + (X - L.x) * u, y + (1 - u) * 1.8 + Math.sin(u * PI) * .8, L.z + (Z - L.z) * u); g.rotation.x = u * PI * 2; } }
      if (u >= 1) delete lend[k];
    }
  };

  // ---------- the straps over the roof
  let rihmad = [];
  const rihmPilt = () => { const x = o(); for (let i = 0; i < 3; i++) { const on = x.rihm?.[i] != null && !x.lahti?.[i] && kus('paat') == 'katus'; if (!on) { rihmad[i]?.removeFromParent(); continue; } let g = rihmad[i]; if (!g) { g = rihmad[i] = new T.Group(); const c = 0xf07c1e, z = [-.15, -1.45, -.8][i]; if (i < 2) { B(g, c, 1.36, .035, .07, 0, 2.2, z); for (const s of [-1, 1]) B(g, c, .035, .54, .07, s * .68, 1.95, z); } else { B(g, c, .07, .035, 2.3, 0, 2.22, -.6); B(g, c, .05, 1.5, .035, 0, 1.45, .75).rotation.x = -.72; } W.sulata(g); } sea(g, G.car.g); } };

  // ---------- the car of the story: our own Opel, standing where the story needs it
  const paika = (x, z, a) => { G.asemele('opel'); const c = G.car; if (P.car || !W.on(x, z) || Math.hypot(c.p.x - x, c.p.z - z) < .5 && Math.abs(wrap(c.face - a)) < .1) return; c.p.set(x, maa(x, z), z); c.face = a; c.s = 0; c.yy = undefined; c.ootab = 1; };
  const hoiaAuto = () => { G.asemele('opel'); if (!P.car) G.car.oma = true; };
  const L = (x, z) => G.loc(x, z), mk = (x, z, h, t) => [x, (W.on(x, z) ? maa(x, z) : P.p.y) + h, z, t], lahi = (x, z, r) => Math.hypot(P.p.x - x, P.p.z - z) < r, jalgsi = () => !P.car && !P.f && !P.sc;

  // ---------- the friends stand round the heap and watch; Greg is nowhere to be seen
  const SEIS = [[2.6, -6.4], [-2.6, -6.6], [5.4, .2], [-5.2, .4]];
  const rahvas = seisa => { const geg = G.ALL.geg; if (geg && !o().greg && geg.own !== M.peidus) M.peida(geg); let i = 0; for (const g of G.crew) { if (g === geg) continue; if (!seisa || !jalgsi() || !lahi(PAIK[0], PAIK[1], 40)) { if (g.own?.lm) M.vabaks(g); continue; } const [x, z] = SEIS[i++ % 4], q = L(x, z); if (!g.own && W.on(q.x, q.z)) { const k = i; M.laval(g, { x: q.x, z: q.z, y: maa(q.x, q.z), face: Math.atan2(G.car.p.x - q.x, G.car.p.z - q.z), pose: (m, t) => { m.head.rotation.x = .1 + Math.sin(t * .8 + k) * .08; if (k == 2) { m.armR.rotation.x = -1.1; m.armR.userData.k.rotation.x = -1.2 - Math.max(0, Math.sin(t * .9)) * .8; } if (k == 3) m.torso.rotation.z = Math.sin(t * 1.3) * .07; } }); } } };
  const kes = () => pick(G.crew.filter(g => g !== G.ALL.geg));
  const tikk = (dt, t) => { M.tick(dt, t); if (G.lugu1 && G.S.lugu) { pilt(dt, t); rihmPilt(); } };

  // ---------- the shape game: five wide, three deep, the top row is the back seat; a thing is pushed in from the boot until it stops
  const RW = 5, RH = 3, ruut = () => o().ruut?.length == RW * RH ? o().ruut : (o().ruut = Array(RW * RH).fill(0));
  const keera = k => { const l = k.map(([x, y]) => [-y, x]), a = Math.min(...l.map(q => q[0])), b = Math.min(...l.map(q => q[1])); return l.map(([x, y]) => [x - a, y - b]); };
  const laius = k => Math.max(...k.map(q => q[0])) + 1, korgus = k => Math.max(...k.map(q => q[1])) + 1;
  const vabaS = (k, x, y) => k.every(([u, v]) => y + v >= 0 && y + v < RH && !ruut()[(y + v) * RW + x + u]);
  const kukub = (k, x) => { let y = RH - korgus(k); if (!vabaS(k, x, y)) return -1; while (y > 0 && vabaS(k, x, y - 1)) y--; return y; };
  const pandud = (k, mida) => { paki([k, mida]); o().kaes = null; };
  const katusele = (k, x, z) => { pandud(k, 'katus'); lend[k] = { t: 0 }; G.fx('swing'); M.siis(.7, () => G.fx('clank')); say('P', uus('katus', ['katus kannatab kõik ära', 'üles. gravitatsioon on homse mure', 'katusel on värske õhk', 'ta saab seal tuult ja vabadust', 'kui ta maha kukub, siis ta ei tahtnudki tulla']), 2.4); };
  const KOIK = [['habe', 'kõik peal. keegi ei hingagi'], ['kerb', 'paat veel']];
  const mang = k => {
    let kuju_ = ASJAD[k].k, x = 0, c = null, v = 0;
    const lopp = () => { M.lopp(); if (PAKITAV.every(kus)) M.jutt(KOIK); };
    M.alusta({ nimi: 'paki', joon: 1, get mahub() { return kukub(kuju_, x) >= 0; }, get x() { return x; }, tick() {
      c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, K = (t, x, y, s, col = '#fff6df', al = 'left', max = 160) => { c.font = `700 ${s}px "PT Sans",Arial,sans-serif`; c.fillStyle = col; c.textAlign = al; c.fillText(t, x, y, max); };
      c.clearRect(0, 0, 360, 170); R(0, 0, 360, 170, '#241811ee'); const s = 32, X = 14, Y = 26, rr = ruut(), y = kukub(kuju_, x);
      K('TAGAISTE JA PAGASNIK', X + 80, 18, 13, '#ffd23f', 'center'); for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) { const q = rr[j * RW + i]; R(X + i * s + 1, Y + j * s + 1, s - 2, s - 2, q ? ASJAD[q]?.v : j ? '#4a382a' : '#5d4630'); }
      R(X, Y + s - 1, RW * s, 2, '#aab4bc'); R(X, Y + RH * s + 2, RW * s, 4, '#c2413a');
      for (const [u, w] of kuju_) { const py = y < 0 ? RH - korgus(kuju_) + w : y + w; c.globalAlpha = .75; if (py >= 0) R(X + (x + u) * s + 4, Y + py * s + 4, s - 8, s - 8, y < 0 ? '#ff5040' : ASJAD[k].v); c.globalAlpha = 1; }
      K(ASJAD[k].n.toUpperCase(), 190, 40, 17); K(y < 0 ? 'ei mahu siit' : 'lükka sisse', 190, 62, 14, y < 0 ? '#ff9a8a' : '#b8ff9a');
      const m = Math.min(...kuju_.map(q => q[0])); for (const [u, w] of kuju_) R(192 + (u - m) * 17, 76 + w * 17, 15, 15, ASJAD[k].v);
      K('katusel: ' + katusel().length, 272, 100, 13, '#cbbfae'); K('täida auto: ◀ ▶ ja Keera, siis Lükka sisse', 180, 147, 14, '#fff6df', 'center', 340); K('mis ei mahu, viska katusele', 180, 164, 14, '#ffd23f', 'center', 340);
    }, nupud: () => [['Vii ◀', () => { x = x > 0 ? x - 1 : RW - laius(kuju_); G.fx('pick'); }], ['Vii ▶', () => { x = x < RW - laius(kuju_) ? x + 1 : 0; G.fx('pick'); }], ['Keera', () => { kuju_ = keera(kuju_); x = Math.min(x, RW - laius(kuju_)); G.fx('pick'); }],
      ['Lükka sisse', () => { const y = kukub(kuju_, x); if (y < 0) { G.fx('hit'); say(kes(), uus('eimahu', ['ei lähe, jumala eest', 'sa ei lahenda seda jõuga', 'pööra või viska katusele', 'mina pakkisin eelmine kord. läks ukseta', 'nagu kaheksa meest liftis'])); return; } for (const [u, w] of kuju_) ruut()[(y + w) * RW + x + u] = k; pandud(k, 'sees'); G.fx('hit'); G.add(10 + kuju_.length * 3, ASJAD[k].n + ' on sees'); say('P', ASJAD[k].r[2], 2.4); lopp(); }],
      ['Viska katusele', () => { katusele(k); lopp(); }]] });
  };

  // ---------- the steps
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; q.opts?.(l); } });
  const pagas = () => L(0, -3.1), kaugel = () => !lahi(PAIK[0], PAIK[1], 45), koju = l => { if (kaugel() && !P.sc && !P.car) l.push(op('koju', 'Mine tagasi kola juurde', () => G.kiirsoit(PAIK[0] + 4, PAIK[1] + 4, PI).then(ok => { if (ok && P.car) G.autost(); }))); };
  const vabadAsjad = () => PAKITAV.filter(k => !kus(k) && o().kaes != k);
  const pakk = samm({
    id: 'paki',
    todo: () => { const k = o().kaes; return PAKITAV.every(kus) ? 'kõik peal. paat veel' : kaugel() ? 'mine Opeli ja kola juurde' : k ? k == 'virsik' ? 'vii Virsik autosse, istmele' : `vii ${ASJAD[k].n} pagasniku juurde` : `paki auto: ${PAKITAV.filter(kus).length}/${PAKITAV.length}, ise valid järjekorra`; },
    mark: () => { if (M.nyyd) return null; if (kaugel()) return mk(PAIK[0], PAIK[1], 3, 'KOLA'); if (o().kaes) { const q = pagas(); return mk(q.x, q.z, 1.8, 'PAGASNIK'); } const l = vabadAsjad().map(k => [k, ...kuhi(k)]).sort((a, b) => Math.hypot(a[1] - P.p.x, a[2] - P.p.z) - Math.hypot(b[1] - P.p.x, b[2] - P.p.z)); return l[0] ? mk(l[0][1], l[0][2], 1.4, ASJAD[l[0][0]].n.toUpperCase()) : null; },
    start() { Object.assign(o(), { kus: {}, kaes: null, ruut: null, rihm: [null, null, null], wp: 0, maas: {}, kukk: 0, kohal: 0, lahti: [0, 0, 0], rull: -1, greg: 0 }); this.cont(); G.toast('vii asjad ükshaaval pagasniku juurde'); G.toast('PÄRNU. nädalavahetus. auto on tühi, maa on täis', 'huge'); M.jutt([['habe', 'kõik mahub. ma olen IT-mees, ma tihendan'], ['euro', 'kaks päeva. miks meil on luik'], ['vargas', 'jorr luik on külaline'], ['boge', 'kus Greg on'], ['kerb', 'ütles et tuleb ise. kuidagi']]); },
    cont() { G.varu.rahu = true; },
    tick() { hoiaAuto(); paika(...PAIK); rahvas(true); const p = pagas(); if (M.nyyd?.nimi == 'paki' && (!jalgsi() || !lahi(p.x, p.z, 3.5))) M.lopp(); },
    opts(l) {
      koju(l); if (!jalgsi() || kaugel()) return; const k = o().kaes, q = pagas();
      if (!k) { for (const n of vabadAsjad().map(n => [n, Math.hypot(P.p.x - kuhi(n)[0], P.p.z - kuhi(n)[1])]).filter(n => n[1] < 1.8).sort((a, b) => a[1] - b[1]).slice(0, 2)) l.push(op('v_' + n[0], 'Võta ' + ASJAD[n[0]].n, () => { o().kaes = n[0]; G.fx('pick'); say('P', ASJAD[n[0]].r[0], 2.4); if (Math.random() < .4) M.siis(1.6, () => say(kes(), ASJAD[n[0]].r[1])); })); return; }
      if (lahi(q.x, q.z, 1.9)) { if (k == 'virsik') l.push(op('koer', 'Pane Virsik istmele', () => { pandud('virsik', 'sees'); G.add(30, 'Virsik valis koha ise: juhi oma'); G.fx('boing'); M.jutt([['habe', 'koer katusele ei lähe. enne lähen mina'], ['boge', 'ta istub käigukangi peal. olgu'], ...PAKITAV.every(kus) ? KOIK : []]); })); else l.push(op('paki', 'Hakka paigutama', () => mang(k))); }
      l.push({ ...op('tagasi', 'Pane asi maha', () => { o().kaes = null; G.fx('hit'); say('P', 'mine tagasi hunnikusse, mõtle järele', 2.2); }), lopp: 1 });
    },
    ok: () => PAKITAV.every(kus) && !M.nyyd && !M.raagib, skip() { for (const k of PAKITAV) paki([k, k == 'virsik' ? 'sees' : 'katus']); o().kaes = null; M.lopp(); }
  });

  // the boat up and three straps
  const RIHM = [['esirihm', -1.6, -.15], ['tagarihm', -1.6, -1.6], ['ninarihm', 0, 3.1]];
  const rihmaJuures = (i, d) => { const q = L(RIHM[i][1], RIHM[i][2]); return jalgsi() && lahi(q.x, q.z, d); };
  const krokx = i => {
    let v = 40, t = 0, c = null, w = 0; const viga = () => (o().viga ||= [0, 0, 0])[i] || 0, lo = viga() >= 2 ? 50 : 62, hi = viga() >= 2 ? 92 : 80;
    const naeb = () => v + Math.sin(t * 5.3) * (v > 20 ? 3 + M.purju() * 7 : 0);
    M.alusta({ nimi: 'rihm', i, joon: 1, get v() { return naeb(); }, get lo() { return lo; }, get hi() { return hi; }, tick(dt) {
      t += dt; w = Math.max(0, w - dt); c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, K = (s, x, y, n, col = '#fff6df', al = 'center') => { c.font = `700 ${n}px "PT Sans",Arial,sans-serif`; c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y, 320); };
      c.clearRect(0, 0, 360, 170); R(0, 0, 360, 170, '#241811ee'); K(RIHM[i][0].toUpperCase() + ': PARAJALT PINGULE', 180, 20, 17, '#ffd23f'); K('krõksuta roheliseni, siis Jäta nii', 180, 40, 13);
      const X = p => 20 + p * 3.2; R(20, 56, 320, 30, '#5b4a3a'); R(X(lo), 56, X(hi) - X(lo), 30, '#5aa84a'); R(X(hi), 56, 340 - X(hi), 30, '#8a3a30'); R(X(clamp(naeb(), 0, 100)) - 3, 46, 6, 50, '#ffd23f');
      // the strap itself: the looser the deeper it sags
      c.strokeStyle = '#f07c1e'; c.lineWidth = 7; c.beginPath(); c.moveTo(20, 122); c.quadraticCurveTo(180, 122 + (100 - v) * .4 + Math.sin(t * (6 + v / 6)) * w * 14, 340, 122); c.stroke();
      K(v < lo - 20 ? 'ripub nagu pesu' : v < lo ? 'natuke lõtv' : v <= hi ? 'kumiseb õigesti' : 'katus oigab', 180, 162, 14, v > hi ? '#ff9a8a' : '#cbbfae');
    }, nupud: () => [['Krõksuta', () => { v += 12 + Math.random() * 5; w = 1; M.toon(90 + v * 3, .09, .1, 'square'); G.fx('clank'); if (v > 100) { (o().viga ||= [0, 0, 0])[i] = viga() + 1; v = 40; M.lopp(); G.fx('smash'); say('P', uus('katki', ['AI KRT mu sõrm', 'KRAKS. see oli rihm. vist', 'katus on nüüd lohuga, iseloom juures', 'lukk lendas naabri aeda']), 2.4); M.siis(.8, () => { if (!M.nyyd && G.S.lugu && rihmaJuures(i, 3)) krokx(i); }); } }],
      ['Lase järele', () => { v = Math.max(0, v - 10); M.toon(120, .1, .07, 'sawtooth'); }],
      ['Jäta nii', () => { const q = Math.round(naeb()); (o().rihm ||= [null, null, null])[i] = clamp(q, 0, 100); M.lopp(); G.fx('pick'); if (q >= lo && q <= hi) G.add(30, RIHM[i][0] + ' laulab kitarrina'); else say(kes(), q < lo ? uus('lotv', ['see hoiab ainult lootusest', 'ma olen sellist sõlme näinud. maanteel, tükkidena', 'lõtv. nagu sinu lubadused']) : uus('kova', ['paat on nüüd kaks paati', 'liiga kõvasti, uksed ei käi enam', 'auto läks keskelt kitsamaks'])); }]] });
  };
  const paat = samm({
    id: 'rihmad',
    todo: () => kaugel() ? 'mine Opeli juurde' : kus('paat') != 'katus' ? 'tõsta paadirull katusele' : `tõmba rihmad peale: ${o().rihm.filter(v => v != null).length}/3`,
    mark: () => { if (M.nyyd) return null; if (kaugel()) return mk(PAIK[0], PAIK[1], 3, 'OPEL'); if (kus('paat') != 'katus') { const [x, z] = kuhi('paat'); return mk(x, z, 1.4, 'PAAT'); } const i = o().rihm.findIndex(v => v == null); if (i < 0) return null; const q = L(RIHM[i][1], RIHM[i][2]); return mk(q.x, q.z, 1.8, RIHM[i][0].toUpperCase()); },
    start() { this.cont(); M.jutt([['boge', 'paat katusele ja rihmad. parajalt'], ['vargas', 'mis on parajalt'], ['boge', 'nagu žgutt. enne kui käsi ära kukub']]); },
    cont() { G.varu.rahu = true; o().kaes = null; },
    tick() { hoiaAuto(); paika(...PAIK); rahvas(true); if (M.nyyd?.nimi == 'rihm' && !rihmaJuures(M.nyyd.i, 3.5)) M.lopp(); },
    opts(l) {
      koju(l); if (!jalgsi() || kaugel()) return;
      if (kus('paat') != 'katus') { if (lahi(...kuhi('paat'), 2.2)) l.push(op('paat', 'Haara paadirull', () => { katusele('paat'); G.add(30, 'paat on katusel, selg on maas'); M.jutt([['habe', 'kolme peale. ÜKS. kaks. KURAT'], ['euro', 'paat oli raskem kui müügikuulutuses']]); })); return; }
      RIHM.forEach(([n, x, z], i) => { const q = L(x, z); if (o().rihm[i] == null && lahi(q.x, q.z, 1.7)) l.push(op('r' + i, 'Pinguta: ' + n, () => krokx(i))); });
    },
    ok: () => kus('paat') == 'katus' && o().rihm.every(v => v != null) && !M.nyyd, skip() { paki(['paat', 'katus']); o().rihm = [70, 70, 70]; M.lopp(); }
  });

  // through Rapla: whatever is on the roof comes off when he brakes, turns hard or finds a hole
  let v0 = 0, puhke = 0, tooAuto = 0;
  const too = () => { if (!tooAuto || !jalgsi() || !W.on(P.p.x, P.p.z)) return; tooAuto = 0; if (!lahi(G.car.p.x, G.car.p.z, 60)) G.kutsu('opel', P.p.x, P.p.z); };
  const maas = () => Object.keys(o().maas);
  const pillu = miks => {
    const x = o(); if (puhke > 0 || x.kukk >= 4 || !P.car) return; let l = katusel(); const lotv = x.rihm.some(v => v < 45); if (!lotv || x.kukk) l = l.filter(k => k != 'paat') ; if (!l.length) l = katusel(); if (!l.length) return;
    const k = lotv && !x.kukk && l.includes('paat') ? 'paat' : pick(l); puhke = 7; x.kukk++; const c = G.car, s = x.kukk % 2 ? 1 : -1; let q = L(s * 2.2, -4.5); if (!W.on(q.x, q.z) || W.hits(q.x, maa(q.x, q.z) + .2, q.z, .4, 1) || W.vesi(q.x, q.z) !== null) q = L(0, -4);
    paki([k, 'maas']); x.maas[k] = [+q.x.toFixed(1), +q.z.toFixed(1)]; lend[k] = { t: 0, x: c.p.x, z: c.p.z }; G.fx('hit'); M.toon(300, .5, .12, 'sawtooth', 0, 60); G.toast('peatu ja välju autost', 'bad'); G.toast(`${miks} ${ASJAD[k].n.toUpperCase()} LÄKS`, 'bad');
    M.siis(.5, () => say(kes(), uus('kukk', ['PEATU. peatu peatu peatu', 'midagi läks. loodetavasti Greg', 'ma nägin seda peeglist. ilus kaar', 'keegi peab järele minema, mitte mina', 'see oli kõige kallim asi. või luik', 'jätame sinna. keegi toob järgmisel suvel'])));
  };
  const soit = samm({
    id: 'soit',
    todo: () => maas().length ? `korja üles: ${maas().map(k => ASJAD[k].n).join(', ')}` : o().wp >= TEE.length ? 'kõik on peal' : P.car ? 'sõida noole järgi linnast välja, ettevaatlikult' : 'istu Opelisse',
    mark: () => { const k = maas().sort((a, b) => Math.hypot(o().maas[a][0] - P.p.x, o().maas[a][1] - P.p.z) - Math.hypot(o().maas[b][0] - P.p.x, o().maas[b][1] - P.p.z))[0]; if (k) return mk(...o().maas[k], 1.4, (P.car ? 'VÄLJU: ' : 'KORJA: ') + ASJAD[k].n.toUpperCase()); if (!P.car) return mk(G.car.p.x, G.car.p.z, 2.2, 'OPEL'); const q = TEE[Math.min(o().wp, TEE.length - 1)]; return mk(q[0], q[1], 3, o().wp >= TEE.length - 1 ? 'LINNA PIIR' : 'SIIT'); },
    start() { this.cont(); G.toast('sõida noole järgi. kui midagi kukub, välju ja korja üles'); M.jutt([['habe', 'mina ütlen teed. otse'], ['boge', 'ära pidurda järsult, katusel on meie elu'], ['kerb', 'ja auke ära otsi']]); },
    cont() { G.varu.rahu = true; v0 = 0; puhke = 3; lend = {}; tooAuto = 1; G.asemele('opel'); },
    tick(dt) {
      rahvas(false); G.asemele('opel'); too(); const x = o(), c = G.car, v = Math.abs(c.s); puhke -= dt;
      if (P.car) { const q = TEE[x.wp]; if (q && Math.hypot(c.p.x - q[0], c.p.z - q[1]) < 22) { const i = x.wp++; if (AUK.includes(i)) { c.vy = 2.4; G.fx('smash'); puhke = 0; pillu('AUK!'); } } if (v0 > 6 && (v0 - v) / Math.max(dt, .001) > 10) pillu('PIDUR!'); else if (v > 9 && Math.abs(c.st) > .85) pillu('KURV!'); }
      v0 = v;
    },
    opts(l) {
      const x = o(); for (const k of maas()) if (jalgsi() && lahi(...x.maas[k], 2.4)) { l.push(op('korja', 'Korja ' + ASJAD[k].n + ' üles', () => { const [X, Z] = x.maas[k]; delete x.maas[k]; paki([k, 'katus']); lend[k] = { t: 0, x: X, z: Z }; puhke = 5; G.fx('swing'); G.add(20, ASJAD[k].n + ' lendas tagasi katusele'); say('P', uus('korja', ['täpne vise. ise ka ei usu', 'terve. enam-vähem. vähem', 'viskan tagasi, rihm mõtleb ise', 'keegi ei näinud. kogu tänav nägi']), 2.4); })); break; }
      if (jalgsi() && !maas().length && !lahi(G.car.p.x, G.car.p.z, 60)) l.push(op('opel', 'Mine Opeli juurde', () => { P.p.set(G.car.p.x + 3, maa(G.car.p.x + 3, G.car.p.z), G.car.p.z); }));
      if (P.car && !maas().length && x.wp < TEE.length) l.push(op('lopuni', 'Keri linnast välja', () => { const n = TEE[TEE.length - 1]; G.kiirsoit(n[0], n[1], 0).then(ok => { if (!ok || !G.S.lugu) return; x.wp = TEE.length; if (!x.kukk) { puhke = 0; pillu('LÕPUKURV!'); } }); }));
    },
    ok: () => o().wp >= TEE.length && !Object.keys(o().maas).length && !Object.keys(lend).length, skip() { for (const k of maas()) paki([k, 'katus']); o().maas = {}; o().wp = TEE.length; }
  });

  // the long middle
  const parklas = () => Math.hypot(G.car.p.x - PARKLA[0], G.car.p.z - PARKLA[1]) < 22 && Math.abs(G.car.s) < 3;
  let teel = 0;
  const maantee = samm({
    id: 'maantee',
    todo: () => 'Pärnu maantee: 90 kilti ja üks bungalo',
    mark: () => teel ? null : P.car ? mk(...PARKLA.slice(0, 2), 3, 'SÄÄSESAARE') : mk(G.car.p.x, G.car.p.z, 2.2, 'OPEL'),
    start() { this.cont(); M.jutt([['euro', 'üheksakümmend kilti. bensiin läheb võrdselt'], ['habe', 'mina ei maksa, mina navigeerin'], ['vargas', 'jorr kas saia on veel']]); },
    cont() { G.varu.rahu = true; teel = 0; tooAuto = 1; if (!document.getElementById('pakS')) M.el('style', 'pakS', document.head).textContent = 'body.pakSoit :is(#says,#use,#todo,#suund,#tags,#toasts,#kaartB,#pad,#joy,#raadio,#gauge){visibility:hidden!important}'; },
    tick() { rahvas(false); G.asemele('opel'); too(); if (parklas()) o().kohal = 1; document.body.classList.toggle('pakSoit', !!(teel || M.pimedus)); },
    opts(l) { if (teel || o().kohal) return; l.push(op('parnu', 'Pane Pärnu poole ajama', () => { teel = 1; M.jutt([]); M.pime(1, 'kaheksa laulu, kolm pissipeatust ja üks vaidlus Märjamaa üle'); M.siis(2.2, () => G.kiirsoit(PARKLA[0], PARKLA[1], PARKLA[2]).then(ok => { teel = 0; M.pime(0); if (!ok || !G.S.lugu) return; o().kohal = 1; G.add(60, 'jõudsite Sääsesaarele, keegi ei kettinud. peaaegu'); })); })); },
    ok: () => !!o().kohal && !M.pimedus, skip() { o().kohal = 1; M.pime(0, '', true); }
  });

  // at the bungalow: the straps off, the roll pushed open, Greg
  let rull = null, rulli = 0, naita = 0;
  const siht = () => { const a = [PARKLA[0] - Math.cos(PARKLA[2]) * 3.2, PARKLA[1] + Math.sin(PARKLA[2]) * 3.2], dx = HOOV[0] - a[0], dz = HOOV[1] - a[1], d = Math.hypot(dx, dz); return { a, u: [dx / d, dz / d], f: Math.atan2(dx, dz) }; };
  const rullKoht = n => { const { a, u } = siht(); return [a[0] + u[0] * n * 1.3, a[1] + u[1] * n * 1.3]; };
  const rullPilt = dt => {
    const x = o(); if (x.rull < 0) return; if (!W.on(...rullKoht(0))) return;
    if (!rull) { rull = new T.Group(); const r = new T.Group(), sh = new T.Group(); C(r, 0x44563f, .3, .3, 1.9, 0, 0, 0, 0, PI / 2); for (const s of [-.6, .6]) C(r, 0xc9a46a, .315, .315, .07, s, 0, 0, 0, PI / 2); B(r, 0x26282b, .5, .1, .14, .1, .29, 0); W.sulata(r); const muhk = G.mesh(new T.SphereGeometry(.3, 8, 6), G.mat(0x4d6247), -.1, .15, 0, r); B(sh, 0x44563f, 1.9, .06, 1, 0, .03, .5); B(sh, 0x2c382a, 1.7, .1, .12, 0, .08, .08); W.sulata(sh); rull.add(r, sh); rull.userData = { r, sh, muhk }; G.scene.add(rull); naita = x.rull; }
    naita += clamp(x.rull - naita, -dt * 1.6, dt * 1.6); const { r, sh, muhk } = rull.userData, { a, f } = siht(), [X, Z] = rullKoht(naita), y = maa(X, Z); rull.position.set(a[0], 0, a[1]); rull.rotation.set(0, f, 0); const d = naita * 1.3, k = x.greg ? .18 : 1 - naita * .12; r.position.set(0, y + .3 * k, d); r.rotation.x = x.greg ? 0 : naita * 4.3; r.scale.set(1, k, k); muhk.visible = !x.greg; muhk.scale.setScalar(1 + Math.sin(performance.now() / 420) * .12); sh.position.set(0, maa(a[0], a[1]), 0); sh.visible = d > .05; sh.scale.z = Math.max(.01, d);
  };
  const gregPikali = () => { const g = G.ALL.geg; if (!g || !o().greg || g.own?.lm) return; const [X, Z] = rullKoht(4.4); if (!W.on(X, Z)) return; g.own = null; M.laval(g, { x: X, z: Z, y: maa(X, Z) + .05, face: siht().f + PI, pose: M.lamab }); };
  const lahtiK = i => L(RIHM[i][1], RIHM[i][2]);
  const lahti = samm({
    id: 'rull',
    todo: () => { const x = o(); return x.greg ? 'Greg elab. anna talle pits' : x.lahti.some(v => !v) ? `tee rihmad lahti: ${x.lahti.filter(Boolean).length}/3` : `rulli paat lahti: ${x.rull}/4`; },
    mark: () => { const x = o(); if (x.lopp || x.rull >= 4 && !x.greg) return null; if (x.greg) { const [X, Z] = rullKoht(4.4); return mk(X, Z, 1.2, 'GREG'); } const i = x.lahti.findIndex(v => !v); if (i >= 0) { const q = lahtiK(i); return mk(q.x, q.z, 1.8, RIHM[i][0].toUpperCase()); } const [X, Z] = rullKoht(x.rull); return mk(X, Z, 1.3, 'PAAT'); },
    start() { this.cont(); G.toast('SÄÄSESAARE. meri, mänd, miljard sääske', 'huge'); M.jutt([['kerb', 'ilus. ma ei taha kunagi koju'], ['boge', 'paat enne lahti, joome pärast'], ['habe', 'joome enne, paat lahti pärast. olgu, paat']]); },
    cont() { G.varu.rahu = true; G.asemele('opel'); lend = {}; const x = o(); if (x.rull >= 4) x.greg = 1; if (x.lopp) x.valmis = 1; },
    tick(dt) { rahvas(false); hoiaAuto(); paika(...PARKLA); if (P.car && Math.abs(G.car.s) < 1) G.autost(); rullPilt(dt); gregPikali(); },
    opts(l) {
      const x = o(); if (!jalgsi()) return;
      if (!lahi(PARKLA[0], PARKLA[1], 80)) { l.push(op('tagasi2', 'Mine tagasi auto juurde', () => G.kiirsoit(PARKLA[0], PARKLA[1], PARKLA[2]).then(ok => { if (ok && P.car) G.autost(); }))); return; }
      if (x.greg) { const [X, Z] = rullKoht(4.4); if (lahi(X, Z, 2.4) && !x.lopp) l.push(op('pits', 'Anna Gregile pits', () => { G.fx('gulp'); G.add(100, 'Greg on kohal. paat ka'); x.lopp = 1; M.jutt([['geg', 'aitäh. kus me oleme'], ['habe', 'Pärnus'], ['geg', 'ma tulin ise. ütlesin ju'], ['boge', 'pulss on, mõistust ei olnud enne ka'], ['euro', 'ta sõitis paadis. küsin temalt poole bensiini'], ['geg', 'seal oli mugav. keegi ei rääkinud'], () => { x.valmis = 1; }]); })); return; }
      const i = x.lahti.findIndex(v => !v);
      if (i >= 0) { RIHM.forEach(([n], j) => { const q = lahtiK(j); if (!x.lahti[j] && lahi(q.x, q.z, 1.7)) l.push(op('l' + j, 'Tee lahti: ' + n, () => { x.lahti[j] = 1; G.fx('clank'); say('P', uus('lahti', ['põmm. vabadus', 'sõlm, mille ma ise tegin ja ei tunne', 'rihm lõi vastu kõrva', 'viimane kinni, sõrm ka']), 2.2); if (x.lahti.every(Boolean)) { delete (o().kus || {}).paat; paki(['paat', 'sees']); x.rull = 0; G.fx('smash'); G.toast('KÕMM. paat tuli ise alla', 'bad'); M.siis(.8, () => say(kes(), 'paadi esimene sõit. poolteist meetrit, otse alla', 2.6)); } })); }); return; }
      const [X, Z] = rullKoht(x.rull); if (lahi(X, Z, 2.3) && x.rull < 4 && !rulli) l.push(op('lukka', 'Lükka rulli', () => { x.rull++; G.fx('hit'); M.toon(110, .4, .1, 'sawtooth', 0, 70); rulli = 1; M.siis(.9, () => { rulli = 0; });
        if (x.rull < 4) say(x.rull == 2 ? kes() : 'P', ['paat oigab', 'see paat norskab', 'keskel on muhk. luik oli ju teisel pool'][x.rull - 1], 2.6); else M.siis(1.1, () => { x.greg = 1; G.fx('boing'); G.toast('GREG KUKKUS PAADIST VÄLJA', 'huge'); G.add(80, 'leidsite Gregi'); M.jutt([['geg', 'kas juba Pärnu v'], ['vargas', 'JORR ta oli katusel'], ['geg', 'ma läksin eile paati proovima'], ['kerb', 'ja ärkasid Raplast Pärnusse']]); }); }));
    },
    ok: () => !!o().valmis && !M.raagib, skip() { const x = o(); x.lahti = [1, 1, 1]; paki(['paat', 'sees']); x.rull = 4; x.greg = 1; x.valmis = 1; M.lopp(); }
  });

  return {
    id: 'parnu_pakime', nimi: 'Pakime ja lähme Pärnu', auto: 1,
    sammud: [pakk, paat, soit, maantee, lahti],
    lopp() { M.pime(0, '', true); document.body.classList.remove('pakSoit'); document.getElementById('pakS')?.remove(); M.kinni(); for (const k in mm) { mm[k].removeFromParent(); delete mm[k]; } for (const g of rihmad) g?.removeFromParent(); rihmad = []; rull?.removeFromParent(); rull = null; lend = {}; rulli = 0; teel = 0; G.varu.rahu = false; }
  };
});
