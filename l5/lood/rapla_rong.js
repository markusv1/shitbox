// "Magaja rongis": a friend rides off asleep with the money and the keys. Ask on the platform, drive after the train to Hagudi (or skip), sneak along the carriage past a conductor without a ticket, shake him awake without waking the others, jump out while the door is open and take him to the Opel over the crossing.
// S.lugu.o: kes the sleeper, f phase of the step, x where in the carriage (metres along it), n fails of the step. The carriage is a prop of this story on the real rail; a shake and the leaving train are not saved and begin again.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, P, V, clamp, pick } = G, PI = Math.PI, o = () => (G.S.lugu.o ||= {});
  // the stop: a along the rail (towards Rapla), b across it (+ the forest side, - the parking)
  const OX = 4681, OZ = 40330, UX = .847, UZ = .532, TH = Math.atan2(-UZ, UX), SUUND = Math.atan2(UX, UZ);
  const xz = (a, b = 0) => [OX + a * UX - b * UZ, OZ + a * UZ + b * UX], ab = p => { const x = p.x - OX, z = p.z - OZ; return [x * UX + z * UZ, -x * UZ + z * UX]; };
  const w = (a, b, h = 0) => { const [x, z] = xz(a, b); return [x, G.W.ground(x, z) + h, z]; };
  const YLE = 30, UKS = 8, LOPUS = -9; // the crossing on the path, the doors of the carriage, the seat of the sleeper
  const SEPAD = ['habe', 'boge', 'vargas', 'euro', 'kerb'];
  const kad = () => { const s = o(); if (!s.kes || s.kes == G.who) s.kes = pick(SEPAD.filter(k => k != G.who)); return s.kes; }, nimi = () => G.ALL[kad()].name, muu = i => SEPAD.filter(k => k != kad() && k != G.who)[i];
  const TEL = { id: 'tel', p: P.p, sy: .35 };
  const jutt = (l, fn) => M.jutt(l.map(q => Array.isArray(q) && q[0] === TEL ? [TEL, 'telefon: ' + q[1]] : q), fn);
  const op = (id, l, fn, sc = 0, q) => ({ ...G.op('rr:' + id, l, fn), ...(sc ? { sc: 1 } : {}), ...q });
  const PEA = { pea: 1, jrk: -2 };
  // the saatja on the Rapla platform, in the metres of the station
  const jaam = (x, z, h = 0) => { const a = 2.128, X = 5854.2 + x * Math.cos(a) + z * Math.sin(a), Z = 48318.95 - x * Math.sin(a) + z * Math.cos(a); return [X, G.W.ground(X, Z) + h, Z]; };

  // ---------- the carriage: merged boxes, one mesh a colour. x along it, the floor at .9, +z the forest side
  let rong = null, lk = null;
  const mat = (c, x = {}) => new T.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .22, ...x });
  function kastid(l, parent) {
    const S = {}; for (const [c, x, y, z, wd, h, d] of l) (S[c] ||= []).push(new T.BoxGeometry(wd, h, d).translate(x, y, z).toNonIndexed());
    for (const c in S) { const g = new T.BufferGeometry(); for (const n of ['position', 'normal']) { const a = []; for (const q of S[c]) a.push(...q.attributes[n].array); g.setAttribute(n, new T.Float32BufferAttribute(a, 3)); } S[c].forEach(q => q.dispose()); parent.add(new T.Mesh(g, mat(+c))); }
  }
  const HALL = 0x4a4e56, VALGE = 0xeceae4, ORANZ = 0xee6b16, TUME = 0x26282b, KLAAS = 0x2c3a48, ROOL = [-7, -5, -3, -1, 1, 3, 5], ISTUJAD = { '-5': 1, '-1': -1, 1: 1, 5: -1 };
  function ehita() {
    const g = new T.Group(), sees = [], kate = new T.Group(), k = [], uks = [];
    sees.push([TUME, 0, .5, 0, 22.4, .5, 2.7], [HALL, 0, .83, 0, 22, .14, 2.9], [0x6a6e76, 0, .905, 0, 21.6, .012, .9]);
    for (const s of [-1, 1]) { for (const [a, b] of [[-11, UKS - .7], [UKS + .7, 11]]) sees.push([VALGE, (a + b) / 2, 1.3, s * 1.45, b - a, .8, .1], [ORANZ, (a + b) / 2, 1.73, s * 1.45, b - a, .08, .14]); for (const d of [-.72, .72]) sees.push([ORANZ, UKS + d, 1.95, s * 1.45, .12, 2.1, .14]); }
    for (const x of ROOL) for (const s of [-1, 1]) sees.push([ORANZ, x, 1.3, s * .9, .5, .12, .8], [ORANZ, x - .28, 1.7, s * .9, .12, .8, .8], [TUME, x, 1.07, s * .9, .1, .34, .1]);
    for (const s of [-1, 1]) sees.push([ORANZ, LOPUS - .4, 1.3, s * .9, .5, .12, .8], [ORANZ, LOPUS - .68, 1.7, s * .9, .12, .8, .8]);
    for (const x of [-11, 11]) sees.push([VALGE, x, 1.9, 0, .14, 2, 2.9], [TUME, x * .99, 1.75, 0, .06, 1.7, .9], [KLAAS, x * .985, 2.15, 0, .06, .6, .6]);
    for (const s of [-1, 1]) { for (let x = -10; x <= 10; x += 2) if (Math.abs(x - UKS) > 1) sees.push([VALGE, x, 2.22, s * 1.4, .16, .92, .08]); for (const [a, b] of [[-11, UKS - .7], [UKS + .7, 11]]) sees.push([VALGE, (a + b) / 2, 2.76, s * 1.4, b - a, .18, .1], [TUME, (a + b) / 2, 1.77, s * 1.39, b - a, .05, .14], [HALL, (a + b) / 2, 2.6, s * 1.24, b - a, .04, .26]); for (const d of [-.78, .78]) sees.push([0xe6c22e, UKS + d, 1.95, s * 1.3, .06, 2.1, .06]); }
    for (const x of [-8, 8]) for (const d of [-.9, .9]) for (const s of [-1, 1]) sees.push([0x3b3d40, x + d, .42, s * .78, .84, .84, .14]);
    kastid(sees, g);
    // what is seen from outside: windows, roof, noses. Off while he is in it
    for (const s of [-1, 1]) { for (const [a, b] of [[-11, UKS - .7], [UKS + .7, 11]]) k.push([KLAAS, (a + b) / 2, 2.22, s * 1.45, b - a, .9, .06], [VALGE, (a + b) / 2, 2.85, s * 1.45, b - a, .4, .1]); for (let x = -10; x < 7; x += 2) k.push([VALGE, x, 2.22, s * 1.49, .22, .9, .04]); }
    k.push([HALL, 0, 3.15, 0, 22.2, .24, 2.8]);
    kastid(k, kate); g.add(kate);
    const nina = new T.ExtrudeGeometry(new T.Shape([[0, .6], [1.5, .6], [1.65, 1.5], [1.15, 2.25], [.45, 3.1], [0, 3.27]].map(q => new T.Vector2(...q))), { depth: 2.8, bevelEnabled: false }).translate(0, 0, -1.4);
    for (const s of [-1, 1]) { const n = new T.Group(); n.add(new T.Mesh(nina, mat(ORANZ))); const a = new T.Mesh(new T.BoxGeometry(.05, .95, 2.3), mat(KLAAS)); a.position.set(.84, 2.71, 0); a.rotation.z = .69; n.add(a); kastid([[0xfff4c8, 1.62, 1.35, .8, .08, .14, .28], [0xfff4c8, 1.62, 1.35, -.8, .08, .14, .28], [TUME, 1.4, .75, 0, .5, .3, 2.6]], n); n.position.x = s * 11; if (s < 0) n.rotation.y = PI; kate.add(n); }
    for (const s of [-1, 1]) { const d = new T.Group(); kastid(s > 0 ? [[0x1668d8, 0, 1.95, 0, 1.36, 2.1, .1], [KLAAS, 0, 2.35, 0, .8, .7, .13], [0xf4f2e8, 0, 1.5, 0, 1.38, .16, .12], [0xf4f2e8, -.62, 1.95, 0, .1, 2.1, .13]] : [[ORANZ, 0, 1.95, 0, 1.32, 2.1, .08], [KLAAS, 0, 2.25, s * .05, .9, .8, .02]], d); d.position.set(UKS, 0, s * 1.45); g.add(d); uks.push(d); }
    const vih = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 5.5, 0, 1.3, 5.5, 0, -1.3], 3)), new T.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: .3, side: T.DoubleSide, depthWrite: false }));
    const sildid = [['KINNI', '#d8261c'], ['LAHTI', '#1fa83a']].map(([t, v]) => { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.fillStyle = v; x.fillRect(0, 0, 256, 96); x.fillStyle = '#fff'; x.font = '66px "Lilita One","Arial Black",sans-serif'; x.textAlign = 'center'; x.fillText(t, 128, 72, 240); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(1.7, .64), new T.MeshBasicMaterial({ map: tx })); m.position.set(UKS, 3.4, 1.36); m.rotation.y = PI; m.visible = false; g.add(m); return m; });
    const hele = new T.Mesh(new T.PlaneGeometry(1.36, .12), new T.MeshBasicMaterial({ color: 0x1fa83a })); hele.position.set(UKS, .93, 1.3); hele.rotation.x = -PI / 2; hele.visible = false; g.add(hele);
    vih.visible = false; vih.position.y = .93; g.add(vih); g.rotation.y = TH; G.scene.add(g);
    return { g, kate, uks, vih, sildid, hele, y: 0 };
  }
  const liiguv = on => { if (!on) { if (lk) G.W.liikuv.delete(lk); lk = null; return; } if (lk) return; const [x, y, z] = w(0, 0, 0); G.W.liikuv.add(lk = { p: V(x, y, z), face: SUUND, w: 1.6, l: 12.8, pauk() { G.fx('clank'); } }); };
  // the carriage where it waits at the stop, a metres on
  const seisma = (a = 0, b = 0) => { if (!G.W.on(...xz(a, b))) return false; rong ||= ehita(); const [x, z] = xz(a); if (!a || !rong.y) rong.y = G.W.ground(x, z); rong.g.position.set(x, rong.y, z); rong.g.rotation.y = TH; rong.g.visible = true; return true; };
  const rongAra = () => { rong?.g.removeFromParent(); rong = null; liiguv(0); };
  // a place in the carriage: metres along it and across, h above its floor
  const sisse = (x, z, h = 0) => { const [u, v] = xz(x, z); return [u, rong.y + .91 + h, v]; };

  // ---------- the stop itself: a low platform on either side of the rail, the name on a board
  let jaamake = null;
  const peatus = () => {
    if (jaamake || Math.hypot(P.p.x - OX, P.p.z - OZ) > 260 || !G.W.on(...xz(-12)) || !G.W.on(...xz(14))) return; jaamake = new T.Group(); const Y = G.W.ground(OX, OZ), h = (a, b) => G.W.ground(...xz(a, b)) - Y, l = [];
    for (const [a0, a1, s] of [[-13, 14, -1], [3, 14, 1]]) for (let a = a0; a < a1; a += 3) { const u = Math.min(3, a1 - a), y = h(a + u / 2, s * 2.7); l.push([0x8b8d90, a + u / 2, y - .03, s * 2.75, u, .14, 1.9], [0xe6c22e, a + u / 2, y + .045, s * 1.86, u, .02, .14]); }
    for (const [s, x] of [[-1, -6], [1, 12]]) { const y = h(x, s * 3.5); for (const a of [x - 1, x + 1]) l.push([0x3a3d42, a, y + 1, s * 3.55, .09, 2, .09]); }
    const y = h(2, -3.3); l.push([0x8a6a42, 2, y + .48, -3.35, 2, .08, .5], [0x8a6a42, 2, y + .82, -3.6, 2, .3, .06], [0x3a3d42, 1.1, y + .24, -3.35, .1, .48, .45], [0x3a3d42, 2.9, y + .24, -3.35, .1, .48, .45]); kastid(l, jaamake);
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#17181a'; g.font = '46px "Lilita One","Arial Black",sans-serif'; g.textAlign = 'center'; g.fillText('HAGUDI', 128, 48, 240);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.MeshBasicMaterial({ map: t }); for (const [s, x] of [[-1, -6], [1, 12]]) for (const e of [-1, 1]) { const q = new T.Mesh(new T.PlaneGeometry(2.4, .6), m); q.position.set(x, h(x, s * 3.5) + 2, s * 3.55 + e * .02); q.rotation.y = e > 0 ? 0 : PI; jaamake.add(q); }
    jaamake.position.set(OX, Y, OZ); jaamake.rotation.y = TH; G.scene.add(jaamake);
  };
  // the train buttons of rong.js would carry him away: left out for the whole mission, everything else stays
  const ILMA = q => !/^(rong_|soit_)/.test(q.id);

  // ---------- the line from Rapla station to the stop, for the train he chases
  const TEE = [[5888, 48324], [5757, 48128], [5682, 47872], [5681, 47660], [5703, 47475], [5750, 46848], [5789, 46336], [5853, 46080], [5972, 45824], [6144, 45358], [6347, 44800], [6333, 44032], [6261, 43520], [6144, 43079], [6062, 42752], [6068, 42496], [5971, 41728], [5888, 41499], [5691, 41216], [5443, 40960], [5120, 40648], [4864, 40445], [OX, OZ]];
  const PIKK = TEE.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - TEE[i][0], q[1] - TEE[i][1]), 0);
  function teel(s, t = TEE) { for (let i = 1; i < t.length; i++) { const [ax, az] = t[i - 1], [bx, bz] = t[i], l = Math.hypot(bx - ax, bz - az); if (s <= l || i == t.length - 1) { const k = clamp(s / l, 0, 1); return [ax + (bx - ax) * k, az + (bz - az) * k, Math.atan2(-(bz - az), bx - ax)]; } s -= l; } }
  let jooks = 190, hoo = 0;
  const soidab = dt => { jooks = Math.min(PIKK, jooks + dt * 24); const [x, z, th] = teel(jooks); if (!G.W.on(x, z)) { if (rong) rong.g.visible = false; return; } rong ||= ehita(); rong.g.visible = true; rong.kate.visible = true; rong.g.position.set(x, G.W.ground(x, z), z); rong.g.rotation.y = th; if ((hoo -= dt) < 0) { hoo = 9; if (Math.hypot(P.p.x - x, P.p.z - z) < 250) G.fx('horn'); } };

  // ---------- the road to the stop: well out of Rapla and on it, the empty middle is told away
  const MNT = [[5837, 48330], [5709, 48423], [5688, 48452], [5990, 48600], [6075, 48702], [6131, 48665], [6140, 48645], [6065, 48558], [6070, 48512], [6213, 48411], [6504, 48144], [6740, 48026], [6475, 47723], [6439, 47664], [6425, 47589], [6420, 47236], [6394, 46831], [6299, 46655], [6171, 46492], [6103, 46295], [6117, 46185], [6090, 45824], [6140, 45568], [6067, 45443], [6104, 45317], [6161, 45184], [6152, 44722], [6116, 44431], [5985, 43999], [5970, 43701], [5980, 43469], [6065, 43206], [6062, 43173], [6023, 43136], [6161, 42953], [6180, 42899], [6184, 42817], [5979, 41666], [5929, 41530], [5754, 41201], [5589, 41000], [5205, 40704], [5064, 40545], [4893, 40276], [4730, 40316]];
  const MNTP = MNT.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - MNT[i][0], q[1] - MNT[i][1]), 0);
  const vahelt = () => {
    const c = P.car && !G.siire && G.autod.find(c => Math.hypot(c.p.x - P.p.x, c.p.z - P.p.z) < .6); if (!c || c.touks || Math.abs(c.s) < 5) return;
    let s = 0, teeb = false; for (let i = 1; i < MNT.length && !teeb; i++) { const [ax, az] = MNT[i - 1], [bx, bz] = MNT[i], dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz), u = clamp(((c.p.x - ax) * dx + (c.p.z - az) * dz) / l / l, 0, 1); teeb = Math.hypot(c.p.x - ax - dx * u, c.p.z - az - dz * u) < 30 && (Math.sin(c.face) * dx + Math.cos(c.face) * dz) / l * Math.sign(c.s) > .8 && s + l * u > 3000 && s + l * u < MNTP - 2000; s += l; }
    if (!teeb) return; const [x, z, th] = teel(MNTP - 900, MNT), a = Math.atan2(Math.cos(th), -Math.sin(th)); hyppab = 1;
    G.kiirsoit(x, z, a).then(ok => { if (!ok) return; const q = G.autod.find(q => Math.hypot(q.p.x - P.p.x, q.p.z - P.p.z) < .6); if (q) q.face = G.cv.yaw = a; G.toast('vahepeal olid ainult põllud. keegi ei näinud neid, juht ka mitte', ''); });
  };

  // ---------- the people of the carriage
  let rahvas = null, saatja = null, mees = null;
  const REISIJAD = [
    { x: -5, nimi: 'memm kurkidega', look: { age: 71, female: 1, woman: true, top: 0x6a4a7a, hair: 0xd8d4cc }, jutt: ['ära astu kurgile', 'tema norskab juba Raplast saati', 'kas sina oled piletiga v'] },
    { x: -1, nimi: 'ristsõnamees', look: { age: 58, top: 0x3a4a30, beard: true, hair: 0x8a8278 }, jutt: ['neljatäheline tropp', 'ma ei näinud sind', 'seitse rõhtsalt: JÄNES'] },
    { x: 1, nimi: 'pohmas tudeng', look: { age: 21, female: 1, woman: true, top: 0x2fa0a0, hair: 0xd8b060 }, jutt: ['vaiksemalt, mul on pea', 'kui kettima hakkad, siis mitte siia', 'ma olen ka piletita, sh'] },
    { x: 5, nimi: 'metsamees', look: { age: 44, top: 0xb8501c, hair: 0x2a1c14, beard: true }, jutt: ['jänes jälle', 'ta on see tädi, jookse', 'ära puutu mu saagi'] }
  ];
  const inimesed = () => {
    if (rahvas || !rong) return; rahvas = REISIJAD.map(q => { const s = ISTUJAD[q.x], [x, y, z] = sisse(q.x, s * .9); const r = M.inimene({ x, y, z, a: s > 0 ? Math.atan2(UZ, -UX) : Math.atan2(-UZ, UX), pose: 'istub', nimi: q.nimi, look: q.look }); return Object.assign(r, { q, ax: q.x, oeldud: 0 }); });
    const [x, y, z] = sisse(-5, 0); saatja = M.inimene({ x, y, z, nimi: 'vagunisaatja', look: { age: 47, woman: true, female: 1, hair: 0x5a2a18, top: 0xe06a1c } }); saatja.ise = true; mees = { x: -5.5, s: 1, paus: 0, nahtud: 0 };
  };
  const rahvasAra = () => { if (rahvas) for (const q of rahvas) M.rahvasAra(q); if (saatja) M.rahvasAra(saatja); rahvas = saatja = mees = null; };

  // ---------- the player inside: held, walked by the stick along the aisle
  let sees = 0, px = UKS, peidus = 0, kiirus = 0, nait = 0, ette = -1; // ette: which way along the carriage the stick's forward and the camera go
  const pea = () => G.ALL[kad()];
  const ukseEes = b => { const [x, y, z] = w(UKS, b); return [x, y, z, SUUND]; };
  function astu(x) {
    if (!seisma()) return false; liiguv(0); inimesed(); px = x ?? o().x ?? UKS; peidus = 0; sees = 1; rong.kate.visible = false;
    const [X, Y, Z] = sisse(px, 0);
    M.hold({ x: X, y: Y, z: Z, face: SUUND + (ette > 0 ? 0 : PI), eye: 1.4, pose: (m, t) => { if (peidus) G.sit(m, t); else G.pose(m, t, kiirus); }, vaade: kaamera }, { out: ukseEes(-3.2) });
    return true;
  }
  const valja = (b = -3.2) => { sees = 0; peidus = 0; rahvasAra(); if (rong) { rong.kate.visible = true; rong.vih.visible = false; rong.uks[0].visible = true; rong.hele.visible = false; for (const q of rong.sildid) q.visible = false; } const sc = M.hoiab && P.sc; if (sc) sc.out = ukseEes(b); M.lase(); };
  let vaadeX = null, arka = 0;
  function kaamera(c, dt) {
    if (!rong) return; const pysti = c.aspect < 1, wake = M.nyyd?.nimi == 'rr' || arka;
    const k = ette > 0 ? clamp((px - 3) / 4, 0, 1) : 0; // by the door it looks across, so that the door is seen open or shut
    const [ax, ay, az] = wake ? sisse(LOPUS + 3.4, 0, 2.5) : sisse(px - ette * (pysti ? 4.6 : 4.2), -2.4 * k, pysti ? 4.3 : 3.5), [bx, by, bz] = wake ? sisse(LOPUS, .15, pysti ? .9 : 2) : sisse(px + ette * 2.6 * (1 - k * .8), k, pysti ? .2 : .1);
    c.position.set(ax, ay, az); c.lookAt(bx, by, bz); const f = pysti ? 70 : 52; if (c.fov != f) { c.fov = f; c.updateProjectionMatrix(); } if (G.cv) G.cv.cur = 3;
  }
  function liigu(dt, v) {
    const y = peidus ? 0 : clamp(G.inp.y, -1, 1); kiirus = Math.abs(y) * v; px = clamp(px + ette * y * v * dt, LOPUS + .7, UKS); o().x = Math.round(px * 10) / 10;
    const s = P.sc; if (!s) return; const vaba = ISTUJAD[Math.round((px - 1) / 2) * 2 + 1] > 0 ? -1 : 1, [X, Y, Z] = sisse(peidus ? Math.round((px - 1) / 2) * 2 + 1 : px, peidus ? vaba * .9 : 0, peidus ? .42 : 0); s.x = X; s.y = Y; s.z = Z; s.face = peidus ? Math.atan2(vaba * UZ, -vaba * UX) : y * ette > .1 || ette > 0 && y * ette >= -.1 ? SUUND : SUUND + PI;
  }
  // the friends wait out of sight, the sleeper on his seat
  let magab = 1;
  const seltskond = () => { if (!sees) return; for (const k of Object.keys(G.ALL)) { if (k == G.who) continue; const g = G.ALL[k]; if (k != kad()) { if (g.own !== M.peidus) M.peida(g); } else if (magab && !g.own?.lm) { const [x, y, z] = sisse(LOPUS - .3, .9, .42); M.laval(g, { x, y, z, face: SUUND, pose: (m, t) => { G.sit(m, t); m.head.rotation.z = .5 + Math.sin(t * 1.3) * .05; m.head.rotation.x = .25; m.torso.rotation.z = .14 + (M.nyyd?.nimi == 'rr' ? raput : 0); } }); } } };

  // ---------- the shake: left and right in a slow rhythm wakes him, fast wakes the carriage
  let cv = null, raput = 0;
  const st = () => { if (cv) return cv; const s = document.createElement('style'); s.textContent = '#rrP{position:fixed;left:50%;top:calc(126px + env(safe-area-inset-top,0px));width:min(90vw,360px);transform:translateX(-50%);pointer-events:none;border-radius:8px;box-shadow:0 3px 14px #0008;z-index:2}#rrP[hidden],body:not(.playing) #rrP,body.rr-rap #use i.tyhi{display:none!important}@media(orientation:landscape) and (max-height:500px){#rrP{top:calc(6px + env(safe-area-inset-top,0px));width:min(42vw,300px)}}'; s.id = 'rrS'; document.head.append(s); cv = document.createElement('canvas'); cv.id = 'rrP'; cv.width = 720; cv.height = 300; cv.hidden = true; document.body.append(cv); return cv; };
  const paneelAra = () => { if (cv) cv.hidden = true; document.body.classList.remove('lm', 'rr-rap'); };
  function raputa() {
    let uni = 0, mura = 0, kylg = 0, t0 = 9, pulk = 0, sona = 'vasak, parem, rahulikult', hea = 0;
    const lihtne = () => (o().n || 0) >= 3;
    const nygi = s => {
      const d = t0; if (s == kylg) { sona = 'teiselt poolt ka'; return; } kylg = s; t0 = 0; raput = s * .22; M.toon(s > 0 ? 260 : 220, .12, .07);
      if (d < .45 && !lihtne()) { mura += .3; hea = 0; sona = 'ta ei ole mahlapudel'; G.fx('hit'); }
      else if (d > 1.8) { uni += .05; hea = 0; sona = 'liiga hellalt, ta naudib'; }
      else { uni += .13; hea++; sona = hea > 3 ? 'silm liigub' : 'just nii'; }
      if (mura >= 1) { mura = 0; uni *= .4; o().n = (o().n || 0) + 1; const q = pick(rahvas || []); if (q) G.say(q, pick(['ÄRA KOLISTA', 'MÕNI MAGAB SIIN', 'kutsun saatja', 'mine raputa oma ema']), 2.4); G.fx('ow'); sona = lihtne() ? 'rahvas andis alla, raputa julgelt' : 'ärkas vale inimene'; }
      if (uni >= 1) { M.lopp(); paneelAra(); arkas(); }
    };
    M.alusta({ nimi: 'rr', get kord() { return kylg < 0 ? 1 : 0; }, tick(dt) {
      t0 += dt; uni = clamp(uni - dt * .025, 0, 1); mura = clamp(mura - dt * .12, 0, 1); raput *= 1 - Math.min(1, dt * 4);
      const x = G.inp.x, p = x > .35 ? 1 : x < -.35 ? -1 : 0; if (p && p != pulk) nygi(p); pulk = p; if (M.nyyd?.nimi != 'rr') return;
      const c = st(); c.hidden = false; document.body.classList.add('lm', 'rr-rap'); const g = c.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#241811'; g.fillRect(0, 0, 360, 150);
      const F = (s, x, y, px, c) => { g.font = `${px}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(s, x, y, 340); };
      F(sona, 180, 26, 19, '#ffd23f'); [['ärkab', uni, '#5aa84a', 50], ['vagun', mura, '#c2413a', 88]].forEach(([n, v, col, y]) => { g.fillStyle = '#5b4a3a'; g.fillRect(70, y, 272, 24); g.fillStyle = col; g.fillRect(70, y, 272 * clamp(v, 0, 1), 24); F(n, 36, y + 17, 15, '#fff6df'); });
      F(t0 < .55 ? 'oota' : t0 < 1.8 && kylg ? (kylg > 0 ? '← nüüd' : 'nüüd →') : 'nügi', 180, 138, 20, '#fff6df');
    }, nupud: () => [['Nügi vasakult', () => nygi(-1)], ['Nügi paremalt', () => nygi(1)], ['Lase magada', () => { M.lopp(); paneelAra(); }]] });
  }
  function arkas() { o().f = 'valmis'; magab = 1; arka = 1; G.add(20, 'äratasid ainult ühe inimese'); jutt([[kad(), 'mm. kas me oleme Tallinnas v'], ['P', 'Hagudis'], [kad(), 'see on hullem'], ['P', 'püsti, raha ja võtmed kaasa']]); }

  // ---------- the friend who walks behind, outside
  const jarel = () => { const g = pea(); if (g.own?.lm) return; const p = V(P.p.x + .9, P.p.y, P.p.z); const fn = (dt, t) => { const dx = P.p.x - p.x, dz = P.p.z - p.z, d = Math.hypot(dx, dz), v = d > 25 ? 0 : clamp((d - 1.3) * 2, 0, 5); if (d > 25) p.copy(P.p); else if (d > .1) { p.x += dx / d * v * dt; p.z += dz / d * v * dt; } const [a, b] = ab(p), y = Math.abs(b) < 1.5 && a > YLE - 6 ? P.p.y : G.W.support(p.x, p.z, P.p.y + .8); g.p.set(p.x, y, p.z); g.face = Math.atan2(dx, dz); g.m.g.visible = !P.car; G.pose(g.m, t, v); g.m.head.rotation.z = .3; g.m.g.position.set(p.x, y, p.z); g.m.g.rotation.set(0, g.face + Math.sin(t * 1.7) * .25, 0); }; fn.lm = 1; g.own = fn; };

  // ---------- the car
  const auto = () => G.autod[0];
  const toAuto = () => { const c = auto(), [a, b] = ab(c.p); if (Math.hypot(a, b) > 140 || b > -4) G.kutsu('opel', ...xz(30, -45)); };

  // ---------- every step
  const pohi = (dt, t) => { M.tick(dt, t); if (sees && !M.hoiab && rong && Math.hypot(P.p.x - rong.g.position.x, P.p.z - rong.g.position.z) > 40) valja(); if (cv && M.nyyd?.nimi != 'rr' && !cv.hidden) paneelAra(); };
  const samm = (id, q) => ({ id, ...q, start() { o().f = ''; o().n = 0; arka = 0; G.varu.kellSeis = false; ette = id == 'maha' ? 1 : -1; q.start?.(); }, cont() { M.lopp(); paneelAra(); M.lase(); ette = id == 'maha' ? 1 : -1; sees = 0; peidus = 0; magab = 1; arka = 0; rahvasAra(); rongAra(); for (const g of Object.values(G.ALL)) M.vabaks(g); G.varu.kellSeis = false; q.cont?.(); },
    tick(dt, t) { if (id != 'kes') { G.varu.rahu = true; peatus(); } G.varu.ainult ||= ILMA; if (id == 'soit') G.varu.kellSeis = true; pohi(dt, t); q.tick?.(dt, t); }, mark: () => M.nyyd ? null : q.mark(), opts(l) { if (M.opts(l)) { if (M.nyyd?.nimi == 'rr') { l[l.length - 1].lopp = 1; Object.assign(l[l.length - 3 + M.nyyd.kord], { pea: 1, kohe: 1 }); } return; } const n = l.length; if (!M.raagib || q.alati) q.opts?.(l); if (M.raagib && l.length == n) l.push(op('edasi', 'Edasi', () => M.kiirusta(), !!P.sc)); }, ok: () => o().f == 'valmis' && !M.raagib && !M.nyyd });

  // ========== 1: on the platform
  const kes = samm('kes', {
    start() { jutt([['P', `kus ${nimi()} on v`], [muu(0), 'läks rongi peale kusele'], [muu(1), 'tal on kõigi raha ja kodu võtmed'], ['P', 'ja tema rong v'], [muu(0), 'läks. see punane siin on teine']]); },
    todo: () => o().f == 'kusitud' ? 'helista magajale' : 'küsi vagunisaatjalt, kuhu rong läks',
    mark: () => o().f == 'kusitud' ? [...jaam(9, 17, 2.4), 'helista'] : [...jaam(6, 18.4, 2.6), 'vagunisaatja'],
    opts(l) {
      if (o().f == 'kusitud') { l.push(op('helista', 'Helista magajale', () => { G.fx('pick'); jutt([[TEL, 'krooooh'], ['P', `${nimi()}. ÄRKA`], [TEL, 'mm. üks kebab veel'], [TEL, 'krooooh'], [muu(0), 'Opel. kohe']], () => { o().f = 'valmis'; }); }, 0, PEA)); return; }
      const [x, , z] = jaam(6, 17.8); if (Math.hypot(P.p.x - x, P.p.z - z) < 3.2) l.push(op('kusi', 'Küsi magaja kohta', () => { jutt([['P', 'kas üks magaja läks rongi v'], ['P', 'see norskab ja kallistab rahakotti'], () => G.say(P, 'saatja: läks. Hagudis seisab punase taga', 3.6), 3.8, () => G.say(P, 'saatja: kümme minutit, rohkem ei maga seal keegi', 3.6), 3.8], () => { o().f = 'kusitud'; }); }, 0, PEA));
    }
  });

  // ========== 2: after the train
  let hyppab = 0;
  const soit = samm('soit', {
    magama: false, alati: 1,
    start() { jooks = 190; const c = auto(); if (Math.hypot(c.p.x - P.p.x, c.p.z - P.p.z) > 120) G.kutsu('opel', 5839.8, 48327.9); jutt([[muu(0), 'võti on süütes v'], [muu(1), 'kaks aastat juba']]); },
    cont() { jooks = 190; hyppab = 0; },
    todo: () => Math.hypot(P.p.x - OX, P.p.z - OZ) < 1200 ? 'Hagudi on kohe siin. sõida rongile järele' : 'aja rongile järele Hagudisse või keri see 9 km vahele',
    mark: () => !P.car && Math.hypot(auto().p.x - P.p.x, auto().p.z - P.p.z) < 120 ? [auto().p.x, auto().p.y + 2.4, auto().p.z, 'Opel'] : [...w(0, -14, 3), 'Hagudi peatus'],
    tick(dt) { soidab(dt); if (!o().f) vahelt(); const [a, b] = ab(P.p); if (Math.hypot(a, b) < 85 && !G.siire && !o().f) { o().f = 'valmis'; G.toast(hyppab ? 'jõudsite. rong seisab punase taga' : 'jõudsid rongile järele', ''); G.add(20, 'ajasid rongi taga'); } },
    opts(l) { if (Math.hypot(P.p.x - OX, P.p.z - OZ) >= 1200) l.push(op('kiir', 'Keri sõit vahele', () => { hyppab = 1; G.kiirsoit(...xz(30, -45), SUUND + PI); }, 0, PEA)); }
  });

  // ========== 3: along the carriage
  let vahele = 0;
  const vagun = samm('vagun', {
    start() { o().x = UKS; G.toast('rong seisab. piletit sul pole'); },
    cont() { vahele = 0; },
    todo: () => sees ? 'hiili vaguni lõppu. kui saatja vaatab, poe istmele' : 'astu rongi ja otsi magaja üles',
    mark: () => sees ? [...xz(LOPUS, .9).reduce((s, v, i) => i ? [s[0], (rong?.y || 0) + 2.8, v] : [v], 0), nimi()] : [...w(UKS, -2.6, 2.4), 'rongi uks'],
    tick(dt) {
      if (!sees) { if (seisma()) { rong.kate.visible = true; liiguv(1); } return; }
      if (!M.hoiab) { astu(); return; } if (vahele) return; seltskond(); liigu(dt, 1.9);
      const m = mees, lahke = (o().n || 0) >= 3;
      if (m.paus > 0) { m.paus -= dt; if (m.paus <= 0) m.s *= -1; } else { m.x += m.s * dt * 1.25; if (m.x > 4.5 && m.s > 0 || m.x < -5.5 && m.s < 0) m.paus = 1.3; }
      const [X, Y, Z] = sisse(m.x, 0); saatja.p.set(X, Y, Z); saatja.g.rotation.y = m.s > 0 ? SUUND : SUUND + PI;
      const d = (px - m.x) * m.s, naeb = !peidus && !lahke && d > -.6 && d < 5.5; m.nahtud = clamp(m.nahtud + (naeb ? dt / 1.2 : -dt), 0, 1); rong.vih.visible = !lahke; rong.vih.position.x = m.x; rong.vih.rotation.y = m.s > 0 ? 0 : PI; rong.vih.material.color.setHex(naeb ? 0xff4030 : 0xffd23f);
      if (naeb && m.nahtud > .15 && !nait) { nait = 1; G.say(saatja, pick(['noormees?', 'kes seal on', 'ma näen kedagi']), 1.4); } if (!naeb && !m.nahtud) nait = 0;
      for (const q of rahvas) if (!q.oeldud && Math.abs(q.ax - px) < .7) { q.oeldud = 1; G.say(q, pick(q.q.jutt), 2.4); }
      if (m.nahtud >= 1) { vahele = 1; o().n = (o().n || 0) + 1; G.fx('ow'); jutt([() => G.say(saatja, 'PILET', 1.6), 1.2, ['P', pick(['see on mul unes', 'sõbra käes, sõber magab', 'ma olen siin ainult vaatamas'])], () => G.say(saatja, (o().n || 0) >= 3 ? 'mul on vahetus läbi. ma ei näe enam kedagi' : 'uksest sa tulid, ukse juurde lähed', 2.4), 1.6], () => { vahele = 0; px = o().x = UKS; m.x = -5.5; m.s = 1; m.paus = 0; m.nahtud = 0; }); return; }
      if (px < LOPUS + 1.3) { o().f = 'valmis'; G.add(30, 'sõitsid jänest jalgsi'); }
    },
    opts(l) {
      if (!sees) { const [a, b] = ab(P.p); if (rong && Math.hypot(a - UKS, b + 1.45) < 3.6) l.push(op('sisse', 'Astu rongi', () => { o().x = UKS; astu(UKS); }, 0, PEA)); return; }
      if (vahele) return; l.push(op('poe', peidus ? 'Tule vahekäiku' : 'Poe istmele', () => { peidus = !peidus; G.fx('pick'); }, 1, PEA), op('tagasi', 'Mine maha', () => valja(), 1, { lopp: 1 }));
    }
  });

  // ========== 4: wake him, only him
  const arata = samm('arata', {
    start() { jutt([['P', `${nimi()}. tõuse`], [kad(), 'krooooh'], ['P', 'raputan siis']]); },
    todo: () => 'raputa magaja üles: vasak, parem, rahulikult. teisi ära ärata',
    mark: () => sees ? null : [...w(UKS, -2.6, 2.4), 'rongi uks'],
    tick(dt) { if (!sees) { if (seisma()) { rong.kate.visible = true; liiguv(1); } return; } if (!M.hoiab) { astu(LOPUS + 1.2); return; } seltskond(); px = o().x = LOPUS + 1.2; peidus = 0; kiirus = 0; const [X, Y, Z] = sisse(LOPUS - .15, -.4), s = P.sc; s.x = X; s.y = Y; s.z = Z; s.face = Math.atan2(-UZ, UX); rong.vih.visible = false; },
    opts(l) {
      if (!sees) { const [a, b] = ab(P.p); if (rong && Math.hypot(a - UKS, b + 1.45) < 3.6) l.push(op('sisse', 'Astu rongi', () => astu(LOPUS + 1.2), 0, PEA)); return; }
      if (!o().f) l.push(op('raputa', 'Raputa magajat', raputa, 1, PEA), op('tagasi', 'Mine maha', () => valja(), 1, { lopp: 1 }));
    }
  });

  // ========== 5: the door that opens and shuts, on the forest side since the other one is stuck
  let ukseT = 0;
  const lahti = () => (o().n || 0) >= 3 || ukseT % 4.4 < 2.2;
  const maha = samm('maha', {
    start() { o().x = LOPUS + 1.2; jutt([() => G.say(P, 'saatja: see uks jäi su järel kinni, minge teisest', 2.6), 2.4, () => G.say(P, 'saatja: rong kohe läheb, uks käib ise', 2.6), 2.4]); },
    todo: () => o().f == 'valmis' ? 'maas. mõlemad terved, peaaegu' : sees ? 'vii ta ukseni ja hüppa siis kui uks on lahti' : 'astu rongi, magaja on veel seal',
    mark: () => o().f == 'valmis' ? null : sees ? px < UKS - 1 ? [...xz(UKS, 1.4).reduce((s, v, i) => i ? [s[0], (rong?.y || 0) + 3.2, v] : [v], 0), 'uks'] : null : [...w(UKS, -2.6, 2.4), 'rongi uks'],
    tick(dt) {
      ukseT += dt; if (!sees) { if (seisma()) { rong.kate.visible = true; liiguv(1); } return; } if (!M.hoiab) { astu(); return; } magab = 0; seltskond(); liigu(dt, 1.7); rong.vih.visible = false;
      const la = lahti(); rong.sildid[0].visible = !la; rong.sildid[1].visible = la; rong.hele.visible = la; rong.uks[0].visible = false; rong.uks[0].position.x = UKS; rong.uks[1].position.x += ((la ? UKS + 1.4 : UKS) - rong.uks[1].position.x) * Math.min(1, dt * 5);
      const g = pea(); if (!g.own?.lm) { const fn = (dt, t) => { if (!rong) return; const x = Math.max(LOPUS - .3, px - 1.2), [X, Y, Z] = sisse(x, 0); g.p.set(X, Y, Z); g.face = SUUND; G.pose(g.m, t, kiirus); g.m.g.visible = true; g.m.head.rotation.z = .35; g.m.g.position.set(X, Y, Z); g.m.g.rotation.set(0, SUUND + Math.sin(t * 2) * .3, 0); }; fn.lm = 1; g.own = fn; }
    },
    opts(l) {
      if (!sees) { const [a, b] = ab(P.p); if (rong && Math.hypot(a - UKS, b + 1.45) < 3.6) l.push(op('sisse', 'Astu rongi', () => astu(o().x), 0, PEA)); return; }
      if (px > UKS - 1.2) l.push(op('hyppa', 'Hüppa maha', () => { if (lahti()) { o().f = 'valmis'; G.fx('hit'); G.add(25, 'astusid maha õigel ajal'); valja(3.2); jutt([[kad(), 'AI. see põlv oli mu lemmik'], ['P', 'Opel on üle rööbaste. hüppa sinna teisega']]); } else { o().n = (o().n || 0) + 1; G.fx('ow'); G.say(P, o().n >= 3 ? 'ma hoian nüüd ust jalaga' : pick(['uks hammustas', 'vastu nägu', 'kinni. ootan']), 2.2); } }, 1, PEA));
      l.push(op('tagasi', 'Mine maha', () => valja(), 1, { lopp: 1 }));
    }
  });

  let ule = null;
  const ylekaik = () => {
    if (ule || !G.W.on(...xz(YLE))) return; ule = new T.Group(); const l = [], P4 = [];
    for (let z = -3.6; z <= 3.61; z += .48) l.push([0x8a6a42, 0, .2, z, 2.6, .08, .4]);
    for (const s of [-1, 1]) for (const z of [-3.9, 3.9]) l.push([0xe6c22e, s * 1.45, .65, z, .14, 1.3, .14], [0x26282b, s * 1.45, 1.05, z, .16, .2, .16]);
    kastid(l, ule); const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#e6c22e'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#17181a'; g.font = '40px "Lilita One","Arial Black",sans-serif'; g.textAlign = 'center'; g.fillText('ÜLEKÄIK', 128, 46, 240);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; for (const z of [-4, 4]) { const m = new T.Mesh(new T.PlaneGeometry(2.4, .6), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide })); m.position.set(0, 2.7, z); ule.add(m); l.length = 0; for (const s of [-1, 1]) l.push([0x3a3d42, s * 1.15, 1.35, z, .08, 2.7, .08]); kastid(l, ule); }
    const [x, z] = xz(YLE); ule.position.set(x, G.W.ground(x, z), z); ule.rotation.y = TH; G.scene.add(ule);
  };

  // ========== 6: over the rails at the crossing only, then into the Opel
  let lahkub = 0, ohutu = null, vilet = 0;
  const vaba = () => !rong || lahkub > 9;
  const koju = samm('koju', {
    start() { toAuto(); lahkub = 0; vilet = 0; ohutu = null; },
    cont() { lahkub = 0; vilet = 0; ohutu = null; toAuto(); },
    todo: () => o().f == 'valmis' ? 'koju' : !vaba() ? 'lase rong enne ära, siis ülekäigule' : ab(P.p)[1] > -1.5 ? 'mine ülekäigu kaudu üle, mitte rööbastelt' : 'vii magaja Opelisse',
    mark() { const [a, b] = ab(P.p); if (b > -1.5) return Math.abs(a - YLE) > 3 || b > 8 ? [...w(YLE, 3.6, 2.4), 'ülekäik'] : [...w(YLE, -6, 2.4), 'üle']; const c = auto(); return [c.p.x, c.p.y + 2.4, c.p.z, 'Opel']; },
    tick(dt) {
      ylekaik();
      // the train he came with rolls back the way it came, over the crossing
      if (lahkub < 16) { lahkub += dt; const a = Math.max(0, lahkub - 3) ** 2 * 1.9; if (seisma(a)) { rong.kate.visible = true; rong.uks[1].position.x = UKS; rong.vih.visible = false; if (lk) { const [x, z] = xz(a); lk.p.x = x; lk.p.z = z; } else if (lahkub < 3) liiguv(1); if (lahkub > 3 && !vilet) { vilet = 1; G.fx('horn'); G.say(P, 'saatja: see läheb nüüd Raplasse, oleks võinud istuda', 3.4); } } if (lahkub >= 16) rongAra(); }
      if (o().f == 'valmis' || G.siire) return; jarel();
      if (P.car || P.sc) return; const [a, b] = ab(P.p), yle = Math.abs(a - YLE) < 5.5 && vaba();
      if (Math.abs(b) < 1.7 && a > -250 && a < 300 && !yle) { const s = ohutu || [...w(clamp(a, -60, 80), b < 0 ? -3 : 3)]; P.p.set(s[0], s[1], s[2]); P.v.set(0, 0, 0); G.fx('horn'); G.say(P, vaba() ? pick(['EI. ülekäik on seal', 'rööbastel käivad ainult rongid ja idioodid', 'saatja karjub, ringi']) : 'rong tuleb. oota', 2.6); }
      else if (Math.abs(b) > 2.4) ohutu = [P.p.x, P.p.y, P.p.z];
    },
    opts(l) {
      const c = auto(), [, b] = ab(P.p); if (o().f || b > -1.5 || Math.hypot(P.p.x - c.p.x, P.p.z - c.p.z) > 6) return;
      l.push(op('topi', 'Topi magaja autosse', () => { const g = pea(); M.vabaks(g); G.fx('hit'); jutt([[kad(), 'ma nägin unes, et ostsin pileti'], ['P', 'kuhu'], [kad(), 'Viljandisse. edasi-tagasi. kõigile'], [muu(0), 'mille eest'], [kad(), 'selle raha eest'], [muu(1), 'ta läheb pagasnikusse'], [kad(), 'võtmed on alles. ühe auto omad'], ['P', 'meil pole sellist autot']]); o().f = 'valmis'; }, 0, PEA));
    }
  });

  G.varu.rr = { saatja: () => mees && { d: (px - mees.x) * mees.s, x: mees.x, s: mees.s, px, paus: mees.paus }, peidus: () => peidus, lahti, vaba, koht: (a, b) => xz(a, b) };
  return { id: 'rapla_rong', nimi: 'Magaja rongis', auto: 1, sammud: [kes, soit, vagun, arata, maha, koju], lopp() { if (G.varu.ainult === ILMA) G.varu.ainult = null; G.varu.kellSeis = false; jaamake?.removeFromParent(); jaamake = null; paneelAra(); cv?.remove(); cv = null; document.getElementById('rrS')?.remove(); valja(); M.kinni(); rongAra(); ule?.removeFromParent(); ule = null; G.varu.rr = null; } };
});
