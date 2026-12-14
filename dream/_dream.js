/* dream/_dream.js — 🌟 我 的 夢想（2026-12-11 第一百零五次 B；老師：夢想 句型 甲 三句＋丙 field、照片 甲、三年級 甲 兩句）
 * 三、四年級（第一百零八次 老師 Q1 乙＋三年級 固定 必寫）：I’m Ken. I want to be a baseball player. I want to play baseball in the park in America.
 * 20 個 職業 ＝ dream/_jobs.js（研究 dream/研究_兒童夢想職業.md）；照片 ＝ dream/ph/（Pexels，一張 一張 看過，credits.json）
 * act ＝ 正在 做 的 事（I’m ___.）；pl ＝ 跟 這個 職業 合 的 地點（老師 第七節：拉霸機 亂 轉 會 出現 playing baseball in the kitchen ➜ 地點 只 給 合 的）
 * nc ＝ 不 加 國家（太空人 in space、飛行員 in the sky 再 加 in Japan 不 自然）*/
const P = { park: ['in the park', '在 公園'], field: ['in the field', '在 空地（草地）'], stadium: ['in the stadium', '在 球場'], gym: ['in the gym', '在 體育館'],
  hospital: ['in the hospital', '在 醫院'], classroom: ['in the classroom', '在 教室'], room: ['in my room', '在 我的 房間'], stage: ['on the stage', '在 舞台 上'],
  bakery: ['in the bakery', '在 麵包店'], kitchen: ['in the kitchen', '在 廚房'], restaurant: ['in the restaurant', '在 餐廳'], ahosp: ['in the animal hospital', '在 動物 醫院'],
  lab: ['in the lab', '在 實驗室'], space: ['in space', '在 太空'], sky: ['in the sky', '在 天空'], street: ['in the street', '在 街上'],
  /* 2026-12-14 第一百一十八次：15 個 新 職業 的 地點（照片 dream/_photos118.py）*/
  office: ['in the office', '在 辦公室'], library: ['in the library', '在 圖書館'], pharmacy: ['in the pharmacy', '在 藥局'], zoo: ['in the zoo', '在 動物園'],
  salon: ['in the hair salon', '在 美髮店'], kinder: ['in the kindergarten', '在 幼兒園'], city: ['in the city', '在 城市'], court: ['in the courtroom', '在 法庭'],
  flower: ['in the flower shop', '在 花店'], plane: ['on the plane', '在 飛機 上'], farm: ['on the farm', '在 農場'] };
const J = [
  ['baseball player', '棒球 選手', '⚾', 'playing baseball', '打 棒球', ['park', 'field', 'stadium']],
  ['soccer player', '足球 選手', '⚽', 'playing soccer', '踢 足球', ['park', 'field', 'stadium']],
  ['basketball player', '籃球 選手', '🏀', 'playing basketball', '打 籃球', ['park', 'gym']],
  ['doctor', '醫生', '🩺', 'helping sick people', '幫助 生病 的 人', ['hospital']],
  ['teacher', '老師', '🧑‍🏫', 'teaching English', '教 英文', ['classroom']],
  ['YouTuber', 'YouTuber（影片 創作者）', '📹', 'making a video', '做 一部 影片', ['room', 'park']],
  ['esports player', '電競 選手', '🎮', 'playing video games', '玩 電玩', ['stage', 'room']],
  ['baker', '麵包 糕點 師', '🧁', 'baking a cake', '烤 一個 蛋糕', ['bakery', 'kitchen']],
  ['cook', '廚師', '🍳', 'cooking noodles', '煮 麵', ['kitchen', 'restaurant']],
  ['artist', '畫家', '🎨', 'drawing a picture', '畫 一幅 圖', ['park', 'room']],
  ['cartoonist', '漫畫家', '✏️', 'drawing comics', '畫 漫畫', ['room']],
  ['singer', '歌手', '🎤', 'singing', '唱歌', ['stage', 'park']]  /* 第一百零六次 老師：I’m singing a song. ➜ I’m singing. */,
  ['dancer', '舞者', '💃', 'dancing', '跳舞', ['stage', 'park']],
  ['vet', '獸醫', '🐶', 'helping a sick dog', '幫助 一隻 生病 的 狗', ['ahosp']],
  ['scientist', '科學家', '🔬', 'doing an experiment', '做 一個 實驗', ['lab']],
  ['astronaut', '太空人', '🚀', 'flying a spaceship', '開 太空船', ['space'], 1],
  ['police officer', '警察', '👮', 'helping people', '幫助 別人', ['street', 'park']],
  ['nurse', '護理師', '🏥', 'taking care of a sick girl', '照顧 一個 生病 的 女孩', ['hospital']],
  ['engineer', '工程師', '🛠️', 'building a robot', '做 一個 機器人', ['lab']],
  ['pilot', '飛行員', '✈️', 'flying a plane', '開 飛機', ['sky'], 1],
  /* 2026-12-14 第一百一十八次 老師 Q-A 丙（15 個，老師 指定）：接 在 後面（題號 只 可以 接 在 後面）。地點 ＝ 合理 的 才 放 */
  ['programmer', '程式 設計師', '💻', 'writing code', '寫 程式', ['office', 'room']],
  ['game designer', '遊戲 設計師', '🕹️', 'making video games', '做 電動 遊戲', ['office', 'room']],
  ['pharmacist', '藥師', '💊', 'giving people medicine', '給 別人 藥', ['pharmacy', 'hospital']],
  ['zookeeper', '動物園 保育員', '🦒', 'feeding animals', '餵 動物', ['zoo']],
  ['hairdresser', '美髮師', '✂️', 'cutting hair', '剪 頭髮', ['salon']],
  ['kindergarten teacher', '幼教 老師', '🧸', 'playing with children', '和 小孩 玩', ['kinder', 'park']],
  ['firefighter', '消防員', '🚒', 'fighting fires', '撲滅 火災', ['city', 'street']],
  ['architect', '建築師', '📐', 'designing houses', '設計 房子', ['office', 'room']],
  ['coach', '教練', '📣', 'teaching basketball', '教 籃球', ['gym', 'park']],
  ['writer', '作家', '📖', 'writing stories', '寫 故事', ['room', 'library', 'park']],
  ['lawyer', '律師', '⚖️', 'helping people', '幫助 別人', ['court', 'office']],
  ['photographer', '攝影師', '📷', 'taking pictures', '拍 照片', ['park', 'zoo', 'street']],
  ['florist', '花店 店員', '💐', 'selling flowers', '賣 花', ['flower']],
  ['flight attendant', '空服員', '🛫', 'helping people', '幫助 別人', ['plane'], 1],
  ['farmer', '農夫', '🚜', 'growing vegetables', '種 蔬菜', ['farm', 'field']]];
/* 舊 的 20 個（題號 舊 的 在 前面）*/
const OLD = 20;
/* 第一百零六次 老師 3：秒懂 動畫 例句 每 個 英文 字 正下方 ＝ 這 個 字 的 中文（逐字）。
 * AW ＝ 正在 做 的 事 每 個 字 的 中文（taking care of ＝ 一個 片語 動詞，一塊 ＝ 照顧）；PW ＝ 地點 的 the 要 寫 的 量詞 */
const AW = { 'playing baseball': ['打', '棒球'], 'playing soccer': ['踢', '足球'], 'playing basketball': ['打', '籃球'], 'helping sick people': ['幫助', '生病的', '人'],
  'teaching English': ['教', '英文'], 'making a video': ['做', '一部', '影片'], 'playing video games': ['玩', '電動', '遊戲'], 'baking a cake': ['烤', '一個', '蛋糕'],
  'cooking noodles': ['煮', '麵'], 'drawing a picture': ['畫', '一幅', '圖'], 'drawing comics': ['畫', '漫畫'], 'singing': ['唱歌'], 'dancing': ['跳舞'],
  'helping a sick dog': ['幫助', '一隻', '生病的', '狗'], 'doing an experiment': ['做', '一個', '實驗'], 'flying a spaceship': ['開', '一艘', '太空船'], 'helping people': ['幫助', '別人'],
  'taking care of a sick girl': ['照顧', '一個', '生病的', '女孩'], 'building a robot': ['做', '一個', '機器人'], 'flying a plane': ['開', '一架', '飛機'],
  'writing code': ['寫', '程式'], 'making video games': ['做', '電動', '遊戲'], 'giving people medicine': ['給', '別人', '藥'], 'feeding animals': ['餵', '動物'],
  'cutting hair': ['剪', '頭髮'], 'playing with children': ['玩', '和', '小孩'], 'fighting fires': ['撲滅', '火災'], 'designing houses': ['設計', '房子'],
  'teaching basketball': ['教', '籃球'], 'writing stories': ['寫', '故事'], 'taking pictures': ['拍', '照片'], 'selling flowers': ['賣', '花'], 'growing vegetables': ['種', '蔬菜'] };
const PW = { park: ['在', '這座', '公園'], field: ['在', '這片', '空地'], stadium: ['在', '這座', '球場'], gym: ['在', '這間', '體育館'], hospital: ['在', '這間', '醫院'], classroom: ['在', '這間', '教室'],
  room: ['在', '我的', '房間'], stage: ['在…上', '這個', '舞台'], bakery: ['在', '這間', '麵包店'], kitchen: ['在', '這間', '廚房'], restaurant: ['在', '這間', '餐廳'], ahosp: ['在', '這間', '動物', '醫院'],
  lab: ['在', '這間', '實驗室'], space: ['在', '太空'], sky: ['在', '這片', '天空'], street: ['在', '這條', '街'],
  office: ['在', '這間', '辦公室'], library: ['在', '這間', '圖書館'], pharmacy: ['在', '這間', '藥局'], zoo: ['在', '這座', '動物園'], salon: ['在', '這間', '美髮', '店'],
  kinder: ['在', '這間', '幼兒園'], city: ['在', '這座', '城市'], court: ['在', '這間', '法庭'], flower: ['在', '這間', '花', '店'], plane: ['在…上', '這架', '飛機'], farm: ['在', '這座', '農場'] };
/* 第一百零六次 老師 6(9)：地點 也 有 真實 照片（dream/_places.py ➜ ph/pl_<地點>_w.jpg，出處 ph/places.json）＝ P[k][3]、P[k][4] 出處 網址 */
const PLC = require('./ph/places.json');
Object.keys(P).forEach(k => { if (!PLC[k]) throw new Error('地點 沒有 照片：' + k); P[k][3] = PLC[k].f; P[k][4] = PLC[k].url; });
Object.keys(PW).forEach(k => { if (P[k][0].split(' ').length !== PW[k].length) throw new Error('地點 逐字 中文 數 不對：' + k); P[k][2] = PW[k]; });
/* 國家：第三、四課 🎰 拉霸機 國家（g4l34/teach/_more.js ct7）裡 選 5 個＋台灣 */
const C = [['America', '美國'], ['Japan', '日本'], ['England', '英格蘭（英國）'], ['France', '法國'], ['Canada', '加拿大'], ['Taiwan', '台灣']];
/* 建議 名字（老師 第九十五次：沒有 英文 名字 ＝ 點 一個 建議 的）*/
const NB = ['Ken', 'Leo', 'Max', 'Ben', 'Sam', 'Tom', 'Jack', 'Eric', 'Ryan', 'Alex'], NG = ['Emma', 'Amy', 'Mia', 'Lily', 'Anna', 'Zoe', 'Kate', 'Ivy', 'Ella', 'Nina'];
const CRED = require('./ph/credits.json');
const art = en => /^[aeiou]/i.test(en) ? 'an' : 'a';
/* 2026-12-12 第一百零八次 老師 Q1 乙：第三句 ＝ I want to ___ in／at／on the ___ in 國家.（do ＝ 原形：playing ➜ play）*/
const VB = { playing: 'play', helping: 'help', teaching: 'teach', making: 'make', baking: 'bake', cooking: 'cook', drawing: 'draw', singing: 'sing', dancing: 'dance', doing: 'do', flying: 'fly', taking: 'take', building: 'build',
  writing: 'write', giving: 'give', feeding: 'feed', cutting: 'cut', fighting: 'fight', designing: 'design', selling: 'sell', growing: 'grow' };
const base = act => { const w = act.split(' '); if (!VB[w[0]]) throw new Error('沒有 原形：' + act); return [VB[w[0]]].concat(w.slice(1)).join(' '); };
const JOBS = J.map(x => ({ en: x[0], zh: x[1], ic: x[2], act: x[3], do: base(x[3]), actz: x[4], aw: AW[x[3]], pl: x[5].map(k => P[k]), nc: !!x[6], a: art(x[0]),
  ph: (CRED[x[0]] || []).map(c => c.f), cr: CRED[x[0]] || [] }));
JOBS.forEach(j => { if (!j.ph.length) throw new Error('沒有 照片：' + j.en); if (!j.aw || j.aw.length !== j.act.replace('taking care of', 'taking_care_of').split(' ').length) throw new Error('沒有 逐字 中文：' + j.act); });
/* 三 句 */
const s1 = nm => 'I’m ' + nm + '.';
const s2 = j => 'I want to be ' + j.a + ' ' + j.en + '.';
const s3 = (j, p, c) => 'I want to ' + j.do + ' ' + p[0] + (j.nc ? '' : ' in ' + c[0]) + '.';
/* 語音 乙（老師）：地點 句 預錄（沒有 句點）＋「in 國家.」接 在 後面 唸 */
const s3p = (j, p) => 'I want to ' + j.do + ' ' + p[0] + (j.nc ? '.' : '');
const z2 = j => '我 想要 當 一位 ' + j.zh.replace(/（.*）/, '') + '。';
/* 中文 照 中文 的 順序：我 在 美國 的 公園 正在 打 棒球。（我的 房間 ＝ 我 在 美國，在 我的 房間 正在 …）*/
const z3 = (j, p, c) => { const pl = p[1].replace(/^在 /, ''); return '我 想要 ' + (j.nc ? p[1] : '在 ' + c[1].replace(/（.*）/, '') + (/^我的/.test(pl) ? '，在 ' : ' 的 ') + pl) + ' ' + j.actz + '。'; };
/* 全部 會 唸到 的 句子（語音 檔）*/
function allSay() { const S = []; NB.concat(NG).forEach(n => S.push(s1(n))); JOBS.forEach(j => { S.push(s2(j)); j.pl.forEach(p => S.push(s3p(j, p))); }); C.forEach(c => S.push('in ' + c[0] + '.')); return S; }
module.exports = { OLD, P, JOBS, C, NB, NG, s1, s2, s3, s3p, z2, z3, allSay };
