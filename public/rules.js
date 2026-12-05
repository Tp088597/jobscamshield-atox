// Rule layer for the job-scam shield example. No dependencies; works in the browser and in node.
// Patterns cover English, Bahasa Malaysia, Simplified and Traditional Chinese.
// Chinese uses [简繁] character pairs (e.g. [报報]) so one pattern matches both scripts.
// src = official advisory the rule is based on. null = common pattern, NOT yet sourced (find one before the real submission).
const SRC = {
  fee: 'https://www.thestar.com.my/news/nation/2026/01/10/cops-no-fees-for-job-applications',
  task: 'https://www.freemalaysiatoday.com/category/nation/2026/04/07/bukit-aman-warns-of-like-and-share-approach-in-online-job-scams',
  mule: 'https://my.jobstreet.com/about/news/article/jobstreet-warns-recruitment-scams',
};

const RULES = [
  { id: 'fee', w: 5, src: SRC.fee,
    re: /(registration|deposit|processing|training|admin|uniform|starter kit|security|commitment|application|placement)\s*(fee|payment|deposit)|pay\s*(rm|myr)\s?\d+|bayar\s*(rm)?\s?\d+|(yuran|bayaran)\s+(pendaftaran|proses|latihan|pendahuluan|deposit)|wang cagaran|押金|[报報]名[费費]|手[续續][费費]|培[训訓][费費]|保[证證]金|入[职職][费費]|[会會][员員][费費]|[缴繳交付]([费費]|款|[钱錢])/i,
    en: ['Asks you to pay money', 'Employers should not charge you to hire you. If a programme charges a fee, check who is charging and what it is for.'],
    bm: ['Meminta anda membayar wang', 'Majikan tidak sepatutnya mengenakan bayaran untuk mengambil anda bekerja. Jika program mengenakan yuran, semak siapa yang mengenakannya dan untuk apa.'],
    zh: ['要求你付钱', '雇主不应向你收取录用费用。如果某个计划要收费，请先核实是谁收费、费用用于什么。'],
    zht: ['要求你付錢', '僱主不應向你收取錄用費用。如果某個計劃要收費，請先核實是誰收費、費用用於什麼。'] },
  { id: 'mule', w: 5, src: SRC.mule,
    re: /(use|through|via) your (own )?(personal )?(bank )?account|(process|receive|transfer)[^.\n]{0,20}(payments?|funds?)|guna(kan)? akaun (bank )?(anda|sendiri)|(terima|pindah(kan)?|proses)[^.\n]{0,20}(wang|dana|bayaran)[^.\n]{0,20}akaun|[用借租](你的?)?([银銀]行)?([户戶]口|[账賬帳][户戶]|[账賬帳][号號])|(收款|[转轉][账賬帳]|代收)[^。\n]{0,15}(佣金|抽成|[报報]酬)/i,
    en: ['Wants to move money through your account', 'This is how money mules are recruited. You can be held responsible.'],
    bm: ['Mahu memindahkan wang melalui akaun anda', 'Ini cara "keldai wang" direkrut. Anda boleh dipertanggungjawabkan.'],
    zh: ['想通过你的户口转钱', '这是招募"钱骡"的手法，你可能要承担法律责任。'],
    zht: ['想透過你的戶口轉錢', '這是招募「錢騾」的手法，你可能要承擔法律責任。'] },
  { id: 'task', w: 4, src: SRC.task,
    re: /(like|share|subscribe|follow|rate|review)\b[^.\n]{0,60}(earn|rm\s?\d+|commission|komisen|bayaran|dapat)|\b(complete|finish)\s+(simple\s+)?tasks?\b|tugasan (mudah|ringkas)|(buat|siapkan) tugasan|刷[单單]|([点點][赞讚贊]|[关關]注|分享|做任[务務]|[简簡][单單]任[务務])[^。\n]{0,30}([赚賺]|佣金|收入|rm\s?\d+)/i,
    en: ['"Like, share, earn" style tasks', 'Police name this as a top part-time job scam tactic.'],
    bm: ['Tugasan jenis "like, share, dapat duit"', 'Polis menyatakan ini taktik utama penipuan kerja separuh masa.'],
    zh: ['"点赞、分享、赚钱"类任务', '警方指出这是兼职诈骗最常见的手法之一。'],
    zht: ['「點讚、分享、賺錢」類任務', '警方指出這是兼職詐騙最常見的手法之一。'] },
  { id: 'id', w: 4, src: null,
    re: /(bank account|akaun bank|ic number|no\.? ?ic|nombor ic|kad pengenalan|mykad|\botp\b|\btac\b|password|kata laluan|\bcvv\b|atm pin|身份[证證]|[银銀]行([户戶]口|[账賬帳][户戶]|[账賬帳][号號]|卡)|[验驗][证證][码碼]|密[码碼])/i,
    en: ['Asks for IC, bank or login details', 'Never share these before you have verified the company yourself.'],
    bm: ['Meminta IC, akaun bank atau maklumat log masuk', 'Jangan kongsi sebelum anda sahkan syarikat itu sendiri.'],
    zh: ['索取身份证、银行或登录资料', '在亲自核实公司之前，绝对不要提供这些资料。'],
    zht: ['索取身份證、銀行或登入資料', '在親自核實公司之前，絕對不要提供這些資料。'] },
  { id: 'pay', w: 3, src: null,
    re: /rm\s?\d{3,}\s?(\/|per|a)?\s?(day|hour|hari|jam|daily|harian|sehari|sejam)|(sehari|harian|sejam)\s?rm\s?\d{3,}|(earn|income|pendapatan)[^.\n]{0,20}rm\s?\d{4,}|(日薪|日[赚賺]|[时時]薪|每天|一天|每日)[^。\n]{0,8}(rm\s?)?\d{3,}|(rm\s?)?\d{3,}\s?(\/天|一天|每天|每日)/i,
    en: ['Pay is too good for the work', 'Very high daily or hourly pay for simple work is a classic lure.'],
    bm: ['Gaji terlalu tinggi untuk kerja ini', 'Gaji harian atau sejam yang sangat tinggi untuk kerja mudah ialah umpan biasa.'],
    zh: ['薪水高得不合理', '简单工作却给很高的日薪或时薪，是典型的诱饵。'],
    zht: ['薪水高得不合理', '簡單工作卻給很高的日薪或時薪，是典型的誘餌。'] },
  { id: 'chat', w: 2, src: null,
    re: /(telegram|wechat|whatsapp|wasap|微信|[电電][报報])/i,
    en: ['Moves you to a chat app', 'Real recruiters also use email or a company page, not only chat.'],
    bm: ['Mengarahkan anda ke aplikasi sembang', 'Perekrut sebenar juga guna e-mel atau halaman syarikat, bukan sembang sahaja.'],
    zh: ['把你转到聊天软件', '正规招聘也会使用电邮或公司页面，而不只是聊天软件。'],
    zht: ['把你轉到聊天軟體', '正規招聘也會使用電郵或公司頁面，而不只是聊天軟體。'] },
  { id: 'mail', w: 1, src: null,
    re: /\b[\w.+-]+@(gmail|yahoo|hotmail|outlook)\.com\b/i,
    en: ['Free email address', 'Companies usually hire from their own domain. Small firms sometimes do not.'],
    bm: ['Alamat e-mel percuma', 'Syarikat biasanya guna domain sendiri. Firma kecil kadang-kadang tidak.'],
    zh: ['使用免费电邮地址', '公司通常使用自己的域名电邮，但小公司有时不会。'],
    zht: ['使用免費電郵地址', '公司通常使用自己的網域電郵，但小公司有時不會。'] },
  { id: 'rush', w: 1, src: null,
    re: /(no experience( needed| required)?|tiada pengalaman|urgent|segera|limited (slots|spots)|tempat terhad|today only|hari ini sahaja|apply now|mohon sekarang|immediate start|([无無]需|不需要|零)[经經][验驗]|名[额額]有限|急聘|[仅僅]限今天|[马馬]上|立即)/i,
    en: ['Pressure or "no experience needed"', 'Urgency is used to stop you from checking.'],
    bm: ['Desakan atau "tiada pengalaman diperlukan"', 'Desakan digunakan supaya anda tidak sempat menyemak.'],
    zh: ['催促你或称"无需经验"', '制造紧迫感是为了让你来不及核实。'],
    zht: ['催促你或稱「無需經驗」', '製造緊迫感是為了讓你來不及核實。'] },
  // yellow-only rules (w below 3 never counts as a red flag)
  { id: 'link', w: 1, src: null,
    re: /\bhttp:\/\/\S+|\b(bit\.ly|tinyurl\.com|s\.id|cutt\.ly|rb\.gy|shorturl\.at|t\.me|wa\.me)\/\S+/i,
    en: ['Insecure or shortened link', 'Links without https, or shortened ones (bit.ly, t.me), hide where they really lead.'],
    bm: ['Pautan tidak selamat atau dipendekkan', 'Pautan tanpa https, atau yang dipendekkan (bit.ly, t.me), menyembunyikan destinasi sebenar.'],
    zh: ['不安全或缩短的链接', '没有 https 或被缩短的链接（bit.ly、t.me）会隐藏真正的去向。'],
    zht: ['不安全或縮短的連結', '沒有 https 或被縮短的連結（bit.ly、t.me）會隱藏真正的去向。'] },
  { id: 'warn', w: 0, src: null,
    re: /(do not|don'?t|never)\s+(share|give|send|disclose)[^.\n]{0,40}(otp|password|pin|tac|ic|bank)|beware of (scams?|fraud)|(jangan|usah)\s+(kongsi|beri|dedah)[^.\n]{0,40}(otp|tac|kata laluan|pin|ic|akaun)|awas penipuan|(请勿|請勿|切勿|不要)[^。\n]{0,12}(透露|泄露|洩露|提供|分享)[^。\n]{0,10}|[谨謹]防|小心[诈詐][骗騙]/i,
    en: ['Message contains a security warning', 'Genuine notices do warn like this, but scammers copy it to look safe. Check the sender yourself.'],
    bm: ['Mesej mengandungi amaran keselamatan', 'Notis sebenar memang beramaran begini, tetapi penipu meniru untuk nampak selamat. Semak penghantar sendiri.'],
    zh: ['信息中含有安全警告', '正规通知确实会这样提醒，但骗子也会模仿来显得可信。请自行核实发送者。'],
    zht: ['資訊中含有安全警告', '正規通知確實會這樣提醒，但騙子也會模仿來顯得可信。請自行核實發送者。'] },
];

function analyze(text) {
  const flags = [];
  let score = 0;
  const hits = RULES.map(r => [r, text.match(r.re)]).filter(([, m]) => m);
  // ponytail: IC/bank/OTP words inside a warning sentence ("never share your OTP") count as yellow only.
  // If the message also asks for them outside the warning, it stays red. Scams can fake warnings: yellow, never green.
  const warn = RULES.find(r => r.id === 'warn');
  const outside = text.replace(new RegExp(warn.re.source, 'gi'), ' ');
  for (const [r, m] of hits) {
    const m2 = r.id === 'id' && hits.some(([h]) => h.id === 'warn') ? outside.match(r.re) : m;
    const w = m2 ? r.w : 1;
    flags.push({ ...r, w, match: (m2 || m)[0], level: w >= 3 ? 'red' : 'yellow' });
    score += w;
  }
  // ponytail: fixed thresholds, tune on the held-out test set
  const verdict = score >= 5 ? 'scam' : score >= 2 ? 'suspicious' : 'ok';
  return { verdict, score, flags };
}

if (typeof module !== 'undefined') module.exports = { analyze, RULES };
