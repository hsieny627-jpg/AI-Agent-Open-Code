/* review2/_secret_build.js — 🧩 句子 的 秘密（2026-12-10 第九十七次；老師 Q1～Q4、Q6 照 建議、Q5 大廳 一個 按鈕）
 *   TTS_MODELS=<模型> node review2/_secret_build.js   ➜ review2/secret.html ＋ review2/ss/（新 句子 的 語音）
 * 內容：🎬 秒懂 動畫 13 段（句子 ＝ 戰士：🧠 頭 ＝ 主詞、❤️ 心臟 ＝ 動詞；＝ be 動詞、➜ 動作；小 尾巴 s；can ＝ 🤝 幫手；名詞 三格；我 的 短文 三色 秀）
 *       🎮 12 個 遊戲（runtime ＝ review2/_secret.js，樣子 ＝ _secret.css）。成績 g4gm_r2-s1…s11（m:'g'，不用 重新 部署）。
 * 🔒 照 老師 決定：fish 不 叫「集合 名詞」（＝ 一樣 不 變）、can ＝ 幫手、My name 整塊 ＝ 主詞、He likes 的 s 有 一頁。 */
const fs = require('fs'), path = require('path');
const { pack } = require('../tools/audio_pack.js');
const DATA = require('./cards/_data.js').SUBR2;
const B = k => DATA[k].basic.map(w => [w[0], w[1]]);
const PET = B('pet'), NM = B('nm4'), PNM = B('pnm'), COL = B('col'), LK = B('lk').filter(w => w[0] !== 'yo-yos'), CN = B('cn');
const Z = {}; ['pet', 'col', 'lk', 'cn', 'pnm'].forEach(k => DATA[k].basic.concat(DATA[k].adv).forEach(w => { Z[w[0].toLowerCase()] = w[1]; }));
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const HE = s => s === 'He' || s === 'She' ? '牠' : s === 'I' ? '我' : s === 'We' ? '我們' : '';
/* ── 句子 庫（全部 有 語音：寫 短文 的 st/ 或 這裡 的 ss/）── */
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
const TAG = { s: '🧠 主詞', b: '＝ be 動詞', v: '➜ 動作', h: '幫手' };
const wd = (w, i, o) => { o = o || {}; let en = esc(w[0]).replace(/'/g, '’'); if (w[3]) en = en.replace(/s$/, '<span class="tail' + (o.pop ? ' pop' : '') + '">s</span>');
  return '<span class="wd ' + (o.nc ? '' : (w[2] || '')) + (o.gap && o.gap.indexOf(i) >= 0 ? ' gap' : '') + '" data-i="' + i + '">' + (o.tag && w[2] && !o.nc ? '<em class="tg">' + TAG[w[2]] + '</em>' : '') + '<b>' + en + '</b><i>' + esc(w[1]) + '</i></span>'; };
const sen = (W, o) => '<div class="sen">' + W.map((w, i) => wd(w, i, o)).join('') + '</div>';
const lead = h => '<div class="lead">' + h + '</div>', zz = t => '<div class="zz">' + esc(t) + '</div>';
const S1 = (q, o) => ({ h: sen(q.W, Object.assign({ tag: 1 }, o || {})) + zz(q.zh), say: q.en });
const I_CAT = story[1].W.slice(); const iCat = it('I have a cat.', [['I', '我', 's'], ['have', '養', 'v'], ['a cat', '一隻 貓', '']], '我 養 一隻 貓。');
const L = (en, W, zh) => it(en, W, zh);
const life = {
  run: L('I run.', [['I', '我', 's'], ['run', '跑步', 'v']], '我 跑步。'), eat: L('I eat.', [['I', '我', 's'], ['eat', '吃', 'v']], '我 吃 東西。'), swim: L('We swim.', [['We', '我們', 's'], ['swim', '游泳', 'v']], '我們 游泳。'),
  happy: L("I'm happy.", [['I', '我', 's'], ["'m", '是', 'b'], ['happy', '快樂的', '']], '我 很 快樂。'), hot: L("It's hot.", [['It', '天氣', 's'], ["'s", '是', 'b'], ['hot', '熱的', '']], '天氣 很 熱。'),
  apples: L('I like apples.', [['I', '我', 's'], ['like', '喜歡', 'v'], ['apples', '蘋果', '']], '我 喜歡 蘋果。'), ball: L('We play ball.', [['We', '我們', 's'], ['play', '玩', 'v'], ['ball', '球', '']], '我們 玩 球。'),
  ifish: L('I like fish.', [['I', '我', 's'], ['like', '喜歡', 'v'], ['fish', '魚', '']], '我 喜歡 魚。'), hfish: L('He likes fish.', [['He', '牠', 's'], ['likes', '喜歡', 'v', 1], ['fish', '魚', '']], '牠 喜歡 魚。'),
  sfish: L('She likes fish.', [['She', '牠', 's'], ['likes', '喜歡', 'v', 1], ['fish', '魚', '']], '牠 喜歡 魚。'), hrun: L('He can run.', [['He', '牠', 's'], ['can', '會', 'h'], ['run', '跑步', 'v']], '牠 會 跑步。'),
  name: story[0], lucky: L('His name is Lucky.', [['His name', '牠的 名字', 's'], ['is', '是', 'b'], ['Lucky', 'Lucky', '']], '牠的 名字 是 Lucky。'), white: L("He's white.", [['He', '牠', 's'], ["'s", '是', 'b'], ['white', '白色的', '']], '牠 是 白色的。') };
const plain = W => W.map(w => [w[0], w[1], '', w[3]]);
const scenes = [
  { id: 's1', t: '① 句子 ＝ ⚔️ 戰士', steps: [
    { h: lead('一個 英文 句子 就 像 一個 <span class="k">⚔️ 戰士</span>'), w: 1600 }, { h: '{{WAR:h0 v0}}', w: 900 },
    { act: [['#stage .war', 'hon', 'h0']], h: lead('🧠 <span class="bl">頭 ＝ 主詞</span>：誰？'), w: 2400 },
    { act: [['#stage .war', 'von up', 'v0']], h: lead('❤️ <span class="gr">心臟 ＝ 動詞</span>：是 什麼？做 什麼？'), w: 2800 } ] },
  { id: 's2', t: '② 找 頭 和 心臟：I have a cat.', steps: [
    { h: '{{WAR:h0 v0}}' + sen(plain(iCat.W)) + zz(iCat.zh), say: iCat.en },
    { act: [['#stage .wd[data-i="0"]', 's'], ['#stage .war', 'hon', 'h0']], h: lead('🧠 頭 ＝ <span class="bl">I（我）</span>'), w: 1800 },
    { act: [['#stage .wd[data-i="1"]', 'v'], ['#stage .war', 'von up', 'v0']], h: lead('❤️ 心臟 ＝ <span class="gr">have（養）</span>➜ 戰士 站 起來 了！'), w: 2400 } ] },
  { id: 's3', t: '③ 少 一個 ＝ 戰士 倒下', steps: [
    { h: '{{WAR:h0 down}}' + sen(iCat.W, { gap: [0] }) + lead('🤔 <span class="k">誰</span> 養 一隻 貓？少 了 🧠 頭'), w: 3200 },
    { clr: 1, h: '{{WAR:v0 down}}' + sen(iCat.W, { gap: [1] }) + lead('🤔 我 <span class="k">怎麼樣</span> 一隻 貓？少 了 ❤️ 心臟'), w: 3200 },
    { clr: 1, h: '{{WAR:hon von up}}' + sen(iCat.W, { tag: 1 }) + zz(iCat.zh), say: iCat.en },
    { h: lead('✅ 頭 ＋ 心臟 都 在 ＝ <span class="k">完整 的 句子</span>'), w: 2400 } ] },
  { id: 's4', t: '④ 兩個 字 也 是 句子', steps: [
    { h: lead('只要 有 🧠 頭 ＋ ❤️ 心臟，兩個 字 就 是 完整 的 句子！'), w: 1800 }, S1(life.run), S1(life.eat), S1(life.swim) ] },
  { id: 's5', t: '⑤ 三種 顏色', steps: [
    { h: '<div class="lgd"><span style="background:#1E5BB8">🧠 主詞</span><span style="background:#8A6400">＝ be 動詞</span><span style="background:#16774A">➜ 動作</span></div>', w: 2000 },
    { h: lead('🧠 主詞 不 一定 只 有 一個 字：<span class="bl">My name</span> 整塊 都 是 頭'), w: 2400 },
    S1(story[0]), S1(life.lucky), S1(life.white) ] },
  { id: 's6', t: '⑥ be 動詞 ＝ 等號', steps: [
    { h: lead('<span class="gd">is、’s</span> ＝ 是 ＝ <span class="gd">＝</span>'), w: 1800 }, S1(story[0]),
    { h: lead('My name <span class="gd">＝</span> Amy　（我的 名字 就 是 Amy）'), w: 2600 }, S1(life.white),
    { h: lead('He <span class="gd">＝</span> white　（牠 就 是 白色的）'), w: 2600 } ] },
  { id: 's7', t: '⑦ be 動詞 造句', steps: [
    { h: lead('<span class="bl">主詞</span> ＋ <span class="gd">be 動詞</span> ＋ 名字／顏色／心情'), w: 2000 }, S1(life.happy), S1(life.hot),
    { h: lead('’m、’s 也 是 be 動詞（I’m ＝ I am、It’s ＝ It is）'), w: 2800 } ] },
  { id: 's8', t: '⑧ 一般 動詞 ＝ 箭頭', steps: [
    { h: lead('<span class="gr">have、likes、run</span> ＝ 做 什麼 ＝ <span class="gr">➜</span>'), w: 1800 }, S1(iCat),
    { h: lead('I <span class="gr">➜</span> have <span class="gr">➜</span> a cat'), w: 2300 }, S1(life.hfish),
    { h: lead('He <span class="gr">➜</span> likes <span class="gr">➜</span> fish'), w: 2300 } ] },
  { id: 's9', t: '⑨ 一般 動詞 造句', steps: [
    { h: lead('<span class="bl">主詞</span> ＋ <span class="gr">動作</span>（＋ 東西）'), w: 2000 }, S1(life.apples), S1(life.ball) ] },
  { id: 's10', t: '⑩ 小 尾巴 s', steps: [
    S1(life.ifish), { h: lead('I ＋ like：<span class="k">不 加</span>'), w: 1600 },
    { h: sen(life.hfish.W, { tag: 1, pop: 1 }) + zz(life.hfish.zh), say: life.hfish.en },
    { h: lead('👦 He、👧 She ＋ 動作 ➜ 加 小 尾巴 <span class="rd">s</span>'), w: 2600 } ] },
  { id: 's11', t: '⑪ can ＝ 🤝 幫手', steps: [
    S1(life.hrun), { h: lead('can（會）是 🤝 <span class="k">幫手</span>，真正 的 動作 ＝ <span class="gr">run</span>'), w: 2800 },
    { h: lead('can 後面 的 動作 <span class="k">不 加 s</span>：He can run.'), w: 2600 } ] },
  { id: 's12', t: '⑫ 一個、很多個、一樣', steps: [
    { h: '<div class="box3"><div><h3>☝️ 一個</h3><div class="ex">a cat</div><small>a ＋ 名詞</small></div><div><h3>✌️ 很多個</h3><div class="ex">ball<span class="tail">s</span></div><small>名詞 ＋ s</small></div><div><h3>🐟 一樣 不 變</h3><div class="ex">fish</div><small>a fish ➜ two fish</small></div></div>', w: 800 },
    { say: 'a cat', sel: '.box3>div:nth-child(1) .ex', w: 400 }, { say: 'balls', sel: '.box3>div:nth-child(2) .ex', w: 400 }, { say: 'a fish', sel: '.box3>div:nth-child(3) .ex', w: 300 }, { say: 'two fish', sel: '.box3>div:nth-child(3) .ex', w: 600 },
    { h: lead('He likes <span class="k">fish</span>. 的 fish ＝ 魚（吃 的），也 不 加 s'), w: 2800 } ] },
  { id: 's13', t: '⑬ 我 的 短文 三色 秀', my: 1 } ];
/* 語音（新 的 句子；寫 短文 的 句子 用 st/）*/
const T = []; Object.keys(life).forEach(k => T.push(life[k].en)); pool.colF.forEach(q => T.push(q.en)); pool.like.forEach(q => T.push(q.en)); nouns.forEach(q => T.push(q.en));
T.push('a fish', 'two fish', 'a cat', 'balls');
const STA = fs.readFileSync(path.join(__dirname, 'st', 'aud.js'), 'utf8'), akey = s => String(s).replace(/’/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const need = T.filter(t => STA.indexOf(JSON.stringify(akey(t)) + ':') < 0);
const r = pack({ texts: need, dir: path.join(__dirname, 'ss'), lang: 'en', varName: 'SSAUD', speed: 0.9 });
/* 全部 句子 一定 有 語音（st/ 或 ss/）*/
const SSA = fs.readFileSync(path.join(__dirname, 'ss', 'aud.js'), 'utf8');
const all = [].concat(...Object.keys(pool).map(k => pool[k]), story, nouns).map(q => q.en).concat(T);
const nosnd = all.filter(t => STA.indexOf(JSON.stringify(akey(t)) + ':') < 0 && SSA.indexOf(JSON.stringify(akey(t)) + ':') < 0);
if (nosnd.length) { console.error('✗ 沒有 語音：' + nosnd.join('、')); process.exit(1); }
const gdesc = { 1: '頭、心臟 拖 進 戰士', 2: '主詞、be、動作 刷 顏色', 3: '句子 飛 過來 ＝ 還是 ➜', 4: '少 了 頭 還是 心臟？', 5: '完整 放行、不 完整 擋下', 6: '字塊 排 成 句子', 7: 'is、have、likes、can', 8: 'like 還是 likes', 9: '一個／很多個／一樣', 10: '背 自己 的 短文', 11: '跟著 說（錄音 打 分數）', 12: '大廳 的 25 題（照 期中 方式）' };
const SSD = { scenes, pool, nouns, story, distract, Z, gdesc };
const SCORE = require('../score/_client.js').home(4, '../', 'school');
const REC = fs.readFileSync(path.join(__dirname, '_rec.js'), 'utf8');
let html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>🧩 句子 的 秘密｜Review 2</title>
<style>${fs.readFileSync(path.join(__dirname, '_secret.css'), 'utf8')}</style></head><body><script>window.SCNOPW=1</script>
<div class="top"><a class="tb" href="index.html">⬅ Review 2</a><div class="tt" id="gT0">🧩 句子 的 秘密</div><div id="scbarW"></div></div>
<section class="scr" id="hub"><div class="hero"><h1>🧩 句子 的 秘密</h1><p>英文 句子 ＝ ⚔️ 戰士：🧠 頭（主詞）＋ ❤️ 心臟（動詞）</p>
<button class="bigb" id="goAni">🎬 看 秒懂 動畫<small>13 段・約 6 分鐘・建議 寫 短文 以前 看</small></button></div>
<div class="gh">🎮 12 個 遊戲（每 一個 都 記 成績）</div><div class="ggrid" id="ggrid"></div></section>
<section class="scr" id="ani"><div class="anih"><span id="aT"></span><span class="dots" id="aDots"></span></div><div id="stage"></div>
<div class="ctl"><button class="cb" id="aH">🧩 選單</button><button class="cb" id="aB">⬅ 上一頁</button><button class="cb" id="aP">⏸ 暫停</button><button class="cb" id="aR">🔁 再 一次</button><button class="cb" id="aS">🐢 慢</button><button class="cb nx" id="aN" disabled>▶ 下一頁</button></div></section>
<section class="scr" id="game"><div class="gbar"><button class="cb" id="gH">🧩 選單</button><span id="gT"></span><span class="qn" id="gN"></span><span class="sc" id="gS"></span></div><div class="tbar"><i id="gTm"></i></div><div class="gask" id="gA"></div><div id="gst"></div></section>
<section class="scr" id="end"><div class="endc" id="endc"></div></section>
<div id="fb"></div>
${SCORE}
<script src="st/aud.js"></script><script src="ss/aud.js"></script>
<script>${REC}</script>
<script>window.SSD=${JSON.stringify(SSD)};</script>
<script>${fs.readFileSync(path.join(__dirname, '_secret.js'), 'utf8')}</script>
<script>/* 登入 條 放 在 上面 那 一排 */(function(){var b=document.getElementById('scbar'),w=document.getElementById('scbarW');if(b&&w)w.appendChild(b)})();</script>
</body></html>`;
const out = path.join(__dirname, 'secret.html');
html = require('../lesson/_wrongzoom.js').inject(html, out);
fs.writeFileSync(out, html);
console.log('secret.html ok：動畫 ' + scenes.length + ' 段、句子 庫 ' + Object.keys(pool).map(k => k + ' ' + pool[k].length).join('、') + '、名詞 ' + nouns.length + '、新 語音 ' + need.length + ' 句（' + Math.round(html.length / 1024) + ' KB）');
try { require('./_andika.js')(); } catch (e) { }
