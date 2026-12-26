// The village shop of level 1, again: "RAPLA POOD" in a small old house on Tallinna mnt, with the counter, the old seller and the shelf of the shot glasses. Frame: the middle of the house, +z the street.
{
  const T = THREE, PI = Math.PI, W2 = 7.02, D2 = 5.27, SEIN = 0xe9d9a4, PUU = 0xd8b45c, TUME = 0x4a3426, KATUS = 0x7c3a2e;
  const c = (K, col, o) => K.mat(col, o), kast = (K, x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(K, col), s);
  const sildike = (K, t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const utle = (K, kes, t, s = 2.6) => K.G.say(kes, t, s), mina = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  // ---------- what can be bought: known to the game once this file is there
  function asjad(K) {
    const I = K.G.item; if (!I) return; const grupp = f => () => { const g = new T.Group(); f(g); return g; }, m = (g, geo, col, x, y, z) => { const q = new T.Mesh(geo, K.mat(col)); q.position.set(x, y, z); g.add(q); return q; };
    I.rapla_sai ||= { n: 'sai', make: grupp(g => { m(g, new T.SphereGeometry(.1, 8, 6), 0xd89a4a, 0, .08, 0).scale.set(1.6, .7, .9); for (const x of [-.06, 0, .06]) m(g, new T.BoxGeometry(.015, .012, .15), 0xf2d69a, x, .148, 0); }) };
    I.rapla_vorst ||= { n: 'vorst', make: grupp(g => { m(g, new T.CylinderGeometry(.035, .035, .34, 8), 0x8e3a2e, 0, .12, 0).rotation.z = .5; for (const s of [-1, 1]) m(g, new T.SphereGeometry(.022, 6, 4), 0xd8c49a, -.085 * s, .12 + .155 * s, 0); }) };
    I.rapla_pitsid ||= { n: 'kuus pitsi', make: grupp(g => { m(g, new T.BoxGeometry(.3, .02, .2), 0xa9793f, 0, .03, 0); for (let i = 0; i < 6; i++) m(g, new T.CylinderGeometry(.032, .024, .075, 8), 0xcfeaf6, (i % 3 - 1) * .09, .078, (i / 3 | 0) * .09 - .045); }) };
  }
  const ost = (K, kes, id, x, z, label, hind, tee, r = 1.25) => K.tegu({ id, x, z, r, label: `${label}, ${hind} €`, on: () => !K.G.P?.sc, fn: () => { if (!K.G.maksa(hind)) return utle(K, kes, kord(K, 'vaene', ['raha pole, võlgu ei anna', 'mine korja pudeleid', 'kaart ei käi, mul pole seda masinat'])); tee(); } });
  // ---------- outside
  function viil(K, y, h) { // gable roof along x
    const o = .45, z = D2 + o, a = Math.atan2(h, D2), L = Math.hypot(D2, h) * (z / D2); for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(2 * W2 + 2 * o, .14, L), c(K, KATUS), 0, y + h - (h * z / D2) / 2 + .06, s * z / 2).rotation.x = s * a;
    for (const s of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, D2 * s, 0, 0, -D2 * s, 0, h, 0], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); g.computeVertexNormals(); K.mesh(g, c(K, SEIN), s * W2, y, 0); }
    kast(K, -W2 - o, y + h - .02, -.16, W2 + o, y + h + .14, .16, TUME); kast(K, 3.4, y + 1.4, -1.4, 4.2, y + h + .7, -.6, 0x9a5a48);
  }
  function aken(K, x, z, a, w = 1.5, h = 1.3, y = 1) { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; K.g.add(g); const b = (bw, bh, col, px, py, pz) => K.mesh(new T.BoxGeometry(bw, bh, .05), c(K, col), px, py, pz, g); b(w + .2, h + .2, 0xf6f2e6, 0, h / 2, 0); b(w, h, 0x3d5468, 0, h / 2, .02); b(.07, h, 0xf6f2e6, 0, h / 2, .04); b(w, .07, 0xf6f2e6, 0, h * .66, .04); b(w + .3, .08, 0xf6f2e6, 0, -.1, .06); }
  function traktor(K, x, z) {
    const sin = 0x2f7fc4, q = (w, h, d, col, px, py, pz) => kast(K, x + px - w / 2, py - h / 2, z + pz - d / 2, x + px + w / 2, py + h / 2, z + pz + d / 2, col);
    q(1, .8, 1.7, sin, 0, 1.25, .9); q(1.5, .3, 1.5, sin, 0, .95, -.6); for (const i of [-.65, .65]) for (const j of [-1.2, .1]) q(.08, 1.3, .08, 0x2a2a2e, i, 1.75, j); q(1.6, .1, 1.7, 0xf4f2ea, 0, 2.42, -.55); q(.12, .9, .12, 0x2a2a2e, .3, 2, 1.2); q(2, .1, 2.8, 0x8a6236, 0, .8, -3.2); for (const i of [-.95, .95]) q(.08, .6, 2.8, 0x8a6236, i, 1.1, -3.2);
    for (let i = 0; i < 4; i++) K.mesh(new T.CylinderGeometry(.5, .5, .9, 9), c(K, 0xe2c56a), x + (i % 2 ? .45 : -.45), 1.3, z - 2.4 - (i >> 1) * 1.3).rotation.z = PI / 2;
    for (const [px, pz, r] of [[-.8, -.6, .72], [.8, -.6, .72], [-.65, 1.4, .42], [.65, 1.4, .42], [-1.05, -3.2, .4], [1.05, -3.2, .4]]) { const w = K.mesh(new T.CylinderGeometry(r, r, .3, 11), c(K, 0x1c1c1e), x + px, r, z + pz); w.rotation.z = PI / 2; K.mesh(new T.CylinderGeometry(r * .5, r * .5, .34, 7), c(K, 0xf3c22b), x + px, r, z + pz).rotation.z = PI / 2; }
    K.takista(x - 1.2, 0, z - 4.7, x + 1.2, 2.4, z + 1.9);
  }
  function ratas(K, x, z) { for (const s of [-.55, .55]) K.mesh(new T.TorusGeometry(.32, .03, 5, 14), c(K, 0x1c1c1e), x + s, .34, z); for (const [w, px, py, a] of [[1.1, 0, .5, 0], [.62, -.3, .62, .9], [.62, .3, .66, -1.1]]) K.mesh(new T.BoxGeometry(w, .045, .045), c(K, 0x1f6fc4), x + px, py, z).rotation.z = a; kast(K, x - .25, .82, z - .06, x - .02, .88, z + .06, TUME); kast(K, x + .45, .8, z - .16, x + .8, 1.02, z + .16, 0xc09858); K.takista(x - .9, 0, z - .2, x + .9, 1, z + .2); }
  function valis(K) {
    asjad(K); kast(K, -W2, -1.6, -D2, W2, .02, D2, 0x8c877c); const H = 3.7;
    K.box(-W2, 0, -D2, W2, H, D2, c(K, SEIN)); for (const x of [-W2 - .03, W2 - .19]) for (const z of [-D2 - .03, D2 - .19]) kast(K, x, 0, z, x + .22, H, z + .22, PUU);
    kast(K, -W2 - .05, H - .25, -D2 - .05, W2 + .05, H, D2 + .05, PUU); viil(K, H, 2.6);
    for (const x of [-5.1, -2.7, 2.7, 5.1]) aken(K, x, D2 + .02, 0, 1.7, 1.55, .8); for (const x of [-4, 0, 4]) aken(K, x, -D2 - .02, PI); for (const z of [-2.4, 2.4]) { aken(K, W2 + .02, z, PI / 2); aken(K, -W2 - .02, z, -PI / 2); }
    // the porch: posts, a little roof, the door and the sign
    kast(K, -.75, 0, D2, .75, 2.5, D2 + .06, 0xf6f2e6); kast(K, -.6, 0, D2 + .03, .6, 2.35, D2 + .1, 0x7a4a2a); kast(K, -.45, 1.3, D2 + .08, .45, 2.1, D2 + .12, 0x6f8ca0); kast(K, .36, 1.05, D2 + .1, .46, 1.12, D2 + .17, 0xd9b354);
    for (const x of [-1.6, 1.6]) K.box(x - .09, 0, D2 + 1.05, x + .09, 2.75, D2 + 1.23, c(K, PUU)); kast(K, -1.9, 2.75, D2, 1.9, 2.9, D2 + 1.4, TUME); kast(K, -1.8, -.05, D2, 1.8, .03, D2 + 1.3, 0xa89c88);
    kast(K, -3.35, 2.92, D2 + 1.3, 3.35, 4.28, D2 + 1.4, 0xf6f2e6); sildike(K, 'RAPLA POOD', 6.4, 1.2, 0, 3.6, D2 + 1.42, 0, { bg: '#c2352b', fg: '#fff6df', helk: .4 });
    sildike(K, 'AVATUD 8 - kuni uni', 1.5, .38, 2.75, 2.55, D2 + .08, 0, { bg: '#fff6df', fg: '#33261b' });
    // bench, milk cans, bike, crates of empties
    kast(K, 2.2, .42, D2 + .25, 4.4, .5, D2 + .75, 0x8a6236); kast(K, 2.2, .5, D2 + .2, 4.4, 1.05, D2 + .28, 0x8a6236); for (const x of [2.35, 4.25]) kast(K, x - .05, 0, D2 + .3, x + .05, .42, D2 + .7, TUME); K.takista(2.2, 0, D2 + .2, 4.4, .5, D2 + .75); K.iste(2.8, D2 + .52, 0, { h: .5 });
    for (const [x, z] of [[-6.3, D2 + .4], [-5.8, D2 + .55]]) { K.mesh(new T.CylinderGeometry(.22, .24, .62, 9), c(K, 0xbcc2c6), x, .31, z); K.mesh(new T.CylinderGeometry(.1, .2, .16, 9), c(K, 0xbcc2c6), x, .7, z); K.ring(x, z, .25, 0, .8); }
    for (let i = 0; i < 3; i++) { const y = i * .3; kast(K, -4.9, y, D2 + .1, -4.2, y + .26, D2 + .6, 0xb53a32); for (let j = 0; j < 4; j++) kast(K, -4.82 + j * .16, y + .26, D2 + .25, -4.74 + j * .16, y + .32, D2 + .4, 0x3f7a3a); } K.takista(-4.9, 0, D2 + .1, -4.2, 1, D2 + .6);
    ratas(K, 5.7, D2 + .55); traktor(K, -10.2, 1.5);
    const mummo = K.inimene({ x: 3.8, z: D2 + .55, a: 0, pose: 'istub', nimi: 'mummo rattaga', look: { woman: true, hair: 0xe6e6e6, hairStyle: 'bun', top: 0x7d3b6b, age: 80 }, jutt: ['üks komm, seitse senti', 'üks... kaks... mitu mul oli', 'te olete need pitsipoisid', 'ma olin teist kiirem, rattaga', 'nüüd läks sassi'] });
    const L = window.Models?.sheep?.() || (typeof Models != 'undefined' && Models.sheep());
    if (L) { K.g.add(K.lahti(L.g)); L.g.position.set(8.9, 0, 4.6); let t0 = 0; K.tick((dt, t) => { t0 += dt; L.g.position.z = 4.6 + Math.sin(t0 * .25) * .8; L.g.rotation.y = Math.cos(t0 * .25) > 0 ? 0 : PI; L.h.rotation.x = Math.sin(t0 * .9) > .2 ? .9 : 0; }); K.tegu({ id: 'lammas', x: 8.9, z: 4.6, r: 1.6, label: 'Tervita lammast', fn: () => { K.G.fx?.('baa'); utle(K, { p: L.g.getWorldPosition(new T.Vector3()) }, kord(K, 'lammas', ['mu nimi on Toomas', 'bää, too saia', 'ma võidaks sind jooksus', 'traktor on minu oma']), 2.4); K.G.add(10, 'rääkisid lambaga'); } }); }
    K.uks(0, D2 + .12, 0, { to: 'pood', label: 'Mine poodi', w: 1.3 });
  }
  // ---------- inside
  function pood(K) {
    asjad(K); const G = K.G, x = W2 - .2, z = D2 - .2, h = 3.4;
    K.pind(-x, -z, x, z, 0); kast(K, -x, -.2, -z, x, 0, z, 0xa8835a); for (let i = -x + .9; i < x; i += .9) kast(K, i, 0, -z, i + .025, .004, z, 0x8a6a46); kast(K, -x, h, -z, x, h + .1, z, 0xf2ecdc);
    for (const [a, b, d, e] of [[-x, -z - .06, x, -z - .06], [-x - .06, -z, -x - .06, z], [x + .06, -z, x + .06, z], [-x, z + .06, x, z + .06]]) K.sein(a, b, d, e, { h, t: .12, m: c(K, SEIN) });
    for (const s of [-1, 1]) kast(K, s * x - .04, 0, -z, s * x + .04, 1, z, 0x8fa878); kast(K, -x, 0, -z, x, 1, -z + .04, 0x8fa878);
    for (const bx of [-4, 4]) aken(K, bx, z - .02, PI, 1.7, 1.4, .9); kast(K, -.62, 0, z - .06, .62, 2.3, z, 0x7a4a2a); kast(K, -.45, 1.3, z - .09, .45, 2.05, z - .06, 0x9ec4d8);
    for (const bx of [-3.2, 3.2]) { kast(K, bx - .02, 2.95, -.02, bx + .02, h, .02, TUME); K.mesh(new T.CylinderGeometry(.12, .32, .22, 10), c(K, 0xf3c22b, { emissive: 0x6a5200 }), bx, 2.85, 0); } K.valgus(-3, 2.6, .5, 0xffe2b0, 7, 10); K.valgus(3, 2.6, .5, 0xffe2b0, 7, 10); K.valgus(0, 2.5, -3.4, 0xfff0d0, 4, 6);
    // counter with the till, a way behind it at the ends is shut
    K.box(-3, 0, -2.45, 3, .92, -1.75, c(K, 0x9a6a3c)); kast(K, -3.1, .92, -2.52, 3.1, 1, -1.68, 0x5a3a22); for (let i = -2.6; i < 3; i += .8) kast(K, i, .12, -1.75, i + .55, .82, -1.73, 0x86582f);
    K.takista(-x, 0, -2.3, -3, 1.2, -2.1); K.takista(3, 0, -2.3, 4.6, 1.2, -2.1); kast(K, -x, .9, -2.3, -3, 1, -2.1, 0x5a3a22); kast(K, 3, .9, -2.3, 4.6, 1, -2.1, 0x5a3a22);
    kast(K, -2.2, 1, -2.35, -1.6, 1.28, -1.9, 0x2a2a2e); kast(K, -2.1, 1.28, -2.15, -1.7, 1.48, -2.1, 0x3f8850); kast(K, 1.7, 1, -2.3, 2.3, 1.06, -1.9, 0xc8c0ae); K.mesh(new T.CylinderGeometry(.14, .14, .26, 10), c(K, 0xe08a3c), 2.6, 1.13, -2.1);
    // the shelves behind the counter
    const RIIUL = [0xd6342c, 0xf3c22b, 0x1f6fc4, 0x3f8850, 0xf4f2ea, 0xe08a3c];
    for (const y of [.9, 1.55, 2.2, 2.85]) kast(K, -4.6, y - .06, -z, 4.6, y, -z + .5, 0x8a6236); for (const bx of [-4.65, -1.2, 1.2, 4.6]) kast(K, bx, 0, -z, bx + .06, 3.1, -z + .5, 0x8a6236);
    for (const y of [.9, 1.55, 2.2]) for (let i = 0; i < 25; i++) { const bx = -4.45 + i * .37, hh = .18 + K.rnd() * .24; if (y == 2.2 && Math.abs(bx) < 1.25 || K.rnd() < .12) continue; if (y == 1.55 && bx > 1.3) { K.mesh(K.cyl(.05, .09, .36, 7), c(K, i % 2 ? 0x8fc8d8 : 0x2f6b3f), bx, y + .18, -z + .26); K.mesh(K.cyl(.03, .03, .1, 6), c(K, 0xd6342c), bx, y + .41, -z + .26); } else kast(K, bx - .12, y, -z + .12, bx + .12, y + hh, -z + .38, RIIUL[K.rnd() * 6 | 0]); }
    sildike(K, 'PITSID', 1.5, .34, 0, 2.66, -z + .52, 0, { bg: '#fff6df', fg: '#33261b' });
    const klaas = c(K, 0xcfeaf6, { emissive: 0x335566 }); for (let i = 0; i < 12; i++) K.mesh(K.cyl(.055, .04, .15, 8), klaas, -1.02 + i * .185, 2.275, -z + .3);
    // the fridge at the right wall of the picture, bread by the other, the sausage counter in front
    K.box(x - .75, 0, -1.3, x, 2.3, 1.1, c(K, 0xe8ecee)); kast(K, x - .78, .2, -1.2, x - .75, 2.05, 1, 0x35586a); for (const y of [.35, .95, 1.55]) { kast(K, x - .8, y - .04, -1.2, x - .77, y, 1, 0xdfe6e8); for (let i = 0; i < 9; i++) kast(K, x - .83, y, -1.08 + i * .24, x - .78, y + .3 + (i % 3) * .03, -.96 + i * .24, y > 1 ? 0x2f6b3f : y > .5 ? 0xd9a23a : 0xbfe4f2); } kast(K, x - .86, .9, -.12, x - .8, 1.5, -.07, 0xb8bcc0); sildike(K, 'KÜLM', 1.4, .3, x - .77, 2.17, -.1, -PI / 2, { bg: '#1f6fc4' });
    for (const y of [.5, 1.05, 1.6]) { K.box(-x, y - .06, -1, -x + .55, y, 1.6, c(K, 0x8a6236), false); for (let i = 0; i < 5; i++) K.mesh(K.sph(.15, 8, 6), c(K, i % 2 && y > 1 ? 0x8a5a2c : 0xd89a4a), -x + .3, y + .09, -.72 + i * .52).scale.set(1.2, .7, 1.4); } K.takista(-x, 0, -1, -x + .55, 1.8, 1.6); sildike(K, 'SAI LEIB', 1.3, .3, -x + .06, 2.05, .3, PI / 2, { bg: '#fff6df', fg: '#33261b' });
    K.box(-x + .2, 0, 2.3, -3.6, .85, 3.1, c(K, 0xf4f2ea)); kast(K, -x + .3, .85, 2.38, -3.7, .9, 3.02, 0x9ec4d8); for (let i = 0; i < 9; i++) K.mesh(K.cyl(.06, .06, .5, 7), c(K, i % 3 ? 0x8e3a2e : 0xb0604a), -x + .6 + i * .27, .96, 2.7).rotation.x = PI / 2;
    for (const [bx, bz] of [[4.6, 3.6], [5.4, 3.2]]) { K.box(bx - .35, 0, bz - .3, bx + .35, .5, bz + .3, c(K, 0xb08a58)); kast(K, bx - .25, .5, bz - .2, bx + .25, .62, bz + .2, 0xc8a040); }
    // the seller and her memory
    kast(K, -.6, 0, -3.6, .6, .16, -2.9, 0x6a4a2a); const myyja = K.inimene({ x: 0, y: .16, z: -3.25, a: 0, pose: 'seisab', nimi: 'müüja', look: { woman: true, hair: 0xc9b8d8, hairStyle: 'bun', top: 0x3b62a8, age: 70 }, jutt: ['no näe, pitsipoisid tagasi', 'eelmine kord tulite uksest, ilma ukseta', 'kas need kuus pitsi on veel terved v', 'ma proovisin need kõik üle, hik', 'see mees tagurpidi kärus, kus ta on', 'seina maksis mul kindlustus', 'te ütlesite mulle situ pihku, ma mäletan'] });
    const vota = (k, t, p, s) => { G.take?.(k); if (t) utle(K, myyja, t); G.add(p, s); };
    ost(K, myyja, 'viin', 1.3, -1.4, 'Osta viin', 8, () => vota('laua', kord(K, 'viin', ['ära siin sees ava', 'see on hea aastakäik, proovisin', 'dokumenti ei küsi, habe on näha']), 30, 'ostsid viina nagu kohalik'), .75);
    ost(K, myyja, 'pits', 0, -1.4, 'Osta pitsid', 18, () => { vota('rapla_pitsid', 'oota, ma proovin ühe ära', 60, 'ostsid jälle pitsid, eelmised on kus'); G.hiljem(1.8, () => { G.fx?.('gulp'); utle(K, myyja, 'klõmm, see töötab'); }); }, .75);
    ost(K, myyja, 'olu', x - 1.3, -.1, 'Osta õlu', 3, () => vota('beer', kord(K, 'olu', ['külm nagu mu eks', 'pudel tagasi, raha mitte', 'joo õues, siin on pood']), 20, 'võtsid külmkapist külma'));
    ost(K, myyja, 'sai', -x + 1.1, .3, 'Osta sai', 1, () => vota('rapla_sai', 'eilne aga julge', 10, 'ostsid saia'));
    ost(K, myyja, 'vorst', -4.9, 3.55, 'Osta vorst', 4, () => vota('rapla_vorst', 'vorst on siit külast, ära küsi kellest', 15, 'ostsid meetri vorsti'), 1.3);
    K.tegu({ id: 'soo', x: 0, z: 0, r: 7, taga: 2, on: () => !G.P?.sc && /^rapla_(sai|vorst)$/.test(G.S.hand || ''), label: () => G.S.hand == 'rapla_sai' ? 'Söö sai ära' : 'Söö vorst ära', fn: () => { const s = G.S.hand == 'rapla_sai'; G.setHand?.(null); G.fx?.('gulp'); mina(K, s ? 'sai nagu vanaema juures' : 'vorst krõmpsus, huvitav miks'); G.add(20, s ? 'sõid saia püsti' : 'sõid vorsti koore ja nööriga'); } });
    K.tegu({ id: 'riiul', x: 2.4, z: -1.4, r: .7, label: 'Vaata pitsiriiulit', on: () => !G.P?.sc, fn: () => { mina(K, kord(K, 'riiul', ['siin nad olidki', 'riiul on täis, ta ostis juurde', 'üks on huulepulgane'])); G.hiljem(2, () => utle(K, myyja, 'silmadega vaata, käed eemale')); } });
    K.tegu({ id: 'jarjekord', x: 0, z: 1.6, r: 1.2, label: 'Seisa järjekorras', on: () => !G.P?.sc, fn: () => { mina(K, kord(K, 'saba', ['kedagi pole ees, seisan ikka', 'mummo on vaimus ees', 'kaua see veel kestab'])); G.add(5, 'seisid viisakalt'); G.hiljem(2.2, () => utle(K, myyja, 'järgmine')); } });
  }
  Koht({
    id: 'rapla_pood', nimi: 'Rapla pood', x: 3582.65, z: 47380.5, a: 265 * PI / 180, r: 18, kaugus: 500, etak: [26079], jata: false, takso: [3570, 47375, PI / 2], tapp: [],
    sees: { pood: { tee: pood } }, valis
  });
}
