// Mäo mõisa peahoone: a long two-storey classicist house with rounded ends near the highway, restoration stopped long ago: faded plaster with brick showing, boarded windows, scaffolding, a pallet of bricks, a watchman with a thermos. Outside only. Frame: the middle of the front, +z out to the yard road (north).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'mao_mois', nimi: 'Mäo mõis', x: 50897.5, z: 56545.1, a: 2.92, r: 45, kaugus: 450, etak: [263431], takso: [50900, 56530, -1.79],
    valis(K) {
      const G = () => K.G, o = K.o, SE = 0xc9b98c, KV = 0xd9d3c2, TEL = 0x9a5a44, PU = 0x6a5440, KT = 0x5a5450;
      const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = new Map(), kolm = (m, a, b, c) => { let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); }, nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
      const sein = (m, x0, z0, x1, z1, y0, y1) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
      const box = (m, x0, y0, z0, x1, y1, z1, solid = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(m), solid);
      // a patch or a window on a wall from (x0, z0) to (x1, z1), at the share t of it
      const lapp = (m, s, t, y, w, h, d) => { const [x0, z0, x1, z1] = s, L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz, nz = tx, cx = x0 + (x1 - x0) * t + nx * d, cz = z0 + (z1 - z0) * t + nz * d; sein(m, cx - tx * w / 2, cz - tz * w / 2, cx + tx * w / 2, cz + tz * w / 2, y, y + h); };
      const aken = (s, t, y, lauad) => { lapp(KV, s, t, y - .15, 1.6, 2.5, .03); lapp(0x26303a, s, t, y, 1.3, 2.2, .05); lapp(KV, s, t, y, .08, 2.2, .07); lapp(KV, s, t, y + 1.4, 1.3, .08, .07); if (lauad) for (let i = 0; i < 4; i++) lapp(i % 2 ? PU : 0x7a6248, s, t, y + .1 + i * .54, 1.42, .44, .09); };
      // the outline: a long box with half-round ends
      const ring = [[-26.3, 0], [26.3, 0]]; for (let i = 1; i < 8; i++) { const q = i / 8 * PI; ring.push([26.3 + Math.sin(q) * 4.8, -7.8 + Math.cos(q) * 6]); } ring.push([26.3, -15.6], [-26.3, -15.6]); for (let i = 1; i < 8; i++) { const q = i / 8 * PI; ring.push([-26.3 - Math.sin(q) * 4.8, -7.8 - Math.cos(q) * 6]); }
      ring.forEach(([x0, z0], i) => {
        const [x1, z1] = ring[(i + 1) % ring.length], s = [x0, z0, x1, z1], L = Math.hypot(x1 - x0, z1 - z0);
        sein(SE, x0, z0, x1, z1, -2, 9.4); lapp(KV, s, .5, 4.5, L, .3, .1); lapp(KV, s, .5, 9, L, .5, .12); lapp(0x8a8478, s, .5, -2, L, 2.6, .08);
        if (L > 30) for (let k = 0; k < 15; k++) { const t = (k + .5) / 15; if (z0 == 0 && Math.abs(k - 7) < 1) { aken(s, t, 5.6, 0); continue; } aken(s, t, 1.3, (k * 7) % 5 < 3); aken(s, t, 5.6, (k * 3) % 7 < 2); }
        else if (i % 2 == 0) { aken(s, .5, 1.3, 1); aken(s, .5, 5.6, 0); }
        // roof, pulled in towards the middle
        const m = (x, z) => [Math.max(-20, Math.min(20, x)), 14, -7.8], p = (x, z) => [x * 1.012, 9.4, -7.8 + (z + 7.8) * 1.05];
        nel(KT, p(x0, z0), p(x1, z1), m(x1, z1), m(x0, z0));
      });
      // bare brick where the plaster has fallen
      for (const [t, y, w, h] of [[.08, 2.8, 2.2, 1.6], [.29, 7.9, 1.4, 1], [.61, .6, 2.8, .8], [.86, 3.3, 1.8, 2], [.93, 8, 2.4, .9]]) lapp(TEL, [-26.3, 0, 26.3, 0], t, y, w, h, .025);
      // the porch: four posts and a pediment, the plywood door
      for (const x of [-3.4, -1.5, 1.5, 3.4]) { const q = K.mesh(new T.CylinderGeometry(.28, .34, 8.6, 8), K.mat(KV), x, 4.3, 1.5); K.ring(x, 1.5, .36, -1, 8); }
      box(KV, -3.9, 8.6, 0, 3.9, 9.3, 1.9); sein(SE, -3.9, 1.9, 3.9, 1.9, 9.3, 9.4); kolm(SE, [-3.9, 9.3, 1.8], [3.9, 9.3, 1.8], [0, 11.4, 1.8]); nel(KT, [4.1, 9.25, 2], [4.1, 9.25, 0], [0, 11.55, 0], [0, 11.55, 2]); nel(KT, [-4.1, 9.25, 0], [-4.1, 9.25, 2], [0, 11.55, 2], [0, 11.55, 0]);
      sein(KV, -1.25, .09, 1.25, .09, 0, 3.4); sein(PU, -1, .12, 1, .12, 0, 3.15); for (const y of [.6, 1.7, 2.8]) sein(0x4a3a2a, -1, .14, 1, .14, y, y + .12);
      // the scaffolding by the west end and the builders' left things
      for (const x of [13, 17, 21]) for (const z of [.5, 1.9]) { box(0x8a9096, x, maa(x, z) - .3, z, x + .08, 8.4, z + .08); K.ring(x + .04, z + .04, .12, -1, 4); }
      for (const y of [2.6, 5.4, 8]) { box(0x9a7a50, 13, y, .5, 21.1, y + .08, 2); box(0x8a9096, 13, y + 1, 1.92, 21.1, y + 1.06, 1.98); }
      { const x = 9, z = 5, h = maa(x, z); box(PU, x - .8, h, z - .6, x + .8, h + .15, z + .6); for (let i = 0; i < 3; i++) box(i % 2 ? TEL : 0x8a4a38, x - .7, h + .15 + i * .18, z - .5, x + .7 - i * .2, h + .31 + i * .18, z + .5); K.takista(x - .8, h - .5, z - .6, x + .8, h + .8, z + .6); }
      for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); }
      K.takista(-26.3, -3, -15.6, 26.3, 9, 0); K.takista(-30.2, -3, -12.5, -26.3, 9, -3.1); K.takista(26.3, -3, -12.5, 30.2, 9, -3.1);
      // the board in the yard
      const PILT = K.tex(512, 128, g => { g.fillStyle = '#e8e2d0'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#7a3a20'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 120); g.fillStyle = '#3a2a1c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 46px Georgia,serif'; g.fillText('MÄO MÕIS', 256, 44); g.font = '30px sans-serif'; g.fillText('remont käib. vist.', 256, 94); });
      { const h = maa(-8, 6); for (const x of [-9, -7]) box(PU, x - .05, h - .3, 5.9, x + .05, h + 1.9, 6); K.mesh(new T.PlaneGeometry(2.4, .6), PILT, -8, h + 1.6, 6.02); K.takista(-9.1, h - .5, 5.9, -6.9, h + 1.9, 6.05); }
      // a bench and the watchman
      const j = maa(6, 7); box(PU, 4.8, j + .4, 6.75, 7.2, j + .48, 7.2); for (const x of [4.9, 7]) box(0x3a3a3c, x, j - .2, 6.8, x + .1, j + .4, 7.15); K.takista(4.8, j - .3, 6.75, 7.2, j + .45, 7.2); K.iste(6, 6.95, PI, { h: .48, y: j });
      const mees = K.inimene({ x: 3.2, z: 6.2, y: maa(3.2, 6.2), a: -.3, nimi: 'valvur Arvo', pose: 'seisab', jutt: ['remont seisab juba ammu', 'termos on minu kütus', 'sisse ei lähe, lagi mõtleb', 'kaunistused on enamik läinud', 'maantee möirgab öö läbi'], look: { top: 0xc87828, hair: 0x8a8a8a, age: 63 } });
      const teo = (id, x, z, label, fn, p, tegi) => K.tegu({ id, x, z, y: maa(x, z), r: 1.5, label, fn: () => { const n = o[id] = (o[id] || 0) + 1; fn(n, G()); if (n == 1) G().add(p, tegi); } });
      teo('uks', 0, 3, 'Koputa uksele', (n, g) => { g.varu?.helid?.mangi('sammud', g.P?.p?.x, g.P?.p?.z, .9); g.say(g.P, ['KOPP KOPP', 'keegi ei ava', 'vineer vastu ei koputa'][(n - 1) % 3], 2.4); }, 20, 'koputasid mõisa uksele');
      teo('aken', -14, 1.6, 'Piilu aknast', (n, g) => g.say(g.P, ['pime ja tolm', 'seal on vana ahi', 'tuvi vaatab vastu', 'kelle saabas see on'][(n - 1) % 4], 2.6), 40, 'piilusid mõisa sisse');
      teo('tellis', 9, 6.6, 'Loe telliseid', (n, g) => g.say(n > 1 ? mees : g.P, ['kolmkümmend seitse', 'ära näpi, need on loetud'][Math.min(1, n - 1)], 2.4), 30, 'lugesid tellised üle');
      teo('tee', 3.2, 7.4, 'Küsi teed', (n, g) => g.say(mees, ['joo ise oma teed', 'no võta, aga lahja on', 'termos sai tühjaks'][Math.min(2, n - 1)], 2.4), 20, 'ajasid valvuriga juttu');
    }, tapp: []
  });
}
