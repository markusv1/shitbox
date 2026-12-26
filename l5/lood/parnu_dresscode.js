// Four bars on Rüütli: closed shoes only (one pair of boots for five men, passed back while the doorman reads his phone), couples only (a friend in a curtain), only for those who can say a tongue twister, only with a tie. The last one closed at ten.
// S.lugu.o: f phase of the step, k boot passes made, v fails, pruut who wears the curtain, a { kardin, parukas, platu } collected, q question, r twister round, l { koidik, kardin, sokk } tie sources, m wall distance of each spot
Lugu(G => {
  const { T, W, P, V, clamp, pick } = G, PI = Math.PI, M = Samm.lovi_mang(G), o = () => G.S.lugu.o, IDS = ['kerb', 'habe', 'euro', 'vargas', 'boge'];
  const NIMI = { habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' }, NIMELE = { habe: 'Torjale', boge: 'Bogele', vargas: 'Alxile', euro: 'Kakile', kerb: 'Kerbile' };
  const TEE = [[-12899, 116331], [-12830, 116325], [-12800, 116323], [-12781, 116321], [-12681, 116313], [-12674, 116312], [-12619, 116306]];
  const tee = X => { let i = 1; while (i < TEE.length - 1 && X > TEE[i][0]) i++; const [a, b] = TEE[i - 1], [c, d] = TEE[i]; return [b + (d - b) * (X - a) / (c - a), (d - b) / (c - a)]; };
  // spots on the walls: X along the street, side (-1 north, +1 south), the wall distance used until the real one has been felt for
  const KOHAD = { b1: [-12795, -1, 4.9], b2: [-12745, 1, 4.9], b3: [-12702, -1, 4.9], b4: [-12657.5, 1, 5], aken: [-12651.5, 1, 5], kardin: [-12772.3, 1, 4.6], parukas: [-12783, -1, 4.9], platu: [-12760.5, 1, 4.9], koidik: [-12716, 1, 4.2] };
  // a spot: at(u, n) is u metres along the wall (to the right for one looking at it from the street) and n out from it
  const koht = k => {
    const [X, s, m0] = KOHAD[k], [z0, kalle] = tee(X); let m = o().m?.[k];
    if (!m) { m = m0; if (k != 'koidik' && Math.hypot(P.p.x - X, P.p.z - z0) < 45) { const y = W.ground(X, z0) + 2; for (let q = 2.6; q < 9; q += .1) if (W.hits(X, y, z0 + s * q, .05, .4)) { (o().m ||= {})[k] = m = Math.round((q - .05) * 100) / 100; break; } } }
    const L = Math.hypot(1, kalle), nx = s * kalle / L, nz = -s / L, x = X, z = z0 + s * m, a = Math.atan2(nx, nz), tx = Math.cos(a), tz = -Math.sin(a);
    return { x, z, a, nx, nz, at: (u, n) => [x + tx * u + nx * n, z + tz * u + nz * n], y: (u = 0, n = .9) => { const px = x + tx * u + nx * n, pz = z + tz * u + nz * n; return W.support(px, pz, W.ground(px, pz) + 1); } };
  };
  const mark = (k, nimi, n = .9, h = 2.2) => { const q = koht(k), [x, z] = q.at(0, n); return [x, q.y() + h, z, nimi]; }, ligi = (k, r = 2.6, n = 1.2) => { const [x, z] = koht(k).at(0, n); return !P.car && Math.hypot(P.p.x - x, P.p.z - z) < r; };
  const op = (id, label, fn) => M.op(id, label, fn, P.sc ? 1 : 0);

  // ---------- what stands on the street: four doors with their doormen, a window, a curtain, two flower boxes and a lamp post with cable ties. Built when the player comes near (the walls must be there to be felt)
  let pilt = null; const SILDID = [['SOKU KELDER', '#2a3a5a'], ['AINULT KINNISED KINGAD', '#f0e6cc'], ['KAKSIKTUVI', '#7a2f4a'], ['AINULT PAARID', '#f0e6cc'], ['KEELEBAAR', '#2f5a3a'], ['AINULT KEELEOSAVAD', '#f0e6cc'], ['HÄRRA LIPS', '#1c1c22'], ['AINULT LIPSUGA', '#f0e6cc'], ['SULETUD KELL 22.00', '#c2413a']];
  const tahvel = () => pilt ||= W.label(512, 512, g => SILDID.forEach(([s, c], i) => { const y = i * 56; g.fillStyle = c; g.fillRect(0, y, 512, 56); g.fillStyle = c == '#f0e6cc' ? '#3a1a10' : '#ffe9b0'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, y + 29, 496); }));
  const silt = (g, i, w, h, x, y, z) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, 1 - ((i + 1 - uv.getY(k)) * 56) / 512); return G.mesh(q, tahvel(), x, y, z, g); };
  const kast = (g, w, h, d, c, x, y, z) => G.mesh(new T.BoxGeometry(w, h, d), typeof c == 'number' ? W.mat(c) : c, x, y, z, g), pall = (g, r, c, x, y, z) => G.mesh(new T.IcosahedronGeometry(r, 0), W.mat(c), x, y, z, g);
  const grupp = (k, n = 0) => { const q = koht(k), g = new T.Group(), [x, z] = q.at(0, n); g.position.set(x, q.y(), z); g.rotation.y = q.a; G.scene.add(g); return g; };
  const UKSEMEES = [
    ['uksemees Kalmer', { top: 0x1c1c22, pants: 0x1c1c22, muscle: 1, hairStyle: 'bald', age: 44 }, ['kingad. ma vaatan ainult kingi', 'nägu võib olla mis tahes', 'plätu on jala pesu, mitte king']],
    ['uksenaine Õie', { top: 0x8a2a4a, woman: 1, hair: 0xd8d4cc, hairStyle: 'bun', age: 66 }, ['kahekesi või mitte keegi', 'üksikud joovad kodus', 'mul oli ka mees. tuli üksi, läks üksi']],
    ['uksemees Vootele', { top: 0x2f5a3a, pants: 0x4a4238, stache: 1, beard: 1, age: 51 }, ['siin räägitakse selgelt', 'purjus keel jääb ukse taha', 'olen eesti keele õpetaja. olin']],
    ['uksemees Priit', { top: 0xf0ece0, pants: 0x26282f, stache: 1, age: 58 }, ['lips on mehe ainus selgroog', 'ilma lipsuta oled lihtsalt inimene', 'kikilips ei loe, see on liblikas']]
  ];
  let ehitatud = {}, uksed = [], asjad = {}, siin = '';
  const ehita1 = {
    uks(i) {
      const k = 'b' + (i + 1), g = grupp(k), c = [0x2a3a5a, 0x7a2f4a, 0x2f5a3a, 0x1c1c22][i];
      kast(g, 1.3, 2.35, .06, c, 0, 1.17, .03); kast(g, 1.02, 2.1, .04, 0x0e0b09, 0, 1.06, .07); kast(g, .07, .07, .05, 0xd9b35a, .34, 1.05, .1); kast(g, 1.5, .08, .5, 0x6a6560, 0, .02, .25); kast(g, 2.6, .86, .12, c, 0, 2.86, .24); /* a fascia big enough to hide what the house itself has painted there */
      silt(g, i * 2, 2.45, .42, 0, 2.86, .31); if (i == 2) { G.mesh(G.cyl(.21, .16, .36, 10), W.mat(0x8a9298), 1.15, .18, .5, g); G.mesh(G.cyl(.19, .19, .02, 10), W.mat(0x4a90c0), 1.15, .37, .5, g); } silt(g, i * 2 + 1, 1.3, .24, 1.45, 1.75, .09); kast(g, .14, .2, .12, W.mat(0xffe6a8, { emissive: 0xaa8840 }), -.85, 2.3, .08); if (i == 3) silt(g, 8, .9, .17, 0, 1.5, .11);
      const q = koht(k), [x, z] = q.at(-1.4, .6), [nimi, look, jutt] = UKSEMEES[i], u = M.inimene({ x, z, y: q.y(-1.4, .6), a: q.a, nimi, look, pose: 'seisab' }); u.jutud = jutt; if (i == 3) u.g.visible = false; uksed[i] = u; return g;
    },
    aken() { const a = grupp('aken'); kast(a, .86, .66, .06, 0x54361f, 0, 1.75, .03); kast(a, .7, .5, .04, W.mat(0xffd98a, { emissive: 0xc89040 }), 0, 1.75, .06); kast(a, .22, .14, .14, W.mat(0xffe6a8, { emissive: 0xffd070 }), 0, 2.45, .12); kast(a, .7, .04, .3, 0x8aa0b0, 0, 2.06, .2).rotation.x = .5; kast(a, .5, .35, .4, 0x8a6038, .1, .18, .25); return a; },
    kardin() { const c = grupp('kardin'); kast(c, 1.2, 1.3, .03, W.mat(0x4a5a6a, { emissive: 0x1a2430 }), 0, 1.85, .02); for (const y of [1.18, 1.85, 2.52]) kast(c, 1.34, .08, .07, 0xd8d4cc, 0, y, .03); for (const x of [-.63, 0, .63]) kast(c, .08, 1.42, .07, 0xd8d4cc, x, 1.85, .03); kast(c, 1.34, .06, .1, 0x54361f, 0, 2.55, .08); const riie = new T.Group(); for (let i = 0; i < 6; i++) kast(riie, .2, 1.6, .05 + (i % 2) * .04, i % 2 ? 0xc2413a : 0xf0e6cc, -.5 + i * .2, 1.7, .1); c.add(riie); asjad.kardin = riie; return c; },
    lillekast(k) { const g = grupp(k); kast(g, 1.1, .3, .32, 0x8a5a3a, 0, .75, .18); for (const s of [-.45, .45]) kast(g, .06, .62, .06, 0x54361f, s, .31, .18); for (let i = 0; i < 9; i++) pall(g, .09, i % 2 ? 0x4a7a3a : 0x5a8a42, -.45 + i * .11, .93 + (i % 3) * .03, .18); const t = new T.Group(); g.add(t); if (k == 'parukas') for (let i = 0; i < 7; i++) pall(t, .11, i % 3 ? 0xd8423a : 0xe86a9a, -.3 + i * .1, 1.06 + (i % 2) * .06, .2); else { kast(t, .14, .05, .32, 0xe0569a, .2, 1.08, .24).rotation.set(.1, .5, 0); kast(t, .12, .03, .03, 0x3a1a2a, .2, 1.13, .24).rotation.y = .5; } asjad[k] = t; return g; },
    koidik() { const g = grupp('koidik'); kast(g, .14, 3.2, .14, 0x26262a, 0, 1.6, 0); const t = new T.Group(); for (let i = 0; i < 6; i++) kast(t, .025, .42, .025, 0xf4f4ee, -.07 + i * .028, 1.35, .09).rotation.z = (i - 2.5) * .16; kast(t, .18, .06, .18, 0xf4f4ee, 0, 1.52, 0); g.add(t); asjad.koidik = t; return g; }
  };
  function ehita() {
    for (const k in KOHAD) { if (ehitatud[k]) continue; const [X, s, m] = KOHAD[k], [z0] = tee(X), z = z0 + s * m; if (Math.hypot(P.p.x - X, P.p.z - z) > 42 || !W.on(X, z)) continue; const g = k[0] == 'b' ? ehita1.uks(+k[1] - 1) : k == 'parukas' || k == 'platu' ? ehita1.lillekast(k) : ehita1[k](); const l = g.children.filter(q => q.isGroup); for (const q of l) W.sulata(q); W.sulata(g, new Set(l)); ehitatud[k] = g; /* one draw call for the plain things of a door */ }
  }
  const maha = () => { for (const g of Object.values(ehitatud)) g.removeFromParent(); ehitatud = {}; uksed = []; asjad = {}; M.rahvasAra(); };
  const uks = i => uksed[i] || { p: (() => { const q = koht('b' + (i + 1)), [x, z] = q.at(-1.4, .6); return V(x, q.y(), z); })(), g: null, jutt: 1 };

  // ---------- what the friends wear: flip-flops from the beach, the one pair of boots, the curtain and the flower wig, ties. Hung on the bones of the model, taken off in lopp
  const rided = {};
  const jalg = (b, mis) => { const k = b.userData.k, g = new T.Group(); if (mis == 'saabas') { kast(g, .19, .14, .34, 0x17130f, 0, -.405, .06); G.mesh(G.cyl(.125, .115, .3, 9), W.mat(0x1f1a15), 0, -.24, 0, g); G.mesh(G.cyl(.14, .14, .05, 9), W.mat(0x6a4a2a), 0, -.09, 0, g); } else { kast(g, .14, .112, .29, 0xdf9f7c, 0, -.405, .058); kast(g, .17, .035, .34, 0xe0569a, 0, -.47, .06); kast(g, .15, .02, .03, 0x3a1a2a, 0, -.345, .12); for (let i = 0; i < 4; i++) pall(g, .022, 0xdf9f7c, -.045 + i * .03, -.425, .21); } W.sulata(g); k.add(g); return g; };
  function riieta() {
    const q = o(), i = siin, lend = relvad?.lend;
    for (const id of IDS) {
      const m = G.ALL[id].m, saabas = i == 'saapad' && q.f != 'valjas' ? id == IDS[q.k || 0] && !lend : false, plat = i == 'saapad' && q.f != 'valjas' ? !saabas : id == q.pruut && q.a?.platu ? 'yks' : id != 'kerb', pr = id == q.pruut, a = q.a || {}, kl = pr && a.kardin && !q.l?.kardin, pk = pr && a.parukas, lips = Object.keys(q.l || {}).length ? lipsud(id) : '';
      const key = [saabas, plat, kl, pk, lips].join(), r = rided[id]; if (r && r.key == key && r.m === m) continue; r?.l.forEach(g => g.removeFromParent()); const l = [];
      if (saabas) l.push(jalg(m.legL, 'saabas'), jalg(m.legR, 'saabas')); else if (plat == 'yks') l.push(jalg(m.legL, 'plat')); else if (plat) l.push(jalg(m.legL, 'plat'), jalg(m.legR, 'plat'));
      if (kl) { const g = new T.Group(), n = 10; for (let j = 0; j < n; j++) { const s = G.mesh(new T.CylinderGeometry(.3, .46, 1.02, 3, 1, true, j * PI * 2 / n, PI * 2 / n), W.mat(j % 2 ? 0xc2413a : 0xf0e6cc, { side: T.DoubleSide }), 0, -.07, 0, g); s.scale.z = .92; } G.mesh(G.cyl(.31, .31, .06, 10), W.mat(0x54361f), 0, .45, 0, g); W.sulata(g); m.torso.add(g); l.push(g); }
      if (pk) { const g = new T.Group(); for (let j = 0; j < 9; j++) { const u = j * .7; pall(g, .085, j % 3 ? 0xd8423a : 0xe86a9a, Math.sin(u) * .15, .36 + (j % 2) * .045, Math.cos(u) * .15 - .02); } for (let j = 0; j < 6; j++) pall(g, .08, 0x5a8a42, Math.sin(j) * .17, .27 - (j % 3) * .07, -.11 - Math.cos(j) * .04); W.sulata(g); m.head.add(g); l.push(g); }
      if (lips) { const g = new T.Group(), c = { koidik: 0xf8f8f2, kardin: 0xc2413a, sokk: 0x8a8a92 }[lips], z = .29; kast(g, .08, .06, .06, c, 0, .54, z - .04); if (lips == 'koidik') { kast(g, .024, .42, .02, c, 0, .31, z); kast(g, .05, .04, .03, c, .025, .52, z); } else if (lips == 'kardin') { kast(g, .1, .36, .025, c, 0, .33, z); kast(g, .1, .05, .03, 0xf0e6cc, 0, .34, z); } else { kast(g, .09, .3, .03, c, 0, .36, z); kast(g, .15, .085, .035, c, .03, .19, z); } W.sulata(g); m.torso.add(g); l.push(g); }
      rided[id] = { m, key, l };
    }
  }
  // who has which tie: what has been fetched goes round in this order
  const lipsud = id => { const l = o().l, v = [...(l.koidik ? ['koidik', 'koidik'] : []), ...(l.kardin ? ['kardin', 'kardin'] : []), ...(l.sokk ? ['sokk'] : [])]; return v[IDS.indexOf(id)] || ''; };
  const lahti = () => { for (const id in rided) { rided[id].l.forEach(g => g.removeFromParent()); delete rided[id]; } };

  // ---------- the friends in a row at a door; the player held beside them with a camera from the middle of the street
  let real = null;
  function rivi(k, kes2 = IDS, poos) {
    const q = koht(k), l = kes2; real = k;
    l.forEach((id, i) => { const u = .15 + i * .56 - (l.length - 1) * .06, n = 1.05 + (i % 2) * .22, [x, z] = q.at(u, n), y = q.y(u, n), f = q.a; if (id == G.who) { if (!M.hoiab) { M.hold({ x, y, z, face: f, pose: (m, t) => { G.pose(m, t, 0); poos?.(m, t, id); }, cam: [0, .2, 4], out: (() => { const [a, b] = q.at(0, 1.9); return [a, q.y(0, 1.9), b, q.a + PI]; })() }, {}); const [ax, az] = q.at(.45, 5.6), [bx, bz] = q.at(.35, .6); P.sc.vaade = M.vaade([ax, q.y() + 2.35, az], [bx, q.y() + .95, bz], [74, 50]); } } else M.laval(G.ALL[id], { x, y, z, face: f, pose: (m, t) => poos?.(m, t, id) }); });
  }
  const lase = () => { if (!real && !M.hoiab) return; real = null; M.lase(); for (const g of Object.values(G.ALL)) M.vabaks(g); };

  // first in every opts: the buttons of a running game, hurrying the talk, and a way out of both. True when nothing else is to be offered
  const ees = (l, valja) => { const g = M.opts(l); if (!g && !(M.raagib && M.hoiab)) return false; if (!g) l.push(op('edasi', 'Kuula kiiremini', () => M.kiirusta())); l.push({ ...op('eemale', 'Astu eemale', () => { eemal = 1; M.lopp(); lase(); valja?.(); }), lopp: 1 }); return true; };
  const tyyta = l => { if (!pimeS) for (let i = 0; i < 4; i++) if (uksed[i]?.g.visible && ligi('b' + (i + 1), 2.4)) l.push({ ...op('tyyta' + i, 'Tüüta uksemeest', () => G.say(uksed[i], pick(uksed[i].jutud), 2.6)), taga: 2 }); };
  let eemal = 0; const hoia = f => { if (!eemal && (M.nyyd || M.raagib)) f(); else lase(); };

  // ---------- inside is only the doorway and the dark: what matters is what comes out
  let pimeS = 0; const sees = txt => { if (pimeS) return; pimeS = 1; lase(); M.lopp(); M.pime(1, txt); G.fx('open'); M.siis(1.6, () => G.fx('gulp')); M.siis(3.4, () => { M.pime(0); pimeS = 0; o().f = 'valjas'; G.S.drunk = Math.min(70, G.S.drunk + 11); G.fx('big'); }); };
  // things carried out of the bars, in the hand of the player
  const ese = (nimi, teeb) => ({ n: nimi, two: true, jaab: 1, make() { const g = new T.Group(); teeb(g); return g; } });
  G.item.pdc_roster = ese('loosiröster', g => { kast(g, .36, .22, .2, 0xd8dce0, 0, 0, .15); for (const s of [-.06, .06]) kast(g, .24, .02, .04, 0x1c1c20, 0, .12, .15 + s); for (const s of [-.08, .07]) kast(g, .1, .14, .03, 0xc8903a, s, .17, .15); });
  G.item.pdc_haug = ese('topishaug Arvo', g => { pall(g, .12, 0x6a7a4a, 0, 0, .18).scale.set(3, .8, .6); const s = G.mesh(new T.ConeGeometry(.11, .18, 4), W.mat(0x5a6a3a), -.44, 0, .18, g); s.rotation.z = -PI / 2; kast(g, .16, .04, .02, 0x111111, .24, .04, .26); pall(g, .03, 0xc2413a, .37, -.04, .18); });
  G.item.pdc_mopp = ese('mopp ja moosipurk', g => { G.mesh(G.cyl(.02, .02, 1.1, 6), W.M.wood, -.14, .1, .16, g).rotation.z = .5; for (let i = 0; i < 7; i++) kast(g, .04, .2, .04, 0xc9c4b0, -.44 + i * .03, .58, .14 + (i % 2) * .04); G.mesh(G.cyl(.08, .08, .18, 9), W.mat(0x8a1a3a), .16, 0, .16, g); G.mesh(G.cyl(.085, .085, .03, 9), W.mat(0xd9c23a), .16, .11, .16, g); });
  const anna = k => { if (G.S.hand == k) return; if (String(G.S.hand).startsWith('pdc_')) G.setHand(null); G.take(k); };

  const todoUks = (i, t) => () => !ligi('b' + i, 30) ? `mine ${['Soku keldri', 'Kaksiktuvi', 'Keelebaari', 'Härra Lipsu'][i - 1]} uksele` : t();
  // every step: the street is built, the clothes are on, the clock stands
  const samm = q => ({ ...q, start() { this.alg(); q.start?.call(this); }, cont() { this.alg(); q.cont ? q.cont.call(this) : q.start?.call(this); }, alg() { M.lopp(); lase(); siin = q.id; G.varu.kellSeis = true; G.varu.rahu = true; G.kell = q.kell; relvad = null; }, tick(dt, t) { M.tick(dt, t); if (!M.raagib && !M.nyyd) eemal = 0; ehita(); riieta(); q.tick?.call(this, dt, t); } });

  const valjajutt = (k, l) => { const q = o(); if (q[k] == 2 || M.raagib) return; const i0 = q[k + 'i'] || 0; M.jutt(l.slice(i0).flatMap((r, j) => [() => { q[k + 'i'] = i0 + j; }, r]), () => { q[k] = 2; }); };

  // ---------- 1: closed shoes only. One pair of boots, five men
  let relvad = null;
  function saapamang() {
    let vaatab = 0, t = 1.4, hoiat = 0, lend = null, sv = 0;
    const lihtne = () => (o().v || 0) > 2, aeg = () => vaatab ? (lihtne() ? .7 : 1.1 + Math.random() * 1.1) : (lihtne() ? 4.5 : 1.7 + Math.random() * 1.6);
    const vahele = () => { o().v = (o().v || 0) + 1; o().k = Math.max(0, (o().k || 0) - 1); lend = null; vaatab = 1; t = 1.3; M.toon(110, .35, .14, 'square'); G.fx('slap'); G.say(uks(0), pick(['SEE SAABAS LENDAS', 'ma nägin. ma olen profi', 'kingad ei käi jalgsi ringi', 'TAGASI SINNA KUS TA OLI']), 2.2); if (o().v == 3) G.say(P, 'tal on uus video. nüüd läheb kergemaks', 2.6); };
    relvad = M.alusta({ nimi: 'saapad', joon: 1, get vaba() { return !vaatab && !lend && !hoiat; }, get lend() { return !!lend; }, tick(dt) {
      t -= dt; sv -= dt; if (t <= 0) { if (vaatab) { vaatab = 0; hoiat = 0; t = aeg(); } else if (!hoiat) { hoiat = 1; t = .55; M.toon(880, .12, .08); } else { hoiat = 0; vaatab = 1; t = aeg(); } }
      if (vaatab && lend) vahele(); else if (lend && (lend.t -= dt * 2.2) <= 0) { lend = null; o().k++; G.fx('pick'); if (o().k >= 4) { M.lopp(); o().f = 'sees'; return; } }
      const g = document.getElementById('lmP').getContext('2d'); g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); g.textAlign = 'center';
      g.font = '22px "Lilita One",sans-serif'; g.fillStyle = vaatab ? '#ff7a6a' : hoiat ? '#ffd23f' : '#b8ff9a'; g.fillText(vaatab ? 'TA VAATAB' : hoiat ? 'tõstab pilku...' : 'telefonis. ANNA', 180, 30);
      // his head: eyes on the men or on the phone
      g.fillStyle = '#e8b48e'; g.beginPath(); g.arc(180, 68, 26, 0, 7); g.fill(); g.fillStyle = '#1c1411'; for (const s of [-9, 9]) { g.beginPath(); g.arc(180 + s, vaatab ? 62 : 76, vaatab ? 4 : 2.5, 0, 7); g.fill(); } if (!vaatab) { g.fillStyle = '#7ac0e8'; g.fillRect(170, 86, 20, 13); }
      IDS.forEach((id, i) => { const x = 40 + i * 70; g.fillStyle = i < 4 && i == o().k ? '#ffd23f' : '#fff6df'; g.font = '15px "PT Sans",Arial'; g.fillText(NIMI[id], x, 156); g.fillStyle = '#e0569a'; g.fillRect(x - 14, 132, 28, 6); });
      const saabas = (x, y) => { g.fillStyle = '#b8763a'; for (const s of [-13, 5]) { g.fillRect(x + s, y - 20, 9, 20); g.fillRect(x + s, y - 7, 14, 7); } g.strokeStyle = '#ffd23f'; g.lineWidth = 2; g.strokeRect(x - 17, y - 24, 36, 28); };
      const k = o().k || 0; if (lend) { const p = 1 - lend.t; saabas(40 + (k + p) * 70, 134 - Math.sin(p * PI) * 42); } else saabas(40 + k * 70, 134);
    }, nupud: () => [['Anna saapad edasi', () => { if (lend || sv > 0) return; sv = .3; if (vaatab) return vahele(); lend = { t: 1 }; G.fx('swing'); }]] });
  }
  const saapad = samm({
    id: 'saapad', kell: 21, todo: todoUks(1, () => ({ mang: 'anna saapad ringi, kui ta telefoni vaatab', sees: 'oled sees', valjas: 'vaata mis välja tuli' })[o().f] || 'Soku kelder: küsi uksemehelt'), mark: () => mark('b1', 'SOKU KELDER'),
    start() { o().f ||= 'algus'; o().k ||= 0; if (o().f == 'algus' && !o().tere) { o().tere = 1; M.jutt([['P', 'esimene õlu on siin, teine seal, kolmas ütleb ise'], ['habe', 'mulle pits. kõigis neljas'], ['vargas', 'jorr. mobokas tühi, saia tahaks']]); } },
    opts(l) {
      if (ees(l)) return; const f = o().f; tyyta(l);
      if (f == 'algus' && ligi('b1', 3.4)) l.push(op('kysi', 'Küsi uksemehelt', () => { o().f = 'jutt'; eemal = 0; rivi('b1'); M.jutt([[uks(0), 'kinnised kingad. plätud jäävad randa'], ['P', 'me tulime rannast'], [uks(0), 'siis mine randa tagasi'], ['kerb', 'mul on kirsad. ma olen suvel ka valmis'], ['boge', 'üks paar. viis meest. matemaatika'], [uks(0), 'ma vaatan ainult jalgu. ja telefoni']]); }));
      if (f == 'mang' && ligi('b1', 3.4)) l.push(op('alusta', 'Alusta saapaketti', () => { eemal = 0; rivi('b1'); saapamang(); }));
    },
    tick() { const q = o(); if (q.f == 'jutt' && !M.raagib) q.f = 'mang'; if (q.f == 'mang' || q.f == 'jutt') hoia(() => rivi('b1', IDS, (m, t, id) => { if (id == IDS[q.k || 0]) m.torso.rotation.x = .25; })); if (q.f == 'sees') sees('Soku kelder on saun. mitte baar'); if (q.f == 'valjas') { if (!q.val) { q.val = 1; G.add(90, 'viis meest, üks paar saapaid'); } valjajutt('val', [['habe', 'see oli pits pimedas. parim'], ['kerb', 'ma sain oma saapad tagasi. mõlemad vasakud'], ['euro', 'kellegi teise parem on nüüd kuskil pidu panemas'], ['boge', 'ma ei taha teada mis seal sees põranda peal oli'], ['P', 'järgmine']]); } },
    ok: () => o().f == 'valjas' && o().val == 2 && !M.raagib
  });

  // ---------- 2: a partner is needed. A curtain, a flower wig and one flip-flop off the street
  const ASJAD = { kardin: ['Tõmba kardin maha', 'KARDIN', 'kardin aknast', [['aken', 'see oli mu vanaema kardin'], ['aken', 'ta pole veel surnud. ta on lihtsalt aknata']]], parukas: ['Kitku lillekast paljaks', 'LILLEKAST', 'pelargoonid parukaks', [['P', 'mullaga. nagu päris juuksed']]], platu: ['Võta plätu lillekastist', 'PLÄTU', 'üks roosa plätu', [['P', 'üks plätu. teine on jumala juures']]] };
  const kraam = samm({
    id: 'kraam', kell: 21.3,
    todo: () => { const a = o().a ||= {}, l = Object.keys(ASJAD).filter(k => !a[k]).map(k => ASJAD[k][2]); return o().pruut ? l.length ? 'pruudile vaja: ' + l.join(', ') : 'pruut on valmis' : ligi('b2', 30) ? 'vali, kes on pruut' : 'Kaksiktuvi: ainult paarid. mine sinna'; },
    mark: () => { if (!o().pruut) return mark('b2', 'KAKSIKTUVI'); const k = Object.keys(ASJAD).find(k => !o().a?.[k]); return k ? mark(k, ASJAD[k][1]) : mark('b2', 'KAKSIKTUVI'); },
    start() { o().a ||= {}; o().w = 0; },
    opts(l) {
      if (ees(l)) return; const q = o(); tyyta(l);
      if (!q.pruut) { if (ligi('b2', 4)) for (const id of IDS.filter(i => i != G.who)) l.push(op('pruut_' + id, `Pane ${NIMELE[id]} kleit`, () => { q.pruut = id; G.fx('swing'); M.jutt([[id, pick(['miks ALATI mina', 'okei aga ma ei suudle kedagi', 'mu ema ootas seda päeva. mitte nii'])], [uks(1), 'kleiti pole veel näha']]); })); return; }
      for (const k in ASJAD) if (!q.a[k] && ligi(k, 2.4, 1)) l.push(op(k, ASJAD[k][0], () => { q.a[k] = 1; q.w = 3; G.fx(k == 'kardin' ? 'swing' : 'pick'); G.add(20, ASJAD[k][2] + ' käes'); const [x, z] = koht(k).at(0, .3); G.puff(V(x, koht(k).y() + 1.2, z), 10, k == 'kardin' ? 0xd8d4cc : 0x5a3a20, { sp: .8, up: .8, s: .05 }); M.jutt(ASJAD[k][3].map(([w, t]) => [w == 'aken' ? { p: V(koht(k).x, koht(k).y() + .8, koht(k).z), jutt: 1 } : w, t])); }));
    },
    tick(dt) { const q = o(); for (const k in ASJAD) if (asjad[k]) asjad[k].visible = !q.a?.[k]; if (q.w > 0) q.w -= dt; },
    ok: () => o().pruut && o().a?.kardin && o().a.parukas && o().a.platu && !(o().w > 0) && !M.raagib
  });

  // ---------- 3: the couple exam
  const KYS = [
    ['kus te tutvusite', ['Vasta: pandimajas', 'pandimajas. me olime mõlemad kaubaks', 1], ['Vasta: siin samas', 'viie minuti eest', 0]],
    ['mis on pruudi lemmiklill', ['Vasta: see mis peas on', 'see mis tal peas kasvab', 1], ['Vasta: õllelill', 'õlu', 0]],
    ['tõesta et te olete paar', ['Tülitse prügi pärast', 'SINU KORD OLI PRÜGI VIIA', 1], ['Anna põsemusi', 'mmmats', 0]]
  ];
  const PRUUDI = ['ja ta ei pese kunagi nõusid', 'see on tõsi. kahjuks', 'SINU EMA ÜTLES ET MA OLEN PAKS'];
  let kaardil = 0;
  const paar = samm({
    id: 'paar', kell: 21.5, todo: todoUks(2, () => ({ kys: 'vasta uksenaisele nagu päris paar', sees: 'oled sees', valjas: 'vaata mis välja tuli' })[o().f2] || o().f || 'mine pruudiga uksele'), mark: () => mark('b2', 'KAKSIKTUVI'),
    start() { o().f = ''; o().f2 ||= 'algus'; o().pruut ||= IDS.find(i => i != G.who); o().a ||= {}; o().q ||= 0; o().kysitud = 0; },
    opts(l) {
      if (ees(l, () => { if (o().f2 == 'kys') o().f2 = 'algus'; })) return; const q = o();
      if (q.f2 == 'algus' && ligi('b2', 3.4)) l.push(op('paar', 'Astu paarina ette', () => { q.f2 = q.q < KYS.length ? 'kys' : 'uks'; q.kysitud = 0; eemal = 0; rivi('b2', [G.who, q.pruut]); M.jutt([[uks(1), 'paar v. kolm küsimust siis'], [q.pruut, 'mu jalg on lillemullas']]); }));
      if (q.f2 == 'algus') tyyta(l);
      if (q.f2 == 'kys' && !M.raagib && ligi('b2', 9)) { const [, a, b] = KYS[q.q], l2 = q.q % 2 ? [b, a] : [a, b]; l2.forEach(([silt, utle, oige], i) => l.push(op('v' + i, silt, () => { G.say(P, utle, 2.4); if (oige) { G.fx('pick'); q.q++; q.kysitud = 0; M.jutt([2.2, [q.pruut, PRUUDI[q.q - 1]], [uks(1), pick(['usutav. kurb aga usutav', 'jah, see on abielu', 'sama siin'])]]); if (q.q >= KYS.length) q.f2 = 'uks'; } else { q.v2 = (q.v2 || 0) + 1; G.fx('hit'); M.jutt([2.4, [uks(1), q.v2 > 2 ? 'ma olen väsinud. ütle õigesti või ma nutan' : pick(['ükski paar ei ütle nii', 'valetad. proovi uuesti', 'sellist armastust pole'])]]); } }))); l.push({ ...op('eemale', 'Astu eemale', () => { q.f2 = 'algus'; q.kysitud = 0; eemal = 1; lase(); }), lopp: 1 }); }
    },
    tick() {
      const q = o(); for (const k in ASJAD) if (asjad[k]) asjad[k].visible = false; if (q.f2 == 'kys' || q.f2 == 'uks') { if (!eemal && ligi('b2', 9)) rivi('b2', [G.who, q.pruut]); else lase(); if (q.f2 == 'kys' && !M.raagib && q.q < KYS.length && !q.kysitud) { q.kysitud = 1; M.jutt([[uks(1), KYS[q.q][0]]]); } if (q.f2 == 'uks' && !M.raagib) q.f2 = 'sees'; }
      const kaart = q.f2 == 'kys' && real && !M.raagib && q.q < KYS.length ? q.q + 1 : 0; if (!kaart) { if (kaardil) M.siltAra(); } else if (kaart != kaardil || document.getElementById('lmP')?.hidden !== false) M.silt(KYS[q.q][0], `uksenaine küsib ${kaart}/${KYS.length}`); kaardil = kaart;
      if (q.f2 == 'sees') { if (q.f == 'valjas') { q.f2 = 'valjas'; q.f = ''; } else sees('Kaksiktuvis käib aasta paari loosimine'); } if (q.f == 'valjas') { q.f2 = 'valjas'; q.f = ''; }
      if (q.f2 == 'valjas') { if (!q.val2) { q.val2 = 1; G.add(90, 'võitsite aasta paari röstri'); } anna('pdc_roster'); valjajutt('val2', [['P', 'võitsime. röstri. mõlemale pool'], [q.pruut, 'lahutusel jääb mulle'], [q.pruut, 'üks mees küsis mu numbrit. ma andsin Gregi oma'], ['habe', 'röster ei mahu pitsi sisse. kasutu']]); }
    },
    ok: () => o().val2 == 2 && !M.raagib
  });

  // ---------- 4: the tongue twister
  const LAUSED = [['kuus', 'kuuske', 'kuusikus'], ['jäääär', 'töö', 'ööülikooli'], ['pakk', 'pipart', 'papa', 'paksus', 'pükstes']];
  const VALED = [['kuul', 'kuuse', 'kuskil', 'kuusk', 'kusekas'], ['jäär', 'tööõnnetus', 'öötöö', 'jää', 'õueala'], ['pipar', 'paks', 'peput', 'pukk', 'pepus', 'papi']];
  function keelemang() {
    const r = o().r || 0, s = LAUSED[r], kerge = () => (o().v3 || 0) > 2; let i = 0, naha = kerge() ? 99 : 3.2 + (o().pestud ? 2 : 0), aeg = 0, valik = [], oige = 0, t = 0;
    const uus = () => { const v = VALED[r].slice(); const l = [pick(v)]; v.splice(v.indexOf(l[0]), 1); l.push(pick(v)); oige = Math.random() * 3 | 0; l.splice(oige, 0, s[i]); valik = l; aeg = kerge() ? 20 : 6.5; }; uus();
    const kukkus = why => { o().v3 = (o().v3 || 0) + 1; M.lopp(); M.toon(100, .3, .14, 'square'); if (o().v3 >= 6) { o().r = LAUSED.length; G.say(uks(2), 'mine sisse, ma ei kannata seda enam', 3); return; } M.jutt([['P', pick(['kuuuuspljrr', 'mu keel läks magama', 'see oli läti keel', 'blbl']), 1.8], [uks(2), why]]); };
    M.alusta({ nimi: 'keel', joon: 1, get oige() { return oige; }, get naha() { return naha > 0; }, tick(dt) {
      t += dt; if (naha > 0) naha -= dt; else if ((aeg -= dt) <= 0) return kukkus('vaikus ei ole vastus');
      const g = document.getElementById('lmP').getContext('2d'); g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); g.textAlign = 'center';
      g.fillStyle = '#ffd23f'; g.font = '20px "Lilita One",sans-serif'; g.fillText(`keelekeerd ${r + 1}/${LAUSED.length}`, 180, 26);
      const d = M.purju(); g.font = '20px "PT Sans",Arial'; const W2 = s.map(x => g.measureText(x + ' ').width), sum = W2.reduce((a, b) => a + b, 0), k = Math.min(1.25, 336 / sum); g.save(); g.translate(180, 84); g.scale(k, k); let x = -sum / 2; s.forEach((w, j) => { g.fillStyle = j < i ? '#b8ff9a' : '#fff6df'; g.textAlign = 'left'; g.fillText(naha > 0 || j < i ? w : '·····', x, Math.sin(t * 2 + j * 2) * (2 + d * 8)); x += W2[j]; }); g.restore();
      g.textAlign = 'center'; g.font = '15px "PT Sans",Arial'; g.fillStyle = '#fff6df'; g.fillText(naha > 0 ? 'jäta meelde' : 'ütle järjekorras', 180, 130); g.fillStyle = '#5aa84a'; g.fillRect(24, 150, 312 * clamp(naha > 0 ? naha / 3.2 : aeg / (kerge() ? 20 : 6.5), 0, 1), 8);
    }, nupud: () => naha > 0 && !kerge() ? [['Ütlen kohe', () => { naha = 0; }]] : valik.map((w, j) => [`Ütle „${w}“`, () => { if (j != oige) return kukkus(pick(['seda sõna pole olemas. veel', 'sa ütlesid midagi muud ja ma solvusin', 'kaine inimene nii ei ütle'])); M.toon(400 + i * 90, .14, .12); G.say(P, w, 1); if (++i < s.length) return uus(); o().r = r + 1; M.lopp(); G.fx('big'); G.say(uks(2), pick(['hm. puhas', 'kahtlane, aga läheb', 'kes sind õpetas']), 2.4); }]) });
  }
  const keel = samm({
    id: 'keel', kell: 21.7, todo: todoUks(3, () => ({ mang: 'ütle keelekeerud ära', sees: 'oled sees', valjas: 'vaata mis välja tuli' })[o().f3] || 'Keelebaar: küsi uksemehelt'), mark: () => mark('b3', 'KEELEBAAR'),
    start() { o().f3 ||= 'algus'; o().r ||= 0; anna('pdc_roster'); },
    opts(l) {
      if (ees(l)) return; const q = o(); tyyta(l);
      if (q.f3 == 'algus' && ligi('b3', 3.4)) l.push(op('kysi', 'Küsi uksemehelt', () => { q.f3 = 'jutt'; eemal = 0; G.setHand(null); rivi('b3'); M.jutt([[uks(2), 'sisse saab kes on kaine'], ['P', 'aga baar'], [uks(2), 'kaine sisse, purjus välja. nii käib äri'], [uks(2), 'kolm keelekeerdu. üks suu, teised vait']]); }));
      if (q.f3 == 'mang' && !M.raagib && q.r < LAUSED.length && ligi('b3', 3.4)) { l.push(op('keel', 'Ütle keelekeerd', () => { eemal = 0; rivi('b3'); keelemang(); })); if (!q.pestud) l.push(op('pese', 'Kasta pea ämbrisse', () => { q.pestud = 1; G.S.drunk = Math.max(0, G.S.drunk - 14); G.fx('splash'); G.puff(P.p.clone().setY(P.p.y + 1.6), 20, 0x8ac0e8, { sp: 1.2, up: 1.2, s: .06 }); M.jutt([['P', 'BRRR. nüüd olen kaine kaks minutit'], ['boge', 'meditsiiniliselt vale, aga ilus']]); })); }
    },
    tick() { const q = o(); if (q.f3 == 'jutt' && !M.raagib) q.f3 = 'mang'; if (q.f3 == 'jutt' || q.f3 == 'mang') hoia(() => rivi('b3')); if (q.f3 == 'mang' && q.r >= LAUSED.length && !M.raagib && !M.nyyd) q.f3 = 'sees'; if (q.f3 == 'sees') { if (q.f == 'valjas') { q.f3 = 'valjas'; q.f = ''; } else sees('Keelebaaris räägivad ainult kalad'); } if (q.f == 'valjas') { q.f3 = 'valjas'; q.f = ''; } if (q.f3 == 'valjas') { if (!q.val3) { q.val3 = 1; G.add(100, 'tulite välja haugiga'); } anna('pdc_haug'); valjajutt('val3', [['P', 'see on Arvo. ta oli seinal. nüüd ta on meiega'], ['boge', 'tegin talle suust suhu. nüüd ta haiseb minu järgi'], ['vargas', 'saiaks ei kõlba. proovisin'], ['habe', 'Virsik sööb ta ära. koos saepuruga']]); } },
    ok: () => o().val3 == 2 && !M.raagib
  });

  // ---------- 5: ties for five, out of what the street gives. And then
  const LIPS = {
    koidik: ['Kisu postilt kaablikõidikud', 'KÕIDIKUD', 'koidik', 'posti küljest kaablikõidikud', [['habe', 'see hoidis linna internetti. nüüd hoiab lipsu'], ['habe', 'ma olen IT-mees, ma tohin']]],
    kardin: ['Rebi kleidist ribad', 'PRUUT', null, 'pruudi kleidist kaks lipsu', [['P', 'seisa paigal, pruut'], ['boge', 'see on lahutus otse tänaval']]],
    sokk: ['Seo sokk kaela', 'SOKK', 'platu', 'lillekastist leitud sokk', [['P', 'lillekastis oli ka sokk. soe veel'], ['euro', 'ma võtan kõidiku. mul on haridus']]]
  };
  const lips = samm({
    id: 'lips', kell: 21.9,
    todo: () => { const l = o().l ||= {}, v = Object.keys(LIPS).filter(k => !l[k]).map(k => LIPS[k][3]); return v.length ? 'Härra Lips: viis lipsu. ' + v.join(', ') : ({ kinni: 'kuula uksemeest' })[o().f5] || 'lipsud ees, mine Härra Lipsu uksele'; },
    mark: () => { const l = o().l || {}; if (!l.koidik) return mark('koidik', 'KÕIDIKUD', .5); if (!l.kardin) { const g = o().pruut; if (g && g != G.who) { const p = G.ALL[g].p; if (Math.hypot(p.x - P.p.x, p.z - P.p.z) > 3.5) return [p.x, p.y + 2.1, p.z, 'PRUUT']; return null; } return null; } if (!l.sokk) return mark('platu', 'SOKK'); return mark('b4', 'HÄRRA LIPS'); },
    start() { o().l ||= {}; o().pruut ||= IDS.find(i => i != G.who); o().a ||= { kardin: 1, parukas: 1, platu: 1 }; o().f5 ||= ''; if (o().f5 == 'kinni') o().f5 = ''; /* closed in the middle of the doorman's words: they are said again */ anna('pdc_haug'); },
    opts(l) {
      if (ees(l)) return; tyyta(l); const q = o(), v = q.l, anna2 = k => { v[k] = 1; G.fx(k == 'kardin' ? 'swing' : 'pick'); G.add(25, LIPS[k][3]); M.jutt(LIPS[k][4]); };
      if (!v.koidik && ligi('koidik', 2.4, .6)) l.push(op('koidik', LIPS.koidik[0], () => anna2('koidik')));
      if (!v.kardin) { const g = G.ALL[q.pruut]; if (g.id == G.who || Math.hypot(g.p.x - P.p.x, g.p.z - P.p.z) < 4.5) l.push(op('riba', LIPS.kardin[0], () => anna2('kardin'))); }
      if (!v.sokk && ligi('platu', 2.4, 1)) l.push(op('sokk', LIPS.sokk[0], () => anna2('sokk')));
      if (Object.keys(v).length == 3 && !q.f5 && !M.raagib && ligi('b4', 3.6)) l.push(op('lips', 'Näita uksemehele lipse', () => { q.f5 = 'kinni'; eemal = 0; G.setHand(null); G.kell = 22.1; rivi('b4'); if (uksed[3]) uksed[3].g.visible = true; G.fx('open'); M.jutt([['P', 'KOPP KOPP. viis lipsu'], 1.2, [uks(3), 'ilusad lipsud'], [uks(3), 'kell on kümme läbi. me panime kinni'], ['P', 'silt ütleb ainult lipsuga'], [uks(3), 'ja all on kirjas kümnest kinni. väiksemalt'], ['euro', 'mu nägu läheb siniseks. sobib ülikonnaga v'], [uks(3), 'head ööd, härrad']], () => { q.f5 = 'koju'; }); }));
    },
    tick() { const q = o(); for (const k in ASJAD) if (asjad[k]) asjad[k].visible = false; if (asjad.koidik) asjad.koidik.visible = !q.l?.koidik; if (q.f5 == 'kinni') { if (uksed[3]) uksed[3].g.visible = true; if (M.raagib) hoia(() => rivi('b4')); else { q.f5 = 'koju'; lase(); } } if (q.f5 == 'koju' && uksed[3]) uksed[3].g.visible = false; },
    ok: () => o().f5 == 'koju' && !M.raagib
  });

  // ---------- 6: the little window. Kerb fits
  let kerbA = 0;
  function kaamera(q) { const [ax, az] = q.at(2.7, 2), [bx, bz] = q.at(0, .6), v = M.vaade([ax, q.y() + 2.1, az], [bx, q.y() + 1.45, bz], [70, 46]); P.sc.vaade = (cam, dt) => { v(cam, dt); if (cam.aspect < 1) cam.rotateX(.04); }; }
  function aknas(k) { // Kerb head first in the window, legs kicking; k 0 outside .. 1 inside
    const q = koht('aken'), [x, z] = q.at(0, .75 - k * .7), y = q.y(0, 1) + 1.55, poos = (m, t) => { m.body.rotation.x = PI / 2 - .1; m.body.position.set(0, 0, -.85); m.legL.rotation.x = Math.sin(t * 9) * .5; m.legR.rotation.x = -Math.sin(t * 9) * .5; m.armL.rotation.x = m.armR.rotation.x = -2.9; }, f = q.a + PI;
    if (G.who == 'kerb') { if (!M.hoiab) { const [a, b] = q.at(0, 1.8); M.hold({ x, y, z, face: f, pose() { }, cam: [0, .2, 4], out: [a, q.y(0, 1.8), b, q.a + PI] }); kaamera(q); } Object.assign(P.sc, { x, y, z, face: f, pose: poos }); P.p.set(x, y, z); P.face = f; }
    else {
      M.laval(G.ALL.kerb, { x, y, z, face: f, pose: poos });
      if (!M.hoiab) { const [a, b] = q.at(-.75, .7), y2 = q.y(-.75, .7); M.hold({ x: a, y: y2, z: b, face: q.a + PI - .7, pose: (m, t) => { G.pose(m, t, 0); m.armL.rotation.x = m.armR.rotation.x = -1.7 - Math.sin(t * 5) * .2; }, cam: [0, .2, 4] }); kaamera(q); }
    }
    real = 'aken';
  }
  const aken = samm({
    id: 'aken', kell: 22.2,
    todo: () => ({ mang: 'suru Kerb aknast sisse', sees: 'Kerb on sees', valjas: 'vaata mis ta tõi' })[o().f6] || 'aken on lahti. Kerb on peenike',
    mark: () => mark('aken', 'AKEN', .8),
    start() { o().f6 ||= 'algus'; if (!o().tere6) { o().tere6 = 1; M.jutt([['boge', 'seal on aken praokil'], ['habe', 'sealt mahub ainult postkaart'], ['kerb', 'või arhitekt']]); } },
    opts(l) {
      if (ees(l, () => { o().f6 = 'algus'; })) return; const q = o(); if (q.f6 != 'algus' && q.f6 != 'mang' || !ligi('aken', 3.6)) return;
      l.push(op('sisse', G.who == 'kerb' ? 'Poe aknast sisse' : 'Suru Kerb aknast sisse', () => { q.f6 = 'mang'; eemal = 0; G.setHand(null); kerbA = 0; aknas(0); M.jutt([]); G.toast('kerb: jalad on veel väljas. ära küsi arvamust'); M.vahel({ nimi: 'kitsas aken', nupud: ['Lükka vasakut puusa', 'Lükka paremat puusa'], mitu: 10, teeb: k => { kerbA = k; G.fx('swing'); if (k == .5) G.toast('kerb: mu ribid teevad muusikat'); }, lopp: () => { q.f6 = 'sees'; G.fx('hit'); } }); }));
    },
    tick() {
      const q = o(); if (q.f6 == 'mang' && M.nyyd) aknas(kerbA * .8); else if (q.f6 == 'mang' && real) lase();
      if (q.f6 == 'sees') { if (q.f == 'valjas') { q.f6 = 'valjas'; q.f = ''; } else sees('PLÕKS. kassa on lukus, koristaja mitte'); } if (q.f == 'valjas') { q.f6 = 'valjas'; q.f = ''; }
      if (q.f6 == 'valjas') { if (!q.val6) { q.val6 = 1; G.add(120, 'sissemurdmise saak: mopp ja moos'); } anna('pdc_mopp'); valjajutt('val6', [['kerb', 'tulin uksest välja. seest sai ukse lahti, lihtne'], ['kerb', 'koristaja andis mopi ja moosi. küsis kas ma olen söönud'], ['habe', 'kus pits on'], ['kerb', 'moosipurgis'], ['vargas', 'saiaga moos. täiuslik õhtu'], ['P', 'neli baari ja me võitsime mopi'], ['euro', 'mopp läheb firma kuludesse. esindusdaam']]); }
    },
    ok: () => o().val6 == 2 && !M.raagib
  });

  return {
    id: 'parnu_dresscode', nimi: 'Rüütli dresscode',
    sammud: [saapad, kraam, paar, keel, lips, aken],
    lopp() { M.kinni(); M.pime(0, '', 1); pimeS = 0; maha(); lahti(); real = null; if (String(G.S.hand).startsWith('pdc_')) G.setHand(null); G.varu.kellSeis = false; G.varu.rahu = false; }
  };
});
