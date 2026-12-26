// Plays "Veeriku jõupäev": into the gym, every bar loaded in turns, the squat with the keys, the bench a hand a side, the friend caught at the right moment, the deadlift on Kael's word, the last try, Kerb, the paper.
module.exports = {
  who: 'euro',
  mang: () => {
    const sees = G => G.G.kus?.sees?.id == 'tartu_veeriku', mg = G => G.G.varu.lovimang?.nyyd;
    const tuppa = async (T, G) => { if (sees(G)) return; await T.margile(1.5); await T.oota(2); T.vajuta(/Mine Veeriku Gym/); await T.oota(8, () => sees(G)); await T.oota(1); };
    // inside the gym one walks: to the free aisle first, then to the arrow
    const kond = async (T, G) => { const m = G.G.looMark(), L = G.G.varu.veeriku; if (!m || !L) return; const o = L.tee(0, 0), a = L.tee(1, 0), lx = (x, z) => (x - o.x) * (a.x - o.x) + (z - o.z) * (a.z - o.z), k = L.tee(lx(G.P.p.x, G.P.p.z), -3.6), k2 = L.tee(lx(m[0], m[2]), -3.6); await T.kond(k.x, k.z, .5, 8); await T.kond(k2.x, k2.z, .5, 8); await T.kond(m[0], m[2], .8, 8); await T.oota(1.2); };
    const nupp = async (T, G, q) => { await tuppa(T, G); if (T.vajuta(q)) return true; await kond(T, G); return T.vajuta(q); };
    const laadi = async (T, G) => { for (let i = 0; i < 60; i++) { const q = mg(G); if (q?.nimi != 'laadi') return; const w = j => q.s[j][0] * 3 + q.s[j][1], t = q.t, puudu = j => q.s[j][0] < t[0] || q.s[j][1] < t[1]; if (q.kummul || !puudu(0) && !puudu(1)) { await T.oota(1.5); continue; } const j = !puudu(0) ? 1 : !puudu(1) ? 0 : w(0) <= w(1) ? 0 : 1; if (q.pool != j) T.vajuta(/Teine pool/); T.vajuta(q.s[j][0] < t[0] ? /Pane punane/ : /Pane roheline/); await T.oota(.3); } };
    const kukk = async (T, G) => { for (let i = 0; i < 700; i++) { const q = mg(G); if (q?.nimi != 'kukk') break; G.key.KeyS = !q.all; G.key.KeyW = !!q.all; G.key.KeyA = q.L > .12; G.key.KeyD = q.L < -.12; await T.oota(.1); } G.key.KeyS = G.key.KeyW = G.key.KeyA = G.key.KeyD = false; };
    const pink = async (T, G) => { for (let i = 0; i < 600; i++) { const q = mg(G); if (q?.nimi != 'pink') return; if (q.faas == 'yles') { T.vajuta(q.v <= q.p ? /VASAK/ : /PAREM/); } await T.oota(.15); } };
    const julg = async (T, G) => { for (let i = 0; i < 600; i++) { const q = mg(G); if (q?.nimi != 'julg') return; if (q.faas == 'paris' && q.h < .2) T.vajuta(/HAARA/); await T.oota(.1); } };
    const surm = async (T, G) => { for (let i = 0; i < 600; i++) { const q = mg(G); if (q?.nimi != 'surm') return; if (q.faas == 'tomme') T.vajuta(/KISU/); else if (q.faas == 'hoia') { if (q.sona == 'MAHA') T.vajuta(/Pane maha/); else if (q.p < .9) T.vajuta(/KISU/); } await T.oota(.15); } };
    const viim = async (T, G) => { for (let i = 0; i < 400; i++) { const q = mg(G); if (q?.nimi != 'viim') return; T.vajuta(q.ohk < .35 ? /KARJU/ : /TÕMBA/); await T.oota(.2); } };
    const tost = (k, alusta, mang) => async (T, G) => { if (!G.G.S.lugu.o.laetud?.[k]) { if (mg(G)?.nimi != 'laadi') await nupp(T, G, /Lae kang/); await laadi(T, G); await T.oota(.5); } if (mg(G)?.nimi != k) await nupp(T, G, alusta); await mang(T, G); await T.oota(1); };
    return {
      kogunemine: async (T, G) => { await nupp(T, G, /Alusta trenni/); await T.oota(40, () => G.G.S.lugu?.i != 0); },
      kukk: tost('kukk', /Alusta kükki/, kukk), pink: tost('pink', /Heida pingile/, pink), surm: tost('surm', /Haara kangist/, surm),
      koristus: async (T, G) => { await tuppa(T, G); for (let i = 0; i < 40 && G.G.S.lugu && !G.G.S.lugu.o.koristus; i++) { if (!T.vajuta(/Võta ketas|Pane riiulile/)) { await kond(T, G); T.vajuta(/Võta ketas|Pane riiulile/); } await T.oota(.3); } await T.oota(1); },
      julgestus: async (T, G) => { if (mg(G)?.nimi != 'julg') await nupp(T, G, /Asu julgestama/); await julg(T, G); await T.oota(1); },
      viimane: async (T, G) => { const o = () => G.G.S.lugu?.o || {}; if (!o().viim) { if (!o().laetud?.viim && G.G.who != 'kerb') { if (mg(G)?.nimi != 'laadi') await nupp(T, G, /Lae veel/); await laadi(T, G); await T.oota(.5); } if (mg(G)?.nimi != 'viim') await nupp(T, G, /viimasele katsele/); await viim(T, G); await T.oota(1); } if (o().viim && !o().kerb) { await T.oota(6); await nupp(T, G, /Lase Kerbil/); await T.oota(30, () => o().kerb); } await T.oota(12, () => G.G.S.lugu?.i != 6); },
      tabel: async (T, G) => {
        // the rule of the paper for every player, with a good try and a bad one: [who, fails of squat, bench, deadlift, lifts he takes, winner]
        for (const [who, a, b, c, mitu, voit] of [['habe', 0, 1, 0, 3, 'habe'], ['habe', 3, 2, 0, 1, 'euro'], ['euro', 1, 0, 0, 3, 'euro'], ['euro', 2, 3, 3, 0, 'habe'], ['vargas', 0, 0, 0, 1, 'viik'], ['vargas', 1, 2, 1, 0, 'viik'], ['boge', 2, 0, 1, 1, 'viik'], ['boge', 1, 1, 1, 0, 'viik'], ['kerb', 0, 0, 0, 0, 'viik'], ['kerb', 3, 3, 3, 0, 'viik']]) { const q = G.G.varu.veerikuOtsus(who, { kukk: a, pink: b, surm: c }), n = Object.values(q.alad).filter(x => x == who).length; if (n != mitu || q.voit != voit) throw Error(`otsus ${who} ${a}${b}${c}: ${n} ala, võitja ${q.voit}`); }
        await nupp(T, G, /Loe tulemused/); await T.oota(1); T.vajuta(/Pane seinale/); await T.oota(20, () => !G.G.S.lugu); }
    };
  }
};
