// The small kit of the night-time places of Pärnu and Tartu (l5/kohad/*_oo.js): holding the player in a pose, loose shapes that fly and come back, a traffic cone for haara.js to carry. Samm.parnu_oo(K) gives it.
{
  const PI = Math.PI;
  Samm.parnu_oo = K => {
    const T = K.T, G = () => K.G, o = K.o, n = {}, hoided = new Set();
    // haara.js cuts the real thing out of the place, so the cone needs a shape of its own
    if (World.asjad && !World.asjad.koonus) Asi({ koonus: { w: .38, d: .38, h: .62, teeb(g, A) { A.mesh(new A.T.BoxGeometry(.36, .04, .36), A.mat(0x303034), 0, .02, 0); A.mesh(A.cyl(.03, .14, .56, 10), A.mat(0xf07020), 0, .32, 0); A.mesh(A.cyl(.075, .095, .1, 10), A.mat(0xf4f4f4), 0, .34, 0); } } });
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const jarg = (id, l) => l[(n[id] = (n[id] ?? -1) + 1) % l.length];
    const utle = (kes, id, l, s = 2.6) => G().say(kes || G().P, Array.isArray(l) ? jarg(id, l) : l, s);
    const hiljem = (s, fn) => G().hiljem(s, fn);
    const pt = (id, v, t) => { if (!o[id]) { o[id] = 1; G().add(v, t); } };
    const sober = (x, z) => { const [X, Z] = K.linna(x, z); return G().crew?.find(g => g.m.g.visible && Math.hypot(g.p.x - X, g.p.z - Z) < 9); };
    // loose shapes: a group with boxes, tubes and balls; liigub = it stays a thing of its own
    const vorm = (x, y, z, a = 0, liigub = false) => {
      const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; K.g.add(g); if (liigub) K.lahti(g);
      const pane = (geo, c, u, v, w, p = g) => { const m = new T.Mesh(geo, typeof c == 'number' ? K.mat(c) : c); m.position.set(u, v, w); p.add(m); return m; };
      return { g, pane, sula: () => K.G.W.sulata(g), k: (w, h, d, u, v, q, c, p) => pane(new T.BoxGeometry(w, h, d), c, u, v + h / 2, q, p), t: (r0, r1, h, u, v, q, c, s = 8, p) => pane(new T.CylinderGeometry(r1, r0, h, s), c, u, v + h / 2, q, p), s: (r, u, v, q, c, p) => pane(new T.SphereGeometry(r, 8, 6), c, u, v, q, p) };
    };
    // flight: an arc from where it is to (x, y, z), lies there, comes back after `tagasi` seconds
    const lennud = [];
    const viska = (g, x, y, z, { korgus = 2.5, kestus = 1.2, tagasi = 6, maha } = {}) => { if (g.userData.lendab) return false; g.userData.lendab = 1; lennud.push({ g, a: g.position.clone(), r: g.rotation.clone(), b: new T.Vector3(x, y, z), korgus, kestus, tagasi, maha, t: 0 }); return true; };
    const hoia = q => {
      const g0 = G(); if (g0.P.sc || g0.P.car) return false;
      const y = q.y ?? maa(q.x, q.z), c = g0.koht(K, q.x, q.z, q.a || 0, y + (q.h || 0)), [ox, oz] = q.out || [q.x, q.z], v = g0.koht(K, ox, oz, q.a || 0, maa(ox, oz)), P = g0.P;
      const sc = P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + (q.cam?.[0] ?? 2.6), q.cam?.[1] ?? .3, q.cam?.[2] ?? 3.6], eye: q.eye ?? 1, out: q.out ? [v.x, v.y, v.z, v.face] : [P.p.x, P.p.y, P.p.z, P.face], oo: K, pose: q.pose || ((m, t) => g0.pose(m, t, 0)) };
      hoided.add({ sc, q, t: 0 }); return sc;
    };
    let kaes = null;
    const lahti = h => { if (!hoided.delete(h)) return; const P = G().P; if (P.sc === h.sc) { P.sc = null; P.p.set(h.sc.out[0], h.sc.out[1], h.sc.out[2]); P.v.set(0, 0, 0); P.wasG = true; } h.q.lopp?.(); };
    K.tegu({ id: 'oo_maha', sc: 1, x: 0, z: 0, label: () => kaes?.q.nupp || 'Tõuse püsti', lopp: 1, on: () => !!kaes && G().P.sc === kaes.sc, fn: () => kaes && lahti(kaes) });
    // things on the head for a while
    const myts = (g, kestus = 25) => { const m = G().ALL[G().who].m; g.position.set(0, .3, 0); m.head.add(g); hiljem(kestus, () => g.removeFromParent()); };
    K.tick((dt, t) => {
      kaes = null; for (const h of [...hoided]) { h.t += dt; if (G().P.sc !== h.sc) { hoided.delete(h); h.q.lopp?.(); continue; } h.q.tiks?.(h.t, h.sc, dt); if (h.t > (h.q.kestus || 20)) lahti(h); else kaes = h; }
      for (let i = lennud.length - 1; i >= 0; i--) { const f = lennud[i]; f.t += dt; const k = Math.min(1, f.t / f.kestus);
        if (f.t < f.kestus + .001 || !f.maas) { f.g.position.lerpVectors(f.a, f.b, k); f.g.position.y += Math.sin(k * PI) * f.korgus; f.g.rotation.x = f.r.x + k * PI * 4; if (k >= 1) { f.maas = 1; f.g.rotation.x = f.r.x + PI / 2; f.maha?.(); } }
        if (f.t > f.kestus + f.tagasi) { f.g.position.copy(f.a); f.g.rotation.copy(f.r); f.g.userData.lendab = 0; lennud.splice(i, 1); } }
    });
    const tegu = (id, x, z, label, fn, q = {}) => K.tegu({ id, x, z, y: q.y ?? maa(x, z), r: q.r || 1.3, label, fn, on: () => !G().P.sc && (!q.on || q.on()), ...(q.taga ? { taga: q.taga } : {}) });
    const inim = (x, z, a, nimi, jutt, look, pose = 'seisab', y) => K.inimene({ x, z, a, y: y ?? maa(x, z), nimi, jutt, look, pose });
    const jook = (kes, hind, lause) => { const g = G(); if (!g.maksa(hind)) return g.say(kes, 'raha enne, siis klaas', 2.4); if (g.who == 'habe') { g.fx?.('gulp'); g.S.drunk = Math.min(100, (g.S.drunk || 0) + 13); return g.say(kes, 'pits viina. õlut sulle ei valata', 2.4); } g.take('beer'); g.say(kes, lause, 2.4); };
    const kusebSiin = (x, z, r, fn) => { let vaba = 0; K.tick((dt, t) => { if (t < vaba || !G().varu.nupud?.kuseb) return; const [X, Z] = K.linna(x, z); if (Math.hypot(G().P.p.x - X, G().P.p.z - Z) < r) { vaba = t + 20; fn(); } }); };
    return { maa, utle, jarg, hiljem, pt, sober, vorm, viska, hoia, myts, tegu, inim, jook, kusebSiin };
  };
  Osa(() => ({ id: 'parnu_oo_kit' }));
}
