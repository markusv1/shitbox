// Tamula rand in Võru: the sand beach, the winding boardwalk and the pier into the lake, hanging net swings, a changing hut, an ice cream stall and the big frog. Frame: the middle of the beach, +z out to the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const LAUD = 0xa9865a, LAUD2 = 0x94744c, TU = 0x54402c, VA = 0xf0ece0, LIIV = 0xd8c48e, SI = 0x3a7ab0, PN = 0xc0463a, KO = 0xe0b030, RO = 0x4f9a3a;

  Koht({
    id: 'voru_tamula', nimi: 'Tamula rand', x: 135605, z: 172720, a: -.906, r: 42, kaugus: 350, takso: [135633.3, 172697.8, -0.91],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      const kast = (c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) => pane(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, rx, ry, rz);
      const silinder = (c, x, y, z, r0, r1, h, n = 8) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z);
      const tegu = (id, x, z, label, fn, r = 1.3, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
      { const P = [], xs = 22, zs = 12, v = (i, j) => { const x = -22 + i * 2, z = 1 + j * 2 - (i == 0 || i == xs ? (j - 6) * .5 : 0) + (j == 0 ? Math.sin(i * 1.7) * 1.2 : 0); return [x, maa(x, z) + .05, z]; }; for (let i = 0; i < xs; i++) for (let j = 0; j < zs; j++) P.push(...v(i, j), ...v(i, j + 1), ...v(i + 1, j + 1), ...v(i, j), ...v(i + 1, j + 1), ...v(i + 1, j)); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); K.mesh(g, M(LIIV)); }
      for (let z = -27; z < 16; z += .5) { const x = 3 + Math.sin(z * .5) * 1.5, a = Math.atan(Math.cos(z * .5) * .75), y = maa(x, z); kast(Math.round(z * 2) % 2 ? LAUD : LAUD2, x, y - .02, z, 2, .11, .48, a); }
      const D = .2, y0 = maa(3, 16), kalle = (x, z) => z < 20 ? y0 + .1 + (D - y0 - .1) * Math.max(0, z - 16) / 4 : D;
      for (let z = 16.25; z < 40; z += .5) { const x = 3 + Math.sin(16 * .5) * 1.5 * Math.max(0, 20 - z) / 4; kast(Math.round(z * 2) % 2 ? LAUD : LAUD2, x, kalle(x, z) - .1, z, 2.2, .1, .48); }
      for (let x = -.5; x <= 6.5; x += .5) if (x < 1.7 || x > 4.3) kast(x % 1 ? LAUD : LAUD2, x + 0, D - .1, 38.25, .48, .1, 3.5);
      K.pind(1.9, 16, 4.1, 20, kalle); K.pind(1.9, 20, 4.1, 36.5, D); K.pind(-.6, 36.5, 6.6, 40, D);
      for (let z = 20; z <= 36; z += 4) for (const x of [1.95, 4.05]) { silinder(TU, x, -1.8, z, .11, .1, 2.85); }
      for (let x of [-.6, 3, 6.6]) silinder(TU, x, -1.8, 39.9, .11, .1, 2.85);
      for (const x of [1.95, 4.05]) { kast(TU, x, D + .9, 28.25, .08, .08, 16.5); K.takista(x - .06, -2, 20, x + .06, D + 1, 36.5); }
      kast(TU, -.6, D + .9, 38.25, .08, .08, 3.5); kast(TU, 6.6, D + .9, 38.25, .08, .08, 3.5); for (const x of [-.6, 6.6]) { for (const z of [36.5, 38.2]) silinder(TU, x, D, z, .06, .06, .95, 6); K.takista(x - .06, -2, 36.5, x + .06, D + 1, 40); }
      kast(TU, 3, D + .9, 39.95, 7.2, .08, .08); K.takista(-.6, -2, 39.9, 6.6, D + 1, 40.05); for (const [a, b] of [[-.6, 1.95], [4.05, 6.6]]) { kast(TU, (a + b) / 2, D + .9, 36.5, b - a, .08, .08); K.takista(a, -2, 36.45, b, D + 1, 36.55); }
      kast(LAUD, .6, D + .4, 39.2, 1.6, .08, .45); for (const x of [0, 1.2]) kast(TU, x, D, 39.2, .1, .4, .4); K.iste(.6, 39.15, 0, { h: .48, y: D });
      K.tegu({ id: 'ong', x: 4.8, z: 39.2, y: D, r: 1.3, label: 'Viska õng vette', fn: () => { const g = G(), n = o.ong = (o.ong || 0) + 1; heli('sammud'); g.say(g.P, 'ootan', 1.4); g.hiljem?.(1.6, () => { g.say(g.P, ['ahven. väiksem kui lubati', 'saabas. number 43', 'konks tühi, hing ka', 'KALA', 'kellegi päikeseprillid'][(n - 1) % 5], 2.6); if (n == 4) g.add(120, 'püüdsid Tamulast kala'); }); if (n == 1) g.add(30, 'viskasid õnge Tamulasse'); } });
      silinder(TU, 5.6, D, 39.5, .03, .02, 1.3, 5).rotation.x = .5;
      const kiiged = [];
      for (const [i, x, z] of [[0, -7, 8], [1, -11.5, 9]]) {
        const y = maa(x, z), H = 2.6; for (const s of [-1, 1]) { for (const q of [-1, 1]) kast(TU, x + s * 1.25, y - .15, z + q * .45, .12, H + .2, .12, 0, -q * .17); K.ring(x + s * 1.28, z, .2, y - .5, y + H); } kast(TU, x, y + H - .06, z, 2.75, .14, .14);
        const v = new T.Group(); v.position.set(x, y + H, z); K.g.add(v); K.lahti(v); const B = new Map(), lisa = (geo, c, px, py, pz, rz = 0) => { const q = geo.toNonIndexed(); q.rotateZ(rz); q.translate(px, py, pz); (B.get(c) || B.set(c, []).get(c)).push(...q.attributes.position.array); };
        for (const s of [-1, 1]) lisa(new T.CylinderGeometry(.02, .02, 2.1, 4), VA, s * .6, -1.02, 0, -s * .1);
        for (let k = -4; k <= 4; k++) lisa(new T.BoxGeometry(.09, .04, .7), i ? PN : KO, k * .17, -2.15 + k * k * .012, 0); lisa(new T.BoxGeometry(1.55, .03, .04), VA, 0, -1.97, .35); lisa(new T.BoxGeometry(1.55, .03, .04), VA, 0, -1.97, -.35);
        for (const [c, P] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); v.add(new T.Mesh(g, M(c))); }
        const k = { x, z, y, v, hoog: 0, faas: 0 }; kiiged.push(k);
        tegu('kiik' + i, x, z + 1.1, 'Istu võrkkiigele', () => { const g = G(), q = g.koht(K, x, z, 0, y + .5); k.hoog = .12; g.P.sc = k.sc = { x: q.x, y: q.y, z: q.z, face: q.face, pose: g.sit, out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face] }; if (!o.kiik) { o.kiik = 1; g.add(30, 'kiikusid Tamula ääres'); } }, 1.1, y);
        K.tegu({ id: 'hoog' + i, sc: 1, x, z, r: 2, y, on: () => !!k.sc && G().P.sc === k.sc, label: 'Võta hoogu', fn: () => { const g = G(); k.hoog = Math.min(.55, k.hoog + .14); heli('sammud'); if (k.hoog > .5) g.say(g.P, 'süda läks järve', 2); } });
        K.tegu({ id: 'maha' + i, sc: 1, x, z, r: 2, y, on: () => !!k.sc && G().P.sc === k.sc, label: 'Tule maha', fn: () => { const g = G(), u = k.sc.out; g.P.sc = null; k.sc = null; g.P.p.set(u[0], u[1] + .05, u[2]); k.hoog = .08; } });
      }
      K.tick((dt, t) => { for (const k of kiiged) { k.faas += dt * 2.2; k.hoog += (.04 - k.hoog) * Math.min(1, dt * .12); const n = Math.sin(k.faas) * k.hoog; k.v.rotation.x = n; if (k.sc && G()?.P?.sc === k.sc) { const q = G().koht(K, k.x, k.z - Math.sin(n) * 2.1, 0, k.y + .5 + (1 - Math.cos(n)) * 2.1); k.sc.x = q.x; k.sc.y = q.y; k.sc.z = q.z; } else k.sc = null; } });
      { const x = 12, z = 6, y = maa(x, z), lauad = (ax, az, w, d) => { for (let k = 0; k < 5; k++) kast(k % 2 ? SI : VA, ax, y + .45 + k * .3, az, w, .29, d); K.takista(ax - w / 2, y - .3, az - d / 2, ax + w / 2, y + 1.95, az + d / 2); };
        lauad(x, z + 1, 2.4, .08); lauad(x - 1.2, z, .08, 2); lauad(x + 1.2, z, .08, 2); lauad(x + .55, z - 1, 1.3, .08); for (const [a, b] of [[-1.2, -1], [1.2, -1], [-1.2, 1], [1.2, 1]]) silinder(TU, x + a, y - .2, z + b, .06, .06, 2.25, 6); kast(SI, x, y + 2.05, z, 2.7, .08, 2.3);
        kast(LAUD, x + .2, y + .4, z + .7, 1.6, .07, .4); K.iste(x + .2, z + .68, PI, { h: .47, y });
        const s = K.silt('RIIETUSKABIIN', 1.6, .26, { bg: '#f0ece0', fg: '#204060' }); s.position.set(x, y + 2.3, z - 1.17); s.rotation.y = PI;
        tegu('riided', x - .6, z - .1, 'Vaheta riideid', () => { const g = G(); g.say(g.P, K.pick(['püksid jäid põlvini kinni', 'jalad paistavad. kõik näevad', 'ujukad on koju jäänud', 'kes siia soki unustas']), 2.6); if (!o.riided) { o.riided = 1; g.add(40, 'vahetasid Tamula kabiinis riideid'); } }, .8, y); }
      { const x = -3, z = -3, y = maa(x, z), kera = (c, px, py, pz, r, sx = 1, sy = 1, sz = 1) => pane(new T.SphereGeometry(r, 9, 7).scale(sx, sy, sz), c, x + px, y + py, z + pz);
        silinder(0x8a8680, x, y - .2, z, 1.1, 1, .45, 10); kera(RO, 0, .75, 0, .72, 1.1, .75, 1); kera(RO, 0, 1.25, .35, .48, 1.2, .75, 1); kera(0xc8d878, 0, .66, .42, .5, 1, .8, .7); kera(0x8a2a30, 0, 1.13, .78, .18, 2, .25, .5);
        for (const s of [-1, 1]) { kera(RO, s * .32, 1.62, .35, .19); kera(VA, s * .32, 1.66, .5, .11); kera(0x1c1c20, s * .32, 1.66, .6, .05); kera(0x3f8a30, s * .72, .5, -.15, .34, 1, .8, 1.3); kera(0x3f8a30, s * .62, .36, .55, .16, 1.2, .6, 1.6); }
        K.ring(x, z, 1.1, y - .5, y + 1.6);
        tegu('konn', x, z + 1.7, 'Silita konna', () => { const g = G(), n = o.konn = (o.konn || 0) + 1; heli('klirin'); g.say(g.P, ['krooks. ta vastas. vist', 'soovisin, et Kerb ujuma õpiks', 'konn vaatab nagu ex'][(n - 1) % 3], 2.6); if (n == 1) g.add(50, 'silitasid Tamula konna'); }); }
      { const x = -15, z = -2, y = maa(x, z), at = (c, px, py, pz, w, h, d) => kast(c, x + px, y + py, z + pz, w, h, d);
        at(VA, 0, 0, 0, 2.4, 1, 1); at(PN, 0, .35, .51, 2.4, .25, .02); for (const s of [-1, 1]) at(TU, s * 1.15, 1, .4, .08, 1.3, .08); at(TU, 0, 0, -1.3, 2.4, 2.3, .1); for (let k = 0; k < 8; k++) at(k % 2 ? PN : VA, -1.22 + k * .35, 2.3, -.4, .35, .08, 2.2);
        K.takista(x - 1.2, y - .3, z - .5, x + 1.2, y + 1.1, z + .5); K.takista(x - 1.2, y - .3, z - 1.4, x + 1.2, y + 2.3, z - 1.2);
        for (let k = 0; k < 5; k++) { silinder(0xc89a50, x - .8 + k * .4, y + 1, z + .1, .02, .07, .22, 7); pane(new T.SphereGeometry(.085, 7, 5), [0xf0e0b0, 0xd86a8a, 0x6a3a22, 0x9ac86a, 0xf0e8e0][k], x - .8 + k * .4, y + 1.27, z + .1); }
        const s = K.silt('JÄÄTIS JA KALI', 2.1, .32, { bg: '#c0463a', fg: '#ffffff' }); s.position.set(x, y + 2.08, z + .47);
        const m = K.inimene({ x, z: z - .65, y, a: 0, nimi: 'Kaisa', pose: 'seisab', jutt: ['jäätis ka jõulude ajal', 'järv on külm, jäätis on soojem', 'kali on käsitöö. minu käsi', 'konn ei osta midagi kunagi'], look: { top: 0xf0c0c8, hair: 0xd8b060, age: 24, female: 1 } });
        for (const [id, dx, label, hind, utle, tegi] of [['jaatis', -.7, 'Osta jäätis (2 €)', 2, 'aju külmus. mõnus', 'sõid ranna jäätist'], ['kali', .7, 'Joo kalja (1 €)', 1, 'kurk on märg, rahakott kuiv', 'jõid ranna kalja']]) tegu(id, x + dx, z + 1.3, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(m, 'raha enne, lakkumine pärast', 2.4); g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(40, tegi); } }, .9, y); }
      { const x = -15, z = 13, y = maa(x, z); for (const s of [-1, 1]) { silinder(TU, x, y - .3, z + s * 3, .07, .06, 2.7); K.ring(x, z + s * 3, .12, y - .3, y + 2.3); } for (const h of [1.45, 1.8, 2.15, 2.35]) kast(VA, x, y + h, z, .02, .025, 6); for (let k = -5; k <= 5; k++) kast(VA, x, y + 1.45, z + k * .55, .02, .9, .02);
        const py = maa(x + 2, z), pall = pane(new T.SphereGeometry(.17, 8, 6), KO, x + 2, py + .2, z + 1); K.lahti(pall); let v = 0; K.tick(dt => { if (v > 0) { v = Math.max(0, v - dt); const q = 1 - v / 1.4; pall.position.set(x + 2 - 4 * q * v0(), py + .2 + Math.sin(q * PI) * 3, z + 1); } }); const v0 = () => (o.pall || 0) % 2 ? 1 : 0;
        tegu('pall', x + 2.3, z + 1.6, 'Servi palli', () => { const g = G(); o.pall = (o.pall || 0) + 1; v = 1.4; heli('klirin'); g.say(g.P, K.pick(['üle võrgu. peaaegu', 'PUNKT', 'käsi valutab, au jääb']), 2.2); if (o.pall == 1) g.add(30, 'servisid rannavollet'); }); }
      for (const [x, z, c] of [[8, 14, PN], [10, 14.3, SI], [-4, 15, KO]]) { const y = maa(x, z); kast(c, x, y + .28, z, .7, .07, 1); kast(c, x, y + .38, z - .72, .7, .07, .85, 0, .85); for (const s of [-1, 1]) for (const q of [-.4, .4]) kast(TU, x + s * .3, y - .1, z + q, .07, .42, .07); K.takista(x - .35, y - .3, z - 1, x + .35, y + .35, z + .5); K.iste(x, z, 0, { h: .36, y, low: 1 }); }
      for (const x of [-8, 9, 17]) { const z = -12, y = maa(x, z); kast(LAUD, x, y + .4, z, 2, .08, .5); kast(LAUD, x, y + .55, z - .28, 2, .4, .08); for (const s of [-1, 1]) kast(TU, x + s * .85, y - .1, z, .1, .5, .45); K.takista(x - 1, y - .3, z - .32, x + 1, y + .48, z + .25); K.iste(x, z, 0, { h: .48, y }); }
      { const x = 7, z = -20, y = maa(x, z); for (const s of [-1, 1]) silinder(TU, x + s * .9, y - .3, z, .07, .07, 2, 6); const s = K.silt('TAMULA RAND', 2.1, .5, { bg: '#2a5a7a', fg: '#ffffff' }); s.position.set(x, y + 1.45, z + .09); const s2 = K.silt('TAMULA RAND', 2.1, .5, { bg: '#2a5a7a', fg: '#ffffff' }); s2.position.set(x, y + 1.45, z - .09); s2.rotation.y = PI; K.takista(x - 1, y - .3, z - .1, x + 1, y + 1.7, z + .1); }
      const valve = K.inimene({ x: 8, z: 18, y: maa(8, 18), a: -.3, nimi: 'taliujuja Ants', pose: 'seisab', jutt: ['vesi on soe. neli kraadi', 'suvel käivad kõik. talvel mina', 'silda mööda saab Roosisaarele', 'järv ei ole sügav. sina oled', 'saun on kodus, järv siin'], look: { top: 0x2a5a9a, hair: 0xe8e8e8, age: 69 } });
      tegu('varbad', -1, 22, 'Kasta varbad vette', () => { const g = G(); heli('sammud'); g.say(g.P, K.pick(['AAI KURAT KÜLM', 'varbad lahkusid peost', 'Ants valetas. see pole soe']), 2.4); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); if (!o.varbad) { o.varbad = 1; g.add(60, 'kastsid varbad Tamulasse'); g.hiljem?.(2.5, () => g.say(valve, 'alles varbad? nõrk', 2.4)); } }, 1.8);
    }, tapp: []
  });
}
