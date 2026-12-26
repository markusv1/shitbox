// Viitna Pikkjärv: the clear lake among pines by the old tavern; a sandy north shore with a plank jetty, a changing cabin, tents, a camp fire and a sign. Frame: +z south into the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const H = K => {
    const W = K.G?.W, G = () => K.G, m = c => typeof c == 'number' ? K.mat(c) : c;
    return {
      G, m,
      maa: (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0,
      B: (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, m(c), s),
      F(list, c) { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, m(c)); },
      say: (t, s = 2.4) => G().say(G().P, t, s),
      once(k, n, t) { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } }
    };
  };
  Koht({
    id: 'viitna_jarv', nimi: 'Viitna Pikkjärv', x: 72008, z: -3760, a: 0, r: 40, kaugus: 300, takso: [72010, -3844, 1.54], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa, say, G } = h, PU = 0x9a7a52, TU = 0x5a4432;
      // where the water begins and how high it stands
      // the game's water stands 1.4 above the ground of each point: the deck stays over that, or walking it counts as wading
      const W = K.G?.W, marg = z => W?.mask?.(...K.linna(0, z)) == 2; let zv = 0; while (zv < 30 && !marg(zv)) zv += .5;
      const vesi = maa(0, 45) + 1.5, dk = vesi + .35, z1 = zv + 13, tekk = z => Math.max(dk, maa(0, z) + 1.2), ramp = z => { if (z >= zv - .5) return tekk(z); const u = Math.max(0, (z - zv + 5) / 4.5); return maa(0, z) + .05 + (tekk(zv) - maa(0, z) - .05) * u; };
      for (let z = zv - 5; z < z1; z += .5) { const y = ramp(z + .25); B(-.9, y - .08, z, .9, y, z + .46, PU); }
      for (let z = zv; z <= z1; z += 3) for (const x of [-.8, .8]) B(x - .08, maa(x, z) - .3, z - .08, x + .08, ramp(z) - .03, z + .08, TU);
      K.pind(-.95, zv - 5, .95, z1, (x, z) => ramp(z));
      B(-.95, dk + .5, z1 - .1, .95, ramp(z1) + .7, z1, TU); for (const x of [-.95, .87]) B(x, maa(x, z1) - .3, z1 - .1, x + .08, ramp(z1) + .7, z1, TU); K.takista(-1.1, maa(0, z1) - 2, z1 - .1, 1.1, ramp(z1) + 1.5, z1 + .2);
      K.tegu({ id: 'vette', x: 0, z: z1 - .8, y: ramp(z1 - .8), r: 1.4, label: 'Katsu vett', fn: () => { say(K.pick(['jääkülm!', 'selge, näen varbaid', 'detsember, vend'])); h.once('vesi', 20, 'katsusid Viitna vett'); } });
      // the changing cabin
      { const x = -7, z = zv - 6, y = maa(x, z); for (const [a, b, c, d] of [[-1, -1, -.85, 1], [.85, -1, 1, 1], [-1, -1, 1, -.85]]) B(x + a, y - .3, z + b, x + c, y + 2, z + d, 0x3f6a86, true); B(x - 1.1, y + 2.2, z - 1.1, x + 1.1, y + 2.3, z + 1.1, 0x8a8478); for (const u of [-.9, .9]) B(x + u - .05, y + 1.9, z + .85, x + u + .05, y + 2.2, z + .95, TU);
        K.tegu({ id: 'riided', x, z: z + 1.6, y: maa(x, z + 1.6), r: 1.3, label: 'Vaheta püksid', fn: () => say(K.pick(['keegi ei näinud', 'liiv igal pool', 'ujukad jäid koju'])) }); }
      // tents on the slope and the fire
      for (const [x, z, c] of [[8, zv - 8, 0x3f7a4a], [13, zv - 6, 0xd8702a]]) { const y = maa(x, z), a = [x - 1.1, y, z - 1.3], b = [x + 1.1, y, z - 1.3], c1 = [x + 1.1, y, z + 1.3], d = [x - 1.1, y, z + 1.3], e = [x, y + 1.3, z - 1.3], f = [x, y + 1.3, z + 1.3]; F([[a, d, f, e], [c1, b, e, f], [b, a, e], [d, c1, f]], c); B(x - .35, y, z + 1.3, x + .35, y + .75, z + 1.33, 0x2a2a2e); K.takista(x - 1.1, y - .5, z - 1.3, x + 1.1, y + 1.2, z + 1.3); }
      { const x = 10.5, z = zv - 6 + 3.2, y = maa(x, z); K.tegu({ id: 'telk', x, z, y, r: 1.6, label: 'Piilu telki', fn: () => { say(K.pick(['keegi norskab', 'magamiskott ja kaks kingi', 'telgis on moosisaiad'])); h.once('telk', 15, 'piilusid telki'); } }); }
      { const x = 4.5, z = zv - 9, y = maa(x, z); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(new T.DodecahedronGeometry(.16), K.mat(0x7a766e), x + Math.sin(a) * .55, y + .08, z + Math.cos(a) * .55); } const tuli = new T.Mesh(new T.ConeGeometry(.28, .6, 6), new T.MeshBasicMaterial({ color: 0xff9a2a })); tuli.position.set(x, y + .35, z); K.g.add(tuli); K.lahti(tuli); K.tick((dt, t) => { tuli.scale.y = 1 + Math.sin(t * 6) * .15; }); K.ring(x, z, .7, y - .5, y + .6);
        for (const s of [-1, 1]) { const bx = x + s * 1.6, g = maa(bx, z); B(bx - .2, g + .36, z - .9, bx + .2, g + .44, z + .9, PU); for (const u of [-.7, .7]) B(bx - .15, g - .3, z + u - .08, bx + .15, g + .36, z + u + .08, TU); K.iste(bx, z, -s * H2, { h: .44, y: g }); }
        K.inimene({ x: x + 1.6, z: z + .6, y: maa(x + 1.6, z + .6), a: -H2, pose: 'istub', nimi: 'matkaja Ulvi', look: { top: 0xc0442c, hair: 0x8a5a2a, female: 1, age: 33 }, jutt: ['järv on siin kõige selgem', 'kõrtsist saab süüa, siit ujuda', 'telk lekib, aga vaade hea', 'ujud v või lihtsalt räägid'] }); }
      { const x = -3, z = zv - 11, y = maa(x, z); for (const u of [-.8, .8]) B(x + u - .06, y - .2, z - .06, x + u + .06, y + 1.7, z + .06, TU, true); const s = K.silt('VIITNA PIKKJÄRV', 1.9, .5, { bg: '#2e5a34', fg: '#f4eede' }); s.position.set(x, y + 1.6, z - .08); s.rotation.y = PI; const s2 = K.silt('UJU OMA VASTUTUSEL', 1.9, .4, { bg: '#f4eede', fg: '#8a2a24' }); s2.position.set(x, y + 1.1, z - .08); s2.rotation.y = PI; }
    }
  });
}
