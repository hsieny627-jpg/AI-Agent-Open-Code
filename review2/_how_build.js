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
/* 2026-12-19 第一百三十次：✏️ 寫字 3 個 規則（_how130.js；class 一律 wr3）*/
.wr3two{width:min(100%,1040px);display:grid;grid-template-columns:1.15fr 1fr;gap:12px;align-items:stretch;animation:hup .5s both}.wr3two[hidden],.wr3vs[hidden],.wr3q[hidden]{display:none}
.wr3pass{background:#FDFBF3;color:#1B2440;border-radius:20px;padding:8px 18px;display:flex;flex-direction:column;gap:2px;justify-content:center}
.wr3ln{font-size:clamp(22px,3.2vh,30px);font-weight:800;line-height:1.42;white-space:nowrap}.wr3ln.wr3ti{text-align:center;font-weight:900;margin-bottom:2px}
.wr3cap{display:inline-block;border:3px solid transparent;border-radius:9px;padding:0 3px;margin:0 1px;line-height:1.15;transition:transform .25s,box-shadow .25s,background .25s}
.wr3cap.box[data-c=t]{border-color:#E8590C;color:#C2410C}.wr3cap.box[data-c=s]{border-color:#1D6FD1;color:#1D5FB8}.wr3cap.box[data-c=i]{border-color:#C99700;color:#8A6400}.wr3cap.box[data-c=n]{border-color:#C2255C;color:#B01E55}
.wr3cap.now{transform:scale(1.4);background:#FFE98A;box-shadow:0 0 0 4px rgba(255,213,74,.55),0 0 18px rgba(255,213,74,.9)}
.wr3leg{display:flex;flex-direction:column;gap:8px;justify-content:center}
.wr3lg{display:flex;align-items:center;gap:12px;border:3px solid rgba(255,255,255,.16);border-radius:18px;padding:3px 12px;background:rgba(255,255,255,.06);opacity:.4;transition:opacity .3s,transform .3s,box-shadow .3s}
.wr3lg.seen{opacity:1}.wr3lg.on{transform:scale(1.03);box-shadow:0 0 22px rgba(255,213,74,.7);border-color:#FFD54A;background:rgba(255,213,74,.14)}
.wr3sw{flex:0 0 auto;width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:30px;border:4px solid #fff;background:#0F1736}
.wr3lg[data-c=t] .wr3sw{border-color:#FF8A3D}.wr3lg[data-c=s] .wr3sw{border-color:#5AA9FF}.wr3lg[data-c=i] .wr3sw{border-color:#FFD54A}.wr3lg[data-c=n] .wr3sw{border-color:#FF6FA5}
.wr3lg b{display:inline;font-size:clamp(21px,2.8vh,26px);font-weight:900;color:#fff;margin-right:10px}.wr3lg i{font-style:normal;font-size:clamp(18px,2.3vh,20px);font-weight:700;color:#CFE0FF;display:inline}
.wr3lg em{display:none;font-style:normal;font-size:clamp(20px,2.5vh,22px);font-weight:800;color:#FFE38A}.wr3lg.seen em{display:block}
.wr3vs,.wr3vs2{background:#FFF6D6;color:#3A2600;border-radius:20px;padding:8px 18px;display:flex;align-items:center;justify-content:center;gap:14px 22px;flex-wrap:wrap;font-weight:900;animation:hup .5s both}
.wr3vs{width:min(100%,1040px)}.wr3vs span,.wr3vs2 span{display:flex;flex-direction:column;align-items:center;font-size:clamp(30px,4.4vh,42px);line-height:1.15}.wr3vs s,.wr3vs2 s{text-decoration:none;white-space:nowrap}.wr3vs s b{color:#C2410C;font-size:1.25em;line-height:.9}
.wr3vs i,.wr3vs2 i{font-style:normal;font-size:clamp(19px,2.4vh,22px);font-weight:800;color:#7A5A00}.wr3vs u,.wr3vs2 u{text-decoration:none;font-size:30px}.wr3vs em,.wr3vs2 em{font-style:normal;font-size:clamp(21px,2.8vh,26px);color:#B3261E;flex-basis:100%;text-align:center}.wr3vs em{flex-basis:auto}
.wr3tip3{flex-direction:column;gap:8px}.wr3rd{color:#E5484D;font-size:1.5em;line-height:.6}
.wr3box{gap:14px}.wr3face{font-size:clamp(24px,3.5vh,34px);font-weight:900;color:#FFE38A;text-align:center}.wr3face b{color:#fff}
.wr3sq{display:flex;justify-content:center;font-size:clamp(46px,8vh,80px);font-weight:900;line-height:1.15;white-space:nowrap}
.wr3w{margin:0;padding:2px 0;border-radius:14px;border:3px solid transparent;transition:margin .9s cubic-bezier(.3,1.5,.5,1),padding .9s,background .9s,border-color .9s}
.wr3sq.open .wr3w{margin:0 .2em;padding:2px .16em;background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.3)}.wr3w.on{background:rgba(255,213,74,.3)!important;border-color:#FFD54A!important}
.wr3run{position:relative;font-size:clamp(34px,5.6vh,58px);font-weight:900;line-height:1.3;text-align:center;padding:6px 10px 30px}
.wr3run span{border-radius:14px;padding:2px 6px;border:3px solid transparent;transition:background .6s,border-color .6s;display:inline-block;margin:4px 0}.wr3dot{display:inline-block;color:#FF5A5F;opacity:0;transform:translateY(-90px) scale(3);width:0;transition:none}
.wr3run.dots span{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.3)}.wr3run.dots .wr3dot{opacity:1;transform:none;width:auto;transition:transform .7s cubic-bezier(.3,1.6,.5,1),opacity .2s}.wr3run.dots .wr3s2 .wr3dot{transition-delay:.7s}
.wr3eye{position:absolute;left:2%;bottom:-6px;font-style:normal;font-size:34px;opacity:0}.wr3run.go .wr3eye{opacity:1;animation:wr3eye 2.6s linear both}.wr3run.dots .wr3eye{display:none}
@keyframes wr3eye{from{left:2%}to{left:92%}}
.wr3kw{background:#0F1736;border:3px solid #33407A;border-radius:20px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;justify-content:center}.wr3kw em{font-style:normal;font-size:clamp(20px,2.6vh,24px);font-weight:800;color:#FFE38A;text-align:center}
.wr3kb{position:relative;display:flex;flex-direction:column;gap:4px;align-items:center}.wr3kb div{display:flex;gap:4px}
.wr3kb i{font-style:normal;min-width:30px;height:34px;border-radius:7px;background:#3A4470;color:#DDE6FF;font-size:18px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 4px}
.wr3kb i.wr3bar{min-width:210px;font-size:20px}.wr3kb i.hot{background:#FFD54A;color:#3A2600;animation:wr3hot 1s ease-in-out infinite}
.wr3kb i.hot{position:relative}.wr3fg{position:absolute;left:50%;top:60%;margin-left:-14px;font-size:36px;animation:wr3tap 1s ease-in-out infinite;pointer-events:none}.wr3kb{padding-bottom:22px}
.wr3box.wr3mini .wr3face{display:none}.wr3box.wr3mini{padding:6px 12px}.wr3box.wr3mini .wr3sq{font-size:clamp(30px,4.6vh,44px)}.wr3box.wr3mini .wr3run{font-size:clamp(26px,3.8vh,36px);padding:2px 10px}
@keyframes wr3hot{50%{box-shadow:0 0 16px #FFD54A;transform:scale(1.08)}}@keyframes wr3tap{50%{transform:translateY(-10px)}}
.wr3q{width:min(100%,1040px);border:3px dashed #FFD54A;border-radius:22px;background:rgba(255,213,74,.08);padding:10px 12px 14px;display:flex;flex-direction:column;align-items:center;gap:10px;animation:hup .5s both}
.wr3qt{font-size:clamp(24px,3.4vh,32px);font-weight:900;color:#FFE38A;text-align:center}.wr3qt b{color:#fff}.wr3q.wr3done{border-style:solid;border-color:#3DDC84;background:rgba(61,220,132,.14)}.wr3q.wr3done .wr3qt{color:#9BF5B8}
.wr3ql{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:6px 2px}.wr3sp{width:16px}.wr3pc{font-size:clamp(34px,5vh,46px);font-weight:900}
.wr3ch{min-width:40px;min-height:64px;border-radius:12px;border:3px solid #55689F;background:#16204A;color:#fff;font-size:clamp(30px,4.4vh,40px);font-weight:900;padding:0 3px;line-height:1}
.wr3ch.hit{border-color:#FFD54A;background:#FFE98A;color:#8A3A00;transform:scale(1.12)}.wr3ch.no,.wr3gap.no{animation:hshake .5s;border-color:#FF5A5F!important}
.wr3gr{display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;gap:6px 0}.wr3wd{font-size:clamp(38px,6vh,58px);font-weight:900;line-height:1.5;padding:0 1px}
.wr3gap{position:relative;width:44px;min-height:76px;border:3px dashed #55689F;border-radius:12px;background:rgba(255,255,255,.05);margin:0 2px;padding:0;color:#FF5A5F;font-size:clamp(38px,6vh,58px);font-weight:900;line-height:1;transition:width .4s,background .3s}
.wr3gap[data-m="."]{margin:0 12px 0 2px}.wr3gap.hit{border-style:solid;border-color:#3DDC84;background:rgba(61,220,132,.2)}.wr3gap[data-m="."].hit::after{content:".";position:absolute;left:0;right:0;bottom:8px}.wr3gap[data-m=" "].hit{width:56px}.wr3gap[data-m=" "].hit::after{content:"空";font-size:20px;color:#9BF5B8;position:absolute;left:0;right:0;top:50%;transform:translateY(-50%)}
.wr3all .wr3gap:not(.hit){visibility:hidden;width:0;margin:0;border:0}.wr3all .wr3gap[data-m="."]:not(.hit){width:.5em;font-size:clamp(38px,6vh,58px)}
@media (max-width:900px){.wr3two{grid-template-columns:1fr}.wr3ln{font-size:clamp(22px,3vh,30px)}.wr3sq{font-size:clamp(38px,9vw,64px)}.wr3gap{width:40px}}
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
<script>${fs.readFileSync(path.join(__dirname, '_how130.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(__dirname, '_how.js'), 'utf8')}</script>
<script>(function(){var b=document.getElementById('scbar'),w=document.getElementById('scbarW');if(b&&w)w.appendChild(b)})();</script>
</body></html>`;
{ const ZT = [].concat(...Object.keys(D).map(k => D[k].map(o => o[0])), ['About My name is I have a His Her He She likes can', "He's She's"]);
  const WZ = require('../lesson/_wpzoom.js')(ZT, '../phonics/au/', { sel: '#hstage .hw[data-w]', w: 'function(t){return (t.getAttribute("data-w")||"").replace(/^’/,"\\u0027")}', zh: 'function(t){var z=t.querySelector("i");return z?z.textContent.trim():""}', ic: 'function(t){return ""}' });
  html = html.replace('</style>', WZ.CSS + '</style>').replace('</body>', WZ.HTML + '</body>'); if (WZ.miss.length) console.log('🔍 查不到：' + WZ.miss.join(' ')); }
fs.writeFileSync(path.join(__dirname, 'how.html'), html);
console.log('how.html ok（' + Math.round(html.length / 1024) + ' KB）：選項 ' + Object.keys(D).map(k => k + ' ' + D[k].filter(o => !o[4]).length).join('、'));
try { require('./_andika.js')(); } catch (e) { }
