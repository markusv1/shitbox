// Kuremaa loss: the white late classicist manor house by the lake with three gabled wings and flat columns, the small stone granary, a ball hall, the old farm school room. Frame: the middle of the house, +z the lake (south), +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VALGE = 0xf4f1e6, SEIN = 0xe9e4d2, KIVI = 0x8d877b, KATUS = 0x6a3b32, KLAAS = 0x384a5a;
  const nurk = (K, m, pts, o) => { const p = [], [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], d = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = d < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); };
  const kelp = (K, x0, z0, x1, z1, y, h, m) => { const d = Math.min(x1 - x0, z1 - z0) / 2, A = [x0, y, z0], B = [x1, y, z0], C = [x1, y, z1], D = [x0, y, z1], wide = x1 - x0 > z1 - z0, E = wide ? [x0 + d, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z0 + d], F = wide ? [x1 - d, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z1 - d]; if (wide) { nurk(K, m, [A, B, F, E], [0, 1, -1]); nurk(K, m, [C, D, E, F], [0, 1, 1]); nurk(K, m, [B, C, F], [1, 1, 0]); nurk(K, m, [D, A, E], [-1, 1, 0]); } else { nurk(K, m, [B, C, F, E], [1, 1, 0]); nurk(K, m, [D, A, E, F], [-1, 1, 0]); nurk(K, m, [A, B, E], [0, 1, -1]); nurk(K, m, [C, D, F], [0, 1, 1]); } };
  const raam = (K, x, y, z, a, w, h, kaar) => { const s = Math.sin(a), c = Math.cos(a), k = (dx, dy, ww, hh, out, m) => K.kastR(x + dx * c + s * out, z - dx * s + c * out, a, ww / 2, .03, y + dy, y + dy + hh, K.mat(m), false); k(0, -.1, w + .3, h + .24, .02, VALGE); k(0, 0, w, h, .05, KLAAS); k(0, 0, .07, h, .08, VALGE); k(0, h * .68, w, .07, .08, VALGE); k(0, -.16, w + .44, .1, .08, 0xcfc8b4); if (kaar) k(0, h + .14, w + .44, .14, .08, 0xcfc8b4); };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand, lagi) => { const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); B(x0, h, z0, x1, h + .15, z1, lagi); B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true); return B; };
  Koht({
    id: 'kuremaa_loss', nimi: 'Kuremaa loss', x: 104780, z: 74387, a: .249, r: 75, kaugus: 450, etak: [405357, 408433], jata: false, takso: [104788, 74364, 0.0], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const osa = (x0, z0, x1, z1) => { B(x0, -3, z0, x1, 8.6, z1, SEIN, true); B(x0 - .08, -3, z0 - .08, x1 + .08, .9, z1 + .08, KIVI); B(x0 - .1, 4.55, z0 - .1, x1 + .1, 4.8, z1 + .1, VALGE); B(x0 - .25, 8.35, z0 - .25, x1 + .25, 8.7, z1 + .25, VALGE); };
      osa(-26.7, -10.1, 25.4, 6.3); kelp(K, -27.1, -10.5, 25.8, 6.7, 8.7, 3.6, KATUS);
      const risaliit = (x0, x1, z1) => { osa(x0, 6, x1, z1); const m = (x0 + x1) / 2, h = 11.4; nurk(K, SEIN, [[x0, 8.7, z1], [x1, 8.7, z1], [m, h, z1]], [0, 0, 1]); nurk(K, KATUS, [[x0 - .3, 8.75, z1 + .3], [m, h + .25, z1 + .3], [m, h + .25, 0], [x0 - .3, 8.75, 0]], [-1, 2, 0]); nurk(K, KATUS, [[m, h + .25, z1 + .3], [x1 + .3, 8.75, z1 + .3], [x1 + .3, 8.75, 0], [m, h + .25, 0]], [1, 2, 0]); for (const s of [-1, 1]) { const L = Math.hypot(m - x0, h - 8.7), k = K.mesh(new T.BoxGeometry(L + .2, .2, .2), K.mat(VALGE), m + s * (m - x0) / 2, (8.7 + h) / 2 + .1, z1 + .15); k.rotation.z = -s * Math.atan2(h - 8.7, m - x0); } const q = K.mesh(new T.CircleGeometry(1.05, 14, 0, PI), K.mat(KLAAS), m, 9.05, z1 + .05); q.rotation.y = 0; K.mesh(new T.TorusGeometry(1.12, .09, 4, 14, PI), K.mat(VALGE), m, 9.05, z1 + .07); B(m - .04, 9.05, z1 + .04, m + .04, 10.05, z1 + .1, VALGE); B(m - 1.2, 8.95, z1, m + 1.2, 9.05, z1 + .14, VALGE); };
      risaliit(-26.7, -17.2, 9.8); risaliit(-11.1, 9.2, 8.3); risaliit(15.3, 25.4, 9.9);
      const pilaster = (x, z, s) => { B(x - .26, .9, z, x + .26, 8.1, z + s * .14, VALGE); B(x - .42, 7.9, z, x + .42, 8.2, z + s * .2, VALGE); for (const e of [-.34, .34]) B(x + e - .13, 7.7, z, x + e + .13, 7.95, z + s * .21, 0xd6cfba); B(x - .36, .9, z, x + .36, 1.15, z + s * .2, VALGE); };
      for (const x of [-26.3, -23.3, -20.4, -17.6]) pilaster(x, 9.8, 1); for (const x of [15.7, 18.7, 22, 25]) pilaster(x, 9.9, 1); for (const x of [-10.6, -6.6, -2.6, 1, 5, 8.7]) pilaster(x, 8.3, 1);
      const akn = (x, z, a) => { raam(K, x, 1.55, z, a, 1.25, 2.3); raam(K, x, 5.45, z, a, 1.25, 2.3, 1); };
      for (const x of [-24.8, -21.85, -19]) akn(x, 9.8, 0); for (const x of [17.2, 20.35, 23.5]) akn(x, 9.9, 0); for (const x of [-8.6, -4.6, 3, 6.9]) akn(x, 8.3, 0); for (const x of [-14.1, 12.2]) akn(x, 6.3, 0);
      for (let x = -23.8; x <= 23; x += 3.6) if (Math.abs(x + .6) > 2.6) akn(x, -10.1, PI); for (const z of [-6.5, -2, 2.5]) { akn(-26.7, z, -H2); if (z != -2) akn(25.4, z, H2); }
      const uks = (x, z, a) => { const s = Math.cos(a); B(x - 1.05, 0, z, x + 1.05, 3.5, z + s * .06, VALGE); B(x - .85, 0, z, x + .85, 2.8, z + s * .1, 0x5a3a26); B(x - .02, 0, z, x + .02, 2.8, z + s * .12, 0x2e1c10); B(x - .8, 2.9, z, x + .8, 3.35, z + s * .12, KLAAS); };
      uks(-1, -10.1, PI); uks(-1, 8.3, 0); uks(20.35, -10.1, PI);
      for (const [z, s] of [[-10.1, -1], [8.3, 1]]) for (let i = 0; i < 4; i++) B(-3.4 + i * .15, -1.6, Math.min(z, z + s * (2 - i * .42)), 1.4 - i * .15, -.12 + i * .04, Math.max(z, z + s * (2 - i * .42)), 0xaaa396);
      K.pind(-3.4, -12.1, 1.4, -10.1, (x, z) => Math.max(maa(x, z), 0)); K.pind(-3.4, 8.3, 1.4, 10.3, (x, z) => Math.max(maa(x, z), 0));
      for (const x of [-12, 4]) B(x - 1, 9.5, -5.6, x, 13.2, -4.8, 0xc9c2ae);
      { const q = K.silt('KUREMAA', 3.2, .55, { bg: '#f4f1e6', fg: '#4a3a2a' }); q.position.set(-1, 3.95, -10.3); q.rotation.y = PI; }
      K.uks(-1, -10.2, PI, { to: 'saal', label: 'Mine lossi', w: 1.7 }); K.uks(-1, 8.4, 0, { to: 'saal', label: 'Mine lossi', w: 1.7 }); K.uks(20.35, -10.2, PI, { to: 'kool', label: 'Mine põllukooli' });
      const y = maa(-55.8, -35), AY = Math.min(y, 0), aed = 0xd9c9a4;
      B(-65.4, AY - 2, -40.9, -45.7, y + 3.4, -29.6, aed, true); B(-65.5, AY - 2, -41, -45.6, y + .5, -29.5, KIVI); kelp(K, -65.9, -41.4, -45.2, -29.1, y + 3.4, 2.8, 0xa0503a);
      for (const x of [-63, -59.5, -55.5]) { B(x - .9, y, -41, x + .9, y + 2.2, -40.9, 0x5a4a38); K.mesh(new T.CircleGeometry(.9, 12, 0, PI), K.mat(0x5a4a38), x, y + 2.2, -41.01).rotation.y = PI; }
      B(-51.7, y, -41, -50.1, y + 2.3, -40.9, 0x6a4426);
      { const q = K.silt('AIT', 1.1, .4, { bg: '#e8dcb8', fg: '#3a2a18' }); q.position.set(-50.9, y + 2.75, -41.05); q.rotation.y = PI; }
      K.uks(-50.9, -41, PI, { to: 'ait', label: 'Mine aita', y });
      K.tegu({ id: 'jarv', x: -5, z: 12.5, y: maa(-5, 12.5), r: 2, label: 'Vaata järve poole', fn() { G().say(G().P, K.pick(['järv on seal all, usu mind', 'mõisnik kõndis siit ujuma', 'ma võiks ka nii elada', 'kaks korrust ja järv, mitte nagu meie paneelikas']), 2.6); } });
      K.tegu({ id: 'sammas', x: -23.3, z: 11, y: maa(-23.3, 11), r: 1.6, label: 'Kallista pilastrit', fn() { const g = G(), o = K.o; o.sam = (o.sam || 0) + 1; g.say(g.P, K.pick(['see pole sammas, see on reljeef', 'lame nagu eilne õlu', 'ta ei kallistanud vastu']), 2.4); if (o.sam == 1) g.add(30, 'toetasid Kuremaa arhitektuuri'); } });
      const am = K.inimene({ x: 3.5, z: -12.6, y: maa(3.5, -12.6), a: PI, pose: 'seisab', nimi: 'Aadu', look: { age: 66, hair: 0xb8b0a4, beard: true, top: 0x3a4632, skin: 0xd9a27c }, jutt: ['ma niidan siin muru, mitte ei juhata', 'lossis on vaim. tema maksab ka piletit', 'ait on seal taga, hiired ka', 'järve äärde alla, mitte läbi akna'] });
      K.tegu({ id: 'aadu', x: 3.5, z: -13.9, y: maa(3.5, -13.9), r: 1.4, label: 'Küsi mõisniku kohta', fn() { G().say(am, K.pick(['läks ära, võtmeid ei jätnud', 'tal oli nii suur maja, et eksis ära', 'viimati nähti teda puhveti juures']), 2.8); } });
    },
    sees: {
      saal: {
        h: 4.4, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -11, -9.8, 9, 7.9, 4.4, 0xf0e4c4, 0x8a5a30, 0xf8f4ea), c = K.mat;
          for (let x = -10.4; x < 9; x += 1.3) B(x, 0, -9.8, x + .05, .006, 7.9, 0x744a26);
          for (const x of [-10.95, 8.95]) for (const z of [-7, -3, 1, 5]) { B(x - .06, .1, z - .3, x + .06, 4.1, z + .3, VALGE); B(x - .1, 4.1, z - .45, x + .1, 4.4, z + .45, 0xd8b048); }
          for (const [x, z] of [[-7, 7.86], [-4.2, 7.86], [2.4, 7.86], [5.6, 7.86]]) { B(x - .8, .9, z - .04, x + .8, 3.4, z + .02, VALGE); B(x - .7, 1, z - .07, x + .7, 3.3, z - .02, 0x9fc4d8); B(x - 1.1, .2, z - .2, x - .75, 3.6, z - .05, 0x8a2a30); B(x + .75, .2, z - .2, x + 1.1, 3.6, z - .05, 0x8a2a30); }
          K.uks(-1, -9.72, 0, { to: null, label: 'Mine õue', w: 1.7 }); K.uks(-1, 7.82, PI, { to: null, label: 'Mine terrassile', w: 1.7 });
          B(8.93, 0, -5.7, 8.98, 2.5, -4.1, 0x5a3a26); K.uks(8.9, -4.9, -H2, { to: 'kool', label: 'Mine põllukooli' });
          K.asi('kroonlyhter', -1, -1, 0, { y: 3.1 });
          for (const z of [-4.5, 3]) K.valgus(-1, 3.4, z, 0xffe2b0, 9, 16);
          B(-10.8, 0, 2.4, -8.6, .95, 4.4, 0x141416, true); B(-8.6, .72, 2.5, -8.25, .82, 4.3, 0xf4f1ea); for (let z = 2.6; z < 4.3; z += .18) B(-8.55, .82, z, -8.35, .85, z + .07, 0x141416); B(-10.9, .95, 2.4, -9, 1.02, 4.4, 0x222226);
          K.asi('taburet', -7.7, 3.4, 0);
          K.tegu({ id: 'klaver', x: -7.4, z: 3.4, r: 1.3, label: 'Mängi klaverit', fn() { const g = G(), s = o(); s.kl = (s.kl || 0) + 1; g.fx('accordion'); g.say(g.P, K.pick(['ühe sõrmega, aga südamega', 'kolm nooti, kõik valed', 'mõisaproua keeraks hauas teist külge', 'see oli hällilaul traktorile']), 2.6); if (s.kl == 2) g.add(40, 'andsid mõisas kontserdi'); } });
          for (const [x, col] of [[3, 0x2a4a6a], [5.4, 0x6a2a3a]]) { B(x - .7, 1.9, -9.8, x + .7, 3.7, -9.74, 0xc8a03a); B(x - .58, 2.02, -9.74, x + .58, 3.58, -9.72, col); B(x - .22, 2.7, -9.72, x + .22, 3.25, -9.7, 0xe0b898); B(x - .42, 2.02, -9.72, x + .42, 2.7, -9.7, 0x20242c); }
          K.tegu({ id: 'portree', x: 4.2, z: -8.6, r: 1.6, label: 'Jõllita portreed', fn() { G().say(G().P, K.pick(['ta vaatab täpselt minu rahakotti', 'see on mõisnik. v tema kokk', 'vurrud on ausad', 'silmad käivad kaasa. ma lähen ära']), 2.6); } });
          B(-6.5, 0, -9.7, -4, 1, -8.8, 0x5a3420, true); B(-6.6, 1, -9.75, -3.9, 1.08, -8.7, 0xe8e0cc);
          for (let i = 0; i < 6; i++) { K.mesh(new T.CylinderGeometry(.05, .02, .14, 8), c(0xf0d878), -6.2 + i * .28, 1.2, -9); B(-6.205 + i * .28, 1.08, -9.005, -6.195 + i * .28, 1.14, -8.995, 0xd8dce0); }
          const teener = K.inimene({ x: -5.2, z: -7.9, a: 0, pose: 'seisab', nimi: 'Hindrek', look: { age: 54, hair: 0x2a1c14, top: 0x17181a, skin: 0xe4b08c }, jutt: ['härrad, saabaste järgi otsustades mitte härrad', 'vahuvein on proovimiseks, mitte pesemiseks', 'parkett on vanem kui teie võlad', 'ball algab siis, kui keegi oskab valssi'] });
          K.tegu({ id: 'vein', x: -5.2, z: -6.8, r: 1.3, label: 'Joo mõisa vahuveini 3 €', fn() { const g = G(); if (!g.maksa(3)) return g.say(teener, 'mõisas võlgu ei jooda'); g.fx('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(g.P, K.pick(['mullid läksid ninna', 'maitseb nagu päranduseta jäämine', 'ma olen nüüd krahv']), 2.4); } });
          const daam = K.inimene({ x: 2.2, z: 1.4, a: -2, pose: 'tantsib', nimi: 'proua Ilse', look: { age: 61, woman: true, hair: 0xd8d0c4, top: 0x4a2a6a, skin: 0xecc4a4 }, jutt: ['ma tantsin kolmapäevast saati', 'ära astu kleidile', 'muusikat pole, aga mind see ei sega'] });
          K.tegu({ id: 'valss', x: .8, z: 1.2, r: 1.5, label: 'Tantsi valssi', fn() { const g = G(), s = o(); s.va = (s.va || 0) + 1; g.fx('stomp'); g.cheer?.(g.P); g.say(daam, K.pick(['üks kaks kolm, mitte üks kaks õlu', 'sa juhid nagu haagisega traktor', 'minu varbad andsid alla', 'täitsa talutav']), 2.6); if (s.va == 3) g.add(60, 'õppisid Kuremaal valssi, peaaegu'); } });
          for (const z of [-5, -1.5, 2]) { B(8.2, .4, z - .8, 8.9, .5, z + .8, 0x8a2a30); }
          for (const z of [-1.5, 2]) { K.takista(8.2, 0, z - .8, 8.9, .5, z + .8); K.iste(8.5, z, -H2, { h: .5 }); }
        }
      },
      kool: {
        h: 3.6, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, 9.4, -9.8, 25, 5.9, 3.6, 0xc8d4c0, 0x9a7448, 0xf0ece0), c = K.mat;
          K.uks(20.35, -9.72, 0, { to: null, label: 'Mine õue' }); B(9.42, 0, -5.7, 9.47, 2.5, -4.1, 0x5a3a26); K.uks(9.5, -4.9, H2, { to: 'saal', label: 'Mine saali' });
          for (const z of [-5, 1.5]) K.valgus(17, 3, z, 0xfff0d8, 8, 14);
          K.asi('tahvel', 24.85, -2, -H2, { w: 3.6, vana: 1 });
          for (const x of [16, 19]) for (const z of [-4, -1.5, 1]) K.asi('koolipink', x, z, H2, { vana: 1 }); for (const q of K.raam.asjad) if (q.n == 'koolipink' || q.n == 'kirjutuslaud') q.h = 1.3;
          const opet = K.inimene({ x: 23.3, z: -2, a: -H2, pose: 'seisab', nimi: 'agronoom Vaike', look: { age: 58, woman: true, hair: 0x6a5a4a, top: 0x4a5a3a, skin: 0xe2ae8a }, jutt: ['siin õpiti põldu pidama üle kaheksakümne aasta', 'kartul ei kasva jutust', 'lehm on neljamaoline, sina ühe', 'istu, kaks'] });
          K.tegu({ id: 'eksam', x: 22, z: -2, r: 1.5, label: 'Tee põllueksam', fn() { const g = G(), s = o(); s.ek = (s.ek || 0) + 1; g.say(opet, ['mitu tissi on lehmal', 'millal külvatakse rukist', 'mida sööb siga', 'kummast otsast lüpsad'][(s.ek - 1) % 4], 2); g.hiljem?.(2.1, () => { g.say(g.P, ['kaks, nagu kõigil', 'reede õhtul', 'kõike mida mina', 'sellest, mis ei löö'][(s.ek - 1) % 4], 2); g.hiljem?.(2.1, () => g.say(opet, K.pick(['läbi kukkunud', 'kolm miinus, miinus suurem', 'ma pole sellist asja näinud']), 2.2)); }); if (s.ek == 4) g.add(70, 'kukkusid põllueksamil neli korda'); } });
          const vx = 12.2, vz = 2.8; B(vx - .9, .55, vz - .45, vx + .7, 1.35, vz + .45, 0xece8e0); for (const [a, b] of [[-.4, .1], [.3, -.2]]) B(vx + a - .25, 1, vz + b - .46, vx + a + .25, 1.36, vz + b + .46, 0x4a2a1a); B(vx + .7, 1, vz - .25, vx + 1.25, 1.65, vz + .25, 0xece8e0); B(vx + 1.1, 1, vz - .2, vx + 1.4, 1.25, vz + .2, 0xe0a0a0); for (const a of [-.75, .5]) for (const b of [-.3, .3]) B(vx + a - .08, 0, vz + b - .08, vx + a + .08, .55, vz + b + .08, 0x3a2a20); B(vx - .5, .4, vz - .2, vx, .56, vz + .2, 0xe0a0a0); K.takista(vx - .9, 0, vz - .45, vx + 1.4, 1.5, vz + .45);
          K.tegu({ id: 'lehm', x: 12.2, z: 1.5, r: 1.4, label: 'Lüpsa õppelehma', fn() { const g = G(), s = o(); s.lu = (s.lu || 0) + 1; g.fx('splash'); g.say(g.P, K.pick(['ta on puust, aga piim tuli', 'muu', 'see oli kummist tiss', 'ämber on tühi, käed on märjad']), 2.4); if (s.lu == 1) g.add(30, 'lüpsid õppevahendit'); } });
          for (const z of [-9.4, -7.4]) K.asi('raamaturiiul', 24.6, z + 1, -H2, { vana: 1 });
          B(10.2, 0, -9.7, 12.6, .9, -9, 0x6a4a2a, true); for (let i = 0; i < 4; i++) { K.mesh(new T.CylinderGeometry(.16, .16, .3, 10), c(0xb8c8c0), 10.5 + i * .6, 1.05, -9.35); K.mesh(new T.SphereGeometry(.09, 8, 6), c([0xc8a060, 0x8a6a3a, 0xd8c888, 0x5a4a30][i]), 10.5 + i * .6, 1.0, -9.35); }
          K.tegu({ id: 'teravili', x: 11.4, z: -8.2, r: 1.3, label: 'Nuusuta teraproove', fn() { G().say(G().P, K.pick(['oder. õlle vanaisa', 'rukis, leiva lapsepõlv', 'see üks on hiiresitt', 'aevastasin purki']), 2.4); } });
        }
      },
      ait: {
        h: 3, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -65, -40.5, -46.2, -30.2, 3, 0xb8ac94, 0x7a5c3c, 0x5a4430), c = K.mat;
          K.uks(-50.9, -40.42, 0, { to: null, label: 'Mine õue' });
          K.valgus(-58, 2.6, -35.5, 0xffd8a0, 8, 13);
          for (let x = -63.5; x < -47; x += 3.4) B(x, 2.75, -40.5, x + .2, 3, -30.2, 0x4a3422);
          for (let i = 0; i < 9; i++) { const x = -64.3 + i % 3 * .75, z = -32.6 + (i / 3 | 0) * .8; K.mesh(new T.SphereGeometry(.42, 8, 6).scale(.85, 1.2, .85), c(i % 2 ? 0xc8b080 : 0xb89c6c), x, .45, z); } K.takista(-64.7, 0, -33, -62.4, 1, -30.5);
          K.tegu({ id: 'kott', x: -61.7, z: -31.8, r: 1.3, label: 'Tõsta viljakotti', fn() { const g = G(), s = o(); s.ko = (s.ko || 0) + 1; g.fx('ow'); g.say(g.P, K.pick(['SELG', 'see kaalub rohkem kui mu elu', 'hiir vaatas pealt ja naeris', 'mõisas oli selleks eraldi mees']), 2.4); if (s.ko == 3) g.add(40, 'tegid aidas trenni'); } });
          for (const x of [-57, -55.6, -54.2]) { K.mesh(new T.CylinderGeometry(.5, .5, 1.1, 10), c(0x7a5430), x, .55, -30.9); for (const y of [.2, .9]) K.mesh(new T.CylinderGeometry(.53, .53, .07, 10), c(0x3a3a3c), x, y, -30.9); K.ring(x, -30.9, .55, 0, 1.2); }
          K.tegu({ id: 'kali', x: -55.6, z: -32.2, r: 1.3, label: 'Joo tünnist kalja', fn() { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['hapu ja hea', 'selles on midagi ujumas', 'see ei olnud kali']), 2.4); } });
          B(-49.6, 0, -33.2, -47.8, .15, -31.6, 0x4a4a4e); B(-47.9, 0, -32.5, -47.8, 1.6, -32.3, 0x4a4a4e, true); B(-48.1, 1.4, -32.7, -47.75, 1.75, -32.1, 0xd8d4c8);
          K.tegu({ id: 'kaal', x: -48.9, z: -32.4, r: 1.2, label: 'Kaalu ennast viljakaalul', fn() { G().say(G().P, K.pick(['kaks kotti rukist', 'kaal palus, et ma maha astuks', 'sada kilo, millest pool on õlu', 'täpselt üks vaat']), 2.6); } });
          const ait = K.inimene({ x: -59, z: -36.5, a: .6, pose: 'tootab', nimi: 'aidamees Juhan', look: { age: 49, hair: 0x8a5a2a, beard: true, top: 0x6a5a40, skin: 0xd9a27c }, jutt: ['loen teri. olen kuuskümmend tuhat', 'kass on tööl, mina valvan kassi', 'sa ajasid mul arvu sassi', 'vili on kuiv, mina mitte'] });
          K.tegu({ id: 'sega', x: -58, z: -35.4, r: 1.4, label: 'Sega arvutus sassi', fn() { G().say(ait, K.pick(['ÜKS. jälle üks', 'seitseteist. kaheksa. KURAT', 'mine välja oma numbritega']), 2.4); } });
          B(-53, 0, -38, -52.2, .5, -37.2, 0x6a4a2a, true); K.mesh(new T.SphereGeometry(.2, 8, 6).scale(1.3, .8, 1), c(0x5a5a60), -52.6, .66, -37.6); K.mesh(new T.SphereGeometry(.12, 8, 6), c(0x5a5a60), -52.25, .78, -37.6); for (const z of [-37.67, -37.53]) K.mesh(new T.ConeGeometry(.04, .09, 4), c(0x5a5a60), -52.25, .92, z);
          K.tegu({ id: 'kass', x: -52.6, z: -36.2, r: 1.2, label: 'Silita aidakassi', fn() { const g = G(), s = o(); s.ka = (s.ka || 0) + 1; g.say(g.P, K.pick(['nurr', 'ta sõi enne hiire, ära musita', 'hammustas. armastusega']), 2.2); if (s.ka == 1) g.add(20, 'said aidakassiga jutule'); } });
        }
      }
    }
  });
}
