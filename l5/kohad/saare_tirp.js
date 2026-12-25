// The tip of Sääre Tirp: a marker post, a cairn everybody adds a stone to, a drift log to sit on, gulls, and nothing but sea. The bank itself is l5/osad/laas_tirp.js. Frame: the very tip, +x east.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'saare_tirp', nimi: 'Sääre Tirp', x: -112165, z: 74556, a: 0, r: 45, kaugus: 1300, etak: [], takso: [-110586, 73108, -1],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K), o = K.o, Y = .5 - World.ground(-112165, 74556), say = (s, k = 2.6) => K.G.say(K.G.P, s, k);
      const heli = (n, v = .7) => K.G.varu.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, v);
      // post at the very end
      P.kast(0x6a5038, -2.1, Y - .5, 1.3, -1.9, Y + 1.7, 1.5); P.kast(0xc8362c, -2.13, Y + 1.7, 1.27, -1.87, Y + 2, 1.53); K.takista(-2.1, Y - 1, 1.3, -1.9, Y + 2, 1.5);
      const s = K.silt('SÄÄRE TIRBI TIPP\nedasi ainult kalad', 1.5, .6, { bg: '#2e4a3a' }); s.position.set(-1.9, Y + 1.3, 1.34); s.rotation.y = 2.19;
      // the cairn
      const hunnik = i => { const a = i * 2.4, k = Math.floor(i / 4), r = Math.max(0, .5 - k * .13); return [1.6 + Math.sin(a) * r, Y + k * .19, -.4 + Math.cos(a) * r]; };
      for (let i = 0; i < 11; i++) { const [x, y, z] = hunnik(i); P.toru([0x9a948a, 0xc4bcac, 0x7c766c][i % 3], x, y, z, .3 - i * .012, .14, .2, 6, i); } K.ring(1.6, -.4, .7, Y - 1, Y + 1.4);
      const uued = []; for (let i = 0; i < 6; i++) { const m = K.mesh(new T.DodecahedronGeometry(.13 - i * .01), K.mat(0xb8a890), 1.6 + (i % 2) * .04, Y + .72 + i * .17, -.4); m.visible = i < (o.kivid || 0); K.lahti(m); uued.push(m); }
      // drift log for sitting
      P.kast(0x9a8a70, .4, Y, -2.4, 2.4, Y + .42, -1.9); P.kast(0x8a7a62, 2.4, Y + .1, -2.3, 2.9, Y + .34, -2); K.takista(.4, Y - 1, -2.4, 2.4, Y + .42, -1.9);
      P.lopp();
      // gulls on the wing, slow
      const linnud = new T.Group(), mm = K.mat(0xf4f4f0, { side: T.DoubleSide, emissive: 0x333333 }); for (let i = 0; i < 4; i++) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, .2, -.65, .14, -.08, 0, 0, -.12, 0, 0, .2, 0, 0, -.12, .65, .14, -.08], 3)); g.computeVertexNormals(); const q = new T.Mesh(g, mm); q.userData = { r: 6 + i * 3, f: i * 1.7, y: Y + 4 + i }; linnud.add(q); } K.g.add(linnud); K.lahti(linnud);
      // the skipping stone
      const luts = K.mesh(new T.CylinderGeometry(.11, .11, .05, 7), K.mat(0x55524c), 0, -20, 0); K.lahti(luts);
      let len = null, kisa = 3; K.tick((dt, t) => {
        for (const q of linnud.children) { const { r, f, y } = q.userData, a = t * (2.6 / r) + f; q.position.set(-4 + Math.cos(a) * r, y + Math.sin(t * .9 + f) * .6, 3 + Math.sin(a) * r); q.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a)); }
        if ((kisa -= dt) < 0) { kisa = 7 + Math.random() * 8; if (Math.hypot(K.G.P.p.x + 112165, K.G.P.p.z - 74556) < 60) heli('kajakas', .5); }
        if (len) { len.t += dt; const d = len.t * 7, k = len.t / .5 % 1; luts.position.set(-3 - d * .84, len.t < len.n * .5 ? .06 + Math.sin(k * PI) * .5 * Math.max(.2, 1 - len.t / 4) : -20, 2 + d * .54); if (len.t >= len.n * .5) { const n = len.n; len = null; say(n > 5 ? n + ' HÜPET' : n + ' hüpet. enam-vähem', 2.4); if (n > 5 && !o.luts) { o.luts = 1; K.G.add(100, 'viskasid lutsu nagu vanasti'); } } }
      });
      K.tegu({ id: 'tipp', x: -.5, z: .4, y: Y, r: 2.4, label: 'Seisa tipus', fn: () => { heli('kajakas'); say(K.pick(['kolmest küljest meri', 'siit edasi ainult märjalt', 'Kalevipoeg olevat siit silda teinud', 'terve maa jäi selja taha'])); if (!o.tipp) { o.tipp = 1; K.G.toast('JÕUDSID TIPPU', 'huge'); K.G.add(300, 'käisid Sääre Tirbi tipus'); } } });
      K.tegu({ id: 'kivi', x: .8, z: -.2, y: Y, r: 1.4, label: 'Pane kivi hunnikusse', on: () => (o.kivid || 0) < uued.length, fn: () => { o.kivid = (o.kivid || 0) + 1; uued[o.kivid - 1].visible = true; heli('kolks', .5); say(['üks minu poolt', 'see on Boge eest', 'Torja oma on suurem', 'Kerb pani kindla käega', 'hunnik kasvab', 'kõrgemale enam ei julge'][o.kivid - 1]); if (o.kivid == 1) K.G.add(60, 'panid kivi hunnikusse'); } });
      K.tegu({ id: 'luts', x: -1.4, z: -.4, y: Y, r: 1.6, label: 'Viska lutsu tipust', on: () => !len, fn: () => { len = { t: 0, n: 1 + Math.floor(Math.random() * 8) }; heli('vile', .2); } });
      K.tegu({ id: 'meri', x: 1.2, z: -1.4, y: Y, r: 1.4, label: 'Istu palgile ja vaata merd', fn: () => { if (!L.vaata(K, 1.3, -2.15, -2.2, { y: Y, h: .42, yles: .05 })) return; heli('kajakas'); K.G.hiljem(3, () => say('lained. muud midagi')); K.G.hiljem(9, () => say(K.pick(['jalad puhkavad', 'tagasi on sama pikk maa', 'keegi võiks õlut tuua']))); if (!o.meri) { o.meri = 1; K.G.add(50, 'vaatasid merd'); } } });
      K.tegu({ id: 'pysti', x: 1.3, z: -2.1, y: Y, r: 9, sc: 1, on: () => !!K.G.P.sc?.lopp, label: 'Tõuse püsti', fn: () => K.G.P.sc?.lopp?.() });
    }
  });
}
