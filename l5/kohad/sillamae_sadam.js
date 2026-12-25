// Sillamäe sadam seen from the shore outside it: a board deck with a rail, a bench, a tea kiosk and a coin spyglass; behind a port fence, far off, the portal cranes, stacks and a ship. The port itself cannot be entered. Frame: the deck, +z towards the port.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x8a6a44, MET = 0x70767c, TUME = 0x2e3236, KOLL = 0xe0a828, PU = 0xb0402c, VA = 0xecece4, OX = 170245, OZ = -4500, A = 4.05;
  const KRAANAD = [[-70, 262, KOLL, .5], [-14, 250, PU, -.4], [48, 275, KOLL, 1.1]];
  const kraana = (P, x, y, z, c, a) => {
    for (const i of [-7, 7]) for (const j of [-5, 5]) P.kast(TUME, x + i - .7, y - 3, z + j - .7, x + i + .7, y + 14, z + j + .7);
    P.kast(c, x - 8.5, y + 14, z - 6.5, x + 8.5, y + 17, z + 6.5); P.toru(c, x, y + 17, z, 3, 2.4, 14, 8); P.kast(c, x - 3.6, y + 31, z - 3.6, x + 3.6, y + 36, z + 3.6); P.kast(0x4a6478, x - 3, y + 32.5, z - 3.8, x + 3, y + 35, z - 3.6);
    const s = Math.sin(a), co = Math.cos(a), p = (d, h, w) => [x + s * d + co * w, y + h, z + co * d - s * w];
    for (const w of [-1.2, 1.2]) for (const [d0, h0, d1, h1] of [[3, 35, 34, 52]]) { P.nel(c, p(d0, h0, w - .4), p(d1, h1, w - .4), p(d1, h1 + 1.1, w - .4), p(d0, h0 + 1.6, w - .4)); P.nel(c, p(d0, h0 + 1.6, w + .4), p(d1, h1 + 1.1, w + .4), p(d1, h1, w + .4), p(d0, h0, w + .4)); P.nel(c, p(d0, h0 + 1.6, w - .4), p(d1, h1 + 1.1, w - .4), p(d1, h1 + 1.1, w + .4), p(d0, h0 + 1.6, w + .4)); }
    for (const w of [-.12, .12]) { P.nel(TUME, p(33.5, 26, w), p(33.8, 26, w), p(33.8, 52, w), p(33.5, 52, w)); P.nel(TUME, p(33.8, 26, w), p(33.5, 26, w), p(33.5, 52, w), p(33.8, 52, w)); }
    const q = p(33.6, 0, 0); P.kast([0x2a6a8a, 0x8a3a2a][c == PU ? 1 : 0], q[0] - 3, y + 22.5, q[2] - 1.4, q[0] + 3, y + 26, q[2] + 1.4);
    const t = p(-8, 0, 0); P.kast(TUME, t[0] - 2.5, y + 33, t[2] - 2.5, t[0] + 2.5, y + 36.5, t[2] + 2.5);
  };
  const kaugel = (P, y) => {
    P.kast(0x8c8a84, -82, y - 6, 240, 58, y, 310);
    for (const [x, z, c, a] of KRAANAD) kraana(P, x, y, z, c, a);
    const lx = -105, lz = 300; P.kast(0x242830, lx - 9, y - 4, lz - 38, lx + 9, y + 5, lz + 38); P.kast(PU, lx - 9.2, y - 4, lz - 38.2, lx + 9.2, y - .5, lz + 38.2); P.kast(VA, lx - 7, y + 5, lz + 22, lx + 7, y + 17, lz + 34); P.kast(TUME, lx - 2, y + 17, lz + 28, lx + 2, y + 23, lz + 32);
    for (let i = 0; i < 26; i++) { const x = 0 + (i % 7) * 7, z = 298 + (i / 14 | 0) * 4, k = i % 14 >= 7 ? 2.9 : 0; P.kast([0x8a3a2a, 0x2a5a7a, 0x3a7a4a, 0xc08030][i % 4], x, y + k, z, x + 6.4, y + k + 2.8, z + 2.9); }
  };
  Koht({
    id: 'sillamae_sadam', nimi: 'Sillamäe sadama vaatekoht', x: OX, z: OZ, a: A, r: 22, kaugus: 420, takso: [170166, -4440, 0],
    kauge(K) { const S = window.IDASK, P = S.Pliiats(K); kaugel(P, 2 - K.raam.y); P.lopp(); },
    valis(K) {
      const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
      kaugel(P, 2 - K.raam.y);
      let y = -9; for (const x of [-6, 0, 6]) for (const z of [-4, 0, 4]) y = Math.max(y, maa(x, z)); y += .06;
      for (let i = 0; i < 16; i++) P.kast(i % 2 ? PUU : 0x9a7a52, -6, y - 1.6, -4 + i * .5, 6, y, -3.52 + i * .5); K.pind(-6, -4, 6, 4, y);
      for (let i = 0; i <= 8; i++) P.kast(TUME, -6 + i * 1.5 - .06, y, 3.84, -6 + i * 1.5 + .06, y + 1.05, 3.96); for (const h of [.6, 1.02]) P.kast(MET, -6, y + h, 3.82, 6, y + h + .08, 3.98); K.takista(-6, y - 1, 3.8, 6, y + 1.1, 4);
      for (let i = 0; i <= 20; i++) { const x = -30 + i * 3, g = maa(x, 14); P.kast(TUME, x - .05, g - .3, 13.95, x + .05, g + 2.2, 14.05); if (i < 20) { const h = maa(x + 3, 14); for (const d of [.7, 1.4, 2.05]) P.nel(MET, [x, g + d, 14], [x + 3, h + d, 14], [x + 3, h + d + .06, 14], [x, g + d + .06, 14]), P.nel(MET, [x + 3, h + d, 14], [x, g + d, 14], [x, g + d + .06, 14], [x + 3, h + d + .06, 14]); K.takista(x, Math.min(g, h) - 1, 13.9, x + 3, Math.max(g, h) + 2.2, 14.1); } }
      S.silt(K, 'SADAM. võõrastele kinni', 0, maa(0, 14) + 1.6, 13.9, PI, 4.2, .6, '#a8322a', '#fff');
      const kx = 4.4, kz = -2.6; P.kast(0x3a6a7a, kx - 1.1, y, kz - .9, kx + 1.1, y + 1.05, kz + .9); P.kast(VA, kx - 1.2, y + 1.05, kz - 1, kx + 1.2, y + 1.13, kz + 1); for (const i of [-1, 1]) for (const j of [-.8, .8]) P.kast(TUME, kx + i - .05, y + 1.1, kz + j - .05, kx + i + .05, y + 2.4, kz + j + .05); P.kelp(PU, kx - 1.5, kx + 1.5, kz - 1.3, kz + 1.3, y + 2.4, .7); P.nel(VA, [kx - 1.5, y + 2.4, kz - 1.3], [kx + 1.5, y + 2.4, kz - 1.3], [kx + 1.5, y + 2.4, kz + 1.3], [kx - 1.5, y + 2.4, kz + 1.3]); K.takista(kx - 1.2, y, kz - 1, kx + 1.2, y + 2.6, kz + 1);
      S.silt(K, 'kohv ja piirukas', kx - 1.24, y + .65, kz, -H2, 1.6, .4);
      S.pink(K, P, -3.5, -2, 0, y);
      const bx = -1, bz = 3.2; P.toru(TUME, bx, y, bz, .1, .08, 1.2, 8); P.kast(0x3a7a4a, bx - .25, y + 1.2, bz - .3, bx + .25, y + 1.5, bz + .3); for (const s of [-.12, .12]) { P.kast(TUME, bx + s - .08, y + 1.28, bz + .3, bx + s + .08, y + 1.44, bz + .42); P.kast(TUME, bx + s - .05, y + 1.3, bz - .4, bx + s + .05, y + 1.4, bz - .3); } K.ring(bx, bz, .3, y - 1, y + 1.6);
      S.silt(K, 'Sillamäe sadam', 3, y + 1.45, 3.8, PI, 2.4, .45, '#2a3a4a', '#fff');
      P.lopp();
      const myyja = K.inimene({ x: kx, z: kz + .1, y, a: -H2, nimi: 'kioskitädi Galja', pose: 'seisab', jutt: ['kraana töötab, mina ka', 'laeva ootad v, ta ei oota sind', 'väravast sisse ei saa, ära proovi', 'tuul viib piiruka, hoia kinni', 'mu mees juhib seda punast'], look: { top: 0xc04a3a, hair: 0xd8c060, female: 1, age: 56 } });
      S.tegu(K, 'piirukas', kx - 2, kz, 'Osta piirukas', g => { if (!g.maksa?.(2)) return g.say(myyja, 'raha enne, poiss', 2.4); g.fx('gulp'); g.say(g.P, K.pick(['kapsaga. jumalik', 'põletas keele ära', 'kajakas vaatab vihaselt']), 2.4); if (!o.piirukas) { o.piirukas = 1; g.add(50, 'sõid sadama ääres piiruka'); } }, 1.6, y);
      S.tegu(K, 'binokkel', bx, bz - 1, 'Vaata binokliga', g => {
        if (g.P.sc) return; if (!g.maksa?.(1)) return g.say(g.P, 'münti pole', 2); g.fx('clank');
        const c = g.koht(K, bx, bz - .6, 0, y), W2 = (x, h, z) => { const [X, Z] = K.linna(x, z); return [X, K.raam.y + h, Z]; }; let t = 0, out = false;
        const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, pose: () => {}, out: [c.x, c.y, c.z, c.face], vaade: (cam, dt) => { t += dt || 0; cam.position.set(...W2(Math.sin(t * .25) * 12, 30, 140)); cam.lookAt(...W2(-14 + Math.sin(t * .25) * 55, 24, 262)); } };
        K.lopeta = () => { if (out || g.P.sc !== q) return; out = true; g.P.sc = null; g.P.p.set(c.x, c.y, c.z); };
        g.say(g.P, K.pick(['punane kraana tõstab midagi', 'seal mees sööb võileiba', 'laev on suurem kui mu maja']), 3); g.hiljem(9, K.lopeta); if (!o.binokkel) { o.binokkel = 1; g.add(70, 'piilusid sadamat ausalt'); }
      }, 1.3, y);
      K.tegu({ id: 'lase', x: bx, z: bz - .6, y, r: 3, sc: 1, label: 'Lase binokkel lahti', fn: () => K.lopeta?.() });
      S.tegu(K, 'aed', 0, 12.8, 'Raputa aeda', g => g.say(myyja, K.pick(['EI RAPUTA', 'sealt ei saa, ütlesin ju', 'kaamera näeb su nägu']), 2.6), 1.6, maa(0, 12.8));
    }, tapp: []
  });
}
