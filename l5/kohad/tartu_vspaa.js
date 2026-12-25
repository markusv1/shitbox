// V Spa in the Kvartal centre at Riia 2, here "W Spaa": the big house stays, on its Aleksandri street side a turquoise entrance and a long blue water band high up; inside the desk, the pools with a bubble bath and the saunas, everybody in swimwear. Frame: the middle of the street wall, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TY = 0x138a96, TU = 0x0c4a58, VA = 0xf0f4f2, PUU = 0xb07c4a, PT = 0x6a4428, KI = 0xd8d2c4, KUM = 0xa8b0b4;
  const ujukad = (K, c, naine) => m => { const k = K.mat(c), pane = (g, p, y) => { const q = new T.Mesh(g, k); q.position.y = y; p.add(q); return q; }; pane(new T.CylinderGeometry(.245, .248, .24, 10), m.torso, -.03).scale.z = .95; for (const l of [m.legL, m.legR]) pane(new T.CylinderGeometry(.135, .122, .2, 8), l, -.07); if (naine) pane(new T.CylinderGeometry(.256, .248, .5, 10), m.torso, .26).scale.z = .9; };
  const paljas = (K, o, c) => K.inimene({ ...o, look: { ...o.look, wear: ujukad(K, c, o.look?.woman) } });
  const ketas = (K, m, x, y, z, r, n = 16) => K.mesh(new T.CircleGeometry(r, n), m, x, y, z);
  const laine = (K, m, x0, x1, y, h, z, n) => { const s = new T.Shape(); s.moveTo(x0, y - h); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; s.lineTo(x, y + Math.sin(i * PI / 3) * h * .6); } s.lineTo(x1, y - h); return K.mesh(new T.ShapeGeometry(s), m, 0, 0, z); };
  const tuba = (K, x0, z0, x1, z1, h, sein, porand) => {
    K.pind(x0, z0, x1, z1, 0);
    const t = .2;
    K.box(x0 - t, 0, z0 - t, x1 + t, h, z0, K.mat(sein)); K.box(x0 - t, 0, z1, x1 + t, h, z1 + t, K.mat(sein));
    K.box(x0 - t, 0, z0, x0, h, z1, K.mat(sein)); K.box(x1, 0, z0, x1 + t, h, z1, K.mat(sein));
    K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(H2), K.mat(0xdce6e6, { emissive: 0x303838 }), (x0 + x1) / 2, h, (z0 + z1) / 2);
    if (porand != null) K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-H2), K.mat(porand), (x0 + x1) / 2, .005, (z0 + z1) / 2);
  };
  const silt = (K, t, w, h, x, y, z, a, o = { bg: '#0c4a58', fg: '#e8fbff' }) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; K.g.add(q); return q; };
  const uks = (K, x, z, a, w = 1.6) => { const q = (dx, dy, ww, hh, c, d) => { const m = K.mesh(new T.PlaneGeometry(ww, hh), K.mat(c), x + Math.cos(a) * dx + Math.sin(a) * d, dy, z - Math.sin(a) * dx + Math.cos(a) * d); m.rotation.y = a; return m; }; q(0, 1.2, w + .2, 2.4, PT, .01); q(0, 1.15, w, 2.3, 0x7ac4d0, .02); q(0, 1.15, .06, 2.3, VA, .03); };
  const abi = K => {
    let sc = null;
    const G = () => K.G, maha = () => { const g = G(); if (!sc || g.P.sc !== sc) return; g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); g.P.face = sc.out[3]; const l = sc.lopp; sc = null; l?.(); };
    const istu = (x, y, z, a, pose, cam, lopp) => { const g = G(), c = g.koht?.(K, x, z, a), f = g.P; if (!c || f.sc) return false; sc = f.sc = { x: c.x, y: c.y + y, z: c.z, face: c.face, pose, cam: [c.face + cam[0], cam[1], cam[2]], out: [f.p.x, f.p.y, f.p.z, f.face], lopp }; return true; };
    K.tegu({ id: 'tous', x: 0, z: 0, sc: 1, label: 'Tõuse püsti', fn: maha });
    return { istu, mina: (t, s = 2.4) => G().say(G().P, t, s), punkt: (n, t) => G().add(n, t), heli: n => G().fx?.(n), puh: (x, y, z, n, c, o) => G().puff?.(K.g.localToWorld(new T.Vector3(x, y, z)), n, c, o) };
  };

  Koht({
    id: 'tartu_vspaa', nimi: 'W Spaa', x: 117600.15, z: 114090.75, a: -PI / 4, r: 24, kaugus: 260, etak: [6850894], jata: true, takso: [117594, 114097, .785],
    valis(K) {
      const G = () => K.G, o = K.o, y = World.ground(...K.linna(0, 1.5)) - K.g.position.y;
      const s0 = K.mat(TY, { emissive: 0x06363c }), s1 = K.mat(0x5cd0d8, { emissive: 0x1c5a60 }), kl = K.mat(0x9adce4, { emissive: 0x2a5c64 }), mu = K.mat(0xe8fbff, { emissive: 0x668088 });
      for (const s of [-1, 1]) { K.box(s * 3.3 - .45, y - 1, -.1, s * 3.3 + .45, y + 6.6, .75, s0); K.box(s * 3.3 - .55, y + 6.6, -.1, s * 3.3 + .55, y + 6.85, .85, K.mat(VA), false); }
      K.box(-2.85, y + 3.5, 0, 2.85, y + 6.3, .2, K.mat(TU), false);
      silt(K, 'W SPAA', 5.2, 1.5, 0, y + 5.2, .23, 0, { bg: '#0c4a58', fg: '#9af4ff' });
      silt(K, 'vesi · saun · mullid', 4.6, .55, 0, y + 3.95, .23, 0, { bg: '#0c4a58', fg: '#ffffff' });
      K.box(-4, y + 3.2, 0, 4, y + 3.45, 2.3, K.mat(VA), false); K.box(-4, y + 3.14, 2.2, 4, y + 3.51, 2.36, s1, false);
      K.box(-2.85, y - .5, -.05, 2.85, y + 3.2, .18, kl);
      for (const x of [-2.8, -1.4, 0, 1.4, 2.8]) K.box(x - .05, y, .18, x + .05, y + 3.2, .22, K.mat(VA), false);
      for (const x of [-.18, .18]) K.box(x - .03, y + .9, .22, x + .03, y + 1.5, .3, K.mat(0xc9ced2), false);
      for (const s of [-1, 1]) { const x = s * 7.2; K.box(x - 2.6, y + .5, -.05, x + 2.6, y + 4.2, .14, K.mat(TU), false); for (const [dx, yy, r] of [[-1.3, 2.9, .72], [.9, 2.2, .95], [1.6, 3.6, .38]]) { ketas(K, s1, x + dx, y + yy, .16, r); ketas(K, kl, x + dx, y + yy, .17, r * .78); } laine(K, s0, x - 2.6, x + 2.6, y + 1.5, .45, .19, 18); }
      K.box(-16.5, y + 8.2, -.05, 16.5, y + 13.6, .2, K.mat(TU), false);
      laine(K, s0, -16.4, 16.4, y + 10.2, .9, .23, 54); laine(K, s1, -16.4, 16.4, y + 9.3, .55, .25, 66);
      silt(K, 'veekeskus ja saunamaailm', 14, 1.3, 0, y + 12.6, .24, 0, { bg: '#0c4a58', fg: '#e8fbff' });
      for (let i = 0; i < 26; i++) { const x = -15 + (i * 7.3) % 30, yy = y + 9.8 + (i * 1.7) % 1.9; ketas(K, mu, x, yy, .27 + i * .001, .12 + (i % 3) * .08, 10); }
      for (const s of [-1, 1]) { K.box(s * 4.7 - .35, y - .6, .15, s * 4.7 + .35, y + .55, .85, K.mat(0x55606a)); for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.3 - i * .02, 7, 5), K.mat(0x2a6a3a), s * 4.7 + (i % 2 - .5) * .25, y + .72 + i * .14, .5); }
      K.uks(0, .35, 0, { to: 'kassa', label: 'Mine spaasse', y, w: 2.6 });
      let aur = 0; K.tick(dt => { aur -= dt; if (aur < 0 && G()?.puff) { aur = .45; G().puff(K.g.localToWorld(new T.Vector3((Math.random() < .5 ? -1 : 1) * 3.3, y + 7, .4)), 2, 0xf4fbff, { sp: .2, up: .8, g: -.2, s: .16 }); } });
      const k = K.inimene({ x: 5.6, z: 2.2, y, a: -.4, nimi: 'hommikumantliga mees', pose: 'seisab', jutt: ['käisin autot parkimas. nii nagu olen', 'sees on kolmkümmend kraadi, siin mitte', 'naine ütles kaks tundi, läks viis', 'sussid on kõige tähtsam'], look: { age: 57, top: 0xf4f4f0, bottom: 0xf4f4f0, belly: 1.3 } });
      K.tegu({ id: 'aken', x: -7.2, z: 2, y, r: 1.8, label: 'Vaata mulliakent', fn() { G().say(G().P, K.pick(['mullid seisavad, ju see on kunst', 'sealt paistab soe', 'nina on klaasi vastas']), 2.4); o.aken = (o.aken || 0) + 1; if (o.aken == 1) G().add(15, 'piilusid spaasse'); } });
      K.tegu({ id: 'kylm', x: 5.6, z: 3.3, y, r: 1.1, label: 'Küsi kas külm on', fn() { G().say(k, K.pick(['ei. ma värisen rõõmust', 'varbad on juba sinised', 'mine sisse, ära küsi']), 2.4); } });
    },
    sees: {
      kassa: { h: 4, valgus: { taevas: 0xffffff, maa: 0x8aa0a0 }, tee(K) {
        const o = K.o, A = abi(K);
        tuba(K, -7, -11, 7, 0, 4, 0xbfe0e4, 0xd8d2c4);
        uks(K, 0, -.02, PI, 2.4); K.uks(0, -.15, PI, { to: null, label: 'Mine välja', w: 2.4 });
        uks(K, -6.98, -6, H2); K.uks(-6.85, -6, H2, { to: 'bassein', label: 'Mine basseinidesse' }); silt(K, 'BASSEINID', 1.8, .45, -6.97, 2.8, -6, H2);
        uks(K, 6.98, -6, -H2); K.uks(6.85, -6, -H2, { to: 'saun', label: 'Mine saunadesse' }); silt(K, 'SAUNAD', 1.5, .45, 6.97, 2.8, -6, -H2);
        K.box(-2.2, 0, -8.9, 2.2, 1.1, -8.1, K.mat(TU)); K.box(-2.35, 1.1, -9, 2.35, 1.18, -8, K.mat(VA), false);
        silt(K, 'W SPAA', 3.4, .9, 0, 2.7, -10.98, 0);
        laine(K, K.mat(TY), -7, 7, .9, .35, -10.97, 42);
        for (let i = 0; i < 5; i++) K.box(-6.9 + i * .72, 0, -10.95, -6.25 + i * .72, 2.1, -10.4, K.mat(i % 2 ? PUU : 0xc08e58));
        for (let i = 0; i < 9; i++) K.box(3.4 + (i % 3) * .8, .9 + (i / 3 | 0) * .45, -10.95, 4.1 + (i % 3) * .8, 1.2 + (i / 3 | 0) * .45, -10.5, K.mat([VA, 0x5cd0d8, VA][i % 3]), false);
        K.box(3.3, 0, -10.98, 5.8, .9, -10.45, K.mat(PT));
        K.asi('diivan', -4.6, -.75, PI, { col: TY }); K.iste(-4.6, -.8, PI, { h: .45 });
        K.asi('akvaarium', 5.6, -1, PI); K.asi('lill', -6.3, -9.4, 0);
        K.inimene({ x: 0, z: -9.7, a: 0, nimi: 'administraator Kadi', pose: 'seisab', jutt: ['käepael käele, ujukad jalga', 'ilma ujukateta ei lähe, ka sina mitte', 'saunas istutakse rätiku peal', 'lolluseid teevad täiskasvanud, lapsed vaatavad', 'jalad enne puhtaks'], look: { top: TY, woman: 1, age: 33 } });
        K.tegu({ id: 'pael', x: 0, z: -7.3, label: () => o.pael ? 'Näita käepaela' : 'Osta käepael, 12 €', fn: () => { if (o.pael) return A.mina('piiks. olen sisse ostetud'); if (!K.G.maksa(12)) return A.mina('rahakott on veel kuivem kui mina'); o.pael = 1; A.heli('cash'); A.punkt(60, 'ostsid spaapäeva'); } });
        K.tegu({ id: 'ratik', x: 4.4, z: -9.6, label: 'Laena rätik', fn: () => { const n = o.rätik = (o.rätik || 0) + 1; A.mina(['valge ja kohev. kahju määrida', 'teine veel. ikka kahju', 'mul on kolm rätikut, miks'][(n - 1) % 3]); A.heli('pick'); } });
        K.tegu({ id: 'kapp', x: -5.2, z: -9.6, label: 'Pane riided kappi', fn: () => { A.heli('clank'); o.kapp = (o.kapp || 0) + 1; A.mina(K.pick(['ujukad jalga, autovõti sokki', 'kapp 41, jäta meelde', 'kellegi teise sussid on siin'])); if (o.kapp == 1) A.punkt(20, 'panid riided luku taha'); } });
        K.valgus(-3, 3.5, -5, 0xf0fbff, 10, 12); K.valgus(3, 3.5, -5, 0xfff2dc, 10, 12);
      } },
      bassein: { h: 7, valgus: { taevas: 0xffffff, maa: 0x6aa0b0 }, tee(K) {
        const o = K.o, A = abi(K), x0 = -11, x1 = 11, z0 = -20, z1 = 0, bx0 = -8, bx1 = 1, bz0 = -17, bz1 = -4, D = -1.1, V = -.2;
        tuba(K, x0, z0, x1, z1, 7, 0xcfe8ec, null);
        for (const [a, b, c, d] of [[x0, z0, x1, bz0], [x0, bz1, x1, z1], [x0, bz0, bx0, bz1], [bx1, bz0, x1, bz1]]) { K.pind(a, b, c, d, 0); K.mesh(new T.PlaneGeometry(c - a, d - b).rotateX(-H2), K.mat(KI), (a + c) / 2, .005, (b + d) / 2); }
        K.pind(bx0, bz0, bx1, bz1, (x, z) => z > bz1 - 3 ? D * (bz1 - z) / 3 : D);
        K.mesh(new T.PlaneGeometry(bx1 - bx0, bz1 - bz0 - 3).rotateX(-H2), K.mat(0x2e90b8), (bx0 + bx1) / 2, D, (bz0 + bz1 - 3) / 2);
        const ramp = K.mesh(new T.PlaneGeometry(bx1 - bx0, Math.hypot(3, D)).rotateX(-H2), K.mat(0x58b0cc), (bx0 + bx1) / 2, D / 2, bz1 - 1.5); ramp.rotation.x = -Math.atan(-D / 3);
        for (const [a, b, c, d] of [[bx0, bz0, bx1, bz0 + .02], [bx0, bz0, bx0 + .02, bz1], [bx1 - .02, bz0, bx1, bz1]]) K.box(a, D, b, c, .002, d, K.mat(0x1f6e94), false);
        for (const [a, b, c, d] of [[bx0 - .25, bz0 - .25, bx1 + .25, bz0], [bx0 - .25, bz0, bx0, bz1], [bx1, bz0, bx1 + .25, bz1]]) K.box(a, 0, b, c, .06, d, K.mat(VA), false);
        const vesi = K.lahti(K.mesh(new T.PlaneGeometry(bx1 - bx0, bz1 - bz0 - .6).rotateX(-H2), new T.MeshBasicMaterial({ color: 0x40c8e4, transparent: true, opacity: .42, depthWrite: false }), (bx0 + bx1) / 2, V, (bz0 + bz1 - .6) / 2));
        K.tick((dt, t) => { vesi.position.y = V + Math.sin(t * 1.3) * .02; });
        for (const z of [-15, -10, -5]) { K.box(x0, 1.4, z - 1.6, x0 + .03, 5.4, z + 1.6, K.mat(0x9ad0f0, { emissive: 0x3a6a84 }), false); K.box(x0, 1.4, z - .05, x0 + .05, 5.4, z + .05, K.mat(VA), false); }
        laine(K, K.mat(TY), x0, x1, 1.1, .45, z0 + .02, 60); silt(K, 'ÄRA JOOKSE', 3, .6, -3.5, 3.4, z0 + .03, 0);
        uks(K, x1 - .02, -6, -H2); K.uks(x1 - .15, -6, -H2, { to: 'kassa', label: 'Mine riietusruumi' });
        const jx = -3.5, jz = bz0 + .1; K.box(jx - 1.2, 0, z0, jx + 1.2, 2.2, z0 + 1.4, K.mat(KUM)); const juga = K.lahti(K.mesh(new T.BoxGeometry(1.2, 2.3, .08), new T.MeshBasicMaterial({ color: 0xe0f8ff, transparent: true, opacity: .6, depthWrite: false }), jx, 1, jz)); K.tick((dt, t) => { juga.scale.x = 1 + Math.sin(t * 11) * .06; }); K.box(jx - .7, 2.1, z0 + 1.3, jx + .7, 2.25, jz + .05, K.mat(0x9aa4aa), false);
        const mx = 6.2, mz = -14, R = 2.1;
        K.mesh(new T.CylinderGeometry(R, R, .6, 20, 1, true), K.mat(VA, { side: T.DoubleSide }), mx, .3, mz);
        K.mesh(new T.TorusGeometry(R, .09, 6, 24).rotateX(H2), K.mat(PUU), mx, .6, mz);
        K.mesh(new T.CircleGeometry(R - .03, 20).rotateX(-H2), new T.MeshBasicMaterial({ color: 0x58d4e8, transparent: true, opacity: .75, depthWrite: false }), mx, .46, mz);
        K.ring(mx, mz, R + .05, 0, 1.2);
        let mu = 0, keeb = 0; K.tick((dt, t) => { mu -= dt; keeb = Math.max(0, keeb - dt); if (mu < 0) { mu = keeb ? .15 : .5; A.puh(mx + Math.sin(t * 3.7) * 1.2, .5, mz + Math.cos(t * 2.9) * 1.2, keeb ? 7 : 3, 0xffffff, { sp: .5, up: keeb ? 2 : 1, s: .07 }); } });
        const lesib = (m, t) => { K.G.sit?.(m, t, 1); m.armL?.rotation.set(-.2, 0, 1.35); m.armR?.rotation.set(-.2, 0, -1.35); };
        K.tegu({ id: 'mulli', x: mx, z: mz + R + .7, r: 1.2, on: () => !K.G.P.sc, label: 'Istu mullivanni', fn: () => { if (!A.istu(mx, .2, mz + 1, PI, lesib, [.5, .42, 4.2], () => A.mina('sõrmed on nagu rosinad'))) return; A.heli('splash'); A.mina('oeh, siia ma jäängi', 2.6); o.mull = (o.mull || 0) + 1; if (o.mull == 1) A.punkt(60, 'ligunesid mullivannis'); K.G.hiljem(3.5, () => { keeb = 3; A.mina('need mullid pole kõik minu', 2.6); }); } });
        K.tegu({ id: 'turbo', x: mx - R - .7, z: mz, r: 1.1, on: () => !K.G.P.sc, label: 'Vajuta mullinuppu', fn: () => { keeb = 6; A.heli('crank'); A.mina(K.pick(['MULLID TÄIE VÕIMSUSEGA', 'see keeb nagu supp', 'onu läks vahu alla']), 2.4); } });
        paljas(K, { x: mx + 1, z: mz - .5, y: -.45, a: -.8, nimi: 'mullivanni onu', pose: 'seisab', jutt: ['olen siin hommikust', 'vanus nelikümmend, nahk kaheksakümmend', 'mullid on hinna sees, hinge eest', 'kui ma kaon, otsi põhjast'], look: { age: 59, belly: 1.4 } }, 0x2a4a8a);
        paljas(K, { x: bx1 + 1.2, z: -8, a: -H2, nimi: 'vetelpäästja', pose: 'seisab', jutt: ['ÄRA JOOKSE', 'pomm on keelatud. ilus pomm ka', 'mina ei hüppa järele, just kuivasin', 'sokkidega ei ujuta'], look: { age: 23 } }, 0xd03028);
        const ujuja = paljas(K, { x: -6.2, z: -12, y: V - .2, a: 0, nimi: 'ujuv proua', pose: 'magab', jutt: ['soeng ei tohi märjaks saada', 'mine oma rajale, noormees'], look: { woman: 1, age: 67 } }, 0xc02a6a); let k = 0; K.tick(dt => { if (!ujuja.g) return; k += dt * .7; const L = 9, u = k % (2 * L), edasi = u < L, z = -15.5 + (edasi ? u : 2 * L - u); ujuja.g.rotation.y = edasi ? PI : 0; ujuja.g.position.z = z; const c = K.g.localToWorld(new T.Vector3(-6.2, V, z)); ujuja.p?.set(c.x, c.y, c.z); });
        K.tegu({ id: 'pomm', x: bx1 + .9, z: -12, r: 1, on: () => !K.G.P.sc, label: 'Hüppa pommi', fn: () => { if (!A.istu(-3.5, D + .15, -11, H2, (m, t) => { m.armL?.rotation.set(0, 0, 2.5 + Math.sin(t * 7) * .3); m.armR?.rotation.set(0, 0, -2.5 - Math.sin(t * 7) * .3); }, [-.6, .45, 5], () => A.mina('vesi läks ninna'))) return; A.heli('splash'); A.puh(-3.5, .1, -11, 45, 0xd8f4ff, { sp: 3.5, up: 4.5, s: .13 }); K.G.toast('PLÄRTS'); o.pomm = (o.pomm || 0) + 1; if (o.pomm == 1) A.punkt(70, 'tegid basseini pommi'); } });
        K.tegu({ id: 'juga', x: jx, z: z0 + 2.3, r: 1.4, label: 'Katsu juga', fn: () => { A.heli('splash'); A.puh(jx, .1, jz + .4, 20, 0xd8f4ff, { sp: 2, up: 2, s: .09 }); A.mina(K.pick(['õlad said massaaži', 'see lööb kõvemini kui Torja', 'juga viis soengu ära']), 2.4); } });
        for (const z of [-2.2, -5.4]) { K.box(7.4, 0, z - .4, 9.4, .35, z + .4, K.mat(VA)); K.box(9.4, .35, z - .4, 9.9, .75, z + .4, K.mat(TY)); }
        K.tegu({ id: 'lama', x: 6.7, z: -2.2, r: 1, on: () => !K.G.P.sc, label: 'Heida lamamistoolile', fn: () => { if (!A.istu(8.6, .36, -2.2, -H2, (m, t) => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); m.armL?.rotation.set(0, 0, .3); m.armR?.rotation.set(0, 0, -.3); }, [.9, .5, 3.6])) return; A.mina('ärata mind teisipäeval'); o.lama = (o.lama || 0) + 1; if (o.lama == 1) A.punkt(30, 'puhkasid puhkamisest'); } });
        K.valgus(-4, 5.5, -10, 0xe8fbff, 12, 18); K.valgus(5, 4.5, -13, 0xfff0d8, 9, 13); K.valgus(5, 4, -4, 0xe8fbff, 7, 12);
      } },
      saun: { h: 3.2, valgus: { taevas: 0xfff0d8, maa: 0x7a5a40 }, tee(K) {
        const o = K.o, A = abi(K);
        tuba(K, -8, -10, 8, 0, 3.2, 0xc8b8a0, 0x8a8880);
        uks(K, 0, -.02, PI); K.uks(0, -.15, PI, { to: 'kassa', label: 'Mine riietusruumi' });
        for (const s of [-1, 1]) K.sein(s * 2, -10, s * 2, -.0, { h: 3.2, t: .14, m: K.mat(s < 0 ? PT : 0x6a8a90), uks: [[5, 1.3]] });
        for (let z = -9.6; z < 0; z += .8) K.box(-8, 0, z, -7.97, 3.2, z + .06, K.mat(PT), false);
        for (const [zz, h] of [[-9.2, .9], [-8.2, .45]]) { K.box(-7.9, h - .1, zz - .45, -3.8, h, zz + .45, K.mat(PUU)); K.box(-7.9, 0, zz - .45, -7.6, h - .1, zz + .45, K.mat(PT)); K.box(-4.1, 0, zz - .45, -3.8, h - .1, zz + .45, K.mat(PT)); }
        K.box(-3.4, 0, -9.8, -2.3, .8, -8.7, K.mat(0x3a3a3e)); for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.17, 6, 4), K.mat(i % 2 ? 0x6a665e : 0x54504a), -3.2 + (i % 3) * .34, .9 + (i % 2) * .05, -9.6 + (i / 3 | 0) * .34);
        K.mesh(new T.CylinderGeometry(.22, .18, .34, 10), K.mat(PUU), -3, .17, -7.8); silt(K, '90°', .8, .45, -5.8, 2.4, -9.97, 0, { bg: '#f0e2c0', fg: '#6a2a1a' });
        const aur = (x, y, z, n) => A.puh(x, y, z, n, 0xf4f8f8, { sp: 1.2, up: 1.4, g: -.3, s: .18 });
        const istub = (m, t) => { K.G.sit?.(m, t); m.armL?.rotation.set(-.6, 0, .2); m.armR?.rotation.set(-.6, 0, -.2); };
        K.tegu({ id: 'lava', x: -6, z: -7, r: 1.2, on: () => !K.G.P.sc, label: 'Istu lavale', fn: () => { if (!A.istu(-6.4, .9, -9.2, 0, istub, [.5, .2, 3.2])) return; A.mina('oi kurat kus on soe'); o.lava = (o.lava || 0) + 1; if (o.lava == 1) A.punkt(60, 'higistasid ausalt'); } });
        K.tegu({ id: 'leil', x: -2.9, z: -7.4, r: 1.2, on: () => !K.G.P.sc, label: 'Viska leili', fn: () => { const n = o.leil = (o.leil || 0) + 1; A.heli('splash'); aur(-2.8, 1.1, -9.2, 26); A.mina(['SSSSS', 'kõrvad põlevad', 'veel üks, mehed kannatavad', 'mina lähen välja. kohe. varsti'][(n - 1) % 4], 2.4); if (n == 4) A.punkt(90, 'ajasid onu lavalt minema'); } });
        paljas(K, { x: -4.6, z: -9.2, y: .5, a: 0, nimi: 'saunaonu', pose: 'istub', jutt: ['uks kinni, soe läheb välja', 'see on alles eelsoojendus', 'naine arvab, et olen trennis', 'viska veel, ma veel tunnen jalgu'], look: { age: 66, belly: 1.5 } }, 0x2a3a5a);
        K.box(3.2, .35, -9.7, 7.6, .45, -8.9, K.mat(0x9ac4cc));
        K.box(3.3, 0, -9.7, 3.6, .35, -8.9, K.mat(VA)); K.box(7.2, 0, -9.7, 7.5, .35, -8.9, K.mat(VA));
        silt(K, 'AURUSAUN', 1.8, .45, 5.4, 2.4, -9.97, 0);
        let p = 0; K.tick(dt => { p -= dt; if (p < 0) { p = .35; aur(2.8 + Math.random() * 4.6, .4, -8 + Math.random() * 5, 1); } });
        K.tegu({ id: 'auru', x: 5.4, z: -7.6, r: 1.2, on: () => !K.G.P.sc, label: 'Istu aurusauna', fn: () => { if (!A.istu(5, .45, -9.3, 0, istub, [-.5, .2, 3.2])) return; A.mina('ma ei näe oma käsi'); aur(5, 1, -8.6, 22); o.auru = (o.auru || 0) + 1; if (o.auru == 1) A.punkt(40, 'kadusid auru sisse'); } });
        paljas(K, { x: 7, z: -9.3, y: .1, a: -.5, nimi: 'udus naine', pose: 'istub', jutt: ['kes seal on', 'pane uks kinni, aur jookseb', 'mee mask on näol, ära naerata'], look: { woman: 1, age: 41 } }, 0x8a2a6a);
        K.box(-1.95, 0, -9.9, -1.2, .9, -9.1, K.mat(VA)); K.box(1.2, 0, -9.9, 1.95, .5, -9.1, K.mat(PUU));
        K.mesh(new T.CylinderGeometry(.3, .26, .4, 10), K.mat(PUU), 0, 2.6, -9.6); K.box(-.03, 2.8, -9.95, .03, 3.2, -9.6, K.mat(0x3a3a3e), false);
        K.tegu({ id: 'kylm', x: 0, z: -8.9, r: 1, on: () => !K.G.P.sc, label: 'Tõmba külma vett', fn: () => { A.heli('splash'); A.puh(0, 2.3, -9.3, 40, 0xbfe8ff, { sp: 1, up: -1, g: 9, s: .1 }); A.mina(K.pick(['AAAAA', 'süda jäi korraks seisma', 'nii kaine pole ammu olnud']), 2.4); const g = K.G; if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 15); o.kylm = (o.kylm || 0) + 1; if (o.kylm == 1) A.punkt(50, 'kallasid endale külma vett'); } });
        K.tegu({ id: 'vesi', x: -1.3, z: -8.4, r: .9, on: () => !K.G.P.sc, label: 'Joo vett', fn: () => { A.heli('gulp'); A.mina(K.pick(['elu tuli tagasi', 'maitseb nagu vesi. kahtlane'])); } });
        K.valgus(-5, 2.6, -6, 0xffc080, 8, 10); K.valgus(5, 2.6, -6, 0xc8f0ff, 7, 10); K.valgus(0, 2.8, -4, 0xfff0e0, 7, 10);
      } }
    }, tapp: []
  });
}
