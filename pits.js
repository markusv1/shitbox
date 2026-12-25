// The trip for the shot glasses, only when Boge or Torja is played: the road to Rapla, the shop and the drive home. The scenery is in rapla.js.
// While `on` is true game.js runs only this part, the party stands still. S.pits = { k, n, z, left, car }, k: 1 on the way there, 2 in the shop (n = step), 3 on the way home, 4 the cups are with you, 5 on the table
const Pits = {
  make(G) {
    const T = THREE, W = World, R = Rapla, { P, car, cv, cam, V, clamp, rnd, pick, say, add, did, toast, puff, op, boge, habe } = G, $ = i => document.getElementById(i), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), fx = n => Sound.fx(n);
    const SIGN = V(24, 0, 23.2), LANE = 1.5, NEED = 6, mine = () => G.who == 'boge' || G.who == 'habe', pal = () => G.who == 'boge' ? habe : boge, st = () => G.S.pits, need = () => mine() && !G.S.done.pkoju && !G.S.opel, white = [...G.cups.children];
    let on = false, b = null, sgn = null, reg = false, fade = 0, ev, hy = 0, hv = 0, cool = 0, chat = 0, sT = 0, li = 0, lz = 0, shake = 0, gr = null, tr = null, lb = null, roof = null, pizza = null, lace = null;
    const OUT = { habe: ['kas poes valku on', 'ma istun tagurpidi', 'jalad surid ära', 'nõjatu kurvi sisse', 'benchi pinki nad ei müü'], boge: ['ma istun tagurpidi', 'valuvaigistit tahad v', 'eelmine kord sõitsime otse põldu', 'mul on patsient ootel', 'kas see lehm vaatas meid'] };
    const BACK = ['aeglaselt raisk', 'ma hoian neid', 'topsid vaatavad mind', 'üks liigutas jalga', 'AUK', 'ära hinga'], KLIRR = ['see oli minu tops', 'kana jäi jalutuks', 'NO KLE', 'AUGU LEIDSID ÜLES V', 'põhi jäi alles', 'üks jooksis minema'];
    // who, what and when in the shop. S seller, V the old lady, C the friend; then the button
    const SHOP = [
      [[[.3, 'S', 'siin on pood, mitte garaaž'], [2.6, 'C', 'pidurid jäid koju'], [4.6, 'V', 'mina olen enne']], 'Oota järjekorras'],
      [[[.3, 'V', 'üks komm palun'], [2.3, 'S', 'seitse senti'], [4, 'V', 'üks... kaks... kolm...'], [6.6, 'V', 'viis... mitu mul oli']], 'Aita mummol lugeda'],
      [[[.2, 'P', 'neli, mummo, neli'], [2.4, 'V', 'nüüd läks sassi'], [4.2, 'V', 'üks... kaks...'], [6, 'C', 'mul kasvab siin habe']], 'Maksa mummo komm kinni'],
      [[[.2, 'V', 'oi kui kena poiss'], [2.4, 'S', 'järgmine']], 'Küsi pitse'],
      [[[.2, 'P', 'kuus pitsi palun'], [2, 'S', 'palun, pitsa'], [4.2, 'C', 'ananassiga v']], 'Karju PITSID'],
      [[[.1, 'P', 'PITSID, MITTE PITSA'], [2.2, 'S', 'aa, pitsid'], [3.8, 'S', 'mu vanaema heegeldas'], [6, 'C', 'väga ilus töö']], 'Näita käega kuidas juuakse'],
      [[[.1, 'P', 'nii, klõmm, uhhhh'], [2.4, 'S', 'aa JOOMApitsid'], [4.2, 'S', 'otsas, mingi Geg ostis kõik ära']], 'Küsi mis poes viina peab'],
      [[[.2, 'P', 'mis teil siis viina peab'], [2.4, 'S', 'ämber'], [3.8, 'S', 'ja munatopsid, neil on jalad all'], [6.2, 'C', 'täpselt need']], 'Osta kuus munatopsi'],
      [[[.2, 'S', 'kaart ei tööta'], [1.9, 'S', 'sularaha ka ei võta'], [3.8, 'P', 'aga millega siis'], [5.6, 'S', 'üllata mind']], ''],
      [[], 'Lao topsid auto katusele']
    ];
    const jar = () => { const o = new T.Group(); W.mesh(W.cyl(.036, .032, .085, 9), W.M.white, 0, .043, 0, o); W.mesh(W.cyl(.0375, .036, .03, 9), W.M.yellow, 0, .04, 0, o); W.mesh(W.cyl(.026, .026, .004, 9), W.mat(0xb9c4c9), 0, .086, 0, o); return W.bake(o); };
    let table = null; function setCups() { // what stands on the table: the plastic ones, or what is left of the trip
      G.cups.clear(); if (!(mine() && G.S.done.pkoju)) return void G.cups.add(...white); const n = st()?.left ?? 5; table ||= { cup: Array.from({ length: NEED }, R.cup), jar: Array.from({ length: 5 }, jar) };
      (n ? table.cup.slice(0, n) : table.jar).forEach((o, i) => { o.position.set(2.2 + i * .46, .84, 6.5 + i % 2 * .35); o.rotation.y = Math.PI; o.scale.setScalar(n ? 1.25 : 1.1); G.cups.add(o); });
    }
    const who = k => k == 'P' ? P : k == 'C' ? pal() : k == 'S' ? b.seller : gr, bang = (p, n = 14) => puff(p.clone(), n, 0xb39468, { sp: 2.2, up: 3, s: .09 });
    function rows() { roof.children.forEach((c, i) => c.visible = i < st().left); }
    function enter(k, z) { // k 1 or 3 starts a drive, 2 the shop
      const s = st(); s.k = k; ev = {}; hy = hv = cool = 0; chat = 3.5; fade = 1; car.v.set(0, 0, 0); car.s = 0; car.tilt = 0; P.car = true; P.v.set(0, 0, 0); for (const o of [gr.o, tr.o, lb.o, pizza, lace]) o.visible = false; gr.v = tr.v = 0; lb.st = ''; b.lone.visible = false; if (roof.parent !== car.g) car.g.add(roof); roof.visible = k == 3; rows();
      if (k == 2) { car.p.set(R.X + 1.2, R.Y + .05, b.zc - 3.9); car.face = 0; P.face = 0; step(s.n || 0); } else { car.p.set(R.X + (k == 1 ? -LANE : LANE), R.Y + .05, z); car.face = k == 1 ? 0 : Math.PI; s.z = z; } cv.yaw = car.face; pose(0); G.drawTodo();
    }
    function begin(cont) {
      b = R.build(); if (!gr) {
        gr = { o: b.bike, p: V() }; tr = { o: b.trac, p: V() }; lb = { o: b.lamb.g, p: V(), st: '' }; roof = new T.Group(); for (let i = 0; i < NEED; i++) { const c = R.cup(); c.scale.setScalar(1.9); c.position.set((i % 3 - 1) * .3, 1.61, -.32 + (i / 3 | 0) * .36); c.rotation.y = Math.PI; roof.add(c); }
        const at = o => { o.position.set(-.1, 1.09, b.zc - .1); o.visible = false; b.g.add(o); return o; }; pizza = new T.Group(); W.mesh(W.cyl(.34, .34, .04, 14), W.mat(0xd9a045), 0, 0, 0, pizza); W.mesh(W.cyl(.29, .29, .03, 14), W.mat(0xe8c648), 0, .015, 0, pizza); for (let i = 0; i < 7; i++) W.mesh(W.cyl(.045, .045, .02, 8), W.M.red, Math.sin(i * 2.3) * (i % 3 + .4) * .09, .04, Math.cos(i * 2.3) * (i % 3 + .4) * .09, pizza); at(W.bake(pizza));
        lace = new T.Group(); for (const r of [.08, .17, .26]) W.mesh(new T.TorusGeometry(r, .014, 4, 18).rotateX(Math.PI / 2), W.M.white, 0, 0, 0, lace); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; W.mesh(new T.TorusGeometry(.055, .012, 4, 9).rotateX(Math.PI / 2), W.M.white, Math.sin(a) * .31, 0, Math.cos(a) * .31, lace); W.mesh(new T.BoxGeometry(.012, .012, .26), W.M.white, Math.sin(a) * .13, 0, Math.cos(a) * .13, lace).rotation.y = a; } at(W.bake(lace));
      }
      if (!cont) G.S.pits = { k: 1, n: 0, left: NEED, z: R.Z0 + 12, kain: G.S.kain, car: [car.p.x, car.p.y, car.p.z] }; G.drop(); G.take(pal()); G.S.kain = false; G.thief.askT = 0; on = true; b.g.visible = true; car.g.visible = true; car.g.scale.setScalar(1); const s = st();
      if (s.k == 2) enter(2); else enter(s.k, clamp(s.z, R.Z0 + 12, R.Z1 - 14)); if (s.k == 1) toast(cont ? 'Rapla on otse ees' : 'RAPLA, SEE ON OTSE', 'huge'); if (!cont) { add(100, 'sõidad poodi, kaine juht puudub'); say(pal(), G.who == 'boge' ? 'ma istun kasti, seal on proteiinile ruumi' : 'eelmine kord me nägime põdra eksami ära', 3.5); }
    }
    function off() { // everything back where it was; the scenery stays built but hidden, so it is made only once
      if (!on) return; on = false; b.g.visible = false; roof.removeFromParent(); const g = pal(), s = st(); G.take(g); g.p.copy(g.home); g.face = g.f; g.m.g.position.copy(g.p); g.m.g.rotation.set(0, g.f, 0); if (s?.car) car.p.set(...s.car); if (s) G.S.kain = s.kain; car.face = -Math.PI / 2; car.s = car.sink = car.gone = car.tilt = car.lift = car.air = 0; car.v.set(0, 0, 0); car.ground = car.wasG = true; car.g.position.copy(car.p); car.g.rotation.set(0, car.face, 0); if (P.car) { P.p.copy(car.p); P.face = car.face; } cv.yaw = P.face; cv.pitch = .16; $('hiisM').hidden = true;
    }
    function home() { const s = st(); s.k = 4; off(); fade = 1; add(400, s.left ? `tõid Raplast ${s.left} munatopsi` : 'tõid Raplast topside jalad'); toast(s.left ? 'Vii topsid lauale' : 'Vii proovitopsid lauale', 'huge'); say(P, s.left ? 'elusalt kohal' : 'peaasi et viin sees püsib', 3); G.drawTodo(); }
    function smash(txt) { // one cup less
      const s = st(); if (s.k != 3 || !s.left) return; const o = roof.children[s.left - 1], p = o.getWorldPosition(V()); s.left--; rows(); fx('smash'); puff(p, 12, 0xffffff, { sp: 1.6, up: 3, s: .05 }); puff(p, 4, 0xf08a1c, { sp: 1.6, up: 3.4, s: .05 }); toast(s.left ? `KLIRR, alles ${s.left}` : 'KÕIK KATKI', 'huge'); G.drawTodo();
      if (s.left) say(pal(), txt || pick(KLIRR), 2.4); else { const d = G.who == 'boge' ? P : boge; say(d, 'rahu, mul on proovitopsid', 3.5); ev.jar = 1.8; }
    }
    function bump(h = 3.4, k = .72) { if (cool > 0) return; cool = 1; hv = h; hy = Math.max(hy, .01); car.s *= k; shake = .3; fx('hit'); bang(car.p, 8); if (st().k == 3) smash(); else say(pick([P, pal()]), pick(['AUK', 'AI PERSE', 'oi krt', 'see auk oli sügav', 'kaelalüli läks']), 1.8); }
    let pz = 0; const past = (z, d) => !ev[z] && (pz - z) * d >= 0 && (lz - z) * d < 0 && (ev[z] = 1);
    function drive(dt, t) {
      const s = st(), d = s.k == 1 ? 1 : -1, [x, y] = G.stick(), c = car; cool -= dt; shake = Math.max(0, shake - dt); lz = c.p.z;
      const x0 = c.p.x - R.X, wide = Math.abs(x0) > 3.4, top = wide ? 6.5 : 13; c.s += y * (y * c.s < 0 ? 22 : 9) * dt; c.s *= 1 - dt * (y ? .55 : 1.4); if (c.s > top) c.s += (top - c.s) * Math.min(1, dt * 3); c.s = Math.max(c.s, -4.5);
      const dir = d > 0 ? 0 : Math.PI; let q = wrap(c.face - x * dt * clamp(c.s / 3, -1, 1) * (2 - Math.abs(c.s) * .06) - dir); if (Math.abs(x) < .1) q *= 1 - Math.min(1, dt * 1.6); c.face = dir + clamp(q, -1, 1); // it cannot turn round, straightens itself when the stick is let go
      let nx = x0 + Math.sin(c.face) * c.s * dt, nz = c.p.z + Math.cos(c.face) * c.s * dt; if (Math.abs(nx) > 5.8) { nx = Math.sign(nx) * 5.8; c.s *= 1 - dt * 2; } if (!wide && Math.abs(nx) > 3.4 && c.s > 6) bump(2.4, .6); nz = d > 0 ? Math.max(R.Z0 + 6, nz) : Math.min(R.Z1 - 8, nz);
      pz = nz; for (const [hz, hx] of b.holes) if (Math.abs(nz - hz) < .95 && Math.abs(nx - hx) < 1.3 && c.s > 4.5) bump();
      // the old lady on her bicycle is faster than everybody
      if (past(d > 0 ? -148 : 52, d)) { gr.o.visible = true; gr.v = 17; gr.p.set(c.p.x, R.Y, nz - 13 * d); gr.x = nx > 0 ? -2.5 : 2.5; gr.p.x = R.X + gr.x; ev.g = 1; fx('ring'); }
      if (gr.v) { gr.p.z += gr.v * d * dt; const f = (gr.p.z - nz) * d; if (ev.g == 1 && f > -5) { ev.g = 2; fx('ring'); say(gr, d > 0 ? 'EEST ÄRA NOORED' : 'TERVISEKS', 2.6); } if (ev.g == 2 && f > 8) { ev.g = 3; if (d > 0) { say(pal(), 'mummo tegi meile ära', 2.8); add(-10, 'mummo sõitis mööda'); } else { say(pal(), 'terviseks mummo', 2.4); smash('käsi läks ise üles'); } } if (Math.abs(f) > 70) { gr.v = 0; gr.o.visible = false; } }
      // a tractor in the other lane, slower than walking
      if (past(d > 0 ? -98 : 10, d)) { tr.o.visible = true; tr.v = 3; tr.p.set(R.X - 1.4, R.Y, d > 0 ? -66 : -62); }
      if (tr.v) { const tx = tr.p.x - R.X, near = d < 0 && nz > tr.p.z && nz - tr.p.z < 5 && Math.abs(nx - tx) < 2; if (!near) { tr.p.z += tr.v * dt; tr.m = (tr.m || 0) + dt; } const dx = nx - tx, dz = nz - tr.p.z, ax = 1.75 - Math.abs(dx), az = dz > -1.4 ? 2.75 - dz : dz + 5.6;
        if (Math.abs(dz) < 14 && !ev.t) { ev.t = 1; say(pal(), d > 0 ? 'mine mööda, ta sõidab eilsest saadik' : 'hoia paremale', 2.8); } if (ax > 0 && az > 0) { if (ax < az && Math.abs(c.s) > 1) { nx += Math.sign(dx || 1) * ax; c.s *= 1 - dt; } else { nz += dz > -1.4 ? az : -az; if (c.s > 1.5) { if (d < 0) smash(); fx('boing'); say(tr, pick(['TASA RAISK', 'see on mu elu', 'kuhu kiire']), 2.4); } c.s = -4; } } if ((nz - tr.p.z) * d > 60) { tr.v = 0; tr.o.visible = false; } }
      // the lamb: races on the way there, stands in the way on the way back
      if (past(d > 0 ? 38 : 150, d)) { lb.st = 'ootab'; lb.t = 0; lb.p.set(R.X + (d > 0 ? 1 : .6), R.Y + .06, d > 0 ? 64 : 104); lb.f = d > 0 ? 0 : 1.6; lb.o.visible = true; }
      if (lb.st) { const f = (lb.p.z - nz) * d; lb.t += dt; if (lb.st == 'ootab' && f < 12) { lb.st = d > 0 ? 'jookseb' : 'hyppab'; lb.t = 0; lb.sx = nx > .6 ? -1 : 1; fx('baa'); say(lb, d > 0 ? 'KES ENNE' : 'mu nimi on Toomas', 2.4, 1.3); if (d > 0) say(pal(), 'lammas teeb võidu', 2.4); }
        if (lb.st == 'jookseb') { lb.p.z += Math.max(7, c.s + 1) * dt; if (lb.t > 4) { lb.st = 'hyppab'; lb.t = 0; lb.sx = nx > lb.p.x - R.X ? -1 : 1; say(lb, 'VÕITSIN', 2, 1.3); } } if (lb.st == 'hyppab') { const k = Math.min(1, lb.t / .8); lb.p.x += lb.sx * 7 * dt * (k < 1); lb.p.y = R.Y + .06 + 6 * k * (1 - k); if (lb.t > 6) { lb.st = ''; lb.o.visible = false; } lb.f = lb.sx * 1.5; } }
      hv -= 16 * dt; hy += hv * dt; if (hy <= 0) { hy = 0; hv = 0; } if (Math.abs(nx) > 3.4) { hy = Math.max(hy, Math.abs(Math.sin(t * 17)) * .05 * Math.min(1, Math.abs(c.s) / 3)); if (Math.random() < dt * 10) puff(c.p, 1, 0x7a9a4a, { sp: 1, up: 1.4, s: .07 }); }
      c.p.set(R.X + nx, R.Y + .05 + hy, nz); c.tilt += (clamp(-hv * .07, -.35, .35) - c.tilt) * Math.min(1, dt * 10); s.z = nz;
      if ((chat -= dt) < 0) { chat = rnd(6, 9); if (!G.says.length) say(pal(), pick(d > 0 ? OUT[pal().npc] : s.left ? BACK : ['jalgu on veel kakskümmend', 'sõida julgelt, enam pole midagi']), 2.8); } if (ev.jar > 0 && (ev.jar -= dt) <= 0) toast('Boge taskust tulid proovitopsid', 'huge');
      if (d > 0 && past(150, 1)) { toast('PIDURDA', 'huge'); say(P, 'kus pidur on', 2.4); } if (d > 0 && nz > R.Z1 - 17) { s.k = 2; s.n = 0; ev.roll = 1; } if (d < 0 && past(-120, -1)) { toast('Juba paistab', 'huge'); say(pal(), s.left > 4 ? 'imelik, topsid on terved' : 'kohe kodus', 2.4); } if (d < 0 && nz < R.Z0 + 14) { if (s.left > 1) { smash('viimasel meetril raisk'); } home(); }
    }
    function roll(dt) { // no brakes: straight into the shop
      const c = car, x = c.p.x - R.X; c.s = Math.max(c.s, 7); c.face = clamp((1.2 - x) * .25, -.6, .6); c.p.x += (R.X + 1.2 - c.p.x) * Math.min(1, dt * 3); c.p.z += c.s * dt; c.p.y = R.Y + .05; c.tilt *= 1 - Math.min(1, dt * 5); if (c.p.z > b.zc - 3.9) { fx('smash'); bang(V(R.X, R.Y + .8, b.zc - 1.6), 30); for (let i = 0; i < 24; i++) puff(V(R.X + rnd(-4, 4), R.Y + rnd(1, 3), b.zc + 3.6), 1, pick([0xd6342c, 0xf3c22b, 0x1f6fc4]), { sp: 1.4, up: 2, s: .09 }); toast('RAPLA POOD', 'huge'); add(200, 'parkisid poodi sisse'); enter(2); fade = 0; shake = .5; }
    }
    function step(n) { const s = st(); s.n = n; sT = 0; li = 0; if (n <= 3) { gr.o.visible = true; gr.v = 0; gr.p.set(R.X + 1.9, R.Y, b.zc - 1.3); } else gr.o.visible = false; pizza.visible = n == 4; lace.visible = n == 5 || n == 6; pizza.scale.setScalar(.01); b.lone.visible = n >= 7; if (n == 9) say(b.seller, G.who == 'boge' ? 'kakskümmend... aitab, topsid on sinu' : 'oo, valuvaigisti, topsid on sinu', 3.4); if (n == 3) add(20, 'ostsid mummole kommi'); }
    function shop(dt, t) { const s = st(), l = SHOP[s.n][0]; sT += dt; while (li < l.length && sT >= l[li][0]) { const [, w, x] = l[li++]; say(who(w), x, 2.2); if (x == 'palun, pitsa') { toast('PITSA', 'huge'); } } if (s.n == 3 && sT > 1.6) { gr.p.z -= 7 * dt; gr.v = 1; if (!ev.bell) { ev.bell = 1; fx('ring'); } } if (s.n == 6 && li == 3) lace.visible = false; const k = clamp((sT - 1.9) * 4, .01, 1); pizza.scale.setScalar(s.n == 4 ? k : 1); lace.scale.setScalar(s.n == 5 ? k * 1.25 : 1.25); }
    const wait = () => { const [l] = SHOP[st().n]; return st().n == 9 ? sT > (G.who == 'boge' ? 4 : 3.4) : sT > (l.length ? l[l.length - 1][0] : 0) + 1; };
    function opts() {
      const s = st(); if (s?.k != 2 || ev.roll || !wait()) return []; const n = s.n, next = f => () => { f?.(); fx('pick'); step(n + 1); };
      if (n == 8) return [G.who == 'boge' ? op('maksa', 'Lase Torjal kükke teha', next(() => add(150, 'maksid kükkides'))) : op('maksa', 'Lase Bogel retsept kirjutada', next(() => add(150, 'maksid retseptiga')))];
      if (n == 9) return [op('laota', SHOP[9][1], () => { fx('clank'); did('prapla'); enter(3, R.Z1 - 14); toast('KOJU, ära auku sõida', 'huge'); say(pal(), 'ma hoian topse', 3); })];
      return [op('pood', SHOP[n][1], next(n == 5 ? () => P.cheer = 1.6 : null))];
    }
    function pose(t) { // bodies, car and the rest of the scenery
      const s = st(), g = pal(), m = g.m, inS = s.k == 2 && !ev.roll; car.g.position.copy(car.p); car.g.rotation.set(car.tilt, car.face, 0, 'YXZ'); car.wheels.forEach(w => w.rotation.x += car.s * .066); car.sw.rotation.z = -G.stick()[0]; P.p.copy(car.p); P.face = car.face; m.g.visible = G.me.g.visible = true;
      if (inS) { const M = b.seller.m; P.p.set(R.X - 1.05, R.Y + .11, b.zc - 1.35); P.face = .1; g.p.set(R.X + .35, R.Y + .11, b.zc - 1.55); g.v.set(0, 0, 0); g.face = s.n < 3 ? .7 : .05; G.pose(m, t, 0); m.g.rotation.order = 'YXZ'; m.body.rotation.z = 0; m.g.rotation.set(0, g.face, 0);
        if (s.n == 9 && G.who == 'boge') { const k = sT < 4 ? .5 - .5 * Math.cos(sT * 6) : 0; for (const l of [m.legL, m.legR]) { l.rotation.x = -1.3 * k; l.userData.k.rotation.x = 1.9 * k; } m.body.position.y = -.42 * k; m.armL.rotation.x = m.armR.rotation.x = -1.4 * k; } else if (s.n == 9) { m.armR.rotation.x = -1.2 + Math.sin(t * 22) * .08; m.armR.userData.k.rotation.x = -.5; m.head.rotation.x = .3; } m.g.position.copy(g.p);
        M.armR.rotation.x = li && sT % 3 < 1 ? -.9 : -.15; M.head.rotation.y = Math.sin(t * .8) * .2; M.torso.rotation.z = Math.sin(t * 1.3) * .03; } else { G.rideAt(g, 0, .5, -1.15, Math.PI); if (s.k == 3) for (const a of [m.armL, m.armR]) { a.rotation.set(-2.6 - (ev.g == 2 && a === m.armR ? .5 : 0), 0, 0); a.userData.k.rotation.x = -.3; } }
      if (g === habe) G.beard(m, t); const r = inS ? 0 : s.k == 1 ? 0 : Math.PI; gr.o.position.set(gr.p.x - R.X, 0, gr.p.z); gr.o.rotation.y = inS ? s.n == 3 && sT > 1.6 ? Math.PI : -.25 : r; if (gr.v) { b.wh.forEach(w => w.rotation.x = t * 22); b.legs.forEach((l, i) => l.rotation.x = -.8 + Math.sin(t * 16 + i * Math.PI) * .45); }
      tr.o.position.set(tr.p.x - R.X, Math.abs(Math.sin(t * 9)) * .04, tr.p.z); b.tw.forEach(w => w.rotation.x = (tr.m || 0) * 3 / w.r); lb.o.position.set(lb.p.x - R.X, lb.p.y - R.Y, lb.p.z); lb.o.rotation.y = lb.f || 0; b.lamb.legs.forEach((l, i) => l.rotation.x = lb.st && lb.st != 'ootab' ? Math.sin(t * 18 + (i == 1 || i == 2 ? Math.PI : 0)) * .7 : 0);
    }
    function camera(dt, t) {
      const inS = st().k == 2 && !ev.roll, up = cam.aspect < 1, j = shake > 0 ? Math.sin(t * 60) * shake * .12 : 0; if (inS) { cam.position.set(R.X - (up ? 1.9 : 3.3), R.Y + (up ? 3.1 : 2.55) + j, b.zc - (up ? 6.6 : 4.9)); cam.lookAt(R.X + (up ? .3 : .15), R.Y + (up ? 1.35 : 1.3), b.zc); } else { cv.yaw = wrap(cv.yaw + wrap(car.face - cv.yaw) * Math.min(1, dt * 4)); const d = up ? 6.8 : 6, sx = Math.sin(cv.yaw), sz = Math.cos(cv.yaw); cam.position.set(car.p.x - sx * d, R.Y + 3.1 + j, car.p.z - sz * d); cam.lookAt(car.p.x + sx * 2.5, R.Y + 1.25, car.p.z + sz * 2.5); }
      const f = up ? 78 : 66; if (cam.fov != f) { cam.fov = f; cam.updateProjectionMatrix(); }
    }
    const fader = dt => { if (fade > 0) { fade = Math.max(0, fade - dt * 1.4); $('fade').style.opacity = fade; } };
    return {
      get on() { return on; }, need, opts, off, SIGN, begin, get ev() { return ev; },
      frame(dt, t) { fader(dt); const s = st(), k = s.k; if (k == 2) ev.roll ? roll(dt) : shop(dt, t); else drive(dt, t); if (!on) return; G.anim(dt, t, !(st().k == 2 && !ev.roll), () => pose(t)); if (st().k == 1 || st().k == 3) G.mark(V(R.X, R.Y, st().k == 1 ? R.Z1 : R.Z0 + 14), 4.5, st().k == 1 ? 'RAPLA POOD' : 'KODU'); else $('hiisM').hidden = true; }, camera,
      carOpts() { if (!need() || on || (st()?.k || 0) >= 4 || Math.hypot(car.p.x - SIGN.x, car.p.z - SIGN.z) > 9 || car.sink > 0 || G.S.opelT > 0) return []; return [op('rapla', 'Sõida Raplasse', () => { if (pal().burn) return say(P, `${G.who == 'boge' ? 'Torja' : 'Boge'} põleb veel, oota`, 3); begin(); })]; },
      tick(dt, t) { // at the party
        fader(dt); const S = G.S, go = need() && (S.pits?.k || 0) < 4; if (go && !sgn) sgn = R.yard(SIGN.x, SIGN.z); if (sgn) sgn.visible = go;
        if (!reg) { reg = true; G.thing(SIGN, 3, () => sgn?.visible && !P.car ? [op('silt', 'Loe silti', () => { say(P, 'jala ma sinna ei lähe', 3); toast('Tule siia autoga', 'huge'); })] : []);
          G.thing(G.TB, 2.6, () => !need() ? [] : S0().k == 4 ? [op('topsid', S0().left ? 'Pane munatopsid lauale' : 'Pane proovitopsid lauale', () => { const n = S0().left; S0().k = 5; fx('clank'); did('pkoju'); setCups(); add(250, n ? `laual on ${n} ${n > 1 ? 'topsi' : 'tops'}, juuakse kordamööda` : 'laual on proovitopsid, need on pestud'); say(P, n ? 'jalad jäävad lauale' : 'sildid ärge vaadake', 3); if (ready()) toast('Kutsu poisid jooma', 'huge'); })] : ready() ? [op('nopits', 'Otsi pitse', nag)] : []); }
        if (go && ready() && S.mode == 'play' && !S.pitsN) { S.pitsN = 1; nag(); }
      },
      reset() { off(); if (st() && st().k < 5) G.S.pits = null; if (sgn) sgn.visible = false; setCups(); },
      cont() { const s = st(); setCups(); if (!need()) return; G.crew.forEach(g => { if (g.pt == 'seat') g.pt = ''; }); if (s && s.k > 0 && s.k < 4) { P.p.set(...s.car); begin(true); } },
      live: k => k == 'prapla' ? on ? '' : ' (silt on tee ääres järve taga)' : st() && st().k > 2 ? st().left ? ` (terveid ${st().left}/${NEED})` : ' (Boge proovitopsid)' : ''
    };
    function S0() { return st() || { k: 0 }; } function ready() { return G.S.laud.viru && G.S.laud.znero; } function nag() { say(P, 'tra pitsid jäid ostmata', 3); toast('PITSID ON RAPLAS', 'huge'); toast('Istu autosse ja sõida sildi juurde, see on tee ääres'); }
  }
};
