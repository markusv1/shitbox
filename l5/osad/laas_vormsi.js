// By the church and the ring crosses of Vormsi: no small talk, no gags.
{
  Osa(G => { let oma = false; const lase = () => { if (oma) { G.varu.vait = G.varu.rahu = false; oma = false; } }; return { id: 'laas_vormsi', start() { oma = false; }, cont() { lase(); }, tick() { const d = G.P.f?.r?.id === 'vormsi_kirik' ? 0 : G.P.f || G.W.ilm ? 1e9 : Math.hypot(G.P.p.x + 86080, G.P.p.z - 47710); if (d < 60 && !G.varu.vait && !G.varu.rahu) { G.varu.vait = 'laas_vormsi'; G.varu.rahu = true; oma = true; } else if (d > 66) lase(); } }; });
}
