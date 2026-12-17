/* review2/cards/_data.js — 四年級 Review 2「About My ___」句型 字卡（2026-12-07 第七十九次，**預覽**：老師 說「同意」才 上架）
 *
 * 老師：100% 照 sentences/review1.html（Review 1 About My Family）的 字卡 格式＋按鈕；句子 照 課本 第 69 頁：
 *   About My ___　/ My name is ___. / I have ___. / (His／Her) name is ___. / (He’s／She’s) ___. / (He／She) likes ___. / (He／She) can ___.
 * 空格：課本 Word Bank（📘 課本）＋ 每 一個 至少 10 個 延伸 字（✨ 還有）：寵物 12、顏色 11、喜歡 的 東西 11、會 做 的 事 11。
 *   「學生 最 喜歡」沒有 拿到 最新 調查 ➜ 不 寫「最 喜歡」，只 寫「✨ 還有」（AGENTS.md 第四節）。
 * 每 一個 英文 字 點 一下 ＝ 秒懂 頁（雙語 注音、KK、IPA，lesson/_wpop.js）；右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕（lesson/_cardzy.js）。
 * 改 內容 只 改 這 一個 檔 ➜ TTS_MODELS=<模型> node review2/cards/_build.js
 * 中文：寵物 用「牠」；His／Her ＝ 牠的（男生 👦／女生 👧 的 圖示 分）；have ＝ 養（跟 四年級 第四課 一樣）。
 */
var G3 = require('../../G3 - L1 + L2/_data.js');
var ART = require('../../g4l34/_art.js');
var ICON = G3.ICON;
var SIL = Object.assign({}, G3.SIL, { have: [3], name: [3], likes: [3], climb: [4], write: [0, 4], talk: [2] });
var CONTR = ['s', 'm', 're'];

function t(en, zh, ic, o) { var x = { en: en, zh: zh, ic: ic }; if (o) for (var k in o) x[k] = o[k]; return x; }
var DOT = function () { return t('.', '。', ICON.dot, { tight: 1 }); };
var BL = function (k) { return t('______', '______', '', { slot: k, blank: 1 }); };
var PIC = function (k) { return '<svg class="scv adj" viewBox="0 0 200 130" aria-hidden="true" style="width:2.3em;height:1.5em;vertical-align:middle;margin:0 -.35em;border-radius:.16em">' + ART.SCENE[k] + '</svg>'; };
var R2 = '📝 Review 2';

/* ── 替換字 ── */
var SUB = {};
var PZ = { cat: '貓', dog: '狗', fish: '魚', turtle: '烏龜', bird: '鳥', rabbit: '兔子' };
var PB = ['cat', 'dog', 'fish', 'turtle', 'bird', 'rabbit'];
var PX = [['puppy', '小狗', '🐶'], ['kitten', '小貓', '🐱'], ['hamster', '倉鼠', '🐹'], ['parrot', '鸚鵡', '🦜'], ['goldfish', '金魚', '🐠'], ['frog', '青蛙', '🐸'],
  ['duck', '鴨子', '🦆'], ['mouse', '老鼠', '🐭'], ['lizard', '蜥蜴', '🦎'], ['hedgehog', '刺蝟', '🦔'], ['pony', '小馬', '🐴'], ['snake', '蛇', '🐍'],
  /* 2026-12-08 第八十六次（老師 選 丙：夢想 寵物 5＋真的 可以 養 5）*/
  ['panda', '熊貓', '🐼'], ['penguin', '企鵝', '🐧'], ['koala', '無尾熊', '🐨'], ['dolphin', '海豚', '🐬'], ['unicorn', '獨角獸', '🦄'],
  ['chick', '小雞', '🐥'], ['piglet', '小豬', '🐷'], ['lamb', '小羊', '🐑'], ['goat', '山羊', '🐐'], ['guinea pig', '天竺鼠', '🐹'],
  /* 2026-12-17 第一百二十二次（老師：各 加 至少 20 個）：農場 5、森林／草原 9、海邊 3、小 動物 2、夢想 1（a 開頭 的 字 不 放 ＝ 全部 用 a，不 用 an）*/
  ['bunny', '小兔子', '🐰'], ['horse', '馬', '🐎'], ['pig', '豬', '🐖'], ['cow', '牛', '🐄'], ['chicken', '雞', '🐔'],
  ['monkey', '猴子', '🐵'], ['tiger', '老虎', '🐯'], ['lion', '獅子', '🦁'], ['giraffe', '長頸鹿', '🦒'], ['zebra', '斑馬', '🦓'],
  ['bear', '熊', '🐻'], ['fox', '狐狸', '🦊'], ['dragon', '龍', '🐉'], ['dinosaur', '恐龍', '🦖'], ['squirrel', '松鼠', '🐿️'],
  ['shark', '鯊魚', '🦈'], ['whale', '鯨魚', '🐳'], ['crab', '螃蟹', '🦀'], ['snail', '蝸牛', '🐌'], ['butterfly', '蝴蝶', '🦋']];
var MW = { goldfish: '一條 ', snake: '一條 ', dragon: '一條 ', shark: '一條 ', horse: '一匹 ', cow: '一頭 ' };   /* 量詞（其他 ＝ 一隻）*/
var cap = function (s) { return s.replace(/(^| )([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); };   /* guinea pig ➜ Guinea Pig（題目 每 個 字 第一個 字母 大寫）*/
SUB.pt1 = { lb: '📘 課本', la: '✨ 還有', basic: PB.map(function (p) { return [cap(p), PZ[p], PIC('pt_' + p)]; }), adv: PX.map(function (x) { return [cap(x[0]), x[1], x[2]]; }) };
SUB.pet = { lb: '📘 課本', la: '✨ 還有', basic: PB.map(function (p) { return ['a ' + p, (p === 'fish' ? '一條 ' : '一隻 ') + PZ[p], PIC('pt_' + p)]; }),
  adv: PX.map(function (x) { return ['a ' + x[0], (MW[x[0]] || '一隻 ') + x[1], x[2]]; }) };
SUB.nm4 = { basic: [['Ken', 'Ken', '👦'], ['Amy', 'Amy', '👧'], ['Leo', 'Leo', '🧒'], ['Mia', 'Mia', '👧']], adv: [] };
SUB.pnm = { lb: '🐾 名字', la: '✨ 還有', basic: [['Lucky', 'Lucky', '🍀'], ['Coco', 'Coco', '🥥'], ['Max', 'Max', '⭐'], ['Lulu', 'Lulu', '🎀'], ['Bella', 'Bella', '🌸'], ['Mimi', 'Mimi', '💗']],
  adv: [['Bobo', 'Bobo', '🎈'], ['Kiki', 'Kiki', '🌟'], ['Momo', 'Momo', '🍑'], ['Sunny', 'Sunny', '☀️'], ['Oreo', 'Oreo', '🍪'], ['Tiger', 'Tiger', '🐯']] };
SUB.hh = { lb: '男生／女生', basic: [['His', '牠的', ICON.he], ['Her', '牠的', ICON.she]], adv: [] };
SUB.pr = { lb: '男生／女生', basic: [['He', '牠', ICON.he], ['She', '牠', ICON.she]], adv: [] };
SUB.col = { lb: '📘 課本', la: '🎨 還有',
  basic: [['red', '紅色的', '🔴'], ['blue', '藍色的', '🔵'], ['green', '綠色的', '🟢'], ['yellow', '黃色的', '🟡'], ['purple', '紫色的', '🟣'], ['orange', '橘色的', '🟠']],
  adv: [['pink', '粉紅色的', '🩷'], ['black', '黑色的', '⚫'], ['white', '白色的', '⚪'], ['brown', '咖啡色的', '🟤'], ['gray', '灰色的', '🩶'], ['gold', '金色的', '🥇'],
    ['silver', '銀色的', '🥈'], ['black and white', '黑白的', '⚫⚪'], ['brown and white', '咖啡色 和 白色的', '🟤⚪'], ['orange and white', '橘色 和 白色的', '🟠⚪'], ['gray and white', '灰色 和 白色的', '🩶⚪']] };
SUB.lk = { lb: '📘 課本', la: '✨ 還有',
  basic: [['fish', '魚', '🐟'], ['balls', '球', '⚽'], ['apples', '蘋果', '🍎'], ['bugs', '蟲', '🐛'], ['yo-yos', '溜溜球', '🪀']],
  adv: [['carrots', '紅蘿蔔', '🥕'], ['bones', '骨頭', '🦴'], ['cookies', '餅乾', '🍪'], ['bananas', '香蕉', '🍌'], ['eggs', '蛋', '🥚'], ['boxes', '箱子', '📦'],
    ['seeds', '種子', '🌻'], ['worms', '蟲蟲', '🪱'], ['cheese', '起司', '🧀'], ['milk', '牛奶', '🥛'], ['grass', '草', '🌿'],
    /* 2026-12-08 第八十六次：Review 1 的 字 10（中文 照 review1/_data.js）＋動物 新 字 10；不 放 甜食 */
    ['strawberries', '草莓', '🍓'], ['music', '音樂', '🎵'], ['books', '書', '📚'], ['stuffed animals', '絨毛娃娃', '🧸'], ['basketball', '籃球', '🏀'],
    ['soccer', '足球', '🥅'], ['comics', '漫畫', '💥'], ['TV', '電視', '📺'], ['dogs', '狗', '🐕'], ['cats', '貓', '🐈'],
    ['socks', '襪子', '🧦'], ['hugs', '抱抱', '🤗'], ['toys', '玩具', '🧩'], ['flowers', '花', '🌸'], ['leaves', '葉子', '🍃'],
    ['watermelon', '西瓜', '🍉'], ['corn', '玉米', '🌽'], ['shoes', '鞋子', '👟'], ['baths', '洗澡', '🛁'], ['peanuts', '花生', '🥜'],
    /* 2026-12-17 第一百二十二次 ＋20：吃 的 8（不 放 甜食；rice water bread ＝ 不 加 s）、外面 6、一起 玩 6 */
    ['oranges', '柳丁', '🍊'], ['grapes', '葡萄', '🍇'], ['tomatoes', '番茄', '🍅'], ['pumpkins', '南瓜', '🎃'], ['nuts', '堅果', '🌰'],
    ['rice', '飯', '🍚'], ['water', '水', '💧'], ['bread', '麵包', '🍞'], ['trees', '樹', '🌳'], ['parks', '公園', '🏞️'],
    ['stars', '星星', '⭐'], ['rain', '雨', '🌧️'], ['snow', '雪', '❄️'], ['walks', '散步', '🚶'], ['naps', '午覺', '😴'],
    ['games', '遊戲', '🎮'], ['songs', '歌', '🎶'], ['friends', '朋友', '👫'], ['kids', '小朋友', '🧒'], ['kites', '風箏', '🪁']] };
SUB.cn = { lb: '📘 課本', la: '✨ 還有',
  basic: [['sing', '唱歌', '🎤'], ['read', '閱讀', '📖'], ['draw', '畫畫', '✏️'], ['write', '寫字', '✍️'], ['dance', '跳舞', '💃']],
  adv: [['swim', '游泳', '🏊'], ['run', '跑步', '🏃'], ['jump', '跳', '🦘'], ['fly', '飛', '🕊️'], ['climb', '爬', '🧗'], ['hop', '單腳 跳', '🐇'],
    ['dig', '挖洞', '⛏️'], ['talk', '說話', '🗣️'], ['roll', '打滾', '🔄'], ['play ball', '玩 球', '⚽'], ['play', '玩', '🎈'],
    /* 2026-12-08 第八十六次：Review 1 的 字 10（中文 照 review1/_data.js）＋動物 新 字 10 */
    ['play basketball', '打 籃球', '🏀'], ['play soccer', '踢 足球', '🥅'], ['play the piano', '彈 鋼琴', '🎹'], ['play the drums', '打 鼓', '🥁'], ['play the guitar', '彈 吉他', '🎸'],
    ['do taekwondo', '學 跆拳道', '🥋'], ['speak English', '說 英文', '🔤'], ['do magic tricks', '變 魔術', '🎩'], ['play tag', '玩 鬼抓人', '👉'], ['cook', '做菜', '🍳'],
    ['skate', '溜滑板', '🛹'], ['surf', '衝浪', '🏄'], ['ski', '滑雪', '⛷️'], ['spin', '轉圈圈', '🌀'], ['wave', '揮手', '👋'],
    ['smile', '微笑', '😊'], ['clap', '拍手', '👏'], ['catch', '接住', '🥎'], ['shake hands', '握手', '🤝'], ['sit', '坐下', '🪑'],
    /* 2026-12-17 第一百二十二次 ＋20：動作 10、寵物 的 本領 4、片語 6（play＋球類 ＝ 玩，照 Review 1）*/
    ['walk', '走路', '🚶'], ['kick', '踢', '🦵'], ['throw', '丟', '🤾'], ['hide', '躲起來', '🙈'], ['hug', '抱抱', '🤗'],
    ['kiss', '親親', '😘'], ['wink', '眨眼', '😉'], ['bow', '鞠躬', '🙇'], ['paint', '畫 水彩', '🎨'], ['count', '數數', '🔢'],
    ['fetch', '撿 回來', '🎾'], ['bark', '汪汪 叫', '🔊'], ['roar', '吼叫', '🦁'], ['run fast', '跑 很快', '⚡'], ['jump high', '跳 很高', '⬆️'],
    ['ride a bike', '騎 腳踏車', '🚲'], ['fly a kite', '放 風箏', '🪁'], ['jump rope', '跳繩', '🤸'], ['play baseball', '打 棒球', '⚾'], ['play badminton', '打 羽球', '🏸']] };

/* 片語：每 一個 字 正下方 對齊 它 自己 的 中文（引擎 GLMAP）*/
var GL = { 'black and white': [['black', '黑'], ['and', '和'], ['white', '白的']], 'brown and white': [['brown', '咖啡色'], ['and', '和'], ['white', '白色的']],
  'orange and white': [['orange', '橘色'], ['and', '和'], ['white', '白色的']], 'gray and white': [['gray', '灰色'], ['and', '和'], ['white', '白色的']],
  'play ball': [['play', '玩'], ['ball', '球']],
  /* 第八十六次：照 review1/_data.js 的 逐字 中文（play＋球類 ＝ 玩，B 組 規則；the 下面 空白）*/
  'stuffed animals': [['stuffed', '塞滿的'], ['animals', '動物']], 'play basketball': [['play', '玩'], ['basketball', '籃球']], 'play soccer': [['play', '玩'], ['soccer', '足球']],
  'play the piano': [['play', '彈'], ['the', ''], ['piano', '鋼琴']], 'play the drums': [['play', '打'], ['the', ''], ['drums', '鼓']], 'play the guitar': [['play', '彈'], ['the', ''], ['guitar', '吉他']],
  'do taekwondo': [['do', '學'], ['taekwondo', '跆拳道']], 'speak English': [['speak', '說'], ['English', '英文']], 'do magic tricks': [['do', '變'], ['magic', '魔術的'], ['tricks', '把戲']],
  'play tag': [['play', '玩'], ['tag', '鬼抓人']], 'shake hands': [['shake', '握'], ['hands', '手']],
  /* 第一百二十二次 */
  'run fast': [['run', '跑'], ['fast', '很快']], 'jump high': [['jump', '跳'], ['high', '很高']], 'ride a bike': [['ride', '騎'], ['a', ''], ['bike', '腳踏車']],
  'fly a kite': [['fly', '放'], ['a', ''], ['kite', '風箏']], 'jump rope': [['jump', '跳'], ['rope', '繩']], 'play baseball': [['play', '玩'], ['baseball', '棒球']], 'play badminton': [['play', '玩'], ['badminton', '羽球']] };
SUB.pet.basic.concat(SUB.pet.adv).forEach(function (w) { var z = w[1].split(' '); GL[w[0]] = w[0] === 'a guinea pig' ? [['a', z[0]], ['guinea', z[1]], ['pig', '']] : [['a', z[0]], [w[0].slice(2), z[1]]]; });

/* ── 句型卡（一句 一張；pick:1 ＝〔🔤 選單字〕）── */
var HE = function () { return t('He', '牠', ICON.he, { slot: 'pr' }); };
var CARDS = [
  { type: 'sent', kind: R2, zh: '關於 我的 ______', slot: 'pt1', pick: 1, tk: [t('About', '關於', '📄'), t('My', '我的', ICON.my), BL('pt1')] },
  { type: 'sent', kind: R2, zh: '我的 名字 是 ______。', slot: 'nm4', tk: [t('My', '我的', ICON.my), t('name', '名字', require('../../sentences/_nametag').TAG), t('is', '是', ICON.is), BL('nm4'), DOT()] },
  { type: 'sent', kind: R2, zh: '我 養 ______。', slot: 'pet', pick: 1, tk: [t('I', '我', '🙋'), t('have', '養', '🤲'), BL('pet'), DOT()] },
  { type: 'sent', kind: R2, zh: '牠的 名字 是 ______。', slots: ['hh', 'pnm'], pick: 1, tk: [t('His', '牠的', ICON.he, { slot: 'hh' }), t('name', '名字', require('../../sentences/_nametag').TAG), t('is', '是', ICON.is), BL('pnm'), DOT()] },
  { type: 'sent', kind: R2, zh: '牠 是 ______。', slots: ['pr', 'col'], pick: 1, tk: [HE(), t("'s", '是', ICON.is, { tight: 1 }), BL('col'), DOT()] },
  { type: 'sent', kind: R2, zh: '牠 喜歡 ______。', slots: ['pr', 'lk'], pick: 1, tk: [HE(), t('likes', '喜歡', '❤️'), BL('lk'), DOT()] },
  { type: 'sent', kind: R2, zh: '牠 會 ______。', slots: ['pr', 'cn'], pick: 1, tk: [HE(), t('can', '會', '💪'), BL('cn'), DOT()] }
];
var SCN = [
  { at: '📝 寫 一篇 小 短文', bg: '📒', l: '👧', b: 'About My Dog', r: '🐶', rt: '📝', use: '題目：關於 我的 ……（每 個 字 第一個 字母 大寫）' },
  { at: '🎤 先 介紹 自己', bg: '💬', l: '👦', b: 'My name is Ken.', r: '👧', rt: '👂', use: '先 說 自己 的 名字。' },
  { at: '🏠 我 家 的 寵物', bg: '🏠', l: '👧', b: 'I have a dog.', r: '🐶', rt: '❤️', use: 'I have a ___. ＝ 我 養 一隻 ___。' },
  { at: '🐾 寵物 的 名字', bg: '🏷️', l: '👧', b: 'His name is Lucky.', r: '🐶', rt: '🍀', use: '男生 用 His，女生 用 Her。' },
  { at: '🎨 寵物 的 顏色', bg: '🎨', l: '👧', b: 'He’s brown.', r: '🐶', rt: '🟤', use: '男生 用 He’s，女生 用 She’s。' },
  { at: '❤️ 寵物 喜歡 什麼', bg: '❤️', l: '👧', b: 'He likes balls.', r: '🐶', rt: '⚽', use: 'He／She 後面 的 like 要 加 s：likes。' },
  { at: '💪 寵物 會 什麼', bg: '💪', l: '👧', b: 'He can run.', r: '🐶', rt: '🏃', use: 'can ＋ 動作：會 做 什麼。' }
];
CARDS.forEach(function (c, i) { c.scene = SCN[i]; });
/* 第一頁：全部 的 句子（唸到 哪 一句 那 一句 才 亮，跟 Review 1 一樣）*/
CARDS.unshift({ type: 'focus', kind: R2, title: 'Review 2 全部 的 句子', rd: 1,
  rows: [['About My ______', '關於 我的 ______', '📄'], ['My name is ______.', '我的 名字 是 ______。', ICON.my], ['I have ______.', '我 養 ______。', '🤲'],
    ['His name is ______.', '牠的 名字 是 ______。', '🏷️'], ['He’s ______.', '牠 是 ______。', '🎨'], ['He likes ______.', '牠 喜歡 ______。', '❤️'], ['He can ______.', '牠 會 ______。', '💪']] });

var TABS1 = [{ n: '1', lb: 'About My Pet', cards: CARDS }];

/* 頁面：引擎 小 地方 跟 三年級 老師 版 同 一份（g3l34/teach 的 mkFix）*/
var G3T = require('../../g3l34/teach/_data.js');
var ALLW = [];
(function walk(o) { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) { o.forEach(walk); return; }
  if (typeof o.en === 'string' && !o.blank) ALLW.push(o.en);
  if (o.type === 'focus' && o.rows) o.rows.forEach(function (r) { String(r[0]).split(/\s+/).forEach(function (w) { w = w.replace(/[.,?!_]/g, '').replace(/’/g, "'"); if (/^[A-Za-z']+$/.test(w)) w.split(/(?=')/).forEach(function (x) { ALLW.push(x); }); }); });
  for (var k in o) if (k !== 'scene') walk(o[k]); })(CARDS);
Object.keys(SUB).forEach(function (k) { SUB[k].basic.concat(SUB[k].adv).forEach(function (w) { String(w[0]).split(/\s+/).forEach(function (x) { if (x) ALLW.push(x); }); }); });
ALLW.push('She', 'Her');
var CZ = require('../../lesson/_cardzy.js')(ALLW);
var WP = require('../../lesson/_wpop.js');
var FIX0 = G3T.mkFix(CZ.HTML + WP.html('../../phonics/au/'));
var FIX = function (h) { return FIX0(h); };
var PAGES = [{ file: 'index.html', unit: 'Review 2', title: '四年級 Review 2｜About My Pet（預覽）', other: '../index.html', otherName: '⬅ Review 2 大廳', tabs: TABS1, noRv: 1, fix: FIX }];
var CSS = G3T.baseCSS + CZ.CSS + WP.CSS;

module.exports = { GL: GL, GLON: 1, SIL: SIL, CONTR: CONTR, ICON: ICON, SUB: SUB, U1: [], U2: [], RV1: [], RV2: [], TABS1: TABS1, PAGES: PAGES, CSS: CSS, TRX: {},
  GLX: { about: '關於', my: '我的', name: '名字', is: '是', have: '養', his: '牠的', her: '牠的', he: '牠', she: '牠', likes: '喜歡', can: '會', a: '一隻' }, ALL: CARDS, SUBR2: SUB };
