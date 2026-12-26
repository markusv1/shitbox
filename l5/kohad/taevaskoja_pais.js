// Saesaare paisjärv ja hüdroelektrijaam Taevaskojas: a concrete dam with a walkway and a white spillway across the Ahja, the old stone-and-plaster power house below, a landing with a river boat above. Frame: the middle of the dam, +z downstream (south), +x east.
{
  const T = THREE, PI = Math.PI, BET = 0xa8a49a, BET2 = 0x88857c, VA = 0xeeeae0, TU = 0x34302c, PU = 0x7a5c38, SEIN = 0xd8c8a0, KATUS = 0x5a5e66;
  Koht({
    id: 'taevaskoja_pais', nimi: 'Saesaare pais', x: 137813, z: 142381, a: 0, r: 75, kaugus: 450, etak: [685922], takso: [137764, 142362, 1.9], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const vee = (x, z, d) => { const w = G()?.W?.vesi?.(...K.linna(x, z)); return w == null ? d : w - K.g.position.y; };
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#f4f0e2', fg = '#2a3a50') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const utle = (s, t = 2.4, who) => G().say(who || G().P, s, t);
      const YU = vee(0, -8, 2), YA = vee(0, 14, -1.2), X0 = -16, X1 = 14, ea = maa(X0 - 5, 0), eb = maa(X1 + 5, 0), D = Math.max(YU + .8, Math.min(ea, eb) + .3, 1);
      const tegu = (id, x, z, label, fn, y = D, r = 1.4) => K.tegu({ id, x, z, y, r, label, fn });
      kast(BET, -.5, YA - 3, 0, X1 - X0, D - YA + 3 - .1, 1.6);
      kast(BET2, -.5, D - .1, 0, X1 - X0 + .2, .1, 2.6); K.pind(X0, -1.3, X1, 1.3, D);
      for (const [x, e, s] of [[X0, ea, -1], [X1, eb, 1]]) { const L = Math.max(2, Math.abs(D - maa(x + s * 4, 0)) * 2.6), n = Math.ceil(L / .5); for (let i = 0; i < n; i++) { const u = x + s * (i + .5) * L / n, y = D + (maa(x + s * L, 0) - D) * (i + .5) / n; kast(BET2, u, Math.min(y, maa(u, 0)) - 1.5, 0, L / n + .02, y - Math.min(y, maa(u, 0)) + 1.5, 2.6); K.pind(u - L / n / 2 - .02, -1.3, u + L / n / 2 + .02, 1.3, y); } }
      for (const z of [-1.22, 1.22]) { for (let x = X0; x <= X1; x += 2) kast(TU, x, D, z, .08, 1.05, .08); kast(TU, -1, D + 1, z, X1 - X0, .08, .08); kast(TU, -1, D + .55, z, X1 - X0, .06, .06); K.takista(X0, D - .5, z - .06, X1, D + 1.1, z + .06); }
      for (let x = -7; x <= 5; x += 4) { kast(BET2, x, YA - 3, 1.5, .7, D - YA + 2.9, 1.6); kast(TU, x, D + .1, -1.5, .25, 1.4, .25); }
      const vaht = K.mat(0xe8f4f8, { emissive: 0x506068 }), jutid = [];
      { const h = YU - .1 - YA, L = Math.hypot(h, 4.6), a = Math.atan2(h, 4.6); const m = K.mesh(new T.BoxGeometry(11.6, .1, L), K.mat(0x9ac4cc), -1, YA + h / 2, 3.1); m.rotation.x = a;
        for (let i = 0; i < 14; i++) { const q = new T.Mesh(new T.BoxGeometry(.3 + K.rnd() * .7, .06, .7), vaht); q.rotation.x = a; K.g.add(q); K.lahti(q); jutid.push({ q, x: -6.4 + K.rnd() * 11, f: K.rnd() }); }
        for (let i = 0; i < 12; i++) K.mesh(new T.SphereGeometry(.45 + K.rnd() * .4, 7, 5).scale(1.3, .5, 1), vaht, -6.5 + i, YA + .05, 5.6 + K.rnd() * .6);
        K.tick((dt, t) => { for (const j of jutid) { const f = (j.f + t * .5) % 1; j.q.position.set(j.x, YU - .02 - f * h, .8 + f * 4.6); } }); }
      silt('SAESAARE PAIS', 3.6, .55, -1, D - .5, 1.34); silt('SAESAARE PAIS', 3.6, .55, -1, D - .5, -1.34, PI);
      tegu('vaata', -1, .5, 'Vaata kohisevat vett', () => { utle(K.pick(['kohiseb nagu kõht', 'siit alla ei hüppa', 'järv ühel pool, org teisel', 'paneb pissihäda peale']), 2.6); punkt('vaht', 30, 'vaatasid Saesaare paisu'); });
      tegu('kivi', 6, .4, 'Sülita paisust alla', () => { G().fx?.('splash'); utle(K.pick(['lendas ilusti', 'tuul tõi tagasi', 'elekter läks soolasemaks'])); });
      const J = [15.5, -9], JY = Math.max(...[1, -3, -7, -11].map(z => vee(15.5, z, YU))) + .15; { const [x, z] = J, z0 = 1, z1 = z - 5;
        for (let i = 0, w = z1; w < -1.3; i++, w += .5) kast(i % 2 ? PU : 0x6e5234, x, JY - .14, w + .25, 2.4, .14, .48); K.pind(x - 1.2, z1, x + 1.2, -1.2, JY);
        for (let w = z1; w < -1; w += 3) for (const s of [-1.25, 1.25]) { kast(TU, x + s, YA - 2, w, .2, JY - YA + 2.4, .2); K.ring(x + s, w, .15, JY - 2, JY + .4); }
        K.pind(X1 - 3, -2.6, x + 1.2, -.9, (px, pz) => { const f = Math.max(0, Math.min(1, (px - (X1 - 3)) / (x - 1.2 - (X1 - 3)))); return D + (JY - D) * f; });
        for (let i = 0; i < 8; i++) { const u = X1 - 3 + (i + .5) * .59; kast(PU, u, D + (JY - D) * (i + .5) / 8 - .12, -1.9, .6, .12, 1.3); } }
      const paat = new T.Group(); { const l = (c, x, y, z, w, h, d, ry = 0) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.rotation.y = ry; paat.add(m); };
        l(0x2a6a4a, 0, .12, 0, 2, .24, 5); for (const s of [-1, 1]) { l(0x2a6a4a, s, .42, -.1, .12, .5, 4.8); l(0x2a6a4a, s * .5, .42, 2.6, .12, .5, 1.4, -s * .9); l(VA, s, .7, -.1, .18, .08, 4.8); for (const z of [-2, 1.4]) l(TU, s * .9, 1.2, z, .08, 1.5, .08); } l(0x2a6a4a, 0, .42, -2.5, 2.1, .5, .12); for (const z of [-1.6, -.4, .8]) l(PU, 0, .5, z, 1.8, .08, .34); l(0xc83a2a, 0, 2, -.3, 2.2, .1, 3.8);
        K.g.add(paat); K.lahti(paat); }
      const BX = J[0] + 2.4, BZ = J[1], koju = () => { paat.position.set(BX, vee(BX, BZ, YU) - .08, BZ); paat.rotation.y = PI; }; koju();
      let soit = null;
      const kaldale = () => { const g = G(), u = soit.sc.out; if (g.P.sc === soit.sc) { g.P.sc = null; g.P.p.set(u[0], u[1] + .05, u[2]); } soit = null; koju(); };
      const samm = dt => { const g = G(), s = soit; s.t += dt; const a = Math.min(1, s.t / 30) * PI * 2, x = BX + Math.sin(a) * 9, z = BZ - (1 - Math.cos(a)) * 22, h = Math.atan2(Math.cos(a) * 9, -Math.sin(a) * 22); const y = vee(x, z, YU); paat.position.set(x, y - .08, z); paat.rotation.y = h; const q = g.koht(K, x - Math.sin(h) * .4, z - Math.cos(h) * .4, h, y + .28); Object.assign(s.sc, { x: q.x, y: q.y, z: q.z, face: q.face }); };
      tegu('soit', J[0] + .6, J[1], 'Sõida paadiga', () => { const g = G(); if (soit || g.P.sc) return; if (!g.maksa?.(4)) return utle('neli eurot. taskus on nööp'); soit = { t: 0, sc: { x: 0, y: 0, z: 0, face: 0, cam: [PI * .8, .3, 9], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => g.sit(m, t) } }; g.P.sc = soit.sc; samm(0); g.fx?.('splash'); utle('punased kaldad, siit me tuleme'); }, JY);
      K.tegu({ id: 'tagasi', sc: 1, x: J[0], z: J[1], r: 60, y: JY, on: () => !!soit && G().P.sc === soit.sc, label: 'Tagasi sillale', fn: () => { kaldale(); utle('süda läigib'); } });
      K.tick((dt, t) => { if (!soit) { paat.position.y = vee(BX, BZ, YU) - .08 + Math.sin(t * 1.3) * .025; return; } if (G().P.sc !== soit.sc) return kaldale(); samm(dt); if (soit.t >= 30) { kaldale(); utle(K.pick(['vesi oli kohvi värvi', 'ilus. keegi ei kukkunud'])); punkt('soit', 100, 'sõitsid Saesaare paisjärvel'); } });
      K.inimene({ x: J[0] - .7, z: J[1] - 3.5, y: JY, a: .4, nimi: 'paadimees Urmo', pose: 'seisab', look: { top: 0x2a5a4a, hair: 0x8a6a3a, age: 48 }, jutt: ['paat sõidab ringi ja tuleb tagasi', 'paisu pärast vaieldakse aastaid', 'Taevaskoja on allavoolu', 'vööri peal ei tantsi'] });
      const NURK = [[27, 70], [14.3, 66], [15.8, 61.8], [12.8, 60.8], [15, 53.8], [29.8, 58.5], [27.5, 65], [28.5, 65.3]];
      { const H = 7, y0 = Math.min(...NURK.map(p => maa(...p))), g = maa(26.1, 57.3), ylal = y0 + H;
        NURK.forEach(([x0, z0], i) => { const [x1, z1] = NURK[(i + 1) % NURK.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), cx = 21, cz = 62; let nx = dz / L, nz = -dx / L; if (((x0 + x1) / 2 - cx) * nx + ((z0 + z1) / 2 - cz) * nz < 0) { nx = -nx; nz = -nz; }
          const q = (c, u, out, hw, hd, a0, a1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, a0, a1, M(c), s); q(SEIN, L / 2, -.18, L / 2, .18, y0 - 1.5, ylal, true); q(BET2, L / 2, .02, L / 2, .03, y0 - 1.5, y0 + 1.2);
          const n = Math.floor((L - .6) / 2.8); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 2.8; for (const y of [y0 + 1.8, y0 + 4.4]) { q(VA, u, .02, .62, .02, y - .08, y + 1.68); q(0x34505e, u, .04, .52, .02, y, y + 1.6); q(VA, u, .06, .03, .02, y, y + 1.6); } } });
        const sh = new T.ShapeGeometry(new T.Shape(NURK.map(([x, z]) => new T.Vector2(x, -z)))); sh.rotateX(-PI / 2); K.mesh(sh, K.mat(KATUS, { side: T.DoubleSide }), 0, ylal + .02, 0);
        for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(15, .18, 5.4), M(KATUS), 21.3 - s * .75, ylal + 1.1, 62 + s * 2.4); m.rotation.set(s * .42, -.3, 0, 'YXZ'); }
        silt('SAESAARE HÜDROELEKTRIJAAM', 6, .6, 22.3, y0 + 6.5, 56.05, PI - .3); silt('SAESAARE HEJ', 3, .55, 15.3, y0 + 6.5, 68.2, -.3);
        const ux = 26.1, uz = 57.1, nx = .31, nz = -.95; K.kastR(ux, uz, -.3, .75, .05, g - .2, g + 2.4, M(0x5a3a24), false);
        tegu('uks', ux + nx * .9, uz + nz * .9, 'Koputa jaama uksele', () => utle(K.pick(['silt: kõrvalistele suletud', 'keegi hüüdis: turbiin ei taha külalisi', 'uks sumises vastu'])), maa(ux + nx * .9, uz + nz * .9));
        tegu('turbiin', 22 + nx * 1.4, 55.9 + nz * 1.4, 'Kuula turbiini', () => { G().fx?.('boing'); utle(K.pick(['uuuuuu. see on elekter', 'siit tuleb mu külmkapi vool v', 'põrand väriseb, hambad ka'])); punkt('turb', 40, 'kuulasid Saesaare turbiini'); }, maa(22 + nx * 1.4, 55.9 + nz * 1.4), 1.8); }
    }
  });
}
