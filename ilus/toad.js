// Levels 4 and 5 on the realistic side: rooms and handmade places. What looks like wood gets grain along its longest edge, walls plaster, floors boards or gloss, metal and cloth their own surface;
// boxes get soft edges that catch the light, and everything round gets a finer shape. See ilus/LEPING.md
// Nothing is built twice: the melted meshes of linn.js (sulata) keep their corners in the same order and get longer lists, the materials a second program. With the slider at 0 the old lists and the old program are back.
ILUS.pinnad.osad.toad = (() => {
  const T = THREE, I = window.ILUS, P = I.pinnad, K = P.K, W = World, tase = P.tase, { abs, min, max, sqrt, round, floor, hypot } = Math; if (!W.TAE) return { ootel: 0, kaader() { }, kinni() { } };

  // ---------- what a thing is made of: by its name in the room, else by its colour. [layer, strength %, roughness (128 as in the picture), how the picture lies: 0 along the longest edge, 1 as the room lies]
  const NIMEGA = {}, n = (l, ...q) => { for (const k of l.split(' ')) NIMEGA[k] = q; }; // the wooden parts of these stay wood
  n('diivan tugitool voodi padi ootetoolid rongipink nari riidestange mannekeen lapid kontoritool', 'kangas', 48, 134, 0); n('baaripukk kott jooksulint pink_joud trenazoor matt arstilaud', 'nahk', 110, 128, 0); n('vaip', 'vaip', 130, 140, 1);
  n('kraanikauss vann dussikabiin pott taldrik klaasid siiber', 'sile', 22, 60, 0); n('kylmik kylmkapp pesumasin pliit kylmlett veeautomaat printer arvuti telekas automaat isekassa kassa mangumasin', 'sile', 26, 84, 0);
  n('radiaator kary riiul_pood riiul_ladu kapid seif elektrikapp kang trapkang hantel hantliriiul ketas kettariiul puur redel tooriist tooriistakapp tostuk auto_tostuk trepp_metall turvavarav kassalint grill katel masin generaator kompressor saekaater puuriit jalgratas olletapp kohvimasin roobas', 'metall', 60, 134, 0);
  n('altar sammas byst', 'kivi', 70, 118, 1); n('ahi kamin pitsaahi', 'krohv', 60, 118, 1); n('kaubaalus kast kastivirn', 'laud', 110, 128, 0);
  const HSL = {}, C0 = new T.Color(), varvid = new Map();
  const varvist = (r, g, b) => { const v = round(r * 1023) * 1048576 + round(g * 1023) * 1024 + round(b * 1023); let l = varvid.get(v); if (l) return l; const h = C0.setRGB(r, g, b).getHSL(HSL, T.SRGBColorSpace); l = h.h > .03 && h.h < .125 && h.s > .2 && h.s < .8 && h.l > .1 && h.l < .64 ? ['puit', 125, 128, 0] : h.s < .14 ? h.l > .72 ? ['sile', 34, 120, 0] : ['raud', 55, 122, 0] : ['sile', 55, 126, 0]; l.puit = l[0] == 'puit'; l.h = h.h; l.s = h.s; l.l = h.l; varvid.set(v, l); return l; };
  const lai = l => l.lk ||= [K[l[0]][0], l[1], l[2], l[3]], LAGI = [['krohv', 26, 128, 1], ['vooder', 90, 128, 1]], POR = { puit: ['porand', 90, 128, 1], vaip: ['vaip', 100, 130, 1], sees: ['betoon', 45, 82, 1], valjas: ['betoon', 45, 128, 1] }, SEIN = { puit: ['vooder', 90, 128, 1], tellis: ['tellis', 90, 128, 1], muu: ['krohv', 34, 128, 1] };

  // ---------- one melted mesh (three corners a triangle, never shared). Finds the flat faces (two triangles that make a rectangle), says what each is made of, and rounds what is round
  const Q = 1000, voti3 = (x, y, z) => (round(x * Q) + 65536) * 17179869184 + (round(y * Q) + 65536) * 131072 + round(z * Q) + 65536;
  function pinnad(A, asjad, tuba, puude) { // -> aTahk (place on the face from its middle, half sizes), aLiik
    const { P: p, N: nn, C: c, V: yks } = A, m = p.length / 9, TA = new Float32Array(m * 12), LI = new Uint8Array(m * 12), kast = new Float32Array(m), lame = new Uint8Array(m), nelik = [];
    for (let t = 0; t < m; t++) { const i = t * 9; lame[t] = nn[i] * nn[i + 3] + nn[i + 1] * nn[i + 4] + nn[i + 2] * nn[i + 5] > .9995 && nn[i] * nn[i + 6] + nn[i + 1] * nn[i + 7] + nn[i + 2] * nn[i + 8] > .9995 ? 1 : 0; }
    const sama = (a, b) => abs(p[a] - p[b]) < 1e-4 && abs(p[a + 1] - p[b + 1]) < 1e-4 && abs(p[a + 2] - p[b + 2]) < 1e-4;
    for (let t = 0; t + 1 < m; t++) {
      if (!lame[t] || !lame[t + 1]) continue; const i = t * 9, j = i + 9; if (nn[i] * nn[j] + nn[i + 1] * nn[j + 1] + nn[i + 2] * nn[j + 2] < .9995) continue;
      let u = -1, v = -1, n1 = 0, kes = [-1, -1, -1]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (sama(i + a * 3, j + b * 3)) { kes[a] = b; n1++; } if (n1 != 2) continue; u = kes.indexOf(-1); v = 3 - kes[(u + 1) % 3] - kes[(u + 2) % 3];
      const o = i + u * 3, s = i + (u + 1) % 3 * 3, w = i + (u + 2) % 3 * 3, x1 = p[s] - p[o], y1 = p[s + 1] - p[o + 1], z1 = p[s + 2] - p[o + 2], x2 = p[w] - p[o], y2 = p[w + 1] - p[o + 1], z2 = p[w + 2] - p[o + 2], l1 = hypot(x1, y1, z1), l2 = hypot(x2, y2, z2); if (l1 < .002 || l2 < .002 || abs(x1 * x2 + y1 * y2 + z1 * z2) > .02 * l1 * l2) continue;
      const q = j + v * 3; if (abs(p[o] + x1 + x2 - p[q]) + abs(p[o + 1] + y1 + y2 - p[q + 1]) + abs(p[o + 2] + z1 + z2 - p[q + 2]) > .003) continue;
      const vah = l2 > l1 * 1.02, e = { t, h1: (vah ? l2 : l1) / 2, h2: (vah ? l1 : l2) / 2, x: p[o] + (x1 + x2) / 2, y: p[o + 1] + (y1 + y2) / 2, z: p[o + 2] + (z1 + z2) / 2, ny: nn[i + 1], k: abs(vah ? y1 / l1 : y2 / l2) > .7 ? (vah ? l1 : l2) : abs(vah ? y2 / l2 : y1 / l1) > .7 ? (vah ? l2 : l1) : 0, i };
      const pane = (k, a, b) => { const d = k / 3 * 4; TA[d] = vah ? b : a; TA[d + 1] = vah ? a : b; TA[d + 2] = e.h1; TA[d + 3] = e.h2; }; pane(o, -l1 / 2, -l2 / 2); pane(s, l1 / 2, -l2 / 2); pane(w, -l1 / 2, l2 / 2); pane(q, l1 / 2, l2 / 2); pane(j + kes[(u + 1) % 3] * 3, l1 / 2, -l2 / 2); pane(j + kes[(u + 2) % 3] * 3, -l1 / 2, l2 / 2);
      nelik.push(e); kast[t] = kast[t + 1] = nelik.length; t++;
    }
    // walls are the colours that stand taller than a man over a wide piece; the pieces over the doors have the same colour
    const seinad = new Map(), vv = i => c ? round(c[i] * 255) * 65536 + round(c[i + 1] * 255) * 256 + round(c[i + 2] * 255) : 0; if (c || yks) for (const e of nelik) if (abs(e.ny) < .1 && e.k > 2 && e.h1 * e.h2 * 4 > 1.2) { const k = vv(e.i); seinad.set(k, (seinad.get(k) || 0) + e.h1 * e.h2 * 4); }
    const ruut = new Map(); for (const a of asjad) if (NIMEGA[a.n]) { const co = Math.cos(a.a), si = Math.sin(a.a), r = hypot(a.w, a.d) / 2 + .1, b = { a, co, si }; for (let i = floor(a.x - r); i <= floor(a.x + r); i++) for (let j = floor(a.z - r); j <= floor(a.z + r); j++) { const k = i + ',' + j; (ruut.get(k) || ruut.set(k, []).get(k)).push(b); } }
    const kelle = (x, y, z) => { for (const { a, co, si } of ruut.get(floor(x) + ',' + floor(z)) || []) { const u = x - a.x, v = z - a.z; if (abs(u * co - v * si) < a.w / 2 + .06 && abs(u * si + v * co) < a.d / 2 + .06 && y > a.y - .01 && y < a.y + a.h + .12) return a.n; } return null; };
    for (let t = 0; t < m; t++) {
      const i = t * 9, e = kast[t] ? nelik[kast[t] - 1] : null, x = (p[i] + p[i + 3] + p[i + 6]) / 3, y = (p[i + 1] + p[i + 4] + p[i + 7]) / 3, z = (p[i + 2] + p[i + 5] + p[i + 8]) / 3, S = e ? e.h1 * e.h2 * 4 : 0; let l, serv = 1;
      if (!c && !yks) { // drawn things: the shader finds the wood by its colour
        for (let q = 0; q < 3; q++) { const d = t * 12 + q * 4; LI[d] = 255; LI[d + 1] = 100; LI[d + 2] = 128; LI[d + 3] = e && !puude[t] && min(e.h1, e.h2) < .9 ? 2 : 0; } continue; }
      const v = c ? varvist(c[i], c[i + 1], c[i + 2]) : yks, nm = ruut.size ? kelle(x, y, z) : null, k = vv(i);
      if (nm && !(v.puit && !/^(kast|kastivirn|kaubaalus)$/.test(nm))) l = NIMEGA[nm];
      else if (e && e.ny < -.9 && y > 2 && S > 1.5) { l = LAGI[v.puit ? 1 : 0]; serv = 0; }
      else if (e && e.ny > .9 && S > 2.2 && (tuba ? abs(y) < .06 : y < .6)) { l = v.puit ? POR.puit : v.s > .22 && v.l < .5 ? POR.vaip : tuba ? POR.sees : POR.valjas; serv = 0; }
      else if (e && abs(e.ny) < .1 && (puude[t] || seinad.has(k) && max(e.h1, e.h2) > .12 || S > 5)) { l = v.puit && v.l < .5 ? SEIN.puit : v.h < .035 && v.s > .3 && v.l < .5 ? SEIN.tellis : SEIN.muu; serv = 0; }
      else l = v;
      const d = lai(l); for (let q = 0; q < 3; q++) { const s = t * 12 + q * 4; LI[s] = d[0]; LI[s + 1] = d[1]; LI[s + 2] = d[2]; LI[s + 3] = d[3] + serv * 2; }
    }
    return { TA, LI, lame };
  }
  // walls stand in pieces, left and right of every door: through the hair between two pieces their bright ends shine. Pieces that touch are made 3 mm longer, so they lap over, and the end between them draws back
  function jatkud(p, nn, puude) { // puude: marks the triangles of such pieces
    const m = p.length / 9, l = [], N3 = t => [nn[t * 9], nn[t * 9 + 1], nn[t * 9 + 2]], vastu = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] < -.999;
    for (let t = 0; t + 11 < m; t++) { const a = N3(t); if (abs(a[1]) > .01) continue; const b = N3(t + 2), u = N3(t + 4), v = N3(t + 6), w = N3(t + 8), z = N3(t + 10); if (abs(u[1]) < .99 || !vastu(a, b) || !vastu(u, v) || !vastu(w, z)) continue; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = t * 9; i < t * 9 + 108; i += 3) { const X = p[i] * a[0] + p[i + 2] * a[2], Z = p[i] * w[0] + p[i + 2] * w[2], Y = p[i + 1]; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Z < z0) z0 = Z; if (Z > z1) z1 = Z; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
      const dx = x1 - x0, dz = z1 - z0; if (y1 - y0 > .25 && min(dx, dz) > .04 && min(dx, dz) < .5 && max(dx, dz) > .12) l.push(dx > dz ? { t, a, w, x0, x1, y0, y1, z0, z1 } : { t, a: w, w: [-a[0], 0, -a[2]], x0: z0, x1: z1, y0, y1, z0: -x1, z1: -x0 }); t += 11; }
    if (l.length < 2 || l.length > 900) return p; let P2 = null; const lisa = (b, k, s) => { P2 ||= p.slice(); for (let i = b.t * 9; i < b.t * 9 + 108; i += 3) if (abs(p[i] * b.a[0] + p[i + 2] * b.a[2] - k) < 1e-3) { const ots = abs(nn[i] * b.a[0] + nn[i + 2] * b.a[2]) > .9, q = ots ? -s * 3 : s, z = !ots ? 0 : p[i] * b.w[0] + p[i + 2] * b.w[2] > (b.z0 + b.z1) / 2 ? -.007 : .007; P2[i] = p[i] + b.a[0] * q + b.w[0] * z; P2[i + 2] = p[i + 2] + b.a[2] * q + b.w[2] * z; } };
    for (const A of l) for (const B of l) { if (A === B || abs(A.a[0] * B.a[2] - A.a[2] * B.a[0]) > .01) continue; const e = A.a[0] * B.a[0] + A.a[2] * B.a[2] > 0 ? 1 : -1, bx0 = e > 0 ? B.x0 : -B.x1, bz0 = e > 0 ? B.z0 : -B.z1, bz1 = e > 0 ? B.z1 : -B.z0; if (abs(bx0 - A.x1) < .002 && abs(bz0 - A.z0) < .004 && abs(bz1 - A.z1) < .004 && min(A.y1, B.y1) - max(A.y0, B.y0) > .1) { lisa(A, A.x1, .003); lisa(B, e > 0 ? B.x0 : B.x1, e > 0 ? -.003 : .003); puude.fill(1, A.t, A.t + 12); puude.fill(1, B.t, B.t + 12); } }
    return P2 || p;
  }
  // ---------- finer round things: an edge between two different normals gets a new corner in its middle, out on the circle. A flat lid beside it takes the same corner, so no gap opens
  function ymarda(A, lame, viga, lagi) {
    const { P: p, N: nn } = A, m = p.length / 9, keskel = new Map(), E = [0, 0, 0], uusi = []; let arv = 0;
    const kesk = (a, b, tee) => { const x = (p[a] + p[b]) / 2, y = (p[a + 1] + p[b + 1]) / 2, z = (p[a + 2] + p[b + 2]) / 2, k = voti3(x, y, z); let q = keskel.get(k); if (q !== undefined || !tee) return q || null; const d = nn[a] * nn[b] + nn[a + 1] * nn[b + 1] + nn[a + 2] * nn[b + 2]; if (d > .998 || d < -.1) { return null; }
      const co = sqrt((1 + d) / 2), al = 1 / ((1 + co) * co), u = x - p[a], v = y - p[a + 1], w = z - p[a + 2], s0 = u * nn[a] + v * nn[a + 1] + w * nn[a + 2], s1 = -(u * nn[b] + v * nn[b + 1] + w * nn[b + 2]), dx = -(s0 * nn[a] + s1 * nn[b]) / 2 * al, dy = -(s0 * nn[a + 1] + s1 * nn[b + 1]) / 2 * al, dz = -(s0 * nn[a + 2] + s1 * nn[b + 2]) / 2 * al, h = hypot(dx, dy, dz);
      if (h < viga || h > .3 || s0 > 1e-4 || s1 > 1e-4 /* hollow or odd: leave it */) { keskel.set(k, null); return null; } let a1 = nn[a] + nn[b], b1 = nn[a + 1] + nn[b + 1], c1 = nn[a + 2] + nn[b + 2]; const l = hypot(a1, b1, c1) || 1; q = [x + dx, y + dy, z + dz, a1 / l, b1 / l, c1 / l, h]; keskel.set(k, q); return q; };
    for (let t = 0; t < m; t++) if (!lame[t]) { const i = t * 9; kesk(i, i + 3, 1); kesk(i + 3, i + 6, 1); kesk(i + 6, i, 1); }
    if (!keskel.size) return null;
    for (let k1 = 0; k1 < 5; k1++) { arv = uusi.length = 0; for (let t = 0; t < m; t++) { const i = t * 9; E[0] = kesk(i, i + 3, 0); E[1] = kesk(i + 3, i + 6, 0); E[2] = kesk(i + 6, i, 0); const k = (E[0] ? 1 : 0) + (E[1] ? 1 : 0) + (E[2] ? 1 : 0); if (!k) continue; arv += k + 1; uusi.push([t, E[0], E[1], E[2]]); } if (arv <= lagi) break; viga *= 1.7; for (const [k, q] of keskel) if (q && q[6] < viga) keskel.set(k, null); } /* too many: only the coarsest */ if (arv > lagi) return null;
    if (!arv) return null; // new corners: [old corner a, old corner b, q] with b = a for an old one
    const kust = new Int32Array(arv * 6), koht = new Float32Array(arv * 9), norm = new Float32Array(arv * 9), algus = new Map(); let o = 0;
    const tipp = (a, b, q, f) => { kust[o * 2] = a; kust[o * 2 + 1] = b; const i = o * 3; if (q) { koht[i] = q[0]; koht[i + 1] = q[1]; koht[i + 2] = q[2]; const l = f >= 0 ? null : q; norm[i] = l ? q[3] : nn[f]; norm[i + 1] = l ? q[4] : nn[f + 1]; norm[i + 2] = l ? q[5] : nn[f + 2]; } else { const j = a * 3; koht[i] = p[j]; koht[i + 1] = p[j + 1]; koht[i + 2] = p[j + 2]; norm[i] = nn[j]; norm[i + 1] = nn[j + 1]; norm[i + 2] = nn[j + 2]; } o++; };
    for (const [t, a, b, c] of uusi) { const v = t * 3, f = lame[t] ? v * 3 : -1, V = [[v, v, null], [v + 1, v + 1, null], [v + 2, v + 2, null]], M = [a && [v, v + 1, a], b && [v + 1, v + 2, b], c && [v + 2, v, c]], s0 = o, kolm = (x, y, z) => { tipp(...x, f); tipp(...y, f); tipp(...z, f); };
      const k = (a ? 1 : 0) + (b ? 1 : 0) + (c ? 1 : 0); if (k == 3) { kolm(V[0], M[0], M[2]); kolm(M[0], V[1], M[1]); kolm(M[2], M[1], V[2]); kolm(M[0], M[1], M[2]); }
      else if (k == 1) { const e = a ? 0 : b ? 1 : 2, x = V[e], y = V[(e + 1) % 3], z = V[(e + 2) % 3], q = M[e]; kolm(x, q, z); kolm(q, y, z); }
      else { const e = !a ? 0 : !b ? 1 : 2, x = V[e], y = V[(e + 1) % 3], z = V[(e + 2) % 3], q = M[(e + 1) % 3], r = M[(e + 2) % 3]; kolm(z, r, q); kolm(r, x, q); kolm(x, y, q); }
      algus.set(t, [s0, o]); }
    return { kust, koht, norm, algus, n: o };
  }
  function pikenda(S, st, R1, muuda) { const n0 = S.length, O = new S.constructor(n0 + R1.n * st); O.set(S); for (let i = 0; i < R1.n; i++) { const a = R1.kust[i * 2] * st, b = R1.kust[i * 2 + 1] * st; for (let k = 0; k < st; k++) O[n0 + i * st + k] = muuda ? muuda[i * 3 + k] : a == b ? S[a + k] : (S[a + k] + S[b + k]) / 2; } return O; }

  // ---------- a mesh gets its lists; what haara.js (carrying things away) has cut out stays cut out
  const korras = new Map(), loe = (g, k) => g.attributes[k]?.array || P.ruumiarvud.get(g)?.[k] || null; // mesh -> what was done; ruumiarvud: the lists kept by pinnad.js
  function tee(o, asjad, tuba) {
    const g = o.geometry; if (korras.has(o) || !g?.attributes.position || g.index && !P.ruumiarvud.has(g)) return; const p = loe(g, 'position'), nn = loe(g, 'normal'), c = g.attributes.color ? loe(g, 'color') : null, u = g.attributes.uv ? loe(g, 'uv') : null; if (!(p instanceof Float32Array) || !(nn instanceof Float32Array) || p.length % 9 || p.length != nn.length || g.attributes.color && !c || g.attributes.uv && !u) return; for (const k in g.attributes) if (!NIMI1[k]) return;
    const t0 = performance.now(), mm = [].concat(o.material)[0], vana = { ...g.attributes }, m = p.length / 9; if (m > 60000) return; const puude = new Uint8Array(m), p1 = jatkud(p, nn, puude), A = { P: p, N: nn, C: c && !mm.map && c instanceof Float32Array && g.attributes.color.itemSize == 3 ? c : null, V: !c && !mm.map ? varvist(mm.color.r, mm.color.g, mm.color.b) : null }, { TA, LI, lame } = pinnad(A, asjad, tuba, puude); let S = { position: p1, normal: nn, color: c, uv: u, aTahk: TA, aLiik: LI }, ahel = [], L = lame;
    const lagi = [0, 5000, 14000, 50000][tase()], kordi = [0, 1, 2, 2][tase()]; let juurde = 0; for (let k = 0; k < kordi; k++) { const R1 = ymarda({ P: S.position, N: S.normal }, L, k ? .0018 : .0011, lagi - juurde); if (!R1) break; juurde += R1.n / 3; const n0 = L.length; for (const q in S) if (S[q]) S[q] = pikenda(S[q], vana[q]?.itemSize || 4, R1, q == 'position' ? R1.koht : q == 'normal' ? R1.norm : null); const L2 = new Uint8Array(n0 + R1.n / 3); L2.set(L); for (const [t, [a, b]] of R1.algus) if (L[t]) L2.fill(1, n0 + a / 3, n0 + b / 3); L = L2; ahel.push([n0, R1.algus]); }
    const uus = {}; for (const q in S) if (S[q]) { uus[q] = new T.BufferAttribute(S[q], vana[q]?.itemSize || 4, vana[q]?.normalized); if (q == 'aTahk' || q == 'aLiik' || VS1(mm)) uus[q].onUpload(tyhi); }
    korras.set(o, { g, vana, uus, m, n: S.position.length / 3, ahel, idx: null, vidx: g.index, sees: false }); P.ruumiarvud.delete(g); O.aeg += performance.now() - t0;
  }
  const tyhi = function () { this.array = null; }, VS1 = m => m.vertexColors && !m.map, NIMI1 = { position: 1, normal: 1, color: 1, uv: 1 }; // the city does not keep the numbers of plain melted things twice, neither do we
  function jarjekord(e, peidus) { // which triangles are drawn: an old one or the finer ones made of it
    const l = [], lisa = (t, k) => { for (let q = k; q < e.ahel.length; q++) { const s = e.ahel[q][1].get(t); if (s) { for (let i = s[0]; i < s[1]; i += 3) lisa(e.ahel[q][0] + i / 3, q + 1); return; } } l.push(t * 3, t * 3 + 1, t * 3 + 2); }; for (let t = 0; t < e.m; t++) if (!peidus || peidus.has(t)) lisa(t, 0); return new T.BufferAttribute(e.n > 65535 ? new Uint32Array(l) : new Uint16Array(l), 1);
  }
  function lyliti(o, e, v) { const g = e.g; if (o.geometry !== g) { korras.delete(o); return; } if (v == e.sees) { if (v && e.ahel.length && g.index !== e.idx) { /* something was carried away, or put back */ const a = g.index?.array, s = a && a.length < e.m * 3 ? new Set() : null; if (s) for (let i = 0; i < a.length; i += 3) s.add(a[i] / 3); e.vidx = g.index; g.setIndex(e.idx = jarjekord(e, s)); } return; }
    e.sees = v; for (const k in v ? e.uus : e.vana) g.setAttribute(k, (v ? e.uus : e.vana)[k]); if (!v) { g.deleteAttribute('aTahk'); g.deleteAttribute('aLiik'); }
    if (v) { if (e.ahel.length) { const a = g.index?.array, s = a ? new Set() : null; if (s) for (let i = 0; i < a.length; i += 3) s.add(a[i] / 3); e.vidx = g.index; g.setIndex(e.idx = jarjekord(e, s)); } } else if (e.ahel.length) g.setIndex(e.vidx); }

  // ---------- the materials: the names of linn.js get photos in place of the painted boards, the rest keeps its drawing and gets bumps, grain and gloss
  const MN = { log: ['laud', 115, 128, 0x85522c], inner: ['vooder', 105, 128, 0xd9a566], floor: ['porand', 90, 122, 0xb07a45], deck: ['terrass', 115, 128, 0x94765a], bench: ['terrass', 80, 118, 0xe6c48c], roof: ['katus', 115, 128, 0x5f5a6c], parkett: ['porand', 90, 112, 0xb88450], plaat: ['plaat', 100, 128, 0xd4d7d3], linoleum: ['betoon', 40, 84, 0xa08d6c], betoon: ['betoon', 100, 128, 0x9b9a95], vaip: ['vaip', 130, 132, 0x7a3038], tellis: ['tellis', 115, 128, 0xa55a42], tapeet: ['krohv', 26, 128, 0] };
  const NIMI = new Map(Object.entries(W.M).filter(([k, m]) => MN[k] && m.map).map(([k, m]) => [m, k])), KS = 'const vec2 tKS[' + P.N + '] = vec2[' + P.N + '](' + Object.values(K).map(k => `vec2(${k[1].toFixed(3)}, ${k[2].toFixed(3)})`).join(', ') + ');\n';
  const VP = 'attribute vec4 aTahk, aLiik; varying vec2 vTs; flat varying vec2 vTm; flat varying vec4 vTl; varying vec3 vTp, vTn; varying float vTy;\n', V = 'vTs = aTahk.xy; vTm = aTahk.z > 0. ? aTahk.zw : vec2(0.); vTl = aLiik.y > 0. ? aLiik : vec4(255., 90., 128., 0.); vTp = transformed; vTn = objectNormal; vTy = normalize(mat3(modelMatrix) * objectNormal).y;\n#ifdef USE_INSTANCING\nvTy = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal).y; vTp += vec3(instanceMatrix[3][0], 0., instanceMatrix[3][2]) * 3.7;\n#endif\n';
  const FP = KS + `precision highp sampler2DArray; uniform sampler2DArray uPind, uKalle; uniform float uPTekst, uIlus, uLumine; uniform vec4 uTk; uniform vec3 uTv; varying vec2 vTs; flat varying vec2 vTm; flat varying vec4 vTl; varying vec3 vTp, vTn; varying float vTy; vec4 tPn; float tPt = 0., tKar = .8; vec2 tU, tGx, tGy, tKalle = vec2(0.), tServ = vec2(0.);
float toaPuit(vec3 c) { c = sqrt(max(c, 0.)); float a = max(c.r, max(c.g, c.b)), b = min(c.r, min(c.g, c.b)), s = (a - b) / (a + .01), h = (c.g - b) / (a - b + .001); return step(c.b, c.g) * step(c.g, c.r) * smoothstep(.16, .28, s) * (1. - smoothstep(.8, .92, s)) * smoothstep(.16, .28, h) * (1. - smoothstep(.72, .84, h)) * smoothstep(.1, .2, a) * (1. - smoothstep(.8, .95, a)); }\n`;
  const F = `{ vec3 tA = abs(vTn); bool tk = vTm.x > 0.; vec3 px = dFdx(vTp), py = dFdy(vTp); float kiht = vTl.x, tug = vTl.y * .01, kar = (vTl.z - 128.) / 128., f = vTl.w;
 if (tA.y > max(tA.x, tA.z)) { tU = vTp.xz; tGx = px.xz; tGy = py.xz; } else if (tA.x > tA.z) { tU = vTp.zy; tGx = px.zy; tGy = py.zy; } else { tU = vTp.xy; tGx = px.xy; tGy = py.xy; }
 bool omaK = mod(f, 2.) > .5; if (tk && !omaK) { tU = vTs; tGx = dFdx(vTs); tGy = dFdy(vTs); }
 if (tk && f > 1.5) { vec2 d = vTm - abs(vTs), fw = abs(tGx) + abs(tGy); float r = min(.011, .3 * min(vTm.x, vTm.y)); tServ = clamp(1. - d / r, 0., 1.); tServ *= tServ * sign(vTs) * clamp(r / max(fw, vec2(1e-5)) * .7, 0., 1.); }
#ifdef USE_MAP
 if (uTk.x > -.5) { kiht = uTk.x; tug = uTk.y * .01; kar = (uTk.z - 128.) / 128.; tU = vMapUv; tGx = dFdx(vMapUv); tGy = dFdy(vMapUv); if (uTv.r >= 0.) diffuseColor.rgb = uTv
#ifdef USE_COLOR
 * vColor.rgb
#endif
 ; } else { /* a drawing: its lines have depth, what looks like wood gets grain */
  vec2 sz = vec2(textureSize(map, 0)), g0 = dFdx(vMapUv), g1 = dFdy(vMapUv); float lod = log2(max(max(length(g0 * sz), length(g1 * sz)), 1e-4)), sel = 1. - smoothstep(.2, 2., lod); if (sel > 0.) { vec3 y = vec3(.35, .5, .15); vec2 e = 1.1 / sz; float h = dot(sampledDiffuseColor.rgb, y), hx = dot(textureLod(map, tUv + vec2(e.x, 0.), max(lod, 0.)).rgb, y), hy = dot(textureLod(map, tUv + vec2(0., e.y), max(lod, 0.)).rgb, y); tKalle = clamp(vec2(h - hx, h - hy) / (h + .12) * 1.1, -.7, .7) * sel * (uTk.w > 1.5 ? .5 : 1.); }
  float w = toaPuit(diffuseColor.rgb); kiht = w > .5 ? ${K.puit[0]}. : ${K.sile[0]}.; tug = w > .5 ? (w - .5) * 2.2 : (.5 - w) * .7; kar = w > .5 ? -.04 : 0.; if (uTk.w > 1.5) { /* a whole place out of doors: gravel, lawns, hedges and plaster */ vec3 d = diffuseColor.rgb; float r = (d.g - max(d.r, d.b)) / (d.g + .02); if (r > .08) { kiht = vTy > .8 ? ${K.muru[0]}. : ${K.sammal[0]}.; tug = .95; kar = .05; } else if (vTy > .9 && (!tk || vTm.y > .8)) { float a = max(d.r, d.b); if (d.b > d.r * 1.12) { kiht = ${K.sile[0]}.; tug = .15; kar = 0.; } else if (a - min(d.r, min(d.g, d.b)) > a * .2) { kiht = ${K.kruus[0]}.; tug = .8; kar = .05; } else { kiht = ${K.betoon[0]}.; tug = .45; kar = 0.; } } else if (w < .5 || tA.y < .1 && vTm.y > .6) { kiht = ${K.krohv[0]}.; tug = .4; kar = 0.; } } else if (uTk.w > .5) { tU = vMapUv; tGx = g0; tGy = g1; } }
#else
 if (kiht > 200.) { float w = toaPuit(diffuseColor.rgb); kiht = w > .5 ? ${K.puit[0]}. : ${K.sile[0]}.; tug = w > .5 ? (w - .5) * 2.2 : (.5 - w) * .7; }
#endif
 vec2 su = 1. / tKS[int(kiht + .5)]; tU = tU * su + (tk && !omaK && uTk.x < 0. ? fract(vTm * vec2(37.31, 53.17) + tA.xy * 3.1) : vec2(0.)); tGx *= su; tGy *= su; tPt = tug * uPTekst; tPn = textureGrad(uKalle, vec3(tU, kiht), tGx, tGy); vec3 q = textureGrad(uPind, vec3(tU, kiht), tGx, tGy).rgb * 2.; diffuseColor.rgb *= mix(vec3(1.), q * q, min(tPt, 1.)); tKar = clamp(tPn.z + kar, .03, 1.); float sv = max(abs(tServ.x), abs(tServ.y)); diffuseColor.rgb *= 1. + .16 * sv * uPTekst;
  // snow of the weather on lawns, hedges and everything that slopes like a roof. Squares and floors are swept: what has a roof over it is not known here
  if (uLumine > .004 && vTy > .35) { vec3 c = diffuseColor.rgb; float y = max(smoothstep(.35, .7, vTy) * step(vTy, .985), smoothstep(.04, .2, (c.g - max(c.r, c.b)) / (c.g + .02)) * smoothstep(.6, .9, vTy)); if (y > .01) { float n = textureGrad(uPind, vec3(vTp.xz * .13, ${K.muld[0]}.), px.xz * .13, py.xz * .13).g + textureGrad(uPind, vec3(vTp.zx * .021, ${K.sammal[0]}.), px.zx * .021, py.zx * .021).g - .5, k = y * smoothstep(.98 - uLumine, 1.16 - uLumine, n) * .95; vec3 l = textureGrad(uPind, vec3(vTp.xz / 2.4, ${K.lumi[0]}.), px.xz / 2.4, py.xz / 2.4).rgb * 2.; diffuseColor.rgb = mix(c, vec3(.76, .8, .86) * mix(vec3(1.), l * l, .6), k); tPt *= 1. - .7 * k; tKar = mix(tKar, .9, k); } } }\n`;
  // drawings lie side by side in one picture: at the edge of a face the neighbour would shine through as a thin line, so the last pixel reads a little further in
  const FK = `#ifdef USE_MAP
 vec2 tUv = vMapUv; if (vTm.x > 0. && uTk.x < -.5 && uTk.w < .5) { vec2 gx = dFdx(vTs), gy = dFdy(vTs), s = min(max(vec2(0.), 1.35 * (abs(gx) + abs(gy)) - vTm + abs(vTs)), vTm * .5) * -sign(vTs); float det = gx.x * gy.y - gy.x * gx.y; if (abs(det) > 1e-13) tUv += dFdx(vMapUv) * ((s.x * gy.y - gy.x * s.y) / det) + dFdy(vMapUv) * ((gx.x * s.y - s.x * gx.y) / det); }
 vec4 sampledDiffuseColor = textureGrad(map, tUv, dFdx(vMapUv), dFdy(vMapUv)); diffuseColor *= sampledDiffuseColor;
#endif\n`;
  const FN = `{ vec3 e = -vViewPosition, q0 = dFdx(e), q1 = dFdy(e), a = cross(q1, normal), b = cross(normal, q0); vec2 ps = (tPn.xy * 2. - 1.) * min(tPt, 1.4); vec3 t = a * tGx.x + b * tGy.x, u = a * tGx.y + b * tGy.y; float l = dot(t, t), m = dot(u, u); vec3 n1 = normal; if (l > 0. && m > 0.) n1 += t * inversesqrt(l) * ps.x + u * inversesqrt(m) * ps.y;
 if (tServ.x != 0. || tServ.y != 0.) { vec2 s0 = dFdx(vTs), s1 = dFdy(vTs); t = a * s0.x + b * s1.x; u = a * s0.y + b * s1.y; l = dot(t, t); m = dot(u, u); if (l > 0. && m > 0.) n1 += (t * inversesqrt(l) * tServ.x + u * inversesqrt(m) * tServ.y) * .85; }
#ifdef USE_MAP
 if (tKalle.x != 0. || tKalle.y != 0.) { vec2 s0 = dFdx(vMapUv), s1 = dFdy(vMapUv); t = a * s0.x + b * s1.x; u = a * s0.y + b * s1.y; l = dot(t, t); m = dot(u, u); if (l > 0. && m > 0.) n1 += t * inversesqrt(l) * tKalle.x + u * inversesqrt(m) * tKalle.y; }
#endif
 normal = normalize(n1); }\n`;
  const LOPP = '\n#ifdef OPAQUE\nif (uIlus > .5) gl_FragColor.a = .92 + .07 * (1. - tKar);\n#endif\n';
  const uLumine = P.osad.linnapuud?.U.uLumine || { value: 0 }, mats = new Map(), tekst = f => String(f), PR = T.Material.prototype.customProgramCacheKey; let viga = 0;
  function mat(m) { // the material gets a second program; off until it is ready
    const nm = NIMI.get(m), q = nm && MN[nm], u = { uTk: { value: q ? new T.Vector4(K[q[0]][0], q[1], q[2], 0) : new T.Vector4(-1, 0, 0, m.alphaTest ? 2 : m.map?.wrapS === T.RepeatWrapping ? 1 : 0) }, uTv: { value: new T.Vector3(-1, 0, 0) } }; if (q && q[3]) { C0.set(q[3]); const v = K[q[0]][3]; u.uTv.value.set(C0.r * v[0], C0.g * v[1], C0.b * v[2]); }
    const tee1 = m.onBeforeCompile, k = m.customProgramCacheKey === PR ? () => tekst(tee1) : m.customProgramCacheKey, e = { sees: false, u }; m.onBeforeCompile = function (s, R) { tee1.call(this, s, R); if (!e.sees && !this.userData.soe) return; const v = s.vertexShader, f = s.fragmentShader; Object.assign(s.uniforms, P.U, u, { uLumine }); const V1 = v.replace('#include <common>', () => '#include <common>\n' + VP).replace('#include <project_vertex>', () => V + '#include <project_vertex>'), F1 = f.replace('#include <common>', () => '#include <common>\n' + FP).replace('#include <map_fragment>', () => FK).replace('#include <color_fragment>', () => '#include <color_fragment>\n' + F).replace('#include <normal_fragment_maps>', () => '#include <normal_fragment_maps>\n' + FN).replace('#include <opaque_fragment>', () => '#include <opaque_fragment>' + LOPP); if (F1.length < f.length + FP.length + F.length + FN.length || V1.length < v.length + VP.length + V.length) { if (!viga++) console.warn('ilus toad: teine varjutaja'); return; } s.vertexShader = V1; s.fragmentShader = F1; };
    m.onBeforeCompile.oma = tee1.oma; m.customProgramCacheKey = function () { return k.call(this) + (e.sees || this.userData.soe ? '|ilustoad' : ''); }; mats.set(m, e); return e;
  }
  const sobib = m => m?.isMeshLambertMaterial && !m.transparent && !m.userData.oma && !m.userData.ilus && (!m.alphaTest || m.map && m.vertexColors /* a whole place melted together, its fences are holes in the picture */);

  // ---------- new places are noticed by pinnad.js (it stands between linn.js and haara.js), here they are worked through before they are drawn for the first time
  const tuntud = new WeakSet(), ryhmad = new Set(); let soed = null, soeA = 0, uued = [], soeG = new T.Group(), soeT = null, jrk = [];
  function ryhm(f, g) {
    if (!tuntud.has(g)) { tuntud.add(g); ryhmad.add(g); } const tuba = 'auk' in f, asjad = f.asjad || [];
    g.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || o.userData.ilus) return; const l = [].concat(o.material); if (l.length > 1 || !sobib(l[0])) return; if (!mats.has(l[0])) { mat(l[0]); uued.push([l[0], o]); } jrk.push([o, asjad, tuba]); });
  }
  const O = { ootel: 1, korras, mats, aeg: 0, get arv() { return [ryhmad.size, korras.size, mats.size]; },
    kaader(dt, cam, mina, auto, R) {
      if (P.ruumid.length) for (const q of P.ruumid.splice(0)) if (q[1].parent) ryhm(q[0], q[1]); else if (q[2]-- > 0) P.ruumid.push(q);
      for (const [o, a, t] of jrk.splice(0)) if (o.parent) try { tee(o, a, t); } catch (e) { if (!viga++) console.error('ilus toad', e); }
      if (uued.length && !soed) { // the new programs are made ready on copies
        soeG.clear(); const l = uued.splice(0); for (const [m, q] of l) { const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; c.userData = { ...m.userData, soe: 1 }; const o = q.isInstancedMesh ? new T.InstancedMesh(q.geometry, c, 1) : new T.Mesh(q.geometry, c); o.frustumCulled = false; soeG.add(o); } const r = R.getRenderTarget(); R.setRenderTarget(soeT ||= new T.WebGLRenderTarget(4, 4)); soed = R.compile(soeG, cam, W.scene); soed.minu = l; R.setRenderTarget(r); soeA = performance.now();
      }
      if (soed && (I.kiirus.valmis(soed, R) || performance.now() - soeA > 6000)) { for (const [m] of soed.minu) { const e = mats.get(m); if (e && !e.sees) { e.sees = true; m.needsUpdate = true; } } soed = null; soeG.clear(); }
      for (const [m, e] of mats) if (!e.sees && !uued.some(q => q[0] === m) && !soed) { e.sees = true; m.needsUpdate = true; }
      for (const [o, e] of korras) { if (!o.parent) { korras.delete(o); continue; } lyliti(o, e, true); } for (const g of ryhmad) if (!g.parent) ryhmad.delete(g); O.ootel = soed || uued.length ? 1 : 0;
    },
    kinni() { for (const [m, e] of mats) if (e.sees) { e.sees = false; m.needsUpdate = true; } for (const [o, e] of korras) lyliti(o, e, false); }
  };
  return O;
})();
