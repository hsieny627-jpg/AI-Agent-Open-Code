/* g4l34/teach/_tq_data.js — 四年級 第三、四課「老師 上課 版」每 一區 最後 的〔📝 複習題 5 題〕（2026-12-03 第七十一次，照 三年級 g3l34/teach）
 * 引擎 ＝ sentences/_tq.js（認讀 20 秒、其他 15 秒、答錯 頁 逐字 中文＋整句＋唸）。
 * 🔒 題目、選項 一律 全 英文；錯 的 選項 相近 有 鑑別度；o[0] ＝ 正確 答案；認讀 題 4 個 選項 都 是 對 的 英文（會 唸）；錯 的 英文 只 寫 不 唸。
 *    只 用 這兩課 學過 的 字；人名 只 用 課本 的 Ken、Wendy（考卷 人名 不 用）。題組 代號 g4u34_分頁（老師看板「📝 複習題」）。 */
var R = '🔊 Listen 1–4. Which one says this?', H = '🔊 What do you hear?', C = 'Which one is correct?';
var TRX = { 'Where’s': '在哪裡 是', 'I’m': '我 是', 'You’re': '你 是', 'He’s': '他 是', 'She’s': '她 是', 'don’t': '沒有',
  'I’m in the bedroom.': '我 在 臥室。', 'You’re in the kitchen.': '你 在 廚房。', 'He’s in the living room.': '他 在 客廳。', 'She’s in the bathroom.': '她 在 浴室。',
  'He is in the kitchen.': '他 在 廚房。', 'She’s in the dining room.': '她 在 飯廳。', 'Where are you?': '你 在 哪裡？', 'Where’s Ken?': 'Ken 在 哪裡？',
  'Where’s your mom?': '你的 媽媽 在 哪裡？', 'I’m in the kitchen.': '我 在 廚房。', 'She’s in the bedroom.': '她 在 臥室。',
  'Do you have a dog?': '你 養 狗 嗎？', 'Yes, I do.': '是的，我 有。', 'No, I don’t.': '不，我 沒有。', 'I have a cat.': '我 養 一隻 貓。', 'I have a turtle.': '我 養 一隻 烏龜。',
  'I’m in the living room.': '我 在 客廳。', 'I have a turtle.': '我 養 一隻 烏龜。' };
module.exports = { u34: {
 '1': [
  { k: 'read', show: 'Where’s', o: ['Where’s', 'I’m', 'He’s', 'She’s'], q: R, h: 'Where is ＝ Where’s。' },
  { k: 'listen', say: 'You’re', o: ['You’re', 'I’m', 'He’s', 'She’s'], q: H, h: 'You are ＝ You’re。' },
  { k: 'trap', o: ['I’m', 'I’s', 'Im', 'I’re'], q: 'I am = ?', h: 'am 的 a 不見了 ➜ ’（I’m）。' },
  { k: 'trap', o: ['She’s', 'She’re', 'Shes', 'She’m'], q: 'She is = ?', h: 'is 的 i 不見了 ➜ ’（She’s）。' },
  { k: 'trap', o: ['don’t', 'do’nt', 'dont', 'don’'], q: 'do not = ?', h: 'not 的 o 不見了 ➜ ’（don’t）。' }
 ],
 '2b': [
  { k: 'read', show: 'I’m in the bedroom.', o: ['I’m in the bedroom.', 'I’m in the bathroom.', 'You’re in the bedroom.', 'I’m in the kitchen.'], q: R, h: 'bedroom ＝ 臥室。' },
  { k: 'listen', say: 'She’s in the bathroom.', o: ['She’s in the bathroom.', 'She’s in the bedroom.', 'He’s in the bathroom.', 'She’s in the kitchen.'], q: H, h: 'bathroom ＝ 浴室；She ＝ 她。' },
  { k: 'trap', o: ['He is in the kitchen.', 'He are in the kitchen.', 'He in the kitchen.', 'He is in kitchen.'], q: C, h: 'He 配 is；in the 都 要 有。' },
  { k: 'trap', o: ['I’m in the living room.', 'I’m in living room.', 'I in the living room.', 'i’m in the living room.'], q: C, h: 'in the 不 可以 少；I 永遠 大寫。' },
  { k: 'trap', o: ['You’re in the kitchen.', 'Your in the kitchen.', 'You in the kitchen.', 'You’re the in kitchen.'], q: C, h: 'You are ＝ You’re（不是 Your）。' }
 ],
 '2a': [
  { k: 'read', show: 'He’s in the living room.', o: ['He’s in the living room.', 'He’s in the dining room.', 'She’s in the living room.', 'He’s in the bedroom.'], q: R, h: 'living room ＝ 客廳。' },
  { k: 'listen', say: 'She’s in the dining room.', o: ['She’s in the dining room.', 'She’s in the living room.', 'He’s in the dining room.', 'She’s in the bedroom.'], q: H, h: 'dining room ＝ 飯廳。' },
  { k: 'trap', o: ['Ken is in the bedroom.', 'Ken are in the bedroom.', 'Ken in the bedroom.', 'Ken is in bedroom.'], q: C, h: 'Ken（一個 人）配 is。' },
  { k: 'trap', o: ['He’s', 'She’s', 'I’m', 'You’re'], q: 'Ken is = ___ is.  Ken = ?', h: 'Ken 是 男生 ➜ He（He is ＝ He’s）。' },
  { k: 'trap', o: ['She’s in the bathroom.', 'She in the bathroom.', 'Shes in the bathroom.', 'She’s in the bath room.'], q: C, h: 'She’s 有 ’；bathroom 是 一個 字。' }
 ],
 '3b': [
  { k: 'read', show: 'Where are you?', o: ['Where are you?', 'Where’s Ken?', 'Where’s your mom?', 'Do you have a dog?'], q: R, h: 'Where are you? ＝ 你 在 哪裡？' },
  { k: 'listen', say: 'Where’s your mom?', o: ['Where’s your mom?', 'Where’s your dad?', 'Where are you?', 'Where’s Ken?'], q: H, h: 'mom ＝ 媽媽。' },
  { k: 'trap', o: ['I’m in the kitchen.', 'You’re in the kitchen.', 'He’s in the kitchen.', 'She’s in the kitchen.'], q: 'A: Where are you?  B: ___', h: '問 you（你）➜ 答 I’m（我）。' },
  { k: 'trap', o: ['She’s in the bedroom.', 'He’s in the bedroom.', 'I’m in the bedroom.', 'You’re in the bedroom.'], q: 'A: Where’s your mom?  B: ___', h: 'mom 是 女生 ➜ She’s。' },
  { k: 'trap', o: ['Where are you?', 'Where are you.', 'Where you are?', 'Where is you?'], q: C, h: 'you 配 are；問句 最後 ?。' }
 ],
 '3a': [
  { k: 'read', show: 'Where’s Ken?', o: ['Where’s Ken?', 'Where’s your dad?', 'Where are you?', 'Where’s your mom?'], q: R, h: 'Where’s Ken? ＝ Ken 在 哪裡？' },
  { k: 'listen', say: 'He’s in the living room.', o: ['He’s in the living room.', 'She’s in the living room.', 'He’s in the dining room.', 'I’m in the living room.'], q: H, h: 'He’s ＝ 他 在；living room ＝ 客廳。' },
  { k: 'trap', o: ['He’s in the dining room.', 'She’s in the dining room.', 'I’m in the dining room.', 'You’re in the dining room.'], q: 'A: Where’s your dad?  B: ___', h: 'dad 是 男生 ➜ He’s。' },
  { k: 'trap', o: ['Where’s Wendy?', 'Where are Wendy?', 'Where Wendy?', 'Wendy where?'], q: C, h: '一個 人 ➜ Where’s（Where is）。' },
  { k: 'trap', o: ['Where are you?', 'Where’s Ken?', 'Where’s your mom?', 'Where’s your dad?'], q: 'A: ___  B: I’m in the bathroom.', h: '回答 I’m（我）➜ 問 的 是 you（你）。' }
 ],
 '4b': [
  { k: 'read', show: 'Do you have a dog?', o: ['Do you have a dog?', 'Do you have a cat?', 'Do you have a bird?', 'Do you have a fish?'], q: R, h: 'dog ＝ 狗。' },
  { k: 'listen', say: 'I have a turtle.', o: ['I have a turtle.', 'I have a rabbit.', 'I have a cat.', 'I have a bird.'], q: H, h: 'turtle ＝ 烏龜。' },
  { k: 'trap', o: ['Yes, I do.', 'Yes, I am.', 'Yes, I have.', 'Yes, I don’t.'], q: 'A: Do you have a cat?  B: ___', h: 'Do 問 ➜ do 答：Yes, I do.' },
  { k: 'trap', o: ['No, I don’t.', 'No, I do.', 'No, I am not.', 'No, I not.'], q: 'A: Do you have a bird?  B: ___', h: 'No ➜ I don’t（do not）。' },
  { k: 'trap', o: ['I have a cat.', 'I have cat.', 'I has a cat.', 'I am a cat.'], q: C, h: 'I have a ___.：a 不 可以 少。' }
 ],
 '4a': [
  { k: 'read', show: 'No, I don’t.', o: ['No, I don’t.', 'Yes, I do.', 'I have a cat.', 'I have a turtle.'], q: R, h: 'No, I don’t. ＝ 不，我 沒有。' },
  { k: 'listen', say: 'Yes, I do.', o: ['Yes, I do.', 'No, I don’t.', 'I have a cat.', 'Do you have a dog?'], q: H, h: 'Yes, I do. ＝ 是的，我 有。' },
  { k: 'trap', o: ['Do you have a rabbit?', 'Are you have a rabbit?', 'You have a rabbit?', 'Do you has a rabbit?'], q: C, h: '問「你 養 … 嗎？」➜ Do 放 最 前面。' },
  { k: 'trap', o: ['No, I don’t. I have a turtle.', 'No, I don’t. I have turtle.', 'No, I do. I have a turtle.', 'No, I don’t. I am a turtle.'], q: C, h: 'No, I don’t. 再 說 I have a ___.' },
  { k: 'trap', o: ['Do you have a dog?', 'Where are you?', 'Where’s your mom?', 'Where’s Ken?'], q: 'A: ___  B: Yes, I do.', h: 'Yes, I do. ➜ 問 的 是 Do you have …?' }
 ],
 '5': [
  { k: 'read', show: 'I have a turtle.', o: ['I have a turtle.', 'I have a rabbit.', 'I have a bird.', 'I have a fish.'], q: R, h: 'turtle ＝ 烏龜。' },
  { k: 'listen', say: 'He is in the kitchen.', o: ['He is in the kitchen.', 'She is in the kitchen.', 'He is in the bedroom.', 'He’s in the bathroom.'], q: H, h: 'He ＝ 他；kitchen ＝ 廚房。' },
  { k: 'trap', o: ['He is in the kitchen.', 'He are in the kitchen.', 'He am in the kitchen.', 'He’re in the kitchen.'], q: C, h: 'He 配 is。' },
  { k: 'trap', o: ['Yes, I do.', 'Yes, I am.', 'Yes, I have.', 'Yes, do I.'], q: 'A: Do you have a fish?  B: ___', h: 'Do 問 ➜ do 答。' },
  { k: 'trap', o: ['No, I don’t. I have a cat.', 'No, I don’t. I have cat.', 'No, I don’t. I has a cat.', 'No, I not. I have a cat.'], q: C, h: 'I have a ___.：a 不 可以 少。' }
 ]
} };
/* 2026-12-07 第七十七次 老師 甲：「小心 陷阱」分頁 刪除 ➜ 它 的 5 題 搬 到 前 一個 分頁（第四課 進階）最後面 ＝ 那 一組 10 題 */
(function (U) { U['4a'] = U['4a'].concat(U['5']); delete U['5']; })(module.exports.u34);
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
