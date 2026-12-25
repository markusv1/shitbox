const O = '/tmp/claude-0/s/443924955156/scratchpad/l4/pildid/b0-', fs = require('fs');
module.exports = async (p, { shot }) => {
  const ev = f => p.evaluate(f), log = async m => console.log(m, await ev(() => JSON.stringify([game.G.S.lugu?.i, game.G.S.lugu?.o?.lopp, game.opts().map(q => q.id), game.vead, game.G.S.score])));
  await ev(() => game.hupe(5)); await p.waitForTimeout(500);
  await ev(() => { game.step(1); let n = 0; game.key.KeyW = 1; game.cv.free = 1; while ((game.G.S.lugu.o.lopp.k || 0) == 0 && n++ < 400) { const P = game.P; game.cv.yaw = Math.atan2(-3 - P.p.x, 13 - P.p.z); game.step(.2); } game.key.KeyW = 0; }); await log('arrived'); await ev(() => game.step(1.5)); await shot(p, O + '1-vastu.png');
  await ev(() => { game.step(22); game.op('riided'); game.step(4); }); await log('asked');
  await ev(() => { game.P.p.set(6.4, .05, 13.4); game.P.face = game.cv.yaw = 2.4; game.step(.3); game.op('mast'); game.step(1.6); }); await shot(p, O + '2-mast.png'); await ev(() => game.step(3)); await log('dressed');
  await ev(() => { game.P.p.set(-3.4, .05, 12.2); game.P.face = game.cv.yaw = Math.PI; game.step(8); game.op('grill'); game.step(6); game.op('keera'); game.step(6.6); }); await shot(p, O + '3-grill.png'); await ev(() => { game.op('maha'); game.step(5); }); await log('grilled');
  await ev(() => { game.P.p.set(3.9, .05, 9.3); game.step(.3); game.op('istu'); game.step(16); }); await shot(p, O + '4-laud.png'); await ev(() => { for (let i = 0; i < 6; i++) { game.op('loe'); game.step(2); } }); await shot(p, O + '5-tahvel.png');
  await ev(() => { let n = 0; while (game.G.S.lugu.o.lopp.k < 5 && n++ < 100) game.step(1); game.step(3); }); await log('speeches'); await ev(() => { game.op('kuulatud'); game.step(.3); }); await log('choice'); await shot(p, O + '6-kone.png'); await ev(() => { game.op('maks'); game.step(5); game.op('terviseks'); game.step(4); }); await shot(p, O + '7-toost.png');
  await ev(() => game.step(6)); await log('free'); await shot(p, O + '8-vaba.png'); await ev(() => { game.step(60); }); await log('free 60 s'); await ev(() => { const a = game.G.varu.shitbox.AUTO; game.P.p.set(a[0] - 2, .1, a[1] - 1); game.step(.3); game.op('linna'); }); await p.waitForTimeout(300); await ev(() => game.step(1)); await log('city');
};
