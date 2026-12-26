// Palamuse Kihelkonnakoolimuuseum: the long one-storey wooden parish school of 1873 on a high fieldstone footing under a shingle roof, the classroom with desks, organ and pranks, the sexton's rooms. Frame: the middle of the house, +z the front door (east-north-east), +x north-north-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUIT = 0xc89a5c, VALGE = 0xf1ecdc, KATUS = [0x6b625a, 0x7a7066], KIVI = [0x8a857c, 0x9a8a80, 0x74706a], KLAAS = 0x364858;
  const nurk = (K, m, pts, o) => { const p = [], [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], d = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = d < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); };
  const raam = (K, x, y, z, a) => { const s = Math.sin(a), c = Math.cos(a), k = (dx, dy, w, h, out, m) => K.kastR(x + dx * c + s * out, z - dx * s + c * out, a, w / 2, .03, y + dy, y + dy + h, K.mat(m), false); k(0, -.12, 1.4, 2.14, .02, VALGE); k(0, 0, 1.1, 1.9, .05, KLAAS); k(0, 0, .07, 1.9, .08, VALGE); for (const d of [.63, 1.27]) k(0, d, 1.1, .06, .08, VALGE); k(0, 2.02, 1.55, .14, .09, VALGE); };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand, lagi) => { const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); for (let z = z0 + .4; z < z1; z += .45) B(x0, 0, z, x1, .004, z + .02, 0x6a4a2a); B(x0, h, z0, x1, h + .15, z1, lagi); B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true); return B; };
  Koht({
    id: 'palamuse_muuseum', nimi: 'Palamuse kihelkonnakoolimuuseum', x: 107770.2, z: 80284.7, a: 2.117, r: 50, kaugus: 350, etak: [433362], jata: false, takso: [107778, 80280, 2.12], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const osa = (x0, z0, x1, z1) => { B(x0, -2.5, z0, x1, 1, z1, 0x6a665e, true); B(x0 + .05, 1, z0 + .05, x1 - .05, 4.5, z1 - .05, PUIT, true); B(x0 - .06, 4.35, z0 - .06, x1 + .06, 4.55, z1 + .06, VALGE); B(x0 - .02, 1, z0 - .02, x1 + .02, 1.16, z1 + .02, VALGE); };
      osa(-13.5, -6.3, 16, 6.5);
      const kivid = (ax, az, bx, bz, nx, nz) => { const L = Math.hypot(bx - ax, bz - az); let i = 0; for (let q = .4; q < L; q += .62) for (const y of [-.1, .42]) { const x = ax + (bx - ax) * q / L + (y > 0 ? .25 * (bx - ax) / L : 0), z = az + (bz - az) * q / L + (y > 0 ? .25 * (bz - az) / L : 0); K.mesh(new T.DodecahedronGeometry(.34, 0).scale(nx ? .35 : 1, .8, nz ? .35 : 1), K.mat(KIVI[i++ % 3]), x + nx * .02, y + .2, z + nz * .02); } };
      kivid(-13.5, 6.5, 16, 6.5, 0, 1); kivid(-13.5, -6.3, 16, -6.3, 0, -1); kivid(16, -6.3, 16, 6.5, 1, 0); kivid(-13.5, -6.3, -13.5, 6.5, -1, 0);
      for (let x = -13.3; x < 16; x += .55) for (const [z, s] of [[6.45, 1], [-6.25, -1]]) B(x, 1.16, z, x + .05, 4.35, z + s * .03, 0xb88a4e);
      const E = [[-14.1, 4.45, 7.1], [16.6, 4.45, 7.1], [16.6, 4.45, -6.9], [-14.1, 4.45, -6.9]], R = [[-9.5, 8.6, .1], [12, 8.6, .1]], v = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t);
      const kylg = (a, b, d, e, o) => { for (let i = 0; i < 8; i++) nurk(K, KATUS[i % 2], [v(a, e, i / 8), v(b, d, i / 8), v(b, d, (i + 1) / 8), v(a, e, (i + 1) / 8)], o); };
      kylg(E[0], E[1], R[1], R[0], [0, 1, 1]); kylg(E[2], E[3], R[0], R[1], [0, 1, -1]); kylg(E[1], E[2], R[1], R[1], [1, 1, 0]); kylg(E[3], E[0], R[0], R[0], [-1, 1, 0]); nurk(K, 0x4a3a2a, E, [0, -1, 0]);
      for (const x of [-4, 6]) { B(x - .4, 7, -.3, x + .4, 9.7, .5, 0xa8523a); B(x - .5, 9.7, -.4, x + .5, 9.9, .6, 0x3a3a3c); }
      for (const x of [-12, -9.6, -7.2, -4.8, 3.2, 5.6, 7.7, 12, 14.2]) raam(K, x, 2, 6.45, 0);
      for (const x of [-11.5, -8, -1.8, 2.5, 5.5, 8.5, 11.5, 14]) raam(K, x, 2, -6.25, PI);
      for (const z of [-3.5, .1, 3.7]) { raam(K, -13.45, 2, z, -H2); raam(K, 15.95, 2, z, H2); }
      const uks = (x, z) => { B(x - .75, 1, z - .05, x + .75, 3.65, z + .05, VALGE); B(x - .62, 1, z, x + .62, 3.45, z + .09, 0x5a4028); for (let e = -.45; e < .5; e += .3) B(x + e, 1.05, z + .09, x + e + .03, 3.4, z + .1, 0x3a2814); B(x + .35, 2.1, z + .09, x + .45, 2.2, z + .14, 0x1a1a1a); };
      const trepp = (x, z) => { for (let i = 0; i < 4; i++) B(x - 1, -.5, z + i * .34, x + 1, 1 - i * .25, z + (i + 1) * .34, 0x8d877b); K.pind(x - 1, z, x + 1, z + 1.7, (px, pz) => Math.max(maa(px, pz), Math.min(1, 1 - (pz - z) / 1.4))); };
      uks(9.4, 6.5); trepp(9.4, 6.55);
      { const x0 = -1.2, x1 = 3, z = 8.2, m = .9; osa(x0, 6.4, x1, z); nurk(K, PUIT, [[x0, 4.5, z], [x1, 4.5, z], [m, 6.1, z]], [0, 0, 1]); nurk(K, KATUS[0], [[x0 - .35, 4.5, z + .35], [m, 6.3, z + .35], [m, 6.3, 4.5], [x0 - .35, 4.5, 6.6]], [-1, 2, 0]); nurk(K, KATUS[0], [[m, 6.3, z + .35], [x1 + .35, 4.5, z + .35], [x1 + .35, 4.5, 6.6], [m, 6.3, 4.5]], [1, 2, 0]); uks(m, z); trepp(m, z + .05); }
      osa(-4.1, -8.5, .1, -6.2); nurk(K, KATUS[0], [[-4.4, 5.4, -6], [.4, 5.4, -6], [.4, 4.5, -8.8], [-4.4, 4.5, -8.8]], [0, 1, -1]);
      { const q = K.silt('KIHELKONNAKOOL\n1873', 2.7, .72, { bg: '#f1ecdc', fg: '#3a2c1a' }); q.position.set(6.4, 4.1, 6.55); }
      K.uks(9.4, 6.62, 0, { to: 'klass', label: 'Mine klassi', y: 1, w: 1.3 }); K.uks(.9, 8.32, 0, { to: 'koster', label: 'Mine köstri juurde', y: 1, w: 1.3 });
      for (const [x, z] of [[13, 10.5]]) { const y = maa(x, z); B(x - .06, y, z - .06, x + .06, y + 1.5, z + .06, 0x4a4a4c, true); K.mesh(new T.SphereGeometry(.22, 10, 7), K.mat(0xc8a03a), x, y + 1.66, z); K.tegu({ id: 'kell', x, z: z + 1, y, r: 1.4, label: 'Löö koolikella', fn() { const g = G(), s = K.o; s.kl = (s.kl || 0) + 1; g.fx('bell'); g.say(g.P, K.pick(['TUNDI', 'keegi ei tulnud', 'sajand tagasi oleksin ma kere saanud']), 2.4); if (s.kl == 1) g.add(20, 'helistasid tundi'); } }); }
      const vy = maa(-6, 10);
      const vaht = K.inimene({ x: -6, z: 9.8, y: vy, a: .3, pose: 'seisab', nimi: 'koolivaht Mart', look: { age: 63, hair: 0x9a948a, beard: true, top: 0x4a3a2a, skin: 0xd9a27c }, jutt: ['jalad puhtaks, muuseum', 'klass on paremat kätt, pahandus ka', 'mina siin ainult kive loen', 'iga kevad tuleb keegi siia nutma, matemaatika pärast'] });
      K.tegu({ id: 'toots', x: -6, z: 11.2, y: vy, r: 1.4, label: 'Küsi Tootsi kohta', fn() { G().say(vaht, K.pick(['läks Venemaale maad mõõtma, räägiti', 'talle meeldisid leiutised. majale mitte', 'iga klassis üks toots. täna oled sina']), 2.8); } });
    },
    sees: {
      klass: {
        h: 3.5, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, 1, -6, 15.6, 6.3, 3.5, 0xd8c8a4, 0x9a7044, 0xf2eee2), c = K.mat;
          K.uks(9.4, 6.22, PI, { to: null, label: 'Mine õue' }); B(1.02, 0, 2.6, 1.07, 2.3, 4, 0x5a4028); K.uks(1.1, 3.3, H2, { to: 'koster', label: 'Mine köstri tuppa' });
          for (const z of [-2.5, 2.5]) K.valgus(9, 2.9, z, 0xfff0d0, 8, 13);
          for (const x of [3.5, 6, 8.5, 11, 13.5]) for (const [z, s] of [[6.27, 1], [-5.97, -1]]) if (Math.abs(x - 9.4) > 1.2 || s < 0) { B(x - .6, .9, z - .05, x + .6, 2.9, z, VALGE); B(x - .52, 1, z - .07 * s - .01, x + .52, 2.8, z - .07 * s + .01, 0xa8c8d8); }
          K.asi('tahvel', 15.45, -.6, -H2, { w: 3.6, vana: 1 });
          for (const x of [6, 8.2, 10.4]) for (const z of [-3.6, -1.6, 1.6]) K.asi('koolipink', x, z, H2, { vana: 1 }); for (const q of K.raam.asjad) if (q.n == 'koolipink' || q.n == 'kirjutuslaud') q.h = 1.3;
          B(13, 0, -2, 13.8, .8, .4, 0x6a4426, true); B(12.95, .8, -2.05, 13.85, .86, .45, 0x7a5432); B(13.3, .86, -1.6, 13.5, .98, -1.4, 0x141416); B(13.2, .86, -.5, 13.7, .9, .1, 0xe8e0cc);
          B(14.3, .42, -1.1, 14.8, .5, -.5, 0x5a3a20); B(14.76, .5, -1.1, 14.82, 1.3, -.5, 0x5a3a20); B(14.35, 0, -1.05, 14.45, .42, -.95, 0x5a3a20); B(14.35, 0, -.65, 14.45, .42, -.55, 0x5a3a20);
          const opet = K.inimene({ x: 13.9, z: 1.6, a: -2.2, pose: 'seisab', nimi: 'õpetaja Laur', look: { age: 46, hair: 0x3a2a1c, beard: true, top: 0x24262c, skin: 0xe4b08c }, jutt: ['istuge. ka teie seal taga', 'kes toolile nõela paneb, peseb tahvlit', 'kevad on, aga teie olete ikka sama klass', 'vaikus on kuldne, teil on vaske'] });
          K.asi('orel', 3.2, -5.2, 0, { vana: 1, h: 2.9, w: 2.4, d: 1.1 });
          K.asi('taburet', 3.2, -3.8, 0);
          K.tegu({ id: 'orel', x: 3.2, z: -3.3, r: 1.4, label: 'Mängi orelit', fn() { const g = G(), s = o(); s.or = (s.or || 0) + 1; g.fx(s.konn && !s.konnv ? 'kroox' : 'choir'); if (s.konn && !s.konnv) { s.konnv = 1; g.say(g.P, 'ORELIST HÜPPAS KONN', 2.6); g.hiljem?.(1.5, () => g.say(opet, 'KELLE KONN SEE ON', 2.4)); g.add(90, 'tegid orelitunni unustamatuks'); return; } g.say(g.P, K.pick(['lõõts puhiseb, mina ka', 'see oli koraal v kass', 'köster nuttis, rõõmust v', 'kõik registrid korraga']), 2.6); if (s.or == 2) g.add(40, 'mängisid koolis orelit'); } });
          K.tegu({ id: 'konn', x: 1.9, z: -4.4, r: 1.1, label: 'Peida konn orelisse', on: () => !o().konn, fn() { o().konn = 1; const g = G(); g.fx('pick'); g.say(g.P, 'ole vait ja oota oma hetke', 2.4); } });
          K.tegu({ id: 'nael', x: 14.5, z: -.8, r: 1.1, label: 'Pane õpetaja toolile rõhknael', fn() { const g = G(), s = o(); g.say(g.P, 'kuss, keegi ei näinud', 1.8); g.hiljem?.(2, () => { g.fx('ow'); g.say(opet, K.pick(['AI. KES SEE OLI', 'ma istun juba nelikümmend aastat püsti', 'see nael läheb päevikusse']), 2.8); }); s.na = (s.na || 0) + 1; if (s.na == 1) g.add(60, 'tegid vana kooli tempu'); } });
          K.tegu({ id: 'tahvel', x: 14.5, z: 1.6, r: 1.3, label: 'Joonista tahvlile', fn() { const g = G(), s = o(); if (!s.joon) { s.joon = 1; g.add(30, 'kaunistasid klassi'); } g.say(g.P, K.pick(['õpetaja, aga sarvedega', 'see on lehm. v kirik', 'kirjutasin 2+2=5 ja kaitsen seda']), 2.4); g.hiljem?.(2.5, () => g.say(opet, K.pick(['väga sarnane. kahjuks', 'pühi ära, kunstnik']), 2.4)); } });
          for (const [x, z] of [[6, -1.6], [8.2, 1.6], [10.4, -3.6]]) K.iste(x - .45, z, H2, { h: .46 });
          const poiss = K.inimene({ x: 10.4, z: 2.9, a: H2, pose: 'seisab', nimi: 'Kiire vaim', look: { age: 30, hair: 0xc8601c, top: 0x6a5a44, skin: 0xf0c8a8 }, jutt: ['mina ei teinud midagi, mina kaeban', 'ma ütlen õpetajale', 'see oli tema. igaüks, kes iganes'] });
          K.tegu({ id: 'tint', x: 9.6, z: 3.2, r: 1.3, label: 'Kasta tema juuksed tindipotti', fn() { const g = G(), s = o(); g.fx('splash'); g.say(poiss, K.pick(['MINU JUUKSED', 'ma kaeban kirikuõpetajale ka', 'nüüd olen ma sinine, rahul v']), 2.6); s.ti = (s.ti || 0) + 1; if (s.ti == 1) g.add(40, 'värvisid vaimu siniseks'); } });
          B(1.3, 0, 5, 2.4, 1.9, 6.2, 0x5a3a22, true); for (let i = 0; i < 5; i++) K.mesh(new T.BoxGeometry(.1, .3, .22), c([0x7a2a20, 0x2a4a3a, 0x3a3a5a][i % 3]), 2.43, 1.4, 5.2 + i * .18);
        }
      },
      koster: {
        h: 3.1, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -13.2, -6, .8, 6.3, 3.1, 0xc8b48c, 0x8a6036, 0xeae2d0), c = K.mat;
          K.uks(.3, 6.22, PI, { to: null, label: 'Mine õue' }); B(.73, 0, 2.6, .78, 2.3, 4, 0x5a4028); K.uks(.7, 3.3, -H2, { to: 'klass', label: 'Mine klassi' });
          for (const z of [-2.5, 2.5]) K.valgus(-6, 2.6, z, 0xffd8a0, 7, 12);
          for (const x of [-11, -8, -5, -2]) { B(x - .6, .9, -5.97, x + .6, 2.6, -5.92, VALGE); B(x - .52, 1, -5.92, x + .52, 2.5, -5.9, 0xa8c8d8); B(x - .75, 1.3, -5.9, x - .5, 2.7, -5.84, 0xf4f0e4); B(x + .5, 1.3, -5.9, x + .75, 2.7, -5.84, 0xf4f0e4); }
          K.asi('ahi', -12.6, 0, H2, { vana: 1 }); K.asi('laud', -7, -.5, 0, { vana: 1 }); for (const [x, z, a] of [[-7, -1.6, 0], [-7, .6, PI], [-8.3, -.5, H2]]) { K.asi('tool', x, z, a, { vana: 1 }); K.iste(x, z, a, { h: .46 }); }
          K.asi('voodi', -11.4, -4.6, H2, { vana: 1 }); K.asi('kummut', -12.8, 3.6, H2, { vana: 1 }); K.asi('raamaturiiul', -4, 6.1, PI, { vana: 1 });
          B(-7.4, .76, -.7, -7.1, 1.05, -.4, 0xb87a4a); B(-6.75, .76, -.55, -6.55, .92, -.35, 0xe8e0cc);
          const naine = K.inimene({ x: -5.2, z: -.6, a: -H2, pose: 'seisab', nimi: 'köstriproua Anna', look: { age: 57, woman: true, hair: 0x8a8278, top: 0x3a2a3a, skin: 0xecc4a4 }, jutt: ['supp on laual, raamat riiulis, saapad ukse taga', 'köster on orelit häälestamas, juba nädala', 'need poisid tahavad alati süüa', 'voodile ei istu, see on eksponaat'] });
          K.tegu({ id: 'kali', x: -7, z: 1.5, r: 1.3, label: 'Joo kruusist kalja', fn() { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['vana hea kali', 'maitseb nagu 1895', 'see kruus on eksponaat. oli']), 2.4); } });
          K.tegu({ id: 'leib', x: -5.8, z: .6, r: 1.2, label: 'Küsi leiba', fn() { const g = G(), s = o(); s.le = (s.le || 0) + 1; if (s.le > 2) return g.say(naine, 'sa pole ju mu õpilane, mine poodi', 2.6); g.fx('gulp'); g.say(naine, K.pick(['võta, aga või on pühapäeval', 'näed välja nagu poleks kolm päeva söönud']), 2.6); } });
          K.tegu({ id: 'voodi', x: -11.4, z: -3.2, r: 1.3, label: 'Katsu köstri voodit', fn() { G().say(naine, K.pick(['MAHA SEALT', 'õled on värsked, sina mitte']), 2.4); } });
          K.tegu({ id: 'ahi', x: -11.4, z: 0, r: 1.3, label: 'Soojenda selga ahju vastu', fn() { G().say(G().P, K.pick(['oi kui hea', 'siit ma enam ei lähe', 'püksid lähevad kõrbema']), 2.2); } });
        }
      }
    }
  });
}
