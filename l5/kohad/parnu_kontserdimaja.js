// Pärnu kontserdimaja (Aida 4, 2002): a house of glass with a wavy roof by the river; inside the foyer with a concert going on. Frame: the middle of the house, +z out of the door (north).
{
  const T = THREE, PI = Math.PI, X = -12763, Z = 116015;
  // the real outline, turned into the frame
  const P = [[-12745.5, 116034], [-12781, 116035.3], [-12787, 116033], [-12791.5, 116028.3], [-12794.7, 116019], [-12794.5, 116009], [-12790.5, 116002.8], [-12787.2, 116000.8], [-12775, 115998.8], [-12754.2, 115997.5], [-12742, 115998.3], [-12736.7, 116003], [-12734.7, 116018], [-12736, 116026.3], [-12739.7, 116031.3]].map(([x, z]) => [X - x, Z - z]);
  const laine = x => 16 + 2.6 * Math.sin(x * .17) + .9 * Math.sin(x * .41);
  let KL;
  const klaas = K => KL ||= (() => { const m = K.tex(256, 256, g => { g.fillStyle = '#7fa6b8'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = ['#8fb4c6', '#76a0b4', '#9cc0ce', '#6d96aa'][(i * 3 + j) % 4]; g.fillRect(i * 64 + 3, j * 64 + 6, 58, 52); } g.fillStyle = '#e8ece8'; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 3, 256); g.fillRect(0, 0, 256, 6); }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.side = T.DoubleSide; m.emissive = new T.Color(0x202c34); return m; })();
  const kuju = (p, u) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); if (u) g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const kest = K => {
    const p = [], u = [], r = []; let s = 0;
    const nel = (l, a, b, c, d) => l.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 3); for (let k = 0; k < n; k++) { const q = j => [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n], [x0, z0] = q(k), [x1, z1] = q(k + 1), h0 = laine(x0), h1 = laine(x1), s1 = s + L / n; nel(p, [x0, -.3, z0], [x1, -.3, z1], [x1, h1, z1], [x0, h0, z0]); nel(u, [s / 8, 0], [s1 / 8, 0], [s1 / 8, h1 / 14], [s / 8, h0 / 14]); nel(r, [x0, h0, z0], [x1, h1, z1], [x1, h1 + .55, z1], [x0, h0 + .55, z0]); s = s1; } }
    // the roof in slices from side to side
    const ots = x => { const l = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; if ((a[0] - x) * (b[0] - x) <= 0 && a[0] != b[0]) l.push(a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])); }); return [Math.min(...l), Math.max(...l)]; };
    const x0 = Math.min(...P.map(q => q[0])) + .01, x1 = Math.max(...P.map(q => q[0])) - .01;
    for (let i = 0; i < 30; i++) { const a = x0 + (x1 - x0) * i / 30, b = x0 + (x1 - x0) * (i + 1) / 30, A = ots(a), B = ots(b); nel(r, [a, laine(a) + .5, A[1] + .8], [b, laine(b) + .5, B[1] + .8], [b, laine(b) + .5, B[0] - .8], [a, laine(a) + .5, A[0] - .8]); }
    K.mesh(kuju(p, u), klaas(K));
    const m = new T.MeshLambertMaterial({ color: 0xd8dcda, side: T.DoubleSide }); K.mesh(kuju(r), m);
  };
  const silt = (K, t, w, h, x, y, z, a = 0) => { const s = K.silt(t, w, h, { bg: '#22323c', fg: '#f4f0e4' }); s.position.set(x, y, z); s.rotation.y = a; };
  Koht({
    id: 'parnu_kontserdimaja', nimi: 'Pärnu kontserdimaja', x: X, z: Z, a: PI, r: 42, kaugus: 450, etak: [5383600], takso: [-12764.5, 115989.7, -1.51],
    valis(K) {
      kest(K); const M = c => K.mat(c), o = K.o, G = () => K.G;
      for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1]; K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), Math.hypot(dx, dz) / 2, .25, -1, 14, null); }
      // the door and its roof
      K.box(.2, 0, 16.9, 3, 2.7, 17.7, M(0x2a3a44), false); K.box(1.55, 0, 17.7, 1.65, 2.6, 17.75, M(0xe8ece8), false); K.box(-.8, 2.9, 16.8, 4, 3.15, 19.2, M(0xe8ece8), false);
      silt(K, 'KONTSERDIMAJA', 7, .8, 1.6, 4, 17.8);
      K.uks(1.6, 17.9, 0, { to: 'saal', label: 'Astu kontserdile', w: 1.8 });
      K.tegu({ id: 'katus', x: 6, z: 20.5, label: 'Vaata katust', fn: () => { const g = G(), n = o.katus = (o.katus || 0) + 1; g.say(g.P, ['katus on lainetab', 'arhitekt joonistas merehaigena', 'kael jäi kinni'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'vaatasid lainekatust'); } });
    },
    kauge(K) { kest(K); },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xfff0dc, maa: 0x6a5040 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
        kast(-9, -.2, -5, 9, 0, 17, 0x9a6a3e); K.pind(-8.8, -4.8, 8.8, 16.8, 0); kast(-9, 6, -5, 9, 6.2, 17, 0x2e2a30);
        for (const [x0, z0, x1, z1] of [[-9.2, -5, -8.8, 17], [8.8, -5, 9.2, 17], [-9, -5.2, 9, -4.8], [-9, 16.8, 9, 17.2]]) kast(x0, 0, z0, x1, 6, z1, 0xe4dccc, true);
        for (let i = 0; i < 17; i++) kast(-8 + i, .6, -4.8, -7.7 + i, 4.8, -4.65, 0xb8864a);
        K.valgus(0, 5, 0, 0xffe0b0, 10, 18); K.valgus(0, 5, 10, 0xfff0d8, 7, 16);
        K.uks(1.6, 16.7, PI, { to: null, label: 'Mine välja', w: 1.6 }); kast(.6, 0, 16.74, 2.6, 2.5, 16.8, 0x2a3a44);
        // stage with the grand piano
        kast(-6, 0, -4.8, 6, .4, -.8, 0x5a3a26); K.pind(-6, -4.8, 6, -.8, .4);
        kast(-3.9, 1.1, -3.6, -2, 1.35, -1.7, 0x141416); kast(-3.9, 1.25, -1.75, -2, 1.3, -1.45, 0xf4f0e4); for (const [x, z] of [[-3.7, -3.4], [-2.2, -3.4], [-2.9, -2]]) kast(x, .4, z, x + .12, 1.1, z + .12, 0x141416); K.takista(-3.9, 0, -3.6, -2, 1.5, -1.45);
        const laulja = K.inimene({ x: 1.5, z: -2.2, y: .4, a: 0, nimi: 'laulja Liisi', pose: 'seisab', jutt: ['kõrge c tuleb kohe. hoia klaase', 'eile plaksutati keset pala', 'ma laulan ka duši all, seal on odavam'], look: { top: 0x8a1f3a, hair: 0x2a1a10, age: 34, female: 1 } });
        const pianist = K.inimene({ x: -2.9, z: -.95, y: .4, a: PI, nimi: 'pianist Peeter', pose: 'seisab', jutt: ['klaveril on 88 klahvi, mina kasutan kuut', 'häälestaja on puhkusel', 'soovilugu on viis eurot'], look: { top: 0x141416, hair: 0x8a8a8a, age: 58 } });
        const read = []; for (let r = 0; r < 4; r++) for (const x of [-5.4, -4.6, -3.8, -3, -2.2, 2.2, 3, 3.8, 4.6, 5.4]) read.push([x, 2 + r * 1.7]);
        for (const [x, z] of read) { kast(x - .3, .36, z - .25, x + .3, .46, z + .3, 0x8a2430); kast(x - .3, .46, z + .26, x + .3, 1.05, z + .34, 0x8a2430); kast(x - .25, 0, z - .2, x + .25, .36, z + .25, 0x2c2c30); K.takista(x - .32, 0, z + .24, x + .32, 1, z + .34); }
        for (const [x, z] of [[-2.2, 2], [2.2, 2], [-3, 5.4], [3, 7.1]]) K.iste(x, z, PI, { h: .45 });
        K.inimene({ x: -4.6, z: 3.7, a: PI, nimi: 'proua Õie', pose: 'istub', jutt: ['kss. kohe hakkab', 'ma tulin kommi pärast', 'see mees köhib igal kontserdil'], look: { top: 0x3a5a6a, hair: 0xd8d8d8, glasses: 1, age: 76, female: 1 } });
        // the bar by the door
        kast(-8.6, 0, 12, -6.4, 1.05, 13, 0x3a2a22, true); for (let i = 0; i < 6; i++) K.mesh(new T.CylinderGeometry(.05, .035, .22, 6), M(0xf0d878), -8.3 + i * .34, 1.17, 12.4);
        const baar = K.inimene({ x: -7.5, z: 13.8, a: PI, nimi: 'puhvetipidaja Sirje', pose: 'tootab', jutt: ['vaheaeg on siis, kui mina ütlen', 'mull on külm, saal on soe'], look: { top: 0xe8e4da, hair: 0x6a3a20, age: 45, female: 1 } });
        const laval = (s, f) => G().hiljem?.(s, f);
        const tegu = (id, x, z, label, fn, x2 = {}) => K.tegu({ id, x, z, r: x2.sc ? 9 : 1.5, label, fn, ...x2 });
        tegu('mull', -7.5, 11.4, 'Osta mulli (4 €)', () => { const g = G(); if (!g.maksa?.(4)) return g.say(baar, 'mull pole tasuta', 2); heli('klirin'); g.drink('beer'); g.say(baar, 'see on õlu. mull sai otsa', 2.4); });
        tegu('telli', -2.9, .4, 'Telli soovilugu (5 €)', () => { const g = G(); if (!g.maksa?.(5)) return g.say(pianist, 'ilma rahata mängin vaikust', 2.4); heli('orel'); g.say(pianist, K.pick(['see on kirbuvalss', 'see on su õllelaul', 'see on Für midagi']), 2.6); laval(2.4, () => { g.fx?.('choir'); g.say(laulja, 'LAA LAA LAAAA', 2.4); }); if (!o.lugu) { o.lugu = 1; g.add(90, 'tellisid sooviloo'); } });
        const istub = () => !!G().P.sc?.iste;
        tegu('kuula', 0, 3, 'Kuula kontserti', () => { const g = G(); g.fx?.('choir'); g.say(laulja, 'OOOOO SOLE MIOOO', 3); laval(3.2, () => g.say(g.P, K.pick(['silmad läksid märjaks', 'see oli ilus. jumala eest', 'jäin peaaegu magama']), 2.4)); if (!o.kuulas) { o.kuulas = 1; g.add(120, 'kuulasid kontserti lõpuni'); } }, { sc: 1, on: istub });
        tegu('kohi', 0, 3, 'Köhi vaikselt', () => { const g = G(); g.say(g.P, 'KÖHH KÖHH KÖHHH', 2); laval(1.8, () => g.say(laulja, 'aitäh. alustame uuesti', 2.4)); }, { sc: 1, on: istub });
        tegu('plaks', 0, -.2, 'Plaksuta', () => { const g = G(), n = o.plaks = (o.plaks || 0) + 1; heli('juubel'); g.say(g.P, 'BRAAVOO', 1.8); laval(1.6, () => g.say(laulja, n % 2 ? 'aitäh, see oli proov' : 'lisalugu ei tule', 2.4)); });
      } }
    }, tapp: []
  });
}
