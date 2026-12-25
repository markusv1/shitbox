// The tractor over the shallows between Papissaare and Vilsandi: a tractor with a trailer waits at both ends, a short dark crossing, the car comes along. Also the round stair room of the two far lighthouses.
{
  const T = THREE, PI = Math.PI, U0 = -.6, A = 1.2, B = 5.1;
  window.LAAS_T = { keerd(K, { H = 5, R = 2.9, r = .75, sein = 0xe4ddcc, aste = 0x6a5a48, post = 0x3a3a3e, ules = 'Roni üles', ylesse = 'rodu' }) {
    const P = LAAS.pliiats(K), h = u => H * Math.max(0, Math.min(1, (u - A) / (B - A))), kus = (u, q, y) => [Math.sin(U0 + u) * q, y, Math.cos(U0 + u) * q], u = (x, z) => ((Math.atan2(x, z) - U0) % (2 * PI) + 2 * PI) % (2 * PI);
    K.pind(-R, -R, R, R, (x, z) => Math.hypot(x, z) < R ? h(u(x, z)) : -1e9);
    const n = 40; for (let i = 0; i < n; i++) {
      const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, y = h((a + b) / 2), y0 = h(a - .16), m = i % 2 ? aste : 0x7c6a54;
      P.nel(m, kus(a, r, y), kus(a, R, y), kus(b, R, y), kus(b, r, y));
      if (y > y0) P.nel(0x2e2a26, kus(a, r, y0), kus(a, R, y0), kus(a, R, y), kus(a, r, y));
      P.nel(i % 5 ? sein : 0xd2cab6, kus(b, R + .05, -.3), kus(a, R + .05, -.3), kus(a, R + .05, H + 3), kus(b, R + .05, H + 3));
      P.nel(0xbdb6a4, kus(a, 0, H + 3), kus(b, 0, H + 3), kus(b, R + .1, H + 3), kus(a, R + .1, H + 3));
    }
    P.toru(post, 0, 0, 0, r - .15, r - .15, H + 3, 10); K.ring(0, 0, r, -1, H + 4);
    for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * 2 * PI; K.kastR(Math.sin(a) * (R + .15), Math.cos(a) * (R + .15), a, R * .22, .2, -1, H + 3, null); }
    // the rail between the foot and the top, and the dark round the tower
    K.kastR(Math.sin(U0) * (R + r) / 2, Math.cos(U0) * (R + r) / 2, U0, .08, (R - r) / 2, -1, H + 3, null);
    for (let q = r + .1; q < R; q += .42) P.toru(post, Math.sin(U0) * q, 0, Math.cos(U0) * q, .035, .035, H + 1.1, 4);
    K.mesh(new T.CylinderGeometry(14, 14, 24, 16, 1, true), K.mat(0x14100e, { side: T.BackSide }), 0, 4, 0); K.mesh(new T.CircleGeometry(14, 16).rotateX(-PI / 2), K.mat(0x1c1612), 0, -.35, 0);
    for (const [v, y] of [[2.2, 1.6], [3.6, 3.4], [5.4, H + 1.4]]) { const p = (d, k) => kus(v + d, R - .02, y + k); P.nel(K.mat(0xbfe4ff, { emissive: 0x88aacc }), p(.12, 0), p(-.12, 0), p(-.12, .8), p(.12, .8)); }
    const uks = (v, y) => { const p = (d, k) => kus(v + d, R - .04, y + k); P.nel(0x5a3422, p(.24, 0), p(-.24, 0), p(-.24, 2.2), p(.24, 2.2)); };
    uks(-U0, 0); uks(5.7, H); P.lopp();
    K.uks(0, R - .25, PI, { to: null, label: 'Mine välja', w: 1.3 });
    { const a = U0 + 5.7; K.uks(Math.sin(a) * (R - .25), Math.cos(a) * (R - .25), a + PI, { to: ylesse, label: ules, w: 1.3, y: H }); }
    K.valgus(0, H + 2.4, 1.6, 0xfff0d8, 8, 11); K.valgus(-1.5, 2.6, -1, 0xffdca0, 5, 8);
    return { kus: (v, q = 1.8) => kus(v, q, h(v)) };
  } };
}
Osa(G => {
  const PI = Math.PI, HIND = 5;
  const OTSAD = { papi: { x: -159776, z: 117313, a: -.9, kuhu: 'Vilsandile', sinna: 'vilsandi' }, vilsandi: { x: -169956, z: 114578, a: 2.2, kuhu: 'Saaremaale', sinna: 'papi' } };
  // where one gets off: beside the tractor
  for (const o of Object.values(OTSAD)) o.maha = [o.x + Math.cos(o.a) * 2.8, o.z - Math.sin(o.a) * 2.8];
  const JUTUD = [[['traktorist', 'vett on põlvini'], ['mees', 'kelle põlvini'], ['traktorist', 'traktori']], [['mees', 'me sõidame meres'], ['traktorist', 'põhjas sõidame, mitte meres'], ['mees', 'kurat, kala jooksis eest']], [['mees', 'mu sokid on märjad'], ['traktorist', 'jalad tõsta üles'], ['mees', 'kumba enne']]];
  const kast = document.createElement('div'); kast.style.cssText = 'position:fixed;inset:0;z-index:4;background:linear-gradient(#8fc2e0 55%,#2c6486 55%);color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;font:22px "Lilita One","Arial Black",sans-serif;text-align:center;padding:16px;text-shadow:0 2px 3px #000a';
  const rida = () => kast.appendChild(document.createElement('p')), pea = rida(), a = rida(), b = rida(); pea.style.cssText = 'color:#ffd98a;font-size:28px;margin:0'; a.style.cssText = b.style.cssText = 'margin:0;min-height:1.3em';
  const masin = kast.appendChild(document.createElement('div')); masin.style.cssText = 'position:relative;width:120px;height:74px';
  for (const s of ['left:8px;top:28px;width:96px;height:26px;background:#b8322a', 'left:14px;top:0;width:42px;height:30px;background:#27323a;border:4px solid #b8322a;box-sizing:border-box', 'left:0;top:34px;width:42px;height:42px;border-radius:50%;background:#17181a;border:8px solid #333', 'left:86px;top:48px;width:28px;height:28px;border-radius:50%;background:#17181a;border:5px solid #333', 'left:80px;top:6px;width:6px;height:22px;background:#333']) masin.appendChild(document.createElement('i')).style.cssText = 'position:absolute;box-sizing:border-box;' + s;
  document.body.append(kast);
  let soit = null, M = null;
  const lopp = () => { soit = null; kast.style.display = 'none'; };
  const siin = () => !soit && !G.kus.sees && !G.P.sc && !G.P.lend && !G.siire && !G.cine && !G.W.ilm && !G.varu.vaikus && !G.lugu1 && Object.values(OTSAD).find(s => Math.hypot(G.P.p.x - s.x, G.P.p.z - s.z) < 9);
  function alusta() {
    const s = siin(); if (!s) return; const raha = G.maksa(HIND); if (!raha) G.toast('sõidad võlgu, traktorist mäletab');
    const to = OTSAD[s.sinna];
    soit = { S: G.S, t: 0, auto: G.P.car, to, l: G.pick(JUTUD), i: 0 }; pea.textContent = `TRAKTORIGA ${s.kuhu.toUpperCase()}`; a.textContent = b.textContent = ''; kast.style.display = 'flex'; G.fx('horn');
  }
  return {
    id: 'laas_vilsandi', fresh: () => ({ n: 0 }), start: lopp, cont: lopp, quiet: () => !!soit,
    tile(t) {
      const pos = [], col = [], nor = [], c = new G.T.Color();
      for (const o of Object.values(OTSAD)) {
        if (o.x < t.x || o.x >= t.x + 256 || o.z < t.z || o.z >= t.z + 256) continue;
        const x = o.x - t.x, z = o.z - t.z, s = Math.sin(o.a), k = Math.cos(o.a), y = t.kork(x, z);
        const p = (u, v, w) => [x + u * k + w * s, y + v, z - u * s + w * k];
        const kast = (u0, v0, w0, u1, v1, w1, h) => { const q = [p(u0, v0, w0), p(u1, v0, w0), p(u1, v0, w1), p(u0, v0, w1), p(u0, v1, w0), p(u1, v1, w0), p(u1, v1, w1), p(u0, v1, w1)]; c.setHex(h); for (const [i, j, l, m] of [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [2, 6, 7, 3], [1, 5, 6, 2], [3, 7, 4, 0]]) { const e = new G.T.Vector3(...q[j]).sub(new G.T.Vector3(...q[i])), f = new G.T.Vector3(...q[l]).sub(new G.T.Vector3(...q[i])), n = e.cross(f).normalize(); for (const r of [i, j, l, i, l, m]) { pos.push(...q[r]); col.push(c.r, c.g, c.b); nor.push(n.x, n.y, n.z); } } };
        const ratas = (u, w, r) => { for (const [dv, dw] of [[r, r * .5], [r * .8, r * .8], [r * .5, r]]) kast(u - .2, r - dv, w - dw, u + .2, r + dv, w + dw, 0x1b1c1e); kast(u - .23, r - .2, w - .2, u + .23, r + .2, w + .2, 0xd8b43a); };
        // the tractor, nose to +w
        kast(-.45, .7, -.2, .45, 1.35, 1.9, 0xb8322a); kast(-.6, 1.35, -.9, .6, 1.45, .2, 0x8a241e); for (const u of [-.58, .52]) for (const w of [-.88, .12]) kast(u, 1.45, w, u + .06, 2.6, w + .06, 0x2a2c30); kast(-.66, 2.6, -.96, .66, 2.72, .26, 0xb8322a); kast(.2, 1.35, 1, .32, 2.3, 1.12, 0x333333); kast(-.25, 1.45, -.75, .25, 1.6, -.3, 0x222222);
        for (const u of [-.82, .82]) { ratas(u, -.45, .75); ratas(u * .85, 1.5, .42); }
        // the trailer with benches
        kast(-.06, .7, -2, .06, .8, -.8, 0x333333); kast(-1, .75, -5, 1, .9, -2, 0x8a6a40); for (const u of [-1, .92]) kast(u, .9, -5, u + .08, 1.45, -2, 0x6a7a4a); for (const u of [-.8, .4]) kast(u, .9, -4.8, u + .4, 1.3, -2.2, 0xa8825a); for (const u of [-1.05, 1.05]) ratas(u, -3.6, .45);
        // the board
        for (const u of [-3.1, -2.2]) kast(u, -.2, 1.4, u + .08, 1.7, 1.48, 0x4a3420); kast(-3.3, 1.3, 1.42, -1.9, 2, 1.5, 0xe8e0c8);
        for (const [u, w, r] of [[0, 1.3, 1], [0, -.3, 1.1], [0, -2.7, 1.2], [0, -4.3, 1.2]]) { const q = p(u, 0, w); t.ring(q[0], q[2], r, y + 2.5); }
      }
      if (!pos.length) return;
      M ||= G.W.vmat({ vertexColors: true });
      const g = new G.T.BufferGeometry(); g.setAttribute('position', new G.T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new G.T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new G.T.Float32BufferAttribute(col, 3)); t.g.add(new G.T.Mesh(g, M));
    },
    tick(dt) {
      const s = soit; if (!s) return; if (s.S !== G.S) return lopp(); s.t += dt; masin.style.transform = `translate(${Math.sin(s.t * .7) * 40}px,${Math.abs(Math.sin(s.t * 9)) * -4}px)`;
      const r = s.l[Math.floor((s.t - .3) / 1.4)]; if (r && s.i <= s.l.indexOf(r)) { s.i = s.l.indexOf(r) + 1; a.textContent = b.textContent; b.textContent = `${r[0] == 'mees' ? 'seltskond' : r[0]}: ${r[1]}`; }
      if (s.t < s.l.length * 1.4 + .8) return;
      const [x, z] = s.to.maha, f = s.to.a; lopp(); (G.S.laas_vilsandi ||= { n: 0 }).n++; G.add(40, 'sõitsid traktoriga läbi mere'); G.save(); if (s.auto) return void G.kiirsoit(s.to.x + Math.cos(f) * 6, s.to.z - Math.sin(f) * 6, f);
      G.tele(x, z, f); const S0 = G.S; G.P.sc = { x, y: 8, z, face: f, out: [x, 8, z, f] }; const q = G.P.sc; G.W.oota(G.P.p.clone().set(x, 8, z), true).then(() => { if (S0 === G.S && G.P.sc === q) { G.P.sc = null; G.tele(x, z, f); } });
    },
    opts(o) { const s = siin(); if (s) o.push(G.op('traktor', `Sõida traktoriga ${s.kuhu} ${HIND} €`, alusta)); }
  };
});
