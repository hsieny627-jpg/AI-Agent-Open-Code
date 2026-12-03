/* midterm/_fin_rva.js — 🏁 四年級 期末 25 題 闖關：每 一關 前面 的 🎬 秒懂 複習 動畫（2026-11-26 第六十五次）
 * 規格 ＝ g3mid/CLAUDE.md「🔒 永久原則 6」；格式 ＝ g3mid/_rva_lib.js 最上面。考卷 的 人名（BAN）不 用；句子、形式 都 跟 考卷 不一樣。 */
const D = require('./_data.js'), F = D.FIN4;
const GL = Object.assign({}, D.GL, { g: '小寫', c: '小寫', v: '小寫', f: '小寫', z: '小寫', s: '小寫', j: '小寫', w: '小寫', x: '小寫', same: '一樣', different: '不一樣',
  'jack-o’-lantern': '南瓜燈', "jack-o'-lantern": '南瓜燈', 'trick-or-treating': '要糖果', kitchen: '廚房', bedroom: '臥室', bathroom: '浴室', in: '在', the: '這間', 'it’s': '它是', not: '不', bath: '洗澡' });
const PH = { 'living room': '客廳', 'dining room': '飯廳', 'tea time': '下午茶時間', 'help yourself': '自便', 'come in': '進來', 'trick or treat': '不給糖就搗蛋', 'good afternoon': '午安' };
const ANI = [
/* 🔓 句子 解碼：哪裡、在、養、萬聖節 */
{ id: 'dc', ic: '🔓', nm: '句子 解碼', sc: [
  { h: '問 在 哪裡', pic: '❓', en: 'Where are you?', z: '你 在 哪裡？', n: '英文 Where（哪裡）在 最 前面；中文「哪裡」在 後面' },
  { h: '縮寫：Where is ＝ Where’s', pic: '✂️', en: 'Where is', en2: "Where's", z: 'Where is ＝ Where’s', n: '’s ＝ is（i 不見了，換成 ’）' },
  { h: '在 某 一間', pic: '🍳', en: "She's in the kitchen.", z: '她 在 廚房。', n: 'in the ___ ＝ 在 ___（裡面）' },
  { h: '問 養 什麼', pic: '🐶', en: 'Do you have a dog?', z: '你 養 狗 嗎？', n: 'Do 在 最 前面 ＝ 問句；中文「嗎」在 最 後面' },
  { h: '縮寫：do not ＝ don’t', pic: '🚫', en: 'do not', en2: "don't", z: 'do not ＝ don’t（沒有）', n: 'o 不見了，換成 ’' },
  { h: '萬聖節', pic: '🎃', en: 'Happy Halloween!', z: '萬聖節 快樂！', n: '英文 Happy（快樂的）在 前面；中文「快樂」在 後面' }],
 qz: [
  { at: 0, ty: 'dec', en: 'Where are you?', x: ['誰', '我'], z: '你 在 哪裡？', why: 'Where ＝ 哪裡' },
  { at: 2, ty: 'dec', en: "He's in the bedroom.", x: ['她', '浴室'], z: '他 在 臥室。', why: 'bedroom ＝ 臥室；bathroom ＝ 浴室' },
  { at: 3, ty: 'dec', en: 'Do you have a cat?', x: ['狗', '我'], z: '你 養 貓 嗎？', why: 'Do you have …? ＝ 你 養 … 嗎？' },
  { at: 1, ty: 'mc', q: "Where's ＝ ?", o: ['Where is', 'Where are', 'Who is', 'Where am'], en: "Where's your dad?", z: '你的 爸爸 在 哪裡？', why: 'Where’s ＝ Where is' },
  { at: 4, ty: 'mc', q: "don't ＝ ?", o: ['do not', 'does not', 'is not', 'am not'], en: "No, I don't.", z: '不，我 沒有。', why: 'don’t ＝ do not' },
  { at: 3, ty: 'ord', w: ['Do', 'you', 'have', 'a', 'dog?'], en: 'Do you have a dog?', z: '你 養 狗 嗎？', why: '問句：Do 在 最 前面' },
  { at: 5, ty: 'ord', w: ['Happy', 'Halloween!'], x: ['Merry'], en: 'Happy Halloween!', z: '萬聖節 快樂！', why: '萬聖節 快樂 ＝ Happy Halloween!' },
  { at: 2, ty: 'spot', w: ['She', 'is', 'on', 'the', 'kitchen.'], bad: 2, fix: 'in', en: 'She is in the kitchen.', z: '她 在 廚房。', why: '在 房間 裡面 ➜ in' },
  { at: 4, ty: 'tf', q: "No, I don't. ＝ No, I do not.", ok: true, en: 'No, I do not.', z: '不，我 沒有。', why: 'don’t ＝ do not' }] },
/* 🎈 字首音 氣球：g／c、v／f、z／s */
{ id: 'm1', ic: '🎈', nm: '字首音 氣球', sc: [
  { h: 'g 和 c', pic: '🍬', big: 'g', en: 'gum', z: '口香糖：第一個 字母 g', n: 'g 喉嚨 會 震動（ㄍ）；c 只 有 氣（ㄎ）' },
  { h: 'v 和 f', pic: '🚐', big: 'v', en: 'van', z: '廂型車：第一個 字母 v', n: '上 牙 輕 咬 下唇：v 喉嚨 震動；f 只 有 氣' },
  { h: 'z 和 s', pic: '🦓', big: 'z', en: 'zebra', z: '斑馬：第一個 字母 z', n: 'z 像 蜜蜂 嗡嗡（震動）；s 像 蛇 嘶嘶（沒 震動）' },
  { h: '摸 喉嚨', pic: '✋', big: 'c', en: 'cap', z: '帽子：第一個 字母 c', n: '手 放 喉嚨：震動 ＝ g v z；不 震動 ＝ c f s' }],
 qz: [
  { at: 0, ty: 'hear', s: 'girl', o: ['g', 'c', 'j', 'k'], en: 'girl', z: '女孩', why: 'girl ➜ g（喉嚨 震動）' },
  { at: 3, ty: 'hear', s: 'cat', o: ['c', 'g', 'j', 'v'], en: 'cat', z: '貓', why: 'cat ➜ c（只 有 氣）' },
  { at: 1, ty: 'hear', s: 'five', o: ['f', 'v', 'w', 'b'], en: 'five', z: '五', why: 'five ➜ f（只 有 氣）' },
  { at: 2, ty: 'hear', s: 'six', o: ['s', 'z', 'x', 'c'], en: 'six', z: '六', why: 'six ➜ s（嘶嘶）' },
  { at: 1, ty: 'hear2', s: 'vest', o: ['v', 'f', 'w', 'b'], p: ['🦺', '🦊', '☀️', '🐱'], en: 'vest', z: '背心', why: 'vest ➜ v' },
  { at: 2, ty: 'hear2', s: 'sun', o: ['s', 'z', 'x', 'c'], p: ['☀️', '🦓', '🚐', '🍬'], en: 'sun', z: '太陽', why: 'sun ➜ s' },
  { at: 3, ty: 'tf', s: 'gas', q: 'The first letter is c.', ok: false, en: 'gas', z: '瓦斯', why: 'gas 第一個 字母 是 g' },
  { at: 0, ty: 'ord', s: 'cop', w: ['c', 'o', 'p'], x: ['g'], en: 'cop', z: '警察', why: 'cop ➜ c' }] },
/* 👯 聲音 雙胞胎 */
{ id: 'm2', ic: '👯', nm: '聲音 雙胞胎', sc: [
  { h: '第一個 音 一樣', pic: '⭕', en: 'van, vest', z: 'van、vest：都 是 v', n: '只 聽 第一個 音' },
  { h: '第一個 音 不一樣', pic: '❌', en: 'van, fan', z: 'van 是 v、fan 是 f', n: '後面 一樣 也 沒 用，第一個 音 不一樣 ＝ ❌' },
  { h: 'z 和 s', pic: '❌', en: 'zip, sip', z: 'zip 是 z、sip 是 s', n: 'z 震動、s 不 震動' },
  { h: 'g 和 c', pic: '❌', en: 'gap, cap', z: 'gap 是 g、cap 是 c', n: 'g ㄍ、c ㄎ' }],
 qz: [
  { at: 0, ty: 'mc', q: 'gum, gas', o: ['⭕ Same', '❌ Different'].concat(['⭕ Same!', '❌ Different!']).slice(0, 2).concat(['🤔 Not sure', '🔁 Again']), en: 'gum gas', z: 'gum、gas：都 是 g', why: '第一個 音 都 是 g' },
  { at: 1, ty: 'mc', q: 'vat, fat', o: ['❌ Different', '⭕ Same', '🤔 Not sure', '🔁 Again'], en: 'vat fat', z: 'vat 是 v、fat 是 f', why: 'v 和 f 不一樣' },
  { at: 2, ty: 'mc', q: 'zit, sit', o: ['❌ Different', '⭕ Same', '🤔 Not sure', '🔁 Again'], en: 'zit sit', z: 'zit 是 z、sit 是 s', why: 'z 和 s 不一樣' },
  { at: 3, ty: 'tf', q: 'cap, cop ➜ Same', ok: true, en: 'cap cop', z: '都 是 c', why: '第一個 字母 都 是 c' },
  { at: 1, ty: 'tf', q: 'fan, van ➜ Same', ok: false, en: 'fan van', z: 'fan 是 f、van 是 v', why: '不一樣' },
  { at: 0, ty: 'hear', s: 'fox', o: ['f', 'v', 'w', 'b'], en: 'fox', z: '狐狸', why: 'fox ➜ f' },
  { at: 2, ty: 'hear', s: 'zag', o: ['z', 's', 'x', 'c'], en: 'zag', z: '急轉', why: 'zag ➜ z' },
  { at: 3, ty: 'ord', w: ['g', 'a', 'p'], x: ['c'], en: 'gap', z: '間隙', why: 'gap ➜ g' }] },
/* 🎯 單字 神射手 */
{ id: 'm5', ic: '🎯', nm: '單字 神射手', sc: [
  { h: '只 差 一個 音', pic: '🎯', en: 'van, fan, vat', z: '廂型車、電風扇、大桶', n: '先 聽 第一個 音，再 聽 最後 的 音' },
  { h: '最後 的 音', pic: '🎯', en: 'sip, sit', z: '啜飲、坐下', n: 'p 嘴巴 閉；t 舌頭 碰 牙齒 後面' },
  { h: '中間 的 母音', pic: '🎯', en: 'cap, cop, cut', z: '帽子、警察、切', n: 'a ㄝㄚ、o ㄚ、u ㄜ' }],
 qz: [
  { at: 0, ty: 'hear', s: 'fat', o: ['fat', 'vat', 'fan', 'van'], en: 'fat', z: '胖的', why: 'f ＋ a ＋ t' },
  { at: 1, ty: 'hear', s: 'sit', o: ['sit', 'sip', 'zit', 'sun'], en: 'sit', z: '坐下', why: '最後 是 t' },
  { at: 2, ty: 'hear', s: 'cut', o: ['cut', 'cat', 'cap', 'gut'], en: 'cut', z: '切', why: '中間 是 u（ㄜ）' },
  { at: 2, ty: 'hear', s: 'cop', o: ['cop', 'cap', 'cup', 'gas'], en: 'cop', z: '警察', why: '中間 是 o（ㄚ）' },
  { at: 0, ty: 'mc', q: 'v _ n', o: ['a', 'e', 'i', 'o'], en: 'van', z: '廂型車', why: 'van 中間 是 a' },
  { at: 1, ty: 'tf', s: 'sip', q: 'sip ＝ s i p', ok: true, en: 'sip', z: '啜飲', why: 's ➜ i ➜ p' },
  { at: 0, ty: 'ord', w: ['v', 'e', 't'], x: ['f'], en: 'vet', z: '獸醫', why: 'v ➜ e ➜ t' },
  { at: 2, ty: 'spot', w: ['g', 'u', 'p'], bad: 2, fix: 't', en: 'gut', z: '腸道', why: 'gut 最後 是 t' }] },
/* 📸 聽句 找照片 */
{ id: 'm3', ic: '📸', nm: '聽句 找照片', sc: [
  { h: '聽 是 誰', pic: '👩', en: "Where's your mom?", z: '你的 媽媽 在 哪裡？', n: '先 聽 是 誰（mom 媽媽）' },
  { h: '聽 在 哪裡', pic: '👩🍳', en: "She's in the kitchen.", z: '她 在 廚房。', n: '再 聽 房間（kitchen 廚房）' },
  { h: '五個 房間', pic: '🛁🛏️🍳🍽️🛋️', en: 'bathroom, bedroom, kitchen', z: '浴室、臥室、廚房', n: 'dining room 飯廳、living room 客廳' },
  { h: '聽 養 什麼', pic: '🙋🐦', en: "No, I don't. I have a bird.", v: 'm', z: '不，我 沒有。我 養 鳥。', n: 'No 後面 那一句 ＝ 真正 養 的' }],
 qz: [
  { at: 1, ty: 'hear', s: "Where's your dad? He's in the bathroom.", o: ['👨 dad · bathroom', '👨 dad · bedroom', '👩 mom · bathroom', '👴 grandpa · bathroom'], en: "Where's your dad? He's in the bathroom.", z: '你的 爸爸 在 哪裡？他 在 浴室。', why: 'dad ＋ bathroom' },
  { at: 2, ty: 'hear', s: "Where's Grandpa? He's in the living room.", o: ['👴 grandpa · living room', '👵 grandma · living room', '👴 grandpa · dining room', '👨 dad · living room'], en: "Where's Grandpa? He's in the living room.", z: '爺爺 在 哪裡？他 在 客廳。', why: 'grandpa ＋ living room' },
  { at: 3, ty: 'hear', s: "Do you have a fish? No, I don't. I have a cat.", o: ['🐱 cat', '🐟 fish', '🐶 dog', '🐰 rabbit'], en: "Do you have a fish? No, I don't. I have a cat.", z: '你 養 魚 嗎？不，我 沒有。我 養 貓。', why: 'No 後面：I have a cat.' },
  { at: 2, ty: 'mc', q: 'bedroom ➜ ?', o: ['🛏️', '🛁', '🍳', '🛋️'], en: 'bedroom', z: '臥室', why: 'bed 床 ＋ room 房間' },
  { at: 2, ty: 'mc', q: 'dining room ➜ ?', o: ['🍽️', '🛋️', '🛏️', '🛁'], en: 'dining room', z: '飯廳', why: 'dining ＝ 吃飯' },
  { at: 0, ty: 'tf', s: "Where's your mom? She's in the bedroom.", q: 'Mom is in the kitchen.', ok: false, en: "She's in the bedroom.", z: '她 在 臥室。', why: '聽到 的 是 bedroom' },
  { at: 1, ty: 'dec', en: "He's in the kitchen.", x: ['她', '臥室'], z: '他 在 廚房。', why: 'kitchen ＝ 廚房' },
  { at: 3, ty: 'ord', w: ['I', 'have', 'a', 'bird.'], x: ['has'], en: 'I have a bird.', z: '我 養 鳥。', why: 'I ➜ have' }] },
/* 💬 聊天室 接話 */
{ id: 'm6', ic: '💬', nm: '聊天室 接話', sc: [
  { h: '問 在 哪裡 ➜ 說 房間', pic: '❓', en: 'Where are you?', en2: "I'm in the bedroom.", v2: 'm', z: '你 在 哪裡？我 在 臥室。', n: 'Where ➜ 回答 in the ___' },
  { h: 'Do you …? ➜ do／don’t', pic: '🐰', en: 'Do you have a rabbit?', en2: 'Yes, I do.', v2: 'm', z: '你 養 兔子 嗎？是的，我 有。', n: 'Do 問 ➜ do 答（不是 am）' },
  { h: '請 進、請 自便', pic: '🚪', en: 'Welcome! Come in, please.', en2: 'Thank you.', v2: 'm', z: '歡迎！請 進。謝謝 你。', n: '主人 說 請 ➜ 客人 說 Thank you.' },
  { h: '萬聖節', pic: '🎃', en: 'Trick or treat!', en2: 'Happy Halloween!', v2: 'm', z: '不給糖 就 搗蛋！萬聖節 快樂！', n: '萬聖節 ➜ Happy Halloween!' }],
 qz: [
  { at: 0, ty: 'mc', q: "Where's your brother?", o: ["He's in the kitchen.", "She's in the kitchen.", "He's a kitchen.", 'Yes, he is.'], en: "He's in the kitchen.", z: '他 在 廚房。', why: 'brother ➜ He；在 ➜ in the' },
  { at: 1, ty: 'mc', q: 'Do you have a cat?', o: ["No, I don't.", "No, I'm not.", 'No, I do.', "No, she isn't."], en: "No, I don't.", z: '不，我 沒有。', why: 'Do 問 ➜ don’t 答' },
  { at: 2, ty: 'mc', q: 'Please help yourself.', o: ['Thank you.', "You're welcome.", 'Good afternoon.', 'Come in.'], en: 'Thank you.', z: '謝謝 你。', why: '請 自便 ➜ 謝謝' },
  { at: 3, ty: 'mc', q: 'Happy Halloween!', o: ['Happy Halloween!', 'Merry Christmas!', 'Good afternoon!', 'Thank you!'], en: 'Happy Halloween!', z: '萬聖節 快樂！', why: '一樣 說 Happy Halloween!' },
  { at: 0, ty: 'tf', q: "Where are you? ➜ I'm in the bedroom.", ok: true, en: "I'm in the bedroom.", z: '我 在 臥室。', why: '問 哪裡 ➜ 說 房間' },
  { at: 1, ty: 'tf', q: 'Do you have a dog? ➜ Yes, I am.', ok: false, en: 'Yes, I do.', z: '是的，我 有。', why: 'Do 問 ➜ do 答' },
  { at: 1, ty: 'ord', w: ['Yes,', 'I', 'do.'], x: ['am'], en: 'Yes, I do.', z: '是的，我 有。', why: 'Yes ➜ I ➜ do' },
  { at: 2, ty: 'spot', w: ['Come', 'on,', 'please.'], bad: 1, fix: 'in,', en: 'Come in, please.', z: '請 進。', why: '請 進 ＝ Come in' }] },
/* 🕵️ 短文 偵探 */
{ id: 'm8', ic: '🕵️', nm: '短文 偵探', sc: [
  { h: '先 讀 再 答', pic: '🕵️', en: "Where's your dad? He's in the kitchen.", z: '你的 爸爸 在 哪裡？他 在 廚房。', n: '題目 問 什麼 ➜ 回 短文 找 那一句（證據）' },
  { h: '找 名字', pic: '🔎', en: "Olivia's dad", z: 'Olivia 的 爸爸', n: '名字 後面 的 ’s ＝「的」' },
  { h: 'No 後面 才 是 答案', pic: '🐢', en: "No, I don't. I have a turtle.", v: 'm', z: '不，我 沒有。我 養 烏龜。', n: '真正 養 的 在 No 後面' }],
 qz: [
  { at: 1, ty: 'mc', q: "Hannah's sister is in the living room. ➜ Who is in the living room?", o: ["Hannah's sister", 'Hannah', "Hannah's brother", "Hannah's mom"], en: "Hannah's sister is in the living room.", z: 'Hannah 的 姊姊 在 客廳。', why: 'Hannah’s sister ＝ Hannah 的 姊姊（’s ＝ 的）' },
  { at: 0, ty: 'mc', q: "Where's Grandma? She's in the bedroom. ➜ Grandma is in the ___.", o: ['bedroom', 'bathroom', 'kitchen', 'living room'], en: 'Grandma is in the bedroom.', z: '奶奶 在 臥室。', why: '證據：She’s in the bedroom.' },
  { at: 2, ty: 'mc', q: "No, I don't. I have a fish. ➜ I have a ___.", o: ['fish', 'cat', 'dog', 'bird'], en: 'I have a fish.', z: '我 養 魚。', why: 'No 後面：I have a fish.' },
  { at: 2, ty: 'tf', q: "Do you have a cat? No, I don't. ➜ I have a cat.", ok: false, en: "No, I don't.", z: '不，我 沒有。', why: 'don’t ＝ 沒有' },
  { at: 0, ty: 'tf', q: "He's in the living room. ➜ He is in the living room.", ok: true, en: 'He is in the living room.', z: '他 在 客廳。', why: 'He’s ＝ He is' },
  { at: 0, ty: 'ord', w: ['Where’s', 'your', 'dad?'], x: ['you'], en: "Where's your dad?", z: '你的 爸爸 在 哪裡？', why: 'Where’s ➜ your ➜ dad' },
  { at: 1, ty: 'dec', en: "Where's your sister?", x: ['我的', '誰'], z: '你的 姊姊 在 哪裡？', why: 'Where ＝ 哪裡' },
  { at: 2, ty: 'spot', w: ['I', 'has', 'a', 'turtle.'], bad: 1, fix: 'have', en: 'I have a turtle.', z: '我 養 烏龜。', why: 'I ➜ have' }] },
/* ✅ 是不是 快問快答 */
{ id: 'm11', ic: '✅', nm: '是不是 快問快答', sc: [
  { h: 'Do you …? ➜ do', pic: '🙋🐢', en: 'Do you have a turtle?', en2: 'Yes, I do.', v2: 'm', z: '你 養 烏龜 嗎？是的，我 有。', n: '圖 上 有 ➜ Yes, I do.' },
  { h: '沒有 ➜ don’t', pic: '🙋🐱', en: 'Do you have a dog?', en2: "No, I don't.", v2: 'm', z: '你 養 狗 嗎？不，我 沒有。', n: '圖 上 是 貓 ➜ No, I don’t.' },
  { h: 'Is she …? ➜ she is', pic: '👩🍳', en: 'Is your mom in the kitchen?', en2: 'Yes, she is.', v2: 'm', z: '你的 媽媽 在 廚房 嗎？是的，她 在。', n: 'Is 問 ➜ is 答；媽媽 ➜ she' }],
 qz: [
  { at: 0, ty: 'mc', q: 'Do you have a bird?', o: ['Yes, I do.', 'Yes, I am.', 'Yes, I is.', 'Yes, I have.'], en: 'Yes, I do.', z: '是的，我 有。', why: 'Do ➜ do' },
  { at: 1, ty: 'mc', q: 'Do you have a rabbit?', o: ["No, I don't.", "No, I'm not.", "No, I isn't.", 'No, I do.'], en: "No, I don't.", z: '不，我 沒有。', why: 'No ➜ don’t' },
  { at: 2, ty: 'mc', q: 'Is your dad in the bathroom?', o: ['Yes, he is.', 'Yes, she is.', 'Yes, I do.', "Yes, he's."], en: 'Yes, he is.', z: '是的，他 在。', why: '爸爸 ➜ he；句子 最後 不 縮寫' },
  { at: 2, ty: 'mc', q: 'Is your sister in the bedroom?', o: ["No, she isn't.", "No, he isn't.", "No, I don't.", 'No, she is.'], en: "No, she isn't.", z: '不，她 不在。', why: '姊姊 ➜ she；No ➜ isn’t' },
  { at: 0, ty: 'tf', q: 'Do you have a fish? ➜ Yes, I do.', ok: true, en: 'Yes, I do.', z: '是的，我 有。', why: 'Do ➜ do' },
  { at: 2, ty: 'tf', q: 'Is your grandma in the kitchen? ➜ Yes, he is.', ok: false, en: 'Yes, she is.', z: '是的，她 在。', why: '奶奶 ➜ she' },
  { at: 1, ty: 'ord', w: ['No,', 'I', 'don’t.'], x: ['isn’t.'], en: "No, I don't.", z: '不，我 沒有。', why: 'No ➜ I ➜ don’t' },
  { at: 2, ty: 'spot', w: ['Yes,', 'he', 'is.'], bad: 1, fix: 'she', en: 'Yes, she is.', z: '是的，她 在。', why: '媽媽 ➜ she（圖 是 媽媽）' }] },
/* ✍️ 拼字 救援 */
{ id: 'm7', ic: '✍️', nm: '拼字 救援', sc: [
  { h: '房間 的 字', pic: '🍳', en: 'kitchen', z: '廚房', n: 'k i t ch e n：t 不 發音（灰色）' },
  { h: '兩個 字 黏 起來', pic: '🛏️', en: 'bedroom', z: '臥室', n: 'bed（床）＋ room（房間）' },
  { h: '寵物 的 字', pic: '🐢', en: 'turtle', z: '烏龜', n: 'tur ＋ tle：ur ＝ ㄜㄦ' },
  { h: '寵物 的 字', pic: '🐟', en: 'fish', z: '魚', n: 'f ➜ i ➜ sh：s ＋ h 合起來 一個 聲音' }],
 qz: [
  { at: 0, ty: 'mc', q: 'ki_chen', o: ['t', 'd', 'c', 'k'], en: 'kitchen', z: '廚房', why: 'kitchen 有 一個 不 發音 的 t' },
  { at: 1, ty: 'mc', q: 'bed_oom', o: ['r', 'l', 'w', 'n'], en: 'bedroom', z: '臥室', why: 'bed ＋ room' },
  { at: 2, ty: 'mc', q: 't_rtle', o: ['u', 'a', 'e', 'i'], en: 'turtle', z: '烏龜', why: 'tur ＝ t u r' },
  { at: 3, ty: 'mc', q: 'fi_h', o: ['s', 'c', 'z', 'x'], en: 'fish', z: '魚', why: 'fish ＝ f i sh' },
  { at: 1, ty: 'ord', w: ['b', 'a', 't', 'h'], x: ['d'], en: 'bath', z: '洗澡', why: 'bath ＋ room ＝ bathroom' },
  { at: 2, ty: 'ord', w: ['r', 'a', 'b', 'b', 'i', 't'], en: 'rabbit', z: '兔子', why: 'rabbit 兩個 b' },
  { at: 0, ty: 'spot', w: ['b', 'i', 'r', 'b'], bad: 3, fix: 'd', en: 'bird', z: '鳥', why: 'bird 最後 是 d' },
  { at: 3, ty: 'tf', q: 'fish ＝ f i s h', ok: true, en: 'fish', z: '魚', why: 'f i s h' }] },
/* 🧩 對話 工廠 */
{ id: 'm10', ic: '🧩', nm: '對話 工廠', sc: [
  { h: 'you ➜ are', pic: '👉', en: 'Where are you?', z: '你 在 哪裡？', n: 'you 配 are' },
  { h: 'He、She ➜ ’s', pic: '👦', en: "He's in the dining room.", v: 'm', z: '他 在 飯廳。', n: 'He’s ＝ He is；His ＝ 他的' },
  { h: 'Do ➜ have', pic: '🐦', en: 'Do you have a bird?', z: '你 養 鳥 嗎？', n: 'Do you 後面 ＝ have' },
  { h: '午茶 時間', pic: '🫖', en: "It's tea time. Please help yourself.", z: '下午茶 時間 到 了。請 自便。', n: 'help yourself ＝ 自己 拿、別 客氣' }],
 qz: [
  { at: 0, ty: 'mc', q: 'Where ___ you?', o: ['are', 'is', 'am', 'do'], en: 'Where are you?', z: '你 在 哪裡？', why: 'you ➜ are' },
  { at: 1, ty: 'mc', q: "___ in the kitchen.", o: ["She's", 'Her', 'She', 'His'], en: "She's in the kitchen.", z: '她 在 廚房。', why: 'She’s ＝ She is' },
  { at: 2, ty: 'mc', q: 'Do you ___ a fish?', o: ['have', 'has', 'are', 'is'], en: 'Do you have a fish?', z: '你 養 魚 嗎？', why: 'Do you ➜ have' },
  { at: 3, ty: 'mc', q: 'Please help ___.', o: ['yourself', 'your', 'you', 'me'], en: 'Please help yourself.', z: '請 自便。', why: 'help yourself 一起 記' },
  { at: 1, ty: 'spot', w: ['His', 'in', 'the', 'bedroom.'], bad: 0, fix: "He's", en: "He's in the bedroom.", z: '他 在 臥室。', why: 'His ＝ 他的；He’s ＝ 他 是／在' },
  { at: 0, ty: 'ord', w: ['Where', 'are', 'you?'], en: 'Where are you?', z: '你 在 哪裡？', why: 'Where 在 最 前面' },
  { at: 3, ty: 'tf', q: "It's tea time. ＝ It is tea time.", ok: true, en: 'It is tea time.', z: '下午茶 時間 到 了。', why: 'It’s ＝ It is' },
  { at: 2, ty: 'dec', en: 'Do you have a bird?', x: ['魚', '我'], z: '你 養 鳥 嗎？', why: 'bird ＝ 鳥' }] },
/* 🪤 陷阱 偵測器 */
{ id: 'm12', ic: '🪤', nm: '陷阱 偵測器', sc: [
  { h: 'in the ___', pic: '🛋️', en: "She's in the living room.", z: '她 在 客廳。', n: '在 房間 ➜ in the（不是 on、at）' },
  { h: 'a ＋ 一隻', pic: '🐢', en: 'I have a turtle.', z: '我 養 一隻 烏龜。', n: '一隻 ➜ a turtle' },
  { h: '節日 大寫', pic: '🎃', en: 'Happy Halloween!', z: '萬聖節 快樂！', n: 'Halloween 第一個 字母 H 大寫' }],
 qz: [
  { at: 0, ty: 'mc', q: "He's ___ the bedroom.", o: ['in', 'on', 'at', 'is'], en: "He's in the bedroom.", z: '他 在 臥室。', why: '房間 ➜ in' },
  { at: 1, ty: 'mc', q: 'I have ___ cat.', o: ['a', 'an', 'the', 'two'], en: 'I have a cat.', z: '我 養 一隻 貓。', why: '一隻 ➜ a' },
  { at: 2, ty: 'mc', q: 'Happy ___!', o: ['Halloween', 'halloween', 'Halloweens', 'Hallowen'], en: 'Happy Halloween!', z: '萬聖節 快樂！', why: '大寫 H、拼字 Halloween' },
  { at: 0, ty: 'spot', w: ['She', 'is', 'in', 'kitchen.'], bad: 3, fix: 'the kitchen.', en: 'She is in the kitchen.', z: '她 在 廚房。', why: 'in the kitchen' },
  { at: 1, ty: 'spot', w: ['Do', 'you', 'has', 'a', 'dog?'], bad: 2, fix: 'have', en: 'Do you have a dog?', z: '你 養 狗 嗎？', why: 'Do you ➜ have' },
  { at: 2, ty: 'tf', q: 'happy halloween!', ok: false, en: 'Happy Halloween!', z: '萬聖節 快樂！', why: '句子 和 節日 都 要 大寫' },
  { at: 0, ty: 'ord', w: ['in', 'the', 'living', 'room.'], x: ['on'], en: 'in the living room.', z: '在 客廳', why: 'in ➜ the ➜ living room' },
  { at: 1, ty: 'hear', s: 'I have a rabbit.', o: ['I have a rabbit.', 'I have a robot.', 'I have rabbit.', 'I has a rabbit.'], en: 'I have a rabbit.', z: '我 養 一隻 兔子。', why: '聽 rabbit 和 a' }] }
];
/* m2 第一題 的 選項（上面 寫 得 太 繞）＝ 直接 給 */
ANI[2].qz[0].o = ['⭕ Same', '❌ Different', '🤔 Not sure', '🔁 Again'];
/* 2026-12-03 第七十一次 第 1 點：in ＝ 在、a ＝ 一隻（a fish 一條…）、問句 開頭 Do ＝ 嗎（midterm/_fin_zh.js）*/
const FZ = require('./_fin_zh.js');
const FIX = (out, en) => { const g = FZ.gxFin(en), T = out.map(x => x[0]); return out.map((x, i) => { const z = /\s/.test(x[0]) ? undefined : FZ.pz(T, i, g); return z === undefined ? x : [x[0], z]; }); };
const R = require('../g3mid/_rva_lib.js').mk(GL, PH, F.BAN, null, FIX)(ANI);
const KEY = { dc: [1, 4, 5], m1: [3], m2: [1], m5: [0, 2], m3: [1, 3], m6: [1, 2], m8: [1, 2], m11: [1, 2], m7: [0, 3], m10: [1, 2], m12: [0, 2] };
R.list.forEach(a => { const k = KEY[a.id]; if (!k) R.err.push('四年級 期末 第二次 看 的 重點 頁 沒有 設：' + a.id); else { if (k.some(i => i < 0 || i >= a.sc.length)) R.err.push('四年級 期末 重點 頁 超出：' + a.id); a.key = k; } });
F.GMF.forEach(g => { if (!R.list.some(a => a.id === g.id)) R.err.push('四年級 期末 這一關 沒有 秒懂 動畫：' + g.id); });
module.exports = R;
