// "Rüütli kihlveod": a night of physical bets on Tartu's Rüütli street (kohad/tartu_ruutli.js): a shopping cart race with a friend in it, a serenade under a balcony, the thrown things carried back and lobbed up to her, a straight line past two invented police and a terrace bench carried to the next bar.
// S.lugu.o: { f: 'enne' | 'trahv' | 'valmis', trahvid: n forfeits worn, voite: n bets won, pink: how the bench ended, n: things back on the balcony, kaes: one of them is carried }. A game itself is never saved: its step offers it again.
Lugu(G => {
  const { T, P, V, clamp, pick, rnd, wrap } = G, M = Samm.lovi_mang(G), PI = Math.PI, o = () => G.S.lugu.o ||= {};
  // the frame of the street (kohad/tartu_ruutli.js): +z towards the square, +x east
  const X0 = 117178.2, Z0 = 113560, A = .351, C = Math.cos(A), S = Math.sin(A), L = (x, z) => [X0 + x * C + z * S, Z0 - x * S + z * C], maa = (x, z) => G.W.ground(...L(x, z)), Y = (x, z, y = 0) => { const [X, Z] = L(x, z); return [X, G.W.ground(X, Z) + y, Z]; };
  const ida = z => z < 9.7 ? 4.65 : 4.6 - (z - 9.7) / 23 * .8, dist = (x, z) => Math.hypot(P.p.x - L(x, z)[0], P.p.z - L(x, z)[1]);
  const OMA = { habe: 'Torja', kerb: 'Kerbi', euro: 'Kaki', vargas: 'Alxi', boge: 'Boge', geg: 'Gregi' }, NIMI = { geg: 'Greg', habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' }, poisid = () => G.crew.filter(g => g.id != G.who), leia = (...ids) => { for (const id of ids) { const g = poisid().find(g => g.id == id); if (g) return g; } };
  const ROLL = () => { const soitja = leia('kerb', 'boge'), luk = poisid().filter(g => g !== soitja), v = [leia('habe', 'euro'), null, null]; v[1] = luk.find(g => g !== v[0]); v[2] = luk.find(g => g !== v[0] && g !== v[1]); return { soitja, lykkaja: v[0], vastane: v[1], kohtunik: v[2] }; };

  // ---------- friends where the story wants them: get() -> [x, z, heading, height] in the street
  function pane(g, get, pose) { if (!g) return; const fn = (dt, t) => { const [x, z, h, dy = 0, sp = 0] = get(), [X, y, Z] = Y(x, z, dy), m = g.m; g.f = P.f; g.p.set(X, y, Z); g.face = h + A; g.v.set(0, 0, 0); m.g.visible = true; if (m.kered && m.keha.geometry !== m.kered[0]) m.keha.geometry = m.kered[0]; G.pose(m, t, sp); pose?.(m, t); m.g.scale.setScalar(1); m.g.position.set(X, y, Z); m.g.rotation.set(0, h + A, 0); }; fn.lm = 1; g.peidus = 0; g.job = null; g.st = ''; g.own = fn; }
  const seis = l => G.crew.forEach((g, i) => { const [x, z, h] = l[i % l.length]; pane(g, () => [x, z, h]); });

  // ---------- props: one group per thing, all gone at the end
  let asjad = {}, visatud = [], kantud = [];
  const grupp = (nimi, tee) => { if (asjad[nimi]) return asjad[nimi]; const g = new T.Group(); tee(g); G.scene.add(g); return asjad[nimi] = g; }, ara = nimi => { asjad[nimi]?.removeFromParent(); delete asjad[nimi]; };
  const kast = (g, c, w, h, d, x, y, z, o) => G.mesh(new T.BoxGeometry(w, h, d), G.mat(c, o), x, y, z, g), toru = (g, c, r0, r1, h, x, y, z, n = 8) => G.mesh(new T.CylinderGeometry(r0, r1, h, n), G.mat(c), x, y, z, g), aseta = (g, x, z, h = 0, dy = 0) => { g.position.set(...Y(x, z, dy)); g.rotation.set(0, h + A, 0); return g; };
  const karu = g => { const m = 0xb8c0c6, p = 0x2a2c30; kast(g, m, .62, .04, .9, 0, .42, 0); for (const s of [-1, 1]) { for (const y of [.62, .86]) kast(g, m, .035, .035, .98, s * .33, y, 0); for (const z of [-.46, -.23, 0, .23, .46]) kast(g, m, .025, .46, .025, s * .325, .64, z); kast(g, p, .04, .4, .04, s * .27, .25, -.4); kast(g, p, .04, .4, .04, s * .27, .25, .4); for (const z of [-.4, .4]) toru(g, p, .08, .08, .06, s * .27, .08, z).rotation.z = PI / 2; } for (const z of [-.49, .49]) for (const y of [.62, .86]) kast(g, m, .68, .035, .035, 0, y, z); for (const x of [-.16, 0, .16]) kast(g, m, .025, .46, .025, x, .64, .49); kast(g, 0xd3452f, .76, .06, .06, 0, 1.0, -.62); kast(g, 0xffd23f, .72, .07, .05, 0, .88, .49); for (const s of [-1, 1]) kast(g, 0xffd23f, .05, .07, 1, s * .345, .88, 0); g.scale.setScalar(1.15); for (const s of [-1, 1]) kast(g, m, .035, .035, .2, s * .33, .93, -.54).rotation.x = .7; G.W.sulata(g); };

  // ---------- what stands in the way: [x, z, r], from the place itself
  const LAUAD = [...[-27, -23.6, -20.2, -16.8, 15, 18.4, 21.8, 25.2].map(z => [ida(z) - .75, z, .8]), ...[-27, -23.6, -20.2].map(z => [-4.25, z, .8]), ...[17, 20.4, 23.8, 27.2].map(z => [-4.3, z, .8])];
  const PAEV = [[2.6, -11], [1.9, -10.3], [-2.8, -13], [2.2, 12], [1.4, 11.3], [-2.6, 31], [-1.9, 31.8]], OHTU = [[-2.2, -30], [-1.3, -29.4], [-1.8, -28.6], [2, -14], [1.3, -13.2], [-2.5, -8], [-1.7, -7.3], [-2.4, -6.5], [1.8, 6], [2.3, 7], [-2.2, 9], [-1.3, 9.4], [2, 29], [1.1, 29.6], [-1.5, 14], [-1.4, 15.2]];
  const takistused = () => [...LAUAD, ...[...PAEV, ...(G.kell >= 17 || G.kell < 5 ? OHTU : [])].map(([x, z]) => [x, z, .3]), [-2.4, 3, .35], [3.6, -7.6, .35], [3.55, -4.9, .2], [3.55, -4.1, .2], [3.55, -3.3, .2], [-4.1, 6, .7], [ida(-22) - 1.5, -22, .15], [-3.6, 22, .15]];
  // out of the circles and back between the houses; returns the push
  const lyka = (p, r, tk) => { let dx = 0, dz = 0; for (const [x, z, R] of tk) { const a = p[0] - x, b = p[1] - z, d = Math.hypot(a, b), m = R + r; if (d < m) { const k = (m - d) / (d || 1); p[0] += a * k; p[1] += b * k; dx += a * k; dz += b * k; } } const u = clamp(p[0], -4.7 + r, ida(p[1]) - .1 - r), v = clamp(p[1], -31.5, 33); dx += u - p[0]; dz += v - p[1]; p[0] = u; p[1] = v; return [dx, dz]; };

  // ---------- the panel: a slim strip of my own
  const lina = () => { const c = document.getElementById('lmP'); c.style.boxShadow = 'none'; /* only the upper strip is painted: no frame around the empty rest */ return c.getContext('2d'); }, riba = (g, pealkiri, paremal = '') => { g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.beginPath(); g.rect(0, 0, 360, 98); g.fill(); g.font = '400 17px "Lilita One","Arial Black",sans-serif'; g.textAlign = 'left'; g.fillStyle = '#ffd23f'; g.fillText(pealkiri, 10, 21, 230); g.textAlign = 'right'; g.fillStyle = '#fff6df'; g.fillText(paremal, 350, 21, 110); }, juhis = (g, puude, klahvid) => sona(g, G.touch ? puude : klahvid, 180, 94, '#ffd23f', 12), triip = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, sona = (g, t, x, y, c = '#fff6df', s = 13) => { g.font = `700 ${s}px "PT Sans",Arial,sans-serif`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(t, x, y, 340); };
  if (!document.getElementById('rkS')) { const e = document.createElement('style'); e.id = 'rkS'; e.textContent = '@media(orientation:landscape) and (max-height:500px){body.lm.rk #elud{display:none}}'; document.head.append(e); }
  // the place's own song in the middle of the street would stand next to the serenade
  const ILMA = q => !/(^|:)laulmine$/.test(q.id);
  const vaade = f => (cam, dt) => { const [a, b, fov] = f(cam.aspect < 1), A1 = V(...a); cam.position.lerp(A1, cam.position.distanceTo(A1) > 12 ? 1 : Math.min(1, dt * 7)); cam.lookAt(...b); const d = M.purju(); cam.rotateZ(Math.sin(G.t * .8) * d * .06); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; };
  const lahti = (x, z, h) => { const s = P.sc; if (s) s.out = [...Y(x, z), h + A]; M.lase(); };

  // ---------- after a bet
  const ASJAD = [
    { nupp: 'Pane koonus pähe', utle: 'nüüd olen ametlik teetöö', tee(m) { const g = new T.Group(); G.mesh(new T.ConeGeometry(.17, .46, 10), G.mat(0xf07c1e), 0, .53, 0, g); G.mesh(new T.ConeGeometry(.12, .1, 10), G.mat(0xf4efe2), 0, .57, 0, g).scale.set(1.04, 1, 1.04); G.mesh(new T.BoxGeometry(.36, .035, .36), G.mat(0xf07c1e), 0, .32, 0, g); m.head.add(g); return g; } },
    { nupp: 'Pane roosa seelik', utle: 'tuul käib alt läbi. ei kurda', tee(m) { const g = new T.Group(); for (const [r, y] of [[.42, .9], [.36, .95]]) { G.mesh(new T.CylinderGeometry(r * .6, r, .1, 14, 1, true), G.mat(0xff7ab8, { side: T.DoubleSide }), 0, y, 0, g); } m.body.add(g); return g; } },
    { nupp: 'Pane ujumisrõngas', utle: 'kui Emajõgi tuleb, olen mina valmis', tee(m) { const g = G.mesh(new T.TorusGeometry(.31, .09, 8, 18), G.mat(0x3ac8e8), 0, 1.12, 0, m.body); g.rotation.x = PI / 2; return g; } },
    { nupp: 'Riputa vorstid kaela', utle: 'see on kee ja õhtusöök', tee(m) { const g = new T.Group(); for (let i = 0; i < 9; i++) { const a = -1.9 + i * .475, q = G.mesh(new T.CylinderGeometry(.038, .038, .13, 6), G.mat(0x9a3a2a), Math.sin(a) * .2, 1.38 - Math.cos(a) * .16, .17 + Math.cos(a) * .05, g); q.rotation.z = PI / 2 + a * .9; } m.body.add(g); return g; } }
  ];
  const ehi = () => { const m = G.ALL[G.who].m, n = o().kantud || []; if (kantud.length == n.length && kantud.every(q => q.parent)) return; for (const q of kantud) q.removeFromParent(); kantud = n.map(i => ASJAD[i].tee(m)); };
  const kaotas = miks => { o().f = 'trahv'; G.fx('ow'); G.toast('kihlvedu kaotatud', 'huge'); M.jutt([[poisid()[0].id, miks], [poisid()[1].id, 'trahv. vali ise, me oleme demokraadid']]); };
  const voitis = (p, tekst, jutud) => { o().f = 'valmis'; o().voite = (o().voite || 0) + 1; G.add(p, tekst); G.fx('big'); M.jutt(jutud); };
  const trahvid = l => { const k = o().kantud ||= [], i = ASJAD.findIndex((_, i) => !k.includes(i));
    l.push(M.op('pits', 'Joo trahvipits', () => { if (G.S.hand) G.setHand(null); G.take('laua'); G.drink('laua'); o().f = 'valmis'; M.jutt([['P', G.who == 'habe' ? 'see pole trahv. see on palk' : pick(['see maitses nagu kaotus', 'maks koputas seestpoolt', 'ema ärgu teadku'])], [poisid()[2].id, 'järgmine']]); }, 0));
    if (i >= 0) l.push(M.op('asi', ASJAD[i].nupp, () => { k.push(i); G.fx('pick'); ehi(); o().f = 'valmis'; G.add(20, 'kandsid kaotust uhkelt'); M.jutt([['P', ASJAD[i].utle], [poisid()[2].id, pick(['jätad õhtu lõpuni selga', 'ilus. ära iialgi võta ära', 'ma teen pildi. ei, kümme'])]]); }, 0)); };

  // ---------- the parts every step shares
  const samm = (id, { todo, koht, nupp, start, mang, paigal, muu }) => {
    let kaib = null;
    const s = {
      id, todo: () => !G.S.lugu ? '' : o().f == 'trahv' ? 'kaotasid. vali trahv' : todo(), mark: () => o().f != 'enne' || M.nyyd ? null : [...Y(...koht, 2.2), 'kihlvedu'],
      start() { o().f = 'enne'; start?.(); this.cont(); }, cont() { kaib = null; M.lopp(); M.lase(); for (const k of Object.keys(asjad)) ara(k); G.varu.vait = G.varu.rahu = true; G.varu.ainult ||= ILMA; document.body.classList.add('rk'); paigal(); },
      tick(dt, t) { M.tick(dt, t); ehi(); if (kaib && M.nyyd !== kaib) { kaib = null; M.lase(); for (const k of Object.keys(asjad)) ara(k); paigal(); } },
      opts(l) { if (M.opts(l)) return; if (M.raagib) return; if (o().f == 'trahv') return trahvid(l); if (o().f == 'enne') { muu?.(l); const n = dist(...koht) < 3.5 && nupp(); if (n) l.push(M.op('samm', n, () => { kaib = mang() || null; }, 0)); } },
      ok: () => o().f == 'valmis' && !M.raagib && !P.drink
    };
    return s;
  };

  // ---------- 1: the bet
  const kihlvedu = samm('kihlvedu', {
    todo: () => 'kuula kihlveod ära', koht: [.6, -25], nupp: () => 'Löö käed kihlvedudele',
    paigal() { seis([[-.6, -23.6, 2.6], [1.8, -23.4, -2.6], [.6, -23, PI], [-1.7, -25, 1.6]]); },
    mang() { M.jutt([['vargas', 'jorr, neli kihlvedu. kes kaotab, saab häbi'], ['habe', 'ma panen kihla iga asja peale. õlle peale mitte'], ['euro', 'ma pean arvet. ja saadan selle kaotaja emale'], ['boge', 'ma olen arst. keegi ei sure, kes juba pole alustanud'], ['kerb', 'tingimused võiks enne kirja panna. või vähemalt ühe'], [poisid()[0].id, 'esimene: käruralli. poe ees seisis üks, nüüd seisab siin']], () => { o().f = 'valmis'; }); }
  });

  // ---------- 2: the cart down the street and back, a friend in it, another cart against you
  const SLAALOM = [[1.2, -20.5, .5], [-1.6, -16.5, .5], [1, -4, .5], [-.7, .5, .5], [1.9, 4.5, .5], [-.9, 10.5, .5], [1.2, 18, .5], [-1.6, 23.5, .5], [0, 27.6, .55]];
  const VASTANE = [[-1.2, -27], [-1.8, -20], [.2, -12], [.2, -3], [.2, 5], [.4, 14], [-.4, 21], [1.8, 26.5], [1.4, 30.5], [-1.6, 29.5], [-2.6, 23], [-.2, 15], [.6, 5], [-2.2, -1], [-.4, -5], [-.4, -8]];
  const pikkus = VASTANE.slice(1).map((p, i) => Math.hypot(p[0] - VASTANE[i][0], p[1] - VASTANE[i][1])), teel = s => { let i = 0; while (i < pikkus.length - 1 && s > pikkus[i]) s -= pikkus[i++]; const k = clamp(s / pikkus[i], 0, 1), a = VASTANE[i], b = VASTANE[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])]; };
  const lauake = () => grupp('slaalom', g => { SLAALOM.forEach(([x, z, r], i) => { const q = new T.Group(); if (i == 8) { toru(q, 0x8a5a34, .5, .5, .95, 0, .48, 0, 12); for (const y of [.18, .78]) toru(q, 0x3a3a3e, .52, .52, .06, 0, y, 0, 12); kast(q, 0xf4efe2, .05, .8, .05, 0, 1.35, 0); kast(q, 0xd3452f, .5, .3, .03, .25, 1.6, 0); } else { toru(q, 0x2a2a2c, .05, .05, .75, 0, .38, 0, 6); toru(q, i % 2 ? 0xe8e2d4 : 0x8a5a34, .46, .46, .05, 0, .76, 0, 12); toru(q, 0xe8a828, .05, .06, .18, .15, .88, .08); toru(q, 0xf8f4e8, .07, .06, .05, .15, .99, .08); toru(q, 0x2a2a2c, .26, .06, .05, 0, .03, 0); } q.position.set(...Y(x, z)); g.add(q); }); for (let i = 0; i < 9; i++) { const q = kast(g, i % 2 ? 0xf4efe2 : 0xd3452f, .5, .02, .24, 0, 0, 0); q.position.set(...Y(-2 + i * .5, -5.2, .04)); q.rotation.y = A; } G.W.sulata(g); });
  const kasOota = () => { const R = ROLL(); lauake(); const k = aseta(grupp('karu', karu), .9, -26); pane(R.soitja, () => [.9, -26, 0, .48], (m, t) => G.sit(m, t)); const k2 = aseta(grupp('karu2', karu), -1.2, -26); pane(R.vastane, () => [-1.2, -26, 0, .4], (m, t) => G.sit(m, t)); pane(R.lykkaja, () => [-1.2, -26.95, 0], m => { for (const a of [m.armL, m.armR]) { a.rotation.set(-1.15, 0, 0); a.userData.k.rotation.x = -.2; } }); pane(R.kohtunik, () => [-2.6, -5.5, PI / 2]); };
  function ralli() {
    const R = ROLL(), tk = () => [...takistused(), ...SLAALOM], nm = NIMI[R.soitja.id];
    let x = .9, z = -27.2, h = 0, w = 0, v = 0, liigh = 0, t = -3, jalg = 0, avari = 0, lukk = 0, hoog = 0, hj = 0, s2 = 0, samm = 0, varin = 0, sumin = '', st = 0, q;
    const ytle = (a, s = 2) => { sumin = a; st = s; M.say(R.soitja, a, s); };
    M.hold({ x: 0, y: 0, z: 0, face: A, pose(m, tt) { const f = Math.min(1, Math.abs(v) / 2); m.torso.rotation.x = .3 + hoog * .2; for (const [l, s] of [[m.legL, 0], [m.legR, PI]]) { l.rotation.x = Math.sin(samm + s) * .8 * f; l.userData.k.rotation.x = Math.max(0, -Math.cos(samm + s)) * 1.3 * f; } for (const a of [m.armL, m.armR]) { a.rotation.set(-1.25, 0, 0); a.userData.k.rotation.x = -.15; } },
      vaade: vaade(tall => { const k = tall ? 3.3 : 2.9, H = tall ? 4.6 : 3.7, sh = () => Math.sin(G.t * 47) * varin * .16; return [Y(x - Math.sin(h) * k + sh(), z - Math.cos(h) * k, H), Y(x + Math.sin(h) * 2.4, z + Math.cos(h) * 2.4, tall ? .1 : .2), tall ? 70 : 58]; }) });
    const paiguta = () => { const cx = x + Math.sin(h) * 1, cz = z + Math.cos(h) * 1, P0 = Y(x, z), sc = P.sc; if (sc) { sc.x = P0[0]; sc.y = P0[1]; sc.z = P0[2]; sc.face = h + A; P.p.set(...P0); P.face = h + A; } const k = aseta(asjad.karu || grupp('karu', karu), cx, cz, h); k.rotation.z = -clamp(w * v * .05, -.22, .22) + Math.sin(G.t * 40) * varin * .08; const [bx, bz, bh] = teel(s2); aseta(asjad.karu2 || grupp('karu2', karu), bx, bz, bh); };
    const lopp = (voit, miks) => { if (!q) return; q = null; M.lopp(); lahti(x, z, h); for (const k of ['karu', 'karu2', 'slaalom']) ara(k); if (voit) voitis(150, 'võitsid Rüütli käruralli', [[R.soitja.id, avari ? 'võitsime. ma ei tunne ühte jalga' : 'võitsime ja mul on kõik hambad. kahtlane'], [R.vastane.id, 'nende käru oli parem. ja juht. ja sõber']]); else kaotas(miks); };
    const teine = () => teel(s2); pane(R.soitja, () => [x + Math.sin(h), z + Math.cos(h), h, .52], (m, tt) => { G.sit(m, tt); for (const [a, k] of [[m.armL, 1], [m.armR, -1]]) a.rotation.set(varin > 0 ? -2.7 : -.7, 0, k * .5); });
    pane(R.vastane, () => { const [a, b, c] = teine(); return [a, b, c, .52]; }, (m, tt) => G.sit(m, tt)); pane(R.lykkaja, () => { const [a, b, c] = teine(); return [a - Math.sin(c) * .95, b - Math.cos(c) * .95, c, 0, 3.5]; }, m => { for (const q of [m.armL, m.armR]) q.rotation.set(-1.15, 0, 0); });
    paiguta(); ytle(pick(['ma ei näe midagi. see on hea', 'pidurit ei ole, ma vaatasin', 'aeglaselt. või tegelikult kiiresti']), 2.5);
    q = M.alusta({
      nimi: 'ralli', joon: 1, get x() { return x; }, get z() { return z; }, get h() { return h; }, get v() { return v; }, get jalg() { return jalg; }, get t() { return t; }, get avari() { return avari; },
      // a way through, for whoever wants to be shown: the gaps of the slalom
      get siht() { const l = jalg ? [[1.5, 29.8], [-2, 28.5], [-.4, 23.5], [0, 18], [-.2, 11], [.5, 4.5], [-2, .5], [-.3, -4], [-.3, -8]] : [[.2, -23], [-.3, -20.5], [.3, -16.5], [-.4, -12], [-.4, -4], [.8, .5], [.4, 4.5], [.6, 10.5], [-.5, 18], [-.2, 23.5], [1.8, 27.6], [1.5, 29.8]]; return l[Math.min(hj, l.length - 1)]; },
      tick(dt) {
        t += dt; st -= dt; varin = Math.max(0, varin - dt * 2); lukk -= dt; hoog = Math.max(0, hoog - dt * .6); const g = lina();
        if (t > 0) {
          const ix = G.inp.x, iy = G.inp.y, siht = iy < -.4 ? -1.6 : 4.4 + Math.max(0, iy) * 2 + hoog * 2.6; v += clamp(siht - v, -7 * dt, (v < 2 ? 4 : 2.2) * dt);
          // a heavy cart: it turns late and keeps turning, and one wheel has its own opinion
          w += ((-ix * 2.3 + (Math.sin(t * 1.9) * .22 + .12) * (1 + M.purju())) * clamp(Math.abs(v) / 3, .25, 1) - w) * Math.min(1, dt * 5); h = wrap(h + w * dt); liigh += wrap(h - liigh) * Math.min(1, dt * (hoog ? 2.6 : 4.2));
          x += Math.sin(liigh) * v * dt; z += Math.cos(liigh) * v * dt; samm += Math.abs(v) * dt * 2.6;
          const c = [x + Math.sin(h) * 1.05, z + Math.cos(h) * 1.05], me = [x, z], a = lyka(c, .46, tk()), b = lyka(me, .3, tk()), dx = a[0] + b[0], dz = a[1] + b[1], d = Math.hypot(dx, dz);
          x += dx; z += dz; if (d > .01) { const vastu = -(Math.sin(liigh) * dx + Math.cos(liigh) * dz) / d * Math.sign(v || 1); if (lukk <= 0 && Math.abs(v) > 2 && vastu > .35) { avari++; lukk = .9; varin = 1; G.fx('hit'); ytle(pick(['AIA', 'see oli inimene', 'laud. tema süü', 'mu põlv. see oli mu lemmik', 'VABANDUST', 'õlu lendas, keegi nutab', 'ma maitsen verd ja sinepit', 'sa sõidad nagu maksuamet'])); v *= -.25; hoog = 0; } else v *= 1 - Math.min(.9, Math.max(0, vastu) * dt * 4); }
          const S1 = q.siht; if (Math.hypot(x + Math.sin(h) - S1[0], z + Math.cos(h) - S1[1]) < 2 || (jalg ? z < S1[1] - .3 : z > S1[1] - .3 && S1[1] < 29)) hj++;
          if (!jalg && z > 27.3) { jalg = 1; hj = 0; G.fx('big'); ytle('TÜNN. tagasi, tagasi'); }
          s2 += dt * (3.45 - (avari > 4 ? .5 : 0)) * (t % 7 > 6.3 ? .2 : 1); if (jalg && z <= -5.2) return lopp(true); const lopus = pikkus.reduce((a, b) => a + b, 0); if (s2 >= lopus) return lopp(false, `teine käru oli ees. ${NIMI[R.vastane.id]} istus seal nagu kuningas`); if (t > 55) return lopp(false, 'sa sõitsid nii kaua et kohtunik läks sööma');
        }
        paiguta(); const kogu = pikkus.reduce((a, b) => a + b, 0), minu = jalg ? clamp(.6 + (27.3 - z) / 32.5 * .4, 0, 1) : clamp((z + 27) / 54.3 * .6, 0, .6);
        riba(g, jalg ? 'TAGASI, finiš on lindi juures' : 'ALLA, tünnist ümber', avari + ' matsu'); triip(g, 10, 30, 340, 6, '#5b4a3a'); triip(g, 10, 30, 340 * clamp(s2 / kogu, 0, 1), 6, '#c2413a'); triip(g, 10, 40, 340, 6, '#5b4a3a'); triip(g, 10, 40, 340 * minu, 6, '#5aa84a'); if (t < 0) sona(g, String(Math.ceil(-t)) + '...', 180, 70, '#ffd23f', 20); else if (st > 0) sona(g, sumin, 180, 68); juhis(g, 'pulk üles hoog, alla pidur, küljele rool', 'W hoog, S pidur, A ja D rool');
      },
      nupud: () => [['Anna hoogu', () => { if (t > 0 && !hoog) { hoog = 1; G.fx('swing'); ytle(pick(['EI EI EI', 'JAA', 'ma näen oma elu', 'kiirus tapab. proovime'])); } }, hoog > 0], ['Lõpeta ralli', () => lopp(false, 'alla andmine on ka sõit. lühike')]]
    });
    return q;
  }
  const karuSamm = samm('karu', {
    todo: () => `käruralli: lükka ${OMA[ROLL().soitja.id]} alla tünnini ja tagasi, enne teist käru`, koht: [.9, -26.6], nupp: () => 'Haara kärust kinni',
    paigal() { if (o().f == 'enne') kasOota(); else seis([[-1.6, -4, 2.4], [1.2, -4.4, -2.6], [-.3, -3, PI], [2, -6.4, -1.4]]); }, mang: ralli
  });

  // ---------- 3: the serenade: sing on the beat, step aside from what she throws
  const PX = 1.2, RIDA = ['oi Maimu', 'akna all', 'mina hulun', 'ilma raha', 'sinu koer', 'ei salli mind', 'mina aga', 'salliks teda', 'oi Maimu', 'viska võti', 'või vähemalt', 'üks võileib', 'mu süda', 'on rikkis', 'nagu buss', 'mis ei tule', 'oi Maimu', 'MAIMUUUU'];
  const VISKED = [['suss', g => { kast(g, 0xc85a8a, .16, .09, .34, 0, 0, 0); kast(g, 0xf4efe2, .17, .05, .1, 0, .06, .1); }, 'suss. teine tuleb ka'], ['lillepott', g => { toru(g, 0xb8603a, .17, .12, .22, 0, 0, 0); for (let i = 0; i < 4; i++) kast(g, i % 2 ? 0xd3452f : 0x3a7a3a, .07, .14, .07, Math.sin(i * 1.6) * .09, .17, Math.cos(i * 1.6) * .09); }, 'pelargoon suri sinu pärast'], ['kapsas', g => { G.mesh(new T.SphereGeometry(.19, 8, 6), G.mat(0x9ac86a), 0, 0, 0, g); }, 'kapsas. terve'], ['kastrul', g => { toru(g, 0xa8b0b8, .2, .2, .2, 0, 0, 0, 10); kast(g, 0x2a2a2c, .24, .04, .05, .3, .05, 0); }, 'eilne supp. soe alles'], ['telefon', g => { kast(g, 0x2c5a3a, .26, .12, .2, 0, 0, 0); kast(g, 0x1c1c1c, .34, .07, .08, 0, .11, 0); }, 'lauatelefon, koos juhtmega'], ['vorst', g => { toru(g, 0x9a3a2a, .08, .08, .44, 0, 0, 0).rotation.z = PI / 2; }, 'vorst. see oli armastusavaldus']];
  const rodu = () => { const x = ida(2), g = grupp('rodu', g => { kast(g, 0x1a2430, .06, 1.9, 1.3, -.02, 3.55, 0); kast(g, 0xffd890, .03, 1.7, 1.1, -.05, 3.5, 0, { emissive: 0xc89040 }); for (const s of [-1, 1]) { kast(g, 0x5a7a5a, .08, 1.9, .55, -.06, 3.55, s * 1); kast(g, 0xc2413a, .05, 1.5, .28, -.1, 3.6, s * .5); } kast(g, 0x6a6a68, .8, .1, 2, -.4, 2.55, 0); for (const z of [-.97, -.65, -.32, 0, .32, .65, .97]) kast(g, 0x1c1c1c, .035, .8, .035, -.77, 3, z); kast(g, 0x1c1c1c, .06, .05, 2, -.77, 3.41, 0); G.W.sulata(g); }); return aseta(g, x, 2); };
  let naine = null; const maimu = y => { if (!naine || !naine.parent) { naine = grupp('maimu', g => { const q = G.kuju({ look: { naine: 1, top: 0xd86a9a, pyksid: 0x5a3a5a, hair: 0x8a3a2a, age: 45 }, pose: 'seisab' }, Math.random); g.add(q); }); } return aseta(naine, ida(2) - .42, y, -PI / 2, 2.6); };
  const seerOota = () => { rodu(); maimu(2); seis([[-2.2, .4, 1.1], [-2.4, 5.4, 2.1], [-2.9, 1.8, 1.4], [-2.6, 4, 1.8]]); };
  function laul() {
    let z = 2, t = -2.6, pais = 0, hea = 0, moodas = 0, uim = 0, viskaja = 2.2, tekst = 'Maimu: mul on homme tööpäev, sa TÕBRAS', tt = 3.6, samm = 0, liigub = 0, vise = 0, q; const BEAT = .9, N = RIDA.map((s, i) => ({ s, t: 1 + i * BEAT, k: 0 })), lop = N[N.length - 1].t + 1.2, lendab = [];
    const utle = (a, s = 1.6) => { tekst = a; tt = s; }, lopp = loobus => { if (!q) return; q = null; M.lopp(); lahti(PX, z, PI / 2); for (const e of lendab) e.g.removeFromParent(), e.v.removeFromParent(); lendab.length = 0; seerOota(); const oige = hea / N.length; if (!loobus && oige >= .55) voitis(140, `laulsid ${Math.round(oige * 100)}% õigesti, naine nuttis`, [['P', 'Maimu, ma tulen üles'], () => { G.say({ p: V(...Y(ida(2) - .6, 2, 3.7)), id: 'maimu', jutt: 1 }, 'ära tule. aga tule homme ka', 3); }, 3, [poisid()[0].id, 'ta viskas kommi. see on peaaegu abielu']]); else kaotas(loobus ? 'sa lõpetasid laulu. Maimu lõpetas akna' : `${Math.round(oige * 100)}% viisist. Maimu helistab juba kellegile`); };
    M.hold({ x: 0, y: 0, z: 0, face: PI / 2 + A, pose(m, tt2) { const k = liigub; for (const [l, s] of [[m.legL, 0], [m.legR, PI]]) { l.rotation.x = Math.sin(samm + s) * .5 * k; } m.armL.rotation.set(-.9, 0, .5); m.armL.userData.k.rotation.x = -1; m.armR.rotation.set(-2.3 - Math.sin(tt2 * 2) * .2, 0, -.5); m.head.rotation.x = -.35; if (uim > 0) { m.torso.rotation.x = .9 * Math.min(1, uim * 2); m.head.rotation.x = .3; } },
      vaade: vaade(tall => [Y(tall ? -4.5 : -4.3, 2 + (z - 2) * .3, tall ? 3 : 2.6), Y(ida(2) - .5, 2 + (z - 2) * .5, tall ? 2.9 : 3.1), tall ? 70 : 56]) });
    const paiguta = () => { const p = Y(PX, z), sc = P.sc; if (sc) { sc.x = p[0]; sc.y = p[1]; sc.z = p[2]; sc.face = PI / 2 + A; P.p.set(...p); P.face = sc.face; } };
    G.crew.slice(2).forEach(g => M.peida(g)); /* the draw calls: two listeners are enough */
    rodu(); paiguta();
    q = M.alusta({
      nimi: 'seer', joon: 1, get z() { return z; }, get hea() { return hea; }, get kohal() { return N.some(n => !n.k && Math.abs(n.t - t) < .14) && uim <= 0; }, get oht() { const e = lendab.find(e => e.k < 1); return e ? e.z : null; },
      tick(dt) {
        t += dt; tt -= dt; uim -= dt; const ix = uim > 0 ? 0 : G.inp.x, u = z; z = clamp(z + ix * 3 * dt, -1.4, 5.4); liigub = Math.min(1, Math.abs(z - u) / dt / 2); samm += Math.abs(z - u) * 5; paiguta();
        for (const n of N) if (!n.k && t > n.t + .24) { n.k = -1; moodas++; if (uim <= 0) utle('rütm läks mööda'); }
        maimu(2 + Math.sin(t * .7) * .45); vise -= dt; asjad.maimu.position.y += Math.max(0, vise) * .3;
        if ((viskaja -= dt) <= 0 && t > 0 && t < lop - 2) { viskaja = 2.7 + rnd(0, .5); const V0 = VISKED[pais++ % VISKED.length], sz = clamp(z + rnd(-.25, .25), -1.4, 5.4), g = new T.Group(); V0[1](g); G.W.sulata(g); G.scene.add(g); const v = G.mesh(new T.CircleGeometry(.55, 16), G.mat(0x0a0806, { transparent: true, opacity: .45, depthWrite: false }), 0, 0, 0, G.scene); v.position.set(...Y(PX, sz, .04)); v.rotation.x = -PI / 2; lendab.push({ g, v, z: sz, k: 0, maas: 0, V0 }); vise = .5; G.fx('swing'); utle('VARI MAAS, ASTU ÄRA'); }
        for (const e of lendab) if (e.k >= 1) { if ((e.maas += dt) > 2.5) e.g.removeFromParent(); } else { e.k = Math.min(1, e.k + dt / 1.35); const k = e.k, x = ida(2) - .7 + (PX - ida(2) + .7) * k, az = 2 + (e.z - 2) * k; e.g.position.set(...Y(x, az, 3.5 - 3.35 * k * k + Math.sin(k * PI) * .6 + (k < .93 ? 0 : 0))); e.g.rotation.set(k * 7, k * 3, 0); if (e.k >= 1) { e.v.removeFromParent(); G.fx(Math.abs(z - e.z) < .62 ? 'hit' : 'splash'); if (Math.abs(z - e.z) < .62) { uim = 1.1; utle(e.V0[2] + '. PIHTAS', 2); e.g.position.set(...Y(PX + .5, z + .4, .12)); G.say(P, pick(['ai mu muusikakõrv', 'see oli otsmikku', 'ta sihib. harjutanud naine', 'ma laulan edasi ühe silmaga']), 1.8); } else utle(pick(['mööda', 'napilt', e.V0[2]])); } }
        const g = lina(); riba(g, 'SERENAAD: vajuta rõnga sees', `${hea}/${N.length}`); g.strokeStyle = '#ffd23f'; g.lineWidth = 3; g.beginPath(); g.arc(70, 38, 11, 0, 7); g.stroke(); for (const n of N) { const x = 70 + (n.t - t) * 110; if (x < 45 || x > 350 || n.k) continue; triip(g, x - 7, 31, 14, 14, '#ff7ab8'); } const nx = N.find(n => n.t > t - .2); if (nx && nx.t - t < 1.3) sona(g, nx.s, 180, 66, '#ffd9ec', 17); if (tt > 0) sona(g, tekst, 180, 80, uim > 0 ? '#ff9a8a' : '#fff6df'); juhis(g, 'pulk küljele: astu lendava asja eest ära', 'A ja D: astu lendava asja eest ära');
        if (t > lop) lopp();
      },
      nupud: () => [['Laula', () => { if (uim > 0 || t < 0) return; const n = N.find(n => !n.k && Math.abs(n.t - t) < .24); if (!n) { utle('vales kohas. koer ulub vastu'); G.fx('ow'); return; } n.k = 1; hea++; G.fx(hea % 6 ? 'pick' : 'choir'); G.say(P, n.s, .8); }], ['Lõpeta laul', () => lopp(true)]]
    });
    return q;
  }
  const seer = samm('serenaad', { todo: () => 'laula Maimule rõdu all. rütmis, ja ära jää asjade alla', koht: [PX, 2], nupp: () => 'Alusta serenaadi', paigal: seerOota, mang: laul });

  // ---------- 3b: what she threw is picked off the street and lobbed back, one by one
  const ASI = [['suss', 0, [-.5, 9.6]], ['lillepott', 1, [2.2, -.8]], ['kastrul', 3, [-3, -4.5]], ['telefon', 4, [.5, 6.6]]];
  const asi = i => grupp('asi' + i, g => { VISKED[ASI[i][1]][1](g); G.W.sulata(g); });
  const maas = () => { const { n = 0, kaes } = o(); ASI.forEach(([, , [x, z]], i) => { if (i < n) return aseta(asi(i), ida(2) - .5, 1.4 + i * .42, i, 2.75); if (i == n && kaes) return asi(i); const g = asi(i); if (!g.userData.r) { const k = G.mesh(new T.CircleGeometry(.5, 18), G.mat(0xffd23f, { transparent: true, opacity: .45, depthWrite: false }), 0, -.13, 0, g); k.rotation.x = -PI / 2; g.userData.r = k; } aseta(g, x, z, i, .18); }); };
  const kaes = () => { const n = o().n || 0; if (!o().kaes || n >= 4) return; const g = asi(n); if (g.userData.r) g.userData.r.visible = false; g.position.set(P.p.x + Math.sin(P.face) * .45, P.p.y + 1.05, P.p.z + Math.cos(P.face) * .45); g.rotation.set(0, P.face, 0); };
  function viskamine() {
    const i = o().n || 0, g0 = asi(i), KESK = .68; let t = 0, lend = -1, p = 0, mooda = 0, tekst = i ? 'Maimu: järgmine. ettevaatlikult' : 'Maimu: tagasi, mitte sisse', tt = 3, q;
    const lai = () => .22 + mooda * .12, voim = () => .5 + .47 * Math.sin(t * 2.4), utle = a => { tekst = a; tt = 2.2; }, lopp = () => { if (!q) return; q = null; M.lopp(); lahti(PX, 2, PI / 2); };
    if (g0.userData.r) g0.userData.r.visible = false;
    M.hold({ x: 0, y: 0, z: 0, face: PI / 2 + A, pose(m) { const k = lend < 0 ? 0 : Math.min(1, lend * 3); m.armR.rotation.set(-.7 - k * 2, 0, -.1); m.armR.userData.k.rotation.x = -1 + k; m.head.rotation.x = -.3; },
      vaade: vaade(tall => [Y(tall ? -4.5 : -4.3, 2, tall ? 3 : 2.6), Y(ida(2) - .5, 2, tall ? 2.9 : 3.1), tall ? 70 : 56]) });
    const s = P.sc, c = Y(PX, 2); s.x = c[0]; s.y = c[1]; s.z = c[2]; P.p.set(...c); P.face = s.face; rodu(); maimu(2);
    q = M.alusta({
      nimi: 'vise', joon: 1, get p() { return lend < 0 ? voim() : -1; }, get kesk() { return KESK; }, get lai() { return lai(); },
      tick(dt) {
        t += dt; tt -= dt; const g = asi(i), a = [PX + .3, 2.2, 1.5];
        if (lend < 0) g.position.set(...Y(a[0], a[1], a[2]));
        else {
          lend += dt / .9; const k = Math.min(1, lend), ok = Math.abs(p - KESK) < lai() / 2 + .012 || mooda > 2, x1 = ok ? ida(2) - .5 : p < KESK ? PX + 1 + p * 2 : ida(2) - .1, y1 = ok ? 2.75 : p < KESK ? .2 : 4.6;
          g.position.set(...Y(a[0] + (x1 - a[0]) * k, a[1] + (2 - a[1]) * k, a[2] + (y1 - a[2]) * k + Math.sin(k * PI) * 1.3)); g.rotation.set(k * 6, k * 3, 0);
          if (k >= 1) { if (ok) { o().n = i + 1; o().kaes = 0; G.fx('pick'); G.add(15, `${ASI[i][0]} on tagasi rõdul`); lopp(); if (i == 3) { G.fx('big'); o().f = 'valmis'; M.jutt([[poisid()[0].id, 'neli asja neljast. sa oleks hea kuller'], ['P', 'ta võib nad kohe uuesti visata']]); } return; } mooda++; lend = -1; G.fx('hit'); utle(p < KESK ? pick(['lühike. see tuli sulle pähe tagasi', 'Maimu: isegi suss lendab kaugemale']) : pick(['Maimu: SEE OLI MU AKEN', 'üle. põrkas seinast otse sülle'])); }
        }
        const c2 = lina(); riba(c2, `VISKA TAGASI: ${ASI[i][0]}`, `${i + 1}/4`); triip(c2, 30, 32, 300, 14, '#5b4a3a'); triip(c2, 30 + 300 * (KESK - lai() / 2), 32, 300 * lai(), 14, '#5aa84a'); triip(c2, 28 + 300 * (lend < 0 ? voim() : p), 28, 5, 22, '#ffd23f'); if (tt > 0) sona(c2, tekst, 180, 70); juhis(c2, 'vajuta Viska, kui jõud on rohelises', 'F või Viska, kui jõud on rohelises');
      },
      nupud: () => [['Viska', () => { if (lend >= 0 || t < .4) return; p = voim(); lend = 0; G.fx('swing'); }], ['Puhka natuke', lopp]]
    });
    return q;
  }
  const asjadSamm = samm('asjad', {
    todo: () => { const n = o().n || 0; return n >= 4 ? 'Maimu asjad on tagasi' : o().kaes ? `vii ${ASI[n][0]} rõdu alla ja viska üles` : `Maimu tahab asju tagasi. korja ${ASI[n][0]} üles`; }, koht: [PX, 2],
    start() { o().n = 0; o().kaes = 0; M.jutt([[poisid()[0].id, 'ta karjub et tahab oma asjad tagasi'], ['P', 'ta ise viskas'], [poisid()[1].id, 'sa ise laulsid']]); },
    paigal() { rodu(); maimu(2); maas(); seis([[-2.2, .4, 1.1], [-2.4, 5.4, 2.1], [-2.9, 1.8, 1.4], [-2.6, 4, 1.8]]); },
    muu(l) { const n = o().n || 0; if (n < 4 && !o().kaes && dist(...ASI[n][2]) < 2) l.push(M.op('korja', `Korja ${ASI[n][0]} üles`, () => { o().kaes = 1; G.fx('pick'); }, 0)); }, nupp: () => o().kaes && 'Viska rõdule', mang: viskamine
  });
  { const tick = asjadSamm.tick; asjadSamm.tick = (dt, t) => { tick(dt, t); if (o().f == 'enne' && !M.nyyd) kaes(); }; asjadSamm.mark = () => { const n = o().n || 0; return o().f != 'enne' || M.nyyd || n >= 4 ? null : o().kaes ? [...Y(PX, 2, 2.2), 'rõdu'] : [...Y(...ASI[n][2], 1.4), ASI[n][0]]; }; }

  // ---------- 4: a straight line past two police, the boys helping
  const JX = -.3, J0 = 13, J1 = 23.6, HYYDED = ['vaata jalgu', 'ära vaata jalgu', 'sa kõnnid nagu pankrotis mees', 'PÖÖRA', 'su pael on lahti', 'su ema vaatab', 'vasak on see teine', 'sirge on suhteline', 'võta naeratus tagasi, see on kahtlane'];
  const politsei = () => { grupp('joon', g => { for (let z = J0; z < J1; z += .7) { const q = kast(g, 0xf4efe2, .2, .02, .66, 0, 0, 0, { emissive: 0xb0a890 }); q.position.set(...Y(JX, z + .33, .045)); q.rotation.y = A; } G.W.sulata(g); }); [[.95, J1 + .9, 'Pille'], [-1.55, J1 + .9, 'Rein']].forEach(([x, z], i) => grupp('pol' + i, g => { const q = G.kuju({ look: { top: 0x1c2a4a, pyksid: 0x151c30, naine: !i, age: 30 + i * 22, hair: i ? 0x8a8a8a : 0x6a4a2a }, pose: 'seisab' }, Math.random); g.add(q); toru(g, 0x151c30, .14, .15, .09, 0, i ? 1.56 : 1.57, 0, 10); kast(g, 0x151c30, .16, .02, .1, 0, i ? 1.53 : 1.54, .16); const h = { emissive: 0x8a9a10 }, v = { emissive: 0x9aa0a8 }; kast(g, 0xd8f02a, .4, .34, .27, 0, 1.1, 0, h); kast(g, 0xe8eef4, .41, .05, .28, 0, 1.05, 0, v); kast(g, 0xe8eef4, .3, .045, .3, 0, i ? 1.6 : 1.61, 0, v); const k = G.mesh(new T.CircleGeometry(.6, 18), G.mat(0x6a90ff, { transparent: true, opacity: .3, depthWrite: false }), 0, .05, 0, g); k.rotation.x = -PI / 2; aseta(g, x, z, PI); })); };
  const joonOota = () => { politsei(); seis([[1.9, 16.5, -PI / 2], [-2.3, 19, PI / 2], [2, 20.5, -PI / 2], [-2.2, 15, PI / 2]]); };
  function koond() {
    let e = 0, v = 0, s = 0, t = -2, samm = 0, kukk = 0, pilk = 0, pt = 5, ht = 2.5, kaed = 0, jahtu = 0, tekst = '', tt = 0, liigub = 0, q;
    const utle = (a, s2 = 1.7) => { tekst = a; tt = s2; }, pol = (a, s2 = 2.4) => utle(`konstaabel: ${a}`, s2), cop = () => ({ p: V(...Y(.95, J1 + .9, 1.6)), id: 'pille', jutt: 1 }), lopp = (kuidas) => { if (!q) return; q = null; M.lopp(); lahti(JX, J0 + s, 0); joonOota(); if (kuidas == 'ara') return kaotas('sa jooksid eest ära. joon jäi sinust maha'); if (kukk < 3) voitis(kukk ? 110 : 160, kukk ? `kõndisid sirge joone, ${kukk + 1}. katsel` : 'kõndisid sirge joone', [() => G.say(cop(), kukk ? 'sirge. me vaatasime mujale' : 'kahjuks kaine. või väga osav', 2.6), 2.8, [poisid()[0].id, 'ma polnud ainus kes aitas']]); else kaotas('kolm katset, kolm kraavi. politsei lõi käega'); };
    M.hold({ x: 0, y: 0, z: 0, face: A, pose(m, tt2) { for (const [l, k] of [[m.legL, 0], [m.legR, PI]]) { l.rotation.x = Math.sin(samm + k) * .5 * liigub; l.userData.k.rotation.x = Math.max(0, -Math.cos(samm + k)) * .7 * liigub; } const u = kaed > 0 ? 1.5 : .45 + Math.min(1, Math.abs(e) * 2) * .7; m.armL.rotation.set(0, 0, u - v * .4); m.armR.rotation.set(0, 0, -u - v * .4); m.body.rotation.z = clamp(e * .25 + v * .2, -.35, .35); },
      vaade: vaade(tall => [Y(JX, J0 + s - (tall ? 3.6 : 3.2), tall ? 3.3 : 2.6), Y(JX, J0 + s + 2.5, tall ? 1.7 : .7), tall ? 68 : 54]) });
    const paiguta = () => { const p = Y(JX - e, J0 + s), sc = P.sc; if (sc) { sc.x = p[0]; sc.y = p[1]; sc.z = p[2]; sc.face = A; P.p.set(...p); P.face = A; } };
    paiguta(); pol('kodanik, mööda joont palun', 3.2);
    q = M.alusta({
      nimi: 'sirge', joon: 1, get e() { return e; }, get v() { return v; }, get s() { return s; }, get vaata() { return pilk > 0; }, get kukk() { return kukk; },
      tick(dt) {
        t += dt; tt -= dt; kaed -= dt; jahtu -= dt;
        if (t > 0) {
          const d = 1 + M.purju(), u = Math.max(0, G.inp.y), rah = kaed > 0 ? .35 : 1; liigub = u; s += u * 1.3 * dt; samm += u * dt * 6;
          v += ((Math.sin(t * 1.6) * .42 + Math.sin(t * 3.3 + 2) * .22) * d * rah * (.35 + u * .65) * Math.max(.4, 1 - kukk * .2) + e * .5 * rah + G.inp.x * 2.6) * dt; v *= 1 - dt * (kaed > 0 ? 4 : 1.8); e += v * dt;
          if ((ht -= dt) < 0 && s > .5) { ht = rnd(2.4, 3.6); const g = pick(poisid()), a = pick(HYYDED); M.say(g, a, 1.8); v += (Math.random() < .5 ? -.3 : .3) * rah * Math.max(.4, 1 - kukk * .25); utle(`${NIMI[g.id]}: ${a}`); }
          if (pilk > 0) { if ((pilk -= dt) <= 0) { v += (e > 0 ? .55 : -.55); pol('miks te nii tõsine olete'); } } else if ((pt -= dt) < 0 && s > 1) { pt = rnd(4.2, 5.5); pilk = 2.2; pol(pick(['vaadake mulle silma', 'kust te tulete', 'mis päev täna on'])); G.fx('pick'); }
          if (Math.abs(e) > .75) { kukk++; G.fx('ow'); M.say(P, pick(['joon liikus ise', 'see on kõver joon', 'maakera pööras', 'ma astusin korra puhkama']), 2); e = v = s = 0; t = -1.2; pilk = 0; pt = 4; utle(kukk > 2 ? 'kurat küll' : `algusest. katseid veel ${3 - kukk}`); if (kukk > 2) { G.toast('politsei tüdines ja läks vorsti ostma'); return lopp(); } }
          if (s >= J1 - J0) return lopp();
        } else liigub = 0;
        paiguta(); const g = lina(); riba(g, 'SIRGE JOON: hoia keskel', `${Math.min(3, kukk + 1)}. katse 3st`); triip(g, 40, 32, 280, 12, '#c2413a'); triip(g, 100, 32, 160, 12, '#5aa84a'); triip(g, 178 + clamp(e / .75, -1, 1) * 140, 28, 5, 20, '#ffd23f'); triip(g, 10, 48, 340 * s / (J1 - J0), 3, '#fff6df'); if (pilk > 0) sona(g, 'POLITSEI VAATAB: naerata!', 180, 78, '#ffd23f', 17); if (tt > 0) sona(g, tekst, 180, pilk > 0 ? 62 : 72); juhis(g, 'pulk üles kõnni, küljele tasakaal', 'W kõnni, A ja D tasakaal');
      },
      nupud: () => [['Naerata', () => { if (pilk > 0) { pilk = 0; utle('usutav naeratus'); G.fx('pick'); pol(pick(['hm. jätkake', 'ilusad hambad. enamus', 'olgu']), 1.8); } else { v += rnd(-.15, .15); utle('keegi ei küsinud'); } }], ['Käed laiali', () => { if (jahtu > 0) return; kaed = 1.6; jahtu = 5; G.fx('swing'); }, jahtu > 0], ['Jookse ära', () => lopp('ara')]]
    });
    return q;
  }
  const joon = samm('joon', { todo: () => 'kõnni kahe politseiniku ette sirge joon', koht: [JX, J0 - .4], nupp: () => 'Astu joonele', paigal: joonOota, mang: koond });

  // ---------- 5: a terrace bench to the next bar, a man at each end, one asleep on top
  const PK = 2.6, SIHT = [-2.3, -24.2], ALGUS = [-1.6, 23.8];
  const pink = () => grupp('pink', g => { for (const x of [-.2, 0, .2]) kast(g, 0x8a5a34, .17, .06, PK + .2, x, 0, 0); for (const z of [-PK / 2 + .2, PK / 2 - .2]) for (const x of [-.22, .22]) kast(g, 0x2a2a2c, .07, .42, .07, x, -.23, z); kast(g, 0x2a2a2c, .05, .05, PK - .4, 0, -.3, 0); G.W.sulata(g); });
  const rollid = () => { const l = poisid(), magaja = leia('habe', 'euro'), kandja = leia('euro', 'vargas', 'habe') === magaja ? leia('vargas', 'boge') : leia('euro', 'vargas', 'habe'), muu = l.filter(g => g !== magaja && g !== kandja); return { magaja, kandja, muu }; };
  const sildid = () => grupp('sildid', g => { const x = SIHT[0], z = SIHT[1] - .8; for (const s of [-1.1, 1.1]) { kast(g, 0x2a2a2c, .08, 2.6, .08, s, 1.3, 0); } kast(g, 0x7a1f2a, 2.3, .34, .08, 0, 2.55, 0); for (let i = 0; i < 7; i++) G.mesh(new T.SphereGeometry(.07, 6, 5), G.mat(0xffe8a0, { emissive: 0xffc860 }), -.9 + i * .3, 2.3, 0, g); const k = G.mesh(new T.CircleGeometry(1.2, 20), G.mat(0x5aa84a, { transparent: true, opacity: .45, depthWrite: false }), 0, .05, .8, g); k.rotation.x = -PI / 2; aseta(g, x, z); });
  const pinkOota = () => { const R = rollid(), [x, z] = ALGUS; aseta(pink(), x, z + PK / 2, 0, .48); sildid(); pane(R.magaja, () => [x, z + PK / 2 - .1, PI, .5], M.lamab); pane(R.kandja, () => [x, z + PK + .4, PI]); R.muu.forEach((g, i) => pane(g, () => [i ? .6 : -3, z + 2 + i, i ? -1.6 : 1.6])); };
  const KAIJAD = [[-17, .0, .55], [-9.8, 2.2, .4], [-1, 4, .62], [8.5, 1.1, .5], [13.6, 3.3, .42]];
  function kandmine() {
    const R = rollid(); let F = [ALGUS[0], ALGUS[1]], B = [ALGUS[0], ALGUS[1] + PK], t = -2, lukk = 0, mats = 0, yle = 0, jahtu = 0, samm = 0, liigub = 0, tekst = '', tt = 0, q; const kaijad = [];
    const utle = (a, s = 2) => { tekst = a; tt = s; }, puhas = () => { for (const k of kaijad) k.g.removeFromParent(); kaijad.length = 0; }, lopp = kuidas => { if (!q) return; q = null; M.lopp(); puhas(); lahti(F[0], F[1], PI); o().pink = kuidas == 'ara' || kuidas == 'aeg' ? 0 : mats <= 7 && t <= 70 ? 2 : 1; ara('pink'); ara('sildid'); seis([[-.8, -23.4, -2], [-3.2, -22.6, 2.6], [-.2, -25.4, -1.2], [-2.2, -22, PI]]); if (kuidas == 'ara') return kaotas('pink jäi tänavale. keegi istub juba'); const hea = mats <= 7 && t <= 70; if (hea) voitis(170, `vedasid pingi kohale, ${mats} inimest sai pihta`, [[R.magaja.id, 'kas me oleme juba kohal. ma nägin und sinust'], [R.kandja.id, 'pink on kohal. baar ei taha teda. meie ka mitte']]); else kaotas(mats > 7 ? `${mats} inimest sai pingiga. üks tahab su numbrit, mitte heas mõttes` : 'nii aeglaselt et baar pandi vahepeal kinni ja siis lahti'); };
    const kesk = () => [(F[0] + B[0]) / 2, (F[1] + B[1]) / 2], nurk = () => Math.atan2(F[0] - B[0], F[1] - B[1]);
    const kandja = m => { for (const a of [m.armL, m.armR]) { if (yle > 0) { a.rotation.set(-2.9, 0, 0); a.userData.k.rotation.x = -.1; } else { a.rotation.set(.45, 0, 0); a.userData.k.rotation.x = -.1; } } };
    M.hold({ x: 0, y: 0, z: 0, face: PI + A, pose(m) { for (const [l, k] of [[m.legL, 0], [m.legR, PI]]) { l.rotation.x = Math.sin(samm + k) * .6 * liigub; l.userData.k.rotation.x = Math.max(0, -Math.cos(samm + k)) * .9 * liigub; } kandja(m); },
      vaade: vaade(tall => { const [x, z] = kesk(); return [Y(x * .5, z + (tall ? 4.6 : 4.2), tall ? 7 : 5.2), Y(x * .7, z - 1.6, .3), tall ? 68 : 54]; }) });
    pane(R.kandja, () => [B[0], B[1] + .25, nurk(), 0, liigub * 1.6], kandja); pane(R.magaja, () => { const [x, z] = kesk(), a = nurk(); return [x - Math.sin(a) * .1, z - Math.cos(a) * .1, a, yle > 0 ? 2.05 : .52]; }, M.lamab);
    R.muu.forEach((g, i) => pane(g, () => { const [x, z] = kesk(); return [clamp(x + (i ? 2.1 : -2.1), -4, 3.6), z + 1.2 + i, i ? -1.8 : 1.8, 0, liigub * 1.6]; }));
    KAIJAD.forEach(([z, f, k], i) => { const g = G.kuju({ look: { top: [0x2f5a8a, 0xa83a3a, 0x3a6a4a, 0xd8a83a, 0x5a3a6a][i], age: 22 + i * 9, naine: i % 2 }, pose: 'seisab' }, Math.random); G.scene.add(g); kaijad.push({ g, z, f, k, x: 0 }); });
    const paiguta = () => { const p = Y(F[0], F[1] - .15), sc = P.sc, h = nurk(); if (sc) { sc.x = p[0]; sc.y = p[1]; sc.z = p[2]; sc.face = h + A; P.p.set(...p); P.face = sc.face; } const [x, z] = kesk(); aseta(pink(), x, z, h, yle > 0 ? 2 : .8); for (const c of kaijad) { c.x = -.4 + Math.sin(t * c.k + c.f) * 3; aseta(c.g, c.x, c.z, Math.cos(t * c.k + c.f) > 0 ? PI / 2 : -PI / 2); c.g.rotation.z = Math.sin(t * 2.4 + c.f) * .08; } };
    sildid(); paiguta(); M.say(R.magaja, 'ma olen kaal. kandke ettevaatlikult', 2.6);
    q = M.alusta({
      nimi: 'pink', joon: 1, get F() { return F; }, get B() { return B; }, get mats() { return mats; }, get t() { return t; },
      tick(dt) {
        t += dt; tt -= dt; lukk -= dt; yle -= dt; jahtu -= dt;
        if (t > 0) {
          const ix = G.inp.x, iy = G.inp.y, sp = yle > 0 ? 1.5 : 2.5; liigub = Math.min(1, Math.hypot(ix, iy)); samm += liigub * dt * 7;
          F[0] += (ix + Math.sin(t * 1.4) * M.purju() * .3 * liigub) * sp * dt; F[1] -= iy * sp * dt;
          const venita = () => { const a = B[0] - F[0], b = B[1] - F[1], d = Math.hypot(a, b) || 1; B = [F[0] + a / d * PK, F[1] + b / d * PK]; }; venita();
          const tk = yle > 0 ? [[-4.1, 6, .7]] : [...takistused(), ...kaijad.map(c => [c.x, c.z, .4])]; let pihta = 0;
          for (let it = 0; it < 2; it++) { for (const k of [0, .25, .5, .75, 1]) { const p = [F[0] + (B[0] - F[0]) * k, F[1] + (B[1] - F[1]) * k], d = lyka(p, .32, tk); if (d[0] || d[1]) { pihta = Math.max(pihta, Math.hypot(...d)); F[0] += d[0] * (1 - k * .8); F[1] += d[1] * (1 - k * .8); B[0] += d[0] * (.2 + k * .8); B[1] += d[1] * (.2 + k * .8); } } venita(); }
          if (pihta > .012 && lukk <= 0 && liigub > .2) { mats++; lukk = 1.3; G.fx('hit'); const a = pick(['AI MU SÄÄR', 'kuhu sa selle mööbliga', 'see on MINU pink', 'mul oli selles klaasis viis eurot', 'keerake küljele, geeniused', 'ma olen õde, ma ei aita teid', 'ettevaatust, mul on uus põlv', 'kas te kolite v']); utle(a); if (mats % 3 == 0) M.say(R.magaja, pick(['ärge loksutage, mul on soe', 'ma näen tähti ja ühte lampi', 'kui ma kukun, siis ma jään sinna elama']), 2); }
          if (Math.hypot(F[0] - SIHT[0], F[1] - SIHT[1]) < 1.3) return lopp(); if (t > 110) return lopp('aeg');
        } else liigub = 0;
        paiguta(); const g = lina(); riba(g, 'PINK järgmisse baari', `${mats} matsu`); const d = Math.hypot(F[0] - SIHT[0], F[1] - SIHT[1]); triip(g, 10, 32, 340, 8, '#5b4a3a'); triip(g, 10, 32, 340 * clamp(1 - d / 48, 0, 1), 8, '#5aa84a'); sona(g, `${Math.round(d)} m rohelise ringini`, 180, 52, '#fff6df', 12); if (tt > 0) sona(g, tekst, 180, 72, '#ff9a8a'); juhis(g, 'pulk juhib esiotsa, tagumine tuleb järgi', 'WASD juhib esiotsa, tagumine tuleb järgi');
      },
      nupud: () => [['Tõsta pea kohale', () => { if (jahtu > 0 || t < 0) return; yle = 2.6; jahtu = 8; G.fx('swing'); utle('üle peade. käed annavad kohe alla'); M.say(R.magaja, 'oo. ma lendan', 2); }, jahtu > 0], ['Jäta pink siia', () => lopp('ara')]]
    });
    q.puhas = puhas; koristaja = puhas;
    return q;
  }
  let koristaja = null;
  const pinkSamm = samm('pink', { todo: () => 'kandke pink järgmisse baari, rohelisele ringile. magaja jääb peale', koht: [ALGUS[0], ALGUS[1] - .9], nupp: () => 'Võta pingi ots', paigal() { koristaja?.(); if (o().f == 'enne') pinkOota(); else seis([[-.8, -23.4, -2], [-3.2, -22.6, 2.6], [-.2, -25.4, -1.2], [-2.2, -22, PI]]); }, mang: kandmine });

  // ---------- 6: the count
  const kokku = samm('kokku', {
    todo: () => 'loe kihlveod kokku', koht: [-1.4, -23.6], nupp: () => 'Tee kokkuvõte',
    paigal() { seis([[-.4, -22.4, -2.6], [-3, -22.6, 2.4], [-.2, -24.8, -1.3], [-1.8, -21.9, PI]]); },
    mang() { document.getElementById('lmP')?.style.removeProperty('box-shadow'); const v = o().voite || 0, n = (o().kantud || []).length; M.paber({ nimi: 'RÜÜTLI KIHLVEOD', read: [['võidetud kihlvedusid', `${v}/4`], ['häbiasju seljas', String(n)], [(ROLL().soitja.id == 'boge' ? 'Boge' : 'Kerbi') + ' põlved', 'kadunud'], ['Maimu number', v > 2 ? 'peaaegu' : 'ei'], ['Maimu asjad', 'tagasi rõdul'], ['pink', ['jäi tänavale', 'kohal, ühe jalaga', 'uues kodus'][o().pink ?? 0]], ['arve kirjutas', 'Kak']], nupp: 'Pane arve ära', fn: () => M.jutt([[poisid()[0].id, v >= 3 ? 'sa oled täna kuningas. homme jälle sina' : v ? 'keskmine õhtu. keegi ei surnud' : 'sa kaotasid kõik. sellest tuleb laul'], [poisid()[1].id, 'viies kihlvedu: kes meist kettib enne taksot'], ['P', 'see pole kihlvedu, see on sõiduplaan']], () => { G.add(100, 'pidasid Rüütli kihlveod vastu'); o().f = 'valmis'; }) }); return M.nyyd; }
  });

  return {
    id: 'tartu_ruutlioo', nimi: 'Rüütli kihlveod',
    sammud: [kihlvedu, karuSamm, seer, asjadSamm, joon, pinkSamm, kokku],
    lopp() { koristaja?.(); M.kinni(); document.body.classList.remove('rk'); if (G.varu.ainult === ILMA) G.varu.ainult = null; document.getElementById('lmP')?.style.removeProperty('box-shadow'); for (const k of Object.keys(asjad)) ara(k); for (const q of kantud) q.removeFromParent(); kantud = []; naine = null; G.varu.vait = G.varu.rahu = false; }
  };
});
