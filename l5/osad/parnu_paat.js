// The shared rubber boat of the missions on the sea at Pärnu and on the Emajõgi in Tartu: G.varu.paat5. Model, strokes, seats and poses are those of l4/osad/kummipaat.js (its own loose boat sleeps while a story runs).
// b = paat5.uus(x, z, a) is plain JSON, keep it in S.lugu.o (a: heading of the bow, 0 south, PI/2 east). b.sees 1: the player sits in it. b.auk = 1 | -1 makes it leak. One boat at a time.
// paat5.samm(b, dt, t, opts) EVERY tick of every step that has the boat (in a water step's tick): draws it; with the player in it rows or motors by stick/arrows, keeps him and the friends seated (also after "Jätka", after a step change) and makes the current work.
//   opts: mootor: true (borrowed outboard, about 7 m/s; rowing about 3) | vool: [vx, vz] or (x, z) => [vx, vz], m/s | kes: ids of the friends aboard (default the four who are not the player, [] none) | nimi: name on the side | sisend: false no steering (a mini game) |
//   leke: how fast it leaks (.006) | kiirus: factor on the speed | tabas: () => when it bumps into something
// paat5.sisse(b) sits in (from anywhere; false from a car). paat5.valja(b) out onto the nearest dry spot, also up a quay; far out at sea back to where he got in, and the boat with him. paat5.kuival(b) that spot [x, y, z, face] or null.
// paat5.nupud(l, b, opts) in opts(l): in the boat Vasak aer, Parem aer (mootor: Anna gaasi instead), Kleebi plaaster, Kühvelda vett, Astu kaldale (lopp: 1, only near a shore); beside it Istu paati. opts: aerud: false, kaldale: false, sisse: false leave those out; mootor as in samm. Room for story buttons: the core shows 4 and "Veel".
// paat5.koorem(b, 0..1) a load: sits low, is slow, takes water (to be bailed). paat5.nool(x, z, 'NIMI') each tick: the arrow a seated player sees (nool(null) off). paat5.ara() in lopp(): everybody out on dry land, everything gone. paat5.kaugus(b) metres from the player.
// The Emajõgi: paat5.EMAJOGI = [[x, z], ...] middle of the channel downstream (the current flows from the first point to the last), paat5.joevool(speed) a ready opts.vool along it.
//   Raekoja plats 117210,113699 lies 270 m west of the river at 117484,113694; downstream ... -> 118391,114627 -> ... -> 118817,115382, the bank nearest the Sõbra/Turu corner (118337,115375): 2.3 km, 6 min by motor.
// Good launch spots (uus): Pärnu beach uus(-12950, 117556, 0), bow to the open sea (the water's edge is at z 117548); Tartu below Raekoja plats uus(117470, 113695, 1.08), bow downstream, dry bank 117466,113703.
{
  Osa(G => {
    const { T, W, P, V, mat, mesh, cyl, clamp, wrap, op, opS, say, toast, add, puff } = G, PI = Math.PI, { sin, cos, min, max, abs, hypot } = Math, KP = () => G.varu.kummipaat;
    const EMAJOGI = [[117242, 113088], [117319, 113195], [117364, 113288], [117405, 113499], [117414, 113584], [117484, 113694], [117591, 113751], [117694, 113766], [117784, 113758], [117861, 113706], [117984, 113659], [118059, 113694], [118099, 113891], [118132, 114094], [118214, 114292], [118314, 114493], [118391, 114627], [118499, 114748], [118678, 114848], [118791, 114905], [118899, 115028], [118901, 115190], [118854, 115285], [118817, 115382]];
    const joevool = (v = .5) => (x, z) => { let best = 1e9, out = [0, 0]; for (let i = 1; i < EMAJOGI.length; i++) { const [ax, az] = EMAJOGI[i - 1], [bx, bz] = EMAJOGI[i], dx = bx - ax, dz = bz - az, L = hypot(dx, dz), u = clamp(((x - ax) * dx + (z - az) * dz) / (L * L), 0, 1), d = hypot(x - ax - dx * u, z - az - dz * u); if (d < best) { best = d; out = [dx / L * v, dz / L * v]; } } return out; };

    // ---------- the water
    const tase = (x, z) => G.varu.meri?.tase?.(x, z) ?? W.vesi(x, z);
    const vaba = (x, z, y) => { if (!W.on(x, z)) return false; const w = tase(x, z); return w !== null && W.ground(x, z) < w - .25 && W.support(x, z, y + .1) < w - .2 && !W.hits(x, y + .1, z, .35, .9); };
    const ok = (x, z, a, y) => [0, 1.5, -1.5].every(f => vaba(x + sin(a) * f, z + cos(a) * f, y));
    const otsi = (x, z, a, y, R) => { for (let r = .5; r <= R; r += r < 12 ? .5 : 1.5) for (let i = 0; i < 16; i++) { const k = i / 16 * PI * 2, X = x + sin(k) * r, Z = z + cos(k) * r; if (!vaba(X, Z, tase(X, Z) ?? y)) continue; for (const h of [a, a + PI / 2, a + PI, a - PI / 2]) if (ok(X, Z, h, tase(X, Z) ?? y)) return [X, Z, h]; } return null; };
    // the nearest dry spot one can also walk away from: the beach, a bank, a jetty, the top of a quay
    function kuiv(b, R = 9) {
      const y = b.y || 0, l = [];
      for (let r = 1.6; r <= R; r += r < 12 ? .7 : 2.5) for (let i = 0; i < 24; i++) {
        const k = b.a + i / 24 * PI * 2, x = b.x + sin(k) * r, z = b.z + cos(k) * r; if (!W.on(x, z)) continue; const g = W.support(x, z, y + 5), w = tase(x, z);
        if (g < y - (w === null ? .15 : -.05) || g > y + 5.5 || g - max(W.ground(x, z), y) > 2.6 /* a bridge or a roof */) continue; l.push([r + max(0, g - y - 1) * 2, x, g, z, k]);
      }
      l.sort((p, q) => p[0] - q[0]); let n = 0;
      for (const [, x, g, z, k] of l) { if (W.hoone(x, z) || W.hits(x, g + .05, z, .3, 1.6)) continue; if (++n > 40) break; if (W.paaseb && !W.paaseb(V(x, g, z), null, null, 4)) continue; return [x, g, z, k]; }
      return null;
    }

    // ---------- what is on the screen: the boat, its motor, the arrow
    let M3 = null, mootorG = null, nimi3 = null, istub = null, vooras = false, kK = null, kT = 0, otsT = 0, tabT = 0, outT = 0, viimT = -9, lugus = false, gaas = false, NA = null, istus = null /* whom we have seated since the page opened */;
    const paneMudel = (nimi = 'TITANIK') => { if (M3 && nimi3 !== nimi) { W.scene.remove(M3.g); M3 = null; } if (!M3) { M3 = KP().mudel(nimi); nimi3 = nimi; mootorG = null; W.scene.add(M3.g); } M3.g.visible = true; return M3; };
    const teeMootor = () => { const g = new T.Group(), must = mat(0x26282c), puna = mat(0xb8322a); mesh(new T.BoxGeometry(.34, .34, .42), puna, 0, .66, -2.05, g); mesh(new T.BoxGeometry(.36, .1, .44), must, 0, .87, -2.05, g); mesh(cyl(.05, .05, .9, 6), must, 0, .12, -2.08, g); mesh(new T.BoxGeometry(.3, .2, .06), must, 0, -.3, -2.14, g); mesh(cyl(.028, .028, .62, 6).rotateX(PI / 2), must, .1, .66, -1.6, g); mesh(new T.BoxGeometry(.5, .12, .16), mat(0x6d5b47), 0, .42, -1.86, g); return g; };
    // the putter of the motor: silent by itself a moment after the last call
    let ac = null, osc = null, val = null; const porin = v => { try { if (/kuulda/.test(document.getElementById('mute')?.textContent || '')) return; if (!ac) { ac = new AudioContext(); osc = ac.createOscillator(); const lfo = ac.createOscillator(), sug = ac.createGain(), f = ac.createBiquadFilter(); val = ac.createGain(); osc.type = 'sawtooth'; lfo.type = 'square'; lfo.frequency.value = 17; sug.gain.value = 22; lfo.connect(sug).connect(osc.frequency); f.type = 'lowpass'; f.frequency.value = 420; val.gain.value = 0; osc.connect(f).connect(val).connect(ac.destination); osc.start(); lfo.start(); } if (ac.state != 'running') ac.resume(); const n = ac.currentTime; osc.frequency.setTargetAtTime(44 + v * 9, n, .15); val.gain.cancelScheduledValues(n); val.gain.setTargetAtTime(.035 + v * .004, n, .05); val.gain.setTargetAtTime(0, n + .2, .06); } catch { } };
    let koon = null, lapik = null, silt = null; const noolAra = () => { if (koon) koon.visible = lapik.visible = false; if (silt) silt.hidden = true; };
    function joonistaNool(b, t) {
      if (!NA || !b.sees) return noolAra();
      if (!koon) { const m = new T.MeshBasicMaterial({ color: 0xffd23f, depthTest: false, transparent: true, fog: false }); koon = new T.Mesh(new T.ConeGeometry(.3, .7, 5).rotateX(PI), m); lapik = new T.Mesh(new T.ConeGeometry(.34, .9, 3).rotateX(PI / 2).scale(1, .2, 1), m); for (const q of [koon, lapik]) { q.renderOrder = 20; q.userData.kaugelt = 1; W.scene.add(q); } silt = document.createElement('div'); silt.id = 'p5nool'; silt.style.cssText = 'position:fixed;left:50%;top:calc(108px + env(safe-area-inset-top,0px));transform:translateX(-50%);pointer-events:none;z-index:2;background:#2b2018d0;color:#fff6df;border-radius:22px;padding:6px 14px;white-space:nowrap;font:700 15px/1.1 "PT Sans",Arial,sans-serif'; const s = document.createElement('style'); s.textContent = 'body:not(.playing) #p5nool,body.lm #p5nool{display:none}@media(orientation:portrait){#p5nool{top:calc(200px + env(safe-area-inset-top,0px))!important}}'; document.head.append(s); document.body.append(silt); }
      const d = hypot(NA.x - b.x, NA.z - b.z), a = Math.atan2(NA.x - b.x, NA.z - b.z), kaugel = d > 3.5; koon.visible = true; koon.position.set(NA.x, (tase(NA.x, NA.z) ?? b.y ?? 0) + 2.4 + sin(t * 4) * .12 + min(d / 60, 3), NA.z); koon.scale.setScalar(clamp(d / 22, .9, 12)); koon.rotation.y = t * 2;
      lapik.visible = kaugel; lapik.position.set(b.x + sin(a) * 3.2, (b.y || 0) + .3 + sin(t * 4) * .05, b.z + cos(a) * 3.2); lapik.rotation.y = a;
      const x = `${NA.nimi || ''} · ${d > 950 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d) + ' m'}`; silt.hidden = false; if (silt.textContent != x) silt.textContent = x;
    }

    // ---------- the company
    const iste = new Map(), seltsk = opts => (opts.kes ? opts.kes.map(id => G.ALL[id]).filter(g => g && G.crew.includes(g)) : G.crew.filter(g => g.id != 'geg')).filter(g => g !== P && g.id != G.who).slice(0, 4);
    const istu2 = (dt, t, g) => { const b = istub; if (b) KP().istu(g, b, iste.get(g) ?? 1, t); };
    function kohale(opts) { const l = seltsk(opts), n = opts.mootor ? [1, 4, 5, 0] : [2, 3, 1, 4]; l.forEach((g, i) => { if (g.own && g.own !== istu2) return; iste.set(g, n[i]); g.own = istu2; g.job = null; }); for (const g of G.crew) if (g.own === istu2 && !l.includes(g)) g.own = null; }
    function lase(koht) { let i = 0; for (const g of G.crew) if (g.own === istu2) { g.own = null; const q = koht || [P.p.x, P.p.y, P.p.z]; let x = q[0], z = q[2]; for (let k = 0; k < 8; k++) { const a = (i + k) * 2.1, X = q[0] + sin(a) * 1.1, Z = q[2] + cos(a) * 1.1; if (!W.hits(X, q[1] + .05, Z, .28, 1.6) && abs(W.support(X, Z, q[1] + .6) - q[1]) < .5) { x = X; z = Z; break; } } G.put(g, x, z, P.face, q[1] + .6); i++; } }

    // ---------- the player in it
    const poos = (b, opts) => (m, t) => { const q = P.sc; m.g.position.set(q.x, q.y, q.z); if (opts.mootor) { G.sit(m, t, 1); m.armR.rotation.set(.55, 0, -.25); m.armR.userData.k.rotation.x = -.2; m.head.rotation.y = sin(t * .4) * .3; } else KP().aerutab(m, t, b); };
    function sc(b, opts) { const q = P.sc?.paat5 ? P.sc : { paat5: 1, cam: [b.a, .42, 8], eye: .35, out: b.out, x: 0, y: 0, z: 0, face: 0 }; const [x, y, z] = KP().koht(b, 0, .3, opts.mootor ? -1.12 : -.05); q.x = x; q.y = y; q.z = z; q.face = b.a + (opts.mootor ? 0 : PI); q.cam[0] = b.a; q.cam[2] = opts.mootor ? 9 : 8; q.out = b.out; q.pose = poos(b, opts); P.sc = q; const py = max(y, (b.y || 0) + .46) /* above the water line: whoever sits here is not swimming */; q.eye = .35 - (py - y); P.p.set(x, py, z); }
    function sisse(b, opts = {}) {
      if (P.car || W.tuba || W.ilm) return false; const w = tase(P.p.x, P.p.z), kuivalt = !P.sc && hypot(P.p.x - b.x, P.p.z - b.z) < 40 && (w === null || P.p.y > w - .05);
      b.out = kuivalt ? [P.p.x, P.p.y, P.p.z, P.face] : kuiv(b, 80) || b.out || [P.p.x, P.p.y, P.p.z, P.face]; if (kuivalt || !b.kodu) b.kodu = { p: b.out.slice(), b: [b.x, b.z, b.a] };
      b.sees = 1; b.v = b.w = 0; b.kai = null; istub = b; vooras = false; P.sc = null; P.v.set(0, 0, 0); sc(b, opts); G.cv.yaw = b.a; kohale(opts); G.fx('splash'); return true;
    }
    function valja(b, vaikselt) {
      if (!b) return; let k = kuiv(b, 9) || kuiv(b, 90);
      if (!k && b.kodu) { k = b.kodu.p; [b.x, b.z, b.a] = b.kodu.b; } if (!k) k = b.out; b.sees = 0; b.v = b.w = 0; gaas = false; if (P.sc?.paat5) P.sc = null; noolAra();
      if (k) { P.p.set(k[0], k[1], k[2]); P.v.set(0, 0, 0); P.wasG = true; P.kuiv = null; P.face = G.cv.yaw = k[3] ?? P.face; b.kai = [k[0], k[2]]; }
      lase(k); if (!vaikselt) G.fx('hit');
    }
    const uus = (x, z, a = 0) => KP().uus(x, z, a, { sees: 0, koorem: 0, out: null, kodu: null, kai: null });

    function liigu(b, dt, t, opts) {
      const kp = KP(), x = opts.sisend === false ? 0 : G.inp.x, z = opts.sisend === false ? 0 : G.inp.y, koorem = b.koorem || 0, e = (.35 + .65 * b.ohk) * (1 - .45 * b.vesi) * (1 - .4 * koorem); b.tv += dt; b.tp += dt;
      if (opts.mootor) {
        const g = z < -.35 ? -.3 : z > .25 || gaas ? 1 : abs(x) > .3 ? .2 : 0; if (z < -.35) gaas = false; b.v += (g * 7 * e - b.v) * min(1, dt * (g ? .8 : .6)); b.w += (-x * 1.15 * clamp(abs(b.v) / 2.5, .5, 1) * (b.v < -.2 ? -1 : 1) - b.w) * min(1, dt * 4); b.tv = b.tp = 9;
        porin(abs(b.v)); if (abs(b.v) > 1.5 && Math.random() < dt * abs(b.v) * 3) { const [X, , Z] = kp.koht(b, (Math.random() - .5) * .5, 0, -2.5); puff(V(X, (b.y || 0) + .05, Z), 3, 0xe4f0f4, { sp: .8, up: 1.4, g: 8, s: .06, life: .6 }); }
      } else {
        const l = hypot(x, z); if (l > .3 && min(b.tv, b.tp) > (abs(x) > .55 && z < .3 ? .55 : .5)) { let k = b.viim > 0 ? -1 : 1; if (abs(x) > .35 && (z < .35 || Math.random() < abs(x) * .55)) k = x > 0 ? 1 : -1; kp.tomme(b, k, z < -.35 ? -.7 : z < .3 ? .42 : .95); }
        b.v *= Math.exp(-dt * (.45 + b.vesi * .4 + abs(b.v) * .17) * (b.ohk < .5 ? 1.5 : 1)); b.w *= Math.exp(-dt * 1.35);
      }
      b.a = wrap(b.a + b.w * dt);
    }
    function uju(b, dt, opts, ise) {
      const s = (opts.kiirus ?? 1) * (opts.mootor || !ise ? 1 : 1.35 * (1 - .35 * (b.koorem || 0))), v = ise ? b.v * s : 0, c = ise && opts.vool ? typeof opts.vool == 'function' ? opts.vool(b.x, b.z) : opts.vool : null, y = b.y || 0; tabT -= dt;
      const n = max(1, Math.ceil(abs(v) * dt / .4));
      for (let i = 0; i < n; i++) {
        const d = v * dt / n, x = b.x + sin(b.a) * d, z = b.z + cos(b.a) * d; if (!d) break; if (ok(x, z, b.a, y)) { b.x = x; b.z = z; continue; }
        // along the bank: the nose is turned off it
        const k = [.3, -.3, .6, -.6, 1, -1].find(q => ok(b.x + sin(b.a + q) * d, b.z + cos(b.a + q) * d, b.a + q, y)); if (k !== undefined) { b.a = wrap(b.a + k * min(1, dt * 5)); const X = b.x + sin(b.a + k) * d * .8, Z = b.z + cos(b.a + k) * d * .8; if (ok(X, Z, b.a, y)) { b.x = X; b.z = Z; } b.v *= Math.exp(-dt * .7); continue; }
        if (abs(b.v) > .6 && tabT <= 0) { tabT = 1.5; G.fx('boing'); b.kv += .9; opts.tabas?.(); } b.v *= -.25; break;
      }
      if (c) { const x = b.x + c[0] * dt, z = b.z + c[1] * dt; if (ok(x, z, b.a, y)) { b.x = x; b.z = z; } else if (ok(x, b.z, b.a, y)) b.x = x; else if (ok(b.x, z, b.a, y)) b.z = z; }
    }
    function samm(b, dt, t, opts = {}) {
      const kp = KP(); if (!b || !kp) return b; lugus ||= !!G.S.lugu; viimT = G.t; istub = b; if (W.ilm) { if (M3) M3.g.visible = false; noolAra(); return b; }
      if (b.sees && !P.car && !W.tuba) {
        if (P.sc && !P.sc.paat5) vooras = true; // a scene of the story holds him for a while
        else if (!P.sc && !vooras && istus === b && hypot(P.p.x - b.x, P.p.z - b.z) > 1.5) { b.sees = 0; gaas = false; lase(); } // something took him out: "Aitab küll", a taxi, a blackout
        else vooras = false;
      } else if (b.sees && (P.car || W.tuba)) { b.sees = 0; lase(); }
      const y = W.on(b.x, b.z) ? tase(b.x, b.z) : null; if (y !== null) b.y = b.y === undefined || abs(y - b.y) > 2 ? y : b.y + (y - b.y) * min(1, dt * 2);
      const laetud = W.on(b.x, b.z) && y !== null;
      if ((otsT -= dt) < 0 && W.on(b.x, b.z) && !ok(b.x, b.z, b.a, b.y || 0)) { otsT = 1; const k = otsi(b.x, b.z, b.a, b.y || 0, 45); if (k) { [b.x, b.z, b.a] = k; const w = tase(b.x, b.z); if (w !== null) b.y = w; } }
      const ise = !!b.sees && P.sc?.paat5 === 1 || !!b.sees && !P.sc;
      if (ise && laetud) { liigu(b, dt, t, opts); uju(b, dt, opts, true); } else { b.v *= Math.exp(-dt); b.a = wrap(b.a + b.w * dt); b.w *= Math.exp(-dt * 2); b.tv += dt; b.tp += dt; if (b.sees) uju(b, dt, opts, false); }
      // the air goes, the water comes
      if (b.lapp > 0 && (b.lapp -= dt) <= 0) b.lapp = 0;
      if (b.auk) { b.ohk = max(.2, b.ohk - dt * (opts.leke ?? .006)); if (Math.random() < dt * 9) { const [X, , Z] = kp.koht(b, b.auk * 1.15, 0, .75); puff(V(X, (b.y || 0) + .02, Z), 1, 0xffffff, { sp: .15, up: .8, g: -.4, s: .05, life: .6, grow: 1.5 }); } }
      if (b.sees) { const q = max(0, .6 - b.ohk) * .05 + (b.koorem || 0) * .004, enne = b.vesi; b.vesi = min(1, b.vesi + dt * q); if (enne < .7 && b.vesi >= .7) toast('paat on vett täis, kühvelda', 'bad'); }
      b.kv += (-b.kiik * 9 - b.kv * 1.1) * dt; b.kiik = clamp(b.kiik + b.kv * dt, -.5, .5);
      const m = paneMudel(opts.nimi); kp.joonista(m, b, t); const alla = (b.koorem || 0) * .13; m.g.position.y -= alla; b.laine -= alla; m.aerud.forEach(q => q.visible = !opts.mootor);
      if (opts.mootor && !mootorG) { mootorG = teeMootor(); m.g.add(mootorG); } if (mootorG) mootorG.visible = !!opts.mootor;
      if (b.sees) {
        if (!P.sc || P.sc.paat5) { const uus1 = !P.sc; if (uus1) P.v.set(0, 0, 0); if ((outT -= dt) < 0 && laetud) { outT = 1.5; const k = kuiv(b, 12); if (k) b.out = k; } if (!b.out) b.out = [P.p.x, P.p.y, P.p.z, P.face]; sc(b, opts); if (uus1) G.cv.yaw = b.a; istus = b; }
        kohale(opts);
      } else { lase(); istus = null; }
      if ((kT -= dt) < 0) { kT = .5; kK = laetud && b.sees ? kuiv(b, 7.5) || (b.y - W.ground(b.x, b.z) < 1.15 /* he can wade from here */ ? kuiv(b, 70) : null) : null; }
      joonistaNool(b, t); return b;
    }

    function nupud(l, b, opts = {}) {
      if (!b || P.car || W.tuba || W.ilm) return l;
      if (b.sees && P.sc?.paat5) {
        if (opts.aerud !== false) { if (opts.mootor) l.push({ ...opS('paat5g', gaas ? 'Võta gaas maha' : 'Anna gaasi', () => { gaas = !gaas; G.fx('swing'); }), kohe: 1 }); else l.push({ ...opS('paat5v', 'Vasak aer', () => KP().tomme(b, 1)), kohe: 1 }, { ...opS('paat5p', 'Parem aer', () => KP().tomme(b, -1)), kohe: 1 }); }
        if (b.auk) l.push(opS('paat5lapp', 'Kleebi plaaster', () => { b.vana = b.auk; b.auk = 0; b.lapp = 1e9; b.ohk = min(1, b.ohk + .35); G.fx('slap'); }));
        if (b.vesi > .12) l.push(opS('paat5kuhv', 'Kühvelda vett', () => { b.vesi = max(0, b.vesi - .17); G.fx('pour'); const [x, , z] = KP().koht(b, 1.5, 0, 0); puff(V(x, (b.y || 0) + .4, z), 8, 0xb9c8c4, { sp: 1, up: 2, s: .05 }); }));
        if (opts.kaldale !== false && kK && abs(b.v) < 2.5) l.push({ ...opS('paat5kaldale', 'Astu kaldale', () => valja(b)), lopp: 1 });
      } else if (!b.sees && !P.sc && opts.sisse !== false && kaugus(b) < 8.5 || !b.sees && !P.sc && opts.sisse !== false && b.kai && hypot(P.p.x - b.kai[0], P.p.z - b.kai[1]) < 4) l.push(op('paat5sisse', 'Istu paati', () => sisse(b, opts)));
      return l;
    }
    const kaugus = b => b ? hypot(P.p.x - b.x, P.p.z - b.z) : 1e9;
    function peida() { if (M3) M3.g.visible = false; NA = null; noolAra(); lase(); istub = istus = null; gaas = vooras = lugus = false; kK = null; }
    function ara() { const b = istub; if (b?.sees) { if (kaugus(b) < 40 || P.sc?.paat5) valja(b, true); else b.sees = 0; } if (P.sc?.paat5) P.sc = null; peida(); }

    G.varu.paat5 = { uus, samm, sisse, valja, nupud, seis: b => { gaas = false; if (b) b.v = b.w = 0; }, koorem: (b, k) => { if (b) b.koorem = clamp(k, 0, 1); }, nool: (x, z, nimi) => { NA = x === null || x === undefined ? null : { x, z, nimi }; if (!NA) noolAra(); }, ara, kaugus, kuival: b => kuiv(b, 9) || kuiv(b, 90), EMAJOGI, joevool };
    return {
      id: 'parnu_paat', fresh: () => ({}), start: peida, cont: peida,
      tick() { if (lugus && !G.S.lugu) ara(); else if (istub && G.t - viimT > .3) noolAra(); },
      quiet: () => !!P.sc?.paat5
    };
  });
}
