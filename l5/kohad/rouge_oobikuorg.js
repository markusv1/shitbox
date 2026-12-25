// Ööbikuorg at Rõuge: the Pesapuu viewing tower (two twig nests and a golden egg) over the valley, and the water rams down by the spring. Frame: the foot of the tower, +z south.
{
  const T = THREE, PI = Math.PI, TERAS = 0x5d5348, PUIT = 0x9a6c3c, TUME = 0x54381f, OKS = 0x7a5630, KULD = 0xe8b830;
  const Y1 = 16, Y2 = 23.4, OX = -92, OZ = 85;
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 20, add, fx, heli, kes, hind } = {}) => K.tegu({ id, x, z, y, r, label, fn() {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (heli) g.varu?.helid?.mangi(heli, g.P?.p?.x, g.P?.p?.z, .8);
    g.say(kes || g.P, read[(n - 1) % read.length], 2.4); if (add && n == 1) g.add(p, add); } });
  const tala = (K, a, b, r, col, n = 5) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = K.mesh(new T.CylinderGeometry(r, r, d.length(), n), K.mat(col), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
  const ring = (a, r, y) => [Math.sin(a) * r, y, Math.cos(a) * r];
  const pesa = (K, y, r, korv = true) => {
    K.mesh(new T.CylinderGeometry(r, r * .75, .3, 14), K.mat(PUIT), 0, y - .15, 0);
    if (!korv) return;
    for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2; tala(K, ring(a, r * .8, y - 1.1), ring(a + .42, r + .25, y + 1 + (i % 3) * .2), .05, i % 2 ? OKS : TUME, 4); if (i % 2) tala(K, ring(a, r * .8, y - 1.1), ring(a - .42, r + .2, y + .9), .045, PUIT, 4); }
    const t = K.mesh(new T.TorusGeometry(r + .05, .09, 4, 24), K.mat(TUME), 0, y + 1.08, 0); t.rotation.x = PI / 2;
  };
  const torn = (K, g0, kuni = 2, kova = true) => {
    const H = kuni > 1 ? 28 : kuni > 0 ? Y2 - .4 : Y1 - .4;
    K.mesh(new T.CylinderGeometry(.32, .45, H - g0, 8), K.mat(TERAS), 0, (H + g0) / 2, 0); if (kova) K.ring(0, 0, .45, g0, H);
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4, top = Math.min(H, 20); tala(K, ring(a, 5.2, g0 - .4), ring(a + .3, 1, top), .22, TERAS, 6); if (kova) K.ring(...[Math.sin(a) * 5.1, Math.cos(a) * 5.1], .3, g0 - .4, 2.4); tala(K, ring(a, 3.6, 7), ring(a + PI / 2, 3.6, 7), .08, TERAS, 4); }
    for (let k = 0; k < 26 && 1 + k * .57 < H - 1; k++) { const a = k * .55, m = K.mesh(new T.BoxGeometry(.9, .07, .3), K.mat(PUIT), Math.sin(a) * .85, .6 + k * .57, Math.cos(a) * .85); m.rotation.y = a + PI / 2; }
  };
  const silt = (K, text, w, h, x, y, z, ry = 0) => { const s = K.silt(text, w, h, { bg: '#e8dcc0', fg: '#3a2a14' }); s.position.set(x, y, z); s.rotation.y = ry; };
  Koht({
    id: 'rouge_oobikuorg', nimi: 'Rõuge Ööbikuorg', x: 132968.4, z: 185770.9, a: 0, r: 140, kaugus: 600, etak: [], takso: [52, -30, 0],
    kauge(K) { const m = K.mat(TERAS); K.box(-.4, -2, -.4, .4, 28, .4, m, false); K.box(-3.4, Y1 - .8, -3.4, 3.4, Y1 + 1, 3.4, K.mat(OKS), false); K.box(-2.8, Y2 - .8, -2.8, 2.8, Y2 + 1, 2.8, K.mat(OKS), false); K.box(-.6, 28, -.6, .6, 29.4, .6, K.mat(KULD), false); },
    valis(K) {
      const M = c => K.mat(c), G = () => K.G, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const box = (a, b, c, d, e, f, m, s = true) => K.box(a, b, c, d, e, f, M(m), s);
      const g0 = maa(0, 0);
      torn(K, g0 - .3); pesa(K, Y1, 3.4); pesa(K, Y2, 2.8); K.mesh(new T.SphereGeometry(.65, 10, 8).scale(1, 1.3, 1), M(KULD), 0, 28.7, 0);
      for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; tala(K, ring(a, .9, 27.6), ring(a + .8, .5, 28.3), .06, OKS, 4); }
      K.uks(0, .6, 0, { to: 'pesa1', label: 'Roni torni', y: g0 });
      // the board and a bench at the foot
      { const h = maa(4, 3); box(3.2, h - .5, 2.95, 3.32, h + 1.5, 3.05, TUME); box(4.68, h - .5, 2.95, 4.8, h + 1.5, 3.05, TUME); box(3.2, h + .8, 2.94, 4.8, h + 1.9, 3.04, PUIT, false); silt(K, 'PESAPUU\nÖÖBIKUORG', 1.5, .8, 4, h + 1.35, 3.07);
        nali(K, 'tahvel', 4, 3.8, 'Loe tahvlit', ['28 meetrit, kaks pesa', 'muna on kullast, peaaegu', 'ööbik laulab mais, praegu vaikib', 'all orus töötab veeoinas'], { y: h, add: 'lugesid tahvli läbi' }); }
      { const h = maa(-4, 3.5); box(-5, h + .4, 3.3, -3, h + .48, 3.75, PUIT, false); box(-5, h + .5, 3.75, -3, h + .95, 3.83, PUIT, false); for (const x of [-4.9, -3.2]) box(x, h - .4, 3.35, x + .1, h + .4, 3.7, TUME, false); K.takista(-5, h, 3.3, -3, h + .48, 3.83); K.iste(-4, 3.5, PI, { h: .48, y: h });
        nali(K, 'oobik', -2.6, 2.4, 'Kuula ööbikut', ['tšiuh tšiuh, ei, see on mu kõht', 'ööbik on lõunas, tark lind', 'laulan ise: LA LA LAAA', 'kajakas eksis ära'], { y: maa(-2.6, 2.4), heli: 'kajakas', add: 'esinesid orule', p: 30 }); }
      // the water rams by the spring, a wooden platform over the wet
      const h = Math.max(maa(OX - 2, OZ - 2), maa(OX + 2, OZ - 2), maa(OX - 2, OZ + 2), maa(OX + 2, OZ + 2), maa(OX, OZ)), d = .15;
      K.box(OX - 3, h - 3.5, OZ - 2.5, OX + 3, h + d, OZ + 2.5, M(PUIT), false); K.pind(OX - 3, OZ - 2.5, OX + 3, OZ + 2.5, h + d);
      for (let x = OX - 2.6; x < OX + 3; x += .55) box(x, h + d, OZ - 2.5, x + .04, h + d + .01, OZ + 2.5, TUME, false);
      for (const x of [OX - 1.4, OX + 1.4]) {
        K.mesh(new T.CylinderGeometry(.34, .38, .5, 10), M(0x3a5a4a), x, h + d + .25, OZ - 1.4); K.mesh(new T.SphereGeometry(.34, 10, 6), M(0x3a5a4a), x, h + d + .65, OZ - 1.4); K.mesh(new T.CylinderGeometry(.34, .34, .3, 10), M(0x3a5a4a), x, h + d + .55, OZ - 1.4);
        tala(K, [x, h + d + .2, OZ - 1.4], [x + .9, h + d + .5, OZ - 3.6], .09, 0x6a4a3a); tala(K, [x, h + d + .9, OZ - 1.4], [x, h + d + 1.3, OZ - 1.4], .05, 0x6a4a3a); tala(K, [x, h + d + 1.3, OZ - 1.4], [x - .5, h + d + 1.25, OZ - .9], .05, 0x6a4a3a);
        K.ring(x, OZ - 1.4, .45, h, h + 1.2);
      }
      const klapp = K.lahti(K.mesh(new T.CylinderGeometry(.16, .16, .1, 8), M(0xb03a2a), OX - 1.4, h + d + 1, OZ - 1.4)), joa = K.lahti(K.mesh(new T.CylinderGeometry(.04, .09, .9, 5), M(0x9ad0e8), OX - 1.9, h + d + .8, OZ - .9));
      box(OX + 1.9, h + d, OZ + .6, OX + 2.6, h + d + .5, OZ + 1.9, 0x777a72); box(OX + 2, h + d + .5, OZ + .7, OX + 2.5, h + d + .52, OZ + 1.8, 0x5a9ab0, false);
      K.tick((dt, t) => { const u = t % 1.2; klapp.position.y = h + d + (u < .15 ? .86 : 1); joa.scale.y = u < .5 ? 1 : .35; });
      box(OX - 3, h - .5, OZ + 2.4, OX - 2.88, h + 1.4, OZ + 2.5, TUME, false); silt(K, 'VEEOINAD', 1.4, .4, OX - 2.3, h + 1.45, OZ + 2.52);
      nali(K, 'oinas', OX - 1.4, OZ - .3, 'Kuula veeoinast', ['tõks, tõks, tõks', 'pumpab vett ilma elektrita', 'töötab paremini kui mina', 'oinas nagu mu onu'], { y: h + d, heli: 'tilk', add: 'kuulasid veeoinast', p: 40 });
      nali(K, 'allikas', OX + 1.4, OZ + 1.2, 'Joo allikavett', ['külm, hambad valutavad', 'parim vesi, maitsetu', 'konn vaatas kõrvalt'], { y: h + d, fx: 'gulp', add: 'jõid Rõuge vett', p: 30 });
      nali(K, 'jalg', OX + .2, OZ + 1.6, 'Kasta jalg vette', ['AI, JÄÄ', 'varbad läksid ära', 'sokk jäi märjaks, muidugi'], { y: h + d, fx: 'splash', add: 'karastasid ühte jalga', p: 25 });
      // signs down the path
      for (const [x, z, t] of [[-3, -3.5, 'VEEOINAD ↙'], [OX + 8, OZ - 6, 'OINAD 10 M']]) { const y = maa(x, z); box(x - .06, y - .4, z - .06, x + .06, y + 1.5, z + .06, TUME); silt(K, t, 1.3, .35, x, y + 1.55, z + .08); }
    },
    sees: {
      pesa1: { h: 3, valis: true, auk: false, tee(K) {
        torn(K, -3, 0, false); pesa(K, Y1, 3.4); pesa(K, Y2, 2.8, false); torn(K, Y1, 1, false);
        K.pind(-3.1, -3.1, 3.1, 3.1, (x, z) => x * x + z * z < 9.6 ? Y1 : -1e9); K.ring(0, 0, .5, Y1, Y1 + 3);
        for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; K.ring(Math.sin(a) * 3.35, Math.cos(a) * 3.35, .45, Y1, Y1 + 1.3); }
        nali(K, 'vaade1', 0, -2.4, 'Vaata orgu', ['org on sügav, mina ka', 'seal all on järved, mitu', 'puud nagu brokoli', 'keegi ujub, detsembris'], { y: Y1, p: 60, add: 'vaatasid Ööbikuorgu' });
        nali(K, 'muna', 2.4, 0, 'Otsi pesast mune', ['ainult õllekork', 'leidsin kinda', 'lind vaatab kurjalt'], { y: Y1, fx: 'pick', add: 'röövisid tühja pesa' });
        const m = K.inimene({ x: -2.2, z: .6, y: Y1, a: PI / 2, nimi: 'Kaie', pose: 'seisab', jutt: ['ma ootan ööbikut aprillist', 'pesa on, lindu pole', 'ära hüppa, pole lind', 'ülemine pesa on parem'], look: { top: 0x6a8a4a, hair: 0xd8d0c0, age: 59, female: 1, glasses: 1 } });
        nali(K, 'siristama', -1.4, 1.7, 'Mängi lindu', ['SIRTS SIRTS', 'ma olen kuldnokk', 'muna tulekul, oodake'], { y: Y1, kes: null, fx: 'baa', add: 'haudusid natuke', p: 30 });
        K.uks(0, .55, 0, { to: null, y: Y1, label: 'Roni alla' }); K.uks(-.55, 0, -PI / 2, { to: 'pesa2', y: Y1, label: 'Roni ülemisse pessa' });
      } },
      pesa2: { h: 3, valis: true, auk: false, tee(K) {
        torn(K, -3, 1, false); pesa(K, Y1, 3.4); pesa(K, Y2, 2.8); K.mesh(new T.CylinderGeometry(.32, .32, 28 - Y2, 8), K.mat(TERAS), 0, (28 + Y2) / 2, 0); K.mesh(new T.SphereGeometry(.65, 10, 8).scale(1, 1.3, 1), K.mat(KULD), 0, 28.7, 0);
        K.pind(-2.6, -2.6, 2.6, 2.6, (x, z) => x * x + z * z < 6.3 ? Y2 : -1e9); K.ring(0, 0, .45, Y2, Y2 + 3);
        for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; K.ring(Math.sin(a) * 2.75, Math.cos(a) * 2.75, .45, Y2, Y2 + 1.3); }
        nali(K, 'vaade2', 0, -1.9, 'Vaata kaugele', ['Rõuge kirik paistab', 'Munamägi on seal, vist', 'kõrgel on kõht tühi', 'tuul kiigutab, tra'], { y: Y2, p: 80, add: 'jõudsid ülemisse pessa' });
        nali(K, 'kuld', 1.9, 0, 'Küsi kuldmuna', ['muna on kinni keevitatud', 'isegi ei liigu', 'kuld on värv, kontrollisin'], { y: Y2, add: 'proovisid kulda varastada', p: 30 });
        nali(K, 'hoika', -1.9, 0, 'Hõika orgu', ['ÖÖBIK, TULE VÄLJA', 'KAJA: läks talveks ära', 'ÕLUT ON V'], { y: Y2, fx: 'baa', add: 'org vastas sulle' });
        K.uks(0, .55, 0, { to: null, y: Y2, label: 'Roni alla' }); K.uks(.55, 0, PI / 2, { to: 'pesa1', y: Y2, label: 'Roni alumisse pessa' });
      } }
    }, tapp: []
  });
}
