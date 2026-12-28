// Air traffic: at Tallinn airport planes land, taxi in, stand at the gates, push back, taxi out and take off; over the whole country others fly past, some high with a white trail, and at the airfields of Tartu, Pärnu, Kuressaare and Kärdla one comes down, touches the runway and goes round again.
// The body is the one of l4/osad/taevas.js in three paints. G.varu.lennuliiklus = { koik: the planes, sund(s) runs the airport ahead }
Osa(G => {
  const { T, W, P, V, clamp, wrap, pick } = G, PI = Math.PI, H = Math.hypot, touch = window.matchMedia?.('(pointer: coarse)').matches, sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const RZ = x => 1556 - (x - 3800) * .0048, RY = 40, KERE = 3.6, VARAVAD = [3740, 3805, 3870], GZ = 1285, VARV = [0x2f8f6a, 0x103f94, 0xe0383a];
  // airfields: x, z of the middle, y, direction of landing (facing), half the length
  const VALJAD = window.TASE ? [['Tartu', 115675, 121854, 67, 80, 900], ['Pärnu', -14371, 112501, 14, 30, 950], ['Kuressaare', -129561, 132687, 5, 170, 950], ['Kärdla', -109217, 48323, 6, 140, 700]].map(([n, x, z, y, k, l]) => ({ n, x, z, y, a: PI - k * PI / 180, l })) : []; // a compass course k is the facing 180 - k
  let M = null; const koik = [], ringi = [];
  function kere(i) { const L = G.varu.taevas?.lennukM; if (!L) return null; M ||= VARV.map((v, k) => { if (!k) return L.geometry; const g = L.geometry.clone(), c = g.attributes.color, a = new T.Color(VARV[0]), b = new T.Color(v); for (let j = 0; j < c.count; j++) if (Math.abs(c.getX(j) - a.r) + Math.abs(c.getY(j) - a.g) + Math.abs(c.getZ(j) - a.b) < .02) c.setXYZ(j, b.r, b.g, b.b); g.userData.yhine = 1; return g; }); const m = new T.Mesh(M[i % 3], L.material); m.rotation.order = 'YXZ'; m.visible = false; W.taust.add(m); return m; }
  const uus = i => { const m = kere(i); if (!m) return null; const q = { m, x: 0, y: 0, z: 0, a: 0, k: 0, r: 0, v: 0, st: 'ara', t: 0, maas: 0, keha: { p: m.position, face: 0, w: 3, l: 18, get v() { return q.v; }, pauk() { } } }; return q; };
  // a street of corners made round: s metres along -> x, z, direction
  function tee(pts, R = 24) { const l = []; pts.forEach((p, i) => { const a = pts[i - 1], b = pts[i + 1]; if (!a || !b) return l.push(p); const u = H(a[0] - p[0], a[1] - p[1]), v = H(b[0] - p[0], b[1] - p[1]), r = Math.min(R, u / 2, v / 2), A = [p[0] + (a[0] - p[0]) / u * r, p[1] + (a[1] - p[1]) / u * r], B = [p[0] + (b[0] - p[0]) / v * r, p[1] + (b[1] - p[1]) / v * r]; for (let k = 0; k <= 10; k++) { const w = k / 10; l.push([(1 - w) ** 2 * A[0] + 2 * w * (1 - w) * p[0] + w * w * B[0], (1 - w) ** 2 * A[1] + 2 * w * (1 - w) * p[1] + w * w * B[1]]); } }); const S = [0]; for (let i = 1; i < l.length; i++) S.push(S[i - 1] + H(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]));
    return { L: S.at(-1), kus(s) { s = clamp(s, 0, S.at(-1) - .01); let i = 1; while (S[i] <= s) i++; const u = (s - S[i - 1]) / (S[i] - S[i - 1] || 1), a = l[i - 1], b = l[i]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[0] - a[0], b[1] - a[1])]; } }; }
  const SISSE = VARAVAD.map(x => tee([[3900, RZ(3900)], [3700, RZ(3700)], [3700, 1372], [x, 1372], [x, GZ]])), VALJA = VARAVAD.map(x => tee([[x, 1372], [3700, 1372], [3700, RZ(3700)], [3790, RZ(3790)]])), pool = (a, b, u) => a + wrap(b - a) * u;
  // ---------- the airport: every 240 s one lands, and when it stands the one that has waited longest leaves
  let kell = 236;
  const TK = 240, SEIS = { maandub(q, dt) { // d: metres to the touchdown
      if (q.d > 0) q.v = 72; else q.v = Math.max(q.d < -1500 ? (q.x < 4150 ? 11 : 38) : 34, q.v - dt * 2.4); q.d -= q.v * dt; q.x = 6880 + q.d; q.z = RZ(q.x); const h = Math.max(0, q.d); q.y = RY + KERE + h * .0524 * sm(-60, 260, q.d); q.a = -PI / 2; q.k = q.d > 0 ? -.05 : -.05 * sm(-160, 0, q.d); q.r = Math.sin(q.t * .6) * .015 * sm(0, 900, q.d); q.maas = q.d <= 0; if (q.x <= 3900) { q.st = 'sisse'; q.s = 0; } },
    sisse(q, dt) { const R = SISSE[q.g]; q.v += (clamp((R.L - q.s) * .35, .6, 9) - q.v) * Math.min(1, dt); q.s += q.v * dt; [q.x, q.z, q.a] = R.kus(q.s); q.k = q.r = 0; q.y = RY + KERE; if (q.s > R.L - .5) { q.st = 'seisab'; q.v = 0; q.t = 0; q.a = PI; const l = koik.filter(o => o !== q && o.st == 'seisab').sort((a, b) => b.t - a.t)[0]; if (l) { l.st = 'tagurdab'; l.t = 0; l.s = 0; } } },
    seisab() { },
    tagurdab(q, dt) { const n = 1372 - GZ; q.v = 2.4; q.s = Math.min(n, q.s + 2.4 * dt); q.z = GZ + q.s; if (q.s >= n) { q.t = 0; q.st = 'poorab'; q.v = 0; } },
    poorab(q, dt) { const u = sm(0, 11, q.t); q.a = pool(PI, -PI / 2, u); if (u >= 1) { q.st = 'valja'; q.s = 0; } },
    valja(q, dt) { const R = VALJA[q.g]; q.v += (Math.min(9, Math.max(1, (R.L - q.s) * .3)) - q.v) * Math.min(1, dt); q.s += q.v * dt; [q.x, q.z, q.a] = R.kus(q.s); if (q.s > R.L - .6) { q.st = 'touseb'; q.t = 0; q.v = 0; q.h = 0; q.g = -1; } },
    touseb(q, dt) { if (q.t < 4) return; q.v = Math.min(110, q.v + dt * 2.7); q.x += q.v * dt; q.z = RZ(q.x); q.a = PI / 2; q.k = -.17 * sm(70, 80, q.v); if (q.v > 76) { q.maas = 0; q.h += dt * .5; q.y += Math.min(12, q.h * 4) * dt; } if (q.x > 14500) { q.st = 'ara'; } }, ara() { } };
  function lennujaam(dt) {
    if (!koik.length) { for (let i = 0; i < 4; i++) { const q = uus(i); if (!q) return; koik.push(q); if (i > 1) Object.assign(q, { st: 'seisab', g: i - 2, x: VARAVAD[i - 2], z: GZ, y: RY + KERE, a: PI, t: 100 * i, maas: 1 }); } }
    if ((kell += dt) >= TK) { const q = koik.find(q => q.st == 'ara'), g = [0, 1, 2].find(g => !koik.some(o => o.g === g && o.st != 'ara')); if (q && g !== undefined) { kell = 0; Object.assign(q, { st: 'maandub', g, d: 7600, v: 72, t: 0, maas: 0 }); } }
    for (const q of koik) { q.t += dt; SEIS[q.st](q, dt); }
  }
  // ---------- the others: past the place where one is
  const kaugel = q => H(q.x - P.p.x, q.z - P.p.z), rnd = (a, b) => a + Math.random() * (b - a);
  function saada(q, i) { const kiire = P.lend ? P.lend.vari?.s || 0 : 0, suund = P.lend?.vari?.face ?? Math.random() * 7, b = Math.abs(kiire) > 250 ? suund + rnd(-.5, .5) : Math.random() * 7, R = rnd(5000, 9000), h = P.p.y; q.st = 'mooda'; q.x = P.p.x + Math.sin(b) * R; q.z = P.p.z + Math.cos(b) * R; q.a = b + PI + rnd(-.5, .5); q.y = h > 4000 && h < 14000 ? h + rnd(-900, 900) : i ? rnd(500, 1700) : rnd(6500, 9500); q.v = i ? rnd(95, 140) : 230; q.k = 0; q.r = 0; q.kaar = i ? rnd(-.012, .012) : 0; q.maas = 0; q.f = null; }
  function vali(q) { const f = VALJAD.find(f => H(f.x - P.p.x, f.z - P.p.z) < 14000); if (!f || ringi.some(o => o.f === f)) return false; q.f = f; q.st = 'vali'; q.s = -6500; q.v = 72; q.kaar = 0; return true; } // comes to the field
  const jalg = (() => { let g = null; return () => { if (!g) { g = new T.PlaneGeometry(1, 1).rotateX(-PI / 2).translate(0, 0, -.5); const c = []; for (let i = 0; i < 4; i++) c.push(1, 1, 1, g.attributes.position.getZ(i) < -.5 ? 0 : .75); g.setAttribute('color', new T.Float32BufferAttribute(c, 4)); g.userData.yhine = 1; } const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, fog: false })); m.scale.set(9, 1, 2600); m.position.z = -20; return m; }; })();
  function teised(dt) {
    if (!ringi.length) for (let i = 0; i < (touch ? 2 : 3); i++) { const q = uus(i + 1); if (!q) return; if (!i) q.m.add(q.jalg = jalg()); ringi.push(q); saada(q, i); q.x = P.p.x + (q.x - P.p.x) * .5; q.z = P.p.z + (q.z - P.p.z) * .5; }
    ringi.forEach((q, i) => { q.t += dt;
      if (q.st == 'vali') { const f = q.f, s = q.s += q.v * dt, h = s < -f.l * .6 ? (-f.l * .6 - s) * .0524 : s > f.l * .55 ? (s - f.l * .55) * .13 : 0; q.v = clamp(q.v + (h > 0 ? s < 0 ? 0 : 3 : s < 0 ? -3 : 4) * dt, 42, 95); q.x = f.x + Math.sin(f.a) * s; q.z = f.z + Math.cos(f.a) * s; const g = W.on(q.x, q.z) ? W.ground(q.x, q.z) : f.y; q.g = (q.g ?? g) + (g - (q.g ?? g)) * Math.min(1, dt * 3); q.y = (Math.abs(s) < f.l * 1.4 ? q.g : f.y) + KERE + h; q.a = f.a; q.k += ((h ? s < 0 ? -.05 : -.15 : 0) - q.k) * Math.min(1, dt * 2); q.maas = !h; if (s > 9000 || H(f.x - P.p.x, f.z - P.p.z) > 20000) saada(q, i); return; }
      q.a += q.kaar * dt; q.r = -q.kaar * 14; q.x += Math.sin(q.a) * q.v * dt; q.z += Math.cos(q.a) * q.v * dt; if (kaugel(q) > (q.y > 5000 ? 16000 : 10500) || Math.abs(q.y - P.p.y) > 12000 && P.p.y < 20000) { if (!(i == 1 && vali(q))) saada(q, i); } else if (i == 1 && q.t > 5) { q.t = 0; vali(q); }
    });
  }
  let ehmT = 0;
  function naita(q, dt) { const m = q.m, c = G.cam.position; m.visible = q.st != 'ara' && !W.ilm; if (!m.visible) return void W.liikuv.delete(q.keha); m.position.set(q.x, q.y, q.z); m.rotation.set(q.k, q.a, q.r); q.keha.face = q.a; const kd = c.distanceTo(m.position), kus = kd < 430 ? G.scene : W.taust; if (m.parent !== kus) kus.add(m); q.maas && kd < 700 ? W.liikuv.add(q.keha) : W.liikuv.delete(q.keha);
    if (q.st != 'seisab' && kd < 900 && !q.heli && (q.v > 30 || kd < 200)) { q.heli = 1; if (!W.tuba) G.varu.helid?.mangi?.('lennuk', q.x, q.z, clamp(1 - kd / 1100, .15, .8)); } else if (kd > 2000) q.heli = 0;
    if (P.lend && !q.maas && kd < 170 && (ehmT -= dt) < 0) { ehmT = 40; G.toast('TERE, PILOOT', 'huge'); G.say(P, pick(['nägid v, ta lehvitas', 'parema käe reegel kehtib', 'ta sõi seal võileiba', 'see on meie õhk, mine mööda']), 2.6); }
  }
  G.varu.lennuliiklus = { koik, ringi, VALJAD, sund(s) { for (let i = 0; i < s * 4; i++) lennujaam(.25); } };
  return { id: 'lennuliiklus', seesKa: 1, start() { }, cont() { }, tick(dt) { if (!G.varu.taevas?.lennukM) return; const ligi = H(P.p.x - 5000, P.p.z - 1500) < 15000; if (ligi) lennujaam(dt); teised(dt); for (const q of koik) if (ligi) naita(q, dt); else { q.m.visible = false; W.liikuv.delete(q.keha); } for (const q of ringi) naita(q, dt); } };
});
