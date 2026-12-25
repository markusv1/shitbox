// Keila juga: the wide limestone fall of the Keila river with a slow sheet of water and foam, a long suspension bridge below it with the padlocks of newlyweds, a short one over the side arm. Frame: the lip of the fall, +z upstream (south).
{
  const T = THREE, PI = Math.PI, OX = -25251, OZ = 3798;
  const TOP = 20.9, ALL = 13.4;
  // the lip from west to east, a shallow horseshoe (metres of the frame); the edges of the upper water
  const HUUL = [[-21, -1], [-17, -3.5], [-12, -2], [-6, 1], [0, 2], [6, .5], [11, -2.5], [15, -4.5], [19, -3]];
  const YLES = [[19, -3], [17, 8], [10, 20], [5, 36], [-21, 36], [-23, 14]];
  const G = K => K.G, heli = (K, n, v) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v ?? .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const ytle = (K, who, t, s = 2.4) => K.G?.say?.(who || K.G.P, t, s);
  const kord = (K, key, p, t) => { if (!K.o[key]) { K.o[key] = 1; K.G?.add?.(p, t); } };
  const jargmine = (K, key, l) => l[(K.o[key] = (K.o[key] || 0) + 1, K.o[key] - 1) % l.length];
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, a, b, d) => { const m = typeof c == 'number' ? K.mat(c) : c; let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...d); };
    const nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    // a beam between two points, seen from all sides
    const latt = (c, a, b, w) => { const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz), nx = l > .001 ? -dz / l * w : w, nz = l > .001 ? dx / l * w : 0, p = (q, x, y, z) => [q[0] + x, q[1] + y, q[2] + z], V = l > .001 && Math.abs(b[1] - a[1]) < l * 3 ? [[0, w, 0], [nx, 0, nz], [0, -w, 0], [-nx, 0, -nz]] : [[w, 0, 0], [0, 0, w], [-w, 0, 0], [0, 0, -w]]; for (let i = 0; i < 4; i++) { const u = V[i], v = V[(i + 1) % 4]; nel(c, p(a, ...u), p(b, ...u), p(b, ...v), p(a, ...v)); nel(c, p(a, ...v), p(b, ...v), p(b, ...u), p(a, ...u)); } };
    return { kolm, nel, latt, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };

  Koht({
    id: 'keila_juga', nimi: 'Keila juga', x: OX, z: OZ, a: 0, r: 60, kaugus: 450, etak: [], jata: true, takso: [-25191.7, 3760, -1],
    valis(K) {
      const P = Pliiats(K), o = K.o, Y0 = K.g.position.y, Y = h => h - Y0, maa = (x, z) => (K.G?.W?.ground ? K.G.W.ground(OX + x, OZ + z) : Y0) - Y0;
      const ylal = Y(TOP), alla = Y(ALL), KIVI = [0x8f877a, 0x9d9484, 0x7c756a, 0xa8a090];
      // the limestone step: layers under the lip, each a little further out than the one above
      for (let i = 0; i + 1 < HUUL.length; i++) {
        const [ax, az] = HUUL[i], [bx, bz] = HUUL[i + 1];
        for (let k = 0; k < 6; k++) { const y1 = ylal - .12 - k * 1.25, y0 = y1 - 1.25, d = -k * .28 - ((i + k) % 3) * .12; P.nel(KIVI[(i * 3 + k) % 4], [bx, y0, bz + d], [ax, y0, az + d], [ax, y1, az + d], [bx, y1, bz + d]); P.nel(KIVI[(i + k) % 4], [bx, y1, bz + d], [ax, y1, az + d], [ax, y1, az + d + .5], [bx, y1, bz + d + .5]); }
        const n = Math.ceil(Math.hypot(bx - ax, bz - az) / .9); for (let j = 0; j <= n; j++) K.ring(ax + (bx - ax) * j / n, az + (bz - az) * j / n + .2, .9, alla, ylal + 1);
      }
      // banks of the upper water (sloping out to the ground), the upper water itself
      { const R = [...YLES, HUUL[0]].map(([x, z]) => { const ux = x + (x > 0 ? 5 : -5); return [[x, ylal + .1, z], [ux, Math.min(maa(ux, z), ylal) - .4, z]]; });
        for (let i = 0; i + 1 < R.length; i++) { if (i == 3) continue; const [a, au] = R[i], [b, bu] = R[i + 1], c = i % 2 ? 0x6e7048 : 0x76784e; P.nel(c, au, bu, b, a); P.nel(c, bu, au, a, b);
          const n = Math.ceil(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.2); for (let j = 0; j <= n; j++) { const t = j / n, x = au[0] + (bu[0] - au[0]) * t, z = au[2] + (bu[2] - au[2]) * t; K.ring(x - Math.sign(x), z, .9, alla, ylal + 1); if (j % 3 == 1) K.mesh(new T.DodecahedronGeometry(.45 + (j % 4) * .15, 0), K.mat(KIVI[j % 4]), (x + a[0] + (b[0] - a[0]) * t) / 2, (au[1] + ylal) / 2, z).rotation.set(j, i, 0); } } }
      { const l = HUUL.concat(YLES.slice(1)), v = l.map(p => new T.Vector2(p[0], p[1])); for (const f of T.ShapeUtils.triangulateShape(v, [])) { let [p, q, r] = f.map(i => v[i]); if ((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x) > 0) [q, r] = [r, q]; P.kolm(0x4e6a70, [p.x, ylal, p.y], [q.x, ylal, q.y], [r.x, ylal, r.y]); } for (let i = 0; i < 26; i++) { const x = -18 + (i * 7.3) % 32, z = 4 + (i * 11.7) % 26; P.nel(0x8fa8ac, [x, ylal + .02, z + .12], [x + 1.6, ylal + .02, z + .12], [x + 1.6, ylal + .02, z], [x, ylal + .02, z]); } }
      // boulders at the foot
      for (let i = 0; i < 16; i++) { const x = -20 + (i * 9.7) % 38, z = -8 - (i * 5.3) % 9 + Math.sin(i) * 2, s = .5 + (i % 4) * .28, y = maa(x, z); K.mesh(new T.DodecahedronGeometry(s, 0), K.mat(KIVI[i % 4]), x, y + .7, z).rotation.set(i, i * 2, 0); }
      // ---------- the falling water: two curved sheets that slide down, foam that rolls
      const vesi = K.tex(128, 256, g => { g.fillStyle = '#b9d2d8'; g.fillRect(0, 0, 128, 256); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) { g.fillStyle = ['#ffffff', '#e8f4f6', '#8fb0bc', '#6e8e96'][i % 4]; const x = r() * 128, y = r() * 256, h = 14 + r() * 60; g.fillRect(x, y, 1 + r() * 4, h); g.fillRect(x, y - 256, 1 + r() * 4, h); } });
      vesi.map.wrapS = vesi.map.wrapT = T.RepeatWrapping; vesi.emissive = new T.Color(0x334a52);
      { const p = [], u = []; let s = 0;
        for (let i = 0; i + 1 < HUUL.length; i++) {
          const [ax, az] = HUUL[i], [bx, bz] = HUUL[i + 1], L = Math.hypot(bx - ax, bz - az), prof = [[.6, ylal + .03], [-.15, ylal - .05], [-.9, ylal - .9], [-1.7, ylal - 3], [-2.3, alla + 1.2]];
          for (let k = 0; k + 1 < prof.length; k++) { const [d0, y0] = prof[k], [d1, y1] = prof[k + 1], A = [ax, y0, az + d0], B = [bx, y0, bz + d0], C = [bx, y1, bz + d1], D = [ax, y1, az + d1], u0 = s / 6, u1 = (s + L) / 6; p.push(...A, ...B, ...C, ...A, ...C, ...D); u.push(u0, y0 / 5, u1, y0 / 5, u1, y1 / 5, u0, y0 / 5, u1, y1 / 5, u0, y1 / 5); }
          s += L;
        }
        const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); geo.computeVertexNormals();
        const m = new T.Mesh(geo, vesi); K.g.add(m); K.lahti(m);
      }
      const vaht = [];
      for (let i = 0; i < 34; i++) { const t = i / 33 * (HUUL.length - 1), k = Math.min(HUUL.length - 2, t | 0), f = t - k, x = HUUL[k][0] + (HUUL[k + 1][0] - HUUL[k][0]) * f, z = HUUL[k][1] + (HUUL[k + 1][1] - HUUL[k][1]) * f - 2.6 - (i % 3) * .7, y = Math.max(maa(x, z) + 1.3, Y(16.2)); const m = new T.Mesh(new T.IcosahedronGeometry(.55 + (i % 4) * .2, 0), K.mat(i % 3 ? 0xeef6f8 : 0xd4e6ea)); m.position.set(x, y, z); m.scale.y = .5; vaht.push(m); }
      { const vg = new T.Group(); vg.add(...vaht); K.g.add(vg); K.lahti(vg); }
      K.tick((dt, t) => { vesi.map.offset.y = (t * .28) % 1; vaht.forEach((m, i) => { m.scale.setScalar(1 + Math.sin(t * 2.2 + i * 1.7) * .14); m.scale.y *= .5; }); });
      // ---------- suspension bridges: planks that sag, towers, two cables, hangers
      const sild = (x0, z0, x1, z1, y0, y1, vaju, k, torni, lukke) => {
        const L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, nx = -uz, nz = ux, W2 = 1.05, H = t => y0 + (y1 - y0) * t - Math.sin(PI * t) * vaju;
        const at = (t, q, y) => [x0 + ux * L * t + nx * q, y, z0 + uz * L * t + nz * q], n = Math.round(L / k);
        for (let i = 0; i < n; i++) { const a = i / n, b = (i + .86) / n, c = i % 2 ? 0x8a6a46 : 0x9a7a52; P.nel(c, at(a, W2, H(a)), at(b, W2, H(b)), at(b, -W2, H(b)), at(a, -W2, H(a))); P.nel(0x5a4430, at(a, -W2, H(a) - .1), at(b, -W2, H(b) - .1), at(b, W2, H(b) - .1), at(a, W2, H(a) - .1)); }
        const kaabel = t => H(t) + 1.25 + (torni - 1.25) * Math.pow(Math.abs(2 * t - 1), 2);
        for (const s of [-1, 1]) {
          for (let i = 0; i < 20; i++) { const a = i / 20, b = (i + 1) / 20; P.latt(0x2e3236, at(a, s * (W2 + .15), kaabel(a)), at(b, s * (W2 + .15), kaabel(b)), .05); P.latt(0x3a3e42, at(a, s * W2, H(a) + 1.05), at(b, s * W2, H(b) + 1.05), .045); P.latt(0x4a4e52, at(a, s * W2, H(a)), at(b, s * W2, H(b)), .09); }
          for (let i = 1; i < n * k / 1.4; i++) { const t = i / (n * k / 1.4); P.latt(0x3a3e42, at(t, s * W2, H(t)), at(t, s * (W2 + .12), kaabel(t)), .018); }
          for (const t of [0, 1]) { const [x, , z] = at(t, s * (W2 + .25), 0), y = H(t); P.latt(0xd8d4c8, [x, Math.min(maa(x, z), y) - 1.5, z], [x, y + torni + .3, z], .2); P.latt(0x2e3236, at(t, s * (W2 + .15), y + torni), at(t + (t ? 4 : -4) / L, s * (W2 + .15), y - .3), .05); }
        }
        for (const t of [0, 1]) P.latt(0xd8d4c8, at(t, -W2 - .3, H(t) + torni), at(t, W2 + .3, H(t) + torni), .14);
        // the deck one walks on, and the rails as posts nobody falls through
        const m = Math.ceil(L / .7); for (let i = 0; i <= m; i++) for (const s of [-1, 1]) { const [x, , z] = at(i / m, s * (W2 + .22), 0); K.ring(x, z, .16, H(i / m) - .5, H(i / m) + 1.2); }
        K.pind(Math.min(x0, x1) - 1.3, Math.min(z0, z1) - 1.3, Math.max(x0, x1) + 1.3, Math.max(z0, z1) + 1.3, (x, z) => { const t = ((x - x0) * ux + (z - z0) * uz) / L, q = (x - x0) * nx + (z - z0) * nz; return t >= 0 && t <= 1 && Math.abs(q) < W2 + .05 ? H(t) : -1e9; });
        // ramps down to the ground at both ends
        for (const [t, s] of [[0, -1], [1, 1]]) { const [ex, ey, ez] = at(t, 0, H(t)), fx = ex + ux * s * 4, fz = ez + uz * s * 4, fy = maa(fx, fz) + .05; P.nel(0x8a6a46, [ex + nx * W2, ey, ez + nz * W2], [ex - nx * W2, ey, ez - nz * W2], [fx - nx * W2, fy, fz - nz * W2], [fx + nx * W2, fy, fz + nz * W2]); P.nel(0x8a6a46, [ex - nx * W2, ey, ez - nz * W2], [ex + nx * W2, ey, ez + nz * W2], [fx + nx * W2, fy, fz + nz * W2], [fx - nx * W2, fy, fz - nz * W2]);
          K.pind(Math.min(ex, fx) - 1.3, Math.min(ez, fz) - 1.3, Math.max(ex, fx) + 1.3, Math.max(ez, fz) + 1.3, (x, z) => { const d = ((x - ex) * ux + (z - ez) * uz) * s, q = (x - ex) * nx + (z - ez) * nz; return d >= -.1 && d <= 4 && Math.abs(q) < W2 + .05 ? ey + (fy - ey) * Math.max(0, d) / 4 : -1e9; }); }
        for (let i = 0; i < lukke; i++) { const t = .2 + (i * .6180339) % .6, s = i % 2 ? 1 : -1, y = H(t) + .35 + (i * 7 % 11) * .06, c = [0xc9a03a, 0xb8bec2, 0xa83a2a, 0x2a5a8a, 0xc85a8a][i % 5], a = at(t, s * (W2 - .02), y); P.latt(c, a, [a[0], a[1] + .11, a[2]], .055); P.latt(0x70757a, [a[0], a[1] + .11, a[2]], [a[0], a[1] + .18, a[2]], .015); }
        return { at, H };
      };
      const pikk = sild(-20, -36, 32, -36, Y(18.1), Y(18.8), .7, .5, 3.4, 110);
      const luhike = sild(36, -10, 55, -21, Y(22.2), Y(22.2), .15, .55, 2.6, 24);
      // padlocks you hang yourself
      const oma = new T.Group(); for (let i = 0; i < 5; i++) { const g = new T.Group(); for (const [w, h, d, y, c] of [[.16, .14, .07, 0, 0xe8b830], [.03, .09, .03, .11, 0xd0d4d8]]) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)); m.position.y = y; g.add(m); } const [x, y, z] = pikk.at(.47 + i * .022, -1.0, pikk.H(.47) + .75); g.position.set(x, y, z); g.visible = i < (o.lukke || 0); oma.add(g); } K.g.add(oma); K.lahti(oma);
      // ---------- sign boards on the banks, a bench
      const silt = (text, x, z, a) => { const y = maa(x, z), s = K.silt(text, 2.6, .55, { bg: '#4a5a3a', fg: '#f4f0e0' }); s.position.set(x, y + 1.3, z); s.rotation.y = a; K.g.add(s); K.box(x - .07, y - .5, z - .07, x + .07, y + 1.05, z + .07, K.mat(0x5a4430), false); };
      silt('KEILA JUGA 6 M', 47, -30, -PI / 2); silt('RIPPSILD', -27, -38.5, PI / 2);
      { const x = 45, z = -33, y = maa(x, z), PU = K.mat(0x8a6a46); K.box(x - .25, y + .4, z - 1.1, x + .25, y + .48, z + 1.1, PU, false); K.box(x + .2, y + .55, z - 1.1, x + .28, y + .95, z + 1.1, PU, false); for (const d of [-.9, .9]) K.box(x - .2, y - .2, z + d - .05, x + .2, y + .4, z + d + .05, PU, false); K.takista(x - .3, y, z - 1.1, x + .3, y + .5, z + 1.1); K.iste(x - .05, z, -PI / 2, { h: .48, y }); }
      P.lopp();
      // ---------- people and things to do
      const [bx, by, bz] = pikk.at(.66, .82, pikk.H(.66));
      const pruut = K.inimene({ x: bx, z: bz, y: by, a: PI + .4, nimi: 'pruut Kadri', pose: 'seisab', jutt: ['lukk on kinni, nüüd on kõik', 'võti läks jõkke, tagasiteed pole', 'fotograaf kukkus peaaegu sisse', 'sild kõigub, mees ka'], look: { top: 0xf6f4ee, hair: 0x8a5a2a, age: 29, female: 1 } });
      const [cx, cy, cz] = pikk.at(.72, .82, pikk.H(.72));
      const peig = K.inimene({ x: cx, z: cz, y: cy, a: PI - .4, nimi: 'peigmees Rasmus', pose: 'seisab', jutt: ['ma ütlesin jah, vist', 'lukk maksis rohkem kui ülikond', 'kas sul rõngast on näha v', 'ära hüppa siin'], look: { top: 0x1c1c24, hair: 0x3a2a1a, age: 31 } });
      const mx = 31, mz = -15; const onu = K.inimene({ x: mx, z: mz, y: maa(mx, mz), a: -2.2, nimi: 'kalamees Jüri', pose: 'seisab', jutt: ['juga on 70 meetrit lai, vanasti ka', 'kevadel möirgab nii et ei kuule naist', 'lõhe hüppab, mina ootan', 'üks mees proovis tünniga. üks kord'], look: { top: 0x3f5a3a, hair: 0x9a9a9a, age: 66 } });
      const sm = pikk.at(.5, 0, pikk.H(.5));
      K.tegu({ id: 'lukk', x: sm[0], z: sm[2], y: sm[1], r: 1.6, label: 'Kinnita lukk 5 €', fn() { const n = o.lukke || 0; if (n >= 5) return ytle(K, pruut, 'jäta teistele ka ruumi'); if (!G(K)?.maksa?.(5)) return ytle(K, null, 'lukuraha pole'); o.lukke = n + 1; oma.children[n].visible = true; heli(K, 'klirin'); ytle(K, null, ['see on Opeli auks', 'igavesti, või reedeni', 'nüüd olen abielus sillaga', 'üks poistele ka', 'võti jõkke. PLÕMM'][n], 2.4); hiljem(K, 2.6, () => ytle(K, peig, 'kellega sa abiellud v')); kord(K, 'lukk1', 120, 'kinnitasid sillale luku'); } });
      const sk = pikk.at(.34, 0, pikk.H(.34));
      let kiik = 0; K.tegu({ id: 'kiiguta', x: sk[0], z: sk[2], y: sk[1], r: 1.8, label: 'Kiiguta silda', fn() { kiik = 3; heli(K, 'koha'); const g = G(K); if (g?.cheer) g.cheer(g.P); ytle(K, null, jargmine(K, 'kk', ['OIOIOI', 'see on lõbustuspark', 'kõht jäi maha'])); hiljem(K, 1.5, () => ytle(K, pruut, 'LÕPETA ÄRA')); kord(K, 'kiik1', 60, 'ajasid pruutpaari kiljuma'); } });
      K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); oma.position.y = kiik ? Math.sin(t * 7) * .09 : 0; });
      const sl = pikk.at(.86, 0, pikk.H(.86));
      K.tegu({ id: 'loe', x: sl[0], z: sl[2], y: sl[1], r: 1.6, label: 'Loe lukke', fn() { ytle(K, null, jargmine(K, 'll', ['"M ja K igavesti"', '"2019, enam mitte"', '"see on rattalukk"', 'sada üks, sada kaks, ei viitsi'])); kord(K, 'loe1', 30, 'lugesid võõraid lukke'); } });
      K.tegu({ id: 'munt', x: 28.5, z: -7, y: maa(28.5, -7), r: 2.5, label: 'Viska münt juga', fn() { if (!G(K)?.maksa?.(1)) return ytle(K, null, 'münti ka pole'); heli(K, 'tilk', 1); ytle(K, null, jargmine(K, 'mn', ['soovin et Opel käiks', 'soovin külma õlut', 'soovin midagi Kakule'])); hiljem(K, 2.2, () => ytle(K, onu, 'kalale vastu pead')); kord(K, 'mnt1', 50, 'viskasid jõkke soovi'); } });
      K.tegu({ id: 'piis', x: 28, z: 1, y: maa(28, 1), r: 3, label: 'Kuula juga', fn() { heli(K, 'torud', 1); ytle(K, null, jargmine(K, 'kj', ['pole paremat pohmellirohtu', 'nüüd on pissihäda', 'mürin nagu Torja norskaks'])); G(K)?.varu?.elu?.lahe?.(20); kord(K, 'kj1', 80, 'kuulasid juga'); } });
      const lk = luhike.at(.5, 0, luhike.H(.5));
      K.tegu({ id: 'hyyd', x: lk[0], z: lk[2], y: lk[1], r: 2, label: 'Karju üle juga', fn() { ytle(K, null, 'ÕLUUUU', 1.8); heli(K, 'naer'); hiljem(K, 2, () => ytle(K, null, 'ei kuulnud isegi ise')); kord(K, 'hyy1', 40, 'karjusid joale vastu'); } });
    }, sees: {}, tapp: []
  });
}
