// Tori hobusekasvandus: a fenced paddock with Tori horses in the yard between the stables (pet them, ride one) and the inside of stable 107377 through its west door. Frame: the middle of the paddock, +z to the yard road, the stable wall at z -9.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x8a6a44, TUME = 0x4a3420, VALGE = 0xefe9d8;
  const KOR = [0x8e4a22, 0x9c5a28, 0x7a3a1c, 0xa4662e], LAKK = [0x3a2010, 0xd8b474, 0x5a2a12], NIMI = ['Täht', 'Raju', 'Leedi', 'Uku', 'Miira', 'Mõmmi', 'Tormi', 'Pille', 'Sass', 'Juku', 'Vips', 'Nöpsik'];
  // the pen: boxes and rounds with vertex colours, one mesh at the end
  const Pliiats = () => {
    const P = [], N = [], C = [], c = new T.Color(), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
    const add = (geo, col, x, y, z, rx = 0, ry = 0, rz = 0, alus) => { const g = geo.index ? geo.toNonIndexed() : geo; m.compose(new T.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new T.Vector3(1, 1, 1)); if (alus) m.premultiply(alus); g.applyMatrix4(m); c.setHex(col); const p = g.attributes.position.array, n = g.attributes.normal.array; for (let i = 0; i < p.length; i += 3) { P.push(p[i], p[i + 1], p[i + 2]); N.push(n[i], n[i + 1], n[i + 2]); C.push(c.r, c.g, c.b); } g.dispose(); };
    return { add, kast: (col, x, y, z, w, h, d, ry, alus) => add(new T.BoxGeometry(w, h, d), col, x, y, z, 0, ry, 0, alus), geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); return g; } };
  };
  // parts of a horse facing +z, standing on 0
  const kere = (P, col, lakk, al) => {
    P.add(new T.CylinderGeometry(.34, .34, 1.15, 10), col, 0, 1.17, 0, H2, 0, 0, al);
    for (const [y, z, r] of [[1.2, -.56, .38], [1.17, .55, .36]]) P.add(new T.SphereGeometry(r, 10, 7), col, 0, y, z, 0, 0, 0, al);
    P.add(new T.ConeGeometry(.16, .9, 6), lakk, 0, .98, -1.02, .35, 0, 0, al);
  };
  const jalg = (P, col, lakk, al) => { P.add(new T.CylinderGeometry(.13, .08, .5, 6), col, 0, -.23, 0, 0, 0, 0, al); P.add(new T.CylinderGeometry(.07, .06, .45, 6), col, 0, -.68, 0, 0, 0, 0, al); P.add(new T.CylinderGeometry(.075, .1, .14, 7), 0x241a12, 0, -.94, 0, 0, 0, 0, al); };
  const JALAD = [[-.21, .55], [.21, .55], [-.21, -.55], [.21, -.55]];
  const kael = (P, col, lakk, al) => { // from the shoulder
    P.add(new T.CylinderGeometry(.14, .25, .85, 8), col, 0, .28, .22, .68, 0, 0, al);
    P.add(new T.BoxGeometry(.07, .85, .12), lakk, 0, .4, .07, .68, 0, 0, al);
    P.add(new T.BoxGeometry(.26, .28, .42), col, 0, .62, .56, .55, 0, 0, al);
    P.add(new T.BoxGeometry(.19, .2, .34), col, 0, .43, .8, .75, 0, 0, al);
    P.add(new T.BoxGeometry(.07, .03, .5), VALGE, 0, .645, .7, .65, 0, 0, al);
    for (const s of [-1, 1]) { P.add(new T.ConeGeometry(.055, .18, 5), col, s * .09, .86, .45, 0, 0, -s * .15, al); P.add(new T.BoxGeometry(.02, .05, .06), 0x120c08, s * .135, .64, .65, .55, 0, 0, al); }
  };
  const M4 = (x, y, z, ry = 0) => new T.Matrix4().makeRotationY(ry).setPosition(x, y, z);
  const hobune = (P, x, y, z, ry, i, peata) => { const al = M4(x, y, z, ry), col = KOR[i % 4], lk = LAKK[i % 3]; kere(P, col, lk, al); for (const [a, b] of JALAD) jalg(P, col, 0, M4(a, 1.01, b).premultiply(al)); if (!peata) kael(P, col, lk, M4(0, 1.3, .72).premultiply(al)); };
  // one of its own that can move
  const elus = (K, mat, i, x, y, z, ry) => {
    const g = new T.Group(), col = KOR[i % 4], lk = LAKK[i % 3], tykk = (f, al) => { const P = Pliiats(); f(P, col, lk, al); return new T.Mesh(P.geo(), mat); };
    g.add(tykk(kere)); const pea = tykk(kael); pea.position.set(0, 1.3, .72); g.add(pea);
    const jalad = JALAD.map(([a, b]) => { const j = tykk(jalg); j.position.set(a, 1.01, b); g.add(j); return j; });
    g.position.set(x, y, z); g.rotation.y = ry; K.g.add(g); K.lahti(g); return { g, pea, jalad };
  };
  // all signs on one canvas, 4 x 8 cells of 128 x 64
  let SM;
  const silt = (K, i, x, y, z, ry, w, h) => {
    SM ||= K.tex(512, 512, g => { [...NIMI, 'TORI', 'SADULARUUM', 'PORGANDID', 'TALL'].forEach((s, k) => { const X = k % 4 * 128, Y = (k >> 2) * 64; g.fillStyle = '#e8dcbc'; g.fillRect(X, Y, 128, 64); g.strokeStyle = '#5a3a1c'; g.lineWidth = 6; g.strokeRect(X + 4, Y + 4, 120, 56); g.fillStyle = '#3a2210'; g.font = 'bold 30px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, X + 64, Y + 34, 112); }); g.fillStyle = '#e8dcbc'; g.fillRect(0, 256, 512, 96); g.strokeStyle = '#5a3a1c'; g.lineWidth = 8; g.strokeRect(5, 261, 502, 86); g.fillStyle = '#3a2210'; g.font = 'bold 44px Georgia,serif'; g.fillText('TORI HOBUSEKASVANDUS', 256, 306, 480); });
    const pikk = i < 0, X = pikk ? 0 : i % 4 * 128, Y = pikk ? 256 : (i >> 2) * 64, W = pikk ? 512 : 128, Hh = pikk ? 96 : 64, geo = new T.PlaneGeometry(w, h), uv = geo.attributes.uv;
    for (let k = 0; k < 4; k++) uv.setXY(k, (X + uv.getX(k) * W) / 512, 1 - (Y + (1 - uv.getY(k)) * Hh) / 512);
    const m = K.mesh(geo, SM, x, y, z); m.rotation.y = ry;
  };
  const hirn = ['IHAHAA', 'pfrrr', 'nuhutab su taskut', 'lakub su kõrva', 'astus sulle varba peale'];
  Koht({
    id: 'tori_hobusekasvandus', nimi: 'Tori hobusekasvandus', x: 5390.5, z: 105458.9, a: 2.655, r: 40, kaugus: 450, etak: [107377], jata: true, takso: [5305, 105454, 1.3],
    valis(K) {
      SM = null; const o = K.o, G = () => K.G, mat = new T.MeshLambertMaterial({ vertexColors: true }), P = Pliiats();
      const maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      const aed = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 2.4), a = Math.atan2(x1 - x0, z1 - z0); for (let i = 0; i < n; i++) { const u = (i + .5) / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u, y = maa(x, z); for (const h of [.55, 1.05]) P.kast(PUU, x, y + h, z, .08, .13, L / n + .02, a); } for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; P.kast(TUME, x, maa(x, z) + .6, z, .16, 1.3, .16); } K.takista(Math.min(x0, x1) - .12, -2, Math.min(z0, z1) - .12, Math.max(x0, x1) + .12, 2.2, Math.max(z0, z1) + .12); };
      aed(-14, -5, 14, -5); aed(-14, 6, 14, 6); aed(-14, -5, -14, 6); aed(14, -5, 14, 6);
      for (const [x, z, ry, i] of [[-11.2, 3.5, .25, 1], [11.4, 3.4, -.35, 2]]) hobune(P, x, maa(x, z), z, ry, i);
      for (const [x, z] of [[-6, -4.2], [7, -4.1]]) { const y = maa(x, z); P.add(new T.CylinderGeometry(.55, .55, 1, 10), 0xc8a848, x, y + .55, z, 0, 0, H2); }
      // the sign by the gate
      for (const u of [-1.9, 1.9]) P.kast(TUME, 5.5 + u, maa(5.5, 6.5) + 1, 6.5, .14, 2.2, .14); silt(K, -1, 5.5, maa(5.5, 6.5) + 1.8, 6.59, 0, 3.8, .72); silt(K, -1, 5.5, maa(5.5, 6.5) + 1.8, 6.41, PI, 3.8, .72);
      // the stable door
      const dy = maa(24.6, -14.7); P.kast(0x5a2a1a, 24.16, dy + 1.25, -14.7, .1, 2.5, 2.2); for (const s of [-1, 1]) P.kast(VALGE, 24.2, dy + 1.25, -14.7 + s * .55, .06, 2.3, .08); P.kast(VALGE, 24.2, dy + 2.55, -14.7, .08, .14, 2.45); silt(K, 15, 24.24, dy + 2.95, -14.7, H2, 1.4, .6);
      K.pind(24.2, -16.2, 26.6, -13.2, (x, z) => maa(x, z));
      K.uks(24.3, -14.7, H2, { to: 'tall', label: 'Astu talli', w: 2.2, y: dy });
      // the horse one can ride
      const y0 = maa(0, 3.4), r = elus(K, mat, 0, 0, y0, 3.4, -H2);
      const sadul = new T.Group(); { const Q = Pliiats(); Q.kast(0xb03a30, 0, 1.5, -.02, .76, .06, .8); Q.kast(0x3a2010, 0, 1.56, 0, .46, .08, .56); Q.kast(0x3a2010, 0, 1.63, -.27, .36, .12, .08); for (const s of [-1, 1]) Q.kast(0x2a1a10, s * .39, 1.2, .05, .04, .6, .06); sadul.add(new T.Mesh(Q.geo(), mat)); r.g.add(sadul); }
      const h = { x: 0, z: 3.4, a: -H2, v: 0, kalle: 0 };
      K.mesh(P.geo(), mat);
      let q = null, galopp = 0, aeg = 0;
      const koju = () => { q = null; galopp = 0; h.x = 0; h.z = 3.4; h.a = -H2; h.v = 0; };
      const maha = () => { const g = G(), s = q; koju(); if (s && g.P.sc === s) { g.P.sc = null; g.P.p.set(s.out[0], s.out[1], s.out[2]); g.P.face = s.out[3]; g.P.v?.set(0, 0, 0); } };
      K.tick((dt, t) => {
        const g = G(); if (q && g.P.sc !== q) koju();
        if (q) {
          aeg += dt; const ix = g.inp?.x || 0, iy = g.inp?.y || 0, siht = iy > .2 || galopp ? (galopp ? 6 : 2.6) : iy < -.4 ? -.8 : 0;
          h.v += (siht - h.v) * Math.min(1, dt * 3); h.a -= ix * dt * 1.9;
          const nx = h.x + Math.sin(h.a) * h.v * dt, nz = h.z + Math.cos(h.a) * h.v * dt, ees = x => x < -8 || x > 8.5, taga = z => z < -3 || z > 4;
          if (ees(nx) && Math.abs(nx) > Math.abs(h.x) || taga(nz) && Math.abs(nz - .5) > Math.abs(h.z - .5)) { const d = Math.atan2(-h.x, .5 - h.z) - h.a; h.a += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 5); } else { h.x = nx; h.z = nz; }
          h.kalle += Math.abs(h.v) * dt * 3.2;
        }
        const k = Math.min(1, Math.abs(h.v) / 2), hop = Math.abs(Math.sin(h.kalle)) * .05 * k * (galopp ? 3 : 1);
        r.g.position.set(h.x, y0 + hop, h.z); r.g.rotation.y = h.a;
        r.jalad.forEach((j, i) => j.rotation.x = Math.sin(h.kalle + [0, PI, PI, 0][i]) * .5 * k);
        r.pea.rotation.x = q ? Math.sin(h.kalle * 2) * .08 * k : Math.max(0, Math.sin(t * .5)) * .5;
        if (q) { const [X, Z] = K.linna(h.x, h.z), f = K.raam.a + h.a; q.x = X; q.z = Z; q.y = K.g.position.y + y0 + 1.5 + hop; q.face = f; }
      });
      const vaart = [-2.4, 7];
      K.tegu({ id: 'ratsu', x: 0, z: 6.8, y: maa(0, 6.8), r: 2.2, label: 'Istu sadulasse', on: () => !G().P.sc, fn: () => {
        const g = G(), [X, Z] = K.linna(h.x, h.z), [ox, oz] = K.linna(0, 7), face = K.raam.a + PI;
        q = g.P.sc = { x: X, y: K.g.position.y + y0 + 1.5, z: Z, face: K.raam.a + h.a, eye: 1, out: [ox, K.g.position.y + maa(0, 7), oz, face], pose: (m, t) => { g.sit(m, t); if (m.legL) { m.legL.rotation.z = .42; m.legR.rotation.z = -.42; } }, vaade: cam => { const f = q.face; cam.position.set(q.x - Math.sin(f) * 5.5, q.y + 2.6, q.z - Math.cos(f) * 5.5); cam.lookAt(q.x + Math.sin(f) * 2, q.y + .4, q.z + Math.cos(f) * 2); } };
        aeg = 0; g.say(g.P, 'nõõ. liigu nüüd', 2.2); if (!o.ratsu) { o.ratsu = 1; g.add(150, 'istusid Tori hobuse selga'); }
      } });
      K.tegu({ id: 'galopp', sc: 1, x: 0, z: 6, label: () => galopp ? 'Võta hoog maha' : 'Kihuta galoppi', on: () => !!q && G().P.sc === q, fn: () => { const g = G(); galopp ^= 1; g.say(g.P, galopp ? 'HÜAA' : 'tasa, tasa', 1.8); if (galopp && !o.galopp) { o.galopp = 1; g.add(100, 'tegid galoppi'); } } });
      K.tegu({ id: 'sadulast', sc: 1, x: 0, z: 6, label: 'Tule sadulast maha', on: () => !!q && G().P.sc === q, fn: () => { const g = G(), kaua = aeg; maha(); g.say(g.P, kaua > 20 ? 'tagumik on kandiline' : 'see oli lühike ring', 2.4); } });
      const mari = K.inimene({ x: vaart[0], z: vaart[1], y: maa(...vaart), a: .3, nimi: 'ratsaõpetaja Mari', pose: 'seisab', jutt: ['Tori hobune on rahulik. sina ole ka', 'sadulas selg sirgu', 'ära seisa taga, ta lööb', 'see on Eesti oma tõug', 'porgand annab andeks kõik'], look: { top: 0x2e4a3a, hair: 0x8a5a2a, age: 34, female: 1 } });
      for (const [id, x, n] of [['pai1', -11, 'Raju'], ['pai2', 11, 'Leedi']]) K.tegu({ id, x, z: 6.8, y: maa(x, 6.8), r: 1.8, label: 'Silita ' + (n == 'Raju' ? 'Raju' : 'Leedit'), on: () => !G().P.sc, fn: () => { const g = G(), k = o[id] = (o[id] || 0) + 1; g.say(g.P, hirn[(k - 1) % hirn.length], 2.4); if (k == 1) g.add(40, 'tegid hobusele pai'); if (k == 4) g.say(mari, 'nüüd ta armastab sind', 2.4); } });
    },
    sees: {
      tall: { h: 3.6, valgus: { taevas: 0xffeccc, maa: 0x6a5438 }, tee(K) {
        SM = null; const o = K.o, G = () => K.G, mat = new T.MeshLambertMaterial({ vertexColors: true }), P = Pliiats(), X0 = -2.4, X1 = 23.9, Z0 = -20.2, Z1 = -9.8, ZA = -17, ZB = -13;
        const kast = (col, x0, y0, z0, x1, y1, z1, solid) => { P.kast(col, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0); if (solid) K.takista(x0, y0, z0, x1, y1, z1); };
        K.pind(X0, Z0, X1, Z1, 0);
        kast(0x8a7a5c, X0, -.12, Z0, X1, 0, Z1); kast(0x6a6058, X0, 0, ZA + .1, X1, .012, ZB - .1); kast(0x6a4a2e, X0, 3.6, Z0, X1, 3.75, Z1);
        kast(0xd8d0bc, X0, 0, Z0 - .3, X1, 3.6, Z0, 1); kast(0xd8d0bc, X0, 0, Z1, X1, 3.6, Z1 + .3, 1); kast(0xd8d0bc, X0 - .3, 0, Z0, X0, 3.6, Z1, 1); kast(0xd8d0bc, X1, 0, Z0, X1 + .3, 3.6, Z1, 1);
        for (let x = X0 + 1; x < X1; x += 3.2) kast(TUME, x, 3.35, Z0, x + .22, 3.6, Z1);
        for (let x = 1; x < X1 - 2; x += 5.5) for (const [z, k] of [[Z0 + .02, 1], [Z1 - .02, -1]]) { kast(0xbfe0f0, x, 2.2, z - .02, x + 1.1, 2.9, z + .02); kast(VALGE, x + .52, 2.2, z + k * .02 - .02, x + .58, 2.9, z + k * .02 + .02); }
        const boks = [];
        for (let i = 0; i < 10; i++) {
          const k = i < 5 ? 0 : 1, j = i % 5, x = X0 + j * 3.4, m = x + 1.7, z = k ? ZB : ZA, taha = k ? Z1 : Z0, ry = k ? PI : 0, ette = k ? -1 : 1;
          kast(PUU, x, 0, z - .08, x + 3.4, 1.3, z + .08, 1); kast(TUME, x, 1.3, z - .09, x + 3.4, 1.4, z + .09); kast(TUME, x - .08, 0, Math.min(z, taha), x + .08, 1.7, Math.max(z, taha), 1); if (j == 4) kast(TUME, x + 3.32, 0, Math.min(z, taha), x + 3.48, 1.7, Math.max(z, taha), 1);
          kast(TUME, x - .08, 1.3, z - .08, x + .08, 3.4, z + .08);
          kast(0xc8a848, x + .2, 0, taha + (k ? -1.1 : .1), x + 1, .35, taha + (k ? -.1 : 1.1));
          silt(K, i, m - .95, .85, z + ette * .1, ry, .8, .4);
          boks.push({ i, m, z, ette, ry });
          const zz = z - ette * 1.45; if (i == 2 || i == 7) { hobune(P, m, 0, zz, ry, i, 1); const Q = Pliiats(); kael(Q, KOR[i % 4], LAKK[i % 3]); const pea = K.mesh(Q.geo(), mat, m, 1.3, zz + ette * .72); pea.rotation.y = ry; K.lahti(pea); boks[i].pea = pea; } else hobune(P, m, 0, zz, ry, i);
        }
        // tack room end: saddles on the wall, hay, carrots
        for (let i = 0; i < 4; i++) { const x = 16.4 + i * 1.3; kast(TUME, x - .06, 1.3, Z0, x + .06, 1.42, Z0 + .6); P.add(new T.CylinderGeometry(.26, .26, .6, 9, 1, false, -H2, PI), [0x3a2010, 0x6a2a1a, 0x2a1a10, 0x5a3a1c][i], x, 1.45, Z0 + .45, -H2, 0, 0); P.add(new T.TorusGeometry(.14, .03, 5, 10), 0x8a8a8a, x, 2.3, Z0 + .08); } silt(K, 13, 18.4, 2.85, Z0 + .03, 0, 1.6, .7);
        for (const [x, z, y] of [[16.5, -10.5, 0], [17.7, -10.5, 0], [17.1, -10.5, .65], [19.2, -10.6, 0]]) kast(0xc8a848, x, y, z - .45, x + 1.1, y + .65, z + .45, y < .1);
        kast(PUU, 20.8, 0, -10.7, 21.8, .8, -9.9, 1); for (let i = 0; i < 14; i++) P.add(new T.ConeGeometry(.05, .32, 5), 0xe07a20, 20.9 + (i % 5) * .2, .84 + (i % 3) * .03, -10.55 + (i >> 2) * .15, H2, i * .6, 0); silt(K, 14, 21.3, 1.5, Z1 - .03, PI, 1.1, .5);
        silt(K, 12, X0 + .03, 2.4, -15, H2, 1.6, .8);
        K.mesh(P.geo(), mat);
        K.uks(23.8, -14.7, -H2, { to: null, label: 'Mine välja', w: 2.2 });
        let raputus = 0, kes = 0; K.tick((dt, t) => { raputus = Math.max(0, raputus - dt); for (const b of boks) if (b.pea) b.pea.rotation.x = kes == b.i && raputus ? Math.sin(t * 9) * .18 : Math.max(0, Math.sin(t * .6 + b.i)) * .35; });
        const jaan = K.inimene({ x: 15.6, z: -11.6, a: -2, nimi: 'tallimees Juhan', pose: 'seisab', jutt: ['sõnnik ei tee endale puhkust', 'kümme hobust, üks selg. minu', 'Täht sööb rohkem kui mina teenin', 'porgand on tünnist, mitte suhu', 'kui ta kõrvad lidusse paneb, mine ära'], look: { top: 0x5a4a32, hair: 0x9a9288, age: 58 } });
        K.tegu({ id: 'porgand', x: 21.3, z: -11.4, r: 1.4, label: 'Võta porgand', fn: () => { const g = G(); o.porgand = 1; g.say(g.P, 'üks porgand. hobusele, ausalt', 2.4); } });
        for (const i of [0, 1, 2, 5, 6, 7]) { const b = boks[i], id = 'boks' + i; K.tegu({ id, x: b.m + .3, z: b.z + b.ette * 1, r: 1.3, label: () => o.porgand ? 'Anna porgandit (' + NIMI[i] + ')' : 'Silita (' + NIMI[i] + ')', fn: () => { const g = G(), k = o[id] = (o[id] || 0) + 1; kes = i; raputus = 1.5; if (o.porgand) { o.porgand = 0; g.say(g.P, 'krõmps. sõrmed alles', 2.4); if (!o.sootis) { o.sootis = 1; g.add(80, 'söötsid hobust'); } } else { g.say(g.P, hirn[(i + k - 1) % hirn.length], 2.4); if (!o.pai) { o.pai = 1; g.add(50, 'silitasid tallihobust'); } } } }); }
        K.tegu({ id: 'hark', x: 15, z: -10.6, r: 1.3, label: 'Viska sõnnikut', fn: () => { const g = G(), n = o.sonnik = (o.sonnik || 0) + 1; g.say(g.P, ['see lõhn jääb külge', 'veel kolm käru', 'selle eest palka ei saa v'][(n - 1) % 3], 2.2); if (n == 1) { g.add(60, 'rookisid talli'); g.say(jaan, 'homme kell kuus jälle', 2.4); } } });
        K.iste(20, -10.5, PI, { h: .65 });
        K.valgus(5, 3, -15, 0xffe4b0, 8, 14); K.valgus(19, 3, -15, 0xffe4b0, 8, 14);
      } }
    }, tapp: []
  });
}
