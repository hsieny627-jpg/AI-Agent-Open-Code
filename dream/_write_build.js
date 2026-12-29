/* dream/_write_build.js — ✍️ 寫 我 的 夢想 短文（write.html）＋🎰 夢想 拉霸機（slot.html）。由 dream/_build.js 最後 呼叫。
 * 2026-12-11 第一百零五次 B（老師：寫 短文 100% 照 Review 2 秒懂 單字 選項 方式；拉霸機 只 當 上課 引起 動機；照片 甲 ＝ Pexels 真實 照片＋網站 自己 做 動畫＋3D 特效）
 * write.html?g=4：① 名字 ② 職業（20 張 照片 卡）③ 地點（只 給 跟 職業 合 的）④ 國家 ➜「📝 我 的 短文」表格 ➜ ⌨️ 一句 一句 打（100% 一樣 才 過）➜ 🎬 照片 動畫 ➜ 🪄 3D 特效（打字 分數 愈 高 解鎖 愈 多）
 * write.html?g=3：① 名字 ② 職業（兩句）。成績 g?gm_dr-st（m:'g'，不用 重新 部署）。語音 ＝ dream/audio/aud.js（四年級 build 做 全部 組合）*/
const fs = require('fs'), path = require('path');
const D = require('./_dream.js'), FL = require('../lesson/_flags.js');
const J = x => JSON.stringify(x);
const FX3 = fs.readFileSync(path.join(__dirname, '..', 'review2', '_fx3d.js'), 'utf8');
const REC = require('../score/_quiet.js').js + '\n' + fs.readFileSync(path.join(__dirname, '..', 'review2', '_rec.js'), 'utf8'), LDBJS = fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8'), GATE = require('./_gate.js');
/* 第一百二十三次「💭 想 一想」（老師 同意 的 設計稿）：選 職業 以前 先 想「我 最 喜歡 做 什麼」➜ 把 像 的 職業 排 在 最 前面（全部 職業 都 還 在，不 替 學生 選）。每 個 職業 至少 一類（少 ＝ build 失敗）*/
const LIKE = [['help', '🤝', '幫助 別人', 'doctor,nurse,vet,police officer,firefighter,pharmacist,lawyer,teacher,kindergarten teacher,flight attendant,coach'],
  ['make', '🛠', '動手 做 東西', 'baker,cook,engineer,programmer,game designer,architect,scientist,florist,hairdresser,farmer'],
  ['show', '🎨', '畫畫 和 表演', 'singer,dancer,YouTuber,artist,cartoonist,writer,photographer,esports player'],
  ['pet', '🐾', '跟 動物 在一起', 'vet,zookeeper,farmer'],
  ['sport', '⚽', '運動', 'baseball player,soccer player,basketball player,coach,dancer'],
  ['sky', '🚀', '探險 和 飛行', 'astronaut,pilot,flight attendant,scientist']];
const LKOF = en => { const a = LIKE.filter(l => l[3].split(',').indexOf(en) >= 0).map(l => l[0]); if (!a.length) throw new Error('想 一想：' + en + ' 沒有 分類'); return a; };
LIKE.forEach(l => l[3].split(',').forEach(en => { if (!D.JOBS.some(j => j.en === en)) throw new Error('想 一想：沒有 這 個 職業 ' + en); }));
const DATA = 'var DRLIKE=' + JSON.stringify(LIKE.map(l => l.slice(0, 3))) + ';var DR=' + J({ jobs: D.JOBS.map(j => ({ lk: LKOF(j.en), en: j.en, zh: j.zh.replace(/（.*）/, ''), zf: j.zh, ic: j.ic, act: j.act, do: j.do, actz: j.actz, aw: j.aw, pl: j.pl, nc: j.nc ? 1 : 0, a: j.a, ph: j.ph, cr: j.cr.map(c => c.url) })),
  C: D.C.map(c => [c[0], c[1], FL.flag(c[0])]), NB: D.NB, NG: D.NG }) + ';\nvar s1=' + D.s1 + ',s2=' + D.s2 + ',s3=' + D.s3 + ',z2=' + D.z2 + ',z3=' + D.z3 + ';';
const CSS = `
*{box-sizing:border-box}html,body{margin:0;height:100%}body{background:radial-gradient(circle at 50% 0,#24305E,#0B1026 70%);color:#fff;font:24px/1.5 "Noto Sans TC","Microsoft JhengHei",sans-serif;-webkit-user-select:none;user-select:none}
.en{font-family:Andika,"Andika New Basic","Comic Sans MS",sans-serif}
button{font:inherit;cursor:pointer;border:0;border-radius:18px;touch-action:manipulation}
.top{display:flex;align-items:center;gap:12px;padding:10px 16px;background:#0B1024;position:sticky;top:0;z-index:5}
.top a,.top button{background:#FFD24A;color:#3A2600;font-weight:900;padding:8px 18px;border-radius:16px;text-decoration:none;font-size:22px;min-height:64px;display:inline-flex;align-items:center}
.top h1{flex:1;margin:0;font-size:30px;color:#FFE27A;text-align:center}
.scr{display:none;padding:14px 18px 40px;max-width:1280px;margin:0 auto}.scr.on{display:block}
.steps{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0 12px}.steps b{background:#2A3A6E;color:#B8C6F0;border-radius:30px;padding:6px 16px;font-size:20px}.steps b.on{background:#FFD24A;color:#3A2600}.steps b.ok{background:#39D98A;color:#08301A}
.lay{display:grid;grid-template-columns:1fr;gap:16px}@media(min-width:1000px){.lay{grid-template-columns:430px 1fr}}
.my{background:#16224A;border:3px solid #FFD24A;border-radius:22px;padding:12px 14px}.my h2{margin:0 0 8px;font-size:26px;color:#FFE27A}
.my .ln{display:flex;gap:10px;align-items:flex-start;padding:10px 8px;border-radius:14px;margin:4px 0;background:#0F1838;cursor:pointer}.my .ln.cur{outline:4px solid #FFD24A}
.my .ln .no{flex:none;width:44px;height:44px;border-radius:50%;background:#2A3A6E;display:flex;align-items:center;justify-content:center;font-weight:900}
.my .ln .s{font-size:26px;font-weight:700}.my .ln .z{font-size:20px;color:#C9D6F0}.blank{display:inline-block;min-width:3.2em;border-bottom:4px solid #FFD24A;color:#FFD24A}
.ask{font-size:30px;font-weight:900;color:#FFE27A;margin:4px 0 10px}.ask small{display:block;font-size:20px;color:#C9D6F0;font-weight:400}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}
.lkg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.lk{min-height:150px;border:5px solid transparent;border-radius:24px;background:#fff;color:#16224A;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px}
.lk span{font-size:64px;line-height:1}.lk b{font-size:24px;font-weight:900;line-height:1.25;word-break:keep-all}.lk:active{border-color:#FFD54A;transform:scale(.97)}
.lkall{display:block;margin:16px auto 0;min-height:64px;padding:8px 26px;border-radius:20px;border:3px solid #8FA4D8;background:#1C2650;color:#fff;font-size:22px;font-weight:900}
.lkh{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:24px;font-weight:900;color:#16224A;background:#FFE27A;border-radius:16px;padding:8px 16px;margin:6px 0 10px}
.lkh.lk2{background:rgba(255,255,255,.14);color:#fff;margin-top:18px}.lkh button{min-height:64px;padding:4px 16px;border-radius:14px;border:0;background:#16224A;color:#fff;font-size:20px;font-weight:900}
@media (max-width:700px){.lkg{grid-template-columns:repeat(2,1fr)}}
.card{background:#fff;color:#16224A;border-radius:20px;padding:0 0 10px;text-align:center;border:5px solid transparent;overflow:hidden;min-height:64px;position:relative}
.card img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}.card b{display:block;font-size:24px;margin-top:6px}.card i{display:block;font-style:normal;font-size:20px;color:#555}.gzr{display:flex;justify-content:center;align-items:flex-start;flex-wrap:wrap;gap:2px .5em;margin-top:6px;padding:0 6px}.gzc{display:flex;flex-direction:column;align-items:center}.card .gzc b{margin-top:0}.gzr.gzl{justify-content:flex-start;margin-top:0;padding:0;gap:4px .42em}.my .gzc{align-items:center}.gzdot{position:absolute;left:100%;top:0}.gzc>span{position:relative}.my .gzc i{font-style:normal;font-weight:400;font-size:20px;color:#9FE8C0;min-height:1.25em;line-height:1.25;white-space:nowrap}
.card.on{border-color:#FFD24A;box-shadow:0 0 0 4px #FF9800,0 0 24px #FFD24A}.card .flg{width:120px;height:80px;margin:14px auto 0;display:block;border:1px solid #999}
.card .ic{font-size:54px;line-height:1;margin-top:12px;display:block}
div.nm{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px}.nm input{font:700 34px Andika,sans-serif;padding:8px 14px;border-radius:16px;border:5px solid #FFD24A;width:300px;max-width:100%}
.nmg{display:flex;flex-wrap:wrap;gap:10px}.nmg button{background:#fff;color:#16224A;font:700 26px Andika,sans-serif;padding:8px 18px;min-height:64px}.nmg button.on{background:#FFD24A}
.nmh{font-size:21px;color:#9FB4C8;margin:12px 0 6px}
.nav{display:flex;gap:12px;justify-content:space-between;margin-top:16px}.nav button{background:#2E7DFF;color:#fff;font-weight:900;padding:12px 26px;min-height:64px}.nav button:disabled{opacity:.35}
button.go{display:block;margin:18px auto 0;background:linear-gradient(#FFE27A,#FFB300);color:#3A2600;font-size:32px;font-weight:900;padding:16px 40px;min-height:76px;animation:pul 1.4s ease-in-out infinite}@keyframes pul{50%{transform:scale(1.05)}}
.tgt{background:#fff;color:#16224A;border-radius:22px;padding:14px 18px;margin:10px 0;display:flex;flex-wrap:wrap;gap:6px 4px;align-items:flex-end;justify-content:center}
.ch{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border-radius:12px}.ch .e{font:700 40px/1.2 Andika,sans-serif}.ch .zz{font-size:20px;color:#555}
.ch.k0{background:#FFF3C4}.ch.k1{background:#DDEBFF}.ch.k2{background:#E3F8E9}.ch.k3{background:#FBE4F4}.ch.k4{background:#EDE4FF}.ch.sp{animation:spk .8s ease}@keyframes spk{40%{transform:scale(1.12)}}
.typ{width:100%;font:700 40px Andika,sans-serif;padding:12px 16px;border-radius:18px;border:6px solid #2E7DFF;outline:none}.typ.bad{border-color:#FF5252;animation:sh .3s}.typ.ok{border-color:#39D98A}@keyframes sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.hint{min-height:44px;font-size:24px;color:#FFE27A;margin-top:8px}.tbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.tbar button{background:#2A3A6E;color:#fff;padding:8px 16px;min-height:64px}
.prog{display:flex;gap:6px;margin:8px 0}.prog i{flex:1;height:12px;border-radius:6px;background:#2A3A6E}.prog i.ok{background:#39D98A}.prog i.on{background:#FFD24A}
#show{position:fixed;inset:0;z-index:20;background:#000;display:none;overflow:hidden}#show.on{display:block}
.kb{position:absolute;inset:-6%;background-size:cover;background-position:center;animation:kb 14s ease-in-out forwards;filter:saturate(1.15) contrast(1.05)}@keyframes kb{from{transform:scale(1.0) translate(0,0)}to{transform:scale(1.18) translate(-3%,-2%)}}
.vg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 35%,rgba(0,0,0,0) 30%,rgba(0,0,10,.75) 80%),linear-gradient(transparent 45%,rgba(0,0,20,.9))}
.beam{position:absolute;top:-30%;width:22%;height:160%;background:linear-gradient(90deg,transparent,rgba(255,230,140,.28),transparent);transform:rotate(18deg);animation:bm 3.2s ease-in-out infinite}@keyframes bm{0%{left:-30%}100%{left:120%}}
.tt{position:absolute;top:4%;left:0;right:0;text-align:center;font:900 64px/1 Andika,sans-serif;color:#FFE27A;text-shadow:0 0 18px #FF9800,0 4px 0 #7A4A00;animation:drop .9s cubic-bezier(.2,1.4,.4,1) both}@keyframes drop{from{transform:translateY(-120px) scale(.5);opacity:0}}
.who{position:absolute;top:16%;left:0;right:0;text-align:center;font:900 92px/1 Andika,sans-serif;color:#fff;text-shadow:0 0 24px #FFD24A,0 0 60px #FF6D00;animation:zm 1s .5s cubic-bezier(.2,1.5,.4,1) both}@keyframes zm{from{transform:scale(3);opacity:0;filter:blur(8px)}}
.bdg{position:absolute;top:3%;right:3%;display:flex;gap:10px;align-items:center;background:rgba(0,0,0,.55);border-radius:18px;padding:8px 14px;font-size:22px}.bdg .flg{width:72px;height:48px}
.lines{position:absolute;left:3%;right:3%;bottom:16%;display:flex;flex-direction:column;gap:10px;align-items:center}
.lines .tgt{background:rgba(255,255,255,.93);opacity:0;transform:translateY(40px);transition:all .7s cubic-bezier(.2,1.3,.4,1);margin:0}.lines .tgt.in{opacity:1;transform:none;box-shadow:0 0 30px rgba(255,210,74,.8)}
.lines .ch .e{font-size:38px}
.sbar{position:absolute;left:0;right:0;bottom:2%;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;z-index:3}.sbar button{background:#2A3A6E;color:#fff;font-weight:900;padding:10px 22px;min-height:64px}.sbar button.pri{background:linear-gradient(#FFE27A,#FFB300);color:#3A2600;font-size:28px;min-height:76px;padding:10px 30px;box-shadow:0 6px 0 #9A6B00;animation:pul 1.4s ease-in-out infinite}
.spark{position:absolute;width:8px;height:8px;border-radius:50%;background:#FFE27A;box-shadow:0 0 12px #FFD24A;animation:sp 2.4s linear infinite}@keyframes sp{from{transform:translateY(0);opacity:1}to{transform:translateY(-60vh);opacity:0}}
#fxw{position:absolute;inset:0;display:none}#fxw.on{display:block}#fxh{position:absolute;inset:0 0 250px 0}.r2f3c{display:block}
.fxl{position:absolute;left:0;right:0;bottom:170px;display:flex;gap:8px;flex-wrap:nowrap;overflow-x:auto;padding:0 10px 6px;-webkit-overflow-scrolling:touch}.fxl button{flex:none;background:#2A3A6E;color:#fff;padding:6px 14px;font-size:20px;min-height:64px;white-space:nowrap}.fxl button.on{background:#FFD24A;color:#3A2600}.fxl button:disabled{opacity:.35}
.cr{position:absolute;left:8px;top:6px;font-size:13px;color:#ccc;z-index:4}.cr a{color:#ccc}
.res{font-size:22px;text-align:center;color:#FFE27A;margin:0;flex:1 1 100%}
/* 2026-12-17 第一百二十四次：🎯 重點／➡ 下一步、今天 怎麼 用 平板、🎤 錄音、🏅 背、👥 換 人 */
.why{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;padding:8px 14px 0;max-width:1280px;margin:0 auto}.why>div{background:#14204A;border:2px solid #4C5FA8;border-radius:16px;padding:6px 14px;font-size:21px;font-weight:800;line-height:1.4}.why b{color:#FFD24A;margin-right:8px}
#scbar .scH{display:none!important}.mdc{font-size:20px;font-weight:900;color:#FFE38A;border:3px solid #FFD54A;background:#3A2E0A;border-radius:999px;padding:6px 14px;white-space:nowrap}
.cen{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;padding-top:10px}.cen .q1{font-size:clamp(30px,4.6vh,46px);font-weight:900;color:#FFE38A;line-height:1.3}.cen .q2{font-size:clamp(21px,3vh,28px);color:#CFE0FF;font-weight:800;line-height:1.5}
.bigb{position:relative;min-height:100px;width:min(100%,680px);border-radius:28px;font-weight:900;font-size:clamp(28px,4.4vh,44px);color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 9px 0 #9A6B00;padding:10px 24px;animation:pul 1.4s ease-in-out infinite}.bigb:disabled{animation:none;opacity:.6;box-shadow:none}
.bigb .hf{position:absolute;left:-62px;top:50%;margin-top:-30px;font-size:50px;animation:hfin .7s ease-in-out infinite alternate}@keyframes hfin{to{transform:translateX(14px)}}@media(max-width:860px){.bigb .hf{left:6px;top:-44px;margin:0}}
.secb{min-height:64px;border-radius:999px;border:2px solid #8FA4D8;background:transparent;color:#CFE0FF;font-size:21px;font-weight:800;padding:6px 24px}
.rsteps{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.rsteps span{background:#2A3A6E;color:#B8C6F0;border-radius:30px;padding:6px 16px;font-size:21px;font-weight:800}.rsteps span.on{background:#FFD24A;color:#3A2600}.rsteps span.ok{background:#39D98A;color:#08301A}
.ch.hi{outline:5px solid #FF9800;transform:scale(1.08);transition:transform .15s}.lvl{width:min(100%,520px);height:22px;border-radius:11px;background:#2A3A6E;overflow:hidden}.lvl i{display:block;height:100%;width:0;background:#39D98A;transition:width .08s}
.rsc{display:flex;gap:14px;justify-content:center;align-items:center;flex-wrap:wrap}.rsc .tot{font-size:clamp(54px,9vh,88px);font-weight:900;color:#9BF5B8;line-height:1}.rsc .pt{background:#14204A;border:2px solid #4C5FA8;border-radius:16px;padding:6px 16px;font-size:22px;font-weight:800}
.rhc{display:flex;gap:14px;justify-content:center}.rhc i{font-style:normal;width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;background:#2A3A6E;border:3px solid #4C5FA5}.rhc i.ok{background:#39D98A;border-color:#39D98A;color:#08301A;font-weight:900}.bigb.rlock,.bigb.rlock:disabled{min-height:72px;font-size:clamp(22px,3vh,28px);background:#2A3A6E;color:#B8C6F0;opacity:1}
.rp{display:flex;gap:8px;justify-content:center}.rp i{font-style:normal;min-width:64px;text-align:center;border-radius:14px;background:#2A3A6E;padding:6px 10px;font-size:22px;font-weight:900}.rp i.ok{background:#39D98A;color:#08301A}.rp i.on{background:#FFD24A;color:#3A2600}
.rrow{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.cen.rcc{gap:10px;padding-top:2px}.rcrow{display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap;max-width:100%}.rccol{display:flex;flex-direction:column;gap:10px;align-items:center;min-width:0}.rcph.sm{width:min(36vw,170px)}@media(max-height:900px) and (orientation:landscape){.cen.rcc .rp{display:none}.cen.rcc .bigb{min-height:84px}}
.rcph{width:min(40vw,260px);aspect-ratio:4/3;object-fit:cover;border-radius:22px;border:5px solid #FFD54A}.rcz{font-size:clamp(26px,4vh,38px);font-weight:900;background:#FFF8E1;color:#2A1A00;border-radius:20px;padding:8px 20px}.rce{font:700 clamp(28px,4.4vh,42px) Andika,sans-serif;color:#fff;min-height:1.4em}
.advb{background:#3A2E0A;border:3px solid #FFD54A;color:#FFE38A;border-radius:18px;padding:8px 18px;font-size:22px;font-weight:900;text-align:center;margin:0 auto 10px;max-width:900px}.card.used{opacity:.45}.card.used:after{content:"✔ 寫過 了";position:absolute;left:0;right:0;top:36%;background:rgba(0,0,0,.7);color:#fff;font-size:22px;font-weight:900;padding:6px}
`;
function page(title, body, js, extra) {
  return '<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><title>' + title + '</title>' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap"><style>' + CSS + (extra || '') + '</style></head><body>' + body +
    '<script src="audio/aud.js"></script><script>' + DATA + '\n' + js + '</script></body></html>';
}
/* 共用：語音、片語 塊 */
const COMMON = String.raw`
var $=window.$||function(s){return document.querySelector(s)};function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var G=+((/[?&]g=(\d)/.exec(location.search)||[])[1]||4);if(G!==3)G=4;
var AU=new Audio(),SID=0;function akey(s){return String(s).replace(/[’]/g,"'").replace(/[{}=＝≠➜→⇒…＿_　]+/g,' ').replace(/\s+/g,' ').trim().toLowerCase()}
function say(t,done){var my=++SID,m=(window.L3AUD||{})[akey(t)],fin=false,end=function(){if(fin||my!==SID)return;fin=true;clearTimeout(g);done&&done()};
  if(!m){var sp=/^(.*) (in [A-Z][A-Za-z ]+\.)$/.exec(String(t));   /* 第一百零八次 語音 乙：地點 句（預錄）＋「in 國家.」接 著 唸 */
    if(sp&&(window.L3AUD||{})[akey(sp[1])]&&(window.L3AUD||{})[akey(sp[2])]){fin=true;say(sp[1],function(){if(my+1!==SID)return;say(sp[2],done)});return}
    var g=setTimeout(end,600);return}try{AU.pause()}catch(e){}AU=new Audio('audio/'+m[0]);AU.onended=end;AU.onerror=end;var g=setTimeout(end,(m[1]||2)*1000+2500);var p=AU.play();if(p&&p.catch)p.catch(end)}
function hush(){SID++;try{AU.pause()}catch(e){}}
/* 一句 ➜ 片語 塊（英文＋正下方 中文）*/
function chunks(n,c){var j=c.j,p=c.p,co=c.c;if(n===0)return [['I’m','我 是',0],[c.nm||'＿＿','名字',1]];
  if(n===1)return [['I','我',0],['want to be','想要 當',4],[j?j.a:'a','一位',0],[j?j.en:'＿＿',j?j.zh:'職業',1]];   /* 第一百二十一次：職業 ＝ 藍（跟 拉霸機 第 1 格、動作 同色）*/
  var r=[['I want to','我 想要',0],[j?j.do:'＿＿',j?j.actz:'做 什麼',1],[p?p[0]:'＿＿',p?p[1]:'在 哪裡',2]];if(!j||!j.nc)r.push([co?'in '+co[0]:'in ＿＿',co?'在 '+co[1].replace(/（.*）/,''):'哪 一國',3]);return r}
function chHTML(n,c){var a=chunks(n,c);return a.map(function(x,i){return '<span class="ch k'+x[2]+'"><span class="e">'+esc(x[0])+(i===a.length-1?'.':'')+'</span><span class="zz">'+esc(x[1])+'</span></span>'}).join('')}
function sent(n,c){return n===0?s1(c.nm):n===1?s2(c.j):s3(c.j,c.p,c.c)}
function zh(n,c){return n===0?'我 是 '+c.nm+'。':n===1?z2(c.j):z3(c.j,c.p,c.c)}
`;
/* ══ write.html ══ */
const WBODY = `
<div class="top"><a id="home" href="index.html">⬅ 回 大廳</a><h1>🌟 我 的 夢想 My Dream</h1><span class="mdc" id="mdc"></span></div>
<div class="why" id="why"></div>
<section class="scr" id="first"></section><section class="scr" id="hand"></section><section class="scr" id="rec"></section><section class="scr" id="rcs"></section>
<section class="scr on" id="pick"><div id="advb"></div><div class="steps" id="steps"></div><div class="lay"><div class="my" id="my"></div><div id="opt"></div></div></section>
<section class="scr" id="type"><div class="ask" id="tAsk"></div><div class="prog" id="tProg"></div><div class="tgt" id="tTgt"></div>
 <input class="typ en" id="tIn" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="👆 在 這裡 打 英文">
 <div class="hint" id="tHint"></div><div class="tbar"><button id="tSay">🔊 聽 這一句</button><button id="tBack">⬅ 回去 改 字</button><button id="tKey">⌨️ ’ 和 . 怎麼 打？</button></div></section>
<section id="show"><div class="kb" id="kb"></div><div class="vg"></div><div class="beam"></div><div class="beam" style="animation-delay:1.6s"></div><div id="sps"></div>
 <div class="tt">🌟 My Dream</div><div class="who en" id="who"></div><div class="bdg" id="bdg"></div><div class="lines" id="lines"></div>
 <div id="fxw"><div id="fxh"></div><div class="fxl" id="fxl"></div></div>
 <div class="sbar" id="sbar"></div><div class="cr" id="cr"></div></section>`;
const WJS = COMMON + FX3 + String.raw`
var ST={step:0,nm:'',j:null,p:null,c:null,line:0,miss:[0,0,0],t0:[0,0,0],t1:[0,0,0],sent:0};
var STEPS=['① 名字','② 夢想 職業','③ 在 哪裡','④ 哪 一國'];   /* 第一百零八次：三年級 第三句 固定 必寫（老師 甲）*/
var NL=3;
if(/[?&]home/.test(location.search))$('#home').href='index.html?home=1';if(G===3)$('#home').href='g3/index.html'+(/[?&]home/.test(location.search)?'?home=1':'');
function stepsOf(){var a=STEPS.slice();if(ST.j&&ST.j.nc)a=a.slice(0,3);return a}
function done(i){return i===0?!!ST.nm:i===1?!!ST.j:i===2?!!ST.p:!!ST.c}
function paintMy(){var h='<h2>📝 我 的 短文</h2>';for(var n=0;n<NL;n++){h+='<div class="ln'+(lineOfStep(ST.step)===n?' cur':'')+'" data-n="'+n+'"><span class="no">'+(lineDone(n)?'✅':n+1)+'</span><div><div class="s en">'+lineG131(n)+'</div><div class="z">'+(lineDone(n)?esc(zh(n,ST)):'')+'</div></div></div>'}
  $('#my').innerHTML=h;[].forEach.call(document.querySelectorAll('#my .ln'),function(e){e.onclick=function(){var n=+e.getAttribute('data-n');go(n===0?0:n===1?1:2)}})}
function lineOfStep(s){return s===0?0:s===1?1:2}
function lineDone(n){return n===0?!!ST.nm:n===1?!!ST.j:!!(ST.j&&ST.p&&(ST.j.nc||ST.c))}
function bl(t){return '<span class="blank">'+esc(t||'　')+'</span>'}
function lineTxt(n){if(n===0)return 'I’m '+(ST.nm?esc(ST.nm):bl())+'.';if(n===1)return 'I want to be '+(ST.j?esc(ST.j.a+' '+ST.j.en):bl())+'.';
  return 'I want to '+(ST.j?esc(ST.j.do):bl())+' '+(ST.p?esc(ST.p[0]):bl())+(ST.j&&ST.j.nc?'':' in '+(ST.c?esc(ST.c[0]):bl()))+'.'}
function paintSteps(){var a=stepsOf();$('#steps').innerHTML=a.map(function(s,i){return '<b class="'+(i===ST.step?'on':done(i)?'ok':'')+'">'+(done(i)&&i!==ST.step?'✔ ':'')+s+'</b>'}).join('')}
function allDone(){return stepsOf().every(function(s,i){return done(i)})}
function go(s){ST.step=Math.max(0,Math.min(stepsOf().length-1,s));paint()}
function nextOpen(){var a=stepsOf();for(var i=0;i<a.length;i++)if(!done(i)){go(i);return}paint()}
/* 2026-12-19 第一百三十一次（老師：每 一個 選項 英文 單字 的 正下方 對齊 該 字 的 中文；in ＝ 在、America ＝ 美國）：一個 字 一欄；字數 和 中文 詞數 對不上（police officer ＝ 警察）＝ 整個 片語 一欄 */
/* 「📝 我 的 短文」每 一句：每 個 英文 字 正下方 ＝ 那 個 字 的 中文（老師 2026-12-19；中文 照 dream/_build.js 的 GL：want ＝ 想、to 下方 不放、be ＝ 當、a ＝ 一位）；整句 中文 照舊 在 下面 */
function lineG131(n){var T=[],B=['',''],ph=function(en,za){var w=en.split(' ');za=za||[];if(za.length!==w.length)return [[en,za.join(' ')]];return w.map(function(x,i){return [x,za[i]]})};
  if(n===0)T=[['I’m','我是'],ST.nm?[ST.nm,ST.nm]:B];
  else if(n===1){T=[['I','我'],['want','想'],['to',''],['be','當']];if(ST.j)T=T.concat([[ST.j.a,'一位']],ph(ST.j.en,ST.j.zf.replace(/（.*）/,'').split(' ')));else T.push(B)}
  else{T=[['I','我'],['want','想'],['to','']];if(ST.j)ST.j.do.replace('take care of','take_care_of').split(' ').forEach(function(w,k){T.push([w.replace(/_/g,' '),w==='take_care_of'?'照顧':(ST.j.aw||[])[k]||''])});else T.push(B);
    if(ST.p)T=T.concat(ph(ST.p[0],ST.p[2]));else T.push(B);if(!(ST.j&&ST.j.nc)){T.push(['in','在']);T.push(ST.c?[ST.c[0],ST.c[1].replace(/（.*）/,'')]:B)}}
  return '<span class="gzr gzl">'+T.map(function(t,i){return '<span class="gzc">'+(t[0]?'<span>'+esc(t[0])+(i===T.length-1?'<em class="gzdot">.</em>':'')+'</span>':'<span>'+bl()+(i===T.length-1?'<em class="gzdot">.</em>':'')+'</span>')+'<i>'+esc(t[1]||'')+'</i></span>'}).join('')+'</span>'}
function gz131(en,za){var w=en.split(' ');za=za||[];if(za.length!==w.length){w=[en];za=[za.join(' ')]}return '<span class="gzr">'+w.map(function(x,i){return '<span class="gzc"><b class="en">'+esc(x)+'</b><i>'+esc(za[i])+'</i></span>'}).join('')+'</span>'}
function paint(){paintSteps();paintMy();var s=ST.step,h='';
  if(s===0){h='<div class="ask">① 你 的 英文 名字<small>✏️ 有 英文 名字 ➜ 自己 打；💡 還 沒有 ➜ 點 一個</small></div><div class="nm"><input class="en" id="nmIn" maxlength="12" placeholder="例：Amy" value="'+esc(ST.nm)+'" autocomplete="off" autocorrect="off" spellcheck="false"><button id="nmOk" style="background:#39D98A;color:#08301A;font-weight:900;padding:10px 22px;min-height:64px">✔ 好了</button></div>'+
    '<div class="nmh">👦 男生</div><div class="nmg">'+DR.NB.map(function(n){return '<button class="'+(ST.nm===n?'on':'')+'" data-nm="'+n+'">'+n+'</button>'}).join('')+'</div><div class="nmh">👧 女生</div><div class="nmg">'+DR.NG.map(function(n){return '<button class="'+(ST.nm===n?'on':'')+'" data-nm="'+n+'">'+n+'</button>'}).join('')+'</div>'}
  else if(s===1&&ST.lk==null&&!ST.j){h='<div class="ask">💭 想 一想：你 最 喜歡 做 什麼？<small>👆 點 一個 ➜ 跟 它 最 像 的 職業 會 排 在 最 前面（全部 職業 都 還 在）</small></div><div class="lkg">'+DRLIKE.map(function(l){return '<button class="lk" data-lk="'+l[0]+'"><span>'+l[1]+'</span><b>我 喜歡 '+l[2]+'</b></button>'}).join('')+'</div><button class="lkall" data-lk="">🤔 都 喜歡 ➜ 直接 看 全部 職業</button>'}
  else if(s===1){var jc=function(j){var i=DR.jobs.indexOf(j);return '<button class="card'+(ST.j===j?' on':'')+'" data-j="'+i+'"><img src="ph/'+j.ph[0]+'_w.jpg" alt="" loading="lazy">'+gz131(j.en,j.zf.split(' '))+'</button>'},L=null;DRLIKE.forEach(function(l){if(l[0]===ST.lk)L=l});
    var a1=L?DR.jobs.filter(function(j){return j.lk.indexOf(ST.lk)>=0}):[],a2=DR.jobs.filter(function(j){return a1.indexOf(j)<0});
    h='<div class="ask">② 你 的 夢想 職業 是 什麼？<small>👆 點 一張（🔊 會 唸）</small></div>'+(L?'<div class="lkh">'+L[1]+' 你 喜歡 '+L[2]+' ➜ 先 看 這 幾 個<button id="lkRe">💭 重新 想</button></div><div class="grid">'+a1.map(jc).join('')+'</div><div class="lkh lk2">✨ 其他 職業 也 可以 選</div>':'<div class="lkh lk2">全部 職業<button id="lkRe">💭 想 一想</button></div>')+'<div class="grid">'+a2.map(jc).join('')+'</div>'}
  else if(s===2){h='<div class="ask">③ 💭 想 一想：你 最 想 在 哪裡 '+esc(ST.j.actz)+'？<small>只 放 跟 '+esc(ST.j.zh)+' 合 的 地方</small></div><div class="grid">'+ST.j.pl.map(function(p,i){return '<button class="card'+(ST.p===p?' on':'')+'" data-p="'+i+'">'+(p[3]?'<img src="ph/'+p[3]+'_w.jpg" alt="" loading="lazy">':'<span class="ic">📍</span>')+gz131(p[0],p[2]||p[1].split(' '))+'</button>'}).join('')+'</div>'}
  else {h='<div class="ask">④ 在 哪 一國？</div><div class="grid">'+DR.C.map(function(c,i){return '<button class="card'+(ST.c===c?' on':'')+'" data-c="'+i+'">'+c[2]+gz131('in '+c[0],['在',c[1]])+'</button>'}).join('')+'</div>'}
  h+='<div class="nav"><button id="nPrev"'+(s?'':' disabled')+'>⬅ 上 一步</button><button id="nNext"'+(s<stepsOf().length-1&&done(s)?'':' disabled')+'>下 一步 ➜</button></div>';
  if(allDone())h+='<button class="go" id="goType">⌨️ 開始 打字！</button>';
  $('#opt').innerHTML=h;
  if(s===0){var inp=$('#nmIn');inp.oninput=function(){inp.value=inp.value.replace(/[^A-Za-z]/g,'').slice(0,12)};$('#nmOk').onclick=function(){var v=inp.value.replace(/[^A-Za-z]/g,'');if(v.length<2){inp.focus();return}setNm(v)};inp.onkeydown=function(e){if(e.key==='Enter')$('#nmOk').click()}}
  [].forEach.call(document.querySelectorAll('[data-lk]'),function(b){b.onclick=function(){ST.lk=b.getAttribute('data-lk');try{sessionStorage.setItem('dr_lk',ST.lk)}catch(e){}paint();$('#opt').scrollTop=0}});
  if($('#lkRe'))$('#lkRe').onclick=function(){ST.lk=null;var j=ST.j;ST.j=null;paint();ST.j=j};
  [].forEach.call(document.querySelectorAll('[data-nm]'),function(b){b.onclick=function(){setNm(b.getAttribute('data-nm'))}});
  [].forEach.call(document.querySelectorAll('[data-j]'),function(b){b.onclick=function(){var j=DR.jobs[+b.getAttribute('data-j')];if(ST.j!==j){ST.j=j;ST.p=j.pl.length===1?j.pl[0]:null;if(j.nc)ST.c=null}say(s2(j));later()}});
  [].forEach.call(document.querySelectorAll('[data-p]'),function(b){b.onclick=function(){ST.p=ST.j.pl[+b.getAttribute('data-p')];later()}});
  [].forEach.call(document.querySelectorAll('[data-c]'),function(b){b.onclick=function(){ST.c=DR.C[+b.getAttribute('data-c')];later()}});
  if($('#nPrev'))$('#nPrev').onclick=function(){go(ST.step-1)};if($('#nNext'))$('#nNext').onclick=function(){go(ST.step+1)};if($('#goType'))$('#goType').onclick=function(){scGateW(startType)}}
function setNm(v){ST.nm=v.charAt(0).toUpperCase()+v.slice(1).toLowerCase();say(s1(ST.nm));later()}
function later(){paint();setTimeout(nextOpen,450)}
function scGateW(f){if(typeof scGate==='function')scGate(f);else f()}
/* ⌨️ 打字 */
function norm(s){return String(s).replace(/[’‘\x60´]/g,"'")}
function startType(){ST.line=0;ST.miss=[0,0,0];show('type');lineGo()}
function show(id){['pick','type'].forEach(function(x){$('#'+x).classList.toggle('on',x===id)})}
function lineGo(){var n=ST.line,t=sent(n,ST);$('#tAsk').innerHTML='⌨️ 第 '+(n+1)+' 句：照著 打 一模一樣 的 英文<small style="display:block;font-size:20px;color:#C9D6F0;font-weight:400">大寫、空格、’、句點 都 要 一樣</small>';
  $('#tProg').innerHTML=Array.apply(null,Array(NL)).map(function(x,i){return '<i class="'+(i<n?'ok':i===n?'on':'')+'"></i>'}).join('');
  $('#tTgt').innerHTML=chHTML(n,ST);var I=$('#tIn');I.value='';I.className='typ en';I.disabled=false;$('#tHint').textContent='';ST.t0[n]=0;setTimeout(function(){I.focus()},60);say(t)}
var afterLine=function(n){if(n+1<NL){ST.line++;lineGo()}else finish()};
function hintOf(want,got){if(want===' ')return '👉 這裡 要 空 一格（按 空白鍵）';if(want==='.')return '👉 句子 最後 要 句點 .';if(want==="'")return '👉 這裡 是 撇號 ’（iPad：按 .?123 再 按 \'）';
  if(/[A-Z]/.test(want)&&got&&got.toLowerCase()===want.toLowerCase())return '👉 這個 字母 要 大寫 '+want+'（按 ⇧ 再 按 字母）';if(/[a-z]/.test(want)&&got&&got.toUpperCase()===got&&got.toLowerCase()===want)return '👉 這個 字母 要 小寫 '+want;return '👉 下 一個 要 打 「'+want+'」'}
$('#tIn').oninput=function(){var n=ST.line,t=norm(sent(n,ST)),v=norm(this.value),I=this;if(!ST.t0[n])ST.t0[n]=Date.now();
  if(v===t){I.className='typ en ok';I.disabled=true;ST.t1[n]=Date.now();$('#tHint').textContent='✅ 完全 正確！';var cs=document.querySelectorAll('#tTgt .ch');[].forEach.call(cs,function(c){c.classList.add('sp')});
    say(sent(n,ST),function(){setTimeout(function(){afterLine(n)},300)});return}
  if(t.indexOf(v)===0){I.className='typ en';$('#tHint').textContent='';return}
  var k=0;while(k<v.length&&v[k]===t[k])k++;if(!I.classList.contains('bad'))ST.miss[n]++;I.className='typ en bad';$('#tHint').textContent=hintOf(t[k],v[k])};
$('#tSay').onclick=function(){say(sent(ST.line,ST))};$('#tBack').onclick=function(){hush();show('pick');paint()};
$('#tKey').onclick=function(){$('#tHint').innerHTML="iPad 鍵盤：’ ＝ 按〔.?123〕再 按〔'〕；句點 . ＝〔.?123〕的〔.〕；大寫 ＝ 先 按〔⇧〕"};
function scoreOf(){var tot=0;for(var n=0;n<NL;n++){var t=norm(sent(n,ST)),acc=Math.max(0,100-15*ST.miss[n]),sec=Math.max(1,((ST.t1[n]||Date.now())-(ST.t0[n]||Date.now()))/1000),cpm=t.length/sec*60,spd=Math.max(0,Math.min(100,(cpm-10)/30*100));tot+=.8*acc+.2*spd}return Math.round(tot/NL)}
/* 🎬 照片 動畫 ➜ 🪄 3D 特效 */
var FXS=null,SEED=1;
function finish(){var sc=scoreOf();ST.score=sc;SEED=(Date.now()%100000)+1;sendScore(sc);reveal()}
function sendScore(sc){if(ST.sent)return;ST.sent=1;try{if(typeof scQAdd==='function'&&typeof scLive==='function'&&scLive()){var ok=Math.round(sc/5),qs=[],sec=0;for(var n=0;n<NL;n++)sec+=((ST.t1[n]||0)-(ST.t0[n]||0))/1000;
  for(var i=0;i<20;i++)qs.push([i<ok?1:0,0,Math.round(sec/20),0,i<ok?1:0,i]);scQAdd({id:SCID,set:'g'+G+'gm_dr-st',name:'🌟 '+(G===4?'四':'三')+'年級 我 的 夢想｜寫 短文',m:'g',qs:qs,raw:sc,fix:0,mp:0,mw:0,sec:Math.round(sec),src:SCSRC,dev:SCDEV,u:SCID+Date.now().toString(36),t:Date.now()});if(typeof scFlush==='function')scFlush()}}catch(e){}}
function sparks(){var h='';for(var i=0;i<26;i++)h+='<i class="spark" style="left:'+(Math.random()*100)+'%;top:'+(60+Math.random()*45)+'%;animation-delay:'+(Math.random()*2.4).toFixed(2)+'s;animation-duration:'+(1.8+Math.random()*1.6).toFixed(2)+'s"></i>';$('#sps').innerHTML=h}
function reveal(){var j=ST.j,ph=j.ph[SEED%j.ph.length];hush();if(FXS){FXS();FXS=null}$('#fxw').classList.remove('on');
  var S=$('#show');S.classList.add('on');var kb=$('#kb');kb.style.animation='none';void kb.offsetWidth;kb.style.animation='';kb.style.backgroundImage='url(ph/'+ph+'_w.jpg)';sparks();
  $('#who').textContent=ST.nm;$('#bdg').innerHTML='<span style="font-size:34px">'+j.ic+'</span>'+(ST.c?ST.c[2]:'');
  $('#cr').innerHTML='📸 Photo: <a href="'+esc(j.cr[j.ph.indexOf(ph)]||'')+'" target="_blank" rel="noopener">Pexels</a>';
  var L=$('#lines');L.innerHTML='';for(var n=0;n<NL;n++)L.innerHTML+='<div class="tgt" id="sl'+n+'">'+chHTML(n,ST)+'</div>';
  $('#sbar').innerHTML='<span class="res" style="background:rgba(0,0,0,.6);border-radius:16px;padding:6px 14px">🎬 你 的 夢想 電影：你 的 名字 和 句子 一句 一句 出來，唸 給 你 聽</span><button id="bAgain">🔁 再 看 一次</button><button id="bFx">🪄 3D 特效 ➜</button>';$('#bAgain').onclick=reveal;$('#bFx').onclick=fxGo;
  var n=0;setTimeout(function nx(){if(n>=NL){setTimeout(fxGo,1600);return}var e=$('#sl'+n);if(!e||!$('#show').classList.contains('on'))return;e.classList.add('in');var k=n;say(sent(k,ST),function(){n++;setTimeout(nx,350)})},1700)}
function fxGo(){hush();$('#lines').innerHTML='';$('#fxw').classList.add('on');var sc=ST.score||0,un=FX3.unlocked(sc);
  $('#fxl').innerHTML=FX3.LIST.map(function(x,i){return '<button data-k="'+i+'"'+(i<un?'':' disabled')+'>'+x[0]+' '+x[1]+(i<un?'':' 🔒'+x[2])+'</button>'}).join('');
  [].forEach.call(document.querySelectorAll('#fxl button'),function(b){b.onclick=function(){fxPlay(+b.getAttribute('data-k'))}});
  $('#sbar').innerHTML='<span class="res" style="background:rgba(0,0,0,.6);border-radius:16px;padding:6px 14px">🪄 分數 愈 高，解鎖 的 特效 愈 多：⌨️ 打字 '+sc+' 分 ➜ 解鎖 '+un+' 種<small style="display:block;font-size:.75em;opacity:.85">（🎤 錄音 功能 做好 以後 ＝ 打字＋錄音 合起來 算）</small></span><button id="bAgain">🎬 再 看 照片 動畫</button><button id="bNew">📝 再 寫 一篇</button><button id="bOut">🏠 回 大廳</button>';
  $('#bAgain').onclick=reveal;$('#bNew').onclick=function(){stopShow();ST.j=null;ST.p=null;ST.c=null;ST.sent=0;show('pick');go(1)};$('#bOut').onclick=function(){location.href=$('#home').href};
  fxPlay(Math.max(0,un-1))}
function fxPlay(k){if(FXS)FXS();[].forEach.call(document.querySelectorAll('#fxl button'),function(b){b.classList.toggle('on',+b.getAttribute('data-k')===k)});
  var j=ST.j;FXS=FX3.play($('#fxh'),{pet:j.ic,img:'ph/'+j.ph[SEED%j.ph.length]+'_s.jpg',name:ST.nm,k:k,seed:SEED+k})}
function stopShow(){hush();if(FXS){FXS();FXS=null}$('#show').classList.remove('on')}
window.DRW={ST:ST,go:go,setNm:setNm,startType:startType,reveal:reveal,fxGo:fxGo,scoreOf:scoreOf};
` + '\n' + REC + '\n' + fs.readFileSync(path.join(__dirname, '_write124.js'), 'utf8');
const SCORE = require('../score/_client.js').home(0, '../', 'school');
/* 2026-12-16 第一百二十一次（老師：要 參加 教案 比賽 ➜ 這 篇 短文 的 網址 先 隱藏）：DRHIDE ＝ 1 ➜ 學生 打開 ＝「🔒 老師 還沒 開放」；
 * 登入 過 老師看板 的 電腦（localStorage t25ok）／量測 window.__DROPEN ＝ 打得開。重新 開放 ＝ 改 0 ➜ node dream/_build.js。大廳 的 按鈕 也 用 同 一個 判斷（dream/_build.js）。 */
const DRHIDE = 1;
/* 2026-12-17 第一百二十四次：繼續 藏，改 成 **一班 一班 開**（dream/_gate.js：老師 專區 dream/teacher.html 設定，Firebase rooms/9000/dropen）。DRHIDE 改 0 ＝ 全部 學生 都 打得開（不 建議）。*/
const DRLOCK = GATE.tag(DRHIDE);
const HEADX = '<script>window.SCNOPW=1</script><script src="../live/fb.js"></script><script>' + LDBJS + '</script>' + DRLOCK;
module.exports = { DRHIDE, DRLOCK, HEADX, page, CSS, COMMON, DATA, SCORE, REC, LDBJS };
/* 2026-12-19 第一百三十一次（老師 選 甲）：選 職業、地點、國家 的 每 個 英文 字＋「📝 我 的 短文」的 每 個 英文 字 都 有〔🔍〕＝ 現在 的 秒懂 頁；點 卡片 照舊 ＝ 選 */
const WPW131 = require('../lesson/_wpwords.js');
const WZ131 = require('../lesson/_wpzoom.js')([].concat(D.JOBS.map(j => j.en + ' ' + j.do), [].concat(...D.JOBS.map(j => j.pl.map(p => p[0]))), D.C.map(c => c[0]), ['I’m I want to be a an in']), '../phonics/au/',
  { sel: '#my .s.en .wpwd, #opt .card b.en .wpwd', w: 'function(t){return t.getAttribute("data-w")||""}', css: WPW131.CSS + '#opt .card b.en .wpz,#my .s.en .wpz{transform:translate(55%,-50%)}#opt .card b.en .wpz{width:24px;height:24px;min-width:24px;min-height:24px}' });
if (WZ131.miss.length) console.log('🔍 查不到：' + [...new Set(WZ131.miss)].join(' '));
fs.writeFileSync(path.join(__dirname, 'write.html'), page('🌟 寫 我 的 夢想 短文', SCORE + WBODY, WJS).replace('</head>', () => HEADX + '</head>').replace('</style>', () => WZ131.CSS + '</style>').replace(/<\/body>\s*<\/html>\s*$/, () => '<script>' + WPW131('#my .s.en .gzc > span, #opt .card b.en') + '</script>' + WZ131.HTML + '</body></html>'));
/* ══ slot.html（🎰 上課 引起 動機：轉 出 一個 夢想 ➜ 唸 句子）══ */
const SBODY = `
<div class="top"><a id="home" href="index.html">⬅ 回 大廳</a><h1>🎰 夢想 拉霸機</h1><span style="width:110px"></span></div>
<section class="scr on"><div class="reels" id="reels"></div><button class="go" id="spin">🎰 Spin!</button><div id="out" style="margin-top:14px"></div></section>`;
const SCSS = `/* 2026-12-16 第一百二十一次（老師：拉霸機 的「動作、地點、國家」顏色 要 對應 句子 的 底色）：第 1 格 ＝ 藍（職業・動作）、第 2 格 ＝ 綠（地點）、第 3 格 ＝ 粉紅（國家）*/
.reel{justify-content:flex-start!important}.reel .flg{margin-top:22px}.reel .ic{margin-top:40px}#r0{border-color:#2E7DFF;background:#DDEBFF}#r1{border-color:#2EAD63;background:#E3F8E9}#r2{border-color:#E05AA8;background:#FBE4F4}
.reel:before{display:block;width:100%;text-align:center;font-weight:900;font-size:22px;line-height:38px;color:#fff;flex:none}#r0:before{content:"💼 職業・動作";background:#2E7DFF}#r1:before{content:"📍 地點";background:#2EAD63}#r2:before{content:"🌍 國家";background:#E05AA8}
#out .ch.k1{background:#DDEBFF;box-shadow:inset 0 -6px 0 #2E7DFF}#out .ch.k2{background:#E3F8E9;box-shadow:inset 0 -6px 0 #2EAD63}#out .ch.k3{background:#FBE4F4;box-shadow:inset 0 -6px 0 #E05AA8}#out .ch.k0,#out .ch.k4{background:#F1F3F8}
.reels{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:10px}.reel{width:300px;height:290px;background:#fff;color:#16224A;border-radius:24px;overflow:hidden;border:7px solid #FFD24A;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 30px rgba(255,210,74,.5)}
.reel img{width:100%;height:170px;object-fit:cover}.reel b{font:700 28px Andika,sans-serif;margin-top:4px}.reel i{font-style:normal;font-size:20px;color:#555}.reel .flg{width:150px;height:100px;border:1px solid #999}.reel .ic{font-size:80px;line-height:1}
.reel.run{animation:rr .12s linear infinite}@keyframes rr{50%{transform:translateY(-6px)}}.reel.stop{animation:st .5s cubic-bezier(.2,1.6,.4,1)}@keyframes st{from{transform:scale(1.15)}}`;
const SJS = COMMON + String.raw`
if(G===3)$('#home').href='g3/index.html';
var R={j:null,p:null,c:null};
function reelHTML(k){if(k===0){var j=R.j;return j?'<img src="ph/'+j.ph[0]+'_w.jpg" alt=""><b>'+esc(j.en)+'</b><i>'+esc(j.zh)+'</i>':'<span class="ic">❓</span>'}
  if(k===1){var p=R.p;return p?(p[3]?'<img src="ph/'+p[3]+'_w.jpg" alt="">':'<span class="ic">📍</span>')+'<b>'+esc(p[0])+'</b><i>'+esc(p[1])+'</i>':'<span class="ic">📍</span>'}
  var c=R.c;return R.j&&R.j.nc?'<span class="ic">🚀</span><i>（不用 國家）</i>':c?c[2]+'<b>in '+esc(c[0])+'</b><i>在 '+esc(c[1])+'</i>':'<span class="ic">🌍</span>'}
var NR=3;function paint(){$('#reels').innerHTML=Array.apply(null,Array(NR)).map(function(x,k){return '<div class="reel" id="r'+k+'">'+reelHTML(k)+'</div>'}).join('')}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
$('#spin').onclick=function(){hush();$('#out').innerHTML='';var b=this;b.disabled=true;var t0=Date.now(),stopAt=[1400,2200,3000];
  (function f(){var el=Date.now()-t0;for(var k=0;k<NR;k++){if(el<stopAt[k]){if(k===0)R.j=rnd(DR.jobs);if(k===1)R.p=rnd(R.j.pl);if(k===2)R.c=R.j.nc?null:rnd(DR.C);var e=$('#r'+k);e.innerHTML=reelHTML(k);e.className='reel run'}
    else if(!$('#r'+k).classList.contains('stop')){if(k===1)R.p=rnd(R.j.pl);if(k===2)R.c=R.j.nc?null:rnd(DR.C);$('#r'+k).innerHTML=reelHTML(k);$('#r'+k).className='reel stop'}}
   if(el<stopAt[NR-1])setTimeout(f,110);else{b.disabled=false;result()}})()};
function result(){var c={nm:'',j:R.j,p:R.p,c:R.c},L=[1,2];$('#out').innerHTML=L.map(function(n){return '<div class="tgt" id="o'+n+'">'+chHTML(n,c)+'</div><div style="text-align:center;font-size:22px;color:#C9D6F0">'+esc(zh(n,c))+'</div>'}).join('')+'<button class="go" id="again" style="animation:none;background:#2A3A6E;color:#fff">🔊 再 聽 一次</button>';
  var i=0;(function nx(){if(i>=L.length)return;var n=L[i++],e=$('#o'+n);e.classList.add('sp');say(sent(n,c),function(){setTimeout(nx,300)})})();$('#again').onclick=result}
paint();
`;
fs.writeFileSync(path.join(__dirname, 'slot.html'), page('🎰 夢想 拉霸機', SBODY, SJS, SCSS));
console.log('write.html、slot.html ok');
