// Haapsalu raekoda (1775) before the castle: two floors of ochre boarding under a red hip roof; inside the town museum with old resort photos, the mayor's desk and an old pharmacy shelf. Frame: centre of the house, +z the front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd8b263, VALGE = 0xf2ecdc, KATUS = 0x9a4232, PUU = 0x4a2e1e;
  let FOTO;
  const fotod = K => FOTO ||= K.tex(512, 256, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    ['KUURSAAL 1898', 'MUDARAVILA', 'ESIMENE RONG', 'LINNAPEA KOER'].forEach((t, i) => {
      const x = (i % 2) * 256, y = (i >> 1) * 128; F('#efe6d2', x, y, 256, 128); F('#c8ac82', x + 10, y + 8, 236, 92); F('#a2875f', x + 10, y + 70, 236, 30);
      if (i == 0) { F('#6a5236', x + 60, y + 42, 136, 40); for (let k = 0; k < 6; k++) F('#e8d8b4', x + 68 + k * 22, y + 52, 10, 30); F('#4a3824', x + 52, y + 34, 152, 10); O('#4a3824', x + 128, y + 34, 16); }
      if (i == 1) { for (let k = 0; k < 4; k++) { O('#4a3824', x + 50 + k * 52, y + 66, 17); O('#e0c89c', x + 50 + k * 52, y + 44, 9); F('#4a3824', x + 39 + k * 52, y + 34, 22, 6); } F('#6a5236', x + 20, y + 74, 216, 22); }
      if (i == 2) { F('#3a2c1c', x + 60, y + 50, 90, 34); F('#3a2c1c', x + 150, y + 36, 46, 48); F('#3a2c1c', x + 70, y + 28, 14, 24); for (const q of [80, 115, 160, 190]) O('#22180e', x + q, y + 86, 11); for (let k = 0; k < 4; k++) O('#ded0b0', x + 70 - k * 15, y + 22 - k * 3, 7 + k * 2); }
      if (i == 3) { O('#4a3824', x + 118, y + 66, 26); O('#4a3824', x + 152, y + 44, 17); F('#3a2c1c', x + 160, y + 30, 9, 22); for (const q of [100, 116, 132, 144]) F('#4a3824', x + q, y + 80, 7, 16); F('#22180e', x + 132, y + 22, 40, 7); F('#22180e', x + 142, y + 8, 22, 16); }
      g.fillStyle = '#4a3824'; g.font = '18px Georgia,serif'; g.textAlign = 'center'; g.fillText(t, x + 128, y + 120);
    });
  });
  const foto = (K, i, x, y, z, a, w = 1.3) => { const q = new T.PlaneGeometry(w, w / 2), u = q.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, ((i % 2) + u.getX(k)) / 2, ((1 - (i >> 1)) + u.getY(k)) / 2); const m = K.mesh(q, fotod(K), x, y, z); m.rotation.y = a; };
  Koht({
    id: 'haapsalu_raekoda', nimi: 'Haapsalu raekoda', x: -68434.4, z: 53500.4, a: -2.618, r: 16, kaugus: 420, etak: [201154], takso: [-68447, 53480, .52], tapp: [],
    valis(K) {
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s);
      B(-7.2, -.4, -12.4, 7.2, 7, 12.4, SEIN, true); B(-7.35, -.4, -12.55, 7.35, .6, 12.55, 0x8a857a);
      for (const y of [.6, 3.7, 6.8]) B(-7.3, y, -12.5, 7.3, y + .18, 12.5, VALGE);
      for (const x of [-7.3, 7.1]) for (const z of [-12.5, 12.3]) B(x, .6, z, x + .2, 7, z + .2, VALGE);
      const aken = (x, y, z, a) => { const g = new T.Group(), q = (w, h, d, col, X, Y) => K.mesh(new T.BoxGeometry(w, h, d), K.mat(col), X, Y, 0, g); q(1.3, 1.9, .05, VALGE, 0, .95); q(1.05, 1.65, .07, 0x3a5266, 0, .95); q(.07, 1.65, .09, VALGE, 0, .95); q(1.05, .07, .09, VALGE, 0, 1.3); q(1.5, .12, .14, VALGE, 0, 2); g.position.set(x, y, z); g.rotation.y = a; K.g.add(g); };
      for (const y of [1.3, 4.4]) { for (const x of [-5.3, -2.6, 2.6, 5.3]) { aken(x, y, 12.42, 0); aken(x, y, -12.42, PI); } for (let z = -9.8; z < 11; z += 3.3) { aken(7.22, y, z, H2); aken(-7.22, y, z, -H2); } } aken(0, 4.4, 12.42, 0); aken(0, 4.4, -12.42, PI);
      // hip roof with two chimneys
      const P = [], v = (a, b, c) => P.push(...a, ...b, ...c), A = [-7.7, 7, 12.9], C = [7.7, 7, 12.9], D = [7.7, 7, -12.9], E = [-7.7, 7, -12.9], R = [0, 11, 6], S = [0, 11, -6];
      v(A, C, R); v(C, D, S); v(C, S, R); v(D, E, S); v(E, A, R); v(E, R, S);
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(new Array(P.length / 3 * 2).fill(0), 2)); geo.computeVertexNormals(); K.mesh(geo, K.mat(KATUS));
      for (const z of [-4, 4]) { B(-.45, 10, z - .45, .45, 12, z + .45, 0xb0684a); B(-.55, 12, z - .55, .55, 12.15, z + .55, 0x55504a); }
      B(-7.7, 6.96, -12.9, 7.7, 7.01, 12.9, VALGE);
      // door with its little gable and sign
      B(-.95, 0, 12.4, .95, 2.75, 12.48, VALGE); B(-.75, 0, 12.45, .75, 2.55, 12.52, 0x5a3424); B(-.02, 0, 12.5, .02, 2.55, 12.54, PUU); B(-1.2, 2.75, 12.4, 1.2, 2.95, 12.9, VALGE); B(-1.4, -.3, 12.4, 1.4, .08, 13.2, 0x9a958a);
      const m = K.silt('RAEKODA', 2.2, .45, { bg: '#f2ecdc', fg: '#4a2e1e' }); m.position.set(0, 3.35, 12.5);
      K.uks(0, 12.55, 0, { to: 'muuseum', label: 'Astu muuseumi', w: 1.5 });
    },
    sees: {
      muuseum: {
        h: 3.2, valgus: { taevas: 0xfff0d8, maa: 0x7a6450 }, tee(K) {
          const G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s), Z1 = 12.2, Z0 = 4;
          K.pind(-4.5, Z0, 4.5, Z1, 0); for (let i = 0; i < 18; i++) B(-4.5 + i * .5, -.1, Z0, -4 + i * .5, 0, Z1, i % 2 ? 0x8a6242 : 0x7e593c);
          B(-4.7, 0, Z0, -4.5, 3.2, Z1, 0xb8c4a8, true); B(4.5, 0, Z0, 4.7, 3.2, Z1, 0xb8c4a8, true); B(-4.7, 0, Z0 - .2, 4.7, 3.2, Z0, 0xb8c4a8, true); B(-4.7, 0, Z1, 4.7, 3.2, Z1 + .2, 0xb8c4a8, true); B(-4.7, 3.2, Z0 - .2, 4.7, 3.3, Z1 + .2, VALGE);
          B(-.75, 0, Z1 - .01, .75, 2.55, Z1 + .02, 0x5a3424);
          foto(K, 0, -4.48, 1.75, 9.8, H2); foto(K, 1, -4.48, 1.75, 6.8, H2); foto(K, 2, 4.48, 1.75, 9.8, -H2); foto(K, 3, -1.6, 1.75, Z0 + .02, 0);
          // mayor's desk
          B(.6, .72, 5.2, 3, .8, 6.2, PUU, true); for (const x of [.65, 2.85]) B(x, 0, 5.25, x + .1, .72, 6.15, PUU); B(1.3, .8, 5.5, 1.9, .82, 5.9, 0x2f5a3c); B(2.4, .8, 5.5, 2.55, .95, 5.65, 0x1d1f22); B(1.4, 0, 4.4, 2.2, .5, 4.9, 0x6a2a2a, true); B(1.4, .5, 4.3, 2.2, 1.35, 4.45, 0x6a2a2a);
          // pharmacy shelf
          B(4.1, 0, 5, 4.5, 2.3, 7.6, PUU, true); for (const y of [.8, 1.35, 1.9]) { B(3.98, y, 5.1, 4.12, y + .04, 7.5, 0x6a4a30); for (let i = 0; i < 8; i++) K.mesh(new T.CylinderGeometry(.07, .07, .24 + (i % 3) * .05, 7), K.mat([0x7a4a20, 0x2f6a4a, 0xdfe8ea, 0x3a4a8a][(i + (y > 1 ? 1 : 0)) % 4]), 4.04, y + .17, 5.3 + i * .3); }
          // bench
          B(-4.4, .4, 7.6, -3.8, .47, 9, PUU, true); for (const z of [7.7, 8.8]) B(-4.35, 0, z, -3.85, .4, z + .08, PUU); K.iste(-4.1, 8.3, H2, { h: .47 });
          const giid = K.inimene({ x: -1.8, z: 6.2, a: .3, nimi: 'muuseumitädi Aime', pose: 'seisab', jutt: ['suvitajad tulid rongiga, meie ootasime', 'muda ravis kõike, ka rahakoti', 'see on linnapea laud, ära nõjatu', 'raekoda ehitati 1775', 'koer pildil oli ametis kauem kui linnapea'], look: { top: 0x6a3a4a, hair: 0xb8b0a4, glasses: 1, age: 64, female: 1 } });
          K.tegu({ id: 'pildid', x: -3.4, z: 10.2, r: 1.5, label: 'Uuri vanu pilte', fn() { const g = G(), n = K.o.pildid = (K.o.pildid || 0) + 1; g.say(g.P, ['kõigil on kübarad', 'see vuntsidega on nagu Torja', 'muda sees ja rahul', 'keegi ei naerata'][(n - 1) % 4], 2.4); if (n == 4) { g.add(60, 'vaatasid vanad pildid läbi'); g.say(giid, 'harva keegi kõik ära vaatab', 2.4); } } });
          K.tegu({ id: 'laud', x: 1.8, z: 7, r: 1.3, label: 'Mängi linnapead', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['käsin: õlu odavamaks', 'otsus: opel on mälestis', 'kinnitan pitsatiga']), 2.4); g.hiljem(2.4, () => g.say(giid, 'käed laualt, härra linnapea', 2.4)); if (!K.o.linnapea) { K.o.linnapea = 1; g.add(50, 'juhtisid linna ühe minuti'); } } });
          K.tegu({ id: 'apteek', x: 3.3, z: 6.3, r: 1.2, label: 'Nuusuta rohupudelit', fn() { const g = G(); g.say(g.P, K.pick(['PHUH', 'palderjan. kange', 'lõhnab nagu Kerbi kindad']), 2.4); g.varu.elu?.ravi(3); } });
          K.uks(0, Z1, PI, { to: null, label: 'Mine välja', w: 1.5 });
          K.valgus(0, 2.8, 8.5, 0xffe8c0, 7, 10); K.valgus(2, 2.6, 5.4, 0xffd9a0, 4, 5);
        }
      }
    }
  });
}
