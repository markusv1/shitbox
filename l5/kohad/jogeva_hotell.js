// Jõgeva hotell: the old co-operative house on Suur street, three floors under a low roof, with the café and its daily lunch downstairs and a hotel room. Frame: the middle of the house, +z its front door (north), towards Suur street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe8d9b4, VALGE = 0xf2efe6, KATUS = 0x5a4a44, KLAAS = 0x3c5466, PUIT = 0x7a5432, SOKKEL = 0x77726a, TUME = 0x2e3236, ROHE = 0x2f6a4a;
  const nurk = (K, m, pts, o) => { const p = [], [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], d = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = d < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand) => { const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); for (let x = x0 + .5; x < x1; x += .5) B(x, 0, z0, x + .02, .004, z1, 0x5a3a22); B(x0, h, z0, x1, h + .15, z1, VALGE); B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true); return B; };
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; };
  Koht({
    id: 'jogeva_hotell', nimi: 'Jõgeva hotell', x: 96699, z: 73711, a: 3.473, r: 35, kaugus: 400, etak: [6944361], jata: false, takso: [96691, 73688, 1.92], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const dy = maa(-1, 11);
      B(-11.6, -2.5, -4.3, 9.8, dy + .5, 9.8, SOKKEL, true); B(-11.55, dy + .5, -4.25, 9.75, 11, 9.75, SEIN, true); B(-2.8, -2.5, -8.15, .4, 11, -4.25, SEIN, true);
      for (const y of [3.9, 7.4]) B(-11.68, y, -4.38, 9.88, y + .18, 9.88, VALGE); B(-11.8, 10.8, -4.5, 10, 11.15, 10, VALGE);
      const x0 = -12.1, x1 = 10.3, z0 = -4.8, z1 = 10.3, m = (z0 + z1) / 2, r = 14.8, a = x0 + 5, b = x1 - 5;
      nurk(K, KATUS, [[x0, 11.1, z1], [x1, 11.1, z1], [b, r, m], [a, r, m]], [0, 1, 1]); nurk(K, KATUS, [[x0, 11.1, z0], [x1, 11.1, z0], [b, r, m], [a, r, m]], [0, 1, -1]); nurk(K, KATUS, [[x0, 11.1, z0], [x0, 11.1, z1], [a, r, m]], [-1, 1, 0]); nurk(K, KATUS, [[x1, 11.1, z0], [x1, 11.1, z1], [b, r, m]], [1, 1, 0]);
      for (const x of [-6, 3]) B(x - .3, 13, 1.5, x + .3, 16, 2.1, 0x9a5240);
      const aken = (x, y, z, a, w, h) => { const s = Math.sin(a), c = Math.cos(a), k = (dx, dy2, ww, hh, out, m) => K.kastR(x + dx * c + s * out, z - dx * s + c * out, a, ww / 2, .03, y + dy2, y + dy2 + hh, K.mat(m), false); k(0, -.1, w + .2, h + .2, 0, VALGE); k(0, 0, w, h, .04, KLAAS); k(0, 0, .07, h, .06, VALGE); };
      for (const y of [4.8, 8.3]) { for (let x = -10.1; x < 9; x += 2.6) { aken(x, y, 9.8, 0, 1.3, 1.8); aken(x, y, -4.3, PI, 1.3, 1.8); } for (const z of [-1.5, 2.7, 6.9]) { aken(-11.6, y, z, -H2, 1.2, 1.8); aken(9.8, y, z, H2, 1.2, 1.8); } }
      for (const x of [-8.8, -5.2, 3.6, 7.2]) aken(x, dy + .9, 9.8, 0, 2.8, 2.1); for (const z of [-1, 5]) { aken(-11.6, dy + .9, z, -H2, 2.6, 2.1); aken(9.8, dy + .9, z, H2, 2.6, 2.1); }
      B(-2.3, dy, 9.75, .4, dy + 3.1, 9.85, VALGE); B(-2, dy, 9.85, .1, dy + 2.8, 9.9, PUIT); for (const x of [-1.5, -.4]) B(x - .35, dy + .9, 9.9, x + .35, dy + 2.5, 9.92, KLAAS);
      B(-3, dy + 3.15, 9.75, 1.1, dy + 3.35, 11.4, ROHE);
      silt(K, 'JÕGEVA HOTELL', 5.6, .6, -.95, 4.45, 9.92, 0, { bg: '#2f6a4a', fg: '#f2efe6' }); silt(K, 'KOHVIK  lõuna 11-15', 3, .4, -.95, dy + 3.55, 9.88, 0, { bg: '#f2efe6', fg: '#2e3236' });
      K.uks(-.95, 9.95, 0, { to: 'kohvik', label: 'Mine hotelli', y: dy, w: 2.1 });
      { const x = 2.6, z = 10.8, y = maa(x, z); B(x - .35, y - .2, z - .05, x + .35, y + 1, z + .05, TUME, true); silt(K, 'TÄNA\nseapraad\n5 €', .6, .66, x, y + .65, z + .07, 0, { bg: '#202622', fg: '#f4f4e8' });
        K.tegu({ id: 'menuu', x, z: z + 1, y, r: 1.1, label: 'Loe lõunamenüüd', fn() { G().say(G().P, K.pick(['seapraad. eile oli ka', 'kirjas on PÄEVASUPP. päeva pole öeldud', 'magustoit on sees. kus sees v']), 2.6); } }); }
      { const x = -7, z = 11, y = maa(x, z); B(x - .9, y + .42, z - .22, x + .9, y + .5, z + .22, PUIT); for (const e of [-.75, .68]) B(x + e, y - .2, z - .2, x + e + .08, y + .42, z + .2, TUME); K.takista(x - .9, y, z - .22, x + .9, y + .48, z + .22); K.iste(x, z, 0, { h: .5, y }); }
    },
    sees: {
      kohvik: {
        h: 3.4, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -11.4, -4, 9.6, 9.6, 3.4, 0xd8cdb4, 0x8a6036);
          K.uks(-.95, 9.55, PI, { to: null, label: 'Mine õue', w: 2 });
          for (const x of [-8.8, -5.2, 3.6, 7.2]) { B(x - 1.4, .9, 9.56, x + 1.4, 2.9, 9.6, 0xa8c8d8); B(x - .03, .9, 9.54, x + .03, 2.9, 9.56, VALGE); B(x - 1.5, 2.9, 9.45, x + 1.5, 3.1, 9.56, ROHE); }
          for (const x of [-6, 3]) K.valgus(x, 3, 2, 0xffe8c0, 8, 14);
          B(-11.4, 0, -4, 9.6, 1, -3.96, ROHE);
          B(-8.5, 0, -2, -3.5, 1.05, -1.2, PUIT, true); B(-8.6, 1.05, -2.05, -3.4, 1.12, -1.15, TUME); for (const [x, m] of [[-7.8, 0xb8702a], [-6.8, 0x6a8a3a], [-5.8, 0xe8d8a0]]) K.mesh(new T.CylinderGeometry(.3, .24, .22, 10), K.mat(m), x, 1.23, -1.6);
          silt(K, 'PÄEVAPRAAD 5 €\nSUPP 2 €\nÕLU 3 €', 2.6, 1.1, -6, 2.3, -3.93, 0, { bg: '#202622', fg: '#f4f4e8' });
          const kokk = K.inimene({ x: -6, z: -2.8, a: 0, pose: 'tootab', nimi: 'kokk Ülle', look: { age: 55, woman: true, hair: 0x8a4a2a, top: 0xf0f0ec, skin: 0xf0c8a8 }, jutt: ['lõuna lõpeb kohe', 'kaste on majast', 'taldrik tagasi letile', 'juurde saab, kui ilusti küsid'] });
          const osta = (id, x, hind, label, fn) => K.tegu({ id, x, z: -.5, r: 1, label, fn() { const g = G(); if (!g.maksa(hind)) return g.say(kokk, 'raha enne, sööma pärast', 2.2); g.fx('gulp'); fn(g, o()); } });
          osta('praad', -7.6, 5, 'Söö päevapraad 5 €', (g, s) => { g.say(g.P, K.pick(['kõht täis, silmad kinni', 'kartul oli sordiaretusest', 'kotlet suur nagu rusikas']), 2.4); if (!s.pr) { s.pr = 1; g.add(40, 'sõid Jõgeva hotellis lõunat'); } });
          osta('supp', -6, 2, 'Söö suppi 2 €', g => g.say(g.P, K.pick(['kuum. KUUM', 'leidsin lihatüki!', 'nagu kodus, ainult puhas']), 2.2));
          osta('olu', -4.4, 3, 'Võta õlu 3 €', g => { if (g.S) { g.S.drunk = Math.min(100, (g.S.drunk || 0) + 10); g.S.joodud = (g.S.joodud || 0) + 1; } g.say(g.P, K.pick(['lõunaõlu ei loe', 'külm ja korralik', 'töö juurde enam ei lähe']), 2.2); });
          for (const [x, z] of [[-7.5, 4.5], [-3.5, 6], [5, 2.5]]) { K.asi('laud_ymar', x, z, 0); K.asi('tool', x - .9, z, H2); K.asi('tool', x + .9, z, -H2); K.iste(x - .9, z, H2, { h: .46 }); K.iste(x + .9, z, -H2, { h: .46 }); }
          K.inimene({ x: 4.1, z: 2.5, a: H2, pose: 'istub', nimi: 'autojuht Peeter', look: { age: 46, hair: 0x4a3a2a, top: 0x2a4a7a, skin: 0xd9a27c }, jutt: ['käin siin iga päev. naine ei tea', 'supp on parem kui eile', 'Tartusse on tund. prae järel kaks'] });
          B(5.4, 0, -2.6, 8.4, 1.1, -1.9, PUIT, true); B(5.3, 1.1, -2.65, 8.5, 1.17, -1.85, TUME); silt(K, 'VASTUVÕTT', 2, .36, 6.9, 2.6, -3.93, 0, { bg: '#2f6a4a', fg: '#f2efe6' });
          const admin = K.inimene({ x: 6.9, z: -3.2, a: 0, pose: 'tootab', nimi: 'administraator Kaie', look: { age: 34, woman: true, hair: 0xd8b060, top: 0x2f6a4a, skin: 0xf0c8a8 }, jutt: ['vaba tuba on. kõik on vabad', 'hommikusöök kella kümneni', 'palun ilma Opelita tuppa', 'vannis ei praeta'] });
          K.tegu({ id: 'voti', x: 6.9, z: -.9, r: 1.2, label: () => o().voti ? 'Anna võti tagasi' : 'Võta toa võti 10 €', fn() { const g = G(), s = o(); if (s.voti) { s.voti = 0; g.fx('clank'); return g.say(admin, 'padi on alles v', 2.4); } if (!g.maksa(10)) return g.say(admin, 'kümme eurot, mitte kümme lubadust', 2.4); s.voti = 1; g.fx('clank'); g.say(admin, 'tuba kaheksa, trepist üles', 2.6); if (!s.vk) { s.vk = 1; g.add(30, 'võtsid Jõgeval hotellitoa'); } } });
          for (let i = 0; i < 7; i++) B(8.2, 0, 4 + i * .45, 9.6, (i + 1) * .34, 4.45 + i * .45, PUIT, true); silt(K, 'TOAD', .9, .3, 9.56, 3, 3.4, -H2, { bg: '#2f6a4a', fg: '#f2efe6' });
          K.uks(8.15, 3.3, -H2, { to: 'tuba', label: 'Mine tuppa', w: 1 }); B(9.55, 0, 2.8, 9.6, 2.3, 3.8, 0x5a3a22);
          K.asi('lill', -10.8, 8.8, 0); K.asi('lill', 8.8, -.2, 0);
        }
      },
      tuba: {
        h: 2.8, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -3.6, -2.6, 3.6, 3, 2.8, 0xb8c4c0, 0x9a7446);
          B(-.6, 0, 2.96, .6, 2.3, 3, 0x5a3a22); K.uks(0, 2.92, PI, { to: 'kohvik', label: 'Mine alla', w: 1.1 });
          K.valgus(0, 2.4, 0, 0xffd8a0, 7, 9);
          B(-1.2, .9, -2.58, 1.2, 2.3, -2.54, 0xa8c8d8); B(-.03, .9, -2.54, .03, 2.3, -2.52, VALGE); for (const e of [-1.55, 1.2]) B(e, .7, -2.56, e + .35, 2.45, -2.5, 0x8a3a3a);
          K.asi('voodi', -2.6, -1.4, 0); K.asi('telekas', 3.1, -.6, -H2, { y: .6 }); B(2.8, 0, -1.2, 3.5, .6, 0, PUIT, true); K.asi('tugitool', 1.1, -.6, H2); K.iste(1.1, -.6, H2, { h: .45 }); K.asi('kapp', 3.1, 2.2, -H2);
          K.tegu({ id: 'voodi', x: -2.3, z: .2, r: 1.2, label: 'Hüppa voodile', fn() { const g = G(), s = o(); s.hy = (s.hy || 0) + 1; g.fx(s.hy % 4 ? 'hit' : 'ow'); g.say(g.P, ['vedrud laulavad', 'peaaegu lakke', 'naaber koputab', 'PEA VASTU LAGE'][(s.hy - 1) % 4], 2.4); } });
          K.tegu({ id: 'telekas', x: 1.9, z: .4, r: 1.1, label: 'Vaheta kanalit', fn() { G().say(G().P, K.pick(['ilmateade: Jõgeval külm', 'saade kartulitest. põnev', 'ainult lumi. v on see aken']), 2.4); } });
          K.tegu({ id: 'seep', x: -.9, z: 2, r: 1, label: 'Topi seep taskusse', fn() { const g = G(), s = o(); if (s.se) return g.say(g.P, 'teist enam pole', 2); s.se = 1; g.fx('clank'); g.add(10, 'näppasid hotelliseebi'); g.say(g.P, 'see on suveniir', 2.2); } });
          B(-3.5, 0, 1.6, -2.6, .85, 2.9, VALGE, true); K.mesh(new T.BoxGeometry(.16, .1, .1), K.mat(0xf0a8c0), -2.9, .9, 2);
        }
      }
    }
  });
}
