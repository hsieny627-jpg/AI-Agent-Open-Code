/* review2/_how_build.js — 2026-12-16 第一百二十一次：🎬 看懂 短文（how.html）。 node review2/_how_build.js ；量測 node review2/_verify_121.js
 * 動畫 runtime ＝ _how.js；任務 地圖 ＝ _map121.js；每 個 英文 字〔🔍〕＝ 秒懂 頁（右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕，lesson/_wpzoom.js）。
 * 選項 只 放 📘 課本 的 字（不 擠；到 寫 短文 的 選 單字 頁 還 可以 換 ✨ 還有 的 字）；複習 版 ?my=1 任何 字 都 查得到（全部 字 都 放 進 D，x ＝ 1 的 不 當 選項）。 */
const fs = require('fs'), path = require('path');
const ART = require('./_art.js'), SUB = require('./cards/_data.js').SUBR2;
const ic = w => (/^</.test(w[2] || '') ? '' : (w[2] || ''));
const W = k => SUB[k].basic.concat(SUB[k].adv).map(w => [w[0], w[1], ic(w), '', SUB[k].basic.indexOf(w) < 0 ? 1 : 0]);
const D = { nm: W('nm4'), pnm: W('pnm'), col: W('col'), lk: W('lk'), cn: W('cn'),
  pet: SUB.pet.basic.concat(SUB.pet.adv).map(w => { const p = w[0].slice(2); return [p, w[1].replace(/^一[隻條匹頭] /, ''), ART.PET[p] || '🐾', w[1].slice(0, 2), SUB.pet.basic.indexOf(w) < 0 ? 1 : 0]; }) };
/* 範例 的 字（Ken／dog／Max／brown／balls／run）一定 要 在 選項 裡 看得到 ➜ 這 幾 個 當 成 課本 字 */
[['col', 'brown'], ['cn', 'run'], ['cn', 'jump'], ['cn', 'swim'], ['lk', 'carrots']].forEach(([k, v]) => { const o = D[k].find(x => x[0] === v); if (o) o[4] = 0; });
/* 一排 放得下 ＝ 每 一句 最多 6 個 選項（範例 的 字 一定 留著）；其他 的 字 到 寫 短文 的 選 單字 頁 都 選得到 */
{ const KEEP = { col: ['brown'], cn: ['run', 'jump', 'swim'], lk: ['balls', 'carrots'], pet: ['dog'], nm: ['Ken'], pnm: ['Max'] };
  Object.keys(D).forEach(k => { const on = D[k].filter(o => !o[4]), first = on.filter(o => KEEP[k].includes(o[0])), rest = on.filter(o => !KEEP[k].includes(o[0])); first.concat(rest).slice(6).forEach(o => { o[4] = 1; }); }); }
['pet', 'nm', 'pnm', 'col', 'lk', 'cn'].forEach(k => { if (D[k].filter(o => !o[4]).length < 4) throw new Error('選項 太 少：' + k); });
const SCORE = require('../score/_client.js').home(4, '../', 'school');
const CSS = `
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;min-height:100%;background:radial-gradient(ellipse at 50% 0%,#24305E,#0B1026 70%);color:#fff;font-family:"Andika","Noto Sans TC","PingFang TC",sans-serif;overflow-x:hidden}
button{font-family:inherit;cursor:pointer}
.top{position:fixed;left:0;right:0;top:0;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:rgba(0,0,0,.35);z-index:20;gap:8px}
.tb{min-height:52px;border:2px solid #8FA4D8;border-radius:16px;background:#1C2650;color:#fff;font-size:clamp(17px,2.2vh,21px);font-weight:900;padding:4px 14px;text-decoration:none;display:inline-flex;align-items:center}
#hstage{min-height:100vh;padding:clamp(72px,9vh,92px) clamp(10px,2.4vw,36px) 108px;display:flex;flex-direction:column;align-items:center;gap:clamp(8px,1.6vh,16px)}
.hbar2{display:flex;gap:6px;width:min(100%,720px)}.hbar2 i{flex:1;height:10px;border-radius:6px;background:#2A3560}.hbar2 i.d{background:#3DDC84}.hbar2 i.n{background:#FFD54A;box-shadow:0 0 10px #FFD54A}
.hhd{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;font-size:clamp(26px,4vh,40px);font-weight:900;color:#FFE38A;text-align:center}
.hhd.big{font-size:clamp(32px,5.2vh,52px)}.hn{font-size:.62em;background:#FFD54A;color:#3A2600;border-radius:999px;padding:4px 16px}.hic{font-size:1.25em}
.hsub{font-size:clamp(20px,2.9vh,28px);font-weight:700;color:#CFE0FF;text-align:center;line-height:1.5}.hsub b{color:#FFE38A}
.hbox{width:min(100%,1040px);background:rgba(255,255,255,.07);border:3px solid rgba(255,255,255,.18);border-radius:26px;padding:clamp(14px,2.6vh,26px) 12px;display:flex;flex-direction:column;align-items:center;gap:10px}
.hrow{display:flex;align-items:flex-start;justify-content:center;flex-wrap:wrap;gap:clamp(8px,1.6vw,22px) clamp(10px,1.8vw,24px)}
.hw{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 10px;border-radius:16px;border:3px solid transparent;transition:transform .18s,box-shadow .18s,background .18s;animation:hpop .45s both;cursor:pointer}
.hw b{font-size:clamp(40px,7.4vh,74px);font-weight:900;line-height:1.1;white-space:nowrap}
.hw i{font-style:normal;font-size:clamp(22px,3.3vh,32px);font-weight:800;color:#CFE0FF;white-space:nowrap}
.hw.gl{margin-left:calc(-1*clamp(10px,1.8vw,24px) - 8px);padding-left:2px}
.hw.sb b,b.sb{color:#7CC4FF}.hw.sg b,b.sg{color:#FF8FD0}.hw.si b{color:#FFD54A}
.hw.vb b{background:#E5484D;color:#fff;border-radius:12px;padding:0 10px}.hw.vb.gl b{padding:0 8px 0 4px}
.hw.slot{border:3px dashed #FFD54A;background:rgba(255,213,74,.12)}.hw.slot b{color:#FFE38A}
.hw.slot.fly{animation:hfly .55s both}
/* 2026-12-18 第一百二十七次（老師：can 不是 動詞，read 才 是）：can ＝ 🤝 幫手（紫）、後面 的 動作 ＝ 動詞（紅 底，虛線 框 ＝ 可以 換）*/
.hw.hp b{background:#6D4BD8;color:#fff;border-radius:12px;padding:0 10px}.hw.slot.vbs b{background:#E5484D;color:#fff;border-radius:12px;padding:0 10px}
.hpx{background:#6D4BD8;color:#fff;border-radius:10px;padding:0 8px}.vbt{background:#E5484D;color:#fff;border-radius:10px;padding:0 8px}
/* 上面 那 排 的 登入 列：一行、不 蓋 住 下面（老師 截圖：直放 iPad 折 成 兩行 蓋住〔寫 我 的 短文〕）*/
.top .tb{white-space:nowrap;flex:0 0 auto}.top #scbarW{flex:0 1 auto;min-width:0;display:flex;justify-content:center}
.top #scbar{display:flex!important;flex-direction:row!important;flex-wrap:nowrap;align-items:center;gap:8px;white-space:nowrap;margin:0!important;padding:2px 10px!important;border-width:2px!important;border-radius:16px!important;font-size:20px!important;max-height:56px;background:#0D1F14}
.top #scbar[hidden]{display:none!important}.top #scbar a.scH{display:none!important}.top #scbar button{min-height:44px!important;padding:2px 14px!important;font-size:20px!important}
.hw.on{transform:scale(1.14);box-shadow:0 0 0 4px #FFD54A,0 0 26px rgba(255,213,74,.8);background:rgba(255,213,74,.18)}.hw.on i{color:#fff;font-size:clamp(25px,3.7vh,36px)}
.hw.ok{box-shadow:0 0 0 5px #3DDC84;background:rgba(61,220,132,.22)}.hw.no{animation:hshake .5s}
.pick .hw{border-color:rgba(255,255,255,.35)}
u.ap{text-decoration:none;color:#FF5A5F}.hw.vb u.ap{color:#FFE38A}
.hdot{font-size:clamp(40px,7.4vh,74px);font-weight:900;line-height:1.1;margin-left:calc(-1*clamp(10px,1.8vw,24px) + 2px);padding-top:6px}
.hz{font-size:clamp(24px,3.6vh,36px);font-weight:900;color:#9BF5B8;text-align:center}
.htip{width:min(100%,1040px);background:#FFF6D6;color:#3A2600;border-radius:20px;padding:10px 16px;font-size:clamp(21px,3vh,30px);font-weight:800;text-align:center;line-height:1.55;animation:hup .5s both}
.htip[hidden],.hask[hidden]{display:none}
.htip b.hl,.htip b.cap{color:#C2410C}.htip b.cap{font-size:1.35em}.htip .red{color:#E5484D}.htip .pulse{display:inline-block;animation:hpulse 1s 3}
.htip small{font-size:.8em;color:#7A5A00}.htip s{color:#999}
.htip .sb{color:#1D6FD1}.htip .sg{color:#D6278F}
.tpx{display:inline-flex;flex-direction:column;align-items:center;margin:0 12px;vertical-align:middle;line-height:1.2}.tpx i{font-style:normal;font-size:.72em}.tpx b{font-size:1.3em}
.eq{display:inline-flex;gap:.22em;align-items:baseline;font-size:1.25em;background:#fff;border-radius:12px;padding:0 12px;margin:0 4px}.htip em{font-style:normal;font-size:1.3em}
.eq .vbx{color:#E5484D}.eq u{text-decoration:none}.eq u.fly{display:inline-block;animation:hgone 2.2s 1s both}.eq u.ap{display:inline-block;animation:hpulse 1s 2.2s 3}
.hask{width:min(100%,1040px);display:flex;flex-direction:column;align-items:center;gap:10px;animation:hup .5s both}
.hq{font-size:clamp(24px,3.5vh,34px);font-weight:900;color:#FFE38A;text-align:center}.hq small{font-size:.7em;color:#CFE0FF}.hq b{color:#fff}
.hchips{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.hc{min-width:clamp(104px,12.6vw,152px);min-height:88px;border-radius:20px;border:3px solid #55689F;background:#16204A;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 12px;animation:hpop .4s both}
.hc span{font-size:clamp(26px,3.6vh,34px);line-height:1}.hc b{font-size:clamp(24px,3.3vh,32px);font-weight:900}.hc i{font-style:normal;font-size:clamp(18px,2.4vh,22px);color:#CFE0FF;font-weight:700}
.hc.on{border-color:#FFD54A;background:#3A2E0A;box-shadow:0 0 18px rgba(255,213,74,.6)}.hc:active{transform:scale(.96)}
.hseven{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;width:min(100%,1040px)}
.h7{background:rgba(255,255,255,.09);border:3px solid rgba(255,255,255,.2);border-radius:18px;min-height:clamp(120px,20vh,170px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;animation:hpop .5s both;text-align:center;padding:6px 2px}
.h7 span{font-size:clamp(34px,5.4vh,52px)}.h7 b{font-size:clamp(20px,2.8vh,26px);color:#FFD54A;min-height:1.2em}.h7 i{font-style:normal;font-size:clamp(18px,2.4vh,22px);font-weight:800}
.hskip{min-height:60px;border-radius:999px;border:3px solid #8FA4D8;background:#1C2650;color:#fff;font-size:clamp(20px,2.8vh,26px);font-weight:900;padding:6px 26px}
.hall{width:min(100%,1040px);display:grid;grid-template-columns:1fr 1fr;gap:8px}
.hl1{background:rgba(255,255,255,.07);border:3px solid rgba(255,255,255,.16);border-radius:18px;padding:6px 8px;display:flex;flex-direction:column;align-items:center;gap:2px}
.hl1:first-child{grid-column:1/-1}.hl1.cur{border-color:#FFD54A;background:rgba(255,213,74,.14)}
.hrow.sm{gap:4px 10px}.hrow.sm .hw{padding:2px 6px;border-width:2px;animation:none}.hrow.sm .hw b{font-size:clamp(24px,3.6vh,34px)}.hrow.sm .hw i{font-size:clamp(18px,2.2vh,20px)}.hrow.sm .hdot{font-size:clamp(24px,3.6vh,34px);margin-left:-6px;padding-top:2px}
.hrow.sm .hw.gl{margin-left:-14px}.hrow.sm .hw.on i{font-size:clamp(18px,2.3vh,21px)}
.hz2{font-size:clamp(18px,2.4vh,22px);font-weight:800;color:#9BF5B8}
.hend{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;align-items:center}
.hbig{min-height:84px;border:0;border-radius:24px;font-size:clamp(26px,3.8vh,36px);font-weight:900;color:#05301A;background:linear-gradient(#9BF5B8,#2BCB6C);box-shadow:0 8px 0 #12783C;padding:8px 34px;animation:hglow 1.2s ease-in-out infinite alternate}
.hsm{min-height:60px;border-radius:18px;border:3px solid #8FA4D8;background:#1C2650;color:#fff;font-size:clamp(20px,2.6vh,24px);font-weight:900;padding:6px 18px}
.hctl{position:fixed;left:0;right:0;bottom:0;z-index:15;display:flex;gap:8px;justify-content:center;padding:10px 8px calc(10px + env(safe-area-inset-bottom));background:rgba(6,10,28,.92);border-top:2px solid #2A3560}
.hctl button{min-height:60px;flex:1 1 0;max-width:230px;border-radius:16px;border:2px solid #55689F;background:#1C2650;color:#fff;font-size:clamp(17px,2.4vh,22px);font-weight:900;padding:4px 6px}
.hctl button:disabled{opacity:.35}.hctl button.on{background:#3A2E0A;border-color:#FFD54A;color:#FFE38A}
.hctl .nx.go{background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;border-color:#FFD54A;animation:hglow 1.1s ease-in-out infinite alternate}
@keyframes hpop{from{opacity:0;transform:scale(.6) translateY(14px)}to{opacity:1;transform:none}}
@keyframes hup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes hfly{0%{opacity:0;transform:translateY(60px) scale(.5) rotate(-8deg)}70%{transform:translateY(-6px) scale(1.12)}100%{opacity:1;transform:none}}
@keyframes hshake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
@keyframes hpulse{50%{transform:scale(1.7)}}
@keyframes hgone{0%{transform:none;opacity:1}60%{transform:translateY(-26px) rotate(25deg);opacity:1}100%{transform:translateY(-44px) rotate(50deg);opacity:0}}
@keyframes hglow{to{box-shadow:0 0 26px rgba(255,213,74,.85);transform:scale(1.03)}}
@media (max-width:900px){.hseven{grid-template-columns:repeat(4,1fr)}.hall{grid-template-columns:1fr}.hctl button{font-size:16px;min-height:56px}.hc{min-width:104px;min-height:84px}}
@media (max-width:520px){.hw b,.hdot{font-size:34px}.hw i{font-size:19px}.hctl{gap:4px}.hctl button{font-size:14px;padding:2px}}
`;
let html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>🎬 看懂 短文｜四年級 Review 2</title><style>${CSS}</style></head><body><script>window.SCNOPW=1</script>
<div class="top"><a class="tb" href="index.html">⬅ Review 2 大廳</a><span id="scbarW"></span><span style="width:52px"></span></div>
<div id="hstage"></div>
${SCORE}
<script src="st/aud.js"></script><script src="../live/fb.js"></script>
<script>window.HOWD=${JSON.stringify(D)};</script>
<script>${fs.readFileSync(path.join(__dirname, '_map121.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(__dirname, '_how.js'), 'utf8')}</script>
<script>(function(){var b=document.getElementById('scbar'),w=document.getElementById('scbarW');if(b&&w)w.appendChild(b)})();</script>
</body></html>`;
{ const ZT = [].concat(...Object.keys(D).map(k => D[k].map(o => o[0])), ['About My name is I have a His Her He She likes can', "He's She's"]);
  const WZ = require('../lesson/_wpzoom.js')(ZT, '../phonics/au/', { sel: '#hstage .hw[data-w]', w: 'function(t){return (t.getAttribute("data-w")||"").replace(/^’/,"\\u0027")}', zh: 'function(t){var z=t.querySelector("i");return z?z.textContent.trim():""}', ic: 'function(t){return ""}' });
  html = html.replace('</style>', WZ.CSS + '</style>').replace('</body>', WZ.HTML + '</body>'); if (WZ.miss.length) console.log('🔍 查不到：' + WZ.miss.join(' ')); }
fs.writeFileSync(path.join(__dirname, 'how.html'), html);
console.log('how.html ok（' + Math.round(html.length / 1024) + ' KB）：選項 ' + Object.keys(D).map(k => k + ' ' + D[k].filter(o => !o[4]).length).join('、'));
try { require('./_andika.js')(); } catch (e) { }
