// Holstre-Polli sports centre in the Viisuküla woods (the sports hall itself is generated): a lookout tower of 25 m, the ski start gate with ski racks, a disc golf basket and signs. Frame: by the hall's north-west door, city axes.
{
  const T = THREE, PI = Math.PI;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, p, q, r, s) => {
      if (s) { const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2]; if ((uy * vz - uz * vy) * (p[0] - s[0]) + (uz * vx - ux * vz) * (p[1] - s[1]) + (ux * vy - uy * vx) * (p[2] - s[2]) < 0) [q, r] = [r, q]; }
      let l = B.get(c); if (!l) B.set(c, l = []); l.push(...p, ...q, ...r);
    };
    const nel = (c, p, q, r, t, s) => { kolm(c, p, q, r, s); kolm(c, p, r, t, s); };
    return {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { const s = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], s); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], s); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], s); nel(c, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], s); nel(c, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], s); },
      koonus(c, x, y, z, r, h, n = 8, a0 = PI / n) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2; kolm(c, [x + Math.sin(a) * r, y, z + Math.cos(a) * r], [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [x, y + h, z], [x, y, z]); } },
      lopp() { for (const [c, l] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(l.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } }
    };
  };

  Koht({
    id: 'holstre_polli', nimi: 'Holstre-Polli spordikeskus', x: 55612, z: 126505, a: 0, r: 40, kaugus: 450, etak: [], takso: [55626.4, 126520.6, 1.2],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, P = Pliiats(K);
      const loc = (X, Z) => { const [x0, z0] = K.linna(0, 0), [ax, az] = K.linna(1, 0), [bx, bz] = K.linna(0, 1); return [(X - x0) * (ax - x0) + (Z - z0) * (az - z0), (X - x0) * (bx - x0) + (Z - z0) * (bz - z0)]; };
      const tegu = (id, x, z, label, fn, r = 1.5, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const silt = (text, w, h, x, y, z, a, bg = '#e8dfc4', fg = '#2a2620') => { const m = K.silt(text, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; };
      const post = (text, w, x, z, a, bg, fg) => { const y = maa(x, z); for (const i of [-w / 2 + .1, w / 2 - .1]) P.kast(0x54402c, x + i * Math.cos(a) - .05, y - .3, z - i * Math.sin(a) - .05, x + i * Math.cos(a) + .05, y + 1.7, z - i * Math.sin(a) + .05); silt(text, w, .55, x + Math.sin(a) * .08, y + 1.5, z + Math.cos(a) * .08, a, bg, fg); K.ring(x, z, .25, y - 1, y + 2); };
      const PUU = 0x8a6840, TUME = 0x54402a, PUNA = 0xc83a30;
      { const x = -18, z = -20, y = maa(x, z); for (const i of [-1, 1]) for (const j of [-1, 1]) { const a = [x + i * 2.6, y - 1, z + j * 2.6], b = [x + i * 1.6, y + 25, z + j * 1.6]; for (let k = 0; k < 2; k++) { const d = k ? [0, 0, .13] : [.13, 0, 0]; for (const e of [-1, 1]) { const q = p => [p[0] + d[0] * e, p[1], p[2] + d[2] * e]; const f = [d[2], 0, d[0]]; P.nel(TUME, [a[0] + d[0] * e - f[0], a[1], a[2] + d[2] * e - f[2]], [a[0] + d[0] * e + f[0], a[1], a[2] + d[2] * e + f[2]], [b[0] + d[0] * e + f[0], b[1], b[2] + d[2] * e + f[2]], [b[0] + d[0] * e - f[0], b[1], b[2] + d[2] * e - f[2]], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]); } } }
        for (let h = 4; h <= 20; h += 4) { const e = 2.6 - h / 25; P.kast(PUU, x - e, y + h, z - e, x + e, y + h + .15, z + e); }
        P.kast(PUU, x - 2.2, y + 23, z - 2.2, x + 2.2, y + 23.2, z + 2.2); for (const s of [-1, 1]) { P.kast(PUU, x - 2.2, y + 24.1, z + s * 2.2 - .07, x + 2.2, y + 24.25, z + s * 2.2 + .07); P.kast(PUU, x + s * 2.2 - .07, y + 24.1, z - 2.2, x + s * 2.2 + .07, y + 24.25, z + 2.2); }
        P.koonus(0x3a4a34, x, y + 26.2, z, 2.9, 2, 4); for (const i of [-1.7, 1.7]) for (const j of [-1.7, 1.7]) P.kast(TUME, x + i - .08, y + 23, z + j - .08, x + i + .08, y + 26.3, z + j + .08);
        for (const i of [-2.5, 2.5]) for (const j of [-2.5, 2.5]) K.ring(x + i, z + j, .25, y - 1, y + 4);
        tegu('torni', x, z + 3.6, 'Roni torni', () => { const g = G(); if (g.P.sc) return; const c = g.koht?.(K, x, z + 1.4, 0, y + 23.2); if (!c) return; const tagasi = g.koht(K, x, z + 3.6, PI, y); g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI, .25, 6], out: [tagasi.x, tagasi.y, tagasi.z, tagasi.face], torn: 1, pose: () => {} }; g.say(g.P, K.pick(['Viljandi paistab! vist', 'puud. palju puid', 'jalad värisevad']), 3); if (!o.torn) { o.torn = 1; g.add(90, 'ronisid 25 meetri kõrgusele'); } });
        K.tegu({ id: 'alla', x, z: z + 1.4, y: y + 23.2, r: 3, sc: 1, on: () => !!G()?.P?.sc?.torn, label: 'Tule alla', fn: () => { const g = G(), q = g.P.sc; if (!q?.torn) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1] + .05, q.out[2]); g.P.face = q.out[3]; g.P.v?.set(0, 0, 0); } }); }
      { const x = -2, z = -18, y = maa(x, z); for (const i of [-3, 3]) { const h = maa(x + i, z); P.kast(PUNA, x + i - .15, h - .5, z - .15, x + i + .15, y + 3.4, z + .15); K.ring(x + i, z, .25, h - 1, h + 3); } silt('START  ·  FINIŠ', 6, .7, x, y + 3.1, z + .18, 0, '#c83a30', '#ffffff'); silt('START  ·  FINIŠ', 6, .7, x, y + 3.1, z - .18, PI, '#c83a30', '#ffffff');
        tegu('sprint', x, z + 1.5, 'Tee stardisööst', () => { const g = G(), n = o.sprint = (o.sprint || 0) + 1; g.say(g.P, ['lund pole, jooksen niisama', 'HOPP HOPP HOPP', 'finiš! kopsud jäid starti'][(n - 1) % 3], 2.4); if (n == 3) g.add(70, 'tegid kolm sööstu'); });
        const r = maa(5, -16); P.kast(TUME, 4, r + .9, -16.1, 7, r + 1, -15.9); for (const i of [4, 7]) P.kast(TUME, i - .06, r - .3, -16.06, i + .06, r + 1, -15.94); for (let k = 0; k < 9; k++) P.kast([PUNA, 0x2a6ab0, 0xe8c030][k % 3], 4.2 + k * .32, r, -16.2, 4.28 + k * .32, r + 2, -16.14); K.takista(3.9, r - 1, -16.3, 7.1, r + 1.2, -15.8);
        tegu('suusk', 5.5, -14.8, 'Katsu suuski', () => { const g = G(); g.say(g.P, K.pick(['määrimata', 'üks on teisest pikem', 'laenutus on sees']), 2.4); });
        K.inimene({ x: 2.5, z: -15, y: maa(2.5, -15), a: -.4, nimi: 'treener Sirje', pose: 'seisab', jutt: ['põlved kõveraks!', 'lumi tuleb. kunagi', 'torn on kakskümmend viis meetrit', 'saun on pärast trenni, mitte enne'], look: { female: 1, age: 45, hair: 0xc8a050, top: 0x2a6ab0 } }); }
      { const x = 12, z = -22, y = maa(x, z); P.kast(0x9a9a9e, x - .05, y - .3, z - .05, x + .05, y + 1.5, z + .05); for (const [h, r] of [[.75, .35], [1.45, .3]]) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.kast(h > 1 ? 0xe8c030 : 0x9a9a9e, x + Math.sin(a) * r - .05, y + h, z + Math.cos(a) * r - .05, x + Math.sin(a) * r + .05, y + h + .08, z + Math.cos(a) * r + .05); } K.ring(x, z, .4, y - 1, y + 1.6);
        const k = K.mesh(new T.CylinderGeometry(.14, .14, .04, 10), K.mat(0x40c060), 0, -20, 0); K.lahti(k); let t0 = 0;
        K.tick(dt => { if (!t0) return; t0 = Math.min(1, t0 + dt * .8); const zz = -13 + (z + 13) * t0, xx = 9 + (x - 9) * t0; k.position.set(xx, maa(9, -13) + 1.2 + Math.sin(t0 * PI) * 2, zz); if (t0 >= 1) { k.position.y = -20; t0 = 0; } });
        tegu('ketas', 9, -12, 'Viska ketast', () => { const g = G(); if (t0) return; t0 = .01; const n = o.ketas = (o.ketas || 0) + 1; g.hiljem?.(1.3, () => g.toast(n % 3 ? K.pick(['puu!', 'mööda', 'kadus võssa']) : 'KORVI!')); if (n == 3) g.add(80, 'viskasid ketta korvi'); }); }
      post('HOLSTRE-POLLI\nspordikeskus', 2.6, 12, 5, .4, '#1c5a3a', '#ffffff');
      P.lopp();
    },
    tapp: []
  });
}
