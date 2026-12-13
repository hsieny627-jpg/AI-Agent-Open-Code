/* reading/_build.js — 2026-12-12 第一百一十二次：🎤 朗讀 比賽 練功 秘笈（三年級 Monster Learns Rules、四年級 A Jar of Candy）
 * 稿子 reading/_data.js（老師 上傳 的 PDF，一字 不改；量測 會 比對）。語音 reading/au/g3_01.mp3…（HiFi-Captain 女聲 0.9，Whisper 聽寫 驗證）。
 * 三個 分頁：📜 練功 秘笈 6 招（一招 一張 動畫 卡）／🎧 全文 聽（唸 到 哪 亮 到 哪）／🎤 一句 一句 練（聽 ➜ 錄 ➜ 分數＋哪 個 字 要 再 練）。
 * 錄音 評分 ＝ review2/_rec.js（發音 80%＋語調 20%，聲音 不 存、不 上傳）。全部 句子 都 錄 過 ＝ 送 一筆 成績 g{3,4}gm_rdc-1（老師看板〔🏅 比賽 練習〕🎤 朗讀）。
 * node reading/_build.js ➜ reading/index.html；量測 node reading/_verify.js */
const fs = require('fs'), path = require('path'), D = __dirname, DATA = require('./_data.js');
const rd = f => fs.readFileSync(path.join(D, '..', f), 'utf8');
const DUR = (() => { try { return JSON.parse(fs.readFileSync(path.join(D, 'au', '_dur.json'), 'utf8')); } catch (e) { return {}; } })();
const S = {}; [3, 4].forEach(g => { S[g] = { title: DATA[g].title, zt: DATA[g].zt, segs: DATA[g].segs.map((s, i) => { const k = 'g' + g + '_' + String(i + 1).padStart(2, '0'); if (!fs.existsSync(path.join(D, 'au', k + '.mp3'))) throw new Error('沒有 語音 ' + k); return { en: s[0], zh: s[1], tip: s[2], emo: s[3], au: 'au/' + k + '.mp3', d: DUR[k] || 3 }; }) }; });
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
const CSS = `
*{box-sizing:border-box}html,body{margin:0}body{background:radial-gradient(circle at 50% 0,#2A1D5C,#0B0A24 70%);color:#F6F4FF;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;-webkit-user-select:none;user-select:none}
.en{font-family:Andika,"Noto Sans TC",sans-serif}button{font-family:inherit;cursor:pointer;touch-action:manipulation}
#app{max-width:1180px;margin:0 auto;padding:10px 14px 40px}
.top{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.top h1{margin:0;font-size:clamp(26px,4vh,40px);color:#FFD54A}
.tb{min-height:56px;padding:6px 18px;border-radius:16px;border:2px solid #6B5FA8;background:#221A4A;color:#fff;font-size:22px;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.gsel,.tabs{display:flex;gap:10px;margin:12px 0;flex-wrap:wrap}.gsel button,.tabs button{flex:1;min-width:200px;min-height:66px;font-size:25px;font-weight:900;border-radius:18px;border:3px solid #5D4E95;background:#18123C;color:#fff}
.gsel button.on{background:#FFD54A;color:#241A00;border-color:#FFD54A}.tabs button.on{background:#7CF0A8;color:#062414;border-color:#7CF0A8}
.ttl{text-align:center;margin:6px 0}.ttl b{display:block;font:700 clamp(34px,5vh,54px) Andika,sans-serif;color:#fff}.ttl span{font-size:24px;color:#C9C2F0}
/* 秘笈 */
.tips{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px}
.tip{border-radius:22px;padding:16px 18px;background:#1A1545;border:3px solid #4B3F8E;display:flex;flex-direction:column;gap:8px}
.tip h3{margin:0;font-size:28px;color:#FFE27A}.tip p{margin:0;font-size:22px;line-height:1.55}.tip .ex{font-size:30px;background:#0E0B2A;border-radius:14px;padding:8px 12px;line-height:1.5}
.tip .ex b{color:#FF8A65}.tip .ex i{font-style:normal;color:#7CF0A8}.tip button{align-self:flex-start;min-height:56px;padding:4px 18px;border-radius:14px;border:2px solid #7CF0A8;background:#13532F;color:#fff;font-size:22px;font-weight:800}
.lound{display:inline-block;animation:ld 2.4s infinite}@keyframes ld{0%{transform:scale(.7);opacity:.6}70%{transform:scale(1.35);opacity:1}100%{transform:scale(.7);opacity:.6}}
.pz{display:inline-block;color:#FFD54A;font-weight:900;padding:0 .18em}.pz.l{color:#FF6B6B}
.dn{color:#7CC6FF;font-weight:900}
.src{margin-top:16px;font-size:18px;color:#B8B0E0;line-height:1.6}.src a{color:#9FD0FF}
/* 句子 */
.ctl{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0}.ctl button{min-height:60px;padding:4px 18px;border-radius:16px;border:2px solid #6B5FA8;background:#221A4A;color:#fff;font-size:22px;font-weight:800}.ctl button.on{background:#FFD54A;color:#241A00;border-color:#FFD54A}
.prog{font-size:22px;color:#7CF0A8;font-weight:900}
.sl{display:flex;flex-direction:column;gap:12px}
.sc{border-radius:20px;padding:12px 14px;background:#16113A;border:3px solid #3D3378;display:grid;grid-template-columns:52px 1fr auto;gap:6px 12px;align-items:center}
.sc.now{border-color:#FFD54A;box-shadow:0 0 0 4px rgba(255,213,74,.35)}.sc .no{font-size:24px;font-weight:900;color:#B8B0E0;text-align:center}.sc .no em{display:block;font-style:normal;font-size:34px}
.sc .e{font-size:clamp(28px,3.4vh,40px);line-height:1.5}.sc .e .w{border-radius:8px;padding:0 2px;transition:all .15s}.sc .e .w.st{color:#FF8A65;font-weight:700}.sc .e .w.hi{background:#FFD54A;color:#241A00}.sc .e .w.weak{text-decoration:underline wavy #FF5252 3px}
.sc .z{grid-column:2/3;font-size:22px;color:#C9C2F0}.sc .tp{grid-column:2/3;font-size:21px;color:#FFE9A8}.sc .tp:before{content:'💡 '}
.sc .bt{grid-row:1/4;grid-column:3;display:flex;flex-direction:column;gap:8px}.sc .bt button{min-width:76px;min-height:60px;border-radius:16px;border:2px solid #7C6CC8;background:#271F58;color:#fff;font-size:26px}
.sc .bt .rc{background:#7A1F2E;border-color:#FF8A8A}.sc .sb{grid-column:2/3;font-size:22px;font-weight:900}
.noz .z{display:none}
/* 第一百一十三次 老師 4：右上角 切換（上：中文；下：無 雙語注音 KK IPA，預設 無）*/
#rsw{position:fixed;z-index:60;top:8px;right:8px;display:flex;flex-direction:column;align-items:stretch;gap:4px;background:rgba(11,10,36,.92);padding:6px;border-radius:16px;border:2px solid #6B5FA8}
#rsw button{min-height:46px;padding:2px 12px;border-radius:12px;border:2px solid #6B5FA8;background:#221A4A;color:#fff;font-size:20px;font-weight:800}#rsw button.on{background:#FFD54A;color:#241A00;border-color:#FFD54A}
#rsw .r2{display:flex;gap:4px}#app{padding-top:118px}
.sc .e .wl{display:flex;flex-wrap:wrap;align-items:flex-start;column-gap:.3em;row-gap:.2em}.sc .e .w{display:inline-flex;flex-direction:column;align-items:center}
.wzz,.wg{display:none}.wzz{white-space:nowrap}.wg{font:700 .5em/1.2 "Noto Sans TC",sans-serif;color:#A8F0C8;margin-top:.1em}.w.hi .wg{color:#241A00}
body.wzh .sc .wg{display:block}body.mdzh .sc .wt,body.mdkk .sc .wt,body.mdip .sc .wt{display:none}body.mdzh .sc .wzz,body.mdkk .sc .wzz,body.mdip .sc .wzz{display:inline-flex}
.pn{align-self:flex-start}.zq{display:inline-flex;flex-direction:column;align-items:center;vertical-align:top}.zq>b{font-weight:inherit;white-space:nowrap;padding:0 .02em}
.zq.v>b{color:#FF7A7A}.zq.nm>b{color:#C00000;background:#FFD400;border-radius:.12em}.zq.x>b{color:#8C92A3}.zq.dg>b{color:#7FE3FF}.zq.apo>b{color:#FF4D4D}.w.hi .zq>b{color:#241A00}
.zqz{display:flex;gap:.12em;font-size:.52em;margin-top:.12em;min-height:1.4em;align-items:center;line-height:1}
.zqt{display:inline-flex;align-items:center;justify-content:center;position:relative;min-width:1.3em;height:1.4em;padding:0 .14em;border-radius:.3em;font:900 1em/1 "Noto Sans TC",sans-serif;color:#fff}
.zqt.c{background:#4A7FB0}.zqt.v{background:#B8504A}.zqt.la{font-family:Andika,sans-serif}.zqt sup{position:absolute;top:.08em;right:.1em;font-size:.56em}.zqt:has(sup){padding-right:.62em;min-width:1.9em}.zqt.st{flex-direction:column;line-height:.86}.zqt.st span{font-size:.66em}
.zqt i{font-style:normal}.zqt .k,.zqt .p{display:none}body.mdkk .zqt .z,body.mdip .zqt .z{display:none}body.mdkk .zqt .k,body.mdip .zqt .p{display:inline}body.mdkk .zqt.st,body.mdip .zqt.st{flex-direction:row}
.sc .bt .sp{font-size:18px;font-weight:900}.sc .bt button.on{background:#FFD54A;color:#241A00}.notip .tp{display:none}
.bd{display:inline-block;padding:2px 12px;border-radius:12px;color:#fff;margin-right:6px}
/* 錄音 視窗 */
#ov{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(8,6,28,.95);padding:16px}#ov.on{display:flex}
#ov .b{max-width:980px;width:100%;text-align:center;font-size:clamp(22px,3vh,30px);line-height:1.5}
#ov .bg{font-size:clamp(70px,12vh,120px)}#ov h2{margin:6px 0;color:#FFD54A;font-size:clamp(30px,4.6vh,48px)}#ov .e{font-size:clamp(30px,4.4vh,48px);margin:10px 0}
#ov .e .w.weak{color:#FF6B6B;text-decoration:underline wavy #FF5252 3px}.lv{height:22px;border-radius:12px;background:#2A2260;overflow:hidden;margin:10px auto;max-width:600px}.lv i{display:block;height:100%;width:0;background:linear-gradient(90deg,#39D98A,#FFD54A,#FF6B6B)}
.three{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px 0}.three div{min-width:170px;padding:10px;border-radius:18px;background:#1C1650;border:3px solid #4B3F8E}.three b{display:block;font-size:48px;color:#FFD54A}.three span{font-size:20px}
.row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:12px 0}.mega{min-height:70px;padding:6px 26px;border-radius:20px;border:0;background:#FFD54A;color:#241A00;font-size:26px;font-weight:900}.mega.g{background:#7CF0A8}.mega.p{background:#B39DFF}
`;
const JS = `
var DATA=${JSON.stringify(S)},G=SCG,TAB=(/[?&]tab=(tip|all|rec)/.exec(location.search)||[])[1]||'tip',ZH=1,TIP=1,SPD=1,AU=null,PLAY=null,SPK={},PAU={},SPS=[1,.85,.7,.55];
function spL(v){return (v<1?'🐢 ':'🚶 ')+v+'✕'}
function $(s){return document.querySelector(s)}function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function me(){return typeof SCID!=='undefined'&&SCID?String(SCID):''}
function key(){return 'rdc'+G+':'+(me()||'x')}function best(){try{return JSON.parse(localStorage.getItem(key())||'{}')}catch(e){return {}}}function saveB(b){try{localStorage.setItem(key(),JSON.stringify(b))}catch(e){}}
function col(v){return v>=90?'#1F9D57':v>=80?'#2E7D32':v>=70?'#C9A100':'#C0392B'}
/* 句子 ➜ 一個 字 一個 span（*重音* 橘色）＋停頓 記號：逗號 後 ｜（短 停）、句點／問號／驚嘆號 後 ‖（長 停）、句尾 ↘ */
function words(en){var out=[],i=0;en.split(' ').forEach(function(t){var st=/\\*/.test(t),w=t.replace(/\\*/g,'');out.push({w:w,st:st,i:i++})});return out}
function sHTML(en,weak,sg){return '<span class="wl">'+words(en).map(function(x){var p=/[,]$|[,][”"]$/.test(x.w)?'<span class="pz">｜</span>':/[.!?…][”"]?$/.test(x.w)?'<span class="pz l">‖</span>':'';return '<span class="w'+(x.st?' st':'')+(weak&&weak[x.i]?' weak':'')+'" data-i="'+x.i+'"><span class="wt">'+esc(x.w)+'</span>'+(sg&&sg.wz?'<span class="wzz">'+sg.wz[x.i]+'</span><span class="wg">'+(esc(sg.wg[x.i])||'&nbsp;')+'</span>':'')+'</span>'+p}).join(' ')+'</span>'}
function stop(){if(AU){try{AU.pause()}catch(e){}AU=null}PLAY=null;[].forEach.call(document.querySelectorAll('.w.hi'),function(e){e.classList.remove('hi')})}
/* 唸 一段：唸 到 哪 個 字 那 個 字 亮（照 字母 數 估 時間）*/
function play(g,k,cb,host){stop();var s=DATA[g].segs[k],a=new Audio(s.au),done=0,sp=SPK[k]||SPD,W=host?host.querySelectorAll('.w'):[],L=words(s.en).map(function(x){return x.w.replace(/[^A-Za-z']/g,'').length+1}),T=L.reduce(function(a,b){return a+b},0),tk=null;
  var fin=function(){if(done)return;done=1;clearInterval(tk);clearTimeout(a.__sf);PAU[k]=0;var pb=document.querySelector('.sc[data-k="'+k+'"] [data-pa]');if(pb){pb.textContent='⏸';pb.classList.remove('on')}[].forEach.call(W,function(e){e.classList.remove('hi')});if(PLAY===a)PLAY=null;cb&&cb()};
  a.playbackRate=sp;try{a.preservesPitch=true;a.webkitPreservesPitch=true}catch(e){}a.onended=fin;a.onerror=fin;AU=a;PLAY=a;var p=a.play();if(p&&p.catch)p.catch(fin);
  var arm=function(){clearTimeout(a.__sf);a.__sf=setTimeout(function(){if(!PAU[k])fin()},Math.max(1,(a.duration||s.d)-(a.currentTime||0))/sp*1000+3000)};arm();a.__arm=arm;a.__k=k;   /* iPad 擋 聲音 也 不會 卡住 */
  if(W.length)tk=setInterval(function(){var d=a.duration||s.d,f=Math.max(0,(a.currentTime-.15)/Math.max(.3,d-.35)),acc=0,j=0;for(;j<L.length;j++){acc+=L[j];if(acc/T>=f)break}[].forEach.call(W,function(e,n){e.classList.toggle('hi',n===Math.min(j,W.length-1)&&!a.paused)})},60)}
function lobby(){stop();var B=best(),n=Object.keys(B).length,N=DATA[G].segs.length,av=n?Math.round(Object.keys(B).reduce(function(a,k){return a+B[k]},0)/n):0;
  $('#app').innerHTML='<div class="top"><h1>🎤 朗讀 比賽 練功 秘笈</h1><span><a class="tb" href="../'+(G===3?'g3':'g4')+'-review/index.html">🏠 回 在家 複習</a> <a class="tb" href="../index.html">🏠 總首頁</a></span></div>'+
  '<div class="gsel"><button data-g="3" class="'+(G===3?'on':'')+'">三年級　Monster Learns Rules</button><button data-g="4" class="'+(G===4?'on':'')+'">四年級　A Jar of Candy</button></div>'+
  '<div class="ttl"><b class="en">'+esc(DATA[G].title)+'</b><span>'+esc(DATA[G].zt)+'｜'+N+' 段</span></div>'+
  '<div class="tabs"><button data-tab="tip" class="'+(TAB==='tip'?'on':'')+'">📜 練功 秘笈 6 招</button><button data-tab="all" class="'+(TAB==='all'?'on':'')+'">🎧 全文 聽</button><button data-tab="rec" class="'+(TAB==='rec'?'on':'')+'">🎤 一句 一句 練</button></div><div id="pane"></div>';
  if(TAB==='tip')tips();else sents();if(typeof scBar==='function')scBar()}
function tips(){var T=[
  ['1️⃣ 先 聽 再 唸','每 一段 先 聽 標準 的 唸法，再 跟著 唸（聽 ➜ 跟 ➜ 自己 唸）。','<span class="lound">🎧</span> ➜ 🗣️ ➜ 🎤'],
  ['2️⃣ 停頓：｜短 停　‖長 停','逗號 ＝ 停 一下下；句點 ＝ 停 久 一點。不要 一口氣 唸 到底。','One day,<span class="pz">｜</span>a monster came to our classroom.<span class="pz l">‖</span>'],
  ['3️⃣ 重音：橘色 的 字 唸 重','重要 的 字（名詞、動詞、No、can’t）唸 大聲 一點、長 一點；the、a、to 唸 輕。','We <b>can’t</b> throw <b>food</b>.'],
  ['4️⃣ 語調：句尾 往下 ↘','說 完 一句 話，聲音 往下 收。What 開頭 的 問句 也 往下。','What’s <b>wrong</b>?<span class="dn"> ↘</span>'],
  ['5️⃣ 引號 “ ” ＝ 演 出來','引號 裡 是 角色 說 的 話：開心、大叫、難過，用 聲音 演 出來；引號 外面 回到 旁白 的 聲音。','“<b>Stop</b>! <b>Stop</b>!” 😭 ➜ the boy shouted 📖'],
  ['6️⃣ 字尾 的 音 要 出來','didn’t 的 t、grabbed 的 d、dropped 的 t、kitchen 的 n：最後 一個 音 不要 吃掉。','did<b>n’t</b>　grabb<b>ed</b>　dropp<b>ed</b>']];
  $('#pane').innerHTML='<div class="tips">'+T.map(function(t,i){return '<div class="tip"><h3>'+t[0]+'</h3><p>'+t[1]+'</p><div class="ex en">'+t[2]+'</div></div>'}).join('')+'</div>'+
  '<div class="row"><button class="mega g" data-tab="all">🎧 先 聽 全文 ➜</button><button class="mega" data-tab="rec">🎤 一句 一句 練 ➜</button></div>'+
  '<div class="src">📚 為什麼 這樣 練：重複 朗讀（同 一篇 唸 好幾 次）能 讓 唸 得 更 流暢 — Therrien（2004）後設 分析 https://doi.org/10.1177/07419325040250040801 ；先 聽 示範 再 唸、注意 停頓 和 語調（prosody）— Kuhn & Stahl（2003）https://doi.org/10.1037/0022-0663.95.1.3 （數字 沒有 核對 原文）。</div>'}
function sents(){var B=best(),N=DATA[G].segs.length,n=Object.keys(B).length,av=n?Math.round(Object.keys(B).reduce(function(a,k){return a+B[k]},0)/n):0;
  $('#pane').innerHTML='<div class="ctl">'+(TAB==='all'?'<button id="pall" class="on">▶ 從 頭 唸 全文</button><button id="pstop">⏸ 停</button>':'<span class="prog">🎤 錄 過 '+n+'／'+N+' 段'+(n?'｜平均 '+av+' 分':'')+'</span>')+
  '<button id="spd">'+(SPD<1?'🐢 慢速（0.75）':'🚶 正常 速度')+'</button><button id="zh" class="'+(ZH?'on':'')+'">整句 中文 '+(ZH?'開':'關')+'</button><button id="tp" class="'+(TIP?'on':'')+'">💡 提示 '+(TIP?'開':'關')+'</button></div>'+
  '<div class="sl'+(ZH?'':' noz')+(TIP?'':' notip')+'">'+DATA[G].segs.map(function(s,k){var b=B[k];return '<div class="sc" data-k="'+k+'"><div class="no">'+(k+1)+'<em>'+s.emo+'</em></div><div class="e en">'+sHTML(s.en,null,s)+'</div><div class="bt"><button data-p="'+k+'" aria-label="聽">🔊</button><button data-pa="'+k+'" aria-label="暫停">⏸</button><button class="sp" data-sk="'+k+'" aria-label="速度">'+spL(SPK[k]||SPD)+'</button>'+(TAB==='rec'?'<button class="rc" data-r="'+k+'" aria-label="錄音">🎤</button>':'')+'</div><div class="z">'+esc(s.zh)+'</div><div class="tp">'+esc(s.tip)+'</div>'+(TAB==='rec'?'<div class="sb">'+(b!=null?'<span class="bd" style="background:'+col(b)+'">⭐ 最好 '+b+' 分</span>':'<span style="color:#9A92C8">還 沒 錄</span>')+'</div>':'')+'</div>'}).join('')+'</div>'}
function playAll(k){if(k>=DATA[G].segs.length){[].forEach.call(document.querySelectorAll('.sc'),function(c){c.classList.remove('now')});return}var c=document.querySelector('.sc[data-k="'+k+'"]');[].forEach.call(document.querySelectorAll('.sc'),function(x){x.classList.toggle('now',x===c)});c.scrollIntoView({block:'center',behavior:'smooth'});
  var tok=window.__RDTOK=(window.__RDTOK||0)+1;play(G,k,function(){if(window.__RDTOK!==tok)return;setTimeout(function(){if(window.__RDTOK===tok)playAll(k+1)},/[,]\\*?$/.test(DATA[G].segs[k].en)?250:700)},c)}
function ov(h){$('#ov').innerHTML='<div class="b">'+h+'</div>';$('#ov').classList.add('on')}function ovx(){$('#ov').classList.remove('on');stop()}
/* 🎤 錄 一段：① 先 聽 一次 ➜ ② 3 2 1 ➜ ③ 錄（停 1.3 秒 自動 結束，最多 9 秒）➜ ④ 分數 */
function recOne(k){var s=DATA[G].segs[k];if(typeof REC==='undefined'||!REC.supported()){ov('<div class="bg">🎤</div><h2>這台 平板 不能 錄音</h2><p>可以 用 🔊 聽、跟著 唸。</p><div class="row"><button class="mega" id="ox">✕ 關閉</button></div>');return}
  ov('<div class="bg">🎧</div><h2>① 先 聽 一次</h2><div class="e en" id="oe">'+sHTML(s.en)+'</div><p style="color:#FFE9A8">💡 '+esc(s.tip)+'</p>');
  REC.open(function(err){if(err){ov('<div class="bg">🎤</div><h2>麥克風 沒有 打開</h2><p>請 按 允許 使用 麥克風，再 試 一次。</p><div class="row"><button class="mega" id="ox">✕ 關閉</button></div>');return}
    play(G,k,function(){var n=3;(function cd(){if(n<1){go();return}ov('<div class="bg">'+['','1️⃣','2️⃣','3️⃣'][n]+'</div><h2>② 準備 唸</h2><div class="e en">'+sHTML(s.en)+'</div>');n--;setTimeout(cd,650)})()},$('#oe'))});
  function go(){ov('<div class="bg">🔴</div><h2>③ 現在 唸！（唸完 停 一下 會 自動 結束）</h2><div class="e en">'+sHTML(s.en)+'</div><div class="lv"><i id="lvi"></i></div><div class="row"><button class="mega p" id="rstop">⏹ 唸 完 了</button></div>');
    var ended=0,end=function(){if(ended)return;ended=1;REC.stop(function(r){ov('<div class="bg">⏳</div><h2>分析 中…</h2>');REC.ref(s.au,function(R){var fo=DATA[G].segs.filter(function(x,j){return j!==k&&Math.abs(j-k)<=3}).map(function(x){return x.au});var F=[],m=fo.length;if(!m){show(r,R,[])}fo.forEach(function(u){REC.ref(u,function(f){F.push(f);if(F.length===m)show(r,R,F)})})})})};
    window.__RDEND=end;REC.start(function(v){var i=$('#lvi');if(i)i.style.width=Math.round(v*100)+'%'},end)}
  function show(r,R,F){var o=REC.score(r,R,{text:s.en.replace(/\\*/g,''),foils:F});if(o.silent){ov('<div class="bg">🤫</div><h2>沒有 聽到 聲音</h2><p>靠近 平板 一點、大聲 一點 再 唸 一次。</p><div class="row"><button class="mega" data-r="'+k+'">🎤 再 錄 一次</button><button class="mega p" id="ox">✕ 關閉</button></div>');return}
    var B=best(),nb=B[k]==null||o.tot>B[k];if(nb){B[k]=o.tot;saveB(B)}var weak={};(o.words||[]).forEach(function(w,i){if(w.weak)weak[i]=1});
    var u=REC.wav(r),N=DATA[G].segs.length;
    ov('<div class="bg">'+(o.tot>=90?'🌟':o.tot>=80?'👍':'💪')+'</div><h2>'+(nb?'🎉 新 紀錄！':'完成！')+'</h2><div class="three"><div><b style="color:'+col(o.tot)+'">'+o.tot+'</b><span>⭐ 這 一段</span></div><div><b>'+o.pron+'</b><span>🗣️ 發音（80%）</span></div><div><b>'+o.inton+'</b><span>🎵 語調（20%）</span></div></div>'+
      '<div class="e en">'+sHTML(s.en,weak)+'</div><p>'+(Object.keys(weak).length?'〰 紅色 波浪 的 字 ＝ 跟 標準 唸法 差 比較 多，再 聽 一次 這 幾個 字':'👏 每 個 字 都 唸 得 很 接近 標準')+(o.end===-1&&!o.endOk?'｜句尾 聲音 要 往下 ↘':'')+'</p>'+
      '<div class="row"><button class="mega g" id="mine">▶ 聽 自己</button><button class="mega g" data-p2="'+k+'">🔊 聽 標準</button><button class="mega" data-r="'+k+'">🎤 再 錄</button>'+(k+1<N?'<button class="mega p" data-r="'+(k+1)+'">➡ 下 一段</button>':'')+'<button class="mega p" id="ox">✕ 關閉</button></div>');
    $('#mine').onclick=function(){stop();AU=new Audio(u);AU.play()};send()}}
/* 全部 段落 都 錄 過 ＝ 送 一筆 成績（平均 分）；之後 平均 變 高 再 送 */
function send(){var B=best(),N=DATA[G].segs.length,ks=Object.keys(B);if(ks.length<N||!me()||typeof scQAdd!=='function')return;var av=Math.round(ks.reduce(function(a,k){return a+B[k]},0)/N),sk='rdcs'+G+':'+me(),last=+(localStorage.getItem(sk)||0);if(av<=last)return;try{localStorage.setItem(sk,av)}catch(e){}
  var qs=[];for(var i=0;i<N;i++)qs.push([B[i]>=80?1:0,0,0,0,B[i]/100,i]);
  scQAdd({id:me(),set:'g'+G+'gm_rdc-1',name:'🎤 朗讀 比賽 練習 '+DATA[G].title,m:'g',part:0,qs:qs,raw:av,fix:0,mp:0,mw:0,sec:0,src:SCSRC0,dev:window.SCDEV,u:me()+'rd'+Date.now().toString(36),t:Date.now()});if(typeof scFlush==='function')scFlush()}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.g){G=+b.dataset.g;history.replaceState(null,'','?g='+G+'&tab='+TAB);lobby();return}
  if(b.dataset.tab){TAB=b.dataset.tab;history.replaceState(null,'','?g='+G+'&tab='+TAB);ovx();lobby();scrollTo(0,0);return}
  if(b.dataset.p){var k=+b.dataset.p;window.__RDTOK=(window.__RDTOK||0)+1;play(G,k,null,document.querySelector('.sc[data-k="'+k+'"]'));return}
  if(b.dataset.pa!=null){var kp=+b.dataset.pa;if(AU&&AU.__k===kp){if(AU.paused){PAU[kp]=0;AU.play();AU.__arm&&AU.__arm();b.textContent='⏸';b.classList.remove('on')}else{PAU[kp]=1;window.__RDTOK=(window.__RDTOK||0)+1;AU.pause();b.textContent='▶';b.classList.add('on')}}return}
  if(b.dataset.sk!=null){var ks=+b.dataset.sk,cur=SPK[ks]||SPD,ix=SPS.indexOf(cur);SPK[ks]=SPS[(ix+1)%SPS.length];b.textContent=spL(SPK[ks]);if(AU&&AU.__k===ks){AU.playbackRate=SPK[ks];AU.__arm&&AU.__arm()}return}
  if(b.dataset.md){MD=b.dataset.md;try{localStorage.setItem('rdmd',MD)}catch(x){}mdA();return}if(b.id==='wzh'){WZH=!WZH;try{localStorage.setItem('rdwzh',WZH?1:0)}catch(x){}mdA();return}
  if(b.dataset.p2){play(G,+b.dataset.p2,null,$('#ov .e'));return}
  if(b.dataset.r){var r=+b.dataset.r;if(typeof scGate==='function'&&!me())scGate(function(){if(typeof SCH!=='undefined'&&SCH.close)SCH.close();if(typeof scBar==='function')scBar();recOne(r)});else recOne(r);return}
  if(b.id==='rstop'){window.__RDEND&&window.__RDEND();return}if(b.id==='ox'){ovx();if(TAB==='rec')sents();return}
  if(b.id==='pall'){window.__RDTOK=(window.__RDTOK||0)+1;playAll(0);return}if(b.id==='pstop'){window.__RDTOK=(window.__RDTOK||0)+1;stop();return}
  if(b.id==='spd'){SPD=SPD<1?1:.75;sents();return}if(b.id==='zh'){ZH=!ZH;sents();return}if(b.id==='tp'){TIP=!TIP;sents();return}});
var MD='0',WZH=false;
function mdA(){var B=document.body;B.className=B.className.replace(/\\bmd(0|zh|kk|ip)\\b|\\bwzh\\b/g,'').trim()+' md'+MD+(WZH?' wzh':'');[].forEach.call(document.querySelectorAll('#rsw [data-md]'),function(x){x.classList.toggle('on',x.dataset.md===MD)});var z=document.getElementById('wzh');if(z)z.classList.toggle('on',WZH)}
(function(){var d=document.createElement('div');d.id='rsw';d.innerHTML='<button id="wzh">中文</button><div class="r2"><button data-md="0">無</button><button data-md="zh">雙語注音</button><button data-md="kk">KK</button><button data-md="ip">IPA</button></div>';document.body.appendChild(d);mdA()})();
window.__RD={DATA:DATA,mdA:mdA,words:words,sHTML:sHTML,best:best,send:send};
lobby();
`;
/* 2026-12-13 第一百一十五次（老師 第 8 點）：兩個 網址
 *   教師 版 index.html ＝〔中文〕〔無〕〔雙語注音〕〔KK〕〔IPA〕＋每 個 字 右上角〔🔍〕（點〔🔍〕＝ 單字 發音 秒懂 頁；點 字 照舊）
 *   學生 版 s.html   ＝ 暫時 拿掉 注音 切換（只 留〔中文〕）和〔🔍〕 */
const ZW = require('../lesson/_wpzoom.js')([3, 4].map(g => S[g].segs.map(x => String(x.en || x[0] || '').replace(/\*/g, '')).join(' ')).join(' '), '../phonics/au/',
  { sel: '.wl .w', w: 'function(t){var w=t.querySelector(".wt");return w?w.textContent.replace(/[“”"]/g,""):""}', zh: 'function(t){var z=t.querySelector(".wg");return z?z.textContent.trim():""}', ic: 'function(){return ""}' });
/* 2026-12-13 第一百一十六次（老師：點〔🔍〕進 秒懂 頁 聽不到 單字 的 聲音）：朗讀 頁 原本 沒有 window.say ➜ 秒懂 頁 唸 不 出來。
 * 教師 版 加 一個 只 唸 單字 的 say：reading/au/w/<字>.mp3（node reading/_words_audio.js 做 的、Whisper 聽寫 核對）；沒有 檔 的 ＝ 瀏覽器 美式 語音。 */
const WLIST = fs.readdirSync(path.join(D, 'au', 'w')).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4));
const SAYW = `<script>/* 🔊 reading 單字 say */(function(){if(window.say)return;var HAS=${JSON.stringify(WLIST)},A=null,T=0;
window.sayStop=function(){try{if(A)A.pause()}catch(e){}A=null;try{speechSynthesis.cancel()}catch(e){}};
window.say=function(w,x,o){var done=(o&&o.done)||(typeof x==='function'?x:null),f=0,fin=function(){if(f)return;f=1;clearTimeout(T);done&&done()};sayStop();
 var k=String(w||'').toLowerCase().replace(/[’']/g,'_').replace(/[^a-z_.]/g,'').replace(/[.]$/,'');
 if(HAS.indexOf(k)>=0){var a=new Audio('au/w/'+k+'.mp3');A=a;a.onended=fin;a.onerror=fin;try{var p=a.play();if(p&&p.catch)p.catch(fin)}catch(e){fin()}}
 else{try{var u=new SpeechSynthesisUtterance(String(w));u.lang='en-US';u.rate=.85;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u)}catch(e){fin()}}
 T=setTimeout(fin,3000)}})();</script>`;
const STU = `<script>/* 學生 版 */(function(){var d=document.getElementById('rsw');if(d){var r=d.querySelector('.r2');if(r)r.remove()}MD='0';try{localStorage.setItem('rdmd','0')}catch(e){}mdA()})();</script>`;
const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>🎤 朗讀 比賽 練功 秘笈</title><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet">
<style>${CSS}%ZCSS%</style></head><body>
${SCORE}
<script>${rd('review2/_rec.js')}</script>
<div id="app"></div><div id="ov"></div>
<script>${JS}</script></body></html>`;
fs.writeFileSync(path.join(D, 'index.html'), html.replace('%ZCSS%', ZW.CSS).replace('</body></html>', SAYW + ZW.HTML + '</body></html>'));
fs.writeFileSync(path.join(D, 's.html'), html.replace('%ZCSS%', '').replace('<title>🎤 朗讀 比賽 練功 秘笈</title>', '<title>🎤 朗讀 比賽 練功 秘笈（學生 版）</title>').replace('</body></html>', STU + '</body></html>'));
if (ZW.miss.length) console.log('🔍 查不到 的 字（沒有〔🔍〕）：' + [...new Set(ZW.miss)].join(' '));
console.log('reading/index.html ok：三年級', S[3].segs.length, '段、四年級', S[4].segs.length, '段');
