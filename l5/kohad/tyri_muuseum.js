// Türi museum in the old cross-shaped house on Vabriku puiestee: cream plaster, red roof; inside the radio room with the old sets and the room of local life. Frame: the front door, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe6d29a, VA = 0xf4f0e4, KATUS = 0x8a3f30, PRUUN = 0x6a4228, MUST = 0x222224;
  const tyk = pts => { const p = []; for (const q of pts) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); return g; };
  const abi = K => { const c = K.mat, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
    // things on a wall that looks the way a: u along it, v up, d out
    const pinnal = (x, z, a) => { const s = Math.round(Math.sin(a)), k = Math.round(Math.cos(a)); return (u0, v0, u1, v1, d0, d1, m) => { const X = [x + u0 * k + d0 * s, x + u1 * k + d1 * s], Z = [z - u0 * s + d0 * k, z - u1 * s + d1 * k]; return B(Math.min(...X), v0, Math.min(...Z), Math.max(...X), v1, Math.max(...Z), m); }; };
    const aken = (x, z, a, y = 1.1, w = 1.1, h = 1.8) => { const k = pinnal(x, z, a); k(-w / 2 - .12, y - .1, w / 2 + .12, y + h + .14, 0, .03, VA); k(-w / 2, y, w / 2, y + h, .03, .05, 0x3a5266); k(-.03, y, .03, y + h, .05, .07, VA); k(-w / 2, y + h * .65, w / 2, y + h * .65 + .06, .05, .07, VA); k(-w / 2 - .2, y - .16, w / 2 + .2, y - .08, 0, .11, VA); };
    return { c, B, pinnal, aken }; };
  const silt = K => K.tex(512, 512, g => { const F = (y, t, bg, fg) => { g.fillStyle = bg; g.fillRect(0, y, 512, 64); g.fillStyle = fg; g.font = 'bold 36px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, y + 34, 490); };
    F(0, 'TÜRI MUUSEUM', '#e8e0c8', '#3a2418'); F(64, 'RINGHÄÄLINGU TUBA', '#3a2418', '#f4e8c0'); F(128, 'KODULUGU', '#2f4a30', '#f4f0e2'); F(192, 'SIIN TÜRI, KUULETE MEID', '#7a2a24', '#f4f0e2'); F(256, 'EETRIS', '#b8231a', '#ffffff'); F(320, 'PABERIVABRIK JA RAUDTEE', '#e8e0c8', '#20262c'); });
  const pilt = (K, m, i, x, y, z, w, h, a = 0) => { const g = new T.PlaneGeometry(w, h), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (512 - (i + 1) * 64 + uv.getY(k) * 64) / 512); const q = K.mesh(g, m, x, y, z); q.rotation.y = a; return q; };

  Koht({
    id: 'tyri_muuseum', nimi: 'Türi muuseum', x: 40612.4, z: 68825, a: 3.044, r: 45, kaugus: 350, etak: [248572], takso: [40598, 68819, 1.6],
    valis(K) {
      const { c, B, aken } = abi(K), M = silt(K), q = (col, ...p) => K.mesh(tyk(p), c(col));
      // walls of the long body and the two side wings, down into the ground
      B(-6.12, -1.5, -33.06, 6.15, 4.2, 0, SEIN); B(-11.3, -1.5, -22.5, -6.12, 4.2, -11.75, SEIN); B(6.15, -1.5, -18.95, 10.62, 4.2, -13.3, SEIN);
      K.takista(-6.12, -2, -33.06, 6.15, 5, 0); K.takista(-11.3, -2, -22.5, -6.12, 5, -11.75); K.takista(6.15, -2, -18.95, 10.62, 5, -13.3);
      for (const [x0, z0, x1, z1] of [[-6.2, -33.14, 6.23, .08], [-11.38, -22.58, -6.2, -11.67], [6.23, -19.03, 10.7, -13.22]]) B(x0, -1.5, z0, x1, .35, z1, 0x8a877e);
      // roof: ridge along z over the body, along x over the wings
      { const y = 4.2, h = 2.8, x0 = -6.6, x1 = 6.65, z0 = -33.5, z1 = .45, m = (x0 + x1) / 2;
        q(KATUS, [[x0, y, z0], [x0, y, z1], [m, y + h, z1], [m, y + h, z0]], [[x1, y, z1], [x1, y, z0], [m, y + h, z0], [m, y + h, z1]]); q(SEIN, [[x0, y, z1 - .45], [x1, y, z1 - .45], [m, y + h, z1 - .45]], [[x1, y, z0 + .45], [x0, y, z0 + .45], [m, y + h, z0 + .45]]); }
      for (const [x0, x1, z0, z1, e] of [[-11.7, -1.5, -22.9, -11.35, -11.3], [1.5, 11, -19.35, -12.9, 10.62]]) { const y = 4.2, h = (z1 - z0) / 2 * .45, m = (z0 + z1) / 2;
        q(KATUS, [[x0, y, z1], [x1, y, z1], [x1, y + h, m], [x0, y + h, m]], [[x1, y, z0], [x0, y, z0], [x0, y + h, m], [x1, y + h, m]]);
        q(SEIN, e < 0 ? [[e, y, z0 + .4], [e, y, z1 - .4], [e, y + h - .18, m]] : [[e, y, z1 - .4], [e, y, z0 + .4], [e, y + h - .18, m]]); }
      B(-1.4, 5.8, -8, -.7, 8, -7.3, 0x9a5a44); B(.7, 5.8, -27, 1.4, 8, -26.3, 0x9a5a44);
      // white corner boards, windows, the door with its little roof
      for (const x of [-6.14, 6.17]) for (const z of [-33.08, .02]) B(x - .09, .35, z - .09, x + .09, 4.2, z + .09, VA);
      for (const x of [-4.4, -2.4, 2.4, 4.4]) aken(x, 0, 0);
      for (const x of [-4, -1.3, 1.3, 4]) aken(x, -33.06, PI);
      for (const z of [-3, -6, -9, -25, -28, -31]) { aken(-6.12, z, -H2); aken(6.15, z, H2); }
      for (const z of [-20, -17.1, -14.2]) aken(-11.3, z, -H2);
      for (const z of [-17.4, -14.8]) aken(10.62, z, H2, 1.1, .9);
      B(-1, 0, 0, 1, 2.75, .04, VA); B(-.78, 0, .04, .78, 2.55, .07, PRUUN); B(-.02, 0, .07, .02, 2.55, .08, MUST); B(.12, 1.05, .07, .18, 1.2, .12, 0xc8a23c);
      B(-1.5, 2.95, 0, 1.5, 3.08, 1.2, KATUS); for (const x of [-1.4, 1.3]) B(x, -.4, 1, x + .1, 2.95, 1.1, VA, true);
      pilt(K, M, 0, 0, 3.55, .06, 4, .5);
      K.pind(-1.5, -.1, 1.5, 1.3, .02); B(-1.5, -.6, 0, 1.5, .02, 1.3, 0x8a877e);
      K.uks(0, .1, 0, { to: 'raadio', label: 'Mine muuseumi', w: 1.6 });
    },
    sees: {
      raadio: {
        h: 3.6, tee(K) {
          const { c, B, aken } = abi(K), M = silt(K), o = K.o, G = () => K.G, X0 = -5.9, X1 = 5.9, Z0 = -16, Z1 = -.2, heli = n => G().varu?.helid?.mangi(n, G().P.p.x, G().P.p.z, .8);
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x8a6440); for (let x = X0 + .6; x < X1; x += .6) B(x, 0, Z0, x + .025, .006, Z1, 0x5a3e28); B(X0, 3.6, Z0, X1, 3.75, Z1, 0xf2eedc);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, 1.1, z1, 0x5a4636, true); B(x0, 1.1, z0, x1, 3.6, z1, 0xd8c9a0, true); }
          B(-.8, 0, Z1 - .04, .8, 2.5, Z1, PRUUN); B(-.8, 0, Z0, .8, 2.5, Z0 + .04, PRUUN);
          for (const z of [-3, -6, -9, -12.5]) { aken(X0, z, H2); aken(X1, z, -H2); }
          K.uks(0, Z1 - .08, PI, { to: null, label: 'Mine välja', w: 1.6 }); K.uks(0, Z0 + .08, 0, { to: 'kodu', label: 'Mine koduloo tuppa', w: 1.6 });
          pilt(K, M, 1, -2.9, 3, Z1 - .06, 3.2, .4, PI); pilt(K, M, 2, 0, 2.9, Z0 + .06, 1.8, .22);
          for (const z of [-4, -11]) { B(-.3, 3.5, z - .3, .3, 3.6, z + .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(0, 3, z, 0xffe8c0, 7, 11); }
          // the big old set on its table: the tuning eye and the needle move
          const raadio = (x, y, z, w, col) => { B(x - w / 2, y, z - .22, x + w / 2, y + w * .62, z + .22, col); B(x - w * .4, y + w * .26, z + .22, x + w * .4, y + w * .55, z + .235, 0xb8a06a); B(x - w * .38, y + w * .06, z + .22, x + w * .38, y + w * .2, z + .235, 0xf0e4b0); for (const s of [-1, 1]) K.mesh(new T.CylinderGeometry(.045, .045, .06, 8), c(0x1c1a18), x + s * w * .42, y + w * .12, z + .26).rotation.x = H2; };
          B(-4.6, .7, -15.6, -2.2, .78, -14.6, PRUUN, true); for (const x of [-4.5, -2.35]) B(x, 0, -15.5, x + .1, .7, -15.4, PRUUN);
          raadio(-3.4, .78, -15.1, 1.2, 0x6a3a1e);
          const osuti = K.lahti(K.mesh(new T.BoxGeometry(.02, .15, .01), c(0xc02a20), -3.7, .935, -14.85)), silm = K.lahti(K.mesh(new T.SphereGeometry(.05, 8, 6), c(0x2a6a30, { emissive: 0x104018 }), -3.4, 1.62, -14.88));
          const JAAM = ['KHHHH... vihma tuleb', 'siin Türi, kell on täis', 'järgmine lugu vanaemale', 'PIIP PIIP PIIIP', 'hommikvõimlemine: üks kaks', 'keegi räägib soome keelt'];
          let t = 0; K.tick(dt => { if (t <= 0) return; t -= dt; osuti.position.x = -3.4 + Math.sin(t * 2.3) * .35; silm.scale.setScalar(1 + Math.sin(t * 9) * .15); });
          K.tegu({ id: 'raadio', x: -3.4, z: -13.8, r: 1.3, label: 'Keera raadiot', fn() { const g = G(), n = o.keera = (o.keera || 0) + 1; t = 3; heli('klirin'); g.say(g.P, JAAM[(n - 1) % JAAM.length], 2.8); if (n == 1) g.add(30, 'keerasid vana raadiot'); if (n == 6) g.add(60, 'leidsid kõik jaamad'); } });
          // sets on the shelves of the other wall
          for (const y of [.75, 1.5, 2.25]) { B(2, y, -15.95, 5.6, y + .05, -15.45, PRUUN); for (let i = 0; i < 4; i++) raadio(2.45 + i * .9, y + .05, -15.68, .5 + (i % 2) * .15, [0x5a3420, 0x2c2c30, 0xd8c8a0, 0x7a2a22][(i + Math.round(y)) % 4]); }
          K.takista(2, 0, -16, 5.6, 1, -15.45);
          K.tegu({ id: 'riiul', x: 3.8, z: -14.3, r: 1.3, label: 'Vaata vanu raadioid', fn() { const g = G(); g.say(g.P, K.pick(['see on suurem kui telekas', 'nupp kukub ära', 'vanaisal oli täpselt selline', 'patareisid ei lähe']), 2.6); } });
          // the tape recorder
          B(3.6, 0, -8.4, 5.2, .8, -7, 0x4a4c50, true); const rull = [-1, 1].map(s => { const r = K.lahti(K.mesh(new T.CylinderGeometry(.27, .27, .06, 3), c(0xb8bcc0), 4.4, .85, -7.7 + s * .33)); K.mesh(new T.CylinderGeometry(.3, .3, .03, 16), c(MUST), 4.4, .815, -7.7 + s * .33); return r; });
          let lint = 0; K.tick(dt => { if (lint <= 0) return; lint -= dt; for (const r of rull) r.rotation.y += dt * 4; });
          K.tegu({ id: 'lint', x: 2.8, z: -7.7, r: 1.2, label: 'Pane lint käima', fn() { const g = G(); lint = 4; heli('klirin'); g.say(g.P, K.pick(['see on minu hääl v', 'vana reklaam: ostke piima', 'keegi köhib 1960. aastast']), 2.8); o.lint = (o.lint || 0) + 1; if (o.lint == 1) g.add(30, 'kuulasid vana linti'); } });
          // a bench to listen from, and the keeper
          B(-5.6, .4, -10, -5, .48, -7.6, PRUUN); B(-5.75, .48, -10, -5.6, 1, -7.6, PRUUN); for (const z of [-9.8, -7.9]) B(-5.6, 0, z, -5.1, .4, z + .1, MUST); K.takista(-5.75, 0, -10, -5, .45, -7.6); K.iste(-5.3, -8.8, H2, { h: .48 });
          K.inimene({ x: 1.8, z: -4.2, a: -.6, pose: 'seisab', nimi: 'Õnne', look: { age: 61, female: 1, hair: 0xb8b8b8, glasses: 1, top: 0x4a5a7a }, jutt: ['nuppu võib keerata, ära murra', 'see raadio mängis terve küla jaoks', 'mast oli meil kõrgem kui kirik', 'koduloo tuba on tagapool'] });
        }
      },
      kodu: {
        h: 3.6, tee(K) {
          const { c, B, aken } = abi(K), M = silt(K), o = K.o, G = () => K.G, X0 = -5.9, X1 = 5.9, Z0 = -32.8, Z1 = -16.4;
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x9a7448); for (let z = Z0 + .6; z < Z1; z += .6) B(X0, 0, z, X1, .006, z + .025, 0x5a3e28); B(X0, 3.6, Z0, X1, 3.75, Z1, 0xf2eedc);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, 1.1, z1, 0x3f5a42, true); B(x0, 1.1, z0, x1, 3.6, z1, 0xe4dcc0, true); }
          B(-.8, 0, Z1 - .04, .8, 2.5, Z1, PRUUN);
          for (const z of [-19.5, -25, -28, -31]) { aken(X0, z, H2); aken(X1, z, -H2); } for (const x of [-3, 3]) aken(x, Z0, 0);
          K.uks(0, Z1 - .08, PI, { to: 'raadio', label: 'Mine raadiotuppa', w: 1.6 });
          pilt(K, M, 5, 0, 3, Z0 + .06, 3.6, .45);
          for (const z of [-20, -29]) { B(-.3, 3.5, z - .3, .3, 3.6, z + .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(0, 3, z, 0xffe8c0, 7, 11); }
          // the model of the paper mill with its chimney, and the little train round it
          B(-1.6, .75, -27, 1.6, .82, -23, 0x5a7a42, true); for (const x of [-1.5, 1.4]) for (const z of [-26.9, -23.2]) B(x, 0, z, x + .1, .75, z + .1, PRUUN);
          B(-.7, .82, -25.6, .7, 1.25, -24.6, 0xa85a42); B(-.75, 1.25, -25.65, .75, 1.32, -24.55, 0x50565c); K.mesh(new T.CylinderGeometry(.08, .12, .9, 8), c(0xa85a42), .9, 1.27, -25.8);
          K.mesh(new T.TorusGeometry(1.25, .02, 4, 28), c(0x50565c), 0, .84, -25).rotation.x = H2;
          const vag = [MUST, 0xb8402e, 0xd8b030].map(v => K.lahti(K.mesh(new T.BoxGeometry(.3, .16, .15), c(v)))); let kiirus = 0, nurk = 0; const sea = () => vag.forEach((m, i) => { const a = nurk - i * .28; m.position.set(Math.sin(a) * 1.25, .94, -25 + Math.cos(a) * 1.25); m.rotation.y = a; }); sea();
          K.tick(dt => { if (kiirus <= 0) return; kiirus -= dt * .12; nurk += dt * Math.min(1.4, kiirus * 2); sea(); });
          K.tegu({ id: 'makett', x: 0, z: -22, r: 1.3, label: 'Käivita makett', fn() { const g = G(); kiirus = 1; g.fx?.('clank'); g.say(g.P, K.pick(['korsten ei suitseta, kahju', 'TUUT', 'vabrik on nagu päris, ainult väike']), 2.4); o.mak = (o.mak || 0) + 1; if (o.mak == 1) g.add(30, 'käivitasid Türi maketi'); } });
          // school desk and the loom
          B(-5.2, .66, -31.2, -3.8, .74, -30.4, 0x3a5a3a, true); for (const x of [-5.1, -4]) B(x, 0, -31.1, x + .08, .66, -30.5, PRUUN); B(-5.1, .4, -30, -3.9, .46, -29.6, PRUUN); for (const x of [-5.05, -4.05]) B(x, 0, -29.95, x + .1, .4, -29.65, PRUUN); K.iste(-4.5, -29.75, PI, { h: .46 });
          B(-4.8, .74, -30.95, -4.3, .76, -30.6, VA);
          K.tegu({ id: 'pink', x: -3, z: -29.6, r: 1.2, label: 'Loe vana vihikut', fn() { const g = G(); g.say(g.P, K.pick(['"ma ei loobi enam paberit" sada korda', 'käekiri nagu kanal', 'hinne kaks, pisarad juures']), 2.8); } });
          for (const x of [3.2, 5.2]) for (const z of [-31.6, -29.8]) B(x, 0, z, x + .12, 1.7, z + .12, PRUUN); for (const y of [.8, 1.6]) for (const z of [-31.6, -29.8]) B(3.2, y, z, 5.32, y + .1, z + .12, PRUUN); for (let i = 0; i < 16; i++) B(3.4 + i * .11, .86, -31.5, 3.45 + i * .11, .88, -29.8, [0xb8402e, VA, 0x2f5a8a][i % 3]); K.takista(3.2, 0, -31.6, 5.32, 1.7, -29.7);
          K.tegu({ id: 'teljed', x: 4.2, z: -28.6, r: 1.2, label: 'Koo kaltsuvaipa', fn() { const g = G(), n = o.koo = (o.koo || 0) + 1; g.fx?.('clank'); g.say(g.P, ['KLÕNKS', 'üks triip valmis', 'vaip on kahe sõrme laiune', 'jätan järgmisele'][Math.min(3, n - 1)], 2.4); if (n == 3) g.add(40, 'kudusid Türi vaipa'); } });
          // glass case
          B(2.6, 0, -21.4, 5.2, .9, -20.4, PRUUN, true); for (let i = 0; i < 5; i++) B(2.8 + i * .48, .9, -21.1, 3.1 + i * .48, .98 + (i % 3) * .08, -20.7, [VA, 0xc8a23c, 0x50565c, 0xd8c8a0, 0x7a2a22][i]);
          K.tegu({ id: 'vitriin', x: 3.9, z: -19.4, r: 1.2, label: 'Vaata vitriini', fn() { const g = G(); g.say(g.P, K.pick(['rull paberit aastast ammu', 'raudteelase vile', 'mingi asi, silti pole']), 2.6); } });
        }
      }
    }
  });
}
