// Kuremaa mõisa tuuleveski: the round tapering stone body of a Dutch-type mill, its turning-style wooden cap and four lattice sails. Outside only. Frame: the middle of the tower, +z the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KI = 0xa89c88, KI2 = 0x827866, KI3 = 0xc2b6a0, PU = 0x8a6440, TU = 0x4a3222, VA = 0xe8e2d0, KA = 0x5a4c3a;
  const HY = 10.4, HR = 7.6, HZ = 5.3;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length]); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    const tahvel = (t, w, h, x, y, z, a = 0, so) => { const m = K.silt(t, w, h, so || { bg: '#e8dcb8', fg: '#3a2414' }); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const nurk = (c, pts, o) => { const p = [], [a, b, d] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], s = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = s < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); };
    const katus = (c, x0, z0, x1, z1, y, h, inset = 0, gc = c, piki = false) => {
      const P = (u, w, v) => piki ? [v, w, u] : [u, w, v], [u0, u1, v0, v1] = piki ? [z0, z1, x0, x1] : [x0, x1, z0, z1], m = (v0 + v1) / 2, N = (u, w, v) => P(u, w, v);
      nurk(c, [P(u0, y, v0), P(u1, y, v0), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, -1));
      nurk(c, [P(u0, y, v1), P(u1, y, v1), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, 1));
      for (const [u, q, s] of [[u0, u0 + inset, -1], [u1, u1 - inset, 1]]) nurk(inset ? c : gc, [P(u, y, v0), P(u, y, v1), P(q, y + h, m)], N(s, inset ? .5 : 0, 0));
    };
    return { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, nurk, katus };
  };
  const r = y => 4.8 - (y / 9.4) * 1.3;
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, tahvel } = abi(K);
    cyl(KI2, 0, -2.5, 0, 4.95, 4.82, 2.9, 14); cyl(KI, 0, .4, 0, 4.8, 3.5, 9, 14);
    for (let i = 0; i < 90; i++) { const y = .5 + (i * 37 % 86) / 10, a = i * 2.4, q = r(y) - .06; if (Math.cos(a) > .9 && y < 3) continue; const m = K.mesh(new T.BoxGeometry(.45 + i % 3 * .15, .24 + i % 2 * .08, .14), K.mat([KI2, KI3, 0x968a76][i % 3]), Math.sin(a) * q, y, Math.cos(a) * q); m.rotation.y = a; }
    cyl(TU, 0, 9.4, 0, 3.75, 3.75, .3, 14); cyl(PU, 0, 9.7, 0, 3.65, 3.1, 1.6, 8); cyl(KA, 0, 11.3, 0, 3.25, .12, 2.1, 8); cyl(TU, 0, 13.3, 0, .1, .1, .6, 6);
    K.ring(0, 0, 4.85, -2.5, 9.4);
    box(VA, -.95, -.1, 4.3, .95, 2.75, 4.86); box(PU, -.7, -.1, 4.86, .7, 2.45, 4.92); for (const x of [-.35, .02, .39]) box(TU, x - .02, 0, 4.92, x + .02, 2.4, 4.94); box(0x222222, .4, 1.05, 4.92, .5, 1.2, 4.97);
    box(KI3, -1.3, -.7, 4.8, 1.3, 0, 6); K.pind(-1.3, 4.8, 1.3, 6, 0); box(KI2, -1.5, -1.2, 6, 1.5, -.22, 6.5); K.pind(-1.5, 6, 1.5, 6.5, -.22);
    for (const [a, y] of [[H2, 3.6], [-H2, 3.6], [PI, 3.6], [.75, 6.4], [-H2 + .7, 6.4], [2.4, 6.4]]) { const q = r(y) - .03, w = (c, wd, hh, o) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .14), K.mat(c), Math.sin(a) * (q + o), y, Math.cos(a) * (q + o)); m.rotation.y = a; }; w(VA, .95, 1.2, 0); w(0x243038, .68, .94, .04); w(VA, .07, .94, .08); w(VA, .68, .07, .08); }
    tahvel('KUREMAA TUULIK', 2.2, .42, 0, 3.15, 4.8);
    { const m = K.mesh(new T.CylinderGeometry(.3, .3, 2.6, 8), K.mat(TU), 0, HY, HZ - 1.3); m.rotation.x = H2; }
    const pool = new T.Group(); pool.position.set(0, HY, HZ + .05); K.g.add(pool); K.lahti(pool);
    const tee = (w, h, d, x, y, a, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)); m.position.set(x, y, 0); m.rotation.z = a; pool.add(m); };
    for (let k = 0; k < 4; k++) { const a = k * H2 + PI / 4, c = Math.cos(a), s = Math.sin(a); tee(HR, .2, .14, c * HR / 2, s * HR / 2, a, TU); for (let u = 1.8; u <= HR; u += .82) tee(.08, 1.35, .08, c * u - s * .68, s * u + c * .68, a, PU); for (const v of [.7, 1.34]) tee(HR - 1.8, .07, .08, c * (HR + 1.8) / 2 - s * v, s * (HR + 1.8) / 2 + c * v, a, PU); }
    tee(.8, .8, .4, 0, 0, 0, TU);
    let kiirus = K.o.tiivad ? .5 : 0; K.tick(dt => { kiirus += Math.max(-dt * .25, Math.min(dt * .25, (K.o.tiivad ? .5 : 0) - kiirus)); pool.rotation.z -= kiirus * dt; });
    const px = 3.4, pz = 6.2, py = maa(px, pz);
    box(TU, px - .08, py - .3, pz - .08, px + .08, py + 1.1, pz + .08); box(0xa8382c, px - .3, py + 1.1, pz - .1, px + .3, py + 1.4, pz + .1); K.ring(px, pz, .2, py - 1, py + 1.4);
    K.tegu({ id: 'pidur', x: px, z: pz + .6, y: maa(px, pz + .6), r: 1.2, label: () => K.o.tiivad ? 'Pane tiivad seisma' : 'Vabasta pidur', fn: () => { K.o.tiivad = K.o.tiivad ? 0 : 1; heli('kolks'); say(K.o.tiivad ? 'kriiiks, läks käima' : 'pidur peale, puhkab'); if (K.o.tiivad) punkt('tiivad', 60, 'panid Kuremaa veski käima'); } });
    jutt('uks', 0, 5.4, 'Koputa veski uksele', ['KOP KOP', 'seest ei vasta keegi. tuul vastab', 'näitus on üleval, võti on kellelgi teisel', 'uks on kindlam kui minu tulevik'], { r: 1 });
    for (let i = 0; i < 2; i++) { const x = -3.9 - i * .5, z = 5.2 + i * 1.1, y = maa(x, z); cyl(KI2, x, y - .3, z, .75, .72, .55, 14); cyl(TU, x, y + .25, z, .13, .13, .02, 6); K.ring(x, z, .75, y - 1, y + .4); }
    jutt('kivi', -3.2, 6.6, 'Vaata veskikivi', ['raske nagu esmaspäev', 'see jahvatas kuuskümmend aastat', 'rattaks ei kõlba'], { y: maa(-3.2, 6.6), tee: () => punkt('kivi', 20, 'uurisid veskikivi') });
    const by = maa(-1, 9); K.asi('pink', -3, 9.4, PI, { y: maa(-3, 9.4) }); K.iste(-3, 9.4, PI, { h: maa(-3, 9.4) + .46 });
    K.inimene({ x: 1.9, z: 6.9, y: maa(1.9, 6.9), a: -.2, nimi: 'veskivaht Arvo', jutt: ['saja viiekümne aasta vana. mina olen natuke noorem', 'ainult pea keerab, keha seisab. nagu mina', 'kunagi taheti siit silo teha. kujuta ette', 'hollandi tüüpi, mina olen kohalik'], look: { top: 0x55684a, hair: 0xb8b4ac, age: 63 } });
  }
  const kauge = K => { const c = (col, y, r0, r1, h, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(col), 0, y + h / 2, 0); c(KI, 0, 4.8, 3.5, 9.4); c(PU, 9.4, 3.7, 3.1, 1.9); c(KA, 11.3, 3.2, .1, 2.1); for (const q of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(.5, HR * 2, .15), K.mat(PU), 0, HY, HZ); m.rotation.z = q * PI / 4; } };
  Koht({ id: 'kuremaa_tuulik', nimi: 'Kuremaa tuulik', x: 104561.2, z: 74101.1, a: .506, r: 24, kaugus: 450, etak: [517010], jata: false, takso: [104565.2, 74110.4, -0.91], valis, kauge, tapp: [] });
}
