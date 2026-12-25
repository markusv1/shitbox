// Supilinn, Tartu: a small corner by Marja street with the soup-named street signs, washing lines, the village swing and a big soup pot on the fire. Frame: the middle of the green, +z out to Marja street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pen = K => {
    const B = new Map(), kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); };
    const nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    const P = {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(c, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(c, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(c, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(c, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(c, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(c, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(c, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      sein(x0, z0, x1, z1) { const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, at = (u, y, o = 0) => [x0 + dx * u - dz * o, y, z0 + dz * u + dx * o], e = { L, at, plaat: (c, u0, u1, y0, y1, o = 0) => nel(c, at(u0, y0, o), at(u1, y0, o), at(u1, y1, o), at(u0, y1, o)),
        kaar(c, u, y, w, h, o, n = 6) { for (let i = 0; i < n; i++) { const a = i / n * PI, b = (i + 1) / n * PI; kolm(c, at(u, y, o), at(u + Math.cos(a) * w / 2, y + Math.sin(a) * h, o), at(u + Math.cos(b) * w / 2, y + Math.sin(b) * h, o)); } },
        ava(c, u, y, w, h, o, terav) { const k = terav ? w * .75 : w / 2, y1 = y + h - k; e.plaat(c, u - w / 2, u + w / 2, y, y1, o); if (!terav) return e.kaar(c, u, y1, w, k, o); const l = [[w / 2, 0], [w * .38, k * .55], [0, k], [-w * .38, k * .55], [-w / 2, 0]]; for (let i = 0; i < 4; i++) kolm(c, at(u, y1, o), at(u + l[i][0], y1 + l[i][1], o), at(u + l[i + 1][0], y1 + l[i + 1][1], o)); },
        aken(u, y, w, h, raam, klaas, kaar, terav) { const q = kaar || terav; if (q) { e.ava(raam, u, y - .14, w + .28, h + .3, .04, terav); e.ava(klaas, u, y, w, h, .06, terav); } else { e.plaat(raam, u - w / 2 - .12, u + w / 2 + .12, y - .14, y + h + .12, .04); e.plaat(klaas, u - w / 2, u + w / 2, y, y + h, .06); } e.plaat(raam, u - .035, u + .035, y, y + h - (q ? w * .7 : 0), .08); e.plaat(raam, u - w / 2, u + w / 2, y + h * .55, y + h * .55 + .06, .08); } }; return e; },
      porand(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); },
      lagi(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, typeof c == 'number' ? K.mat(c) : c); } B.clear(); }
    }; return P;
  };
  const silt = (K, text, w, h, x, y, z, a = 0, o) => { const m = K.silt(text, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const PUU = 0x7a5436, SINI = 0x1f4f8a, TM = 0x3a3a3e;
  const aed = (P, K, x0, z0, x1, z1, c) => { const e = P.sein(x0, z0, x1, z1), n = Math.round(e.L / .28), b = P.sein(x1, z1, x0, z0); for (const [q, o] of [[e, 0], [b, .06]]) { for (let i = 0; i <= n; i++) { const u = i / n * e.L; q.plaat(c, u - .07, u + .07, -.1, 1 + (i % 2) * .08, o); } q.plaat(PUU, 0, e.L, .3, .4, o + .01); q.plaat(PUU, 0, e.L, .75, .85, o + .01); } K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), e.L / 2, .1, -.5, 1.1, null); };
  const kiik = (K, y) => { const g = new T.Group(), m = K.mat(PUU), q = (w, h, d, x, Y, z) => g.add(new T.Mesh(new T.BoxGeometry(w, h, d), m)) && g.children[g.children.length - 1].position.set(x, Y, z); for (const x of [-.75, .75]) q(.09, 2.3, .09, x, -1.2, 0); q(1.8, .08, .9, 0, -2.36, 0); for (const z of [-.42, .42]) q(1.6, .4, .06, 0, -2.14, z); g.position.set(-6, y, -2); K.g.add(g); K.lahti(g); return g; };
  Koht({
    id: 'tartu_supilinn', nimi: 'Supilinn', x: 116646, z: 112924, a: .968, r: 16, kaugus: 250, takso: [116662.8, 112935.8, 2.53],
    valis(K) {
      const P = Pen(K), o = K.o, G = () => K.G;
      P.porand(0xb9a47c, -1.4, -1, 1.4, 9, .03); P.porand(0xb9a47c, -8, -4, 8, -1, .04);
      P.kast(PUU, 3.01, 0, 5.4, 3.19, 3.6, 5.58); K.ring(3.1, 5.49, .15);
      const NIM = ['HERNE', 'OA', 'KARTULI', 'MELONI', 'MARJA'], tm = K.tex(256, 320, g => NIM.forEach((n, i) => { g.fillStyle = '#1f4f8a'; g.fillRect(0, i * 64, 256, 64); g.fillStyle = '#fff'; g.font = 'bold 44px "Arial Black",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 128, i * 64 + 34, 240); }));
      tm.emissive = new T.Color(0xffffff); tm.emissiveMap = tm.map; tm.emissiveIntensity = .3;
      [[3.3, 0], [2.85, .9], [2.4, -.7], [1.95, .45], [1.5, -.3]].forEach(([y, a], i) => { for (const [b, d] of [[0, .11], [PI, -.11]]) { const q = new T.PlaneGeometry(1.5, .38), u = q.attributes.uv; for (let j = 0; j < 4; j++) u.setY(j, 1 - (i + 1 - u.getY(j)) / 5); K.mesh(q, tm, 3.1 + Math.sin(a + b) * .11 + .5 * Math.cos(a), y, 5.49 + Math.cos(a + b) * .11 - .5 * Math.sin(a)).rotation.y = a + b; } });
      silt(K, 'SUPILINN', 3.2, .7, -4.4, 1.7, 7.02, 0, { bg: '#e8dcb4', fg: '#3a2a1a' }); for (const x of [-5.8, -3]) P.kast(PUU, x - .08, 0, 6.88, x + .08, 2.1, 7); K.takista(-6, 0, 6.85, -2.8, 2, 7.05);
      aed(P, K, -10, 7, -6.2, 7, 0x6a9a5a); aed(P, K, 3, 7, 10, 7, 0xd8b24a); aed(P, K, 10, 7, 10, -8, 0x8fb0c8); aed(P, K, 10, -8, -10, -8, 0xb8604a); aed(P, K, -10, -8, -10, 7, 0x6a9a5a);
      const pesu = [], riie = [0xf2f0e8, 0xc0392b, 0x2f6fb0, 0xf2c94c, 0x7a5a96], lina = new T.InstancedMesh(new T.BoxGeometry(1, 1, .03).translate(0, -.5, 0), new T.MeshLambertMaterial(), 9), abi = new T.Object3D(), vr = new T.Color();
      for (const [z, n] of [[-6, 6], [1.5, 3]]) { const x0 = 3.2, x1 = x0 + n * 1.05 + .6; for (const x of [x0, x1]) { P.kast(TM, x - .05, 0, z - .05, x + .05, 2.1, z + .05); K.ring(x, z, .1); } P.kast(0x9a9a9a, x0, 2.02, z - .01, x1, 2.04, z + .01); for (let i = 0; i < n; i++) { lina.setColorAt(pesu.length, vr.set(riie[(i + n) % 5])); pesu.push([x0 + .8 + i * 1.05, z, i % 3 == 1 ? .45 : .75, i % 3 == 2 ? 1.1 : .75]); } }
      const riputa = t => { pesu.forEach(([x, z, w, h], i) => { abi.position.set(x, 2.02, z); abi.scale.set(w, h, 1); abi.rotation.x = Math.sin(t * 1.3 + i * .7) * .22; abi.updateMatrix(); lina.setMatrixAt(i, abi.matrix); }); lina.instanceMatrix.needsUpdate = true; }; riputa(0); K.g.add(lina); K.lahti(lina);
      for (const x of [-7.6, -4.4]) { P.kast(PUU, x - .1, 0, -2.9, x + .1, 3, -2.7); P.kast(PUU, x - .1, 0, -1.3, x + .1, 3, -1.1); K.takista(x - .12, 0, -2.9, x + .12, 2, -2.7); K.takista(x - .12, 0, -1.3, x + .12, 2, -1.1); } P.kast(PUU, -7.75, 2.9, -2.08, -4.25, 3.05, -1.92);
      const k = kiik(K, 2.95); let hoog = 0;
      P.toru(0x2a2a2e, 0, .45, -3.5, .5, .75, .35, 10); P.toru(0x2a2a2e, 0, .8, -3.5, .75, .72, .45, 10); P.toru(0x4a4a50, 0, 1.25, -3.5, .78, .78, .08, 10); P.toru(0xc98a3a, 0, 1.34, -3.5, .68, .68, .01, 10);
      for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; P.toru(0x8a8578, Math.sin(a) * .65, 0, -3.5 + Math.cos(a) * .65, .2, .1, .45, 5); } K.ring(0, -3.5, .9, 0, 1.3);
      const tuli = [0xff7a20, 0xffc040, 0xff5a10].map((c, i) => { const m = new T.Mesh(new T.ConeGeometry(.16, .5, 5), new T.MeshBasicMaterial({ color: c })); m.position.set((i - 1) * .28, .25, -3.5 + (i % 2) * .2); K.g.add(m); K.lahti(m); return m; });
      const kulp = new T.Group(); { const m = new T.Mesh(new T.CylinderGeometry(.035, .035, 1.1, 5), K.mat(PUU)); m.position.set(.3, .35, 0); m.rotation.z = -.5; kulp.add(m); } kulp.position.set(0, 1.25, -3.5); K.g.add(kulp); K.lahti(kulp);
      const aur = new T.InstancedMesh(new T.SphereGeometry(.16, 6, 5), new T.MeshBasicMaterial({ color: 0xf4f4f4, transparent: true, opacity: .35, depthWrite: false }), 4); aur.frustumCulled = lina.frustumCulled = false; K.g.add(aur); K.lahti(aur);
      for (const [x, z, c] of [[-8.6, 4, 0xe8c84a], [-8.6, 2, 0x6a9a3a], [8.8, -3, 0x8a3a5a], [-8.6, -6.5, 0x6a9a3a], [7.5, 5.5, 0xd8602a]]) { P.kast(0x5a4230, x - .7, 0, z - .5, x + .7, .2, z + .5); for (let i = 0; i < 6; i++) P.toru(c, x - .45 + (i % 3) * .45, .2, z - .2 + (i > 2) * .4, .17, .02, .35, 5); }
      P.lopp();
      let sega = 0, segab = 0;
      K.tick((dt, t) => { riputa(t); hoog = Math.max(0, hoog - dt * .07); k.rotation.x = Math.sin(t * 2.1) * hoog * .35; segab = Math.max(0, segab - dt); sega += dt * (segab ? 4 : .5); kulp.rotation.y = sega; tuli.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 4 + i * 2) * .2); for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; abi.position.set(Math.sin(i * 2 + t) * .2, 1.4 + q * 1.6, -3.5); abi.rotation.x = 0; abi.scale.setScalar(.5 + q * 1.4); abi.updateMatrix(); aur.setMatrixAt(i, abi.matrix); } aur.instanceMatrix.needsUpdate = true; });
      const kokk = K.inimene({ x: 1.5, z: -3.4, a: -.6, nimi: 'supikokk Mare', pose: 'seisab', jutt: ['siin on kõik supi nimed', 'herne, oa ja kartuli', 'sool läks naabri juurde', 'sõbrad sõid kaks kaussi', 'pesu ära puutu, märg'], look: { top: 0xb0483a, hair: 0x8a5a3a, age: 52, female: 1 } });
      K.inimene({ x: -2.6, z: 3, a: 1.4, nimi: 'vana Juhan', pose: 'seisab', jutt: ['herne tänavalt paremale', 'meil isegi sildid lõhnavad', 'opel ei mahu siia hoovi', 'kass magab kartulipeenras'], look: { top: 0x46523a, hair: 0xd0d0d0, age: 70 } });
      K.tegu({ id: 'sega', x: -1.3, z: -3.2, r: 1.3, label: 'Sega suppi', fn: () => { segab = 2.5; const n = o.sega = (o.sega || 0) + 1; G().say(G().P, ['pott on suurem kui mina', 'midagi hüppas vastu', 'kulp jäi kinni'][(n - 1) % 3], 2.2); if (n == 1) G().add(40, 'segasid ühist suppi'); } });
      K.tegu({ id: 'supp', x: 0, z: -2.1, r: 1.4, label: 'Söö suppi', fn: () => { G().fx?.('gulp'); const n = o.supp = (o.supp || 0) + 1; G().say(G().P, K.pick(['hernesupp, nagu lubatud', 'kartul oli kartul', 'oi kuum kuum kuum', 'kulp lõhnab hästi']), 2.2); if (n == 1) G().add(60, 'sõid Supilinnas suppi'); if (n == 3) G().say(kokk, 'kolmas kauss, maks on pott pesta', 2.8); } });
      K.tegu({ id: 'kiik', x: -6, z: -.6, r: 1.5, label: 'Lükka kiike', fn: () => { hoog = Math.min(1.6, hoog + .8); const n = o.kiik = (o.kiik || 0) + 1; G().say(G().P, ['HOOGU', 'kõht käis alt läbi', 'veel veel'][(n - 1) % 3], 2); if (n == 1) G().add(30, 'lükkasid külakiike'); } });
      K.tegu({ id: 'silt', x: 3.1, z: 6.2, r: 1.4, label: 'Loe silte', fn: () => G().say(G().P, K.pick(['kogu toidukord ühel postil', 'kõht läks tühjaks', 'meloni tänav, siin eestis']), 2.4) });
      for (const [x, z] of [[-3.6, -5.5], [-1.4, -6]]) { const e = P.sein(x - .6, z, x + .6, z); e.plaat(PUU, 0, 1.2, .4, .48, .2); e.plaat(PUU, 0, 1.2, .48, .9, 0); P.porand(PUU, x - .6, z, x + .6, z + .4, .46); P.kast(TM, x - .5, 0, z + .1, x - .42, .42, z + .3); P.kast(TM, x + .42, 0, z + .1, x + .5, .42, z + .3); K.iste(x, z + .22, 0, { h: .46 }); }
      P.lopp();
    },
    tapp: []
  });
}
