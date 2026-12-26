// Jõgeva ööklubi Höövelkaater: the big grey corrugated hall by Jaama street with a neon sign and a bouncer outside, the dance floor, bar, DJ and cloakroom inside. Frame: the middle of the house, +z its front door (west), towards Jaama street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PLEKK = 0x5c6670, RIBI = 0x4a525c, TUME = 0x23252a, ROOSA = 0xff4aa0, SININE = 0x3ac8ff, PUIT = 0x8a5a2a, KOLL = 0xf2c12e;
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; };
  Koht({
    id: 'jogeva_ooklubi', nimi: 'ööklubi Höövelkaater', x: 97160, z: 73842, a: 5.061, r: 60, kaugus: 450, etak: [401266], jata: false, takso: [97123, 73851, 0.33], tapp: [],
    valis(K) {
      const G = () => K.G, o = () => K.o, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      B(-24, -2.5, 6.3, 16.1, 7, 19.2, PLEKK, true); B(3.6, -2.5, -29.5, 16.1, 7, 6.3, PLEKK, true); B(-24.3, 7, 6, 16.4, 7.4, 19.5, TUME); B(3.3, 7, -29.8, 16.4, 7.4, 6, TUME);
      for (let x = -23.2; x < 16; x += 1.2) B(x, -.5, 19.2, x + .12, 7, 19.25, RIBI); for (let z = -29; z < 19; z += 1.2) B(16.1, -.5, z, 16.15, 7, z + .12, RIBI);
      const dy = maa(-4, 21);
      B(-5.6, dy, 19.2, -2.4, dy + 3.2, 19.3, TUME); B(-5.1, dy, 19.3, -2.9, dy + 2.8, 19.36, 0x6a2a6a); B(-4.02, dy, 19.36, -3.98, dy + 2.8, 19.38, TUME); B(-6.4, dy + 3.3, 19.2, -1.6, dy + 3.55, 21.2, ROOSA);
      silt(K, 'ÖÖKLUBI', 6, 1, -4, 5.9, 19.3, 0, { bg: '#23252a', fg: '#3ac8ff' }); silt(K, 'HÖÖVELKAATER', 11, 1.3, -4, 4.6, 19.3, 0, { bg: '#23252a', fg: '#ff4aa0' });
      { const s = K.mesh(new T.TorusGeometry(1.1, .1, 6, 22), K.mat(SININE, { emissive: SININE, emissiveIntensity: .7 }), 4.4, 5.2, 19.32); for (let i = 0; i < 10; i++) { const u = i / 10 * PI * 2; K.mesh(new T.ConeGeometry(.18, .4, 3), s.material, 4.4 + Math.sin(u) * 1.3, 5.2 + Math.cos(u) * 1.3, 19.32).rotation.z = -u; } }
      silt(K, 'R ja L  22-06\nPILET 3 €', 1.9, .8, -.6, dy + 1.8, 19.3, 0, { bg: '#f2c12e', fg: '#202020' });
      K.uks(-4, 19.45, 0, { to: 'saal', label: 'Mine klubisse', y: dy, w: 2.2 });
      const uksehoidja = K.inimene({ x: -6.7, z: 20.4, y: maa(-6.7, 20.4), a: 0, pose: 'seisab', nimi: 'turvamees Raul', look: { age: 36, hair: 0x2a2018, beard: true, top: 0x14161a, skin: 0xd9a27c }, jutt: ['dresside keeld ei kehti, muidu klubi tühi', 'nime pole vaja, nägu jääb meelde', 'eile visati üks välja. ukse vahelt tagasi'] });
      K.tegu({ id: 'jutt', x: -6.7, z: 21.7, y: maa(-6.7, 21.7), r: 1.2, label: 'Näita dokumenti', fn() { G().say(uksehoidja, K.pick(['see on kalastuskaart. käib küll', 'pildil oled ilusam', 'vanust on. mõistust vaatame sees']), 2.8); } });
      for (const x of [-1.8, -.4, 1, 2.4]) { const y = maa(x, 22); B(x - .05, y - .2, 21.9, x + .05, y + 1, 22, 0xc0c4c8, true); } B(-1.8, maa(.3, 22) + .9, 21.92, 2.4, maa(.3, 22) + .96, 21.98, 0x8a1c2a);
      { const x = 9, z = 21, y = maa(x, z); B(x - .2, y - .2, z - .2, x + .2, y + .9, z + .2, TUME, true);
        K.tegu({ id: 'tuhatoos', x, z: z + 1, y, r: 1.2, label: 'Kuula jutte suitsunurgas', fn() { const g = G(), s = o(); s.su = (s.su || 0) + 1; g.say(g.P, ['üks mees müüs naabri saekaatri maha', 'DJ on päeval raamatupidaja', 'vanasti lõigati siin laudu, nüüd ainult tantsu', 'viimane buss läks 2009'][(s.su - 1) % 4], 3); } }); }
      { const x = 13, z = 21.5, y = maa(x, z); for (let i = 0; i < 5; i++) K.mesh(new T.CylinderGeometry(.22, .22, 2.6, 8), K.mat(PUIT), x + (i % 3) * .46 - .46, y + .22 + (i > 2 ? .4 : 0), z).rotation.x = H2; K.takista(x - .7, y, z - 1.3, x + .7, y + .8, z + 1.3); }
    },
    sees: {
      saal: {
        h: 4.2, tee(K) {
          const G = () => K.G, o = () => K.o, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s);
          K.pind(-16, 6.6, 8, 18.9, 0); B(-16, -.2, 6.6, 8, 0, 18.9, 0x34302e); B(-16, 4.2, 6.6, 8, 4.35, 18.9, 0x14141a); B(-16.2, 0, 6.6, -16, 4.2, 18.9, 0x3a2a4a, true); B(8, 0, 6.6, 8.2, 4.2, 18.9, 0x3a2a4a, true); B(-16, 0, 6.4, 8, 4.2, 6.6, 0x2a2a3a, true); B(-16, 0, 18.9, 8, 4.2, 19.1, 0x2a2a3a, true);
          K.uks(-4, 18.85, PI, { to: null, label: 'Mine õue', w: 2.2 });
          K.valgus(-4, 3.6, 12, 0xff60c0, 7, 14); K.valgus(3, 3.4, 11, 0x60c8ff, 6, 11); K.valgus(-12, 3, 12, 0xffd8a0, 5, 10);
          const plaat = [0xff4aa0, 0x3ac8ff, 0xf2c12e, 0x6ae070].map(c => new T.MeshBasicMaterial({ color: c })); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) K.mesh(new T.BoxGeometry(1.25, .02, 1.25), plaat[(i + j * 3) % 4], -7 + i * 1.35, .012, 8.8 + j * 1.35);
          const pall = K.mesh(new T.IcosahedronGeometry(.45, 1), K.mat(0xd8dce4, { flatShading: true, emissive: 0x505868 }), -4.3, 3.6, 11.5); K.lahti(pall); K.tick((dt, t) => { pall.rotation.y = t * .6; const k = .55 + .45 * Math.sin(t * 2.2); plaat.forEach((m, i) => m.color.setHSL((i / 4 + Math.floor(t * .8) * .25) % 1, .8, .34 + .14 * (i % 2 ? k : 1 - k))); });
          B(-6.4, 0, 6.6, -2.2, .45, 8, TUME, true); B(-5.6, .45, 7.4, -3, 1.45, 7.9, 0x4a2a5a, true); for (const x of [-5, -3.6]) K.mesh(new T.CylinderGeometry(.28, .28, .06, 14), K.mat(0x101014), x, 1.49, 7.65);
          for (const x of [-8, -1]) { B(x - .45, 0, 6.6, x + .45, 2, 7.3, 0x14141a, true); for (const y of [.6, 1.5]) K.mesh(new T.CylinderGeometry(.3, .3, .05, 12), K.mat(0x55585e), x, y, 7.32).rotation.x = H2; }
          silt(K, 'DJ HÖÖVEL', 3, .5, -4.3, 3, 6.62, 0, { bg: '#23252a', fg: '#3ac8ff' });
          const dj = K.inimene({ x: -4.3, z: 6.95, y: .45, a: 0, pose: 'tootab', nimi: 'DJ Höövel', look: { age: 29, hair: 0x2a9a8a, top: 0xf2c12e, skin: 0xecc4a4 }, jutt: ['KÄED ÜLES JÕGEVA', 'soovilugusid võtan õlle eest', 'järgmine lugu on sama mis eelmine'] });
          K.tegu({ id: 'soov', x: -2.6, z: 8.8, r: 1.1, label: 'Küsi soovilugu', fn() { G().say(dj, K.pick(['seda ma ei mängi. jälle', 'aeglane tuleb viie ajal', 'lõõtsalugu? siin on KLUBI']), 2.6); } });
          K.tegu({ id: 'tants', x: -4.3, z: 11.5, r: 2.2, label: 'Tantsi põrandal', fn() { const g = G(), s = o(); s.ta = (s.ta || 0) + 1; g.fx('cheer'); g.say(g.P, K.pick(['puusad ei kuula', 'see oli robot. vana robot', 'kõik vaatavad. hea', 'põlv ütles naks']), 2.4); if (s.ta == 3) g.add(50, 'tantsisid Jõgeva põranda soojaks'); } });
          for (const [x, z, a, n, t, w] of [[-6.4, 10.4, 1.2, 'Kristi', 0xd83a7a, true], [-2.4, 12.6, -2, 'Marko', 0x2a6ac8, false], [-5.2, 13.6, 2.8, 'Jaanika', 0x6ae070, true]]) K.inimene({ x, z, a, pose: 'tantsib', nimi: n, look: { age: 27, woman: w, hair: w ? 0xd8b060 : 0x5a3a20, top: t, skin: 0xecc4a4 }, jutt: ['MIDA? EI KUULE', 'mu sõbranna kadus garderoobi', 'sa tantsid nagu isa'] });
          B(4.4, 0, 8.6, 5.3, 1.1, 15, PUIT, true); B(4.3, 1.1, 8.55, 5.4, 1.17, 15.05, TUME); for (const y of [1.2, 1.9]) { B(7.7, y, 9, 8, y + .06, 14.6, PUIT); for (let z = 9.2; z < 14.5; z += .4) K.mesh(new T.CylinderGeometry(.06, .06, .34, 6), K.mat([0x3a7a3a, 0xa85a20, 0xd8d8e0][Math.round(z * 5) % 3]), 7.85, y + .24, z); }
          silt(K, 'ÕLU 3 €\nSHOTT 2 €', 1.8, .9, 7.96, 3.1, 11.8, -H2, { bg: '#23252a', fg: '#f2c12e' });
          const baar = K.inimene({ x: 6.4, z: 11.8, a: -H2, pose: 'tootab', nimi: 'baarman Siim', look: { age: 31, hair: 0x8a5a30, top: 0x14161a, skin: 0xd9a27c }, jutt: ['klaasid tagasi', 'kraanist tuleb ainult vahtu, pudel on kindlam', 'arve jääb sulle meelde. mulle ka'] });
          const jook = (id, z, hind, joove, label, txt) => K.tegu({ id, x: 3.6, z, r: 1, label, fn() { const g = G(); if (!g.maksa(hind)) return g.say(baar, 'võlgu ei vala', 2.2); g.fx('gulp'); if (g.S) { g.S.drunk = Math.min(100, (g.S.drunk || 0) + joove); g.S.joodud = (g.S.joodud || 0) + 1; } g.say(g.P, K.pick(txt), 2.2); } });
          jook('olu', 10, 3, 10, 'Võta õlu 3 €', ['AHH', 'soe õlu, kallis klubi', 'pool läks särgile']); jook('shott', 13, 2, 16, 'Võta shott 2 €', ['ihh', 'see oli puhas höövlilaast', 'silmad käisid ringi']);
          B(-16, 0, 15.4, -12.6, 1.05, 15.8, PUIT, true); for (let x = -15.6; x < -12.8; x += .55) B(x, 1.2, 18.4, x + .4, 2.2, 18.75, [0x6a3a2a, 0x2a4a6a, 0x4a5a2a][Math.round(x * 9) % 3 * -1 || 0]); silt(K, 'GARDEROOB 1 €', 2.4, .4, -14.3, 2.8, 18.86, PI, { bg: '#23252a', fg: '#f4f4ee' });
          const garde = K.inimene({ x: -14, z: 17, a: PI, pose: 'seisab', nimi: 'garderoobitädi Aino', look: { age: 67, woman: true, hair: 0xc8c0b4, top: 0x6a2a4a, skin: 0xecc4a4 }, jutt: ['numbrit ära söö', 'see pole sinu jope', 'mina lähen kell kaks, jope jääb'] });
          K.tegu({ id: 'jope', x: -13.5, z: 14.4, r: 1.2, label: () => o().jo ? 'Küsi jope tagasi' : 'Anna jope hoiule 1 €', fn() { const g = G(), s = o(); if (s.jo) { s.jo = 0; return g.say(garde, K.pick(['siin. mingi jope', 'su jopes oli kurk']), 2.4); } if (!g.maksa(1)) return g.say(garde, 'euro, kullake', 2.2); s.jo = 1; g.fx('clank'); g.say(garde, 'number kolmteist', 2.2); } });
          for (const z of [8, 11]) { K.asi('diivan', -15.3, z, H2, {}); K.iste(-15.2, z, H2, { h: .45 }); }
          K.asi('laud_ymar', -13.6, 9.5, 0);
          K.tegu({ id: 'diivan', x: -13.2, z: 12.3, r: 1.1, label: 'Katsu diivani vahele', fn() { const g = G(), s = o(); if (!s.mu) { s.mu = 1; g.fx('clank'); g.add(20, 'leidsid diivani vahelt mündi'); return g.say(g.P, 'kakskümmend senti!', 2.2); } g.say(g.P, K.pick(['kleepub', 'kellegi king', 'parem ei tea']), 2.2); } });
        }
      }
    }
  });
}
