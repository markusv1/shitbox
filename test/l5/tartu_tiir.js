// Plays "Koiduvõidujooks": the bet, the spoon while Ülo is not looking, the chalk hand, the belt walked off the neighbour, the sausage thrown over the dog, the photo aimed with the stick, the arch balanced with the keys, the sunrise and the slide.
module.exports = {
  who: 'kerb',
  mang: () => {
    const mg = G => G.G.varu.lovimang?.nyyd, o = G => G.G.S.lugu?.o || {}, sees = (G, id) => G.G.kus?.sees?.id == id;
    const tuppa = async (T, G, id, q) => { if (sees(G, id)) return; await T.margile(1.5); await T.oota(2); T.vajuta(q); await T.oota(10, () => sees(G, id)); await T.oota(1); };
    const margi = async (T, G, r) => { await T.margile(r); await T.oota(.5); };
    // inside a room one walks: a jump would leave it. In Möku along the open middle, in the gym along the free aisle
    const toas = async (T, G) => { const m = G.G.looMark(); if (!m) return; if (sees(G, 'tartu_moku')) { const [x, z] = game.W.kohalik(game.W.tuba, m[0], m[2]), [, pz] = game.W.kohalik(game.W.tuba, G.P.p.x, G.P.p.z); for (const [a, b] of [[0, pz], [0, z], [x, z]]) { const q = G.G.koht(game.sees, a, b); await T.kond(q.x, q.z, .35, 8); } } else { const L = G.G.varu.veeriku, o = L.tee(0, 0), a = L.tee(1, 0), lx = (x, z) => (x - o.x) * (a.x - o.x) + (z - o.z) * (a.z - o.z), k = L.tee(lx(G.P.p.x, G.P.p.z), -3.6), k2 = L.tee(lx(m[0], m[2]), -3.6); await T.kond(k.x, k.z, .5, 8); await T.kond(k2.x, k2.z, .5, 8); await T.kond(m[0], m[2], .7, 8); } await T.oota(1); };
    const nupp = async (T, G, q, r = 1.2) => { if (T.vajuta(q)) return true; if (G.G.kus?.sees) await toas(T, G); else await margi(T, G, r); return T.vajuta(q); };
    const jutt = async (T, G) => { await T.oota(1.5); };
    const lahti = () => { for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) game.key[k] = false; };
    return {
      kihlvedu: async (T, G) => { if (!o(G).kihl) await nupp(T, G, /Kuula Gregi/); await jutt(T, G); },
      lusikas: async (T, G) => {
        await tuppa(T, G, 'tartu_moku', /Mine Mökusse/);
        if (mg(G)?.nimi != 'hiili' && !o(G).lus) { await nupp(T, G, /Küsi lusikat/); await T.oota(20, () => mg(G)?.nimi == 'hiili'); }
        for (let i = 0; i < 300 && mg(G)?.nimi == 'hiili'; i++) { if (!mg(G).naeb) T.vajuta(/Nihuta/); await T.oota(.4); }
        await jutt(T, G);
      },
      kriit: async (T, G) => {
        await tuppa(T, G, 'tartu_veeriku', /Mine Veeriku Gymi/);
        if ((o(G).kriit || 0) < 3) { await nupp(T, G, /Pane kriiti/); await T.oota(.5); return; }
        if (!o(G).jalg) { if (mg(G)?.nimi != 'noel') await nupp(T, G, /käsi selga/); for (let i = 0; i < 200 && mg(G)?.nimi == 'noel'; i++) { const q = mg(G); if (!q.luk || q.luk <= 0) if (Math.abs(q.x - q.z) < .07) T.vajuta(/LAJATA$/); await T.oota(.05); } }
        await jutt(T, G);
      },
      voo: async (T, G) => {
        if (o(G).voo_v) return jutt(T, G); if (!T.leia(/Haara vööotsast/)) await margi(T, G, 2); if (T.vajuta(/Haara vööotsast/)) await T.oota(.5);
        for (let i = 0; i < 40 && !o(G).voo_v; i++) { const m = G.G.looMark(); if (!m || m[3] != 'TIIRUTA') break; if (!await T.kond(m[0], m[2], .6, 5)) break; }
        if (!o(G).voo_v) T.vajuta(/Sikuta/); await T.oota(.5);
      },
      vorst: async (T, G) => {
        if (!o(G).ost) { await nupp(T, G, /Osta vorst/); await T.oota(1); return; }
        if ((o(G).visked || 0) < 5) { if (!G.G.varu.tiir?.koer()) await margi(T, G, 5); T.vajuta(/Viska edasi/); for (let i = 0; i < 600 && (o(G).visked || 0) < 5; i++) { const k = G.G.varu.tiir?.koer(); if (k && !k.lend && k.d < 2.7 && k.d > .7) T.vajuta(/^lm:viska_/); await T.oota(.1); } }
        if (!o(G).vorst) await margi(T, G, 2); await T.oota(1.5);
      },
      foto: async (T, G) => {
        if (!o(G).sea) { await nupp(T, G, /Sea sõbrad/, 2); await T.oota(4); return; }
        if (!o(G).foto) {
          if (mg(G)?.nimi != 'pilt') await nupp(T, G, /Kükita fotograafiks/, 1);
          for (let i = 0; i < 300 && mg(G)?.nimi == 'pilt'; i++) { const q = mg(G); lahti(); if (Math.hypot(q.ox, q.oy) < .25) { T.vajuta(/Pildista/); await T.oota(.3); continue; } G.key.KeyA = q.ox > .15; G.key.KeyD = q.ox < -.15; G.key.KeyS = q.oy > .15; G.key.KeyW = q.oy < -.15; await T.oota(.1); }
          lahti();
        }
        await jutt(T, G);
      },
      kaar: async (T, G) => {
        if (!mg(G)) { if (o(G).vees) return T.oota(2); if (!o(G).selg) { await nupp(T, G, /Kerb selga|Kaki selga/, 1); await T.oota(1); return; } if (!await nupp(T, G, /Astu kaarele/, 1)) return T.oota(1); }
        for (let i = 0; i < 900; i++) { const q = mg(G); if (q?.nimi != 'kaar') break; G.key.KeyW = Math.abs(q.L) < .45; G.key.KeyA = q.L > .08; G.key.KeyD = q.L < -.08; if (q.hada >= 0) T.vajuta('lm:g' + q.hada); await T.oota(.1); }
        lahti();
        for (let i = 0; i < 40 && mg(G)?.nimi == 'vahel'; i++) { T.vajuta('lm:g' + (mg(G).v == 1 ? 0 : 1)); await T.oota(.2); }
      },
      paike: async (T, G) => { if (!o(G).paike) { T.vajuta(/Vaata päikesetõusu/); await T.oota(14, () => o(G).paike); } else { await T.oota(22, () => T.leia(/Lase tagumikuga/)); T.vajuta(/Lase tagumikuga/); await T.oota(8, () => !G.G.S.lugu || o(G).all); } await T.oota(2); }
    };
  }
};
