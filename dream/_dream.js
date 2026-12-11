/* dream/_dream.js — 🌟 我 的 夢想（2026-12-11 第一百零五次 B；老師：夢想 句型 甲 三句＋丙 field、照片 甲、三年級 甲 兩句）
 * 四年級：I’m Ken. I want to be a baseball player. I’m playing baseball in the park in America.
 * 三年級：I’m Ken. I want to be a baseball player.（want to be ＝ 一整塊 學）
 * 20 個 職業 ＝ dream/_jobs.js（研究 dream/研究_兒童夢想職業.md）；照片 ＝ dream/ph/（Pexels，一張 一張 看過，credits.json）
 * act ＝ 正在 做 的 事（I’m ___.）；pl ＝ 跟 這個 職業 合 的 地點（老師 第七節：拉霸機 亂 轉 會 出現 playing baseball in the kitchen ➜ 地點 只 給 合 的）
 * nc ＝ 不 加 國家（太空人 in space、飛行員 in the sky 再 加 in Japan 不 自然）*/
const P = { park: ['in the park', '在 公園'], field: ['in the field', '在 空地（草地）'], stadium: ['in the stadium', '在 球場'], gym: ['in the gym', '在 體育館'],
  hospital: ['in the hospital', '在 醫院'], classroom: ['in the classroom', '在 教室'], room: ['in my room', '在 我的 房間'], stage: ['on the stage', '在 舞台 上'],
  bakery: ['in the bakery', '在 麵包店'], kitchen: ['in the kitchen', '在 廚房'], restaurant: ['in the restaurant', '在 餐廳'], ahosp: ['in the animal hospital', '在 動物 醫院'],
  lab: ['in the lab', '在 實驗室'], space: ['in space', '在 太空'], sky: ['in the sky', '在 天空'], street: ['in the street', '在 街上'] };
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
  ['singer', '歌手', '🎤', 'singing a song', '唱 一首 歌', ['stage', 'park']],
  ['dancer', '舞者', '💃', 'dancing', '跳舞', ['stage', 'park']],
  ['vet', '獸醫', '🐶', 'helping a sick dog', '幫助 一隻 生病 的 狗', ['ahosp']],
  ['scientist', '科學家', '🔬', 'doing an experiment', '做 一個 實驗', ['lab']],
  ['astronaut', '太空人', '🚀', 'flying a spaceship', '開 太空船', ['space'], 1],
  ['police officer', '警察', '👮', 'helping people', '幫助 別人', ['street', 'park']],
  ['nurse', '護理師', '🏥', 'taking care of a sick girl', '照顧 一個 生病 的 女孩', ['hospital']],
  ['engineer', '工程師', '🛠️', 'building a robot', '做 一個 機器人', ['lab']],
  ['pilot', '飛行員', '✈️', 'flying a plane', '開 飛機', ['sky'], 1]];
/* 國家：第三、四課 🎰 拉霸機 國家（g4l34/teach/_more.js ct7）裡 選 5 個＋台灣 */
const C = [['America', '美國'], ['Japan', '日本'], ['England', '英格蘭（英國）'], ['France', '法國'], ['Canada', '加拿大'], ['Taiwan', '台灣']];
/* 建議 名字（老師 第九十五次：沒有 英文 名字 ＝ 點 一個 建議 的）*/
const NB = ['Ken', 'Leo', 'Max', 'Ben', 'Sam', 'Tom', 'Jack', 'Eric', 'Ryan', 'Alex'], NG = ['Emma', 'Amy', 'Mia', 'Lily', 'Anna', 'Zoe', 'Kate', 'Ivy', 'Ella', 'Nina'];
const CRED = require('./ph/credits.json');
const art = en => /^[aeiou]/i.test(en) ? 'an' : 'a';
const JOBS = J.map(x => ({ en: x[0], zh: x[1], ic: x[2], act: x[3], actz: x[4], pl: x[5].map(k => P[k]), nc: !!x[6], a: art(x[0]),
  ph: (CRED[x[0]] || []).map(c => c.f), cr: CRED[x[0]] || [] }));
JOBS.forEach(j => { if (!j.ph.length) throw new Error('沒有 照片：' + j.en); });
/* 三 句 */
const s1 = nm => 'I’m ' + nm + '.';
const s2 = j => 'I want to be ' + j.a + ' ' + j.en + '.';
const s3 = (j, p, c) => 'I’m ' + j.act + ' ' + p[0] + (j.nc ? '' : ' in ' + c[0]) + '.';
const z2 = j => '我 想要 當 一位 ' + j.zh.replace(/（.*）/, '') + '。';
/* 中文 照 中文 的 順序：我 在 美國 的 公園 正在 打 棒球。（我的 房間 ＝ 我 在 美國，在 我的 房間 正在 …）*/
const z3 = (j, p, c) => { const pl = p[1].replace(/^在 /, ''); return '我 ' + (j.nc ? p[1] : '在 ' + c[1].replace(/（.*）/, '') + (/^我的/.test(pl) ? '，在 ' : ' 的 ') + pl) + ' 正在 ' + j.actz + '。'; };
/* 全部 會 唸到 的 句子（語音 檔）*/
function allSay() { const S = []; NB.concat(NG).forEach(n => S.push(s1(n))); JOBS.forEach(j => { S.push(s2(j)); j.pl.forEach(p => (j.nc ? [null] : C).forEach(c => S.push(s3(j, p, c)))); }); return S; }
module.exports = { P, JOBS, C, NB, NG, s1, s2, s3, z2, z3, allSay };
