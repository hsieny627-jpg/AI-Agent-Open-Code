/* g3l34/teach/_tq_data.js — 三年級 第三、四課「老師 上課 版」每 一區 最後 的〔📝 複習題 5 題〕（2026-12-03 第七十次 試用 2：老師「要」）
 * 引擎 ＝ sentences/_tq.js（跟 G3 Unit 1 一樣：認讀 20 秒、其他 15 秒、答錯 頁 逐字 中文＋整句＋唸）。
 * 🔒 題目、選項 一律 全 英文（g3mid 🔒 1）；錯 的 選項 相近 有 鑑別度（🔒 3）；o[0] ＝ 正確 答案；認讀 題 的 4 個 選項 都 是 對 的 英文（會 唸）；
 *    錯 的 英文 只 寫 不 唸。只 用 這兩課 學過 的 字。題組 代號 g3u34_分頁（老師看板「📝 複習題」）。 */
var R = '🔊 Listen 1–4. Which one says this?', H = '🔊 What do you hear?', C = 'Which one is correct?';
/* 答錯 頁 的 整句 中文（詞 和 詞 空 一格；照 這一頁 字卡 的 說法）*/
var TRX = { 'I am': '我 是', 'she is': '她 是', 'You are': '你 是', 'It is': '它 是', 'They are': '他們 是',
  'I’m short.': '我 很 矮。', 'He’s strong.': '他 很 強壯。', 'You’re tall.': '你 很 高。', 'She’s thin.': '她 很 瘦。', 'He is tall.': '他 很 高。',
  'Are you tired?': '你 很 疲累 嗎？', 'Yes, I am.': '是的，我 是。', 'No, I’m not.': '不，我 不是。', 'Are you angry?': '你 在 生氣 嗎？',
  'Are you sad?': '你 很 難過 嗎？', 'I’m tired.': '我 很 疲累。', 'How are you?': '你 好 嗎？', 'I’m fine.': '我 很 好。',
  'Good job.': '做 得 好。', 'Try again.': '再 試 一次。', 'I’m sad.': '我 很 難過。' };
module.exports = { u34: {
 '1': [
  { k: 'read', show: 'she', o: ['she', 'he', 'I', 'you'], q: R, h: 'she ＝ 她（女生）。' },
  { k: 'listen', say: 'he', o: ['he', 'she', 'we', 'it'], q: H, h: 'he ＝ 他（男生）。' },
  { k: 'trap', o: ['she', 'he', 'it', 'they'], q: '👧 = ?', h: '女生 ＝ she。' },
  { k: 'trap', o: ['we', 'they', 'you', 'I'], q: '🙋 + 👦 = ?', h: '我＋他 ＝ 我們 ＝ we。' },
  { k: 'trap', o: ['it', 'he', 'she', 'I'], q: '🐶 = ?', h: '動物、東西 ＝ it。' }
 ],
 '2': [
  { k: 'read', show: 'I am', o: ['I am', 'you are', 'he is', 'she is'], q: R, h: 'I 配 am。' },
  { k: 'listen', say: 'she is', o: ['she is', 'she are', 'he is', 'she am'], q: H, h: 'she 配 is。' },
  { k: 'trap', o: ['You are', 'You is', 'You am', 'Your are'], q: C, h: 'you 配 are。' },
  { k: 'trap', o: ['It is', 'It are', 'It am', 'It be'], q: C, h: 'it 配 is。' },
  { k: 'trap', o: ['They are', 'They is', 'They am', 'Their are'], q: C, h: 'they 配 are。' }
 ],
 '3': [
  { k: 'read', show: 'I’m', o: ['I’m', 'You’re', 'He’s', 'She’s'], q: R, h: 'I am ＝ I’m。' },
  { k: 'listen', say: 'He’s', o: ['He’s', 'She’s', 'I’m', 'It’s'], q: H, h: 'He is ＝ He’s。' },
  { k: 'trap', o: ['I’m', 'I’s', 'Im', 'I’re'], q: 'I am = ?', h: 'am 的 a 不見了 ➜ ’（I’m）。' },
  { k: 'trap', o: ['She’s', 'Shes', 'She’m', 'She’re'], q: 'She is = ?', h: 'is 的 i 不見了 ➜ ’（She’s）。' },
  { k: 'trap', o: ['They are', 'They is', 'They am', 'Their'], q: 'They’re = ?', h: 'They’re ＝ They are。' }
 ],
 '4b': [
  { k: 'read', show: 'I’m short.', o: ['I’m short.', 'I’m tall.', 'He’s short.', 'She’s thin.'], q: R, h: 'short ＝ 矮的。' },
  { k: 'listen', say: 'He’s strong.', o: ['He’s strong.', 'She’s strong.', 'He’s short.', 'He’s thin.'], q: H, h: 'strong ＝ 強壯的。' },
  { k: 'trap', o: ['You’re tall.', 'Your tall.', 'You tall.', 'You’s tall.'], q: C, h: 'You are ＝ You’re（不是 Your）。' },
  { k: 'trap', o: ['She’s thin.', 'She thin.', 'She’m thin.', 'Her thin.'], q: C, h: 'She is ＝ She’s。' },
  { k: 'trap', o: ['He is tall.', 'He are tall.', 'He am tall.', 'His tall.'], q: 'Ken is tall. = ?', h: 'Ken（男生）＝ He；He is tall.' }
 ],
 '4a': [
  { k: 'read', show: 'She’s thin.', o: ['She’s thin.', 'She’s tall.', 'He’s thin.', 'I’m thin.'], q: R, h: 'thin ＝ 瘦的。' },
  { k: 'listen', say: 'You’re tall.', o: ['You’re tall.', 'You’re short.', 'I’m tall.', 'He’s tall.'], q: H, h: 'tall ＝ 高的。' },
  { k: 'trap', o: ['I’m short.', 'I short.', 'I’s short.', 'Im short.'], q: 'I am short. = ?', h: 'I am ＝ I’m。' },
  { k: 'trap', o: ['She’s thin.', 'He’s thin.', 'She’re thin.', 'Shes thin.'], q: 'Emma is thin. = ?', h: 'Emma（女生）＝ She；She is ＝ She’s。' },
  { k: 'trap', o: ['He’s strong.', 'His strong.', 'He strong.', 'He’re strong.'], q: C, h: 'He is ＝ He’s（不是 His）。' }
 ],
 '5b': [
  { k: 'read', show: 'Are you tired?', o: ['Are you tired?', 'Are you sad?', 'Are you happy?', 'Are you angry?'], q: R, h: 'tired ＝ 疲累的。' },
  { k: 'listen', say: 'Are you happy?', o: ['Yes, I am.', 'Yes, you are.', 'Yes, I’m.', 'Yes, I do.'], q: '🔊 Which answer is right?', h: '問 you ➜ 答 I；Yes, I am.（不 縮寫）。' },
  { k: 'trap', o: ['No, I’m not.', 'No, I not.', 'No, I’m no.', 'No, you’re not.'], q: 'Are you sad? ➜ 🙅', h: 'not ＝ 不：No, I’m not.' },
  { k: 'trap', o: ['Are you tired?', 'You are tired?', 'Are you tired.', 'You tired?'], q: C, h: '問句：Are 在 最 前面、最後 ?。' },
  { k: 'trap', o: ['angry', 'happy', 'tired', 'sad'], q: '😠 = ?', h: 'angry ＝ 生氣的。' }
 ],
 '5a': [
  { k: 'read', show: 'No, I’m not.', o: ['No, I’m not.', 'Yes, I am.', 'I’m sad.', 'I’m happy.'], q: R, h: 'No, I’m not. ＝ 不，我 不是。' },
  { k: 'listen', say: 'Are you angry?', o: ['Are you angry?', 'Are you happy?', 'Are you tired?', 'You are angry.'], q: H, h: 'angry ＝ 生氣的；問句 Are 在 前面。' },
  { k: 'trap', o: ['Yes, I am.', 'Yes, I’m.', 'Yes, you are.', 'Yes, I is.'], q: 'Are you happy? ➜ 🙆', h: 'Yes 的 回答 最後 不 縮寫：Yes, I am.' },
  { k: 'trap', o: ['Are you sad?', 'You are sad?', 'Are sad you?', 'Is you sad?'], q: C, h: 'are 跳到 最 前面：Are you sad?' },
  { k: 'trap', o: ['I’m tired.', 'I tired.', 'I’m not tired.', 'I’m happy.'], q: 'Are you angry? No, I’m not. I’m … 😴', h: '😴 ＝ tired（疲累的）。' }
 ],
 '6': [
  { k: 'read', show: 'How are you?', o: ['How are you?', 'Are you OK?', 'Good job.', 'Try again.'], q: R, h: 'How are you? ＝ 你 好 嗎？' },
  { k: 'listen', say: 'How are you?', o: ['I’m fine.', 'I’m Ken.', 'I’m ten.', 'Good job.'], q: '🔊 Which answer is right?', h: 'How are you? ➜ I’m fine.（我 很 好）' },
  { k: 'trap', o: ['Good job.', 'Try again.', 'I’m fine.', 'How are you?'], q: '👩‍🏫 ➜ 💯 🎉', h: '做 得 好 ＝ Good job.' },
  { k: 'trap', o: ['Try again.', 'Good job.', 'I’m OK.', 'Are you OK?'], q: '👩‍🏫 ➜ ❌ 💪', h: '再 試 一次 ＝ Try again.' },
  { k: 'trap', o: ['How are you?', 'How you are?', 'How are you.', 'How is you?'], q: C, h: '問 你 好 嗎：How are you?' }
 ],
 '7': [
  { k: 'read', show: 'Yes, I am.', o: ['Yes, I am.', 'No, I’m not.', 'I’m sad.', 'Are you tired?'], q: R, h: 'Yes, I am. 最後 不 縮寫。' },
  { k: 'trap', o: ['Yes, I am.', 'Yes, I’m.', 'Yes, I.', 'Yes, am I.'], q: C, h: '回答 Yes 的 最後 不 可以 縮寫。' },
  { k: 'trap', o: ['Are you tired?', 'You are tired?', 'Are you tired.', 'Are tired you?'], q: C, h: '問句：Are 在 最 前面、最後 ?。' },
  { k: 'trap', o: ['I’m short.', 'I short.', 'i’m short.', 'Im short.'], q: C, h: '不 可以 少 ’m；I 永遠 大寫。' },
  { k: 'trap', o: ['I’m sad.', 'i’m sad.', 'I sad.', 'I’m sad'], q: C, h: 'I 永遠 大寫、最後 有 句點。' }
 ]
} };
/* 2026-12-07 第七十七次 老師 甲：「小心 陷阱」分頁 刪除 ➜ 它 的 5 題 搬 到 前 一個 分頁（Daily Talk）最後面 ＝ 那 一組 10 題（題號 接 在 後面）*/
(function (U) { U['6'] = U['6'].concat(U['7']); delete U['7']; })(module.exports.u34);
/* 2026-12-24 第一百四十八次 老師 第 12 點：🎄 聖誕節 分頁 的 5 題（內容 在 _xm148.js）*/
module.exports.u34['7'] = require('./_xm148.js').TQ; Object.assign(TRX, require('./_xm148.js').TRX);
/* TRX 不 列 在 題組 裡（引擎、老師看板 只 讀 u34）*/
/* 2026-12-07 第七十七次 老師（第七十五次 第 14 題 選 甲）：題目 全 英文 學生 看不懂 ➜ 題目 英文 下面 小字 中文（qz）。
 * 只 翻 題目 的「指令」，不 翻 要 考 的 東西（例「😠 = ?」只 寫「哪 一個 意思 一樣？」，不 寫「生氣」＝ 不 洩 答案）；選項 不 給 中文。*/
(function (U) { var ZQ = { '🔊 Listen 1–4. Which one says this?': '聽 1～4：哪 一個 號碼 唸 的 是 這 一句？', '🔊 What do you hear?': '你 聽到 什麼？', 'Which one is correct?': '哪 一句 是 對 的？',
  '🔊 Which answer is right?': '哪 一個 回答 是 對 的？', '👩‍🏫 ➜ 💯 🎉': '老師 會 說 什麼？', '👩‍🏫 ➜ ❌ 💪': '老師 會 說 什麼？',
  'Are you sad? ➜ 🙅': '你 很 難過 嗎？ ➜ 🙅 要 怎麼 回答？', 'Are you happy? ➜ 🙆': '你 很 快樂 嗎？ ➜ 🙆 要 怎麼 回答？', 'Are you angry? No, I’m not. I’m … 😴': '你 在 生氣 嗎？ 不 是。我 …（😴）',
  'Ken is = ___ is.  Ken = ?': 'Ken 可以 換成 哪 一個 字？', 'A: Where are you?  B: ___': 'A：你 在 哪裡？　B：___', 'A: Where’s your mom?  B: ___': 'A：你的 媽媽 在 哪裡？　B：___',
  'A: Where’s your dad?  B: ___': 'A：你的 爸爸 在 哪裡？　B：___', 'A: ___  B: I’m in the bathroom.': 'A：___　B：我 在 浴室。', 'A: Do you have a cat?  B: ___': 'A：你 有 養 貓 嗎？　B：___',
  'A: Do you have a bird?  B: ___': 'A：你 有 養 鳥 嗎？　B：___', 'A: ___  B: Yes, I do.': 'A：___　B：是的，我 有。', 'A: Do you have a fish?  B: ___': 'A：你 有 養 魚 嗎？　B：___' };
  Object.keys(U).forEach(function (k) { U[k].forEach(function (q) { if (q.qz) return; q.qz = ZQ[q.q] || (/ = \?$/.test(q.q) ? '哪 一個 意思 一樣？' : ''); if (!q.qz) throw new Error('題目 沒有 小字 中文：' + q.q); }); }); })(module.exports.u34);
Object.defineProperty(module.exports, 'TRX', { value: TRX, enumerable: false });
