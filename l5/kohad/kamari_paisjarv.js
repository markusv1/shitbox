// The bathing place of Kamari reservoir on its south shore near the dam: sand, a jetty over the water, changing cabin, volleyball net, fire place and benches. Frame: the middle of the beach, +z towards the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUIT = 0xa8763c, TUME = 0x5a4028, VA = 0xeeeade, LIIV = 0xd8c48a, PUN = 0xc8362c, SIN = 0x2f6ab0;
  Koht({
    id: 'kamari_paisjarv', nimi: 'Kamari paisjärv', x: 73515, z: 89080, a: -2.75, r: 30, kaugus: 400, etak: [], takso: [73512, 89088, 1.95],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, veepind = (x, z) => W?.vesi?.(...K.linna(x, z));
      const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s);
      const silt = (t, w, h, x, y, z, a, bg, fg) => { const q = K.silt(t, w, h, { bg, fg }); q.position.set(x, y, z); q.rotation.y = a; };
      const tegu = (id, x, z, label, fn, y = maa(x, z), r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
      const utle = (l, t = 2.5) => { const g = G(); g.say(g.P, K.pick(l), t); }, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const kallas = x => { for (let z = -6; z < 30; z += .5) if (veepind(x, z) != null) return z; return 8; };
      const s0 = kallas(0), v = (() => { const w = veepind(0, s0 + 3); return w == null ? -.2 : w - K.g.position.y; })();
      { const P = [], v3 = (x, k) => { const z = Math.min(14, kallas(x)) - 7 + k; return [x, maa(x, z) + .06, z]; }; for (let x = -14; x < 14; x++) for (let k = 0; k < 8; k++) P.push(...v3(x, k), ...v3(x, k + 1), ...v3(x + 1, k + 1), ...v3(x, k), ...v3(x + 1, k + 1), ...v3(x + 1, k)); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(P.length / 3 * 2, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(LIIV), 0, 0, 0); }
      const D = Math.max(maa(0, s0 - 1), v + .35) + .05, E = s0 + 9;
      for (let z = s0 - 1; z < E; z += .5) B(-.9, D - .12, z, .9, D, z + .46, PUIT); for (let z = s0; z <= E; z += 2) for (const x of [-.85, .85]) B(x - .08, v - 2, z - .08, x + .08, D + .02, z + .08, TUME);
      K.pind(-.9, s0 - 1, .9, E, D);
      { const z0 = s0 - 3, h = maa(0, z0); K.pind(-.9, z0, .9, s0 - 1, (x, z) => h + (D - h) * Math.max(0, Math.min(1, (z - z0) / 2))); for (let i = 0; i < 5; i++) { const y = h + (D - h) * (i + .8) / 5; B(-.9, h - .2, z0 + i * .4, .9, y, z0 + i * .4 + .4, PUIT); } }
      tegu('hupe', 0, E - .8, 'Hüppa vette', () => { const g = G(); g.fx('splash'); const [X, Z] = K.linna(0, E + .8); g.puff?.(g.V(X, K.g.position.y + v + .3, Z), 24, 0xcfe8f4, { sp: 2, up: 2, g: 9, s: .14, life: .9 }); utle(['PLARTS', 'KÜLM KÜLM KÜLM', 'püksid jäid põhja. udu päästis', 'vesi on soe. valetan']); punkt('hupe', 60, 'hüppasid Kamari paisjärve'); }, D);
      tegu('varvas', 0, s0 + 3, 'Kasta varvas vette', () => utle(['nagu külmkapp', 'midagi näksas', 'paisu poole tõmbab']), D);
      { const x = -9, z = s0 - 6, y = maa(x, z); for (const [a, b, c, d] of [[-1, -1, 1, -.9], [-1, -1, -.9, 1], [-1, .9, 1, 1], [.9, -.2, 1, 1]]) B(x + a, y + .25, z + b, x + c, y + 2, z + d, SIN, true); silt('RIIDED', 1.2, .3, x, y + 2.2, z + 1.02, 0, '#eeeade', '#222222');
        tegu('kabiin', x + 1.6, z - .6, 'Vaheta riided', () => { utle(['märjad püksid ei tule jalast', 'keegi võttis mu soki', 'kõik näevad jalgu']); punkt('kab', 20, 'vahetasid riided'); }); }
      { const x = 8.5, z = s0 - 7; for (const q of [-3, 3]) { const y = maa(x, z + q); B(x - .06, y - .3, z + q - .06, x + .06, y + 2.4, z + q + .06, VA, true); } const y = maa(x, z); for (let k = 0; k < 4; k++) B(x - .012, y + 1.5 + k * .24, z - 3, x + .012, y + 1.52 + k * .24, z + 3, VA); for (let k = -10; k <= 10; k++) B(x - .008, y + 1.5, z + k * .29, x + .008, y + 2.25, z + k * .29 + .012, VA);
        const pall = K.lahti(new T.Mesh(new T.SphereGeometry(.18, 10, 8), K.mat(0xf0d040))), py = maa(x - 2, z) + .18; K.g.add(pall); pall.position.set(x - 2, py, z); let lend = 0;
        tegu('pall', x - 2, z - 1, 'Löö palli', () => { const g = G(); g.fx('hit'); lend = 1.4; utle(['üle võrgu ei läinud', 'ÄSS', 'pall läks järve. tuli tagasi']); punkt('pall', 30, 'mängisid rannavõrku'); });
        K.tick(dt => { if (lend <= 0) return; lend = Math.max(0, lend - dt); const p = 1 - lend / 1.4; pall.position.set(x - 2 + Math.sin(p * PI) * 4, py + Math.sin(p * PI) * 3, z); }); }
      { const x = -6, z = s0 - 11, y = maa(x, z); for (let i = 0; i < 9; i++) K.mesh(K.sph(.16), K.mat(0x7a7872), x + Math.cos(i * .7) * .6, y + .08, z + Math.sin(i * .7) * .6); for (const a of [0, 1, 2]) K.mesh(new T.BoxGeometry(.8, .1, .12), K.mat(TUME), x, y + .15 + a * .04, z).rotation.y = a; K.ring(x, z, .6, y - .3, y + .3);
        for (const s of [-1, 1]) { B(x - .9, y + .35, z + s * 1.6 - .2, x + .9, y + .45, z + s * 1.6 + .2, PUIT); for (const e of [-.8, .7]) B(x + e, y - .3, z + s * 1.6 - .16, x + e + .1, y + .35, z + s * 1.6 + .16, TUME); K.takista(x - .9, y, z + s * 1.6 - .2, x + .9, y + .42, z + s * 1.6 + .2); K.iste(x + .4, z + s * 1.6, s > 0 ? PI : 0, { h: .46, y }); }
        const mees = K.inimene({ x: x - .5, z: z - 1.6, y, a: 0, pose: 'istub', nimi: 'onu Mati', look: { age: 55, hair: 0x7a6a5a, belly: .6, top: 0xd8d0c0, stache: true }, jutt: ['pais teeb oma häält', 'kala ei võta, mina võtan', 'vanasti oli siin elektrijaam', 'vorst on valmis kui must'] });
        tegu('vorst', x + 1.6, z, 'Küsi grillvorsti', () => { const g = G(); if (o.vorst) return g.say(mees, 'oli üks. oli', 2.2); o.vorst = 1; g.fx('gulp'); g.say(mees, 'võta, pool on liiva sees', 2.4); g.add(20, 'said lõkke äärest vorsti'); }); }
      for (const x of [3.5, 6]) { const z = s0 - 3 - x * .2, y = maa(x, z) + .05; B(x - .45, y, z - .9, x + .45, y + .03, z + .9, x < 5 ? PUN : SIN); }
      K.inimene({ x: 3.5, z: s0 - 3.7, y: maa(3.5, s0 - 3.7) - .02, a: 0, pose: 'magab', nimi: 'päevitaja', look: { age: 30, hair: 0xe0c070, top: 0xe09070 }, jutt: ['ära varja päikest'] });
      { const x = -3, z = s0 - 8, y = maa(x, z); B(x - .06, y - .3, z - .06, x + .06, y + 1.8, z + .06, TUME, true); silt('KAMARI PAISJÄRV\npaisu juurde ei uju\nõlu jääb kaldale', 2.2, 1.1, x, y + 1.6, z - .08, PI, '#f0e6cc', '#3a2010'); silt('KAMARI PAISJÄRV', 2.2, .5, x, y + 1.6, z + .08, 0, '#f0e6cc', '#3a2010'); tegu('silt', x, z - 1.2, 'Loe silti', () => utle(['paisu juurde ei uju. selge', 'õlle koht on kirjas. vale'])); }
    }
  });
}
