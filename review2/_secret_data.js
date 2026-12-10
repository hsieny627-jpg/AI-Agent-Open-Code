/* review2/_secret_data.js — 🧩 句子 的 秘密 的 句子 庫（2026-12-10 第九十九次 從 _secret_build.js 搬 出來，⚔️ 左右 對戰 vs/_more.js 也 用）*/
const DATA = require('./cards/_data.js').SUBR2;
const B = k => DATA[k].basic.map(w => [w[0], w[1]]);
const PET = B('pet'), NM = B('nm4'), PNM = B('pnm'), COL = B('col'), LK = B('lk').filter(w => w[0] !== 'yo-yos'), CN = B('cn');
const Z = {}; ['pet', 'col', 'lk', 'cn', 'pnm'].forEach(k => DATA[k].basic.concat(DATA[k].adv).forEach(w => { Z[w[0].toLowerCase()] = w[1]; }));
const HE = s => s === 'He' || s === 'She' ? '牠' : s === 'I' ? '我' : s === 'We' ? '我們' : '';
const it = (en, W, zh) => ({ en, W, zh });
const pool = {
  name: NM.map(n => it('My name is ' + n[0] + '.', [['My name', '我的 名字', 's'], ['is', '是', 'b'], [n[0], n[0], '']], '我的 名字 是 ' + n[0] + '。')),
  have: PET.map(p => it('I have ' + p[0] + '.', [['I', '我', 's'], ['have', '養', 'v'], [p[0], p[1], '']], '我 養 ' + p[1] + '。')),
  pnm: [], col: [], colF: [], lk: [], cn: [], like: [] };
['His', 'Her'].forEach(h => PNM.forEach(n => pool.pnm.push(it(h + ' name is ' + n[0] + '.', [[h + ' name', '牠的 名字', 's'], ['is', '是', 'b'], [n[0], n[0], '']], '牠的 名字 是 ' + n[0] + '。'))));
['He', 'She'].forEach(s => {
  COL.forEach(c => { pool.col.push(it(s + "'s " + c[0] + '.', [[s, '牠', 's'], ["'s", '是', 'b'], [c[0], c[1], '']], '牠 是 ' + c[1] + '。'));
    pool.colF.push(it(s + ' is ' + c[0] + '.', [[s, '牠', 's'], ['is', '是', 'b'], [c[0], c[1], '']], '牠 是 ' + c[1] + '。')); });
  LK.forEach(c => pool.lk.push(it(s + ' likes ' + c[0] + '.', [[s, '牠', 's'], ['likes', '喜歡', 'v', 1], [c[0], c[1], '']], '牠 喜歡 ' + c[1] + '。')));
  CN.forEach(c => pool.cn.push(it(s + ' can ' + c[0] + '.', [[s, '牠', 's'], ['can', '會', 'h'], [c[0], c[1], 'v']], '牠 會 ' + c[1] + '。'))); });
['I', 'We'].forEach(s => LK.forEach(c => pool.like.push(it(s + ' like ' + c[0] + '.', [[s, HE(s), 's'], ['like', '喜歡', 'v'], [c[0], c[1], '']], HE(s) + ' 喜歡 ' + c[1] + '。'))));
/* 名詞 三格（老師 Q1：不 用「集合 名詞」；fish ＝ 一樣 不 變）*/
const why = { 1: '☝️ 一個 ＝ a ＋ 名詞（a cat）', 2: '✌️ 很多個 ＝ 名詞 ＋ s（balls）', 3: '🐟 fish：一個 是 a fish，很多個 還是 fish（two fish）' };
const N = (en, zh, k) => ({ en, W: [[en, zh, '']], k: String(k), why: why[k], nc: 1 });
const nouns = [N('a cat', '一隻 貓', 1), N('a dog', '一隻 狗', 1), N('a rabbit', '一隻 兔子', 1), N('a bird', '一隻 鳥', 1), N('a turtle', '一隻 烏龜', 1),
  N('balls', '球（很多個）', 2), N('apples', '蘋果（很多個）', 2), N('bugs', '蟲（很多隻）', 2), N('two cats', '兩隻 貓', 2), N('two dogs', '兩隻 狗', 2),
  N('two fish', '兩條 魚', 3), N('three fish', '三條 魚', 3)];
const story = [it('My name is Amy.', [['My name', '我的 名字', 's'], ['is', '是', 'b'], ['Amy', 'Amy', '']], '我的 名字 是 Amy。'),
  it('I have a cat.', [['I', '我', 's'], ['have', '養', 'v'], ['a cat', '一隻 貓', '']], '我 養 一隻 貓。'),
  it('Her name is Coco.', [['Her name', '牠的 名字', 's'], ['is', '是', 'b'], ['Coco', 'Coco', '']], '牠的 名字 是 Coco。'),
  it("She's white.", [['She', '牠', 's'], ["'s", '是', 'b'], ['white', '白色的', '']], '牠 是 白色的。'),
  it('She likes fish.', [['She', '牠', 's'], ['likes', '喜歡', 'v', 1], ['fish', '魚', '']], '牠 喜歡 魚。'),
  it('She can run.', [['She', '牠', 's'], ['can', '會', 'h'], ['run', '跑步', 'v']], '牠 會 跑步。')];
const distract = ['He', 'She', 'I', 'My name', 'His name', 'Her name', 'is', 'likes', 'can', 'have', 'fish', 'balls', 'apples', 'run', 'sing', 'white', 'brown', 'red', 'a dog', 'a cat', 'Lucky', 'Max', 'Coco', 'Ken'];
/* ── 動畫 用 的 字 格子（跟 runtime 一樣）── */
const iCat = it('I have a cat.', [['I', '我', 's'], ['have', '養', 'v'], ['a cat', '一隻 貓', '']], '我 養 一隻 貓。');
const L = (en, W, zh) => it(en, W, zh);
const life = {
  run: L('I run.', [['I', '我', 's'], ['run', '跑步', 'v']], '我 跑步。'), eat: L('I eat.', [['I', '我', 's'], ['eat', '吃', 'v']], '我 吃 東西。'), swim: L('We swim.', [['We', '我們', 's'], ['swim', '游泳', 'v']], '我們 游泳。'),
  happy: L("I'm happy.", [['I', '我', 's'], ["'m", '是', 'b'], ['happy', '快樂的', '']], '我 很 快樂。'), hot: L("It's hot.", [['It', '天氣', 's'], ["'s", '是', 'b'], ['hot', '熱的', '']], '天氣 很 熱。'),
  apples: L('I like apples.', [['I', '我', 's'], ['like', '喜歡', 'v'], ['apples', '蘋果', '']], '我 喜歡 蘋果。'), ball: L('We play ball.', [['We', '我們', 's'], ['play', '玩', 'v'], ['ball', '球', '']], '我們 玩 球。'),
  ifish: L('I like fish.', [['I', '我', 's'], ['like', '喜歡', 'v'], ['fish', '魚', '']], '我 喜歡 魚。'), hfish: L('He likes fish.', [['He', '牠', 's'], ['likes', '喜歡', 'v', 1], ['fish', '魚', '']], '牠 喜歡 魚。'),
  sfish: L('She likes fish.', [['She', '牠', 's'], ['likes', '喜歡', 'v', 1], ['fish', '魚', '']], '牠 喜歡 魚。'), hrun: L('He can run.', [['He', '牠', 's'], ['can', '會', 'h'], ['run', '跑步', 'v']], '牠 會 跑步。'),
  name: story[0], lucky: L('His name is Lucky.', [['His name', '牠的 名字', 's'], ['is', '是', 'b'], ['Lucky', 'Lucky', '']], '牠的 名字 是 Lucky。'), white: L("He's white.", [['He', '牠', 's'], ["'s", '是', 'b'], ['white', '白色的', '']], '牠 是 白色的。') };
module.exports = { DATA, Z, pool, nouns, story, distract, iCat, life, it };
