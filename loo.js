// Löö, Kuse and Keti of level 1 for levels 2 and 3 (level 1 has its own in game.js, levels 4 and 5 in l4/osad). Loaded before the file of the level.
// Loo(E) gives { tick(dt, t), strike(), keti(), aknast(), nulli(), kinni, kusen }. tick() comes after everybody is posed, so it only lays its own on top:
// somebody who is hit keeps his place and his business, his figure staggers or lies down and gets up again. S.urine is the bladder, saved with the rest of S.
// E: T, P, cv, key, touch, S(), saab() is the player free to do things on foot, man() his figure, targets() [{ o, m, name, soober, sit }] the grown-ups there, things() [{ p, r, hit() }],
// fires() [{ p, out() }], support(x, z, y), hits(x, y, z, r, h), aken() { p, f } the car window, say, toast, add, puff, fx
const Loo = E => {
  const { T, P, cv, key, say, toast, add, puff, fx } = E, PI = Math.PI, { sin, cos, min, max, hypot: hyp, random: juh } = Math, $ = i => document.getElementById(i), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), rnd = (a, b) => a + juh() * (b - a), pick = l => l[juh() * l.length | 0];
  const OW = ['AI!', 'KURAT!', 'Mis sa lööd mind?!', 'Persse!', 'Oota raisk'], PUSTI = ['mis see oli', 'ma ei maganud', 'kes lambid kustutas', 'oi mu pea'], SOBER = ['kle, mina seisan siin', 'suuna mujale, sõber', 'mul on vaid ühed püksid', 'soe on, aga vales kohas'], PIHTA = ['MIS SA TEED, LOOM', 'see oli mu puhas püks', 'VIHM ON SOE'], KETI = ['oot, tuleb', 'kõrvale, KÕRVALE', 'üks hetk, ma räägin maaga'], ROOMUS = ['KETI KETI KETI', 'ILUS KAAR', 'kümme punkti, maandumine viltu'];

  const style = document.createElement('style'); style.textContent = `#pad #bPiss{background:linear-gradient(0deg,#d8b020e0 var(--k,12%),#6a5410d0 var(--k,12%))}#bPiss.on,#bHit:active{border-color:#ffd23f}
    #bKeti{position:fixed;left:162px;bottom:112px;width:56px;height:56px;padding:0;border-radius:50%;border:2px solid #e6e08a;background:#6e6a24e8;color:#fff6df;font-weight:700;font-size:16px;touch-action:none;z-index:5;translate:var(--nv) calc(-1*var(--na))}#bKeti[hidden],body:not(.playing) #bKeti,.kino #bKeti{display:none}#bKeti kbd{display:none}body:not(.touch) #bKeti{left:auto;right:18px;bottom:54px;width:auto;padding:0 14px;border-radius:28px}body:not(.touch) #bKeti kbd{display:inline;margin:0 0 0 8px}
    @media(orientation:landscape) and (max-height:500px){.touch #bKeti{left:58px;bottom:150px;width:48px;height:48px;font-size:14px}}@media(max-width:375px) and (orientation:portrait){.touch #bKeti{left:145px;width:42px;height:42px;font-size:10px}}
    #kusiB{position:relative;width:190px;height:12px;background:#0009;border:1px solid #fff6df88;margin-top:4px}#kusiB b{display:block;height:100%;background:#e8c52e}#kusiB u{position:absolute;left:198px;top:-4px;font:700 14px "PT Sans",Arial;text-decoration:none;color:#fff6df}`; document.head.append(style);
  const nupp = (id, html) => { const b = document.createElement('button'); b.id = id; b.innerHTML = html; return b; }, bH = nupp('bHit', 'Löö'), bP = nupp('bPiss', 'Kuse'), bK = nupp('bKeti', 'Keti<kbd>V</kbd>'), riba = document.createElement('i'); riba.id = 'kusiB'; riba.innerHTML = '<b></b><u>Kusi</u>'; bK.hidden = true;
  $('pad').insertBefore(bH, $('bJump')); $('pad').insertBefore(bP, $('bJump')); $('pad').after(bK); $('jook').append(riba);

  let hoia = false, swing = 0, struck = true, kell = 0, kusen = false, jet = 0, aknas = 0, voolas = 0, maha = null, pa = 0, tuli = 0, ket = null, ketT = 0, puhtT = 0, k0 = -1; const all = new Map(), tilgad = [], loigud = [], puht = new Map();
  const NT = 160, NL = 24, O = new T.Object3D(), C = new T.Color(); let mT = null, mL = null;
  function pildid() { mT = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshLambertMaterial({ color: 0xffffff }), NT); mL = new T.InstancedMesh(new T.CircleGeometry(1, 11).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -4 }), NL); for (const m of [mT, mL]) { m.setColorAt(0, C.set(0)); m.frustumCulled = false; m.count = 0; m.visible = false; E.scene.add(m); } }
  const loik = (x, y, z, r, c) => { if (loigud.length >= NL) loigud.shift(); loigud.push({ x, y: y + .014 + juh() * .006, z, r, c, t: 90, k: 0 }); };
  function joonista(dt) {
    if (!mT) { if (!tilgad.length && !loigud.length) return; pildid(); } let n = 0;
    for (let i = tilgad.length - 1; i >= 0; i--) { const q = tilgad[i]; q.t -= dt; q.v.y -= 11 * dt; q.p.addScaledVector(q.v, dt); const y = E.support(q.p.x, q.p.z, q.p.y + .3); if (q.p.y < y || q.t < 0 || E.hits(q.p.x, q.p.y, q.p.z, .02, .02)) { tilgad.splice(i, 1); if (q.kusi) maandus(q, y); continue; } if (q.kusi && tabas(q)) tilgad.splice(i, 1); }
    for (const q of tilgad) { if (n >= NT) break; O.position.copy(q.p); O.rotation.set(0, 0, 0); O.scale.setScalar(q.s); O.updateMatrix(); mT.setMatrixAt(n, O.matrix); mT.setColorAt(n++, C.set(q.c)); } mT.count = n; mT.visible = n > 0; mT.instanceMatrix.needsUpdate = true; if (mT.instanceColor) mT.instanceColor.needsUpdate = true;
    n = 0; for (let i = loigud.length - 1; i >= 0; i--) { const q = loigud[i]; q.t -= dt; q.k = min(1, q.k + dt * 2.5); if (q.t < 0) { loigud.splice(i, 1); continue; } const s = q.r * q.k * min(1, q.t / 15); O.position.set(q.x, q.y, q.z); O.rotation.set(0, q.x * 7, 0); O.scale.set(s, 1, s * .8); O.updateMatrix(); mL.setMatrixAt(n, O.matrix); mL.setColorAt(n++, C.set(q.c)); } mL.count = n; mL.visible = n > 0; mL.instanceMatrix.needsUpdate = true; if (mL.instanceColor) mL.instanceColor.needsUpdate = true;
  }

  const PIIR = 1500, pts = (n, why) => { const s = S(), k = min(n, PIIR - (s.loop || 0)); if (k > 0) { s.loop = (s.loop || 0) + k; add(k, why); } }; // so much all of this can ever bring

  // ---------- where the stream goes: somebody, a fire, the ground
  function tabas(q) {
    const s = E.targets().find(s => { const p = kus(s); return hyp(p.x - q.p.x, p.z - q.p.z) < .4 && q.p.y > p.y && q.p.y < p.y + 1.8; }); if (!s) return false;
    if (!(puht.get(s.o) > kell)) { puht.set(s.o, kell + 6); say(s.o, pick(s.soober ? SOBER : PIHTA), 2.6); pts(25, s.soober ? 'kusid sõbra peale' : 'kusid võõra peale'); } return true;
  }
  function maandus(q, y) { voolas++; maha = [q.p.x, y, q.p.z]; for (const f of E.fires()) if (hyp(f.p.x - q.p.x, f.p.z - q.p.z) < 1.1) { tuli += 1; if (tuli % 6 == 0) puff(f.p.clone().setY(f.p.y + .5), 2, 0xf2f2f2, { sp: .5, up: 2.4, g: -.4, s: .12, life: 1.6, grow: 2 }); if (tuli > 45) { tuli = 0; fx('sizzle'); f.out(); pts(60, 'kusid tule surnuks'); } } if (kell > puhtT) { puhtT = kell + .45; loik(...maha, rnd(.12, .2), 0xe8c520); } }
  function lopeta() { if (voolas > 12 && maha) { pts(15, 'kergem olla'); loik(...maha, .34, 0xe8c520); say(P, 'aaaah', 1.8); } voolas = 0; maha = null; }

  // ---------- hitting
  const kus = s => s.sit ? s.m.g.position : s.o.p; // who sits is where his figure is, not where he stood before sitting down
  function strike() { if (!E.saab() || swing > 0 || ket) return; swing = .38; struck = false; P.face = cv.yaw; fx('swing'); }
  const seis = s => `${s.o.st}|${s.o.job?.by}|${!!s.o.own}|${!!s.o.at && !!s.o.job?.seat}`;
  function lahti(o, a) { all.delete(o); o.maas = 0; if (a.kord !== undefined) { const g = a.s.m.g; g.rotation.x = 0; g.rotation.order = a.kord; } }
  function pihta(s) {
    let a = all.get(s.o); if (a?.maas > 0) return; a ||= { s, n: 0, t: -99 }; all.set(s.o, a); a.n = kell - a.t < 10 ? a.n + 1 : 1; a.t = kell; a.s = s; a.seis = seis(s); a.p = s.o.p.clone(); a.lai = .5; fx('hit'); puff(V(kus(s).x, kus(s).y + 1.2, kus(s).z), 6, 0xffe9c0, { s: .05, sp: 1.8 }); S().stress !== undefined && (S().stress = max(0, S().stress - 4));
    if (s.sit || a.n < 2) { say(s.o, pick(OW), 1.8); return; }
    a.pikk = a.n >= 3 ? 6 : 1.8; a.maas = a.pikk; s.o.maas = a.pikk; fx('ow'); if (a.n >= 3) { a.n = 0; fx('smash'); say(s.o, 'zzz...', 3); toast(`${s.name}: lambid kinni`, 'huge'); pts(200, `lõid nokki: ${s.name}`); } else say(s.o, pick(OW), 1.8);
  }
  function loo() {
    const f = V(sin(P.face), 0, cos(P.face)), ees = (p, r) => { const dx = p.x - P.p.x, dz = p.z - P.p.z, l = hyp(dx, dz); return l < r && Math.abs(p.y - P.p.y) < 1.6 && (l < .5 || (dx * f.x + dz * f.z) / l > .35); };
    for (const s of E.targets()) if (ees(kus(s), 1.7)) pihta(s); for (const t of E.things()) if (ees(t.p, t.r)) { fx('hit'); puff(V(P.p.x + f.x, P.p.y + 1, P.p.z + f.z), 8, 0xffe9c0, { s: .05, sp: 1.8 }); t.hit(); }
  }
  function maas(dt) {
    for (const [o, a] of all) {
      const s = a.s, m = s.m; if (!m.g.visible || seis(s) != a.seis || hyp(o.p.x - a.p.x, o.p.z - a.p.z) > 3) { lahti(o, a); continue; }
      if (a.maas > 0) { a.maas -= dt; o.maas = a.maas; const k = max(0, min(1, (a.pikk - a.maas) * 5, a.maas * 3)); o.p.copy(a.p); o.v?.set(0, 0, 0); if (a.kord === undefined) a.kord = m.g.rotation.order; m.g.rotation.order = 'YXZ'; m.g.rotation.x = -PI / 2 * k; m.g.position.set(o.p.x, o.p.y + .22 * k, o.p.z);
        if (a.maas <= 0) { lahti(o, a); if (a.n == 0) say(o, pick(PUSTI), 2.4); else all.set(o, { s, n: a.n, t: a.t, p: o.p.clone(), seis: a.seis, lai: 0, maas: 0 }); } continue; }
      if (a.lai > 0) { a.lai -= dt; const k = max(0, a.lai) * 2; m.torso.rotation.x = -.45 * k; m.torso.rotation.y = .4 * k; } else if (kell - a.t > 10) lahti(o, a);
    }
  }

  // ---------- Keti
  const S = () => E.S(), saabKeti = () => S().drunk >= 50 && ketT <= 0 && !ket && !kusen && E.saab() && !P.lend;
  function keti() { if (!saabKeti()) return false; ket = { t: 0, p: 0, f: P.face }; say(P, pick(KETI), 1.2); fx('kroox'); return true; }
  function tickKeti(dt, m) {
    ketT -= dt; const q = ket; if (!q) return; if (!E.saab()) { ket = null; ketT = 6; return; } q.t += dt; const k = max(0, min(1, q.t * 3, (2.4 - q.t) * 2.5)); P.face = q.f;
    m.torso.rotation.x = .95 * k; m.head.rotation.x = .25 * k; for (const a of [m.armL, m.armR]) { a.rotation.x = -.9 * k; a.userData.k.rotation.x = -.35; }
    if (q.t > .55 && q.t < 1.55) { S().drunk = max(0, S().drunk - 25 * dt); for (let i = 0; i < 2 && tilgad.length < NT; i++) tilgad.push({ p: V(P.p.x + sin(q.f) * .55, P.p.y + 1.1, P.p.z + cos(q.f) * .55), v: V(sin(q.f) * 2 + rnd(-.2, .2), .5, cos(q.f) * 2 + rnd(-.2, .2)), s: rnd(.03, .07), c: pick([0x6e6a24, 0x7a5a22, 0x5a6a24, 0xc86a22]), t: 1.5 }); }
    if (!q.p && q.t > 1.05) { q.p = 1; fx('splash'); const x = P.p.x + sin(q.f) * 1.25, z = P.p.z + cos(q.f) * 1.25; loik(x, E.support(x, z, P.p.y + .3), z, .42, 0x6e6a24); pts(40, 'ketisid'); }
    if (q.t > 2.4) { ket = null; ketT = 9; const l = E.targets().filter(s => s.soober && s.o.p.distanceTo(P.p) < 8); if (l.length) say(pick(l).o, pick(ROOMUS), 2.4); }
  }

  // ---------- the Keti button lies on nothing: covered in its own place, it goes to the nearest free spot at either side, and hides when there is none
  let asuT = 0; function asu() {
    const st = bK.style; st.left = st.right = st.bottom = st.visibility = ''; const w = bK.offsetWidth, h = bK.offsetHeight; if (!w) return; const r = bK.getBoundingClientRect(), tx = r.left - bK.offsetLeft, ty = r.top - bK.offsetTop;
    const t = [...document.querySelectorAll('button,#joy,#todo.open #todoBox,#gauge,#kylm,#jook')].filter(e => e != bK && e.offsetWidth && getComputedStyle(e).visibility != 'hidden').map(e => e.getBoundingClientRect()), vaba = (x, y) => x >= 4 && y >= 4 && x + w <= innerWidth - 4 && y + h <= innerHeight - 4 && !t.some(q => x < q.right + 4 && x + w > q.left - 4 && y < q.bottom + 4 && y + h > q.top - 4);
    if (vaba(r.left, r.top)) return; let q = null, d = 1e9; for (let y = innerHeight * .3; y <= innerHeight - h; y += 6) for (let x = 4; x <= innerWidth - w - 4; x += 6) { if (x > 210 && x < innerWidth - 240) continue; const k = hyp(x - r.left, y - r.top); if (k < d && vaba(x, y)) { q = [x, y]; d = k; } }
    if (!q) { st.visibility = 'hidden'; return; } st.right = 'auto'; st.left = q[0] - tx + 'px'; st.bottom = innerHeight - (q[1] - ty) - h + 'px';
  }

  // ---------- Kuse: the fuller the farther, as in level 1
  function kusi(dt, m) {
    aknas -= dt; const palub = !!(hoia || key.KeyP || key.KeyQ) && !ket && E.saab(), autos = aknas > 0 && P.car, tahab = palub || autos, s = S();
    if (!tahab || s.urine <= 0 || !kusen && (jet || s.urine < .5)) { if (kusen) { kusen = false; lopeta(); } if (tahab && !jet) { jet = 1; say(P, 'midagi ei tule, joo enne', 2); } if (!tahab) jet = 0; return; }
    const u = s.urine / 100, full = u ** 1.7, pw = 1 + full * 13; if (!kusen) { kusen = true; jet = 1; voolas = 0; say(P, u > .72 ? pick(['nahhuj', 'EEST ÄRA', 'tra kusen nagu hobune']) : 'ahh', 2.2); if (u > .72) pts(150, 'kusid nagu hobune'); }
    s.urine = max(0, s.urine - dt * (3.5 + full * 11)); if (s.stress !== undefined) s.stress = max(0, s.stress - dt * 5);
    const w = autos ? E.aken() : null; if (!w && !P.lend) P.face += Math.atan2(sin(cv.yaw - P.face), cos(cv.yaw - P.face)) * min(1, dt * 12); const a = w ? w.f : P.face, x = sin(a), z = cos(a), q = w ? w.p : P.p;
    pa += dt * (14 + full * 90); while (pa >= 1) { pa--; if (tilgad.length >= NT) continue; const j = .06 + full * .4; tilgad.push({ kusi: 1, p: V(q.x + x * .3, q.y + (w ? 0 : .82), q.z + z * .3), v: V(x * pw + P.v.x + rnd(-j, j), .8 + full * 4.6 + max(-2, min(2.5, -cv.pitch * 3)), z * pw + P.v.z + rnd(-j, j)), s: .022 + full * .045, c: 0xf6d93a, t: 3 }); }
    if (!w && !P.lend) { m.torso.rotation.x = -.14; m.armR.rotation.set(-.35, 0, .3); m.armL.rotation.set(.35, 0, .5); m.armL.userData.k.rotation.x = -1.1; }
  }

  // ---------- input
  bH.addEventListener('pointerdown', e => { e.preventDefault(); strike(); }); bK.addEventListener('pointerdown', e => { e.preventDefault(); keti(); });
  bP.addEventListener('pointerdown', e => { e.preventDefault(); hoia = true; bP.classList.add('on'); try { bP.setPointerCapture(e.pointerId); } catch { } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) bP.addEventListener(n, () => { hoia = false; bP.classList.remove('on'); }); addEventListener('blur', () => { hoia = false; });
  addEventListener('keydown', e => { if (e.repeat) return; if (e.code == 'KeyG') strike(); if (e.code == 'KeyV') keti(); });
  // a click of the mouse hits, as in level 1; a drag only looks around
  let klops = null; const c = $('c'); c.addEventListener('pointerdown', e => { if (E.touch || e.button) return; if (document.pointerLockElement === c) return strike(); klops = [e.clientX, e.clientY, performance.now()]; }); c.addEventListener('pointerup', e => { if (klops && hyp(e.clientX - klops[0], e.clientY - klops[1]) < 9 && performance.now() - klops[2] < 350) strike(); klops = null; });

  return {
    strike, keti, aknast() { aknas = 4; jet = 0; }, get kusen() { return kusen; }, get kinni() { return !!ket; },
    tick(dt, t) {
      dt = min(dt, .1); kell += dt; const s = S(), m = E.man(); if (!kusen) s.urine = min(100, s.urine + dt * .1);
      if (swing > 0) { swing -= dt; if (!struck && swing < .24) { struck = true; loo(); } if (swing > 0) { const k = 1 - swing / .38; m.armR.rotation.x = k < .35 ? -2.8 * k / .35 : -2.8 + (k - .35) * 3.2; m.armR.userData.k.rotation.x = -.2; m.torso.rotation.y = .5 - k; } }
      tickKeti(dt, m); kusi(dt, m); maas(dt); joonista(dt);
      const k = Math.round(s.urine / 4) * 4; if (k != k0) { k0 = k; bP.style.setProperty('--k', k + '%'); riba.firstChild.style.width = k + '%'; } const on = saabKeti() || !!ket; if (bK.hidden == on) { bK.hidden = !on; asuT = 0; } if (on && (asuT -= dt) <= 0) { asuT = .25; asu(); }
    },
    nulli() { for (const [o, a] of all) lahti(o, a); tilgad.length = loigud.length = 0; puht.clear(); swing = 0; ket = null; ketT = 0; kusen = false; hoia = false; aknas = 0; voolas = 0; maha = null; tuli = 0; if (mT) { mT.visible = mL.visible = false; mT.count = mL.count = 0; } }
  };
};
