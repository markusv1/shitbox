// The propeller of all levels: how one lies on it, what the gang says, the buttons, and for the small maps (levels 2 and 3) the flight itself. The part and its mosaic are Models.big (people.js).
// Levels 4 and 5 fly in l4/osad/propeller.js, level 1 in game.js. Loaded before the file of the level.
// Propeller.lend(E) gives { algus(), maandu(), nulli(), tick(dt, t), klahv(code), nupuks(), L }; P.lend is set in the air: { liigu(dt, t, x, y), asend(m, t), mootor, out: where a save puts him }.
const Propeller = (() => {
  const R = s => s.trim().split(/\s*\|\s*/), PI = Math.PI, hyp = Math.hypot, $ = i => document.getElementById(i), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.random() * l.length | 0], wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const POISID = {
    kerb: R('suits kustub, sõida aeglasemalt | tuhk lendab mulle silma, ilus | siin üleval ei keela keegi suitsu | kaabu on kinni teibitud, ära muretse | ma puhusin just pilve juurde | kopsud on täis, sellepärast ma püsingi'),
    habe: R('OLEN LIIGA RASKE, LIHAS TÕMBAB ALLA | vajun. TÕUSEN. see on jõutõmme | iga meeter on üks kordus | kolmsada meetrit bitsepsiga | habe on roolis | propeller tahab ka shotti'),
    vargas: R('kelle aknad need on, lahti on | siit on näha kõik autod korraga | JORRR | vali maja, ma viskan köie | veri valgus pähe, seal oligi ruumi | su ema näeb pealt samasugune välja | jorr'),
    boge: R('zzzz | kas me oleme juba töölt ära | zzz vasakule zzz | ära ärata, ma lendan unes | kes selle voodi sisse lülitas | zzz üks longero palun'),
    euro: R('kütusekulu null koma kolm Laudurit sajale | takso oleks olnud 11 eurot, me oleme plussis | kõrgus korda rumalus jagatud viiega | ma arvutasin, me kukume aprillis | propelleri amort on neli aastat | katusepind on siin 4200 ruut'),
    geg: R('OODAKE, MUL ON VASTUTUUL | ma olen siin, all, vasakul | keegi ei hoia mu kätt | mul on vist teistpidi peal | kas ma tohin ka ees lennata. ei v | kajakas arvas et ma olen prügi')
  };
  const TOUS = R('KÄIVITA POISID | mootorid sooja ja minek | selili, jalad ette, au sisse | tõmba nöörist, ära küsi | KÕIK SELILI');
  // each flies in his own way: place in the wedge [side, ahead, up]
  const RIVI = { habe: [2.7, 4.6, .3], kerb: [-2.9, 5.2, .5], euro: [4.9, 7.4, 1], vargas: [-5, 7.8, 1.3], boge: [.3, 9.5, 2.1], geg: [-7.4, 4, -2.6] };
  const jarg = () => { const viim = new Map(); return l => { let v = viim.get(l) || []; const q = pick(l.filter(s => !v.includes(s))) || pick(l); v.push(q); if (v.length > l.length * .7) v.shift(); viim.set(l, v); return q; }; }; // no line again before most of the others

  // ---------- the part of level 1 and how one lies
  const osaKeha = m => m.propO ||= (() => { const o = Models.big(); o.rotation.order = 'YXZ'; o.visible = false; m.body.add(o); return o; })();
  function selili(cv, m, t, f, o, sp, stiil, ph = 0) { // f 0 stands .. 1 lies on the back, as in level 1
    const q = osaKeha(m); q.visible = f > .05 && cv.cur > 2.4; o.a = (o.a || 0) + (o.dt || 0) * (17 + f * 9); q.position.z = .14 + f * .22; q.rotation.set(0, 0, f > .02 ? o.a : 0); if (f < .02) return; const g = m.g, face = o.face;
    g.rotation.order = 'YXZ'; g.rotation.set(-PI / 2 * f + Math.sin(t * 3 + ph) * .05 * f, face + (o.keer || 0), (o.kald || 0) * f); g.position.x += Math.sin(face) * .85 * f; g.position.z += Math.cos(face) * .85 * f; g.position.y += .8 * f;
    m.armL.rotation.set(0, 0, 1.35 * f); m.armR.rotation.set(0, 0, -1.35 * f); m.legL.rotation.set(Math.sin(t * 6 + ph) * .1, 0, .12 * f); m.legR.rotation.set(-Math.sin(t * 6 + ph) * .1, 0, -.12 * f); m.head.rotation.x = .5 * f;
    if (f < .6) return; if (stiil == 'kerb') { m.armR.rotation.set(-2.2 + Math.sin(t * .8) * .25, 0, .5); m.armR.userData.k.rotation.x = -1.4; } // smokes
    else if (stiil == 'habe') { const k = Math.sin(t * 1.1); m.armL.rotation.set(-1.6, 0, .3); m.armR.rotation.set(-1.6, 0, -.3); m.armL.userData.k.rotation.x = m.armR.userData.k.rotation.x = -1.1 - k * .8; } // bench press against nothing
    else if (stiil == 'vargas') { g.rotation.z += PI; g.position.y += .1; m.armL.rotation.z = 2.4; m.armR.rotation.z = -2.4; } // upside down
    else if (stiil == 'boge') { m.head.rotation.set(-.2, .5, .3); m.armL.rotation.set(.3, 0, .5); m.armR.rotation.set(-.2, 0, -1.1); m.legL.rotation.x = -.35; } // asleep
    else if (stiil == 'euro') { m.armL.rotation.set(-1.5, 0, -.25); m.armL.userData.k.rotation.x = -.9; m.armR.rotation.set(-1.5 + Math.sin(t * 7) * .12, 0, .35); m.armR.userData.k.rotation.x = -.9; m.head.rotation.x = .75; } // counts on his palm
    else if (stiil == 'geg') { const k = t * 5; m.armL.rotation.z = 1.4 + Math.sin(k) * .7; m.armR.rotation.z = -1.4 - Math.cos(k) * .7; m.legL.rotation.x = Math.sin(k) * .6; m.legR.rotation.x = -Math.sin(k) * .6; }
  }

  // the round button never lies on a story button, the open task list or another control: it steps aside, and hides when there is no room
  const TEEL = '#use button,#todo.open #todoBox,#todo>button,#joy,#pad button,#tools button,#raadio,#suund,#kohas,#gauge,#moodikud';
  function koht(b) {
    b.style.cssText = ''; if (!b.offsetWidth) return; const t = [...document.querySelectorAll(TEEL)].filter(e => e.offsetWidth && getComputedStyle(e).visibility != 'hidden').map(e => e.getBoundingClientRect()), j = $('joy').getBoundingClientRect();
    const vaba = () => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && !t.some(q => r.left < q.right + 3 && r.right > q.left - 3 && r.top < q.bottom + 6 && r.bottom > q.top - 6); }; if (vaba()) return;
    const yle = Math.min(j.height ? j.top : innerHeight, ...[...document.querySelectorAll('#use button')].filter(e => e.offsetWidth).map(e => e.getBoundingClientRect().top));
    for (const [x, y] of [[5, 150], [5, j.height ? innerHeight - j.top + 8 : 150], [5, innerHeight - yle + 10], [164, 96], [161, 34]]) { b.style.left = x + 'px'; b.style.bottom = y + 'px'; if (vaba()) return; } b.style.cssText = 'visibility:hidden';
  }

  // ---------- the buttons: a round one beside the stick, "down" in the place of hitting while in the air, one with a key on a computer
  function nupud(o) { // o: play(), lendab(), algus(), maandu(), klahv(), alla(on). Gives a function that draws them: { on, L, sisu, nimi }
    let ulesTxt = '';
    const stiil = document.createElement('style'); stiil.textContent = `#bProp,#propG{display:none;touch-action:none}.lendab.touch.playing #pad #bProp{display:block;order:0;background:#c94b3a;font-size:15px;line-height:1.15}#pad :is(#bSwear){order:-1}#pad :is(#bPiss,#bJump){order:1}.lendab :is(#bHit,#bKeti){display:none!important}:is(#bProp,#propG) small{display:block;font-size:11px;opacity:.85}
      .touch.playing #propG.on{display:block;position:fixed;left:161px;bottom:34px;width:56px;height:56px;padding:0;border-radius:50%;border:2px solid #fff6df88;background:#8a5a1ce0;color:#fff6df;font-weight:700;font-size:11px;line-height:1.1;z-index:4;translate:var(--nv) calc(-1*var(--na))}.lendab #propG{display:none!important}@media(orientation:landscape) and (max-height:500px){.touch.playing #propG.on{left:5px;bottom:150px;width:48px;height:48px;font-size:10px}.touch.playing:has(#todo.open) #propG.on{left:164px;bottom:96px}/* the open task list reaches down to where it stands */}@media(orientation:portrait),(min-height:501px){.touch.playing #propG.on{left:158px;bottom:26px;width:48px;height:48px;font-size:10px}.touch:has(#propG.on) #bTask{left:158px;bottom:79px;width:48px;height:48px;font-size:12px}.touch:has(#propG.on) #bKeti{left:158px;bottom:132px;width:48px;height:48px;font-size:14px}}@media(max-width:375px) and (orientation:portrait){.touch.playing #propG.on,.touch:has(#propG.on) :is(#bTask,#bKeti){left:153px;width:42px;height:42px;font-size:9px}}@media(max-width:365px) and (orientation:portrait){.touch #joy{left:12px}.touch.playing #propG.on,.touch:has(#propG.on) :is(#bTask,#bKeti){left:145px}}
      #propV{display:none;position:fixed;right:16px;bottom:10px;z-index:4;pointer-events:auto;min-height:38px;padding:4px 14px;border:0;border-radius:5px;background:#8a5a1c;color:#fff6df;box-shadow:0 3px 0 #0007}.playing:not(.touch) #propV.on{display:block}:is(.driving,.istub,.kino) :is(#bProp,#propG,#propV){display:none!important}`; document.head.append(stiil);
    const bP = document.createElement('button'), bV = document.createElement('button'), bG = document.createElement('button'); bG.id = 'propG'; bP.id = 'bProp'; bV.id = 'propV'; $('pad').append(bP); $('pad').after(bV, bG); bG.addEventListener('pointerdown', e => { e.preventDefault(); if (o.play()) o.lendab() ? o.maandu() : o.algus(); }); bP.setAttribute('aria-label', 'Propeller');
    bP.addEventListener('pointerdown', e => { e.preventDefault(); if (o.lendab()) { o.alla(true); try { bP.setPointerCapture(e.pointerId); } catch { } } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) bP.addEventListener(n, () => { o.alla(false); }); bV.addEventListener('click', () => { if (o.play()) o.klahv(); bV.blur(); });
    return ({ on, L, sisu = '' }) => { const ohus = !!L && !L.katus, m = Math.max(0, Math.round(L?.y1 || 0)), k = `Alla<small>${m} m</small>`, k2 = `Propel<wbr>ler${sisu && `<small>${sisu}</small>`}`, v = ohus ? `<kbd>B</kbd>Maandu, ${m} m` : `<kbd>B</kbd>Propeller${sisu && ', ' + sisu}`; document.body.classList.toggle('lendab', ohus); bG.classList.toggle('on', on); if (bG.dataset.k != k2) bG.innerHTML = bG.dataset.k = k2; koht(bG); if (ohus && bP.dataset.k != k) bP.innerHTML = bP.dataset.k = k; bV.classList.toggle('on', on || !!L); if (bV.dataset.k != v) bV.innerHTML = bV.dataset.k = v; const j = $('bJump'), u = L ? 'Üles' : ''; if (j && u != ulesTxt) { ulesTxt = u; if (u) { j.dataset.v = j.textContent; j.textContent = u; } else if (j.dataset.v) j.textContent = j.dataset.v; } };
  }

  // ---------- the flight over a small map
  const OKS = R('KUUSK, KURAT | puu ei liikunud eest ära | okas on kohas millest ma ei räägi | mets lööb tagasi | see puu oli siin enne ka v | käbi suus, tasuta'), SEIN = R('KES SELLE MAJA SIIA PANI | sein võitis | TÄHED. nii palju tähti | ninaluu, tere hommikust'), MAAS = R('jalad on alles, loe üle | maandumine kuus, stiil kaks | kõik elus, kahjuks | siin me siis oleme | propeller on soe, ära katsu | muru, kallis muru'), KATUS = R('ilus katus, tilgub läbi | siit näeb kõiki kes tööl käivad | katus peab. praegu'), TUUL = R('tuul puhub püksisäärest sisse, kraest välja | putukas suus, tasuta lõuna | keegi hoidku mu õlut | kõrvad läksid lukku, vaikus, ilus | siit paistab mets. ja mets');
  // E: P, cv, cam, key, held, touch, T (THREE), play(), saab() may he fly here now (a text says why not, '' yes), man() his figure, poisid() who comes along, pose, pind(x, z, y) what is under one at that height, sein(x, y, z) 'puu' | 'sein' | '', piir(x, z) the same point inside the map, keskele(x, z) where the map goes on, lagi highest, kiirus, serv the line at the edge, maas(g) a friend is down, say, toast, puff, fx, hiljem, maandus()
  function lend(E) {
    const { P, cv, key, held, T } = E, V = (x, y, z) => new T.Vector3(x, y, z), J = jarg(); let L = null, kaim = [], alla = false, juttT = 5, nT = 0, luba = false, vihje = 0;
    const pilt = nupud({ play: E.play, lendab: () => !!L, algus: () => algus(), maandu: () => maandu(), klahv: () => klahv('KeyB'), alla: v => { alla = v; } }), nupuks = () => pilt({ on: !!L || luba, L });
    function algus() {
      const m = E.saab(); if (L || P.drink || m) { if (m && !L) E.toast(m, 'bad'); return false; } for (let y = 1.9; y < 5; y += .5) if (E.sein(P.p.x, P.p.y + y, P.p.z) == 'sein') { E.toast('lagi on ees', 'bad'); return false; }
      L = { sp: 0, vy: 9, a: P.face, w: 0, kald: 0, f: 0, t: 0, y0: P.p.y + 12, spinn: 0, keer: 0, y1: 0, d0: cv.dist, out: [P.p.x, P.p.y, P.p.z, P.face], o: {}, maandu: 0, mootor: 0, liigu, asend }; cv.yaw = P.face; P.lend = L; P.v.set(0, 0, 0); P.ground = P.wasG = false; E.fx('crank'); E.fx('swing'); E.say(P, J(TOUS), 1.8); if (!vihje++) E.toast(E.touch ? 'pulgast sõidad, ÜLES ja ALLA paremal' : 'WASD sõidad, Space üles, X alla, B maandub', 'huge');
      E.poisid().forEach((g, i) => { const k = { g, t: -.3 - i * .35, f: 0, o: { a: rnd(0, 6) } }; k.fn = (dt, t) => kaimLiigub(k, dt, t); g.own = k.fn; kaim.push(k); }); nupuks(); return true;
    }
    function lahti(k, kohe) { const g = k.g; kaim.splice(kaim.indexOf(k), 1); if (g.m.propO) g.m.propO.visible = false; if (g.own !== k.fn) return; g.own = null; g.m.g.rotation.set(0, g.face, 0); g.v.set(0, 0, 0); g.sy = 0; if (kohe) { g.p.set(P.p.x + rnd(-1.6, 1.6), P.p.y, P.p.z + rnd(-1.6, 1.6)); } g.p.y = E.pind(g.p.x, g.p.z, g.p.y + .5); E.maas(g); }
    function lopp(kohe) { if (!L) return; cv.dist = L.d0; L = null; P.lend = null; alla = false; P.v.set(0, 0, 0); const q = E.man().propO; if (q) q.visible = false; for (const k of [...kaim]) kohe ? lahti(k, 1) : k.maas = 0; nupuks(); }
    const nulli = () => { lopp(true); for (const k of [...kaim]) lahti(k, 1); kaim = []; luba = false; nupuks(); };
    function maandu() { if (L) { L.maandu = L.maandu ? 0 : 1; L.y0 = null; } }
    const klahv = c => { if (c == 'KeyB' && E.play()) L ? maandu() : algus(); };
    function maha(y) { const l = L, kat = y > 2.4; P.p.y = y; lopp(false); P.ground = P.wasG = true; E.fx('hit'); E.puff(V(P.p.x, y + .1, P.p.z), 14, E.tolm || 0xb9ab92, { sp: 2.2, up: .8, g: 2, s: .07, life: .8, grow: 2 }); if (l.t > 4) E.say(kaim.length && Math.random() < .5 ? pick(kaim).g : P, J(kat ? KATUS : E.MAAS || MAAS), 2.4); E.maandus?.(l); }
    function liigu(dt, t, x, y) {
      const l = L; if (!l) { P.lend = null; return; } l.t += dt; const up = !l.spinn && (key.Space || held.jump), al = !l.spinn && (key.KeyX || alla); if (up) l.maandu = 0; P.ground = P.wasG = false; l.f += (1 - l.f) * Math.min(1, dt * 4); l.mootor = Math.min(1, l.t * 1.5) * (l.spinn ? .6 : .5 + Math.min(.5, l.sp / 40));
      if (!l.spinn) cv.yaw -= x * Math.abs(x) * 1.75 * dt; const da = wrap(cv.yaw - l.a), w = clamp(da * 3.2, -1.9, 1.9); if (!l.spinn) l.a += w * dt; l.w += (w - l.w) * Math.min(1, dt * 5); l.kald += (clamp(l.w * .5, -.7, .7) - l.kald) * Math.min(1, dt * 4); P.face = l.a; if (!cv.free) cv.pitch += (.27 - cv.pitch) * Math.min(1, dt * 1.2); cv.dist += (7.2 - cv.dist) * Math.min(1, dt * 2); if (Math.abs(x) > .75) y = Math.max(y, .55);
      // near the edge he is turned back softly, and never comes over it
      const s = Math.sin(l.a), c = Math.cos(l.a), ees = 4 + l.sp * 1.1, ex = P.p.x + s * ees, ez = P.p.z + c * ees, [ix, iz] = E.piir(ex, ez), valjas = hyp(ex - ix, ez - iz) > .3; if (valjas && l.sp > 0) { const [mx, mz] = E.keskele(P.p.x, P.p.z), b = wrap(Math.atan2(mx - P.p.x, mz - P.p.z) - cv.yaw); cv.yaw += Math.sign(b) * Math.min(Math.abs(b), 2.6 * dt); if (!l.serv || l.t - l.serv > 20) { l.serv = l.t; E.toast(E.serv, 'bad'); } }
      const siht = l.spinn || l.maandu ? 0 : (y > .1 ? y * E.kiirus : y < -.2 ? y * 6 : 0) * (valjas ? .45 : 1); l.sp += clamp(siht - l.sp, -22 * dt, 12 * dt);
      const q0 = E.pind(P.p.x, P.p.z, P.p.y), h = P.p.y - q0; l.y1 = h; let vy = 0; if (l.y0 !== null) { vy = 10; if (P.p.y > l.y0 || al || y < -.3 && l.t > 1) l.y0 = null; } if (up) { vy = 11; l.y0 = null; } if (al || l.maandu) vy = -Math.min(11, 2.2 + h * .9); if (l.spinn) vy = -Math.min(4, 1.5 + h); else if (!al && !l.maandu && l.sp > 4) for (const d of [.4, .9, 1.5]) { const X = P.p.x + s * l.sp * d, Z = P.p.z + c * l.sp * d; if (E.pind(X, Z, P.p.y + 9) > P.p.y - 2) vy = Math.max(vy, 9); } if (P.p.y > E.lagi && vy > 0) vy = 0; l.vy += (vy - l.vy) * Math.min(1, dt * (vy < 0 && h < 5 ? 7 : 3.2));
      const n = Math.max(1, Math.ceil(Math.abs(l.sp) * dt / .5)), kinni = E.sein(P.p.x, P.p.y, P.p.z); let mis = ''; for (let i = 0; i < n && !mis; i++) { const nx = P.p.x + s * l.sp * dt / n, nz = P.p.z + c * l.sp * dt / n; if (!kinni && (mis = E.sein(nx, P.p.y, nz))) break; [P.p.x, P.p.z] = E.piir(nx, nz); }
      let ny = P.p.y + l.vy * dt; if (l.vy > 0 && !kinni && E.sein(P.p.x, ny + .3, P.p.z) == 'sein') { ny = P.p.y; l.vy = 0; } P.p.y = ny; P.v.set(s * l.sp, l.vy, c * l.sp);
      if (mis) { const v = l.sp; if (Math.abs(v) < 5) { l.sp = -Math.sign(v) * 1.5; if (!l.maandu) l.y0 = P.p.y + 5; } else { l.sp = -3; l.spinn = 1.8; l.maandu = 0; l.y0 = null; E.fx('smash'); E.fx('ow'); E.puff(V(P.p.x, P.p.y + 1, P.p.z), 12, mis == 'puu' ? 0x3f7a3a : 0xffd23f, { sp: 3, up: 2, g: 3, s: .1, life: 1 }); E.say(P, J(mis == 'puu' ? OKS : SEIN), 2.6); } }
      if (l.spinn) { l.spinn = Math.max(0, l.spinn - dt); l.keer = l.spinn * l.spinn * 1.9; if (!l.spinn) { l.keer = 0; l.y0 = P.p.y + 7; } } l.o.dt = dt;
      const q = E.pind(P.p.x, P.p.z, Math.max(P.p.y, ny - l.vy * dt)); if (P.p.y <= q + .03) { P.p.y = q; if (l.vy <= .1 && (al || l.maandu || l.spinn || l.t > 2 && l.sp < 5)) return maha(q); l.vy = Math.max(0, l.vy); } if ((l.ot = (l.ot || 0) - dt) < 0 && q < 2.4 && !E.sein(P.p.x, q + .6, P.p.z)) { l.ot = .5; l.out = [P.p.x, q, P.p.z, P.face]; }
    }
    function asend(m, t) { const l = L; if (!l) return; l.o.face = l.a; l.o.keer = l.keer; l.o.kald = l.kald; selili(cv, m, t, l.f, l.o, l.sp, l.t > 3 && !l.spinn ? 'mina' : ''); }
    // the gang in a wedge in front of the camera, down beside him when he lands
    function kaimLiigub(k, dt, t) {
      const g = k.g, m = g.m, l = L; k.t += dt; k.o.dt = dt; m.g.visible = true; m.g.scale.setScalar(1); if (k.t < 0) { E.pose(m, t, 0); m.g.position.copy(g.p); m.g.rotation.set(0, g.face, 0); return; } if (k.t - dt < 0) E.fx('swing'); const a = l ? l.a : P.face, s = Math.sin(a), c = Math.cos(a); let tx, ty, tz;
      if (l) { let [x, z, y] = RIVI[g.id] || [3, 3, 0]; if (E.cam.aspect < 1) x *= .62; if (g.id == 'habe') y += -Math.abs(Math.sin(t * .35)) * 3.2 + 1; if (g.id == 'boge') { x += Math.sin(t * .23) * 4; y += Math.sin(t * .31) * .8; } if (g.id == 'geg') z += Math.sin(t * .4) * 3; tx = P.p.x + s * z + c * x; tz = P.p.z + c * z - s * x; ty = P.p.y + y; if (l.y1 < 6) ty = Math.max(ty, P.p.y + .4); }
      else { const i = kaim.indexOf(k), b = a + (i % 2 ? -1 : 1) * (.7 + (i >> 1) * .55), r = 1.8 + (i >> 1) * .5; tx = P.p.x + Math.sin(b) * r; tz = P.p.z + Math.cos(b) * r; if (E.sein(tx, P.p.y + .6, tz)) { tx = P.p.x; tz = P.p.z; } ty = P.p.y; }
      [tx, tz] = E.piir(tx, tz); const D = hyp(tx - g.p.x, tz - g.p.z), e = 1 - Math.exp(-dt * (l ? 3.4 : 2.6)), vx = l ? P.v.x : 0, vz = l ? P.v.z : 0; g.p.x += vx * dt + (tx - g.p.x - vx * dt) * e; g.p.z += vz * dt + (tz - g.p.z - vz * dt) * e; if (D > 90) g.p.set(tx, ty, tz); const y0 = E.pind(g.p.x, g.p.z, Math.max(g.p.y, P.p.y) + (l ? 9 : .5)) + (l ? 1.2 : 0); g.p.y += clamp(Math.max(ty, y0) - g.p.y, -7 * dt - e * 2, 16 * dt + e * 2);
      const lahi = !l && D < 1.2 && Math.abs(g.p.y - ty) < .8; k.f += ((lahi ? 0 : 1) - k.f) * Math.min(1, dt * 4); g.face = lahi ? g.face + wrap(Math.atan2(P.p.x - g.p.x, P.p.z - g.p.z) - g.face) * Math.min(1, dt * 5) : a; g.v.set(0, 0, 0); if (!l) { k.maas = (k.maas || 0) + dt; if (lahi && k.f < .1 || k.maas > 5) { lahti(k, k.maas > 5); return; } }
      E.pose(m, t, 0); m.g.position.copy(g.p); m.g.rotation.set(0, g.face, 0); k.o.face = g.face; k.o.kald = l ? l.kald : 0; selili(cv, m, t, k.f, k.o, 0, g.id, g.ph); const dx = m.g.position.x - E.cam.position.x, dz = m.g.position.z - E.cam.position.z; m.g.visible = dx * dx + dz * dz > 4; g.sy = -.6 * k.f;
    }
    function tick(dt) {
      if (L && (P.lend !== L || E.saab())) { const m = P.lend === L && E.saab(); if (m) { P.p.y = E.pind(P.p.x, P.p.z, P.p.y); E.toast(m, 'bad'); } lopp(true); }
      for (const k of [...kaim]) if (k.g.own !== k.fn) { if (k.g.m.propO) k.g.m.propO.visible = false; kaim.splice(kaim.indexOf(k), 1); }
      if (L && !L.spinn && (juttT -= dt) < 0) { juttT = rnd(5, 9); const l = kaim.filter(k => k.f > .8); if (E.vaikne?.()) return; if (l.length && Math.random() < .75) { const g = pick(l).g; E.say(g, J(POISID[g.id] || TUUL), 2.6); } else E.say(P, J(TUUL), 2.6); }
      if ((nT -= dt) < 0) { nT = .2; luba = E.play() && !E.saab(); nupuks(); }
    }
    return { algus, maandu, nulli, tick, klahv, get L() { return L; }, get kaim() { return kaim; } };
  }
  return { R, POISID, TOUS, RIVI, jarg, selili, nupud, lend };
})();
