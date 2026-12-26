// Water of level 5: the level of rivers and lakes (l5/vesi.json, made by tools/l5/vesi.py), the open water no tile of the map has, and swimming.
{
  const T5 = window.TASE;
  let ujuja = null, G5 = null, ujuT = -9;
  const ujub = () => G5 && G5.t - ujuT < .15;
  if (T5) {
    const ruudud = new Map(), punktid = new Map(), tk = (i, j) => i * 4096 + j, inP = (p, x, z) => { let s = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z != p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) s = !s; return s; };
    const tulnud = fetch('l5/vesi.json').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(d => {
      for (const [y, j, a, b] of d.ruudud) for (let i = a; i <= b; i++) ruudud.set(tk(i, j), y);
      for (let k = 0, x = 0, z = 0, y = 0; k < d.joed.length; k += 3) { x += d.joed[k]; z += d.joed[k + 1]; y += d.joed[k + 2]; const n = tk(Math.floor(x / 256), Math.floor(z / 256)); (punktid.get(n) || punktid.set(n, []).get(n)).push(x, z, y / 10); }
    }).catch(e => console.warn('l5/vesi.json', e)), valmis = Promise.race([tulnud, new Promise(ok => setTimeout(ok, 12000))]); /* the country is not held back by a file of water levels that never comes */
    // a tile of open water where the map has none: one sheet over a flat bed, so nothing ends at the middle of a lake
    const has = T5.olemas.has.bind(T5.olemas), ruut = T5.ruut; T5.olemas.has = k => has(k) || ruudud.has(k);
    const lage = y => Array(289).fill(y == -999 ? -20 : y - 15);
    T5.kuju = async (i, j, d) => { await valmis; return voodi(i, j, d); }; T5.vett = async k => { await valmis; const y = ruudud.get(k); return y === undefined ? null : lage(y); };
    T5.ruut = async (i, j, ...q) => { if (!has(tk(i, j))) { await valmis; const y = ruudud.get(tk(i, j)); if (y !== undefined) return { h: await T5.omble(i, j, 1, lage(y)), b: [], r: [], a: [[y == -999 ? 0 : 1, [0, 0, 2560, 0, 2560, 2560, 0, 2560]]], t: [], o: [] }; } return ruut(i, j, ...q); };
    // along a named river the bed is dug 1.5 m under its profile: the terrain model keeps bridge ramps that would dam the river
    const voodi = (i, j, d) => {
      const X = i * 256, Z = j * 256;
      for (const [ty, rõngas, augud = []] of d.a) {
        if (ty != 1) continue; const paarid = p => { const o = []; for (let k = 0; k < p.length; k += 2) o.push([p[k] / 10, p[k + 1] / 10]); return o; }, a = paarid(rõngas), H = augud.map(paarid), ys = [];
        for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const l = punktid.get(tk(i + u, j + v)); if (l) for (let k = 0; k < l.length; k += 3) { const x = l[k] - X, z = l[k + 1] - Z; if (inP(a, x, z)) ys.push(l[k + 2]); } }
        if (!ys.length) continue; const põhi = Math.round((ys.sort((p, q) => p - q)[ys.length >> 1] - 1.5) * 10);
        for (let z = 0; z < 17; z++) for (let x = 0; x < 17; x++) { const px = Math.min(255.9, Math.max(.05, x * 16)), pz = Math.min(255.9, Math.max(.05, z * 16)); if (inP(a, px, pz) && !H.some(h => inP(h, px, pz))) d.h[z * 17 + x] = Math.min(d.h[z * 17 + x], põhi); }
      }
      return d;
    };
    // the surface of a lake or river polygon in a tile (metres of the tile): along a named river from its profile, else the low end of what the bed and the banks say
    const kv = (l, f) => l[Math.floor(f * (l.length - 1))], serv = (x, z) => x < .2 || z < .2 || x > 255.8 || z > 255.8;
    T5.tase = (t, a, mood) => {
      const X = t.i * 256, Z = t.j * 256, ys = [], ligi = [];
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const l = punktid.get(tk(t.i + i, t.j + j)); if (l) for (let k = 0; k < l.length; k += 3) { const x = l[k] - X, z = l[k + 1] - Z; if (x > -1 && z > -1 && x < 257 && z < 257 && inP(a.pts, x, z)) ys.push(l[k + 2]); else if (x > -90 && z > -90 && x < 346 && z < 346 && a.pts.some(q => Math.abs(q[0] - x) < 70 && Math.abs(q[1] - z) < 70)) ligi.push(l[k + 2]); } }
      if (ys.length) return kv(ys.sort((p, q) => p - q), .5);
      const sees = [], kallas = [];
      for (let j = 0; j < 17; j++) for (let i = 0; i < 17; i++) { const x = Math.min(255.9, Math.max(.05, i * 16)), z = Math.min(255.9, Math.max(.05, j * 16)); if (inP(a.pts, x, z) && !a.holes.some(h => inP(h, x, z))) sees.push(t.h[j * 17 + i]); }
      for (const R of [a.pts, ...a.holes]) for (let i = 0; i < R.length; i++) { const A = R[i], B = R[(i + 1) % R.length], n = Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) / 8) || 1; for (let k = 0; k < n; k++) { const x = A[0] + (B[0] - A[0]) * k / n, z = A[1] + (B[1] - A[1]) * k / n; if (!serv(x, z)) kallas.push(t.kork(x, z)); } }
      const jõgi = ligi.length ? kv(ligi.sort((p, q) => p - q), .5) : null; // a side arm or a sliver beside a named river has the river's level
      if (!sees.length) return mood !== null && jõgi !== null && Math.abs(jõgi - mood) < 2.5 ? jõgi : mood;
      let y = kv(sees.sort((p, q) => p - q), .1) + 1.5; if (kallas.length) y = Math.min(y, kv(kallas.sort((p, q) => p - q), .25) + .8); return jõgi !== null && Math.abs(jõgi - y) < 2.5 ? jõgi : y;
    };
    // a bridge piece of a tile: never under or just over the water, with ramps of 12 % from its ends; an end on the edge of the tile goes on in the next one
    T5.sild = (t, r) => {
      const veed = t.a.filter(a => a.t < 2); if (!veed.length) return;
      const pind = (x, z) => { for (const a of veed) if (inP(a.pts, x, z) && !a.holes.some(h => inP(h, x, z))) return a.t ? T5.tase(t, a, null) : 0; return null; };
      const p = [r.pts[0]], y = [r.ys[0]]; for (let k = 1; k < r.pts.length; k++) { const A = r.pts[k - 1], B = r.pts[k], n = Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) / 6) || 1; for (let i = 1; i <= n; i++) { p.push([A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n]); y.push(r.ys[k - 1] + (r.ys[k] - r.ys[k - 1]) * i / n); } }
      const vee = p.map(([x, z]) => pind(x, z)); if (vee.every(v => v === null)) return;
      const s = [0]; for (let k = 1; k < p.length; k++) s.push(s[k - 1] + Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]));
      const L = s[s.length - 1], lahti = ([x, z]) => x < .6 || z < .6 || x > 255.4 || z > 255.4, a = lahti(p[0]) ? 1e9 : y[0], b = lahti(p[p.length - 1]) ? 1e9 : y[y.length - 1], kõrgus = Math.max(...vee.filter(v => v !== null)) + 1.2;
      r.pts = p; r.ys = y.map((v, k) => Math.max(v, Math.min(kõrgus, a + .12 * s[k], b + .12 * (L - s[k]))));
    };
    // the height of the drawn water (l4/osad/meri.js draws the same levels), also before that part has built the tile
    const mood = (t, a) => { const n = new Map(); let y = null, m = 0; for (let j = 0; j < 17; j++) for (let i = 0; i < 17; i++) if (inP(a.pts, Math.min(255.9, Math.max(.05, i * 16)), Math.min(255.9, Math.max(.05, j * 16)))) { const h = t.h[j * 17 + i]; n.set(h, (n.get(h) || 0) + 1); } for (const [h, c] of n) if (c > m) { m = c; y = h + 1.5; } return y; };
    // still water is level: a pond that closes inside its tile takes the low side of its banks even when no height point falls in it; only a stream that goes on follows the ground
    T5.tasane = (t, a, q) => {
      if (q !== null) return T5.tase(t, a, q);
      const y = T5.tase(t, a, null); if (y !== null) return y;
      if (a.pts.some(([x, z]) => x < .6 || z < .6 || x > 255.4 || z > 255.4)) return null;
      let bx = 0, bz = 0, ala = 0; for (let i = 0, j = a.pts.length - 1; i < a.pts.length; j = i++) ala += a.pts[j][0] * a.pts[i][1] - a.pts[i][0] * a.pts[j][1];
      const xs = a.pts.map(p => p[0]), zs = a.pts.map(p => p[1]); bx = Math.max(...xs) - Math.min(...xs); bz = Math.max(...zs) - Math.min(...zs); if (Math.abs(ala) / 2 < .25 * bx * bz && Math.max(bx, bz) > 40) return null; // long and thin: a ditch
      const k = a.pts.map(([x, z]) => t.kork(x, z)).sort((p, r) => p - r); return k[Math.floor(k.length / 4)] + .06;
    };
    T5.vesi = (t, x, z) => { for (const a of t.a) if (a.t == 1 && inP(a.pts, x, z) && !a.holes.some(h => inP(h, x, z))) { if (a.tase5 === undefined) a.tase5 = T5.tasane(t, a, mood(t, a)); return a.tase5 ?? t.kork(x, z) + .06; } return t.kork(x, z) + .06; };
    // swimming, called by W.move for whoever is at or under the surface: 2 swims, 1 wades or climbs out, 0 is for the core
    T5.uju = (e, w, põhi, dt, support) => {
      if (!ujuja || e !== ujuja) return 0;
      const laud = support(e.p.x, e.p.z, w + 1.3); if (laud > w - .3 && laud > põhi + .5 && e.p.y < laud) { e.p.y = laud; e.v.y = 0; return 1; } // a jetty, a quay, a low bridge: up on it
      if (w - põhi < 1.15) return 1;
      e.p.y += (Math.max(põhi, w - 1.2) - e.p.y) * Math.min(1, dt * 7); e.v.y = 0; e.ground = e.wasG = true; const k = Math.exp(-dt * 22); e.v.x *= k; e.v.z *= k; ujuT = G5.t; return 2;
    };
    T5.poos = (m, t, P) => {
      if (!ujub() || P !== ujuja || P.car || P.sc) return; const edasi = Math.hypot(P.v.x, P.v.z) > .5, s = Math.sin(t * (edasi ? 5 : 2.5));
      m.g.rotation.order = 'YXZ'; m.g.rotation.x = edasi ? .9 : .12; if (edasi) m.g.position.y += .42;
      m.armL.rotation.set(-1.6 + s * (edasi ? 1.3 : .3), 0, .25); m.armR.rotation.set(-1.6 - s * (edasi ? 1.3 : .3), 0, -.25); m.legL.rotation.x = Math.sin(t * 8) * .4; m.legR.rotation.x = -m.legL.rotation.x; m.head.rotation.x = edasi ? -.6 : 0;
    };
  }
  Osa(G => {
    const { P, say, toast, puff, pick } = G; G5 = G; ujuja = P; let oli = false, jutt = 0;
    return {
      id: 'ujumine', seesKa: true,
      tick(dt) {
        const on = ujub() && !P.car; if (on && !oli) { Sound.fx('splash'); puff(G.V(P.p.x, P.p.y + 1.2, P.p.z), 22, 0xcfe4ee, { sp: 2.5, up: 3.5, s: .09 }); say(P, pick(['KÜLM RAISK', 'vesi on märg', 'ma ujun nüüd', 'munad läksid peitu', 'telefon oli taskus']), 2.2); jutt = 9; }
        if (!on && oli) say(P, pick(['püksid tilguvad', 'nüüd olen puhas', 'sokid lirtsuvad', 'see oli pesu']), 2.2);
        oli = on; if (!on) return;
        if (G.S.stress > 0) G.S.stress = Math.max(0, G.S.stress - dt * 3);
        if (Math.hypot(P.v.x, P.v.z) > .5 && Math.random() < dt * 9) puff(G.V(P.p.x + (Math.random() - .5), P.p.y + 1.22, P.p.z + (Math.random() - .5)), 2, 0xe8f8ff, { sp: .6, up: 1.3, g: 4, s: .06 });
        if ((jutt -= dt) < 0) { jutt = 12 + Math.random() * 10; say(P, pick(['kala näksas', 'ma ujun nagu kivi', 'keegi kusi siin', 'soe koht. kahtlane', 'põhja ei tunne', 'poisid, tooge õlu']), 2.4); }
      }
    };
  });
}
