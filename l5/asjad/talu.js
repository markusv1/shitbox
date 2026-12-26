// Props of the old farm: the huge stove of the barn-dwelling, drying poles, sauna stove and benches, grain bins, hay, hand mill, chest, cradle, whisks, flails.
{
  const PI = Math.PI;
  const kit = (o, A) => { const T = A.T, m = (c, q) => typeof c == 'object' ? c : A.mat(c, q); return {
    b: (x, y, z, w, h, d, c, ry = 0, rz = 0) => { const k = A.mesh(new T.BoxGeometry(w, h, d), m(c), x, y + h / 2, z, o); k.rotation.set(0, ry, rz); return k; },
    c: (x, y, z, r0, r1, h, c, n = 8, rx = 0, rz = 0) => { const k = A.mesh(A.cyl(r0, r1, h, n), m(c), x, y + h / 2, z, o); k.rotation.set(rx, 0, rz); return k; },
    s: (x, y, z, r, c, sy = 1, sx = 1) => { const k = A.mesh(new T.IcosahedronGeometry(r, 0), m(c), x, y, z, o); k.scale.set(sx, sy, 1); k.rotation.set(x * 7, z * 5, 0); return k; } }; };
  const PUU = 0x8a6438, TUME = 0x5a4026, HELE = 0xb8925c, RAUD = 0x2e2c2a, KIVI = [0x9a948a, 0x7e7870, 0xb0a89a, 0x6c6660], OLG = 0xd2b35c;
  Asi({
    talu_reheahi: { w: 2.3, d: 1.7, h: 2.1, teeb(o, A) { const K = kit(o, A), w = A.w, d = A.d; o.scale.y = A.h / 2.1;
      K.b(0, 0, 0, w, .5, d, 0x8d877c); K.b(0, .5, -.06, w - .14, 1.2, d - .2, 0xd8d2c2); K.b(0, 1.7, -.06, w - .04, .12, d - .1, 0x9a9284); K.b(-w * .15, 1.82, -.25, w * .55, .3, d * .5, 0xcfc8b6);
      K.b(w * .12, .55, d / 2 - .17, .74, .66, .05, 0x191210); K.b(w * .12, 1.2, d / 2 - .16, .9, .12, .08, 0x6a5448);
      K.b(w * .12, .56, d / 2 - .14, .56, .16, .03, A.mat(0xff7a1c, { emissive: 0xc04400 })); for (let i = 0; i < 4; i++) K.c(w * .12 - .2 + i * .13, .66, d / 2 - .13, .001, .06, .2 + (i % 2) * .14, A.mat(0xffc23a, { emissive: 0xd07800 }), 5);
      K.b(w * .12, .4, d / 2 + .02, 1, .1, .22, 0x6e675c); K.c(-w * .3, .5, d / 2 + .02, .17, .13, .26, RAUD);
      for (let i = 0; i < 9; i++) K.s(-w / 2 + .14 + i * (w - .28) / 8, .24, d / 2 + .01, .13, KIVI[i % 4], .8); } },
    talu_parred: { w: 2.6, d: 1.8, h: .5, kova: false, teeb(o, A) { const K = kit(o, A), w = A.w, d = A.d;
      for (const z of [-d / 2 + .15, 0, d / 2 - .15]) { K.b(0, .36, z, w, .07, .07, 0x3a2c1e); for (let x = -w / 2 + .3; x < w / 2 - .1; x += .5) K.c(x + z * .1, .02, z, .03, .13, .36, OLG, 5); } } },
    talu_keris: { w: .9, d: .8, h: 1.05, teeb(o, A) { const K = kit(o, A), w = A.w, d = A.d;
      K.b(0, 0, 0, w, .55, d, 0x6e655a); K.b(0, .12, d / 2, .34, .3, .03, 0x14100e); K.b(0, .13, d / 2 + .012, .26, .08, .02, A.mat(0xff6a14, { emissive: 0xc03c00 })); K.b(0, .55, 0, w + .04, .06, d + .04, RAUD);
      for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .06 + (i % 5) * .065; K.s(Math.sin(a) * r * 1.2, .68 + (i < 5 ? .14 : 0) - (i % 3) * .02, Math.cos(a) * r, .12, KIVI[i % 4], .8); } } },
    talu_lava: { w: 2, d: 1.1, h: 1.05, teeb(o, A) { const K = kit(o, A), w = A.w, d = A.d;
      for (const x of [-w / 2 + .08, w / 2 - .08]) { K.b(x, 0, -d / 4, .1, .9, d / 2, TUME); K.b(x, 0, d / 4, .1, .4, d / 2, TUME); }
      for (let i = 0; i < 3; i++) { K.b(0, .9, -d / 2 + .09 + i * .18, w, .06, .16, HELE); K.b(0, .4, .08 + i * .18, w, .06, .16, HELE); } K.b(0, 1.05, -d / 2 + .02, w, .12, .04, PUU); },
      iste: [[-.45, .34, 0, .46], [.45, .34, 0, .46]] },
    talu_salv: { w: 1.4, d: .7, h: .95, teeb(o, A) { const K = kit(o, A), w = A.w, d = A.d, vili = [0xd8b45a, 0xc9a870, 0x9a7a4a][A.o.v || 0];
      for (let i = 0; i < 4; i++) { const y = i * .22; K.b(0, y, d / 2 - .03, w, .2, .05, i % 2 ? PUU : HELE); K.b(0, y, -d / 2 + .03, w, .2, .05, PUU); K.b(-w / 2 + .03, y, 0, .05, .2, d - .06, PUU); K.b(w / 2 - .03, y, 0, .05, .2, d - .06, PUU); }
      K.b(0, .66, 0, w - .1, .06, d - .1, vili); K.s(-w * .15, .72, 0, .24, vili, .4, 1.6); for (const x of [-w / 2 + .04, w / 2 - .04]) K.b(x, 0, d / 2 - .02, .09, .95, .07, TUME); } },
    talu_heinad: { w: 1.7, d: 1.3, h: 1.1, teeb(o, A) { const K = kit(o, A), w = A.w, d = A.d;
      for (const [x, y, z, r, c] of [[-.25, .28, -.05, .34, 0xbfa552], [.26, .22, .08, .3, 0xcdb25e], [0, .66, -.05, .27, 0xd8c070], [-.04, .24, .2, .26, 0xc7ad58], [.2, .5, -.2, .24, 0xb39a4c]]) K.s(x * w, y, z * d, r * d, c, .95, 1.5);
      for (let i = 0; i < 9; i++) K.b(Math.sin(i * 2.4) * w * .42, 0, Math.cos(i * 1.7) * d * .42, .4, .015, .02, OLG, i); } },
    talu_veski: { w: .8, d: .8, h: 1.1, teeb(o, A) { const K = kit(o, A); K.c(0, 0, 0, .26, .32, .55, PUU, 9); K.c(0, .55, 0, .38, .38, .13, 0x8a857c, 14); K.c(0, .69, 0, .36, .36, .13, 0xa29c90, 14); K.c(0, .82, 0, .07, .07, .02, 0x2a2622, 8); K.c(.24, .82, 0, .022, .022, .34, HELE, 6); K.s(-.08, .84, .08, .09, 0xe0cf9a, .3, 1.4); } },
    talu_kirst: { w: 1.15, d: .55, h: .68, teeb(o, A) { const K = kit(o, A); K.b(0, .06, 0, 1.1, .46, .52, 0x2f5a4a); K.b(0, .52, 0, 1.15, .13, .55, 0x274a3e); for (const x of [-.4, .4]) { K.b(x, .05, 0, .07, .62, .57, RAUD); K.b(x, 0, 0, .12, .06, .56, TUME); } K.b(0, .38, .27, .1, .14, .02, 0xc9a040); for (const x of [-.2, .2]) { K.c(x, .26, .262, .09, .09, .012, 0xc8463a, 8, PI / 2); K.c(x, .286, .266, .035, .035, .012, 0xf0d060, 6, PI / 2); } } },
    talu_hall: { w: 1, d: .6, h: .75, teeb(o, A) { const K = kit(o, A); for (const x of [-.42, .42]) { K.b(x, 0, 0, .07, .09, .6, TUME); K.b(x, .09, 0, .06, .66, .06, PUU); } K.b(0, .24, 0, .72, .05, .38, PUU); for (const z of [-.2, .2]) K.b(0, .27, z, .76, .24, .035, HELE); for (const x of [-.37, .37]) K.b(x, .27, 0, .035, .3, .42, HELE); K.b(0, .29, 0, .68, .12, .34, 0xe8e0cc); K.b(.06, .41, 0, .45, .05, .32, 0x9a3a34); K.s(-.24, .46, 0, .11, 0xe0b090); K.b(0, .72, 0, .9, .05, .05, PUU); } },
    talu_pink: { w: 1.6, d: .36, h: .46, teeb(o, A) { const K = kit(o, A), w = A.w; K.b(0, .4, 0, w, .06, .34, HELE); for (const x of [-w / 2 + .14, w / 2 - .14]) K.b(x, 0, 0, .08, .4, .3, PUU); K.b(0, .18, 0, w - .3, .06, .06, TUME); }, iste: [[-.4, 0, 0, .46], [.4, 0, 0, .46]] },
    talu_pang: { w: .45, d: .45, h: .42, teeb(o, A) { const K = kit(o, A); K.c(0, 0, 0, .19, .15, .34, PUU, 10); for (const y of [.05, .26]) K.c(0, y, 0, .2, .2, .03, RAUD, 10); K.c(0, .335, 0, .165, .165, .012, 0x6a9ab4, 10); K.c(.1, .3, 0, .018, .018, .34, HELE, 5, 0, -1); K.c(.25, .42, 0, .07, .05, .08, PUU, 7); } },
    talu_kott: { w: 1.1, d: .6, h: .8, teeb(o, A) { const K = kit(o, A); for (const [x, z, h, c] of [[-.3, -.02, .66, 0xbfa87c], [.22, -.08, .74, 0xa8926a], [.1, .16, .42, 0xcbb890]]) { K.c(x, 0, z, .17, .22, h * .8, c, 7); K.s(x, h * .8, z, .17, c, .7); K.c(x, h * .86, z, .08, .04, h * .14, c, 6); } } },
    talu_ratas: { w: 1.2, d: .35, h: 1.05, teeb(o, A) { const K = kit(o, A), T = A.T, k = A.mesh(new T.TorusGeometry(.46, .05, 5, 14), A.mat(TUME), 0, .52, -.06, o); k.rotation.x = -.12; for (let i = 0; i < 4; i++) K.b(0, .5, -.06, .9, .045, .045, PUU, 0, i * PI / 4).position.y = .52; K.c(0, .46, -.02, .1, .1, .16, RAUD, 8, PI / 2); } },
    talu_riistad: { w: 1.4, d: .2, h: 1.9, kova: false, teeb(o, A) { const K = kit(o, A); K.b(0, 1.72, -.07, 1.4, .08, .05, TUME);
      K.b(-.5, .2, 0, .045, 1.6, .045, HELE, 0, .06); K.b(-.555, 1.74, 0, .42, .06, .06, PUU); for (let i = 0; i < 5; i++) K.b(-.72 + i * .085, 1.62, 0, .025, .13, .025, PUU);
      K.b(0, .65, 0, .045, 1.15, .045, HELE, 0, -.05); K.b(.07, .12, .02, .075, .55, .075, PUU, 0, .12);
      K.b(.45, .15, 0, .045, 1.65, .045, HELE, 0, -.08); K.b(.66, 1.68, 0, .5, .09, .012, 0x8a9096, 0, -.3); } },
    talu_vihad: { w: 1.1, d: .25, h: 1.9, kova: false, teeb(o, A) { const K = kit(o, A); K.b(0, 1.82, -.05, 1.1, .06, .06, TUME); for (let i = 0; i < 4; i++) { const x = -.4 + i * .27; K.b(x, 1.62, 0, .03, .2, .03, PUU); K.c(x, 1.22, 0, .12, .03, .42, i % 2 ? 0x6a8438 : 0x8a8a3c, 7); K.s(x, 1.24, 0, .12, i % 2 ? 0x5a7432 : 0x7a7a34, .8); } } },
    talu_purgid: { w: 1.4, d: .36, h: 1.7, teeb(o, A) { const K = kit(o, A), w = A.w; for (const x of [-w / 2 + .03, w / 2 - .03]) K.b(x, 0, 0, .05, 1.7, .34, TUME); const C = [0xa82838, 0x5a7a2c, 0xd89020, 0x6a2450, 0xc8c060]; for (let i = 0; i < 4; i++) { const y = .12 + i * .46; K.b(0, y, 0, w, .04, .34, PUU); if (i < 3) for (let j = 0; j < 4; j++) { const x = -w / 2 + .22 + j * (w - .44) / 3, c = C[(i * 2 + j) % 5]; K.c(x, y + .04, .02, .1, .1, .22, c, 6); K.b(x, y + .26, .02, .13, .035, .13, 0xd8d4c8); } } } }
  });
}
