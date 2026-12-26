// Before its mission (l5/lood/rapla_opel.js) the Opel coughs once when one gets in, and says that something is wrong with it.
{
  let koh = 0;
  Osa(G => ({ id: 'rapla_opel', tick() {
    if (koh || !G.P.car || G.car.id != 'opel' || G.S.tehtud.rapla_opel || G.lugu1) return; koh = 1; const c = G.car; G.fx('crank'); G.puff(G.V(c.p.x - Math.sin(c.face) * c.l, c.p.y + .5, c.p.z - Math.cos(c.face) * c.l), 14, 0x55585e, { sp: 1, up: 1.4, g: -.4, s: .14, life: 1.6 });
    G.toast('Opel: KÖH. KÖH', 'bad'); G.hiljem(1.2, () => G.say(G.P, 'tõmbab veel ühe korra, siis enam mitte. peaks üle vaatama', 3.4));
  } }));
}
