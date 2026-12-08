/* review2/_test_build.js — 第八十次：📝 前測／後測＋😊 問卷（test.html）、📱 一鍵 QR（qr.html）、📊 老師 看 結果（result.html）
 *   node review2/_test_build.js（語音 用 review2/st/ 已經 有 的；先 跑 _story_build.js）
 * 量測：node review2/_verify_80b.js */
const fs = require('fs'), path = require('path');
const TDm = require('./_test_data.js');
const TD = { pre: TDm.form('pre'), post: TDm.form('post') };
const LDB = fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8');
const RU = fs.readFileSync(path.join(__dirname, '_rules.js'), 'utf8'), REC = fs.readFileSync(path.join(__dirname, '_rec.js'), 'utf8'), TJS = fs.readFileSync(path.join(__dirname, '_test.js'), 'utf8');
const SCORE = require('../score/_client.js').home(4, '../', 'school');
const W = (f, s) => fs.writeFileSync(path.join(__dirname, f), s);
const BASE = `*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{background:#0B1026}
body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#24305E,#0B1026 70%);color:#fff;font-family:"Andika","Noto Sans TC","PingFang TC",sans-serif;overflow-x:hidden}
button{font-family:inherit;cursor:pointer}
h1{margin:0;font-size:clamp(28px,4.4vh,46px);color:#FFD54A;text-align:center}
h2{margin:0;font-size:clamp(24px,3.4vh,34px);text-align:center}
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
.ist .n{color:#FFD54A;font-size:1.2em;margin-right:6px}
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
 <div class="ist"><span class="n">🎧</span> A 聽 ➜ 選 圖（7 題）</div><div class="ist"><span class="n">📖</span> B 讀 短文 ➜ 回答（5 題）</div><div class="ist"><span class="n">⌨️</span> C 照 規則 打 句子（5 題）</div><div class="ist"><span class="n">🎤</span> D 大聲 唸 句子（2 題）</div>
 <div class="cmt">每 一題 選 了 就 下 一題，<b>不 會 告訴 你 對 錯</b>（做完 才 看 分數）。不會 的 猜 一個 就好 😊</div>
 <button class="big b3" onclick="itGo()">🚀 開始</button></section>
<section class="scr" id="tst"><div class="who" id="twho"></div><div class="tprog" id="tprog"></div><div class="thead" id="thead"></div><div class="tbody" id="tbody"></div></section>
<section class="scr" id="done"><h1>🎉 完成！</h1><div class="who" id="dwho"></div><div class="dsc" id="dsc">0</div><div class="bars" id="dbars"></div><div class="cmt" id="dmsg"></div>
 <button class="big b3" id="dnext" onclick="dNext()"></button></section>
<div class="ov" id="kov"><div class="who" id="kmsg"></div><div class="kd" id="kd"></div><div class="kp">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button onclick="kpKey('${n}')">${n}</button>`).join('')}<button onclick="kpKey('del')">⌫</button><button onclick="kpKey('0')">0</button><button onclick="kpKey('ok')" style="background:#2BCB6C">✔</button></div><button class="tool" onclick="$('#kov').classList.remove('on')">✖ 取消</button></div>
<script>var TD=${JSON.stringify(TD)},TSV=${JSON.stringify(TDm.SV)},TPIC=${JSON.stringify(TDm.PIC)},TCOL=${JSON.stringify(TDm.COL)};</script>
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
.c.k1{border-color:#FFD54A}.c.k2{border-color:#2BCB6C}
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
😊 問卷、🎯 前測：<b>放在 開始 寫 以前</b>（先 問卷 ➜ 再 前測，約 10 分鐘；兩人 一組 輪流 約 20 分鐘）；做過 的 人 不會 再 做（同 一台 平板 或 雲端 有 紀錄）。</div></div>
<div class="full" id="full" onclick="this.classList.remove('on')"><h2 id="ft"></h2><div class="qr" id="fq"></div><div class="u" id="fu"></div></div>
<script>
var PRE=localStorage.getItem('r2qrpre')!=='0';
function abs(p){return location.href.replace(/[^/]*([?#].*)?$/,'')+p}
function svg(u){try{var c=qrcode(0,'M');c.addData(u);c.make();return c.createSvgTag({cellSize:8,margin:2,scalable:true})}catch(e){return 'QR Code 做不出來'}}
var G=[['k1','✍️ 寫 寵物 短文','story.html','掃 ➜ 打 5 碼 ➜ 一個人／兩人 一組 寫 短文、打字、錄音、作品牆'],['k2','📝 後測＋英文 心情 問卷','test.html?f=post','寫完 短文 會 自動 帶 去；這 個 QR ＝ 沒有 寫 短文 的 人 補 做 用（約 12 分鐘）']];
function draw(){document.getElementById('cards').innerHTML=G.map(function(g,i){var u=abs(g[2]+(i===0&&PRE?'?pre=1':''));
 return '<div class="c '+g[0]+'"><h2>'+g[1]+'</h2><div class="how">'+g[3]+'</div>'+(i===0?'<label class="sw"><input type="checkbox" id="pre" '+(PRE?'checked':'')+' onchange="PRE=this.checked;localStorage.setItem(\\'r2qrpre\\',PRE?\\'1\\':\\'0\\');draw()"> 🌟 第一次 進來 先 做 😊 問卷＋🎯 前測<br><small style="color:#BFD3FF">（打勾 ＝ 自動；不 打勾 ＝ 直接 寫 短文）</small></label>':'')+
 '<div class="qr" data-i="'+i+'">'+svg(u)+'</div><div class="u">'+u+'</div><div class="b"><button data-u="'+u+'">📋 複製 網址</button><button data-i="'+i+'">🔍 放大</button><a class="go" href="'+u+'">▶ 打開</a></div></div>'}).join('')}
draw();
document.addEventListener('click',function(e){var b=e.target.closest('[data-u]');if(b&&b.tagName==='BUTTON'){var u=b.getAttribute('data-u'),t=b.textContent,d=function(){b.textContent='✅ 複製 好 了';setTimeout(function(){b.textContent=t},1500)};
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(d,function(){prompt('複製 這 個 網址',u)});else prompt('複製 這 個 網址',u);return}
 var q=e.target.closest('[data-i]');if(q&&!q.closest('.full')){var i=+q.getAttribute('data-i'),g=G[i],u=abs(g[2]+(i===0&&PRE?'?pre=1':''));document.getElementById('ft').textContent=g[1];document.getElementById('fq').innerHTML=svg(u);document.getElementById('fu').textContent=u;document.getElementById('full').classList.add('on')}});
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
.cls{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.cls button{min-height:56px;min-width:84px;border:2px solid #8FA4D8;border-radius:16px;background:#1C2650;color:#fff;font-size:22px;font-weight:900}
.cls button.on{background:#FFD54A;color:#2A1A00}
.cls input{min-height:56px;width:9em;font-size:22px;border-radius:16px;border:2px solid #8FA4D8;background:#0E1533;color:#fff;padding:0 10px}
.kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.kpi div{background:#1C2650;border-radius:18px;padding:10px;text-align:center;font-size:19px;font-weight:800;color:#BFD3FF}
.kpi b{display:block;font-size:40px;color:#FFD54A}
table{border-collapse:collapse;width:100%;font-size:clamp(17px,2.2vh,21px)}
th,td{border-bottom:1px solid #2A3466;padding:6px 8px;text-align:center}
th{color:#FFD54A;position:sticky;top:64px;background:#141C3F}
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
</style></head><body>
<script src="../live/fb.js"></script>
<script>@@LDB@@</script>
<div class="top"><a class="tb" href="qr.html">⬅ QR Code</a><b style="font-size:22px">📊 Review 2 前後測＋英文 心情 問卷</b><span></span></div>
<div class="wrap">
<div class="bx"><h2>① 選 班級（可以 選 很多 班）</h2><div class="cls" id="cls"></div><div class="note" id="st">📶 讀取 中…</div></div>
<div class="bx"><h2>② 🎯 前測 ➜ 後測</h2><div class="kpi" id="kpi"></div><div id="parts" class="ib" style="margin-top:12px"></div></div>
<div class="bx"><h2>③ 每 一位（只有 號碼）</h2><button class="dl" onclick="csv()">⬇ 下載 Excel（CSV）</button><div style="overflow:auto;margin-top:8px"><table id="tb"></table></div></div>
<div class="bx"><h2>④ 每 一題 答對率（找 全班 要 再 教 的 地方）</h2><div id="items" class="ib"></div></div>
<div class="bx"><h2>⑤ 😊 英文 心情 問卷（1～4 分，愈 高 愈 正向；反向 題 已經 轉 過）</h2><div id="sv" class="ib"></div><div class="note" id="alpha"></div></div>
<div class="bx"><h2>⑥ ✏️ 學生 想 對 老師 說</h2><div id="op" class="op"></div></div>
</div>
<script>var TD=${JSON.stringify(TD)},TSV=${JSON.stringify(TDm.SV)};</script>
<script>
var CL=['400','402','406','409','410'],SEL=JSON.parse(localStorage.getItem('r2rcls')||'["402"]'),DT={},DQ={};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function clsUI(){document.getElementById('cls').innerHTML=CL.map(function(c){return '<button class="'+(SEL.indexOf(c)>=0?'on':'')+'" onclick="tog(\\''+c+'\\')">'+c+'</button>'}).join('')+'<input id="cx" placeholder="別 班（例 403）" onchange="if(/^4\\\\d\\\\d$/.test(this.value)){CL.push(this.value);tog(this.value)}">'}
function tog(c){var i=SEL.indexOf(c);if(i>=0)SEL.splice(i,1);else SEL.push(c);localStorage.setItem('r2rcls',JSON.stringify(SEL));clsUI();load()}
function load(){var st=document.getElementById('st');if(!LDB.on()){st.textContent='📶 雲端 資料庫 沒有 設定（現場任務 的 Firebase），讀不到';return}st.textContent='📶 讀取 中…';
 var k=0;DT={};DQ={};if(!SEL.length){paint();st.textContent='👆 選 一個 班';return}
 SEL.forEach(function(c){Promise.all([LDB.get('rooms/9'+c+'/r2t'),LDB.get('rooms/9'+c+'/r2q')]).then(function(v){Object.assign(DT,v[0]||{});Object.assign(DQ,v[1]||{});if(++k===SEL.length){paint();st.textContent='✅ 讀到 '+Object.keys(DT).length+' 人 的 前後測、'+Object.keys(DQ).length+' 人 的 問卷（'+new Date().toLocaleTimeString()+'）'}},function(){if(++k===SEL.length){paint();st.textContent='⚠ 有 一班 讀不到'}})})}
function avg(a){a=a.filter(function(x){return x!=null&&!isNaN(x)});return a.length?a.reduce(function(s,x){return s+x},0)/a.length:null}
function f1(x){return x==null?'—':(Math.round(x*10)/10)}
function vr(a){var m=avg(a);return a.reduce(function(s,x){return s+(x-m)*(x-m)},0)/(a.length-1)}
/* Cronbach α（核心 8 題，前測、後測 各 算；只 用 8 題 都 有 答 的 人）*/
function alpha(rows){var k=rows.length?rows[0].length:0;if(rows.length<3||k<2)return null;var it=[];for(var j=0;j<k;j++)it.push(rows.map(function(r){return r[j]}));var sv=it.reduce(function(s,c){return s+vr(c)},0),tv=vr(rows.map(function(r){return r.reduce(function(s,x){return s+x},0)}));return tv>0?k/(k-1)*(1-sv/tv):null}
function svv(x,a){var v=a[x.k];return v==null?null:(x.rev?5-v:v)}
function paint(){var ids=Object.keys(DT).sort(),pre=ids.filter(function(i){return DT[i].pre}),post=ids.filter(function(i){return DT[i].post}),both=ids.filter(function(i){return DT[i].pre&&DT[i].post});
 var g=both.map(function(i){return DT[i].post.tot-DT[i].pre.tot});
 document.getElementById('kpi').innerHTML='<div>前測 人數<b>'+pre.length+'</b></div><div>後測 人數<b>'+post.length+'</b></div><div>前測 平均<b>'+f1(avg(pre.map(function(i){return DT[i].pre.tot})))+'</b></div><div>後測 平均<b>'+f1(avg(post.map(function(i){return DT[i].post.tot})))+'</b></div><div>兩次 都 做（'+both.length+' 人）平均 進步<b>'+(g.length?(avg(g)>=0?'+':'')+f1(avg(g)):'—')+'</b></div><div>進步 的 人<b>'+g.filter(function(x){return x>0}).length+'</b></div>';
 document.getElementById('parts').innerHTML='<div></div><div class="leg"><i style="background:#8FA4D8"></i>前測 <i style="background:#FFD54A"></i>後測（每 部分 25 分）</div>'+[['A','🎧 A 聽'],['B','📖 B 讀'],['C','⌨️ C 打（大寫、空格、句點）'],['D','🎤 D 說（發音 70％＋語調 30％）']].map(function(p){var a=avg(pre.map(function(i){return DT[i].pre[p[0]]})),b=avg(post.map(function(i){return DT[i].post[p[0]]}));
  return '<div>'+p[1]+'</div><div class="t"><i class="a" style="width:'+(a||0)*4+'%"></i><i class="b" style="width:'+(b||0)*4+'%"></i><span>'+f1(a)+' ➜ '+f1(b)+'</span></div>'}).join('');
 var h='<tr><th>號碼</th><th>前 A</th><th>前 B</th><th>前 C</th><th>前 D</th><th>前測</th><th>後 A</th><th>後 B</th><th>後 C</th><th>後 D</th><th>後測</th><th>進步</th></tr>';
 ids.forEach(function(i){var a=DT[i].pre||{},b=DT[i].post||{},d=(a.tot!=null&&b.tot!=null)?b.tot-a.tot:null;h+='<tr><td>'+esc(i)+'</td>'+['A','B','C','D'].map(function(k){return '<td>'+f1(a[k])+'</td>'}).join('')+'<td><b>'+f1(a.tot)+'</b></td>'+['A','B','C','D'].map(function(k){return '<td>'+f1(b[k])+'</td>'}).join('')+'<td><b>'+f1(b.tot)+'</b></td><td class="'+(d>0?'up':d<0?'dn':'')+'">'+(d==null?'—':(d>0?'+':'')+d)+'</td></tr>'});
 document.getElementById('tb').innerHTML=h;
 /* 每 一題 答對率 */
 var ih='<div></div><div class="leg"><i style="background:#8FA4D8"></i>前測 <i style="background:#FFD54A"></i>後測（同 一個 位置 的 平行 題）</div>';
 TD.pre.items.forEach(function(x,j){var y=TD.post.items[j],pa=avg(pre.map(function(i){var v=(DT[i].pre.ans||[])[j];return v<0?null:v})),pb=avg(post.map(function(i){var v=(DT[i].post.ans||[])[j];return v<0?null:v}));
  var lab=function(x){return x.type==='lw'||x.type==='ls'?'聽「'+x.au+'」':x.type==='rd'?x.q:x.type==='wr'?x.ans:'唸「'+x.s+'」'};
  ih+='<div>'+x.p+(j+1)+' '+esc(lab(x))+'<br><small style="color:#BFD3FF">後測：'+esc(lab(y))+'</small></div><div class="t"><i class="a" style="width:'+Math.round((pa||0)*100)+'%"></i><i class="b" style="width:'+Math.round((pb||0)*100)+'%"></i><span>'+(pa==null?'—':Math.round(pa*100)+'%')+' ➜ '+(pb==null?'—':Math.round(pb*100)+'%')+'</span></div>'});
 document.getElementById('items').innerHTML=ih;
 /* 問卷 */
 var qi=Object.keys(DQ),qp=qi.filter(function(i){return DQ[i].pre}),qq=qi.filter(function(i){return DQ[i].post});
 var sh='<div></div><div class="leg"><i style="background:#8FA4D8"></i>前（'+qp.length+' 人） <i style="background:#FFD54A"></i>後（'+qq.length+' 人）</div>';
 TSV.forEach(function(x){var a=x.po?null:avg(qp.map(function(i){return svv(x,DQ[i].pre.a||{})})),b=avg(qq.map(function(i){return svv(x,DQ[i].post.a||{})}));
  sh+='<div>'+esc(x.d)+(x.rev?'（反向）':'')+(x.po?'（後測 才 問）':'')+'<br><small style="color:#BFD3FF">'+esc(x.t)+'</small></div><div class="t"><i class="a" style="width:'+((a||0)/4*100)+'%"></i><i class="b" style="width:'+((b||0)/4*100)+'%"></i><span>'+f1(a)+' ➜ '+f1(b)+'</span></div>'});
 document.getElementById('sv').innerHTML=sh;
 var core=TSV.filter(function(x){return !x.po}),rw=function(L,f){return L.map(function(i){var a=DQ[i][f].a||{};return core.map(function(x){return svv(x,a)})}).filter(function(r){return r.every(function(v){return v!=null})})};
 var ap=alpha(rw(qp,'pre')),aq=alpha(rw(qq,'post'));
 document.getElementById('alpha').innerHTML='📐 核心 8 題 內部 一致性 Cronbach α：前測 <b>'+(ap==null?'—（要 3 人 以上）':ap.toFixed(2))+'</b>、後測 <b>'+(aq==null?'—':aq.toFixed(2))+'</b>（≧ 0.70 ＝ 可以 接受；人數 少 的 時候 只 供 參考）';
 var op=[];qi.forEach(function(i){['pre','post'].forEach(function(f){if(DQ[i][f]&&DQ[i][f].o)op.push((f==='pre'?'前':'後')+'・'+esc(i)+'：'+esc(DQ[i][f].o))})});
 document.getElementById('op').innerHTML=op.length?op.join('<br>'):'（還 沒有）';window.__R={ap:ap,aq:aq,n:ids.length}}
function csv(){var L=[['號碼','前A','前B','前C','前D','前測','後A','後B','後C','後D','後測','進步'].concat(TSV.map(function(x){return '前問卷_'+x.d}),TSV.map(function(x){return '後問卷_'+x.d}),['前_想說','後_想說'])];
 var ids=Object.keys(DT).concat(Object.keys(DQ)).filter(function(v,i,a){return a.indexOf(v)===i}).sort();
 ids.forEach(function(i){var a=(DT[i]||{}).pre||{},b=(DT[i]||{}).post||{},qa=(DQ[i]||{}).pre||{},qb=(DQ[i]||{}).post||{};
  L.push([i,a.A,a.B,a.C,a.D,a.tot,b.A,b.B,b.C,b.D,b.tot,(a.tot!=null&&b.tot!=null)?b.tot-a.tot:''].concat(TSV.map(function(x){return svv(x,qa.a||{})}),TSV.map(function(x){return svv(x,qb.a||{})}),[qa.o||'',qb.o||'']))});
 var s='\\ufeff'+L.map(function(r){return r.map(function(v){v=v==null?'':String(v);return /[",\\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(',')}).join('\\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv'}));a.download='Review2_前後測_問卷.csv';document.body.appendChild(a);a.click();a.remove();return s}
clsUI();load();
</script></body></html>`;
W('result.html', res.replace('@@LDB@@', () => LDB));
console.log('test／qr／result ok：前測 ' + TD.pre.items.length + ' 題、後測 ' + TD.post.items.length + ' 題、問卷 ' + TDm.SV.length + ' 題');
