const O = '/tmp/claude-0/s/443924955156/scratchpad/l4/pildid/b0-';
module.exports = async (p, { shot }) => {
  console.log(await p.evaluate(() => { game.start(); game.step(1); const o = game.opts().map(q => q.label); return JSON.stringify([o, game.vead, game.S.lugu]); }));
  await p.evaluate(() => { game.G.lugu('poissmees'); game.step(4); }); await shot(p, O + 'algus.png');
  await p.evaluate(() => game.hupe(5)); await p.waitForTimeout(600); console.log(await p.evaluate(() => { game.step(2); return JSON.stringify([game.S.lugu, game.vead, game.G.kus]); })); await shot(p, O + 'tulek.png');
  const kaam = async (n, a, c) => { const u = await p.evaluate(([a, c]) => { game.cam.position.set(...a); game.cam.lookAt(...c); game.cam.fov = 60; game.cam.updateProjectionMatrix(); game.render(); return document.getElementById('c').toDataURL('image/jpeg', .85); }, [a, c]); require('fs').writeFileSync(O + n + '.jpg', Buffer.from(u.split(',')[1], 'base64')); console.log(n, await p.evaluate(() => JSON.stringify(game.mootmed()))); };
  await kaam('maja', [-14, 4, 24], [0, 3, 3]); await kaam('jarv', [26, 9, 24], [0, 3, 0]); await kaam('tagant', [-18, 7, -18], [0, 3, 0]); await kaam('laud', [3.9, 1.9, 11], [3.4, 1.5, 4]); await kaam('tuba', [-5, 1.9, -1], [4, 1.2, 3]); await kaam('saun', [2.3, 1.9, -.4], [4.5, .8, -4]); await kaam('yleval', [5, 4.8, 4], [-3, 3.6, -3]);
};
