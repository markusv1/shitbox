// Elistvere animal park (RMK) in the forest: log gate by the road, yellow signposts, fenced runs for the bear, lynxes, moose, bison, deer and fox, a boardwalk, information boards and a shelter; the animals are only looked at and fed. Frame: the middle of the yard, +z out to the road, +x south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 114230, Z0 = 92035;
  const POST = 0x7a5a38, LATT = 0x9a7a50, KOLL = 0xe8b830;
  const SILDID = ['ELISTVERE LOOMAPARK', 'KARU', 'ILVES', 'PÕDER', 'PIISON', 'METSKITS', 'REBANE', 'JÄNES'];
  let AT;
  const atlas = K => AT ||= K.tex(512, 512, g => {
    g.textAlign = 'center'; g.textBaseline = 'middle';
    SILDID.forEach((s, i) => { g.fillStyle = i ? '#e8b830' : '#5a3c22'; g.fillRect(0, i * 48, 512, 48); g.fillStyle = i ? '#2a1c0c' : '#f4e6b0'; g.font = `bold ${i ? 34 : 38}px Arial,sans-serif`; g.fillText(i ? (i > 0 ? '◄  ' : '') + s : s, 256, i * 48 + 25, 490); });
    g.fillStyle = '#f4f2ea'; g.fillRect(0, 384, 512, 128); g.strokeStyle = '#3a5a30'; g.lineWidth = 6; g.strokeRect(6, 390, 500, 116); g.fillStyle = '#2a3a20'; g.font = 'bold 30px Arial,sans-serif'; g.fillText('ÄRA SÖÖDA OMA VÕILEIBA', 256, 424, 470); g.font = '26px Arial,sans-serif'; g.fillText('loomad on kodus. sina oled külas', 256, 474, 470);
  });

  Koht({
    id: 'elistvere_loomapark', nimi: 'Elistvere loomapark', x: X0, z: Z0, a: -.838, r: 60, kaugus: 260, etak: [], takso: [114195, 92039.5, .85],
    valis(K) {
      const o = K.o, G = () => K.G, say = (w, t, s = 2.4) => K.G?.say(w, t, s), M = c => K.mat(c);
      const y0 = World.ground(X0, Z0), maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - y0; };
      const B = (x0, y0, z0, x1, y1, z1, c, p) => K.box(x0, y0, z0, x1, y1, z1, M(c), false, p);
      const E = (x, y, z, rx, ry, rz, c, p, n = 8) => K.mesh(new T.SphereGeometry(1, n, Math.max(4, n - 3)).scale(rx, ry, rz), M(c), x, y, z, p || undefined);
      const toru = (a, b, r0, r1, c, p, n = 5) => { const v = new T.Vector3(...a), d = new T.Vector3(...b).sub(v), L = d.length(), m = K.mesh(new T.CylinderGeometry(r1, r0, L, n), M(c), 0, 0, 0, p || undefined); m.position.copy(v).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
      const silt = (i, x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), p = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(([u, v]) => [x + u * c + .02 * s, y + v, z - u * s + .02 * c]), v1 = 1 - (i < 8 ? i * 48 : 384) / 512, v0 = v1 - (i < 8 ? 48 : 128) / 512, uv = [[0, v0], [1, v0], [1, v1], [0, v1]], g = new T.BufferGeometry(), P = [], U = []; for (const k of [0, 1, 2, 0, 2, 3]) { P.push(...p[k]); U.push(...uv[k]); } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); K.mesh(g, atlas(K)); };
      const sild = (i, x, z, a, w = 1.5, h = .3, y = 1.3) => { const g = maa(x, z); for (const s of [-w / 2 + .08, w / 2 - .08]) toru([x + s * Math.cos(a), g, z - s * Math.sin(a)], [x + s * Math.cos(a), g + y + h, z - s * Math.sin(a)], .05, .05, POST); silt(i, x, g + y, z, a, w, h); silt(i, x, g + y, z, a + PI, w, h); K.takista(x - .2, g - 1, z - .2, x + .2, g + 2, z + .2); };
      const aed = (x0, z0, x1, z1) => {
        for (const [ax, az, bx, bz] of [[x0, z1, x1, z1], [x1, z1, x1, z0], [x1, z0, x0, z0], [x0, z0, x0, z1]]) {
          const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 3.2);
          for (let i = 0; i < n; i++) { const p = k => { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; return [x, maa(x, z), z]; }, a = p(i), b = p(i + 1); toru(a, [a[0], a[1] + 2.1, a[2]], .09, .07, POST); for (const [h, r, c] of [[1.05, .05, LATT], [2, .05, LATT], [.35, .012, 0x8a9094], [.7, .012, 0x8a9094], [1.55, .012, 0x8a9094]]) toru([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], r, r, c, null, 3); }
        }
        const m = maa((x0 + x1) / 2, (z0 + z1) / 2); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x0, z1, x1, z1], [x0, z0, x0, z1], [x1, z0, x1, z1]]) K.takista(a - .12, m - 3, b - .12, c + .12, m + 2.1, d + .12);
      };
      const looma = (x, z, a, s = 1) => { const g = new T.Group(); g.position.set(x, maa(x, z), z); g.rotation.y = a; g.scale.setScalar(s); K.g.add(g); return g; };
      let VM; const uheks = g => { VM ||= new T.MeshLambertMaterial({ vertexColors: true }); g.updateMatrix(); const P = [], N = [], C = []; for (const m of [...g.children]) { m.updateMatrix(); const q = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix), c = m.material.color; P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); for (let i = 0; i < q.attributes.position.count; i++) C.push(c.r, c.g, c.b); g.remove(m); } const G1 = new T.BufferGeometry(); G1.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G1.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G1.setAttribute('color', new T.Float32BufferAttribute(C, 3)); K.mesh(G1, VM, 0, 0, 0, g); K.lahti(g); return g; };
      const jalad = (g, w, l, h, r, c) => { for (const s of [-1, 1]) for (const z of [-l, l]) toru([s * w, h, z], [s * w, 0, z + .05], r * 1.3, r, c, g); };
      const silmad = (g, x, y, z) => { for (const s of [-1, 1]) E(s * x, y, z, .035, .035, .025, 0x111111, g, 5); };
      const karu = (x, z, a) => { const g = looma(x, z, a), c = 0x5c3c22; E(0, .85, -.15, .52, .55, .85, c, g, 10); E(0, 1.05, .4, .45, .45, .45, c, g); E(0, 1.1, .92, .32, .3, .32, c, g); E(0, 1.02, 1.22, .15, .13, .18, 0xa87a50, g); E(0, 1.06, 1.4, .06, .05, .04, 0x1a1210, g, 5); for (const s of [-1, 1]) E(s * .22, 1.38, .86, .09, .1, .06, c, g, 6); silmad(g, .13, 1.2, 1.18); jalad(g, .3, .55, .7, .11, 0x4a2e18); return g; };
      const ilves = (x, z, a, s = 1) => { const g = looma(x, z, a, s), c = 0xc89a60; E(0, .62, -.1, .22, .25, .48, c, g); E(0, .9, .42, .19, .18, .18, c, g); E(0, .84, .58, .09, .07, .07, 0xf0e0c0, g, 6); for (const s1 of [-1, 1]) { toru([s1 * .12, 1.02, .4], [s1 * .15, 1.2, .38], .06, .005, c, g); toru([s1 * .15, 1.19, .38], [s1 * .16, 1.3, .38], .012, .004, 0x1a1210, g); E(s1 * .14, .82, .52, .06, .09, .05, 0xf0e0c0, g, 6); for (let i = 0; i < 3; i++) E(s1 * .205, .65 - i * .03, .14 - i * .22, .025, .04, .045, 0x6a4a28, g, 5); } silmad(g, .08, .94, .58); jalad(g, .14, .34, .52, .055, c); toru([0, .72, -.55], [0, .66, -.72], .06, .05, 0x2a1a10, g); return g; };
      const hirv = (x, z, a, s, c, sarv, kuhu) => { const g = looma(x, z, a, s); E(0, 1.25, -.1, .3, .36, .7, c, g); toru([0, 1.35, .45], [0, kuhu || 1.75, .85], .2, .12, c, g); const h = kuhu || 1.75; E(0, h + .02, 1.02, .14, .15, .3, c, g); E(0, h - .05, 1.27, .11, .1, .1, sarv == 2 ? 0x8a7260 : 0x2a1a10, g, 6); for (const s1 of [-1, 1]) { toru([s1 * .1, h + .1, .9], [s1 * .24, h + .34, .82], .06, .005, c, g); if (sarv == 2) { toru([s1 * .08, h + .16, .9], [s1 * .55, h + .45, .72], .05, .09, 0xd0c098, g); E(s1 * .66, h + .52, .72, .2, .05, .22, 0xd0c098, g, 6); for (const k of [-.18, .02, .2]) toru([s1 * .72, h + .52, .72 + k], [s1 * .9, h + .72, .72 + k], .035, .01, 0xd0c098, g); } else if (sarv) { toru([s1 * .07, h + .14, .94], [s1 * .2, h + .6, .82], .03, .015, 0xb89a70, g); toru([s1 * .14, h + .38, .88], [s1 * .22, h + .5, 1.05], .02, .008, 0xb89a70, g); } } silmad(g, .11, h + .08, 1.12); jalad(g, .2, .45, 1.1, .055, sarv == 2 ? 0xa89878 : c); E(0, 1.38, -.8, .14, .14, .08, 0xe8e0d0, g, 6); return g; };
      const piison = (x, z, a) => { const g = looma(x, z, a); E(0, 1.05, -.45, .45, .55, .75, 0x5a3a20, g); E(0, 1.35, .3, .62, .7, .65, 0x3a2414, g, 10); E(0, 1.05, 1, .33, .42, .32, 0x2a180c, g); E(0, .72, 1.12, .12, .22, .1, 0x1c1008, g, 6); for (const s of [-1, 1]) { toru([s * .26, 1.3, 1], [s * .48, 1.34, 1.02], .06, .045, 0xd8cca8, g); toru([s * .48, 1.34, 1.02], [s * .5, 1.55, 1.08], .045, .008, 0xd8cca8, g); } silmad(g, .24, 1.1, 1.27); jalad(g, .28, .6, .65, .1, 0x2a180c); toru([0, 1.2, -1.15], [0, .6, -1.3], .05, .03, 0x3a2414, g); return g; };
      const rebane = (x, z, a, s = 1) => { const g = looma(x, z, a, s); E(0, .42, 0, .15, .17, .34, 0xd8661c, g); E(0, .62, .34, .13, .12, .12, 0xd8661c, g); toru([0, .59, .4], [0, .55, .62], .07, .015, 0xf4ece0, g); for (const s1 of [-1, 1]) toru([s1 * .08, .7, .32], [s1 * .11, .88, .3], .05, .004, 0x3a1c0c, g); silmad(g, .06, .66, .44); jalad(g, .09, .22, .34, .03, 0x2a1408); toru([0, .46, -.3], [0, .36, -.7], .1, .11, 0xd8661c, g); E(0, .35, -.75, .09, .09, .12, 0xf4ece0, g, 6); return g; };
      const janes = (x, z, a) => { const g = looma(x, z, a), c = 0x9a8a74; E(0, .22, 0, .14, .16, .22, c, g); E(0, .4, .18, .1, .1, .11, c, g); for (const s of [-1, 1]) E(s * .05, .6, .14, .03, .15, .02, c, g, 6); E(0, .24, -.24, .06, .06, .05, 0xf4f0e8, g, 5); silmad(g, .06, .43, .26); return g; };
      const palk = (x, z, a, l = 1.6, r = .22) => { const y = maa(x, z), c = Math.cos(a) * l / 2, s = Math.sin(a) * l / 2; toru([x - c, y + r, z + s], [x + c, y + r, z - s], r, r * .85, 0x6a5038); };
      const kivi = (x, z, r) => { K.mesh(new T.IcosahedronGeometry(r, 0), M(0x8d8a84), x, maa(x, z) + r * .4, z).rotation.y = x; };
      const kuusk = (x, z, h) => { const y = maa(x, z); toru([x, y, z], [x, y + h * .3, z], .16, .13, 0x5a4030); for (let i = 0; i < 3; i++) toru([x, y + h * (.22 + i * .2), z], [x, y + h * (.58 + i * .2), z], h * (.2 - i * .045), 0, i % 2 ? 0x2e5a34 : 0x285030, null, 7); K.ring(x, z, .3, y - 1, y + 3); };
      { const y = maa(-25, 20); for (const x of [-28.2, -21.8]) { toru([x, y - .2, 20], [x, y + 4.2, 20], .24, .2, POST, null, 8); K.ring(x, 20, .3, y - 1, y + 4); } toru([-28.8, y + 4, 20], [-21.2, y + 4, 20], .16, .16, POST, null, 8); silt(0, -25, y + 3.1, 20.02, 0, 6, .7); silt(0, -25, y + 3.1, 19.98, PI, 6, .7); for (const s of [-1, 1]) toru([-25 + s * 2.95, y + 3.8, 20], [-25 + s * 2.7, y + 4, 20], .03, .03, 0x2b2a2e); }
      const tee = (ax, az, bx, bz, w, c) => { const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 4), nx = -(bz - az) / L * w / 2, nz = (bx - ax) / L * w / 2, P = []; for (let i = 0; i < n; i++) { const q = k => { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; return [[x + nx, maa(x + nx, z + nz) + .05, z + nz], [x - nx, maa(x - nx, z - nz) + .05, z - nz]]; }, [a, b] = q(i), [c1, d] = q(i + 1); P.push(...a, ...c1, ...d, ...a, ...d, ...b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); const m = K.mesh(g, M(c)); if (g.attributes.normal.getY(0) < 0) { for (let i = 0; i < P.length; i += 9) for (let k = 0; k < 3; k++) [P[i + 3 + k], P[i + 6 + k]] = [P[i + 6 + k], P[i + 3 + k]]; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); } return m; };
      tee(-25, 24, -25, 1, 2.6, 0xb0a28a); tee(-25, 1, 38, 1, 2.6, 0xb0a28a); tee(1, 1, 1, -26, 2.2, 0xb0a28a); tee(19, 1, 19, -26, 2.2, 0xb0a28a); tee(1, -25, 19, -25, 2.2, 0x8a6a48);
      for (let x = -23; x < 37; x += .8) { const y = maa(x, 1) + .06; B(x, y, .1, x + .62, y + .03, 1.9, Math.round(x) % 2 ? 0x8a6c4a : 0x7e6040); }
      aed(-20, -22, -2, -3); aed(4, -22, 16, -3); aed(22, -22, 40, -3); aed(22, 5, 38, 20); aed(5, 5, 19, 18); aed(-19, -34, -3, -25);
      const mati = karu(-11, -9, .3); palk(-15, -15, .5, 2.6, .3); palk(-6, -18, 2, 2.2, .25); kivi(-17, -6, .8); kivi(-4.5, -11, .5); kuusk(-17, -18, 6);
      { const y = maa(-13, -18.5); E(-13, y + .4, -18.5, 1.6, .9, 1.2, 0x6a5a48); E(-13, y + .3, -17.4, .6, .55, .3, 0x1a1210); }
      const i1 = ilves(8, -8, .6); ilves(13, -17, -2.2, .9); { const y = maa(13, -17); toru([12, y, -18], [12, y + 1.3, -18], .14, .12, POST); B(11, y + 1.3, -19, 14, y + 1.42, -16, LATT); i1.position.y = maa(8, -8); } palk(7, -14, 1, 2.2); kuusk(5.5, -20, 5); kuusk(14.5, -6, 4);
      const poder = hirv(30, -10, .2, 1.35, 0x5a3c26, 2); hirv(35, -17, -1.2, 1.15, 0x6a4a30, 0); kuusk(38, -20, 7); kuusk(24, -20, 5.5); palk(27, -16, .2, 3);
      piison(30, 11, -2.6); kivi(35, 16, 1); palk(25, 17, 1.2, 2);
      hirv(9, 10, 2.7, .72, 0xb07840, 1); hirv(15, 14, -2, .62, 0xb88248, 0, 1.25); kuusk(17, 16, 4.5);
      const reb = rebane(-9, -29, .7, 1.3); rebane(-15, -31, 2.5, 1.1); palk(-6, -32, 0, 2);
      const j = [janes(-23 + 33, 22, 0), janes(12, 23, 2), janes(9, 24, -1)];
      for (const [x, z, h] of [[-32, 8, 8], [-33, -6, 6], [-30, -20, 9], [-1, -38, 8], [8, -36, 7], [26, -30, 9], [40, 2, 7], [-33, 18, 7]]) kuusk(x, z, h);
      { const x = -23, z = 3.8, y = maa(x, z); toru([x, y, z], [x, y + 2.6, z], .08, .08, POST); [1, 2, 3, 4, 5, 6].forEach((i, n) => { silt(i, x + .55, y + 2.25 - n * .26, z + .09, 0, 1.1, .22); }); K.ring(x, z, .15, y - 1, y + 2); }
      sild(1, -11, -1.8, 0); sild(2, 10, -1.8, 0); sild(3, 29, -1.8, 0); sild(4, 30, 3.8, PI); sild(5, 12, 3.8, PI); sild(6, -11, -23.6, 0); sild(7, 10, 20, PI);
      sild(8, -20, 6, H2, 2.4, .7, .8);
      { const y = maa(-10, 14); for (const x of [-15, -5]) for (const z of [11, 17]) { toru([x, y, z], [x, y + 2.7, z], .13, .13, POST, null, 7); K.ring(x, z, .16, y - 1, y + 3); }
        for (const s of [-1, 1]) { const g = new T.BufferGeometry(), a = [-15.8, y + 2.6, 14 + s * 3.8], b = [-4.2, y + 2.6, 14 + s * 3.8], c = [-4.2, y + 4, 14], d = [-15.8, y + 4, 14], P = s > 0 ? [a, b, c, a, c, d, a, c, b, a, d, c] : [b, a, d, b, d, c, b, d, a, b, c, d]; g.setAttribute('position', new T.Float32BufferAttribute(P.flat(), 3)); g.computeVertexNormals(); K.mesh(g, M(0x4a3426)); }
        for (const z of [12.2, 15.8]) { B(-13.6, y + .36, z - .25, -6.4, y + .46, z + .25, LATT); for (const x of [-13.2, -6.8]) B(x - .1, y, z - .15, x + .1, y + .36, z + .15, POST); K.takista(-13.6, y - 1, z - .25, -6.4, y + .5, z + .25); }
        for (const x of [-12, -8]) K.iste(x, 12.2, 0, { h: .46, y }); K.iste(-10, 15.8, PI, { h: .46, y });
        B(-11.4, y + .72, 13.5, -8.6, y + .8, 14.5, LATT); B(-10.1, y, 13.9, -9.9, y + .72, 14.1, POST); K.takista(-11.4, y - 1, 13.5, -8.6, y + .8, 14.5); }
      const talitaja = K.inimene({ x: -20.5, z: 9, a: H2, y: maa(-20.5, 9), nimi: 'talitaja Mart', pose: 'seisab', jutt: ['karu magab talvel. mina ka tahaks', 'porgandit annan mina, sina vaatad', 'ilvest näed, kui ta tahab', 'põder on suurem kui su auto', 'sõrmi võrgust läbi ei pista'], look: { top: 0x3f6a38, hair: 0x8a7a60, age: 47 } });
      K.inimene({ x: 14, z: 3.2, a: PI - .2, y: maa(14, 3.2), nimi: 'külastaja Kadri', pose: 'seisab', jutt: ['ilves vaatas mulle otsa', 'kolm korda käinud, karu veel nägemata', 'siin on vaiksem kui kodus'], look: { top: 0xc04a3a, age: 33 } });
      const NAIN = (id, x, z, label, texts, r = 2.6) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn: () => { say(G().P, K.pick(texts), 2.4); const n = o.nain ||= []; if (!n.includes(id)) { n.push(id); G().add(10, 'nägid: ' + label.replace('Vaata ', '')); if (n.length == 6) { G().add(60, 'käisid kõik aedikud läbi'); say(talitaja, 'tubli. sa oled nüüd loomatundja', 3); } } } });
      NAIN('karu', -11, -1, 'Vaata karu', ['päris karu. ma jään siia', 'ta vaatab mind. ma vaatan ära', 'paks ja rahulik nagu Greg']);
      NAIN('ilves', 10, -1, 'Vaata ilvest', ['tutikõrvad. ilus loom', 'ta ei pilguta. mina pilgutan', 'kiisu. ära ütle talle']);
      NAIN('poder', 31, -1, 'Vaata põtra', ['need sarved ei mahu autosse', 'ta mäletseb ja mõtleb', 'pikad koivad']);
      NAIN('piison', 30, 3.6, 'Vaata piisonit', ['habe nagu meie omal', 'ta on kapp. elus kapp', 'ei tasu vaielda']);
      NAIN('kits', 12, 3.6, 'Vaata kitsesid', ['valge tagumik, klassika', 'nad on ujedad']);
      NAIN('rebane', -11, -23.8, 'Vaata rebast', ['punane ja kaval', 'ta plaanib midagi', 'saba suurem kui rebane']);
      let porgand = 0; K.tegu({ id: 'porgand', x: 27, z: -1.4, y: maa(27, -1.4), r: 1.8, label: 'Anna põdrale porgand', fn: () => { if (porgand > 0) return say(G().P, 'ta veel närib', 1.6); porgand = 9; say(talitaja, 'lapiti peopesa. nii', 2); G().hiljem?.(3, () => { say(G().P, K.pick(['krõmps. sõbrad nüüd', 'ta mokk on pehme', 'terve käsi on tatine']), 2.4); G().fx('gulp'); G().add(15, 'söötsid põtra'); }); } });
      K.tegu({ id: 'ulu', x: -11, z: 1, y: maa(-11, 1), r: 1.6, label: 'Ulu nagu hunt', fn: () => { say(G().P, 'AUUUUU', 1.4); G().hiljem?.(1.5, () => say(talitaja, 'hunti siin praegu pole. nüüd on', 2.4)); } });
      [mati, poder, i1, reb, ...j].forEach(uheks);
      const py = poder.position.y;
      K.tick((dt, t) => {
        porgand = Math.max(0, porgand - dt);
        const k = Math.sin(t * .11); mati.position.x = -11 + k * 4; mati.rotation.y = Math.cos(t * .11) > 0 ? H2 - .5 : -H2 + .5; mati.position.y = maa(-11, -9) + Math.abs(Math.sin(t * 1.6)) * .03;
        const tule = porgand > 0 ? Math.min(1, (9 - porgand) / 2.5) * Math.min(1, porgand / 2) : 0; poder.position.set(30 - tule * 3, py, -10 + tule * 4.8); poder.rotation.y = .2 - tule * .6; poder.rotation.x = tule > .9 ? Math.sin(t * 7) * .015 : 0;
        i1.rotation.y = .6 + Math.sin(t * .4) * .5; reb.rotation.y = .7 + Math.sin(t * .7) * .8;
        j.forEach((g, i) => { const h = (t * .6 + i * 1.7) % 4; g.position.y = maa(10 + i, 22) + (h < .5 ? Math.sin(h * 2 * PI) * .2 : 0); });
      });
    }
  });
}
