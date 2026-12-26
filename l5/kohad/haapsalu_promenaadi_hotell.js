// Haapsalu Mudaravila: the old curative mud house by the bay with its pale walls, sea veranda and green roof, an outdoor mud pool and the bath hall inside. Frame: +z Sadama street, -z the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe9e1c6, VALGE = 0xf8f5ea, ROHI = 0x4a7a68, KATUS = 0x3f6a5a, KATUS2 = 0x4a7a68, KLAAS = 0x33495a, KIVI = 0x8a857a, MUDA = 0x3a2a1c, PUIT = 0x7a5230;
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const kord = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };
  const tahk = (K, q, col, two) => { const p = [], add = l => { for (let i = 1; i < l.length - 1; i++) p.push(...l[0], ...l[i], ...l[i + 1]); }; add(q); if (two) add([...q].reverse()); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
  const kelp = (K, x0, z0, x1, z1, y, h, e = .7) => { x0 -= e; z0 -= e; x1 += e; z1 += e; const d = Math.min(x1 - x0, z1 - z0) / 2, X = x1 - x0 > z1 - z0, a = X ? [x0 + d, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z0 + d], b = X ? [x1 - d, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z1 - d], A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (X) { tahk(K, [A, B, b, a], KATUS); tahk(K, [C, D, a, b], KATUS); tahk(K, [B, C, b], KATUS2); tahk(K, [D, A, a], KATUS2); } else { tahk(K, [B, C, a, b], KATUS); tahk(K, [D, A, b, a], KATUS); tahk(K, [A, B, b], KATUS2); tahk(K, [C, D, a], KATUS2); } tahk(K, [A, D, C, B], 0x25201c); };
  // the mud you sit in: a pose that keeps you in the tub, with the way out as a button
  const mudasse = (K, x, z, y, a, outx, outz, outy = 0) => { const g = K.G, q = g.koht(K, x, z, a, y), o = g.koht(K, outx, outz, a, outy); if (g.P.sc) return; g.P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .6, .45, 3.4], out: [o.x, o.y, o.z, o.face], muda: 1, pose: (m, t) => g.sitLow(m, t) }; g.fx('gulp'); g.say(g.P, K.pick(['ooo, soe', 'see lörtsatas', 'lõhnab nagu meri ja sokid']), 2.6); if (!K.o.muda) { K.o.muda = 1; g.add(150, 'ligunesid ravimudas'); } g.varu.elu?.lahe?.(35); g.varu.elu?.ravi?.(20); };
  const valja = K => { const g = K.G, q = g.P.sc; if (!q?.muda) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1], q.out[2]); g.P.v.set(0, 0, 0); g.say(g.P, K.pick(['muda on kõikjal', 'põlved on nagu uued', 'nüüd ma olen šokolaad']), 2.4); };

  Koht({
    id: 'haapsalu_promenaadi_hotell', nimi: 'Haapsalu mudaravila', x: -68968, z: 53136, a: 2.041, r: 45, kaugus: 420, etak: [6257757], takso: [-68938, 53118, -.47], tapp: [],
    kauge(K) { K.mesh(new T.BoxGeometry(55, 10, 16), K.mat(SEIN), -1, 5, 10); K.mesh(new T.BoxGeometry(20, 12, 9), K.mat(SEIN), -1, 6, -2.6); K.mesh(new T.BoxGeometry(52, 2.6, 12), K.mat(KATUS), -1, 11.2, 10); },
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-68968, 53136) : 0, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      const maja = (x0, z0, x1, z1, h, rh) => { B(x0, -1.5, z0, x1, h, z1, SEIN, true); B(x0 - .08, -1.5, z0 - .08, x1 + .08, .6, z1 + .08, KIVI); for (const y of [3.5, 6.9, h - .3]) B(x0 - .1, y, z0 - .1, x1 + .1, y + .25, z1 + .1, VALGE); for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .18, -.2, z - .18, x + .18, h, z + .18, VALGE); kelp(K, x0, z0, x1, z1, h, rh); };
      maja(-28.6, 2.3, -11, 17.7, 10.2, 3); maja(8.6, 2.1, 26.5, 17.7, 10.2, 3); maja(-11, -5.6, 8.6, 17.7, 11.4, 3.6); maja(-7.3, -7.3, 5, -5.6, 8, 2);
      const aken = (x, z, s, y, h = 1.8) => { const k = (a, b, d, e, f, g, col) => B(a, d, Math.min(z + s * f, z + s * g), b, e, Math.max(z + s * f, z + s * g), col); k(x - .72, x + .72, y - .14, y + h + .14, 0, .06, VALGE); k(x - .56, x + .56, y, y + h, .06, .08, KLAAS); k(x - .03, x + .03, y, y + h, .08, .1, VALGE); k(x - .56, x + .56, y + h * .66, y + h * .72, .08, .1, VALGE); };
      for (const y of [1.2, 4.5, 7.9]) { for (const x of [-26, -22.8, -19.6, -16.4, -13.2]) aken(x, 2.3, -1, y); for (const x of [11, 14.2, 17.4, 20.6, 23.8]) aken(x, 2.1, -1, y); for (let x = -26; x < 25; x += 3.6) if (!(y < 3 && Math.abs(x + 1) < 3)) aken(x, 17.7, 1, y); for (const x of [-9.8, 7.4]) aken(x, -5.6, -1, y); }
      for (const y of [4.5]) for (const x of [-5, -1.2, 2.7]) aken(x, -7.3, -1, y, 2.4);
      for (const z of [6, 10, 14]) for (const y of [1.2, 4.5, 7.9]) for (const [x, s] of [[-28.6, -1], [26.5, 1]]) { B(Math.min(x, x + s * .06), y - .12, z - .7, Math.max(x, x + s * .06), y + 1.9, z + .7, VALGE); B(Math.min(x + s * .06, x + s * .08), y, z - .55, Math.max(x + s * .06, x + s * .08), y + 1.75, z + .55, KLAAS); }
      // doors: the sea porch and the street
      for (const [z, s] of [[-7.3, -1], [17.7, 1]]) { const Z = (a, b) => [Math.min(z + s * a, z + s * b), Math.max(z + s * a, z + s * b)], x = -1.1, k = (w, h, a, b, col) => { const [p, q] = Z(a, b); B(x - w, 0, p, x + w, h, q, col); }; k(1.2, 2.9, 0, .09, VALGE); k(.95, 2.7, .09, .11, PUIT); for (const e of [-.7, .15]) { const [p, q] = Z(.11, .12); B(x + e, 1.3, p, x + e + .55, 2.4, q, KLAAS); } }
      // veranda roof with thin posts and lace
      B(-9, 3.2, -9.4, 6.8, 3.4, -7.3, KATUS); for (let x = -9; x < 6.6; x += .5) tahk(K, [[x, 3.2, -9.4], [x + .25, 2.9, -9.4], [x + .5, 3.2, -9.4]], VALGE, 1);
      for (const x of [-8.9, -5.4, 3.2, 6.6]) { B(x - .07, maa(x, -9.3) - .2, -9.37, x + .07, 3.2, -9.23, VALGE); K.takista(x - .09, -1, -9.4, x + .09, 3.2, -9.2); }
      teksti(K, 'MUDARAVILA', -1.1, 3.95, -7.42, PI, 8, .8, { bg: '#f8f5ea', fg: '#2f5a4a' });
      teksti(K, 'MUDARAVILA\nterveks või mustaks', -1.1, 4.1, 17.82, 0, 6, 1.1, { bg: '#f8f5ea', fg: '#2f5a4a' });
      // the outdoor mud pool between the paths
      const py = maa(-21, -13); B(-24.6, py - .4, -14.4, -17.4, py + .12, -11.4, MUDA); for (const [a, b, d, e] of [[-24.9, -14.7, -17.1, -14.4], [-24.9, -11.4, -17.1, -11.1], [-24.9, -14.4, -24.6, -11.4], [-17.4, -14.4, -17.1, -11.4]]) B(a, py - .4, b, d, py + .42, e, KIVI, true);
      const mull = []; for (let i = 0; i < 5; i++) { const m = new T.Mesh(new T.SphereGeometry(.12, 8, 6), c(0x4a3626)); m.position.set(-23.6 + i * 1.3, py + .12, -13.6 + (i * 1.7) % 2); K.g.add(m); K.lahti(m); mull.push(m); }
      K.tick((dt, t) => mull.forEach((m, i) => m.scale.setScalar(Math.max(.05, Math.sin(t * 1.3 + i * 2.1)))));
      const sy = maa(-15.6, -12.9); B(-15.65, sy, -12.95, -15.55, sy + 1.7, -12.85, PUIT, true); teksti(K, 'RAVIMUDA\nära söö', -15.6, sy + 1.4, -12.99, PI, 1.4, .6, { bg: '#f8f5ea', fg: '#3a2a1c' });
      const onu = K.inimene({ x: -16.2, z: -10.6, y: maa(-16.2, -10.6), a: -2.2, nimi: 'mudaonu Elmar', pose: 'seisab', jutt: ['meremuda, ehtne', 'tsaari ajal tuldi siia kaugelt', 'ära pritsi, ma olen puhas', 'kes istub, see teab', 'põlvele hea, pükstele halb'], look: { top: 0xf0ece0, hair: 0xb0b0b0, age: 69 } });
      K.tegu({ id: 'muda', x: -17, z: -10.4, y: maa(-17, -10.4), r: 1.6, label: 'Istu välimudasse', fn: () => mudasse(K, -20, -12.9, py - .05, -H2, -17, -10.4, maa(-17, -10.4)) });
      K.tegu({ id: 'mudast', x: -20, z: -12.9, r: 9, sc: 1, on: () => !!K.G.P.sc?.muda, label: 'Roni mudast välja', fn: () => { valja(K); G().say(onu, 'dušš on meres', 2.4); } });
      K.tegu({ id: 'kivi', x: 17, z: -12.5, y: maa(17, -12.5), r: 2.2, label: 'Hinga mereõhku', fn() { const g = G(), [n, s] = kord(K, 'ohk', ['ahhh, adru', 'kajakas vastas', 'kopsud imestasid']); g.say(g.P, s, 2.4); g.varu.elu?.lahe?.(5); if (n == 1) g.add(30, 'hingasid tervislikult'); } });
      K.uks(-1.1, -7.45, PI, { to: 'vann', label: 'Mine mudaravilasse', w: 1.8 }); K.uks(-1.1, 17.85, 0, { to: 'vann', label: 'Mine mudaravilasse', w: 1.8 });
    },
    sees: {
      vann: {
        h: 3.6, tee(K) {
          const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), X0 = -9, X1 = 7, Z0 = -5.6, Z1 = 9;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0xd8d4c8); for (let x = X0; x < X1; x += .7) for (let z = Z0; z < Z1; z += .7) if ((Math.round((x - X0) / .7) + Math.round((z - Z0) / .7)) % 2) B(x, 0, z, Math.min(X1, x + .7), .004, Math.min(Z1, z + .7), 0x8fb0a0);
          B(X0, 3.6, Z0, X1, 3.75, Z1, VALGE);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.6, z1, 0xe4ead8, true);
          for (const [x0, z0, x1, z1] of [[X0, Z0, X0 + .04, Z1], [X1 - .04, Z0, X1, Z1], [X0, Z0, X1, Z0 + .04], [X0, Z1 - .04, X1, Z1]]) B(x0, 0, z0, x1, 1.5, z1, 0x6a9a88);
          for (const z of [-2.5, 2, 6.5]) for (const [x, s] of [[X0, 1], [X1, -1]]) { B(Math.min(x + s * .02, x + s * .07), 1.6, z - .8, Math.max(x + s * .02, x + s * .07), 3.1, z + .8, VALGE); B(Math.min(x + s * .07, x + s * .09), 1.7, z - .7, Math.max(x + s * .07, x + s * .09), 3, z + .7, 0x9fc4d8); }
          const vann = (x, z) => { B(x - 1.1, 0, z - .65, x + 1.1, .12, z + .65, VALGE); for (const [a, b, d, e] of [[-1.1, -.65, 1.1, -.5], [-1.1, .5, 1.1, .65], [-1.1, -.5, -.95, .5], [.95, -.5, 1.1, .5]]) B(x + a, .12, z + b, x + d, .66, z + e, VALGE); K.takista(x - 1.1, 0, z - .65, x + 1.1, .7, z + .65); B(x - .95, .12, z - .5, x + .95, .52, z + .5, MUDA); for (const e of [-.9, .85]) for (const f of [-.55, .5]) B(x + e, -.02, z + f, x + e + .08, .12, z + f + .08, 0xc99a3a); B(x - 1.05, .66, z - .06, x - .9, .9, z + .06, 0xc99a3a); };
          for (const z of [-1.5, 1.8, 5.1]) vann(-6.6, z);
          const pea = K.inimene({ x: -6.5, z: 5.1, y: -.3, a: H2, nimi: 'härra Ruudi', pose: 'istub', jutt: ['olen siin teisipäevast', 'mu reuma ujus minema', 'ära küsi, mis mul seljas on', 'muda ei hinda kedagi'], look: { top: MUDA, hair: 0xe0e0e0, age: 76 } });
          // wrapping table, mineral water, rest chairs
          B(3.6, .55, -3.6, 5.8, .75, -2.4, VALGE, true); for (const x of [3.7, 5.6]) for (const z of [-3.5, -2.6]) B(x, 0, z, x + .1, .55, z + .1, PUIT); B(4, .75, -3.4, 5.4, .86, -2.6, MUDA); B(5.4, .75, -3.2, 5.7, .95, -2.8, VALGE);
          B(6.3, 0, 1.2, 6.9, 1, 2.4, KIVI, true); K.mesh(new T.CylinderGeometry(.3, .22, .18, 12), c(VALGE), 6.6, 1.1, 1.8); B(6.75, 1, 1.77, 6.82, 1.5, 1.83, 0xc99a3a); B(6.55, 1.44, 1.77, 6.8, 1.5, 1.83, 0xc99a3a);
          for (const x of [2.2, 4, 5.8]) { B(x - .4, .25, 7.3, x + .4, .38, 8.3, PUIT); B(x - .4, .38, 8.3, x + .4, 1.05, 8.5, PUIT); B(x - .36, .38, 7.35, x + .36, .44, 8.25, VALGE); K.iste(x, 7.9, PI, { h: .44 }); }
          for (const x of [-4, 3]) { B(x - .3, 3.5, 1.2, x + .3, 3.6, 1.8, 0xfff6e0); K.valgus(x, 3.1, 1.5, 0xfff4e0, 7, 12); }
          teksti(K, 'MUDAVANNID\n20 minutit ja mitte rohkem', -1, 2.7, Z0 + .09, 0, 4.4, .9, { bg: '#f8f5ea', fg: '#2f5a4a' });
          const ode = K.inimene({ x: 2.4, z: -.6, a: -.9, nimi: 'õde Aino', pose: 'seisab', jutt: ['riided võid selga jätta, pesen', 'muda sisse, pea välja', 'mineraalvesi on tervislik, maitse mitte', 'siin ei laulda. peaaegu', 'järgmine!'], look: { top: 0xf8f8f8, hair: 0x8a5a2a, age: 52, female: 1 } });
          K.tegu({ id: 'vanni', x: -4.6, z: -1.5, r: 1.4, label: 'Roni mudavanni', fn: () => { mudasse(K, -6.6, -1.5, .12, H2, -4.6, -1.5); G().say(ode, 'kell käib, ära sahmi', 2.4); } });
          K.tegu({ id: 'vannist', x: -6.6, z: -1.5, r: 9, sc: 1, on: () => !!K.G.P.sc?.muda, label: 'Roni vannist välja', fn: () => valja(K) });
          K.tegu({ id: 'mahis', x: 4.7, z: -1.6, r: 1.4, label: 'Määri muda näkku', fn() { const g = G(), [n, s] = kord(K, 'nagu', ['nüüd olen ilus', 'ema ei tunneks ära', 'kõrv läks täis']); g.fx('pick'); g.puff(g.P.p.clone().setY(g.P.p.y + 1.6), 10, 0x3a2a1c, { sp: .8, up: .4, g: 6, s: .06, life: .6 }); g.say(g.P, s, 2.4); if (n == 1) g.add(50, 'tegid mudamaski'); if (n == 3) g.say(ode, 'aitab, see maksab', 2.4); } });
          K.tegu({ id: 'vesi', x: 5.6, z: 1.8, r: 1.3, label: 'Joo mineraalvett', fn() { const g = G(), [n, s] = kord(K, 'vesi', ['soolane nagu meri', 'rauda saab palju', 'kõht pani vastu']); g.fx('gulp'); g.say(g.P, s, 2.4); if (n == 1) g.add(40, 'jõid tervisevett'); } });
          K.tegu({ id: 'ruudi', x: -4.8, z: 5.1, r: 1.3, label: 'Küsi Ruudilt tervist', fn() { const g = G(), [, s] = kord(K, 'ruudi', ['jalg käib, muda hoiab', 'eile tundsin varvast', 'sina oled järgmine']); g.say(pea, s, 2.6); } });
          K.uks(-1.1, Z0 + .08, 0, { to: null, label: 'Mine mere äärde', w: 1.8 }); K.uks(-1.1, Z1 - .08, PI, { to: null, label: 'Mine tänavale', w: 1.8 });
        }
      }
    }
  });
}
