// Accuracy run: keyword rules vs Claude on docs/testset.json (add the real messages from teammates to that file).
// COSTS REAL MONEY: one API call per message, about $0.004 each (24 messages is roughly $0.10). Run: npm run eval
// Tune the prompt on the "dev" split; report numbers only from the "test" split.
import fs from 'node:fs';
import vm from 'node:vm';

try { process.loadEnvFile('.env'); } catch {}
process.env.RATE_LIMIT = '10000'; // this script calls the handler directly, so lift the per-IP cap
const { default: handler } = await import('./api/check.js');

const ctx = {};
vm.runInNewContext(fs.readFileSync('public/rules.js', 'utf8') + ';this.analyze=analyze', ctx);

const callClaude = (text, hints) => new Promise(resolve => {
  const res = { status(c) { this.code = c; return this; }, json(o) { resolve({ code: this.code, ...o }); } };
  handler({ method: 'POST', headers: {}, socket: { remoteAddress: 'eval' }, body: { mode: 'check', lang: 'en', text, hints } }, res);
});

const set = JSON.parse(fs.readFileSync('docs/testset.json', 'utf8'));
const rows = [];
let tokensIn = 0, tokensOut = 0;
const models = new Set();
for (const m of set) {
  const r = ctx.analyze(m.text);
  const c = await callClaude(m.text, r.flags.map(f => f.id));
  const rulesFlag = r.verdict !== 'ok';
  let claudeFlag = null, combined = null;
  if (c.verdict) {
    tokensIn += c.usage.in; tokensOut += c.usage.out; models.add(c.model);
    claudeFlag = c.verdict !== 'ok';
    combined = (r.verdict === 'scam' && c.verdict === 'ok') ? true : claudeFlag; // same rule as the page
  }
  rows.push({ id: m.id, split: m.split, label: m.label, source: m.source, rules: r.verdict, claude: c.verdict || `error ${c.code}`, rulesFlag, claudeFlag, combined });
  console.log(m.id.padEnd(4), m.label.padEnd(8), 'rules:', r.verdict.padEnd(10), 'claude:', c.verdict || `error ${c.code}`);
}

function score(split, key) {
  const part = rows.filter(r => r.split === split && r[key] !== null);
  const scams = part.filter(r => r.label === 'scam'), gens = part.filter(r => r.label === 'genuine');
  const caught = scams.filter(r => r[key]).length, falseAlarms = gens.filter(r => r[key]).length;
  const acc = (caught + gens.length - falseAlarms) / part.length;
  return { n: part.length, accuracy: (100 * acc).toFixed(0) + '%', scamsCaught: `${caught}/${scams.length}`, genuineFlagged: `${falseAlarms}/${gens.length}` };
}
console.log('\nHELD-OUT (test) results - the numbers to report:');
console.table({ rules: score('test', 'rulesFlag'), claude: score('test', 'claudeFlag'), 'claude + rules': score('test', 'combined') });
console.log('DEV results (used for tuning, do not report):');
console.table({ rules: score('dev', 'rulesFlag'), claude: score('dev', 'claudeFlag'), 'claude + rules': score('dev', 'combined') });
const cost = (tokensIn * 2 + tokensOut * 10) / 1e6;
console.log('models that answered:', [...models].join(', ') || 'none');
if ([...models].some(m => !String(m).startsWith('claude-sonnet-5-5'))) { console.error('NON-SONNET MODEL USED'); process.exitCode = 1; }
console.log(`tokens in ${tokensIn}, out ${tokensOut}, about $${cost.toFixed(3)}`);
fs.writeFileSync('docs/eval-results.json', JSON.stringify(rows, null, 1));
