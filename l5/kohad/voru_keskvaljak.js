// Võru keskväljak: the round fountain and everything round about it (ring lamps, round planters and benches, a wind shelter, stalls on big wheels, the big "võru" ring). Frame: the fountain, +z along the church front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KV = 0xbdb8ae, VE = 0x5f9fbe, PR = 0xe4f4ff, TU = 0x3b3f42, PU = 0x9a6a3c, VA = 0xeee9dc, RO = 0x4f7a3a, KO = 0xd9a62a, PN = 0x9a3b32;
  const LILL = [0xd8485a, 0xe8c030, 0x9a5ab0, 0xf0f0e8];

  Koht({
    id: 'voru_keskvaljak', nimi: 'Võru keskväljak', x: 135844.4, z: 172213.6, a: -.714, r: 30, kaugus: 350, takso: [135814.3, 172239.1, -0.71],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      const silinder = (c, x, y, z, r0, r1, h, n = 12) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z);
      const rongas = (c, x, y, z, R, r, rx = H2, ry = 0, n = 28, kaar = PI * 2) => pane(new T.TorusGeometry(R, r, 6, n, kaar), c, x, y, z, rx, ry);
      const tegu = (id, x, z, label, fn, r = 1.3, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
      const h = Math.max(maa(0, 0), maa(3.6, 0), maa(-3.6, 0), maa(0, 3.6), maa(0, -3.6));
      silinder(KV, 0, h - .6, 0, 3.6, 3.6, .72, 28); rongas(KV, 0, h + .34, 0, 3.4, .2); rongas(KV, 0, h + .25, 0, 3.4, .14);
      silinder(VE, 0, h + .12, 0, 3.25, 3.25, .06, 28); silinder(KV, 0, h + .1, 0, .7, .55, .55); silinder(KV, 0, h + .65, 0, .3, .9, .25); silinder(VE, 0, h + .88, 0, .82, .82, .03);
      for (const R of [1.5, 2.4]) rongas(0x8fc4dc, 0, h + .185, 0, R, .025);
      K.ring(0, 0, 3.55, h - 1, h + .46);
      const prits = K.mat(PR, { emissive: 0x3a4a55 }), juga = new T.Group(), kaared = new T.Group(); K.g.add(juga, kaared); K.lahti(juga); K.lahti(kaared);
      juga.position.set(0, h + .9, 0); juga.add(new T.Mesh(new T.CylinderGeometry(.03, .09, 1.5, 7).translate(0, .75, 0), prits));
      { const P = []; for (let i = 0; i < 10; i++) { const c = new T.CatmullRomCurve3([0, .25, .5, .75, 1].map(q => new T.Vector3(0, 4 * .85 * q * (1 - q), 2.9 - q * 1.9))); P.push(...new T.TubeGeometry(c, 10, .028, 5).rotateY(i / 10 * PI * 2).toNonIndexed().attributes.position.array); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); kaared.position.y = h + .18; kaared.add(new T.Mesh(g, prits)); }
      K.tick((dt, t) => { juga.scale.y = .75 + Math.sin(t * 1.3) * .25; kaared.scale.y = .85 + Math.sin(t * 1.1) * .15; });
      for (let i = 0; i < 4; i++) { const a = PI / 4 + i * H2; K.iste(Math.sin(a) * 3.75, Math.cos(a) * 3.75, a, { h: .46, y: h }); }
      tegu('raha', 0, 4.4, 'Viska münt (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münte pole. viskan nööbi', 2.2); heli('klirin'); const n = o.raha = (o.raha || 0) + 1; g.say(g.P, ['soovisin uut opelit', 'soovisin külma õlut', 'soovisin, et Alx maksaks ise', 'soovisin oma eurot tagasi'][(n - 1) % 4], 2.6); if (n == 1) g.add(50, 'viskasid Võru purskkaevu mündi'); }, 1.4, h);
      tegu('jalad', -4.4, 0, 'Jahuta jalgu', () => { const g = G(); heli('sammud'); g.say(g.P, K.pick(['AAH. külm', 'varbad ütlevad aitäh', 'sokid jäid ujuma']), 2.4); if (!o.jalad) { o.jalad = 1; g.add(40, 'jahutasid purskkaevus jalgu'); } }, 1.4, h);
      for (let i = 0; i < 8; i++) { const a = PI / 8 + i * PI / 4, x = Math.sin(a) * 11.5, z = Math.cos(a) * 11.5, y = maa(x, z); silinder(TU, x, y, z, .11, .08, 4.4, 8); rongas(TU, x, y + 4.5, z, .85, .07); rongas(K.mat(0xfff0c0, { emissive: 0x8a7440 }), x, y + 4.38, z, .85, .035); for (let k = 0; k < 3; k++) { const b = k * PI * 2 / 3; pane(new T.BoxGeometry(.04, .04, .85), TU, x + Math.sin(b) * .42, y + 4.45, z + Math.cos(b) * .42, 0, b); } K.ring(x, z, .16, y, y + 4); }
      [[-8, -13, 1.2], [8, -13, .9], [-15, 3, 1], [15, 4, 1.3], [-7, 15, .9], [12, 17, 1.1], [-20, -18, 1.4], [20, -16, 1]].forEach(([x, z, r], i) => { const y = maa(x, z); silinder(0x6e5a48, x, y - .2, z, r * .85, r, .75, 16); silinder(0x4a3626, x, y + .5, z, r * .9, r * .9, .08, 16); for (let k = 0; k < 9; k++) { const a = k * 2.4, q = r * .75 * Math.sqrt((k + .5) / 9); pane(new T.SphereGeometry(r * .2, 6, 4), RO, x + Math.sin(a) * q, y + .68, z + Math.cos(a) * q); pane(new T.SphereGeometry(r * .08, 5, 3), LILL[(k + i) % 4], x + Math.sin(a) * q, y + .68 + r * .2, z + Math.cos(a) * q); } K.ring(x, z, r, y - 1, y + .8); });
      for (const [cx, cz, p] of [[-13, -7, .6], [13, -6, -1.9]]) { const y = maa(cx, cz); silinder(PU, cx, y, cz, .12, .09, 2.2, 7); pane(new T.SphereGeometry(1.1, 8, 6), RO, cx, y + 2.9, cz); K.ring(cx, cz, .3, y, y + 2);
        for (let k = 0; k < 9; k++) { const a = p + k * .52, x = cx + Math.sin(a) * 1.55, z = cz + Math.cos(a) * 1.55; pane(new T.BoxGeometry(.86, .08, .5), PU, x, y + .44, z, 0, a); pane(new T.BoxGeometry(.6, .4, .3), TU, x, y + .2, z, 0, a); K.kastR(x, z, a, .42, .25, y - .3, y + .45, M(TU), false); if (k % 3 == 1) K.iste(x + Math.sin(a) * .05, z + Math.cos(a) * .05, a, { h: .48, y }); } }
      { const cx = -18, cz = 15, y = maa(cx, cz); for (let k = 0; k < 9; k++) { const a = PI * .55 + k * .3, x = cx + Math.sin(a) * 2.2, z = cz + Math.cos(a) * 2.2; K.kastR(x, z, a, .34, .06, y - .3, y + 2.3, M(k % 2 ? PU : 0x86582e)); } silinder(TU, cx, y + 2.5, cz, 2.6, 2.6, .14, 24); for (const a of [.5, 2.1, 3.7, 5.3]) silinder(TU, cx + Math.sin(a) * 2.25, y, cz + Math.cos(a) * 2.25, .06, .06, 2.5, 6); pane(new T.BoxGeometry(2, .08, .5), PU, cx - .9, y + .44, cz, 0, H2); K.kastR(cx - .9, cz, H2, 1, .25, y - .3, y + .45, M(TU), false); K.iste(cx - .85, cz, H2, { h: .48, y });
        tegu('tuul', cx + .6, cz, 'Peitu tuule eest', () => { const g = G(); g.say(g.P, 'tuult pole. peidan end võlgade eest', 2.6); if (!o.tuul) { o.tuul = 1; g.add(30, 'olid ümmarguses varjualuses'); } }, 1.2, y); }
      { const x = 11, z = 9, y = maa(x, z); rongas(KO, x, y + 1.65, z, 1.6, .16, 0, .5, 36); silinder(KV, x, y - .3, z, 1, .9, .34, 16);
        for (const s of [-1, 1]) K.ring(x + s * 1.55 * Math.cos(.5), z - s * 1.55 * Math.sin(.5), .22, y, y + 2);
        const s = K.silt('VÕRU', 1.6, .42, { bg: '#d9a62a', fg: '#2a2018' }); s.position.set(x, y + 3.55, z); s.rotation.y = .5; const s2 = K.mesh(s.geometry.clone(), s.material, x, y + 3.55, z); s2.rotation.y = .5 + PI;
        tegu('rongas', x, z, 'Poseeri rõngas', () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['PILTI TEHA', 'ma olen võru võru sees', 'Kak ei mahuks siia']), 2.4); if (!o.rongas) { o.rongas = 1; g.add(60, 'mahtusid Võru rõnga sisse'); } }); }
      const lett = (cx, cz, a, sildiks, v, nimi, look, jutt, kaup) => {
        const c = Math.cos(a), s = Math.sin(a), y = maa(cx, cz), at = (u, q) => [cx + u * c + q * s, cz - u * s + q * c];
        const kast = (u, q, w, d, y0, y1, m, solid = false) => K.kastR(...at(u, q), a, w / 2, d / 2, y + y0, y + y1, M(m), solid);
        kast(0, .35, 2.6, .8, .55, 1, PU, true); kast(0, .35, 2.8, 1, 1, 1.07, VA);
        for (const u of [-1.3, 1.3]) { const [x, z] = at(u * 1.08, .1); rongas(TU, x, y + .5, z, .46, .06, 0, a + H2, 18); silinder(TU, x, y + .46, z, .07, .07, .08, 6); for (let k = 0; k < 4; k++) pane(new T.BoxGeometry(.04, .9, .04), TU, x, y + .5, z, 0, a + H2, k * PI / 4); kast(u * .92, -.55, .08, .08, 0, 2.35, TU); }
        for (let k = 0; k < 8; k++) kast(-1.22 + k * .35, -.1, .35, 1.5, 2.35 + (k % 2) * .02, 2.45 + (k % 2) * .02, k % 2 ? v : VA);
        const sl = K.silt(sildiks, 2.2, .34, { bg: '#f0e6cc', fg: '#3a2010' }), [sx, sz] = at(0, .68); sl.position.set(sx, y + 2.18, sz); sl.rotation.y = a;
        for (let k = 0; k < 6; k++) { const [x, z] = at(-1 + k * .4, .35); kaup(x, y + 1.07, z, k); }
        const [mx, mz] = at(0, -.5), m = K.inimene({ x: mx, z: mz, y: y + .02, a, nimi, pose: 'seisab', jutt, look }); K.takista(mx - .3, y, mz - .3, mx + .3, y + 1.8, mz + .3);
        return { m, at, y };
      };
      const soir = lett(-9, 8, 2.3, 'SÕIR JA KALI', PN, 'Maie', { top: 0xd8d0c0, hair: 0x8a6a4a, age: 56, female: 1 }, ['sõir on värske, kali käärib', 'võro keeli on see sõir. eesti keeli ka', 'köömned on sees. hambavahesse jääb tasuta', 'proovi enne, kui nina kirtsutad'], (x, y, z, k) => { if (k < 3) silinder(0xf0dc90, x, y, z, .15, .15, .12, 10); else silinder(0x5a3216, x, y, z, .07, .05, .26, 8); });
      const kohv = lett(8, -20, -.3, 'KOHV JA KRINGEL', RO, 'Toomas', { top: 0x4a6a3a, hair: 0x3a2a1a, age: 33 }, ['kohv on kange, nagu lõuna-eestlane', 'kringel on ümmargune, nagu siin kõik', 'pink käib ratastel, mina mitte', 'purskkaevust kohvi ei keeda'], (x, y, z, k) => { if (k < 4) rongas(0xc8903a, x, y + .05, z, .13, .045, H2, 0, 12); else silinder(VA, x, y, z, .05, .06, .13, 8); });
      [[soir, 'soir', -.7, 'Osta sõir (3 €)', 3, 'köömen läks otse hinge', 'sõid Võru sõira'], [soir, 'kali', .7, 'Joo kalja (1 €)', 1, 'pea on jälle kaine. kahju', 'jõid turukalja'], [kohv, 'kohv', -.7, 'Joo kohvi (1 €)', 1, 'silmad läksid ümmarguseks', 'jõid väljakul kohvi'], [kohv, 'kringel', .7, 'Söö kringlit (2 €)', 2, 'auk keskel oli parim osa', 'sõid Võru kringli']].forEach(([L, id, u, label, hind, utle, tegi]) => { const [x, z] = L.at(u, 1.5); tegu(id, x, z, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(L.m, 'enne raha, siis ümmargune asi', 2.4); g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(40, tegi); } }, .9, L.y); });
      { const x = -3, z = -17, y = maa(x, z), v = new T.Group(); K.g.add(v); K.lahti(v); const B = new Map(), lisa = (geo, c, px, py, pz, rz = 0, ry = 0) => { const q = geo.toNonIndexed(); q.rotateZ(rz); q.rotateY(ry); q.translate(px, py, pz); (B.get(c) || B.set(c, []).get(c)).push(...q.attributes.position.array); };
        lisa(new T.BoxGeometry(2.4, .3, 1.1), PU, 0, .65, 0); for (let k = 0; k < 7; k++) lisa(new T.SphereGeometry(.28, 7, 5), k % 2 ? RO : 0x6a9a44, -.9 + k * .3, .98, (k % 3 - 1) * .18);
        for (const q of [-1.3, 1.3]) { lisa(new T.TorusGeometry(.48, .07, 6, 20), TU, q, .55, 0, 0, H2); lisa(new T.BoxGeometry(.04, .95, .04), TU, q, .55, 0); lisa(new T.BoxGeometry(.04, .04, .95), TU, q, .55, 0); }
        for (const [c, P] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); v.add(new T.Mesh(g, M(c))); }
        v.position.set(x, y, z); const kol = K.takista(-4.5, y - .5, -17.6, -1.5, y + 1.2, -16.4); let siht = 0, nihe = 0; K.tick(dt => { nihe += (siht - nihe) * Math.min(1, dt * 2); v.position.x = x + nihe; });
        tegu('lykka', -3, -15.6, 'Lükka lillekäru', () => { const g = G(), n = o.lykka = (o.lykka || 0) + 1; siht = n % 2 ? .45 : -.45; heli('sammud'); g.say(g.P, ['ta liigub. ma olen tugev', 'tagasi ka. linn märkab', 'rattad kriuksuvad. õli on kallim kui õlu'][(n - 1) % 3], 2.6); if (n == 1) g.add(50, 'lükkasid linnamööblit'); }); }
      const vend = K.inimene({ x: 5, z: 4.8, y: maa(5, 4.8), a: -2.3, nimi: 'linnamees Raivo', pose: 'seisab', jutt: ['turg oli siin enne. siis muru. nüüd ringid', 'kõik on ümmargune, sest Võru', 'mööbel käib ratastel. õhtul on mujal', 'purskkaevu ei joo. proovisin', 'kirik on seal, kus ta alati oli'], look: { top: 0x6a4a32, hair: 0x9a9a9a, age: 71 } });
      tegu('ringid', 6.2, 5.8, 'Loe ringe üle', () => { const g = G(); g.say(g.P, 'kuuskümmend seitse. siis läks sassi', 2.4); g.hiljem?.(2.5, () => g.say(vend, 'mul tuli kuuskümmend kaheksa', 2.4)); if (!o.ringid) { o.ringid = 1; g.add(40, 'lugesid väljaku ringe'); } });
    }, tapp: []
  });
}
