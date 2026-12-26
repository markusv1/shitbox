// The worker: melts men out of sight, so that no picture waits for it. Gets { id, kirje, aste }, gives { id, d } of mudel.js
self.window = self; importScripts('../three.min.js', 'mudel.js');
onmessage = e => { const { id, kirje, aste } = e.data; try { const g = ILUS.mudel.teeS(kirje, aste); let r; do r = g.next(); while (!r.done); const d = r.value, l = Object.values(d).filter(v => v.buffer).map(v => v.buffer); for (const q of d.I) l.push(q[0].buffer, q[1].buffer); postMessage({ id, d }, l); } catch (v) { postMessage({ id, viga: String(v?.stack || v) }); } };
