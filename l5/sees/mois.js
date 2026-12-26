// Inside the big houses of the countryside: manor (hall, stair, ballroom, rooms above), culture house (stage, dance floor, club rooms), manor outbuilding (stable and still), village church (pews, altar, organ, pulpit)
{
  const { min, max, floor, round, sin, cos, PI, abs } = Math, cl = (v, a, b) => max(a, min(b, v)), H = PI / 2;
  const KINDS = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
  // ---- doing things
  const G = K => K.G, say = (K, o, t, s = 2.6) => G(K).say?.(o, t, s), mina = (K, t, s) => say(K, G(K).P, t, s), toast = (K, t, c) => G(K).toast?.(t, c), fx = (K, n) => G(K).fx?.(n), hiljem = (K, s, f) => G(K).hiljem?.(s, f);
  const punkt = (K, key, n, t) => { if (K.o[key]) return toast(K, t); K.o[key] = 1; G(K).add?.(n, t); };
  const jook = (K, n) => { const S = G(K).S; if (typeof S?.drunk == 'number') S.drunk = cl(S.drunk + n, 0, 100); };
  const maksa = (K, n) => { if (G(K).maksa?.(n)) { fx(K, 'cash'); return true; } mina(K, 'raha otsas'); return false; };
  const teg = (K, x, z, label, fn, o = {}) => { let kuni = 0; return K.tegu({ x, z, r: 1.4, label, on: () => performance.now() > kuni, fn: () => { kuni = performance.now() + 1500; fn(); }, ...o }); };
  const rida = (K, l) => { let i = floor(K.rnd() * l.length); return () => l[i++ % l.length]; };
  // hold the player in a pose for a while
  const hoia = (K, x, z, a, sek, pose, y = 0, siis) => { const g = G(K), P = g.P, c = g.koht?.(K, x, z, a); if (!P || P.sc || !c) return; c.y += y; const q = P.sc = { ...c, pose, cam: [c.face + PI, .2, 3.6], eye: 1.4, out: [P.p.x, P.p.y, P.p.z, P.face] }; hiljem(K, sek, () => { if (P.sc === q) P.sc = null; siis?.(); }); };
  const tants = (m, t) => { m.armL.rotation.set(-1.4 + sin(t * 4) * .5, 0, .7); m.armR.rotation.set(-1.4 - sin(t * 4) * .5, 0, -.7); m.g.rotation.y += .04; };
  const laulab = (m, t) => { m.armL.rotation.set(-2.4 + sin(t * 3) * .4, 0, .5); m.armR.rotation.set(-1.3, 0, -.2); };
  const palve = m => { m.armL.rotation.set(-1.1, 0, -.35); m.armR.rotation.set(-1.1, 0, .35); m.head.rotation.x = .35; };
  const istub = (m) => { m.armL.rotation.set(-.6, 0, .1); m.armR.rotation.set(-.6, 0, -.1); };
  // ---- shapes
  const C = (K, c) => typeof c == 'number' ? K.mat(c) : c;
  const k = (K, x, y, z, w, h, d, c, solid = false, a) => a === undefined ? K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, C(K, c), solid) : K.kastR(x, z, a, w / 2, d / 2, y, y + h, C(K, c), solid);
  const sil = (K, x, y, z, r0, r1, h, c, n = 8) => K.mesh(K.cyl(r0, r1, h, n), C(K, c), x, y + h / 2, z);
  const kera = (K, x, y, z, r, c) => K.mesh(K.sph(r, 8, 6), C(K, c), x, y, z);
  const laud = (K, x, z, w, d, c = 0x6b4423, lina) => { k(K, x, .72, z, w, .05, d, lina ?? c); for (const i of [-1, 1]) for (const j of [-1, 1]) k(K, x + i * (w / 2 - .07), 0, z + j * (d / 2 - .07), .07, .72, .07, c); K.takista(x - w / 2, 0, z - d / 2, x + w / 2, .77, z + d / 2); };
  const tool = (K, x, z, a, c, iste = true) => { const s = sin(a), q = cos(a); k(K, x, .42, z, .44, .06, .44, c, false, a); k(K, x - s * .2, .48, z - q * .2, .44, .46, .05, c, false, a); k(K, x, 0, z, .3, .42, .3, 0x2a2018, false, a); if (iste) K.iste(x, z, a, { h: .48 }); K.takista(x - .22, 0, z - .22, x + .22, .48, z + .22); };
  const kyynal = (K, x, y, z) => { sil(K, x, y, z, .018, .018, .16, 0xf4ecd0, 5); kera(K, x, y + .19, z, .022, K.M.glow || K.mat(0xffc84a, { emissive: 0xffa020 })); };
  // one atlas of 4 x 4 pictures for all the walls
  let AT = null;
  const atlas = K => AT || (AT = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, E = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }, T = (t, x, y, z, c, w = 120) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, w); };
    // four old portraits
    [['#3a2a22', '#7a2830', 0], ['#26303a', '#1c2a50', 1], ['#2e3426', '#4a5a30', 2], ['#3a3040', '#2a2a2e', 3]].forEach(([bg, kuub, i]) => { const x = i * 128; F('#b8903a', x, 0, 128, 128); F(bg, x + 9, 9, 110, 110); E(kuub, x + 64, 122, 42, 40); E('#e0b490', x + 64, 58, 20, 25); F('#2a1c14', x + 54, 52, 6, 4); F('#2a1c14', x + 69, 52, 6, 4); F('#8a4a3a', x + 56, 73, 17, 3); if (i == 0) { E('#e8e4dc', x + 64, 36, 27, 15); E('#e8e4dc', x + 42, 60, 9, 22); E('#e8e4dc', x + 86, 60, 9, 22); } if (i == 1) { F('#14141a', x + 40, 30, 48, 8); F('#14141a', x + 48, 12, 32, 20); F('#5a3a24', x + 50, 67, 30, 6); } if (i == 2) { E('#6a4024', x + 64, 38, 23, 12); E('#6a4024', x + 64, 82, 18, 14); F('#e0b490', x + 56, 70, 16, 6); } if (i == 3) { E('#8a8a8a', x + 64, 34, 30, 22); E('#e0b490', x + 64, 58, 18, 22); F('#2a1c14', x + 56, 52, 5, 4); F('#2a1c14', x + 68, 52, 5, 4); } });
    // song board, house rules, altar picture, poster
    F('#3a2416', 0, 128, 128, 128); F('#f1ebda', 8, 136, 112, 112); ['LAULUD', '214', '7', '99', 'ÕLU 0'].forEach((t, i) => T(t, 64, 150 + i * 21, i ? 18 : 15, '#1d1a16'));
    F('#f4f0e4', 128, 128, 128, 128); ['KODUKORD', 'püksid jalga', 'õlut ei too', 'Torja ei laula', 'perenaine'].forEach((t, i) => T(t, 192, 148 + i * 22, i ? 15 : 18, '#2a1c10'));
    const q = g.createLinearGradient(0, 128, 0, 384); q.addColorStop(0, '#d8c890'); q.addColorStop(1, '#4a5a7a'); F(q, 256, 128, 128, 256); for (let i = 0; i < 12; i++) { const a = i / 12 * 7; F('rgba(255,244,200,.45)', 320 + cos(a) * 34, 200 + sin(a) * 34, 6, 6); } E('#f4e8b0', 320, 200, 22, 22); g.fillStyle = '#efe8da'; g.beginPath(); g.moveTo(320, 214); g.lineTo(358, 340); g.lineTo(282, 340); g.fill(); g.strokeStyle = '#efe8da'; g.lineWidth = 11; g.beginPath(); g.moveTo(272, 258); g.lineTo(320, 232); g.lineTo(368, 258); g.stroke(); E('#dcae88', 320, 204, 11, 15); F('#3a5a3a', 256, 338, 128, 46);
    F('#c8372d', 384, 128, 128, 128); T('PIDU', 448, 160, 38, '#fff4d8'); T('laupäeval', 448, 196, 18, '#fff4d8'); T('kakelda õues', 448, 226, 16, '#fff4d8');
    // icons
    for (let i = 0; i < 2; i++) { const x = i * 128; F('#c9a23a', x, 256, 128, 128); F(i ? '#7a2a2a' : '#2a3a6a', x + 12, 268, 104, 104); E('#f0d060', x + 64, 302, 30, 30); E('#e0b490', x + 64, 306, 15, 21); F('#2a1c14', x + 56, 300, 5, 3); F('#2a1c14', x + 68, 300, 5, 3); g.fillStyle = i ? '#3a5a3a' : '#8a2a30'; g.beginPath(); g.moveTo(x + 64, 322); g.lineTo(x + 100, 372); g.lineTo(x + 28, 372); g.fill(); }
  }));
  // a picture of the atlas: cell col, row, size in cells; a = where its face looks
  const pilt = (K, col, row, x, y, z, w, h, a, rows = 1) => { const g = new K.T.PlaneGeometry(w, h), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (col + .02 + u.getX(i) * .96) / 4, 1 - (row + .02 + (1 - u.getY(i)) * (rows - .04)) / 4); K.mesh(g, atlas(K), x, y, z).rotation.y = a; };
  const stair = K => { if (!K.nmax) return false; const s = K.x1 >= 2.2 && K.z1 >= 5 ? [K.x1 - .75, 1.7] : K.x0 <= -2.2 && K.z1 >= 5 ? [K.x0 + .75, 1.7] : null; if (s) K.trepp(s[0], s[1], 0); else K.lift((K.x0 + K.x1) / 2, K.z1 - .12, PI); return s; };
  const lamp = (K, x, z, p = 8, r = 11, c = 0xffdca8) => K.valgus(x, K.h - .5, z, c, p, r);
  const kroon = (K, x, z, y) => { sil(K, x, y, z, .015, .015, K.h - y, 0x3a2a1a, 4); kera(K, x, y, z, .1, 0xb08a3a); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + sin(a) * .45, Z = z + cos(a) * .45; k(K, (x + X) / 2, y - .03, (z + Z) / 2, .03, .03, .45, 0xb08a3a, false, a); kyynal(K, X, y - .02, Z); } };

  // ---------- the manor
  function mois(b, n, K) {
    K.h = 3.9; K.z1 = min(K.z1, 20); const { x0, x1, z1 } = K, cx = (x0 + x1) / 2, W = x1 - x0, sein = K.pick([0xf0e2bc, 0xd5e0d0, 0xe8cfc4, 0xd4dbe8]);
    K.valis({ m: K.mat(sein), aken: 'reas', porand: K.M.parkett, ay: .7, ah: 2.3, aw: 1.2, samm: 3 }); const s = stair(K);
    const zw = z1 > 8.5 && W > 4 ? cl(z1 * .42, 4.9, 8) : 0, uks = cl(cx, x0 + 1.2, x1 - 1.2);
    if (zw) { K.sein(x0, zw, x1, zw, { m: K.mat(sein), uks: [[uks - x0, 2, 2.8]] }); for (const dx of [-1.6, 1.6]) if (uks + dx > x0 + .5 && uks + dx < x1 - .5) { pilt(K, floor(K.rnd() * 4), 0, uks + dx, 2.2, zw - .08, .8, 1, PI); pilt(K, floor(K.rnd() * 4), 0, uks + dx, 2.2, zw + .08, .8, 1, 0); } }
    const esi = zw || z1, v = x0 + .45;
    if (n == 0) {
      // the hall: coats, a suit of armour, the butler
      K.asi('nagi', v - .1, min(esi - .6, 2.2), H);
      const rz = min(esi - .7, 3.6), rx = v + .1; k(K, rx, 0, rz, .5, .1, .5, 0x4a3020); for (const d of [-.1, .1]) sil(K, rx + d, .1, rz, .07, .08, .7, 0x9aa0a8); sil(K, rx, .8, rz, .22, .16, .62, 0xaab0b8); kera(K, rx, 1.58, rz, .15, 0xaab0b8); k(K, rx + .12, 1.55, rz, .06, .04, .2, 0x20242a); sil(K, rx + .32, .1, rz + .2, .015, .015, 1.9, 0x8a6a3a, 5); K.takista(rx - .3, 0, rz - .3, rx + .3, 1.8, rz + .3);
      const ry = rida(K, ['kolisesid rüüd, keegi ütles aii', 'rüü sees on tühi. vist', 'see on Torja number', 'kiiver jäi näppu, panid tagasi']); teg(K, rx + .8, rz, 'Koputa rüüd', () => { fx(K, 'clank'); toast(K, ry()); punkt(K, 'ruu', 60, 'ajasid rüütliga juttu'); });
      const q = zw ? [x0 + 1.6, max(2, esi - 1.2)] : [cx - .5, z1 - .8]; K.inimene({ x: q[0], z: q[1], a: PI, nimi: 'ülemteener Hindrek', jutt: ['härra mõisnik ei ole kodus. 1919st saati', 'jalad puhtaks, parkett on vanem kui sina', 'kas lubate mantli? tagasi ei saa', 'teie sõber Kerb küsis juba hõbelusikaid', 'saal on tagapool, ärge libisege'] });
      lamp(K, cx, esi / 2, 7); kroon(K, cx, min(esi - 1, 3), K.h - .8);
      // a runner from the door to the ballroom, antlers, a round table with candlesticks, chairs for waiting
      k(K, 0, 0, esi / 2, 1.1, .012, max(.5, esi - 1), 0x8a2a30); if (W > 6 && esi > 4.5) { const tx = max(x0 + 2.2, cx - W * .25), tz = esi * .55; sil(K, tx, 0, tz, .1, .3, .72, 0x5a3a22); sil(K, tx, .72, tz, .62, .62, .05, 0x6b4423, 14); for (const d of [-.25, 0, .25]) kyynal(K, tx + d, .77, tz); sil(K, tx + .1, .77, tz + .3, .07, .05, .25, 0x3a6ac8); K.ring(tx, tz, .65); }
      for (let z = 1.3, i = 0; z < esi - .8 && i < 4; z += 1.5, i++) tool(K, x1 - .4, z + (s ? 3.6 : 0) > esi - .6 ? z : z + (s && s[0] > 0 ? 3.6 : 0), -H, 0x7a2430);
      for (const i of [-1, 1]) { const hx = cl(uks + i * 2.9, x0 + .5, x1 - .5); if (zw && abs(hx - uks) > 2.4) { k(K, hx, 2.75, zw - .09, .22, .28, .06, 0x5a3a22); for (const j of [-1, 1]) { k(K, hx + j * .17, 2.95, zw - .1, .3, .05, .05, 0xd8cdb0); k(K, hx + j * .3, 2.95, zw - .1, .05, .3, .05, 0xd8cdb0); } } }
    }
    if (!n && !zw) { if (W > 3.6) { K.asi('diivan', x1 - .5, z1 - 1.3, -H); } pilt(K, 1, 0, cx, 2.2, z1 - .06, .9, 1.1, PI); return; }
    const a = zw || 0, m = (a + z1) / 2, D = z1 - a;
    if (n == 0) {
      // the ballroom
      kroon(K, cx, m, K.h - 1); lamp(K, cx, m, 10, 14); if (W > 7) lamp(K, x0 + 2, z1 - 2, 5, 8);
      for (let i = 0, p = max(2, floor(W / 2.4)); i < p; i++) pilt(K, i % 4, 0, x0 + (i + .5) * W / p, 2.7, z1 - .08, .85, 1.05, PI);
      const px = x1 - 1.1, pz = z1 - 1.4; k(K, px, .75, pz, 1.4, .28, 1.5, 0x101014); k(K, px, 1.03, pz + .1, 1.4, .03, 1.3, 0x1c1c22); k(K, px - .76, .75, pz, .16, .08, 1.3, 0xf4f0e4); for (const [i, j] of [[-.55, -.55], [.55, -.55], [0, .6]]) sil(K, px + i, 0, pz + j, .05, .05, .75, 0x101014, 6); K.takista(px - .85, 0, pz - .75, px + .75, 1.1, pz + .75);
      const kl = rida(K, ['mängisid Kirbuvalssi, portreed nutsid', 'üks klahv on 1887st kinni', 'Hindrek pani kõrvad kinni', 'viimane noot kajab siiani']); teg(K, px - 1.3, pz, 'Mängi klaverit', () => { fx(K, 'accordion'); hoia(K, px - 1.15, pz, H, 3, m => { m.armL.rotation.set(-1.2, 0, .2); m.armR.rotation.set(-1.2, 0, -.2); }); toast(K, kl()); punkt(K, 'klaver', 80, 'andsid mõisas kontserdi'); });
      const lx = x0 + .65, lz = z1 - 1.2; laud(K, lx, lz, .8, 1.4, 0x6b4423, 0xf4f0e8); for (let i = 0; i < 4; i++) { sil(K, lx, .77, lz - .45 + i * .28, .02, .035, .14, 0xf4e08a, 6); } sil(K, lx - .2, .77, lz + .5, .06, .06, .26, 0x2f5a3a); teg(K, lx + .9, lz, 'Võta vahuveini', () => { fx(K, 'gulp'); jook(K, 8); mina(K, K.pick(['mullid läksid ninna', 'mõisnik teeks sama', 'see oli kellegi teise klaas'])); punkt(K, 'vahu', 50, 'jõid nagu parun'); });
      teg(K, cx, m, 'Tantsi valssi', () => { fx(K, 'accordion'); hoia(K, cx, m, PI, 6, tants, 0, () => punkt(K, 'valss', 90, 'keerutasid saalis üksinda')); hiljem(K, 2, () => mina(K, 'üks kaks kolm, üks kaks, ai')); }, { r: 1.6 });
      if (D > 4.5 && W > 6) { K.inimene({ x: cx - 1.5, z: m + .4, a: H, pose: 'tantsib', nimi: 'proua Adele', jutt: ['astusite varbale. juba enne tulekut', 'mu mees on portreel, vasakult teine', 'valss v viinaralli, valige'] }); K.inimene({ x: cx - .7, z: m + .4, a: -H, pose: 'tantsib', nimi: 'kavaler Ruudi', jutt: ['ma olen siin ainult suupistete pärast', 'käed eest, mina juhin'] }); }
      for (const s of [-1, 1]) for (let z = a + 1.4; z < z1 - 3; z += 1.6) tool(K, s > 0 ? x1 - .4 : x0 + .4, z, -s * H, 0x7a2430, z < a + 3);
    } else {
      // upstairs: the salon in front, the master's bedroom behind
      const F = zw || z1; if (W > 3.4) { K.asi('diivan', x0 + .5, min(F - 1.4, 2.6), H); if (F > 3) laud(K, x0 + 1.7, min(F - 1.4, 2.6), .7, 1); }
      if (!zw) pilt(K, n % 4, 0, cx, 2.3, z1 - .08, 1, 1.25, PI); lamp(K, cx, F / 2, 6); k(K, cx, 0, F / 2, min(4, W - 1.5), .012, min(3, F - 2), 0x7a3a40); if (W > 6) { laud(K, cx - 1.6, F / 2 + .2, .9, .9, 0x5a3a22); for (const i of [-1, 1]) tool(K, cx - 1.6 + i * .75, F / 2 + .2, -i * H, 0x2a5a48); K.asi('tugitool', cx + 1.8, F - 1, PI); } const loe = rida(K, ['köide "Kuidas pidada teenijaid", lk 1: maksa neile', 'raamat oli karp, sees pool võileiba', 'vanas päevikus: täna jälle kapsas', 'saksakeelne. noogutasid targalt']);
      K.asi('riiul', x0 + .25, min(F - .7, 4.4), H); teg(K, x0 + 1, min(F - .7, 4.4), 'Loe raamatut', () => { fx(K, 'pick'); toast(K, loe()); punkt(K, 'raamat', 40, 'harisid ennast mõisas'); });
      if (zw) { const bx = x0 + 1.2, bz = z1 - 1.5; K.asi('voodi', bx, bz, PI); for (const [i, j] of [[-.8, -1], [.8, -1], [-.8, 1], [.8, 1]]) sil(K, bx + i, 0, bz + j, .05, .05, 2.3, 0x5a3a22, 6); k(K, bx, 2.3, bz, 1.8, .14, 2.2, 0x8a2a3a); teg(K, bx + 1.4, bz, 'Heida baldahhiini alla', () => { hoia(K, bx, bz + .1, PI, 5, m => { m.body.rotation.x = -H; m.body.position.set(0, .16, .85); }, .55, () => punkt(K, 'voodi', 60, 'magasid nagu parun')); hiljem(K, 2, () => mina(K, 'selles voodis on keegi enne norsanud')); });
        K.asi('kamin', cx + .6, z1 - .35, PI); K.asi('tugitool', min(x1 - .6, cx + 1.8), z1 - 1.7, -H * 1.4); if (W > 6) K.inimene({ x: x1 - 1, z: a + 1.3, a: -H, nimi: 'koristaja Leida', jutt: ['voodisse saabastega ei lähe', 'kummitus käib teisipäeviti, täna on vaba', 'selle maali silmad käivad järele, harjud ära', 'Alx peitis eile kapis. vist on veel'] }); K.asi('kapp', x1 - .4, z1 - 1.2, -H);
        const kk = rida(K, ['kapis oli parukas. proovisid', 'kapis on Hindreku varu viin', 'kapp tegi KÄÄKS, panid kinni']); teg(K, x1 - 1.3, z1 - 1.2, 'Ava kapp', () => { fx(K, 'clank'); toast(K, kk()); }); }
    }
  }
  // ---------- the culture house
  function kultuur(b, n, K) {
    K.h = n ? 3.2 : cl((b.h || 7) * .7, 3.6, 5); K.z1 = min(K.z1, n ? 13 : 19); const { x0, x1, z1 } = K, cx = (x0 + x1) / 2, W = x1 - x0, vana = (b.year || 1955) < 1958;
    K.valis({ m: K.mat(vana ? 0xeadfb8 : 0xd8d4c4), aken: 'reas', porand: vana ? K.M.parkett : K.M.linoleum, ay: .9, ah: vana ? 2.1 : 1.6, aw: vana ? 1.2 : 2, samm: 3 }); stair(K);
    if (n) { lamp(K, cx, z1 / 2, 7); for (let z = 2.6, i = 0; z < z1 - 1.4 && i < 3; z += 2.6, i++) { const x = x0 + 1.3; laud(K, x, z, .9, .9, 0x8a5a32, i == 1 ? 0x2f6a4a : undefined); tool(K, x - .75, z, H, 0x8a5a32); tool(K, x + .75, z, -H, 0x8a5a32, i == 0); const L = i == 0 ? ['Mängi malet', 'male', ['kaotasid 4 käiguga', 'sõid vankri ära. päris', 'etturid on kurgiviilud']] : i == 1 ? ['Loe lehte', 'leht', ['vallaleht: koer leitud, omanik mitte', 'kuulutus: müüa pool traktorit', 'ilm: võib-olla']] : ['Keera raadiot', 'raadio', ['raadio: ainult akordion', 'kuulsid oma nime, keerasid ära']]; const t = rida(K, L[2]); teg(K, x, z + .9, L[0], () => { fx(K, i == 2 ? 'accordion' : 'pick'); toast(K, t()); punkt(K, L[1], 40, 'käisid huviringis'); }); }
      pilt(K, 3, 1, cx, 2, z1 - .08, 1, 1, PI); pilt(K, 1, 1, cx - 1.5, 2, z1 - .08, .8, .8, PI); if (W > 6) { const px = x1 - 1.8, pz = z1 - 2.6; k(K, px, .72, pz, 1.5, .06, 2.4, 0x2f6a4a, true); for (const i of [-.65, .65]) for (const j of [-1.1, 1.1]) k(K, px + i, 0, pz + j, .09, .72, .09, 0x2a2a2a); k(K, px, .78, pz, 1.5, .14, .03, 0xe8e8e0); const t = rida(K, ['pall läks akna taha', '21:0, mitte sinu kasuks', 'võitsid seina']); teg(K, px - 1.3, pz, 'Mängi pinksi', () => { fx(K, 'slap'); toast(K, t()); punkt(K, 'pinks', 50, 'mängisid pinksi'); }); K.asi('diivan', x0 + .5, z1 - 2, H); } if (W > 4.5) K.inimene({ x: x1 - 1.1, z: min(z1 - 1, 5), a: -H, nimi: 'ringijuht Ülo', jutt: ['rahvatantsu proov on neljapäeval, tule kohe', 'käsitööring kudus Torjale sokid. üks tuli', 'kaks meest jäid ära, teised ei tulnudki'] }); return; }
    const sy = .6, sd = cl(z1 * .24, 2, 4), sz = z1 - sd, ex = x0 + 1.2, punane = K.pick([0x8a2030, 0x24407a, 0x2f5a3a]);
    K.box(ex, 0, sz, x1, sy, z1, K.mat(0x6a4a30)); K.pind(ex, sz, x1, z1, sy); for (let i = 0; i < 2; i++) { const z = sz + .1 + i * .45; K.box(x0, 0, z, ex, sy * (i + 1) / 3, z1, K.mat(0x4a3a2c), false); K.pind(x0, z, ex, z1, sy * (i + 1) / 3); }
    K.pind(x0, -.1, x1, sz + .1, 0);
    for (const [a, e] of [[ex, ex + .7], [x1 - .7, x1]]) for (let x = a; x < e - .05; x += .18) k(K, x + .1, sy, z1 - .5 - (round(x * 9) % 2) * .06, .18, K.h - sy - .1, .1, punane); k(K, (ex + x1) / 2, K.h - .5, z1 - .5, x1 - ex, .5, .14, punane);
    const mx = (ex + x1) / 2; sil(K, mx, sy, sz + .7, .02, .02, 1.45, 0x888c90, 6); kera(K, mx, sy + 1.5, sz + .7, .07, 0x222226);
    const lt = rida(K, ['laulsid "Saaremaa valssi", vale saarega', 'mikker vilistas kaasa', 'saal tõusis püsti ja läks ära', 'proua Maie nuttis. kõrvad']); teg(K, mx, sz + 1.1, 'Astu lavale ja laula', () => { fx(K, 'choir'); hoia(K, mx, sz + .45, PI, 5, laulab, sy, () => { toast(K, lt()); punkt(K, 'lava', 120, 'esinesid rahvamajas'); }); hiljem(K, 1.5, () => mina(K, 'LA LAA LAAA')); }, { y: sy });
    // chairs in the back half of the floor, the dance floor under the ball
    const tz = cl(sz * .4, 2.8, 6), bal = kera(K, cx, K.h - .5, tz, .24, K.mat(0xd8dce8, { emissive: 0x404458 })); K.lahti(bal); K.tick((dt, t) => { bal.rotation.y = t * .5; }); sil(K, cx, K.h - .3, tz, .008, .008, .3, 0x333333, 4);
    let ist = 0; for (let z = sz - 1.3, r = 0; z > tz + 1.6 && r < 6; z -= 1.05, r++) for (const s of [-1, 1]) for (let x = cx + s * .9, i = 0; i < 5 && x > x0 + .9 && x < x1 - .9; x += s * .58, i++) tool(K, x, z, 0, punane, ist++ < 4);
    teg(K, cx, tz, 'Tantsi', () => { fx(K, 'accordion'); hoia(K, cx, tz, 0, 6, tants, 0, () => punkt(K, 'tants', 90, 'tantsisid nagu 1987')); hiljem(K, 2.5, () => mina(K, K.pick(['PÕLV', 'see on polka v', 'keegi vaatab v']))); }, { r: 1.6 });
    if (W > 4.6) { K.inimene({ x: cx - 1.3, z: tz, a: H, pose: 'tantsib', nimi: 'traktorist Jüri', jutt: ['ma tantsin ainult kui on reede. või muu päev', 'traktor on ukse ees, võti sees', 'su sõber Boge astus akordionisse'] }); K.inimene({ x: cx + 1.3, z: tz + .3, a: -H, pose: 'tantsib', nimi: 'tädi Õie', jutt: ['noormees, sa oled jäik nagu reha', 'järgmine on valge valss', 'Greg lubas koju viia, sõidutas ainult viinerid'] }); }
    const lx = x0 + .5, lz = 2.6; laud(K, lx, lz, .6, 1.6, 0x8a5a32, 0xe8e0d0); for (let i = 0; i < 5; i++) sil(K, lx, .77, lz - .5 + i * .24, .035, .035, .18, i % 2 ? 0x5a3a14 : 0xd87a2a, 6); K.inimene({ x: x0 + .9, z: lz + 1.5, a: 2.4, nimi: 'perenaine Maie', jutt: ['pilet kaks eurot, välja saab kallimalt', 'puhvetis on õlu ja kirju koer', 'Kak jäi eelmisest peost võlgu, ütle talle', 'laval ei suitsetata, saalis ka mitte, õues sajab'] });
    teg(K, lx + .9, lz - .3, 'Osta õlu (2 €)', () => { if (!maksa(K, 2)) return; fx(K, 'gulp'); jook(K, 14); punkt(K, 'puhvet', 40, 'toetasid kultuuri'); }); teg(K, lx + .9, lz + .6, 'Söö kirjut koera', () => { fx(K, 'gulp'); mina(K, K.pick(['küpsis võitleb vastu', 'see koer on eelmisest aastast', 'hea, võtan teise ka'])); });
    pilt(K, 3, 1, x1 - .08, 2, 1.5, 1, 1, -H); pilt(K, 1, 1, x0 + .08, 1.9, 1.3, .8, .8, H);
    lamp(K, cx, tz, 8, 12, 0xffc8e0); lamp(K, mx, sz + .3, 8, 9); lamp(K, cx, (tz + sz) / 2 + 1, 5, 10);
  }
  // ---------- stables and the still
  function abi(b, n, K) {
    K.h = 3.1; K.z1 = min(K.z1, 14); const { x0, x1, z1 } = K, cx = (x0 + x1) / 2, W = x1 - x0;
    K.valis({ m: K.mat(0xc8c0b0), aken: 'reas', porand: K.M.betoon, ay: 1.2, ah: 1.1, aw: .9, samm: 3.2 }); stair(K); lamp(K, cx, z1 / 2, 8, 12, 0xffc890);
    for (let x = x0 + .5; x < x1; x += 2) K.box(x - .1, K.h - .25, 0, x + .1, K.h - .02, z1, K.mat(0x4a3420), false);
    const hein = (x, y, z, a = 0) => k(K, x, y, z, 1, .5, .6, 0xd8b850, true, a); hein(x0 + .65, 0, z1 - .5); hein(x0 + .65, .5, z1 - .5, .1); hein(x0 + 1.75, 0, z1 - .5, -.1);
    teg(K, x0 + 1, z1 - 1.3, 'Viska heinale pikali', () => { fx(K, 'slap'); hoia(K, x0 + .9, z1 - .6, H, 4, m => { m.body.rotation.x = -H; m.body.position.set(0, .16, .85); }, .5, () => punkt(K, 'hein', 40, 'puhkasid heinas')); hiljem(K, 1.5, () => mina(K, K.pick(['torgib igalt poolt', 'siin on keegi muna ununenud', 'viis minutit, äratage kevadel']))); });
    // the still
    const vx = x1 - .9, vz = z1 - 1.2; sil(K, vx, 0, vz, .5, .55, .25, 0x5a4a40); sil(K, vx, .25, vz, .45, .5, .8, 0xb87038); kera(K, vx, 1.1, vz, .36, 0xc88048); sil(K, vx, 1.35, vz, .05, .05, .6, 0xc88048, 6); k(K, vx - .35, 1.9, vz, .75, .07, .07, 0xc88048); sil(K, vx - .7, .5, vz, .04, .04, 1.45, 0xc88048, 6); sil(K, vx - .75, 0, vz, .22, .2, .5, 0x8a9098); K.takista(vx - 1, 0, vz - .55, vx + .55, 1.5, vz + .55);
    const pu = rida(K, ['üks silm läks kinni, teine lahti', 'see puhastab ka roostet', 'nägid mõisniku vaimu, ta tahtis ka', 'keel läks magama']); teg(K, vx - 1.3, vz - .5, 'Maitse puskarit', () => { fx(K, 'gulp'); jook(K, 22); mina(K, pu()); punkt(K, 'puskar', 80, 'kontrollisid viinakööki'); });
    for (let i = 0; i < 3 && 2 + i * .75 < z1 - 2.4; i++) K.asi('tynn', x1 - .45, 2 + i * .75 + (K.nmax ? 2.6 : 0), 0);
    if (W > 3.6 && z1 > 4.5) { // the horse in its stall
      const hx = x0 + .9, hz = min(z1 - 2.4, 3.2), pr = 0x6a4024; k(K, hx, .75, hz, .55, .6, 1.3, pr); for (const i of [-.18, .18]) for (const j of [-.5, .5]) k(K, hx + i, 0, hz + j, .14, .8, .14, 0x4a2c18); k(K, hx, 1.2, hz + .7, .28, .65, .3, pr); k(K, hx, 1.7, hz + .92, .28, .3, .6, pr); for (const i of [-.09, .09]) k(K, hx + i, 2, hz + .72, .06, .16, .06, 0x3a2010); k(K, hx, 1.3, hz + .55, .06, .65, .14, 0x2a1a0c); k(K, hx, .55, hz - .72, .12, .65, .1, 0x2a1a0c); K.takista(hx - .35, 0, hz - .8, hx + .35, 1.6, hz + 1.2);
      const hb = rida(K, ['hobune ohkas', 'ta sõi su varruka ära', 'PRRR, näkku', 'ta nimi on Pontsu, sina oled külaline']); teg(K, hx + 1.1, hz + .6, 'Patsuta hobust', () => { fx(K, 'slap'); toast(K, hb()); punkt(K, 'hobu', 50, 'said hobusega sõbraks'); }); }
    K.inimene({ x: cx + .2, z: max(2.2, z1 - 2.2), a: PI, nimi: 'sulane Mihkel', jutt: ['mõis maksab kartulites, mina joon need ära', 'Pontsu ei salli Kerbi. mõistlik loom', 'viina ei aja. keedan lihtsalt väga kanget vett', 'ukse ees ära kuse, seal on mu kapsad'] });
  }
  // ---------- the village church
  const oige = b => { const n = (b.name || '').toLowerCase(); return /õigeusu|apostli|jumalaema|issanda|nikolai|aleksander|kazan|kaasani|vanausu|peetri-pauli/.test(n) || !b.name && b.id % 11 == 3 && (b.year || 1870) > 1830 && (b.year || 1870) < 1915; };
  function kirik(b, n, K) {
    K.h = n ? 3.2 : cl((b.h || 8) * .6, 3.4, 7); K.z1 = min(K.z1, n ? 12 : 30); const { x0, x1, z1 } = K, cx = (x0 + x1) / 2, W = x1 - x0, o = oige(b), puu = K.pick([0x6b4423, 0x8a5a32, 0xd8d0bc, 0x7a8a7a]);
    K.valis({ m: K.mat(o ? 0xe8d8c0 : 0xf2eee2), aken: 'reas', porand: K.M.parkett, ay: 1.2, ah: max(1.2, K.h - 2), aw: 1, samm: 3.2 }); const s = stair(K);
    const nool = (x, z) => { sil(K, x, 1, z, .02, .02, K.h - 1, 0xc8b080, 5); kera(K, x, 1, z, .06, 0xa03030); let n2 = 0; const l = ['kell helises. küla arvab et põleb', 'köis viis sind üles ja tagasi', 'kirikumees vaatab sind väga kaua', 'nüüd oled sa kellamees, palka ei ole']; teg(K, x - .5, z, 'Tõmba köit', () => { fx(K, 'ring'); toast(K, l[n2++ % 4]); if (n2 == 1) toast(K, 'DONG', 'huge'); punkt(K, 'kell', 90, 'lõid kirikukella'); }); };
    if (n) { lamp(K, cx, z1 / 2, 5); const bz = min(z1 - 1.2, 4.2); for (const i of [-1, 1]) K.box(cx + i * .8 - .07, 0, bz - .07, cx + i * .8 + .07, K.h, bz + .07, K.mat(0x4a3420)); k(K, cx, 2.45, bz, 1.8, .16, .18, 0x4a3420); sil(K, cx, 1.55, bz, .28, .55, .75, 0x8a6a2a, 10); kera(K, cx, 2.3, bz, .2, 0x8a6a2a); nool(cx + 1.2, bz);
      const tu = rida(K, ['tuvi vaatas sind nagu võlgnikku', 'trepil oli 1903. aasta saiaots', 'näed küla. küla näeb sind']); teg(K, cx, max(1.6, bz - 1.4), 'Vaata aknast', () => toast(K, tu())); return; }
    const zA = z1 - 1.1; k(K, cx, 0, z1 - 1.2, min(W, 4.2), .12, 2.4, 0x8a2a30); K.pind(x0, -.1, x1, z1, 0);
    if (!o) { K.asi('altar', cx, z1 - .55, PI); pilt(K, 2, 1, cx, min(K.h - 1.2, 2.9), z1 - .07, min(1.4, (K.h - 1.6) / 2), min(2.8, K.h - 1.6), PI, 2); }
    else { // the icon wall
      const iz = z1 - 1.6; K.sein(x0, iz, x1, iz, { h: min(2.8, K.h - .3), m: K.mat(0x9a7a2a), uks: [[cl(cx - x0, .8, W - .8), 1.2, 2.3]] }); const m = min(10, floor(W / .95)); for (let i = 0; i < m; i++) { const x = x0 + (i + .5) * W / m; if (abs(x - cx) < .95) continue; pilt(K, i % 2, 2, x, 1.55, iz - .08, .65, .9, PI); if (K.h > 3.4) pilt(K, (i + 1) % 2, 2, x, 2.35, iz - .08, .5, .55, PI); } k(K, cx, 0, z1 - .6, 1.2, 1, .7, 0x8a2a3a, true); }
    for (const i of [-1, 1]) { const x = cx + i * min(1.4, W / 2 - .4), z = o ? z1 - 2.2 : zA; sil(K, x, 0, z, .04, .14, 1.2, 0xb08a3a); for (let j = -1; j <= 1; j++) kyynal(K, x + j * .09, 1.2 + (j ? 0 : .06), z); K.ring(x, z, .15); }
    lamp(K, cx, z1 - 2.4, 8, 10); lamp(K, cx, z1 * .4, 7, 12); if (W > 4) for (let z = 3.5, i = 0; z < z1 - 3 && i < 3; z += 3.4, i++) kroon(K, cx, z, max(2.5, K.h - 1.6));
    // pews in two blocks with an aisle
    const pw = cl((W - 1.3) / 2 - .75, 0, 3.4), rows = []; let esi = 0;
    if (!o && pw > 1) { const w = round(pw * 10) / 10, i0 = K.istmed.length; for (let z = s ? 4.9 : 2.5; z < z1 - 3.3 && rows.length < 18; z += 1.1) for (const i of [-1, 1]) rows.push([cx + i * (.65 + w / 2), z, 0]); if (rows.length) { K.kobar('kirikupink', rows, { w, col: puu }); K.istmed.length = i0; esi = rows[rows.length - 1][1]; K.iste(cx - .65 - w / 2, esi, 0, { h: .46 }); K.iste(cx + .65 + w / 2, rows[0][1], 0, { h: .46 }); } }
    else if (o) for (const i of [-1, 1]) { const x = cx + i * (W / 2 - .45); K.asi('pink', x, min(z1 - 2.6, 3), -i * H); }
    // the altar, the pulpit, the organ, the box by the door
    const P = rida(K, ['palusid, et Opel läbi ülevaatuse saaks', 'palusid Kerbile aru. seda ei anta', 'palusid õlut. vastus oli vaikus', 'palvetasid Kaki võlgade eest', 'palusid, et Torja ei laulaks']), pz = o ? z1 - 2.3 : z1 - 2.1;
    teg(K, cx, pz, 'Palveta', () => { fx(K, 'choir'); hoia(K, cx, pz, 0, 3.5, palve, 0, () => { toast(K, P()); punkt(K, 'palve', 70, 'palvetasid ausalt'); }); });
    if (!o && W > 4) { const kx = x0 + .65, kz = z1 - 2.5; sil(K, kx, 0, kz, .14, .18, .9, 0x5a3a22); sil(K, kx, .9, kz, .5, .5, .1, 0x6b4423); sil(K, kx, 1, kz, .52, .52, .6, 0x7a4e2a); k(K, kx + .5, 1.62, kz, .3, .05, .5, 0x3a2414); K.ring(kx, kz, .55);
      const J = rida(K, [['armsad inimesed', 'õlu on otsas'], ['kes teist on patuta', 'see valab esimesena'], ['ära himusta', 'ligimese Laudurit'], ['alguses oli sõna', 'siis tuli Boge ja rääkis vahele'], ['Jumal näeb kõike', 'ka seda, mis te saunas tegite']]); teg(K, kx + 1, kz, 'Pea jutlus', () => { const [p, q] = J(); mina(K, p, 2.2); hiljem(K, 2.3, () => mina(K, q, 2.4)); hiljem(K, 4.8, () => toast(K, K.pick(['kogudus köhis', 'keegi ütles aamen, et sa lõpetaks', 'üks mees ärkas üles']))); punkt(K, 'jutlus', 100, 'pidasid jutluse'); }); }
    if (!o) { const ox = x1 - .45, oz = z1 - 2.4; if (W > 7.5 && z1 > 9 && K.h > 3.8) K.asi('orel', x1 - .8, z1 - 3.2, -H, { h: min(4.4, K.h - .2) }); else { k(K, ox, 0, oz, .6, 1.1, 1.3, 0x5a3a22, true); k(K, ox - .36, .72, oz, .18, .05, 1.1, 0xf4f0e4); for (let i = 0; i < 9; i++) sil(K, ox + .1, 1.1, oz - .48 + i * .12, .035, .035, .35 + .4 * sin((i + 1) / 10 * PI), 0xc8ccd0, 6); }
      const O = rida(K, ['orel tegi UUUH, aknad värisesid', 'mängisid ühe sõrmega, ikka võimas', 'torust kukkus välja vana kinnas', 'köster nuttis. mitte heas mõttes']); teg(K, x1 - 1.9, W > 7.5 && z1 > 9 && K.h > 3.8 ? z1 - 3.2 : oz, 'Mängi orelit', () => { fx(K, 'choir'); toast(K, O()); punkt(K, 'orel', 110, 'mängisid orelit'); }, { r: 1.5 }); pilt(K, 0, 1, x1 - .08, 2.1, z1 - .9, .7, .7, -H); }
    const ax = x0 + .4, az = 1.7; k(K, ax, 0, az, .32, .95, .28, 0x5a3a22, true); k(K, ax, .95, az, .36, .04, .32, 0x3a2414); k(K, ax, .99, az, .16, .01, .03, 0x111111);
    teg(K, ax + .8, az, 'Pane euro kasti', () => { if (maksa(K, 1)) { punkt(K, 'annetus', 60, 'andsid kirikule euro'); toast(K, 'Jumal andis kviitungi'); } });
    if (W > 4.5) nool(x1 - .5, s ? 4.8 : 1.6);
    const pp = o ? ['batjuška', ['müts maha, saapad jätad jalga', 'küünal on euro, lootus tasuta', 'seisame kolm tundi, toole ei ole', 'habe on vabatahtlik, aga hea']] : ['pastor', ['käisid viimati jõulude ajal, mis aastal', 'torn lekib, usk ka natuke', 'su sõber Alx tahtis siin ööbida. lubasin', 'ma jutlustan 40 minutit, üks norskab alati', 'kirikukohv on pärast, küpsised enne otsas']];
    K.inimene({ x: cx + min(1.3, W / 2 - .7), z: z1 - (o ? 2.6 : 2.2), a: PI, nimi: pp[0], jutt: pp[1] });
    if (W > 4) K.inimene({ x: esi ? cx + .65 + .5 : cx - 1, z: esi ? esi : z1 * .5, a: 0, pose: esi ? 'istub' : 'seisab', nimi: 'proua Helmi', jutt: ['istu mujale, see on mu koht', 'noormees, sa lõhnad nagu saunalava', 'laul 214, ma tean peast, sina ei tea', 'ma kudusin teile kõigile mütsid. Greg kaotas'] });
  }
  for (const [s, korrus] of [['mois', mois], ['moisa_abi', abi], ['kultuurimaja', kultuur], ['maakirik', kirik]]) Sisu({ k: KINDS, s: [s], korrus });
}
