/* reading/_build.js — 🎤 朗讀 比賽 練功 秘笈（三年級 Monster Learns Rules、四年級 A Jar of Candy）。規格 reading/CLAUDE.md 最上面。
 * 稿子 reading/_data.js（老師 上傳 的 PDF，一字 不改；量測 會 比對）。語音 reading/au/g3_01.mp3…（HiFi-Captain 女聲 0.9，Whisper 聽寫 驗證）。
 * 2026-12-17 第一百二十四次：預設 ＝ 🗺 練功 路線（全自動 一步 一步：一招 動畫 ➜ 每 一段 ① 聽 ➜ ② 跟著 唸 ➜ ③ 錄音 ➜ ④ 分數 ➜ 關卡 結束 ➜ 🏁 整篇 連著 唸）；
 *   原本 的 三個 分頁（6 招／全文 聽／一句 一句 練）＝〔📋 自由 練習〕（?free=tip｜all｜rec）。每 錄 完 一句 ＝ 立刻 送 一筆 g{3,4}gm_rdc-1（老師看板〔🏅 比賽 練習〕🎤 朗讀）。
 *   畫面 程式 ＝ _app.js＋_app.css；分析 卡（學生 平板＋老師看板 同 一份）＝ _card.js＋_card_rt.js；關卡 怎麼 切 ＝ 下面 的 STG。
 * 錄音 評分 ＝ review2/_rec.js（發音 90%＋語調 10%，聲音 不 存、不 上傳）。
 * node reading/_build.js ➜ reading/index.html（教師 版）＋s.html（學生 版）；量測 node reading/_verify_124.js、_verify.js、_verify_115.js、_verify_116.js、node score/_verify_124r.js */
const fs = require('fs'), path = require('path'), D = __dirname, DATA = require('./_data.js');
const rd = f => fs.readFileSync(path.join(D, '..', f), 'utf8');
const DUR = (() => { try { return JSON.parse(fs.readFileSync(path.join(D, 'au', '_dur.json'), 'utf8')); } catch (e) { return {}; } })();
const S = {}; [3, 4].forEach(g => { S[g] = { title: DATA[g].title, zt: DATA[g].zt, segs: DATA[g].segs.map((s, i) => { const k = 'g' + g + '_' + String(i + 1).padStart(2, '0'); if (!fs.existsSync(path.join(D, 'au', k + '.mp3'))) throw new Error('沒有 語音 ' + k); ['b', 'c'].forEach(v => { if (!fs.existsSync(path.join(D, 'au', v, k + '.mp3'))) throw new Error('沒有 語音 ' + v + '/' + k); }); return { en: s[0], zh: s[1], tip: s[2], emo: s[3], au: 'au/b/' + k + '.mp3', d: DUR['b/' + k] || 3, db: DUR['b/' + k] || 3, dc: DUR['c/' + k] || 3 }; }) }; });
/* 第一百一十三次 老師 4(1)：每 一個 英文 字 正下方 的 中文、雙語注音／KK／IPA（右上角 切換，預設 無）*/
const GL = require('./_gloss.js'), { zy } = require('../lesson/_zy.js');
const ze = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function zt(t) { const kp = '<i class="k">' + ze(t.kk) + '</i><i class="p">' + ze(t.ipa) + '</i>';
  if (t.st) return '<span class="zqt c st"><i class="z"><span>' + t.t + '</span><span>' + t.s + '</span></i>' + kp + '</span>';
  return '<span class="zqt ' + t.c + (/^[a-zθð]$/.test(t.t) ? ' la' : '') + '"><i class="z">' + t.t + (t.s ? '<sup>' + t.s + '</sup>' : '') + '</i>' + kp + '</span>'; }
function zw(tok) { const m = /^([^A-Za-z]*)(.*?)([^A-Za-z]*)$/.exec(tok.replace(/\*/g, '')), core = m[2], key = core.replace(/\./g, '');
  const g = zy(key); if (!g) throw new Error('朗讀 稿：lesson/_zy.js 查不到 ' + core);
  return (m[1] ? '<span class="pn">' + ze(m[1]) + '</span>' : '') + g.map(o => '<span class="zq ' + o.k + '"><b>' + ze(o.l) + '</b><span class="zqz">' + o.t.map(zt).join('') + '</span></span>').join('') + (m[3] ? '<span class="pn">' + ze(m[3]) + '</span>' : ''); }
[3, 4].forEach(g => S[g].segs.forEach((s, i) => { const t = s.en.split(' '), z = GL[g][i].split('|'); if (t.length !== z.length) throw new Error('中文 數量 不對 ' + g + '-' + (i + 1)); s.wz = t.map(zw); s.wg = z; }));
const SCORE = require('../score/_client.js').home(3, '../', 'home')
  .replace('var SCG=3,', "var SCG=+((/[?&]g=([34])/.exec(location.search)||[])[1]||3),SCSRC0='home',");
if (SCORE.indexOf('SCSRC0') < 0) throw new Error('SCG 換不掉');
/* 2026-12-17 第一百二十四次：🗺 練功 路線（一關 4～7 段，照 文意 切；tips ＝ 這 一關 開始 前 演 哪 幾 招）＋每 一招 示範 用 的 那 一段 */
const STG = { 3: [[0, 4, '怪獸 來 到 教室', [0, 1]], [5, 9, '上 體育 課', [4]], [10, 14, '丟 球 和 午餐 室', [2]], [15, 20, '午餐 室 的 規則', [3]], [21, 24, '寫 下 規則', [5]]],
  4: [[0, 4, '廚房 裡 有 糖果', [0]], [5, 9, '手 卡住 了', [1]], [10, 14, '妹妹 來 了', [4]], [15, 20, '魔法 咒語', [2]], [21, 26, '哥哥 用力 拉', [3]], [27, 30, '媽媽 的 辦法', [5]], [31, 33, '手 出來 了', []]] };
const DEMO = { 3: { pause: 'One day,', stress: '“*No*, Monster! We *can’t* throw', fall: '*Poor* Monster.', quote: '“*Good* job', tail: 'He *didn’t* know' },
  4: { pause: 'Just then,', stress: 'but his hand would *not*', fall: '“What’s *wrong*?”', quote: '“*Stop*! *Stop*!', tail: 'and *grabbed*' } };
const TIPS = [
  { kind: 'steps', t: '第 1 招　先 聽 再 唸', d: '每 一段 都 一樣，電腦 會 自動 帶 你 走：' },
  { kind: 'pause', t: '第 2 招　停頓', d: '逗號 ｜ 停 一下下；句點 ‖ 停 久 一點。不要 一口氣 唸 到底。' },
  { kind: 'stress', t: '第 3 招　重音', d: '橘色 的 字 唸 重 一點、長 一點；其他 的 字 輕輕 帶過。' },
  { kind: 'fall', t: '第 4 招　語調', d: '說 完 一句 話，聲音 往下 收 ↘。What 開頭 的 問句 也 往下。' },
  { kind: 'quote', t: '第 5 招　引號 “ ” ＝ 演 出來', d: '引號 裡 是 角色 說 的 話，用 聲音 演 出來；引號 外面 回到 說 故事 的 聲音。' },
  { kind: 'tail', t: '第 6 招　字尾 的 音', d: '最後 一個 音（didn’t 的 t、grabbed 的 d）輕輕 唸 出來，不要 吃掉。' }];
[3, 4].forEach(g => { const n = S[g].segs.length; let nx = 0, seen = {};
  S[g].stg = STG[g].map(x => { if (x[0] !== nx || x[1] < x[0]) throw new Error('關卡 切 錯 ' + g + ' ' + x[2]); nx = x[1] + 1; x[3].forEach(t => { if (seen[t]) throw new Error('招 重複'); seen[t] = 1; }); return { a: x[0], b: x[1], nm: x[2], tips: x[3] }; });
  if (nx !== n || Object.keys(seen).length !== 6) throw new Error('關卡 沒有 蓋 滿／6 招 沒有 全 放 ' + g);
  S[g].demo = {}; Object.keys(DEMO[g]).forEach(k => { const i = S[g].segs.findIndex(s => s.en.indexOf(DEMO[g][k]) === 0); if (i < 0) throw new Error('示範 句 找不到 ' + g + ' ' + k); S[g].demo[k] = i; }); });
const CARD = require('./_card.js');
const SIL = 'data:audio/wav;base64,' + (() => { const n = 800, b = Buffer.alloc(44 + n); b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(8000, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40); b.fill(128, 44); return b.toString('base64'); })();
const CSS = fs.readFileSync(path.join(D, '_app.css'), 'utf8') + CARD.CSS;
/* 第一次打開的速度：現在的示範 1 分鐘約 210 個字（老師：語速稍快）➜ 預設 0.7 ＝ 約 150 個字；換了新的慢速示範以後改回 1 */
const SPD0 = '.7';
const JS = CARD.JS + '\n' + fs.readFileSync(path.join(D, '_app.js'), 'utf8').replace('__DATA__', () => JSON.stringify(S)).replace('__TIPS__', () => JSON.stringify(TIPS)).replace('__SIL__', () => SIL).replace('__SPD0__', () => SPD0);
/* 2026-12-13 第一百一十五次（老師 第 8 點）：兩個 網址
 *   教師 版 index.html ＝〔中文〕〔無〕〔雙語注音〕〔KK〕〔IPA〕＋每 個 字 右上角〔🔍〕（點〔🔍〕＝ 單字 發音 秒懂 頁；點 字 照舊）
 *   學生 版 s.html   ＝ 暫時 拿掉 注音 切換（只 留〔中文〕）和〔🔍〕 */
const ZW = require('../lesson/_wpzoom.js')([3, 4].map(g => S[g].segs.map(x => String(x.en || x[0] || '').replace(/\*/g, '')).join(' ')).join(' '), '../phonics/au/',
  { sel: '.wl .w', w: 'function(t){var w=t.querySelector(".wt");return w?w.textContent.replace(/[“”"]/g,""):""}', zh: 'function(t){var z=t.querySelector(".wg");return z?z.textContent.trim():""}', ic: 'function(){return ""}' });
/* 2026-12-13 第一百一十六次（老師：點〔🔍〕進 秒懂 頁 聽不到 單字 的 聲音）：朗讀 頁 原本 沒有 window.say ➜ 秒懂 頁 唸 不 出來。
 * 教師 版 加 一個 只 唸 單字 的 say：reading/au/w/<字>.mp3（node reading/_words_audio.js 做 的、Whisper 聽寫 核對）；沒有 檔 的 ＝ 瀏覽器 美式 語音。 */
const WLIST = fs.readdirSync(path.join(D, 'au', 'w')).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4));
const SAYW = `<script>/* 🔊 reading 單字 say */(function(){if(window.say)return;var HAS=${JSON.stringify(WLIST)},A=null,T=0;
/* 第一百五十次：告訴秒懂頁「這些字我自己有錄音」（lesson/_wpop.js own()）*/window.XAUD=window.XAUD||{};HAS.forEach(function(k){window.XAUD[k.replace(/_/g,"'")]=[k]});
window.sayStop=function(){try{if(A)A.pause()}catch(e){}A=null;try{speechSynthesis.cancel()}catch(e){}};
window.say=function(w,x,o){var done=(o&&o.done)||(typeof x==='function'?x:null),f=0,fin=function(){if(f)return;f=1;clearTimeout(T);done&&done()};sayStop();
 var k=String(w||'').toLowerCase().replace(/[’']/g,'_').replace(/[^a-z_.]/g,'').replace(/[.]$/,'');
 if(HAS.indexOf(k)>=0){var a=new Audio('au/w/'+k+'.mp3');A=a;a.onended=fin;a.onerror=fin;try{var p=a.play();if(p&&p.catch)p.catch(fin)}catch(e){fin()}}
 else{try{var u=new SpeechSynthesisUtterance(String(w));u.lang='en-US';u.rate=.85;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u)}catch(e){fin()}}
 T=setTimeout(fin,3000)}})();</script>`;
const STU = `<script>/* 學生 版 */(function(){var d=document.getElementById('rsw');if(d){var r=d.querySelector('.r2');if(r)r.remove()}MD='0';try{localStorage.setItem('rdmd','0')}catch(e){}mdA()})();</script>`;
const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>🎤 朗讀 比賽 練功 秘笈</title><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet">
<style>${CSS}%ZCSS%</style></head><body><script>/* 只有 ⚡ 現場任務（網址 有 ?live=）不用 密碼：只 打 班級＋座號；平常 在家 照舊 要 密碼 */if(/[?&]live=/.test(location.search))window.SCNOPW=1</script>
${SCORE}
<script>${require('../score/_quiet.js').js}
${rd('review2/_rec.js')}</script>
<div id="hd"><div id="gtop"></div></div><div id="app"></div><div id="ov"></div>
<script>${JS}</script></body></html>`;
fs.writeFileSync(path.join(D, 'index.html'), html.replace('%ZCSS%', ZW.CSS).replace('</body></html>', SAYW + ZW.HTML + '</body></html>'));
fs.writeFileSync(path.join(D, 's.html'), html.replace('%ZCSS%', '').replace('<title>🎤 朗讀 比賽 練功 秘笈</title>', '<title>🎤 朗讀 比賽 練功 秘笈（學生 版）</title>').replace('</body></html>', SAYW + STU + '</body></html>'));
if (ZW.miss.length) console.log('🔍 查不到 的 字（沒有〔🔍〕）：' + [...new Set(ZW.miss)].join(' '));
console.log('reading/index.html ok：三年級', S[3].segs.length, '段、四年級', S[4].segs.length, '段');
