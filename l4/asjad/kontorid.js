// Things of the two offices (l4/kohad/kakikontor.js, torjakontor.js) and World.kontorAbi.pildid: the signs and papers of a room on one sheet, so all of them are one draw call.
{
  const T = THREE;
  // signs and pictures of a room: { name: [w, h, 'text' or draw(g, w, h), bg, fg] } in pixels on one sheet. Returns put(name, x, y, z, w, h, a, rx), a = where it looks
  World.kontorAbi = { pildid(K, D, S = 512) {
    const UV = {}, L = Object.entries(D).sort((a, b) => b[1][1] - a[1][1]); let x = 0, y = 0, r = 0; for (const [k, [w, h]] of L) { if (x + w > S) { x = 0; y += r + 2; r = 0; } UV[k] = [x, y, w, h]; x += w + 2; r = Math.max(r, h); } if (y + r > S) World.viga?.('kontorid', 'leht on täis: ' + (y + r));
    const m = K.tex(S, S, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); for (const [k, [w, h, d, bg, fg]] of L) { const [X, Y] = UV[k]; g.save(); g.translate(X, Y); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.fillStyle = bg || '#f6f2e6'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; if (typeof d == 'string') { const l = d.split('\n'); g.fillStyle = fg || '#1c2026'; g.font = `${h / l.length * .7}px "Lilita One","Arial Black",sans-serif`; l.forEach((t, i) => g.fillText(t, w / 2, h * (i + .54) / l.length, w * .93)); } else d(g, w, h); g.restore(); } });
    return (k, x, y, z, w, h, a = 0, rx = 0) => { const [u, v, p, q] = UV[k], g = new T.PlaneGeometry(w, h || w * q / p), t = g.attributes.uv; for (let i = 0; i < t.count; i++) t.setXY(i, (u + 1 + t.getX(i) * (p - 2)) / S, 1 - (v + 1 + (1 - t.getY(i)) * (q - 2)) / S); const o = K.mesh(g, m, x, y, z); o.rotation.set(rx, a, 0, 'YXZ'); return o; };
  } };
  Asi({ pinglaud: { w: 2.74, d: 1.52, h: .9, teeb(o, A) { const b = (x, y, z, w, h, d, c) => A.mesh(new T.BoxGeometry(w, h, d), A.mat(c), x, y, z), v = 0xffffff; b(0, .74, 0, 2.74, .04, 1.52, 0x1f5f86); b(-1.355, .762, 0, .03, .004, 1.52, v); b(1.355, .762, 0, .03, .004, 1.52, v); for (const z of [-.745, 0, .745]) b(0, .762, z, 2.74, .004, z ? .03 : .015, v); b(0, .835, 0, .025, .15, 1.7, 0xe8eef0); for (const x of [-1, 1]) for (const z of [-.55, .55]) b(x, .36, z, .05, .72, .05, 0x22262e); } } });
}
