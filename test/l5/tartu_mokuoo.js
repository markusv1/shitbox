// Plays "Möku öö": in at the door, the sleeper moved, the glass poured, the table football won with the stick and the kick button, a poem, the spoon won back, out again.
module.exports = {
  who: 'kerb', mang: () => {
    const M = () => game.G.varu.lovimang, ny = () => M().nyyd, raagib = () => M().raagib, paus = () => new Promise(r => setTimeout(r, 0));
    // the needle games: pressed while the needle stands in the green
    const noel = async (T, G) => { for (let n = 0; n < 3000 && /noel|kasi/.test(ny()?.nimi); n++) { const q = ny(); if (!(q.luk > 0) && Math.abs(q.x - q.z) < .05) T.vajuta('lm:g0'); G.step(1 / 60); if (n % 60 == 0) await paus(); } };
    const jalka = async (T, G) => { let oot = 0; try { for (let n = 0; n < 9000 && ny()?.nimi == 'jalka'; n++) { const q = ny(), e = q.viga; G.key.KeyD = e > .02; G.key.KeyA = e < -.02; if ((oot -= 1 / 30) <= 0 && q.kaes) { oot = .25; T.vajuta('lm:g0'); } G.step(1 / 30); if (n % 90 == 0) await paus(); } } finally { G.key.KeyA = G.key.KeyD = false; } };
    const sisse = async (T, G) => { if (G.P.f) return true; await T.margile(.8); await T.oota(6, () => T.leia(/Mökusse/)); T.vajuta(/Mökusse/); await T.oota(8, () => G.P.f); return false; };
    // in the room on foot: to the open middle, along it, then to the spot (metres of the room)
    const kond = async (T, G, x, z) => { const K = game.sees; if (!K) return; const [, pz] = game.W.kohalik(game.W.tuba, G.P.p.x, G.P.p.z); for (const [a, b] of [[0, pz], [0, z], [x, z]]) { const q = game.G.koht(K, a, b); await T.kond(q.x, q.z, .35, 8); } };
    const tee = async (T, G, nupp, x, z) => { await T.oota(12, () => !raagib()); if (!T.leia(nupp)) { await kond(T, G, x, z); await T.oota(3, () => T.leia(nupp)); } return T.vajuta(nupp); };
    const PANE = [-3.7, -1.8];
    return {
      diivan: async (T, G) => { if (!(await sisse(T, G))) return; await T.oota(20, () => !raagib()); if (/noel/.test(ny()?.nimi)) return noel(T, G); const o = G.S.lugu?.o; if (!o || o.magaja) return; if (!o.kannab) { if (await tee(T, G, 'tartu_mokuoo:tosta', 3, -6)) await noel(T, G); } else await tee(T, G, /tartu_mokuoo:pane_/, ...PANE); },
      klaas: async (T, G) => { if (!(await sisse(T, G))) return; if (/noel/.test(ny()?.nimi)) return noel(T, G); if (G.S.lugu?.o.valatud) return; if (raagib()) return T.oota(20, () => !raagib()); if (await tee(T, G, 'tartu_mokuoo:ring', -3.2, -7)) { await T.oota(20, () => !raagib()); await noel(T, G); } },
      jalka: async (T, G) => { if (!(await sisse(T, G))) return; if (ny()?.nimi == 'jalka') return jalka(T, G); if (raagib()) return T.oota(20, () => !raagib()); if (G.S.lugu?.o.voit) return; if (await tee(T, G, 'tartu_mokuoo:mang', 1.6, -3.1)) { await T.oota(20, () => ny()?.nimi == 'jalka'); await jalka(T, G); } },
      luule: async (T, G) => { if (!(await sisse(T, G))) return; await T.oota(30, () => !raagib()); if (G.S.lugu?.o.loetud) return; if (ny()?.nimi != 'luule') { await tee(T, G, 'tartu_mokuoo:kirjuta', -2.7, -4.2); return; } const v = ny().valik; if (v) T.vajuta(new RegExp('^' + v.find(q => q.k == 'ccbb'[ny().rida]).s + '$')); else if (T.vajuta(/Nuta ette/)) await T.oota(30, () => !raagib()); },
      valgus: async (T, G) => { if (!(await sisse(T, G))) return; if (/kasi/.test(ny()?.nimi)) return noel(T, G); await T.oota(30, () => !raagib()); const o = G.S.lugu?.o; if (!o) return; if (!o.lusikas) { const q = o.magaja == 'jalka' ? [1.6, -3.1] : o.magaja == 'peldik' ? [4.2, -1.8] : [-3.9, -1.8]; if (await tee(T, G, 'tartu_mokuoo:lusikas', ...q)) await noel(T, G); } else if (o.lusikas == 1) await tee(T, G, 'tartu_mokuoo:leti', -2.7, -7.1); else await T.oota(20, () => !raagib()); },
      koju: async (T, G) => { await T.oota(30, () => !raagib()); if (G.P.f) await tee(T, G, /Mine välja/, 0, -1.4); await T.oota(20, () => !G.S.lugu); }
    };
  }
};
