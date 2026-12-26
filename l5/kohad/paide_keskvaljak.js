// Paide Keskväljak during the opinion festival: the cobbled square in front of the church, a white talking tent with a half ring of chairs, a café terrace where one argues, a box to shout from, banners. Frame: the middle of the square, +z south.
{
  const T = THREE, PI = Math.PI;
  const VA = 0xf4f1ea, KO = 0x1f6a78, KU = 0xe8a81e, PU = 0x7a5430, TU = 0x3a2a1a, HA = 0x3c3f44, PN = 0xc8442e;
  const TEEMAD = [
    { nimi: 'kas kurk käib sauna v', poolt: ['kurk on saunas kohustuslik', 'ilma kurgita on see lihtsalt kuum tuba'], vastu: ['kurk läheb laval pehmeks', 'saun pole salatikauss'] },
    { nimi: 'kas Opel on auto v', poolt: ['sõidab ju. mõnikord', 'rattad on all, järelikult auto'], vastu: ['see on kamin ratastel', 'lükkamine pole sõitmine'] },
    { nimi: 'kas supi sisse käib hapukoor v', poolt: ['ilma on see soe vesi', 'vanaema ütles nii, asi otsas'], vastu: ['hapukoor varjab vigu', 'supp peab ise hakkama saama'] },
    { nimi: 'kas Paide on Eesti süda v', poolt: ['keskel ta on, vaata kaarti', 'süda tuksub, Paide ka, vahel'], vastu: ['Türi ütleb, et nemad on', 'süda ei pane kell kaheksa kinni'] }
  ];
  let PK, PS;
  const pildid = K => {
    if (PK) return; let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    PK = K.tex(256, 256, g => { g.fillStyle = '#7d786f'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = -1; i < 14; i++) { const x = i * 20 + (j % 2) * 10, v = 135 + r() * 26 | 0; g.fillStyle = `rgb(${v + 8},${v + 2},${v - 8})`; g.beginPath(); g.roundRect(x + 1.2, j * 16 + 1.2, 18, 14, 5); g.fill(); } });
    PK.map.wrapS = PK.map.wrapT = T.RepeatWrapping; PK.polygonOffset = true; PK.polygonOffsetFactor = -4; PK.polygonOffsetUnits = -12;
    PS = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px "Arial Black",Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#1f6a78', 0, 0, 512, 96); t('ARVAMUSFESTIVAL', 256, 50, 490, 50, '#fff');
      F('#3a2a1a', 0, 96, 512, 80); t('KOHVIK VAIDLUS', 256, 138, 490, 46, '#f0d8a0');
      F('#f4f1ea', 0, 176, 256, 336); t('TÄNA', 128, 206, 240, 34, '#1f6a78'); TEEMAD.forEach((q, i) => { t(q.nimi.slice(0, q.nimi.indexOf(' ', 9)), 128, 254 + i * 66, 236, 21, '#222'); t(q.nimi.slice(q.nimi.indexOf(' ', 9) + 1), 128, 280 + i * 66, 236, 21, '#222'); });
      F('#e8a81e', 256, 176, 256, 80); t('SINU ARVAMUS', 384, 218, 240, 28, '#2a1a0a');
      F('#c8442e', 256, 256, 256, 80); t('PAIDE', 384, 298, 240, 48, '#fff');
    });
    for (const m of [PS]) { m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .15; }
  };
  const uvr = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  Koht({
    id: 'paide_keskvaljak', nimi: 'Paide Keskväljak', x: 48514.5, z: 59406, a: 0, r: 26, kaugus: 300, etak: [], jata: true, takso: [48500, 59410, PI / 2],
    valis(K) {
      pildid(K); const G = () => K.G, o = K.o, B = new Map();
      const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { if (typeof m == 'number') m = K.mat(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
      const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
      // a box turned by a round the upright axis through x, z; u across, v forwards
      const kast = (m, x, z, a, u, v, w, d, y0, y1) => { const c = Math.cos(a), s = Math.sin(a), p = (i, k, y) => { const U = u + i * w / 2, V = v + k * d / 2; return [x + U * c + V * s, y, z - U * s + V * c]; }; for (const [i0, k0, i1, k1] of [[-1, 1, 1, 1], [1, -1, -1, -1], [1, 1, 1, -1], [-1, -1, -1, 1]]) nel(m, p(i0, k0, y0), p(i1, k1, y0), p(i1, k1, y1), p(i0, k0, y1)); nel(m, p(-1, 1, y1), p(1, 1, y1), p(1, -1, y1), p(-1, -1, y1)); };
      const post = (x, z, y0, y1, m = HA, r = .05) => { kast(m, x, z, 0, 0, 0, r * 2, r * 2, y0, y1); K.ring(x, z, r + .05, y0, y1); };
      // a sign from the atlas, centred at x z, looking at a, seen from both sides
      const silt = (x, y, z, a, w, h, u) => { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; for (const q of [1, -1]) { const dx = Math.sin(a) * .03 * q, dz = Math.cos(a) * .03 * q; nel(PS, [x - c * q + dx, y, z + s * q + dz], [x + c * q + dx, y, z - s * q + dz], [x + c * q + dx, y + h, z - s * q + dz], [x - c * q + dx, y + h, z + s * q + dz], u); } };
      const tool = (x, z, a, col = 0x2a6a58) => { const y = maa(x, z); kast(col, x, z, a, 0, 0, .46, .44, y + .42, y + .48); kast(col, x, z, a, 0, -.21, .46, .05, y + .62, y + .92); for (const [u, v] of [[-.2, -.19], [.2, -.19], [-.2, .19], [.2, .19]]) kast(HA, x, z, a, u, v, .04, .04, y, v < 0 ? y + .66 : y + .42); K.iste(x, z, a, { h: .47, y }); };
      // cobbles laid on the ground
      { const x0 = -10, x1 = 10.5, z0 = -16, z1 = 18, nx = 10, nz = 17, p = (i, j) => { const x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / nz; return [x, maa(x, z) + .07, z]; }, u = (i, j) => [i * (x1 - x0) / nx / 3, -j * (z1 - z0) / nz / 3];
        for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) nel(PK, p(i, j + 1), p(i + 1, j + 1), p(i + 1, j), p(i, j), [u(i, j + 1), u(i + 1, j + 1), u(i + 1, j), u(i, j)]); }
      // the talking tent: four posts, a pointed white roof with a teal band, the banner
      const TX = -3.5, TZ = -12.5, ty = maa(TX, TZ);
      { for (const [u, v] of [[-3.2, -2.6], [3.2, -2.6], [-3.2, 2.6], [3.2, 2.6]]) post(TX + u, TZ + v, maa(TX + u, TZ + v) - .1, ty + 2.8);
        const h = ty + 2.8, q = [[-3.5, -2.9], [3.5, -2.9], [3.5, 2.9], [-3.5, 2.9]].map(([u, v]) => [TX + u, h, TZ + v]), tipp = [TX, ty + 4.4, TZ];
        for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; kolm(VA, b, a, tipp); kolm(0xd8d4cc, a, b, tipp); nel(KO, [b[0], h - .3, b[2]], [a[0], h - .3, a[2]], a, b); nel(KO, [a[0], h - .3, a[2]], [b[0], h - .3, b[2]], b, a); } }
      silt(TX, ty + 2.15, TZ - 2.4, 0, 4.6, .86, uvr(0, 0, 512, 96));
      // half a ring of chairs before the moderator
      [-1.4, -.85, .85, 1.4].forEach((t, i) => { const x = TX + Math.sin(t) * 2.5, z = TZ - 1 + Math.cos(t) * 2.5; tool(x, z, Math.atan2(TX - x, TZ - 1 - z), i % 2 ? 0x2a6a58 : PN); });
      const mod = K.inimene({ x: TX, z: TZ - 1.4, y: maa(TX, TZ - 1.4), a: 0, nimi: 'moderaator Kadri', jutt: ['kõigil on arvamus, istu', 'ükshaaval, palun', 'see pole loeng, see on arutelu', 'aeg on läbi. alustame otsast', 'teemad on tahvli peal'], look: { top: 0x1f6a78, hair: 0xc08a3a, age: 34, female: 1 } });
      K.inimene({ x: TX + 1.88, z: TZ + .65, y: maa(TX + 1.88, TZ + .65) + .05, a: -2.29, pose: 'istub', nimi: 'arvaja Priidik', jutt: ['mul on küsimus. tegelikult kommentaar', 'ma olen siin hommikust saati', 'nõus, aga ei ole nõus', 'eelmine aasta rääkisime sama'], look: { top: 0x6a5a8a, hair: 0x8a8a84, age: 63, glasses: 1 } });
      // the board of the day
      { const x = 5, z = -12, y = maa(x, z); post(x - .9, z, y - .1, y + 2.4, PU); post(x + .9, z, y - .1, y + 2.4, PU); silt(x, y + .45, z, 0, 1.7, 2.1, uvr(0, 176, 256, 336)); K.takista(x - .9, y, z - .1, x + .9, y + 2.4, z + .1);
        K.tegu({ id: 'tahvel', x, z: z + 1.4, y, r: 1.3, label: 'Loe teemasid', fn: () => { const g = G(), n = o.tahvel = (o.tahvel || 0) + 1; g.say(g.P, TEEMAD[(n - 1) % TEEMAD.length].nimi, 2.8); if (n == 1) g.add(20, 'lugesid kava läbi'); } }); }
      // the debate: a topic, a side, three rounds
      const vaidlus = vastane => { const g = G(); g.vali?.('Mille üle vaidled v', TEEMAD.map(q => ({ label: q.nimi, fn: () => g.vali?.(q.nimi, [['poolt', 'Olen poolt'], ['vastu', 'Olen vastu']].map(([pool, label]) => ({ label, fn: () => voor(q, pool, vastane, 0) }))) }))); };
      const voor = (q, pool, vastane, n) => { const g = G(), teine = pool == 'poolt' ? 'vastu' : 'poolt'; g.say(g.P, q[pool][n % 2], 2.4); g.cheer && n == 2 && g.cheer(g.P);
        g.hiljem?.(2.5, () => { g.say(vastane, n < 2 ? q[teine][n] : K.pick(['hea küll, sul on õigus. ei ole', 'ma lähen kohvi järele', 'jääme eri arvamusele']), 2.6);
          if (n == 2) { o.vaidlus = (o.vaidlus || 0) + 1; g.toast('VAIDLUS LÄBI', 'huge'); if (o.vaidlus == 1) g.add(150, 'vaidlesid ja keegi ei muutnud meelt'); return; }
          g.hiljem?.(2.2, () => g.vali?.(q.nimi, [{ label: 'Vaidle vastu', fn: () => voor(q, pool, vastane, n + 1) }, { label: 'Löö käega lauale', fn: () => { g.say(g.P, 'PUNKT', 1.6); g.varu?.helid?.mangi('kolks', g.P.p.x, g.P.p.z, .8); voor(q, pool, vastane, 2); } }])); }); };
      K.tegu({ id: 'sona', x: TX + .9, z: TZ - .6, y: ty, r: 1.4, label: 'Võta sõna', fn: () => vaidlus(mod) });
      // the café: a cart, three round tables under parasols
      { const x = 8.2, z = 8, y = maa(x, z); kast(PU, x, z, 0, 0, 0, 1, 2.4, y - .2, y + 1.05); kast(VA, x, z, 0, 0, 0, 1.15, 2.55, y + 1.05, y + 1.12); K.takista(x - .55, y - .2, z - 1.25, x + .55, y + 1.12, z + 1.25);
        for (const v of [-1.15, 1.15]) post(x, z + v, y + 1, y + 2.6, TU, .04); kast(PN, x, z, 0, 0, 0, 1.3, 2.8, y + 2.6, y + 2.75); silt(x - .7, y + 2.15, z, -PI / 2, 2.6, .4, uvr(0, 96, 512, 80));
        for (let i = 0; i < 4; i++) kast(VA, x, z, 0, -.2, -.8 + i * .3, .14, .14, y + 1.12, y + 1.3); kast(0x8a9096, x, z, 0, .1, .7, .4, .5, y + 1.12, y + 1.55);
        const pidaja = K.inimene({ x: 9.3, z: 8, y: maa(9.3, 8), a: -PI / 2, nimi: 'kohvikupidaja Mart', jutt: ['kohv on kange, arvamused ka', 'laua taga võib vaidlema hakata', 'kringel on värske, uudised mitte', 'tooli eest raha ei võta'], look: { top: 0xf0ead8, hair: 0x2a1a10, age: 41 } });
        K.tegu({ id: 'kohv', x: 7, z: 7.2, y, r: 1.2, label: 'Joo kohvi (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(pidaja, 'ilma rahata saad vett, mujalt', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['nüüd jaksan vaielda', 'must nagu mu arvamus', 'kuum, KUUM']), 2.2); if (!o.kohv) { o.kohv = 1; g.add(30, 'jõid väljakul kohvi'); } } });
        K.tegu({ id: 'kringel', x: 7, z: 8.8, y, r: 1.2, label: 'Söö kringlit (3 €)', fn: () => { const g = G(); if (!g.maksa?.(3)) return g.say(pidaja, 'kringel ootab raha', 2.4); g.fx?.('gulp'); g.say(g.P, 'rosinad on omaette arvamusel', 2.4); if (!o.kringel) { o.kringel = 1; g.add(40, 'sõid Paide kringlit'); } } }); }
      const VASTASED = [['pensionär Helgi', ['noormees, ma olen seda näinud', 'istu, ma selgitan'], { top: 0x8a3a5a, hair: 0xe8e8e8, age: 74, female: 1, glasses: 1 }], ['üliõpilane Karl', ['minu arust on see konstrukt', 'allikas palun'], { top: 0x3a6a3a, hair: 0x6a3a1a, age: 22 }]];
      [[2, 7], [3.4, 12.6], [-1.8, 11.8]].forEach(([x, z], i) => {
        const y = maa(x, z); post(x, z, y, y + 2.3, HA, .03); kast(VA, x, z, 0, 0, 0, .8, .8, y + .7, y + .75); kast(HA, x, z, 0, 0, 0, .4, .4, y, y + .05); K.takista(x - .4, y, z - .4, x + .4, y + .75, z + .4);
        const c = i == 1 ? KU : KO, tipp = [x, y + 2.55, z]; for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2, b = (k + 1) / 8 * PI * 2, A = [x + Math.sin(a) * 1.2, y + 2.15, z + Math.cos(a) * 1.2], Bb = [x + Math.sin(b) * 1.2, y + 2.15, z + Math.cos(b) * 1.2]; kolm(k % 2 ? c : VA, A, Bb, tipp); kolm(k % 2 ? c : VA, Bb, A, tipp); }
        kast(VA, x, z, 0, .15, .1, .11, .11, y + .75, y + .88);
        tool(x - .85, z, PI / 2, PU); tool(x + .85, z, -PI / 2, PU);
        const v = VASTASED[i];
        const vastane = v ? K.inimene({ x: x + .85, z, y: maa(x + .85, z) + .05, a: -PI / 2, pose: 'istub', nimi: v[0], jutt: v[1], look: v[2] }) : mod;
        K.tegu({ id: 'vaidle' + i, x: x - .85, z, y, r: 1.3, sc: 1, label: 'Vaidle', fn: () => vaidlus(v ? vastane : { p: G().P.p }) });
      });
      // a box to shout from
      { const x = -6, z = 6, y = maa(x, z); kast(0xa8804a, x, z, 0, 0, 0, 1, 1, y - .1, y + .4); K.takista(x - .5, y - .1, z - .5, x + .5, y + .4, z + .5); silt(x, y + .08, z + .53, 0, .9, .28, uvr(256, 176, 256, 80)); post(x + .9, z, y, y + 1.3, HA, .03); kast(0x222226, x + .9, z, 0, 0, 0, .14, .14, y + 1.3, y + 1.46);
        K.tegu({ id: 'kast', x, z: z + 1.3, y, r: 1.3, label: 'Karju oma arvamus', fn: () => { const g = G(), n = o.karje = (o.karje || 0) + 1; g.say(g.P, K.pick(['ÕLU PEAB OLEMA KÜLM', 'TÜHJAD PUDELID AUKU TAGASI', 'ROOSA PÜKSTEGA VÕIB KÜLL', 'OPEL ON KULTUURIPÄRAND', 'ESMASPÄEV TÜHISTADA']), 2.8); g.cheer?.(g.P); g.hiljem?.(2.8, () => g.say(mod, K.pick(['tugev seisukoht', 'ilma mikrofonita oleks ka kuulnud', 'paneme protokolli']), 2.4)); if (n == 1) g.add(100, 'avaldasid Paidele arvamust'); } }); }
      // banners and flower tubs
      for (const [x, z, c, u] of [[-8.6, -3, PN, uvr(256, 256, 256, 80)], [8.6, -3, KO, uvr(0, 0, 512, 96)], [-8.6, 15, KO, uvr(0, 0, 512, 96)], [8.6, 16, PN, uvr(256, 256, 256, 80)]]) { const y = maa(x, z); post(x, z, y - .1, y + 4.2, VA); kast(c, x, z, 0, .45, 0, .75, .04, y + 2.2, y + 4.1); silt(x + .45, y + 3.5, z, 0, .72, .22, u); }
      for (const [x, z] of [[-8.8, 1], [8.8, 2.4], [0, 16.5], [1, -15]]) { const y = maa(x, z); kast(0x5a5e66, x, z, 0, 0, 0, 1.1, 1.1, y - .1, y + .55); for (let i = 0; i < 6; i++) kast([0xd84a6a, 0xf0c030, 0xffffff][i % 3], x, z, i, .22, .1, .2, .2, y + .55, y + .8); kast(0x3a7a3a, x, z, .6, 0, 0, .7, .7, y + .55, y + .66); K.takista(x - .55, y - .1, z - .55, x + .55, y + .8, z + .55); }
      for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); }
    }, tapp: []
  });
}
