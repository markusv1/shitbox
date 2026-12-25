// Haapsalu kuursaal (1898): the white and green wooden hall by the sea with its carved lace, gables and two little towers; inside a dance floor, a band and a cake counter. Frame: +x along the house, +z inland, -z the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = -68617, OZ = 53316, A = -.395;
  const VALGE = 0xf3f0e4, ROHE = 0x8fbc9a, TROHE = 0x3f6e52, KATUS = 0x5c7f68, TUME = 0x2f3236, PUU = 0x8a5e38;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 176), uks: cell(96, 0, 128, 192), silt: cell(0, 200, 384, 56), menyy: cell(0, 264, 256, 128) };
  let MA, MP;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#f3f0e4', 0, 0, 512, 512);
      F('#3f6e52', 0, 0, 96, 176); F('#f3f0e4', 6, 6, 84, 164); F('#42596a', 12, 40, 72, 124); g.fillStyle = '#42596a'; g.beginPath(); g.arc(48, 42, 32, PI, 0); g.fill(); F('#f3f0e4', 46, 10, 4, 154); for (const y of [44, 84, 124]) F('#f3f0e4', 12, y, 72, 4); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(14, 160); g.lineTo(40, 48); g.lineTo(44, 48); g.lineTo(28, 160); g.fill();
      F('#3f6e52', 96, 0, 128, 192); for (const x of [104, 164]) { F('#f3f0e4', x, 40, 52, 146); F('#42596a', x + 8, 50, 36, 80); F('#3f6e52', x + 24, 50, 4, 80); F('#8fbc9a', x + 8, 140, 36, 38); } F('#c9a03a', 150, 118, 6, 6); F('#c9a03a', 164, 118, 6, 6); t(160, 22, 110, 'SAAL', 24, '#f3f0e4');
      F('#3f6e52', 0, 200, 384, 56); t(192, 229, 360, 'HAAPSALU KUURSAAL', 34, '#f7f2dc');
      F('#2c3a30', 0, 264, 256, 128); ['kringel ... 3 €', 'vahukook ... 4 €', 'kohv ... 2 €', 'tants ... tasuta'].forEach((q, i) => t(128, 284 + i * 28, 240, q, 20, '#f4ecd0'));
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .1;
    // carved lace: one repeat is one scallop with a drop and a hole in it
    MP = K.tex(128, 128, g => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#f7f4ea'; g.fillRect(0, 0, 128, 30); g.beginPath(); g.arc(64, 30, 60, 0, PI); g.fill(); g.fillRect(58, 80, 12, 30); g.beginPath(); g.arc(64, 114, 12, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; for (const [x, y, r] of [[64, 56, 17], [32, 44, 9], [96, 44, 9], [44, 72, 6], [84, 72, 6], [64, 114, 4], [14, 14, 6], [64, 14, 6], [114, 14, 6]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over'; }, { transparent: true });
    MP.map.wrapS = T.RepeatWrapping; MP.transparent = true; MP.alphaTest = .4; MP.side = T.DoubleSide; MP.emissive = new T.Color(0x333330);
  };
  const pilt = (P, u, x, y, z, a, w, h, m = MA) => { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2, ox = Math.sin(a) * .05, oz = Math.cos(a) * .05; P.nel(m, [x - c + ox, y, z + s + oz], [x + c + ox, y, z - s + oz], [x + c + ox, y + h, z - s + oz], [x - c + ox, y + h, z + s + oz], u); };
  // a band of lace from a to b, hanging down from height y
  const pits = (P, x0, y0, z0, x1, y1, z1, h = .55) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0, z1 - z0) / h)); P.nel(MP, [x0, y0 - h, z0], [x1, y1 - h, z1], [x1, y1, z1], [x0, y0, z0], [[0, 0], [n, 0], [n, 1], [0, 1]]); };
  // gable roof with its front and back gables and lace bargeboards; telg 0: ridge along x
  const katus = (P, x0, z0, x1, z1, y, h, telg, v = .5) => {
    if (!telg) { const c = (z0 + z1) / 2; P.nel(KATUS, [x0 - v, y, z1 + v], [x1 + v, y, z1 + v], [x1 + v, y + h, c], [x0 - v, y + h, c]); P.nel(KATUS, [x1 + v, y, z0 - v], [x0 - v, y, z0 - v], [x0 - v, y + h, c], [x1 + v, y + h, c]); for (const [x, k] of [[x1, 1], [x0, -1]]) { P.kolm(VALGE, [x, y, k > 0 ? z1 : z0], [x, y, k > 0 ? z0 : z1], [x, y + h, c]); const X = x + k * (v + .02); pits(P, X, y, z0 - v, X, y + h, c); pits(P, X, y + h, c, X, y, z1 + v); P.kast(TROHE, X - .06, y + h - .1, c - .06, X + .06, y + h + 1, c + .06); } }
    else { const c = (x0 + x1) / 2; P.nel(KATUS, [x1 + v, y, z1 + v], [x1 + v, y, z0 - v], [c, y + h, z0 - v], [c, y + h, z1 + v]); P.nel(KATUS, [x0 - v, y, z0 - v], [x0 - v, y, z1 + v], [c, y + h, z1 + v], [c, y + h, z0 - v]); for (const [z, k] of [[z1, 1], [z0, -1]]) { P.kolm(VALGE, [k > 0 ? x0 : x1, y, z], [k > 0 ? x1 : x0, y, z], [c, y + h, z]); const Z = z + k * (v + .02); pits(P, x0 - v, y, Z, c, y + h, Z); pits(P, c, y + h, Z, x1 + v, y, Z); P.kast(TROHE, c - .06, y + h - .1, Z - .06, c + .06, y + h + 1, Z + .06); } }
  };
  const sein = (P, x0, z0, x1, z1, h) => { P.nel(VALGE, [x0, -1.2, z0], [x1, -1.2, z1], [x1, h, z1], [x0, h, z0]); const L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, nx = -uz * .06, nz = ux * .06, riba = (m, y0, y1) => P.nel(m, [x0 + nx, y0, z0 + nz], [x1 + nx, y0, z1 + nz], [x1 + nx, y1, z1 + nz], [x0 + nx, y1, z0 + nz]); riba(TROHE, -1.2, .35); riba(ROHE, .35, 1.1); riba(ROHE, h - .45, h - .2); };
  const kere = (P, lahe) => {
    // the raised hall in the middle and the two lower wings
    for (const [x0, z0, x1, z1, h] of [[-8, -9.5, 8, 9.5, 6.4], [-16, -8, -8, 8, 4.2], [8, -8, 16, 8, 4.2]]) { sein(P, x0, z1, x1, z1, h); sein(P, x1, z0, x0, z0, h); sein(P, x1, z1, x1, z0, h); sein(P, x0, z0, x0, z1, h); }
    katus(P, -8, -9.5, 8, 9.5, 6.4, 4, 1, .7); katus(P, -16, -8, -8, 8, 4.2, 2.6, 0); katus(P, 8, -8, 16, 8, 4.2, 2.6, 0);
    for (const s of [-1, 1]) { const x = s * 9, z = 8.3; P.kast(VALGE, x - 1.1, 4.2, z - 1.1, x + 1.1, 8, z + 1.1); P.kast(TROHE, x - 1.3, 8, z - 1.3, x + 1.3, 8.25, z + 1.3); P.toru(KATUS, x, 8.25, z, 1.75, 0, 3.4, 4, PI / 4); P.toru(TROHE, x, 11.4, z, .07, .07, 1.2, 5); P.kast(0xc94a3a, x, 12.1, z - .03, x + .8, 12.55, z + .03); if (lahe) pilt(P, C.aken, x, 5.6, z + 1.1, 0, .9, 1.8); }
    if (!lahe) return;
    for (const x of [-14.2, -11.6, -5.6, -2.9, 2.9, 5.6, 11.6, 14.2]) { const w = Math.abs(x) < 8; pilt(P, C.aken, x, 1.2, w ? 9.5 : 8, 0, 1.4, w ? 3.4 : 2.5); pilt(P, C.aken, x, 1.2, w ? -9.5 : -8, PI, 1.4, w ? 3.4 : 2.5); }
    for (const z of [-5, 0, 5]) { pilt(P, C.aken, -16, 1.2, z, -H2, 1.4, 2.5); pilt(P, C.aken, 16, 1.2, z, H2, 1.4, 2.5); }
    for (const x of [-4, 0, 4]) pilt(P, C.aken, x, 6.6, 9.5, 0, 1, 1.7);
    pilt(P, C.uks, 0, 0, 9.5, 0, 2.6, 3.9); pilt(P, C.uks, 0, 0, -9.5, PI, 2.6, 3.9); pilt(P, C.silt, 0, 4.7, 9.55, 0, 7, 1);
    // verandas: floor, slender posts, railing, roof and lace all along
    const veranda = (x0, x1, z0, z1, ees) => { P.kast(PUU, x0, -.5, z0, x1, .06, z1); P.nel(KATUS, ...ees > 0 ? [[x0, 3.2, z1 + .25], [x1, 3.2, z1 + .25], [x1, 3.9, z0], [x0, 3.9, z0]] : [[x1, 3.2, z0 - .25], [x0, 3.2, z0 - .25], [x0, 3.9, z1], [x1, 3.9, z1]]); const z = ees > 0 ? z1 - .1 : z0 + .1, n = Math.round((x1 - x0) / 2.6); for (let i = 0; i <= n; i++) { const x = x0 + .1 + (x1 - x0 - .2) * i / n; P.kast(VALGE, x - .07, 0, z - .07, x + .07, 3.2, z + .07); P.kast(ROHE, x - .13, 2.5, z - .09, x + .13, 2.65, z + .09); if (i == n) continue; const b = x0 + .1 + (x1 - x0 - .2) * (i + 1) / n; pits(P, x, 3.22, z, b, 3.22, z, .6); P.kast(VALGE, x, .9, z - .04, b, 1, z + .04); for (let q = 1; q < 6; q++) { const X = x + (b - x) * q / 6; P.kast(ROHE, X - .035, .06, z - .025, X + .035, .9, z + .025); } } };
    veranda(-16, -2.2, 8, 10.6, 1); veranda(2.2, 16, 8, 10.6, 1); veranda(-15.5, -2.2, -9.3, -8, -1); veranda(2.2, 15.5, -9.3, -8, -1);
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, .8);
  // an own waltz
  const valss = K => K.G?.varu?.helid?.mangi('valss', null, null, .8, { f: (t, o, k) => { const m = n => 440 * 2 ** ((n - 69) / 12), B = [48, 43, 45, 41, 48, 43, 43, 48], V = [76, 74, 72, 71, 76, 79, 74, 72]; B.forEach((b, i) => { const q = t + i * 1.2; k.tone('triangle', m(b), m(b), .35, .3, q, o, .01); for (const d of [.4, .8]) for (const n of [b + 16, b + 19]) k.tone('sine', m(n), m(n), .22, .08, q + d, o, .02); k.tone('sawtooth', m(V[i]), m(V[i]), 1.05, .05, q, o, .12); }); }, dur: 11 });
  Koht({
    id: 'haapsalu_kuursaal', nimi: 'Haapsalu kuursaal', x: OX, z: OZ, a: A, r: 26, kaugus: 420, etak: [738929], takso: [-68658, 53317, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.lopp();
      K.takista(-16, -2, -8, -8, 6, 8); K.takista(8, -2, -8, 16, 6, 8); K.takista(-8, -2, -9.5, 8, 8, 9.5);
      for (const s of [-1, 1]) { const x0 = s < 0 ? -16 : 2.2, x1 = s < 0 ? -2.2 : 16; K.pind(x0, 8, x1, 10.6, .06); K.takista(x0, -1, 10.45, x1, 1, 10.6); const a = s < 0 ? -15.5 : 2.2, b = s < 0 ? -2.2 : 15.5; K.pind(a, -9.3, b, -8, .06); K.takista(a, -1, -9.3, b, 1, -9.15); }
      for (const s of [-1, 1]) { K.iste(s * 12, 8.75, 0, { h: .45, y: .06 }); for (const x of [12]) { P.kast(TUME, s * x - .04, .06, 8.2, s * x + .04, .5, 8.3); P.kast(VALGE, s * x - .5, .45, 8.1, s * x + .5, .52, 8.9); P.kast(VALGE, s * x - .5, .6, 8.06, s * x + .5, 1.05, 8.12); } } P.lopp();
      K.uks(0, 9.6, 0, { to: 'saal', label: 'Mine kuursaali', w: 2.4 });
      K.uks(0, -9.6, PI, { to: 'saal', label: 'Mine kuursaali', w: 2.4 });
      const poiss = K.inimene({ x: 4.5, z: 12.4, a: -.3, nimi: 'uksehoidja Ruudi', jutt: ['täna on tantsuõhtu', 'pitsid on puust, ära näpi', 'meri on teisel pool, kui ei tea', 'kook saab enne otsa kui muusika', 'valge ja roheline. alati olnud'], look: { top: 0x23402f, hair: 0x4a3626, age: 33 } });
      let n = 0; K.tegu({ id: 'pits', x: -5, z: 11.6, r: 2.2, label: 'Imetle puupitsi', fn: () => { const g = K.G; g.say(g.P, ['keegi saagis seda käsitsi', 'mu vanaema linik on puust', 'loen auke. üks, kaks, ei'][n++ % 3], 2.6); if (!K.o.pits) { K.o.pits = 1; g.add(40, 'imetlesid puupitsi'); hiljem(K, 2.4, () => g.say(poiss, 'tuhat auku, ma lugesin', 2.4)); } } });
      K.tick(() => { MA.emissiveIntensity = .08 + (1 - (World.paevas ?? 1)) * .6; });
    },
    kauge(K) { World.ground(OX, OZ); pildid(K); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      saal: { h: 6.4, valgus: { taevas: 0xfff4e0, maa: 0x8a7258 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .5; const P = Pliiats(K), o = K.o, G = () => K.G, x0 = -15.6, x1 = 15.6, z0 = -7.7, z1 = 7.7, H = 5, KR = 0xf4ecd6;
        K.pind(x0, -7.7, x1, 7.7, 0); K.pind(-2, -9.3, 2, 9.3, 0);
        for (const [a, b, c, d] of [[x0 - .4, z0 - .4, -1.6, z0], [1.6, z0 - .4, x1 + .4, z0], [x0 - .4, z1, -1.6, z1 + .4], [1.6, z1, x1 + .4, z1 + .4], [x0 - .4, z0, x0, z1], [x1, z0, x1 + .4, z1], [-2, z0 - 1.8, -1.6, z0], [1.6, z0 - 1.8, 2, z0], [-2, z1, -1.6, z1 + 1.8], [1.6, z1, 2, z1 + 1.8], [-2, z0 - 2, 2, z0 - 1.6], [-2, z1 + 1.6, 2, z1 + 2]]) K.takista(a, 0, b, c, H, d);
        for (let i = 0; i < 26; i++) P.nel(i % 2 ? 0xb88a58 : 0xae8050, [x0 + i * 1.2, 0, z1], [x0 + (i + 1) * 1.2, 0, z1], [x0 + (i + 1) * 1.2, 0, z0], [x0 + i * 1.2, 0, z0]);
        for (const s of [-1, 1]) { P.nel(0xae8050, [-1.6, 0, s > 0 ? 9.3 : -7.7], [1.6, 0, s > 0 ? 9.3 : -7.7], [1.6, 0, s > 0 ? 7.7 : -9.3], [-1.6, 0, s > 0 ? 7.7 : -9.3]); pilt(P, C.uks, 0, 0, s * 9.28, s > 0 ? PI : 0, 2.6, 3.6); for (const k of [-1, 1]) { const x = k * 1.6; P.nel(KR, ...(k < 0) == (s > 0) ? [[x, 0, s * 9.3], [x, 0, s * 7.7], [x, H, s * 7.7], [x, H, s * 9.3]] : [[x, 0, s * 7.7], [x, 0, s * 9.3], [x, H, s * 9.3], [x, H, s * 7.7]]); } P.nel(KR, ...s > 0 ? [[1.6, 3.8, z1], [-1.6, 3.8, z1], [-1.6, H, z1], [1.6, H, z1]] : [[-1.6, 3.8, z0], [1.6, 3.8, z0], [1.6, H, z0], [-1.6, H, z0]]); }
        K.uks(0, 9.2, PI, { to: null, label: 'Mine tänavale', w: 2.4 }); K.uks(0, -9.2, 0, { to: null, label: 'Mine mere äärde', w: 2.4 });
        const s = (a, b, c, d) => { P.nel(KR, [a, 0, b], [c, 0, d], [c, H, d], [a, H, b]); };
        s(x0, z0, -1.6, z0); s(1.6, z0, x1, z0); s(x1, z1, 1.6, z1); s(-1.6, z1, x0, z1); s(x0, z1, x0, z0); s(x1, z0, x1, z1);
        for (const x of [-12, -7, 7, 12]) { pilt(P, C.aken, x, 1, z0, 0, 1.6, 3.2); pilt(P, C.aken, x, 1, z1, PI, 1.6, 3.2); }
        for (const z of [-4.5, 0, 4.5]) pilt(P, C.aken, x1, 1, z, -H2, 1.6, 3.2);
        pits(P, x0, H, z0 + .03, x1, H, z0 + .03, .7); pits(P, x1, H, z1 - .03, x0, H, z1 - .03, .7);
        P.nel(VALGE, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]); for (let x = -12; x <= 12; x += 6) P.kast(ROHE, x - .15, H - .3, z0, x + .15, H, z1);
        for (const x of [-6, 6]) for (const z of [-5, 5]) { P.toru(VALGE, x, 0, z, .14, .12, H, 8); P.toru(ROHE, x, H - .7, z, .14, .42, .4, 8); K.ring(x, z, .2, 0, H); }
        for (const x of [-3, 3]) { P.toru(TUME, x, 4.2, 0, .02, .02, .8, 4); P.toru(0xc9a03a, x, 4, 0, .8, .8, .1, 10); for (let i = 0; i < 8; i++) P.toru(0xfff2c8, x + Math.sin(i * PI / 4) * .75, 4.1, Math.cos(i * PI / 4) * .75, .06, .02, .28, 5); }
        // the band's stage at the west end
        P.kast(TROHE, x0, 0, -4, -12.4, .45, 4); P.kast(0x9a2a30, x0, 3.6, -4.4, x0 + .3, 4.3, 4.4); for (const k of [-1, 1]) P.kast(0x9a2a30, x0, .45, k * 4.4 - .4, x0 + .3, 3.6, k * 4.4 + .4); K.takista(x0, 0, -4, -12.4, 2, 4);
        // cake counter and little tables at the east end
        P.kast(VALGE, 12.6, 0, -6.6, 13.5, 1.05, -2); P.kast(PUU, 12.5, 1.05, -6.7, 13.6, 1.12, -1.9); K.takista(12.5, 0, -6.7, 13.6, 1.2, -1.9);
        const kook = (x, z, c) => { P.toru(0xf8f6ee, x, 1.12, z, .26, .26, .03, 10); P.toru(0xc98a4a, x, 1.15, z, .2, .2, .14, 10); P.toru(c, x, 1.29, z, .21, .17, .08, 10); P.toru(0xc9302c, x, 1.37, z, .04, 0, .07, 5); };
        kook(13, -5.8, 0xf4b8c4); kook(13, -4.3, 0xfaf4e4); kook(13, -2.8, 0x6a3a24);
        pilt(P, C.menyy, x1, 2, -4.3, -H2, 3, 1.5);
        for (const [x, z] of [[9.5, 3], [13, 5], [9.5, -4.5]]) { P.toru(TUME, x, 0, z, .05, .05, .72, 6); P.toru(VALGE, x, .72, z, .62, .62, .05, 12); P.toru(0xf4b8c4, x, .77, z, .12, .1, .08, 8); K.ring(x, z, .62, 0, .8); for (const k of [-1, 1]) { const X = x + k * 1.05; P.kast(PUU, X - .24, .4, z - .24, X + .24, .46, z + .24); P.kast(PUU, X + k * .2 - .04, .46, z - .24, X + k * .2 + .04, 1, z + .24); P.kast(TUME, X - .04, 0, z - .04, X + .04, .4, z + .04); K.iste(X, z, -k * H2, { h: .46 }); } }
        P.lopp(); K.valgus(-6, 4, 0, 0xffe4bc, 10, 18); K.valgus(6, 4, 0, 0xffe4bc, 10, 18); K.valgus(12, 3.5, -3, 0xffd8d0, 5, 9);
        const mk = (q) => K.inimene(q), jukk = mk({ x: -13.6, z: -1.4, y: .45, a: H2, pose: 'tootab', nimi: 'viiuldaja Juuli', jutt: ['valss on mu leib', 'soovilugusid ei mängi. vist', 'tantsi, mitte ära vahi'], look: { top: 0x1c1c22, hair: 0xc9a03a, age: 29, female: 1 } });
        mk({ x: -13.6, z: 1.6, y: .45, a: H2, pose: 'tootab', nimi: 'akordionist Arvo', jutt: ['lõõts lekib natuke', 'kolm neljandikku, loe kaasa'], look: { top: 0x1c1c22, hair: 0x8a8a8a, age: 61 } });
        const perenaine = mk({ x: 14.4, z: -4.3, a: -H2, nimi: 'koogitädi Tiiu', jutt: ['vahukook on tänane', 'kringel tuli just ahjust', 'ilma koogita tantsida ei lubata', 'lauda jalgu ei panda'], look: { top: 0xf2f0ea, hair: 0x9a6a3a, age: 52, female: 1 } });
        const paarid = [[-4, -3, 0x8a2430, 1], [-3, -3, 0x2a3450, 0], [3, 3.4, 0x2e5a44, 1], [4, 3.4, 0x3a3a40, 0]].map(([x, z, c, f]) => ({ x, z, i: mk({ x, z, a: f ? H2 : -H2, pose: 'tantsib', look: { top: c, hair: f ? 0x7a4a2a : 0x3a2a1c, age: 30 + (x & 7) * 3, female: f } }) }));
        K.tick((dt, t) => { for (const p of paarid) { const cx = Math.round(p.x / 3.5) * 3.5, u = t * .5, dx = p.x - cx; p.i.g.position.x = cx + Math.cos(u) * dx + Math.sin(u * .4); p.i.g.position.z = p.z - Math.sin(u) * dx; p.i.g.rotation.y = u + (dx < 0 ? H2 : -H2); } });
        // dancing: a slow waltz round one spot until he has had enough
        let tants = null; const lopeta = () => { const g = G(); if (tants && g.P.sc === tants) { g.P.sc = null; g.P.p.set(tants.out[0], tants.out[1], tants.out[2]); } tants = null; };
        K.tegu({ id: 'tants', x: 0, z: 0, r: 4, label: 'Tantsi valssi', fn: () => {
          const g = G(), c = g.koht(K, 0, 0, 0); if (g.P.sc) return; valss(K); let t0 = null;
          const q = tants = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI, .35, 4.5], out: [c.x, c.y + .05, c.z, c.face], pose: (m, t) => { t0 ??= t; const u = (t - t0) * 1.6; q.face = c.face + u * .8; m.armL?.rotation.set(-1.1, 0, .9 + Math.sin(u * 2) * .15); m.armR?.rotation.set(-1.2, 0, -.4); m.legL?.rotation.set(Math.max(0, Math.sin(u * 3)) * -.45, 0, .06); m.legR?.rotation.set(Math.max(0, -Math.sin(u * 3)) * -.45, 0, -.06); } };
          g.say(g.P, K.pick(['üks kaks kolm. üks kaks', 'jalad teavad ise', 'keegi ärgu filmigu']), 2.6); if (!o.tants) { o.tants = 1; g.add(120, 'tantsisid kuursaalis valssi'); } hiljem(K, 6, () => g.say(jukk, 'vaata, mees liigub', 2.4)); hiljem(K, 11, () => { if (tants === q) { lopeta(); g.varu.elu?.lahe(20); g.say(g.P, 'pea käib ringi', 2.4); } }); } });
        K.tegu({ id: 'aitab', x: 0, z: 0, r: 5, sc: 1, on: () => !!tants && K.G.P.sc === tants, label: 'Lõpeta tants', fn: lopeta });
        K.tegu({ id: 'kook', x: 11.6, z: -4.3, r: 1.7, label: 'Osta tükk kooki', fn: () => { const g = G(); if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(4)) return g.say(g.P, 'raha on otsas', 2); g.item.kook ||= { n: 'tükk vahukooki', sook: 1, make: () => { const m = new T.Group(); World.mesh(new T.BoxGeometry(.15, .08, .13), K.mat(0xc98a4a), 0, .03, 0, m); World.mesh(new T.BoxGeometry(.155, .05, .135), K.mat(0xf8f6ee), 0, .095, 0, m); return m; } }; g.take('kook'); heli(K, 'klirin'); g.say(perenaine, 'head isu, ära tilguta', 2.4); if (!o.kook) { o.kook = 1; g.add(40, 'ostsid kuursaalist kooki'); } } });
        K.tegu({ id: 'lugu', x: -11.4, z: 0, r: 2, label: 'Telli valss', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(jukk, 'ilma rahata ainult vaikus', 2.4); valss(K); g.say(jukk, 'see on sinu auks', 2.4); } });
        P.lopp();
      } }
    }, tapp: []
  });
}
