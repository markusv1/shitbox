// The turn off the main road to the sauna: level 2's wooden VÕRU SAUN signpost (the arrow along road 25136) and Greg waiting by the road as he did then.
{
  const T = THREE, PI = Math.PI, PUU = 0x8a5a2f, SX = -13, SZ = -11.5, GX = -20.5, GZ = -12, POORD = -105 * PI / 180;
  function valis(K) {
    const G = K.G, c = col => K.mat(col), maa = (x, z) => G.W.ground(...K.linna(x, z)) - K.raam.y;
    const tahvel = K.tex(640, 400, g => {
      for (const [y, vas] of [[0, 1], [200, 0]]) {
        g.fillStyle = '#6b4526'; g.fillRect(0, y, 640, 200); g.fillStyle = '#7d5432'; for (let i = 0; i < 4; i++) g.fillRect(0, y + i * 50 + 4, 640, 40); g.fillStyle = '#fff3d0'; g.font = '92px "Lilita One",sans-serif'; g.textAlign = 'center'; g.fillText('VÕRU SAUN', vas ? 375 : 265, y + 134, 450);
        const nool = [[510, 82], [560, 82], [560, 50], [624, 100], [560, 150], [560, 118], [510, 118]]; g.beginPath(); nool.forEach(([x, q], i) => g[i ? 'lineTo' : 'moveTo'](vas ? 640 - x : x, y + q)); g.fill();
      }
    });
    const silt = (rida, w, h, x, y, z, a, p) => { const q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, (rida ? 0 : .5) + u.getY(i) * .5); const m = K.mesh(q, tahvel, x, y, z, p); m.rotation.y = a; return m; };
    const s = new T.Group(); s.position.set(SX, maa(SX, SZ), SZ); s.rotation.y = POORD; K.g.add(s);
    silt(0, 4.2, 1.31, 0, 2.3, .06, 0, s); silt(1, 4.2, 1.31, 0, 2.3, -.06, PI, s); K.mesh(new T.BoxGeometry(4.2, 1.31, .1), c(PUU), 0, 2.3, 0, s); K.mesh(new T.BoxGeometry(4.4, .14, .3), c(0x5a3a1e), 0, 3.02, 0, s);
    for (const q of [-1.6, 1.6]) { K.mesh(K.cyl(.09, .1, 3.4, 7), c(PUU), q, 1.3, -.14, s); K.ring(SX + q * Math.cos(POORD), SZ - q * Math.sin(POORD), .12, -2, 3); }
    K.tegu({ id: 'silt', x: SX - 1, z: SZ - .3, r: 2.4, label: 'Loe silti', on: () => !G.P?.sc && !G.P?.car, fn: () => G.say(G.P, ['sauna veel kolm kilomeetrit', 'nool näitab, ära vaidle', 'keera vasakule, VÕRU SAUN'][(K.o.silt = ((K.o.silt ?? -1) + 1) % 3)], 2.6) });
    const nimed = ['Geg', 'Greg', 'Grego', 'Gergor'], gy = maa(GX, GZ);
    const geg = K.inimene({ x: GX, y: gy, z: GZ, a: 0, pose: 'viip', nimi: G.pick(nimed), look: { woman: false, hair: 0x2a1c14, hairStyle: 'short', stache: false, beard: false, top: 0x55636e, bottom: 0x2c3440, age: 27, belly: -.1 } });
    K.mesh(K.cyl(.22, .22, 1.5, 9), c(0x6a4a2a), GX - 1.6, gy + .22, GZ - .2).rotation.z = PI / 2; K.takista(GX - 2.35, gy - 1, GZ - .42, GX - .85, gy + .44, GZ + .02); K.iste(GX - 1.6, GZ - .2, 0, { h: gy + .46 });
    for (const [x, z] of [[-.7, -.5], [-.55, .1], [-2.6, .2], [-2.45, -.6]]) K.mesh(K.cyl(.033, .033, .12, 7), c(0xd8b23a), GX + x, maa(GX + x, GZ + z) + .06, GZ + z);
    let koneleb = 0;
    const jutud = ['aga istekohad täis', 'ma ootan siin teisest levelist saati', 'kas pagasis on ruumi v', 'mu nimi on Gergor. vist', 'sauna poole, nool näitab'];
    K.tegu({ id: 'geg', x: GX, z: GZ + .2, y: gy, r: 2.4, label: () => K.o.raagitud ? 'Räägi teeäärsega' : 'Karju Grego peale', on: () => !G.P?.sc && !G.P?.car && !koneleb, fn: () => {
      if (K.o.raagitud) return G.say(geg, jutud[(K.o.jutt = ((K.o.jutt ?? -1) + 1) % jutud.length)], 2.6);
      koneleb = 1; G.say(G.P, 'tra sa ketid seal võsas, tule masina peale', 2.6); G.hiljem(3.2, () => G.say(geg, 'aga istekohad täis', 2.4)); G.hiljem(5.9, () => { G.say(G.P, 'tra hüppa pagassi ss', 2.4); K.o.raagitud = 1; koneleb = 0; G.add(20, 'rääkisid Gregiga'); });
    } });
    let hyydis = 0;
    K.tick(() => { const p = G.P; if (!p || hyydis) return; const [x, z] = G.W.kohalik(K.raam, p.p.x, p.p.z); if (Math.hypot(x - GX, z - GZ) > 24) return; hyydis = 1; const l = (G.crew || []).filter(g => g.m?.g.visible && g.p?.distanceTo(p.p) < 14); G.say(l.length ? G.pick(l) : p, 'OU GREGO SEISAB TEE ÄÄRES', 2.6); });
  }
  Koht({ id: 'voru_teeots', nimi: 'Võru sauna teeots', x: 132169, z: 170001, a: 0, r: 30, kaugus: 420, etak: [], takso: [132162, 169999, 1.31], valis });
}
