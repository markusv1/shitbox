// Narva bus station beside the railway station: a low white pavilion with a flat blue roof, a kiosk window, a small waiting room and one bus at the kerb. Frame: the middle of the pavilion, +z the bus bay and the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const VALGE = 0xe8e4da, SINI = 0x2a5a8a, KLAAS = 0x35485a, TUME = 0x2a2c30, PUIT = 0x9a6a3a, KOLL = 0xf0c030;
  const sildid = K => { const m = K.tex(512, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); };
    F('#2a5a8a', 0, 0, 512, 64); S('BUSSIJAAM · АВТОВОКЗАЛ', 256, 34, 38, '#ffffff', 490); F('#d84030', 0, 64, 256, 64); S('KIOSK · КИОСК', 128, 98, 34, '#ffffff', 240); F('#f0c030', 256, 64, 256, 64); S('NARVA - TALLINN', 384, 98, 30, '#17181a', 240);
    F('#0b1018', 0, 128, 256, 128); S('VÄLJUB', 128, 144, 22, '#ffd23a', 240); [['07:00 TALLINN', '#fff'], ['10:20 TARTU', '#fff'], ['14:40 JÕHVI', '#fff']].forEach(([a, c], i) => S(a, 128, 178 + i * 28, 20, c, 240)); F('#f4f2ea', 256, 128, 256, 64); S('AJALEHED · KOHUKE', 384, 161, 24, '#33261b', 240);
  }); m.emissive?.setHex(0); m.emissiveMap = null; m.needsUpdate = true; return m; };
  const A = { nimi: [0, 0, 512, 64], kiosk: [0, 64, 256, 64], buss: [256, 64, 256, 64], tabel: [0, 128, 256, 128], leht: [256, 128, 256, 64] };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const [u, v, W, H] = A[n], g = new T.PlaneGeometry(w, h), q = g.attributes.uv; for (let i = 0; i < 4; i++) q.setXY(i, (u + q.getX(i) * W) / 512, 1 - (v + (1 - q.getY(i)) * H) / 256); K.mesh(g, m, x, y, z).rotation.y = a; };
  const R = {
    zoja: { nimi: 'kioskimüüja Zoja', look: { age: 63, woman: true, hair: 0xa03c32, top: 0x5a3a6a, skin: 0xecc4a4 }, jutt: ['kohuke või leht', 'peenraha on v', 'tere, здравствуйте', 'ma tean kõiki busse', 'kinni panen kell kuus'] },
    juht: { nimi: 'bussijuht Sergei', look: { age: 49, hair: 0x4a4038, beard: true, top: 0x2a3a5a, skin: 0xe2ae8a }, jutt: ['suitsupaus, viis minutit', 'buss läheb siis kui läheb', 'pagas käib alla', 'ära buss ära määri'] },
    nina: { nimi: 'Nina', look: { age: 72, woman: true, hair: 0xd8d0c4, top: 0x6a7a4a, skin: 0xecc4a4 }, jutt: ['ma sõidan lapselapse juurde', 'kotis on moos', 'noormees, aita kotiga', 'soe siin'] }
  };
  Koht({
    id: 'narva_bussijaam', nimi: 'Narva bussijaam', x: 196700, z: -655, a: 2.78, r: 16, kaugus: 250, etak: [], jata: true, takso: [196695, -668, 2.78],
    valis(K) {
      const c = col => typeof col == 'number' ? K.mat(col) : col, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), at = sildid(K), G = () => K.G;
      K.pind(-6, -3.5, 6, 5, .1); B(-6, -.6, -3.5, 6, .1, 5, 0x9a968e);
      B(-5, 0, -3, 5, 3.1, 3, VALGE); K.takista(-5, -.5, -3, 5, 3.4, 3); B(-5.02, .1, -3.02, 5.02, .8, 3.02, 0x8d877c);
      B(-5.7, 3.1, -3.4, 5.7, 3.45, 4.4, SINI); for (const x of [-5.4, 5.4]) B(x - .07, .1, 4.1, x + .07, 3.1, 4.24, 0x9aa0a6, true);
      pilt(K, at, 'nimi', 0, 3.8, 4.35, 7.4, .9); B(-3.8, 3.4, 4.2, 3.8, 4.3, 4.32, SINI);
      for (const x of [-4.4, -2.9]) B(x, 1, 3, x + 1.3, 2.7, 3.03, KLAAS); B(-1.1, .1, 3, 1.1, 2.6, 3.04, TUME); for (const x of [-1, .06]) B(x, .25, 3.04, x + .94, 2.45, 3.05, KLAAS);
      B(2, 1.05, 3, 4.4, 2.35, 3.03, 0x17181a); B(1.9, .95, 3, 4.5, 1.05, 3.35, PUIT); for (let i = 0; i < 9; i++) B(2.15 + i * .25, 1.1, 3.03, 2.33 + i * .25, 1.45 + (i % 3) * .12, 3.07, [0xd84050, 0x3a8a5a, KOLL, 0x2a6ac0][i % 4]); pilt(K, at, 'kiosk', 3.2, 2.72, 3.06, 2.4, .6); pilt(K, at, 'leht', 3.2, .6, 3.05, 2.2, .55);
      for (const x of [-4.4, -2, 2]) B(x, 1.1, -3.03, x + 1.3, 2.6, -3, KLAAS);
      const zoja = K.inimene({ x: 3.2, z: 3.35, a: 0, pose: 'seisab', ...R.zoja });
      K.tegu({ id: 'kohuke', x: 3.2, z: 4.3, r: 1.1, label: 'Osta kohuke 1 €', fn() { const g = G(), s = K.o; if (!g.maksa(1)) return g.say(zoja, 'üks euro, kallis'); g.fx('gulp'); g.say(g.P, K.pick(['šokolaad näpu küljes', 'lapsepõlve maitse', 'kadus ühe suutäiega']), 2.4); s.kohuke = (s.kohuke || 0) + 1; if (s.kohuke == 1) g.add(20, 'sõid Narva kohukese'); } });
      B(-19, -.6, 3.6, -6, .06, 10, 0x6a6c70);
      const bz = 7.4, BX = -11.4, bb = (x0, y0, z0, x1, y1, z1, m) => B(x0 + BX, y0, z0, x1 + BX, y1, z1, m); bb(-6, .55, bz - 1.25, 4.6, 3.1, bz + 1.25, KOLL); bb(-6.05, .55, bz - 1.28, 4.65, 1, bz + 1.28, TUME); for (const s of [-1, 1]) bb(-5.6, 1.75, bz + s * 1.25 - .02, 3.2, 2.8, bz + s * 1.25 + .02, KLAAS); bb(4.6, 1.5, bz - 1.1, 4.64, 2.8, bz + 1.1, KLAAS); bb(3.4, .6, bz - 1.29, 4.3, 2.7, bz - 1.25, TUME);
      for (const x of [-4.3, 2.8]) for (const s of [-1.1, 1.1]) { const w = K.mesh(new T.CylinderGeometry(.55, .55, .3, 12), c(0x17181a), x + BX, .55, bz + s); w.rotation.x = H2; }
      pilt(K, at, 'buss', -1.5 + BX, 1.38, bz - 1.29, 3, .75, PI); pilt(K, at, 'buss', -1.5 + BX, 1.38, bz + 1.29, 3, .75); K.takista(-6.1 + BX, -.5, bz - 1.3, 4.7 + BX, 3.2, bz + 1.3);
      const juht = K.inimene({ x: -6.2, z: 5, a: .5, pose: 'seisab', ...R.juht });
      K.tegu({ id: 'juht', x: -5.6, z: 5.4, r: 1.3, label: 'Küsi bussi kohta', fn() { G().say(juht, K.pick(['Tallinn kolm tundi', 'peatus on Jõhvis', 'õlut bussis ei joo', 'istu taha, lõhnad']), 2.6); } });
      K.tegu({ id: 'rehv', x: -15.8, z: 5.4, r: 1.3, label: 'Löö rehvi', fn() { const g = G(); g.fx('clank'); g.say(juht, K.pick(['rehv on terve', 'oma autot löö', 'valus oli v']), 2.4); } });
      K.uks(0, 3.05, 0, { to: 'ooteruum', label: 'Astu ootesaali', w: 2 });
    },
    sees: {
      ooteruum: {
        h: 3, tee(K) {
          const c = col => typeof col == 'number' ? K.mat(col) : col, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), at = sildid(K), G = () => K.G;
          K.pind(-4.8, -2.8, 4.8, 2.8, .1); B(-4.8, -.1, -2.8, 4.8, .1, 2.8, 0xb8ab94); B(-4.8, 3.05, -2.8, 4.8, 3.15, 2.8, 0xf0ede4);
          for (const [x0, z0, x1, z1] of [[-5, -2.8, -4.8, 2.8], [4.8, -2.8, 5, 2.8], [-5, -3, 5, -2.8], [-5, 2.8, 5, 3]]) B(x0, 0, z0, x1, 3.1, z1, 0x9ec4c0, true);
          for (const x of [-4.4, -2.9]) B(x, 1, 2.77, x + 1.3, 2.7, 2.8, 0x9fc4d8); B(-1.1, .1, 2.76, 1.1, 2.6, 2.8, TUME); for (const x of [-4.4, -2, 2]) B(x, 1.1, -2.8, x + 1.3, 2.6, -2.77, 0x9fc4d8);
          for (const x of [-2, 2]) B(x - .7, 2.98, -.2, x + .7, 3.05, .2, c(0xfff6e0, { emissive: 0xfff0d0 })); for (const x of [-2.4, 2.4]) K.valgus(x, 2.6, 0, 0xfff0d8, 5, 7);
          K.uks(0, 2.75, PI, { to: null, label: 'Mine välja', y: .1, w: 2 });
          const bench = x => { B(x - .9, .52, -2.55, x + .9, .59, -2.05, PUIT); B(x - .9, .7, -2.75, x + .9, 1.15, -2.65, PUIT); for (const e of [-.75, .75]) B(x + e - .04, .1, -2.5, x + e + .04, .52, -2.1, TUME); K.takista(x - .9, 0, -2.8, x + .9, .9, -2.05); K.iste(x, -2.3, 0, { h: .49, y: .1 }); };
          bench(-3.4); bench(-1.3);
          const nina = K.inimene({ x: -3.6, z: -2.3, y: .1, a: 0, pose: 'istub', ...R.nina });
          B(-3.1, .1, -1.9, -2.6, .55, -1.5, 0x8a3a5a);
          K.tegu({ id: 'kott', x: -2.8, z: -1.1, y: .1, r: 1.1, label: 'Tõsta mutikese kotti', fn() { const g = G(), s = K.o; g.fx('ow'); g.say(nina, K.pick(['aitäh, pane tagasi', 'ettevaatust, seal on moos', 'tubli poiss']), 2.6); if (!s.kott) { s.kott = 1; g.add(30, 'tassisid moosikotti'); } } });
          pilt(K, at, 'tabel', 1.8, 1.9, -2.76, 2.2, 1.1);
          K.tegu({ id: 'tabel', x: 1.8, z: -1.7, y: .1, r: 1.1, label: 'Loe sõiduplaani', fn() { G().say(G().P, K.pick(['Tartu buss läks just', 'seitsme ajal vara', 'keegi on siia südame kratsinud']), 2.6); } });
          B(3.9, .1, -.6, 4.8, 2, .6, 0xa23428, true); B(3.86, 1, -.4, 3.9, 1.7, .2, KLAAS); B(3.86, .5, .3, 3.9, .7, .5, 0x9aa0a6);
          K.tegu({ id: 'automaat', x: 3.2, z: 0, y: .1, r: 1.1, label: 'Osta limps 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.toast('raha on otsas', 'bad'); g.fx('gulp'); g.say(g.P, K.pick(['pirnilimps, klassika', 'pudel jäi kinni, raputasin', 'mullid ninas']), 2.4); } });
        }
      }
    }
  });
}
