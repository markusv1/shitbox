// Saula Siniallikad: three turquoise springs in the forest, the sand boiling at the bottom, a boardwalk along them. Frame: city metres from the middle, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xeeebe0, TU = 0x4a3020, KU = 0xc9a03a, KL = 0x2a3a46, KI = 0x8a8880;
  // the pen: flat triangles by colour, one mesh each at the end; outward is where the corners run counterclockwise
  const Pliiats = K => {
    const B = new Map(), kolm = (m, a, b, c) => { m = typeof m == 'number' ? K.mat(m) : m; let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = (i + .5) / n * PI * 2, b = (i + 1.5) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      // walls of a rectangle
      plokk(m, x0, z0, x1, z1, y0, y1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); },
      // a saddle roof, ridge along z or x, the gables in the colour g
      viil(m, g, x0, z0, x1, z1, e, r, telg = 'z', o = .4) { const y = e - .1;
        if (telg == 'z') { const c = (x0 + x1) / 2; nel(m, [x1 + o, y, z1 + .15], [x1 + o, y, z0 - .15], [c, r, z0 - .15], [c, r, z1 + .15]); nel(m, [x0 - o, y, z0 - .15], [x0 - o, y, z1 + .15], [c, r, z1 + .15], [c, r, z0 - .15]); kolm(g, [x0, e, z1], [x1, e, z1], [c, r, z1]); kolm(g, [x1, e, z0], [x0, e, z0], [c, r, z0]); }
        else { const c = (z0 + z1) / 2; nel(m, [x0 - .15, y, z1 + o], [x1 + .15, y, z1 + o], [x1 + .15, r, c], [x0 - .15, r, c]); nel(m, [x1 + .15, y, z0 - o], [x0 - .15, y, z0 - o], [x0 - .15, r, c], [x1 + .15, r, c]); kolm(g, [x1, e, z1], [x1, e, z0], [x1, r, c]); kolm(g, [x0, e, z0], [x0, e, z1], [x0, r, c]); } },
      // a hip roof
      kelp(m, x0, z0, x1, z1, e, r, o = .5) { const w = x1 - x0, d = z1 - z0, c = (x0 + x1) / 2, k = (z0 + z1) / 2, l = Math.abs(w - d) / 2, a = w >= d ? [c - l, r, k] : [c, r, k - l], b = w >= d ? [c + l, r, k] : [c, r, k + l], A = [x0 - o, e, z1 + o], B_ = [x1 + o, e, z1 + o], C = [x1 + o, e, z0 - o], D = [x0 - o, e, z0 - o];
        if (w >= d) { nel(m, A, B_, b, a); nel(m, C, D, a, b); kolm(m, B_, C, b); kolm(m, D, A, a); } else { nel(m, B_, C, a, b); nel(m, D, A, b, a); kolm(m, A, B_, b); kolm(m, C, D, a); } },
      // a flat arched shape on a wall that looks at a, d out of it
      kaar(m, x, y, z, a, w, h, d = .05, terav = 0) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; if (terav) l.push([w / 2, h - w * .8], [w * .32, h - w * .32], [0, h], [-w * .32, h - w * .32], [-w / 2, h - w * .8]); else for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
        const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], o = p([0, h * .45]); for (let i = 0; i < l.length; i++) kolm(m, o, p(l[i]), p(l[(i + 1) % l.length])); },
      // a flat rectangle on such a wall
      lapp(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); },
      aken(x, y, z, a, w, h, raam = VA, kaarjas = 0, klaas = KL) { const f = kaarjas ? P.kaar : P.lapp; f(raam, x, y - .12, z, a, w + .28, h + .26, .03); f(klaas, x, y, z, a, w, h, .06); P.lapp(raam, x, y, z, a, .07, h - (kaarjas ? w * .2 : 0), .08); P.lapp(raam, x, y + h * .55, z, a, w, .07, .085); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); const uv = []; for (let i = 0; i < q.length; i += 3) uv.push((q[i] + q[i + 2]) / 4, q[i + 1] / 4); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
    return P;
  };
  const maaks = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  // something to look at or do: the lines in turn, points the first time
  const vaata = (K, id, x, z, label, sonad, p, tegi, y = 0, r = 1.6, fx) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = K.G, n = K.o[id] = (K.o[id] || 0) + 1; if (fx) fx(n); g.say(g.P, sonad[(n - 1) % sonad.length], 2.6); if (n == 1 && p) g.add(p, tegi); } });
  // lettered boards, all in one picture
  let PILT;
  const silt = (K, P, i, list, x, y, z, a, w, h) => { PILT ||= K.tex(512, 64 * list.length, g => list.forEach((t, j) => { g.fillStyle = '#efe7d0'; g.fillRect(0, j * 64, 512, 64); g.strokeStyle = '#3a2418'; g.lineWidth = 6; g.strokeRect(3, j * 64 + 3, 506, 58); g.fillStyle = '#2a1a10'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, j * 64 + 34, 484); }));
    const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) + list.length - 1 - i) / list.length); const m = K.mesh(q, PILT, x + Math.sin(a) * .1, y, z + Math.cos(a) * .1); m.rotation.y = a; };
  const LAUD = 0xa07a4c, POST = 0x5a4030;
  // the three springs: x, z, half widths; the boardwalk runs west and south of them, off the water
  const ALL = [[-20, -19, 6.5, 6], [13, 22, 7, 7.5], [27, 42, 7.5, 7]], TEE = [[-34, 2], [-22, -6], [-10, -6], [-2, 4], [0, 16], [1, 28], [7, 38], [12, 47], [18, 53]];
  Koht({
    id: 'saula_siniallikad', nimi: 'Saula Siniallikad', x: 17556, z: 23477, a: 0, r: 60, kaugus: 350, takso: [17243, 23552, 2.1],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), G = () => K.G;
      // the water stands where the core's lake does, the springs are painted just above it
      const tase = (x, z) => { const [X, Z] = K.linna(x, z), y = G()?.varu?.meri?.tase?.(X, Z); return y !== undefined ? y - K.g.position.y : maa(x, z) + 1.5; };
      const pinnad = ALL.map(([x, z]) => Math.max(tase(x, z), maa(x, z) + .3));
      ALL.forEach(([x, z, w, d], k) => { const y = pinnad[k], ketas = (c, q, h) => { for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, b = (i + 1) / 14 * PI * 2; P.kolm(c, [x, y + h, z], [x + Math.sin(a) * w * q, y + h, z + Math.cos(a) * d * q], [x + Math.sin(b) * w * q, y + h, z + Math.cos(b) * d * q]); } };
        ketas(0x2f7f8a, 1, .03); ketas(0x3fb0b4, .68, .045); ketas(0x86d2c4, .34, .06); ketas(0xd8d2a0, .1, .075);
        for (let i = 0; i < 9; i++) { const a = i * 2.4 + k, q = 1.02 + (i % 3) * .08, X = x + Math.sin(a) * w * q, Z = z + Math.cos(a) * d * q, h = maa(X, Z); P.toru(i % 3 ? 0x6a8a3a : 0x8a8478, X, h - .2, Z, .5, i % 3 ? 0 : .25, i % 3 ? 1 : .55, 6); }
      });
      const mull = ALL.map(([x, z], k) => { const m = new T.Mesh(new T.CircleGeometry(.5, 10).rotateX(-H2), new T.MeshBasicMaterial({ color: 0xeaf6e0, transparent: true, opacity: .5 })); m.position.set(x, pinnad[k] + .1, z); K.g.add(m); K.lahti(m); return m; });
      K.tick((dt, t) => mull.forEach((m, i) => { const q = (t * .5 + i * .33) % 1; m.scale.setScalar(.3 + q * 2); m.material.opacity = .5 * (1 - q); }));
      // the boardwalk on posts, smooth over the bumps
      for (let i = 0; i + 1 < TEE.length; i++) { const [ax, az] = TEE[i], [bx, bz] = TEE[i + 1], l = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / l, uz = (bz - az) / l, n = Math.ceil(l / .9);
        const h = q => maa(ax + ux * q, az + uz * q) + .18;
        for (let j = 0; j < n; j++) { const q0 = j * l / n, q1 = (j + .9) * l / n, p = (q, s) => [ax + ux * q - uz * s, h(q), az + uz * q + ux * s]; P.nel(LAUD, p(q0, .8), p(q1, .8), p(q1, -.8), p(q0, -.8)); P.nel(POST, p(q0, .8), p(q0, -.8), p(q1, -.8), p(q1, .8)); if (j % 3 == 0) for (const s of [-.7, .7]) { const [X, Y, Z] = p(q0, s); P.kast(POST, X - .07, maa(X, Z) - .4, Z - .07, X + .07, Y - .02, Z + .07); } }
        K.pind(Math.min(ax, bx) - .8, Math.min(az, bz) - .8, Math.max(ax, bx) + .8, Math.max(az, bz) + .8, (x, z) => { const q = Math.max(0, Math.min(l, (x - ax) * ux + (z - az) * uz)), s = Math.abs((z - az) * ux - (x - ax) * uz); return s < .85 ? h(q) : maa(x, z); }); }
      // the sign at the head of the trail, a bench by the middle spring
      { const x = -33, z = -1.5, y = maa(x, z); for (const s of [-.9, .9]) P.kast(POST, x + s - .07, y - .3, z - .07, x + s + .07, y + 1.9, z + .07); P.kast(POST, x - 1.1, y + 1.2, z - .06, x + 1.1, y + 1.85, z + .02); silt(K, P, 0, ['SINIALLIKAD'], x, y + 1.52, z - .06, PI, 2, .4); silt(K, P, 0, ['SINIALLIKAD'], x, y + 1.52, z - .08, 0, 2, .4); K.takista(x - 1.1, y - 1, z - .1, x + 1.1, y + 2, z + .1);
        vaata(K, 'silt', x, z + 1.2, 'Loe silti', ['allikas ei külmu kunagi', 'vana püha koht, käitu', 'liiv keeb põhjas'], 20, 'lugesid allikate silti', y, 1.5); }
      { const x = -3, z = 13, y = maa(x, z); K.asi('pink', x, z, H2, { y }); K.iste(x, z, H2, { h: .45, y }); }
      const juures = (x, z, id, label, fn) => K.tegu({ id, x, z, y: maa(x, z), r: 1.3, label, fn });
      juures(1.8, 21, 'joo', 'Joo lonks', () => { const g = G(), n = K.o.joo = (K.o.joo || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['KÜLM. hambad valutavad', 'parem kui poe vesi', 'pea läks selgeks', 'veel üks ja olen noor'][(n - 1) % 4], 2.4); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); if (n == 1) g.add(60, 'jõid allikast'); });
      juures(2.4, 28, 'munt', 'Viska münt (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münti pole', 2); const n = K.o.munt = (K.o.munt || 0) + 1; heli(K, 'klirin'); g.say(g.P, ['soovin terve kere', 'soovin et opel käiks', 'soovin Kakule mõistust', 'soovin münti tagasi'][(n - 1) % 4], 2.6); if (n == 1) g.add(80, 'viskasid soovimündi'); });
      vaata(K, 'keeb', -18, -7, 'Vaata liiva', ['põhjas liiv muudkui keeb', 'vesi on päriselt sinine', 'näeks põhjani, kui viitsiks'], 30, 'vaatasid keevat liiva', maa(-18, -7), 1.6);
      vaata(K, 'kolmas', 12, 45, 'Kuula allikat', ['vulin ja linnud', 'telefonil pole levi. hea', 'siin võiks elada'], 30, 'kuulasid allikat', maa(12, 45), 1.6);
      { K.inimene({ x: -7, z: 3, y: maa(-7, 3), a: 1.6, nimi: 'matkaja Kärt', pose: 'seisab', jutt: ['roheline matkarada, sinine vesi', 'ära prügi siia jäta', 'olen kolm korda siin käinud', 'münt toob õnne, ütleb vanaema'], look: { top: 0x2f7a5a, hair: 0x8a5a2a, female: 1, age: 31 } }); }
      K.pind(58, 0, 58.1, .1, maa);
      P.lopp();
    }, tapp: []
  });
}
