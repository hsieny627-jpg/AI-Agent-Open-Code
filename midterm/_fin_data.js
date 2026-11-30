/* midterm/_fin_data.js — 🏁 四年級 期末 25 題 闖關 的 題庫（2026-11-26 第六十五次；計畫 g3mid/2026-11-26_第六十五次_期末25題闖關_計畫.md）
 *
 * 範圍：Topic 2 My Home（L3 bathroom bedroom kitchen dining room living room where；Where are you?／I’m in the ___.／Where’s ___? He’s／She’s in the ___.；
 *       L4 bird rabbit turtle cat dog fish；Do you have a ___?／Yes, I do.／No, I don’t. I have a ___.；Daily Talk Welcome.／It’s tea time.／Please help yourself.／Good afternoon.）、
 *       Halloween（bat ghost jack-o’-lantern spider；Trick or treat.／Happy Halloween!／Let’s go trick-or-treating!／You’re a cool robot.）、
 *       Phonics Fun 3、4、5（g／c、v／f、z／s）；約 20% 複習 第 1、2 課（Who’s she?、家人）。
 * 🔒 嚴禁 洩題：考卷（112 期中、113、114 期末）的 題目、選項 一題 都 不 一樣；考卷、課本 的 人名 不 用（BAN）；比對 腳本 在 對話 暫存區（不 進 這個 公開 資料夾）。
 * 🔒 題目、選項 全 英文；錯 的 選項 跟 答案 只 差 一點。o[0] ＝ 正解。sim 1 ＝ 🔁 類似（考 的 重點 跟 考卷 一樣，句子／問法／選項 都 不一樣）、0 ＝ 🆕 全新。
 * 圖：'誰@房間'（👩＋🍳）、'誰#寵物'（🙋＋🐢）、'h:萬聖節'（🦇）＝ midterm/_build.js 的 pic() 畫。 */
const BOYS = ['Ethan', 'Kyle', 'Brian', 'Simon'], GIRLS = ['Fiona', 'Olivia', 'Hannah', 'Vivian'];
const BAN = /\b(Amy|Ken|Mia|Tom|Frank|Lisa|Peter|Grace|Owen|Jason|Emily|Nora|Alan|Bob|Jenny|Emma|Mike|Teddy|Vic|Zack|Kitty|Wendy)\b/;
const ROOM = { bathroom: ['🛁', '浴室'], bedroom: ['🛏️', '臥室'], kitchen: ['🍳', '廚房'], dining: ['🍽️', '飯廳'], living: ['🛋️', '客廳'] };
const PET = { bird: ['🐦', '鳥'], rabbit: ['🐰', '兔子'], turtle: ['🐢', '烏龜'], cat: ['🐱', '貓'], dog: ['🐶', '狗'], fish: ['🐟', '魚'] };
const HAL = { bat: ['🦇', '蝙蝠'], ghost: ['👻', '鬼'], lantern: ['🎃', '南瓜燈'], spider: ['🕷️', '蜘蛛'] };
const WHOX = { boy: ['👦', '男生'], girl: ['👧', '女生'] };
const tk = s => s.split(' ').map(p => { const [e, z] = p.split('|'); return [e.replace(/_/g, ' ').replace(/'/g, '’'), z]; });
const H = 'Halloween';
/* ════ 🔓 句子 解碼（u 3 ＝ Lesson 3、u 4 ＝ Lesson 4＋萬聖節）════ */
const DC = [
  [3, '', 'Where are you?', 'Where|哪裡 are|是 you?|你', ['誰', '我'], '你 在 哪裡？'],
  [3, '', "I'm in the bedroom.", 'I|我 ’m|是 in|在 the_bedroom.|臥室', null, '我 在 臥室。'],
  [3, '', "Where's your mom?", 'Where|哪裡 ’s|是 your|你的 mom?|媽媽', ['我的', '誰'], '你的 媽媽 在 哪裡？'],
  [3, '', "She's in the kitchen.", 'She|她 ’s|是 in|在 the_kitchen.|廚房', null, '她 在 廚房。'],
  [3, '', "Where's Ethan? He's in the bathroom.", 'Where|哪裡 ’s|是 Ethan?|Ethan He|他 ’s|是 in|在 the_bathroom.|浴室', ['她', '臥室'], 'Ethan 在 哪裡？他 在 浴室。'],
  [3, '', 'My dad is in the living room.', 'My|我的 dad|爸爸 is|是 in|在 the_living_room.|客廳', null, '我的 爸爸 在 客廳。'],
  [3, '', 'Grandma is in the dining room.', 'Grandma|奶奶 is|是 in|在 the_dining_room.|飯廳', ['爺爺', '客廳'], '奶奶 在 飯廳。'],
  [3, '', 'Welcome! Come in, please.', 'Welcome!|歡迎 Come_in,|進來 please.|請', null, '歡迎！請 進。'],
  [3, '', "It's tea time.", 'It|它 ’s|是 tea_time.|下午茶時間', ['早上', '他'], '下午茶 時間 到 了。'],
  [3, '', 'Please help yourself.', 'Please|請 help_yourself.|自便', null, '請 自便。'],
  [3, '', "Who's she? She's my sister.", 'Who|誰 ’s|是 she?|她 She|她 ’s|是 my|我的 sister.|姊姊', ['他', '哪裡'], '她 是 誰？她 是 我的 姊姊。'],
  [4, '', 'Do you have a turtle?', 'Do|嗎 you|你 have|養 a|一隻 turtle?|烏龜', ['兔子', '我'], '你 養 烏龜 嗎？'],
  [4, '', 'Yes, I do.', 'Yes,|是的 I|我 do.|有', null, '是的，我 有。'],
  [4, '', "No, I don't. I have a rabbit.", 'No,|不 I|我 don’t.|沒有 I|我 have|養 a|一隻 rabbit.|兔子', ['有', '烏龜'], '不，我 沒有。我 養 兔子。'],
  [4, '', 'Do you have a bird, Fiona?', 'Do|嗎 you|你 have|養 a|一隻 bird,|鳥 Fiona?|Fiona', null, '你 養 鳥 嗎，Fiona？'],
  [4, '', 'I have a cat and a fish.', 'I|我 have|養 a|一隻 cat|貓 and|和 a|一條 fish.|魚', ['狗', '你'], '我 養 一隻 貓 和 一條 魚。'],
  [4, '', "Where's the dog? It's in the bedroom.", 'Where|哪裡 ’s|是 the_dog?|狗 It|牠 ’s|是 in|在 the_bedroom.|臥室', null, '狗 在 哪裡？牠 在 臥室。'],
  [4, H, 'Happy Halloween!', 'Happy|快樂的 Halloween!|萬聖節', ['耶誕節', '難過的'], '萬聖節 快樂！'],
  [4, H, "Let's go trick-or-treating!", 'Let’s|讓我們 go|去 trick-or-treating!|要糖果', null, '我們 去 要 糖果 吧！'],
  [4, H, "You're a cool robot.", 'You|你 ’re|是 a|一個 cool|超酷的 robot.|機器人', ['他', '鬼'], '你 是 一個 超酷 的 機器人。'],
  [4, H, 'Look! A spider!', 'Look!|看 A|一隻 spider!|蜘蛛', null, '看！一隻 蜘蛛！'],
  [4, H, "It's a bat.", 'It|它 ’s|是 a|一隻 bat.|蝙蝠', ['鬼', '你'], '它 是 一隻 蝙蝠。']
].map(([u, ul, en, t, x, z]) => ({ u, ul: ul ? '🎃 ' + ul : 'Lesson ' + u, en, t: tk(t), x: x || [], z }));

/* ════ 🎈 字首音 氣球：聽 ➜ 射破 第一個 字母（g／c、v／f、z／s ＋ 一個 長得 像 的）════ [sim, 字, 圖, 中文, 正解, 錯 2] */
const X1 = [[1, 'gum', '🍬', '口香糖', 'g', 'cj'], [1, 'cap', '🧢', '帽子', 'c', 'gj'], [1, 'vet', '🐾', '獸醫', 'v', 'fw'], [1, 'sun', '☀️', '太陽', 's', 'zx'],
  [1, 'gas', '⛽', '瓦斯', 'g', 'cj'], [1, 'fox', '🦊', '狐狸', 'f', 'vw'], [0, 'cop', '👮', '警察', 'c', 'gj'], [0, 'van', '🚐', '廂型車', 'v', 'fw'],
  [0, 'zip', '🤐', '拉鍊', 'z', 'sx'], [0, 'sit', '🪑', '坐下', 's', 'zx'], [0, 'girl', '👧', '女孩', 'g', 'cj'], [0, 'five', '5️⃣', '五', 'f', 'vw'],
  [0, 'zebra', '🦓', '斑馬', 'z', 'sx'], [0, 'cat', '🐱', '貓', 'c', 'gj'], [0, 'vest', '🦺', '背心', 'v', 'fw'], [0, 'six', '6️⃣', '六', 's', 'zx'],
  /* 第六十六次（老師 4-(2)）：考卷 唸 vest ➜ 闖關 唸 van 這種「第一個 字母 一樣、字 不一樣」；課本 Phonics Fun 的 字 不 唸 */
  [1, 'goat', '🐐', '山羊', 'g', 'cj'], [1, 'cow', '🐄', '乳牛', 'c', 'gk'], [1, 'vase', '🏺', '花瓶', 'v', 'fw'], [1, 'farm', '🚜', '農場', 'f', 'vw'],
  [1, 'zero', '0️⃣', '零', 'z', 'sx'], [1, 'soup', '🍲', '湯', 's', 'zx'], [0, 'game', '🎮', '遊戲', 'g', 'cj'], [0, 'cake', '🎂', '蛋糕', 'c', 'gk'],
  [0, 'violin', '🎻', '小提琴', 'v', 'fw'], [0, 'sock', '🧦', '襪子', 's', 'zx']];
/* ════ 👯 聲音 雙胞胎：兩個 字 第一個 音 一樣 ⭕／不一樣 ❌（不一樣 的 都 是 只 差 第一個 音）════ */
const X2 = [['van', 'vest'], ['van', 'fan'], ['gum', 'gas'], ['gap', 'cap'], ['zip', 'zag'], ['zip', 'sip'], ['fan', 'fox'], ['vat', 'fat'],
  ['cap', 'cop'], ['gut', 'cut'], ['sun', 'sit'], ['zit', 'sit'], ['girl', 'gum'], ['vet', 'fest'], ['five', 'fan'], ['sack', 'zag']].map(p => [0].concat(p))
  /* 第六十六次：字 全部 換（不 用 考卷、課本 Phonics Fun 的 字）*/
  .concat([['goat', 'game'], ['goat', 'coat'], ['cow', 'cake'], ['vase', 'violin'], ['vase', 'face'], ['farm', 'face'], ['zero', 'zoo'], ['zoo', 'soup']].map(p => [1].concat(p)),
    [['sock', 'soup'], ['cake', 'game'], ['five', 'violin'], ['six', 'zero'], ['girl', 'game'], ['cow', 'goat'], ['farm', 'vase'], ['sock', 'zero']].map(p => [0].concat(p)));
/* ════ 🎯 單字 神射手：聽 一個 字 ➜ 射中 那一個 字（4 個 靶 ＝ 只 差 一個 音）════ [sim, 字, 錯 3, 中文] */
const X5 = [[1, 'gut', ['cut', 'gum', 'gas'], '腸道'], [1, 'sit', ['zit', 'sip', 'sun'], '坐下'], [1, 'vest', ['fest', 'vet', 'van'], '背心'], [0, 'gap', ['cap', 'gas', 'gum'], '間隙'],
  [0, 'cap', ['gap', 'cat', 'cop'], '帽子'], [0, 'cut', ['gut', 'cat', 'cap'], '切；剪'], [0, 'van', ['fan', 'vat', 'vet'], '廂型車'], [0, 'fan', ['van', 'fat', 'fox'], '電風扇'],
  [0, 'vat', ['fat', 'van', 'vet'], '大桶'], [0, 'fox', ['fat', 'fan', 'fest'], '狐狸'], [0, 'zip', ['sip', 'zit', 'zag'], '拉鍊'], [0, 'sip', ['zip', 'sit', 'sack'], '啜飲'],
  [0, 'zag', ['zip', 'zit', 'sack'], '急轉'], [0, 'sun', ['sit', 'sip', 'zag'], '太陽'], [0, 'gum', ['gut', 'gap', 'cop'], '口香糖'], [0, 'fest', ['vest', 'fat', 'fox'], '節日'],
  /* 第六十六次：唸 的 字 不 用 考卷、課本 Phonics Fun 的 字（靶 ＝ 只 差 一個 音）*/
  [1, 'goat', ['coat', 'boat', 'gate'], '山羊'], [1, 'coat', ['goat', 'cat', 'cut'], '外套'], [1, 'vase', ['face', 'base', 'case'], '花瓶'], [1, 'face', ['vase', 'fan', 'fish'], '臉'],
  [1, 'zero', ['hero', 'zoo', 'seven'], '零'], [1, 'zoo', ['two', 'zero', 'shoe'], '動物園'], [0, 'game', ['came', 'gate', 'gum'], '遊戲'], [0, 'cow', ['how', 'cap', 'now'], '乳牛'],
  [0, 'soup', ['zoo', 'sock', 'sun'], '湯'], [0, 'sock', ['rock', 'sack', 'sick'], '襪子'], [0, 'five', ['vine', 'fine', 'fire'], '五'], [0, 'gold', ['cold', 'goat', 'old'], '金子'],
  [0, 'cold', ['gold', 'coat', 'cow'], '冷的'], [0, 'girl', ['curl', 'game', 'goat'], '女孩']];
/* ════ 📸 聽句 找照片 ════ [sim, 英文, 正解圖, [錯圖 2], 中文] */
const X3 = [
  [1, "Where's your dad? He's in the bedroom.", 'dad@bedroom', ['dad@bathroom', 'mom@bedroom'], '你的 爸爸 在 哪裡？他 在 臥室。'],
  [1, "Where's Grandma? She's in the living room.", 'grandma@living', ['grandpa@living', 'grandma@kitchen'], '奶奶 在 哪裡？她 在 客廳。'],
  [0, "Where are you, Kyle? I'm in the kitchen.", 'boy@kitchen', ['boy@dining', 'girl@kitchen'], 'Kyle，你 在 哪裡？我 在 廚房。'],
  [0, "Where's Fiona? She's in the living room.", 'girl@living', ['girl@bathroom', 'boy@living'], 'Fiona 在 哪裡？她 在 客廳。'],
  [0, "Where's your grandpa? He's in the dining room.", 'grandpa@dining', ['grandma@dining', 'grandpa@bedroom'], '你的 爺爺 在 哪裡？他 在 飯廳。'],
  [0, "Where's your sister? She's in the kitchen.", 'sister@kitchen', ['brother@kitchen', 'sister@living'], '你的 姊姊 在 哪裡？她 在 廚房。'],
  [0, "Where's your brother? He's in the dining room.", 'brother@dining', ['brother@bathroom', 'sister@dining'], '你的 哥哥 在 哪裡？他 在 飯廳。'],
  [1, 'Do you have a rabbit? Yes, I do.', 'me#rabbit', ['me#bird', 'me#turtle'], '你 養 兔子 嗎？是的，我 有。'],
  [1, "Do you have a dog? No, I don't. I have a bird.", 'me#bird', ['me#dog', 'me#cat'], '你 養 狗 嗎？不，我 沒有。我 養 鳥。'],
  [0, "Look! It's a bat.", 'h:bat', ['h:ghost', 'h:spider'], '看！它 是 一隻 蝙蝠。'],
  [0, "Happy Halloween! I'm a ghost.", 'h:ghost', ['h:bat', 'h:lantern'], '萬聖節 快樂！我 是 一個 鬼。'],
  [0, "This is my jack-o'-lantern.", 'h:lantern', ['h:ghost', 'h:spider'], '這 是 我的 南瓜燈。'],
  [0, 'Oh! A spider!', 'h:spider', ['h:bat', 'h:lantern'], '噢！一隻 蜘蛛！']];
/* ════ 💬 聊天室 接話 ════ [sim, 'A'（A 說 ➜ 選 B 的 回答）／'B'（B 回答 ➜ 選 A 問 了 什麼）, 那一句, [正解, 錯, 錯], 中文] */
const X6 = [
  [1, 'A', 'Where are you, Olivia?', ["I'm in the living room.", "I'm in the living.", "She's in the living room."], 'Olivia，你 在 哪裡？➜ 我 在 客廳。'],
  [1, 'A', "Where's your mom?", ["She's in the kitchen.", "He's in the kitchen.", "She's a kitchen."], '你的 媽媽 在 哪裡？➜ 她 在 廚房。'],
  [1, 'A', 'Do you have a rabbit?', ['Yes, I do.', 'Yes, I am.', 'Yes, I have.'], '你 養 兔子 嗎？➜ 是的，我 有。'],
  [0, 'A', 'Do you have a turtle?', ["No, I don't. I have a cat.", 'No, I do. I have a cat.', "No, I'm not. I have a cat."], '你 養 烏龜 嗎？➜ 不，我 沒有。我 養 貓。'],
  [1, 'A', 'Please help yourself, Brian.', ['Thank you.', 'Good afternoon.', 'Come in, please.'], 'Brian，請 自便。➜ 謝謝 你。'],
  [0, 'A', 'Welcome! Come in, please.', ['Thank you.', "You're welcome.", 'Please help yourself.'], '歡迎！請 進。➜ 謝謝 你。'],
  [0, 'A', 'Good afternoon, Simon.', ['Good afternoon, Hannah.', 'Good morning, Hannah.', 'Good job, Hannah.'], '午安，Simon。➜ 午安，Hannah。'],
  [0, 'A', 'Trick or treat!', ['Happy Halloween!', 'Merry Christmas!', 'Good afternoon!'], '不給糖 就 搗蛋！➜ 萬聖節 快樂！'],
  [1, 'B', "He's in the bathroom.", ["Where's your brother?", "Who's your brother?", 'Where are you?'], '你的 哥哥 在 哪裡？➜ 他 在 浴室。'],
  [0, 'B', 'Yes, I do. I have a fish.', ['Do you have a fish?', 'Are you a fish?', "Where's the fish?"], '你 養 魚 嗎？➜ 是的，我 有。我 養 魚。'],
  [0, 'B', "I'm in the dining room.", ['Where are you?', "Where's your dad?", "What's your name?"], '你 在 哪裡？➜ 我 在 飯廳。'],
  [0, 'A', "You're a cool robot!", ['Thank you!', "I'm sorry.", 'Yes, I do.'], '你 是 一個 超酷 的 機器人！➜ 謝謝 你！'],
  [0, 'A', "Let's go trick-or-treating!", ["OK! Let's go!", "No, I don't.", 'Yes, she is.'], '我們 去 要 糖果 吧！➜ 好！走 吧！']];
/* ════ ✍️ 拼字 救援：看 圖 ➜ 點 中間 的 字母（頭、尾 給 了）════ [sim, 字, 圖, 中文] */
const X7 = [[1, 'kitchen', '🍳', '廚房'], [1, 'bedroom', '🛏️', '臥室'], [1, 'bathroom', '🛁', '浴室'], [1, 'turtle', '🐢', '烏龜'], [1, 'rabbit', '🐰', '兔子'],
  [1, 'bird', '🐦', '鳥'], [0, 'ghost', '👻', '鬼'], [0, 'spider', '🕷️', '蜘蛛'], [0, 'robot', '🤖', '機器人'], [0, 'where', '❓', '哪裡'], [0, 'have', '🤲', '有'], [0, 'afternoon', '🌤️', '下午'],
  /* 第六十六次（老師 5-(2) A）：拼字 只 考 Lesson 3、4 Words */ [0, 'cat', '🐱', '貓'], [0, 'dog', '🐶', '狗'], [0, 'fish', '🐟', '魚']];
/* 拼字 的 顏色：母音 紅、不發音 灰（照 phonics/_book.js 的 拆法；沒有 ＝ 母音 紅）*/
const LC = { kitchen: '-v-s-v-', bedroom: '-v--vv-', bathroom: '-v---vv-', turtle: '-v--sv', rabbit: '-v-sv-', bird: '-v--', ghost: '-sv--', spider: '--v-v-', robot: '-v-v-', where: '-s-vs', have: '-v-s', afternoon: 'v--v--vv-', cat: '-v-', dog: '-v-', fish: '-v--' };
/* ════ 🕵️ 短文 偵探：兩篇 新 對話 ════ */
const PAS = {
  fhouse: { title: 'My House', sp: ['Olivia', 'Ethan', 'Olivia', 'Ethan', 'Olivia', 'Ethan'],
    t: ['Welcome to my house, Ethan!', 'Thank you, Olivia. Wow! Your house is big.', "Where's your dad?", "Oh, I'm sorry. Ethan, where's your dad?", "He's in the kitchen.", "Do you have a cat?"],
    z: [] },
  fparty: { title: 'Halloween Night', sp: ['Kyle', 'Hannah', 'Kyle', 'Hannah', 'Kyle', 'Hannah'],
    t: ['Happy Halloween, Hannah!', "Happy Halloween, Kyle! You're a cool ghost.", "Thank you. Where's your sister?", "She's in the living room. She's a spider!", "Let's go trick-or-treating!", "OK! Let's go!"],
    z: ['萬聖節 快樂，Hannah！', '萬聖節 快樂，Kyle！你 是 一個 超酷 的 鬼。', '謝謝 你。你的 姊姊 在 哪裡？', '她 在 客廳。她 是 一隻 蜘蛛！', '我們 去 要 糖果 吧！', '好！走 吧！'] } };
/* My House 重寫：一個 人 問、一個 人 答（不要 自己 問 自己）*/
PAS.fhouse = { title: 'My House', sp: ['Olivia', 'Ethan', 'Ethan', 'Olivia', 'Ethan', 'Olivia'],
  t: ['Welcome to my house, Ethan!', 'Thank you, Olivia. Wow! Your house is big.', "Where's your dad?", "He's in the kitchen. It's tea time!", 'Do you have a cat?', "No, I don't. I have a turtle. It's in the bathroom."],
  z: ['歡迎 來 我 家，Ethan！', '謝謝 你，Olivia。哇！你的 房子 好 大。', '你的 爸爸 在 哪裡？', '他 在 廚房。下午茶 時間 到 了！', '你 養 貓 嗎？', '不，我 沒有。我 養 烏龜。牠 在 浴室。'] };
const X8 = [
  [1, 'fhouse', "Olivia's dad is in the ___.", ['kitchen', 'bathroom', 'bedroom'], 3],
  [1, 'fhouse', 'Olivia has a ___.', ['turtle', 'cat', 'dog'], 5],
  [0, 'fhouse', 'The turtle is in the ___.', ['bathroom', 'kitchen', 'living room'], 5],
  [0, 'fhouse', 'Ethan: Do you have a cat?　Olivia: ___', ["No, I don't.", 'Yes, I do.', "No, I'm not."], 5],
  [0, 'fhouse', "Olivia's house is ___.", ['big', 'old', 'sad'], 1],
  [0, 'fparty', 'Kyle is a ___.', ['ghost', 'bat', 'spider'], 1],
  [1, 'fparty', "Hannah's sister is in the ___.", ['living room', 'bedroom', 'kitchen'], 3],
  [0, 'fparty', "Hannah's sister is a ___.", ['spider', 'ghost', 'bat'], 3],
  [0, 'fparty', 'Kyle: ___　Hannah: OK! Let\'s go!', ["Let's go trick-or-treating!", 'Happy Halloween!', "Where's your sister?"], 4],
  [0, 'fparty', 'Hannah: ___ Kyle!', ['Happy Halloween,', 'Merry Christmas,', 'Good afternoon,'], 1]];
/* ════ 🧩 對話 工廠：從 字庫 選 一個 字 填 空格 ════ [sim, 句子, [正解, 錯 3], 圖, 中文] */
const X10 = [
  [1, "A: Where ___ you? B: I'm in the bedroom.", ['are', 'is', 'am', 'do'], '', '你 在 哪裡？我 在 臥室。'],
  [1, "A: ___ your mom? B: She's in the kitchen.", ["Where's", "Who's", "What's", 'Where'], '', '你的 媽媽 在 哪裡？她 在 廚房。'],
  [1, "A: Do you have a turtle? B: No, I ___. I have a fish.", ["don't", 'do', 'am', "isn't"], '', '你 養 烏龜 嗎？不，我 沒有。我 養 魚。'],
  [0, 'A: Do you ___ a rabbit? B: Yes, I do.', ['have', 'has', 'are', 'do'], 'me#rabbit', '你 養 兔子 嗎？是的，我 有。'],
  [0, "A: Where's Simon? B: ___ in the dining room.", ["He's", 'His', "She's", 'He'], '', 'Simon 在 哪裡？他 在 飯廳。'],
  [0, "A: Where's Vivian? B: She's in the ___.", ['bathroom', 'bath', 'room', 'bathrooms'], 'girl@bathroom', 'Vivian 在 哪裡？她 在 浴室。'],
  [0, "It's tea ___. Please help yourself.", ['time', 'tree', 'ten', 'tea'], '', '下午茶 時間 到 了。請 自便。'],
  [0, 'Please help ___.', ['yourself', 'your', 'you', 'me'], '', '請 自便。'],
  [1, "A: Do you have a bird? B: Yes, I ___. It's in my bedroom.", ['do', 'have', 'am', 'does'], 'me#bird', '你 養 鳥 嗎？是的，我 有。牠 在 我的 臥室。'],
  [0, 'Happy ___!', ['Halloween', 'Christmas', 'afternoon', 'time'], 'h:lantern', '萬聖節 快樂！'],
  [0, 'Trick or ___!', ['treat', 'tree', 'three', 'tea'], 'h:ghost', '不給糖 就 搗蛋！'],
  [0, 'A: Good ___. B: Good afternoon.', ['afternoon', 'morning', 'job', 'time'], '', '午安。午安。'],
  [0, 'Welcome! Come ___, please.', ['in', 'on', 'up', 'at'], '', '歡迎！請 進。'],
  [1, "A: Where ___ you? B: I'm in the kitchen.", ['are', 'is', 'am', 'do'], '', '你 在 哪裡？我 在 廚房。']];
/* ════ ✅ 是不是 快問快答：看 圖 ➜ 選 對 的 回答 ════ [sim, 圖, 問句, 正解, 中文] */
const YN = { do: ['Yes, I do.', "No, I don't.", 'Yes, I am.', "No, I'm not."], he: ['Yes, he is.', "No, he isn't.", 'Yes, she is.', "No, she isn't."], she: ['Yes, she is.', "No, she isn't.", 'Yes, he is.', "No, he isn't."] };
const X11 = [
  [1, 'me#turtle', 'Do you have a turtle?', 'Yes, I do.', '你 養 烏龜 嗎？是的，我 有。'],
  [1, 'me#cat', 'Do you have a dog?', "No, I don't.", '你 養 狗 嗎？不，我 沒有。'],
  [0, 'me#bird', 'Do you have a bird?', 'Yes, I do.', '你 養 鳥 嗎？是的，我 有。'],
  [0, 'mom@kitchen', 'Is your mom in the kitchen?', 'Yes, she is.', '你的 媽媽 在 廚房 嗎？是的，她 在。'],
  [0, 'dad@bathroom', 'Is your dad in the bedroom?', "No, he isn't.", '你的 爸爸 在 臥室 嗎？不，他 不在。'],
  [0, 'grandma@living', 'Is your grandma in the living room?', 'Yes, she is.', '你的 奶奶 在 客廳 嗎？是的，她 在。'],
  [0, 'grandpa@dining', 'Is your grandpa in the kitchen?', "No, he isn't.", '你的 爺爺 在 廚房 嗎？不，他 不在。'],
  [0, 'me#rabbit', 'Do you have a cat?', "No, I don't.", '你 養 貓 嗎？不，我 沒有。'],
  [0, 'me#dog', 'Do you have a dog?', 'Yes, I do.', '你 養 狗 嗎？是的，我 有。'],
  [0, 'sister@bedroom', 'Is your sister in the bedroom?', 'Yes, she is.', '你的 姊姊 在 臥室 嗎？是的，她 在。'],
  [0, 'brother@kitchen', 'Is your brother in the bathroom?', "No, he isn't.", '你的 哥哥 在 浴室 嗎？不，他 不在。'],
  [0, 'me#fish', 'Do you have a turtle?', "No, I don't.", '你 養 烏龜 嗎？不，我 沒有。']]
  .map(([s, p, q, a, z]) => { const k = /^Do /.test(q) ? 'do' : /\b(dad|grandpa|brother)\b/.test(q) ? 'he' : 'she'; return [s, p, q, [a].concat(YN[k].filter(x => x !== a)), z]; });
/* ════ 🪤 陷阱 偵測器：三個 答案，兩個 是 陷阱 ════ [sim, 句子, [正解, 陷阱, 陷阱], 整句 中文, 💡] */
const X12 = [
  [1, "___ is your dad? He's in the living room.", ['Where', 'Who', 'What'], '你的 爸爸 在 哪裡？他 在 客廳。', '問「在 哪裡」用 Where'],
  [1, "Do you have a bird? No, I ___.", ["don't", 'do', 'am'], '你 養 鳥 嗎？不，我 沒有。', 'No ➜ don’t'],
  [0, "She's in ___ kitchen.", ['the', 'a', 'an'], '她 在 廚房。', '在 某 一個 房間 ➜ in the ___'],
  [0, 'Where ___ you?', ['are', 'is', 'am'], '你 在 哪裡？', 'you ➜ are'],
  [0, "He's in the ___.", ['bedroom', 'bed', 'room'], '他 在 臥室。', 'bedroom ＝ 臥室（bed 床 ＋ room 房間）'],
  [0, 'I have ___ turtle.', ['a', 'an', 'the'], '我 養 一隻 烏龜。', '一隻 ➜ a turtle'],
  [0, 'Do you ___ a cat?', ['have', 'has', 'are'], '你 養 貓 嗎？', 'Do you ➜ have'],
  [1, 'Do you have a fish? Yes, I ___.', ['do', 'does', 'am'], '你 養 魚 嗎？是的，我 有。', 'Do you have …? ➜ Yes, I do.'],
  [0, 'Happy ___!', ['Halloween', 'Halloweens', 'halloween'], '萬聖節 快樂！', '節日 的 名字：第一個 字母 大寫'],
  [0, "It's ___ time.", ['tea', 'tee', 'ten'], '下午茶 時間 到 了。', 'tea ＝ 茶'],
  [0, "___ the cat? It's in the bedroom.", ["Where's", "Who's", "What's"], '貓 在 哪裡？牠 在 臥室。', '問 在 哪裡 ➜ Where’s'],
  [0, "You're a cool ___.", ['robot', 'rabbit', 'room'], '你 是 一個 超酷 的 機器人。', 'robot ＝ 機器人']];

/* ── 期末 的 關卡（順序 ＝ 闖關 順序；🔓 解碼 永遠 第 1 關）── */
const GM = [
  { id: 'm1', ic: '🎈', nm: '字首音 氣球', how: '聽 一個 字，射破 它 第一個 字母 的 氣球。', sec: 'lis', t: 12 },
  { id: 'm2', ic: '👯', nm: '聲音 雙胞胎', how: '聽 兩個 字：第一個 音 一樣 ⭕，不一樣 ❌。', sec: 'lis', t: 12 },
  { id: 'm5', ic: '🎯', nm: '單字 神射手', how: '聽 一個 字，射中 那一個 字（只 差 一個 音！）。', sec: 'lis', t: 12 },
  { id: 'm3', ic: '📸', nm: '聽句 找照片', how: '聽 一段 話，點 對 的 那一張 圖。', sec: 'lis', t: 20 },
  { id: 'm6', ic: '💬', nm: '聊天室 接話', how: '看 聊天 訊息，選 最對 的 那一句。', sec: 'read', t: 18 },
  { id: 'm8', ic: '🕵️', nm: '短文 偵探', how: '讀 短文 找 證據，回答 問題。', sec: 'read', t: 25 },
  { id: 'm11', ic: '✅', nm: '是不是 快問快答', how: '看 圖，選 對 的 回答。', sec: 'read', t: 15 },
  { id: 'm7', ic: '✍️', nm: '拼字 救援', how: '看 圖，照 順序 點 字母，把 單字 救回來。', sec: 'write', t: 25 },
  { id: 'm10', ic: '🧩', nm: '對話 工廠', how: '從 字庫 選 一個 字，填進 對話 的 空格。', sec: 'write', t: 18 },
  { id: 'm12', ic: '🪤', nm: '陷阱 偵測器', how: '三個 答案，兩個 是 陷阱，找出 對 的！', sec: 'write', t: 15 }];

/* 逐字 中文（答錯頁）*/
const GL = { where: '哪裡', bathroom: '浴室', bedroom: '臥室', kitchen: '廚房', dining: '用餐', living: '生活', room: '房間', bird: '鳥', rabbit: '兔子', turtle: '烏龜', cat: '貓',
  dog: '狗', fish: '魚', do: '有', "don't": '沒有', welcome: '歡迎', tea: '茶', time: '時間', help: '幫忙', yourself: '你自己', afternoon: '下午', bat: '蝙蝠', ghost: '鬼',
  spider: '蜘蛛', trick: '搗蛋', or: '或', treat: '糖果', halloween: '萬聖節', happy: '快樂的', cool: '超酷的', robot: '機器人', it: '它', "it's": '它是', oh: '噢', house: '房子',
  big: '大的', wow: '哇', and: '和', gum: '口香糖', cap: '帽子', vet: '獸醫', sun: '太陽', gas: '瓦斯', fox: '狐狸', cop: '警察', van: '廂型車', zip: '拉鍊', sit: '坐下',
  girl: '女孩', five: '五', zebra: '斑馬', vest: '背心', six: '六', gap: '間隙', cut: '切', fan: '電風扇', vat: '大桶', fat: '胖的', gut: '腸道', fest: '節日', sip: '啜飲',
  zag: '急轉', zit: '痘痘', sack: '麻布袋', "jack-o'-lantern": '南瓜燈', 'trick-or-treating': '要糖果', has: '有', does: '有', go: '去', merry: '快樂的', christmas: '耶誕節',
  morning: '早上', job: '工作', goat: '山羊', coat: '外套', boat: '船', gate: '大門', cow: '乳牛', vase: '花瓶', base: '底座', case: '盒子', face: '臉', farm: '農場', zero: '零', hero: '英雄', zoo: '動物園', two: '二', shoe: '鞋子', soup: '湯', game: '遊戲', came: '來了', how: '怎麼', now: '現在', sock: '襪子', rock: '石頭', sick: '生病的', vine: '藤蔓', fine: '很好的', fire: '火', gold: '金子', cold: '冷的', curl: '捲髮', cake: '蛋糕', violin: '小提琴', seven: '七', fish: '魚', sorry: '對不起', at: '在', ok: '好', yes: '是的', no: '不', sad: '難過的', old: '老的', look: '看', the: '', a: '一個' };

/* 第六十六次：退休 的 題目（off：不 再 出，題號 不 變）＝ 課本 Phonics Fun、考卷 唸 過 的 字（聽力 題）、不是 Lesson 3、4 Words 的 拼字 */
const PHW = ['gap', 'cap', 'gut', 'cut', 'gum', 'cat', 'gas', 'cop', 'van', 'fan', 'vest', 'fest', 'vat', 'fat', 'vet', 'fox', 'zip', 'sip', 'zack', 'sack', 'zit', 'sit', 'zag', 'sun', 'bat'];
const SPELL = ['bathroom', 'bedroom', 'kitchen', 'dining room', 'living room', 'where', 'bird', 'rabbit', 'turtle', 'cat', 'dog', 'fish'];
const OFFQ = { m1: r => PHW.indexOf(r[1]) >= 0, m2: r => PHW.indexOf(r[1]) >= 0 || PHW.indexOf(r[2]) >= 0, m5: r => PHW.indexOf(r[1]) >= 0, m7: r => SPELL.indexOf(r[1]) < 0, m10: r => r[1] === "A: Where ___ you? B: I'm in the bedroom." };
/* ── build 檢查 ── */
const err = [];
const ALL = { dc: DC, m1: X1, m2: X2, m5: X5, m3: X3, m6: X6, m7: X7, m8: X8, m10: X10, m11: X11, m12: X12 };
Object.keys(ALL).forEach(id => { if (ALL[id].length < 8) err.push('四年級 期末 ' + id + ' 題庫 不到 8 題'); const s = JSON.stringify(ALL[id]); if (BAN.test(s)) err.push('四年級 期末 ' + id + ' 用了 考卷／課本 的 人名 ' + s.match(BAN)[0]); });
Object.keys(PAS).forEach(k => { const p = PAS[k]; if (p.t.length !== p.z.length || p.t.length !== p.sp.length) err.push('短文 ' + k + ' 行數 對不上'); if (BAN.test(JSON.stringify(p))) err.push('短文 ' + k + ' 用了 考卷 的 人名'); });
X7.forEach(r => { if (!LC[r[1]] || LC[r[1]].length !== r[1].length) err.push('拼字 救援 顏色 對不上：' + r[1]); });
DC.forEach(q => { if (!q.t.every(p => p[1])) err.push('四年級 解碼 有 字 沒有 中文：' + q.en); if (q.x.some(x => q.t.some(p => p[1] === x))) err.push('四年級 解碼 錯 方塊 跟 答案 一樣：' + q.en); });
[X6, X10, X12].forEach(L => L.forEach(r => { const o = r[3] || r[2]; if (Array.isArray(o) && new Set(o).size !== o.length) err.push('選項 重複：' + JSON.stringify(o)); }));

module.exports = { OFFQ, PHW, SPELL, N65: { dc: 22, m1: 16, m2: 16, m5: 16, m3: 13, m6: 13, m8: 10, m11: 12, m7: 12, m10: 13, m12: 12 }, BOYS, GIRLS, BAN, ROOM, PET, HAL, WHOX, DC, X1, X2, X3, X5, X6, X7, X8, X10, X11, X12, LC, PAS, GM, GL, err };
