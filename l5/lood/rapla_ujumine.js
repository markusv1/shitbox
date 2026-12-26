// "Öine ujumine": over the fence of the summer pool in the dark, past the watchman's torch, four lengths to a rhythm, and a duck and a drunk friend have the clothes. Home with what is left and a swim ring.
// State: S.lugu.o = { kuk, sees, vahele, vees, paljas, pikk: lengths done, ujutud, varav, kingad, sark, puksid, pv: duck's place, rongas, kodus, viga: {} }. The pool stands only while the story runs; its frame: u along the pool, v across.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, V, pick, clamp, wrap } = G, PI = Math.PI, say = M.say, o = () => (G.S.lugu.o ||= {});
  const op = (id, l, fn) => G.op('uj:' + id, l, fn), opS = (id, l, fn) => ({ ...op(id, l, fn), sc: 1 });
  const CX = 4732, CZ = 47760, A = -.6, C = Math.cos(A), S = Math.sin(A);
  const lin = (u, v) => [CX + u * C + v * S, CZ - u * S + v * C], koh = (x, z) => [(x - CX) * C - (z - CZ) * S, (x - CX) * S + (z - CZ) * C];
  const maa = (x, z) => W.ground(x, z), mina = () => koh(P.p.x, P.p.z), kaug = (u, v) => Math.hypot(P.p.x - lin(u, v)[0], P.p.z - lin(u, v)[1]), lahi = (u, v, r) => !P.sc && !P.car && kaug(u, v) < r;
  const mk = (u, v, h, t) => { const [x, z] = lin(u, v); return [x, (W.on(x, z) ? maa(x, z) : P.p.y) + h, z, t]; }, mkW = (x, z, h, t) => [x, (W.on(x, z) ? maa(x, z) : P.p.y) + h, z, t];
  // the arrow never points through the fence: in and out by the gate, round the corners
  const aias = (u, v) => Math.abs(u) < 9 && Math.abs(v) < 6, labi = (a, b) => { for (let i = 1; i < 30; i++) if (aias(a[0] + (b[0] - a[0]) * i / 30, a[1] + (b[1] - a[1]) * i / 30)) return true; return false; };
  const tee = (X, Z, h, t) => {
    const m = mina(), s = koh(X, Z), d = q => Math.hypot(m[0] - q[0], m[1] - q[1]), sisse = [VARAV, -4.8], valja = [VARAV, -7.4];
    if (aias(...m)) return aias(...s) ? mkW(X, Z, h, t) : mk(...d(sisse) > 1.8 && m[1] > -4.8 ? sisse : valja, 2.2, 'VÄRAV');
    let q = s; if (aias(...s)) { if (d(valja) < 1.5) return mk(...sisse, 2.2, 'VÄRAV'); q = valja; }
    if (labi(m, q)) {
      const N = [[-10.5, -7.6], [10.5, -7.6], [10.5, 7.6], [-10.5, 7.6]], vahe = (a, b) => labi(a, b) ? 1e9 : Math.hypot(a[0] - b[0], a[1] - b[1]), edasi = k => Math.min(vahe(k, q), ...N.map(c => vahe(k, c) + vahe(c, q))), k = N.filter(k => d(k) > 1.6 && !labi(m, k)).map(k => [d(k) + edasi(k), k]).sort((a, b) => a[0] - b[0])[0]; if (k) return mk(...k[1], 2.2, t);
    }
    return q === s ? mkW(X, Z, h, t) : mk(...q, 2.2, 'VÄRAV');
  };
  const oeldud = {}, uus = (k, l) => { const q = oeldud[k] ||= []; if (q.length >= l.length) q.length = 0; const x = pick(l.filter(x => !q.includes(x))); q.push(x); return x; };
  const vead = k => o().viga?.[k] || 0, viga = k => { const v = o().viga ||= {}; return v[k] = (v[k] || 0) + 1; };
  const sobrad = () => G.crew.filter(g => g !== G.ALL.geg), muu = (k, t, t2) => k != G.who ? [k, t] : t2 === 0 ? null : [['habe', 'vargas', 'kerb'].find(q => q != G.who), t2 || t];

  const ULE = [5, -7.1], MAHA = [5, -4.7], REDEL = [-7.3, 0], VARAV = -6, HUNNIK = [-7.6, 2.4], VALVUR = [-3, 4.6], RONGAS = [-7.6, -3.4];
  // out in the park (world): the swing and a bench of Vesiroosi, the duck's run, the pond, where the Opel is called
  const KIIK = [4712, 47755.1], PINK = [4705.5, 47750.5], PART = [[4724, 47749.5], [4714, 47751], [4718, 47744.5]], TIIK = [4716, 47735], AUTO = [4714, 47766];

  // ---------- the pool, the fence, the little things
  let B = null, Y = 0;
  const kast = (g, c, w, h, d, x, y, z, m) => G.mesh(new T.BoxGeometry(w, h, d), m || G.mat(c), x, y, z, g), ere = (c, op) => new T.MeshBasicMaterial({ color: c, ...op ? { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide } : {} });
  const ehita = () => {
    if (B) return B; if (![[-9, -6], [9, -6], [9, 6], [-9, 6], [0, 0]].every(q => W.on(...lin(...q)))) return null;
    Y = Math.max(...[[-6, -3], [6, -3], [6, 3], [-6, 3], [0, 0]].map(q => maa(...lin(...q))));
    const g = new T.Group(), p = new T.Group(), kohal = (u, v) => maa(...lin(u, v)) - Y; g.position.set(CX, Y, CZ); g.rotation.y = A; g.add(p);
    for (const [w, d, u, v] of [[12.6, .3, 0, -3.15], [12.6, .3, 0, 3.15], [.3, 6, -6.15, 0], [.3, 6, 6.15, 0]]) { kast(p, 0x2a6a9a, w, 1.9, d, u, -.05, v); kast(p, 0xe8ece8, w + .14, .08, d + .14, u, .94, v); }
    kast(p, 0, 12, .02, 6, 0, .04, 0, ere(0x0e4a66)); for (const v of [-1.5, 0, 1.5]) kast(p, 0, 11.4, .02, .12, 0, .06, v, ere(0x0a2a3a));
    for (const v of [-.3, .3]) { kast(p, 0xb8c0c6, .05, 1.5, .05, -6.4, .75, v); kast(p, 0xb8c0c6, .5, .05, .05, -6.15, 1.48, v); } for (let i = 0; i < 4; i++) kast(p, 0xb8c0c6, .06, .04, .6, -6.4, .2 + i * .24, 0);
    // fence: posts with their own feet, two rails, pickets; a gap for the gate
    const aed = (u0, v0, u1, v1) => { const L = Math.hypot(u1 - u0, v1 - v0), n = Math.round(L / .3), du = (u1 - u0) / L, dv = (v1 - v0) / L, y = (kohal(u0, v0) + kohal(u1, v1)) / 2; for (let i = 0; i <= n; i++) { const u = u0 + du * L * i / n, v = v0 + dv * L * i / n; kast(p, 0x2f5a46, .05, i % 6 ? 1.35 : 1.6, .05, u, kohal(u, v) + (i % 6 ? .78 : .8), v); } for (const h of [.35, 1.35]) { const m = kast(p, 0x2f5a46, du ? L : .05, .07, dv ? L : .05, (u0 + u1) / 2, y + h, (v0 + v1) / 2); m.rotation[du ? 'z' : 'x'] = Math.atan2(kohal(u1, v1) - kohal(u0, v0), L) * (du ? du : -dv); } };
    aed(-9, -6, VARAV - .8, -6); aed(VARAV + .8, -6, 9, -6); aed(9, -6, 9, 6); aed(9, 6, -9, 6); aed(-9, 6, -9, -6);
    for (const [u, v] of [[-8.4, -5.4], [8.4, -5.4], [8.4, 5.4], [-8.4, 5.4]]) { const y = kohal(u, v); kast(p, 0x3a3e44, .1, 2.8, .1, u, y + 1.4, v); G.mesh(new T.SphereGeometry(.17, 8, 6), ere(0xffe2a0), u, y + 2.85, v, p); }
    W.sulata(p);
    const vesi = kast(g, 0, 12, .02, 6, 0, .76, 0, ere(0x2aa0c8, .62));
    const varav = new T.Group(); varav.position.set(VARAV - .8, kohal(VARAV, -6), -6); for (let i = 1; i < 8; i++) kast(varav, 0x8a9a3a, .05, 1.3, .05, i * .2, .75, 0); for (const h of [.3, 1.3]) kast(varav, 0x8a9a3a, 1.55, .08, .06, .8, h, 0); W.sulata(varav); g.add(varav);
    const sild = new T.Group(), c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#1a4a6a'; x.textAlign = 'center'; x.font = '700 32px "PT Sans",Arial,sans-serif'; x.fillText('SUVEBASSEIN', 128, 42); x.font = '700 21px "PT Sans",Arial,sans-serif'; x.fillText('öösel kinni', 128, 76); x.fillText('see käib sinu kohta', 128, 108);
    kast(sild, 0, 1.6, .8, .05, 0, 0, 0, G.mat(0x3a3e44)); G.mesh(new T.PlaneGeometry(1.5, .75), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }), 0, 0, -.04, sild).rotation.y = PI; sild.position.set(2.6, kohal(2.6, -6) + 1.05, -6.08); g.add(sild);
    // the clothes on the deck, and the ring
    const hunnik = new T.Group(); hunnik.position.set(HUNNIK[0], kohal(...HUNNIK), HUNNIK[1]); kast(hunnik, 0x3a4658, .55, .12, .4, 0, .07, 0); kast(hunnik, 0xc8463c, .45, .1, .34, .02, .18, 0); kast(hunnik, 0x2a2a2e, .2, .09, .2, 0, .27, .02); for (const s of [-.45, -.65]) kast(hunnik, 0xf0ead8, .14, .1, .3, s, .05, .05); W.sulata(hunnik); g.add(hunnik);
    const rongas = rong(); rongas.position.set(RONGAS[0], kohal(...RONGAS) + .12, RONGAS[1]); g.add(rongas);
    G.scene.add(g); return B = { g, vesi, varav, hunnik, rongas };
  };
  // a swim ring with a duck's head; lies flat, the head looks to +z
  function rong() { const g = new T.Group(); G.mesh(new T.TorusGeometry(.34, .11, 8, 18), G.mat(0xf2c818), 0, 0, 0, g).rotation.x = PI / 2; G.mesh(new T.CylinderGeometry(.06, .08, .22, 7), G.mat(0xf2c818), 0, .14, .36, g); G.mesh(new T.SphereGeometry(.11, 8, 6), G.mat(0xf2c818), 0, .3, .39, g); G.mesh(new T.ConeGeometry(.05, .14, 6), G.mat(0xe86a10), 0, .29, .52, g).rotation.x = PI / 2; for (const s of [-.05, .05]) G.mesh(new T.SphereGeometry(.022, 5, 4), G.mat(0x101010), s, .34, .48, g); W.sulata(g); return g; }
  const SINI = 0x4a70b4, PUNA = 0xc8463c;
  const sargiga = m => { const g = new T.Group(); kast(g, PUNA, .47, .46, .3, 0, .3, 0); for (const s of [-.09, .09]) kast(g, 0xf2efe6, .035, .4, .01, s, .3, .153); W.sulata(g); m.torso.add(g); return g; };
  // what he has got back goes on over the mosaic man
  let seljas = null, seljasK = '', riietatud = false;
  const vottaMaha = () => { seljas?.forEach(q => q.removeFromParent()); seljas = null; seljasK = ''; };
  const kanna = () => {
    const x = o(), m = G.ALL[G.who]?.m; if (!m) return; const k = G.S.alasti ? [G.who, x.kingad, x.sark, x.puksid, x.rongas].join() : ''; if (k === seljasK && (!seljas || !seljas[0] || seljas[0].parent)) return; vottaMaha(); seljasK = k; if (!k) return; seljas = [];
    const lisa = (kuhu, teeb) => { const g = new T.Group(); teeb(g); W.sulata(g); kuhu.add(g); seljas.push(g); };
    if (x.kingad) for (const L of [m.legL, m.legR]) lisa(L.userData.k, g => kast(g, 0xf0ead8, .16, .13, .31, 0, -.41, .06));
    if (x.sark) seljas.push(sargiga(m));
    if (x.puksid) { lisa(m.legL, g => kast(g, SINI, .19, .44, .19, 0, -.2, 0)); lisa(m.legL.userData.k, g => kast(g, SINI, .17, .36, .17, 0, -.18, 0)); }
    if (x.rongas) { const r = rong(); r.position.y = .2; m.torso.add(r); seljas.push(r); }
  };
  const paljaks = () => { riietatud = true; if (!G.S.alasti) G.alasti(true); };

  // ---------- the night watchman and his torch: a slow steady beam, never a flash
  let vv = null, tool = null, koonus = null, koonusL = 0, yaw = 0, vt = 0, valgus = 0, unes = false;
  const POOL = () => .4 - .06 * Math.min(3, o().vahele || 0);
  const valvurAra = () => { if (vv) { M.rahvasAra(vv); vv = null; } tool?.removeFromParent(); tool = null; if (koonus) { koonus.removeFromParent(); koonus.geometry.dispose(); koonus = null; koonusL = 0; } };
  const valvur = (dt, sihib) => {
    const [x, z] = lin(...VALVUR); if (!W.on(x, z)) return;
    if (!vv) { tool = new T.Group(); kast(tool, 0xe8ece8, .9, .08, .9, 0, 1.06, 0); for (const u of [-.38, .38]) for (const v of [-.38, .38]) kast(tool, 0xc8463c, .08, 1.04, .08, u, .52, v); W.sulata(tool); tool.position.set(x, maa(x, z), z); tool.rotation.y = A; G.scene.add(tool); vv = M.inimene({ x, z, y: maa(x, z) + 1.1, nimi: 'öövaht Ülo', look: { top: 0xe8d020, pants: 0x22262c, age: 63, belly: 1.3, hair: 0xd8d4cc, stache: true }, a: A + PI }); vv.ise = 1; kast(vv.g, 0x1a1c20, .09, .09, .3, .28, .95, .28); G.mesh(new T.CircleGeometry(.1, 10), ere(0xfff2c0), .28, .95, .44, vv.g); }
    const L = POOL(); if (!koonus || koonusL != L) { koonus?.removeFromParent(); koonus?.geometry.dispose(); koonus = G.mesh(new T.CircleGeometry(14, 18, PI / 2 - L, L * 2).rotateX(PI / 2), ere(0xffe9a0, .42), x, Y + 1.04, z, G.scene); koonusL = L; }
    unes = (o().vahele || 0) >= 5; vt += dt; yaw = sihib !== undefined ? sihib : unes ? A : A + PI + Math.sin(vt * PI * 2 / 8) * 1.25; vv.g.rotation.y += wrap(yaw - vv.g.rotation.y) * Math.min(1, dt * 6); koonus.rotation.y = vv.g.rotation.y;
  };
  let lamp = null; const silt = (t, v) => { if (!t) { lamp?.remove(); lamp = null; return; } if (!lamp) { lamp = M.el('div', 'ujL'); if (!document.getElementById('ujLs')) M.el('style', 'ujLs', document.head).textContent = '#ujL{top:40%}@media(orientation:landscape){#ujL{top:calc(6px + env(safe-area-inset-top,0px))}}'; lamp.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);padding:3px 16px 5px;border-radius:12px;border:2px solid #fff6df;color:#fff6df;text-align:center;white-space:nowrap;pointer-events:none;z-index:2;font:700 12px/1.2 "PT Sans",Arial,sans-serif'; lamp.append(document.createElement('b'), document.createElement('div')); lamp.firstChild.style.cssText = 'font:400 24px/1.1 "Lilita One","Arial Black",sans-serif'; } const k = t + v; if (lamp.k !== k) { lamp.k = k; lamp.firstChild.textContent = t; lamp.lastChild.textContent = v; lamp.style.background = t == 'SEISA' ? '#8a2a20e6' : t == 'KOHE...' ? '#8a6a10e6' : '#241811cc'; } lamp.hidden = G.S.mode != 'play'; };
  // how far the beam is from him, radians outside its edge (below 0: lit)
  const eemal = () => vv ? Math.abs(wrap(Math.atan2(P.p.x - vv.p.x, P.p.z - vv.p.z) - vv.g.rotation.y)) - koonusL : 9;

  // ---------- the friends: at the fence, one of them asleep on the park bench in the player's shirt
  let sark = null, pink = null;
  // the walls in the way of the player: the bench, the friends at the fence, the watchman
  const seinad = new Map(), sein = l => { for (const [k, q] of seinad) if (!l.some(a => a[0] === k)) { W.liikuv.delete(q); seinad.delete(k); } for (const [k, x, z, w, d] of l) { let q = seinad.get(k); if (!q) { seinad.set(k, q = { p: V(), face: 0, w, l: d, v: 0, liik: 'sein' }); W.liikuv.add(q); } q.p.set(x, maa(x, z), z); } };
  const tugevad = () => { const l = []; if (pink) l.push(['pink', ...PINK, .95, .3]); if (vv) l.push(['vaht', vv.p.x, vv.p.z, .48, .48]); for (const g of G.crew) if (g.own?.uj === 'aed') l.push([g.id, g.p.x, g.p.z, .22, .22]); sein(l); };
  const pingile = () => { if (pink || !W.on(...PINK)) return; pink = new T.Group(); for (const v of [-.14, .06, .26]) kast(pink, 0xd8a860, 1.9, .06, .17, 0, .45, v - .06); for (const h of [.68, .9]) kast(pink, 0xd8a860, 1.9, .15, .05, 0, h, -.29); for (const u of [-.85, .85]) { kast(pink, 0x6a747c, .08, .44, .5, u, .21, 0); kast(pink, 0x6a747c, .07, .55, .06, u, .7, -.29); } W.sulata(pink); pink.position.set(PINK[0], maa(...PINK), PINK[1]); G.scene.add(pink); };
  const sargita = () => { sark?.removeFromParent(); sark = null; margike?.removeFromParent(); margike = null; };
  let margike = null; const margista = () => {
    if (!margike) { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#ffd23f'; q.beginPath(); q.arc(64, 64, 60, 0, 7); q.fill(); q.fillStyle = '#c8463c'; q.beginPath(); [[46, 30], [18, 48], [30, 68], [42, 60], [42, 98], [86, 98], [86, 60], [98, 68], [110, 48], [82, 30], [64, 40]].forEach(([x, y], i) => q[i ? 'lineTo' : 'moveTo'](x, y)); q.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; margike = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false })); margike.scale.setScalar(.5); margike.renderOrder = 20; G.scene.add(margike); }
    margike.position.set(PINK[0] - .35, maa(...PINK) + 2.2 + Math.sin(G.t * 2) * .06, PINK[1]); margike.visible = !M.hoiab;
  };
  const sobradPilt = () => {
    const x = o(), l = [...sobrad(), ...G.crew.filter(g => g === G.ALL.geg)], id = G.lugu1?.sammud[G.S.lugu.i]?.id;
    if (id == 'koju' && x.rongas || P.p.distanceTo(V(CX, P.p.y, CZ)) > 80) { sargita(); for (const g of l) if (g.own?.lm) M.vabaks(g); return; }
    l.forEach((g, i) => {
      const magab = i == 0 && id == 'riided', k = magab ? 'pink' : 'aed'; if (g.own?.lm && g.own.uj === k) return; let X, Z;
      if (magab) [X, Z] = PINK; else [X, Z] = lin(1.4 - i * 1.3, -7.5 - (i % 2) * .6); if (!W.on(X, Z)) return; if (g.own?.lm) M.vabaks(g); if (g.own) return;
      if (magab) M.laval(g, { x: X, z: Z, y: maa(X, Z) + .48, face: PI / 2, pose: M.lamab });
      else M.laval(g, { x: X, z: Z, y: maa(X, Z), face: A, pose: (m, t) => { m.head.rotation.y = Math.sin(t * .5 + i) * .5; m.torso.rotation.x = .12; if (i == 1) { m.armR.rotation.x = -1.1; m.armR.userData.k.rotation.x = -1.2 - Math.max(0, Math.sin(t * .7)); } } });
      g.own.uj = k;
    });
    const g = l[0], vaja = id == 'riided' && !x.sark && g?.own?.uj === 'pink'; if (!vaja) sargita(); else { if (!sark || !sark.parent) sark = sargiga(g.m); margista(); }
  };

  // ---------- the fence and the pool wall keep him on his side; a jump of more than a step (a teleport) is let be
  let eel = null;
  const piirid = () => {
    if (P.car && B) { const c = G.car, [u, v] = koh(c.p.x, c.p.z), a = 10.8 - Math.abs(u), b = 7.8 - Math.abs(v); if (a > 0 && b > 0) { const [X, Z] = a < b ? lin((u < 0 ? -1 : 1) * 10.8, v) : lin(u, (v < 0 ? -1 : 1) * 7.8); c.p.x = X; c.p.z = Z; if (Math.abs(c.s) > 3) G.fx('clank'); c.s *= -.3; } }
    if (P.sc || P.car || !B) { eel = null; return; } let [u, v] = mina(); const x = o(), sisse = (u, v) => Math.abs(u) < 9 && Math.abs(v) < 6;
    if (eel && Math.hypot(u - eel[0], v - eel[1]) < 1.5 && sisse(u, v) != sisse(...eel) && !(x.varav && Math.abs(u - VARAV) < .9 && v < 0)) {
      if (sisse(...eel)) { u = clamp(u, -8.75, 8.75); v = clamp(v, -5.75, 5.75); } else { if (Math.abs(eel[0]) >= 9) u = Math.sign(eel[0]) * 9.25; if (Math.abs(eel[1]) >= 6) v = Math.sign(eel[1]) * 6.25; }
      const [X, Z] = lin(u, v); P.p.x = X; P.p.z = Z;
    }
    if (Math.abs(u) < 6.55 && Math.abs(v) < 3.55) { if (6.55 - Math.abs(u) < 3.55 - Math.abs(v)) u = (u < 0 ? -1 : 1) * 6.56; else v = (v < 0 ? -1 : 1) * 3.56; const [X, Z] = lin(u, v); P.p.x = X; P.p.z = Z; }
    eel = [u, v];
  };
  const vii = (u, v, a) => { const [x, z] = lin(u, v); P.p.set(x, W.support(x, z, maa(x, z) + 1.5), z); P.v.set(0, 0, 0); eel = [u, v]; if (a !== undefined) G.cv.yaw = P.face = a; };
  const sees = () => { const [u, v] = mina(); return Math.abs(u) < 9 && Math.abs(v) < 6; };
  const roniSisse = l => { if (!P.sc && !sees() && !o().varav && kaug(...ULE) < 3) l.push(op('tagasi', 'Roni tagasi sisse', () => { vii(...MAHA); G.fx('pick'); say('P', 'teine kord läheb juba libedalt', 2); })); };

  const tikk = (dt, t) => {
    M.tick(dt, t); if (!G.S.lugu || !ehita()) return; const x = o();
    B.vesi.position.y = .76 + Math.sin(t * 1.7) * .012; B.varav.rotation.y += ((x.varav ? 2 : 0) - B.varav.rotation.y) * Math.min(1, dt * 4);
    for (const g of G.crew) if (!g.own) { const [u, v] = koh(g.p.x, g.p.z); if (Math.abs(u) < 6.6 && Math.abs(v) < 3.6) { const [X, Z] = lin(u, v < 0 ? -4.6 : 4.6); g.p.set(X, maa(X, Z), Z); } } B.hunnik.visible = !x.ujutud; B.rongas.visible = !x.rongas; if (x.paljas) paljaks(); kanna(); pingile(); sobradPilt(); tugevad(); piirid();
  };
  const samm = q => ({ ...q, tick(dt, t) { tikk(dt, t); if (B) q.tick?.(dt, t); }, opts(l) { if (M.opts(l)) return; q.opts?.(l); } });
  const alus = () => { G.varu.rahu = G.varu.kellSeis = true; eel = null; };

  // ---------- 1. over the fence
  let tasa = null;
  const aia = () => {
    const [X, Z] = lin(5, -6), out = [...lin(...ULE), A]; const y = maa(X, Z) + .62;
    M.hold({ uj: 'aed', x: X, y, z: Z, face: A + PI / 2, vaade: M.vaade([lin(4.2, -10.4)[0], y + 1.6, lin(4.2, -10.4)[1]], [X, y + .8, Z], [66, 46]), pose(m, t) { const L = M.nyyd?.L || 0; m.body.rotation.z = L * .7; for (const [k, s] of [[m.legL, 1], [m.legR, -1]]) { k.rotation.set(-.15, 0, s * .5); k.userData.k.rotation.x = .5; } m.armL.rotation.set(-.3, 0, 1.3 + Math.sin(t * 7) * L * .5); m.armR.rotation.set(-.3, 0, -1.3 + Math.sin(t * 7) * L * .5); } }, { out: [out[0], W.support(out[0], out[1], y), out[1], out[2]] });
    tasa = M.tasakaal({ nimi: 'PÜSI AIA OTSAS', aeg: 10, raskus: vead('aed') ? .65 : .9, kutsed: ['Vehi kätega', 'Tõmba kõht sisse'], valja: 'Hüppa tagasi', kutse: i => say(pick(sobrad()), i ? 'kõht jääb teivaste taha' : 'vehi, muidu sured', 1.8), lopp(s, oige, kukkus, loobus) {
      M.lase(); if (loobus) return; if (kukkus && viga('aed') < 3) { G.fx('hit'); G.toast('kukkusid tagasi valele poole', 'bad'); say(pick(sobrad()), uus('kuk', ['aed 1, sina 0', 'see oli ilus. tee veel', 'kas su muna on terve v']), 2.6); return; }
      o().sees = 1; vii(...MAHA, A - .95); G.fx(kukkus ? 'smash' : 'boing'); if (kukkus) G.toast('kukkusid kolmandat korda, seekord õigele poole', 'bad'); else G.add(30, 'üle aia nagu kott kartuleid'); M.jutt([['P', kukkus ? 'ma olen sees. osa minust' : 'ma olen sees. püksid ka, seekord'], muu('habe', 'ole nüüd vaiksem, valvur on öösiti ärkvel. vahel')]);
    } });
  };
  const aedS = samm({
    id: 'aed', todo: () => M.hoiab ? 'hoia pulgaga tasakaalu' : 'roni üle basseini aia',
    mark: () => M.hoiab ? null : mk(...ULE, 2.4, 'ÜLE AIA'),
    start() { Object.assign(o(), { kuk: 0, sees: 0, vahele: 0, vees: 0, paljas: 0, pikk: 0, ujutud: 0, varav: 0, kingad: 0, sark: 0, puksid: 0, pv: 0, rongas: 0, kodus: 0, viga: {} }); const paev = G.kell >= 4 && G.kell < 23; if (paev) G.kell = 23.7; this.cont(); const jutud = () => { G.toast('SUVEBASSEIN. öösel kinni, teile eriti', 'huge'); M.jutt([muu('vargas', 'jorr seal on vesi. terve kast vett'), muu('boge', 'arstina: purjus peaga ei ujuta. sõbrana: mine', 'purjus peaga ei ujuta. mine'), muu('euro', 'pilet oleks päeval kuus eurot, praegu null'), muu('habe', 'keegi läheb ees. mitte mina')]); }; if (!paev) return jutud(); M.pime(1, 'päeval näevad kõik. ootate pimedani', 1); M.siis(2.8, () => { M.pime(0); jutud(); }); },
    cont() { alus(); },
    opts(l) { if (!o().sees && !M.raagib && !M.pimedus && lahi(...ULE, 2.2)) l.push(op('roni', 'Roni üle aia', aia)); },
    ok: () => !!o().sees && !M.raagib, skip() { o().sees = 1; M.lopp(); M.lase(); vii(...MAHA); }
  });

  // ---------- 2. past the torch: walk while it looks away, stand like a statue while it looks at you
  let nahtud = 0;
  const hiili = samm({
    id: 'valvur', todo: () => !sees() ? 'roni tagasi sisse' : unes ? 'valvur magab. mine redeli juurde' : 'hiili redelini. kui valgus tuleb, seisa nagu kuju',
    mark: () => sees() ? mk(...REDEL, 2.2, 'REDEL') : mk(...ULE, 2.4, 'ÜLE AIA'),
    start() { this.cont(); G.toast('VALVUR. seisvat meest ta ei näe', 'huge'); M.jutt([muu('habe', 'kui lamp tuleb, ära liiguta'), muu('kerb', 'ole post. sul on selleks eeldused olemas')]); },
    cont() { alus(); vt = 1; nahtud = 0; },
    tick(dt) {
      valvur(dt); if (!vv) return; const sisse = sees() && !P.sc, e = eemal(), lit = sisse && !unes && e < 0; P.kiirus = sisse ? .55 : 1; valgus = e;
      if (M.nyyd || !sisse) silt(); else silt(unes ? 'MINE' : lit ? 'SEISA' : e < .35 ? 'KOHE...' : 'HIILI', lit ? 'sa oled kuju. kuju ei liigu' : unes ? 'valvur norskab' : e < .35 ? 'valvuri lamp tuleb' : 'lamp vaatab mujale');
      if (!lit) { nahtud = 0; return; }
      if (Math.hypot(P.v.x, P.v.z) < .35) { if (nahtud >= 0) { nahtud = -9; say(vv, uus('kuju', ['ilus uus kuju. vald raiskab raha', 'see post oli enne peenem', 'keegi on siia päkapiku unustanud', 'tere, kuju. sul on kole nägu']), 2.6); G.add(5, 'mängisid kuju'); } return; }
      if ((nahtud = Math.max(0, nahtud) + dt) > .35) { nahtud = 0; const n = o().vahele = (o().vahele || 0) + 1; G.fx('hit'); say(vv, uus('kes', ['KES SEAL LIIGUB', 'SEIS. ma näen su põlvi', 'kuju jookseb. KUJU JOOKSEB']), 2.4); const maksis = n <= 3 && G.maksa(2); G.toast(n > 3 ? 'vahele jäid. seekord tasuta, tagasi aia äärde' : maksis ? 'vahele jäid. ujumistrahv 2 €, kviitungit ei anta' : 'vahele jäid. trahv läks Virsiku arvele', 'bad'); vii(...MAHA, A - .95); vt = 1; G.save(); if (n == 3) M.jutt([[vv, 'trahviplokk sai täis. edasi vahin tasuta'], muu('boge', 'ta lamp on ka väsinud. vaata kui kitsas')]); if (o().vahele == 5) M.siis(.5, () => say(vv, 'ah, ma olen puhkusel. khrrr', 3)); }
    },
    opts(l) { roniSisse(l); },
    ok: () => sees() && lahi(...REDEL, 1.2), skip() { vii(...REDEL); }
  });

  // ---------- 3. four lengths: the hand that the ball reaches, and under when the torch comes
  const sukkel = { a: 0 };
  const vette = () => { const x = o(); x.vees = 1; x.paljas = 1; paljaks(); hoiaVees(); };
  const rada = () => { const n = o().pikk || 0, k = ujuK; return { u: (n % 2 ? -1 : 1) * (-5 + 10 * k), a: A + (n % 2 ? -1 : 1) * PI / 2 }; };
  let ujuK = 0, lyyk = 0;
  const hoiaVees = () => {
    const sc = { uj: 'vesi', x: P.p.x, y: Y + .64, z: P.p.z, face: A + PI / 2, vaade(c, dt) { const r = rada(), [x, z] = lin(r.u * .9, -5.6), [X, Z] = lin(r.u, 0), k = c.aspect < 1; c.position.set(x, Y + (k ? 5.2 : 3.9), z); c.lookAt(X, Y + .7, Z); if (M.nyyd) c.rotateX(k ? .11 : .12); const f = k ? 56 : 40; if (Math.abs(c.fov - f) > .1) { c.fov = f; c.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; },
      // on his back: the arms go round, the legs kick
      pose(m, t) { m.body.rotation.x = -PI / 2; m.body.position.set(0, .17 - sukkel.a * .75, .85); m.head.rotation.x = .45; const q = M.nyyd?.nimi == 'pool' ? t * 4 : t * 1.2; m.armR.rotation.set(-1.6 - Math.sin(q) * 1.4, 0, -.45); m.armL.rotation.set(-1.6 + Math.sin(q) * 1.4, 0, .45); m.legL.rotation.x = Math.sin(q * 2) * .25; m.legR.rotation.x = -Math.sin(q * 2) * .25; } };
    M.hold(sc, { out: [...(([x, z]) => [x, W.support(x, z, maa(x, z) + 1.5), z])(lin(...REDEL)), A - PI / 2] }); liigu();
  };
  const liigu = () => { if (!M.hoiab || P.sc.uj != 'vesi') return; const r = rada(), [X, Z] = lin(r.u, 0); Object.assign(P.sc, { x: X, z: Z, face: r.a }); };
  const valjas = () => { sukkel.a = 0; M.lase(); eel = null; };
  const PIKKUS = 4;
  const uju = () => {
    let f = 0, kyl = 0, vajutatud = 0, oht = 0, ohtT = 0, hea = 0, c = null, tekst = 'vajuta kui pall kohale jõuab', tt = 2.5; const x = o(); ujuK = 0;
    const PER = () => 1.05 - Math.min(.12, (x.pikk || 0) * .04), lyo = i => { if (oht) return; if (vajutatud) return; vajutatud = 1; const ok = i == kyl && Math.abs(f - .85) < (vead('uju') > 6 ? .45 : .26); if (ok) { hea++; ujuK += .11; G.fx('splash'); M.toon(440 + hea % 4 * 60, .09, .07); tekst = uus('hea', ['SUTS', 'nagu hüljes', 'ILUS TÕMME', 'peaaegu sportlane']); } else { viga('uju'); ujuK += .03; M.toon(130, .2, .1, 'square'); tekst = uus('paha', ['jõid kloori', 'vale käsi', 'see oli uppumine', 'nina sai vett täis']); } tt = .9; };
    M.alusta({ nimi: 'pool', joon: 1, get faas() { return f; }, get kyl() { return kyl; }, get vajutatud() { return vajutatud; }, get oht() { return oht; }, get all() { return sukkel.a; }, tick(dt) {
      tt -= dt; sukkel.a += ((oht == 2 ? 1 : 0) - sukkel.a) * Math.min(1, dt * 6);
      if (oht) { ohtT -= dt; if (oht == 1 && ohtT <= 0) { if (vead('sukel') < 2) { viga('sukel'); M.lopp(); G.fx('hit'); say(vv, uus('vees', ['MIS SEAL LIGUNEB', 'bassein on kinni, härra hüljes']), 2.4); G.toast('lamp leidis su. see pikkus uuesti', 'bad'); ujuK = 0; liigu(); M.siis(1.4, () => { if (M.hoiab && !M.nyyd) uju(); }); return; } oht = 0; say(vv, 'ah, mingi palk', 2); } else if (oht == 2 && ohtT <= 0) { oht = 0; tekst = 'õhku'; tt = .8; f = 0; G.fx('splash'); } }
      else { f += dt / PER(); if (f >= 1) { if (!vajutatud) { tekst = 'magad v'; tt = .7; } f -= 1; kyl = 1 - kyl; vajutatud = 0; } }
      liigu();
      if (ujuK >= 1) {
        x.pikk = (x.pikk || 0) + 1; ujuK = 0; G.fx('boing'); G.add(15, `${x.pikk}. pikkus`); G.save();
        if (x.pikk >= PIKKUS) { M.lopp(); x.ujutud = 1; x.vees = 0; valjas(); G.add(40, 'neli pikkust, ükski ei uppunud'); M.jutt([['P', 'vabadus. märg ja külm vabadus'], 1, () => G.toast('riided on läinud', 'huge'), ['P', 'kus mu riided on'], muu('vargas', 'jorr part läks just püksiga mööda'), muu('boge', 'kingad jalutasid pargi poole. kellegi käes')]); return; }
        if (x.pikk == 1) say(pick(sobrad()), 'kas see oligi su kiirus v', 2.4); if (x.pikk == 2) say(pick(sobrad()), 'keegi hõõrub su riideid. tundub tähtsusetu', 3); if (x.pikk == 3) say(pick(sobrad()), 'viimane. uju nagu võlg oleks taga', 2.6);
        if (x.pikk == 1 || x.pikk == 3) { oht = 1; ohtT = 2.2; M.toon(200, .4, .09, 'sine'); }
      }
      c ||= document.getElementById('lmP')?.getContext('2d'); if (!c) return; const R = (X, Y, w, h, col) => { c.fillStyle = col; c.fillRect(X, Y, w, h); }, K = (s, X, Y, n, col = '#fff6df') => { c.font = `400 ${n}px "Lilita One","Arial Black",sans-serif`; c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, X, Y, 340); }, ball = (X, Y, r, col) => { c.beginPath(); c.arc(X, Y, r, 0, 7); c.fillStyle = col; c.fill(); };
      c.clearRect(0, 0, 360, 170); R(0, 0, 360, 170, '#241811ee'); K(`PIKKUS ${Math.min(PIKKUS, (x.pikk || 0) + 1)}/${PIKKUS}`, 180, 26, 20, '#ffd23f'); R(30, 36, 300, 12, '#1d5f7a'); R(30, 36, 300 * ujuK, 12, '#4ac0e0');
      if (oht) { K(oht == 1 ? 'LAMP TULEB. SUKELDU' : 'mull. mull', 180, 100, 24, oht == 1 ? '#ff9a8a' : '#4ac0e0'); if (oht == 1) R(60, 122, 240 * Math.max(0, ohtT / 2.2), 10, '#e0503a'); }
      else { for (const s of [-1, 1]) { ball(180 + s * 130, 92, 24, kyl == (s > 0 ? 1 : 0) ? '#5aa84a' : '#4a3a2c'); K(s < 0 ? 'V' : 'P', 180 + s * 130, 100, 20); } const e = f / .85; ball(180 + (kyl ? 1 : -1) * 130 * Math.min(1.12, e), 92, 13, vajutatud ? '#8a7a68' : '#ffd23f'); }
      if (tt > 0) K(tekst, 180, 154, 17);
    }, nupud: () => [['Vasak käsi', () => lyo(0)], ['Parem käsi', () => lyo(1)], ['Sukeldu', () => { if (oht == 1) { oht = 2; ohtT = 1.8; G.fx('splash'); G.puff(P.p.clone().setY(Y + 1), 14, 0xbfe8f4, { sp: 2, up: 2, s: .08 }); } else if (!oht) { viga('uju'); tekst = 'vara. jõid lihtsalt vett'; tt = 1; } }], ['Puhka', () => M.lopp()]] });
  };
  const ujuS = samm({
    id: 'ujuma', todo: () => o().ujutud ? 'vaata, mis su riietest sai' : M.hoiab ? `uju ${PIKKUS} pikkust: ${o().pikk || 0} tehtud` : o().vees ? 'mine tagasi vette' : 'riided maha ja redelist vette',
    mark: () => M.hoiab || o().ujutud ? null : sees() ? mk(...REDEL, 2.2, 'VETTE') : mk(...ULE, 2.4, 'ÜLE AIA'),
    start() { this.cont(); M.jutt([muu('habe', 'riided jätad kuivale. muidu haiged'), muu('kerb', 'me ei vaata. me filmime')]); },
    cont() { alus(); sukkel.a = 0; ujuK = 0; },
    tick(dt) { const x = o(); if (x.ujutud) return valvur(dt, A); valvur(dt, M.nyyd?.oht ? A + PI : A + PI * .5 + Math.sin(G.t * .4) * .3); P.kiirus = 1; silt(); },
    opts(l) {
      const x = o(); if (x.ujutud) return; roniSisse(l);
      if (!M.hoiab) { if (!M.raagib && lahi(...REDEL, 2)) l.push(op('vette', x.vees ? 'Hüppa tagasi vette' : 'Riided maha ja vette', () => { vette(); G.fx('splash'); G.puff(V(P.sc.x, Y + 1, P.sc.z), 30, 0xbfe8f4, { sp: 4, up: 4, s: .1 }); say('P', uus('vette', ['KÜLM KÜLM KÜLM', 'mu kehaosad kolisid sisse', 'see vesi on isiklik']), 2.4); uju(); })); }
      else l.push(opS('uju', 'Uju edasi', uju), { ...opS('valja', 'Roni välja', () => { o().vees = 0; valjas(); }), lopp: 1 });
    },
    ok: () => !!o().ujutud && !M.raagib && !M.nyyd, skip() { const x = o(); x.ujutud = x.paljas = 1; x.vees = 0; paljaks(); M.lopp(); valjas(); }
  });

  // ---------- 4. the clothes, one piece at a time
  let part = null, partK = 0;
  const partAra = () => { part?.g.removeFromParent(); part = null; };
  const tiikY = () => { const w = W.vesi(...TIIK); return Number.isFinite(w) ? w : maa(...TIIK); };
  const partPilt = (dt, t) => {
    const x = o(); if (!part) { const i = x.puksid ? -1 : x.pv || 0, [X, Z] = i < 0 ? TIIK : PART[i]; if (!W.on(X, Z)) return; const g = new T.Group(), Q = (geo, c, X, Y, Z) => G.mesh(geo, G.mat(c), X, Y, Z, g); Q(new T.SphereGeometry(.24, 9, 7).scale(1, .75, 1.45), 0x8a7050, 0, .26, 0); Q(new T.SphereGeometry(.13, 8, 6), 0x2a6a44, 0, .55, .28); Q(new T.ConeGeometry(.055, .17, 6).rotateX(PI / 2), 0xe0a020, 0, .53, .44); for (const s of [-.08, .08]) Q(new T.BoxGeometry(.04, .14, .04), 0xe0a020, s, .07, 0);
      const pk = new T.Group(), jalg = new T.Group(); kast(pk, SINI, .54, .08, .34, 0, .47, -.06); for (const s of [-.27, .27]) kast(pk, SINI, .07, .36, .24, s, .3, -.06); kast(pk, 0x5a3a20, .56, .03, .05, 0, .52, .09); kast(jalg, SINI, .15, .07, .72, .13, .24, -.55).rotation.x = -.45; W.sulata(pk); W.sulata(jalg); W.sulata(g); g.add(pk, jalg); g.scale.setScalar(1.5); g.position.set(X, maa(X, Z), Z); G.scene.add(g); part = { g, pk, jalg }; }
    const g = part.g; if (x.puksid) { part.pk.visible = false; part.jalg.position.z = 0; partK += dt * .35; const X = TIIK[0] + Math.sin(partK) * 2.5, Z = TIIK[1] + Math.cos(partK) * 1.5; if (g.position.distanceTo(V(X, g.position.y, Z)) > 6) { g.position.x += (X - g.position.x) * Math.min(1, dt * .6); g.position.z += (Z - g.position.z) * Math.min(1, dt * .6); g.position.y = maa(g.position.x, g.position.z) < tiikY() - .1 ? tiikY() - .1 : maa(g.position.x, g.position.z); } else g.position.set(X, tiikY() - .1, Z); g.rotation.y = partK + PI / 2; return; }
    const [X, Z] = PART[x.pv || 0], dx = X - g.position.x, dz = Z - g.position.z, d = Math.hypot(dx, dz);
    if (d > .1) { const s = Math.min(d, 4.5 * dt); g.position.x += dx / d * s; g.position.z += dz / d * s; g.rotation.y = Math.atan2(dx, dz); g.position.y = maa(g.position.x, g.position.z) + Math.abs(Math.sin(t * 14)) * .12; }
    else { g.position.y = maa(X, Z); g.rotation.y += wrap(Math.atan2(P.p.x - X, P.p.z - Z) - g.rotation.y) * Math.min(1, dt * 3) + Math.sin(t * 9) * .01; if ((x.pv || 0) < PART.length - 1 && !P.sc && Math.hypot(P.p.x - X, P.p.z - Z) < 2.8) { x.pv = (x.pv || 0) + 1; M.toon(380, .14, .12, 'sawtooth', 0, 260); M.toon(360, .14, .12, 'sawtooth', .18, 240); G.toast(uus('prääks', ['PRÄÄKS. part ei jaga', 'PRÄÄKS. ta teab mis need püksid maksid', 'PRÄÄKS PRÄÄKS. see oli naer'])); } }
  };
  const partLahi = () => part && Math.hypot(P.p.x - part.g.position.x, P.p.z - part.g.position.z) < 2.6 && (o().pv || 0) == PART.length - 1;
  const rebi = () => { const d = part.g.position, x = P.p.x, z = P.p.z, y = P.p.y, a = Math.atan2(d.x - x, d.z - z), mx = (x + d.x) / 2, mz = (z + d.z) / 2; M.hold({ x, y, z, face: a, vaade: M.vaade([mx + Math.cos(a) * 4.6 - Math.sin(a), y + 2.4, mz - Math.sin(a) * 4.6 - Math.cos(a)], [mx, y + .7, mz], [72, 52]), pose(m, t) { m.torso.rotation.x = -.15 + Math.sin(t * 5) * .08; for (const k of [m.armL, m.armR]) k.rotation.x = -1.15; } }, { out: [x, y, z, a] }); M.kasi({ nimi: 'PART TÕMBAB VASTU', vastu: vead('part') ? .02 : .05, seis(k) { if (part) part.pk.position.z = part.jalg.position.z = -k * .2; }, lopp(ok) { M.lase(); if (!ok && viga('part') < 3) { say('P', 'see lind käib jõusaalis', 2.4); return; } o().puksid = 1; partK = 0; G.fx('smash'); G.add(ok ? 50 : 20, ok ? 'võitsid pardi. ühe sääre jagu' : 'part halastas ühe sääre jagu'); M.jutt([['P', 'KÄTTE. üks säär. täpselt üks'], muu('boge', 'poolteist jalga on paljas, diagnoos: moodne'), muu('euro', 'teine säär läheb tiiki mahakandmisele')]); } }); };
  const harutus = () => M.noel({ nimi: 'HARUTA PAELAD KIIGE KÜLJEST', nupp: 'Tõmba', mitu: 4, vaja: 2, laius: vead('kingad') ? .36 : .26, valja: 'Ära veel', teeb(ok) { G.fx(ok ? 'pick' : 'swing'); }, lopp(h, i, loobus) { if (loobus) return; if (h < 2 && viga('kingad') < 3) return say('P', 'see on meresõlm. kes teist oli meremees', 2.6); o().kingad = 1; G.add(30, 'kingad tagasi, paelad kaheksas sõlmes'); M.jutt([['P', 'kingad on jalas. maailm on jälle pehmem'], muu('kerb', 'riietumise järjekord on sul täiesti vale')]); } });
  const kummardu = () => { const X = PINK[0] - 1.2, Z = PINK[1] + .5, y = maa(X, Z), a = Math.atan2(.85, -.5), out = [P.p.x, P.p.y, P.p.z, P.face]; M.hold({ uj: 'sark', x: X, y, z: Z, face: a, vaade: M.vaade([PINK[0] - .3, y + 2.1, PINK[1] + 3], [PINK[0] - .45, y + .7, PINK[1]], [70, 46]), pose(m, t) { m.torso.rotation.x = .3; for (const k of [m.armL, m.armR]) k.rotation.x = -1.1 - (M.nyyd?.luk > 0 ? .25 : 0); } }, { out }); };
  const koori = () => { kummardu(); M.noel({ nimi: 'KOORI SÄRK SELJAST, ÄRA ÄRATA', nupp: 'Sikuta', mitu: 3, vaja: 2, laius: vead('sark') ? .36 : .26, kiirus: .8, valja: 'Las magab', teeb(ok) { const g = sobrad()[0]; if (ok) M.toon(250, .15, .05, 'sine'); else say(g, uus('unes', ['ei anna. see on mu pidžaama', 'emme veel viis minutit', 'kes mu nabaga mängib']), 2); }, lopp(h, i, loobus) { M.lase(); if (loobus) return; if (h < 2 && viga('sark') < 3) return say('P', 'ta keeras teise külje ja võttis särgi kaasa', 2.6); o().sark = 1; G.fx('pick'); G.add(30, 'särk tagasi, lõhnab nagu sõber'); M.jutt([muu(sobrad()[0]?.id, 'ma nägin und et keegi röövib mind. ilus uni oli'), ['P', 'see särk on nüüd soe ja mitte heas mõttes']]); } }); };
  const tykke = () => (o().kingad ? 1 : 0) + (o().sark ? 1 : 0) + (o().puksid ? 1 : 0);
  const riided = samm({
    id: 'riided', todo: () => !o().varav && sees() ? 'tee värav seestpoolt lahti' : `too riided tagasi: ${tykke()}/3 (${[!o().kingad && 'kingad kiigel', !o().sark && 'särk pingil', !o().puksid && 'püksid pardil'].filter(Boolean).join(', ') || 'koos'})`,
    mark: () => { if (M.nyyd) return null; const x = o(); if (!x.varav && sees()) return mk(VARAV, -5.6, 2.2, 'VÄRAV'); const l = []; if (!x.kingad) l.push([...KIIK, 'KINGAD']); if (!x.sark) l.push([...PINK, 'SÄRK']); if (!x.puksid) l.push([part?.g.position.x ?? PART[x.pv || 0][0], part?.g.position.z ?? PART[x.pv || 0][1], 'PÜKSID']); l.sort((a, b) => Math.hypot(a[0] - P.p.x, a[1] - P.p.z) - Math.hypot(b[0] - P.p.x, b[1] - P.p.z)); return l[0] ? tee(l[0][0], l[0][1], 2.2, l[0][2]) : null; },
    start() { this.cont(); G.toast('PALJAS. riided on pargis laiali', 'huge'); },
    cont() { alus(); partK = 0; const x = o(); x.paljas = 1; },
    tick(dt, t) { valvurAra(); silt(); P.kiirus = 1; partPilt(dt, t); kingadPilt(t); if (!M.nyyd && M.hoiab) M.lase(); },
    opts(l) {
      const x = o(); if (P.sc) return;
      if (!x.varav && sees() && lahi(VARAV, -5.5, 1.8)) l.push(op('varav', 'Tee värav lahti', () => { x.varav = 1; G.fx('clank'); say('P', 'seestpoolt oli lahti kogu aeg. äge', 2.4); }));
      const juures = (q, r) => Math.hypot(P.p.x - q[0], P.p.z - q[1]) < r;
      if (!x.kingad && juures(KIIK, 2.4)) l.push(op('kingad', 'Haruta kingad lahti', harutus));
      if (!x.sark && juures([PINK[0], PINK[1] + .7], 2.4)) l.push(op('sark', 'Koori sõbralt särk', koori));
      if (!x.puksid && partLahi()) l.push(op('part', 'Haara püksisäärest', rebi));
    },
    ok: () => tykke() == 3 && !M.nyyd && !M.raagib, skip() { Object.assign(o(), { varav: 1, kingad: 1, sark: 1, puksid: 1 }); M.lopp(); }
  });
  let kingad = null;
  // the shoes hang by their laces from the top bar of the swing and sway slowly
  const kingadPilt = t => { if (o().kingad || !W.on(...KIIK)) { kingad?.removeFromParent(); kingad = null; return; } if (!kingad) { kingad = new T.Group(); for (const [u, L, a] of [[-.19, 1.05, .5], [.19, 1.4, -.4]]) { const q = new T.Group(); q.position.set(u, -L, 0); q.rotation.set(1.15, a, 0); kast(q, 0, .2, .19, .48, 0, 0, 0, ere(0xf2eee2)); kast(q, 0, .22, .07, .5, 0, -.11, 0, ere(0xe0463a)); W.sulata(q); kingad.add(q); kast(kingad, 0, .025, L, .025, 0, -L / 2, 0, ere(0xf2eee2)).position.x = u; } kingad.position.set(KIIK[0] + .95, maa(...KIIK) + 2.47, 47755); G.scene.add(kingad); } kingad.rotation.x = Math.sin(t * 1.3) * .08; };

  // ---------- 5. home in what there is
  const opel = () => G.autod.find(c => c.id == 'opel');
  const tooOpel = () => { const c = opel(); if (c && !P.car && Math.hypot(c.p.x - AUTO[0], c.p.z - AUTO[1]) > 30) G.kutsu('opel', ...AUTO); };
  const istuAutosse = () => { if (!P.car && opel()) G.autosse(true, opel()); };
  const autoLahi = () => { const c = opel(); return !P.sc && c && (!P.car || G.car === c) && Math.hypot(P.p.x - c.p.x, P.p.z - c.p.z) < 3.6; };
  let kolks = 5;
  const koju = samm({
    id: 'koju', todo: () => !o().rongas ? 'võta basseini äärest ujumisrõngas, muud pole selga panna' : 'mine nii nagu oled Opeli juurde',
    mark: () => { if (M.nyyd) return null; if (!o().rongas) return tee(...lin(...RONGAS), 1.8, 'RÕNGAS'); const c = opel(); return c ? tee(c.p.x, c.p.z, 2.6, 'OPEL') : null; },
    start() { this.cont(); M.jutt([muu('habe', 'püksi asemel on sul üks säär. midagi peab peale panema'), muu('vargas', 'jorr basseini ääres on pardirõngas. su uus riie')]); },
    cont() { alus(); o().paljas = 1; o().varav = 1; kolks = 4; },
    tick(dt) { valvurAra(); partPilt(dt, G.t); tooOpel(); if (o().kodus) istuAutosse(); if (o().rongas && !o().kodus && Math.hypot(P.v.x, P.v.z) > 1 && (kolks -= dt) <= 0) { kolks = 7; M.toon(300, .15, .08, 'sine', 0, 520); say(pick(sobrad()), uus('rongas', ['sa näed välja nagu kallis mänguasi', 'kui keegi küsib, sa oled üritus', 'part vaatab. ta on armunud', 'üks säär, üks särk, üks part. ülikond']), 2.8); } },
    opts(l) {
      const x = o(); if (P.sc) return;
      if (!x.rongas) { if (lahi(...RONGAS, 1.9)) l.push(op('rongas', 'Pane rõngas ümber', () => { x.rongas = 1; G.fx('boing'); G.add(20, 'riides. enam-vähem'); say('P', uus('selga', ['istub nagu valatud', 'ma olen nüüd veesõiduk']), 2.4); })); return; }
      if (!x.kodus && !M.raagib && autoLahi()) l.push(op('autosse', 'Suru end autosse', () => M.vahel({ nimi: 'RÕNGAS EI MAHU UKSEST SISSE', nupud: ['Suru', 'Hinga välja'], mitu: 10, teeb(k) { G.fx('boing'); if (k == .5) say(pick(sobrad()), 'võta rõngas ära. ei, ära võta. palun ära võta', 3); }, lopp() { if (o().kodus) return; o().kodus = 1; istuAutosse(); G.fx('smash'); G.add(50, 'kodu poole, part süles'); M.jutt([['P', 'sees. part ka'], muu('habe', 'järgmine kord ujume päeval. riietega'), muu('boge', 'ei uju me kuskil. ma ei allkirjasta')]); } })));
    },
    ok: () => !!o().kodus && !M.nyyd && !M.raagib, skip() { o().rongas = o().kodus = 1; M.lopp(); }
  });

  G.varu.rapla_ujumine = { lin, valgus: () => eemal(), auto: () => opel(), part: () => part?.g.position };
  return {
    id: 'rapla_ujumine', nimi: 'Öine ujumine',
    sammud: [aedS, hiili, ujuS, riided, koju],
    lopp() {
      // whatever he stood in, he comes out on dry ground, dressed
      M.kinni(); silt(); vottaMaha(); sargita(); if (riietatud && G.S.alasti) G.alasti(false); riietatud = false; valvurAra(); partAra(); kingad?.removeFromParent(); kingad = null; pink?.removeFromParent(); pink = null; sein([]);
      if (B) { B.g.removeFromParent(); B.g.traverse(q => q.geometry?.dispose()); B = null; } eel = null; P.kiirus = 1; G.varu.rahu = G.varu.kellSeis = false;
    }
  };
});
