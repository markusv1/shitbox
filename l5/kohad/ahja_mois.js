// Ahja mõisahoone, now a school: a long late-baroque two-storey house with a high half-hipped red roof, a middle risalit with a gable, chimneys, stone steps and a school bell. Frame: the middle of the house, +z the front (south, the pond).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe0b87a, VA = 0xf2eee0, KL = 0x34505e, KIVI = 0x8d877c, KATUS = 0x9a4430, PU = 0x5a3a24;
  Koht({
    id: 'ahja_mois', nimi: 'Ahja mõis', x: 138452.1, z: 131969, a: .198, r: 34, kaugus: 450, etak: [334783], takso: [138456, 131984, 1.77], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#f2eee0', fg = '#3a2010') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const utle = (s, t = 2.4, who) => G().say(who || G().P, s, t);
      const tegu = (id, x, z, label, fn, r = 1.4, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const X = 21, Z = 7.6, H = 8, R = 6.4;
      kast(SEIN, 0, -1.5, 0, X * 2, H + 1.5, Z * 2, true); kast(KIVI, 0, -1.5, 0, X * 2 + .12, 2.2, Z * 2 + .12); kast(VA, 0, 4, 0, X * 2 + .16, .2, Z * 2 + .16); kast(VA, 0, H - .2, 0, X * 2 + .4, .4, Z * 2 + .4);
      kast(SEIN, 0, -1.5, Z + .3, 10, H + 1.5, .6, true); kast(VA, 0, H - .2, Z + .35, 10.3, .42, .75);
      const aken = (x, z, ry, y) => { const g = new T.Group(), s = Math.sin(ry), c = Math.cos(ry), l = (w, h, d, out, col, dx = 0, dy = 0) => { const m = K.mesh(new T.BoxGeometry(w, h, d), M(col), x + s * out + c * dx, y + dy, z + c * out - s * dx); m.rotation.y = ry; }; void g; l(1.4, 2.3, .08, .02, VA); l(1.12, 2.02, .08, .04, KL); l(.07, 2.02, .06, .08, VA); l(1.12, .07, .06, .08, VA, 0, .4); l(1.12, .07, .06, .08, VA, 0, -.3); l(1.7, .18, .2, .08, VA, 0, 1.28); };
      for (const y of [2.3, 6]) {
        for (let k = -6; k <= 6; k++) { const x = k * 3.1; if (Math.abs(x) > 5) aken(x, Z, 0, y); else if (y > 4 || k) aken(x, Z + .6, 0, y); aken(x, -Z, PI, y); }
        for (const s of [-1, 1]) for (const z of [-4.4, 0, 4.4]) aken(s * X, z, s * H2, y);
      }
      for (const x of [-20.8, -5, -1.9, 1.9, 5, 20.8]) kast(VA, x, .7, Math.abs(x) > 6 ? Z + .03 : Z + .62, .45, H - .9, .1);
      { const E = .6, x0 = -X - E, x1 = X + E, z0 = -Z - E, z1 = Z + E, hy = H + .2, k = .62, ky = hy + R * k, kz = (Z + E) * (1 - k), A = [x0, hy, z0], B = [x1, hy, z0], C = [x1, hy, z1], D = [x0, hy, z1], R0 = [x0 + 3.4, hy + R, 0], R1 = [x1 - 3.4, hy + R, 0], L0 = [x0, ky, -kz], L1 = [x0, ky, kz], P0 = [x1, ky, -kz], P1 = [x1, ky, kz];
        const kol = (col, t) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(t.flat(), 3)); g.computeVertexNormals(); K.mesh(g, K.mat(col, { side: T.DoubleSide })); };
        kol(KATUS, [D, C, P1, D, P1, R1, D, R1, R0, D, R0, L1, B, A, L0, B, L0, R0, B, R0, R1, B, R1, P0, R0, L0, L1, R1, P1, P0]);
        kol(SEIN, [A, D, L1, A, L1, L0, C, B, P0, C, P0, P1]);
        for (const x of [-13, -5, 5, 13]) { kast(VA, x, H + 4, 0, .9, 3.6, .9); kast(KATUS, x, H + 7.6, 0, 1.1, .2, 1.1); }
        for (const x of [-14, -9, 9, 14]) { kast(VA, x, H + 1.5, 5.6, 1.3, 1.2, 1); kast(KL, x, H + 1.75, 6.12, .8, .7, .04); kast(KATUS, x, H + 2.7, 5.5, 1.6, .15, 1.4); } }
      { const s = new T.Shape([new T.Vector2(-5.2, 0), new T.Vector2(5.2, 0), new T.Vector2(0, 3.4)]); K.mesh(new T.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }), M(SEIN), 0, H + .2, Z - 2.3); for (const q of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(6.4, .18, 3.5), M(KATUS), q * 2.65, H + 2.0, Z - .7); m.rotation.z = -q * Math.atan2(3.4, 5.2); } K.mesh(new T.CylinderGeometry(.7, .7, .1, 18).rotateX(H2), M(VA), 0, H + 1.5, Z + .72); K.mesh(new T.CylinderGeometry(.55, .55, .1, 18).rotateX(H2), M(KL), 0, H + 1.5, Z + .76); }
      const h = maa(0, Z + 2.4);
      kast(VA, 0, h, Z + .62, 2.5, 3.5, .06); for (const s of [-.5, .5]) kast(PU, s, h + .1, Z + .67, .96, 3, .06); for (const s of [-.1, .1]) K.mesh(new T.SphereGeometry(.06, 8, 6), M(0xc8a040), s, h + 1.4, Z + .73);
      for (let k = 0; k < 2; k++) { const y = h + .36 - k * .18, z1 = Z + 1.8 + k * .5; K.box(-2.4 - k * .4, h - 1, Z + .6, 2.4 + k * .4, y, z1, M(KIVI), false); K.pind(-2.4 - k * .4, Z + .6, 2.4 + k * .4, z1, y); }
      silt('AHJA MÕIS\nkool', 2.6, .8, 0, h + 3.95, Z + .66);
      tegu('koputa', 0, Z + 1.3, 'Koputa uksele', () => { const n = o.kop = (o.kop || 0) + 1; utle(['kop-kop', 'tunnid käivad, oota', 'keegi hüüdis: vahetusjalatsid', 'mõisnik läks 1919 ära'][(n - 1) % 4]); if (n == 4) punkt('kop', 40, 'koputasid Ahja mõisa uksele'); }, 1.4, h + .36);
      { const x = 9, z = 12.5, b = maa(x, z); kast(PU, x, b - .2, z, .18, 3.2, .18, true); kast(PU, x + .4, b + 2.9, z, .95, .14, .14); const kell = K.mesh(new T.CylinderGeometry(.14, .3, .42, 10), M(0xc8a02a), x + .75, b + 2.6, z); K.lahti(kell); let v = 0; K.tick((dt, t) => { v *= Math.exp(-dt); kell.rotation.z = Math.sin(t * 7) * v; });
        tegu('kell', x + .9, z + .8, 'Helista koolikella', () => { v = .7; G().fx?.('choir'); utle(K.pick(['VAHETUND', 'kogu maja vaatas aknast', 'viimane kell. minu jaoks ammu'])); punkt('kell', 30, 'helistasid Ahja koolikella'); }); }
      for (const x of [-12, 12]) { const b = maa(x, 11); K.asi('rongipink', x, 11, 0, { y: b, w: 2.2 }); K.iste(x, 11, 0, { h: .45, y: b }); }
      for (const x of [-4.4, 4.4]) { const b = maa(x, 10.6); kast(KIVI, x, b - .3, 10.6, 1.1, .8, 1.1, true); K.mesh(new T.SphereGeometry(.55, 8, 6), M(0x4a6a3a), x, b + .9, 10.6); }
      const kalju = K.inimene({ x: 3.6, z: 12.4, y: maa(3.6, 12.4), a: -.5, nimi: 'majahoidja Endel', pose: 'seisab', look: { top: 0x3a4a5a, hair: 0xa8a8a0, age: 63 }, jutt: ['barokk. nii öeldi', 'katus põles 2007, uus peal', 'kool käib härrade tubades', 'kolm järve ümber, kalu vähe'] });
      tegu('aknad', -9, 10, 'Loe aknad üle', () => { utle('üks... viiskümmend. sassi läks'); G().hiljem?.(1.6, () => utle('ma pesen neid, ma tean: liiga palju', 2.4, kalju)); punkt('akn', 20, 'lugesid mõisa aknaid'); });
      tegu('jarv', 0, 16, 'Vaata järve', () => utle(K.pick(['mõisarahvas ujus. ilma minuta', 'part vaatab vastu', 'sild viib teisele poole'])));
    },
    kauge(K) { const M = c => K.mat(c); K.box(-21, -1, -7.6, 21, 8.2, 7.6, M(SEIN), false); const s = new T.Shape([new T.Vector2(-8.2, 0), new T.Vector2(8.2, 0), new T.Vector2(0, 6.4)]), g = new T.ExtrudeGeometry(s, { depth: 40, bevelEnabled: false }); g.rotateY(H2); K.mesh(g, M(KATUS), -20, 8.2, 0); }
  });
}
