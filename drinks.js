// Drink models. Labels are unwrapped photos (labels/*.jpg), bodies are lathed. Units are metres.
const Drinks = (() => {
  const T = THREE;
  const env = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
    const l = g.createLinearGradient(0, 0, 0, 128); l.addColorStop(0, '#fff'); l.addColorStop(.5, '#b9c4cc'); l.addColorStop(1, '#4a4038');
    g.fillStyle = l; g.fillRect(0, 0, 256, 128); g.fillStyle = '#fff'; g.fillRect(20, 20, 26, 70); g.fillRect(150, 15, 40, 60);
    const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.SRGBColorSpace; return t;
  })();
  // lathe with v mapped to height; label centre faces +z
  function lathe(pts, y0, y1, seg = 24) {
    const g = new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), seg, Math.PI), p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) u.setY(i, (p.getY(i) - y0) / (y1 - y0)); return g;
  }
  const photo = n => { const t = new T.TextureLoader().load('labels/' + n + '.jpg'); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const metal = new T.MeshStandardMaterial({ color: 0xd5d9dc, metalness: .9, roughness: .28, envMap: env });
  const glass = new T.MeshStandardMaterial({ color: 0xdff2f5, transparent: true, opacity: .34, roughness: .05, metalness: .1, envMap: env, envMapIntensity: 1.4, depthWrite: false });
  const liquid = new T.MeshStandardMaterial({ color: 0xeef8fa, transparent: true, opacity: .28, depthWrite: false });
  const add = (o, g, m, y = 0) => { const k = new T.Mesh(g, m); k.position.y = y; o.add(k); return k; };

  function canProto(map, h, rough, rim = metal) {
    const o = new T.Group(), R = .033;
    add(o, lathe([[.0255, .003], [.030, .008], [.0325, .013], [R, .018], [R, h - .017], [.0318, h - .012], [.0285, h - .006], [.0268, h - .004]], .003, h - .004), new T.MeshStandardMaterial({ map, metalness: .12, roughness: rough, envMap: env, envMapIntensity: .6 }));
    add(o, lathe([[0, .006], [.022, .004], [.0245, 0], [.0258, .0035]], 0, 1), rim);
    add(o, lathe([[.0268, h - .004], [.0275, h - .001], [.0268, h], [.0255, h - .001], [.0245, h - .005], [0, h - .005]], 0, 1), rim);
    const tab = add(o, new T.TorusGeometry(.0055, .0016, 5, 12), metal, h - .0032); tab.rotation.x = Math.PI / 2; tab.position.z = -.006; tab.scale.set(1, 1.5, 1);
    const t2 = add(o, new T.BoxGeometry(.008, .0012, .009), metal, h - .0032); t2.position.z = .003;
    const hole = add(o, new T.CircleGeometry(.0075, 14), new T.MeshStandardMaterial({ color: 0x9da3a7, metalness: .8, roughness: .5 }), h - .0045); hole.rotation.x = -Math.PI / 2; hole.position.z = .013;
    return o;
  }
  function lauaProto() {
    const o = new T.Group(), R = .036;
    add(o, lathe([[0, .003], [.026, .001], [.034, .003], [R, .01], [R, .182], [.034, .189], [.0245, .200], [.0195, .208], [.0172, .220], [.0131, .272], [.0131, .278]], 0, 1, 30), glass).renderOrder = 2;
    add(o, lathe([[0, .006], [.033, .007], [.0345, .012], [.0345, .182], [.0325, .188], [.0235, .199], [.018, .206], [0, .206]], 0, 1, 24), liquid).renderOrder = 1;
    const lab = (map, pts, y0, y1, arc) => { const g = new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), 24, -arc / 2, arc); add(o, g, new T.MeshStandardMaterial({ map, roughness: .5, envMap: env, envMapIntensity: .35, side: T.DoubleSide })).renderOrder = 3; };
    lab(photo('laua'), [[R + .0006, .025], [R + .0006, .170]], 0, 0, 125 * Math.PI / 180);
    const n = photo('lauaneck'); n.wrapS = T.RepeatWrapping; n.offset.x = .5; lab(n, [[.0178, .218], [.0137, .272]], 0, 0, Math.PI * 2);
    const red = new T.MeshStandardMaterial({ color: 0xd8262b, metalness: .4, roughness: .35, envMap: env, envMapIntensity: .6 });
    add(o, new T.CylinderGeometry(.0143, .0143, .018, 20), red, .286); for (const y of [.279, .283]) add(o, new T.TorusGeometry(.0143, .0007, 4, 20), red, y).rotation.x = Math.PI / 2;
    return o;
  }
  const gold = new T.MeshStandardMaterial({ color: 0xd9b45c, metalness: .9, roughness: .3, envMap: env });
  const P = {
    longero: canProto(photo('longero'), .115, .38), beer: canProto(photo('beer'), .115, .4, gold), monster: canProto(photo('monster'), .168, .42),
    laua: lauaProto()
  };
  // drunk the colours grow stronger: on the picture itself, laid on by the browser, in small steps so that it costs nothing while it stays the same. A teleport's blur (style.filter) goes over it. turn: degrees round the colour wheel
  const st = document.createElement('style'); document.head.append(st); let vana = '';
  const kyllus = (drunk, turn = 0, more = 0) => { const s = Math.round((1 + 1.15 * Math.pow(Math.min(1, Math.max(0, drunk) / 100), .8) + more) * 20) / 20, h = Math.round(turn), f = s < 1.06 && !h ? '' : `#c{filter:saturate(${s})${h ? ` hue-rotate(${h}deg)` : ''}}`; if (f != vana) st.textContent = vana = f; };
  return { kyllus, make(k, scale = 1) { const o = P[k].clone(); o.scale.setScalar(scale); return o; }, P };
})();
