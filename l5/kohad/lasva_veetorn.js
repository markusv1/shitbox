// Lasva veetorn: the old water tower turned gallery: white brick shaft with a red and blue belt, the rusty tank with oval openings, a grass roof; inside a piano stair. Frame: the middle of the tower, +z the door side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 146651.3, Z0 = 169981, A = 3.3;
  const VALGE = 0xe8e6de, VUUK = 0xc8c4ba, ROOSTE = 0x8a4a2a, ROOSTE2 = 0x6e3820, MURU = 0x5a7a34, MU = 0x16161a, PUIT = 0x8a5a34, PUNA = 0xb03028, SINI = 0x2a4a8a, H = 10, P0 = H + .2;
  const paak = (K, y0, h) => {
    const R = 3.55, w = 2 * R * Math.tan(PI / 8);
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4, s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0);
      const auk = i == 1 || i == 4 || i == 6; if (auk) { const q = new T.Path(); q.absellipse(0, 1.65, .75, 1.15, 0, PI * 2, true); s.holes.push(q); }
      const m = K.mesh(new T.ShapeGeometry(s, 12), K.mat(i % 2 ? ROOSTE : ROOSTE2, { side: 2 }), Math.sin(a) * R, y0, Math.cos(a) * R); m.rotation.y = a;
      if (auk) { const t = K.mesh(new T.TorusGeometry(1, .07, 5, 18), K.mat(MU), Math.sin(a) * R, y0 + 1.65, Math.cos(a) * R); t.rotation.y = a; t.scale.set(.75, 1.15, 1); }
    }
  };
  const nurk = (K, y, r, c, h) => K.mesh(new T.CylinderGeometry(r, r, h, 8).rotateY(PI / 8), K.mat(c), 0, y, 0);
  let VOO;
  const vooMat = K => VOO ||= K.tex(512, 128, g => { g.fillStyle = '#e8e6de'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#b03028'; g.fillRect(0, 8, 512, 12); g.fillRect(0, 108, 512, 12); for (let x = 0; x < 512; x += 64) { g.fillStyle = '#b03028'; g.beginPath(); g.moveTo(x + 32, 26); g.lineTo(x + 58, 64); g.lineTo(x + 32, 102); g.lineTo(x + 6, 64); g.fill(); g.fillStyle = '#2a4a8a'; g.fillRect(x + 22, 54, 20, 20); g.fillRect(x, 28, 8, 72); } });
  Koht({
    id: 'lasva_veetorn', nimi: 'Lasva veetorn', x: X0, z: Z0, a: A, r: 30, kaugus: 450, etak: [493462], takso: [146653, 169962, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const c = Math.cos(A), s = Math.sin(A), maa = (x, z) => World.ground(X0 + x * c + z * s, Z0 - x * s + z * c) - World.ground(X0, Z0);
      B(-3.25, -.6, -3.25, 3.25, H, 3.25, VALGE, true);
      for (let y = .5; y < 6.8; y += .5) B(-3.27, y, -3.27, 3.27, y + .03, 3.27, VUUK);
      for (const [x, z, a] of [[0, 3.29, 0], [3.29, 0, H2], [0, -3.29, PI], [-3.29, 0, -H2]]) { const m = K.mesh(new T.PlaneGeometry(6.55, 1.6), vooMat(K), x, 7.8, z); m.rotation.y = a; }
      nurk(K, H + .05, 3.75, ROOSTE2, .3); paak(K, P0, 3.4); nurk(K, H + 3.75, 3.85, ROOSTE2, .3); nurk(K, H + 4.05, 3.75, MURU, .35);
      for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .4 + (i % 7) * .43; K.mesh(new T.ConeGeometry(.14, .4, 4), M(i % 3 ? 0x6a8a3a : 0x8a9a4a), Math.sin(a) * r, H + 4.4, Math.cos(a) * r); }
      for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8, m = K.mesh(new T.BoxGeometry(2.85, .07, .07), M(MU), Math.sin(a) * 3.45, H + 5.2, Math.cos(a) * 3.45); m.rotation.y = a; K.mesh(new T.BoxGeometry(.07, 1.1, .07), M(MU), Math.sin(a + PI / 8) * 3.74, H + 4.7, Math.cos(a + PI / 8) * 3.74); }
      B(-.8, -.2, 3.25, .8, 2.55, 3.33, PUNA); B(-.62, -.2, 3.33, .62, 2.38, 3.36, PUIT); B(.38, 1.1, 3.36, .46, 1.18, 3.4, MU);
      { const t = K.silt('LASVA VEETORN\ngalerii', 2.6, .9, { bg: '#2a4a8a', fg: '#ffffff' }); t.position.set(0, 3.3, 3.32); }
      K.uks(0, 3.3, 0, { to: 'galerii', label: 'Mine torni', w: 1.3 });
      { const y = 2.2; B(.6, y, -3.75, 1.3, y + .7, -3.25, 0xd8a83a); B(.55, y + .7, -3.8, 1.35, y + .8, -3.25, ROOSTE2); B(.85, y + .1, -3.77, 1.05, y + .14, -3.75, MU);
        K.tegu({ id: 'taru', x: .95, z: -4.6, y: maa(.95, -4.6), r: 1.3, label: 'Kuula taru', fn: () => G().say(G().P, K.pick(['sumiseb. üürnikud', 'mesilased olid enne galeriid', 'ei torgi. mina ka mitte']), 2.6) }); }
      { const x = -6, z = 3, y = maa(x, z); K.asi('pink', x, z, H2, { y }); K.iste(x, z, H2, { h: .45, y }); }
      const t = K.inimene({ x: 3, z: 5.5, y: maa(3, 5.5), a: -.5, nimi: 'vanaisa Juhan', pose: 'seisab', jutt: ['sellest tornist sai terve küla vett', 'nüüd on kunst. kraan on kuiv', 'trepp mängib klaverit', 'vöö on Rõuge muster', 'üleval kasvab muru, keegi ei niida'], look: { top: 0x5a6a5a, hair: 0xc8c8c8, age: 74 } });
      K.tegu({ id: 'vaata', x: 0, z: 9, y: maa(0, 9), r: 1.6, label: 'Vaata torni', fn: () => { const g = G(), n = o.vaata = (o.vaata || 0) + 1; g.say(g.P, ['torn kannab seelikuvööd', 'ovaalsed augud nagu juust', 'muru katusel, mõnus'][(n - 1) % 3], 2.6); if (n == 1) g.add(60, 'vaatasid Lasva veetorni'); } });
    },
    kauge(K) { K.box(-3.25, 0, -3.25, 3.25, H, 3.25, K.mat(VALGE), false); nurk(K, H + 2, 3.6, ROOSTE, 3.8); nurk(K, H + 4.05, 3.75, MURU, .35); },
    sees: {
      galerii: { h: 9.6, valgus: { taevas: 0xcfd4e8, maa: 0x5a5048 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        const W = 2.95, Y = 2.4, ramp = z => Math.min(Y, Math.max(0, (1.8 - z) / 3.2 * Y));
        B(-W, -.15, -W, W, 0, W, 0x3a3634); K.pind(-W, -W, 1.7, W, 0); K.pind(1.7, 1.8, W, W, 0); K.pind(1.7, -W, W, 1.8, (x, z) => ramp(z));
        for (const [x0, z0, x1, z1] of [[-W - .2, -W - .2, W + .2, -W], [-W - .2, W, W + .2, W + .2], [-W - .2, -W, -W, W], [W, -W, W + .2, W]]) B(x0, 0, z0, x1, 9.6, z1, 0x1e1d22, true);
        B(-W, 9.55, -W, W, 9.7, W, MU);
        const klahv = [];
        for (let i = 0; i < 12; i++) { const z1 = 1.8 - i * 3.2 / 12, y = (i + 1) * Y / 12, m = K.mesh(new T.BoxGeometry(1.2, .06, .25), new T.MeshBasicMaterial({ color: i % 2 ? 0xd8d4c8 : 0xf4f0e4 }), 2.33, y - .06, z1 - .13); K.lahti(m); klahv.push(m); B(2.6, y - .02, z1 - .26, W, y, z1 - .1, MU); B(1.7, y - .25, z1 - .27, 1.76, y - .06, z1, ROOSTE); if (i > 2) K.takista(1.72, 0, z1 - .26, W, y - .5, z1); }
        B(1.73, Y - .12, -W, W, Y, -1.4, PUIT); K.takista(1.72, 0, -W, W, Y - .5, -1.4);
        B(2, Y, -W + .01, 2.7, Y + 2.1, -W + .06, PUNA);
        K.uks(2.35, -W, 0, { to: 'paak', label: 'Mine üles paaki', w: .9, y: Y });
        K.uks(0, W, PI, { to: null, label: 'Mine välja', w: 1.2 });
        B(-.62, 0, W - .04, .62, 2.38, W, PUIT);
        let viim = -1; const noot = i => { klahv[i].material.color.setHex(0xe8b030); G()?.hiljem?.(.6, () => klahv[i].material.color.setHex(i % 2 ? 0xd8d4c8 : 0xf4f0e4)); G()?.varu?.helid?.mangi('klirin', G().P?.p?.x, G().P?.p?.z, .25 + i * .04); };
        K.tick(() => { const p = K.G?.P?.p; if (!p) return; const q = K.G.koht(K, 2.33, 1.8, 0), r = K.G.koht(K, 2.33, -1.4, 0); if (!q || !r) return; const dx = r.x - q.x, dz = r.z - q.z, L = dx * dx + dz * dz, t = ((p.x - q.x) * dx + (p.z - q.z) * dz) / L, side = Math.abs((p.x - q.x) * dz - (p.z - q.z) * dx) / Math.sqrt(L); const i = side < .65 && t > 0 && t < 1 ? Math.min(11, t * 12 | 0) : -1; if (i >= 0 && i != viim) noot(i); viim = i; });
        K.tegu({ id: 'klaver', x: 2.3, z: 2.4, r: 1, label: 'Mängi trepiklaverit', fn: () => { const g = G(); for (let i = 0; i < 12; i++) g.hiljem?.(i * .22, () => noot([0, 2, 4, 5, 7, 9, 11, 11, 9, 7, 4, 0][i])); g.say(g.P, K.pick(['jalgadega saab ka', 'see oli peaaegu lugu', 'ma olen nüüd pianist']), 2.6); if (!o.klaver) { o.klaver = 1; g.add(80, 'mängisid trepil klaverit'); } } });
        const pilt = (x, y, z, a, tekst, bg) => { const t = K.silt(tekst, 1.3, .95, { bg, fg: '#ffffff' }); t.position.set(x, y, z); t.rotation.y = a; };
        pilt(-W + .02, 1.6, -1.2, H2, 'LEHM\nõli, 1987', '#4a6a3a'); pilt(-W + .02, 1.6, .9, H2, 'VEETORN\nkurvalt', '#3a4a7a'); pilt(-1.3, 1.6, -W + .02, 0, 'VANAEMA\nVÖÖ', '#8a2a24'); pilt(.4, 1.6, -W + .02, 0, 'KÜLA\nülalt', '#8a7030');
        K.valgus(-.5, 3.2, 0, 0xfff0d0, 9, 9); K.valgus(.5, 7, 0, 0xd0d8ff, 5, 8);
        const t = K.inimene({ x: -1.6, z: -1.8, a: .7, nimi: 'galerist Mari', pose: 'seisab', jutt: ['pildid on kohalikelt', 'trepp on põhieksponaat', 'ära astu kõvasti, häälest läheb', 'must sein, et kunst paistaks'], look: { top: 0x2a2a2e, hair: 0xa83a2a, glasses: 1, age: 44, female: 1 } });
        K.tegu({ id: 'pildid', x: -1.9, z: .2, r: 1.2, label: 'Uuri pilte', fn: () => { const g = G(), n = o.pildid = (o.pildid || 0) + 1; g.say(g.P, ['lehm vaatab tagasi', 'see on minu onu lehm', 'vöö on ilusam kui mina'][(n - 1) % 3], 2.6); if (n == 1) g.add(40, 'käisid näitusel'); if (n == 3) g.say(t, 'ostmiseks on hilja', 2.2); } });
      } },
      paak: { valis: true, h: 3.4, auk: false, valgus: { taevas: 0xe8e0d0, maa: 0x7a5a48 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        paak(K, P0, 3.4); nurk(K, P0 - .08, 3.85, PUIT, .14); nurk(K, P0 + 3.45, 3.85, ROOSTE2, .1);
        K.pind(-3.4, -3.4, 3.4, 3.4, P0);
        for (let i = 0; i < 8; i++) { const a = i * PI / 4; for (const u of [-1.1, -.37, .37, 1.1]) K.ring(Math.sin(a) * 3.62 + Math.cos(a) * u, Math.cos(a) * 3.62 - Math.sin(a) * u, .4, P0 - .1, P0 + 3); }
        B(1.7, P0 - .02, -2.2, 2.7, P0 + .01, -1.2, MU); K.takista(1.7, P0, -2.5, 2.7, P0 + 1, -2.3); for (const x of [1.7, 2.68]) B(x, P0, -2.5, x + .03, P0 + 1, -1.3, MU);
        K.uks(2.2, -2.3, 0, { to: 'galerii', label: 'Mine trepist alla', w: .9, y: P0 });
        K.valgus(0, P0 + 2.6, 0, 0xffd8a0, 6, 7);
        K.asi('pink', -1.9, 0, H2, { y: P0 }); K.iste(-1.9, 0, H2, { h: .45, y: P0 });
        const kaja = ['...ooo', '...õlu', '...kurat'];
        K.tegu({ id: 'huik', x: 0, z: 0, y: P0, r: 1.3, label: 'Hüüa paagis', fn: () => { const g = G(), n = o.huik = (o.huik || 0) + 1; g.say(g.P, ['HALOOO', 'KUS ON ÕLU', 'KUMMM'][(n - 1) % 3], 1.6); for (let i = 1; i < 4; i++) g.hiljem?.(i * .8, () => g.toast(kaja[(n - 1) % 3])); if (n == 1) g.add(50, 'kajasid veepaagis'); } });
        K.tegu({ id: 'auk', x: 0, z: -2.6, y: P0, r: 1.3, label: 'Vaata ovaalist välja', fn: () => { const g = G(), n = o.auk = (o.auk || 0) + 1; g.say(g.P, ['kogu Lasva paistab. üks tänav', 'keegi kütab sauna', 'ujuda siin enam ei saa'][(n - 1) % 3], 2.6); } });
      } }
    }, tapp: []
  });
}
