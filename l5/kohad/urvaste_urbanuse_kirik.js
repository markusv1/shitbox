// Urvaste St Urban's church: a long whitewashed three-aisle country church above the lake, red roofs, a low west tower with a green copper spire and a rooster; inside piers, the crucifixion on the altar wall and the organ. Frame: the west front, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, LU = 0xeeeade, KV = 0x9a9284, KT = 0x93402e, VASK = 0x4f8a74, KU = 0xc9a03a, TE = 0x2e3a48, PR = 0x6a4426, TUME = 0x3a2a1c;
  const abi = K => {
    const M = c => K.mat(c), B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
    const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, M(m)); };
    const kaar = (x, y, z, a, w, h, m, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = (u, v) => [x + u * c + d * s, y + v, z - u * s + d * c], l = [p(-w / 2, 0), p(w / 2, 0)]; for (let i = 0; i <= 8; i++) { const t = i / 8 * PI; l.push(p(Math.cos(t) * w / 2, h - w / 2 + Math.sin(t) * w / 2)); } tahk(m, ...l); };
    const aken = (x, y, z, a, w, h) => { kaar(x, y - .15, z, a, w + .35, h + .3, KV, .03); kaar(x, y, z, a, w, h, TE, .06); const c = Math.cos(a), s = Math.sin(a); for (const [v, uw, vh] of [[0, .07, h - .1], [h * .35, w, .07], [h * .65, w, .07]]) tahk(LU, [x - uw / 2 * c + .09 * s, y + v, z + uw / 2 * s + .09 * c], [x + uw / 2 * c + .09 * s, y + v, z - uw / 2 * s + .09 * c], [x + uw / 2 * c + .09 * s, y + v + vh, z - uw / 2 * s + .09 * c], [x - uw / 2 * c + .09 * s, y + v + vh, z + uw / 2 * s + .09 * c]); };
    const viil = (x0, x1, z0, z1, y, h) => { const m = (x0 + x1) / 2; tahk(KT, [x1 + .4, y - .2, z1], [x1 + .4, y - .2, z0], [m, y + h, z0], [m, y + h, z1]); tahk(KT, [x0 - .4, y - .2, z0], [x0 - .4, y - .2, z1], [m, y + h, z1], [m, y + h, z0]); tahk(LU, [x0, y, z1 - .04], [x1, y, z1 - .04], [m, y + h - .12, z1 - .04]); tahk(LU, [x1, y, z0 + .04], [x0, y, z0 + .04], [m, y + h - .12, z0 + .04]); };
    const kiiver = () => { const q = (r, y) => [0, 1, 2, 3].map(i => { const a = PI / 4 + i * H2; return [Math.sin(a) * r, y, -3.7 + Math.cos(a) * r]; }), o = q(5.5, 19.5), v = q(2.6, 22.4), w = q(.15, 31); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; tahk(VASK, o[i], o[j], v[j], v[i]); tahk(VASK, v[i], v[j], w[j], w[i]); } };
    return { M, B, tahk, kaar, aken, viil, kiiver };
  };
  Koht({
    id: 'urvaste_urbanuse_kirik', nimi: 'Urvaste kirik', x: 108741.15, z: 166404.65, a: -1.098, r: 60, kaugus: 800, etak: [376964], takso: [108712.6, 166426, -2.46], tapp: [],
    valis(K) {
      const { M, B, tahk, kaar, aken, viil, kiiver } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      B(-8.3, -3, -33, 8.3, 6, -.1, LU); B(-8.3, -3, -39.5, 3.2, 6, -33, LU);
      B(-4.6, 6, -33, 4.6, 9, -7.2, LU); viil(-4.6, 4.6, -33, -7.2, 9, 4.6); viil(-8.3, 3.2, -39.5, -33, 6, 4.6);
      for (const s of [-1, 1]) { const q = [[s * 8.7, 5.85, -.1], [s * 8.7, 5.85, -33], [s * 4.4, 8.9, -33], [s * 4.4, 8.9, -.1]]; tahk(KT, ...(s > 0 ? q : q.reverse())); tahk(LU, ...(s > 0 ? [[4.5, 6, -.12], [8.3, 6, -.12], [4.5, 8.75, -.12]] : [[-8.3, 6, -.12], [-4.5, 6, -.12], [-4.5, 8.75, -.12]])); tahk(LU, ...(s > 0 ? [[8.3, 6, -32.96], [4.5, 6, -32.96], [4.5, 8.75, -32.96]] : [[-4.5, 6, -32.96], [-8.3, 6, -32.96], [-4.5, 8.75, -32.96]])); }
      B(-3.9, -3, -7.6, 3.9, 19, 0, LU); for (const y of [9.6, 15, 19]) B(-4.1, y, -7.8, 4.1, y + .35, .2, KV);
      for (const [x0, z0, x1, z1] of [[-8.38, -33, 8.38, -.02], [-8.38, -39.58, 3.28, -33]]) B(x0, -3, z0, x1, .7, z1, KV);
      for (const [x, z, a] of [[0, 0, 0], [3.9, -3.8, H2], [-3.9, -3.8, -H2], [0, -7.6, PI]]) { aken(x, 15.9, z, a, 1.2, 2.6); kaar(x + Math.sin(a) * .02, 12, z + Math.cos(a) * .02, a, 1.5, 1.5, TE); }
      kiiver(); B(-.05, 31, -3.75, .05, 32.6, -3.65, KU); tahk(KU, [-.5, 32.2, -3.7], [.1, 32.1, -3.7], [.55, 32.5, -3.7], [.45, 32.95, -3.7], [.15, 32.55, -3.7], [-.45, 32.85, -3.7]); tahk(KU, [.1, 32.1, -3.71], [-.5, 32.2, -3.71], [-.45, 32.85, -3.71], [.15, 32.55, -3.71], [.45, 32.95, -3.71], [.55, 32.5, -3.71]);
      for (const z of [-12, -16.6, -21.2, -25.8, -30.4]) { aken(8.3, 1.6, z, H2, 1.3, 3.4); aken(-8.3, 1.6, z, -H2, 1.3, 3.4); for (const s of [-1, 1]) aken(s * 4.6, 7.2, z, s * H2, .7, 1.2); }
      for (const z of [-7.5, -14.3, -23.5, -32.6]) for (const s of [-1, 1]) if (s < 0 ? z != -7.5 : true) B(s * 8.3 - .35, -3, z - .4, s * 8.3 + .35, 4.6, z + .4, KV);
      aken(-2.5, 1.6, -39.5, PI, 1.2, 3.2); aken(.9, 1.6, -39.5, PI, 1.2, 3.2); for (const x of [-6.1, 6.1]) aken(x, 1.8, 0, 0, 1.2, 2.8); aken(0, 5.4, 0, 0, 1.6, 2.6);
      const yt = maa(0, .8), ys = maa(-9.2, -9.8);
      for (const [w, h, c, d] of [[3, 4.2, KV, .03], [2.4, 3.8, LU, .06], [1.9, 3.3, TUME, .09]]) kaar(0, yt, 0, 0, w, h, c, d); B(-.03, yt, .09, .03, yt + 2.9, .12, PR);
      B(-1.4, -3, 0, 1.4, yt + .06, 1.3, KV); K.pind(-1.4, -.1, 1.4, 1.3, yt + .06);
      for (const [w, h, c, d] of [[2.2, 3.2, KV, .03], [1.5, 2.8, TUME, .06]]) kaar(-8.3, ys, -9.8, -H2, w, h, c, d);
      B(-9.6, -3, -10.9, -8.3, ys + .06, -8.7, KV); K.pind(-9.6, -10.9, -8.3, -8.7, ys + .06);
      for (const [x0, z0, x1, z1] of [[-8.3, -33, 8.3, -.1], [-8.3, -39.5, 3.2, -33], [-3.9, -7.6, 3.9, 0]]) K.takista(x0, -3, z0, x1, 9, z1);
      K.uks(0, .4, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2, y: yt });
      K.uks(-8.6, -9.8, -H2, { to: 'kirik', label: 'Astu külguksest', w: 1.6, y: ys });
      for (let z = 1.3; z < 9; z += 1.5) tahk(0xb0a690, [-1.1, maa(-1.1, z + 1.5) + .04, z + 1.5], [1.1, maa(1.1, z + 1.5) + .04, z + 1.5], [1.1, maa(1.1, z) + .04, z], [-1.1, maa(-1.1, z) + .04, z]);
      for (const x of [-5, 5]) { const h = maa(x, 6); B(x - 1, h + .4, 5.75, x + 1, h + .48, 6.2, PR); B(x - 1, h + .6, 6.2, x + 1, h + .95, 6.28, PR); for (const u of [-.9, .8]) B(x + u, h - .3, 5.8, x + u + .1, h + .42, 6.15, TUME); K.takista(x - 1, h - .5, 5.75, x + 1, h + .45, 6.3); K.iste(x, 6, PI, { h: .48, y: h }); }
      K.tegu({ id: 'kukk', x: 2.8, z: 8, y: maa(2.8, 8), r: 1.6, label: 'Vaata tornikukke', fn: () => { const n = o.kukk = (o.kukk || 0) + 1; G().say(G().P, ['kukk vaatab järve poole', 'roheline kiiver, kuldne kukk', 'ta ei kire. hea'][(n - 1) % 3], 2.4); if (n == 1) G().add(30, 'leidsid Urvaste kuke'); } });
      K.tegu({ id: 'org', x: -5, z: 8, y: maa(-5, 8), r: 1.6, label: 'Hinga oruõhku', fn: () => G().say(G().P, ['Uhtjärv on all orus', 'vaikne nagu pühapäev'][(o.org = (o.org || 0) + 1) % 2], 2.4) });
    },
    kauge(K) { const { B, viil, kiiver } = abi(K); B(-8.3, 0, -33, 8.3, 6, 0, LU); B(-8.3, 0, -39.5, 3.2, 6, -33, LU); B(-4.6, 6, -33, 4.6, 9, -7, LU); viil(-4.6, 4.6, -33, -7, 9, 4.6); B(-3.9, 0, -7.6, 3.9, 19.5, 0, LU); kiiver(); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const { M, B, tahk, kaar, aken } = abi(K), G = () => K.G, o = K.o, x0 = -7.8, x1 = 7.8, z0 = -32.6, z1 = -.6, h = 9;
        const ytle = (id, l, who) => { const n = o[id] = (o[id] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.6); return n; };
        const punkt = (id, p, mis) => { if (!o['p_' + id]) { o['p_' + id] = 1; G().add(p, mis); } };
        const tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        K.pind(x0, z0, x1, z1, 0); B(x0, -.08, z0, x1, -.01, z1, 0x9a9488); B(-1, -.01, -26.6, 1, .012, z1, 0x8a2a2a); for (const x of [-.75, 0, .75]) B(x - .08, .012, -26.6, x + .08, .02, z1, x ? 0xe8c860 : 0x2a4a6a);
        for (const [a, b, c, d] of [[x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1], [x0 - .3, z0 - .3, x1 + .3, z0], [x0 - .3, z1, x1 + .3, z1 + .3]]) B(a, 0, b, c, h, d, LU, true);
        B(x0, h, z0, x1, h + .1, z1, 0xdcd4c0);
        for (const x of [-3.9, 3.9]) { for (const z of [-7.5, -13, -18.5, -24]) { B(x - .45, 0, z - .45, x + .45, 4.6, z + .45, LU, true); B(x - .55, 4.3, z - .55, x + .55, 4.6, z + .55, KV); } B(x - .35, 6.6, z0, x + .35, h, z1, LU);
          for (const [a, b] of [[z1, -7.5], [-7.5, -13], [-13, -18.5], [-18.5, -24], [-24, z0]]) { const m = (a + b) / 2, l = Math.abs(a - b) / 2; for (const d of [-.36, .36]) { const p = (z, y) => [x + d, y, z]; for (const [za, zb] of [[a, m], [b, m]]) { const q = [p(za, 4.6), p(za + (zb - za) * .35, 5.7), p(zb, 6.3), p(zb, 6.62), p(za, 6.62)]; tahk(LU, ...q); tahk(LU, ...q.slice().reverse()); } } } }
        for (const z of [-4, -10, -16, -22, -28]) for (const s of [-1, 1]) { kaar(s * 7.79, 1.7, z, -s * H2, 1.6, 4, KV, .01); kaar(s * 7.79, 1.85, z, -s * H2, 1.25, 3.7, 0xa8c4dc, .03); }
        B(-1, 0, z1 - .04, 1, 3, z1, PR); K.uks(0, -.8, PI, { to: null, label: 'Mine välja', w: 2 });
        B(x0, 0, -10.6, x0 + .04, 2.8, -9, PR); K.uks(x0 + .2, -9.8, H2, { to: null, label: 'Mine külguksest', w: 1.4 });
        const pk = []; for (let i = 0; i < 10; i++) for (const s of [-1, 1]) pk.push([s * 2.25, -9.5 - i * 1.55, PI]); K.kobar('kirikupink', pk, { w: 2.2, col: 0xd8d0bc });
        K.pind(x0, z0, x1, -26.6, .2); B(x0, 0, z0, x1, .2, -26.6, 0xc4bcac);
        B(-1.5, .2, z0 + .5, 1.5, 1.3, z0 + 1.4, LU, true); B(-1.55, 1.3, z0 + .45, 1.55, 1.38, z0 + 1.45, 0x6a1a20);
        B(-1.7, 1.4, z0, 1.7, 6, z0 + .15, TUME); tahk(KU, [-1.8, 6, z0 + .16], [1.8, 6, z0 + .16], [0, 7.6, z0 + .16]); B(-1.45, 1.65, z0 + .15, 1.45, 5.8, z0 + .18, 0x3a4060); B(-1.45, 1.65, z0 + .18, 1.45, 2.4, z0 + .19, 0x3a2e20);
        B(-.12, 1.8, z0 + .19, .12, 5.4, z0 + .22, PR); B(-1.05, 4.5, z0 + .19, 1.05, 4.72, z0 + .22, PR); B(-.14, 2.9, z0 + .22, .14, 4.5, z0 + .26, 0xe0c0a0); B(-.95, 4.5, z0 + .22, .95, 4.66, z0 + .25, 0xe0c0a0); K.mesh(new T.SphereGeometry(.2, 8, 6), M(0xe0c0a0), .05, 4.8, z0 + .28); B(-.18, 3.2, z0 + .26, .18, 3.55, z0 + .29, LU);
        for (const s of [-1, 1]) { aken(s * 4.6, 2, z0 + .01, 0, 1.2, 4); B(s * 1.15 - .04, 1.38, z0 + .9, s * 1.15 + .04, 1.9, z0 + .98, KU); B(s * 1.15 - .025, 1.9, z0 + .915, s * 1.15 + .025, 2.02, z0 + .965, 0xffd060); }
        B(-4.8, .2, -26, -3.4, 2.3, -24.6, PR, true); B(-4.95, 2.3, -26.15, -3.25, 2.45, -24.45, TUME);
        B(3.2, .2, -28.3, 3.9, 1.1, -27.6, KV, true); K.mesh(new T.CylinderGeometry(.42, .16, .28, 10), M(LU), 3.55, 1.24, -27.95);
        const Y = 4.4; B(x0, Y - .25, -5, x1, Y, z1, 0xd8d0bc); B(x0, Y, -5.1, x1, Y + .9, -4.95, LU); for (const x of [-6, -2.2, 2.2, 6]) { B(x - .14, 0, -4.9, x + .14, Y - .25, -4.62, LU); K.ring(x, -4.76, .2, 0, 3); }
        B(-2.8, Y, -2, 2.8, Y + 1.2, z1, LU); for (let i = 0; i < 25; i++) { const x = -2.4 + i * .2, u = Math.abs(i - 12); B(x - .06, Y + 1.2, -1.7, x + .06, Y + 1.5 + (u % 8 < 4 ? 8 - u % 8 : u % 8) * .28, -1.55, 0xc4ccd2); } for (const x of [-2.7, 2.7, 0]) B(x - .15, Y + 1.2, -1.8, x + .15, Y + 4.1, -1.4, LU);
        for (const z of [-14, -22]) { B(-.02, 6.4, z - .02, .02, h, z + .02, TUME); K.asi('kroonlyhter', 0, z, 0, { y: 5.1 }); }
        const opet = K.inimene({ x: 2.4, z: -28.6, y: .2, a: -.3, nimi: 'õpetaja Jaan', pose: 'seisab', jutt: ['kirik on kolmelööviline, maal haruldus', 'kiriku nimi tuleb paavst Urbanusest', 'orel on 1938. aastast', 'vanasti löödi ka tornist välku'], look: { top: 0x141418, hair: 0x8a8078, age: 56, glasses: 1 } });
        K.inimene({ x: -2.6, z: -12.6, a: PI, nimi: 'memm Hilja', pose: 'istub', jutt: ['ma koon vaibale lisa', 'need triibud on meie seelikult', 'torn on viies. neli läks tules', 'ära kolista'], look: { top: 0x5a2a3a, hair: 0xe4e4e4, female: 1, age: 84, glasses: 1 } });
        tegu('maal', 0, -29.4, 'Vaata altarimaali', () => { ytle('maal', ['Kristus ristil. vaikne', 'maalis tisler, ja hästi', 'siin ei taha valjult rääkida']); punkt('maal', 50, 'vaatasid Urvaste altarimaali'); }, 1.6, .2);
        tegu('kuunal', 1.6, -30.4, 'Süüta küünal', () => { ytle('kuunal', ['sõprade eest', 'et auto veel käiks', 'vaikselt']); punkt('kuunal', 40, 'süütasid küünla'); }, 1.3, .2);
        tegu('orel', 0, -6, 'Palu orelit', () => { const g = G(); for (const s of [0, 1.4, 2.8]) g.hiljem?.(s, () => g.varu?.helid?.mangi('orel', g.P?.p?.x, g.P?.p?.z, .8)); ytle('orel', ['DUUUM. aknad värisesid', 'kakskümmend kuus registrit, kõik tööl', 'memm nuttis natuke'], opet); punkt('orel', 60, 'kuulasid Urvaste orelit'); });
        tegu('laul', 0, -20, 'Laula kaasa', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'LAA LAA', 2); g.hiljem?.(2.2, () => g.say(opet, K.pick(['südamest tuli', 'järgmine kord õiges helistikus', 'aitäh, piisab']), 2.4)); });
        tegu('ristimisvaagen', 2.2, -27.6, 'Vaata ristimiskivi', () => ytle('kivi', ['siin on terve kihelkond ristitud', 'vesi on külm', 'Boge küsis, kas tohib juua. ei']), 1.4, .2);
        K.valgus(0, 6, -10, 0xfff0d4, 13, 20); K.valgus(0, 6, -20, 0xfff0d4, 13, 20); K.valgus(0, 5, -30, 0xffe6bc, 9, 13);
      } }
    }
  });
}
