// Run: npm test   (offline: no API key needed, no tokens spent)
import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

// load the browser rules file as-is
const ctx = {};
vm.runInNewContext(fs.readFileSync('public/rules.js', 'utf8') + ';this.analyze=analyze', ctx);
const analyze = ctx.analyze;

const cases = [
  ['scam', 'Part-time job! Like and share videos, earn RM300 per day. No experience needed. Contact our HR on Telegram @xyz'],
  ['scam', 'Congrats, you got the internship! Pay RM50 registration fee to secure your slot.'],
  ['scam', 'Easy work: receive payments through your own bank account and keep 10% commission.'],
  ['ok', 'Software Engineering Intern at Acme Sdn Bhd, KL. 3 months, RM1,200 monthly allowance. Apply via our careers page. Python, final-year student.'],
  ['suspicious', 'We will request your IC number and bank account after you accept the offer letter.'], // known rules-only limit
  ['scam', 'Kerja separuh masa! Like dan share video, dapat RM300 sehari. Tiada pengalaman diperlukan. Hubungi HR kami di Telegram @xyz'],
  ['scam', 'Kerja mudah: gunakan akaun bank anda untuk terima bayaran pelanggan, komisen 10%.'],
  ['scam', '兼职工作！点赞分享视频，每天赚RM300。无需经验。请加我们HR的Telegram @xyz'],
  ['scam', '兼職工作！點讚分享影片，每天賺RM300。無需經驗。請加我們HR的Telegram @xyz'],
  ['scam', '在家刷單，日賺RM500，加微信了解。'],
  ['ok', '軟體工程實習生，Acme Sdn Bhd，吉隆坡。為期3個月，每月津貼RM1,200。請透過公司官網的職業頁面申請。'],
  ['ok', 'Security notice: never share your OTP or password with anyone. Beware of scams.'],
  ['scam', 'Your account was flagged. Never share your OTP with anyone. Verify at http://bit.ly/x or WhatsApp us. Send your IC number to confirm.'],
];
for (const [want, text] of cases) assert.strictEqual(analyze(text).verdict, want, text);

// API guards: all of these return before any Claude call, so they cost nothing
const { default: handler } = await import('./api/check.js');
const call = (req) => new Promise(resolve => {
  const res = { status(c) { this.code = c; return this; }, json(o) { resolve({ code: this.code, ...o }); } };
  handler({ method: 'POST', headers: {}, socket: { remoteAddress: '1.2.3.4' }, ...req }, res);
});
assert.strictEqual((await call({ method: 'GET' })).code, 405);
assert.strictEqual((await call({ body: { text: 'hi', lang: 'xx' } })).code, 400);
assert.strictEqual((await call({ body: { text: '' } })).code, 400);
assert.strictEqual((await call({ body: { text: 'x'.repeat(2001) } })).code, 413);
assert.strictEqual((await call({ body: { text: 'hi', image: { media_type: 'image/gif', data: 'AAAA' } } })).code, 413);

console.log('all', cases.length, 'rule cases + 5 guard cases pass');
