// Pärnu rannahoone (1939): valge funkmaja lintakendega, mere pool seenekujuline rõdu, kuhu trepist saab; jäätis, vetelpäästja ja kohvik. Frame: +z merele.
{
  const PI = Math.PI, H2 = PI / 2, H = 8.4;
  const OUT = [[28.3,-13.4],[28.4,4.9],[25.8,4.7],[25.7,11],[-36.6,10.9],[-36.3,-6.7],[-30,-6.5],[-30,-11],[9.9,-10.9],[9.8,-36.7],[19.4,-36.6],[19.4,-19.7],[23,-19.9],[22.9,-13.4]];
  let AK;
  const aknad = K => { if (AK) return AK; AK = K.tex(256, 256, g => { g.fillStyle = '#f3f0e8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#34505e'; g.fillRect(0, 62, 256, 110); g.fillStyle = '#e8e4d8'; for (let x = 0; x < 256; x += 64) g.fillRect(x, 62, 7, 110); g.fillRect(0, 100, 256, 5); g.fillStyle = '#d5d0c2'; g.fillRect(0, 172, 256, 7); }); AK.map.wrapS = AK.map.wrapT = K.T.RepeatWrapping; return AK; };
  const geo = (T, p, u) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  Koht({
    id: 'parnu_rannahoone', nimi: 'Pärnu rannahoone', x: -12830, z: 117492, a: -.474, r: 50, kaugus: 420, etak: [86583], takso: [-12859, 117466, 1],
    valis(K) {
      const T = K.T, G = () => K.G, o = () => K.o, valge = K.mat(0xf3f0e8), vari = K.mat(0xd5d0c2), katus = K.mat(0x8a8a86), tume = K.mat(0x2f3a42), punane = K.mat(0xc8362c), sinine = K.mat(0x2f7fb0), roosa = K.mat(0xf2a0b0), kollane = K.mat(0xf2d060);
      const gy = (x, z) => { const [u, v] = K.linna(x, z); return K.G.W.ground(u, v) - K.raam.y; };
      const P = [], U = [], R = [], RU = []; let A = 0; OUT.forEach((a, i) => { const b = OUT[(i + 1) % OUT.length]; A += a[0] * b[1] - b[0] * a[1]; });
      OUT.forEach((a, i) => {
        const b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), L / 2, .15, -2, H, null);
        const [p, q] = A > 0 ? [b, a] : [a, b], u = L / 4;
        const nel = (y0, y1, v0, v1) => { P.push(p[0], y0, p[1], q[0], y0, q[1], q[0], y1, q[1], p[0], y0, p[1], q[0], y1, q[1], p[0], y1, p[1]); U.push(0, v0, u, v0, u, v1, 0, v0, u, v1, 0, v1); };
        nel(-2, .2, .05, .1); nel(.2, H - .2, 0, 2); nel(H - .2, H + .5, .9, .95);
      });
      K.mesh(geo(T, P, U), aknad(K));
      for (const f of T.ShapeUtils.triangulateShape(OUT.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = f.map(i => OUT[i]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; for (const q of [a, b, c]) { R.push(q[0], H, q[1]); RU.push(0, 0); } }
      K.mesh(geo(T, R, RU), katus);
      K.box(10, H, -36, 19, H + 2.4, -26, valge, false); K.box(9.8, H + 2.4, -36.2, 19.2, H + 2.65, -25.8, vari, false);
      // seen: jalg, ketas ja piire; trepp idast
      const Y = 4.2, CZ = 16.4, RR = 5.2;
      K.mesh(K.cyl(.75, 1.1, Y + 2, 16), valge, 0, Y / 2 - 1.2, CZ); K.ring(0, CZ, 1, -2, Y - .4);
      K.mesh(K.cyl(RR, 1.2, .9, 28), valge, 0, Y - .7, CZ); K.mesh(K.cyl(RR + .1, RR + .1, .26, 28), vari, 0, Y - .13, CZ);
      K.box(-2.5, Y - .25, 11, 2.5, Y - .01, 12, vari, false);
      K.pind(-4.9, CZ - 1.8, 4.9, CZ + 1.8, Y); K.pind(-3.9, CZ - 3.4, 3.9, CZ + 3.4, Y); K.pind(-2.4, 11.2, 2.4, CZ + 4.5, Y);
      for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2, x = Math.sin(a) * (RR - .1), z = CZ + Math.cos(a) * (RR - .1); if (x > 3.8 && Math.abs(z - CZ) < 1.5) continue; if (z < 11.6) continue; K.mesh(K.cyl(.04, .04, 1.05, 6), tume, x, Y + .52, z); K.kastR(x, z, a, (RR - .1) * PI / 28 + .06, .06, Y, Y + 1.05, null); K.mesh(new T.BoxGeometry((RR - .1) * PI / 14 + .04, .09, .1), tume, x, Y + 1.05, z).rotation.y = a; }
      const g0 = gy(15, CZ), N = 18;
      for (let i = 0; i < N; i++) { const x1 = 15 - i * (10.4 / N), x0 = x1 - 10.4 / N, h = g0 + (Y - g0) * (i + 1) / N; K.box(x0, g0 - 1, CZ - 1.3, x1, h, CZ + 1.3, i % 2 ? valge : vari); for (const z of [CZ - 1.36, CZ + 1.3]) K.box(x0, h, z, x1, h + 1, z + .06, i % 3 ? null : tume); K.box(x0, h + .95, CZ - 1.36, x1, h + 1.03, CZ - 1.3, tume, false); K.box(x0, h + .95, CZ + 1.3, x1, h + 1.03, CZ + 1.36, tume, false); }
      K.pind(3.8, CZ - 1.3, 4.7, CZ + 1.3, Y);
      K.tegu({ id: 'seen', x: 0, z: CZ + 3.6, y: Y, r: 1.8, label: 'Vaata seene pealt merd', fn: () => { G().say(G().P, K.pick(['meri on seal, kus ta jäi', 'seene peal ja seeni pole söönud', 'siit näeb, kes rannas laiskleb', 'HÜPATA EI TOHI']), 2.4); if (!o().seen) { o().seen = 1; G().add(80, 'ronisid rannahoone seene otsa'); } } });
      K.iste(-3.4, CZ + 1, -H2, { h: .45, y: Y }); K.asi('pink', -3.4, CZ + 1, H2, { y: Y });
      // sildid ja kohviku uks
      const s = K.silt('RANNAHOONE', 8, 1, { bg: '#f3f0e8', fg: '#2f5f7f' }); s.position.set(-20, H - .5, 11.05);
      K.box(-21.2, -.1, 10.92, -18.8, 2.7, 11.02, tume, false); K.box(-22, 2.8, 10.9, -18, 3, 12.4, valge, false);
      const s2 = K.silt('kohvik · jäätis', 3, .5, { bg: '#c8462c' }); s2.position.set(-20, 3.35, 11.05);
      K.uks(-20, 11.1, 0, { to: 'kohvik', label: 'Astu kohvikusse', w: 2.2 });
      // jäätisekäru
      const jg = gy(-11, 15), box = (x0, y0, z0, x1, y1, z1, m, solid) => K.box(x0, jg + y0, z0, x1, jg + y1, z1, m, solid);
      box(-12, .3, 14.3, -10, 1.1, 15.3, roosa); for (const x of [-11.7, -10.3]) K.mesh(K.cyl(.3, .3, 1.1, 12), tume, x, jg + .3, 14.8).rotation.x = H2;
      for (const x of [-11.9, -10.1]) box(x - .04, 1.1, 14.4, x + .04, 2.3, 14.48, valge, false);
      for (let i = 0; i < 6; i++) box(-12.3 + i * .43, 2.3, 14, -11.87 + i * .43, 2.4, 15.6, i % 2 ? valge : punane, false);
      const tiiu = K.inimene({ x: -11, z: 13.6, y: jg, a: 0, nimi: 'jäätisemüüja Tiiu', pose: 'seisab', jutt: ['vanilje on otsas, võta vanilje', 'kaks palli või üks suur', 'kajakale ei müü', 'sulab enne kui maksad'], look: { top: 0xf0d0d8, female: 1, age: 39 } });
      K.tegu({ id: 'jaatis', x: -11, z: 16.1, y: jg, r: 1.5, label: 'Osta jäätis (2 €)', on: () => !G().P.sc, fn: () => { const g = G(); if (!g.maksa(2)) return g.say(tiiu, 'kahe euro eest, mitte naeratuse', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['aju jäätus ära', 'kajakas vaatab kurjalt', 'maasika, nagu lapsest saati', 'habemesse läks pool']), 2.4); if (!o().jaatis) { o().jaatis = 1; g.add(40, 'sõid Pärnus jäätist'); } } });
      // vetelpäästja ja rõngas
      const vg = gy(-3, 22);
      const marek = K.inimene({ x: -3, z: 22, y: vg, a: .2, nimi: 'vetelpäästja Marek', pose: 'seisab', jutt: ['mina päästan ainult kaineid', 'vesi on 17, suvel', 'su sõber ujus saapaga', 'vile on mul, ära sunni puhuma'], look: { top: 0xd8362c, age: 31 } });
      K.mesh(K.cyl(.07, .07, 1.8, 8), valge, -1.6, vg + .9, 21.6); K.mesh(new T.TorusGeometry(.38, .1, 8, 16), punane, -1.6, vg + 1.5, 21.72); K.ring(-1.6, 21.6, .15, vg - 1, vg + 2);
      K.tegu({ id: 'paastja', x: -3, z: 23.4, y: vg, r: 1.5, label: 'Küsi vee kohta', on: () => !G().P.sc, fn: () => { const n = o().vesi = (o().vesi || 0) + 1; G().say(marek, ['lahes on põlvini kilomeeter', 'uppumiseks pead pikali heitma', 'ujud joonud peaga, ujun mina ka. vihaselt', 'punane lipp tähendab, et mul on pohmell'][(n - 1) % 4], 3); if (n == 1) G().add(30, 'kuulasid vetelpäästjat'); } });
      for (const x of [-27, -15, 18, 24]) K.asi('laud_baar', x, 13.2, 0);
    },
    sees: {
      kohvik: { h: 3.6, valgus: { taevas: 0xfff6e4, maa: 0x9a8a76 }, tee(K) {
        const G = () => K.G, o = () => K.o, sein = K.mat(0xf0ece0, { emissive: 0x24221d }), klaas = K.mat(0x8fc0d8, { emissive: 0x6a94aa });
        K.pind(-29, -2, -12, 10.6, 0);
        for (let i = 0; i < 13; i++) K.box(-29 + i * 1.31, -.1, -2, -27.69 + i * 1.31, 0, 10.6, K.mat(i % 2 ? 0xb08a5a : 0xa47f50), false);
        for (const [x0, z0, x1, z1] of [[-29.2, -2.2, -29, 10.8], [-12, -2.2, -11.8, 10.8], [-29.2, -2.2, -11.8, -2], [-29.2, 10.6, -11.8, 10.8]]) K.box(x0, 0, z0, x1, 3.6, z1, sein);
        K.box(-29.2, 3.6, -2.2, -11.8, 3.7, 10.8, sein, false);
        for (const [x0, x1] of [[-28.4, -21.6], [-18.4, -12.6]]) { K.box(x0, .9, 10.55, x1, 2.7, 10.6, klaas, false); for (let x = x0; x <= x1; x += 1.7) K.box(x - .04, .9, 10.52, x + .04, 2.7, 10.56, K.M.white, false); }
        K.box(-21.1, 0, 10.53, -18.9, 2.6, 10.6, K.mat(0x2f3a42), false); K.uks(-20, 10.5, PI, { to: null, label: 'Mine randa', w: 2.2 });
        K.asi('baarilett', -20, .6, 0, { w: 4 }); K.asi('pudeliriiul', -20, -1.7, 0, { w: 3 }); K.asi('kohvimasin', -13, -1.4, 0);
        const lea = K.inimene({ x: -20, z: -.5, a: 0, nimi: 'baaridaam Lea', pose: 'seisab', jutt: ['suvel on järjekord ukseni', 'liiva lauale ei pane', 'õhtul on siin tants', 'see seen on vanem kui su vanaema'], look: { top: 0x2a3a5a, female: 1, age: 34 } });
        K.tegu({ id: 'olu', x: -20, z: 1.7, r: 1.4, label: 'Võta õlu (4 €)', on: () => !G().P.sc, fn: () => { const g = G(); if (!g.maksa(4)) return g.say(lea, 'tühja tasku pealt ei vala', 2.4); g.take('beer'); g.say(lea, 'terviseks, ära merre vii', 2.4); if (!o().olu) { o().olu = 1; g.add(30, 'jõid rannakohvikus õlle'); } } });
        for (const [x, z] of [[-26, 4], [-26, 8], [-15, 4], [-15, 8]]) K.asi('laud_baar', x, z, 0);
        K.inimene({ x: -26, z: 3.1, a: 0, nimi: 'suvitaja Ants', pose: 'istub', jutt: ['kohv on kallim kui buss', 'ma vaatan merd läbi akna, soojem', 'naine arvab, et ma ujun'], look: { top: 0xc8a050, hair: 0x808080, age: 57 } });
        K.valgus(-20, 3.2, 4, 0xfff0d4, 10, 16);
      } }
    }
  });
}
