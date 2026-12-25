// Avinurme puiduait: a big two-floor barn of a shop by the road, full of barrels, tubs, baskets and wooden spoons, everything may be tried; a café and a turner upstairs. Frame: the middle of the house, +z the front door.
{
  const T = THREE, PI = Math.PI;
  const LAUD = 0x8a5f3c, TUME = 0x4a3020, HELE = 0xc99a62, VAHER = 0xe0bc86, KATUS = 0x5a3a30, VA = 0xece4d2, RAUD = 0x3a3c40, VITS = 0xb08a50, KL = 0x9fc4d0;
  const W = 8.3, D = 5.6, KORR = 3.3;
  const vahend = K => {
    const M = c => K.mat(c), G = () => K.G;
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const tynn = (x, y, z, r, h, c = HELE, solid = true, lamab = 0) => {
      const g = new T.LatheGeometry([[0, 0], [r * .86, 0], [r, h * .3], [r, h * .7], [r * .86, h], [r * .78, h - .04], [0, h - .04]].map(p => new T.Vector2(...p)), 10);
      if (lamab) { g.translate(0, -h / 2, 0); pane(g, c, x, y + r, z, PI / 2); } else pane(g, c, x, y, z);
      for (const k of [.18, .82]) if (lamab) pane(new T.TorusGeometry(r * .96, .018, 4, 12), RAUD, x, y + r, z + (k - .5) * h); else pane(new T.TorusGeometry(r * .97, .018, 4, 12), RAUD, x, y + h * k, z, PI / 2);
      if (solid) K.ring(x, z, r, y, y + h);
    };
    const korv = (x, y, z, r, h, sang = 1) => { pane(new T.CylinderGeometry(r, r * .72, h, 10, 1, true), VITS, x, y + h / 2, z); pane(new T.CylinderGeometry(r * .7, r * .7, .03, 10), TUME, x, y + .02, z); pane(new T.TorusGeometry(r, .025, 4, 12), 0x8a6a38, x, y + h, z, PI / 2); if (sang) pane(new T.TorusGeometry(r, .018, 4, 10, PI), 0x8a6a38, x, y + h, z); };
    const lusikas = (x, y, z, l, c = VAHER, ry = 0, rz = 0) => { const g = new T.Group(); pane(new T.CylinderGeometry(l * .03, l * .04, l * .75, 5), c, x, y + l * .375, z, 0, ry, rz); pane(new T.SphereGeometry(l * .14, 7, 5).scale(1, 1.35, .35), c, x - Math.sin(rz) * l * .85 * Math.cos(ry), y + Math.cos(rz) * l * .85, z + Math.sin(rz) * l * .85 * Math.sin(ry), 0, ry, rz); };
    const toll = (kind, x, z, y, label, lines, p, tegi, fx, r = 1.2) => K.tegu({ id: kind, x, z, y, r, label, fn: () => { const g = G(), n = K.o[kind] = (K.o[kind] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1 && p) g.add(p, tegi); } });
    const heli = (g, h) => g.varu?.helid?.mangi(h, g.P?.p?.x, g.P?.p?.z, .7);
    return { M, G, box, pane, tynn, korv, lusikas, toll, heli };
  };
  let SILT;
  const silt = K => SILT ||= K.tex(512, 128, g => { g.fillStyle = '#e8d2a4'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#4a2a14'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 118); g.fillStyle = '#3a200e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 64px Georgia,serif'; g.fillText('PUIDUAIT', 256, 52); g.font = '26px Georgia,serif'; g.fillText('tünnid · korvid · lusikad · kohv', 256, 102); });
  const viil = (K, pts, c) => { const g = new T.BufferGeometry(), p = [], u = []; for (const q of pts) for (let i = 1; i < q.length - 1; i++) for (const v of [q[0], q[i], q[i + 1]]) { p.push(...v); u.push(0, 0); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); };

  Koht({
    id: 'avinurme_puiduait', nimi: 'Avinurme puiduait', x: 122660.2, z: 45990.4, a: -.061, r: 24, kaugus: 350, etak: [6560428], takso: [122660, 46010, 1.57],
    valis(K) {
      const V = vahend(K), { M, G, box, pane, tynn, korv, lusikas, toll, heli } = V, H = 5.6, R = 8.3, F = .2;
      box(-W, -1.6, -D, W, F, D, 0x6a645c, true);
      box(-W, F, -D, W, H, D, LAUD, true);
      for (let x = -W; x <= W + .01; x += .55) for (const s of [-1, 1]) box(x - .03, F, s * D - .03, x + .03, H, s * D + .03, TUME);
      for (let z = -D + .55; z < D; z += .55) for (const s of [-1, 1]) box(s * W - .03, F, z - .03, s * W + .03, H, z + .03, TUME);
      for (const s of [-1, 1]) { const a = D + .6, x0 = -W - .5, x1 = W + .5; viil(K, [s > 0 ? [[x0, H - .15, a], [x1, H - .15, a], [x1, R, 0], [x0, R, 0]] : [[x1, H - .15, -a], [x0, H - .15, -a], [x0, R, 0], [x1, R, 0]]], KATUS); viil(K, [s > 0 ? [[W, H, D], [W, H, -D], [W, R - .2, 0]] : [[-W, H, -D], [-W, H, D], [-W, R - .2, 0]]], LAUD); }
      box(-W - .5, R - .06, -.12, W + .5, R + .08, .12, TUME);
      const aken = (x, y, z, ry, w, h) => { const c = Math.cos(ry), s = Math.sin(ry), p = (u, v, d, gw, gh, col) => pane(new T.BoxGeometry(gw, gh, .05), col, x + u * c + d * s, y + v, z - u * s + d * c, 0, ry); p(0, 0, .03, w + .22, h + .22, VA); p(0, 0, .06, w, h, KL); p(0, 0, .09, .06, h, VA); p(0, 0, .09, w, .06, VA); };
      for (const x of [-6.4, -4, 4, 6.4]) { aken(x, 1.8, D, 0, 1.4, 1.4); aken(x, 4.4, D, 0, 1.4, 1); aken(x, 4.4, -D, PI, 1.4, 1); }
      for (const z of [-2.6, 2.6]) for (const s of [-1, 1]) aken(s * W, 1.9, z, s * PI / 2, 1.3, 1.3);
      aken(0, 4.45, D, 0, 1.8, 1);
      box(-1.35, F, D, 1.35, 2.85, D + .07, VA); for (const s of [-1, 1]) { box(s * .63 - .57, F, D + .05, s * .63 + .57, 2.7, D + .12, TUME); box(s * .2 - .03, 1.25, D + .12, s * .2 + .03, 1.55, D + .17, VITS); }
      pane(new T.PlaneGeometry(4.6, 1.15), 0xffffff, 0, 3.4, D + .14).material = silt(K);
      box(-2, -.8, D, 2, F, D + 1.3, 0xa89478); K.pind(-2, D, 2, D + 1.3, F);
      K.uks(0, D + .55, 0, { to: 'pood', label: 'Mine aita', w: 1.6, y: F });
      for (const [x, z, r, h] of [[-7.4, 6.5, .55, 1.15], [-6.2, 6.6, .48, 1], [-5.2, 6.4, .34, .75], [-6.8, 7.6, .3, .6]]) tynn(x, -.1, z, r, h);
      tynn(-6.8, 1.05, 6.55, .36, .7, VAHER, false);
      pane(new T.CylinderGeometry(1.1, 1.05, .95, 14, 1, true), HELE, 6.2, .4, 7.3); pane(new T.CylinderGeometry(1.03, 1.03, .03, 14), 0x4a7a8a, 6.2, .62, 7.3); for (const y of [.15, .72]) pane(new T.TorusGeometry(1.1, .03, 4, 18), RAUD, 6.2, y, 7.3, PI / 2); pane(new T.TorusGeometry(1.1, .06, 4, 18), TUME, 6.2, .88, 7.3, PI / 2); K.ring(6.2, 7.3, 1.12, -.5, 1);
      box(2.6, .45, 5.9, 4.6, .52, 6.5, HELE); for (const x of [2.7, 4.4]) box(x, -.3, 5.95, x + .1, .45, 6.45, TUME); K.takista(2.6, -.3, 5.9, 4.6, .55, 6.5); for (let i = 0; i < 4; i++) korv(2.9 + i * .48, .52, 6.2, .2, .22 + i % 2 * .08);
      for (let i = 0; i < 3; i++) korv(2.7 + i * .7, 0, 7, .3, .35);
      box(-3.3, -.3, 6.3, -2.7, .15, 6.9, 0x77716a, true); lusikas(-3, .1, 6.6, 3.2, VAHER, 0, .08); K.ring(-3, 6.6, .3, 0, 3);
      toll('lusikasuur', -3, 7.3, 0, 'Mõõda lusikat', ['pikem kui mina', 'sellega supp saab kiirelt otsa', 'ema tahaks sellist'], 40, 'mõõtsid hiidlusikat');
      toll('tynnh', -6.2, 7.5, 0, 'Hüüa tünni', ['ÕLUT! ...ÕLUT', 'tünn vastab: tühi', 'kaja on kainem kui mina'], 30, 'hüüdsid tünni', g => heli(g, 'klirin'));
      toll('tobi', 6.2, 8.9, 0, 'Katsu tünnisauna', ['külm. keegi ei küta', 'siia mahub viis meest ja Torja', 'vees ujub vihaleht'], 20, 'katsusid tünnisauna', null, 1.4);
      toll('korvp', 3.4, 7.7, 0, 'Pane korv pähe', ['olen nüüd seenevaim', 'ei näe midagi, ilus', 'see on moes. Avinurmes'], 30, 'proovisid korvi pähe', g => heli(g, 'sammud'), 1.1);
      const m = K.inimene({ x: -1.9, z: 7.2, y: 0, a: .3, nimi: 'tünnimeister Aksel', pose: 'seisab', look: { top: 0x6a4a32, hair: 0xcfcfcf, age: 68 }, jutt: ['tünn ilma põhjata on toru', 'kadakas lõhnab, kask ei valeta', 'kõike tohib proovida. kõike', 'laadal müüsin ühe tünni kaks korda', 'sees on kahel korrusel puud'] });
    },
    sees: {
      pood: { tee(K) {
        const V = vahend(K), { M, G, box, pane, tynn, korv, lusikas, toll, heli } = V, o = K.o, w = 8, d = 5.3, h = 3.2;
        K.pind(-w, -d, w, d, .2);
        for (let i = 0; i < 16; i++) box(-w + i, .1, -d, -w + i + .99, .2, d, i % 2 ? 0xb08a5c : 0xa67f52);
        for (const [a, b, c, e] of [[-w - .2, -d - .2, -w, d + .2], [w, -d - .2, w + .2, d + .2], [-w, -d - .2, w, -d], [-w, d, w, d + .2]]) box(a, 0, b, c, h, e, 0xd8bc8e, true);
        box(-w, h, -d, w, h + .1, d, 0x9a764c); for (let x = -6; x <= 6; x += 3) box(x - .1, h - .2, -d, x + .1, h, d, TUME);
        for (const x of [-6, -3, 3, 6]) { box(x - .7, 1.3, d - .03, x + .7, 2.5, d, 0xdcf0f8); box(x - .03, 1.3, d - .05, x + .03, 2.5, d - .02, VA); }
        box(-.9, .2, d - .06, .9, 2.6, d, TUME);
        K.uks(0, d - .5, PI, { to: null, label: 'Mine õue', w: 1.5, y: .2 });
        for (let i = 0; i < 5; i++) { const z = -4.2 + i * 1.25; tynn(-7.35, .2, z, .55, 1.05, i % 2 ? HELE : VAHER); if (i < 4) tynn(-7.45, 1.25, z + .62, .42, .8, HELE, false); }
        box(-6, .9, -d, -1.6, 2.6, -d + .05, TUME); for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) lusikas(-5.75 + i * .36, 1 + j * .82, -d + .1, .45 + (i * 7 + j) % 4 * .07, i % 3 ? VAHER : HELE, 0, ((i + j) % 3 - 1) * .08);
        box(-5.9, .2, -d, -1.7, .75, -d + .6, LAUD, true); for (let i = 0; i < 6; i++) tynn(-5.6 + i * .72, .75, -d + .3, .16, .24, VAHER, false);
        box(-3.9, .85, -.8, -1.3, .93, .8, HELE); for (const x of [-3.8, -1.5]) for (const z of [-.7, .6]) box(x, .2, z, x + .1, .85, z + .1, TUME); K.takista(-3.9, .2, -.8, -1.3, .95, .8);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) korv(-3.55 + i * .65, .93, -.4 + j * .8, .25, .2 + (i + j) % 3 * .07);
        for (let i = 0; i < 9; i++) korv(-5 + i * 1.2, 2.45 - i % 3 * .1, i % 2 ? -2 : 1.6, .22, .24);
        box(3.6, .2, -3.6, 6, 1.15, -2.9, LAUD, true); box(3.5, 1.15, -3.7, 6.1, 1.22, -2.8, VAHER); box(5.3, 1.22, -3.45, 5.75, 1.5, -3.05, RAUD); tynn(3.9, 1.22, -3.3, .15, .25, HELE, false); for (let i = 0; i < 5; i++) lusikas(3.82 + i * .04, 1.3, -3.3, .35, VAHER, 0, (i - 2) * .2);
        const m = K.inimene({ x: 4.8, z: -4.4, y: .2, a: 0, nimi: 'müüja Helgi', pose: 'seisab', look: { top: 0x4a6a4a, hair: 0x8a5a2a, age: 52, female: 1, glasses: 1 }, jutt: ['proovi julgelt, katki teed, ostad', 'see on võikirn, mitte bong', 'lusikaid on rohkem kui suid', 'trepist üles saab kohvi', 'kadakane võinuga lõhnab aasta'] });
        const ost = (id, x, label, hind, utle, p, tegi) => K.tegu({ id, x, z: -2.2, y: .2, r: .9, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(m, 'raha enne, puu pärast', 2.4); heli(g, 'klirin'); g.say(m, utle, 2.6); if (!o[id]) { o[id] = 1; g.add(p, tegi); } } });
        ost('lusikas', 4, 'Osta puulusikas (3 €)', 3, 'maitse jääb sisse, see on boonus', 60, 'ostsid puulusika'); ost('korvost', 5.7, 'Osta korv (8 €)', 8, 'seened otsi ise', 90, 'ostsid korvi');
        toll('lusikp', -3.8, -3.9, .2, 'Proovi lusikaid', ['mõmm. puu maitse', 'see on supilusikas. suppi pole', 'kulbiga saab pähe anda. ei anna'], 30, 'proovisid lusikaid');
        toll('korvk', -2.6, 1.6, .2, 'Katsu korvi', ['krudiseb ilusasti', 'mahub kuus õlut', 'punutud paremini kui mu plaanid'], 20, 'katsusid korvi', g => heli(g, 'sammud'));
        toll('tynnt', -6.2, -3, .2, 'Koputa tünni', ['kõmm. tühi', 'kõmm. ka tühi', 'see vastas. jookseme'], 20, 'koputasid tünnidele', g => heli(g, 'klirin'));
        tynn(1.6, .2, 2.3, .55, .85, VAHER, false); K.ring(1.6, 2.3, .55, .2, 1.1);
        K.tegu({ id: 'tynnis', x: 1.6, z: 1.35, y: .2, r: 1, label: 'Roni tünni', fn: () => { const g = G(), [x, z] = K.linna(1.6, 2.3), [ox, oz] = K.linna(1.6, 1.3), y = K.g.position.y; g.P.sc = { x, y: y + .25, z, face: PI, pose: m => { m.legL && (m.legL.rotation.x = 0); }, cam: [PI, .35, 3], out: [ox, y + .2, oz, PI] }; g.say(g.P, 'olen nüüd hapukurk', 3); if (!o.tynnis) { o.tynnis = 1; g.add(70, 'ronisid tünni'); } } });
        K.tegu({ id: 'tynnist', x: 1.6, z: 2.3, y: .2, r: 1.5, sc: 1, label: 'Roni välja', fn: () => { const g = G(), s = g.P.sc; if (!s) return; g.P.p.set(s.out[0], s.out[1], s.out[2]); g.P.sc = null; g.say(g.P, 'soolvett polnudki', 2); } });
        for (let i = 0; i < 9; i++) box(6.5, .2, 3.2 - i * .42 - .42, 8, .2 + (i + 1) * .3, 3.2 - i * .42, i % 2 ? HELE : LAUD); K.takista(6.5, .2, -.6, 8, 3, 2.8);
        box(6.45, 1, -.6, 6.5, 1.07, 3.2, TUME);
        K.uks(7.25, 4.1, 0, { to: 'lakk', label: 'Mine üles', w: 1.3, y: .2 });
        K.valgus(-3, 2.7, 0, 0xffe2b0, 8, 10); K.valgus(4, 2.7, 0, 0xffe2b0, 8, 10);
      } },
      lakk: { tee(K) {
        const V = vahend(K), { M, G, box, pane, tynn, korv, lusikas, toll, heli } = V, o = K.o, w = 8, d = 5.3, y = KORR, t = y + 2.6;
        K.pind(-w, -d, w, d, y);
        for (let i = 0; i < 16; i++) box(-w + i, y - .1, -d, -w + i + .99, y, d, i % 2 ? 0xbc9466 : 0xb28a5c);
        for (const s of [-1, 1]) { box(s * w - .1, y, -d, s * w + .1, t, d, 0xcfae7e, true); box(-w, y, s * d - .1, w, t, s * d + .1, 0xcfae7e, true); }
        box(-w, t, -d, w, t + .12, d, 0xa88458);
        for (let x = -6; x <= 6; x += 3) box(x - .1, t - .18, -d, x + .1, t, d, TUME);
        for (const x of [-4, 0, 4]) box(x - .6, y + .8, d - .13, x + .6, y + 1.6, d - .1, 0xdcf0f8);
        box(6.6, y, -.6, 8, y + .02, 3.2, TUME); for (const z of [-.6, 3.2]) box(6.5, y, z - .05, 7.9, y + 1, z + .05, TUME, true);
        for (const [z0, z1] of [[-.6, .5], [2.1, 3.2]]) { box(6.55, y + .95, z0, 6.65, y + 1.02, z1, TUME); K.takista(6.55, y, z0, 6.65, y + 1.1, z1); for (const z of [z0, z1]) box(6.57, y, z - .03, 6.63, y + .95, z + .03, TUME); }
        K.uks(7.4, 1.3, -PI / 2, { to: 'pood', label: 'Mine alla', w: 1.3, y });
        box(-7.9, y, -5.2, -5.2, y + 1.05, -4.3, LAUD, true); box(-8, y + 1.05, -5.25, -5.1, y + 1.12, -4.2, VAHER); tynn(-7.4, y + 1.12, -4.75, .24, .5, HELE, false); for (let i = 0; i < 4; i++) tynn(-6.6 + i * .3, y + 1.12, -4.6, .09, .18, VAHER, false);
        const kalja = K.inimene({ x: -6.4, z: -3.6, y, a: .3, nimi: 'kohvik-Maie', pose: 'seisab', look: { top: 0xa84a3a, hair: 0xd8d0c0, age: 61, female: 1 }, jutt: ['kali käib puukannuga', 'kook on lõikelaual, lõikelaud on müügis', 'toolid on ka müügis. istu enne ära', 'kohv on tugevam kui taburet'] });
        K.tegu({ id: 'kali', x: -5.6, z: -3.4, y, r: 1.1, label: 'Joo kalja (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(kalja, 'euro, kullake', 2); g.fx?.('gulp'); g.say(g.P, 'maitseb puu järele. hea', 2.4); if (!o.kali) { o.kali = 1; g.add(40, 'jõid puukannust kalja'); } } });
        K.tegu({ id: 'kook', x: -7.1, z: -3.3, y, r: 1.1, label: 'Söö kooki (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(kalja, 'raha enne', 2); g.fx?.('gulp'); g.say(g.P, 'rabarber. või pastinaak', 2.4); if (!o.kook) { o.kook = 1; g.add(40, 'sõid aidakooki'); } } });
        for (const [x, z] of [[-4, 2.2], [-.8, 2.6]]) { pane(new T.CylinderGeometry(.6, .6, .08, 12), VAHER, x, y + .76, z); pane(new T.CylinderGeometry(.16, .24, .72, 8), TUME, x, y + .36, z); K.ring(x, z, .6, y, y + .8); for (const s of [-1, 1]) { pane(new T.CylinderGeometry(.24, .2, .46, 9), HELE, x + s * .95, y + .23, z); K.iste(x + s * .95, z, -s * PI / 2, { h: .46, y }); } tynn(x, y + .8, z, .07, .16, HELE, false); }
        box(1.6, y + .8, -4.4, 4.2, y + .9, -3.6, LAUD); for (const x of [1.7, 4]) box(x, y, -4.3, x + .1, y + .8, -3.7, TUME); K.takista(1.6, y, -4.4, 4.2, y + .95, -3.6);
        for (const x of [2.3, 3.5]) box(x - .08, y + .9, -4.1, x + .08, y + 1.15, -3.9, RAUD); const toor = K.lahti(pane(new T.CylinderGeometry(.12, .12, 1.05, 6), HELE, 2.9, y + 1.12, -4, 0, 0, PI / 2));
        for (let i = 0; i < 14; i++) pane(new T.BoxGeometry(.14, .02, .05), VAHER, 1.8 + (i * 37 % 23) / 10, y + .02, -3.3 + (i * 17 % 11) / 14, 0, i);
        let aeg = 0; K.tick(dt => { if (aeg > 0) { aeg -= dt; toor.rotation.x += dt * 7; } });
        const meister = K.inimene({ x: 2.9, z: -4.9, y, a: 0, nimi: 'treial Priit', pose: 'tootab', look: { top: 0x3a4a5a, hair: 0x5a3a1a, age: 40 }, jutt: ['üheksa sõrme ja kõik töökorras', 'laast lendab, ära hinga', 'kaussi teen tunni, lusikat nädala', 'kased ei kaeba'] });
        K.tegu({ id: 'trei', x: 2.9, z: -2.8, y, r: 1.2, label: 'Proovi treida', fn: () => { const g = G(), n = o.trei = (o.trei || 0) + 1; aeg = 3; heli(g, 'sammud'); g.say(g.P, ['VURRR', 'tuli... nupp', 'see pidi kauss olema', 'laast on suus'][(n - 1) % 4], 2.4); g.hiljem?.(2.6, () => g.say(meister, ['müün maha kui kunsti', 'peaaegu lusikas', 'küttepuu. ilus küttepuu'][(n - 1) % 3], 2.4)); if (n == 1) g.add(80, 'treisid midagi'); } });
        for (let i = 0; i < 4; i++) { box(5.2, y + .5 + i * .42, -5.2, 7.8, y + .55 + i * .42, -4.75, TUME); for (let j = 0; j < 6; j++) if (i % 2) korv(5.45 + j * .42, y + .55 + i * .42, -4.95, .14, .16, 0); else tynn(5.45 + j * .42, y + .55 + i * .42, -4.95, .13, .25, j % 2 ? HELE : VAHER, false); } K.takista(5.2, y, -5.3, 7.8, y + 2, -4.7);
        tynn(5.4, y, 4.3, .4, .5, HELE); for (let i = 0; i < 6; i++) pane(new T.ConeGeometry(.12, .55, 6), 0x5a7a3a, 5.4 + Math.sin(i) * .2, y + .72, 4.3 + Math.cos(i) * .2, Math.cos(i) * .3, 0, -Math.sin(i) * .3);
        toll('viht', 4.5, 4.3, y, 'Vehi vihaga', ['SAUN!', 'lehed lendavad, müüja ei näe', 'selg ootab, sauna pole'], 30, 'vehkisid vihaga', g => heli(g, 'sammud'));
        toll('kiikh', 6.3, -3.8, y, 'Mängi puulelu', ['klõps klõps. olen viiene', 'auto ilma mootorita. nagu Opel', 'vurr kukkus üle ääre'], 20, 'mängisid puuleluga');
        K.valgus(-4, y + 2.1, 0, 0xffe2b0, 8, 10); K.valgus(3, y + 2.1, 0, 0xffe2b0, 8, 10);
      } }
    }, tapp: []
  });
}
