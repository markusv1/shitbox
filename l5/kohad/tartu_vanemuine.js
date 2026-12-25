// The big house of the Vanemuine theatre in Tartu (1967): pale stone, a tall colonnade before the glass front, the hall and the stage tower behind; inside the lobby with its cloakroom, the hall with the stage and a dressing room. Frame: the middle of the house, +z the colonnade towards Vanemuise tänav.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const KIVI = 0xd9d1bd, HELE = 0xece6d6, SOKKEL = 0x8b857a, KLAAS = 0x2c4050, PRONKS = 0x6a5636, PUNA = 0x8e2430, KULD = 0xc9a03a;
  const A = { nimi: [0, 0, 512, 72], p1: [0, 80, 128, 176], p2: [128, 80, 128, 176], p3: [256, 80, 128, 176], riie: [0, 264, 256, 56], puhvet: [256, 264, 256, 56], grimm: [0, 328, 256, 56], kava: [256, 328, 144, 184] };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 512, d = 1 - y / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [auv(n)]), m, x, y, z); k.rotation.y = a; return k; };
  const atlas = K => K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max = 250) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    F('#e6dfce', 0, 0, 512, 72); S('VANEMUINE', 256, 39, 62, '#4a3a22', 470);
    F('#8e2430', 0, 80, 128, 176); O('#f4e6c0', 64, 160, 36); O('#1f1a17', 52, 152, 6); O('#1f1a17', 76, 152, 6); g.strokeStyle = '#1f1a17'; g.lineWidth = 5; g.beginPath(); g.arc(64, 166, 17, .3, 2.8); g.stroke(); S('NALI', 64, 106, 30, '#f4e6c0', 120); S('3 vaatust', 64, 232, 20, '#f4e6c0', 120);
    F('#1f3550', 128, 80, 128, 176); O('#f2d66a', 214, 120, 20); O('#1f3550', 224, 112, 18); g.fillStyle = '#f4f0e6'; g.beginPath(); g.moveTo(192, 140); g.lineTo(166, 214); g.lineTo(218, 214); g.fill(); O('#e7b89a', 192, 134, 10); S('BALLETT', 192, 106, 24, '#f4f0e6', 90); S('luik ja mees', 192, 234, 19, '#f4f0e6', 120);
    F('#d8a12c', 256, 80, 128, 176); S('OOPER', 320, 108, 28, '#2a1a10', 120); for (let i = 0; i < 5; i++) F('#2a1a10', 268, 140 + i * 12, 104, 2); for (let i = 0; i < 6; i++) { O('#2a1a10', 278 + i * 17, 140 + (i * 3 % 5) * 12, 6); F('#2a1a10', 283 + i * 17, 112 + (i * 3 % 5) * 12, 2, 28); } S('väga kõva', 320, 232, 20, '#2a1a10', 120);
    for (const [n, t] of [['riie', 'GARDEROOB'], ['puhvet', 'PUHVET'], ['grimm', 'GRIMMITUBA']]) { const [x, y, w, h] = A[n]; F('#3a2416', x, y, w, h); F('#c9a03a', x + 4, y + 4, w - 8, 3); F('#c9a03a', x + 4, y + h - 7, w - 8, 3); S(t, x + w / 2, y + h / 2 + 2, 30, '#f5e2a8', w - 16); }
    F('#f1ebda', 256, 328, 144, 184); S('KAVA', 328, 352, 30, '#4a1a20', 130); ['I vaatus: tüli', 'vaheaeg: puhvet', 'II vaatus: leppimine', 'III: pill katki', 'lõpp: lilled'].forEach((t, i) => S(t, 328, 388 + i * 25, 15, '#241b12', 134));
  });
  const R = (nimi, look, jutt, o) => ({ nimi, look, jutt, ...o });
  const karp = (K, x0, z0, x1, z1, h) => { K.box(x0, -4.5, z0, x1, h, z1, K.mat(KIVI), false); K.box(x0 - .05, -4.5, z0 - .05, x1 + .05, .5, z1 + .05, K.mat(SOKKEL), false); K.box(x0 - .25, h, z0 - .25, x1 + .25, h + .5, z1 + .25, K.mat(HELE), false); };
  const BL = [[-16, -19, 31.8, 33, 17], [-11, -36.7, 23, -19, 27], [-48.6, -21.5, -16, 9.8, 12], [31.8, -26.8, 46.4, -19, 8]];

  Koht({
    id: 'tartu_vanemuine', nimi: 'Vanemuine', x: 117334.35, z: 114114.87, a: 3.8397, r: 66, kaugus: 700, etak: [721044], takso: [117288.1, 114075.3, 5.41], tapp: [],
    kauge(K) { for (const [x0, z0, x1, z1, h] of BL) K.box(x0, -3, z0, x1, h, z1, K.mat(0xc9c1ad), false); K.box(-20.6, -2, 33, 20.5, 12.5, 53, K.mat(0xd9d1bd), false); },
    valis(K) {
      const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = atlas(K), G = () => K.G, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      for (const [x0, z0, x1, z1, h] of BL) { karp(K, x0, z0, x1, z1, h); K.takista(x0, -5, z0, x1, h, z1); }
      for (const y of [1.2, 4, 6.8, 9.6]) for (let x = -47; x < -18; x += 2.4) for (const [z, s] of [[-21.5, -1], [9.8, 1]]) B(x, y, Math.min(z, z + s * .07), x + 1.5, y + 1.6, Math.max(z, z + s * .07), KLAAS);
      for (const y of [1.2, 4, 6.8, 9.6]) for (let z = -20; z < 8; z += 2.4) B(-48.68, y, z, -48.6, y + 1.6, z + 1.5, KLAAS);
      for (let z = -15; z < 30; z += 3.6) for (const [x, s] of [[-16, -1], [31.8, 1]]) { if (x < 0 && z < 9) continue; B(Math.min(x, x + s * .08), 3, z, Math.max(x, x + s * .08), 13.5, z + 1.1, KLAAS); B(Math.min(x, x + s * .2), 2.7, z - .2, Math.max(x, x + s * .2), 3, z + 1.3, HELE); }
      for (let x = -8; x < 22; x += 4) B(x, 21, -36.78, x + 1.6, 24.5, -36.7, KLAAS);
      for (const s of [-1, 1]) { const x0 = s < 0 ? -20.6 : 19.2, x1 = s < 0 ? -19.2 : 20.5; B(x0, -4.5, 33, x1, 10.6, 53, KIVI); K.takista(x0, -5, 33, x1, 11, 53); }
      B(-19.2, -4.5, 33, 19.2, 10.6, 49.8, KIVI); K.takista(-19.2, -5, 33, 19.2, 11, 50);
      B(-19.2, 0, 49.8, 19.2, 10.6, 49.95, KLAAS);
      for (let x = -19.2; x <= 19.21; x += 1.6) B(x - .04, 0, 49.95, x + .04, 10.6, 50.02, PRONKS); for (const y of [3.4, 6.8]) B(-19.2, y, 49.95, 19.2, y + .12, 50.03, PRONKS);
      for (let i = 0; i < 8; i++) { const x = -17.5 + i * 5; K.mesh(new T.CylinderGeometry(.48, .52, 10.6, 12), c(HELE), x, 5.3, 52.2); B(x - .65, 0, 51.55, x + .65, .25, 52.85, SOKKEL); B(x - .65, 10.3, 51.55, x + .65, 10.6, 52.85, HELE); K.ring(x, 52.2, .55, -1, 8); }
      B(-21, 10.6, 32.8, 20.9, 13, 53.4, HELE); B(-21.3, 13, 32.5, 21.2, 13.35, 53.7, SOKKEL); pilt(K, P, 'nimi', 0, 11.8, 53.43, 15, 2.1);
      for (const x of [-3.2, 0, 3.2]) { B(x - 1.3, 0, 50.02, x + 1.3, 3, 50.1, PRONKS); for (const d of [-.6, .6]) { B(x + d - .48, .2, 50.1, x + d + .48, 2.7, 50.12, 0x9fc8d8); B(x + d * .2 - .03, 1, 50.12, x + d * .2 + .03, 1.6, 50.18, KULD); } }
      B(-9, 3.7, 49.95, 9, 3.85, 51, PRONKS);
      [['p1', -13], ['p2', -10], ['p3', 10], ['p1', 13]].forEach(([n, x]) => { B(x - 1.05, .7, 50.02, x + 1.05, 3.7, 50.1, KULD); pilt(K, P, n, x, 2.2, 50.13, 1.9, 2.7); });
      B(-21, -4.5, 49.8, 21, 0, 56, 0xa8a293); K.pind(-21, 49.8, 21, 56, 0);
      const ala = x => Math.min(0, maa(x, 61)), korg = (x, z) => ala(x) * Math.max(0, Math.min(1, (z - 56) / 5));
      K.pind(-21, 56, 21, 61, korg);
      for (let x = -21; x < 21; x += 3) { const y0 = ala(x), y1 = ala(x + 3); K.mesh(tyk([[[x, y0 + .02, 61], [x + 3, y1 + .02, 61], [x + 3, .0, 56], [x, .0, 56]]]), c(0xb4ae9e), 0, 0, 0); for (let i = 1; i < 5; i++) B(x, y0 * i / 5 - .03, 56 + i - .06, x + 3, y0 * i / 5 + .045, 56 + i + .06, 0x8b857a); }
      K.mesh(tyk([[[-21, -4.5, 56], [-21, -4.5, 61], [-21, ala(-21), 61], [-21, 0, 56]]]), c(0xa8a293), 0, 0, 0); K.takista(-21.1, -5, 49.8, -20.9, -.45, 56); for (let i = 0; i < 4; i++) K.takista(-21.1, -5, 56 + i, -20.9, ala(-21) * (i + 1) / 5 - .45, 57 + i);
      for (const x of [-20, -9, 9, 20]) { B(x - .06, 0, 55.2, x + .06, 3.6, 55.32, PRONKS); B(x - .22, 3.6, 55.04, x + .22, 4.05, 55.48, c(0xfff1c0, { emissive: 0xffd878 })); K.ring(x, 55.26, .12, 0, 3); }
      for (const x of [-15, 15]) { B(x - 1, .42, 54.2, x + 1, .5, 54.8, 0x7a5234); for (const e of [-.8, .8]) B(x + e - .08, 0, 54.25, x + e + .08, .42, 54.75, SOKKEL); K.takista(x - 1, 0, 54.2, x + 1, .5, 54.8); K.iste(x, 54.5, 0, { h: .5 }); }
      for (const x of [0, -3.2, 3.2]) K.uks(x, 50.2, 0, { to: 'fuajee', label: 'Mine teatrisse', w: 2.4 });
      const piletor = K.inimene(R('piletikontrolör Aino', { age: 63, woman: true, hair: 0xd8d0c4, top: 0x1f3550, glasses: 1 }, ['kolmas kell kohe', 'telefon hääletuks', 'pilet ette, naeratus taha'], { x: 6, z: 51.2, a: -.3, pose: 'seisab' }));
      K.tegu({ id: 'afis', x: -11.5, z: 51.3, r: 1.8, label: 'Uuri afišše', fn() { G().say(G().P, K.pick(['ballett, seal ei räägita', 'ooper on kolm tundi karjumist', 'nali kolmes vaatuses, võtan']), 2.6); } });
      K.tegu({ id: 'pilet', x: 6, z: 52.6, r: 1.3, label: 'Näita piletit', fn() { G().say(piletor, K.pick(['see on kinopilet aastast kaks tuhat', 'hea küll, mine', 'see on parkimistrahv']), 2.6); } });
    },
    sees: {
      fuajee: {
        h: 5.6, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = atlas(K), X = 18.5, Z0 = 34.2, Z1 = 49.6, H = 5.6;
          const mina = t => G().say(G().P, t, 2.6), kord = (k, p, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(p, t); } };
          K.pind(-X, Z0, X, Z1, 0);
          B(-X, -.2, Z0, X, 0, Z1, 0xc9c0aa); for (let x = -X; x < X; x += 1.5) B(x, 0, Z0, x + .025, .006, Z1, 0x9a917c); for (let z = Z0; z < Z1; z += 1.5) B(-X, 0, z, X, .006, z + .025, 0x9a917c);
          B(-1.4, .008, Z0, 1.4, .014, Z1, PUNA); B(-X, H, Z0, X, H + .15, Z1, 0xf0ece0);
          for (const [x0, z0, x1, z1] of [[-X - .2, Z0, -X, Z1], [X, Z0, X + .2, Z1], [-X, Z0 - .2, X, Z0], [-X, Z1, X, Z1 + .2]]) B(x0, 0, z0, x1, H, z1, 0xd8ccb0, true);
          for (const x of [-7, 7]) for (const z of [38.5, 45]) { K.mesh(new T.CylinderGeometry(.34, .34, H, 10), c(HELE), x, H / 2, z); K.ring(x, z, .36, 0, 4); }
          for (const x of [-9, 0, 9]) for (const z of [41.5]) { B(x - .03, H - .7, z - .03, x + .03, H, z + .03, KULD); K.mesh(new T.TorusGeometry(.8, .05, 5, 14), c(KULD), x, H - .75, z).rotation.x = H2; K.mesh(new T.SphereGeometry(.28, 8, 6), c(0xfff1c8, { emissive: 0xffd880 }), x, H - .9, z); for (let i = 0; i < 8; i++) { const a = i * PI / 4; B(x + Math.sin(a) * .8 - .05, H - .72, z + Math.cos(a) * .8 - .05, x + Math.sin(a) * .8 + .05, H - .5, z + Math.cos(a) * .8 + .05, c(0xfff1c8, { emissive: 0xffd880 })); } }
          K.valgus(-10, 4.4, 41.5, 0xffe6bc, 9, 15); K.valgus(0, 4.4, 41.5, 0xffeed0, 9, 15); K.valgus(10, 4.4, 41.5, 0xffe6bc, 9, 15);
          K.uks(0, Z1 - .1, PI, { to: null, label: 'Mine välja', w: 2.6 });
          B(-1.6, 0, Z0, 1.6, 3.4, Z0 + .06, PRONKS); for (const x of [-.75, .75]) { B(x - .65, 0, Z0 + .06, x + .65, 3.1, Z0 + .08, PUNA); B(x - .04 * Math.sign(x) - (x < 0 ? -.5 : .58), 1.1, Z0 + .08, x - .04 * Math.sign(x) - (x < 0 ? -.58 : .5), 1.5, Z0 + .14, KULD); }
          K.uks(0, Z0 + .1, 0, { to: 'saal', label: 'Mine saali', w: 2.6 });
          B(-14.6, 0, 37, -13.9, 1.05, 47, 0x5a3820, true); B(-14.7, 1.05, 36.9, -13.8, 1.12, 47.1, 0x2a1a10);
          for (const x of [-17.6, -16.1]) { B(x - .03, 1.85, 37.4, x + .03, 1.91, 46.6, KULD); for (const z of [37.4, 42, 46.6]) B(x - .04, 0, z - .04, x + .04, 1.9, z + .04, 0x3a3d42); for (let i = 0; i < 17; i++) { const z = 37.7 + i * .52; if ((i * 7 + (x < -17 ? 3 : 0)) % 5 == 0) continue; B(x - .26, .7, z, x + .26, 1.72, z + .34, [0x3a2a4a, 0x2b3a5a, 0x1f1f23, 0x6a4a2a, 0x4a5a4a, 0x8a2a2a][(i * 5 + (x < -17 ? 2 : 0)) % 6]); B(x - .05, 1.72, z + .12, x + .05, 1.86, z + .2, 0x8b9096); } } K.takista(-X, 0, 36.9, -14.6, 2, 47.1);
          pilt(K, P, 'riie', -X + .03, 3, 42, 4, .88, H2);
          const hoidja = K.inimene(R('garderoobiproua Luule', { age: 70, woman: true, hair: 0xc0b8ae, top: 0x6a2a3a }, ['numbrit ära kaota', 'jope on märg, ma näen', 'siin on kakssada mantlit ja üks kala'], { x: -15.2, z: 42, a: H2, pose: 'tootab' }));
          K.tegu({ id: 'riie', x: -12.9, z: 42, r: 1.5, label: () => K.o.number ? 'Võta jope tagasi' : 'Anna jope hoiule', fn() { const s = K.o; G().fx('clank'); if (s.number) { s.number = 0; G().say(hoidja, K.pick(['see vist ongi sinu oma', 'taskus oli sai, jäi mulle', 'number kolmteist, mantel suvaline']), 2.8); } else { s.number = 1; G().say(hoidja, 'number kolmteist, hoia alles', 2.6); kord('riie', 20, 'käisid nagu kultuurne inimene'); } } });
          B(13.6, 0, 38, 14.4, 1.05, 46, 0x5a3820, true); B(13.5, 1.05, 37.9, 14.5, 1.12, 46.1, 0xf0ece0);
          K.asi('pudeliriiul', X - .25, 42, -H2, { w: 4 }); K.asi('kohvimasin', 14, 39, -H2, { y: 1.12 }); K.asi('klaasid', 14, 44, -H2, { y: 1.12 });
          for (let i = 0; i < 7; i++) B(13.85, 1.12, 40.4 + i * .28, 14.1, 1.17, 40.6 + i * .28, i % 2 ? 0xd8a060 : 0xc8402f);
          pilt(K, P, 'puhvet', X - .03, 3.4, 42, 3.6, .8, -H2);
          const puhvetipidaja = K.inimene(R('puhvetipidaja Rein', { age: 45, beard: true, top: 0xf5f1e4 }, ['vaheaeg on püha', 'kiluvõiku viimane', 'šampus ainult püsti'], { x: 15.6, z: 42, a: -H2, pose: 'tootab' }));
          K.tegu({ id: 'jook', x: 12.6, z: 41, r: 1.4, label: 'Võta vaheaja õlu 4 €', fn() { const g = G(); if (!g.maksa(4)) return g.say(puhvetipidaja, 'ilma rahata ainult vesi', 2.4); g.take(g.who == 'habe' ? 'laua' : 'beer'); g.say(puhvetipidaja, g.who == 'habe' ? 'härrale pits' : 'saali sellega ei lähe', 2.4); } });
          K.tegu({ id: 'vooleib', x: 12.6, z: 44.4, r: 1.4, label: 'Söö kiluvõileib 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(puhvetipidaja, 'vaata tasuta', 2.4); g.fx('gulp'); mina(K.pick(['kultuur maitseb kiluselt', 'muna kukkus maha', 'sellepärast ma teatris käingi'])); } });
          for (const [n, x] of [['p1', -9], ['p2', -5], ['p3', 5], ['p2', 9]]) { B(x - .85, 1.2, Z0, x + .85, 3.6, Z0 + .05, KULD); pilt(K, P, n, x, 2.4, Z0 + .07, 1.5, 2.2); }
          pilt(K, P, 'kava', 2.6, 1.7, Z0 + .07, .8, 1);
          K.tegu({ id: 'kava', x: 2.6, z: 35.4, r: 1.2, label: 'Loe kava', fn() { mina(K.pick(['kolm vaatust, issand', 'vaheaeg on alla joonitud', 'osades: keegi ja keegi'])); } });
          for (const x of [-4.5, 4.5]) { B(x - .5, 0, 40.5, x + .5, .45, 43, PUNA, true); K.iste(x, 41.7, x < 0 ? H2 : -H2, { h: .45 }); }
          K.inimene(R('härra Valdur', { age: 66, hair: 0x8a8278, top: 0x1f1f23, glasses: 1 }, ['naine sundis', 'ma magan teises vaatuses', 'ülikond on pulmadest'], { x: 4.5, z: 42.4, a: -H2, pose: 'istub' }));
        }
      },
      saal: {
        h: 10, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = atlas(K), X = 14, Z0 = -8, Z1 = 31, H = 10, Y = .9;
          const mina = t => G().say(G().P, t, 2.6), kord = (k, p, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(p, t); } };
          K.pind(-X, 4, X, Z1, 0); K.pind(-X, Z0, X, 4, Y);
          B(-X, -.2, 4, X, 0, Z1, 0x4a2a20); B(-1.1, 0, 4, 1.1, .008, Z1, PUNA);
          B(-X, 0, Z0, X, Y, 4, 0x8a6236, true); for (let x = -X; x < X; x += .5) B(x, Y, Z0, x + .02, Y + .005, 4, 0x5a3c20); B(-X, Y - .08, 4, X, Y, 4.06, KULD);
          for (const s of [-1, 1]) { const x0 = Math.min(s * 8, s * 11), x1 = Math.max(s * 8, s * 11); K.pind(x0, 4, x1, 6.8, (x, z) => Y * Math.max(0, Math.min(1, (6.8 - z) / 2.8))); for (let i = 0; i < 5; i++) B(x0, 0, 4 + i * .56, x1, Y - i * .18, 4.56 + i * .56, 0x6a4a2a); }
          B(-X, H, Z0, X, H + .15, Z1, 0x2a1c18);
          for (const [x0, z0, x1, z1] of [[-X - .2, Z0, -X, Z1], [X, Z0, X + .2, Z1], [-X, Z0 - .2, X, Z0], [-X, Z1, X, Z1 + .2]]) B(x0, 0, z0, x1, H, z1, 0x7a4a34, true);
          for (const s of [-1, 1]) for (let z = 8; z < Z1; z += 2.6) { B(Math.min(s * X, s * (X - .25)), 1.6, z, Math.max(s * X, s * (X - .25)), 8.4, z + 1.2, 0xa8713e); B(Math.min(s * X, s * (X - .35)), 3, z + 1.8, Math.max(s * X, s * (X - .35)), 3.4, z + 2.1, c(0xfff1c8, { emissive: 0xffd880 })); }
          for (const s of [-1, 1]) { B(Math.min(s * 11.2, s * X), Y, 2.6, Math.max(s * 11.2, s * X), 8, 3.4, 0x3a1a1c, true); B(Math.min(s * 11, s * 11.4), Y, 2.55, Math.max(s * 11, s * 11.4), 8, 3.5, KULD); }
          B(-X, 8, 2.6, X, H, 3.4, 0x3a1a1c); B(-11.4, 7.7, 2.55, 11.4, 8, 3.5, KULD);
          for (let x = -11; x < 11; x += 1) B(x, 6.9, 2.9, x + .9, 7.8, 3.1, x % 2 ? PUNA : 0xa02c38);
          B(-10, Y + .2, Z0 + .02, 10, 7.6, Z0 + .08, 0x26406a); B(-10, Y, Z0 + .08, 10, Y + 1.6, Z0 + .12, 0x2f5a3a); K.mesh(new T.CircleGeometry(.9, 20), c(0xf4e6a0, { emissive: 0xf4e6a0 }), 5, 5.8, Z0 + .11);
          for (const [x, h] of [[-7, 3], [-4.4, 2.2], [6.5, 2.6]]) { B(x - .15, Y, Z0 + .6, x + .15, Y + h * .4, Z0 + .8, 0x6a4a2a); K.mesh(new T.ConeGeometry(h * .35, h, 7), c(0x2f6a3a), x, Y + h * .4 + h / 2, Z0 + .7); }
          const riie = [-1, 1].map(s => { const g = new T.Group(); K.g.add(g); for (let i = 0; i < 11; i++) { const q = K.mesh(new T.BoxGeometry(.98, 6.9, .14 + (i % 2) * .16), c(i % 2 ? PUNA : 0x77202a), s * (.48 + i * 1), Y + 3.45, 2.2); g.add(q); } K.lahti(g); return g; });
          const o = K.o; let lahti = o.lahti ? 1 : 0; const sea = () => riie.forEach((g, i) => { const s = i ? 1 : -1; g.scale.x = 1 - lahti * .78; g.position.x = s * lahti * 11.1 * .78; }); sea();
          K.tick(dt => { const siht = o.lahti ? 1 : 0; if (lahti != siht) { lahti = siht > lahti ? Math.min(siht, lahti + dt * .5) : Math.max(siht, lahti - dt * .5); sea(); } });
          for (let r = 0; r < 9; r++) { const z = 9 + r * 1.8; for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) { const x = s * (1.75 + i * .78); B(x - .33, .3, z - .28, x + .33, .46, z + .22, 0xa02c38); B(x - .33, .46, z + .2, x + .33, 1.05, z + .34, PUNA); B(x + .34, 0, z - .2, x + .38, .62, z + .3, 0x3a2416); } K.takista(Math.min(s * 1.4, s * 10.95), 0, z - .28, Math.max(s * 1.4, s * 10.95), 1, z + .34); } }
          for (const r of [0, 3, 6]) for (const s of [-1, 1]) K.iste(s * 1.75, 9 + r * 1.8, PI, { h: .46 });
          B(-X, 4.4, 26.5, X, 4.7, Z1, 0x3a2416); B(-X, 4.7, 26.5, X, 5.5, 26.7, HELE); B(-X, 5.5, 26.45, X, 5.6, 26.75, KULD); for (let x = -12; x <= 12; x += 2) B(x - .35, 4.7, 27.6, x + .35, 5.6, 28.1, PUNA);
          for (const z of [8, 17, 25]) { B(-.04, 8.6, z - .04, .04, H, z + .04, KULD); K.mesh(new T.SphereGeometry(.4, 8, 6), c(0xfff1c8, { emissive: 0xffd880 }), 0, 8.4, z); K.mesh(new T.TorusGeometry(.8, .05, 5, 12), c(KULD), 0, 8.6, z).rotation.x = H2; }
          K.valgus(0, 7, 0, 0xfff0d8, 10, 17); K.valgus(0, 8, 14, 0xffe0b0, 9, 18); K.valgus(0, 8, 25, 0xffd8a8, 7, 14);
          K.uks(0, Z1 - .1, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.6 }); B(-1.4, 0, Z1 - .06, 1.4, 3, Z1, PRONKS);
          B(-X, 0, 6.2, -X + .08, 2.6, 7.8, PRONKS); pilt(K, P, 'grimm', -X + .1, 3, 7, 2.4, .52, H2); K.uks(-X + .12, 7, H2, { to: 'grimm', label: 'Mine lava taha', w: 1.4 });
          const naitleja = K.inimene(R('näitleja Elviira', { age: 41, woman: true, hair: 0x9a2a1a, top: 0xc9a03a }, ['olla või mitte, õlle või viina', 'ma olen kuninganna kuni kella kümneni', 'ära seisa minu valguses'], { x: -4, z: -1.5, y: Y, a: .2, pose: 'seisab' }));
          K.inimene(R('vaataja Ivi', { age: 58, woman: true, hair: 0x5a3a2a, top: 0x23807a, glasses: 1 }, ['tšš, algab', 'mu mees on puhvetis', 'eelmine kord magasin hästi'], { x: 3.31, z: 14.4, a: PI, pose: 'istub' }));
          B(3.2, Y, -3, 4.4, Y + .6, -1.9, KULD, true); B(3.2, Y + .6, -3, 4.4, Y + 2.2, -2.75, PUNA);
          B(-.03, Y, 1, .03, Y + 1.4, 1.06, 0x2a2a2e); K.mesh(new T.SphereGeometry(.09, 8, 6), c(0x17181a), 0, Y + 1.46, 1.03); K.ring(0, 1.03, .12, Y, Y + 1.5);
          K.tegu({ id: 'koie', x: -10, z: 1.2, y: Y, r: 1.4, label: () => o.lahti ? 'Sulge eesriie' : 'Ava eesriie', fn() { o.lahti = o.lahti ? 0 : 1; G().fx('swing'); if (o.lahti) kord('riie', 30, 'avasid Vanemuise eesriide'); } });
          B(-10.6, Y, 1.6, -10.5, Y + 3, 1.7, 0xc8b184);
          K.tegu({ id: 'kone', x: 0, z: .1, y: Y, r: 1.2, label: 'Pea monoloog', fn() { G().fx('choir'); mina(K.pick(['OH OPEL, MIKS SA EI KÄIVITU', 'OLLA VÕI MITTE. PIGEM OLLA', 'SEE ÕLU OLI MINU ÕLU'])); G().hiljem(2.4, () => G().say(naitleja, K.pick(['braavo, aga mine ära', 'nutsin, mitte heas mõttes', 'sul on annet segada']), 2.6)); kord('kone', 80, 'esinesid Vanemuise laval'); } });
          K.tegu({ id: 'troon', x: 3.8, z: -1, y: Y, r: 1.2, label: 'Katsu trooni', fn() { mina(K.pick(['papist, aga kuldne', 'kuningas olen ma nüüd', 'nael torkas'])); } });
          K.tegu({ id: 'braavo', x: 0, z: 9.5, r: 1.6, label: 'Hüüa braavo', fn() { G().fx('choir'); mina('BRAAVOOOO'); G().hiljem(1.5, () => G().say(naitleja, o.lahti ? 'aitäh, ma pole alustanudki' : 'eesriie on ees, kullake', 2.6)); } });
        }
      },
      grimm: {
        h: 3.4, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), P = atlas(K), X0 = -30, X1 = -18, Z0 = 0, Z1 = 14;
          const mina = t => G().say(G().P, t, 2.6), kord = (k, p, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(p, t); } };
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x7a5a3a); for (let z = Z0; z < Z1; z += .5) B(X0, 0, z, X1, .006, z + .02, 0x54402a); B(X0, 3.4, Z0, X1, 3.55, Z1, 0xf0ece0);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.4, z1, 0x9ab0a8, true);
          B(-26, 3.3, 6, -22, 3.4, 6.3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(-24, 2.8, 4, 0xfff0d8, 6, 10); K.valgus(-24, 2.8, 10, 0xfff0d8, 6, 10);
          K.uks(X1 - .1, 7, -H2, { to: 'saal', label: 'Mine saali', w: 1.4 });
          B(X0, .72, 1.5, X0 + .7, .8, 12.5, 0xf4f1e8); K.takista(X0, 0, 1.5, X0 + .7, .85, 12.5);
          for (const z of [3, 7, 11]) { B(X0, 1.05, z - .8, X0 + .06, 2.35, z + .8, 0x6a4a2a); B(X0 + .06, 1.13, z - .7, X0 + .07, 2.27, z + .7, 0xbfd8e2); for (const e of [-.76, .76]) for (let y = 1.2; y < 2.3; y += .34) B(X0 + .05, y, z + e - .05, X0 + .13, y + .1, z + e + .05, c(0xfff1c8, { emissive: 0xffd880 })); for (let i = 0; i < 4; i++) B(X0 + .2, .8, z - .5 + i * .26, X0 + .32, .94 + (i % 2) * .08, z - .4 + i * .26, [0xc8402f, 0xe9b23a, 0x23807a, 0x7a2a8a][i]); K.asi('taburet', X0 + 1.3, z, H2); K.iste(X0 + 1.3, z, -H2, { h: .46 }); }
          B(-27, 1.3, Z0, -21, 1.36, Z0 + .45, 0x7a5234); [0xe8e2d0, 0x8a3a1a, 0x1f1a17, 0xd8b060, 0x7a2a8a].forEach((col, i) => { const x = -26.4 + i * 1.2; K.mesh(new T.SphereGeometry(.15, 8, 6), c(0xe2b49a), x, 1.54, Z0 + .22); K.mesh(new T.SphereGeometry(.2, 8, 5, 0, PI * 2, 0, H2), c(col), x, 1.58, Z0 + .22); });
          K.asi('riidestange', -26, Z1 - .6, PI); K.asi('riidestange', -22.5, Z1 - .6, PI); K.asi('mannekeen', -19.2, 12.6, -2.4); K.asi('kohver', -19, 1, -.4);
          B(-20.3, 0, 2.4, -18.6, .7, 3.4, 0x6a3a24, true); B(-20.32, .5, 2.38, -18.58, .58, 3.42, KULD);
          const grimeerija = K.inimene(R('grimeerija Tiiu', { age: 52, woman: true, hair: 0x7a2a6a, top: 0x1f1f23 }, ['istu, ma teen sust kuninga', 'sinu nina vajab tööd', 'parukat koju ei vii'], { x: -27, z: 5, a: -H2 + .4, pose: 'seisab' }));
          K.tegu({ id: 'parukas', x: -23.8, z: 1.4, r: 1.3, label: 'Proovi parukat', fn() { mina(K.pick(['olen nüüd krahv', 'see sügeleb ajaloo pärast', 'ema ei tunneks ära'])); G().hiljem(1.5, () => G().say(grimeerija, K.pick(['tagurpidi, kullake', 'sobib, kahjuks', 'eelmisel kandjal olid täid. naljaga']), 2.6)); kord('parukas', 30, 'kandsid teatriparukat'); } });
          K.tegu({ id: 'grimm', x: -27.6, z: 7, r: 1.2, label: 'Lase end grimeerida', fn() { G().fx('swing'); G().say(grimeerija, K.pick(['põsed punaseks ja valmis', 'kulmud nagu kurjamil', 'nii, nüüd näed magamata välja']), 2.8); } });
          K.tegu({ id: 'kirst', x: -20.6, z: 4.4, r: 1.4, label: 'Ava rekvisiidikirst', fn() { G().fx('clank'); const n = K.o.kirst = (K.o.kirst || 0) + 1; mina(['papist mõõk', 'kummist kana', 'vuntsid, mitu paari', 'tühi pudel, näidend läbi'][n % 4]); if (n == 1) G().add(25, 'tuhnisid rekvisiitides'); } });
          pilt(K, P, 'kava', X1 - .03, 1.8, 10, .9, 1.15, -H2); pilt(K, P, 'p2', -21, 2.2, Z1 - .03, 1, 1.4, PI);
        }
      }
    }
  });
}
