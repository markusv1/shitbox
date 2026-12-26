// Viljandi ordulinnuse varemed: ragged walls of fieldstone and red brick on the real footings of the castle house, a big village swing, a mead barrel, a little stage and the look-out over the lake. Frame: the middle of the ruins, +z south, on the real slope.
{
  const T = THREE, PI = Math.PI;
  let KIVI, TELL;
  const pildid = K => {
    if (KIVI) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    KIVI = K.tex(256, 256, g => { g.fillStyle = '#8d8578'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 11; j++) for (let x = -r() * 30; x < 256;) { const w = 18 + r() * 34, v = 96 + r() * 66, c = `rgb(${v + 8 | 0},${v | 0},${v - 10 - r() * 14 | 0})`, y = j * 23.3 + r() * 4; for (const X of [x, x - 256, x + 256]) { g.fillStyle = c; g.beginPath(); g.ellipse(X + w / 2, y + 11, w / 2 - 1.5, 8 + r() * 3, r() * .3 - .15, 0, 7); g.fill(); } x += w; } });
    TELL = K.tex(256, 256, g => { g.fillStyle = '#b3a089'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 20; j++) for (let i = -1; i < 7; i++) { const v = r() * 44 - 22; g.fillStyle = `rgb(${150 + v | 0},${70 + v / 2 | 0},${50 + v / 3 | 0})`; g.fillRect(i * 42.7 + (j % 2) * 21 + 1, j * 12.8 + 1, 40, 10.6); } });
    for (const m of [KIVI, TELL]) { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(.45, .45); }
  };
  const MUUR = [
    [-12, -37, 27, -27, 1.8, [1.4, 3, 6.5, 5.5, 2, 1.1, 1.6, 4.5, 2.5], [], [[21, 4]]],
    [-14.4, -29.6, 24.8, -19.6, 1.2, [.5, .9, .5, .4, 1.2, .6, .5], [], [[9, 5], [28, 5]]],
    [-18.6, -15.6, 16.6, -8, 2, [2, 6, 9.6, 9.2, 8.6, 5, 7.5, 8, 3], [[9.5, 2, 1.4, 3.6], [9.5, 1.4, 5.2, 7], [14.5, 2, 1.4, 3.6], [14.5, 1.4, 5.2, 7], [27, 1.6, 3, 5.4]], [[21, 3.2]]],
    [-21.4, -4.8, 2.6, .4, 1.4, [1, 1.8, .9, 2.4, 1.2], [], [[13, 4]]],
    [4.2, 2, -3.2, 36.6, 1.8, [6.5, 4, 2.5, 5.5, 4.5, 1.8, 3.2, 1.2], [[6, 1.8, 1.2, 3.2]], [[14, 3.4]]],
    [15, 1, 7.2, 37.8, 1.4, [3, 1.5, .8, 1.3, .7, 2.2], [], [[10, 4], [25, 4]]],
    [-19.2, -16, -21, -5, 1.6, [3.5, 1.6, 1], [], [[6, 3]]],
    [41, -8.6, 36.4, 30.6, 1.8, [2.4, 4.8, 3, 1.4, 4, 6.2, 2.2], [[29, 1.6, 2, 4]], [[14, 4]]],
    [34.4, -9, 31.4, 16, 1, [.6, .9, .4, .8], [], [[11, 5]]]
  ];
  const muurid = K => {
    pildid(K); const maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
    MUUR.forEach(([x0, z0, x1, z1, t, H, aknad, vahed], k) => {
      const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, a = Math.atan2(-dz, dx), at = u => [x0 + dx * u, z0 + dz * u];
      let cuts = [0, L]; for (let u = 1.1; u < L; u += 1.1) cuts.push(u); for (const [c, w] of [...aknad, ...vahed]) cuts.push(c - w / 2, c + w / 2); cuts = [...new Set(cuts.map(u => +Math.max(0, Math.min(L, u)).toFixed(2)))].sort((p, q) => p - q);
      let n = 0;
      for (let i = 0; i + 1 < cuts.length; i++) {
        const u0 = cuts[i], u1 = cuts[i + 1], u = (u0 + u1) / 2; if (u1 - u0 < .05 || vahed.some(([c, w]) => Math.abs(u - c) < w / 2)) continue;
        const q = u / L * (H.length - 1), j = Math.min(H.length - 2, q | 0), [x, z] = at(u), g = maa(x, z); n++;
        let h = H[j] + (H[j + 1] - H[j]) * (q - j) + ((n * 7 + k * 3) % 5 - 2) * .16; const lo = Math.min(maa(...at(u0)), maa(...at(u1)), g) - .7, ws = aknad.filter(([c, w]) => Math.abs(u - c) < w / 2).sort((p, r) => p[2] - r[2]);
        const tyk = (y0, y1, m, tt = t) => { if (y1 - y0 > .05) K.kastR(x, z, a, (u1 - u0) / 2 + .02, tt / 2, y0, y1, m); };
        let y = lo;
        for (const [c, w, s, p] of ws) { const kaar = Math.abs(u - c) > w / 4 ? p - .35 : p; tyk(y, g + Math.min(s, h), KIVI); if (h > p) { tyk(g + kaar, g + Math.min(p + .45, h), TELL, t + .08); y = g + Math.min(p + .45, h); } else y = g + h; }
        const tl = h > 4.5 && (n % 7 < 4) ? Math.max(y, g + h - 1.7 - (n % 3) * .5) : g + h; tyk(y, tl, KIVI); tyk(tl, g + h, TELL, t - .15);
        if (h > 1) K.kastR(x, z, a, (u1 - u0) / 2 - .1, t / 2 - .12, g + h, g + h + .14 + (n % 3) * .07, K.mat(n % 4 ? 0x6e6a60 : 0x5c6648), false);
      }
    });
    return maa;
  };
  Koht({
    id: 'viljandi_linnus', nimi: 'Viljandi lossimäed', x: 51380, z: 118140, a: 0, r: 70, kaugus: 450, takso: [51370, 118090, 0.0],
    valis(K) {
      const maa = muurid(K), o = K.o, G = () => K.G, PU = 0x7a5430, TU = 0x54361f, Y = (x, z) => maa(x, z);
      const pulk = (x0, y0, z0, x1, y1, z1, r, m, p) => { const d = new T.Vector3(x1 - x0, y1 - y0, z1 - z0), L = d.length(), c = K.mesh(K.cyl(r, r, L, 6), m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, p); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return c; };
      const loe = (id, x, z, label, p, tegi, ...jutt) => K.tegu({ id, x, z, y: Y(x, z), r: 1.6, label, fn: () => { const n = o[id] = (o[id] || 0) + 1; G().say(G().P, jutt[(n - 1) % jutt.length], 2.6); if (n == 1 && p) G().add(p, tegi); } });
      {
        const x = -30, z = 8, g = Y(x, z), H = 5.6, L = 4.7, P = K.mat(PU), D = K.mat(TU);
        for (const s of [-1.9, 1.9]) { for (const q of [-1.3, 1.3]) pulk(x + s, Y(x + s, z + q) - .3, z + q, x + s, g + H, z + q * .1, .13, P); K.takista(x + s - .15, g - 1, z - 1.3, x + s + .15, g + 1.8, z + 1.3); }
        pulk(x - 2.2, g + H, z, x + 2.2, g + H, z, .12, D);
        const vai = K.lahti(new T.Group()); vai.position.set(x, g + H, z); K.g.add(vai);
        for (const s of [-1.1, 1.1]) for (const q of [-.45, .45]) pulk(s, 0, 0, s, -L, q, .045, D, vai);
        K.mesh(new T.BoxGeometry(2.4, .12, 1.15), P, 0, -L - .06, 0, vai);
        for (const q of [-.62, .62]) K.takista(x - 1.35, g - 1, z + q - .03, x + 1.35, g + .9, z + q + .03);
        let amp = 0, faas = 0, sc = null;
        K.tick(dt => {
          faas += dt * 1.9; if (!sc || G().P.sc !== sc) { sc = null; amp = Math.max(0, amp - dt * .12); }
          const th = Math.sin(faas) * amp; vai.rotation.x = th;
          if (sc) { const w = G().koht(K, x, z - Math.sin(th) * L, 0, g + H - Math.cos(th) * L + .02); sc.x = w.x; sc.y = w.y; sc.z = w.z; amp = Math.max(.08, amp - dt * .025); }
        });
        const maha = () => { const c = sc?.out; sc = null; G().P.sc = null; if (c) { G().P.p.set(c[0], c[1], c[2]); G().P.v.set(0, 0, 0); } };
        K.tegu({ id: 'kiik', x, z: z + 1.9, y: g, r: 1.5, label: 'Hüppa kiigele', fn: () => { const gm = G(); if (gm.P.sc) return; const w = gm.koht(K, x, z, 0, g + H - L + .02), v = gm.koht(K, x, z + 2.1, PI, Y(x, z + 2.1)); amp = .15; faas = 0; sc = gm.P.sc = { x: w.x, y: w.y, z: w.z, face: w.face, cam: [w.face + PI * .62, .12, 8], out: [v.x, v.y, v.z, v.face], pose: m => { m.armL?.rotation.set(-1.3, 0, .12); m.armR?.rotation.set(-1.3, 0, -.12); } }; gm.say(gm.P, 'see laud on kindel v', 2); } });
        K.tegu({ id: 'hoog', x, z, sc: 1, label: 'Tõuka hoogu', fn: () => { if (!sc) return; amp = Math.min(1.25, amp + .22); const gm = G(); gm.say(gm.P, amp > 1.1 ? 'ÜLE VÕLLI EI LÄHE' : ['hopp', 'veel', 'kõht jäi alla', 'näen järve'][Math.floor(amp * 3) % 4], 1.5); if (amp > 1.1 && !o.kiik) { o.kiik = 1; gm.add(150, 'kiikusid lossimägedes kõrgele'); } } });
        K.tegu({ id: 'maha', x, z, sc: 1, label: 'Tule maha', fn: maha });
      }
      {
        const pts = [[17, 47], [23.5, 45], [29, 41], [33, 36.5]];
        for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], ay = Y(ax, az), by = Y(bx, bz); for (const h of [.55, 1.05]) pulk(ax, ay + h, az, bx, by + h, bz, .05, K.mat(PU)); for (let k = 0; k <= 3; k++) { const x = ax + (bx - ax) * k / 3, z = az + (bz - az) * k / 3, y = ay + (by - ay) * k / 3; pulk(x, Y(x, z) - .2, z, x, y + 1.1, z, .07, K.mat(TU)); } const a = Math.atan2(-(bz - az), bx - ax); K.kastR((ax + bx) / 2, (az + bz) / 2, a, Math.hypot(bx - ax, bz - az) / 2, .08, Math.min(ay, by) - .5, Math.max(ay, by) + 1.05, null); }
        loe('jarv', 22, 43.6, 'Vaata järve', 50, 'vaatasid Viljandi järve', 'järv on pikk ja rahulik. mitte nagu sina', 'keegi sõuab. tasuta', 'teisel pool on metsa rohkem kui plaani', 'paadimees lehvitab. või tõrjub sääski');
        for (const [x, z] of [[19, 41], [27, 37]]) { const y = Y(x, z); for (const q of [-.8, .8]) K.box(x + q - .06, y - .3, z - .2, x + q + .06, y + .42, z + .2, K.mat(TU), false); K.kastR(x, z, .6, 1, .24, y + .4, y + .48, K.mat(PU), false); K.kastR(x - .15, z - .22, .6, 1, .04, y + .6, y + .95, K.mat(PU), false); K.takista(x - .7, y - .3, z - .3, x + .7, y + .45, z + .3); K.iste(x, z, .6, { h: .48, y }); }
        const m = K.inimene({ x: 25.5, z: 40.5, y: Y(25.5, 40.5), a: .7, nimi: 'kalamees Arvo', pose: 'seisab', look: { top: 0x3a4a2a, hair: 0x9a9a9a, age: 66 }, jutt: ['siit näeb kus kala ei näkka', 'ma käin järvel kolmapäeviti. täna on vist kolmapäev', 'rippsild on seal. ära hüppa sellel', 'ordumeistril polnud isegi õngeritva'] });
      }
      {
        const x = 23, z = 8, g = Math.max(Y(19.5, 8), Y(26.5, 8)) + .12, lo = Y(27, 11) - .6;
        K.box(19.5, lo, 5, 26.5, g, 11, K.mat(0x8a6844), false); for (let i = 0; i < 7; i++) K.box(19.5 + i, g, 5, 19.52 + i, g + .006, 11, K.mat(TU), false); K.pind(19.5, 5, 26.5, 11, g); K.pind(18.8, 5, 19.5, 11, (X, Z) => (Y(X, Z) + g) / 2);
        K.tegu({ id: 'laul', x, z, y: g, r: 2.2, label: 'Laula laval', fn: () => { const n = o.laul = (o.laul || 0) + 1, gm = G(); gm.fx?.('choir'); gm.say(gm.P, ['mu isamaa on minu aruarve', 'LA LA LAAA', 'sõnad läksid meelest, viis ka', 'üks vares plaksutas'][(n - 1) % 4], 2.8); if (n == 1) gm.add(60, 'andsid lossihoovis kontserdi'); } });
      }
      {
        const x = -16, z = 17, g = Y(x, z);
        K.box(x - 1.3, g - .4, z - .4, x + 1.3, g + .95, z + .4, K.mat(PU)); K.mesh(K.cyl(.45, .45, .9, 12), K.mat(TU), x - .6, g + 1.45, z).rotation.z = PI / 2; for (const q of [-.85, -.35]) K.mesh(K.cyl(.47, .47, .07, 12), K.mat(0x33312e), x + q, g + 1.45, z).rotation.z = PI / 2;
        for (const q of [.3, .6, .9]) K.mesh(K.cyl(.07, .06, .16, 8), K.mat(0xc9a44a), x + q, g + 1.04, z + .15);
        for (const q of [-1.5, 1.5]) K.box(x + q - .06, g - .3, z - .5, x + q + .06, g + 2.6, z - .38, K.mat(TU), false); K.box(x - 1.8, g + 2.5, z - 1, x + 1.8, g + 2.6, z + .7, K.mat(0x8a3a30), false);
        const s = K.silt('ORDU MÕDU', 2.2, .42, { bg: '#f0e6cc', fg: '#3a2010', font: 'Georgia,serif' }); s.position.set(x, g + 2.3, z + .72);
        const my = K.inimene({ x: x + .2, z: z - .9, y: Y(x + .2, z - .9), a: 0, nimi: 'mõdumees Toivo', pose: 'seisab', look: { top: 0x6a2a2a, hair: 0x6a4a2a, age: 52 }, jutt: ['retsept on 1224. maitse ka', 'rüütlid jõid sama. kus nad nüüd on', 'üks toop, kaks arvamust', 'kange nagu lossimüür'] });
        K.tegu({ id: 'modu', x, z: z + 1.3, y: Y(x, z + 1.3), r: 1.4, label: 'Joo mõdu (3 €)', fn: () => { const gm = G(); if (!gm.maksa(3)) return gm.say(my, 'võlgu ei anna. ordu keelas', 2.4); gm.fx?.('gulp'); if (gm.S) gm.S.drunk = Math.min(100, (gm.S.drunk || 0) + 12); gm.say(gm.P, K.pick(['magus ja ohtlik', 'tunnen end rüütlina', 'mesilane lööks mind']), 2.4); if (!o.modu) { o.modu = 1; gm.add(60, 'jõid ordu mõdu'); } } });
      }
      {
        const x = -24, z = -24, g = Y(x, z); for (const q of [-.9, .9]) K.box(x + q - .06, g - .3, z - .06, x + q + .06, g + 1.8, z + .06, K.mat(TU)); const s = K.silt('VILJANDI ORDULINNUS\nalates 1224', 2.2, .9, { bg: '#e8dcc0', fg: '#3a2010', font: 'Georgia,serif' }); s.position.set(x, g + 1.35, z + .08);
        loe('tahvel', x, z + 1.2, 'Loe tahvlit', 30, 'lugesid linnuse tahvlit', 'kivist linnust hakati tegema 1224', 'sõjad võtsid katuse ja mehed viisid kive koju', 'alles on müürijupid ja kiik');
        const gi = K.inimene({ x: -20, z: -23, y: Y(-20, -23), a: -.4, nimi: 'giid Anu', pose: 'seisab', look: { top: 0xd8c020, hair: 0x6a4a2a, female: 1, glasses: 1, age: 44 }, jutt: ['siin elas orduvend. ilma wifita', 'need augud olid aknad. klaas viidi ära', 'kivi ei tohi tasku pista. ma näen', 'kiik on uuem kui linnus. veidi', 'rippsild viib teisele mäele ja närvidele'] });
      }
      loe('kaja', 8, -3, 'Hüüa müüri vahel', 40, 'hüüdsid varemetes', 'HALLOOO… loo… oo', 'ORDUMEISTER, ÕLU SAI OTSA', 'müür vastas: ole vait', 'kuskil ehmus tuvi');
      loe('aare', 1, 14, 'Otsi aaret', 70, 'leidsid aarde. peaaegu', 'leidsin pudelikorgi. keskaegne v', 'üks münt. kakskümmend senti', 'kont. loodan et kana', 'arheoloog vaataks mind kurjalt');
      loe('aken', 4, -9.6, 'Piilu aknast', 30, 'piilusid keskajast', 'sealtpoolt paistab tänapäev. kahju', 'rüütel nägi siit vaenlast, mina kioskit', 'aken ilma ruuduta, unistus');
    }
  });
}
