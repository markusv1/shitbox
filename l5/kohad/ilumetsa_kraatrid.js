// Ilumetsa meteorite craters: the bowl of Põrguhaud with its raised rim, the boardwalk from the parking side with carved wooden devils, a lookout deck, an info hut and a dry toilet. Frame: a = 0, +x east, +z south.
{
  const O = [159371, 158604], L = p => p.map(([x, z]) => [x - O[0], z - O[1]]), H = 4.2;
  const RADA = L([[159595, 158852], [159591, 158834], [159580, 158814], [159558, 158790], [159554, 158779], [159541, 158756], [159533, 158750], [159508, 158737], [159488, 158719], [159468, 158669], [159450, 158639], [159430, 158624], [159411, 158616], [159396, 158613], [159384, 158609], [159374, 158606]]);
  const sm = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const kuhi = (x, z) => { const r = Math.hypot(x, z); return H * sm((r - 9) / 17) * sm((43 - r) / 15); };
  Koht({
    id: 'ilumetsa_kraatrid', nimi: 'Põrguhaud', x: O[0], z: O[1], a: 0, r: 54, kaugus: 420, takso: [159598, 158941, 3.14],
    valis(K) {
      const V = LounaRaba(K), { T, box, pane, maa, tee, silt, pink, joo } = V, y = (x, z) => maa(x, z) + kuhi(x, z);
      const RS = [0, 5, 9, 12, 15, 18, 21, 24, 27, 29, 32, 35, 38, 41, 43.5], N = 48, P = [[], [], []], q = (i, j) => { const a = i / N * 6.283, r = RS[j] * (j > 9 && j < 14 ? 1 + .03 * Math.sin(a * 5) : 1), x = Math.cos(a) * r, z = Math.sin(a) * r; return [x, y(x, z) + (j == 14 ? -.1 : .05), z]; };
      for (let i = 0; i < N; i++) for (let j = 0; j < RS.length - 1; j++) { const a = q(i, j), b = q(i + 1, j), c = q(i + 1, j + 1), d = q(i, j + 1), p = P[j < 3 ? 0 : j < 8 ? 1 : 2]; p.push(...a, ...b, ...c); if (j) p.push(...a, ...c, ...d); else p.push(...a, ...c, ...d); }
      V.vork(P[0], 0x2e3322); V.vork(P[1], 0x4c4a2c); V.vork(P[2], 0x56663a);
      K.pind(-44, -44, 44, 44, (x, z) => Math.hypot(x, z) > 43 ? -1e9 : y(x, z) + .05);
      const R = V.rada(RADA, .75, y);
      V.manni(70, -46, -46, 46, 46, (x, z) => { const r = Math.hypot(x, z); return r > 25 && r < 45 && !R.ligi(x, z, 3.5) && !(x < -14 && Math.abs(z) < 9); }, 2.6, y);
      V.manni(60, -10, 20, 240, 260, (x, z) => Math.hypot(x, z) > 47 && !R.ligi(x, z, 4), 2.4);
      { const dx = -27.5, dy = y(dx, 0) + .25; box(dx - 2, dy - .12, -3, dx + 2.2, dy, 3, 0x9a8466); K.pind(dx - 2, -3, dx + 2.2, 3, dy);
        for (const z of [-2.7, 2.7]) for (const x of [dx - 1.8, dx + 2]) box(x - .1, dy - 2.6, z - .1, x + .1, dy - .1, z + .1, 0x43362a);
        for (const z of [-3, -1, 1, 2.92]) box(dx + 2.1, dy, z, dx + 2.2, dy + 1.05, z + .08, 0x6a5440); box(dx + 2.1, dy + .98, -3, dx + 2.2, dy + 1.06, 3, 0x6a5440); K.takista(dx + 2.1, dy, -3, dx + 2.25, dy + 1.1, 3);
        pink(dx - 1.2, 0, dy, 1.57);
        tee('vaade', dx + 1.4, -1.2, dy, 'Vaata auku', ['päris suur auk', 'siin kukkus midagi. kõvasti', '6600 aastat vana. koristamata', 'kirik vajus siia. räägitakse'], 80, 'vaatasid Põrguhauda');
        tee('hoika', dx + 1.4, 1.6, dy, 'Hõika auku', ['HALLOO', 'all vastati: oota järjekorras', 'kaja küsis õlut'], 40, 'hõikasid põrguauku', g => g.cheer?.(g.P)); }
      { const py = y(-3, 2); pane(new T.DodecahedronGeometry(.75), 0x3a3634, -3, py + .4, 2, .4, .8); K.ring(-3, 2, .75);
        tee('kivi', -3, 3.3, y(-3, 3.3), 'Katsu taevakivi', ['soe. v kujutan ette', 'tavaline põllukivi tegelikult', 'ei liigu. liiga raske kaasa'], 60, 'katsusid taevakivi');
        tee('kild', 3, -4, y(3, -4), 'Otsi meteoriidikildu', ['pudelikork. kosmosest v', 'leidsin männikäbi', 'geoloogid käisid ennem ära', 'midagi läikis. konservikaas'], 30, 'otsisid meteoriiti');
        tee('pikali', 0, 0, y(0, 0), 'Lama augu põhjas', ['taevas on ümmargune', 'kui teine tuleb, on see mu koht', 'sipelgad leidsid mu üles'], 40, 'lamasid kraatri põhjas'); }
      const kurat = (id, s, side, label, lines, p, tegi, fx) => {
        const [px, pz, py] = R.at(s), [ax, az] = R.at(s + 1), [bx, bz] = R.at(s - 1), l = Math.hypot(ax - bx, az - bz), nx = -(az - bz) / l * side, nz = (ax - bx) / l * side, x = px + nx * 1.7, z = pz + nz * 1.7, g = y(x, z), a = Math.atan2(-nx, -nz), s1 = Math.sin(a), c = Math.cos(a), at = (u, w) => [x + c * u + s1 * w, z - s1 * u + c * w];
        const osa = (geo, col, u, h, w, rx = 0, rz = 0) => { const [X, Z] = at(u, w); pane(geo, col, X, g + h, Z, rx, a, rz); };
        osa(new T.CylinderGeometry(.24, .34, 1.15, 7), 0x7a5232, 0, .55, 0); osa(new T.SphereGeometry(.28, 8, 6), 0x8a6240, 0, 1.35, 0);
        for (const u of [-1, 1]) { osa(new T.ConeGeometry(.07, .34, 5), 0x3a2a1c, u * .18, 1.68, 0, 0, -u * .45); osa(new T.SphereGeometry(.045, 5, 4), 0xf0e0a0, u * .11, 1.4, .25); osa(new T.BoxGeometry(.1, .5, .1), 0x6a4428, u * .33, .75, .06, 0, u * .45); }
        osa(new T.ConeGeometry(.09, .3, 5), 0x3a2a1c, 0, 1.08, .24, 2.8); osa(new T.BoxGeometry(.22, .04, .06), 0x3a1a14, 0, 1.25, .26);
        K.ring(x, z, .36); tee(id, px, pz, py, label, lines, p, tegi, fx, 1.6);
      };
      kurat('paita', 50, 1, 'Paita vanakurja', ['sile pea', 'ta naeratas. ma nägin', 'pind näpus. kättemaks'], 20, 'paitasid puukuradit');
      kurat('olu', 130, -1, 'Paku kuradile õlut', ['ta ei võtnud. joon ise', 'kurat on karsklane v', 'valasin varvastele'], 40, 'jõid puukuradiga', g => joo(g, 10));
      kurat('hing', 210, 1, 'Müü hing maha', ['pakkus kolm eurot', 'hing on juba pandimajas', 'leping on kasetohul'], 50, 'kauplesid kuradiga');
      kurat('kaardid', 280, -1, 'Mängi kaarte', ['ta teeb sohki', 'kaotasin püksinööbi', 'viik. kahtlane viik'], 40, 'mängisid vanakurjaga kaarte');
      { const [hx, hz] = L([[159524, 158756]])[0], g = maa(hx, hz), k = (x0, y0, z0, x1, y1, z1, c, s) => box(hx + x0, g + y0, hz + z0, hx + x1, g + y1, hz + z1, c, s);
        k(-1.8, -.3, -1.4, 1.8, .1, 1.4, 0x8a7458); K.pind(hx - 1.8, hz - 1.4, hx + 1.8, hz + 1.4, g + .1);
        k(-1.8, .1, -1.4, 1.8, 2.3, -1.28, 0x7a5a40, true); k(-1.8, .1, -1.4, -1.68, 2.3, .2, 0x7a5a40, true); k(1.68, .1, -1.4, 1.8, 2.3, .2, 0x7a5a40, true); for (const x of [-1.78, 1.66]) k(x, .1, 1.26, x + .12, 2.3, 1.38, 0x43362a);
        k(-2.1, 2.3, -1.7, 2.1, 2.5, 1.7, 0x4a3a2c);
        silt(hx, hz - 1.2, g + .2, 'PÕRGUHAUD\nmeteoriidikraater\numbes 6600 aastat', 0, '#43362a');
        tee('tahvel', hx, hz - .3, g + .1, 'Loe tahvlit', ['suurim auk on põrguhaud', 'rahvas ütleb: kirik vajus sisse', 'teine auk on sügavhaud. tagasihoidlikum', 'kive taevast pole keegi näidanud'], 20, 'lugesid kraatritahvlit'); }
      { const [kx, kz] = L([[159569, 158812]])[0], g = maa(kx, kz); box(kx - .8, g - .2, kz - .8, kx + .8, g + 2.2, kz + .8, 0x7a5a40, true); box(kx - 1, g + 2.2, kz - 1, kx + 1, g + 2.38, kz + 1, 0x4a3a2c); box(kx + .8, g, kz - .42, kx + .84, g + 1.9, kz + .42, 0x5a3f28); box(kx + .84, g + 1.4, kz - .12, kx + .86, g + 1.6, kz + .12, 0x1a120c);
        tee('wc', kx + 1.4, kz, maa(kx + 1.4, kz), 'Koputa kemmergule', ['KINNI ON', 'paber on otsas. hoiatan', 'keegi loeb seal juba tund aega'], 20, 'koputasid kemmergule'); }
      const [sx, sz, sy] = R.at(6); silt(sx + 1.9, sz, sy - .1, 'PÕRGUHAUD\n350 m\nkuradid tee ääres', -.5);
    },
    tapp: []
  });
}
