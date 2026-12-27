// Writes the missions of levels 4 and 5 into tabel-kava.js out of l4/ules and l5/ules: node tools/tabel-kava.js. tools/l4/nimekiri.js does it too. With --kontroll only says whether it is up to date.
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..'), FAIL = path.join(root, 'tabel-kava.js');
const JOON = '// ---------- made by tools/tabel-kava.js, do not edit below this line\n';
const LOOD = { 4: [['poissmees', 'Poissmeesteõhtu'], ['lada', 'too kerb autole laudurit']], 5: [] }; // the ones without a card in ules/: the level code reports them itself
function ules(k) {
  const l = [], kaust = path.join(root, k, 'ules');
  for (const f of fs.readdirSync(kaust).filter(f => f.endsWith('.js')).sort()) vm.runInNewContext(fs.readFileSync(path.join(kaust, f), 'utf8'), { Ules: o => l.push([o.id, o.nimi]), World: { lae() { } } }, { filename: `${k}/ules/${f}`, timeout: 5000 });
  return l;
}
const rida = q => `  [${q.map(t => `'${t.replace(/[\\']/g, '\\$&')}'`).join(', ')}]`;
const tee = () => fs.readFileSync(FAIL, 'utf8').split(JOON)[0] + JOON + [4, 5].map(n => `window.TABEL_KAVA[${n}] = [\n${[...ules('l' + n), ...LOOD[n]].map(rida).join(',\n')}\n];\n`).join('');
function kirjuta() { fs.writeFileSync(FAIL, tee()); }
module.exports = kirjuta;
if (require.main === module) { if (process.argv[2] == '--kontroll') { if (fs.readFileSync(FAIL, 'utf8') != tee()) { console.error('tabel-kava.js is old: node tools/tabel-kava.js'); process.exit(1); } } else kirjuta(); }
