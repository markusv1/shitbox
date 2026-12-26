// Pronkssiga (2008) in front of Tartu market hall: a life-size bronze pig standing on the pavement, its back and snout rubbed shiny; one can ride it. Frame: the middle of the pig, +z the snout.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'tartu_seakuju', nimi: 'Turu pronkssiga', x: 117569.6, z: 113821.6, a: 3.892, r: 16, kaugus: 160, etak: [], takso: [117582, 113802.3, 1.83],
    valis(K) {
      const G = () => K.G, o = K.o, PR = K.mat(0x8a6232, { emissive: 0x231608 }), LA = K.mat(0xd2a860, { emissive: 0x3a2a0c }), TU = K.mat(0x4a321a, { emissive: 0x100a04 });
      const siga = new T.Group(); K.g.add(siga);
      const osa = (geo, m, x, y, z) => { const q = K.mesh(geo, m, x, y, z); siga.add(q); return q; };
      const pall = (m, x, y, z, sx, sy, sz) => { const q = osa(new T.SphereGeometry(1, 12, 9), m, x, y, z); q.scale.set(sx, sy, sz); return q; };
      pall(PR, 0, .58, -.02, .37, .34, .66); pall(PR, 0, .6, -.34, .36, .35, .34); pall(PR, 0, .58, .32, .34, .32, .32);
      pall(LA, 0, .83, -.04, .2, .095, .42); pall(PR, 0, .7, .68, .24, .23, .25);
      const kars = osa(new T.CylinderGeometry(.1, .14, .2, 10), PR, 0, .66, .93); kars.rotation.x = H2;
      const ots = osa(new T.CylinderGeometry(.115, .115, .05, 12), LA, 0, .66, 1.05); ots.rotation.x = H2;
      for (const s of [-1, 1]) {
        pall(TU, s * .04, .665, 1.08, .022, .032, .012); pall(TU, s * .12, .78, .86, .028, .028, .028);
        const k = osa(new T.ConeGeometry(.09, .22, 5), PR, s * .17, .93, .68); k.rotation.set(.55, 0, -s * .5);
        for (const z of [-.38, .36]) { osa(new T.CylinderGeometry(.11, .065, .34, 8), PR, s * .2, .22, z); osa(new T.CylinderGeometry(.07, .085, .07, 8), TU, s * .2, .035, z + .015); }
      }
      const saba = osa(new T.TorusGeometry(.075, .022, 6, 12, PI * 1.7), PR, 0, .72, -.71); saba.rotation.set(0, H2, .4);
      pall(TU, 0, .56, .9, .06, .012, .05);
      K.lahti(siga);
      K.takista(-.4, -1, -.68, .4, .9, 1.02); K.takista(-4.5, -4, -4.5, 4.5, -3, 4.5);
      const mina = (t, s = 2.4) => G().say(G().P, t, s), punkt = (n, t) => G().add(n, t), rohi = () => ({ p: K.g.localToWorld(new T.Vector3(0, 1, .9)) }), rohk = () => G().say(rohi(), K.pick(['RÖHH', 'röh röh', 'RÖHHH']), 1.4);
      let kiik = 0, sc = null, kannus = 0;
      K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); const k = Math.min(1, kiik); siga.rotation.x = k * Math.sin(t * 9) * .12; siga.position.y = k * Math.abs(Math.sin(t * 9)) * .1; if (sc && G().P.sc === sc) sc.y = sc.y0 + siga.position.y; });
      const maha = () => { const g = G(); if (g.P.sc !== sc || !sc) return; g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); g.P.face = sc.out[3]; sc = null; kiik = 0; };
      K.tegu({ id: 'ratsu', x: 1, z: 0, r: 1.3, on: () => !G().P.sc, label: 'Istu sea selga', fn() {
        const g = G(), c = g.koht?.(K, 0, -.08, 0), v = g.koht?.(K, 1.05, -.1, -H2); if (!c || !v || g.P.sc) return;
        sc = g.P.sc = { x: c.x, y: c.y + .84, y0: c.y + .84, z: c.z, face: c.face, cam: [c.face + 2.3, .2, 3.6], out: [v.x, v.y, v.z, v.face], pose: (m, t) => { g.sit?.(m, t); m.legL?.rotation.set(-1.15, 0, -.65); m.legR?.rotation.set(-1.15, 0, .65); const q = kannus && kiik ? Math.sin(t * 9) : 0; m.armL?.rotation.set(-.9, 0, q ? .4 : .15); m.armR?.rotation.set(q ? -2.6 + q * .3 : -.9, 0, -.15); } };
        kannus = 0; g.fx?.('pick'); mina('nöö, põrsas'); o.sõit = (o.sõit || 0) + 1; if (o.sõit == 1) punkt(70, 'istusid pronkssea seljas');
      } });
      K.tegu({ id: 'kannus', x: 0, z: 0, sc: 1, on: () => !!sc && G().P.sc === sc, label: 'Anna kannuseid', fn() { kannus = 1; kiik = 2.6; rohk(); mina(K.pick(['JIIHAA', 'kiiremini, turg sulgeb', 'see liigub paremini kui opel']), 2); const n = o.kannus = (o.kannus || 0) + 1; if (n == 3) punkt(90, 'pronkssiga sai kolm ringi täis'); } });
      K.tegu({ id: 'maha', x: 0, z: 0, sc: 1, on: () => !!sc && G().P.sc === sc, label: 'Tule sea seljast', fn: maha });
      K.tegu({ id: 'karss', x: 0, z: 1.55, r: .9, label: 'Hõõru kärssa', fn() { const n = o.hõõru = (o.hõõru || 0) + 1; G().fx?.('pick'); mina(['soovin raha. palju', 'kärss on juba läikiv', 'õnn tuli. haiseb veidi', 'siga pilgutas, vannun'][(n - 1) % 4]); if (n == 1) punkt(40, 'hõõrusid seale õnne'); } });
      K.tegu({ id: 'porgand', x: -1, z: .9, r: .9, label: 'Paku porgandit', fn() { rohk(); mina(K.pick(['ta on dieedil, pronksdieedil', 'ei võta. uhke siga', 'söö ise siis']), 2.4); } });
      const taat = K.inimene({ x: -2.3, z: .6, a: H2, nimi: 'turumees Jüri', pose: 'seisab', jutt: ['lapsed ratsutavad, täismehed ka', 'see siga pole veel kordagi söönud', 'turul on liha, siin on kunst', 'kärssa hõõrud, saad odavama sibula', 'öösel ta käib Emajõel joomas'], look: { age: 63, top: 0x4a5a3a, hair: 0x9a9a92, beard: true } });
      K.tegu({ id: 'kysi', x: -2.3, z: 1.7, r: 1.1, label: 'Küsi sea nime', fn() { G().say(taat, K.pick(['mina hüüan teda Notsuks', 'tal pole passi', 'küsi ise, mulle ta ei vasta']), 2.4); } });
    },
    tapp: []
  });
}
