// Muhu ostrich farm in the middle of the island: a paddock with three ostriches, a keeper, a feed sack; you feed them over the fence.
{
  const PI = Math.PI;
  Koht({
    id: 'muhu_jaanalind', nimi: 'Muhu jaanalinnufarm', x: -88521, z: 93275, a: 0, r: 22, kaugus: 300, takso: [-88521, 93288, 0],
    valis(K) {
      const T = THREE, S = LaasSaare(K), G = () => K.G, H = (x, z) => S.maa(x, z);
      // the paddock: posts and two rails, a gate that stays shut
      const A = [[-9, -8], [9, -8], [9, 5], [-9, 5]];
      A.forEach(([ax, az], i) => { const [bx, bz] = A[(i + 1) % 4], L = Math.hypot(bx - ax, bz - az), n = Math.round(L / 2.25), a = Math.atan2(-(bz - az), bx - ax);
        for (let j = 0; j < n; j++) { const x = ax + (bx - ax) * j / n, z = az + (bz - az) * j / n, mx = ax + (bx - ax) * (j + .5) / n, mz = az + (bz - az) * (j + .5) / n, y = H(mx, mz); S.toru(x, H(x, z) - .2, z, .08, .08, 1.9, 0x7a5a3a, 6); for (const h of [.7, 1.4]) K.kastR(mx, mz, a, L / n / 2, .03, y + h, y + h + .1, K.mat(0x9a7a50), false); K.kastR(mx, mz, a, L / n / 2 + .05, .1, y - .5, y + 1.6, null, true); } });
      S.silt('MUHU JAANALINNUFARM\nsõrmed oma vastutusel', 3.2, .9, 0, H(0, 5) + 2.3, 5.12); for (const x of [-1.5, 1.5]) S.toru(x, H(x, 5) - .2, 5.05, .07, .07, 2.9, 0x6a4a30, 6);
      // three birds: still bodies, necks that move on their own
      const linnud = [[-4, -1, .5, 0x2a241e], [2, -3.5, -.4, 0x6a5844], [5, 1, -.1, 0x2a241e]].map(([x, z, a, c], i) => {
        const y = H(x, z), s = Math.sin(a), co = Math.cos(a), P = (u, v) => [x + u * co + v * s, z - u * s + v * co];
        const keha = K.mesh(new T.SphereGeometry(.55, 10, 8), K.mat(c), x, y + 1.25, z); keha.scale.set(.85, .75, 1.15); keha.rotation.y = a;
        const [sx, sz] = P(0, -.65); K.mesh(new T.SphereGeometry(.3, 8, 6), K.mat(c == 0x2a241e ? 0xf0ece0 : 0x8a7860), sx, y + 1.35, sz);
        for (const u of [-.2, .2]) { const [lx, lz] = P(u, .05); S.toru(lx, y, lz, .045, .08, 1.05, 0xd8a890, 6); const [vx, vz] = P(u, .17); K.mesh(new T.BoxGeometry(.14, .06, .3), K.mat(0xc08870), vx, y + .03, vz).rotation.y = a; }
        const kael = new T.Group(), [kx, kz] = P(0, .5); kael.position.set(kx, y + 1.4, kz); kael.rotation.order = 'YXZ'; kael.rotation.y = a; K.g.add(kael); K.lahti(kael);
        const M = col => new T.MeshLambertMaterial({ color: col }), o = (g, col, px, py, pz) => { const m = new T.Mesh(g, M(col)); m.position.set(px, py, pz); kael.add(m); };
        o(new T.CylinderGeometry(.06, .1, 1.15, 7), 0xd8a890, 0, .55, 0); o(new T.SphereGeometry(.13, 8, 6), 0xc89880, 0, 1.18, .04); o(new T.ConeGeometry(.07, .22, 6).rotateX(PI / 2), 0xe0902a, 0, 1.15, .24); for (const u of [-.08, .08]) o(new T.SphereGeometry(.035, 6, 4), 0x101010, u, 1.22, .1);
        K.ring(x, z, .5, y - .5, y + 2); return { kael, a, faas: i * 2.1, x, z };
      });
      let soob = 0, kes = linnud[0];
      K.tick((dt, t) => { if (soob > 0) soob -= dt; for (const l of linnud) { const q = l == kes && soob > 0; l.kael.rotation.x += ((q ? 1.25 + Math.sin(t * 9) * .18 : .12 + Math.sin(t * .7 + l.faas) * .14) - l.kael.rotation.x) * Math.min(1, dt * 5); l.kael.rotation.y = q ? Math.atan2(G().P.p.x - K.linna(l.x, l.z)[0], G().P.p.z - K.linna(l.x, l.z)[1]) - K.raam.a : l.a + Math.sin(t * .4 + l.faas) * .6; } });
      const peremees = K.inimene({ x: -6.5, z: 7, y: H(-6.5, 7), a: .5, nimi: 'farmer Tõnis', pose: 'seisab', jutt: ['üks muna teeb omleti tervele külale', 'ta jookseb kiiremini kui su auto', 'aju on neil väiksem kui silm', 'ära karda, ta ainult vaatab. ja näpistab', 'Muhus on kõik natuke suurem'], look: { top: 0x4a5a32, hair: 0xb0a080, age: 48 } });
      // feed sack and a giant egg on a stump
      const ys = H(4, 6.3); S.toru(4, ys, 6.3, .3, .22, .7, 0xb89a68); K.ring(4, 6.3, .35, ys - .5, ys + .8);
      const ym = H(6.5, 6.3); S.toru(6.5, ym, 6.3, .28, .24, .6, 0x6a4e30); const muna = K.mesh(new T.SphereGeometry(.17, 10, 8), K.mat(0xf2ead4), 6.5, ym + .8, 6.3); muna.scale.y = 1.3; K.ring(6.5, 6.3, .3, ym - .5, ym + 1);
      for (const [id, x] of [['l', -4], ['k', 1.5], ['p', 6]]) K.tegu({ id: 'sooda_' + id, x, z: 5.7, y: H(x, 5.7), r: 1.5, label: 'Sööda jaanalindu, 1 €', on: () => soob <= 0, fn: () => {
        if (!S.ost(1, peremees)) return; kes = linnud.reduce((a, b) => Math.hypot(b.x - x, b.z - 5) < Math.hypot(a.x - x, a.z - 5) ? b : a); soob = 2.6; G().fx('pick');
        S.ytle('sooda', ['AI näpistas', 'sõi peost ära', 'ta vaatab mu mütsi', 'järgmine tahab ka'], G().P); S.korra('sooda', 60, 'söötsid jaanalindu'); } });
      K.tegu({ id: 'muna', x: 6.5, z: 7.2, y: ym, r: 1.2, label: 'Vaata muna', fn: () => S.ytle('muna', ['poolteist kilo, keeda tund aega', 'sellest saaks 25 praemuna', 'ei, taskusse ei mahu']) });
      S.lopp();
    }, tapp: []
  });
}
