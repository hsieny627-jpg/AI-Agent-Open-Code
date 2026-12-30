/* midterm/_build.js — 📝 四年級 期中複習（2026-10-19 老師第十三次 3(11)；規格 midterm/CLAUDE.md）
 *   node midterm/_build.js  ➜  midterm/index.html（一頁：大廳 ＋ 12 種遊戲）
 * 題庫：midterm/_data.js（唯一真相）。語音：midterm/audio/（node midterm/_audio.js）。照片：midterm/img/（老師給的 Classroom English 截圖切的）。
 * 成績：跟 平常 的 遊戲 一樣（score/_client.js 的 佇列）：題組 g4gm_mt-遊戲（老師看板 類別「📝 期中複習」），一回 10 題，≧ 6 題 才 送。
 * 只放 在 老師 的 教學 總首頁（words/_build_hub.js 的〔📝 四年級 期中複習〕）；在家複習 沒有。 */
const fs = require('fs'), path = require('path');
const FZ = require('./_fin_zh.js'), RVX = require('../g3mid/_rva.js'), RVR = require('./_rva_data.js'), RVF = require('./_fin_rva.js');   /* 第六十五次：＋🏁 期末 的 動畫 */
if (RVF.err.length) { console.error('✗ ' + RVF.err.join('\n✗ ')); process.exit(1); }   /* 2026-10-31 第三十六次 第 1 點：🎬 秒懂 複習 動畫＋⚡ 突擊 測驗 */
if (RVR.err.length) { console.error('✗ ' + RVR.err.join('\n✗ ')); process.exit(1); }
const DECX = require('../g3mid/_decode.js'), NGX = require('./_newgames.js'), D = require('./_data.js'), CL = require('../score/_client.js');
const J = o => JSON.stringify(o).replace(/</g, '\\u003c');
const AUD = fs.existsSync(path.join(__dirname, 'audio/aud.js'));
const GM = D.GAMES.map(g => ({ id: g.id, ic: g.ic, nm: g.nm, how: g.how, sec: g.sec, t: g.id === 'm8' ? 30 : g.t, B: g.B, solo: g.solo || '' }));   /* 2026-10-26 第二十七次 6-(4)：短文 偵探 每題 30 秒 */
/* 2026-10-26 第二十八次 第 3、4 點：📝 25／50 題 挑戰 的 題庫（D.XB）：跟 考卷 人名、「四年級 複習」、短文 草稿 一題 都 不 一樣；類似 題 約 30%（build 失敗 ＝ 有 問題）*/
{ const L = [], PD = require('./_pas_draft.js'), BAN = /\b(Amy|Ken|Mia|Tom|Frank|Lisa|Peter|Grace)\b/,
    KEY = q => JSON.stringify([q.say || '', q.line || '', q.blank || '', q.spell || '', q.pair || '', q.chat || '', q.pic || '', q.o.slice().sort()]);
  D.GAMES.forEach(g => { const X = D.XB[g.id], old = new Set(g.B.map(KEY)); if (!X || X.length < 5) L.push(g.nm + ' 題庫 不到 5 題');
    X.forEach(q => { if (g.id !== 'm8' && old.has(KEY(q))) L.push(g.nm + ' 跟 四年級 複習 一樣：' + KEY(q)); if (BAN.test(JSON.stringify(q))) L.push(g.nm + ' 用了 用過 的 名字');
      if (new Set(q.o).size !== q.o.length) L.push(g.nm + ' 選項 重複'); if (!q.fe || !q.fz || !q.fs) L.push(g.nm + ' 沒有 答錯頁 的 字'); });
    if (new Set(X.map(KEY)).size !== X.length && g.id !== 'm8') L.push(g.nm + ' 自己 有 一樣 的 題目');
    const sm = X.filter(q => q.sim).length; if (sm < 2 || sm > X.length * .45) L.push(g.nm + ' 類似 題 ' + sm + '／' + X.length); });
  Object.keys(D.PAS).filter(k => /^x/.test(k)).forEach(k => { const t = D.PAS[k].t.join(' '); if (BAN.test(t)) L.push('短文 ' + k + ' 用了 用過 的 名字');
    Object.keys(PD.PAS).forEach(o => { const T = PD.PAS[o].t; T.forEach(x => { if (D.PAS[k].t.indexOf(x) >= 0 && x.length > 22) L.push('短文 ' + k + ' 跟 ' + o + ' 有 一樣 的 句子：' + x); }); }); });
  if (L.length) { console.error('✗ ' + L.join('\n✗ ')); process.exit(1); } }
const AUDX = ['s', 'm1', 'm2', 'rv', 'rvw'].filter(d => fs.existsSync(path.join(__dirname, 'audio', d, 'aud.js')));
/* 2026-11-03 第四十二次 第 7 點：🪄 直述句 ➜ 問句 魔法 動畫 的 He is a teacher.／Is he a teacher?／She is a nurse. ＝ 四年級 句型 網站（sentences/）
   同一個 聲音（HiFi-Captain 女聲）已經 做好 的 檔 ➜ 複製 到 audio/rv/（這裡 沒有 語音 模型）；沒有 ＝ build 失敗 */
const RVB = ['he is a teacher.', 'is he a teacher?', 'she is a nurse.'], RVBX = {};
{ const c = { window: {} }; require('vm').runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'sentences', 'audio', 'aud.js'), 'utf8'), c); const SA = c.window.AUD || {};
  RVB.forEach(k => { const f = SA[k]; if (!f) { console.error('✗ 句型 網站 沒有 語音檔：' + k); process.exit(1); } fs.mkdirSync(path.join(__dirname, 'audio', 'rv'), { recursive: true });
    fs.copyFileSync(path.join(__dirname, '..', 'sentences', 'audio', f[0]), path.join(__dirname, 'audio', 'rv', f[0])); RVBX[k] = f; }); }
const RVBJS = 'window.ENAUDR=window.ENAUDR||{};(function(X){for(var k in X)if(!ENAUDR[k])ENAUDR[k]=X[k]})(' + JSON.stringify(RVBX) + ');';

const CSS = `
@font-face{font-family:Andika;src:url(../words/fonts/andika-700.woff2) format('woff2');font-weight:700}
:root{color-scheme:dark;--gold:#FFD54A;--ok:#2BD46A;--no:#FF5A5A;--line:#2E4058;--k0:#E21B3C;--k1:#1368CE;--k2:#D89E00;--k3:#26890C}
*{box-sizing:border-box}
html,body{margin:0;color:#fff;font-family:Andika,"PingFang TC","Microsoft JhengHei",sans-serif;font-weight:700;-webkit-tap-highlight-color:transparent}
body{min-height:100vh;touch-action:manipulation;background:#060912 radial-gradient(1200px 700px at 15% -10%,#1C1446 0,transparent 60%) no-repeat;user-select:none;-webkit-user-select:none}
button{font:inherit;font-weight:700;color:#fff;cursor:pointer;touch-action:manipulation}
.scr{max-width:1280px;margin:0 auto;padding:12px 16px 30px}
/* ── 大廳 ── */
.top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:6px 0 4px}
.top h1{font-size:clamp(34px,5vh,56px);color:var(--gold);margin:0;letter-spacing:.04em}
.top .sub{font-size:clamp(20px,2.6vh,26px);color:#BFD3E6}
.home{margin-left:auto;display:inline-flex;align-items:center;min-height:52px;padding:4px 20px;border-radius:16px;background:#1B2633;border:3px solid #4A5A6C;color:#fff;text-decoration:none;font-size:22px}
.sec{margin:16px 0 6px;display:flex;align-items:baseline;gap:12px;font-size:clamp(26px,3.4vh,34px);color:#9FD8FF}
.sec small{font-size:clamp(18px,2.2vh,22px);color:#8FA6BE}
.xrow{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}@media (max-width:640px){.xrow{grid-template-columns:1fr}}
.xb{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 10px;border-radius:24px;border:4px solid #FFD54A;background:linear-gradient(#5A3A00,#2A1A00);box-shadow:0 0 24px #FFD54A55;min-height:110px}
.xb b{font-size:clamp(28px,4vh,40px);color:#FFE07A}.xb small{font-size:clamp(18px,2.4vh,22px);color:#FFF3C4}
.xpg{font-size:clamp(18px,2.4vh,22px);color:#FFE07A;margin-right:8px;white-space:nowrap}
.lvs{min-height:80vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center}.lvs .glv{font-size:clamp(30px,5vh,52px);color:#FFE07A;background:#2A1A00;border:3px solid #FFD54A;border-radius:999px;padding:2px 28px}
.lvs .gi{font-size:clamp(80px,15vh,150px)}.lvs .gn{font-size:clamp(36px,6vh,64px);color:#FFD54A}.lvs .gh{font-size:clamp(22px,3.2vh,32px);color:#DDE8F3}
.xtb{margin:8px auto;border-collapse:collapse;font-size:clamp(20px,2.6vh,26px)}.xtb td,.xtb th{border:2px solid #2E4058;padding:4px 14px}.xtb td.ok{color:#2BD46A}.xsc b{font-size:1.5em;color:#FFE07A}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:14px}
.gc{display:flex;align-items:center;gap:14px;text-align:left;padding:14px;border-radius:22px;border:3px solid var(--line);background:linear-gradient(#17233A,#0D1525);min-height:110px;transition:transform .15s}
.gc:active{transform:scale(.97)}.gc:hover{border-color:var(--gold)}
.gc .bd{flex:0 0 auto;width:74px;height:74px;border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:42px;
  background:linear-gradient(135deg,var(--c1),var(--c2));box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 6px 14px rgba(0,0,0,.45)}
.gc b{display:block;font-size:clamp(24px,2.9vh,30px)}.gc small{display:block;font-size:clamp(19px,2.2vh,22px);color:#B7C8DA;line-height:1.4;margin-top:4px}
.gc .best{display:inline-block;margin-top:6px;font-size:18px;color:#FFE07A}
/* ── 遊戲 ── */
.hud{display:flex;align-items:center;gap:12px;margin:4px 0 8px;flex-wrap:wrap}
.hud .nm{font-size:clamp(24px,3vh,32px);color:var(--gold);display:flex;align-items:center;gap:8px}
.hud .dots{display:flex;gap:6px;flex:1;justify-content:center}.hud .dots i{width:22px;height:22px;border-radius:50%;background:#1A2330;border:3px solid #34475C}
.hud .dots i.ok{background:var(--ok);border-color:var(--ok)}.hud .dots i.no{background:var(--no);border-color:var(--no)}.hud .dots i.cur{border-color:var(--gold);box-shadow:0 0 10px var(--gold)}
.hud .sc{font-size:clamp(26px,3.4vh,36px);color:#FFE07A}
.hud .qx{min-height:52px;padding:4px 16px;border-radius:14px;background:#1B2633;border:3px solid #4A5A6C;font-size:20px}
.tm{height:14px;border-radius:7px;background:#1A2330;overflow:hidden;margin-bottom:10px}.tm i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#FF5A5A,var(--gold))}
.how{font-size:clamp(20px,2.6vh,26px);color:#BFD3E6;text-align:center;margin:2px 0 8px}
.stage{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,1.8vh,18px);min-height:55vh;justify-content:center}
.hear{min-height:70px;padding:6px 30px;border-radius:999px;border:0;background:linear-gradient(#2F7BFF,#1452C4);box-shadow:0 6px 0 #0B347E;font-size:clamp(26px,3.6vh,36px)}
.hear:active{transform:translateY(4px);box-shadow:0 2px 0 #0B347E}.hear.on{animation:hr 1s ease-in-out infinite}
@keyframes hr{50%{box-shadow:0 6px 0 #0B347E,0 0 0 14px rgba(47,123,255,.25)}}
.qline{font-size:clamp(30px,5vh,54px);text-align:center;line-height:1.35;background:#fff;color:#111;border-radius:20px;padding:10px 22px;max-width:100%}
.qline .bl{display:inline-block;min-width:3.2em;border-bottom:5px solid #1368CE;color:#1368CE}
.qzh{font-size:clamp(20px,2.8vh,28px);color:#BFD3E6}
/* 四色 選項（大螢幕 一樣 的 顏色＋形狀） */
.opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%}.opts.n3{grid-template-columns:repeat(3,1fr)}.opts.one{grid-template-columns:1fr}
.sdz{font-style:normal;font-size:.8em;font-weight:800}.o{display:flex;align-items:center;justify-content:center;gap:10px;border:0;border-radius:20px;min-height:clamp(84px,12vh,130px);padding:8px 14px;font-size:clamp(24px,3.6vh,40px);box-shadow:0 6px 0 rgba(0,0,0,.35);text-align:center}
.o.c0{background:var(--k0)}.o.c1{background:var(--k1)}.o.c2{background:var(--k2)}.o.c3{background:var(--k3)}
.o:active{transform:translateY(3px)}.o.ok{box-shadow:0 0 0 6px #fff,0 0 30px #7BF0A8;animation:pop .4s}.o.no{opacity:.35}.o.bad{animation:shk .4s;opacity:.5}
@keyframes pop{50%{transform:scale(1.07)}}@keyframes shk{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
/* 🎈 氣球 */
.bal{display:flex;gap:clamp(10px,3vw,40px);justify-content:center;flex-wrap:wrap}
.bl1{position:relative;width:clamp(110px,15vw,170px);height:clamp(140px,19vw,210px);border:0;background:none;animation:bob 2.4s ease-in-out infinite}
.bl1:nth-child(2){animation-delay:.4s}.bl1:nth-child(3){animation-delay:.8s}.bl1:nth-child(4){animation-delay:1.2s}
.bl1 .bb{position:absolute;inset:0 0 18% 0;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.6),transparent 30%),var(--bc);box-shadow:inset -10px -14px 0 rgba(0,0,0,.18)}
.bl1 .bs{position:absolute;left:50%;bottom:0;width:2px;height:20%;background:#ccc}
.bl1 b{position:absolute;inset:0 0 18% 0;display:flex;align-items:center;justify-content:center;font-size:clamp(56px,9vh,90px);text-shadow:0 3px 0 rgba(0,0,0,.25)}
.bl1.pop .bb,.bl1.pop b{animation:bpop .35s forwards}.bl1.dim{opacity:.3}
@keyframes bob{50%{transform:translateY(-12px)}}@keyframes bpop{to{transform:scale(1.6);opacity:0}}
/* 圖片 卡（人 ＋ 職業） */
.pics{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;width:100%}
.pc{position:relative;width:clamp(170px,24vw,250px);height:clamp(170px,24vw,240px);border-radius:24px;border:4px solid #34475C;background:linear-gradient(#F4F8FF,#D9E6F7);display:flex;align-items:center;justify-content:center}
.pc .pw{font-size:clamp(90px,14vh,140px);line-height:1}.pc .pj{position:absolute;right:10px;bottom:8px;width:44%;height:44%;border-radius:50%;background:#fff;color:#17306F;font-weight:900;line-height:1;border:4px solid #FFB300;display:flex;align-items:center;justify-content:center;font-size:clamp(40px,6vh,64px);box-shadow:0 4px 10px rgba(0,0,0,.25)}
.pc.ok{border-color:var(--ok);box-shadow:0 0 0 6px var(--ok)}.pc.no{opacity:.35}.pc.bad{border-color:var(--no);animation:shk .4s}
.pc.pjb{flex-direction:column;justify-content:flex-start;overflow:hidden;padding:0}.pji{flex:1 1 0;min-height:0;width:100%;object-fit:cover;object-position:50% 40%;display:block}.pjw{position:absolute;left:4px;top:4px;font-size:clamp(34px,5vh,52px);line-height:1.1;background:#fff;border:3px solid #FFB300;border-radius:50%;padding:2px 5px}.pjz{flex:none;width:100%;text-align:center;font-size:clamp(20px,2.2vw,24px);font-weight:900;line-height:1.35;color:#14244F;background:#fff}.pc.sm{width:clamp(130px,17vw,180px);height:clamp(130px,17vw,170px)}.pc.sm .pw{font-size:clamp(70px,10vh,100px)}
/* 📷 照片 */
.ph{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(100%,920px)}
.ph button{padding:0;border:5px solid #34475C;border-radius:20px;overflow:hidden;background:#000;aspect-ratio:3/2}.ph img{width:100%;height:100%;object-fit:cover;display:block}
.ph button.ok{border-color:var(--ok);box-shadow:0 0 0 5px var(--ok)}.ph button.no{opacity:.3}.ph button.bad{border-color:var(--no);animation:shk .4s}
/* 🎯 靶 */
.tg{display:flex;gap:clamp(12px,3vw,40px);justify-content:center;flex-wrap:wrap}
.tg button{position:relative;width:clamp(130px,17vw,190px);height:clamp(130px,17vw,190px);border-radius:50%;border:0;background:radial-gradient(circle,#fff 0 16%,#E53935 16% 33%,#fff 33% 50%,#E53935 50% 67%,#fff 67% 84%,#E53935 84%);box-shadow:0 8px 18px rgba(0,0,0,.5)}
.tg b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(48px,7vh,72px);color:#111;text-shadow:0 0 6px #fff,0 0 12px #fff}
.tg button.ok::after{content:'➶';position:absolute;right:-20px;top:-26px;font-size:70px;color:var(--gold);animation:arr .4s ease-out}.tg button.no{opacity:.3}.tg button.bad{animation:shk .4s}
@keyframes arr{from{transform:translate(120px,-120px)}to{transform:none}}
/* 💬 聊天 */
.chat{width:min(100%,860px);background:#0E1726;border:3px solid #22344A;border-radius:24px;padding:14px;display:flex;flex-direction:column;gap:12px}
.bub{max-width:80%;padding:10px 18px;border-radius:22px;font-size:clamp(28px,4.2vh,44px);line-height:1.3}
.bub.a{align-self:flex-start;background:#fff;color:#111;border-bottom-left-radius:6px}.bub.b{align-self:flex-end;background:#2BD46A;color:#062;border-bottom-right-radius:6px}
.bub.q{background:#1B2A40;color:#FFE07A;border:3px dashed #FFE07A}.bub .who{font-size:max(18px,.5em);color:#666;display:block}.bub.b .who{color:#0A5}
.bub.fly{animation:fly .5s cubic-bezier(.2,1.4,.4,1)}@keyframes fly{from{transform:translateY(80px) scale(.6);opacity:0}}
.rep{display:flex;flex-direction:column;gap:10px;width:min(100%,860px)}
.rep button{border:3px solid #34475C;background:#17233A;border-radius:22px;min-height:76px;font-size:clamp(24px,3.6vh,38px);padding:6px 18px}
.rep button.ok{border-color:var(--ok);background:#0F3323}.rep button.no{opacity:.35}.rep button.bad{border-color:var(--no);animation:shk .4s}
/* ✍️ 拼字 */
.sp1{display:flex;align-items:center;gap:16px}.sp1 .ic{font-size:clamp(80px,12vh,120px)}.sp1 .zh{font-size:clamp(34px,5vh,52px);color:#FFE07A}
.slots{display:flex;gap:8px;flex-wrap:nowrap}.slots span{width:clamp(48px,7vw,74px);height:clamp(64px,9vh,90px);border-radius:14px;border:3px dashed #3F6386;display:flex;align-items:center;justify-content:center;font-size:clamp(38px,6vh,62px);background:#0B1520}
.slots span.fix{border-style:solid;border-color:#FFD54A;color:#FFD54A}.slots span.f{border-style:solid;border-color:#5C82A8;animation:pop .3s}.slots span.cur{border-color:#FFD54A;box-shadow:0 0 12px #FFD54A}
.slots.win span{border-color:var(--ok);color:#7BF0A8}.slots.bad{animation:shk .45s}
.tiles{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.tiles button{width:clamp(64px,8.5vw,90px);height:clamp(64px,8.5vw,90px);border-radius:18px;border:0;background:linear-gradient(#FFE07A,#F2B600);color:#3A2600;font-size:clamp(36px,5.6vh,56px);box-shadow:0 5px 0 #A07600}
.tiles button:disabled{opacity:.2}
/* 第三十二次 第 4 點：母音 紅、不發音 灰 */.slots span.lv,.slots.win span.lv{color:#FF6B6B}.slots span.ls,.slots.win span.ls{color:#8A94A6}.tiles button.lv{color:#C62828}.gls b .lv{color:#FF6B6B}.gls b .ls{color:#8A94A6}.tiles button:active{transform:translateY(3px)}
.bk{min-height:58px;padding:4px 22px;border-radius:16px;background:#1B2633;border:3px solid #4A5A6C;font-size:22px}
/* 🕵️ 短文 */
.pas{width:min(100%,980px);background:#FFF8E6;color:#2A2010;border-radius:22px;padding:12px 20px;font-size:clamp(24px,3.4vh,36px);line-height:1.5;box-shadow:0 8px 20px rgba(0,0,0,.4)}
.pas span{display:block;border-radius:10px;padding:0 8px;transition:background .4s}.pas span.ev{background:#FFD54A;animation:pop .5s}
.pq{font-size:clamp(28px,4.2vh,42px);color:#FFE07A}
/* 🌳 家族樹 */
.tree{display:grid;grid-template-columns:repeat(6,1fr);gap:8px 10px;width:min(100%,900px);position:relative}
.tree button{grid-column:span 2;justify-self:center;width:clamp(120px,15vw,170px);border-radius:22px;border:4px solid #34475C;background:linear-gradient(#F4F8FF,#D9E6F7);padding:6px 0;font-size:clamp(70px,10vh,104px);line-height:1.15}
.tree .r1{grid-column:2/4}.tree .r1b{grid-column:4/6}.tree .r2{grid-column:2/4}.tree .r2b{grid-column:4/6}
.tree .me{grid-column:3/5;justify-self:center;width:clamp(120px,15vw,170px);border-radius:22px;border:4px dashed #FFD54A;padding:6px 0;text-align:center;font-size:clamp(70px,10vh,104px);line-height:1.15;background:#1B2A40}
.tree .me small{display:block;font-size:22px;color:#FFE07A}
.tree .ln{grid-column:1/-1;height:4px;margin:0 22%;background:#4A5E75;border-radius:2px}
.tree button.ok{border-color:var(--ok);box-shadow:0 0 0 6px var(--ok)}.tree button.no{opacity:.35}.tree button.bad{border-color:var(--no);animation:shk .4s}
.tree .nm{display:block;font-size:22px;color:#333;height:0;overflow:hidden}.tree.show .nm{height:auto}
/* 🧩 字庫 */
.bank{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.bank button{min-width:150px;min-height:76px;border-radius:18px;border:0;background:linear-gradient(#7C4DFF,#5A2BD6);box-shadow:0 5px 0 #3A1890;font-size:clamp(28px,4vh,42px);padding:4px 18px}
.bank button.ok{background:linear-gradient(#2BD46A,#128A43);box-shadow:0 5px 0 #0B5A2B}.bank button.no{opacity:.3}.bank button.bad{animation:shk .4s;background:#7A1F2A}
.bankt{font-size:20px;color:#BFD3E6;letter-spacing:.2em}
/* 回饋 */
#crgo{position:fixed;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;background:rgba(5,10,25,.9)}.crgob{text-align:center;color:#fff;border:4px solid #FFD54A;border-radius:28px;padding:28px 40px;background:linear-gradient(#24364D,#13203A)}.crgot{font-size:clamp(34px,5vh,54px);font-weight:900;color:#FFE07A;margin:8px 0}
.xoff{text-align:center;font-size:clamp(18px,2.4vh,24px);color:#9FB3C8;padding:6px;margin:6px 0;border:2px dashed #3F6386;border-radius:16px}
#xq{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(5,10,25,.82)}#xq.on{display:flex}
.xqb{width:min(92vw,720px);border-radius:28px;border:4px solid #FFD54A;background:linear-gradient(#24364D,#13203A);padding:22px 20px;text-align:center;box-shadow:0 20px 60px #000a}
.xqi{font-size:64px}.xqh{font-size:clamp(32px,4.6vh,46px);font-weight:900;color:#FFE07A}.xqt{font-size:clamp(22px,3vh,30px);line-height:1.5;margin:10px 0 16px}.xqt b{color:#7BF0A8}
.xqbtn{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}.xqbtn button{min-height:72px;min-width:240px;border-radius:20px;border:0;font-size:clamp(24px,3vh,30px);font-weight:900;color:#fff}
#xstay{background:linear-gradient(#22C766,#128A43)}#xleave{background:#3A4A66}
.xbw{display:flex;flex-direction:column;gap:8px}.xbw .xb{border-color:#2BD46A;background:linear-gradient(#0E5A2E,#06301A)}
.xb2{min-height:52px;border-radius:16px;border:2px solid #FFD54A88;background:#2A2A3A;color:#FFE07A;font-size:22px;font-weight:800}
.fb{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:40;width:min(96vw,900px);border-radius:24px;padding:12px 18px;text-align:center;display:none;box-shadow:0 10px 30px rgba(0,0,0,.6)}
.fb.on{display:block;animation:fbIn .35s ease-out}
.fb.sm{top:10px;bottom:auto;width:auto;max-width:min(92vw,560px);padding:6px 22px;border-radius:999px;animation:none}.fb.sm .t{font-size:clamp(20px,2.8vh,28px)}
@keyframes fbIn{from{transform:translate(-50%,80px);opacity:0}to{transform:translate(-50%,0);opacity:1}}.fb.ok{background:linear-gradient(#1E9E4F,#0B5A2B);pointer-events:none}.pas span.spl{display:grid;grid-template-columns:auto 1fr;column-gap:.5em}.pas span.spl i{font-style:normal}.fb.no{background:linear-gradient(#5A1420,#2A0810);border:3px solid #FF7A7A}
.fb .t{font-size:clamp(30px,4.6vh,48px)}.fb .you{font-size:clamp(22px,3vh,30px);color:#FFC9C9}.fb .you s{text-decoration-thickness:4px;text-decoration-color:#FF5A5A}
.fb .ans{font-size:clamp(30px,4.6vh,50px);color:#fff;margin:4px 0}.fb .z{font-size:clamp(22px,3vh,30px);color:#FFE07A}
.fb .row{display:flex;gap:12px;justify-content:center;margin-top:8px}.fb button{min-height:60px;padding:4px 26px;border-radius:18px;border:0;font-size:24px;background:#24364D}
.fb button.go{background:linear-gradient(#22C766,#128A43)}.fb button:disabled{opacity:.4}
/* 結束 */
.end{text-align:center}.end .st{font-size:80px}.end .st .dim{opacity:.2}.end .big{font-size:clamp(36px,5.4vh,58px);color:#FFE07A}
.end .note{font-size:clamp(22px,2.8vh,28px);color:#BFD3E6;margin:6px 0}
.wl{text-align:left;width:min(100%,900px);margin:10px auto}.wl .w{background:#151F2E;border:2px solid #2A3B52;border-radius:16px;padding:8px 14px;margin:8px 0;font-size:clamp(20px,2.6vh,26px)}
.wl .w b{color:#7BF0A8}.wl .w button{float:right;min-height:48px;border-radius:12px;border:2px solid #3BD16F;background:#0F3323;padding:2px 14px;font-size:20px}
.nav{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:12px}.nav button{min-height:70px;padding:4px 30px;border-radius:20px;border:0;font-size:clamp(24px,3.2vh,32px);background:#24364D}
/* ── 🏠 25 題 闖關（回家；home.html，2026-10-30 第三十四次 第 1～4 點）── */
#hm25{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(circle at 50% 20%,#24427A,#070A16 70%);overflow:auto}
#hm25[hidden]{display:none}
.hmw{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2.2vh,22px);text-align:center;max-width:900px}
.hmt{font-size:clamp(34px,5.4vh,56px);color:#FFE07A;text-shadow:0 4px 0 #6B4A00}
.hms{font-size:clamp(30px,5vh,52px);color:#fff;background:rgba(255,255,255,.08);border:4px solid #FFE07A;border-radius:24px;padding:clamp(10px,2vh,20px) clamp(16px,3vw,32px);line-height:1.35}
.hmk{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.hmk span{font-size:clamp(20px,2.8vh,28px);background:#14243E;border:3px solid #3E5C88;border-radius:999px;padding:4px 16px;color:#DDEBFF}
.hmb{display:flex;flex-wrap:wrap;gap:16px;justify-content:center}
.hmb button{min-height:clamp(76px,11vh,104px);padding:6px clamp(26px,4vw,48px);border-radius:24px;font-size:clamp(30px,4.6vh,46px);border:4px solid #7BF0A8;background:linear-gradient(#36D27A,#1E9E55);color:#06210F;box-shadow:0 8px 0 #0E5A2E;animation:hmgo 1.6s ease-in-out infinite alternate}
.hmb button.b2{background:linear-gradient(#3A4A66,#243048);border-color:#6F86A6;color:#fff;box-shadow:0 8px 0 #121A28;animation:none;font-size:clamp(24px,3.4vh,34px)}
.hmb small{display:block;font-size:.55em;color:#0A3A1C}
.hmbest{font-size:clamp(22px,3vh,30px);color:#FFE07A}
.hmdue{margin-top:8px;font-size:clamp(26px,3.6vh,36px);color:#fff;background:#3A1420;border:4px solid #FF8A8A;border-radius:18px;padding:6px 18px}.hmdue b{color:#FFE07A}.hmdue.t{background:#14243E;border-color:#7FD4FF;font-size:clamp(22px,3vh,30px)}.hmrv2{margin-top:6px;font-size:clamp(22px,3vh,30px);color:#BFF5D0;background:#0D2A1A;border:3px solid #3BD16F;border-radius:16px;padding:4px 16px}
.hmbo{margin-top:6px;font-size:clamp(20px,2.8vh,26px);color:#FFE9A8}.hmbo b{color:#FFD54A;font-size:1.3em}
.hmrv{display:inline-flex;align-items:center;min-height:56px;margin-top:14px;padding:4px 26px;border-radius:18px;border:3px solid #FFD54A;background:#221B05;color:#FFE9A8;font-size:clamp(20px,2.8vh,26px);font-weight:700;text-decoration:none}
@keyframes hmgo{to{transform:scale(1.05)}}@media (prefers-reduced-motion:reduce){.hmb button{animation:none}}
.nav button.go{background:linear-gradient(#22C766,#128A43);box-shadow:0 6px 0 #0B5A2B}

/* ══ 2026-10-26 第二十七次 6-(5)：答錯 ＝ 綠底 詳細 解說（100% 照「三年級 複習」g3mid）══ */
#wf{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:14px}
#wf.on{display:flex}
#wf .box{width:min(1100px,100%);max-height:100%;overflow:auto;background:linear-gradient(#0E7A3A,#0A5E2D);border:5px solid #7BF0A8;border-radius:28px;padding:clamp(14px,2.4vh,26px) clamp(14px,2.6vw,34px);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.6);animation:fbin2 .35s ease-out}
@keyframes fbin2{from{transform:scale(.85);opacity:0}}
#wf .hd{font-size:clamp(30px,4.6vh,46px);color:#FFE07A;animation:shk .45s}
#wf .yp{margin:8px auto 0;font-size:clamp(20px,2.8vh,28px);color:#FFD6D6;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
#wf .yp s{color:#FFB3B3;text-decoration-thickness:3px}
#wf .ca{margin-top:clamp(8px,1.6vh,16px);font-size:clamp(22px,3vh,30px);color:#C8FFD9}
.gls .gw{cursor:pointer;border-radius:10px}.gls .gw.tap{background:rgba(255,224,122,.35);transform:scale(1.12)}
#wf .gls{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:clamp(6px,1vw,16px) clamp(10px,1.6vw,22px);margin:8px 0}
#wf .gw{display:flex;flex-direction:column;align-items:center;min-width:1.2em;transition:transform .2s}
#wf .gw b{font-size:clamp(38px,7.4vh,76px);line-height:1.12;color:#fff;letter-spacing:.01em}
#wf .gw b u{text-decoration:none;color:#FF5A5A}
#wf .gw i{font-style:normal;font-size:clamp(22px,3.4vh,34px);color:#FFE07A;min-height:1.3em;white-space:nowrap}
#wf .gw.ct{margin-left:calc(-1 * clamp(10px,1.6vw,22px))}
#wf .gls.spk .gw b{animation:spk 1s ease-in-out}
@keyframes spk{40%{transform:scale(1.12);text-shadow:0 0 22px #fff}}
#wf .tr{margin-top:6px;font-size:clamp(24px,3.6vh,36px);color:#fff;background:rgba(0,0,0,.25);border-radius:16px;padding:8px 14px;display:inline-block}
#wf .tip{margin-top:8px;font-size:clamp(22px,3vh,30px);color:#FFF4C2}
#wf .ex{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin:6px 0}
#wf .ex .ic{font-size:clamp(60px,10vh,100px)}#wf .ex .num{font-size:clamp(70px,13vh,130px);background:#fff;color:#111;border-radius:16px;padding:0 .25em;line-height:1.1}
#wf .ex img{height:clamp(110px,20vh,200px);border-radius:16px;border:4px solid #fff}
#wf .ex .pc{width:clamp(130px,17vw,180px);height:clamp(130px,17vw,170px)}#wf .ex .pc .pw{font-size:clamp(70px,10vh,100px)}
#wf .ft{margin-top:clamp(10px,1.8vh,18px);display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap}
#wf .n3{display:flex;gap:10px;font-size:clamp(22px,3vh,30px)}#wf .n3 span{width:1.8em;height:1.8em;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.3);border:3px solid #7BF0A8}
#wf .n3 span.on{background:#FFE07A;color:#3A2A00;border-color:#FFE07A;animation:pop .5s}
#wf .nx{min-height:64px;padding:6px 34px;border-radius:999px;border:0;background:linear-gradient(#FFD54A,#E0A800);color:#2A1C00;box-shadow:0 6px 0 #7A5A00;font-size:clamp(25px,3.4vh,34px)}
#wf .say{min-height:56px;padding:4px 22px;border-radius:999px;border:3px solid #fff;background:transparent;font-size:clamp(20px,2.6vh,26px)}
#wf .box.f1 .gw b{font-size:clamp(32px,5.4vh,58px)}#wf .box.f1 .gw i{font-size:clamp(20px,2.7vh,28px)}#wf .box.f1 .ex img{height:clamp(90px,15vh,150px)}
#wf .box.f2 .gw b{font-size:clamp(28px,4.2vh,46px)}#wf .box.f2 .gw i{font-size:clamp(18px,2.3vh,24px)}#wf .box.f2 .tr{font-size:clamp(20px,2.8vh,28px)}#wf .box.f2 .ex{display:none}
#wf .box.f3 .gw b{font-size:clamp(26px,3.6vh,40px)}#wf .box.f3 .gw i{font-size:clamp(18px,2.1vh,22px)}#wf .box.f3 .tr{font-size:clamp(19px,2.5vh,26px)}
.hear.slow{background:linear-gradient(#26A69A,#00796B);box-shadow:0 6px 0 #004D40}
.hrow{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
.q1p{font-size:clamp(70px,11vh,110px);line-height:1}
/* ⚡ 現場任務（2026-10-27 第三十次）：等 老師 的 畫面 */
#crw{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(6,10,24,.94)}#crw.on{display:flex}.crb{text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;padding:20px}.cri{font-size:clamp(70px,12vh,120px)}.crt{font-size:clamp(30px,5vh,52px);font-weight:900;line-height:1.35}.crt small{font-size:.6em;color:#B8C4D2;font-weight:700}.crbk{display:inline-flex;align-items:center;min-height:64px;padding:0 30px;border-radius:999px;background:linear-gradient(#FFE07A,#E0A800);color:#3A2A00;font-size:clamp(22px,3vh,30px);font-weight:900;text-decoration:none}
body.crm .top .home{display:none}body.crs .hud .qx{display:none}
/* 🕵️ 短文 偵探：第一幕 只 讀 15 秒 ➜ 第二幕 上面 短文、下面 題目 30 秒；答錯 ＝ 原文 那一句 綠底 */
.pas .sp{display:inline-block;min-width:3.6em;color:#8A5A00;font-size:.8em}
.pas span.evg{background:#2BD46A;color:#062;animation:pop .5s}.pas span.evy{background:#FFD54A}
.rd{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}
.rd .rt{font-size:clamp(28px,4.2vh,42px);color:#FFE07A}.rd .rc{font-size:clamp(60px,10vh,100px);color:#fff;line-height:1}
.rd .go{min-height:76px;padding:6px 40px;border-radius:999px;border:0;font-size:clamp(26px,3.6vh,36px);background:linear-gradient(#22C766,#128A43);box-shadow:0 6px 0 #0B5A2B}
.rd .go:disabled{background:#2A3644;box-shadow:none;color:#8FA6BE}
.nx8{min-height:70px;padding:6px 36px;border-radius:999px;border:0;font-size:clamp(25px,3.4vh,34px);background:linear-gradient(#FFD54A,#E0A800);color:#2A1C00;box-shadow:0 6px 0 #7A5A00}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;

const JS = `
${DECX.JS}
${RVX.js}
${require('../score/_actl.js').js}
${require('../g3mid/_duo.js').js}
${require('../g3mid/_okv.js').js}
${require('../g3mid/_earfb.js').js}
${require('../g3mid/_life.js').js}${require('../g3mid/_life.js').data([].concat(D.XB.dc, D.XB2.dc, D.FIN4.XBF.dc), 4)}
${require('../score/_zsp.js').js}
function ZS(s){return window.ZSP?ZSP(s):s}
${require('../score/_wrev.js').js}
${require('../score/_l3.js').js}
${RVX.page({ gr: 'g4', set: 'g4gm_mt-rv', name: '📝 四年級 複習｜🎬 秒懂 動畫 突擊 測驗', R: RVR, RF: RVF, setF: 'g4gm_g4f-rv', nameF: '🏁 四年級 期末｜🎬 秒懂 動畫 突擊 測驗' })}
${NGX.JS}
var NGM=${J(D.NGAME.map(g => ({ id: g.id, ic: g.ic, nm: g.nm, how: NGX.HOW[g.id], t: NGX.T[g.id], sec: 'b' })))},XB2=${J(D.XB2)},XGI2={},XBK='A';${J(D.XORD2)}.forEach(function(x,k){XGI2[x[0]+':'+x[1]]=k});
/* 2026-10-29 第 3、5 件：題庫 B ＝ 新 25／新 50（XBK ＝ 'B'）：6 種 全新 遊戲＋🔓；存 進度、做過 的、最高分、成績 代號 都 分開 */
function XBX(){return XBK==='F'?XBF:XBK==='B'?XB2:XB}function XS(){return XBK==='F'?'f':XBK==='B'?'n':XBK==='H'?'h':''}function XNM(n){return XBK==='F'?'期末 '+n+' 題 闖關':XBK==='H'?n+' 題 闖關':(XBK==='B'?'新 ':'')+n+' 題 挑戰'}function XGX(id,j){return XBK==='F'?XGIF[id+':'+j]:XBK==='B'?XGI2[id+':'+j]:XGI[id+':'+j]}
var LES=${J(D.LES)},DTUT=${J(D.DTUT)},DCG={id:'dc',ic:'🔓',nm:'句子 解碼 任務',how:'👇 把 中文 方塊 拖到 英文 字 的 正下方（也 可以 先 點 方塊、再 點 格子）· 放對 幾個 ＝ 拿 幾成 分數',t:45,sec:'r',B:[]},LVS=null;
var XBF=${J(D.FIN4.XBF)},XGIF={},XFN=${D.FIN4.XORDF.length},GMF=${J(D.FIN4.GMF.map(g => ({ id: g.id, ic: g.ic, nm: g.nm, how: g.how, sec: g.sec, t: g.t })))},LESF=${J(D.FIN4.LESF)},ROOMF=${J(D.FIN4.ROOM)},PETF=${J(D.FIN4.PET)},HALF=${J(D.FIN4.HAL)};${J(D.FIN4.XORDF)}.forEach(function(x,k){XGIF[x[0]+':'+x[1]]=k});   /* 第六十五次：🏁 期末 題庫 F */
var XB=${J(D.XB)},GL=${J(D.GL)},GM=${J(GM)},SEC=${J(D.SEC)},WHO=${J(D.WHO)},JOB=${J(D.JOB)},PAS=${J(D.PAS)},PHOTO=${J(D.PHOTO)},TREE=${J(D.TREE)};
var N=10,R=null,T=[];
function $(s){return document.querySelector(s)}function $$(s){return [].slice.call(document.querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function clr(){if(typeof snStop==='function')snStop();T.forEach(clearTimeout);T=[];cancelAnimationFrame(TM.raf);TM.run=false;FBN++;var w=$('#wf');if(w)w.classList.remove('on')}function later(f,ms){T.push(setTimeout(f,ms))}
var COL={n1:['#1A237E','#7C4DFF'],n2:['#E65100','#FFB300'],n3:['#1B5E20','#76FF03'],n4:['#0277BD','#80D8FF'],n5:['#AD1457','#FF80AB'],n6:['#37474F','#FFD54A'],dc:['#7E57C2','#F5B829'],m1:['#FF7043','#E91E63'],m2:['#AB47BC','#5E35B1'],m3:['#29B6F6','#1565C0'],m4:['#66BB6A','#2E7D32'],m5:['#EF5350','#B71C1C'],m6:['#26C6DA','#00838F'],
  m8:['#8D6E63','#4E342E'],m9:['#9CCC65','#33691E'],m11:['#FFCA28','#F57F17'],m7:['#FFA726','#E65100'],m10:['#7E57C2','#311B92'],m12:['#EC407A','#880E4F']};
/* 發音（2026-10-26 第二十七次 第 6 點，照「三年級 複習」g3mid）：先用 預錄 語音檔，沒有 才用 瀏覽器 語音
   單字（字首音 氣球、聲音 雙胞胎、數字、拼字）＝ 男聲 慢（audio/m1，ENAUDM）、〔🐢 慢慢 唸〕＝ 更慢（audio/m2，ENAUDSL）；
   句子（答錯頁、短文 偵探）＝ 0.85（audio/s，ENAUDF；'m' ＝ 男聲）；沒有 的 用 原本 的（audio，ENAUD）。
   唸 到 一半 被 新的 唸 打斷：被 打斷 的 那一件「唸完 要 做 的 事」交給 新的 唸（PD），不會 卡住（g3mid 第二十六次 1-7） */
var AU=null,ST=null,SID=0,PD=null;
function akey(s){return String(s).replace(/[’]/g,"'").replace(/[=＝≠➜→⇒…＿_　]+/g,' ').replace(/\\s+/g,' ').trim().toLowerCase()}
function stopSay(){if(typeof decStop==='function')decStop();PD=null;SID++;clearTimeout(ST);if(AU){try{AU.pause()}catch(e){}AU=null}try{speechSynthesis.cancel()}catch(e){}}
function aud(t,v){if(v==='S')return '../phonics/au/s_'+t+'.mp3';var k=akey(t),X,f;if(v==='L')return 'audio/lab/'+t+'.mp3';if(v==='M1'||v==='M2'){X=window[v==='M1'?'ENAUDM':'ENAUDSL']||{};f=X[k];if(f)return 'audio/'+(v==='M1'?'m1/':'m2/')+f[0]}
  X=window.ENAUDF||{};f=X[(v==='m'?'m:':'')+k]||X[k];if(f)return 'audio/s/'+f[0];X=window.ENAUD||{};f=X[k];return f?'audio/'+f[0]:''}
/* 2026-11-03 第四十一次 第 4 點（31124、40204 回家 25 題 做到 一半 當掉）：平板 擋掉 聲音（play() 被拒、語音 引擎 不出聲 也 不 回 onend、網路 慢 檔案 卡住）
   ＝ 以前 一直 等「唸完」➜ 下一題 永遠 不來。現在 每一次 唸 都 有 看門狗：檔案 長度＋2.5 秒、沒有 長度 ＝ 照 字數 估，時間 到 一定 往下 走 */
function say1(t,v,done){var my=SID,f=aud(t,v),ok=false,wd=0,fin=function(){if(ok)return;ok=true;clearTimeout(wd);if(my===SID&&done)done()},
  dog=function(ms){clearTimeout(wd);wd=setTimeout(function(){if(my===SID&&AU===a){try{a.pause()}catch(e){}}fin()},ms)},a=null,est=Math.max(2500,String(t).length*110+1800),bk=function(){if(my!==SID||ok)return;if(v==='S'){fin();return}tts(t,fin,dog)};   /* S ＝ 單獨 的 聲音（字首音 答錯頁）：檔 壞了 就 跳過，不 用 電腦 語音 唸 字母 名字 */
 if(f){a=AU=new Audio(f);a.onended=fin;a.onerror=bk;a.onloadedmetadata=function(){if(a.duration>0&&isFinite(a.duration))dog(a.duration*1000/(a.playbackRate||1)+2500)};dog(est+4000);
  var p=a.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;bk()});return}
 tts(t,fin,dog)}
function tts(t,fin,dog){if(dog)dog(Math.max(2500,String(t).length*110+1800));try{var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.8;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u)}catch(e){setTimeout(fin,800)}}
/* L ＝ [[聲音, 英文], …]；gap ＝ 兩個 之間 停 幾毫秒（聲音 雙胞胎 ＝ 500：老師「唸完 第一個 字 停 0.5 秒」） */
function sayList(L,done,gap){var pv=PD;stopSay();var cb=pv||done?function(){if(pv)pv();if(done)done()}:null;PD=cb;var i=0,my=SID;
  (function nx(){if(my!==SID)return;if(i>=L.length){PD=null;if(cb)cb();return}var x=L[i++];say1(x[1],x[0],function(){ST=setTimeout(nx,x[2]||gap||450)})})()}
/* 2026-12-09 第九十四次：答錯頁（綠底）、錯題 總複習 點 一個 英文 字 ＝ 唸 那 個 字（’s 縮寫 尾巴 ＝ 連 前面 的 字）*/
document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('#wf .gls .gw,#wrvh .gls .gw,#end .gls .gw');if(!g||e.target.closest('button'))return;var b=g.querySelector('b');if(!b)return;
 var w=b.textContent.trim().replace(/[.,!?。？！]+$/,'');if(/^['’]/.test(w)&&g.previousElementSibling&&g.previousElementSibling.querySelector('b'))w=g.previousElementSibling.querySelector('b').textContent.trim().replace(/[.,!?]+$/,'')+w;
 if(!/[A-Za-z]/.test(w))return;sayList([['',w]]);g.classList.add('tap');setTimeout(function(){g.classList.remove('tap')},800)});
function say(t){sayList([['',t]])}
/* 題目 的 聲音：字首音 氣球、數字 ＝ 男聲 慢；聲音 雙胞胎 ＝ 第一個 字 ➜ 停 0.5 秒 ➜ 第二個 字；自動 唸 2 次，唸 的 時候 倒數 停住 */
function qList(q,sl){var v=sl?'M2':'M1';if(q.pair)return [[v,q.pair[0]],[v,q.pair[1]]];if(R.g.id==='m1'||R.g.id==='m5'||R.g.id==='n1'||(R.g.id==='n3'&&!/\\s/.test(q.say)))return [[v,q.say]];return [['',q.say]]}
function sayQ(sl,twice){var q=R.q;if(!q.say)return;var L=qList(q,sl),k=R.k;if(twice){L[L.length-1]=L[L.length-1].concat([1300]);L=L.concat(qList(q,sl))}
  tPause();var b=$(sl?'#hslow':'#hear');if(b)b.classList.add('on');
  sayList(L,function(){if(b)b.classList.remove('on');if(R&&R.k===k&&!R.lock)tGo()},q.pair?500:700)}
/* ── 倒數（可以 暫停：唸 題目、答錯頁 的 時候 不算）── */
var TM={t0:0,used:0,run:false,T:15,raf:0};
function tStart(T){TM.T=T;TM.used=0;TM.t0=performance.now();TM.run=true;tick()}
function tPause(){if(TM.run){TM.used+=(performance.now()-TM.t0)/1000;TM.run=false}}
function tGo(){if(!TM.run&&tLeft()>0){TM.t0=performance.now();TM.run=true;tick()}}
function tLeft(){return Math.max(0,TM.T-TM.used-(TM.run?(performance.now()-TM.t0)/1000:0))}
function tick(){cancelAnimationFrame(TM.raf);if(!R)return;var l=tLeft(),b=$('#bar');if(b)b.style.width=(l/TM.T*100).toFixed(2)+'%';
  if(TM.run&&l<=0){TM.run=false;if(!R.lock)pick(-1);return}if(TM.run)TM.raf=requestAnimationFrame(tick)}
/* ── 大廳 ── */
function best(id){try{return +localStorage.getItem('mt_best_'+id)||0}catch(e){return 0}}
/* 2026-10-27 第三十一次（老師 選 D）：m12 的 solo 拿掉 ➜ LOB ＝ 12 種（大廳、25／50 題 都 抽 陷阱 偵測器）。原 第三十次 2-(4)（老師 選 A）：🪤 陷阱 偵測器（solo）拿出 大廳 ＝「🪤 四年級 複習 0」，只在 ⚡ 現場任務 開；大廳、25／50 題 ＝ 11 種（LOB）*/
var GMA=GM,LOB=GM.filter(function(g){return !g.solo});
/* 💥 打到 魔王：魔王 抖 一下、血 少 一滴；血 沒了 ＝ 魔王 倒下（不出 聲音）*/
function bossHit(){var b=$('#bossfx');if(!b)return;b.innerHTML='<span class="bm">👾</span><span class="bx">💥</span>'+(R.bhp<=0?'<span class="bk">🎉 魔王 倒 了！</span>':'');b.className='on'+(R.bhp<=0?' ko':'');setTimeout(function(){b.className=''},R.bhp<=0?1600:700)}
/* 🏫 全班 合作 進度條（老師 C35 第 1 題 9）：⚡ 現場任務 的 挑戰：每 5 秒 看 一次 全班 答對 幾題（rooms/班/crp），目標 ＝ 加入 的 人 ✕ 題數 ✕ 7 成 */
var COOP=null;
function coopStart(){coopStop();if(!CR||!CR.room||typeof LDB==='undefined'||!LDB.on()||!R||!R.x)return;var x=R.x,bar=$('#coop');
  COOP=LDB.poll('rooms/'+CR.room+'/crp',5000,function(v){var n=0,ok=0;Object.keys(v||{}).forEach(function(k){var o=v[k];if(o&&o.t===CR.t){n++;ok+=+o.okt||+o.ok||0}});if(!n)return;var goal=Math.max(1,Math.round(n*x*.7)),pc=Math.min(100,Math.round(ok/goal*100));
    bar.innerHTML='<span>🏫 全班 合作：答對 <b>'+ok+'</b> ／ 目標 '+goal+' 題</span><span class="cb"><i style="width:'+pc+'%"></i></span>'+(pc>=100?'<span>🎉 達成！</span>':'');bar.classList.add('on')})}
function coopStop(){if(COOP){try{COOP()}catch(e){}COOP=null}var b=$('#coop');if(b){b.classList.remove('on');b.innerHTML=''}}
/* 🔓 句子 解碼 任務 的 轉接（引擎 g3mid/_decode.js）：全對 ＝ pick(0)（已經 唸 過 整句）；有 錯 ＝ pick(1)＋放對 幾成 */
DEC.A={aud:aud,stop:stopSay,pause:tPause,go:tGo,busy:function(){return !R||R.lock},sid:function(){return (typeof SCID!=='undefined'&&SCID)||''},ok:function(){pick(0);var b=document.querySelector('.dcbox');if(b)decFit(b)},bad:function(got,f){R.frac=f;R.dgot=got;R.dgotq=R.q;pick(1,got.join(' '))}};   /* 第四十二次 3-(5)：R.dgot ＝ 每一格 放 了 什麼（答錯頁 紅底 框）*/
/* ══ 2026-10-29 第三十三次 第 4 件：👥 兩人 一台（老師 1-8）：兩個 人 各 打 自己 的 5 碼＋密碼 ➜ 一人 一題 輪流、題目 不一樣 ➜ 成績、錯題 各 記 各 的 ══ */
var DUO=null,DUOM=0,XQUIET=0;
function duoRow(){return DUOI.row(DUOM)}   /* 2026-11-04 第四十四次 第 4-(1) 點：步驟 條 ① 選 幾個 人 ➜ ② 按 開始（g3mid/_duo.js DUOI.row）*/
/* 第四十四次 第 4-(2) 點：一個 人 的 分數（現場任務 ＝ 正確率：自己 答對 ÷ 自己 答了 幾題，跟 老師 看板 一樣）*/
function duoPct(r){var n=r.Q.length,k=0;r.Q.forEach(function(x){k+=x[0]?1:(+x[4]||0)});return {n:n,ok:r.Q.filter(function(x){return x[0]}).length,p:n?Math.round(k/n*1000)/10:0}}
function duoNm(id){id=String(id||'');return id.slice(0,3)+' 班 '+(+id.slice(3))+' 號'}
function duoMsg(h,ms,done){var b=$('#duob');b.innerHTML=h;b.classList.add('on');setTimeout(function(){b.classList.remove('on');if(done)done()},window.__NOGO?50:ms)}
function duoStart(N){var go=function(){var A=SCID;DUOI.login(A,function(){duoMsg('<b>👥 第 2 個 人</b>請 登入（打 自己 的 5 碼＋密碼）',1500,function(){scLogin(function(){SCH.close();var B=SCID;SCID=A;scPut('id_g4',A);scPut('last',A);scBar();
     if(!B||B===A){duoMsg('<b>⚠️ 兩個 人 要 不一樣</b>第 2 個 人 請 打 自己 的 號碼',2200);return}
     duoRun(A,B,N)})})})};   /* 第四十次 4-(2)：先 演 DUOI.login（誰 先 登入、平板 交給 第 2 個 人）*/
 if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();go()});return}go()}
/* 2026-11-01 第三十八次 第 5 點：先 秒懂 說明（g3mid/_duo.js）➜ ☑ 我懂了 ➜ 第 1 次 號碼 小 的 先、第 2 次 號碼 大 的 先 …；〔🔁 再 挑戰 一次〕不用 再 登入 */
function duoQuiet(A,B,go){QUIET.play({who:[A,B].map(function(x){return (+String(x).slice(3))+' 號'}),turn:1,done:go})}   /* 老師 2026-12-29 訊息 143：兩個人都按〔我會用心做到〕才開始 */
function duoRun(A,B,N){var F=DUOI.first(A,B);DUOI.intro(A,B,F,function(){duoQuiet(A,B,function(){XQUIET=1;SCID=A;startX(N);var RA=R;SCID=B;startX(N);var RB=R;XQUIET=0;var c=F===A?0:1;SCID=[A,B][c];R=[RA,RB][c];
   DUO={R:[RA,RB],id:[A,B],cur:c,done:[0,0],rc:[],rv:{}};window.DUOLAST={A:A,B:B,N:N};clr();coopStart();duoMsg('<b class="'+(c?'p2':'p1')+'">👉 請</b>'+duoNm(F)+'（'+F+'）作答',1300,show)})})}
/* 秒懂 動畫 看完：突擊 測驗 答了 單數 題 ＝ 下一題 換 另一個 人 */
function duoAfterRv(){if(!DUO||DUO.done[1-DUO.cur])return false;duoTo(1-DUO.cur);return true}
function duoTo(o){DUO.cur=o;R=DUO.R[o];SCID=DUO.id[o];duoMsg('<b class="'+(o?'p2':'p1')+'">👉 請</b>'+duoNm(DUO.id[o])+'（'+DUO.id[o]+'）作答',1300,function(){if(R.shownK===R.k)R.k++;if(R.k>=R.idx.length){fin();return}show()})}
function duoSw(){var o=1-DUO.cur;if(DUO.done[o])return false;duoTo(o);return true}
function duoEnd1(){var c=DUO.cur;DUO.done[c]=1;DUO.rc[c]=rec1();var o=1-c;if(!DUO.done[o]){duoTo(o);return}
  var D=DUO;DUO=null;SCID=D.id[0];stopSay();
  $('#app').innerHTML='<div class="end"><div class="big xsc">👥 兩個人 輪流：📝 '+XNM(D.R[0].x)+'</div><div class="duoe">'+[0,1].map(function(k){var r=D.R[k],ok=0;r.Q.forEach(function(x){ok+=x[0]});
    var lv=CR&&CR.cfg,P=duoPct(r),P2=duoPct(D.R[1-k]),sc=lv?P.p:Math.min(100,Math.round(r.sc*10)/10),w=lv?P.p>P2.p:r.sc>D.R[1-k].sc;return '<div class="'+(k?'p2':'p1')+(w?' win':'')+'">'+(w?'<span class="cr">🏆</span>':'')+'<b>👤 '+duoNm(D.id[k])+'</b><span class="big">'+sc+' 分 ／ 100</span>'+
      (lv?DUOI.tallyR(D.id[k],k?'p2':'p1',r.Q,P.p):'<span>答對 '+ok+' ／ '+r.x+'</span>')+'<small>'+(D.rc[k]?'📝 記進 成績 了':'⚠️ 沒有 記 成績')+'</small></div>'}).join('')+'</div>'+
    '<div class="dsts" id="dsts"></div><div class="nav"><button id="duore">🔁 再 挑戰 一次</button><button data-x="hub">🎮 回 大廳</button></div></div>';window.scrollTo(0,0);DUOI.status($('#dsts'),D.id);
  /* 第一百二十四次：兩個 人 的 錯題 一起 聽，每 一題 3 次 才能〔🔁 再 挑戰 一次〕*/
  var LW=[];[0,1].forEach(function(k){var r=D.R[k];r.Q.forEach(function(x,j){if(x[0]||!r.gs||!r.gs[j])return;var q=r.gs[j].B[r.idx[j]];if(!q||!(q.fs||q.fe))return;LW.push({html:'<span class="'+(k?'p2':'p1')+'">👤 '+duoNm(D.id[k])+'</span>　✅ <b>'+esc(q.fe||'')+'</b>',ms:12000,say:function(d){sayList(q.fs&&q.fs.length?q.fs:[['',q.fe]],d)}})})});
  if(LW.length){var lh=document.createElement('div');lh.className='l3box';$('#app .end').insertBefore(lh,$('#dsts'));L3.run({host:lh,items:LW,lock:[$('#duore')],noteBefore:$('#app .end .nav'),stop:stopSay})}}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#duore')&&window.DUOLAST){var L=DUOLAST;SCID=L.A;duoRun(L.A,L.B,L.N)}});
function hub(){if(CR&&CR.cfg&&CR.cfg.m==='sync')return;decClose();coopStop();if(R&&!R.crs&&!R.x&&!R.sent&&R.Q&&R.Q.length>=6)rec1();else if(R&&!R.crs&&!R.sent)recPart();clr();stopSay();R=null;window.scrollTo(0,0);var GM=CR&&CR.cfg?GMA.filter(function(g){return (CR.cfg.gs||[]).indexOf(g.id)>=0}):LOB;
  var h='<div class="top"><h1>'+(CR&&CR.cfg?crName():'📝 四年級 複習')+'</h1><span class="sub">'+GM.length+' 種 遊戲'+(CR?'':'：聽力、閱讀、寫寫看')+'</span><a class="home" href="../index.html">🏠 總首頁</a></div>';
  ['lis','read','write'].forEach(function(s){h+='<div class="sec">'+SEC[s][0]+' '+SEC[s][1]+'<small>'+GM.filter(function(g){return g.sec===s}).length+' 種</small></div><div class="grid">'+
    GM.filter(function(g){return g.sec===s}).map(function(g){var c=COL[g.id],b=best(g.id);return '<button class="gc" data-g="'+g.id+'"><span class="bd" style="--c1:'+c[0]+';--c2:'+c[1]+'">'+g.ic+'</span><span><b>'+g.nm+'</b><small>'+g.how+'</small>'+(b?'<span class="best">🏆 最高 '+b.toLocaleString()+' 分</span>':'')+'</span></button>'}).join('')+'</div>'});
  /* 2026-10-27 第三十二次 3-(3)（老師 A）：📝 25／50 題 只 在 英文課〔⚡ 現場任務〕開（平常 ＝ 一行 說明；老師 開了 x25／x50 ＝ 只 有 那一顆、沒有 遊戲 格子）*/
  var xm=CR&&CR.cfg&&/^([xnf])(\\d+)$/.exec(CR.cfg.set||'');
  if(xm){$('#app').innerHTML='<div class="top"><h1>'+crName()+'</h1></div>'+duoRow()+xrow().replace(/<div class="xbw">[\\s\\S]*?<\\/div>|<button class="xb"[\\s\\S]*?<\\/button>/g,function(b){return b.indexOf('"'+xm[2]+'"')>=0&&b.indexOf('data-bk="'+(xm[1]==='n'?'B':xm[1]==='f'?'F':'A')+'"')>=0?b:''});return}
  $('#app').innerHTML=CR?h:h.replace('</div>','</div><div class="xoff">📝 25 題／50 題 挑戰：英文課 老師 在〔⚡ 現場任務〕開</div>')}
/* 2026-10-26 第二十八次 第 3、4 點：大廳 最上面〔📝 25 題〕〔📝 50 題〕＝ 12 關 連著 玩（每題 4／2 分）*/
function xrow(){var k0=XBK,h='<div class="xrow">'+[[25,'A'],[50,'A'],[25,'B'],[50,'B'],[25,'F']].map(function(a){XBK=a[1];var n=a[0],bk=' data-bk="'+a[1]+'"',b=best('x'+XS()+n),v=xLoad(n),nm=XNM(n);if(!v)xRemote(n,a[1],xRemoteRe);if(v)return '<div class="xbw"><button class="xb xr" data-xr="'+n+'"'+bk+'><b>▶ 繼續 '+nm+'</b><small>已經 做到 第 '+v.Q.length+' ／ '+n+' 題 · 從 第 '+(v.Q.length+1)+' 題 接著 做</small></button><button class="xb2" data-xn="'+n+'"'+bk+'>🔄 重新 開始</button></div>';return '<button class="xb" data-xn="'+n+'"'+bk+'><b>📝 '+nm+'</b><small>'+((a[1]==='F'?GMF:a[1]==='B'?NGM:LOB).length+1)+' 關 連著 玩 · 每題 '+(100/n)+' 分 · 滿分 100</small>'+(b?'<span class="best">🏆 最高 '+b+' 分</span>':'')+'</button>'}).join('')+'</div>';XBK=k0;return h}
var XGI={};${J(D.XORD)}.forEach(function(x,k){XGI[x[0]+':'+x[1]]=k});function XG(id,j){return XGI[id+':'+j]}var XN=${D.XORD.length},XB2N=${D.XORD2.length};   /* 2026-10-28：挑戰 題庫 的 第幾題 ＝ D.XORD（舊 84 題 順序 不變）*/
/* 抽題：25 ＝ 1 關 3 題、11 關 2 題；50 ＝ 2 關 5 題、10 關 4 題；🔁 類似 ＝ 30%（25 題 8、50 題 15），平均 分 在 各 關；短文 偵探 只 抽 一篇（先 讀 15 秒）*/
/* 2026-11-01 第三十八次 C44 ④ B：⚡ 現場任務 快速 模式（老師 5／8／10 分鐘）＝ 這一班 最常 錯 的 關（cfg.qg）整關 搬 到 最 前面（題目 不變，只 換 順序）；秒懂 動畫 只 演 第 1 關（_rva.js rvaGo 看 R.qk）*/
function xQk(lvOf,arrs){var c=typeof CR!=='undefined'&&CR&&CR.cfg;if(!c||!c.qk)return [lvOf,arrs,0];var qg=c.qg||[],rk=function(lv){var i=qg.indexOf(LVS[lv]&&LVS[lv].id);return i<0?99:i},
  ord=lvOf.map(function(lv,k){return k}).sort(function(a,b){return rk(lvOf[a])-rk(lvOf[b])||a-b});return [ord.map(function(k){return lvOf[k]}),arrs.map(function(A){return ord.map(function(k){return A[k]})}),1]}
function startX(N){var GM=XBK==='F'?GMF:XBK==='B'?NGM:LOB,XB=XBX(),U1=XBK==='F'?3:1,U2=XBK==='F'?4:2;if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();startX(N)});return}
  if(!window.__NORND){var RV=RND.get(rndT(N),typeof SCID!=='undefined'?SCID:'');if(RV.n>=1){startR(N,RV);return}}   /* 第八十三次：同一天／同一場 第 2 次 以後 ＝ 10 題 */
  /* 2026-10-29 第 2 件：第 1 關 ＝ 🔓 句子 解碼 任務（25 題 裡 8 題、50 題 裡 15 題；Unit 1 一半 ➜ Unit 2 一半），其他 12 關 平均 分 剩下 的 */
  DCG.B=XB.dc;LVS=[DCG].concat(GM);var DN=N===25?8:N===50?15:Math.round(N*.3),M=N-DN;
  clr();var n=GM.length,c=GM.map(function(){return Math.floor(M/n)}),s=c.map(function(){return 0}),pick=GM.map(function(){return null}),I=GM.map(function(g,i){return i});
  shuf(I).slice(0,M-c[0]*n).forEach(function(i){c[i]++});var left=XBK==='H'?0:Math.round(N*(XBK==='B'?.5:.3));   /* 新 25／新 50 ＝ 50% 類似 */
  GM.forEach(function(g,i){if(g.id!=='m8')return;var nh=function(q){return !(XBK==='H'&&q.sim)},ks=shuf(Object.keys(PAS).filter(function(k){return XB.m8.some(function(q){return q.pas===k&&nh(q)})})),L=XB.m8.map(function(q,j){return q.pas===ks[0]&&nh(q)&&!q.off?j:-1}).filter(function(j){return j>=0});
    pick[i]=shuf(L).slice(0,c[i]);s[i]=pick[i].filter(function(j){return XB.m8[j].sim}).length;left-=s[i]});
  var SIM=GM.map(function(g){return XB[g.id].map(function(q,j){return q.sim&&!q.off?j:-1}).filter(function(j){return j>=0})}),NEW=GM.map(function(g){return XB[g.id].map(function(q,j){return q.sim||q.off?-1:j}).filter(function(j){return j>=0})}),ord=shuf(I);
  while(left>0){var mv=0;ord.forEach(function(i){if(left>0&&!pick[i]&&s[i]<c[i]&&s[i]<SIM[i].length){s[i]++;left--;mv=1}});if(!mv)break}
  var SEEN=xSeen(),un=function(L,i){L=shuf(L);var id=GM[i].id;return L.filter(function(j){return !SEEN[XGX(id,j)]}).concat(L.filter(function(j){return SEEN[XGX(id,j)]}))};   /* 第三十二次 3-(2)：做過 的 先 不出 */
  var gs=[],idx=[],lvOf=[],d1=Math.ceil(DN/2),dcI=function(u){return XB.dc.map(function(q,j){return q.u===u&&!q.off?j:-1}).filter(function(j){return j>=0})},udc=function(L){L=shuf(L);return L.filter(function(j){return !SEEN[XGX('dc',j)]}).concat(L.filter(function(j){return SEEN[XGX('dc',j)]}))};
  udc(dcI(U1)).slice(0,d1).concat(udc(dcI(U2)).slice(0,DN-d1)).forEach(function(j){gs.push(DCG);idx.push(j);lvOf.push(0)});
  GM.forEach(function(g,i){var X=Object.assign({},g,{B:XB[g.id]}),L=pick[i]||shuf(un(SIM[i],i).slice(0,s[i]).concat(un(NEW[i],i).slice(0,c[i]-s[i])));L.forEach(function(j){gs.push(X);idx.push(j);lvOf.push(i+1)})});c=[DN].concat(c);
  var QK=xQk(lvOf,[gs,idx]);gs=QK[1][0];idx=QK[1][1];lvOf=QK[0];
  R={x:N,bk:XBK,pt:100/N,g:gs[0],gs:gs,idx:idx,lvOf:lvOf,cnt:c,lv:-1,k:0,sc:0,st:0,Q:[],W:[],t0:Date.now(),rd:{},qk:QK[2]};if(XQUIET)return;xDel(N);xSave();coopStart();show()}
/* ══ 2026-10-27 第三十二次 第 3-(1)(2) 點（老師：點〔離開〕就 前功盡棄；每一次 重做 題目 不可以 相同）══
   每 答 一題 自動 存（mt_xs25_5碼）；〔✕ 離開〕先 問；大廳〔▶ 繼續〕從 下一題 接著 做；做完 才 送 成績；做過 的 題目（mt_seen_5碼）先 不出 */
function xKey(n){return 'mt_xs'+n+XS()+'_'+((typeof SCID!=='undefined'&&SCID)||'0')}
function xSave(){if(!R||!R.x||R.crs||DUO)return;try{localStorage.setItem(xKey(R.x),JSON.stringify({rn:R.rn,rt:R.rt,pv:R.pv,pu:R.pu,x:R.x,g:R.gs.map(function(g){return g.id}),idx:R.idx,lvOf:R.lvOf,cnt:R.cnt,sc:R.sc,W:R.W,Q:R.Q,t0:R.t0,t:Date.now()}))}catch(e){}}
function xLoad(n){try{var v=JSON.parse(localStorage.getItem(xKey(n))||'null');if(!v||v.x!==n||!v.Q||v.Q.length>=v.idx.length||Date.now()-v.t>14*864e5||v.g.some(function(id,k){var X=XBX();return !X[id]||!X[id][v.idx[k]]}))return null;return v}catch(e){return null}}
/* 2026-11-03 第四十二次 第 5 點（老師 選「長 的 任務 換 平板 也 可以」）：這台 平板 沒有 存 ＝ 問 伺服器 有沒有 做到 一半 的 進度 ➜ 有 ＝ 存 到 這台、按鈕 變〔▶ 繼續〕*/
function xRemote(n,bk,cb){var XRM=window.XRM||(window.XRM={}),id=(typeof SCID!=='undefined'&&SCID)||'',set=(bk==='F'?'g4gm_g4f-f':'g4gm_mt-'+(bk==='B'?'n':bk==='H'?'h':'x'))+n,k=set+'|'+id;if(!id||typeof scProg!=='function'||XRM[k])return;XRM[k]=1;
  scProg(set,function(b){if(!b)return;var o=XBK;XBK=bk;var ok=false;try{if(!xLoad(n)){localStorage.setItem(xKey(n),b);ok=!!xLoad(n);if(!ok)localStorage.removeItem(xKey(n))}}catch(e){}XBK=o;if(ok&&cb)cb()})}
function xRemoteRe(){if(R&&R.Q&&R.Q.length&&!R.sent)return;if(document.querySelector('.xrow'))hub()}
function xDel(n){try{localStorage.removeItem(xKey(n))}catch(e){}}
function xSeen(){try{var a=JSON.parse(localStorage.getItem('mt_seen'+XS()+'_'+((typeof SCID!=='undefined'&&SCID)||'0'))||'[]'),o={};if(a.length>=(XBK==='F'?XFN:XBK==='B'?XB2N:XN))a=[];a.forEach(function(i){o[i]=1});return o}catch(e){return {}}}
function xSeenAdd(i){try{var k='mt_seen'+XS()+'_'+((typeof SCID!=='undefined'&&SCID)||'0'),a=JSON.parse(localStorage.getItem(k)||'[]');if(a.length>=(XBK==='F'?XFN:XBK==='B'?XB2N:XN))a=[];if(a.indexOf(i)<0)a.push(i);localStorage.setItem(k,JSON.stringify(a))}catch(e){}}
function resumeX(n){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();resumeX(n)});return}var v=xLoad(n);if(!v){startX(n);return}clr();
  var by={},GM=XBK==='F'?GMF:XBK==='B'?NGM:LOB,XB=XBX();GM.forEach(function(g){by[g.id]=Object.assign({},g,{B:XB[g.id]})});DCG.B=XB.dc;by.dc=DCG;LVS=v.cnt.length>GM.length?[DCG].concat(GM):GM;var gs=v.g.map(function(id){return by[id]});
  R={x:v.x,bk:XBK,pt:100/v.idx.length,g:gs[v.Q.length],gs:gs,idx:v.idx,lvOf:v.lvOf,cnt:v.cnt,lv:-1,k:v.Q.length,sc:v.sc,st:0,Q:v.Q,W:v.W||[],t0:v.t0,rd:{},pu:v.pu,rn:v.rn,rt:v.rt,pv:v.pv};show()}
function xAsk(){if(DUO){var D=DUO;DUO=null;SCID=D.id[0];hub();return}xSave();tPause();stopSay();var n=R.Q.length,o=$('#xq');o.querySelector('.xqt').innerHTML='已經 做 了 <b>'+n+'</b> 題，都 <b>存好 了</b>。<br>下次 按〔▶ 繼續 '+XNM(R.x)+'〕，從 第 '+(n+1)+' 題 接著 做。';o.classList.add('on')}
/* 換 關：第 N 關 的 開場（遊戲 名字、怎麼玩）*/
/* 2026-10-29 第 7 件（老師 C35 第 1 題 1＋4＋10）：🎬 每關 開場 小 動畫＋🗺 闖關 地圖（做完 ✔、現在 發光、👾 魔王 關）；每 4 關 ＝ 👾 魔王 關（答對 一題 ＝ 打 魔王 一下）*/
function isBoss(lv){return !!(R&&R.x&&(lv+1)%4===0)}
function lvSplash(done){var g=R.g,L=LVS||LOB,bs=isBoss(R.lv);R.bhp=bs?R.lvOf.filter(function(l){return l===R.lv}).length:0;R.bmax=R.bhp;
  var map=R.x?'<div class="lmap">'+L.map(function(x,i){return (i?'<i class="lpth'+(i<=R.lv?' on':'')+'"></i>':'')+'<span class="lnd'+(i<R.lv?' ok':i===R.lv?' cur':'')+(isBoss(i)?' bs':'')+'">'+(i<R.lv?'✔':isBoss(i)?'👾':x.ic)+'<small>'+(i+1)+'</small></span>'}).join('')+'</div>':'';
  $('#app').innerHTML='<div class="lvs'+(bs?' boss':'')+'">'+map+'<div class="glv">'+(bs?'👾 魔王 關！':'')+'第 '+(R.lv+1)+' 關 ／ '+L.length+'</div><div class="gi">'+(bs?'👾':g.ic)+'</div><div class="gn">'+esc(g.nm)+'</div><div class="gh">'+(bs?'答對 一題 ＝ 打 魔王 一下 💥（魔王 有 '+R.bhp+' 滴 血）':esc(g.how))+'</div></div>';
  if(window.__NOGO){done();return}later(done,2400)}
/* ── 一回 10 題 ── */
function start(id){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();start(id)});return}
  clr();var g=GM.filter(function(x){return x.id===id})[0];var idx=shuf(g.B.map(function(_,i){return i})).slice(0,N);
  /* 🕵️ 短文 偵探（2026-10-26 第二十七次 6-(4)）：一篇 一篇 來：第 1 篇 先 讀 15 秒 ➜ 它 的 題目 ➜ 第 2 篇 先 讀 15 秒 ➜ 它 的 題目 */
  if(id==='m8'){var ks=shuf(Object.keys(PAS));idx=[];ks.forEach(function(k){idx=idx.concat(shuf(g.B.map(function(q,i){return q.pas===k?i:-1}).filter(function(i){return i>=0})))})}
  R={g:g,idx:idx,k:0,sc:0,st:0,Q:[],W:[],t0:Date.now(),rd:{}};show()}
function frame(body){var g=R.g,c=COL[g.id];
  $('#app').innerHTML='<div class="hud"><span class="nm"><span class="bd" style="display:inline-flex;width:46px;height:46px;border-radius:14px;align-items:center;justify-content:center;font-size:28px;background:linear-gradient(135deg,'+c[0]+','+c[1]+')">'+g.ic+'</span>'+(R.x?'第 '+(R.lv+1)+' 關 · ':'')+g.nm+(DUO?'<span class="duot '+(DUO.cur?'p2':'p1')+'">👤 '+duoNm(DUO.id[DUO.cur])+'</span>':'')+'</span>'+
    '<span class="dots">'+(R.x?'<span class="xpg">📝 '+(R.k+1)+' ／ '+R.idx.length+'</span>'+(R.rt&&R.rt[R.k]?RND.tag():''):'')+R.idx.map(function(_,i){if(R.x&&R.lvOf[i]!==R.lv)return '';var x=R.Q[i];return '<i class="'+(x?(x[0]?'ok':'no'):i===R.k?'cur':'')+'"></i>'}).join('')+'</span>'+(R.st>=2?'<span class="flm'+(R.st>=5?' hot':'')+'">🔥 '+R.st+'</span>':'')+(R.bmax?'<span class="bhp">👾 '+'❤'.repeat(Math.max(0,R.bhp))+'<s>'+'🖤'.repeat(Math.max(0,R.bmax-R.bhp))+'</s></span>':'')+'<span class="sc">⭐ '+R.sc.toLocaleString()+'</span>'+(DUO?'<span class="vs"><b class="p1">'+Math.round(DUO.R[0].sc*10)/10+'</b> 🆚 <b class="p2">'+Math.round(DUO.R[1].sc*10)/10+'</b></span>':'')+'<button class="qx" data-x="hub">✕ 離開</button></div>'+
    '<div class="tm"><i id="bar"></i></div><div class="how">'+g.how+'</div><div class="stage" id="stage">'+body+'</div><div id="fb" class="fb"></div>'}
function show(){if(R.x){R.g=R.gs[R.k];var lv=R.lvOf[R.k];if(lv!==R.lv){R.lv=lv;rvaGo(R.g.id,function(){lvSplash(show)});return}   /* 2026-10-31 第三十六次 第 1 點：每 換 一關 先 演 秒懂 複習 動畫 */}R.shownK=R.k;var g=R.g,q=g.B[R.idx[R.k]];R.q=q;R.clickW=null;R.qi=R.idx[R.k];R.lock=false;R.ts=Date.now();
  R.ord=shuf(q.o.map(function(_,i){return i}));var id=g.id,h='';
  if(id==='m8'&&!R.rd[q.pas]){readScene(q);return}
  if(id==='dc'&&q.u!==R.dcu&&(R.rn>1||CR&&CR.cfg&&!window.__RVLIVE))R.dcu=q.u;   /* 第八十三次：第 2 次 以後 不 演 */   /* 2026-11-02 第四十次 第 4-(5) 點：⚡ 現場任務 不 演 解碼 教學、解碼 秘笈 */
  if(id==='dc'&&q.u!==R.dcu){var tut=R.dcu==null;R.dcu=q.u;$('#app').innerHTML='';var les=function(){decLesson((R.bk==='F'?LESF:LES[R.bk==='B'?'B':'A'])[q.u],show)};if(tut&&!window.__NOTUT)decTut(DTUT,les);else les();return}   /* 2026-10-30 第 9-(5)：這一場 第一題 解碼 前 ＝ 先 教 怎麼 拖、中英 順序 */   /* 🔓 每一課 第一題 前 ＝ 秒懂 動畫 */
  var HEAR='<button class="hear" id="hear" data-x="hear">🔊 再 聽 一次</button>';
  /* 字首音 氣球、聲音 雙胞胎（老師 6-(1)(2)：聽不清楚）：〔🔊 再 聽 一次〕＋〔🐢 慢慢 唸〕
     2026-10-27 第三十次 2-(3)：字首音 氣球 題目 上面 的 圖 拿掉（只 用 聽 的；答錯頁 的 圖 照舊） */
  if(id==='m1'||id==='m2')HEAR='<div class="hrow"><button class="hear" id="hear" data-x="hear">🔊 再 聽 一次</button><button class="hear slow" id="hslow" data-x="slow">🐢 慢慢 唸</button></div>';
  if(id==='m1')h=HEAR+'<div class="bal">'+R.ord.map(function(i,j){return '<button class="bl1" data-o="'+i+'" style="--bc:'+['#E53935','#1E88E5','#FDD835','#43A047'][j]+'"><span class="bb"></span><span class="bs"></span><b>'+q.o[i]+'</b></button>'}).join('')+'</div>';
  else if(id==='m2')h=HEAR+'<div class="pics"><div class="pc sm"><span class="pw">🔈</span><span class="pj">1</span></div><div class="pc sm"><span class="pw">🔈</span><span class="pj">2</span></div></div>'+opts([0,1].map(function(i){return i}),'');
  else if(id==='m3')h=HEAR+'<div class="pics">'+R.ord.map(function(i){return pic(q.o[i],'data-o="'+i+'"')}).join('')+'</div>';
  else if(id==='m4')h=HEAR+'<div class="ph">'+R.ord.map(function(i){return '<button data-o="'+i+'"><img src="img/'+q.o[i]+'.jpg" alt=""></button>'}).join('')+'</div>';
  else if(id==='m5')h=HEAR+'<div class="tg">'+R.ord.map(function(i){return '<button data-o="'+i+'"><b>'+q.o[i]+'</b></button>'}).join('')+'</div>';
  else if(id==='m6')h='<div class="chat" id="chat">'+(q.chat==='A'?'<div class="bub a"><span class="who">A</span>'+esc(q.line)+'</div><div class="bub b q"><span class="who">B</span>？</div>':'<div class="bub a q"><span class="who">A</span>？</div><div class="bub b"><span class="who">B</span>'+esc(q.line)+'</div>')+'</div>'+
    '<div class="rep">'+R.ord.map(function(i){return '<button data-o="'+i+'">'+esc(q.o[i])+'</button>'}).join('')+'</div>';
  else if(id==='m8')h=pasHTML(q.pas)+'<div class="pq">'+esc(q.q.replace(/^📖 /,''))+'</div>'+opts(R.ord,'n3')+'<div id="nx8w"></div>';
  else if(id==='m9')h='<div class="qline">'+esc(q.line)+'</div><div class="tree" id="tree">'+tbtn('grandpa','r1')+tbtn('grandma','r1b')+'<div class="ln"></div>'+tbtn('dad','r2')+tbtn('mom','r2b')+'<div class="ln"></div>'+
    tbtn('brother','')+'<div class="me">🙋<small>me</small></div>'+tbtn('sister','')+'</div>';
  else if(id==='m11')h='<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center">'+pic(q.pic,'')+'<div class="bub a" style="max-width:none">'+esc(q.line)+'</div></div>'+opts(R.ord,'');
  else if(id==='m7'){R.pk=[];var w=q.spell,mid=w.slice(1,-1).split(''),ex=shuf('bcdfghklmnprstvwy'.split('').filter(function(c){return w.indexOf(c)<0})).slice(0,2);R.tiles=shuf(mid.concat(ex));
    h='<div class="sp1"><span class="ic">'+q.ic+'</span></div><div class="slots" id="slots"></div><div class="tiles">'+R.tiles.map(function(c,i){return '<button data-t="'+i+'"'+(/[aeiou]/.test(c)?' class="lv"':'')+'>'+c+'</button>'}).join('')+'</div><button class="bk" data-x="bk">⌫ 退 一個</button>'}
  else if(id==='m10'||id==='m12')h=(q.pic?pic(q.pic,''):'')+'<div class="qline">'+blank(q.blank)+'</div>'+(id==='m10'?'<div class="bankt">Word Bank</div><div class="bank">'+R.ord.map(function(i){return '<button data-o="'+i+'">'+esc(q.o[i])+'</button>'}).join('')+'</div>':opts(R.ord,'n3'));
  if(id==='dc')h='<div class="dcu">'+(q.ul?(/^Lesson/.test(q.ul)?'📘 ':'')+q.ul:'📘 Unit '+q.u)+'</div><div id="dcst"></div>';R.frac=0;if(NG[id])h=ngShow(id,q);
  frame(h);if(id==='m7')drawSp();if(id==='dc')decRender(q,$('#dcst'));if(NG[id])ngAfter(id);
  tStart(g.t);if(q.say){tPause();later(function(){sayQ(0,id==='m1'||id==='m2'||id==='m5'||id==='n1'||(id==='n3'&&!/\\s/.test(q.say)))},450)}}
/* 短文：一行 一句（對話 ＝ 前面 寫 誰 說 的） */
function pasHTML(k){var P=PAS[k];return '<div class="pas" id="pas">'+P.t.map(function(t,i){return '<span data-ev="'+i+'"'+(P.sp?' class="spl"':'')+'>'+(P.sp?'<b class="sp">'+esc(P.sp[i])+':</b><i>'+esc(t)+'</i>':esc(t))+'</span>'}).join('')+'</div>'}
/* 第一幕：只 有 短文，15 秒 先 讀（2026-10-27 第三十二次 2-(1)A 老師：20 ➜ 15 秒）；讀完 才 解鎖〔▶ 開始 回答〕（不算 在 每題 30 秒 裡） */
function readScene(q){var n=Object.keys(R.rd).length+1,c=window.__RD||15,k=R.k;   /* window.__RD ＝ 量測 用（縮短）*/
  frame('<div class="rd"><div class="rt">📖 第 '+n+' 篇：先 仔細 讀 '+c+' 秒</div>'+pasHTML(q.pas)+'<div class="rc" id="rc">'+c+'</div><button class="go" id="rdgo" data-x="rdgo" disabled>🔒 讀完 才 能 開始</button></div>');
  var b=$('#bar');if(b)b.style.width='100%';
  (function cd(){if(!R||R.k!==k||R.rd[q.pas])return;if(c<=0){var g=$('#rdgo');g.disabled=false;g.textContent='▶ 開始 回答（第 '+(R.k+1)+' 題）';$('#rc').textContent='✔';return}
    $('#rc').textContent=c;if(b)b.style.width=(c/(window.__RD||15)*100)+'%';c--;later(cd,1000)})()}
function opts(ord,cls){var q=R.q,isM2=R.g.id==='m2';var o=isM2?[0,1].map(function(_,j){return q.o.indexOf(j===0?'⭕ Same':'❌ Different')}):ord;
  return '<div class="opts '+(cls||'')+(o.length===2?'':'')+'">'+o.map(function(i,j){return '<button class="o c'+(isM2?(j?0:3):j)+'" data-o="'+i+'">'+esc(q.o[i])+(isM2?'<i class="sdz">'+(j?'不一樣':'一樣')+'</i>':'')+'</button>'}).join('')+'</div>'}
function picF(p){var s=String(p);if(/^h:/.test(s))return {w:HALF[s.slice(2)],j:null};var m=/^(\\w+)([@#])(\\w+)$/.exec(s);if(m)return {w:WHO[m[1]],j:m[2]==='@'?ROOMF[m[3]]:PETF[m[3]]};return null}   /* 第六十五次：誰@房間、誰#寵物、h:萬聖節 */
/* 老師 2026-12-30 訊息 168：職業的圖一看就懂（jobpic/，分男生、女生）；左上角是家人，下面小小的中文 */
function pjH(a,w,j){if(!j)return '<span class="pw">'+w[0]+'</span>';return '<img class="pji" src="../jobpic/'+a[1]+'_'+(/^(mom|sister|grandma)$/.test(a[0])?'f':'m')+'.webp" alt=""><span class="pjw">'+w[0]+'</span><span class="pjz">'+esc(w[1]+'・'+j[1])+'</span>'}
function pic(p,attr){var F=picF(p);if(F)return '<button class="pc" '+attr+' aria-label="'+esc(F.w[1]+(F.j?' '+F.j[1]:''))+'"><span class="pw">'+F.w[0]+'</span>'+(F.j?'<span class="pj">'+F.j[0]+'</span>':'')+'</button>';var a=String(p).split('|'),w=WHO[a[0]],j=a[1]?JOB[a[1]]:null;return '<button class="pc'+(j?' pjb':'')+'" '+attr+' aria-label="'+esc(w[1]+(j?' '+j[1]:''))+'">'+pjH(a,w,j)+'</button>'}
function tbtn(w,c){var i=R.q.o.indexOf(w);return '<button class="'+c+'" data-o="'+(i<0?3:i)+'" data-w="'+w+'">'+WHO[w][0]+'</button>'}   /* 2026-10-26 第二十九次：選項 不 寫 中文（家族樹 只 有 人 的 圖）*/
function blank(s){return esc(s).replace('___','<span class="bl" id="bl">&nbsp;</span>')}
/* 這一個 位置 的 字母 顏色：放對 ＝ 照 q.lc（母音 紅、不發音 灰）；放錯 ＝ 母音 紅 */
function lcC(v,i){var q=R.q,c=v&&v===q.spell[i]&&q.lc?q.lc[i]:/[aeiou]/.test(v||'')?'v':'-';return c==='v'?' lv':c==='s'?' ls':''}
function lcW(w,lc){return w.split('').map(function(c,i){var k=lc?lc[i]:/[aeiou]/.test(c)?'v':'-';return k==='-'?esc(c):'<span class="'+(k==='v'?'lv':'ls')+'">'+esc(c)+'</span>'}).join('')}
function drawSp(){var w=R.q.spell,n=w.length,h='';for(var i=0;i<n;i++){var f=i===0||i===n-1,k=i-1,v=f?w[i]:(R.pk[k]!=null?R.tiles[R.pk[k]]:'');
    h+='<span class="'+(f?'fix':v?'f':'')+(!f&&k===R.pk.length?' cur':'')+lcC(v,i)+'">'+v+'</span>'}$('#slots').innerHTML=h;
  $$('.tiles button').forEach(function(b){b.disabled=R.pk.indexOf(+b.getAttribute('data-t'))>=0||R.lock})}

/* 答 一題：i ＝ 選了 原本 的 第幾個（0 ＝ 正解；-1 ＝ 時間 到） */
function pick(i,you){if(!R||R.lock)return;R.lock=true;var id0=R.g.id,q=R.q,ms=Date.now()-R.ts,ok=i===0,left=i<0?0:tLeft()/TM.T;   /* 剩下 ＝ 倒數 的（唸 題目 的 時間 不算） */
  R.Q.push([ok?1:0,i,Math.round(ms/100)/10,i>=0&&ms<1000?1:0,ok?Math.round(left*1000)/1000:id0==='dc'?Math.round((R.frac||0)*1000)/1000:0,R.x?XGX(R.g.id,R.qi):R.qi]);   /* 🔓 解碼 任務 答錯 ＝ 第 5 格 放 放對 幾成 */
  if(!ok&&id0==='dc'&&R.dgot&&R.dgotq===q){var bd=decBad(q,R.dgot);if(bd.length)R.Q[R.Q.length-1].push('~'+bd.slice(0,12).join('.'))}   /* 第四十四次 第 1-(2) 點：第 7 格 ＝ 放錯 的 是 哪幾個 英文 字 */crProg(ok);if(R.x&&!R.crs){xSeenAdd(XGX(R.g.id,R.qi));setTimeout(xSave,0)}if(R.Q.length%5===0)setTimeout(recPart,0);   /* 25／50 題：題庫 ＝ 挑戰 題庫（12 種 接起來）；crProg ＝ ⚡ 現場任務 自己 答 的 進度 */
  tPause();stopSay();
  var id=R.g.id;
  $$('#stage [data-o]').forEach(function(b){var k=+b.getAttribute('data-o'),w=b.getAttribute('data-w');if(w)k=w===q.o[0]?0:w===R.clickW?i:-9;b.disabled=true;if(k===0)b.classList.add('ok');else if(k===i){b.classList.add('bad');if(id==='m1')b.classList.add('pop')}else b.classList.add('no')});
  if(id==='m1'&&ok){var bb=$('#stage [data-o="0"]');if(bb)bb.classList.add('pop')}
  if(id==='m8')[].concat(q.ev).forEach(function(v){var e=$('#pas [data-ev="'+v+'"]');if(e)e.classList.add(ok?'evy':'evg')});
  if(id==='m9'||(id==='n6'&&q.tree)){var t=$('#tree');if(t)t.classList.add('show')}
  if((id==='m10'||id==='m12')&&$('#bl'))$('#bl').innerHTML=esc(q.o[0]);
  if(id==='m6'){var qb=$('#chat .q');if(qb){qb.classList.remove('q');qb.classList.add('fly');qb.innerHTML='<span class="who">'+(q.chat==='A'?'B':'A')+'</span>'+esc(q.o[0])}}
  if(id==='m7'||id==='n5'){$('#slots').classList.add(ok?'win':'bad');if(!ok)$('#slots').innerHTML=q.spell.split('').map(function(c,i){return '<span class="f'+lcC(c,i)+'" style="border-color:#2BD46A'+(lcC(c,i)?'':';color:#7BF0A8')+'">'+c+'</span>'}).join('')}
  if(ok&&R.bmax&&R.bhp>0){R.bhp--;bossHit()}
  if(ok&&NG[id])ngOk(id);if(id==='n3')snStop();
  if(ok){R.st++;var s=R.x?R.pt:100+Math.round(900*left)+Math.min(250,50*(R.st-1));R.sc=Math.round((R.sc+s)*10)/10;fb(true,'⭐ 答對！ ＋'+s+(R.x?' 分':'')+(R.st>1?'　🔥 連對 '+R.st:''));
    /* 短文 偵探 答對：不 自己 走，解鎖〔▶ 下一題〕（老師 6-(4)） */
    if(id==='m8'){$('#nx8w').innerHTML='<button class="nx8" data-x="next">▶ 下一題</button>';sayList(q.fs)}else if(id!=='dc'&&q.fe){var k5=R.k;later(function(){if(!R||R.k!==k5)return;var ex=exHTML(q);   /* 2026-11-01 第三十八次 第 8 點：答對 ＝ 獨立 一頁 正確 答案（逐字 中文）＋整句＋唸 一次（唸到 哪 亮到 哪）*/
      OKV.ok((ex?'<div class="ex">'+ex+'</div>':'')+gloss(q.fe,q.gx,id==='m1'||id==='m2')+'<div><span class="tr keepsp">整句：'+esc(ZS(q.fz))+'</span></div>',q.lab||q.fs||[['',q.ae||q.fe]],function(){if(R&&R.k===k5)next()},function(){if(id==='m7'||id==='n5'){var gb=$('#okv .gls b');if(gb)gb.innerHTML=lcW(q.spell,q.lc)}})},900)}else later(next,1500)}   /* 2026-10-30 第三十四次 第 5 點：挑戰 答對 ＝ 唸完 正確 答案 才 下一題 */   /* 第三十二次：A／B 拆開 唸 ＝ 唸完 才 下一題 */
  else{R.st=0;R.W.push(R.qi);if(R.x&&id==='dc'&&R.frac>0)R.sc=Math.round((R.sc+R.pt*R.frac)*10)/10;var yt=i<0?'':you||(q.oz?q.oz[i]:q.o[i]);
    /* 短文 偵探 答錯：原文 那一句 綠底 ➜ 唸 一次 ➜ 獨立 的 秒懂 頁（逐字 中文＋整句 翻譯）再 唸 一次 ➜ 才 解鎖〔下一題〕 */
    if(id==='m8'){var my=FBN;sayList(q.fs,function(){if(my===FBN&&R&&R.q===q)later(function(){miss(i,yt,1)},500)})}else miss(i,yt,2)}}
/* ══ 答錯 ＝ 綠底 詳細 解說（2026-10-26 第二十七次 6-(5)：100% 照「三年級 複習」）：
   ❌ 你的 答案 ➜ ✅ 正確 答案（每一個 英文字 正下方 ＝ 中文）➜ 整句：翻譯 ➜ 自動 唸 3 次（① ② ③，短文 偵探 1 次）➜〔▶ 下一題 3〕3 秒 自己 走 ══ */
var FBN=0;
function toks(s){var r=[],re=/years old|([A-Za-z][A-Za-z\\-]*)(’|')(s|m|re)\\b|[A-Za-z][A-Za-z\\-’']*|\\d+|[.,?!]/g,m;   /* 2026-10-28 第三十三次：原本 單 斜線 的 b、d 在 樣板 字串 裡 被 吃掉（Who’s、She’s 下面 一直 空白、數字 不見）➜ 兩條 斜線 */
  while((m=re.exec(s))){if(m[2]&&m[1].toLowerCase()!=='let')r.push(m[1],"'"+m[3]);else r.push(m[0])}return r}
function zhOf(w,gx){var k=w.replace(/’/g,"'").toLowerCase();if(gx&&gx[k]!==undefined)return gx[k];if(GL[k]!==undefined)return GL[k];if(/^[A-Z][a-z]+$/.test(w))return '（名字）';return ''}
/* 2026-12-03 第七十一次 第 1 點：🏁 期末（XBK 'F'）的 in ＝ 在、a ＝ 一隻／一條／一個、問句 的 Do ＝ 嗎（midterm/_fin_zh.js；期中 不 改）*/
var gxFin=${FZ.gxFin.toString()},pz=${FZ.pz.toString()};
function gloss(s,gx,red1){var T=toks(s),h='',fg=(typeof XBK!=='undefined'&&XBK==='F')?gxFin(s):null;for(var i=0;i<T.length;i++){var w=T[i];if(/^[.,?!]$/.test(w))continue;var fz=fg?pz(T,i,fg):undefined;var p='';while(/^[.,?!]$/.test(T[i+1]||'')){p+=T[++i]}
    var W=esc(w.replace(/'/g,'’'));if(red1)W='<u>'+W.charAt(0)+'</u>'+W.slice(1);
    h+='<span class="gw'+(/^'/.test(w)?' ct':'')+'"><b>'+W+esc(p)+'</b><i>'+esc(fz!==undefined?fz:zhOf(w,gx))+'</i></span>'}return '<div class="gls" id="gls">'+h+'</div>'}
/* 2026-10-28 第三十三次 第 7 點（老師：短文 偵探 答錯 的 講解 每一個 英文 單字 正下方 中文）：題目 填好 正確 答案 也 逐字 中文；名字 後面 的 ’s ＝ 的（Jason’s ＝ Jason 的） */
function glossQ(s){return gloss(s,null,0).replace('id="gls"','id="glq"').replace(/(<b>(?!He<|She<|Who<|What<|That<|It<|Let<)([A-Z][a-z]+)<\\/b><i>（名字）<\\/i><\\/span><span class="gw ct"><b>’s([^<]*)<\\/b><i>)是(<\\/i>)/g,'$1的$4')}
function m8Q(q){var o=q.o[0],t=q.q.replace(/^📖 /,'');return /___/.test(t)?t.replace('___',o):t+' '+o}
function picDiv(p){var F=picF(p);if(F)return '<div class="pc"><span class="pw">'+F.w[0]+'</span>'+(F.j?'<span class="pj">'+F.j[0]+'</span>':'')+'</div>';var a=String(p).split('|'),w=WHO[a[0]],j=a[1]?JOB[a[1]]:null;return '<div class="pc'+(j?' pjb':'')+'">'+pjH(a,w,j)+'</div>'}
function exHTML(q){var id=R.g.id;
  if(id==='n1')return q.ic?'<span class="ic">'+q.ic+'</span>':'';if(id==='n2'||(id==='n6'&&q.tree))return picDiv(q.o[0]);if(id==='n5')return '<span class="ic">'+q.ic+'</span>';
  if(id==='n3')return q.photo?'<img src="img/'+q.o[0]+'.jpg" alt="">':'<span class="num">'+esc(q.o[0])+'</span>';
  if(id==='m1'||id==='m7')return '<span class="ic">'+q.ic+'</span>';if(id==='m5'||(id==='m12'&&!q.ae))return '<span class="num">'+esc(q.o[0])+'</span>';
  if(id==='m3')return picDiv(q.o[0]);if(id==='m11'||q.pic)return q.pic&&q.pic!==1?picDiv(q.pic):'';if(id==='m4')return '<img src="img/'+q.o[0]+'.jpg" alt="">';
  if(id==='m9')return picDiv(q.o[0]);return ''}
/* 2026-12-05 第七十二次 C2：錯題 分析 共用（score/_kw.js）*/
${require('../score/_kw.js').JS}
${require('../score/_round.js').js}
/* 2026-12-09 第八十九次 C 第二部分：錯題 分析 三拍（score/_why3.js；老師 1 甲 2 甲 3 甲）*/
${require('../score/_why3.js').js}
/* 老師 2026-12-29 訊息 143 第 2 點（🔒 永久）：有聽力題 ➜ 開始以前先演「全程安靜」動畫，學生按〔我會用心做到〕才開始（score/_quiet.js）*/
${require('../score/_quiet.js').js}
function w3Pool(){var o=[],seen=[];function walk(x,d){if(d>5||x==null)return;if(typeof x==='string'){o.push(x);return}if(typeof x!=='object'||seen.indexOf(x)>=0)return;seen.push(x);if(Array.isArray(x))x.forEach(function(y){walk(y,d+1)});else for(var k in x)walk(x[k],d+1)}
 try{[XB,XB2,XBF].forEach(function(A){walk(A,0)})}catch(e){}return o}
function w3Make(box,q,id){if(!window.W3||!q.fe)return null;return W3.make(box,{tap:function(w){sayList([['',w]])},zh:function(w){return zhOf(w,q.gx)},gloss:function(s){return gloss(s,q.gx).replace(' id="gls"','')},has:function(s){return !!aud(s,'')},
 say:function(b,s,done,sel){if(b)OKV.say(b,[['',s]],done,450,sel);else sayList([['',s]],done)},stop:stopSay,pool:w3Pool,keys:function(){return Object.keys(window.ENAUDF||{}).concat(Object.keys(window.ENAUD||{}))},right:q.fe,swap:id!=='dc'&&id!=='m8',fit:wFit})}
/* 2026-12-08 第八十三次：第 2 次 以後 ＝ 10 題（score/_round.js）。在家 ＝ 同一天、現場任務 ＝ 同一場（CR.t）；短文 偵探 只 用 一篇（上次 錯 的 那 一篇 優先）*/
function rndT(N){return (XBK==='F'?'g4gm_g4f-f':'g4gm_mt-'+(XBK==='B'?'n':XBK==='H'?'h':'x'))+N+(typeof CR!=='undefined'&&CR&&CR.cfg&&CR.t?'_L'+CR.t:'')}
function startR(N,RV){var GM=XBK==='F'?GMF:XBK==='B'?NGM:LOB,XB=XBX();DCG.B=XB.dc;LVS=[DCG].concat(GM);clr();
 var ok=function(q){return q&&!q.off&&!(XBK==='H'&&q.sim)},wp=null;(RV.w||[]).forEach(function(w){var g=LVS[w[0]];if(!wp&&g&&g.id==='m8'&&XB.m8&&XB.m8[w[1]])wp=XB.m8[w[1]].pas});
 var pas=wp||RND.sh(Object.keys(PAS).filter(function(k){return (XB.m8||[]).some(function(q){return q.pas===k&&ok(q)})}))[0];
 var P=LVS.map(function(g){var B=g.id==='dc'?XB.dc:XB[g.id]||[];return B.map(function(q,j){return ok(q)&&(g.id!=='m8'||q.pas===pas)?j:-1}).filter(function(j){return j>=0})});
 var SEEN=xSeen(),pk=RND.pick(P,RV.w,function(l,k){return !!SEEN[XGX(LVS[l].id,k)]},[2]),by={dc:DCG};GM.forEach(function(g){by[g.id]=Object.assign({},g,{B:XB[g.id]})});
 var gs=pk.map(function(o){return by[LVS[o[0]].id]}),idx=pk.map(function(o){return o[1]}),lvOf=pk.map(function(o){return o[0]}),c=LVS.map(function(g,i){return lvOf.filter(function(l){return l===i}).length}),L=RV.h[RV.h.length-1]||{};
 R={x:N,rn:RV.n+1,pv:L.s,rt:pk.map(function(o){return o[2]}),bk:XBK,pt:100/idx.length,g:gs[0],gs:gs,idx:idx,lvOf:lvOf,cnt:c,lv:-1,k:0,sc:0,st:0,Q:[],W:[],t0:Date.now(),rd:{},qk:0};
 if(typeof CR!=='undefined'&&CR&&CR.pn&&typeof SCID!=='undefined'&&SCID)CR.pn[SCID]={n:0,ok:0};if(XQUIET)return;xDel(N);xSave();coopStart();var my=R;RND.ban(R.rn,R.rt.filter(function(x){return x}).length,function(){if(R===my)show()})}
function rndDone(sc){if(!R||!R.x||DUO)return;var w=[],ok=0;R.Q.forEach(function(x,k){if(x[0])ok++;else w.push([R.lvOf[k],R.idx[k]])});RND.done(rndT(R.x),typeof SCID!=='undefined'?SCID:'',{s:sc,a:xAcc(),ok:ok,n:R.Q.length},w)}
function rndRH(){if(!R||!R.x)return null;return RND.get(rndT(R.x),SCID).h.map(function(h){return {s:+h.a||0,ok:+h.ok||0,n:+h.n||0}})}
/* 2026-12-25 第一百五十次 第 9 點（老師：聽力〔字首音〕的 答錯頁 字 太多、看不出 重點）：m1 字首音 氣球、m2 聲音 雙胞胎、m5 單字 神射手（聽 字 選 字）
   ＝ 只有「你選的 ✖、正確 ✔、那個字」，自己 演 一次（共用 g3mid/_earfb.js）；其他 題型 照舊 */
function efIc(w){var F='';[XB,XB2,XBF].forEach(function(X){(X.m1||[]).forEach(function(q){if(!F&&q.w===w&&q.ic)F=q.ic})});GM.forEach(function(g){if(g.id==='m1')(g.B||[]).forEach(function(q){if(!F&&q.w===w&&q.ic)F=q.ic})});return F}
function efOf(q,id,you,late){var z=function(w){return zhOf(w,q.gx)};
  if(id==='m1')return EFB.one({you:you,ok:q.o[0],w:q.w,zh:z(q.w),ic:q.ic,sl:['M1',q.w],late:late});
  if(id==='m2'&&q.pair){var a=q.pair[0],b=q.pair[1],ia=efIc(a),ib=efIc(b);if(!ia||!ib)ia=ib='';return EFB.two({you:you?(/Same/.test(you)?'same':'diff'):'',same:/Same/.test(q.o[0]),a:{w:a,zh:z(a),ic:ia},b:{w:b,zh:z(b),ic:ib},sl:[['M1',a],['M1',b]],late:late})}
  if(id==='m5'&&!/^\\d/.test(q.o[0]))return EFB.word({you:you,alt:q.o[1],yz:you?z(you):'',w:q.o[0],zh:z(q.o[0]),ic:efIc(q.o[0]),sl:['M1',q.o[0]],late:late});return null}
function miss(i,you,REP){if(REP!==1)REP=RP2()?2:1;var q=R.q,id=R.g.id,my=++FBN,ex=exHTML(q),EF=efOf(q,id,i>=0?you:'',i<0);if(EF)REP=1;tPause();
  var x=$('#wbox');x.className='box'+(EF?' efx':'');x.innerHTML=EF?EF.body+'<div class="ft"><span class="n3" id="n3"><span>1</span></span><button class="say" id="wfs">🔊 再聽</button><span id="nxw"></span></div>':'<div class="hd">'+(i<0?'⏰ 時間到':'❌ 答錯了')+'</div>'+(i>=0&&you?'<div class="yp">你的答案：<s class="ypv">'+esc(you)+'</s></div>':'')+(id==='dc'&&R.x&&R.frac>0?'<div class="yp">✅ 放對 '+Math.round(R.frac*q.t.length)+' ／ '+q.t.length+' 個 ➜ 拿 '+(Math.round(R.pt*R.frac*10)/10)+' 分</div>':'')+
    (id==='m8'?'<div class="ca">📝 題目</div>'+glossQ(m8Q(q)):'')+'<div class="ca">✅ 正確答案'+(id==='m8'?'（短文 裡 的 證據）':'')+'</div>'+(ex?'<div class="ex">'+ex+'</div>':'')+(id==='dc'&&i>=0&&R.dgot&&R.dgotq===q?decGls(q,R.dgot)+'<div><span class="tr keepsp">整句：'+decZhM(q,R.dgot,ZS(q.fz))+'</span></div>':gloss(q.fe,q.gx,id==='m1'||id==='m2')+'<div><span class="tr keepsp">整句：'+esc(ZS(q.fz))+'</span></div>')+(id==='dc'&&window.LIFE?LIFE.strip(q):'')+(q.tip?'<div class="tip">💡 '+esc(q.tip)+'</div>':'')+
    '<div class="ft"><span class="n3" id="n3">'+(REP===1?'<span>1</span>':'<span>1</span><span>2</span>')+'</span><button class="say" id="wfs">🔊 再聽</button>'+(q.fs&&id!=='m8'?RP2BTN():'')+'<span id="nxw"></span></div>';
  if(id==='m7'||id==='n5'){var gb=$('#gls b');if(gb)gb.innerHTML=lcW(q.spell,q.lc)}   /* 第三十二次 第 4 點 */
  $('#wf').classList.add('on');if(!EF)KWM(x.querySelector('.ypv'),x.querySelectorAll('#gls .gw'));wFit();var c=0,WDG=0,T3=0;var W3I=EF?null:w3Make(x,q,id),W3D=0;
  /* 2026-11-04 第四十四次 第 2、3 點：只 唸 兩次＋保險 計時（iPad 卡住 也 一定 接 下去）＋🔓 解碼 第 1 次 先 唸 放錯 的 字（英文 ➜ 中文）➜ 整句 英文 ➜ 整句 中文（g3mid/_decode.js decMissRead）*/
  var dmb=id==='dc'&&i>=0&&R.dgot&&R.dgotq===q?decBad(q,R.dgot):[],dg=R.dgot;
  function one(){clearTimeout(WDG);if(my!==FBN)return;if(c>=REP&&W3I&&!W3D){W3D=1;W3I.run(function(){return my===FBN},function(sk){if(sk)wGo();else one()},$('#nxw'));return}if(c>=REP){var w=$('#nxw');w.innerHTML='<button class="nx" id="wfn">▶ 下一題</button>';
      var n=3,b=$('#wfn');b.textContent='▶ 下一題 '+n;var t=T3=setInterval(function(){if(my!==FBN){clearInterval(t);return}n--;if(n<=0){clearInterval(t);wGo()}else b.textContent='▶ 下一題 '+n},1000);return}
    c++;var rd=c,s=$('#n3').children[c-1];s.classList.add('on');var g=$('#gls');if(g){g.classList.remove('spk');void g.offsetWidth;g.classList.add('spk')}
    var nxt=function(){if(rd!==c||my!==FBN)return;clearTimeout(WDG);setTimeout(one,700)};
    WDG=setTimeout(function(){if(rd===c&&my===FBN){stopSay();one()}},window.__FBWDG||(EF?21000:dmb.length&&c===1?14000+dmb.length*7000:9000+(q.fs||[]).length*7000));
    if(EF)EFB.run(x,function(){return my===FBN&&rd===c},nxt,EF);else if(dmb.length&&c===1)decMissRead($('#wbox'),q,dg,q.fs,ZS(q.fz),function(){return my===FBN&&rd===c},nxt);else OKV.say($('#wbox'),q.fs,nxt,id==='m2'?500:450)}   /* 第三十八次：唸到 哪 個 字 那個 字 亮 */
  var rb=x.querySelector('.rp2');if(rb)rb.onclick=function(){var on=!RP2();RP2(on);rb.classList.toggle('on',on);if(!on)return;if(REP<2){REP=2;var n3=$('#n3');if(n3&&n3.children.length<2)n3.insertAdjacentHTML('beforeend','<span>2</span>')}if(c>=1&&my===FBN&&$('#wfn')){clearInterval(T3);$('#nxw').innerHTML='';one()}};
  if(EF)$('#wfs').onclick=function(e){e.stopPropagation();if($('#wfn')){clearInterval(T3);$('#nxw').innerHTML='';c=0;one()}else EFB.again(x)};   /* 〔🔊 再聽〕＝ 整個 重演 一次 */
  setTimeout(one,500)}
function wFit(){var b=$('#wbox');b.classList.remove('f1','f2','f3');['f1','f2','f3'].forEach(function(c){if(b.scrollHeight>b.clientHeight+2)b.classList.add(c)})}
addEventListener('resize',function(){if($('#wf').classList.contains('on'))wFit()});
function wGo(){FBN++;stopSay();$('#wf').classList.remove('on');next()}
/* 2026-10-27 第三十二次 2-(1)B 老師：短文 偵探 答對 的 綠色 橫幅 太大、蓋住〔▶ 下一題〕➜ 短文 偵探 ＝ 小 一條、放 最上面、1.6 秒 自己 收起來 */
function fb(ok,t,you,ans,z){var e=$('#fb'),sm=ok&&R&&R.g&&R.g.id==='m8';e.className='fb on '+(ok?'ok':'no')+(sm?' sm':'');if(sm)later(function(){if(e.classList.contains('sm'))e.classList.remove('on')},1600);
  e.innerHTML=ok?'<div class="t">'+t+'</div>':'<div class="you">'+you+'</div><div class="ans">✅ '+esc(ans)+'</div>'+(z?'<div class="z">'+esc(z)+'</div>':'')+
    '<div class="row">'+(R.q.ae?'<button data-x="say">🔊 聽</button>':'')+'<button class="go" data-x="next" id="nx" disabled>▶ 下一題</button></div>';
  if(!ok)later(function(){var b=$('#nx');if(b)b.disabled=false},1800)}
function next(){clr();stopSay();if(DUO&&duoSw())return;R.k++;if(R.k>=R.idx.length){fin();return}show()}
/* 結束：星星、答對 幾題、記 成績、錯題 */
function fin(){if(DUO){duoEnd1();return}if(R.crs){crDone();return}if(R.x){finX();return}var n=R.Q.length,ok=0,fast=0;R.Q.forEach(function(x){ok+=x[0];fast+=x[3]});var st=ok>=n-1?3:ok>=n*.6?2:1,rec=n>=6&&fast*2<=n&&rec1();
  try{if(R.sc>best(R.g.id))localStorage.setItem('mt_best_'+R.g.id,R.sc)}catch(e){}
  var g=R.g,h='<div class="end"><div class="st">'+Array(st+1).join('⭐')+'<span class="dim">'+Array(4-st).join('⭐')+'</span></div><div class="big">'+g.ic+' '+g.nm+'：答對 '+ok+' ／ '+n+' 題</div>'+
    '<div class="note">⭐ '+R.sc.toLocaleString()+' 分　'+(rec?'📝 記進 成績 了（練習次數 ＋1）':fast*2>n?'⚠️ 太快 亂按 超過 一半：這一回 不算 成績':(typeof SCID!=='undefined'&&SCID?'📶 沒有 網路：先 存 在 平板':'（沒有 登入：沒有 記 成績）'))+'</div>';
  if(R.W.length)h+='<div class="wl"><div class="note">📌 答錯 的 題目（按〔🔊〕聽）</div>'+R.W.map(function(k){var q=g.B[k];return '<div class="w">'+(q.ae?'<button data-say="'+esc(q.ae)+'">🔊</button>':'')+esc(q.q)+'<br>✅ <b>'+esc(q.oz?q.oz[0]:q.o[0])+'</b>　'+esc(q.z||'')+'</div>'}).join('')+'</div>';
  h+='<div class="nav"><button class="go" data-x="again">🔁 再 玩 一次</button><button data-x="hub">🎮 換 一個 遊戲</button></div>'+(typeof scByeHTML==='function'&&typeof SCID!=='undefined'&&SCID?scByeHTML():'')+'</div>';
  $('#app').innerHTML=h;window.scrollTo(0,0);
  /* 2026-12-17 第一百二十四次：錯題 每 一題 聽 3 次 才能〔🔁 再 玩 一次〕（score/_l3.js）*/
  if(R.W.length){var ws=$('#app').querySelectorAll('.wl .w'),G0=g;L3.run({host:$('#app .wl'),items:R.W.map(function(k,i){var q=G0.B[k];return {el:ws[i],btn:ws[i].querySelector('[data-say]'),ms:12000,say:function(d){sayList(q.fs&&q.fs.length?q.fs:[['',q.ae||q.fe]],d)}}}),lock:[$('#app [data-x="again"]')],noteBefore:$('#app .end .nav'),stop:stopSay})}}
/* 25／50 題 結束：得分 ／ 100、每一關 答對 幾題、答錯 的 題目 */
function finX(){xDel(R.x);var GM=LOB,n=R.Q.length,ok=0,fast=0;R.Q.forEach(function(x){ok+=x[0];fast+=x[3]});var sc=Math.min(100,Math.round(R.sc*10)/10),st=sc>=90?3:sc>=70?2:1,rec=n>=6&&fast*2<=n&&rec1();   /* 🔓 解碼 任務 放對 幾成 拿 幾成 ➜ 分數 ＝ R.sc */
  try{if(!(R.rn>1)&&sc>best('x'+XS()+R.x))localStorage.setItem('mt_best_x'+XS()+R.x,sc)}catch(e){}rndDone(sc);
  var h='<div class="end">'+RND.head(R.rn,R.pv,sc)+'<div class="st">'+Array(st+1).join('⭐')+'<span class="dim">'+Array(4-st).join('⭐')+'</span></div><div class="big xsc">📝 '+XNM(R.x)+'：<b>'+sc+'</b> 分 ／ 100</div><div class="big">答對 '+ok+' ／ '+R.idx.length+'（每題 '+R.pt+' 分）</div>'+(DEC.rr===R&&DEC.sc?'<div class="big">🔓 解碼 積分 <b style="color:#FFD54A">'+DEC.sc+'</b>（速度 ＋ 🔥 連對 ✖2；只 是 遊戲 積分，不 算進 100 分）</div>':'')+
    '<div class="note">'+(rec?'📝 記進 成績 了':fast*2>n?'⚠️ 太快 亂按 超過 一半：這一回 不算 成績':(typeof SCID!=='undefined'&&SCID?'📶 沒有 網路：先 存 在 平板':'（沒有 登入：沒有 記 成績）'))+'</div>'+
    '<table class="xtb"><tr><th>關</th><th>遊戲</th><th>答對</th></tr>'+(LVS||GM).map(function(g,i){var a=0,m=0;R.lvOf.forEach(function(l,k){if(l===i){m++;if(R.Q[k]&&R.Q[k][0])a++}});return '<tr><td>'+(i+1)+'</td><td>'+g.ic+' '+esc(g.nm)+'</td><td class="'+(a===m?'ok':'')+'">'+a+' ／ '+m+'</td></tr>'}).join('')+'</table>';
  /* 2026-10-31 第三十七次 第 10 點：最後 一頁 ＝ 📒 錯題 總複習（score/_wrev.js）：每一題 ＝ 題目＋圖＋正確 答案 逐字 中文＋整句 中文；自動 唸 英文、中文 各 一次；〔🔊〕再聽；全部 聽完 才 解鎖 下面 兩顆 */
  var g0=R.g,W=[];R.Q.forEach(function(x,k){if(x[0])return;var g=R.gs[k],q=g.B[R.idx[k]];R.g=g;var ex=exHTML(q),ef=efOf(q,g.id,x[1]>0?q.o[x[1]]:'',x[1]<0);
    W.push({head:'❌ 第 '+(k+1)+' 題｜'+g.ic+' '+esc(g.nm),
      body:ef?ef.body:(g.id==='m8'?'<div class="ca">📝 題目</div>'+glossQ(m8Q(q)):q.q&&g.id!=='dc'?'<div class="ca">📝 題目：'+esc(q.q)+'</div>':'')+(ex?'<div class="ex">'+ex+'</div>':'')+'<div class="ca">✅ 正確答案</div>'+gloss(q.fe,q.gx,g.id==='m1'||g.id==='m2')+(q.tip?'<div class="tip">💡 '+esc(q.tip)+'</div>':''),
      zh:ef?ef.zhs:q.fz||q.z||'',post:g.id==='m7'||g.id==='n5'?function(c){var gb=c.querySelector('.gls b');if(gb)gb.innerHTML=lcW(q.spell,q.lc)}:null,en:function(d){sayList(ef?ef.sl:q.fs,d)}})});R.g=g0;
  if(!W.length)h+='<div class="big">🎉 全部答對！</div>';
  h+='<div id="wrvh"></div></div>';$('#app').innerHTML=h;window.scrollTo(0,0);
  WREV.run($('#wrvh'),W,'<div class="nav"><button class="go" data-xn="'+R.x+'" data-bk="'+(R.bk||'A')+'" disabled>🔁 再 挑戰 一次</button><button data-x="hub" disabled>🎮 回 大廳</button></div>'+(typeof scByeHTML==='function'&&typeof SCID!=='undefined'&&SCID?scByeHTML():''))}
/* 2026-11-03 第四十二次 第 5 點（老師）：做到 一半 ＝ 立刻 存＋送 給 老師（每 5 題、離開、切到 別的 畫面）；老師看板「任務只完成到第 N 題」；同一次 ＝ 同一個 編號（R.pu）；25／50 題 多 送 進度（換 平板 接著 做）*/
function recTot(){return R?(R.x&&R.rn>1?R.idx.length:(R.x||(R.idx?R.idx.length:0))):0}
function recPart(){try{if(!R||R.sent||R.crs||DUO||!R.Q||!R.Q.length||typeof scLive!=='function'||!scLive()||R.Q.length>=recTot())return;var r=recObj();r.part=recTot();if(R.x){xSave();try{r.prog=localStorage.getItem(xKey(R.x))||''}catch(e){}}scQAdd(r)}catch(e){}}
function recObj(){if(!R.pu)R.pu=SCID+Date.now().toString(36)+Math.random().toString(36).slice(2,6);var u=R.pu;
  var Rr={id:SCID,set:R.x?(R.bk==='F'?'g4gm_g4f-f':'g4gm_mt-'+(R.bk==='B'?'n':R.bk==='H'?'h':'x'))+R.x:'g4gm_mt-'+R.g.id,name:R.x?(R.bk==='F'?'🏁 四年級 期末｜🏁 期末 '+R.x+' 題 闖關':'📝 四年級 複習｜📝 '+XNM(R.x))+(R.rn>1?'・🔁 第 '+R.rn+' 次 10 題':''):'📝 四年級 複習｜'+R.g.ic+' '+R.g.nm,m:'g',qs:R.Q,raw:R.sc,fix:0,mp:0,mw:0,sec:Math.round((Date.now()-R.t0)/1000),src:'school',dev:SCDEV,u:u,t:Date.now()};if(R.x&&CR&&CR.cfg)Rr.lc=1;   /* 第三十八次 第 7 點：現場任務 ＝ 正確率 計分 */
  return Rr}
function rec1(){try{if(typeof scLive!=='function'||!scLive()||R.sent)return false;R.sent=1;var Rr=recObj();if(R.Q.length<recTot()&&!R.fz)Rr.part=recTot();scQAdd(Rr);return true}catch(e){return false}}   /* 現場任務 時間 到（R.fz）＝ 算 做完 */
document.addEventListener('visibilitychange',function(){if(document.hidden)recPart()});addEventListener('pagehide',function(){recPart()});
document.addEventListener('click',function(e){var t=e.target,c=function(s){return t.closest?t.closest(s):null},b;
  if(typeof WREV!=='undefined'&&(c('[data-xn]')||c('[data-x="hub"]')))WREV.stop();   /* 錯題 總複習 還在 唸 ➜ 停 */
  if((b=c('[data-g]'))){start(b.getAttribute('data-g'));return}
  if((b=c('[data-xn]'))){if(CR&&CR.cfg&&DUOI.need())return;XBK=b.getAttribute('data-bk')||XBK;if(DUOM&&CR)duoStart(+b.getAttribute('data-xn'));else startX(+b.getAttribute('data-xn'));return}
  if((b=c('[data-duo]'))){DUOM=+b.getAttribute('data-duo');DUOI.pick(DUOM);return}
  if((b=c('[data-xr]'))){XBK=b.getAttribute('data-bk')||'A';resumeX(+b.getAttribute('data-xr'));return}
  if((b=c('[data-x]'))){var a=b.getAttribute('data-x');if(a==='hub'){if(R&&R.x&&!R.crs&&R.k<R.idx.length&&b.classList.contains('qx'))xAsk();else hub()}else if(a==='xstay'){$('#xq').classList.remove('on');if(R&&!R.lock)tGo()}else if(a==='xleave'){$('#xq').classList.remove('on');hub()}else if(a==='hear')sayQ(0);else if(a==='say')sayList(R.q.lab||[['',R.q.ae]]);else if(a==='next'){if(!b.disabled)next()}
    else if(a==='slow')sayQ(1);else if(a==='ngl')ngMove(-1);else if(a==='ngr')ngMove(1);else if(a==='ngf')ngFire();else if(a==='rdgo'){if(!b.disabled){R.rd[R.q.pas]=1;show()}}
    else if(a==='again')start(R.g.id);else if(a==='bk'&&R&&!R.lock){R.pk.pop();drawSp()}return}
  if((b=c('[data-say]'))){say(b.getAttribute('data-say'));return}
  if(t.id==='wfn'){wGo();return}if(t.id==='wfs'){sayList(R.q.fs,null,R.g.id==='m2'?500:450);return}
  if(!R||R.lock)return;
  if((b=c('#stage [data-o]'))&&NG[R.g.id]){if(R.g.id==='n3'){snGo(+b.getAttribute('data-o'));return}if(ngTap(b))return}
  if((b=c('#stage [data-d]'))){snDir(b.getAttribute('data-d'));return}
  if((b=c('#stage [data-o]'))){var i=+b.getAttribute('data-o');R.clickW=b.getAttribute('data-w');if(i>=0)pick(i,R.clickW?WHO[R.clickW][1]:'');return}
  if((b=c('[data-t]'))){var k=+b.getAttribute('data-t');if(R.pk.indexOf(k)>=0)return;R.pk.push(k);drawSp();var w=R.q.spell;
    if(R.pk.length>=w.length-2){var s=w[0]+R.pk.map(function(x){return R.tiles[x]}).join('')+w.slice(-1);pick(s===w?0:1,s)}}});
/* ══ 2026-10-27 第三十次 2-(2)(4)（老師 選 A「跟 三年級 一樣」）：📝 四年級 複習、🪤 四年級 複習 0 在〔⚡ 現場任務〕開 ══
   只有 網址 ?live=0402（現場任務 平板 自己 帶 過來）才 是 課堂 模式；老師 大螢幕 寫 Firebase rooms/0402/cr ＝ {on, t, set:'mt'|'mt0', gs:[遊戲], m:'self'|'sync', q, deck:[[遊戲,第幾題]…]}
   〔🙋 學生 自己 答〕＝ 大廳 只 剩 老師 選 的 遊戲（沒有 25／50 題、沒有 🏠），一回 10 題；進度 寫 crp/5碼
   〔👥 全班 同步〕＝ 老師 按〔▶ 下一題〕全班 一起 做 同一題；答完 ＝「等 老師」；答案 寫 cra/編號/5碼
   成績：g4gm_mt-遊戲（跟 平常 一樣；m12 ＝「🪤 四年級 複習 0」）➜ 老師看板〔🏫 課堂複習〕大表 */
var CR=null;
function crName(){var m=CR&&CR.cfg&&/^([xnf])(\\d+)$/.exec(CR.cfg.set||'');if(m&&m[1]==='f')return '🏁 四年級 期末 '+m[2]+' 題 闖關';return '📝 四年級 複習'+(m?'｜📝 '+(m[1]==='n'?'新 ':'')+m[2]+' 題 挑戰':'')}   /* 2026-10-27 第三十一次：不再 有「🪤 四年級 複習 0」；第三十二次：25／50 題 */
function crWait(t,extra){var o=$('#crw');if(!t){o.classList.remove('on');return}o.innerHTML='<div class="crb"><div class="cri">⚡</div><div class="crt">'+t+'</div>'+(extra||'')+'</div>';o.classList.add('on')}
/* 2026-10-27 第三十二次（老師：現場任務 試過 完全 失敗，學生 看不到 任務）：學生 如果 已經 在 這一頁（不是 從 ⚡ 現場任務 進來 的），
   登入 以後 每 2 秒 看 一次 自己 班 的 rooms/0班/cr：老師 一 開 ＝ 蓋 一整頁「老師 開了 …！馬上 進去」➜ 自己 換到 ?live=0班（不用 再 掃 QR）*/
function crAuto(){if(/[?&]live=/.test(location.search)||typeof LDB==='undefined'||!LDB.on())return;var room='',stop=null,go=0;
  setInterval(function(){var id=typeof SCID!=='undefined'?String(SCID||''):'';var r=/^\\d{5}$/.test(id)?'0'+id.slice(0,3):'';if(r===room)return;room=r;if(stop){stop();stop=null}if(!r)return;
    stop=LDB.poll('rooms/'+r+'/cr',2000,function(v){if(go||!v||!v.on||Date.now()-(+v.t||0)>4*36e5)return;go=1;var o=document.createElement('div');o.id='crgo';
      o.innerHTML='<div class="crgob"><div style="font-size:clamp(70px,12vh,120px)">📢</div><div class="crgot">老師 開 任務 了！</div><div style="font-size:28px">⏳ 馬上 進去…</div></div>';document.body.appendChild(o);
      setTimeout(function(){location.replace('../'+LVPAGE(v.set,r,v.pk)+'?live='+r)},1400)})},2000)}   /* 第四十六次：成長測驗 ＝ g3mid 那一頁 */
function crInit(){var m=/[?&]live=(\\d{4})/.exec(location.search);if(!m){crAuto();return}window.WRNX='live';CR={room:m[1],t:0,cfg:null,acc:{},n:0,ok:0,q:-9,rd:{}};document.body.classList.add('crm');
  if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();crInit2()});return}crInit2()}
function crInit2(){crWait('⏳ 等 老師 開始…');if(typeof LDB==='undefined'||!LDB.on()){crWait('📶 現場任務 還沒 開（老師 要 先 設定 Firebase）');return}LDB.poll('rooms/'+CR.room+'/cr',900,crOn)}
function crStop(){clr();stopSay();FBN++;$('#wf').classList.remove('on')}
function crOn(v){if(!CR)return;if(v&&v.on&&Date.now()-(+v.t||0)<4*36e5&&LVPAGE(v.set,CR.room,v.pk)!=='midterm/index.html'){location.replace('../'+LVPAGE(v.set,CR.room,v.pk)+'?live='+CR.room);return}   /* 別的任務 ＝ 跳到那一頁（live/_xlive_rt.js LVPAGE）*/XLV.cfg(v);if(!v||!v.on||v.t!==CR.t)QUIET.stop();if(!v||!v.on){if(CR.cfg){crFlush();CR.cfg=null;R=null;crStop();$('#app').innerHTML='';document.body.classList.remove('crs');
      crWait('✅ 老師 結束 了，謝謝！','<a class="crbk" href="../live/index.html">⬅ 回 現場任務</a>')}else crWait('⏳ 等 老師 開始…');return}
  if(v.t!==CR.t){if(CR.cfg)crFlush();CR.t=v.t;CR.cfg=v;CR.acc={};CR.n=0;CR.ok=0;CR.q=-9;CR.sc=0;CR.st=0;CR.rd={};R=null;crStop();
    document.body.classList.toggle('crs',v.m==='sync');if(v.m==='self'){crWait('');hub();if(/^[xn]\\d+$/.test(v.set||''))XLV.intro(Math.round((+v.d||0)/60000),function(){})}else{$('#app').innerHTML='';crWait('⏳ 等 老師 出 第 1 題…');crQuiet(v)}}
  if(v.m==='sync'&&v.q!==CR.q){CR.q=v.q;if(v.q>=0&&v.deck&&v.deck[v.q])crQ(v.deck[v.q]);else if(v.q>=0)crWait('⏳ 等 老師…')}}
/* 全班 同步：一題 ＝ 一次 小 回合（答完 不 自己 走，等 老師 按 下一題）*/
/* 老師 2026-12-29 訊息 143：全班同步、有聽力題 ➜ 第 1 題以前先演「全程安靜」；還沒按〔我會用心做到〕老師就出題 ➜ 按了馬上看到最新的那一題 */
var CRQW=null;function crQuiet(v){CRQW=null;if((v.deck||[]).some(function(d){var g=GMA.filter(function(x){return x.id===d[0]})[0];return !!g&&/^(🔊 *)?聽/.test(g.how||'')}))QUIET.play({who:[''],done:function(){var d=CRQW;CRQW=null;if(d)crQ(d)}})}
function crQ(d){if(QUIET.on()){CRQW=d;return}var g=GMA.filter(function(x){return x.id===d[0]})[0];if(!g||!g.B[d[1]])return;crWait('');
  if(R&&R.crs&&!R.done&&!R.Q.length)R.Q.push([0,-1,0,0,0,R.qi]);   /* 還沒 答 老師 就 換 ＝ 答錯（時間 到 沒有 選 ＝ 答錯）*/
  if(R&&R.crs)crKeep();crStop();
  R={g:g,idx:[d[1]],k:0,sc:CR.sc||0,st:CR.st||0,Q:[],W:[],t0:Date.now(),rd:CR.rd,crs:1};show()}
function crKeep(){if(!R||!R.Q.length)return;var a=CR.acc[R.g.id]=CR.acc[R.g.id]||[];R.Q.forEach(function(x){a.push(x)});R.Q=[]}
function crDone(){CR.sc=R.sc;CR.st=R.st;var ok=R.Q.length?R.Q[0][0]:0;crKeep();R.done=1;
  if(typeof LDB!=='undefined'&&SCID)LDB.set('rooms/'+CR.room+'/cra/'+CR.t+'_'+CR.q+'/'+SCID,ok?1:0);
  $('#app').innerHTML='';crWait(ok?'✅ 答對 了！<br><small>等 老師 按 下一題…</small>':'💪 答好 了！<br><small>等 老師 按 下一題…</small>')}
/* 送 成績：同步 ＝ 每一種 遊戲 一筆；自己 答 ＝ 還沒 送 的 那一回 */
function crFlush(){if(!CR||!CR.cfg)return;if(DUO&&R&&R.x&&!R.crs){try{xForce()}catch(e){}}   /* 2026-11-04 第四十四次 第 4-(2) 點：兩人 輪流 老師 提早 結束 ＝ 兩個 人 都 送（以前 只 送 現在 輪到 的 那一位）*/
  if(R&&R.crs){if(!R.done&&!R.Q.length)R.Q.push([0,-1,0,0,0,R.qi]);crKeep()}
  if(R&&!R.crs&&!R.sent&&R.Q&&R.Q.length)rec1();
  Object.keys(CR.acc).forEach(function(id){var Q=CR.acc[id];if(!Q.length||typeof scLive!=='function'||!scLive())return;var g=GMA.filter(function(x){return x.id===id})[0],u=SCID+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    var QQ=scGet('q')||[];QQ.push({id:SCID,set:'g4gm_mt-'+id,name:'📝 四年級 複習｜'+g.ic+' '+g.nm,m:'g',qs:Q,raw:0,fix:0,mp:0,mw:0,sec:0,src:'school',dev:SCDEV,u:u,t:Date.now()});scPut('q',QQ.slice(-200))});
  CR.acc={};try{scFlush()}catch(e){}}
/* 自己 答：進度 給 老師 看 */
function crProg(ok){if(!CR||!CR.cfg||CR.cfg.m!=='self'||typeof LDB==='undefined'||!SCID)return;var P=CR.pn=CR.pn||{},c=P[SCID]=P[SCID]||{n:0,ok:0};c.n++;if(ok)c.ok++;CR.n++;if(ok)CR.ok++;xPub(c)}   /* 兩人 一台：各 算 各 的；2026-10-30 第三十四次：多 分數 s、另一個 人 p */
/* 第三十八次 第 7 點：現場任務 的 分數 ＝ 正確率（答對 ÷ 已經 答 的 題數；聽力 部分 給分 照舊）*/
function xAcc(){var Q=R&&R.Q||[];if(!Q.length)return 0;var k=0;Q.forEach(function(x){k+=x[0]?1:(+x[4]||0)});return Math.round(k/Q.length*1000)/10}
function xPub(c){if(!CR||!CR.cfg||!SCID)return;c=c||(CR.pn||{})[SCID]||{n:0,ok:0};var o={n:c.n,ok:c.ok,g:R&&R.g?R.g.id:'',s:R&&R.x?xAcc():(c.n?Math.round(c.ok/c.n*1000)/10:0)};if(R&&R.x&&!DUO){o.r=R.rn||1;var rh=rndRH();if(rh&&rh.length)o.rh=rh;o.okt=c.ok;(rh||[]).forEach(function(h){o.okt+=h.ok})}if(DUO)o.p=DUO.id[1-DUO.cur];XLV.prog(CR.room,CR.t,SCID,o)}
/* 2026-10-30 第三十四次 第 10、12-(4) 點：老師 大螢幕 時間 到 ➜ 答了 幾題 就 送 幾題（沒 答 的 0 分；兩人 一台 兩個 人 都 送）*/
window.xForce=function(){QUIET.stop();if(!R||!R.x||R.crs||R.fz)return false;var sent=false;try{decClose()}catch(e){}coopStop();clr();stopSay();
  var one=function(){R.fz=1;if(R.Q.length&&!R.sent){if(rec1())sent=true}xDel(R.x);xPub()};
  if(DUO){var D=DUO;[0,1].forEach(function(k){if(D.done[k])return;R=D.R[k];SCID=D.id[k];D.done[k]=1;one()});DUO=null;SCID=D.id[0]}else one();
  $('#app').innerHTML='';return sent};
/* ══ 2026-10-30 第三十四次 第 1～4 點：🏠 四年級 25 題 闖關（回家 練習；只有 home.html 才 開：window.HOME25）══
   老師 的 決定：每個 年級 一個 專屬 網址＋QR（放 總首頁、老師看板）➜ 掃了 ➜ 打 班級號碼＋密碼 ➜ 馬上 第 1 題；
   題目 ＝ 25 題 挑戰 的 題庫 A 裡「全新 題」（跟 兩個 年級 期中考卷 100% 不一樣、不用 類似 題）、每次 先 出 沒 做過 的（XBK 'H'：存 進度、做過 的、最高分 都 分開，成績 g?gm_…-h25）；
   第一頁 大字「老師依課本、習作自己設計的練習題。」（可以 給 家長 看）；不限 總 時間（每一題 自己 的 倒數 照舊）；答對 唸完 正確 答案 才 下一題（第一批 規則）；不 自動 跳進 現場任務 */
if(window.HOME25){XBK='H';document.title='四年級 25 題 闖關';crAuto=function(){};
 var HMS='老師依課本、習作自己設計的練習題。';
 var hmEl=function(){var o=document.getElementById('hm25');if(!o){o=document.createElement('div');o.id='hm25';document.body.appendChild(o)}return o};
 var hmBanner=function(){try{var h=SCH.box().querySelector('h2');if(h)h.innerHTML='📝 四年級 25 題 闖關<br><span style="color:#FFE07A">'+HMS+'</span>'}catch(e){}};
 var hmGo=function(){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();hmGo()});hmBanner();return}XBK='H';hmEl().hidden=true;if(xLoad(25))resumeX(25);else startX(25)};
 var hmCover=function(){XBK='H';$('#app').innerHTML='';var o=hmEl(),v=xLoad(25),b=best('xh25');if(!v)xRemote(25,'H',function(){if(!R||!R.Q||!R.Q.length)hmCover()});
   o.innerHTML='<div class="hmw"><div class="hmt">📝 四年級 25 題 闖關</div><div class="hms">'+HMS+'</div>'+
    '<div class="hmk"><span>🔓 句子 解碼 8 題</span><span>🎮 12 種 遊戲 17 題</span><span>⏳ 不限 時間</span><span>🔁 每次 題目 不一樣</span></div>'+
    '<div class="hmb">'+(v?'<button id="hmgo">▶ 繼續 第 '+(v.Q.length+1)+' 題<small>已經 做 了 '+v.Q.length+' ／ 25 題</small></button><button class="b2" id="hmnew">🔄 重新 開始</button>':'<button id="hmgo">▶ 開始 第 1 題</button>')+'</div>'+
    (b?'<div class="hmbest">🏆 我的 最高 '+b+' 分</div>':'')+(Date.now()<Date.parse('2026-11-01T23:59:59+08:00')?'<div class="hmbo">⏰ 11月1日（星期日）晚上11:59以前：🪙金幣、⭐經驗值 <b>✖2</b></div>':'')+(window.T25?'<div class="hmdue t">老師 專用（學生 的 任務 11/4 已經 結束）</div>':'<div class="hmdue">📅 英語複習任務：<b>11 月 4 日 週三 晚上 11:59 前</b> 完成</div>')+'<div class="hmrv2">🎬 突擊測驗 成績 另外 記錄，不影響 25 題 的 分數</div>'+'<a class="hmrv" href="../g4-review/index.html">🏠 回在家複習</a></div>';o.hidden=false;   /* 2026-10-31 第三十五次 第 9 點 */
   $('#hmgo').onclick=hmGo;var nw=$('#hmnew');if(nw)nw.onclick=function(){xDel(25);hmGo()}};
 var lobbyH=hub;hub=function(){lobbyH.apply(this,arguments);hmCover()};
 setTimeout(function(){if(typeof SCON!=='undefined'&&SCON&&!SCID)hmGo()},50)}
/* ══ 2026-11-26 第六十五次：🏁 四年級 期末 25 題 闖關（fin.html：window.FIN25；計畫 g3mid/2026-11-26_第六十五次_期末25題闖關_計畫.md）══
   題庫 F（_fin_data.js）：🔓 解碼 8 題（Lesson 3 一半、Lesson 4＋萬聖節 一半）＋10 種 遊戲 17 題；30% 類似、70% 全新；成績 g4gm_g4f-f25；存 進度、最高分 都 跟 期中 分開 */
if(window.FIN25){XBK='F';document.title='四年級 期末 25 題 闖關';crAuto=function(){};
 /* 2026-11-30 第六十六次 第 10 點：老師 審查頁（review/fin.html）一 點 就 看：tfin.html#rv=關卡 ＝ 直接 播 那一部 秒懂 動畫；#les=3／#les=4 ＝ 播 解碼 秘笈 */
 (function(){var m=/^#(rv|les)=(\\w+)/.exec(location.hash||'');if(!m||!window.T25)return;setTimeout(function(){try{document.querySelectorAll('.scfull,#scov').forEach(function(x){x.remove()});var o=document.getElementById('hm25');if(o)o.hidden=true;
  var back=function(){location.href='../review/fin.html'};if(m[1]==='rv'&&RVDF[m[2]])RVA.play(RVDF[m[2]],back);else if(m[1]==='les'&&LESF[m[2]])decLesson(LESF[m[2]],back)}catch(e){}},700)})();

 var FMS='老師依課本、習作自己設計的期末複習練習題。',FDUE=window.FINDUE||'';
 var fnEl=function(){var o=document.getElementById('hm25');if(!o){o=document.createElement('div');o.id='hm25';document.body.appendChild(o)}return o};
 var fnBanner=function(){try{var h=SCH.box().querySelector('h2');if(h)h.innerHTML='🏁 四年級 期末 25 題 闖關<br><span style="color:#FFE07A">'+FMS+'</span>'}catch(e){}};
 var fnGo=function(){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();fnGo()});fnBanner();return}XBK='F';fnEl().hidden=true;if(xLoad(25))resumeX(25);else startX(25)};
 var fnCover=function(){XBK='F';$('#app').innerHTML='';var o=fnEl(),v=xLoad(25),b=best('xf25');if(!v)xRemote(25,'F',function(){if(!R||!R.Q||!R.Q.length)fnCover()});
   o.innerHTML='<div class="hmw"><div class="hmt">🏁 四年級 期末 25 題 闖關</div><div class="hms">'+FMS+'</div>'+
    '<div class="hmk"><span>🔓 句子 解碼 8 題</span><span>🎮 10 種 遊戲 17 題</span><span>⏳ 不限 時間</span><span>🔁 每次 題目 不一樣</span></div>'+
    '<div class="hmb">'+(v?'<button id="hmgo">▶ 繼續 第 '+(v.Q.length+1)+' 題<small>已經 做 了 '+v.Q.length+' ／ 25 題</small></button><button class="b2" id="hmnew">🔄 重新 開始</button>':'<button id="hmgo">▶ 開始 第 1 題</button>')+'</div>'+
    (b?'<div class="hmbest">🏆 我的 最高 '+b+' 分</div>':'')+(FDUE?'<div class="hmdue">📅 期末 複習 任務：<b>'+FDUE+'</b></div>':'')+'<a class="hmrv" href="../g4-review/index.html">🏠 回在家複習</a></div>';o.hidden=false;
   $('#hmgo').onclick=fnGo;var nw=$('#hmnew');if(nw)nw.onclick=function(){xDel(25);fnGo()}};
 var lobbyF=hub;hub=function(){lobbyF.apply(this,arguments);fnCover()};
 setTimeout(function(){if(typeof SCON!=='undefined'&&SCON&&!SCID)fnGo()},50)}
(function(){var O={skip:function(){return typeof SCON!=='undefined'&&SCON&&!SCID&&!window.F2T||typeof XQUIET!=='undefined'&&XQUIET}};QUIET.wrap('startX',function(){return true},O);QUIET.wrap('start',function(id){var g=GM.filter(function(x){return x.id===id})[0];return !!g&&/^(🔊 *)?聽/.test(g.how||'')},O);QUIET.wrap('resumeX',function(){return true},{skip:function(){return O.skip()||QUIET.seen()}})})();
hub();crInit();
`;

let html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>四年級 複習</title>
<style>${CSS}${require('../g3mid/_earfb.js').css}${DECX.CSS}${NGX.CSS}${RVX.css}${require('../score/_actl.js').css}${require('../g3mid/_duo.js').css}${require('../score/_wrev.js').cssFrom(CSS+'\n'+NGX.CSS,'#wf','#okv')}${require('../g3mid/_okv.js').css}${require('../g3mid/_life.js').css}${require('../score/_wrev.js').css}${require('../score/_round.js').css}${require('../score/_wrev.js').cssFrom(CSS,'#wf')}</style></head>
<body>
${CL.home(4, '../', 'school')}
<script src="../live/fb.js"></script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_xlive_rt.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_lb.js'), 'utf8')}</script><script>/* 第一百一十五次：⚡ 現場任務 結束 ＝ 本班 即時 排行榜＋〔🔁 再一次〕*/LB.auto(function(){if(typeof CR==='undefined'||!CR||!CR.cfg||!CR.room)return null;var id=typeof SCID!=='undefined'?String(SCID||''):'',c=(CR.pn||{})[id];return {room:CR.room,t:CR.t,id:id,mine:id&&c?{id:id,n:c.n,ok:c.ok,s:c.n?Math.round(c.ok/c.n*1000)/10:0,gp:0}:null}});</script>
${AUD ? '<script src="audio/aud.js"></script>' : ''}
${AUDX.map(d => '<script src="audio/' + d + '/aud.js"></script>').join('')}<script>${RVBJS}</script>
<div id="duob"></div><div id="bossfx"></div><div id="coop"></div><div id="dcl"></div><div id="wf"><div class="box" id="wbox"></div></div><div id="xq"><div class="xqb"><div class="xqi">🛑</div><div class="xqh">真的 要 離開 嗎？</div><div class="xqt"></div><div class="xqbtn"><button data-x="xstay" id="xstay">▶ 繼續 作答</button><button data-x="xleave" id="xleave">🚪 先 離開</button></div></div></div>
<div id="app" class="scr"></div><div id="crw"></div>
<script>${require('../score/_dsp.js').js()}</script>
<script>${JS}</script>
</body></html>`;   /* 2026-10-31：不 空格 的 script 放 在 JS 前面（home.html 的 HOME25 插在 最後 一個 <script> 前面）*/
/* 2026-10-30 第三十四次 第 9-(1) 點：解碼 教學、秒懂 動畫 要 唸 的 句子 一句 都 不可以 沒有 語音檔 ➜ build 失敗 */
{ const AK = t => String(t).replace(/[’]/g, "'").replace(/[=＝≠➜→⇒…＿_　]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(),
    rd = f => { if (!fs.existsSync(f)) return {}; const c = { window: {} }; require('vm').runInNewContext(fs.readFileSync(f, 'utf8'), c); return Object.assign({}, ...Object.values(c.window).filter(x => x && typeof x === 'object')); },
    M = Object.assign(rd(path.join(__dirname, 'audio', 'aud.js')), rd(path.join(__dirname, 'audio', 's', 'aud.js'))), need = [];
  ['A', 'B'].forEach(b => [1, 2].forEach(u => D.LES[b][u].s.forEach(S => { if (S.eq) need.push(S.eq.a.say, S.eq.b.say); else need.push(S.en); }))); [D.DTUT.demo, D.DTUT.ord].concat(D.DTUT.quiz).forEach(q => need.push(q.en));
  [3, 4].forEach(u => D.FIN4.LESF[u].s.forEach(S => { if (S.eq) need.push(S.eq.a.say, S.eq.b.say); else need.push(S.en); }));   /* 第六十五次：期末 解碼 秘笈 */
  const miss = AUD ? need.filter(t => !M[AK(t)]) : []; if (miss.length) { console.error('✗ 解碼 動畫 沒有 語音檔：' + miss.join('、')); process.exit(1); } }
html = require('../lesson/_wrongzoom.js').inject(html, path.join(__dirname, 'index.html'));   /* 第九十七次 甲：答錯頁〔🔍〕*/
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
/* 2026-10-30 第三十四次 第 1～4 點：🏠 四年級 25 題 闖關 的 專屬 網址（同一個 網頁，多 一個 HOME25）*/
{ /* 2026-11-01 第三十八次 ①：home.html ＝ 學生（11/5 00:00 下架）、t25.html ＝ 老師 專用（score/_c25.js）*/
  /* 2026-12-18 第一百二十七次：旗子（HOME25／FIN25）一定 要 放 在「主 程式」前面。以前 用「最後 一個 <script>」，後來 主 程式 後面 多 了 〔🔍〕的 程式（_wrongzoom.inject）
     ➜ 旗子 跑 到 主 程式 後面 ＝ fin.html／tfin.html／t25.html 打開 只 是 一般 大廳、沒有 25 題 闖關（g3mid/_verify_83.js 等 #hmgo 逾時 的 真正 原因）*/
  const MAINK = html.indexOf('hub();crInit();'), i = html.lastIndexOf('<script>', MAINK);
  if (MAINK < 0 || i < 0 || html.indexOf('if(window.FIN25)') < i || html.indexOf('if(window.HOME25)') < i) { console.error('✗ 找不到 主 程式 的 位置：HOME25／FIN25 旗子 放不進去'); process.exit(1); }
  const C25 = require('../score/_c25.js'), h25 = gate => (html.slice(0, i) + '<script>window.HOME25=1</script>' + html.slice(i)).replace('<title>四年級 複習</title>', '<title>四年級 25 題 闖關</title>').replace('<meta charset="UTF-8">', '<meta charset="UTF-8">' + gate);
  fs.writeFileSync(path.join(__dirname, 'home.html'), C25.closed() ? C25.closedPage(4) : h25(C25.gateHome(4)));
  /* 2026-11-26 第六十五次：🏁 四年級 期末 25 題 闖關（fin.html；截止 日期 score/_cfin.js）*/
  const CF = require('../score/_cfin.js'), finT = gate => (html.slice(0, i) + '<script>window.FIN25=1</script>' + html.slice(i)).replace('<title>四年級 複習</title>', '<title>四年級 期末 25 題 闖關</title>').replace('<meta charset="UTF-8">', '<meta charset="UTF-8">' + gate);
  fs.writeFileSync(path.join(__dirname, 'fin.html'), CF.HOLD[4] ? CF.holdPage(4) : CF.closed(4) ? CF.closedPage(4) : finT(CF.gateHome(4)));
  fs.writeFileSync(path.join(__dirname, 'tfin.html'), finT(C25.gateTeacher(4)).replace('<title>四年級 期末 25 題 闖關</title>', '<title>四年級 期末 25 題 闖關（老師 專用）</title>'));   /* 第六十六次：老師 審查 用 */
  fs.writeFileSync(path.join(__dirname, 't25.html'), h25(C25.gateTeacher(4)).replace('<title>四年級 25 題 闖關</title>', '<title>四年級 25 題 闖關（老師 專用）</title>')); }
console.log('midterm ok：' + GM.length + ' 種遊戲、' + GM.reduce((s, g) => s + g.B.length, 0) + ' 題；' + Math.round(html.length / 1024) + ' KB');
