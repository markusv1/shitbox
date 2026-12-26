// Hiiumaa places: the shared pen and lighthouse parts (gallery, lantern, night beam, the walk round the top, holding a pose), and the hush at Ristimägi.
{
  const T = THREE, PI = Math.PI, TU = 0x2e3438;
  // the pen: triangles by material, one mesh each at the end
  const pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const ketas = (m, x, y, z, r, n = 8, a0 = 0, alt) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, p = t => [x + Math.sin(t) * r, y, z + Math.cos(t) * r]; alt ? kolm(m, [x, y, z], p(b), p(a)) : kolm(m, [x, y, z], p(a), p(b)); } };
    return { kolm, nel, kast, toru, ketas, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(q.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } };
  };
  // the top of a lighthouse: gallery of radius g on brackets at y, glass lantern of radius r and height h, cap
  const latern = (K, P, { y, g, r, h, kate, sein, pelgud = 16 }) => {
    P.toru(sein, 0, y - .7, 0, g * .72, g, .5, 16); P.toru(0x3a3a3e, 0, y - .2, 0, g, g, .2, 16); P.ketas(0x55555a, 0, y, 0, g, 16);
    for (let i = 0; i < pelgud; i++) { const a = i / pelgud * PI * 2, x = Math.sin(a) * (g - .08), z = Math.cos(a) * (g - .08); P.kast(TU, x - .04, y, z - .04, x + .04, y + 1.1, z + .04); }
    for (const k of [.6, 1.1]) P.toru(TU, 0, y + k, 0, g - .06, g - .06, .08, 16);
    P.toru(sein, 0, y, 0, r, r, .7, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = Math.sin(a) * r, z = Math.cos(a) * r; P.kast(TU, x - .05, y + .7, z - .05, x + .05, y + h, z + .05); }
    P.toru(K.mat(0x9fd0e0, { transparent: true, opacity: .45 }), 0, y + .7, 0, r * .97, r * .97, h - .7, 8); P.toru(K.mat(0xfff2a8, { emissive: 0x9a7a20 }), 0, y + .9, 0, r * .32, r * .32, h - 1.3, 6);
    P.toru(TU, 0, y + h, 0, r * 1.2, r * 1.2, .2, 8); P.toru(kate, 0, y + h + .2, 0, r * 1.18, r * .7, r * .5, 8); P.toru(kate, 0, y + h + .2 + r * .5, 0, r * .7, .15, r * .4, 8); P.toru(TU, 0, y + h + .2 + r * .9, 0, .2, .2, .35, 6); P.toru(TU, 0, y + h + .55 + r * .9, 0, .05, .02, 1.3, 4);
  };
  // two slow beams at night
  const kiir = (K, y) => {
    const g = new T.Group(), m = new T.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: .13, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending });
    for (const s of [1, -1]) { const c = new T.Mesh(new T.CylinderGeometry(3, .3, 60, 8, 1, true), m); c.rotation.z = -s * PI / 2; c.position.x = s * 31; g.add(c); }
    g.position.y = y; g.visible = false; g.userData.kaugelt = 1; K.g.add(g); K.lahti(g); K.tick((dt, t) => { g.visible = (World.paevas ?? 1) < .45; if (g.visible) g.rotation.y = t * .5; });
  };
  // the round walk on top, for a room: floor, railing, the lantern in the middle
  const rodu = (K, y, g, r) => {
    K.pind(-g, -g, g, g, (x, z) => Math.hypot(x, z) < g ? y : -1e9); K.ring(0, 0, r + .05, y - 1, y + 9);
    for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; K.kastR(Math.sin(a) * (g - .08), Math.cos(a) * (g - .08), a, g * .165, .1, y - .5, y + 1.3); }
  };
  const tegu = (K, id, x, z, label, fn, o = {}) => K.tegu({ id, x, z, r: 1.6, label, fn, ...o });
  // the player is held for a while in a pose at x, z of the place
  const hoia = (K, x, z, a, { kaua = 4, pose, cam, y = 0, lopp } = {}) => {
    const G = K.G, P = G.P; if (P.sc) return; const c = G.koht(K, x, z, a, y), sc = P.sc = { ...c, pose, cam: cam ? [c.face + cam[0], cam[1], cam[2]] : [c.face + PI - .6, .25, 5], out: [c.x, c.y, c.z, c.face] };
    G.hiljem(kaua, () => { if (P.sc !== sc) return; P.sc = null; P.p.set(c.x, c.y, c.z); lopp?.(); });
  };
  // lines one after another
  const ytle = (K, id, list, sek = 2.6) => { const n = K.o[id] = (K.o[id] || 0) + 1; K.G.say(K.G.P, list[(n - 1) % list.length], sek); return n; };
  window.LAAS = { pliiats, latern, kiir, rodu, tegu, hoia, ytle };
  // near the crosses: no small talk, no gags
  Osa(G => { let oma = false; const lase = () => { if (oma) { G.varu.vait = G.varu.rahu = false; oma = false; } }; return { id: 'laas_hiiu', start() { oma = false; }, cont() { lase(); }, tick() { const d = G.P.f || G.W.ilm ? 1e9 : Math.hypot(G.P.p.x + 119605, G.P.p.z - 46008); if (d < 55 && !G.varu.vait && !G.varu.rahu) { G.varu.vait = 'laas_hiiu'; G.varu.rahu = true; oma = true; } else if (d > 60) lase(); } }; });
}
