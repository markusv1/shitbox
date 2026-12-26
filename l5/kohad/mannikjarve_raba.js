// Männikjärve raba Endlas: the long boardwalk across the bog pools and the wooden watch tower one can climb. Frame: the middle of the walk, +x east towards Tooma.
{
  const T = THREE, PI = Math.PI;
  const LAUD = 0x9a8466, LAUD2 = 0x8a7458, PALK = 0x6a5440, TUME = 0x43362a, MAND = 0x4a5a32, TYVI = 0x7a5a40, SAMMAL = 0x8a7a3a;
  const A = [-215.2, -7], B = [249.3, 13.1], teeZ = x => A[1] + (B[1] - A[1]) * (x - A[0]) / (B[0] - A[0]);
  const TX = 2, TZ = -2.3, H = 7;
  const vahend = K => {
    const M = c => K.mat(c), G = () => K.G;
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
    const pind = (x, z) => { const w = K.G?.W?.vesi?.(...K.linna(x, z)); return Math.max(maa(x, z), w == null ? -99 : w - K.g.position.y); };
    return { M, G, box, pane, maa, pind };
  };
  const torn = (K, V, b, lahe) => {
    const { box, pane } = V, x = TX, z = TZ, k = (x0, y0, z0, x1, y1, z1, c) => box(x + x0, b + y0, z + z0, x + x1, b + y1, z + z1, c);
    for (const px of [-2.4, 2.25]) for (const pz of [-3.2, 1.7]) k(px, -1.5, pz, px + .15, H + (lahe ? 2.6 : 1), pz + .15, TUME);
    k(-2.4, H - .12, -3.2, 2.4, H, -.1, LAUD); k(1.1, H - .12, -.1, 2.4, H, 1.85, LAUD);
    if (!lahe) return;
    for (const px of [-2.33, 2.33]) for (let y = 0; y < H - 2; y += 2.33) { pane(new T.BoxGeometry(.08, 4.6, .08), PALK, x + px, b + y + 1.6, z - .7, px > 0 ? .98 : -.98); }
    for (const y of [2.33, 4.66, H]) { k(-2.4, y - .18, -3.2, 2.4, y - .1, -3.05, PALK); k(-2.4, y - .18, 1.75, 2.4, y - .1, 1.85, PALK); }
  };

  Koht({
    id: 'mannikjarve_raba', nimi: 'Männikjärve raba', x: 87600.5, z: 59534.1, a: 0, r: 240, kaugus: 420, takso: [87862, 59548, -1.57],
    valis(K) {
      const V = vahend(K), { G, box, pane, maa, pind } = V, o = K.o, x = TX, z = TZ;
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]), N = Math.ceil(L / 4), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L, at = (s, v) => [A[0] + ux * s - uz * v, A[1] + uz * s + ux * v];
      const toored = [...Array(N + 1)].map((_, i) => Math.max(...[-.8, 0, .8].map(v => pind(...at(L * i / N, v)))));
      const hs = toored.map((h, i) => Math.max(h, ((toored[i - 1] ?? h) + h * 2 + (toored[i + 1] ?? h)) / 4) + .18);
      const yTee = s => { const u = Math.max(0, Math.min(N - 1e-4, s / L * N)), i = u | 0; return hs[i] + (hs[i + 1] - hs[i]) * (u - i); };
      const sAt = (px, pz) => (px - A[0]) * ux + (pz - A[1]) * uz;
      const P = [[], []], nel = (i, a, b, c, d) => P[i].push(...a, ...b, ...c, ...a, ...c, ...d);
      for (let i = 0; i < N; i++) {
        const s0 = L * i / N, s1 = L * (i + 1) / N, q = (s, v, dy) => { const [px, pz] = at(s, v); return [px, yTee(s) + dy, pz]; };
        for (const [j, v0, v1] of [[0, -.75, -.04], [1, .04, .75]]) { nel(j, q(s0, v0, 0), q(s0, v1, 0), q(s1 - .06, v1, 0), q(s1 - .06, v0, 0)); for (const v of [v0, v1]) { const s = v == v0 ? [s0, s1] : [s1, s0]; nel(j, q(s[0], v, -.09), q(s[1], v, -.09), q(s[1], v, 0), q(s[0], v, 0)); } }
        const [px, pz] = at(s0 + 1, 0); box(px - .12, yTee(s0 + 1) - .5, pz - .7, px + .12, yTee(s0 + 1) - .09, pz + .7, TUME);
        const [a0, b0] = at(s0, 0), [a1, b1] = at(s1, 0);
        K.pind(Math.min(a0, a1) - 1, Math.min(b0, b1) - 1, Math.max(a0, a1) + 1, Math.max(b0, b1) + 1, (px, pz) => { const s = sAt(px, pz), v = (pz - A[1]) * ux - (px - A[0]) * uz; return s < -.3 || s > L + .3 || Math.abs(v) > .85 ? -1e9 : yTee(s); });
      }
      P.forEach((p, i) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(i ? LAUD2 : LAUD)); });
      const b = yTee(sAt(x, teeZ(x))), teeY = px => yTee(sAt(px, teeZ(px))), tz = px => teeZ(px);
      box(-5, b - .4, z - 1, 7.5, b - .02, tz(0) - .5, LAUD2); K.pind(-5, z - 1, 7.5, tz(0) - .4, b);
      torn(K, V, b, 1);
      const lend = (x0, x1, z0, z1, y0, y1) => {
        K.pind(x + x0, z + z0, x + x1, z + z1, px => { const u = Math.max(0, Math.min(1, (px - x - x0) / (x1 - x0))); return b + y0 + (y1 - y0) * u; });
        for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, y = b + y0 + (y1 - y0) * u, px = x + x0 + (x1 - x0) * u; box(px - .11, y - .07, z + z0 + .12, px + .11, y, z + z1 - .1, i % 2 ? LAUD : LAUD2); }
        for (const q of [z0 + .08, z1 - .08]) { const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy); for (const [o, w] of [[-.14, .18], [1, .08]]) pane(new T.BoxGeometry(len, w, .08), PALK, x + (x0 + x1) / 2, b + (y0 + y1) / 2 + o, z + q, 0, 0, Math.atan2(dy, dx)); }
      };
      lend(-1.1, 1.1, .1, 1.8, 0, 2.33); lend(-1.1, 1.1, -1.8, -.1, 4.66, 2.33); lend(-1.1, 1.1, .1, 1.8, 4.66, H);
      const maandu = (x0, x1, z0, z1, y) => { K.pind(x + x0, z + z0, x + x1, z + z1, b + y); box(x + x0, b + y - .1, z + z0, x + x1, b + y, z + z1, LAUD); };
      maandu(1.1, 2.4, -1.8, 1.85, 2.33); maandu(-2.4, -1.1, -1.8, 1.85, 4.66);
      K.pind(x - 2.4, z - 3.2, x + 2.4, z - .1, b + H); K.pind(x + 1.1, z - .1, x + 2.4, z + 1.85, b + H);
      const piire = (x0, z0, x1, z1, y0, y1, joon = 1) => { K.takista(x + x0, b + y0, z + z0, x + x1, b + y1, z + z1); if (joon) box(x + x0, b + y1 - .08, z + z0, x + x1, b + y1, z + z1, PALK); };
      piire(-1.1, -.08, 1.1, .08, 0, 8, 0); for (const y of [3.4, 5.8]) box(x - 1.1, b + y, z - .05, x + 1.1, b + y + .07, z + .05, PALK);
      piire(-2.4, 1.85, 2.4, 1.95, .6, 8, 0); piire(-1.1, -1.9, 2.4, -1.8, 2.3, 5.8, 0); piire(-2.4, -1.9, -1.1, -1.8, 4.6, 5.8);
      piire(2.4, -1.8, 2.5, 1.85, 2.33, 3.33); piire(-2.5, -1.8, -2.4, 1.85, 4.66, 5.66);
      piire(-2.5, -3.2, -2.4, -.1, H, H + 1); piire(2.4, -3.2, 2.5, 1.85, H, H + 1); piire(-2.4, -3.3, 2.4, -3.2, H, H + 1); piire(-2.4, -.14, -1.1, -.04, H, H + 1); piire(1.1, 1.85, 2.4, 1.95, H, H + 1);
      const y7 = b + H, tegu = (id, px, pz, y, label, fn, r = 1.3) => K.tegu({ id, x: px, z: pz, y, r, label, fn }), toll = (id, px, pz, y, label, lines, p, tegi, r, fx) => tegu(id, px, pz, y, label, () => { const g = G(), n = o[id] = (o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); }, r);
      toll('vaade', x - 1.5, z - 2.5, y7, 'Vaata üle raba', ['laukad lõpmatuseni', 'üks, kaks, kolm... kuskil kolmsada laugast', 'näen metsa. ja veel metsa', 'telefonil pole levi. ilus'], 120, 'ronisid rabatorni', 1.5);
      toll('karje', x + 1.5, z - 2.5, y7, 'Karju rabasse', ['EHEEEI', 'KUS MU ÕLU ON', 'sookurg vastas. solvavalt'], 40, 'karjusid rabatornist', 1.2, g => g.cheer?.(g.P));
      toll('sylg', x, z - 2.7, y7, 'Loe laukaid', ['kaheksateist... sassis', 'uuesti: üks', 'loen ainult suuri. kaks'], 20, 'lugesid laukaid', 1);
      box(x - .6, y7 + .42, z - 1.2, x + .6, y7 + .5, z - .8, LAUD2); K.iste(x, z - 1, PI, { h: .5, y: y7 });
      { const px = -3.6, pz = z - .6; for (const q of [-.7, .7]) box(px + q - .05, b, pz - .05, px + q + .05, b + 1.6, pz + .05, TUME, true); box(px - .85, b + .9, pz - .03, px + .85, b + 1.65, pz + .03, 0x2e5a3a); for (let i = 0; i < 4; i++) box(px - .7, b + 1.02 + i * .15, pz + .03, px + .7 - (i % 2) * .35, b + 1.07 + i * .15, pz + .04, 0xe8e4d0);
        toll('silt', px, pz + 1, b, 'Loe silti', ['ära astu laudteelt maha', 'turvas kasvab millimeeter aastas', 'laukasse kukkunud saapaid ei tagastata'], 20, 'lugesid rabasilti', 1); }
      box(4.9, b + .4, z - .75, 6.9, b + .48, z - .25, LAUD); for (const q of [5, 6.7]) box(q, b, z - .7, q + .1, b + .4, z - .3, TUME); K.takista(4.9, b, z - .75, 6.9, b + .5, z - .25); K.iste(5.9, z - .5, 0, { h: .48, y: b });
      const eit = K.inimene({ x: 6.8, z: tz(6.8) - .45, y: teeY(6.8), a: -1.2, nimi: 'jõhvikamemm Linda', pose: 'seisab', look: { top: 0x7a3a3a, hair: 0xd8d8d8, age: 74, female: 1 }, jutt: ['jõhvikas on hapu nagu mu naaber', 'kõrvale astud, saapad jäävad', 'sääsed on siin kohalikud, sina mitte', 'udus kõnnib siin keegi. vist mina', 'torn kõigub. see on normaalne'] });
      tegu('johvikas', 5.4, tz(5.4), teeY(5.4), 'Küsi jõhvikanapsu', () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 14); g.say(eit, 'arsti vastu. ennetavalt', 2.4); if (!o.naps) { o.naps = 1; g.add(50, 'jõid rabas jõhvikanapsu'); } }, 1.1);
      const teel = px => [px, tz(px), teeY(px)];
      const siin = (id, px, label, lines, p, tegi, fx) => { const [qx, qz, qy] = teel(px); toll(id, qx, qz, qy, label, lines, p, tegi, 1.6, fx); box(qx - .06, qy - .3, qz + .82, qx + .06, qy + .7, qz + .94, TUME); box(qx - .18, qy + .55, qz + .84, qx + .18, qy + .8, qz + .92, 0xe0c060); };
      siin('jalg', -28, 'Kasta jalg laukasse', ['KÜLM!', 'põhja ei ole', 'midagi näksas varvast'], 50, 'kastsid jala laukasse', g => { if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); });
      siin('murakas', 34, 'Korja murakaid', ['maitseb nagu kuld', 'üks murakas. terve saak', 'sääsk tahtis ka'], 40, 'korjasid rabamurakaid', (g, n) => n == 1 && g.fx?.('gulp'));
      siin('saask', -95, 'Löö sääske', ['PLAKS', 'tema vend tuli matustele', 'sada tükki veel'], 30, 'tapsid rabasääse');
      siin('pudel', 110, 'Õngitse pudelit', ['tühi pudel. aastast 1983', 'silt on maha leotanud, lootus ka', 'panen prügikasti. hiljem'], 40, 'koristasid raba');
      siin('konn', -160, 'Tervita konna', ['krooks', 'ta ei tunne sind', 'konn hüppas laukasse. häbi pärast'], 20, 'tervitasid konna');
      let n = 0;
      for (let i = 0; i < 900 && n < 170; i++) {
        const px = -200 + K.rnd() * 420, v = (K.rnd() < .5 ? -1 : 1) * (3 + K.rnd() ** 2 * 60), pz = tz(px) + v, r = K.rnd(), q = K.rnd();
        if (Math.hypot(px - x, pz - z) < 8 || K.G?.W?.mask?.(...K.linna(px, pz)) == 2) continue; n++;
        const y = maa(px, pz), h = .8 + r * r * 3.2;
        if (q < .65) { pane(new T.CylinderGeometry(.04, .07, h * .6, 4), TYVI, px, y + h * .3 - .1, pz); pane(new T.ConeGeometry(h * .2, h * .65, 5), MAND, px, y + h * .72, pz, 0, r * 6); }
        else pane(new T.SphereGeometry(.35 + r * .3, 5, 3).scale(1, .5, 1), q < .85 ? SAMMAL : 0x6a4a3a, px, y + .05, pz);
      }
    },
    kauge(K) { const V = vahend(K), b = V.maa(TX, TZ) + .2; torn(K, V, b, 0); V.box(TX - 2.4, b + H, TZ - 3.2, TX + 2.4, b + H + .15, TZ - 3.05, LAUD); V.box(TX - 2.4, b + 2.3, TZ - 1, TX + 2.4, b + 2.5, TZ - .8, PALK); V.box(TX - 2.4, b + 4.6, TZ - 1, TX + 2.4, b + 4.8, TZ - .8, PALK); },
    tapp: []
  });
}
