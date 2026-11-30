/* g4l3/_data.js — 2026-11-30 第六十六次 第 12 點：四年級 第三課 Where are you? 秒懂 動畫＋25 題 闖關（預覽：老師 說「同意」才 給 學生）
 * 依據（老師 給 的）：課本 截圖（Topic 2 My Home Lesson 3 Words＋Sentences＋Story Time）、Blooket CSV 兩份（Q1-10 句子 ➜ 中文；Q11-20 中文 ➜ 英文、對話 接話）、
 *   「G4 L3 句3」Word 檔（中文 ➜ 正確 英文：問號、bath room、i'm、少 in／the、He are、Hes、Where am you…；Where／Who／What 的 意思；縮寫 等式）
 * 中文 照 老師 的 逐字 說法：Where ＝ 在哪裡、are／is／’m ＝ 是、in ＝ 在、the ＝ 這間、廚房（裡）。整句 中文 另外 給 自然 的 說法。 */
const ROOMS = { bathroom: ['浴室', '🛁', ['bath', '洗澡'], ['room', '房間']], bedroom: ['臥室', '🛏️', ['bed', '床'], ['room', '房間']], kitchen: ['廚房', '🍳'],
  'dining room': ['飯廳', '🍽️', ['dining', '用餐'], ['room', '房間']], 'living room': ['客廳', '🛋️', ['living', '生活'], ['room', '房間']] };
const RK = Object.keys(ROOMS);
/* 人：[英文, 中文, 他／她／我／你, 圖] */
const P = { I: ['I', '我', 'I', '🙋'], you: ['you', '你', 'you', '👉'],
  Ken: ['Ken', 'Ken', 'he', '👦'], Wendy: ['Wendy', 'Wendy', 'she', '👧'],
  'my dad': ['my dad', '我的 爸爸', 'he', '👨'], 'my mom': ['my mom', '我的 媽媽', 'she', '👩'], 'my brother': ['my brother', '我的 哥哥', 'he', '👦'], 'my sister': ['my sister', '我的 妹妹', 'she', '👧'],
  'my grandpa': ['my grandpa', '我的 爺爺', 'he', '👴'], 'my grandma': ['my grandma', '我的 奶奶', 'she', '👵'],
  'your dad': ['your dad', '你的 爸爸', 'he', '👨'], 'your mom': ['your mom', '你的 媽媽', 'she', '👩'], 'your brother': ['your brother', '你的 哥哥', 'he', '👦'], 'your sister': ['your sister', '你的 妹妹', 'she', '👧'],
  'your grandpa': ['your grandpa', '你的 爺爺', 'he', '👴'], 'your grandma': ['your grandma', '你的 奶奶', 'she', '👵'] };
/* 逐字 中文 */
const GL = { where: '在哪裡', "where's": '在哪裡 是', are: '是', is: '是', am: '是', "'m": '是', "'re": '是', "'s": '是', in: '在', the: '這間', i: '我', you: '你', he: '他', she: '她',
  my: '我的', your: '你的', dad: '爸爸', mom: '媽媽', brother: '哥哥', sister: '妹妹', grandpa: '爺爺', grandma: '奶奶', ken: 'Ken', wendy: 'Wendy',
  bathroom: '浴室', bedroom: '臥室', kitchen: '廚房', 'dining room': '飯廳', 'living room': '客廳', who: '誰', what: '什麼', how: '怎麼樣', now: '現在', his: '他的' };
const CAP = s => s.charAt(0).toUpperCase() + s.slice(1);
const BE = { I: ["I'm", 'I am', '我 是'], you: ["You're", 'You are', '你 是'], he: ["He's", 'He is', '他 是'], she: ["She's", 'She is', '她 是'] };
/* 答句：I'm in the kitchen. */
const ans = (who, room, full) => (full ? BE[who][1] : BE[who][0]) + ' in the ' + room + '.';
const ansZ = (who, room) => ({ I: '我', you: '你', he: '他', she: '她' }[who]) + ' 是 在 這間 ' + ROOMS[room][0] + '（裡）。';
const ansN = (who, room) => ({ I: '我', you: '你', he: '他', she: '她' }[who]) + ' 在 ' + ROOMS[room][0] + '。';
/* 問句 */
const ask = p => p === 'you' ? 'Where are you?' : "Where's " + p + '?';
const askZ = p => p === 'you' ? '你 是 在哪裡？' : P[p][1] + ' 是 在哪裡？';
const askN = p => p === 'you' ? '你 在 哪裡？' : P[p][1] + ' 在 哪裡？';
const answerWho = p => p === 'you' ? 'I' : P[p][2];   /* 被 問 你 ➜ 我 回答 I'm；問 Ken ➜ He's */
module.exports = { ROOMS, RK, P, GL, CAP, BE, ans, ansZ, ansN, ask, askZ, askN, answerWho };
