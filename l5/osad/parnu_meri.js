// Pärnu madal meri: a sandy bottom under the sea off the beach (knee deep, ankle deep on the bars, one deep hole). G.varu.parnu_meri is its map for l5/lood/parnu_meri.js.
// (u, d): metres from the beach point, d out to sea, u along the shore to the east. Water is at y 0.
{
  Osa(G => {
    const X = -12950, Z = 117520, A = -.405, s = Math.sin(A), c = Math.cos(A), POLV = -.42, PAHK = -.11;
    const pt = (u, d) => [X + c * u + s * d, Z + c * d - s * u], ud = (x, z) => [c * (x - X) - s * (z - Z), s * (x - X) + c * (z - Z)];
    const U0 = -40, U1 = 70, D0 = 12, D1 = 262, AUK = { u: 8, d: 232, r: 4.5 }, MADALAD = [{ u: 14, d: 62, r: 7 }, { u: 4, d: 112, r: 13 }, { u: 30, d: 184, r: 10 }];
    G.varu.parnu_meri = { pt, ud, A, AUK, MADALAD, POLV, PAHK };
    // one strip across, cut into pieces a tile can hold; a deck reaches 1 m past its ends, so the ends are pulled in
    const riba = (t, d, u0, u1, y, lai) => { const n = Math.ceil((u1 - u0) / 12); for (let i = 0; i < n; i++) { const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n, [mx, mz] = pt((a + b) / 2, d); if (Math.floor(mx / 256) != t.i || Math.floor(mz / 256) != t.j) continue; const p = pt(a, d), q = pt(b, d); t.tekk(p[0] - t.x, p[1] - t.z, q[0] - t.x, q[1] - t.z, lai, y, y); } };
    return {
      id: 'parnu_meri',
      tile(t) {
        const [u, d] = ud(t.x + 128, t.z + 128); if (u < U0 - 200 || u > U1 + 200 || d < D0 - 200 || d > D1 + 200) return;
        for (let q = D0; q <= D1; q += 2) { const k = Math.abs(q - AUK.d), R = AUK.r + 1; if (k < R) { const h = Math.sqrt(R * R - k * k); riba(t, q, U0, AUK.u - h - 1, POLV, 2.3); riba(t, q, AUK.u + h + 1, U1, POLV, 2.3); } else riba(t, q, U0, U1, POLV, 2.3); }
        for (const m of MADALAD) for (let q = -m.r + 1; q < m.r; q += 1.6) { const h = Math.sqrt(m.r * m.r - q * q) - 1; if (h > .3) riba(t, m.d + q, m.u - h, m.u + h, PAHK, 1.9); }
      }
    };
  });
}
