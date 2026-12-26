// "Veeriku jõupäev": the whole crew in Veeriku Gym. Squat with the stick, bench with a hand a side, spotting a friend, deadlift by yanking and waiting for Kael to say it, one last try with everybody screaming. Every bar is loaded by hand first.
// S.lugu.o: { alus, laetud: { lift: 1 }, kukk, pink, julg, koristus, kor: { v: [plates put away], k: in his arms }, surm, viim, kerb, paber, vead: { game: fails } }. The games are not saved: the button at the iron starts them again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, V, P, clamp, pick } = G, H = Math.PI, o = () => (G.S.lugu.o ||= {}), sin = Math.sin, cos = Math.cos;
  const VIIS = ['habe', 'kerb', 'euro', 'vargas', 'boge'], NIMI = { habe: 'Torja', kerb: 'Kerb', euro: 'Kak', vargas: 'Alx', boge: 'Boge' }, muud = () => VIIS.filter(q => q != G.who), jaks = (id = G.who) => G.jaks(id).raud, raud = () => jaks();
  const L = () => G.kus?.sees?.id == 'tartu_veeriku' ? G.varu.veeriku : null, KOHT = () => G.W.ules.tartu_veeriku.koht;
  const kael = (x, s = 2.6) => { const k = G.varu.veeriku?.kael; if (k && L()) G.say(k, '(piiksub) ' + x, s); };
  const rida = (l, fn) => M.jutt(l.map(q => q && (q[0] == 'K' ? () => kael(q[1]) : q)).flatMap((q, i) => typeof q == 'function' ? [q, 2.4] : [q]), fn);
  const vead = k => (o().vead ||= {})[k] || 0, viga = k => { (o().vead ||= {})[k] = vead(k) + 1; };
  const op = (id, l, fn, x) => ({ ...M.op(id, l, fn, 0), ...x });

  // ---------- the friends: a row behind the lifter, somebody may be doing something else
  const ROW = [[-2.3, -3.5], [-.7, -3.1], [1, -3.3], [3, -3.6]];
  let mis = null, eri = {}, lava = 0;
  const seisab = i => (m, t) => { const k = t * 1.3 + i * 2; m.head.rotation.y = sin(k * .4) * .4; if (mis == 'karju') { m.armR.rotation.set(-2.6 + sin(t * 9 + i) * .35, 0, -.3); m.armL.rotation.set(-2.4 - sin(t * 8 + i * 3) * .35, 0, .3); m.body.position.y = Math.abs(sin(t * 6 + i)) * .07; m.head.rotation.x = -.3; } else if (i == 1) { m.armL.rotation.set(-.9, 0, -.5); m.armR.rotation.set(-.9, 0, .5); } else if (i == 2 && sin(k) > .5) m.armR.rotation.set(-1.9, 0, .2); };
  function sobrad() {
    const l = L(); if (!l) { if (lava) { lava = 0; for (const id of [...muud(), 'geg']) M.vabaks(G.ALL[id]); } return; } lava = 1;
    const g5 = G.crew.find(g => g.id == 'geg'); if (g5 && !(g5.own?.lm)) { const c = l.tee(-4.9, -2.9, H * .75); g5.lmk = 'geg'; M.laval(g5, { x: c.x, y: c.y, z: c.z, face: c.face, pose: seisab(1) }); }
    muud().forEach((id, i) => { const g = G.ALL[id], e = eri[id], key = e ? e.key : 'rida'; if (g.own?.lm && g.lmk === key) return; const [x, z, a = H, y = 0] = e ? e.k : ROW[i], c = l.tee(x, z, a); g.lmk = key; M.laval(g, { x: c.x, y: c.y + y, z: c.z, face: c.face, pose: e ? e.pose : seisab(i) }); });
  }

  // ---------- bodies: hands and feet put where they hold on (old measures, as in the parts of HC Gym)
  const d = V(), e = V(), u = V(), w = V(), y1 = V(), x1 = V(), Q = new T.Matrix4(), I1 = new T.Matrix4(), I2 = new T.Matrix4(), I3 = new T.Matrix4(), tg = V(), po = V();
  function ik(l, t, a, b, pole, s) { d.copy(t).sub(l.position); const n = clamp(d.length(), .06, a + b - .003); d.normalize(); const A = Math.acos(clamp((a * a + n * n - b * b) / (2 * a * n), -1, 1)), F = H - Math.acos(clamp((a * a + b * b - n * n) / (2 * a * b), -1, 1)); e.copy(pole).addScaledVector(d, -pole.dot(d)).normalize(); u.copy(d).multiplyScalar(cos(A)).addScaledVector(e, sin(A)).normalize(); w.copy(d).addScaledVector(u, -d.dot(u)); if (w.lengthSq() < 1e-6) w.copy(e).negate(); w.normalize().multiplyScalar(s); y1.copy(u).negate(); x1.crossVectors(y1, w); l.quaternion.setFromRotationMatrix(Q.makeBasis(x1, y1, w)); l.userData.k.rotation.set(-F * s, 0, 0); }
  const mk = m => m.suurus || 1, sz = m => m.body.scale.y * mk(m), raam = m => { m.body.updateMatrix(); m.torso.updateMatrix(); I3.makeScale(mk(m), mk(m), mk(m)).multiply(m.body.matrix); I1.copy(I3).invert(); I2.multiplyMatrices(I3, m.torso.matrix).invert(); };
  const kasi = (m, s, x, y, z, px, py, pz) => ik(s > 0 ? m.armL : m.armR, tg.set(x, y, z).applyMatrix4(I2), .3, .33, po.set(px * s, py, pz), 1), jalg = (m, s, x, y, z, px = 0, py = 0, pz = 1) => ik(s > 0 ? m.legL : m.legR, tg.set(x, y, z).applyMatrix4(I1), .41, .42, po.set(px * s, py, pz), -1);
  const puhas = m => { m.body.position.set(0, 0, 0); m.body.rotation.set(0, 0, 0); m.torso.rotation.set(0, 0, 0); m.head.rotation.set(0, 0, 0); };
  const POOS = {
    kukk(m, q, t) { puhas(m); const k = q.d || 0, s = sz(m); m.torso.rotation.x = .12 + .5 * k; m.body.position.set((q.L || 0) * .08, -.46 * k * m.body.scale.y, -.2 * k); m.head.rotation.x = -.35 * k; raam(m); for (const i of [1, -1]) { jalg(m, i, i * .22, .05, .02, .45, 0, 1); ik(i > 0 ? m.armL : m.armR, tg.set(i * .47, 1.38, -.15), .3, .33, po.set(i * .3, -1, -.4), 1); } if (k > .5) m.head.rotation.z = sin(t * 27) * .03; },
    pink(m, q, t) { puhas(m); const s = sz(m), r = -H / 2, y = .58, z = -.25, sh = s * 1.38; m.body.rotation.set(r, 0, 0); m.body.position.set(0, y / mk(m), (z + sh) / mk(m)); m.head.rotation.x = .12; raam(m); const kz = q.kael || 0; for (const k of [1, -1]) { kasi(m, k, k * .43, .84 + .5 * (k > 0 ? q.p : q.v), z + .04 - kz, .8, -.35, -.5); jalg(m, k, k * .27, .05, z + .98, .2, .3, 1); } if (q.paanika) { m.head.rotation.y = sin(t * 13) * .5; m.legL.rotation.x += sin(t * 15) * .3; } },
    surm(m, q, t) { puhas(m); const p = q.p || 0, k = 1 - p, s = sz(m); m.torso.rotation.x = .95 * k; m.body.position.set(0, -.36 * k * m.body.scale.y, -.22 * k); m.head.rotation.x = -.55 * k; raam(m); for (const i of [1, -1]) { jalg(m, i, i * .17, .05, -.02, .18, 0, 1); kasi(m, i, i * .36, .29 + p * (.76 * s - .29), .22 - .1 * p, .3, 0, -1); } if (q.pinge) { m.body.position.x = sin(t * 34) * .012 * q.pinge; m.head.rotation.z = sin(t * 29) * .05 * q.pinge; } },
    laeb(m, q, t) { puhas(m); m.torso.rotation.x = .25; m.armR.rotation.set(-1.1 + sin(t * 5) * .15, 0, .1); m.armL.rotation.set(-1.1 - sin(t * 5) * .15, 0, -.1); },
    julgestab(m, q, t) { puhas(m); const g = q.haarab; m.torso.rotation.x = g ? .5 : .18; m.head.rotation.x = .4; for (const [a, i] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(g ? -1.25 : -.55, 0, i * .12); a.userData.k.rotation.x = g ? -.1 : -.9; } }
  };

  // ---------- the bars: rusty, two kinds of plate. punane is worth three greens, so the two sides never differ by more than one red
  const KETAS = [{ r: .225, w: .055, col: 0x93361f, serv: 0x5a2314 }, { r: .16, w: .04, col: 0x506b3e, serv: 0x2f4024 }];
  const baar = new Map(), lend = [] /* plates on their way to the floor */;
  const silinder = (r, l, col, x, g, n = 14) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, l, n).rotateZ(H / 2), G.mat(col)); m.position.x = x; m.castShadow = true; g.add(m); return m; };
  function kang(k, s) { // s: [[red, green] left, [red, green] right]
    const key = JSON.stringify(s); let q = baar.get(k); if (q?.key == key) return q; q?.g.removeFromParent(); const g = new T.Group(); silinder(.018, 1.36, 0xa8a296, 0, g, 8); const kett = [[], []];
    for (const [i, side] of [[0, -1], [1, 1]]) { silinder(.04, .035, 0x8a847a, side * .66, g, 8); silinder(.028, .44, 0x8a847a, side * .89, g, 8); let x = .685; for (const [t, n] of s[i].entries()) for (let j = 0; j < n; j++) { const c = KETAS[t], p = new T.Group(); silinder(c.r, c.w, c.col, 0, p, 18); silinder(c.r * .6, c.w + .006, c.serv, 0, p); silinder(.035, c.w + .014, 0x2a2622, 0, p, 8); p.position.x = side * (x + c.w / 2); x += c.w + .004; g.add(p); kett[i].push(p); } }
    g.rotation.order = 'YXZ'; G.scene.add(g); q = { g, key, kett }; baar.set(k, q); return q;
  }
  const baarAra = () => { for (const a of lend.splice(0)) a.k.removeFromParent(); for (const q of baar.values()) { q.g.removeFromParent(); q.g.traverse(m => m.geometry?.dispose()); } baar.clear(); };
  const RIIUL = { kukk: [-3.7, -6.27, 1.406], pink: [0, -6.995, 1], surm: [3.6, -6.1, .26] }, TYHI = [[0, 0], [0, 0]];
  const KOORMUS = { euro: { kukk: [2, 1], pink: [2, 0], surm: [3, 0], viim: [3, 2] }, habe: { kukk: [2, 0], pink: [1, 2], surm: [2, 2], viim: [3, 1] }, vargas: { kukk: [1, 2], pink: [1, 1], surm: [2, 1], viim: [2, 2] }, boge: { kukk: [1, 1], pink: [1, 0], surm: [2, 0], viim: [2, 1] }, kerb: { kukk: [0, 1], pink: [0, 1], surm: [1, 0], viim: [0, 0] } }, siht = k => (KOORMUS[G.who] || KOORMUS.boge)[k];
  const kohale = (q, x, z, y, tilt = 0) => { const l = L(), c = l.tee(x, z, 0); q.g.position.set(c.x, c.y + y, c.z); q.g.rotation.set(0, c.face, tilt); };
  const v1 = V(), v2 = V();
  function katesse(q, m, min = 0, tilt) { const l = L(); if (!l) return; m.g.updateMatrixWorld(true); m.armL.userData.k.localToWorld(v1.set(0, -.33, 0)); m.armR.userData.k.localToWorld(v2.set(0, -.33, 0)); q.g.position.copy(v1).add(v2).multiplyScalar(.5); const c = l.tee(0, 0, 0); if (min) q.g.position.y = Math.max(c.y + min, q.g.position.y); const dx = v1.x - v2.x, dy = v1.y - v2.y, dz = v1.z - v2.z; q.g.rotation.set(0, c.face, tilt ?? Math.atan2(dy, Math.hypot(dx, dz))); }
  // plates slide off the low end
  function pudeneb(q, pool) { for (const k of q.kett[pool].splice(0)) { q.g.updateMatrixWorld(true); const p = k.getWorldPosition(V()), qq = k.getWorldQuaternion(new T.Quaternion()); G.scene.add(k); k.position.copy(p); k.quaternion.copy(qq); const c = L()?.tee(0, 0, 0); lend.push({ k, vx: (pool ? 1 : -1) * (.5 + Math.random()), vz: Math.random() * .7, vy: 1, t: 0, y: (c?.y || p.y - 1) + .2 }); } q.key = 'katki'; }
  function lendavad(dt) { for (let i = lend.length - 1; i >= 0; i--) { const a = lend[i]; a.t += dt; a.vy -= 7 * dt; const p = a.k.position; if (p.y > a.y) { p.y = Math.max(a.y, p.y + a.vy * dt); p.x += a.vx * dt; p.z += a.vz * dt; } if (a.t > 2.5) { a.k.removeFromParent(); lend.splice(i, 1); } } }

  // ---------- the panel of our own games (360 x 170, the kit makes the canvas)
  const PT = '"PT Sans",Arial,sans-serif', LO = '"Lilita One","Arial Black",sans-serif';
  const leht = pealkiri => { const g = document.getElementById('lmP').getContext('2d'); g.clearRect(0, 0, 360, 170); g.fillStyle = '#241811ee'; g.fillRect(0, 0, 360, 170); kiri(g, pealkiri, 180, 24, 19, '#ffd23f'); return g; }, kiri = (g, t, x, y, s, c = '#fff6df', f = LO) => { g.font = `${s}px ${f}`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(t, x, y, 340); }, riba = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };

  // ---------- a lift: the player is held by the iron, the camera looks at him
  let tegu = null, q0 = null;
  const hoia = (x, z, a, y, pose, cam, vaata, q) => { const l = L(), c = l.tee(x, z, a), out = l.tee(x, z + (z < -7 ? 0 : 1.3), a), C = l.tee(cam[0], cam[2]), W = l.tee(vaata[0], vaata[2]); M.hold({ x: c.x, y: c.y + y, z: c.z, face: c.face, out: [out.x, out.y, out.z, out.face], cam: [c.face + .6, .15, 2.8], vaade: M.vaade([C.x, C.y + cam[1], C.z], [W.x, W.y + vaata[1], W.z], [72, 52]), pose: (m, t) => pose(m, q(), t) }); };
  const lahti = () => { M.lopp(); M.lase(); tegu = null; q0 = null; mis = null; eri = {}; };
  const alusta = (nimi, q) => { tegu = nimi; q0 = q; M.alusta(q); };
  const mina = () => G.ALL[G.who].m;

  // ----- loading: both sides, in turns
  const NIMED = n => [n[0] ? n[0] == 1 ? '1 punane' : n[0] + ' punast' : '', n[1] ? n[1] == 1 ? '1 roheline' : n[1] + ' rohelist' : ''].filter(Boolean).join(' + ') || 'mitte midagi';
  function laadi(k, riiul) {
    const t = siht(k), s = [[0, 0], [0, 0]], [bx, bz, by] = RIIUL[riiul]; let pool = 0, lopetab = 0, kummul = 0, aeg = 0, maha = 0; const kaal = i => s[i][0] * 3 + s[i][1], sama = i => s[i][0] == t[0] && s[i][1] == t[1];
    const pane = tyyp => { if (kummul || lopetab) return; s[pool][tyyp]++; G.fx('hit'); if (s[pool][tyyp] > t[tyyp]) kael(pick(['SEE ON ÜLE. võta maha', 'kust sa lugeda õppisid'])); const d = kaal(0) - kaal(1); if (Math.abs(d) > 3) { kummul = d > 0 ? -1 : 1; G.fx('thunder'); } else if (sama(0) && sama(1)) { lopetab = .9; G.fx('big'); } };
    hoia(bx + (riiul == 'pink' ? 1.55 : 0), riiul == 'kukk' ? -5.35 : riiul == 'pink' ? -6.2 : -5.45, riiul == 'pink' ? -2.2 : H, 0, POOS.laeb, [bx + (bx > 2 ? -2 : 2), 2, -3.7], [bx, by > .5 ? .9 : .35, bz], () => ({}));
    alusta('laadi', { nimi: 'laadi', joon: 1, get s() { return s; }, get pool() { return pool; }, t, get kummul() { return kummul; }, tick(dt) {
      const b = maha ? baar.get(riiul) : kang(riiul, s); if (kummul) aeg += dt * .5; kohale(b, bx, bz, by, kummul * Math.min(.5, aeg)); if (kummul) { if (!maha && aeg > .25) { maha = 1; pudeneb(b, kummul < 0 ? 0 : 1); G.fx('thunder'); G.toast('KANG LÄKS ÜLE', 'bad'); } if (aeg > 1.1) { viga('laadi'); b.g.removeFromParent(); baar.delete(riiul); maha = aeg = 0; if (vead('laadi') >= 3) { (o().laetud ||= {})[k] = 1; lahti(); kael('MA PANEN ISE. te olete ohtlikud inimesed'); return; } kael(pick(['kordamööda. KOR-DA-MÖÖ-DA', 'üks siia, üks sinna. nagu sokid', 'see oli minu varvas. peaaegu'])); s[0] = [0, 0]; s[1] = [0, 0]; pool = 0; kummul = 0; } }
      else if (lopetab && (lopetab -= dt) <= 0) { (o().laetud ||= {})[k] = 1; lahti(); G.add(40, 'mõlemad pooled ühesugused. ime'); kael(pick(['ühesugused. ma nutan', 'nii. nüüd võib surra'])); G.save(); return; }
      const g = leht('vaja kummalegi poole: ' + NIMED(t)); riba(g, 40, 87, 280, 6, '#b9b4a8');
      for (let i = 0; i < 2; i++) { let x = i ? 252 : 108; for (let ty = 0; ty < 2; ty++) for (let j = 0; j < s[i][ty]; j++) { const h = ty ? 50 : 72; riba(g, i ? x : x - 14, 90 - h / 2, 13, h, ty ? '#6d8f52' : '#b84a2c'); x += i ? 16 : -16; } kiri(g, (i == pool ? '▶ ' : '') + (i ? 'PAREM' : 'VASAK') + (sama(i) ? ' ✓' : ''), i ? 270 : 90, 150, i == pool ? 20 : 15, sama(i) ? '#b8ff9a' : i == pool ? '#ffd23f' : '#9a8a78'); }
      if (kummul) kiri(g, 'LÄHEB ÜLE', 180, 55, 28, '#ff8a6a');
    }, nupud: () => [['Pane punane', () => pane(0)], ['Pane roheline', () => pane(1)], ['Teine pool', () => { pool = 1 - pool; G.fx('pick'); }], ['Võta maha', () => { if (kummul || lopetab) return; const ty = s[pool][1] > t[1] || !s[pool][0] ? 1 : 0; if (s[pool][ty]) { s[pool][ty]--; G.fx('pick'); } }], ['Aitab küll', () => { lahti(); }]] });
  }

  // ----- squat: the stick. back = down, forward = up, sideways = keep the bar level
  function kukk() {
    let d = 0, v = 0, bl = 0, all = 0, n = 0, t = 0, paus = 0, kai = 0; const f = Math.random() * 6, tugi = () => vead('kukk') >= 3, q = { d: 0, L: 0 };
    const fail = x => { viga('kukk'); G.fx('hit'); d = 0; bl = 0; v = 0; all = 0; kai = 0; paus = 1.4; kael(x); if (vead('kukk') == 3) G.hiljem(2, () => kael('ma hoian otsast. tasakaal pole sinu asi')); };
    hoia(-3.7, -6.55, 0, 0, POOS.kukk, [-1.5, 1.75, -4.1], [-3.7, .95, -6.6], () => q);
    alusta('kukk', { nimi: 'kukk', joon: 1, get d() { return d; }, get L() { return bl; }, get all() { return all; }, get n() { return n; }, tick(dt) {
      t += dt; const ix = G.inp?.x || 0, iy = G.inp?.y || 0; if (paus > 0) paus -= dt; else {
        if (iy < -.3) d += dt * .75; else if (iy > .3) d -= dt * (.3 + .45 * raud()); else if (d > .3) d += dt * .07 * (1 - raud()); d = Math.max(0, d); if (d > .15) kai = 1;
        if (!tugi()) { v += ((bl * .8 + sin(t * 1.1 + f) * (.25 + M.purju() * .4) + sin(t * 2.7 + f) * .12) * (d > .08 ? 1 : .25) + ix * 2.6) * dt; v *= 1 - dt * 1.6; bl += v * dt; } else bl *= 1 - dt * 3;
        if (d >= .7 && !all) { all = 1; G.fx('pick'); }
        if (Math.abs(bl) >= 1) { pudeneb(baar.get('kukk') || kang('kukk', TYHI), bl > 0 ? 1 : 0); fail('kang veeres ära. uuesti'); } else if (d >= 1) fail('põrandale ei istuta. SEE ON KÜKK');
        else if (kai && d <= .02) { kai = 0; if (all) { all = 0; n++; G.fx('swing'); G.say(P, ['üks', 'KAKS', 'kolm. põlved küsivad kus sa oled', 'neli', 'VIIS. mu jalad on läinud'][n - 1], 1.8); if (n >= 5) { o().kukk = 1; lahti(); G.add(90, 'viis kükki, põlved esitasid avalduse'); G.hiljem(2.2, () => kael('need olid päris kükid. ma peaaegu karjusin')); G.save(); return; } } else kael('see oli pool. poolik ei loe'); }
      }
      q.d = Math.min(1, d); q.L = bl; const b = kang('kukk', [siht('kukk'), siht('kukk')]); katesse(b, mina(), 0, -bl * .28);
      const g = leht(`KÜKK ${n}/5`); riba(g, 26, 36, 36, 122, '#5b4a3a'); riba(g, 26, 36 + 122 * .7, 36, 122 * .25, '#5aa84a'); riba(g, 26, 36 + 122 * .95, 36, 122 * .05, '#c2413a'); riba(g, 18, 34 + 120 * Math.min(1, d), 52, 7, '#ffd23f');
      riba(g, 90, 100, 250, 16, '#5b4a3a'); riba(g, 90, 100, 30, 16, '#c2413a'); riba(g, 310, 100, 30, 16, '#c2413a'); riba(g, 215 + clamp(bl, -1, 1) * 122 - 4, 90, 8, 36, '#ffd23f'); kiri(g, all ? 'TÕUSE ÜLES' : 'LASKU ALLA', 215, 66, 24, all ? '#b8ff9a' : '#fff6df'); kiri(g, G.touch ? (all ? 'vasak ring üles' : 'vasak ring alla') + ', küljele: kang loodi' : 'klahvid: S alla, W üles, A ja D loodi', 215, 150, 13, '#c9b9a5', PT);
    }, nupud: () => [['Pane kang tagasi', () => { if (kai) viga('kukk'); lahti(); }]] });
  }

  // ----- bench: a hand a side. press the one that lags
  function pink() {
    let a = 1, b = 1, n = 0, faas = 'alla', paus = 0; const q = { v: 1, p: 1 }, tugi = () => vead('pink') >= 3;
    const tous = i => { if (faas != 'yles' || paus > 0) return; const s = .13 + .08 * Math.max(.4, raud()); if (i) b = Math.min(1, b + s); else a = Math.min(1, a + s); G.fx('swing'); };
    hoia(0, -6.6, 0, 0, POOS.pink, [2.5, 2, -4.6], [0, .75, -6.85], () => q);
    alusta('pink', { nimi: 'pink', joon: 1, get v() { return a; }, get p() { return b; }, get faas() { return faas; }, get n() { return n; }, tick(dt) {
      if (paus > 0) paus -= dt; else if (faas == 'alla') { a -= dt * .8; b -= dt * .8; if (a <= .05 || b <= .05) { a = b = .05; faas = 'yles'; G.fx('hit'); G.say(P, pick(['SURU', 'oi kurat see on raske', 'kes selle nii täis pani', 'ema']), 1.6); } }
      else { a = Math.max(0, a - dt * .05); b = Math.max(0, b - dt * .075); const t = a - b; const piir = .34 + .1 * raud(); if (Math.abs(t) > piir) { if (tugi()) { if (t > 0) a = b + piir; else b = a + piir; } else { viga('pink'); G.fx('thunder'); pudeneb(baar.get('pink') || kang('pink', TYHI), t > 0 ? 1 : 0); G.toast('VILTU! kettad läksid', 'bad'); kael(pick(['kaks kätt. sul on kaks kätt', 'raadio sai haiget', 'see pool mis maas on, tõsta SEDA'])); a = b = 1; faas = 'alla'; paus = 1.6; if (vead('pink') == 3) G.hiljem(2, () => kael('ma hoian ühe näpuga keskelt. ära räägi kellelegi')); } } else if (a >= .97 && b >= .97) { a = b = 1; n++; G.fx('big'); if (n >= 5) { o().pink = 1; lahti(); G.add(90, 'viis korda rinnalt üles, rind kaebab'); G.hiljem(2, () => kael('mu kael läks kadedusest paksemaks')); G.save(); return; } faas = 'alla'; paus = .9; G.say(P, ['üks', 'KAKS', 'kolm, ema näeks', 'NELI'][n - 1], 1.4); } }
      q.v = a; q.p = b; const k = kang('pink', [siht('pink'), siht('pink')]); katesse(k, mina());
      const g = leht(`PINK ${n}/5`); for (const [i, h] of [[0, a], [1, b]]) { const x = i ? 250 : 50; riba(g, x, 34, 60, 108, '#5b4a3a'); riba(g, x, 34 + 108 * (1 - h), 60, 108 * h, Math.abs(a - b) > .28 ? '#c2413a' : '#5aa84a'); kiri(g, i ? 'PAREM' : 'VASAK', x + 30, 160, 17); } kiri(g, faas == 'alla' ? 'lase rinnale' : 'SURU', 180, 70, 22, '#ffd23f'); kiri(g, faas == 'alla' ? '' : 'vajuta see mis', 180, 100, 14, '#c9b9a5', PT); kiri(g, faas == 'alla' ? '' : 'maha jääb', 180, 118, 14, '#c9b9a5', PT);
    }, nupud: () => [['VASAK', () => tous(0)], ['PAREM', () => tous(1)], ['Pane kang tagasi', () => { if (faas == 'yles') viga('pink'); lahti(); }]] });
  }

  // ----- spotting: somebody else lies down. grab only when the bar really goes for the neck
  const kes = () => G.who == 'kerb' ? 'boge' : 'kerb';
  const NUTT = { kerb: { pett: ['MA SUREN. ei, ei sure', 'see on raske, aga ma olen arhitekt', 'selg tegi klõks, tore klõks'], ok: 'MA AJAN ISE, käed ära', paris: 'khh... see läheb... khhh', kael: 'mu kõri... ma olen nüüd bariton', aitah: 'sa päästsid mu kaela. suitsu tahad v' }, boge: { pett: ['ma jään magama, see on normaalne', 'pulss on korras. vist', 'ma olen arst, see on plaanipärane'], ok: 'MA AJAN ISE, ma ei ole patsient', paris: 'diagnoos... on... kang...', kael: 'kõri on katki. kirjutan endale haiguslehe', aitah: 'elus. ma kirjutan sind testamenti' } };
  function julgesta() {
    const id = kes(), N = NUTT[id], q = { v: 1, p: 1, kael: 0, paanika: 0 }, me = { haarab: 0 }; let faas = 'alla', h = 1, n = 0, t = 0, paris = 2 + (Math.random() * 2 | 0), valmis = 0, paus = 1.5;
    const uus = () => { h = 1; n = 0; faas = 'alla'; q.kael = 0; q.paanika = 0; me.haarab = 0; paus = 1.8; paris = 2 + (Math.random() * 2 | 0); };
    eri[id] = { key: 'lamab', k: [0, -6.6, 0, 0], pose: (m, tt) => POOS.pink(m, q, tt) }; mis = null;
    const haara = () => { if (valmis) return; if (faas == 'paris' && h < .24) { valmis = 2.6; me.haarab = 1; G.fx('big'); G.say(P, pick(['SAIN', 'MUL ON TA', 'kurat kui lähedalt']), 2); } else { viga('julg'); G.fx('hit'); G.say(G.ALL[id], N.ok, 2.4); uus(); kael('julgestaja ei näpi enne aega'); } };
    hoia(0, -7.6, 0, 0, POOS.julgestab, [2.4, 2.25, -5], [0, .85, -7.05], () => me);
    alusta('julg', { nimi: 'julg', joon: 1, get h() { return h; }, get faas() { return faas; }, tick(dt) {
      t += dt; if (valmis) { h = Math.min(1, h + dt); q.kael = Math.max(0, q.kael - dt); if ((valmis -= dt) <= 0) { o().julg = 1; const i = id; lahti(); G.say(G.ALL[i], N.aitah, 3); G.add(120, `${NIMI[i]} elab veel, kael ka`); G.save(); return; } }
      else if (paus > 0) paus -= dt; else if (faas == 'alla') { h -= dt * .7; if (h <= .32) { h = .32; faas = n + 1 >= paris ? 'paris' : n == paris - 2 ? 'pett' : 'yles'; if (faas == 'pett') G.say(G.ALL[id], pick(N.pett), 2.4); if (faas == 'paris') { G.say(G.ALL[id], N.paris, 2.6); G.fx('ow'); } t = 0; } }
      else if (faas == 'yles') { h += dt * .55; if (h >= 1) { h = 1; n++; faas = 'alla'; paus = .7; G.say(G.ALL[id], ['üks', 'kaks', 'kolm'][n - 1] || 'veel üks', 1.2); G.fx('swing'); } }
      else if (faas == 'pett') { h = .34 + sin(t * 9) * .025; if (t > 2.3) faas = 'yles'; }
      else { h -= dt * (vead('julg') >= 2 ? .05 : .11); q.paanika = 1; q.kael = clamp((.3 - h) * 1.4, 0, .25); if (h <= 0) { viga('julg'); G.fx('thunder'); G.say(G.ALL[id], N.kael, 3); G.toast('KANG KAELAL', 'bad'); if (vead('julg') >= 3) { valmis = 2.6; me.haarab = 1; kael('MA VÕTSIN ISE. sa vaatasid lakke'); } else { kael('nüüd uuesti. ta elab, ma vaatasin'); uus(); } } }
      q.v = Math.max(0, h); q.p = Math.max(0, h - (faas == 'paris' ? .07 : 0)); const b = kang('pink', [siht('pink'), siht('pink')]); katesse(b, G.ALL[id].m);
      const g = leht(`julgesta: ${NIMI[id]}`), y = x => 40 + (1 - x) * 110; riba(g, 130, 36, 100, 122, '#5b4a3a'); riba(g, 130, y(.24), 100, 158 - y(.24), '#6a2a22'); riba(g, 130, y(.24), 100, 3, '#ff5a3a'); riba(g, 112, y(Math.max(0, h)) - 4, 136, 8, '#ffd23f'); kiri(g, 'KAEL', 180, 154, 15, '#ffb0a0'); kiri(g, 'haara alles', 62, 76, 14, '#c9b9a5', PT); kiri(g, 'kui kang on', 62, 96, 14, '#c9b9a5', PT); kiri(g, 'punases', 62, 116, 14, '#ff8a6a', PT); kiri(g, `${n} kordust`, 300, 96, 16);
    }, nupud: () => [['HAARA KANG', haara], ['Kõnni ära', () => { lahti(); kael('sa jätsid inimese kangi alla. tule tagasi'); }]] });
  }

  // ----- deadlift: yank it up, then hold till Kael says it
  function surm() {
    let p = 0, faas = 'tomme', t = 0, oota = 0, sona = '', vale = 0, paus = 0, n = 0; const q = { p: 0, pinge: 0 }, tugi = () => vead('surm') >= 3;
    const fail = x => { viga('surm'); G.fx('thunder'); p = 0; faas = 'tomme'; sona = ''; paus = 1.6; kael(x); };
    const kisu = () => { if (paus > 0 || faas == 'maha') return; p = Math.min(1, p + .075 + .05 * raud()); G.fx('pick'); if (Math.random() < .12) G.say(P, pick(['HNNNG', 'ÄÄÄ', 'see ei liigu. liigub', 'seljast käis krõps']), 1.2); };
    const maha = () => { if (faas == 'hoia' && sona == 'MAHA') { faas = 'maha'; t = 0; G.fx('hit'); } else if (faas == 'hoia') fail('ta EI ÖELNUD VEEL. uuesti'); else if (p > .15) fail('poole pealt maha. ei loe'); };
    hoia(3.6, -6.32, 0, .035, POOS.surm, [5.1, 1.8, -4.7], [3.45, .7, -6.3], () => q);
    alusta('surm', { nimi: 'surm', joon: 1, get p() { return p; }, get faas() { return faas; }, get sona() { return sona; }, tick(dt) {
      t += dt; if (paus > 0) paus -= dt; else if (faas == 'tomme') { p = Math.max(0, p - dt * (tugi() ? .03 : .21 - .07 * raud())); if (p >= .98) { faas = 'hoia'; oota = 1.4 + Math.random(); vale = 1 + (Math.random() * 2 | 0); sona = ''; G.say(P, 'ÜLEVAL. ÜTLE JUBA', 2); } }
      else if (faas == 'hoia') { if (!tugi()) p -= dt * (sona == 'MAHA' ? .03 : .085); if ((oota -= dt) <= 0) { if (vale > 0) { vale--; sona = pick(['MA...', 'MA... karon', 'MA... ndariin', 'MAKSA... mu arve', 'MAAsikas']); oota = 1.5 + Math.random(); } else { sona = 'MAHA'; oota = 99; } kael(sona, 1.4); } if (p < .72) fail('käed andsid alla. kang ei oota'); }
      else { p = Math.max(0, p - dt * 1.6); if (p <= 0 && t > .9) { G.fx('thunder'); if (++n >= 3) { o().surm = 1; lahti(); G.add(110, 'kolm tõmmet, naabri tassid kõlisesid'); G.hiljem(1.8, () => kael('puhas. ma kirjutan seinale pliiatsiga')); G.save(); return; } faas = 'tomme'; sona = ''; paus = 1.6; kael(n == 1 ? 'üks. veel kaks, ära istu' : 'kaks. viimane, tee nagu mees'); } }
      q.p = p; q.pinge = faas == 'maha' ? 0 : .3 + p; const b = kang('surm', [siht('surm'), siht('surm')]); katesse(b, mina(), .26, 0);
      const g = leht(`JÕUTÕMME ${n}/3`); riba(g, 26, 36, 36, 122, '#5b4a3a'); riba(g, 26, 36 + 122 * (1 - p), 36, 122 * p, p > .72 ? '#5aa84a' : '#e09a24'); riba(g, 18, 36 + 122 * .28, 52, 3, '#fff6df');
      if (faas == 'hoia') { kiri(g, sona || '...', 214, 96, sona == 'MAHA' ? 46 : 28, sona == 'MAHA' ? '#b8ff9a' : '#fff6df'); kiri(g, 'kisu edasi, pane maha alles MAHA peale', 214, 150, 13, '#c9b9a5', PT); } else { kiri(g, faas == 'maha' ? 'maas!' : 'KISU KISU KISU', 214, 90, 28, '#ffd23f'); kiri(g, faas == 'maha' ? '' : 'taguda, muidu vajub tagasi', 214, 120, 14, '#c9b9a5', PT); }
    }, nupud: () => [['KISU', kisu], ['Pane maha', maha], ['Lase kangist lahti', () => { lahti(); }]] });
  }

  // everybody round the platform, screaming
  const ringi = () => { const l = [[1.7, -6.5, .9], [2.3, -7.8, .5], [5, -7.4, -.8], [4.9, -6, -1.5]]; muud().forEach((id, i) => { eri[id] = { key: 'karje' + i, k: l[i], pose: seisab(i) }; }); };

  // ----- the last try: the pull costs air, the scream brings it back, and the whole room screams with him
  const KARJED = { habe: ['TÕSTA VÕI ÄRA KOJU TULE', 'MA JOON SU MÄLESTUSEKS', 'TÕSTA, MUL PITS OOTAB'], kerb: ['MA EI JULGE VAADATA', 'TÕSTA, MU SUITS PÕLEB', 'SEE ON ARHITEKTUURIVIGA'], euro: ['SEE LÄHEB MINU KULUDESSE', 'PANIN SU PEALE VIIEKA', 'RUP, RUP, RUP'], vargas: ['JORR JORR JORR', 'SAIA SAAD PÄRAST', 'MOBOKAS, TÕSTA'], boge: ['MA OLEN ARST, ÄRA SURE', 'PULSS ON HUVITAV', 'HINGA VÕI ÄRA HINGA'] };
  function viimane() {
    let p = 0, ohk = 1, t = 0, lopp = 0, kt = .2; const q = { p: 0, pinge: 0 }, kerge = G.who == 'kerb', s = [siht('viim'), siht('viim')];
    mis = 'karju'; ringi();
    const tomba = () => { if (lopp) return; if (ohk < .12) { G.say(P, pick(['õhk on otsas', 'khh', 'ma näen tähti']), 1.4); return; } ohk -= kerge ? .06 : .1; p = Math.min(1, p + (kerge ? .09 : .045 + .03 * raud())); G.fx('pick'); }, karju = () => { if (lopp) return; ohk = Math.min(1, ohk + .28); G.fx('big'); G.say(P, pick(['AAAAA', 'RAAAAA', 'EMAAA', 'PRISMAAA', 'KURRRRAT']), 1.2); };
    hoia(3.6, -6.32, 0, .035, POOS.surm, [4.4, 1.9, -3.7], [3.3, .85, -6.6], () => q);
    alusta('viim', { nimi: 'viim', joon: 1, get p() { return p; }, get ohk() { return ohk; }, tick(dt) {
      t += dt; if ((kt -= dt) <= 0) { kt = 2; const id = pick(muud()); if (Math.random() < .2) kael('KARJU. MA EI SAA, SINA KARJU', 1.7); else G.say(G.ALL[id], pick(KARJED[id]), 1.7); }
      if (!lopp) { if (p < 1) p = Math.max(0, p - dt * (ohk < .12 ? .16 : .045)); ohk = Math.max(0, ohk - dt * .04); if (p >= 1) { lopp = 2.6; G.fx('thunder'); G.toast(kerge ? 'KERB TÕSTIS' : 'ÜLEVAL', 'huge'); } }
      else if ((lopp -= dt) <= 0) { o().viim = 1; lahti(); G.add(150, kerge ? 'tühi kang üles, ajalugu tehtud' : 'viimane katse läks sisse'); if (kerge) { o().kerb = 1; rida([['P', 'nägite v. NÄGITE V'], ['K', 'ilma ühegi kettata. ma pole kunagi nii nutnud'], ['habe', 'see läheb seinale']]); } else kael('ma kaotasin hääle. ei, see ongi mu hääl'); G.save(); return; }
      q.p = p; q.pinge = lopp ? .2 : .5 + p; const b = kang('surm', s); katesse(b, mina(), kerge ? .1 : .26, 0);
      const g = leht(kerge ? 'KERBI HETK: tühi kang' : 'VIIMANE KATSE'); riba(g, 26, 50, 308, 30, '#5b4a3a'); riba(g, 26, 50, 308 * p, 30, '#ffd23f'); kiri(g, 'kang', 180, 71, 15, '#241a12', PT); riba(g, 26, 106, 308, 20, '#5b4a3a'); riba(g, 26, 106, 308 * ohk, 20, ohk < .3 ? '#c2413a' : '#5aa0e0'); kiri(g, 'õhk', 180, 121, 14, '#fff6df', PT); kiri(g, 'tõmme võtab õhku, karje annab tagasi', 180, 154, 13, '#c9b9a5', PT);
    }, nupud: () => [['TÕMBA', tomba], ['KARJU', karju], ['Anna alla', () => { lahti(); kael('nii ei lähe. tagasi kangi juurde'); }]] });
  }

  // ----- Kerb's own moment, when he is not the player
  function kerbiHetk() {
    if (tegu) return; tegu = 'kerb'; mis = 'karju'; const q = { p: 0, pinge: 0 }; let p = 0; q0 = { tick(dt) { t += dt; p += dt; q.p = clamp((p - 3) / 2.2, 0, 1); q.pinge = p < 5.4 ? 1 : 0; const b = kang('surm', TYHI); if (G.ALL.kerb.own?.lm) katesse(b, G.ALL.kerb.m, .1, 0); if (p > 5.4 && !q.ok) { q.ok = 1; G.fx('thunder'); G.toast('KERB TEGI SEDA', 'huge'); mis = 'karju'; rida([['kerb', 'ma tõstsin. kõik. ma lähen pensionile'], ['K', 'pisar. mul on üks suur pisar'], ['P', 'see oli tühi kang'], ['kerb', 'MINU tühi kang']], () => { o().kerb = 1; G.add(60, 'Kerb tõstis kangi, tunnistajaid on'); lahti(); G.save(); }); } if (p > 16) { o().kerb = 1; lahti(); } } }; let t = 0;
    ringi(); eri.kerb = { key: 'tostab', k: [3.6, -6.32, 0, .035], pose: (m, tt) => POOS.surm(m, q, tt) };
    rida([['P', 'Kerb. sinu kord. tühi kang'], ['kerb', 'hoidke mu suitsu'], 'boge' != G.who && ['boge', 'ma helistan juba kiirabi']]);
  }

  // ----- rule one: the plates back on the rack, one at a time, in your arms
  const PRAHT = [[-4.2, -2.4], [-.6, -5], [1.2, -2.3], [-2.6, -1.6], [-4.3, -5.2], [3.9, -3.5]], RIIULIL = [4.5, -3.8];
  const KETTALE = ['üks. see oli seal jõuludest', 'kaks. mu süda', 'kolm. sa oled ilus inimene', 'neli. ma pole seda põrandat ammu näinud', 'viis. raadio ka imestab', 'KUUS. ma karjuks, aga see on kõik mis mul on'];
  let kettad = [];
  const kor = () => o().kor ||= { v: [], k: -1 }, kettaAra = () => { for (const m of kettad) m?.removeFromParent(); kettad = []; };
  function prahiTick() {
    const l = L(); if (!l || o().koristus) return kettaAra(); const q = kor();
    PRAHT.forEach(([x, z], i) => { let m = kettad[i]; if (q.v.includes(i)) { m?.removeFromParent(); kettad[i] = null; return; } if (!m) { m = kettad[i] = new T.Group(); silinder(.2, .06, 0x93361f, 0, m, 18); silinder(.12, .066, 0x5a2314, 0, m); silinder(.035, .075, 0x2a2622, 0, m, 8); G.scene.add(m); } if (q.k == i) { m.position.set(P.p.x + sin(P.face) * .4, P.p.y + .95, P.p.z + cos(P.face) * .4); m.rotation.set(0, P.face + H / 2, 0); } else { const c = l.tee(x, z); m.position.set(c.x, c.y + .035, c.z); m.rotation.set(0, 0, H / 2); } });
  }
  const jargmine = () => { const l = L(), q = kor(); let b = -1, bd = 1e9; PRAHT.forEach(([x, z], i) => { if (q.v.includes(i)) return; const c = l.tee(x, z), d = Math.hypot(P.p.x - c.x, P.p.z - c.z); if (d < bd) { bd = d; b = i; } }); return b; };
  const koristus = { id: 'koristus', todo: () => !L() ? 'mine Veeriku Gymi' : kor().k >= 0 ? 'vii ketas paremale seina äärde riiulile' : `reegel üks: korista kettad põrandalt (${kor().v.length}/${PRAHT.length})`,
    mark: () => { if (!L()) return uksMark(); const q = kor(), i = q.k >= 0 ? -1 : jargmine(); return i < 0 ? mark(...RIIULIL, 'riiul') : mark(...PRAHT[i], 'ketas'); },
    start() { eri = {}; G.hiljem(2.5, () => kael('enne kui edasi: reegel üks. kettad TAGASI')); }, cont() { }, tick(dt, t) { tiks(dt, t); prahiTick(); }, ok: () => !!o().koristus,
    opts(l) { uksele(l); if (!vaba() || !L()) return; const q = kor(); if (q.k < 0) { const i = jargmine(); if (i >= 0 && ligi(...PRAHT[i], 1.4)) l.unshift(op('votaketas', 'Võta ketas', () => { q.k = i; G.fx('pick'); G.say(P, pick(['oh sa raisk', 'see on raskem kui nägu lubas', 'kelle see on. ei kellegi']), 1.8); G.save(); }, { jrk: -2 })); } else if (ligi(...RIIULIL, 1.7)) l.unshift(op('riiulile', 'Pane riiulile', () => { q.v.push(q.k); q.k = -1; G.fx('hit'); kael(KETTALE[q.v.length - 1]); if (q.v.length >= PRAHT.length) { o().koristus = 1; kettaAra(); G.add(80, 'kettad riiulis, esimest korda ajaloos'); } G.save(); }, { jrk: -2 })); } };

  // ----- who wins: how one played decides, nothing by chance. Torja and Kak are equal at the top, Alx and Boge can take one lift with a clean try, Kerb none. v: how often he failed each lift
  const ALAD = ['kukk', 'pink', 'surm'], otsus = (who, v) => { const tipp = who == 'habe' || who == 'euro', teine = who == 'habe' ? 'euro' : 'habe', puhas = who == 'vargas' || who == 'boge' ? ALAD.find(k => !v[k]) : null, alad = {}; for (const k of ALAD) alad[k] = tipp ? (v[k] || 0) <= 1 ? who : teine : k == puhas ? who : k == 'pink' ? 'euro' : 'habe'; return { alad, voit: !tipp ? 'viik' : ALAD.filter(k => alad[k] == who).length >= 2 ? who : teine }; };
  G.varu.veerikuOtsus = otsus;
  // Kael's paper
  function paber() {
    const me = G.who, v = o().vead || {}, q = otsus(me, v), rida1 = (nimi, k) => [`${nimi}: ${NIMI[q.alad[k]]}`, v[k] ? `sul ${v[k]}× maha` : 'sul puhas'], voitja = q.voit == 'viik' ? 'Torja ja Kak, viik' : NIMI[q.voit], oma = ALAD.some(k => q.alad[k] == me);
    hoia(0, -3.9, 0, 0, () => { }, [0, 2, -.9], [0, 1.1, -5], () => ({})); tegu = 'paber';
    const lopuks = q.voit == me ? [['P', 'MINA. kirjutage see mu hauakivile']] : me == 'kerb' ? [['kerb', 'ma võitsin tühja kangi alal'], ['K', 'sellist ala ei ole'], ['kerb', 'nüüd on. ja ma olen maailmameister'], ['K', '...kirjutan seinale. väikselt']] : q.voit != 'viik' ? [[q.voit, 'ma ütlesin. ma ei öelnud, aga mõtlesin'], ['P', 'mul oli halb päev ja halvad käed']] : oma ? [['P', 'ÜKS ALA ON MINU. teist ma ei mäleta'], ['habe', 'see oli juhus. ma vaatasin mujale']] : [['P', 'viik on ka kaotus, lihtsalt nende oma'], ['euro', 'ei ole']];
    M.paber({ nimi: 'KAELA PABER', read: [rida1('kükk', 'kukk'), rida1('pink', 'pink'), rida1('tõmme', 'surm'), ['julgestus', v.julg ? `${v.julg}× untsu` : 'puhas'], 'Kerb: tühi kang ÜLAL', 'VÕITJA: ' + voitja], nupp: 'Pane seinale', fn: () => { lahti(); o().paber = 1; G.fx('pick'); rida([...lopuks, ['K', 'järgmine kord pange kettad tagasi'], ['P', 'me just panime'], ['K', 'siis pange veel']]); G.save(); } });
  }

  // ---------- the steps
  const uksMark = () => { const [kx, , z] = KOHT(), x = kx - .7; /* on the door step: whoever stands on the mark gets the door */ return [x, G.W.support(x, z, G.W.ground(x, z) + 1) + 2.4, z, 'Veeriku Gym']; };
  const mark = (x, z, name) => { const l = L(); if (!l) return uksMark(); const c = l.tee(x, z); return [c.x, c.y + 1.5, c.z, name]; };
  const ligi = (x, z, r = 1.9) => { const l = L(); if (!l) return false; const c = l.tee(x, z); return Math.hypot(P.p.x - c.x, P.p.z - c.z) < r; };
  const vaba = () => !tegu && !P.sc && !M.raagib;
  const SPOT = { kukk: [-2.6, -5.3], pink: [1.4, -5.2], surm: [3.3, -4.8], julg: [1.2, -7.6], viim: [3.3, -4.8], alus: [0, -3.9] };
  const tiks = (dt, t) => {
    M.tick(dt, t); lendavad(dt); if (tegu == 'kerb') q0.tick(dt); if (tegu && tegu != 'kerb' && tegu != 'paber' && !M.hoiab) lahti(); if (!L() && tegu) lahti(); sobrad();
    // the bars that wait: loaded ones on their racks
    if (L()) for (const k of ['kukk', 'pink', 'surm']) if (!(tegu && (q0?.nimi == k || tegu == 'laadi' || tegu == 'kerb' && k == 'surm' || tegu == 'viim' && k == 'surm' || tegu == 'julg' && k == 'pink'))) { const s = o().laetud?.[k] ? [siht(k), siht(k)] : TYHI; kohale(kang(k, s), ...[RIIUL[k][0], RIIUL[k][1], o().laetud?.[k] ? RIIUL[k][2] : k == 'surm' ? .1 : RIIUL[k][2]]); }
  };
  const uksele = l => { if (L() || P.sc || P.car && Math.hypot(P.p.x - KOHT()[0], P.p.z - KOHT()[2]) < 20) return; const [x, , z] = KOHT(); if (Math.hypot(P.p.x - x, P.p.z - z) > 90) l.unshift(op('soida', 'Sõida Veeriku Gymi', () => G.kiirsoit(x, z + 3)?.then(() => { if (P.car) G.autost(); }))); };
  // one lift: load the bar, then lift it
  const tost = (k, nimi, laadimine, tostmine, fn) => ({ id: k, todo: () => tegu == 'laadi' ? 'pane kettad peale: kordamööda, mõlemale poole sama' : tegu ? { kukk: G.touch ? 'vasak ring alla rohelisse, siis üles. küljele hoiad kangi loodis' : 'S alla rohelisse, W üles. A ja D hoiavad kangi loodis', pink: 'suru: vajuta see käsi mis maha jääb', surm: 'kisu üles ja oota kuni Kael ütleb MAHA' }[k] : !L() ? 'mine Veeriku Gymi' : o().laetud?.[k] ? tostmine : laadimine,
    mark: () => mark(...SPOT[k], nimi), start() { eri = {}; }, tick: tiks, cont() { }, ok: () => !!o()[k] && !tegu,
    opts(l) { if (M.opts(l)) return; uksele(l); if (vaba() && ligi(...SPOT[k], 3)) l.unshift(o().laetud?.[k] ? op('teeb_' + k, fn[1], fn[2], { jrk: -2 }) : op('lae_' + k, 'Lae kang', () => laadi(k, k), { jrk: -2 })); } });

  return {
    id: 'tartu_veeriku', nimi: 'Veeriku jõupäev',
    sammud: [
      { id: 'kogunemine', todo: () => L() ? 'kutsu kõik saali keskele ja alusta' : 'mine Veeriku Gymi', mark: () => mark(...SPOT.alus, 'alusta siin'), start() { G.varu.rahu = true; }, cont() { G.varu.rahu = true; }, tick: tiks, ok: () => !!o().alus && !M.raagib,
        opts(l) { uksele(l); if (vaba() && !o().alus && ligi(...SPOT.alus, 3)) l.unshift(op('alus', 'Alusta trenni', () => { rida([['K', 'tere. täna on kolm ala. jalad, rind, selg'], ['vargas', 'kus siin neljas ala on, saiaala'], ['K', 'reeglid on seinal. neid ma ei loe ette, mul on hääl'], ['boge', 'ma olen siin meditsiinitoena. ehk magan'], ['habe', 'üks pits enne ja ma tõstan maja'], ['euro', 'ma maksin päevapileti. kas saab kuludesse'], ['kerb', 'ma vaatan. vaatamine on ka jalapäev'], ['K', 'vaata kui palju tahad. tõstad ikka'], ['kerb', 'kurat']]); o().alus = 1; G.save(); }, { jrk: -2 })); } },
      tost('kukk', 'kükk', 'lae kang küki jaoks', 'kang on täis. mine kükkima', ['', 'Alusta kükki', kukk]),
      tost('pink', 'pink', 'lae kang lamades surumiseks', 'heida pingile', ['', 'Heida pingile', pink]),
      { id: 'julgestus', todo: () => tegu ? 'haara kang alles siis kui see läheb kaela poole' : !L() ? 'mine Veeriku Gymi' : `${NIMI[kes()]} läks pingile. mine pea taha julgestama`, mark: () => mark(...SPOT.julg, 'julgesta'), start() { eri = {}; kael('nüüd keegi teine. sina seisad pea taga'); }, cont() { }, tick(dt, t) { if (!tegu && !o().julg) eri[kes()] = { key: 'ootab', k: [-1.5, -6.2, H / 2 + .5], pose: seisab(2) }; tiks(dt, t); }, ok: () => !!o().julg && !tegu,
        opts(l) { if (M.opts(l)) return; uksele(l); if (vaba() && ligi(...SPOT.julg, 3)) l.unshift(op('julg', 'Asu julgestama', julgesta, { jrk: -2 })); } },
      koristus,
      tost('surm', 'jõutõmme', 'lae kang põrandal', 'võta kangist kinni', ['', 'Haara kangist', surm]),
      { id: 'viimane', todo: () => tegu == 'kerb' ? 'vaata. see on ajalugu' : tegu == 'laadi' ? 'pane kettad peale, kordamööda' : tegu ? 'TÕMBA, ja kui õhk otsa, KARJU' : !L() ? 'mine Veeriku Gymi' : !o().viim ? (G.who == 'kerb' || o().laetud?.viim ? 'viimane katse. kõik karjuvad' : 'viimane katse. lae veel raskemaks') : 'Kerb pole veel oma katset teinud', mark: () => mark(...SPOT.viim, 'viimane katse'), start() { eri = {}; }, cont() { }, tick: tiks, ok: () => !!o().viim && !!o().kerb && !tegu && !M.raagib,
        opts(l) { if (M.opts(l)) return; uksele(l); if (!vaba() || !ligi(...SPOT.viim, 3)) return; if (o().viim) { if (!o().kerb) l.unshift(op('kerb', 'Lase Kerbil proovida', kerbiHetk, { jrk: -2 })); } else if (G.who == 'kerb' || o().laetud?.viim) l.unshift(op('viim', 'Mine viimasele katsele', viimane, { jrk: -2 })); else l.unshift(op('lae_viim', 'Lae veel raskemaks', () => laadi('viim', 'surm'), { jrk: -2 })); } },
      { id: 'tabel', todo: () => !L() ? 'mine Veeriku Gymi' : 'loe Kaela paber ette', mark: () => tegu == 'paber' ? null : mark(...SPOT.alus, 'tulemused'), start() { eri = {}; }, cont() { }, tick: tiks, ok: () => !!o().paber && !M.raagib && !tegu,
        opts(l) { if (M.opts(l)) return; uksele(l); if (vaba() && !o().paber && ligi(...SPOT.alus, 3)) l.unshift(op('paber', 'Loe tulemused ette', paber, { jrk: -2 })); } }
    ],
    lopp() { lahti(); M.kinni(); baarAra(); kettaAra(); eri = {}; lava = 0; for (const id of [...VIIS, 'geg']) M.vabaks(G.ALL[id]); }
  };
});
