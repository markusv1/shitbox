// The swimming lake at Vasula: a sand beach, a plank jetty to swim from, a changing booth, a volleyball net, a sausage fire and a lifebuoy. Frame: the shore, -z out to the water, +x along the shore to the north-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x8a6a46, TU = 0x54402c, VA = 0xf0ece0, PN = 0xc0463a, LIIV = 0xdcc890, SI = 0x2f6a9a, KO = 0xe8b42a, KIVI = 0x7a766e;
  const abid = K => {
    const M = c => K.mat(c), W = () => K.G?.W, maa = (x, z) => W()?.ground ? W().ground(...K.linna(x, z)) - K.g.position.y : 0;
    const pane = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    return { M, maa, pane, kast: (c, x, y, z, w, h, d, ry, rx, rz) => pane(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, rx, rz), sil: (c, x, y, z, r0, r1, h, n = 8) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z), silt: (s, w, h, x, y, z, ry = 0, bg = '#1f5a7a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; } };
  };
  Koht({
    id: 'vasula_jarv', nimi: 'Vasula järv', x: 117314, z: 103165, a: .586, r: 45, kaugus: 350, etak: [], takso: [117423, 103258, -2.5],
    valis(K) {
      const A = abid(K), { kast, sil, pane, silt, maa, M } = A, G = () => K.G, o = K.o, W = K.G?.W;
      const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const tegu = (id, x, z, label, fn, r = 1.4, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const q = K.linna(0, -12), t = W?.tile?.(...q), w = t?.osad?.meri?.tase ? t.osad.meri.tase(q[0] - t.x, q[1] - t.z) : W?.vesi?.(...q), vee = w == null ? -.6 : w - K.g.position.y, D = Math.max(vee + .45, ...[-.5, -1, -2, -3, -5, -8, -11, -14].map(z => (W?.vesi?.(...K.linna(0, z)) ?? -1e9) - K.g.position.y - .45));
      { const P = [], v = (x, z) => [x, maa(x, z) + .05, z]; for (let x = -16; x < 16; x += 2) for (let z = -6; z < 10; z += 2) { if (maa(x + 1, z + 1) < vee - .5 || Math.hypot((x + 1) / 17, (z - 1) / 10) > 1) continue; P.push(...v(x, z), ...v(x, z + 2), ...v(x + 2, z + 2), ...v(x, z), ...v(x + 2, z + 2), ...v(x + 2, z)); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); K.mesh(g, M(LIIV)); }
      const A0 = 8, A1 = 1, ya = maa(0, A0) + .04, silla = z => z > A1 ? D + (ya - D) * Math.min(1, (z - A1) / (A0 - A1)) : D;
      for (let z = -15; z < A0; z += .5) kast(Math.round(z * 2) % 2 ? PUU : 0x96744e, 0, silla(z + .25) - .09, z + .25, 2, .09, .47);
      K.pind(-1, -15, 1, A0, (x, z) => silla(z)); for (let z = -15; z <= A1; z += 3.4) for (const x of [-1.02, 1.02]) sil(TU, x, D - 2.6, z, .09, .09, 2.8);
      for (const x of [-.55, .55]) sil(VA, x, D, -14.85, .035, .035, .9, 6); kast(VA, 0, D + .86, -14.85, 1.15, .05, .05);
      { const x = 9, z = 7, y = maa(x, z); for (const [a, b, wi, d] of [[-.75, 0, .08, 1.5], [.75, 0, .08, 1.5], [0, .75, 1.5, .08]]) kast(SI, x + a, y + .3, z + b, wi, 1.8, d); for (const q of [-.75, .75]) for (const r of [-.75, .75]) kast(VA, x + q, y - .2, z + r, .09, 2.4, .09); kast(VA, x, y + 2.15, z, 1.75, .09, 1.75);
        K.takista(x - .8, y - .4, z - .75, x - .7, y + 2.1, z + .75); K.takista(x + .7, y - .4, z - .75, x + .8, y + 2.1, z + .75); K.takista(x - .75, y - .4, z + .7, x + .75, y + 2.1, z + .8);
        tegu('kabiin', x, z - 1.4, 'Vaheta ujukad', () => { utle(K.pick(['kabiinil pole ust. selge', 'üks jalg jäi kinni', 'ujukad on tagurpidi, las olla'])); punkt('ujukad', 30, 'vahetasid ujukad'); }); }
      { const x = -10, z = 6; for (const q of [-3.4, 3.4]) { const y = maa(x, z + q); sil(VA, x, y - .2, z + q, .07, .07, 2.7); K.ring(x, z + q, .12, y - .5, y + 2.5); } const h = maa(x, z); for (let k = 0; k < 4; k++) kast(VA, x, h + 1.6 + k * .24, z, .025, .025, 6.8); for (let k = -10; k <= 10; k++) kast(VA, x, h + 1.6, z + k * .34, .015, .74, .015);
        const y2 = maa(x + 1.6, z), pall = new T.Mesh(new T.SphereGeometry(.16, 10, 8), M(0xf0d040)); pall.position.set(x + 1.6, y2 + .16, z); K.g.add(pall); K.lahti(pall); let lend = 0;
        K.tick(dt => { if (!lend) return; lend = Math.min(1, lend + dt * .5); pall.position.set(x + 1.6 - Math.sin(lend * PI) * 3.4, y2 + .16 + Math.sin(lend * PI) * 3, z); if (lend >= 1) lend = 0; });
        tegu('volle', x + 2.4, z, 'Löö palli', () => { if (!lend) lend = .001; utle(K.pick(['ÜLE VÕRGU', 'pall läks peaaegu järve', 'sõrm väändus'])); const n = o.volle = (o.volle || 0) + 1; if (n == 3) G().add(70, 'mängisid rannavollet'); }); }
      { const x = 6, z = 1.5, y = maa(x, z); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; pane(new T.IcosahedronGeometry(.16, 0), KIVI, x + Math.cos(a) * .55, y + .08, z + Math.sin(a) * .55); } for (let i = 0; i < 3; i++) kast(TU, x, y + .05 + i * .04, z, .75, .1, .1, i * PI / 3); K.ring(x, z, .6, y - .3, y + .4);
        const leek = new T.Mesh(new T.ConeGeometry(.2, .55, 6), new T.MeshBasicMaterial({ color: 0xff8a30 })); leek.position.set(x, y + .4, z); K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { leek.scale.y = 1 + Math.sin(t * 6) * .18; });
        tegu('vorst', x, z + 1.3, 'Küpseta vorsti', () => { G().fx?.('gulp'); utle(K.pick(['ühelt poolt süsi, teiselt toores', 'vorst kukkus tulle. sõin ikka', 'sinep jäi koju'])); punkt('vorst', 40, 'küpsetasid rannas vorsti'); });
        kast(PUU, x + 1.9, y, z, .4, .35, 1.8); K.takista(x + 1.7, y - .3, z - .9, x + 2.1, y + .36, z + .9); K.iste(x + 1.9, z, -H2, { h: .36, y });
        K.inimene({ x: x - 1.5, z, y: maa(x - 1.5, z), a: H2, nimi: 'onu Ülo', pose: 'seisab', jutt: ['ujun siin aprillist saati', 'vesi on alati parajalt külm', 'sillalt hüppa, põhi on mudane', 'kaks vorsti on minu'], look: { top: 0xc86a2a, hair: 0xb8b0a0, age: 66, beard: 1 } }); }
      { const x = -2.4, z = 7, y = maa(x, z); sil(VA, x, y - .2, z, .06, .06, 1.6); pane(new T.TorusGeometry(.33, .09, 6, 14), PN, x, y + 1.25, z + .1); silt('VASULA JÄRV\nsilla alt ära uju', 1.8, .7, x, y + 1.95, z, 0); K.ring(x, z, .15, y - .5, y + 2); tegu('rongas', x, z + 1.1, 'Katsu päästerõngast', () => { utle(K.pick(['kõva. peab küll', 'keegi on seda padjaks kasutanud'])); punkt('rongas', 10, 'kontrollisid päästerõngast'); }); }
      for (const [x, z, c, ry] of [[-5, 4, PN, .4], [3.6, 7.6, KO, -.3], [13, 3, SI, .1]]) { const y = maa(x, z); kast(c, x, y + .06, z, .95, .03, 1.8, ry); kast(VA, x, y + .08, z, .97, .02, .25, ry); }
      tegu('pikuta', -5, 5.5, 'Pikuta rätikul', () => { utle(K.pick(['päike teeb oma töö', 'sipelgas püksis', 'viis minutit. kaks tundi'])); punkt('pikuta', 20, 'pikutasid rannas'); });
      for (const [x, z] of [[-15, 12], [-4, 14], [12, 13], [17, 8]]) { const y = maa(x, z); sil(0xd8d4c8, x, y - .3, z, .18, .12, 4.2, 6); for (const [dx, dy, r] of [[0, 4.8, 1.3], [.6, 4, .9], [-.6, 4.2, .9]]) pane(new T.IcosahedronGeometry(r, 0), 0x6a9a3a, x + dx, y + dy, z); K.ring(x, z, .25, y - .5, y + 3); }
    }, tapp: []
  });
}
