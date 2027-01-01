// Makes eesti.html (level 5) out of level4.html, so the two pages do not drift apart: node tools/l5/leht.js. With --kontroll only says whether it is up to date.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..');
const card = require('../jagamine.js');
let s = fs.readFileSync(path.join(root, 'level4.html'), 'utf8');
for (const [a, b] of [['<title>Shitbox level 4</title>', '<title>Shitbox level 5</title>'], ['<div id="load">Laen Tallinna...</div>', '<div id="load">Laen Eestit...</div>'], ['aria-label="Shitbox level 4"', 'aria-label="Shitbox level 5"'],
  [card('level4.html'), card('eesti.html')],
  ['<b>laen linna</b>', '<b>laen maad</b>'], ['<p>Level 4: Tallinn</p>', '<p>Level 5: Eesti</p>'], ['<button id="go">Mine linna</button>', '<button id="go">Mine Raplasse</button>'], ['<button id="resume">Tagasi linna</button>', '<button id="resume">Tagasi</button>'],
  [', level 4</p>', ', level 5</p>'], ['<script src="linn.js"></script>', '<script src="l5/allikas.js"></script><script src="linn.js"></script>']]) {
  if (s.split(a).length != 2) { console.error('level4.html: not found exactly once: ' + a); process.exit(1); }
  s = s.replace(a, b);
}
const f = path.join(root, 'eesti.html');
if (process.argv[2] == '--kontroll') { if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') != s) { console.error('eesti.html is old: node tools/l5/leht.js'); process.exit(1); } } else { fs.writeFileSync(f, s); console.log('eesti.html'); }
