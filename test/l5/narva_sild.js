// Plays "Peata Putin Narva sillal": takes the rifle and the magazines from the chest, aims with the red dot at the onions and at the giant, calls Kalevipoeg and Vanemuine, fetches more magazines when empty.
module.exports = { who: 'habe', mang: () => {
  const Z = () => game.G.varu.narva, R = () => game.G.varu.vibu, v = () => game.S.vibu;
  const juurde = async (T, s, z) => { const [x, y, zz] = Z().koht(s, z, 1); await T.mine(x, zz, y + 1); };
  const lae = async T => { if (v().salv > 0) return true; if (v().salves < 1) { await juurde(T, 21.5, 3.4); for (let i = 0; i < 3; i++) T.vajuta('narva_nooled'); } if (!v().kaes) R().kate(1); R().lae(); await T.oota(2.5); return v().salv > 0; };
  const lase = async (T, G, p) => { if (!await lae(T)) return; if (!v().kaes) R().kate(1); R().siht = true; const suund = () => { const d = [p.x - G.P.p.x, p.y - G.P.p.y - 1.62, p.z - G.P.p.z]; G.cv.yaw = Math.atan2(d[0], d[2]); G.cv.pitch = -Math.atan2(d[1], Math.hypot(d[0], d[2])); }; suund(); G.step(.05); suund(); R().vajuta(); for (let i = 0; i < 6; i++) { suund(); G.step(.05); } R().lahti(); };
  return {
    sild: async T => { await juurde(T, 16, 2); await T.oota(1); },
    relv: async T => { await juurde(T, 20.5, 3.4); if (!T.vajuta('narva_vibu')) T.vajuta('narva_nooled'); if (v().olemas && !v().salv) { R().lae(); await T.oota(2.5); } await T.oota(.5); },
    sibulad: async (T, G) => { G.S.elu = 100; const q = Z().sibulad.slice().sort((a, b) => a.p.distanceTo(G.P.p) - b.p.distanceTo(G.P.p))[0]; if (!q) return T.oota(1); await lase(T, G, { x: q.p.x, y: q.p.y + .55, z: q.p.z }); await T.oota(.1); },
    putin: async (T, G) => { G.S.elu = 100; if (T.vajuta('narva_kalev') || T.vajuta('narva_vana')) return T.oota(1); const q = Z().pu; if (!q) return T.oota(1); await lase(T, G, { x: q.p.x, y: q.p.y + 9, z: q.p.z }); await T.oota(.1); },
    lopp: async T => { await T.oota(4); }
  };
} };
