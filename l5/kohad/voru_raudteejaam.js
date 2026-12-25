// Võru railway station (1889), closed to passengers: a long one storey red brick house with gables, white window frames and boarded windows, the platform with a bench, a bell, a semaphore and a quiet memorial stone. Frame: the middle of the street wall, +z to the street, the tracks at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const TE = 0x9c4a36, TE2 = 0x7d382a, VA = 0xe9e2d0, KA = 0x3f454a, SK = 0x8a847a, PL = 0x9a7a4e, TU = 0x2c2420;

  Koht({
    id: 'voru_raudteejaam', nimi: 'Võru raudteejaam', x: 137583.5, z: 174429.65, a: 186 * PI / 180, r: 40, kaugus: 420, etak: [499625], takso: [137581, 174421, 1.46],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c, { side: T.DoubleSide });
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const kolm = (c, ...p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, M(c)); };
      const nel = (c, a, b, d, e) => kolm(c, a, b, d, a, d, e);
      const pane = (geo, c, x, y, z, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(0, ry, rz, 'YXZ'); return m; };
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#e9e2d0', fg = '#4a2018') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
      const tegu = (id, x, z, label, fn, r = 1.4, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      kast(TE, 0, -2, -6.5, 28, 6.6, 13); kast(SK, 0, -2, -6.5, 28.2, 2.6, 13.2); kast(VA, 0, 4.35, -6.5, 28.3, .28, 13.3); K.takista(-14.1, -2, -13.1, 14.1, 6, .1);
      { const x = 14.6, y = 4.6, A = [-x, y, .5], B = [x, y, .5], C = [x, y, -13.5], D = [-x, y, -13.5], E = [-x, 7.4, -6.5], F = [x, 7.4, -6.5]; nel(KA, A, B, F, E); nel(KA, C, D, E, F); for (const s of [-1, 1]) kolm(TE, [s * 14, 4.6, 0], [s * 14, 4.6, -13], [s * 14, 7.3, -6.5]); }
      for (const [x, z, s] of [[0, .3, 1], [-10.5, .15, 1], [10.5, .15, 1], [0, -13.3, -1], [-10.5, -13.15, -1], [10.5, -13.15, -1]]) {
        const w = x ? 2.7 : 3.9, y0 = 4.6, y1 = x ? 7 : 8.4, zb = z - s * 5;
        kast(TE, x, -1, z - s * .25, w * 2, 5.7, .5); kolm(TE, [x - w, y0, z], [x + w, y0, z], [x, y1, z]);
        for (const k of [-1, 1]) { nel(KA, [x + k * (w + .35), y0, z + s * .25], [x, y1 + .25, z + s * .25], [x, y1 + .25, zb], [x + k * (w + .35), y0, zb]); const L = Math.hypot(w + .35, y1 + .25 - y0); pane(new T.BoxGeometry(L, .24, .1), VA, x + k * (w + .35) / 2, (y0 + y1 + .25) / 2, z + s * .26, 0, -k * Math.atan2(y1 + .25 - y0, w + .35)); }
        kast(VA, x, y1 - .1, z + s * .27, .12, .9, .12); pane(new T.CircleGeometry(.5, 12), VA, x, y0 + (y1 - y0) * .4, z + s * .03, s > 0 ? 0 : PI); pane(new T.CircleGeometry(.36, 12), TU, x, y0 + (y1 - y0) * .4, z + s * .05, s > 0 ? 0 : PI);
        for (const k of [-1, 1]) kast(VA, x + k * w, -.0, z, .4, 4.6, .22);
      }
      const aken = (x, z, s, kinni) => { const ry = s > 0 ? 0 : PI, f = z + s * .04; pane(new T.PlaneGeometry(1.5, 2.2), VA, x, 2.1, f, ry); pane(new T.CircleGeometry(.75, 10, 0, PI), VA, x, 3.2, f, ry); pane(new T.PlaneGeometry(1.14, 1.95), TU, x, 2.1, f + s * .02, ry); pane(new T.CircleGeometry(.57, 10, 0, PI), TU, x, 3.07, f + s * .02, ry); kast(TE2, x, .8, z + s * .1, 1.8, .18, .2); if (kinni) for (const [y, r] of [[1.5, .12], [2.15, -.08], [2.8, .16]]) pane(new T.BoxGeometry(1.45, .3, .05), PL, x, y, f + s * .07, ry, r); else kast(VA, x, 1.15, f + s * .03, .07, 2.3, .03); };
      for (const [s, z] of [[1, 0], [-1, -13]]) for (const [i, x] of [-12, -9, -5.8, -3, 3, 5.8, 9, 12].entries()) aken(x, z + (Math.abs(x) > 8 && Math.abs(x) < 13 ? s * .15 : Math.abs(x) < 3.9 ? s * .3 : 0), s, i % 3 != 1);
      for (const s of [-1, 1]) for (const z of [-3.5, -9.5]) { pane(new T.PlaneGeometry(1.4, 2.2), VA, s * 14.05, 2.1, z, s * H2); pane(new T.PlaneGeometry(1.05, 1.9), TU, s * 14.07, 2.1, z, s * H2); pane(new T.BoxGeometry(1.4, .3, .05), PL, s * 14.12, 2.1, z, s * H2, .2); }
      for (const [x, z] of [[-6, -4.5], [6, -8.5], [-6.5, -8.5]]) { kast(TE2, x, 5.5, z, .7, 2.8, .7); kast(SK, x, 8.3, z, .85, .18, .85); }
      for (const [z, s] of [[.3, 1], [-13.3, -1]]) { const ry = s > 0 ? 0 : PI; pane(new T.PlaneGeometry(1.9, 2.7), VA, 0, 1.35, z + s * .03, ry); pane(new T.PlaneGeometry(1.5, 2.5), 0x54382a, 0, 1.25, z + s * .05, ry); kast(TU, 0, 0, z + s * .06, .05, 2.5, .03); kast(SK, 0, -1.2, z + s * .5, 2.4, 1.3, 1); K.pind(-1.2, s > 0 ? z : z - 1, 1.2, s > 0 ? z + 1 : z, .1); silt('VÕRU', 3.2, .9, 0, 3.6, z + s * .08, ry); }
      { const proovi = () => { const g = G(), n = o.uks = (o.uks || 0) + 1; g.say(g.P, ['lukus. ammu', 'kassa avaneb mitte kunagi', 'seest kostab tuvi'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'käisid Võru jaamas'); };
        tegu('uks', 0, 1.6, 'Proovi ust', proovi); tegu('uks2', 0, -14.6, 'Proovi ust', proovi); }
      { const x = -7.6; kast(0x6e6a66, x, -.2, .6, 2.2, 2, .25); silt('MÄLETAME\nküüditatuid\n1941 · 1949', 1.8, 1.3, x, 1.05, .74, 0, '#6e6a66', '#f4f0e8'); K.takista(x - 1.1, -1, .4, x + 1.1, 2, .75);
        const leek = K.mesh(new T.SphereGeometry(.05, 6, 4).scale(1, 1.8, 1), new T.MeshBasicMaterial({ color: 0xffc050 }), x, maa(x, 1.1) + .3, 1.1); K.lahti(leek); leek.visible = !!o.kyynal; kast(0x8a2430, x, maa(x, 1.1), 1.1, .18, .22, .18);
        tegu('malestus', x, 2, 'Seisa vaikselt', () => { const g = G(); leek.visible = true; g.say(g.P, 'vaikus', 2.6); if (!o.kyynal) { o.kyynal = 1; g.add(40, 'mälestasid'); } }, 1.3); }
      { const P = x => maa(x, -15.5); for (let x = -16; x < 16; x += 4) { const y = P(x + 2); K.box(x, y - .6, -17.4, x + 4, y + .12, -13.4, M((x / 4) & 1 ? 0x8f8a84 : 0x99948e), false); K.pind(x, -17.4, x + 4, -13.1, y + .12); }
        const py = x => P(x) + .12;
        K.asi('pink', 5.5, -14.2, PI, { y: py(5.5) }); K.asi('pink', 9, -14.2, PI, { y: py(9) });
        const x = 2.6, y = py(x), m = K.inimene({ x, z: -15, y, a: PI, nimi: 'ootaja Arvo', pose: 'seisab', jutt: ['rong tuleb. vist', 'ootan 2001. aasta märtsist', 'pilet on veel alles', 'kaubarong ei võta peale'], look: { top: 0x5a5648, hair: 0x8a8a84, age: 63 } });
        kast(0x6a4428, x + .5, y, -15, .55, .42, .22); kast(TU, x + .5, y + .42, -15, .18, .08, .05);
        const bx = -4, by = py(bx); kast(TU, bx, by, -14.2, .1, 2.6, .1); kast(TU, bx, by + 2.5, -14.45, .08, .08, .6); K.takista(bx - .1, by, -14.3, bx + .1, by + 2.6, -14.1);
        const kell = K.mesh(new T.SphereGeometry(.22, 10, 6, 0, PI * 2, 0, H2 * 1.1).scale(1, 1.25, 1), M(0xb08a38), bx, by + 2.15, -14.7); K.lahti(kell);
        const sx = -11, sy = py(sx); kast(VA, sx, sy, -16.6, .22, 5, .22, true); const tiib = new T.Group(); tiib.position.set(sx, sy + 4.7, -16.6); K.g.add(tiib); K.lahti(tiib); const ots = (c, u, w) => { const q = new T.Mesh(new T.BoxGeometry(w, .3, .08), M(c)); q.position.x = u; tiib.add(q); }; ots(0xb03030, .6, 1.2); ots(0xf0ece0, 1.35, .3);
        let loo = 0, ules = o.sema ? 1 : 0; tiib.rotation.z = ules * .75;
        K.tick((dt, t) => { tiib.rotation.z += (ules * .75 - tiib.rotation.z) * Math.min(1, dt * 4); if (loo > 0) { loo -= dt; kell.rotation.x = Math.sin(t * 8) * .5 * Math.min(1, loo); } });
        tegu('kell', bx, -15.4, 'Löö jaamakella', () => { const g = G(); loo = 2.5; g.fx?.('ring'); g.say(m, K.pick(['KAS NÜÜD', 'kolm lööki on väljumine', 'ära ärata jaamaülemat']), 2.4); if (!o.kell) { o.kell = 1; g.add(40, 'lõid jaamakella'); } }, 1.4, by);
        tegu('sema', sx + .2, -15.6, 'Tõmba semafori', () => { const g = G(); ules = 1 - ules; o.sema = ules; g.say(g.P, ules ? 'tee on vaba. rongile mitte' : 'seis. niikuinii seis', 2.4); if (!o.s1) { o.s1 = 1; g.add(30, 'juhtisid semaforit'); } }, 1.4, sy);
        tegu('rong', 12.5, -16.4, 'Vaata rööpaid', () => { const g = G(); g.say(g.P, K.pick(['ühel pool Valga, teisel Petseri', 'rohi kasvab. rong ei tule', 'kõrv vastu rööbast. vaikus']), 2.6); }, 1.4, py(12.5)); }
    },
    tapp: []
  });
}
