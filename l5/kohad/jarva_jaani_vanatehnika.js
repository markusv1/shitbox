// Järva-Jaani old machinery shelter: a field full of rusty Soviet cars, lorries, buses, tractors and a tram standing in rows, the keeper's shed and cash box by the way in; a roofless bus one can walk through, seats to take the wheel. Frame: the way in, +z south into the big field.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const RO = 0x8a4a28, RU = 0x6e3a22, KL = 0x2c3a40, RE = 0x1a1a1c, VE = 0x7a7670, HA = 0x8c9296, PU = 0x9c3428, KO = 0xc8a030, PP = 0x8a6a44;
  const VARV = [0x7c9480, 0x6f8598, 0xb6a074, 0x96483a, 0x46608a, 0xc8c0aa, 0x8a8c88, 0x5c7048, 0xa86a30, 0x9ab0b4];
  const SILT = ['VANATEHNIKA VARJUPAIK', 'KASSA  3 €', 'ÄRA VIIA KOJU', 'LINNALIIN 17'];
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 256, g => SILT.forEach((t, i) => { const y = i * 64; g.fillStyle = i == 3 ? '#16181c' : i == 2 ? '#e8c020' : '#e8dcc0'; g.fillRect(0, y, 512, 64); g.fillStyle = i == 3 ? '#ffd24a' : '#3a2010'; g.font = 'bold 40px Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, y + 34, 490); }));
  const silt = (K, i, w, h, x, y, z, a = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (192 - i * 64 + uv.getY(k) * 64) / 256); const m = K.mesh(q, pildid(K), x, y, z); m.rotation.y = a; return m; };

  Koht({
    id: 'jarva_jaani_vanatehnika', nimi: 'Järva-Jaani vanatehnika', x: 66288, z: 41498, a: 0, r: 95, kaugus: 250, takso: [66255, 41481, 1.6],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, vali = l => l[r() * l.length | 0];
      const whl = {}, ratas = (R, w) => whl[R + ' ' + w] ||= new T.CylinderGeometry(R, R, w, 7).rotateZ(H2);
      // one machine in its own metres: u to its left, v forward
      const masin = (x, z, a) => {
        const h = maa(x, z), c = Math.cos(a), q = Math.sin(a), at = (u, v) => [x + u * c + v * q, z - u * q + v * c];
        const k = (u, y, v, w, hh, d, col) => { const [X, Z] = at(u, v); K.kastR(X, Z, a, w / 2, d / 2, h + y, h + y + hh, K.mat(col), false); };
        const w = (u, y, v, R, b) => { const [X, Z] = at(u, v), m = K.mesh(ratas(R, b), K.mat(RE), X, h + y, Z); m.rotation.y = a; };
        const tk = (hw, hd, y1, v = 0) => { const [X, Z] = at(0, v); K.kastR(X, Z, a, hw, hd, h - .5, h + y1, null); };
        return { h, at, k, w, tk };
      };
      const auto = (x, z, a) => { const m = masin(x, z, a), col = vali(VARV), t = r() * .06; m.k(0, .38 - t, 0, 1.6, .6, 4, col); m.k(0, .98 - t, -.35, 1.5, .5, 1.9, KL); m.k(0, 1.46 - t, -.35, 1.56, .1, 2, col); if (r() < .7) m.k(vali([-.805, .805]), .5, r() * 2.4 - 1.2, .02, .25 + r() * .2, .5 + r(), RO); else m.k(0, .99 - t, 1.3, 1.4, .03, 1.1, RU); for (const u of [-.75, .75]) for (const v of [-1.3, 1.35]) m.w(u, .3, v, .3, .2); m.tk(.8, 2, 1.4); };
      const veoauto = (x, z, a) => { const m = masin(x, z, a), col = vali(VARV); m.k(0, .7, 1.9, 2.3, 1.5, 1.7, col); m.k(0, 1.55, 2.76, 2, .55, .03, KL); m.k(0, .7, 3.15, 1.7, .75, .8, col); m.k(0, .6, -.6, 2.3, .22, 3.6, RO); for (const u of [-1.12, 1.12]) m.k(u, .82, -.6, .08, .55, 3.6, col); m.k(0, .82, -2.36, 2.3, .55, .08, RU); for (const u of [-1.05, 1.05]) for (const v of [-1.8, -.7, 2.7]) m.w(u, .52, v, .52, .3); m.tk(1.2, 3.2, 2.2, .3); };
      const buss = (x, z, a) => { const m = masin(x, z, a), col = vali([KO, 0xb8b0a0, PU, 0x3a6a8a, 0xc86a20]); m.k(0, .55, 0, 2.5, .9, 10, col); m.k(0, 1.45, 0, 2.46, .9, 9.9, KL); for (let v = -4.9; v <= 4.9; v += 1.4) m.k(0, 1.45, v, 2.52, .9, .12, col); m.k(0, 2.35, 0, 2.5, .4, 10, col); m.k(vali([-1.26, 1.26]), .6, r() * 6 - 3, .02, .5, 1.6, RO); for (const u of [-1.15, 1.15]) for (const v of [-3.2, 3.4]) m.w(u, .5, v, .5, .3); m.tk(1.25, 5, 2.8); };
      const traktor = (x, z, a) => { const m = masin(x, z, a), col = vali([0x3a6a9a, PU, 0x5c7048, KO]); m.k(0, .8, 1, .8, .6, 1.7, col); m.k(0, .85, 1.87, .7, .5, .04, RE); m.k(0, .75, -.5, 1.3, .35, 1.4, RU); for (const u of [-.6, .6]) for (const v of [-1.1, .1]) m.k(u, 1.1, v, .08, 1.3, .08, col); m.k(0, 2.4, -.5, 1.4, .12, 1.45, col); m.k(.25, 1.4, 1.3, .1, .9, .1, RE); for (const u of [-.95, .95]) { m.w(u, .8, -.6, .8, .42); m.k(u * 1.25, .7, -.6, .02, .22, .22, KO); m.w(u * .75, .42, 1.6, .42, .22); } m.tk(1.2, 2, 2.3, .2); };
      // the rows: two files of cars down the big field, buses, lorries and tractors north of the yard road
      for (let z = 6, i = 0; z < 74; z += 2.6, i++) { if (i == 8 || i == 18) continue; auto(-2.6 + r() * .4, z, H2 + (r() - .5) * .14); if (!(i == 3)) (i % 7 == 5 ? traktor : auto)(10 + r() * .4, z, -H2 + (r() - .5) * .14); }
      for (const x of [-12, -8.6, -5.2]) buss(x, -40 + r(), r() * .06 - .03);
      for (let x = -12.5; x < 13; x += 3.4) if (Math.abs(x - 4.5) > 1) veoauto(x, -24.5, (r() - .5) * .08);
      for (let x = -12; x < 13; x += 3) traktor(x, -50, PI + (r() - .5) * .2);
      for (let x = -3; x < 13; x += 2.6) auto(x, 79, PI + (r() - .5) * .2);
      { const m = masin(8.5, -38, 0); // the old Tallinn tram
        m.k(0, .6, 0, 2.2, 1, 9, PU); m.k(0, 1.6, 0, 2.16, .9, 8.9, KL); for (let v = -4.4; v <= 4.4; v += 1.1) m.k(0, 1.6, v, 2.22, .9, .1, 0xe0d8c0); m.k(0, 2.5, 0, 2.2, .3, 9, 0xe0d8c0); m.k(0, 2.8, 0, 1.6, .2, 7.5, RU); m.k(0, 3, 1, .08, 1, .08, RE); m.k(0, 4, .6, 1.4, .06, .08, RE); for (const u of [-.9, .9]) for (const v of [-3, 3]) m.w(u, .4, v, .4, .2); for (const u of [-.75, .75]) m.k(u, 0, 0, .1, .08, 11, HA); m.tk(1.1, 4.5, 3); silt(K, 3, 2, .25, 8.5, m.h + 2.65, -33.48); }

      // things to sit at the wheel of
      let roolis = null;
      const istuk = (id, x, z, y, a, label, tuut, jutt, out) => {
        K.tegu({ id, x: out[0], z: out[1], y: maa(out[0], out[1]), r: 1.3, label, fn: () => { const g = G(), c = g.koht?.(K, x, z, a, y), q = g.koht?.(K, out[0], out[1], a, maa(...out)); if (!c || g.P.sc) return; roolis = id; g.P.v.set(0, 0, 0); g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + .5, .35, 4.5], out: [q.x, q.y, q.z, c.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1.2 + Math.sin(t * 2.1) * .2, 0, .15); m.armR?.rotation.set(-1.2 - Math.sin(t * 2.1) * .2, 0, -.15); } }; g.say(g.P, jutt, 2.4); if (!o[id]) { o[id] = 1; g.add(40, 'istusid rooli'); if (o.rool_buss && o.rool_kalle && o.rool_trak && o.rool_volga) g.add(150, 'neli rooli läbi proovitud'); } } });
        const on = () => roolis == id && !!G().P.sc;
        K.tegu({ id: id + '_t', sc: 1, on, x, z, label: 'Tuututa', fn: () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .9); g.say(g.P, tuut, 1.8); } });
        K.tegu({ id: id + '_v', sc: 1, on, x, z, label: 'Keera võtit', fn: () => { const g = G(); g.fx?.('susin'); g.say(g.P, K.pick(['õhh... õhh... ei', 'mootor on kuskil Tartus', 'midagi köhatas all']), 2.4); } });
        K.tegu({ id: id + '_a', sc: 1, on, x, z, label: 'Tule roolist', fn: () => { const g = G(), sc = g.P.sc; if (!sc) return; g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); roolis = null; } });
      };
      // the roofless bus: floor, sides with a door, seats, the driver's place
      { const x = 1, z = -39, h = maa(x, z), F = h + .35, box = (x0, y0, z0, x1, y1, z1, col, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), so);
        box(x - 1.3, h - .3, z - 5.5, x + 1.3, F, z + 5.5, 0x5a4a3a); K.pind(x - 1.3, z - 5.5, x + 1.3, z + 5.5, F);
        const kulg = (X, z0, z1) => { box(X - .05, F, z0, X + .05, F + .85, z1, KO, true); box(X - .06, F + 2.2, z0, X + .06, F + 2.34, z1, KO); for (let v = z0; v <= z1 + .01; v += (z1 - z0) / Math.max(1, Math.round((z1 - z0) / 1.5))) box(X - .05, F + .85, v - .05, X + .05, F + 2.2, v + .05, KO); };
        kulg(x - 1.3, z - 5.5, z + 5.5); kulg(x + 1.3, z - 5.5, z + 2.8); kulg(x + 1.3, z + 4.3, z + 5.5);
        for (const v of [z - 5.5, z + 5.5]) { box(x - 1.3, F, v - .05, x + 1.3, F + .85, v + .05, KO, true); for (const u of [-1.25, 0, 1.25]) box(x + u - .05, F + .85, v - .05, x + u + .05, F + 2.34, v + .05, KO); box(x - 1.3, F + 2.2, v - .06, x + 1.3, F + 2.34, v + .06, KO); }
        for (let v = z - 4; v < z + 5; v += 2) box(x - 1.3, F + 2.3, v - .03, x + 1.3, F + 2.36, v + .03, RU);
        for (const u of [-1.3, 1.3]) for (const v of [z - 3.6, z + 1.8]) { K.mesh(ratas(.5, .34), K.mat(RE), x + u * 1.04, h + .4, v); }
        box(x - 1.36, F + .15, z - 2, x - 1.35, F + .5, z + .4, RO);
        for (let i = 0; i < 5; i++) { const v = z - 4.7 + i * 1.25; box(x - 1.22, F + .4, v - .25, x - .4, F + .48, v + .25, PU); box(x - 1.22, F + .48, v - .3, x - .4, F + 1.1, v - .22, PU); K.takista(x - 1.25, F, v - .3, x - .4, F + .45, v + .28); K.iste(x - .8, v, 0, { h: .48, y: F }); }
        box(x - .85, F + .4, z + 3.9, x - .25, F + .48, z + 4.4, RE); box(x - .85, F + .48, z + 3.82, x - .25, F + 1.05, z + 3.9, RE); box(x - 1.2, F + .7, z + 5, x + .2, F + 1, z + 5.4, VE, true);
        { const m = K.mesh(new T.TorusGeometry(.24, .03, 5, 14), K.mat(RE), x - .55, F + .98, z + 4.85); m.rotation.x = -1.1; }
        istuk('rool_buss', x - .55, z + 4.15, F + .48, 0, 'Istu bussirooli', 'TUUUT', 'järgmine peatus: Tartu. vist', [x + .25, z + 4]); }
      // an open lorry cab, a tractor seat and a car without a roof along the aisle
      { const box = (x0, y0, z0, x1, y1, z1, col, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), so);
        const rool = (x, y, z, a) => { const m = K.mesh(new T.TorusGeometry(.23, .03, 5, 14), K.mat(RE), x, y, z); m.rotation.set(-1.1, a, 0, 'YXZ'); };
        const rattad = (l, R) => { for (const [x, z, y] of l) { K.mesh(ratas(R, .3), K.mat(RE), x, y + R, z).rotation.y = H2; } };
        // lorry, nose to the east
        { const z = -4; const h = maa(10, z); box(8.6, h + .55, z - 1.1, 10.6, h + .8, z + 1.1, VARV[7], true); box(10.6, h + .55, z - .85, 11.5, h + 1.5, z + .85, VARV[7], true); box(10.5, h + .8, z - 1.1, 10.6, h + 1.4, z + 1.1, VARV[7], true); box(8.6, h + .8, z - 1.1, 8.7, h + 2.3, z + 1.1, VARV[7], true); box(8.6, h + 2.3, z - 1.1, 10.6, h + 2.4, z + 1.1, RU); for (const v of [z - 1.05, z + 1.05]) box(10.5, h + 1.4, v - .04, 10.58, h + 2.3, v + .04, VARV[7]); box(5.6, h + .55, z - 1.1, 8.5, h + 1.1, z + 1.1, RO, true); box(9, h + .8, z - .9, 9.5, h + 1, z - .4, RE); box(8.9, h + 1, z - .9, 9, h + 1.6, z - .4, RE); rattad([[6.4, z - 1.05, h], [6.4, z + 1.05, h], [10.9, z - 1, h], [10.9, z + 1, h]], .5); rool(9.9, h + 1.4, z - .65, H2);
          istuk('rool_kalle', 9.25, z - .65, h + 1, H2, 'Istu veoauto rooli', 'PÕÕÕÕ', 'koorem on peal. vist', [9.4, z + 1.9]); }
        // tractor seat
        { const x = 8, z = 13.8, h = maa(x, z); box(x - .35, h + .7, z - .2, x + 1.9, h + 1.25, z + .2, PU); box(x - .3, h + .6, z - .25, x + .25, h + .72, z + .25, RE); box(x - .34, h + .72, z - .25, x - .24, h + 1.2, z + .25, RE); for (const v of [-.85, .85]) { K.mesh(ratas(.75, .36).clone().rotateY(H2), K.mat(RE), x - .1, h + .75, z + v); K.mesh(ratas(.4, .22).clone().rotateY(H2), K.mat(RE), x + 1.6, h + .4, z + v * .7); } K.takista(x - .9, h - .5, z - 1.1, x + 2.1, h + 1.3, z + 1.1); rool(x + .55, h + 1.3, z, H2);
          istuk('rool_trak', x, z, h + .72, H2, 'Istu traktori rooli', 'PÕTT PÕTT', 'põld ootab, ma ei oota', [x - 1.5, z]); }
        // the black Volga, roof long gone
        { const x = 7.4, z = 53, h = maa(x, z); box(x + .5, h + .35, z - .85, x + 3, h + 1, z + .85, 0x22242a); box(x - 2, h + .35, z - .85, x - .7, h + 1, z + .85, 0x22242a); box(x - .7, h + .35, z - .85, x + .5, h + .55, z + .85, 0x22242a); for (const v of [-.85, .8]) box(x - .7, h + .55, z + v, x + .5, h + .9, z + v + .05, 0x22242a); box(x - .25, h + .55, z - .75, x + .1, h + .72, z - .15, PU); box(x - .4, h + .72, z - .75, x - .25, h + 1.3, z - .15, PU); box(x + .5, h + 1, z - .8, x + .55, h + 1.4, z - .72, HA); box(x + .5, h + 1, z + .72, x + .55, h + 1.4, z + .8, HA); box(x + 3, h + .55, z - .6, x + 3.04, h + .85, z + .6, HA); rattad([[x - 1.3, z - .8, h], [x - 1.3, z + .8, h], [x + 2.1, z - .8, h], [x + 2.1, z + .8, h]], .34); rool(x + .35, h + 1.05, z - .45, H2); K.takista(x - 2, h - .5, z - .9, x + 3.05, h + 1.05, z + .9);
          istuk('rool_volga', x - .05, z - .45, h + .72, H2, 'Istu Volga rooli', 'TIIT TIIT', 'olen nüüd tähtis mees', [x, z - 1.8]); } }

      // the way in: the sign over the aisle, the shed with the cash box, a red fire engine with a lamp
      { const box = (x0, y0, z0, x1, y1, z1, col, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), so);
        const h = maa(4, 1); for (const x of [.2, 7.8]) box(x - .1, h - .3, .9, x + .1, h + 3.6, 1.1, PP, true); box(.2, h + 3, .94, 7.8, h + 3.6, 1.06, PP); silt(K, 0, 7.2, .5, 4, h + 3.3, 1.08); silt(K, 0, 7.2, .5, 4, h + 3.3, .92, PI);
        const g = maa(-3.5, -3); box(-5, g - .3, -4.4, -2, g + 2.4, -4.2, PP, true); box(-5, g - .3, -4.2, -4.8, g + 2.4, -2, PP, true); box(-2.2, g - .3, -4.2, -2, g + 2.4, -2, PP, true); box(-5.2, g + 2.4, -4.6, -1.8, g + 2.55, -1.6, RU); box(-4.8, g, -2.4, -2.2, g + 1, -2.05, PP, true); box(-3.9, g + 1, -2.35, -3.3, g + 1.3, -2.1, 0x2a5a3a); silt(K, 1, 1.8, .23, -3.5, g + 2.15, -1.58); silt(K, 2, 2.4, .3, -3.5, g + .6, -2.02);
        const m = masin(-4, -8, H2); m.k(0, .6, 0, 2.1, 1.1, 3.6, PU); m.k(0, .6, 2.5, 2.1, 1.7, 1.3, PU); m.k(0, 1.55, 3.16, 1.8, .6, .03, KL); for (const u of [-.6, .6]) { m.k(u, 1.75, -.2, .1, .1, 4, 0xc8ced2); } for (let v = -2; v < 1.8; v += .5) m.k(0, 1.77, v, 1.2, .05, .06, 0xc8ced2); for (const u of [-.95, .95]) for (const v of [-1.1, 2.4]) m.w(u, .5, v, .5, .3); m.tk(1.1, 2.6, 2.3, .7);
        const tuli = new T.Mesh(new T.CylinderGeometry(.14, .14, .2, 8), new T.MeshBasicMaterial({ color: 0x223a80 })), [tx, tz] = m.at(0, 2.5); tuli.position.set(tx, m.h + 2.4, tz); K.g.add(tuli); K.lahti(tuli);
        let vilgub = 0; K.tick((dt, t) => { vilgub = Math.max(0, vilgub - dt); tuli.material.color.setHex(vilgub && (t % 1) < .5 ? 0x4a9aff : 0x223a80); });
        const taat = K.inimene({ x: -3.5, z: -3.2, y: g, a: 0, nimi: 'varjupaiga Enn', pose: 'seisab', jutt: ['siia tuuakse, mitte ei visata', 'istu rooli, ära midagi ära keera', 'bussil pole katust, see on suveversioon', 'opeli jätad väravasse, muidu võtan arvele', 'viissada masinat, kõik peaaegu korras'], look: { top: 0x3a4a5a, hair: 0xd0d0d0, age: 69 } });
        K.tegu({ id: 'kassa', x: -3.5, z: -.9, y: maa(-3.5, -.9), r: 1.4, label: 'Pane 3 € karpi', fn: () => { const q = G(); if (!q.maksa?.(3)) return q.say(taat, 'vaata niisama, ma ei näinud', 2.4); vilgub = 6; q.say(taat, 'vaata, tuletõrje läks käima', 2.4); if (!o.pilet) { o.pilet = 1; q.add(70, 'toetasid varjupaika'); } } });
        K.tegu({ id: 'kohv', x: -2.2, z: -.9, y: maa(-2.2, -.9), r: 1.1, label: 'Küsi Ennult kohvi', fn: () => { const q = G(); q.fx?.('gulp'); q.say(taat, K.pick(['termosest, eilne', 'õli on ka sees', 'tass oli kardaanis']), 2.4); } });
      }
      // things to do along the aisle
      const tegu = (id, x, z, label, fn, rr = 1.4) => K.tegu({ id, x, z, y: maa(x, z), r: rr, label, fn });
      tegu('rehv', 1.6, 16.4, 'Löö rehvi', () => { const g = G(); g.varu?.helid?.mangi('sammud', g.P?.p?.x, g.P?.p?.z, 1); g.say(g.P, K.pick(['tühi', 'varvas sai pihta', 'see rehv lõi vastu']), 2); if (!o.rehv) { o.rehv = 1; g.add(20, 'kontrollisid rehve'); } });
      tegu('kapott', 6.4, 29, 'Piilu kapoti alla', () => { const g = G(), n = o.kapott = (o.kapott || 0) + 1; g.say(g.P, ['herilasepesa', 'mootor puudu', 'keegi on siin kartuleid hoidnud', 'oi, pudel. tühi'][(n - 1) % 4], 2.4); if (n == 4) g.add(60, 'uurisid kõik kapotid läbi'); });
      tegu('juppe', 1.4, 45, 'Otsi Opelile juppi', () => { const g = G(); if (o.jupp) return g.say(g.P, 'rohkem ei sobi ükski', 2.4); o.jupp = 1; g.say(g.P, 'leidsin peegli. vale pool', 2.8); g.add(80, 'leidsid Opelile peegli'); });
      tegu('loe', 4, 65, 'Loe masinad üle', () => { const g = G(); g.say(g.P, K.pick(['sada kaks. või sada kolm', 'kaheksakümmend ja uni tuli', 'sassi läks, uuesti']), 2.4); if (!o.loe) { o.loe = 1; g.add(40, 'lugesid masinaid'); } });
      tegu('tramm', 8.5, -32.4, 'Koputa trammile', () => { const g = G(); g.varu?.helid?.mangi('kell', g.P?.p?.x, g.P?.p?.z, .6); g.say(g.P, K.pick(['uksed sulguvad', 'kontroll! ei, ainult rooste']), 2.4); if (!o.tramm) { o.tramm = 1; g.add(30, 'leidsid Tallinna trammi'); } });
    }, tapp: []
  });
}
