// Out of a flying plane with a parachute, the whole gang, each under his own (l4/asjad/langevarjud.js): "Hüppa langevarjuga" in the air, "Tõmba nöörist" while falling (at 300 m it opens by itself), then the stick turns and drives.
// The others fall in places of their own at least 15 m apart, and land so. The empty plane flies on as a copy and disappears, the real one stands at home, Opel and Lada come to the road by the landing place.
// G.varu.langevari = { hyppa(), lubatud(), L the jump that is on }
Osa(G => {
  const { T, scene, P, W, V, clamp, wrap, pick, rnd } = G, PI = Math.PI, H = Math.hypot, touch = matchMedia('(pointer:coarse)').matches, LE = () => G.varu.lennukid, OH = () => G.varu.ohust, PEAB = 300, MIN = 150;
  const KOHT = [[-18, 13], [19, 17], [-11, 36], [13, 41], [1, 62]], KORD = [5, -5, 9, -9, 3], varjud = {}, k1 = V(), k2 = V(); let L = null, koopia = null;
  const NIMI = { habe: 'HIIGLASLIKUD TRUSSIKUD', kerb: 'KERBI KAABU', euro: '69 EUROT', vargas: 'EMA RINNAHOIDJA', boge: 'TEKK JA PADI', geg: 'KILEKOTT' };
  const LAUS = {
    habe: { kuku: ['õhk on ka raskus', 'tõmban siit käed välja'], vari: ['need on puhtad, vist', 'teen kümme lõuga ära', 'trussikud peavad, mees peab'], maas: ['jalapäev tehtud'] },
    kerb: { kuku: ['suits läks tuulega', 'piiblis oli see peatükk olemas'], vari: ['kaabu kannab, nagu alati', 'siin saab rahus tossu teha', 'kaamel lendab ka'], maas: ['kaabu jäi terveks, muu on okei'] },
    euro: { kuku: ['kindlustus maksab ainult 40', 'kulub meetrit sekundis, kallis'], vari: ['69 eurot kannab 90 kilo, tootlus on hea', 'sellest krundist teeks viis korterit', 'takso oleks maksnud 14'], maas: ['maandumine 0 eurot, kasum'] },
    vargas: { kuku: ['ema ütles et ära hüppa', 'puu otsast on madalam'], vari: ['ära küsi kust ma selle sain', 'ema teab, ema ei tea', 'kaks kuplit, topelt kindel'], maas: ['ema tahab selle tagasi'] },
    boge: { kuku: ['ärata kui maa tuleb', 'mis padi siin nii kõva on'], vari: ['zzzz', 'zzz viis minutit veel', 'keegi tõmbab tekki'], maas: ['mis, kas me oleme juba kohal'] },
    geg: { kuku: ['kas keegi näeb mind', 'mul polnud varju, ütlesin ju'], vari: ['võtsin kassast suure', 'kajakas arvas et ma olen prügi', 'sang venib'], maas: ['keegi ei oodanud mind'] }
  };
  const vari = id => { let v = varjud[id]; if (!v) { v = varjud[id] = Langevarjud.tee(id); scene.add(v.g); } return v; }, peida = id => { if (varjud[id]) varjud[id].g.visible = false; };
  const suurus = m => { m.g.scale.setScalar(1); if (m.kered && m.keha.geometry === m.kered[2]) m.keha.geometry = m.kered[0]; for (const l of [m.legL, m.legR]) l.scale.setScalar(1); };

  // ---------- how they hang and fall. k 0 free fall .. 1 under the parachute
  function kukub(m, t, i) { G.pose(m, t, 0); m.body.rotation.x = 1.35 + Math.sin(t * 2.3 + i) * .08; m.body.rotation.z = Math.sin(t * 1.7 + i * 2) * .14; m.body.position.set(0, 1, -.8); for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-.35 + Math.sin(t * 13 + i + s) * .09, 0, s * 1.75); a.userData.k.rotation.x = -.75; } for (const [l, s] of [[m.legL, 1], [m.legR, -1]]) { l.rotation.set(.18 + Math.sin(t * 11 + s + i) * .08, 0, s * .42); l.userData.k.rotation.x = .75; } m.head.rotation.x = -.5; }
  function ripub(id, m, t, i) {
    G.pose(m, t, 0); for (const [l, s] of [[m.legL, 1], [m.legR, -1]]) { l.rotation.set(-.12 + Math.sin(t * 1.7 + s + i) * .16, 0, s * .06); l.userData.k.rotation.x = .3 + Math.sin(t * 1.3 + s) * .15; } const kasi = (a, x, z, e) => { a.rotation.set(x, 0, z); a.userData.k.rotation.x = e; };
    if (id == 'habe') { const u = .5 + .5 * Math.sin(t * 2.2); kasi(m.armL, -2.95, .2 + u * .35, -u * 1.7); kasi(m.armR, -2.95, -.2 - u * .35, -u * 1.7); m.body.position.y = u * .34; m.legL.userData.k.rotation.x = m.legR.userData.k.rotation.x = 1.3; }
    else if (id == 'kerb') { const u = clamp(Math.sin(t * .9) * 2.5, 0, 1); kasi(m.armL, -2.9, .2, -.15); kasi(m.armR, -.5 - u * .75, .25 * u, -1 - u * 1.15); m.legL.rotation.x = -.5; m.legL.userData.k.rotation.x = .9; m.head.rotation.x = -u * .15; }
    else if (id == 'euro') { const u = Math.sin(t * 9); kasi(m.armL, -.95, -.3, -1.1); kasi(m.armR, -1 + u * .14, .32, -1.1 - u * .25); m.head.rotation.x = .38; }
    else if (id == 'vargas') { m.body.rotation.x = PI; m.body.position.y = 1.75; kasi(m.armL, -2.7 + Math.sin(t * 2) * .3, .5, -.3); kasi(m.armR, -2.7 - Math.sin(t * 2.3) * .3, -.5, -.3); m.legL.rotation.z = .2; }
    else if (id == 'boge') { m.body.rotation.x = -1.42; m.body.position.set(0, 1.1 + Math.sin(t * 1.1) * .04, .9); kasi(m.armL, .5 + Math.sin(t * 1.2) * .12, .5, -.1); kasi(m.armR, -.3, -.15, -1.9); m.head.rotation.x = .25; }
    else { kasi(m.armL, -2.9, .5, -.2); kasi(m.armR, -2.9, -.5, -.2); m.legL.rotation.x = Math.sin(t * 6) * .6; m.legR.rotation.x = -m.legL.rotation.x; }
  }
  function varjuta(q, dt, t) { // the parachute over him: swells open, swings, falls down after the landing
    const v = vari(q.id), g = v.g, k = q.lahti < 1 ? q.lahti : 1, pops = k < 1 ? k * k * (3 - 2 * k) * (1 + Math.sin(k * PI) * .25) : 1, vaj = q.vaj || 0; g.visible = q.auk > 0 && vaj < 1; if (!g.visible) return; g.position.set(q.x, q.y + 1.5 * (1 - vaj), q.z); g.rotation.set(q.kx || 0, q.id == 'geg' && !vaj ? q.a + t * 2.4 : q.a, (q.kz || 0) + Math.sin(t * 1.1 + q.i) * .05, 'YXZ'); g.translateZ(-vaj * 4); g.scale.set(pops * (1 + vaj * .15), Math.max(.03, pops * (1 - vaj)), pops * (1 + vaj * .15)); if (v.suits && !vaj && Math.random() < dt * 9) G.puff(g.localToWorld(k1.set(...v.suits)), 1, 0xc9cdd0, { sp: .3, up: .5, g: -.3, s: .16, grow: 2, life: 1.7 });
  }

  // ---------- the jump
  const lubatud = () => { const F = LE()?.F; return !L && F && !F.ball && !F.maas && !F.viga && !F.lahkub && !LE().kasi && !(F.pysti > 0) && !G.varu.kastmine?.kaib && !G.siire && globalThis.Langevarjud && F.h > MIN; };
  function hyppa() {
    if (!lubatud()) return false; const F = LE().F, c = F.c, id = c.id, kodus = !!LE().KODU[id], v = F.V ? F.V.clone() : V(Math.sin(c.face) * c.s, 0, Math.cos(c.face) * c.s), h = H(v.x, v.z), a = h > 3 ? Math.atan2(v.x, v.z) : c.face; F.warp = 1;
    if (koopia) scene.remove(koopia.g); { const g = new T.Group(); c.g.updateMatrixWorld(true); const k = c.g.clone(true); k.position.set(0, 0, 0); k.visible = true; g.add(k); g.position.copy(c.g.position); scene.add(g); if (v.length() > 160) v.setLength(160); koopia = { g, v: v.clone(), t: 0 }; }
    const p = c.p.clone(); p.y -= 3; const b = Math.min(38, h); LE().maha(); c.s = 0; P.car = false; P.sc = null; const o = ohutu(p.x, p.z); if (kodus) LE().koju(c); else { c.p.set(o[0], o[1], o[2]); c.oma = 1; c.g.visible = false; }
    L = { t: 0, a, ah: a, as: 0, s: b, vy: Math.min(0, v.y * .4) - 2, auto: kodus ? null : c, vana: G.cv.dist, out: o, outT: 1, mehed: [], ootel: 0, vari: { p: P.p, s: b, face: a }, mina: { id: G.who, i: 0, x: p.x, y: p.y, z: p.z, a, auk: 0, lahti: 0 }, kasi: 0, liigu, asend, sein: () => false, mootor: 0, vaade, sulgeda: 0 };
    P.p.copy(p); P.face = a; P.ground = P.wasG = false; P.jooks = false; P.lend = L; G.cv.yaw = a; G.cv.pitch = .35; let i = 0;
    for (const g of G.crew) { if (g.own || g.job || g.peidus) continue; const n = i++, k = KOHT[n % 5], q = { id: g.id, g, i: n + 1, dx: k[0], dz: k[1], dy: KORD[n % 5], x: p.x, y: p.y, z: p.z, a, auk: 0, lahti: 0, viiv: .5 + n * .55, st: 0, vy: -2 }; g.st = ''; g.f = null; g.own = (dt, t) => teine(q, dt, t); L.mehed.push(q); }
    G.fx('swing'); G.yell(3); G.say(P, pick(LAUS[G.who].kuku), 2.4); G.toast('HÜPE', 'huge'); G.toast(touch ? 'Nupp „Tõmba nöörist“ avab varju. Pulk ette: pea ees alla' : 'Space avab varju. W: pea ees alla, AD pöörab', ''); S().n++; if (S().n == 1) G.add?.(120, 'esimene langevarjuhüpe'); return true;
  }
  const S = () => G.S.langevari;
  const maaY = (x, z, y) => LE().maa(x, z, y);
  // the nearest road: there he is put when a save or a wet landing needs dry ground
  function ohutu(x, z) { const q = G.teeAar(x, z, 1); if (q && q.d < 1500) return [q.x, W.on(q.x, q.z) ? W.ground(q.x, q.z) : 0, q.z, q.a || 0]; return L?.out || LE().OUT; }
  function ava() { const l = L; if (!l || l.mina.auk) return; l.mina.auk = 1; l.lahtiT = l.t; G.fx('swing'); G.fx('boing'); G.toast(NIMI[G.who] || 'LANGEVARI', 'huge'); G.hiljem(1, () => L === l && G.say(P, pick(LAUS[G.who].vari), 2.6)); l.mehed.forEach((q, i) => { q.avab = .35 + i * .45; }); }
  const all = () => G.key.KeyX || G.key.KeyZ || L.kasi;
  function liigu(dt, t, x, y) {
    const l = L; if (!l) { P.lend = null; return; } if (G.S.mode != 'play') return; l.t += dt; const m = l.mina, g = maaY(P.p.x, P.p.z, P.p.y), h = P.p.y - g.y, up = G.key.Space || G.held.jump; if (l.lopp) return;
    if (!m.auk && (h < PEAB || up && l.t > .8)) ava(); if (m.auk) m.lahti = Math.min(1, m.lahti + dt / .9);
    if (!m.auk) { l.vy += ((y > .2 ? -150 : y < -.2 ? -75 : -115) - l.vy) * Math.min(1, dt * .55); l.as += (-x * 2.4 - l.as) * Math.min(1, dt * 5); l.s += (clamp(34 + y * 30, 6, 64) - l.s) * Math.min(1, dt * 1.1); /* forward: head down, faster both ways; back: flat, slower */ }
    else { const kiire = all() && h > 45, pidur = y < -.2 || up && l.t - l.lahtiT > 1; if (h < 45) l.kasi = 0; const vs = kiire ? -30 : pidur ? h < 12 ? -2.2 : -4.6 : -7.5, k = m.lahti; l.vy += (vs - l.vy) * Math.min(1, dt * (l.vy < -14 ? 1.2 + k * 4 : 2.2)); l.as += (-x * (kiire ? 3.6 : 2.7) - l.as) * Math.min(1, dt * 6); l.s += ((pidur ? 3 : y > .2 ? 26 : 13) - l.s) * Math.min(1, dt * 2.4); }
    l.a = wrap(l.a + l.as * dt); l.ah = l.ah + wrap(l.a - l.ah) * Math.min(1, dt * .35); const nx = P.p.x + Math.sin(l.a) * l.s * dt, nz = P.p.z + Math.cos(l.a) * l.s * dt; if (!m.auk || P.p.y > LE().maa(nx, nz, P.p.y).y - .5 || h < 1) { P.p.x = nx; P.p.z = nz; } else l.s = 0; P.p.y += l.vy * dt; P.face = l.a; P.v.set(Math.sin(l.a) * l.s, l.vy, Math.cos(l.a) * l.s); l.vari.s = H(l.s, l.vy); l.vari.face = l.a; Object.assign(m, { x: P.p.x, y: P.p.y, z: P.p.z, a: l.a, kz: -l.as * .2, kx: (l.s - 13) * .015 });
    if ((l.outT -= dt) < 0) { l.outT = 1; l.out = ohutu(P.p.x, P.p.z); } if (m.auk && (l.juttT = (l.juttT ?? 5) - dt) < 0 && h > 12) { l.juttT = rnd(5, 8); const q = pick([null, ...l.mehed]); q ? G.say(q.g, pick(LAUS[q.id]?.vari || ['uuu']), 2.6) : G.say(P, pick(LAUS[G.who].vari), 2.6); }
    const g2 = maaY(P.p.x, P.p.z, P.p.y - l.vy * dt + .5); if (g2.laeb && !g2.tyhi && P.p.y < g2.y + 14) { P.p.y = Math.max(P.p.y, g2.y + 13); l.ootel += dt; if (l.ootel < 9) return; } if (P.p.y > g2.y + .04) return; P.p.y = g2.y; maandus(g2.ok);
  }
  function maandus(hea) {
    const l = L, m = l.mina; if (l.lopp) return; l.lopp = 1; P.v.set(0, 0, 0); G.cv.dist = l.vana; G.cv.cur = Math.min(G.cv.cur, 9); G.fx('hit'); G.puff(P.p, 18, hea ? 0xb8b0a0 : 0xcfe4ee, { sp: 3, up: hea ? 1.6 : 5, s: .3, grow: 2 });
    if (hea) { P.lend = null; P.ground = P.wasG = true; G.toast('MAAS', 'huge'); G.say(P, pick(LAUS[G.who].maas), 2.6); m.y = P.p.y; m.kukub = 1; auto(l); S().maas = (S().maas || 0) + 1; }
    else { const o = ohutu(P.p.x, P.p.z); G.toast('MÄRG VÕI KÕRGE KOHT, RONID TEE ÄÄRDE', ''); G.hamar(async () => { P.lend = null; m.vaj = 1; peida(m.id); for (const q of l.mehed) lase(q); l.mehed.length = 0; G.tele(o[0], o[2], o[3] || 0); await W.oota(P.p, true); P.p.y = W.support(o[0], o[2], W.ground(o[0], o[2]) + 1); auto(l); if (L === l) L = null; }); }
  }
  function auto(l) { const c = l.auto; if (!c) return; l.auto = null; c.oma = 0; c.g.visible = true; G.kutsu(c.id, P.p.x, P.p.z); }
  function lase(q) { const g = q.g; if (!g || q.vaba) return; q.vaba = 1; g.own = null; g.st = ''; g.uus = q.maas ? 0 : 1; g.m.g.visible = true; g.m.g.rotation.set(0, g.face || 0, 0); G.pose(g.m, 0, 0); peida(q.id); }
  function asend(m, t) { const l = L; if (!l) return; suurus(m); if (!l.mina.auk || l.mina.lahti < .35) kukub(m, t, 0); else ripub(G.who, m, t, 0); m.g.position.set(P.p.x, P.p.y, P.p.z); m.g.rotation.set(0, l.a, 0); if (l.mina.lahti > .35 && G.who == 'geg') m.g.rotation.y += t * 2.4; }
  // one of the others: out of the door after the last one, to his place, down under his own
  function teine(q, dt, t) {
    const l = L, g = q.g, m = g.m; if (G.S.mode != 'play') return; suurus(m); if (!l) return lase(q); if ((q.viiv -= dt) > 0) { m.g.visible = false; if (!l.lopp) { q.x = P.p.x; q.y = P.p.y + 6; q.z = P.p.z; q.a = l.a; } return; } if (q.st < 2) m.g.visible = true;
    if (q.avab !== undefined && !q.auk && (q.avab -= dt) < 0) { q.auk = 1; G.fx('swing'); if (q.i < 3) G.say(g, pick(LAUS[q.id]?.vari || ['uuu']), 2.4); } if (q.auk) q.lahti = Math.min(1, q.lahti + dt / .9);
    if (!q.st) {
      if (l.lopp) { q.vy += (-6 - q.vy) * Math.min(1, dt * 2); q.y += q.vy * dt; if (!q.auk) q.auk = 1; }
      else { const s = Math.sin(l.ah), c = Math.cos(l.ah), k = q.auk ? 1 : .62, X = P.p.x - c * q.dx * k + s * q.dz * k, Z = P.p.z + s * q.dx * k + c * q.dz * k, Y = P.p.y + q.dy * (q.auk ? 1 : .6), e = Math.min(1, dt * 1.1), px = q.x, pz = q.z; q.x += P.v.x * dt; q.z += P.v.z * dt; q.y += l.vy * dt; const d = H(X - q.x, Z - q.z), v = Math.min(d, 34 * dt, d * e * 1.6); if (d > .01) { q.x += (X - q.x) / d * v; q.z += (Z - q.z) / d * v; } q.y += clamp((Y - q.y) * e, -9 * dt, 9 * dt); q.a += wrap(l.a - q.a) * Math.min(1, dt * 1.2); q.kz = -l.as * .2; }
      const w = maaY(q.x, q.z, q.y + 1.5); if (q.y <= w.y + .03) { q.y = w.y; q.st = 1; q.t = 0; q.hea = w.ok; G.puff(k2.set(q.x, q.y, q.z), 12, w.ok ? 0xb8b0a0 : 0xcfe4ee, { sp: 2.4, up: w.ok ? 1.4 : 4, s: .3, grow: 2 }); if (H(q.x - P.p.x, q.z - P.p.z) < 60) { G.fx('hit'); if (l.lopp) G.say(g, pick(LAUS[q.id]?.maas || ['maas']), 2.4); } if (!w.ok) { m.g.visible = false; q.st = 2; q.vaj = 1; } }
    } else { q.t += dt; q.vaj = Math.min(1, (q.vaj || 0) + dt / 1.6); q.maas = q.hea; }
    g.p.set(q.x, q.y, q.z); g.face = q.a; g.sy = 0; m.g.position.copy(g.p); m.g.rotation.set(0, q.a, 0); if (q.st == 1) { G.pose(m, t, 0); m.torso.rotation.x = Math.max(0, .9 - q.t); m.legL.userData.k.rotation.x = m.legR.userData.k.rotation.x = Math.max(0, .9 - q.t); } else if (q.lahti < .35) kukub(m, t, q.i); else { ripub(q.id, m, t, q.i); if (q.id == 'geg') m.g.rotation.y += t * 2.4; } varjuta(q, dt, t);
  }
  function vaade(cam, dt) { // from behind and above, far enough that the parachute is in the picture; under it one looks down past it
    const cv = G.cv, l = L, port = cam.aspect < 1, auk = l.mina.auk ? l.mina.lahti : 0, D = (6 + auk * 11) * (port ? 1.35 : 1); if (!cv.free) { cv.yaw += wrap(l.a - cv.yaw) * Math.min(1, dt * 1.8); cv.pitch += ((auk ? .2 : .5) - cv.pitch) * Math.min(1, dt * 1.4); } l.D = (l.D ?? 9) + (D - (l.D ?? 9)) * Math.min(1, dt * 2); const p = Math.cos(cv.pitch); k1.set(P.p.x, P.p.y + 1.2 + auk * 2.4, P.p.z); cam.position.set(k1.x - Math.sin(cv.yaw) * p * l.D, k1.y + Math.sin(cv.pitch) * l.D, k1.z - Math.cos(cv.yaw) * p * l.D); const y = maaY(cam.position.x, cam.position.z, cam.position.y).y + .8; if (cam.position.y < y) cam.position.y = y; cam.lookAt(k1); const f = port ? 80 : 66; if (Math.abs(f - cam.fov) > .1) { cam.fov += (f - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix(); }
  }
  function puhas() { const l = L; L = null; if (l) { if (P.lend === l) P.lend = null; for (const q of l.mehed) lase(q); if (l.auto) { l.auto.oma = 0; l.auto.g.visible = true; } G.cv.dist = l.vana; } for (const id in varjud) peida(id); if (koopia) scene.remove(koopia.g); koopia = null; }
  G.varu.langevari = { hyppa, ava, lubatud, get L() { return L; } };
  return {
    id: 'langevari', seesKa: 1, fresh: () => ({ n: 0, maas: 0 }), start: puhas, cont: puhas,
    tick(dt, t) {
      if (koopia) { const k = koopia; k.t += dt; k.v.y += (4 - k.v.y) * Math.min(1, dt * .5); k.g.position.addScaledVector(k.v, dt); if (k.t > 16) { scene.remove(k.g); koopia = null; } } const l = L; if (!l) return; if (!l.lopp) { if (P.lend !== l) return puhas(); return varjuta(l.mina, dt, t); }
      const m = l.mina; m.vaj = Math.min(1, (m.vaj || 0) + dt / 1.6); varjuta(m, dt, t); if (P.lend === l) return; l.lopT = (l.lopT || 0) + dt; if (l.mehed.every(q => q.st == 2 || q.st == 1 && q.t > 1.8) || l.lopT > 25 || P.car || P.f || P.p.distanceTo(k1.set(m.x, m.y, m.z)) > 400) { for (const q of l.mehed) lase(q); peida(m.id); if (L === l) L = null; }
    },
    opts(o) { const l = L; if (l && P.lend === l) { if (l.lopp) return; if (!l.mina.auk) o.push({ ...G.op('lv_ava', 'Tõmba nöörist', ava), lend: 1 }); else o.push({ ...G.op('lv_alla', l.kasi ? 'Aeglasemalt' : 'Kiiremini alla', () => { l.kasi = l.kasi ? 0 : 1; }), lend: 1 }); return; } if (P.car && lubatud()) o.push({ ...G.op('lv_hyppa', 'Hüppa langevarjuga', hyppa), oma: 1, jrk: -2 }); }
  };
});
