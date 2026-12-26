// "Esimene õhtu bungalos": wood for the sauna (Kerb only holds the log), saiad on the grill against the mosquitoes, who stays longest in the heat, naked off the jetty, the neighbour's slippers, and at last everybody is dragged to bed by the feet.
// S.lugu.o: { tutvus, puud, ahi, saiu, saun, hupe, viskeid, pihta, valve, t: { id: 'maas'|'roomab'|'voodis' }, k: { id: [x, z, room] }, bed: { id: i }, drag, rooman, uni, vead: {} }. The games are not saved: their button starts them again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, V, P, W, clamp, pick, wrap } = G, H = Math.PI, { sin, cos, min, max, abs, hypot, atan2 } = Math, rnd = (a, b) => a + Math.random() * (b - a), o = () => (G.S.lugu.o ||= {});
  const VIIS = ['habe', 'kerb', 'euro', 'vargas', 'boge'], OMA = { habe: 'Torja', kerb: 'Kerbi', euro: 'Kaki', vargas: 'Alxi', boge: 'Boge', geg: 'Gregi' }, NIMI = { habe: 'Torja', kerb: 'Kerb', euro: 'Kak', vargas: 'Alx', boge: 'Boge' }, muud = () => VIIS.filter(q => q != G.who);
  const O = [-15213, 139270], A = -1.823, F = .35, DY = .55, P2 = (x, z) => [O[0] + x * cos(A) + z * sin(A), O[1] - x * sin(A) + z * cos(A)];
  let Y0 = null; const y0 = () => Y0 ?? (W.on(...O) ? Y0 = W.ground(...O) : 0);
  const tuba = () => { const s = G.kus?.sees; return s?.id == 'parnu_bungalo' ? s.room : s ? '?' : null; };
  const maapind = (X, Z, y) => W.support(X, Z, y ?? W.ground(X, Z) + 1.2);
  const pt = (x, z, room, y) => { const [X, Z] = P2(x, z); return { x: X, z: Z, y: y ?? (room ? y0() + F : maapind(X, Z)) }; };
  const ligi = (x, z, room = null, r = 1.8) => { if (tuba() != room) return false; const [X, Z] = P2(x, z); return hypot(P.p.x - X, P.p.z - Z) < r; };
  const op = (id, l, fn, x) => ({ ...M.op(id, l, fn, 0), ...x });
  // the arrow: to the thing, or to the door that leads to it
  const UKSED = { '>tuba': [-8, -2.4], '>saun': [-3.5, -2.4], 'tuba>': [-8, -3.6], 'saun>': [-3.5, -3.6], 'tuba>saun': [-5.6, -4], 'saun>tuba': [-4.4, -4] };
  const mark = (x, z, room, name, y) => {
    const t = tuba(); if (t === '?') return null; if (t == room) { const q = pt(x, z, room, y); return [q.x, q.y + 1.4, q.z, name]; }
    const [u, v] = UKSED[t ? room ? `${t}>${room}` : `${t}>` : `>${room}`], q = pt(u, v, t, t ? undefined : y0() + F); return [q.x, q.y + 1.6, q.z, t ? room ? room == 'saun' ? 'sauna' : 'tuppa' : 'välja' : 'uks'];
  };
  const soida = l => { const [X, Z] = P2(6, -14); if (!tuba() && !P.sc && hypot(P.p.x - X, P.p.z - Z) > 120) l.unshift(op('soida', 'Sõida bungalosse', () => G.kiirsoit(X, Z, A)?.then(() => { if (P.car) G.autost(); }))); };
  G.item.parnu_ohtu_puud = { n: 'sületäis halge', two: 1, make: () => { const g = new T.Group(); for (const [x, y] of [[-.1, 0], [.02, 0], [.14, 0], [-.04, .1], [.08, .1]]) G.mesh(new T.CylinderGeometry(.06, .06, .42, 6).rotateX(H / 2), G.mat(0xc79b63), x, y, 0, g); return g; } };

  // ---------- the friends: every one has one place, room and pose; in another room than the player he is not seen
  const kus = {};
  const sea = (id, x, z, a = 0, room = null, pose, y) => { const [X, Z] = P2(x, z); kus[id] = { x: X, z: Z, a: A + a, room, pose, y }; };
  const oma = {};
  function sobrad() {
    for (const id of muud()) {
      const g = G.ALL[id], fn = oma[id] ||= Object.assign((dt, t) => {
        const q = kus[id], m = g.m; if (!q) return;
        if (q.room != tuba()) { m.g.visible = false; g.p.set(P.p.x, P.p.y - 60, P.p.z); return; }
        const y = q.y ?? (q.room ? y0() + F : maapind(q.x, q.z)); g.f = P.f; g.st = ''; g.p.set(q.x, y, q.z); g.face = q.a; g.v.set(0, 0, 0); m.g.visible = true; if (m.kered && m.keha.geometry !== m.kered[0]) m.keha.geometry = m.kered[0];
        G.pose(m, t, 0); m.g.scale.setScalar(1); m.g.position.set(q.x, y, q.z); m.g.rotation.set(0, q.a, 0); q.pose?.(m, t, g);
      }, { lm: 1 });
      if (g.own !== fn) { g.own = fn; g.job = null; g.peidus = 0; }
    }
  }
  const seisab = i => (m, t) => { const k = t * 1.3 + i * 2; m.head.rotation.y = sin(k * .4) * .4; if (i == 1) { m.armL.rotation.set(-.9, 0, -.5); m.armR.rotation.set(-.9, 0, .5); } else if (i == 2 && sin(k) > .5) m.armR.rotation.set(-1.9, 0, .2); else if (i == 3 && sin(t * 2.1) > .8) m.armL.rotation.set(-2.5, 0, -.6); };
  const rivi = (l, room = null) => muud().forEach((id, i) => sea(id, l[i][0], l[i][1], l[i][2] || 0, room, l[i][3] || seisab(i), l[i][4]));
  const hoov = () => rivi([[1.2, 2.2, -2.4], [3.4, 1.4, -1.9], [-1, .8, 2.2], [5.2, -2.6, -1.2]]);

  let tegu = null, mang = null;
  const greg = on => { const g = G.ALL.geg; if (g) on ? M.peida(g) : M.vabaks(g); };
  const lahti = () => { M.lopp(); M.lase(); tegu = null; mang = null; kirveAra(); parv(0); greg(0); saiadAra(); };
  const alusta = (nimi, q) => { tegu = nimi; mang = q; M.alusta(q); };
  const leht = pealkiri => { const g = document.getElementById('lmP').getContext('2d'); g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); kiri(g, pealkiri, 180, 24, 19, '#ffd23f'); return g; }, kiri = (g, t, x, y, s, c = '#fff6df') => { g.font = `${s}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(t, x, y, 340); }, riba = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const hoia = (x, z, a, y, pose, cam, vaata, out, room = null) => { const q = pt(x, z, room, y), u = pt(out[0], out[1], room), C = pt(cam[0], cam[2], room, 0), L = pt(vaata[0], vaata[2], room, 0), B = y0() + (room ? F : 0); return M.hold({ x: q.x, y: q.y, z: q.z, face: A + a, out: [u.x, u.y, u.z, A + a], pose, vaade: M.vaade([C.x, B + cam[1], C.z], [L.x, B + vaata[1], L.z], [70, 50]) }); };

  // ---------- 1. wood. Kerb cannot chop: he holds the log and somebody else swings
  let kirves = null, hoop = 9;
  const kirveAra = () => { kirves?.removeFromParent(); kirves = null; };
  const teeKirves = () => { kirveAra(); kirves = new T.Group(); G.mesh(new T.CylinderGeometry(.025, .028, .75, 6).translate(0, .33, 0), G.mat(0x9a6a3a), 0, 0, 0, kirves); G.mesh(new T.BoxGeometry(.06, .17, .26), G.mat(0x8d9398), 0, .68, .08, kirves); G.scene.add(kirves); };
  const lööja = () => G.who == 'habe' ? 'euro' : 'habe';
  const loob = (m, t) => { const k = hoop < .25 ? hoop / .25 : hoop < .7 ? 1 - (hoop - .25) / .45 : 0, x = hoop < .7 ? -2.9 + k * 2.1 : -2.5 + sin(t * 2) * .1; m.armL.rotation.set(x, 0, -.25); m.armR.rotation.set(x, 0, .25); m.armL.userData.k.rotation.x = m.armR.userData.k.rotation.x = -.15; m.torso.rotation.x = k * .6; };
  function puud() {
    const kerb = G.who == 'kerb', v = (o().vead ||= {}).puud || 0; hoop = 9; teeKirves(); let halg = 0, n = 0;
    const pane = () => { const q = pt(4, -7); const h = G.mesh(new T.CylinderGeometry(.11, .11, .4, 8), G.mat(0xc79b63), q.x, q.y + .8, q.z, G.scene); tukid.push({ m: h, t: 0, vx: rnd(-1.5, 1.5), vz: rnd(-.3, 1), vy: 2.6, maa: q.y + .12 }); };
    if (kerb) { hoia(4.75, -7, -H / 2, undefined, (m, t) => { G.sit(m, t, 0); m.body.position.y = -.55; const k = hoop < .9 ? 0 : 1; m.armL.rotation.set(-1.45 * k - .2, 0, -.2); m.armR.rotation.set(-1.45 * k - .2, 0, .2); m.head.rotation.x = .2; }, [1.7, 2, -5.3], [4.5, .8, -6.8], [4, -5.6]); sea(lööja(), 4, -6.15, H, null, loob); G.say(G.ALL[lööja()], 'sina hoia. ära liiguta', 2.4); }
    else { hoia(4, -6.15, H, undefined, (m, t) => loob(m, t), [1.9, 1.9, -4.2], [4, .8, -6.8], [4, -5.6]); sea(lööja(), 5.8, -7.4, -1, null, seisab(1)); } greg(1);
    const lopp = () => { o().puud = 1; lahti(); G.take('parnu_ohtu_puud'); G.add(25, kerb ? 'käed on alles. puud ka' : 'kolm halgu, üks neist peaaegu pooleks'); G.say(P, kerb ? 'ma hoidsin. see on ka raietöö' : pick(['KHÄH. ma olen mets', 'see halg oli kellegi isa', 'isa oleks ühe käega teinud']), 2.6); G.save(); };
    const q = M.noel({ nimi: kerb ? 'Kerb hoiab halgu' : 'lõhu halg', nupp: kerb ? 'Tõmba käed ära' : 'Löö', mitu: 8, vaja: 3, laius: .24 + v * .09, kiirus: .85, valja: 'Pane kirves ära', teeb(ok) { hoop = 0; G.hiljem(.25, () => { G.fx(ok ? 'hit' : 'ow'); if (ok) { pane(); pane(); G.say(P, kerb ? pick(['näpud loetud. kümme', 'ma nägin oma elu', 'aeglasemalt, arhitekt töötab']) : pick(['pooleks', 'PRAKS', 'veel üks surnud puu']), 1.6); } else G.say(P, kerb ? pick(['AI MU KÜÜS', 'see oli pöial', 'sa sihtisid mind']) : pick(['mööda', 'kirves jäi kinni', 'see oli mu saabas', 'kirves tahtis mu jalga. ta saab järgmine kord']), 1.6); }); }, lopp(h, i, ara) { if (h >= 3) return lopp(); (o().vead ||= {}).puud = v + 1; lahti(); if (!ara && v >= 1) { o().puud = 1; G.take('parnu_ohtu_puud'); G.say(G.ALL[lööja()], 'anna siia. ma lõhun ise, sa vaata', 3); G.save(); } else if (!ara) G.say(G.ALL[lööja()], 'puu võitis. uuesti', 2.6); } });
    tegu = 'puud'; mang = q; if (kerb) { q.kerb = 1; }
  }
  const tukid = [];
  function lendavad(dt) { for (const a of tukid) { a.t += dt; a.vy -= 8 * dt; const p = a.m.position; if (p.y > a.maa) { p.x += a.vx * dt; p.z += a.vz * dt; p.y = max(a.maa, p.y + a.vy * dt); a.m.rotation.z += dt * 7; a.m.rotation.x = .4; } else a.m.rotation.z = H / 2; } }
  const tukidAra = () => { for (const a of tukid) a.m.removeFromParent(); tukid.length = 0; };

  // ---------- 2. saiad on the grill while the mosquitoes come: turn every one when its under side is golden, swat in between
  let putukad = null, palju = 0;
  function parv(n) { palju = n; if (!n) { putukad?.removeFromParent(); putukad = null; return; } if (!putukad) { putukad = new T.InstancedMesh(new T.BoxGeometry(.035, .012, .02), new T.MeshBasicMaterial({ color: 0x17120d }), 60); putukad.frustumCulled = false; G.scene.add(putukad); } }
  const D = new T.Object3D();
  function sumin(t) { if (!putukad) return; putukad.count = Math.round(12 + palju * 48); for (let i = 0; i < putukad.count; i++) { const k = t * (1.1 + i % 5 * .23) + i * 2.4, r = .35 + (i % 7) * .11 + sin(t * .7 + i) * .12; D.position.set(P.p.x + sin(k) * r, P.p.y + 1.15 + sin(k * 1.7 + i) * .55, P.p.z + cos(k * 1.13) * r); D.rotation.y = k; D.updateMatrix(); putukad.setMatrixAt(i, D.matrix); } putukad.instanceMatrix.needsUpdate = true; }
  // the food itself: two halves each (the under side and the upper), pink to brown to coal, and a plate for the done ones
  let saiad3 = null;
  const varv = (() => { const a = new T.Color(0xeda595), b = new T.Color(0xb8651f), c = new T.Color(0x120c09); return (m, k) => k < .9 ? m.color.copy(a).lerp(b, max(0, k / .9)) : m.color.copy(b).lerp(c, min(1, (k - .9) / .45)); })();
  const saiadAra = () => { if (!saiad3) return; saiad3.g.removeFromParent(); saiad3.g.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.dispose(); } }); saiad3 = null; };
  function teeSaiad() {
    saiadAra(); const q = pt(2, -1), g = new T.Group(); g.position.set(q.x, W.ground(q.x, q.z) + .945, q.z); g.rotation.y = A; G.scene.add(g);
    const pool = (a, x, y, z, v) => { const m = new T.Mesh(new T.CylinderGeometry(.06, .06, .34, 10, 1, false, a, H).rotateX(H / 2), new T.MeshLambertMaterial({ color: 0xeda595 })); m.position.set(x, y, z); v.add(m); return m; };
    const l = [0, 1, 2].map(i => { const v = new T.Group(); v.position.x = (i - 1) * .2; g.add(v); return { v, all: pool(-H / 2, 0, 0, 0, v), peal: pool(H / 2, 0, 0, 0, v) }; });
    const t = new T.Mesh(new T.CylinderGeometry(.24, .2, .03, 14), new T.MeshLambertMaterial({ color: 0xf2efe6 })); t.position.set(.62, -.05, .05); g.add(t);
    const valmis = [0, 1, 2, 3, 4].map(i => { const v = new T.Group(); v.position.set(.5 + (i % 3) * .12, i > 2 ? .07 : .01, .05); g.add(v); for (const a of [-H / 2, H / 2]) pool(a, 0, 0, 0, v).material.color.setHex(0xb8651f); v.visible = false; return v; });
    saiad3 = { g, l, valmis };
  }
  function joonistaSaiad(S, dt) {
    if (!saiad3) return; saiad3.valmis.forEach((v, i) => v.visible = i < (o().saiu || 0));
    S.forEach((q, i) => { const m = saiad3.l[i]; if (q.poore > 0) q.poore = max(0, q.poore - dt * 4); if (q.tuhk > 0) q.tuhk -= dt; m.v.rotation.z = (q.poore || 0) * H; m.v.position.y = sin((q.poore || 0) * H) * .12; varv(m.all.material, q.tuhk > 0 ? 2 : q.k[q.side]); varv(m.peal.material, q.tuhk > 0 ? 2 : q.k[1 - q.side]);
      if ((q.suits = (q.suits || 0) - dt) < 0) { const k = q.k[q.side], mu = q.tuhk > 0 || k > 1.1; q.suits = mu ? .12 : .5; const w = pt(2 + (i - 1) * .2, -1); G.puff(V(w.x, saiad3.g.position.y + .08, w.z), 1, mu ? 0x2a2420 : 0xe8e8e8, { sp: .08, up: .5, g: -.2, s: mu ? .05 : .025, life: .9, grow: 2 }); } });
  }
  function grill() {
    const v = () => (o().vead ||= {}).grill || 0, S = [0, 1, 2].map(i => ({ side: 0, k: [.35 - i * .17, 0] })); let s = .15, luk = 0, t = 0;
    const sc = hoia(1.22, -.75, H / 2, undefined, (m, tt) => { m.armR.rotation.set(-1.15 + (luk > 0 ? sin(tt * 30) * .5 : sin(tt * 3) * .08), 0, .1); m.armL.rotation.set(-.4, 0, -.15); m.head.rotation.x = .3; if (s > .7) m.head.rotation.y = sin(tt * 11) * .3; }, [2.45, 2.25, .25], [1.98, 1.0, -1], [2, .4]);
    const vaade = sc.vaade; sc.vaade = (cam, dt, t) => { vaade(cam, dt, t); if (cam.aspect < 1) cam.rotateX(-.1); }; teeSaiad();
    const keera = i => { if (luk > 0) return; const q = S[i]; q.side = 1 - q.side; q.poore = 1; G.fx('pick'); };
    const loo = () => { if (luk > 0) return; s = max(0, s - .5); luk = .25; G.fx('slap'); if (Math.random() < .5) G.say(P, pick(['SAIN, pereisa', 'lõin iseennast', 'minu veri tagasi', 'üks vähem, neli miljonit veel', 'see oli mu silm']), 1.3); };
    parv(.2); alusta('grill', { nimi: 'grill', joon: 1, saiad: S, get s() { return s; }, tick(dt) {
      t += dt; luk -= dt; s += dt * (.085 - min(.04, v() * .015)); parv(min(1, s));
      if (s >= 1) { (o().vead ||= {}).grill = v() + 1; s = .25; luk = 1.6; G.fx('ow'); G.varu.elu?.viga(3, 'sääsed'); G.toast('SÄÄSED VÕITSID VOORU', 'bad'); G.say(P, pick(['AI AI AI PERSE', 'mul on rohkem kuppe kui nahka', 'nad söövad mind koos kondiga']), 2.4); }
      for (const q of S) { q.k[q.side] += dt * .15; if (q.k[q.side] > 1.45) { G.fx('pour'); G.say(G.ALL.vargas && G.who != 'vargas' ? G.ALL.vargas : P, pick(['see saia on nüüd süsi', 'jorr, sa tapsid saia', 'mobokas, keera siis']), 2.2); q.k = [0, 0]; q.side = 0; q.tuhk = 1.2; } else if (q.k[0] > .7 && q.k[1] > .7) { o().saiu = (o().saiu || 0) + 1; q.k = [0, 0]; q.side = 0; G.fx('gulp'); G.add(8, 'saia valmis, sääsk küljes'); if (o().saiu >= 5) { lahti(); G.say(P, 'viis saia. kes veel nurub, saab kirvega', 2.6); G.save(); return; } } }
      joonistaSaiad(S, dt);
      const g = leht(`saiad ${o().saiu || 0}/5`);
      S.forEach((q, i) => { const y = 36 + i * 30, col = k => k < .7 ? '#e3a596' : k < 1.15 ? '#c9772e' : '#4a2a17'; kiri(g, String(i + 1), 18, y + 19, 18); for (const side of [0, 1]) { const x = 36 + side * 158; riba(g, x, y, 150, 24, '#4a3a2c'); riba(g, x, y, 150 * min(1, q.k[side] / 1.45), 24, col(q.k[side])); riba(g, x + 150 * .7 / 1.45, y, 2, 24, '#b8ff9a'); if (side == q.side) kiri(g, q.k[side] > .7 ? 'KEERA' : 'küpseb', x + 75, y + 18, 15, q.k[side] > .7 ? '#b8ff9a' : '#fff6df'); } });
      kiri(g, 'sääsed', 40, 148, 15, '#c9b9a5'); riba(g, 80, 134, 262, 18, '#4a3a2c'); riba(g, 80, 134, 262 * min(1, s), 18, s > .7 ? '#c2413a' : '#8a9aa8');
    }, nupud: () => [['Keera 1', () => keera(0)], ['Keera 2', () => keera(1)], ['Keera 3', () => keera(2)], ['Löö sääske', loo], ['Jäta grill', lahti]] });
  }

  // ---------- 3. sauna: who stays longest. water on hot stones drives the others out, on wet ones it only steams the thrower; the steam comes down a moment later, head between the knees then
  const LAVA = [[-3.6, -8.62, 0], [-4.62, -7.7, H / 2], [-4.62, -6.8, H / 2], [-4.62, -5.9, H / 2]];
  const istub = i => (m, t) => { G.sit(m, t, 0); m.head.rotation.x = .35 + sin(t + i) * .1; };
  function saun() {
    delete o().nouded; const v = () => (o().vead ||= {}).saun || 0, K = muud().map((id, i) => ({ id, k: 0, r: [.022, .03, .018, .036][i], sees: 1 })); let mina = 0, leil = 0, pea = 0, t = 0, kt = 3, keris = .5, tulek = 0, voim = 0;
    const E = { habe: 'ma ei lahku. ma lähen ainult välja', kerb: 'mu kondid keevad. ma lähen', euro: 'see pole eelarves', vargas: 'jorr, mu saia küpseb ära', boge: 'arstina ütlen: pohh, ma lähen' };
    muud().forEach((id, i) => sea(id, LAVA[i][0], LAVA[i][1], LAVA[i][2], 'saun', istub(i), y0() + F + .43)); greg(1);
    hoia(-4.55, -8.6, 0, y0() + F + .43, (m, tt) => { G.sit(m, tt, 0); if (pea > 0) { m.torso.rotation.x = .9; m.head.rotation.x = .6; } else m.head.rotation.x = mina > .7 ? sin(tt * 9) * .12 - .3 : 0; }, [-2.3, 2.2, -3.4], [-4.1, 1.75, -7.6], [-3.6, -6], 'saun');
    const aur = (x, z, n) => { const q = pt(x, z, 'saun'); G.puff(V(q.x, q.y + 1.2, q.z), n, 0xf2f2ee, { sp: 1, up: 1.1, g: -.3, s: .15, life: 2, grow: 2 }); };
    const viska = () => { if (leil > 0) return; leil = 1; G.fx('pour'); if (keris < .75) { keris = 0; mina += .08; aur(-2.55, -8.3, 6); G.say(P, pick(['susiseb ainult mulle näkku', 'kivid on märjad nagu mina', 'see polnud leil, see oli sülg']), 1.6); return; } voim = keris; keris = 0; tulek = 1.6; for (const f of K) if (f.sees) f.k += .2 * voim; aur(-2.55, -8.3, 26); G.say(P, pick(['HEA LEIL', 'mis te virisete', 'see oli õlu. eksisin']), 1.4); };
    const kummardu = () => { if (pea > -.8) return; pea = 1.3; G.fx('swing'); };
    alusta('saun', { nimi: 'saun', joon: 1, K, get mina() { return mina; }, get leil() { return leil; }, get pea() { return pea; }, get keris() { return keris; }, get tulek() { return tulek; }, tick(dt) {
      t += dt; leil -= dt; pea -= dt; mina += dt * (.022 - min(3, v()) * .0012); keris = min(1, keris + dt * .17);
      if (tulek > 0 && (tulek -= dt) <= 0) { tulek = 0; aur(-4.5, -8.3, 14); if (pea > 0) { mina += .02; G.say(P, pick(['läks üle pea', 'põlved lõhnavad huvitavalt']), 1.4); } else { mina += .15 * voim; G.fx('ow'); G.say(P, pick(['KÕRVAD PÕLEVAD', 'AI mu nina sulab', 'ma maitsen oma aju']), 1.6); } }
      for (const f of K) if (f.sees) { f.k += dt * f.r; if (f.k >= 1) { if (K.every(q => q.sees)) { o().nouded = f.id; G.toast(`${NIMI[f.id]} läks esimesena. nõud on tema`); } f.sees = 0; G.say(G.ALL[f.id], E[f.id], 2.6); G.fx('hit'); G.hiljem(1.4, () => { if (mang?.K === K) sea(f.id, -3.5 + K.indexOf(f) * .8, -1.5, 0, null, seisab(K.indexOf(f))); }); } }
      if ((kt -= dt) < 0) { kt = rnd(3.5, 5); const l = K.filter(f => f.sees); if (l.length) G.say(G.ALL[pick(l).id], pick(['kes viskas', 'ma ei tunne oma nägu', 'munad on keedetud', 'see on jumala jahe', 'ära vaata mind nii märjalt', 'õlut on v']), 2); }
      if (mina >= 1 && v() >= 3) { o().saun = 1; lahti(); G.add(20, 'minestasid lavale. keegi ei saanud sind välja, seega võitsid'); G.save(); return; }
      if (mina >= 1) { if (K.every(f => f.sees)) { o().noudmina = 1; G.toast('esimene väljas peseb nõud. see oled sina'); } (o().vead ||= {}).saun = v() + 1; lahti(); G.toast('SA JOOKSID ESIMESENA VÄLJA', 'bad'); G.say(P, 'ma käisin lihtsalt õhku kontrollimas', 3); hoov(); G.save(); return; }
      if (K.every(f => !f.sees)) { o().saun = 1; lahti(); G.add(60, 'jäid lavale viimaseks. au ja keedetud aju'); G.say(P, 'VÕITSIN. kus ma olen', 3); if (G.S) G.S.drunk = max(0, G.S.drunk - 10); G.save(); return; }
      const g = leht('kes jääb viimaseks');
      [...K.map(f => [NIMI[f.id], f.sees ? f.k : -1]), ['SINA', mina]].forEach(([n, k], i) => { const y = 31 + i * 22; kiri(g, n, 44, y + 15, 15, i == 4 ? '#ffd23f' : '#fff6df'); riba(g, 86, y, 260, 18, '#4a3a2c'); if (k < 0) kiri(g, 'põgenes', 216, y + 14, 14, '#8a9aa8'); else riba(g, 86, y, 260 * min(1, k), 18, k > .75 ? '#c2413a' : '#e09a24'); });
      riba(g, 86, 144, 260, 20, '#4a3a2c'); riba(g, 86, 144, 260 * keris, 20, keris < .75 ? '#5a6a78' : '#ff6a2a'); riba(g, 86 + 260 * .75, 144, 2, 20, '#b8ff9a'); kiri(g, 'keris', 44, 160, 15, '#c9b9a5'); kiri(g, tulek > 0 ? 'AUR TULEB, PEA ALLA' : keris < .75 ? 'kivid on märjad, oota' : 'KUUM, VISKA', 216, 159, 14, tulek > 0 ? '#b8ff9a' : '#fff6df');
    }, nupud: () => [['Viska leili', viska, leil > 0], ['Pea põlvede vahele', kummardu, pea > -.8], ['Roni alla', () => { lahti(); hoov(); }]] });
  }

  // ---------- 4. off the jetty, naked. a run, a jump, a shape in the air, then the others after him
  const SILD = [[-1.35, 47.4, .4], [1.35, 47.4, -.4], [-1.35, 46.2, .3], [1.35, 46.2, -.3]];
  let lend = null;
  const riided = () => { if (G.S.alasti) G.alasti(false); for (const id of muud()) G.alasti(false, G.ALL[id]); };
  const prits = (x, z, n) => { const q = pt(x, z, null, 0); G.fx('splash'); G.puff(V(q.x, .2, q.z), n, 0xdff2fa, { sp: 2.4, up: 4.2, g: 9, s: .11, life: 1 }); };
  const ohus = (kuju, m, k) => { if (kuju == 'Tee pomm') { m.torso.rotation.x = .7; for (const l of [m.legL, m.legR]) { l.rotation.x = -2; l.userData.k.rotation.x = 2.1; } for (const a of [m.armL, m.armR]) a.rotation.x = -1.2; m.body.position.y = .1; } else if (kuju == 'Lenda kõhuli') { m.body.rotation.x = min(1.5, k * 2.2); m.body.position.set(0, .5, -.6 * min(1, k * 2)); m.armL.rotation.set(-2.9, 0, .5); m.armR.rotation.set(-2.9, 0, -.5); m.legL.rotation.z = .25; m.legR.rotation.z = -.25; } else if (kuju == 'Tee pääsukest') { m.body.rotation.x = k * 2.6; m.armL.rotation.set(0, 0, 1.6); m.armR.rotation.set(0, 0, -1.6); } else { m.armL.rotation.set(-2.6 + sin(k * 30) * .4, 0, -.4); m.armR.rotation.set(-2.6 - sin(k * 30) * .4, 0, .4); m.legL.rotation.x = sin(k * 25) * .9; m.legR.rotation.x = -sin(k * 25) * .9; } };
  const KOHT5 = (z, k) => { const q = pt(0, z + k * 5, null, 0); q.y = DY + sin(min(1, k) * H) * 1.9 - max(0, k - .6) * 3.2; return q; };
  function hype() {
    greg(1); G.alasti(true); for (const id of muud()) G.alasti(true, G.ALL[id]); rivi(SILD.map(([x, z, a]) => [x, z, a, null, DY]));
    lend = { k: -1, kuju: null, t: 0, s: 0 };
    const sc = hoia(0, 48.6, 0, DY, (m, t) => { const l = lend; if (!l || l.k < 0) { m.armL.rotation.set(-.6, 0, .25); m.armR.rotation.set(-.6, 0, -.25); return; } if (l.k < 1) ohus(l.kuju, m, l.k); else { m.armL.rotation.set(-2.8 + sin(t * 4) * .3, 0, -.3); m.armR.rotation.set(-2.8 - sin(t * 4) * .3, 0, .3); } }, [6.6, 2.5 - y0(), 53.8], [0, 1 - y0(), 50.8], [0, 47.8]);
    { const lai = sc.vaade, C = pt(2.6, 61, null, 0), L = pt(0, 50.5, null, 0), pysti = M.vaade([C.x, 3.4, C.z], [L.x, .9, L.z], [70, 50]); sc.vaade = (cam, dt, t) => (cam.aspect < 1 ? pysti : lai)(cam, dt, t); }
    const vali = l => { if (lend && !lend.kuju) lend.kuju = l; };
    alusta('hype', { nimi: 'hype', get faas() { return !lend || lend.k < 0 ? 'jooks' : lend.k < 1 ? 'ohus' : 'vees'; }, tick(dt) {
      const l = lend; if (!l) return; l.t += dt;
      if (l.k < 0) return;
      if (l.k < 1) { l.k = min(1, l.k + dt * (l.kuju ? .7 : .28)); const q = KOHT5(48.6, l.k); sc.x = q.x; sc.y = q.y; sc.z = q.z; if (l.k >= 1) { prits(0, 53.6, l.kuju == 'Lenda kõhuli' ? 90 : l.kuju == 'Tee pomm' ? 70 : 45); if (l.kuju == 'Lenda kõhuli') { G.fx('slap'); G.varu.elu?.viga(6, 'kõhuli vette'); G.say(P, 'MU KÕHT. mu kõht on nüüd lame ja punane', 3); } else G.say(P, pick(['KÜLM KÜLM KÜLM', 'munad läksid sisse tagasi', 'kusin merre. kohe soojem', 'ma näen silku']), 2.8); G.add(15, l.kuju == 'Lenda kõhuli' ? 'kõhuli. Läti kuulis' : l.kuju == 'Tee pomm' ? 'pomm, kalad kirjutavad avaldust' : 'pääsuke, mis kukkus nagu kapp'); l.s = 0; } return; }
      l.s += dt; sc.y = -.75 + sin(l.s * 2.4) * .08;
      muud().forEach((id, i) => { const u = l.s - .5 - i * 1.1; if (u <= 0) return; const k = min(1, u / 1.3), x = SILD[i][0] * (1 - min(1, k * 1.5)) + (i - 1.5) * 1.1 * k, z = 47.4 + k * (7 + i % 2 * 1.5); const q = pt(x, z, null, 0); kus[id] = { x: q.x, z: q.z, a: A, room: null, y: k < 1 ? DY + sin(k * H) * 1.7 - k * 1.3 : -.95 + sin(l.s * 2 + i) * .07, pose: (m, t) => { if (k < 1) ohus(['Tee pomm', 'Lenda kõhuli', null, 'Tee pääsukest'][i], m, k); else { m.armL.rotation.set(-2.6 + sin(t * 3 + i) * .4, 0, -.4); } } }; if (u - dt <= 0) G.say(G.ALL[id], ['MA OLEN DELFIIN', 'ärge vaadake mu taha', 'ma ei oska ujuda, meenus just', 'KAHEKSAKÜMMEND KILO PAUKU'][i], 1.8); if (k >= 1 && u - dt < 1.3) prits(x, z, 40); });
    }, nupud: () => !lend ? [] : lend.k < 0 ? [['Võta hoog ja hüppa', () => { lend.k = 0; G.fx('swing'); G.say(P, pick(['BOMBIIII', 'vaadake, ma lendan', 'telefon jäi püksi, püksid jäid kaldale']), 1.8); }], ['Pane riidesse', () => { lahti(); lend = null; riided(); }]] : lend.k < 1 ? (lend.kuju ? [] : ['Tee pomm', 'Lenda kõhuli', 'Tee pääsukest'].map(l => [l, () => vali(l)])) : lend.s > 3.5 ? [['Roni sillale', () => { lahti(); lend = null; riided(); o().hupe = 1; const v = muud()[3]; G.eur += 20; G.toast(`${NIMI[v]} oli viimane ja maksab: +20 €`, 'huge'); G.say(G.ALL[v], 'rahakott oli püksis, püksid on vees. võta märjad', 3); rivi(SILD.map(([x, z, a]) => [x, z, a, null, DY])); G.save(); }]] : [] });
  }

  // ---------- 5. the neighbour from the blue hut, in bunny slippers. she throws them; one dodges with the stick
  let valve = null, suss = null, sussid = [], vise = null;
  const sussMesh = () => { const g = new T.Group(), r = G.mat(0xf08ab0); G.mesh(new T.SphereGeometry(.11, 9, 6), r, 0, 0, 0, g).scale.set(.85, .6, 1.5); G.mesh(new T.SphereGeometry(.07, 8, 5), r, 0, .06, .12, g); for (const s of [-1, 1]) G.mesh(new T.SphereGeometry(.026, 6, 4), r, s * .04, .14, .09, g).scale.set(.8, 3, .8); for (const s of [-1, 1]) G.mesh(new T.SphereGeometry(.014, 5, 4), G.mat(0x1c1512), s * .03, .08, .17, g); return g; };
  const teeValve = () => { if (valve) return; const q = pt(0, 15, null); valve = M.inimene({ x: q.x, z: q.z, y: q.y, a: A, nimi: 'proua Valve', look: { top: 0x7a5aa0, pants: 0xd8c8d8, hair: 0xb04a2a, age: 68, female: 1 } }); suss = [-.11, .11].map(x => { const s = sussMesh(); s.position.set(x, .06, .08); valve.g.add(s); return s; }); vise = null; };
  const valveAra = () => { if (valve) M.rahvasAra(valve); valve = null; for (const s of sussid) s.removeFromParent(); sussid = []; vise?.m?.removeFromParent(); vise = null; };
  const KARJED = ['PALJAS. minu akna all', 'see oli parem suss, vasak on kurjem', 'ma olen kuulitõuget harrastanud', 'MINU MEHELE VISKASIN KA. vaata kus ta nüüd on. Soomes'];
  let jutus = 0;
  function susid(dt) {
    teeValve(); const n = o().viskeid || 0, d = hypot(P.p.x - valve.p.x, P.p.z - valve.p.z);
    if (n >= 4 || tuba() || P.car) return;
    if (d > 7.5 && !vise) { const k = min(1, dt * (d > 25 ? 7 : 3) / d); valve.p.x += (P.p.x - valve.p.x) * k; valve.p.z += (P.p.z - valve.p.z) * k; valve.p.y = maapind(valve.p.x, valve.p.z, P.p.y + 1); return; }
    if (M.raagib || P.sc) return;
    if (!jutus) { jutus = 1; G.cv.yaw = atan2(valve.p.x - P.p.x, valve.p.z - P.p.z); G.cv.free = 1; if (!n) { M.jutt([() => G.say(valve, 'mida te siin PALJALT karjute', 2.4), 2.5, ['P', pick(['me ujusime', 'see oli teaduslik', 'me ei karju, me külmetame'])], () => G.say(valve, 'ma magasin. esimest korda 2009. aastast', 2.6), 2.7]); return; } }
    if (!vise) { vise = { t: 0, f: 0 }; G.say(valve, 'OOTA. ma võtan hoogu', 1.2); G.fx('swing'); return; }
    vise.t += dt;
    if (!vise.f) { valve.g.rotation.z = sin(vise.t * 3) * .25; if (vise.t > 1.3) { const m = sussMesh(); m.scale.setScalar(1.7); G.scene.add(m); if (n < 2) suss[n].visible = false; vise = { t: 0, f: 1, m, a: V(valve.p.x, valve.p.y + 1.5, valve.p.z), b: V(P.p.x + P.v.x * .25, P.p.y + .9, P.p.z + P.v.z * .25) }; G.fx('boing'); } return; }
    valve.g.rotation.z = 0; const k = min(1, vise.t / .9); vise.m.position.lerpVectors(vise.a, vise.b, k); vise.m.position.y += sin(k * H) * 1.1; vise.m.rotation.x += dt * 12;
    if (k >= 1) { const sain = hypot(P.p.x - vise.b.x, P.p.z - vise.b.z) < .8; vise.m.position.y = maapind(vise.m.position.x, vise.m.position.z, P.p.y + .6) + .08; vise.m.rotation.set(0, rnd(0, 6), 0); sussid.push(vise.m); vise = null; o().viskeid = n + 1; if (sain) { o().pihta = (o().pihta || 0) + 1; G.fx('slap'); G.fx('ow'); P.komist = .7; G.say(P, pick(['SUSS NÄKKU', 'ta sihib nagu jumal', 'ma maitsesin ta jalga']), 2.2); } else G.say(P, pick(['MÖÖDA', 'vana, sa oled roostes', 'jänes lendas üle']), 2); G.say(valve, KARJED[n], 2.8); G.save(); if (n + 1 >= 4) { const p = o().pihta || 0; G.add(40 - p * 8, p ? `said sussiga ${p} korda. nägu on roosa` : 'neli sussi mööda. sa oled vesi'); } }
  }

  // ---------- 6. everybody sleeps in a stupid place. drag him by the feet, he is all limbs
  const KOHAD = [[8, 2.5, 'võrkkiiges'], [10, -5.2, 'kemmergu ees'], [0, 23, 'keset silda'], [-5, 18.4, 'nägu liivalossis']];
  const VOODID = [[-11.4, -7.8], [-9.8, -7.8], [-8.2, -7.8], [-6.6, -7.8], [-11.4, -4.5]];
  const NORIN = { habe: ['shott... või mitte midagi', 'Virsik, ära söö seda', 'ma resettisin ruuteri'], boge: ['retsept on valmis', 'pulssi pole. see on hea', 'ma olen valves'], vargas: ['jorr, kus mu saia on', 'mobokas... mobokas', 'Volvo ei maga kunagi'], euro: ['käibemaks', 'rup on puhkusel', 'see läheb kuludesse'], kerb: ['see sein pole kandev', 'ma ei maga, ma projekteerin', 'mu selg on joonestuslaud'] };
  let lohi = 0, jutuT = 2, kinni = 0, tombeid = 0;
  const lebab = (id, i) => (m, t) => { M.lamab(m, t + i); if (i == 1) { m.armL.rotation.set(-1.2, 0, 1.2); m.legR.rotation.z = -.6; } if (i == 3) { m.body.rotation.x = H / 2; m.body.position.set(0, .2, -.85); m.armL.rotation.set(-2.9, 0, .4); } };
  const veab = id => (m, t) => { M.lamab(m, t); const k = lohi * 4.2, s = sin(k), c = sin(k * .7 + 1); m.body.position.y = .2 + abs(sin(k * 1.3)) * .05; m.head.rotation.set(abs(s) * .5, 0, c * .55); m.armL.rotation.set(-2.85 + s * .3, 0, .55 + c * .4); m.armR.rotation.set(-2.85 - c * .3, 0, -.55 + s * .4); m.armL.userData.k.rotation.x = -.3 - abs(c) * .6; m.armR.userData.k.rotation.x = -.3 - abs(s) * .6; m.legL.rotation.set(-.55, 0, .12 + s * .06); m.legR.rotation.set(-.55, 0, -.12 + c * .06); m.legL.userData.k.rotation.x = m.legR.userData.k.rotation.x = .1; if (kinni) { m.armL.rotation.set(-3.1, 0, .15); m.armR.rotation.set(-3.1, 0, -.15); m.head.rotation.set(.3, sin(t * 16) * .2, 0); } };
  const roomab = (m, t) => { const s = sin(t * 3); m.body.rotation.x = H / 2; m.body.position.set(0, .24 + abs(s) * .05, -.85); m.head.rotation.set(-1.1, s * .2, 0); m.armL.rotation.set(-2.6 + s * .7, 0, .2); m.armR.rotation.set(-2.6 - s * .7, 0, -.2); m.legL.rotation.set(-.2 - s * .4, 0, .2); m.legL.userData.k.rotation.x = .7 + s * .5; m.legR.rotation.set(-.2 + s * .4, 0, -.2); m.legR.userData.k.rotation.x = .7 - s * .5; };
  const soob = (m, t) => { G.sit(m, t, 0); m.body.position.y = -.5; m.armR.rotation.set(-2 + sin(t * 6) * .25, 0, .3); m.head.rotation.x = -.15 + sin(t * 6) * .12; };
  const olek = id => (o().t ||= {})[id] ||= 'maas';
  const koht = (id, i) => (o().k ||= {})[id] ||= (() => { const [X, Z] = P2(KOHAD[i][0], KOHAD[i][1]); return [X, Z, null]; })();
  const keha = id => { const i = muud().indexOf(id), q = koht(id, i); return { x: q[0], z: q[1], room: q[2], i }; };
  // how he gets to bed: by the feet, sleepwalking after a sausage, or rolled like a log. one who crawled back is dragged
  const viis = id => (o().roomas || {})[id] ? 'tiri' : ['tiri', 'uni', 'veere', 'tiri'][muud().indexOf(id)];
  const unes = (m, t) => { m.head.rotation.set(.35, 0, sin(t * 1.3) * .2); m.armL.rotation.set(-1.5 + sin(t * 2) * .08, 0, .1); m.armR.rotation.set(-1.5 - sin(t * 2) * .08, 0, -.1); m.legL.rotation.x = sin(t * 5) * .35; m.legR.rotation.x = -sin(t * 5) * .35; m.torso.rotation.z = sin(t * 2.5) * .09; };
  const veereb = (m, t) => { M.lamab(m, t); m.body.rotation.y = lohi * 3.2; m.body.position.y = .22; m.armL.rotation.set(-.3 - abs(sin(lohi * 3.2)) * .5, 0, .2); m.armR.rotation.set(-.3, 0, -.2); };
  const voodis = () => muud().filter(id => olek(id) == 'voodis').length;
  const vabavoodi = () => VOODID.findIndex((_, i) => !Object.values(o().bed || {}).includes(i));
  const lamama = id => { const i = o().bed[id], [x, z] = VOODID[i]; sea(id, x, z, 0, 'tuba', (m, t) => M.lamab(m, t + i), y0() + F + .5); };
  let drag = null;   // where the body really is while he is pulled
  function haara(id) { if (o().drag) return; const k = keha(id), oli = olek(id); if (oli == 'roomab') (o().t)[id] = 'maas'; o().drag = id; drag = null; lohi = 0; kinni = 0; const v = viis(id); G.fx('pick'); G.say(G.ALL[id], oli == 'roomab' ? 'EI. vorst on seal' : v == 'uni' ? 'vorst... ma tulen' : pick(NORIN[id]), 2.4); G.say(P, v == 'uni' ? 'tule, kutsu. tule' : v == 'veere' ? 'sind ma ei tõsta. sa veered' : pick(['tule, kotike', 'jalad minu kätte', 'sa kaalud nagu su võlad']), 2); G.save(); }
  function lase() { const id = o().drag; if (!id) return; o().drag = null; kinni = 0; P.kiirus = 1; if (drag) o().k[id] = [+drag.x.toFixed(1), +drag.z.toFixed(1), drag.room]; drag = null; G.fx('hit'); G.save(); }
  function voodisse() {
    const id = o().drag; if (!id) return; const [X, Z] = [P.p.x, P.p.z]; let parim = -1, d0 = 9; VOODID.forEach(([x, z], i) => { if (Object.values(o().bed ||= {}).includes(i)) return; const q = pt(x, z, 'tuba'), d = hypot(X - q.x, Z - q.z); if (d < d0) { d0 = d; parim = i; } });
    if (parim < 0 || d0 > 2.3 || viis(id) == 'uni' && (!drag || hypot(P.p.x - drag.x, P.p.z - drag.z) > 3)) return; (o().bed)[id] = parim; o().t[id] = 'voodis'; o().drag = null; drag = null; P.kiirus = 1; lamama(id); G.fx('boing'); G.add(20, pick([`${NIMI[id]} on voodis, saabastega`, `${NIMI[id]} lendas voodisse nagu kott kartuleid`, `${NIMI[id]} magab. vist hingab ka`]));
    const n = voodis(), r = o().rooman ||= 0; if (n >= 2 && r < 1) { const kes = muud().find(q => olek(q) == 'voodis' && q != id) || id; o().rooman = r + 1; (o().roomas ||= {})[kes] = 1; delete o().bed[kes]; o().t[kes] = 'roomab'; const q = pt(-9, -5.9, 'tuba'); o().k[kes] = [q.x, q.z, 'tuba']; G.hiljem(1.2, () => { G.say(G.ALL[kes], pick(['külmkapp kutsub', 'ma roomaks. korraks', 'vorst... ma kuulen vorsti']), 2.6); G.toast(`${NIMI[kes]} roomab külmkapi poole`, 'bad'); }); }
    G.save();
  }
  function kehad(dt, t) {
    for (const id of muud()) {
      const s = olek(id), k = keha(id); if (o().drag == id) continue;
      if (s == 'voodis') { lamama(id); continue; }
      if (s == 'roomab') { const q = pt(-6.15, -6.1, 'tuba'), dx = q.x - k.x, dz = q.z - k.z, d = hypot(dx, dz); if (d > .1) { const v = min(d, dt * .45); o().k[id] = [k.x + dx / d * v, k.z + dz / d * v, 'tuba']; kus[id] = { x: k.x, z: k.z, a: atan2(dx, dz), room: 'tuba', y: y0() + F, pose: roomab }; } else kus[id] = { x: k.x, z: k.z, a: A + H / 2, room: 'tuba', y: y0() + F, pose: soob }; continue; }
      const [lx, lz] = KOHAD[k.i], [X, Z] = P2(lx, lz), algne = hypot(k.x - X, k.z - Z) < .2 && !k.room;
      kus[id] = { x: k.x, z: k.z, a: A + [H / 2, -.3, .5, H][k.i], room: k.room, pose: lebab(id, k.i), y: algne && k.i == 0 ? maapind(X, Z, y0() + .3) + .52 : undefined };
    }
  }
  function veab_tiks(dt) {
    const id = o().drag; if (!id) { drag = null; return; } if (olek(id) == 'voodis') { o().drag = null; return; }
    const room = tuba(); if (room === '?') { lase(); return; }
    const mood = viis(id), taha = mood == 'veere' ? -1 : 1.2, taga = () => ({ x: P.p.x - sin(P.face) * taha, z: P.p.z - cos(P.face) * taha, room, a: P.face });
    const piires = q => { if (!room) return; const [x0, x1] = room == 'tuba' ? [-11.8, -5.2] : [-4.8, -2.2], dx = q.x - O[0], dz = q.z - O[1], [X, Z] = P2(clamp(dx * cos(A) - dz * sin(A), x0, x1), clamp(dx * sin(A) + dz * cos(A), -8.8, -3.3)); q.x = X; q.z = Z; };
    if (!drag || drag.room != room || hypot(P.p.x - drag.x, P.p.z - drag.z) > (mood == 'uni' ? 9 : 4.5)) { drag = taga(); piires(drag); }
    let dx = P.p.x - drag.x, dz = P.p.z - drag.z, d = hypot(dx, dz), a = d > .05 ? atan2(dx, dz) : P.face; const r = G.jaks().raud, liigu = v => { const enne = lohi; lohi += v; if (Math.floor(lohi / 2.2) != Math.floor(enne / 2.2)) { G.fx('hit'); if (!room) { const y = maapind(drag.x, drag.z, P.p.y + .6); G.puff(V(drag.x, y + .1, drag.z), 6, 0xb9ab92, { sp: .6, up: .8, g: 2, s: .07, life: .7, grow: 2 }); } } if ((jutuT -= v) < 0) { jutuT = rnd(4, 7); G.say(G.ALL[id], pick(mood == 'uni' ? ['kas vorst on kaugel', 'ma näen und vorstist', 'ära söö ära'] : mood == 'veere' ? ['maailm keerleb', 'ma olen palk', 'lõpeta karussell'] : [...NORIN[id], 'au. see oli mu pea', 'kas me juba sõidame', 'sa tirid valet jalga']), 2.2); } };
    if (mood == 'tiri' && d > 1.3) { const v = d - 1.3; drag.x += dx / d * v; drag.z += dz / d * v; liigu(v); }
    else if (mood == 'uni' && d > 1.4) { const v = min(d - 1.4, dt * 2.2); drag.x += dx / d * v; drag.z += dz / d * v; liigu(v); }
    else if (mood == 'veere') { const q = { x: P.p.x + sin(P.face) * 1, z: P.p.z + cos(P.face) * 1 }; piires(q); const u = q.x - drag.x, w = q.z - drag.z, e = hypot(u, w); if (e > .03) { const v = min(e, dt * 6); drag.x += u / e * v; drag.z += w / e * v; liigu(v); } drag.a = P.face + H / 2; }
    // half way he gets hold of something and will not let go
    if (mood == 'tiri' && !o().haaras && lohi > 3.5 && !kinni) { o().haaras = 1; kinni = 1; tombeid = 0; G.fx('boing'); G.say(G.ALL[id], room ? 'ma hoian voodijalast. see on minu kodu' : pick(['ma sain mättast kinni', 'see juur on minu sõber', 'MA EI LÄHE']), 2.6); }
    if (kinni && d > 1.9) { P.p.x = drag.x + dx / d * 1.9; P.p.z = drag.z + dz / d * 1.9; P.v.x = P.v.z = 0; }
    const vmax = mood == 'uni' ? 2.4 : 1.5 + r * 1.7; P.kiirus = kinni ? .05 : vmax / (P.jooks ? P.f ? 5.4 : 9.2 : P.f ? 3.4 : 4.6);
    const y = room ? y0() + F : maapind(drag.x, drag.z, P.p.y + .5); kus[id] = { x: drag.x, z: drag.z, a: mood == 'veere' ? drag.a : a, room, y, pose: mood == 'uni' ? unes : mood == 'veere' ? veereb : veab(id) };
    if (!G.cv.free) G.cv.pitch += (.55 - G.cv.pitch) * min(1, dt * 3); const m = G.ALL[G.who]?.m; if (m && !P.sc && mood != 'uni') { m.armL.rotation.set(.75, 0, .12); m.armR.rotation.set(.75, 0, -.12); m.torso.rotation.x = .38 + (kinni ? sin(G.S.t * 14) * .12 : 0); }
    if (mood == 'tiri' && Math.random() < dt * .1 && r < .5) G.say(P, pick(['ma suren enne sind', 'mu selg kirjutab lahkumisavaldust', 'miks sa nii suur oled']), 2);
  }
  function tomba() { if (!kinni) return; G.fx('swing'); if (++tombeid >= 3) { kinni = 0; G.fx('hit'); G.say(P, pick(['lahti. su küüned jäid sinna', 'KÄES']), 2); lohi += .01; } else G.say(P, pick(['HNNNG', 'lase lahti, tropp']), 1); }
  const voodiAsi = () => { if (tuba() != 'tuba' || !o().drag || viis(o().drag) == 'uni' && (!drag || hypot(P.p.x - drag.x, P.p.z - drag.z) > 3)) return false; return VOODID.some(([x, z], i) => !Object.values(o().bed || {}).includes(i) && ligi(x, z, 'tuba', 2.3)); };

  // ---------- 7. one's own bed
  let uinub = 0;
  function magama() {
    const i = vabavoodi(), [x, z] = VOODID[max(0, i)]; uinub = 1; greg(1);
    hoia(x, z, 0, y0() + F + .5, (m, t) => M.lamab(m, t), [-5.6, 2.3, -3.6], [x, .7, z], [x, z + 1.6], 'tuba');
    M.jutt([['P', pick(['kõik magavad. keegi pole surnud. hea õhtu', 'ma ei joo enam kunagi. homseni'])], () => G.say(G.ALL[muud()[0]], 'kas sa vorsti tood v', 2), 2.2, () => { M.pime(1, 'hommik tuleb. kahjuks'); }, 3, () => { G.kell = 9.3; G.varu.magas = 1; o().uni = 1; uinub = 0; greg(0); noudAra(); M.lase(); M.pime(0); G.save(); }]);
  }

  // the dishes of whoever left the sauna first: the player washes his own, a sleeping friend gets them into his bed
  let noud = null;
  const kes = () => o().noudmina ? G.who : o().nouded, noudAra = () => { noud?.removeFromParent(); noud = null; };
  const noudKoht = () => { if (kes() == G.who) return [-9.7, -4.9]; const [x, z] = VOODID[o().bed[kes()]]; return [x, z]; };
  const noudMesh = () => { if (noud) return; const g = noud = new T.Group(); for (let i = 0; i < 4; i++) G.mesh(new T.CylinderGeometry(.17, .14, .035, 12), G.mat(0xf2efe6), rnd(-.02, .02), i * .04, rnd(-.02, .02), g); G.mesh(new T.CylinderGeometry(.19, .17, .1, 12), G.mat(0x3a3d42), .24, .04, .12, g); G.mesh(new T.BoxGeometry(.28, .025, .04), G.mat(0x26282b), .52, .07, .12, g); G.scene.add(g); };
  const noudNaha = () => { noudMesh(); if (kes() == G.who) { const [x, z] = noudKoht(), q = pt(x, z, 'tuba'); noud.position.set(q.x, y0() + F + .76, q.z); noud.rotation.y = 0; } else { noud.position.set(P.p.x + sin(P.face) * .45, P.p.y + .95, P.p.z + cos(P.face) * .45); noud.rotation.y = P.face + H / 2; } };
  function noudeks() {
    const mina = kes() == G.who, [x, z] = noudKoht(), q = pt(x, z + (mina ? 0 : .45), 'tuba'); noudMesh(); noud.position.set(q.x, y0() + F + (mina ? .76 : .62), q.z); noud.rotation.y = 0; o().pestud = 1; G.fx(mina ? 'splash' : 'hit'); G.add(15, mina ? 'pesid nõud. keelega, sest vett pole' : `${NIMI[kes()]} magab nüüd panniga`); G.say(mina ? P : G.ALL[kes()], mina ? 'ma kaotasin ja pann teab seda' : 'mmm... saia', 2.6); G.save();
  }

  // ---------- the steps
  const mopts = l => { if (!M.opts(l)) return false; for (const q of l) if (/^(Jäta grill|Roni alla|Pane riidesse|Pane kirves ära)$/.test(q.label)) q.lopp = 1; return true; };
  const uus = () => { G.varu.rahu = G.varu.vait = G.varu.kellSeis = true; };
  const kell = h => { if (abs(G.kell - h) > .01) G.kell = h; };
  const tiks = (dt, t) => { if (!W.on(...O)) return; y0(); M.tick(dt, t); if (tegu && !M.hoiab) lahti(); if (!tegu && G.S.alasti && !o().valve && o().saun && !o().hupe) riided(); hoop += dt; lendavad(dt); sumin(t); if (kirves) { const lk = G.who == 'kerb' ? G.ALL[lööja()].m : G.ALL[G.who].m, q = V(); lk.g.updateMatrixWorld(true); lk.armR.userData.k.localToWorld(q.set(0, -.33, 0)); kirves.position.copy(q); kirves.rotation.set(hoop < .25 ? .4 + hoop * 7 : hoop < .7 ? 2.1 : .5, A + H, 0, 'YXZ'); } sobrad(); };
  const vaba = () => !tegu && !P.sc && !M.raagib && !P.car;
  const jalas = () => { uus(); riided(); };
  const puudKaes = () => G.S.hand == 'parnu_ohtu_puud';

  return {
    id: 'parnu_ohtu', nimi: 'Esimene õhtu bungalos',
    sammud: [
      { id: 'puud', todo: () => tegu ? (G.who == 'kerb' ? 'tõmba käed ära kui osuti on rohelises' : 'löö kui osuti on rohelises') : !o().puud ? (G.who == 'kerb' ? 'saun tahab puid. mine paku juurde' : 'saun tahab puid. mine lõhu') : 'vii halud sauna ahju',
        mark: () => !o().puud ? mark(4, -6.15, null, 'puupakk') : puudKaes() ? mark(-2.9, -7.3, 'saun', 'ahi') : mark(4, -6.15, null, 'halud'), start() { uus(); kell(16.6); hoov(); }, cont() { uus(); if (!o().puud) hoov(); }, ok: () => !!o().ahi && !M.raagib,
        tick(dt, t) { if (!tegu) { hoov(); if (!o().puud) sea(lööja(), 2.8, -4.6, 2.4, null, seisab(1)); } tiks(dt, t); if (!o().tutvus && !M.raagib && !tegu && W.on(...O)) { M.jutt([['habe', 'nii. puhkus algab. keegi ei puhka enne sauna'], ['vargas', 'kus saia on'], ['kerb', 'ma ei lõhu. mul on arhitekti käed'], ['boge', 'mul on ka käed. need puhkavad'], ['euro', 'bungalo maksis kuuskümmend eurot ja lõhnab nagu vana sokk'], ['habe', 'Virsik ütleb et puid']], () => { o().tutvus = 1; }); } },
        opts(l) { if (mopts(l)) return; soida(l); if (tegu || P.sc || P.car) return; if (!o().puud && ligi(4, -6.15, null, 2.4)) l.unshift(op('kirves', 'Lõhu saunapuid', puud)); if (o().puud && !puudKaes() && ligi(4, -6.15, null, 2.4)) l.unshift(op('halud', 'Võta halud sülle', () => G.take('parnu_ohtu_puud'))); if (o().puud && puudKaes() && ligi(-2.9, -7.3, 'saun', 2)) l.unshift(op('ahju', 'Viska halud ahju', () => { G.setHand(null); o().ahi = 1; G.fx('hit'); G.add(10, 'ahi sai süüa, sina selga valu'); G.save(); })); } },
      { id: 'saiad', todo: () => tegu ? 'keera saia kui all on kuldne. löö sääski' : 'saiad grillile, enne kui Alx sureb', mark: () => mark(2, -.3, null, 'grill'), start() { uus(); G.say(G.ALL.vargas, 'JORR. SAIA. nüüd', 2.6); }, cont() { uus(); }, ok: () => (o().saiu || 0) >= 5 && !tegu,
        tick(dt, t) { rivi([[-.2, -1.6, 1.2], [.6, -2.6, .3], [-.8, .4, 2.1], [4.3, -2.8, -.9]]); tiks(dt, t); },
        opts(l) { if (mopts(l)) return; soida(l); if (vaba() && ligi(2, -.3, null, 2.2)) l.unshift(op('grill', 'Hakka saiu grillima', grill)); } },
      { id: 'saun', todo: () => tegu ? 'leili ainult kuumale kerisele, pea alla kui aur tuleb' : tuba() == 'saun' ? 'roni lavale' : 'sauna. kes viimasena välja saab, on mees', mark: () => mark(-4, -7.6, 'saun', 'lava'), start() { uus(); G.say(G.ALL.habe, 'sauna. kes enne välja läheb, peseb nõud', 3); }, cont() { uus(); }, ok: () => !!o().saun && !tegu,
        tick(dt, t) { if (!tegu) { if (tuba() == 'saun') muud().forEach((id, i) => sea(id, LAVA[i][0], LAVA[i][1], LAVA[i][2], 'saun', istub(i), y0() + F + .43)); else rivi([[-4.4, -1.6, 1], [-2.5, -1.4, -.8], [-5.2, -.2, 2], [-1.8, .2, -2]].map(([x, z, a]) => [x, z, a, null, y0() + F])); } tiks(dt, t); },
        opts(l) { if (mopts(l)) return; soida(l); if (vaba() && tuba() == 'saun') l.unshift(op('lavale', 'Roni ülemisele lavale', saun)); } },
      { id: 'hupe', todo: () => tegu ? (lend?.k >= 1 ? 'vaata teisi. siis roni üles' : 'hüppa ja tee õhus midagi') : 'auran nahaga silla otsa', mark: () => { const dx = P.p.x - O[0], dz = P.p.z - O[1], u = dx * cos(A) - dz * sin(A), v = dx * sin(A) + dz * cos(A); return !tuba() && (abs(u) > 1.9 || v < 18.5 || P.p.y < 0) ? mark(0, 20, null, 'sild', DY) : mark(0, 48.6, null, 'silla ots', DY); }, start() { uus(); G.say(G.ALL.euro, 'viimane merre on see kes maksab', 3); }, cont() { jalas(); }, ok: () => !!o().hupe && !tegu,
        tick(dt, t) { if (!tegu) rivi(SILD.map(([x, z, a]) => [x, z, a, null, DY])); tiks(dt, t); },
        opts(l) { if (mopts(l)) return; soida(l); if (vaba() && ligi(0, 48.6, null, 2.6) && P.p.y > 0) l.unshift(op('koori', 'Koori end paljaks', hype)); } },
      { id: 'valve', todo: () => (o().viskeid || 0) < 4 ? `põikle susside eest: ${o().viskeid || 0}/4` : 'lepi proua Valvega ära', mark: () => { if (M.raagib) return null; if (tuba()) return mark(0, 15, null, 'proua Valve'); return valve ? [valve.p.x, valve.p.y + 2.2, valve.p.z, 'proua Valve', 2] : mark(0, 15, null, 'proua Valve'); }, start() { uus(); jutus = 0; }, cont() { jalas(); jutus = 0; }, ok: () => !!o().valve && !M.raagib,
        tick(dt, t) { if (!o().valve) rivi([[-2.4, 8, .3], [2.6, 7, -.4], [-3.4, 11, .7], [3, 10.5, -.7]]); tiks(dt, t); if (W.on(...O)) susid(dt); },
        opts(l) { if (mopts(l)) return; soida(l); if (!vaba() || !valve || o().valve || hypot(P.p.x - valve.p.x, P.p.z - valve.p.z) >= 3.2) return; if ((o().viskeid || 0) < 4) return void l.push(op('rahu', 'Karju "proua, rahu"', () => G.say(valve, pick(['rahu tuleb pärast sussi', 'ära karju. sihi on raske võtta', 'proua magas. nüüd proua viskab']), 2.4))); l.unshift(op('lepi', 'Paku talle saia', () => { M.jutt([['P', 'proua. saia. südamest'], () => G.say(valve, 'see on põhjast kõrbenud', 2.2), 2.3, () => G.say(valve, '...anna kaks', 1.8), 2, ['vargas', 'MINU SAIA'], () => G.say(valve, 'sussid jätke omale. need pole 2009. aastast pesu näinud', 3), 3.1], () => { o().valve = 1; G.add(20, 'rahu sõlmitud, hind kaks saia'); G.save(); }); })); } },
      { id: 'tassimine', todo: () => { if (o().drag) return kinni ? 'ta hoiab millestki kinni. tõmba lahti' : { tiri: 'tiri ta jalgupidi voodisse', uni: 'ta kõnnib unes vorsti järel. vii voodisse', veere: 'veereta ta voodisse' }[viis(o().drag)]; const r = muud().find(id => olek(id) == 'roomab'); if (r) return `${NIMI[r]} põgeneb külmkappi. too tagasi`; const id = muud().find(id => olek(id) != 'voodis'); return id ? `tassi kõik voodisse ${voodis()}/4: ${NIMI[id]} magab ${KOHAD[muud().indexOf(id)][2]}` : 'kõik voodis'; },
        mark: () => { if (o().drag) { const i = vabavoodi(); return mark(VOODID[i][0], VOODID[i][1] + 1.2, 'tuba', 'voodi'); } const id = muud().find(id => olek(id) == 'roomab') || muud().find(id => olek(id) != 'voodis'); if (!id) return null; const k = keha(id); if (tuba() == k.room) return [k.x, (k.room ? y0() + F : maapind(k.x, k.z)) + 1.1, k.z, NIMI[id], 2]; const [lx, lz] = [(k.x - O[0]) * cos(A) - (k.z - O[1]) * sin(A), (k.x - O[0]) * sin(A) + (k.z - O[1]) * cos(A)]; return mark(lx, lz, k.room, NIMI[id], k.room ? undefined : maapind(k.x, k.z)); },
        start() { uus(); valveAra(); kell(18.4); drag = null; for (const id of muud()) delete kus[id]; G.toast('kolm tundi hiljem', 'huge'); G.hiljem(1, () => G.say(P, 'kõik on ära kustunud. igaüks oma lolluses', 3)); }, cont() { jalas(); drag = null; }, ok: () => muud().every(id => olek(id) == 'voodis') && !o().drag && !M.raagib,
        skip() { const b = o().bed ||= {}; o().drag = drag = null; P.kiirus = 1; for (const id of muud()) if (olek(id) != 'voodis') { b[id] = vabavoodi(); o().t[id] = 'voodis'; } },
        tick(dt, t) { if (!W.on(...O)) return; y0(); kehad(dt, t); veab_tiks(dt); tiks(dt, t); },
        opts(l) { soida(l); if (P.car || P.sc) return; if (o().drag) { l.unshift(op('lase', viis(o().drag) == 'uni' ? 'Peida vorst ära' : 'Lase ta lahti', lase, { lopp: 1 })); if (kinni) l.unshift(op('tomba', 'Tõmba lahti', tomba)); else if (voodiAsi()) l.unshift(op('voodi', 'Viska voodisse', voodisse)); return; } for (const id of muud()) { if (olek(id) == 'voodis') continue; const k = keha(id); if (k.room == tuba() && hypot(P.p.x - k.x, P.p.z - k.z) < 2.1) { l.unshift(op('haara', { tiri: `Haara ${OMA[id]} jalgadest`, uni: `Näita ${OMA[id]}le vorsti`, veere: `Veereta ${OMA[id]} voodisse` }[viis(id)], () => haara(id))); break; } } } },
      { id: 'magama', todo: () => uinub ? 'uni tuleb' : kes() && !o().pestud ? (kes() == G.who ? 'sa läksid saunast esimesena. pese nõud' : `${NIMI[kes()]} pidi nõud pesema. vii need talle voodisse`) : 'sinu kord. vaba voodi on sul', mark: () => { if (uinub) return null; if (kes() && !o().pestud) { const [x, z] = noudKoht(); return mark(x, z + (kes() == G.who ? 0 : 1), 'tuba', 'nõud'); } const [x, z] = VOODID[max(0, vabavoodi())]; return mark(x, z + 1.2, 'tuba', 'voodi'); }, start() { uus(); uinub = 0; }, cont() { jalas(); uinub = 0; M.pime(0, '', true); }, ok: () => !!o().uni,
        tick(dt, t) { if (!W.on(...O)) return; y0(); muud().forEach(lamama); if (uinub && !M.hoiab) uinub = 0; M.tick(dt, t); sobrad(); if (kes() && !o().pestud) noudNaha(); },
        opts(l) { if (mopts(l)) return; if (uinub) { l.push(op('oota', 'Pigista silmad kinni', () => M.kiirusta(), { sc: 1 })); return; } soida(l); if (!vaba()) return; if (kes() && !o().pestud) { const [x, z] = noudKoht(); if (ligi(x, z, 'tuba', 2.4)) l.unshift(op('noud', kes() == G.who ? 'Pese nõud' : `Anna ${OMA[kes()]}le nõud kaissu`, noudeks)); return; } const [x, z] = VOODID[max(0, vabavoodi())]; if (ligi(x, z, 'tuba', 2.6)) l.unshift(op('magama', 'Heida magama', magama)); } }
    ],
    lopp() { lahti(); M.kinni(); noudAra(); tukidAra(); valveAra(); parv(0); riided(); drag = null; lend = null; uinub = 0; jutus = 0; P.kiirus = 1; G.varu.rahu = G.varu.vait = G.varu.kellSeis = false; if (G.S.hand == 'parnu_ohtu_puud') G.setHand(null); for (const id of VIIS) { delete kus[id]; M.vabaks(G.ALL[id]); } }
  };
});
