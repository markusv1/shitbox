// A side story at the original Shitbox. The night clock and the other guests wait.
// Only elapsed seconds go in the save. Replaying a frame needs no timeouts or random choices.
const Broko = {
  make({ broko, W, V, pose, cam, WHO, TUB, OWAY, EAR, say, save, pause, touch, state, hide }) {
    const T = THREE, PI = Math.PI, $ = id => document.getElementById(id);
    const END = 53, CALL = 15, DAWN = 44, active = () => Number.isFinite(state().broko) && state().broko >= 0 && !done(), done = () => state().broko === END;
    const clamp = x => Math.max(0, Math.min(1, x)), mix = (a, b, k) => a + (b - a) * k;
    const u = (t, a, b) => clamp((t - a) / (b - a)), ease = k => k * k * (3 - 2 * k);
    // Borrow the sauna guest's model, leaving his game position and interactions intact.
    const { m, p } = broko, leg = m.legL.userData.k, wrap = new T.Group();
    wrap.visible = false;
    leg.add(wrap);
    for (let i = 0; i < 5; i++) {
      const strip = W.mesh(W.cyl(.093, .096, .058, 10), i % 2 ? W.M.white : W.mat(0xffebcc), 0, -.09 - i * .043, 0, wrap);
      strip.rotation.z = i % 2 ? .1 : -.1;
    }
    const group = new T.Group();
    group.visible = false;
    W.scene.add(group);
    let cast, hidden = [], lastLine = null;
    // The doubles let Kak or Boge play their part even when chosen as the player.
    // Allocate them only when someone actually talks to Broko.
    function actors() {
      const man = o => { const a = Models.man(o); group.add(a.g); return a; };
      const boys = Object.fromEntries(Object.entries(WHO).map(([id, [, o]]) => [id, man(o)]));
      const mari = man({ woman: true, hair: 0x6b3a1e, hairStyle: 'bun', suit: null, height: .97 });
      const medics = [man({ hair: 0x2b1c14 }), man({ hair: 0xd9b35a, stache: false, height: 1.06 })];
      for (const a of medics) { a.blur.visible = false; Models.cloth.parameedik(a); W.bake(a.g); }
      const phone = Models.telefon(), van = Models.kiirabi(), bed = Models.kanderaam();
      boys.euro.armL.userData.k.add(phone);
      phone.position.set(0, -.36, .04);
      const piece = new T.Group();
      W.mesh(new T.IcosahedronGeometry(.098, 0), W.mat(0xb24b2c), 0, 0, 0, piece).scale.set(1.25, .6, .9);
      W.mesh(new T.IcosahedronGeometry(.053, 0), W.mat(0xffc887), .068, .02, 0, piece);
      group.add(van.g, bed, piece);
      return { ...boys, mari, medics, phone, van, bed, piece };
    }
    const lines = [
      [0, 'Kak', 'Broko, sa pole terve õhtu sõnagi öelnud.'],
      [2.4, 'Broko', 'Hoian homseks.'],
      [4.3, 'Broko', 'Zzz…'],
      [6, 'Kak', 'Broko! Keris!'],
      [7.6, 'Mari', 'Broko sääre küljest kukkus tükk liha ära!'],
      [10, 'Kak', 'Ma hoian jalga. Mari, keera side ümber!'],
      [12, 'Mari', 'Keegi helistage kiirabisse!'],
      [15, 'Kak', '112? Shitbox. Broko jäi laval magama ja kukkus vastu kerist.'],
      [18, '112', 'Juba keerame sisse.'],
      [19.3, 'Kerb', 'Kelle liha see kerise juures on?'],
      [21, 'Kak', 'Broko liha, kurat!'],
      [22.7, 'Kiirabi', 'Kas siin on kõik paljad? Kus kannatanu on?'],
      [25, 'Boge', 'Kõik on korras! Ma olen arst!'],
      [27.4, 'Boge', 'Jätke siia käärid, pintsetid ja natuke sidet. Võite minna.'],
      [30.5, 'Kiirabi', 'Doktor, te jääte tünni. Broko tuleb meiega.'],
      [33.5, 'Mari', 'Ettevaatust, tal on jalg seotud.'],
      [36.2, 'Kak', 'Broko, kas ma toon su liha kaasa?'],
      [39, 'Broko', 'Homme.'],
      [41, 'Kiirabi', 'Sõidame haiglasse.'],
      [44, '', 'Järgmisel hommikul  ·  08.12'],
      [46.5, 'Kõik', 'Tere hommikust, Broko!'],
      [48.25, 'Kak', 'Eilset mäletad?'],
      [49.6, 'Broko', 'Mitte midagi.'],
      [51, 'Broko', 'Kes mul ühe soki jalga pani?']
    ];
    const line = $('brokoLine'), call = $('brokoCall');
    call.textContent = (touch ? '' : 'F  ·  ') + 'Palu Kakil helistada 112';
    function caption(t) {
      const q = lines.findLast(l => t >= l[0]);
      if (q === lastLine) return;
      lastLine = q;
      line.firstElementChild.textContent = q[1];
      line.lastElementChild.textContent = q[2];
      $('brokoTime').textContent = t < 18 ? 'Broko liha  /  Saun' : t < 33 ? 'Broko liha  /  Tünn' : t < DAWN ? 'Broko liha  /  112' : 'Broko liha  /  Hommik';
      call.hidden = !(t >= 12 && t < CALL);
    }
    function place(a, t, x, y, z, yaw, speed = 0, sit = false) {
      pose(a, t, speed, { sit });
      a.g.visible = true;
      a.g.position.set(x, y, z);
      a.g.rotation.set(0, yaw, 0, 'YXZ');
      a.head.rotation.y = Math.sin(t * 1.8) * .09;
    }
    function sit(t) { place(m, t, p.x, p.y, p.z, broko.f, 0, true); }
    function idle() {
      if (group.visible) reset();
      wrap.visible = done();
    }
    function view(x, y, z, a, b, c) {
      cam.position.set(x, y, z);
      cam.lookAt(a, b, c);
      cam.updateMatrixWorld();
    }
    function bend(a, t, k) {
      a.g.position.y -= .35 * k;
      a.torso.rotation.x = .84 * k;
      for (const l of [a.legL, a.legR]) { l.rotation.x = -1.2 * k; l.userData.k.rotation.x = 1.45 * k; }
      a.armL.rotation.x = (-.19 + .2 * Math.sin(t * 8)) * k;
      a.armR.rotation.x = (-.19 - .2 * Math.sin(t * 8)) * k;
    }
    // A lying man's origin is at his heels. Keep his back just above the board.
    function lying(t, x, y, z, yaw) {
      place(m, t, x + .87 * Math.sin(yaw), y + .19, z + .87 * Math.cos(yaw), yaw);
      m.g.rotation.x = -PI / 2;
      m.armL.rotation.z = .04;
      m.armR.rotation.z = -.04;
    }
    function sauna(t) {
      const { euro, mari, piece, phone } = cast;
      const nod = ease(u(t, 3.2, 5)), slip = u(t, 5.7, 6.6), down = ease(u(t, 6.6, 7.6));
      sit(t);
      m.body.rotation.z = 0;
      m.head.rotation.x = nod * .72 * (1 - slip);
      m.torso.rotation.x += nod * (.32 + .04 * Math.sin(t * 5)) * (1 - slip);
      if (slip) {
        const k = ease(slip);
        m.g.position.lerp(V(5.15, 1.24, -1.75), k).lerp(V(4.8, .39, -1.65), down);
        m.g.rotation.set(-PI / 2 * down, mix(broko.f, 0, k) + PI / 2 * down, -.42 * Math.sin(PI * slip), 'YXZ');
        m.body.position.y *= 1 - down;
        m.torso.rotation.x += .64 * Math.sin(PI * slip);
        m.armL.rotation.x -= 1.4 * Math.sin(PI * slip);
        for (const l of [m.legL, m.legR]) { l.rotation.x *= 1 - down; l.userData.k.rotation.x *= 1 - k; }
        m.armR.rotation.z = -Math.sin(PI * down) * 1.9;
      }
      if (t >= 6.6) {
        const k = u(t, 6.6, 7.45);
        piece.visible = true;
        piece.position.set(5.25 - .65 * k, mix(1.32, .27, k) + 1.8 * k * (1 - k), -.99 - .26 * k);
        piece.rotation.z = k * 6;
      }
      const run = ease(u(t, 6.5, 9.1)), kneel = ease(u(t, 8.6, 9.6));
      place(euro, t, mix(1.55, 4.38, run), .2, -.98, mix(PI / 2, PI, run), run > 0 && run < 1 ? 3 : 0);
      place(mari, t, mix(.8, 4.32, run), .2, mix(-1.1, -2.37, run), mix(PI / 2, 0, run), run > 0 && run < 1 ? 3 : 0);
      bend(mari, t, kneel);
      bend(euro, t, kneel * (1 - ease(u(t, 14.5, 15.4))));
      if (t >= CALL) {
        phone.visible = true;
        euro.armL.rotation.set(...EAR[0]);
        euro.armL.userData.k.rotation.set(...EAR[1]);
        euro.g.rotation.y = -1.7;
      }
      wrap.scale.y = .1 + .9 * u(t, 9.5, 11.6);
      if (t < 5.7) view(p.x + .7, 2, -1.55 - .5 * u(t, 0, 5.7), p.x, 1.87, p.z);
      else if (t < 8.2) view(2.12, 2.15, -.55 - 1.65 * slip, mix(p.x, 4.85, ease(slip)), 1.59 - .87 * down, mix(p.z, -1.67, ease(slip)));
      else if (t >= CALL) view(2.24, 1.94, -1.2, 4.27, 1.28, -1.57);
      else view(2.12, 2.72, -1.65, 4.04, .71, -1.65);
    }
    // Follow the existing driveway, turning so the back doors face the house.
    const stop = V(-1, 0, OWAY[3][1]), road = new T.CatmullRomCurve3([
      V(OWAY[1][0], 0, OWAY[1][1]), V(-11, 0, 25), V(-5, 0, 21), V(-2, 0, 20), stop
    ]);
    function ambulance(t, morning) {
      const { van } = cast, away = u(t, 41, 44);
      const k = morning ? 1 - (1 - u(t, 44, 46.5)) ** 2 : 1 - (1 - u(t, 18, 21.3)) ** 2 - away * away;
      const pos = road.getPointAt(k), dir = road.getTangentAt(k);
      van.g.visible = true;
      van.g.position.copy(pos);
      van.g.rotation.y = Math.atan2(dir.x, dir.z) * (1 - ease(u(k, .9, 1)));
      for (const w of van.wheels) w.rotation.x = k * road.getLength() / .38;
      van.lamps.forEach((l, i) => { l.visible = !morning && (Math.sin(t * 9) > 0) === !i; });
      const open = morning ? ease(u(t, 46, 46.7)) : ease(u(t, 21, 21.7)) - ease(u(t, 40, 41));
      van.doors.forEach((door, i) => { door.rotation.y = (i ? -1 : 1) * open * 1.65; });
      return pos;
    }
    function yard(t, tall) {
      const { boge, euro, habe, vargas, kerb, mari, medics } = cast;
      const pos = ambulance(t, false);
      place(boge, t, TUB.x - .66, .57, TUB.z - .53, .81, 0, true);
      boge.armR.rotation.x = t > 24.7 ? -1.6 + Math.sin(t * 7) * .44 : -.5;
      boge.armR.userData.k.rotation.x = -.62;
      place(habe, t, -5.8, 0, 11.6, .35);
      place(vargas, t, -3.4, 0, 11.45, -.25);
      place(kerb, t, -2.35, 0, 12, -.63);
      place(euro, t, -2.15, 0, 13.25, -.9);
      place(mari, t, -2.6, 0, 14.19, -.77);
      const approach = ease(u(t, 20.8, 23.8));
      if (approach) medics.forEach((a, i) => place(a, t, mix(-2.25 + 2.5 * i, -4.25 + i * .9, approach), 0,
        mix(21, 15.75 + i * .36, approach), -2.5, approach < 1 ? 4 : 0));
      if (t < 21) view(pos.x + (tall ? 8 : 5), 3.2, pos.z - (tall ? 6 : 4), pos.x, 1.05, pos.z);
      else if (t < 24.8) view(tall ? -2.45 : -2.6, 3.5, tall ? 18.74 : 18.1, -4.22, 1, 13.72);
      else if (t < 30.5) view(-3.78, 1.87, 15.44, -5.51, 1.28, 13.16);
      else view(-5.41, 2.05, 13.69, -3.84, 1.26, 15.96);
    }
    function pickup(t, tall) {
      const { medics, bed } = cast;
      ambulance(t, false);
      // The orderlies crouch in the sauna, then carry him out through the front door.
      const inside = t < 35.5, lift = ease(u(t, 33.65, 35.3)), walk = u(t, 35.5, 39.2), load = ease(u(t, 39.2, 40.1));
      const x = inside ? 3.94 : stop.x, z = inside ? -1.63 : mix(6.52, 17.12, walk) + 2.7 * load;
      const yaw = inside ? PI / 2 : 0, y = inside ? .2 : 0;
      bed.visible = true;
      bed.position.set(x, y + lift * .45 + load * .2, z);
      bed.rotation.y = yaw;
      lying(t, x, bed.position.y + .5 * lift, z, yaw);
      medics.forEach((a, i) => {
        const d = i ? -1.16 : 1.16;
        place(a, t, x + d * Math.sin(yaw) + (i ? -1 : 1) * load * 1.35, y, z + d * Math.cos(yaw) - load * 2.7,
          yaw + (i ? 0 : PI), walk > 0 && walk < 1 ? 3 : 0);
        bend(a, t, 1 - lift);
        if (lift === 1) {
          a.armL.rotation.x = a.armR.rotation.x = -.21;
          a.armL.userData.k.rotation.x = a.armR.userData.k.rotation.x = -.12;
        }
      });
      if (inside) view(tall ? 2.08 : 2.65, 2.52, -.18, 3.82, 1, -1.65);
      else if (t < 38.7) view(x + (tall ? 4.53 : 3.3), 2.45, z + 1.45, x, .95, z);
      else view(tall ? -2.7 : -2.35, 2.54, 14.35, -1, 1.16, 18.43);
    }
    // Keep the aisle and both ambulance doors clear as the friends turn to follow Broko.
    const welcome = ['euro', 'mari', 'habe', 'kerb', 'vargas', 'boge'];
    function morning(t, tall) {
      const pos = ambulance(t, true);
      if (t < 46.5) return view(pos.x + 5.5, 3.2, pos.z - 5, pos.x, 1.15, pos.z);
      const k = ease(u(t, 46.5, 49.4));
      place(m, t, stop.x, .62 * (1 - u(t, 46.5, 47.15)), mix(19.03, 16.3, k), PI + .85 * k, k < 1 ? 1.5 : 0);
      m.torso.rotation.z = .08 * Math.sin(t * 6) * (1 - k);
      m.head.rotation.x = .48 * ease(u(t, 50.2, 51));
      welcome.forEach((id, i) => {
        const a = cast[id], side = i % 2 ? 1 : -1, row = Math.floor(i / 2);
        const x = stop.x + side * (2.6 - .8 * row), z = 16.45 + .55 * row;
        place(a, t, x, 0, z, Math.atan2(m.g.position.x - x, m.g.position.z - z));
        const wave = ease(u(t, 46.5, 46.9)) * (1 - ease(u(t, 48.3, 49.2)));
        const arm = side > 0 ? a.armL : a.armR;
        arm.rotation.x = -2.6 * wave;
        arm.rotation.z = side * wave * (.4 + .32 * Math.sin(t * 8 + i));
        arm.userData.k.rotation.x = -.35 * wave;
      });
      if (t < 49.6) view(stop.x, tall ? 4.5 : 3.05, tall ? 9.75 : 13.65, stop.x, 1.14, 17.25);
      else view(stop.x - 1, 1.52, 15.2, stop.x, 1.37, 16.3);
    }
    const sounds = [[6.55, 'sizzle'], [7.4, 'hit'], [10.8, 'pick'], [15, 'ring'], [18, 'kiirabi'], [20.1, 'kiirabi'], [21.4, 'horn'], [40.9, 'clank'], [41.3, 'kiirabi'], [46.3, 'horn']];
    function tick(dt) {
      if (!group.visible) {
        cast ||= actors();
        hidden = hide().filter(o => o.visible);
        for (const o of hidden) o.visible = false;
        group.visible = true;
        document.body.classList.add('broko');
        Sound.loops(false, null, 0);
      }
      const s = state(), prev = s.broko, t = s.broko = Math.min(END, prev + dt);
      if (done()) { reset(); save(); return false; }
      for (const [at, fx] of sounds) if (prev < at && at <= t) Sound.fx(fx);
      caption(t);
      const tall = cam.aspect < 1;
      for (const obj of group.children) obj.visible = false;
      cast.phone.visible = m.g.visible = false;
      wrap.visible = t >= 9.5;
      wrap.scale.y = 1;
      if (t < 18) sauna(t);
      else if (t < 33) yard(t, tall);
      else if (t < 41) pickup(t, tall);
      else if (t < DAWN) {
        const pos = ambulance(t, false);
        view(pos.x - (tall ? 6 : 4), 2.6, pos.z - 5, pos.x, 1.3, pos.z);
      } else morning(t, tall);
      W.setTime(.34 + .66 * ease(u(t, 42, 45)), cam.position);
      W.tick(t, false);
      return true;
    }
    function reset() {
      for (const o of hidden) o.visible = true;
      hidden = [];
      group.visible = false;
      document.body.classList.remove('broko');
      lastLine = null;
      wrap.scale.y = 1;
      m.g.visible = true;
    }
    function cont() {
      if (!active() && !done()) delete state().broko;
      if (!done() || !Salv.obj(state().brokoJutt)) delete state().brokoJutt;
    }
    function talk() {
      if (active() || state().mode !== 'play') return;
      if (done()) return say(broko, 'Ma ei mäleta sedagi, et ma siin olin.', 3, 1.3);
      state().broko = 0;
      save();
    }
    const gossip = {
      euro: 'Ma panin Broko liha karpi. Karbi eest on ta mulle viieka võlgu.',
      kerb: 'Ma küsisin, kelle liha. Kak röökis üle õue, et BROKO LIHA!',
      boge: 'Broko liha oleks ma ise ka kinni õmmelnud. Nad ei jätnud ju nõela.',
      habe: 'Kui ma ütlesin, et mul on valku vaja, siis Broko liha ma küll ei mõelnud.',
      vargas: 'Kes mu autost Broko liha leidis? Ma otsin seda karpi hommikust saadik.'
    };
    // One remark per friend, only when there is room for idle conversation.
    function chat(g, amb) {
      const id = g.npc || g.id, heard = state().brokoJutt ||= {};
      if (!gossip[id] || heard[id]) return false;
      amb(g, gossip[id], 4);
      heard[id] = true;
      return true;
    }
    call.onclick = () => {
      if (active() && state().broko >= 12 && state().broko < CALL) state().broko = CALL - .001;
    };
    $('brokoPause').onclick = pause;
    $('brokoLeave').onclick = () => { if (!active()) return; delete state().broko; reset(); save(); };
    addEventListener('keydown', e => {
      if (!active() || state().mode !== 'play' || ['Escape', 'KeyM'].includes(e.code)) return;
      e.stopImmediatePropagation();
      if (e.repeat) return;
      if (e.code === 'KeyF' || e.code === 'KeyE') call.click();
      if (e.code === 'Backspace') $('brokoLeave').click();
    }, true);
    return { p, m, wrap, active, done, talk, chat, reset, cont, idle, tick, get cast() { return cast; } };
  }
};
