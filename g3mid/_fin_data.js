/* g3mid/_fin_data.js — 🏁 三年級 期末 25 題 闖關 的 題庫（2026-11-26 第六十五次；計畫 g3mid/2026-11-26_第六十五次_期末25題闖關_計畫.md）
 *
 * 範圍：Topic 2 We Can Help（L3 strong thin short tall he she、L4 tired angry happy sad yes no not、Daily Talk、Story Time）、
 *       Christmas（Christmas tree、stocking、gift、Santa Claus、Merry Christmas.、I’m hungry.、Let’s make a Christmas tree.）、
 *       Phonics Fun 3、4（N～Z：nose ox pig queen rabbit six ten up vest window fox yo-yo zebra）；約 20% 複習 第 1、2 課（名字、幾歲）。
 * 🔒 嚴禁 洩題：考卷 的 題目、選項 一題 都 不 一樣（考卷 的 字 可以 用，句子、問法、選項 都 換）；考卷 的 人名 不 用（BAN，build 檢查）；
 *    比對 腳本 放 在 對話 暫存區（考卷 內容 不 進 這個 公開 的 資料夾）。
 * 🔒 題目、選項 全 英文（g3mid/CLAUDE.md 🔒 1）；錯 的 選項 跟 答案 只 差 一點（🔒 3）。
 * 每一題 o[0] ＝ 正解（畫面 上 會 洗牌）；sim 1 ＝ 🔁 類似（考 的 重點 跟 考卷 某一題 一樣，但 句子、問法、選項 都 不一樣）、0 ＝ 🆕 全新。 */
const ART = require('./_fin_art.js');
const BOYS = ['Kevin', 'Andy', 'Ricky', 'Victor'], GIRLS = ['Nancy', 'Gina', 'Judy', 'Rosa'];
/* 考卷（111～114 學年 三年級 期末、期中）和 課本 的 人名：不可以 用 */
const BAN = /\b(Mike|Emma|Wendy|Alan|Ken|Ann|Bob|Owen|Cindy|Roy|Sam|Lily|Harry)\b/;

/* ── 字：中文、圖 ── */
const W = {
  nose: ['鼻子', '👃'], ox: ['公牛', '🐂'], pig: ['豬', '🐷'], queen: ['女王', '👸'], rabbit: ['兔子', '🐰'], six: ['六', '6️⃣'], ten: ['十', '🔟'], up: ['向上', '⬆️'],
  vest: ['背心', '🦺'], window: ['窗戶', '🪟'], fox: ['狐狸', '🦊'], 'yo-yo': ['溜溜球', '🪀'], zebra: ['斑馬', '🦓'], nine: ['九', '9️⃣'], seven: ['七', '7️⃣'],
  tall: ['高的'], short: ['矮的'], strong: ['強壯的'], thin: ['瘦的'], tired: ['疲累的'], angry: ['生氣的'], happy: ['快樂的'], sad: ['難過的'],
  yes: ['是的', '✅'], no: ['不', '❌'], not: ['不', '🚫'], he: ['他', '👦'], she: ['她', '👧'],
  /* 第六十六次：聽力 題 換 字（跟 考卷 第一個 字母 一樣、字 不一樣）*/ van: ['廂型車', '🚐'], robot: ['機器人', '🤖'], rocket: ['火箭', '🚀'], zero: ['零', '0️⃣'], zoo: ['動物園', '🦒'], panda: ['熊貓', '🐼'], pizza: ['披薩', '🍕'], pen: ['筆', '🖊️'], bed: ['床', '🛏️'], boy: ['男孩', '👦'],
  yak: ['犛牛', '🐃'], yarn: ['毛線', '🧶'], web: ['蜘蛛網', '🕸️'], wolf: ['狼', '🐺'], quiz: ['小考', '📝'], quack: ['呱呱叫', '🦆'], uncle: ['叔叔', '👨'], under: ['在…下面', '⬇️'], nut: ['堅果', '🥜'], net: ['網子', '🥅'], dog: ['狗', '🐶'], fan: ['扇子', '🪭'], gift: ['禮物', '🎁'], stocking: ['長襪', '🧦'], 'Christmas tree': ['耶誕樹', '🎄'], 'Santa Claus': ['耶誕老人', '🎅']
};
ART.ADJ.forEach(a => { W[a][1] = ART.ICON[a]; });
const PHM = {}; Object.keys(W).forEach(k => { PHM[k] = [k, W[k][0], W[k][1]]; });
const KEYS = Object.keys(W);   /* 期末 的 圖（挖礦 的 錯 圖 只 從 這裡 挑）*/

/* ── 逐字 中文（答錯頁：每 一個 英文 字 正下方）── */
const GL = { he: '他', she: '她', tall: '高的', short: '矮的', strong: '強壯的', thin: '瘦的', tired: '疲累的', angry: '生氣的', happy: '快樂的', sad: '難過的',
  yes: '是的', no: '不', not: '不', me: '我', try: '試', again: '再一次', this: '這個', fine: '很好', ok: '還好', "don't": '不要', merry: '快樂的',
  christmas: '耶誕節', santa: '耶誕', claus: '老人', wow: '哇', hungry: '餓的', "let's": '讓我們', make: '做', a: '一個', tree: '樹', dad: '爸爸', cat: '貓',
  gift: '禮物', stocking: '長襪', look: '看', job: '工作', good: '好的', can: '可以', help: '幫忙', find: '找到', "can't": '不能', we: '我們', wish: '祝福',
  and: '和', oh: '噢', van: '廂型車', robot: '機器人', rocket: '火箭', zero: '零', zoo: '動物園', panda: '熊貓', pizza: '披薩', pen: '筆', bed: '床', boy: '男孩', yak: '犛牛', yarn: '毛線', web: '蜘蛛網', wolf: '狼', quiz: '小考', quack: '呱呱叫', uncle: '叔叔', under: '在…下面', nut: '堅果', net: '網子', fan: '扇子', fox: '狐狸', nine: '九', seven: '七', eight: '八', two: '二', six: '六', ten: '十', name: '名字', my: '我的', thank: '謝謝', how: '怎麼樣', old: '老的' };

/* ════ 🔓 句子 解碼（u 3 ＝ Lesson 3、u 4 ＝ Lesson 4＋耶誕；ul ＝ 畫面 上 的 標籤）════
   t ＝ 「英文|中文」用 空白 分開（英文 裡 的 _ ＝ 空白，例 Santa_Claus.）；x ＝ 多 的 2 個 錯 方塊（跟 答案 只 差 一點）；z ＝ 整句 中文（詞 和 詞 空 一格）*/
const tk = s => s.split(' ').map(p => { const [e, z] = p.split('|'); return [e.replace(/_/g, ' ').replace(/'/g, '’'), z]; });
const X = 'Christmas';
const DC = [
  [3, '', "I'm tall.", 'I|我 ’m|是 tall.|高的', ['矮的', '你'], '我 很 高。'],
  [3, '', "You're short.", 'You|你 ’re|是 short.|矮的', null, '你 很 矮。'],
  [3, '', "He's strong.", 'He|他 ’s|是 strong.|強壯的', ['她', '瘦的'], '他 很 強壯。'],
  [3, '', "She's thin.", 'She|她 ’s|是 thin.|瘦的', null, '她 很 瘦。'],
  [3, '', 'Kevin is tall.', 'Kevin|Kevin is|是 tall.|高的', ['矮的', '不'], 'Kevin 很 高。'],
  [3, '', "She's short and thin.", 'She|她 ’s|是 short|矮的 and|和 thin.|瘦的', null, '她 矮矮 瘦瘦 的。'],
  [3, '', 'Can you help me?', 'Can|能 you|你 help|幫 me?|我', ['不能', '他'], '你 能 幫 我 嗎？'],
  [3, '', 'I can help you.', 'I|我 can|可以 help|幫 you.|你', null, '我 可以 幫 你。'],
  [3, '', "Look! I'm strong.", 'Look!|看 I|我 ’m|是 strong.|強壯的', ['瘦的', '你'], '看！我 很 強壯。'],
  [3, '', "I'm not tall.", 'I|我 ’m|是 not|不 tall.|高的', null, '我 不 高。'],
  [3, '', "I'm Andy. I'm tall.", 'I|我 ’m|是 Andy.|Andy I|我 ’m|是 tall.|高的', ['矮的', '你'], '我 是 Andy。我 很 高。'],
  [3, '', "Gina is nine. She's strong.", 'Gina|Gina is|是 nine.|九 She|她 ’s|是 strong.|強壯的', null, 'Gina 九 歲。她 很 強壯。'],
  [4, '', 'Are you tired?', 'Are|是 you|你 tired?|疲累的', ['生氣的', '我'], '你 很 疲累 嗎？'],
  [4, '', 'Yes, I am.', 'Yes,|是的 I|我 am.|是', null, '是的，我 是。'],
  [4, '', "No, I'm not. I'm happy.", 'No,|不 I|我 ’m|是 not.|不 I|我 ’m|是 happy.|快樂的', ['難過的', '是的'], '不，我 不是。我 很 快樂。'],
  [4, '', 'Are you happy, Judy?', 'Are|是 you|你 happy,|快樂的 Judy?|Judy', null, '你 快樂 嗎，Judy？'],
  [4, '', "How are you? I'm fine.", 'How|怎麼樣 are|是 you?|你 I|我 ’m|是 fine.|很好', ['幾歲', '你的'], '你 好 嗎？我 很 好。'],
  [4, '', "I'm OK.", 'I|我 ’m|是 OK.|還好', null, '我 還 好。'],
  [4, '', "Don't be sad.", 'Don’t_be|別 sad.|難過的', ['快樂的', '要'], '別 難過。'],
  [4, '', 'Try again.', 'Try|試 again.|再一次', null, '再 試 一次。'],
  [4, '', 'Are you angry, Ricky?', 'Are|是 you|你 angry,|生氣的 Ricky?|Ricky', ['快樂的', '他'], '你 在 生氣 嗎，Ricky？'],
  [4, '', 'Try this.', 'Try|試 this.|這個', null, '試試 看 這個。'],
  [4, X, 'Merry Christmas.', 'Merry|快樂的 Christmas.|耶誕節', ['耶誕樹', '難過的'], '耶誕 快樂。'],
  [4, X, "I'm Santa Claus.", 'I|我 ’m|是 Santa_Claus.|耶誕老人', null, '我 是 耶誕 老人。'],
  [4, X, "Wow! I'm hungry.", 'Wow!|哇 I|我 ’m|是 hungry.|餓的', ['疲累的', '你'], '哇！我 肚子 好 餓。'],
  [4, X, "Let's make a Christmas tree.", 'Let’s|讓我們 make|做 a|一棵 Christmas_tree.|耶誕樹', null, '我們 來 做 一棵 耶誕樹 吧。'],
  [4, X, 'We wish you a merry Christmas.', 'We|我們 wish|祝福 you|你 a|一個 merry|快樂的 Christmas.|耶誕節', ['耶誕樹', '我'], '我們 祝福 你 耶誕 快樂。'],
  /* 第六十六次（老師 4-(2)）：跟 考卷 一模一樣 的 句子 退休（off），換 成 只 改 一個 地方 的 句子 */
  [4, X, "Let's make a gift.", 'Let’s|讓我們 make|做 a|一個 gift.|禮物', ['耶誕樹', '長襪'], '我們 來 做 一個 禮物 吧。'],
  [4, '', "How are you? I'm OK.", 'How|怎麼樣 are|是 you?|你 I|我 ’m|是 OK.|還好', ['幾歲', '很好'], '你 好 嗎？我 還 好。'],
  [4, '', 'Try again, Gina.', 'Try|試 again,|再一次 Gina.|Gina', ['這個', '我'], '再 試 一次，Gina。'],
  [4, '', "Yes, I am. I'm tired.", 'Yes,|是的 I|我 am.|是 I|我 ’m|是 tired.|疲累的', ['生氣的', '不'], '是的，我 是。我 很 疲累。'],
  [4, X, 'Merry Christmas, Nancy!', 'Merry|快樂的 Christmas,|耶誕節 Nancy!|Nancy', ['耶誕樹', '難過的'], '耶誕 快樂，Nancy！']
].map(([u, ul, en, t, x, z]) => ({ u, ul: ul ? '🎄 ' + ul : 'Lesson ' + u, en, t: tk(t), x: x || [], z }));

/* ════ 🔨 打地鼠：聽 單字 ➜ 敲 第一個 字母（大寫）════ [sim, 字, 正解, 誘答 3（長得 像、聽起來 像）]
   🔁 ＝ 課本 Phonics Fun 的 字（考卷 考 寫／圈 字首 字母；這裡 是 敲 大寫、選項 不一樣）；🆕 ＝ 第 3、4 課 的 字 和 數字 */
const X1 = [[1, 'nose', 'N', 'MHW'], [1, 'queen', 'Q', 'OGP'], [1, 'window', 'W', 'VMU'], [1, 'zebra', 'Z', 'SXC'], [1, 'pig', 'P', 'BQD'], [1, 'vest', 'V', 'FWB'],
  [1, 'rabbit', 'R', 'LWN'], [1, 'up', 'U', 'OAN'], [0, 'tall', 'T', 'DFL'], [0, 'sad', 'S', 'ZCX'], [0, 'yes', 'Y', 'JIV'], [0, 'no', 'N', 'MUH'],
  [0, 'ten', 'T', 'DLF'], [0, 'seven', 'S', 'ZCF'], [0, 'tired', 'T', 'FDL'], [0, 'nine', 'N', 'MHW'],
  /* 第六十六次（老師 4-(2)）：聽力 題 不 唸 考卷 的 字（第一個 字母 一樣、字 不一樣）*/
  [1, 'van', 'V', 'FWB'], [1, 'robot', 'R', 'LWB'], [1, 'zero', 'Z', 'SXC'], [1, 'panda', 'P', 'BQD'], [1, 'yak', 'Y', 'JIV'], [1, 'web', 'W', 'VMU'], [1, 'uncle', 'U', 'OAN'], [1, 'quiz', 'Q', 'OGP']];

/* ════ ⛏️ 挖礦 寫字母：聽 ➜ ① 點 對的 圖 ➜ ② 手指 寫 第一個 字母 ════ [sim, 字, 要寫 的 字母]
   考卷 考過 的 字 ➜ 一律 寫「大寫」（考卷 是 小寫，問法 不一樣）；第 3、4 課 的 字 ➜ 小寫 */
const X4 = [[1, 'nose', 'N'], [1, 'zebra', 'Z'], [1, 'queen', 'Q'], [1, 'window', 'W'], [1, 'ox', 'O'], [1, 'vest', 'V'], [1, 'up', 'U'], [1, 'pig', 'P'],
  [0, 'tall', 't'], [0, 'sad', 's'], [0, 'yes', 'y'], [0, 'ten', 't'], [0, 'six', 's'], [0, 'tired', 't'], [0, 'strong', 's'], [0, 'happy', 'h'],
  /* 第六十六次：考卷 的 字 換 成 同一個 第一個 字母 的 別的 字 */
  [1, 'van', 'V'], [1, 'rocket', 'R'], [1, 'zoo', 'Z'], [1, 'pizza', 'P'], [1, 'yarn', 'Y'], [1, 'wolf', 'W']];

/* ════ 🪞 大小寫 魔鏡：🔊 聽 一個 字母 ➜ 寫 大寫／小寫（N～Z；p／q、n／u、v／w 最 容易 搞混）════ */
const X5 = [[0, 'n'], [0, 'Q'], [0, 'r'], [0, 'T'], [0, 'u'], [0, 'V'], [0, 'w'], [0, 'Y'], [0, 'z'], [0, 'P'], [0, 'q'], [0, 'R'], [0, 's'], [0, 'X']];

/* ════ 🧱 拼字 金幣磚：看 圖 ➜ 照 順序 敲 字母磚 ════ [sim, 字, 多 的 錯 字母（長得 像、聽起來 像）]
   🔁 ＝ 第 3、4 課 的 形容詞（考卷 是 看 圖 寫，這裡 是 敲 磚、有 陷阱 字母）；🆕 ＝ 禮物、是的、數字、Phonics 的 短 字 */
const X6 = [[1, 'sad', 'ze'], [1, 'thin', 'fe'], [1, 'tall', 'di'], [1, 'short', 'ac'], [1, 'happy', 'eb'], [1, 'angry', 'eq'], [1, 'tired', 'fa'], [1, 'strong', 'ad'],
  [0, 'gift', 'qv'], [0, 'yes', 'aj'], [0, 'six', 'ze'], [0, 'ten', 'ad'], [0, 'fox', 'va'], [0, 'pig', 'qb'], [0, 'no', 'um'], [0, 'up', 'aq'],
  /* 第六十六次（老師 5-(2) A）：拼字 只 考 Lesson 3、4 Words */ [0, 'not', 'ua'], [0, 'she', 'cz']];

/* ════ 🌱 皮克敏 搬字：把 扛著 對的 字 的 皮克敏 拖到 空格 ════ [sim, 句子, 正解, 錯, 錯, 中文] */
const X7 = [[1, 'Victor ___ strong.', 'is', 'am', 'are', 'Victor 很 強壯。'],
  [1, '___ you tired, Rosa?', 'Are', 'Is', 'Am', '你 很 疲累 嗎，Rosa？'],
  [1, "No, I'm ___. I'm happy.", 'not', 'no', 'yes', '不，我 不是。我 很 快樂。'],
  [1, "___ are you? — I'm fine.", 'How', 'Who', 'What', '你 好 嗎？— 我 很 好。'],
  [0, 'I ___ help you.', 'can', 'am', 'is', '我 可以 幫 你。'],
  [0, 'Can you ___ me?', 'help', 'happy', 'he', '你 能 幫 我 嗎？'],
  [0, "I can't ___ my cat.", 'find', 'fine', 'five', '我 找不到 我的 貓。'],
  [0, "I can't find my cat. — Don't be ___.", 'sad', 'happy', 'strong', '我 找不到 我的 貓。— 別 難過。'],
  [0, 'Look! I ___ strong.', 'am', 'is', 'are', '看！我 很 強壯。'],
  [0, 'She ___ sad.', 'is', 'are', 'am', '她 很 難過。'],
  [0, 'Merry ___!', 'Christmas', 'Santa', 'tree', '耶誕 快樂！'],
  [0, "Let's ___ a Christmas tree.", 'make', 'meet', 'name', '我們 來 做 一棵 耶誕樹 吧。'],
  [0, "I'm Andy. I'm eight ___ old.", 'years', 'year', 'yes', '我 是 Andy。我 八 歲。'],
  [0, '___ name is Gina.', 'My', 'I', 'Me', '我的 名字 是 Gina。'],
  [0, 'You ___ tall.', 'are', 'is', 'am', '你 很 高。'],
  [0, "Let's ___ a gift.", 'make', 'meet', 'name', '我們 來 做 一個 禮物 吧。']];

/* ════ ⚔️ 英文 對決 擂台：反派 說 一句 ➜ 選 對的 回答（rev 1 ＝ 反派 說 回答 ➜ 選 他 被 問 了 什麼）════
   [sim, rev, 反派 那一句, 正解, [錯 3], [那一句 中文, 正解 中文]]；錯 的 ＝ 只 差 一點（Yes, I’m.／No, I am.／She／He…）*/
const X8 = [
  [1, 0, 'Hi, Rosa! How are you?', "I'm OK. Thank you.", ["I'm Rosa.", "I'm eight.", 'Good job.'], ['嗨，Rosa！你 好 嗎？', '我 還 好。謝謝 你。']],
  [1, 0, 'Are you tired, Ricky?', 'Yes, I am.', ["Yes, I'm.", 'No, I am.', 'Yes, he is.'], ['你 很 疲累 嗎，Ricky？', '是的，我 是。']],
  [1, 0, 'Are you sad, Gina?', "No, I'm not. I'm happy.", ["No, I am. I'm happy.", "Yes, I'm not.", "No, I'm not. I'm sad."], ['你 很 難過 嗎，Gina？', '不，我 不是。我 很 快樂。']],
  [1, 0, "Oh no! I can't find my cat.", "Don't be sad. We can help you.", ['Good job. We can help you.', "Don't be happy. We can help you.", 'Merry Christmas. We can help you.'], ['噢，不！我 找不到 我的 貓。', '別 難過。我們 可以 幫 你。']],
  [0, 0, "Andy, can you help me? I'm short.", "OK. I'm tall. I can help you.", ["OK. I'm short. I can help you.", "OK. You're tall. I can help you.", "OK. I'm tall. Try again."], ['Andy，你 能 幫 我 嗎？我 很 矮。', '好。我 很 高。我 可以 幫 你。']],
  [0, 0, 'Merry Christmas, Judy!', 'Merry Christmas, Kevin!', ['Thank you, Kevin.', 'Good job, Kevin!', "I'm Kevin."], ['耶誕 快樂，Judy！', '耶誕 快樂，Kevin！']],
  [0, 0, "Look! I'm strong.", 'Good job!', ['Thank you!', "I'm hungry.", 'Merry Christmas!'], ['看！我 很 強壯。', '做 得 好！']],
  [0, 0, "Wow! I'm hungry.", 'Try this.', ['Try again.', "I'm tired.", 'Good job.'], ['哇！我 肚子 好 餓。', '試試 看 這個。']],
  [0, 1, "Yes, I am. I'm tired.", 'Are you tired?', ['Are you happy?', 'How old are you?', 'Can you help me?'], ['是的，我 是。我 很 疲累。', '你 很 疲累 嗎？']],
  [1, 1, "I'm fine. Thank you.", 'How are you?', ['How old are you?', "What's your name?", 'Are you sad?'], ['我 很 好。謝謝 你。', '你 好 嗎？']],
  [0, 1, "No, I'm not. I'm angry.", 'Are you happy?', ['Are you angry?', 'How are you?', 'Can you help me?'], ['不，我 不是。我 在 生氣。', '你 快樂 嗎？']],
  [0, 0, 'How old are you, Nancy?', "I'm nine years old.", ["I'm Nancy.", "I'm fine.", "I'm nine year old."], ['Nancy，你 幾 歲？', '我 九 歲。']],
  [0, 0, "What's your name?", "I'm Victor.", ["I'm fine.", "I'm tall.", "I'm nine."], ['你 叫 什麼 名字？', '我 是 Victor。']],
  /* 第六十六次（老師 4-(2) Read and Choose 的 例子）*/
  [1, 0, 'How are you?', "I'm OK.", ["I'm Kevin.", "I'm ten.", 'Try again.'], ['你 好 嗎？', '我 還 好。']],
  [1, 1, "No, I'm not. I'm tired.", 'Are you angry?', ['Are you tired?', 'How old are you?', 'How are you?'], ['不，我 不是。我 很 疲累。', '你 在 生氣 嗎？']],
  [1, 0, 'How are you, Rosa?', "I'm fine.", ["I'm Rosa.", "I'm nine.", 'Good job.'], ['Rosa，你 好 嗎？', '我 很 好。']],
  [1, 1, "No, I'm not. I'm sad.", 'Are you happy?', ['Are you sad?', 'How old are you?', "What's your name?"], ['不，我 不是。我 很 難過。', '你 快樂 嗎？']]];

/* ════ 🪂 字母 密碼箱：聽 3 個 字母（一個 一個 唸）➜ 打開 對的 空投箱（3 個 箱子 ＝ 一樣 的 字母、不一樣 的 順序）════ */
/* 第六十六次：題目 退休（考卷 唸 過 的 字、跟 考卷 一模一樣 的 句子；拼字 不是 Lesson 3、4 Words）➜ off，題號 不 變 */
const OFF = { dc: ["Let's make a Christmas tree.", "I'm OK.", 'Try again.', 'Yes, I am.', 'We wish you a merry Christmas.'], q7: ["Let's make a Christmas tree."], q2: ["Let's make a Christmas tree."], q1: ['queen', 'window', 'zebra', 'pig', 'vest', 'rabbit', 'up'], q4: ['zebra', 'queen', 'window', 'vest', 'up', 'pig'],
  q6: ['gift', 'six', 'ten', 'fox', 'pig', 'up'], q3: ['queen', 'zebra', 'vest', 'window'] };
const X10 = ['NQZ', 'PRV', 'TUW', 'SXY', 'OPQ', 'WVU', 'RNZ', 'YVT', 'QOS', 'XZN', 'UWN', 'PTQ'].map(c => [0, c]);

/* ════ 🧸 夾娃娃：聽 一個 字 ➜ 夾 對的 扭蛋 ════ [sim, 唸 的 字, 正解, 錯 3] */
const X3 = [[1, 'gift', ['stocking', 'Christmas tree', 'Santa Claus']], [1, 'stocking', ['gift', 'Santa Claus', 'Christmas tree']],
  [1, 'Christmas tree', ['gift', 'stocking', 'Santa Claus']], [1, 'Santa Claus', ['Christmas tree', 'gift', 'stocking']],
  [1, 'tall', ['short', 'strong', 'thin']], [1, 'short', ['tall', 'thin', 'strong']], [1, 'strong', ['thin', 'tall', 'happy']], [1, 'thin', ['strong', 'short', 'sad']],
  [0, 'tired', ['angry', 'sad', 'happy']], [0, 'angry', ['tired', 'happy', 'sad']], [0, 'happy', ['sad', 'angry', 'tired']], [0, 'sad', ['happy', 'tired', 'angry']],
  [0, 'queen', ['window', 'zebra', 'nose']], [0, 'zebra', ['six', 'queen', 'vest']], [0, 'vest', ['window', 'fox', 'ox']], [0, 'window', ['vest', 'queen', 'nose']],
  [0, 'robot', ['rocket', 'panda', 'zero']], [0, 'pizza', ['panda', 'yarn', 'web']], [0, 'van', ['fan', 'web', 'wolf']], [0, 'yarn', ['yak', 'web', 'nut']]]
  .map(([s, w, d]) => [s, w, 'w:' + w, d.map(x => 'w:' + x)]);

/* ════ 🟡 小精靈 聽句：聽 ➜ 走進 對的 一格 漫畫（_fin_art.js：B 男生、G 女生）════ [sim, [[聲音 m／'', 句子]…], 正解, 錯, 錯, 中文] */
const X2 = [
  [1, [['m', "Wow! Kevin is tall."]], 'tallB', 'shortB', 'tallG', '哇！Kevin 很 高。'],
  [1, [['', 'Rosa is strong.']], 'strongG', 'strongB', 'thinG', 'Rosa 很 強壯。'],
  [0, [['m', "I'm Andy. I'm short."]], 'shortB', 'tallB', 'shortG', '我 是 Andy。我 很 矮。'],
  [0, [['m', 'Are you sad, Nancy?'], ['', 'Yes, I am.']], 'sadG', 'happyG', 'sadB', '你 很 難過 嗎，Nancy？是的，我 是。'],
  [0, [['', 'Are you tired, Ricky?'], ['m', "No, I'm not. I'm angry."]], 'angryB', 'tiredB', 'angryG', '你 很 疲累 嗎，Ricky？不，我 不是。我 在 生氣。'],
  [0, [['m', 'How are you, Judy?'], ['', "I'm happy!"]], 'happyG', 'sadG', 'happyB', '你 好 嗎，Judy？我 很 快樂！'],
  [0, [['m', "Look! I'm strong."]], 'strongB', 'strongG', 'tallB', '看！我 很 強壯。'],
  [0, [['', 'Gina is thin.']], 'thinG', 'thinB', 'strongG', 'Gina 很 瘦。'],
  [0, [['', "Can you help me? I'm not tall."], ['m', 'I can help you.']], 'reach', 'hungry', 'tryagain', '你 能 幫 我 嗎？我 不 高。我 可以 幫 你。'],
  [0, [['m', 'Andy is hungry.']], 'hungry', 'reach', 'merry', 'Andy 肚子 餓 了。'],
  [0, [['m', 'Merry Christmas!'], ['', 'Merry Christmas!']], 'merry', 'maketree', 'hungry', '耶誕 快樂！耶誕 快樂！'],
  [0, [['', "Let's make a Christmas tree."]], 'maketree', 'merry', 'tryagain', '我們 來 做 一棵 耶誕樹 吧。'],
  [0, [['', 'Try again, Kevin.']], 'tryagain', 'goodjob', 'reach', '再 試 一次，Kevin。'],
  [0, [['m', 'How are you?'], ['', "I'm fine."]], 'howfine', 'tiredG', 'sadG', '你 好 嗎？我 很 好。'],
  [0, [['', 'Victor is tired.']], 'tiredB', 'angryB', 'tiredG', 'Victor 很 疲累。'],
  [0, [['m', 'Good job, Gina!']], 'goodjob', 'tryagain', 'merry', '做 得 好，Gina！'],
  /* 第六十六次（老師 4-(2) Listen and Check）：考卷 Look! He’s strong. ➜ Look! She’s strong.／Look! She’s tall.（只 換 一個 地方）*/
  [1, [['m', "Look! She's strong."]], 'strongG', 'strongB', 'thinG', '看！她 很 強壯。'],
  [1, [['m', "Look! She's tall."]], 'tallG', 'tallB', 'shortG', '看！她 很 高。'],
  [1, [['', 'Are you happy, Judy?'], ['m', "No, I'm not. I'm angry."]], 'angryB', 'happyB', 'angryG', '你 快樂 嗎，Judy？不，我 不是。我 在 生氣。'],
  [1, [['m', 'Are you tired, Gina?'], ['', "No, I'm not. I'm sad."]], 'sadG', 'tiredG', 'sadB', '你 很 疲累 嗎，Gina？不，我 不是。我 很 難過。'],
  [1, [['', "Look! He's thin."]], 'thinB', 'thinG', 'strongB', '看！他 很 瘦。']];

/* ════ 👂 開頭 的 音 一樣 嗎？（第六十六次 新 關：開頭 的 音 一樣 嗎；字 全部 換 過）════
   [sim, 字 1, 字 2]；字 一律 不 用 考卷、課本 Phonics Fun 的 字 */
const XS = [[1, 'pen', 'bed'], [1, 'boy', 'panda'], [1, 'quiz', 'quack'], [1, 'yak', 'web'], [1, 'uncle', 'under'], [1, 'robot', 'rocket'],
  [0, 'van', 'fan'], [0, 'zoo', 'zero'], [0, 'six', 'zero'], [0, 'nut', 'net'], [0, 'ten', 'dog'], [0, 'yak', 'yarn'], [0, 'web', 'wolf'], [0, 'van', 'web'], [0, 'pizza', 'panda'], [0, 'nine', 'nose']];
const SIPA = { b: '/b/', p: '/p/', q: '/kw/', y: '/j/', w: '/w/', u: '/ʌ/', r: '/r/', v: '/v/', f: '/f/', z: '/z/', s: '/s/', n: '/n/', t: '/t/', d: '/d/' };
/* ── 期末 的 關卡（順序 ＝ 闖關 順序；🔓 解碼 永遠 第 1 關）── */
const GM = [
  { id: 'q1', ic: '🔨', nm: '字母 打地鼠', how: '聽單字 ➜ 敲 第一個字母（大寫）的 地鼠', t: 15 },
  { id: 'q4', ic: '⛏️', nm: '挖礦 寫字母', how: '聽單字 ➜ ① 點 對的 圖 ➜ ② 用手指 寫 第一個字母（頂天立地）', t: 20 },
  { id: 'q5', ic: '🪞', nm: '大小寫 魔鏡', how: '🔊 聽 一個 字母 ➜ 用手指 寫 它（大寫 還是 小寫 看 下面；頂天立地、不超線）', t: 20 },
  { id: 'q6', ic: '🧱', nm: '拼字 金幣磚', how: '看 圖 ➜ 照 順序 敲 字母磚，拼出 英文 單字', t: 20 },
  { id: 'q7', ic: '🌱', nm: '皮克敏 搬字', how: '把 扛著 對的字 的 皮克敏 拖到 空格', t: 15 },
  { id: 'q8', ic: '⚔️', nm: '英文 對決 擂台', how: '反派 用 英文 出招 ➜ 你 選 對的 回答 ⚔ 反擊！打倒 DARK OVERLORD，再 打倒 SHADOW SCHEMER', t: 15 },
  { id: 'q10', ic: '🪂', nm: '字母 密碼箱', how: '聽 3 個 字母（一個 一個 唸）➜ 打開 對的 空投箱', t: 15 },
  { id: 'q3', ic: '🧸', nm: '聽字 夾娃娃', how: '聽 一個 字 ➜ ◀ LEFT／RIGHT ▶ 移動 夾子 ➜ ⬇ DROP 夾 對的 扭蛋（也可以 直接 點）', t: 15 },
  { id: 'gs', ic: '👂', nm: '開頭 的 音', how: '🔊 聽 兩個 字 ➜ 開頭 的 音 一樣 ⭕ Same、不一樣 ❌ Different', t: 15, c1: '#0E7C86', c2: '#2BB3FF' },
  { id: 'q2', ic: '🟡', nm: '小精靈 聽句', how: '聽一聽 ➜ 🕹 方向鍵（按 一下 就 一直 走）帶 小精靈 走進 對的 圖；🐝 碰到 蜜蜂 ＝ 回 起點，不算 錯', t: 25 }];

/* ════ 做成 引擎 要 的 樣子（跟 _data.js 的 XB 一樣）════ */
const UP = c => c === c.toUpperCase();
const SAY = [], SAYM = [], addS = (t, v) => SAY.push((v === 'm' ? 'm:' : '') + t);
const XF = {};
XF.dc = DC.map(q => { const v = BOYS.some(n => new RegExp('\\b' + n + '\\b').test(q.en)) ? 'm' : ''; addS(q.en, v);
  return { sim: 0, dc: 1, u: q.u, ul: q.ul, en: q.en, t: q.t, x: q.x, z: q.z, zh: q.z, v, say: q.en }; });
XF.dc.forEach(q => q.t.forEach((p, i) => { let w = p[0].replace(/[.?!,]+$/, ''); if (/^['’]/.test(w) && i > 0) w = q.t[i - 1][0].replace(/[.?!,]+$/, '') + w; if (/[A-Za-z]/.test(w)) addS(w); }));
XF.q1 = X1.map(([s, w, c, d]) => { SAYM.push(w); addS(w); return { sim: s, say: w, up: 1, how: '聽單字 ➜ 敲 第一個字母（大寫）的 地鼠', o: [c].concat(d.split('')), en: w, zh: w + ' ＝ ' + W[w][0] + '，第一個字母 的 大寫 是 ' + c + '。', ic: W[w][1], hl: 0 }; });
XF.q4 = X4.map(([s, w, c]) => { addS(w); const up = UP(c);
  return { sim: s, say: w, want: c, ic: W[w][1], en: w, how: up ? '聽單字 ➜ ① 點 對的 圖 ➜ ② 用手指 寫 第一個字母 的 大寫（頂天立地）' : '聽單字 ➜ ① 點 對的 圖 ➜ ② 用手指 寫 第一個字母 的 小寫（頂天立地）',
    zh: w + ' ＝ ' + W[w][0] + '，第一個字母 的 ' + (up ? '大寫' : '小寫') + ' 是 ' + c + '。', hl: 0 }; });
XF.q5 = X5.map(([s, c]) => { const lo = c.toLowerCase(), U = c.toUpperCase(), up = c === U;
  return { sim: s, lis: 1, how: '🔊 聽 一個 字母 ➜ 用手指 寫 它（大寫 還是 小寫 看 下面；頂天立地、不超線）', show: up ? lo : U, want: c, say: lo, en: c, zh: '聽到 字母 ' + lo + ' ➜ 寫 ' + (up ? '大寫 ' + U : '小寫 ' + lo) + '。' }; });
const NUMCF = {};
XF.q6 = X6.map(([s, w, ex]) => { SAYM.push(w); addS(w); NUMCF[w] = w.split('').map((ch, i) => /[aeiou]/.test(ch) || (ch === 'y' && i === w.length - 1 && i > 1) ? 'v' : '-').join('');
  return { sim: s, n: 0, ctx: 'pic', pic: W[w][1], want: w, extra: ex.split(''), say: w, en: w, zh: w + ' ＝ ' + W[w][0] + '。' }; });
XF.q7 = X7.map(([s, t, a, b, c, z]) => { const en = t.replace('___', a).replace(' — ', ' '); addS(en); return { sim: s, s: t, s0: t, o: [a, b, c], zh: z, en, say: en }; });
XF.q8 = X8.map(([s, rev, line, ok, bad, z]) => { const q = rev ? { rev: 1, b: line, o: [ok].concat(bad) } : { a: line, o: [ok].concat(bad) }, A = rev ? ok : line, B = rev ? line : ok;
  q.sim = s; q.en = A + ' ' + B; q.zh = rev ? z[1] + z[0] : z[0] + z[1]; q.say = line; addS(line); addS(ok); addS(q.en); return q; });
XF.q10 = X10.map(([s, c]) => { const L = c.split(''), sw = [L[0] + L[2] + L[1], L[1] + L[0] + L[2]];
  return { sim: s, code: c, o: [c].concat(sw), sl: L.map(x => ['', x.toLowerCase() + '.']), say: L.join(', ') + '.', en: '', zh: '聽到 ' + L.join('、') + ' ➜ 密碼 ' + c + '（一個 字母 一個 字母 記）。' }; });
XF.q3 = X3.map(([s, w, k, d]) => { addS(w); return { sim: s, say: w, o: [k].concat(d), en: w, zh: w + ' ＝ ' + W[w][0] + '。' }; });
XF.gs = XS.map(([s, a, b]) => { SAYM.push(a, b); addS(a); addS(b); const same = a[0] === b[0]; return { sim: s, a, b, on: a[0], on2: b[0], same: same ? 1 : 0, say: a + '. ' + b + '.', o: same ? ['same', 'diff'] : ['diff', 'same'], en: a + ', ' + b,
  zh: a + '（' + W[a][0] + '）的 開頭 是 ' + SIPA[a[0]] + '，' + b + '（' + W[b][0] + '）的 開頭 是 ' + SIPA[b[0]] + ' ➜ ' + (same ? '一樣' : '不一樣') + '。' }; });
XF.q2 = X2.map(([s, say, a, b, c, z]) => { say.forEach(([v, t]) => addS(t, v)); return { sim: s, say, o: [a, b, c].map(k => ({ sc: k })), en: say.map(x => x[1]).join(' '), zh: z }; });
/* 第一百零四次（老師：最 嚴格 檢查 洩題 ➜「和 考卷 幾乎 一樣 的 3 題：放入 現場任務」）：
 * 這 3 題 lv:1 ＝ 只有 ⚡ 現場任務（網址 ?live=）才 出；在家、公開 網址、審查 頁 都 不 出。*/
const LVONLY = { q7: ['She is sad.'], q8: ['How are you, Rosa?', "I'm fine. Thank you."] };
Object.keys(LVONLY).forEach(id => XF[id].forEach(q => { if (LVONLY[id].indexOf(id === 'q7' ? q.en : q.say) >= 0) q.lv = 1; }));
if (Object.keys(XF).reduce((n, id) => n + XF[id].filter(q => q.lv).length, 0) !== 3) throw new Error('現場任務 專用 題 不是 3 題');
/* 題庫 第幾題（成績、錯題 分析 用；只可以 接 在 後面 加，不可以 改 順序）*/
Object.keys(OFF).forEach(id => XF[id].forEach(q => { const k = id === 'dc' || id === 'q7' ? q.en : id === 'q2' ? q.en : q.say; if (OFF[id].indexOf(k) >= 0) q.off = 1; }));
const XORDF = [];
/* 第六十五次 的 161 題 題號 不 變；第六十六次 新 的 題目 接 在 最 後面 */
const N65 = { dc: 27, q1: 16, q4: 16, q5: 14, q6: 16, q7: 15, q8: 13, q10: 12, q3: 16, q2: 16 };
['dc', 'q1', 'q4', 'q5', 'q6', 'q7', 'q8', 'q10', 'q3', 'q2'].forEach(id => XF[id].slice(0, N65[id]).forEach((q, j) => XORDF.push([id, j])));
['dc', 'q1', 'q4', 'q5', 'q6', 'q7', 'q8', 'q10', 'q3', 'q2', 'gs'].forEach(id => XF[id].forEach((q, j) => { if (j >= (N65[id] || 0)) XORDF.push([id, j]); }));

/* ── 🔓 解碼 秘笈（每 一課 第一題 前 的 秒懂 動畫；每個 英文 字 正下方 中文＋圖示）── */
const IC = { I: '🙋', '’m': '＝', '’re': '＝', '’s': '＝', is: '＝', am: '＝', are: '＝', Are: '❓', You: '👉', you: '👉', He: '👦', She: '👧', me: '🙋',
  tall: ART.ICON.tall, short: ART.ICON.short, strong: ART.ICON.strong, thin: ART.ICON.thin, tired: ART.ICON.tired, happy: ART.ICON.happy, sad: ART.ICON.sad, angry: ART.ICON.angry,
  Can: '💪', can: '💪', help: '🤝', not: '🚫', No: '❌', Yes: '✅', How: '❓', fine: '👍', Merry: '😄', Christmas: '🎄' };
const lt = en => tk(en).map(([e, z]) => [e, z, IC[e.replace(/[.,?!]+$/, '')] || '']);
/* 2026-11-30 第六十六次（老師：英文 字 下面 出現「null」）：以前 只 給 英文 ➜ 中文 是 空的（null）、I’m 沒有 拆開 ➜ 一律 寫「英文|中文」（I|我 ’m|是 …），build 檢查 每 一個 字 都 有 中文 */
const ls = (en, t, z) => { addS(en, ''); return { en, v: '', t: lt(t), z }; };
const eq = (tag, a, b, sa, sb, z) => { addS(sa); addS(sb); return { eq: { tag, a: { t: a, say: sa }, b: { t: b, say: sb }, z } }; };
const LESF = {
  3: { key: 'g3F3', title: 'Lesson 3 解碼 秘笈', sub: 'I’m tall.　說 一個 人 的 樣子', s: [
    ls("I'm tall.", 'I|我 ’m|是 tall.|高的', '我 很 高。'),
    eq('✂️ 縮寫', [['He', '他', '👦'], ['is', '是', '＝', 0], ['______.', '', '']], [['He', '他', '👦'], ['’s', '是', '＝'], ['______.', '', '']], 'He is', "He's", 'He is ＝ He’s（i 不見了，換成 ’）'),
    ls("He's strong.", 'He|他 ’s|是 strong.|強壯的', '他 很 強壯。'),
    eq('✂️ 縮寫', [['She', '她', '👧'], ['is', '是', '＝', 0], ['______.', '', '']], [['She', '她', '👧'], ['’s', '是', '＝'], ['______.', '', '']], 'She is', "She's", 'She is ＝ She’s（i 不見了，換成 ’）'),
    ls("She's thin.", 'She|她 ’s|是 thin.|瘦的', '她 很 瘦。'),
    eq('✂️ 縮寫', [['You', '你', '👉'], ['are', '是', '＝', 0], ['______.', '', '']], [['You', '你', '👉'], ['’re', '是', '＝'], ['______.', '', '']], 'You are', "You're", 'You are ＝ You’re（a 不見了，換成 ’）'),
    ls("You're short.", 'You|你 ’re|是 short.|矮的', '你 很 矮。'),
    ls('Can you help me?', 'Can|能 you|你 help|幫 me?|我', '你 能 幫 我 嗎？')] },
  4: { key: 'g3F4', title: 'Lesson 4 解碼 秘笈', sub: 'Are you tired?　問 心情', s: [
    ls('Are you tired?', 'Are|是 you|你 tired?|疲累的', '你 很 疲累 嗎？'),
    ls('Yes, I am.', 'Yes,|是的 I|我 am.|是', '是的，我 是。'),
    ls("No, I'm not. I'm happy.", 'No,|不 I|我 ’m|是 not.|不 I|我 ’m|是 happy.|快樂的', '不，我 不是。我 很 快樂。'),
    eq('✂️ 縮寫', [['I', '我', '🙋'], ['am', '是', '＝', 0], ['not.', '不', '🚫']], [['I', '我', '🙋'], ['’m', '是', '＝'], ['not.', '不', '🚫']], 'I am not.', "I'm not.", 'I am not. ＝ I’m not.（a 不見了，換成 ’）'),
    ls("How are you? I'm fine.", 'How|怎麼樣 are|是 you?|你 I|我 ’m|是 fine.|很好', '你 好 嗎？我 很 好。'),
    ls('Merry Christmas.', 'Merry|快樂的 Christmas.|耶誕節', '耶誕 快樂。')] } };

/* ── build 檢查（有 錯 ＝ build 失敗）── */
const err = [];
Object.keys(LESF).forEach(u => LESF[u].s.forEach((S, i) => { const T = S.eq ? S.eq.a.t.concat(S.eq.b.t) : S.t; T.forEach(p => { if (/[A-Za-z]/.test(p[0]) && !/^_+/.test(p[0]) && !p[1]) err.push('解碼 秘笈 第 ' + u + ' 課 第 ' + (i + 1) + ' 頁「' + p[0] + '」下面 沒有 中文'); }); }));
Object.keys(XF).forEach(id => { if (XF[id].length < 8) err.push('期末 ' + id + ' 題庫 不到 8 題');
  XF[id].forEach((q, j) => { const s = JSON.stringify(q); if (BAN.test(s)) err.push('期末 ' + id + ' 第 ' + (j + 1) + ' 題 用了 考卷／課本 的 人名 ' + s.match(BAN)[0]);
    if (q.o && new Set(q.o.map(x => JSON.stringify(x))).size !== q.o.length) err.push('期末 ' + id + ' 選項 重複 ' + JSON.stringify(q.o)); }); });
XF.dc.forEach((q, j) => { if (!q.t.every(p => p[1])) err.push('期末 解碼 第 ' + (j + 1) + ' 題 有 字 沒有 中文'); if (q.x.some(x => q.t.some(p => p[1] === x))) err.push('期末 解碼 錯 方塊 跟 答案 一樣：' + q.en); });
XF.q3.concat(XF.q1, XF.q4, XF.q6).forEach(q => { const w = q.say; if (!W[w]) err.push('期末 沒有 這個 字 的 圖：' + w); });
XF.q2.forEach(q => q.o.forEach(c => { if (!ART.SCENE[c.sc] && c.sc !== 'goodjob') err.push('期末 小精靈 沒有 這張 圖：' + c.sc); }));
/* 第六十六次（老師 5-(2) A）：拼字 只 可以 是 課本 Lesson 3、4 Words（一回 最多 ＝ 考卷 拼字 題數 的 一半，_verify_fin66.js 量）*/
const SPELL = ['strong', 'thin', 'short', 'tall', 'he', 'she', 'tired', 'angry', 'happy', 'sad', 'yes', 'no', 'not'];
XF.q6.forEach(q => { if (!q.off && SPELL.indexOf(q.want) < 0) err.push('期末 拼字 不是 Lesson 3、4 Words：' + q.want); });
if (XF.dc.filter(q => q.u === 3).length < 4 || XF.dc.filter(q => q.u === 4).length < 4) err.push('期末 解碼 每 一課 至少 4 題');

module.exports = { SIPA, SPELL, BOYS, GIRLS, BAN, W, PHM, KEYS, GL, XF, XORDF, GM, LESF, SAY, SAYM, NUMCF, err, ART };
