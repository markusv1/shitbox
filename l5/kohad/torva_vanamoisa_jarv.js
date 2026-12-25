// Tõrva Vanamõisa järv: the beach on the east shore with the pier and the tall four-storey diving tower one can jump from. Frame: the shore line, +z west into the lake, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 72156, Z0 = 156556, VESI = 46.0;
  const PU = 0xa8804e, TU = 0x54381f, VA = 0xf4f2ea, PN = 0xc0392b, SI = 0x2a5f8a, KO = 0xe8c030, MU = 0x2c3036;
  const maa = (K, x, z) => World.ground(...K.linna(x, z)) - World.ground(X0, Z0);
  const torn = (K, vy, taie) => {
    const b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    for (const x of [-3, 3]) for (const z of [23, 27]) b(x - .14, vy - 2, z - .14, x + .14, vy + 12.2, z + .14, MU, !!taie);
    [3, 5.5, 8, 11].forEach((h, i) => { const y = vy + h; b(-3.2, y - .16, 22.8, 3.2, y, 27.2, PU); b(-1, y - .12, 27.2, 1, y, 28.6, i == 3 ? PN : SI); for (const x of [-3.2, 3.12]) b(x, y + .9, 22.8, x + .08, y + 1, 27.2, VA); b(-3.2, y + .9, 22.8, 3.2, y + 1, 22.88, VA); });
    for (const x of [-3, 3]) b(x - .08, vy + 12.2, 24.9, x + .08, vy + 14, 25.1, MU);
    for (const x of [-3, 3]) b(x - .35, vy + 13.8, 24.8, x + .35, vy + 14.1, 25.2, KO);
  };
  Koht({
    id: 'torva_vanamoisa_jarv', nimi: 'Vanamõisa järv', x: X0, z: Z0, a: -H2, r: 45, kaugus: 450, jata: true, takso: [72174.7, 156547.6, -2.72],
    valis(K) {
      const g = () => K.G, o = K.o, vy = VESI - World.ground(X0, Z0), dy = vy + .35, b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      { const q = []; for (let x = -14; x < 14; x += 4) for (let z = -5; z < 5; z += 2) { const p = (u, v) => [u, maa(K, u, v) + .05, v], a = p(x, z + 2), c = p(x + 4, z + 2), d = p(x + 4, z), e = p(x, z); q.push(...a, ...c, ...d, ...a, ...d, ...e); }
        const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(q, 3)); G.computeVertexNormals(); K.mesh(G, K.mat(0xdcc690)); }
      const d0 = maa(K, 0, 1) + .05, ram = (x, z) => d0 + (dy - d0) * Math.min(1, Math.max(0, (z - 1) / 7));
      for (let z = 1; z < 23; z += .7) b(-1.3, ram(0, z + .3) - .1, z, 1.3, ram(0, z + .3), z + .64, z % 1.4 < .7 ? PU : 0x8a6238);
      b(-4, dy - .1, 21.5, -1.3, dy, 28, PU); b(1.3, dy - .1, 21.5, 4, dy, 28, PU); b(-1.3, dy - .1, 23, 1.3, dy, 28, PU);
      K.pind(-1.3, 1, 1.3, 8, ram); K.pind(-1.3, 8, 1.3, 23, dy); K.pind(-4, 21.5, 4, 28, dy);
      for (let z = 6; z <= 21; z += 3.5) for (const x of [-1.25, 1.25]) b(x - .08, vy - 2, z - .08, x + .08, ram(x, z) + .9, z + .08, TU);
      for (const [x0, z0, x1, z1] of [[1.2, 6, 1.3, 21.5], [-1.3, 6, -1.2, 21.5], [-4, 21.5, -1.3, 21.6], [1.3, 21.5, 4, 21.6], [-4, 21.5, -3.9, 28], [3.9, 21.5, 4, 28], [-4, 27.9, 4, 28]]) { b(x0, ram(0, z0) + .8, z0, x1, ram(0, z0) + .9, z1, TU); K.takista(x0, vy - .5, z0, x1, ram(0, z1) + 1, z1); }
      torn(K, vy, 1);
      { const s = K.silt('HÜPPETORN\n3 · 5 · 8 · 11 m', 2.6, .9, { bg: '#2a5f8a' }); s.position.set(0, vy + 2.1, 22.75); s.rotation.y = PI; }
      let hype = null;
      const pane = (s, x, y, z) => { const [X, Z] = K.linna(x, z); s.x = X; s.y = K.raam.y + y; s.z = Z; };
      const kuivale = () => { const G = g(), s = G.P.sc; hype = null; if (!s) return; G.P.sc = null; G.P.p.set(s.out[0], s.out[1], s.out[2]); G.P.v.set(0, 0, 0); };
      const hyppa = (h, x, z) => () => { const G = g(), [ox, oz] = K.linna(x, z); const s = { x: 0, y: 0, z: 0, face: PI, cam: [H2 - .55, .2, 17], out: [ox, K.raam.y + dy, oz, H2], pose: m => { const k = hype?.k || 0; m.body.rotation.x = k; for (const [a, i] of [[m.armL, 1], [m.armR, -1]]) a.rotation.set(k ? -3 : 0, 0, i * .25); } }; hype = { s, h, t: 0, k: 0 }; pane(s, 0, vy + h, 25); G.P.sc = s; G.say(G.P, h > 8 ? 'ai. siit on kõrge' : 'no lähme', 1.6); };
      K.tick((dt) => {
        if (!hype) return; const G = g(), s = hype.s; if (G.P.sc !== s) { hype = null; return; } const t = hype.t += dt, h = hype.h, lend = .5 + h * .09;
        if (t < 1.8) pane(s, 0, vy + h, 25 + t * 1.9);
        else if (t < 1.8 + lend) { const k = (t - 1.8) / lend; hype.k = k * PI * .85; pane(s, 0, vy + h * (1 - k * k) + Math.sin(k * PI) * .8 - .6 * k, 28.4 + k * 2.6); }
        else if (t < 1.8 + lend + 4) { if (!hype.vees) { hype.vees = 1; G.fx?.('splash'); G.say(G.P, h > 8 ? 'PLARTS. kõik valus' : 'PLARTS', 1.8); } hype.k = H2; const u = (t - 1.8 - lend) / 4; pane(s, u * 5.5, vy - .1 + Math.sin(t * 6) * .05, 31 - u * 6); s.face = PI - u * 1.4; }
        else { const n = h; kuivale(); G.say(G.P, K.pick(['uuesti. või mitte', 'püksid jäid jalga, võit', 'vesi on märg ja külm']), 2.4); if (!o['h' + n]) { o['h' + n] = 1; G.add(n > 8 ? 200 : 80, `hüppasid Tõrva tornist ${n} meetrilt`); } }
      });
      for (const [h, x, z, id] of [[3, -2.6, 22.4, 'madal'], [11, 2.6, 22.4, 'kyrge']]) K.tegu({ id, x, z, y: dy, r: 1.3, label: `Hüppa ${h} meetrilt`, on: () => !g().P.sc, fn: hyppa(h, x, z) });
      K.tegu({ id: 'vette', sc: 1, x: 0, z: 27, y: vy, r: 40, label: 'Aitab küll', on: () => !!hype, fn: kuivale });
      K.inimene({ x: -2.8, z: 26, y: dy, a: PI, nimi: 'hüppaja Rasmus', pose: 'seisab', jutt: ['ülemiselt hüppab ainult loll. olen hüpanud', 'vaata alla, siis ära vaata', 'kõhuplärts loeb ka', 'vesi on viisteist kraadi, vähemalt tunde järgi'], look: { top: 0xd89a30, hair: 0xd8b060, age: 23 } });
      K.tegu({ id: 'jalad', x: 2.8, z: 26.6, y: dy, r: 1.2, label: 'Katsu vett', fn: () => g().say(g().P, K.pick(['külm. väga aus järv', 'varbad on läinud', 'saunast tulles oleks paras']), 2.4) });
      { const x = -10, z = -3, y = maa(K, x, z); for (const [x0, z0, x1, z1] of [[x - 1, z - 1, x - .9, z + 1], [x + .9, z - 1, x + 1, z + 1], [x - 1, z - 1, x + 1, z - .9]]) b(x0, y - .2, z0, x1, y + 2.1, z1, SI, true); b(x - 1.1, y + 2.1, z - 1.1, x + 1.1, y + 2.25, z + 1.1, VA);
        K.tegu({ id: 'kabiin', x, z: z + 1.5, y: maa(K, x, z + 1.5), r: 1.2, label: 'Vaheta püksid', fn: () => { g().say(g().P, K.pick(['triibulised jälle', 'keegi ei vaadanud. vist', 'tagurpidi, aga ujub']), 2.4); if (!o.puksid) { o.puksid = 1; g().add(20, 'vahetasid järve ääres püksid'); } } }); }
      for (const x of [-6, 7, 11]) { const y = maa(K, x, -3.5); K.asi('pink', x, -3.5, 0, { y }); K.iste(x, -3.5, 0, { h: .45, y }); }
      { const s = K.silt('VANAMÕISA JÄRV', 3, .7, { bg: '#2a5f8a' }), t = K.silt('VANAMÕISA JÄRV', 3, .7, { bg: '#2a5f8a' }), y = maa(K, 4.5, -6); for (const x of [3.1, 5.9]) b(x - .07, y - .4, -6.07, x + .07, y + 2.2, -5.93, TU, true); s.position.set(4.5, y + 2, -5.9); t.position.set(4.5, y + 2, -6.1); t.rotation.y = PI; }
      { const x = 8, z = 1, y = maa(K, x, z); b(x - .55, y, z - 1, x + .55, y + .1, z + 1, PN); K.tegu({ id: 'paikest', x, z: z - 1.6, y: maa(K, x, z - 1.6), r: 1.2, label: 'Uuri rätikut', fn: () => g().say(g().P, K.pick(['kellegi oma. jätan', 'märg ja liivane', 'siin magas keegi terve päeva']), 2.2) }); }
    },
    kauge(K) { torn(K, VESI - World.ground(X0, Z0), 0); }
  });
}
