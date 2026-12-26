// Tartu Rüütli öösel, tänava kaks otsa: riietatav kuju ja pillimees, kellele makstakse et ta lõpetaks (väljaku pool); jõumasin, magav sõber, pitsikäru ja kriit (Gildi pool). Frame: sama mis tartu_ruutli.js, +z väljaku poole.
{
  const PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'tartu_ruutli_oo', nimi: 'Rüütli otsad', x: 117178.2, z: 113560, a: .351, r: 55, kaugus: 200, jata: true, etak: [], takso: [117199, 113617, .35],
    valis(K) {
      const T = K.T, G = () => K.G, o = K.o, Q = Samm.parnu_oo(K), { maa, utle, hiljem, pt, sober, vorm, viska, hoia, tegu, inim, jook } = Q, P = () => G().P;
      const tume = 0x26262a, valge = 0xf2efe6, punane = 0xc8423a, kivi = 0xb8b4a8, nahk = 0xe0b090;
      const asi = (n, x, z, a = 0) => K.asi(n, x, z, a, { y: maa(x, z) });

      // ---------- väljaku pool: kaupmees Hindreku kuju, mida saab riietada
      { const x = -.6, z = 40, y = maa(x, z), S = vorm(x, y, z, PI);
        S.k(1.1, .9, 1.1, 0, -.2, 0, 0x77736c); S.k(1.25, .1, 1.25, 0, .7, 0, 0x8a867c); for (const s of [-.14, .14]) S.k(.2, .8, .22, s, .8, 0, kivi); S.k(.6, .75, .34, 0, 1.6, 0, kivi); S.s(.2, 0, 2.56, 0, kivi); S.k(.14, .65, .16, -.4, 1.65, 0, kivi); S.k(.14, .16, .55, .4, 2.05, .22, kivi); S.k(.06, .06, .05, 0, 2.54, .2, 0x77736c);
        K.takista(x - .63, y - .5, z - .63, x + .63, y + 2.6, z + .63);
        const riie = [], lisa = () => { const v = vorm(x, y, z, PI, true); riie.push(v); return v; };
        { const v = lisa(); v.t(.28, .28, .05, 0, 2.7, 0, 0x2a5a3a, 12); v.t(.17, .15, .24, 0, 2.72, 0, 0x2a5a3a, 10); }
        { const v = lisa(); v.k(.66, .14, .4, 0, 2.24, 0, punane); v.k(.14, .6, .05, .14, 1.7, .21, punane); }
        { const v = lisa(); for (const s of [-.09, .09]) v.k(.13, .08, .03, s, 2.54, .22, 0x111114); v.k(.06, .02, .02, 0, 2.58, .22, 0x111114); }
        { const v = lisa(); v.k(.68, .5, .42, 0, 1.55, 0, 0xe0559a); for (const s of [-.14, .14]) v.k(.24, .2, .26, s, 1.36, 0, 0xe0559a); }
        { const v = lisa(); v.t(.05, .05, .24, .4, 2.14, .5, 0x8a5a1a); v.t(.02, .02, .09, .4, 2.38, .5, 0x8a5a1a); }
        riie.forEach(v => v.sula()); const kate = () => riie.forEach((v, i) => v.g.visible = i < (o.kuju || 0)); kate();
        const kes = () => { const c = G().koht(K, x, z, 0, y + 1); return { p: new T.Vector3(c.x, c.y, c.z) }; };
        tegu('kuju', x, z - 1.4, () => ['Pane kujule kaabu', 'Pane kujule sall', 'Pane kujule prillid', 'Pane kujule seelik', 'Anna kujule pudel', 'Võta kuju paljaks'][o.kuju || 0], () => { const n = o.kuju || 0; o.kuju = (n + 1) % 6; kate(); G().fx?.(n == 5 ? 'swing' : 'pick'); G().say(kes(), ['nüüd olen härrasmees', 'kael oli kakssada aastat paljas', 'näen lõpuks neid nägusid. kahju', 'tuuletõmbus on uus asi', 'terviseks. ma ei saa juua, hoian', 'külm. ja häbi'][n], 2.6); if (n == 4) pt('kuju', 60, 'riietasid ausa mehe ära'); });
        Q.kusebSiin(x, z, 2.2, () => { G().say(kes(), 'mees. ma olen mälestusmärk', 2.6); pt('kujupiss', 25, 'kastsid kultuurilugu'); }); }

      // ---------- pillimees: maksad, et ta vait jääks
      { const x = 2.6, z = 36, y = maa(x, z), S = vorm(x, y, z, -H2 - .4); S.k(.5, .44, .4, 0, 0, 0, 0x8a6038); S.k(.4, .05, .3, -.1, 0, .9, 0x2a1c14); K.takista(x - .25, y, z - .25, x + .25, y + .5, z + .25);
        const m = inim(x, z, -H2 - .4, 'torupillimees Uku', ['ma oskan ühte lugu. seda', 'repertuaar on pikk. kestus, mitte valik', 'vaikus maksab. heli on tasuta'], { top: 0x6a2a2a, hair: 0x8a8a8a, age: 58, stache: 1 }, 'istub', y);
        const h = vorm(x, y, z, -H2 - .4, true); h.k(.46, .3, .22, 0, .72, .26, 0x8a2430); for (let i = -2; i <= 2; i++) h.k(.02, .32, .24, i * .09, .71, .26, valge); h.sula();
        let vaikne = 0, jargmine = 0;
        K.tick((dt, t) => { h.g.scale.x = t < vaikne ? .7 : .85 + Math.sin(t * 2.4) * .2; vaikne = Math.min(vaikne, t + 60); if (t < vaikne || t < jargmine) return; const g = G(); if (Math.hypot(g.P.p.x - m.p.x, g.P.p.z - m.p.z) > 8) return; jargmine = t + 7; g.fx?.('accordion'); utle(m, 'lugu', ['♪ tii-ri-tii ♪', '♪ sama koht uuesti ♪', '♪ ja veel kord algusest ♪']); vaikne = 0; });
        let T0 = 0; K.tick((dt, t) => T0 = t);
        tegu('vait', x - 1.3, z - .5, 'Maksa et lõpetaks (2 €)', () => { const g = G(); if (!g.maksa(2)) return g.say(m, 'ilma rahata tuleb pikk versioon', 2.4); vaikne = T0 + 40; utle(m, 'vait', ['kokkulepe. nelikümmend sekundit', 'aitäh. tean oma väärtust', 'vaikus on minu parim lugu']); pt('vait', 40, 'ostsid linnale vaikuse'); }, { on: () => T0 >= vaikne }); }

      // väljaku otsa lahtised asjad: koonused pähe, pink sõbraga, käru sõiduks
      asi('koonus', -2.6, 35, 0); asi('koonus', -2.2, 35.7, 1); asi('pink', -2, 45, H2); asi('kary', 2.3, 44, -.8);
      inim(.9, 43, -2.7, 'pruutneitsi Grete', ['pruut kadus kell üksteist. otsin edasi kell kaksteist', 'mul on üks king. see on plaan', 'ära küsi lindi kohta'], { top: 0xd86a9a, female: 1, hair: 0x6a3a1a, age: 28 });
      { const S = vorm(1, maa(1, 47) + .01, 47); S.k(.5, .02, .5, 0, 0, 0, tume); for (let i = -2; i <= 2; i++) S.k(.04, .01, .46, i * .09, .02, 0, 0x8a8a8e); }
      tegu('mündid', 1, 47, 'Viska münt õnne peale (1 €)', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'õnn jääb ära', 2); g.fx?.('klirin'); g.puff?.(P().p.clone(), 6, 0xffd23f, { sp: 1.5, up: 2.5, s: .05 }); utle(0, 'münt', ['soovisin et opel käivituks', 'soovisin õlut. täpselt nagu eile', 'münt veeres restist alla. aus']); });

      // ---------- Gildi pool: jõumasin
      { const x = -3, z = -36, y = maa(x, z), S = vorm(x, y, z, H2); S.k(.8, 1.9, .5, 0, 0, 0, 0x2a2a6a); S.k(.86, .16, .56, 0, 1.9, 0, 0xe0b040); S.k(.55, .3, .04, 0, 1.5, .26, 0x141416);
        const pall = vorm(x + .45, y + 1.25, z, 0, true); pall.s(.17, 0, 0, 0, punane); pall.k(.04, .2, .04, 0, .14, 0, tume); pall.sula();
        const s = K.silt('JÕUMASIN 1 €', .9, .22, { bg: '#e0b040', fg: '#1c1c1c' }); s.position.set(x + .27, y + 1.15, z); s.rotation.y = H2;
        let lood = 0; K.tick(dt => { lood = Math.max(0, lood - dt); pall.g.position.x = x + .45 - Math.sin(Math.min(1, lood) * PI) * .3; });
        K.takista(x - .25, y, z - .4, x + .3, y + 2, z + .4);
        tegu('joud', x + 1.3, z, 'Löö jõumasinat (1 €)', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'masin ei löö tasuta vastu', 2); lood = 1; g.fx?.('hit'); const n = Math.round(g.jaks().raud * 800 + K.rnd() * 150 - (g.S.drunk || 0)); hiljem(.7, () => { g.fx?.('ring'); g.toast(`masin näitab ${Math.max(7, n)}`); g.say(g.P, n > 750 ? 'masin küsis vabandust' : n > 500 ? 'okei. masin on katki, mitte mina' : n > 250 ? 'see oli soojenduslöök' : 'ma lõin õrnalt. meelega', 2.6); const a = sober(x, z); if (a) hiljem(2.4, () => g.say(a, n > 500 ? 'mul oli sama. peaaegu' : 'mu vanaema lööb rohkem', 2.4)); }); pt('joud', 30, 'lõid jõumasinat'); }); }

      // magav sõber toolil: vuntsid, koonus, king
      { const x = 2.2, z = -42, y = maa(x, z), a = -H2; asi('tool', x + .02, z, a);
        const m = inim(x, z, a, 'peigmehe vend Siim', ['zzz... mitte täna', 'ma olen ärkvel. seest', 'ütle pruudile et ma tulen. ei, ära ütle'], { top: 0x1c1c22, pants: 0x1c1c22, hair: 0x6a4a2a, age: 30 }, 'istub', y);
        const vunts = vorm(x, y, z, a, true); for (const s of [-.07, .07]) vunts.k(.13, .035, .03, s, 1.16, .17, 0x111111).rotation.z = s * 4; vunts.sula(); vunts.g.visible = !!o.vunts;
        const koon = vorm(x, y, z, a, true); koon.pane(new T.ConeGeometry(.17, .46, 9), K.mat(0xf07020), 0, 1.6, 0); koon.g.visible = false;
        tegu('vunts', x - 1.2, z - .7, 'Joonista talle vuntsid', () => { o.vunts = 1; vunts.g.visible = true; G().fx?.('pick'); utle(m, 'vunts', ['mmm... kõditab', 'ema, lase magada', 'ma unistan et olen härra']); pt('vunts', 30, 'tegid sõbrast härrasmehe'); });
        tegu('uni', x - 1.2, z + .7, () => koon.g.visible ? 'Võta koonus tal peast' : 'Pane talle koonus pähe', () => { koon.g.visible = !koon.g.visible; G().fx?.('boing'); utle(m, 'koon', ['kes kustutas tule', 'nüüd ma näen paremini']); }); }

      // pitsikäru
      { const x = -2.4, z = -46, y = maa(x, z), S = vorm(x, y, z, H2); S.k(1.6, .7, .7, 0, .35, 0, 0x1f4a3a); S.k(1.7, .07, .8, 0, 1.05, 0, 0xc8a060); for (const u of [-.6, .6]) S.t(.26, .26, .1, u, .12, .4, tume, 10).rotation.x = H2; for (let i = 0; i < 5; i++) { S.t(.05, .045, .24, -.55 + i * .26, 1.12, -.1, [0x3a7a4a, 0xb86a2a, valge][i % 3]); S.t(.03, .035, .06, -.4 + i * .2, 1.12, .24, 0xd8e8f0); }
        for (const u of [-.75, .75]) S.k(.04, 1.2, .04, u, 1.1, -.3, 0xd8d8d8); S.k(1.8, .08, .9, 0, 2.3, -.1, punane);
        K.takista(x - .4, y, z - .85, x + .45, y + 1.1, z + .85);
        const m = inim(x - .85, z, H2, 'kärubaarmen Õie', ['pits on väike, mured on suured', 'ma ei küsi vanust. näen niigi', 'karaoke on tänaval keelatud. tänav ei tea'], { top: 0x2a3a2a, female: 1, hair: 0xc8c8c8, age: 61 });
        tegu('pits', x + 1.3, z, () => G().who == 'habe' ? 'Võta kärust pits (2 €)' : 'Võta kärust õlu (3 €)', () => { jook(m, G().who == 'habe' ? 2 : 3, 'joo siin, pudel on minu'); pt('pits', 30, 'jõid tänavakärust'); }); }

      // purk, mida lüüa
      { const x = .4, z = -36, y = maa(x, z), S = vorm(x, y + .07, z, 0, true); S.t(.07, .07, .16, 0, -.07, 0, punane).rotation.z = H2; S.g.children[0].position.y = 0;
        tegu('purk', x, z + .8, 'Löö purki', () => { const u = (K.rnd() - .5) * 3, w = -5 - K.rnd() * 3; viska(S.g, x + u, maa(x + u, z + w) + .07, z + w, { korgus: 1.2, kestus: 1, tagasi: 7, maha: () => G().fx?.('clank') }); G().fx?.('hit'); utle(0, 'purk', ['VÄRAV', 'see purk oli ära teeninud', 'MM jääb ära, jalg valus']); pt('purk', 15, 'mängisid purgijalgpalli'); }, { on: () => !S.g.userData.lendab, r: 1.1 }); }

      // kriit tänaval
      { const x = .6, z = -49, y = maa(x, z), S = vorm(x, y + .015, z, 0, true); for (const [w, d, u, v, a] of [[.08, .9, 0, 0, 0], [.08, .7, -.2, .7, .5], [.08, .7, .2, .7, -.5], [.08, .7, -.3, -.2, -1], [.08, .7, .3, -.2, 1]]) S.k(w, .01, d, u, 0, v, valge).rotation.y = a; const pea = S.pane(new T.TorusGeometry(.24, .04, 4, 14), K.mat(valge), 0, .02, -.72); pea.rotation.x = H2; S.sula();
        S.g.visible = !!o.kriit;
        tegu('kriit', x + 1.2, z, () => S.g.visible ? 'Heida kriidikuju sisse' : 'Joonista kriidiga', () => { if (!S.g.visible) { o.kriit = 1; S.g.visible = true; G().fx?.('pick'); utle(0, 'kriit', ['see on Kerb. täpne', 'kunstnik minus ärkas. halvasti']); return pt('kriit', 20, 'joonistasid tänavale'); }
          if (!hoia({ x, z, a: PI, y, kestus: 10, nupp: 'Tõuse tänavalt', eye: .4, cam: [0, .8, 4], out: [x + 1.3, z], pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) a.rotation.set(0, 0, s * 1.3); } })) return; const s = sober(x, z); G().say(s || { p: P().p }, K.pick(['uurimine on alanud', 'ta elas nagu jõi', 'kas ma tohin su jopet']), 2.6); }); }

      // lahtised asjad Gildi otsas: prügikast, koonus, mannekeen, jalgratas
      asi('koonus', 2.6, -37.5, .5); asi('prygikast', 3, -33.6); asi('mannekeen', -2.8, -40, 1.4); asi('jalgratas', 2.8, -48, 0);
    }, tapp: []
  });
}
