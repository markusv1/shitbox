// Piusa jaam: the low boarded station house with a flat hipped roof among the pines, the platform by the rails; a pottery workshop works in it now. Frame: the middle of the house, +z the rails.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 163906.9, Z0 = 171745.6, A = -.231;
  const LAUD = 0xd8b45a, LIIST = 0xb8943e, VALGE = 0xf2eee0, KIVI = 0x8a8478, PLEKK = 0x6c7a72, PLEKK2 = 0x606e66, PUIT = 0x6a4428, KLAAS = 0x34485a, SAVI = 0xb0603a;
  Koht({
    id: 'piusa_jaam', nimi: 'Piusa jaam', x: X0, z: Z0, a: A, r: 35, kaugus: 350, etak: [84416], takso: [163910, 171727, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const c = Math.cos(A), s = Math.sin(A), maa = (x, z) => World.ground(X0 + x * c + z * s, Z0 - x * s + z * c) - World.ground(X0, Z0);
      const P = (col, ...q) => { const p = []; for (let i = 1; i + 1 < q.length; i++) p.push(...q[0], ...q[i], ...q[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); K.mesh(g, M(col)); };
      B(-9.3, -.4, -3.6, 9.3, 3.6, 3.6, LAUD, true); B(-9.38, -.4, -3.68, 9.38, .45, 3.68, KIVI);
      for (let x = -9; x <= 9.01; x += .6) { B(x - .03, .45, 3.6, x + .03, 3.5, 3.63, LIIST); B(x - .03, .45, -3.63, x + .03, 3.5, -3.6, LIIST); }
      for (const x of [-9.3, 9.3]) for (const z of [-3.6, 3.6]) B(x - .14, 0, z - .14, x + .14, 3.6, z + .14, VALGE);
      B(-9.4, 3.35, -3.7, 9.4, 3.6, 3.7, VALGE);
      { const e = 3.55, R = 5, x = 10.2, z = 4.4; P(PLEKK, [-x, e, z], [x, e, z], [x - 4, R, 0], [-x + 4, R, 0]); P(PLEKK2, [x, e, -z], [-x, e, -z], [-x + 4, R, 0], [x - 4, R, 0]); P(PLEKK2, [x, e, z], [x, e, -z], [x - 4, R, 0]); P(PLEKK, [-x, e, -z], [-x, e, z], [-x + 4, R, 0]); P(VALGE, [-x, e, -z], [x, e, -z], [x, e, z], [-x, e, z]); }
      for (const x of [-5, 4]) { B(x - .3, 4.2, -.3, x + .3, 5.6, .3, 0x9a4a32); }
      const aken = (x, q) => { const z = q * 3.6, k = (a, y0, b, y1, t, col) => B(a, y0, Math.min(z, z + q * t), b, y1, Math.max(z, z + q * t), col); k(x - .75, 1, x + .75, 2.8, .07, VALGE); k(x - .62, 1.12, x + .62, 2.68, .09, KLAAS); k(x - .03, 1.12, x + .03, 2.68, .11, VALGE); k(x - .62, 2.15, x + .62, 2.21, .11, VALGE); };
      for (const q of [-1, 1]) { for (const x of [-7.4, -4.8, -2.2, 3, 5.4, 7.6]) aken(x, q); const z = q * 3.6; B(.1 - .75, -.1, Math.min(z, z + q * .08), .1 + .75, 2.75, Math.max(z, z + q * .08), VALGE); B(-.45, -.1, Math.min(z, z + q * .12), .65, 2.55, Math.max(z, z + q * .12), PUIT); B(-.9, -.3, Math.min(z, z + q * 1.2), 1.1, .15, Math.max(z, z + q * 1.2), KIVI); }
      { const t = K.silt('PIUSA', 3.4, .8, { bg: '#f2eee0', fg: '#1c2a20' }); t.position.set(.1, 3.15, 3.75); const u = K.silt('PIUSA SAVIKODA', 3.4, .6, { bg: '#b0603a', fg: '#ffffff' }); u.position.set(.1, 3.1, -3.75); u.rotation.y = PI; }
      for (const [z, q] of [[4.5, 1], [-4.5, -1]]) K.tegu({ id: 'uks' + (q > 0 ? 'r' : 'm'), x: .1, z, y: maa(.1, z), r: 1.2, label: 'Proovi ust', fn: () => G().say(G().P, q > 0 ? K.pick(['piletimüük lõppes ammu', 'lukus. rong ei hooli']) : K.pick(['silt: savi kuivab, ära löö', 'sees keegi voolib']), 2.6) });
      const py = maa(0, 19.5);
      B(-22, py - .4, 18, 22, py + .22, 20.4, 0x9a968c); B(-22, py + .22, 20.1, 22, py + .23, 20.4, 0xe8d040);
      for (const x of [-12, 12]) { const y = maa(x, 18.7) + .22; K.asi('pink', x, 18.7, 0, { y }); K.iste(x, 18.7, 0, { h: .45, y }); }
      { const x = -5, z = 18.4, y = maa(x, z); B(x - .05, y, z - .05, x + .05, y + 2.2, z + .05, PUIT, true); const t = K.silt('SÕIDUPLAAN\nTartu 2 korda päevas', 1.6, .9, { bg: '#1f4a8a', fg: '#ffffff' }); t.position.set(x, y + 2.2, z - .07); t.rotation.y = PI;
        K.tegu({ id: 'plaan', x, z: z - 1, y, r: 1.2, label: 'Loe sõiduplaani', fn: () => G().say(G().P, K.pick(['järgmine rong: kunagi', 'hommikul läks, õhtul tuleb', 'jõuab veel ühe õlle']), 2.6) }); }
      const ootaja = K.inimene({ x: 4, z: 19.2, y: maa(4, 19.2) + .22, a: .4, nimi: 'ootaja Eino', pose: 'seisab', jutt: ['ootan teisipäevast', 'rong on täpne, mina mitte', 'metsas on hea oodata', 'piir on siinsamas, ära eksi'], look: { top: 0x54545c, hair: 0x9a9a9a, age: 72 } });
      K.tegu({ id: 'kuula', x: 2, z: 19.3, y: maa(2, 19.3) + .22, r: 1.2, label: 'Kuula rööpaid', fn: () => { const g = G(), n = o.kuula = (o.kuula || 0) + 1; g.say(g.P, ['vaikus', 'midagi koliseb... see on mu kõht', 'kõrv külmus kinni'][(n - 1) % 3], 2.4); if (n == 1) g.add(50, 'ootasid rongi Piusal'); if (n == 2) g.hiljem?.(2.5, () => g.say(ootaja, 'ära kõrva rööpale pane', 2.2)); } });
      const sx = -6, sz = -6.5, sy = maa(sx, sz);
      K.asi('laud', sx, sz, 0, { y: sy, w: 2.4, d: .8 });
      const pott = (x, y, z, k) => K.mesh(new T.LatheGeometry([[0, 0], [.1, 0], [.17, .12], [.14, .26], [.08, .3], [.11, .35]].map(q => new T.Vector2(q[0] * k, q[1] * k)), 9), M(k > 1 ? 0x8a4428 : SAVI), x, y, z);
      for (let i = 0; i < 5; i++) pott(sx - .9 + i * .45, sy + .76, sz, .7 + i % 3 * .25);
      for (let i = 0; i < 4; i++) pott(-9 + i * .55, maa(-8, -4.4), -4.4, 1.6 + i % 2 * .5);
      const meister = K.inimene({ x: sx, z: sz + 1, y: maa(sx, sz + 1), a: PI, nimi: 'pottsepp Kadri', pose: 'tootab', jutt: ['savi on siit kandist', 'kauss tuleb viltu, see on stiil', 'ahi on kuum, käed eemale', 'jaamaülem oli enne siin, nüüd kruusid'], look: { top: 0x8a6a4a, hair: 0x7a3a1a, age: 38, female: 1 } });
      K.tegu({ id: 'savi', x: sx + .5, z: sz - 1.2, y: maa(sx + .5, sz - 1.2), r: 1.3, label: 'Voolita savist kruus', fn: () => { const g = G(), n = o.kruus = (o.kruus || 0) + 1; g.say(g.P, K.pick(['see on tuhatoos', 'sang kukkus ära', 'näeb välja nagu kartul']), 2.4); g.hiljem?.(2.5, () => g.say(meister, K.pick(['väga julge töö', 'viime metsa, keegi ei näe']), 2.4)); if (n == 1) g.add(80, 'voolisid Piusal kruusi'); } });
    }, tapp: []
  });
}
