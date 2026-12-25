// Valgeranna adventure park: rope tracks between platforms up in the pines behind the white beach, a slide and a zip line down. Frame: +z south to the sea, +x east.
{
  const T = THREE, PI = Math.PI, H = 2.9, PUIT = 0x9a7248, TUME = 0x5a4230, KOIS = 0xd8c48a;
  const PLAT = [[-12, -11], [0, -11], [12, -11], [12, 3]], TYVI = [[-1.45, 0], [0, -1.45], [0, -1.45], [1.45, 0]];
  const PUUD = [[-20, -16, 11], [-18, -6, 13], [-21, 4, 10], [-17, 14, 12], [-8, -19, 12], [-5, -2, 14], [3, -20, 11], [6, -4, 13], [19, -15, 12], [20, -3, 14], [18, 10, 11], [4, 8, 12], [-12, 3, 13], [-2, 17, 10], [7, 21, 12], [-20, 23, 11], [16, 22, 13], [-9, 25, 9], [1, 27, 10], [22, 19, 10], [-24, -8, 12], [24, 6, 13], [-14, -23, 10], [10, -22, 12]];
  function valis(K) {
    const G = () => K.G, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const CY = (x, y, z, rt, rb, h, c, n = 7) => K.mesh(new T.CylinderGeometry(rt, rb, h, n), K.mat(c), x, y + h / 2, z);
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const riba = (a, b, c, r = .03) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), m = K.mesh(new T.CylinderGeometry(r, r, l, 4), K.mat(c), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: o.y ?? 0, r: o.r || 1.4, label, on: o.on, fn: () => { const g = G(); if (o.fx) g.fx(o.fx); if (read) g.say(o.kes?.() || g.P, read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; g.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    const Y = Math.max(...PLAT.map(([x, z]) => maa(x, z))) + H;
    const manniku = (x, z, h) => { const y = maa(x, z); CY(x, y - .2, z, .1, .27, h, 0x8a5434); for (const [k, r] of [[.62, 2.1], [.76, 1.7], [.9, 1.1]]) K.mesh(new T.ConeGeometry(r, h * .22, 8), K.mat(k > .8 ? 0x3f6a38 : 0x315a30), x, y + h * k + h * .08, z); K.ring(x, z, .3, y - 1, y + 2.4); };
    for (const [x, z, h] of PUUD) manniku(x, z, h);
    // platforms round a trunk, with a rail on every side that has no way off it
    const piire = (x0, z0, x1, z1, y = Y) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 1.5)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; B(x - .04, y, z - .04, x + .04, y + 1.05, z + .04, TUME); } for (const k of [.55, 1.02]) riba([x0, y + k, z0], [x1, y + k, z1], KOIS); K.takista(Math.min(x0, x1) - .08, y, Math.min(z0, z1) - .08, Math.max(x0, x1) + .08, y + 1.25, Math.max(z0, z1) + .08); };
    PLAT.forEach(([x, z], i) => {
      B(x - 2, Y - .16, z - 2, x + 2, Y, z + 2, PUIT); K.pind(x - 2, z - 2, x + 2, z + 2, Y);
      const [u, w] = TYVI[i], tx = x + u, tz = z + w, y = maa(tx, tz); CY(tx, y - .2, tz, .16, .32, Y - y + 8, 0x8a5434); for (const [k, r] of [[5.2, 2], [6.6, 1.6], [8, 1]]) K.mesh(new T.ConeGeometry(r, 1.8, 8), K.mat(0x315a30), tx, Y + k, tz); K.ring(tx, tz, .32, y - 1, Y + 3);
      for (const [a, b] of [[-1.7, -1.7], [1.7, -1.7], [-1.7, 1.7], [1.7, 1.7]]) if (a * u + b * w > 0 || !i) riba([tx, Y - 1.5, tz], [x + a, Y - .12, z + b], TUME, .07);
      silt(String(i + 1), .5, .5, tx, Y + 1.5, tz + .34, 0, { bg: '#f2c230', fg: '#2a1a10' });
    });
    for (const [a, b] of [[[-14, -13], [-13.4, -13]], [[-10.6, -13], [-10, -13]], [[-2, -13], [2, -13]], [[10, -13], [14, -13]], [[-14, -13], [-14, -9]], [[-14, -9], [-13.4, -9]], [[-10.6, -9], [-10, -9]], [[-10, -13], [-10, -11.75]], [[-10, -10.25], [-10, -9]], [[-2, -13], [-2, -11.75]], [[-2, -10.25], [-2, -9]], [[2, -13], [2, -11.65]], [[2, -10.35], [2, -9]], [[10, -13], [10, -11.65]], [[10, -10.35], [10, -9]], [[14, -13], [14, -9]], [[-2, -9], [2, -9]], [[10, -9], [11.2, -9]], [[12.8, -9], [14, -9]], [[10, 1], [11.2, 1]], [[12.8, 1], [14, 1]], [[14, 1], [14, 5]], [[10, 1], [10, 2.3]], [[10, 3.7], [10, 5]], [[10, 5], [11.4, 5]], [[12.6, 5], [14, 5]]]) piire(...a, ...b);
    // the ramp up to the first platform
    const z0 = -18.4, g0 = maa(-12, z0), rk = z => g0 + (Y - g0) * (z - z0) / (-13 - z0);
    K.pind(-13.3, z0, -10.7, -13, (x, z) => rk(z)); K.pind(-13.3, -13.1, -10.7, -12.9, Y);
    for (let z = z0; z < -13.05; z += .45) B(-13.3, rk(z) - .05, z, -10.7, rk(z + .22), z + .4, PUIT);
    for (const x of [-13.3, -10.7]) { riba([x, g0 + 1, z0], [x, Y + 1, -13], KOIS, .04); riba([x, g0 - .15, z0], [x, Y - .15, -13], TUME, .09); for (let z = z0; z < -13; z += 1.35) { const y = rk(z); B(x - .05, maa(x, z) - .1, z - .05, x + .05, y + 1, z + .05, TUME); K.takista(x - .08, y - .1, z, x + .08, y + 1.15, z + 1.35); } }
    // bridge 1: loose planks, 2: two logs, 3: a net
    K.pind(-10.2, -11.75, -1.8, -10.25, Y); for (let x = -9.95, i = 0; x < -2.1; x += .5, i++) B(x, Y - .1 - (i % 3) * .015, -11.75 + (i % 2) * .1, x + .34, Y - (i % 3) * .015, -10.25 - ((i + 1) % 2) * .1, PUIT);
    K.pind(1.8, -11.65, 10.2, -10.35, Y); for (const z of [-11.35, -10.65]) riba([2, Y - .24, z], [10, Y - .24, z], 0x8a5434, .26);
    K.pind(11.2, -9.2, 12.8, 1.2, Y); for (let z = -9; z <= 1.01; z += .55) riba([11.2, Y - .06, z], [12.8, Y - .06, z], KOIS, .06); for (let x = 11.3; x <= 12.75; x += .35) riba([x, Y - .1, -9], [x, Y - .1, 1], KOIS);
    for (const [a, b] of [[[-10, -11.75], [-2, -11.75]], [[-10, -10.25], [-2, -10.25]], [[2, -11.65], [10, -11.65]], [[2, -10.35], [10, -10.35]], [[11.2, -9], [11.2, 1]], [[12.8, -9], [12.8, 1]]]) piire(...a, ...b);
    // the slide off platform 4 and the zip line from its west side
    const lx = 12, lz0 = 5, lz1 = 12, ly = maa(lx, lz1 + .5) + .25, liug = k => [lx, Y + (ly - Y) * k, lz0 + (lz1 - lz0) * k];
    for (const [dx, k, c, r] of [[-.45, .28, 0xd8382c, .07], [.45, .28, 0xd8382c, .07], [-.22, 0, 0xf2c230, .24], [.22, 0, 0xf2c230, .24]]) riba([lx + dx, Y + k - .12, lz0], [lx + dx, ly + k - .12, lz1], c, r);
    for (const x of [11.4, 12.6]) B(x - .06, maa(x, 8.5) - .1, 8.44, x + .06, (Y + ly) / 2 - .3, 8.56, TUME);
    K.takista(11.45, maa(12, 10) - .5, 8.5, 12.55, maa(12, 10) + 1.1, 12);
    const tz = 15, tx = -6, ty = maa(tx, tz);
    B(tx - .15, ty - .2, tz + .5, tx + .15, ty + 2.6, tz + .8, TUME, true); B(9.75, Y, 1.9, 9.95, Y + 2.5, 2.1, TUME);
    riba([9.85, Y + 2.4, 2], [tx, ty + 2.45, tz + .65], 0x8a9096, .025);
    let soit = null;
    const lopp = () => { const g = G(), q = soit; soit = null; if (g.P.sc !== q.sc) return; g.P.sc = null; g.P.p.set(...q.sc.out.slice(0, 3)); g.P.v.set(0, 0, 0); g.P.face = q.sc.out[3]; q.valmis(); };
    const algus = (tee, kestus, pose, cam, valja, a, valmis) => { const g = G(); if (g.P.sc) return; const [X, Z] = K.linna(valja[0], valja[1]), [x, y, z] = tee(0), [SX, SZ] = K.linna(x, z); const sc = g.P.sc = { x: SX, y: K.raam.y + y, z: SZ, face: a, pose, cam, out: [X, K.raam.y + maa(valja[0], valja[1]), Z, a] }; soit = { sc, t: 0, tee, kestus, valmis }; };
    K.tick(dt => { const q = soit; if (!q) return; if (G().P.sc !== q.sc) { soit = null; return; } q.t += dt; const k = Math.min(1, q.t / q.kestus), [x, y, z] = q.tee(k * k * (1.6 - .6 * k)), [X, Z] = K.linna(x, z); q.sc.x = X; q.sc.y = K.raam.y + y; q.sc.z = Z; if (k >= 1) lopp(); });
    const rippub = (m, t) => { m.armL.rotation.set(-2.9, 0, .15); m.armR.rotation.set(-2.9, 0, -.15); m.legL.rotation.set(-.5 + Math.sin(t * 6) * .2, 0, 0); m.legR.rotation.set(-.3 - Math.sin(t * 6) * .2, 0, 0); };
    const rada = () => { const g = G(); if (K.o.tipp == 15 && !K.o.labi) { K.o.labi = 1; g.add(80, 'tegid seiklusraja läbi'); g.toast('kõik neli platvormi ja alla ka', 'huge'); } };
    const platvorm = i => { K.o.tipp = (K.o.tipp || 0) | 1 << i; };
    tegu('liug', 12, 4.2, 'Lase liugu', null, { y: Y, r: 1.5, fx: 'swing', tee: () => algus(liug, 2.2, (m, t) => { G().sitLow(m, t); m.armL.rotation.x = m.armR.rotation.x = -2.4; }, [PI * .75, .3, 6], [12, 13.2], 0, () => { platvorm(3); G().say(G().P, G().pick(['püksid on nüüd kuumad', 'veel!', 'liiv läks igale poole', 'ma sain kiiruskaameraga pildi']), 2.6); rada(); }) });
    tegu('tross', 10.6, 3, 'Sõida trossiga alla', null, { y: Y, r: 1.6, fx: 'skid', tee: () => algus(k => [9.85 + (tx - 9.85) * k, Y + .25 + (ty + .3 - Y - .25) * k - Math.sin(k * PI) * .5, 2 + (tz + .65 - 2) * k], 3.4, rippub, [-PI * .35, .2, 7], [tx + .6, tz - .6], -.9, () => { platvorm(3); G().fx('ow'); G().say(G().P, G().pick(['AAAA... juba v', 'post tuli vastu', 'käed venisid pikemaks', 'nagu Tarzan, ainult paksem']), 2.6); rada(); }) });
    tegu('vaade', -12, -9.8, 'Vaata alla', ['üsna kõrge on', 'ära vaata alla. vaatasin', 'opel paistab nagu mänguauto'], { y: Y, p: [15, 'ronisid esimesele platvormile'], tee: () => platvorm(0) });
    tegu('raputa', -6, -11, 'Raputa silda', ['lauad on lahti meelega v', 'keegi all karjus', 'sild kriiksub, mina ka'], { y: Y, fx: 'boing', p: [15, 'raputasid rippsilda'] });
    tegu('karju', 0, -10, 'Karju nagu Tarzan', ['AAAA-IAAA-IAAA', 'oravad lahkusid', 'rand kuulis ja ei vastanud'], { y: Y, r: 1.8, fx: 'karje', p: [15, 'karjusid männi otsas'], tee: () => platvorm(1) });
    tegu('palk', 6, -11, 'Tasakaalusta palgil', ['käed laiali, silmad kinni', 'palk on ümmargune, mina ka', 'peaaegu', 'ma olen loomalt inimeseks tagasi'], { y: Y });
    const orav = () => { const m = K.mesh(new T.SphereGeometry(.14, 8, 6), K.mat(0xb8622c), 13.3, Y + 1.2, -12.2), s = K.mesh(new T.SphereGeometry(.11, 8, 6), K.mat(0xc8742c), 13.45, Y + 1.38, -12.25); riba([13.2, Y, -12.2], [13.3, Y + 1.1, -12.2], TUME, .05); return [m, s]; };
    orav(); tegu('orav', 12.6, -11.2, 'Räägi oravaga', ['orav tahab kiivrit', 'ta vaatas mind kui käbi', 'orav ütles, et pilet tuleb osta', 'ta sõi mu krõpsu'], { y: Y, r: 1.8, p: [15, 'rääkisid oravaga'], tee: () => platvorm(2) });
    // the booth of the park
    { const x = -4, z = -23, y = maa(x, z); B(x - 1.6, y - .3, z - 1.2, x + 1.6, y + 2.3, z + .2, 0x6f8a4a, true); B(x - 1.9, y + 2.3, z - 1.4, x + 1.9, y + 2.5, z + .8, TUME); B(x - 1.3, y + 1, z + .2, x + 1.3, y + 1.1, z + .5, PUIT); silt('VALGERANNA\nSEIKLUSPARK', 2.6, .8, x, y + 1.75, z + .23, 0, { bg: '#f2c230', fg: '#23421a' }); for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.15, 8, 5, 0, PI * 2, 0, PI / 2), K.mat([0xd8382c, 0x2c6ab8, 0xf2f2ea, 0xf2a21a][i]), x - 1 + i * .65, y + 1.12, z + .35);
      const j = K.inimene({ x: x + 2.4, z: z + .8, y: maa(x + 2.4, z + .8), a: -.3, look: { top: 0xf2a21a, pants: 0x2f3236, hat: 1, age: 24 }, nimi: 'juhendaja Siim', jutt: ['karabiin kinni, siis jalg', 'kaks konksu, mõlemad ei tohi lahti olla', 'eile jäi üks onu keset silda magama', 'trossi peal ei sööda viinerit', 'kes karjub, maksab topelt. nali'] });
      tegu('rakmed', x + 1, z + 1.3, 'Võta kiiver ja rakmed', ['kiiver pigistab, järelikult sobib', 'rakmed läksid jalge vahelt tihedaks', 'nüüd näen välja nagu elektrik'], { y: maa(x + 1, z + 1.3), fx: 'clank', p: [20, 'panid rakmed selga'] }); void j; }
    silt('RADA ALGAB SIIT', 2.4, .45, -9.4, maa(-9.4, -18) + 1.3, -18, PI, { bg: '#23421a', fg: '#f2efe2' }); B(-9.46, maa(-9.4, -18) - .1, -17.98, -9.34, maa(-9.4, -18) + 1.1, -17.9, TUME, true);
    // the beach behind the pines
    { for (const [x, z, c] of [[-10, 40, 0xd8382c], [-3, 42, 0x2c6ab8], [6, 41, 0xf2c230]]) { const y = maa(x, z); B(x - .6, y - .05, z - 1, x + .6, y + .05, z + 1, c); CY(x + 1.1, y - .1, z, .03, .03, 1.9, 0xe8e6e0, 5); K.mesh(new T.ConeGeometry(1.1, .45, 8), K.mat(c), x + 1.1, y + 1.95, z); K.ring(x + 1.1, z, .08, y - .5, y + 1.9); }
      const y = maa(-3, 42); K.inimene({ x: -10, z: 40, y: maa(-10, 40), a: 0, pose: 'magab', look: { top: 0xc86a5a, pants: 0x2c6ab8, age: 50 }, nimi: 'peesitaja', jutt: ['ära varja päikest', 'jõulud ja liiv on soe, ära küsi', 'mine oma köie otsa'] });
      tegu('pikuta', -3, 41, 'Viska liivale pikali', ['valge liiv, nagu jahu', 'siia jääkski', 'liiv on kõrvas järgmised kolm päeva'], { y, p: [15, 'peesitasid Valgerannas'], tee: () => { const g = G(), [X, Z] = K.linna(-3, 42); g.P.sc = { x: X, y: K.raam.y + y - .05, z: Z, face: PI, iste: 1, pose: m => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); }, cam: [0, .5, 4.5], out: [X, K.raam.y + y, Z, 0] }; } }); }
  }
  Koht({ id: 'valgeranna', nimi: 'Valgeranna seikluspark', x: -20160, z: 116115, a: 0, r: 38, kaugus: 300, etak: [], jata: true, valis, takso: [-20158, 116062, 1.3], tapp: [] });
}
