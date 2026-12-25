// Alx's car: a big old black estate from about 2010, drawn by us, no badge. Same fields as Models.opel() (g, wheels, sw) and more:
//   kiirus (m/s at the top), kiirendus (Opel 8.5), kaal (Opel 1), rool (steering, Opel 1), kutus (how much more it drinks), w, l half sizes, istmed (seats of the friends), roolis (where the driver sits), sees the boot is open wide enough for Greg.
//   ava(k) tailgate 0..1, hoiatus(n) how many warning lamps burn, osad { stange, peegel, kilp } parts that may fall off (visible = false).
// The lamps look at the clock of the city by themselves.
{
  const T = THREE, W = World, PI = Math.PI;
  function volvo() {
    const o = new T.Group(), { mat, mesh, cyl } = W, must = mat(0x1a1c21), laik = mat(0x2b2f37), plast = mat(0x33363a), pime = mat(0x0f1012), kroom = mat(0xb9bec4), kriim = mat(0x7d828a), lumi = mat(0xeef4f8), nahk = mat(0x8a7354), gl = new T.MeshLambertMaterial({ color: 0x3a4a55, transparent: true, opacity: .42, depthWrite: false, side: T.DoubleSide });
    const bx = (w, h, d, m, x, y, z, rx = 0, p = o, ry = 0, rz = 0) => { const k = mesh(new T.BoxGeometry(w, h, d), m, x, y, z, p); k.rotation.set(rx, ry, rz); return k; };
    const ex = (pts, w, m, x = 0, p = o) => { const s = new T.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); const g = new T.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2); g.rotateY(-PI / 2); return mesh(g, m, x, 0, 0, p); };
    // lamps: each kind one material, brighter in the dark
    const lamp = (c, e, k) => { const m = new T.MeshLambertMaterial({ color: c, emissive: e, emissiveIntensity: .1 }); return [m, h => { h.onBeforeRender = () => { m.emissiveIntensity = .1 + W.U.uOo.value * k; }; return h; }]; }, [ees, eesV] = lamp(0xf4f8ff, 0xfff0cc, .9), [taga, tagaV] = lamp(0xb01c22, 0xff2418, .7), lambid = new T.Group();

    // ---- the lower half: front, floor, two high sides and a hollow boot
    ex([[2.3, .36], [2.42, .52], [2.4, .86], [2.3, .99], [1.0, 1.1], [-1.2, 1.1], [-1.2, .42], [1.0, .36]], 1.74, must); ex([[-1.18, .42], [-1.18, .6], [-2.36, .6], [-2.4, .5], [-2.34, .42]], 1.74, must);
    for (const s of [-1, 1]) {
      ex([[-1.18, .5], [-1.18, 1.1], [-2.3, 1.1], [-2.4, .98], [-2.4, .5]], .12, must, s * .81);
      ex([[2.12, .9], [1.0, 1.03], [-2.32, 1.03], [-2.4, .92], [-2.36, .78], [1.9, .72]], .1, must, s * .885); ex([[1.95, .945], [1, 1.055], [-2.3, 1.06], [-2.3, 1.03], [1, 1.02], [1.95, .915]], .07, laik, s * .885); // the shoulder, a hand wide
      bx(.1, .2, 1.72, plast, s * .88, .44, 0); bx(.05, .035, 1.75, kroom, s * .925, .55, 0); for (const z of [1.4, -1.4]) { mesh(new T.TorusGeometry(.43, .055, 5, 12, PI).rotateY(PI / 2), plast, s * .9, .36, z, o); mesh(cyl(.43, .43, .05, 14).rotateZ(PI / 2), pime, s * .885, .38, z, o); }
      for (const z of [.12, -.86]) { bx(.03, .035, .2, laik, s * .94, .92, z); bx(.012, .6, .015, pime, s * .938, .78, z + .55); } bx(.012, .5, .015, pime, s * .938, .8, -1.12);
    }
    bx(1.78, .22, .16, plast, 0, .38, 2.35); bx(1.2, .1, .1, pime, 0, .4, 2.41); bx(.9, .03, .06, kroom, 0, .28, 2.44); for (const s of [-1, 1]) bx(.2, .08, .04, mat(0xffe9a8), s * .72, .42, 2.42);
    // ---- a long flat bonnet with two folds, the square nose and the slanted bar
    ex([[2.3, .985], [2.26, 1.02], [1.05, 1.135], [1.05, 1.08]], 1.5, must); for (const s of [-1, 1]) bx(.05, .03, 1.25, laik, s * .38, 1.093, 1.62, .094, o, s * .06);
    bx(.84, .34, .08, kroom, 0, .79, 2.4); bx(.76, .27, .09, pime, 0, .79, 2.41); for (let i = -4; i < 5; i++) bx(.014, .27, .1, kroom, i * .085, .79, 2.413); for (let i = -1; i < 2; i++) bx(.76, .012, .1, kroom, 0, .79 + i * .075, 2.413); { const b = bx(.8, .045, .03, kroom, 0, .79, 2.475); b.rotation.z = .37; }
    for (const s of [-1, 1]) { bx(.4, .19, .24, ees, s * .655, .83, 2.265, -.1, lambid, s * .1); bx(.44, .025, .26, pime, s * .655, .937, 2.262, -.1, o, s * .1); }
    bx(1.2, .02, .4, pime, 0, 1.115, 1.05, .12); for (const s of [-1, 1]) bx(.55, .015, .02, pime, s * .3, 1.17, .98, .3, o, s * .08);
    // ---- glass house: black pillars, steep back
    ex([[1.02, 1.1], [.22, 1.62], [-1.98, 1.6], [-2.24, 1.08]], 1.44, gl).castShadow = false; ex([[.3, 1.6], [.05, 1.68], [-1.75, 1.67], [-2.08, 1.59]], 1.5, must); bx(.75, .02, .75, pime, 0, 1.685, -.4);
    for (const s of [-1, 1]) {
      bx(.07, .07, .99, must, s * .71, 1.355, .63, .575); for (const z of [-.36, -1.22]) bx(.05, .56, .1, pime, s * .715, 1.35, z); ex([[-1.86, 1.1], [-1.86, 1.62], [-2.06, 1.62], [-2.3, 1.1]], .1, must, s * .7);
      bx(.045, .05, 2.05, kroom, s * .67, 1.745, -.85); for (const z of [.1, -.85, -1.8]) bx(.05, .06, .1, kroom, s * .67, 1.71, z);
      // the tall lamps: from the bumper up along the window to the roof
      bx(.2, .3, .16, taga, s * .81, .93, -2.35, 0, lambid); { const k = bx(.13, .5, .1, taga, s * .72, 1.34, -2.2, .4, lambid); k.rotation.x = .42; } bx(.13, .07, .165, mat(0xe8e4dc), s * .81, .9, -2.352); bx(.13, .06, .165, mat(0xe09a2a), s * .81, 1, -2.352);
    }
    // ---- inside: seats, dash with lamps, the boot with rubbish
    for (const [x, z] of [[.38, -.12], [-.38, -.12], [.45, -1.08], [0, -1.08], [-.45, -1.08]]) { bx(.4, .3, .1, nahk, x, 1.2, z, -.12); bx(.22, .13, .08, nahk, x, 1.41, z - .03, -.12); } bx(1.36, .16, .3, pime, 0, 1.12, .78); bx(1.5, .02, 1.1, mat(0x4a4640), 0, .615, -1.76);
    for (let i = 0; i < 6; i++) mesh(cyl(.034, .034, .12, 7), i % 3 ? W.M.red : W.M.green, .5 + (i % 3) * .075, .69, -2.1 + (i % 2) * .075, o); bx(.24, .035, .16, mat(0xd9c9a0), .575, .72, -2.14); bx(.3, .1, .2, mat(0x6a5a3a), -.55, .68, -2.1, 0, o, .3); // a six-pack and one shoe box, nobody opens it
    const kell = document.createElement('canvas'); kell.width = 128; kell.height = 32; const kg = kell.getContext('2d'), kt = new T.CanvasTexture(kell); kt.colorSpace = T.SRGBColorSpace; const naidik = mesh(new T.PlaneGeometry(.42, .105), new T.MeshBasicMaterial({ map: kt }), .38, 1.225, .655, o); naidik.castShadow = false; naidik.rotation.set(-.5, PI, 0, 'YXZ'); naidik.rotation.x = .3;
    const hoiatus = n => { kg.fillStyle = '#0b0c0e'; kg.fillRect(0, 0, 128, 32); for (let i = 0; i < 6; i++) { kg.fillStyle = i < n ? ['#ff9a1f', '#ff3b22', '#ff9a1f', '#ffd21f', '#ff3b22', '#3fd06a'][i] : '#22262b'; kg.beginPath(); if (i % 2) kg.arc(14 + i * 20, 16, 7, 0, 7); else { kg.moveTo(14 + i * 20, 8); kg.lineTo(22 + i * 20, 23); kg.lineTo(6 + i * 20, 23); } kg.fill(); } kt.needsUpdate = true; }; hoiatus(4);
    // ---- what the years did: scratches, a dent with tape, snow nobody brushed off and the coffee that has ridden on the roof since the shop
    for (const [s, y, z, l, r] of [[1, .8, -.3, .9, .04], [1, .74, -.1, .6, -.05], [-1, .86, 1.0, .5, .12], [-1, .7, -1.0, .7, .02], [-1, .66, -.8, .45, -.06], [1, .9, 1.75, .3, .3]]) bx(.006, .012, l, kriim, s * .938, y, z, r); bx(.5, .008, .012, kriim, -.3, 1.075, 1.95, 0, o, .5); for (const [r, w] of [[.5, .3], [-.5, .3]]) bx(.008, .06, w, mat(0xa9adb2), .94, .82, .75, r);
    for (const [x, z, a, b, h] of [[-.28, -.55, .42, .62, .075], [.3, -1.25, .4, .45, .09], [-.2, -1.45, .5, .34, .06], [.42, -.45, .22, .3, .05]]) { const k = mesh(new T.IcosahedronGeometry(1, 1), lumi, x, 1.68, z, o); k.scale.set(a, h, b); } { const k = mesh(new T.IcosahedronGeometry(1, 1), lumi, -.45, 1.08, 1.5, o); k.scale.set(.22, .045, .4); }
    mesh(cyl(.042, .033, .12, 9), mat(0xf4f0e6), .5, 1.745, -.02, o); mesh(cyl(.044, .044, .035, 9), mat(0x7a4a2a), .5, 1.74, -.02, o); mesh(cyl(.044, .044, .012, 9), mat(0x3a2a20), .5, 1.81, -.02, o);

    const silt = W.label(256, 64, g => { g.fillStyle = '#f7f7f2'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#1d3fa0'; g.fillRect(0, 0, 30, 64); g.strokeStyle = '#222'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 60); g.fillStyle = '#16181a'; g.font = '52px "Lilita One",sans-serif'; g.fillText('VOLVO', 144, 50, 208); }, '52px "Lilita One"');
    mesh(new T.PlaneGeometry(.58, .145), silt, 0, .52, 2.45, o);
    // ---- the tailgate hangs from the roof
    const luuk = new T.Group(); luuk.position.set(0, 1.6, -2.03); const lp = (w, h, d, m, x, y, z, rx = 0) => bx(w, h, d, m, x, y - 1.6, z + 2.03, rx, luuk); lp(1.28, .52, .02, gl, 0, 1.34, -2.17, .44).castShadow = false; lp(1.36, .07, .09, must, 0, 1.6, -2.07); lp(1.44, .52, .09, must, 0, .86, -2.38); lp(1.4, .05, .06, laik, 0, 1.1, -2.34, .4); lp(.7, .05, .05, kroom, 0, .97, -2.44); lp(.03, .02, .42, pime, .1, 1.3, -2.2, -1.15);
    { const p = mesh(new T.PlaneGeometry(.58, .145).rotateY(PI), silt, 0, .82 - 1.6, -2.432 + 2.03, luuk); p.castShadow = false; } W.sulata(luuk); o.add(W.keep(luuk));

    // ---- parts with loose screws
    const osad = { stange: new T.Group(), peegel: new T.Group(), kilp: new T.Group() }; bx(1.8, .24, .16, plast, 0, 0, 0, 0, osad.stange); bx(1.2, .05, .02, kroom, 0, .04, -.085, 0, osad.stange); bx(.3, .06, .02, mat(0xa9adb2), .55, .02, -.09, 0, osad.stange, 0, .1); osad.stange.position.set(0, .5, -2.42);
    bx(.2, .16, .12, must, -.02, 0, 0, 0, osad.peegel); bx(.16, .12, .01, mat(0x9fb4c0), -.02, 0, -.065, 0, osad.peegel); bx(.24, .05, .06, mat(0xa9adb2), .03, .02, 0, 0, osad.peegel, 0, .15); osad.peegel.position.set(-1.0, 1.14, .72); bx(.2, .16, .12, must, 1.0, 1.14, .72); bx(.16, .12, .01, mat(0x9fb4c0), 1.0, 1.14, .655);
    mesh(cyl(.27, .3, .03, 14).rotateZ(PI / 2), mat(0xe9e6da), 0, 0, 0, osad.kilp); for (let i = 0; i < 5; i++) { const k = bx(.035, .1, .06, mat(0x8a8d90), 0, 0, 0, 0, osad.kilp); k.position.set(.01, Math.cos(i * 1.257) * .17, Math.sin(i * 1.257) * .17); }

    const wheels = [[.83, 1.4], [-.83, 1.4], [.83, -1.4], [-.83, -1.4]].map(([x, z], n) => { const w = mesh(cyl(.36, .36, .23, 16).rotateZ(PI / 2), W.M.black, x, .36, z, o), s = Math.sign(x); mesh(cyl(.25, .25, .235, 12).rotateZ(PI / 2), pime, 0, 0, 0, w); if (n != 2) { for (let i = 0; i < 5; i++) { const k = mesh(new T.BoxGeometry(.05, .24, .07), kroom, 0, 0, 0, w); k.position.set(s * .1, Math.cos(i * 1.257) * .12, Math.sin(i * 1.257) * .12); k.rotation.x = i * 1.257; } mesh(cyl(.05, .05, .25, 8).rotateZ(PI / 2), kroom, 0, 0, 0, w); } else { osad.kilp.position.set(.118, 0, 0); w.add(osad.kilp); } return w; }); // one cap is off a dead man's Golf
    for (const k in osad) { W.sulata(osad[k]); W.keep(osad[k]); if (k != 'kilp') o.add(osad[k]); }
    const sw = mesh(new T.TorusGeometry(.17, .022, 6, 14), pime, .38, 1.12, .5, o); sw.rotation.x = -.5; W.keep(sw); W.sulata(lambid); for (const h of [...lambid.children]) { h.castShadow = false; (h.material === ees ? eesV : tagaV)(h); W.keep(h); o.add(h); }
    const ava = k => { luuk.rotation.x = 1.45 * Math.min(1, Math.max(0, k)); }; o.traverse(c => { if (c.isMesh && c.material === gl) c.castShadow = false; }); for (const w of wheels) W.keep(w); W.sulata(o);
    return { g: o, wheels, sw, luuk, osad, ava, hoiatus, w: .97, l: 2.42, kiirus: 36, kiirendus: 6.3, kaal: 1.35, rool: .84, kutus: 1.7, istmed: [[-.38, .3, .1], [.48, .3, -.86], [0, .3, -.86], [-.48, .3, -.86], [0, .34, -1.72]], roolis: [.38, .3, .06], nimi: 'Volvo' };
  }
  Models.volvo = volvo; if (typeof Auto == 'function') Auto('volvo', volvo);
}
