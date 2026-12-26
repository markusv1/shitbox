// Kulgu paadigaraažid Narva veehoidla ääres: sajad väikesed kirjud paadikuurid ridamisi vee peal nagu kuuriküla; käid sildadel, õngitsed ja piilud ühte kuuri. Raam: kaldajoon, x itta (vesi läänes), z lõunasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 195296, OZ = 2190;
  const VARV = [0x8a5a3a, 0x5a7a8a, 0x9a9a92, 0x7a8a5a, 0xa8744a, 0x6a4a3a, 0xb0a070, 0x8a3a2a, 0x4a6a9a], KAT = [0x6a6a68, 0x7a4a32, 0x4a5a52, 0x8a8c8e], SILLAD = [-22, 0, 22];
  const G = K => K.G, heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, .8);
  const prisma = (K, col, x, y, z, w, h, d) => { const a = w / 2 + .15, b = d / 2 + .15, p = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-a, h, 0], [a, h, 0]], f = [0, 4, 5, 0, 5, 1, 3, 2, 5, 3, 5, 4, 0, 3, 4, 1, 5, 2], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(f.flatMap(i => [p[i][0] + x, p[i][1] + y, p[i][2] + z]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(f.flatMap(() => [0, 0]), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(col)); };
  const kuur = (K, x, z, vesi, s, i) => {
    const w = 2.3 + (i * 7 % 5) * .1, h = 1.9 + (i * 3 % 4) * .14, d = 3.4 + (i % 3) * .2, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
    B(x - w / 2, vesi - .3, z - d / 2, x + w / 2, vesi + h, z + d / 2, VARV[i * 5 % VARV.length]);
    prisma(K, KAT[i * 3 % KAT.length], x, vesi + h, z, w, .5 + (i % 4) * .12, d);
    const f = z + s * (d / 2 + .02); B(x - .55, vesi + .25, f - .02, x + .55, vesi + 1.7, f + .02, VARV[(i * 2 + 3) % VARV.length]); B(x + .3, vesi + .9, f - .04, x + .4, vesi + 1, f + .04, 0x1e1a18);
    return d;
  };
  Koht({
    id: 'narva_kulgu', nimi: 'Kulgu paadikuurid', x: OX, z: OZ, a: 0, r: 190, kaugus: 450, etak: [], jata: true, takso: [195306, 2190, 0],
    valis(K) {
      const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), o = K.o, W = K.G?.W || World, y0 = W.ground(OX, OZ);
      const vesi = 25.2 - y0, dy = vesi + .65; let n = 0;
      SILLAD.forEach((z, j) => {
        B(-34, dy - .12, z - 1.1, 0, dy, z + 1.1, 0x8a7458); for (let x = -33; x < 0; x += 1.1) B(x, dy, z - 1.1, x + .05, dy + .008, z + 1.1, 0x5a4a38);
        let e = 0; while (e < 8 && [-1, 0, 1].some(q => W.mask(OX + e + .01, OZ + z + q) == 2)) e++;
        const maa = W.ground(OX + e + 3, OZ + z) - y0, ramp = x => dy + (maa - dy) * (x - e) / 3;
        if (e) B(0, dy - .12, z - 1.1, e, dy, z + 1.1, 0x8a7458);
        K.pind(-34, z - 1.1, e, z + 1.1, dy); K.pind(e, z - 1.1, e + 3, z + 1.1, ramp);
        for (let x = e; x < e + 3; x += .5) B(x, ramp(x) - .1, z - 1.1, x + .55, ramp(x + .5) + .01, z + 1.1, 0x8a7458);
        for (const s of [-1, 1]) {
          K.takista(-34, dy - 1, z + s * 1.15 - .1, -1, dy + 1.4, z + s * 1.15 + .1);
          for (let x = -4; x > -32; x -= 2.9) { if (j == 1 && s == 1 && x < -28) continue; kuur(K, x, z + s * 3.1, vesi, -s, ++n); }
        }
        K.takista(-34.3, dy - 1, z - 1.2, -34, dy + 1.4, z + 1.2);
        for (let x = -34; x < 0; x += 4) for (const s of [-1, 1]) B(x, vesi - 1.4, z + s * 1.05 - .08, x + .16, dy + .35, z + s * 1.05 + .08, 0x4a3a2a);
      });
      for (const z of [-118, -106, -94, -80, -68, -56, -44, 36, 48]) for (let x = -5; x > (z < -60 ? -32 : -52); x -= 2.9) if ((++n * 13) % 11) kuur(K, x, z, vesi, n % 2 ? 1 : -1, n);
      for (let z = -125; z < 62; z += 3) for (const x of [46, 53, 61]) if ((++n * 7) % 9) kuur(K, x, z, vesi, 1, n);
      for (const z of [-112, -100, -87, -62, -50, 42]) B(-34, vesi, z - .6, -2, vesi + .3, z + .6, 0x8a7458);
      const paat = (x, z, col, a) => { const g = new T.Group(); K.g.add(g); K.lahti(g); g.position.set(x, vesi, z); g.rotation.y = a; K.mesh(new T.BoxGeometry(2.6, .35, 1.1), M(col), 0, .1, 0, g); K.mesh(new T.CylinderGeometry(0, .55, .8, 4), M(col), 1.7, .1, 0, g).rotation.z = -H2; K.mesh(new T.BoxGeometry(.25, .06, 1), M(0x8a6a40), -.3, .3, 0, g); return g; };
      const paadid = [[-38, -6, 0xd8d4c8, .3], [-37, 9, 0x3a6a9a, -.8], [-40, 26, 0x9a3a2a, 1.6], [-10, -11, 0x4a7a4a, .1], [-20, 11, 0xc9a03a, 3]].map(q => paat(...q));
      K.tick((dt, t) => paadid.forEach((g, i) => { g.position.y = vesi + Math.sin(t * 1.3 + i * 2) * .05; g.rotation.x = Math.sin(t * .9 + i) * .06; }));
      const silt = K.silt('KULGU PARDIGARAAŽID', 4.6, .7, { bg: '#2a5a7a', fg: '#f0ead8' }); silt.position.set(1.5, dy + 2.9, 0); silt.rotation.y = H2;
      for (const s of [-1, 1]) B(1.45, dy - .5, s * 2.2 - .07, 1.55, dy + 3.2, s * 2.2 + .07, 0x4a3a2a, true);
      const kuurx = -31.5, kz = 3.1; B(kuurx - 1.6, vesi - .3, kz - 1.9, kuurx + 1.6, vesi + 2.5, kz + 1.9, 0x3a7a8a); prisma(K, 0x7a4a32, kuurx, vesi + 2.5, kz, 3.2, .9, 3.8);
      B(kuurx - .6, dy, kz - 1.94, kuurx + .6, dy + 2, kz - 1.9, 0xc9783a);
      K.uks(kuurx, 1.05, PI, { to: 'kuur', label: 'Piilu kuuri', w: 1, y: dy });
      const zora = K.inimene({ x: -33, z: .2, y: dy, a: -H2, nimi: 'kalamees Žora', pose: 'seisab', jutt: ['täna näkkab nõrgalt', 'igal kuuril oma iseloom', 'siin on suvi ja talv', 'mu paat on kuurist suurem'] });
      const naaber = K.inimene({ x: -15, z: 22.3, y: dy, a: H2, nimi: 'naaber Tamara', pose: 'seisab', jutt: ['kurgid kasvavad paadi kõrval', 'saun on kolmas uks', 'ära käi nii kõvasti'] });
      K.tegu({ id: 'ong', x: -33, z: -22, y: dy, r: 1.8, label: 'Viska õng', fn() { const g = G(K); g.say(g.P, 'no tule, kalake', 1.6); heli(K, 'klirin'); g.hiljem(2.4, () => { const k = K.pick(['ahven!', 'vana kalosh', 'särg, pisike', 'ei midagi', 'haug, peaaegu']); g.say(g.P, k, 2.4); if (k != 'ei midagi' && !o.kala) { o.kala = 1; g.add(25, 'püüdsid Kulgus midagi'); } }); } });
      K.tegu({ id: 'kopp', x: -15, z: -.6, y: dy, r: 1.6, label: 'Koputa kuurile', fn() { const g = G(K); g.fx('clank'); g.say(g.P, K.pick(['kedagi pole', 'keegi vastas: ära sega', 'kostis norskamist', 'haukus mingi kajakas']), 2.4); } });
    },
    sees: {
      kuur: { h: 3.3, tee(K) {
        const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), W = K.G?.W || World, y = 25.85 - W.ground(OX, OZ), o = K.o, x = -31.5;
        for (const [x0, z0, x1, z1, ux] of [[x - 2.4, 1.05, x + 2.4, 1.05, [[2.4, 1.1]]], [x - 2.4, 5.8, x + 2.4, 5.8], [x - 2.4, 1.05, x - 2.4, 5.8], [x + 2.4, 1.05, x + 2.4, 5.8]]) K.sein(x0, z0, x1, z1, { h: 3.3, y, m: M(0x8a6a48), uks: ux || [] });
        B(x - 2.5, y - .2, .95, x + 2.5, y, 5.9, 0x6a5238); B(x - 2.5, y + 3.3, .95, x + 2.5, y + 3.4, 5.9, 0x5a4a38); K.pind(x - 2.3, 1.15, x + 2.3, 5.7, y);
        K.valgus(x, y + 2.3, 3.4, 0xffd090, 8, 8);
        B(x - 2.3, y, 4.7, x - 1.4, y + .9, 5.7, 0x2a2826, true); B(x - 2.2, y + .9, 4.8, x - 1.5, y + 1.05, 5.6, 0x8a8a86); B(x - 1.95, y + 1.05, 5.4, x - 1.75, y + 3.3, 5.6, 0x3a3836);
        B(x + 1.3, y, 3, x + 2.2, y + .75, 4.6, 0x9a7a4a, true); for (let i = 0; i < 4; i++) B(x + 1.45, y + .76, 3.2 + i * .32, x + 2, y + .82, 3.34 + i * .32, 0xb06a2a);
        B(x + .5, y, 3.3, x + 1, y + .45, 3.8, 0x5a4a38, true); K.iste(x + .75, 3.55, H2, { h: .45, y });
        for (let i = 0; i < 3; i++) B(x - 2.35, y + 1.4 + i * .1, 1.6 + i * .1, x - 2.3, y + 1.45 + i * .1, 4.2, 0xc9a86a); B(x + 2.3, y + .9, 1.6, x + 2.35, y + 2.2, 2.5, 0x9ab4c4);
        for (const dz of [0, .5, 1]) K.mesh(new T.TorusGeometry(.22, .07, 5, 10), M(0xd84a2a), x - .8 + dz, y + 1.8, 5.66);
        K.uks(x, 1.2, 0, { to: null, label: 'Mine välja', w: 1, y });
        const vend = K.inimene({ x: x - .6, z: 4.6, y, a: PI, nimi: 'kuurimees Kolja', pose: 'seisab', jutt: ['astu sisse, ruumi on', 'see ahi on vanast paadist', 'naine ei tea, kus ma olen'] });
        K.tegu({ id: 'kala', x: x + 1, z: 4.3, y, r: 1.4, label: 'Söö suitsukala', fn() { const g = G(K); g.fx('gulp'); g.say(g.P, K.pick(['oi kui hea', 'luu kurgus', 'sõrmed lõhnavad nädala']), 2.4); if (!o.soodud) { o.soodud = 1; g.add(20, 'sõid kuurikala'); } } });
        K.tegu({ id: 'leil', x: x - 1.4, z: 4.2, y, r: 1.3, label: 'Viska leili', fn() { const g = G(K); g.puff(g.P.p.clone().setY(g.P.p.y + 2), 16, 0xeeeeee, { sp: 1, up: 1, g: -1, s: .1, life: 1.4 }); g.say(vend, K.pick(['PSSSS', 'veel veel', 'kuur läheb õhku']), 2.4); } });
      } }
    }
  });
}
