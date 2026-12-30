/* vs/_say5.js — 🎤 四年級 期末句型 口說 5 題（老師 2026-12-30 訊息 162：「請優先將 [四年級期末句型的口說題目] 單獨 列出 5 題, 以[問 答句型] 為主，一題佔總分 20%，當作獨立的[學習主題]」；
 *   訊息 165：「[口說]不需提示就答對 : 一題分數 × 2。」）
 *   這一個檔 ＝ 5 題是哪 5 題、名字、大螢幕清單。題目資料 vs/t/4_say5.js 由 vs/_say_build.js 從「口說試用頁」的題目挑出來（同一份句子、逐字中文、錄音、圖）。
 *   分數：說對先得 8～10 分，沒有按提示 ✖ 2 ＝ 16～20 分；按了提示 ＝ 8～10 分；說的不是這一句 1～4 分；10 秒沒有說 0 分；5 題加起來滿分 100 分（score/_say.js pts）。
 *   🔒 順序由短到長：先回答 2～3 個字 ➜ 問句 ➜ 回答整句。🔒 SLOT 的順序、每一題裡面的順序只可以接在後面（老師看板用題號查題目）。 */
const K = 'say5', NM = '🎤 四年級 期末句型 口說 5 題', SEC = '🎤 口說（一次一個人說；一題 20 分，5 題 100 分）';
/* [代號, 這一題練什麼（老師看板、結束頁）, 句型, 從口說試用頁的哪一種題目來, 要不要這一題] */
const SLOT = [
  ['q1', '回答：你有養嗎？', 'Yes, I do.／No, I don’t.', 's6', () => true],
  ['q2', '問：你有養嗎？', 'Do you have a ___?', 's3', () => true],
  ['q3', '問：在哪裡？', 'Where is ___?', 's2', () => true],
  ['q4', '回答：他／她在哪裡？', 'He’s／She’s in the ___.', 's5', q => !/^I’m /.test(q.ae)],
  ['q5', '回答：你在哪裡？', 'I’m in the ___.', 's5', q => /^I’m /.test(q.ae)]
];
/* 口說試用頁四年級的題目（TOP[4]）➜ 這一個主題 */
function topic(src) {
  const qs = []; SLOT.forEach(([f, , , from, ok], n) => { const L = src.qs.filter(q => q.f === from && ok(q)); if (L.length < 4) throw new Error('口說 5 題：第 ' + (n + 1) + ' 題不到 4 種'); L.forEach(q => qs.push(Object.assign({}, q, { i: qs.length, f }))); });
  return { k: K, g: 4, nm: NM, css: src.css, qs, seq: SLOT.map(s => s[0]), sqp: 0, ls: 0, max: 5, s5: SLOT.map(s => [s[1], s[2]]) };
}
/* 〔基礎〕（老師 2026-12-30 訊息 166：「[基礎]題 : 請您直接告訴學生 : 要唸什麼英文句子」）：同樣 5 種問答句、同一份題目（第幾題 i 也一樣），直接給句子，先聽 2 次再說 */
const KB = 'sayb', NMB = '🎤 四年級 期末句型 口說〔基礎〕5 題';
function basic(T) { return Object.assign({}, T, { k: KB, nm: NMB, md: 'b', qs: T.qs.map(q => Object.assign({}, q, { t: '看著句子說｜' + q.ae, spk: Object.assign({}, q.spk, { md: 'b' }) })) }); }
const N = 47;   /* 一共幾種（12＋6＋5＋20＋4；I’m in the … 有一間沒有錄音）；vs/_say_build.js 會核對 */
const entry = { k: K, nm: NM, sec: SEC, n: N, ls: 0, max: 5, say: 1 }, entryB = Object.assign({}, entry, { k: KB, nm: NMB });
module.exports = { K, NM, KB, NMB, SEC, SLOT, N, topic, basic, entry, entryB };
