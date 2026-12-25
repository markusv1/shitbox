// Kohila raudteejaam: the wooden station of 1900 with a canopy to the platform, name boards and a train that comes when waited for. Frame: the middle of the house, +z to the rails.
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
      viil(m, g, x0, z0, x1, z1, e, r, telg = 'z', o = .4) { const y = e - .1, ox = telg == 'z' ? o : .15, oz = telg == 'z' ? .15 : o; nel(m, [x0 - ox, y, z0 - oz], [x1 + ox, y, z0 - oz], [x1 + ox, y, z1 + oz], [x0 - ox, y, z1 + oz]);
        if (telg == 'z') { const c = (x0 + x1) / 2; nel(m, [x1 + o, y, z1 + .15], [x1 + o, y, z0 - .15], [c, r, z0 - .15], [c, r, z1 + .15]); nel(m, [x0 - o, y, z0 - .15], [x0 - o, y, z1 + .15], [c, r, z1 + .15], [c, r, z0 - .15]); kolm(g, [x0, e, z1], [x1, e, z1], [c, r, z1]); kolm(g, [x1, e, z0], [x0, e, z0], [c, r, z0]); }
        else { const c = (z0 + z1) / 2; nel(m, [x0 - .15, y, z1 + o], [x1 + .15, y, z1 + o], [x1 + .15, r, c], [x0 - .15, r, c]); nel(m, [x1 + .15, y, z0 - o], [x0 - .15, y, z0 - o], [x0 - .15, r, c], [x1 + .15, r, c]); kolm(g, [x1, e, z1], [x1, e, z0], [x1, r, c]); kolm(g, [x0, e, z0], [x0, e, z1], [x0, r, c]); } },
      // a hip roof
      kelp(m, x0, z0, x1, z1, e, r, o = .5) { const w = x1 - x0, d = z1 - z0, c = (x0 + x1) / 2, k = (z0 + z1) / 2, l = Math.abs(w - d) / 2, a = w >= d ? [c - l, r, k] : [c, r, k - l], b = w >= d ? [c + l, r, k] : [c, r, k + l], A = [x0 - o, e, z1 + o], B_ = [x1 + o, e, z1 + o], C = [x1 + o, e, z0 - o], D = [x0 - o, e, z0 - o]; nel(m, D, C, B_, A);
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
  const SEIN = 0xc9a256, KATUS = 0x7a3a2e, RAAM = 0xf0ead8, PUU = 0x5a4030;
  Koht({
    id: 'kohila_jaam', nimi: 'Kohila raudteejaam', x: 540.6, z: 28677.8, a: 2.06, r: 45, kaugus: 400, etak: [32081], takso: [525, 28668, 1.1],
    valis(K) {
      const P = Pliiats(K), maa = maaks(K), G = () => K.G;
      // the wooden house: the long hall and the gabled middle towards the street
      P.plokk(SEIN, -13.5, -5, 13.5, 5.1, -2, 4); P.kelp(KATUS, -13.5, -5, 13.5, 5.1, 4, 6.2, .9); P.plokk(SEIN, -2.4, -7.5, 8.6, -5, -2, 4.6); P.viil(KATUS, SEIN, -2.4, -7.5, 8.6, -3, 4.6, 6.8, 'z', .5);
      K.takista(-13.5, -3, -5, 13.5, 6, 5.1); K.takista(-2.4, -3, -7.5, 8.6, 6, -5);
      for (const x of [-13.5, -9, -4.5, 0, 4.5, 9, 13.5]) P.kast(RAAM, x - .1, -.5, 5.1, x + .1, 4, 5.18);
      P.kast(RAAM, -13.6, 1.05, -5.1, 13.6, 1.2, 5.2); P.kast(PUU, -13.6, -.8, -5.06, 13.6, .25, 5.16); P.kast(PUU, -2.46, -.8, -7.56, 8.66, .25, -5);
      for (const x of [-11.2, -6.8, 6.8, 11.2]) P.aken(x, 1.5, 5.1, 0, 1.3, 1.9, RAAM);
      for (const x of [-11, -7.5, -4.5, 11]) P.aken(x, 1.5, -5, PI, 1.2, 1.8, RAAM);
      for (const x of [-.6, 6.8]) P.aken(x, 1.5, -7.5, PI, 1.2, 1.9, RAAM); P.kaar(RAAM, 3.1, 4.7, -7.5, PI, 1.2, 1.2, .05); P.kaar(KL, 3.1, 4.85, -7.5, PI, .9, .9, .09);
      for (const [x, a] of [[-13.5, -H2], [13.5, H2]]) for (const z of [-2.2, 2.3]) P.aken(x, 1.5, z, a, 1.2, 1.8, RAAM);
      // platform doors and the street door, both locked
      const uks = (x, z, a, id, sonad) => { const y = Math.min(.2, maa(x + Math.sin(a), z + Math.cos(a))); P.lapp(RAAM, x, y, z, a, 1.7, 2.9, .03); P.lapp(PUU, x, y, z, a, 1.35, 2.7, .06); P.lapp(KU, x + .3 * Math.cos(a), y + 1.2, z - .3 * Math.sin(a), a, .09, .09, .09); vaata(K, id, x + Math.sin(a) * .8, z + Math.cos(a) * .8, 'Katsu ust', sonad, 0, '', maa(x + Math.sin(a) * .8, z + Math.cos(a) * .8), 1.3); };
      uks(0, 5.1, 0, 'uks1', ['lukus. ootame õues', 'silt ütleb: kohe tulen', 'kohe oli eile']); uks(3.1, -7.5, PI, 'uks2', ['lukus', 'piletit saab rongist', 'keegi köhatab seest']);
      // the canopy over the platform side
      P.nel(KATUS, [-9, 2.9, 7.6], [9, 2.9, 7.6], [9, 3.6, 5.1], [-9, 3.6, 5.1]); P.nel(PUU, [-9, 3.55, 5.1], [9, 3.55, 5.1], [9, 2.85, 7.6], [-9, 2.85, 7.6]); for (const x of [-8.6, -3, 3, 8.6]) { const y = maa(x, 7.4); P.kast(PUU, x - .09, y - .2, 7.3, x + .09, 2.9, 7.48); K.takista(x - .1, y - 1, 7.3, x + .1, 3, 7.48); }
      // name boards, the clock, the timetable
      silt(K, P, 0, ['KOHILA', 'TALLINN – VILJANDI'], 0, 4.02, 7.6, 0, 3.4, .5); silt(K, P, 0, ['KOHILA', 'TALLINN – VILJANDI'], 3.1, 3.6, -7.5, PI, 3, .45); silt(K, P, 1, ['KOHILA', 'TALLINN – VILJANDI'], -3.6, 2.7, 5.1, 0, 2.6, .36);
      P.kaar(PUU, -1.9, 2.3, 5.1, 0, .8, .8, .08); P.kaar(VA, -1.9, 2.36, 5.1, 0, .68, .68, .11); P.lapp(TU, -1.9, 2.7, 5.1, 0, .05, .26, .13); P.lapp(TU, -1.8, 2.69, 5.1, 0, .2, .05, .135);
      vaata(K, 'kell', -1.9, 6.2, 'Vaata kella', ['kell käib. rong ka vahel', 'viis minutit ees, meelega', 'aega on'], 0, '', maa(-1.9, 6.2), 1.2);
      for (const x of [-6, 5.5]) { const y = maa(x, 6); K.asi('pink', x, 5.9, 0, { y }); K.iste(x, 5.9, 0, { h: .45, y }); }
      const y0 = maa(8.6, 6.8); K.inimene({ x: 8.6, z: 6.6, y: y0, a: .2, nimi: 'onu Arvo', pose: 'seisab', jutt: ['rong tuleb siis, kui tuleb', 'mina ootan juba kolmandat', 'Tallinnas pole midagi uut', 'ära üle rööbaste jookse'], look: { top: 0x4a5a3a, hair: 0x9a9a9a, age: 68 } });
      // the platform edge and the train that comes when waited for
      for (let x = -20; x < 20; x += 4) { const y = maa(x + 2, 10.4); P.kast(KI, x, y - .3, 10.2, x + 3.96, y + .12, 10.6); P.kast(0xe8c83a, x, y + .12, 10.25, x + 3.96, y + .14, 10.4); }
      K.pind(24, 0, 24.1, .1, maa);
      P.lopp();
      const rong = new T.Group(); K.g.add(rong); { const osa = (c, x0, y0, z0, x1, y1, z1) => { const m = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), K.mat(c)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); rong.add(m); };
        for (const s of [-9.2, 9.2]) { osa(0xe8e4da, s - 9, 1.1, -1.4, s + 9, 3.9, 1.4); osa(0xd8622a, s - 9.02, 1.1, -1.42, s + 9.02, 1.9, 1.42); osa(0x22303c, s - 8.4, 2.3, -1.43, s + 8.4, 3.2, 1.43); osa(0x4a4a50, s - 8, .45, -1.1, s + 8, 1.1, 1.1); for (const d of [-4.5, 4.5]) osa(0xd8622a, s + d - .7, 1.15, -1.45, s + d + .7, 3.3, 1.45); } }
      const y = maa(0, 12.8); rong.position.set(-160, y, 12.8); rong.visible = false; K.lahti(rong);
      let t = -1; K.tick(dt => { if (t < 0) return; t += dt; const e = q => q * q; rong.position.x = t < 8 ? -e(1 - t / 8) * 120 : t < 20 ? 0 : e((t - 20) / 8) * 140; rong.visible = true; if (t > 28) { t = -1; rong.visible = false; } });
      K.tegu({ id: 'rong', x: 1.5, z: 8.8, y: maa(1.5, 8.8), r: 1.7, label: () => t >= 8 && t < 20 ? 'Mine rongile' : 'Oota rongi', fn: () => { const g = G(), n = K.o.rong = (K.o.rong || 0) + 1;
        if (t < 0) { t = 0; g.say(g.P, 'no tule juba', 2); hiljem(K, 3, () => heli(K, 'sammud')); hiljem(K, 8, () => { g.say(g.P, 'RONG!', 2); if (!K.o.tuli) { K.o.tuli = 1; g.add(60, 'ootasid rongi ära'); } }); }
        else if (t < 8) g.say(g.P, 'kohe on kohal', 2);
        else if (t < 20) { g.say(g.P, K.pick(['opel jääks maha. ei lähe', 'pilet maksab rohkem kui bensiin', 'järgmisega. kindlasti']), 2.6); if (!K.o.ei) { K.o.ei = 1; g.add(40, 'jäid Opelile truuks'); } }
        else g.say(g.P, 'läks ära', 2); } });
    }, tapp: []
  });
}
