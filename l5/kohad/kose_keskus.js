// Kose alevik's middle: the eating house with a room, the bus stop, a market table, gossips on the benches, names on the shops. Frame: the eating house, -x to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xeeebe0, TU = 0x4a3020, KU = 0xc9a03a, KL = 0x2a3a46, KI = 0x8a8880;
  // the pen: flat triangles by colour, one mesh each at the end; outward is where the corners run counterclockwise
  const Pliiats = K => {
    const B = new Map(), kolm = (m, a, b, c) => { m = typeof m == 'number' ? K.mat(m) : m; let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = (i + .5) / n * PI * 2, b = (i + 1.5) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      // walls of a rectangle
      plokk(m, x0, z0, x1, z1, y0, y1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); },
      // a saddle roof, ridge along z or x, the gables in the colour g
      viil(m, g, x0, z0, x1, z1, e, r, telg = 'z', o = .4) { const y = e - .1;
        if (telg == 'z') { const c = (x0 + x1) / 2; nel(m, [x1 + o, y, z1 + .15], [x1 + o, y, z0 - .15], [c, r, z0 - .15], [c, r, z1 + .15]); nel(m, [x0 - o, y, z0 - .15], [x0 - o, y, z1 + .15], [c, r, z1 + .15], [c, r, z0 - .15]); kolm(g, [x0, e, z1], [x1, e, z1], [c, r, z1]); kolm(g, [x1, e, z0], [x0, e, z0], [c, r, z0]); }
        else { const c = (z0 + z1) / 2; nel(m, [x0 - .15, y, z1 + o], [x1 + .15, y, z1 + o], [x1 + .15, r, c], [x0 - .15, r, c]); nel(m, [x1 + .15, y, z0 - o], [x0 - .15, y, z0 - o], [x0 - .15, r, c], [x1 + .15, r, c]); kolm(g, [x1, e, z1], [x1, e, z0], [x1, r, c]); kolm(g, [x0, e, z0], [x0, e, z1], [x0, r, c]); } },
      // a hip roof
      kelp(m, x0, z0, x1, z1, e, r, o = .5) { const w = x1 - x0, d = z1 - z0, c = (x0 + x1) / 2, k = (z0 + z1) / 2, l = Math.abs(w - d) / 2, a = w >= d ? [c - l, r, k] : [c, r, k - l], b = w >= d ? [c + l, r, k] : [c, r, k + l], A = [x0 - o, e, z1 + o], B_ = [x1 + o, e, z1 + o], C = [x1 + o, e, z0 - o], D = [x0 - o, e, z0 - o];
        if (w >= d) { nel(m, A, B_, b, a); nel(m, C, D, a, b); kolm(m, B_, C, b); kolm(m, D, A, a); } else { nel(m, B_, C, a, b); nel(m, D, A, b, a); kolm(m, A, B_, b); kolm(m, C, D, a); } },
      // a flat arched shape on a wall that looks at a, d out of it
      kaar(m, x, y, z, a, w, h, d = .05, terav = 0) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; if (terav) l.push([w / 2, h - w * .8], [w * .32, h - w * .32], [0, h], [-w * .32, h - w * .32], [-w / 2, h - w * .8]); else for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
        const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], o = p([0, h * .45]); for (let i = 0; i < l.length; i++) kolm(m, o, p(l[i]), p(l[(i + 1) % l.length])); },
      // a flat rectangle on such a wall
      lapp(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); },
      aken(x, y, z, a, w, h, raam = VA, kaarjas = 0, klaas = KL) { const f = kaarjas ? P.kaar : P.lapp; f(raam, x, y - .12, z, a, w + .28, h + .26, .03); f(klaas, x, y, z, a, w, h, .06); P.lapp(raam, x, y, z, a, .07, h - (kaarjas ? w * .2 : 0), .08); P.lapp(raam, x, y + h * .55, z, a, w, .07, .085); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); const uv = []; for (let i = 0; i < q.length; i += 3) uv.push((q[i] + q[i + 2]) / 4, q[i + 1] / 4); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
    return P;
  };
  const maaks = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  // something to look at or do: the lines in turn, points the first time
  const vaata = (K, id, x, z, label, sonad, p, tegi, y = 0, r = 1.6, fx) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = K.G, n = K.o[id] = (K.o[id] || 0) + 1; if (fx) fx(n); g.say(g.P, sonad[(n - 1) % sonad.length], 2.6); if (n == 1 && p) g.add(p, tegi); } });
  // lettered boards, all in one picture
  let PILT;
  const silt = (K, P, i, list, x, y, z, a, w, h) => { PILT ||= K.tex(512, 64 * list.length, g => list.forEach((t, j) => { g.fillStyle = '#efe7d0'; g.fillRect(0, j * 64, 512, 64); g.strokeStyle = '#3a2418'; g.lineWidth = 6; g.strokeRect(3, j * 64 + 3, 506, 58); g.fillStyle = '#2a1a10'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, j * 64 + 34, 484); }));
    const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) + list.length - 1 - i) / list.length); const m = K.mesh(q, PILT, x + Math.sin(a) * .1, y, z + Math.cos(a) * .1); m.rotation.y = a; };
  // a room or a hall inside: walls, board floor, a vault or a flat ceiling, windows in the long walls
  const saal = (K, P, o) => {
    const { x0, x1, z0, z1, h } = o, c = (x0 + x1) / 2, tk = K.takista, S = K.mat(o.sein, { emissive: new T.Color(o.sein).multiplyScalar(.22) });
    K.pind(x0, z0, x1, z1, 0); tk(x0 - .5, -1, z0 - .5, x0, 9, z1 + .5); tk(x1, -1, z0 - .5, x1 + .5, 9, z1 + .5); tk(x0, -1, z0 - .5, x1, 9, z0); tk(x0, -1, z1, x1, 9, z1 + .5);
    const n = Math.round((x1 - x0) / 1.1); for (let i = 0; i < n; i++) { const a = x0 + i * (x1 - x0) / n, b = x0 + (i + 1) * (x1 - x0) / n; P.nel(o.porand[i % 2], [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    P.nel(S, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); P.nel(S, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]); P.nel(S, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); P.nel(S, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]);
    const V = o.v ? 8 : 1, pv = i => { const q = PI - i / V * PI; return o.v ? [c + Math.cos(q) * (x1 - x0) / 2, h + Math.max(0, Math.sin(q)) * o.v] : [i ? x1 : x0, h]; };
    for (let i = 0; i < V; i++) { const [ax, ay] = pv(i), [bx, by] = pv(i + 1); P.nel(o.lagi ?? S, [ax, ay, z1], [ax, ay, z0], [bx, by, z0], [bx, by, z1]); if (o.v) { P.kolm(S, [c, h, z0], [bx, by, z0], [ax, ay, z0]); P.kolm(S, [c, h, z1], [ax, ay, z1], [bx, by, z1]); }
      for (let z = z0 + 2; z < z1; z += 4.5) P.nel(o.serv, [ax, ay - .15, z - .12], [ax, ay - .15, z + .12], [bx, by - .15, z + .12], [bx, by - .15, z - .12]); }
    for (let z = z0 + 4; z < z1 - 2; z += 4.5) for (const [x, a] of [[x0 + .02, H2], [x1 - .02, -H2]]) P.aken(x, 1.6, z, a, 1.2, Math.min(3.6, h - 2.2), o.serv, 1, o.klaas ?? 0xdce6e8);
    K.valgus(c, h - .6, (z0 + z1) / 2, 0xfff0d4, 12, 30); K.valgus(c, h - 1.5, z0 + 3.5, 0xffe2b0, 8, 14);
  };
  // the leaves of a door inside, and the way out
  const valja = (K, P, x, z, a, w = 1.8, h = 2.9) => { P.kaar(VA, x, 0, z, a, w + .3, h + .15, .02); P.kaar(TU, x, 0, z, a, w, h, .04); P.lapp(KU, x, 1.1, z, a, .05, h - 1.3, .06); K.uks(x + Math.sin(a) * .3, z + Math.cos(a) * .3, a, { to: null, label: 'Mine välja', w: 2 }); };
  const PUU = 0x8a6a44, MUST = 0x2c2c30, KOLLANE = 0xe8b83a;
  const JUTT = ['kirikutorn on nii peen, et vaata ettevaatlikult', 'naabri kukk kireb öösel kolm', 'bussi oli. või ei olnud', 'Ravila pool olevat jälle kobras', 'keegi ostis poest kõik pirukad', 'Opeliga poisid sõidavad ringi', 'vanasti oli supp odavam', 'jõe ääres nähti kurge'];
  const look = (top, hair, age, female = 0) => ({ top, hair, age, female });
  Koht({
    id: 'kose_keskus', nimi: 'Kose keskus', x: 24668, z: 26665.5, a: .613, r: 80, kaugus: 350, etak: [626192], jata: true, takso: [24653, 26681, 2.2],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), G = () => K.G;
      const loc = (X, Z) => { const c = Math.cos(.613), s = Math.sin(.613), dx = X - 24668, dz = Z - 26665.5; return [dx * c - dz * s, dx * s + dz * c]; };
      const y = maa(-11.4, -.5);
      // the eating house: sign, awning and its door
      silt(K, P, 0, ['SÖÖKLA', 'GROSSA POOD', 'KOSJUS', 'KOSE'], -10.4, y + 3.1, -.5, -H2, 3, .45);
      P.nel(0xa83a2a, [-11.4, y + 2.5, -2.3], [-11.4, y + 2.5, 1.3], [-10.4, y + 2.85, 1.3], [-10.4, y + 2.85, -2.3]); P.nel(0x7a2a1e, [-10.4, y + 2.83, -2.3], [-10.4, y + 2.83, 1.3], [-11.4, y + 2.48, 1.3], [-11.4, y + 2.48, -2.3]);
      P.lapp(VA, -10.4, y, -.5, -H2, 1.5, 2.4, .05); P.lapp(TU, -10.4, y, -.5, -H2, 1.2, 2.25, .09);
      K.uks(-10.75, -.5, -H2, { to: 'sookla', label: 'Astu sööklasse', w: 1.8, y });
      // names on the other two houses
      for (const [i, X, Z, a] of [[1, 24738.9, 26726.3, 129], [2, 24704.8, 26693.4, 35]]) { const [x, z] = loc(X, Z), q = a * PI / 180 - .613; silt(K, P, i, ['SÖÖKLA', 'GROSSA POOD', 'KOSJUS', 'KOSE'], x + Math.sin(q) * .15, maa(x, z) + 2.75, z + Math.cos(q) * .15, q, 3, .45); }
      // the bus stop by the road, the market table, the benches of the gossips
      { const x = -15, z = 8, q = maa(x, z); for (const [dx, dz] of [[-.05, -1.6], [-.05, 1.6], [1.1, -1.6], [1.1, 1.6]]) P.kast(MUST, x + dx - .05, q - .2, z + dz - .05, x + dx + .05, q + 2.4, z + dz + .05); P.kast(0x3a5a7a, x + 1.1, q + .3, z - 1.6, x + 1.16, q + 2.1, z + 1.6); P.kast(MUST, x - .35, q + 2.4, z - 1.85, x + 1.4, q + 2.55, z + 1.85); K.takista(x + 1.05, q - 1, z - 1.65, x + 1.2, q + 2.4, z + 1.65);
        K.asi('pink', x + .65, z, -H2, { y: q }); K.iste(x + .65, z, -H2, { h: .45, y: q });
        P.kast(MUST, x - .45, q - .2, z + 2.25, x - .37, q + 2.3, z + 2.33); P.kast(KOLLANE, x - .5, q + 1.9, z + 2.06, x - .32, q + 2.45, z + 2.54); silt(K, P, 3, ['SÖÖKLA', 'GROSSA POOD', 'KOSJUS', 'KOSE'], x - .5, q + 2.18, z + 2.3, -H2, .46, .22);
        vaata(K, 'buss', x - .9, z + 2.3, 'Loe sõiduplaani', ['Tallinn: varsti', 'viimane läks just', 'pühapäeval sõidab vahel', 'keegi on südame peale joonistanud'], 20, 'uurisid sõiduplaani', maa(x - .9, z + 2.3), 1.3); }
      { const x = -15.5, z = -7, q = maa(x, z); P.kast(PUU, x - .5, q + .75, z - 1.4, x + .5, q + .84, z + 1.4); for (const dz of [-1.3, 1.2]) for (const dx of [-.4, .3]) P.kast(TU, x + dx, q - .2, z + dz, x + dx + .1, q + .75, z + dz + .1); K.takista(x - .55, q - 1, z - 1.45, x + .55, q + .9, z + 1.45);
        for (let i = 0; i < 14; i++) P.toru([0xc0392b, 0x4f7a3a, 0xd89a20][i % 3], x - .25 + (i % 2) * .4, q + .84, z - 1.15 + (i >> 1) * .38, .13, .06, .18, 7);
        const m = K.inimene({ x: x + 1.1, z, y: maa(x + 1.1, z), a: -H2, nimi: 'müüja Aino', pose: 'seisab', jutt: ['õun omast aiast', 'moos on tädi tehtud', 'kaks purki, üks hind. peaaegu'], look: look(0x8a3a4a, 0xd8d8d8, 66, 1) });
        K.tegu({ id: 'oun', x: x - 1.2, z, y: maa(x - 1.2, z), r: 1.3, label: 'Osta õun (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(m, 'euro enne', 2); g.fx?.('gulp'); g.say(g.P, 'krõmps. hapu', 2.2); if (!K.o.oun) { K.o.oun = 1; g.add(40, 'sõid Kose õuna'); } } }); }
      { const x = -14.5, z = 2.5; for (const [dz, a] of [[-1, 0], [1.1, PI]]) { const q = maa(x, z + dz); K.asi('pink', x, z + dz, a, { y: q }); }
        const a = K.inimene({ x, z: z - .9, y: maa(x, z - .9), a: 0, nimi: 'memm Linda', pose: 'istub', jutt: JUTT.slice(0, 4), look: look(0x4a5a7a, 0xe0e0e0, 81, 1) }), b = K.inimene({ x, z: z + 1, y: maa(x, z + 1), a: PI, nimi: 'taat Ants', pose: 'istub', jutt: JUTT.slice(4), look: look(0x5a5a3a, 0xa0a0a0, 76) });
        K.tegu({ id: 'juttu', x: x - 1.3, z, y: maa(x - 1.3, z), r: 1.4, label: 'Kuula küla juttu', fn: () => { const g = G(), n = K.o.juttu = (K.o.juttu || 0) + 1; g.say(a, JUTT[(n * 2 - 2) % 8], 2.6); hiljem(K, 2.7, () => g.say(b, JUTT[(n * 2 - 1) % 8], 2.6)); if (n == 2) g.add(60, 'kuulsid küla uudised ära'); } }); }
      K.pind(26, 0, 26.1, .1, maa);
      P.lopp();
    },
    sees: { sookla: { h: 5, tee(K) {
      const P = Pliiats(K), G = () => K.G;
      saal(K, P, { x0: -8.4, x1: 8.6, z0: -7.6, z1: 7.7, h: 3.2, sein: 0xd9e0c8, serv: 0x7a5a3a, porand: [0x9a9284, 0x8a8274], klaas: 0xcfe4ee });
      // the counter with the pots, the cook behind it
      P.kast(PUU, 4.2, 0, -5, 5, 1.05, 2); P.kast(VA, 4.1, 1.05, -5.1, 5.1, 1.12, 2.1); K.takista(4.1, 0, -5.1, 5.1, 1.15, 2.1);
      for (const [z, c] of [[-4, 0x8a2a2a], [-2.4, 0xc8ced2]]) { P.toru(c, 4.6, 1.12, z, .32, .32, .4, 10); P.toru(MUST, 4.6, 1.52, z, .34, .1, .1, 10); }
      for (let i = 0; i < 6; i++) P.toru(0xc8903a, 4.5 + (i % 2) * .25, 1.12, -.6 + (i >> 1) * .3, .14, .06, .1, 7);
      silt(K, P, 0, ['SUPP 3 €   PIRUKAS 1 €'], 8.55, 2.3, -1.5, -H2, 3.6, .45);
      const kokk = K.inimene({ x: 6.2, z: -1.5, a: -H2, nimi: 'kokk Reet', pose: 'seisab', jutt: ['täna on seljanka. eile ka', 'leib on tasuta, ära küsi kaks korda', 'taldrik vii ise ära'], look: look(0xf0f0ea, 0x8a3a1a, 51, 1) });
      const toit = (id, z, label, hind, utle, sooks, p, tegi) => K.tegu({ id, x: 3.4, z, r: 1.1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(kokk, 'raha enne, kulbiga pärast', 2.4); g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!K.o[id]) { K.o[id] = 1; g.add(p, tegi); } } });
      toit('supp', -4, 'Söö suppi (3 €)', 3, 'kuum. ja hea', 1, 60, 'sõid sööklas suppi'); toit('pirukas', -.6, 'Söö pirukat (1 €)', 1, 'sees on liha. kindel', 1, 30, 'sõid söökla piruka'); toit('kali', 1.4, 'Joo kalja (1 €)', 1, 'ahh. nagu lapsepõlv', 1, 30, 'jõid kalja');
      // tables, the regulars, seats
      for (const [x, z] of [[-4.5, -4], [-4.5, 3], [.5, 3.5], [.5, -4]]) { P.kast(0xe8e2d0, x - .65, .72, z - .65, x + .65, .78, z + .65); P.toru(MUST, x, 0, z, .3, .07, .72, 8); P.kast(0x7a2a2a, x - .1, .78, z - .1, x + .1, .9, z + .1); K.ring(x, z, .7, 0, .9); for (const s of [-1, 1]) { K.asi('tool', x + s * 1.05, z, -s * H2, {}); } }
      for (const [x, z, a] of [[-5.55, -4, H2], [-.55, 3.5, H2], [1.55, -4, -H2], [-3.45, 3, -H2]]) K.iste(x, z, a, { h: .46 });
      const a = K.inimene({ x: -5.55, z: 3, a: H2, nimi: 'traktorist Mati', pose: 'istub', jutt: ['traktor on remondis, mina ka', 'kolmas kohv juba', 'põld ootab, las ootab'], look: look(0x3a4a2a, 0x6a4a2a, 55) }), b = K.inimene({ x: -.55, z: -4, a: H2, nimi: 'postiljon Ene', pose: 'istub', jutt: ['kõik teavad kõike. mina enne', 'sulle kirja ei ole', 'koer tundis mind jälle ära'], look: look(0x2a4a7a, 0xc8a878, 44, 1) });
      K.tegu({ id: 'kuula', x: -2.6, z: 0, r: 1.8, label: 'Kuula küla juttu', fn: () => { const g = G(), n = K.o.kuula = (K.o.kuula || 0) + 1; g.say(a, JUTT[(n * 2) % 8], 2.6); hiljem(K, 2.7, () => g.say(b, JUTT[(n * 2 + 3) % 8], 2.6)); if (n == 1) g.add(40, 'said kõlakad kätte'); } });
      valja(K, P, -8.38, -.5, H2, 1.4, 2.4);
      P.lopp();
    } } }, tapp: []
  });
}
