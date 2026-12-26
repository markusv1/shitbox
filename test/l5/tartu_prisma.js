// Plays "Paadiga Prismasse": the wishes, the boat down the river (steered with the keys, the bridge ducked), the shelves, the till, the trolley, the load, the bag fished out on the way home, the bags on the bank.
module.exports = {
  who: 'kerb',
  mang: () => {
    const o = G => G.G.S.lugu?.o || {}, sees = G => G.G.kus?.sees?.id == 'tartu_prisma', mg = G => G.G.varu.lovimang?.nyyd;
    const vabaks = G => { for (const k of ['KeyW', 'KeyA', 'KeyD', 'KeyS']) G.key[k] = false; };
    // the boat: in, then the nose kept on the mark
    const soida = async (T, G, kuni) => {
      const b = () => o(G).b;
      if (!b()?.sees) { if (T.kaugus(b().x, b().z) > 8) await T.margile(1); await T.oota(1.5); if (!T.vajuta(/Istu paati/)) { await T.mine(b().kai?.[0] ?? 117466, b().kai?.[1] ?? 113703); await T.oota(1); T.vajuta(/Istu paati/); } await T.oota(1); }
      for (let i = 0; i < 1500 && b()?.sees && !kuni(); i++) {
        const m = G.G.looMark(); if (!m) break; const d = Math.atan2(m[0] - b().x, m[2] - b().z) - b().a, e = Math.atan2(Math.sin(d), Math.cos(d));
        G.key.KeyW = Math.abs(e) < 1.3 || Math.abs(b().v) < 1.5; G.key.KeyA = e > .08; G.key.KeyD = e < -.08;
        if (b().vesi > .2) T.vajuta(/Kühvelda/);
        T.vajuta(/Kummardu/);
        if (i % 150 == 149) T.vajuta(/vaikides edasi/);
        await T.oota(.2);
      }
      vabaks(G);
    };
    const tuppa = async (T, G) => { for (let i = 0; i < 3 && !sees(G); i++) { await T.margile(1.5); await T.oota(2); T.vajuta(/Mine Prismasse/); await T.oota(8, () => sees(G)); await T.oota(1); } };
    const riiulile = async (T, G, x, z) => { const c = G.G.varu.tprisma.tee(x, z); G.P.p.set(c.x, c.y, c.z); await T.oota(.3); };
    return {
      soovid: async (T, G) => { await T.margile(2); T.vajuta(/Küsi, mida tuua/); await T.oota(40, () => G.G.S.lugu?.i != 0); },
      alla: async (T, G) => { await soida(T, G, () => T.leia(/Seo paat kinni/)); T.vajuta(/Seo paat kinni/); await T.oota(2); },
      pood: async (T, G) => { await tuppa(T, G); for (let i = 0; i < 8 && G.G.S.lugu?.i == 2; i++) { const m = G.G.looMark(); if (!m) break; G.P.p.set(m[0], m[1] - 2, m[2]); await T.oota(.3); T.vajuta(/^lm:tp_oige/); await T.oota(1); } await T.oota(10, () => G.G.S.lugu?.i != 2); },
      kassa: async (T, G) => { await tuppa(T, G); if (!o(G).makstud && mg(G)?.nimi != 'kassa') { await riiulile(T, G, 4.6, -2.6); T.vajuta(/Alusta isekassat/); await T.oota(1); } for (let i = 0; i < 20 && mg(G)?.nimi == 'kassa'; i++) { T.vajuta([/Pane kotti/, /Võta ära/, /Näita ID/, /Seisa paigal/][mg(G).oige]); await T.oota(.8); } await T.oota(10, () => G.G.S.lugu?.i != 3); },
      karu: async (T, G) => {
        if (sees(G)) { await T.margile(1); await T.oota(.5); T.vajuta(/Mine välja/); await T.oota(8, () => !sees(G)); await T.oota(1); }
        if (!o(G).karu?.s) { await T.margile(3); await T.oota(2); }
        for (let i = 0; i < 12 && o(G).karu?.s == 1; i++) { const m = G.G.looMark(); await T.mine(m[0], m[2]); T.vajuta(/Haara käru/); await T.oota(1.5); }
        if (o(G).karu?.s == 2) { await T.mine(118781, 115360, 34); await T.oota(1); T.vajuta(/Tõsta käru tühjaks/); }
        await T.oota(10, () => G.G.S.lugu?.i != 4);
      },
      laadi: async (T, G) => { if (mg(G)?.nimi != 'laadi' && !o(G).laetud) { await T.mine(118788, 115360, 33); await T.oota(1); T.vajuta(/Laadi paat/); await T.oota(.5); } for (let i = 0; i < 12 && mg(G)?.nimi == 'laadi'; i++) { T.vajuta(mg(G).kaldus <= 0 ? /Pane ninna/ : /Pane ahtrisse/); await T.oota(.6); } await T.oota(14, () => G.G.S.lugu?.i != 5); },
      tagasi: async (T, G) => {
        for (let i = 0; i < 8 && G.G.S.lugu?.i == 6; i++) {
          if (mg(G)?.nimi == 'noel') { for (let k = 0; k < 400 && mg(G)?.nimi == 'noel'; k++) { const q = mg(G); if (q.luk <= 0 && Math.abs(q.x - q.z) < .08) T.vajuta(/TÕMBA/); await T.oota(.1); } await T.oota(1); continue; }
          await soida(T, G, () => T.leia(/Seo paat kinni/) || T.leia(/Õngitse/));
          if (T.vajuta(/Õngitse/)) { await T.oota(.3); continue; }
          if (T.vajuta(/Seo paat kinni/)) await T.oota(3);
        }
      },
      jaga: async (T, G) => { await T.margile(2); await T.oota(1); for (let i = 0; i < 3; i++) { T.vajuta(/Tõsta kott/); await T.oota(.6); } T.vajuta(/Anna Alxile/); await T.oota(30, () => !G.G.S.lugu); }
    };
  }
};
