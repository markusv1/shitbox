// Viljandi Trepimägi: the long stair from the old town down to the lake, five flights and 158 steps along the real path on the real slope, rails, lamps, brass name plates and a runner. Frame: the middle of the stair, +z south.
{
  const T = THREE, PI = Math.PI, X0 = 51845, Z0 = 117800;
  const TEE = [[51796.4, 117773.7], [51799, 117775.5], [51805.9, 117779.5], [51811.5, 117783.1], [51814.6, 117786.5], [51819.7, 117793.9], [51824.3, 117797.5], [51829.5, 117799.5], [51836.9, 117800.1], [51844.8, 117799.6], [51852.9, 117804], [51860.7, 117808.2], [51881.5, 117818.6], [51894.3, 117825.4], [51898.6, 117827.3]].map(([x, z]) => [x - X0, z - Z0]);
  const S = [0]; for (let i = 1; i < TEE.length; i++) S.push(S[i - 1] + Math.hypot(TEE[i][0] - TEE[i - 1][0], TEE[i][1] - TEE[i - 1][1]));
  const L = S[S.length - 1], LAI = 1.45, ASTMEID = [32, 32, 32, 31, 31], PL = 1.8, D = (L - 4 * PL) / 158;
  const koht = (s, o = 0) => { let i = 1; while (i < TEE.length - 1 && S[i] < s) i++; const [ax, az] = TEE[i - 1], [bx, bz] = TEE[i], l = S[i] - S[i - 1], u = (s - S[i - 1]) / l, dx = (bx - ax) / l, dz = (bz - az) / l; return [ax + (bx - ax) * u + dz * o, az + (bz - az) * u - dx * o, Math.atan2(dx, dz)]; };
  const AST = []; { let s = 0; ASTMEID.forEach((n, k) => { for (let i = 0; i < n; i++, s += D) AST.push([s, s + D, 0]); if (k < 4) { AST.push([s, s + PL, 1]); s += PL; } }); }
  Koht({
    id: 'viljandi_trepimagi', nimi: 'Trepimägi', x: X0, z: Z0, a: 0, r: 75, kaugus: 400, takso: [51722, 117741, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      const H = AST.map(([a, b]) => { let h = -1e9, lo = 1e9; for (const s of [a, (a + b) / 2, b]) for (const q of [-LAI, 0, LAI]) { const g = maa(...koht(s, q)); h = Math.max(h, g); lo = Math.min(lo, g); } return [h + .06, lo - .35]; });
      const korg = s => { const i = AST.findIndex(([a, b]) => s >= a && s < b); return H[i < 0 ? (s < 1 ? 0 : H.length - 1) : i][0]; };
      const lai = s => AST.some(([a, b, pl]) => pl && s > a - .4 && s < b + .4) ? 2.5 : LAI;
      AST.forEach(([a, b, pl], i) => {
        const [x, z, ang] = koht((a + b) / 2), w = pl ? 2.5 : LAI, d = (b - a) / 2 + .09, [h, lo] = H[i], c = Math.cos(ang), n = Math.sin(ang);
        K.kastR(x, z, ang, w, d, Math.min(lo, h - .3), h - .045, M(pl ? 0x8d877c : 0x9a948a), false); K.kastR(x, z, ang, w + .02, d, h - .045, h, M(pl ? 0xaaa49a : i % 32 ? 0xb4aea2 : 0xc8c2b4), false);
        const hx = Math.abs(c) * w + Math.abs(n) * d, hz = Math.abs(n) * w + Math.abs(c) * d;
        K.pind(x - hx, z - hz, x + hx, z + hz, (X, Z) => { const u = X - x, v = Z - z; return Math.abs(u * c - v * n) <= w && Math.abs(u * n + v * c) <= d ? h : -1e9; });
      });
      const VAHE = [TEE[10][0], TEE[10][1]];
      for (const k of [-1, 1]) {
        let e = null;
        for (let s = 3, n = 0; s < L - 2; s += 1.6, n++) {
          const [x, z] = koht(s, k * (lai(s) - .06)), y = korg(s), p = [x, y, z];
          K.kastR(x, z, 0, .04, .04, y - .1, y + .98, M(0x3a3e42), false);
          if (e && !(Math.hypot((x + e[0]) / 2 - VAHE[0], (z + e[2]) / 2 - VAHE[1]) < 3.6)) {
            const dx = x - e[0], dz = z - e[2], l = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
            for (const [h, m] of [[.98, 0x8a5a32], [.5, 0x3a3e42]]) { const q = K.mesh(new T.BoxGeometry(.07, .06, Math.hypot(l, y - e[1])), M(m), (x + e[0]) / 2, (y + e[1]) / 2 + h, (z + e[2]) / 2); q.rotation.set(-Math.atan2(y - e[1], l), ang, 0, 'YXZ'); }
            K.kastR((x + e[0]) / 2, (z + e[2]) / 2, ang, .05, l / 2, Math.min(y, e[1]) - .6, Math.max(y, e[1]) + 1, null);
          }
          e = p;
        }
      }
      const tuli = K.mat(0xfff0c0, { emissive: 0xc8a850 });
      for (let s = 8, n = 0; s < L; s += 15, n++) { const k = n % 2 ? 1 : -1, [x, z] = koht(s, k * (lai(s) + .45)), y = korg(s); K.kastR(x, z, 0, .06, .06, maa(x, z) - .3, y + 3, M(0x26282a), false); K.takista(x - .1, maa(x, z) - .5, z - .1, x + .1, y + 3, z + .1); K.mesh(K.sph(.19, 8, 6), tuli, x, y + 3.1, z); K.mesh(K.cyl(0, .28, .14, 8), M(0x26282a), x, y + 3.33, z); }
      AST.filter(q => q[2]).forEach(([a, b], k) => { if (k % 2) return; const s = (a + b) / 2, [x, z, ang] = koht(s, 1.95), y = korg(s); K.kastR(x, z, ang, .28, .75, y + .4, y + .48, M(0x8a5a32), false); K.kastR(...koht(s, 2.25).slice(0, 2), ang, .04, .75, y + .6, y + .95, M(0x8a5a32), false); for (const q of [-.6, .6]) K.kastR(...koht(s + q, 1.95).slice(0, 2), ang, .24, .05, y, y + .4, M(0x3a3e42), false); K.kastR(x, z, ang, .3, .75, y, y + .45, null); K.iste(x, z, ang - PI / 2, { h: .48, y }); });
      const nimi = [[9, 'SELLE ASTME OSTIS VANAEMA', 'vanaema ostis astme. vanaisa sai lugeda'], [44, 'ONU KALLE PÕLVE MÄLESTUSEKS', 'põlv oli hea põlv. kuni siiani'], [61, 'JOOKSJALE, KES EI PEATU', 'tema ei peatu. mina peatun iga viie tagant'], [103, '8B LUBAS ENAM MITTE ISTUDA', 'istuvad ikka'], [149, 'SIIN ANDIS MEES ALLA', 'üheksa astet oli veel. nõrk']];
      let loendur = 0;
      for (const [nr, silt, jutt] of nimi) {
        const i = AST.map((q, i) => [q, i]).filter(q => !q[0][2])[nr - 1][1], [a, b] = AST[i], s = (a + b) / 2, [x, z, ang] = koht(s), h = H[i][0];
        K.kastR(...koht(s, -.55).slice(0, 2), ang, .34, .16, h, h + .012, M(0xc9a44a), false);
        K.tegu({ id: 'aste' + nr, x, z, y: h, r: .9, label: 'Loe nimeplaati', fn: () => { const g = G(); g.toast?.(nr + '. aste: ' + silt); g.say(g.P, jutt, 2.6); const v = o.plaat || (o.plaat = []); if (!v.includes(nr)) { v.push(nr); if (v.length == nimi.length) g.add(150, 'lugesid kõik nimelised astmed läbi'); } } });
      }
      const otsas = (s, q) => { const [x, z] = koht(s, q); return { x, z, y: Math.max(korg(s), maa(x, z)) }; };
      const tahvel = (s, q, tekst) => { const [x, z, ang] = koht(s, q), y = maa(x, z); for (const d of [-.75, .75]) K.box(x + Math.cos(ang) * d - .05, y - .3, z - Math.sin(ang) * d - .05, x + Math.cos(ang) * d + .05, y + 1.9, z - Math.sin(ang) * d + .05, M(0x54361f)); const m = K.silt(tekst, 1.7, .65, { bg: '#e8dcc0', fg: '#3a2010', font: 'Georgia,serif' }); m.position.set(x, y + 1.6, z); m.rotation.y = ang + (s < L / 2 ? PI : 0); const n = m.clone(); n.rotation.y += PI; K.g.add(n); };
      tahvel(1.5, 2.6, 'TREPIMÄGI\nalla järve äärde'); tahvel(L - 1.5, -2.6, 'TREPIMÄGI\n158 astet üles');
      K.tegu({ id: 'vaade', ...otsas(2, -.5), r: 1.3, label: 'Vaata alla', fn: () => { const g = G(); g.say(g.P, K.pick(['järv on seal all. kaugel', 'alla on lihtne. üles on elu', 'põlved juba kardavad']), 2.4); } });
      K.tegu({ id: 'ules', ...otsas(2, .7), r: 1.3, on: () => o.all, label: 'Puhu hinge', fn: () => { const g = G(); o.all = 0; g.say(g.P, 'ÜLEVAL. kus mu kops on', 2.6); g.add(120, 'ronisid Trepimäest üles'); } });
      K.tegu({ id: 'all', ...otsas(L - 1.6, 0), r: 1.8, on: () => !o.all, label: 'Vaata üles trepile', fn: () => { const g = G(); o.all = 1; g.say(g.P, K.pick(['seda ma nüüd üles ei lähe', '158 tk. ma lugesin silmaga', 'kas lift on v']), 2.6); } });
      K.tegu({ id: 'loe', ...otsas(L / 2, 0), r: 1.6, label: 'Loe astmeid', fn: () => { const g = G(), n = ++loendur; g.say(g.P, ['79… vist', '81. ei, alustan uuesti', 'kokku 158. või 157 pluss üks', 'sassis. süüdi on pensionär, kes möödus'][(n - 1) % 4], 2.4); } });
      const j = K.inimene({ x: koht(6, 4)[0], z: koht(6, 4)[1], y: maa(...koht(6, 4)), pose: 'seisab', look: { top: 0xe06a20, hair: 0x3a2a1a, age: 34 } });
      const jutt = ['täna 14. ring', 'ära astu ette', 'arst käskis kõndida. ma liialdan', 'alla jookseb igaüks', 'kui ma kukun, ütle et meelega'];
      let s = 6, suund = 1, seisab = 0, m = 0;
      const nupp = K.tegu({ id: 'jooksja', x: 0, z: 0, r: 1.6, label: 'Hõika jooksjale', fn: () => { seisab = 2.6; G().say(j, jutt[m++ % jutt.length], 2.4); } });
      K.tick((dt, t) => { if (seisab > 0) seisab -= dt; else { s += suund * dt * (suund > 0 ? 2.6 : 1.5); if (s > L - 3) { suund = -1; seisab = 1.5; } if (s < 3) { suund = 1; seisab = 1.5; } } const [x, z, a] = koht(s, .8), y = korg(s); j.g.position.set(x, y + (seisab > 0 ? 0 : Math.abs(Math.sin(t * 7)) * .08), z); j.g.rotation.y = a + (suund > 0 ? 0 : PI); const [X, Z] = K.linna(x, z); j.p.set(X, K.g.position.y + y, Z); nupp.x = x; nupp.z = z; nupp.y = y; });
    }
  });
}
