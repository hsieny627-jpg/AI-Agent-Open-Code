/* review2/_story_build.js — 四年級 Review 2「✍️ 寫 我 的 寵物 短文 ➜ 🎨 生 圖 ➜ 🧠 心智圖 ➜ 🤖 小老師 評分 ➜ 🖼 全班 作品牆」（2026-12-07 第七十九次，**預覽**）
 *   TTS_MODELS=<模型> node review2/_story_build.js   ➜ review2/story.html（＋ review2/st/ 語音）
 *
 * 老師 第 2 點：學生 登入 ➜ 選 單字 ➜ 7 句（含 題目）每 一個 字 自己 打，100% 一樣 才 過 ➜ 生成 自己 的 寵物 圖（可以 玩：換 風格、相框、魔法、再 生 一張）
 *   ➜ 全班 作品牆（40230 號碼；❤ 給 同學）➜ 小老師 給 正向 評語＋建議＋60～100 分（改 完 再 送 ＝ 分數 跟著 變）；老師 也 可以 打 分數。
 * 老師（同一個 對話 補充）：**兩人 共用 一台 平板 的 兩人 一台 合作**；小組 作品 的 成績 ＝ 兩個 人 各自 的 成績（兩個 人 都 送 一筆）。
 *
 * 誠實 說明（寫 給 老師 看 的 也 一樣）：
 *   ① 圖 ＝ 網站 自己 用 學生 選 的 字 畫（寵物、顏色、喜歡 的 東西、會 做 的 事、名字），**不是 把 資料 送給 外面 的 AI 生 圖**（學生 資料 不 外流、不 用 錢、上課 不 會 等）。
 *   ② 小老師 評分 ＝ 看得見 的 規則（打 完 7 句 ＝ 60、打錯 次數、用 ✨ 延伸 字、自己 取 的 名字…），評語 照 學生 自己 的 句子 寫；不是 外面 的 AI。
 * 隱私：作品牆 只 寫 5 碼（40230）；**姓名 只 在 老師 打 老師 密碼 以後、只 在 這 一台 電腦 的 記憶體**（跟 現場任務 一樣），不 寫進 Firebase、不 寫進 repo。
 * Firebase：rooms/9＋班級（例 9402）/r2/作品／r2h/作品/按讚 的 人（現場任務 用 0＋班級，不 會 撞到）。量測 一律 擋掉 真的 Firebase、真的 成績。
 * 成績：題組 g4gm_r2-st（遊戲 格式 m:'g'，20 格 ＝ 每 格 5 分 ➜ 正確率 ＝ 分數）；兩人 一台 ＝ 兩個 5 碼 各 送 一筆（第二個 人 自己 打 自己 的 密碼）。 */
const fs = require('fs'), path = require('path');
const ART = require('./_art.js');
const SUB = require('./cards/_data.js').SUBR2;
const { pack } = require('../tools/audio_pack');
const W = k => SUB[k].basic.concat(SUB[k].adv).map(w => ({ en: w[0], zh: w[1], ic: /^</.test(w[2]) ? '' : w[2], x: SUB[k].basic.indexOf(w) < 0 ? 1 : 0 }));
const PETS = W('pet').map(o => { const p = o.en.slice(2);   /* 第八十六次：guinea pig ＝ 兩個 字，題目 About My Guinea Pig 每 個 字 大寫（cap 下面）*/ return { en: p, zh: o.zh.replace(/^一[隻條] /, ''), a: o.zh.slice(0, 2), ic: ART.PET[p], x: o.x }; });
/* 第八十五次：📸 寵物 真實 照片（review2/ph/credits.json，_photos.py 抓、人 看過 才 留）＝ [檔名, 作者, 授權, 出處 網址] */
const PHC = fs.existsSync(path.join(__dirname, 'ph', 'credits.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'ph', 'credits.json'), 'utf8')) : {};
const PH = {}; Object.keys(PHC).forEach(k => { PH[k] = PHC[k].map(c => [c.f, c.by, c.lic, c.url]); });
const D = { PH: PH, pets: PETS, nm: W('nm4'), pnm: W('pnm'), col: W('col'), lk: W('lk'), cn: W('cn'), LK: ART.LK, CN: ART.CN, COL: ART.COL };
/* 每 一種 可能 的 句子 都 做 語音（自己 打 的 名字 ＝ 沒有 語音，只 唸 前面）*/
const T = [];
const cap = s => s.replace(/(^| )([a-z])/g, (m, a, b) => a + b.toUpperCase());
PETS.forEach(p => { T.push('About My ' + cap(p.en), 'I have a ' + p.en + '.', p.en); });
D.nm.forEach(n => T.push('My name is ' + n.en + '.'));
['His', 'Her'].forEach(h => D.pnm.forEach(n => T.push(h + ' name is ' + n.en + '.')));
['He', 'She'].forEach(s => { D.col.forEach(c => T.push(s + "'s " + c.en + '.')); D.lk.forEach(c => T.push(s + ' likes ' + c.en + '.')); D.cn.forEach(c => T.push(s + ' can ' + c.en + '.')); });
D.col.concat(D.lk, D.cn, D.pnm).forEach(c => T.push(c.en));
T.push('My name is', 'His name is', 'Her name is');
const AUD = path.join(__dirname, 'st');
const r = pack({ texts: T, dir: AUD, lang: 'en', varName: 'STAUD', speed: 0.9 });
const LDB = fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8');
const REC80 = fs.readFileSync(path.join(__dirname, '_rec.js'), 'utf8'), S80 = fs.readFileSync(path.join(__dirname, '_toff.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, '_story80.js'), 'utf8'), C80 = fs.readFileSync(path.join(__dirname, '_story80.css'), 'utf8'), RU81 = fs.readFileSync(path.join(__dirname, '_rules.js'), 'utf8'), FX81 = fs.readFileSync(path.join(__dirname, '_fx3d.js'), 'utf8');   /* 第八十次 */
const SCORE = require('../score/_client.js').home(4, '../', 'school');

const CSS = `
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:radial-gradient(ellipse at 50% 0%,#24305E,#0B1026 70%);color:#fff;font-family:"Andika","Noto Sans TC","PingFang TC",sans-serif;overflow-x:hidden}
button{font-family:inherit;cursor:pointer}
.scr{display:none;min-height:100vh;padding:clamp(70px,9vh,96px) clamp(12px,3vw,40px) 30px;flex-direction:column;align-items:center;gap:14px}
.scr.on{display:flex}
h1{margin:0;font-size:clamp(30px,4.6vh,48px);color:#FFD54A;text-align:center}
h2{margin:0;font-size:clamp(24px,3.4vh,34px);text-align:center}
.sub{font-size:clamp(18px,2.4vh,24px);color:#BFD3FF;text-align:center;font-weight:700}
.big{min-height:84px;width:min(100%,640px);border:0;border-radius:24px;font-size:clamp(24px,3.4vh,32px);font-weight:900;color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 8px 0 #B07A00;padding:8px 16px}
.big small{display:block;font-size:.6em;font-weight:700;opacity:.85}
.big.b2{background:linear-gradient(#7CE0FF,#2BA8E0);color:#062638;box-shadow:0 8px 0 #146C94}
.big.b3{background:linear-gradient(#9BF5B8,#2BCB6C);color:#05301A;box-shadow:0 8px 0 #12783C}
.big.b4{background:linear-gradient(#D6E4FF,#7FA6FF);color:#0A1E4A;box-shadow:0 8px 0 #3B5FB5}
.big:active{transform:translateY(5px);box-shadow:0 3px 0 rgba(0,0,0,.4)}
.big:disabled{filter:grayscale(1);opacity:.5}
/* 第一百四十九次：登入 以後 那 一條 跟 標題 疊 在 一起 ➜ 不 放（登出 在 大廳）*/body.scin #scbar{display:none!important}
.top{position:fixed;left:0;right:0;top:0;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:rgba(0,0,0,.35);z-index:20;gap:8px}
.tb{min-height:52px;border:2px solid #8FA4D8;border-radius:16px;background:#1C2650;color:#fff;font-size:clamp(17px,2.2vh,21px);font-weight:900;padding:4px 14px;text-decoration:none;display:inline-flex;align-items:center}
.who{font-size:clamp(17px,2.3vh,22px);font-weight:900;color:#FFE38A;text-align:center}
/* 選 字 */
.pkrow{width:min(100%,1100px);background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.14);border-radius:20px;padding:10px 14px}
.pkh{font-size:clamp(20px,2.7vh,27px);font-weight:900;margin-bottom:6px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pkh .zh{color:#BFD3FF;font-size:.8em}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{min-height:54px;border:2px solid #56689E;border-radius:16px;background:#141C3F;color:#fff;font-size:clamp(19px,2.5vh,24px);font-weight:800;padding:2px 12px;display:inline-flex;align-items:center;gap:6px}
.chip small{color:#BFD3FF;font-size:.72em}
.chip.x{border-style:dashed}
.chip.on{background:#FFD54A;color:#2A1A00;border-color:#FFF2B3;box-shadow:0 0 0 4px rgba(255,213,74,.35)}
.chip.on small{color:#5A3E00}
.lbl{font-size:.7em;color:#9FB0DA;margin:0 4px}
.own{min-height:54px;width:11em;font-size:clamp(19px,2.5vh,24px);border-radius:16px;border:2px solid #56689E;background:#0E1533;color:#fff;padding:0 12px;font-weight:800}
/* 打字 */
.tgt{font-size:clamp(34px,6vh,64px);font-weight:900;letter-spacing:.02em;text-align:center;line-height:1.25;word-break:keep-all}
.tgt i{font-style:normal;color:rgba(255,255,255,.45);border-bottom:4px solid rgba(255,255,255,.25)}
.tgt i.ok{color:#7CFFB2;border-color:#2BCB6C}
.tgt i.no{color:#fff;background:#E53935;border-radius:6px;border-color:#E53935}
.tgt i.cur{border-color:#FFD54A;animation:cu 1s infinite}
@keyframes cu{50%{border-color:transparent}}
.tzh{font-size:clamp(22px,3vh,30px);color:#FFE9A8;font-weight:800;text-align:center}
.inp{width:min(100%,900px);min-height:76px;font-size:clamp(30px,5vh,48px);font-weight:900;border-radius:20px;border:4px solid #FFD54A;background:#0E1533;color:#fff;padding:4px 18px;text-align:center}
.inp.good{border-color:#2BCB6C;background:#0D3320}
.prog{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.prog b{width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#23305E;font-size:20px;border:3px solid #56689E}
.prog b.done{background:#2BCB6C;border-color:#9BF5B8}
.prog b.now{background:#FFD54A;color:#2A1A00;border-color:#FFF2B3;transform:scale(1.15)}
.turn{font-size:clamp(24px,3.6vh,36px);font-weight:900;padding:6px 18px;border-radius:999px;background:#7C4DFF}
.turn.B{background:#00A6A6}
.tip{font-size:clamp(18px,2.4vh,23px);color:#FFB4B4;font-weight:800;min-height:1.4em;text-align:center}
.row2{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;width:min(100%,1000px)}
.row2 .big{width:auto;flex:1 1 220px}
/* 圖 */
.artw{width:min(100%,760px,calc((100vh - 300px) * 4 / 3));aspect-ratio:4/3;border-radius:26px;overflow:hidden;position:relative;box-shadow:0 14px 40px rgba(0,0,0,.6)}
.artw svg{width:100%;height:100%;display:block}
.fr-gold{border:14px solid #E2B33C;box-shadow:0 0 0 4px #FFF2B3 inset,0 14px 40px rgba(0,0,0,.6)}
.fr-wood{border:14px solid #8D5A2B}
.fr-neon{border:8px solid #00F5FF;box-shadow:0 0 26px #00F5FF,0 0 60px #FF3DF2}
.tools{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.tool{min-height:58px;border:2px solid #8FA4D8;border-radius:18px;background:#1C2650;color:#fff;font-size:clamp(18px,2.4vh,23px);font-weight:900;padding:4px 14px}
.tool.on{background:#FFD54A;color:#2A1A00}
.pa{animation:pa 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 90%}
@keyframes pa{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-10px) rotate(2deg)}}
.orb{animation:orb 6s linear infinite;transform-box:view-box;transform-origin:200px 160px}
@keyframes orb{to{transform:rotate(360deg)}}
.orb text{animation:orbx 6s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes orbx{to{transform:rotate(-360deg)}}
.up{animation:up 2.4s ease-in infinite}
@keyframes up{0%{transform:translateY(20px);opacity:0}20%{opacity:1}100%{transform:translateY(-120px);opacity:0}}
.tw{animation:tw 1.6s ease-in-out infinite}
@keyframes tw{50%{opacity:.2}}
.wave{animation:wave 2s ease-in-out infinite}
@keyframes wave{50%{transform:translateX(-14px)}}
/* 心智圖 */
.mm{width:min(100%,980px);aspect-ratio:16/10}
.mm svg{width:100%;height:100%}
.mml{stroke-dasharray:400;stroke-dashoffset:400;transition:stroke-dashoffset 1s ease}
.mml.on{stroke-dashoffset:0}
.mmn{opacity:0;transform:scale(.4);transform-box:fill-box;transform-origin:50% 50%;transition:all .6s cubic-bezier(.5,1.6,.5,1)}
.mmn.on{opacity:1;transform:scale(1)}
.mmn.hot rect{stroke:#FFD54A;stroke-width:6}
/* 評分 */
.sc{font-size:clamp(70px,13vh,130px);font-weight:900;color:#FFD54A;text-shadow:0 0 30px rgba(255,213,74,.6);line-height:1}
.bars{width:min(100%,760px);display:flex;flex-direction:column;gap:8px}
.bar{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;font-size:clamp(18px,2.4vh,23px);font-weight:800}
.bar .t{height:22px;border-radius:11px;background:#23305E;overflow:hidden}
.bar .t i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2BCB6C,#FFD54A);transition:width 1.2s ease}
.cmt{width:min(100%,900px);background:#FFF8E1;color:#2A1A00;border-radius:22px;padding:14px 20px;font-size:clamp(20px,2.7vh,27px);font-weight:800;line-height:1.5}
.cmt b{color:#C2185B}
.sug{background:#E3F2FD}
/* 作品牆 */
.wrule{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%;max-width:900px;margin:0 auto 16px}.wrule>div{display:flex;align-items:center;gap:10px;justify-content:center;background:#1B2A44;border:3px solid #3D5A86;border-radius:18px;padding:10px 12px;font-size:clamp(18px,2.4vw,24px)}.wrule .wi{font-size:clamp(28px,3.6vw,40px)}
.mine{font-weight:900;color:#3A2600;background:#FFD54A;border-radius:12px;padding:4px 12px;font-size:20px}
@media (max-width:640px){.wrule{grid-template-columns:1fr}}
.wall{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.card{background:#141C3F;border:2px solid #3A4A86;border-radius:22px;overflow:hidden;display:flex;flex-direction:column}
.card .im{aspect-ratio:4/3}
.card .im svg{width:100%;height:100%;display:block}
.card .tx{padding:8px 12px;font-size:clamp(16px,2.1vh,20px);font-weight:800;line-height:1.45}
.card .tx .t1{color:#FFD54A;font-size:1.15em}
.card .ft{display:flex;align-items:center;justify-content:space-between;padding:6px 10px 10px;gap:8px;flex-wrap:wrap}
.card .id{font-size:clamp(17px,2.3vh,22px);font-weight:900;color:#BFD3FF}
.heart{min-height:52px;min-width:86px;border:0;border-radius:16px;background:#2A1A3A;color:#FF6B9A;font-size:24px;font-weight:900}
.heart.on{background:#FF4D79;color:#fff}
.heart:disabled{opacity:.45}
.tsc{display:flex;gap:4px}
.tsc button{min-height:44px;min-width:44px;border:2px solid #8FA4D8;border-radius:12px;background:#1C2650;color:#fff;font-weight:900;font-size:17px}
.tsc button.on{background:#FFD54A;color:#2A1A00}
.empty{font-size:24px;color:#BFD3FF;margin-top:30px}
.ov{position:fixed;inset:0;background:rgba(5,8,20,.88);z-index:40;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:20px}
.ov.on{display:flex}
.kp{display:grid;grid-template-columns:repeat(3,86px);gap:10px}
.kp button{height:76px;border:0;border-radius:18px;background:#23305E;color:#fff;font-size:34px;font-weight:900}
.kd{font-size:52px;font-weight:900;letter-spacing:.15em;min-height:64px;color:#FFD54A}
`;

const JS = `
var D=${JSON.stringify(D)},SC=${JSON.stringify(ART.SCENE)};
var $=function(s){return document.querySelector(s)};
var ST={mode:1,ids:[],own:0,ch:{pet:null,sx:'b',nm:null,pnm:null,col:null,lk:null,cn:null},li:0,miss:0,mt:[],t0:0,style:0,frame:'gold',magic:1,seed:1,sent:0};
function scr(id){[].forEach.call(document.querySelectorAll('.scr'),function(s){s.classList.toggle('on',s.id===id)});window.scrollTo(0,0);if(id==='wall')wallGo();else wallStop()}
function cap(s){return s.replace(/(^| )([a-z])/g,function(m,a,b){return a+b.toUpperCase()})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* 聲音 */
var AU=new Audio(),AUT=null;
function akey(s){return String(s).replace(/[’]/g,"'").replace(/\\s+/g,' ').trim().toLowerCase()}
function say(s,cb){clearTimeout(AUT);var k=STAUD[akey(s)];if(!k){if(cb)AUT=setTimeout(cb,300);return}AU.pause();AU.src='st/'+k[0];var done=false,f=function(){if(done)return;done=true;clearTimeout(AUT);if(cb)cb()};AU.onended=f;AU.onerror=f;AUT=setTimeout(f,(k[1]+1.5)*1000);try{var p=AU.play();if(p&&p.catch)p.catch(f)}catch(e){f()}}
/* 句子 */
function he(){return ST.ch.sx==='b'?'He':'She'}
function lines(c){c=c||ST.ch;var h=c.sx==='b'?'He':'She';return [
 {en:'About My '+cap(c.pet),zh:'關於 我的 '+pz(c.pet)},
 {en:'My name is '+c.nm+'.',zh:'我的 名字 是 '+c.nm+'。'},
 {en:'I have a '+c.pet+'.',zh:'我 養 '+pa(c.pet)+' '+pz(c.pet)+'。'},
 {en:(c.sx==='b'?'His':'Her')+' name is '+c.pnm+'.',zh:'牠的 名字 是 '+c.pnm+'。'},
 {en:h+'\\u2019s '+c.col+'.',zh:'牠 是 '+wz('col',c.col)+'。'},
 {en:h+' likes '+c.lk+'.',zh:'牠 喜歡 '+wz('lk',c.lk)+'。'},
 {en:h+' can '+c.cn+'.',zh:'牠 會 '+wz('cn',c.cn)+'。'}]}
function pz(p){for(var i=0;i<D.pets.length;i++)if(D.pets[i].en===p)return D.pets[i].zh;return p}
function pa(p){for(var i=0;i<D.pets.length;i++)if(D.pets[i].en===p)return D.pets[i].a;return '一隻'}
function pi(p){for(var i=0;i<D.pets.length;i++)if(D.pets[i].en===p)return D.pets[i].ic;return '🐾'}
function wz(k,v){var L=D[k];for(var i=0;i<L.length;i++)if(L[i].en===v)return L[i].zh;return v}
function isX(k,v){var L=k==='pet'?D.pets:D[k];for(var i=0;i<L.length;i++)if(L[i].en===v)return L[i].x;return 1}
/* ── 開始：一個人／兩人 一台 ── */
function start(mode){ST.mode=mode;scGate(function(){ST.ids=SCID?[SCID]:['（練習）'];if(mode===2){pairAsk()}else{pickGo()}})}
var KP='';
function pairAsk(){KP='';$('#kd').textContent='';$('#kmsg').textContent='👥 第二位 同學：打 自己 的 班級＋座號（5 碼）';$('#kov').classList.add('on')}
function kpKey(k){if(k==='del')KP=KP.slice(0,-1);else if(k==='ok')return kpOk();else if(KP.length<5)KP+=k;$('#kd').textContent=KP}
function kpOk(){var id=KP;if(!/^4\\d{2}(0[1-9]|[12]\\d|30)$/.test(id)){$('#kmsg').textContent='❌ 5 碼：班級（例 402）＋座號（01～30）';return}
 if(id===ST.ids[0]){$('#kmsg').textContent='❌ 這 是 第一位 同學 的 號碼，請 換 第二位';return}
 $('#kov').classList.remove('on');
 var go=function(){ST.ids=[ST.ids[0],id];pickGo()};
 if(typeof scLive==='function'&&scLive()&&typeof scPwStep==='function'){if(SCH&&SCH.open)SCH.open();scPwStep(id,function(){if(SCH&&SCH.close)SCH.close();go()})}else go()}
function whoTxt(){return ST.mode===2?'👥 '+ST.ids[0]+' ＋ '+ST.ids[1]:'🙋 '+ST.ids[0]}
/* ── 選 單字 ── */
function chipRow(k,lab,zh,list,ownOk){var h='<div class="pkrow"><div class="pkh">'+lab+' <span class="zh">'+zh+'</span></div><div class="chips">';
 var basic=list.filter(function(o){return !o.x}),adv=list.filter(function(o){return o.x});
 if(basic.length&&adv.length)h+='<span class="lbl">📘 課本</span>';
 basic.concat(adv).forEach(function(o,n){if(n===basic.length&&adv.length)h+='<span class="lbl">✨ 還有</span>';
  h+='<button class="chip'+(o.x?' x':'')+(ST.ch[k]===o.en?' on':'')+'" data-k="'+k+'" data-v="'+esc(o.en)+'">'+(o.ic||'')+' '+esc(o.en)+' <small>'+esc(o.zh)+'</small></button>'});
 if(ownOk)h+='<input class="own" data-k="'+k+'" placeholder="✏️ 自己 取（英文）" maxlength="12" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off">';
 return h+'</div></div>'}
function pickGo(){$('#pwho').textContent=whoTxt();var P=D.pets.map(function(p){return {en:p.en,zh:p.zh,ic:p.ic,x:p.x}});
 $('#picks').innerHTML=chipRow('pet','🐾 我 養 什麼？ I have a ___.','寵物',P)+
  '<div class="pkrow"><div class="pkh">👦👧 牠 是 男生 還是 女生？ <span class="zh">His／He ＝ 男生、Her／She ＝ 女生</span></div><div class="chips"><button class="chip'+(ST.ch.sx==='b'?' on':'')+'" data-k="sx" data-v="b">👦 男生 <small>His・He</small></button><button class="chip'+(ST.ch.sx==='g'?' on':'')+'" data-k="sx" data-v="g">👧 女生 <small>Her・She</small></button></div></div>'+
  chipRow('nm','🙋 My name is ___.','你 的 英文 名字',D.nm,1)+chipRow('pnm','🏷 '+(ST.ch.sx==='b'?'His':'Her')+' name is ___.','寵物 的 名字',D.pnm,1)+
  chipRow('col','🎨 '+he()+'\\u2019s ___.','顏色',D.col)+chipRow('lk','❤️ '+he()+' likes ___.','喜歡 什麼',D.lk)+chipRow('cn','💪 '+he()+' can ___.','會 做 什麼',D.cn);
 pickChk();scr('pick')}
function pickChk(){var c=ST.ch,ok=c.pet&&c.nm&&c.pnm&&c.col&&c.lk&&c.cn;$('#pgo').disabled=!ok;$('#pgo').innerHTML=ok?'✍️ 開始 打字（7 句）':'👆 每 一排 選 一個（還 差 '+['pet','nm','pnm','col','lk','cn'].filter(function(k){return !c[k]}).length+' 排）'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.chip');if(!b)return;var k=b.getAttribute('data-k'),v=b.getAttribute('data-v');ST.ch[k]=v;
 if(k==='sx'){pickGo();return}[].forEach.call(document.querySelectorAll('.chip[data-k="'+k+'"]'),function(x){x.classList.toggle('on',x===b)});var o=document.querySelector('.own[data-k="'+k+'"]');if(o)o.value='';
 if(k!=='nm'&&k!=='pnm')say(k==='pet'?v:v);pickChk()});
document.addEventListener('input',function(e){var o=e.target;if(!o.classList||!o.classList.contains('own'))return;var k=o.getAttribute('data-k'),v=o.value.replace(/[^A-Za-z]/g,'');if(v)v=v.charAt(0).toUpperCase()+v.slice(1).toLowerCase();o.value=v;
 [].forEach.call(document.querySelectorAll('.chip[data-k="'+k+'"]'),function(x){x.classList.remove('on')});ST.ch[k]=v.length>=2?v:null;pickChk()});
/* ── 打字（每 一個 字 自己 打，100% 一樣 才 過）── */
function typeGo(){ST.li=0;ST.miss=0;ST.mt=[0,0,0,0,0,0,0];ST.t0=Date.now();lineGo()}
function norm(s){return String(s).replace(/[’‘]/g,"'")}
function lineGo(){var L=lines(),x=L[ST.li];$('#twho').textContent=whoTxt();
 $('#tprog').innerHTML=L.map(function(_,n){return '<b class="'+(n<ST.li?'done':n===ST.li?'now':'')+'">'+(n<ST.li?'✔':n+1)+'</b>'}).join('');
 var tn=$('#turn');if(ST.mode===2){var w=ST.li%2;tn.hidden=false;tn.className='turn'+(w?' B':'');tn.textContent='👉 輪到 '+(w?'🅱 '+ST.ids[1]:'🅰 '+ST.ids[0])+' 打'}else tn.hidden=true;
 $('#tzh').textContent=x.zh;var I=$('#inp');I.value='';I.classList.remove('good');$('#tnext').hidden=true;$('#ttip').textContent='';paint();setTimeout(function(){I.focus()},200);say(x.en)}
function paint(){var t=norm(lines()[ST.li].en),v=norm($('#inp').value),h='';for(var i=0;i<t.length;i++){var c=t.charAt(i),cl=i<v.length?(v.charAt(i)===c?'ok':'no'):(i===v.length?'cur':'');h+='<i class="'+cl+'">'+(c===' '?'&nbsp;':esc(c==="'"?'’':c))+'</i>'}$('#tgt').innerHTML=h}
function onType(){var I=$('#inp'),t=norm(lines()[ST.li].en),v=norm(I.value);
 if(v.length&&t.indexOf(v)!==0){var j=0;while(j<v.length&&v.charAt(j)===t.charAt(j))j++;var w=v.charAt(j),need=t.charAt(j);
  if(!I.__bad){ST.miss++;ST.mt[ST.li]++}I.__bad=1;
  $('#ttip').textContent=need===' '?'💡 這裡 要 空 一格':(need.toLowerCase()===w.toLowerCase()?'💡 '+(need===need.toUpperCase()?'要 大寫 ':'要 小寫 ')+need:(/[.’'?]/.test(need)?'💡 這裡 要 打 '+(need==="'"?'’（撇號）':need):'💡 紅色 的 字母 打錯 了，按 ⌫ 改'))}
 else{I.__bad=0;$('#ttip').textContent=''}
 paint();if(v===t){I.classList.add('good');I.blur();$('#tnext').hidden=false;say(lines()[ST.li].en)}}
function lineNext(){if(ST.li<6){ST.li++;lineGo()}else{ST.sec=Math.round((Date.now()-ST.t0)/1000);ST.seed=1+Math.floor(Math.random()*999);artGo()}}
/* ── 🎨 生 圖（網站 自己 用 你 選 的 字 畫）── */
var STY=[['🌅','夕陽 公園','#FFB86B','#FF6B9A','#7CCB6B'],['🌌','星空','#1B2A6B','#06081F','#2B3A7A'],['🌈','彩虹 花園','#BDE7FF','#FFF1C9','#8EE08E'],['🏠','溫暖 房間','#FFE2C2','#FFC79A','#C98B5A']];
function rnd(s){var x=Math.sin(s)*10000;return x-Math.floor(x)}
function artSVG(c,o){o=o||{};var st=STY[o.style||0],sd=o.seed||1,col=D.COL[String(c.col).split(' ')[0]]||'#FFD54A',col2=D.COL[String(c.col).split(' ').pop()]||col,lk=D.LK[c.lk]||'⭐',cn=D.CN[c.cn]||'✨',pet=pi(c.pet);
 var s='<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g'+sd+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+st[2]+'"/><stop offset="1" stop-color="'+st[3]+'"/></linearGradient>'+
  '<radialGradient id="a'+sd+'"><stop offset="0" stop-color="'+col+'" stop-opacity=".95"/><stop offset=".6" stop-color="'+col2+'" stop-opacity=".45"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></radialGradient></defs>'+
  '<rect width="400" height="300" fill="url(#g'+sd+')"/>';
 if((o.style||0)===1)for(var i=0;i<26;i++)s+='<circle class="tw" style="animation-delay:'+(rnd(sd+i)*1.6).toFixed(2)+'s" cx="'+(rnd(sd*3+i)*400).toFixed(0)+'" cy="'+(rnd(sd*7+i)*170).toFixed(0)+'" r="'+(1+rnd(i+sd)*2.2).toFixed(1)+'" fill="#fff"/>';
 if((o.style||0)===2)['#FF5252','#FFB74D','#FFF176','#81C784','#64B5F6','#BA68C8'].forEach(function(cc,i){s+='<path d="M20,230 A180,180 0 0 1 380,230" fill="none" stroke="'+cc+'" stroke-width="9" opacity=".75" transform="translate(0,'+(i*9)+')"/>'});
 if((o.style||0)===0)s+='<circle cx="320" cy="70" r="34" fill="#FFF3B0" opacity=".9"/>';
 if((o.style||0)===3)s+='<rect x="30" y="40" width="80" height="70" rx="6" fill="#BDE7FF" stroke="#8D5A2B" stroke-width="6"/><path d="M70,40 V110 M30,75 H110" stroke="#8D5A2B" stroke-width="4"/>';
 s+='<rect y="236" width="400" height="64" fill="'+st[4]+'"/>';
 s+='<circle cx="200" cy="160" r="108" fill="url(#a'+sd+')"/>';
 /* 會 做 的 事：動作 特效 */
 var A=c.cn;if(A==='swim')s+='<g class="wave"><path d="M60,250 q20,-14 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#4FC3F7" stroke-width="8"/></g>';
 if(A==='sing'||A==='dance'||A==='talk')for(var m=0;m<4;m++)s+='<text class="up" style="animation-delay:'+(m*.6)+'s" x="'+(250+m*22)+'" y="120" font-size="30">'+(A==='talk'?'💬':'🎵')+'</text>';
 if(A==='run'||A==='hop'||A==='jump'||A==='roll')for(var m2=0;m2<4;m2++)s+='<path d="M'+(60+m2*6)+','+(130+m2*22)+' h60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7" class="tw" style="animation-delay:'+(m2*.2)+'s"/>';
 if(A==='fly'||A==='climb')s+='<text x="60" y="80" font-size="44" class="wave">☁️</text><text x="300" y="120" font-size="38" class="wave" style="animation-delay:.7s">☁️</text>';
 /* 寵物（主角）＋ 顏色 蝴蝶結 */
 s+='<text class="pa" x="200" y="190" font-size="150" text-anchor="middle">'+pet+'</text>';
 s+='<g class="pa"><path d="M200,214 l-26,-14 v28z M200,214 l26,-14 v28z" fill="'+col+'" stroke="#fff" stroke-width="3"/><circle cx="200" cy="214" r="7" fill="'+col2+'" stroke="#fff" stroke-width="3"/></g>';
 /* 喜歡 的 東西：繞著 轉 */
 s+='<g class="orb">';for(var k=0;k<4;k++){var an=k*Math.PI/2+rnd(sd)*1.2;s+='<text x="'+(200+Math.cos(an)*140-18).toFixed(0)+'" y="'+(160+Math.sin(an)*110+14).toFixed(0)+'" font-size="38">'+lk+'</text>'}s+='</g>';
 s+='<text x="350" y="60" font-size="44" text-anchor="middle" class="pa">'+cn+'</text>';
 if(o.magic)for(var q=0;q<10;q++)s+='<text class="tw" style="animation-delay:'+(rnd(q+sd)*1.6).toFixed(2)+'s" x="'+(rnd(q*5+sd)*380+10).toFixed(0)+'" y="'+(rnd(q*9+sd)*220+30).toFixed(0)+'" font-size="'+(14+rnd(q)*14).toFixed(0)+'">✨</text>';
 /* 名字 牌 */
 s+='<g><rect x="120" y="250" width="160" height="40" rx="20" fill="#fff" stroke="'+col+'" stroke-width="5"/><text x="200" y="278" font-size="26" font-weight="900" text-anchor="middle" fill="#2A1A00" font-family="Andika,sans-serif">'+esc(c.pnm)+'</text></g>';
 return s+'</svg>'}
function artGo(){$('#awho').textContent=whoTxt();artPaint();scr('art')}
function artPaint(){var w=$('#artw');w.className='artw fr-'+ST.frame;w.innerHTML=artSVG(ST.ch,{style:ST.style,seed:ST.seed,magic:ST.magic});
 [].forEach.call(document.querySelectorAll('[data-sty]'),function(b){b.classList.toggle('on',+b.getAttribute('data-sty')===ST.style)});
 [].forEach.call(document.querySelectorAll('[data-fr]'),function(b){b.classList.toggle('on',b.getAttribute('data-fr')===ST.frame)});$('#mg').classList.toggle('on',!!ST.magic)}
/* ── 🧠 心智圖（從 自己 的 短文 長 出來）── */
function mmGo(){var c=ST.ch,L=lines(),N=[[200,90,'🏷 name',c.pnm,'名字'],[800,90,'🎨 color',c.col,wz('col',c.col)],[200,520,'❤️ likes',c.lk,wz('lk',c.lk)],[800,520,'💪 can',c.cn,wz('cn',c.cn)]];
 var s='<svg viewBox="0 0 1000 620">';N.forEach(function(n,i){s+='<path id="ml'+i+'" class="mml" d="M500,310 L'+n[0]+','+n[1]+'" stroke="'+['#FFD54A','#FF8DC0','#7CE0FF','#9BF5B8'][i]+'" stroke-width="10" stroke-linecap="round"/>'});
 s+='<g class="mmn on"><circle cx="500" cy="310" r="110" fill="#FFF8E1" stroke="#FFD54A" stroke-width="8"/><text x="500" y="320" font-size="120" text-anchor="middle">'+pi(c.pet)+'</text><text x="500" y="392" font-size="'+Math.min(30,Math.floor(300/(c.pet.length+2)))+'" font-weight="900" text-anchor="middle" fill="#2A1A00">a '+esc(c.pet)+'</text></g>';
 N.forEach(function(n,i){s+='<g id="mn'+i+'" class="mmn"><rect x="'+(n[0]-170)+'" y="'+(n[1]-72)+'" width="340" height="144" rx="30" fill="#141C3F" stroke="'+['#FFD54A','#FF8DC0','#7CE0FF','#9BF5B8'][i]+'" stroke-width="5"/>'+
  '<text x="'+n[0]+'" y="'+(n[1]-26)+'" font-size="30" text-anchor="middle" fill="#BFD3FF" font-weight="800">'+n[2]+'</text><text x="'+n[0]+'" y="'+(n[1]+22)+'" font-size="44" text-anchor="middle" fill="#fff" font-weight="900">'+esc(n[3])+'</text><text x="'+n[0]+'" y="'+(n[1]+58)+'" font-size="26" text-anchor="middle" fill="#FFE9A8" font-weight="800">'+esc(n[4])+'</text></g>'});
 $('#mm').innerHTML=s+'</svg>';scr('mind');var i=0;(function nx(){if(i>=4){$('#mmgo').disabled=false;return}var k=i++;$('#ml'+k).classList.add('on');setTimeout(function(){var g=$('#mn'+k);g.classList.add('on','hot');say(L[[3,4,5,6][k]].en,function(){g.classList.remove('hot');setTimeout(nx,300)})},700)})()}
/* ── 🤖 小老師 評分（看得見 的 規則）── */
function score(){var c=ST.ch,x=['pet','col','lk','cn'].filter(function(k){return isX(k,c[k])}).length,own=(isX('pnm',c.pnm)&&!D.pnm.some(function(o){return o.en===c.pnm}))?1:0;
 var acc=Math.max(0,20-ST.miss*2),cre=Math.min(15,x*4+own*3),fin=5;var tot=Math.min(100,60+acc+cre+fin);tot=Math.round(tot/5)*5;
 return {tot:Math.max(60,tot),parts:[['✍️ 7 句 都 打 對',60,60],['🎯 打字 很 準（打錯 '+ST.miss+' 次）',acc,20],['✨ 用 延伸 字、自己 取 名字',cre,15],['🎨 完成 圖 和 心智圖',fin,5]],x:x,own:own}}
function rateGo(){var r=score(),c=ST.ch;ST.score=r.tot;$('#rsc').textContent='0';scr('rate');
 $('#bars').innerHTML=r.parts.map(function(p){return '<div class="bar"><span>'+p[0]+'</span><span class="t"><i data-w="'+Math.round(p[1]/p[2]*100)+'"></i></span><b>'+p[1]+'／'+p[2]+'</b></div>'}).join('');
 setTimeout(function(){[].forEach.call(document.querySelectorAll('.bar .t i'),function(i){i.style.width=i.getAttribute('data-w')+'%'})},200);
 var n=0,t=setInterval(function(){n=Math.min(r.tot,n+3);$('#rsc').textContent=n;if(n>=r.tot)clearInterval(t)},30);
 var good=['你的 <b>'+esc(c.pnm)+'</b> 會 <b>'+esc(wz('cn',c.cn))+'</b>（'+(c.sx==='b'?'He':'She')+' can '+esc(c.cn)+'.），好 厲害！',(r.x?'你 用了 <b>'+r.x+'</b> 個 ✨ 延伸 字，句子 更 有 自己 的 味道！':'7 句 一個 字 一個 字 打 對，很 認真！'),(ST.miss<=2?'打字 幾乎 沒有 錯，眼睛 和 手 很 準！':'打錯 會 自己 改 回來，這 就是 學習！')];
 var sug=[];if(ST.miss>2){var mx=0,mi=0;ST.mt.forEach(function(v,i){if(v>mx){mx=v;mi=i}});sug.push('第 '+(mi+1)+' 句「'+esc(lines()[mi].en)+'」錯 最多 次 ➜ 再 寫 一次，留意 大寫、空格、句點。')}
 if(!r.x)sug.push('試試 選 ✨ 還有 的 字（例 a hamster、'+he()+' can swim），分數 會 更 高。');if(!r.own)sug.push('也 可以 幫 寵物 自己 取 一個 英文 名字。');if(!sug.length)sug.push('換 一隻 寵物 再 寫 一篇，挑戰 打字 0 錯！');
 $('#cg').innerHTML='🌟 '+good.join('<br>🌟 ');$('#cs').innerHTML='💡 '+sug.slice(0,2).join('<br>💡 ');sendAll(r)}
/* 送 成績（兩人 一台 ＝ 兩個 人 各 一筆）＋ 作品 放上 作品牆 */
function sendAll(r){var ok=Math.round(r.tot/5),qs=[];for(var i=0;i<20;i++)qs.push([i<ok?1:0,0,Math.round((ST.sec||60)/20),0,i<ok?1:0,i]);
 if(typeof scQAdd==='function'&&typeof scLive==='function'&&scLive())ST.ids.forEach(function(id,n){if(!/^\\d{5}$/.test(id))return;scQAdd({id:id,set:'g4gm_r2-st',name:'🐾 Review 2 寫 短文'+(ST.mode===2?'（兩人 一台）':''),m:'g',qs:qs,raw:r.tot,fix:0,mp:0,mw:0,sec:ST.sec||0,src:SCSRC,dev:SCDEV,u:id+Date.now().toString(36)+n,t:Date.now()})});
 if(typeof scFlush==='function')try{scFlush()}catch(e){}
 var me=ST.ids[0];if(!/^\\d{5}$/.test(me)||!LDB.on())return;var cls=me.slice(0,3),wid=ST.ids.slice().sort().join('_');
 LDB.must('PUT','rooms/9'+cls+'/r2/'+wid,{m:ST.ids,c:ST.ch,st:ST.style,sd:ST.seed,mg:ST.magic?1:0,fr:ST.frame,ok:ST.noimg?0:1,ai:r.tot,fx:ST.fx==null?null:ST.fx,t:Date.now()})}
/* ── 🖼 全班 作品牆 ── */
var WS=null,WCLS='',TNM=null,TPW='';
function wallGo(){var me=SCID&&/^\\d{5}$/.test(SCID)?SCID:'';WCLS=WCLS||(me?me.slice(0,3):'');if(!WCLS){$('#wall').querySelector('.wl').innerHTML='<div class="empty">👆 先 登入，就 看得到 全班 的 作品</div>';return}
 $('#wcls').textContent='🖼 全班 作品牆';if(!LDB.on()){$('#wall').querySelector('.wl').innerHTML='<div class="empty">📶 作品牆 還沒 開（現場任務 的 資料庫 沒有 設定）</div>';return}
 wallStop();var A=null,H=null,dr=function(){if(A!==null&&H!==null)wallPaint(A||{},H||{})};
 var s1=LDB.poll('rooms/9'+WCLS+'/r2',4000,function(v){A=v||{};dr()}),s2=LDB.poll('rooms/9'+WCLS+'/r2h',3000,function(v){H=v||{};dr()});WS=function(){s1();s2()}}
function wallStop(){if(WS){WS();WS=null}}
function nm(id){return TNM&&TNM[id]?' '+esc(TNM[id]):''}
/* 2026-12-10 第九十五次 老師：作品牆 嚴禁 班級、號碼；作品 隨機 排（每 個 人 打開 的 順序 不 一樣，4 秒 更新 不 會 跳）*/
var WSEED=Math.floor(Math.random()*1e9);function wHash(k){var h=WSEED|0;for(var i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),2654435761);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return h>>>0}
function wallPaint(A,H){var me=SCID||'',ks=Object.keys(A).sort(function(a,b){return wHash(a)-wHash(b)});
 if(!ks.length){$('#wall').querySelector('.wl').innerHTML='<div class="empty">還 沒有 作品，第一個 寫完 的 就 出現 在 這裡！</div>';return}
 $('#wall').querySelector('.wl').innerHTML='<div class="wall">'+ks.map(function(k){var w=A[k],h=H[k]||{},n=Object.keys(h).length,mine=(w.m||[]).indexOf(me)>=0,L=lines(w.c),FXL=FX3.LIST;
  return '<div class="card"><div class="im">'+(w.ok===0?R85.locked:artSVG(w.c,{style:w.st,seed:w.sd,magic:w.mg}))+(w.ok!==0&&w.fx!=null&&FXL[w.fx]?'<span class="r2ft">'+FXL[w.fx].slice(0,2).join(' ')+'</span>':'')+'</div><div class="tx"><div class="t1">'+esc(L[0].en)+'</div>'+L.slice(1).map(function(x){return esc(x.en)}).join('<br>')+'</div>'+
  '<div class="ft">'+(mine?'<span class="mine">⭐ 我 的 作品</span>':'<span></span>')+'<button class="heart'+(h[me]?' on':'')+'" data-w="'+k+'"'+(mine||!/^\\d{5}$/.test(me)?' disabled':'')+'>❤ '+n+'</button>'+
  '</div></div>'}).join('')+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.heart');if(b&&!b.disabled){var k=b.getAttribute('data-w'),on=b.classList.toggle('on'),me=SCID;b.textContent='❤ '+(parseInt(b.textContent.replace(/\\D/g,''),10)+(on?1:-1));
  if(on)LDB.set('rooms/9'+WCLS+'/r2h/'+k+'/'+me,1);else LDB.del('rooms/9'+WCLS+'/r2h/'+k+'/'+me);return}
 var t=e.target.closest&&e.target.closest('[data-ts]');if(t){LDB.patch('rooms/9'+WCLS+'/r2/'+t.getAttribute('data-ts'),{ts:+t.getAttribute('data-v')});[].forEach.call(document.querySelectorAll('[data-ts="'+t.getAttribute('data-ts')+'"]'),function(x){x.classList.toggle('on',x===t)})}});
/* 老師：打 老師 密碼 ➜ 姓名（只 在 這台 電腦 的 記憶體）＋ 老師 打 分數＋選 班級 */
function tAsk(){var p=prompt('👩‍🏫 老師 密碼');if(!p)return;var u=String(window.SCORE_URL||'').trim();var cls=prompt('看 哪 一班？（例 402）',WCLS||'');if(cls&&/^4\\d\\d$/.test(cls))WCLS=cls;
 if(!u){TPW=p;wallGo();return}fetch(u,{method:'POST',body:JSON.stringify({a:'pw',pw:p})}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok){alert('❌ 密碼 不對');return}TPW=p;TNM={};(j.roster||[]).forEach(function(x){if(x&&x[2])TNM[String(x[0])+(x[1]<10?'0':'')+x[1]]=String(x[2])});wallGo()},function(){alert('📶 連不到 成績系統')})}
addEventListener('load',function(){if(location.hash==='#wall')scr('wall')});
`;

const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>四年級 Review 2｜寫 我 的 寵物 短文（預覽）</title>
<style>${CSS}${ART.CSS}@@C80@@@@C85@@@@CP95@@</style></head><body>
<script>window.SCNOPW=1</script>${SCORE}
<script>${fs.readFileSync(path.join(__dirname, '_fastin.js'), 'utf8')}</script>
<script src="../live/fb.js"></script>
<script>${LDB}</script>
<script src="st/aud.js"></script>
<div class="top"><a class="tb" href="index.html">⬅ Review 2 大廳</a><span class="who" id="topw"></span><a class="tb" href="#" onclick="scr('wall');return false">🖼 作品牆</a></div>
<section class="scr on" id="home">
 <h1>✍️ 寫 我 的 寵物 短文</h1><div class="sub">選 單字 ➜ 句子 自己 打 ➜ 🎤 錄音 ➜ 🪄 寵物 3D 特效 動畫 ➜ 🧠 心智圖 ➜ 🤖 小老師 評分 ➜ 🖼 全班 作品牆</div>
 <button class="big" onclick="start(1)">🙋 一個人 寫<small>用 自己 的 號碼</small></button>
 <button class="big b2" onclick="start(2)">👥 兩人 一台 平板<small>電腦 隨機 分 句子：打字 3 句、錄音 3 句；作品 的 分數 ＝ 兩個 人 各自 的 成績</small></button>
 <button class="big b4" onclick="scr('wall')">🖼 全班 作品牆<small>看 同學 的 作品，按 ❤</small></button>
</section>
<section class="scr" id="pick"><h2>👆 一步 一步 選 字，短文 就 完成</h2><div class="who" id="pwho"></div><div id="picks" style="display:flex;flex-direction:column;gap:10px;align-items:center;width:100%"></div>
 <button class="big b3" id="pgo" disabled onclick="typeGo();scr('type')"></button></section>
<section class="scr" id="type"><div class="who" id="twho"></div><div class="prog" id="tprog"></div><div class="turn" id="turn" hidden></div>
 <div class="tgt" id="tgt"></div><div class="tzh" id="tzh"></div>
 <input class="inp" id="inp" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" oninput="onType()" placeholder="⌨️ 在 這裡 打 上面 的 句子">
 <div class="tip" id="ttip"></div><div class="thint" id="thint"></div>
 <div class="row2"><button class="big b4" onclick="say(lines()[ST.li].en)">🔊 再 聽 一次</button><button class="big b2" onclick="kbHelp('')">⌨️ 大寫、句點、’ 怎麼 打？</button><button class="big b3" id="tnext" hidden onclick="lineNext()">✅ 對了！下 一句 ➜</button></div></section>
<section class="scr" id="rec"><h2>🎤 錄音：先 聽 ➜ 再 說</h2><div class="who" id="rwho"></div><div class="prog" id="rprog"></div><div class="rbox" id="rbox"></div></section>
<section class="scr" id="fx"><h2>📸 你 的 寵物 照片＋🪄 3D 特效</h2><div class="who" id="fxwho"></div><div id="fxmsg" class="r2fm"></div>
 <div class="r2frow"><div class="r2fst" id="fxst"></div><div class="r2fp" id="fxpick"></div></div><button class="big b3" id="fxok" onclick="fxDone()">✅ 就 用 這 個 特效 ➜ 🧠 心智圖</button></section>
<section class="scr" id="art"><h2>🎨 你 的 寵物 圖</h2><div class="who" id="awho"></div><div class="artw" id="artw"></div>
 <div class="tools"><button class="tool" data-sty="0" onclick="ST.style=0;artPaint()">🌅 夕陽 公園</button><button class="tool" data-sty="1" onclick="ST.style=1;artPaint()">🌌 星空</button><button class="tool" data-sty="2" onclick="ST.style=2;artPaint()">🌈 彩虹 花園</button><button class="tool" data-sty="3" onclick="ST.style=3;artPaint()">🏠 溫暖 房間</button></div>
 <div class="tools"><button class="tool" data-fr="gold" onclick="ST.frame='gold';artPaint()">🖼 金 相框</button><button class="tool" data-fr="wood" onclick="ST.frame='wood';artPaint()">🪵 木 相框</button><button class="tool" data-fr="neon" onclick="ST.frame='neon';artPaint()">💡 霓虹</button><button class="tool" id="mg" onclick="ST.magic=!ST.magic;artPaint()">✨ 魔法</button><button class="tool" onclick="ST.seed=1+Math.floor(Math.random()*999);artPaint()">🎲 再 生 一張</button></div>
 <button class="big b3" onclick="$('#mmgo').disabled=true;mmGo()">🧠 看 我 的 心智圖 ➜</button></section>
<section class="scr" id="mind"><h2>🧠 我 的 心智圖</h2><div class="mm" id="mm"></div><button class="big b3" id="mmgo" disabled onclick="rateGo()">🤖 小老師 評分 ➜</button></section>
<section class="scr" id="rate"><h2>🤖 小老師 給 你 的 分數</h2><div class="sc" id="rsc">0</div><div class="bars" id="bars"></div>
 <div class="pers" id="pers"></div><div class="cmt" id="cg"></div><div class="cmt sug" id="cs"></div>
 <div class="row2"><button class="big b2" onclick="pickGo()">✏️ 改 一改 再 送（分數 會 更新）</button><button class="big b4" onclick="r2Wall()">🖼 放上 作品牆 ➜ 看 全班</button></div></section>
<section class="scr" id="wall"><h2 id="wcls">🖼 全班 作品牆</h2>
 <div class="wrule"><div><span class="wi">👀</span><b>看 同學 的 作品</b></div><div><span class="wi">❤</span><b>喜歡 ➜ 按 一次</b></div><div><span class="wi">⭐</span><b>自己 的 不能 按</b></div></div>
 <div class="wl" style="width:100%"></div></section>
<div class="ov" id="kov"><div class="who" id="kmsg"></div><div class="kd" id="kd"></div><div class="kp">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button onclick="kpKey('${n}')">${n}</button>`).join('')}<button onclick="kpKey('del')">⌫</button><button onclick="kpKey('0')">0</button><button onclick="kpKey('ok')" style="background:#2BCB6C">✔</button></div><button class="tool" onclick="$('#kov').classList.remove('on')">✖ 取消</button></div>
<div class="ov kbov" id="kbov" onclick="if(event.target===this)this.classList.remove('on')"><div class="kbw"><h2>⌨️ iPad 鍵盤 怎麼 打？</h2><div id="kbs"></div><button class="big b3" onclick="$('#kbov').classList.remove('on');$('#inp').focus()">👌 知道 了</button></div></div>
<script>${JS}</script>
<script>@@RU81@@</script>
<script>@@FX81@@</script>
<script>@@REC80@@</script>
<script>@@S80@@</script>
<script>@@S85@@</script>
<script>@@P95@@</script>
<script>@@X85@@</script>
<script>@@RES84@@</script>
<script>@@IL133@@</script>
</body></html>`;
/* 2026-12-17 第一百二十二次（老師：寫 短文 選 單字 頁 每 個 字〔🔍〕秒懂 頁）：選項 卡 右上角 小〔🔍〕＝ 秒懂 頁（雙語 注音、KK、IPA、🔤 拼讀、🎵 音節）；點 卡片 ＝ 照舊 選 這 個 字 */
let html122 = html;
{ const ZT = [].concat(PETS.map(p => p.en), D.nm.map(o => o.en), D.pnm.map(o => o.en), D.col.map(o => o.en), D.lk.map(o => o.en), D.cn.map(o => o.en), ['I have a an My name is His Her He’s She’s He She likes can']);   /* 第一百三十一次：「我 的 短文」表格 的 每 個 英文 字 也 有〔🔍〕*/
  const WZ = require('../lesson/_wpzoom.js')(ZT, '../phonics/au/', { sel: '#picks .chip[data-v]:not([data-k="sx"]), #picks .p9tab td.p9e .wpwd', w: 'function(t){return t.getAttribute("data-v")||t.getAttribute("data-w")||""}', zh: 'function(t){var z=t.querySelector("small");return z?z.textContent.trim():""}', ic: 'function(t){return ""}',
    css: '#picks .chip{position:relative}#picks .chip .wpz{transform:none;top:0;right:0;width:40px;height:40px;min-width:40px;min-height:40px;color:rgba(255,224,122,.75)}#picks .chip .wpz svg{width:46%;height:46%;background:rgba(255,210,74,.2)}' });
  html122 = html122.replace('</style>', () => WZ.CSS + '</style>').replace('</body></html>', () => '<script>' + require('../lesson/_wpwords.js')('#picks .p9tab td.p9e') + '</script>' + WZ.HTML + '</body></html>').replace('</style>', () => require('../lesson/_wpwords.js').CSS + '#picks .p9tab td.p9e .wpz{transform:translate(55%,-50%)}</style>'); if (WZ.miss.length) console.log('🔍 查不到：' + WZ.miss.join(' ')); }
fs.writeFileSync(path.join(__dirname, 'story.html'), html122.replace('</body></html>', () => '<script>' + fs.readFileSync(path.join(__dirname, '_rc102.js'), 'utf8') + '</script><script>' + fs.readFileSync(path.join(__dirname, '_map121.js'), 'utf8') + '</script><script>' + fs.readFileSync(path.join(__dirname, '_sel149.js'), 'utf8') + '</script></body></html>').replace('@@REC80@@', () => REC80).replace('@@S80@@', () => S80).replace('@@P95@@', () => fs.readFileSync(path.join(__dirname, '_pick95.js'), 'utf8')).replace('@@S85@@', () => fs.readFileSync(path.join(__dirname, '_story85.js'), 'utf8')).replace('@@CP95@@', () => fs.readFileSync(path.join(__dirname, '_pick95.css'), 'utf8')).replace('@@C85@@', () => fs.readFileSync(path.join(__dirname, '_story85.css'), 'utf8')).replace('@@X85@@', () => fs.readFileSync(path.join(__dirname, '_x85.js'), 'utf8')).replace('@@RES84@@', () => fs.readFileSync(path.join(__dirname, '_resume.js'), 'utf8')).replace('@@IL133@@', () => fs.readFileSync(path.join(__dirname, '_il133.js'), 'utf8')).replace('@@C80@@', () => C80).replace('@@RU81@@', () => RU81).replace('@@FX81@@', () => FX81));   /* 第八十次：不 經過 樣板 字串（\\d 才 不會 被 吃掉）*/
console.log('story ok：寵物 ' + PETS.length + '、語音 ' + r.total + ' 句（新做 ' + r.made + '）');
require('./_andika.js')();
