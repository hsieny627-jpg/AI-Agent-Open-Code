/* review2/_test_build.js — 第八十次：📝 前測／後測＋😊 問卷（test.html）、📱 一鍵 QR（qr.html）、📊 老師 看 結果（result.html）
 *   node review2/_test_build.js（語音 用 review2/st/ 已經 有 的；先 跑 _story_build.js）
 * 量測：node review2/_verify_80b.js */
const fs = require('fs'), path = require('path');
const TDm = require('./_test_data.js');
TDm.reCheck(); TDm.p2Check();   /* 重做的 7 題：跟舊前測完全不同，不對就停 */
const TD = { pre: TDm.form('pre'), post: TDm.form('post'), re: TDm.form('re'), post2: TDm.form('post2'), keep: TDm.KEEP };
const LDB = fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8');
const RU = fs.readFileSync(path.join(__dirname, '_rules.js'), 'utf8'), REC = require('../score/_quiet.js').js + '\n' + fs.readFileSync(path.join(__dirname, '_rec.js'), 'utf8'), TJS = fs.readFileSync(path.join(__dirname, '_test.js'), 'utf8');
const ACTL = require('../score/_actl.js'), FAIR = fs.readFileSync(path.join(__dirname, '_fair.js'), 'utf8');   /* 第一百五十次：⚖️ 公平秒懂動畫（前測、後測、問卷以前）*/
const SCORE = require('../score/_client.js').home(4, '../', 'school');
const MAIN = require.main === module;   /* 第一百二十三次：dream/_test_build.js 也 用 這裡 的 樣板（require 進來 的 時候 不 寫 檔）*/
const W = (f, s) => MAIN && fs.writeFileSync(path.join(__dirname, f), s);
const BASE = `*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{background:#0B1026}
body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#24305E,#0B1026 70%);color:#fff;font-family:"Andika","Noto Sans TC","PingFang TC",sans-serif;overflow-x:hidden}
button{font-family:inherit;cursor:pointer}
h1{margin:0;font-size:clamp(28px,4.4vh,46px);color:#FFD54A;text-align:center}
h2{margin:0;font-size:clamp(24px,3.4vh,34px);text-align:center}
/* 第一百四十九次：登入 那 一條 跟 標題 疊 在 一起 ➜ 測驗 中 不 放（誰 在 做 ＝ 畫面 上 🅰🅱）*/#scbar{display:none!important}
.top{position:fixed;left:0;right:0;top:0;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:rgba(0,0,0,.35);z-index:20;gap:8px}
.tb{min-height:52px;border:2px solid #8FA4D8;border-radius:16px;background:#1C2650;color:#fff;font-size:clamp(17px,2.2vh,21px);font-weight:900;padding:4px 14px;text-decoration:none;display:inline-flex;align-items:center}
.big{min-height:80px;width:min(100%,640px);border:0;border-radius:24px;font-size:clamp(23px,3.3vh,31px);font-weight:900;color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 8px 0 #B07A00;padding:8px 16px}
.big small{display:block;font-size:.6em;font-weight:700;opacity:.85}
.big.b2{background:linear-gradient(#7CE0FF,#2BA8E0);color:#062638;box-shadow:0 8px 0 #146C94}
.big.b3{background:linear-gradient(#9BF5B8,#2BCB6C);color:#05301A;box-shadow:0 8px 0 #12783C}
.big.b4{background:linear-gradient(#D6E4FF,#7FA6FF);color:#0A1E4A;box-shadow:0 8px 0 #3B5FB5}
.big:active{transform:translateY(5px);box-shadow:0 3px 0 rgba(0,0,0,.4)}
.big:disabled{filter:grayscale(1);opacity:.5}
.row2{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;width:min(100%,1000px)}
.row2 .big{width:auto;flex:1 1 220px}
`;
const CSS = BASE + `
.scr{display:none;min-height:100vh;padding:clamp(72px,9vh,96px) clamp(12px,3vw,40px) 30px;flex-direction:column;align-items:center;gap:14px}
.scr.on{display:flex}
.who{font-size:clamp(19px,2.6vh,25px);font-weight:900;color:#FFE38A;text-align:center}
.ist{width:min(100%,860px);background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.15);border-radius:20px;padding:12px 18px;font-size:clamp(20px,2.8vh,28px);font-weight:800;line-height:1.45}
.ist .n{color:#FFD54A;font-size:1.2em;margin-right:6px}.ist i{font-style:normal}
.ist small{display:block;color:#BFD3FF;font-size:.72em}
.ist.two{background:#123B3B;border-color:#00A6A6}
/* 問卷 */
.sprog{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.sprog b{width:22px;height:22px;border-radius:50%;background:#23305E;border:2px solid #56689E}
.sprog b.done{background:#2BCB6C;border-color:#9BF5B8}.sprog b.now{background:#FFD54A;border-color:#FFF2B3;transform:scale(1.25)}
.sprog span{font-size:20px;font-weight:900;margin-left:8px;color:#BFD3FF}
.sq{width:min(100%,900px);min-height:3.2em;display:flex;align-items:center;justify-content:center;text-align:center;font-size:clamp(28px,4.6vh,46px);font-weight:900;line-height:1.35;background:#FFF8E1;color:#2A1A00;border-radius:26px;padding:14px 22px}
.faces{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:min(100%,960px)}
.face{border:3px solid #56689E;border-radius:22px;background:#141C3F;color:#fff;min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px}
.face span{font-size:clamp(50px,8vh,76px);line-height:1}
.face b{font-size:clamp(18px,2.5vh,24px)}
.face.on{background:#FFD54A;color:#2A1A00;border-color:#FFF2B3;transform:scale(1.05)}
.tool{min-height:58px;border:2px solid #8FA4D8;border-radius:18px;background:#1C2650;color:#fff;font-size:clamp(18px,2.4vh,23px);font-weight:900;padding:4px 16px}
.tool:disabled{opacity:.35}
textarea{width:min(100%,860px);min-height:140px;font-size:clamp(22px,3vh,28px);border-radius:20px;border:3px solid #8FA4D8;background:#0E1533;color:#fff;padding:12px;font-family:inherit}
/* 挑戰 */
.tprog{display:flex;gap:5px;flex-wrap:wrap;justify-content:center}
.tprog b{width:26px;height:14px;border-radius:7px;background:#23305E}
.tprog b.done{background:#2BCB6C}.tprog b.now{background:#FFD54A;transform:scaleY(1.5)}
.thead{font-size:clamp(26px,4vh,40px);font-weight:900;text-align:center}
.thead .pt{display:inline-block;padding:0 14px;border-radius:14px;background:#7C4DFF;margin-right:6px}
.thead small{display:block;font-size:.55em;color:#BFD3FF}
.tbody{width:min(100%,1060px);display:flex;flex-direction:column;align-items:center;gap:14px}
.spk{min-height:70px;border:0;border-radius:20px;background:#2BA8E0;color:#fff;font-size:clamp(22px,3vh,28px);font-weight:900;padding:6px 22px}
.spk small{display:block;font-size:.62em}
.opts{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:100%}
.opt{border:3px solid #56689E;border-radius:22px;background:#FFFDF5;color:#2A1A00;min-height:clamp(130px,20vh,200px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px}
.opt .em{font-size:clamp(64px,11vh,110px);line-height:1}
.opt .sw{width:clamp(80px,12vh,120px);height:clamp(80px,12vh,120px);border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 3px #888}
.opt .lb{font-size:clamp(20px,2.8vh,28px);font-weight:900}
.opt .tw{font-size:clamp(34px,5.5vh,56px);font-weight:900}
.opts.txt .opt{min-height:110px}
.opt.pk{background:#FFD54A;border-color:#B07A00;transform:scale(.96)}
.story{width:min(100%,900px);background:#FFF8E1;color:#2A1A00;border-radius:22px;padding:12px 20px;font-size:clamp(22px,3.1vh,30px);font-weight:800;line-height:1.5}
.story .st{font-weight:900;color:#C2185B;text-align:center}
.q{font-size:clamp(24px,3.5vh,34px);font-weight:900;text-align:center;line-height:1.35}
.q small{display:block;font-size:.62em;color:#BFD3FF;font-weight:700}
.tiles{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.tiles span{font-size:clamp(32px,5vh,50px);font-weight:900;background:#FFFDF5;color:#2A1A00;border-radius:16px;padding:4px 18px;border:3px solid #FFD54A}
.inp{width:min(100%,900px);min-height:76px;font-size:clamp(30px,5vh,46px);font-weight:900;border-radius:20px;border:4px solid #FFD54A;background:#0E1533;color:#fff;padding:4px 18px;text-align:center}
.spic .em{font-size:clamp(80px,13vh,130px)}
.ssay{font-size:clamp(40px,7vh,70px);font-weight:900;color:#FFD54A}
.rmsg{font-size:clamp(21px,2.9vh,28px);font-weight:900;text-align:center;line-height:1.4}
.rmsg small{color:#BFD3FF}
.recing{display:flex;flex-direction:column;align-items:center;gap:12px}
.mic{font-size:70px;animation:mic 1s infinite}
@keyframes mic{50%{transform:scale(1.15)}}
.lvl{width:min(80vw,500px);height:20px;border-radius:10px;background:#23305E;overflow:hidden}
.lvl i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2BCB6C,#FFD54A)}
.sdone{font-size:clamp(28px,4vh,40px);font-weight:900;text-align:center;color:#9BF5B8}
.sdone small{display:block;font-size:.55em;color:#BFD3FF}
/* 完成 */
.dsc{font-size:clamp(80px,14vh,140px);font-weight:900;color:#FFD54A;text-shadow:0 0 30px rgba(255,213,74,.6);line-height:1}
.bars{width:min(100%,760px);display:flex;flex-direction:column;gap:8px}
.bar{display:grid;grid-template-columns:4.5em 1fr 5em;gap:10px;align-items:center;font-size:clamp(20px,2.7vh,26px);font-weight:800}
.bar .t{position:relative;height:26px;border-radius:13px;background:#23305E;overflow:hidden}
.bar .t i{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#2BCB6C,#FFD54A);transition:width 1.2s ease}
.bar .t i.pv{background:rgba(255,255,255,.35);top:16px;transition:none}
.leg{font-size:18px;color:#BFD3FF;text-align:center}.leg i{display:inline-block;width:30px;height:12px;border-radius:6px;background:linear-gradient(90deg,#2BCB6C,#FFD54A);vertical-align:middle}.leg i.pv{background:rgba(255,255,255,.45)}
.cmt{width:min(100%,900px);background:#FFF8E1;color:#2A1A00;border-radius:22px;padding:14px 20px;font-size:clamp(21px,2.8vh,27px);font-weight:800;line-height:1.5;text-align:center}
.cmt b{color:#C2185B}
.ov{position:fixed;inset:0;background:rgba(5,8,20,.9);z-index:40;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:20px}
.ov.on{display:flex}
.kp{display:grid;grid-template-columns:repeat(3,86px);gap:10px}
.kp button{height:76px;border:0;border-radius:18px;background:#23305E;color:#fff;font-size:34px;font-weight:900}
.kd{font-size:52px;font-weight:900;letter-spacing:.15em;min-height:64px;color:#FFD54A}
@media (max-width:700px){.opts,.faces{grid-template-columns:repeat(2,1fr)}}
`;
const test = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>四年級 Review 2｜前測／後測＋英文 心情 問卷</title>
<style>${CSS}</style></head><body>
<script>window.SCNOPW=1</script>${SCORE}
<script>${require('fs').readFileSync(require('path').join(__dirname, '_fastin.js'), 'utf8')}</script>
<script src="../live/fb.js"></script>
<script>@@LDB@@</script>
<script src="st/aud.js"></script>
<div class="top"><a class="tb" href="index.html">⬅ Review 2 大廳</a><span class="who" id="ttl"></span><span></span></div>
<section class="scr" id="home"><h1 id="htl">📝 Review 2 挑戰</h1>
 <button class="big" onclick="start(1)">🙋 一個人 做</button><button class="big b2" onclick="start(2)">👥 兩人 一台（輪流 做）</button></section>
<section class="scr" id="intro"><h1>🌟 小小 準備</h1><div class="who" id="iwho"></div><div id="isteps" style="display:flex;flex-direction:column;gap:10px;align-items:center;width:100%"></div>
 <button class="big b3" id="igo" onclick="RULES.show('test',T.ids.length,personGo)">👉 開始</button></section>
<section class="scr" id="hand"><h1>🤝 交給 下一位</h1><div class="who" id="hwho" style="font-size:40px"></div><div class="cmt">換 你 了！一樣 先 😊 問卷、再 🎯 挑戰。<br>剛剛 那 位 同學：先 不要 說 答案 喔 🤫</div><button class="big b3" onclick="personGo()">👉 我 準備 好 了</button></section>
<section class="scr" id="sv"><div class="who">😊 我 的 英文 心情　<span id="swho"></span></div><div class="sprog" id="sprog"></div>
 <div class="sq" id="sq"></div><div class="faces" id="sfaces"></div>
 <div class="row2"><button class="tool" id="sback" onclick="svBack()">⬅ 上 一題</button><button class="tool" id="szh" onclick="zhSay(SVL[T.si].t)">🔊 唸 題目</button></div>
 <div class="who" style="color:#BFD3FF;font-size:18px">沒有 對 錯，照 真心 選；老師 只 看 全班 的 樣子</div></section>
<section class="scr" id="svo"><h2>✏️ 你 想 對 老師 說 什麼？（可以 不 寫）</h2><textarea id="sotxt" maxlength="200" placeholder="例：我 喜歡 錄音…"></textarea><button class="big b3" onclick="svDone()">✅ 好 了</button></section>
<section class="scr" id="tin"><h1>🎯 挑戰 開始！</h1><div class="who" id="tiwho"></div>
 <div class="ist"><span class="n">🎧</span> A 聽 ➜ 選 圖（<i data-p="A">4</i> 題）</div><div class="ist"><span class="n">📖</span> B 讀 短文 ➜ 回答（<i data-p="B">3</i> 題）</div><div class="ist"><span class="n">⌨️</span> C 照 規則 打 句子（<i data-p="C">3</i> 題）</div><div class="ist"><span class="n">🎤</span> D 大聲 唸 句子（<i data-p="D">2</i> 題）</div>
 <div class="cmt">每 一題 選 了 就 下 一題，<b>不 會 告訴 你 對 錯</b>（做完 才 看 分數）。不會 的 猜 一個 就好 😊</div>
 <button class="big b3" onclick="tGo()">🚀 開始</button></section>
<section class="scr" id="tst"><div class="who" id="twho"></div><div class="tprog" id="tprog"></div><div class="thead" id="thead"></div><div class="tbody" id="tbody"></div></section>
<section class="scr" id="done"><h1>🎉 完成！</h1><div class="who" id="dwho"></div><div class="dsc" id="dsc">0</div><div class="bars" id="dbars"></div><div class="cmt" id="dmsg"></div>
 <button class="big b3" id="dnext" onclick="dNext()"></button></section>
<div class="ov" id="kov"><div class="who" id="kmsg"></div><div class="kd" id="kd"></div><div class="kp">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button onclick="kpKey('${n}')">${n}</button>`).join('')}<button onclick="kpKey('del')">⌫</button><button onclick="kpKey('0')">0</button><button onclick="kpKey('ok')" style="background:#2BCB6C">✔</button></div><button class="tool" onclick="$('#kov').classList.remove('on')">✖ 取消</button></div>
<script>var TD=${JSON.stringify(TD)},TSV=${JSON.stringify(TDm.SV)},TPIC=${JSON.stringify(TDm.PIC)},TCOL=${JSON.stringify(TDm.COL)};</script>
<style>${ACTL.css}</style><script>${ACTL.js}</script>
<script>${FAIR}</script>
<script>@@RU@@</script>
<script>@@REC@@</script>
<script>@@TJS@@</script>
</body></html>`;
W('test.html', test.replace('@@LDB@@', () => LDB).replace('@@RU@@', () => RU).replace('@@REC@@', () => REC).replace('@@TJS@@', () => TJS));

/* ── 📱 一鍵 QR ── */
const qr = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>四年級 Review 2｜一鍵 QR Code</title>
<style>${BASE}
.wrap{padding:84px clamp(12px,3vw,40px) 40px;display:flex;flex-direction:column;align-items:center;gap:16px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:18px;width:min(100%,1300px)}
.c{background:#141C3F;border:3px solid #3A4A86;border-radius:26px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px}
.c.k0{border-color:#FF9A3C;box-shadow:0 0 24px rgba(255,154,60,.5)}.c.k1{border-color:#FFD54A}.c.k2{border-color:#2BCB6C}
.c h2{font-size:clamp(24px,3.3vh,32px)}
.c .how{font-size:clamp(18px,2.4vh,23px);color:#BFD3FF;font-weight:800;text-align:center;line-height:1.4}
.qr{width:min(100%,340px);aspect-ratio:1;background:#fff;border-radius:18px;padding:10px;cursor:zoom-in}
.qr svg{width:100%;height:100%;display:block}
.u{font-size:16px;color:#9FB0DA;word-break:break-all;text-align:center}
.b{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.b button,.b a{min-height:60px;border:0;border-radius:18px;background:#2BA8E0;color:#fff;font-size:clamp(19px,2.5vh,23px);font-weight:900;padding:4px 18px;text-decoration:none;display:inline-flex;align-items:center}
.b a.go{background:#2BCB6C;color:#05301A}
.sw{display:flex;align-items:center;gap:12px;font-size:clamp(19px,2.6vh,24px);font-weight:900;background:#1C2650;border-radius:18px;padding:10px 16px;cursor:pointer;text-align:left}
.sw input{width:34px;height:34px}
.full{position:fixed;inset:0;background:#fff;z-index:50;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#111}
.full.on{display:flex}.full .qr{width:min(86vw,82vh);cursor:zoom-out;padding:0}.full h2{color:#111;font-size:clamp(26px,4vh,44px)}
.note{width:min(100%,1300px);background:#FFF8E1;color:#2A1A00;border-radius:20px;padding:12px 18px;font-size:clamp(18px,2.4vh,22px);font-weight:800;line-height:1.5}
</style></head><body>
<script src="../score/qr.js"></script>
<div class="top"><a class="tb" href="index.html">⬅ Review 2 大廳</a><b style="font-size:22px">📱 Review 2 一鍵 QR Code</b><a class="tb" href="result.html">📊 結果</a></div>
<div class="wrap"><div class="cards" id="cards"></div>
<div class="note">📌 學生 掃 QR ➜ 打 班級＋座號（5 碼）➜ <b>不用 密碼</b> 直接 開始。兩人 一台：第二位 也 打 自己 的 5 碼，分數 各 算 各 的。<br>
😊 問卷、🎯 前測：<b>放在 開始 寫 以前</b>（先 問卷 ➜ 再 前測，約 6 分鐘；兩人 一台 輪流 約 12 分鐘）；做過 的 人 不會 再 做（同 一台 平板 或 雲端 有 紀錄）。</div></div>
<div class="full" id="full" onclick="this.classList.remove('on')"><h2 id="ft"></h2><div class="qr" id="fq"></div><div class="u" id="fu"></div></div>
<script>
var PRE=localStorage.getItem('r2qrpre')!=='0';
function abs(p){return location.href.replace(/[^/]*([?#].*)?$/,'')+p}
function svg(u){try{var c=qrcode(0,'M');c.addData(u);c.make();return c.createSvgTag({cellSize:8,margin:2,scalable:true})}catch(e){return 'QR Code 做不出來'}}
var G=[['k0','🗺 任務 地圖（學生 只 要 掃 這 一個）','index.html','掃 ➜ 打 5 碼（不用 密碼）➜ 地圖 一步 一步 帶：🎬 看懂 短文 ➜ ✍️ 寫 ➜ 🏅 背 ➜ 🎮 25 題 ➜ 😊 問卷 ➜ 🚀 第二篇'],['k1','✍️ 寫 寵物 短文','story.html','掃 ➜ 打 5 碼 ➜ 一個人／兩人 一台 寫 短文、打字、錄音、班級 動態牆'],['k2','📝 後測＋英文 心情 問卷','test.html?f=post','寫完 短文 會 自動 帶 去；這 個 QR ＝ 沒有 寫 短文 的 人 補 做 用（約 12 分鐘）']];
function draw(){document.getElementById('cards').innerHTML=G.map(function(g,i){var u=abs(g[2]+(i===1&&PRE?'?pre=1':''));
 return '<div class="c '+g[0]+'"><h2>'+g[1]+'</h2><div class="how">'+g[3]+'</div>'+(i===1?'<label class="sw"><input type="checkbox" id="pre" '+(PRE?'checked':'')+' onchange="PRE=this.checked;localStorage.setItem(\\'r2qrpre\\',PRE?\\'1\\':\\'0\\');draw()"> 🌟 第一次 進來 先 做 😊 問卷＋🎯 前測<br><small style="color:#BFD3FF">（打勾 ＝ 自動；不 打勾 ＝ 直接 寫 短文）</small></label>':'')+
 '<div class="qr" data-i="'+i+'">'+svg(u)+'</div><div class="u">'+u+'</div><div class="b"><button data-u="'+u+'">📋 複製 網址</button><button data-i="'+i+'">🔍 放大</button><a class="go" href="'+u+'">▶ 打開</a></div></div>'}).join('')}
draw();
document.addEventListener('click',function(e){var b=e.target.closest('[data-u]');if(b&&b.tagName==='BUTTON'){var u=b.getAttribute('data-u'),t=b.textContent,d=function(){b.textContent='✅ 複製 好 了';setTimeout(function(){b.textContent=t},1500)};
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(d,function(){prompt('複製 這 個 網址',u)});else prompt('複製 這 個 網址',u);return}
 var q=e.target.closest('[data-i]');if(q&&!q.closest('.full')){var i=+q.getAttribute('data-i'),g=G[i],u=abs(g[2]+(i===1&&PRE?'?pre=1':''));document.getElementById('ft').textContent=g[1];document.getElementById('fq').innerHTML=svg(u);document.getElementById('fu').textContent=u;document.getElementById('full').classList.add('on')}});
</script></body></html>`;
W('qr.html', qr);

/* ── 📊 老師 看 結果（只有 5 碼，沒有 姓名）── */
const res = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>四年級 Review 2｜前後測＋問卷 結果</title>
<style>${BASE}
.wrap{padding:84px clamp(10px,2.5vw,36px) 40px;display:flex;flex-direction:column;align-items:center;gap:16px}
.bx{width:min(100%,1300px);background:#141C3F;border:2px solid #3A4A86;border-radius:22px;padding:14px 18px}
.bx h2{text-align:left;margin-bottom:8px}
.cls{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.ver{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0}.ver button{min-height:54px;padding:6px 16px;border-radius:14px;border:2px solid #4A5A9A;background:#1B2550;color:#fff;font-size:20px;font-weight:900;font-family:inherit}.ver button.on{background:#FFD54A;color:#2A1A00;border-color:#FFD54A}.ver .sm{flex-basis:100%;font-size:18px;color:#BFD3FF}tr.aft td{background:rgba(255,213,74,.08)}tr.aft small{color:#FFD54A}
.cls button{min-height:56px;min-width:84px;border:2px solid #8FA4D8;border-radius:16px;background:#1C2650;color:#fff;font-size:22px;font-weight:900}
.cls button.on{background:#FFD54A;color:#2A1A00}
.cls input{min-height:56px;width:9em;font-size:22px;border-radius:16px;border:2px solid #8FA4D8;background:#0E1533;color:#fff;padding:0 10px}
.kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.kpi div{background:#1C2650;border-radius:18px;padding:10px;text-align:center;font-size:19px;font-weight:800;color:#BFD3FF}
.kpi b{display:block;font-size:40px;color:#FFD54A}
table{border-collapse:collapse;width:100%;font-size:clamp(17px,2.2vh,21px)}
th,td{border-bottom:1px solid #2A3466;padding:6px 8px;text-align:center}
th{color:#FFD54A;position:sticky;top:64px;background:#141C3F}
.hw{background:#0E1533;border-radius:18px;padding:14px;margin-top:6px}.hwst{min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}
.hwst h3{font-size:clamp(24px,3vh,32px);color:#FFE38A;margin:0}.hwst .s{font-size:clamp(20px,2.6vh,26px);font-weight:800;line-height:1.5}.hwst .s b{color:#FFD54A}
.hwbar{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:10px}.hwbar button{min-height:52px;min-width:64px;border-radius:14px;border:2px solid #56689E;background:#22324A;color:#fff;font-size:20px;font-weight:900;padding:0 14px}#hwn{font-size:20px;font-weight:800}
.hwsrc{margin-top:12px}.hwsrc summary{font-size:20px;font-weight:900;color:#7FDBFF;cursor:pointer;min-height:44px}
.hk{display:flex;gap:18px;align-items:flex-end;justify-content:center}.hk .k{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:20px;font-weight:800}
.hk .bar{width:70px;border-radius:12px 12px 0 0;background:#8FA4D8;height:0;animation:hgrow 1.2s ease-out forwards}.hk .bar.b{background:#FFD54A;animation-delay:.9s}
@keyframes hgrow{to{height:var(--h)}}.hpop{opacity:0;animation:hpop .6s ease-out forwards}@keyframes hpop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
.hdots{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:520px}.hdots i{width:26px;height:26px;border-radius:50%;background:#8FA4D8;animation:hdot 2.4s ease-in-out infinite}
@keyframes hdot{0%,40%{background:#8FA4D8;transform:none}60%,100%{background:#7CFFB2;transform:translateY(-10px)}}
.hsz{display:flex;gap:10px;align-items:flex-end}.hsz div{border-radius:50%;background:#FFD54A;display:flex;align-items:center;justify-content:center;color:#2A1A00;font-weight:900}
.hq{display:flex;gap:10px}.hq span{padding:6px 12px;border-radius:12px;background:#33407A;font-size:20px;font-weight:800;animation:hq 2s ease-in-out infinite}.hq span:nth-child(2){animation-delay:.2s}.hq span:nth-child(3){animation-delay:.4s}
@keyframes hq{50%{background:#2BCB6C;color:#06301B}}
.tbw{overflow:auto;max-height:72vh;margin-top:10px;border-radius:16px;border:2px solid #2A3466}
#tb{min-width:760px}#tb th{position:sticky;top:0;z-index:1;padding:10px 8px;white-space:nowrap;font-size:clamp(17px,2.1vh,20px)}#tb tr:nth-child(2) th{top:46px}
#tb th.g0{background:#1E2A55;color:#fff}#tb th.g1{background:#3A2E00;color:#FFE38A}#tb th.g2{background:#123A2A;color:#9BF5B8}
#tb td{padding:12px 10px;white-space:nowrap;line-height:1.3}#tb tbody tr:nth-child(odd) td{background:#18224A}#tb tbody tr:nth-child(even) td{background:#121A3A}
#tb td.c0{font-weight:900;color:#fff}#tb td.cn{font-size:1.15em}#tb td small{display:block;font-size:14px;color:#FFB4B4}
#tb td:nth-child(3),#tb td:nth-child(7){border-left:3px solid #2A3466}
td.up{color:#7CFFB2;font-weight:900}td.dn{color:#FFB4B4;font-weight:900}
.ib{display:grid;grid-template-columns:minmax(10em,2fr) 3fr;gap:8px 14px;align-items:center;font-size:clamp(17px,2.2vh,21px);font-weight:800}
.ib .t{position:relative;height:30px;background:#23305E;border-radius:10px}
.ib .t i{position:absolute;left:0;height:14px;border-radius:7px}
.ib .t i.a{top:1px;background:#8FA4D8}.ib .t i.b{top:15px;background:#FFD54A}
.ib .t span{position:absolute;right:6px;top:4px;font-size:16px;color:#fff}
.leg{font-size:17px;color:#BFD3FF}.leg i{display:inline-block;width:26px;height:10px;border-radius:5px;vertical-align:middle;margin:0 4px}
.dl{min-height:56px;border:0;border-radius:16px;background:#2BCB6C;color:#05301A;font-size:21px;font-weight:900;padding:4px 18px}
.note{font-size:17px;color:#BFD3FF;line-height:1.5}
.op{font-size:19px;line-height:1.6}
.bx.hl{border-color:#FFD54A}.bx h3{color:#9BF5B8;font-size:21px;margin:12px 0 6px}
.vd{background:#0E1533;border-radius:18px;padding:12px 16px;font-size:20px;font-weight:800;line-height:1.6}.rebx{margin-top:12px;background:#0E1533;border:2px solid #7CE0FF;border-radius:18px;padding:12px 16px;font-size:20px;font-weight:800;line-height:1.5}.rebx b{color:#7CE0FF}.rebx table{border-collapse:collapse;margin:8px 0;width:min(100%,620px)}.rebx th,.rebx td{padding:6px 14px;border-bottom:1px solid #2A3466;text-align:center;font-size:20px}.rebx td:first-child,.rebx th:first-child{text-align:left}.rebx td:last-child{color:#FFD54A;font-weight:900}.vd .big{font-size:clamp(22px,2.8vh,30px)}.vd b{color:#FFD54A}
.ok{color:#7CFFB2}.dn{color:#FFB4B4}.gy{color:#BFD3FF}.sm{font-size:16px;color:#BFD3FF;font-weight:600}
.dmb{width:100%;max-width:900px;display:block}
.prg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:16px;margin:12px 0}.prg h3{margin:4px 0 8px}.prs{width:100%;max-width:640px;display:block;background:#0E1533;border-radius:18px;margin-bottom:8px}
.prd{animation:prd .5s ease-out both}@keyframes prd{from{opacity:0;transform:scale(.2);transform-origin:center;transform-box:fill-box}}.prl{animation:prl 1.2s .6s ease-out both}@keyframes prl{from{opacity:0}}
.prt{border-collapse:collapse;font-size:20px;font-weight:800;min-width:min(100%,560px)}.prt th,.prt td{border:1px solid #3A4A86;padding:8px 14px;text-align:center}.prt th{background:#1C2650;color:#FFD54A}
.prb{margin-left:10px;min-height:56px}
.qf{margin:8px 0 14px}.qf h3{margin:4px 0}.qf ol{font-size:19px;line-height:1.7;padding-left:1.6em}.qst{font-size:18px;background:#0E1533;border-radius:12px;padding:8px 12px}.pp{display:inline-block;background:#33407A;border-radius:8px;padding:0 8px;font-size:15px}
.src p{margin:6px 0}.srct td{text-align:left;font-size:16px;vertical-align:top}.srct a{color:#7FDBFF;word-break:break-all}
</style></head><body>
<script src="../live/fb.js"></script><script src="../score/url.js"></script>
<script>@@LDB@@</script>
<div class="top"><a class="tb" href="qr.html">⬅ QR Code</a><b style="font-size:22px">📊 Review 2 前後測＋英文 心情 問卷</b><span></span></div>
<div class="wrap">
<div class="bx"><h2>① 選 班級（可以 選 很多 班）</h2><div class="cls" id="cls"></div><div class="note" id="st">📶 讀取 中…</div></div>
<div class="bx hl"><h2>② 🎯 學習 成效：有 沒有 進步？</h2><div id="re1"></div><div id="p2x"></div><div id="v1"></div><h3>每 一 部分</h3><div id="parts" class="ib"></div>
 <h3>每 一位（● 前測 ➜ ● 後測；綠 ＝ 進步、紅 ＝ 退步，進步 最多 的 在 上面）</h3><div id="dmb" style="overflow:auto"></div></div>
<div class="bx hl"><h2>③ 😊 英語 學習 動機 和 興趣：有 沒有 提升？</h2><div id="v2"></div><div id="sv" class="ib"></div>
 <h3>每 一位 的 動機（1～4）</h3><div id="dmb2" style="overflow:auto"></div><div class="note" id="alpha"></div></div>
<!-- 2026-12-10 第一百零三次 ③ 老師：練習量 丙 ＝ 次數、時間 兩個 都 畫（_prac103.js）-->
<div class="bx hl"><h2>④ 🏃 練習量 和 進步：練 得 多，進步 也 多 嗎？</h2><div id="pr"></div></div>
<div class="bx"><h2>⑤ 每 一位 的 數字（只有 班級＋號碼）</h2><button class="dl" onclick="csv()">⬇ 下載 Excel（CSV）</button><div class="tbw"><table id="tb"></table></div></div>
<div class="bx"><h2>⑥ 📋 題目 和 答案</h2><div id="qa"></div></div>
<div class="bx"><h2>⑦ ✏️ 學生 想 對 老師 說</h2><div id="op" class="op"></div></div>
<!-- 2026-12-13 第一百一十六次 老師 Q3 甲：410／409／402／400 ＝ 第一次 vs 最近 一次＋回顧 問卷；一鍵 Word 報告（_retro116.js）-->
<div class="bx hl"><h2>⑧ 🔁 回顧 問卷＋🆚 第一次 vs 最近 一次</h2><button class="dl" id="wordb" onclick="rtWord()">📄 一鍵 下載 Word 報告</button><div id="rt"></div><div id="fl"></div></div>
<div class="bx"><h2>⑨ 📚 怎麼 算、為什麼 可以 相信（秒懂 動畫）</h2>
<!-- 2026-12-10 第九十五次 老師：看不懂 ➜ 6 幕 秒懂 動畫（一幕 一件 事）；出處 表 收 進〔📚 出處＋網址〕-->
<div class="hw"><div class="hwst" id="hwst"></div><div class="hwbar"><button id="hwp">⬅</button><span id="hwn"></span><button id="hwpa">⏸ 暫停</button><button id="hwr">🔁 再 一次</button><button id="hwx">➡</button></div></div>
<details class="hwsrc"><summary>📚 出處＋網址（打開 原文 核對 的 結果）</summary><div class="note src"><table class="srct"><tr><th>用 在 哪裡</th><th>出處</th><th>核對</th></tr>
<tr><td>效果量 Cohen dz（成對）＝ 差 的 平均 ÷ 差 的 標準差；0.2／0.5／0.8 ＝ 小／中／大，而且「不要 死 板 解讀」</td><td>Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: a practical primer for t-tests and ANOVAs. <i>Frontiers in Psychology, 4</i>, 863. <a href="https://doi.org/10.3389/fpsyg.2013.00863" target="_blank">https://doi.org/10.3389/fpsyg.2013.00863</a></td><td>✅ 打開 原文：0.2／0.5／0.8（Cohen 1988）原句 核對；dz 公式 只 核對 到 摘要</td></tr>
<tr><td>問卷 信度 Cronbach α 建議 0.70～0.95；超過 0.90 可能 題目 重複、可以 縮短 題數；題數 太 少 α 會 偏 低</td><td>Tavakol, M., & Dennick, R. (2011). Making sense of Cronbach’s alpha. <i>International Journal of Medical Education, 2</i>, 53–55. <a href="https://doi.org/10.5116/ijme.4dfb.8dfd" target="_blank">https://doi.org/10.5116/ijme.4dfb.8dfd</a></td><td>✅ 打開 原文 PDF 核對</td></tr>
<tr><td>題數 改變 時 信度 會 怎麼 變（縮短 題數 的 依據）：ρ* ＝ nρ ÷ (1 + (n−1)ρ)</td><td>Spearman (1910) <i>British Journal of Psychology, 3</i>, 271–295；Brown (1910) 同 刊 296–322。整理：<a href="https://en.wikipedia.org/wiki/Spearman%E2%80%93Brown_prediction_formula" target="_blank">Spearman–Brown prediction formula</a></td><td>✅ 核對 公式（維基 整理 頁；1910 原文 沒有 打開）</td></tr>
<tr><td>成對 t 檢定、Wilcoxon 符號 等級 檢定（人數 少 的 保險）</td><td>統計 教科書 標準 方法（Wilcoxon, F. (1945). Individual comparisons by ranking methods. <i>Biometrics Bulletin, 1</i>(6), 80–83. <a href="https://doi.org/10.2307/3001968" target="_blank">https://doi.org/10.2307/3001968</a>）</td><td>⚠ 原文 沒有 打開 核對</td></tr>
</table>
<p>⚠ 誠實 說明：沒有 對照組，所以 只 能 說「學生 有 進步」，不能 說「進步 一定 是 因為 這 個 單元」（也 可能 是 練習 次數、題目 熟悉）。前後測 是 同構 平行 題（只 換 字），已經 盡量 減少「背 答案」。</p></div></details></div>
</div>
<script>var TD=${JSON.stringify(TD)},TSV=${JSON.stringify(TDm.SV)};</script>
<script>@@R85@@
</script></body></html>`;
W('result.html', res.replace('@@LDB@@', () => LDB).replace('@@R85@@', () => fs.readFileSync(path.join(__dirname, '_result85.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, '_post2.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, '_prac103.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, '_retro116.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, '_result123.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, '_stu127.js'), 'utf8')));   /* 第一百二十三次：秒懂化（分頁＋秒懂 卡）*/
console.log('test／qr／result ok：前測 ' + TD.pre.items.length + ' 題、後測 ' + TD.post.items.length + ' 題、問卷 ' + TDm.SV.length + ' 題');
if (MAIN) require('./_andika.js')();
module.exports = { CSS, test, SCORE, LDB, RU, REC, TJS };
