// Pühajärve rand (Otepää): liivarand, ujumissild, riietuskabiinid, vetelvalve tool, kiosk, võrkpall ja sõudepaat. Raam: rannariba, +z lõunasse järve poole, +x itta.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 103450, Z0 = 151550, VESI = 115.6;
  const PU = 0x9a7650, TU = 0x54381f, VA = 0xf4f2ea, PN = 0xc0392b, SI = 0x2a6fb0, KO = 0xe8c030;
  const maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
  Koht({
    id: 'otepaa_puhajarv', nimi: 'Pühajärve rand', x: X0, z: Z0, a: 0, r: 60, kaugus: 350, jata: true, takso: [103439.4, 151553.3, 1.57],
    valis(K) {
      const g = () => K.G, o = K.o, vy = VESI - World.ground(X0, Z0), b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      const q = [];
      for (let x = -34; x < 34; x += 4) for (let z = -2; z < 14; z += 2) { const p = (u, v) => [u, maa(u, v) + .05, v], a = p(x, z + 2), c = p(x + 4, z + 2), d = p(x + 4, z), e = p(x, z); q.push(...a, ...c, ...d, ...a, ...d, ...e); }
      { const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(q, 3)); G.computeVertexNormals(); K.mesh(G, K.mat(0xe2cd96)); }
      const dy = vy + .35, d0 = maa(0, 5) + .05;
      for (let z = 5; z < 34; z += .7) { const y = z < 10 ? d0 + (dy - d0) * (z - 4.7) / 5.3 : dy; b(-1.3, y - .1, z, 1.3, y, z + .64, z % 1.4 < .7 ? PU : 0x8a6844); }
      b(-7, dy - .1, 30, -1.3, dy, 34, PU);
      K.pind(-1.3, 5, 1.3, 10, (x, z) => d0 + (dy - d0) * (z - 5) / 5); K.pind(-1.3, 10, 1.3, 34, dy); K.pind(-7, 30, -1.3, 34, dy);
      for (let z = 9; z <= 34; z += 4) for (const x of [-1.25, 1.25]) b(x - .09, vy - 2, z - .09, x + .09, dy + (z > 9 ? .9 : 0), z + .09, TU);
      for (const [x0, z0, x1, z1] of [[1.2, 11, 1.3, 34], [-1.3, 11, -1.2, 30], [-7, 33.9, -.8, 34], [-7, 30, -6.9, 34], [-7, 30, -1.3, 30.1], [.8, 33.9, 1.3, 34]]) { b(x0, dy + .8, z0, x1, dy + .9, z1, TU); K.takista(x0, dy - .3, z0, x1, dy + 1, z1); }
      b(-7.3, vy - 1, 32, -7.1, dy + 2, 32.2, VA); { const s = K.silt('SÜGAV 3 m', 1.4, .4, { bg: '#2a6fb0' }); s.position.set(-4, dy + .55, 33.85); s.rotation.y = PI; }
      { const r = K.mesh(new T.TorusGeometry(.32, .09, 6, 14), K.mat(PN), 1.1, dy + .55, 24); r.rotation.y = H2; }
      for (const [x, c] of [[-16, SI], [-13.6, PN]]) {
        const y = maa(x, -4);
        for (const [x0, z0, x1, z1] of [[x - 1, -5, x - .9, -3], [x + .9, -5, x + 1, -3], [x - 1, -5, x + 1, -4.9]]) b(x0, y - .2, z0, x1, y + 2.1, z1, c, true);
        for (let i = -.9; i < 1; i += .6) b(x + i, y + .15, -5.03, x + i + .3, y + 2.1, -5, VA);
        b(x - 1.15, y + 2.1, -5.15, x + 1.15, y + 2.25, -2.85, VA);
      }
      K.tegu({ id: 'kabiin', x: -15.8, z: -3.6, y: maa(-16, -3.6), r: 1.3, label: 'Pane ujumispüksid', fn: () => { g().say(g().P, K.pick(['triibulised, muidugi', 'need kahanesid talvega', 'tagurpidi, aga ujub']), 2.4); if (!o.puksid) { o.puksid = 1; g().add(30, 'vahetasid püksid'); } } });
      { const x = 11, z = 5, y = maa(x, z); for (const [dx, dz] of [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]]) b(x + dx - .08, y - .4, z + dz - .08, x + dx + .08, y + 2, z + dz + .08, VA, true); b(x - .9, y + 2, z - .9, x + .9, y + 2.12, z + .9, PN); b(x - .9, y + 2.12, z - .9, x + .9, y + 3, z - .8, PN); for (let i = 1; i < 6; i++) b(x - .4, y + i * .33, z - 1.05 + i * .02, x + .4, y + i * .33 + .06, z - .9, VA);
        const v = K.inimene({ x, z, y: y + 2.12 - .45, a: 0, nimi: 'vetelvalvur Kärt', pose: 'istub', jutt: ['poi taha ei uju', 'vesi on soe, kui valetada', 'purjus peaga vette ei lähe. mina vaatan', 'ma näen kõike, ka seda püksivärki', 'Pühajärv puhastab, räägitakse'], look: { top: 0xd8302a, hair: 0xd8b060, age: 24, female: 1 } });
        K.tegu({ id: 'valve', x: x - 1.8, z, y, r: 1.4, label: 'Küsi vee temperatuuri', fn: () => g().say(v, K.pick(['kaks kraadi. naudi', 'jalaga katsudes: ei', 'eile oli külmem', 'saunast tulles on paras']), 2.4) }); }
      { const x = -24, z = -3, y = maa(x, z); b(x - 1.8, y - .3, z - 1.6, x + 1.8, y + 1.05, z + 1.2, KO, true); b(x - 1.8, y + 1.05, z - 1.6, x + 1.8, y + 2.7, z - 1.4, KO, true); for (const s of [-1.8, 1.65]) b(x + s, y + 1.05, z - 1.4, x + s + .15, y + 2.7, z + 1.2, KO, true); for (let i = 0; i < 8; i++) b(x - 2 + i * .5, y + 2.7, z - 1.8, x - 1.5 + i * .5, y + 2.85, z + 1.8, i % 2 ? VA : PN); b(x - 1.9, y + 1.05, z + 1.2, x + 1.9, y + 1.12, z + 1.55, TU);
        const s = K.silt('RANNAPUTKA\njäätis · õlu · suitsukala', 3.2, .7, { bg: '#f1ead8', fg: '#1d3557' }); s.position.set(x, y + 3.2, z + 1.82);
        K.inimene({ x, z: z - .3, y, a: 0, nimi: 'putkapidaja Malle', pose: 'seisab', jutt: ['jäätis sulab, otsusta', 'suitsukala on hommikune', 'peenraha on teretulnud', 'eelmine suvi oli pikem'], look: { top: 0x3a7a6a, hair: 0x9a4a2a, age: 52, female: 1 } });
        K.tegu({ id: 'olu', x: x - .9, z: z + 2.2, y, r: 1.2, label: 'Osta õlu (3 €)', fn: () => { if (!g().maksa?.(3)) return g().say(g().P, 'raha on otsas', 2); g().take('beer'); } });
        K.tegu({ id: 'jaatis', x: x + .9, z: z + 2.2, y, r: 1.2, label: 'Osta jäätis (2 €)', fn: () => { if (!g().maksa?.(2)) return g().say(g().P, 'raha on otsas', 2); g().fx?.('gulp'); g().say(g().P, K.pick(['aju külmus', 'vanilje nagu lapsena', 'detsembris on see julge']), 2.4); if (!o.jaatis) { o.jaatis = 1; g().add(30, 'sõid jäätist rannas'); } } }); }
      { const s = K.silt('PÜHAJÄRVE RAND', 3.4, .7, { bg: '#1d3557' }), y = maa(5, -6); for (const x of [3.5, 6.5]) b(x - .07, y - .4, -6.07, x + .07, y + 2.2, -5.93, TU, true); s.position.set(5, y + 2.5, -5.95); const t = K.silt('PÜHAJÄRVE RAND', 3.4, .7, { bg: '#1d3557' }); t.position.set(5, y + 2.5, -6.05); t.rotation.y = PI; }
      for (const x of [-7, 7, 18]) { const y = maa(x, -3); K.asi('pink', x, -3, 0, { y }); K.iste(x, -3, 0, { h: .45, y }); }
      const rand = (x, z, c) => { const y = maa(x, z); b(x - .55, y - .05, z - 1, x + .55, y + .1, z + 1, c); b(x - .55, y + .1, z - .5, x + .55, y + .12, z - .2, VA); return y; };
      { const y = rand(-9, 3, PN); rand(-6.5, 2.6, SI); rand(16, 3.4, 0x3a9a5a);
        K.tegu({ id: 'peesita', x: -9, z: 3, y, r: 1.3, label: 'Peesita rätikul', on: () => !g().P.sc, fn: () => { const G = g(), [X, Z] = K.linna(-9, 3), Y = K.raam.y + y; G.P.sc = { x: X, y: Y, z: Z, face: PI, cam: [.7, .6, 4], out: [X, Y, Z, 0], pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .18, .85); for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(-3, 0, s * .5); a.userData.k.rotation.x = -1; } } }; G.say(G.P, K.pick(['suvi on peas', 'päevitan läbi pilvede', 'ära äratage']), 2.4); if (!o.peesit) { o.peesit = 1; G.add(40, 'peesitasid Pühajärve ääres'); } } });
        K.tegu({ id: 'tousen', sc: 1, x: -9, z: 3, y, r: 2.5, label: 'Aitab peesitamisest', on: () => !!g().P.sc && !g().P.sc.vaade, fn: () => { const G = g(), s = G.P.sc; if (!s) return; G.P.sc = null; G.P.p.set(s.out[0], s.out[1], s.out[2]); G.P.v.set(0, 0, 0); } }); }
      const pall = K.mesh(K.sph(.16), K.mat(VA), 22, maa(22, 2) + .16, 2); K.lahti(pall);
      { for (const x of [18.5, 25.5]) { const y = maa(x, 3); b(x - .07, y - .4, 2.93, x + .07, y + 2.45, 3.07, 0x9aa0a6, true); } const y = maa(22, 3); for (const dy2 of [1.6, 1.9, 2.2, 2.4]) b(18.5, y + dy2, 2.99, 25.5, y + dy2 + .025, 3.01, dy2 == 2.4 ? VA : 0x30343a); for (let x = 19; x < 25.5; x += .5) b(x, y + 1.6, 2.99, x + .02, y + 2.4, 3.01, 0x30343a); }
      let look = null;
      K.tegu({ id: 'palli', x: 22, z: 1.4, y: maa(22, 1.4), r: 1.6, label: 'Löö palli', fn: () => { if (look) return; look = { t: 0, x: 19.5 + K.rnd() * 5, z: 4.6 + K.rnd() * 3.5 }; const n = o.palli = (o.palli || 0) + 1; g().say(g().P, K.pick(['SERV', 'HOPP', 'MINU OMA', 'auti oli küll']), 1.8); if (n == 5) g().add(60, 'tegid viis servi'); } });
      let ball = [22, 2];
      K.tick(dt => { if (!look) return; look.t = Math.min(1, look.t + dt * .7); const t = look.t, x = ball[0] + (look.x - ball[0]) * t, z = ball[1] + (look.z - ball[1]) * t; pall.position.set(x, maa(x, z) + .16 + Math.sin(t * PI) * 4, z); if (t == 1) { ball = [look.x, look.z]; if (ball[1] > 4) ball = [22, 2]; pall.position.set(ball[0], maa(...ball) + .16, ball[1]); look = null; } });
      const paat = new T.Group(); K.mesh(new T.BoxGeometry(1.3, .12, 2.8), K.mat(PN), 0, 0, 0, paat); for (const s of [-.65, .65]) K.mesh(new T.BoxGeometry(.1, .4, 2.8), K.mat(PN), s, .2, 0, paat); for (const s of [-1.4, 1.4]) K.mesh(new T.BoxGeometry(1.3, .4, .1), K.mat(PN), 0, .2, s, paat); K.mesh(new T.BoxGeometry(1.3, .08, .35), K.mat(PU), 0, .3, -.2, paat);
      const aerud = [-1, 1].map(s => { const a = new T.Group(); K.mesh(new T.BoxGeometry(1.7, .06, .06), K.mat(PU), s * .7, 0, 0, a); K.mesh(new T.BoxGeometry(.4, .03, .18), K.mat(PU), s * 1.6, 0, 0, a); a.position.set(s * .65, .45, 0); paat.add(a); return a; });
      const PX = 4, PZ = 23; paat.position.set(PX, vy + .1, PZ); K.g.add(paat); K.lahti(paat);
      let ujub = null, soit = null;
      const pane = (s, x, y, z) => { const [X, Z] = K.linna(x, z); s.x = X; s.y = K.raam.y + y; s.z = Z; };
      const kuivale = () => { const G = g(), s = G.P.sc; if (!s) return; G.P.sc = null; G.P.p.set(s.out[0], s.out[1], s.out[2]); G.P.v.set(0, 0, 0); G.P.face = G.cv.yaw = PI; };
      K.tick((dt, t) => {
        const G = g(); paat.position.y = vy + .1 + Math.sin(t * 1.4) * .03;
        if (ujub) { if (G.P.sc !== ujub.s) { ujub = null; return; } const u = ujub.t += dt, s = ujub.s;
          if (u < .9) { const k = u / .9; pane(s, -3, dy + (vy - .2 - dy) * k + Math.sin(k * PI) * 1.4, 34 + 3 * k); ujub.k = k * H2; s.face = 0; }
          else { const q = (u - .9) * .42, x = -3 - Math.sin(q) * 7 * Math.min(1, q), z = 37 + (1 - Math.cos(q)) * 6; pane(s, x, vy - .08 + Math.sin(u * 5) * .05, z); ujub.k = H2; s.face = -q; if (q > 2 * PI) { ujub = null; G.say(G.P, K.pick(['BRRR', 'MÕNUS', 'olen nagu uus', 'ma ei tunne varbaid']), 2.4); kuivale(); if (!o.ujus) { o.ujus = 1; G.add(120, 'ujusid Pühajärves'); } } } }
        if (soit) { if (G.P.sc !== soit.s) { soit = null; paat.position.set(PX, vy + .1, PZ); paat.rotation.y = 0; return; } const u = soit.t += dt, q = u * .2, x = PX + (1 - Math.cos(q)) * 14, z = PZ + Math.sin(q) * 22, a = Math.atan2(Math.sin(q) * 14, Math.cos(q) * 22);
          paat.position.set(x, paat.position.y, z); paat.rotation.y = a; pane(soit.s, x - Math.sin(a) * .2, vy + .35, z - Math.cos(a) * .2); soit.s.face = a; for (const [i, e] of aerud.entries()) e.rotation.set(0, Math.sin(u * 2.4) * .5 * (i ? 1 : -1), Math.cos(u * 2.4) * .2 * (i ? -1 : 1));
          if (q > 2 * PI) { soit = null; paat.position.set(PX, vy + .1, PZ); paat.rotation.y = 0; G.say(G.P, 'tagasi ka jõudsin', 2.4); kuivale(); if (!o.soit) { o.soit = 1; G.add(100, 'tegid järvel tiiru'); } } }
      });
      K.tegu({ id: 'uju', x: 0, z: 33.2, y: dy, r: 1.6, label: 'Tee pommi', on: () => !g().P.sc, fn: () => { const G = g(), [ox, oz] = K.linna(0, 31.5); const s = { x: 0, y: 0, z: 0, face: 0, cam: [PI + .3, .4, 7], out: [ox, K.raam.y + dy, oz, PI], pose: (m, t) => { const k = ujub?.k || 0; m.body.rotation.x = k; m.body.position.y = .1; for (const [a, i] of [[m.armL, 0], [m.armR, PI]]) { a.rotation.set(-1.6 + Math.sin(t * 5 + i) * 1.5, 0, 0); a.userData.k.rotation.x = -.2; } m.legL.rotation.x = Math.sin(t * 9) * .35; m.legR.rotation.x = -Math.sin(t * 9) * .35; } }; pane(s, -3, dy, 34); ujub = { s, t: 0, k: 0 }; G.P.sc = s; G.say(G.P, 'POOOMM', 1.4); } });
      K.tegu({ id: 'kaldale', sc: 1, x: -3, z: 40, y: vy, r: 40, label: 'Roni kaldale', on: () => !!ujub || !!soit, fn: () => { ujub = soit = null; paat.position.set(PX, vy + .1, PZ); paat.rotation.y = 0; kuivale(); } });
      K.tegu({ id: 'paat', x: 1, z: 23, y: dy, r: 1.5, label: 'Sõida paadiga (2 €)', on: () => !g().P.sc, fn: () => { const G = g(); if (!G.maksa?.(2)) return G.say(G.P, 'raha on otsas', 2); const [ox, oz] = K.linna(0, 23); const s = { x: 0, y: 0, z: 0, face: 0, cam: [PI + .4, .35, 7], out: [ox, K.raam.y + dy, oz, PI], pose: (m, t) => { G.sit(m, t, 1); for (const a of [m.armL, m.armR]) { a.rotation.x = -1.1 + Math.sin(t * 2.4) * .5; a.userData.k.rotation.x = -.4; } } }; pane(s, PX, vy + .35, PZ); soit = { s, t: 0 }; G.P.sc = s; G.say(G.P, 'aerud on märjad juba', 2.2); } });
      K.inimene({ x: -.8, z: 20, y: dy, a: H2, nimi: 'kalamees Juhan', pose: 'seisab', jutt: ['tasem, kalad kuulevad', 'see paat on kahe euro eest', 'haug oli nii pikk, ei usu', 'järve keegi kunagi ära ei needis. või needis', 'silla otsas saab vette hüpata'], look: { top: 0x4a5a30, hair: 0x9a9a9a, age: 66 } });
    }
  });
}
