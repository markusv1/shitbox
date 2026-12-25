// Kreenholmi tekstiilivabrikud Narvas: punased tellis- ja hallid paekivikorpused Joala tänaval ja jõesaarel, sakmelised trepitornid; sees tühi ketrussaal kajaga ja turbiiniruum. Raam: saare vana korpuse põhjauks, x itta, z lõunasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196610.1, OZ = 417.4;
  const PU = 0x8e3b2a, TU = 0x5a2a1e, KR = 0xd8cdb4, KA = 0x4a4c50, SO = 0x6e675c, AK = 0x1e262c, RD = 0x34373c;
  const M = {
    joala: [235.3,489.5,228,501,248.8,514.8,227.5,547.5,220,542.8,215.8,549.5,223,554.3,198.3,592.5,176.3,578.3,169.5,588.3,185.5,598.8,181.5,604.8,214.3,626,273,535.8,283,542.3,294.5,525,289.3,521.5,296,511.3,308.8,507,303.5,499.8,321.5,472,326.5,475.5,338.3,457.3,311,439.5,312.8,436.8,297,426.5,290.3,437,297,441.5,277.5,471.8,270.5,467,250.3,499.3],
    uus: [324.3,576.3,323.3,578,343.8,589.5,348.5,592.5,391,529.3,398.5,538.5,406,527.5,394.5,524.5,414,495.3,389.3,478.5,380.3,472.5,351.8,515,349.8,513.8,344,522.3,346,523.8,314.8,569.8],
    louna: [565.5,530.3,554.8,530.8,535.5,525.5,528,561.8,543.5,564,510,686.8,512,690.5,575.3,707.8,582,707,616,582.5,630,590,641.8,554.5,619,548.3,613.5,543,607.8,565,572.5,555.5,567,576.5,590.3,582.8,563.5,681.3,538.8,674.8,569.8,554.8,559.8,552],
    vana: [572.5,414.8,564.5,412.5,562.8,428.3,546,423.5,542,437.5,559.3,442.3,541.3,508,537,515.5,541.8,521.8,560,526.8,559.5,528.5,620,544.8,638,542.3,648.3,537.3,665,466,685.8,471.8,693.8,449.8,672.5,444,656,430,590.5,412,583.3,412.3,587.5,437.5,641.5,452,623.8,519.3,568,504.5,585,440,579.8,419],
    ida: [694.8,490.5,687.5,516.3,680,514,646.3,634,673.3,641.8,693.8,590.3,696.5,579.8,691.5,578.3,705,530.5,709,531.8,718.8,497.3]
  };
  const HOONED = [['joala', 'p', 25, [[234,493,8,44,-.58], [175,589,8,36,-.58], [328,458,8,36,-.58], [212,621,7,52,-.58], [292,434,7,34,-.58]]], ['uus', 'p', 27, [[318,572,8,43,-.59], [409,496,8,38,-.59]]], ['louna', 'p', 19, [[533,529,8,30,-.27], [628,587,8,30,-.27], [514,686,7,27,-.27], [576,704,7,27,-.27]]], ['vana', 'k', 18, [[572,417,8,31,-.27], [656,433,8,31,-.27], [690,449,7,27,-.27], [543,510,7,27,-.27]]], ['ida', 'k', 17, [[693,495,8,32,-.28], [650,631,8,32,-.28]]]];
  const pts = n => { const q = M[n], o = []; for (let i = 0; i < q.length; i += 2) o.push([196000 + q[i] - OX, q[i + 1] - OZ]); return o; };
  const Pliiats = K => {
    const B = new Map(), Q = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = Q(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, a, b, y0, y1, u = 1, v = 1) => nel(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[0, 0], [u, 0], [u, v], [0, v]]);
    const poore = (x, z, a, u, v) => [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)];
    const kast = (m, x, z, a, hw, hd, y0, y1) => { const p = [[-hw, hd], [hw, hd], [hw, -hd], [-hw, -hd]].map(([u, v]) => poore(x, z, a, u, v)); for (let i = 0; i < 4; i++) sein(m, p[i], p[(i + 1) % 4], y0, y1); nel(m, ...p.map(q => [q[0], y1, q[1]])); return p; };
    return { kolm, nel, sein, kast, poore,
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); if (r1 > .01) kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  let MT, MK;
  const pildid = K => {
    if (MT) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const bay = (kivi) => K.tex(256, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      F(kivi ? '#726c60' : '#6e2c20', 0, 0, 256, 256);
      const rida = kivi ? 16 : 8; for (let j = 0; j < 256 / rida; j++) { let x = -r() * 20; while (x < 256) { const w = kivi ? 24 + r() * 34 : 15, v = r() * 26 - 13 | 0, c = kivi ? [196 + v, 190 + v, 174 + v] : [158 + v * 1.6 | 0, 66 + v, 46 + v]; g.fillStyle = `rgb(${c.join()})`; g.fillRect(x, j * rida + 1, w - 1.4, rida - 1.6); x += w; } }
      F('rgba(0,0,0,.18)', 0, 0, 14, 256); F('rgba(255,230,200,.14)', 14, 0, 5, 256); F('rgba(0,0,0,.18)', 242, 0, 14, 256);
      const aken = (d, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(66 - d, 222 + d); g.lineTo(66 - d, 96); g.arc(128, 96, 62 + d, PI, 0); g.lineTo(190 + d, 222 + d); g.fill(); };
      aken(13, kivi ? '#8e3b2a' : '#4f1d14'); aken(5, '#d8cdb4'); aken(0, '#26343e'); for (let x = 97; x < 180; x += 31) F('#cfc6b0', x - 1.5, 36, 3, 186); for (let y = 66; y < 222; y += 30) F('#cfc6b0', 66, y, 124, 3);
      for (let i = 0; i < 5; i++) F('rgba(170,200,220,.3)', 69 + (r() * 4 | 0) * 31, 68 + (r() * 5 | 0) * 30, 25, 26);
      F('#d8cdb4', 46, 226, 164, 10); F(kivi ? '#a39d90' : '#59231a', 0, 246, 256, 10);
    });
    MT = bay(0); MK = bay(1);
    for (const m of [MT, MK]) { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .08; m.needsUpdate = true; }
  };
  const korgused = (p, G) => p.map(([x, z]) => G.ground(x + OX, z + OZ));
  const valjas = (K, P, W, f0) => {
    for (const [nimi, liik, H, tornid] of HOONED) {
      const p = pts(nimi), g = korgused(p, W), all = Math.min(...g) - f0 - 2, p0 = g.slice().sort((a, b) => a - b)[g.length >> 1] - f0, m = liik == 'p' ? MT : MK, ylal = p0 + H;
      p.forEach((a, i) => {
        const b = p[(i + 1) % p.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L, v = (k, d) => [a[0] + dx * k + nx * d, a[1] + dz * k + nz * d];
        P.sein(SO, a, b, all, p0 + .8); P.sein(m, a, b, p0 + .8, ylal, Math.max(1, Math.round(L / 3.4)), Math.round((H - .8) / 4.4));
        for (const [y, h, d, c] of [[p0 + .8, .3, .18, KR], [ylal - .9, .45, .35, liik == 'p' ? TU : PU], [ylal - .2, .5, .55, KR]]) { P.sein(c, v(0, d), v(1, d), y, y + h); P.nel(c, [...v(0, d)].toSpliced(1, 0, y + h), [...v(1, d)].toSpliced(1, 0, y + h), [b[0], y + h, b[1]], [a[0], y + h, a[1]]); }
        P.sein(m == MT ? PU : SO, a, b, ylal + .3, ylal + 1.1); P.sein(TU, b, a, ylal, ylal + 1.1);
        const ang = Math.atan2(-dz, dx); if (L > 9) for (let k = 1, n = Math.floor(L / 3.4); k < n; k += 2) { const [x, z] = v(k / n, -.25); P.kast(m == MT ? PU : SO, x, z, ang, .5, .25, ylal + 1.1, ylal + 1.8); }
        K.kastR((a[0] + b[0]) / 2 - nx * .4, (a[1] + b[1]) / 2 - nz * .4, ang, L / 2, .4, all, ylal, null);
      });
      const v2 = p.map(q => new T.Vector2(q[0], q[1])); for (const t of T.ShapeUtils.triangulateShape(v2, [])) { let [a, b, c] = t.map(i => p[i]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; P.kolm(RD, [a[0], ylal, a[1]], [b[0], ylal, b[1]], [c[0], ylal, c[1]]); }
      for (const [X, Z, s, h, a] of tornid) {
        const x = 196000 + X - OX, z = Z - OZ, h2 = s / 2, y = p0 + h, c = [[-h2, h2], [h2, h2], [h2, -h2], [-h2, -h2]].map(([u, v]) => P.poore(x, z, a, u, v));
        for (let i = 0; i < 4; i++) { const A = c[i], B = c[(i + 1) % 4]; P.sein(SO, A, B, all, p0 + .8); P.sein(m, A, B, p0 + .8, y - 3.4, 2, Math.round((h - 4) / 4.4)); P.sein(liik == 'p' ? PU : SO, A, B, y - 3.4, y); }
        for (let i = 0; i < 4; i++) { const t = a + i * H2; for (const u of [-.22, .22]) { const [X1, Z1] = P.poore(x, z, t, u * s, h2 + .06); P.kast(AK, X1, Z1, t, s * .09, .05, y - 2.8, y - .9); } const [X2, Z2] = P.poore(x, z, t, 0, h2 + .2); P.kast(KR, X2, Z2, t, h2 + .2, .22, y - 3.5, y - 3.1); P.kast(KR, X2, Z2, t, h2 + .2, .22, y - .3, y); for (const u of [-.8, 0, .8]) { const [X3, Z3] = P.poore(x, z, t, u * (h2 - .5), h2 - .3); P.kast(liik == 'p' ? PU : SO, X3, Z3, t, .45, .3, y, y + 1.1); } }
        P.nel(RD, ...c.map(q => [q[0], y, q[1]])); K.kastR(x, z, a, h2, h2, all, y, null);
      }
    }
    for (const [x, z, a, nimi] of [[0, 0, 2.87, 'KETRUSSAAL'], [196210.65 - OX, 573.4 - OZ, -2.14, 'TURBIINID']]) {
      const y = W.ground(x + OX, z + OZ) - f0, q = (u, v) => P.poore(x, z, a, u, v), pl = (m, u0, u1, y0, y1, d) => P.sein(m, q(u0, d), q(u1, d), y + y0, y + y1);
      pl(KR, -1.9, 1.9, -.4, 3.9, .62); pl(TU, -1.45, 1.45, -.4, 3.4, .66); pl(0x241008, -.04, .04, 0, 3.4, .68); for (const u of [-.25, .25]) pl(0xc9a03a, u - .06, u + .06, 1.3, 1.5, .69); for (const yy of [.6, 2.6]) pl(KA, -1.45, 1.45, yy, yy + .12, .68);
      pl(AK, -1.5, 1.5, 4, 4.75, .6); const s = K.silt(nimi, 2.9, .65, { bg: '#1e262c', fg: '#e8dcb4' }), [sx, sz] = q(0, .7); s.position.set(sx, y + 4.37, sz); s.rotation.y = a;
      const lamp = q(1.75, .85); P.toru(0xffd890, lamp[0], y + 2.7, lamp[1], .14, .14, .3, 6);
    }
  };
  const heli = (K, n, v = .8) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const kaja = (K, n) => [[0, .9], [.4, .45], [.85, .2], [1.4, .09]].forEach(([s, v]) => hiljem(K, s, () => heli(K, n, v)));

  Koht({
    id: 'narva_kreenholm', nimi: 'Kreenholmi vabrikud', x: OX, z: OZ, a: 0, r: 240, kaugus: 800, etak: [632799, 635795, 5145885, 8154655, 634708], takso: [196437, 205, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K), W = K.G?.W || World, f0 = W.ground(OX, OZ), o = K.o; valjas(K, P, W, f0); P.lopp();
      K.uks(0, -.8, 2.87, { to: 'saal', label: 'Astu vabrikusse', w: 2.4 });
      const jx = 196210.65 - OX, jz = 573.4 - OZ, jy = W.ground(196210.65, 573.4) - f0;
      K.uks(jx - .6, jz - .39, -2.14, { to: 'masin', label: 'Mine turbiinide juurde', w: 2.4, y: jy });
      const y = W.ground(OX - 4, OZ - 5) - f0, galja = K.inimene({ x: -4, z: -4.5, y, a: 2.6, nimi: 'ketraja Ljuda', pose: 'seisab', jutt: ['siin kedrati puuvilla sada aastat', 'kümme tuhat töölist, üks vets', 'masinad läksid, kaja jäi', 'ära saarelt piiri poole kola', 'mu vanaema kudus sulle aluspüksid'], look: { top: 0x3f5a72, hair: 0xd0ccc4, age: 66, female: 1 } });
      K.tegu({ id: 'huik', x: 4, z: -5, y: W.ground(OX + 4, OZ - 5) - f0, r: 2.2, label: 'Hüüa vabriku poole', fn: () => { const G = K.G, n = o.huik = (o.huik || 0) + 1; G.say(G.P, 'HALLOOO', 1.4); kaja(K, 'haamer'); hiljem(K, 1.5, () => G.say(G.P, 'halloo... loo... oo', 1.8)); if (n == 1) G.add(40, 'vabrik vastas sulle'); if (n == 3) hiljem(K, 3, () => G.say(galja, 'tal on oma pea ka valus', 2.4)); } });
      let paev = -1; K.tick(() => { const d = W.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MT.emissiveIntensity = MK.emissiveIntensity = .08 + (1 - d) * .25; } });
    },
    kauge(K) {
      const P = Pliiats(K), f0 = World.ground(OX, OZ);
      for (const [nimi, liik, H, tornid] of HOONED) {
        const p = pts(nimi), a = tornid[0][4], u = p.map(([x, z]) => x * Math.cos(a) - z * Math.sin(a)), v = p.map(([x, z]) => x * Math.sin(a) + z * Math.cos(a)), um = (Math.min(...u) + Math.max(...u)) / 2, vm = (Math.min(...v) + Math.max(...v)) / 2, [cx, cz] = P.poore(0, 0, a, um, vm), y = World.ground(cx + OX, cz + OZ) - f0;
        P.kast(liik == 'p' ? PU : 0x968e7e, cx, cz, a, (Math.max(...u) - Math.min(...u)) / 2 - 1, (Math.max(...v) - Math.min(...v)) / 2 - 1, y - 3, y + H);
        for (const [X, Z, s, h] of tornid.slice(0, 3)) P.kast(liik == 'p' ? PU : 0x968e7e, 196000 + X - OX, Z - OZ, a, s / 2, s / 2, y - 3, y + h);
      }
      P.lopp();
    },
    sees: {
      saal: { h: 8, valgus: { taevas: 0xfff0dc, maa: 0x6a5446 }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.6) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-11, 0, 11, 40, 0); tk(-11.6, -.6, 11.6, 0, 8); tk(-11.6, 40, 11.6, 40.6, 8); tk(-11.6, 0, -11, 40, 8); tk(11, 0, 11.6, 40, 8);
        for (let i = 0; i < 11; i++) P.nel(i % 2 ? 0x6a5038 : 0x604832, [-11 + i * 2, 0, 40], [-9 + i * 2, 0, 40], [-9 + i * 2, 0, 0], [-11 + i * 2, 0, 0]);
        for (const [x, z, a, b] of [[3, 9, 1.6, 2.4], [-6, 21, 2.2, 1.2], [6, 30, 1, 2]]) P.nel(0x3a2c20, [x - a, .01, z + b], [x + a, .01, z + b], [x + a, .01, z - b], [x - a, .01, z - b]);
        P.sein(MT, [-11, 40], [-11, 0], 0, 7.6, 11, 1.7); P.sein(MT, [11, 0], [11, 40], 0, 7.6, 11, 1.7); P.sein(PU, [-11, 0], [11, 0], 0, 8); P.sein(PU, [11, 40], [-11, 40], 0, 8);
        for (let b = 0; b < 3; b++) for (let i = 0; i < 6; i++) { const pt = k => [-11 + (b + k / 6) * 22 / 3, 6.2 + Math.sin(k / 6 * PI) * 1.5], [ax, ay] = pt(i), [bx, by] = pt(i + 1); P.nel(i % 2 ? 0x9a4a36 : 0x93442f, [ax, ay, 0], [bx, by, 0], [bx, by, 40], [ax, ay, 40]); }
        for (const z of [0, 40]) for (let b = 0; b < 3; b++) for (let i = 0; i < 6; i++) { const x = -11 + (b + i / 6) * 22 / 3, x1 = x + 22 / 18, y = 6.2 + Math.sin(i / 6 * PI) * 1.5, y1 = 6.2 + Math.sin((i + 1) / 6 * PI) * 1.5; z ? P.nel(PU, [x1, 6.2, z], [x, 6.2, z], [x, y, z], [x1, y1, z]) : P.nel(PU, [x, 6.2, z], [x1, 6.2, z], [x1, y1, z], [x, y, z]); }
        for (const x of [-11 / 3, 11 / 3]) { P.kast(0x2c3438, x, 20, 0, .18, 20, 5.9, 6.25); for (let z = 6; z < 40; z += 6.5) { P.toru(0x35464a, x, 0, z, .2, .13, 5.6, 8); P.toru(0x35464a, x, 5.3, z, .13, .42, .6, 8); P.toru(0x35464a, x, 0, z, .36, .24, .35, 8); K.ring(x, z, .26, 0, 6); } }
        K.uks(0, .15, 0, { to: null, label: 'Mine välja', w: 2.4 }); P.sein(TU, [1.3, .05], [-1.3, .05], 0, 3.2); P.sein(0x241008, [.04, .07], [-.04, .07], 0, 3.2);
        const pooled = [];
        for (const [x, z0] of [[-7.4, 10], [7.4, 18]]) { for (const z of [z0, z0 + 4, z0 + 8]) P.kast(0x2f4a3e, x, z, 0, .7, .12, 0, 1.5); P.kast(0x3a5a4a, x, z0 + 4, 0, .55, 4.2, .85, 1.05); P.kast(0x3a5a4a, x, z0 + 4, 0, .2, 4.2, 1.5, 1.66); tk(x - .8, z0 - .3, x + .8, z0 + 8.3, 2);
          for (let i = 0; i < 14; i++) for (const s of [-.38, .38]) { const g = new T.Group(), q = K.mesh(new T.CylinderGeometry(.05, .09, .28, 6), K.mat(i % 3 ? 0xf0ead8 : 0xc8d4dc), 0, 0, 0); g.add(q); const k = K.mesh(new T.BoxGeometry(.2, .02, .03), K.mat(TU), 0, .1, 0); g.add(k); g.position.set(x + s, 1.2, z0 + .3 + i * .56); K.g.add(g); if (x < 0 && s < 0 && i < 4) { K.lahti(g); pooled.push(g); } } }
        let kaib = 0; K.tick(dt => { if (kaib > 0) { kaib -= dt; for (const g of pooled) g.rotation.y += dt * 9; } });
        tegu('masin', -5.9, 14, 'Pane masin käima', () => { kaib = 6; for (let i = 0; i < 4; i++) hiljem(K, i * 1.5, () => heli(K, 'masin', .7)); G().say(G().P, K.pick(['TA KÄIB VEEL', 'see undab nagu mu pea', 'niiti tuleb, palka mitte']), 2.4); if (!o.masin) { o.masin = 1; G().add(120, 'äratasid ketrusmasina'); } });
        tegu('kaja', 0, 20, 'Hüüa saali', () => { const g = G(), n = o.kaja = (o.kaja || 0) + 1, s = K.pick(['ÕLUTT', 'TORJAAA', 'PALGAPÄEV', 'KUS MA OLEN']); g.say(g.P, s, 1.5); kaja(K, 'haamer'); hiljem(K, 1.6, () => g.say(g.P, s.toLowerCase() + '... ' + s.slice(-3).toLowerCase() + '...', 2)); if (n == 1) g.add(60, 'kuulasid kaja'); if (n == 4) hiljem(K, 3.8, () => g.say(g.P, 'kaja väsis ära', 2)); }, 3);
        tegu('pool', 5.9, 24, 'Võta niidipool', () => { const g = G(); heli(K, 'sammud'); g.say(g.P, o.pool ? 'mul on juba üks' : 'õmblen püksid kinni', 2.2); if (!o.pool) { o.pool = 1; g.add(50, 'said niidipooli'); } });
        for (const x of [-.5, .5]) P.nel(0x5a5a5e, [x - .05, .02, 38], [x + .05, .02, 38], [x + .05, .02, 8], [x - .05, .02, 8]);
        const vag = new T.Group(); for (const [w, h, d, y, c] of [[1.5, .7, 1.8, .7, 0x6a4a2a], [1.3, .5, 1.6, 1.2, 0xe8e2d4], [1.6, .12, 1.9, .3, 0x333338]]) vag.add(K.mesh(new T.BoxGeometry(w, h, d), K.mat(c), 0, y, 0)); vag.position.set(0, 0, 33); K.g.add(vag); K.lahti(vag);
        let v = 0, siht = 33; K.tick(dt => { const d = siht - vag.position.z; if (Math.abs(d) > .05) vag.position.z += Math.sign(d) * Math.min(Math.abs(d), dt * 7); });
        tegu('vagon', 1.6, 33, 'Lükka vagonetti', () => { siht = siht > 20 ? 12 : 33; heli(K, 'kolks'); hiljem(K, 1.2, () => heli(K, 'kolks', .6)); G().say(G().P, K.pick(['mine sa, puuvill', 'esimene tööpäev', 'peatus on seina juures']), 2.2); });
        for (const [x, z] of [[-9, 33], [-9.4, 31.6], [9.2, 6], [8, 37]]) { P.kast(0x8a6a42, x, z, .3, .55, .55, 0, .8); tk(x - .6, z - .6, x + .6, z + .6, .5); }
        P.kast(0xf0ead8, 9.3, 36.5, 0, .8, .8, 0, .9); tk(8.4, 35.6, 10.2, 37.4, .9);
        K.iste(9.2, 6, -H2, { h: .8 }); K.iste(-9, 33, H2, { h: .8 });
        const vaht = K.inimene({ x: -2, z: 37, a: PI, nimi: 'öövaht Sergei', pose: 'seisab', jutt: ['kuuled v. see on kaja', 'ma valvan tühja saali, hästi valvan', 'siin mahuks sada pulma korraga', 'suvel tehakse siin teatrit', 'ära niiti sasi aja'], look: { top: 0x23282c, hair: 0x808080, age: 58 } });
        tegu('tee', -2, 35.4, 'Küsi vahilt teed', () => { G().say(vaht, K.pick(['termos on minu, tass ka', 'võta lonks, ära küsi mis', 'kange nagu vana meister']), 2.6); hiljem(K, 2.4, () => { heli(K, 'klirin'); G().say(G().P, 'see polnud tee', 2); }); }, 1.4);
        P.lopp(); for (const z of [8, 22, 34]) K.valgus(0, 5.4, z, 0xffe4bc, 10, 18);
      } },
      masin: { h: 7, valgus: { taevas: 0xdce8f0, maa: 0x50463c }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, X = 196210.65 - OX, Z = 573.4 - OZ, W = K.G?.W || World, Y = W.ground(196210.65, 573.4) - W.ground(OX, OZ), tk = (x0, z0, x1, z1, h = 3) => K.takista(X + x0, Y, Z + z0, X + x1, Y + h, Z + z1), at = (x, z) => [X + x, Z + z], tegu = (id, x, z, label, fn, r = 1.6) => K.tegu({ id, x: X + x, z: Z + z, y: Y, r, label, fn });
        const nel = (m, x0, z0, x1, z1, y) => P.nel(m, [X + x0, y, Z + z1], [X + x1, y, Z + z1], [X + x1, y, Z + z0], [X + x0, y, Z + z0]);
        K.pind(X, Z - 8, X + 18, Z + 8, Y); tk(-.6, -8.6, 0, 8.6, 7); tk(18, -8.6, 18.6, 8.6, 7); tk(0, -8.6, 18, -8, 7); tk(0, 8, 18, 8.6, 7);
        nel(0x6a6862, 0, -8, 18, 8, Y); for (let x = 2; x < 18; x += 2) nel(0x55534e, x, -8, x + .06, 8, Y + .005);
        P.sein(MK, at(0, -8), at(18, -8), Y, Y + 6.4, 4, 1); P.sein(MT, at(18, 8), at(0, 8), Y, Y + 6.4, 4, 1); P.sein(SO, at(0, 8), at(0, -8), Y, Y + 6.4); P.sein(SO, at(18, -8), at(18, 8), Y, Y + 6.4);
        for (let i = 0; i < 9; i++) P.nel(i % 2 ? 0x4a3a2a : 0x54422e, [X + i * 2, Y + 6.4, Z - 8], [X + i * 2 + 2, Y + 6.4, Z - 8], [X + i * 2 + 2, Y + 6.4, Z + 8], [X + i * 2, Y + 6.4, Z + 8]);
        K.uks(X + .15, Z, H2, { to: null, label: 'Mine välja', w: 2.4, y: Y }); P.sein(TU, at(.05, 1.3), at(.05, -1.3), Y, Y + 3.2);
        const rattad = [];
        for (const z of [-4.4, 4.4]) { const x = 10; P.toru(0x3a5a52, X + x, Y, Z + z, 1.9, 1.9, 1.3, 14); P.toru(0x2c4640, X + x, Y + 1.3, Z + z, 1.5, .7, .8, 14); P.toru(0x8a8e90, X + x, Y + 2.1, Z + z, .3, .3, 4.3, 8); K.ring(X + x, Z + z, 2, Y, Y + 3);
          const g = new T.Group(); g.add(K.mesh(new T.TorusGeometry(1.5, .14, 6, 20), K.mat(0x8e2a22), 0, 0, 0)); for (let i = 0; i < 3; i++) { const q = K.mesh(new T.BoxGeometry(3, .1, .1), K.mat(0x8e2a22), 0, 0, 0); q.rotation.z = i * PI / 3; g.add(q); } g.position.set(X + x, Y + 3.7, Z + z); g.rotation.x = H2; K.g.add(g); K.lahti(g); rattad.push(g); }
        P.kast(0x8a8e90, X + 10, Z, 0, .16, 4.4, Y + 4.9, Y + 5.2);
        let hoog = 0; K.tick(dt => { hoog = Math.max(0, hoog - dt * .12); if (hoog) for (const g of rattad) g.rotation.z += dt * hoog * 3; });
        tegu('vesi', 10, 0, 'Keera veeratast', () => { const g = G(), n = o.vesi = (o.vesi || 0) + 1; hoog = 1; heli(K, 'lained'); heli(K, 'masin'); g.say(g.P, K.pick(['VESI TULEB', 'kosk teeb tööd, mina vaatan', 'tasuta elekter, sada aastat']), 2.4); if (n == 1) { g.add(150, 'panid turbiinid käima'); g.toast('kogu vabrik ärkas'); } }, 2);
        P.sein(KR, at(17.95, -3), at(17.95, 3), Y + 1, Y + 4.6); P.sein(0x9ac0d8, at(17.9, -2.7), at(17.9, 2.7), Y + 2.6, Y + 4.3); P.sein(0x7a7060, at(17.9, -2.7), at(17.9, 2.7), Y + 1.3, Y + 2.6); for (const [z, w] of [[-1.7, .8], [-.2, 1.2], [1.6, .6]]) P.sein(0xf0f6f8, at(17.85, z - w / 2), at(17.85, z + w / 2), Y + 1.3, Y + 2.7); P.sein(KR, at(17.8, -.05), at(17.8, .05), Y + 1.3, Y + 4.3);
        tegu('kosk', 16.6, 0, 'Vaata koske', () => { heli(K, 'lained'); G().say(G().P, K.pick(['suur vesi, väike mees', 'seal jookseb terve jõgi', 'ma peaks kusema minema']), 2.4); if (!o.kosk) { o.kosk = 1; G().add(40, 'nägid Narva koske'); } });
        P.kast(0x6a4a2a, X + 3.2, Z - 6.9, 0, 1.3, .35, Y + .4, Y + .5); for (const x of [2.1, 4.3]) P.kast(KA, X + x, Z - 6.9, 0, .06, .3, Y, Y + .4); tk(1.9, -7.3, 4.5, -6.5, .5); K.iste(X + 3.2, Z - 6.9, 0, { h: .5, y: Y });
        for (const x of [5, 6.2, 7.4]) { P.toru(0xc9a03a, X + x, Y + 1.7, Z + 7.9, .3, .3, .08, 10); P.kast(0xf4f1e6, X + x, Z + 7.86, 0, .18, .03, Y + 1.55, Y + 1.95); }
        tegu('moodik', 6.2, 6.8, 'Koputa mõõdikut', () => { heli(K, 'kolks', .5); G().say(G().P, K.pick(['näitab nulli nagu konto', 'osuti liigutas, ausalt', 'rõhk on minus']), 2.2); });
        K.inimene({ x: X + 6, z: Z + 2, y: Y, a: -H2, nimi: 'mehaanik Volli', pose: 'seisab', jutt: ['kosk andis jõu, meie õli', 'kakskümmend aastat pole keegi puutunud', 'keera ratast, ma ei ütle kellelegi', 'su auto teeb hullemat häält'], look: { top: 0x2f4666, hair: 0x5a4030, age: 52 } });
        P.lopp(); K.valgus(X + 5, Y + 5, Z, 0xffe4bc, 10, 16); K.valgus(X + 15, Y + 4, Z, 0xd8ecff, 8, 14);
      } }
    }, tapp: []
  });
}
