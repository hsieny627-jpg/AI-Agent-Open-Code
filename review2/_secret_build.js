/* review2/_secret_build.js — 🧩 句子 的 秘密（2026-12-10 第九十七次；老師 Q1～Q4、Q6 照 建議、Q5 大廳 一個 按鈕）
 *   TTS_MODELS=<模型> node review2/_secret_build.js   ➜ review2/secret.html ＋ review2/ss/（新 句子 的 語音）
 * 內容：🎬 秒懂 動畫 13 段（句子 ＝ 戰士：🧠 頭 ＝ 主詞、❤️ 心臟 ＝ 動詞；＝ be 動詞、➜ 動作；小 尾巴 s；can ＝ 🤝 幫手；名詞 三格；我 的 短文 三色 秀）
 *       🎮 12 個 遊戲（runtime ＝ review2/_secret.js，樣子 ＝ _secret.css）。成績 g4gm_r2-s1…s11（m:'g'，不用 重新 部署）。
 * 🔒 照 老師 決定：fish 不 叫「集合 名詞」（＝ 一樣 不 變）、can ＝ 幫手、My name 整塊 ＝ 主詞、He likes 的 s 有 一頁。 */
const fs = require('fs'), path = require('path');
const { pack } = require('../tools/audio_pack.js');
const { DATA, Z, pool, nouns, story, distract, iCat, life, it } = require('./_secret_data.js');
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const HE = s => s === 'He' || s === 'She' ? '牠' : s === 'I' ? '我' : s === 'We' ? '我們' : '';
const TAG = { s: '🧠 主詞', b: '＝ 是（be 動詞）', v: '動作（動詞）', h: '幫手' };   /* 2026-12-10 第九十九次 老師 A 甲：＝ 是、動作；動詞 紅底 */
const wd = (w, i, o) => { o = o || {}; let en = esc(w[0]).replace(/'/g, '’'); if (w[3]) en = en.replace(/s$/, '<span class="tail' + (o.pop ? ' pop' : '') + '">s</span>');
  return '<span class="wd ' + (o.nc ? '' : (w[2] || '')) + (o.gap && o.gap.indexOf(i) >= 0 ? ' gap' : '') + '" data-i="' + i + '">' + (o.tag && w[2] && !o.nc ? '<em class="tg">' + TAG[w[2]] + '</em>' : '') + '<b>' + en + '</b><i>' + esc(w[1]) + '</i></span>'; };
const sen = (W, o) => '<div class="sen">' + W.map((w, i) => wd(w, i, o)).join('') + (o && o.p ? '<span class="pd">' + o.p + '</span>' : '') + '</div>';   /* 第九十九次 老師 1-3：句子 要 有 句點 */
const PU = en => (/[.?!]$/.exec(en) || [''])[0];
const lead = h => '<div class="lead">' + h + '</div>', zz = t => '<div class="zz">' + esc(t) + '</div>';
const S1 = (q, o) => ({ h: sen(q.W, Object.assign({ tag: 1, p: PU(q.en) }, o || {})) + zz(q.zh), say: q.en });
const I_CAT = story[1].W.slice();
const plain = W => W.map(w => [w[0], w[1], '', w[3]]);
const scenes = [
  { id: 's1', t: '① 句子 ＝ ⚔️ 戰士', steps: [
    { h: lead('一個 英文 句子 就 像 一個 <span class="k">⚔️ 戰士</span>'), w: 1600 }, { h: '{{WAR:h0 v0}}', w: 900 },
    { act: [['#stage .war', 'hon', 'h0']], h: lead('🧠 <span class="bl">頭 ＝ 主詞</span>：誰？'), w: 2400 },
    { act: [['#stage .war', 'von up', 'v0']], h: lead('❤️ <span class="gr">心臟 ＝ 動詞</span>：是 什麼？做 什麼？'), w: 2800 } ] },
  { id: 's2', t: '② 找 頭 和 心臟：I have a cat.', steps: [
    { h: '{{WAR:h0 v0}}' + sen(plain(iCat.W), { p: '.' }) + zz(iCat.zh), say: iCat.en },
    { act: [['#stage .wd[data-i="0"]', 's'], ['#stage .war', 'hon', 'h0']], h: lead('🧠 頭 ＝ <span class="bl">I（我）</span>'), w: 1800 },
    { act: [['#stage .wd[data-i="1"]', 'v'], ['#stage .war', 'von up', 'v0']], h: lead('❤️ 心臟 ＝ <span class="gr">have（養）</span>➜ 戰士 站 起來 了！'), w: 2400 } ] },
  { id: 's3', t: '③ 少 一個 ＝ 戰士 倒下', steps: [
    { h: '{{WAR:h0 down}}' + sen(iCat.W, { gap: [0], p: '.' }) + lead('🤔 <span class="k">誰</span> 養 一隻 貓？少 了 🧠 頭'), w: 3200 },
    { clr: 1, h: '{{WAR:v0 down}}' + sen(iCat.W, { gap: [1], p: '.' }) + lead('🤔 我 <span class="k">怎麼樣</span> 一隻 貓？少 了 ❤️ 心臟'), w: 3200 },
    { clr: 1, h: '{{WAR:hon von up}}' + sen(iCat.W, { tag: 1, p: '.' }) + zz(iCat.zh), say: iCat.en },
    { h: lead('✅ 頭 ＋ 心臟 都 在 ＝ <span class="k">完整 的 句子</span>'), w: 2400 } ] },
  { id: 's4', t: '④ 兩個 字 也 是 句子', steps: [
    { h: lead('只要 有 🧠 頭 ＋ ❤️ 心臟，兩個 字 就 是 完整 的 句子！'), w: 1800 }, S1(life.run), S1(life.eat), S1(life.swim) ] },
  { id: 's5', t: '⑤ 三種 顏色＝句子 結構', steps: [
    { h: '<div class="frm"><span class="fs">🧠 主詞<small>誰？</small></span><b>＋</b><span class="fv">❤️ 動詞<small>＝ 是／動作</small></span><b>＋</b><span class="fn">📦 名詞…<small>什麼？</small></span></div>' + lead('英文 句子 的 順序：<span class="bl">誰</span> ➜ <span class="gr">是／做 什麼</span> ➜ 什麼'), w: 3200 },
    { clr: 1, h: '<div class="lgd"><span style="background:#1E5BB8">🧠 主詞</span><span style="background:#B3261E">＝ 是（be 動詞）</span><span style="background:#D2412A">動作（一般 動詞）</span></div>', w: 2000 },
    { h: lead('🧠 主詞 不 一定 只 有 一個 字：<span class="bl">My name</span> 整塊 都 是 頭'), w: 2400 },
    S1(story[0]), S1(life.lucky), S1(life.white) ] },
  { id: 's6', t: '⑥ be 動詞 ＝ 是', steps: [
    { h: lead('<span class="gd">is、’s</span> ＝ <span class="gd">是</span>（等號 ＝ 一樣）'), w: 1800 }, S1(story[0]),
    { h: lead('My name <span class="gd">＝ 是</span> Amy　（我的 名字 就 是 Amy）'), w: 2600 }, S1(life.white),
    { h: lead('He <span class="gd">＝ 是</span> white　（牠 就 是 白色的）'), w: 2600 } ] },
  { id: 's7', t: '⑦ be 動詞 造句', steps: [
    { h: lead('<span class="bl">主詞</span> ＋ <span class="gd">be 動詞</span> ＋ 名字／顏色／心情'), w: 2000 }, S1(life.happy), S1(life.hot),
    { h: lead('’m、’s 也 是 be 動詞（I’m ＝ I am、It’s ＝ It is）'), w: 2800 } ] },
  { id: 's8', t: '⑧ 一般 動詞 ＝ 動作', steps: [
    { h: lead('<span class="gr">have、likes、run</span> ＝ 做 什麼 ＝ <span class="gr">動作</span>'), w: 1800 }, S1(iCat),
    { h: lead('I　<span class="gr">have（動作：養）</span>　a cat'), w: 2300 }, S1(life.hfish),
    { h: lead('He　<span class="gr">likes（動作：喜歡）</span>　fish'), w: 2300 } ] },
  { id: 's9', t: '⑨ 一般 動詞 造句', steps: [
    { h: lead('<span class="bl">主詞</span> ＋ <span class="gr">動作</span>（＋ 東西）'), w: 2000 }, S1(life.apples), S1(life.ball) ] },
  { id: 's10', t: '⑩ 小 尾巴 s', steps: [
    S1(life.ifish), { h: lead('I ＋ like：<span class="k">不 加</span>'), w: 1600 },
    { h: sen(life.hfish.W, { tag: 1, pop: 1, p: '.' }) + zz(life.hfish.zh), say: life.hfish.en },
    { h: lead('👦 He、👧 She ＋ 動作 ➜ 加 小 尾巴 <span class="rd">s</span>'), w: 2600 } ] },
  { id: 's11', t: '⑪ can ＝ 🤝 幫手', steps: [
    S1(life.hrun), { h: lead('can（會）是 🤝 <span class="k">幫手</span>，真正 的 動作 ＝ <span class="gr">run</span>'), w: 2800 },
    { h: lead('can 後面 的 動作 <span class="k">不 加 s</span>：He can run.'), w: 2600 } ] },
  { id: 's12', t: '⑫ 名詞：一個、很多個、一樣', steps: [
    { h: '<div class="nn"><span>🐱<b>cat</b><i>貓</i></span><span>⚽<b>ball</b><i>球</i></span><span>🍎<b>apple</b><i>蘋果</i></span><span>👧<b>Amy</b><i>Amy</i></span></div>' + lead('📦 <span class="k">名詞</span> ＝ 人、動物、東西 的 名字（看得到、叫得出 名字）'), w: 3200 },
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
const gdesc = { 1: '頭、心臟 拖 進 戰士', 2: '主詞、be、動作 刷 顏色', 3: '句子 飛 過來：＝ 是 還是 動作', 4: '少 了 頭 還是 心臟？', 5: '完整 放行、不 完整 擋下', 6: '字塊 排 成 句子', 7: 'is、have、likes、can', 8: 'like 還是 likes', 9: '一個／很多個／一樣', 10: '字 一個 一個 消失，大聲 說 整句', 11: '跟著 說（錄音 打 分數）', 13: '看 中文＋照片 說 整句（錄音、馬上＋隔天）', 12: '大廳 的 25 題（照 期中 方式）' };
const PH = (() => { const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'ph', 'credits.json'), 'utf8')), o = {}; Object.keys(c).forEach(k => { if (c[k][0]) o[k] = c[k][0].f; }); return o; })();
const SSD = { scenes, pool, nouns, story, distract, Z, gdesc, ph: PH };
const SCORE = require('../score/_client.js').home(4, '../', 'school');
/* 第一百零四次 老師 3(1)：三年級 也 可以 在 ⚡ 現場任務 玩（網址 ?live=03xx ＝ 三年級：登入 三年級 的 號碼、成績 g3gm_r2-s…）*/
const SCORE3 = SCORE.replace('var SCG=4,', "var SCG=/[?&]live=03/.test(location.search)?3:4,");
if (SCORE3 === SCORE) throw new Error('SCG 換不掉');
const REC = require('../score/_quiet.js').js + '\n' + fs.readFileSync(path.join(__dirname, '_rec.js'), 'utf8');
let html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>🧩 句子 的 秘密｜Review 2</title>
<style>${fs.readFileSync(path.join(__dirname, '_secret.css'), 'utf8')}</style></head><body><script>window.SCNOPW=1</script>
<div class="top"><a class="tb" href="index.html">⬅ Review 2</a><div class="tt" id="gT0">🧩 句子 的 秘密</div><div id="scbarW"></div></div>
<section class="scr" id="hub"><div class="hero"><h1>🧩 句子 的 秘密</h1><p>英文 句子 ＝ ⚔️ 戰士：🧠 頭（主詞）＋ ❤️ 心臟（動詞）</p>
<button class="bigb" id="goAni">🎬 看 秒懂 動畫<small>13 段・約 6 分鐘・建議 寫 短文 以前 看</small></button></div>
<div class="gh">🎮 12 個 遊戲（每 一個 都 記 成績）</div><div class="ggrid" id="ggrid"></div></section>
<section class="scr" id="ani"><div class="anih"><span id="aT"></span><span class="dots" id="aDots"></span></div><div id="stage"></div>
<div class="ctl"><button class="cb" id="aH">🧩 選單</button><button class="cb" id="aB">⬅ 上一頁</button><button class="cb" id="aP">⏸ 暫停</button><button class="cb" id="aR">🔁 再 一次</button><button class="cb" id="aS">🐢 慢</button><button class="cb" id="aF">⚡ 全部 出來</button><button class="cb au" id="aA">▶ 自動 播放</button><button class="cb qz" id="aQ" hidden>📝 隨堂 練習</button><button class="cb nx" id="aN" disabled>▶ 下一頁</button></div></section>
<section class="scr" id="game"><div class="gbar"><button class="cb" id="gH">🧩 選單</button><span id="gT"></span><span class="qn" id="gN"></span><span class="sc" id="gS"></span></div><div class="tbar"><i id="gTm"></i></div><div class="gask" id="gA"></div><div id="gst"></div></section>
<section class="scr" id="end"><div class="endc" id="endc"></div></section>
<div id="fb"></div>
${SCORE3}
<script src="st/aud.js"></script><script src="ss/aud.js"></script>
<script>${REC}</script>
<script>window.SSD=${JSON.stringify(SSD)};</script>
<style>${require('../score/_l3.js').css}</style><script>${require('../score/_l3.js').js}</script>
<script>${fs.readFileSync(path.join(__dirname, '_secret.js'), 'utf8')}</script>
<script src="../live/fb.js"></script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_xlive_rt.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(__dirname, '_ss_live.js'), 'utf8')}</script>
<script>/* 登入 條 放 在 上面 那 一排 */(function(){var b=document.getElementById('scbar'),w=document.getElementById('scbarW');if(b&&w)w.appendChild(b)})();</script>
</body></html>`;
const out = path.join(__dirname, 'secret.html');
/* 第九十九次 老師 1-4：單字 發音 秒懂 頁〔🔍〕（跟 字卡 一樣）*/
{ const ZT = [].concat(...Object.keys(pool).map(k => pool[k]), story, nouns, Object.keys(life).map(k => life[k])).map(q => q.en);
  const WZ = require('../lesson/_wpzoom.js')(ZT, '../phonics/au/', { sel: '#stage .wd,#qzb .wd', w: 'function(t){var b=t.querySelector("b");return b?b.textContent.trim():""}', zh: 'function(t){var z=t.querySelector("i");return z?z.textContent.trim():""}', ic: 'function(t){return ""}' });
  html = html.replace('</style>', WZ.CSS + '</style>').replace('</body>', WZ.HTML + '</body>'); if (WZ.miss.length) console.log('🔍 查不到：' + WZ.miss.join(' ')); }
html = require('../lesson/_wrongzoom.js').inject(html, out);
fs.writeFileSync(out, html);
console.log('secret.html ok：動畫 ' + scenes.length + ' 段、句子 庫 ' + Object.keys(pool).map(k => k + ' ' + pool[k].length).join('、') + '、名詞 ' + nouns.length + '、新 語音 ' + need.length + ' 句（' + Math.round(html.length / 1024) + ' KB）');
try { require('./_andika.js')(); } catch (e) { }
