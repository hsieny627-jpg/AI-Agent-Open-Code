/* vs/_say5.js — 🎤 四年級 期末句型 口說 5 題（老師 2026-12-30 訊息 162：「請優先將 [四年級期末句型的口說題目] 單獨 列出 5 題, 以[問 答句型] 為主，一題佔總分 20%，當作獨立的[學習主題]」；
 *   訊息 165：「[口說]不需提示就答對 : 一題分數 × 2。」）
 *   這一個檔 ＝ 5 題是哪 5 題、名字、大螢幕清單。題目資料 vs/t/4_say5.js 由 vs/_say_build.js 從「口說試用頁」的題目挑出來（同一份句子、逐字中文、錄音、圖）。
 *   分數（老師 2027-01-01 訊息 186：基礎 ✖ 2、進階 ✖ 3；說錯以後再說一次說對，加一半）：說對先得 8～10 分，沒有按提示 ✖ 3 ＝ 24～30 分（〔基礎〕✖ 2 ＝ 16～20 分）；按了提示 ＝ 8～10 分；說的不是這一句 1～4 分；10 秒沒有說 0 分；
 *   再說一次說對 ＝ ＋5 分；5 題加起來滿分 150 分（〔基礎〕100 分）（score/_say.js pts）。🔒 名字裡的〔進階〕＝ 老師看板用它分辨新、舊算法（score/_zone_say_rt.js zsRM），不可以拿掉。
 *   🔒 順序由短到長：先回答 2～3 個字 ➜ 問句 ➜ 回答整句。🔒 SLOT 的順序、每一題裡面的順序只可以接在後面（老師看板用題號查題目）。 */
const K = 'say5', NM = '🎤 四年級 期末句型 口說〔進階〕5 題', SEC = '🎤 口說（一次一個人說 5 題；基礎滿分 100 分，進階滿分 150 分）';
/* [代號, 這一題練什麼（老師看板、結束頁）, 句型, 從口說試用頁的哪一種題目來, 要不要這一題] */
const SLOT = [
  ['q1', '回答：你有養嗎？', 'Yes, I do.／No, I don’t.', 's6', () => true],
  ['q2', '問：你有養嗎？', 'Do you have a ___?', 's3', () => true],
  ['q3', '問：在哪裡？', 'Where is ___?', 's2', () => true],
  ['q4', '回答：他／她在哪裡？', 'He’s／She’s in the ___.', 's5', q => !/^I’m /.test(q.ae)],
  ['q5', '回答：你在哪裡？', 'I’m in the ___.', 's5', q => /^I’m /.test(q.ae)]
];
/* 三年級（老師 2026-12-31 訊息 177「三年級口說的 5 題，可以用這 5 種句型」）*/
const SLOT3 = [
  ['q1', '回答：是、不是', 'Yes, I am.／No, I’m not.', 's3', () => true],
  ['q2', '問：你…嗎？', 'Are you ___?', 's2', () => true],
  ['q3', '說他／她', 'He’s／She’s ___.', 's4', () => true],
  ['q4', '說我／你', 'I’m／You’re ___.', 's5', () => true],
  ['q5', '回答：不是，我…', 'No, I’m not. I’m ___.', 's6', () => true]
];
/* 這一題換的是哪一個單字：每一回合都要換單字（老師 2026-12-31 訊息 175 第 4 點：「每一回合題目的 問答句型 和 所有句型 必須更換單字」）➜ _sayvs.js s5New() 用它避開用過的 */
const WD = [/\b(tall|short|strong|thin|tired|angry|happy|sad|cat|dog|bird|fish|rabbit|turtle|bathroom|kitchen|bedroom|dining room|living room)\b/g, /\b(mom|dad|brother|sister|grandma|grandpa|he|she|you)\b/g];
const wordOf = q => { for (const re of WD) for (const x of [q.ae, q.spk.qen || '']) { const m = x.toLowerCase().match(re); if (m) return m[m.length - 1]; } throw new Error('口說 5 題：不認得這一題換的是哪一個單字：' + q.ae); };
/* 口說試用頁的題目（TOP[3]、TOP[4]）➜ 這一個主題 */
function topic(src) {
  const g = src.g === 3 ? 3 : 4, SL = g === 3 ? SLOT3 : SLOT;
  const qs = [], put = nw => SL.forEach(([f, , , from, ok], n) => { const L = src.qs.filter(q => q.f === from && (q.nw || 0) === nw && ok(q)); if (!nw && L.length < 4) throw new Error('口說 5 題：第 ' + (n + 1) + ' 題不到 4 種'); L.forEach(q => { const o = Object.assign({}, q, { i: qs.length, f, wk: wordOf(q) }); delete o.nw; qs.push(o); }); }); put(0); put(1); put(2);   /* 後來加的（nw）一律排在最後面 ➜ 以前的題號不變 */
  return { k: K, g, nm: g === 3 ? NM3 : NM, css: src.css, qs, seq: SL.map(s => s[0]), sqp: 0, ls: 0, max: 5, s5: SL.map(s => [s[1], s[2]]) };
}
/* 〔基礎〕（老師 2026-12-30 訊息 166：「[基礎]題 : 請您直接告訴學生 : 要唸什麼英文句子」）：同樣 5 種問答句、同一份題目（第幾題 i 也一樣），直接給句子，先聽 2 次再說 */
const KB = 'sayb', NMB = '🎤 四年級 期末句型 口說〔基礎〕5 題', NM3 = '🎤 三年級 期末句型 口說〔進階〕5 題', NMB3 = '🎤 三年級 期末句型 口說〔基礎〕5 題';
function basic(T) { return Object.assign({}, T, { k: KB, nm: T.g === 3 ? NMB3 : NMB, md: 'b', qs: T.qs.map(q => Object.assign({}, q, { t: '看著句子說｜' + q.ae, spk: Object.assign({}, q.spk, { md: 'b' }) })) }); }
const N = 52;   /* 一共幾種（12＋6＋5＋20＋4 ＝ 47；2027-01-01 接在後面：問在哪裡 3 題、我在客廳 1 題、問在哪裡再 1 題）；vs/_say_build.js 會核對 */
const N3 = 64;   /* 三年級：16＋8＋16＋16＋8 */
const entry = { k: K, nm: NM, sec: SEC, n: N, ls: 0, max: 5, say: 1 }, entryB = Object.assign({}, entry, { k: KB, nm: NMB }), entryB3 = Object.assign({}, entry, { k: KB, nm: NMB3, n: N3 });
module.exports = { K, NM, KB, NMB, SEC, SLOT, SLOT3, NM3, NMB3, N, N3, topic, basic, entry, entryB, entryB3 };
