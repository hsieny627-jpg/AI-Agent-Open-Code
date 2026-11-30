/* phonics/_why_build.js — 2026-11-30 第六十六次 第 8、9 點：🎬 秒懂 動畫 三 部（預覽 why.html：老師 說「同意」才 放 進 學生 頁面）
 *   ① 為什麼 要 學 44 個 音？（26 個 字母 ≠ 44 個 聲音：一個 字母 很多 聲音、兩個 字母 一個 聲音 ➜ 學會 聲音 才 會 唸 新 字、拼 新 字）
 *   ② 雙語 注音 是 什麼？可以 相信 嗎？（用 你 已經 會 的 注音 標 英文；中文 沒有 的 聲音 加 小 記號；每 一個 方塊 都 對 得 到 KK 音標；誰 推廣 的；研究）
 *   ③ 拼音 的 結構：注音 ＝ 子音（藍框）＋母音（紅框）；英文 ＝ 子音＋母音＋子音（bat bet bit bot but、blast）；一個 母音 ＝ 一個 音節；沒有 母音 唸 不 出來
 * 事實 一律 有 出處（打開 原文 核對 過 的 才 寫 數字）；沒有 證據 的 不 放（蕭文乾 博士 研發「雙語 注音」的 緣由：公開 資料 查不到 ➜ 等 老師 給 出處）。
 *   TTS_MODELS=<模型> node phonics/_why_build.js */
const fs = require('fs'), path = require('path'), D = __dirname;
const PH = require('./_ph.js'), C = PH.CONS, V = PH.VOW;
const T = (k, o) => Object.assign({}, o);
/* 方框：[字母, 'c'子音｜'v'母音, 注音（大）, 注音（右上 小）, KK] */
const box = (l, t, zh, sup, kk) => [l, t, zh, sup || '', kk || ''];
const word = w => ({ bat: [box('b', 'c', 'ㄅ', '', 'b'), box('a', 'v', 'ㄚ', 'ㄝ', 'æ'), box('t', 'c', 'ㄊ', '', 't')], bet: [box('b', 'c', 'ㄅ', '', 'b'), box('e', 'v', 'ㄝ', '', 'ɛ'), box('t', 'c', 'ㄊ', '', 't')],
  bit: [box('b', 'c', 'ㄅ', '', 'b'), box('i', 'v', 'ㄜ', '一', 'ɪ'), box('t', 'c', 'ㄊ', '', 't')], bot: [box('b', 'c', 'ㄅ', '', 'b'), box('o', 'v', 'ㄚ', '', 'ɑ'), box('t', 'c', 'ㄊ', '', 't')],
  but: [box('b', 'c', 'ㄅ', '', 'b'), box('u', 'v', 'ㄜ', '', 'ʌ'), box('t', 'c', 'ㄊ', '', 't')], cat: [box('c', 'c', 'ㄎ', '', 'k'), box('a', 'v', 'ㄚ', 'ㄝ', 'æ'), box('t', 'c', 'ㄊ', '', 't')],
  blast: [box('b', 'c', 'ㄅ', '', 'b'), box('l', 'c', 'ㄌ', '', 'l'), box('a', 'v', 'ㄚ', 'ㄝ', 'æ'), box('s', 'c', 'ㄙ', '', 's'), box('t', 'c', 'ㄊ', '', 't')],
  blat: [box('b', 'c', 'ㄅ', '', 'b'), box('l', 'c', 'ㄌ', '', 'l'), box('a', 'v', 'ㄚ', 'ㄝ', 'æ'), box('t', 'c', 'ㄊ', '', 't')] })[w];
const S = [];
/* ① 為什麼 44 個 音 */
S.push({ part: 1, h: '英文 有 幾個 字母？幾個 聲音？', big: [['26', '個 字母', '🔤'], ['44', '個 聲音', '🔊']], z: '字母 只 有 26 個，聲音 卻 有 44 個！', n: '字母 是「寫」的 符號，聲音 是「唸」出來 的：兩個 不一樣 多' });
S.push({ part: 1, h: '一個 字母 ➜ 很多 種 聲音', words: [['cat', 'a ＝ ㄝㄚ'], ['cake', 'a ＝ ㄝ一'], ['car', 'a ＝ ㄚ'], ['ball', 'a ＝ ㄛ']], hl: 'a', z: '同 一個 a，在 四個 字 裡 唸 四種 聲音', n: '只 背 字母 的 名字（A ㄝ一）不夠：要 知道 它 在 字 裡 唸 什麼 聲音' });
S.push({ part: 1, h: '兩個 字母 ➜ 一個 聲音', words: [['ship', 'sh ＝ ㄕ'], ['chip', 'ch ＝ ㄔ'], ['thin', 'th ＝ 舌頭 輕 咬'], ['sing', 'ng ＝ ㄥ']], hl2: 1, z: 'sh、ch、th、ng：兩個 字母 合起來 只 唸 一個 聲音', n: '所以 44 個 聲音 裡，有 一些 是 兩個 字母 一起 寫' });
S.push({ part: 1, h: '學會 44 個 聲音 有 什麼 用？', list: ['👀 看到 沒 學過 的 字 ➜ 自己 唸 得 出來', '👂 聽到 一個 字 ➜ 自己 拼 得 出來', '🧠 單字 不用 死 背：聲音 對 上 字母 就 記住 了'], z: '聲音 ＋ 字母 ＝ 唸 新 字、拼 新 字 的 鑰匙', n: '研究：「聲音 對 上 字母」的 教法（phonics）讓 學生 唸 字、拼 字 進步 比較 多',
  src: 'National Reading Panel（2000），美國 國家 閱讀 小組 報告：https://www.nichd.nih.gov/publications/pubs/nrp/smallbook；Ehri（2014）字形 對應 記憶：https://doi.org/10.1080/10888438.2013.819356' });
/* ② 雙語 注音 */
S.push({ part: 2, h: '你 早就 會 一套 標 聲音 的 符號', zy: ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ', 'ㄚ', 'ㄝ', '一', 'ㄨ'], z: '注音 ＝ 你 從 一年級 就 會 的「聲音 符號」', n: '雙語 注音 ＝ 用 你 已經 會 的 注音，來 標 英文 的 聲音' });
S.push({ part: 2, h: '英文 的 聲音 ➜ 一個 注音 方塊', boxes: word('cat'), en: 'cat', z: 'cat ＝ ㄎ ＋ ㄝㄚ ＋ ㄊ', n: '一個 方塊 ＝ 一個 聲音；ㄝㄚ ＝ 右上 小 的 ㄝ 先 唸、大 的 ㄚ 後 唸' });
S.push({ part: 2, h: '中文 沒有 的 聲音 ➜ 加 小 記號', tiles: [['ㄈ', 'v', 'v', 'van'], ['ㄈ', 'f', 'f', 'fan']], z: 'v 和 f 都 像 ㄈ：小 記號 告訴 你 是 哪一個', n: 'v ＝ 上 牙 輕 咬 下唇、喉嚨 震動；f ＝ 只 有 風 的 聲音' });
S.push({ part: 2, h: '可以 相信 嗎？每 一格 都 對 得 到 KK 音標', boxes: word('bat'), showKK: 1, en: 'bat', z: '注音 下面 的 小字 /æ/ ＝ KK 音標（國際 通用 的 英文 音標）', n: '雙語 注音 是 照 KK 音標 一個 一個 對 出來 的：學過 KK 的 人 一看 就 懂' });
S.push({ part: 2, h: '誰 在 推廣？', who: ['蕭文乾 博士', '北京 清華 大學 翻譯 博士、師大 翻譯所 口譯組 碩士', '曾 在 師大 英語系 教書', '從事 雙語 教育 二十 多 年，研發 推廣「雙母語共學系統」'], z: '專門 研究 中文 和 英文 兩種 語言 的 老師', n: '出處：蕭文乾 博士 簡介（彰化縣 成功 國中 網站）', src: 'https://ctjhs.chc.edu.tw/storage/074514/posts/2763/files/蕭文乾博士簡介.pdf' });
S.push({ part: 2, h: '研究：母語 的 聲音 知識 會 幫 學 英文', list: ['🧠 你 會 把 中文 的 一個 一個 聲音 分 出來', '➡️ 這個 能力 會「搬」到 英文', '✅ 所以 用 注音 學 英文 聲音，是 從 你 最 熟悉 的 地方 開始'], z: '從 熟悉 的 注音 出發，比較 快、比較 不 怕', n: '後設 分析：母語 的 音韻 覺識 跟 第二 語言 的 閱讀、聲音 能力 有 關聯',
  src: 'Melby-Lervåg & Lervåg（2011）後設 分析：https://doi.org/10.1111/j.1467-9817.2010.01477.x' });
/* ③ 拼音 的 結構 */
S.push({ part: 3, h: '注音 拼音 ＝ 子音 ＋ 母音', zyw: [['ㄅ', 'ㄚ', '八'], ['ㄅ', 'ㄝ', ''], ['ㄅ', '一', '逼'], ['ㄅ', 'ㄨㄛ', '撥'], ['ㄇ', 'ㄚ', '媽'], ['ㄍ', 'ㄡ', '狗']], z: '藍框 子音 ＋ 紅框 母音 ＝ 一個 字 的 聲音', n: '你 每天 用 的 注音，大部分 都 是「子音＋母音」' });
S.push({ part: 3, h: '英文 拼音 ＝ 子音 ＋ 母音 ＋ 子音', set: ['bat', 'bet', 'bit', 'bot', 'but'], z: '藍 紅 藍：只 換 中間 的 紅框，就 變 一個 新 的 字', n: '英文 短 的 字 大部分 都 是 子音＋母音＋子音（CVC）' });
S.push({ part: 3, h: '兩個 子音 ＝ 兩個 藍框', set: ['blat', 'blast'], z: 'bl ＝ 兩個 藍框（開頭）；st ＝ 兩個 藍框（結尾）', n: '再 長 的 字 也 是：藍 藍 紅 藍 藍 ➜ 一樣 是「子音＋母音＋子音」' });
S.push({ part: 3, h: '一個 母音 ＝ 一個 音節', syl: [['ra', 'bbit'], ['ki', 'tchen']], z: '兩個 紅框 ＝ 兩拍（兩個 音節）', n: '數 紅框（母音），就 知道 這個 字 唸 幾拍' });
S.push({ part: 3, h: '沒有 母音 ➜ 唸 不 出來', bad: [['b t', '❌ 唸 不 出來'], ['bat', '✅ 有 母音 a']], zybad: [['ㄅ', '❌'], ['ㄅㄚ', '✅']], z: '母音 ＝ 讓 聲音 唱 出來 的 地方：中文、英文 都 一樣', n: '拼字 先 找 紅框：每 一拍 都 一定 有 一個 母音' });
S.push({ part: 3, h: '總結：英文 拼字 的 大方向', list: ['🔵 子音 ＋ 🔴 母音 ＋ 🔵 子音', '🔴 一個 母音 ＝ 一拍', '🔊 44 個 聲音 ➜ 用 你 會 的 注音 記'], z: '掌握 這 三件 事，英文 拼字 一點 都 不 難！', n: '接下來：照 路線 一組 一組 學 母音、子音' });
const SAY = new Set(); S.forEach(s => { (s.words || []).forEach(w => SAY.add(w[0])); (s.set || []).forEach(w => SAY.add(w)); if (s.en) SAY.add(s.en); (s.tiles || []).forEach(t => SAY.add(t[3])); (s.syl || []).forEach(x => SAY.add(x.join(''))); });
SAY.add('bat');
/* 聲音：用 拼音 地圖 已經 做好、電腦 聽寫 驗證 過 的 音檔（au/），不 另外 做（第一次 自己 做 的 bit 聽 成 bet、bot 聽 成 but ➜ 不 用）*/
const AUC = { cat: 'k-ae-t', cake: 'k-ai-k', car: 'k-ar', ball: 'b-ao-l', ship: 'sh-ih-p', chip: 'ch-ih-p', thin: 'th-ih-n', sing: 's-ih-ng', bat: 'b-ae-t', bet: 'b-eh-t', bit: 'b-ih-t', bot: 'b-aa-t', but: 'b-uh-t',
  blat: 'bl-ae-t', blast: 'bl-ae-st', van: 'v-ae-n', fan: 'f-ae-n', rabbit: 'bk_rabbit', kitchen: 'bk_kitchen' };
const WHYAU = {}; [...SAY].forEach(w => { const c = AUC[w]; if (!c || !fs.existsSync(path.join(D, 'au', c + '.mp3'))) { console.error('✗ 沒有 音檔：' + w); process.exit(1); } WHYAU[w.toLowerCase()] = [c + '.mp3', 1.4]; });
fs.mkdirSync(path.join(D, 'why_au'), { recursive: true }); fs.writeFileSync(path.join(D, 'why_au', 'aud.js'), '/* phonics/_why_build.js 產生 */\nwindow.WHYAU=' + JSON.stringify(WHYAU) + ';\n');
const BOX = {}; S.forEach(s => (s.set || []).forEach(w => BOX[w] = word(w)));
const html = fs.readFileSync(path.join(D, '_why.html'), 'utf8').replace('/*__DATA__*/', 'var SC=' + JSON.stringify(S) + ',BOX=' + JSON.stringify(BOX) + ';');
fs.writeFileSync(path.join(D, 'why.html'), html);
console.log('why.html ok：' + S.length + ' 頁（三 部）、語音 ' + SAY.size);
