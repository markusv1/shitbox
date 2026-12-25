// Rohuküla harbour: the white reserve ferry (the one that sails is at the north quay, l5/osad/praam.js) with its ramp down and a car deck to walk on, the passenger lounge, the queue of cars on the quay and the coffee kiosk. Frame: +x east (ashore), -x the ferry.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VALGE = 0xeef0ee, SININE = 0x1f4f8a, PUNA = 0xb03a30, TEKK = 0x5c6266, KOLL = 0xe6c22e, KLAAS = 0x2f4656, MUST = 0x202326, HALL = 0x8d9296;
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const korda = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };
  // a parked car of boxes, its nose towards a, standing at height y
  const auto = (K, x, y, z, a, col) => { const s = Math.sin(a), c = Math.cos(a), k = (u, v, h, w, hh, l, cl) => { const m = K.mesh(new T.BoxGeometry(w, hh, l), K.mat(cl), x + u * c + v * s, y + h, z - u * s + v * c); m.rotation.y = a; };
    k(0, 0, .62, 1.8, .55, 4.2, col); k(0, -.3, 1.14, 1.68, .5, 2.2, col); k(0, -.3, 1.16, 1.72, .34, 1.9, KLAAS); for (const u of [-.86, .86]) for (const v of [-1.35, 1.35]) k(u, v, .32, .24, .64, .64, MUST); for (const u of [-.55, .55]) { k(u, 2.11, .7, .34, .18, .04, 0xfff0b0); k(u, -2.11, .7, .34, .18, .04, PUNA); } K.kastR(x, z, a, .95, 2.15, y - .3, y + 1.4, null); };

  Koht({
    id: 'rohukyla_sadam', nimi: 'Rohuküla sadam', x: -75130, z: 58325, a: 0, r: 130, kaugus: 700, etak: [], takso: [-75058, 58273, -2.65], tapp: [],
    kauge(K) { const B = (w, h, d, col, x, y, z) => K.mesh(new T.BoxGeometry(w, h, d), K.mat(col), x, y, z); B(65, 3.4, 14, VALGE, -52, -1, 0); B(30, 3, 14, VALGE, -55, 4.6, 0); B(10, 2, 8, VALGE, -48, 7.1, 0); B(3, 3, 3, SININE, -66, 7.6, 0); },
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-75130, 58325) : 2.3, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0, D = -.3, MERI = -y0;
      K.takista(-85, MERI - 2, -7.05, -20.1, D - .5, 7.05); K.takista(-20.1, MERI - 2, -4.6, -12, D - .75, 4.6);
      // the hull and the car deck
      B(-85, MERI - 1.2, -7, -20, D - .02, 7, VALGE); B(-85.1, MERI - 1.2, -7.1, -19.9, MERI + .6, 7.1, SININE); B(-85.12, MERI + .6, -7.12, -19.88, MERI + .85, 7.12, PUNA); B(-85, D - .05, -7, -20, D, 7, TEKK);
      for (const z of [-1.6, 1.6]) for (let x = -82; x < -22; x += 4) B(x, D, z - .06, x + 2, D + .006, z + .06, KOLL);
      K.pind(-85, -7, -20, 7, D); K.pind(-20, -4.6, 5, 4.6, x => D * Math.max(0, Math.min(1, (3 - x) / 23)) + .03);
      // bulwarks and the stern
      for (const s of [-1, 1]) { B(-85, D, s * 7 - .15, -20, D + 1.1, s * 7 + .15, VALGE, true); B(-85, D + 1.1, s * 7 - .2, -20, D + 1.2, s * 7 + .2, SININE); B(-20.3, D, Math.min(s * 4.6, s * 7), -19.9, D + 1.1, Math.max(s * 4.6, s * 7), VALGE, true); }
      B(-85.3, D, -7, -85, D + 1.6, 7, VALGE, true);
      // the ramp with its yellow edges and rails
      for (let i = 0; i < 12; i++) { const x = -20 + i * 2, y = D * Math.max(0, Math.min(1, (3 - x - 1) / 23)); B(x, y - .25, -4.6, x + 2, y + .03, 4.6, i % 2 ? 0x6a7074 : HALL); for (const s of [-4.6, 4.3]) B(x, y + .03, s, x + 2, y + .05, s + .3, KOLL); }
      for (const s of [-4.7, 4.7]) { for (let x = -20; x <= 0; x += 2.5) B(x - .05, -.8, s - .05, x + .05, 1, s + .05, KOLL); B(-20, .9, s - .05, .05, 1, s + .05, KOLL); K.takista(-20, -2, s - .12, .1, 1.1, s + .12); }
      for (const s of [-1, 1]) { B(-20.4, D, s * 5 - .2, -20, 5.2, s * 5 + .2, KOLL, true); K.mesh(new T.CylinderGeometry(.05, .05, 8, 5), c(MUST), -16.6, 3, s * 5).rotation.z = .86; }
      // the two sides with the stairs and the lounge, the bridge on top
      for (const s of [-1, 1]) { B(-72, D, Math.min(s * 4.6, s * 6.85), -38, 3.2, Math.max(s * 4.6, s * 6.85), VALGE, true); for (let x = -69; x < -40; x += 4) { const z = s * 6.9; B(x, 1.3, z - .03, x + 2, 2.4, z + .03, KLAAS); } }
      B(-72, 3.2, -7, -38, 3.5, 7, VALGE); B(-70, 3.5, -6.8, -40, 6.1, 6.8, VALGE); for (const s of [-1, 1]) for (let x = -69; x < -41; x += 2.4) B(x, 4.4, s * 6.82 - .03, x + 1.7, 5.5, s * 6.82 + .03, KLAAS);
      for (let z = -6; z < 5; z += 2.4) B(-40.02, 4.4, z, -39.95, 5.5, z + 1.7, KLAAS);
      B(-56, 6.1, -5.5, -43, 8.3, 5.5, VALGE); B(-43.02, 7, -5.2, -42.94, 8, 5.2, KLAAS); for (const s of [-1, 1]) B(-55, 7, s * 5.52 - .03, -44, 8, s * 5.52 + .03, KLAAS); B(-56.2, 8.3, -5.8, -42.8, 8.5, 5.8, HALL);
      for (const z of [-3.6, 3.6]) { B(-67, 6.1, z - 1, -63.5, 9.4, z + 1, SININE); B(-67.1, 9.4, z - 1.1, -63.4, 9.8, z + 1.1, MUST); }
      B(-49.6, 8.5, -.1, -49.4, 12, .1, HALL); B(-49.8, 11.9, -1.1, -49.2, 12.2, 1.1, HALL);
      for (const s of [-1, 1]) teksti(K, 'TS LAEVUKESED · VARULAEV', -55, .9, s * 7.17, s > 0 ? 0 : PI, 11, 1.1, { bg: '#eef0ee', fg: '#1f4f8a' });
      for (const [x, z, col] of [[-66, -2.9, 0x8a2a2a], [-60, -2.9, 0x3a6a4a], [-46, 2.9, 0xd8d8d4], [-30, -3, 0x2a4a7a], [-76, 3, 0xc9a03a]]) auto(K, x, D, z, H2, col);
      B(-55.7, D, 4.52, -54.3, 2.4, 4.6, PUNA); teksti(K, 'SALONG', -55, 2.75, 4.56, PI, 1.6, .45, { bg: '#1f4f8a', fg: '#ffffff' });
      K.uks(-55, 4.5, PI, { to: 'salong', label: 'Mine salongi', w: 1.4, y: D });
      // the queue on the quay: two lanes, the barrier, the kiosk
      const A = .487, us = Math.sin(A), uc = Math.cos(A), V = [0x9aa0a6, 0x8a2a2a, 0x2a4a7a, 0xe8e8e4, 0x3a3d42, 0x3a6a4a, 0xd8782a];
      let n = 0; for (const r of [-2.4, 2.4]) for (let i = 0; i < 6; i++) { if (r > 0 && i == 2) continue; const t = -28 + i * 6.4, x = 45 + us * t + uc * r, z = -60 + uc * t - us * r; auto(K, x, maa(x, z), z, A, V[n++ % V.length]); }
      { const x = 45 + us * 13, z = -60 + uc * 13, y = maa(x, z), m = (u, h, w, hh, col) => { const q = K.mesh(new T.BoxGeometry(w, hh, .14), c(col), x + uc * u, y + h, z - us * u); q.rotation.y = A; return q; }; m(-5, .6, .3, 1.2, KOLL); for (let i = 0; i < 9; i++) m(-4.6 + i * .5, 1.05, .5, .12, i % 2 ? VALGE : PUNA); K.kastR(x - uc * 2.6, z + us * 2.6, A, 2.5, .1, y - .3, y + 1.2, null); }
      const kx = 25, kz = -25, ky = maa(kx, kz);
      B(kx - 1.8, ky - .5, kz, kx + 1.8, ky + 2.7, kz + 2.2, 0x2f6a5a, true); B(kx - 1.3, ky + 1.05, kz - .04, kx + 1.3, ky + 2.1, kz, KLAAS); B(kx - 1.45, ky + .95, kz - .4, kx + 1.45, ky + 1.05, kz, 0x7a5a38); B(kx - 2.1, ky + 2.7, kz - .9, kx + 2.1, ky + 2.9, kz + 2.5, PUNA);
      teksti(K, 'KIOSK · KOHV', kx, ky + 2.4, kz - .06, PI, 2.4, .42, { bg: '#f4efe0', fg: '#6a2a1a' });
      for (const [x, z] of [[21.5, -27], [29, -27]]) { const y = maa(x, z); B(x - .9, y + .4, z - .25, x + .9, y + .48, z + .2, 0x7a5a38); B(x - .9, y + .48, z + .2, x + .9, y + 1, z + .28, 0x7a5a38); for (const e of [-.75, .75]) B(x + e - .05, y - .3, z - .2, x + e + .05, y + .4, z + .2, MUST); K.iste(x, z, PI, { h: .46, y }); }
      const sy = maa(12, -12); for (const x of [10.8, 13.2]) B(x - .07, sy - .5, -12.07, x + .07, sy + 2.6, -11.93, HALL, true); teksti(K, 'HELTERMAA PRAAM\nsõidab põhjakailt\nsee siin on varus', 12, sy + 2, -12.09, PI, 2.6, 1.3, { bg: '#1f4f8a', fg: '#ffffff' }); B(10.7, sy + 1.3, -11.99, 13.3, sy + 2.7, -11.95, SININE);
      const muuja = K.inimene({ x: kx + .7, z: kz - .9, y: ky, a: PI, nimi: 'kioskitädi Ulvi', pose: 'seisab', jutt: ['kohv on kange, praam on hiline', 'pirukas on eilne, hind tänane', 'järjekord algas jaanipäeval', 'hiidlane ootab rahulikult. sina ei oska'], look: { top: 0x8a3a5a, hair: 0x6a3a1a, age: 56, female: 1 } });
      const madrus = K.inimene({ x: -22, z: -3.6, y: D, a: H2, nimi: 'tekimadrus Sass', pose: 'seisab', jutt: ['auto tekile, käsipidur peale', 'merel ei kakerdata', 'see on varupraam. päris on põhjakail', 'Hiiumaa on seal. umbes'], look: { top: 0xd8a02a, hair: 0x2a1c14, age: 33 } });
      const autos = K.inimene({ x: 39, z: -63.5, y: maa(39, -63.5), a: -2, nimi: 'ootaja Priit', pose: 'seisab', jutt: ['kolmas praam, mida ma vaatan', 'ma magan autos, ärata Hiiumaal', 'ees on veel 40 autot. või 400', 'ära trügi, ma näen sind'], look: { top: 0x3a4a6a, hair: 0x9a8a6a, age: 47 } });
      K.tegu({ id: 'kohv', x: kx - .4, z: kz - 1.1, y: ky, r: 1.6, label: 'Osta kioskist kohvi 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(muuja, 'raha enne, kullake', 2.4); const [n, s] = korda(K, 'kohv', ['kange nagu ankrukett', 'kuum! keel läks ära', 'kolmas tass, süda koputab']); g.fx('gulp'); g.say(g.P, s, 2.4); if (n == 1) g.add(40, 'jõid sadamakioski kohvi ära'); } });
      K.tegu({ id: 'jarjekord', x: 40, z: -61, y: maa(40, -61), r: 2.4, label: 'Oota järjekorras', fn() { const g = G(), [n, s] = korda(K, 'jrk', ['seisad. tubli', 'liikusid meetri', 'keegi trügis ette', 'praam läks. tuleb uus', 'uni tuli peale', 'OLED EESOTSAS']); g.say(g.P, s, 2.4); if (n == 2) g.say(autos, 'ära nihele, kõik ootavad', 2.4); if (n == 6) g.add(150, 'ootasid praamijärjekorra ära'); } });
      K.tegu({ id: 'graafik', x: 12, z: -13.2, y: sy, r: 1.5, label: 'Loe graafikut', fn() { const g = G(), [, s] = korda(K, 'graaf', ['põhjakailt. varsti, väga täpne', 'keegi on juurde joonistanud muna', 'talvel sõltub jääst ja tujust']); g.say(g.P, s, 2.4); } });
      K.tegu({ id: 'vile', x: -33, z: 0, y: D, r: 2.5, label: 'Karju kaptenile', fn() { const g = G(), [n, s] = korda(K, 'vile', ['KAPTEN LÄHME', 'ANKUR ÜLES', 'ÕLUT TEKILE']); g.say(g.P, s, 2.2); g.fx('karje'); g.hiljem(1.4, () => { g.varu.helid?.mangi('laev', g.P.p.x, g.P.p.z, 1); g.say(madrus, 'vile oli vastus. ei', 2.4); }); if (n == 1) g.add(60, 'ajasid laeva tuututama'); } });
      K.tegu({ id: 'meri', x: -83, z: 0, y: D, r: 2.2, label: 'Vaata merd', fn() { const g = G(), [n, s] = korda(K, 'meri', ['märg ja suur', 'seal hulbib üks saabas', 'kajakas vaatab su pirukat']); g.varu.helid?.mangi('kajakas', g.P.p.x, g.P.p.z, .9); g.say(g.P, s, 2.4); if (n == 1) g.add(30, 'käisid laeva ahtris'); } });
    },
    sees: {
      // the passenger lounge: rows of blue seats, sea in the windows, the cafe counter
      salong: {
        h: 3, tee(K) {
          const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), X0 = -64, X1 = -46, Z0 = -5, Z1 = 5;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x3a4a6a); for (let x = X0 + 1; x < X1; x += 1) B(x, 0, Z0, x + .03, .003, Z1, 0x4a5a7a); B(X0, 3, Z0, X1, 3.15, Z1, 0xe8eaea);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3, z1, 0xd8dcdc, true);
          for (let x = X0 + 1.2; x < X1 - 2; x += 2.6) for (const [z, s] of [[Z0, 1], [Z1, -1]]) { if (s < 0 && Math.abs(x + .9 + 55) < 1.6) continue; const p = (a, b) => [Math.min(z + s * a, z + s * b), Math.max(z + s * a, z + s * b)], q = (y0, y1, a, b, col) => { const [u, v] = p(a, b); B(x, y0, u, x + 1.9, y1, v, col); }; q(1, 2.3, 0, .03, 0xa8c8da); q(1, 1.5, .03, .04, 0x3f6a86); q(.95, 1, 0, .1, HALL); q(2.3, 2.36, 0, .06, HALL); }
          const pink = (x, z) => { B(x - .28, .38, z - 1.2, x + .28, .48, z + 1.2, 0x1f4f8a); B(x - .36, .48, z - 1.2, x - .22, 1.25, z + 1.2, 0x2a60a0); for (const e of [-1.1, 0, 1.1]) B(x - .05, 0, z + e - .05, x + .05, .38, z + e + .05, HALL); K.takista(x - .36, 0, z - 1.2, x + .25, 1.1, z + 1.2); for (const e of [-.6, .6]) K.iste(x, z + e, H2, { h: .48 }); };
          for (const x of [-60, -57.6, -52.4]) for (const z of [-2.8, 1.9]) pink(x, z);
          // the counter at the bow end
          B(-48, 0, -3.6, -47.3, 1.05, 1.2, 0x8a5a2e, true); B(-48.1, 1.05, -3.7, -47.25, 1.12, 1.3, 0x6a4220); K.asi('kohvimasin', -47.6, -2.8, -H2, { y: 1.12 }); for (const z of [-1.2, -.7, -.2, .3]) K.mesh(new T.SphereGeometry(.13, 8, 6), c(0xc98a3a), -47.7, 1.2, z).scale.set(1.2, .7, .8);
          teksti(K, 'LAEVAKOHVIK\nsupp on otsas', X1 - .02, 2.4, -1.2, -H2, 2.6, .8, { bg: '#f4efe0', fg: '#6a2a1a' });
          B(-46.6, 0, 2.6, -46, 1.9, 3.8, 0x7a2a6a, true); B(-46.63, .9, 2.75, -46.6, 1.7, 3.65, 0x1c252e); for (let i = 0; i < 6; i++) B(-46.65, 1.1 + (i % 2) * .3, 2.85 + i * .12, -46.63, 1.3 + (i % 2) * .3, 2.93 + i * .12, [KOLL, PUNA, 0x4ab06a][i % 3]);
          for (const x of [-60, -55, -50]) { B(x - .5, 2.93, -.25, x + .5, 3, .25, 0xfff6e0); K.valgus(x, 2.6, 0, 0xfff2e0, 5, 8); }
          K.uks(-55, Z1 - .08, PI, { to: null, label: 'Mine tekile', w: 1.4 });
          const baar = K.inimene({ x: -46.7, z: -1.6, a: -H2, pose: 'tootab', nimi: 'kokk Reet', jutt: ['pirukas on lihaga. vist', 'sõit kestab tund ja veerand', 'jää ajal pakun kannatust', 'ära pane jalgu toolile'], look: { top: 0xf0f0ea, hair: 0x8a3a1a, age: 49, female: 1 } });
          const magaja = K.inimene({ x: -57.6, z: 2.5, a: H2, pose: 'istub', nimi: 'hiidlane Ants', jutt: ['äratage Heltermaal', 'mina olen 900 korda sõitnud', 'meri on täna märg'], look: { top: 0x4a5a3a, hair: 0xc8c8c8, age: 70 } });
          K.tegu({ id: 'pirukas', x: -48.8, z: -.5, r: 1.3, label: 'Osta pirukas 3 €', fn() { const g = G(); if (!g.maksa(3)) return g.say(baar, 'ilma rahata saab lõhna', 2.4); const [n, s] = korda(K, 'pirukas', ['keskel on veel külm', 'väga hea, ära küsi miks', 'see oli porgand v']); g.fx('nom'); g.fx('gulp'); g.say(g.P, s, 2.4); if (n == 1) g.add(30, 'sõid praami piruka ära'); } });
          K.tegu({ id: 'automaat', x: -47.8, z: 3.1, r: 1.5, label: 'Mängi mänguautomaati 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'isegi münti pole', 2); const [n, s] = korda(K, 'auto', ['kaks kirssi ja kala', 'ei midagi, nagu alati', 'ta naeris mu üle', 'peaaegu']); g.fx('crank'); g.say(g.P, s, 2.4); if (n == 4) g.add(40, 'toetasid laevafirmat'); } });
          K.tegu({ id: 'arata', x: -56.6, z: 2.5, r: 1.2, label: 'Ärata hiidlane', fn() { const g = G(), [n, s] = korda(K, 'ara', ['kas juba Heltermaa', 'mine ära, poiss', 'ÄRA TORGI']); g.fx('snore'); g.say(magaja, s, 2.4); if (n == 3) g.add(25, 'äratasid hiidlase üles'); } });
        }
      }
    }
  });
}
