// Audru race track, "Porgandi ring": kerbs along the real asphalt of the map, start gantry, stand, tyre walls and a lap clock for whatever car one drives. Frame: +z south, +x east.
{
  const T = THREE, PI = Math.PI, X0 = -15690, Z0 = 114420;
  // one lap over the paved ring of the map, city metres
  const L = [[-15381,114432],[-15394,114466],[-15540,114688],[-15570,114734],[-15588,114754],[-15614,114771],[-15640,114785],[-15658,114791],[-15672,114791],[-15684,114785],[-15708,114766],[-15730,114744],[-15742,114722],[-15745,114710],[-15742,114688],[-15741,114656],[-15739,114632],[-15748,114614],[-15764,114598],[-15872,114487],[-15918,114438],[-15943,114404],[-15964,114368],[-15982,114328],[-16000,114276],[-16014,114230],[-16016,114208],[-16014,114190],[-16010,114168],[-16002,114150],[-15990,114130],[-15974,114111],[-15959,114103],[-15946,114104],[-15930,114114],[-15914,114132],[-15908,114156],[-15910,114204],[-15886,114250],[-15866,114266],[-15842,114283],[-15810,114310],[-15748,114342],[-15700,114354],[-15668,114361],[-15651,114351],[-15642,114343],[-15628,114340],[-15588,114340],[-15524,114326],[-15484,114329],[-15456,114333],[-15438,114342],[-15408,114378],[-15386,114409]].map(([x, z]) => [x - X0, z - Z0]);
  const PIK = L.map((a, i) => { const b = L[(i + 1) % L.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); }), KOKKU = PIK.reduce((s, v) => s + v, 0);
  // the point d metres along the lap and the way one drives there
  const koht = d => { d = (d % KOKKU + KOKKU) % KOKKU; let i = 0; while (d > PIK[i]) d -= PIK[i++]; const a = L[i], b = L[(i + 1) % L.length], k = d / PIK[i], u = (b[0] - a[0]) / PIK[i], v = (b[1] - a[1]) / PIK[i]; return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, u, v }; };
  const S0 = PIK[0] + PIK[1] * .5, VAHE = 8, aeg = s => `${s / 60 | 0}:${(s % 60).toFixed(1).padStart(4, '0')}`;
  function valis(K) {
    const G = () => K.G, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: maa(x, z), r: o.r || 1.6, label, fn: () => { const g = G(); if (o.hind && !g.maksa(o.hind)) return g.toast('raha pole', 'bad'); if (o.fx) g.fx(o.fx); if (read) g.say(o.kes?.() || g.P, typeof read == 'function' ? read() : read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; g.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    // red and white kerbs on both edges of the lap
    { const P = [[], []];
      for (let d = 0, n = 0; d < KOKKU - 1; d += 4, n++) for (const s of [-1, 1]) { const q = [koht(d), koht(d + 4)].map(p => [[5.2, p], [5.9, p]].map(([o]) => { const x = p.x - p.v * o * s, z = p.z + p.u * o * s; return [x, maa(x, z) + .09, z]; })), [[a, b], [c, e]] = q, m = P[n % 2]; for (const t of s > 0 ? [a, c, b, b, c, e] : [a, b, c, b, e, c]) m.push(...t); }
      P.forEach((p, i) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(i ? 0xf0efe8 : 0xc8322a, { side: T.DoubleSide }), 0, 0, 0); }); }
    const st = koht(S0), a = Math.atan2(st.u, st.v), nx = st.v, nz = -st.u, on = (s, o) => [st.x + st.u * s + nx * o, st.z + st.v * s + nz * o];
    // side: which way is out of the ring from the straight
    const v = nx > 0 ? 1 : -1, sp = (s, o) => on(s, o * v), sisse = Math.atan2(-nx * v, -nz * v), y0 = maa(st.x, st.z);
    for (let i = -6; i < 6; i++) for (let j = 0; j < 2; j++) { const [x, z] = on(j * .8 - .4, i + .5); K.kastR(x, z, a, .5, .4, maa(x, z) + .02, maa(x, z) + .07 + j * .003, K.mat((i + j) & 1 ? 0x17181a : 0xf4f4f0), false); }
    for (const o of [-8, 8]) { const [x, z] = on(0, o); K.kastR(x, z, a, .25, .25, maa(x, z) - .2, y0 + 6.4, K.mat(0x33383c)); }
    K.kastR(st.x, st.z, a, 8.2, .2, y0 + 5.2, y0 + 6.4, K.mat(0xe86a1a), false);
    for (const [r, s] of [[a + PI, -.22], [a, .22]]) { const m = K.silt('PORGANDI RING', 10, 1.05, { bg: '#e86a1a', fg: '#ffffff' }), [x, z] = on(s, 0); m.position.set(x, y0 + 5.8, z); m.rotation.y = r; }
    // the stand on the outer side
    for (let k = 0; k < 4; k++) { const [x, z] = sp(-4, 15 + k * 1.2); K.kastR(x, z, sisse, 9, .6, maa(x, z) - .3, y0 + .45 * (k + 1), K.mat(k % 2 ? 0x8a9096 : 0x7a8086)); if (!k) for (const s of [-10, -6, -2, 2]) { const [u, w] = sp(s, 15.1); K.iste(u, w, sisse, { h: .45, y: y0 }); } }
    for (const s of [-13.2, 5.2]) { const [x, z] = sp(s, 19.4); K.kastR(x, z, sisse, .12, .12, y0 - .3, y0 + 4.4, K.mat(0x55595d)); }
    { const [x, z] = sp(-4, 17); K.kastR(x, z, sisse, 9.6, 2.9, y0 + 4.4, y0 + 4.6, K.mat(0xc8322a), false); }
    for (const [s, o, c] of [[-10, 17.5, 0x2c5aa8], [-5, 18.7, 0x3f7a4a], [1, 16.3, 0xd9a62c]]) { const [x, z] = sp(s, o), y = y0 + .45 * (Math.floor((o - 14.4) / 1.2) + 1); K.inimene({ x, z, y: y - .42, a: sisse, pose: 'istub', look: { top: c, age: 30 + s * 2 + 30 }, jutt: ['kus see võidusõit on', 'ma tulin mürinat kuulama', 'su opel teeb imelikku häält', 'kaks tundi istun, üks auto käis'] }); }
    // marshal, pit table and tyres
    { const [x, z] = sp(3, 10), m = K.inimene({ x, z, y: maa(x, z), a: sisse, look: { top: 0xe86a1a, pants: 0x26282f, hat: 1, age: 47 }, nimi: 'lipumees Raivo', jutt: ['joonest üle ja kell käib', 'ring loeb ainult autoga', 'kõik kontrollpunktid läbi, muru ei loe', 'roolis ei jooda. seisvas autos ka mitte'] });
      const g = new T.Group(), y = maa(x, z); g.position.set(x + st.u * .5, y + 1.2, z + st.v * .5); K.g.add(K.lahti(g));
      const varras = new T.Mesh(new T.CylinderGeometry(.025, .025, 1.3, 5), K.mat(0x8a6a44)); varras.position.y = .4; g.add(varras);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const r = new T.Mesh(new T.BoxGeometry(.24, .22, .02), K.mat((i + j) & 1 ? 0x17181a : 0xf4f4f0)); r.position.set(.14 + i * .24, .94 - j * .22, 0); g.add(r); }
      K.tick((dt, t) => { g.rotation.z = Math.sin(t * 3) * .35; g.rotation.y = a; });
      const [ux, uz] = sp(5, 11);
      tegu('oped', ux, uz, 'Too opel stardijoonele', ['seal ta on, vaatab sulle otsa', 'istu sisse ja anna minna', 'lükkasime kohale, aku puhkab'], { r: 1.8, tee: () => { const [X, Z] = K.linna(...on(-10, 0)); G().kutsu('opel', X, Z, a); } });
      const [qx, qz] = sp(1, 10);
      tegu('rekord', qx, qz, 'Küsi ringiaega', () => K.o.ring ? `sinu parim ${aeg(K.o.ring)}` : 'sul pole veel ühtegi ringi', { kes: () => m }); }
    { const [x, z] = sp(12, 14), y = maa(x, z); K.kastR(x, z, sisse, 1.2, .5, y + .75, y + .85, K.mat(0x9a6a3a)); K.kastR(x, z, sisse, 1.1, .4, y - .2, y + .75, K.mat(0x55595d));
      const [u, w] = sp(12, 12.6); tegu('viiner', u, w, 'Osta rajaviiner, 4 €', ['maitseb nagu pidurikate', 'sinep läks särgi peale', 'kõige kiirem asi siin rajal'], { hind: 4, fx: 'gulp' });
      const [p, q] = sp(12, 15.4); K.inimene({ x: p, z: q, y: maa(p, q), a: sisse, look: { top: 0xf2f0e8, woman: true, age: 52 }, nimi: 'viinerimüüja', jutt: ['sinepiga v ketšupiga', 'ära söö kurvis', 'porgandit ei müü, ainult nimi on'] }); }
    const rehv = (x, z, n) => { const y = maa(x, z); for (let i = 0; i < n; i++) K.mesh(new T.CylinderGeometry(.45, .45, .3, 9), K.mat(i == n - 1 ? 0xf0efe8 : 0x1b1c1e), x, y + .15 + i * .3, z); K.ring(x, z, .46, y - .5, y + n * .3); };
    for (const [x, z, dx, dz] of [[-15958, 114090, 1, 0], [-16029, 114205, 0, 1], [-15668, 114806, 1, 0], [-15366, 114430, 0, 1], [-15756, 114720, 0, 1]]) for (let i = -4; i <= 4; i++) rehv(x - X0 + dx * i * 1.1, z - Z0 + dz * i * 1.1, 3);
    { const [x, z] = sp(8, 12); for (let i = 0; i < 3; i++) rehv(x + i * st.u, z + i * st.v, 2 + i % 2); tegu('rehv', x - nx * v * 1.2, z - nz * v * 1.2, 'Löö rehvi', ['rehv ei pannud tähele', 'jalg valutab, rehv mitte', 'profiili pole, sobib opelile'], { fx: 'hit', p: [10, 'kontrollisid rehve'] }); }
    // the lap clock
    const CP = [...Array(VAHE - 1)].map((_, i) => koht(S0 + KOKKU * (i + 1) / VAHE));
    let ring = null, rahu = false;
    const vaikus = on => { const v = G().varu; if (on && !v.rahu) { v.rahu = true; rahu = true; } else if (!on && rahu) { v.rahu = false; rahu = false; } };
    K.tick(dt => {
      const g = G(), c = g.car;
      vaikus(!!(ring && g.P.car));
      if (!g.P.car || !c) { if (ring) { ring = null; g.toast('ring jäi pooleli'); } return; }
      const x = c.p.x - X0, z = c.p.z - Z0, joonel = Math.hypot(x - st.x, z - st.z) < 11, otse = c.s * (Math.sin(c.face) * st.u + Math.cos(c.face) * st.v) > 1;
      if (ring) {
        ring.t += dt; const q = CP[ring.k];
        if (q && Math.hypot(x - q.x, z - q.z) < 30) { ring.k++; g.toast(`${ring.k}/${VAHE - 1}  ·  ${aeg(ring.t)}`); }
        if (ring.t > 600) { ring = null; g.toast('kell väsis ära', 'bad'); return; }
        if (joonel && otse && !q) {
          const t = ring.t, parem = !K.o.ring || t < K.o.ring; ring = { t: 0, k: 0 }; g.fx('big');
          if (parem) K.o.ring = t; g.toast(`RING ${aeg(t)}${parem ? ' · uus rekord' : ''}`, 'huge');
          if (!K.o.sõit) { K.o.sõit = 1; g.add(150, 'sõitsid Porgandi ringil ringi'); } else if (parem) g.add(30, 'parandasid ringiaega');
          g.say(g.P, t < 100 ? 'ma olen rallisõitja' : t < 160 ? 'opel elab veel' : 'vanaema oleks kiiremini käinud', 2.8); g.save();
        } else if (joonel && otse && ring.k == 0 && ring.t > 3) ring.t = 0;
      } else if (joonel && otse) { ring = { t: 0, k: 0 }; g.fx('horn'); g.toast('KELL KÄIB', 'huge'); }
    });
  }
  Koht({ id: 'audru_ring', nimi: 'Audru ringrada', x: X0, z: Z0, a: 0, r: 420, kaugus: 420, etak: [], jata: true, valis, takso: [-15415, 114487, -.58], tapp: [] });
}
