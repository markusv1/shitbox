// The player of the mission parnu_meri for test/l5.js: takes the stick, keeps the pensioner's pace, digs, catches the tray, wins the chair, swims in ten centimetres, finds the hole, dives and walks back.
module.exports = {
  who: 'kerb',
  mang: () => {
    const M = () => game.G.varu.lovimang, o = () => game.S.lugu?.o || {}, mg = () => M()?.nyyd, K = () => game.G.varu.parnu_meri;
    const vahel = async T => { for (let i = 0; i < 60 && mg()?.nimi == 'vahel'; i++) { T.vajuta('lm:g' + (mg().v == 1 ? 0 : 1)); await T.oota(.1); } };
    const oota = async T => { if (M()?.raagib) { await T.oota(1); return true; } return false; };
    const mine = async (T, G, r = 1.5) => { await T.margile(r); await T.oota(.5); };
    return {
      minek: async (T, G) => { if (mg()?.nimi == 'vahel') return vahel(T); if (await oota(T)) return; if (!T.vajuta(/lm:kepp|lm:kond/)) await mine(T, G); },
      detektor: async (T, G) => {
        if (await oota(T)) return; if (!o().det) { if (!T.vajuta(/lm:det/)) await mine(T, G); return; }
        const l = [[-3, 116], [11, 108], [2, 103]][o().leid || 0]; if (!l) { await T.oota(1); return; } const [x, z] = K().pt(l[0], l[1]); if (T.kaugus(x, z) > 1.5) await T.mine(x, z); T.vajuta(/lm:kaeva/); await T.oota(.3);
      },
      lati: async (T, G) => { if (mg()?.nimi == 'telefon') { T.vajuta('lm:g0'); await T.oota(.3); return; } if (await oota(T)) return; if (T.vajuta(/lm:haara|lm:joo/)) { await T.oota(2); return; } await mine(T, G, 1); },
      kohvik: async (T, G) => { if (mg()?.nimi == 'tool') { for (let i = 0; i < 100 && mg()?.nimi == 'tool'; i++) { if (mg().seis == 2) T.vajuta('lm:g0'); await T.oota(.2); } return; } if (await oota(T)) return; if (!T.vajuta(/lm:tool/)) await mine(T, G, 3); },
      ujumine: async (T, G) => { if (mg()?.nimi == 'vahel') return vahel(T); if (T.vajuta(/lm:pysti|lm:kiiresti/)) return; if (await oota(T)) return; if (!T.vajuta(/lm:kohuli/)) await mine(T, G, 3); },
      auk: async (T, G) => { if (await oota(T)) return; const A = K().AUK, [x, z] = K().pt(A.u, A.d - 6), n = o().proov || 0; if (n < 2) { const q = K().pt(A.u, A.d - 40 + n * 22); if (T.kaugus(...q) > 2) await T.mine(...q); } else if (T.kaugus(x, z) > 2) await T.mine(x, z); T.vajuta(/lm:torka/); await T.oota(.5); },
      hype: async (T, G) => { if (await oota(T)) return; if (T.vajuta(/lm:karju/)) { await T.oota(1); T.vajuta(/lm:valja/); return; } if (!T.vajuta(/lm:hyppa/)) await mine(T, G); await T.oota(3); },
      tagasi: async (T, G) => { if (await oota(T)) return; if (T.vajuta(/lm:vahele/)) { await T.oota(4); return; } const m = G.G.looMark(); if (m) await T.kond(m[0], m[2], 1.5, 10); await T.oota(.5); }
    };
  }
};
