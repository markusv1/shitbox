// Kõpu tuletorn: the massive white square tower with four stepped buttresses and a red top; the stair runs inside the south buttress, on top the gallery and the view. Frame: the door in the south buttress looks +z.
{
  const PI = Math.PI, VA = 0xf1eee4, V2 = 0xdedad0, PU = 0xb0342a, KI = 0x9a958a, AK = 0x2a3038, X = -145709.8, Z = 55854, H = 30.5;
  const PROF = [[11.3, -3], [11.2, 5], [10.1, 10], [9.1, 10.4], [8.4, 16], [7.4, 16.4], [5.9, 22], [5.1, 23]];
  const keha = (K, P, lahe) => {
    const prof = lahe ? PROF : [PROF[0], PROF[1], PROF[6]], W = 3.4;
    P.toru(VA, 0, -3, 0, 5.6 * Math.SQRT2, 5 * Math.SQRT2, 28.5, 4, PI / 4);
    for (let k = 0; k < 4; k++) {
      const c = Math.cos(k * PI / 2), s = Math.sin(k * PI / 2), p = (u, r, y) => [s * r + c * u, y, c * r - s * u], m = k % 2 ? V2 : VA, n = k % 2 ? VA : V2;
      for (let i = 0; i < prof.length - 1; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1]; P.nel(y1 - y0 < 1 && lahe ? KI : m, p(-W, r0, y0), p(W, r0, y0), p(W, r1, y1), p(-W, r1, y1)); P.nel(n, p(W, r0, y0), p(W, 4.6, y0), p(W, 4.6, y1), p(W, r1, y1)); P.nel(n, p(-W, 4.6, y0), p(-W, r0, y0), p(-W, r1, y1), p(-W, 4.6, y1)); }
      const [r, y] = prof[prof.length - 1]; P.nel(KI, p(-W, r, y), p(W, r, y), p(W, 4.6, y), p(-W, 4.6, y));
      if (!lahe) continue;
      for (const [u, yy, rr] of [[0, 7, 10.82], [0, 13, 8.84], [0, 19, 6.7], [-4.3, 12, 5.34], [4.3, 18, 5.22]]) { if (Math.abs(u) > 4) { P.nel(AK, p(u - .3, rr, yy), p(u + .3, rr, yy), p(u + .3, rr - .04, yy + 1), p(u - .3, rr - .04, yy + 1)); continue; } P.nel(KI, p(-.55, rr + .03, yy - .15), p(.55, rr + .03, yy - .15), p(.55, rr - .25, yy + 1.35), p(-.55, rr - .25, yy + 1.35)); P.nel(AK, p(-.35, rr + .07, yy), p(.35, rr + .07, yy), p(.35, rr - .17, yy + 1.15), p(-.35, rr - .17, yy + 1.15)); }
    }
    P.toru(KI, 0, 25.2, 0, 5 * Math.SQRT2, 5.5 * Math.SQRT2, .4, 4, PI / 4); P.toru(VA, 0, 25.6, 0, 5.5 * Math.SQRT2, 5.5 * Math.SQRT2, .6, 4, PI / 4); P.nel(0x8a8478, [-5.5, 26.2, 5.5], [5.5, 26.2, 5.5], [5.5, 26.2, -5.5], [-5.5, 26.2, -5.5]);
    P.toru(PU, 0, 26.2, 0, 3.7, 3.7, 4, 16); if (lahe) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + .39, x = Math.sin(a) * 3.73, z = Math.cos(a) * 3.73, dx = Math.cos(a) * .25, dz = -Math.sin(a) * .25; P.nel(AK, [x - dx, 27.6, z - dz], [x + dx, 27.6, z + dz], [x + dx, 28.6, z + dz], [x - dx, 28.6, z - dz]); }
    if (lahe) LAAS.latern(K, P, { y: H, g: 5.1, r: 2.4, h: 3.2, kate: PU, sein: PU, pelgud: 20 });
    else { P.toru(0x3a3a3e, 0, 30.2, 0, 5, 5, .5, 8); P.toru(0x9fd0e0, 0, 30.7, 0, 2.4, 2.4, 2.8, 8); P.toru(PU, 0, 33.5, 0, 2.8, .1, 2.4, 8); }
  };
  const uks = (P, y0 = 0) => { P.kast(KI, -1.05, y0, 11.15, 1.05, 2.75, 11.34); P.kast(0x5a3422, -.75, y0, 11.2, .75, 2.45, 11.4); P.kast(0x2a2a2a, .4, 1.1, 11.4, .5, 1.2, 11.43); };
  Koht({
    id: 'kopu_tuletorn', nimi: 'Kõpu tuletorn', x: X, z: Z, a: -.1, r: 34, kaugus: 700, etak: [6073681], takso: [-145709.5, 55796, 0],
    valis(K) {
      const P = LAAS.pliiats(K); keha(K, P, 1); uks(P);
      // signpost by the door and a bench
      P.kast(0x5a4636, 3.9, -.5, 13.9, 4.05, 1.4, 14.05); const s = K.silt('KÕPU TULETORN', 2.2, .5, { bg: '#f1eee4', fg: '#7a2a20' }); s.position.set(3.97, 1.65, 14.06); K.g.add(s);
      P.lopp(); LAAS.kiir(K, H + 2);
      K.takista(-5.6, -4, -5.6, 5.6, 40, 5.6); K.takista(-3.4, -4, 5.6, 3.4, 22, 11.2); K.takista(-3.4, -4, -11.2, 3.4, 22, -5.6); K.takista(5.6, -4, -3.4, 11.2, 22, 3.4); K.takista(-11.2, -4, -3.4, -5.6, 22, 3.4); K.takista(3.9, -1, 13.9, 4.05, 1.4, 14.05);
      K.asi('pink', -5, 14, 0);
      K.uks(0, 11.35, 0, { to: 'trepp', label: 'Mine torni', w: 1.5 });
      LAAS.tegu(K, 'vaata', -2.5, 14.5, 'Vaata üles', () => LAAS.ytle(K, 'yles', ['Eesti kuulsaim tuletorn. ja paksem ka', 'seinad on nii paksud et opel mahuks sisse', 'kael jäi kangeks']));
      K.inimene({ x: 2.6, z: 13, a: -.4, nimi: 'piletimüüja Liivi', pose: 'seisab', jutt: ['üles üle saja astme, alla sama palju', 'lift on remondis viissada aastat', 'torn on vanem kui su opel', 'ülevalt näed merd kolmest küljest', 'kukkuda ei tohi, pilet ei kata'], look: { top: 0x8a3a2e, hair: 0xb8a080, age: 57, female: 1 } });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS.pliiats(K); keha(K, P, 0); P.lopp(); },
    sees: {
      // the stone stair: from the door up to the landing 8 m higher
      trepp: { h: 11, valgus: { taevas: 0xfff0d8, maa: 0x9a8a76 }, tee(K) {
        const P = LAAS.pliiats(K), Y = 8, y = z => Math.max(0, Math.min(Y, (9.5 - z) / 16 * Y)), SE = 0xe4ddcc, S2 = 0xcfc7b4, KV = 0x8d867a, W = 1.3;
        K.pind(-W, -6.5, W, 11.3, (x, z) => y(z)); K.pind(-2.6, -9.6, 2.6, -6.5, Y);
        P.nel(KV, [-W, 0, 11.3], [W, 0, 11.3], [W, 0, 9.5], [-W, 0, 9.5]);
        for (let i = 0; i < 40; i++) { const z0 = 9.5 - i * .4, z1 = z0 - .4, h = (i + 1) * .2; P.nel(i % 2 ? 0x9a9386 : KV, [-W, h, z0], [W, h, z0], [W, h, z1], [-W, h, z1]); P.nel(0x6e685e, [-W, h - .2, z0], [W, h - .2, z0], [W, h, z0], [-W, h, z0]); }
        for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) { const z0 = 11.3 - i * 2, z1 = Math.max(-6.5, z0 - 2), a = [s * W, 0, z0], b = [s * W, 0, z1], c = [s * W, y(z1) + 3, z1], d = [s * W, y(z0) + 3, z0]; if (z1 >= z0) continue; s < 0 ? P.nel(i % 2 ? SE : S2, a, b, c, d) : P.nel(i % 2 ? SE : S2, b, a, d, c); } K.takista(s < 0 ? -W - .4 : W, -1, -6.5, s < 0 ? -W : W + .4, 12, 11.6); }
        for (let i = 0; i < 9; i++) { const z0 = 11.3 - i * 2, z1 = Math.max(-6.5, z0 - 2); P.nel(0xbdb6a4, [-W, y(z0) + 3, z0], [-W, y(z1) + 3, z1], [W, y(z1) + 3, z1], [W, y(z0) + 3, z0]); }
        // the wall with the door
        P.nel(SE, [W, 0, 11.3], [-W, 0, 11.3], [-W, 3, 11.3], [W, 3, 11.3]); P.kast(0x5a3422, -.7, 0, 11.27, .7, 2.3, 11.3); K.takista(-W, -1, 11.3, W, 4, 11.7);
        // little windows with sky, lamps between them
        for (const [z, s] of [[7, -1], [1.5, 1], [-4, -1]]) { const yy = y(z) + 1.3, x = s * (W - .02); P.kast(KV, x - .03, yy - .1, z - .45, x + .03, yy + .9, z + .45); P.kast(K.mat(0xbfe4ff, { emissive: 0x88aacc }), x - .05, yy, z - .32, x + .05, yy + .8, z + .32); P.kast(K.mat(0xffdca0, { emissive: 0xaa7a30 }), -s * W - .08, y(z - 2) + 2, z - 2.12, -s * W + .08, y(z - 2) + 2.3, z - 1.88); }
        // landing under the lantern
        P.nel(0x96754f, [-2.6, Y + .005, -6.5], [2.6, Y + .005, -6.5], [2.6, Y + .005, -9.6], [-2.6, Y + .005, -9.6]); P.nel(SE, [-2.6, Y, -9.6], [2.6, Y, -9.6], [2.6, Y + 3, -9.6], [-2.6, Y + 3, -9.6]);
        P.nel(S2, [-2.6, Y, -6.5], [-2.6, Y, -9.6], [-2.6, Y + 3, -9.6], [-2.6, Y + 3, -6.5]); P.nel(S2, [2.6, Y, -9.6], [2.6, Y, -6.5], [2.6, Y + 3, -6.5], [2.6, Y + 3, -9.6]);
        for (const s of [-1, 1]) { P.nel(SE, [s * W, Y, -6.5], [s * 2.6, Y, -6.5], [s * 2.6, Y + 3, -6.5], [s * W, Y + 3, -6.5]); K.takista(s < 0 ? -3 : W, Y - 1, -6.5, s < 0 ? -W : 3, Y + 4, -6.1); K.takista(s < 0 ? -3 : 2.6, Y - 1, -10, s < 0 ? -2.6 : 3, Y + 4, -6.5); }
        P.nel(0xbdb6a4, [-2.6, Y + 3, -6.5], [-2.6, Y + 3, -9.6], [2.6, Y + 3, -9.6], [2.6, Y + 3, -6.5]); K.takista(-3, Y - 1, -10, 3, Y + 4, -9.6);
        P.kast(0x4a2e1c, -.65, Y, -9.6, .65, Y + 2.3, -9.55); P.lopp();
        K.uks(0, 11.1, PI, { to: null, label: 'Mine välja', w: 1.4 }); K.uks(0, -9.4, 0, { to: 'rodu', label: 'Roni üles rõdule', w: 1.3, y: Y });
        const vaht = K.inimene({ x: 1.9, z: -8.4, y: Y, a: -1.2, nimi: 'majakavaht Heino', pose: 'seisab', jutt: ['puhka, rõdu ei jookse ära', 'mina käin siin kolm korda päevas. jalad on eraldi mehed', 'lääts poleeritud, ära näpi', 'laevad näevad seda 26 miili peale. su opelit ei näe keegi'], look: { top: 0x2f3a58, hair: 0xd0d0d0, age: 66 } });
        K.iste(-2.1, -8.3, PI / 2, { h: .45, y: Y }); P.kast(0x6a4a2c, -2.55, Y, -9, -1.85, Y + .45, -7.6); P.lopp();
        LAAS.tegu(K, 'aste', 0, 8.8, 'Loe astmeid', () => LAAS.ytle(K, 'aste', ['üks... kaks... seitse... kurat, uuesti', 'loen alles üleval, praegu hingan', 'piletil on kirjas üle saja. ma usun']));
        LAAS.tegu(K, 'tynn', 1.9, -7.2, 'Joo tünnist vett', () => { K.G.fx('gulp'); LAAS.ytle(K, 'vesi', ['vesi. päris vesi. imelik', 'maitseb nagu 1531. aasta']); }, { y: Y, r: 1.2 });
        P.toru(0x8a5a30, 2.1, Y, -7, .3, .3, .8, 8); P.ketas(0x6a8aa0, 2.1, Y + .8, -7, .3); P.lopp(); K.ring(2.1, -7, .32, Y - 1, Y + 1);
        let n = 0; const T3 = [[2, 'kolmkümmend... jalad juba kurdavad'], [4, 'kuuskümmend... kes selle välja mõtles'], [6, 'üheksakümmend... näen valgust või surma']];
        K.tick(() => { const G = K.G; if (!G?.P?.f) return; const h = G.P.p.y - G.P.f.y; if (n < 3 && h > T3[n][0] && h < T3[n][0] + 1.2) { G.say(G.P, T3[n][1], 2.4); n++; } if (h > Y - .1 && !K.o.sada) { K.o.sada = 1; G.toast('ÜLE SAJA ASTME', 'huge'); G.add(150, 'ronisid üle saja astme'); G.say(vaht, 'veel üks samm ja oledki rõdul', 2.4); } });
      } },
      rodu: { h: 9, valis: true, auk: false, tee(K) {
        const P = LAAS.pliiats(K); keha(K, P, 1); uks(P); P.lopp(); LAAS.kiir(K, H + 2); LAAS.rodu(K, H, 5.1, 2.4);
        P.kast(0x4a2e1c, -.55, H, 2.3, .55, H + 2.1, 2.45); P.lopp();
        K.uks(0, 2.5, 0, { to: 'trepp', label: 'Mine trepile', w: 1.2, y: H });
        const vaade = () => { if (!K.o.vaade) { K.o.vaade = 1; K.G.add(200, 'vaatasid Hiiumaad ülevalt'); } };
        [[0, 4.1, 'Vaata lõunasse', ['mets. ja mets. ja seal on veel metsa', 'keegi korjab seal seeni, ma näen korvi']], [PI / 2, 4.1, 'Vaata itta', ['terve Hiiumaa on lapik nagu pannkook', 'Kärdla paistab. või on see kuur']], [PI, 4.1, 'Vaata põhja', ['meri, meri, meri. jumala sinine', 'seal peaks Soome olema, nad peidavad']], [-PI / 2, 4.1, 'Vaata läände', ['üks torn veel kaugel, see on kade', 'sealt edasi ainult Rootsi ja surfarid']]].forEach(([a, r, l, t], i) => { const x = Math.sin(a) * r, z = Math.cos(a) * r; LAAS.tegu(K, 'vaade' + i, x, z, l, () => { vaade(); LAAS.hoia(K, x, z, a, { y: H, kaua: 3, cam: [PI, .12, 3.4] }); LAAS.ytle(K, 'v' + i, t); }, { y: H }); });
        LAAS.tegu(K, 'lennuk', 3, 3, 'Viska paberlennuk', () => { const G = K.G; G.fx('swing'); LAAS.ytle(K, 'lennuk', ['läks nagu kotkas. kukkus nagu kivi', 'see lendab Lätini', 'see oli parkimistrahv, head teed']); if (!K.o.len) { K.o.len = 1; G.add(40, 'saatsid lennuki maailma'); } }, { y: H, r: 1.3 });
      } }
    }, tapp: []
  });
}
