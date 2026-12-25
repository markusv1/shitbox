// The old Raadi cemetery in Tartu: the iron gate on Kalmistu street, gravel walks under old trees, crosses and stones without names, candles and a small burial chapel. Frame: the gate, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 117294, Z0 = 112218;
  const KIVI = 0x8d8a84, KIVI2 = 0x6f6d69, SAMMAL = 0x66735a, RAUD = 0x23262a, KRUUS = 0x8c806a, KOLL = 0xd6bd7a, VALGE = 0xe8e2d0, PU = 0x5a4332;
  const kyynal = (K, B, x, y, z) => { B(x - .07, y, z - .07, x + .07, y + .13, z + .07, 0xa8382c); const l = K.mesh(new T.SphereGeometry(.035, 5, 4).scale(1, 1.7, 1), K.mat(0xffc860, { emissive: 0xffa830 }), x, y + .19, z); K.lahti(l); l.visible = false; return l; };
  Koht({
    id: 'tartu_kalmistu', nimi: 'Raadi kalmistu', x: X0, z: Z0, a: -.64, r: 55, kaugus: 250, jata: true, takso: [117283, 112231.6, 1.06], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G.W, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y;
      const rada = (ax, az, bx, bz, w = 1.6) => { const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 1.5), a = Math.atan2(bx - ax, bz - az); for (let i = 0; i < n; i++) { const x = ax + (bx - ax) * (i + .5) / n, z = az + (bz - az) * (i + .5) / n, q = K.mesh(new T.BoxGeometry(w, .12, L / n + .05), c(KRUUS), x, maa(x, z) - .02, z); q.rotation.set(-Math.atan2(maa(x + (bx - ax) / L, z + (bz - az) / L) - maa(x - (bx - ax) / L, z - (bz - az) / L), 2), a, 0, 'YXZ'); } };
      rada(1, 13, 1, -34); rada(1, -16, 22, -16); rada(1, -30, 14, -30, 1.4); rada(14, -30, 14, -33.4, 1.4);
      for (const s of [-1, 1]) { const x = 1 + s * 2, y = maa(x, 0); B(x - .45, y - .5, -.45, x + .45, y + 2.6, .45, VALGE, true); B(x - .55, y + 2.6, -.55, x + .55, y + 2.8, .55, KIVI2); K.mesh(new T.ConeGeometry(.55, .5, 4).rotateY(PI / 4), c(KIVI2), x, y + 3.05, 0); B(x - .04, y + 3.2, -.04, x + .04, y + 3.75, .04, RAUD); B(x - .18, y + 3.5, -.03, x + .18, y + 3.57, .03, RAUD);
        const va = s * 2.1, hx = 1 + s * 1.5; for (let i = 0; i < 9; i++) { const u = i * .17, px = hx + Math.cos(va) * u * s * 0 + s * .02, pz = -.45 - u, py = maa(px, pz); B(px - .02, py + .1, pz - .02, px + .02, py + 1.7 + (i % 2) * .15, pz + .02, RAUD); } B(hx + s * .0 - .03, y + .3, -1.85, hx + .03, y + .37, -.45, RAUD); B(hx - .03, y + 1.4, -1.85, hx + .03, y + 1.47, -.45, RAUD); K.takista(hx - .05, y, -1.85, hx + .05, y + 1.8, -.45); }
      const aed = (x0, x1) => { for (let x = x0; x < x1; x += 3) { const b = Math.min(x + 3, x1), m = (x + b) / 2, y = maa(m, 0); B(x, y - .6, -.18, b, y + .5, .18, KIVI, true); for (let u = x + .15; u < b; u += .3) B(u - .02, y + .5, -.02, u + .02, y + 1.55, .02, RAUD); B(x, y + 1.35, -.035, b, y + 1.4, .035, RAUD); K.takista(x, y, -.08, b, y + 1.7, .08); } };
      aed(-3.6, -1.45); aed(3.45, 22);
      { const y = maa(-2.4, 2); B(-3.2, y - .3, 1.98, -3.08, y + 1.1, 2.1, PU); B(-2, y - .3, 1.98, -1.88, y + 1.1, 2.1, PU); const s = K.silt('RAADI KALMISTU\nrahu ja vaikus', 1.7, .7, { bg: '#2f4a3a', fg: '#efe9d6' }); s.position.set(-2.54, y + 1.45, 2.05); K.g.add(s); K.takista(-3.2, y, 1.9, -1.88, y + 1.8, 2.15); }
      let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const rist = (x, z, y, h, col, j) => { B(x - .045, y - .2, z - .045, x + .045, y + h, z + .045, col); B(x - .3, y + h * .68, z - .035, x + .3, y + h * .68 + .08, z + .035, col); if (j) K.mesh(new T.TorusGeometry(.17, .025, 4, 10), c(col), x, y + h * .72, z); };
      const haud = (x, z, liik) => {
        const y = maa(x, z), v = [KIVI, KIVI2, SAMMAL, 0x9b9790][(r() * 4) | 0];
        B(x - .5, y - .3, z - 1.7, x + .5, y + .1, z - .15, liik == 3 ? 0x565c48 : 0x4f5a3a);
        if (liik == 0) rist(x, z, y, 1 + r() * .5, RAUD, r() < .5);
        else if (liik == 1) { B(x - .38, y - .2, z - .1, x + .38, y + .7, z + .08, v); K.mesh(new T.CylinderGeometry(.38, .38, .18, 10, 1, false, -H2, PI).rotateX(-H2), c(v), x, y + .7, z - .01); }
        else if (liik == 2) { B(x - .34, y - .2, z - .2, x + .34, y + .18, z + .2, KIVI2); B(x - .24, y + .18, z - .09, x + .24, y + 1.05, z + .09, v); rist(x, z, y + 1.05, .55, v); }
        else { rist(x, z, y, .9, VALGE); }
        K.takista(x - .4, y - .2, z - .15, x + .4, y + 1.2, z + .12);
        if (r() < .28) for (const [a, b, d, e] of [[-.75, -1.95, .75, -1.95], [-.75, -1.95, -.75, .3], [.75, -1.95, .75, .3]]) { B(Math.min(a, d) + x - .02, y + .42, Math.min(b, e) + z - .02, Math.max(a, d) + x + .02, y + .47, Math.max(b, e) + z + .02, RAUD); for (const [u, w] of [[a, b], [d, e]]) B(x + u - .03, y - .2, z + w - .03, x + u + .03, y + .6, z + w + .03, RAUD); }
        if (r() < .3) for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.07, 5, 3), c([0xc83a4a, 0xe8d850, 0xd8d8e8][i % 3]), x - .2 + i * .13, y + .14, z - .6 - r() * .4);
      };
      for (const z of [-5, -9, -13, -20, -24]) for (let x = 4.5; x < 22; x += 2.5) haud(x + r() * .5, z + r() * .6, (r() * 4) | 0);
      for (const z of [-27, -33, -37, -41]) for (const x of [4.5, 7.2, -2, -4.8, 21]) haud(x + r() * .5, z + r() * .6, (r() * 4) | 0);
      const puu = (x, z, h) => { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.18, .34, h * .7, 6), c(0x4c3d30), x, y + h * .35 - .2, z); for (const [dx, dy, dz, q] of [[0, .78, 0, 2.5], [1.2, .68, .6, 1.6], [-1.1, .72, -.7, 1.8], [.2, .98, -.3, 1.6]]) K.mesh(new T.IcosahedronGeometry(q, 0), c(dy > .75 ? 0x40603a : 0x35522f), x + dx, y + h * dy, z + dz); K.ring(x, z, .36, y - .5, y + 4); };
      for (const [x, z] of [[-4, -3], [10, -2.6], [20, -3], [-5, -12], [12.8, -18.3], [23, -11], [23.5, -28], [-5, -23], [9.5, -41], [19, -43], [-2, -46], [3, -45]]) puu(x + r(), z + r(), 10 + r() * 5);
      const pink = (x, z, a) => { const y = maa(x, z), cs = Math.cos(a), sn = Math.sin(a); for (const [u, h, d, hh, dd] of [[0, .43, 0, .07, .42], [0, .78, -.2, .28, .06]]) { const m = K.mesh(new T.BoxGeometry(1.7, hh, dd), c(PU), x + d * sn, y + h, z + d * cs); m.rotation.y = a; } for (const e of [-.7, .7]) K.mesh(new T.BoxGeometry(.09, .44, .4), c(RAUD), x + e * cs, y + .2, z - e * sn); K.iste(x, z, a, { h: .46, y }); };
      pink(2.6, -10, -H2); pink(-.6, -24, H2); pink(11, -28.8, 0);
      const tuled = []; const haual = (id, x, z) => { const y = maa(x, z), l = kyynal(K, B, x, y + .1, z - .45); tuled.push([id, l]); l.visible = !!o[id]; K.tegu({ id, x: x, z: z + .6, y: maa(x, z + .6), r: 1.3, on: () => !o[id], label: 'Süüta küünal', fn() { const g = G(); o[id] = 1; l.visible = true; g.say(g.P, 'põle vaikselt', 2.4); } }); };
      haud(2.9, -4.2, 1); haual('k1', 2.9, -4.2); haud(-1.1, -18, 2); haual('k2', -1.1, -18); haud(9.5, -28.4 - 4, 0); haual('k3', 9.5, -32.4);
      K.tegu({ id: 'vaikus', x: 1, z: -8, y: maa(1, -8), r: 1.8, label: 'Kuula vaikust', fn() { const g = G(); g.say(g.P, K.pick(['ainult linnud laulavad', 'tuul liigub puudes', 'linn jäi kuhugi kaugele']), 3); } });
      const x = 14, z = -37, y = Math.max(maa(x - 2.5, z - 3), maa(x + 2.5, z + 3), maa(x, z + 3));
      B(x - 2.5, y - 1.6, z - 3, x + 2.5, y + 3.2, z + 3, KOLL, true); B(x - 2.65, y + 3.2, z - 3.15, x + 2.65, y + 3.4, z + 3.15, VALGE);
      { const g = new T.CylinderGeometry(2.95, 2.95, 6.4, 3, 1).rotateX(-H2); g.scale(1, .65, 1); K.mesh(g, c(0x7a3c2e), x, y + 4.35, z); }
      for (const s of [-1, 1]) for (const u of [-2.3, 2.3]) B(x + u - .2, y - .5, z + s * 3 - .08, x + u + .2, y + 3.2, z + s * 3 + .08, VALGE);
      B(x - .75, y, z + 3, x + .75, y + 2.3, z + 3.06, 0x4a2f20); B(x - .02, y, z + 3.06, x + .02, y + 2.3, z + 3.08, RAUD); K.mesh(new T.CylinderGeometry(.75, .75, .08, 12, 1, false, -H2, PI).rotateX(-H2), c(0x39485a), x, y + 2.3, z + 3.03);
      B(x - .05, y + 5.4, z + 2.9, x + .05, y + 6.5, z + 3, RAUD); B(x - .35, y + 6.05, z + 2.91, x + .35, y + 6.15, z + 2.99, RAUD);
      for (const s of [-1, 1]) B(x + s * 2.5 - .04, y + 1, z - .5, x + s * 2.5 + .04, y + 2.5, z + .3, 0x39485a);
      B(x - 1.1, y - .6, z + 3, x + 1.1, y - .02, z + 3.9, KIVI); K.pind(x - 1.1, z + 3, x + 1.1, z + 3.9, y);
      K.uks(x, z + 3.06, 0, { to: 'kabel', label: 'Mine kabelisse', y, w: 1.4 });
    },
    sees: {
      kabel: { h: 3.4, tee(K) {
        const G = () => K.G, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
        const x0 = 11.7, x1 = 16.3, z0 = -39.8, z1 = -34.1;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x8a8074);
        for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) B(x0 + i * .766, 0, z0 + j * .81, x0 + (i + 1) * .766, .008, z0 + (j + 1) * .81, 0x6e665c);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 3.4, e, 0xddd4bc, true);
        B(x0, 3.4, z0, x1, 3.5, z1, 0xcfc4a8);
        K.uks(14, z1 - .08, PI, { to: null, label: 'Mine välja', w: 1.4 }); B(13.25, 0, z1 - .04, 14.75, 2.3, z1, 0x4a2f20);
        for (const x of [x0, x1]) { B(x - .02, 1.2, -37.6, x + .02, 2.6, -36.6, 0x6888a8); B(x - .03, 1.2, -37.13, x + .03, 2.6, -37.07, RAUD); }
        B(13, 0, z0, 15, .9, z0 + .7, 0x5a4332, true); B(12.9, .9, z0, 15.1, .98, z0 + .8, VALGE);
        B(13.94, 1.5, z0 + .02, 14.06, 2.9, z0 + .08, 0x3a2a1e); B(13.55, 2.35, z0 + .02, 14.45, 2.47, z0 + .08, 0x3a2a1e);
        const l = [13.25, 13.55, 14.45, 14.75].map((x, i) => { const q = kyynal(K, B, x, .98, z0 + .4); q.visible = !!o.altar; return q; });
        K.tegu({ id: 'altar', x: 14, z: z0 + 1.3, r: 1.3, on: () => !o.altar, label: 'Süüta küünlad', fn() { o.altar = 1; for (const q of l) q.visible = true; G().say(G().P, 'soe valgus', 2.4); } });
        for (const z of [-37.2, -35.8]) for (const x of [12.5, 15.5]) { B(x - .6, .4, z - .2, x + .6, .47, z + .2, 0x6a4c36); B(x - .6, .47, z + .16, x + .6, 1, z + .22, 0x6a4c36); for (const s of [-.55, .47]) B(x + s, 0, z - .2, x + s + .08, .4, z + .2, 0x5a4332); K.takista(x - .6, 0, z - .2, x + .6, .47, z + .22); K.iste(x, z - .05, PI, { h: .47 }); }
        const v = K.inimene({ x: 15.7, z: -39, a: -.5, pose: 'seisab', nimi: 'kalmistuvaht', look: { age: 67, hair: 0xcfcac0, top: 0x3a3c40, skin: 0xe0b090 }, jutt: ['räägi vaikselt', 'väravad pannakse ööseks kinni', 'siin on puud vanemad kui linnaosad', 'küünlaid jätkub kõigile'] });
        K.tegu({ id: 'raamat', x: 12.4, z: -38.5, r: 1.2, label: 'Kirjuta mälestusraamatusse', fn() { const g = G(); g.say(g.P, K.pick(['rahu teile kõigile', 'käisime, mõtlesime', 'vaikne koht, hea koht']), 2.8); if (!o.kirja) { o.kirja = 1; g.say(v, 'aitäh, ilus kiri', 2.4); } } });
        B(12, 0, -39.3, 12.8, .95, -38.9, 0x5a4332, true); B(12.1, .95, -39.25, 12.7, .99, -38.95, VALGE);
        K.valgus(14, 2.8, -37.5, 0xffe0b0, 6, 8);
      } }
    }
  });
}
