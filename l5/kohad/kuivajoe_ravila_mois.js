// Ravila mõis: the long yellow neo-baroque house (a care home now, quiet), the granite stairs down to the park, a sundial and benches. Frame: +z south to the park.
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
  const SEIN = 0xe6cf8e, VALGE = 0xf2eee0, KATUS = 0x8a3f2e, KIVI = 0x9a968c;
  Koht({
    id: 'kuivajoe_ravila_mois', nimi: 'Ravila mõis', x: 27867.9, z: 26713.9, a: .123, r: 60, kaugus: 500, etak: [624545], takso: [27871, 26634, -1.46],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), y = maa(6, 17), kork = y + 1.2;
      // two tall floors over a stone plinth, hip roofs, white cornices
      for (const [x0, z0, x1, z1, h, r] of [[-28.6, -2, -15, 7.8, 8.5, 11], [-15, -9.8, 27.6, 10, 9.5, 14]]) { P.plokk(SEIN, x0, z0, x1, z1, -3, h); P.kelp(KATUS, x0, z0, x1, z1, h, r); P.kast(VALGE, x0 - .2, h - .4, z0 - .2, x1 + .2, h, z1 + .2); P.kast(VALGE, x0 - .1, 4.55, z0 - .1, x1 + .1, 4.8, z1 + .1); P.kast(KIVI, x0 - .12, -3, z0 - .12, x1 + .12, kork, z1 + .12); K.takista(x0, -5, z0, x1, h, z1); }
      // the middle part to the park, with its curved gable
      P.plokk(SEIN, 0, 10, 12, 13.2, -3, 9.5); P.kast(KIVI, -.1, -3, 10, 12.1, kork, 13.3); P.kast(VALGE, -.2, 9.1, 10, 12.2, 9.5, 13.4); P.viil(KATUS, SEIN, 0, 8, 12, 13.2, 9.5, 12, 'z', .3); P.kaar(VALGE, 6, 9.6, 13.2, 0, 4, 2.6, .05); P.kaar(SEIN, 6, 9.75, 13.2, 0, 3.4, 2.2, .09); P.kaar(KL, 6, 10.2, 13.2, 0, 1.1, 1.1, .13);
      K.takista(0, -5, 10, 12, 10, 13.2);
      for (const x of [.4, 3.4, 8.6, 11.6]) { P.kast(VALGE, x - .22, kork, 13.2, x + .22, 9.1, 13.4); }
      const aknad = (x0, x1, n, z, a, h2 = 5.6, h1 = 1.7) => { for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * (x1 - x0) / n; P.aken(x, h1, z, a, 1.25, 2.4, VALGE); P.aken(x, h2, z, a, 1.25, 2.5, VALGE, 1); } };
      aknad(-28, -15, 4, 7.8, 0, 5.2); aknad(-14.6, -.2, 5, 10, 0); aknad(12.2, 27.4, 5, 10, 0); aknad(1.8, 3.4, 1, 13.2, 0); aknad(8.6, 10.2, 1, 13.2, 0); aknad(-28, -15, 4, -2, PI, 5.2); aknad(-14.6, 2, 5, -9.8, PI); aknad(10, 27.4, 5, -9.8, PI);
      P.aken(6, 5.6, -9.8, PI, 1.5, 2.8, VALGE, 1);
      for (const [x, a] of [[27.6, H2], [-28.6, -H2]]) for (const z of x > 0 ? [-6, -1, 4, 8] : [1, 5]) { P.aken(x, 1.7, z, a, 1.2, 2.3, VALGE); P.aken(x, 5.4, z, a, 1.2, 2.4, VALGE, 1); }
      for (const [x, z] of [[-22, 3], [-5, 0], [18, 0]]) { P.kast(KATUS, x - .5, 10, z - .5, x + .5, 14.6, z + .5); P.kast(VALGE, x - .6, 14.6, z - .6, x + .6, 14.9, z + .6); }
      // the granite stairs down to the park, up to the glass door
      for (let i = 0; i < 6; i++) { const top = kork - i * .24, z = 13.2 + i * .5, w = 2.4 + i * .45; P.kast(KIVI, 6 - w, maa(6, z) - 1, z, 6 + w, Math.max(top, maa(6, z) + .05), z + .5); }
      K.pind(.9, 13.2, 11.1, 17.6, (x, z) => { const i = Math.min(5, Math.max(0, (z - 13.2) / .5 | 0)); return Math.abs(x - 6) <= 2.4 + i * .45 && z < 16.2 ? Math.max(maa(x, z), kork - i * .24) : maa(x, z); });
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = 6 + s * (2.65 + i * .45), z = 13.45 + i * .5; P.toru(KIVI, x, kork - i * .24, z, .2, .16, .6, 6); }
      P.kaar(VALGE, 6, kork, 13.2, 0, 2.6, 3.2, .05); P.kaar(TU, 6, kork, 13.2, 0, 2, 2.9, .1); P.lapp(VALGE, 6, kork, 13.2, 0, .08, 1.9, .13);
      vaata(K, 'uks', 6, 14, 'Koputa uksele', ['siin on hooldekodu. tasa', 'keegi puhkab', 'hoidja viipab: õues võib'], 0, '', kork, 1.3);
      // the road side: a small porch and the door
      for (const x of [3.4, 8.6]) { const q = maa(x, -11.4); P.toru(VALGE, x, q - .2, -11.3, .26, .22, 4.6 - q, 10); K.ring(x, -11.3, .3, q - 1, 4); }
      P.kast(VALGE, 3, 4.4, -11.7, 9, 4.8, -9.8); P.kolm(SEIN, [9, 4.8, -11.7], [3, 4.8, -11.7], [6, 6.2, -11.7]); P.nel(KATUS, [9.3, 4.8, -9.8], [9.3, 4.8, -11.9], [6, 6.4, -11.9], [6, 6.4, -9.8]); P.nel(KATUS, [2.7, 4.8, -11.9], [2.7, 4.8, -9.8], [6, 6.4, -9.8], [6, 6.4, -11.9]);
      { const q = Math.min(1, maa(6, -10.4)); P.lapp(VALGE, 6, q, -9.8, PI, 2.3, 3.2, .16); P.lapp(TU, 6, q, -9.8, PI, 1.8, 3, .2); }
      vaata(K, 'peauks', 6, -10.6, 'Katsu ust', ['lukus. vaiksemalt', 'siin elatakse', 'lähme pargi poole'], 0, '', maa(6, -10.6), 1.4);
      silt(K, P, 0, ['RAVILA MÕIS'], 6, 4.6, -11.75, PI, 3, .36);
      // the park under the stairs: a round bed, benches, a sundial
      const lill = (x, z, c) => { const q = maa(x, z); P.toru(0x3f6a34, x, q - .05, z, .3, .12, .3, 6); P.toru(c, x, q + .25, z, .13, 0, .16, 5); };
      for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; lill(6 + Math.sin(a) * 3.2, 26 + Math.cos(a) * 3.2, [0xc0392b, 0xf2c94c, 0xe8e2f0][i % 3]); }
      { const q = maa(6, 26); P.toru(KIVI, 6, q - .2, 26, .4, .28, 1.2, 8); P.toru(0x8a6a2a, 6, q + 1, 26, .55, .55, .08, 12); P.kolm(TU, [6, q + 1.08, 25.6], [6, q + 1.08, 26.4], [6, q + 1.5, 25.6]); P.kolm(TU, [6, q + 1.08, 26.4], [6, q + 1.08, 25.6], [6, q + 1.5, 25.6]); K.ring(6, 26, .6, q - .5, q + 1.4); }
      for (const [x, z, a] of [[-1, 26, H2], [13, 26, -H2], [6, 33, PI]]) { const q = maa(x, z); K.asi('pink', x, z, a, { y: q }); K.iste(x, z, a, { h: .45, y: q }); }
      vaata(K, 'kell', 6, 27.4, 'Vaata päikesekella', ['päikest pole, kella pole', 'näitab umbes lõunat', 'aku ei saa tühjaks'], 30, 'lugesid päikesekella', maa(6, 27.4), 1.3);
      vaata(K, 'lilled', 2, 26, 'Nuusuta lilli', ['lõhnab nagu suvi', 'mesilane oli enne', 'Torjale ei räägi'], 20, 'nuusutasid mõisa lilli', maa(2, 26), 1.3);
      vaata(K, 'trepp', 9, 18.2, 'Imetle treppi', ['graniit, vanem kui me kõik', 'siit tuldi parki nagu härrad', 'Alx teeks siin pulmapildi'], 30, 'imetlesid mõisa treppi', maa(9, 18.2), 1.6);
      vaata(K, 'jalutus', 6, 43, 'Jaluta pargis', ['õhk on siin teine', 'tiik on kuskil seal all', 'jalad tänavad, natuke'], 40, 'jalutasid mõisapargis', maa(6, 43), 2.6);
      K.pind(46, 0, 46.1, .1, maa);
      P.lopp();
    }, tapp: []
  });
}
