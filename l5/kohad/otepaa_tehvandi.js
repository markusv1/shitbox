// Tehvandi K90 hüppemägi (Otepää): betoontorn vaateplatvormi ja liftiga, hoovõtutee, maandumisnõlv kohtunikutorniga; platvormilt saab ise hüpata. Raam: torn alguses, +z mäest alla, +x põhja.
{
  const T = THREE, PI = Math.PI, X0 = 106516, Z0 = 151035.3, A = 1.81, H = 34, ZT = 88;
  const BE = 0xbdbbb4, TU = 0x8a8a86, VA = 0xeceeee, RO = 0x4f9a58, KL = 0x6fa8c8, PU = 0xc0392b, SI = 0x2b5aa0, MU = 0x26282c, PT = 0x8a6a44;
  const maa = (x, z) => World.ground(X0 + x * Math.cos(A) + z * Math.sin(A), Z0 - x * Math.sin(A) + z * Math.cos(A)) - World.ground(X0, Z0);
  const Pliiats = K => {
    const B = new Map(), nel = (c, a, b, d, e) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d, ...a, ...d, ...e); };
    return { nel, kaks(c, a, b, d, e) { nel(c, a, b, d, e); nel(c, e, d, b, a); }, lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } } };
  };
  const rada = z => { const yT = maa(0, ZT) + 3, u = Math.min(1, Math.max(0, (z - 5) / (ZT - 5))), b = 35 - yT - 16; return yT + 16 * (1 - u) + b * (1 - u) ** 2; };
  const all = z => maa(0, z) + .35;
  const hype = (K, P, taie) => {
    const n = taie ? 18 : 5;
    for (let i = 0; i < n; i++) {
      const za = 5 + (ZT - 5) * i / n, zb = 5 + (ZT - 5) * (i + 1) / n, ya = rada(za), yb = rada(zb);
      P.kaks(VA, [-1.6, yb, zb], [1.6, yb, zb], [1.6, ya, za], [-1.6, ya, za]);
      for (const s of [-1, 1]) P.kaks(BE, [s * 2.2, yb - 1.4, zb], [s * 2.2, ya - 1.4, za], [s * 2.2, ya + .7, za], [s * 2.2, yb + .7, zb]);
      P.nel(TU, [2.2, yb - 1.4, zb], [-2.2, yb - 1.4, zb], [-2.2, ya - 1.4, za], [2.2, ya - 1.4, za]);
      if (taie) for (const s of [-.45, .45]) P.nel(0x3a5a80, [s - .1, yb + .03, zb], [s + .1, yb + .03, zb], [s + .1, ya + .03, za], [s - .1, ya + .03, za]);
    }
    for (const z of taie ? [24, 46, 68, 85] : [46]) { const y = rada(z) - 1.3, g = maa(0, z) - 1; if (y - g > 1) K.box(-.9, g, z - .8, .9, y, z + .8, K.mat(BE), taie); }
    const m = taie ? 26 : 4;
    for (let i = 0; i < m; i++) {
      const za = ZT + 2 + 182 * i / m, zb = ZT + 2 + 182 * (i + 1) / m, w = z => z < 190 ? 8 + (z - 90) * .04 : 12;
      const c = za < 205 ? (i % 2 ? RO : 0x58a462) : 0x6f8f4a;
      P.nel(c, [-w(zb), all(zb), zb], [w(zb), all(zb), zb], [w(za), all(za), za], [-w(za), all(za), za]);
      if (taie) for (const s of [-1, 1]) P.kaks(za < 205 ? VA : PT, [s * w(za), all(za) - .5, za], [s * w(zb), all(zb) - .5, zb], [s * w(zb), all(zb) + .8, zb], [s * w(za), all(za) + .8, za]);
    }
    if (taie) for (const [z, c] of [[ZT + 75, SI], [ZT + 90, PU], [ZT + 100, PU]]) { const w = 8 + (z - 90) * .04; P.nel(c, [-w, all(z + 1) + .12, z + 1], [w, all(z + 1) + .12, z + 1], [w, all(z) + .12, z], [-w, all(z) + .12, z]); }
  };
  const torn = (K, P, taie) => {
    const g = maa(0, 0) - 3, b = (x0, y0, z0, x1, y1, z1, c, s = true) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s && taie);
    b(-3, g, -4, 3, H - .6, 1.6, BE); b(-1.8, g, -6.2, 1.8, H, -4, TU);
    b(-6, H - .6, -7, 6, H, 5, TU, false);
    b(-2.5, H, -6.8, 2.5, H + 3.2, -4, VA); b(-2.9, H + 3.2, -7.1, 2.9, H + 3.6, -3.7, MU, false);
    b(-.2, H + 3.6, -5.6, .2, H + 11, -5.2, MU, false); b(-.6, H + 9, -5.5, .6, H + 9.3, -5.3, PU, false);
    b(-2.4, rada(5) - 1.6, 3.5, 2.4, rada(5) - .1, 6, BE, false);
    if (!taie) return;
    for (let y = 4; y < H - 3; y += 5) { b(-.6, y, 1.6, .6, y + 2.4, 1.64, KL, false); b(3, y, -1.6, 3.04, y + 2.4, -.4, KL, false); b(-3.04, y, -1.6, -3, y + 2.4, -.4, KL, false); }
    for (let i = 0; i < 60; i++) b(3, 1 + i * .28 + K.rnd(), -3.7 + K.rnd() * 1.8, 3.09, 1.2 + i * .28 + K.rnd(), -3.5 + K.rnd() * 1.8, [PU, SI, 0xe8c030][i % 3], false);
  };
  const piirded = (K, P) => {
    const b = (x0, z0, x1, z1) => { K.takista(x0, H - .2, z0, x1, H + 1.3, z1); const c = K.mat(0x40454c); K.box(x0, H + 1.08, z0, x1, H + 1.16, z1, c, false); const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 1.5); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; K.box(x - .04, H, z - .04, x + .04, H + 1.1, z + .04, c, false); } };
    b(-6, -7, -5.9, 5); b(5.9, -7, 6, 5); b(-6, -7, -2.5, -6.9); b(2.5, -7, 6, -6.9); b(-6, 4.9, -1.5, 5); b(1.5, 4.9, 6, 5);
  };
  const kohtunik = (K, P) => {
    const x = 19, z = 165, y = maa(x, z), top = maa(x - 3, z - 3) + 7;
    for (const dx of [-2.4, 2.4]) for (const dz of [-3, 3]) K.box(x + dx - .15, maa(x + dx, z + dz) - 1, z + dz - .15, x + dx + .15, top, z + dz + .15, K.mat(TU));
    K.box(x - 3, top, z - 3.6, x + 3, top + 3, z + 3.6, K.mat(PT)); K.box(x - 3.4, top + 3, z - 4, x + 3.4, top + 3.3, z + 4, K.mat(MU), false);
    for (let i = -2; i <= 2; i++) K.box(x - 3.05, top + 1, z + i * 1.3 - .5, x - 3, top + 2.3, z + i * 1.3 + .5, K.mat(KL), false);
  };
  Koht({
    id: 'otepaa_tehvandi', nimi: 'Tehvandi hüppetorn', x: X0, z: Z0, a: A, r: 130, kaugus: 420, etak: [6322037], takso: [106499, 151012, 0.6],
    valis(K) {
      const P = Pliiats(K); torn(K, P, 1); hype(K, P, 1); kohtunik(K, P);
      K.box(-1, 0, -6.28, 1, 2.6, -6.2, K.mat(SI), false);
      const s = K.silt('TEHVANDI\nHÜPPETORN', 3.4, 1.1, { bg: '#1d3557' }); s.position.set(0, 3.6, -6.24); s.rotation.y = PI;
      const h = K.silt('LIFT ÜLES 34 m', 2, .4, { bg: '#f1ead8', fg: '#1d3557' }); h.position.set(0, 2.85, -6.3); h.rotation.y = PI;
      for (const [x, c] of [[-7, 0x2a6fb0], [-8.4, MU], [-9.8, VA]]) { K.box(x - .05, maa(x, -6) - .5, -6.05, x + .05, maa(x, -6) + 6, -5.95, K.mat(0x9aa0a6)); K.box(x + .05, maa(x, -6) + 4.8, -6.02, x + 1.2, maa(x, -6) + 5.9, -5.98, K.mat(c), false); }
      P.lopp();
      K.uks(0, -6.4, PI, { to: 'platvorm', label: 'Sõida liftiga üles', w: 2, y: maa(0, -7) > 0 ? maa(0, -7) : 0 });
      K.asi('pink', 5, -7, PI, { y: maa(5, -7) });
      K.iste(5, -7, PI, { h: .45, y: maa(5, -7) });
      const t = K.inimene({ x: -4.5, z: -8, y: maa(-4.5, -8), a: PI, nimi: 'hüppetreener Ants', jutt: ['suvel hüpatakse ka, plastiku peal', 'põlved kõverasse, suu kinni', 'alla saab kahte moodi: lift v hoog', 'see mägi on lumeta ka kõrge', 'ära vaata alla, vaata kaugele'], look: { top: 0xc0392b, hair: 0xbbbbbb, age: 57 } });
      K.tegu({ id: 'vaata', x: 2.5, z: -10, y: maa(2.5, -10), r: 1.8, label: 'Vaata torni', fn: () => { const n = K.o.vaata = (K.o.vaata || 0) + 1; K.G.say(K.G.P, ['pea käib ringi juba alt', 'kes sinna üldse ronib', 'ma vaatan siit ka hästi'][(n - 1) % 3], 2.2); if (n == 1) { K.G.add(30, 'vaatasid torni, kael kange'); K.G.say(t, 'ülevalt on hullem', 2.4); } } });
    },
    kauge(K) { const P = Pliiats(K); World.ground(X0, Z0); torn(K, P, 0); hype(K, P, 0); P.lopp(); },
    sees: {
      platvorm: { valis: true, h: 4, auk: false, valgus: { taevas: 0xe6eeff, maa: 0x8c887c }, tee(K) {
        const P = Pliiats(K), y0 = rada(5);
        torn(K, P, 1); hype(K, P, 1); kohtunik(K, P); piirded(K, P);
        K.pind(-6, -7, 6, 5, H); K.pind(-1.5, 5, 1.5, 6.4, (x, z) => H + (y0 - H) * Math.min(1, z - 5));
        for (const s of [-1, 1]) K.takista(s * 1.5, H - .2, 5, s * 1.6, H + 2.4, 6.4);
        K.takista(-1.6, H - .2, 6.4, 1.6, H + 2.4, 6.5); K.box(-1.2, y0 + .45, 6, 1.2, y0 + .6, 6.3, K.mat(PT), false);
        P.lopp();
        K.uks(0, -3.9, 0, { to: null, label: 'Sõida liftiga alla', w: 1.6, y: H });
        K.box(-.8, H, -4, .8, H + 2.3, -3.96, K.mat(SI), false);
        const s = K.silt('STARDIPAKK\nAINULT JULGETELE', 2.6, .8, { bg: '#c0392b' }); s.position.set(0, H + 2.7, -3.95);
        const k = K.silt('218 m merepinnast', 1.8, .4, { bg: '#f1ead8', fg: '#1d3557' }); k.position.set(1.9, H + 1.8, -3.95);
        const g = () => K.G, o = K.o;
        const t = K.inimene({ x: -4, z: -2, y: H, a: PI / 2, nimi: 'liftipoiss Rasmus', jutt: ['lift sõidab alla ka, ära muretse', 'sealt paistab terve Otepää', 'tuul on täna hüppetuul', 'eile üks jäi pingile istuma. tund aega', 'mina olen ainult nuppude mees'], look: { top: 0x2f7a5a, hair: 0x7a5a30, age: 22 } });
        for (const x of [-5.3, 5.3]) { K.box(x - .06, H, 1.4, x + .06, H + 1.2, 1.6, K.mat(MU)); K.box(x - .15, H + 1.2, 1.3, x + .15, H + 1.45, 1.75, K.mat(SI), false); }
        K.tegu({ id: 'binokkel', x: -4.8, z: 1.5, y: H, r: 1.4, label: 'Vaata binokliga', fn: () => { const n = o.bin = (o.bin || 0) + 1; g().say(g().P, ['Pühajärv paistab ära', 'keegi grillib, ma näen vorsti', 'linnamäel lehvitab keegi', 'meie opel on siit sipelgas'][(n - 1) % 4], 2.4); if (n == 1) g().add(60, 'vaatasid üle poole Valgamaa'); } });
        K.tegu({ id: 'hyua', x: 4.6, z: 1.5, y: H, r: 1.4, label: 'Hüüa alla', fn: () => { g().say(g().P, K.pick(['MA OLEN KUNINGAS', 'TOOGE ÕLLE ÜLES', 'KAAAK KUS SA OLED']), 2.4); g().hiljem(1.6, () => g().say(t, K.pick(['kaja tuli tagasi: ei', 'alt keegi ei vastanud', 'treener raputab pead']), 2.4)); if (!o.hyud) { o.hyud = 1; g().add(40, 'hõikasid 34 meetrilt'); } } });
        K.asi('pink', -3, 3.4, PI, { y: H }); K.iste(-3, 3.4, PI, { h: .45, y: H });
        const suusad = new T.Group(), sm = K.mat(0xe8c030);
        for (const x of [-.17, .17]) { const q = K.mesh(new T.BoxGeometry(.14, .05, 2.5), sm, x, 0, 0, suusad); q.userData.s = x < 0 ? -1 : 1; }
        K.g.add(suusad); K.lahti(suusad); suusad.visible = false;
        let j = null;
        const aseta = () => {
          const [X, Z] = K.linna(0, j.z), s = j.sc; s.x = X; s.y = K.raam.y + j.y; s.z = Z;
          suusad.position.set(0, j.y + .03, j.z); suusad.rotation.x = j.k;
          for (const q of suusad.children) { q.rotation.y = j.v * .28 * q.userData.s; q.position.x = q.userData.s * (.17 + j.v * .3); }
        };
        const lopp = () => { const s = j.sc; suusad.visible = false; j = null; const G = g(); if (G.P.sc !== s) return; const [X, Z] = K.linna(9, 265); G.tele(X, Z, K.raam.a + PI); };
        K.tick(dt => {
          if (!j) return; if (g().P.sc !== j.sc) { j = null; suusad.visible = false; return; }
          if (!j.faas) return;
          j.t += dt;
          if (j.faas == 1) { const u = Math.min(1, j.t / 3.8); j.z = 6 + (ZT - 6) * u * u; j.y = rada(j.z); j.k = Math.atan((rada(j.z) - rada(j.z + 1))); if (u == 1) { j.faas = 2; j.t = 0; j.yT = j.y; g().say(g().P, 'HOPPAAA', 1.6); } }
          else if (j.faas == 2) { const u = Math.min(1, j.t / 4), zl = ZT + j.d; j.z = ZT + j.d * u; j.y = Math.max(all(j.z), j.yT + (all(zl) - j.yT) * Math.pow(u, 1.7) + 8 * u * (1 - u)); j.v = Math.min(1, u * 5) * (u > .88 ? (1 - u) / .12 : 1); j.k = -.15 + u * .5; if (u == 1) { j.faas = 3; j.t = 0; j.zl = j.z; const m = Math.round(j.d); g().toast(m + ' m!', 'huge'); if (!(o.parim >= m)) { o.parim = m; g().add(m * 2, 'hüppasid ' + m + ' meetrit'); } } }
          else { const u = Math.min(1, j.t / 3); j.z = j.zl + (262 - j.zl) * (1 - (1 - u) * (1 - u)); j.y = all(j.z); j.v = 0; j.k = Math.atan((all(j.z) - all(j.z + 2)) / 2); if (u == 1 && j.t > 3.8) { g().say(g().P, K.pick(['ma olen elus', 'põlved on puder', 'uuesti uuesti', 'kas keegi filmis']), 2.4); lopp(); return; } }
          aseta();
        });
        K.tegu({ id: 'stardipink', x: 0, z: 4.4, y: H, r: 1.6, label: 'Istu stardipingile', fn: () => {
          const G = g(), [X, Z] = K.linna(0, 6.1), [ox, oz] = K.linna(0, 2), face = K.raam.a;
          const s = { x: X, y: K.raam.y + y0, z: Z, face, cam: [face + PI, .5, 5], out: [ox, K.raam.y + H, oz, face], pose: (m, t) => {
            if (!j || !j.faas) { G.sit(m, t); m.body.rotation.x = 0; return; }
            const lend = j.faas == 2; m.body.rotation.x = lend ? 1.15 : j.faas == 1 ? .75 : .2; m.body.position.y = 0;
            for (const [l, a, q] of [[m.legL, m.armL, 1], [m.legR, m.armR, -1]]) { l.rotation.set(j.faas == 1 ? -.75 : 0, 0, .06 * q); l.userData.k.rotation.x = j.faas == 1 ? 1 : 0; a.rotation.set(lend ? .15 : .6, 0, q * .15); a.userData.k.rotation.x = 0; }
          } };
          s.vaade = (cam, dt) => { if (!j) return; const fl = !j.faas, [cx, cz] = fl ? K.linna(1.6, 1.2) : K.linna(j.faas == 1 ? .8 : 10, j.z - (j.faas == 1 ? 4.5 : 6)), [tx, tz] = K.linna(0, j.z + (fl ? 14 : 4)); cam.position.set(cx, K.raam.y + j.y + (fl ? 2.6 : 3), cz); cam.lookAt(tx, K.raam.y + j.y + (fl ? -3 : .8), tz); };
          j = { sc: s, t: 0, faas: 0, z: 6.1, y: y0 + .5, k: .6, v: 0, d: 0 }; suusad.visible = true; G.P.sc = s; aseta(); G.say(G.P, K.pick(['oi kui kõrge', 'kes selle välja mõtles', 'mu jalad ütlevad ei']), 2.4);
        } });
        K.tegu({ id: 'mine', sc: 1, x: 0, z: 6.1, y: H, r: 3, label: 'Lükka end lahti', on: () => !!j && !j.faas, fn: () => { j.faas = 1; j.t = 0; j.d = 79 + Math.floor(K.rnd() * 23); g().say(t, 'PÕLVED KOKKU', 1.6); } });
        K.tegu({ id: 'tagasi', sc: 1, x: 0, z: 6.1, y: H, r: 3, label: 'Tõuse püsti', on: () => !!j && !j.faas, fn: () => { const G = g(), s = j.sc; j = null; suusad.visible = false; G.P.sc = null; G.P.p.set(...s.out.slice(0, 3)); G.P.v.set(0, 0, 0); G.say(t, 'targem mees kui enamik', 2.4); } });
      } }
    }
  });
}
