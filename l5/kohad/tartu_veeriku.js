// Veeriku Gym, Tartu: an invented low silicate outbuilding west of the railway with a basement kind of iron gym inside: rusty plates, chalk, a cracked mirror, a radio stuck on one station, the rules in handwriting and Kael, the regular with the huge neck and the tiny voice. Frame: +z out of the steel door, 0 = the middle of the front wall.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const tellis = (K, k, a, b) => K.tex(256, 256, c => { c.fillStyle = a; c.fillRect(0, 0, 256, 256); for (let y = 0, r = 0; y < 256; y += 16, r++) for (let x = r % 2 ? -32 : 0; x < 256; x += 64) { c.fillStyle = b[(x * 7 + y * 3 + 512) % 3]; c.fillRect(x + 1, y + 1, 62, 14); } for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(40,30,20,${(i % 5) * .03})`; c.fillRect((i * 73) % 256, (i * 151) % 256, 2, 2); } });
  const G = () => window.game?.G;
  const REEGLID = ['1. kettad tagasi. SA TEAD KÜLL', '2. kriit ei ole toit', '3. raadiot ei puutu', '4. karjuda võib, nutta õues', '5. peegel oli juba katki', '6. kes kettib, see peseb', '7. Kaela ei küsi kaelast'];
  const RAADIO = ['...ja Võrtsjärvel on jää paksus teadmata, minge vaatama', '...järgneb kolm tundi pasunamuusikat', '...kuulaja küsib: kas sült on trenn. vastame: on', '...sealiha hind tõusis, meeleolu langes', '...tervitused Aadule, Aadu tea ise miks', '...sama lugu kordub, vabandame, ei vabanda'];

  function valis(K) {
    const sei = tellis(K, 'sil', '#8b857a', ['#d9d4c6', '#cfc9ba', '#c6c0b2']), kat = K.mat(0x4a4642), uks = K.mat(0x5c3a26), tume = K.mat(0x1c1a18), metall = K.mat(0x777a7e);
    K.box(-6, -.4, -9, 6, 3, 0, sei); K.box(-6.25, 3, -9.3, 6.25, 3.18, .35, kat, false); K.box(-6.1, 2.9, -9.1, 6.1, 3, .1, tume, false);
    K.box(-4.2, 0, .0, -2.8, 2.3, .06, metall, false); K.box(-4.12, 0, .05, -2.88, 2.2, .09, uks, false); K.box(-3.1, 1, .09, -2.98, 1.12, .14, metall, false);
    for (const x of [-.6, 1.8, 4.2]) { K.box(x - .6, 2.05, 0, x + .6, 2.6, .04, tume, false); for (let i = -2; i <= 2; i++) K.box(x + i * .22 - .015, 2.05, .04, x + i * .22 + .015, 2.6, .07, metall, false); }
    const s = K.silt('VEERIKU GYM', 3.2, .55, { bg: '#2a2622', fg: '#e0a33a' }); s.position.set(.6, 1.6, .03);
    const s2 = K.silt('koputa kõvemini\nme karjume', 1.1, .5, { bg: '#e9e2cf', fg: '#7a1f17', font: '"Comic Sans MS",cursive' }); s2.position.set(-2.1, 1.45, .03);
    K.asi('pink', 2.6, .55, 0, {}); K.asi('kummirehv', 5.2, .9, 0, {}); K.asi('prygikast', -5.3, .5, 0, {});
    K.uks(-3.5, 0, 0, { to: 'saal', label: 'Mine Veeriku Gymi', w: 1.3 });
    K.tegu({ id: 'vk_rehv', x: 5.2, z: 1.6, r: 1.3, label: 'Löö rehvi jalaga', fn: () => { const g = G(), n = K.o.rehv = (K.o.rehv || 0) + 1; g.fx?.('hit'); g.say(g.P, ['rehv võitis', 'varvas teatab lahkumisest', 'see on siin soojendus'][(n - 1) % 3], 2.2); if (n == 3) g.add(30, 'võitlesid rehviga, viik'); } });
  }

  function saal(K) {
    const g0 = () => K.G, o = K.o, mu = tellis(K, 'sis', '#5a4038', ['#8d5a48', '#7d4c3c', '#9a6552']), pr = K.mat(0x55534f), lg = K.mat(0x6e6a62), ta = K.mat(0x2c2a28), valge = new T.MeshBasicMaterial({ color: 0xf2f6e8 }), metall = K.mat(0x8a8478), rooste = K.mat(0x7a4a30);
    const say = (w, x, s = 2.4) => g0().say(w, x, s), mina = x => say(g0().P, x), add = (p, x) => g0().add(p, x), fx = n => g0().fx?.(n), V = (x, y, z) => { const c = g0().koht(K, x, z, 0); return new T.Vector3(c.x, c.y + y, c.z); }, puff = (x, y, z, n, c, q) => g0().puff?.(V(x, y, z), n, c, q);
    K.pind(-5.7, -8.7, 5.7, -.3, 0); K.box(-5.7, -.2, -8.7, 5.7, 0, -.3, pr, false); K.box(-5.7, 2.7, -8.7, 5.7, 2.8, -.3, lg, false);
    K.box(-6, 0, -9, -5.7, 2.7, 0, mu); K.box(5.7, 0, -9, 6, 2.7, 0, mu); K.box(-5.7, 0, -9, 5.7, 2.7, -8.7, mu); K.box(-5.7, 0, -.3, 5.7, 2.7, 0, mu);
    for (const x of [-2, 2]) K.box(x - .1, 2.5, -8.7, x + .1, 2.7, -.3, ta, false);
    for (const [x, z] of [[-3.6, -5.6], [0, -5.2], [3.6, -5.6], [-2, -2]]) { K.box(x - .7, 2.62, z - .09, x + .7, 2.68, z + .09, metall, false); K.box(x - .65, 2.58, z - .04, x + .65, 2.62, z + .04, valge, false); }
    for (const x of [-.6, 1.8, 4.2]) { K.box(x - .55, 2.05, -.32, x + .55, 2.55, -.3, new T.MeshBasicMaterial({ color: 0x8fa6b8 }), false); K.box(x - .02, 2.05, -.34, x + .02, 2.55, -.32, ta, false); }
    K.box(-4.1, 0, -.33, -2.9, 2.2, -.3, rooste, false);
    K.uks(-3.5, -.3, PI, { to: null, label: 'Mine õue', w: 1.3 });
    // the iron
    K.asi('puur', -3.7, -6.8, 0, { kg: 0, vana: 1 }); K.asi('pink_joud', 0, -6.6, 0, { kg: 0, vana: 1 }); K.asi('platvorm', 3.6, -6.3, 0, { w: 2.6, d: 2.2 });
    const kangid = [K.asi('kang', -3.7, -6.27, 0, { keskel: true, raud: true, vana: 1, y: 1.406 }), K.asi('kang', 0, -7, 0, { keskel: true, raud: true, vana: 1, y: 1 }), K.asi('kang', 3.6, -6.1, 0, { raud: true, vana: 1, y: .035 })]; for (const q of kangid) K.lahti(q.g);
    K.asi('peeglisein', .6, -8.66, 0, { w: 4, vana: 1 });
    const pragu = K.mat(0xe8eef0); let px = 1.7, py = 2.05; for (const [dx, dy] of [[-.14, -.3], [.09, -.22], [-.2, -.25], [-.02, -.33], [-.17, -.21]]) { const l = Math.hypot(dx, dy), m = K.mesh(new T.BoxGeometry(l, .012, .006), pragu, px + dx / 2, py + dy / 2, -8.62); m.rotation.z = Math.atan2(dy, dx); if (py < 1.7) { const h = K.mesh(new T.BoxGeometry(.32, .007, .006), pragu, px + .15, py + .06, -8.62); h.rotation.z = .5 - py * .2; } px += dx; py += dy; }
    K.asi('kettariiul', 5.25, -4.3, -H2, { raud: true, vana: 1 }); K.asi('kettariiul', 5.25, -3, -H2, { raud: true, vana: 1 }); K.asi('hantliriiul', 5.3, -1.45, -H2, { w: 1.7, vana: 1 }); K.asi('kapid', -5.35, -4, H2, { vana: 1, n: 4 });
    K.asi('kriit', -1.7, -4.7, 0, { vana: 1 }); K.asi('loutsk', 2.9, -2.5, 0, { sein: false, h: 2.2, w: 1.5 }); K.asi('kott', -5, -6.2, 0, { h: 2.6, vana: 1 }); K.asi('ventilaator', -5.1, -8, H2 / 2, { vana: 1 });
    for (const [x, z, a] of [[1.7, -8.2, .3], [-1.9, -8.4, 1.5]]) K.asi('ketas', x, z, a, { raud: true, vana: 1, lamab: true });
    // chalk on the floor
    const kriit = K.mat(0xbdbab2); for (let i = 0; i < 30; i++) { const a = i * 2.4, r = .1 + i % 7 * .09; K.box(-1.7 + Math.sin(a) * r, .002, -4.7 + Math.cos(a) * r, -1.62 + Math.sin(a) * r, .004 + i % 3 * .001, -4.64 + Math.cos(a) * r, kriit, false); }
    // the radio on its shelf, the rules in somebody's handwriting, a tap
    K.box(-5.7, 1.35, -2.3, -5.4, 1.4, -1.5, K.mat(0x8a6a42), false); K.box(-5.66, 1.4, -2.2, -5.46, 1.7, -1.65, rooste, false); K.box(-5.46, 1.46, -2.12, -5.44, 1.64, -1.92, ta, false); K.box(-5.46, 1.5, -1.82, -5.43, 1.58, -1.74, metall, false); K.box(-5.57, 1.7, -2.1, -5.55, 2.2, -2.08, metall, false);
    const r = K.silt('REEGLID\n' + REEGLID.join('\n'), 1.7, 1.5, { bg: '#e9e2cb', fg: '#23324a', font: '"Comic Sans MS","Bradley Hand",cursive', helk: .2 }); r.position.set(.2, 1.45, -.33); r.rotation.y = PI;
    K.box(-5.7, .85, -.95, -5.45, .95, -.55, K.mat(0xd8d4c8), false); K.box(-5.7, 1.1, -.77, -5.55, 1.15, -.73, metall, false);
    const kael = K.inimene({ x: 2, z: -4.4, a: -.5, nimi: 'Kael', pose: 'seisab', look: { muskel: 1, kere: 1.15, top: 0x2c2c30, pyksid: 0x3a3a44, soeng: 'bald', skin: 0xdda585 }, jutt: ['(piiksub) tere', '(piiksub) pane kettad tagasi', '(piiksub) kael on geneetika. ja supp', '(piiksub) ma ei karju. ma ei saa', '(piiksub) see peegel nägi mind esimesena', '(piiksub) raadio on kinni jäänud üheksandast aastast. või sajandist'] });
    // the neck: it goes with him
    const nk = new T.Group(); const nm = K.mat(0xdda585); const n1 = new T.Mesh(new T.CylinderGeometry(.14, .22, .2, 10), nm); n1.position.y = 1.29; nk.add(n1); nk.name = 'kael'; kael.g.add(nk);
    K.valgus(-3.4, 2.4, -5.6, 0xfff2d8, 7, 9); K.valgus(3.2, 2.4, -5.4, 0xfff2d8, 7, 9); K.valgus(-.5, 2.4, -2, 0xffe2b0, 5, 8);
    // poses: the same way out for all, by button or by itself
    let poos = null, pt = 0; const juur = new T.Group(); K.lahti(juur); K.g.add(juur);
    const poosi = (x, z, a, y, pose, cam, sek, lahku) => { const g = g0(), c = g.koht(K, x, z, a); poos = { sec: sek, lahku }; g.P.sc = poos.sc = { x: c.x, y: c.y + y, z: c.z, face: c.face, eye: 1.4, cam: [c.face + cam, .12, 2.8], out: [c.x, c.y, c.z, c.face], pose: m => pose(m, pt) }; }, pysti = () => { if (!poos) return; const g = g0(), q = poos; poos = null; q.lahku?.(); if (g.P.sc === q.sc) g.pysti(); };
    let hant = null; const hantliga = () => { const m = g0().ALL[g0().who].m; hant = new T.Mesh(new T.CylinderGeometry(.03, .03, .26, 6).rotateZ(H2), K.mat(0x555050)); for (const s of [-1, 1]) { const k = new T.Mesh(new T.CylinderGeometry(.09, .09, .06, 10).rotateZ(H2), K.mat(0x7a4a30)); k.position.x = s * .14; hant.add(k); } hant.position.set(0, -.36, .02); m.armR.userData.k.add(hant); };
    const tegu = (id, x, z, label, fn, rr = 1.2) => K.tegu({ id, x, z, r: rr, label, fn, on: () => !poos && !g0().P.sc && g0().S.lugu?.ules != 'tartu_veeriku' });
    const loe = k => (o[k] = (o[k] || 0) + 1);
    tegu('vk_kriit', -1.7, -4, 'Pane kriiti', () => { const n = loe('kriit'); puff(-1.7, 1.1, -4.5, 24, 0xffffff, { sp: 1.2, up: 1.2, s: .07, life: 1.3, g: 1, grow: 1.4 }); fx('pick'); mina(['aevastasin kopsu välja', 'nüüd olen kummitus kellel on lihased', 'kriit läks ninna, sealt ajju'][(n - 1) % 3]); if (n == 3) { add(40, 'kriiti läks rohkem kui tahvlile koolis kunagi'); say(kael, '(piiksub) see oli nädala norm'); } });
    tegu('vk_reeglid', .2, -1.3, 'Loe reegleid', () => { const n = o.reegel = ((o.reegel || 0) % REEGLID.length) + 1; g0().toast(REEGLID[n - 1]); if (n == 5) say(kael, '(piiksub) viies on minu lisatud'); if (n == REEGLID.length) add(30, 'lugesid reeglid lõpuni. esimene inimene ajaloos'); });
    tegu('vk_raadio', -4.8, -1.9, 'Keera raadiot', () => { const n = loe('raadio'); fx('pick'); g0().toast(RAADIO[(n - 1) % RAADIO.length]); if (n == 2) mina('nupp jäi pihku'); if (n == 3) { say(kael, '(piiksub) RAADIOT EI PUUTU', 3); add(30, 'keerasid raadiot. jaam jäi samaks'); } });
    tegu('vk_peegel', 1.6, -7.9, 'Uuri pragu', () => { const n = loe('pragu'); fx('pick'); mina(['mu nägu on kahes tükis', 'vasak pool näeb tugevam välja', 'keegi viskas peegli pihta enda peegelpildiga'][(n - 1) % 3]); if (n == 2) say(kael, '(piiksub) see oli mu kael. ma keerasin liiga ruttu'); });
    tegu('vk_kott', -4.3, -5.9, 'Löö kotti', () => { const n = loe('kott'); fx('hit'); puff(-5, 1.4, -6.2, 10, 0xc8b8a0, { sp: 1.4, up: .8, s: .05 }); mina(['ai', 'kott ei andnud tagasi. seekord', 'sõrm tegi klõps'][(n - 1) % 3]); if (n == 3) add(30, 'peksid tolmu kotist välja'); });
    tegu('vk_hantel', 4.3, -1.5, 'Võta hantel', () => { hantliga(); poosi(4.1, -1.5, -H2, 0, (m, t) => { const k = .5 - .5 * Math.cos(t * 4); m.armR.rotation.set(-.15, 0, -.05); m.armR.userData.k.rotation.x = -.2 - k * 2.1; m.armL.rotation.z = .1; m.head.rotation.x = .1 + k * .2; }, .5, 3.6, () => { hant?.removeFromParent(); hant = null; mina(['see oli üks. kirjuta kuus', 'käsi on nüüd teisest inimesest', 'hantel oli kergem kui eilne pitsade karp'][(loe('hantel') - 1) % 3]); add(30, 'kõverdasid kätt, peegel kinnitab'); }); });
    tegu('vk_ripu', 2.9, -1.6, 'Ripu toru küljes', () => { poosi(2.9, -2.5, 0, .38, (m, t) => { m.armR.rotation.set(-2.95, 0, -.12); m.armL.rotation.set(-2.95, 0, .12); m.legL.rotation.x = .15 + Math.sin(t * 2.2) * .12; m.legR.rotation.x = .1 - Math.sin(t * 2.2) * .12; m.legL.userData.k.rotation.x = m.legR.userData.k.rotation.x = .7; m.head.rotation.x = -.3; }, .4, 7, () => { add(30, 'rippusid nagu pesu'); mina('sõrmed läksid koju ära'); }); g0().hiljem(2.5, () => poos && say(kael, '(piiksub) tõmba ka, mitte ainult ripu')); });
    tegu('vk_kraan', -5, -.9, 'Joo kraanist', () => { const g = g0(); fx('gulp'); g.S.drunk = Math.max(0, (g.S.drunk || 0) - 5); mina(['maitseb toru järgi', 'vesi on pruun aga aus', 'külm nagu mendi süda'][(loe('kraan') - 1) % 3]); add(10, 'jõid roostevett, sai rauda'); });
    tegu('vk_kapp', -4.7, -4, 'Ava kapp', () => { const l = ['ühed märjad sokid, omanikuta', 'pool sinki, kirjaga MASS', 'kiri: kui sa seda loed, pane kettad tagasi', 'Kaela kaelasall, mahuks telgiks', 'hammas. keegi on siin tõsiselt tõmmanud'], n = loe('kapp'); fx('open'); g0().toast(l[(n - 1) % l.length]); if (n <= l.length) add(20, 'tuhnisid võõras kapis'); });
    tegu('vk_ketas', 1.8, -7.6, 'Pane ketas riiulile', () => { fx('hit'); const n = loe('tagasi'); say(kael, n == 1 ? '(piiksub) ...ma nutan' : '(piiksub) veel üks, sa oled kuningas', 3); add(n < 4 ? 60 : 5, 'panid ketta tagasi. keegi ei uskunud'); });
    tegu('vk_vent', -4.4, -7.6, 'Lülita ventilaator', () => { fx('swing'); puff(-5, .6, -7.9, 30, 0x9a9488, { sp: 2.5, up: 1, s: .06, life: 1.4 }); mina(['kogu 2009. aasta tolm lendab', 'köh. see oli kellegi nahk'][(loe('vent') - 1) % 2]); });
    K.tegu({ sc: 1, id: 'vk_lase', x: 0, z: -4, r: 99, on: () => !!poos, label: 'Lõpeta ära', fn: pysti });
    let raadioT = 12, rn = 0;
    K.tick((dt, t) => { pt += dt; if (poos) { if (g0().P.sc !== poos.sc) { poos.lahku?.(); poos = null; } else if ((poos.sec -= dt) <= 0) pysti(); } const lugu = g0().S.lugu?.ules == 'tartu_veeriku'; for (const q of kangid) q.g.visible = !lugu; if (!lugu && (raadioT -= dt) <= 0) { raadioT = 26; g0().toast('raadio: ' + RAADIO[rn++ % RAADIO.length]); } });
    const veer = g0().varu.veeriku = { K, kael, get tee() { return (x, z, a = 0) => { const c = g0().koht(K, x, z, a); return { x: c.x, y: c.y, z: c.z, face: c.face }; }; } };
  }

  Koht({ id: 'tartu_veeriku', nimi: 'Veeriku Gym', x: 115488, z: 114352, a: PI / 2, r: 16, kaugus: 300, takso: [115508, 114362, 0], valis, sees: { saal: { h: 2.7, valgus: { taevas: 0xe8e4d8, maa: 0x5a4a40, jou: 1.5 }, tee: saal } } });
}
