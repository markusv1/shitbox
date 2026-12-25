// Kaarma maalinn: an old grassy ring rampart in a clearing, one gate on the north side; walk and run on its top. Frame: the middle of the ring, +x east.
{
  const T = THREE, PI = Math.PI, RX = 38, RZ = 26, LAI = 5, KORG = 2.8, X = -128983, Z = 119393;
  const raadius = t => 1 / Math.hypot(Math.cos(t) / RX, Math.sin(t) / RZ);
  // height of the rampart over the field, the gate is at the angle -PI/2
  const vall = (x, z) => { const t = Math.atan2(z, x), r = raadius(t), d = Math.hypot(x, z) - r; if (Math.abs(d) >= LAI) return 0; const g = Math.min(1, Math.max(0, (Math.hypot(x, z + RZ) - 2.5) / 4)); return KORG * (Math.cos(PI * d / LAI) + 1) / 2 * g * g * (3 - 2 * g); };
  Koht({
    id: 'kaarma_linnus_x', nimi: 'Kaarma maalinn', x: X, z: Z, a: 0, r: 45, kaugus: 500, takso: [-128990, 119352, 0], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - K.raam.y : 0, y = (x, z) => maa(x, z) + vall(x, z), o = K.o;
      const P = [], C = [], col = new T.Color(), N = 120, M = 10;
      const v = (i, j) => { const t = i / N * PI * 2, r = raadius(t) + (j / M * 2 - 1) * LAI, x = Math.cos(t) * r, z = Math.sin(t) * r; return [x, y(x, z) + .06, z, j]; };
      for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) for (const q of [v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j), v(i + 1, j + 1), v(i, j + 1)]) { P.push(q[0], q[1], q[2]); col.setHex(q[3] == 5 ? 0x9a8a62 : q[3] == 4 || q[3] == 6 ? 0x76823e : [0x62783a, 0x6a7e3c][q[3] & 1]); C.push(col.r, col.g, col.b); }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(C, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(new Array(P.length / 3 * 2).fill(0), 2)); geo.computeVertexNormals();
      K.mesh(geo, K.mat(0xffffff, { vertexColors: true, side: T.DoubleSide }));
      K.pind(-RX - LAI, -RZ - LAI, RX + LAI, RZ + LAI, (x, z) => vall(x, z) > .02 ? y(x, z) : -1e9);
      // limestone poking out of the slopes
      for (let i = 0; i < 46; i++) { const t = i * 2.399, r = raadius(t) + ((i * 7) % 11 / 11 - .5) * LAI * 1.5, x = Math.cos(t) * r, z = Math.sin(t) * r; if (Math.hypot(x, z + RZ) < 5) continue; const m = K.mesh(new T.DodecahedronGeometry(.2 + (i % 4) * .09), K.mat([0xbab6a8, 0xa8a496, 0xc8c2b0][i % 3]), x, y(x, z), z); m.rotation.set(i, i * 2, 0); m.scale.y = .6; }
      const post = (x, z, h) => K.box(x - .09, maa(x, z) - .5, z - .09, x + .09, maa(x, z) + h, z + .09, K.mat(0x6a4a2c));
      post(3.4, -RZ - 5, 1.4); const s = K.silt('KAARMA MAALINN\nvall vanade saarlaste ajast', 2, .7, { bg: '#f1ebda', fg: '#2a2418' }); s.position.set(3.4, maa(3.4, -RZ - 5) + 1.6, -RZ - 5.12); s.rotation.y = PI; K.g.add(s);
      const taat = K.inimene({ x: -3.5, z: -RZ + 8, y: maa(-3.5, -RZ + 8), a: PI, pose: 'seisab', nimi: 'külavanem Juhan', look: { age: 77, beard: true, hair: 0xd8d4cc, top: 0x6a5434 }, jutt: ['siin peideti end ja lehmad ka', 'vall oli kõrgem, puud peal', 'ring jalgsi, noored jooksevad', 'kaevata ei tohi, maa mäletab'] });
      let jooks = null;
      K.tegu({ id: 'jooks', x: 0, z: -RZ + 1.5, y: y(0, -RZ + 1.5), r: 3, label: 'Jookse ring vallil', on: () => !jooks, fn: () => { jooks = { a: null, s: 0, t: 0 }; G().say(taat, 'harjale ja ring peale. läks', 2.6); G().toast('roni vallile ja jookse'); } });
      K.tegu({ id: 'vaade', x: RX, z: 0, y: y(RX, 0), r: 4, label: 'Vaata vallilt', fn: () => G().say(G().P, K.pick(['siit näeb vaenlast ja poodi', 'ainult mets ja mets', 'ma oleks hea pealik']), 2.6) });
      K.tick(dt => { if (!jooks) return; const g = G(), [x, z] = g.W.kohalik(K.raam, g.P.p.x, g.P.p.z); jooks.t += dt;
        if (Math.hypot(x, z) > 70 || jooks.t > 180 || g.P.car) { jooks = null; return g.toast('ring jäi pooleli', 'bad'); }
        if (vall(x, z) < 1.2) return; const a = Math.atan2(z, x); if (jooks.a !== null) { const d = Math.atan2(Math.sin(a - jooks.a), Math.cos(a - jooks.a)); if (Math.abs(d) < .7) jooks.s += d; } jooks.a = a;
        if (Math.abs(jooks.s) > PI * 2 - .8) { const t = Math.round(jooks.t); jooks = null; g.fx('big'); g.say(taat, t < 40 ? 'nagu põder' : t < 70 ? 'päris kobe' : 'lehm käib kiiremini', 2.6); g.toast('ring ' + t + ' sekundiga'); if (!o.ring) { o.ring = 1; g.add(100, 'jooksid maalinna vallil'); } } });
    }
  });
}
