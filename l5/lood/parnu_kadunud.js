// "Kadunud sõber": useless drunk calls, three seconds of him on the big screen (a real render: find that very spot), hot and cold by phone through a crowd that carries you off, a second picture, a sleeping security guard.
// S.lugu.o: kes the lost friend, f phase of the step, a spot of the first picture, v wrong spots, h hints asked, b place of the phone, aku battery, k calls, tyhi empty batteries, e seconds searched, r failed shakes. A running game or a picture being watched is never saved.
Lugu(G => {
  const M = Samm.lovi_mang(G), { T, P, V, clamp, pick } = G, PI = Math.PI, o = () => (G.S.lugu.o ||= {}), F = () => G.varu.festival;
  const X = -13064, Z = 117479, A = -.405, C = Math.cos(A), Si = Math.sin(A);
  // metres of the festival (+z to the sea, the gate at 0, -32) into the city
  const xz = (x, z) => [X + x * C + z * Si, Z - x * Si + z * C], w = (x, z, h = 0) => { const [u, v] = xz(x, z); return [u, G.W.ground(u, v) + h, v]; };
  const kaugus = (x, z) => { const [u, v] = xz(x, z); return Math.hypot(P.p.x - u, P.p.z - v); }, mark = (x, z, nimi, h = 2.2) => [...w(x, z, h), nimi];
  const op = (id, l, fn, sc = 0) => ({ ...G.op('kad:' + id, l, fn), ...(sc ? { sc: 1 } : {}) });
  const SEPAD = ['habe', 'boge', 'vargas', 'euro', 'kerb'];
  const kad = () => { const s = o(); if (!s.kes || s.kes == G.who) s.kes = pick(SEPAD.filter(k => k != G.who)); return s.kes; }, nimi = () => G.ALL[kad()].name, muu = i => SEPAD.filter(k => k != kad() && k != G.who)[i];
  const TEL = { id: 'tel', p: P.p, sy: .35 };
  // what the phone says shows over the player's head, so it has to say whose words they are
  const jutt = (l, fn) => M.jutt(l.map(q => Array.isArray(q) && q[0] === TEL ? [TEL, 'telefon: ' + q[1]] : q), fn);

  // ---------- the spots a picture can be of: where he stands (x, z), where the camera is (c) and what it looks at (a), a hint on the phone (v)
  const KOHAD = {
    uks2: { p: [28.4, -19.15], c: [24.6, -18.4, 1.9], a: [30, -19.15, 1.6], v: 'siin keegi ägiseb. kaks korda' },
    uks5: { p: [28.4, -12.55], c: [24.6, -11.8, 1.9], a: [30, -12.55, 1.6], v: 'siin lõhnab. viis korda hullem' },
    sai: { p: [17.2, -26], c: [16.4, -21.4, 1.9], a: [18, -28.4, 1.9], v: 'keegi küsib mult viis eurot. vorsti eest' },
    baar_a: { p: [-15.2, -25.4], c: [-15.6, -20.6, 1.9], a: [-16.6, -27.4, 1.8], v: 'siin on kraan. ja siis kahetsus' },
    baar_b: { p: [28.2, 8.4], c: [23.4, 8.2, 2], a: [30.4, 6.8, 1.8], v: 'üks naine ütles et ta jalad on surnud' },
    torn: { p: [12.4, 22.4], c: [10.4, 17.8, 2.2], a: [13.6, 24.6, 2.4], v: 'üks mees istub mu pea kohal ja vaatab poid' },
    varav: { p: [0, -28.6], c: [.6, -23.4, 2], a: [0, -31.9, 2.6], v: 'siin öeldakse mulle mine koju' }
  };
  const PEIT = [[-15, -5], [-13, 6], [-8, -2]], VOODI = [-30.15, -27.15], VOODI_J = [-28.3, -25.9], SAI = [18.2, -25.6], VARAV = [0, -29.6], LAVA = [-17, 0];

  // ---------- his security vest and the things left lying
  let vest = null, asjad = null, mirtel = null, ohupall = null;
  const vestiga = on => { const m = G.ALL[kad()].m; if (vest && (!on || vest.parent !== m.torso)) { vest.removeFromParent(); vest = null; } if (!on || vest) return; vest = new T.Group(); const k = G.mat(0xe6f22a), h = G.mat(0xc8ced4), t = G.mat(0x1a1a1e), b = (bw, bh, bd, mt, x, y, z) => G.mesh(new T.BoxGeometry(bw, bh, bd), mt, x, y, z, vest); for (const z of [-.19, .2]) { b(.5, .46, .03, k, 0, .28, z); b(.52, .05, .04, h, 0, .17, z); } for (const x of [-.25, .25]) b(.03, .3, .4, k, x, .2, 0); b(.3, .08, .02, t, 0, .37, .22); b(.3, .08, .02, t, 0, .37, -.21); m.torso.add(vest); };
  const jaljed = on => { if (!on) { asjad?.removeFromParent(); asjad = null; return; } if (asjad) return; const q = KOHAD[o().a]; asjad = new T.Group(); G.mesh(new T.TorusGeometry(.07, .022, 6, 14), G.mat(0xd85a8a), 0, .03, 0, asjad).rotation.x = PI / 2; G.mesh(G.cyl(.05, .05, .13, 7), G.mat(0xd8a45a), .25, .06, .1, asjad).rotation.z = PI / 2; asjad.position.set(...w(q.p[0], q.p[1])); G.scene.add(asjad); };
  const mirtlit = on => { if (!on) { if (mirtel) M.rahvasAra(mirtel); mirtel = null; return; } if (mirtel || !G.W.on(...xz(...PEIT[o().b]))) return; const [x, y, z] = w(...PEIT[o().b]); mirtel = M.inimene({ x, y, z, nimi: 'tantsija Mirtel', pose: 'tantsib', look: { top: 0x2fd0c0, female: 1, age: 29, hair: 0xd8d4cc } }); ohupall = new T.Group(); const g = ohupall; G.mesh(G.sph(.34), new T.MeshBasicMaterial({ color: 0xffe21a }), 0, 2.75, 0, g).scale.y = 1.2; G.mesh(G.cyl(.008, .008, .8, 4), G.mat(0xf2efe6), 0, 2, 0, g); G.mesh(new T.BoxGeometry(.13, .23, .03), new T.MeshBasicMaterial({ color: 0x9ff4ff }), .3, 1.75, .12, g); mirtel.g.add(g); };

  // ---------- him, wherever he is now
  const peida = () => { const g = G.ALL[kad()]; if (g.own !== M.peidus) M.peida(g); };
  const lamama = () => { const g = G.ALL[kad()]; if (g.own?.lm) return; const [x, y, z] = w(...VOODI, .62); M.laval(g, { x, y, z, face: A + PI / 2, pose: M.lamab }); };

  // awake: off the mattress, on his feet beside it
  const pystiJalule = () => { const g = G.ALL[kad()]; M.vabaks(g); g.p.set(...w(-28.6, -26.9)); g.sy = 0; };
  // ---------- the picture on the big screen: a real render of him at that spot, with nobody else of the gang in it
  let pildid = {}, vaatab = null;
  function pilt(k) {
    if (pildid[k]) return pildid[k];
    const u = document.createElement('canvas'); u.width = 512; u.height = 288; const g = u.getContext('2d'), c = G.cam, R = G.R, m = G.ALL[kad()].m, voodis = k == 'telk';
    const q = voodis ? { p: VOODI, c: [-27.6, -24.3, 2.5], a: [-30.3, -27.2, .65] } : KOHAD[k];
    const vana = { p: c.position.clone(), q: c.quaternion.clone(), f: c.fov, a: c.aspect, s: R.getSize(new T.Vector2()), pr: R.getPixelRatio() }, teised = Object.values(G.ALL).map(a => [a.m.g, a.m.g.visible]), mp = m.g.position.clone(), mr = m.g.rotation.clone();
    try {
      for (const [a] of teised) a.visible = false;
      m.g.visible = true; G.pose(m, 0, 0); if (voodis) { M.lamab(m, 0); m.g.position.set(...w(...VOODI, .62)); m.g.rotation.set(0, A + PI / 2, 0); } else { m.armR.rotation.set(-2.6, 0, -.5); m.armL.rotation.set(-.4, 0, .5); m.torso.rotation.z = .18; m.head.rotation.z = -.3; m.g.position.set(...w(...q.p)); const [x, , z] = w(q.c[0], q.c[1]); m.g.rotation.set(0, Math.atan2(x - m.g.position.x, z - m.g.position.z), 0); } if (voodis) vestiga(1);
      c.position.set(...w(q.c[0], q.c[1], q.c[2])); c.lookAt(...w(q.a[0], q.a[1], q.a[2])); c.fov = voodis ? 50 : 46; c.aspect = 16 / 9; c.updateProjectionMatrix(); c.updateMatrixWorld(true);
      R.setPixelRatio(1); R.setSize(512, 288, false); G.W.joonista(R, c); g.drawImage(R.domElement, 0, 0, 512, 288);
    } catch (e) { G.viga('kadunud pilt', e); g.fillStyle = '#223'; g.fillRect(0, 0, 512, 288); }
    R.setPixelRatio(vana.pr); R.setSize(vana.s.x, vana.s.y, false); c.position.copy(vana.p); c.quaternion.copy(vana.q); c.fov = vana.f; c.aspect = vana.a; c.updateProjectionMatrix(); for (const [a, n] of teised) a.visible = n; m.g.position.copy(mp); m.g.rotation.copy(mr);
    g.fillStyle = '#c8302c'; g.beginPath(); g.arc(30, 30, 11, 0, 7); g.fill(); g.font = '400 26px "Lilita One","Arial Black",sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('LIIVAKAST LIVE', 50, 39); g.textAlign = 'center'; g.fillStyle = '#000a'; g.fillRect(0, 248, 512, 40); g.fillStyle = '#ffe27a'; g.fillText(voodis ? 'KUU TÖÖTAJA' : 'PIDULINE NUMBER 1', 256, 277);
    return pildid[k] = u;
  }
  function vaata(k, nahtud) {
    const u = pilt(k), y = F().punkt('lava')[1];
    M.hold({ x: P.p.x, y: P.p.y, z: P.p.z, face: A - PI / 2, eye: 1.5, vaade: M.vaade(w(-18, 0, 6.4), [xz(-33.9, 0)[0], y + 2.8, xz(-33.9, 0)[1]], [68, 34]) });
    vaatab = { t: 0, u, on: 0, nahtud }; M.toon(440, .15, .08);
  }
  const vaatamaha = () => { vaatab = null; F()?.ekraan(null); M.lase(); };
  function vaatamine(dt) {
    const q = vaatab; if (!q) return; if (!M.hoiab) return vaatamaha(); q.t += dt;
    if (!q.on && q.t > .8) { q.on = 1; F().ekraan(g => g.drawImage(q.u, 0, 0, 512, 288)); G.fx('pick'); q.nahtud(); }
    if (q.t > 3.9) vaatamaha();
  }
  const vaatan = l => { if (!vaatab) return false; l.push(op('aitab', 'Lõpeta vaatamine', vaatamaha, 1)); return true; };
  const ekraaninupp = (l, k, sona, nahtud) => { if (kaugus(...LAVA) < 26 && !P.sc && !P.car) l.push(op('ekraan', sona, () => vaata(k, nahtud))); };

  // on a phone the tent hides the sleeper from the camera behind the player: while something happens at the bed he is looked at from inside
  let voodil = 0;
  const voodile = () => { const [x, y, z] = w(-31, -25.9), v = [P.p.x, P.p.y, P.p.z, P.face]; M.hold({ x, y, z, face: A + PI, eye: 1.5, vaade: M.vaade(w(-28.7, -23.3, 2.5), w(-30.1, -27.1, .75), [62, 46]) }, { out: v }); voodil = 1; };

  // ---------- every step: the kit, the screen, he stays away
  const pohi = (dt, t) => { M.tick(dt, t); vaatamine(dt); };
  const samm = (id, q) => ({ id, start() { o().f = ''; o().e = 0; q.start?.(); }, cont() { voodil = 0; vaatab = null; pildid = {}; F()?.ekraan(null); M.lopp(); M.lase(); q.cont?.(); }, todo: q.todo,
    mark: () => M.nyyd || vaatab ? null : kaugus(0, 0) > 75 ? mark(...VARAV, 'festival') : q.mark() || (M.raagib && id != 'kone' ? mark(...LAVA, 'lava') : null), tick(dt, t) { pohi(dt, t); q.tick?.(dt, t); if (voodil && !M.nyyd && !M.raagib) { voodil = 0; M.lase(); } }, opts(l) { if (M.opts(l) || vaatan(l) || P.sc && !voodil) return; const n = l.length; if (!P.sc && (!M.raagib || id == 'kone')) q.opts?.(l); if (M.raagib && l.length == n) l.push(op('edasi', 'Edasi', () => M.kiirusta(), voodil)); }, ok: () => o().f == 'valmis' && !M.raagib && !M.nyyd && !vaatab });

  // ========== 1: the call, two presses
  const kone = samm('kone', {
    start() { G.fx('ring'); G.toast('telefon: ' + nimi() + ' helistab'); jutt([[muu(0), 'kus ' + nimi() + ' on'], [muu(1), 'läks kahekümneks minutiks kemmergusse. eile']]); },
    todo: () => !o().f ? 'võta kõne vastu' : 'küsi kus ta on',
    mark: () => null,
    tick() { peida(); },
    opts(l) {
      const s = o();
      if (!s.f) l.push(op('vasta', 'Võta kõne vastu', () => { s.f = 'kone'; jutt([[TEL, 'ära pane ära. mina olen. vist']]); }));
      else if (s.f == 'kone' && !M.raagib) l.push(op('kys_kus', 'Küsi: kus sa oled', () => jutt([['P', 'kus sa oled'], [TEL, 'siin on suur valge asi'], [TEL, 'oota, mind filmitakse. vaata suurt ekraani'], () => { s.f = 'valmis'; }])));
    }
  });

  // ========== 2: the first picture, and that very spot
  const ekraan1 = samm('ekraan1', {
    start() { const s = o(); s.a = pick(Object.keys(KOHAD).filter(k => k != 'varav' && k != s.a)); s.v = s.h = 0; pildid = {}; },
    todo: () => !o().f ? 'mine lava ette ja vaata suurt ekraani' : o().f == 'nahtud' ? 'leia täpselt see koht kus ta ekraanil seisis. otsi siit' : 'teda pole siin',
    mark: () => !o().f ? mark(...LAVA, 'ekraan') : o().v >= 3 || o().h >= 4 ? mark(...KOHAD[o().a].p, 'vist siin') : null,
    tick() { peida(); if (o().f == 'leitud') jaljed(1); if (o().f == 'leitud' && !M.raagib) jutt([[muu(0), 'käepael ja pool saia. ta oli siin'], () => G.fx('ring'), [TEL, 'ma läksin edasi. siin oli igav'], ['P', 'KUHU'], [TEL, 'inimeste sisse'], () => { o().f = 'valmis'; }]); },
    opts(l) {
      const s = o(); ekraaninupp(l, s.a, s.f ? 'Vaata ekraani uuesti' : 'Vaata suurt ekraani', () => { if (!s.f) { s.f = 'nahtud'; G.hiljem(3.4, () => M.say(muu(1), 'see oli kolm sekundit. jäta meelde v', 2.6)); } });
      if (s.f != 'nahtud') return;
      const k = Object.keys(KOHAD).find(k => kaugus(...KOHAD[k].p) < 2.2);
      if (k) l.unshift(op('otsi', 'Otsi siit', () => { if (k == s.a) { s.f = 'leitud'; G.fx('pick'); G.add(40, 'leidsid õige koha. vale ajal'); } else { s.v++; G.fx('bad'); M.say('P', pick(['ei ole. aga keegi on siin olnud', 'vale koht. taust ei klapi', 'siin on ainult liiv ja häbi', 'ta pole siin. ma vaatasin isegi alla']), 2.6); if (s.v == 3) G.hiljem(2.4, () => M.say(muu(0), 'ma näitan näpuga. häbi on vaadata', 2.6)); } }));
      if (!vaatab) l.push(op('helista', 'Helista talle', () => { s.h++; G.fx('ring'); jutt([['P', 'anna mingi vihje'], [TEL, s.h == 1 ? 'siin on suur valge asi' : s.h == 3 ? 'ma ütlesin juba. suur valge asi. ei, vale kõne' : KOHAD[s.a].v]]); }));
    }
  });

  // ========== 3: hot and cold through the crowd
  const tase = () => { const d = kaugus(...PEIT[o().b]); return d < 3.5 ? 3 : d < 10 ? 2 : d < 22 ? 1 : 0; };
  const sega = (t, k) => [...t].map(c => c != ' ' && Math.random() < k ? '.' : c).join('');
  const KOSTAB = [['ainult kohin ja üks trumm', 'kuuled v. mina ka mitte'], ['ma olen siin kus muusika on', 'siin keegi tantsib mu jala peal'], ['MA KUULEN SIND PEAAEGU', 'soe. su hingeõhk jõuab juba kohale'], ['MA OLEN SINU KÕRVAL', 'ÄRA KARJU KÕRVA']];
  const helista = () => { const s = o(), t = tase(); s.aku -= 7; s.k++; G.fx('ring'); for (let i = 0; i <= t; i++) M.toon(500 + i * 220, .14, .03 + t * .035, 'triangle', .7 + i * .16); G.say(TEL, 'telefon: ' + sega(pick(KOSTAB[t]), [.65, .35, .08, 0][t]), 2.8); if (s.eel !== undefined && t != s.eel) G.toast(t > s.eel ? 'kostab selgemini' : 'kostab kehvemini', t > s.eel ? undefined : 'bad'); s.eel = t; if (s.aku <= 0) { s.aku = 0; s.tyhi++; G.hiljem(1.2, () => { G.fx('bad'); M.say('P', 'aku suri. muidugi', 2.4); }); } };
  let trygi = 0, vit = 0, vaikus = 0;
  const kuum = samm('kuum', {
    start() { const s = o(); s.b = Math.random() * PEIT.length | 0; s.aku = 45; s.k = s.tyhi = 0; delete s.eel; jutt([[TEL, 'helista mulle. ma ütlen kas sa oled soe'], [muu(0), 'aku on nelikümmend viis. ära lobise'], [muu(1), 'tema lobiseb niikuinii kahe eest']]); },
    cont() { trygi = vit = 0; delete o().jahe; /* the clock begins anew with the page */ if (mirtel) mirtlit(0); },
    todo: () => { const s = o(); return s.f ? 'küsi telefon tantsijalt' : s.aku <= 0 ? 'aku tühi. lae saiavankri juures' : `helista ja kõnni hääle poole. kostab ${'▮'.repeat((s.eel ?? -1) + 1)}${'▯'.repeat(3 - (s.eel ?? -1))} aku ${s.aku}%`; },
    mark: () => { const s = o(); return s.aku <= 0 && !s.f ? mark(...SAI, 'pistik') : s.f || s.k >= 9 || s.tyhi ? mark(...PEIT[s.b], 'hääl', 2.6) : null; },
    tick(dt) {
      const s = o(), f = F(); if (M.nyyd?.joon && s.aku <= 0 && kaugus(...SAI) > 5) M.lopp(); peida(); mirtlit(1); if (ohupall) ohupall.visible = kaugus(...PEIT[s.b]) < 10; if (!f) return; const q = PEIT[s.b]; if (mirtel) f.lykka(mirtel.p.x, mirtel.p.z, .9);
      if (trygi > 0) { trygi -= dt; f.lykka(P.p.x, P.p.z, 1.6); }
      const d = f.rahvas(P.p.x, P.p.z); if (d < .12 || trygi > 0 || M.nyyd || P.sc || P.car || kaugus(...q) < 2.5) { vit = 0; return; }
      // the dancers carry him away from the phone and a little sideways, never faster than he walks
      const [u, v] = xz(...q), l = Math.hypot(P.p.x - u, P.p.z - v) || 1, ax = (P.p.x - u) / l, az = (P.p.z - v) / l, j = (.4 + d) * 1.3 * dt, nx = P.p.x + (ax * .8 + az * .6) * j, nz = P.p.z + (az * .8 - ax * .6) * j; if (!G.W.hits(nx, P.p.y + .2, nz, .3, 1.5)) { P.p.x = nx; P.p.z = nz; }
      if ((vit += dt) > 2 && G.t > vaikus) { vaikus = G.t + 9; M.say('P', pick(['rahvas viib mind minema', 'ma ei taha sinna. ma lähen sinna', 'keegi kannab mind kaasa', 'ma tantsin vastu tahtmist']), 2.4); }
    },
    opts(l) {
      const s = o(); if (s.f) return;
      if (s.aku <= 0) { if (kaugus(...SAI) < 3.5) l.push(op('lae', 'Tõmba generaator käima', () => M.vahel({ nimi: 'Uku generaator', nupud: ['Tõmba nööri', 'Lase lahti'], mitu: 8, teeb: () => G.fx('crank'), lopp: () => { s.aku = 30; delete s.eel; G.toast('aku 30%. Uku saia lõhnaga'); } }))); return; }
      if (kaugus(...PEIT[s.b]) < 2.8) l.unshift(op('otsi', 'Küsi tantsijalt telefoni', () => jutt([['P', 'see on mu sõbra telefon'], [mirtel || TEL, 'ta andis selle mulle hoida. ja siis oma püksirihma'], ['P', 'kus ta ise on'], [mirtel || TEL, 'ütles et läheb tööle'], ['P', 'tööle. TEMA'], [mirtel || TEL, 'vaata ekraani, ta on seal jälle'], () => { s.f = 'valmis'; G.add(50, 'leidsid telefoni. omanikku mitte'); }])));
      l.push(G.jahe(G.t < (s.jahe || 0), op('helista', 'Helista', () => { s.jahe = G.t + 2.5; helista(); })));
      if (F()?.rahvas(P.p.x, P.p.z) > .12 && trygi <= 0) l.push(op('trygi', 'Trügi küünarnukkidega', () => M.vahel({ nimi: 'küünarnukid välja', nupud: ['Vasak küünarnukk', 'Parem küünarnukk'], mitu: 8, teeb: () => G.fx('hit'), lopp: () => { trygi = 14; M.say('P', 'TEE VABAKS. MUL ON SÕBER KATKI', 2.6); } })));
    }
  });

  // ========== 4: the second picture
  const VIHJE = () => [[muu(0), 'sinine madrats. kes magab festivalil madratsil'], [muu(1), 'suur valge asi. ta rääkis terve aeg tõtt'], [muu(0), 'õde Maris on telgis. sealsamas']];
  const ekraan2 = samm('ekraan2', {
    start() { o().h = 0; },
    todo: () => !o().nag2 ? 'mine lava ette ja vaata ekraani uuesti' : 'kus see voodi on. mine leia ta üles',
    mark: () => !o().nag2 ? mark(...LAVA, 'ekraan') : o().h >= 2 || o().e > 90 ? mark(...VOODI_J, 'suur valge asi', 3.4) : null,
    tick(dt) { lamama(); vestiga(1); if (o().nag2) o().e += dt; },
    opts(l) {
      const s = o(); ekraaninupp(l, 'telk', s.nag2 ? 'Vaata ekraani uuesti' : 'Vaata suurt ekraani', () => { if (!s.nag2) { s.nag2 = 1; G.hiljem(3.4, () => jutt([[muu(0), 'ta magab. TURVA vestiga'], [muu(1), 'ta sai esimese päevaga ametikõrgendust']])); } });
      if (kaugus(...VOODI_J) < 3.4) l.unshift(op('magaja', 'Vaata kes seal magab', () => { voodile(); jutt([['P', 'meie ostsime piletid. tema saab siit palka'], () => { s.f = 'valmis'; G.add(50, 'leidsid oma turvamehe'); }]); }));
      else if (s.nag2 && !vaatab) l.push(op('vihje', 'Küsi poistelt nõu', () => jutt([VIHJE()[Math.min(2, s.h)], () => { s.h++; }])));
    }
  });

  // ========== 5: wake the guard
  const arata = samm('arata', {
    start() { o().r = 0; jutt([[muu(0), 'ta ei reageeri millelegi'], [muu(1), 'raputa siis kui ta sisse hingab. muidu ta hammustab']]); },
    todo: () => 'raputa ta üles. taba norskamise hetk',
    mark: () => mark(...VOODI_J, 'magaja', 3.4),
    tick() { if (M.nyyd && kaugus(...VOODI_J) > 5) M.lopp(); if (o().f != 'yles') lamama(); vestiga(1); if (o().f == 'yles' && !M.raagib) { pystiJalule(); jutt([[kad(), 'kas minu vahetus on läbi'], ['P', 'mis vahetus'], [kad(), 'ma viskasin kolm inimest välja. üks olin mina ise'], () => { o().f = 'valmis'; }]); } },
    opts(l) { const s = o(); if (s.f || kaugus(...VOODI_J) > 3.4) return; l.push(op('raputa', 'Raputa teda', () => { voodile(); M.noel({ nimi: 'RAPUTA KUI TA NORSKAB', nupp: 'Raputa', mitu: 3, laius: .26 + s.r * .14, kiirus: .9 - s.r * .2, valja: 'Jäta magama', teeb: ok => { G.fx(ok ? 'slap' : 'hit'); M.say(kad(), ok ? pick(['mh. pilet', 'kuhu sa lähed', 'käed puhtad v']) : pick(['nnn. emme', 'veel viis aastat', 'ma olen kapp']), 1.6); }, lopp: (h, n, ara) => { if (ara) return; if (h >= 2 || s.r >= 2) { s.f = 'yles'; if (h < 2) G.toast('õde Maris kallas talle vett kaela. töötas'); G.add(40, 'äratasid turva'); } else { s.r++; M.say(muu(0), 'valel hetkel. ta keeras teise külje', 2.4); } } }); })); }
  });

  // ========== 6: home, but he has a job now
  const koju = samm('koju', {
    start() { pystiJalule(); },
    todo: () => 'vii ta väravast koju. ta on veel vestiga',
    mark: () => mark(...VARAV, 'värav'),
    tick() { vestiga(1); },
    opts(l) {
      const s = o(); if (kaugus(...VARAV) > 4) return; const [x, , z] = w(-3.5, -30.8), tumps = { id: 'tumps', p: V(x, G.W.ground(x, z), z), sy: 0, jutt: 1 };
      l.push(op('vii', 'Vii ta väravast välja', () => jutt([[tumps, 'ahaa. kolleeg. kuhu sa lähed'], [kad(), 'need inimesed viivad mind ära'], [tumps, 'vahetus kestab pühapäevani'], ['P', 'tal on arsti tõend. ta on loll'], [tumps, 'meil kõigil on. mine siis, vest jääb'], [kad(), 'ei jää. see on mu esimene töökoht'], () => { s.f = 'valmis'; G.add(60, 'said sõbra tagasi. palka ta ei saanud'); }])));
    }
  });

  return { id: 'parnu_kadunud', nimi: 'Kadunud sõber', sammud: [kone, ekraan1, kuum, ekraan2, arata, koju], lopp() { vaatab = null; pildid = {}; F()?.ekraan(null); vest?.removeFromParent(); vest = null; jaljed(0); mirtel = null; M.kinni(); } };
});
