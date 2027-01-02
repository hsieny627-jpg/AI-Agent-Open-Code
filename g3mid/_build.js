/* g3mid/_build.js — 📝 三年級 複習（期中考範圍 10 種限時遊戲；2026-10-25 老師第二十四次；規格 g3mid/CLAUDE.md）
 *   node g3mid/_build.js  ➜  g3mid/index.html（一頁：大廳 ＋ 10 種遊戲）
 * 題庫：g3mid/_data.js（唯一真相）。手寫辨識：g3mid/_hw.js。語音：g3mid/audio/（node g3mid/_audio.js）。照片：g3mid/img/（老師給的 Classroom English 截圖切的）。
 * 只放在老師的教學總首頁（words/_build_hub.js 的〔📝 三年級 複習〕）；在家複習沒有。
 * 2026-10-26 第二十七次 第 1-(3) 點（老師：「三年級複習」成績 也 進 老師看板）：要 登入；跟 四年級 期中複習（midterm/）一樣 送 成績：
 *   題組 g3gm_g3m-遊戲（老師看板 類別「🏫 三年級 複習」、〔🏫 課堂複習〕大表），每題 [答對, 選了 第幾個, 秒數, 秒按, 剩下, 題庫 第幾題]；
 *   中途 離開 也 送（老師：平均 正確率 只 算 已經 作答 的 題目）。 */
const fs = require('fs'), path = require('path');
const C35CSS = (() => { const L = require('../midterm/_newgames.js').CSS.split('\n'), i = L.findIndex(l => /C35 第 1 題/.test(l)), j = L.findIndex(l => /#coop\.on/.test(l)); return L.slice(i, j + 1).join('\n') + '\n#fb .bsr{font-size:clamp(20px,2.8vh,28px);font-weight:700;color:#F3C5FF;background:#3A1450;border:2px solid #E040FB;border-radius:14px;padding:4px 14px}\n.cmb.mem{background:#3A2A08;color:#FFD54A}'; })();   /* 2026-10-31 C42 6B：四年級 C35 的 地圖、魔王、連對 火焰、全班 合作（同一份 CSS）*/
const RVX = require('./_rva.js'), RVR = require('./_rva_data.js'), RVF = require('./_fin_rva.js'), N2UI = require('./_fin2ui.js'), N2U4 = require('./_fin2ui4.js'), N2AN = require('./_n2ani.js');   /* 第六十五次：＋🏁 期末 的 動畫 */
if (RVF.err.length) { console.error('✗ ' + RVF.err.join('\n✗ ')); process.exit(1); }   /* 2026-10-31 第三十六次 第 1 點：🎬 秒懂 複習 動畫＋⚡ 突擊 測驗 */
if (RVR.err.length) { console.error('✗ ' + RVR.err.join('\n✗ ')); process.exit(1); }
const SCN = require('./_scenes.js'), DECX = require('./_decode.js'), D = require('./_data.js'), GTD = require('./_gt_data.js'), HW = require('./_hw.js'), CL = require('../score/_client.js');
/* 2026-10-30 第三十四次 第 7 點：數字 金幣磚 母音 字母 紅、不發音 字母 灰（照 words/_phonics.js 的 音標：s ＝ 不發音、n ＝ 有 母音 的 聲音）*/
const PHX = require('../words/_phonics.js'), NUMC = {};
[].concat(...[D.GAMES.find(g => g.id === 'q6').B, (D.XB || {}).q6 || [], (D.XB2 || {}).q6 || []]).forEach(q => { const w = q.want, d = PHX.DATA[w]; if (!d) throw new Error('數字 金幣磚：' + w + ' 沒有 音標（words/_phonics.js）');
  let c = ''; d.forEach(sy => sy.forEach(g => { for (const ch of g.L) c += g.s ? 's' : g.n && /[aeiouy]/.test(ch) ? 'v' : '-'; })); if (c.length !== w.length) throw new Error('數字 金幣磚 顏色 對不上：' + w); NUMC[w] = c; });
Object.assign(NUMC, D.FIN.NUMCF);   /* 第六十五次：期末 🧱 拼字 金幣磚 的 顏色（母音 紅）*/
const J = o => JSON.stringify(o).replace(/</g, '\\u003c');
const AUD = fs.existsSync(path.join(__dirname, 'audio/aud.js'));

/* ── 嚴禁洩題：考卷的原題不可以出現（build 失敗）── */
const LEAK = [];
D.GAMES[0].B.forEach(q => { if (D.EXAM_A[q.say] && q.o.indexOf(D.EXAM_A[q.say]) >= 0) LEAK.push('打地鼠 ' + q.say + ' 配 ' + D.EXAM_A[q.say]); });
D.GAMES[3].B.forEach(q => { if (D.EXAM_D.indexOf(q.say) >= 0) LEAK.push('挖礦 ' + q.say); });
D.GAMES[4].B.forEach(q => { if (D.EXAM_E.indexOf(q.show + '>' + q.want) >= 0) LEAK.push('魔鏡 ' + q.show + '>' + q.want); });
const BAN = /\b(Mike|Emma|Wendy|Roy|Sam|Ann|Lily|Ken|Alan|Harry)\b/;   /* 2026-10-26：考卷 H 的 Ken、Alan、老師 截圖（課本）的 Harry 也 不用 */
D.GAMES.forEach(g => g.B.forEach(q => { if (BAN.test(JSON.stringify(q))) LEAK.push(g.nm + '：' + JSON.stringify(q).match(BAN)[0]); }));
D.GAMES.forEach(g => { if (g.B.length < 8) LEAK.push(g.nm + ' 題庫不到 8 題');
  g.B.forEach(q => { if (q.o && new Set(q.o.map(x => JSON.stringify(x))).size !== q.o.length) LEAK.push(g.nm + ' 選項重複 ' + JSON.stringify(q.o)); }); });
/* 2026-10-26 第二十八次：📝 25／50 題 挑戰 的 題庫（D.XB）：跟 考卷、「三年級 複習」、課堂複習 1～3 草稿 一題 都 不 一樣；30% 類似；人名 沒 用過 */
{ const C = require('./_class_data.js'), XB = D.XB, cls = id => [].concat(...C.SETS.map(st => C['Q' + id.slice(1)][st[0]])),
    KEY = { q1: q => q.say + '|' + q.o[0], q2: q => JSON.stringify(q.say.map(x => x[1])), q3: q => q.say + '|' + q.o.slice().sort().join(), q4: q => q.say + '|' + q.want, q5: q => (q.lis ? 'lis' : q.show + '>') + q.want,
      q6: q => q.n + '|' + q.obj + '|' + (q.ctx || ''), q7: q => q.s, q8: q => (q.a || q.b) + '|' + q.o[0], q9: q => JSON.stringify(q.c.map(c => [c.t, c.a])) + (q.k ? q.k + q.r : ''), q10: q => q.code },
    CK = { q1: r => r[1] + '|' + r[2], q2: r => JSON.stringify(r[1].map(x => x[1])), q3: r => r[1] + '|' + [r[2]].concat(r[3]).sort().join(), q4: r => r[1] + '|' + r[2], q5: r => r[1] + '>' + r[2],
      q6: r => r[1] + '|' + r[2] + '|' + r[3], q7: r => r[1], q8: r => r[2] + '|' + r[3], q9: r => JSON.stringify(r[1].map(x => [x[0], x[1]])), q10: r => r[1] },
    XBAN = new RegExp('\\b(' + C.BAN.concat(['Mike', 'Emma', 'Wendy', 'Roy', 'Sam', 'Ann', 'Lily'], C.NAMES.c1.b, C.NAMES.c1.g, C.NAMES.c2.b, C.NAMES.c2.g, C.NAMES.c3.b, C.NAMES.c3.g).join('|') + ')\\b');
  /* 2026-10-28 第三十三次：題庫 A（XB）、題庫 B（XB2，新 25／新 50）都 檢查；題庫 B 不用 題庫 A 的 名字（跟 題庫 A 同 一個 考點 可以：老師 C36「對」）；類似 A ≦ 45%、B ≦ 75% */
  [['', XB, .45, XBAN], ['新 ', D.XB2, .75, new RegExp('\\b(' + XBAN.source.slice(3, -3) + '|Bill|Mark|Luke|Adam|Sally|Helen|Molly|Ruby)\\b')]].forEach(([pre, XB, mx, XBAN]) =>
  D.GAMES.forEach(g => { const L = XB[g.id], k = KEY[g.id], old = new Set(g.B.map(k).concat(cls(g.id).map(CK[g.id])));
    if (!L || L.length < 5) LEAK.push(pre + '25／50 題 ' + g.nm + ' 題庫 不到 5 題');
    L.forEach(q => { if (old.has(k(q))) LEAK.push(pre + '25／50 題 ' + g.nm + ' 跟 三年級複習／課堂複習 一樣：' + k(q)); const j = JSON.stringify(q); if (XBAN.test(j)) LEAK.push(pre + '25／50 題 ' + g.nm + ' 用了 用過 的 名字 ' + j.match(XBAN)[0]);
      if (q.o && new Set(q.o.map(x => JSON.stringify(x))).size !== q.o.length) LEAK.push(pre + '25／50 題 ' + g.nm + ' 選項重複');
      if (g.id === 'q1' && D.EXAM_A[q.say] && q.o.indexOf(D.EXAM_A[q.say].toUpperCase()) >= 0) LEAK.push('25／50 題 打地鼠 ' + q.say + ' 配 考卷 的 ' + D.EXAM_A[q.say]); });
    if (new Set(L.map(k)).size !== L.length) LEAK.push(pre + '25／50 題 ' + g.nm + ' 自己 有 一樣 的 題目');
    const sm = L.filter(q => q.sim).length; if (sm < 2 || sm > L.length * mx) LEAK.push(pre + '25／50 題 ' + g.nm + ' 類似 題 ' + sm + '／' + L.length); })); }
if (LEAK.length) { console.error('✗ ' + LEAK.join('\n✗ ')); process.exit(1); }

const SCC = require('../score/_calc.js');
/* ⚔ 英文 對決 擂台 的 戰士（2026-10-25 老師：你 ＝ 學生 選 的 戰士）：戰神之路 現在 上架 的 戰士（RPR.h、不在 RPHIDE），照 稀有度 排 */
const WAR = Object.keys(SCC.RPR.h).filter(id => !SCC.RPHIDE[id] && fs.existsSync(path.join(__dirname, '..', 'rpg', 'chars', id + '.jpg'))).sort((a, b) => SCC.RPR.h[a] - SCC.RPR.h[b] || (a < b ? -1 : 1)).map(id => [id, SCC.RPR.h[id]]);
/* 2026-10-26 第二十六次 第 1-5A 點（老師：學生 沿用 之前 已經 選好 的 戰士）：戰神之路 打開 的 時候 記下 戴著 的 戰士（localStorage rp_hero，rpg/_build.js drawStage）➜ 這裡 直接 用；下架 的 也 可以（學生 自己 的） */
const WARALL = Object.keys(SCC.RPR.h).filter(id => fs.existsSync(path.join(__dirname, '..', 'rpg', 'chars', id + '.jpg')));
if (WAR.length < 20) { console.error('✗ 戰士 圖 太少：' + WAR.length); process.exit(1); }
const GM = D.ORD.map(id => D.GAMES.filter(g => g.id === id)[0]).map(g => ({ id: g.id, ic: g.ic, nm: g.nm, how: g.how, t: g.t, w: g.w || 0, B: g.B, c1: g.c1, c2: g.c2 }));
/* 2026-11-26 第六十五次：🏁 期末 的 關卡（名字、怎麼玩、秒數 照 _fin_data.js；顏色、寫字 照 原本）*/
const GMF = D.FIN.GM.map(f => Object.assign({}, GM.filter(x => x.id === f.id)[0], f, { B: [] }));

const CSS = `
/* 2026-11-09 第四十五次：📝 成長測驗 */
.glstep{display:flex;align-items:center;justify-content:center;gap:8px;font-size:clamp(20px,2.8vh,30px);font-weight:700;margin:4px 0}.glstep span{padding:4px 14px;border-radius:999px;background:rgba(255,255,255,.12);color:#cbd5ff}.glstep span.on{background:#FFD54A;color:#3A2600;box-shadow:0 0 0 3px #fff8,0 0 18px #FFD54A}.glstep span.ok{background:#2BD46A;color:#03270F}.glstep i{font-style:normal;color:#FFD54A}
.glok{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);z-index:30;background:#0A5E2D;color:#fff;border:4px solid #2BD46A;border-radius:22px;padding:18px 34px;font-size:clamp(30px,5vh,52px);font-weight:700;text-align:center;box-shadow:0 10px 40px #0008;animation:glok .5s cubic-bezier(.2,1.6,.4,1)}.glok b{color:#FFE07A;font-size:1.3em}.glok small{display:block;font-size:.55em;color:#FFE07A}@keyframes glok{from{transform:translate(-50%,-50%) scale(.3)}to{transform:translate(-50%,-50%) scale(1)}}
.gsw{display:flex;flex-direction:column;align-items:center;gap:clamp(12px,2.4vh,26px);width:100%}.gsq{display:flex;align-items:center;gap:clamp(14px,3vw,40px)}
.gsb{width:clamp(130px,19vh,200px);height:clamp(130px,19vh,200px);border-radius:50%;border:5px solid #7FD4FF;background:radial-gradient(circle at 35% 30%,#3B82F6,#1E3A8A);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:inherit;cursor:pointer;transition:transform .2s,box-shadow .2s}.gsb.on{transform:scale(1.14);box-shadow:0 0 0 6px #FFD54A,0 0 40px #FFD54A}.gsn{font-size:clamp(28px,4vh,44px);font-weight:700}.gsi{font-size:clamp(40px,6vh,64px)}.gsv{font-size:clamp(34px,5vh,56px)}
.gso{display:flex;gap:clamp(16px,3vw,40px)}.gsk{min-width:clamp(180px,24vw,280px);min-height:clamp(90px,13vh,130px);border-radius:24px;border:5px solid #fff;font-family:inherit;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:12px;font-size:clamp(28px,4.4vh,46px);font-weight:700}.gsk b{font-size:1.4em}.gsk span{line-height:1.12}.gsk i{display:block;font-style:normal;font-size:.72em;font-weight:800}.gsk.same{background:linear-gradient(#22C55E,#15803D)}.gsk.diff{background:linear-gradient(#F43F5E,#BE123C)}.gsk.ok{box-shadow:0 0 0 6px #FFD54A,0 0 30px #FFD54A}.gsk.no{filter:grayscale(.6);animation:shk .4s}
.gsfb{display:flex;align-items:center;justify-content:center;gap:clamp(12px,3vw,34px);flex-wrap:wrap}.gsf{display:flex;flex-direction:column;align-items:center;background:#ffffff14;border-radius:18px;padding:8px 18px}.gse{font-size:clamp(46px,8vh,84px)}.gsf b{font-size:clamp(40px,7vh,72px);font-family:Andika,sans-serif}.gsf b u{color:#FFE07A;text-decoration-thickness:4px}.gsf i{font-style:normal;font-size:clamp(22px,3.4vh,32px)}.gsf em{font-style:normal;color:#FFE07A;font-size:clamp(26px,4vh,40px);font-weight:700}.gsx{font-size:clamp(30px,5vh,50px);font-weight:700;padding:6px 16px;border-radius:14px}.gsx.y{background:#15803D}.gsx.n{background:#BE123C}
.gcw.ncw{grid-template-columns:1fr 1fr;width:min(100%,900px)}.nao{display:flex;gap:clamp(24px,6vw,90px);justify-content:center;margin-top:clamp(14px,3vh,34px)}.nab{font-family:Andika,'Andika New Basic',sans-serif;font-size:clamp(110px,20vh,190px);line-height:1;min-width:clamp(170px,26vw,300px);min-height:clamp(170px,28vh,300px);border-radius:32px;border:6px solid #fff;background:linear-gradient(160deg,#fff,#E8F0FF);color:#1B2A6B;font-weight:700;cursor:pointer;box-shadow:0 10px 0 rgba(0,0,0,.25)}.nab.ok{background:#2ECC71;color:#fff}.nab.no{background:#FF6B6B;color:#fff}
.gcw{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(10px,2vw,24px);width:min(100%,1100px)}.gcp{position:relative;background:#fff;border:6px solid #fff;border-radius:22px;padding:6px;cursor:pointer;aspect-ratio:200/150;display:flex;align-items:center;justify-content:center;overflow:hidden;font-family:inherit;transition:transform .15s}.gcp:active{transform:scale(.97)}.gcp img,.gcp svg{width:100%;height:100%;object-fit:contain}.gcn{position:absolute;left:8px;top:6px;z-index:2;background:#1E3A8A;color:#fff;border-radius:50%;width:clamp(38px,5vh,52px);height:clamp(38px,5vh,52px);display:flex;align-items:center;justify-content:center;font-size:clamp(22px,3.2vh,32px);font-weight:700}.gcp.ok{border-color:#2BD46A;box-shadow:0 0 30px #2BD46A}.gcp.no{border-color:#F43F5E;animation:shk .4s}
.glph{display:none;color:#FFD54A;font-size:1.2em;margin-right:6px}@media (max-aspect-ratio:1/1){.gcw{grid-template-columns:1fr 1fr}.gsk{min-width:40vw}.wleft .glstep{display:none}.glph{display:inline}}
.gcfb{width:min(60vw,420px);margin:0 auto;background:#fff;border-radius:18px;padding:6px}.gcfb img,.gcfb svg{width:100%;height:auto;display:block}.gcy{display:inline-block;width:clamp(90px,14vh,150px);background:#fff;border-radius:10px;vertical-align:middle;opacity:.8}.gcy img,.gcy svg{width:100%;height:auto;display:block}

@font-face{font-family:Andika;src:url(../words/fonts/andika-700.woff2) format('woff2');font-weight:700}
:root{color-scheme:dark;--gold:#FFD54A;--ok:#2BD46A;--no:#FF5A5A;--line:#2E4058}
*{box-sizing:border-box}
html,body{margin:0;color:#fff;font-family:Andika,"PingFang TC","Microsoft JhengHei",sans-serif;font-weight:700;-webkit-tap-highlight-color:transparent;overflow-x:hidden}
body{min-height:100vh;touch-action:manipulation;background:#070A16 radial-gradient(1200px 700px at 12% -10%,#1E1650 0,transparent 60%) no-repeat;user-select:none;-webkit-user-select:none}
button{font:inherit;font-weight:700;color:#fff;cursor:pointer;touch-action:manipulation}
.scr{max-width:1320px;margin:0 auto;padding:10px 16px 24px}
/* ── 👥 兩人 一台（2026-10-29 第 4 件）── */
.duo{grid-column:1/-1;display:flex;gap:12px;justify-content:center;align-items:center;flex-wrap:wrap;font-size:clamp(20px,2.6vh,26px);color:#BFD3E6}
.duo button{min-height:60px;padding:6px 22px;border-radius:18px;border:3px solid #4A5A6C;background:#1B2633;font-size:clamp(22px,3vh,28px)}.duo button.on{border-color:#FFD54A;background:#3A3010;color:#FFE38A}
#duob{position:fixed;inset:0;z-index:96;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(5,8,20,.9);font-size:clamp(40px,7vh,72px);color:#fff;text-align:center;padding:16px}
#duob.on{display:flex;animation:pop .3s}#duob b{font-size:.6em;color:#FFD54A}#duob .p2,.duoe .p2 b{color:#80D8FF}#duob .p1,.duoe .p1 b{color:#FFD54A}
#duot{display:none}body.duoon #duot{display:inline-flex;font-size:clamp(18px,2.4vh,24px);padding:2px 12px;border-radius:999px;border:2px solid #FFD54A;margin-left:8px}
.duoe{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin:16px 0}.duoe>div{display:flex;flex-direction:column;gap:6px;align-items:center;min-width:260px;padding:16px;border-radius:22px;background:#111A28;border:3px solid #2E4058}
.duoe .big{font-size:clamp(36px,6vh,60px);color:#fff}
/* ── 大廳 ── */
.top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:4px 0}
.top h1{font-size:clamp(34px,5vh,56px);color:var(--gold);margin:0;letter-spacing:.04em;text-shadow:0 4px 0 #6B4A00}
.top .sub{font-size:clamp(20px,2.6vh,26px);color:#BFD3E6}
.home{margin-left:auto;display:inline-flex;align-items:center;min-height:52px;padding:4px 20px;border-radius:16px;background:#1B2633;border:3px solid #4A5A6C;color:#fff;text-decoration:none;font-size:22px}
.xrow{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}
/* 第三十二次 3-(1)：離開 先 問、繼續 上次 的 */
#crgo{position:fixed;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;background:rgba(5,10,25,.9)}.crgob{text-align:center;color:#fff;border:4px solid #FFD54A;border-radius:28px;padding:28px 40px;background:linear-gradient(#24364D,#13203A)}.crgot{font-size:clamp(34px,5vh,54px);font-weight:900;color:#FFE07A;margin:8px 0}
.x5lb #lobby .top,.x5lb #lobby .rule,.x5lb #lobby .grid{display:none}.x5lb #lobby .xrow{display:block;margin:0;padding:0}.x5lb:not(.ing) #xlvT{display:none}.x5end #xlvT{left:8px;transform:none;font-size:22px;padding:3px 14px;border-width:2px}.x5end #xlvT small{display:none}.x5end #endv{padding-top:56px}.x5lb .xoff{margin:22vh auto 0;max-width:900px;font-size:clamp(24px,4vh,34px)}
.x5L{height:calc(100vh - 100px);height:calc(100dvh - 100px);box-sizing:border-box;padding:6px 4px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(9px,2.6vh,30px)}.x5L h2{margin:0;font-size:clamp(34px,7.4vh,68px);color:#FFE13A;text-shadow:0 0 22px rgba(255,213,74,.45);white-space:nowrap}
.x5Lb{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:min(520px,80vw);min-height:clamp(84px,16vh,140px);padding:8px 40px;border-radius:30px;border:4px solid #C9FFD9;background:#2BD46A;color:#04210F;box-shadow:0 0 34px rgba(43,212,106,.55);font-family:inherit;cursor:pointer}.x5Lb b{font-size:clamp(36px,7vh,62px);font-weight:400}.x5Lb small{font-size:clamp(20px,3.2vh,28px)}
.x5Lg{flex:0 1 560px;min-height:0;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:10px 12px;width:min(1180px,96vw)}.x5Lg span{display:flex;flex-direction:column;min-height:0;text-align:center;font-size:clamp(20px,3vh,27px);color:#CFE0FF;white-space:nowrap}.x5Lg i{display:block;flex:1;min-height:30px;margin-bottom:3px;border-radius:14px;border:2px solid #3E6BFF;background:#101B52 center/cover no-repeat}
@media (orientation:portrait){.x5Lg{grid-template-columns:repeat(2,1fr);width:92vw}}@media (orientation:landscape) and (max-height:559px){.x5L{gap:9px}.x5Lb{min-height:70px}}
.xoff{grid-column:1/-1;text-align:center;font-size:clamp(18px,2.4vh,24px);color:#9FB3C8;padding:6px;border:2px dashed #3F6386;border-radius:16px}
#xq{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(5,10,25,.82)}#xq.on{display:flex}
.xqb{width:min(92vw,720px);border-radius:28px;border:4px solid #FFD54A;background:linear-gradient(#24364D,#13203A);padding:22px 20px;text-align:center;box-shadow:0 20px 60px #000a}
.xqi{font-size:64px}.xqh{font-size:clamp(32px,4.6vh,46px);font-weight:900;color:#FFE07A}.xqt{font-size:clamp(22px,3vh,30px);line-height:1.5;margin:10px 0 16px}.xqt b{color:#7BF0A8}
.xqbtn{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}.xqbtn button{min-height:72px;min-width:240px;border-radius:20px;border:0;font-size:clamp(24px,3vh,30px);font-weight:900;color:#fff}
#xstay{background:linear-gradient(#22C766,#128A43)}#xleave{background:#3A4A66}
.xbw{display:flex;flex-direction:column;gap:8px}.xbw .xb{border-color:#2BD46A;background:linear-gradient(#0E5A2E,#06301A);box-shadow:0 0 24px #2BD46A66}
.xb2{min-height:52px;border-radius:16px;border:2px solid #FFD54A88;background:#2A2A3A;color:#FFE07A;font-size:22px;font-weight:800}
.xb{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 10px;border-radius:24px;border:4px solid #FFD54A;background:linear-gradient(#5A3A00,#2A1A00);box-shadow:0 0 24px #FFD54A55;min-height:110px}
.xb b{font-size:clamp(28px,4vh,40px);color:#FFE07A}.xb small{font-size:clamp(18px,2.4vh,22px);color:#FFF3C4}
@media (max-width:640px){.xrow{grid-template-columns:1fr}}
.xpg{font-size:clamp(18px,2.4vh,22px);color:#FFE07A;margin-right:8px;white-space:nowrap}#go .glv{font-size:clamp(30px,5vh,52px);color:#FFE07A;background:#2A1A00;border:3px solid #FFD54A;border-radius:999px;padding:2px 28px;margin-bottom:6px;animation:gpop .6s both}
.xtb{margin:8px auto;border-collapse:collapse;font-size:clamp(20px,2.6vh,26px)}.xtb td,.xtb th{border:2px solid #2E4058;padding:4px 14px}.xtb td.ok{color:#2BD46A}.xsc b{font-size:1.5em;color:#FFE07A}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px;margin-top:12px;perspective:900px}
.gc{display:flex;align-items:center;gap:14px;text-align:left;padding:12px 14px;border-radius:22px;border:3px solid var(--line);background:linear-gradient(#17233A,#0D1525);min-height:104px;transition:transform .18s;transform-style:preserve-3d}
.gc:hover{border-color:var(--gold);transform:rotateX(6deg) translateY(-3px)}.gc:active{transform:scale(.97)}
.gc .bd{flex:0 0 auto;width:74px;height:74px;border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:42px;
  background:linear-gradient(135deg,var(--c2),var(--c1));box-shadow:inset 0 3px 0 rgba(255,255,255,.45),0 7px 0 rgba(0,0,0,.45);animation:bdf 3s ease-in-out infinite}
.gc:nth-child(2n) .bd{animation-delay:-1.4s}
@keyframes bdf{50%{transform:translateY(-4px) rotate(-4deg)}}
.gc b{display:block;font-size:clamp(23px,2.8vh,29px)}.gc small{display:block;font-size:clamp(18px,2.1vh,21px);color:#B7C8DA;line-height:1.4;margin-top:3px}
.gc .best{display:inline-block;margin-top:4px;font-size:18px;color:#FFE07A}
.rule{margin-top:12px;font-size:clamp(19px,2.3vh,23px);color:#9FB4C8;text-align:center}
/* ── 遊戲 HUD ── */
.hud{display:flex;align-items:center;gap:12px;margin:2px 0 6px;flex-wrap:wrap}
.hud .nm{font-size:clamp(22px,3vh,30px);color:var(--gold)}
.hud .dots{display:flex;gap:6px;flex:1;justify-content:center}.hud .dots i{width:22px;height:22px;border-radius:50%;background:#1A2330;border:3px solid #34475C}
.hud .dots i.ok{background:var(--ok);border-color:var(--ok)}.hud .dots i.no{background:var(--no);border-color:var(--no)}.hud .dots i.cur{border-color:var(--gold);box-shadow:0 0 10px var(--gold)}
.hud .sc{font-size:clamp(26px,3.4vh,36px);color:#FFE07A;min-width:4.5em;text-align:right}
.hud .qx{min-height:52px;padding:4px 16px;border-radius:14px;background:#1B2633;border:3px solid #4A5A6C;font-size:20px}
.tmw{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.tm{flex:1;height:16px;border-radius:8px;background:#1A2330;overflow:hidden}.tm i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#FF5A5A,var(--gold),#2BD46A);transform-origin:left}
.tsec{font-size:clamp(26px,3.6vh,38px);color:#fff;min-width:2.2em;text-align:right}.tsec.low{color:#FF6B6B;animation:tl .5s infinite alternate}
@keyframes tl{to{transform:scale(1.18)}}
.how{font-size:clamp(20px,2.6vh,27px);color:#DDE8F3;text-align:center;margin:2px 0 6px}
.stage{position:relative;min-height:62vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,1.6vh,16px)}
.hear{min-height:68px;padding:6px 30px;border-radius:999px;border:0;background:linear-gradient(#2F7BFF,#1452C4);box-shadow:0 6px 0 #0B347E;font-size:clamp(25px,3.4vh,34px)}
.hear:active{transform:translateY(4px);box-shadow:0 2px 0 #0B347E}.hear.on{animation:hr 1s ease-in-out infinite}
@keyframes hr{50%{box-shadow:0 6px 0 #0B347E,0 0 0 14px rgba(47,123,255,.25)}}
/* 加分 */
#gain{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:60;pointer-events:none;text-align:center;display:none}
#gain.on{display:block;animation:gn 1.1s ease-out forwards}
#gain b{display:block;font-size:clamp(60px,11vh,110px);color:#FFE07A;text-shadow:0 6px 0 #6B4A00,0 0 30px #FFD54A}
#gain span{display:inline-block;margin-top:4px;font-size:clamp(20px,2.8vh,28px);background:rgba(0,0,0,.6);padding:4px 14px;border-radius:12px}
@keyframes gn{0%{opacity:0;transform:translate(-50%,-30%) scale(.4)}25%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-80%) scale(1)}}
.boom{position:fixed;z-index:59;pointer-events:none;font-size:34px;animation:bm 1s ease-out forwards}
@keyframes bm{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(.4);opacity:0}}
/* ── 答錯：綠底 詳細解說（老師第 6 點）── */
#fb{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:14px}
#fb.on{display:flex}
#fb .box{width:min(1100px,100%);max-height:100%;overflow:auto;background:linear-gradient(#0E7A3A,#0A5E2D);border:5px solid #7BF0A8;border-radius:28px;padding:clamp(14px,2.4vh,26px) clamp(14px,2.6vw,34px);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.6);animation:fbin .35s ease-out}
@keyframes fbin{from{transform:scale(.85);opacity:0}}
#fb .hd{font-size:clamp(30px,4.6vh,46px);color:#FFE07A;animation:shk .45s}
@keyframes shk{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
#fb .yp{margin:8px auto 0;font-size:clamp(20px,2.8vh,28px);color:#FFD6D6;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
#fb .yp s{color:#FFB3B3;text-decoration-thickness:3px}
#fb .yp canvas{background:#fff;border-radius:10px;height:clamp(70px,11vh,110px);width:auto}
#fb .ca{margin-top:clamp(8px,1.6vh,16px);font-size:clamp(22px,3vh,30px);color:#C8FFD9}
.gls .gw{cursor:pointer;border-radius:10px}.gls .gw.tap{background:rgba(255,224,122,.35);transform:scale(1.12)}
#fb .gls{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:clamp(6px,1vw,16px) clamp(10px,1.6vw,22px);margin:8px 0}
#fb .gw{display:flex;flex-direction:column;align-items:center;min-width:1.2em;transition:transform .2s}
#fb .gw b{font-size:clamp(38px,7.4vh,76px);line-height:1.12;color:#fff;letter-spacing:.01em}
#fb .gw i{font-style:normal;font-size:clamp(22px,3.4vh,34px);color:#FFE07A;min-height:1.3em;white-space:nowrap}
#fb .gw.ct{margin-left:calc(-1 * clamp(10px,1.6vw,22px))}
#fb .gls.spk .gw b{animation:spk 1s ease-in-out}
@keyframes spk{40%{transform:scale(1.12);text-shadow:0 0 22px #fff}}
#fb .ltr{display:flex;align-items:center;justify-content:center;gap:clamp(12px,2vw,30px);margin:6px 0}
#fb .ltr canvas{background:#fff;border-radius:14px;height:clamp(130px,24vh,240px);width:auto}
#fb .ltr .ar{font-size:clamp(40px,7vh,70px)}
#fb .ltr .big{font-size:clamp(80px,16vh,160px);line-height:1;background:#fff;color:#111;border-radius:14px;padding:0 .2em}
#fb .tr{margin-top:6px;font-size:clamp(24px,3.6vh,36px);color:#fff;background:rgba(0,0,0,.25);border-radius:16px;padding:8px 14px;display:inline-block}
#fb .ph{height:clamp(120px,22vh,220px);border-radius:16px;border:4px solid #fff;margin:6px 0}
#fb .ft{margin-top:clamp(10px,1.8vh,18px);display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap}
#fb .n3{display:flex;gap:10px;font-size:clamp(22px,3vh,30px)}#fb .n3 span{width:1.8em;height:1.8em;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.3);border:3px solid #7BF0A8}
#fb .n3 span.on{background:#FFE07A;color:#3A2A00;border-color:#FFE07A;animation:pop .5s}
@keyframes pop{50%{transform:scale(1.25)}}
#fb .nx{min-height:64px;padding:6px 34px;border-radius:999px;border:0;background:linear-gradient(#FFD54A,#E0A800);color:#2A1C00;box-shadow:0 6px 0 #7A5A00;font-size:clamp(25px,3.4vh,34px)}
/* 放不下 ➜ 一級一級縮小（不用捲動）*/
#fb .box.f1 .gw b{font-size:clamp(32px,5.4vh,58px)}#fb .box.f1 .gw i{font-size:clamp(20px,2.7vh,28px)}#fb .box.f1 .ph,#fb .box.f1 .ltr canvas{height:clamp(100px,16vh,170px)}#fb .box.f1 .pc{transform:scale(.8);margin:-14px 0}
#fb .box.f2 .gw b{font-size:clamp(30px,4.4vh,48px)}#fb .box.f2 .gw i{font-size:clamp(19px,2.4vh,24px)}#fb .box.f2 .tr{font-size:clamp(21px,2.9vh,30px)}#fb .box.f2 .pc{transform:scale(.66);margin:-34px 0}#fb .box.f2 .yp .pc{display:none!important}
#fb .box.f3 .gw b{font-size:clamp(26px,3.6vh,40px)}#fb .box.f3 .gw i{font-size:clamp(18px,2.1vh,22px)}#fb .box.f3 .tr{font-size:clamp(19px,2.5vh,26px)}
#fb .say{min-height:56px;padding:4px 22px;border-radius:999px;border:3px solid #fff;background:transparent;font-size:clamp(20px,2.6vh,26px)}
/* ── 結束 ── */
.end{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding-top:2vh}
.end .st{font-size:clamp(60px,11vh,110px);letter-spacing:.1em}
.end .st i{font-style:normal;display:inline-block;animation:stin .6s backwards}
.end .st i:nth-child(2){animation-delay:.25s}.end .st i:nth-child(3){animation-delay:.5s}
@keyframes stin{from{transform:scale(0) rotate(-90deg)}}
.end .big{font-size:clamp(34px,5vh,52px);color:var(--gold)}
.end .wl{display:flex;flex-direction:column;gap:8px;width:min(900px,100%)}
.end .wl div{display:flex;align-items:center;gap:12px;background:#122033;border-radius:14px;padding:8px 14px;font-size:clamp(22px,3vh,30px);text-align:left}
.end .wl button{margin-left:auto;min-height:52px;min-width:60px;border-radius:12px;border:0;background:#1452C4;font-size:24px}
.end .btns{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:6px}
.end .btns button{min-height:68px;padding:6px 30px;border-radius:18px;border:0;font-size:clamp(24px,3.2vh,32px);box-shadow:0 6px 0 rgba(0,0,0,.4)}
.end .b1{background:linear-gradient(#2BD46A,#139447)}.end .b2{background:linear-gradient(#3E8BFF,#1452C4)}
/* ══ 1 🔨 打地鼠 ══ */
.lawn{position:relative;width:min(980px,100%);height:clamp(280px,44vh,440px);perspective:900px}
/* 2026-10-26 第 1-1 點：上面 一排 ＝ 圖（這個 字 是 什麼）＋ 說明 ＋〔🔊 再聽一次〕〔🐢 慢慢 唸〕 */
.q1top{display:flex;align-items:center;justify-content:center;gap:clamp(10px,2vw,24px);flex-wrap:wrap;width:min(980px,100%)}
.q1pic{font-size:clamp(64px,10vh,104px);line-height:1;background:#FFF8E1;border-radius:24px;padding:6px 18px;box-shadow:0 6px 0 #C9A04A;animation:q1p 1.6s ease-in-out infinite}
@keyframes q1p{50%{transform:scale(1.06) rotate(-3deg)}}
.q1t{font-size:clamp(22px,3vh,30px);font-weight:900;line-height:1.35;text-align:left}.q1t b{color:#FFE07A}
.q1btn{display:flex;flex-direction:column;gap:10px}.q1btn .hear{min-height:60px;font-size:clamp(22px,3vh,30px)}.hear.slow{background:linear-gradient(#2BB673,#16804C);box-shadow:0 6px 0 #0B5A33}
.lawn .gr{position:absolute;inset:8% 0 0;border-radius:40px;background:repeating-linear-gradient(90deg,#3FA34D 0 40px,#379745 40px 80px);transform:rotateX(38deg);transform-origin:50% 100%;box-shadow:inset 0 -30px 60px rgba(0,0,0,.35),0 30px 40px rgba(0,0,0,.5)}
.holes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);align-items:end;padding:0 2% 4%}
.hole{position:relative;height:100%;border:0;background:none;padding:0}
.hole .pit{position:absolute;left:8%;right:8%;bottom:6%;height:24%;border-radius:50%;background:radial-gradient(ellipse at 50% 35%,#1A0E05 0,#2E1A0A 55%,#5A3A1A 72%,#3A7A30 74%);}
.hole .mole{position:absolute;left:14%;right:14%;bottom:14%;height:66%;overflow:hidden;border-radius:0 0 30% 30%}
.hole .mb{position:absolute;left:0;right:0;bottom:0;height:100%;transform:translateY(8%);animation:mup 2.6s ease-in-out infinite}
.hole:nth-child(2) .mb{animation-delay:-.7s}.hole:nth-child(3) .mb{animation-delay:-1.4s}.hole:nth-child(4) .mb{animation-delay:-2s}
@keyframes mup{0%,100%{transform:translateY(8%)}45%{transform:translateY(0)}80%{transform:translateY(22%)}}
.mb .body{position:absolute;left:12%;right:12%;bottom:0;height:62%;border-radius:48% 48% 20% 20%;background:radial-gradient(circle at 35% 25%,#B8834F,#8A5A2B 60%,#6A421D)}
.mb .eye{position:absolute;top:22%;width:12%;height:14%;background:#111;border-radius:50%}.mb .eye.l{left:30%}.mb .eye.r{right:30%}
.mb .nose{position:absolute;top:38%;left:44%;width:12%;height:10%;background:#FF7FA0;border-radius:50%}
.mb .sign{position:absolute;z-index:2;left:50%;top:0;transform:translateX(-50%);min-width:62%;height:44%;background:#FFF7DE;border:5px solid #8A5A2B;border-radius:14px;color:#1B1B1B;font-size:clamp(46px,8vh,84px);line-height:1;display:flex;align-items:center;justify-content:center;box-shadow:0 5px 0 rgba(0,0,0,.35)}
.hole.hit .mb{animation:none;transform:translateY(0) scale(1.05,.9)}
.hole.hit .sign{background:#C8FFD9;border-color:#2BD46A}
.hole.miss .mb{animation:none;transform:translateY(0)}
.hole.miss .sign{background:#FFD0D0;border-color:#FF5A5A}
.hammer{position:absolute;font-size:clamp(70px,11vh,110px);pointer-events:none;z-index:5;transform-origin:80% 80%;animation:ham .35s ease-in forwards}
@keyframes ham{from{transform:rotate(-70deg) translate(-20px,-40px)}to{transform:rotate(15deg)}}
/* ══ 2 🟡 小精靈 ══ */
.maze{position:relative;width:min(1000px,100%);height:clamp(320px,52vh,500px);perspective:1000px}
.maze .bd2{position:absolute;inset:0;border-radius:26px;background:#05072A;border:6px solid #3E5BFF;box-shadow:0 0 30px #3E5BFF88,inset 0 0 40px #1F2A8C;transform:rotateX(24deg);transform-origin:50% 100%}
.maze .wall{position:absolute;border:5px solid #3E5BFF;border-radius:14px;box-shadow:0 0 12px #3E5BFF}
.maze .pd{position:absolute;width:12px;height:12px;border-radius:50%;background:#FFE6A8;box-shadow:0 0 8px #FFE6A8;transition:opacity .2s}
.maze .pd.eat{opacity:0}
.cards{position:absolute;left:0;right:0;top:4%;display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(8px,1.6vw,22px);padding:0 3%}
.pc{position:relative;border:0;border-radius:22px;background:#FFFBEF;color:#111;padding:8px 6px;min-height:clamp(170px,30vh,260px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 0 0 5px #FFD23F,0 10px 0 rgba(0,0,0,.4);animation:pcf 2.4s ease-in-out infinite}
.pc:nth-child(2){animation-delay:-.8s}.pc:nth-child(3){animation-delay:-1.6s}
@keyframes pcf{50%{transform:translateY(-6px)}}
.pc.ok{box-shadow:0 0 0 7px #2BD46A,0 0 30px #7BF0A8}.pc.no{opacity:.4}
.tag{width:92%;border-radius:12px;overflow:hidden;border:3px solid #D32F2F;background:#fff}
.tag .tt{background:#D32F2F;color:#fff;font-size:clamp(18px,2.2vh,21px);line-height:1.15;padding:3px 0}.tag .tt b{display:block;font-size:clamp(20px,2.8vh,28px)}
.tag .tn{font-size:clamp(30px,5vh,48px);padding:2px 0 4px}
.cake{position:relative;font-size:clamp(46px,8vh,74px);line-height:1}
.cake .cn{position:absolute;left:50%;top:-.42em;transform:translateX(-50%);font-size:.62em;color:#E21B3C;background:#FFF;border:3px solid #E21B3C;border-radius:12px;padding:0 .18em;line-height:1.1}
.q2sc{position:relative;font-size:clamp(46px,8vh,78px);display:flex;gap:2px;align-items:center;padding-top:.5em}.q2b{position:absolute;right:-.1em;top:-.15em;font-size:max(20px,.48em);background:#fff;border-radius:1em;padding:.08em .35em;box-shadow:0 2px 0 rgba(0,0,0,.25)}.q2b:after{content:'';position:absolute;left:30%;bottom:-.3em;border:.18em solid transparent;border-top-color:#fff}.q2sc .fx{font-size:.55em;align-self:flex-start}
.pac{position:absolute;left:50%;bottom:6%;width:clamp(60px,9vh,90px);height:clamp(60px,9vh,90px);margin-left:calc(clamp(60px,9vh,90px) / -2);transition:left .7s linear,bottom .7s linear,transform .2s;z-index:4}
.pac i{position:absolute;inset:0;border-radius:50%;background:#FFD23F;box-shadow:0 0 18px #FFD23F;animation:chomp .3s linear infinite alternate}
@keyframes chomp{from{clip-path:polygon(50% 50%,100% 20%,100% 0,0 0,0 100%,100% 100%,100% 80%)}to{clip-path:polygon(50% 50%,100% 48%,100% 0,0 0,0 100%,100% 100%,100% 52%)}}
.ghost{position:absolute;bottom:12%;font-size:clamp(40px,6vh,60px);animation:gh 5s linear infinite;z-index:3}
@keyframes gh{0%{left:4%}50%{left:86%}100%{left:4%}}
/* ══ 3 🧸 夾娃娃 ══ */
.claw{position:relative;width:min(1000px,100%);height:clamp(340px,56vh,520px);border-radius:26px;background:linear-gradient(#FFB3D1,#FF6FAE);padding:14px;box-shadow:0 12px 0 #B0306A,0 20px 40px rgba(0,0,0,.5)}
.claw .glass{position:relative;height:100%;border-radius:18px;background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,.06) 40%,rgba(255,255,255,.18));border:4px solid rgba(255,255,255,.7);overflow:hidden}
.claw .rail{position:absolute;left:0;right:0;top:0;height:16px;background:#888;border-bottom:4px solid #555}
.claw .arm{position:absolute;top:12px;left:50%;width:0;transition:left .8s ease-in-out;z-index:6}
.claw .rope{position:absolute;left:-3px;top:0;width:6px;height:40px;background:#555;transition:height .8s ease-in-out}
.claw .hd3{position:absolute;left:-36px;width:72px;height:40px;top:40px;transition:top .8s ease-in-out}
.claw .hd3::before{content:'';position:absolute;left:18px;right:18px;top:0;height:18px;background:#C0C0C0;border-radius:6px;border:3px solid #777}
.claw .hd3 .f{position:absolute;top:14px;width:12px;height:38px;background:#AFAFAF;border:3px solid #666;border-radius:6px;transition:transform .4s}
.claw .hd3 .f.l{left:6px;transform:rotate(28deg);transform-origin:top center}.claw .hd3 .f.r{right:6px;transform:rotate(-28deg);transform-origin:top center}
.claw.grab .hd3 .f.l{transform:rotate(6deg)}.claw.grab .hd3 .f.r{transform:rotate(-6deg)}
.caps{position:absolute;left:0;right:0;bottom:4%;display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(6px,1.2vw,16px);padding:0 2.5%}
.cap{position:relative;border:0;padding:0;background:none;transition:transform .8s ease-in-out}
.cap .cw{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:4/3;border-radius:18px;border:5px solid #fff;background:#FFF6E0;font-size:clamp(50px,9vh,96px);box-shadow:0 8px 0 rgba(0,0,0,.3),0 0 0 4px #B0306A}
.prz .pin .cw{width:clamp(110px,16vh,170px);aspect-ratio:4/3;border-radius:12px;border:4px solid #2BD46A;background:#FFF6E0;display:flex;align-items:center;justify-content:center;font-size:clamp(60px,10vh,100px)}
.q1up{color:#FF6B6B;font-size:1.15em}.mirror.lis{display:flex;align-items:center;justify-content:center}.mlis{width:72%;aspect-ratio:1;border:0;border-radius:50%;background:radial-gradient(#7FD4FF,#1452C4);box-shadow:0 0 30px #7FD4FF;font-size:clamp(60px,10vh,110px)}
.cake6{display:flex;flex-direction:column;align-items:center}.cake6 .objs{gap:2px}.ckb{width:clamp(200px,30vh,300px);height:clamp(70px,11vh,110px);border-radius:14px 14px 22px 22px;background:linear-gradient(#FFB6D5 0 30%,#F7E1B5 30% 60%,#E8A36A 60%);box-shadow:0 8px 0 rgba(0,0,0,.25);position:relative}.ckb i{position:absolute;left:-6%;right:-6%;bottom:-10px;height:14px;border-radius:50%;background:#fff}   /* 蛋糕 自己 畫（🎂 圖示 上面 已經 有 一根 蠟燭，會 數錯）*/
.objs.xdice .dv{width:1em}.objs.xdice{display:grid;grid-template-columns:repeat(3,auto);gap:10px;padding:18px;background:#fff;border-radius:24px;box-shadow:0 8px 0 rgba(0,0,0,.3);width:max-content;margin:0 auto}
.cap img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;border:5px solid #fff;box-shadow:0 8px 0 rgba(0,0,0,.3),0 0 0 4px #B0306A}
.cap.ok img{border-color:#2BD46A;box-shadow:0 0 0 6px #2BD46A,0 0 30px #7BF0A8}.cap.no img{filter:grayscale(.7);opacity:.6}
.chute{position:absolute;right:3%;top:22%;font-size:clamp(28px,4vh,40px);color:#fff;text-shadow:0 2px 0 #B0306A}
/* ══ 4・5 寫字 ══ */
.wrow{display:flex;align-items:center;justify-content:center;gap:clamp(12px,3vw,40px);width:100%}
.wleft{display:flex;flex-direction:column;align-items:center;gap:12px}.wrt{position:relative}
.ltr{display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,2vw,26px);flex-wrap:wrap}.ltf{display:flex;flex-direction:column;align-items:center;gap:4px}.ltf>span{font-size:clamp(20px,2.8vh,28px);font-weight:900;color:#C8FFD9}.ltf>span b{color:#FFE07A}.ltr .ar{align-self:center;font-size:clamp(34px,5vh,50px)}
.pad{position:relative;background:#FFFDF6;border-radius:22px;box-shadow:0 0 0 6px #5FAE3B,0 12px 0 rgba(0,0,0,.4);touch-action:none}
.pad canvas{display:block;border-radius:22px;touch-action:none}
.pad .lnlb{position:absolute;left:10px;font-size:clamp(18px,2.2vh,21px);color:#C62828;background:#fff;padding:0 6px;border-radius:6px;pointer-events:none}
.wbtn{display:flex;gap:14px;justify-content:center;margin-top:12px}
.wbtn button{min-height:64px;padding:4px 26px;border-radius:18px;border:0;font-size:clamp(23px,3vh,30px);box-shadow:0 6px 0 rgba(0,0,0,.4)}
.wbtn .er{background:#4A5A6C}.wbtn .go{background:linear-gradient(#2BD46A,#139447)}
.mc{position:relative;width:clamp(130px,20vh,200px);height:clamp(130px,20vh,200px);transform-style:preserve-3d;transform:rotateX(-22deg) rotateY(-32deg);margin:20px}
.mc .fc{position:absolute;inset:0;background:#8B8B8B;border:4px solid #555;
 background-image:linear-gradient(45deg,#7A7A7A 25%,transparent 25%,transparent 75%,#7A7A7A 75%),linear-gradient(45deg,#7A7A7A 25%,transparent 25%,transparent 75%,#7A7A7A 75%);background-size:40px 40px;background-position:0 0,20px 20px;display:flex;align-items:center;justify-content:center;font-size:clamp(56px,9vh,90px)}
.mc .f1{transform:translateZ(calc(clamp(130px,20vh,200px) / 2))}.mc .f2{transform:rotateY(90deg) translateZ(calc(clamp(130px,20vh,200px) / 2));filter:brightness(.75)}.mc .f3{transform:rotateX(90deg) translateZ(calc(clamp(130px,20vh,200px) / 2));filter:brightness(1.2);background-color:#6BAF4A}
.mc.crack .f1::after{content:'';position:absolute;inset:0;background:linear-gradient(60deg,transparent 45%,#222 46%,#222 48%,transparent 49%),linear-gradient(-30deg,transparent 52%,#222 53%,#222 55%,transparent 56%)}
.mc.brk{animation:brk .6s forwards}
@keyframes brk{to{transform:rotateX(-22deg) rotateY(-32deg) scale(0);opacity:0}}
.loot{font-size:clamp(70px,12vh,120px);animation:lt .6s backwards}.loot small{display:block;font-size:clamp(30px,5vh,50px);color:#fff}
@keyframes lt{from{transform:translateY(40px) scale(.3);opacity:0}}
.cz{display:inline-flex;align-items:center;gap:8px;margin:4px 6px;padding:4px 16px;border-radius:16px;font-size:clamp(26px,4vh,40px);font-weight:800;vertical-align:middle;animation:czP 1.4s ease-in-out infinite;white-space:nowrap}
.cz b{font-size:1.15em}.cz .czk{display:inline-block;font-style:normal;transform-origin:50% 70%}.cz.up .czk{animation:czBig 1.6s ease-in-out infinite;color:#B23A00}.cz.lo .czk{animation:czSm 1.6s ease-in-out infinite;color:#00376B}.cz.up i{animation:czBig 1.6s ease-in-out infinite}.cz.lo i{animation:czSm 1.6s ease-in-out infinite}@keyframes czBig{0%,100%{transform:scale(1)}50%{transform:scale(1.6)}}@keyframes czSm{0%,100%{transform:scale(1)}50%{transform:scale(.55)}}.cz i{font-style:normal;font-family:Andika,sans-serif;font-size:.8em;padding:0 10px;border-radius:10px;background:rgba(0,0,0,.25)}
.cz.up{background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;box-shadow:0 0 0 4px #8A6400,0 0 22px rgba(255,213,74,.7)}.cz.lo{background:linear-gradient(#9FE0FF,#3FA9F5);color:#05213A;box-shadow:0 0 0 4px #0B4F86,0 0 22px rgba(63,169,245,.7)}
.cz.lo i{text-transform:none}@media (max-aspect-ratio:1/1){.cz{font-size:clamp(22px,2.5vh,30px);padding:2px 12px;margin:2px 4px}.cz i{display:none}.wleft .mirror{height:clamp(170px,17vh,220px);width:clamp(140px,13vh,180px)}}@keyframes czP{50%{transform:scale(1.07)}}@media (prefers-reduced-motion:reduce){.cz,.cz .czk,.cz i{animation:none}}
body.lwm .mirror{width:clamp(160px,22vh,230px);height:clamp(210px,30vh,300px)}@media (max-aspect-ratio:1/1){body.lwm .wleft .mirror{width:130px;height:160px}}body.lwm .ask{font-size:clamp(24px,3.4vh,34px)}
.xb.lwb{grid-column:1/-1;background:linear-gradient(#3FA9F5,#1565C0);border-color:#9FE0FF}
.lwi{position:fixed;inset:0;z-index:140;display:flex;align-items:center;justify-content:center;background:rgba(6,10,26,.95);padding:14px}
.lww{width:min(1100px,100%);max-height:100%;overflow:auto;background:#101A33;border:4px solid #FFD54A;border-radius:28px;padding:16px 18px;text-align:center}
.lwh{font-size:clamp(28px,4.4vh,44px);color:#FFE07A;font-weight:800}.lwd{margin:8px 0}.lwd i{display:inline-block;width:18px;height:18px;margin:0 5px;border-radius:50%;background:#2A3A5A}.lwd i.on{background:#FFD54A;box-shadow:0 0 10px #FFD54A}.lwd i.ok{background:#3BD16F}
.lwb{min-height:clamp(260px,40vh,420px);opacity:0;transform:translateY(16px);transition:.45s}.lwb.in{opacity:1;transform:none}
.lwt{font-size:clamp(24px,3.6vh,36px);color:#fff;margin:6px 0 12px}.lwt b{color:#FFE07A}.lwt .rd{color:#FF6B6B}
.lwr{display:flex;flex-wrap:wrap;justify-content:center;gap:16px}.lwc{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;border-radius:18px;border:4px solid #2A3A5A;background:#0B1226;animation:lwIn .5s both}
.lwc:nth-child(2){animation-delay:.5s}.lwc:nth-child(3){animation-delay:1s}.lwc:nth-child(4){animation-delay:1.6s}@keyframes lwIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
.lwc.ok{border-color:#3BD16F}.lwc.no{border-color:#FF5A5A;background:#2A0E0E}.lwc canvas{border-radius:10px}.lwk{font-size:clamp(20px,3vh,30px);color:#fff;font-weight:700}.lwc.no .lwk{color:#FFB4B4}.lwc.ok .lwk{color:#B6FFCB}
.lws{font-family:Andika,sans-serif;font-size:clamp(60px,10vh,110px);color:#fff;line-height:1.1}
.lwbt{display:flex;justify-content:center;gap:16px;margin-top:12px;flex-wrap:wrap}.lwbt button{min-height:70px;min-width:220px;font:inherit;font-size:clamp(24px,3.4vh,34px);font-weight:800;border-radius:20px;border:4px solid #5E7FA8;background:#1B2633;color:#CFE3F5}
.lwbt .b1:disabled{opacity:.45}.lwbt .b1.rdy{background:linear-gradient(#5BE38A,#22A84F);border-color:#B6FFCB;color:#022}
.mirror{position:relative;width:clamp(190px,28vh,280px);height:clamp(250px,38vh,370px);border-radius:50% 50% 46% 46%;background:radial-gradient(ellipse at 40% 30%,#E9E4FF,#9C8CE0 70%);border:12px solid #E0B43A;box-shadow:0 0 0 5px #8A6400,0 0 40px #9C6BFFAA,inset 0 0 30px rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;overflow:hidden}
.mirror::after{content:'';position:absolute;inset:0;background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,.55) 45%,transparent 60%);animation:shine 2.6s infinite}
@keyframes shine{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
.mirror canvas{position:relative;z-index:1}
.ask{font-size:clamp(24px,3.4vh,34px);color:#fff;background:rgba(0,0,0,.35);padding:4px 16px;border-radius:14px}
.ask b{color:var(--gold)}
/* ══ 6 🧱 金幣磚 ══ */
.sky{width:min(1000px,100%);border-radius:24px;background:linear-gradient(#5DBBFF,#A6DDFF);padding:clamp(8px,1.6vh,16px);display:flex;flex-direction:column;align-items:center;gap:clamp(8px,1.4vh,14px);box-shadow:0 10px 0 rgba(0,0,0,.35)}
.objs{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 10px;max-width:640px;font-size:clamp(40px,6.6vh,64px);background:rgba(255,255,255,.55);border-radius:20px;padding:4px 14px}
.objs span{animation:ob .5s backwards}
@keyframes ob{from{transform:scale(0) translateY(-30px)}}
.slots{display:flex;gap:clamp(6px,1vw,12px)}
.slot{width:clamp(56px,8vh,80px);height:clamp(66px,9.4vh,92px);border-bottom:6px solid #1B3A6B;font-size:clamp(46px,7.4vh,72px);color:#0B1A33;display:flex;align-items:flex-end;justify-content:center;line-height:1}
.slot.on{border-color:#E21B3C}
.slot b{animation:fly .35s backwards}.n6w{font-size:clamp(54px,8.6vh,90px);font-weight:700;letter-spacing:.06em;color:#fff}.n6w .n6v{color:#FF6B6B}.slot b.n6v,.n6v{color:#D62828}.slot b.n6s,.n6s{color:#9AA4B2}.qb.n6v{color:#C1121F}@keyframes fly{from{transform:translateY(-120px) scale(.4)}}
.qbs{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(8px,1.4vw,16px);perspective:600px}
.qb{position:relative;width:clamp(72px,10.5vh,104px);height:clamp(72px,10.5vh,104px);border:0;border-radius:10px;background:linear-gradient(#FFC93C,#E59400);box-shadow:inset 0 -8px 0 #A85F00,inset 0 6px 0 #FFE38A,0 7px 0 #5A3300;color:#5A2A00;font-size:clamp(44px,7vh,68px);line-height:1;transform:rotateX(10deg)}
.qb::before,.qb::after{content:'';position:absolute;width:8px;height:8px;border-radius:50%;background:#8A4A00;top:8px;left:8px;box-shadow:calc(clamp(72px,10.5vh,104px) - 32px) 0 0 #8A4A00}
.qb::after{top:auto;bottom:14px}
.qb.bump{animation:bump .3s}@keyframes bump{50%{transform:rotateX(10deg) translateY(-22px)}}
.qb.used{background:linear-gradient(#B8763A,#8A5320);color:transparent;box-shadow:inset 0 -8px 0 #5A3300,0 7px 0 #3A2000}
.qb.bad{animation:shk .4s;background:#888}
.coin{position:fixed;z-index:58;font-size:44px;pointer-events:none;animation:cn .7s ease-out forwards}
@keyframes cn{to{transform:translateY(-120px);opacity:0}}
/* ══ 7 🌱 皮克敏 ══ */
.sent{font-size:clamp(36px,6.4vh,66px);background:#fff;color:#111;border-radius:22px;padding:10px 24px;text-align:center;line-height:1.3;box-shadow:0 8px 0 rgba(0,0,0,.35);max-width:100%}
.sent .gap{display:inline-block;min-width:3.4em;min-height:1.2em;vertical-align:bottom;border:4px dashed #1D6B5A;border-radius:12px;background:#E3FFF6;color:#1D6B5A;padding:0 .2em}
.sent .gap.hot{background:#B6FFE6;border-style:solid;transform:scale(1.06)}
.sent .gap.fill{border-style:solid;background:#C8FFD9;border-color:#2BD46A}
.field{position:relative;width:min(1000px,100%);height:clamp(220px,34vh,320px);border-radius:26px;background:linear-gradient(#8ED16B,#4E9A37);box-shadow:inset 0 -20px 40px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:space-around}
.pk{position:relative;width:clamp(130px,20vw,210px);display:flex;flex-direction:column;align-items:center;touch-action:none;cursor:grab;animation:pkw 1.2s ease-in-out infinite;z-index:2}
.pk:nth-child(2){animation-delay:-.4s}.pk:nth-child(3){animation-delay:-.8s}
@keyframes pkw{50%{transform:translateY(-8px) rotate(3deg)}}
.pk.drag{animation:none;z-index:20;cursor:grabbing}
.pk .wd{background:#FFF7DE;color:#1B1B1B;border:4px solid #7A5A2B;border-radius:14px;padding:4px 12px;font-size:clamp(30px,5vh,48px);white-space:nowrap;box-shadow:0 5px 0 rgba(0,0,0,.3)}
.pk .bdy{position:relative;width:46px;height:70px;margin-top:4px}
.pk .bdy .lf{position:absolute;left:12px;top:-30px;font-size:30px}
.pk .bdy .hd{position:absolute;left:6px;top:0;width:34px;height:34px;border-radius:50%;background:var(--pc)}
.pk .bdy .hd::before,.pk .bdy .hd::after{content:'';position:absolute;top:12px;width:9px;height:11px;border-radius:50%;background:#fff;box-shadow:inset 3px 0 0 #111}
.pk .bdy .hd::before{left:6px}.pk .bdy .hd::after{right:6px}
.pk .bdy .tr{position:absolute;left:14px;top:32px;width:18px;height:34px;border-radius:9px;background:var(--pc)}
.pk.back{transition:transform .4s}
/* ══ 8 舊 的 對戰 畫面（2026-10-25 換成 ⚔ 英文 對決 擂台，下面 .duel）══ */
.arena{position:relative;width:min(1000px,100%);height:clamp(250px,36vh,350px);border-radius:26px;background:linear-gradient(#BEE7FF 0,#E8F8FF 50%,#9BD67A 50%,#6DB54E);overflow:hidden;box-shadow:0 10px 0 rgba(0,0,0,.35)}
.arena .pf{position:absolute;width:34%;height:20%;border-radius:50%;background:rgba(60,110,40,.55)}
.arena .pf.e{right:6%;top:40%}.arena .pf.m{left:6%;bottom:6%}
.mon{position:absolute;font-size:clamp(76px,13vh,130px);line-height:1;transition:transform .25s}
.mon.e{right:13%;top:6%;animation:mb 2s ease-in-out infinite}.mon.m{left:13%;bottom:14%;animation:mb 2s ease-in-out -1s infinite;transform:scaleX(-1)}
@keyframes mb{50%{margin-top:-6px}}
.mon.atk{animation:atk .45s}@keyframes atk{50%{transform:translate(60px,-40px) scaleX(-1)}}
.mon.hurt{animation:hurt .5s}@keyframes hurt{20%,60%{opacity:.2}40%,80%{opacity:1}}
.hp{position:absolute;width:38%;background:#FFFBEF;color:#222;border-radius:12px;padding:4px 10px;font-size:clamp(18px,2.4vh,23px);border:3px solid #444}
.hp.e{left:4%;top:6%}.hp.m{right:4%;bottom:8%}
.hp .bar{height:12px;border-radius:6px;background:#ddd;overflow:hidden;margin-top:3px}.hp .bar i{display:block;height:100%;background:#2BD46A;transition:width .5s}
.bub{position:absolute;left:38%;right:30%;top:36%;background:#fff;color:#111;border-radius:18px;padding:8px 14px;font-size:clamp(26px,4.4vh,42px);text-align:center;border:4px solid #333;line-height:1.25}
.bub::after{content:'';position:absolute;right:-22px;top:30%;border:12px solid transparent;border-left-color:#333}
.bub button{border:0;background:#1452C4;border-radius:10px;font-size:22px;min-height:48px;min-width:52px;vertical-align:middle;margin-left:6px}
.bolt{position:absolute;font-size:80px;pointer-events:none;animation:bolt .5s forwards;z-index:5}@keyframes bolt{from{transform:scale(.2);opacity:1}to{transform:scale(2.4);opacity:0}}
.moves{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(1000px,100%)}
.mv{min-height:clamp(74px,11vh,104px);border:0;border-radius:18px;font-size:clamp(25px,3.8vh,38px);padding:6px 12px;color:#fff;box-shadow:0 6px 0 rgba(0,0,0,.35);text-align:center}
.mv:nth-child(1){background:#E64A3C}.mv:nth-child(2){background:#2F7BFF}.mv:nth-child(3){background:#2AA84A}.mv:nth-child(4){background:#B0731A}
.mv.ok{box-shadow:0 0 0 6px #fff,0 0 30px #7BF0A8}.mv.no{opacity:.35}
.ask8{font-size:clamp(22px,3vh,30px);color:#fff}
.ch8{display:flex;flex-direction:column;gap:clamp(4px,.8vh,10px);width:min(980px,100%);margin:0 auto}
.c8r{display:flex;align-items:center;gap:12px;animation:f8in .5s both}.c8r+.c8r{animation-delay:.6s}.c8r.you{flex-direction:row-reverse}
.c8w{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.c8r.you .c8w{align-items:flex-end}
.c8t{font-size:clamp(19px,2.4vh,24px);font-weight:700}.foe .c8t{color:#FFB0B0}.you .c8t{color:#9EDCFF}
.c8b{position:relative;display:inline-block;max-width:100%;padding:2px 14px;border-radius:20px;background:#fff;color:#111;font-size:clamp(24px,3.6vh,38px);line-height:1.25;border:4px solid #B01030}
.foe .c8b{align-self:flex-start}.you .c8b{border-color:#1E6FD0}
.c8b button{border:0;background:#1452C4;color:#fff;border-radius:10px;font-size:22px;min-height:52px;min-width:56px;vertical-align:middle;margin-left:6px}
.c8q{background:rgba(255,255,255,.12);color:#FFE07A;border:4px dashed #FFE07A;animation:f8q 1s ease-in-out infinite alternate}.c8q.fill{background:#fff;color:#0A6A30;border:4px solid #2BD46A;animation:none}
.mv.mv8{border-radius:22px 22px 22px 6px}
.ch8 .f8p em{display:none}
@media (min-aspect-ratio:1/1){.ch8{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:end}.c8r{animation-delay:0s}.c8r+.c8r{animation-delay:.6s}}
.flow8{display:flex;align-items:center;justify-content:center;gap:clamp(6px,1vw,14px);width:min(980px,100%);margin:0 auto}
.f8c{display:flex;align-items:center;gap:8px;padding:6px 14px 6px 6px;border-radius:999px;background:rgba(255,255,255,.08);border:3px solid #5A6A8A;min-width:0;animation:f8in .5s both}
.f8foe{border-color:#FF6B6B;background:rgba(176,16,48,.28)}.f8you{border-color:#5EC8FF;background:rgba(30,110,200,.28)}.flow8 .f8c:last-child{animation-delay:.9s}
.f8p{position:relative;flex:none}.f8p img{width:clamp(44px,6vh,60px);height:clamp(44px,6vh,60px);border-radius:50%;object-fit:cover;object-position:50% 15%;border:3px solid #fff;display:block}
.f8p em{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);font-style:normal;font-size:18px;line-height:1.1;background:#000;border-radius:6px;padding:0 4px;white-space:nowrap;color:#FFD6D6}.f8p.me em{color:#CFEFFF}
.f8r{font-size:clamp(26px,3.8vh,38px);white-space:nowrap}.f8foe .f8r{color:#FFB0B0}.f8you .f8r{color:#9EDCFF}
.f8l{font-size:clamp(26px,3.8vh,36px);color:#fff;white-space:nowrap;animation:f8q 1s ease-in-out infinite alternate}
.f8q{font-size:clamp(26px,3.8vh,36px);color:#FFE07A;animation:f8q 1s ease-in-out infinite alternate;max-width:none}
.f8a{position:relative;flex:none;width:clamp(40px,6vw,80px);height:8px;border-radius:4px;background:repeating-linear-gradient(90deg,#FFE07A 0 10px,transparent 10px 16px)}.f8a:after{content:'';position:absolute;right:-12px;top:-8px;border:12px solid transparent;border-left:16px solid #FFE07A;border-right:0}
.f8a i{position:absolute;top:-6px;left:0;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 14px #FFE07A;animation:f8run 1.4s .5s ease-in-out infinite}
@keyframes f8in{0%{opacity:0;transform:scale(.6)}100%{opacity:1;transform:none}}@keyframes f8run{0%{left:0;opacity:0}15%{opacity:1}100%{left:calc(100% - 10px);opacity:0}}@keyframes f8q{to{transform:scale(1.18)}}
@media (prefers-reduced-motion:reduce){.f8c,.f8a i,.f8q{animation:none}}
/* ══ 9 🪪 連連看 ══ */
.cn9{position:relative;display:grid;grid-template-columns:1fr minmax(60px,18vw) auto;align-items:center;width:min(1000px,100%)}
.cn9 svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
.idc{display:flex;flex-direction:column;gap:clamp(10px,1.8vh,18px)}
.id{position:relative;display:flex;align-items:center;gap:12px;background:linear-gradient(#E9F6FF,#BFE3FF);color:#0B2A44;border:4px solid #35A7E8;border-radius:18px;padding:8px 54px 8px 12px;min-height:clamp(82px,13vh,120px);text-align:left;font-size:clamp(24px,3.6vh,36px);line-height:1.25}
.id .av{font-size:clamp(44px,7vh,66px)}.id small{display:block;font-size:clamp(18px,2.2vh,22px);color:#0E5C8A;letter-spacing:.08em}
.id .dt,.nb .dt{position:absolute;top:50%;width:34px;height:34px;margin-top:-17px;border-radius:50%;background:#fff;border:6px solid #0E5C8A}
.id .dt{right:-17px}.nb .dt{left:-17px}
.nbs{display:flex;flex-direction:column;gap:clamp(10px,1.8vh,18px)}
.nb{position:relative;width:clamp(96px,14vh,130px);height:clamp(82px,13vh,120px);border:0;border-radius:18px;background:linear-gradient(#FFE38A,#FFC93C);color:#3A2A00;font-size:clamp(50px,8vh,80px);box-shadow:0 6px 0 #A85F00}
.id.sel,.nb.sel{box-shadow:0 0 0 6px #FFD54A,0 0 24px #FFD54A}
.id.ok,.nb.ok{box-shadow:0 0 0 6px #2BD46A}
/* ══ 10 🪂 空投 ══ */
.air{position:relative;width:min(1000px,100%);height:clamp(320px,52vh,480px);border-radius:26px;background:linear-gradient(#2B3A55,#6B7F8F 70%,#8C9A6A 70%,#6E7D4B);overflow:hidden;box-shadow:0 10px 0 rgba(0,0,0,.35)}
.crates{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);padding:0 4%}
.crt{position:relative;border:0;background:none;padding:0;height:100%}
.crt .fall{position:absolute;left:0;right:0;top:0;bottom:0;animation:drop 1.4s cubic-bezier(.3,.7,.4,1) backwards}
.crt:nth-child(2) .fall{animation-delay:.25s}.crt:nth-child(3) .fall{animation-delay:.5s}
@keyframes drop{from{transform:translateY(-110%)}}
.crt .chu{position:absolute;left:50%;top:4%;transform:translateX(-50%);font-size:clamp(60px,10vh,96px);animation:sway 2.4s ease-in-out infinite}
@keyframes sway{50%{transform:translateX(-50%) rotate(6deg)}}
.crt .box3{position:absolute;left:12%;right:12%;bottom:12%;height:42%;transform-style:preserve-3d;transform:rotateX(-12deg)}
.crt .box3 .f{position:absolute;inset:0;border-radius:8px;background:repeating-linear-gradient(90deg,#8C6A3A 0 18px,#7A5A2E 18px 22px);border:6px solid #4A3518;display:flex;align-items:center;justify-content:center}
.crt .box3 .f b{background:#111;color:#FFE07A;border-radius:10px;padding:2px .3em;font-size:clamp(40px,6.6vh,66px);letter-spacing:.06em;font-family:Andika,monospace}
.crt .box3 .t{position:absolute;left:0;right:0;top:-18px;height:24px;background:#6E5228;border:5px solid #4A3518;border-radius:6px;transform-origin:bottom;transition:transform .5s}
.crt.open .box3 .t{transform:rotateX(110deg)}
.crt.ok .box3 .f{box-shadow:0 0 0 6px #2BD46A,0 0 40px #FFE07A}
.crt.no{opacity:.45}.crt.no .box3{animation:shk .4s}
.smk{position:absolute;left:50%;bottom:40%;font-size:60px;animation:smk 1s forwards}@keyframes smk{to{transform:translate(-50%,-80px) scale(2);opacity:0}}
/* ══ 2026-10-25 第二十五次：開場 3 2 1 GO、連對 🔥、彩帶 ══ */
#go{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(20,30,70,.94),rgba(0,0,0,.96));text-align:center;padding:16px}#go.on{display:flex}
#go .gi{font-size:clamp(80px,15vh,150px);animation:gpop .6s both}#go .gn{font-size:clamp(36px,6vh,64px);color:var(--gold);text-shadow:0 4px 0 #6B4A00;animation:gpop .6s .15s both}
#go .gh{font-size:clamp(22px,3.2vh,32px);color:#DDE8F3;margin-top:8px;animation:gpop .6s .3s both}#go .g3{font-size:clamp(110px,22vh,220px);color:#fff;text-shadow:0 0 40px #3E8BFF;margin-top:10px;animation:gpop .5s both}
#go .g3.pp{animation:gpop .5s both}#go .g3.gogo{color:#FFE07A;text-shadow:0 0 50px #FFD54A;animation:ggo .6s both}
@keyframes gpop{from{transform:scale(.2);opacity:0}70%{transform:scale(1.15)}to{transform:none;opacity:1}}@keyframes ggo{from{transform:scale(.3) rotate(-12deg)}60%{transform:scale(1.35) rotate(4deg)}to{transform:scale(1)}}
.cmb{font-size:clamp(22px,3vh,30px);color:#FFB74A;opacity:0;transition:opacity .2s}.cmb.on{opacity:1;animation:cmbp .5s}.cmb.hot{color:#FF5A2A;text-shadow:0 0 14px #FF7A2A;animation:cmbp .5s,cmbf .8s .5s infinite alternate}
@keyframes cmbp{50%{transform:scale(1.4)}}@keyframes cmbf{to{transform:scale(1.12)}}
#cfz{position:fixed;inset:0;pointer-events:none;z-index:95;overflow:hidden}#cfz i{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;animation:cfz 3s linear forwards}@keyframes cfz{to{transform:translateY(110vh) rotate(720deg)}}
/* 1 打地鼠：被打到 ＝ 壓扁 ➜ 眼睛 ✖ ➜ 頭上 星星 轉圈 ➜ 沉下去；打錯 ＝ 吐舌頭 */
.hole .mth{position:absolute;top:56%;left:40%;width:20%;height:7%;border-radius:0 0 50% 50%;background:#5A2A10}
.hole.hit .mb{animation:whk 1.4s forwards}
@keyframes whk{0%{transform:translateY(0)}12%{transform:translateY(10%) scale(1.32,.52)}30%{transform:translateY(0) scale(.9,1.12)}45%{transform:translateY(2%) scale(1.04,.96) rotate(-7deg)}60%{transform:translateY(3%) rotate(7deg)}75%{transform:translateY(4%) rotate(-5deg)}100%{transform:translateY(55%) rotate(0)}}
.hole.hit .eye{background:none}.hole.hit .eye::before{content:'✖';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#111;font-size:clamp(16px,2.6vh,28px);font-weight:900}
.hole.hit .mth{height:12%;border-radius:50%;background:#3A1A08}
.hole .dz{position:absolute;left:50%;top:4%;width:0;height:0;z-index:4;display:none}.hole.hit .dz{display:block}
.hole .dz i{position:absolute;font-style:normal;font-size:clamp(22px,3.6vh,36px);margin:-.6em 0 0 -.5em;animation:orb 1.1s linear infinite}.hole .dz i:nth-child(2){animation-delay:-.37s}.hole .dz i:nth-child(3){animation-delay:-.74s}
@keyframes orb{0%{transform:translate(-46px,0) scale(.8)}25%{transform:translate(0,-16px) scale(.65)}50%{transform:translate(46px,0) scale(.8)}75%{transform:translate(0,16px) scale(1.1)}100%{transform:translate(-46px,0) scale(.8)}}
.hole.miss .mth{height:16%;width:26%;left:37%;background:#3A0A0A;border-radius:0 0 60% 60%}.hole.miss .mth::after{content:'';position:absolute;left:30%;bottom:-40%;width:40%;height:70%;background:#FF6F91;border-radius:0 0 50% 50%}
.hole .hh{position:absolute;left:50%;top:-8%;transform:translateX(-50%) scale(0);background:#fff;color:#C62828;border:4px solid #C62828;border-radius:16px;padding:2px 12px;font-size:clamp(20px,3vh,30px);white-space:nowrap;z-index:5;transition:transform .25s}.hole.miss .hh{transform:translateX(-50%) scale(1)}
.hole.miss .mb{animation:laugh .25s 4 alternate}@keyframes laugh{to{transform:translateY(0) rotate(5deg)}}
.pow{position:absolute;z-index:7;pointer-events:none;transform:translate(-50%,-50%);width:clamp(120px,18vh,180px);height:clamp(120px,18vh,180px);display:flex;align-items:center;justify-content:center;
 background:#FFE07A;clip-path:polygon(50% 0,61% 32%,98% 22%,70% 50%,98% 78%,61% 68%,50% 100%,39% 68%,2% 78%,30% 50%,2% 22%,39% 32%);animation:pow .7s forwards}
.pow b{font-size:clamp(28px,4.6vh,46px);color:#C62828;font-weight:900;transform:rotate(-10deg)}@keyframes pow{0%{transform:translate(-50%,-50%) scale(.2) rotate(-20deg)}30%{transform:translate(-50%,-50%) scale(1.15)}80%{opacity:1}100%{transform:translate(-50%,-50%) scale(1) rotate(8deg);opacity:0}}
.lawn.quake{animation:quake .35s}@keyframes quake{25%{transform:translate(-6px,4px)}50%{transform:translate(6px,-3px)}75%{transform:translate(-3px,2px)}}
/* 2 小精靈（2026-10-26 第二十八次 第 5 點：照 老師 給 的 Wordwall「迷宮 追逐」影片 重做）
   先 看 整張 迷宮（3 張 圖 在 3 個 房間）➜ 3、2、1、GO ➜ 鏡頭 放大 2 倍 跟著 小精靈；右邊 ＝ 🔊、小 地圖、方向鍵 */
.pmrow{display:flex;align-items:stretch;justify-content:center;gap:clamp(10px,1.6vw,22px);width:100%}
.pmv{position:relative;flex:1 1 auto;min-width:0;height:calc(100vh - 235px);min-height:300px;border-radius:20px;background:#03051E;box-shadow:0 0 0 5px #1F2A8C,0 0 30px #3E5BFF66;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.pmv canvas{position:absolute;left:0;top:0}
.pmside{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;flex:0 0 auto}
.pmside .hear{min-height:64px;padding:6px 18px;font-size:clamp(22px,3vh,30px)}
.mmap{display:block;border-radius:12px;background:#03051E;box-shadow:0 0 0 3px #3E5BFF;cursor:pointer;touch-action:none}
@media (orientation:portrait){.pmrow{flex-direction:column}.pmv{flex:0 0 auto;width:100%;height:calc(100vh - 560px)}.pmside{flex-direction:row;flex-wrap:wrap}}
.rmc{position:absolute;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqh;container-type:size;border-radius:14px;background:#FFFBEF;color:#111;box-shadow:0 0 0 4px #FFD23F,0 0 18px #FFD23F99;overflow:hidden;cursor:pointer}
.rmc .tag{width:92%;border-width:2px;border-radius:8px}.rmc .tag .tt{font-size:max(18px,12cqh);line-height:1.1;padding:1px 0;white-space:nowrap}.rmc .tag .tt b{display:inline;font-size:1em;margin-right:.25em}.rmc .tag .tn{font-size:max(18px,26cqh);line-height:1.1;padding:0}
.pmv.ov .rmc .tag .tt{display:none}
.pmv.ov .rmc[data-rm=A]{transform-origin:0 0}.pmv.ov .rmc[data-rm=B]{transform-origin:100% 0}.pmv.ov .rmc[data-rm=C]{transform-origin:50% 100%}
.pmv.ov .rmc{transform:scale(1.8);z-index:7;box-shadow:0 0 0 4px #FFD23F,0 0 0 9px #03051E,0 0 26px #FFD23F}.rmc{transition:transform .5s ease}   /* 2026-11-01 第三十八次 第 2-(2) 點：圖 太 小 ➜ 先 看 整張 的 時候 放大 */   /* 看 整張 迷宮 的 時候 卡片 很小：只 留 名字 和 歲數 */
.rmc .cake{display:flex;align-items:center;gap:4px;font-size:max(18px,30cqh)}.rmc .cake .cn{position:static;transform:none;font-size:max(18px,.85em)}
.rmc .q2sc{font-size:max(20px,min(36cqh,17cqw))}.rmc .q2sc .fx{font-size:max(18px,.5em)}
.rmc.aim{box-shadow:0 0 0 6px #3EC5FF,0 0 26px #3EC5FF}.rmc.eat{animation:rmeat .6s forwards;z-index:7}@keyframes rmeat{40%{transform:scale(1.25)}100%{transform:scale(1.12)}}
.rmc.ok{box-shadow:0 0 0 7px #2BD46A,0 0 34px #2BD46A}.rmc.no{box-shadow:0 0 0 7px #FF5A5A,0 0 34px #FF5A5A}
.pmgo{position:absolute;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;pointer-events:none;font-size:clamp(90px,18vh,190px);font-weight:900;color:#FFD23F;text-shadow:0 0 30px #FFB300,0 8px 0 #7A4A00}
.pmgo:empty{display:none}.pmgo.pp{animation:gpop .5s both}
.pmtip{position:absolute;left:50%;top:6px;transform:translateX(-50%);z-index:8;background:rgba(3,5,30,.9);border:3px solid #FFD23F;border-radius:14px;padding:2px 14px;font-size:clamp(18px,2.4vh,24px);white-space:nowrap;pointer-events:none}   /* 2026-11-01 第三十八次 第 2-(2) 點：移到 上面 中間（走道），不 遮 最下面 的 圖 */
.pmtip:empty{display:none}
.q2how{position:fixed;inset:0;z-index:30;background:rgba(3,5,30,.92);display:flex;align-items:center;justify-content:center;padding:16px}
.q2hb{width:min(860px,100%);background:#0B1250;border:5px solid #FFD23F;border-radius:26px;padding:clamp(14px,2.4vh,28px);display:flex;flex-direction:column;gap:clamp(10px,1.8vh,18px)}
.q2hb h2{margin:0;text-align:center;font-size:clamp(32px,5vh,52px);color:#FFD23F}
.q2s{display:flex;align-items:center;gap:16px;font-size:clamp(24px,3.4vh,36px);font-weight:900;line-height:1.3}.q2s>span{flex:none;width:1.6em;height:1.6em;border-radius:50%;background:#FFD23F;color:#111;display:flex;align-items:center;justify-content:center}.q2s>b{flex:none;font-size:1.6em}.q2s small{font-size:.7em;color:#C8D2FF}.q2s u{color:#7BF0A8}
.q2s .tx{flex:1;min-width:0}.q2demo{position:relative;width:2.4em;height:1.4em;display:inline-block}.q2demo i{position:absolute;font-style:normal;font-size:.7em}.q2demo .dc{right:0;top:0}.q2demo .dp{left:0;bottom:0;animation:q2p 2.4s infinite}.q2demo .dh{right:-.1em;top:.6em;animation:q2h 2.4s infinite}
@keyframes q2p{0%,30%{transform:none}80%,100%{transform:translate(1.9em,-.6em)}}@keyframes q2h{0%{transform:translateY(.5em);opacity:0}15%,30%{transform:none;opacity:1}40%,100%{opacity:0}}
/* 2026-11-01 第三十八次 第 2-(1) 點：小精靈 怎麼 玩 ＝ 秒懂 動畫（迷你 迷宮：聽 ➜ 按 方向 ➜ 走進 對 的 圖；鬼 ＝ 回 起點）*/
.q2an{display:flex;flex-direction:column;align-items:center;gap:10px}.q2mz{position:relative;width:min(520px,80vw);aspect-ratio:13/7;background:#03051E;border-radius:18px;box-shadow:0 0 0 5px #1F2A8C}
.q2mz .w1,.q2mz .w2{position:absolute;background:#0B1250;border:3px solid #3E5BFF;border-radius:8px}.q2mz .w1{left:28%;top:0;width:8%;height:58%}.q2mz .w2{left:64%;top:0;width:8%;height:58%}
.q2mz b{position:absolute;top:6%;width:22%;height:40%;display:flex;align-items:center;justify-content:center;font-size:clamp(40px,7vh,64px);background:#FFFBEF;border-radius:14px;box-shadow:0 0 0 4px #FFD23F}.q2mz .rA{left:3%}.q2mz .rB{left:39%}.q2mz .rC{left:75%}
.q2mz .pm{position:absolute;left:46%;top:72%;width:9%;aspect-ratio:1;border-radius:50%;background:#FFD23F;box-shadow:0 0 14px #FFD23F;transition:left 1.2s linear,top 1s linear}
.q2mz .gh{position:absolute;left:84%;top:70%;font-size:clamp(30px,5vh,46px);opacity:0;transition:left 1.2s linear,opacity .3s}.q2mz .sp{position:absolute;left:46%;top:-26%;font-size:clamp(36px,6vh,54px);opacity:0}.q2mz .hd{position:absolute;left:60%;top:82%;font-size:clamp(34px,5vh,48px);opacity:0}
.q2an.s1 .sp{opacity:1;animation:q2sp .7s ease-in-out infinite alternate}@keyframes q2sp{to{transform:scale(1.25)}}
.q2an.s2 .hd{opacity:1;animation:q2hd .6s ease-in-out 2}.q2an.s2 .pm,.q2an.s3 .pm{left:46%;top:72%}@keyframes q2hd{50%{transform:translateY(-12px)}}
.q2an.s3 .pm{animation:q2pk 1.8s ease-in-out forwards}@keyframes q2pk{0%{left:46%;top:72%}45%{left:46%;top:56%}100%{left:46%;top:22%;transform:scale(1.5)}}.q2an.s3 .rB{box-shadow:0 0 0 7px #2BD46A,0 0 30px #2BD46A}
.q2an.s4 .pm{left:46%;top:72%;background:#FF5A5A}.q2an.s4 .gh{opacity:1;left:56%}
.q2cap{min-height:1.5em;font-size:clamp(30px,4.6vh,46px);font-weight:900;text-align:center;color:#fff}.q2cap u{color:#7BF0A8;text-decoration:none;border-bottom:4px solid #7BF0A8}
.q2go[disabled]{opacity:.35;animation:none}
.q2go{align-self:center;min-height:76px;padding:0 44px;border:0;border-radius:999px;background:linear-gradient(#FFE07A,#FFB300);color:#111;font-size:clamp(28px,4vh,40px);font-weight:900;box-shadow:0 7px 0 #9A6A00;animation:hr 1.2s ease-in-out infinite}
.pac2{position:absolute;z-index:4;transition:none}.pac2 i{position:absolute;inset:0;border-radius:50%;background:#FFD23F;box-shadow:0 0 16px #FFD23F;animation:chomp .22s linear infinite alternate}
.pac2.dl i{transform:scaleX(-1)}.pac2.du i{transform:rotate(-90deg)}.pac2.dd i{transform:rotate(90deg)}.pac2.inv{animation:blink .2s infinite}.pac2.hurt i{animation:none;background:#FF5A5A}@keyframes blink{50%{opacity:.25}}
.pac2.gulp{animation:gulp .45s}@keyframes gulp{50%{transform:scale(1.5)}}
.gst{position:absolute;z-index:3;display:flex;align-items:center;justify-content:center;font-size:clamp(30px,5vh,52px);line-height:1;filter:drop-shadow(0 0 8px #B46BFF)}.gst.g2{filter:drop-shadow(0 0 8px #FF5A8A)}
.pmt{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);z-index:6;background:rgba(0,0,0,.8);border:3px solid #FF5A8A;border-radius:16px;padding:6px 16px;font-size:clamp(22px,3vh,30px);white-space:nowrap;opacity:0;pointer-events:none}.pmt.on{animation:pmt 1.8s forwards}@keyframes pmt{10%,80%{opacity:1}100%{opacity:0}}
.dpad{display:grid;grid-template-columns:repeat(3,clamp(84px,12vh,124px));grid-template-rows:repeat(3,clamp(84px,12vh,124px));gap:6px;flex:0 0 auto;padding:8px;border-radius:50%;background:radial-gradient(circle,#26307A 0 40%,#151B46 70%);touch-action:none;user-select:none;-webkit-user-select:none}   /* 2026-10-30 第三十四次 第 5 點：方向鍵 放大＋整塊 都 可以 按、手指 滑 就 換 方向 */
.dpad button{border:0;border-radius:22px;background:linear-gradient(#3E5BFF,#1F2A8C);box-shadow:0 6px 0 #0B1250;font-size:clamp(40px,6.4vh,62px);touch-action:none}.dpad button.on{transform:translateY(4px);box-shadow:0 2px 0 #0B1250;background:#5D7BFF}
.dpad [data-d=u]{grid-column:2;grid-row:1}.dpad [data-d=l]{grid-column:1;grid-row:2}.dpad [data-d=r]{grid-column:3;grid-row:2}.dpad [data-d=d]{grid-column:2;grid-row:3}
/* 3 夾娃娃 */
.claw .hd3 .ey{position:absolute;left:50%;top:-30px;transform:translateX(-50%);font-size:28px;transition:transform .3s}.claw .hd3.lk .ey{transform:translateX(-62%) scaleX(-1)}.claw .hd3.rk .ey{transform:translateX(-38%)}
.claw .arm{animation:sw3 2s ease-in-out infinite}@keyframes sw3{50%{transform:rotate(3deg)}}.claw.dn .rope{transition:height .9s cubic-bezier(.3,1.4,.5,1)}.claw.dn .hd3{transition:top .9s cubic-bezier(.3,1.4,.5,1)}
.cap.aim img{box-shadow:0 0 0 6px #3EC5FF,0 0 24px #3EC5FF}.cap.wob{animation:wob .5s 2 alternate}@keyframes wob{to{rotate:6deg}}.cap.slip{animation:slip .8s ease-in}@keyframes slip{0%{transform:translateY(-40%) rotate(-10deg)}70%{transform:translateY(4%) rotate(8deg)}85%{transform:translateY(-6%)}100%{transform:none}}
.claw.shake .hd3{animation:shk .4s 2}.chute{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.25);border:4px dashed #fff;border-radius:14px;padding:4px 8px;font-size:clamp(18px,2.4vh,22px)}.chute span{font-size:clamp(28px,4vh,40px)}
.coin3{position:absolute;right:4%;top:4%;font-size:clamp(26px,3.6vh,36px);color:#fff;animation:coin3 1.2s both}.coin3 b{color:#FFE07A}@keyframes coin3{0%{transform:translateY(-60px);opacity:0}40%{transform:none;opacity:1}80%{opacity:1}100%{opacity:0}}
.oops{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%) scale(0);z-index:8;background:#fff;color:#B0306A;border:5px solid #B0306A;border-radius:20px;padding:8px 20px;font-size:clamp(28px,4.4vh,44px);white-space:nowrap;transition:transform .3s}
.oops.on,.oops.win{transform:translate(-50%,-50%) scale(1)}.oops.win{color:#139447;border-color:#2BD46A;display:flex;align-items:center;gap:12px}.oops.win img{height:clamp(80px,14vh,140px);border-radius:12px;border:4px solid #2BD46A}
.ctl3{display:flex;gap:14px;justify-content:center}.ctl3 button{min-height:clamp(60px,8vh,80px);min-width:clamp(80px,11vh,110px);border:0;border-radius:18px;background:linear-gradient(#FF8FC0,#D03C7E);box-shadow:0 6px 0 #8A1E50;font-size:clamp(26px,4vh,40px)}
.ctl3 .gr3{background:linear-gradient(#FFD54A,#E0A800);color:#3A2A00;box-shadow:0 6px 0 #7A5A00;padding:0 26px}.ctl3 button:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.4)}
/* 4 挖礦：3 塊 礦石 配 圖 */
.ores{display:flex;gap:clamp(8px,1.4vw,16px);justify-content:center}.ore{width:clamp(96px,14vh,140px);height:clamp(96px,14vh,140px);border:5px solid #555;border-radius:14px;background:repeating-linear-gradient(45deg,#8B8B8B 0 14px,#7A7A7A 14px 28px);box-shadow:0 7px 0 #3A3A3A;display:flex;align-items:center;justify-content:center}
.ore .oi{font-size:clamp(54px,8.6vh,86px);background:rgba(255,255,255,.75);border-radius:14px;padding:2px 6px}.ore.ok{border-color:#2BD46A;box-shadow:0 0 0 5px #2BD46A,0 0 26px #7BF0A8;animation:bump .4s}.ore.no{border-color:#FF5A5A;animation:shk .4s}
.ore.gone{animation:gone .5s forwards}@keyframes gone{to{transform:scale(0) rotate(30deg);opacity:0}}.ore.crack{animation:bump .3s}.ore.brk{animation:gone .5s forwards}
.pad.lk{opacity:.35;filter:grayscale(1)}.pad.lk::after{content:'先 點 對的 圖';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(26px,4vh,40px);color:#333}
.ask small{display:block;font-size:clamp(18px,2.4vh,24px);color:#FFE07A}
#fb .lnw{background:#7A1020;border-radius:12px;padding:4px 12px;color:#fff}#fb .lnw b{color:#FFE07A}#fb .lnh{font-size:clamp(20px,2.6vh,26px);color:#FFF4C2}#fb .lnh b{color:#FFB300}
#fb .box.f1 .lnw .lnr,#fb .box.f2 .lnw .lnr{display:none}#fb .lnw .lnr{display:inline-block;margin-left:10px;font-size:clamp(16px,1.9vh,20px);color:#FFF4C2;font-weight:700;line-height:1.3}
#fb #mysk canvas{height:clamp(90px,13vh,130px)}
#fb .q9f .gw b{font-size:clamp(28px,4vh,44px)}#fb .q9f .gw i{font-size:clamp(18px,2.4vh,24px)}#fb .q9f .gls{margin:2px 0}
.mirror.magic{animation:mag 1s}@keyframes mag{50%{transform:rotateY(180deg) scale(1.1);box-shadow:0 0 0 5px #8A6400,0 0 80px #FFE07A}}
/* 6 金幣磚 */
.q6h{font-size:clamp(28px,4.6vh,46px);color:#0B1A33;background:#FFF7DE;border-radius:18px;padding:4px 16px;text-align:center;line-height:1.3}.q6h b{color:#C62828}.q6h small{display:block;font-size:clamp(18px,2.4vh,23px);color:#5A4A2A}.q6h .o1{font-size:1.2em}
.q6ex{font-size:clamp(19px,2.6vh,26px);color:#0B1A33;background:rgba(255,255,255,.75);border-radius:14px;padding:4px 12px;text-align:center}.q6ex b{color:#1452C4}
.objs span{position:relative;cursor:pointer}.objs span.cnt::after{content:attr(data-c);position:absolute;right:-6px;top:-6px;min-width:1.2em;height:1.2em;border-radius:50%;background:#E21B3C;color:#fff;font-size:clamp(18px,2.6vh,26px);display:flex;align-items:center;justify-content:center;line-height:1}
.qbw{position:relative;padding-bottom:clamp(54px,8vh,80px)}.hero6{position:absolute;bottom:0;left:50%;pointer-events:none;font-size:clamp(46px,7vh,70px);transform:translateX(-50%);transition:left .25s}.hero6.jp{animation:jp .35s}@keyframes jp{50%{transform:translate(-50%,-55%)}}
/* 7 皮克敏 */
.pk.cheer{animation:cheer .4s 3 alternate}@keyframes cheer{to{transform:translateY(-22px) rotate(-6deg)}}.pk.trip{animation:trip .6s forwards}@keyframes trip{to{transform:rotate(80deg) translateY(10px)}}
.pk .ow{position:absolute;top:-34px;left:50%;transform:translateX(-50%) scale(0);background:#fff;color:#C62828;border:3px solid #C62828;border-radius:12px;padding:0 10px;font-size:clamp(20px,2.8vh,28px);white-space:nowrap;transition:transform .2s}.pk.trip .ow{transform:translateX(-50%) scale(1) rotate(-80deg)}
.sent .gap{position:relative}.bloom{position:absolute;left:50%;top:50%;font-size:clamp(26px,4vh,40px);animation:bloom .9s forwards;pointer-events:none}@keyframes bloom{from{transform:translate(-50%,-50%) rotate(var(--a)) translateY(0) scale(.2)}to{transform:translate(-50%,-50%) rotate(var(--a)) translateY(-70px) scale(1);opacity:0}}
/* 8 ⚔ 英文 對決 擂台 */
.duel{position:relative;width:min(1000px,100%);height:clamp(200px,30vh,330px);border-radius:26px;overflow:hidden;background:linear-gradient(#1A1030 0,#2A1A3A 55%,#3A2A2A 55%,#1A1212);box-shadow:0 10px 0 rgba(0,0,0,.45),inset 0 0 60px #000}
.duel .dbg i{position:absolute;bottom:45%;width:10px;height:60px;background:#5A4A3A}.duel .dbg i::after{content:'🔥';position:absolute;left:50%;top:-34px;transform:translateX(-50%);font-size:30px;animation:fl .4s infinite alternate}.duel .dbg i:nth-child(1){left:6%}.duel .dbg i:nth-child(2){right:6%}@keyframes fl{to{transform:translateX(-50%) scale(1.15)}}
.fig{position:absolute;bottom:6%;display:flex;flex-direction:column;align-items:center;gap:6px;transition:transform .25s}.fig.me{left:6%}.fig.dk{right:6%}
.fcard{width:clamp(84px,13vh,150px);aspect-ratio:3/4.2;border-radius:16px;overflow:hidden;border:4px solid #FFD54A;box-shadow:0 0 24px #FFD54A88;background:#000}.fcard img{width:100%;height:100%;object-fit:cover}
.dksv{width:clamp(120px,19vh,190px);height:auto;filter:drop-shadow(0 0 14px #B01030)}.dkey{animation:dkey 1.4s infinite alternate}@keyframes dkey{to{opacity:.45}}
.hpb{background:rgba(0,0,0,.65);border-radius:12px;padding:2px 10px;min-width:clamp(130px,19vh,190px);font-size:clamp(18px,2.4vh,23px);text-align:center}.hpb .bar{display:block;height:14px;border-radius:7px;background:#333;overflow:hidden;margin-top:3px}.hpb .bar i{display:block;height:100%;background:linear-gradient(90deg,#FF3B3B,#FFB300,#2BD46A);transition:width .5s}
.vs{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:clamp(44px,8vh,80px);color:#FFE07A;text-shadow:0 0 20px #FF7A2A;font-weight:900;animation:vs 1.2s ease-in-out infinite alternate}@keyframes vs{to{transform:translate(-50%,-50%) scale(1.15)}}
.bub8{position:absolute;left:24%;right:24%;top:4%;background:#fff;color:#111;border-radius:18px;padding:6px 14px;font-size:clamp(26px,4.2vh,40px);text-align:center;border:4px solid #B01030;line-height:1.25;z-index:3}
.bub8 small{display:block;font-size:clamp(18px,2.2vh,22px);color:#B01030}.bub8 button{border:0;background:#1452C4;border-radius:10px;font-size:22px;min-height:48px;min-width:52px;vertical-align:middle;margin-left:6px}
.fig.me.dash{animation:dash .55s}@keyframes dash{40%{transform:translateX(min(46vw,420px)) scale(1.1)}100%{transform:none}}.fig.dk.lunge{animation:lunge .55s}@keyframes lunge{40%{transform:translateX(max(-46vw,-420px)) scale(1.1)}100%{transform:none}}
.fig.hurt{animation:hurt8 .6s}@keyframes hurt8{20%,60%{filter:brightness(3) saturate(0);transform:translateX(8px)}40%,80%{filter:none;transform:translateX(-8px)}}.fig.dk.ko{animation:ko 1s forwards}@keyframes ko{to{transform:rotate(80deg) translateY(30%);opacity:.5}}
.slash{position:absolute;right:8%;bottom:20%;width:clamp(160px,26vh,260px);height:clamp(160px,26vh,260px);border-radius:50%;border-top:12px solid #9FE8FF;filter:drop-shadow(0 0 14px #3EC5FF);animation:slash .5s .15s both;z-index:5;pointer-events:none}
.slash.dark{left:8%;right:auto;border-top-color:#B01030;filter:drop-shadow(0 0 14px #FF3B3B)}@keyframes slash{from{transform:rotate(-120deg) scale(.4);opacity:1}to{transform:rotate(60deg) scale(1.1);opacity:0}}
.dmg{position:absolute;right:16%;top:30%;font-size:clamp(40px,7vh,70px);color:#FFE07A;text-shadow:0 0 16px #FF7A2A;font-weight:900;animation:dmg 1s .2s both;z-index:6}@keyframes dmg{from{transform:translateY(20px) scale(.4);opacity:0}30%{transform:scale(1.3);opacity:1}to{transform:translateY(-60px);opacity:0}}
.ko8{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(70px,14vh,140px);color:#FFE07A;text-shadow:0 0 30px #FF3B3B,0 6px 0 #7A1020;font-weight:900;animation:ggo .7s both;z-index:7}
.mv{background:linear-gradient(#3A2A5A,#1E1430)!important;border:3px solid #B46BFF!important;display:flex;align-items:center;justify-content:center;gap:10px}.mv .mi{font-size:1.1em}
#wp{position:fixed;inset:0;z-index:92;display:none;background:rgba(4,6,16,.96);overflow:auto;padding:14px}#wp.on{display:block}
.wpb{max-width:1200px;margin:0 auto;text-align:center}.wpb h2{font-size:clamp(32px,5vh,52px);color:var(--gold);margin:6px 0}
.wpt{display:flex;gap:12px;justify-content:center;margin:8px 0}.wpt button{min-height:60px;padding:4px 22px;border-radius:16px;border:3px solid #4A6A9A;background:#16243C;font-size:clamp(22px,3vh,30px)}.wpt button.on{background:#FFD54A;color:#2A1C00;border-color:#FFD54A}
.wpg{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}.wpg button{border:3px solid #2A3A5A;border-radius:14px;background:#0A0E1A;padding:4px;display:flex;flex-direction:column;align-items:center;gap:2px}.wpg button.on{border-color:#FFD54A;box-shadow:0 0 16px #FFD54A}
.wpg img{width:100%;aspect-ratio:3/4.2;object-fit:cover;border-radius:10px}.wpg span{color:#FFD54A;font-size:18px}
/* 9 證件 連連看（聽力） */
.q9h{display:flex;align-items:center;gap:14px;font-size:clamp(26px,3.8vh,38px)}.q9h b{color:var(--gold);font-size:1.3em}
.id b{font-size:1.25em;color:#0B2A44}.id.bad{box-shadow:0 0 0 6px #FF5A5A}#fb .q9f{border-radius:14px;padding:4px 8px}#fb .q9f.hot{background:rgba(255,224,122,.18);box-shadow:0 0 0 4px #FFE07A}
/* 10 空投 */
.plane{position:absolute;top:3%;left:-15%;font-size:clamp(50px,8vh,80px);animation:plane 1.6s linear forwards;z-index:2}@keyframes plane{to{left:110%}}
.loot2{position:absolute;left:50%;bottom:50%;font-size:clamp(40px,7vh,70px);animation:loot2 1s both}@keyframes loot2{from{transform:translate(-50%,0) scale(.3);opacity:0}50%{opacity:1}to{transform:translate(calc(-50% + var(--dx)),-120px) scale(1.1);opacity:0}}
.smk b{display:block;font-size:clamp(26px,4vh,40px);color:#fff;text-shadow:0 2px 0 #000}
/* 直的 iPad、手機 */
@media (orientation:portrait){.holes{grid-template-columns:repeat(2,1fr);grid-template-rows:1fr 1fr}.lawn{height:clamp(380px,52vh,620px)}.caps{grid-template-columns:repeat(2,1fr)}.claw{height:clamp(440px,58vh,700px)}
 .wrow{flex-direction:column}.wleft{flex-direction:row;flex-wrap:wrap;justify-content:center}.mc{width:120px;height:120px;margin:10px 24px}.mc .fc{font-size:56px}.mc .f1,.mc .f2,.mc .f3{--h:60px}
 .mirror{width:170px;height:220px}.wbtn button{white-space:nowrap}}
@media (orientation:portrait){.mc .f1{transform:translateZ(60px)}.mc .f2{transform:rotateY(90deg) translateZ(60px)}.mc .f3{transform:rotateX(90deg) translateZ(60px)}}
@media (orientation:portrait){.dpad{grid-template-columns:repeat(3,88px);grid-template-rows:repeat(3,88px)}}
@media (max-width:760px){.moves{grid-template-columns:1fr}.bub{left:4%;right:4%;top:auto;bottom:4%}.bub::after{display:none}}
.wbtn button{white-space:nowrap}
/* 第二十七次：記成績 的 那一行 */
body.ing #scbar{display:none!important}
.rcn{font-size:clamp(20px,2.6vh,26px);color:#BFD3E6;text-align:center;margin:4px 0}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01s!important;animation-iteration-count:1!important}}

/* 2026-10-26 第 1-3 點：真的 夾娃娃機 */
.claw{padding:10px 14px 14px;height:clamp(360px,54vh,540px);display:flex;flex-direction:column;gap:8px}.claw .glass{flex:1;height:auto}
.claw .mq{display:flex;align-items:center;justify-content:center;gap:10px;background:#3A0B24;border-radius:14px;padding:4px 10px;box-shadow:inset 0 0 0 3px #FFD23F}.claw .mq b{font-size:clamp(22px,3.4vh,34px);letter-spacing:.08em;color:#FFE07A;text-shadow:0 0 10px #FF6FAE;white-space:nowrap}
.claw .mq .mqb{display:flex;gap:6px;overflow:hidden;flex:1;justify-content:center}.claw .mq .mqb i{flex:none;width:10px;height:10px;border-radius:50%;background:#FFE07A;box-shadow:0 0 8px #FFE07A;animation:bulb .8s steps(1) infinite}@keyframes bulb{50%{background:#FF6FAE;box-shadow:0 0 8px #FF6FAE}}
.claw .caps{right:19%}
.claw .hole{position:absolute;right:2.5%;top:18%;width:14%;height:15%;border-radius:12px;background:rgba(40,0,20,.55);border:4px solid #FFE07A;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFE07A;z-index:3}.claw .hole b{font-size:clamp(18px,2.4vh,24px);letter-spacing:.06em}.claw .hole span{font-size:clamp(20px,3vh,30px);animation:hr 1s ease-in-out infinite}
.claw .tube{position:absolute;right:6.5%;width:6%;top:33%;bottom:17%;border-radius:0 0 10px 10px;background:linear-gradient(90deg,rgba(255,255,255,.55),rgba(255,255,255,.12) 40%,rgba(255,255,255,.45));border:3px solid rgba(255,255,255,.8);border-top:0;overflow:hidden}
.claw .tube i{position:absolute;left:10%;right:10%;height:30%;top:-35%;border-radius:50%;background:radial-gradient(#FFF,#FFE07A 50%,transparent 70%)}.claw.drop .tube i{animation:tubei .7s ease-in forwards}@keyframes tubei{to{top:110%}}
.claw .door{position:absolute;right:2%;bottom:3%;width:15%;height:14%;border-radius:12px;background:#2A0A1A;border:4px solid #C9C9C9;display:flex;align-items:flex-end;justify-content:center;perspective:300px;overflow:visible}
.claw .door span{display:flex;align-items:center;justify-content:center;width:100%;height:70%;background:linear-gradient(#E8E8E8,#9A9A9A);color:#B0306A;font-weight:900;font-size:clamp(18px,2.4vh,24px);border-radius:6px;transform-origin:bottom;transition:transform .35s}.claw.open .door span{transform:rotateX(-75deg)}
.claw .coin3{right:auto;left:3%;top:20px;font-size:clamp(18px,2.6vh,26px);background:rgba(58,11,36,.75);border-radius:12px;padding:2px 10px}
.claw .oops{font-weight:900}
.duel .fcard.foe{border-color:#7A3AB8;box-shadow:0 0 26px #B46BFF}.duel .fcard.foe img{object-position:50% 0}
.rnd8{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);z-index:5;background:#3A1A5A;border:3px solid #FFD23F;border-radius:999px;padding:2px 16px;font-size:clamp(18px,2.4vh,24px);font-weight:900;color:#FFE07A;letter-spacing:.06em}
.nw8{position:absolute;inset:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(20,0,30,.82);animation:nw8 1.6s forwards;pointer-events:none}.nw8 b{font-size:clamp(34px,6vh,64px);color:#FF5AD8;text-shadow:0 0 20px #B46BFF}.nw8 span{font-size:clamp(26px,4vh,40px);color:#fff}@keyframes nw8{0%{opacity:0;transform:scale(1.4)}15%,75%{opacity:1;transform:none}100%{opacity:0}}
.rtry{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);z-index:9;background:#FFF3C4;color:#7A3A00;border:5px solid #FF9800;border-radius:20px;padding:12px 26px;font-size:clamp(28px,4.4vh,44px);font-weight:900;text-align:center;line-height:1.3;animation:rtry .3s cubic-bezier(.3,1.6,.5,1)}.rtry small{display:block;font-size:.55em}@keyframes rtry{from{transform:translate(-50%,-50%) scale(.3)}}.claw.shake .hd3 .ey{font-size:34px}
.ctl3 button{padding:0 18px;font-weight:900;font-size:clamp(22px,3.2vh,32px)}
.przz{position:fixed;inset:0;z-index:40;pointer-events:none;background:rgba(0,0,0,.35);animation:przf .3s}@keyframes przf{from{opacity:0}}
.prz{position:fixed;width:clamp(80px,12vh,120px);height:clamp(80px,12vh,120px);transform:translate(-50%,-50%) scale(.4);transition:left .8s cubic-bezier(.3,1.3,.5,1),top .8s cubic-bezier(.3,1.3,.5,1),transform .8s}
.prz.fly{left:50%!important;top:46%!important;transform:translate(-50%,-50%) scale(1.6) rotate(720deg)}
.prz .ph1,.prz .ph2{position:absolute;left:0;right:0;height:50%;transition:transform .5s}.prz .ph1{top:0;border-radius:999px 999px 0 0;background:linear-gradient(#FF8FC0,#E0408A)}.prz .ph2{bottom:0;border-radius:0 0 999px 999px;background:linear-gradient(#FFF,#DDD)}
.prz.pop .ph1{transform:translateY(-140%) rotate(-30deg)}.prz.pop .ph2{transform:translateY(140%) rotate(20deg)}
.prz .pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(0);display:flex;flex-direction:column;align-items:center;gap:4px;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}.prz.pop .pin{transform:translate(-50%,-50%) scale(1)}
.prz .pin img{width:clamp(110px,16vh,170px);border-radius:12px;border:4px solid #2BD46A;box-shadow:0 0 30px #7BF0A8}.prz .pin b{font-size:clamp(20px,3vh,30px);color:#FFE07A;text-shadow:0 2px 0 #B0306A;white-space:nowrap}

/* 2026-10-26 第 1-6 點：📋 資料表 小幫手 */
.bb9{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,1.4vw,16px);width:min(1100px,100%)}
.bub9{position:relative;display:flex;align-items:flex-start;gap:6px;background:#fff;color:#111;border-radius:18px;padding:8px 10px;box-shadow:0 5px 0 rgba(0,0,0,.3);transition:transform .2s,box-shadow .2s}.bub9.hl{transform:scale(1.04);box-shadow:0 0 0 6px #2BD46A,0 0 24px #7BF0A8}
.av9{font-size:clamp(34px,5vh,50px);line-height:1}.tx9{flex:1;font-size:clamp(20px,2.7vh,27px);line-height:1.3;font-weight:700}.sp9{flex:none;min-width:52px;min-height:52px;border:0;border-radius:14px;background:#2F7BFF;font-size:24px}
.fm9{position:relative;width:min(640px,100%);background:#C67A2A;border-radius:22px;padding:30px 16px 14px;box-shadow:0 8px 0 #7A4610}
.clip9{position:absolute;left:50%;top:-16px;transform:translateX(-50%);width:120px;height:34px;border-radius:10px;background:linear-gradient(#EEE,#AAA);border:3px solid #777}
.ft9{background:#fff;border-radius:12px 12px 0 0;text-align:center;font-weight:900;color:#1E88E5;font-size:clamp(24px,3.4vh,34px);padding:4px}
.fm9 table{width:100%;border-collapse:collapse;background:#fff;color:#111;font-size:clamp(24px,3.4vh,34px)}.fm9 th{background:#F8C8DC;padding:4px}.fm9 th:last-child{background:#D7EBC3}.fm9 td{border:2px solid #888;text-align:center;padding:3px;height:clamp(48px,6.6vh,70px)}.fm9 td.n9{width:2em;color:#1E88E5;font-weight:900}.fm9 td.g9v{font-weight:700}
.sl9{display:inline-flex;align-items:center;justify-content:center;min-width:3.6em;min-height:1.6em;border:3px dashed #1E88E5;border-radius:10px;background:#EAF4FF;font-weight:900}.sl9.ok{border:3px solid #2BD46A;background:#DFFBE9;color:#0A6B33}.sl9.no{border:3px solid #FF5A5A;background:#FFE3E3;color:#B00020}
.tl9{display:flex;gap:clamp(10px,1.6vw,18px);justify-content:center;flex-wrap:wrap}.tile9{min-width:88px;min-height:64px;padding:0 18px;border-radius:16px;background:linear-gradient(#FFE07A,#FFB300);color:#3A2A00;font-size:clamp(26px,3.8vh,38px);font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 0 #9A6A00;touch-action:none;user-select:none;cursor:grab}
.tw9{display:flex;flex-direction:column;align-items:center;gap:2px;background:rgba(255,224,122,.12);border:3px solid rgba(255,224,122,.55);border-radius:20px;padding:6px 14px 4px;width:min(860px,100%)}.tdn9{font-size:clamp(20px,2.6vh,26px);color:#FFE07A;font-weight:700}
.sl9.sel{box-shadow:0 0 0 6px #3EC5FF;background:#D9F2FF}.sl9.k9want{border:3px solid #FF6B6B;background:#FFF1F1;color:#B00020}
.k9{border-radius:9px;padding:0 4px;box-shadow:0 0 0 3px var(--k),0 0 9px var(--k);transition:box-shadow .5s,transform .5s}.k9on .k9{animation:k9in .6s ease-out both}@keyframes k9in{from{box-shadow:0 0 0 0 transparent}}
.k9.k9go{transform:scale(1.12);box-shadow:0 0 0 4px var(--k),0 0 16px var(--k)}.k9.k9ans{background:rgba(255,107,107,.18)}
.ar9{position:fixed;inset:0;pointer-events:none;z-index:30}.ar9 path:first-of-type{}.ar9 svg>path{stroke-dasharray:1400;stroke-dashoffset:1400;animation:ar9 1s ease-out forwards;filter:drop-shadow(0 0 5px rgba(255,107,107,.7))}@keyframes ar9{to{stroke-dashoffset:0}}
.fm9k table{max-width:520px;margin:0 auto}.fm9k .sl9{min-width:3em}.k9g{display:inline-block;padding:0 6px}
.ob9{display:flex;gap:clamp(12px,2vw,22px);justify-content:center;flex-wrap:wrap;margin-top:clamp(8px,1.6vh,16px)}
.o9{min-width:clamp(110px,13vw,170px);min-height:clamp(64px,8.4vh,84px);padding:0 22px;border-radius:18px;border:4px solid #C9A227;background:linear-gradient(#FFE07A,#FFB300);color:#3A2A00;font-size:clamp(30px,4.4vh,44px);box-shadow:0 6px 0 #9A6A00}
.o9.ok{background:linear-gradient(#7BF0A8,#2BD46A);border-color:#BFFFD0}.o9.no{background:linear-gradient(#FF9A9A,#FF5A5A);border-color:#FFC2C2;animation:dcsh .45s}
#wb9{position:fixed;inset:0;z-index:96;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#0E5C8A,#04121F 72%);padding:12px}#wb9.on{display:flex}
.wbw{display:flex;flex-direction:column;align-items:center;gap:clamp(6px,1.4vh,14px);text-align:center;max-width:100%}
.wbh{font-size:clamp(30px,4.6vh,48px);color:#FFE07A}
.wbp{position:relative;animation:wbin .9s cubic-bezier(.3,1.5,.5,1) both}.wbp img{display:block;height:clamp(220px,46vh,520px);max-width:92vw;object-fit:contain;border-radius:14px;box-shadow:0 0 0 6px #fff,0 18px 40px rgba(0,0,0,.6)}
.wbt{position:absolute;top:-14px;right:-14px;background:#FF5A5A;color:#fff;font-size:clamp(20px,2.8vh,28px);padding:4px 14px;border-radius:999px;transform:rotate(6deg);box-shadow:0 4px 0 #A01818;animation:wbtg 1.2s .9s ease-in-out infinite alternate}
@keyframes wbin{0%{opacity:0;transform:translateY(60px) rotate(-8deg) scale(.6)}100%{opacity:1;transform:none}}@keyframes wbtg{to{transform:rotate(-4deg) scale(1.08)}}
.wbs{font-size:clamp(28px,4.4vh,46px);color:#fff;display:flex;flex-wrap:wrap;justify-content:center;gap:0 .3em}.wbs span{opacity:0;animation:wbw .45s both}.wbs b{color:#FFE07A}
@keyframes wbw{0%{opacity:0;transform:translateY(16px) scale(.8)}100%{opacity:1;transform:none}}
.wbk{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;opacity:0;animation:wbw .5s 2.8s both}.wbk span{font-size:clamp(22px,3vh,30px);background:#fff;color:#0B2A44;border-radius:14px;padding:4px 16px;box-shadow:0 4px 0 #7A4610}.wbk b{color:#C2185B}
.wbb{min-height:72px}.wbgo{min-height:72px;padding:0 44px;border-radius:20px;border:4px solid #7BF0A8;background:linear-gradient(#36D27A,#1E9E55);color:#06210F;font-size:clamp(26px,3.6vh,36px);animation:wbw .4s both}
@media (prefers-reduced-motion:reduce){.wbp,.wbt,.wbs span,.wbk,.wbgo{animation:none;opacity:1}}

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
.hmb a.lwhome{display:inline-flex;align-items:center;min-height:clamp(76px,11vh,104px);padding:6px clamp(22px,3vw,40px);border-radius:24px;font-size:clamp(24px,3.4vh,34px);border:4px solid #FFD54A;background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;text-decoration:none;font-weight:700;box-shadow:0 8px 0 #8A6400}
.mirror .mlw{position:absolute;left:6px;top:4px;font-size:clamp(40px,6vh,64px);line-height:1;z-index:2}.mirror.lis{position:relative}
.hmbest{font-size:clamp(22px,3vh,30px);color:#FFE07A}
.hmdue{margin-top:8px;font-size:clamp(26px,3.6vh,36px);color:#fff;background:#3A1420;border:4px solid #FF8A8A;border-radius:18px;padding:6px 18px}.hmdue b{color:#FFE07A}.hmdue.t{background:#14243E;border-color:#7FD4FF;font-size:clamp(22px,3vh,30px)}.hmrv2{margin-top:6px;font-size:clamp(22px,3vh,30px);color:#BFF5D0;background:#0D2A1A;border:3px solid #3BD16F;border-radius:16px;padding:4px 16px}
.hmbo{margin-top:6px;font-size:clamp(20px,2.8vh,26px);color:#FFE9A8}.hmbo b{color:#FFD54A;font-size:1.3em}
.hmrv{display:inline-flex;align-items:center;min-height:56px;margin-top:14px;padding:4px 26px;border-radius:18px;border:3px solid #FFD54A;background:#221B05;color:#FFE9A8;font-size:clamp(20px,2.8vh,26px);font-weight:700;text-decoration:none}
@keyframes hmgo{to{transform:scale(1.05)}}@media (prefers-reduced-motion:reduce){.hmb button{animation:none}}
.tile9.sel{box-shadow:0 0 0 6px #3EC5FF,0 6px 0 #9A6A00}.tile9.drag{z-index:20;position:relative}.tile9.used{visibility:hidden}
.fb9{display:flex;flex-direction:column;gap:6px}
@media (orientation:portrait){.bb9{grid-template-columns:1fr}}
#crw{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(6,10,24,.94)}#crw.on{display:flex}.crb{text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;padding:20px}.cri{font-size:clamp(70px,12vh,120px)}.crt{font-size:clamp(30px,5vh,52px);font-weight:900;line-height:1.35}.crt small{font-size:.6em;color:#B8C4D2;font-weight:700}.crbk{display:inline-flex;align-items:center;min-height:64px;padding:0 30px;border-radius:999px;background:linear-gradient(#FFE07A,#E0A800);color:#3A2A00;font-size:clamp(22px,3vh,30px);font-weight:900;text-decoration:none}
body.crm #lobby .home{display:none}
`;

const BODY = `
<div class="scr" id="lobby">
 <div class="top"><h1>📝 三年級 複習</h1><span class="sub">期中考 範圍 · 10 種 限時 遊戲</span><a class="home" href="../index.html">🏠 首頁</a></div>
 <div class="xrow" id="xrow"></div>
 <div class="grid" id="grid"></div>
 <div class="rule">一回 8 題 · 每題 15 秒（寫字 20 秒）· 答對 而且 愈快 ＝ 分數 愈高</div>
</div>
<div class="scr" id="game" hidden>
 <div class="hud"><span class="nm" id="gnm"></span><span id="duot"></span><span class="dots" id="dots"></span><span class="cmb" id="cmb"></span><span class="sc" id="sc">0</span><button class="qx" id="wsw" hidden>🔄 換 戰士</button><button class="qx" id="qx">⬅ 大廳</button></div>
 <div class="tmw"><div class="tm"><i id="tmb"></i></div><span class="tsec" id="tsec">15</span></div>
 <div class="how" id="how"></div>
 <div class="stage" id="stage"></div>
</div>
<div class="scr" id="endv" hidden><div class="end" id="end"></div></div>
<div id="gain"></div>
<div id="fb"><div class="box" id="fbx"></div></div>
<div id="go"></div><div id="bossfx"></div><div id="coop"></div><div id="wb9"></div><div id="duob"></div><div id="dcl"></div><div id="wp"></div><div id="cfz"></div><div id="crw"></div><div id="xq"><div class="xqb"><div class="xqi">🛑</div><div class="xqh">真的 要 離開 嗎？</div><div class="xqt" id="xqt"></div><div class="xqbtn"><button id="xstay">▶ 繼續 作答</button><button id="xleave">🚪 先 離開</button></div></div></div>`;

const JS = `
${DECX.JS}
${RVX.js}
${require('../score/_actl.js').js}
${require('./_duo.js').js}
${require('./_okv.js').js}
${require('./_earfb.js').js}
${require('./_life.js').js}${require('./_life.js').data([].concat(D.XB.dc, D.XB2.dc, D.FIN.XF.dc), 3)}
${require('../score/_zsp.js').js}
function ZS(s){return window.ZSP&&!(typeof NB!=='undefined'&&NB&&NB.gr===4&&R&&R.bk==='N')?ZSP(s):s}
${require('../score/_wrev.js').js}
${require('../score/_l3.js').js}
${RVX.page({ gr: 'g3', set: 'g3gm_g3m-rv', name: '🏫 三年級 複習｜🎬 秒懂 動畫 突擊 測驗', R: RVR, RF: RVF, setF: 'g3gm_g3f-rv', nameF: '🏁 三年級 期末｜🎬 秒懂 動畫 突擊 測驗' })}
var SCSVG={${SCN.KEYS.map(k => J(k) + ':' + J(SCN.svg(k))).concat(Object.keys(D.FIN.ART.SCENE).map(k => J(k) + ':' + J('<svg class="scv sc-' + k + '" viewBox="0 0 200 130" role="img" aria-label="' + k + '" xmlns="http://www.w3.org/2000/svg">' + D.FIN.ART.SCENE[k] + '</svg>'))).join(',')}};   /* 第六十五次：＋期末 的 一格 漫畫（_fin_art.js）*/
var LW=${J(D.LW)},LWP=${J(D.LWP)},LWM='lw',LWN={lw:['✍️','字母 書寫','看 字母 ➜ 寫 它 的 大寫 或 小寫'],lwh:['✍️','字母 書寫','看 字母 ➜ 寫 它 的 大寫 或 小寫'],la:['🔤','聽 字母 寫','🔊 聽 字母 ➜ 寫 它 的 大寫 或 小寫'],lf:['🎧','聽 字首音 寫','🔊 聽 單字 ➜ 寫 第一個 字母 的 大寫 或 小寫 · 🪄 寫得 愈好 魔法 獎勵 愈 豐盛'],az:['🔠','A～Z 依序 背寫','依 順序 背 寫 26 個 字母：A a ➜ B b ➜ … ➜ Z z（一頁 一個 字母：先 大寫、再 小寫）']},LES=${J(D.LES)},DTUT=${J(D.DTUT)},DCG={id:'dc',ic:'🔓',nm:'句子 解碼 任務',how:'👇 把 中文 方塊 拖到 英文 字 的 正下方（也 可以 先 點 方塊、再 點 格子）· 放對 幾個 ＝ 拿 幾成 分數',t:45,B:[],c1:'#5A2A8C',c2:'#E0A030'};DEC.SIL=${J(D.SIL)};
var CB=${J(D.CB)},CSETS=${J(D.CSETS)},XB=${J(D.XB)},XALL=${J(D.XORD)}.map(function(x){return XB[x[0]][x[1]]}),LVS=null,XB2=${J(D.XB2)},XALL2=${J(D.XORD2)}.map(function(x){return XB2[x[0]][x[1]]}),XBF=${J(D.FIN.XF)},XALLF=${J(D.FIN.XORDF)}.map(function(x){return XBF[x[0]][x[1]]}),FINW=${J(D.FIN.W)},FINIPA=${J(D.FIN.SIPA)},XBFOFF=(function(){Object.keys(XBF).forEach(function(k){XBF[k]=XBF[k].filter(function(q){return !q.off&&!(q.lv&&!/[?&]live=/.test(location.search))})});return 1})(),   /* 2026-11-30 第六十六次：退休 的 題目（off）不 再 出，題號 不 變（老師看板 舊 成績 照樣 對得上）*/GMF=${J(GMF)},LESF=${J(D.FIN.LESF)},PHK0=${J(D.PHK0)},PHKF=${J(D.FIN.KEYS)},   /* 第六十五次：🏁 期末 題庫 F */XBK='A',   /* 2026-10-29 第 3 件：題庫 B ＝ 新 25／新 50（XBK ＝ 'B'）；存 進度、做過 的、最高分、成績 代號 都 分開 */
XA=function(){return XBK==='N'?(NB?NB.Q:[]):XBK==='F'?XALLF:XBK==='G'?GTALL:XBK==='B'?XALL2:XALL},XBX=function(){return XBK==='N'?{}:XBK==='F'?XBF:XBK==='B'?XB2:XB},XS=function(){return XBK==='N'?'v'+NTH:XBK==='F'?'f':XBK==='B'?'n':XBK==='H'?'h':XBK==='G'?'g':''},XNM=function(n){return XBK==='N'&&NB&&NB.x?'3D 闖關 25 題':XBK==='N'?'期末 闖關〔新版〕'+(NNAME[NTH]||''):XBK==='F'?'期末 '+n+' 題 闖關':XBK==='G'?'成長測驗 '+n+' 題 挑戰':XBK==='H'?n+' 題 闖關':(XBK==='B'?'新 ':'')+n+' 題 挑戰'},GM=${J(GM)}, WAR=${J(WAR)}, WARALL=${J(WARALL)}, GL=${J(D.GL)}, PHM=${J(D.PHM)}, CE=${J(D.CE)}, SC=${J(D.SC)}, BOYS=${J(D.BOYS)}, NUMW=${J(D.NUMW)};
${HW.js}
function $(s){return document.querySelector(s)}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
/* ── 聲音：先用預錄的語音檔（慢一點的美式發音），沒有才用瀏覽器語音 ── */
function akey(s){return String(s).replace(/[’]/g,"'").replace(/[=＝≠➜→⇒…＿_　]+/g,' ').replace(/\\s+/g,' ').trim().toLowerCase()}
var AU=null,ST=null,SID=0,PD=null;
/* 2026-10-26 第二十六次 第 1-7 點（老師：答錯頁 正在 唸 的 時候 點〔再聽〕就 當機）：原因 ＝ 新的 唸 把 舊的 停掉，舊的「唸完 以後 要做 的 事」（數 第幾次、出現〔▶ 下一題〕、倒數 繼續）就 不見 了。
   現在 ＝ 被 打斷 的 那一件 事 交給 新的 唸，唸完 一樣 會 做（PD）；換題、回大廳 才 真的 丟掉 */
function stopSay(){if(typeof decStop==='function')decStop();PD=null;SID++;clearTimeout(ST);if(AU){try{AU.pause()}catch(e){}AU=null}try{speechSynthesis.cancel()}catch(e){}}
function aud(t,v){if(v==='S')return '../phonics/au/s_'+t+'.mp3';var F2A=window.F2AU;if(F2A&&XBK==='N'){var k2=akey(t),c2=F2A[(v==='m'||v==='M1'?'m:':'')+k2]||F2A['m:'+k2]||F2A[k2];if(c2)return 'audio/'+(NB&&NB.gr===4?'f4/':'f2/')+c2[0]}if(v==='X'){var xc=String(t).replace(/[^A-Za-z]/g,'').toLowerCase();if(xc.length===1&&typeof GT!=='undefined'&&GT.GTEX&&GT.GTEX.indexOf(xc)>=0)return 'audio/ex/'+xc+'.mp3';v=''}if(v==='M1'||v==='M2'){var X=window[v==='M1'?'ENAUDM':'ENAUDS']||{},y=X[akey(t)];if(y)return 'audio/'+(v==='M1'?'m1/':'m2/')+y[0]}var k=akey(t),A=window.ENAUD||{},W=window.ENAUDW||{},f=A[(v==='m'?'m:':'')+k]||A[k];if(f)return 'audio/'+f[0];f=W[k];return f?'audio/w/'+f[0]:''}
/* 2026-11-03 第四十一次 第 4 點（31124、40204 回家 25 題 做到 一半 當掉）：平板 擋掉 聲音（play() 被拒、語音 引擎 不出聲 也 不 回 onend、網路 慢 檔案 卡住）
   ＝ 以前 一直 等「唸完」➜ 下一題 永遠 不來。現在 每一次 唸 都 有 看門狗：檔案 長度＋2.5 秒、沒有 長度 ＝ 照 字數 估，時間 到 一定 往下 走 */
function say1(t,v,done){var my=SID,f=aud(t,v),ok=false,wd=0,fin=function(){if(ok)return;ok=true;clearTimeout(wd);if(my===SID&&done)done()},
  dog=function(ms){clearTimeout(wd);wd=setTimeout(function(){if(my===SID&&AU===a){try{a.pause()}catch(e){}}fin()},ms)},a=null,est=Math.max(2500,String(t).length*110+1800),bk=function(){if(my!==SID||ok)return;if(v==='S'){fin();return}tts(t,fin,dog)};   /* S ＝ 單獨 的 聲音：檔 壞了 就 跳過，不 用 電腦 語音 唸 字母 名字 */
 if(f){a=AU=new Audio(f);a.onended=fin;a.onerror=bk;a.onloadedmetadata=function(){if(a.duration>0&&isFinite(a.duration))dog(a.duration*1000/(a.playbackRate||1)+2500)};dog(est+4000);
  var p=a.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;bk()});return}
 tts(t,fin,dog)}
function tts(t,fin,dog){if(dog)dog(Math.max(2500,String(t).length*110+1800));try{var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.8;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u)}catch(e){setTimeout(fin,800)}}
function sayList(L,done){var pv=PD;stopSay();var cb=pv||done?function(){if(pv)pv();if(done)done()}:null;PD=cb;var i=0,my=SID;(function nx(){if(my!==SID)return;if(i>=L.length){PD=null;if(cb)cb();return}var x=L[i++];say1(x[1],x[0],function(){ST=setTimeout(nx,450)})})()}
function sayT(t,done){var v=/^(Hi|Hello), I'm (\\w+)/.exec(t);sayList([[v&&BOYS.indexOf(v[2])>=0?'m':'',t]],done)}
/* ── 狀態 ── */
var G=null,R=null,TM={t0:0,used:0,run:false,T:15,raf:0},BUSY=false;
function lobby(){if(CR&&CR.cfg&&CR.cfg.m==='sync')return;shOff();document.body.classList.remove('lwm');decClose();coopStop();$('#xq').classList.remove('on');if(R&&!R.sent&&R.Q&&R.Q.length&&!(R.x&&!R.crs))rec1();if(R&&R.x&&!R.crs&&!R.sent)recPart();   /* 25／50 題 中途 離開 ＝ 存 進度（xSave），做完 才 送 */
 /* 2026-10-26 第二十八次 第 1、2 點：大廳 最上面〔📝 25 題〕〔📝 50 題〕（10 關 連著 玩）*/
 var xk0=XBK;$('#xrow').innerHTML=[[25,'A'],[50,'A'],[25,'B'],[50,'B'],[25,'G'],[25,'F']].map(function(a){XBK=a[1];var n=a[0],bk=' data-bk="'+a[1]+'"',b=ls('g3m_bx'+XS()+n),v=xLoad(n),nm=XNM(n);if(!v)xRemote(n,a[1],xRemoteRe);if(v)return '<div class="xbw"><button class="xb xr" data-xr="'+n+'"'+bk+'><b>▶ 繼續 '+nm+'</b><small>已經 做到 第 '+v.Q.length+' ／ '+n+' 題 · 從 第 '+(v.Q.length+1)+' 題 接著 做</small></button><button class="xb2" data-x="'+n+'"'+bk+'>🔄 重新 開始</button></div>';
   return '<button class="xb" data-x="'+n+'"'+bk+'><b>📝 '+nm+'</b><small>'+(a[1]==='G'?'3 關：🔤 聽寫 字母 15 · 👂 開頭 的 音 6 · 🖼 聽 一句 選 圖 4':a[1]==='F'?'🔓 解碼 8 題＋9 種 遊戲 17 題':'11 關 連著 玩')+' · 每題 '+(100/n)+' 分 · 滿分 100</small>'+(b?'<span class="best">🏆 最高 '+b+' 分</span>':'')+'</button>'}).join('');XBK=xk0;document.body.classList.remove('ing');QID++;stopSay();cancelAnimationFrame(TM.raf);TM.run=false;$('#stage').innerHTML='';$('#go').classList.remove('on');$('#wp').classList.remove('on');$('#game').hidden=true;$('#endv').hidden=true;$('#lobby').hidden=false;$('#fb').classList.remove('on');
 $('#grid').innerHTML=GM.map(function(g,i){var b=ls('g3m_best_'+g.id);return '<button class="gc" data-g="'+i+'" style="--c1:'+g.c1+';--c2:'+g.c2+'"><span class="bd">'+g.ic+'</span><span><b>'+(i+1)+'　'+g.nm+'</b><small>'+g.how+'</small>'+(b?'<span class="best">🏆 最高 '+b+' 分</span>':'')+'</span></button>'}).join('');
 window.scrollTo(0,0)}
function start(i){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();start(i)});return}
 document.body.classList.remove('lwm');document.body.classList.add('ing');   /* 玩 的 時候 登入 那一條 收起來（畫面 不 被 往下 推）*/
 FHP=4;G=GM[i];var qs=shuf(G.B).slice(0,8);R={i:i,qs:qs,k:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now()};
 $('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#gnm').textContent=G.ic+' '+G.nm;$('#how').textContent=G.how;$('#sc').textContent='0';$('#cmb').className='cmb';$('#cmb').textContent='';$('#stage').innerHTML='';
 $('#wsw').hidden=G.id!=='q8';$('#tmb').style.transform='scaleX(1)';$('#tsec').textContent=G.t;var go=function(){goSplash(next)};if(G.id==='q8'&&!ls('g3m_war')&&!rpHero())warPick(go);else go()}
/* ══ 2026-10-29 第三十三次 第 4 件：👥 兩人 一台（老師 1-8）：兩個 人 各 打 自己 的 5 碼＋密碼 ➜ 一人 一題 輪流、題目 不一樣 ➜ 成績、錯題 各 記 各 的 ══
   DUO ＝ {R:[甲 的 R, 乙 的 R], id:[甲, 乙], cur ＝ 現在 輪到 誰, done}；換人 ＝ R、SCID 一起 換（成績、做過 的 題目 都 跟著 人 走）；兩人 一台 不 存 中途 進度 */
var DUO=null,DUOM=0,XQUIET=0;
function duoRow(){return DUOI.row(DUOM)}   /* 2026-11-04 第四十四次 第 4-(1) 點：步驟 條 ① 選 幾個 人 ➜ ② 按 開始（_duo.js DUOI.row）*/
function duoPct(r){var n=r.Q.length,k=0;r.Q.forEach(function(x){k+=x[0]?1:(+x[4]||0)});return {n:n,ok:r.Q.filter(function(x){return x[0]}).length,p:n?Math.round(k/n*1000)/10:0}}   /* 第四十四次 第 4-(2) 點：現場任務 ＝ 正確率 */
function duoNm(id){id=String(id||'');return id.slice(0,3)+' 班 '+(+id.slice(3))+' 號'}
function duoStart(N){var go=function(){var A=SCID;DUOI.login(A,function(){$('#duob').innerHTML='<b>👥 第 2 個 人</b>請 登入（打 自己 的 5 碼＋密碼）';$('#duob').classList.add('on');
   setTimeout(function(){$('#duob').classList.remove('on');scLogin(function(){SCH.close();var B=SCID;SCID=A;scPut('id_g3',A);scPut('last',A);scBar();
     if(!B||B===A){$('#duob').innerHTML='<b>⚠️ 兩個 人 要 不一樣</b>第 2 個 人 請 打 自己 的 號碼';$('#duob').classList.add('on');setTimeout(function(){$('#duob').classList.remove('on')},2200);return}
     duoRun(A,B,N)})},1500)})};   /* 第四十次 4-(2)：先 演 DUOI.login */
 if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();go()});return}go()}
/* 2026-11-01 第三十八次 第 5 點：先 秒懂 說明（g3mid/_duo.js）➜ ☑ 我懂了 ➜ 第 1 次 號碼 小 的 先、第 2 次 號碼 大 的 先 …；〔🔁 再 挑戰 一次〕不用 再 登入 */
function duoQuiet(A,B,go){QUIET.play({who:[A,B].map(function(x){return (+String(x).slice(3))+' 號'}),turn:1,done:go})}   /* 老師 2026-12-29 訊息 143：兩個人都按〔我會用心做到〕才開始 */
function duoRun(A,B,N){var F=DUOI.first(A,B);DUOI.intro(A,B,F,function(){duoQuiet(A,B,function(){XQUIET=1;SCID=A;startX(N);var RA=R;SCID=B;startX(N);var RB=R;XQUIET=0;var c=F===A?0:1;SCID=[A,B][c];R=[RA,RB][c];
   DUO={R:[RA,RB],id:[A,B],cur:c,done:[0,0],st:0,rv:{}};window.DUOLAST={A:A,B:B,N:N};
   document.body.classList.add('ing','duoon');$('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#sc').textContent='0';$('#cmb').className='cmb';$('#stage').innerHTML='';duoTag();duoShow(next)})})}
/* 秒懂 動畫 看完：突擊 測驗 答了 單數 題 ＝ 下一題 換 另一個 人（一人 一題 接 下去）*/
function duoAfterRv(){if(!DUO||DUO.done[1-DUO.cur])return false;R.k--;DUO.sw=0;return duoSw()}
function duoTag(){var t=$('#duot');if(t)t.innerHTML='<span class="'+(DUO.cur?'p2':'p1')+'">👤 '+duoNm(DUO.id[DUO.cur])+'</span>'}
function duoShow(done){var b=$('#duob');b.innerHTML='<b class="'+(DUO.cur?'p2':'p1')+'">👉 請</b>'+duoNm(DUO.id[DUO.cur])+'（'+DUO.id[DUO.cur]+'）作答';b.classList.add('on');setTimeout(function(){b.classList.remove('on');done()},window.__NOGO?50:1300)}
/* 答完 一題 ➜ 換 另一個 人（另一個 人 做完 了 就 不 換）*/
function duoSw(){if(!DUO.st){DUO.st=1;return false}var o=1-DUO.cur;if(DUO.done[o]||DUO.sw){DUO.sw=0;return false}
 R.hp8=HP8;R.fhp=FHP;DUO.cur=o;R=DUO.R[o];SCID=DUO.id[o];HP8=R.hp8||HP8;FHP=R.fhp||FHP;var nk=R.k+1;if(nk<R.qs.length&&R.lvOf[nk]===R.lv){G=(LVS||GM)[R.lv];hudX()}
 $('#sc').textContent=R.score;$('#cmb').className='cmb';duoTag();DUO.sw=1;duoShow(next);return true}
/* 一個 人 做完 ＝ 先 記 他 的 成績（自己 的 號碼）；兩個 人 都 做完 ＝ 兩個 人 的 分數 一起 看 */
function duoEnd1(){var c=DUO.cur;DUO.done[c]=1;DUO.rc=DUO.rc||[];DUO.rc[c]=rec1();var o=1-c;
 if(!DUO.done[o]){R.hp8=HP8;R.fhp=FHP;DUO.cur=o;R=DUO.R[o];SCID=DUO.id[o];HP8=R.hp8||HP8;FHP=R.fhp||FHP;var nk=R.k+1;if(nk<R.qs.length&&R.lvOf[nk]===R.lv){G=(LVS||GM)[R.lv];hudX()}$('#sc').textContent=R.score;duoTag();DUO.sw=1;duoShow(next);return}
 stopSay();cancelAnimationFrame(TM.raf);var D=DUO;DUO=null;SCID=D.id[0];document.body.classList.remove('duoon');$('#game').hidden=true;$('#endv').hidden=false;
 $('#end').innerHTML='<div class="big xsc">👥 兩個人 輪流：📝 '+XNM(D.R[0].x)+'</div><div class="duoe">'+[0,1].map(function(k){var r=D.R[k],ok=r.res.filter(function(x){return x===1}).length;
   var lv=CR&&CR.cfg,P=duoPct(r);return '<div class="'+(k?'p2':'p1')+'"><b>👤 '+duoNm(D.id[k])+'</b><span class="big">'+(lv?P.p:Math.min(100,Math.round(r.score*10)/10))+' 分 ／ 100</span>'+(lv?DUOI.tallyR(D.id[k],k?'p2':'p1',r.Q,P.p):'<span>答對 '+ok+' ／ '+r.x+'</span>')+'<small>'+(D.rc[k]?'📝 記進 成績 了':'⚠️ 沒有 記 成績')+'</small></div>'}).join('')+'</div>'+
  '<div class="dsts" id="dsts"></div><div class="btns"><button id="duore">🔁 再 挑戰 一次</button><button class="b2" id="tolob">🎮 回 大廳</button></div>';window.scrollTo(0,0);confetti();DUOI.status($('#dsts'),D.id);
  /* 第一百二十四次：兩個 人 的 錯題 一起 聽，每 一題 3 次 才能〔🔁 再 挑戰 一次〕*/
  var LW=[];[0,1].forEach(function(k){(D.R[k].wrong||[]).forEach(function(w){if(!w.sl||!w.sl.length)return;LW.push({html:'<span class="'+(k?'p2':'p1')+'">👤 '+duoNm(D.id[k])+'</span>　✅ <b>'+esc(w.show||'')+'</b>',ms:12000,say:function(d){sayList(w.sl,d)}})})});
  if(LW.length){var lh=document.createElement('div');lh.className='l3box';var ds=$('#dsts');ds.parentNode.insertBefore(lh,ds);L3.run({host:lh,items:LW,lock:[$('#duore')],noteBefore:ds,stop:stopSay})}}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#duore')&&window.DUOLAST){var L=DUOLAST;SCID=L.A;duoRun(L.A,L.B,L.N)}});
/* 開場：遊戲 圖示＋名字＋怎麼玩 ➜ 3、2、1、GO!（2026-10-25 第二十五次：比較 刺激；window.__NOGO ＝ 量測 跳過）*/
/* 2026-10-30 第三十四次 第 6 點（老師：資料表 小幫手 一開始 獨立 頁「這一關 的 題目 是 根據 習作 21 頁 改編」＋習作 21 頁 截圖）：
   每一次 進 這一關（大廳 玩、25／50 題 第 N 關、現場任務）都 先 這一頁；倒數 還 沒 開始；圖 飛進來 ➜ 字 一個 詞 一個 詞 亮 ➜ 2.6 秒 才 有〔▶ 開始〕。window.__NOWB ＝ 量測 跳過 */
function wb9(done){if(window.__NOWB){done();return}var o=$('#wb9'),my=R;o.innerHTML='<div class="wbw"><div class="wbh">📋 資料表 小幫手</div><div class="wbp"><img src="img/workbook_p21.webp" alt="習作 21 頁"><span class="wbt">📖 習作 第 21 頁</span></div>'+
  '<div class="wbs">'+['這一關','的','題目','是','根據','<b>習作 21 頁</b>','改編'].map(function(w,i){return '<span style="animation-delay:'+(1.1+i*.22)+'s">'+w+'</span>'}).join('')+'</div>'+
  '<div class="wbk"><span>Name ➜ <b>Age</b></span><span>Age ➜ <b>Name</b></span></div><div class="wbb" id="wbb"></div></div>';o.classList.add('on');
 /* 2026-10-31 C42 Q2 乙：〔⏸️ 暫停〕〔🔁 再播一次〕〔🐢 慢速〕（score/_actl.js）*/
 ACTL.on(o.querySelector('.wbw'),function(){wb9(done)});
 ACTL.T(function(){if(R!==my||!o.classList.contains('on'))return;var b=H('button','wbgo','▶ 開始');b.onclick=function(){ACTL.off();o.classList.remove('on');o.innerHTML='';done()};$('#wbb').appendChild(b)},window.__WBK!=null?window.__WBK:2600)}
function goSplash(done){shNew(R.lv);if(G&&G.id==='q9'&&!R.wbDone){R.wbDone=1;wb9(function(){goSplash(done)});return}if(window.__NOGO){done();return}var o=$('#go'),my=R,bs=isBoss(R.lv);if(R.x){R.bhp=bs?R.lvOf.filter(function(l){return l===R.lv}).length:0;R.bmax=R.bhp}
 /* 2026-10-31 C42 6B（老師 選 B：只 加油、不扣分、不加分）：🗺 闖關 地圖（做完 ✔ 綠、現在 金色、👾 魔王 關 紫）＋ 👾 每 4 關 魔王 關 */
 var map=R.x?'<div class="lmap">'+(LVS||GM).map(function(x,i){return (i?'<i class="lpth'+(i<=R.lv?' on':'')+'"></i>':'')+'<span class="lnd'+(i<R.lv?' ok':i===R.lv?' cur':'')+(isBoss(i)?' bs':'')+'">'+(i<R.lv?'✔':isBoss(i)?'👾':x.ic)+'<small>'+(i+1)+'</small></span>'}).join('')+'</div>':'';
 o.innerHTML='<div class="gw0">'+map+(R.x?'<div class="glv">'+(bs?'👾 魔王 關！':'')+'第 '+(R.lv+1)+' 關 ／ '+(LVS||GM).length+'</div>':'')+'<div class="gi">'+(bs?'👾':G.ic)+'</div><div class="gn">'+esc(G.nm)+'</div><div class="gh">'+(bs?'答對 一題 ＝ 打 魔王 一下 💥（魔王 有 '+R.bhp+' 滴 血；答錯 不 扣分）':esc(G.how))+'</div><div class="g3" id="g3">3</div></div>';o.classList.add('on');var n=3;
 var t=setInterval(function(){var c=$('#g3');if(R!==my||!c||$('#game').hidden){clearInterval(t);o.classList.remove('on');return}n--;if(n>0){c.textContent=n;c.classList.remove('pp');void c.offsetWidth;c.classList.add('pp')}else if(n===0){c.textContent='GO!';c.classList.add('gogo')}else{clearInterval(t);o.classList.remove('on');done()}},650)}
function isBoss(lv){return !!(R&&R.x&&!shOn()&&(lv+1)%4===0)}
function bossHit(){var b=$('#bossfx');if(!b)return;b.innerHTML='<span class="bm">👾</span><span class="bx">💥</span>'+(R.bhp<=0?'<span class="bk">🎉 魔王 倒 了！</span>':'');b.className='on'+(R.bhp<=0?' ko':'');setTimeout(function(){b.className=''},R.bhp<=0?1600:700)}
function bossHud(){if(!R||!R.x||!R.bmax)return;var h='';for(var i=0;i<R.bmax;i++)h+=i<R.bhp?'❤':'🖤';$('#gnm').textContent='第 '+(R.lv+1)+' 關 · 👾 魔王 '+h}
/* 🏫 全班 合作 進度條（⚡ 現場任務 的 挑戰）：每 5 秒 看 一次 全班 答對 幾題，目標 ＝ 加入 的 人 ✕ 題數 ✕ 7 成（只 加油，不 影響 分數）*/
var COOP=null;
function coopStart(){coopStop();if(!CR||!CR.room||typeof LDB==='undefined'||!LDB.on()||!R||!R.x||!LDB.poll)return;var x=R.x,bar=$('#coop');
  COOP=LDB.poll('rooms/'+CR.room+'/crp',5000,function(v){var n=0,ok=0;Object.keys(v||{}).forEach(function(k){var o=v[k];if(o&&o.t===CR.t){n++;ok+=+o.okt||+o.ok||0}});if(!n)return;var goal=Math.max(1,Math.round(n*x*.7)),pc=Math.min(100,Math.round(ok/goal*100));
    bar.innerHTML='<span>🏫 全班 合作：答對 <b>'+ok+'</b> ／ 目標 '+goal+' 題</span><span class="cb"><i style="width:'+pc+'%"></i></span>'+(pc>=100?'<span>🎉 達成！</span>':'');bar.classList.add('on')})}
function coopStop(){if(COOP){try{COOP()}catch(e){}COOP=null}var b=$('#coop');if(b){b.classList.remove('on');b.innerHTML=''}}
function RK(){return R.gk!=null?R.gk:R.k}   /* 這一關 的 第幾題（25／50 題 挑戰 一關 一關 算）*/
function dots(){$('#dots').innerHTML=(R.x?'<span class="xpg">📝 '+(R.k+1)+' ／ '+R.qs.length+'</span>'+(R.rt&&R.rt[R.k]?RND.tag():''):'')+R.qs.map(function(q,k){if(R.x&&R.lvOf[k]!==R.lv)return '';return '<i class="'+(R.res[k]===1?'ok':R.res[k]===0?'no':k===R.k?'cur':'')+'"></i>'}).join('')}
/* 換 題目、回 大廳 ＝ QID ＋1：上一題 還沒 跑完 的 動畫（夾娃娃、打地鼠…）不會 算到 下一題 */
var QID=0;function later(fn,ms){var id=QID;return setTimeout(function(){if(id===QID)fn()},ms)}
function next(){if(DUO&&duoSw())return;if(shFin(next))return;if(pkFin(next))return;QID++;PD=null;R.retry=0;R.k++;BUSY=false;R.ts=Date.now();if(R.k>=R.qs.length){end();return}R.q=R.qs[R.k];
 /* 25／50 題：換 關 ＝ 換 遊戲 ➜ 第 N 關 的 開場 3 2 1 GO（第一次 玩 擂台 先 選 戰士）*/
 if(R.x){var lv=R.lvOf[R.k];if(lv!==R.lv){R.lv=lv;R.gk=0;for(var j=0;j<R.k;j++)if(R.lvOf[j]===lv)R.gk++;R.q2how=0;G=(R.x&&LVS?LVS:GM)[lv];$('#stage').innerHTML='';hudX();var go=function(){rvaGo(G.id,function(){goSplash(nextR)})};   /* 2026-10-31 第三十六次 第 1 點：每 換 一關 先 演 這個 題型 的 秒懂 複習 動畫（隨時 突擊 測驗）*/
   if(G.id==='q8'){FHP=Math.max(1,Math.ceil(R.cnt[lv]/2));if(!ls('g3m_war')&&!rpHero()){warPick(go);return}}go();return}R.gk++}
 nextR()}
function nextR(){if(shOn())F2SH.calm();if(G.id==='dc'&&R.q.u!==R.dcu&&(R.rn>1||CR&&CR.cfg&&!window.__RVLIVE))R.dcu=R.q.u;   /* 第八十三次：第 2 次 以後 不 演 解碼 教學、秘笈 */   /* 2026-11-02 第四十次 第 4-(5) 點：⚡ 現場任務 不 演 解碼 教學、解碼 秘笈 */
if(G.id==='dc'&&R.q.u!==R.dcu){var tut=R.dcu==null;R.dcu=R.q.u;$('#stage').innerHTML='';var les=function(){decLesson((R.bk==='F'?LESF:LES[R.bk==='B'?'B':'A'])[R.q.u],nextR)};if(tut&&!window.__NOTUT)decTut(DTUT,les);else les();return}   /* 2026-10-30 第 9-(5) 點：這一場 第一題 解碼 前 ＝ 先 教 怎麼 拖、中英 順序（decTut）*/
R.ts=Date.now();R.pre=null;R.frac=0;dots();$('#stage').innerHTML='';if(typeof DFX!=='undefined')DFX.clean($('#stage'));$('#how').textContent=R.q.how||G.how;REN[G.id](R.q,$('#stage'));tStart(XBK==='N'?nT():G.t)}   /* q.how ＝ 這一題 問法 不一樣（大寫、用 聽 的）*/
function hudX(){$('#gnm').textContent='第 '+(R.lv+1)+' 關 · '+G.ic+' '+G.nm;setTimeout(bossHud,0);$('#how').textContent=G.how;$('#wsw').hidden=G.id!=='q8';$('#tmb').style.transform='scaleX(1)';$('#tsec').textContent=G.t}
/* ══ 2026-10-27 第三十二次 第 3-(1) 點（老師：點〔離開〕就 前功盡棄）══
   25／50 題：每 答 一題 自動 存 在 這台 平板（g3m_xs25_5碼）；按〔✕ 離開〕先 問「真的 要 離開 嗎？」；
   大廳〔▶ 繼續 25 題 挑戰〕＝ 從 下一題 接著 做（分數、答對 幾題 接著 算），做完 才 送 成績；〔🔄 重新 開始〕＝ 丟掉 存 的。
   3-(2)：這一位 做過 的 題目（g3m_seen_5碼）先 不出，全部 做過 才 重新 洗 */
function xKey(n){return 'g3m_xs'+n+XS()+'_'+((typeof SCID!=='undefined'&&SCID)||'0')}
function xSave(){if(!R||!R.x||R.crs||DUO)return;try{ls(xKey(R.x),JSON.stringify({rn:R.rn,rt:R.rt,pv:R.pv,pu:R.pu,x:R.x,qi:R.qs.map(function(q){return XA().indexOf(q)}),lvOf:R.lvOf,cnt:R.cnt,nsim:R.nsim,score:R.score,res:R.res,wrong:R.wrong,Q:R.Q,t0:R.t0,t:Date.now(),ct:CR&&CR.t||0,lo:R.bk==='N'&&LVS?LVS.map(function(s){for(var k in NL)if(NL[k]===s)return k;return ''}):0}))}catch(e){}}
function xLoad(n){try{var v=JSON.parse(ls(xKey(n))||'null');if(!v||v.x!==n||!v.Q||v.Q.length>=v.qi.length||Date.now()-v.t>14*864e5||v.qi.some(function(i){return i<0||!XA()[i]}))return null;return v}catch(e){return null}}
/* 2026-11-03 第四十二次 第 5 點（老師 選「長 的 任務 換 平板 也 可以」）：這台 平板 沒有 存 ＝ 問 伺服器 有沒有 做到 一半 的 進度 ➜ 有 ＝ 存 到 這台、按鈕 變〔▶ 繼續〕*/
/* 2026-11-10 第四十六次（老師：400 課後班 要 做 成長測驗）：四年級 的 班 從 ⚡ 現場任務 進來（?live=04xx）＝ 這一頁 當 四年級（SCG 4），成績 g4gm_g3m-g25（伺服器：題組 年級 ＝ 登入 年級）*/
function GPF(bk){return 'g'+(typeof SCG!=='undefined'&&SCG===4?4:3)+'gm_'+((bk||XBK)==='F'||(bk||XBK)==='N'?(typeof SCG!=='undefined'&&SCG===4&&(bk||XBK)==='N'?'g4f':'g3f'):'g3m')+'-'}   /* 第六十五次：🏁 期末 ＝ g3gm_g3f-f25 */
function xRemote(n,bk,cb){var XRM=window.XRM||(window.XRM={}),id=(typeof SCID!=='undefined'&&SCID)||'',set=GPF(bk)+(bk==='F'?'f':bk==='B'?'n':bk==='H'?'h':bk==='G'?'g':'x')+n,k=set+'|'+id;if(!id||typeof scProg!=='function'||XRM[k])return;XRM[k]=1;
  scProg(set,function(b){if(!b)return;var o=XBK;XBK=bk;var ok=false;try{if(!xLoad(n)){localStorage.setItem(xKey(n),b);ok=!!xLoad(n);if(!ok)localStorage.removeItem(xKey(n))}}catch(e){}XBK=o;if(ok&&cb)cb()})}
function xRemoteRe(){if(R&&R.Q&&R.Q.length&&!R.sent)return;if(document.querySelector('.xrow'))lobby()}
function xDel(n){try{localStorage.removeItem(xKey(n))}catch(e){}}
function xSeen(){try{var a=JSON.parse(ls('g3m_seen'+XS()+'_'+((typeof SCID!=='undefined'&&SCID)||'0'))||'[]'),o={};if(a.length>=XA().length)a=[];a.forEach(function(i){o[i]=1});return o}catch(e){return {}}}
function xSeenAdd(i){if(i<0)return;try{var k='g3m_seen'+XS()+'_'+((typeof SCID!=='undefined'&&SCID)||'0'),a=JSON.parse(ls(k)||'[]');if(a.length>=XA().length)a=[];if(a.indexOf(i)<0)a.push(i);ls(k,JSON.stringify(a))}catch(e){}}
function resumeX(n){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();resumeX(n)});return}var v=xLoad(n);if(!v){startX(n);return}
 document.body.classList.add('ing');DCG.B=XBX().dc;LVS=XBK==='G'?GTL:XBK==='F'?[DCG].concat(GMF):v.cnt.length>GM.length?[DCG].concat(GM):GM;R={x:v.x,bk:XBK,pt:100/v.qi.length,i:-1,qs:v.qi.map(function(i){return XA()[i]}),lvOf:v.lvOf,cnt:v.cnt,nsim:v.nsim,k:v.Q.length-1,lv:-1,gk:-1,score:v.score,streak:0,res:v.res,wrong:v.wrong||[],Q:v.Q,t0:v.t0,pu:v.pu,rn:v.rn,rt:v.rt,pv:v.pv};
 $('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#sc').textContent=R.score;$('#cmb').className='cmb';$('#cmb').textContent='';$('#stage').innerHTML='';next()}
function xAsk(){if(DUO){var D=DUO;DUO=null;SCID=D.id[0];document.body.classList.remove('duoon');lobby();return}if(!R||!R.x||R.crs){lobby();return}xSave();tPause();var n=R.Q.length;$('#xqt').innerHTML='已經 做 了 <b>'+n+'</b> 題，都 <b>存好 了</b>。<br>下次 按〔▶ 繼續 '+XNM(R.x)+'〕，從 第 '+(n+1)+' 題 接著 做。';$('#xq').classList.add('on')}
/* 25／50 題 挑戰：10 種 遊戲 平均 抽（25 ＝ 5 關 3 題、5 關 2 題；50 ＝ 每關 5 題）；🔁 類似 ＝ 30%（25 題 8 題、50 題 15 題），平均 分 在 各 關；每一次 重新 抽 */
/* 2026-11-01 第三十八次 C44 ④ B：⚡ 現場任務 快速 模式（老師 5／8／10 分鐘）＝ 這一班 最常 錯 的 關（cfg.qg）整關 搬 到 最 前面（題目 不變，只 換 順序）；秒懂 動畫 只 演 第 1 關（_rva.js rvaGo 看 R.qk）*/
function xQk(lvOf,arrs){var c=typeof CR!=='undefined'&&CR&&CR.cfg;if(!c||!c.qk)return [lvOf,arrs,0];var qg=c.qg||[],rk=function(lv){var i=qg.indexOf(LVS[lv]&&LVS[lv].id);return i<0?99:i},
  ord=lvOf.map(function(lv,k){return k}).sort(function(a,b){return rk(lvOf[a])-rk(lvOf[b])||a-b});return [ord.map(function(k){return lvOf[k]}),arrs.map(function(A){return ord.map(function(k){return A[k]})}),1]}
function startX(N){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();startX(N)});return}if(XBK==='G'){startGT(N);return}
 if(!window.__NORND){var RV=RND.get(rndT(N),typeof SCID!=='undefined'?SCID:'');if(RV.n>=1){startR(N,RV);return}}   /* 第八十三次：同一天／同一場 第 2 次 以後 ＝ 10 題 */   /* 第四十五次：成長測驗 */
 /* 2026-10-29 第 2 件：第 1 關 ＝ 🔓 句子 解碼 任務（25 題 裡 8 題、50 題 裡 15 題；Unit 1 一半 ➜ Unit 2 一半），其他 10 關 平均 分 剩下 的 */
 var XB=XBX(),GMX=XBK==='F'?GMF:GM,U1=XBK==='F'?3:1,U2=XBK==='F'?4:2;DCG.B=XB.dc;LVS=[DCG].concat(GMX);var DN=N===25?8:N===50?15:Math.round(N*.3),M=N-DN;
 document.body.classList.add('ing');var n=GMX.length,c=GMX.map(function(){return Math.floor(M/n)}),s=c.map(function(){return 0});shuf(GMX.map(function(g,i){return i})).slice(0,M-c[0]*n).forEach(function(i){c[i]++});
 var SIM=GMX.map(function(g){return XB[g.id].filter(function(q){return q.sim})}),NEW=GMX.map(function(g){return XB[g.id].filter(function(q){return !q.sim})}),left=XBK==='H'?0:Math.round(N*(XBK==='B'?.5:.3)),ord=shuf(GMX.map(function(g,i){return i}));   /* 新 25／新 50 ＝ 50% 類似（老師 第三十三次）*/
 while(left>0){var mv=0;ord.forEach(function(i){if(left>0&&s[i]<c[i]&&s[i]<SIM[i].length){s[i]++;left--;mv=1}});if(!mv)break}
 ord.forEach(function(i){while(c[i]-s[i]>NEW[i].length)s[i]++});
 var SEEN=xSeen(),un=function(L){L=shuf(L);return L.filter(function(q){return !SEEN[XA().indexOf(q)]}).concat(L.filter(function(q){return SEEN[XA().indexOf(q)]}))};   /* 第三十二次 3-(2)：做過 的 題目 先 不出（全部 做過 才 重新 洗）*/
 var qs=[],lvOf=[],d1=Math.ceil(DN/2);un(XB.dc.filter(function(q){return q.u===U1})).slice(0,d1).concat(un(XB.dc.filter(function(q){return q.u===U2})).slice(0,DN-d1)).forEach(function(q){qs.push(q);lvOf.push(0)});
 GMX.forEach(function(g,i){shuf(un(SIM[i]).slice(0,s[i]).concat(un(NEW[i]).slice(0,c[i]-s[i]))).forEach(function(q){qs.push(q);lvOf.push(i+1)})});c=[DN].concat(c);s=[0].concat(s);
 var QK=xQk(lvOf,[qs]);qs=QK[1][0];lvOf=QK[0];
 R={x:N,bk:XBK,pt:100/N,i:-1,qs:qs,lvOf:lvOf,cnt:c,nsim:s,k:-1,lv:-1,gk:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now(),qk:QK[2]};if(XQUIET)return;xDel(N);xSave();coopStart();
 $('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#sc').textContent='0';$('#cmb').className='cmb';$('#cmb').textContent='';$('#stage').innerHTML='';next()}
/* ── 倒數（錯題回饋、動畫時暫停：老師第 6 點「不算在限時裡」）── */
function tStart(T){TM.T=T;TM.used=0;TM.t0=performance.now();TM.run=true;tick()}
function tPause(){if(TM.run){TM.used+=(performance.now()-TM.t0)/1000;TM.run=false}}
function tGo(){if(!TM.run&&tLeft()>0){TM.t0=performance.now();TM.run=true}}
function tLeft(){return Math.max(0,TM.T-TM.used-(TM.run?(performance.now()-TM.t0)/1000:0))}
function tick(){cancelAnimationFrame(TM.raf);var l=tLeft();$('#tmb').style.transform='scaleX('+(l/TM.T)+')';var s=$('#tsec');s.textContent=Math.ceil(l);s.classList.toggle('low',l<=5&&TM.run);
 if(TM.run&&l<=0){TM.run=false;if(!BUSY){BUSY=true;miss(null)}return}TM.raf=requestAnimationFrame(tick)}
/* ── 對了：100 ＋ 速度 900 ＋ 連對（最多 ＋250）── */
/* 成績（第二十七次）：一題 一筆 [答對, 選了 第幾個（0 ＝ 正解、-1 ＝ 時間到、1 ＝ 其他 錯的）, 秒數, 1 秒 內 就 按, 剩下, 題庫 第幾題] */
/* 筆畫 ➜ 短 字串：x（0～3.4）、y（-0.25～3.25）各 一個 字元（62 格），一 筆 最多 28 個 點，筆 和 筆 之間 ',' */
var SKC='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
function skEnc(sk){return (sk||[]).slice(0,8).map(function(st){var n=st.length,step=Math.max(1,Math.ceil(n/28)),o='';for(var i=0;i<n;i+=step){var p=st[i];o+=SKC[Math.max(0,Math.min(61,Math.round(p[0]/3.4*61)))]+SKC[Math.max(0,Math.min(61,Math.round((p[1]+.25)/3.5*61)))]}
  if((n-1)%step){var q=st[n-1];o+=SKC[Math.max(0,Math.min(61,Math.round(q[0]/3.4*61)))]+SKC[Math.max(0,Math.min(61,Math.round((q[1]+.25)/3.5*61)))]}return o}).join(',')+skTim(sk)}
/* 2026-12-15 第一百一十九次（老師 Q4 甲）：每 一筆 的 時間 ＝ '@'＋每 一筆 兩個 字元（這 一筆 前面 停 了 幾 個 0.1 秒、寫 了 幾 個 0.1 秒，最多 6.1 秒）➜ 老師看板 照 真的 速度 重播 */
function skTim(sk){sk=(sk||[]).slice(0,8);if(!sk.length||!sk.every(function(s){return s.t0}))return '';var o='@',pe=sk[0].t0;sk.forEach(function(s){var g=Math.round((s.t0-pe)/100),d=Math.round(((s.t1||s.t0)-s.t0)/100);o+=SKC[Math.max(0,Math.min(61,g))]+SKC[Math.max(0,Math.min(61,d))];pe=s.t1||s.t0});return o}
function qRec(ok,pick){if(!R||R.Q.length>R.k)return;if(R.nh){nRecD(R.q);return}   /* 期末〔新版〕🔢 一組 記 兩筆 */var ms=Date.now()-(R.ts||Date.now()),o=R.q.o,ci=ok?0:pick==null?-1:1;
  if(!ok&&o&&pick!=null){try{var pj=JSON.stringify(pick);for(var i=1;i<o.length;i++)if(JSON.stringify(o[i])===pj||o[i]===pick){ci=Math.min(3,i);break}}catch(e){}}   /* 寫字題 的 pick 有 畫布（不能 轉 文字）➜ 算 1 */
  R.Q.push([ok?1:0,ci,Math.round(ms/100)/10,pick!=null&&ms<1000?1:0,ok?Math.round(tLeft()/TM.T*1000)/1000:R.x&&G.id==='dc'?Math.round((R.frac||0)*1000)/1000:0,R.x?XA().indexOf(R.q):G.B.indexOf(R.q)]);   /* 🔓 解碼 任務 答錯 ＝ 第 5 格 放 放對 幾成（伺服器 照 這個 算 分）*/
  if(!ok&&G.id==='dc'&&pick&&pick.length&&R.q.t){var bd=decBad(R.q,pick);if(bd.length)R.Q[R.Q.length-1].push('~'+bd.slice(0,12).join('.'))}   /* 第四十四次 第 1-(2) 點：第 7 格 ＝ 放錯 的 是 哪幾個 英文 字 */
  /* 2026-11-17 第五十八次 第 11 點（老師：字母 書寫 是 真的 寫錯、時間 到 不會 寫，還是 只 是 沒 碰到 線？）：寫字 題 答錯 ＝ 第 7 格 記 原因 ~draw 字形 錯、~line 沒 碰到 線／超線、~jbar J 少 一橫；時間 到 ＝ 第 2 格 -1（本來 就 有）*/
  if(!ok&&(pick==='line'||pick==='draw'||pick==='jbar'||pick==='idot'))R.Q[R.Q.length-1].push('~'+(pick==='idot'?'draw':pick));   /* 第六十四次：忘了 點 ＝ 伺服器 記 ~draw（字形 錯；不用 重新 部署）*/
  /* 2026-11-19 第六十二次 老師 6-(1)B：寫字 題 ＝ 第 8 格 存 最後 送出 的 筆畫（老師看板 ✍️ 截圖 分析）；時間 到 還 沒 送出 ＝ 存 板子 上 現在 的 樣子；第 7 格 沒有 原因 ＝ "~w" */
  if(R.wSk||R.curPad){var W=R.wSk||{};if(R.curPad&&R.curWant&&!W[R.curWant]&&!R.curPad.empty())W[R.curWant]=R.curPad.strokes();var ks=Object.keys(W).slice(-2);
    if(ks.length){var e='*'+ks.map(function(k){return k+':'+skEnc(W[k])}).join('/'),L=R.Q[R.Q.length-1];if(e.length<1400){if(L.length===6)L.push('~w');L.push(e)}}}
  R.wSk=null;R.curPad=null;R.curWant=null;if(R.bk==='N')nNote(R.q,ok);crProg(ok);if(R.x&&!R.crs){xSeenAdd(XA().indexOf(R.q));setTimeout(xSave,0)}if(R.Q.length%5===0)setTimeout(recPart,0)}   /* 25／50 題：題庫 ＝ 挑戰 題庫（10 種 接起來）*/
/* 2026-11-03 第四十二次 第 5 點（老師）：做到 一半 ＝ 立刻 存＋送 給 老師（每 5 題、按〔先 離開〕、切到 別的 畫面）；老師看板「任務只完成到第 N 題」；
   同一次 ＝ 同一個 編號（R.pu），做完 的 那一筆 蓋掉 做到 一半 的；25／50 題 多 送 進度（換 平板 也 能 接著 做）*/
function recTot(){return R?(R.x&&R.rn>1?R.qs.length:(R.x||(R.qs?R.qs.length:0))):0}
function recPart(){try{if(!R||R.nosend||R.sent||R.crs||DUO||!R.Q||!R.Q.length||typeof scLive!=='function'||!scLive()||R.Q.length>=recTot())return;var r=recObj();r.part=recTot();if(R.x){xSave();try{r.prog=ls(xKey(R.x))||''}catch(e){}}scQAdd(r)}catch(e){}}
function recObj(){if(!R.pu)R.pu=SCID+Date.now().toString(36)+Math.random().toString(36).slice(2,6);var u=R.pu;
  var Rr={id:SCID,set:R.x&&R.bk==='N'?GPF('N')+NCODE[NTH]:R.x?GPF(R.bk)+(R.bk==='F'?'f':R.bk==='B'?'n':R.bk==='H'?'h':R.bk==='G'?'g':'x')+R.x:'g3gm_'+crSet()+'-'+G.id,name:R.x?(R.bk==='N'?(NB&&NB.x?'🎮 '+(NB.gr===4?'四':'三')+'年級 3D 闖關':'🏁 '+(NB&&NB.gr===4?'四':'三')+'年級 期末〔新版〕｜'+(NNAME[NTH]||'')):R.bk==='F'?'🏁 三年級 期末｜🏁 期末 '+R.x+' 題 闖關':'📝 三年級 複習｜📝 '+XNM(R.x))+(R.nx==='r'?'・🔁 上一節的錯題 '+R.x+' 題':R.nx==='q'?'・⚡ 快速 '+R.x+' 題':R.rn>1?'・🔁 第 '+R.rn+' 次 10 題':''):crName()+'｜'+G.ic+' '+G.nm,m:'g',qs:R.Q,raw:R.score,fix:0,mp:0,mw:0,sec:Math.round((Date.now()-R.t0)/1000),src:window.HOMELW?'home':'school',dev:SCDEV,u:u,t:Date.now()};if(R.x&&CR&&CR.cfg)Rr.lc=1;if(R.az){Rr.set='g'+(typeof SCG!=='undefined'&&SCG===4?4:3)+'gm_az-q'+(4+(R.azr||1));if(R.azr>1)Rr.name=crName()+'｜🔠 A～Z 第'+(R.azr===3?'三':'二')+'次';Rr.gp=R.score;Rr.raw=Math.round(R.score/(R.qs.length*500)*1000)/10}   /* 第五十二次 第 7 點：🔠 A～Z ＝ 遊戲 積分 百分制（每 一頁 最多 500）＋ 正確率（26 頁）*/   /* 第三十八次 第 7 點：現場任務 ＝ 正確率 計分 */
  return Rr}
function rec1(){try{if(!R||R.nosend||R.sent||!R.Q.length||typeof scLive!=='function'||!scLive())return false;var fast=0;R.Q.forEach(function(x){fast+=x[3]});if(fast*2>R.Q.length)return false;R.sent=1;
  var Rr=recObj();if(R.Q.length<recTot()&&!R.fz)Rr.part=recTot();scQAdd(Rr);return true}catch(e){return false}}   /* 現場任務 時間 到（R.fz）＝ 老師 結束 的，算 做完 */
document.addEventListener('visibilitychange',function(){if(document.hidden)recPart()});addEventListener('pagehide',function(){recPart()});
function good(el,hold){if(BUSY)return;qRec(1);BUSY=true;tPause();var l=tLeft(),sp=Math.round(900*l/TM.T),cb=Math.min(250,R.streak*50),p=R.x?R.pt:100+sp+cb;   /* 25／50 題：答對 一題 ＝ 4／2 分 */
 R.streak++;R.best=Math.max(R.best||0,R.streak);if(R.x&&R.bmax&&R.bhp>0){R.bhp--;bossHit();bossHud()}R.score=Math.round((R.score+p)*10)/10;R.res[R.k]=1;dots();$('#sc').textContent=R.score;var cm=$('#cmb');if(R.streak>=2){cm.textContent='🔥 連對 '+R.streak;cm.className='cmb on'+(R.streak>=4?' hot':'');void cm.offsetWidth}
 var g=$('#gain');var pp=Math.round(p*10)/10;g.innerHTML=R.x?'<b>＋'+pp+' 分</b><span>✅ 答對 一題 ＝ '+pp+' 分</span>':'<b>＋'+p+'</b><span>✅ 100 ＋ ⚡ 快 '+sp+(cb?' ＋ 🔥 連對 '+cb:'')+'</span>';g.classList.remove('on');void g.offsetWidth;g.classList.add('on');
 if(shOn())F2SH.hit(shPt(el),R.streak);else boom(el);if(hold)return;
 /* 2026-10-30 第三十四次 第 5 點：挑戰（25／50、新 25／新 50、25 題 闖關）答對 ＝ 先 慢慢 唸 一次 正確 答案（跟 答錯頁 同一句），唸完 才 下一題 */
 /* 2026-11-01 第三十八次 第 8 點（老師：有的 學生 是 猜對 的）：全部 遊戲 答對 ＝ 「✅ 答對了！」獨立 一頁＋正確 答案（逐字 中文）＋整句＋唸 一次（唸到 哪 亮到 哪）才 下一題 */
 if(G.id!=='dc'&&okPage(next))return;
 setTimeout(next,1500)}
function okPage(go){var q=R.q,o0=null;try{o0=FB[G.id](q,null)}catch(e){}if(!o0)return false;var my=QID;
 setTimeout(function(){if(my!==QID)return;OKV.ok(o0.body+(o0.nz?'':'<div><span class="tr keepsp">整句：'+esc(ZS(q.zh))+'</span></div>'),o0.sl||[['',o0.say||q.en]],function(){if(my===QID)go()},o0.after)},shOn()?1160:window.__NOGO?30:700);return true}   /* hold ＝ 這個 遊戲 自己 決定 什麼 時候 下一題（夾娃娃 唸完 那一句 才 走）*/
function boom(el){var r=el&&el.getBoundingClientRect?el.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0},E=['⭐','✨','🎉','💥','🪙'];
 for(var i=0;i<12;i++){var b=document.createElement('div');b.className='boom';b.textContent=E[i%E.length];b.style.left=(r.left+r.width/2)+'px';b.style.top=(r.top+r.height/2)+'px';
  b.style.setProperty('--dx',(Math.cos(i/12*6.28)*160)+'px');b.style.setProperty('--dy',(Math.sin(i/12*6.28)*160)+'px');b.style.setProperty('--r',(i*40)+'deg');document.body.appendChild(b);setTimeout(function(x){x.remove()}.bind(null,b),1100)}}
/* ── 錯了／時間到 ➜ 綠底 詳細解說：每一個英文字下面 中文、最下面 整句翻譯、自動唸 3 次 才能 下一題（不做類似題）── */
function toks(s){var r=[],re=/([A-Za-z][A-Za-z\\-]*)(’|')(s|m|re)\\b|[A-Za-z][A-Za-z\\-’']*|\\d+|[.,?!]/g,m;
 while((m=re.exec(s))){if(m[2])r.push(m[1],"'"+m[3]);else r.push(m[0])}return r}
function zhOf(w){var k=w.replace(/’/g,"'").toLowerCase();if(GL[k]!==undefined)return GL[k];if(/^[A-Z][a-z]+$/.test(w))return '（名字）';return ''}
function gloss(s){var T=toks(s),h='';for(var i=0;i<T.length;i++){var w=T[i],zw=window.zhAt?zhAt(T,i):zhOf(w);if(/^[.,?!]$/.test(w))continue;var p='';while(/^[.,?!]$/.test(T[i+1]||'')){p+=T[++i]}
  h+='<span class="gw'+(/^'/.test(w)?' ct':'')+'"><b>'+esc(w.replace(/'/g,'’'))+esc(p)+'</b><i>'+esc(zw)+'</i></span>'}return '<div class="gls" id="gls">'+h+'</div>'}
/* 2026-12-05 第七十二次 C2：錯題 分析 共用（score/_kw.js）：答錯 的 關鍵字 紅底、正確 答案 的 關鍵字 金黃 底＋發光；預設 唸 1 次＋〔🔁 唸 2 次〕*/
${require('../score/_kw.js').JS}
${require('../score/_round.js').js}
/* 2026-12-09 第八十九次 C 第二部分：錯題 分析 三拍（score/_why3.js；老師 1 甲 2 甲 3 甲）*/
${require('../score/_why3.js').js}
/* 老師 2026-12-29 訊息 143 第 2 點（🔒 永久）：有聽力題 ➜ 開始以前先演「全程安靜」動畫，學生按〔我會用心做到〕才開始（score/_quiet.js）*/
${require('../score/_quiet.js').js}
function w3Pool(){var o=[],seen=[];function walk(x,d){if(d>4||x==null)return;if(typeof x==='string'){o.push(x);return}if(typeof x!=='object'||seen.indexOf(x)>=0)return;seen.push(x);if(Array.isArray(x))x.forEach(function(y){walk(y,d+1)});else for(var k in x)walk(x[k],d+1)}
 try{[XALL,XALL2,XALLF].forEach(function(A){walk(A,0)})}catch(e){}return o}
function w3Make(box,o,q){if(!window.W3||o.no3)return null;return W3.make(box,{tap:function(w){sayList([['',w]])},zh:zhOf,gloss:function(s){return gloss(s).replace(' id="gls"','')},has:function(s){return !!aud(s,'')},
 say:function(b,s,done,sel){if(b)OKV.say(b,[['',s]],done,450,sel);else sayList([['',s]],done)},stop:stopSay,pool:w3Pool,keys:function(){return Object.keys(window.ENAUD||{})},right:o.say||q.en,swap:G.id!=='dc',fit:fbFit})}
/* 2026-12-08 第八十三次：第 2 次 以後 ＝ 10 題（score/_round.js）。rndT ＝ 任務 代號：在家 ＝ 同一天、現場任務 ＝ 同一場（CR.t）*/
function rndT(N){return GPF(XBK)+(XBK==='F'?'f':XBK==='B'?'n':XBK==='H'?'h':'x')+N+(typeof CR!=='undefined'&&CR&&CR.cfg&&CR.t?'_L'+CR.t:'')}
function startR(N,RV){var XB=XBX(),GMX=XBK==='F'?GMF:GM,A=XA();DCG.B=XB.dc;LVS=[DCG].concat(GMX);document.body.classList.add('ing');
 var ok=function(q){return q&&!q.off&&!(XBK==='H'&&q.sim)},P=LVS.map(function(g,i){return (i===0?XB.dc:XB[g.id]||[]).filter(ok).map(function(q){return A.indexOf(q)}).filter(function(k){return k>=0})});
 var SEEN=xSeen(),pk=RND.pick(P,RV.w,function(l,k){return !!SEEN[k]},[2]),qs=pk.map(function(o){return A[o[1]]}),lvOf=pk.map(function(o){return o[0]}),c=LVS.map(function(g,i){return lvOf.filter(function(l){return l===i}).length}),L=RV.h[RV.h.length-1]||{};
 R={x:N,rn:RV.n+1,pv:L.s,rt:pk.map(function(o){return o[2]}),bk:XBK,pt:100/qs.length,i:-1,qs:qs,lvOf:lvOf,cnt:c,nsim:c.map(function(){return 0}),k:-1,lv:-1,gk:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now(),qk:0};
 if(typeof CR!=='undefined'&&CR&&CR.pn&&typeof SCID!=='undefined'&&SCID)CR.pn[SCID]={n:0,ok:0};if(XQUIET)return;xDel(N);xSave();coopStart();
 $('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#sc').textContent='0';$('#cmb').className='cmb';$('#cmb').textContent='';$('#stage').innerHTML='';var my=R;RND.ban(R.rn,R.rt.filter(function(x){return x}).length,function(){if(R===my)next()})}
function rndDone(sc){if(!R||!R.x||DUO||XBK==='G')return;var A=XA(),w=[];R.qs.forEach(function(q,k){if(R.res[k]!==1)w.push([R.lvOf[k],A.indexOf(q)])});RND.done(rndT(R.x),typeof SCID!=='undefined'?SCID:'',{s:sc,a:xAcc(),ok:R.res.filter(function(x){return x===1}).length,n:R.Q.length},w)}
function rndRH(){if(!R||!R.x)return null;return RND.get(rndT(R.x),SCID).h.map(function(h){return {s:+h.a||0,ok:+h.ok||0,n:+h.n||0}})}
function miss(pick){var REP0;if(R.mg&&R.lw&&R.q&&R.mg[R.k]==null)R.mg[R.k]=0;if(R.pre){var pf=R.pre;R.pre=null;BUSY=true;tPause();pf(pick,function(){miss(pick)});return}qRec(0,pick);if(R.x&&(G.id==='dc'||G.id==='nd'||G.id==='n3'||G.id==='ny')&&R.frac>0){R.score=Math.round((R.score+R.pt*R.frac)*10)/10;$('#sc').textContent=R.score}BUSY=true;tPause();if(R.streak>=2){var cm0=$('#cmb');cm0.textContent='🔥 最高 連對 '+R.best+' 題，已經 記住 了！';cm0.className='cmb on mem'}else $('#cmb').className='cmb';R.streak=0;   /* C42 6B：答錯 不 寫「火 熄了」*/R.res[R.k]=0;dots();var q=R.q,o=FB[G.id](q,pick),EF=o.efb?o.efb(pick):null;if(EF){EF.say=o.say;EF.show=o.show;o=EF}   /* 2026-12-25 第一百五十次 第 9 點：聽力〔字首音〕答錯頁 ＝ 只有「你選的、正確、那個字」（g3mid/_earfb.js）*/
 REP0=o.rep===1?1:(RP2()?2:1);R.wrong.push({en:o.say||q.en,show:o.show||q.en,body:o.body,after:o.after,zh:EF?o.zhs:q.zh,sl:o.sl||[['',o.say||q.en]],gi:(G.ic||'')+' '+(G.nm||'')});   /* 第三十七次 第 10 點：錯題 總複習 用 */
 var x=$('#fbx'),FT='<div class="ft"><span class="n3" id="n3">'+(REP0===1?'<span>1</span>':'<span>1</span><span>2</span>')+'</span><button class="say" id="fbs">🔊 再聽</button>'+(o.rep===1?'':RP2BTN())+'<span id="nxw"></span></div>';x.classList.toggle('efx',!!EF);x.innerHTML=EF?o.body+FT:'<div class="hd">'+(pick==null?'⏰ 時間到':'❌ 答錯了')+'</div>'+(o.you?'<div class="yp">你的答案：<span class="ypv">'+o.you+'</span></div>':'')+
  (R.x&&R.bmax&&R.bhp>0?'<div class="bsr">👾 魔王 還在：答錯 不扣分 ➜ 💪 下一題 再試一次！</div>':'')+(R.lw&&R.mg?'<div class="mgno">💨 寫錯 ＝ 這一題 沒有 '+MT().w+'（下一題 寫好 就 有！）</div>':'')+'<div class="ca">✅ 正確答案</div>'+o.body+'<div><span class="tr keepsp">整句：'+(o.zhh||esc(ZS(q.zh)))+'</span></div>'+(G.id==='dc'&&window.LIFE?LIFE.strip(q):'')+   /* 第六十八次（老師 選 甲）：答錯 也 看 生活 情境 圖＋什麼 時候 說 */
  FT;
 var SHW=shOn()&&pick!=null?760:0;if(SHW){$('#fb').classList.add('shw');F2SH.no(shPt());setTimeout(function(){$('#fb').classList.remove('shw')},SHW)}   /* 遊戲外殼：先 看到 攻擊 被 護盾 擋住（0.7 秒）➜ 照舊 綠底 答錯頁；成績 照舊 馬上 記 */
 $('#fb').classList.add('on');if(o.after)o.after();if(!o.nokw)KWM(x.querySelector('.ypv'),x.querySelectorAll('.gls .gw'));fbFit();var W3I=w3Make(x,o,q),W3D=0;
 /* 2026-11-04 第四十四次 第 2-(1) 點（老師：學生 容易 失去 耐心）：答錯頁 一律 只 唸 兩次（以前 3 次）；第 2-(2) 點（iPad 唸到 一半 卡住、到 不了 下一題）：每一次 唸 都 有 保險 計時（WDG），時間 到 一定 接 下去；
    第 3 點：🔓 解碼（拖曳）第 1 次 ＝ 先 唸 放錯 的 字＋中文 ➜ 整句 英文 ➜ 整句 中文（o.dmr，decMissRead），第 2 次 ＝ 整句 英文 */
 var c=0,my=++FBN,REP=REP0,WDG=0,T3=0;function one(){clearTimeout(WDG);if(my!==FBN)return;if(c>=REP&&W3I&&!W3D){W3D=1;W3I.run(function(){return my===FBN},function(sk){if(sk)fbGo();else one()},$('#nxw'));return}if(c>=REP){var w=$('#nxw');w.innerHTML='<button class="nx" id="fbn">▶ 下一題</button>';
   var n=3,b=$('#fbn');b.textContent='▶ 下一題 '+n;var t=T3=setInterval(function(){if(my!==FBN){clearInterval(t);return}n--;if(n<=0){clearInterval(t);fbGo()}else b.textContent='▶ 下一題 '+n},1000);return}
  c++;var rd=c,s=$('#n3').children[c-1];s.classList.add('on');var g=$('#gls');if(g){g.classList.remove('spk');void g.offsetWidth;g.classList.add('spk')}
  var nxt=function(){if(rd!==c||my!==FBN)return;clearTimeout(WDG);setTimeout(one,700)},L=o.sl||[['',o.say||q.en]];
  WDG=setTimeout(function(){if(rd===c&&my===FBN){stopSay();one()}},window.__FBWDG||(o.dmr&&c===1?14000+o.dmr.n*7000:9000+L.length*7000));
  if(o.dmr&&c===1)o.dmr($('#fbx'),function(){return my===FBN&&rd===c},nxt);else OKV.say($('#fbx'),L,nxt)}   /* 第三十八次：唸到 哪 個 字 那個 字 亮 */
 var rb=x.querySelector('.rp2');if(rb)rb.onclick=function(){var on=!RP2();RP2(on);rb.classList.toggle('on',on);if(!on)return;if(REP<2){REP=2;var n3=$('#n3');if(n3&&n3.children.length<2)n3.insertAdjacentHTML('beforeend','<span>2</span>')}if(c>=1&&my===FBN&&$('#fbn')){clearInterval(T3);$('#nxw').innerHTML='';one()}};
 if(EF)$('#fbs').onclick=function(e){e.stopPropagation();if($('#fbn')){clearInterval(T3);$('#nxw').innerHTML='';c=0;one()}else EFB.again(x)};   /* 〔🔊 再聽〕＝ 整個 重演 一次；倒數 停住，演完 再 倒數 */
 setTimeout(one,500+SHW)}
var FBN=0;
function fbFit(){var b=$('#fbx');b.classList.remove('f1','f2','f3');['f1','f2','f3'].forEach(function(c){if(b.scrollHeight>b.clientHeight+2)b.classList.add(c)})}
addEventListener('resize',function(){if($('#fb').classList.contains('on'))fbFit()});
/* 2026-12-09 第九十四次：答錯頁（綠底）、錯題 總複習 點 一個 英文 字 ＝ 唸 那 個 字（’s 縮寫 尾巴 ＝ 連 前面 的 字）*/
document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('#fb .gls .gw,#fbx .gls .gw,#end .gls .gw');if(!g||e.target.closest('button'))return;var b=g.querySelector('b');if(!b)return;
 var w=b.textContent.trim().replace(/[.,!?。？！]+$/,'');if(/^['’]/.test(w)&&g.previousElementSibling&&g.previousElementSibling.querySelector('b'))w=g.previousElementSibling.querySelector('b').textContent.trim().replace(/[.,!?]+$/,'')+w;
 if(!/[A-Za-z]/.test(w))return;sayList([['',w]]);g.classList.add('tap');setTimeout(function(){g.classList.remove('tap')},800)});
function fbGo(){FBN++;stopSay();$('#fb').classList.remove('on');next()}
document.addEventListener('click',function(e){var t=e.target;if(t.id==='fbn')fbGo();if(t.id==='fbs'){var q=R.q,o=FB[G.id](q,R.pick||null);sayList(o.sl||[['',o.say||q.en]])}});
/* ── 結束 ── */
function end(){shOff();if(DUO){duoEnd1();return}if(R.crs){crDone();return}if(R.x){endX();return}stopSay();cancelAnimationFrame(TM.raf);$('#game').hidden=true;$('#endv').hidden=false;var ok=R.res.filter(function(x){return x===1}).length,st=ok>=7?3:ok>=5?2:1;
 var b=+(ls('g3m_best_'+G.id)||0),nb=R.score>b;if(nb)ls('g3m_best_'+G.id,R.score);
 var rc=rec1(),fq=0;R.Q.forEach(function(x){fq+=x[3]});var rn='<div class="rcn">'+(rc?'📝 記進 成績 了（練習次數 ＋1）':fq*2>R.Q.length?'⚠️ 太快 亂按 超過 一半：這一回 不算 成績':(typeof SCID!=='undefined'&&SCID?'📶 沒有 網路：先 存 在 平板':'（沒有 登入：沒有 記 成績）'))+'</div>';
 $('#end').innerHTML=rn+'<div class="st">'+[0,1,2].map(function(k){return '<i>'+(k<st?'⭐':'☆')+'</i>'}).join('')+'</div><div class="big">答對 '+ok+' ／ '+R.qs.length+(R.lw?'　·　💯 正確率 '+Math.round(ok/R.qs.length*100)+'　·　⚡ 積分 '+R.score:'　·　'+R.score+' 分')+(nb?'　🏆 新紀錄':'')+'</div>'+(R.mg&&R.lw?mgEnd():'')+
  (R.wrong.length?'<div class="wl">'+R.wrong.map(function(w,k){return '<div>📌 '+esc(w.show)+'<button data-w="'+k+'">🔊</button></div>'}).join('')+'</div>':'<div class="big">🎉 全部答對！</div>')+
  (G.id==='q8'?'<div class="big">'+(HP8.ko>=2?'🏆 你 擊敗了 DARK OVERLORD 和 SHADOW SCHEMER！':HP8.ko===1?'⚔ 你 打倒了 DARK OVERLORD！SHADOW SCHEMER 還剩 '+HP8.e+' 滴血，再 挑戰 一次！':'💀 DARK OVERLORD 還剩 '+HP8.e+' 滴血，再 挑戰 一次！')+'</div>':'')+'<div class="btns"><button class="b1" id="again">🔁 再玩一次</button><button class="b2" id="tolob">🎮 換一個遊戲</button></div>';window.scrollTo(0,0);if(st>=2)confetti();
 /* 2026-12-17 第一百二十四次：錯題 每 一題 聽 3 次（自動 連 播＋●●●）才 解鎖〔🔁 再玩一次〕（score/_l3.js）*/
 if(R.wrong.length&&typeof L3!=='undefined'){var WR=R.wrong,ws=$('#end').querySelectorAll('.wl>div');L3.run({host:$('#end .wl'),items:WR.map(function(w,k){return {el:ws[k],btn:ws[k].querySelector('[data-w]'),ms:12000,say:function(d){sayList(w.sl,d)}}}),lock:[$('#again')],noteBefore:$('#end .btns'),stop:stopSay})}}
/* 25／50 題 結束：得分 ／ 100、每一關 答對 幾題、答錯 的 題目 */
function endX(){nEnd();document.body.classList.toggle('x5end',typeof NTH!=='undefined'&&NTH==='g');coopStop();xDel(R.x);stopSay();cancelAnimationFrame(TM.raf);$('#game').hidden=true;$('#endv').hidden=false;var ok=R.res.filter(function(x){return x===1}).length,sc=Math.min(100,Math.round(R.score*10)/10),st=sc>=90?3:sc>=70?2:1;   /* 🔓 解碼 任務 放對 幾成 就 拿 幾成 ➜ 分數 ＝ R.score */
 var b=+(ls('g3m_bx'+XS()+R.x)||0),nb=!(R.rn>1)&&sc>b;if(nb)ls('g3m_bx'+XS()+R.x,sc);rndDone(sc);var rc=rec1(),fq=0;R.Q.forEach(function(x){fq+=x[3]});
 var rn='<div class="rcn">'+(rc?'📝 記進 成績 了':fq*2>R.Q.length?'⚠️ 太快 亂按 超過 一半：這一回 不算 成績':(typeof SCID!=='undefined'&&SCID?'📶 沒有 網路：先 存 在 平板':'（沒有 登入：沒有 記 成績）'))+'</div>';
 var tb='<table class="xtb"><tr><th>關</th><th>遊戲</th><th>答對</th></tr>'+(LVS||GM).map(function(g,i){var a=0,n=0;R.lvOf.forEach(function(l,k){if(l===i){n++;if(R.res[k]===1)a++}});return '<tr><td>'+(i+1)+'</td><td>'+g.ic+' '+esc(g.nm)+'</td><td class="'+(a===n?'ok':'')+'">'+a+' ／ '+n+'</td></tr>'}).join('')+'</table>';
 $('#end').innerHTML=rn+(R.nx?'<div class="big">'+(R.nx==='r'?'🔁 上一節的錯題，再練一次 ✔':'⚡ 快速複習 ✔')+'</div>':RND.head(R.rn,R.pv,sc).replace('（10 題）','（'+R.qs.length+' 題）'))+'<div class="st">'+[0,1,2].map(function(k){return '<i>'+(k<st?'⭐':'☆')+'</i>'}).join('')+'</div><div class="big xsc">📝 '+XNM(R.x)+'：<b>'+sc+'</b> 分 ／ 100'+(nb?'　🏆 新紀錄':'')+'</div><div class="big">答對 '+ok+' ／ '+R.qs.length+'（每題 '+Math.round(R.pt*10)/10+' 分）</div>'+(DEC.rr===R&&DEC.sc?'<div class="big">🔓 解碼 積分 <b style="color:#FFD54A">'+DEC.sc+'</b>（速度 ＋ 🔥 連對 ✖2；只 是 遊戲 積分，不 算進 100 分）</div>':'')+(typeof DFX!=='undefined'&&DFX.gold?'<div class="big">🎁 寶箱 金幣 <b style="color:#FFD54A">🪙 '+DFX.gold+'</b>（只 是 遊戲 積分，不 算進 100 分）</div>':'')+tb+
  (R.wrong.length?'':'<div class="big">🎉 全部答對！</div>');window.scrollTo(0,0);if(st>=2)confetti();
 /* 2026-10-31 第三十七次 第 10 點：最後 一頁 ＝ 📒 錯題 總複習（大字、自動 唸 英文＋中文、每題〔🔊〕、聽完 才 解鎖 下面 兩顆；score/_wrev.js）*/
 WREV.run($('#end'),R.wrong.map(function(w,k){return {head:'❌ 第 '+(k+1)+' 題｜'+esc(w.gi),body:w.body||'<div class="gls"><span class="gw"><b>'+esc(w.show)+'</b><i></i></span></div>',zh:w.zh,post:w.after?function(c){w.after(c)}:null,en:function(d){sayList(w.sl,d)}}}),
  '<div class="btns"><button class="b1" id="again" disabled>🔁 再 挑戰 一次</button><button class="b2" id="tolob" disabled>🎮 回 大廳</button></div>')}
function confetti(){var c=$('#cfz');c.innerHTML='';for(var i=0;i<60;i++){var e=document.createElement('i');e.style.left=(Math.random()*100)+'%';e.style.background=['#FFD54A','#FF6B6B','#7FD4FF','#2BD46A','#FF9FD2'][i%5];e.style.animationDelay=(Math.random()*1.2)+'s';e.style.animationDuration=(2.2+Math.random()*1.6)+'s';c.appendChild(e)}setTimeout(function(){c.innerHTML=''},4500)}
document.addEventListener('click',function(e){var t=e.target.closest?e.target.closest('button'):null;if(!t)return;
 if((t.id==='again'||t.id==='tolob')&&typeof WREV!=='undefined')WREV.stop();
 if(t.dataset.g!=null)start(+t.dataset.g);else if(t.dataset.x!=null){if(CR&&CR.cfg&&DUOI.need())return;XBK=t.dataset.bk||'A';if(DUOM)duoStart(+t.dataset.x);else startX(+t.dataset.x)}else if(t.dataset.duo!=null){DUOM=+t.dataset.duo;DUOI.pick(DUOM)}else if(t.dataset.xr!=null){XBK=t.dataset.bk||'A';resumeX(+t.dataset.xr)}else if(t.dataset.lw!=null)startLW(t.dataset.lw);else if(t.id==='again'){if(R.lw)startLW(LWM);else if(R.bk==='N')startN(R.nx==='r'?'r':NTH);else if(R.x)startX(R.x);else start(R.i)}else if(t.id==='qx')xAsk();else if(t.id==='xstay'){$('#xq').classList.remove('on');if(!BUSY)tGo()}else if(t.id==='xleave'||t.id==='tolob')lobby();else if(t.id==='wsw')warPick();else if(t.dataset.w!=null)sayT(R.wrong[+t.dataset.w].en)});
function hearBtn(fn){var b=document.createElement('button');b.className='hear';b.id='hear';b.textContent='🔊 再聽一次';b.onclick=function(){b.classList.add('on');fn();setTimeout(function(){b.classList.remove('on')},1500)};return b}
function H(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

/* ═══════ 手寫板（四線格：紅線 ＝ 底線）═══════ */
function Pad(host,opt){var self=this,u=0,W=0,Hh=0,cv=document.createElement('canvas'),wrap=H('div','pad'),cx=cv.getContext('2d'),strokes=[],cur=null,dpr=Math.min(2,window.devicePixelRatio||1);
 wrap.appendChild(cv);var lg=H('span','lnlb','紅線 ＝ 底線');wrap.appendChild(lg);host.appendChild(wrap);
 function size(){var LB,r=host.getBoundingClientRect(),LB=document.body.classList.contains('lwm'),avH=opt.h||(LB?Math.max(300,Math.min(680,innerHeight*(innerHeight>innerWidth?.5:.68))):Math.max(280,Math.min(innerHeight*(innerHeight>innerWidth?.46:.58),560))),avW=Math.min(r.width||innerWidth,opt.w||560);u=avH/3.5;Hh=avH;W=Math.min(avW,u*3.4);
  cv.width=W*dpr;cv.height=Hh*dpr;cv.style.width=W+'px';cv.style.height=Hh+'px';lg.style.top=(Y(2)+6)+'px';draw()}
 function Y(g){return u*(g+.25)}
 function draw(){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,Hh);[[0,'#9AA7B5',2,[10,8]],[1,'#9AA7B5',2,[10,8]],[2,'#E53935',5,[]],[3,'#9AA7B5',2,[10,8]]].forEach(function(l){cx.beginPath();cx.setLineDash(l[3]);cx.strokeStyle=l[1];cx.lineWidth=l[2];cx.moveTo(8,Y(l[0]));cx.lineTo(W-8,Y(l[0]));cx.stroke()});
  cx.setLineDash([]);cx.strokeStyle='#1A237E';cx.lineWidth=Math.max(9,u*.09);cx.lineCap='round';cx.lineJoin='round';strokes.forEach(function(s){cx.beginPath();s.forEach(function(p,i){var X=p[0]*u,YY=Y(p[1]);if(i)cx.lineTo(X,YY);else cx.moveTo(X,YY)});if(s.length===1)cx.lineTo(s[0][0]*u+.1,Y(s[0][1]));cx.stroke()})}
 function pt(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/u,(e.clientY-r.top)/u-.25]}
 /* 2026-11-18 第六十次 老師 6：Apple Pencil 寫 第二次 幾乎 每 個 人 都 退步 ➜ 原因 ＝ 手掌 靠 在 螢幕 上 也 會 畫 出 線（多 一筆 ＝ 字形 錯、手掌 在 格子 下面 ＝「腳 超出 太多」）。
    防 手掌：這台 平板 用 過 筆（pointerType pen）以後，手指／手掌 的 碰 一律 不 算；同 一時間 只 收 一個 指頭（第二個 不 算）*/
 var pid=null;cv.addEventListener('pointerdown',function(e){if(opt.lock&&opt.lock())return;e.preventDefault();if(e.pointerType==='pen')window.__HWPEN=1;if(window.__HWPEN&&e.pointerType==='touch')return;if(cur&&pid!=null&&e.pointerId!==pid)return;pid=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch(x){}cur=[pt(e)];cur.t0=Date.now();strokes.push(cur);draw()});
 cv.addEventListener('pointermove',function(e){if(!cur||(pid!=null&&e.pointerId!==pid))return;e.preventDefault();var p=pt(e),l=cur[cur.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.015){cur.push(p);draw()}});
 function up(e){if(e&&pid!=null&&e.pointerId!==pid)return;if(cur)cur.t1=Date.now();cur=null;pid=null}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 self.clear=function(){strokes=[];draw()};self.strokes=function(){return strokes};self.size=size;self.empty=function(){return !strokes.length};
 self.img=function(){return cv.toDataURL()};setTimeout(size,0);addEventListener('resize',size)}
/* 在四線格畫一個字母（答錯頁、魔鏡）：用辨識的同一份筆畫 */
function letterCanvas(ch,hpx,col,mk){var st=HW.T[ch][0],u=hpx/3.5,xs=[];st.forEach(function(s){s.forEach(function(p){xs.push(p[0])})});var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),W=Math.max(u*2.2,(x1-x0)*u+u*1.2),ox=(W-(x1-x0)*u)/2-x0*u;
 var c=document.createElement('canvas'),d=2;c.width=W*d;c.height=hpx*d;c.style.height=hpx+'px';var cx=c.getContext('2d');cx.scale(d,d);cx.fillStyle='#fff';cx.fillRect(0,0,W,hpx);
 function Y(g){return u*(g+.25)}[[0,'#9AA7B5',2,[8,6]],[1,'#9AA7B5',2,[8,6]],[2,'#E53935',4,[]],[3,'#9AA7B5',2,[8,6]]].forEach(function(l){cx.beginPath();cx.setLineDash(l[3]);cx.strokeStyle=l[1];cx.lineWidth=l[2];cx.moveTo(4,Y(l[0]));cx.lineTo(W-4,Y(l[0]));cx.stroke()});
 cx.setLineDash([]);cx.strokeStyle=col||'#1A237E';cx.lineWidth=Math.max(6,u*.1);cx.lineCap='round';cx.lineJoin='round';st.forEach(function(s){cx.beginPath();s.forEach(function(p,i){if(i)cx.lineTo(ox+p[0]*u,Y(p[1]));else cx.moveTo(ox+p[0]*u,Y(p[1]))});cx.stroke()});
 if(mk)HW.contacts(st).forEach(function(p){cx.beginPath();cx.fillStyle='#FFB300';cx.strokeStyle='#7A4A00';cx.lineWidth=2;cx.arc(ox+p[0]*u,Y(p[1]),Math.max(6,u*.12),0,7);cx.fill();cx.stroke()});return c}
/* 學生 寫的 字 ＋ 四線格；沒 碰到 的 地方 畫 紅色 圓圈、超出 的 線 畫 紅色（2026-10-25 頂天立地）*/
function skCanvas(sk,hpx,ln){var u=hpx/3.5,xs=[];sk.forEach(function(s){s.forEach(function(p){xs.push(p[0])})});var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),W=Math.max(u*2.4,(x1-x0)*u+u*1.6),ox=(W-(x1-x0)*u)/2-x0*u;
 var c=document.createElement('canvas'),d=2;c.width=W*d;c.height=hpx*d;c.style.height=hpx+'px';c.style.background='#fff';c.style.borderRadius='10px';var cx=c.getContext('2d');cx.scale(d,d);cx.fillStyle='#fff';cx.fillRect(0,0,W,hpx);function Y(g){return u*(g+.25)}
 [[0,'#9AA7B5',2,[8,6]],[1,'#9AA7B5',2,[8,6]],[2,'#E53935',4,[]],[3,'#9AA7B5',2,[8,6]]].forEach(function(l){cx.beginPath();cx.setLineDash(l[3]);cx.strokeStyle=l[1];cx.lineWidth=l[2];cx.moveTo(4,Y(l[0]));cx.lineTo(W-4,Y(l[0]));cx.stroke()});
 cx.setLineDash([]);cx.strokeStyle='#1A237E';cx.lineWidth=Math.max(5,u*.09);cx.lineCap='round';cx.lineJoin='round';sk.forEach(function(s){cx.beginPath();s.forEach(function(p,i){if(i)cx.lineTo(ox+p[0]*u,Y(p[1]));else cx.moveTo(ox+p[0]*u,Y(p[1]))});if(s.length===1)cx.lineTo(ox+s[0][0]*u+.1,Y(s[0][1]));cx.stroke()});
 if(!ln)return c;var M=ln.map;ln.miss.forEach(function(m){var x=M.sw<.05?(x0+x1)/2:M.sx0+(m.x-M.tx0)/M.tw*M.sw;cx.beginPath();cx.strokeStyle='#FF1744';cx.lineWidth=4;cx.arc(ox+x*u,Y(m.L),Math.max(10,u*.28),0,7);cx.stroke()});
 ln.over.forEach(function(m){cx.beginPath();cx.strokeStyle='#FF1744';cx.lineWidth=6;cx.moveTo(4,Y(m.L));cx.lineTo(W-4,Y(m.L));cx.stroke()});return c}
/* 2026-11-19 第六十三次：寫字 的 判斷 抽 出來 一個 函式（量測 用 真的 手指 觸控 寫 在 真的 四線格 上，跟 學生 一模一樣 的 判斷）*/
/* 第六十三次（手指 量測 抓到）：手掌 在 格子 最 下面 碰 一下 ＝ 以前 會 跳「超出 格子，再 寫 一次」冤枉 學生 ➜「超出 格子」也 先 拿掉 手掌 的 小 點（HW.clean，跟 判 字 一樣）*/
function hwDecide(sk,want,noOut){if((want==='i'||want==='j')&&!HW.idot(sk)){var D0=hwDecide(HW.addDot(sk,want),want,noOut);if(D0.k==='ok'||D0.k==='line')return {k:'idot',got:want,ln:null};D0.got=HW.judge(sk,want).got;return D0}   /* 第六十四次 老師 3：小寫 i j 忘了 寫 點 ＝ 錯（補 一個 點 就 對 ＝ 告訴 學生 是 點 的 問題）*/
  var j=HW.judge(sk,want),ln=HW.lines(sk,want),yy=[];HW.clean(sk).forEach(function(t){t.forEach(function(p){yy.push(p[1])})});var outG=Math.min.apply(0,yy)<-.2||Math.max.apply(0,yy)>3.2,got=j.got;
  if(outG&&!noOut)return {k:'out',got:got,ln:null};
  if(!j.ok){var j2=HW.judge(sk,want,1),pt=want===want.toUpperCase()?want.toLowerCase():want.toUpperCase();if(j2.ok&&ln.ok&&j.got!==pt){j.ok=true;got=want}}
  if(!j.ok){var j3=HW.judge(sk,want,1);if(j3.ok&&!ln.ok)return {k:'line',got:got,ln:ln};return {k:'draw',got:got,ln:null}}
  if(!ln.ok)return {k:'line',got:got,ln:ln};if(want==='J'&&!HW.jbar(sk))return {k:'jbar',got:got,ln:ln};return {k:'ok',got:got,ln:ln}}
function writeUI(stage,q,left,lk){var row=H('div','wrow'),L=H('div','wleft'),Rt=H('div','wrt');row.appendChild(L);row.appendChild(Rt);stage.appendChild(row);left(L);
 var pad=new Pad(Rt,{lock:function(){return BUSY||(lk&&lk())}}),bt=H('div','wbtn','<button class="er">🧽 擦掉</button><button class="go">✅ 寫好了</button>');Rt.appendChild(bt);
 bt.querySelector('.er').onclick=function(){if(!BUSY)pad.clear()};
 if(R){R.curPad=pad;R.curWant=q.want}
 bt.querySelector('.go').onclick=function(){if(BUSY||pad.empty()||(lk&&lk()))return;var sk=pad.strokes(),j=HW.judge(sk,q.want);if(R){R.wSk=R.wSk||{};R.wSk[q.want]=JSON.parse(JSON.stringify(sk))}R.lastImg=pad.img();R.lastGot=j.got;R.lastSk=JSON.parse(JSON.stringify(sk));R.lastLn=null;R.lastJ=0;R.lastI=0;
   var D=hwDecide(sk,q.want);if(D.k==='out'&&R.retry)D=hwDecide(sk,q.want,1);if(D.k==='out'){R.retry=1;BUSY=true;tPause();var tt=H('div','rtry','✋ 超出 格子 了！<br>再 寫 一次<small>（不扣 時間，一題 一次）</small>');Rt.appendChild(tt);later(function(){tt.remove();pad.clear();BUSY=false;tGo()},1800);return}
   if(D.got)R.lastGot=D.got;if(D.ln)R.lastLn=D.ln;if(D.k==='jbar')R.lastJ=1;if(D.k==='idot')R.lastI=1;if(D.k==='line'||D.k==='draw'||D.k==='jbar'||D.k==='idot'){miss(D.k);return}WOK(q,L)};return pad}

/* ═══════ 10 種 遊戲 的 畫面（2026-10-25 第二十五次 老師第 3 點：每一個遊戲 更好玩、更刺激、更有 回饋；規格 g3mid/CLAUDE.md 最上面）═══════ */
var REN={},FB={},WOK=null;
/* 1 🔨 字母 打地鼠：打到 ＝ 鎚子 落下 ➜ POW! ➜ 地鼠 被 壓扁 ➜ 眼睛 變 ✖、頭上 星星 轉圈圈（昏頭）➜ 慢慢 沉 下去；打錯 ＝ 那一隻 地鼠 吐舌頭「嘿嘿！」 */
REN.q1=function(q,st){var lw=H('div','lawn','<div class="gr"></div><div class="holes"></div>'),hs=lw.querySelector('.holes');
  /* 2026-10-26 第二十六次 第 1-1 點（老師：單字 模糊、太快，學生 聽不懂）：① 圖 ＝ 這個 字 是 什麼（看 圖 就 知道 是 哪一個 字，不會 洩漏 字母）② 慢的 語音檔（語速 0.78）自動 唸 2 次，唸 的 時候 倒數 停住 ③〔🐢 慢慢 唸〕更慢（0.62）*/
  var say2=function(sl,done){sayList([[sl?'M2':'M1',q.say],[sl?'M2':'M1',q.say]],done)},tp=H('div','q1top','<span class="q1t">🔊 What’s the <b>first letter</b>?'+(q.up?'<br><b class="q1up">( A B C … )</b>':'')+'</span>'),bt=H('div','q1btn');
  var hb=hearBtn(function(){say2(0)}),sb=H('button','hear slow','🐢 慢慢 唸');sb.onclick=function(){sb.classList.add('on');say2(1);setTimeout(function(){sb.classList.remove('on')},1500)};bt.appendChild(hb);bt.appendChild(sb);tp.appendChild(bt);st.appendChild(tp);st.appendChild(lw);
  shuf(q.o).forEach(function(c,i){var h=H('button','hole','<span class="pit"></span><span class="mole"><span class="mb" style="animation-delay:'+(-i*.7)+'s"><span class="sign">'+c+'</span><span class="body"><span class="eye l"></span><span class="eye r"></span><span class="nose"></span><span class="mth"></span></span></span></span><span class="dz"><i>⭐</i><i>💫</i><i>⭐</i></span><span class="hh">Hee-hee! 😝</span>');h.dataset.v=c;
   h.onclick=function(){if(BUSY)return;BUSY=true;tPause();var hm=H('div','hammer','🔨'),r=h.getBoundingClientRect(),lr=lw.getBoundingClientRect();hm.style.left=(r.left-lr.left+r.width*.35)+'px';hm.style.top=(r.top-lr.top+r.height*.05)+'px';lw.appendChild(hm);
    setTimeout(function(){if(c===q.o[0]){h.classList.add('hit');lw.classList.add('quake');var pw=H('div','pow','<b>POW!</b>');pw.style.left=(r.left-lr.left+r.width/2)+'px';pw.style.top=(r.top-lr.top+r.height*.3)+'px';lw.appendChild(pw);BUSY=false;good(h)}
     else{h.classList.add('miss');R.pick=c;later(function(){miss(c)},1000)}},200)};hs.appendChild(h)});
  setTimeout(function(){if(R.q!==q)return;tPause();say2(0,function(){if(R.q===q&&!BUSY)tGo()})},350)};
FB.q1=function(q,p){var w=PHM[q.say];return {efb:function(){return EFB.one({you:p,ok:q.o[0],w:q.say,zh:w[1],ic:w[2],sl:['M1',q.say],late:p==null})},you:p?'<b style="font-size:1.5em">'+esc(p)+'</b>':'',body:'<div style="font-size:clamp(60px,10vh,100px)">'+w[2]+(q.up?'<span style="font-size:.7em;color:#FFE07A;margin-left:.4em">➜ 大寫 '+esc(q.o[0])+'</span>':'')+'</div>'+gloss(q.say).replace('<b>'+q.say,'<b><u style="color:#FFE07A">'+q.say[0]+'</u>'+q.say.slice(1)),sl:[['M1',q.say]]}};
/* 2 🟡 小精靈 聽句（2026-10-26 第二十八次 重做，下面 REN.q2）*/
function card2(c){if(c.sc&&SCSVG[c.sc])return '<div class="q2sc q2svg">'+SCSVG[c.sc]+'</div>';   /* 2026-10-31 第三十五次 第 5 點：一格 漫畫（g3mid/_scenes.js）*/
 if(c.sc){var s=SC[c.sc];return '<div class="q2sc">'+s.ic.map(function(x){return '<span>'+x+'</span>'}).join('')+(s.fx?'<span class="fx">'+s.fx+'</span>':'')+(s.b?'<span class="q2b">'+s.b+'</span>':'')+'</div>'}
  return '<div class="tag"><div class="tt"><b>HELLO</b>my name is</div><div class="tn">'+esc(c.t)+'</div></div><div class="cake">🎂<span class="cn">'+c.a+'</span></div>'}
/* 2026-10-26 第二十八次 第 5 點（老師：介面 太小、不好 操控、很快 被 抓到、影響 作答 權益 ➜ 照 Wordwall「迷宮 追逐」影片）：
   ① 先 看 整張 迷宮（3 張 圖 在 3 個 大 房間）＋ 唸 句子 ＋ 3、2、1、GO（鬼 不 動、時間 停）➜ ② GO 以後 鏡頭 放大 2 倍 跟著 小精靈；
   ③ 按 一下 方向 就 一直 走（轉彎 可以 先 按，走到 路口 自己 轉）；走進 房間 ＝ 選 那 一張；④ 👻 走得 比 小精靈 慢，被 抓到 ＝ 回 起點、
   鬼 退回 角落 等 2 秒，不 扣 時間、不 算 錯；⑤ 一題 25 秒（GO 才 開始 算；〔🔊 再聽一次〕的 時候 時間 停）。
   點 畫面 上 的 圖、或 點 右邊 小 地圖 的 房間 ＝ 小精靈 自己 走過去（還是 要 小心 🐝）。
   2026-11-04 第四十三次（老師：不 喜歡 👻）：追 小精靈 的 ＝ 🐝 蜜蜂（兩隻 一樣 的 黃 蜜蜂，發光 顏色 不同；規則 不變）。 */
var MZ=['###############','#AAA#.....#BBB#','#AAA#.###.#BBB#','#.............#','#.##.##.##.##.#','#.#....P....#.#','#.#.##.#.##.#.#','#......#......#','###.#.###.#.###','#...#.....#...#','#.#.##.#.##.#.#','#.#...CCC...#.#','#...#.CCC.#...#','###############'],
  MZW=15,MZH=14,MZR={A:[1,1],B:[11,1],C:[6,11]},MZP=[7,5],MZG=[[1,12],[13,12]],P2=null,DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},OPP={u:'d',d:'u',l:'r',r:'l'};
function mzCh(x,y){return y>=0&&y<MZH&&x>=0&&x<MZW?MZ[y].charAt(x):'#'}
function mzOk(x,y,gh){var c=mzCh(x,y);return c!=='#'&&!(gh&&/[ABC]/.test(c))}   /* 鬼 不 進 房間 */
function mzPath(sx,sy,rm){var Q=[[sx,sy]],pr={},k=function(x,y){return x+','+y};pr[k(sx,sy)]=null;
  while(Q.length){var c=Q.shift();if(mzCh(c[0],c[1])===rm){var o=[],n=k(c[0],c[1]);while(pr[n]){o.unshift(pr[n][1]);n=pr[n][0]}return o}
   if(/[ABC]/.test(mzCh(c[0],c[1])))continue;
   for(var d in DIRS){var nx=c[0]+DIRS[d][0],ny=c[1]+DIRS[d][1];if(mzOk(nx,ny)&&!(k(nx,ny) in pr)){pr[k(nx,ny)]=[k(c[0],c[1]),d];Q.push([nx,ny])}}}return null}
REN.q2=function(q,st){var row=H('div','pmrow'),vw=H('div','pmv'),cv=document.createElement('canvas'),pac=H('div','pac2','<i></i>'),toast=H('div','pmt',''),gol=H('div','pmgo',''),tip=H('div','pmtip',''),
   gh=[H('div','gst','🐝'),H('div','gst g2','🐝')],side=H('div','pmside'),mm=document.createElement('canvas'),
   pad=H('div','dpad','<button data-d="u" aria-label="上">⬆</button><button data-d="l" aria-label="左">⬅</button><button data-d="d" aria-label="下">⬇</button><button data-d="r" aria-label="右">➡</button>');
  mm.className='mmap';vw.appendChild(cv);vw.appendChild(pac);gh.forEach(function(g){vw.appendChild(g)});vw.appendChild(toast);vw.appendChild(gol);vw.appendChild(tip);
  var S=P2={q:q,p:{cx:MZP[0],cy:MZP[1],tx:MZP[0],ty:MZP[1],f:0,d:''},nd:null,auto:null,goal:'',eat:{},g:[],gw:0,last:0,ph:'ov',hold:0,cs:30,cs0:30,csZ:60,cam:[MZW/2,MZH/2],vw:0,vh:0,z:0,cards:{}};
  function gReset(){S.g=MZG.map(function(p,i){return {cx:p[0],cy:p[1],tx:p[0],ty:p[1],f:0,d:i?'l':'r'}})}gReset();
  /* 3 張 圖 ➜ 3 個 房間（洗牌）*/
  shuf(q.o.map(function(c,k){return {c:c,k:k}})).forEach(function(o,i){var rm='ABC'.charAt(i),b=H('div','rmc',card2(o.c));b.dataset.k=o.k;b.dataset.rm=rm;b.setAttribute('role','button');
   b.onclick=function(){goRoom(rm)};S.cards[rm]=b;vw.appendChild(b)});
  side.appendChild(hearBtn(function(){S.hold=1;tPause();sayList(q.say,function(){S.hold=0;if(S.ph==='go'&&!BUSY)tGo()})}));side.appendChild(mm);side.appendChild(pad);
  row.appendChild(vw);row.appendChild(side);st.appendChild(row);
  function goRoom(rm){if(BUSY||S.ph==='end')return;S.goal=rm;S.nd=null;S.auto=mzPath(S.p.tx,S.p.ty,rm);for(var r in S.cards)S.cards[r].classList.toggle('aim',r===rm)}
  S.goK=function(k){for(var r in S.cards)if(+S.cards[r].dataset.k===k)goRoom(r)};
  function setD(d){if(BUSY)return;S.auto=null;S.goal='';S.nd=d;for(var r in S.cards)S.cards[r].classList.remove('aim');var p=S.p;if(p.tx===p.cx&&p.ty===p.cy){if(mzOk(p.cx+DIRS[d][0],p.cy+DIRS[d][1]))p.d=d;return}
   if(d===OPP[p.d]){var x0=p.cx,y0=p.cy;p.cx=p.tx;p.cy=p.ty;p.tx=x0;p.ty=y0;p.f=1-p.f;p.d=d;S.nd=null}else if(d!==p.d&&p.f<.4&&mzOk(p.cx+DIRS[d][0],p.cy+DIRS[d][1])){p.tx=p.cx;p.ty=p.cy;p.f=0}}
  /* 2026-10-30 第三十四次 第 5 點（老師：上下左右 不好 操作、很 容易 被 抓）：整塊 方向鍵 ＝ 一個 搖桿（按 哪一邊 就 往 哪一邊，手指 不用 放開 滑過去 就 換）；
     往 回 走 ＝ 馬上 掉頭；剛 離開 路口 一點點 就 按 轉彎 ＝ 退回 路口 馬上 轉（不會 錯過 路口） */
  var pdn=0,pd='';function padDir(e){var bt=e.type==='pointerdown'&&e.target.closest&&e.target.closest('[data-d]');if(bt)return bt.dataset.d;var r=pad.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);if(Math.max(Math.abs(dx),Math.abs(dy))<r.width*.1)return '';return Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')}
  function padHi(d){[].forEach.call(pad.children,function(b){b.classList.toggle('on',b.dataset.d===d)})}
  pad.addEventListener('pointerdown',function(e){e.preventDefault();pdn=1;try{pad.setPointerCapture(e.pointerId)}catch(x){}pd=padDir(e);if(pd)setD(pd);padHi(pd)});
  pad.addEventListener('pointermove',function(e){if(!pdn)return;var d=padDir(e);if(d&&d!==pd){pd=d;setD(d);padHi(d)}});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(k){pad.addEventListener(k,function(){pdn=0;pd='';padHi('')})});
  var sw=null;vw.addEventListener('pointerdown',function(e){sw=[e.clientX,e.clientY]});
  vw.addEventListener('pointerup',function(e){if(!sw)return;var dx=e.clientX-sw[0],dy=e.clientY-sw[1];sw=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;setD(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'))});
  mm.addEventListener('click',function(e){var r=mm.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*MZW),y=Math.floor((e.clientY-r.top)/r.height*MZH);
   for(var k in MZR){var o=MZR[k];if(x>=o[0]-1&&x<=o[0]+3&&y>=o[1]-1&&y<=o[1]+2){goRoom(k);return}}});
  S.key=function(e){var m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(m&&P2===S&&R.q===q){e.preventDefault();setD(m)}};
  /* 大小：整張 迷宮 剛好 放進 畫面（cs0）；玩 的 時候 放大 2 倍（csZ，最大 130px 一格）*/
  function size(){var d=Math.min(2,window.devicePixelRatio||1),mw=Math.round(Math.min(230,Math.max(150,innerWidth*.16)));if(innerHeight>innerWidth)mw=150;   /* 小 地圖 先 定 大小，再 量 迷宮 有 多大 */
   mm.width=mw*d;mm.height=Math.round(mw*MZH/MZW)*d;mm.style.width=mw+'px';mm.style.height=Math.round(mw*MZH/MZW)+'px';
   var w=vw.clientWidth,h=vw.clientHeight;S.vw=w;S.vh=h;cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';
   S.cs0=Math.min(w/MZW,h/MZH);S.csZ=Math.min(130,Math.max(S.cs0*2,Math.min(w,h)/7))}
  function pos(e){return [e.cx+(e.tx-e.cx)*e.f,e.cy+(e.ty-e.cy)*e.f]}
  function sx(x){return (x-S.cam[0])*S.cs+S.vw/2}function sy(y){return (y-S.cam[1])*S.cs+S.vh/2}
  function camT(){var pp=pos(S.p),cs=S.cs,hx=S.vw/2/cs,hy=S.vh/2/cs,x=pp[0]+.5,y=pp[1]+.5;
   x=MZW<=2*hx?MZW/2:Math.max(hx,Math.min(MZW-hx,x));y=MZH<=2*hy?MZH/2:Math.max(hy,Math.min(MZH-hy,y));return [x,y]}
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function draw(){var c=cv.getContext('2d'),d=cv.width/(S.vw||1),cs=S.cs;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,S.vw,S.vh);
   var x0=Math.max(0,Math.floor(S.cam[0]-S.vw/2/cs)-1),x1=Math.min(MZW-1,Math.ceil(S.cam[0]+S.vw/2/cs)+1),y0=Math.max(0,Math.floor(S.cam[1]-S.vh/2/cs)-1),y1=Math.min(MZH-1,Math.ceil(S.cam[1]+S.vh/2/cs)+1);
   for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var ch=MZ[y].charAt(x),X=sx(x),Y=sy(y);
    if(ch==='#'){c.fillStyle='#0B1250';c.strokeStyle='#3E5BFF';c.lineWidth=Math.max(2,cs*.07);rr(c,X+cs*.1,Y+cs*.1,cs*.8,cs*.8,cs*.2);c.fill();c.stroke()}
    else if(/[.P]/.test(ch)&&!S.eat[x+','+y]){c.fillStyle='#FFE6A8';c.beginPath();c.arc(X+cs/2,Y+cs/2,Math.max(3,cs*.08),0,7);c.fill()}}
   for(var k in MZR){var o=MZR[k];c.fillStyle='#FFD23F33';c.strokeStyle='#FFD23F';c.lineWidth=Math.max(3,cs*.08);rr(c,sx(o[0])+2,sy(o[1])+2,cs*3-4,cs*2-4,cs*.3);c.fill();c.stroke()}}
  function drawMM(){var c=mm.getContext('2d'),u=mm.width/MZW;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,mm.width,mm.height);
   for(var y=0;y<MZH;y++)for(var x=0;x<MZW;x++){var ch=MZ[y].charAt(x);if(ch==='#'){c.fillStyle='#2C3FBF';c.fillRect(x*u+u*.08,y*u+u*.08,u*.84,u*.84)}}
   for(var k in MZR){var o=MZR[k],b=S.cards[k];c.fillStyle=b.classList.contains('aim')?'#3EC5FF':'#FFD23F';c.fillRect(o[0]*u,o[1]*u,3*u,2*u);c.fillStyle='#111';c.font='bold '+Math.round(u*1.3)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ABC'.indexOf(k)+1,(o[0]+1.5)*u,(o[1]+1)*u)}
   if(S.ph!=='ov'){var vx=(S.cam[0]-S.vw/2/S.cs)*u,vy=(S.cam[1]-S.vh/2/S.cs)*u;c.strokeStyle='#fff';c.lineWidth=Math.max(2,u*.18);c.strokeRect(vx,vy,S.vw/S.cs*u,S.vh/S.cs*u)}
   S.g.forEach(function(g){var p=pos(g);c.fillStyle='#E9B8FF';c.beginPath();c.arc((p[0]+.5)*u,(p[1]+.5)*u,u*.45,0,7);c.fill()});
   var pp=pos(S.p);c.fillStyle='#FFD23F';c.beginPath();c.arc((pp[0]+.5)*u,(pp[1]+.5)*u,u*.6,0,7);c.fill()}
  function place(el,e,sc){var p=pos(e),cs=S.cs;el.style.width=el.style.height=(cs*sc)+'px';el.style.left=(sx(p[0]+.5)-cs*sc/2)+'px';el.style.top=(sy(p[1]+.5)-cs*sc/2)+'px'}
  function move(e,sp,dt,choose,gh){var rem=sp*dt;while(rem>0){if(e.tx===e.cx&&e.ty===e.cy){var d=choose(e);if(!d)return;var n=[e.cx+DIRS[d][0],e.cy+DIRS[d][1]];if(!mzOk(n[0],n[1],gh))return;e.d=d;e.tx=n[0];e.ty=n[1];e.f=0}
    var need=1-e.f;if(rem<need){e.f+=rem;rem=0}else{rem-=need;e.cx=e.tx;e.cy=e.ty;e.f=0;if(!gh&&arrive())return}}}
  /* 小精靈：先 照 自動 路線；按了 方向 ＝ 到 路口 能 轉 就 轉（先 按 先 記著）；不然 一直 往前 走，撞牆 停 */
  function pChoose(e){if(S.auto&&S.auto.length)return S.auto.shift();if(S.nd&&mzOk(e.cx+DIRS[S.nd][0],e.cy+DIRS[S.nd][1])){var d=S.nd;S.nd=null;return d}if(e.d&&mzOk(e.cx+DIRS[e.d][0],e.cy+DIRS[e.d][1]))return e.d;return null}   /* 一開始 不 動，按了 方向 才 走 */
  function gChoose(e){var o=[];for(var d in DIRS)if(mzOk(e.cx+DIRS[d][0],e.cy+DIRS[d][1],1)&&d!==OPP[e.d])o.push(d);if(!o.length)o=[OPP[e.d]];
   if(Math.random()<.3){var pp=pos(S.p);o.sort(function(a,b){return Math.hypot(e.cx+DIRS[a][0]-pp[0],e.cy+DIRS[a][1]-pp[1])-Math.hypot(e.cx+DIRS[b][0]-pp[0],e.cy+DIRS[b][1]-pp[1])});return o[0]}return o[Math.floor(Math.random()*o.length)]}
  function arrive(){var p=S.p,rm=mzCh(p.cx,p.cy);S.eat[p.cx+','+p.cy]=1;if(!/[ABC]/.test(rm))return false;
   var b=S.cards[rm];BUSY=true;S.ph='end';tPause();pac.classList.add('gulp');b.classList.add('eat');
   later(function(){var k=+b.dataset.k;if(k===0){b.classList.add('ok');BUSY=false;good(b)}else{b.classList.add('no');var o=q.o[k];R.pick=o;miss(o)}},650);return true}
  function say2(t){toast.textContent=t;toast.classList.remove('on');void toast.offsetWidth;toast.classList.add('on')}
  /* 被 抓到：回 起點、鬼 退回 角落 等 2 秒；不 扣 時間（停 1.2 秒）、不 算 錯 */
  function caught(){say2('🐝 被抓到了！回到 起點（不算 錯）');pac.classList.add('hurt');setTimeout(function(){pac.classList.remove('hurt')},500);
   S.p={cx:MZP[0],cy:MZP[1],tx:MZP[0],ty:MZP[1],f:0,d:''};gReset();S.gw=2;S.nd=null;S.auto=S.goal?mzPath(MZP[0],MZP[1],S.goal):null;
   S.hold=1;tPause();setTimeout(function(){if(P2===S&&S.ph==='go'){S.hold=0;if(!BUSY)tGo()}},1200)}
  function loop(t){if(P2!==S||R.q!==q||!document.body.contains(vw))return;var dt=S.last?Math.min(.05,(t-S.last)/1000):0;S.last=t;
   if(S.ph==='go'&&!BUSY&&TM.run&&!S.hold){move(S.p,4.6,dt,pChoose,0);S.gw=Math.max(0,S.gw-dt);if(!window.__G2CALM&&!S.gw){S.g.forEach(function(g){move(g,2,dt,gChoose,1)})}
    var pp=pos(S.p);if(S.ph==='go'&&S.g.some(function(g){var gp=pos(g);return Math.hypot(gp[0]-pp[0],gp[1]-pp[1])<.6}))caught()}
   /* 鏡頭：整張 ➜ 放大（0.8 秒）➜ 跟著 小精靈 */
   vw.classList.toggle('ov',S.ph==='ov');if(S.ph==='ov'){S.cs=S.cs0;S.cam=[MZW/2,MZH/2]}
   else{S.z=Math.min(1,S.z+dt/.8);var e=S.z*S.z*(3-2*S.z);S.cs=S.cs0+(S.csZ-S.cs0)*e;var tg=camT(),a=S.z<1?e:Math.min(1,dt*9);
    if(S.z<1)S.cam=[MZW/2+(tg[0]-MZW/2)*a,MZH/2+(tg[1]-MZH/2)*a];else S.cam=[S.cam[0]+(tg[0]-S.cam[0])*a,S.cam[1]+(tg[1]-S.cam[1])*a]}
   draw();drawMM();for(var k in S.cards){var o=MZR[k],b=S.cards[k];b.style.left=(sx(o[0])+5)+'px';b.style.top=(sy(o[1])+5)+'px';b.style.width=(S.cs*3-10)+'px';b.style.height=(S.cs*2-10)+'px'}
   place(pac,S.p,.86);pac.className='pac2 d'+S.p.d+(pac.classList.contains('gulp')?' gulp':'')+(pac.classList.contains('hurt')?' hurt':'');S.g.forEach(function(g,i){place(gh[i],g,.82)});requestAnimationFrame(loop)}
  S.caught=caught;S.rs=function(){if(P2===S)size()};setTimeout(function(){size();requestAnimationFrame(loop)},0);try{new ResizeObserver(function(){if(P2===S)size()}).observe(vw)}catch(e){}
  /* 開始：時間 停 ➜ 看 整張 迷宮、唸 句子 ➜ 3、2、1、GO（鬼 不 動）➜ 放大 ➜ 時間 才 開始 走 */
  function cd(){if(window.__NOGO){play();return}var n=3;gol.textContent=n;gol.classList.add('pp');var tm=setInterval(function(){if(P2!==S||R.q!==q){clearInterval(tm);return}n--;
    gol.classList.remove('pp');void gol.offsetWidth;gol.classList.add('pp');if(n>0)gol.textContent=n;else if(n===0)gol.textContent='GO!';else{clearInterval(tm);gol.textContent='';play()}},650)}
  function play(){if(P2!==S||R.q!==q)return;S.ph='go';S.z=0;tip.textContent='';tGo()}
  function go(){tip.textContent='';sayList(q.say,function(){cd()})}
  setTimeout(function(){tPause()},0);
  if(RK()===0&&!R.q2how){R.q2how=1;   /* 2026-11-01 第三十八次 第 2-(1) 點（老師：說明 擠、太 複雜）➜ 秒懂 動畫：3 步，一步 一句 話 */
   var hw=H('div','q2how','<div class="q2hb"><h2>🟡 怎麼 玩？</h2><div class="q2an" id="q2an"><div class="q2mz"><i class="w1"></i><i class="w2"></i><b class="rA">🍎</b><b class="rB">🐶</b><b class="rC">🐱</b><span class="pm"></span><span class="gh">🐝</span><span class="sp">🔊</span><span class="hd">👆</span></div>'+
     '<div class="q2cap" id="q2cap"></div></div><div id="q2ct"></div><button class="q2go" id="q2go" disabled>▶ 我 懂了，開始！</button></div>');st.appendChild(hw);
   var an=hw.querySelector('#q2an'),cap=hw.querySelector('#q2cap'),gb=hw.querySelector('#q2go'),
     CAP=['① 🔊 <u>聽</u> 英文','② 👆 按 一下 方向 ➜ <u>一直 走</u>','③ 🚪 走進 <u>對 的 圖</u> ＝ 答對！','🐝 碰到 蜜蜂 ＝ 回 起點（<u>不算 錯</u>）'];
   var hplay=function(){an.className='q2an';cap.innerHTML='';CAP.forEach(function(c,k){ACTL.T(function(){an.className='q2an s'+(k+1);cap.innerHTML=c},window.__NOGO?5:300+k*2300)});
     ACTL.T(function(){gb.disabled=false;gb.classList.add('rdy')},window.__NOGO?10:300+CAP.length*2300)};
   ACTL.on(hw.querySelector('#q2ct'),hplay);hplay();
   gb.onclick=function(){if(gb.disabled)return;ACTL.off();hw.remove();go()}}
  else setTimeout(go,350)};
addEventListener('keydown',function(e){if(P2&&P2.key)P2.key(e)});addEventListener('resize',function(){if(P2&&P2.rs)P2.rs()});
FB.q2=function(q,p){return {you:p?'<span class="pc" style="display:inline-flex;min-height:0;animation:none;transform:scale(.62);margin:-30px -20px;position:static">'+card2(p)+'</span>':'',
  body:'<div style="display:flex;justify-content:center"><span class="pc" style="animation:none;min-height:0;padding:10px 20px;position:static">'+card2(q.o[0])+'</span></div>'+q.say.map(function(s){return gloss(s[1])}).join('').replace(/id="gls"/g,'').replace('class="gls"','class="gls" id="gls"'),sl:q.say}};
/* 3 🧸 教室 夾娃娃：投幣 叮！➜ ◀ ▶ 移動 夾子（夾子 有 眼睛 會 看）➜ ⬇ 夾！（也可以 直接 點 照片）➜ 繩子 放下去 彈一下 ➜ 夾子 合起來 ➜
   對 ＝ 拎起來 晃一晃 ➜ 搬到 出口 掉下去 ➜ 🎉 夾到了！；錯 ＝ 拎到 一半「哎呀！滑掉了 😵」掉回去、夾子 抖一抖 */
/* 2026-10-26 第二十六次 第 1-3 點（老師：介面、按鈕 全部 100% 道地 英文；夾到 ＝ 獎品 真的 從 出口 掉出來 拿到 獎勵；夾錯 ＝ 有趣 的 失敗 動畫）：
   機台 上面 跑馬燈「CLAW MACHINE」、投幣「INSERT COIN ➜ CREDIT 1」、按鈕〔◀ LEFT〕〔⬇ DROP〕〔RIGHT ▶〕、右邊 PRIZE 洞口 ＋ 透明 管子 ＋ 下面 PUSH 出貨門；
   夾到 ＝ 搬到 洞口 鬆開 ➜ 掉進 管子（管子 一路 亮）➜ 出貨門 打開 ➜ 扭蛋 滾出來 飛到 畫面 中間、打開 ➜ 照片 ＋「YOU WIN!」＋ 金幣 噴出來；
   夾錯 ＝ 拎到 一半 滑掉、彈兩下、夾子 眼睛 變 😵 搖頭、「OOPS! SO CLOSE!」 */
REN.q3=function(q,st){var bl='';for(var i=0;i<14;i++)bl+='<i style="animation-delay:'+(i%2*.4)+'s"></i>';
  var cw=H('div','claw','<div class="mq"><span class="mqb">'+bl+'</span><b>✦ CLAW MACHINE ✦</b><span class="mqb">'+bl+'</span></div><div class="glass"><div class="rail"></div><div class="arm"><div class="rope"></div><div class="hd3"><span class="ey">👀</span><span class="f l"></span><span class="f r"></span></div></div>'+
   '<div class="hole"><b>PRIZE</b><span>⬇</span></div><div class="tube"><i></i></div><div class="door"><span>PUSH</span></div><div class="coin3">🪙 INSERT COIN ➜ <b>CREDIT 1</b></div><div class="oops"></div><div class="caps"></div></div>'),
   caps=cw.querySelector('.caps'),arm=cw.querySelector('.arm'),rope=cw.querySelector('.rope'),hd=cw.querySelector('.hd3'),gl=cw.querySelector('.glass'),ey=cw.querySelector('.ey'),
   ct=H('div','ctl3','<button data-c="l" aria-label="LEFT">◀ LEFT</button><button data-c="g" class="gr3">⬇ DROP</button><button data-c="r" aria-label="RIGHT">RIGHT ▶</button>'),ix=-1;
  st.appendChild(hearBtn(function(){sayT(q.say)}));st.appendChild(cw);st.appendChild(ct);
  function aim(i){ix=i;var b=caps.children[i],r=b.getBoundingClientRect(),g=gl.getBoundingClientRect();hd.classList.remove('lk','rk');hd.classList.add(r.left+r.width/2-g.left>parseFloat(arm.style.left||0)?'rk':'lk');arm.style.left=(r.left+r.width/2-g.left)+'px';
   [].forEach.call(caps.children,function(c,k){c.classList.toggle('aim',k===i)})}
  function grab(b){if(BUSY)return;BUSY=true;tPause();var k=b.dataset.k,r=b.getBoundingClientRect(),g=gl.getBoundingClientRect(),dy=Math.max(40,r.top-g.top-40);cw.classList.remove('grab');
   setTimeout(function(){rope.style.height=dy+'px';hd.style.top=dy+'px';cw.classList.add('dn')},150);
   setTimeout(function(){cw.classList.add('grab')},1050);
   if(k===q.o[0]){setTimeout(function(){rope.style.height='40px';hd.style.top='40px';b.style.transform='translateY(-'+(dy-10)+'px) scale(.8)';b.classList.add('wob')},1450);
    var hl=function(){return cw.querySelector('.hole').getBoundingClientRect()};
    setTimeout(function(){var h=hl(),dx=h.left+h.width/2-(r.left+r.width/2);arm.style.left=(h.left+h.width/2-g.left)+'px';b.style.transform='translate('+dx+'px,-'+(dy-10)+'px) scale(.8)'},2300);
    setTimeout(function(){var h=hl();cw.classList.remove('grab');b.style.transition='transform .45s ease-in,opacity .45s';b.style.transform='translate('+(h.left+h.width/2-(r.left+r.width/2))+'px,'+(h.top+h.height-(r.top+r.height/2))+'px) scale(.15)';b.style.opacity='0';cw.classList.add('drop')},3150);
    setTimeout(function(){cw.classList.add('open')},3900);
    later(function(){prize(k,cw.querySelector('.door').getBoundingClientRect())},4150)}
   else{setTimeout(function(){rope.style.height=(dy*.55)+'px';hd.style.top=(dy*.55)+'px';b.style.transform='translateY(-'+(dy*.45)+'px) scale(.85) rotate(-8deg)'},1450);
    setTimeout(function(){b.style.transform='';b.classList.add('slip');cw.classList.remove('grab');cw.classList.add('shake');ey.textContent='😵';var o=cw.querySelector('.oops');o.innerHTML='OOPS! SO CLOSE! 😵';o.className='oops on'},2250);
    later(function(){b.classList.add('no');R.pick=k;miss(k)},3400)}}
  /* 扭蛋 從 出貨門 滾出來 ➜ 飛到 畫面 中間 ➜ 上下 兩半 打開 ➜ 照片 ＋ YOU WIN! ＋ 金幣 */
  function prize(k,d){var z=H('div','przz','<div class="prz"><span class="ph1"></span><span class="ph2"></span><div class="pin">'+capH(k)+'<b>YOU WIN!</b></div></div>');document.body.appendChild(z);var p=z.firstChild;
   p.style.left=(d.left+d.width/2)+'px';p.style.top=(d.top+d.height/2)+'px';requestAnimationFrame(function(){requestAnimationFrame(function(){p.classList.add('fly')})});
   later(function(){p.classList.add('pop');boom(p.querySelector('.pin'));
    /* 2026-10-26 第二十八次 第 6 點：夾到 對的 照片 ➜ 再 唸 一次 那一句（唸完 才 下一題）*/
    later(function(){z.remove();if(!okPage(next))next()},1400)},900);   /* 第三十八次 第 8 點 */
   later(function(){BUSY=false;good(p.querySelector('.pin'),1)},1500);setTimeout(function(){z.remove()},12000)}
  shuf(q.o).forEach(function(k,i){var b=H('button','cap',capH(k));b.dataset.k=k;b.onclick=function(){if(BUSY)return;aim(i);setTimeout(function(){grab(b)},850)};caps.appendChild(b)});
  ct.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-c]');if(!b||BUSY)return;var c=b.dataset.c,n=caps.children.length;
   if(c==='g'){if(ix<0)aim(0);setTimeout(function(){grab(caps.children[ix])},ix<0?850:0);return}aim(ix<0?(c==='l'?0:n-1):(ix+(c==='l'?-1:1)+n)%n)});
  setTimeout(function(){sayT(q.say)},350)};
FB.q3=function(q,p){return {you:p?(/^w:/.test(p)?'<span style="font-size:1.8em">'+PHM[p.slice(2)][2]+'</span>':'<img src="img/'+p+'.jpg" style="height:clamp(60px,9vh,90px);border-radius:10px;border:3px solid #FF8A8A">'):'',
  body:(/^w:/.test(q.o[0])?'<div style="font-size:clamp(80px,14vh,140px);line-height:1.1">'+PHM[q.o[0].slice(2)][2]+'</div>':'<img class="ph" src="img/'+q.o[0]+'.jpg">')+gloss(q.say),say:q.say}};
/* 2026-10-26 第二十八次：夾娃娃 的 扭蛋 也 可以 是 課本 單字 的 圖（'w:字'）*/
function capH(k){return /^w:/.test(k)?'<span class="cw">'+PHM[k.slice(2)][2]+'</span>':'<img src="img/'+k+'.jpg" alt="">'}
/* 4 ⛏️ 挖礦 寫字母：聽單字 ➜ ① 點 對的 圖（3 塊 礦石，單字 跟 圖 配對）➜ ② 用手指 寫 第一個 字母（小寫）；形狀 對 ＋ 頂天立地、不超線（HW.lines）才 得分 */
REN.q4=function(q,st){var mc,picked=false;R.pic=null;writeUI(st,q,function(L){L.appendChild(hearBtn(function(){sayT(q.say)}));
   var ores=H('div','ores'),D=shuf((XBK==='F'?PHKF:PHK0).filter(function(w){return w!==q.say&&w.charAt(0)!==q.say.charAt(0)&&w!=='yo-yo'})).slice(0,2),all=shuf([q.say].concat(D));
   all.forEach(function(w){var b=H('button','ore','<span class="oi">'+PHM[w][2]+'</span>');b.dataset.ow=w;b.onclick=function(){if(BUSY||picked)return;
     if(w===q.say){picked=true;R.pic=w;b.classList.add('ok');[].forEach.call(ores.children,function(x){if(x!==b)x.classList.add('gone')});var p4=$('#pad4'),a4=$('#ask4');if(p4)p4.classList.remove('lk');if(a4)a4.innerHTML='② 寫 <b>第一個字母</b> '+caseTag(q.want)+'<small>頂天立地、不超線</small>';sayT(q.say)}
     else{b.classList.add('no');R.pick='pic:'+w;BUSY=true;tPause();later(function(){miss('pic:'+w)},450)}};ores.appendChild(b)});
   L.appendChild(ores);L.appendChild(H('div','ask','<span id="ask4">① 點 <b>對的 圖</b></span>'))},function(){return !picked});
  setTimeout(function(){var p=document.querySelector('.pad');if(p){p.id='pad4';p.classList.add('lk')}},0);
  WOK=function(q,L){var o=L.querySelector('.ore.ok');if(o){o.classList.add('crack');setTimeout(function(){o.classList.add('brk')},350)}good(o||L)};
  setTimeout(function(){sayT(q.say)},350)};
/* 寫字 的 答錯頁：電腦 看到 的 字、頂天立地 沒 做到 的 地方（紅圈）、正確 的 字（● ＝ 要 碰到 線 的 地方） */
/* ✍️ 聽 一個 字 ➜ 寫 第一個 字母 的 答錯頁：左 ＝ 你 寫 的（筆跡＋一句 原因），右 ＝ 正確 的 寫法（都 在 四條 線 上）*/
function efHand(q,p,w,zh,ic,sl){var ln=R.lastLn&&!R.lastLn.ok?R.lastLn:null,sk=R.lastSk?JSON.parse(JSON.stringify(R.lastSk)):null,img=R.lastImg,late=p==null,why='';
  if(R.lastI&&(q.want==='i'||q.want==='j'))why='忘了寫<b>點</b>';else if(R.lastJ&&q.want==='J')why='少了上面<b>一橫</b>';else if(ln){var W9=[],h9=function(L,f){return (L||[]).some(function(m){return m.hf===f})};if(h9(ln.miss,'h'))W9.push('⬆️ 頭沒碰到線');if(h9(ln.miss,'f'))W9.push('⬇️ 腳沒碰到線');if(h9(ln.over,'h'))W9.push('⬆️ 頭超出線');if(h9(ln.over,'f'))W9.push('⬇️ 腳超出線');why=W9.length?W9.slice(0,2).join('<br>'):'沒有碰到線'}else if(R.lastGot&&R.lastGot!==q.want)why='看起來像 <b>'+esc(R.lastGot)+'</b>';
  var y=!late&&(sk||img)?'<span class="efcv" id="efme">'+(sk?'':'<img src="'+img+'" alt="">')+'</span>'+(why?'<span class="efy">'+why+'</span>':''):'',e=EFB.hand({you:y,ok:'<span class="efcv" id="efok"></span>',w:w,zh:zh,ic:ic,sl:sl,late:late});
  e.after=function(rt){var rq=function(i){return (rt||document).querySelector(i)},h=Math.round(Math.min(innerHeight*.18,innerWidth*.2376)),a=rq('#efok'),b=rq('#efme');if(a)a.appendChild(letterCanvas(q.want,h,'#0A5E2D',1));if(b&&sk)b.appendChild(skCanvas(sk,h,ln))};return e}
function fbWrite(q){var big=Math.round(Math.min(innerHeight*.2,220)),ln=R.lastLn&&!R.lastLn.ok?R.lastLn:null;return {you:R.lastImg&&R.lastImg.length?(ln?'<span id="mysk"></span>':'<img src="'+R.lastImg+'" style="height:clamp(70px,11vh,110px);background:#fff;border-radius:10px">')+(R.lastI&&(q.want==='i'||q.want==='j')?'<span class="lnw">⚠️ 小寫 <b>'+q.want+'</b> 忘了 寫 <b>點</b><small class="lnr">✍️ 先 寫 直線 ➜ 最後 在 上面 點 一 點</small></span>':'')+(R.lastJ&&q.want==='J'?'<span class="lnw">⚠️ 大寫 <b>J</b> 上面 少了 <b>一橫</b><small class="lnr">✍️ 先 寫 上面 一橫 ➜ 再 往下 彎</small></span>':'')+(ln?'<span class="lnw">📏 形狀 對了，但是 <b>'+esc(ln.words)+'</b><small class="lnr">✍️ ⬆️ 頂天 · ⬇️ 立地 · 🚫 不超線（紅圈 ＝ 沒 碰到、紅線 ＝ 超出）</small></span>':R.lastGot&&R.lastGot!==q.want?'<span>（電腦看到的是 <b>'+esc(R.lastGot)+'</b>）</span>':''):'',
  body:'<div class="ltr" id="ltr"></div><div class="lnh">📏 頂天立地：<b>●</b> 的 地方 都 要 碰到 線，不可以 超出</div>',after:function(rt){var l=(rt||document).querySelector('#ltr'),fig=function(t,c){var f=H('div','ltf','<span>'+t+'</span>');f.appendChild(c);return f},up=function(c){return c===c.toUpperCase()},nm=function(c){return (up(c)?'大寫 ':'小寫 ')+'<b>'+esc(c)+'</b>'};
   /* 2026-10-26 第二十六次 第 1-4B 點（老師：用 正確 的 格線 呈現 題目 的 字母 和 正確答案 的 字母，比較 大寫 小寫 在 格線 的 位置）*/
   if(G.id==='q5'){l.appendChild(fig((q.lis?'比一比：':'題目：')+nm(q.show),letterCanvas(q.show,big,'#3A1A80')));l.appendChild(H('span','ar','➜'));l.appendChild(fig('✅ 正確答案：'+nm(q.want),letterCanvas(q.want,big,'#0A5E2D',1)))}
   else{var U=up(q.want)?q.want.toLowerCase():q.want.toUpperCase();l.appendChild(fig('✅ 正確答案：'+nm(q.want),letterCanvas(q.want,big,'#0A5E2D',1)));if(HW.T[U]&&U!==q.want){l.appendChild(H('span','ar','↔'));l.appendChild(fig('比一比：'+nm(U),letterCanvas(U,big,'#3A1A80')))}}
   l.appendChild(H('div','',''));if(ln&&R.lastSk){var m=$('#mysk');if(m)m.appendChild(skCanvas(R.lastSk,Math.round(Math.min(innerHeight*.13,130)),ln))}
   }}}
FB.q4=function(q,p){var w=PHM[q.say];if(typeof p==='string'&&p.indexOf('pic:')===0){var y=PHM[p.slice(4)];return {efb:function(){return EFB.pics({you:{w:y[0],zh:y[1],ic:y[2]},ok:{w:w[0],zh:w[1],ic:w[2]},sl:['M1',q.say]})},you:'<span style="font-size:1.8em">'+y[2]+'</span>',body:'<div style="font-size:clamp(60px,10vh,100px)">'+w[2]+'</div>'+gloss(q.say),say:q.say}}
  var o=fbWrite(q);o.body+='<div style="display:flex;align-items:center;justify-content:center;gap:16px"><span style="font-size:clamp(44px,7vh,70px)">'+w[2]+'</span>'+gloss(q.say).replace('<b>'+q.say,'<b><u style="color:#FFE07A">'+q.say[0]+'</u>'+q.say.slice(1))+'</div>';o.say=q.say;o.efb=function(){return efHand(q,p,q.say,w[1],w[2],['M1',q.say])};return o};
/* 5 🪞 大小寫 魔鏡：形狀 對 ＋ 頂天立地、不超線 才 得分；對了 ＝ 鏡子 轉一圈 發光 */
REN.q5=function(q,st){if(q.az){renAZ(q,st);return}var mi;writeUI(st,q,function(L){mi=H('div','mirror');L.appendChild(mi);var up=q.show===q.show.toUpperCase();if(R.lw&&R.mg)L.insertBefore(mgBook(),mi);   /* 第四十五次 第 3 點：每 一種 字母 書寫 都 有 自己 的 收集 書 */
   /* 2026-10-26 第二十八次：🔊 聽 字母（不給 看）➜ 寫 大寫／小寫（q.lis）*/
   if(q.lis){var wu=q.want===q.want.toUpperCase(),SL=q.lisw?[['M1',q.say],['M1',q.say]]:[['',q.say+'.'],['',q.say+'.']],sy=function(){sayList(SL)};mi.classList.add('lis');if(q.lisw)mi.classList.add('orb');mi.innerHTML=(q.lisw?'<span class="morb" aria-hidden="true"></span>':'')+'<button class="mlis" aria-label="聽">🔊</button>';   /* 第四十四次 第 6-(1) 點：字首音 題目 不放 單字 的 圖（只 用 聽）；🔮 魔法 水晶球＋📖 魔法 書 */mi.querySelector('.mlis').onclick=sy;
    L.appendChild(H('div','ask',q.lisw?'🔊 聽 單字 ➜ 寫 <b>第一個 字母</b> 的 '+caseTag(q.want)+'<small>頂天立地、不超線</small>':'🔊 聽 一個 字母 ➜ 寫 它 的 '+caseTag(q.want)+'<small>頂天立地、不超線</small>'));setTimeout(function(){if(R.q!==q)return;tPause();sayList(SL,function(){if(R.q===q&&!BUSY)tGo()})},350);return}   /* 第四十一次 第 7-C 點：q.lisw ＝ 聽 單字（男聲 慢 2 次）、圖 幫忙 記 意思 */
   L.appendChild(H('div','ask','鏡子裡 是 '+(up?'<b>大寫</b>':'<b>小寫</b>')+' ➜ '+caseTag(q.want)+'<small>頂天立地、不超線</small>'));setTimeout(function(){var h=Math.min(mi.clientHeight*.86,320);mi.appendChild(letterCanvas(q.show,h,'#3A1A80'))},0)});
  WOK=function(q,L){mi.classList.add('magic');if(R.lw&&R.mg&&!R.x){mgWin(q,mi);return}sayList([['',q.want+'.']]);good(mi)}};
FB.q5=function(q,p){var o=fbWrite(q);if(q.lisw){o.say=q.say;o.body+='<div style="display:flex;align-items:center;justify-content:center;gap:16px">'+gloss(q.say).replace('<b>'+q.say,'<b><u style="color:#FFE07A">'+q.say[0]+'</u>'+q.say.slice(1))+'</div>';o.efb=function(){return efHand(q,p,q.say,zhOf(q.say),'',['M1',q.say])};return o}o.say=q.want+'.';o.body+=gloss(q.want).replace('<i></i>','<i>'+(q.want===q.want.toUpperCase()?'大寫':'小寫')+'</i>');return o};
/* ══ 2026-11-09 第四十五次 第 1 點：📝 三年級 成長測驗 25 題 挑戰（⚡ 現場任務 set g25；資料 g3mid/_gt_data.js；規格 g3mid/CLAUDE.md「第四十五次」）
   跟 考卷 一樣 三 關：🔤 聽寫 字母 15（聽 字母 3 次 ➜ ① 寫 大寫 ➜ ② 寫 小寫）、👂 開頭 的 音 6（聽 兩個 字 ➜ ⭕ Same／❌ Different）、🖼 聽 一句 選 圖 4（三張 圖）。
   每 一回 重新 抽：這一位 學生 最近 做過 的 先 不出（gtPick）；答錯頁、答對頁、錯題 總複習 ＝ 新 25 題 同一套 ══ */
var GT=${J(GTD)},GTALL=GT.GL.concat(GT.GS.slice(0,GT.NGS1),GT.GC,GT.GS.slice(GT.NGS1)),GTL=[{id:'gl',ic:'🔤',nm:'聽寫 字母',how:'🔊 聽 字母 ➜ ① 寫 大寫 ➜ ② 寫 小寫（頂天 立地）',t:45,c1:'#5B2BD6',c2:'#2BB3FF'},{id:'gs',ic:'👂',nm:'開頭 的 音',how:'🔊 聽 兩個 字 ➜ 開頭 的 音 一樣 ⭕ Same、不一樣 ❌ Different',t:25,c1:'#0E8A5F',c2:'#7BE0A8'},{id:'gc',ic:'🖼',nm:'聽 一句 選 圖',how:'🔊 聽 一句 話 ➜ 三張 圖 選 一張',t:20,c1:'#C2410C',c2:'#FDBA74'}];
function gtPick(key,arr,n,ok){var k='g3m_gt_'+key+'_'+((typeof SCID!=='undefined'&&SCID)||'0'),seen=[];try{seen=JSON.parse(ls(k)||'[]')}catch(e){}
  var idx=arr.map(function(q,i){return i}).filter(function(i){return !ok||ok(arr[i])}),fr=shuf(idx.filter(function(i){return seen.indexOf(i)<0})),od=idx.filter(function(i){return seen.indexOf(i)>=0}).sort(function(a,b){return seen.indexOf(a)-seen.indexOf(b)}),pk=[],ks={};
  fr.concat(od).forEach(function(i){if(pk.length>=n)return;var u=arr[i].k||arr[i].up||(arr[i].a+arr[i].b);if(ks[u])return;ks[u]=1;pk.push(i)});
  try{ls(k,JSON.stringify(seen.filter(function(i){return pk.indexOf(i)<0}).concat(pk)))}catch(e){}return pk.map(function(i){return arr[i]})}
/* 2026-11-12 第四十七次：通過率 最低 前 5 題（112＋113，GT.TOP）每 一回 一定 出：N、Q、J；一樣 的 至少 2 組 m／h／b／y；不一樣 一定 1 組 f／v；Close your book. */
function gtTop(key,arr,nT,isT,n,ok){var a=nT?gtPick(key+'t',arr,nT,function(q){return (!ok||ok(q))&&isT(q)}):[];return a.concat(gtPick(key,arr,n-a.length,function(q){return (!ok||ok(q))&&!(nT&&isT(q))}))}   /* 其他 的 ＝ 不是 TOP 的（TOP 的 輪流 出，連 幾 回 不 重複）*/
function startGT(N){var C=GT.GCNT,T=GT.TOP||{},tg=T.gl||[],t1=T.gs1||[],t0=T.gs0||[],tc=T.gc||[],
  L=GT.GL.filter(function(q){return tg.indexOf(q.lo)>=0}).concat(gtPick('gl',GT.GL,C.gl-tg.length,function(q){return tg.indexOf(q.lo)<0})),
  S=shuf(gtTop('gs1',GT.GS,Math.min(2,t1.length),function(q){return t1.indexOf(q.on)>=0},3,function(q){return q.same}).concat(gtTop('gs0',GT.GS,t0.length?1:0,function(q){return t0.some(function(p){return (q.on===p[0]&&q.on2===p[1])||(q.on===p[1]&&q.on2===p[0])})},3,function(q){return !q.same}))),
  P=GT.GC.filter(function(q){return tc.indexOf(q.say)>=0}).concat(gtPick('gc',GT.GC,C.gc-tc.length,function(q){return tc.indexOf(q.say)<0}));
  LVS=GTL;var qs=[],lv=[];[L,S,P].forEach(function(A,i){shuf(A).forEach(function(q){qs.push(q);lv.push(i)})});
  R={x:N,bk:'G',pt:100/N,i:-1,qs:qs,lvOf:lv,cnt:[L.length,S.length,P.length],nsim:[0,0,0],k:-1,lv:-1,gk:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now(),qk:0};if(XQUIET)return;xDel(N);xSave();coopStart();
  document.body.classList.add('ing');$('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#sc').textContent='0';$('#cmb').className='cmb';$('#cmb').textContent='';$('#stage').innerHTML='';next()}
/* 🔤 聽寫 字母：一題 寫 兩次（大寫 ➜ 小寫），兩次 都 對 才 算 對；寫 大寫 對 了 ＝ 綠色 ✅ ➜ 換 小寫（時間 接著 算）*/
REN.gl=function(q,st){var ph=0,SL=[['X',q.say+'.'],['X',q.say+'.'],['X',q.say+'.']];/* 第五十三次：X ＝ 老師 給 的 錄音 */R.lastImg=null;R.lastLn=null;R.lastSk=null;
  function draw(){st.innerHTML='';var cur={show:ph?q.lo:q.up,want:ph?q.lo:q.up,say:q.say,lis:1};R.glq=cur;
   writeUI(st,cur,function(L){L.appendChild(H('div','glstep','<span class="'+(ph?'ok':'on')+'">① 大寫'+(ph?' ✅ <b>'+q.up+'</b>':'')+'</span><i>➜</i><span class="'+(ph?'on':'')+'">② 小寫</span>'));
    var mi=H('div','mirror lis','<button class="mlis" aria-label="聽">🔊</button>');L.appendChild(mi);mi.querySelector('.mlis').onclick=function(){sayList(SL.slice(0,1))};
    L.appendChild(H('div','ask','<b class="glph">'+(ph?'②':'①')+'</b>🔊 聽 字母 ➜ 寫 '+caseTag(cur.want)+'<small>頂天立地、不超線</small>'));
    if(!ph)setTimeout(function(){if(R.q!==q)return;tPause();sayList(SL,function(){if(R.q===q&&!BUSY)tGo()})},350)});
   WOK=function(c,L){if(ph===0){ph=1;BUSY=true;tPause();st.appendChild(H('div','glok','✅ 大寫 <b>'+q.up+'</b> 對了！<small>➜ ② 再 寫 小寫</small>'));setTimeout(function(){if(R.q!==q)return;BUSY=false;draw();tGo()},1300)}else good(L)}}
  draw()};
FB.gl=function(q,p){var c=R&&R.q===q&&R.glq?R.glq:{want:q.up,show:q.up},o=fbWrite(c),lo=c.want===q.lo;
  o.you=o.you?(lo?'② 小寫：':'① 大寫：')+o.you:'';
  o.body='<div class="ltr" id="ltr"></div><div class="lnh">📏 頂天立地：<b>●</b> 的 地方 都 要 碰到 線，不可以 超出</div>';
  o.after=function(rt){var l=(rt||document).querySelector('#ltr');if(!l)return;var big=Math.round(Math.min(innerHeight*.2,220)),fig=function(t,cv){var f=H('div','ltf','<span>'+t+'</span>');f.appendChild(cv);return f};
   l.appendChild(fig('✅ 大寫 <b>'+esc(q.up)+'</b>',letterCanvas(q.up,big,'#0A5E2D',1)));l.appendChild(H('span','ar','＋'));l.appendChild(fig('✅ 小寫 <b>'+esc(q.lo)+'</b>',letterCanvas(q.lo,big,'#0A5E2D',1)));
   var ln=R.lastLn&&!R.lastLn.ok?R.lastLn:null,m=$('#mysk');if(m&&ln&&R.lastSk)m.appendChild(skCanvas(R.lastSk,Math.round(Math.min(innerHeight*.13,130)),ln))};
  o.say=q.say+'.';o.sl=[['X',q.say+'.']];o.show=q.up+' '+q.lo;return o};
/* 👂 開頭 的 音：題目 只 用 聽（跟 考卷 一樣 看不到 字）；①② 兩個 喇叭 唸到 哪 個 亮 哪 個、可以 再 點；男聲 慢（audio/m1）*/
function gtW1(w,d){sayList([[(window.ENAUDM||{})[akey(w)]?'M1':'',w]],d)}
REN.gs=function(q,st){var w=H('div','gsw','<div class="gsq"><button class="gsb" data-i="0"><span class="gsn">①</span><span class="gsi">🔊</span></button><span class="gsv">🆚</span><button class="gsb" data-i="1"><span class="gsn">②</span><span class="gsi">🔊</span></button></div><div class="ask">🔊 聽 兩個 字 ➜ <b>開頭 的 音</b> 一樣 嗎？</div><div class="gso"></div>'),bs=w.querySelectorAll('.gsb'),O=w.querySelector('.gso'),W=[q.a,q.b],my=QID;
  function lit(i){[].forEach.call(bs,function(b,k){b.classList.toggle('on',k===i)})}
  function one(i,d){lit(i);gtW1(W[i],function(){lit(-1);if(d)d()})}
  function both(d){one(0,function(){setTimeout(function(){if(my===QID)one(1,d)},500)})}
  [].forEach.call(bs,function(b){b.onclick=function(){if(!BUSY)one(+b.dataset.i)}});
  [['same','⭕','Same','一樣'],['diff','❌','Different','不一樣']].forEach(function(x){var b=H('button','gsk '+x[0],'<b>'+x[1]+'</b><span>'+x[2]+'<i>'+x[3]+'</i></span>');b.onclick=function(){if(BUSY)return;if(x[0]===q.o[0]){b.classList.add('ok');good(b)}else{b.classList.add('no');R.pick=x[0];miss(x[0])}};O.appendChild(b)});
  st.appendChild(w);setTimeout(function(){if(R.q!==q||my!==QID)return;tPause();both(function(){setTimeout(function(){if(my===QID)both(function(){if(R.q===q&&!BUSY)tGo()})},700)})},400)};
FB.gs=function(q,p){var A=XBK==='F'?FINW:XBK==='N'?Object.assign({},FINW,GT.GTW,NW):GT.GTW,PA=XBK==='F'?FINIPA:XBK==='N'?Object.assign({},FINIPA,GT.IPA):GT.IPA,f=function(w){if(!A[w])A[w]=['',''];   /* 第一百四十五次：期末〔新版〕8 題 的 字 不在 成長測驗 字表 ➜ 以前 答錯 會 停住 */return '<div class="gsf"><span class="gse">'+A[w][1]+'</span><b><u>'+esc(w[0])+'</u>'+esc(w.slice(1))+'</b><i>'+esc(A[w][0])+'</i><em>'+esc(PA[w[0]]||'')+'</em></div>'};   /* 第六十六次：期末 的 👂 開頭 的 音 用 期末 的 字 */
  return {efb:function(){return EFB.two({you:p,same:q.same,a:{w:q.a,zh:A[q.a]&&A[q.a][0],ic:A[q.a]&&A[q.a][1]},b:{w:q.b,zh:A[q.b]&&A[q.b][0],ic:A[q.b]&&A[q.b][1]},sl:[[(window.ENAUDM||{})[akey(q.a)]?'M1':'',q.a],[(window.ENAUDM||{})[akey(q.b)]?'M1':'',q.b]],late:p==null})},you:p?(p==='same'?'⭕ Same':'❌ Different'):'',body:'<div class="gsfb">'+f(q.a)+'<span class="gsx '+(q.same?'y':'n')+'">'+(q.same?'⭕ 一樣':'❌ 不一樣')+'</span>'+f(q.b)+'</div>'+(q.same&&q.a[0]!==q.b[0]?'<div class="lnh">💡 '+esc(q.a[0])+' 和 '+esc(q.b[0])+' 字母 不一樣，開頭 的 音 一樣 都 是 /k/</div>':''),
   say:q.say,sl:[[(window.ENAUDM||{})[akey(q.a)]?'M1':'',q.a],[(window.ENAUDM||{})[akey(q.b)]?'M1':'',q.b]],show:q.a+' ／ '+q.b+'（'+(q.same?'⭕ 一樣':'❌ 不一樣')+'）'}};
/* 🖼 聽 一句 選 圖：三張 圖（照片 img/、漫畫 _scenes.js），錯 的 兩張 ＝ 相近 的（打開／闔上、早安／午安、哈囉／再見…）*/
function gcPic(k){return GT.PICS[k]==='img'?'<img src="img/'+k+'.jpg" alt="">':(SCSVG[k]||'')}
REN.gc=function(q,st){var opts=shuf(q.o.slice()),w=H('div','gcw'),my=QID;st.appendChild(hearBtn(function(){sayT(q.say)}));
  w.innerHTML=opts.map(function(k,i){return '<button class="gcp" data-k="'+k+'"><span class="gcn">'+(i+1)+'</span>'+gcPic(k)+'</button>'}).join('');
  st.appendChild(H('div','ask','🔊 聽 一句 話 ➜ 選 對 的 圖'));st.appendChild(w);
  [].forEach.call(w.children,function(b){b.onclick=function(){if(BUSY)return;var k=b.dataset.k;if(k===q.k){b.classList.add('ok');good(b)}else{b.classList.add('no');R.pick=k;miss(k)}}});
  setTimeout(function(){if(R.q!==q||my!==QID)return;tPause();sayList([['',q.say],['',q.say]],function(){if(R.q===q&&!BUSY)tGo()})},400)};
FB.gc=function(q,p){return {you:p&&p!==q.k?'<span class="gcy">'+gcPic(p)+'</span>':'',body:'<div class="gcfb">'+gcPic(q.k)+'</div>'+gloss(q.en),say:q.say,show:q.en}};
/* ══ 2026-12-20 第一百四十一次：🏁 期末 25 題〔新版〕（計畫 g3mid/2026-12-20_第一百三十四次_期末25題新版_製作計畫.md；規格 g3mid/CLAUDE.md 最上面「第一百四十一次」）══
   題庫 加密（fin2enc.js），只有 老師 在 ⚡ 現場任務 開（set f2a～f2e）、大螢幕 把 鑰匙 寫到 rooms/0班/k2 的 時候 平板 才 解得開；在家、公開 網址 一題 都 拿不到。
   XBK 'N'：主題 NTH（a ＝ 考卷 A～C）；一題 ＝ {id, sec, fam, …, e:[錯誤 類型]}；題號 ＝ id（XA() ＝ NB.Q）。
   第 1 次 25 題（A 8、B 8、C 9；同 一大題 先 抽 這位 學生 練 最少 次 的 家族、先 出 沒 做過 的）；第 2 次 以後 10 題（先 出 上次 錯 的 原題 ➜ 同 家族 類似題 ➜ 補）。
   素面版：作答 核心 ＝ 現成 的（👂 開頭 的 音 REN.gs）＋ 兩個 新 的（na 聽 字 選 第一個 字母、nc 聽 句子 兩張 圖 選 一張）；遊戲 外殼 等 老師 說「同意」再 加。 */
var NB=null,NTH='a',NW={},NERR={},NCODE={a:'x25',b:'n25',c:'g25',d:'x50',e:'n50',g:'g50'},NNAME={g:'',a:'主題 ① 1～3',b:'主題 ② 1～4',c:'主題 ③ 1～6',d:'主題 ④ 1～8',e:'主題 ⑤ 5～8'},
 NSEC={a:[['A',8],['B',8],['C',9]],b:[['A',4],['B',4],['C',5],['D',12]],c:[['A',2],['B',2],['C',3],['D',6],['E',6],['F',6]],d:[['A',2],['B',2],['C',3],['D',6],['E',3],['F',3],['G',3],['H',3]],e:[['E',7],['F',6],['G',6],['H',6]]},   /* 2026-12-22 第一百四十五次：D 一組 ＝ 2 題 的 分（12 ＝ 6 組）*/
 NRV={na:'q1',gs:'gs',nc:'q2',nd:'nd',ne:'ne',nf:'q6',ng:'ng',nh:'nh'},
 NL={A:{id:'na',ic:'🔤',nm:'聽 字 ➜ 第一個 字母',how:'🔊 聽 一個 字 ➜ 兩個 字母 選 一個（這個 字 的 第一個 字母）',t:15,c1:'#5B2BD6',c2:'#2BB3FF'},
  B:{id:'gs',ic:'👂',nm:'開頭 的 音',how:'🔊 聽 兩個 字 ➜ 開頭 的 音 一樣 ⭕ Same、不一樣 ❌ Different',t:15,c1:'#0E8A5F',c2:'#7BE0A8'},
  C:{id:'nc',ic:'🖼',nm:'聽 句子 ➜ 選 圖',how:'🔊 聽 一句 話（或 兩個 人 的 對話）➜ 兩張 圖 選 一張',t:15,c1:'#C2410C',c2:'#FDBA74'},
  D:{id:'nd',ic:'🔢',nm:'聽 4 句 ➜ 排 順序',how:'🔊 聽 4 句 ➜ 照 順序 按 4 張 圖（①②③④）｜按錯 ➜ 再 按 一次 那 張 圖 就 拿掉',t:45,c1:'#0F766E',c2:'#5EEAD4'},
  E:{id:'ne',ic:'💬',nm:'對話 填空',how:'👀 讀 一讀 ➜ 選 一個 放進 空格',t:30,c1:'#1D4ED8',c2:'#93C5FD'},
  F:{id:'nf',ic:'✏️',nm:'看 圖 拼字',how:'✏️ 看 圖 和 中文 ➜ 點 字母，把 空格 補 完',t:30,c1:'#6D28D9',c2:'#C4B5FD'},
  G:{id:'ng',ic:'📖',nm:'讀 短文',how:'📖 左邊 讀 短文 ➜ 右邊 選 答案',t:40,t1:75,c1:'#BE123C',c2:'#FDA4AF'},
  H:{id:'nh',ic:'📋',nm:'看 表格',how:'📋 左邊 看 表格 ➜ 右邊 選 答案',t:30,t1:45,c1:'#A16207',c2:'#FDE047'}};
/* 短文、表格：換 一篇／換 一張 ＝ 時間 多 一點（t1）*/
function nT(){if(!R||XBK!=='N'||!G.t1)return G.t;var pv=R.qs[R.k-1];return pv&&pv.sec===R.q.sec&&pv.p===R.q.p?G.t:G.t1}
function nW(q){return q.sec==='D'||q.n2?2:1}   /* 🔢 一組 ＝ 2 題（四年級：A 一組 3 張 字卡、D 一組 4 張 圖、F 一句 兩格 也 是，題庫 標 n2）*/
function nS2(s){return s==='D'||!!(NL[s]&&NL[s].n2)}
/* 新 大題 的 秒懂 動畫：從 期末 原本 的 動畫 挑 對得上 的 幾 頁 組 成（句子 都 有 現成 的 語音）*/
(function(){var F=function(id,L){return L.map(function(i){return RVDF[id].sc[i]})},P=function(c,h,n){var o={};for(var k in c)o[k]=c[k];if(h)o.h=h;if(n)o.n=n;return o};
 var q3=F('q3',[0,1,4]),q8=F('q8',[0,1]),q7=F('q7',[0,1,2]),q2=F('q2',[0,1,2]),dc=F('dc',[2,4]);
 RVDF.nd={id:'nd',ic:'🔢',nm:'聽 4 句 ➜ 排 順序',qz:[],key:[0,1],sc:[P(q3[0],'① 先 看 4 張 圖，想 英文 怎麼 說'),P(q2[2],'② 聽 一句 ➜ 抓 關鍵 的 字','聽到 心情、樣子、東西 ＝ 關鍵 的 字 ➜ 找 圖'),P(dc[1],'③ 聽到 No ➜ 答案 在 後面 那 一句'),q3[1]]};
 RVDF.ne={id:'ne',ic:'💬',nm:'對話 填空',qz:[],key:[1,3],sc:q8.concat(q7)};
 RVDF.ng={id:'ng',ic:'📖',nm:'讀 短文',qz:[],key:[0,2],sc:[P(q2[0],'① 先 看 題目：是 問 誰？','先 找 題目 裡 的 名字，再 回去 短文 找 那 個 人'),P(dc[0],'② 找 那 個 人 說 的 那 一行','名字 後面 的 話 ＝ 他／她 說 的 話'),P(dc[1],'③ 看到 No ➜ 讀 後面 那 一句')]};
 RVDF.nh={id:'nh',ic:'📋',nm:'看 表格',qz:[],key:[0,1],sc:[P(q2[0],'① He ＝ 男生：找 男生 的 那 一行'),P(q2[1],'② She ＝ 女生：找 女生 的 那 一行'),P(q3[0],'③ 往 右 看：心情、樣子、東西','can make ＝ 會 做；看 那 一行 最 右邊 的 東西')]}})();
var N0=null;
function nSet(B){if(!N0)N0=[NL,NSEC,NNAME,NRV];NL=N0[0];NSEC=N0[1];NNAME=N0[2];NRV=N0[3];NB=B;THS=B.x?['g']:['a','b','c','d','e'];if(B.x)B.Q.forEach(function(q){q.x25=1});if(window.N2AN)N2AN.set(B.AN);document.body.classList.add('f2on');window.__ZNO=B.gr===4?1:0;
  /* 2026-12-22 第一百四十五次 四年級：每 大題 是 什麼、幾 題、主題 名字、秒懂 動畫 都 放 在 加密 題庫 裡 */
  if(B.NL){NL=B.NL;NSEC=B.NSEC;NNAME={};for(var k9 in B.NNAME)NNAME[k9]=String(B.NNAME[k9]).replace(/整張 |閱讀 |考卷 | 大題/g,'').replace(/[A-H](?=～|$)/g,function(x){return x.charCodeAt(0)-64});/* 老師 2026-12-27：畫面上不寫「考卷」「大題」，字母也改成號碼（A～C ➜ 1～3）*/NRV={};for(var n9 in NL)NRV[NL[n9].id]=NL[n9].id}
  if(B.PH)for(var p9 in B.PH)GL[p9]=B.PH[p9];
NW=B.W||{};NERR=B.ERR||{};window.F2AU=B.AU||{};var Z=B.ART||{},k;for(k in Z)SCSVG[k]=Z[k];Z=B.GL||{};for(k in Z)GL[k]=Z[k];
  if(B.RV){var tk=function(s){var T=toks(s),o=[];for(var i=0;i<T.length;i++){var z=zhAt(T,i),w=T[i].replace(/’/g,"'");while(/^[.,?!]$/.test(T[i+1]||''))w+=T[++i];o.push([w,z.replace('（名字）','名字')])}return o};
   for(var r9 in B.RV){var S9=B.RV[r9];S9.id=r9;S9.qz=[];S9.sc.forEach(function(c){c.t=tk(c.en);if(c.en2)c.t2=tk(c.en2);if(/^art:/.test(c.pic||''))c.pic=SCSVG[c.pic.slice(4)]||''});RVDF[r9]=S9}}
  if(B.gr===4||B.x)return;B.Q.forEach(function(q){if(q.sec==='A')q.zh=q.w+' ＝ '+(NW[q.w]||[''])[0];if(q.sec==='B')q.zh=q.a+' ／ '+q.b+'：開頭 的 音 '+(q.same?'一樣':'不一樣')})}
function nK(t){return 'f2'+t+'_'+(typeof SCG!=='undefined'&&SCG===4?4:3)+NTH+'_'+((typeof SCID!=='undefined'&&SCID)||'0')}
function nJ(t,d){try{return JSON.parse(ls(nK(t))||'null')||d}catch(e){return d}}
function nPut(t,v){try{localStorage.setItem(nK(t),JSON.stringify(v))}catch(e){}}
/* 抽 n 題：同 一大題 先 抽 練 最少 次 的 家族（一樣 ＝ 隨機），同 家族 先 出 沒 做過 的 */
/* 🎮 x 題庫：沒做過的第一種（z 0）➜ 沒做過的第二種（z 1）➜ 做過的；一個小題家族先出一題；短文、表格 ＝ 一次只用一篇 */
function nPickX(sec,n,skip){var sn=nJ('sn',[]),L=shuf(NB.Q.filter(function(q){return q.sec===sec&&!q.off&&!(skip&&skip[q.id])})),sc=function(q){return (sn.indexOf(q.id)>=0?2:0)+(q.z?1:0)},out=[],fam={};L=L.map(function(q,i){return [sc(q),i,q]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(x){return x[2]});
  if(nS2(sec))n=Math.ceil(n/2);if((sec==='G'||sec==='H')&&L.length){var P=[];L.forEach(function(q){if(P.indexOf(q.p)<0)P.push(q.p)});P.forEach(function(p){L.forEach(function(q){if(q.p===p&&out.length<n)out.push(q)})});return nBy(out)}
  for(var r=0;r<2;r++)L.forEach(function(q){if(out.length<n&&out.indexOf(q)<0&&(r||!fam[q.fam])){fam[q.fam]=1;out.push(q)}});return out}
function nPick(sec,n,skip){if(NB.x)return nPickX(sec,n,skip);var fc=nJ('fc',{}),seen=nJ('sn',[]),L=NB.Q.filter(function(q){return q.sec===sec&&!q.off&&!(skip&&skip[q.id])}),F={},out=[];
  L.forEach(function(q){(F[q.fam]=F[q.fam]||[]).push(q)});var fs=shuf(Object.keys(F));fs.sort(function(a,b){return (fc[a]||0)-(fc[b]||0)});
  Object.keys(F).forEach(function(f){F[f]=shuf(F[f]);F[f].sort(function(a,b){return (seen.indexOf(a.id)>=0?1:0)-(seen.indexOf(b.id)>=0?1:0)})});
  if(nS2(sec))n=Math.ceil(n/2);   /* 一組 ＝ 2 題 */
  if(NB.gr!==4&&(sec==='G'||sec==='H')&&n>1){var per=n>5?Math.ceil(n/2):n;fs.forEach(function(f){if(out.length<n)out=out.concat(F[f].slice(0,Math.min(per,n-out.length)))});return nBy(out)}   /* 同 一篇 短文、同 一張 表 連 著 出（5 題 以內 ＝ 一篇，6 題 ＝ 兩篇）*/
  var r=0;while(out.length<n&&r<20){fs.forEach(function(f){if(out.length<n&&F[f][r])out.push(F[f][r])});r++}return out}
function nBy(L){return L.map(function(q,i){return [q,i]}).sort(function(a,b){return (a[0].p||0)-(b[0].p||0)||a[0].id-b[0].id}).map(function(x){return x[0]})}
/* 第一百四十五次：遊戲外殼（f2sh.js；1 甲 魔法對決、2 乙 射靶、3 丙 PS5 槍戰風格）。老師說「同意」以前 只有 老師 試玩（?f2t=…&sh=1～3）打得開；題目、作答、分數 都 不變 */
var SHM=window.F2T||/[?&]f2t=/.test(location.search)?+((/[?&]sh=([1-5])/.exec(location.search)||[0,0])[1]):0,SHP=null;
if(SHM){document.addEventListener(window.PointerEvent?'pointerdown':'touchstart',function(e){var t=e.changedTouches?e.changedTouches[0]:e;SHP=[t.clientX,t.clientY]},true);(function(){var s=document.createElement('script');s.src=SHM===4?'../vs/a3one.js':SHM===5?'x25.js':'f2sh.js';document.head.appendChild(s)})()}
/* ⚡ 現場任務：老師在大螢幕選〔⚔️ 每 5 題 PK 一場：開〕（cfg.pk5）➜ 平板才下載 3D；沒選 ＝ 跟以前一樣 */
/* 🎮 f2g ＝「一個畫面」的 3D 闖關（_x25.js；老師 2027-01-01 訊息 198 第 ② 件）：題庫另外一份 fin2x3.js，開這個任務才下載 */
function x5Need(cb){if(window.X25){if(cb)cb(1);return}var s=document.createElement('script');s.src='x25.js';s.onload=function(){if(cb)cb(1)};s.onerror=function(){if(cb)cb(0)};document.head.appendChild(s)}
function pkLive(v){if(window.F2T)return;if(v&&v.set==='f2g'){SHM=5;x5Need(function(ok){if(ok)X25.need(function(){x5Pre()})});x5Fb('one_f2');return}if(v&&v.pk5&&/^f2[a-e]$/.test(v.set||'')){SHM=4;x5Fb('one_25');if(!pkLive.o){pkLive.o=1;var s=document.createElement('script');s.src='../vs/a3one.js';s.onload=function(){try{A3ONE.load()}catch(e){}};document.head.appendChild(s)}}else SHM=0}
/* 3D 的圖先在背景下載（g3mid/x25pre.js；看「全程安靜」、選主角的時候就在下載了）。學生等待頁 live/ 更早就開始：老師一選好 3D 闖關（rooms/0班/nx）*/
function x5Pre(){if(x5Pre.o)return;x5Pre.o=1;var s=document.createElement('script');s.src='x25pre.js';s.onload=function(){X25PRE.go('../')};s.onerror=function(){x5Pre.o=0};document.head.appendChild(s)}
/* 💬 3D 闖關結束以後的 15 秒問卷（老師永久規定：每一次遊戲結束都有問卷；共用 fbq/tab.js） */
function x5Fb(k){x5Fb.k=k;var go=function(){FBTAB.on({list:[x5Fb.k],base:'../'})};if(window.FBTAB){go();return}if(x5Fb.o)return;x5Fb.o=1;var s=document.createElement('script');s.src='../fbq/tab.js';s.onload=go;s.onerror=function(){x5Fb.o=0};document.head.appendChild(s)}
function shOn(){return !!(SHM&&window.F2SH&&F2SH.on())}
function shOff(){if(shOn())F2SH.stop();if(window.A3ONE)A3ONE.stop()}
/* ⚔️ 丁 3D 對戰（老師 2026-12-29 訊息 135；12/28 訊息 131：「學生必須答完 5 題，才能進入 PK 戰鬥的遊戲畫面。」）：每答完 5 題 ➜ 用剛剛那 5 題的句子 PK 一場（vs/a3one.js，7 種手勢輪流）➜ 再答 5 題。輸贏不算成績；跑不動 ➜ 直接下一題 */
function pkAg(q){var o=null,L=[];try{o=FB[LVS[R.lv].id](q,null)}catch(e){}((o&&o.sl)||(q.en?[['',q.en]]:[])).forEach(function(x){var T=shTk(x[1]);T[0].forEach(function(w,i){var z=T[1][i];if(!z&&/^[A-Z][a-z]+[.,?!]*$/.test(w)&&!/^(The|To|A|An)$/.test(w))z=w.replace(/[.,?!]+$/,'');L.push([w,z])})});return L}
function pkFin(go){if(SHM!==4||!window.A3ONE||!R||!R.x||R.k<0||R.pkk===R.k)return false;R.pkk=R.k;(R.pkL=R.pkL||[]).push([R.q,R.ok>(R.pkO||0),pkAg(R.q)]);R.pkO=R.ok;var N5=Math.floor((R.k+1)/5);if(N5<=(R.pkn||0)||!A3ONE.on())return false;R.pkn=N5;   /* 排順序的題一頁 ＝ 2 題，題號會一次跳 2 ➜ 不可以只看「剛好是 5 的倍數」 */
 var L=R.pkL.slice(R.pk0||0),my=R,t0p=Date.now(),id=(typeof SCID!=='undefined'&&SCID)||'';QID++;$('#stage').innerHTML='';A3ONE.play({g:window.F2G===4||/[?&]g=4/.test(location.search)?4:3,L:L.filter(function(x){return !x[1]}).concat(L.filter(function(x){return x[1]})).map(function(x){return {ag:x[2],zh:x[0].zh}}),ok:R.Q.slice(-5).filter(function(x){return x[0]===1}).length,wd:L.map(function(x){return [x[0].en,x[0].w,(x[0].o||[])[0]].join(' ')}).join(' '),name:id?(+String(id).slice(3))+' 號':'你',id:id,done:function(){if(R===my&&!$('#game').hidden){R.t0+=Date.now()-t0p;/* 對戰的時間不算進作答時間 */go()}}});R.pk0=R.pkL.length;return true}
function shPt(el){var r=el&&el.getBoundingClientRect?el.getBoundingClientRect():null;if(r&&r.width&&r.width<innerWidth*.7&&r.height<innerHeight*.6)return [r.left+r.width/2,r.top+r.height/2];return SHP||[innerWidth/2,innerHeight*.6]}
function shTk(t){var T=toks(t.replace(/’/g,"'")),w=[],z=[];for(var i=0;i<T.length;i++){var x=T[i],c=window.zhAt?zhAt(T,i):zhOf(x);if(w.length&&(/^'/.test(x)||/^[.,?!]$/.test(x))){w[w.length-1]+=x.replace("'",'’');if(/^'/.test(x)&&c)z[z.length-1]+=(z[z.length-1]?' ':'')+c}else{w.push(x.replace("'",'’'));z.push(c||(T.length===1&&NW[x]?NW[x][0]:''))}}return [w,z]}
function shNew(lv){if(!shOn())return;var u=[];R.qs.forEach(function(q,k){if(R.lvOf[k]===lv&&u.indexOf(q)<0)u.push(q)});F2SH.sec(u.length,lv)}
/* 一關 做完 ➜ ⚡ 必殺時間（≦ 8 秒）：剛剛 那 一句 的 字 照 順序 打下來 */
function shFin(go){if(!shOn()||!R.x||R.lv<0||R.shf===R.lv||R.k<0||R.lvOf[R.k]!==R.lv||(R.k+1<R.qs.length&&R.lvOf[R.k+1]===R.lv))return false;R.shf=R.lv;var L=[],my=R;R.qs.forEach(function(q,k){if(R.lvOf[k]!==R.lv||q.off)return;try{var o=FB[LVS[R.lv].id](q,null);(o.sl||[['',o.say||q.en]]).forEach(function(x){L.push(x[1])})}catch(e){}});QID++;$('#stage').innerHTML='';F2SH.fin(L,shTk,function(){if(R===my&&!$('#game').hidden)go()});return true}
/* ══ 第一百四十五次 第 5 步 ══
   ① 錯題 紀錄 存 雲端：rooms/0班/f2m/5碼 ＝ {t, lt 最近 做 的 主題, a～e:{n 做了 幾次, w 錯題 編號, s 做過 的 編號, f 每 個 小題 練了 幾次（照 順序 的 數字）}}
      只有 編號 和 數字，沒有 題目、沒有 姓名；換 一台 平板 也 記得。讀不到（斷線）＝ 照 這台 平板 的
   ② 🔁 上一節 的 錯題 10 題（set f2r）：5 個 主題 答錯 還 沒 改對 的 原題 ➜ 同 一 種 小題 換 一題 ➜ 還 不夠 ＝ 做過 的 主題 裡 練 最少 的
   ③ ⚡ 快速 模式（老師 選 1～10 分鐘）：這 一班 最常 錯 的 3 大題 先 出，題數 照 時間（≦ 3 分 5 題、5 分 10 題、8 分 15 題、10 分 20 題）*/
var F2PL='',THS=['a','b','c','d','e'];
function nKt(t,th){return 'f2'+t+'_'+(typeof SCG!=='undefined'&&SCG===4?4:3)+th+'_'+((typeof SCID!=='undefined'&&SCID)||'0')}
function nJt(t,th,d){try{return JSON.parse(ls(nKt(t,th))||'null')||d}catch(e){return d}}
function nPt(t,th,v){try{localStorage.setItem(nKt(t,th),typeof v==='string'?v:JSON.stringify(v))}catch(e){}}
function f2Path(){return typeof CR!=='undefined'&&CR&&CR.room&&typeof SCID!=='undefined'&&SCID&&!window.F2T?'rooms/'+CR.room+(NB&&NB.x?'/f2x/':'/f2m/')+SCID:''}
function f2Me(){return (typeof SCID!=='undefined'?SCID:'')+(NB&&NB.x?'x':'')}
function f2Fam(){var o=[];NB.Q.forEach(function(q){if(o.indexOf(q.fam)<0)o.push(q.fam)});return o}
function f2Pull(cb){var d=0,p=f2Path(),me=f2Me(),go=function(){if(d)return;d=1;F2PL=me;cb()};if(!p||F2PL===me||typeof LDB==='undefined'||!LDB.on()){go();return}setTimeout(go,2500);
  LDB.get(p).then(function(v){if(!d&&v&&+v.t>(+ls(nKt('mt','z'))||0)){var F=f2Fam();THS.forEach(function(th){var o=v[th];if(!o)return;var fc={};(o.f||[]).forEach(function(n,i){if(n&&F[i]!=null)fc[F[i]]=n});nPt('w',th,o.w||[]);nPt('sn',th,o.s||[]);nPt('fc',th,fc);nPt('n',th,String(+o.n||0))});nPt('lt','z',String(v.lt||'a'));nPt('mt','z',String(+v.t))}go()},go)}
function f2Push(){var p=f2Path();if(!p||!NB||!R||R.nosend||typeof LDB==='undefined'||!LDB.on())return;var F=f2Fam(),v={t:Date.now(),lt:NTH};nPt('lt','z',NTH);nPt('mt','z',String(v.t));
  THS.forEach(function(th){var n=+(ls(nKt('n',th))||0),w=nJt('w',th,[]),s=nJt('sn',th,[]),fc=nJt('fc',th,{});if(!n&&!w.length&&!s.length)return;v[th]={n:n,w:w,s:s,f:F.map(function(x){return fc[x]||0})}});
  var sd=0,tx=0,wd={};THS.forEach(function(th){((v[th]||{}).w||[]).forEach(function(id){wd[id]=1})});NB.Q.forEach(function(q){if(wd[q.id]){if(/^(na|gs|n3|nw|nx)$/.test((NL[q.sec]||{}).id))sd++;else tx++}});v.x=[sd,tx];LDB.set(p,v)}
/* 做 一份 題目：CAP 題；wr ＝ 要 先 練 的 錯題（編號）；sl ＝ 補 題 輪流 的 大題 */
function nMake(CAP,wr,sl){var by={},pick={},out=[],tot=0,add=function(q){if(!q||q.off||pick[q.id]||tot+nW(q)>CAP)return;pick[q.id]=1;out.push(q);tot+=nW(q)};NB.Q.forEach(function(q){by[q.id]=q});
  wr.forEach(function(id){add(by[id])});wr.forEach(function(id){var q=by[id];if(q&&tot<CAP)add(shuf(NB.Q.filter(function(x){return x.fam===q.fam&&!pick[x.id]&&!x.off}))[0])});
  for(var i=0;tot<CAP&&i<60&&sl.length;i++)add(nPick(sl[i%sl.length],1,pick)[0]);return out}
function nGroup(out,ord){var secs=ord.filter(function(s){return out.some(function(q){return q.sec===s})}),r={qs:[],lv:[],cnt:[]};secs.forEach(function(s,i){var L=out.filter(function(q){return q.sec===s}),c=0;if(NB.gr!==4&&(s==='G'||s==='H'))L=nBy(L);L.forEach(function(q){for(var z=0;z<nW(q);z++){r.qs.push(q);r.lv.push(i);c++}});r.cnt.push(c)});LVS=secs.map(function(s){return NL[s]});return r}
function f2Qk(){var c=typeof CR!=='undefined'&&CR&&CR.cfg;if(!c||!c.qk||!/^f2[a-eg]$/.test(c.set||''))return 0;var m=(+c.left>0?+c.left:+c.d)/6e4;return m<=3.2?5:m<=5.5?10:m<=8.5?15:20}
/* 🔁 上一節 的 錯題 10 題／⚡ 快速：不 算「第 1 次 25 題」（下次 照樣 有 完整 的 25 題）*/
function startNX(th,CAP){var all=Object.keys(NL),out,ord=all,n;XBK='N';
  if(th==='r'){var lt=ls(nKt('lt','z'))||'';NTH=NSEC[lt]&&/^[a-e]$/.test(lt)?lt:'a';var wr=[],sl=[];[NTH].concat(THS).forEach(function(t){nJt('w',t,[]).slice().reverse().forEach(function(id){if(wr.indexOf(id)<0)wr.push(id)});if(+(ls(nKt('n',t))||0)||t===NTH)(NSEC[t]||[]).forEach(function(s){if(sl.indexOf(s[0])<0)sl.push(s[0])})});out=nMake(CAP,wr,sl);ord=[];out.forEach(function(q){if(ord.indexOf(q.sec)<0)ord.push(q.sec)})}   /* 有 錯題 的 大題 排 前面 */
  else{NTH=th;var se=(NSEC[th]||[]).map(function(s){return s[0]}),qg=((CR&&CR.cfg&&CR.cfg.qg)||[]).filter(function(s){return se.indexOf(s)>=0}),ot=se.filter(function(s){return qg.indexOf(s)<0});ord=qg.concat(ot);out=nMake(CAP,nJ('w',[]).filter(function(id){return qg.length?NB.Q.some(function(q){return q.id===id&&qg.indexOf(q.sec)>=0}):1}),qg.length?qg.concat(qg,ot.slice(0,1),qg,ot.slice(1,2)):se)}
  n=+(ls(nK('n'))||0);var g=nGroup(out,ord),N2=g.qs.length;R={x:N2,bk:'N',pt:100/N2,i:-1,qs:g.qs,lvOf:g.lv,cnt:g.cnt,nsim:g.cnt.map(function(){return 0}),k:-1,lv:-1,gk:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now(),qk:0,rn:Math.max(2,n+1),nosend:!!window.F2T,nx:th==='r'?'r':'q',nend:n?0:1};
  nGo(th==='r'?'🔁 上一節的錯題：'+N2+' 題':'⚡ 快速複習：'+N2+' 題（先練最常錯的）')}
function nGo(msg){if(XQUIET)return;if(SHM&&window.F2SH)F2SH.start(SHM,'../');if(SHM===4&&window.A3ONE)A3ONE.load();document.body.classList.add('ing');$('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#sc').textContent='0';$('#cmb').className='cmb';$('#cmb').textContent='';$('#stage').innerHTML='';
  if(msg){var b=H('div','xoff',msg);b.style.cssText='position:fixed;left:50%;top:40%;transform:translateX(-50%);width:max-content;max-width:92vw;box-sizing:border-box;z-index:60;font-size:clamp(26px,4vh,40px);background:#3B1D7A;color:#fff;padding:18px 30px;border-radius:20px';document.body.appendChild(b);setTimeout(function(){b.remove();next()},2200);return}
  next()}
/* 🔁 2027-01-02：3D 闖關做到一半，平板當掉、重新整理 ➜ 按〔開始〕從下一題接著做（同一位、老師同一場；每答一題 xSave 就存在這台平板，做完、老師結束就刪掉）。同一個編號 R.pu ＝ 老師那裡還是同一筆成績 */
function nBack(){if(!CR||!CR.t||window.F2T)return null;for(var n=25,v;n>0;n--){v=xLoad(n);if(v&&v.ct===CR.t&&v.lo&&v.lo.every(function(s){return NL[s]})&&v.Q.length)return v}return null}
function nRes(v){var n=v.Q.length,ok=0;v.Q.forEach(function(x){if(x[0])ok++});LVS=v.lo.map(function(s){return NL[s]});R={x:v.x,bk:'N',pt:100/v.qi.length,i:-1,qs:v.qi.map(function(i){return NB.Q[i]}),lvOf:v.lvOf,cnt:v.cnt,nsim:v.nsim,k:n-1,lv:-1,gk:-1,score:v.score,streak:0,res:v.res,wrong:v.wrong||[],Q:v.Q,t0:v.t0,pu:v.pu,qk:0,rn:v.rn,nosend:false};
  CR.pn=CR.pn||{};CR.pn[SCID]={n:n,ok:ok};xPub();nGo('▶ 從第 '+(n+1)+' 題接著做')}
function startN(th){if(typeof SCON!=='undefined'&&SCON&&!SCID&&!window.F2T){scLogin(function(){SCH.close();scBar();startN(th)});return}
  if(NB&&f2Path()&&F2PL!==f2Me()){$('#xrow').innerHTML='<div class="xoff">⏳ 找 上次 的 錯題…</div>';f2Pull(function(){startN(th)});return}
  if(NB&&(th==='r'||f2Qk())){startNX(th||NTH,th==='r'?10:f2Qk());return}
  if(!NB){$('#xrow').innerHTML='<div class="xoff">🔑 題目 還沒 準備 好，請 等 老師</div>';return}
  if(NB.x&&!window.X25){$('#xrow').innerHTML='<div class="xoff">⏳ 準備 遊戲 中…</div>';x5Need(function(ok){if(ok)startN(th);else $('#xrow').innerHTML='<div class="xoff">📶 網路 慢：請 重新 整理 一次</div>'});return}
  NTH=th||NTH;XBK='N';if(NB.x){var v9=nBack();if(v9){nRes(v9);return}}var done=+(ls(nK('n'))||0),rn=done+1,wr=nJ('w',[]),secs=NSEC[NTH]||NSEC.a,qs=[],lv=[],cnt=[];LVS=secs.map(function(s){return NL[s[0]]});
  var byId={};NB.Q.forEach(function(q){byId[q.id]=q});
  if(rn===1){secs.forEach(function(s,i){var P=nPick(s[0],s[1]),c=0;P.forEach(function(q){for(var z=0;z<nW(q);z++){qs.push(q);lv.push(i);c++}});cnt.push(c)})}
  else{var pick={},want=secs.map(function(){return []});
    wr.forEach(function(id){var q=byId[id];if(!q)return;var i=secs.map(function(s){return s[0]}).indexOf(q.sec);if(i<0||pick[id])return;pick[id]=1;want[i].push(q);   /* ① 上次 錯 的 原題 ➜ ② 同 家族 類似題 */
      var sib=shuf(NB.Q.filter(function(x){return x.fam===q.fam&&x.id!==q.id&&!pick[x.id]&&!x.off}))[0];if(sib){pick[sib.id]=1;want[i].push(sib)}});
    var wt=function(w){return w.reduce(function(a,q){return a+nW(q)},0)},tot=0;want.forEach(function(w){tot+=wt(w)});var N=Math.min(25,Math.max(10,tot));   /* 錯題 多 ＝ 加長，最多 25 */
    var base=secs.map(function(s){return s[1]*10/25}),t9=0;   /* 補 題 照 第 1 次 的 比例（2026-12-22：以前 寫死 主題 ① 的 3、3、4）*/
    while(tot<N&&t9++<60){var gi=-1;for(var j=0;j<want.length;j++)if(gi<0||wt(want[j])/base[j]<wt(want[gi])/base[gi])gi=j;var add=null;for(var h=0;h<want.length&&!add;h++){var g=(gi+h)%want.length;if(nS2(secs[g][0])&&tot+2>N+(N<25?1:0))continue;add=nPick(secs[g][0],1,pick)[0];if(add){pick[add.id]=1;want[g].push(add);tot+=nW(add)}}if(!add)break}
    var left=25;want.forEach(function(w,i){var c=0;if(NB.gr!==4&&(secs[i][0]==='G'||secs[i][0]==='H'))w=nBy(w);w.forEach(function(q){if(nW(q)>left)return;left-=nW(q);for(var z=0;z<nW(q);z++){qs.push(q);lv.push(i);c++}});cnt.push(c)})}
  var N2=qs.length;R={x:N2,bk:'N',pt:100/N2,i:-1,qs:qs,lvOf:lv,cnt:cnt,nsim:cnt.map(function(){return 0}),k:-1,lv:-1,gk:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now(),qk:0,rn:rn,nosend:!!window.F2T};
  nGo(rn>1?'🔁 第 '+rn+' 次：'+N2+' 題（先 練 上次 錯 的）':'')}
/* 每 一題 答完：記 家族 練了 幾次、錯題 */
function nNote(q,ok){if(!q||R.bk!=='N'||R.nosend)return;var fc=nJ('fc',{});fc[q.fam]=(fc[q.fam]||0)+1;nPut('fc',fc);var sn=nJ('sn',[]);if(sn.indexOf(q.id)<0){sn.push(q.id);nPut('sn',sn.slice(-200))}
  var w=nJ('w',[]),i=w.indexOf(q.id);if(ok&&i>=0)w.splice(i,1);if(!ok&&i<0)w.push(q.id);nPut('w',w);
  if(ok)THS.forEach(function(t){if(t===NTH)return;var v=nJt('w',t,[]),j=v.indexOf(q.id);if(j>=0){v.splice(j,1);nPt('w',t,v)}});   /* 別的 主題 錯過 的 同 一題 也 算 改對 了 */
  if(R.Q.length%5===0)setTimeout(f2Push,0)}
function nEnd(){if(R&&R.bk==='N'&&!R.nosend&&!R.nend){R.nend=1;try{localStorage.setItem(nK('n'),String((+(ls(nK('n'))||0))+1))}catch(e){}}if(R&&R.bk==='N')f2Push()}
function nErr(q){var e=q.e&&q.e[0];return e&&NERR[e]?'<div class="lnh">💡 '+esc(NERR[e])+'</div>':''}
/* 🔤 聽 一個 字 ➜ 兩個 字母 選 一個（沒有 單字 圖；男聲 慢 唸 2 次）*/
REN.na=function(q,st){var my=QID,opts=shuf(q.o.slice()),w=H('div','naw');
  w.innerHTML='<div class="ask">🔊 聽 一個 字 ➜ 它 的 <b>第一個 字母</b> 是 哪一個？</div><div class="nao">'+opts.map(function(c){return '<button class="nab" data-c="'+c+'">'+esc(c)+'</button>'}).join('')+'</div>';
  st.appendChild(hearBtn(function(){gtW1(q.w)}));st.appendChild(w);
  [].forEach.call(w.querySelectorAll('.nab'),function(b){b.onclick=function(){if(BUSY)return;var c=b.dataset.c;if(c===q.o[0]){b.classList.add('ok');good(b)}else{b.classList.add('no');R.pick=c;miss(c)}}});
  setTimeout(function(){if(R.q!==q||my!==QID)return;tPause();gtW1(q.w,function(){setTimeout(function(){if(my===QID)gtW1(q.w,function(){if(R.q===q&&!BUSY)tGo()})},600)})},400)};
FB.na=function(q,p){var A=NW[q.w]||['',''],I=Object.assign({},GT.IPA||{},FINIPA||{});
  return {efb:function(){return EFB.one({you:p,ok:q.o[0],w:q.w,zh:A[0],ic:A[1],sl:[(window.ENAUDM||{})[akey(q.w)]?'M1':'',q.w],late:p==null})},you:p?'<b style="font-size:1.6em">'+esc(p)+'</b>':'',body:'<div style="font-size:clamp(56px,9vh,96px)">'+A[1]+'</div><div class="gls" id="gls"><span class="gw"><b><u style="color:#FFE07A">'+esc(q.w[0])+'</u>'+esc(q.w.slice(1))+'</b><i>'+esc(A[0])+'</i></span></div>'+
   (p==null?'':'<div class="lnh">比一比：✅ <b>'+esc(q.o[0])+'</b> '+esc(I[q.o[0]]||'')+'　／　'+esc(q.o[1])+' '+esc(I[q.o[1]]||'')+'</div>'+nErr(q)),say:q.w,sl:[[(window.ENAUDM||{})[akey(q.w)]?'M1':'',q.w]],show:q.w}};
/* 🖼 聽 一句 話（或 兩個 人 的 對話）➜ 兩張 圖 選 一張（只 差 一個 地方）；唸 2 次 */
REN.nc=function(q,st){var my=QID,opts=shuf(q.o.slice()),w=H('div','gcw ncw');st.appendChild(hearBtn(function(){sayList(q.say)}));
  w.innerHTML=opts.map(function(k,i){return '<button class="gcp" data-k="'+k+'"><span class="gcn">'+(i+1)+'</span>'+gcPic(k)+'</button>'}).join('');
  st.appendChild(H('div','ask','🔊 聽 '+(q.say.length>1?'兩個 人 說話':'一句 話')+' ➜ 選 對 的 圖'));st.appendChild(w);
  [].forEach.call(w.children,function(b){b.onclick=function(){if(BUSY)return;var k=b.dataset.k;if(k===q.k){b.classList.add('ok');good(b)}else{b.classList.add('no');R.pick=k;miss(k)}}});
  setTimeout(function(){if(R.q!==q||my!==QID)return;tPause();sayList(q.say,function(){setTimeout(function(){if(my===QID)sayList(q.say,function(){if(R.q===q&&!BUSY)tGo()})},700)})},400)};
FB.nc=function(q,p){return {you:p&&p!==q.k?'<span class="gcy">'+gcPic(p)+'</span>':'',body:'<div class="gcfb">'+gcPic(q.k)+'</div>'+q.say.map(function(s){return gloss(s[1])}).join('').replace(/id="gls"/g,'').replace('class="gls"','class="gls" id="gls"')+nErr(q),say:q.en,sl:q.say,show:q.en}};
${N2UI.js}
${N2U4.js}
${N2AN.js}
var FBgs0=FB.gs;FB.gs=function(q,p){if(XBK!=='N')return FBgs0(q,p);var o=FBgs0(q,p);if(p!=null)o.body+=nErr(q);return o};
/* 四年級 的 班 ＝ fin2enc4.js（要 用 的 時候 才 下載）*/
function f2E(cb){var g4=(typeof SCG!=='undefined'&&SCG===4)||(window.F2T&&/[?&]g=4/.test(location.search));
  if(NTH==='g'){var x9='FIN2X'+(g4?4:3);if(window[x9]){cb(window[x9]);return}var sx=document.createElement('script');sx.src='fin2x'+(g4?4:3)+'.js';sx.onload=function(){cb(window[x9])};sx.onerror=function(){cb(null)};document.head.appendChild(sx);return}
  if(!g4){cb(window.FIN2E);return}if(window.FIN2E4){cb(window.FIN2E4);return}
  var s=document.createElement('script');s.src='fin2enc4.js';s.onload=function(){cb(window.FIN2E4)};s.onerror=function(){cb(null)};document.head.appendChild(s)}
function f2Dec(k){return new Promise(function(ok,no){f2E(function(E){if(!E){no(0);return}F2.dec(k,E).then(ok,no)})})}
function f2T(){var k=F2.saved();[].forEach.call(document.querySelectorAll('#grid .gc'),function(b){b.style.display='none'});var th=(/[?&]f2t=([a-eg])/.exec(location.search)||[0,'a'])[1];NTH=th;
  if(!k){$('#xrow').innerHTML='<div class="xoff">🔑 這台 電腦 還沒 輸入 通關密語：請 先 打開 老師 專用 頁（tfin2.html）</div>';return}
  $('#xrow').innerHTML='<div class="xoff">🔑 解開 題目 中…</div>';f2Dec(k).then(function(B){nSet(B);if(n2Pv())return;var s5=/[?&]sec=([A-H])/.exec(location.search);if(NB.x&&s5)NSEC.g=[[s5[1],s5[1]==='D'?4:3]];   /* 老師試玩：只玩一關（x25go.html）*/var hh=$('#lobby h1'),hs=$('#lobby .top .sub');if(hh)hh.textContent=NB.x?'🎮 '+(NB.gr===4?'四':'三')+'年級 3D 闖關 25 題':'🏁 '+(NB.gr===4?'四':'三')+'年級 期末 闖關〔新版〕';if(hs)hs.textContent='';if(NB.x)x5Lb('<button class="x5Lb" id="f2go"><b>▶ 開始</b><small>老師試玩：不記成績</small></button>');else $('#xrow').innerHTML='<button class="xb" id="f2go"><b>👩‍🏫 老師 試玩：🏁 '+(NB.gr===4?'四':'三')+'年級 期末 闖關〔新版〕'+(NNAME[th]||'')+'</b><small>不 記 成績 · 跟 學生 一模一樣 · 第 1 次 25 題 · '+nInfo(th)+'</small></button>';$('#f2go').onclick=function(){startN(th)}},function(){$('#xrow').innerHTML='<div class="xoff">❌ 鑰匙 不對：請 重新 打開 老師 專用 頁 輸入 通關密語</div>'})}
if(/[?&]f2t=/.test(location.search))window.F2T=1;
/* 老師先看示範動畫：index.html?f2t=a&an=A（大題）&s=1（短版）；看完回老師專用頁 */
function n2Pv(){var m=/[?&]an=([A-H])/.exec(location.search),L=m&&NL[m[1]];if(!L||!window.N2AN||!N2AN.has(L.id))return false;XBK='N';N2AN.go(L.id,function(){location.href='tfin2.html'+(NB.gr===4?'?g=4':'')+'#an'},{pv:1,s:/[?&]s=1/.test(location.search),end:'✔ 看完了',G:L});return true}
/* 現場任務：大螢幕 開 f2a～f2e ➜ 拿 鑰匙（rooms/0班/k2，3 小時 內）➜ 解開 題庫 ➜ 一顆 大 按鈕 */
function f2Load(cb,tries){if(NB&&!!NB.x===(NTH==='g')){cb(true);return}if(typeof LDB==='undefined'||!LDB.on()||!CR){cb(false);return}
  LDB.get('rooms/'+CR.room+'/k2').then(function(v){if(!v||!v.k||Date.now()-(+v.t||0)>3*36e5)throw 0;return f2Dec(v.k)}).then(function(B){nSet(B);cb(true)},function(){if((tries||0)<40)setTimeout(function(){if(CR&&CR.cfg&&/^f2[a-egr]/.test(CR.cfg.set||''))f2Load(cb,(tries||0)+1)},3000);else cb(false)})}
function nInfo(th){return (NSEC[th]||NSEC.a).map(function(s){return NL[s[0]].ic+' '+NL[s[0]].nm+' '+(nS2(s[0])?s[1]/2+(NL[s[0]].id==='ny'?' 句':' 組'):s[1])}).join(' · ')}
/* 2027-01-02：🎮 3D 闖關自己的開始頁 ＝ 名字、一顆大按鈕、八種遊戲的圖（其他的字都收起來）*/
${/^var F2SNX=.*$/m.exec(fs.readFileSync(path.join(__dirname,'f2bank.js'),'utf8'))[0]}   /* 八關的名字（跟大螢幕、老師看板同一份）*/
function x5Lb(b){document.body.classList.add('x5lb');$('#xrow').innerHTML='<div class="x5L"><h2>🎮 3D 闖關 25 題</h2>'+b+'<div class="x5Lg">'+Object.keys(F2SNX).map(function(s,i){return '<span><i style="background-image:url(img/x25/'+s+'.jpg)"></i>'+(i+1)+' '+F2SNX[s][1]+'</span>'}).join('')+'</div></div>'}
function f2Lobby(th){if(th!=='r')NTH=th;if(th==='g')document.body.classList.add('x5lb');[].forEach.call(document.querySelectorAll('#grid .gc'),function(b){b.style.display='none'});$('#xrow').innerHTML='<div class="xoff">🔑 題目 準備 中…（等 老師 的 大螢幕）</div>';
  f2Load(function(ok){if(!CR||!CR.cfg||CR.cfg.set!=='f2'+th)return;if(!ok){$('#xrow').innerHTML='<div class="xoff">📶 拿不到 題目：請 老師 在 大螢幕 再 按 一次〔▶ 開始〕</div>';return}
    if(f2Path()&&F2PL!==f2Me()){f2Pull(function(){f2Lobby(th)});return}
    var qk=th==='r'?0:f2Qk();if(th==='r'||qk){$('#xrow').innerHTML='<button class="xb" data-n2="'+th+'"><b>'+(qk?'⚡ 快速複習 '+qk+' 題':'🔁 上一節的錯題 10 題')+'</b><small>'+(qk?'先練 這一班 最常錯的 3 種題':'先練 自己 上次 答錯的，再練 一樣 考法 的 新題')+'</small></button>';$('#xrow [data-n2]').onclick=function(){startN(th)};return}
    var n=+(ls(nK('n'))||0);if(NB.x)x5Lb('<button class="x5Lb" data-n2="g"><b>▶ 開始'+(n?'第 '+(n+1)+' 次':'')+'</b>'+(n?'<small>先練上次答錯的</small>':'')+'</button>');else $('#xrow').innerHTML='<button class="xb" data-n2="'+th+'"><b>🏁 期末 闖關〔新版〕'+(NNAME[th]||'')+'</b><small>'+(n?'🔁 第 '+(n+1)+' 次：先 練 上次 錯 的（10 題 起）':'25 題 · '+nInfo(th))+'</small></button>';
    $('#xrow [data-n2]').onclick=function(){startN(th)}})}
/* 6 🧱 數字 金幣磚：題目 一看 就懂 ＝「🍄 一共 有 幾個？」＋ 例子（🍎🍎 ＝ two）＋ 點 東西 會 數 1、2、3…；小 瑪利歐 跑到 磚 下面 跳起來 頂 磚，金幣 跳出來 */
REN.q6=function(q,st){var sk=H('div','sky'),ob=H('div','objs'+(q.ctx?' x'+q.ctx:'')),sl=H('div','slots'),qb=H('div','qbs'),hr=H('div','hero6','🏃'),cnt=0,ex=q.n===2?3:2,eo=q.obj==='🍎'?'⭐':'🍎';
  for(var i=0;i<q.n;i++){var s=H('span','',q.obj);s.style.animationDelay=(i*.06)+'s';s.onclick=function(){if(this.dataset.c)return;cnt++;this.dataset.c=cnt;this.classList.add('cnt')};ob.appendChild(s)}
  if(q.ctx==='dice'){var DP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[q.n],sp=[].slice.call(ob.children);ob.innerHTML='';for(var c9=0;c9<9;c9++)ob.appendChild(DP.indexOf(c9)>=0?sp.shift():H('i','dv',''))}   /* 骰子 的 點 排法 跟 真的 一樣 */
  /* 2026-10-26 第二十八次：🎂 蛋糕 上 的 蠟燭（I'm ___ years old.）、🎲 骰子 的 點 */
  var HD={cake:'🎂 How many <b>candles</b>?　「I’m ___ years old.」<small>👆 點 一下 蠟燭 ＝ 數 1、2、3…</small>',dice:'🎲 How many <b>dots</b>?<small>👆 點 一下 點 ＝ 數 1、2、3…</small>'};
  sk.appendChild(H('div','q6h',q.ctx?HD[q.ctx]:'How many <span class="o1">'+q.obj+'</span>?<small>👆 點 一下 東西 ＝ 數 1、2、3…</small>'));if(q.ctx==='cake'){var ck=H('div','cake6');ck.appendChild(ob);ck.appendChild(H('div','ckb','<i></i>'));sk.appendChild(ck)}else sk.appendChild(ob);
  sk.appendChild(H('div','q6ex','例：<span>'+new Array(ex+1).join(eo)+'</span> ＝ <b>'+NUMW[ex]+'</b>　➜　敲 字母磚，用 英文 拼出 '+(q.ctx==='cake'?'蠟燭 的 根數':q.ctx==='dice'?'點 的 個數':'<span>'+q.obj+'</span> 的 個數')));
  sk.appendChild(sl);st.appendChild(sk);var gd=H('div','qbw');gd.appendChild(qb);gd.appendChild(hr);st.appendChild(gd);var k=0,W=q.want;
  for(var i=0;i<W.length;i++)sl.appendChild(H('div','slot'+(i?'':' on')));
  var NC=NUMC[W]||'';shuf(W.split('').concat(q.extra)).forEach(function(c){var b=H('button','qb'+(/[aeiou]/.test(c)?' n6v':''),c);b.onclick=function(){if(BUSY||b.classList.contains('used'))return;var r=b.getBoundingClientRect(),gr=gd.getBoundingClientRect();
    hr.style.left=(r.left-gr.left+r.width/2)+'px';hr.classList.remove('jp');void hr.offsetWidth;hr.classList.add('jp');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');
    if(c===W[k]){b.classList.add('used');var cn=H('div','coin','🪙');cn.style.left=r.left+'px';cn.style.top=(r.top-30)+'px';document.body.appendChild(cn);setTimeout(function(){cn.remove()},800);
     var s=sl.children[k];s.innerHTML='<b class="'+(NC.charAt(k)==='v'?'n6v':NC.charAt(k)==='s'?'n6s':'')+'">'+c+'</b>';s.classList.remove('on');k++;if(sl.children[k])sl.children[k].classList.add('on');if(k>=W.length){if(!R.x)sayList(n6sl(W));good(sl)}}
    else{b.classList.add('bad');R.pick=W.slice(0,k)+c;BUSY=true;tPause();later(function(){miss(W.slice(0,k)+c)},450)}};qb.appendChild(b)})};
FB.q6=function(q,p){return {you:p?'<s>'+esc(p)+'</s>':'',body:'<div style="font-size:clamp(34px,5vh,50px)">'+(q.ctx==='cake'?'🎂 ':q.ctx==='dice'?'🎲 ':'')+new Array(q.n+1).join(q.obj)+'</div><div style="font-size:clamp(50px,8vh,80px);color:#FFE07A">'+q.n+(q.ctx==='cake'?' 根 蠟燭 ＝ '+q.n+' 歲':' 個')+'</div>'+'<div class="n6w">'+n6c(q.want)+'</div>'+gloss(q.ctx==='cake'?q.en:q.want),say:q.ctx==='cake'?q.en:q.want,sl:q.ctx==='cake'?null:n6sl(q.want)}};
var NUMC=${JSON.stringify(NUMC)};function n6c(w){var c=NUMC[w]||'';return w.split('').map(function(ch,i){var k=c.charAt(i);return '<span class="'+(k==='v'?'n6v':k==='s'?'n6s':'')+'">'+ch+'</span>'}).join('')}
function n6sl(w){return [[(window.ENAUDM||{})[akey(w)]?'M1':'',w]]}   /* 第三十四次 第 7 點：清晰、慢速（有 男聲 0.78 慢 的 就 用 它）*/
/* 7 🌱 皮克敏 搬字（拖曳；點一下也可以）：對 ＝ 字 放進去、花 開出來、其他 皮克敏 跳起來 歡呼；錯 ＝ 那一隻 跌倒「哎唷！」 */
/* 🔓 句子 解碼 任務（2026-10-29 第 2 件；引擎 _decode.js）：全對 ＝ 唸 一次 整句（唸到 哪 亮到 哪）＋ 最下面 整句 中文 ➜ 得分；有 錯 ＝ 答錯頁（放對 幾成 拿 幾成）*/
DEC.A={aud:aud,stop:stopSay,pause:tPause,go:tGo,busy:function(){return BUSY},sid:function(){return (typeof SCID!=='undefined'&&SCID)||''},ok:function(el){good(el)},bad:function(got,f){R.pick=got;R.frac=f;miss(got)}};
/* ══ 2026-11-26 第六十五次：🏁 期末 的 兩種 新 樣子（期中 的 照舊：ctx 不是 'pic'、沒有 sl ＝ 原本 的 程式）══
   🧱 拼字 金幣磚（ctx 'pic'）＝ 看 圖 ➜ 照 順序 敲 字母磚 拼出 英文（母音 磚 紅色；🔊 可以 聽 這個 字）；
   🪂 字母 密碼箱（sl）＝ 聽 3 個 字母（一個 一個 唸）➜ 打開 對的 空投箱 */
var REN6=REN.q6,FB6=FB.q6;
REN.q6=function(q,st){if(q.ctx!=='pic')return REN6(q,st);var sk=H('div','sky'),sl=H('div','slots'),qb=H('div','qbs'),hr=H('div','hero6','🏃'),k=0,W=q.want;
  st.appendChild(hearBtn(function(){sayList(n6sl(W))}));
  sk.appendChild(H('div','q6h','🧱 <b>Spell the word.</b><small>👀 看 圖 ➜ 照 順序 敲 字母磚</small>'));sk.appendChild(H('div','p6',q.pic));
  sk.appendChild(H('div','q6ex','例：<span>🐱</span> ＝ <b>cat</b>　➜　敲 字母磚，拼出 圖 的 英文 單字'));
  sk.appendChild(sl);st.appendChild(sk);var gd=H('div','qbw');gd.appendChild(qb);gd.appendChild(hr);st.appendChild(gd);
  for(var i=0;i<W.length;i++)sl.appendChild(H('div','slot'+(i?'':' on')));
  var NC=NUMC[W]||'';shuf(W.split('').concat(q.extra)).forEach(function(c){var b=H('button','qb'+(/[aeiou]/.test(c)?' n6v':''),c);b.onclick=function(){if(BUSY||b.classList.contains('used'))return;var r=b.getBoundingClientRect(),gr=gd.getBoundingClientRect();
    hr.style.left=(r.left-gr.left+r.width/2)+'px';hr.classList.remove('jp');void hr.offsetWidth;hr.classList.add('jp');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');
    if(c===W[k]){b.classList.add('used');var cn=H('div','coin','🪙');cn.style.left=r.left+'px';cn.style.top=(r.top-30)+'px';document.body.appendChild(cn);setTimeout(function(){cn.remove()},800);
     var s=sl.children[k];s.innerHTML='<b class="'+(NC.charAt(k)==='v'?'n6v':NC.charAt(k)==='s'?'n6s':'')+'">'+c+'</b>';s.classList.remove('on');k++;if(sl.children[k])sl.children[k].classList.add('on');if(k>=W.length){if(!R.x)sayList(n6sl(W));good(sl)}}
    else{b.classList.add('bad');R.pick=W.slice(0,k)+c;BUSY=true;tPause();later(function(){miss(W.slice(0,k)+c)},450)}};qb.appendChild(b)})};
FB.q6=function(q,p){if(q.ctx!=='pic')return FB6(q,p);return {you:p?'<s>'+esc(p)+'</s>':'',body:'<div class="p6f">'+q.pic+'</div><div class="n6w">'+n6c(q.want)+'</div>'+gloss(q.want),say:q.want,sl:n6sl(q.want)}};
REN.dc=function(q,st){st.appendChild(H('div','dcu',q.ul?(/^Lesson/.test(q.ul)?'📘 ':'')+q.ul:'📘 Unit '+q.u));decRender(q,st)};   /* 第六十五次：期末 ＝ 📘 Lesson 3／4、🎄 Christmas */
FB.dc=function(q,p){return {you:decYou(q,p)+(R.x&&R.frac>0?'<div class="yp">✅ 放對 '+Math.round(R.frac*q.t.length)+' ／ '+q.t.length+' 個 ➜ 拿 '+(Math.round(R.pt*R.frac*10)/10)+' 分</div>':''),
  body:decGls(q,p),zhh:p&&p.length?decZhM(q,p,ZS(q.zh)):null,say:q.en,sl:[[q.v||'',q.en]],dmr:dmrOf(q,p,ZS(q.zh))}};
/* 第四十四次 第 3 點：有 放錯 的 ＝ 答錯頁 第 1 次 先 唸 放錯 的 字（英文 ➜ 中文）再 唸 整句 英文、整句 中文 */
function dmrOf(q,p,z){var b=p&&p.length?decBad(q,p):[];if(!b.length)return null;var f=function(box,alive,done){decMissRead(box,q,p,[[q.v||'',q.en]],z,alive,done)};f.n=b.length;return f}   /* 第四十二次 第 3-(5) 點：放錯 的 A 英文 B 中文 C 整句 紅底 框 */
REN.q7=function(q,st){var parts=q.s.split('___'),se=H('div','sent',esc(parts[0])+'<span class="gap" id="gap">　</span>'+esc(parts[1])),fd=H('div','field');st.appendChild(se);st.appendChild(fd);st.appendChild(H('div','ask','👆 拖 一隻 皮克敏 到 空格'));
  /* 2026-11-01 第三十九次 第 1 點：🧩 樣子＋🎁 神秘 寶箱（隨機 一隻 皮克敏 背 寶箱；放對 ＝ 打開，🪙 只 是 遊戲 積分）*/
  var fx=false&&typeof DFX!=='undefined'&&DFX.on(st),chI=fx?Math.floor((window.__DFXR!=null?+window.__DFXR:Math.random())*q.o.length)%q.o.length:-1,chT=fx?DFX.pickTier():0,chW=null;if(fx){DFX.skin(st);st.classList.add('dfxq')}
  var C=['#E53935','#1E88E5','#FDD835'];shuf(q.o).forEach(function(w,i){var p=H('div','pk','<span class="wd">'+esc(w)+'</span><span class="bdy" style="--pc:'+C[i]+'"><span class="lf">🌱</span><span class="hd"></span><span class="tr"></span></span><span class="ow">Oops!</span>');fd.appendChild(p);if(i===chI){chW=w;DFX.mark(p.querySelector('.wd'),chT)}
   var sx,sy,mv=false;p.addEventListener('pointerdown',function(e){if(BUSY)return;e.preventDefault();sx=e.clientX;sy=e.clientY;mv=false;p.classList.add('drag');p.classList.remove('back');try{p.setPointerCapture(e.pointerId)}catch(x){}});
   p.addEventListener('pointermove',function(e){if(!p.classList.contains('drag'))return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>8)mv=true;p.style.transform='translate('+dx+'px,'+dy+'px) scale(1.08)';$('#gap').classList.toggle('hot',over(e))});
   function over(e){var g=$('#gap').getBoundingClientRect();return e.clientX>g.left-40&&e.clientX<g.right+40&&e.clientY>g.top-60&&e.clientY<g.bottom+80}
   function drop(e){if(!p.classList.contains('drag'))return;p.classList.remove('drag');$('#gap').classList.remove('hot');if(!mv||over(e))put();else{p.classList.add('back');p.style.transform=''}}
   p.addEventListener('pointerup',drop);p.addEventListener('pointercancel',function(){p.classList.remove('drag');p.classList.add('back');p.style.transform=''});
   function put(){if(BUSY)return;var g=$('#gap');if(w===q.o[0]){g.textContent=w;p.style.visibility='hidden';g.classList.add('fill');[].forEach.call(fd.querySelectorAll('.pk'),function(x){x.classList.add('cheer')});
     for(var f=0;f<6;f++){var fl=H('span','bloom',['🌸','🌼','🌷'][f%3]);fl.style.setProperty('--a',(f*60)+'deg');g.appendChild(fl)}if(fx){DFX.win(st);if(w===chW)DFX.openAt(g,chT,0,{done:function(pz){DFX.gold+=pz[1];DFX.chip(st,'🎁 <b>'+DFX.open+'</b>　🪙 <b>'+DFX.gold+'</b>')}})}sayT(q.say);good(g)}
    else{R.pick=w;BUSY=true;tPause();p.style.transform='';p.classList.add('trip');later(function(){miss(w)},800)}}})};
FB.q7=function(q,p){return {you:p?'<s>'+esc(q.s.replace('___',p))+'</s>':'',body:gloss(q.en),say:q.en}};
/* 8 ⚔ 英文 對決 擂台（老師：「寶可夢」刪掉；你 ＝ 自己 選 的 戰士（戰神之路 的 圖）、對手 ＝ 黑暗騎士）：
   黑暗騎士 用 英文 出招 ➜ 你 選 對的 回答 ➜ 戰士 衝過去 斬擊 ⚔、騎士 血條 掉；選錯 ＝ 騎士 反擊。騎士 7 滴血：答對 7 題 ＝ K.O. */
var HP8={e:7,m:7},DKSV='<svg class="dksv" viewBox="0 0 200 260" aria-label="黑暗騎士"><defs><linearGradient id="dkA" x1="0" x2="1"><stop offset="0" stop-color="#15151F"/><stop offset=".5" stop-color="#5A5A7A"/><stop offset="1" stop-color="#101018"/></linearGradient><radialGradient id="dkE"><stop offset="0" stop-color="#FFF"/><stop offset=".35" stop-color="#FF3B3B"/><stop offset="1" stop-color="#FF3B3B" stop-opacity="0"/></radialGradient><linearGradient id="dkS" x1="0" x2="1"><stop offset="0" stop-color="#7A86B0"/><stop offset=".5" stop-color="#E8ECFF"/><stop offset="1" stop-color="#6A74A0"/></linearGradient></defs>'+
  '<path d="M36 96Q100 66 164 96L190 252Q100 232 10 252Z" fill="#3A0A18"/><path d="M36 96Q100 66 164 96L176 140Q100 120 24 140Z" fill="#5A0E22"/>'+
  '<g class="dksw"><rect x="168" y="38" width="9" height="150" rx="3" fill="url(#dkS)"/><rect x="156" y="182" width="33" height="9" rx="3" fill="#8A6A2A"/><rect x="168" y="190" width="9" height="30" fill="#3A2A1A"/><path d="M172 30L168 40H177Z" fill="#E8ECFF"/><rect x="170" y="44" width="5" height="138" fill="#B46BFF" opacity=".35"/></g>'+
  '<path d="M62 116Q100 100 138 116L150 206Q100 222 50 206Z" fill="url(#dkA)" stroke="#8A8AB8" stroke-width="3"/><path d="M100 112V214M66 150H134M70 182H130" stroke="#2A2A3A" stroke-width="3"/><circle cx="100" cy="150" r="9" fill="#B01030" stroke="#FFB0B0" stroke-width="2"/>'+
  '<ellipse cx="56" cy="118" rx="28" ry="17" fill="url(#dkA)" stroke="#8A8AB8" stroke-width="3"/><ellipse cx="144" cy="118" rx="28" ry="17" fill="url(#dkA)" stroke="#8A8AB8" stroke-width="3"/><path d="M34 112L22 96L44 106ZM166 112L178 96L156 106Z" fill="#C8C8E0"/>'+
  '<rect x="62" y="206" width="30" height="46" rx="6" fill="url(#dkA)" stroke="#8A8AB8" stroke-width="3"/><rect x="108" y="206" width="30" height="46" rx="6" fill="url(#dkA)" stroke="#8A8AB8" stroke-width="3"/>'+
  '<path d="M68 42Q100 8 132 42L134 96Q100 112 66 96Z" fill="url(#dkA)" stroke="#9A9AC8" stroke-width="3"/><path d="M70 46Q46 22 54 0Q64 26 84 36ZM130 46Q154 22 146 0Q136 26 116 36Z" fill="#D8D8EE" stroke="#6A6A8A" stroke-width="2"/>'+
  '<path d="M76 60H124V70H76Z" fill="#05050A"/><path d="M100 70V94" stroke="#05050A" stroke-width="5"/><circle class="dkey" cx="88" cy="65" r="8" fill="url(#dkE)"/><circle class="dkey" cx="112" cy="65" r="8" fill="url(#dkE)"/></svg>';
function rpHero(){var h=ls('rp_hero');return h&&WARALL.indexOf(h)>=0?h:''}
function warImg(){var h=rpHero();if(h&&!ls('g3m_war'))return '../rpg/chars/'+h+'.jpg';var w=ls('g3m_war');return '../rpg/chars/'+(w&&WARALL.indexOf(w)>=0?w:h||WAR[0][0])+'.jpg'}
/* 2026-10-26 第二十六次 第 1-5B 點（老師選 A：兩位 都 上場）：反派 ＝ 老師 給 的 圖（img/foe1 DARK OVERLORD 反派領袖、img/foe2 SHADOW SCHEMER 影之謀士）。
   第 1 回合 DARK OVERLORD 4 滴血 ➜ 打倒（K.O.!）➜ 第 2 回合 SHADOW SCHEMER 出場 4 滴血；8 題 全對 ＝ 兩位 都 打倒 */
var FOE=[{img:'img/foe1.webp',en:'DARK OVERLORD',zh:'反派領袖'},{img:'img/foe2.webp',en:'SHADOW SCHEMER',zh:'影之謀士'}],FHP=4;
/* 2026-11-04 第四十三次（家長 截圖：第 7 關 擂台 第 2 題 怎麼 按 都 沒 反應）：原因 ＝ 中途 離開、按〔▶ 繼續〕（或 換 平板 接著 做）從 這一關 的 第 2 題 開始 ➜
   HP8 還是 網頁 剛 打開 的 樣子（沒有 第幾 回合）➜ 找不到 反派 ➜ 題目 出不來、計時 沒 開始。現在：不是 從 這一關 第 1 題 開始 ＝ 照 這一關 已經 答 的 題目 算回 血條 */
function hp8Init(){HP8={b:0,e:FHP,m:8,ko:0,own:R};if(!R||!R.res)return;for(var j=0;j<R.k;j++){if(R.lvOf?R.lvOf[j]!==R.lv:0)continue;
  if(R.res[j]===1){if(HP8.e<=0&&HP8.b===0){HP8.b=1;HP8.e=FHP}HP8.e=Math.max(0,HP8.e-1);if(!HP8.e)HP8.ko++}else if(R.res[j]===0)HP8.m=Math.max(0,HP8.m-1)}}
REN.q8=function(q,st){if(RK()===0||!HP8||HP8.own!==R||!FOE[HP8.b])hp8Init();if(HP8.e<=0&&HP8.b===0){HP8.b=1;HP8.e=FHP;HP8.nw=1}var F=FOE[HP8.b],line=q.rev?q.b:q.a;
  var ar=H('div','duel','<div class="dbg"><i></i><i></i></div><div class="fig me"><div class="fcard"><img src="'+warImg()+'" alt="你的戰士"></div><div class="hpb"><b>🛡 YOU</b><span class="bar"><i style="width:'+(HP8.m/8*100)+'%"></i></span></div></div><div class="vs">VS</div>'+
   '<div class="fig dk"><div class="fcard foe"><img src="'+F.img+'" alt="'+F.en+'"></div><div class="hpb"><b>💀 '+F.en+'</b><span class="bar"><i style="width:'+(HP8.e/FHP*100)+'%"></i></span></div></div>'+
   '<div class="rnd8">ROUND '+(HP8.b+1)+' ／ 2</div>'+(HP8.nw?'<div class="nw8"><b>⚠ '+F.en+'</b><span>is coming!</span></div>':''));HP8.nw=0;
  st.appendChild(ar);/* 2026-10-30 第三十四次 第 8 點（老師：「誰 問、誰 被 問」看不懂）➜ 秒懂 對話 條：頭像＋大字「❓ 問」「💬 答」＋箭頭 一顆 光點 跑過去；已經 說了 的 ＝ 👆（上面 那一句），要 你 選 的 ＝ 會 閃 的「？ 👇」 */
  /* 2026-10-31 第三十五次 第 7 點（老師：學生 還是 看不懂「題目 要 問 的 意思」、圖示、手指 圖案）➜ 拿掉 ❓ 💬 👆 👇 ⚔️🔥⚡❄️ 和 光點 箭頭；
     改成 像 聊天 一樣 由 上 往 下 兩個 對話框：頭像＋一句 中文「反派 問 你：」「你 要 回答：」＋英文 句子（🔊 再聽）／空白 的 對話框「？ 從下面選一句」；
     選 對 ＝ 那一句 飛進 空白 的 對話框。選項 ＝ 對話框 樣子、只有 英文（沒有 圖示） */
  $('#how').textContent=q.rev?'你先問了反派一句話，反派回答你 ➜ 你剛剛問了什麼？從下面選一句':'反派問你一句話 ➜ 你要怎麼回答？從下面選一句';
  var fA='<span class="f8p"><img src="'+F.img+'" alt=""><em>'+F.en.split(' ')[1]+'</em></span>',fY='<span class="f8p me"><img src="'+warImg()+'" alt=""><em>YOU</em></span>',
   said=function(t){return '<div class="c8b">'+esc(line)+' <button id="b8" aria-label="再聽">🔊</button></div>'},blank='<div class="c8b c8q" id="c8q">？　從下面選一句</div>',
   foe=q.rev?['反派回答你：',said()]:['反派問你：',said()],you=q.rev?['你先問了：',blank]:['你要回答：',blank],
   row=function(c,p,x){return '<div class="c8r '+c+'">'+p+'<div class="c8w"><span class="c8t">'+x[0]+'</span>'+x[1]+'</div></div>'};
  st.appendChild(H('div','ask8 ch8',q.rev?row('you',fY,you)+row('foe',fA,foe):row('foe',fA,foe)+row('you',fY,you)));
  var mv=H('div','moves');st.appendChild(mv);
  var play=function(){sayT(line)};st.querySelector('#b8').onclick=play;
  shuf(q.o).forEach(function(o,i){var b=H('button','mv mv8',esc(o));b.dataset.o=o;b.onclick=function(){if(BUSY)return;var me=ar.querySelector('.fig.me'),dk=ar.querySelector('.fig.dk');
   if(o===q.o[0]){b.classList.add('ok');var cq=st.querySelector('#c8q');if(cq){cq.textContent=o;cq.classList.add('fill')}me.classList.add('dash');var sl=H('div','slash');ar.appendChild(sl);var dm=H('div','dmg','−1 💥');ar.appendChild(dm);setTimeout(function(){dk.classList.add('hurt')},180);
    HP8.e=Math.max(0,HP8.e-1);ar.querySelector('.fig.dk .bar i').style.width=(HP8.e/FHP*100)+'%';if(!HP8.e){HP8.ko++;setTimeout(function(){dk.classList.add('ko');ar.appendChild(H('div','ko8','K.O.!'))},400)}good(b)}
   else{b.classList.add('no');dk.classList.add('lunge');var sl=H('div','slash dark');ar.appendChild(sl);setTimeout(function(){me.classList.add('hurt')},200);HP8.m=Math.max(0,HP8.m-1);ar.querySelector('.fig.me .bar i').style.width=(HP8.m/8*100)+'%';R.pick=o;BUSY=true;tPause();later(function(){miss(o)},900)}};mv.appendChild(b)});
  setTimeout(play,HP8.b&&RK()&&ar.querySelector('.nw8')?1600:350)};
FB.q8=function(q,p){var A=q.rev?q.o[0]:q.a,B=q.rev?q.b:q.o[0];return {you:p?'<s>'+esc(p)+'</s>':'',body:'<div style="font-size:clamp(20px,2.6vh,26px);color:#C8FFD9">A：</div>'+gloss(A).replace('id="gls"','')+'<div style="font-size:clamp(20px,2.6vh,26px);color:#C8FFD9">B：</div>'+gloss(B),sl:[['',A],['m',B]]}};
/* 選 戰士（英文 對決 擂台 第一次 玩 先 選；〔🔄 換 戰士〕）：戰神之路 的 戰士 圖（下架的 不放） */
function warPick(done){var o=$('#wp'),sex=(ls('g3m_war')||'b').charAt(0)==='g'?'g':'b';
  function draw(){o.innerHTML='<div class="wpb"><h2>⚔ 選 你 的 戰士</h2><div class="wpt"><button data-sx="b" class="'+(sex==='b'?'on':'')+'">👦 男生 戰士</button><button data-sx="g" class="'+(sex==='g'?'on':'')+'">👧 女生 戰士</button></div><div class="wpg">'+
    WAR.filter(function(x){return x[0].charAt(0)===sex}).map(function(x){return '<button data-wr="'+x[0]+'" class="'+(ls('g3m_war')===x[0]?'on':'')+'"><img loading="lazy" src="../rpg/chars/'+x[0]+'.jpg" alt=""><span>'+'★★★★★'.slice(0,x[1])+'</span></button>'}).join('')+'</div></div>'}
  draw();o.classList.add('on');o.onclick=function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;if(b.dataset.sx){sex=b.dataset.sx;draw();return}if(b.dataset.wr){ls('g3m_war',b.dataset.wr);o.classList.remove('on');o.onclick=null;
    var im=document.querySelector('.fig.me img');if(im)im.src=warImg();if(done)done()}}}
/* 9 📋 資料表 小幫手（2026-10-26 第二十六次 第 1-6 點，老師選 A：照 老師 截圖 的 題目 出 類似 的 ＝ 讀 3 個人 的 自我介紹 ➜ 把 名字、歲數 拖進 資料表）：
   對話框 可以 點 🔊 聽（男生 男聲）；方塊 拖到 空格；放對 ＝ 格子 變 綠、唸 那個人 的 那一句（唸 的 時候 倒數 停住）；放錯 ＝ 答錯頁
   2026-10-26 第二十九次 第 8 點（老師）：(a) 每題 30 秒（_data.js t）(b) 先 點 空格 再 點 方塊 也 可以（先 點 方塊 再 點 空格 照舊）
   (c) 學生 常 找不到 方塊（在 最下面）➜ 老師 選 A：方塊 搬到 資料表 正上方（對話框 ➜ 一排 金色 大 方塊＋「👇 拖到 下面 的 空格」➜ 資料表）
   答錯／時間到 ➜ 先 停 在 題目 畫面（R.pre）：三個 人 各 一種 顏色 的 微微 發光 方框（答錯 的 那一位 ＝ 紅色，另外 兩位 藍、紫；名字 和 歲數 同一個 顏色；
   資料表 跟 對話框 同一個 人 同一個 顏色）➜ 先 框 資料表 那一列 題目 給 的 關鍵字（名字 或 歲數）➜ 箭頭 從 那個 字 拉到 上面 對話框 裡 同一個 字 ➜ 框出 答案 ➜ 約 4.6 秒 ➜ 綠底 答錯頁（老師 選 A） */
var K9C=['#FF6B6B','#5AA9FF','#C08BFF'];
function k9line(q,i,col){var c=q.c[i],t=esc(q.lines[i]);
  t=t.replace(c.t,'<span class="k9 k9n" data-k="n'+i+'" style="--k:'+col+'">'+esc(c.t)+'</span>');var j=t.lastIndexOf(' '+c.w);if(j>=0)t=t.slice(0,j+1)+'<span class="k9 k9a" data-k="a'+i+'" style="--k:'+col+'">'+c.w+'</span>'+t.slice(j+1+c.w.length);return t}
/* 2026-10-30 第三十四次 第 6 點：新題型（q.k）＝ 同樣 3 個人 的 自我介紹 ➜ 一列 資料表（na：Name 給了 ➜ 選 Age；an：Age 給了 ➜ 選 Name）➜ 四選一 */
function ren9k(q,st){var bb=H('div','bb9'),fm=H('div','fm9 fm9k'),ob=H('div','ob9'),c=q.c[q.r],na=q.k==='na';R.q9=null;
  q.c.forEach(function(x,i){var b=H('div','bub9','<span class="av9">'+(BOYS.indexOf(x.t)>=0?'👦':'👧')+'</span><div class="tx9">'+q.lines[i].split(' ').map(function(w){return '<span class="w9">'+esc(w)+'</span>'}).join(' ')+'</div><button class="sp9" aria-label="聽">🔊</button>');
   b.querySelector('.sp9').onclick=function(){sayList([[BOYS.indexOf(x.t)>=0?'m':'',q.lines[i]]])};bb.appendChild(b)});
  fm.innerHTML='<div class="clip9"></div><div class="ft9">✏️ New Friends</div><table><tr><th>Name</th><th>Age</th></tr><tr>'+(na?'<td class="g9v"><span class="k9g">'+esc(c.t)+'</span></td><td><span class="sl9 k9q">?</span></td>':'<td><span class="sl9 k9q">?</span></td><td class="g9v"><span class="k9g">'+c.a+'</span></td>')+'</tr></table>';
  st.appendChild(bb);st.appendChild(fm);st.appendChild(ob);
  shuf(q.o).forEach(function(v){var b=H('button','o9',esc(v));b.onclick=function(){if(BUSY)return;var sl=fm.querySelector('.k9q');sl.textContent=v;
   if(v===q.o[0]){sl.classList.add('ok');b.classList.add('ok');BUSY=true;tPause();bb.children[q.r].classList.add('hl');sayList([[BOYS.indexOf(c.t)>=0?'m':'',q.lines[q.r]]],function(){if(R.q!==q)return;bb.children[q.r].classList.remove('hl');BUSY=false;good(fm)})}
   else{sl.classList.add('no');b.classList.add('no');BUSY=true;tPause();R.pick={r:q.r,v:v};later(function(){miss(v)},700)}};ob.appendChild(b)});
  /* 答錯／時間到：框 資料表 給 的 那個 字 ➜ 紅 箭頭 指到 對話框 同一個 字 ➜ 框出 答案（跟 原本 的 資料表 題 一樣）*/
  R.pre=function(pick,go){var r=q.r,col=[0,1,2].map(function(i){return i===r?K9C[0]:K9C[i===(r+1)%3?1:2]});
   q.c.forEach(function(x,i){bb.children[i].querySelector('.tx9').innerHTML=k9line(q,i,col[i])});
   var gv=fm.querySelector('.k9g');gv.classList.add('k9');gv.style.setProperty('--k',K9C[0]);
   var dk=bb.children[r].querySelector(na?'.k9n':'.k9a'),ans=bb.children[r].querySelector(na?'.k9a':'.k9n'),sl=fm.querySelector('.k9q');st.classList.add('k9on');gv.classList.add('k9go');
   later(function(){if(!dk){go();return}var a=gv.getBoundingClientRect(),b=dk.getBoundingClientRect(),x1=a.left+a.width/2,y1=a.top,x2=b.left+b.width/2,y2=b.bottom+4,mx=(x1+x2)/2+(x1<x2?-60:60),my=(y1+y2)/2;
    st.appendChild(H('div','ar9','<svg width="100%" height="100%"><defs><marker id="ah9" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="#FF6B6B"/></marker></defs><path d="M'+x1+','+y1+' Q'+mx+','+my+' '+x2+','+y2+'" fill="none" stroke="#FF6B6B" stroke-width="7" stroke-linecap="round" marker-end="url(#ah9)"/></svg>'));
    later(function(){dk.classList.add('k9go');later(function(){if(ans)ans.classList.add('k9go','k9ans');sl.classList.remove('no');sl.classList.add('k9want');sl.textContent=q.o[0];later(go,1900)},900)},1100)},1000)}}
REN.q9=function(q,st){if(q.k){ren9k(q,st);return}var bb=H('div','bb9'),fm=H('div','fm9'),tw=H('div','tw9'),tl=H('div','tl9'),sel=null,ssl=null,done=0,need=q.bl.length;R.q9=null;
  /* 2026-11-01 第三十九次 第 1 點：🧩 樣子＋🎁 神秘 寶箱（隨機 一個 要 填 的 方塊；放對 ＝ 打開，🪙 只 是 遊戲 積分）*/
  var fx=false&&typeof DFX!=='undefined'&&DFX.on(st),chT=fx?DFX.pickTier():0,chR=fx?Math.floor((window.__DFXR!=null?+window.__DFXR:Math.random())*q.bl.length)%q.bl.length:-1,chE=null;if(fx){DFX.skin(st);st.classList.add('dfxq')}
  q.c.forEach(function(c,i){var b=H('div','bub9','<span class="av9">'+(BOYS.indexOf(c.t)>=0?'👦':'👧')+'</span><div class="tx9">'+q.lines[i].split(' ').map(function(w){return '<span class="w9">'+esc(w)+'</span>'}).join(' ')+'</div><button class="sp9" aria-label="聽">🔊</button>');
   b.querySelector('.sp9').onclick=function(){sayList([[BOYS.indexOf(c.t)>=0?'m':'',q.lines[i]]])};bb.appendChild(b)});
  var h='<div class="clip9"></div><div class="ft9">✏️ New Friends</div><table><tr><th></th><th>Name</th><th>Age</th></tr>';
  q.c.forEach(function(c,i){h+='<tr><td class="n9">'+(i+1)+'</td>'+(q.bl[i]==='n'?'<td><span class="sl9" data-r="'+i+'"></span></td><td class="g9v" data-r="'+i+'">'+c.a+'</td>':'<td class="g9v" data-r="'+i+'">'+esc(c.t)+'</td><td><span class="sl9" data-r="'+i+'"></span></td>')+'</tr>'});
  fm.innerHTML=h+'</table>';tw.appendChild(tl);tw.appendChild(H('div','tdn9','👇 拖到 下面 的 空格（也可以 先 點 空格，再 點 方塊）'));st.appendChild(bb);st.appendChild(tw);st.appendChild(fm);
  function want(r){return q.bl[r]==='n'?q.c[r].t:String(q.c[r].a)}
  function clr(){sel=null;ssl=null;[].forEach.call(tl.children,function(x){x.classList.remove('sel')});[].forEach.call(fm.querySelectorAll('.sl9'),function(x){x.classList.remove('sel')})}
  function put(t,sl){if(BUSY||!sl||sl.classList.contains('ok')||t.classList.contains('used'))return;var r=+sl.dataset.r,v=t.dataset.v;clr();
   if(v===want(r)){sl.textContent=v;sl.classList.add('ok');t.classList.add('used');done++;BUSY=true;tPause();var c=q.c[r];bb.children[r].classList.add('hl');if(fx&&t===chE&&!chE._op){chE._op=1;DFX.openAt(sl,chT,0,{done:function(pz){DFX.gold+=pz[1];DFX.chip(st,'🎁 <b>'+DFX.open+'</b>　🪙 <b>'+DFX.gold+'</b>')}})}if(fx&&done>=need)DFX.win(st);
    OKV.say(bb.children[r],[[BOYS.indexOf(c.t)>=0?'m':'',q.lines[r]]],function(){if(R.q!==q)return;bb.children[r].classList.remove('hl');BUSY=false;if(done>=need)good(fm);else tGo()},0,'.w9')}   /* 第三十八次 11-(10)-3-(2)：那一句 框 加粗 放大 發亮（不閃）＋唸到 的 字 放大 發亮 */
   else{sl.textContent=v;sl.classList.add('no');BUSY=true;tPause();R.pick={r:r,v:v};later(function(){miss(R.pick)},700)}}
  shuf(q.tl).forEach(function(v){var t=H('div','tile9',esc(v));t.dataset.v=v;tl.appendChild(t);if(fx&&!chE&&v===want(chR)){chE=t;DFX.mark(t,chT)}var sx,sy,mv=false;
   t.addEventListener('pointerdown',function(e){if(BUSY||t.classList.contains('used'))return;e.preventDefault();sx=e.clientX;sy=e.clientY;mv=false;t.classList.add('drag');try{t.setPointerCapture(e.pointerId)}catch(x){}});
   t.addEventListener('pointermove',function(e){if(!t.classList.contains('drag'))return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>8)mv=true;t.style.transform='translate('+dx+'px,'+dy+'px) scale(1.08)'});
   t.addEventListener('pointerup',function(e){if(!t.classList.contains('drag'))return;t.classList.remove('drag');t.style.transform='';
    if(!mv){if(ssl){put(t,ssl);return}sel=t;[].forEach.call(tl.children,function(x){x.classList.toggle('sel',x===t)});return}
    t.style.visibility='hidden';var el=document.elementFromPoint(e.clientX,e.clientY);t.style.visibility='';var sl=el&&el.closest?el.closest('.sl9'):null;if(sl)put(t,sl)});
   t.addEventListener('pointercancel',function(){t.classList.remove('drag');t.style.transform=''})});
  /* 點 空格：手上 有 方塊 ＝ 放進去；沒有 ＝ 先 選 這個 空格（亮 藍框），再 點 方塊 */
  fm.addEventListener('click',function(e){var sl=e.target.closest&&e.target.closest('.sl9');if(!sl||BUSY||sl.classList.contains('ok'))return;if(sel){put(sel,sl);return}
   var on=ssl===sl;clr();if(!on){ssl=sl;sl.classList.add('sel')}});
  /* 答錯／時間到：先 在 題目 畫面 演 框框＋箭頭（R.pre），演完 才 到 綠底 答錯頁 */
  R.pre=function(pick,go){var r=pick&&pick.r!=null?pick.r:(function(){for(var i=0;i<3;i++){var s=fm.querySelector('.sl9[data-r="'+i+'"]');if(s&&!s.classList.contains('ok'))return i}return 0})();
   var col=[0,1,2].map(function(i){return i===r?K9C[0]:K9C[i===(r+1)%3?1:2]});
   q.c.forEach(function(c,i){bb.children[i].querySelector('.tx9').innerHTML=k9line(q,i,col[i]);var g=fm.querySelector('.g9v[data-r="'+i+'"]');if(g){g.innerHTML='<span class="k9" style="--k:'+col[i]+'">'+g.innerHTML+'</span>'}});
   var gv=fm.querySelector('.g9v[data-r="'+r+'"] .k9'),dk=bb.children[r].querySelector(q.bl[r]==='n'?'.k9a':'.k9n'),ans=bb.children[r].querySelector(q.bl[r]==='n'?'.k9n':'.k9a'),sl=fm.querySelector('.sl9[data-r="'+r+'"]');
   st.classList.add('k9on');if(gv)gv.classList.add('k9go');
   later(function(){if(!gv||!dk){go();return}var a=gv.getBoundingClientRect(),b=dk.getBoundingClientRect(),x1=a.left+a.width/2,y1=a.top,x2=b.left+b.width/2,y2=b.bottom+4,mx=(x1+x2)/2+(x1<x2?-60:60),my=(y1+y2)/2;
    var sv=H('div','ar9','<svg width="100%" height="100%"><defs><marker id="ah9" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="#FF6B6B"/></marker></defs><path d="M'+x1+','+y1+' Q'+mx+','+my+' '+x2+','+y2+'" fill="none" stroke="#FF6B6B" stroke-width="7" stroke-linecap="round" marker-end="url(#ah9)"/></svg>');st.appendChild(sv);
    later(function(){dk.classList.add('k9go');later(function(){if(ans)ans.classList.add('k9go','k9ans');if(sl){sl.classList.add('k9want');sl.textContent=want(r)}later(go,1900)},900)},1100)},1000)};
};
FB.q9=function(q,p){if(q.k){var pv=typeof p==='string'?p:'';p={r:q.r,v:pv}}var bad=p&&p.r!=null?p.r:-1;return {you:q.k?(p.v?'<span>'+(q.k==='na'?esc(q.c[q.r].t)+' 的 Age：':'Age '+q.c[q.r].a+' 的 Name：')+'<s style="font-size:1.3em">'+esc(p.v)+'</s></span>':''):p&&p.r!=null?'<span>第 '+(p.r+1)+' 列 放了 <s style="font-size:1.3em">'+esc(p.v)+'</s></span>':'',rep:1,
  /* 答錯 的 那一列 ＝ 每個 字 下面 中文；另外 兩列 ＝ 一行 英文（畫面 不用 捲）*/
  body:'<div class="fb9">'+q.c.map(function(c,i){var hot=i===(bad<0?0:bad);return '<div class="q9f'+(hot?' hot':'')+'"><div style="font-size:clamp(22px,3vh,30px)">'+(i+1)+'. '+(BOYS.indexOf(c.t)>=0?'👦':'👧')+' Name: <b style="color:#FFE07A">'+esc(c.t)+'</b>　Age: <b style="color:#FFE07A;font-size:1.3em">'+c.a+'</b>'+(hot?'':'　<span style="color:#E8FFF0">'+esc(q.lines[i].replace(/'/g,'’'))+'</span>')+'</div>'+(hot?gloss(q.lines[i]):'')+'</div>'}).join('')+'</div>',
  sl:[0,1,2].map(function(i){return [BOYS.indexOf(q.c[i].t)>=0?'m':'',q.lines[i]]})}};
/* 10 🪂 空投 密碼箱：運輸機 飛過去 丟下 箱子 ➜ 降落傘 晃 ➜ 打開 對的 ＝ 寶物 噴出來；錯的 ＝ 💨「空的！」 */
REN.q10=function(q,st){var a=H('div','air','<div class="plane">✈️</div><div class="crates"></div>'),cr=a.querySelector('.crates');st.appendChild(hearBtn(function(){sayT(q.say)}));st.appendChild(a);
  shuf(q.o).forEach(function(c){var b=H('button','crt','<span class="fall"><span class="chu">🪂</span><span class="box3"><span class="t"></span><span class="f"><b>'+c+'</b></span></span></span>');b.dataset.c=c;b.onclick=function(){if(BUSY)return;
   if(c===q.o[0]){b.classList.add('open','ok');['💎','🪙','⭐','🪙','💎'].forEach(function(x,k){var lt=H('div','loot2',x);lt.style.setProperty('--dx',((k-2)*48)+'px');lt.style.animationDelay=(k*.06)+'s';b.querySelector('.fall').appendChild(lt)});good(b)}
   else{b.classList.add('open','no');var s=H('div','smk','💨<b>空的！</b>');b.appendChild(s);R.pick=c;BUSY=true;tPause();later(function(){miss(c)},800)}};cr.appendChild(b)});
  setTimeout(function(){sayT(q.say)},1300)};
FB.q10=function(q,p){return {you:p?'<s style="font-size:1.6em">'+esc(p)+'</s>':'',body:'<div style="font-size:clamp(60px,11vh,110px);color:#FFE07A;letter-spacing:.1em">'+q.code+'</div>'+gloss(q.en),say:q.say}};
var REN10=REN.q10,FB10=FB.q10;   /* 第六十五次：🪂 字母 密碼箱（q.sl）*/
REN.q10=function(q,st){if(!q.sl)return REN10(q,st);var a=H('div','air','<div class="plane">✈️</div><div class="crates"></div>'),cr=a.querySelector('.crates');st.appendChild(hearBtn(function(){sayList(q.sl)}));st.appendChild(a);
  shuf(q.o).forEach(function(c){var b=H('button','crt','<span class="fall"><span class="chu">🪂</span><span class="box3"><span class="t"></span><span class="f"><b>'+c+'</b></span></span></span>');b.dataset.c=c;b.onclick=function(){if(BUSY)return;
   if(c===q.o[0]){b.classList.add('open','ok');['💎','🪙','⭐','🪙','💎'].forEach(function(x,k){var lt=H('div','loot2',x);lt.style.setProperty('--dx',((k-2)*48)+'px');lt.style.animationDelay=(k*.06)+'s';b.querySelector('.fall').appendChild(lt)});good(b)}
   else{b.classList.add('open','no');var s=H('div','smk','💨<b>空的！</b>');b.appendChild(s);R.pick=c;BUSY=true;tPause();later(function(){miss(c)},800)}};cr.appendChild(b)});
  setTimeout(function(){sayList(q.sl)},1300)};
FB.q10=function(q,p){if(!q.sl)return FB10(q,p);return {you:p?'<s style="font-size:1.6em">'+esc(p)+'</s>':'',body:'<div style="font-size:clamp(60px,11vh,110px);color:#FFE07A;letter-spacing:.3em">'+q.code+'</div><div style="font-size:clamp(26px,3.6vh,36px);color:#C8FFE0">'+q.code.split('').map(function(x){return '<b>'+x+'</b> '+x.toLowerCase()}).join('　')+'</div>',say:q.say,sl:q.sl}};
lobby();
/* ══ 2026-10-26 第二十九次 第 1 點：🏫 三年級 課堂複習 1、2、3（＋三年級 複習）在〔⚡ 現場任務〕開（老師 C31 說「對」）══
   只有 網址 ?live=0304（現場任務 平板 自己 帶 過來）才 是 課堂 模式；老師 大螢幕 寫 Firebase rooms/0304/cr ＝ {on, t, set:'c1'…'g3m', gs:[遊戲], m:'self'|'sync', q, deck:[[遊戲,第幾題]…]}
   〔🙋 學生 自己 答〕＝ 大廳 只 剩 老師 選 的 遊戲（沒有 25／50 題、沒有 🏠），每個人 自己 玩；進度 寫 crp/5碼（老師 看 每一個 座號 答了 幾題、對 幾題）
   〔👥 全班 同步〕＝ 老師 按〔▶ 下一題〕全班 一起 做 同一題；答完 ＝「✅ 答好了，等 老師」；答案 寫 cra/編號/5碼（老師 看 幾個人 答、幾個人 對）
   成績：g3gm_c1-q1…（課堂複習 1）、g3gm_g3m-q1…（三年級 複習）➜ 老師看板〔🏫 課堂複習〕大表；在家複習 沒有 這個 模式 */
var CR=null;GM.forEach(function(g){g.B0=g.B});
function crSet(){return CR&&CR.cfg?CR.cfg.set:window.HOMELW?'lwh':'g3m'}
function crName(){var s=crSet();if(s==='f2g')return '🎮 3D 闖關 25 題';if(/^f2[a-er]/.test(s))return '🏁 期末 闖關〔新版〕';if(s==='g3m')return '📝 三年級 複習';if(s==='f25')return '🏁 三年級 期末 25 題 闖關';if(LWN[s])return LWN[s][0]+' '+LWN[s][1];for(var i=0;i<CSETS.length;i++)if(CSETS[i][0]===s)return '🏫 '+CSETS[i][1].replace('三年級 ','');return s}
function crWait(t,extra){var o=$('#crw');if(!t){o.classList.remove('on');return}o.innerHTML='<div class="crb"><div class="cri">🏫</div><div class="crt">'+t+'</div>'+(extra||'')+'</div>';o.classList.add('on')}
/* 2026-10-27 第三十二次（老師：現場任務 試過 完全 失敗，學生 看不到 任務）：學生 如果 已經 在 這一頁（不是 從 ⚡ 現場任務 進來 的），
   登入 以後 每 2 秒 看 一次 自己 班 的 rooms/0班/cr：老師 一 開 ＝ 蓋 一整頁「老師 開了 …！馬上 進去」➜ 自己 換到 ?live=0班（不用 再 掃 QR）*/
function crAuto(){if(/[?&]live=/.test(location.search)||typeof LDB==='undefined'||!LDB.on())return;var room='',stop=null,go=0;
  setInterval(function(){var id=typeof SCID!=='undefined'?String(SCID||''):'';var r=/^\\d{5}$/.test(id)?'0'+id.slice(0,3):'';if(r===room)return;room=r;if(stop){stop();stop=null}if(!r)return;
    stop=LDB.poll('rooms/'+r+'/cr',2000,function(v){if(go||!v||!v.on||Date.now()-(+v.t||0)>4*36e5)return;go=1;var o=document.createElement('div');o.id='crgo';
      o.innerHTML='<div class="crgob"><div style="font-size:clamp(70px,12vh,120px)">📢</div><div class="crgot">老師 開 任務 了！</div><div style="font-size:28px">⏳ 馬上 進去…</div></div>';document.body.appendChild(o);
      setTimeout(function(){location.replace('../'+LVPAGE(v.set,r,v.pk)+'?live='+r)},1400)})},2000)}
function crInit(){var m=/[?&]live=(\\d{4})/.exec(location.search);if(!m){crAuto();return}window.WRNX='live';CR={room:m[1],t:0,cfg:null,acc:{},n:0,ok:0,q:-9};document.body.classList.add('crm');
  if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();crInit2()});return}crInit2()}
function crInit2(){crWait('⏳ 等 老師 開始 課堂複習…');if(typeof LDB==='undefined'||!LDB.on()){crWait('📶 現場任務 還沒 開（老師 要 先 設定 Firebase）');return}LDB.poll('rooms/'+CR.room+'/cr',900,crOn)}
function crBanks(set){GM.forEach(function(g){g.B=set==='g3m'||!CB[set]?g.B0:CB[set][g.id]})}
function crOn(v){if(!CR)return;if(v&&v.on&&Date.now()-(+v.t||0)<4*36e5&&LVPAGE(v.set,CR.room,v.pk)!=='g3mid/index.html'){location.replace('../'+LVPAGE(v.set,CR.room,v.pk)+'?live='+CR.room);return}   /* 別的任務 ＝ 跳到那一頁（live/_xlive_rt.js LVPAGE）*/XLV.cfg(v);if(!v||!v.on||v.t!==CR.t){QUIET.stop();if(window.A3ONE)A3ONE.stop()}if(!v||!v.on){if(CR.cfg){crFlush();CR.cfg=null;R=null;stopSay();cancelAnimationFrame(TM.raf);$('#game').hidden=true;$('#endv').hidden=true;$('#fb').classList.remove('on');
      crWait('✅ 老師 結束 了，謝謝！','<a class="crbk" href="../live/index.html">⬅ 回 現場任務</a>')}else crWait('⏳ 等 老師 開始 課堂複習…');return}
  if(v.t!==CR.t){if(CR.cfg)crFlush();CR.t=v.t;CR.cfg=v;pkLive(v);CR.acc={};CR.n=0;CR.ok=0;CR.q=-9;CR.sc=0;crBanks(v.set);$('#lobby h1').textContent=crName();
    if(v.m==='self'){crWait('');R=null;$('#qx').hidden=false;lobby();if(/^[xn]\\d+$/.test(v.set||''))XLV.intro(Math.round((+v.d||0)/60000),function(){})}else{$('#lobby').hidden=true;crWait('⏳ 等 老師 出 第 1 題…');crQuiet(v)}}
  if(v.m==='sync'&&v.q!==CR.q){CR.q=v.q;if(v.q>=0&&v.deck&&v.deck[v.q])crQ(v.deck[v.q]);else if(v.q>=0)crWait('⏳ 等 老師…')}}
/* 全班 同步：一題 ＝ 一次 小 回合（答完 不 自己 走，等 老師 按 下一題）*/
/* 老師 2026-12-29 訊息 143：全班同步、有聽力題 ➜ 第 1 題以前先演「全程安靜」；還沒按〔我會用心做到〕老師就出題 ➜ 按了馬上看到最新的那一題 */
var CRQW=null;function crQuiet(v){CRQW=null;if((v.deck||[]).some(function(d){var g=GM.filter(function(x){return x.id===d[0]})[0];return !!g&&/^(🔊 *)?聽/.test(g.how||'')}))QUIET.play({who:[''],done:function(){var d=CRQW;CRQW=null;if(d)crQ(d)}})}
function crQ(d){if(QUIET.on()){CRQW=d;return}var i=-1;GM.forEach(function(g,j){if(g.id===d[0])i=j});if(i<0)return;var q=GM[i].B[d[1]];if(!q)return;crWait('');
  if(R&&R.crs&&R.k<R.qs.length&&R.Q.length<=R.k)qRec(0,null);   /* 上一題 還沒 答 老師 就 換 ＝ 算 答錯（時間 到 沒有 選 ＝ 答錯，老師 第二十九次 ③ A）*/
  if(R&&R.crs)crKeep();
  QID++;stopSay();cancelAnimationFrame(TM.raf);$('#fb').classList.remove('on');document.body.classList.add('ing');G=GM[i];FHP=4;
  R={i:i,qs:[q],k:-1,score:CR.sc||0,streak:CR.st||0,res:[],wrong:[],Q:[],t0:Date.now(),crs:1};
  $('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#gnm').textContent=G.ic+' '+G.nm+'　第 '+(CR.q+1)+' ／ '+CR.cfg.deck.length+' 題';$('#how').textContent=G.how;$('#sc').textContent=String(R.score);
  $('#qx').hidden=true;$('#wsw').hidden=G.id!=='q8';$('#stage').innerHTML='';var go=function(){next()};if(G.id==='q8'&&!ls('g3m_war')&&!rpHero())warPick(go);else go()}
function crKeep(){if(!R||!R.Q.length)return;var a=CR.acc[G.id]=CR.acc[G.id]||[];R.Q.forEach(function(x){a.push(x)});R.Q=[]}
function crDone(){CR.sc=R.score;CR.st=R.streak;var ok=R.Q.length?R.Q[0][0]:0;crKeep();R.k=R.qs.length;
  if(typeof LDB!=='undefined'&&SCID)LDB.set('rooms/'+CR.room+'/cra/'+CR.t+'_'+CR.q+'/'+SCID,ok?1:0);
  $('#game').hidden=true;crWait(ok?'✅ 答對 了！<br><small>等 老師 按 下一題…</small>':'💪 答好 了！<br><small>等 老師 按 下一題…</small>')}
/* 送 成績：每一種 遊戲 一筆（同步 模式 結束、換 一場 的 時候）*/
function crFlush(){if(!CR||!CR.cfg)return;if(DUO&&R&&(R.x||R.lw)&&!R.crs){try{xForce()}catch(e){}}   /* 2026-11-04 第四十四次 第 4-(2) 點：兩人 輪流 老師 提早 結束 ＝ 兩個 人 都 送 */
 if(R&&R.crs){if(R.Q.length<=R.k&&R.k<R.qs.length)qRec(0,null);crKeep()}
  if(R&&!R.crs&&!R.sent&&R.Q&&R.Q.length)rec1();
  Object.keys(CR.acc).forEach(function(id){var Q=CR.acc[id];if(!Q.length||typeof scLive!=='function'||!scLive())return;var g=GM.filter(function(x){return x.id===id})[0],u=SCID+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    var QQ=scGet('q')||[];QQ.push({id:SCID,set:'g3gm_'+CR.cfg.set+'-'+id,name:crName()+'｜'+g.ic+' '+g.nm,m:'g',qs:Q,raw:0,fix:0,mp:0,mw:0,sec:0,src:'school',dev:SCDEV,u:u,t:Date.now()});scPut('q',QQ.slice(-200))});
  CR.acc={};try{scFlush()}catch(e){}}
/* 自己 答：進度 給 老師 看（答了 幾題、對 幾題、現在 玩 哪一種）*/
function crProg(ok){if(!CR||!CR.cfg||CR.cfg.m!=='self'||typeof LDB==='undefined'||!SCID)return;var P=CR.pn=CR.pn||{},c=P[SCID]=P[SCID]||{n:0,ok:0};c.n++;if(ok)c.ok++;CR.n++;if(ok)CR.ok++;xPub(c)}   /* 2026-10-30 第三十四次：兩人 一台 各 算 各 的＋分數 s＋另一個 人 p（大螢幕 即時 排行榜） */
/* 第三十八次 第 7 點：現場任務 的 分數 ＝ 正確率（答對 ÷ 已經 答 的 題數；聽力 部分 給分 照舊）*/
function xAcc(){var Q=R&&R.Q||[];if(!Q.length)return 0;var k=0;Q.forEach(function(x){k+=x[0]?1:(+x[4]||0)});return Math.round(k/Q.length*1000)/10}
function xPub(c){if(!CR||!CR.cfg||!SCID)return;c=c||(CR.pn||{})[SCID]||{n:0,ok:0};var o={n:c.n,ok:c.ok,g:G?G.id:'',s:R&&(R.x||R.lw)?xAcc():(c.n?Math.round(c.ok/c.n*1000)/10:0)};if(R&&R.lw)o.gp=R.score;if(R&&R.x&&!DUO){o.r=R.rn||1;var rh=rndRH();if(rh&&rh.length)o.rh=rh;o.okt=c.ok;(rh||[]).forEach(function(h){o.okt+=h.ok})}if(DUO)o.p=DUO.id[1-DUO.cur];XLV.prog(CR.room,CR.t,SCID,o)}
/* 2026-10-30 第三十四次 第 10、12-(4) 點：老師 大螢幕 時間 到 ➜ 答了 幾題 就 送 幾題（沒 答 的 0 分；兩人 一台 兩個 人 都 送）*/
window.xForce=function(){QUIET.stop();if(window.A3ONE)A3ONE.stop();if(!R||!(R.x||R.lw)||R.crs||R.fz)return false;var sent=false;QID++;stopSay();try{decClose()}catch(e){}cancelAnimationFrame(TM.raf);TM.run=false;BUSY=true;$('#fb').classList.remove('on');
  var one=function(){R.fz=1;if(R.az&&R.Q.length)azPad();if(R.Q.length){var a=rec1();if(a)sent=true}xDel(R.x);xPub()};
  if(DUO){var D=DUO;[0,1].forEach(function(k){if(D.done[k])return;R=D.R[k];SCID=D.id[k];D.done[k]=1;one()});DUO=null;SCID=D.id[0];document.body.classList.remove('duoon')}else one();
  $('#game').hidden=true;return sent};
/* 自己 答 的 大廳：只 剩 老師 選 的 遊戲 */
/* 2026-10-27 第三十二次 3-(3)（老師 A）：📝 25／50 題 挑戰 只 在 英文課〔⚡ 現場任務〕開：平常 打開 這一頁 沒有 那 兩顆；老師 開了 x25／x50 ＝ 只 有 那一顆（可以 繼續 上次 的）、沒有 遊戲 格子 */
var lobby0=lobby;lobby=function(){document.body.classList.remove('x5lb','x5end');lobby0();if(window.F2T){f2T();return}if(CR&&CR.cfg&&/^f2[a-egr]$/.test(CR.cfg.set||'')){f2Lobby(CR.cfg.set.charAt(2));return}if(!CR||!CR.cfg){$('#xrow').innerHTML='<div class="xoff">📝 25 題／50 題 挑戰：英文課 老師 在〔⚡ 現場任務〕開</div>';return}
  if(LWN[CR.cfg.set]){var ln=LWN[CR.cfg.set];$('#xrow').innerHTML='<button class="xb lwb" data-lw="'+CR.cfg.set+'"><b>'+ln[0]+' 開始 '+ln[1]+'</b><small>'+(CR.cfg.set==='az'?'26 個 字母':'10 題')+' · '+ln[2]+' · 頂天 立地 不超線</small></button>';[].forEach.call(document.querySelectorAll('#grid .gc'),function(b){b.style.display='none'});return}   /* 第四十次 第 5 點 */
  var xm=/^([xngf])(\\d+)$/.exec(CR.cfg.set||'');if(xm){[].forEach.call(document.querySelectorAll('#xrow [data-x],#xrow [data-xr]'),function(b){var n=b.getAttribute('data-x')||b.getAttribute('data-xr'),bk=b.getAttribute('data-bk')||'A';var w=b.closest('.xbw')||b;if(n!==xm[2]||bk!==(xm[1]==='n'?'B':xm[1]==='g'?'G':xm[1]==='f'?'F':'A'))w.style.display='none'});   /* 2026-10-29：n25／n50 ＝ 新 25／新 50（題庫 B）*/
    [].forEach.call(document.querySelectorAll('#grid .gc'),function(b){b.style.display='none'});$('#xrow').insertAdjacentHTML('afterbegin',duoRow());return}
  $('#xrow').innerHTML='';var gs=CR.cfg.gs||[];
  [].forEach.call(document.querySelectorAll('#grid .gc'),function(b){var g=GM[+b.dataset.g];if(gs.indexOf(g.id)<0)b.style.display='none'})};

/* ══ 2026-11-02 第四十次 第 5 點：✍️ 字母 書寫（三年級 ⚡ 現場任務 的 獨立 任務；老師 開 set 'lw'）══
   一回 10 題：5 題 跟 期中考 相似（考卷 的 字母、方向 反過來）＋ 5 題 其他 字母（LW，g3mid/_data.js）；寫法 ＝ 🪞 大小寫 魔鏡（G.id 'q5'：同 一個 改字 引擎、答錯頁）；
   四線格 放大（body.lwm）；題目 上面 黃／藍 大 標籤「✍️ 寫 大寫 ABC／✍️ 寫 小寫 abc」（caseTag，全部 寫字 題 都 有）；
   開始 前 秒懂 動畫（lwIntro）：大寫 還是 小寫、⬆ 頂天、⬇ 立地、🚫 不超線（❌ 錯 的 樣子 vs ✅ 對 的 樣子）；
   計分：💯 正確率（排行榜 先 比 這個）＋ ⚡ 遊戲 積分（寫 對 又 快 ＝ 積分 高：100＋速度＋連對，跟 其他 遊戲 一樣，排行榜 同 正確率 才 比 積分）；成績 g3gm_lw-q5 */
/* ══ 2026-11-04 第四十四次 第 6-(3) 點（老師：字母 書寫 不要 變成 無聊 的 機械 練習 ➜ 魔法 遊戲 元素；寫得 愈好 獎勵 愈 豐盛、寫錯 沒 獎勵；先 用 秒懂 動畫 告訴 學生）══
   只 在 🎧 聽 字首音 寫（LWM 'lf'）。每 寫對 一題 ＝ 那個 字母 變成 一道 魔法（10 種 輪流：龍焰、雷霆、流星雨…，每一題 都 不一樣）＋ 照「寫得 多 好」給 4 種 等級：
   🥈 白銀（寫對）＋60 ➜ 🥇 黃金（寫對＋整齊：頭、腳、中間 碰線 都 很 準 dmx ≦ 0.2 格）＋150 ➜ 💎 鑽石（非常 整齊 ≦ 0.1 格）＋300 ➜ 🌈 傳說（非常 整齊＋快：剩下 一半 以上 的 時間）＋500；
   寫錯 ＝ 💨 沒有 獎勵。📖 魔法 書 10 格 收集（題目 上面）；結束 ＝ 收集 了 什麼。積分 只是 遊戲 積分（💯 正確率 照舊 只 看 寫對 幾題）。
   研究：遊戲化（挑戰、即時 回饋、獎勵 變化）對 學習 有 小 到 中 的 正面 效果（Sailer & Homner 2020 後設分析 https://doi.org/10.1007/s10648-019-09498-w）；
   獎勵 綁「做得 多 好」（表現 相依）而 不是「有 做 就 給」，比較 不會 傷害 內在 動機（Deci, Koestner & Ryan 1999 後設分析 https://doi.org/10.1037/0033-2909.125.6.627）。兩篇 這次 都 沒有 打開 原文 核對 數字 */
var MGT=[['🥈','白銀 魔法',60,'✅ 寫對'],['🥇','黃金 魔法',150,'✅ 寫對 ＋ 📏 整齊'],['💎','鑽石 魔法',300,'✅ 寫對 ＋ 📏 非常 整齊'],['🌈','傳說 彩虹 魔法',500,'✅ 寫對 ＋ 📏 非常 整齊 ＋ ⚡ 快']];
/* 2026-11-09 第四十五次 第 3 點（老師：每 一種 字母 書寫 都 要 有 最 有趣 的 遊戲 機制，不要 一直 寫 字母 寫到 膩）：
   三種 不一樣 的 收集（規則 一樣：寫對 才 有、寫得 愈 整齊 愈 好、整齊 又 快 最 好；寫錯 ＝ 沒有；只 是 遊戲 積分，💯 正確率 照舊）
   🎧 聽 字首音 寫 ＝ 🪄 魔法 字母（原本）；🔤 聽 字母 寫 ＝ 🌌 點亮 星座；✍️ 字母 書寫（現場、在家）＝ 🥚 神獸 蛋 孵化 */
var MGTH={lf:{h:'🪄 魔法 字母：寫得 愈好，魔法 獎勵 愈 豐盛！',b:'📖 魔法 書',w:'魔法 獎勵',v:'變成 了',e:'🪄 魔法 積分',ic:'🪄',T:null,S:null},
 la:{h:'🌌 點亮 星座：寫得 愈好，你 的 星星 愈 閃亮！',b:'🌌 星空 圖',w:'星星',v:'點亮 了',e:'🌌 星星 積分',ic:'🌌',
  T:[['⭐','小 星星',60,'✅ 寫對'],['🌟','閃亮 之 星',150,'✅ 寫對 ＋ 📏 整齊'],['💫','流星',300,'✅ 寫對 ＋ 📏 非常 整齊'],['☄️','超級 彗星',500,'✅ 寫對 ＋ 📏 非常 整齊 ＋ ⚡ 快']],
  S:[['🦁','獅子 座'],['🐻','大熊 座'],['🦂','天蠍 座'],['🏹','射手 座'],['🦢','天鵝 座'],['🐟','雙魚 座'],['🦀','巨蟹 座'],['🐏','牡羊 座'],['⚖️','天秤 座'],['🐂','金牛 座']]},
 lw:{h:'🥚 神獸 蛋：寫得 愈好，孵出 來 的 神獸 愈 厲害！',b:'🥚 神獸 圖鑑',w:'神獸',v:'孵出 了',e:'🥚 神獸 積分',ic:'🥚',
  T:[['🐣','小 雛鳥',60,'✅ 寫對'],['🦊','九尾 靈狐',150,'✅ 寫對 ＋ 📏 整齊'],['🦄','彩虹 獨角獸',300,'✅ 寫對 ＋ 📏 非常 整齊'],['🐲','黃金 神龍',500,'✅ 寫對 ＋ 📏 非常 整齊 ＋ ⚡ 快']],
  S:[['🌋','火山 蛋'],['❄️','冰晶 蛋'],['⚡','雷電 蛋'],['🌿','森林 蛋'],['🌊','海洋 蛋'],['🌙','月光 蛋'],['☀️','太陽 蛋'],['💎','寶石 蛋'],['🌈','彩虹 蛋'],['🍄','蘑菇 蛋']]}};
MGTH.lwh=MGTH.lw;function MT(){var t=MGTH[LWM]||MGTH.lf;return {h:t.h,b:t.b,w:t.w,v:t.v,e:t.e,ic:t.ic,T:t.T||MGT,S:t.S||MGS}}
var MGS=[['🐉','龍 之 火焰'],['⚡','雷霆 閃電'],['🌠','流星 雨'],['🦄','獨角獸 彩虹'],['🔮','水晶 預言'],['🧚','精靈 星塵'],['🌊','海神 巨浪'],['🎆','魔法 煙火'],['🪐','星環 傳送門'],['🌸','花神 風暴']];
function mgCss(){if(document.getElementById('mgcss'))return;var st=document.createElement('style');st.id='mgcss';st.textContent=
 '.mgb{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;margin:0 0 6px}.mgb .mgl{font-size:clamp(18px,2.4vh,24px);font-weight:700;color:#FFE07A}.mgb i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:clamp(34px,4.4vh,46px);height:clamp(34px,4.4vh,46px);border-radius:10px;border:2px solid #5B4A9E;background:#1C1340;font-size:clamp(20px,2.8vh,28px);color:#8E80C8}.mgb i.cur{border-color:#FFE07A;box-shadow:0 0 12px rgba(255,224,122,.7);animation:mgcur 1.4s ease-in-out infinite}@keyframes mgcur{50%{transform:scale(1.1)}}'+
 '.mirror.orb{background:radial-gradient(circle at 40% 35%,#B9A6FF,#5B3FD1 55%,#24135E);box-shadow:0 0 30px rgba(160,130,255,.7),inset 0 0 30px rgba(255,255,255,.25)}.mirror.orb .morb{position:absolute;inset:8%;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,255,255,0),rgba(255,255,255,.35),rgba(255,255,255,0) 30%);animation:mgspin 3.5s linear infinite;pointer-events:none}@keyframes mgspin{to{transform:rotate(360deg)}}'+
 '#mgo{position:fixed;inset:0;z-index:9300;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(40,20,90,.92),rgba(5,3,20,.96));overflow:hidden;animation:mgin .3s ease}@keyframes mgin{from{opacity:0}}'+
 '#mgo.t3{background:radial-gradient(circle,rgba(90,30,120,.9),rgba(5,3,20,.96)),conic-gradient(#ff5e5e,#ffd54a,#5de89a,#5ab0ff,#c77dff,#ff5e5e)}#mgo.t3:before{content:"";position:absolute;inset:-50%;background:conic-gradient(from 0deg,rgba(255,94,94,.35),rgba(255,213,74,.35),rgba(93,232,154,.35),rgba(90,176,255,.35),rgba(199,125,255,.35),rgba(255,94,94,.35));animation:mgspin 2.6s linear infinite}'+
 '#mgo .mgw{position:relative;text-align:center;color:#fff;padding:12px}#mgo .mgsp{font-size:clamp(70px,13vh,140px);display:inline-block;animation:mgfly 1.2s cubic-bezier(.2,1.6,.4,1)}@keyframes mgfly{from{transform:scale(.2) rotate(-200deg);opacity:0}}'+
 '#mgo .mgl2{display:flex;justify-content:center;margin:4px 0;filter:drop-shadow(0 0 18px var(--gc));animation:mgpop .7s .35s both cubic-bezier(.2,1.7,.4,1)}@keyframes mgpop{from{transform:scale(0)}}'+
 '#mgo .mgt{font-size:clamp(34px,6vh,64px);font-weight:700;color:var(--gc);text-shadow:0 0 18px var(--gc);animation:mgpop .6s .7s both}#mgo .mgr{font-size:clamp(22px,3.2vh,32px);margin-top:6px;animation:mgpop .5s 1s both}#mgo .mgn{font-size:clamp(20px,2.8vh,28px);color:#D9CCFF;margin-top:4px;animation:mgpop .5s 1.2s both}'+
 '#mgo .mgk{position:absolute;left:50%;top:45%;font-size:clamp(26px,4vh,40px);animation:mgk 1.4s var(--dl) ease-out both}@keyframes mgk{from{transform:translate(-50%,-50%) scale(.3);opacity:1}to{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.2) rotate(var(--r));opacity:0}}'+
 '.mgno{font-size:clamp(20px,2.8vh,28px);font-weight:700;color:#FFD0D0;background:rgba(120,20,20,.55);border-radius:12px;padding:4px 14px;display:inline-block}'+
 '.mgi .mgh{font-size:clamp(26px,4vh,40px);font-weight:700;color:#FFE07A;text-align:center}.mgi .mgrow{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;max-width:720px;margin:6px auto;padding:6px 14px;border-radius:14px;background:rgba(255,255,255,.07);font-size:clamp(20px,3vh,30px);opacity:0;animation:mgpop .5s both}.mgi .mgrow b{font-size:1.5em}.mgi .mgrow em{font-style:normal;color:#FFE07A;font-weight:700}.mgi .mgrow.no{background:rgba(160,30,30,.35)}'+
 '.mgend{margin:8px auto;font-size:clamp(22px,3vh,32px)}.mgend .mgb i{width:clamp(40px,5vh,54px);height:clamp(40px,5vh,54px)}'+
 '@media (prefers-reduced-motion:reduce){#mgo *,#mgo:before,.mgb i.cur,.mirror.orb .morb{animation:none!important}}';document.head.appendChild(st)}
function mgBook(){mgCss();var MGT=MT().T,o='<span class="mgl">'+MT().b+'</span>';for(var i=0;i<R.qs.length;i++){var v=R.mg[i];o+='<i class="'+(i===R.k&&v==null?'cur':'')+'">'+(v==null?(i===R.k?'✍️':'·'):v===0?'💨':MGT[v-1][0])+'</i>'}return H('div','mgb',o)}
function mgWin(q,mi){var MGT=MT().T,MGS=MT().S,ln=R.lastLn||{},d=ln.dmx==null?.3:ln.dmx,lf=tLeft()/TM.T,t=d<=.1&&lf>=.5?3:d<=.1?2:d<=.2?1:0,T=MGT[t];R.mgs=R.mgs==null?Math.floor(Math.random()*MGS.length):R.mgs+1;var sp=MGS[R.mgs%MGS.length],k0=R.k;
 R.mg[R.k]=t+1;good(mi,1);R.score=Math.round((R.score+T[2])*10)/10;$('#sc').textContent=R.score;mgCss();
 var gc=['#E0E6F0','#FFD54A','#7FE3FF','#FF9AF5'][t],o=H('div','',''),pk='';o.id='mgo';o.className='t'+t;o.style.setProperty('--gc',gc);
 for(var i=0;i<(t+2)*6;i++){var a=i/((t+2)*6)*6.283,r=180+Math.random()*220;pk+='<span class="mgk" style="--x:'+Math.round(Math.cos(a)*r)+'px;--y:'+Math.round(Math.sin(a)*r)+'px;--r:'+Math.round(Math.random()*540-270)+'deg;--dl:'+(0.4+Math.random()*.5).toFixed(2)+'s">'+(i%3?sp[0]:T[0])+'</span>'}
 o.innerHTML=pk+'<div class="mgw"><div class="mgsp">'+sp[0]+'</div><div class="mgl2" id="mgl2"></div><div class="mgt">'+T[0]+' '+T[1]+'！　＋'+T[2]+'</div><div class="mgr">'+T[3]+'</div><div class="mgn">'+MT().ic+' 你 的 「'+esc(q.az?q.up+' '+q.lo:q.want)+'」 '+MT().v+' '+sp[0]+' '+sp[1]+'</div></div>';document.body.appendChild(o);
 try{(q.az?[q.up,q.lo]:[q.want]).forEach(function(c){$('#mgl2').appendChild(letterCanvas(c,Math.round(Math.min(innerHeight*.26,220)),'#FFFFFF',1))})}catch(e){}
 sayList([['',(q.az?q.lo:q.want)+'.']]);setTimeout(function(){o.remove();if(!R||R.k!==k0)return;if(!okPage(next))setTimeout(next,600)},window.__NOGO?200:(t===3?3300:2700))}
function mgIntro(b){mgCss();var MGT=MT().T;b.classList.add('mgi');b.innerHTML='<div class="mgh">'+MT().h+'</div>'+
  MGT.map(function(T,i){return '<div class="mgrow" style="animation-delay:'+(0.6+i*1.1).toFixed(1)+'s"><b>'+T[0]+'</b><span>'+T[3]+'</span><em>＋'+T[2]+'</em></div>'}).join('')+
  '<div class="mgrow no" style="animation-delay:5s"><b>💨</b><span>❌ 寫錯</span><em>沒有 獎勵</em></div>'}
mgIntro.ms=8200;
function mgEnd(){var MGT=MT().T,c=[0,0,0,0,0];R.mg.forEach(function(v){c[v||0]++});var pts=0;MGT.forEach(function(T,i){pts+=c[i+1]*T[2]});
 return '<div class="mgend"><div class="mgb" style="justify-content:center">'+'<span class="mgl">'+MT().b.replace(' ',' 你的 ')+'</span>'+R.qs.map(function(x,i){var v=R.mg[i];return '<i>'+(v?MGT[v-1][0]:'💨')+'</i>'}).join('')+'</div>'+
  '<div>'+MGT.map(function(T,i){return c[i+1]?T[0]+' ✕ '+c[i+1]:''}).filter(Boolean).reverse().join('　')+'　'+MT().e+' ＋'+pts+'<small>（遊戲 積分，💯 正確率 照舊）</small></div></div>'}
function caseTag(w){var up=w===w.toUpperCase()&&w!==w.toLowerCase();return '<span class="cz '+(up?'up':'lo')+'">✍️ 寫 <b><em class="czk">'+(up?'大':'小')+'</em>寫</b><i>'+(up?'A B C':'a b c')+'</i></span>'}   /* 第四十一次 第 7-A 點：「大」一直 變大、「小」一直 變小（秒懂 動畫）*/
function lwSk(ch,dy,sc){var st=HW.T[ch][0];return st.map(function(s){return s.map(function(p){return [p[0]*(sc||1),p[1]*(sc||1)+(dy||0)]})})}
/* ══ 2026-11-19 第六十二次 老師 6-(1)B-6：開始 前 用 秒懂 動畫 示範 正確 的 作答 方式（還 沒 計分，用 第一題 的 字母）：
 *   ✍️ 正確 寫法 ＝ 四線格 上 一筆 一筆 寫 出來（筆 的 順序、頂天 立地 的 點 亮 起來）➜ ❌ 錯 的 寫法（大小寫 寫錯、超出 線、沒 碰到 線）➜ 看 標籤 寫 大寫 還是 小寫 ══ */
function penCanvas(ch,hpx,col){var c=letterCanvas(ch,hpx,'#fff',0),cx=c.getContext('2d'),st=HW.T[ch][0],u=hpx/3.5,xs=[];st.forEach(function(s){s.forEach(function(p){xs.push(p[0])})});var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),W=Math.max(u*2.2,(x1-x0)*u+u*1.2),ox=(W-(x1-x0)*u)/2-x0*u;
  function Y(g){return u*(g+.25)}var P=[];st.forEach(function(s,si){s.forEach(function(p,i){P.push([ox+p[0]*u,Y(p[1]),si,i])})});var k=0,t0=0;cx.strokeStyle=col||'#1A237E';cx.lineWidth=Math.max(6,u*.1);cx.lineCap='round';cx.lineJoin='round';
  function step(){if(!document.body.contains(c)&&k>0)return;for(var n=0;n<2&&k<P.length;n++,k++){var p=P[k];if(p[3]===0){cx.beginPath();cx.moveTo(p[0],p[1])}else{cx.lineTo(p[0],p[1]);cx.stroke();cx.beginPath();cx.moveTo(p[0],p[1])}}
    if(k<P.length)requestAnimationFrame(step);else{HW.contacts(st).forEach(function(q){cx.beginPath();cx.fillStyle='#FFB300';cx.strokeStyle='#7A4A00';cx.lineWidth=2;cx.arc(ox+q[0]*u,Y(q[1]),Math.max(6,u*.12),0,7);cx.fill();cx.stroke()})}}
  c.replay=function(){var r=letterCanvas(ch,hpx,'#fff',0);cx.drawImage(r,0,0,r.width/2,r.height/2);k=0;cx.strokeStyle=col||'#1A237E';cx.lineWidth=Math.max(6,u*.1);requestAnimationFrame(step)};setTimeout(function(){requestAnimationFrame(step)},300);return c}
function lwEx(){var q=R&&R.qs&&R.qs[0],w=q&&(q.up||q.want||'B');w=String(w).charAt(0);if(!HW.T[w])w='B';var up=w.toUpperCase(),lo=w.toLowerCase();return {up:HW.T[up]?up:'B',lo:HW.T[lo]?lo:'b'}}
function lwShow(b,h){var e=lwEx();b.innerHTML='<div class="lwt">✍️ 正確 的 寫法：<b>一筆 一筆</b> 跟著 寫（還 沒 開始 計分）</div><div class="lwr"></div>';var r=b.querySelector('.lwr');
  [e.up,e.lo].forEach(function(c,i){var d=H('div','lwc ok');d.innerHTML=caseTag(c);var cv=penCanvas(c,h,'#0A5E2D');d.appendChild(cv);d.appendChild(H('div','lwk','✅ '+c+'　黃點 ＝ 碰到 線'));r.appendChild(d);if(i)setTimeout(function(){cv.replay&&cv.replay()},1700)})}
lwShow.ms=5200;
function lwBad(b,h){var e=lwEx();b.innerHTML='<div class="lwt">❌ 這樣 寫 <b class="rd">算 錯</b>：</div><div class="lwr"></div>';var r=b.querySelector('.lwr');
  var d0=H('div','lwc no');d0.innerHTML=caseTag(e.up);d0.appendChild(letterCanvas(e.lo,h,'#B71C1C',0));d0.appendChild(H('div','lwk','❌ 要 寫 大寫，寫成 小寫 '+e.lo));r.appendChild(d0);
  [[lwSk(e.up,.5),'❌ 超出 紅線'],[lwSk(e.up,.3,.6),'❌ 頭 沒有 碰到 線']].forEach(function(x){var d=H('div','lwc no'),ln;try{ln=HW.lines(x[0],e.up)}catch(er){ln=null}if(!ln||!ln.map)ln={map:{sw:0,sx0:0,tx0:0,tw:1},miss:[],over:[]};d.appendChild(skCanvas(x[0],h,ln));d.appendChild(H('div','lwk',x[1]));r.appendChild(d)});
  var ok=H('div','lwc ok');ok.innerHTML=caseTag(e.up);ok.appendChild(letterCanvas(e.up,h,'#0A5E2D',1));ok.appendChild(H('div','lwk','✅ 這樣 才 對'));r.appendChild(ok)}
lwBad.ms=5200;
function lwIntro(done){if(window.__NOGO||window.__NOLWI){done();return}var o=H('div','lwi',''),k=0,h=Math.round(Math.min(innerHeight*.26,230));document.body.appendChild(o);
  var S=[function(b){b.innerHTML=(LWM==='la'?'<div class="lwt">🔊 先 聽 一個 <b>字母</b>（唸 2 次）</div>':LWM==='lf'?'<div class="lwt">🔊 先 聽 一個 <b>單字</b> ➜ 想 它 的 <b>第一個 字母</b>（🔊 pig ➜ p）</div>':'')+'<div class="lwt">① 先 看 黃色／藍色 大 標籤：要 寫 哪 一種？</div><div class="lwr"><div class="lwc">'+caseTag('A')+'<div class="lws">A B C</div></div><div class="lwc">'+caseTag('a')+'<div class="lws">a b c</div></div></div>'},
    function(b){b.innerHTML='<div class="lwt">② ⬆ 頂天：高 的 字母，頭 碰到 <b>最上面 的 線</b></div><div class="lwr"></div>';var r=b.querySelector('.lwr');['H','h','J'].forEach(function(c){var d=H('div','lwc ok');d.appendChild(letterCanvas(c,h,'#0A5E2D',1));d.appendChild(H('div','lwk','✅ '+c));r.appendChild(d)})},
    function(b){b.innerHTML='<div class="lwt">③ ⬇ 立地：站 在 <b class="rd">紅線</b> 上；g j p q y 的 腳 碰到 <b>最下面 的 線</b></div><div class="lwr"></div>';var r=b.querySelector('.lwr');['a','g','y'].forEach(function(c){var d=H('div','lwc ok');d.appendChild(letterCanvas(c,h,'#0A5E2D',1));d.appendChild(H('div','lwk','✅ '+c));r.appendChild(d)})},
    function(b){b.innerHTML='<div class="lwt">④ 🚫 不超線：這樣 <b class="rd">算 錯</b> ❌，這樣 才 對 ✅</div><div class="lwr"></div>';var r=b.querySelector('.lwr');
      [[lwSk('h',.45),'❌ 腳 掉到 紅線 下面','h'],[lwSk('H',.55,.72),'❌ 頭 沒有 碰到 最上面','H'],[lwSk('a',-.55),'❌ 飄 在 半空中','a']].forEach(function(x){var d=H('div','lwc no'),ln;try{ln=HW.lines(x[0],x[2])}catch(e){ln=null}if(!ln||!ln.map)ln={map:{sw:0,sx0:0,tx0:0,tw:1},miss:[],over:[]};d.appendChild(skCanvas(x[0],h,ln));d.appendChild(H('div','lwk',x[1]));r.appendChild(d)});
      var d=H('div','lwc ok');d.appendChild(letterCanvas('h',h,'#0A5E2D',1));d.appendChild(H('div','lwk','✅ 頂天 立地'));r.appendChild(d)}];
  S.unshift(lwBad);S.unshift(lwShow);S.unshift(mgIntro);if(LWM==='az'){S.unshift(azJ);S.unshift(azScore);S.unshift(azIntro)}   /* 第五十五次 第 1-(1)B 點：怎麼 算 分數、大寫 J 一橫 */   /* 第四十五次 第 3 點：三種 都 先 演 獎勵 規則 */   /* 第四十四次 第 6-(3) 點：先 用 秒懂 動畫 說：寫得 愈好 ＝ 魔法 獎勵 愈 豐盛；寫錯 ＝ 沒有 獎勵 */
  o.innerHTML='<div class="lww"><div class="lwh">'+(LWN[LWM]||LWN.lw)[0]+' '+(LWN[LWM]||LWN.lw)[1]+'：開始 前 看 一下</div><div class="lwd">'+S.map(function(){return '<i></i>'}).join('')+'</div><div class="lwb" id="lwb"></div><div class="lwbt"><button id="lwag" class="b2">🔁 再看 一次</button><button id="lwgo" class="b1" disabled>▶ 開始 寫（'+(LWM==='az'?'26 個 字母':'10 題')+'）</button></div></div>';
  var tm=null;function show(){var b=$('#lwb');if(!b)return;[].forEach.call(o.querySelectorAll('.lwd i'),function(d,j){d.className=j<k?'ok':j===k?'on':''});S[k](b,h);b.classList.remove('in');void b.offsetWidth;b.classList.add('in');
    tm=setTimeout(function(){k++;if(k<S.length)show();else{[].forEach.call(o.querySelectorAll('.lwd i'),function(d){d.className='ok'});$('#lwgo').disabled=false;$('#lwgo').classList.add('rdy')}},S[k].ms||(k===S.length-1?4200:3200))}
  $('#lwag').onclick=function(){clearTimeout(tm);k=0;show()};$('#lwgo').onclick=function(){if(this.disabled)return;clearTimeout(tm);o.remove();try{ls('g3m_lwi_'+(SCID||'0'),'1')}catch(e){}done()};show()}
function startLW(m){if(m&&LWP[m])LWM=m;if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();startLW()});return}
  /* 第四十一次：四種 ＝ lw 現場（5 題 考卷 原題＋5 題 其他）、lwh 在家（5 題 相似＋5 題 其他）、la 🔊 聽 字母 寫、lf 🔊 聽 字首音 寫（10 題 不 重複 字母／字）*/
  var P=LWP[LWM]||LW,q5=GM.filter(function(g){return g.id==='q5'})[0],L10;
  /* 2026-11-04 第四十四次 第 5 點（老師：每一回 10 題 字母 都 不同，儘快 學會 26 個 字母 的 大小寫）：一回 10 題 ＝ 10 個 不同 的 字母（大寫、小寫 算 同一個 字母）；
     而且 這 一位 學生 最近 寫過 的 字母 先 不出（localStorage lw_rot_模式_5碼），26 個 輪 完 才 重來 ＝ 3 回 就 把 26 個 字母 都 寫過 */
  /* ＝ 最久 沒 寫 的 字母 先 出（localStorage lw_rot_模式_5碼 ＝ {n 第幾回, L {字母: 最後 在 第幾回 寫}}；從來 沒 寫過 ＝ 最 先）*/
  var lk=function(q){return (LWM==='lf'?q.say.charAt(0):q.want).toLowerCase()},rk='lw_rot_'+LWM+'_'+((typeof SCID!=='undefined'&&SCID)||'0'),rot=null;try{rot=JSON.parse(ls(rk)||'null')}catch(e){rot=null}if(!rot||typeof rot!=='object'||!rot.L)rot={n:0,L:{}};
  var age=function(q){var v=rot.L[lk(q)];return v==null?-1:v};
  var used={},take=function(L,n){var o=[];shuf(L).sort(function(a,b){return age(a)-age(b)}).forEach(function(q){if(o.length<n&&!used[lk(q)]){used[lk(q)]=1;o.push(q)}});return o};
  if(LWM==='az')L10=P.slice();else if(LWM==='la'||LWM==='lf')L10=take(P,10);
  else{var sk=LWM==='lw'?2:1;L10=take(P.filter(function(q){return q.sim===sk}),5);L10=L10.concat(take(P.filter(function(q){return !q.sim}),10-L10.length))}
  rot.n++;L10.forEach(function(q){rot.L[lk(q)]=rot.n});try{ls(rk,JSON.stringify(rot))}catch(e){}
  var ln=LWN[LWM]||LWN.lw;G=JSON.parse(JSON.stringify(q5));G.ic=ln[0];G.nm=ln[1];G.B=P;G.how=ln[0]+' '+ln[2]+'（看 黃色／藍色 大 標籤）· 頂天 立地 不超線';G.t=LWM==='az'?azSec():Math.max(+q5.t||0,25);FHP=4;if(LWM==='az')G.how='🔠 依 順序 背 寫：一頁 一個 字母（① 大寫 ➜ ② 小寫）· ⏱ 一頁 '+G.t+' 秒 · 頂天 立地 不超線';
  document.body.classList.add('ing','lwm');R={i:-1,lw:1,az:LWM==='az'?1:0,mg:[],qs:LWM==='az'?L10:shuf(L10),k:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now()};
  $('#lobby').hidden=true;$('#endv').hidden=true;$('#game').hidden=false;$('#gnm').textContent=G.ic+' '+G.nm;$('#how').textContent=G.how;$('#sc').textContent='0';$('#cmb').className='cmb';$('#cmb').textContent='';$('#stage').innerHTML='';
  $('#wsw').hidden=true;$('#tmb').style.transform='scaleX(1)';$('#tsec').textContent=G.t;lwIntro(function(){goSplash(next)})}

/* ══ 2026-11-14 第五十二次 第 7 點（老師）：🔠 A～Z 依序 背寫（⚡ 現場任務 set az；三、四年級 的 班 都 有）══
   一頁 ＝ 一個 字母：① 寫 大寫 ➜ ② 寫 小寫（不 給 看、不 給 聽 ＝ 背 出來；上面 一排 26 格 ＝ 寫 到 哪裡）；順序 A ➜ Z 不可以 錯。
   一頁 限時 ＝ 老師 在 大螢幕 選（15／20／25／30 秒，預設 25；cfg.as）；時間 到 沒 寫完 ＝ 錯，自動 下一頁（答錯頁 照 25／50 題 闖關 的 字母 書寫：兩個 正確 字母 在 四線格、你 寫 的、紅圈 紅線）。
   整個 測驗 限時 ＝ 大螢幕 的 分鐘（預設 5 分鐘）；時間 到 還 沒 寫 到 的 字母 ＝ 錯（正確率 ＝ 寫對 幾 個 ÷ 26）。
   規則 一樣：頂天 立地 不超線（沒有 碰到 線 ＝ 錯）。遊戲 機制 ＝ 🚀 字母 火箭（照 🔤 聽 字母 寫 的 收集，換成 火箭 推進器：寫對 ＝ 🔥、整齊 ＝ ⚡、非常 整齊 ＝ 💎、非常 整齊＋快 ＝ 🌈）。
   老師看板 兩個 成績：💯 正確率（百分制）、🎮 遊戲 積分（百分制 ＝ 火箭 積分 ÷ 26 頁 ✕ 500）。
   研究：提取 練習（自己 寫 出來 比 看 一遍 記得 久）Adesope, Trevisan & Sundararajan（2017）https://doi.org/10.3102/0034654316689306 ；
   字母 名字／形狀 的 知識 是 一年級 以後 閱讀 的 強 預測 因子 National Early Literacy Panel（2008）https://lincs.ed.gov/publications/pdf/NELPReport09.pdf （兩篇 這次 都 沒有 打開 原文 核對 數字）*/
MGTH.az={h:'🚀 字母 火箭：一頁 寫對 一節 推進器；寫得 愈 整齊、愈 快，火箭 衝 得 愈 高！',b:'🚀 A～Z 火箭',w:'推進器',v:'點燃 了',e:'🚀 火箭 積分',ic:'🚀',
 T:[['🔥','火焰 推進',60,'✅ 大寫＋小寫 都 寫對'],['⚡','雷電 推進',150,'✅ 寫對 ＋ 📏 整齊'],['💎','鑽石 引擎',300,'✅ 寫對 ＋ 📏 非常 整齊'],['🌈','彩虹 曲速',500,'✅ 寫對 ＋ 📏 非常 整齊 ＋ ⚡ 快']],
 S:[['🚀','火箭'],['🛸','飛碟'],['🛰️','衛星'],['☄️','彗星'],['🌠','流星'],['🪐','土星 環'],['🌕','月球 基地'],['⭐','超新星'],['🌌','銀河'],['🌍','地球 軌道']]};
function azSec(){var s=CR&&CR.cfg&&+CR.cfg.as;return s>=10&&s<=60?s:25}
function azCss(){if(document.getElementById('azcss'))return;mgCss();var st=document.createElement('style');st.id='azcss';st.textContent=
 '.azs{display:grid;grid-template-columns:repeat(13,1fr);gap:4px;width:100%;max-width:760px;margin:0 auto 6px}.azs i{font-style:normal;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:clamp(36px,5vh,52px);border-radius:9px;border:2px solid #3B4A8C;background:#121A40;color:#7D8BC8;font-size:clamp(14px,1.9vh,19px);line-height:1.05}'+
 '.azs i b{font-family:Andika,sans-serif;font-size:1.15em;color:#fff}.azs i.ok{border-color:#2EE59D;background:#0B3A2A}.azs i.no{border-color:#FF6B6B;background:#3A0E14}.azs i.cur{border-color:#FFE07A;background:#3A2E05;font-size:clamp(22px,3vh,30px);box-shadow:0 0 14px rgba(255,224,122,.7);animation:mgcur 1.2s ease-in-out infinite}'+
 '.mirror.azq{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:radial-gradient(circle at 50% 30%,#2B3C8F,#0E1440 70%);color:#fff}.azq .azn{font-size:clamp(22px,3vh,32px);font-weight:900;color:#FFE07A}.azq .azn b{font-size:1.5em}'+
 '.azq .azqm{font-family:Andika,sans-serif;font-weight:700;font-size:clamp(70px,13vh,140px);line-height:1;color:#fff;text-shadow:0 0 22px rgba(120,170,255,.8)}.azq .azpv{font-size:clamp(18px,2.4vh,24px);color:#C9D4FF}.azq .azpv b{font-family:Andika,sans-serif;font-size:1.3em;color:#fff}'+
 '.azfb{font-size:clamp(24px,3.4vh,34px);font-weight:900;color:#FFE07A;margin:0 0 6px}.azfb b{font-family:Andika,sans-serif;font-size:1.3em;color:#fff}.azfb small{display:block;font-size:.7em;color:#DCE4FF}'+
 '.azi{text-align:center}.azi .azh{font-size:clamp(26px,4vh,40px);font-weight:900;color:#FFE07A}.azi .azr{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:10px auto;max-width:900px}'+
 '.azi .azr span{font-family:Andika,sans-serif;font-weight:700;font-size:clamp(26px,4vh,40px);padding:2px 10px;border-radius:10px;background:#1B2560;border:2px solid #3B4A8C;opacity:.35;animation:azon .3s both}@keyframes azon{to{opacity:1;background:#0B3A2A;border-color:#2EE59D}}'+
 '.azi .azl{font-size:clamp(20px,3vh,30px);margin:6px auto;max-width:900px;padding:6px 14px;border-radius:14px;background:rgba(255,255,255,.07);opacity:0;animation:mgpop .5s both}.azi .azl b{color:#FFE07A}';document.head.appendChild(st)}
function azStrip(){var o='',MGT=MT().T;for(var i=0;i<R.qs.length;i++){var v=R.mg[i],x=R.qs[i],done=i<R.k||(v!=null&&i===R.k);
  o+='<i class="'+(i===R.k&&!done?'cur':done?(v?'ok':'no'):'')+'">'+(done?'<b>'+x.up+x.lo+'</b>'+(v?MGT[v-1][0]:'💨'):i===R.k?'🚀':(i+1))+'</i>'}return H('div','azs',o)}
function azIntro(b){azCss();var L='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');b.classList.add('azi');
  b.innerHTML='<div class="azh">🔠 依 順序 背 寫 26 個 字母（順序 不可以 錯）</div><div class="azr">'+L.map(function(c,i){return '<span style="animation-delay:'+(0.3+i*0.12).toFixed(2)+'s">'+c+' '+c.toLowerCase()+'</span>'}).join('')+'</div>'+
   '<div class="azl" style="animation-delay:3.6s">① 一頁 一個 字母：先 寫 <b>大寫</b>（A），再 寫 <b>小寫</b>（a）</div>'+
   '<div class="azl" style="animation-delay:5s">② ⏱ 一頁 <b>'+azSec()+' 秒</b>：時間 到 沒 寫完 ＝ ❌，自動 換 下一頁</div>'+
   '<div class="azl" style="animation-delay:6.4s">③ 📏 頂天 立地 不超線：沒有 碰到 線 ＝ ❌</div>'+
   '<div class="azl" style="animation-delay:7.8s">④ 🏆 寫得 <b>愈 正確、愈 快</b>，分數 愈 高</div>'}
azIntro.ms=10500;
function azPad(){while(R.Q.length<R.qs.length){var q=R.qs[R.Q.length];R.Q.push([0,-1,0,0,0,G.B.indexOf(q)]);if(R.mg[R.Q.length-1]==null)R.mg[R.Q.length-1]=0}}
function renAZ(q,st){var ph=0;R.lastImg=null;R.lastLn=null;R.lastSk=null;R.lastGot=null;azCss();
  function draw(){st.innerHTML='';var cur={show:ph?q.lo:q.up,want:ph?q.lo:q.up,say:q.say,az:1};R.glq=cur;
   writeUI(st,cur,function(L){L.appendChild(azStrip());
    L.appendChild(H('div','glstep','<span class="'+(ph?'ok':'on')+'">① 大寫'+(ph?' ✅ <b>'+q.up+'</b>':'')+'</span><i>➜</i><span class="'+(ph?'on':'')+'">② 小寫</span>'));
    var pv=R.k>0?R.qs[R.k-1]:null;
    L.appendChild(H('div','mirror azq','<span class="azn">第 <b>'+q.n+'</b> 個 字母</span><span class="azqm">'+(ph?q.up:'?')+'</span><span class="azpv">'+(pv?'上一個：<b>'+pv.up+' '+pv.lo+'</b> ➜ 下一個 是？':'從 第 1 個 字母 開始')+'</span>'));
    L.appendChild(H('div','ask','<b class="glph">'+(ph?'②':'①')+'</b>'+(ph?'寫 它 的 ':'背 寫 這 一個 字母 的 ')+caseTag(cur.want)+'<small>頂天立地、不超線</small>'))});
   WOK=function(c,L){if(ph===0){ph=1;BUSY=true;tPause();st.appendChild(H('div','glok','✅ 大寫 <b>'+q.up+'</b> 對了！<small>➜ ② 再 寫 小寫</small>'));setTimeout(function(){if(R.q!==q)return;BUSY=false;draw();tGo()},window.__NOGO?100:900)}
    else{var mi=st.querySelector('.mirror');if(mi)mi.classList.add('magic');if(R.mg&&!R.x){mgWin(q,mi||L);return}good(L)}}}
  draw()}
var FB5=FB.q5;FB.q5=function(q,p){if(!q.az)return FB5(q,p);var o=FB.gl(q,p),pv=q.n>1?R.qs[q.n-2]:null;o.body='<div class="azfb">第 '+q.n+' 個 字母：<b>'+q.up+' '+q.lo+'</b>'+(pv?'<small>'+pv.up+' '+pv.lo+' 的 下一個 是 '+q.up+' '+q.lo+'</small>':'')+'</div>'+o.body;o.sl=[['',q.lo+'.'],['',q.lo+'.']];return o};
/* ══ 2026-11-15 第五十五次 第 1 點（老師）：🔠 A～Z 依序 背寫 改版 ══
   (1)A 整個 測驗 預設 11 分鐘（live/_cr_host.js）；(1)B 開始 前 多 兩段 秒懂 動畫：🏆 怎麼 算 分數、⚠️ 大寫 J 上面 加 一橫。
   (2) 寫錯／25 秒 到 沒 寫完 ＝ 馬上 一段 10 秒 內 的「安靜」書寫 動畫（大寫 ➜ 小寫 一筆 一筆 寫 出來，不 唸 字母，不 吵 別人）➜ 自己 下一頁。
       26 個 寫完（或 整個 時間 到）➜ 📒 錯題 統整：剛才 錯／沒寫 的 字母 一個 一個「一邊 寫 一邊 唸 字母 名字」。
       ➜ 第二次 測驗：A 大 A 小 a ～ 大 Z 小 z 整頁 ➜ B 錯 的 格子 變 黃底 發亮（倒數 10 秒）➜ 變成 空白 四線格 ➜ 一頁 一個 字母（大寫＋小寫）、一頁 25 秒，只 寫 錯 的。
       成績 g年級gm_az-q6（第二次）、q7（第三次）：💯 正確率 ＝ 寫對 ÷ 這次 要 寫 的 字母 數（每 個 字母 100 ÷ 個數 分）；🎮 遊戲 分數 另外 算（寫對 又 快 又 整齊 愈 高）。
       第三次：第二次 還 有 錯 ＝ 平板 寫 rooms/0班/az2/5碼 ➜ 老師 大螢幕〔🔠 第三次：老師 決定〕按〔🔓 開 第三次〕（rooms/0班/az3/5碼 ＝ 這一場 t）➜ 一樣 的 流程。 */
function azCss2(){if(document.getElementById('azcss2'))return;var st=document.createElement('style');st.id='azcss2';st.textContent=
 '#azov{position:fixed;inset:0;z-index:90;background:radial-gradient(circle at 50% 20%,#24307A,#0B1030 70%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,1.6vh,18px);padding:16px;text-align:center;overflow:auto}'+
 '#azov .azoh{font-size:clamp(26px,4vh,44px);font-weight:900;color:#FFE07A}#azov .azos{font-size:clamp(18px,2.6vh,28px);opacity:.95}'+
 '#azov .azpair{display:flex;gap:clamp(12px,3vw,40px);justify-content:center;align-items:flex-end;flex-wrap:wrap}#azov .azpair figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:6px}#azov .azpair figcaption{font-size:clamp(18px,2.6vh,28px);font-weight:900}'+
 '#azov canvas{border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.4)}#azov .azbar{width:min(700px,90vw);height:14px;border-radius:999px;background:rgba(255,255,255,.18);overflow:hidden}#azov .azbar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#2EE59D,#FFE07A);transform-origin:left;transition:transform .1s linear}'+
 '#azov .azq{font-size:clamp(16px,2.2vh,22px);background:rgba(0,0,0,.3);border-radius:999px;padding:4px 18px}#azov button.azb{min-height:72px;min-width:280px;padding:6px 26px;border:0;border-radius:22px;background:linear-gradient(180deg,#FFE27A,#F5B800);color:#3A2600;font-size:clamp(22px,3.2vh,32px);font-weight:900;box-shadow:0 6px 0 #B07F00}'+
 '.azgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:clamp(4px,.8vw,10px);width:min(1100px,96vw)}@media (orientation:portrait){.azgrid{grid-template-columns:repeat(5,1fr)}}'+
 '.azgrid i{font-style:normal;position:relative;display:flex;align-items:center;justify-content:center;gap:4px;min-height:clamp(54px,8vh,86px);border-radius:12px;background:#fff;color:#1A237E;font-family:Andika,sans-serif;font-weight:700;font-size:clamp(26px,4.4vh,46px);'+
 'background-image:linear-gradient(#9AA7B5,#9AA7B5),linear-gradient(#9AA7B5,#9AA7B5),linear-gradient(#E53935,#E53935),linear-gradient(#9AA7B5,#9AA7B5);background-size:100% 1px,100% 1px,100% 3px,100% 1px;background-position:0 12%,0 37%,0 72%,0 95%;background-repeat:no-repeat;animation:mgpop .4s both}'+
 '.azgrid i.w{background-color:#FFE96B;box-shadow:0 0 0 4px #FFC400,0 0 26px #FFD54F;animation:azglow 1.2s ease-in-out infinite alternate}.azgrid i.w.blank span{opacity:0;transition:opacity .6s}'+
 '.azgrid i.blank{background-color:#fff;box-shadow:0 0 0 4px #FFC400}@keyframes azglow{0%{box-shadow:0 0 0 4px #FFC400,0 0 10px #FFD54F}100%{box-shadow:0 0 0 6px #FFC400,0 0 34px #FFE082}}'+
 '.azcd{font-size:clamp(54px,10vh,110px);font-weight:900;color:#FFE07A;line-height:1;text-shadow:0 0 24px rgba(255,224,122,.7)}'+
 '.azsc{display:flex;gap:clamp(10px,2vw,24px);flex-wrap:wrap;justify-content:center}.azsc>div{background:#1B2560;border:3px solid #4F62C9;border-radius:20px;padding:12px 18px;width:min(420px,90vw);text-align:left;font-size:clamp(18px,2.6vh,26px);animation:mgpop .5s both}.azsc b{color:#FFE07A}.azsc .big{font-size:1.5em;display:block;color:#fff}'+
 '.azj{display:flex;gap:clamp(12px,3vw,40px);justify-content:center;align-items:flex-end}.azj .jx{position:relative}.azj .jx:after{content:"❌";position:absolute;right:-10px;top:-10px;font-size:40px}.azj .jo:after{content:"✅";position:absolute;right:-10px;top:-10px;font-size:40px}.azj .jo{position:relative}';
 document.head.appendChild(st)}
/* 在 四線格 一筆 一筆 寫 出 字母（同一份 筆畫 HW.T，跟 letterCanvas 一樣 的 格子）；ms ＝ 整個 字 寫 多久 */
function azWrite(ch,hpx,ms,col,done){var st=HW.T[ch][0],u=hpx/3.5,xs=[];st.forEach(function(s){s.forEach(function(p){xs.push(p[0])})});var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),W=Math.max(u*2.2,(x1-x0)*u+u*1.2),ox=(W-(x1-x0)*u)/2-x0*u;
 var c=document.createElement('canvas'),d=2;c.width=W*d;c.height=hpx*d;c.style.height=hpx+'px';var cx=c.getContext('2d');cx.scale(d,d);
 function Y(g){return u*(g+.25)}var tot=0,seg=[];st.forEach(function(s){for(var i=1;i<s.length;i++){var l=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);seg.push([s,i,l]);tot+=l}});
 function grid(){cx.fillStyle='#fff';cx.fillRect(0,0,W,hpx);[[0,'#9AA7B5',2,[8,6]],[1,'#9AA7B5',2,[8,6]],[2,'#E53935',4,[]],[3,'#9AA7B5',2,[8,6]]].forEach(function(l){cx.beginPath();cx.setLineDash(l[3]);cx.strokeStyle=l[1];cx.lineWidth=l[2];cx.moveTo(4,Y(l[0]));cx.lineTo(W-4,Y(l[0]));cx.stroke()});cx.setLineDash([])}
 function upto(f){grid();var lim=tot*f,acc=0;cx.strokeStyle=col||'#1A237E';cx.lineWidth=Math.max(6,u*.1);cx.lineCap='round';cx.lineJoin='round';var pen=null;
  for(var k=0;k<seg.length&&acc<lim;k++){var s=seg[k][0],i=seg[k][1],l=seg[k][2],a=s[i-1],b=s[i],t=Math.min(1,(lim-acc)/(l||1));cx.beginPath();cx.moveTo(ox+a[0]*u,Y(a[1]));var px=a[0]+(b[0]-a[0])*t,py=a[1]+(b[1]-a[1])*t;cx.lineTo(ox+px*u,Y(py));cx.stroke();pen=[px,py];acc+=l}
  if(pen&&f<1){cx.beginPath();cx.fillStyle='#FF9800';cx.arc(ox+pen[0]*u,Y(pen[1]),Math.max(7,u*.13),0,7);cx.fill()}}
 grid();c.play=function(cb){var t0=performance.now(),my=c.tok=(c.tok||0)+1;(function f(){if(c.tok!==my)return;var k=Math.min(1,(performance.now()-t0)/(window.__NOGO?60:ms));upto(k);if(k<1)requestAnimationFrame(f);else if(cb)cb()})()};
 if(done)c.play(done);return c}
function azOv(){azCss2();var o=document.getElementById('azov');if(!o){o=document.createElement('div');o.id='azov';document.body.appendChild(o)}o.hidden=false;return o}
function azOvOff(){var o=document.getElementById('azov');if(o)o.remove()}
/* (1)B 開始 前：🏆 怎麼 算 分數 */
function azScore(b){azCss2();b.innerHTML='<div class="lwt">🏆 怎麼 算 分數？（兩個 分數，都 是 100 分 滿分）</div><div class="azsc">'+
  '<div style="animation-delay:.3s"><span class="big">💯 正確率</span>一個 字母 的 <b>大寫＋小寫</b> 都 寫對 ＝ 寫對 1 個<br>寫對 幾 個 ÷ 26 個 ✕ 100<br><small>（寫對 13 個 ＝ 50 分）</small></div>'+
  '<div style="animation-delay:1.6s"><span class="big">🎮 遊戲 分數</span>寫對 又 <b>整齊</b>、又 <b>快</b> ＝ 火箭 衝 得 愈 高<br>🔥 寫對 ➜ ⚡ 整齊 ➜ 💎 非常 整齊 ➜ 🌈 非常 整齊＋快</div>'+
  '<div style="animation-delay:2.9s"><span class="big">❌ 寫錯、時間 到</span>馬上 安靜 看 一次 怎麼 寫 ➜ 最後 <b>第二次</b> 只 寫 錯 的（另外 一個 成績）</div></div>'}
azScore.ms=8500;
/* (1)B 開始 前：⚠️ 大寫 J 上面 加 一橫（自己 寫 出來 的 動畫）*/
function azJ(b){azCss2();var h=Math.round(Math.min(innerHeight*.28,240));b.innerHTML='<div class="lwt">⚠️ 大寫 <b>J</b>：上面 一定 要 加 <b style="color:#FFE07A">一橫</b></div><div class="azj"></div><div class="lwt" style="font-size:.85em">先 寫 上面 一橫 ➜ 再 寫 下來 彎 一個 勾</div>';var r=b.querySelector('.azj');
  var f1=document.createElement('figure');f1.className='jo';var c1=azWrite('J',h,2600,'#0A5E2D');f1.appendChild(c1);r.appendChild(f1);setTimeout(function(){c1.play()},300);
  try{var sk=[HW.T.J[1][0]],ln={map:{sw:0,sx0:0,tx0:0,tw:1},miss:[],over:[]},f2=document.createElement('figure');f2.className='jx';f2.appendChild(skCanvas(sk,h,ln));r.appendChild(f2)}catch(e){}}
azJ.ms=6000;
/* (2) 寫錯／時間 到：安靜 的 書寫 動畫（10 秒 內），不 唸 字母 */
function azMiss(pick){var q=R.q;if(R.mg&&R.q&&R.mg[R.k]==null)R.mg[R.k]=0;qRec(0,pick);BUSY=true;tPause();R.streak=0;R.res[R.k]=0;dots();$('#cmb').className='cmb';
 R.wrong.push({en:q.up+' '+q.lo,show:q.up+' '+q.lo,body:'',zh:'',sl:[['',q.lo+'.']],gi:(G.ic||'')+' '+(G.nm||'')});
 var o=azOv(),h=Math.round(Math.min(innerHeight*.34,300)),k0=R.k,my=++FBN;
 o.innerHTML='<div class="azoh">'+(pick==null?'⏰ 時間 到':'❌ 再 看 一次 怎麼 寫')+'</div><div class="azos">第 '+q.n+' 個 字母：<b class="en" style="font-size:1.4em">'+q.up+' '+q.lo+'</b></div><div class="azpair"><figure id="azf1"></figure><figure id="azf2"></figure></div><div class="azq">🤫 安靜 看（不 唸 出來，不 吵 別人）</div><div class="azbar"><i id="azbi"></i></div>';
 var c1=azWrite(q.up,h,3000),c2=azWrite(q.lo,h,2600);$('#azf1').appendChild(c1);$('#azf1').insertAdjacentHTML('beforeend','<figcaption>大寫 '+q.up+'</figcaption>');$('#azf2').appendChild(c2);$('#azf2').insertAdjacentHTML('beforeend','<figcaption>小寫 '+q.lo+'</figcaption>');
 c1.play(function(){setTimeout(function(){c2.play()},300)});var T0=Date.now(),D=window.__NOGO?400:9000,iv=setInterval(function(){var f=1-(Date.now()-T0)/D,bi=$('#azbi');if(bi)bi.style.transform='scaleX('+Math.max(0,f)+')';if(f<=0||my!==FBN){clearInterval(iv);if(my!==FBN)return;FBN++;azOvOff();if(R&&R.k===k0)next()}},100)}
var miss0AZ=miss;miss=function(pick){if(R&&R.az&&!R.crs&&!R.fz){azMiss(pick);return}return miss0AZ(pick)};
/* 這一次 錯／沒寫 的 字母（照 A ➜ Z）*/
function azWrong(){var W=[];R.qs.forEach(function(q,i){if(R.res[i]!==1)W.push(q)});return W}
/* 📒 錯題 統整：一邊 寫 一邊 唸 字母 名字（大寫 ➜ 小寫）*/
function azSummary(W,done){var o=azOv(),h=Math.round(Math.min(innerHeight*.3,260)),i=0,stop=false;
 o.innerHTML='<div class="azoh">📒 剛才 寫錯、還 沒 寫 的 字母（'+W.length+' 個）</div><div class="azos" id="azsn"></div><div class="azpair"><figure id="azf1"></figure><figure id="azf2"></figure></div><div class="azq">👀 看 筆順 ＋ 👂 聽 字母 的 名字</div><div class="azgrid azsl" id="azsl" style="grid-template-columns:repeat('+Math.min(13,W.length)+',1fr)">'+W.map(function(q){return '<i><span>'+q.up+q.lo+'</span></i>'}).join('')+'</div><button class="azb" id="azsk" hidden>▶ 開始 第二次</button>';
 (function one(){if(stop||!document.getElementById('azsn'))return;if(i>=W.length){stop=true;var b=$('#azsk'),gone=false,fin=function(){if(gone)return;gone=true;done()};b.hidden=false;b.onclick=fin;setTimeout(fin,window.__NOGO?10:2500);return}   /* 老師：統整 完 ➜ 緊接著 立刻 第二次 */var q=W[i];[].forEach.call(o.querySelectorAll('#azsl i'),function(e,j){e.classList.toggle('w',j===i)});
  $('#azsn').innerHTML='<b class="en" style="font-size:1.5em">'+q.up+' '+q.lo+'</b>　（'+(i+1)+' ／ '+W.length+'）';var f1=$('#azf1'),f2=$('#azf2');f1.innerHTML='';f2.innerHTML='';
  var c1=azWrite(q.up,h,1900),c2=azWrite(q.lo,h,1700);f1.appendChild(c1);f2.appendChild(c2);f1.insertAdjacentHTML('beforeend','<figcaption>大寫 '+q.up+'</figcaption>');f2.insertAdjacentHTML('beforeend','<figcaption>小寫 '+q.lo+'</figcaption>');
  var n=0,my=i,adv=false,go=function(){n++;if(n<2||adv||my!==i)return;adv=true;i++;setTimeout(one,window.__NOGO?20:600)};
  c1.play(function(){c2.play(function(){sayList([['',q.lo+'.']],go)})});n=1;setTimeout(function(){if(!adv&&my===i){n=1;go()}},window.__NOGO?400:7000)})()}
/* 第二次（第三次）開始 前：A a ～ Z z 整頁 ➜ 錯 的 格子 黃底 發亮 倒數 10 秒 ➜ 變成 空白 四線格 */
function azBoard(W,r,done){var o=azOv(),L=G.B.slice(0,26),ws={};W.forEach(function(q){ws[q.up]=1});
 o.innerHTML='<div class="azoh">✍️ 第'+(r===3?'三':'二')+'次：只 寫 <b style="color:#fff">黃色</b> 的 字母（'+W.length+' 個）</div><div class="azgrid">'+L.map(function(q,j){return '<i class="'+(ws[q.up]?'w':'')+'" style="animation-delay:'+(j*.04).toFixed(2)+'s"><span>'+q.up+' '+q.lo+'</span></i>'}).join('')+'</div><div class="azcd" id="azcd">10</div><div class="azq">一頁 一個 字母：大寫 ➜ 小寫，一頁 '+azSec()+' 秒</div>';
 var n=10,iv=setInterval(function(){n--;var e=$('#azcd');if(e)e.textContent=n>0?n:'✍️';if(n===0){[].forEach.call(o.querySelectorAll('.azgrid i.w'),function(x){x.classList.add('blank')});$('.azq')&&($('#azov .azq').innerHTML='🟨 空白 的 格子 ＝ 等一下 要 寫 的 字母')}
  if(n<=-2){clearInterval(iv);azOvOff();done()}},window.__NOGO?30:1000)}
/* 開始 第 r 次（只 寫 W）*/
function azRound(W,r){var g=SCG===4?4:3;R={i:-1,lw:1,az:1,azr:r,mg:[],qs:W.slice(),k:-1,score:0,streak:0,res:[],wrong:[],Q:[],t0:Date.now()};document.body.classList.add('ing','lwm');
 $('#endv').hidden=true;$('#game').hidden=false;$('#gnm').textContent='🔠 A～Z 第'+(r===3?'三':'二')+'次（'+W.length+' 個 字母）';$('#how').textContent='🔠 只 寫 剛才 錯 的 字母：一頁 一個（① 大寫 ➜ ② 小寫）· ⏱ 一頁 '+G.t+' 秒 · 頂天 立地 不超線';$('#sc').textContent='0';$('#stage').innerHTML='';next()}
/* 一次 做完 ➜ 送 成績 ➜ 統整 ➜ 下一次 */
function azAfter(){var r=R.azr||1,W=azWrong(),n=R.qs.length,ok=n-W.length;$('#game').hidden=true;azRep(r,W,ok,n);
 if(!W.length){var o=azOv();o.innerHTML='<div class="azoh">🎉 '+(r===1?'26 個 字母 全部 寫對！':'第'+(r===3?'三':'二')+'次 全部 寫對 了！')+'</div><div class="azos">💯 正確率 100　·　🎮 遊戲 分數 '+Math.round(R.score/(n*500)*1000)/10+'</div><button class="azb" id="azdn">👍 完成</button>';try{confetti()}catch(e){}$('#azdn').onclick=function(){azOvOff();crWait('✅ 做完 了！<br><small>👀 請 看 大螢幕</small>')};return}
 azSummary(W,function(){if(r===1){azBoard(W,r+1,function(){azRound(W,r+1)})}else if(r===2)azWait3(W);else{var o=azOv();o.innerHTML='<div class="azoh">💪 第三次 做完 了！</div><div class="azos">還 要 多 練習 的 字母：<b class="en" style="font-size:1.4em">'+W.map(function(q){return q.up+q.lo}).join('　')+'</b></div><button class="azb" id="azdn">👍 完成</button>';$('#azdn').onclick=function(){azOvOff();crWait('✅ 做完 了！')}}})}
/* 告訴 大螢幕（第二次 以後 還 錯 哪些）*/
function azRep(r,W,ok,n){if(r<2||typeof LDB==='undefined'||!LDB.set||!CR||!SCID)return;try{LDB.set('rooms/'+CR.room+'/az2/'+SCID,{r:r,w:W.map(function(q){return q.up+q.lo}).join(' '),ok:ok,n:n,t:CR.t})}catch(e){}}
/* 第二次 還 有 錯：等 老師 決定 第三次 */
function azWait3(W){var o=azOv(),stop=null;o.innerHTML='<div class="azoh">⏳ 第二次 做完 了</div><div class="azos">還 要 練習：<b class="en" style="font-size:1.3em">'+W.map(function(q){return q.up+q.lo}).join('　')+'</b></div><div class="azq">老師 會 決定 要不要 開 <b>第三次</b>，請 等一下 👀</div>';
 if(typeof LDB==='undefined'||!LDB.poll||!CR)return;stop=LDB.poll('rooms/'+CR.room+'/az3/'+SCID,1500,function(v){if(v&&v===CR.t){if(stop)stop();stop=null;azBoard(W,3,function(){azRound(W,3)})}})}
var end0AZ=end;end=function(){if(R&&R.az&&!R.crs&&!DUO){stopSay();cancelAnimationFrame(TM.raf);rec1();azAfter();return}return end0AZ()};
var xForce0AZ=window.xForce;window.xForce=function(){if(R&&R.az&&!R.crs&&!R.fz&&!DUO){var r=R.azr||1,a=xForce0AZ();if(r===1){R.res=R.qs.map(function(q,i){return R.Q[i]&&R.Q[i][0]?1:0});setTimeout(azAfter,window.__NOGO?50:2500)}return a}return xForce0AZ()};
/* ══ 2026-10-30 第三十四次 第 1～4 點：🏠 三年級 25 題 闖關（回家 練習；只有 home.html 才 開：window.HOME25）══
   老師 的 決定：每個 年級 一個 專屬 網址＋QR（放 總首頁、老師看板）➜ 掃了 ➜ 打 班級號碼＋密碼 ➜ 馬上 第 1 題；
   題目 ＝ 25 題 挑戰 的 題庫 A 裡「全新 題」（跟 兩個 年級 期中考卷 100% 不一樣、不用 類似 題）、每次 先 出 沒 做過 的（XBK 'H'：存 進度、做過 的、最高分 都 分開，成績 g?gm_…-h25）；
   第一頁 大字「老師依課本、習作自己設計的練習題。」（可以 給 家長 看）；不限 總 時間（每一題 自己 的 倒數 照舊）；答對 唸完 正確 答案 才 下一題（第一批 規則）；不 自動 跳進 現場任務 */
if(window.HOME25){XBK='H';document.title='三年級 25 題 闖關';crAuto=function(){};
 var HMS='老師依課本、習作自己設計的練習題。';
 var hmEl=function(){var o=document.getElementById('hm25');if(!o){o=document.createElement('div');o.id='hm25';document.body.appendChild(o)}return o};
 var hmBanner=function(){try{var h=SCH.box().querySelector('h2');if(h)h.innerHTML='📝 三年級 25 題 闖關<br><span style="color:#FFE07A">'+HMS+'</span>'}catch(e){}};
 var hmGo=function(){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();hmGo()});hmBanner();return}XBK='H';hmEl().hidden=true;if(xLoad(25))resumeX(25);else startX(25)};
 var hmCover=function(){XBK='H';$('#lobby').hidden=true;var o=hmEl(),v=xLoad(25),b=ls('g3m_bxh25');if(!v)xRemote(25,'H',function(){if(!R||!R.Q||!R.Q.length)hmCover()});
   o.innerHTML='<div class="hmw"><div class="hmt">📝 三年級 25 題 闖關</div><div class="hms">'+HMS+'</div>'+
    '<div class="hmk"><span>🔓 句子 解碼 8 題</span><span>🎮 10 種 遊戲 17 題</span><span>⏳ 不限 時間</span><span>🔁 每次 題目 不一樣</span></div>'+
    '<div class="hmb">'+(v?'<button id="hmgo">▶ 繼續 第 '+(v.Q.length+1)+' 題<small>已經 做 了 '+v.Q.length+' ／ 25 題</small></button><button class="b2" id="hmnew">🔄 重新 開始</button>':'<button id="hmgo">▶ 開始 第 1 題</button>')+'</div>'+
    (b?'<div class="hmbest">🏆 我的 最高 '+b+' 分</div>':'')+(Date.now()<Date.parse('2026-11-01T23:59:59+08:00')?'<div class="hmbo">⏰ 11月1日（星期日）晚上11:59以前：🪙金幣、⭐經驗值 <b>✖2</b></div>':'')+(window.T25?'<div class="hmdue t">老師 專用（學生 的 任務 11/4 已經 結束）</div>':'<div class="hmdue">📅 英語複習任務：<b>11 月 4 日 週三 晚上 11:59 前</b> 完成</div>')+'<div class="hmrv2">🎬 突擊測驗 成績 另外 記錄，不影響 25 題 的 分數</div>'+'<a class="hmrv" href="../g3-review/index.html">🏠 回在家複習</a></div>';o.hidden=false;   /* 2026-10-31 第三十五次 第 9 點 */
   $('#hmgo').onclick=hmGo;var nw=$('#hmnew');if(nw)nw.onclick=function(){xDel(25);hmGo()}};
 var lobbyH=lobby;lobby=function(){lobbyH.apply(this,arguments);hmCover()};
 setTimeout(function(){if(typeof SCON!=='undefined'&&SCON&&!SCID)hmGo()},50)}
/* ══ 2026-11-26 第六十五次：🏁 三年級 期末 25 題 闖關（fin.html：window.FIN25；計畫 g3mid/2026-11-26_第六十五次_期末25題闖關_計畫.md）══
   題庫 F（_fin_data.js）：🔓 解碼 8 題（Lesson 3 一半、Lesson 4＋耶誕 一半）＋9 種 遊戲 17 題；30% 類似、70% 全新；每次 先 出 沒 做過 的；
   存 進度、最高分、成績（g3gm_g3f-f25）都 跟 期中 分開；第一頁 大字「老師依課本、習作自己設計的期末複習練習題。」；不限 總 時間；答對 唸完 答案 才 下一題 */
if(window.FIN25){XBK='F';document.title='三年級 期末 25 題 闖關';crAuto=function(){};
 /* 2026-11-30 第六十六次 第 10 點：老師 審查頁（review/fin.html）一 點 就 看：tfin.html#rv=關卡 ＝ 直接 播 那一部 秒懂 動畫；#les=3／#les=4 ＝ 播 解碼 秘笈 */
 (function(){var m=/^#(rv|les)=(\\w+)/.exec(location.hash||'');if(!m||!window.T25)return;setTimeout(function(){try{document.querySelectorAll('.scfull,#scov').forEach(function(x){x.remove()});var o=document.getElementById('hm25');if(o)o.hidden=true;
  var back=function(){location.href='../review/fin.html'};if(m[1]==='rv'&&RVDF[m[2]])RVA.play(RVDF[m[2]],back);else if(m[1]==='les'&&LESF[m[2]])decLesson(LESF[m[2]],back)}catch(e){}},700)})();

 var FMS='老師依課本、習作自己設計的期末複習練習題。',FDUE=window.FINDUE||'';
 var fnEl=function(){var o=document.getElementById('hm25');if(!o){o=document.createElement('div');o.id='hm25';document.body.appendChild(o)}return o};
 var fnBanner=function(){try{var h=SCH.box().querySelector('h2');if(h)h.innerHTML='🏁 三年級 期末 25 題 闖關<br><span style="color:#FFE07A">'+FMS+'</span>'}catch(e){}};
 var fnGo=function(){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();fnGo()});fnBanner();return}XBK='F';fnEl().hidden=true;if(xLoad(25))resumeX(25);else startX(25)};
 var fnCover=function(){XBK='F';$('#lobby').hidden=true;var o=fnEl(),v=xLoad(25),b=ls('g3m_bxf25');o.hidden=false;if(!v)xRemote(25,'F',function(){if(!R||!R.Q||!R.Q.length)fnCover()});
   o.innerHTML='<div class="hmw"><div class="hmt">🏁 三年級 期末 25 題 闖關</div><div class="hms">'+FMS+'</div>'+
    '<div class="hmk"><span>🔓 句子 解碼 8 題</span><span>🎮 9 種 遊戲 17 題</span><span>⏳ 不限 時間</span><span>🔁 每次 題目 不一樣</span></div>'+
    '<div class="hmb">'+(v?'<button id="hmgo">▶ 繼續 第 '+(v.Q.length+1)+' 題<small>已經 做 了 '+v.Q.length+' ／ 25 題</small></button><button class="b2" id="hmnew">🔄 重新 開始</button>':'<button id="hmgo">▶ 開始 第 1 題</button>')+'</div>'+
    (b?'<div class="hmbest">🏆 我的 最高 '+b+' 分</div>':'')+(FDUE?'<div class="hmdue">📅 期末 複習 任務：<b>'+FDUE+'</b></div>':'')+'<a class="hmrv" href="../g3-review/index.html">🏠 回在家複習</a></div>';
   $('#hmgo').onclick=fnGo;var nw=$('#hmnew');if(nw)nw.onclick=function(){xDel(25);fnGo()}};
 var lobbyF=lobby;lobby=function(){lobbyF.apply(this,arguments);fnCover()};
 setTimeout(function(){if(typeof SCON!=='undefined'&&SCON&&!SCID)fnGo()},50)}
/* ══ 2026-11-03 第四十一次（老師 回答 第四十次「我的 判斷」4-2）：三年級 在家複習 的 一個 遊戲 ＝ ✍️ 字母 書寫（g3mid/lw.html，window.HOMELW）
   題目 ＝ LW（5 題 跟 期中考 相似：考卷 的 字母、方向 反過來 ＋ 5 題 其他 字母）；要 登入、記 成績 g3gm_lwh-q5（src home）；上面〔🏠 回 在家複習〕*/
if(window.HOMELW){LWM='lwh';document.title='✍️ 字母 書寫';crAuto=function(){};
 (function(){var a=document.createElement('a');a.id='home';a.href='../g3-review/index.html';a.textContent='🏠 回首頁';a.style.cssText='position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));z-index:99999;display:inline-flex;align-items:center;min-height:52px;padding:4px 20px;border-radius:999px;font:700 clamp(18px,2.4vh,24px) Andika,sans-serif;background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;text-decoration:none;border:3px solid #8A6400';document.body.appendChild(a);var st=document.createElement('style');st.textContent='body.ing #home{display:none!important}';document.head.appendChild(st)})();   /* 每一頁 都 有 金色〔🏠 回首頁〕（在家複習 規則；寫字 的 時候 收起來，不 擋 按鈕）*/
 var lwEl=function(){var o=document.getElementById('hm25');if(!o){o=document.createElement('div');o.id='hm25';document.body.appendChild(o)}return o};
 var lwGo=function(){if(typeof SCON!=='undefined'&&SCON&&!SCID){scLogin(function(){SCH.close();scBar();lwGo()});return}lwEl().hidden=true;startLW('lwh')};
 var lwCover=function(){$('#lobby').hidden=true;$('#game').hidden=true;var o=lwEl();o.hidden=false;
   o.innerHTML='<div class="hmw"><div class="hmt">✍️ 字母 書寫</div><div class="hms">看 字母 ➜ 寫 它 的 '+caseTag('A')+caseTag('a')+'</div>'+
    '<div class="hmk"><span>✍️ 10 題</span><span>📏 頂天 立地 不超線</span><span>🔁 每次 題目 不一樣</span></div>'+
    '<div class="hmb"><button id="hmgo">▶ 開始 寫</button><a class="b2 lwhome" href="../g3-review/index.html">🏠 回 在家複習</a></div></div>';
   $('#hmgo').onclick=lwGo};
 var lobbyL=lobby;lobby=function(){lobbyL.apply(this,arguments);lwCover()};
 setTimeout(function(){if(typeof SCON!=='undefined'&&SCON&&!SCID)lwGo()},50)}
if(!/[?&]live=/.test(location.search))lobby();   /* 第三十二次：一 打開 就 照 新 的 大廳（沒有 25／50 題） */
(function(){var O={skip:function(){return typeof SCON!=='undefined'&&SCON&&!SCID&&!window.F2T||typeof XQUIET!=='undefined'&&XQUIET}},L=function(g){return !!g&&/^(🔊 *)?聽/.test(g.how||'')};
 QUIET.wrap('startX',function(){return true},O);QUIET.wrap('startN',function(th){return (th||NTH)!=='e'},O);QUIET.wrap('startLW',function(m){var w=m&&LWP[m]?m:LWM;return w==='la'||w==='lf'},O);QUIET.wrap('start',function(i){return L(GM[i])},O);
 QUIET.wrap('resumeX',function(){return true},{skip:function(){return O.skip()||QUIET.seen()}})})();
crInit();

`;

/* 2026-10-30 第三十四次 第 9 點：解碼 縮寫 動畫 要 唸 的「What is」「What’s」「I am」「I’m」＝ 三年級 教學 網站（G3 - L1 + L2）同一個 聲音 已經 做好 的 檔 ➜ 複製 到 audio/x/（這裡 沒有 語音 模型；以後 重做 語音 也 照 這張 表）。
   教學、縮寫 動畫 要 唸 的 句子 一句 都 不可以 沒有 語音檔 ➜ build 失敗 */
const BORROW = ['what is', "what's", 'i am', "i'm"], AK = t => String(t).replace(/[’]/g, "'").replace(/[=＝≠➜→⇒…＿_　]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const rdAud = f => { const c = { window: {} }; require('vm').runInNewContext(fs.readFileSync(f, 'utf8'), c); return Object.assign({}, ...Object.values(c.window).filter(x => x && typeof x === 'object')); };
const MYA = AUD ? Object.assign(rdAud(path.join(__dirname, 'audio', 'w', 'aud.js')), rdAud(path.join(__dirname, 'audio', 'aud.js'))) : {},   /* 第六十五次：單字（He’s、She’s）在 audio/w，網頁 aud() 也 會 找 */ G3A = rdAud(path.join(__dirname, '..', 'G3 - L1 + L2', 'audio', 'aud.js')), BX = {};
BORROW.forEach(k => { const f = G3A[k]; if (!f) { console.error('✗ 三年級 教學 網站 沒有 語音檔：' + k); process.exit(1); } fs.mkdirSync(path.join(__dirname, 'audio', 'x'), { recursive: true });
  fs.copyFileSync(path.join(__dirname, '..', 'G3 - L1 + L2', 'audio', f[0]), path.join(__dirname, 'audio', 'x', f[0])); BX[k] = ['x/' + f[0], f[1]]; });
const BORROWJS = 'window.ENAUD=window.ENAUD||{};(function(X){for(var k in X)if(!ENAUD[k])ENAUD[k]=X[k]})(' + JSON.stringify(BX) + ');';
{ const need = []; ['A', 'B'].forEach(b => [1, 2].forEach(u => D.LES[b][u].s.forEach(S => { if (S.eq) need.push([S.eq.a.say], [S.eq.b.say]); else need.push([S.en, S.v]); })));
  [D.DTUT.demo, D.DTUT.ord].concat(D.DTUT.quiz).forEach(q => need.push([q.en, q.v]));
  [3, 4].forEach(u => D.FIN.LESF[u].s.forEach(S => { if (S.eq) need.push([S.eq.a.say], [S.eq.b.say]); else need.push([S.en, S.v]); }));   /* 第六十五次：期末 解碼 秘笈 */
  const miss = need.filter(([t, v]) => AUD && !MYA[(v === 'm' ? 'm:' : '') + AK(t)] && !MYA[AK(t)] && !BX[AK(t)]).map(x => x[0]); if (miss.length) { console.error('✗ 解碼 動畫 沒有 語音檔：' + miss.join('、')); process.exit(1); } }
let html = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>三年級 複習</title>
<style>${CSS}${N2UI.css}${N2U4.css}${N2AN.css}${require('./_earfb.js').css}${DECX.CSS}${SCN.CSS}${RVX.css}${C35CSS}${require('../score/_actl.js').css}${require('./_duo.js').css}${require('../score/_wrev.js').cssFrom(CSS+'\n'+N2UI.css+'\n'+N2U4.css,'#fb','#okv')}${require('./_okv.js').css}${require('./_life.js').css}${require('../score/_wrev.js').css}${require('../score/_round.js').css}${require('../score/_wrev.js').cssFrom(CSS,'#fb')}
.q2sc.q2svg{display:block;padding-top:0;width:4.6em;max-width:100%}.rmc .q2sc.q2svg{width:100%;font-size:inherit}
${D.FIN.ART.CSS}
.p6{font-size:clamp(84px,15vh,150px);line-height:1;text-align:center;margin:2px 0}.p6f{font-size:clamp(70px,12vh,120px);line-height:1}.cw svg,.oi svg,.p6 svg,.p6f svg{vertical-align:middle}</style></head>
<body>
${CL.home(3, '../', 'school')}
${BODY}
<script src="fin2enc.js"></script><script src="fin2rt.js"></script><script src="../live/fb.js"></script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_xlive_rt.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_lb.js'), 'utf8')}</script><script>/* 第一百一十五次：⚡ 現場任務 結束 ＝ 本班 即時 排行榜＋〔🔁 再一次〕*/LB.auto(function(){if(typeof CR==='undefined'||!CR||!CR.cfg||!CR.room)return null;var id=typeof SCID!=='undefined'?String(SCID||''):'',c=(CR.pn||{})[id];return {room:CR.room,t:CR.t,id:id,mine:id&&c?{id:id,n:c.n,ok:c.ok,s:c.n?Math.round(c.ok/c.n*1000)/10:0,gp:0}:null}});</script>
${AUD ? '<script src="audio/aud.js"></script><script src="audio/w/aud.js"></script>' : ''}${['rv', 'rvw'].filter(d => fs.existsSync(path.join(__dirname, 'audio', d, 'aud.js'))).map(d => '<script src="audio/' + d + '/aud.js"></script>').join('')}${['m1', 'm2'].filter(d => fs.existsSync(path.join(__dirname, 'audio', d, 'aud.js'))).map(d => '<script src="audio/' + d + '/aud.js"></script>').join('')}
<script>${BORROWJS}</script>
<script>${JS}</script>
<script>${require('../score/_dsp.js').js()}</script>
</body></html>`;
html = require('../lesson/_wrongzoom.js').inject(html, path.join(__dirname, 'index.html'));   /* 第九十七次 甲：答錯頁〔🔍〕*/
if (html.indexOf('var SCG=3,') < 0) throw new Error('找不到 var SCG=3');
fs.writeFileSync(path.join(__dirname, 'index.html'), html.replace('var SCG=3,', 'var SCG=/[?&]live=04\\d\\d/.test(location.search)?4:3,'));   /* 第四十六次：四年級 班 的 成長測驗 */
/* 2026-10-30 第三十四次 第 1～4 點：🏠 三年級 25 題 闖關 的 專屬 網址（同一個 網頁，多 一個 HOME25）*/
{ /* 2026-11-01 第三十八次 ①：home.html ＝ 學生（11/5 00:00 下架；build 時 已經 過了 ＝ 只剩 下架 頁）、t25.html ＝ 老師 專用（score/_c25.js）*/
  const C25 = require('../score/_c25.js'), h25 = gate => html.replace('<title>三年級 複習</title>', '<title>三年級 25 題 闖關</title>').replace('<meta charset="utf-8">', '<meta charset="utf-8">' + gate).replace('<script>' + JS + '</script>', '<script>window.HOME25=1</script><script>' + JS + '</script>');
  fs.writeFileSync(path.join(__dirname, 'home.html'), C25.closed() ? C25.closedPage(3) : h25(C25.gateHome(3)));
  /* 2026-11-26 第六十五次：🏁 三年級 期末 25 題 闖關（fin.html；截止 日期 score/_cfin.js）*/
  const CF = require('../score/_cfin.js');
  const finT = gate => html.replace('<title>三年級 複習</title>', '<title>三年級 期末 25 題 闖關</title>').replace('<meta charset="utf-8">', '<meta charset="utf-8">' + gate).replace('<script>' + JS + '</script>', '<script>window.FIN25=1</script><script>' + JS + '</script>');
  fs.writeFileSync(path.join(__dirname, 'fin.html'), CF.HOLD[3] ? CF.holdPage(3) : CF.closed(3) ? CF.closedPage(3) : finT(CF.gateHome(3)));
  fs.writeFileSync(path.join(__dirname, 'tfin.html'), finT(C25.gateTeacher(3)).replace('<title>三年級 期末 25 題 闖關</title>', '<title>三年級 期末 25 題 闖關（老師 專用）</title>'));   /* 第六十六次：老師 審查 用 */
  /* 第四十一次：在家複習 的 ✍️ 字母 書寫 */
  fs.writeFileSync(path.join(__dirname, 'lw.html'), html.replace('<title>三年級 複習</title>', '<title>✍️ 字母 書寫</title>').replace('<script>' + JS + '</script>', '<script>window.HOMELW=1</script><script>' + JS + '</script>'));
  fs.writeFileSync(path.join(__dirname, 't25.html'), h25(C25.gateTeacher(3)).replace('<title>三年級 25 題 闖關</title>', '<title>三年級 25 題 闖關（老師 專用）</title>')); }
console.log('g3mid/index.html：10 種遊戲、題庫 ' + D.GAMES.map(g => g.B.length).reduce((a, b) => a + b) + ' 題' + (AUD ? '' : '（還沒有語音檔，先用瀏覽器語音）'));
