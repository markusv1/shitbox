// Plays "Öine trenn Duos": walks round the squeaky boards, lets the bar down with the S key, shushes the speaker, hides in a cabinet, answers the old phones, lifts with everybody.
module.exports = { who: 'kerb', mang: () => {
  const V = () => game.G.varu.tartu_duo, L = (x, z) => V().linn(x, z), nyyd = () => game.G.varu.lovimang?.nyyd;
  // to a spot of the room [x, z] by the keys, round the boards and the things (a search on a 30 cm grid)
  const kohal = async (T, G, x, z) => {
    if (G.P.sc) return; const d = () => { const [a, b] = L(x, z); return T.kaugus(a, b); }; if (d() < .45) return;
    const y = G.P.p.y, S = .3, X = i => -5.7 + i * S, Z = j => -9.7 + j * S, W = 39, H = 32, vaba = (i, j) => { if (i < 0 || j < 0 || i >= W || j >= H) return false; const u = X(i), v = Z(j); if (V().LAUAD.some(q => u > q[0] - .2 && u < q[2] + .2 && v > q[1] - .2 && v < q[3] + .2)) return false; const [a, b] = L(u, v); return !G.hits(a, y + .1, b, .28, 1.4); };
    let algus = null, bd = 1e9; for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const [a, b] = L(X(i), Z(j)), q = T.kaugus(a, b); if (q < bd && vaba(i, j)) { bd = q; algus = [i, j]; } }
    const eel = new Map([[algus + '', null]]), jarg = [algus]; let lopp = algus, ld = 1e9;
    while (jarg.length) { const [i, j] = jarg.shift(), q = Math.hypot(X(i) - x, Z(j) - z); if (q < ld) { ld = q; lopp = [i, j]; } for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) if (!eel.has([a, b] + '') && vaba(a, b)) { eel.set([a, b] + '', [i, j]); jarg.push([a, b]); } }
    const tee = []; for (let q = lopp; q; q = eel.get(q + '')) tee.unshift(q);
    for (let k = 1; k < tee.length; k++) { const a = tee[k - 1], b = tee[k], c = tee[k + 1]; if (c && b[0] - a[0] == c[0] - b[0] && b[1] - a[1] == c[1] - b[1]) continue; await T.kond(...L(X(b[0]), Z(b[1])), .2, 8); }
  };
  // a needle: press in the green
  const noel = async (T, G) => { for (let n = 0; n < 900 && nyyd()?.nimi == 'noel'; n++) { const q = nyyd(); if (q.luk <= 0 && Math.abs(q.x - q.z) < .07) T.vajuta('lm:g0'); G.step(.02); if (n % 40 == 0) await T.oota(.05); } };
  const lase = async (T, G) => { let h = false; for (let n = 0; n < 900 && nyyd()?.nimi == 'langeta'; n++) { const q = nyyd(); if (q.v < .05) h = true; if (q.v > .24) h = false; G.key.KeyS = h && q.v >= 0; G.step(.05); if (n % 10 == 0) await T.oota(.05); } G.key.KeyS = false; };
  // back into the gym when somewhere else
  const sisse = async (T, G) => { if (G.G.kus.sees?.id == 'tartu_duo' && G.G.kus.sees.room == 'trenn') return true; await T.margile(); T.vajuta('uks'); await T.oota(3, () => G.G.kus.sees?.room == 'trenn'); return false; };
  return {
    hiili: async (T, G) => { if (!await sisse(T, G)) return; await kohal(T, G, -1, -7.3); T.vajuta('duo:kang'); },
    langeta: async (T, G) => { if (!await sisse(T, G)) return; if (nyyd()) return lase(T, G); await kohal(T, G, -1, -7.3); if (T.vajuta('duo:pingile')) await lase(T, G); },
    kolar: async (T, G) => { if (!await sisse(T, G)) return; if (!nyyd()) { await kohal(T, G, -2.5, -1.3); T.vajuta('duo:sosista'); } await noel(T, G); },
    hommik: async (T, G) => { if (!await sisse(T, G)) return; if (!G.P.sc) { await T.oota(1); await kohal(T, G, 4.5, -4); T.vajuta('duo:kappi'); } if (nyyd()) await noel(T, G); else await T.oota(2); },
    telefon: async (T, G) => { if (!await sisse(T, G)) return; if (T.leia('duo:t_keskjaam')) { T.vajuta('duo:t_keskjaam'); return T.oota(4); } const i = G.S.lugu.o.tel || 0; if (i > 2) return T.oota(3); const [x, z, a] = V().TEL[i]; await kohal(T, G, x + Math.sin(a) * .7, z + Math.cos(a) * .7); T.vajuta('duo:toru'); await T.oota(1); },
    kettad: async (T, G) => { if (!await sisse(T, G)) return; if (nyyd()) return noel(T, G); if (G.S.lugu.o.kaes) { await kohal(T, G, -1, -7.3); if (T.vajuta('duo:peale')) await noel(T, G); } else { await kohal(T, G, 2.4, -1.1); T.vajuta('duo:votaketas'); } },
    viimane: async (T, G) => { if (!await sisse(T, G)) return; if (G.S.lugu.o.valmis) return T.oota(3); if (nyyd()?.nimi == 'langeta') return lase(T, G); if (!nyyd()) { await kohal(T, G, -1, -7.3); if (!T.vajuta('duo:koos')) return; } while (nyyd()?.nimi == 'vahel') { T.vajuta('lm:g' + (1 - nyyd().v)); G.step(.2); } await lase(T, G); }
  };
} };
