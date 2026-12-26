// Luke manor park: cascading ponds with a long white footbridge and a small arched one, stone lions by the terrace, a white pavilion, a robed Eve and the dollhouse-like gardener cottage with its summer cafe. Frame: between the house and the middle pond, +x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x8a6a46, TU = 0x54402c, VA = 0xf0ece0, KIVI = 0xb0aca0, KIVI2 = 0x8a867c, KOL = 0xe8cc80, PUN = 0xa04432, RO = 0x4a7a3a;
  const abid = K => {
    const M = c => K.mat(c), W = () => K.G?.W, maa = (x, z) => W()?.ground ? W().ground(...K.linna(x, z)) - K.g.position.y : 0;
    const pane = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    return { M, maa, pane, kast: (c, x, y, z, w, h, d, ry, rx, rz) => pane(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, rx, rz), sil: (c, x, y, z, r0, r1, h, n = 8) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z), silt: (s, w, h, x, y, z, ry = 0, bg = '#1f5a7a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; } };
  };
  Koht({
    id: 'luke_park', nimi: 'Luke mõisapark', x: 109185, z: 129300, a: 0, r: 80, kaugus: 450, etak: [6073540], takso: [109079, 129269, 1.6],
    valis(K) {
      const A = abid(K), { kast, sil, pane, silt, maa, M } = A, G = () => K.G, o = K.o, W = K.G?.W;
      const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const tegu = (id, x, z, label, fn, r = 1.5, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const vesi = (x, z) => { const p = K.linna(x, z), q = W?.tile?.(...p), w = W?.vesi?.(...p) == null ? null : q?.osad?.meri?.tase ? q.osad.meri.tase(p[0] - q.x, p[1] - q.z) : W.vesi(...p); return w == null ? -99 : w - K.g.position.y; };
      const sild = (ax, az, bx, bz, lai, kumer) => {
        const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, ry = Math.atan2(ux, uz), ya = maa(ax, az) + .05, yb = maa(bx, bz) + .05;
        let w = -99; for (let i = 1; i < 12; i++) w = Math.max(w, vesi(ax + dx * i / 12, az + dz * i / 12));
        let tous = Math.max(kumer, w + .6 - (ya + yb) / 2); for (let i = 1; i < 30; i++) { const t = i / 30, q = W?.vesi?.(...K.linna(ax + dx * t, az + dz * t)); if (q != null) tous = Math.max(tous, (q - K.g.position.y - .4 - ya - (yb - ya) * t) / Math.min(1, Math.sin(PI * t) * 1.6)); } const lift = tous, y = t => ya + (yb - ya) * t + lift * Math.min(1, Math.sin(PI * t) * 1.6), n = Math.ceil(l / .7), nurk = t => -Math.atan2(y(Math.min(1, t + .02)) - y(Math.max(0, t - .02)), l * (Math.min(1, t + .02) - Math.max(0, t - .02)));
        for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = ax + dx * t, z = az + dz * t; kast(KIVI, x, y(t) - .28, z, lai, .28, l / n + .06, ry, nurk(t)); for (const s of [-1, 1]) { const X = x + uz * s * (lai / 2 - .08), Z = z - ux * s * (lai / 2 - .08); kast(VA, X, y(t) + .95, Z, .14, .1, l / n + .06, ry, nurk(t)); sil(VA, X, y(t) - .05, Z, .06, .06, 1.02, 6); } }
        for (const s of [-1, 1]) for (let i = 0; i <= Math.ceil(l / .3); i++) { const t = i / Math.ceil(l / .3), X = ax + dx * t + uz * s * (lai / 2 - .08), Z = az + dz * t - ux * s * (lai / 2 - .08); K.ring(X, Z, .12, y(t) - .2, y(t) + 1); }
        for (let i = 1; i < Math.round(l / 6); i++) { const t = i / Math.round(l / 6); kast(KIVI2, ax + dx * t, y(t) - 4, az + dz * t, lai * .8, 3.75, .7, ry); }
        K.pind(Math.min(ax, bx) - lai, Math.min(az, bz) - lai, Math.max(ax, bx) + lai, Math.max(az, bz) + lai, (x, z) => { const s = (x - ax) * ux + (z - az) * uz, q = Math.abs((x - ax) * uz - (z - az) * ux); return s < 0 || s > l || q > lai / 2 ? -1e9 : y(s / l); });
        return { y, kesk: [ax + dx * .5, az + dz * .5] };
      };
      const S1 = sild(-12, 8, 34, -1, 2.4, .9), S2 = sild(18, -40, 44, -40, 1.8, .5);
      tegu('part', S1.kesk[0], S1.kesk[1], 'Sööda parte', () => { utle(K.pick(['pardid tulid armeena kombel. kõik korraga', 'üks part sai kogu saia', 'sai oli minu lõuna'])); punkt('part', 40, 'söötsid Luke parte'); }, 2, S1.y(.5));
      tegu('soov', S2.kesk[0], S2.kesk[1], 'Viska münt vette', () => { if (!G().maksa(1)) return utle('münti pole, viskan pilgu'); utle(K.pick(['soovisin külma õlut', 'plõnks. soov läks teele', 'konn sai pensioni'])); punkt('soov', 30, 'viskasid soovimündi'); }, 2, S2.y(.5));
      { const m = [0, 1, 2].map(i => { const g = new T.Group(), osa = (geo, c, x, y, z) => K.mesh(geo, M(c), x, y, z, g); osa(new T.SphereGeometry(.22, 7, 5), 0x8a6a4a, 0, .1, 0).scale.z = 1.5; osa(new T.SphereGeometry(.11, 7, 5), 0x2a6a4a, 0, .32, .26); osa(new T.BoxGeometry(.07, .03, .12), 0xe0a030, 0, .3, .39); K.g.add(g); K.lahti(g); return g; }), w = vesi(12, -1);
        if (w > -90) K.tick((dt, t) => m.forEach((g, i) => { const q = t * .2 + i * 2.1; g.position.set(13 + Math.cos(q) * (3 + i * .6), w - .03, -5 + Math.sin(q) * 4); g.rotation.y = -q; })); else m.forEach(g => g.visible = false); }
      for (const z of [-5, 5]) { const x = -19, y = maa(x, z); kast(KIVI2, x, y - .5, z, 1, 1.4, 1.9); kast(KIVI, x, y + .9, z, .8, .45, 1.3, H2); kast(KIVI, x + .4, y + .9, z, .35, .85, .6); pane(new T.SphereGeometry(.34, 7, 5), KIVI2, x + .45, y + 1.9, z); pane(new T.SphereGeometry(.24, 7, 5), KIVI, x + .66, y + 1.86, z); for (const q of [-.2, .2]) kast(KIVI, x + .75, y + .9, z + q, .35, .18, .16); K.takista(x - .55, y - .5, z - .95, x + .9, y + 2.2, z + .95); }
      tegu('lovi', -17.5, 5, 'Silita lõvi', () => { utle(K.pick(['betoonist, aga uhke', 'lõvi nina on siledaks silitatud', 'ta valvab, ma ei varasta midagi'])); punkt('lovi', 30, 'silitasid mõisa lõvi'); });
      for (let z = -12; z <= 12; z += .6) if (Math.abs(z) > 6.6 || Math.abs(z) < 3) if (z < 6.5 || z > 9.5) { const y = maa(-20.5, z); sil(VA, -20.5, y - .1, z, .1, .1, .75, 6); kast(KIVI, -20.5, y + .65, z, .3, .14, .62); K.takista(-20.65, y - .5, z - .3, -20.35, y + .8, z + .3); }
      { const x = -15, z = -32, y = maa(x, z) + .02; for (const [r, h] of [[3.1, .14], [2.7, .28]]) sil(KIVI, x, y - .9, z, r, r, .9 + h, 12); K.pind(x - 2.7, z - 2.7, x + 2.7, z + 2.7, (px, pz) => { const d = Math.hypot(px - x, pz - z); return d < 2.7 ? y + .28 : d < 3.1 ? y + .14 : -1e9; });
        for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * PI * 2, X = x + Math.sin(a) * 2.35, Z = z + Math.cos(a) * 2.35; sil(VA, X, y + .28, Z, .17, .14, 2.7); K.ring(X, Z, .18, y, y + 3); }
        sil(VA, x, y + 2.98, z, 2.75, 2.75, .28, 12); const k = new T.SphereGeometry(2.55, 12, 5, 0, PI * 2, 0, H2); pane(k, 0x7a9a8a, x, y + 3.26, z).scale.y = .6; sil(VA, x, y + 4.75, z, .08, .03, .6);
        tegu('paviljon', x, z, 'Laula paviljonis', () => { utle(K.pick(['LAAA. kaja on parem kui mina', 'vares lahkus', 'romantika tase: kõrge'])); punkt('laul', 40, 'laulsid paviljonis'); }, 1.6, y + .28); }
      { const x = -22, z = -15, y = maa(x, z); kast(KIVI2, x, y - .4, z, 1, 1.2, 1); sil(VA, x, y + .8, z, .42, .2, 1.3, 9); sil(VA, x, y + 2.1, z, .2, .24, .4, 9); pane(new T.SphereGeometry(.17, 8, 6), VA, x, y + 2.68, z); kast(VA, x + .27, y + 1.85, z + .08, .34, .09, .09, 0, 0, .5); pane(new T.SphereGeometry(.09, 6, 5), PUN, x + .46, y + 2, z + .1); K.takista(x - .55, y - .5, z - .55, x + .55, y + 2.8, z + .55);
        tegu('eeva', x, z + 1.5, 'Vaata Eevat', () => { utle(K.pick(['õun käes. tean seda nippi', 'ilus naine, vähe jutukas', 'ta on siin kauem kui mina'])); punkt('eeva', 20, 'imetlesid Eeva kuju'); }); }
      for (const [x, z, a] of [[-14, -18, 1.9], [-9, 15, 2.2], [36, 8, -1.9]]) { const y = maa(x, z); K.asi('rongipink', x, z, a, { y, w: 2 }); K.iste(x, z, a, { h: .45, y }); }
      for (const [x, z] of [[-24, 12], [-24, -24], [-6, -30], [42, 14]]) { const y = maa(x, z); sil(TU, x, y - .3, z, .16, .14, 2, 6); pane(new T.IcosahedronGeometry(1.3, 1), RO, x, y + 2.7, z).scale.y = .7; K.ring(x, z, .25, y - .5, y + 2); }
      { const x = 21, z = 26, y = Math.max(maa(18, 23.5), maa(24, 23.5), maa(18, 28.5), maa(24, 28.5), maa(x, z));
        kast(0xf4e4b0, x, y - 1.5, z, 6, 4.1, 5); kast(KIVI2, x, y - 1.55, z, 6.15, 1.6, 5.15);
        for (const s of [-1, 1]) { kast(PUN, x + s * 1.65, y + 3.45, z, 4.1, .16, 5.6, 0, 0, -s * .72); kast(VA, x + s * 1.66, y + 3.33, z - 2.83, 4.1, .2, .08, 0, 0, -s * .72); }
        for (let i = 0; i < 6; i++) for (const s of [-1, 1]) kast(KOL, x, y + 2.6 + i * .35, z + s * 2.47, 5.2 - i * .85, .36, .06);
        kast(0x6a3424, x + 1.6, y + 3.8, z + .8, .5, 1.4, .5); sil(TU, x, y + 4.95, z - 2.5, .04, .02, .7); pane(new T.SphereGeometry(.14, 6, 5), 0xc8a030, x, y + 5.7, z - 2.5);
        for (const dx of [-1.9, 1.9]) { kast(0x6a3424, x + dx, y + .8, z - 2.52, 1.25, 1.4, .05); kast(0x3a4a5a, x + dx, y + .92, z - 2.55, .95, 1.15, .04); kast(VA, x + dx, y + .92, z - 2.58, .06, 1.15, .03); kast(VA, x + dx, y + 1.5, z - 2.58, .95, .05, .03); for (let i = 0; i < 4; i++) pane(new T.IcosahedronGeometry(.13, 0), i % 2 ? PUN : RO, x + dx - .45 + i * .3, y + .74, z - 2.62); }
        for (const s of [-1, 1]) { kast(0x6a3424, x + s * 3.02, y + .8, z, .05, 1.4, 1.25); kast(0x3a4a5a, x + s * 3.05, y + .92, z, .04, 1.15, .95); }
        kast(VA, x, y, z - 2.52, 1.35, 2.3, .05); kast(0x6a3424, x, y, z - 2.56, 1.05, 2.15, .05); kast(0xc8a030, x + .35, y + 1, z - 2.61, .08, .12, .05);
        kast(KIVI, x, maa(x, z - 3.4) - .4, z - 3.1, 2, y - maa(x, z - 3.4) + .42, 1.2); K.pind(x - 1, z - 3.7, x + 1, z - 2.5, (px, pz) => { const g = maa(px, pz); return g + (y + .02 - g) * Math.max(0, Math.min(1, pz - z + 3.7)); });
        K.takista(x - 3, y - 1.5, z - 2.5, x + 3, y + 3, z + 2.5); silt('KÄRNERIMAJA\nsuvekohvik', 1.9, .6, x, y + 2.65, z - 2.57, PI, '#f0e6cc', '#3a2010'); K.uks(x, z - 2.6, PI, { to: 'kohvik', label: 'Mine kärnerimajja', y }); }
    },
    sees: {
      kohvik: { h: 2.7, tee(K) {
        const A = abid(K), { kast, sil, pane, silt, maa, M } = A, G = () => K.G, o = K.o, x = 21, z = 26, y = 0, z0 = z - 2.6, z1 = z + 3.2, x0 = x - 3.4, x1 = x + 3.4;
        const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, tegu = (id, px, pz, label, fn) => K.tegu({ id, x: px, z: pz, y, r: 1.3, label, fn });
        for (let i = 0; i < 12; i++) kast(i % 2 ? PUU : 0x96744e, x0 + .284 + i * .567, y - .1, (z0 + z1) / 2, .575, .1, z1 - z0); K.pind(x0, z0, x1, z1, y);
        for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h: 2.7, t: .14, m: M(0xf0dca8) });
        kast(VA, x, y + 2.7, (z0 + z1) / 2, 6.9, .08, z1 - z0); kast(0x6a3424, x, y, z0 + .1, 1.05, 2.15, .06); kast(0xc8a030, x - .35, y + 1, z0 + .16, .08, .12, .05); K.uks(x, z0 + .1, 0, { to: null, label: 'Mine välja', y });
        for (const [px, pz, ry] of [[x0 + .09, z + .2, H2], [x1 - .09, z + .2, H2], [x + 2.2, z0 + .09, 0]]) { kast(VA, px, y + .85, pz, 1.2, 1.3, .04, ry); kast(0x9ac4d8, px, y + .93, pz, 1.05, 1.14, .06, ry); kast(VA, px, y + .93, pz, .05, 1.14, .08, ry); }
        { const px = x, pz = z + 2.1; kast(0x6a3424, px, y, pz, 3, 1, .6); kast(VA, px, y + 1, pz, 3.15, .07, .72); for (let i = 0; i < 3; i++) { sil(VA, px - 1 + i * .5, y + 1.07, pz, .18, .18, .05); sil([0xc8702a, 0xa03c52, 0xe0c060][i], px - 1 + i * .5, y + 1.12, pz, .14, .14, .12); } sil(0xb0b4b8, px + 1.1, y + 1.07, pz, .17, .14, .36); K.takista(px - 1.5, y, pz - .3, px + 1.5, y + 1.1, pz + .3);
          const m = K.inimene({ x: px + .3, z: pz + .65, y, a: PI, nimi: 'aednik Õie', pose: 'seisab', jutt: ['kook on rabarbriga, muud pole', 'tiigid on treppidena, üks teise all', 'härrad sõid siin vist tagaukse kaudu', 'lõvisid ärge kaasa võtke'], look: { top: 0x6a8a5a, hair: 0xc8a868, age: 49, female: 1 } });
          tegu('kook', px - .8, pz - .9, 'Söö kooki (3 €)', () => { if (!G().maksa(3)) return utle('lõhn on tasuta, proua', m); G().fx?.('gulp'); utle(K.pick(['rabarber naeratas suus', 'teine tükk hüüab', 'puru habemes, hoian hiljemaks'])); punkt('kook', 40, 'sõid mõisakooki'); });
          tegu('kohv', px + .9, pz - .9, 'Joo kohvi (2 €)', () => { if (!G().maksa(2)) return utle('kraanivesi on ka hea', m); G().fx?.('gulp'); utle(K.pick(['pisikesest tassist, väike sõrm püsti', 'must nagu mu südametunnistus'])); punkt('kohv', 30, 'jõid härraste kombel kohvi'); }); }
        for (const [px, pz] of [[x - 2.2, z - .7], [x + 2.2, z - .7]]) { sil(VA, px, y, pz, .06, .06, .72); sil(VA, px, y + .72, pz, .5, .5, .05, 12); sil(0x3a6a8a, px, y + .77, pz, .07, .09, .2); K.ring(px, pz, .5, y, y + .8); kast(PUU, px, y + .4, pz + .85, .46, .06, .46); kast(PUU, px, y + .46, pz + 1.06, .46, .5, .06); for (const q of [-.19, .19]) for (const r of [-.19, .19]) kast(TU, px + q, y, pz + .85 + r, .05, .4, .05); K.iste(px, pz + .85, PI, { h: .46, y }); }
        silt('LUKE MÕIS\ntiigid, lõvid, labürint', 1.9, .7, x, y + 1.95, z1 - .1, PI, '#f0e6cc', '#3a2010');
        K.valgus(x, y + 2.4, z + .4, 0xffe0b0, 8, 9);
      } }
    }, tapp: []
  });
}
