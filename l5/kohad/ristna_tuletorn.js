// Ristna tuletorn: the red metal tower at the western tip of Hiiumaa, and the surfers' beach down the west shore. Frame: the door looks +z (south), +x east.
{
  const PI = Math.PI, PU = 0xb33229, P2 = 0x9c2a22, AK = 0x2a3038, X = -153947, Z = 52939, H = 22.5, BZ = 86, r = y => 2.7 - .7 * Math.max(0, y) / 21.5;
  const keha = (K, P, lahe) => {
    if (!lahe) { P.toru(PU, 0, -2, 0, 2.8, 2, 23.5, 8); P.toru(0x3a3a3e, 0, 21.5, 0, 3.1, 3.1, 1, 8); P.toru(0x9fd0e0, 0, 22.5, 0, 1.6, 1.6, 2.8, 8); P.toru(PU, 0, 25.3, 0, 1.95, .1, 2, 8); return; }
    P.toru(0x9a958a, 0, -2, 0, 3.6, 3.6, 2.35, 12); P.ketas(0x8a857a, 0, .35, 0, 3.6, 12);
    for (let i = 0, y = .35; y < 21.5; i++, y += 3.5) { const y1 = Math.min(21.5, y + 3.5); P.toru(i % 2 ? P2 : PU, 0, y, 0, r(y), r(y1), y1 - y, 12); P.toru(0x80221c, 0, y1 - .1, 0, r(y1) + .08, r(y1) + .08, .12, 12); }
    // the ribs that hold the old iron
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6, c = Math.cos(a), s = Math.sin(a), q = (u, o, y) => [s * (r(y) + o) + c * u, y, c * (r(y) + o) - s * u]; P.nel(0x8a241e, q(-.12, .18, .35), q(.12, .18, .35), q(.12, .1, 21.4), q(-.12, .1, 21.4)); for (const k of [-1, 1]) k < 0 ? P.nel(0x8a241e, q(-.12, -.05, .35), q(-.12, .18, .35), q(-.12, .1, 21.4), q(-.12, -.05, 21.4)) : P.nel(0x8a241e, q(.12, .18, .35), q(.12, -.05, .35), q(.12, -.05, 21.4), q(.12, .1, 21.4)); }
    for (let i = 0; i < 4; i++) { const y = 5 + i * 4.4, R = r(y) + .06; P.nel(0xf0e8d8, [-.36, y - .1, R], [.36, y - .1, R], [.36, y + .9, R - .03], [-.36, y + .9, R - .03]); P.nel(AK, [-.24, y, R + .03], [.24, y, R + .03], [.24, y + .78, R], [-.24, y + .78, R]); }
    LAAS.latern(K, P, { y: H, g: 3.1, r: 1.6, h: 2.8, kate: PU, sein: PU });
  };
  // a surfboard: a long pointed plank, seen from both sides
  const laud = (K, col, riba) => { const g = new THREE.Group(), S = new THREE.Shape(); S.moveTo(0, -1.1); S.quadraticCurveTo(.42, -.7, .3, .2); S.quadraticCurveTo(.2, .85, 0, 1.2); S.quadraticCurveTo(-.2, .85, -.3, .2); S.quadraticCurveTo(-.42, -.7, 0, -1.1); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .08, bevelEnabled: false, curveSegments: 6 }), K.mat(col)); g.add(m); const s = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.7, .1), K.mat(riba)); s.position.set(0, 0, .04); g.add(s); return g; };
  Koht({
    id: 'ristna_tuletorn', nimi: 'Ristna tuletorn', x: X, z: Z, a: 0, r: 34, kaugus: 700, takso: [-153917, 52888, 0],
    valis(K) {
      const P = LAAS.pliiats(K), y0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - y0, meri = -y0;
      keha(K, P, 1); P.kast(0x80221c, -.8, .35, 2.4, .8, 2.75, 2.76); P.kast(0x3a2a22, -.55, .35, 2.6, .55, 2.45, 2.82); P.kast(0x8d887e, -1, -1, 2.7, 1, .15, 4);
      K.ring(0, 0, 2.95, -3, 40);
      LAAS.tegu(K, 'uks', 0, 3.7, 'Kopsi torni', () => { K.G.fx('clank'); LAAS.ytle(K, 'kops', ['BOMM. puha metall', 'keegi ei ava. majakavaht on lainel', 'torn on punane, käsi ka nüüd']); });
      LAAS.tegu(K, 'tipp', -4.5, 3.5, 'Vaata tippu', () => LAAS.ytle(K, 'tipp', ['punane nagu Torja nina', 'saare kõige lääne pool, edasi ujud', 'sõdu nähtud, augud kinni lapitud']));
      // the beach: walk west from the tower until the ground meets the sea
      let sx = -300; while (sx > -420 && maa(sx, BZ) + y0 > .15) sx -= 1;
      const yk = (x, z) => Math.max(meri, maa(x, z));
      [[5, -5, 0xf2d23a, PU], [6, -2.6, 0x2fa8c0, 0xf4f4f4], [5.4, -.4, 0xf4f4f4, 0xe0602a], [7, 4.5, 0x5fbf5a, 0x222222]].forEach(([dx, dz, c, c2], i) => { const x = sx + dx, z = BZ + dz, y = yk(x, z), b = laud(K, c, c2); b.position.set(x, y + .85, z); b.rotation.set(i == 3 ? -PI / 2 : -.12, PI / 2 - .3 + i * .2, 0, 'YXZ'); if (i == 3) b.position.y = y + .1; K.g.add(b); if (i < 3) K.ring(x, z, .25, y - 1, y + 2); });
      const vy = yk(sx + 8, BZ + 2); P.kast(0xd84a3a, sx + 7.4, vy - .1, BZ + 1, sx + 8.6, vy + .04, BZ + 3); P.kast(0xf2ead0, sx + 7.4, vy - .09, BZ + 1.7, sx + 8.6, vy + .045, BZ + 2.3); P.kast(0x3a6ab0, sx + 9, vy - .1, BZ - 1.6, sx + 9.7, vy + .5, BZ - .9); K.takista(sx + 9, vy - 1, BZ - 1.6, sx + 9.7, vy + .5, BZ - .9);
      const s = K.silt('SURF', 1.6, .6, { bg: '#f4f0e0', fg: '#1a5a80' }); s.position.set(sx + 12, yk(sx + 12, BZ - 4) + 1.5, BZ - 4); s.rotation.y = PI / 2; K.g.add(s); P.kast(0x5a4636, sx + 11.9, vy - 1, BZ - 4.05, sx + 11.98, yk(sx + 12, BZ - 4) + 1.3, BZ - 3.95);
      P.lopp(); LAAS.kiir(K, H + 1.4);
      const rx = sx + 5.5, rz = BZ + 6, ry = yk(rx, rz);
      const surfar = K.inimene({ x: rx, z: rz, y: ry, a: -PI / 2, nimi: 'surfar Rauno', pose: 'seisab', jutt: ['lained on täna suured. põlvini', 'vesi on kuus kraadi, täiesti suvi', 'laud all, mure maas', 'siin lõpeb Eesti, edasi on ainult märg', 'kalipso on kitsas, aga kitsas on soe'], look: { top: 0x14181e, hair: 0xd8b860, age: 27 } });
      LAAS.tegu(K, 'kohv', sx + 9.3, BZ - .6, 'Joo termosest teed', () => { K.G.fx('gulp'); LAAS.ytle(K, 'tee', ['soe tee. kõht elab', 'Rauno tee, rummi maitsega. vist']); }, { y: yk(sx + 9.3, BZ - .6), r: 1.3 });
      const oma = laud(K, 0xf2d23a, PU); oma.visible = false; oma.rotation.order = 'YXZ'; K.g.add(oma); K.lahti(oma); oma.userData.kaugelt = 1;
      let sc = null, t = 0;
      const lopp = txt => { const G = K.G; if (!sc) return; const o = sc.out; if (G.P.sc === sc) { G.P.sc = null; G.P.p.set(o[0], o[1], o[2]); G.P.v.set(0, 0, 0); G.P.face = o[3]; } sc = null; oma.visible = false; if (txt) G.say(G.P, txt, 2.6); };
      LAAS.tegu(K, 'surf', sx + 2, BZ - 1.5, 'Mine surfama', () => {
        const G = K.G; if (G.P.sc) return; t = 0; const q = G.koht(K, sx + 2, BZ - 1.5, -PI / 2, yk(sx + 2, BZ - 1.5));
        sc = G.P.sc = { x: q.x, y: .1, z: q.z, face: -PI / 2, out: [q.x, q.y, q.z, PI / 2], cam: [-PI / 2, .22, 6], pose: (m, tt) => { m.legL.rotation.set(-.35, 0, -.2); m.legR.rotation.set(.25, 0, .2); m.armL.rotation.set(0, 0, -1.3 + Math.sin(tt * 3) * .25); m.armR.rotation.set(0, 0, 1.3 + Math.sin(tt * 3) * .25); } };
        oma.visible = true; G.say(surfar, 'põlved kõveraks, ära karju', 2.4); if (!K.o.surf) { K.o.surf = 1; G.add(120, 'surfasid Hiiumaa lääneotsas'); }
      }, { y: yk(sx + 2, BZ - 1.5), r: 2.2 });
      K.tegu({ id: 'maha', x: sx, z: BZ, sc: 1, label: 'Tule kaldale', on: () => !!sc && K.G.P.sc === sc, fn: () => lopp('varbaid enam pole') });
      K.tick(dt => {
        if (!sc) return; const G = K.G; if (G.P.sc !== sc) { sc = null; oma.visible = false; return; }
        const a = t; t += dt; const lx = sx - 11 + 4 * Math.cos(t * .55), lz = BZ + 13 * Math.sin(t * .35), vx = -2.2 * Math.sin(t * .55), vz = 4.55 * Math.cos(t * .35), y = .1 + Math.sin(t * 2.3) * .12;
        sc.x = X + lx; sc.z = Z + lz; sc.y = y; sc.face = Math.atan2(vx, vz); sc.cam[0] = -PI / 2; oma.position.set(lx, y + meri - .02, lz); oma.rotation.set(PI / 2, sc.face, 0);
        if (a < 4 && t >= 4) G.say(G.P, 'MA SÕIDAN', 2); if (a < 9 && t >= 9) G.say(surfar, 'nagu kartulikott, aga püsid', 2.4); if (t > 14) { G.toast('PLÄRTS', 'huge'); lopp('külm KRT külm'); }
      });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS.pliiats(K); keha(K, P, 0); P.lopp(); },
    sees: {}, tapp: []
  });
}
