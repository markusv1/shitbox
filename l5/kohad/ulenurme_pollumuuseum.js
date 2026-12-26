// The agricultural museum in Ülenurme: the long stone cattle barn of 1913 with two round towers and a red roof, old tractors in the yard, a wooden windmill and a smithy; rooms with farm machines, a bread oven, the forge and the mill. Frame: among the barn, +z south along it, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 117620, Z0 = 120625, A = .1227;
  const KATUS = 0x9a3e2e, KATUS2 = 0x86352a, TELLIS = 0xa4503a, VALGE = 0xeeeae0, KLAAS = 0x2e4254, PUIT = 0x8a6238, TUME = 0x4a3424, RAUD = 0x34363a, PUNA = 0xc03428, SIN = 0x2a62a8, ROHE = 0x3e7a3a, KOLL = 0xe8b828;
  const TORN = [[-12.9, -31.9], [18.5, -31.8]];
  function abid(K) {
    const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    const P = (col, ...q) => { const p = [], uv = []; for (let i = 1; i + 1 < q.length; i++) for (const v of [q[0], q[i], q[i + 1]]) { p.push(...v); uv.push((v[0] + v[2]) / 3, v[1] / 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return K.mesh(g, typeof col == 'number' ? c(col) : col); };
    const C = (x, y, z, r0, r1, h, col, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), c(col), x, y, z);
    const silt = (t, x, y, z, w, h, a = 0, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    return { c, B, P, C, silt };
  }
  const kivi = K => { const m = K.tex(256, 256, g => { let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#c4bcac'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 9; j++) for (let x = -r() * 20; x < 256;) { const w = 22 + r() * 34, v = 115 + r() * 65 | 0; g.fillStyle = `rgb(${v + (r() * 22 | 0)},${v},${v - 14})`; g.beginPath(); g.roundRect(x + 2, j * 28.44 + 2, w - 4, 25, 8); g.fill(); x += w; } }); m.emissive?.setHex(0); m.emissiveMap = null; m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.needsUpdate = true; return m; };
  Koht({
    id: 'ulenurme_pollumuuseum', nimi: 'Põllumajandusmuuseum', x: X0, z: Z0, a: A, r: 70, kaugus: 500, etak: [701326], jata: false, takso: [117594.2, 120620, A], tapp: [],
    kauge(K) { const c = K.mat; for (const [x, z] of [[-12.9, -31.9], [18.5, -31.8]]) { K.mesh(new T.CylinderGeometry(4.8, 4.8, 10, 8), c(0x9a9486), x, 5, z); K.mesh(new T.ConeGeometry(5.3, 4.5, 8), c(0x9a3e2e), x, 12.2, z); } K.mesh(new T.BoxGeometry(23, 5, 73), c(0x9a9486), 3, 2.5, 2.4); const r = K.mesh(new T.CylinderGeometry(13, 13, 73, 3), c(0x9a3e2e), 3, 7, 2.4); r.rotation.x = -PI / 2; r.scale.z = .42; },
    valis(K) {
      const { c, B, P, C, silt } = abid(K), G = () => K.G, W = K.G.W, h0 = W.ground(X0, Z0), maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - h0; }, KM = kivi(K);
      const sein = (x0, z0, x1, z1, y0, y1) => P(KM, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
      const aknad = (x, z, dx, dz, n, nx, nz, y, w = .9, h = 1.3) => { for (let i = 0; i < n; i++) { const px = x + dx * i, pz = z + dz * i, k = (u, y0, y1, o, col) => B(px - Math.abs(nz) * u + Math.min(0, nx * o), y0, pz - Math.abs(nx) * u + Math.min(0, nz * o), px + Math.abs(nz) * u + Math.max(0, nx * o), y1, pz + Math.abs(nx) * u + Math.max(0, nz * o), col);
          k(w / 2 + .2, y - .2, y + h + .15, .04, TELLIS); k(w / 2 - .1, y + h + .15, y + h + .4, .05, TELLIS); k(w / 2, y, y + h, .07, KLAAS); k(.03, y, y + h, .09, VALGE); k(w / 2, y + h * .6, y + h * .6 + .06, .09, VALGE); k(w / 2 + .3, y - .32, y - .2, .14, VALGE); } };
      const E = 4.6, R = 10.2;
      sein(14.7, 38.9, 14.7, -34, -2.5, E); sein(-8.6, -34, -8.6, -4.3, -2.5, E); sein(-8.6, 12.4, -8.6, 38.9, -2.5, E); sein(14.7, -34, -8.6, -34, -2.5, E); sein(-8.6, 38.9, 14.7, 38.9, -2.5, E);
      sein(-20.8, -4.3, -20.8, 12.4, -2.5, E); sein(-8.6, -4.3, -20.8, -4.3, -2.5, E); sein(-20.8, 12.4, -8.6, 12.4, -2.5, E);
      K.takista(-8.6, -2.5, -34, 14.7, E, 38.9); K.takista(-20.8, -2.5, -4.3, -8.6, E, 12.4);
      aknad(14.7, -28, 0, 5.2, 13, 1, 0, 1.2); aknad(-8.6, -24, 0, 5.2, 4, -1, 0, 1.6); aknad(-8.6, 17, 0, 5.2, 5, -1, 0, 1.2); aknad(-20.8, -1.5, 0, 11, 2, -1, 0, 1.6); aknad(-18, 12.4, 4, 0, 3, 0, 1, 1.6); aknad(-18, -4.3, 4, 0, 3, 0, -1, 1.6); aknad(-5.5, 38.9, 17, 0, 2, 0, 1, 1.2); aknad(-5, -34, 4, 0, 5, 0, -1, 1.4);
      for (const [a, b, d, e] of [[14.7, -34, 14.78, 38.9], [-8.68, -34, -8.6, -4.3], [-8.68, 12.4, -8.6, 38.9], [-20.88, -4.3, -20.8, 12.4]]) B(a, E - .35, b, d, E, e, TELLIS);
      for (const s of [-1, 1]) { const x = 3 + s * 12.4, q = [[x, E - .15, 39.5], [x, E - .15, -34.5], [3, R, -34.5], [3, R, 39.5]]; P(s > 0 ? KATUS : KATUS2, ...(s > 0 ? q : q.slice().reverse())); for (let z = -32; z < 39; z += 3) { const r = [[x, E - .1, z + .1], [x, E - .1, z], [3, R + .05, z], [3, R + .05, z + .1]]; P(0x6e2a20, ...(s > 0 ? r : r.slice().reverse())); } }
      P(KM, [-8.6, E, 38.9], [14.7, E, 38.9], [3, R - .2, 38.9]); P(KM, [14.7, E, -34], [-8.6, E, -34], [3, R - .2, -34]); P(KM, [-20.8, E, -4.3], [-20.8, E, 12.4], [-20.8, 8.4, 4]);
      for (const s of [-1, 1]) { const z = 4 + s * 9, q = [[-21.4, E - .15, z], [-2.5, E - .15, z], [-2.5, 8.6, 4], [-21.4, 8.6, 4]]; P(s > 0 ? KATUS : KATUS2, ...(s > 0 ? q : q.slice().reverse())); }
      for (const z of [-20, -2, 20]) { B(2.3, R - .6, z - .7, 3.7, R + .7, z + .7, VALGE); P(RAUD, [2, R + .7, z + 1], [4, R + .7, z + 1], [3, R + 1.5, z]); P(RAUD, [4, R + .7, z - 1], [2, R + .7, z - 1], [3, R + 1.5, z]); P(RAUD, [4, R + .7, z + 1], [4, R + .7, z - 1], [3, R + 1.5, z]); P(RAUD, [2, R + .7, z - 1], [2, R + .7, z + 1], [3, R + 1.5, z]); }
      for (const [x, z] of TORN) { const g = new T.CylinderGeometry(4.85, 4.85, 12.5, 16, 1, true), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 10, uv.getY(i) * 4.2); K.mesh(g, KM, x, 3.75, z); C(x, 10.15, z, 5.05, 5.05, .35, TELLIS, 16); C(x, 12.3, z, 5.4, .15, 4.2, KATUS, 16); C(x, 14.7, z, .08, .05, 1.2, RAUD, 4); K.ring(x, z, 4.9, -3, 10);
        const d = x < 0 ? -1 : 1; for (const a of [-.6, 0, .6]) for (const y of [2.5, 7]) { const n = d * H2 + d * a, m = K.mesh(new T.BoxGeometry(.7, 1.1, .12), c(KLAAS), x + Math.sin(n) * 4.83, y, z + Math.cos(n) * 4.83); m.rotation.y = n; const q = K.mesh(new T.BoxGeometry(1, .2, .2), c(TELLIS), x + Math.sin(n) * 4.86, y + .66, z + Math.cos(n) * 4.86); q.rotation.y = n; } }
      const d1 = maa(-21.6, 4), d2 = maa(3, 39.8);
      B(-20.95, d1 - .2, 2.6, -20.8, d1 + 2.8, 5.4, TELLIS); B(-21, d1 - .2, 2.85, -20.95, d1 + 2.5, 5.15, PUIT); B(-21.02, d1, 3.97, -21, d1 + 2.5, 4.03, TUME);
      B(1.2, d2 - .2, 38.9, 4.8, d2 + 3.4, 39.05, TELLIS); B(1.5, d2 - .2, 39.05, 4.5, d2 + 3.1, 39.1, PUIT); B(2.97, d2, 39.1, 3.03, d2 + 3.1, 39.13, TUME);
      silt('LEIVATUBA', -21.05, d1 + 3.3, 4, 2.8, .55, -H2, { bg: '#4a3424', fg: '#fff' }); silt('PÕLLUMAJANDUSMUUSEUM', 3, 4.25, 39.12, 9, .75, 0, { bg: '#2f4a30', fg: '#fff' }); silt('MASINASAAL', 3, d2 + 3.75, 39.14, 2.8, .45, 0, { bg: '#4a3424', fg: '#fff' });
      K.uks(-20.95, 4, -H2, { to: 'leib', label: 'Mine leivatuppa', y: d1, w: 1.4 }); K.uks(3, 39.1, 0, { to: 'naitus', label: 'Mine masinasaali', y: d2, w: 2 });
      { const x0 = -49.5, x1 = -42.5, z0 = 5, z1 = 11, y = maa(-42, 8); sein(x1, z1, x1, z0, y - 2, y + 2.8); sein(x0, z0, x0, z1, y - 2, y + 2.8); sein(x1, z0, x0, z0, y - 2, y + 2.8); sein(x0, z1, x1, z1, y - 2, y + 2.8); K.takista(x0, y - 2, z0, x1, y + 2.8, z1);
        for (const s of [-1, 1]) { const z = 8 + s * 3.4, q = [[x0 - .3, y + 2.7, z], [x1 + .3, y + 2.7, z], [x1 + .3, y + 4.5, 8], [x0 - .3, y + 4.5, 8]]; P(s > 0 ? KATUS : KATUS2, ...(s > 0 ? q : q.slice().reverse())); } P(KM, [x1, y + 2.8, z1], [x1, y + 2.8, z0], [x1, y + 4.4, 8]); P(KM, [x0, y + 2.8, z0], [x0, y + 2.8, z1], [x0, y + 4.4, 8]);
        B(x0 + 1, y + 3.5, 7.4, x0 + 2, y + 5.8, 8.4, TELLIS); B(x1, y - .2, 7.3, x1 + .06, y + 2.3, 8.7, PUIT); silt('SEPIKODA', x1 + .1, y + 2.55, 8, 1.8, .4, H2, { bg: '#22201e', fg: '#f0a030' });
        const suits = new T.InstancedMesh(new T.SphereGeometry(.3, 6, 4), c(0x9a9a9a), 4), M = new T.Matrix4(); suits.frustumCulled = false; K.g.add(K.lahti(suits)); K.tick((dt, t) => { for (let i = 0; i < 4; i++) { const u = (t * .18 + i / 4) % 1; suits.setMatrixAt(i, M.makeScale(.5 + u, .5 + u, .5 + u).setPosition(x0 + 1.5 + u * 1.2, y + 5.9 + u * 2.6, 7.9 + Math.sin(u * 5) * .2)); } suits.instanceMatrix.needsUpdate = true; });
        K.uks(x1 + .06, 8, H2, { to: 'sepikoda', label: 'Mine sepikotta', y, w: 1.3 }); }
      { const x = -46, z = -28, y = maa(-42, -28); C(x, y + .5, z, 3.3, 2.9, 3, 0x8a8478, 8); K.ring(x, z, 3.1, y - 2, y + 2);
        B(x - 2.2, y + 2, z - 2.2, x + 2.2, y + 6.6, z + 2.2, PUIT); for (let q = -2; q < 2.2; q += .55) { B(x + q, y + 2, z + 2.2, x + q + .05, y + 6.6, z + 2.23, TUME); B(x + 2.2, y + 2, z + q, x + 2.23, y + 6.6, z + q + .05, TUME); }
        for (const s of [-1, 1]) { const q = [[x + s * 2.6, y + 6.4, z + 2.5], [x + s * 2.6, y + 6.4, z - 2.5], [x, y + 8.4, z - 2.5], [x, y + 8.4, z + 2.5]]; P(TUME, ...(s > 0 ? q : q.slice().reverse())); const g = [[x - 2.2, y + 6.6, z + s * 2.2], [x + 2.2, y + 6.6, z + s * 2.2], [x, y + 8.3, z + s * 2.2]]; P(PUIT, ...(s > 0 ? g : g.reverse())); }
        B(x + 2.2, y + 2.6, z - .5, x + 2.6, y + 3.6, z + .5, TUME); B(x + 2.2, y - .2, z - .8, x + 3.18, y + 2.8, z + .8, PUIT); B(x + 3.18, y - .2, z - .65, x + 3.22, y + 2.3, z + .65, TUME);
        const tiivad = new T.Group(), osad = [[], []], k = (i, t, w, h, px, py) => { const q = new T.BoxGeometry(w, h, .08).toNonIndexed(); q.translate(px, py, 0); q.rotateZ(i * H2); osad[t].push(q); }; tiivad.position.set(x, y + 5.4, z + 2.6); for (let i = 0; i < 4; i++) { k(i, 0, .18, 6, 0, 3); k(i, 0, .06, 4.6, 1.15, 3.6); for (let q = 1.4; q < 6; q += .5) k(i, 1, 1.15, .09, .6, q); }
        osad.forEach((l, i) => { const g = new T.BufferGeometry(); for (const n of ['position', 'normal', 'uv']) g.setAttribute(n, new T.Float32BufferAttribute(l.flatMap(q => [...q.attributes[n].array]), n == 'uv' ? 2 : 3)); tiivad.add(new T.Mesh(g, c(i ? VALGE : TUME))); }); K.g.add(K.lahti(tiivad)); let v = .25; K.tick(dt => { tiivad.rotation.z += v * dt; v += (.25 - v) * Math.min(1, dt * .3); });
        silt('TUULIK', x + 3.23, y + 2.55, z, 1.6, .4, H2, { bg: '#4a3424', fg: '#fff' });
        K.tegu({ id: 'tiivad', x: x + 1.5, z: z + 4.5, y: maa(x + 1.5, z + 4.5), r: 1.8, label: 'Lükka tiivale hoog', fn() { v = 1.6; const g = G(); g.fx('swing'); g.say(g.P, K.pick(['jahvata nüüd', 'peaaegu sain tiivaga', 'tuult pole, mina olen']), 2.4); } });
        K.uks(x + 3.1, z, H2, { to: 'veski', label: 'Mine veskisse', y, w: 1.3 }); }
      const traktor = (x, z, a, col) => { const y = maa(x, z), g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; const k = (w, h, d, px, py, pz, q) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), c(q)); m.position.set(px, py, pz); g.add(m); }, r = (R, w, px, pz) => { for (const [rr, ww, q] of [[R, w, 0x1e1e20], [R * .5, w + .04, KOLL]]) { const m = new T.Mesh(new T.CylinderGeometry(rr, rr, ww, 12), c(q)); m.rotation.z = H2; m.position.set(px, R, pz); g.add(m); } };
        k(.85, .7, 1.7, 0, 1.15, .7, col); k(.9, .5, .9, 0, .9, -.4, col); k(.6, .4, .1, 0, 1.15, 1.57, RAUD); k(.14, 1, .14, .28, 1.9, .9, RAUD); k(.45, .1, .45, 0, 1.25, -.75, RAUD); k(.45, .45, .08, 0, 1.5, -1, RAUD); for (const s of [-1, 1]) { r(.85, .42, s * .85, -.7); r(.45, .24, s * .65, 1.2); k(.5, .1, 1.1, s * .85, 1.8, -.7, col); } K.g.add(g); K.kastR(x, z, a, 1.15, 1.7, y - .5, y + 1.6, null, true); return y; };
      const ty = traktor(27, 14, .5, PUNA); traktor(32, 22, .3, SIN); traktor(38, 30, .7, ROHE);
      const istex = 27 - Math.sin(.5) * .75, istez = 14 - Math.cos(.5) * .75;
      K.tegu({ id: 'traktor', x: 27 - 1.9, z: 14, y: maa(25, 14), r: 2, label: 'Käivita vana traktor', fn() { const g = G(); g.fx('horn'); for (let i = 0; i < 3; i++) g.hiljem(i * .4, () => { const [X, Z] = K.linna(istex + .5, istez + 1.8); g.puff(new T.Vector3(X, h0 + ty + 2.4, Z), 8, 0x555555, { sp: .5, up: 1.4, g: -.2, s: .12, life: 1.4, grow: 2 }); }); g.say(g.P, K.pick(['PÕKS PÕKS PÕKS', 'käivitus, maa väriseb', 'see on vanem kui mu opel, ja käib', 'suitsu rohkem kui jõudu']), 2.6); if (!K.o.trak) { K.o.trak = 1; g.add(25, 'ajasid vana traktori üles'); } } });
      { const x = 30, z = -14, y = maa(x, z); B(x - 1, y + .6, z - .45, x + .7, y + 1.45, z + .45, VALGE); B(x - .6, y + .9, z - .46, x + .1, y + 1.46, z + .46, RAUD); B(x + .7, y + 1.1, z - .25, x + 1.25, y + 1.65, z + .25, VALGE); B(x + 1.25, y + 1.1, z - .18, x + 1.45, y + 1.35, z + .18, 0xe8a0a0); for (const s of [-.3, .3]) { B(x + .85, y + 1.65, z + s - .05, x + .95, y + 1.85, z + s + .05, KOLL); for (const q of [-.8, .5]) B(x + q - .08, y - .1, z + s - .08, x + q + .08, y + .6, z + s + .08, VALGE); }
        for (const [a, b, d, e] of [[-2.5, -2, 2.5, -2], [-2.5, 2, 2.5, 2], [-2.5, -2, -2.5, 2], [2.5, -2, 2.5, 2]]) { for (const h of [.55, 1]) B(x + a - .04, y + h, z + b - .04, x + d + .04, y + h + .1, z + e + .04, PUIT); K.takista(x + a - .08, y - .5, z + b - .08, x + d + .08, y + 1.1, z + e + .08); }
        for (const [a, b] of [[-2.5, -2], [2.5, -2], [-2.5, 2], [2.5, 2], [0, -2], [0, 2]]) B(x + a - .07, y - .5, z + b - .07, x + a + .07, y + 1.2, z + b + .07, TUME);
        K.tegu({ id: 'lehm', x, z: z + 3, y: maa(x, z + 3), r: 1.6, label: 'Ütle lehmale tere', fn() { const g = G(); g.fx('baa'); g.say(g.P, K.pick(['ta vastas muu', 'vaatas läbi minu', 'lõhnab nagu kodu', 'lehm, sa oled ilus']), 2.4); } }); }
      const tonu = K.inimene({ x: 24, z: 24, y: maa(24, 24), a: -H2, pose: 'seisab', nimi: 'Tõnu', look: { age: 59, hair: 0x6a5a4a, stache: true, top: SIN, skin: 0xd9a27c }, jutt: ['traktorid on õlitatud', 'punane käivitub, teised on uhkuseks', 'leib valmib leivatoas', 'veski on lahti, jahu pole'] });
      K.tegu({ id: 'tonu', x: 22.6, z: 24, y: maa(22.6, 24), r: 1.4, label: 'Küsi traktorite kohta', fn() { G().say(tonu, K.pick(['see punane on minust vanem', 'rooli pole keegi keeranud, ainult keeranud', 'kündis Ülenurme põlde, nüüd puhkab']), 2.8); } });
    },
    sees: {
      naitus: { h: 4.2, tee(K) {
        const { c, B, P, C, silt } = abid(K), G = () => K.G, x0 = -6, x1 = 12, z0 = 18, z1 = 38, H = 4.2, KM = kivi(K);
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x8a847a);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, H, e, 0xe4ddd0, true);
        for (const [a, b] of [[[x0 + .02, z0], [x0 + .02, z1]], [[x1 - .02, z1], [x1 - .02, z0]], [[x1, z0 + .02], [x0, z0 + .02]]]) P(KM, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 1.2, b[1]], [a[0], 1.2, a[1]]);
        B(x0, H, z0, x1, H + .1, z1, 0x9a7a52); for (let z = z0 + 2; z < z1; z += 4) { B(x0, H - .3, z - .12, x1, H, z + .12, TUME); for (const x of [-1, 7]) { B(x - .12, 0, z - .12, x + .12, H, z + .12, TUME, true); } }
        for (const z of [23, 31]) { C(3, 3.7, z, .4, .15, .3, 0xfff0c0); K.valgus(3, 3.4, z, 0xffe8c0, 9, 13); }
        K.uks(3, z1 - .08, PI, { to: null, label: 'Mine õue', w: 2 }); B(1.8, 0, z1 - .04, 4.2, 2.9, z1, PUIT);
        const ratas = (x, y, z, r, col = RAUD) => { const m = K.mesh(new T.TorusGeometry(r, .06, 4, 14), c(col), x, y, z); m.rotation.y = H2; for (let i = 0; i < 4; i++) K.mesh(new T.BoxGeometry(.05, r * 2, .05), c(col), x, y, z).rotation.x = i * PI / 4; };
        B(-4.6, .3, 22, -4.45, .45, 24.4, PUIT); for (const s of [-.35, .35]) B(-4.55 + s - .04, .4, 24, -4.45 + s + .04, 1.1, 24.1, PUIT); P(RAUD, [-4.5, 0, 22.2], [-4.5, .45, 23], [-4.5, .45, 22.2]); ratas(-4.5, .35, 22, .35); K.takista(-5.2, 0, 21.8, -3.8, 1, 24.5);
        B(-5, .6, 27, -3.8, 1.2, 29.5, ROHE, true); for (let z = 27.2; z < 29.4; z += .35) B(-4.45, .1, z, -4.35, .6, z + .06, RAUD); for (const x of [-5.15, -3.65]) ratas(x, .7, 28.2, .7, PUNA);
        B(8.4, .5, 21, 11, 2.4, 24.6, PUNA, true); B(8.7, 2.4, 21.6, 10.7, 2.9, 23, KOLL); for (const z of [21.6, 24]) for (const x of [8.3, 11.1]) ratas(x, .55, z, .55); const rihm = K.lahti(K.mesh(new T.CylinderGeometry(.6, .6, .15, 10), c(TUME), 8.25, 1.6, 22.8)); rihm.rotation.z = H2; const nupp = K.lahti(K.mesh(new T.BoxGeometry(.18, 1, .14), c(KOLL), 8.2, 1.6, 22.8));
        let peks = 0; K.tick((dt, t) => { if (peks > 0) { peks -= dt; rihm.rotation.x += dt * 9; nupp.rotation.x += dt * 9; } });
        K.tegu({ id: 'peks', x: 7.4, z: 22.8, r: 1.4, label: 'Pane rehepeks käima', fn() { peks = 4; const g = G(); g.fx('clank'); g.say(g.P, K.pick(['KOLIN KÕLIN', 'tolm ninas, töö tehtud', 'viljast pole haisugi, ainult kolin']), 2.4); } });
        for (const [x, z, y] of [[9.8, 30, 0], [10.6, 30.8, 0], [10, 31.6, 0], [10.2, 30.6, .75]]) { C(x, y + .4, z, .45, .32, .8, 0xc8b080, 7); } K.takista(9.3, 0, 29.5, 11.2, 1.4, 32.1);
        K.tegu({ id: 'kott', x: 8.6, z: 30.8, r: 1.3, label: 'Tõsta viljakotti', fn() { const g = G(); g.fx('ow'); g.say(g.P, K.pick(['AI selg', 'viiskümmend kilo häbi', 'kott jäi, mina ka']), 2.4); } });
        C(-4.8, .55, 33, .35, .28, 1.1, PUIT); C(-4.8, 1.4, 33, .04, .04, .7, TUME); K.ring(-4.8, 33, .4, 0, 1.2);
        K.tegu({ id: 'voi', x: -3.7, z: 33, r: 1.3, label: 'Tambi võid', fn() { const g = G(), s = K.o; g.fx('milk'); s.voi = (s.voi || 0) + 1; g.say(g.P, s.voi < 3 ? K.pick(['veel on koor', 'käsi väsib, koor mitte']) : 'VÕI. ma tegin võid', 2.4); if (s.voi == 3) g.add(30, 'tegid võid'); } });
        B(1.4, .5, 19.2, 2.6, 1.3, 21.4, SIN, true); for (const x of [1.15, 2.85]) { const m = K.mesh(new T.CylinderGeometry(.7, .7, .35, 12), c(0x1e1e20), x, .7, 21.8); m.rotation.z = H2; const n = K.mesh(new T.CylinderGeometry(.4, .4, .25, 10), c(0x1e1e20), x, .4, 19.6); n.rotation.z = H2; } B(1.75, .72, 21.55, 2.25, .82, 22.05, RAUD); B(1.75, .82, 21.45, 2.25, 1.3, 21.55, RAUD); B(1.96, 0, 21.75, 2.04, .72, 21.85, RAUD); K.iste(2, 21.8, PI, { h: .82 });
        const mari = K.inimene({ x: -2.4, z: 36, a: PI - .6, pose: 'seisab', nimi: 'Leida', look: { age: 66, woman: true, hair: 0xd8d0c4, top: ROHE, skin: 0xecc4a4 }, jutt: ['vaata, käega katsuda ainult kergelt', 'vanasti tehti kõik käsitsi', 'võid võid teha ise'] });
        silt('VILJA TEE\nkünd, külv, peks, leib', x0 + .2, 2.6, 26, 3.4, 1.1, H2, { bg: '#2f4a30', fg: '#fff' });
      } },
      leib: { h: 3.2, tee(K) {
        const { c, B, P, C, silt } = abid(K), G = () => K.G, x0 = -20, x1 = -12, z0 = 0, z1 = 9, H = 3.2;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x9a6a3e); for (let x = x0 + .4; x < x1; x += .4) B(x, 0, z0, x + .015, .006, z1, 0x6e4828);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, H, e, 0xf0e8d8, true);
        B(x0, H, z0, x1, H + .1, z1, PUIT); for (let z = 1.5; z < z1; z += 2.5) B(x0, H - .2, z - .1, x1, H, z + .1, TUME); C(-16, 2.85, 4.5, .35, .12, .25, 0xfff0c0); K.valgus(-16, 2.6, 4.5, 0xffd8a0, 8, 10);
        K.uks(x0 + .08, 4, H2, { to: null, label: 'Mine õue', w: 1.3 }); B(x0, 0, 3.3, x0 + .04, 2.4, 4.7, TUME);
        B(-14.4, 0, 6.4, -12, 2.2, 9, 0xf4f0e6, true); B(-13.8, 2.2, 7, -12.6, H, 8.4, 0xf4f0e6); B(-14.44, .75, 7, -14.4, 1.55, 8.2, 0x1a1412); B(-14.6, .65, 6.9, -14.4, .75, 8.3, TELLIS);
        const tuli = K.lahti(K.mesh(new T.ConeGeometry(.22, .45, 6), c(0xff8a20, { emissive: 0xff6a00 }), -14.42, 1, 7.6)); K.tick((dt, t) => { tuli.scale.set(1, .8 + Math.sin(t * 7) * .1, 1); });
        B(-17.2, .78, 7.2, -15.4, .86, 8.4, PUIT, true); for (const x of [-17.1, -15.5]) for (const z of [7.3, 8.3]) B(x - .05, 0, z - .05, x + .05, .78, z + .05, TUME); B(-16.8, .86, 7.5, -15.9, 1.02, 8.1, 0x6a4a30); B(-16.7, 1.02, 7.6, -16, 1.06, 8, 0xd8c8a8);
        C(-19.2, .4, 8.2, .4, .34, .8, 0xc8b080, 8); C(-19.2, .84, 8.2, .3, .28, .08, VALGE, 8); K.ring(-19.2, 8.2, .42, 0, 1);
        for (let i = 0; i < 4; i++) { const m = K.mesh(new T.SphereGeometry(.2, 8, 5), c(0x5a3418), -18.8 + i * .55, 1.56, .4); m.scale.set(1, .55, 1.6); } B(-19.2, 1.4, .05, -16.8, 1.46, .7, TUME);
        const pats = K.lahti(K.mesh(new T.SphereGeometry(.24, 8, 5), c(0x6a3c1a), -16.3, 1.1, 7.8)); pats.scale.set(1.5, .6, 1); pats.visible = false;
        let olek = 0, aeg = 0; K.tick(dt => { if (olek == 2 && (aeg -= dt) <= 0) { olek = 3; const g = G(); g.toast('leib on valmis'); g.fx('clank'); } });
        const eit = K.inimene({ x: -18, z: 6.4, a: H2 + .4, pose: 'tootab', nimi: 'Alma', look: { age: 72, woman: true, hair: 0xd8d4cc, top: 0x8a3a30, skin: 0xecc4a4 }, jutt: ['taigen tahab kätt', 'leib ei salli kiirustamist', 'mina olen nelikümmend aastat küpsetanud', 'käed pesta, poiss'] });
        K.tegu({ id: 'tainas', x: -16.3, z: 6.4, r: 1.2, on: () => olek == 0, label: 'Sõtku leivatainast', fn() { olek = 1; pats.visible = true; const g = G(); g.fx('pick'); g.say(eit, K.pick(['nii, veel, tugevamini', 'sina sõtkud nagu kass', 'tubli, käed jäid külge']), 2.6); } });
        K.tegu({ id: 'ahju', x: -15.3, z: 7.2, r: 1.2, on: () => olek == 1, label: 'Pane leib ahju', fn() { olek = 2; aeg = 6; pats.visible = false; const g = G(); g.fx('sizzle'); g.say(eit, 'nüüd oota, ära piilu', 2.6); } });
        K.tegu({ id: 'piilu', x: -15.3, z: 7.2, r: 1.2, on: () => olek == 2, label: 'Piilu ahju', fn() { G().say(eit, 'ÄRA PIILU', 2); } });
        K.tegu({ id: 'valja', x: -15.3, z: 7.2, r: 1.2, on: () => olek == 3, label: 'Võta leib ahjust', fn() { olek = 4; pats.visible = true; const g = G(); g.fx('pick'); g.say(g.P, 'lõhnab nagu lapsepõlv', 2.4); if (!K.o.leib) { K.o.leib = 1; g.add(50, 'küpsetasid leiva'); } } });
        K.tegu({ id: 'soo', x: -16.3, z: 6.4, r: 1.2, on: () => olek == 4, label: 'Söö soe leib ära', fn() { olek = 0; pats.visible = false; const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['terve päts, üksi', 'või puudu, muidu ideaal', 'koorik krõbises kuni Tartuni']), 2.6); } });
        K.tegu({ id: 'jahu', x: -18.3, z: 8, r: 1.4, label: 'Puhu jahu', fn() { const g = G(), [X, Z] = K.linna(-19, 8.1); g.puff(new T.Vector3(X, g.P.p.y + 1.2, Z), 30, 0xffffff, { sp: 1, up: .8, s: .08, life: 1.4, grow: 2 }); g.say(eit, 'KÕIK KOHAD JAHUSED', 2.4); } });
        for (const x of [-18.4, -14.2]) { B(x - .8, .42, 2.2, x + .8, .49, 2.65, PUIT); for (const e of [-.65, .65]) B(x + e - .04, 0, 2.25, x + e + .04, .42, 2.6, TUME); K.takista(x - .8, 0, 2.2, x + .8, .5, 2.65); K.iste(x, 2.42, 0, { h: .49 }); }
        silt('LEIVATUBA\nsõtku, küpseta, söö', -16, 2.4, z1 - .03, 3, .9, PI, { bg: '#4a3424', fg: '#fff' });
      } },
      sepikoda: { h: 3, tee(K) {
        const { c, B, C, silt } = abid(K), G = () => K.G, x0 = -49.3, x1 = -42.7, z0 = 5.2, z1 = 10.8;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x5a5048);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 3, e, 0x6a625a, true);
        B(x0, 3, z0, x1, 3.1, z1, TUME); C(-45.5, 2.7, 8, .25, .1, .2, 0xffd080); K.valgus(-45.5, 2.4, 8, 0xffd0a0, 6, 8); K.valgus(-48.4, 1.4, 6.4, 0xff7a20, 5, 5);
        K.uks(x1 - .08, 8, -H2, { to: null, label: 'Mine õue', w: 1.3 }); B(x1 - .04, 0, 7.3, x1, 2.3, 8.7, PUIT);
        B(x0, 0, z0, -47.7, .85, 7.2, TELLIS, true); B(-49.1, .85, 5.4, -48, .9, 6.9, 0x201a18); B(x0, 1.9, z0, -47.8, 3, 7.1, 0x3a3430);
        const soed = []; for (let i = 0; i < 6; i++) soed.push(K.lahti(K.mesh(new T.ConeGeometry(.14, .3, 5), c(0xff7a18, { emissive: 0xff5a00 }), -48.9 + (i % 3) * .35, 1, 5.8 + (i / 3 | 0) * .5)));
        let kuum = 0; K.tick((dt, t) => { kuum = Math.max(0, kuum - dt * .4); soed.forEach((m, i) => m.scale.setScalar(.6 + kuum + Math.sin(t * 6 + i) * .12)); });
        K.tegu({ id: 'loots', x: -47, z: 6.2, r: 1.1, label: 'Puhu lõõtsa', fn() { kuum = 1.6; const g = G(); g.fx('swing'); g.say(g.P, K.pick(['ässi jälle leegid', 'kulmud läksid', 'tuli on rahul']), 2.2); } });
        C(-46.3, .3, 9, .35, .3, .6, PUIT); B(-46.6, .6, 8.8, -46, .85, 9.2, RAUD); B(-46, .72, 8.93, -45.7, .84, 9.07, RAUD); K.ring(-46.3, 9, .42, 0, .9);
        let lood = 0; K.tegu({ id: 'taon', x: -45.4, z: 9, r: 1.2, label: 'Löö haamriga alasile', fn() { const g = G(); g.fx('clank'); const [X, Z] = K.linna(-46.3, 9); g.puff(new T.Vector3(X, g.P.p.y + 1, Z), 10, 0xffb030, { sp: 2, up: 1.6, s: .04, life: .5 }); lood++; g.say(g.P, lood % 5 ? ['KÕLL', 'KÕLKS', 'KLÕNN', 'natuke viltu'][lood % 5 - 1] : 'hobuseraud valmis, hobune puudu', 2); if (lood == 5 && !K.o.raud) { K.o.raud = 1; g.add(40, 'tagusid hobuseraua'); } } });
        B(-45.6, 0, 5.2, -43.2, .9, 5.9, PUIT, true); for (let x = -45.4; x < -43.3; x += .4) { B(x, 1.3, 5.22, x + .06, 2, 5.28, RAUD); B(x - .07, 1.85, 5.22, x + .13, 2, 5.3, RAUD); }
        C(-48.6, .45, 10.2, .4, .4, .9, PUIT); C(-48.6, .91, 10.2, .34, .34, .02, 0x3a5a70); K.ring(-48.6, 10.2, .42, 0, 1);
        K.tegu({ id: 'vesi', x: -47.7, z: 10, r: 1, label: 'Kasta raud vette', fn() { const g = G(); g.fx('sizzle'); g.say(g.P, K.pick(['TSSSS', 'vesi kees, nina ka']), 2); } });
        const sepp = K.inimene({ x: -44.6, z: 9.8, a: -2.2, pose: 'seisab', nimi: 'sepp Arvi', look: { age: 55, hair: 0x2a1c14, beard: true, top: 0x5a3a24, skin: 0xd9a27c }, jutt: ['taon kui raud on kuum', 'sinu löök on nagu pai', 'sõrmed eemale'] });
      } },
      veski: { h: 3, tee(K) {
        const { c, B, C, silt } = abid(K), G = () => K.G, x0 = -48.6, x1 = -43.4, z0 = -30.6, z1 = -25.4;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, PUIT);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) { B(a, 0, b, d, 3, e, 0x9a7248, true); } for (let x = x0 + .5; x < x1; x += .5) { B(x, 0, z0, x + .03, 3, z0 + .02, TUME); B(x, 0, z1 - .02, x + .03, 3, z1, TUME); }
        B(x0, 3, z0, x1, 3.1, z1, TUME); K.valgus(-45.5, 2.6, -28, 0xffe0b0, 6, 8); C(-45.5, 2.85, -28, .2, .1, .15, 0xfff0c0);
        K.uks(x1 - .08, -28, -H2, { to: null, label: 'Mine õue', w: 1.3 }); B(x1 - .04, 0, -28.7, x1, 2.3, -27.3, TUME);
        C(-47, .35, -28, .9, .9, .7, PUIT, 12); C(-47, .8, -28, .75, .75, .22, 0x8a8880, 14); K.ring(-47, -28, .95, 0, 1); const kivi2 = new T.Group(); kivi2.position.set(-47, 1.04, -28); kivi2.add(new T.Mesh(new T.CylinderGeometry(.75, .75, .24, 14), c(0x9a968c))); const pide = new T.Mesh(new T.BoxGeometry(1.2, .08, .14), c(TUME)); pide.position.y = .16; kivi2.add(pide); K.g.add(K.lahti(kivi2)); C(-47, 2.05, -28, .09, .09, 1.9, TUME);
        let v = 0, jahu = 0; const hunnik = K.lahti(K.mesh(new T.ConeGeometry(.35, .4, 8), c(VALGE), -46, .2, -26.4)); hunnik.scale.setScalar(.2); K.tick(dt => { kivi2.rotation.y += v * dt; v = Math.max(0, v - dt * 1.2); hunnik.scale.setScalar(.2 + Math.min(jahu, 5) * .25); });
        K.tegu({ id: 'jahvata', x: -45.6, z: -28, r: 1.3, label: 'Aja veskikivi ringi', fn() { const g = G(); v = 3; jahu++; g.fx('clank'); g.say(g.P, jahu % 4 ? K.pick(['jahu tuleb', 'käsi läheb ringi, pea ka', 'mölder, mine magama']) : 'terve kott, leivatuba ootab', 2.4); if (jahu == 4 && !K.o.jahu) { K.o.jahu = 1; g.add(30, 'jahvatasid koti jahu'); } } });
        for (const [x, z] of [[-48, -30], [-47.2, -30.1], [-48.1, -26]]) C(x, .4, z, .4, .3, .8, 0xc8b080, 7); K.takista(-48.6, 0, -30.6, -46.8, .9, -29.6);
        silt('MÖLDER ON LÕUNAL', -46, 2.3, z0 + .04, 2.4, .45, 0, { bg: '#4a3424', fg: '#fff' });
      } }
    }
  });
}
