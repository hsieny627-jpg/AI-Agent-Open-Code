/* g3mid/_fin_rva.js — 🏁 三年級 期末 25 題 闖關：每 一關 前面 的 🎬 秒懂 複習 動畫（2026-11-26 第六十五次）
 * 規格 ＝ g3mid/CLAUDE.md「🔒 永久原則 6」（一頁 一個 重點、英文 唸 兩遍、每個 英文 字 正下方 中文、整句 中文＋💡；突擊 測驗 ≧ 8 題 ≧ 4 種，現在 QON 關著）。
 * 格式 ＝ g3mid/_rva_lib.js 最上面。嚴禁 洩題：考卷 的 人名（BAN）不 用；句子、字、形式 都 跟 考卷 不一樣。 */
const D = require('./_data.js'), F = D.FIN, I = F.ART.ICON;
const GL = Object.assign({}, D.GL, { o: '小寫', t: '小寫', s: '小寫', y: '小寫', n: '小寫', p: '小寫', q: '小寫', u: '小寫', v: '小寫', w: '小寫', z: '小寫', x: '小寫', r: '小寫', b: '小寫', d: '小寫', e: '小寫', j: '小寫', g: '小寫', l: '小寫', f: '小寫', c: '小寫',  h: '小寫', k: '小寫', m: '小寫' });
const PH = { 'santa claus': '耶誕老人', 'christmas tree': '耶誕樹', "don't be": '別', 'how old': '幾歲', 'years old': '歲' };
const L = (a, b) => [[a, '大寫'], [b, '小寫']];
const ANI = [
/* 🔓 句子 解碼：樣子、心情、縮寫、中英 順序 */
{ id: 'dc', ic: '🔓', nm: '句子 解碼', sc: [
  { h: '說 自己 的 樣子', pic: I.tall, en: "I'm tall.", z: '我 很 高。', n: 'I’m ＝ I am（我 是）；中文 多 一個「很」' },
  { h: '縮寫：He is ＝ He’s', pic: '✂️', en: 'He is', en2: "He's", z: 'He is ＝ He’s（他 是）', n: '’s ＝ is（i 不見了，換成 ’）' },
  { h: '說 他 的 樣子', pic: I.strong, en: "He's strong.", v: 'm', z: '他 很 強壯。', n: 'He’s ＝ He is；strong ＝ 強壯的' },
  { h: '問 心情', pic: I.tired, en: 'Are you tired?', z: '你 很 疲累 嗎？', n: 'Are 在 最 前面 ＝ 問句；中文 的「嗎」在 最 後面' },
  { h: '回答：不是', pic: '🙅', en: "No, I'm not.", z: '不，我 不是。', n: 'not ＝ 不；I’m not ＝ I am not' },
  { h: '中英 順序 不一樣', pic: '🎄', en: 'Merry Christmas.', z: '耶誕 快樂。', n: '英文 Merry（快樂的）在 前面；中文「快樂」在 後面' }],
 qz: [
  { at: 0, ty: 'dec', en: "I'm short.", x: ['高的', '你'], z: '我 很 矮。', why: 'short ＝ 矮的；tall ＝ 高的' },
  { at: 2, ty: 'dec', en: "She's thin.", x: ['他', '強壯的'], z: '她 很 瘦。', why: 'She ＝ 她；thin ＝ 瘦的' },
  { at: 3, ty: 'dec', en: 'Are you happy?', x: ['難過的', '我'], z: '你 快樂 嗎？', why: 'Are you …? ＝ 你 … 嗎？' },
  { at: 1, ty: 'mc', q: "He's ＝ ?", o: ['He is', 'He are', 'He am', 'His'], en: "He's tall.", z: '他 很 高。', why: 'He’s ＝ He is（’ 藏住 了 i）' },
  { at: 4, ty: 'mc', q: "I'm not ＝ ?", o: ['I am not', 'I is not', 'I are not', 'I no'], en: "I'm not sad.", z: '我 不 難過。', why: 'I’m ＝ I am' },
  { at: 3, ty: 'ord', w: ['Are', 'you', 'tired?'], en: 'Are you tired?', z: '你 很 疲累 嗎？', why: '問句：Are 在 最 前面' },
  { at: 5, ty: 'ord', w: ['Merry', 'Christmas.'], x: ['Happy'], en: 'Merry Christmas.', z: '耶誕 快樂。', why: '耶誕 快樂 ＝ Merry Christmas' },
  { at: 4, ty: 'spot', w: ['No,', 'I', 'is', 'not.'], bad: 2, fix: 'am', en: 'No, I am not.', z: '不，我 不是。', why: 'I 要 配 am' },
  { at: 2, ty: 'tf', q: "She's strong. ＝ She is strong.", ok: true, en: 'She is strong.', z: '她 很 強壯。', why: 'She’s ＝ She is' }] },
/* 🔨 字母 打地鼠：聽 第一個 音 ➜ 第一個 字母（N～Z、第 3、4 課 的 字）*/
{ id: 'q1', ic: '🔨', nm: '字母 打地鼠', sc: [
  { h: '先 聽 第一個 音', pic: '0️⃣', big: 'Z', en: 'zero', z: '零：第一個 字母 Z z', n: '先 聽 第一個 音 /z/（蜜蜂 嗡嗡 聲）➜ 字母 Z' },
  { h: 'S 和 Z', pic: I.sad, big: 'S', en: 'sad', z: '難過的：第一個 字母 S s', n: 'S 像 蛇 嘶嘶 聲（喉嚨 不 震動）；Z 像 蜜蜂 嗡嗡 聲（喉嚨 震動）' },
  { h: 'T 和 D', pic: I.tall, big: 'T', en: 'tall', z: '高的：第一個 字母 T t', n: '/t/ 舌頭 碰 牙齒 後面 噴 一口 氣；D 喉嚨 會 震動' },
  { h: 'N 和 M', pic: '9️⃣', big: 'N', en: 'nine', z: '九：第一個 字母 N n', n: 'N 嘴巴 開開、鼻子 出聲；M 嘴巴 閉起來 嗯' },
  { h: 'W 和 V', pic: '🕸️', big: 'W', en: 'web', z: '蜘蛛網：第一個 字母 W w', n: 'W 嘴巴 嘟 圓圓；V 上 牙 輕 咬 下唇' }],
 qz: [
  { at: 0, ty: 'hear', s: 'yes', o: ['y', 'j', 'i', 'v'], en: 'yes', z: '是的', why: 'yes 第一個 音 ➜ 字母 y' },
  { at: 2, ty: 'hear', s: 'ten', o: ['t', 'd', 'f', 'l'], en: 'ten', z: '十', why: 'ten ➜ t（噴 一口 氣）' },
  { at: 1, ty: 'hear', s: 'seven', o: ['s', 'z', 'c', 'x'], en: 'seven', z: '七', why: 'seven ➜ s（蛇 嘶嘶 聲）' },
  { at: 4, ty: 'hear', s: 'van', o: ['v', 'w', 'f', 'b'], en: 'van', z: '廂型車', why: 'van ➜ v（上 牙 咬 下唇、喉嚨 震動）' },
  { at: 1, ty: 'hear2', s: 'sad', o: ['s', 'z', 'c', 'x'], p: [I.sad, '0️⃣', '🐂', '🕸️'], en: 'sad', z: '難過的', why: 'sad 是 s 開頭' },
  { at: 2, ty: 'hear2', s: 'tired', o: ['t', 'd', 'f', 'l'], p: [I.tired, '🦊', '🐼', '🐃'], en: 'tired', z: '疲累的', why: 'tired 是 t 開頭' },
  { at: 3, ty: 'tf', s: 'nine', q: 'The first letter is M.', ok: false, en: 'nine', z: '九', why: 'nine 第一個 字母 是 N，不是 M' },
  { at: 0, ty: 'tf', s: 'zoo', q: 'The first letter is Z.', ok: true, en: 'zoo', z: '動物園', why: 'zoo 第一個 音 /z/ ➜ Z' },
  { at: 2, ty: 'ord', s: 'ten', w: ['t', 'e', 'n'], x: ['d'], en: 'ten', z: '十', why: '先 聽 第一個 音 /t/ ➜ t' }] },
/* ⛏️ 挖礦 寫字母：先 點 圖，再 寫 第一個 字母（大寫 頂天 立地、小寫 g j p q y 尾巴 往下）*/
{ id: 'q4', ic: '⛏️', nm: '挖礦 寫字母', sc: [
  { h: '① 先 點 圖', pic: '🐂', en: 'ox', z: '公牛', n: '聽 單字 ➜ 先 點 對 的 圖' },
  { h: '② 寫 第一個 字母', pic: '🐂', big: 'O', g4: 'Oo', g4f: 1, en: 'O o', tk: L('O', 'o'), z: 'ox 第一個 字母 是 O o', n: '看 下面 的 標籤：寫 大寫 還是 小寫' },
  { h: '大寫 住 一樓 二樓', pic: '🔟', g4: 'TNQ', g4f: 1, en: 'T, N, Q', tk: [['T,', '大寫'], ['N,', '大寫'], ['Q', '大寫']], z: '大寫 字母 都 從 最 上面 的 線 寫 到 紅線', n: '⬆ 頂天：碰 最 上面 的 線　⬇ 立地：站 在 紅線 上' },
  { h: '小寫 y 尾巴 往下', pic: '✅', g4: 'yq', g4f: 1, en: 'y, q', tk: [['y,', '小寫'], ['q', '小寫']], z: 'y、q 的 尾巴 住 在 地下一樓', n: '拒 絕 屁 股 歪 ＝ g j p q y 尾巴 往下' }],
 qz: [
  { at: 1, ty: 'hear', s: 'ox', o: ['O', 'Q', 'C', 'D'], en: 'ox', z: '公牛', why: 'ox 第一個 字母 O（Q 多 一條 小 尾巴）' },
  { at: 2, ty: 'hear', s: 'ten', o: ['T', 'F', 'I', 'L'], en: 'ten', z: '十', why: 'ten ➜ T' },
  { at: 3, ty: 'hear', s: 'yes', o: ['y', 'j', 'g', 'v'], en: 'yes', z: '是的', why: 'yes ➜ y（尾巴 往下）' },
  { at: 0, ty: 'hear2', s: 'six', o: ['s', 'z', 'c', 'x'], p: ['6️⃣', '🦓', '🐷', '🦊'], en: 'six', z: '六', why: 'six 是 s 開頭' },
  { at: 0, ty: 'tf', s: 'uncle', q: 'The first letter is O.', ok: false, en: 'uncle', z: '叔叔', why: 'uncle 第一個 字母 是 U' },
  { at: 1, ty: 'tf', s: 'seven', q: 'The first letter is S.', ok: true, en: 'seven', z: '七', why: 'seven ➜ S' },
  { at: 2, ty: 'mc', q: 'T ➜ ?', o: ['t', 'f', 'l', 'i'], en: 'T t', atk: L('T', 't'), z: 'T 的 小寫 是 t', why: 't 中間 一橫' },
  { at: 3, ty: 'mc', q: 'Y ➜ ?', o: ['y', 'v', 'j', 'g'], en: 'Y y', atk: L('Y', 'y'), z: 'Y 的 小寫 是 y', why: '小寫 y 的 尾巴 往下' },
  { at: 2, ty: 'ord', s: 'six', w: ['s', 'i', 'x'], x: ['z'], en: 'six', z: '六', why: 's ➜ i ➜ x' }] },
/* 🪞 大小寫 魔鏡：N～Z 的 大寫、小寫（p q、n u、v w 最 容易 搞混）*/
{ id: 'q5', ic: '🪞', nm: '大小寫 魔鏡', sc: [
  { h: '四線格：頂天 立地 不超線', g4: 'Nn', g4f: 1, en: 'N n', tk: L('N', 'n'), z: 'N 的 小寫 是 n', n: '⬆ 頂天：碰 最 上面 的 線　⬇ 立地：站 在 紅線 上　🚫 不超線' },
  { h: 'P p、Q q', g4: 'PpQq', g4f: 1, en: 'P p, Q q', tk: [['P', '大寫'], ['p,', '小寫'], ['Q', '大寫'], ['q', '小寫']], z: 'P 的 小寫 是 p；Q 的 小寫 是 q', n: 'p 尾巴 在 左、q 尾巴 在 右；都 住 地下一樓' },
  { h: 'n 和 u', g4: 'nu', g4f: 1, en: 'n, u', tk: [['n,', '小寫'], ['u', '小寫']], z: 'n 像 一扇 門；u 像 一個 杯子', n: 'n 開口 在 下面；u 開口 在 上面' },
  { h: 'V v、W w', g4: 'VvWw', g4f: 1, en: 'V v, W w', tk: [['V', '大寫'], ['v,', '小寫'], ['W', '大寫'], ['w', '小寫']], z: 'V 的 小寫 是 v；W 的 小寫 是 w', n: 'V v、W w：大寫 小寫 長得 一樣，只 差 大小' },
  { h: 'R r、T t', g4: 'RrTt', g4f: 1, en: 'R r, T t', tk: [['R', '大寫'], ['r,', '小寫'], ['T', '大寫'], ['t', '小寫']], z: 'R 的 小寫 是 r；T 的 小寫 是 t', n: '樣子 不一樣，要 記：r 一個 小 彎；t 中間 一橫' }],
 qz: [
  { at: 0, ty: 'mc', q: 'N ➜ ?', o: ['n', 'u', 'm', 'h'], en: 'N n', atk: L('N', 'n'), z: 'N 的 小寫 是 n', why: 'n 開口 在 下面' },
  { at: 1, ty: 'mc', q: 'q ➜ ?', o: ['Q', 'P', 'G', 'O'], en: 'Q q', atk: L('Q', 'q'), z: 'q 的 大寫 是 Q', why: 'q 尾巴 在 右邊 ➜ Q' },
  { at: 1, ty: 'mc', q: 'p ➜ ?', o: ['P', 'Q', 'B', 'R'], en: 'P p', atk: L('P', 'p'), z: 'p 的 大寫 是 P', why: 'p 尾巴 在 左邊 ➜ P' },
  { at: 2, ty: 'mc', q: 'U ➜ ?', o: ['u', 'n', 'v', 'o'], en: 'U u', atk: L('U', 'u'), z: 'U 的 小寫 是 u', why: 'u 開口 在 上面' },
  { at: 4, ty: 'mc', q: 'r ➜ ?', o: ['R', 'P', 'N', 'B'], en: 'R r', atk: L('R', 'r'), z: 'r 的 大寫 是 R', why: 'r 只有 一個 小 彎' },
  { at: 3, ty: 'tf', q: 'W ➜ w', ok: true, en: 'W w', atk: L('W', 'w'), z: 'W 的 小寫 是 w', why: 'W w 長得 一樣，只 差 大小' },
  { at: 2, ty: 'tf', q: 'n ➜ U', ok: false, en: 'N n', atk: L('N', 'n'), z: 'n 的 大寫 是 N', why: 'n 的 大寫 是 N；u 的 大寫 才 是 U' },
  { at: 4, ty: 'spot', w: ['T', 't', 'R', 'n'], bad: 3, fix: 'r', en: 'T t R r', atk: [['T', '大寫'], ['t', '小寫'], ['R', '大寫'], ['r', '小寫']], z: 'T t、R r', why: 'R 的 小寫 是 r，不是 n' },
  { at: 3, ty: 'ord', w: ['V', 'v'], x: ['w'], en: 'V v', atk: L('V', 'v'), z: 'V 的 小寫 是 v', why: '先 大寫 V，再 小寫 v' }] },
/* 🧱 拼字 金幣磚：看 圖 拼 第 3、4 課 的 字 */
{ id: 'q6', ic: '🧱', nm: '拼字 金幣磚', sc: [
  { h: '看 圖 拼字', pic: I.tall, en: 'tall', z: '高的', n: 't ➜ a ➜ l ➜ l：兩個 l' },
  { h: '矮 的', pic: I.short, en: 'short', z: '矮的', n: 's ＋ h ＝ ㄕ；or ＝ ㄛㄦ' },
  { h: '強壯 的', pic: I.strong, en: 'strong', z: '強壯的', n: 's ➜ t ➜ r ➜ ong：一個 一個 聲音 拼' },
  { h: '心情：快樂、難過', pic: I.happy, en: 'happy, sad', z: '快樂的、難過的', n: 'happy 兩個 p；sad 三個 字母' },
  { h: '心情：生氣、疲累', pic: I.angry, en: 'angry, tired', z: '生氣的、疲累的', n: 'angry 最後 是 y；tired 中間 是 i' }],
 qz: [
  { at: 0, ty: 'ord', w: ['t', 'a', 'l', 'l'], x: ['d'], en: 'tall', z: '高的', why: 'tall 兩個 l' },
  { at: 1, ty: 'ord', w: ['s', 'h', 'o', 'r', 't'], x: ['c'], en: 'short', z: '矮的', why: 'sh ＝ ㄕ' },
  { at: 3, ty: 'ord', w: ['s', 'a', 'd'], x: ['z'], en: 'sad', z: '難過的', why: 's ➜ a ➜ d' },
  { at: 2, ty: 'mc', q: 'st_ong', o: ['r', 'l', 'w', 'n'], en: 'strong', z: '強壯的', why: 'strong ＝ s t r ong' },
  { at: 3, ty: 'mc', q: 'ha__y', o: ['pp', 'bb', 'p', 'pb'], en: 'happy', z: '快樂的', why: 'happy 中間 兩個 p' },
  { at: 4, ty: 'mc', q: 't_red', o: ['i', 'e', 'a', 'o'], en: 'tired', z: '疲累的', why: 'tired 中間 是 i' },
  { at: 4, ty: 'spot', w: ['a', 'n', 'g', 'r', 'i'], bad: 4, fix: 'y', en: 'angry', z: '生氣的', why: 'angry 最後 是 y' },
  { at: 0, ty: 'tf', q: 'tall ＝ t a l l', ok: true, en: 'tall', z: '高的', why: 'tall 兩個 l' },
  { at: 3, ty: 'hear', s: 'happy', o: ['happy', 'hippo', 'hoppy', 'happen'], en: 'happy', z: '快樂的', why: '聽 a 的 聲音 ㄝㄚ' }] },
/* 🌱 皮克敏 搬字：is／am／are、not、can */
{ id: 'q7', ic: '🌱', nm: '皮克敏 搬字', sc: [
  { h: 'I 配 am', pic: '🙋', en: 'I am tall.', z: '我 很 高。', n: 'I ➜ am（I’m）' },
  { h: 'You 配 are', pic: '👉', en: 'You are short.', z: '你 很 矮。', n: 'You ➜ are（You’re）' },
  { h: 'He、She 配 is', pic: '👦👧', en: 'She is happy.', z: '她 很 快樂。', n: 'He、She、Kevin、Gina ➜ is' },
  { h: '問：Are you …?', pic: I.tired, en: 'Are you tired?', z: '你 很 疲累 嗎？', n: '問 你 ➜ Are 放 最 前面' },
  { h: 'can ＝ 可以', pic: '🤝', en: 'I can help you.', z: '我 可以 幫 你。', n: 'can 後面 接 help（幫忙）' }],
 qz: [
  { at: 2, ty: 'mc', q: 'Kevin ___ strong.', o: ['is', 'am', 'are', 'be'], en: 'Kevin is strong.', z: 'Kevin 很 強壯。', why: '一個 人 的 名字 ➜ is' },
  { at: 1, ty: 'mc', q: 'You ___ thin.', o: ['are', 'is', 'am', 'be'], en: 'You are thin.', z: '你 很 瘦。', why: 'You ➜ are' },
  { at: 3, ty: 'mc', q: '___ you sad?', o: ['Are', 'Is', 'Am', 'Do'], en: 'Are you sad?', z: '你 很 難過 嗎？', why: '問 你 ➜ Are' },
  { at: 0, ty: 'spot', w: ['I', 'is', 'happy.'], bad: 1, fix: 'am', en: 'I am happy.', z: '我 很 快樂。', why: 'I 要 配 am' },
  { at: 2, ty: 'spot', w: ['She', 'are', 'tall.'], bad: 1, fix: 'is', en: 'She is tall.', z: '她 很 高。', why: 'She 要 配 is' },
  { at: 4, ty: 'ord', w: ['I', 'can', 'help', 'you.'], en: 'I can help you.', z: '我 可以 幫 你。', why: 'I ➜ can ➜ help ➜ you' },
  { at: 3, ty: 'dec', en: 'Are you angry?', x: ['快樂的', '我'], z: '你 在 生氣 嗎？', why: 'angry ＝ 生氣的' },
  { at: 0, ty: 'tf', q: 'I am tall. ＝ I\'m tall.', ok: true, en: "I'm tall.", z: '我 很 高。', why: 'I’m ＝ I am' }] },
/* ⚔️ 英文 對決 擂台：問 ➜ 答 */
{ id: 'q8', ic: '⚔️', nm: '英文 對決 擂台', sc: [
  { h: '問 你 好 嗎', pic: '👋', en: 'How are you?', en2: "I'm fine.", v2: 'm', z: '你 好 嗎？我 很 好。', n: 'How are you? ➜ I’m fine.／I’m OK.' },
  { h: '問 心情 ➜ Yes／No', pic: I.sad, en: 'Are you sad?', en2: 'Yes, I am.', v2: 'm', z: '你 很 難過 嗎？是的，我 是。', n: 'Yes, I am.／No, I’m not.（Yes, I’m. ❌ 不可以）' },
  { h: '請 人 幫忙', pic: '🙋', en: 'Can you help me?', en2: 'I can help you.', v2: 'm', z: '你 能 幫 我 嗎？我 可以 幫 你。', n: '有人 需要 幫忙 ➜ I can help you.' },
  { h: '安慰 別人', pic: I.sad, en: "I can't find my cat.", en2: "Don't be sad.", v2: 'm', z: '我 找不到 我的 貓。別 難過。', n: '朋友 難過 ➜ Don’t be sad.' },
  { h: '鼓勵 別人', pic: '👍', en: 'Good job!', en2: 'Try again!', v2: 'm', z: '做 得 好！再 試 一次！', n: '做到 了 ➜ Good job!　還 沒 做到 ➜ Try again!' },
  { h: '耶誕 節', pic: '🎅', en: 'Merry Christmas!', en2: 'Merry Christmas!', v2: 'm', z: '耶誕 快樂！耶誕 快樂！', n: '別人 說 Merry Christmas! ➜ 也 說 Merry Christmas!' }],
 qz: [
  { at: 0, ty: 'mc', q: 'How are you?', o: ["I'm OK.", "I'm nine.", "I'm Ricky.", 'Good job.'], en: "I'm OK.", z: '我 還 好。', why: '問 你 好 嗎 ➜ I’m OK.／I’m fine.' },
  { at: 1, ty: 'mc', q: 'Are you happy?', o: ['Yes, I am.', "Yes, I'm.", 'Yes, I is.', 'Yes, you are.'], en: 'Yes, I am.', z: '是的，我 是。', why: '句子 最後 不可以 用 I’m' },
  { at: 1, ty: 'mc', q: 'Are you tired?', o: ["No, I'm not.", 'No, I am.', "Yes, I'm not.", 'No, you are.'], en: "No, I'm not.", z: '不，我 不是。', why: 'No 配 not' },
  { at: 2, ty: 'mc', q: 'Can you help me?', o: ['I can help you.', 'I can find you.', 'Try again.', "I'm hungry."], en: 'I can help you.', z: '我 可以 幫 你。', why: '請 你 幫忙 ➜ I can help you.' },
  { at: 3, ty: 'tf', q: "I can't find my cat. ➜ Good job.", ok: false, en: "Don't be sad.", z: '別 難過。', why: '朋友 難過 ➜ Don’t be sad.' },
  { at: 4, ty: 'hear', s: 'Try again!', o: ['Try again!', 'Good job!', 'Try this.', 'Thank you!'], en: 'Try again!', z: '再 試 一次！', why: 'again ＝ 再 一次' },
  { at: 5, ty: 'ord', w: ['Merry', 'Christmas!'], x: ['Happy'], en: 'Merry Christmas!', z: '耶誕 快樂！', why: '耶誕 快樂 ＝ Merry Christmas' },
  { at: 2, ty: 'spot', w: ['I', 'can', 'helps', 'you.'], bad: 2, fix: 'help', en: 'I can help you.', z: '我 可以 幫 你。', why: 'can 後面 ＝ help（沒有 s）' }] },
/* 🪂 字母 密碼箱：聽 字母 的 名字 */
{ id: 'q10', ic: '🪂', nm: '字母 密碼箱', sc: [
  { h: '字母 的 名字', pic: '🔤', big: 'N', en: 'N', tk: [['N', '大寫']], z: 'N 唸 ㄝ嗯', n: '聽 字母 的「名字」（不是 聲音）' },
  { h: 'P、Q', pic: '🔤', big: 'P Q', en: 'P, Q', tk: [['P,', '大寫'], ['Q', '大寫']], z: 'P 唸 ㄆ一；Q 唸 ㄎ一ㄨ', n: 'P、Q 長得 像，名字 不一樣' },
  { h: 'U、V、W', pic: '🔤', big: 'U V W', en: 'U, V, W', tk: [['U,', '大寫'], ['V,', '大寫'], ['W', '大寫']], z: 'U、V、W 連在一起', n: 'W 的 名字 最 長：double U' },
  { h: '一個 一個 記', pic: '🪂', big: 'N Q Z', en: 'N, Q, Z', tk: [['N,', '大寫'], ['Q,', '大寫'], ['Z', '大寫']], z: '密碼 N Q Z', n: '聽 一個、記 一個；順序 不可以 換' }],
 qz: [
  { at: 1, ty: 'mc', q: 'P ➜ ?', o: ['p', 'q', 'b', 'd'], en: 'P p', atk: L('P', 'p'), z: 'P 的 小寫 是 p', why: 'p 尾巴 在 左邊' },
  { at: 2, ty: 'mc', q: 'W ➜ ?', o: ['w', 'v', 'u', 'm'], en: 'W w', atk: L('W', 'w'), z: 'W 的 小寫 是 w', why: 'W w 只 差 大小' },
  { at: 3, ty: 'ord', w: ['N', 'Q', 'Z'], x: ['M'], en: 'N Q Z', atk: [['N', '大寫'], ['Q', '大寫'], ['Z', '大寫']], z: '密碼 N Q Z', why: '照 聽到 的 順序' },
  { at: 2, ty: 'ord', w: ['U', 'V', 'W'], en: 'U V W', atk: [['U', '大寫'], ['V', '大寫'], ['W', '大寫']], z: 'U、V、W', why: 'U ➜ V ➜ W' },
  { at: 1, ty: 'tf', q: 'P, Q, R', ok: true, en: 'P Q R', atk: [['P', '大寫'], ['Q', '大寫'], ['R', '大寫']], z: 'P、Q、R', why: 'P 後面 是 Q，再 來 是 R' },
  { at: 2, ty: 'tf', q: 'V, W, U', ok: false, en: 'U V W', atk: [['U', '大寫'], ['V', '大寫'], ['W', '大寫']], z: 'U、V、W', why: '順序 是 U ➜ V ➜ W' },
  { at: 0, ty: 'spot', w: ['N', 'O', 'Q', 'Q'], bad: 2, fix: 'P', en: 'N O P Q', atk: [['N', '大寫'], ['O', '大寫'], ['P', '大寫'], ['Q', '大寫']], z: 'N、O、P、Q', why: 'O 後面 是 P' },
  { at: 3, ty: 'mc', q: 'X ➜ ?', o: ['x', 'k', 'z', 'y'], en: 'X x', atk: L('X', 'x'), z: 'X 的 小寫 是 x', why: 'X x 只 差 大小' }] },
/* 🧸 夾娃娃：聽 字 ➜ 圖（耶誕、樣子、心情、Phonics）*/
{ id: 'q3', ic: '🧸', nm: '教室 夾娃娃', sc: [
  { h: '耶誕 的 東西', pic: '🎄🎁', en: 'Christmas tree, gift', z: '耶誕樹、禮物', n: 'Christmas tree ＝ 耶誕樹；gift ＝ 禮物' },
  { h: '耶誕 老人、長襪', pic: '🎅🧦', en: 'Santa Claus, stocking', z: '耶誕老人、長襪', n: 'Santa Claus ＝ 耶誕老人；stocking ＝ 長襪' },
  { h: '高、矮', pic: I.tall + I.short, en: 'tall, short', z: '高的、矮的', n: 'tall ⬆ 高；short ⬇ 矮' },
  { h: '強壯、瘦', pic: I.strong + I.thin, en: 'strong, thin', z: '強壯的、瘦的', n: 'strong 舉 得 起來；thin 瘦瘦 的' },
  { h: '心情', pic: I.happy + I.sad, en: 'happy, sad', z: '快樂的、難過的', n: 'happy 😄、sad 😢、angry 😠、tired 😴' }],
 qz: [
  { at: 0, ty: 'hear', s: 'gift', o: ['gift', 'stocking', 'Christmas tree', 'Santa Claus'], en: 'gift', z: '禮物', why: 'gift ＝ 禮物 🎁' },
  { at: 1, ty: 'hear', s: 'stocking', o: ['stocking', 'gift', 'Santa Claus', 'Christmas tree'], en: 'stocking', z: '長襪', why: 'stocking ＝ 長襪 🧦' },
  { at: 2, ty: 'hear', s: 'short', o: ['short', 'tall', 'thin', 'strong'], en: 'short', z: '矮的', why: 'short ＝ 矮的' },
  { at: 3, ty: 'hear', s: 'thin', o: ['thin', 'tall', 'ten', 'strong'], en: 'thin', z: '瘦的', why: 'thin ＝ 瘦的（th 舌頭 輕 咬）' },
  { at: 4, ty: 'mc', q: '😢 ➜ ?', o: ['sad', 'happy', 'angry', 'tired'], en: 'sad', z: '難過的', why: '😢 ＝ sad' },
  { at: 4, ty: 'mc', q: '😴 ➜ ?', o: ['tired', 'sad', 'angry', 'happy'], en: 'tired', z: '疲累的', why: '😴 ＝ tired' },
  { at: 2, ty: 'tf', q: '⬆ ＝ tall', ok: true, en: 'tall', z: '高的', why: 'tall ＝ 高的' },
  { at: 1, ty: 'ord', w: ['Santa', 'Claus'], en: 'Santa Claus', z: '耶誕老人', why: 'Santa ➜ Claus' }] },
/* 🟡 小精靈 聽句：He’s／She’s ＋ 樣子、心情；故事 的 情境 */
{ id: 'q2', ic: '🟡', nm: '小精靈 聽句', sc: [
  { h: '男生 ➜ He', pic: I.tall, en: "He's tall.", v: 'm', z: '他 很 高。', n: '男生 ＝ He（他）' },
  { h: '女生 ➜ She', pic: '👧', en: "She's thin.", z: '她 很 瘦。', n: '女生 ＝ She（她）' },
  { h: '聽 心情', pic: I.angry, en: "I'm angry.", v: 'm', z: '我 在 生氣。', n: 'angry 😠 生氣；tired 😴 疲累' },
  { h: '肚子 餓', pic: '🍗', en: "I'm hungry.", z: '我 肚子 好 餓。', n: 'hungry ＝ 餓 的' },
  { h: '聽 兩件 事', pic: '👂', en: "I'm short. I'm happy.", z: '我 很 矮。我 很 快樂。', n: '先 聽 樣子，再 聽 心情' }],
 qz: [
  { at: 0, ty: 'hear', s: "He's strong.", v: 'm', o: ["He's strong.", "She's strong.", "He's thin.", "He's short."], en: "He's strong.", z: '他 很 強壯。', why: 'He ＝ 他；strong ＝ 強壯的' },
  { at: 1, ty: 'hear', s: "She's tired.", o: ["She's tired.", "He's tired.", "She's angry.", "She's thin."], en: "She's tired.", z: '她 很 疲累。', why: 'She ＝ 她；tired ＝ 疲累的' },
  { at: 2, ty: 'hear', s: "I'm sad.", o: ["I'm sad.", "I'm happy.", "I'm tall.", "I'm angry."], en: "I'm sad.", z: '我 很 難過。', why: 'sad ＝ 難過的' },
  { at: 3, ty: 'mc', q: "I'm hungry. ➜ ?", o: ['🍗', '😴', '🎁', '⬆️'], en: "I'm hungry.", z: '我 肚子 好 餓。', why: 'hungry ＝ 餓' },
  { at: 4, ty: 'tf', s: "I'm short. I'm happy.", q: "I'm tall.", ok: false, en: "I'm short.", z: '我 很 矮。', why: '聽到 的 是 short（矮），不是 tall' },
  { at: 0, ty: 'dec', en: "He's tall.", x: ['她', '矮的'], z: '他 很 高。', why: 'He ＝ 他；tall ＝ 高的' },
  { at: 1, ty: 'spot', w: ['She', 'is', 'thin', 'tall.'], bad: 3, fix: '', en: 'She is thin.', z: '她 很 瘦。', why: '聽到 的 只有 thin' },
  { at: 2, ty: 'ord', w: ["I'm", 'angry.'], x: ['are'], en: "I'm angry.", z: '我 在 生氣。', why: 'I’m ➜ angry' },
  { at: 1, ty: 'mc', q: 'Rosa is thin. ➜ ___ is thin.', o: ['She', 'He', 'I', 'You'], en: 'She is thin.', z: '她 很 瘦。', why: 'Rosa 是 女生 ➜ She' }] },
  /* 👂 開頭 的 音 一樣 嗎？（第六十六次 新 關：考卷 Listen and Mark O or X 的 能力；字 跟 考卷 不一樣）*/
{ id: 'gs', ic: '👂', nm: '開頭 的 音', sc: [
  { h: '只 聽 第一個 音', pic: '👂', en: 'pen', z: '筆：第一個 音 /p/', n: '先 只 聽 最 前面 的 那 一個 音，後面 的 先 不管' },
  { h: '一樣 ➜ ⭕ Same', pic: '🐼', en: 'pizza, panda', z: '披薩、熊貓：都 是 /p/ 開頭 ➜ 一樣', n: '兩個 字 第一個 音 一樣 ＝ ⭕ Same' },
  { h: '不一樣 ➜ ❌ Different', pic: '🛏️', en: 'pen, bed', z: '筆 /p/、床 /b/ ➜ 不一樣', n: '/p/ 噴 一口 氣、/b/ 喉嚨 震動：聽起來 很 像，其實 不一樣' },
  { h: 'V 和 F', pic: '🚐', en: 'van, fan', z: '廂型車 /v/、扇子 /f/ ➜ 不一樣', n: 'v 喉嚨 震動；f 只 有 風 的 聲音' },
  { h: 'Y 和 W', pic: '🐃', en: 'yak, web', z: '犛牛 /j/、蜘蛛網 /w/ ➜ 不一樣', n: 'y 嘴巴 扁扁 像 一；w 嘴巴 嘟 圓 像 ㄨ' }],
 qz: [
  { at: 1, ty: 'tf', s: 'zoo. zero.', q: 'Same', ok: true, en: 'zoo, zero', z: '動物園、零', why: '都 是 /z/ 開頭' },
  { at: 2, ty: 'tf', s: 'boy. panda.', q: 'Same', ok: false, en: 'boy, panda', z: '男孩、熊貓', why: 'boy /b/、panda /p/ ➜ 不一樣' },
  { at: 3, ty: 'tf', s: 'van. fan.', q: 'Same', ok: false, en: 'van, fan', z: '廂型車、扇子', why: 'van /v/、fan /f/ ➜ 不一樣' },
  { at: 4, ty: 'tf', s: 'yak. yarn.', q: 'Same', ok: true, en: 'yak, yarn', z: '犛牛、毛線', why: '都 是 /j/ 開頭' },
  { at: 0, ty: 'hear', s: 'pen', o: ['p', 'b', 'd', 'q'], en: 'pen', z: '筆', why: 'pen 第一個 音 /p/ ➜ p' },
  { at: 3, ty: 'hear', s: 'van', o: ['v', 'f', 'w', 'b'], en: 'van', z: '廂型車', why: 'van ➜ v' },
  { at: 4, ty: 'mc', q: 'web ➜ ?', o: ['w', 'y', 'v', 'u'], en: 'web', z: '蜘蛛網', why: 'web 第一個 字母 是 w' },
  { at: 2, ty: 'ord', w: ['p', 'e', 'n'], x: ['b'], en: 'pen', z: '筆', why: '先 聽 第一個 音 /p/ ➜ p' }] }
];
/* ✂️ spot 的 fix 不可以 空 ➜ 換 一題（上面 q2 最後 第二 題）*/
ANI.forEach(a => a.qz = a.qz.filter(q => !(q.ty === 'spot' && !q.fix)));
const R = require('./_rva_lib.js').mk(GL, PH, F.BAN, null)(ANI);
/* 第二次 看 只 留 的 重點 頁（第幾頁，0 開始）*/
const KEY = { dc: [1, 3, 5], q1: [1, 2], q4: [1, 3], q5: [1, 2], q6: [1, 3], q7: [2, 3], q8: [1, 4], q10: [1, 3], q3: [2, 4], q2: [0, 1], gs: [1, 2] };
R.list.forEach(a => { const k = KEY[a.id]; if (!k) R.err.push('期末 第二次 看 的 重點 頁 沒有 設：' + a.id); else { if (k.some(i => i < 0 || i >= a.sc.length)) R.err.push('期末 重點 頁 超出：' + a.id); a.key = k; } });
F.GM.forEach(g => { if (!R.list.some(a => a.id === g.id)) R.err.push('期末 這一關 沒有 秒懂 動畫：' + g.id); });
module.exports = R;
