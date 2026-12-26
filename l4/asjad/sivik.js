// Kerb's Sivik: a five-door hatchback of about 2008, one long wedge from the nose to the roof, drawn by us, no badge. Same fields as Models.opel() (g, wheels, sw) and more:
//   katus the height of the roof, tuled(k) the neon under it 0..1.
{
  const T = THREE, W = World, PI = Math.PI;
  function sivik() {
    const o = new T.Group(), { mat, mesh, cyl } = W, h6be = mat(0xb9bec2), tume = mat(0x9a9fa4), must = mat(0x15171a), plast = mat(0x2a2d31), kroom = mat(0xdfe3e6), oranz = mat(0xe8862a), gl = new T.MeshLambertMaterial({ color: 0x26323b, transparent: true, opacity: .55, depthWrite: false, side: T.DoubleSide });
    const bx = (w, h, d, m, x, y, z, rx = 0, ry = 0, rz = 0, p = o) => { const k = mesh(new T.BoxGeometry(w, h, d), m, x, y, z, p); k.rotation.set(rx, ry, rz); return k; };
    const ex = (pts, w, m, x = 0, p = o) => { const s = new T.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); const g = new T.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2); g.rotateY(-PI / 2); return mesh(g, m, x, 0, 0, p); };
    // the body: a short round nose, the bonnet runs straight on into the windscreen, a high cut tail
    ex([[-2, .3], [1.95, .28], [2.12, .42], [2.12, .66], [2, .8], [1.25, .98], [-1.9, 1.06], [-2.1, .9], [-2.1, .46]], 1.62, h6be); ex([[1.86, .5], [2.02, .62], [1.86, .76], [1.1, .92], [-1.85, .98], [-2.02, .84], [-2, .5]], 1.76, h6be);
    ex([[1.35, .96], [.32, 1.46], [-1.55, 1.42], [-1.98, 1.04]], 1.4, gl).castShadow = false; ex([[.42, 1.42], [.1, 1.5], [-.7, 1.51], [-1.62, 1.43], [-1.7, 1.36]], 1.38, h6be); bx(1.66, .12, 3.9, must, 0, .3, 0);
    bx(1.24, .03, .2, h6be, 0, 1.46, -1.72, .12); bx(.3, .02, .03, mat(0xc0262a), 0, 1.45, -1.82); // the lip over the rear window
    for (const s of [-1, 1]) {
      bx(.06, .06, 1.12, h6be, s * .69, 1.21, .84, .452); bx(.05, .4, .07, must, s * .7, 1.2, -.3); bx(.05, .42, .1, h6be, s * .7, 1.2, -1.2, -.25); ex([[-1.3, 1.02], [-1.42, 1.44], [-1.62, 1.42], [-2, 1.02]], .06, h6be, s * .69);
      bx(.02, .5, .015, must, s * .885, .74, .42); bx(.02, .5, .015, must, s * .885, .74, -.62); bx(.03, .03, .17, kroom, s * .89, .84, -.4); bx(.03, .06, .1, must, s * .72, 1.24, -1.12); // the handle of the rear door hides in the window
      bx(.05, .03, 3.2, tume, s * .885, .62, 0, .012); bx(.05, .07, 2.1, plast, s * .87, .36, 0); mesh(new T.SphereGeometry(.12, 8, 6), h6be, s * .92, 1.02, .72, o).scale.set(1.1, .7, .7);
      for (const z of [1.3, -1.32]) { mesh(cyl(.4, .4, .05, 14).rotateZ(PI / 2), must, s * .868, .4, z, o); mesh(new T.TorusGeometry(.405, .035, 5, 12, PI).rotateY(PI / 2), h6be, s * .885, .4, z, o); }
      // sharp lamps that go far back, one strip of glass from corner to corner between them
      const l = mesh(new T.BoxGeometry(.44, .12, .4), mat(0xf4f8ff), s * .64, .765, 1.86, o); l.rotation.set(.2, -s * .42, -s * .06); bx(.06, .06, .1, oranz, s * .83, .78, 1.68);
      // three-cornered fog lamps
      { const q = new T.Shape(); q.moveTo(s * .52, .36); q.lineTo(s * .8, .36); q.lineTo(s * .8, .56); const m = mesh(new T.ShapeGeometry(q), must, 0, 0, 2.125, o); m.material = m.material.clone(); m.material.side = T.DoubleSide; mesh(cyl(.045, .045, .03, 8).rotateX(PI / 2), kroom, s * .725, .42, 2.13, o); }
      ex([[-1.92, .82], [-1.98, 1.05], [-2.1, 1.02], [-2.13, .84]], .34, mat(0xc0262a), s * .66); bx(.24, .1, .03, kroom, s * .55, .36, -2.12);
    }
    bx(1.05, .07, .05, must, 0, .765, 2.055); bx(1, .02, .055, kroom, 0, .8, 2.05); bx(.94, .15, .05, must, 0, .45, 2.115); for (let i = 0; i < 3; i++) bx(.94, .012, .06, plast, 0, .4 + i * .05, 2.12); bx(1.5, .035, .16, plast, 0, .29, 2.08); bx(1.2, .06, .03, mat(0x7a1418), 0, .96, -2.07);
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const joonista = () => { g.fillStyle = '#f7f7f2'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#1d3fa0'; g.fillRect(0, 0, 30, 64); g.strokeStyle = '#222'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 60); g.fillStyle = '#16181a'; g.textAlign = 'center'; g.font = '50px "Lilita One",sans-serif'; g.fillText('SIVIK', 144, 50); t.needsUpdate = true; }; joonista(); document.fonts?.load('50px "Lilita One"').then(joonista).catch(() => { }); const silt = new T.MeshLambertMaterial({ map: t });
    mesh(new T.PlaneGeometry(.6, .15), silt, 0, .585, 2.135, o); mesh(new T.PlaneGeometry(.6, .15).rotateY(PI), silt, 0, .62, -2.115, o);
    for (const [x, z] of [[.36, -.05], [-.36, -.05], [.4, -.98], [-.4, -.98]]) { bx(.42, .34, .1, plast, x, 1.02, z - .1, -.14); bx(.22, .12, .07, plast, x, 1.27, z - .14, -.1); } bx(1.3, .14, .5, must, 0, .98, .95); mesh(new T.BoxGeometry(.05, .02, .05), oranz, .1, 1.07, .72, o); // an ashtray that was a light once
    // neon under it, by itself: one flat ring
    const nm = new T.MeshBasicMaterial({ color: 0x35ffd0, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), neoon = new T.Mesh(new T.RingGeometry(.72, 1.35, 20).rotateX(-PI / 2), nm); neoon.scale.set(1, 1, 1.75); neoon.position.y = .1; neoon.renderOrder = 3; o.add(neoon); W.keep(neoon);
    const wheels = [[.76, 1.3], [-.76, 1.3], [.76, -1.32], [-.76, -1.32]].map(([x, z]) => { const w = mesh(cyl(.33, .33, .2, 16).rotateZ(PI / 2), must, x, .33, z, o); mesh(cyl(.24, .24, .21, 12).rotateZ(PI / 2), plast, 0, 0, 0, w); for (let i = 0; i < 5; i++) mesh(new T.BoxGeometry(.225, .23, .05), kroom, 0, Math.cos(i * 1.257) * .12, Math.sin(i * 1.257) * .12, w).rotation.x = i * 1.257; return w; });
    const sw = mesh(new T.TorusGeometry(.16, .02, 6, 14), must, .36, 1.04, .5, o); sw.rotation.x = -.5; W.keep(sw);
    return { g: o, wheels, sw, w: .92, l: 2.15, wbh: 1.31, wr: .76, katus: 1.5, istmed: [[-.36, .22, .05], [.42, .22, -.85], [-.42, .22, -.85], [0, .22, -.9], [0, .3, -1.5]], roolis: [.36, .22, .02], tuled: (k, varv) => { nm.opacity = k; if (varv) nm.color.copy(varv); neoon.visible = k > .01; } };
  }
  Models.sivik = sivik; if (typeof Auto == 'function') Auto('sivik', sivik);
}
