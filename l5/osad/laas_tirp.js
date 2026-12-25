// Sääre Tirp on Kassari: the long stony spit into the sea as one unbroken walkable bank of pebbles to its real tip, with stones on its flanks and a board where it grows narrow.
{
  const N = [[-111520, 73886, 2.55], [-111556, 73908, 1.35], [-111591, 73928, .8], [-111625, 73949, .75], [-111658, 73971, .65], [-111691, 73994, .5], [-111719, 74024, .5], [-111747, 74053, .5], [-111778, 74098, .5], [-111820, 74175, .5], [-111865, 74245, .5], [-111905, 74305, .5], [-111945, 74368, .5], [-111985, 74425, .5], [-112035, 74472, .5], [-112090, 74506, .5], [-112125, 74529, .5], [-112168, 74558, .5]];
  const P = []; let kokku = 0; for (let i = 0; i + 1 < N.length; i++) kokku += Math.hypot(N[i + 1][0] - N[i][0], N[i + 1][1] - N[i][1]);
  { let s = 0; for (let i = 0; i + 1 < N.length; i++) { const a = N[i], b = N[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 7); for (let k = 0; k < n; k++) { const q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, 4.6 - 2.4 * (s + l * t) / kokku]; P.push([q(k / n), q((k + 1) / n)]); } s += l; } }
  Osa(G => {
    const T = G.T; let M = null, MS = null, MK = null;
    // l4/osad/meri.js takes any land under 16 m wide for a mole and pours concrete over it: in the tiles of the spit it gets the sea polygons under another name, so this shore stays a shore
    const vaigista = () => { const m = G.W.OSAD?.meri; if (!m?.tile || m.laasTirp) return; const vana = m.tile; m.laasTirp = 1; m.tile = t => { const meie = t.i >= -440 && t.i <= -436 && t.j >= 288 && t.j <= 292 ? t.a.filter(a => a.t == 0) : []; for (const a of meie) a.t = 9; try { return vana.call(m, t); } finally { for (const a of meie) a.t = 0; } }; };
    vaigista();
    return {
      id: 'laas_tirp', fresh: () => (vaigista(), {}), start: vaigista, cont: vaigista,
      // whoever gets into the water beside the bank (or is put down under it) is straight away back up on the stones
      tick() {
        const q = G.P.p; if (G.P.f || G.P.car || G.P.sc || G.W.ilm || q.y > -.15 || q.x > -111500 || q.x < -112200 || q.z < 73850 || q.z > 74600) return;
        let best = 14, u; for (const [A, B] of P) { const dx = B[0] - A[0], dz = B[1] - A[1], k = Math.max(0, Math.min(1, ((q.x - A[0]) * dx + (q.z - A[1]) * dz) / (dx * dx + dz * dz))), x = A[0] + dx * k, z = A[1] + dz * k, d = Math.hypot(q.x - x, q.z - z); if (d < best) { best = d; const w = Math.min(1, Math.max(0, A[3] - .6) / (d || 1)); u = [x + (q.x - x) * w, A[2] + (B[2] - A[2]) * k, z + (q.z - z) * w]; } }
        if (u) { q.set(...u); G.P.v.set(0, 0, 0); }
      },
      tile(t) {
        const pos = [], col = [], c = new T.Color(), top = [], uv = [];
        const nel = (a, b, d, e, h) => { c.setHex(h); for (const s of [a, b, d, a, d, e]) { pos.push(...s); col.push(c.r, c.g, c.b); } };
        const kivi = (x, y, z, r, h, k) => { const q = [0, 1, 2, 3, 4].map(i => [x + Math.sin(i * 1.2566 + k) * r, y, z + Math.cos(i * 1.2566 + k) * r]); for (let i = 0; i < 5; i++) { c.setHex(h); for (const s of [q[i], q[(i + 1) % 5], [x, y + r * .75, z]]) { pos.push(...s); col.push(c.r, c.g, c.b); } } };
        const siin = (x, z) => x >= t.x && x < t.x + 256 && z >= t.z && z < t.z + 256;
        P.forEach(([A, B], i) => {
          if (!siin((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)) return;
          const ax = A[0] - t.x, az = A[1] - t.z, bx = B[0] - t.x, bz = B[1] - t.z, l = Math.hypot(bx - ax, bz - az), nx = (bz - az) / l, nz = -(bx - ax) / l;
          t.tekk(ax, az, bx, bz, A[3] + B[3], A[2], B[2]);
          const p = (q, x, z, o, y) => [x + nx * o, y ?? q[2] + .03, z + nz * o];
          for (const q of [[A, ax, az, A[3]], [B, bx, bz, B[3]], [B, bx, bz, -B[3]], [A, ax, az, A[3]], [B, bx, bz, -B[3]], [A, ax, az, -A[3]]]) { const v = p(...q); top.push(...v); uv.push((v[0] + t.x) / 3, (v[2] + t.z) / 3); }
          for (const s of [1, -1]) { const a = p(A, ax, az, s * A[3]), b = p(B, bx, bz, s * B[3]), d = p(B, bx, bz, s * (B[3] + 3), -.45), e = p(A, ax, az, s * (A[3] + 3), -.45); s > 0 ? nel(a, e, d, b, 0x8e877a) : nel(a, b, d, e, 0x8e877a); }
          for (let k = 0; k < 30; k++) { const h = (i * 137 + k * 61) % 101 / 101, h2 = (i * 53 + k * 29) % 97 / 97, x = ax + (bx - ax) * h, z = az + (bz - az) * h, w = A[3] + (B[3] - A[3]) * h, o = (k % 2 ? 1 : -1) * (k < 24 ? h2 * w : w + .2 + h2 * 2.6), y = A[2] + (B[2] - A[2]) * h; kivi(x + nx * o, k < 24 ? y : y - Math.max(0, Math.abs(o) - w) * .25 - .05, z + nz * o, k < 24 ? .06 + h2 * .1 : .2 + h * h2 * .7, [0x9a948a, 0xc4bcac, 0x7c766c, 0xa89480][(i + k) % 4], k); }
          if (i == P.length - 1) for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; kivi(bx + Math.sin(a) * (B[3] + .6), .1, bz + Math.cos(a) * (B[3] + .6), .6, 0x8a847a, k); }
        });
        // the board where the spit grows narrow
        const sx = -111561, sz = 73915.5;
        if (siin(sx, sz)) {
          const x = sx - t.x, z = sz - t.z;
          for (const o of [-.7, .7]) { const u = x + o * .55, v = z - o * .83; nel([u - .05, .8, v], [u + .05, .8, v], [u + .05, 2.6, v], [u - .05, 2.6, v], 0x5a4632); t.ring(u, v, .12, 3); }
          MS ||= (() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const g = cv.getContext('2d'); g.fillStyle = '#2e4a3a'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'bold 40px Arial'; g.fillText('SÄÄRE TIRP', 128, 46); g.font = '24px Arial'; g.fillText('tipuni 900 m', 128, 80); return G.W.vmat({ map: new T.CanvasTexture(cv) }); })();
          for (const [ry, o] of [[.588, .06], [.588 + Math.PI, -.06]]) { const m = new T.Mesh(new T.PlaneGeometry(1.8, .68), MS); m.position.set(x + Math.sin(.588) * o, 2.35, z + Math.cos(.588) * o); m.rotation.y = ry; t.g.add(m); }
        }
        // every face that lies flat must look up
        for (const [v, w] of [[pos, col], [top, uv]]) { const n = w == uv ? 2 : 3; for (let i = 0; i < v.length; i += 9) if ((v[i + 5] - v[i + 2]) * (v[i + 6] - v[i]) - (v[i + 3] - v[i]) * (v[i + 8] - v[i + 2]) < -1e-6) { for (let k = 0; k < 3; k++) { const q = v[i + 3 + k]; v[i + 3 + k] = v[i + 6 + k]; v[i + 6 + k] = q; } const j = i / 3 * n; for (let k = 0; k < n; k++) { const q = w[j + n + k]; w[j + n + k] = w[j + 2 * n + k]; w[j + 2 * n + k] = q; } } }
        if (top.length) {
          MK ||= (() => { let q = 7; const rr = () => (q = q * 16807 % 2147483647) / 2147483647, cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#8f8775'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1100; i++) { g.fillStyle = ['#aba493', '#9a9280', '#767063', '#bcb6a6', '#857466', '#635f58'][rr() * 6 | 0]; g.beginPath(); g.ellipse(8 + rr() * 240, 8 + rr() * 240, 2 + rr() * 6, 1.5 + rr() * 4, rr() * 3, 0, 7); g.fill(); } const tx = new T.CanvasTexture(cv); tx.wrapS = tx.wrapT = T.RepeatWrapping; return G.W.vmat({ map: tx }); })();
          const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(top, 3)); e.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); e.computeVertexNormals(); const n = new T.Mesh(e, MK); n.userData.kaugelt = 1; t.g.add(n);
        }
        if (!pos.length) return;
        M ||= G.W.vmat({ vertexColors: true });
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
        const m = new T.Mesh(g, M); m.userData.kaugelt = 1; t.g.add(m);
      }
    };
  });
}
