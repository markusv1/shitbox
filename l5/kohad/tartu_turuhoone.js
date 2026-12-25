// Tartu turuhoone (1938): the long market hall, a basilica of pale terrazzo render with half columns, high nave with clerestory and low shop wings; inside the meat hall with its counters and the fish hall behind it. Frame: the middle of the house, +z the main door (north-west), the bronze pig in front of it is its own place.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd9ceb0, SOK = 0x8d877a, VA = 0xede7d6, KAT = 0x84503c, TU = 0x4a3524, LIHA = 0xa8423a;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      sein(m, x0, z0, x1, z1, y0, y1, u) { nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u); },
      kast(m, x0, y0, z0, x1, y1, z1) { this.sein(m, x0, z1, x1, z1, y0, y1); this.sein(m, x1, z0, x0, z0, y0, y1); this.sein(m, x1, z1, x1, z0, y0, y1); this.sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { korge: cell(0, 0, 128, 256), pood: cell(128, 0, 192, 128), uks: cell(320, 0, 192, 160), silt: cell(0, 256, 512, 64), liha: cell(0, 320, 256, 64), kala: cell(256, 320, 256, 64), hind: cell(0, 384, 256, 128), kell: cell(256, 384, 128, 128), siga: cell(384, 384, 128, 128), aken: cell(128, 128, 96, 128) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, px, c, w = 500) => { g.fillStyle = c; g.font = `bold ${px}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const krohv = (x, y, w, h) => { F('#d9ceb0', x, y, w, h); for (let i = 0; i < w * h / 40; i++) F(r() < .5 ? '#c9bd9c' : '#e8e0c8', x + r() * (w - 2), y + r() * (h - 2), 2, 2); };
    krohv(0, 0, 128, 256); g.fillStyle = '#ede7d6'; g.beginPath(); g.moveTo(22, 232); g.lineTo(22, 70); g.arc(64, 70, 42, PI, 0); g.lineTo(106, 232); g.fill(); g.fillStyle = '#41525e'; g.beginPath(); g.moveTo(30, 224); g.lineTo(30, 72); g.arc(64, 72, 34, PI, 0); g.lineTo(98, 224); g.fill(); for (const x of [52, 74]) F('#ede7d6', x, 40, 4, 184); for (let y = 76; y < 220; y += 30) F('#ede7d6', 30, y, 68, 4); F('#b9ae92', 16, 232, 96, 8);
    krohv(128, 0, 192, 128); F('#ede7d6', 140, 14, 168, 100); F('#3c4a54', 147, 21, 154, 88); for (const x of [185, 224, 263]) F('#ede7d6', x, 21, 4, 88); F('#ede7d6', 147, 44, 154, 4); F('#8c3a30', 160, 88, 30, 18); F('#c8a050', 236, 92, 40, 14);
    krohv(320, 0, 192, 160); F('#ede7d6', 340, 14, 152, 146); F('#5a3a24', 350, 24, 132, 136); for (const x of [356, 420]) { F('#3c4a54', x, 34, 54, 76); F('#7a5430', x + 4, 118, 46, 34); F('#d8b050', x == 356 ? 402 : 424, 96, 6, 18); } F('#2a1c12', 415, 24, 3, 136);
    krohv(128, 128, 96, 128); F('#ede7d6', 140, 138, 72, 108); F('#9fc4d8', 146, 144, 60, 96); F('#ede7d6', 174, 144, 4, 96); F('#ede7d6', 146, 176, 60, 4);
    krohv(0, 256, 512, 64); t('TARTU TURUHOONE', 256, 290, 42, '#4a3524');
    F('#7a2a24', 0, 320, 256, 64); t('LIHASAAL', 128, 354, 40, '#f4e8cc'); F('#24486a', 256, 320, 256, 64); t('KALASAAL', 384, 354, 40, '#f4e8cc');
    F('#20241e', 0, 384, 256, 128); ['verivorst 3 €', 'suitsusink 6 €', 'hapukapsas 1 €', 'sült. küsi ise'].forEach((q, i) => t(q, 128, 402 + i * 30, 24, i % 2 ? '#e8e4d0' : '#f4d878', 240));
    F('#d9ceb0', 256, 384, 128, 128); g.fillStyle = '#2a2a2e'; g.beginPath(); g.arc(320, 448, 60, 0, 7); g.fill(); g.fillStyle = '#f6f2e6'; g.beginPath(); g.arc(320, 448, 52, 0, 7); g.fill(); F('#222', 317, 408, 6, 42); F('#222', 320, 446, 30, 5); for (let i = 0; i < 12; i++) F('#222', 318 + Math.sin(i * PI / 6) * 44, 446 - Math.cos(i * PI / 6) * 44, 4, 4);
    F('#e8dcc0', 384, 384, 128, 128); g.fillStyle = '#e59a9a'; g.beginPath(); g.ellipse(448, 450, 42, 30, 0, 0, 7); g.fill(); g.beginPath(); g.arc(482, 438, 18, 0, 7); g.fill(); for (const x of [416, 434, 458, 474]) F('#e59a9a', x, 470, 8, 22); F('#7a3a3a', 486, 434, 4, 4); F('#b86a6a', 492, 442, 10, 9); t('PARIM SIGA', 448, 402, 18, '#4a3524', 120);
  });
  const sammas = (P, m, x, z, r, y0, y1, n = 8) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2; P.sein(m, x + Math.sin(a) * r, z + Math.cos(a) * r, x + Math.sin(b) * r, z + Math.cos(b) * r, y0, y1); } P.kast(VA, x - r - .12, y1, z - r - .12, x + r + .12, y1 + .25, z + r + .12); P.kast(VA, x - r - .1, y0, z - r - .1, x + r + .1, y0 + .2, z + r + .1); };
  const rida = (P, m, x0, z0, x1, z1, y0, y1, u, lai, veerg = 0) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / lai)), dx = (x1 - x0) / n, dz = (z1 - z0) / n; for (let i = 0; i < n; i++) P.sein(m, x0 + dx * i, z0 + dz * i, x0 + dx * (i + 1), z0 + dz * (i + 1), y0, y1, u); if (veerg) for (let i = 0; i <= n; i++) sammas(P, VA, x0 + dx * i, z0 + dz * i, .28, y0, y1 - .25, 6); };
  const kere = (K, P, M, lahe) => {
    const m = lahe ? M : K.mat(SEIN), u = k => lahe ? k : undefined, ring = (l, y0, y1, k, lai, v) => { for (let i = 0; i < l.length; i++) { const a = l[i], b = l[(i + 1) % l.length]; rida(P, m, a[0], a[1], b[0], b[1], y0, y1, u(k), lahe ? lai : 500, v); } };
    ring([[-23.8, 17], [24, 17], [24, -15.5], [-23.8, -15.5]], -1.2, 4, C.pood, 4.4);
    ring([[-16.5, -15.5], [17.5, -15.5], [17.5, -28], [-16.5, -28]], -1.2, 4, C.pood, 5.5);
    ring([[-26.4, 4.7], [-23.8, 4.7], [-23.8, -4.1], [-26.4, -4.1]], -1.2, 5.2, C.pood, 3);
    for (const [x0, z0, x1, z1, y] of [[-23.8, 11, 24, 17, 4], [-23.8, -15.5, 24, -9.5, 4], [-23.8, -9.5, -20, 11, 4], [20, -9.5, 24, 11, 4], [-16.5, -28, 17.5, -15.5, 4], [-26.4, -4.1, -23.8, 4.7, 5.2]]) { P.kast(VA, x0 - .15, y, z0 - .15, x1 + .15, y + .3, z1 + .15); P.nel(KAT, [x0, y + .32, z1], [x1, y + .32, z1], [x1, y + .32, z0], [x0, y + .32, z0]); }
    ring([[-20, 11], [20, 11], [20, -9.5], [-20, -9.5]], 4, 11, C.korge, 4, lahe);
    for (const [z0, z1] of [[11, 11.35], [-9.85, -9.5]]) P.kast(VA, -20.4, 11, z0, 20.4, 11.5, z1);
    P.nel(KAT, [-20.6, 11.4, 11.6], [20.6, 11.4, 11.6], [20.6, 15.6, .75], [-20.6, 15.6, .75]); P.nel(KAT, [20.6, 11.4, -10.1], [-20.6, 11.4, -10.1], [-20.6, 15.6, .75], [20.6, 15.6, .75]);
    for (const s of [-1, 1]) { const a = [s * 20, 11, 11], b = [s * 20, 11, -9.5], c = [s * 20, 15.4, .75]; s > 0 ? P.kolm(m, a, b, c, lahe ? [C.pood[0], C.pood[1], [C.pood[0][0], C.pood[2][1]]] : undefined) : P.kolm(m, b, a, c, lahe ? [C.pood[0], C.pood[1], [C.pood[0][0], C.pood[2][1]]] : undefined); }
    if (!lahe) return;
    P.sein(VA, -6, 17.35, 6, 17.35, -.6, 7.2); P.sein(VA, 6, 17.35, 6, 14, 4, 7.2); P.sein(VA, -6, 14, -6, 17.35, 4, 7.2); P.sein(VA, 6, 17.35, 6, 17, -.6, 4); P.sein(VA, -6, 17, -6, 17.35, -.6, 4);
    P.sein(M, -2.2, 17.37, 2.2, 17.37, 0, 3.7, C.uks); for (const s of [-1, 1]) { P.sein(M, s * 3.85 - .8, 17.37, s * 3.85 + .8, 17.37, .8, 3.8, C.aken); sammas(P, SEIN, s * 2.7, 17.4, .3, 0, 5.2); sammas(P, SEIN, s * 5.3, 17.4, .3, 0, 5.2); }
    P.sein(M, -5.2, 17.38, 5.2, 17.38, 5.55, 6.85, C.silt); P.kast(VA, -6.3, 7.2, 14, 6.3, 7.5, 17.75);
    P.kolm(VA, [-6.3, 7.5, 17.6], [6.3, 7.5, 17.6], [0, 9.6, 17.6]); for (const s of [-1, 1]) { const q = [[s * 6.5, 7.5, 17.8], [0, 9.75, 17.8], [0, 9.75, 14], [s * 6.5, 7.5, 14]]; s > 0 ? P.nel(KAT, q[0], q[3], q[2], q[1]) : P.nel(KAT, ...q); }
    P.sein(M, -.7, 17.63, .7, 17.63, 7.65, 9.05, C.kell);
    for (const [x0, z0, x1, z1] of [[-23.85, 17, -6, 17.04], [6, 17, 24.05, 17.04], [24, -15.5, 24.04, 17], [-23.84, 4.7, -23.8, 17], [-23.84, -15.5, -23.8, -4.1]]) P.kast(SOK, x0, -1.2, z0, x1, .5, z1);
    P.sein(M, -26.43, -1.4, -26.43, 2, 0, 3.4, C.uks);
  };

  Koht({
    id: 'tartu_turuhoone', nimi: 'Tartu turuhoone', x: 117586, z: 113838, a: -PI * .75, r: 34, kaugus: 350, etak: [736704], takso: [117569.6, 113810.1, 2.33],
    kauge(K) { const P = Pliiats(K); kere(K, P, null, 0); P.lopp(); },
    valis(K) {
      const M = pildid(K), P = Pliiats(K), G = () => K.G; M.emissiveIntensity = .12; kere(K, P, M, 1); P.lopp();
      K.takista(-23.8, -2, -15.5, 24, 9, 17); K.takista(-16.5, -2, -28, 17.5, 5, -15.5); K.takista(-26.4, -2, -4.1, -23.8, 6, 4.7); for (const x of [-5.3, -2.7, 2.7, 5.3]) K.ring(x, 17.4, .32, -1, 5);
      K.uks(0, 17.5, 0, { to: 'liha', label: 'Mine turule', w: 3.6 });
      const eit = K.inimene({ x: -9, z: 19.4, a: .2, nimi: 'memm Salme', pose: 'seisab', jutt: ['maasikaid jõulus v', 'turg on linna kõht', 'siga seisab ukse ees, ära karda', 'sees on soe ja sink'], look: { age: 76, woman: true, hair: 0xd8d8d8, top: 0x5a3a6a } });
      K.tegu({ id: 'kell', x: 9, z: 19.5, label: 'Vaata turu kella', fn() { G().say(G().P, K.pick(['kell on alati lõuna', 'turg avaneb enne minu und', 'kella järgi on vorstiaeg']), 2.4); } });
      K.tegu({ id: 'salme', x: -9, z: 20.6, label: 'Küsi hinda', fn() { G().say(eit, K.pick(['sulle kallim', 'hind käib näo järgi', 'kaks eurot ja naeratus']), 2.4); } });
    },
    sees: {
      liha: { h: 9, valgus: { taevas: 0xfff4e0, maa: 0x8a7a66 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, X = 15, Z0 = -7, Z1 = 14, H = 9;
        K.pind(-X, Z0, X, Z1, 0);
        for (let i = 0; i < 15; i++) for (let j = 0; j < 11; j++) { const x = -X + i * 2, z = Z0 + j * 1.91; P.nel((i + j) % 2 ? 0x8a4a3a : 0xd8cfb8, [x, 0, z + 1.91], [x + 2, 0, z + 1.91], [x + 2, 0, z], [x, 0, z]); }
        const sise = (x0, z0, x1, z1) => { P.sein(0xe6dcc2, x0, z0, x1, z1, 0, 4); rida(P, M, x0, z0, x1, z1, 4, H, C.korge, 3.8, 1); };
        sise(-X, Z0, X, Z0); sise(X, Z0, X, Z1); sise(X, Z1, -X, Z1); sise(-X, Z1, -X, Z0);
        for (const [x0, z0, x1, z1] of [[-X - .3, Z0, -X, Z1], [X, Z0, X + .3, Z1], [-X, Z0 - .3, X, Z0], [-X, Z1, X, Z1 + .3]]) K.takista(x0, 0, z0, x1, H, z1);
        P.nel(0xb89a70, [-X, H, Z0], [X, H, Z0], [X, H, Z1], [-X, H, Z1]); for (let x = -X + 3; x < X; x += 4) P.kast(TU, x - .15, H - .45, Z0, x + .15, H, Z1);
        P.sein(M, 1.6, Z1 - .02, -1.6, Z1 - .02, 0, 3, C.uks); K.uks(0, Z1 - .15, PI, { to: null, label: 'Mine välja', w: 3 });
        P.sein(M, -1.6, Z0 + .02, 1.6, Z0 + .02, 0, 3, C.uks); P.sein(M, -2, Z0 + .04, 2, Z0 + .04, 3.1, 4, C.kala); K.uks(0, Z0 + .15, 0, { to: 'kala', label: 'Mine kalasaali', w: 2.6 });
        P.sein(M, -13, Z0 + .03, -9, Z0 + .03, 3, 4, C.liha); P.sein(M, 7, Z0 + .03, 11, Z0 + .03, 1.6, 3.6, C.hind); P.sein(M, X - .05, 2.6, X - .05, 5, 2, 4.4, C.siga);
        const vorst = (x, y, z, c) => { P.kast(0x3a2a1c, x - .01, y + .45, z - .01, x + .01, y + .75, z + .01); P.kast(c, x - .06, y, z - .06, x + .06, y + .45, z + .06); };
        for (const s of [-1, 1]) {
          for (const z of [-3.4, 1.2, 5.8, 10.4]) { K.asi('lihalett', s * 11.6, z, -s * H2, { w: 3.6 }); for (let i = 0; i < 4; i++) { const y = 1.16; P.kast([LIHA, 0xc86a5a, 0x8a3428, 0xe0a890][(i + (z > 0 ? 1 : 0)) % 4], s * 11.6 - .2, y, z - 1.4 + i * .8, s * 11.6 + .2, y + .14, z - .9 + i * .8); } }
          P.kast(0x8a8f94, s * 12.6 - .04, 2.85, -5.5, s * 12.6 + .04, 2.95, 12.5); for (let z = -5.2; z < 12.4; z += .42) vorst(s * 12.6, 2.1 + (z * 7 % 1) * .08, z, K.rnd() < .5 ? 0x7a2a20 : 0xa8603a);
        }
        const myyja = (x, z, a, nimi, look, jutt) => K.inimene({ x, z, a, nimi, pose: 'seisab', look, jutt });
        const jaan = myyja(-13.4, 1.2, H2, 'lihunik Aivar', { age: 51, top: 0xe8e8e4, hair: 0x4a3a2a, beard: true }, ['siga oli õnnelik. kuni eile', 'sink on suitsus kolm päeva', 'kont koerale, liha sulle', 'kirves on terav, jutt ka']);
        const tiiu = myyja(13.4, -3.4, -H2, 'Tiiu', { age: 58, woman: true, top: 0x8a3a3a, hair: 0x7a5a3a }, ['hapukapsas on ema retsept', 'verivorst jõuludeks ja argipäevaks', 'proovi enne, pärast räägi', 'mulgikapsad said otsa']);
        const leo = myyja(13.4, 5.8, -H2, 'Leo', { age: 66, top: 0x3a4a5a, hair: 0x9a9a9a, glasses: 1 }, ['juust on vana, mina ka', 'piim tuli Ülenurmelt jala', 'hind on sildil, silt on kadunud']);
        const ost = (id, x, z, label, hind, kes, utle, pts, tegi) => K.tegu({ id, x, z, r: 1.3, label, fn() { const g = G(), n = o[id] = (o[id] || 0) + 1; if (hind && !g.maksa?.(hind)) { o[id]--; return g.say(kes, 'raha enne, siis vorst', 2.2); } if (!hind && n > 3) return g.say(kes, 'see pole proovimine, see on lõuna', 2.6); g.fx?.('gulp'); g.say(g.P, K.pick(utle), 2.4); if (n <= 2) g.add(pts, tegi); } });
        ost('maitse', -10.2, .4, 'Maitse vorsti', 0, jaan, ['küüslauk lööb pähe', 'veel üks, teadus nõuab'], 20, 'maitsesid vorsti tasuta');
        ost('sink', -10.2, 2.4, 'Osta suitsusinki (6 €)', 6, jaan, ['SINK', 'see ei jõua koju'], 90, 'sõid kilo sinki');
        ost('vorst', 10.2, -2.6, 'Osta verivorst (3 €)', 3, tiiu, ['pohlamoos puudu', 'jõulud tulid tagasi'], 60, 'sõid turul verivorsti');
        ost('kapsas', 10.2, -4.4, 'Proovi hapukapsast (1 €)', 1, tiiu, ['nägu läks krimpsu', 'pea hakkas tööle'], 40, 'sõid tünnist kapsast');
        ost('juust', 10.2, 5.8, 'Osta juustutükk (2 €)', 2, leo, ['haiseb hästi', 'sokk ja koor'], 40, 'sõid vana juustu');
        P.kast(0x2c4a3a, -.5, 0, 3.6, .5, .18, 4.6); P.kast(0x2c4a3a, -.08, .18, 4.45, .08, 1.5, 4.6); P.sein(M, .4, 4.38, -.4, 4.38, 1.3, 2.1, C.kell); K.takista(-.1, 0, 4.4, .1, 2, 4.65);
        K.tegu({ id: 'kaal', x: 0, z: 3.4, r: 1.2, label: 'Astu kaalule', fn() { const g = G(), n = o.kaal = (o.kaal || 0) + 1; g.fx?.('clank'); g.say(g.P, K.pick(['kaal ütles: üks inimene korraga', '94 kilo, sellest 30 vorsti', 'kaal küsis pausi', 'eile olin kergem']), 2.6); if (n == 1) g.add(50, 'kaalusid ennast turul'); } });
        for (const x of [-6, -5]) { sammas(P, 0x7a5430, x, -5.6, .42, 0, .8, 10); P.kast(0xd8d8a0, x - .3, 1.05, -5.9, x + .3, 1.1, -5.3); K.ring(x, -5.6, .5, 0, 1.2); }
        P.kast(0xa87a4a, 4.6, 0, -5.9, 5.6, .85, -5); P.kast(0x9a9ea4, 4.9, .86, -5.6, 5.3, .9, -5.3); P.kast(TU, 5.3, .86, -5.5, 5.6, .92, -5.42); K.takista(4.6, 0, -5.9, 5.6, .9, -5);
        K.tegu({ id: 'pakk', x: 5.1, z: -4.3, r: 1.1, label: 'Löö kirvega pakku', fn() { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['TSAHH', 'kirves jäi kinni', 'lihunik ei kiitnud']), 2); if (!o.pakk) { o.pakk = 1; g.add(40, 'raiusid turupakku'); } } });
        for (const z of [-1, 8.6]) K.asi('rongipink', -4.5, z, H2, {});
        K.inimene({ x: 4.6, z: 9, a: -2.2, nimi: 'onu Kalev', pose: 'seisab', look: { age: 70, top: 0x4a4a3a, hair: 0xc0c0c0 }, jutt: ['käin siin sooja saamas', 'naine saatis sealiha järele. eelmisel nädalal', 'turul on uudised enne lehte'] });
        P.lopp(); K.valgus(0, 7, -2, 0xfff0d8, 9, 18); K.valgus(0, 7, 9, 0xfff0d8, 9, 18);
      } },
      kala: { h: 4.6, valgus: { taevas: 0xe8f4ff, maa: 0x6a7a80 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, X = 9, Z0 = -22, Z1 = -7, H = 4.6;
        K.pind(-X, Z0, X, Z1, 0);
        for (let i = 0; i < 9; i++) for (let j = 0; j < 10; j++) { const x = -X + i * 2, z = Z0 + j * 1.5; P.nel((i + j) % 2 ? 0x5a7a88 : 0xcfd8d8, [x, 0, z + 1.5], [x + 2, 0, z + 1.5], [x + 2, 0, z], [x, 0, z]); }
        for (const [x0, z0, x1, z1] of [[-X, Z0, X, Z0], [X, Z0, X, Z1], [X, Z1, -X, Z1], [-X, Z1, -X, Z0]]) { P.sein(0x7fa0b0, x0, z0, x1, z1, 0, 1.6); P.sein(0xe4e8e4, x0, z0, x1, z1, 1.6, H); }
        for (const [x0, z0, x1, z1] of [[-X - .3, Z0, -X, Z1], [X, Z0, X + .3, Z1], [-X, Z0 - .3, X, Z0], [-X, Z1, X, Z1 + .3]]) K.takista(x0, 0, z0, x1, H, z1);
        P.nel(0xd0d4d0, [-X, H, Z0], [X, H, Z0], [X, H, Z1], [-X, H, Z1]);
        P.sein(M, 1.6, Z1 - .02, -1.6, Z1 - .02, 0, 3, C.uks); P.sein(M, 2, Z1 - .04, -2, Z1 - .04, 3.2, 4.2, C.liha); K.uks(0, Z1 - .15, PI, { to: 'liha', label: 'Mine lihasaali', w: 2.6 });
        P.sein(M, -6.5, Z0 + .03, -2.5, Z0 + .03, 2.8, 3.8, C.kala); for (const x of [3, 6]) P.sein(M, x, Z0 + .03, x + 1.8, Z0 + .03, 1.9, 4.1, C.aken);
        const kala = (x, y, z, c) => { P.kast(c, x - .28, y, z - .07, x + .22, y + .09, z + .07); P.kolm(c, [x + .2, y + .05, z], [x + .4, y + .05, z + .12], [x + .4, y + .05, z - .12]); };
        for (const [x, z, a] of [[-6.8, -18, H2], [-6.8, -12, H2], [6.8, -18, -H2]]) { K.asi('kylmlett', x, z, a, { w: 3.6, silt: 'KALA' }); for (let i = 0; i < 9; i++) kala(x + (i % 2 ? .15 : -.15), 1.17, z - 1.5 + i * .37, [0xaab4bc, 0xb8862e, 0x8a9aa0][(i + (z > -15 ? 1 : 0)) % 3]); }
        const vello = K.inimene({ x: -8.2, z: -18, a: H2, nimi: 'kalamees Vello', pose: 'seisab', look: { age: 57, top: 0xd0d8d8, hair: 0x8a8a8a, beard: true }, jutt: ['koha tuli Peipsist täna', 'angerjas on kallis, nuusutada võib', 'võrk rebenes, lugu jäi', 'kala ei valeta, kalamees küll'] });
        const siiri = K.inimene({ x: 8.2, z: -18, a: -H2, nimi: 'Siiri', pose: 'seisab', look: { age: 44, woman: true, top: 0x2a5a7a, hair: 0xd8b060 }, jutt: ['kilu võileib ravib kõik', 'räim on vaese mehe lõhe', 'sibul käib juurde, pisarad ka'] });
        const ost = (id, x, z, label, hind, kes, utle, pts, tegi) => K.tegu({ id, x, z, r: 1.3, label, fn() { const g = G(), n = o[id] = (o[id] || 0) + 1; if (hind && !g.maksa?.(hind)) { o[id]--; return g.say(kes, 'võlgu ei anna, kala mäletab', 2.4); } g.fx?.('gulp'); g.say(g.P, K.pick(utle), 2.4); if (n <= 2) g.add(pts, tegi); } });
        ost('koha', -5.4, -18, 'Osta suitsukala (5 €)', 5, vello, ['luud on kingitus', 'näpud lõhnavad nädala'], 80, 'sõid suitsukala ära');
        ost('kilu', 5.4, -18, 'Söö kiluvõileib (2 €)', 2, siiri, ['sibul nutab minu eest', 'nüüd võib juua küll'], 50, 'sõid kiluvõileiva');
        P.kast(0x54606a, -1.6, 0, -16.6, 1.6, .7, -15.2); K.box(-1.55, .72, -16.55, 1.55, 1.5, -15.25, K.mat(0x6ab0d0, { transparent: true, opacity: .35 }), false); K.takista(-1.6, 0, -16.6, 1.6, 1.5, -15.2);
        const karp = new T.Group(); for (const [w, h, d, x] of [[.55, .22, .16, 0], [.16, .3, .04, -.33]]) { const b = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(0xc8862a)); b.position.x = x; karp.add(b); } K.g.add(karp); K.lahti(karp);
        let huppab = 0; K.tick((dt, t) => { huppab = Math.max(0, huppab - dt); karp.position.set(Math.sin(t * .7) * 1.1, 1.05 + (huppab ? Math.sin((1 - huppab) * PI) * .9 : 0), -15.9); karp.rotation.y = Math.cos(t * .7) > 0 ? 0 : PI; });
        K.tegu({ id: 'karp', x: 0, z: -14.2, r: 1.3, label: 'Silita karpkala', fn() { const g = G(), n = o.karp = (o.karp || 0) + 1; huppab = 1; g.fx?.('splash'); g.say(g.P, K.pick(['ta lõi mind sabaga', 'sõber, ma ei söö sind', 'vaatas nagu võlausaldaja']), 2.4); if (n == 1) g.add(70, 'silitasid karpkala'); } });
        for (const x of [6, 7]) { sammas(P, 0x7a5430, x, -9, .42, 0, .8, 10); K.ring(x, -9, .5, 0, 1); }
        K.tegu({ id: 'soolvesi', x: 6.4, z: -10.3, r: 1.1, label: 'Joo kurgivett', fn() { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 15); g.say(g.P, K.pick(['PEA ON SELGE', 'see on parem kui arst']), 2.2); if (!o.vesi) { o.vesi = 1; g.add(60, 'ravisid pohmelli tünnist'); } } });
        K.asi('rongipink', -3, -8.2, PI, {});
        P.lopp(); K.valgus(0, 3.8, -14.5, 0xeaf4ff, 8, 16);
      } }
    }, tapp: []
  });
}
