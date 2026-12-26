// Põlva keskväljak: the small new square by Kesk street: paving, the fountain, flags, the big name, benches, an ice cream kiosk, a slide and a man with an accordion. Frame: the middle of the square, +z south.
{
  const T = THREE, PI = Math.PI;
  let MA;
  const pildid = K => MA ||= K.tex(512, 256, g => {
    g.fillStyle = '#2c6e5a'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#f4f0e0'; g.font = 'bold 100px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PÕLVA', 256, 70, 480);
    g.fillStyle = '#f0c8d0'; g.fillRect(0, 128, 512, 64); g.fillStyle = '#7a2a48'; g.font = 'bold 44px Georgia,serif'; g.fillText('JÄÄTIS KAJA', 256, 161, 490);
    g.fillStyle = '#f0e6cc'; g.fillRect(0, 192, 512, 64); g.fillStyle = '#3a2010'; g.font = '26px Georgia,serif'; g.fillText('järv sinnapoole, kirik ka. ära eksi', 256, 225, 490);
  });
  Koht({
    id: 'polva_keskvaljak', nimi: 'Põlva keskväljak', x: 138529.5, z: 149164.2, a: 0, r: 26, kaugus: 250, etak: [], takso: [138496.5, 149138.9, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const nael = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      const lame = (c, x0, z0, x1, z1, dy, n = 6) => { const g = new T.PlaneGeometry(x1 - x0, z1 - z0, n, n).rotateX(-PI / 2), p = g.attributes.position, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; for (let i = 0; i < p.count; i++) p.setY(i, maa(cx + p.getX(i), cz + p.getZ(i)) + dy); g.computeVertexNormals(); K.mesh(g, M(c), cx, 0, cz); };
      const silt = (u0, u1, v0, v1, w, h, x, y, z, ry) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, u0 + (u1 - u0) * uv.getX(k), v0 + (v1 - v0) * uv.getY(k)); nael(q, pildid(K), x, y, z, 0, ry); };
      const tegu = (id, x, z, label, fn, r = 1.4, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      lame(0xb9b2a4, -17, -13, 17, 14, .06, 14); lame(0x8f887c, -2, -13, 2, 14, .075); lame(0x8f887c, -17, -1.6, 17, 1.6, .08);
      for (let i = 0; i < 16; i++) { const x = -15 + i * 2; lame(0xa39c8e, x, 9, x + .9, 10.5, .085, 1); }
      const h = maa(0, 0);
      nael(new T.CylinderGeometry(2.7, 2.85, .42, 20, 1, true), 0xd8d2c4, 0, h + .2, 0); nael(new T.TorusGeometry(2.7, .14, 5, 24), 0xc4beb0, 0, h + .42, 0, PI / 2); nael(new T.CircleGeometry(2.65, 20), 0x4a86a8, 0, h + .28, 0, -PI / 2);
      nael(new T.CylinderGeometry(.22, .3, 1.3, 10), 0xc4beb0, 0, h + .75, 0); nael(new T.CylinderGeometry(.75, .25, .3, 14), 0xd8d2c4, 0, h + 1.5, 0); nael(new T.CircleGeometry(.68, 14), 0x6aa8c8, 0, h + 1.66, 0, -PI / 2);
      K.ring(0, 0, 2.8, h, h + .45); K.ring(0, 0, .35, h, h + 2);
      const vesi = K.mat(0xd4ecf8, { transparent: true, opacity: .7 }), joad = [];
      for (let i = 0; i < 7; i++) { const a = i / 6 * PI * 2, c = i == 6, m = new T.Mesh(new T.CylinderGeometry(.03, .06, 1, 5), vesi); m.position.set(c ? 0 : Math.sin(a) * 1.7, h + (c ? 1.7 : .3), c ? 0 : Math.cos(a) * 1.7); K.g.add(m); K.lahti(m); joad.push([m, c ? 1.7 : .3, c ? 1.1 : .8, i]); }
      let joa = 1; K.tick((dt, t) => { for (const [m, y, H, i] of joad) { const s = H * joa * (.75 + .25 * Math.sin(t * 1.6 + i * 1.1)); m.scale.y = s; m.position.y = y + s / 2; } joa += (1 - joa) * Math.min(1, dt * .4); });
      tegu('soov', 0, 3.6, 'Viska münt purskkaevu', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münti pole, soovi niisama', 2.2); joa = 2.4; g.fx?.('gulp'); g.say(g.P, K.pick(['soovin, et opel käiks', 'soovin õlut', 'soovin, et ema ei helistaks', 'soovin kaht eurot tagasi']), 2.6); if (!o.soov) { o.soov = 1; g.add(60, 'soovisid Põlva purskkaevu ääres'); } }, 1.3);
      tegu('jook', -3.6, 0, 'Joo purskkaevust', () => { const g = G(), n = o.jook = (o.jook || 0) + 1; g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.say(g.P, ['külm ja kahtlane', 'see on vist mündivesi', 'pea läks selgeks'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'jõid purskkaevust'); }, 1.3);
      for (const x of [-12, -8]) K.box(x - .08, maa(x, -11), -11.1, x + .08, maa(x, -11) + .7, -10.94, M(0x40403c), true);
      silt(0, 1, .5, 1, 5.4, 1.35, -10, maa(-10, -11) + 1.35, -11, 0); K.box(-12.75, maa(-10, -11) + .65, -11.09, -7.25, maa(-10, -11) + 2.05, -11.02, M(0x1e4e40), true);
      silt(0, 1, 0, .25, 3, .4, 5.5, maa(5.5, -11) + 2.2, -10.95, 0); K.box(5.4, maa(5.5, -11), -11.1, 5.6, maa(5.5, -11) + 2.4, -11, M(0x6a5038), true);
      tegu('suund', 5.5, -10, 'Loe silti', () => { const g = G(); g.say(g.P, K.pick(['järv sinnapoole. kirik ka', 'Intsikurmu on metsas, muidugi', 'Tartu on 50 kilti. ei lähe']), 2.4); });
      for (const [i, x] of [9, 11.5, 14].entries()) { const y = maa(x, -10); K.cyl && nael(new T.CylinderGeometry(.05, .07, 7, 6), 0xd8d8dc, x, y + 3.5, -10); K.ring(x, -10, .12, y, y + 7); const read = [[0x2a5aa8, 0x1c1c20, 0xf4f4f4], [0x2c6e5a, 0xf4f0e0, 0x2c6e5a], [0xc8a02a, 0xc8a02a, 0x8a2a2a]][i]; read.forEach((c, k) => K.box(x + .07, y + 6.7 - k * .3, -10.02, x + 1.5, y + 7 - k * .3, -9.98, M(c), false)); }
      for (const [x, z, a] of [[-6, -4.5, 0], [6, -4.5, 0], [-6, 5.5, PI], [6, 5.5, PI], [-13, 3, PI / 2], [13, 3, -PI / 2]]) { const y = maa(x, z); K.asi('rongipink', x, z, a, { y, w: 2.2 }); K.iste(x, z, a, { h: .45, y }); }
      for (const [x, z] of [[-9, -7], [9, -7], [-9, 8], [9, 8]]) { const y = maa(x, z); nael(new T.CylinderGeometry(.06, .08, 3.6, 6), 0x3a3e42, x, y + 1.8, z); nael(new T.SphereGeometry(.22, 8, 6), K.mat(0xfff0c0, { emissive: 0x8a7a40 }), x, y + 3.7, z); K.ring(x, z, .15, y, y + 3.6); }
      for (const [x, z] of [[-15, -6], [-15, 9], [15, -6], [15, 9]]) { const y = maa(x, z); K.box(x - .7, y, z - .7, x + .7, y + .55, z + .7, M(0x7a6a58)); nael(new T.CylinderGeometry(.12, .16, 1.6, 6), 0x5a4030, x, y + 1.3, z); nael(new T.SphereGeometry(.95, 8, 6), 0x5c7a42, x, y + 2.6, z); }
      { const x = 12, z = -3.5, y = maa(x, z); K.box(x - 1.4, y, z - 1.2, x + 1.4, y + .95, z - .4 + 1.4, M(0xf0c8d0)); K.box(x - 1.4, y + .95, z - 1.2, x + 1.4, y + 2.3, z - 1.1, M(0xf0ead8)); for (const q of [-1.35, 1.35]) K.box(x + q - .05, y + .95, z + .3, x + q + .05, y + 2.3, z + .4, M(0x7a2a48), false); K.box(x - 1.7, y + 2.3, z - 1.4, x + 1.7, y + 2.5, z + .9, M(0x7a2a48), false); silt(0, 1, .25, .5, 2.8, .35, x, y + 2.75, z + .9, 0);
        for (const [i, c] of [0xf8f0d8, 0xe890a0, 0x8a5a30, 0x98c870].entries()) nael(new T.SphereGeometry(.13, 8, 6), c, x - .75 + i * .5, y + 1.07, z + .1); }
      const myyja = K.inimene({ x: 12, z: -3.9, y: maa(12, -3.9), a: 0, nimi: 'Piia', pose: 'seisab', jutt: ['jäätis on külm, ilm ka', 'kohupiimajäätis on kohalik uhkus', 'üks pall, kaks palli, pall on pall', 'purskkaevu ei roni. palun'], look: { top: 0xe890a0, hair: 0xd8b060, age: 24, female: 1 } });
      tegu('jaatis', 12, -1.7, 'Osta jäätis (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(myyja, 'raha enne, jäätis pärast', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['AJU KÜLMUTAS', 'maitseb nagu lapsepõlv', 'kukkus peaaegu maha']), 2.4); if (!o.jaatis) { o.jaatis = 1; g.add(50, 'sõid Põlva jäätist'); } });
      { const x = -11, z = -4, y = maa(x, z); K.box(x - .3, y, z - .25, x + .3, y + .46, z + .25, M(0x6a5038)); const mees = K.inimene({ x, z, y, a: .7, nimi: 'onu Harri', pose: 'istub', jutt: ['lõõts on vanem kui mina', 'mängin kõike, mida oskan. kaks lugu', 'müts on maas, ära astu peale', 'Põlvas on pillimehel raske, kõik laulavad valesti'], look: { top: 0x3a3a34, hair: 0xd0d0d0, age: 70 } });
        K.box(x + .05, y + .65, z + .2, x + .55, y + 1.1, z + .5, M(0xa82a2a), false); for (let i = 0; i < 4; i++) K.box(x + .12 + i * .1, y + .66, z + .5, x + .16 + i * .1, y + 1.09, z + .53, M(0x1c1c20), false);
        tegu('lugu', x + .9, z + 1.2, 'Telli lugu (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(mees, 'tasuta mängin ainult vihmale', 2.4); g.fx?.('choir'); g.say(mees, K.pick(['Põlvamaa polka, tulin ja läksin', 'see on valss. vist', 'sama lugu, teine tempo']), 2.6); if (!o.lugu) { o.lugu = 1; g.add(60, 'tellisid lõõtsaloo'); } }, 1.4, y);
        tegu('tants', -8.5, -1.5, 'Tantsi väljakul', () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['KEERUTA', 'keegi ei vaata. vist', 'puusad ei allu']), 2.2); if (!o.tants) { o.tants = 1; g.add(60, 'tantsisid keset linna'); } }, 1.6); }
      { const x = -10, z = 9.5, y = maa(x, z), P = M(0xd8503a);
        lame(0xd8c080, x - 3.6, z - 1.8, x + 1.4, z + 2.4, .09, 3);
        K.box(x - 1.6, y + 1.3, z - .6, x - .4, y + 1.4, z + .6, M(0x8a6038), false); for (const q of [-1.55, -.45]) for (const r of [-.55, .55]) K.box(x + q - .05, y, z + r - .05, x + q + .05, y + 2.1, z + r + .05, M(0x3a6a9a), true);
        nael(new T.BoxGeometry(2.3, .08, .8), P, x + .6, y + .76, z, 0, 0, -.55); for (const r of [-.42, .42]) nael(new T.BoxGeometry(2.3, .22, .05), P, x + .6, y + .88, z + r, 0, 0, -.55);
        for (let i = 0; i < 4; i++) K.box(x - 2.3 + i * .16, y + .25 + i * .3, z - .4, x - 2.2 + i * .16, y + .3 + i * .3, z + .4, M(0x8a6038), false);
        tegu('liug', x - 2.9, z, 'Lase liugu', () => { const g = G(), c = g.koht?.(K, x - .9, z, PI / 2, y), d = g.koht?.(K, x + 1.9, z, PI / 2, y); if (!c || !d || g.P.sc) return; let t0 = null; const q = g.P.sc = { x: c.x, y: c.y + 1.35, z: c.z, face: c.face, cam: [c.face + PI - .9, .25, 5], out: [d.x, d.y, d.z, d.face], pose: (m, t) => { t0 ??= t; const k = Math.min(1, (t - t0) / 1.3); q.x = c.x + (d.x - c.x) * k; q.y = c.y + 1.35 - 1.15 * k; q.z = c.z + (d.z - c.z) * k; g.sitLow?.(m, t); } }; g.say(g.P, 'IIIHUU', 1.8); g.hiljem?.(1.9, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(d.x, d.y + .05, d.z); g.say(g.P, K.pick(['püksid said liiva täis', 'veel. ei. jah']), 2.2); if (!o.liug) { o.liug = 1; g.add(70, 'lasid lasteliumäest liugu'); } } }); }, 1.2);
        tegu('liiv', x - 1, z + 2.6, 'Ehita liivaloss', () => { const g = G(), n = o.loss = Math.min(4, (o.loss || 0) + 1); torn(n); g.say(g.P, ['vallikraav enne', 'torn number kaks', 'Kerb tahab tornilippu', 'loss valmis. kedagi ei lasta sisse'][n - 1], 2.4); if (n == 4) g.add(90, 'ehitasid väljakule lossi'); }, 1.3);
        const tornid = [], torn = n => tornid.forEach((m, i) => m.visible = i < n); for (const [a, b] of [[0, 0], [.7, .2], [.3, .7], [-.4, .4]]) { const m = new T.Mesh(new T.ConeGeometry(.28, .55 + (a ? 0 : .3), 8), M(0xc8a860)); m.position.set(x - 1.2 + a, y + .35, z + 1.4 + b); K.g.add(m); K.lahti(m); tornid.push(m); } torn(o.loss || 0); }
    }, tapp: []
  });
}
