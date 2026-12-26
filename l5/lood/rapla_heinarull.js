// "Heinapalli ralli": draw a straw for a bale, roll it to the line, race farmer Aadu and a friend through gates, over a ditch and round a sleeping dog, then again with a friend wrapped inside the bale, to Aadu's sauna.
// S.lugu.o: { kuiv: 0|1 straw drawn, b: [u, v, h] own bale on the way to the line, k1/k2: lost tries, v1/v2: heat won, kile: friend wrapped, lahti: unwrapped, leil: steam done }. The race itself is never saved: after continuing one takes hold of the bale again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, W, P, V, mat, mesh, scene, clamp, wrap, pick, add, toast, puff } = G, say = M.say, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, hypot, atan2 } = Math, o = () => (G.S.lugu?.o || {});
  const kord = (k, n, t) => { const q = o().makstud ||= {}; if (q[k]) return toast(t); q[k] = 1; add(n, t); };
  const OMA = { habe: 'Torja', kerb: 'Kerbi', euro: 'Kaki', vargas: 'Alxi', boge: 'Boge', geg: 'Gregi' }, NIMI = { habe: 'Torja', boge: 'Boge', vargas: 'Alx', euro: 'Kak', kerb: 'Kerb' }, riv = () => G.who == 'vargas' ? 'euro' : 'vargas', sees = () => G.who == 'kerb' ? 'boge' : 'kerb';
  const muu = (k, t, t2) => k != G.who ? [k, t] : t2 === 0 ? null : [['habe', 'euro', 'boge', 'vargas', 'kerb'].find(q => q != G.who && q != sees()), t2 || t];
  const op = (id, l, fn, lisa) => ({ ...G.op('hr:' + id, l, fn), ...lisa }), sop = (id, l, fn, lisa) => op(id, l, fn, { sc: 1, ...lisa });
  // the course: u metres east along the field, v metres south of the middle line
  const X0 = 2858, Z0 = 45975, X = u => X0 + u, Z = v => Z0 + v, maa = (u, v) => W.on(X(u), Z(v)) ? W.ground(X(u), Z(v)) : P.p.y, wp = (u, v, h = 0) => V(X(u), maa(u, v) + h, Z(v)), mk = (u, v, t, h = 2.2) => [X(u), maa(u, v) + h, Z(v), t];
  const PU = () => P.p.x - X0, PV = () => P.p.z - Z0, ligi = (u, v, r) => !P.car && !P.sc && hypot(PU() - u, PV() - v) < r, naha = () => W.on(X(0), Z(0)) && W.on(X(155), Z(0));
  const LOPP = 147, KRAAV = 83, SILD = -8, KOER = [108, 0], VARAVAD = [[28, 3], [58, -5], [128, 2]], TALU = [-7, -7], VIRN = [-11, 13], KILE = [1, 9.5], PALL = [149, 0], R = .8;

  // ---------- props
  const mm = {}, asi = (k, u, v, tee) => { if (!mm[k]) { const g = new T.Group(); tee(g); W.sulata(g); g.position.copy(wp(u, v)); scene.add(g); mm[k] = g; } return mm[k]; }, ara = k => { mm[k]?.removeFromParent(); delete mm[k]; };
  const sk = {}, sein = (k, x, y, z, w, l, face = 0) => { const q = sk[k] ||= { p: V(), v: 0, liik: 'sein' }; q.p.set(x, y, z); Object.assign(q, { w, l, face }); W.liikuv.add(q); }, seinAra = k => { if (sk[k]) { W.liikuv.delete(sk[k]); delete sk[k]; } };
  const SEINAD = [[...VIRN, .65, 2.5], [KOER[0] + .05, KOER[1], 1.3, .5], [LOPP, -10.8, .08, 2.35], [LOPP, 10.8, .08, 2.35], [162.2, 0, .13, 3], [160, -3, 2.2, .11], [160, 3, 2.2, .11], [161.4, -.8, .4, 1.8], [161, 2.1, .45, .45], [156, -6, .8, .8], [157.7, 6, .85, .5]];
  const seinad = () => { if (!mm.rada) return; SEINAD.forEach(([u, v, w, l], i) => sk[i] || sein(i, X(u), maa(u, v), Z(v), w, l)); for (const k of ['a', 'r', 'oma']) { const g = mm[k]; if (g && !S && !(k == 'oma' && oma)) sein(k, g.position.x, g.position.y - R, g.position.z, .68, R, g.rotation.y); else seinAra(k); } };
  const kast = (g, w, h, d, c, x, y, z) => mesh(new T.BoxGeometry(w, h, d), mat(c), x, y, z, g), pulk = (g, x, y, z, r, h, c) => mesh(new T.CylinderGeometry(r, r, h, 7), mat(c), x, y, z, g);
  const silt = (g, txt, w, h, x, y, z, ry = -H2) => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const q = c.getContext('2d'); q.fillStyle = '#f4ead2'; q.fillRect(0, 0, 256, 64); q.fillStyle = '#4a2a1a'; q.font = '700 36px "Lilita One","Arial Black",sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(txt, 128, 34, 240); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); };
  // one group for everything standing on the course: the line, gates, the ditch with its bridge, the finish, the sauna yard
  const rada = () => {
    if (mm.rada || !naha()) return; const g = new T.Group(), y = (u, v) => maa(u, v), tulp = (u, v, c, h = 1.8) => { pulk(g, X(u), y(u, v) + h / 2, Z(v), .09, h, 0x7a5a3a); kast(g, .06, .4, .7, c, X(u), y(u, v) + h - .2, Z(v) + .38); };
    for (let v = -9; v <= 9; v += 1) kast(g, .35, .04, .55, v & 1 ? 0xf4efe2 : 0xc2413a, X(0), y(0, v) + .03, Z(v)); silt(g, 'START', 2.6, .65, X(0), y(0, -10) + 1.9, Z(-10)); tulp(0, -10, 0xc2413a, 2.3);
    VARAVAD.forEach(([u, v], i) => { tulp(u, v - 3.6, 0xf2b92a); tulp(u, v + 3.6, 0xf2b92a); silt(g, 'VÄRAV ' + (i + 1), 1.8, .45, X(u), y(u, v + 3.6) + 2.3, Z(v + 3.6)); });
    for (let v = -15; v <= 15; v += 2) { if (abs(v - SILD) < 2.4) continue; kast(g, 2.2, .06, 2.05, 0x2f4a55, X(KRAAV), y(KRAAV, v) + .05, Z(v)); for (const s of [-1.3, 1.3]) kast(g, .45, .22, 2.05, 0x5a4330, X(KRAAV + s), y(KRAAV + s, v) + .06, Z(v)); }
    for (let i = 0; i < 6; i++) kast(g, 3.6, .1, .6, i & 1 ? 0xa9804e : 0x96703f, X(KRAAV), y(KRAAV, SILD) + .1, Z(SILD - 1.8 + i * .72)); silt(g, 'MURI MAGAB', 2.2, .55, X(KOER[0] + 1), y(KOER[0] + 1, KOER[1] - 2.6) + 1.3, Z(KOER[1] - 2.6)); tulp(KOER[0] + 1.1, KOER[1] - 2.6, 0x7a5a3a, 1); silt(g, 'SILD', 1.4, .4, X(KRAAV - 2), y(KRAAV, SILD - 3) + 1.3, Z(SILD - 3)); tulp(KRAAV - 2, SILD - 3, 0x3f7a4a, 1.3);
    for (const v of [-8, 8]) tulp(LOPP, v, 0xc2413a, 3); kast(g, .12, .12, 16, 0x7a5a3a, X(LOPP), y(LOPP, 0) + 3, Z(0)); silt(g, 'AADU SAUN', 4, .9, X(LOPP - .1), y(LOPP, 0) + 3.55, Z(0));
    // the yard: fence, an open-fronted sauna with a stove and a bench, a tub and a woodpile
    for (let v = -12; v <= 12; v += 2.4) if (abs(v) > 8.5) kast(g, .1, 1, 2.3, 0x8a6a48, X(LOPP), y(LOPP, v) + .5, Z(v));
    const b = y(160, 0); kast(g, 4.6, .16, 6, 0x6a4a30, X(160), b + .05, Z(0)); kast(g, .25, 2.7, 6, 0x8a5a34, X(162.2), b + 1.4, Z(0)); for (const s of [-3, 3]) kast(g, 4.4, 2.7, .22, 0x7a4e2e, X(160), b + 1.4, Z(s)); kast(g, 5.4, .2, 7, 0x3a3f44, X(160), b + 2.9, Z(0)); pulk(g, X(161), b + 3.6, Z(2), .2, 1.4, 0x222226);
    kast(g, .8, .14, 3.6, 0xc8a070, X(161.4), b + .62, Z(-.8)); kast(g, .9, .9, .9, 0x2a2a2e, X(161), b + .55, Z(2.1)); for (let i = 0; i < 7; i++) kast(g, .24, .18, .24, 0x8a8880, X(160.8 + (i % 3) * .2), b + 1.08 + (i % 2) * .08, Z(1.85 + (i % 4) * .17));
    pulk(g, X(156), y(156, -6) + .5, Z(-6), .85, 1, 0x7a5a3a); pulk(g, X(156), y(156, -6) + 1.02, Z(-6), .72, .04, 0x4a7a90); for (let i = 0; i < 15; i++) pulk(g, X(157 + (i % 5) * .34), y(157, 6) + .18 + (i / 5 | 0) * .3, Z(6), .16, 1, 0xb08a58).rotation.x = H2;
    const helk = (c, w, h, d, x, y, z) => mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: c }), x, y, z, g); helk(0xffd27a, .22, .3, .22, X(159), b + 2.6, Z(0)); helk(0xff7a2a, .06, .3, .5, X(160.53), b + .55, Z(2.1));
    W.sulata(g); scene.add(g); mm.rada = g;
  };
  // the stack of wrapped bales beside the farmer
  const virn = () => asi('virn', ...VIRN, g => { for (const [x, y, z] of [[0, R, 0], [0, R, 1.7], [0, R, -1.7], [0, R + 1.35, .85], [0, R + 1.35, -.85]]) mesh(new T.CylinderGeometry(R, R, 1.3, 14).rotateZ(H2), mat(0xc9a648), x, y, z, g); });
  // ---------- a bale: the outer group turns, the inner rolls about the axle
  const pall = (k, c = 0xd8b450) => {
    if (mm[k]?.userData.c === c) return mm[k]; ara(k); const g = new T.Group(), veer = new T.Group(); mesh(new T.CylinderGeometry(R, R, 1.3, 18).rotateZ(H2), mat(c), 0, 0, 0, veer);
    for (const x of [-.66, .66]) for (const r of [.25, .52]) mesh(new T.TorusGeometry(r, .035, 5, 16).rotateY(H2), mat(0x9a7a2e), x, 0, 0, veer); for (let i = 0; i < 4; i++) { const a = i * H2; kast(veer, 1.32, .07, .12, i ? 0x9a7a2e : 0xc2413a, 0, sin(a) * R, cos(a) * R).rotation.x = -a; }
    W.sulata(veer); g.add(veer); g.userData.veer = veer; g.userData.c = c; scene.add(g); mm[k] = g; return g;
  };
  // b: { u, v, h heading from east towards south, s speed, r roll }
  const sea = (k, b, c) => { const g = pall(k, c); g.position.copy(wp(b.u, b.v, R + (b.hop || 0))); g.rotation.y = H2 - b.h; g.userData.veer.rotation.x = b.r || 0; };
  const uus = (u, v) => ({ u, v, h: 0, s: 0, r: 0 });

  // ---------- the farmer and the dog
  let aadu = null;
  const talu = () => { if (aadu && M.rahvas.includes(aadu)) return; if (!naha()) return; aadu = M.inimene({ x: X(TALU[0]), z: Z(TALU[1]), y: maa(...TALU), a: -H2, nimi: 'peremees Aadu', look: { age: 61, top: 0x556b2f, pyksid: 0x2c3440, hair: 0xb8b4ac, hairStyle: 'short', belly: 1.1, beard: true, stache: true } }); };
  const panAadu = (u, v, face, kumm = 0) => { if (!aadu) return; aadu.ise = face !== null; aadu.p.set(X(u), maa(u, v), Z(v)); if (face !== null) aadu.g.rotation.set(kumm, face, 0, 'YXZ'); else aadu.g.rotation.x = 0; };
  let koeraT = 0;
  const koer = dt => {
    if (!mm.rada) return; const g = asi('koer', ...KOER, g => { const c = 0x8a5a30; kast(g, .9, .34, .46, c, 0, .18, 0); kast(g, .34, .28, .3, c, .56, .18, .06); kast(g, .18, .14, .18, 0xe8d8b8, .78, .13, .06); kast(g, .07, .07, .07, 0x141414, .9, .14, .06); for (const s of [-.1, .2]) kast(g, .1, .2, .08, 0x5a3a1c, .52, .32, s); kast(g, .5, .09, .09, c, -.6, .1, .2).rotation.y = .7; for (const s of [-.2, .28]) kast(g, .4, .1, .11, 0xe8d8b8, .42, .05, s); });
    koeraT = max(0, koeraT - dt); g.scale.set(1.5, 1.5 * (1 + sin(G.t * 1.6) * .06 + (koeraT > 0 ? .7 : 0)), 1.5);
  };
  const zzz = () => { if (mm.koer && hypot(PU() - KOER[0], PV() - KOER[1]) < 25 && Math.random() < .004) say({ g: mm.koer, p: mm.koer.position, jutt: 1 }, 'zzz', 1.6); };

  // ---------- the small board of the race
  let hud = null, stiil = null;
  const tahvel = html => { if (!html) { hud?.remove(); hud = null; document.body.classList.remove('hr-s'); return; } if (!stiil) { stiil = M.el('style', 'hrS', document.head); stiil.textContent = '#hrH{position:fixed;left:50%;top:calc(116px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:2;pointer-events:none;background:#241811d8;color:#fff6df;border-radius:10px;padding:6px 12px;font:700 14px/1.35 "PT Sans",Arial,sans-serif;text-align:center;white-space:nowrap}#hrH b{font:400 20px "Lilita One","Arial Black",sans-serif;color:#ffd23f}#hrH i{display:block;width:170px;height:8px;background:#5b4a3a;margin:3px auto 0;border-radius:4px;overflow:hidden}#hrH u{display:block;height:100%}body.hr-s #todo,body.hr-s #tags,body.hr-s #lipud small{display:none!important}body.hr-s #toasts{top:calc(184px + env(safe-area-inset-top,0px))!important}body.hr-s #toasts div:nth-child(n+3){display:none}body:not(.playing) #hrH{display:none}@media(orientation:landscape) and (max-height:500px){#hrH{left:calc(12px + env(safe-area-inset-left,0px));top:calc(42px + env(safe-area-inset-top,0px));transform:none;padding:4px 10px;font-size:12px}body.hr-s #toasts{top:120px!important;max-width:30vw!important}}'; } hud ||= M.el('div', 'hrH'); document.body.classList.add('hr-s'); if (hud.dataset.h !== html) { hud.dataset.h = html; hud.innerHTML = html; } };

  // ---------- pushing a bale: the stick or W A S D, it keeps going and turns slowly
  let oma = null, hoog = 0, lukk = 0;
  const vaade = () => { let a = null, px = null; return (c, dt) => { const b = oma || (px ||= uus(PU(), PV())); if (a === null) a = b.h; a += wrap(b.h - a) * min(1, dt * 3); const kits = c.aspect < 1, d = kits ? 7 : 6.2, u = b.u - cos(a) * d, v = b.v - sin(a) * d; c.position.copy(wp(u, v, kits ? 6 : 5)); c.lookAt(X(b.u + cos(a) * 4), maa(b.u, b.v) + .7, Z(b.v + sin(a) * 4)); c.rotateZ(sin(G.t * .8) * M.purju() * .07); const f = kits ? 70 : 54; if (abs(c.fov - f) > .1) { c.fov = f; c.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3; }; };
  const haara = b => { oma = b; hoog = 0; lukk = 0; G.fx('pick'); const out = () => [X(oma.u - cos(oma.h) * 1.9), maa(oma.u, oma.v), Z(oma.v - sin(oma.h) * 1.9), H2 - oma.h]; const u = b.u - cos(b.h) * 1.35, v = b.v - sin(b.h) * 1.35; M.hold({ paat: S ? 1 : 0, x: X(u), y: maa(u, v), z: Z(v), face: H2 - b.h, out: out(), pose: (m, t) => { G.pose(m, t, lukk > 0 ? 0 : min(3, abs(oma?.s || 0))); m.torso.rotation.x = .5; for (const q of [m.armL, m.armR]) q.rotation.set(-1.55, 0, 0); }, vaade: vaade() }); };
  const lahku = () => { M.lase(); oma = null; tahvel(); };
  // one frame of the own bale: the man goes along behind it
  const veere = (dt, raske) => {
    const b = oma, iy = G.inp.y, ix = G.inp.x, mx = raske ? 6 : 6.5, ak = raske ? 2.1 : 2.8; lukk = max(0, lukk - dt); hoog = max(0, hoog - dt);
    if (lukk <= 0) { if (iy > .15) b.s = min(mx, b.s + iy * ak * dt * (b.s > mx - 1 ? .5 : 1)); else if (iy < -.15) b.s = max(-1.2, b.s + iy * 3 * dt); else b.s -= b.s * min(1, dt * .12); b.h += clamp(ix, -1, 1) * dt * (raske ? .75 : .95) / (1 + abs(b.s) * .12); b.h += sin(G.t * 1.3) * M.purju() * .12 * dt * min(1, abs(b.s)); } else b.s = 0;
    b.u += cos(b.h) * b.s * dt; b.v += sin(b.h) * b.s * dt; b.r += b.s * dt / R; if (b.u < -20) b.u = -20, b.s = 0; if (b.u > 152) b.u = 152, b.s = 0; if (abs(b.v) > 15) { b.v = clamp(b.v, -15, 15); b.s *= .9; b.h += wrap((b.v > 0 ? -.35 : .35) - b.h) * min(1, dt * 1.5); }
    if (b.hop !== undefined) { b.hopT += dt; b.hop = max(0, sin(b.hopT * 3.6) * .9); if (b.hopT > .87) delete b.hop; }
    if (P.sc) { const u = b.u - cos(b.h) * 1.35, v = b.v - sin(b.h) * 1.35; Object.assign(P.sc, { x: X(u), y: maa(u, v), z: Z(v), face: H2 - b.h, out: [X(b.u - cos(b.h) * 1.9), maa(b.u, b.v), Z(b.v - sin(b.h) * 1.9), H2 - b.h] }); }
  };
  const tukk = () => { if (!oma || lukk > 0 || hoog > 0) return; hoog = 2.6; if (G.S.drunk > 40 && Math.random() < .25) { oma.s *= .6; G.fx('hit'); say('P', pick(['ma lükkasin õhku', 'põlv läks eraldi', 'see oli mu nägu, mitte pall']), 1.6); return; } oma.s = min(7, max(0, oma.s) + 1.4); G.fx('swing'); puff(wp(oma.u - cos(oma.h), oma.v - sin(oma.h), .3), 8, 0xd8b450, { sp: 1.2, up: 1.4, s: .06 }); };

  // ---------- the race
  const TEED = { aadu: [[0, -4], [28, 1], [58, -6], [76, -8], [90, -8], [108, -5], [128, 0], [152, -3]], riv: [[0, 4], [28, 4.5], [58, -2.5], [72, 3], [82, 4], [90, 2], [108, 4.5], [128, 3], [152, 4.5]] };
  const rajal = (l, d) => { for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [c, e] = l[i], n = hypot(c - a, e - b); if (d <= n || i == l.length - 1) { const k = min(1, d / n); return [a + (c - a) * k, b + (e - b) * k, atan2(e - b, c - a)]; } d -= n; } };
  let S = null;
  const RIVI = { u: 0, v: 0 }, teine = () => S ? S.r : { ...uus(1, 4) }, kolmas = () => S ? S.a : { ...uus(1, -4) };
  const rival = () => { const g = G.ALL[riv()]; if (!g || !naha()) return; if (!g.own?.hr) { M.laval(g, { x: X(-1), z: Z(4), y: maa(-1, 4), face: H2, pose: (m, t) => { const b = teine(), u = b.u - cos(b.h) * 1.3, v = b.v - sin(b.h) * 1.3, f = H2 - b.h; G.pose(m, t, S && S.t > 0 ? b.s : 0); m.torso.rotation.x = .5; for (const q of [m.armL, m.armR]) q.rotation.set(-1.5, 0, 0); if (b.kraav > 0) { m.torso.rotation.x = 1.3; m.head.rotation.z = sin(t * 9) * .3; } g.p.set(X(u), maa(u, v), Z(v)); g.face = f; m.g.position.copy(g.p); m.g.rotation.set(0, f, 0); } }); g.own.hr = 1; } };
  // the friends who do not push wait at the sauna and cheer
  const pealt = () => { let i = 0; for (const id of Object.keys(NIMI)) { if (id == G.who || id == riv() || id == sees() && o().alusKile && !o().lahti) continue; const g = G.ALL[id], v = -10.5 + (i++) * 1.9; if (!g || g.own?.hr || g.own?.kile) continue; M.laval(g, { x: X(150), z: Z(v), y: maa(150, v), face: -H2, pose: (m, t) => { if (S && S.a.u > 100) G.cheer(m, t); } }); g.own.hr = 1; } };
  // the friend in the wrap: feet in one end, head and arms out of the other, going round with the bale
  const Q = new T.Quaternion(), Q2 = new T.Quaternion(), EY = V(0, 1, 0), EX = V(1, 0, 0), EZ = V(0, 0, 1);
  const kilepall = () => S?.k == 2 ? oma || S.p : oma && o().kile ? oma : o().sai2 ? uus(...PALL) : { ...uus(...(o().kile ? [1, 0] : KILE)) };
  const soitja = () => {
    const g = G.ALL[sees()]; if (!g || !naha() || o().lahti) return; if (g.own?.kile) return; if (g.own?.hr) M.vabaks(g); M.laval(g, { x: X(KILE[0]), z: Z(KILE[1] + 2), y: maa(...KILE), face: PI, pose: (m, t) => {
      if (!o().kile) { g.p.set(X(KILE[0] - 1.6), maa(KILE[0] - 1.6, KILE[1]), Z(KILE[1])); g.face = -H2; m.g.position.copy(g.p); m.g.rotation.set(0, -H2, 0); G.pose(m, t, 0); return; }
      const b = kilepall(), yaw = H2 - b.h, c = wp(b.u, b.v, R + (b.hop || 0)), ax = V(cos(yaw), 0, -sin(yaw)); G.pose(m, t, 0); m.g.scale.setScalar(1.35); m.armL.rotation.set(-2.4 + sin(t * 7) * .5, 0, 1); m.armR.rotation.set(-2.4 - sin(t * 6) * .5, 0, -1);
      Q.setFromAxisAngle(EY, yaw).multiply(Q2.setFromAxisAngle(EX, b.r || 0)).multiply(Q2.setFromAxisAngle(EZ, -H2)); m.g.quaternion.copy(Q); m.g.position.copy(c).addScaledVector(ax, -.9); g.p.copy(m.g.position); g.face = yaw; } }); g.own.kile = 1;
  };
  const valjaKilest = g => { M.vabaks(g); g.m.g.scale.setScalar(1); g.m.g.rotation.set(0, 0, 0); };
  const sinuPall = k => sea('oma', k, o().kile && !o().lahti ? 0xdfe6da : o().kuiv ? 0xd8b450 : 0x9a8438);

  const alustaSoit = k => {
    const q = o(), kat = q['k' + k] || 0, b = uus(1, 0); S = { k, t: -3.2, pea: .05, a: { ...uus(1, -4), d: 0 }, r: { ...uus(1, 4), d: 0 }, p: b, vr: 0, sild: 0, kraav: 0, kat, ut: 1, hyyd: 3 }; G.setHand(null); haara(b); G.fx('pick'); toast(k == 1 ? 'PALLID STARDIS' : 'TEINE SÕIT. MEES SEES', 'huge');
  };
  const tagasi = () => { M.pime(1, 'traktor veab pallid tagasi'); G.hiljem(1.3, () => { G.tele(X(-2), Z(0), H2); M.pime(0); }); };
  const lopetaSoit = voit => {
    const q = o(), k = S.k; S = null; lahku(); G.save();
    if (voit) { q['v' + k] = 1; q['sai' + k] = 1; G.fx('cash'); add(k == 1 ? 60 : 90, k == 1 ? 'lükkasid heinaga üle pensionäri' : 'vedasid sõbra heina sees sauna'); toast('ENNE SIND POLE SIIN KEEGI', 'huge'); if (k == 1) tagasi(); }
    else if (!q['k' + k]) { q['k' + k] = 1; G.fx('hit'); toast('AADU SAUNAS ENNE. UUS KATSE', 'huge'); M.jutt([[aadu, 'see oli proov. ma ka ei lugenud'], muu('habe', 'veel kord. nüüd silmad lahti')]); tagasi(); }
    else { q['k' + k]++; q['v' + k] = 0; q['sai' + k] = 1; G.fx('hit'); toast('KAOTASID KAKS KORDA. SEE ON KA TULEMUS', 'huge'); add(20, 'jõudsid kohale, millalgi'); if (k == 2) G.tele(X(152), Z(0), -H2); else tagasi(); }
    G.save();
  };
  const bot = (b, l, v, dt) => {
    if (b.kraav > 0) { b.kraav -= dt; b.s = 0; return; } const [pu, pv] = rajal(l, b.d); b.s = v; b.d += v * dt; const [u, w, h] = rajal(l, b.d); b.u = u; b.v = w + sin(b.d * .11) * .5; b.h += wrap(h - b.h) * min(1, dt * 3); b.r += v * dt / R;
  };
  const soit = dt => {
    const k = S.k, b = oma, ko = S.kat ? .84 : 1; if (!b) return; if (!M.hoiab) { S = null; oma = null; return tahvel(); }
    if (S.t < 0) { S.t += dt; tahvel(`<b>${S.t < -2.2 ? '3' : S.t < -1.1 ? '2' : S.t < 0 ? '1' : 'LÜKKA'}</b><br>pulk või W A S D`); b.s = 0; return; }
    S.t += dt; const eu = b.u, ev = b.v; veere(dt, k == 2 || !o().kuiv); if (S.t < .1) G.fx('big');
    const ligidal = q => clamp((b.u - q.u) * .06, -.5, k == 1 ? 1.2 : .6); bot(S.a, TEED.aadu, ((k == 1 ? 4.7 : 4) + ligidal(S.a)) * ko, dt); const oli = S.r.u; bot(S.r, TEED.riv, ((k == 1 ? 4.2 : 3.6) + ligidal(S.r)) * ko, dt); if (oli < KRAAV - 1.5 && S.r.u >= KRAAV - 1.5) { S.r.kraav = 4.5; G.fx('splash'); say(riv(), pick([riv() == 'vargas' ? 'jorr ma olen kraavis' : 'ma olen kraavis', 'kraav tuli mulle vastu', 'see vesi on pruun ja mina ka']), 2.6); }
    // gates
    VARAVAD.forEach(([u, v]) => { if (eu < u && b.u >= u) { if (abs(b.v - v) < 3.7) { G.fx('pick'); kord(k + 'v' + u, 10, 'värav'); } else { b.s *= .35; G.fx('hit'); say(aadu, pick(['VÄRAV OLI SEAL', 'mööda. nagu su isa', 'see on põld, mitte vabadus']), 2); } } });
    // the ditch: fast enough to hop over it, or the bridge
    if ((eu < KRAAV - 1.3 && b.u >= KRAAV - 1.3) || (eu > KRAAV + 1.3 && b.u <= KRAAV + 1.3)) { if (abs(b.v - SILD) < 2.5) say('P', 'sild. nagu vanainimene', 1.6); else if (b.s > 3.6 || S.kraav >= 2 && b.s > 1) { b.hop = 0; b.hopT = 0; G.fx('boing'); kord(k + 'kraav', 15, 'hüppasid heinaga üle kraavi'); } else { S.kraav++; b.u = KRAAV - 6; b.v = ev; b.s = 0; b.h = 0; lukk = 1.6; G.fx('splash'); puff(wp(KRAAV, b.v, .3), 30, 0x8a7a50, { sp: 2.5, up: 3, s: .09 }); toast(S.kraav >= 2 ? 'KRAAVIS. nüüd aitab igasugune hoog' : 'KRAAVIS. võta hoogu v mine sillalt', 'bad'); } }
    // the sleeping dog: the bale stops short of it, always
    { const du = b.u - KOER[0], dv = b.v - KOER[1], d = hypot(du, dv); if (d < 2.4) { b.u = KOER[0] + du / (d || 1) * 2.4; b.v = KOER[1] + (d ? dv / d : 1) * 2.4; if (b.s > .5) { b.s = -.8; lukk = .9; koeraT = 2.5; G.fx('hit'); say({ g: mm.koer, p: mm.koer.position, jutt: 1 }, 'AUH', 1.4); say(aadu, pick(['ÄRA MURIT ÄRATA', 'ta magab. ta töötab öösel', 'Murist mööda, mitte Muri poole']), 2); } } }
    for (const q of [S.a, S.r]) { const du = b.u - q.u, dv = b.v - q.v, d = hypot(du, dv); if (d < 1.55 && d > .01) { b.u += du / d * (1.55 - d); b.v += dv / d * (1.55 - d); b.s *= 1 - dt * 2; if (Math.random() < dt * 3) G.fx('hit'); } }
    // the passenger
    if (k == 2) {
      const enne = S.pea; S.pea = clamp(S.pea + (abs(b.s) > 4.8 ? (abs(b.s) - 4.8) * .11 : -.09) * dt + abs(G.inp.x) * max(0, b.s - 3.1) * .02 * dt, 0, 1);
      if (enne < .65 && S.pea >= .65) say(sees(), pick(['AEGLASEMALT', 'mu supp on tõusmas', 'maailm käib ringi ja mina ka']), 2.2);
      if (S.pea >= 1) { S.pea = .35; lukk = 2; b.s = 0; G.fx('splash'); puff(wp(b.u, b.v, R + .4), 26, 0x9ac23a, { sp: 2, up: 2, s: .08 }); say(sees(), 'KETIN. ära lükka, ma ketin', 2.6); toast('SÕITJA KETTIS. pall seisab', 'bad'); }
      if ((S.hyyd -= dt) < 0) { S.hyyd = 5 + Math.random() * 3; say(sees(), pick(['vasakule. ei, teine vasak', 'ma näen ainult taevast ja siis mulda', 'kus me oleme v', 'kile lõhnab nagu uus auto', 'ma olen silo nüüd', 'ütle mu emale et ma hapnen']), 2.2); }
    }
    const pst = u => Math.round(clamp(u / LOPP, 0, 1) * 100), x = S.pea; tahvel(`<b>${k}. sõit</b> · sina ${pst(b.u)}% · Aadu ${pst(S.a.u)}% · ${NIMI[riv()]} ${pst(S.r.u)}%` + (k == 2 ? `<br>${NIMI[sees()]} süda läigib<i><u style="width:${Math.round(x * 100)}%;background:${x > .65 ? '#c2413a' : '#9ac23a'}"></u></i>` : ''));
    if (b.u >= LOPP) return lopetaSoit(1); if (S.a.u >= LOPP || S.r.u >= LOPP) return lopetaSoit(0);
  };
  const seis = () => { if (S) { sea('oma', oma, o().kile ? 0xdfe6da : o().kuiv ? 0xd8b450 : 0x9a8438); sea('a', S.a, 0xc9a648); sea('r', S.r, 0xd0b860); panAadu(S.a.u - cos(S.a.h) * 1.3, S.a.v - sin(S.a.h) * 1.3, H2 - S.a.h, .4); } };
  const soiduNupud = l => { l.push(sop('hoog', 'Anna hoogu', tukk, hoog > 0 || S && S.t < 0 ? { jahtub: 1 } : {}), sop('pidur', 'Pidurda', () => { if (oma) { oma.s *= .45; G.fx('skid'); } }), sop('lahti', 'Lase pallist lahti', () => { S = null; lahku(); }, { lopp: 1 })); };

  // ---------- every step
  const tikk = (dt, t) => {
    M.tick(dt, t); if (!G.S.lugu || !naha()) return; rada(); virn(); talu(); koer(dt); seinad(); zzz(); rival(); pealt(); const q = o(), n = G.lugu.nyyd?.id;
    if (q.alusKile) soitja();
    if (S) { soit(dt); if (S) seis(); return; }
    if (hud) tahvel();
    const ots = n == 'saun' || q.sai2; if (n != 'veere') { sea('a', uus(...(ots ? [149, -5] : [1, -4])), 0xc9a648); sea('r', uus(...(ots ? [149, 5] : [1, 4])), 0xd0b860); }
    if (n == 'saun') { if (!q.leil) panAadu(154, -3, null); } else panAadu(...(q.kuiv !== undefined && n != 'loos' ? [-2, -7] : TALU), null);
  };
  const samm = s => ({ ...s, cont() { G.varu.rahu = true; S = null; oma = null; s.cont?.(); }, start() { G.varu.rahu = true; s.start?.(); }, tick(dt, t) { tikk(dt, t); s.tick?.(dt, t); }, opts(l) { if (S) return soiduNupud(l); if (M.opts(l)) { if (M.nyyd?.nimi == 'vahel') Object.assign(l[l.length - 1 - M.nyyd.v], { pea: 1, kohe: 1 }); return; } if (M.raagib && s.id == 'kihl') return; soidaSinna(l); s.opts?.(l); }, ok: () => !S && !M.nyyd && !M.raagib && s.ok() });
  const soidaSinna = l => { if (!P.sc && !(P.car && hypot(PU(), PV()) < 40) && hypot(PU() - 70, PV()) > 130) l.push(op('soida', 'Sõida põllule', () => G.kiirsoit(X(-12), Z(18), H2)?.then(() => { if (P.car) G.autost(); }))); };

  // ---------- 1. the bet
  const kihl = samm({
    id: 'kihl', todo: () => M.raagib ? 'kuula peremees Aadut' : 'mine põllul peremees Aadu juurde', mark: () => M.raagib ? null : mk(...TALU, 'PEREMEES AADU'),
    opts(l) { if (!o().kihl && ligi(...TALU, 3.5)) l.unshift(op('kihl', 'Küsi mis siin toimub', () => M.jutt([[aadu, 'mu rullid. mu põld. mu saun seal otsas'], ['P', 'ja meie'], [aadu, 'teie lükkate. kaotaja kütab sauna ja küürib mu selga'], muu('habe', 'ainult selga v'), [aadu, 'ma olen 61. kõik muu on ka selg'], muu('vargas', 'jorr mis võitja saab', 'mis võitja saab'), [aadu, 'võitja viskab leili. ja saab raha, natuke'], muu('euro', 'kirja ma selle ei pane'), muu('boge', 'ma pigem kirjutan talle surmatunnistuse ära')], () => { o().kihl = 1; G.save(); }))); },
    ok: () => !!o().kihl, skip() { o().kihl = 1; }
  });

  // ---------- 2. straws for the bales
  const tombaKors = () => M.noel({ nimi: 'TÕMBA KÕRT: roheline on kuiv rull', nupp: 'Tõmba', mitu: 1, laius: .3, kiirus: 1, valja: 'Pane kõrs tagasi', lopp(h, n, katki) { if (katki) return; o().kuiv = h ? 1 : 0; G.fx('pick'); M.jutt(h ? [['P', 'kuiv rull. kerge nagu mu südametunnistus'], [aadu, 'esimene kord elus vedas v']] : [['P', 'see on märg. see kaalub nagu lehm'], [aadu, 'see on lehma alt. ta on soe veel']]); G.save(); } });
  const loos = samm({
    id: 'loos', todo: () => M.nyyd ? 'vajuta rohelises' : 'loosi rull: tõmba Aadu peost kõrs', mark: () => M.nyyd || o().kuiv !== undefined ? null : mk(...TALU, 'KÕRRED'),
    opts(l) { if (o().kuiv === undefined && ligi(...TALU, 3.5)) l.unshift(op('kors', 'Tõmba kõrs', tombaKors)); },
    ok: () => o().kuiv !== undefined, skip() { o().kuiv = 1; M.lopp(); }
  });

  // ---------- 3. roll the own bale to the line
  const ALG = () => o().b || [-13, 7, 0];
  let pb = null, salvT = 0;
  const veereS = samm({
    id: 'veere', todo: () => o().kohal ? 'rull on joonel' : oma ? 'veereta rull stardijoonele. pulk v W A S D' : 'haara oma rullist virna kõrval', mark: () => o().kohal ? null : oma ? mk(1, 0, 'START') : mk(ALG()[0], ALG()[1], 'SINU RULL', 2.6),
    cont() { pb = null; },
    tick(dt) {
      if (!naha()) return; if (!pb) { const [u, v, h] = ALG(); pb = { ...uus(u, v), h }; }
      sea('a', uus(1, -4), 0xc9a648); sea('r', uus(1, 4), 0xd0b860);
      if (oma && M.hoiab) { veere(dt, !o().kuiv); pb = oma; if ((salvT -= dt) < 0) { salvT = .5; o().b = [+oma.u.toFixed(1), +oma.v.toFixed(1), +oma.h.toFixed(2)]; } if (hypot(oma.u - 1, oma.v) < 2.6 && !o().kohal) { o().kohal = 1; o().b = [1, 0, 0]; lahku(); G.fx('pick'); add(20, 'veeretasid heina 17 meetrit, ametlikult'); pb = uus(1, 0); say(aadu, 'näe. peaaegu mees', 2.4); G.save(); } } else if (oma) { oma = null; tahvel(); }
      sinuPall(pb);
    },
    opts(l) { if (o().kohal) return; if (oma) return l.push(sop('hoog', 'Anna hoogu', tukk, hoog > 0 ? { jahtub: 1 } : {}), sop('lahti', 'Lase pallist lahti', lahku, { lopp: 1 })); if (pb && ligi(pb.u, pb.v, 3.4)) l.unshift(op('haara', 'Haara rullist', () => haara(pb))); },
    ok: () => !!o().kohal, skip() { o().kohal = 1; lahku(); }
  });

  // ---------- 4 and 6. the two heats
  const heat = k => samm({
    id: 'soit' + k,
    todo: () => S ? k == 1 ? 'väravatest läbi, kraavist üle, Murist mööda' : 'ära lükka liiga kiiresti, sees on inimene' : o()['sai' + k] ? 'hinga' : `${k}. sõit: haara stardis rullist${o()['k' + k] ? '. uus katse' : ''}`,
    mark: () => { if (!S) return o()['sai' + k] ? null : mk(1, 0, 'STARDIRULL', 2.6); const u = oma?.u || 0, q = u < 28 ? [...VARAVAD[0], 'VÄRAV'] : u < 58 ? [...VARAVAD[1], 'VÄRAV'] : u < KRAAV + 1 ? [KRAAV, (oma?.v || 0) < -5 ? SILD : oma?.v || 0, 'KRAAV'] : u < 109 ? [KOER[0] + 1, KOER[1] - 4, 'MURIST MÖÖDA'] : u < 128 ? [...VARAVAD[2], 'VÄRAV'] : [LOPP + 1, 0, 'SAUN']; const bu = oma?.u || 0, bv = oma?.v || 0, d = hypot(q[0] - bu, q[1] - bv), e = d > 9 ? 9 / d : 1; return [...mk(bu + (q[0] - bu) * e, bv + (q[1] - bv) * e, q[2], .6), 3]; },
    tick() { if (!S && naha() && !o()['sai' + k]) sinuPall(uus(1, 0)); },
    opts(l) { if (o()['sai' + k] || !ligi(1, 0, 4.5)) return; l.unshift(op('start', 'Haara rullist ja stardi', () => alustaSoit(k))); },
    ok: () => !!o()['sai' + k], skip() { o()['sai' + k] = 1; o()['v' + k] = 1; S = null; lahku(); }
  });

  // ---------- 5. the friend goes into the wrap
  const keri = () => { let e = 0; M.vahel({ nimi: 'PAKI SÕBER RULLI: topi ja keri', nupud: ['Topi sisse', 'Keri kilet'], mitu: 10, teeb(k) { G.fx(Math.random() < .5 ? 'swing' : 'hit'); puff(wp(...KILE, 1.2), 5, 0xe8efe6, { sp: 1.2, up: 1, s: .07 }); if (k > e) { e += .34; say(sees(), pick(['mul on jalg su käes', 'seal pole ruumi. seal on hein', 'ma maksan selle eest v', 'jäta nina välja']), 2); } }, lopp() { o().kile = 1; G.fx('pick'); add(40, 'pakkisid sõbra silo sisse'); ara('oma'); M.jutt([[sees(), 'ma näen oma jalgu. nad on kaugel'], muu('boge', 'hingamisteed on vabad. ülejäänu pole oluline', 'pea on väljas. küll on hästi')]); G.save(); } }); };
  const kile = samm({
    id: 'kile', todo: () => M.nyyd ? 'topi ja keri vaheldumisi' : o().kile ? 'kuula sõitjat' : `teises sõidus on ${NIMI[sees()]} rulli sees. paki ta kilesse`, mark: () => M.nyyd || o().kile ? null : mk(...KILE, NIMI[sees()].toUpperCase(), 2.6),
    start() { o().alusKile = 1; M.jutt([[aadu, 'teine sõit on raske klass. üks teist läheb sisse'], muu(sees(), 'miks mina'), muu('habe', 'sa mahud. see on su ainus oskus', 'sest sa mahud')]); }, cont() { o().alusKile = 1; },
    tick() { if (naha()) sea('oma', uus(...(o().kile ? [1, 0] : KILE)), o().kile ? 0xdfe6da : 0xd8d0a0); },
    opts(l) { if (!o().kile && ligi(...KILE, 3.6)) l.unshift(op('keri', 'Paki sõber kilesse', keri)); },
    ok: () => !!o().kile, skip() { o().kile = 1; M.lopp(); }
  });

  // ---------- 7. the sauna
  const KERIS = [159.6, 2];
  const lahtiKeri = () => M.vahel({ nimi: 'HARUTA SÕITJA VÄLJA', nupud: ['Rebi kilet', 'Tõmba jalast'], mitu: 8, teeb() { G.fx('swing'); puff(wp(...PALL, 1), 5, 0xe8efe6, { sp: 1.5, up: 1.5, s: .07 }); }, lopp() { o().lahti = 1; const g = G.ALL[sees()]; if (g) { valjaKilest(g); G.put(g, X(149), Z(2.5), -H2); } G.fx('boing'); M.jutt([[sees(), 'ma sündisin uuesti. halvemaks'], [sees(), 'kus põhi on'], muu('boge', 'vertigo. ravi on saun ja pits', 'sul on vertigo. mine sauna')]); G.save(); } });
  const leil = () => {
    const v = !!o().v2, x = v ? [154, -3] : null; G.setHand(null);
    M.hold({ x: X(158.2), y: maa(160, 0) + .14, z: Z(1.4), face: atan2(KERIS[0] - 158.2, KERIS[1] - 1.4), eye: 1.4, out: [X(156), maa(156, 0), Z(0), H2], pose: (m, t) => { G.pose(m, t, 0); m.armR.rotation.set(-.9 - leiliT * 2, 0, 0); }, vaade: M.vaade([X(152.5), maa(160, 0) + 2.4, Z(-.6)], [X(160.5), maa(160, 0) + 1, Z(.2)], [76, 48]) });
    M.noel({ nimi: v ? 'LEILI AADULE: viska kerisele' : 'KÜTA AADULE SAUNA: viska kerisele', nupp: 'Viska', mitu: 3, laius: .3, kiirus: 1.1, valja: 'Pane kapp maha', teeb(ok, i) { leiliT = 1; G.fx(ok ? 'splash' : 'hit'); puff(wp(KERIS[0] + 1.2, KERIS[1], 1.4), ok ? 40 : 8, 0xf4f4f4, { sp: ok ? 1.6 : .6, up: 1.4, s: .12, life: 1.6, g: -.4, grow: 1.6 }); say(aadu, ok ? (v ? ['OI', 'oi kurat, kõrvad', 'ma annan alla'] : ['näe, oskab', 'veel', 'nüüd on saun'])[i - 1] || 'OI' : pick(['see läks põrandale', 'sa viskasid mind', 'vesi, mitte õlu']), 2); }, lopp(h, n, katki) { M.lase(); if (katki) return; o().leil = 1; add(30 + h * 10, v ? 'aurutasid peremehe pehmeks' : 'kütsid sauna nagu kaotaja'); G.fx('cash'); M.jutt(v ? [[aadu, 'sa võitsid. mu seljas pole enam nahka'], [aadu, 'siin on su raha. see on lehma alt ka'], ['P', 'kuiv raha v'], [aadu, 'ei'], muu('vargas', 'jorr kas saunas saia on', 'kas saunas süüa on v'), muu('habe', 'PITS. ja siis koju')] : [[aadu, 'hea leil. nüüd selg'], ['P', 'su selg on suurem kui su põld'], [aadu, 'küüri, ära luuleta'], muu('euro', 'ma vaatan mujale. terve elu'), muu('habe', 'PITS. siis ma unustan')], () => { o().valmis = 1; G.save(); }); G.save(); } });
  };
  let leiliT = 0;
  const saun = samm({
    id: 'saun', todo: () => M.nyyd ? M.nyyd.nimi == 'vahel' ? 'rebi kilet ja tõmba jalast vaheldumisi' : 'vajuta rohelises' : !o().lahti ? `haruta ${OMA[sees()]} rullist välja` : !o().leil ? o().v2 ? 'saunas: viska Aadule leili' : 'kaotaja kütab: saunas viska leili' : 'kuula Aadut', mark: () => M.nyyd || o().leil ? null : !o().lahti ? mk(...PALL, NIMI[sees()].toUpperCase(), 2.4) : mk(158, 1.4, 'KERIS', 2),
    start() { M.jutt([[sees(), 'võtke mind välja. ma olen juba kääritatud'], [aadu, o().v2 ? 'hea küll. saun on soe ja mina olen ees' : 'kaotaja, puud on seal. vesi on ka']]); }, cont() { o().alusKile = 1; },
    tick(dt) { leiliT = max(0, leiliT - dt); if (M.nyyd?.nimi == 'noel' && !M.hoiab) M.lopp(); if (!naha()) return; if (!o().lahti) sea('oma', uus(...PALL), 0xdfe6da); else { sea('oma', uus(149, 0), 0xd8b450); const g = G.ALL[sees()]; if (g?.own?.kile) valjaKilest(g); } if (o().lahti) { panAadu(160.8, -1.2, -H2); if (aadu) aadu.p.y = maa(160, 0) + .2; } if (o().leil && !M.raagib) o().valmis = 1; },
    opts(l) { const q = o(); if (!P.sc && hypot(PU() - 150, PV()) > 45) l.push(op('sauna', 'Mine sauna juurde', () => G.tele(X(152), Z(0), -H2))); if (!q.lahti && ligi(...PALL, 3.6)) l.unshift(op('lahtiKeri', 'Haruta sõber välja', lahtiKeri)); else if (q.lahti && !q.leil && ligi(158, 1.4, 4)) l.unshift(op('leil', 'Viska leili', leil)); },
    ok: () => !!o().valmis, skip() { Object.assign(o(), { lahti: 1, leil: 1, valmis: 1 }); M.lopp(); M.lase(); }
  });
  // the line must be reachable again when one is far from it, in the steps before the sauna
  const stardi = s => ({ ...s, opts(l) { s.opts(l); if (!S && !M.nyyd && !M.raagib && !P.sc && !P.car && hypot(PU(), PV()) > 25 && hypot(PU() - 70, PV()) <= 130) l.push(op('tagasi', 'Mine stardi juurde', () => G.tele(X(-3), Z(0), H2))); } });

  G.varu.heinarull = { get oma() { return oma; }, get soit() { return S; }, X0, Z0 };
  return {
    id: 'rapla_heinarull', nimi: 'Heinapalli ralli',
    sammud: [kihl, loos, veereS, stardi(heat(1)), stardi(kile), stardi(heat(2)), saun],
    lopp() { S = null; oma = null; tahvel(); stiil?.remove(); stiil = null; if (G.ALL[sees()]?.own?.kile) valjaKilest(G.ALL[sees()]); M.kinni(); aadu = null; G.varu.rahu = false; for (const k of Object.keys(mm)) ara(k); for (const k of Object.keys(sk)) seinAra(k); delete G.varu.heinarull; }
  };
});
