// Tartu laululava in Tähtvere: the great wooden saddle-shaped arch over the choir stands, the stage in front and benches up the slope; under the stands a dressing room. Frame: middle of the arch, +z the audience.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 116041, Z0 = 112840.8, A0 = -.7, CA = Math.cos(A0), SA = Math.sin(A0);
  const PUU = 0xb9824a, TUM = 0x7e5530, KATE = 0x8c8478, BET = 0xa7a49c, LAUD = 0x9a7248, VAL = 0xe9e4d6;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    return {
      kolm, nel, kast,
      tala(m, a, b, w) { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = new T.Vector3(-d.z, 0, d.x); if (u.lengthSq() < 1e-6) u.set(1, 0, 0); u.setLength(w / 2); const v = new T.Vector3().crossVectors(d, u).setLength(w / 2), p = (o, i, j) => [o[0] + u.x * i + v.x * j, o[1] + u.y * i + v.y * j, o[2] + u.z * i + v.z * j], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let k = 0; k < 4; k++) { const [i, j] = q[k], [n, l] = q[(k + 1) % 4]; nel(m, p(a, i, j), p(b, i, j), p(b, n, l), p(a, n, l)); nel(m, p(a, n, l), p(b, n, l), p(b, i, j), p(a, i, j)); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let LAU;
  const pilt = K => {
    if (LAU) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    LAU = K.tex(256, 256, g => { for (let i = 0; i < 16; i++) { const v = 208 + r() * 47 | 0; g.fillStyle = `rgb(${v},${v - 5},${v - 14})`; g.fillRect(i * 16, 0, 16, 256); g.fillStyle = 'rgba(60,30,5,.45)'; g.fillRect(i * 16, 0, 1.6, 256); } });
    LAU.map.wrapS = LAU.map.wrapT = T.RepeatWrapping; LAU.color.set(0xc08a50); LAU.emissive = new T.Color(0x2a1a0a);
  };
  const koht = (u, v) => [31 * u, (1 - u * u) * (27 - 22 * v) - v * (1 - v) * 7 * (1 - u * u), -4 + (1 - u * u) * (20 - 42 * v)];
  const kaar = (P, NU, NV, lahe) => {
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
      const u0 = -1 + i * 2 / NU, u1 = u0 + 2 / NU, v0 = j / NV, v1 = v0 + 1 / NV, a = koht(u0, v0), b = koht(u1, v0), c = koht(u1, v1), d = koht(u0, v1), up = q => [q[0], q[1] + .35, q[2]];
      P.nel(lahe ? LAU : PUU, a, b, c, d, [[i, j * 3], [i + 1, j * 3], [i + 1, j * 3 + 3], [i, j * 3 + 3]]); P.nel(KATE, up(a), up(d), up(c), up(b));
    }
    for (let i = 0; i < NU; i++) for (const v of [0, 1]) { const u = -1 + i * 2 / NU; P.tala(v ? TUM : VAL, koht(u, v), koht(u + 2 / NU, v), v ? .7 : 1.1); }
    for (const s of [-1, 1]) P.kast(BET, s * 31 - 1.6, -1, -5.6, s * 31 + 1.6, 1.6, -2.4);
  };
  const tagasein = x => -4 - (1 - (x / 31) ** 2) * 19;
  const Lx = 22, L1 = 1.1;
  Koht({
    id: 'tartu_laululava', nimi: 'Tartu laululava', x: X0, z: Z0, a: A0, r: 85, kaugus: 700, etak: [727519], takso: [116007, 112811, .85],
    valis(K) {
      pilt(K); const P = Pliiats(K), o = K.o, maa = (x, z) => World.ground(X0 + x * CA + z * SA, Z0 - x * SA + z * CA) - (K.raam || K).y;
      kaar(P, 20, 8, 1);
      for (const u of [-.75, -.5, -.25, 0, .25, .5, .75]) { const b = koht(u, 1); P.tala(TUM, [b[0], -1, b[2]], [b[0], b[1], b[2]], .5); }
      for (let i = -5; i < 5; i++) { const x0 = i * 4.4, x1 = x0 + 4.4, z0 = tagasein(x0), z1 = tagasein(x1); P.nel(LAU, [x0, -1, z0], [x1, -1, z1], [x1, 5, z1], [x0, 5, z0], [[i, 0], [i + 1, 0], [i + 1, 2], [i, 2]]); P.nel(KATE, [x1, -1, z1 - .2], [x0, -1, z0 - .2], [x0, 5, z0 - .2], [x1, 5, z1 - .2]); K.takista(x0, -2, Math.min(z0, z1) - .4, x1, 6, (z0 + z1) / 2); }
      for (const s of [-1, 1]) K.ring(s * 31, -4, 1.9, -2, 6);
      P.kast(LAUD, -Lx, L1 - .3, -12, Lx, L1, 11); P.kast(TUM, -Lx, -1, 10.6, Lx, L1 - .3, 11); for (const s of [-1, 1]) P.kast(TUM, s * Lx - .2, -1, -12, s * Lx + .2, L1 - .3, 11);
      K.pind(-Lx, -12, Lx, 11, L1); K.takista(-Lx - .3, -2, -12, -Lx, L1 - .05, 11); K.takista(Lx, -2, -12, Lx + .3, L1 - .05, 11); K.takista(-Lx, -2, 10.6, -4.5, L1 - .05, 11); K.takista(4.5, -2, 10.6, Lx, L1 - .05, 11);
      for (let i = 0; i < 4; i++) P.kast(BET, -4.5, -1, 11 + i * .55, 4.5, L1 - (i + 1) * .24, 11.55 + i * .55);
      K.pind(-4.5, 11, 4.5, 13.4, (x, z) => Math.max(maa(x, z), L1 - (z - 11) / 2.4 * L1));
      for (let i = 0; i < 6; i++) { const z1 = -12 - i * .8, y = L1 + (i + 1) * .45; P.kast(i % 2 ? LAUD : PUU, -16, L1, z1 - .8, -1.4, y, z1); P.kast(i % 2 ? LAUD : PUU, 1.4, L1, z1 - .8, 16, y, z1); }
      for (const [a, b] of [[-16, -1.4], [1.4, 16]]) { K.pind(a, -16.8, b, -12, (x, z) => L1 + Math.min(6, Math.ceil((-12 - z) / .8)) * .45); K.takista(a, -1, -17.2, b, L1 + 3.8, -16.8); }
      for (const x of [-16, -1.4, 1.4, 16]) K.takista(x - .1, L1, -16.8, x + .1, L1 + 3.5, -12.4);
      for (let r = 0; r < 12; r++) { const z = 20 + r * 3.1; for (const [a, b] of [[-23, -13], [-11, -1.5], [1.5, 11], [13, 23]]) { const xm = (a + b) / 2, y = maa(xm, z); P.kast(LAUD, a, y + .32, z - .2, b, y + .46, z + .2); for (const x of [a + .4, xm, b - .4]) P.kast(BET, x - .1, y - .6, z - .12, x + .1, y + .32, z + .12); K.takista(a, y - .5, z - .2, b, y + .46, z + .2); } }
      const s = K.silt('TARTU LAULULAVA', 7, .8, { bg: '#e8d8b0', fg: '#3a2412' }); s.position.set(-9, .45, 11.05); K.g.add(s);
      P.kast(LAUD, -1.4, L1 - .3, -17, 1.4, L1, -12); K.pind(-1.4, -16.8, 1.4, -12, L1); P.kast(TUM, -1.4, L1, -17.2, 1.4, L1 + 3, -16.9); P.nel(0x241308, [-1.1, L1, -16.88], [1.1, L1, -16.88], [1.1, L1 + 2.4, -16.88], [-1.1, L1 + 2.4, -16.88]); K.takista(-1.4, L1, -17.4, 1.4, L1 + 3, -16.9);
      P.lopp();
      K.uks(0, -16.7, 0, { to: 'kamber', label: 'Mine lava taha', y: L1 });
      const juht = K.inimene({ x: 3.4, z: 15.5, a: 0, y: maa(3.4, 15.5), nimi: 'koorijuht Helju', pose: 'seisab', jutt: ['siit sai kõik alguse', 'esimene üldlaulupidu, 1869, Tartu', 'kaar korjab hääle kokku', 'laula kõvemini, tagumine rida ootab', 'vihm ei ole põhjus koju minna'], look: { top: 0x8a2c3a, hair: 0xc8a060, female: 1, age: 62 } });
      K.inimene({ x: -8, z: -12.4, y: L1 + .45, a: 0, nimi: 'bass Raivo', pose: 'seisab', jutt: ['mina olen üksi kogu bass', 'ootan teisi 1994. aastast', 'mmmmmm'], look: { top: 0xf0ece0, hair: 0x8a8a8a, age: 58 } });
      K.tegu({ id: 'laul', x: 0, z: 6, y: L1, r: 3, label: 'Laula kaare all', fn: () => { const g = K.G, n = o.laul = (o.laul || 0) + 1; g.fx?.('choir'); g.say(g.P, K.pick(['MU ISAMAA ON MINU ARM', 'LAA LAA LAAAAAA', 'TA LENDAB MESIPUU POOLE']), 2.6); g.hiljem(2.6, () => g.say(juht, ['ilus, aga vale salm', 'veel üks kord!', 'nüüd kuulis kogu Tähtvere'][(n - 1) % 3], 2.4)); if (n == 1) g.add(150, 'laulsid laululaval'); } });
      K.tegu({ id: 'dirigent', x: 0, z: 9.6, y: L1, r: 1.6, label: 'Juhata koori', fn: () => { const g = K.G; g.fx?.('swing'); g.say(g.P, K.pick(['ja üks, ja kaks', 'vaikselt, poisid', 'mina juhatan, teie laulge']), 2.2); if (!o.juht) { o.juht = 1; g.add(80, 'juhatasid tühja koori'); } } });
      K.tegu({ id: 'kaja', x: 9, z: -8, y: L1, r: 2.5, label: 'Proovi kaja', fn: () => { const g = K.G; g.say(g.P, 'HEI', 1.2); g.hiljem(1, () => g.toast('hei... ei... i...')); } });
      K.iste(-6, 20, PI, { h: .46, y: maa(-6, 20) }); K.iste(6, 29.3, PI, { h: .46, y: maa(6, 29.3) });
    },
    kauge(K) { World.ground(X0, Z0); const P = Pliiats(K); kaar(P, 8, 3, 0); P.lopp(); },
    sees: {
      kamber: { h: 3.4, valgus: { taevas: 0xfff0d8, maa: 0x6a5440 }, tee(K) {
        pilt(K); const P = Pliiats(K), o = K.o, x0 = -23, x1 = -13, z0 = -13.6, z1 = -5.6, y = L1, tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, y, r, label, fn }), sein = (a, b, c, d) => P.nel(LAU, [a, y, b], [c, y, d], [c, y + 3.4, d], [a, y + 3.4, b], [[0, 0], [3, 0], [3, 1], [0, 1]]);
        K.pind(x0, z0, x1, z1, y); P.nel(LAUD, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); P.nel(VAL, [x0, y + 3.4, z0], [x1, y + 3.4, z0], [x1, y + 3.4, z1], [x0, y + 3.4, z1]);
        sein(x0, z1, x0, z0); sein(x0, z0, x1, z0); sein(x1, z0, x1, z1); sein(x1, z1, x0, z1);
        K.takista(x0 - .4, y, z0, x0, y + 3.4, z1); K.takista(x1, y, z0, x1 + .4, y + 3.4, z1); K.takista(x0, y, z0 - .4, x1, y + 3.4, z0); K.takista(x0, y, z1, x1, y + 3.4, z1 + .4);
        P.nel(0x241308, [-20.2, y, z0 + .02], [-17.8, y, z0 + .02], [-17.8, y + 2.5, z0 + .02], [-20.2, y + 2.5, z0 + .02]); K.uks(-19, z0 + .2, 0, { to: null, label: 'Mine lavale', y, w: 2.2 });
        const rg = [0x9c2c28, 0x2e4a7a, 0x1f1f24, 0xc9a03a, 0x3c6a44];
        P.tala(0x555a60, [-22.7, y + 1.7, -12.6], [-22.7, y + 1.7, -8.4], .06); for (let i = 0; i < 12; i++) { const z = -12.4 + i * .34; P.kast(VAL, -22.9, y + 1.15, z - .11, -22.5, y + 1.65, z + .11); for (let j = 0; j < 4; j++) P.kast(rg[(i + j) % 5], -22.95, y + .45 + j * .175, z - .14, -22.45, y + .62 + j * .175, z + .14); } K.takista(-23, y, -12.7, -22.3, y + 2, -8.3);
        K.asi('peegel', -13.15, -11.2, -H2, { y }); K.asi('laud', -13.8, -11.2, -H2, { y, w: 1.4, d: .7 }); K.asi('taburet', -14.8, -11.2, H2, { y });
        K.asi('diivan', -15.4, -6.2, PI, { y, col: 0x6a3a3a }); K.iste(-15.4, -6.3, PI, { h: .45, y });
        K.asi('kohvimasin', -13.6, -8.4, -H2, { y: y + .9 }); P.kast(LAUD, -14, y, -8.9, -13.1, y + .9, -7.9); K.takista(-14.1, y, -9, -13, y + 1.2, -7.8);
        for (let i = 0; i < 3; i++) P.kast(TUM, -22.6 + i * .7, y, -6.4, -22.05 + i * .7, y + .35 + i * .1, -5.8); K.takista(-22.7, y, -6.5, -20.6, y + .7, -5.6);
        const s = K.silt('HÄÄL ENNE, ÕLU PÄRAST', 2.6, .4, { bg: '#e9e4d6', fg: '#8a2430' }); s.position.set(-15.4, y + 2.3, z1 - .03); s.rotation.y = PI; K.g.add(s);
        P.lopp(); K.valgus(-18, y + 2.8, -9.6, 0xffe2b4, 9, 14);
        const tenor = K.inimene({ x: -20.4, z: -7.6, y, a: 2.2, nimi: 'tenor Kalle', pose: 'seisab', jutt: ['hääl jäi eilsesse', 'mi-mi-mi-miii', 'särk on triigitud, mina mitte', 'kõrge do on kellegi teise töö'], look: { top: 0xf0ece0, hair: 0x5a3a1a, age: 33 } });
        K.inimene({ x: -16.8, z: -11.8, y, a: -.4, nimi: 'tantsutädi Maie', pose: 'seisab', jutt: ['seelik selga, küll siis julged', 'vöö käib kaks korda ümber', 'Torja mõõdus seelikut meil pole'], look: { top: 0xa83a30, hair: 0xb0b0b0, female: 1, age: 66 } });
        tegu('vesi', -14.9, -8.4, 'Võta häälevett, 2 €', () => { const g = K.G; if (!g.maksa(2)) return g.say(tenor, 'kuiva kurguga siis', 2.2); g.fx?.('gulp'); g.take?.('beer'); g.say(tenor, 'see on häälevesi. vahutab', 2.4); });
        tegu('seelik', -21.6, -10.4, 'Proovi rahvariideid', () => { const g = K.G, n = o.riie = (o.riie || 0) + 1; g.fx?.('paper'); g.say(g.P, ['müts on väike', 'vöö ei ulatu', 'näen välja nagu Mulgimaa'][(n - 1) % 3], 2.4); if (n == 1) g.add(60, 'proovisid rahvariideid'); });
        tegu('mimi', -18.6, -8, 'Soojenda häält', () => { const g = K.G; g.fx?.('choir'); g.say(g.P, 'mi mi mi MIIIII', 2); g.hiljem(2, () => g.say(tenor, K.pick(['aken jäi terveks, proovi veel', 'see oli peaaegu noot']), 2.4)); });
      } }
    }, tapp: []
  });
}
