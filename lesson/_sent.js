/* lesson/_sent.js — 「看中文，寫英文句子」的頁型（2026-12-25 第一百五十次 第 8 點；g3sent、g4sent 用）；網頁上跑的程式 ＝ lesson/_sent_rt.js
 * 用法：一課的 _build.js 呼叫 L.out({ …, css: 圖的CSS + SENT.css, js: SENT.js })，場景的 kind 就可以寫：
 *   build  中文 ➜ 英文，一次寫一個字：{zt:[[中文塊, 顏色],…], r:列, st:[步驟,…], sh:縮寫那一列, ck:[檢查,…]}
 *          步驟：{z:第幾塊, e:第幾個英文字, t:'提示'}＝那一塊飛下去變英文；{z, no:1}＝這一塊不用寫；{e, gap:1}＝中文沒有寫、英文一定要寫（虛線空格）
 *          {fl:[[第幾塊, 第幾個英文字, 1＝先淡淡的],…], t} ＝ 問句先寫頭和尾：一個「嗎」變兩個（最前面的 Are／Do、最後面的 ?），中間先畫底線
 *          每寫一個新的字以前，先出現「空一格」（淡藍斜線的格子，自己有一秒鐘），再變成小小淡淡的記號
 *   ma     「嗎」的魔法：{a:直述句, b:問句, za, zb:中文塊, mv, hot, t1～t4:提示}；下面有〔🪄 加上「嗎」〕⇄〔🪄 拿掉「嗎」〕可以一直按
 *   cards 單字圖卡：{it:[{p 圖, r 列, tag, ch:[字, 顏色]}], cols}
 *   qa     問答少一句，看線索補回來：{rows:[列,列], blank:0/1, cl:[{g:[第幾個字], f:[空的那一句的第幾個字], t:'提示'}]}
 *   flip   直述句 ⇄ 問句（變過去、再變回來）：{a, b, mv, hot, za, zb:中文塊, ta, tb}（mv[i] ＝ 問句第 i 個字是直述句的第幾個字，-1 ＝ 新的字）
 *   pun    4 個標點：{it:[{m 標點, n 名字, r 例句, t 什麼時候, at:[第幾個字]／ap:1 撇號}]}
 *   chk    交卷前檢查：{rows, ck}
 *   2026-12-26 訊息 51 新的：
 *   room   一間房間一頁：{p 照片, zh, r 列, cut 前半段幾個字母, two:1 ＝ 2 個字, t 提示}
 *   cut    整句縮寫（紅色的 i 飛走 ➜ 紅色的 ’ 掉下來）：{it:[[完整的列, 縮寫的列],…]}
 *   ask    先問再回答（上面問、下面答，一條一條線連下來）：{rows:[問, 答], lk:[[問句第幾個字, [回答第幾個字…], 提示, 線的顏色],…]}
 *   qa     多兩種：rev:{zq, cl} ＝ 同一頁反過來再做一次；fam:[{e, z, g:'He'／'She', r}]＋ans:{He, She} ＝ 換一位家人，選 He 還是 She
 *   whole 意思完整嗎？（2026-12-26 訊息 76）：{st:[{r:列, ok:0 還少／1 完整／2 意思完整了、少句點, q:'還少什麼（短）', t:'原因', fr:[[從第幾行, 第幾個字]｜0 新的,…], bx:[[第幾個字, 到第幾個字, 顏色]]}], ph:圖的資料夾}
 *          一行一行問：學生按〔❌ 還不完整〕〔✅ 完整〕才揭曉；〔中文〕開關預設關（老師指定）；圖 ph/mw_a b c（三間臥室）、mw_i（我）、mw_q（誰？）
 *   add   還要加什麼字？（2026-12-27 訊息 92 第 20 點）：lesson/_sent_add.js；〔📊 看研究證據〕c.ev：lesson/_sent_ev.js（兩個都只有 SENT.mod 有放的年級才有）
 *   cut 多一行 best:{t:'平常最常說', rows:[列,…]}（第 5 點）
 * 🔒 🎨 一次只亮一個字、最後只留 2 個重點；〔🎨 全部顏色〕開 ＝ 每個字都有顏色（第 19 點；_sent_rt.js 的 hueNow、hueKeys）
 * 🔒 am 的 a、are 的 a、is 的 i、’ 一律紅色（.rv）；〔⏩ 快速複習〕＝ S.qk（語音不加快、只唸整句、一頁停 2 秒自己換頁；單字頁母音字母紅色 qkV）
 * 🔒 畫面上只有正確的英文；「漏掉」一律用虛線空格表示（老師第七十七次：不要看錯句）。
 * 🔒 顏色（老師 2026-12-25 訊息 41：「中文的你是紅色，英文的你卻不是，反而 Are 是紅色」）：同一個意思 ＝ 同一個底色（paint）
 *    我 I 金、你 you（we they）紫、他 he 藍、她 she 淡紅、它 it 綠（2026-12-26 訊息 51：She 和 You 太接近 ➜ 換成明顯不同；男生的家人 ＝ 藍、女生的家人 ＝ 淡紅）；橘色 ＝ 在問人（嗎、哪裡、？、Are／Do／Where、?）；在 in、養 have 薄荷綠；其他的字白色；「很」灰色 ＝ 不用寫
 *    中文沒有寫、英文一定要寫的字（am is are、the、a）＝ 只有虛線框、沒有底色。三國的顏色（am 黃、is 綠、are 紅）只有「誰配哪一個是」和「縮寫」兩種頁還用。
 * 🔒 每一頁英文句子下面都有按鈕（bar）：第一個字母大寫、am・is・are、（the・a）、空一格、標點 ➜ 按了那個地方稍微放大發光；〔標點提示〕開關：預設關、換頁就關，開了 ➜ 唸完句點／問號放大發光，唸到逗號和 ’ 也是。 */
const css = `
/* 點英文或中文 ➜ 兩個一起稍微放大、發光（老師 2026-12-26 訊息 68）*/
#card .w,.szt,.zk,.ek,.cch,.rmz{cursor:pointer}.zk,.ek{display:inline-block;border-radius:.2em}
.lt,.zh,.zk,.ek,.szt>b,.cch,.shl u{transition:transform .16s ease-out,filter .16s ease-out}
.tapg{transform:scale(var(--tk,1.16))!important;filter:drop-shadow(0 0 min(.06em,3px) #fff) drop-shadow(0 0 min(.24em,11px) #FFE13A) drop-shadow(0 0 min(.4em,18px) rgba(255,214,58,.6))!important;z-index:9;position:relative}.zh.tapg,.zk.tapg{color:#FFF3B0!important}.cap .tapg{display:inline-block}
.sz{display:flex;justify-content:center;gap:clamp(8px,1.4vw,18px);flex-wrap:nowrap;align-items:flex-start;padding-bottom:1.1em;font-size:clamp(22px,3vh,30px)}
.szt{position:relative;display:flex;flex-direction:column;align-items:center;opacity:0;transform:translateY(-16px);transition:opacity .35s,transform .35s,filter .35s}
.szt.in{opacity:1;transform:none}
.szt>b{display:block;white-space:nowrap;font:900 calc(var(--szk,1)*clamp(44px,min(9.4vh,9.4vw),104px))/1.16 var(--zh);color:#14181F;background:#fff;border-radius:.2em;padding:.04em .22em;box-shadow:0 .08em 0 rgba(4,8,30,.55);transition:background .3s,color .3s,box-shadow .3s,transform .3s}
.szt.c-s1>b{background:#FFD84D}.szt.c-s2>b{background:#C3A0FF}.szt.c-s3>b{background:#7FC8FF}.szt.c-s4>b{background:#FF9A9A}.szt.c-q>b{background:#FF9F2E}.szt.c-q.xwh>b{background:#22C55E}.szt.pp.c-q>b{background:#FAFF2B}.szt.c-v>b{background:#8FE9D6}.szt.c-n>b{background:#5B6788;color:#DCE4F6;box-shadow:none}.szt.pp>b{padding:.04em .1em;min-width:.66em;text-align:center}
.szt.now>b{transform:scale(1.12);box-shadow:0 0 0 .07em #FFD54A,0 0 .5em rgba(255,213,74,.85)}
.szt.used{opacity:.42}.szt.no{opacity:.3}
.szt>i{position:absolute;top:100%;margin-top:4px;font:900 clamp(20px,2.6vh,28px)/1.2 var(--zh);color:#FFE38A;white-space:nowrap;opacity:0;transition:opacity .3s}.szt.no{opacity:.5}.szt.no>i{opacity:1}
.shl{min-height:1.5em;font:900 clamp(26px,4vh,42px)/1.35 var(--zh);color:#FFE9A8;text-align:center;opacity:0;transition:opacity .25s}.shl.on{opacity:1}
.shl u{text-decoration:none;font-family:var(--en);background:#fff;color:#14181F;border-radius:.2em;padding:0 .22em;margin:0 .1em}.shl u.u1{background:#FFD84D}.shl u.u2{background:#C3A0FF}.shl u.u3{background:#7FC8FF}.shl u.u4{background:#FF9A9A}.shl u.u5{background:#A9E37F}.shl u.uq{background:#FF9F2E}.shl u.uq.xwh{background:#22C55E}.shl u.uq.xqm{background:#FAFF2B}.shl u.uv{background:#8FE9D6}.shl u.uf{background:none;color:#fff;border:.07em dashed #fff}
.shl u.us{font-family:var(--zh);color:#04384A;background:#9BEBFF;background:repeating-linear-gradient(45deg,#8FE6FF 0,#8FE6FF 7px,#CFF6FF 7px,#CFF6FF 14px)}
.ser{display:flex;flex-direction:column;align-items:flex-start;align-self:center;gap:1.6vh}
.ser .serow{display:flex;align-items:flex-start;gap:clamp(6px,1vw,14px);font-size:clamp(50px,11vh,132px)}.ser .serow .row{--fs:1em}
.ser .seq{flex:none;width:1.05em;text-align:center;font:900 .6em/1.867 var(--zh);margin-top:.067em;color:var(--gold);opacity:0;transition:opacity .3s}.ser .seq.in{opacity:1}
.se .w,.ser .w,.qar .w,.ckr .w{position:relative}
.w.gap{opacity:1!important;transform:none!important}.w.gap .lt{visibility:hidden}.w.gap .zh{visibility:hidden}
.w.gap::after{content:"?";position:absolute;left:0;right:0;top:.06em;height:1.06em;border:.05em dashed #FFD54A;border-radius:.18em;background:rgba(255,213,74,.12);color:#FFD54A;font:700 .86em/1.06em var(--en);text-align:center;animation:sgp .9s ease-in-out infinite alternate}@keyframes sgp{to{background:rgba(255,213,74,.34)}}
.w.gap.pu::after{left:-.1em;right:-.1em}.kk .w.gap::after{top:.04em;height:1.24em;line-height:1.36em}
.w.be0 .lt,.w.be1 .lt,.w.be2 .lt,.w.add .lt{border-radius:.16em;padding:0 .1em}
.w.be0 .lt{background:#FFC000}.w.be1 .lt{background:#92D050}.w.be2 .lt{background:#FF9FA8}.w.add .lt{background:#DDF3FF}
body .w.be0 .gp>b,body .w.be1 .gp>b,body .w.be2 .gp>b,body .w.add .gp>b{color:#14181F!important}
body .w.be0 .gp.x>b,body .w.be1 .gp.x>b,body .w.be2 .gp.x>b,body .w.add .gp.x>b{color:rgba(20,24,31,.5)!important}
body .w.be0 .gp.apo>b,body .w.be1 .gp.apo>b,body .w.be2 .gp.apo>b,body .w.be0 .gp.dk>b,body .w.be1 .gp.dk>b,body .w.be2 .gp.dk>b{color:#C00000!important}
/* 同一個意思 ＝ 同一個底色（老師訊息 41）：中文塊什麼顏色，英文字就什麼顏色；虛線框 ＝ 中文沒有寫 */
body.md0 .row.kk{--gp:.32em}.kk .w{position:relative}.kk .w.spk>.lt{filter:drop-shadow(0 0 .07em #fff) drop-shadow(0 0 .22em rgba(255,255,255,.85))}.kk .w[class*=" h-"],.kk .w[class*=" k-"]{background:none;box-shadow:none}
.kk .w>.lt{border:.045em solid transparent;border-radius:.16em;padding:0 .09em .11em}.kk .w.ct>.lt{padding-left:0}.kk .w.pu>.lt{padding:0 .06em .11em 0;border-left:0;border-top-left-radius:0;border-bottom-left-radius:0}.kk .w.pu.k-q>.lt{padding-left:.03em}
/* 標點緊緊靠著最後一個字母（老師的永久規則）：bp ＝ 後面就是標點的字 */
.kk .w.bp{padding-right:0}.kk .w.bp>.lt{padding-right:.02em;border-right:0;border-top-right-radius:0;border-bottom-right-radius:0}.kk .w.k-f.bp>.lt{padding-right:.05em;border-right:.045em dashed #fff;border-radius:.16em}.kk .w.pu{padding-left:0;padding-right:0}.kk .w.pu.wait .zh{visibility:hidden}
.kk .w.k-gold>.lt,.kk .w.k-pink>.lt,.kk .w.k-blue>.lt,.kk .w.k-mag>.lt,.kk .w.k-green>.lt,.kk .w.k-q>.lt,.kk .w.k-v>.lt,.kk .w.k-c>.lt{box-shadow:0 .055em 0 rgba(4,8,30,.55)}
.kk .w.k-gold>.lt{background:#FFD84D}.kk .w.k-pink>.lt{background:#C3A0FF}.kk .w.k-blue>.lt{background:#7FC8FF}.kk .w.k-mag>.lt{background:#FF9A9A}.kk .w.k-green>.lt{background:#A9E37F}.kk .w.k-q>.lt{background:#FF9F2E}.kk .w.k-q.xwh>.lt{background:#22C55E}.kk .w.pu.k-q>.lt{background:#FAFF2B}.kk .w.k-v>.lt{background:#8FE9D6}.kk .w.k-c>.lt{background:#fff}
.kk .w.k-f>.lt{border:.045em dashed #fff}
body .kk .w.k-gold .gp>b,body .kk .w.k-pink .gp>b,body .kk .w.k-blue .gp>b,body .kk .w.k-mag .gp>b,body .kk .w.k-green .gp>b,body .kk .w.k-q .gp>b,body .kk .w.k-v .gp>b,body .kk .w.k-c .gp>b{color:#14181F}
body .kk .w.k-gold .gp.x>b,body .kk .w.k-pink .gp.x>b,body .kk .w.k-blue .gp.x>b,body .kk .w.k-mag .gp.x>b,body .kk .w.k-green .gp.x>b,body .kk .w.k-q .gp.x>b,body .kk .w.k-v .gp.x>b,body .kk .w.k-c .gp.x>b{color:rgba(20,24,31,.5)}
.kk .w.k-gold .zh{color:#FFE28A}.kk .w.k-pink .zh{color:#D9C6FF}.kk .w.k-blue .zh{color:#A9DBFF}.kk .w.k-mag .zh{color:#FFC4C4}.kk .w.k-green .zh{color:#C6F0A6}.kk .w.k-q .zh{color:#FFB761}.kk .w.k-q.xwh .zh{color:#7CF0A0}.kk .w.k-v .zh{color:#A8F2E2}
/* 問句先看到頭和尾：中間的字先畫底線、最後的 ? 先淡淡的 */
.w.slot{opacity:1!important;transform:none!important}.w.slot .lt,.w.slot .zh{visibility:hidden}.w.slot::before{content:"";position:absolute;left:.12em;right:.12em;top:1.04em;height:.07em;border-radius:.04em;background:rgba(255,255,255,.6)}
.kk .w.ghost>.lt{background:rgba(255,159,46,.12)!important;border:.045em dashed #FF9F2E;box-shadow:none!important}body .kk .w.ghost .gp>b{color:#FFB761!important}.kk .w.ghost.xwh>.lt{background:rgba(34,197,94,.14)!important;border-color:#22C55E}body .kk .w.ghost.xwh .gp>b{color:#7CF0A0!important}.kk .w.pu.ghost.k-q>.lt{background:rgba(250,255,43,.12)!important;border-color:#FAFF2B}body .kk .w.pu.ghost.k-q .gp>b{color:#FAFF2B!important}.w.ghost .zh{opacity:.6}
/* 意思完整嗎？（老師 2026-12-26 訊息 76）：左邊 6 行（整條高度）；右邊 標題＋〔中文〕、圖、說明、兩顆按鈕（固定在同一個地方，不移動，只發光）*/
.mwb{display:flex;width:100%;gap:18px;align-items:stretch;justify-content:center}.mwb.pt{flex-direction:column;gap:12px;align-items:center}
.mwh{display:flex;align-items:center;justify-content:center;gap:14px;white-space:nowrap}.mwh .ah{white-space:nowrap}
.mwh button{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:2px 14px;border-radius:16px;border:3px solid #59648C;background:#1A2140;color:#E4EAFF;font:900 22px/1.2 var(--zh)}.mwh button::before{content:"";width:40px;height:22px;border-radius:99px;background:#59648C radial-gradient(circle at 11px 50%,#fff 0,#fff 8px,transparent 9px)}
.mwh button.on{background:#0F4A36;border-color:#4CE08E;color:#fff}.mwh button.on::before{background:#22C77E radial-gradient(circle at 29px 50%,#fff 0,#fff 8px,transparent 9px)}
.mwl{flex:none;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:5px;--mwf:44px;--mwc:26px}
.mwr{position:relative;display:flex;align-items:center;box-sizing:border-box;border-radius:16px;border:2px dashed rgba(140,160,215,.26);padding:0 8px;transition:background .3s,border-color .3s}
.mwr.on{border-style:solid;border-color:rgba(140,160,215,.42);background:rgba(28,42,92,.42)}.mwr.now{border-color:#FFD54A;background:rgba(255,213,74,.12)}
.mwn{flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 19px/1 var(--en);color:#C9D3F0;background:#26356E;margin-right:8px}.mwr.now .mwn{background:#FFD54A;color:#2A1D00}
.mwe{flex:1 1 auto;min-width:0}.mwe .row{--fs:var(--mwf);justify-content:flex-start;position:relative;width:max-content}.mwe .w{padding-top:0;padding-bottom:0}.mwl:not(.zo) .row .zh{display:none}.mwe .row .zh{font-size:max(20px,.44em);line-height:1.12;margin-top:0;padding-top:0;border-top-width:2px}
/* 中文關、沒有注音：I’m 靠緊（兩個字是一個字的樣子）；開了中文、注音才留「我」「是」的位置 */
body.md0 .mwl:not(.zo) .w.bc{padding-right:0}body.md0 .mwl:not(.zo) .w.bc>.lt{padding-right:0;border-right:0;border-top-right-radius:0;border-bottom-right-radius:0}body.md0 .mwl:not(.zo) .w.ct{margin-left:calc(-1 * var(--gp))}body.md0 .mwl:not(.zo) .w.ct>.lt{border-left:0;border-top-left-radius:0;border-bottom-left-radius:0}
/* 〔🔍〕：後面緊接著 ’m ’s ’re 的字（I、Where、You…）放左上角 ➜ 手指點 ’s 才不會打開旁邊的〔🔍〕 */
.row .w.bz>.wpz{right:auto;left:0;transform:translate(-60%,-56%)}.mwe .wpz{width:26px;height:26px;min-width:26px;min-height:26px}
.mwnb{display:inline-block;max-width:100%}.mwr.on .mwn,.mwr.on .mwa{cursor:pointer}
/* 開了注音／KK／IPA：一次放大一行，其他行變成號碼 */
.mwl.fc{flex-direction:row;flex-wrap:wrap;gap:8px 10px}.mwl.fc .mwr{order:2;flex:0 0 auto;height:46px;padding:0 10px}.mwl.fc .mwr:not(.now) .mwe,.mwl.fc .mwr:not(.now) .mwa span,.mwl.nr .mwa span{display:none}.mwl.fc .mwr:not(.on){opacity:.45}.mwl.fc .mwr.on:not(.now){cursor:pointer}
.mwl.fc .mwr.now{order:1;flex:1 1 100%;height:auto}.mwl.fc .mwr .mwn{margin-right:6px}.mwe .tz{font-size:.38em!important}.mwb.pt.ptc .mwc2{flex-direction:column;gap:10px}.mwb.pt.ptc .mwk{flex:none;width:100%}
.mwa{flex:none;box-sizing:border-box;font:900 var(--mwc)/1.2 var(--zh);color:#FFE38A;white-space:nowrap;text-align:left;display:flex;align-items:center;gap:.3em}
.mwa span{line-height:1.14}.mwa.qq span{font-size:.9em}.mwa i{font-style:normal;flex:none;width:1.36em;height:1.36em;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.92em;color:#fff}
.mwa.no{color:#FFC4BC}.mwa.no i{background:#E5484D}.mwa.hf{color:#FFE38A}.mwa.hf i,.mwa.ok i{background:#1FA463}.mwa.ok{color:#8CF5B8}
.mwa.pop{animation:mwpo .5s cubic-bezier(.2,.8,.3,1.4)}@keyframes mwpo{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.12);opacity:1}100%{transform:none}}
.mwa.qq{animation:mwqq 1s ease-in-out infinite alternate}@keyframes mwqq{0%{opacity:.62}100%{opacity:1}}
/* 一塊一塊：in the bedroom 自己一個框、I’m 自己一個框 */
.mwf{position:absolute;box-sizing:border-box;border-radius:.24em;pointer-events:none;border:3px solid #8FE9D6;box-shadow:0 0 12px rgba(143,233,214,.45)}.mwf.gd{border-color:#FFD84D;box-shadow:0 0 12px rgba(255,216,77,.45)}.mwf.pop{animation:mwpo .5s cubic-bezier(.2,.8,.3,1.4)}
.mwd{position:absolute;box-sizing:border-box;border:3px dashed #FFD54A;border-radius:.16em;animation:mwqq .7s ease-in-out infinite alternate;pointer-events:none}
/* 右邊那一欄 */
.mwc2{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}.mwb.pt .mwc2{flex-direction:row;gap:16px}.mwk{display:flex;flex-direction:column;justify-content:center;gap:10px;width:100%}.mwb.pt .mwk{flex:1 1 0;min-width:0}
.mwk .shl{display:flex;flex-direction:column;justify-content:center;min-height:2.7em;font-size:clamp(23px,3.2vh,30px);line-height:1.35}.mwk .shl u{padding:0 .16em;margin:0 .04em}.mwq{display:flex;align-items:center;justify-content:center;gap:12px;width:100%}
.mwq button{flex:1 1 auto;min-height:66px;padding:4px 10px;border-radius:18px;font:900 clamp(21px,2.9vh,28px)/1.2 var(--zh);color:#fff;border:3px solid #6F86A6;background:#22324A;white-space:nowrap;opacity:.42;pointer-events:none;transition:opacity .25s}
.mwq.ask button{opacity:1;pointer-events:auto;animation:mwgl 1.1s ease-in-out infinite alternate}.mwq.ask .b0{border-color:#FF9A92;background:#5A2230}.mwq.ask .b1{border-color:#6FE3A1;background:#17513A}@keyframes mwgl{0%{box-shadow:0 0 0 rgba(255,213,74,0)}100%{box-shadow:0 0 18px rgba(255,213,74,.85)}}
.mwq button.hit0{opacity:1;border-color:#FF9A92;background:#8E2B34}.mwq button.hit1{opacity:1;border-color:#8CF5B8;background:#1E7A50}
/* 圖：三間臥室 ➜ 這一間 ➜ 裡面 ➜ 誰 ➜ 我 ➜ 我在臥室裡 */
.mwp{position:relative;flex:none;border-radius:20px;background:#0F1838;border:3px solid #33458A;overflow:hidden}
.mwp div,.mwp img{position:absolute;transition:left .6s ease,top .6s ease,width .6s ease,height .6s ease,opacity .45s ease}.mwp .mwi{overflow:hidden;border-radius:14px}.mwp .mwi img{left:0;top:0;width:100%;height:100%;object-fit:cover}
.mwp .ma{left:1.5%;top:1.5%;width:47.5%;height:47.5%}.mwp .mb{left:51%;top:1.5%;width:47.5%;height:47.5%}.mwp .mc{left:26%;top:51%;width:48%;height:47.5%}
.mwp .mi{left:43.7%;top:42.2%;width:23.4%;opacity:0}.mwp .mq,.mwp .mo{width:23.4%;opacity:0}.mwp .mq{left:43.7%;top:42.2%}.mwp .mo{left:2.5%;top:36%}
.mwp:not([data-s="1"]) .ma,.mwp:not([data-s="1"]) .mb{opacity:0}.mwp:not([data-s="1"]) .mc{left:0;top:0;width:100%;height:100%;border-radius:0}
.mwp[data-s="2"][data-a="1"] .mc{left:30%;top:15%;width:67%;height:67%;border-radius:14px;box-shadow:0 0 0 4px #FFD54A}.mwp[data-s="2"][data-a="1"] .mq{left:59.3%;top:43.3%;width:15.7%;opacity:1}.mwp[data-s="2"][data-a="1"] .mo{left:7%;top:43.3%;width:15.7%;opacity:1}
.mwp[data-s="3"] .mc{box-shadow:inset 0 0 0 7px #8FE9D6}.mwp[data-s="3"][data-a="1"] .mq{opacity:1}
.mwp[data-s="4"] .mc{opacity:0}.mwp[data-s="4"] .mi{left:33%;top:5%;width:34%;opacity:1}.mwp[data-s="5"] .mi,.mwp[data-s="6"] .mi{opacity:1}
.mwp .mz{left:50%;top:50%;transform:translate(-50%,-50%);font:900 var(--mzf,26px)/1.2 var(--zh);color:#fff;background:rgba(10,18,52,.88);border:3px solid #FFD54A;border-radius:999px;padding:.1em .6em;white-space:nowrap;opacity:0;transition:opacity .35s ease}
.mwp[data-a="1"] .mz{opacity:1}.mwp .mz2{display:none}.mwp[data-s="2"] .mz{left:67%;top:27%}.mwp[data-s="2"] .mz2{display:block;left:20.5%;top:27%}.mwp[data-s="3"] .mz{left:55%;top:31%}.mwp[data-s="4"] .mz{left:50%;top:88%}.mwp[data-s="5"] .mz,.mwp[data-s="6"] .mz{left:50%;top:14%;border-color:#4CE08E;color:#B8FFD6}
.mwp.nt div,.mwp.nt img{transition:none}
/* 按了按鈕、唸到標點：稍微放大、稍微發光，再變回來 */
.row .w .glw,.szt .glw{animation:glw 2.3s ease-in-out both}@keyframes glw{0%,100%{transform:none;filter:none}16%,80%{transform:scale(1.17);filter:drop-shadow(0 0 .06em #FFF6B8) drop-shadow(0 0 .2em #FFC400)}}
.row .w .glc,.szt .glc{animation:glc 2.3s ease-in-out both;transform-origin:50% 80%;border-radius:.12em}@keyframes glc{0%,100%{transform:none;background:rgba(255,240,77,0);box-shadow:none}16%,80%{transform:scale(1.36);background:#FFF04D;box-shadow:0 0 0 .05em #fff,0 0 .34em .08em #FFC400}}
.w .c1.glc{z-index:3;color:#14181F!important}
.row .w .glp,.szt .glp{animation:glp 1.5s cubic-bezier(.3,1.3,.5,1) both;transform-origin:50% 78%;position:relative;z-index:4}@keyframes glp{0%,100%{transform:none;filter:none}26%,72%{transform:scale(var(--gpk,1.75));filter:drop-shadow(0 0 .08em #FFF6B8) drop-shadow(0 0 .26em #FFC400)}}
.row .w .glq,.szt .glq{animation:glq 1.2s cubic-bezier(.3,1.3,.5,1) both;transform-origin:50% 60%;position:relative;z-index:4}@keyframes glq{0%,100%{transform:none;filter:none}28%,72%{transform:scale(1.5);filter:drop-shadow(0 0 .08em #FFF6B8) drop-shadow(0 0 .26em #FFC400)}}
/* 標點緊貼著最後一個字母 ➜ 只往右邊放大，才不會蓋住前面的字母、前面的中文 */
.row .w.pu .glp,.szt .glp{transform-origin:0 78%}.row .w.pu .glq,.szt .glq{transform-origin:0 60%}
.w.pop1 .lt{animation:spp .6s cubic-bezier(.2,.8,.3,1.5)}@keyframes spp{0%{transform:scale(.3)}60%{transform:scale(1.28)}100%{transform:none}}
.w.hit .lt{animation:sht .8s ease-in-out 2}@keyframes sht{50%{transform:scale(1.1);filter:drop-shadow(0 0 .16em #FFE27A)}}
.w .c1{position:relative;display:inline-block}
/* 空一格：先大大的（淡藍斜線 ＝ 空的），再變成小小淡淡的記號 */
.sgb{position:absolute;z-index:2;pointer-events:none;box-sizing:border-box;border:.035em solid rgba(143,230,255,.72);border-top:0;border-radius:0 0 .05em .05em;transition:top .35s,height .35s,opacity .35s}
.sgb.big{min-height:0;margin:0;padding:0;border:0;border-radius:.09em;background:#9BEBFF;background:repeating-linear-gradient(45deg,#8FE6FF 0,#8FE6FF 7px,#CFF6FF 7px,#CFF6FF 14px);box-shadow:0 0 0 .03em #fff,0 0 .3em rgba(143,230,255,.95);animation:sgi .42s cubic-bezier(.2,.8,.3,1.5)}@keyframes sgi{0%{transform:scale(.1,.5);opacity:0}100%{transform:none;opacity:1}}
.sgb.off{opacity:0}
.sgf{position:absolute;z-index:5;pointer-events:none;font-size:.62em;line-height:1;filter:drop-shadow(0 .05em .08em rgba(0,0,0,.6))}
/* 每一頁英文句子下面的按鈕：在控制按鈕的最上面一排，每一頁位置一樣、大小一樣（不跟著卡片縮小） */
.ctl .skc{flex:1 0 100%;display:flex;gap:clamp(6px,.9vw,16px);flex-wrap:wrap;justify-content:center;font:900 clamp(21px,min(3vh,2.16vw),32px)/1.3 var(--zh);margin-bottom:4px}
.ctl .skc button{display:inline-flex;align-items:center;gap:.3em;min-height:46px;padding:.14em .52em .2em;border-radius:999px;background:#25326B;border:3px solid #6C80CF;color:#E6ECFF;font:inherit;white-space:nowrap;cursor:pointer;box-shadow:0 5px 0 #121A3F;transition:background .2s,border-color .2s,color .2s}
.ctl .skc button:active{transform:translateY(4px);box-shadow:0 1px 0 #121A3F}
.ctl .skc button::before{content:"";width:.8em;height:.8em;border-radius:.2em;border:3px solid currentColor;flex:none;box-sizing:border-box}
.ctl .skc button.on{background:#0E4A31;border-color:#2EE59D;color:#fff;box-shadow:0 5px 0 #062A1A}.ctl .skc button.on::before{content:"✔";border:0;color:#2EE59D;width:.8em;height:auto;line-height:1.2;display:flex;justify-content:center}/* 打勾以後一樣寬：按鈕不會被擠到下一排 */
.ctl .skc button.hot{background:#FFE13A;border-color:#fff;color:#14181F;box-shadow:0 5px 0 #B98A00,0 0 22px rgba(255,225,58,.8)}.ctl .skc button.hot::before{color:#14181F}
.ctl .skc button:disabled{opacity:.34;cursor:default;box-shadow:none}
.ctl .skc button b{font-family:var(--en);font-weight:700}
/*〔標點提示〕開關 */
.ctl .skc button.pts{background:#1A2140;border-color:#59648C;color:#C9D3F0;border-radius:16px}.ctl .skc button.pts::before{content:"";width:1.7em;height:.94em;border-radius:999px;border:0;background:#59648C radial-gradient(circle at .47em 50%,#fff 0,#fff .34em,transparent .37em)}
.ctl .skc button.pts.on{background:#5A3300;border-color:#FF9F2E;color:#fff;box-shadow:0 5px 0 #2E1900,0 0 18px rgba(255,159,46,.6)}.ctl .skc button.pts.on::before{content:"";width:1.7em;height:.94em;font-size:1em;background:#FF9F2E radial-gradient(circle at 1.23em 50%,#fff 0,#fff .34em,transparent .37em)}
.sfly{position:fixed;z-index:70;pointer-events:none;font-family:var(--zh);font-weight:900;color:#14213F;background:#FFE08A;border-radius:.2em;padding:.04em .22em;line-height:1.16;white-space:nowrap;box-shadow:0 0 24px rgba(255,213,74,.9)}
/* 「嗎」的魔法 */
.mas{height:clamp(46px,8.4vh,96px);flex:none}.mab{align-self:center}.mab .row{--fs:clamp(52px,11.4vh,138px)}
.malk{position:absolute;left:0;top:0;pointer-events:none;overflow:visible;transition:opacity .35s}.malk.off{opacity:0}.malk path{fill:none;stroke:#FF9F2E;stroke-width:7;stroke-linecap:round}.malk .ah2{fill:#FF9F2E;stroke:none}
.mabt{font:900 clamp(28px,4.2vh,44px)/1.3 var(--zh);color:#2A1500;background:linear-gradient(#FFC46B,#FF9F2E);border:4px solid #fff;border-radius:22px;padding:.16em 1em .22em;box-shadow:0 7px 0 #8A4B00,0 0 26px rgba(255,159,46,.65);cursor:pointer;transition:opacity .3s,filter .3s}
.mabt:active{transform:translateY(5px);box-shadow:0 2px 0 #8A4B00}.mabt:disabled{opacity:.4;filter:grayscale(.5);box-shadow:0 7px 0 #4A3A20;cursor:default}
.mabt.rdy{animation:mabt 1.1s ease-in-out infinite alternate}@keyframes mabt{to{box-shadow:0 7px 0 #8A4B00,0 0 44px 8px rgba(255,178,74,.95)}}
.fxd{position:fixed;z-index:72;pointer-events:none;border-radius:50%;background:radial-gradient(circle,#fff 0,#FFE0A8 34%,rgba(255,159,46,.85) 58%,rgba(255,159,46,0) 72%)}
.fxr{position:fixed;z-index:71;pointer-events:none;border-radius:50%;border:6px solid #FFC46B;box-shadow:0 0 18px #FF9F2E}
.c1[data-o]{-webkit-text-fill-color:transparent}.c1[data-o]::after{content:attr(data-o);position:absolute;left:0;top:0;-webkit-text-fill-color:currentColor}
.c1.chg{animation:chg .7s cubic-bezier(.2,.8,.3,1.4)}@keyframes chg{0%{transform:scale(.6)}45%{transform:scale(1.7)}100%{transform:none}}
/* ══ 2026-12-26 老師訊息 51 ══ */
/* 會變成 ’ 的字母（am 的 a、are 的 a、is 的 i）＝ 紅色；有底色的字用深紅，深藍底用亮紅 */
.rv{color:#C00000}em.rv{font-style:normal}.w .c1.rv{display:inline}
.kk .w.k-f .rv,.row:not(.kk) .w:not([class*=" be"]) .rv,.shl u.uf .rv,.shl u.uf em.rv{color:#FF5C5C}.shl u.ur{color:#D01010;min-width:.9em;display:inline-block;text-align:center}.w .c1.rv.glc{color:#C00000!important}
.qbox em.rv{color:#D01818}.qbox .qq em.rv,.qbox .dlg em.rv,.qbox .spks em.rv{color:#FF5C5C}.qbox .opts em.rv{color:#FF7070}.w3 .row .w .lt.kwok .gp>b{color:#14181F}.ryb .row .w .rv,.w3 .row .w .lt.kwok .rv{color:#C4001A!important}.ryb .row .w .lt.kwok .rv{color:#D90018!important;text-shadow:.045em 0 #fff,-.045em 0 #fff,0 .045em #fff,0 -.045em #fff,.032em .032em #fff,-.032em .032em #fff,.032em -.032em #fff,-.032em -.032em #fff!important}
.w.h-pink{background:rgba(195,160,255,.2);box-shadow:inset 0 0 0 4px #B98CFF}.w.h-mag{background:rgba(255,120,120,.18);box-shadow:inset 0 0 0 4px #FF7A7A}
.cap .c-pink{color:#C9A9FF}.cap .c-mag{color:#FF9A9A}
/* 左上角〔📑 目次〕放大（老師）*/
#ani .atop .tb{min-height:clamp(64px,9vh,92px);font-size:clamp(26px,3.6vh,38px);border-radius:20px;padding:4px 20px}
#ani .atop .tb.toc{font-size:clamp(30px,4.6vh,48px);padding:4px 30px;border-width:5px;color:#2A1C00;background:linear-gradient(#FFE58A,#F5B829);border-color:#fff;box-shadow:0 6px 0 #9A6A00,0 0 22px rgba(255,213,74,.5)}
#ani .atop .tb.toc:active{transform:translateY(4px);box-shadow:0 2px 0 #9A6A00}
/* 直的平板：上面放不下，主題名字先收起來（目次、第幾頁、注音按鈕最重要）；橫的 ＝ 一行，太長就用 … */
#aSec{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#pg{white-space:nowrap;font-size:clamp(20px,2.8vh,28px)}@media(orientation:portrait){#aSec{visibility:hidden}}
/* 目次的號碼 ＝ 金色小方塊（「3　4 個縮寫」以前看起來像 34）*/
.tocg button b{display:inline-flex;align-items:center;justify-content:center;min-width:1.6em;height:1.5em;padding:0 .3em;margin-right:.45em;border-radius:.4em;background:#FFD54A;color:#2A1C00}
/* 快速複習 */
.qkv .gp.v:not(.qm)>b,.qkv .gp.nm>b,.qkv .qv{color:#FF4747;font-style:normal}.qkv .k-f .gp.v>b{color:#FF4747}.qkv .w[class*=" k-"]:not(.k-f) .gp.v:not(.qm)>b,.qkv .w[class*=" k-"]:not(.k-f) .gp.nm>b,.qkv .w[class*=" k-"]:not(.k-f) .qv,.qkv .w[class*=" h-"] .gp.v:not(.qm)>b,.qkv .w[class*=" h-"] .gp.nm>b{color:#C00000}
.big.b5{background:linear-gradient(#FFC58A,#FF8A2B);color:#3A1700;box-shadow:0 8px 0 #A84C00}
.ctl .qkbt{background:linear-gradient(#FFB56B,#F07A1E);color:#2E1200;border-color:#FFE0C0;font-weight:900}.ctl .qkbt.on{background:#3A3010;color:#FFE38A;border-color:var(--gold)}
.qke{position:fixed;left:0;top:0;right:0;bottom:0;z-index:66;display:flex;align-items:center;justify-content:center;background:rgba(5,8,28,.82)}.qkb{display:flex;flex-direction:column;align-items:center;gap:6px;width:min(92%,700px);background:linear-gradient(#22306E,#141C44);border:5px solid var(--gold);border-radius:32px;padding:3vh 20px 3.4vh}.qkb>b{font:900 clamp(38px,6.6vh,72px)/1.3 var(--zh);color:var(--gold)}
/* 房間：一間一頁，先看大照片 */
.rmb{position:relative;width:100%;max-width:1500px}.rmp{position:absolute;left:var(--l1,50%);top:var(--t1,0);height:var(--p1,44%);transform:translateX(-50%);opacity:0;border-radius:22px;overflow:hidden;border:5px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.55);transition:height .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1),left .55s cubic-bezier(.4,0,.2,1),opacity .4s}
.rmb.sd .rmw{left:auto;right:0;width:var(--rw);top:0;height:100%!important;align-items:center;padding:0}.rmp.in{opacity:1}.rmp.rmL{left:50%;top:var(--t2,0);height:var(--p2,100%);z-index:4}.rmL .rmz{font-size:calc(var(--p2,400px)*.165)}.rmp img{display:block;height:100%;width:auto;-webkit-user-drag:none}
.rmz{position:absolute;left:0;top:0;font:900 40px/1.2 var(--zh);font-size:calc(var(--p1,240px)*.165);transition:font-size .55s;color:#14213F;background:#FFE13A;border-radius:0 0 18px 0;padding:.04em .5em .08em}
.rmw .w.spk>.lt{filter:drop-shadow(0 0 .04em #FFE98A)}.rmw{position:absolute;left:0;right:0;bottom:0;height:55%;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px}.rmw .row .w.in{opacity:1}.rmw.two .gp.gsp>b{width:.72em}
.rmw .rgl{position:absolute;transform:translate(-50%,-112%);font:900 clamp(24px,3.8vh,40px)/1.2 var(--zh);color:#04384A;background:#9BEBFF;border-radius:12px;padding:0 .5em .06em;white-space:nowrap}
.rmh{margin-top:4px}
/* 整句縮寫 */
.ser.cutb{gap:clamp(12px,1.6vw,28px);align-items:stretch;margin:auto 0}.cutg{display:flex;flex-direction:column;align-items:flex-start;gap:2vh;background:#141E4A;border:3px solid #33458A;border-radius:26px;position:relative;padding:1.4vh clamp(12px,1.6vw,30px) 1.6vh clamp(4px,.6vw,12px)}.cutb .serow{font-size:clamp(42px,8vh,100px)}.cutg.wt,.cutg.dm{opacity:0}.cutg{transition:opacity .3s}@media(orientation:landscape){.ser.cutb{flex-direction:row}.cutb .serow{font-size:clamp(48px,min(11.5vh,6.2vw),128px)}}
.cutf{position:fixed;z-index:73;pointer-events:none;font-family:var(--en);font-weight:700;line-height:1.12;color:#FF3B3B;text-shadow:0 0 .12em #fff,0 0 .4em #FF5C5C}
/* 先問、再回答 */
.qar.askb{gap:clamp(84px,15vh,180px)}.qar.askb .row{--fs:clamp(46px,9.4vh,118px)}.asklk .ln{stroke-width:7;fill:none;stroke-linecap:round}.asklk .ah2{stroke:none}
/* 換家人練習 */
.fam{display:grid;grid-template-columns:repeat(4,auto);gap:10px 14px;justify-content:center;opacity:.35;transition:opacity .3s}.fam.rdy{opacity:1}
.qarw.fm2 .row{--fs:clamp(44px,8vh,104px)}.fmb{display:flex;align-items:baseline;justify-content:center;gap:.4em;min-height:66px;min-width:clamp(180px,20vw,330px);padding:2px 14px 8px;border-radius:18px;border:4px solid transparent;color:#14181F;box-shadow:0 5px 0 rgba(4,8,30,.6);font-size:clamp(32px,4.7vh,50px)}
.fmb b{font-family:var(--en)}.fmb i{font:900 .72em/1.2 var(--zh);font-style:normal}.fmb.he,.hsb .he{background:#7FC8FF}.fmb.she,.hsb .she{background:#FF9A9A}.fmb.on{border-color:#fff;box-shadow:0 0 0 4px #FFD54A,0 5px 0 4px rgba(4,8,30,.6)}.fmb.dn::after{content:"✔";color:#0B5E2C;font-weight:900}
.fam.rdy .fmb.nxt{animation:fmn 1s ease-in-out infinite alternate}@keyframes fmn{to{box-shadow:0 5px 0 rgba(4,8,30,.6),0 0 22px 6px rgba(255,255,255,.85)}}
.hsb{display:flex;align-items:center;justify-content:center;gap:clamp(14px,2.4vw,34px);font:900 clamp(26px,3.8vh,40px)/1.2 var(--zh);color:#FFE38A}
.hsb button{display:flex;align-items:baseline;gap:.3em;min-height:clamp(98px,12.8vh,130px);align-items:center;min-width:clamp(150px,18vw,280px);justify-content:center;border:5px solid #fff;border-radius:24px;color:#14181F;box-shadow:0 7px 0 rgba(4,8,30,.7);font-size:clamp(44px,7.4vh,80px)}.hsb button b{font-family:var(--en)}.hsb button i{font:900 .55em/1 var(--zh);font-style:normal}
.hsb button:active{transform:translateY(5px)}.hsb button.no{animation:hno .45s;opacity:.55}@keyframes hno{25%{transform:translateX(-14px)}75%{transform:translateX(14px)}}.hsb button.ok{border-color:#2EE59D;box-shadow:0 0 0 5px #2EE59D,0 0 30px #2EE59D}
@media(orientation:portrait){.fam{grid-template-columns:repeat(2,auto)}}
/* 橫的平板比較矮，整頁會縮小 ➜ 家人按鈕、He／She 先做高一點，縮小以後手指還是好按 */
@media(orientation:landscape) and (max-height:830px){.shl{font-size:35px}.shl.rmh{font-size:30px}.fmb{min-height:82px}.hsb button{min-height:112px}}
/* 🔒 按鈕小一點、字大一點（老師 2026-12-28）：橫的畫面，下面的按鈕一律排成一排（barFit 自動縮到放得下，手指還是好按） */
@media(orientation:landscape){#ani .ctl{gap:8px;margin-top:4px}#ani .ctl button{min-height:50px;padding:2px 13px;border-radius:14px}#ani .ctl .skc{margin-bottom:2px}#ani .ctl .skc button{min-height:44px}}
/* iPad（寬 1024、1080）：左右留白小一點，兩排按鈕才各自排得進一排（以前〔▶ 下一個〕自己掉到第三排）*/@media(orientation:landscape) and (max-width:1130px) and (min-height:641px){#ani .ctl,#ani .ctl .skc{gap:6px}#ani .ctl button{padding:2px 7px}}
/* 手指點中文、英文 ＝ 點到誰就是誰（沒有這一行，瀏覽器會自己跳去選旁邊的小放大鏡）*/.szt:active,.szt:active b,.zk:active,.row .w:active,.row .w:active .zh{-webkit-tap-highlight-color:transparent;outline-color:transparent}
.fitm *{transform:none!important;transition:none!important;animation:none!important}.fitm>.ser.cutb{margin:0!important}
/* 🔒 矮的畫面（老師 2026-12-28 截圖：「字太小，按鈕較大」）：老師的電腦放大 175%，網頁只剩大約 1080×466 ➜ 按鈕全部縮成一排、上面一條變矮，空出來的地方全部給字。平板橫放比 640 高，不受影響 */
@media(orientation:landscape) and (max-height:640px){
#ani{padding-top:4px;padding-bottom:4px}
#ani .atop{gap:6px;font-size:17px;flex-wrap:nowrap}#ani #pg{font-size:17px}
#ani .atop .tb{min-height:38px;font-size:19px;padding:0 10px;border-width:2px;border-radius:11px}
#ani .atop .tb.toc{font-size:19px;padding:0 14px;border-width:3px;box-shadow:0 3px 0 #9A6A00}
#ani .mdsw{border-width:2px;border-radius:11px}#ani .mdsw button{min-height:34px;min-width:44px;font-size:16px;padding:0 10px}
#ani .card{padding:0}
#ani .ctl{gap:6px;margin-top:2px;flex-wrap:wrap}
#ani .ctl button{min-height:38px;font-size:16px;padding:0 10px;border-width:2px;border-radius:11px}
#ani .ctl .skc{font-size:16px;gap:6px;margin-bottom:0}
#ani .ctl .skc button{min-height:32px;font-size:1em;padding:0 .6em .06em;border-width:2px;box-shadow:0 2px 0 #121A3F}
#ani .ctl .skc button.pts,#ani .ctl .skc button.evbt{border-radius:11px}
/* 字旁邊的小放大鏡縮小一點，不可以蓋到上一行的中文 */.wpz{width:22px!important;height:22px!important;min-width:22px!important;min-height:22px!important}
#ani .ah{font-size:20px}.shl,.shl.rmh{font-size:26px}.qarw.fm2+.shl{font-size:28px}.fmb{min-height:54px;padding:0 14px 2px;align-items:center}.fam{gap:8px 12px}.hsb button{min-height:80px;border-width:4px}
/* 首頁：按鈕兩個兩個一排，一個畫面看得完 */
#lobby.on{flex-direction:row;flex-wrap:wrap;justify-content:center;align-content:flex-start;padding:6px 16px}#lobby>*{flex:0 0 auto}#lobby>.home{position:absolute;left:12px;top:8px;min-height:40px;font-size:17px}
#lobby>.lt0,#lobby>.ls0,#lobby>.ls1,#lobby>.note{flex:1 0 100%;max-width:none}#lobby .lt0{font-size:34px;margin:4px 0 0}#lobby .ls0{font-size:23px;margin:0}#lobby .ls1{font-size:19px;margin:0 0 2px}#lobby .note{font-size:16px;margin:0}
#lobby .big{width:calc(50% - 20px);max-width:520px;min-height:82px;margin:7px 10px 9px;font-size:27px;padding:4px 14px 6px;box-shadow:0 5px 0 rgba(4,8,30,.75)}#lobby .big small{font-size:18px}
.toch .tt{font-size:26px}.toch .big{min-height:44px!important;font-size:19px;padding:2px 16px}.toch .home{min-height:42px;font-size:17px}.tocg button{min-height:56px}
}
/* 教室大螢幕：版面用寬一點 */
@media(min-width:1500px){#ani .card{max-width:1560px}#ani .atop{max-width:1560px}#lobby .big{width:min(92%,980px);max-width:none;font-size:44px;padding:12px 20px 16px}#lobby .big small{font-size:27px}}
#lobby .big small{font-size:clamp(19px,2.5vh,27px)}
/* 單字圖卡 */
.cds{display:grid;gap:clamp(10px,1.4vw,18px);justify-content:center;width:100%;max-width:1150px}
.cdc{position:relative;background:linear-gradient(#1B2550,#121A3A);border:4px solid #4C5FA8;border-radius:24px;padding:10px 6px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;opacity:0;transform:scale(.8);transition:.35s}
.cdc.in{opacity:1;transform:none}.cdc.now{border-color:var(--gold);box-shadow:0 0 26px rgba(255,213,74,.55)}
.cdc svg{width:min(100%,38vh);max-height:21vh;height:auto;border-radius:14px;display:block}.cdc .row{--fs:clamp(40px,8.4vh,96px)}
.cds.sm{display:flex;flex-wrap:wrap;gap:14px}.cds.sm .cdc{width:calc((100% - (var(--n) - 1)*14px)/var(--n) - 1px);padding:8px 6px 6px;gap:2px}.cds.sm .cdc svg{max-height:15vh}.cds.sm .cdc .row{--fs:clamp(44px,8.4vh,96px)}.cds.sm .cdc .cdt{font-size:clamp(24px,3.2vh,34px)}
.cdc .cdt{font:900 clamp(20px,2.6vh,28px)/1.3 var(--zh);color:#14213F;background:#FFE08A;border-radius:12px;padding:0 .6em;white-space:nowrap}
.cch{position:relative;font:900 clamp(90px,19vh,190px)/1.1 var(--zh);color:#fff}.cch i{position:absolute;left:0;top:0;font-style:normal;clip-path:inset(0 56% 0 0);-webkit-clip-path:inset(0 56% 0 0)}
/* 問答少一句 */
.qar{display:flex;flex-direction:column;gap:2.2vh;align-items:flex-start;align-self:center}.qar .rw{align-items:flex-start}.qar .sp{margin-top:.1em}
.qarw .row{--fs:clamp(44px,9.4vh,112px)}
.kk .w.lit{background:rgba(255,226,122,.3);border-radius:.2em}.w.lit .lt{filter:drop-shadow(0 0 .14em #FFE27A)}
.qazq{font:900 clamp(30px,4.8vh,52px)/1.3 var(--zh);color:#14213F;background:#FFE08A;border-radius:18px;padding:.04em .6em;opacity:0;transform:scale(.8);transition:.35s}.qazq.in{opacity:1;transform:none}
/* 直述句 ⇄ 問句 */
.flz .szt>b{font-size:calc(var(--szk,1)*clamp(40px,min(7.6vh,8vw),84px))}.sz.flz{padding-bottom:.2em}
.flb{display:flex;flex-direction:column;align-items:flex-start;gap:1.6vh;align-self:center}.flb .row{--fs:clamp(48px,10.6vh,130px)}.flb .sm{opacity:0;transition:opacity .4s}.flb .sm.in{opacity:1}
/* 4 個標點 */
.pus{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(10px,1.4vw,18px);width:100%;max-width:1500px}
.puc{display:flex;align-items:center;gap:clamp(8px,1.2vw,18px);background:linear-gradient(#1B2550,#121A3A);border:4px solid #4C5FA8;border-radius:24px;padding:12px;min-width:0;opacity:0;transform:scale(.85);transition:.35s}
.puc.in{opacity:1;transform:none}.puc.now{border-color:var(--gold);box-shadow:0 0 26px rgba(255,213,74,.55)}
.pum{flex:none;width:clamp(92px,13vh,136px);text-align:center}.pum b{display:flex;align-items:center;justify-content:center;width:clamp(76px,11vh,116px);height:clamp(76px,11vh,116px);margin:0 auto;border-radius:22px;background:#fff;color:#C62828;font:700 clamp(84px,13vh,140px)/1 var(--en)}
.pum b.qm{font-size:clamp(58px,8.6vh,94px);background:#FAFF2B;color:#14181F}.pum b i{font-style:normal;display:block}.pum b.lo i{transform:translateY(-.2em)}.pum b.hi i{transform:translateY(.24em)}
.pum span{display:block;font:900 clamp(24px,3.2vh,34px)/1.3 var(--zh);color:#FFE38A;margin-top:4px}
.put{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px}.put .row{--fs:clamp(40px,8.4vh,96px)}.put em{font:900 clamp(20px,2.7vh,28px)/1.3 var(--zh);color:#CFE3FF;font-style:normal;text-align:center;opacity:0;transition:opacity .3s}.put em.on{opacity:1}
.w .pmk{animation:spp .7s cubic-bezier(.2,.8,.3,1.5)}.w .gp.apo.pmk b{color:#FF4D4D!important}.w .pmk b{color:#FF8A80!important;text-shadow:0 0 .2em rgba(255,120,110,.9)}.kk .w.k-q .pmk b{color:#14181F!important;text-shadow:none}.w .pmh{visibility:hidden}
@media(orientation:portrait){.pus{grid-template-columns:1fr;max-width:760px}}
/* 檢查 */
.ckr{display:flex;flex-direction:column;gap:1.4vh;align-items:flex-start;align-self:center}.ckr .row{--fs:clamp(44px,9vh,110px)}
/* 三國表 */
.pron.k3{width:100%;max-width:1160px}.pron.k3 .pw,.pron.k3 .be{font-size:clamp(40px,min(8.4vh,8vw),104px)!important}
/* 三行問答：第一行和第二行中間留給箭頭 */
.rows.r3k .row{--fs:clamp(42px,7.4vh,92px)}.rows.r3k>.rw:first-child{margin-bottom:clamp(26px,4.4vh,52px)}
/* 排字卡：標點那一張放大 */
#pool .pz,#ordl .pz{font-size:1.7em;line-height:.7;color:#C62828;min-width:84px;font-weight:700}
/* 題目：中文大字 */
.qzq{font:900 clamp(38px,6.6vh,66px)/1.3 var(--zh);color:#FFE38A;text-align:center;letter-spacing:.02em}
/* 25 題：字放大（老師視力不佳、教室後面也要看得到）*/
.qbox{max-width:1240px;padding:clamp(14px,2.2vh,26px);gap:clamp(10px,1.8vh,20px)}.gtop{max-width:1240px}
.qbox .qask{font-size:clamp(24px,3.4vh,36px)}.qbox .qq{font-size:clamp(44px,7.4vh,84px)}
.qbox .opts button{font-size:clamp(34px,5.8vh,64px);min-height:clamp(92px,13vh,150px)}.qbox .opts button.pic svg{max-width:min(100%,38vh)}
.qbox .dlg{max-width:1000px}.qbox .dlg div{font-size:clamp(36px,5.8vh,64px)}.qbox .dlg b{width:clamp(56px,7.6vh,84px);height:clamp(56px,7.6vh,84px);font-size:clamp(28px,4vh,44px)}
.qbox .pool button,.qbox .ordl button{font-size:clamp(34px,5.8vh,60px);min-height:clamp(76px,11vh,118px)}.qbox .ordl{min-height:clamp(96px,14vh,150px);align-items:center}
.qbox .okb{font-size:clamp(28px,3.8vh,40px);min-height:clamp(70px,9vh,96px)}.qbox .lis{font-size:clamp(30px,4vh,42px)}
.opts.o3{grid-template-columns:repeat(3,minmax(0,1fr))}.qbox .opts.o3 button{font-size:clamp(34px,min(5.8vh,5.8vw),64px);padding:8px 6px}.qbox .typw{width:min(100%,1040px)}.qbox .typw input{box-sizing:border-box;min-width:0;max-width:100%;flex:1 1 100%;font-size:clamp(38px,min(6.4vh,6vw),66px);min-height:clamp(84px,12vh,130px)}.qbox .typh{font-size:clamp(22px,2.8vh,30px)}
.qbox .spks{font-size:clamp(46px,8vh,90px)}.qbox .spkz{font-size:clamp(28px,4vh,44px)}
.fbi{width:min(100%,1240px)}.fbi .row{--fs:clamp(40px,7.6vh,92px)}.fbi .eqrw{font-size:clamp(40px,7.6vh,92px)}.fbi .az{font-size:clamp(28px,4.4vh,48px)}.fbi .fbmy{font-size:clamp(26px,3.6vh,38px)}.fbi .fbw{font-size:clamp(22px,3vh,32px)}
/* 答錯頁（老師 2026-12-25 訊息 14 第 1 點）：你的答案 ＝ 小、暗、紅色 ✖；正確答案 ＝ 整塊亮黃底、最大、✔ */
.fbk.bad .fbh{display:none}.fbi .fbmy{display:flex;align-items:center;justify-content:center;gap:.6em;flex-wrap:wrap;background:rgba(0,0,0,.32);border-radius:14px;padding:.2em .8em .24em;color:#FFC9C9;max-width:100%}
.fbmy .myl{font:900 .92em/1.5 var(--zh);background:#E5213F;color:#fff;border-radius:999px;padding:0 .7em;white-space:nowrap}
.ryb{display:flex;flex-direction:column;align-items:center;gap:8px;max-width:100%;background:#FFE13A;border:6px solid #fff;border-radius:28px;padding:10px clamp(14px,2.4vw,34px) 14px;box-shadow:0 0 34px rgba(255,225,58,.6)}
.ryl{display:flex;align-items:center;gap:.35em;font:900 clamp(30px,4.4vh,44px)/1.2 var(--zh);color:#0B3D1C}.ryl i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:1.24em;height:1.24em;border-radius:50%;background:#0C8A40;color:#fff;font-size:.86em}
.ryb .qpic{margin:0}.ryb .qpic svg{border-radius:14px;box-shadow:0 0 0 4px #fff}
.ryb .gp>b,body.md0 .ryb .gp>b{color:#14213F;text-shadow:none}.ryb .gp.v>b{color:#C4161C}.ryb .gp.dg>b{color:#0B5E9E}.ryb .gp.x>b,body.md0 .ryb .gp.x>b{color:rgba(20,33,63,.45)}.ryb .gp.apo>b,body.md0 .ryb .gp.apo>b,.ryb .gp.dk>b,body.md0 .ryb .gp.dk>b{color:#C00000}
.ryb .w .zh{color:#4A2F00;border-color:rgba(74,47,0,.35)}.ryb .eqg{color:#7A4B00}
.ryb .w.h-gold{background:#FFF9DF;box-shadow:inset 0 0 0 4px #D98200}.ryb .w.h-pink{background:#F6F0FF;box-shadow:inset 0 0 0 4px #7A3FE0}.ryb .w.h-blue{background:#EFF8FF;box-shadow:inset 0 0 0 4px #1C7ED6}.ryb .w.h-mag{background:#FFF0F0;box-shadow:inset 0 0 0 4px #E0353F}
.ryb .w.spk .lt{filter:none}.ryb .w.spk{background:#fff;box-shadow:inset 0 0 0 4px #FF7A00}
.ryb .kwok.kwself{background:#0C8A40!important;color:#fff!important;box-shadow:0 0 0 .07em #fff,0 0 .5em rgba(12,138,64,.95)!important}.ryb .kwok .gp>b,body.md0 .ryb .kwok .gp>b{color:#fff!important}.ryb .kwok .gp.x>b,body.md0 .ryb .kwok .gp.x>b{color:rgba(255,255,255,.62)!important}.ryb .lt.ordk{outline-color:#0C8A40;box-shadow:0 0 0 .05em #fff}
@media(orientation:landscape) and (max-height:640px){
/* 25 題的題目頁：上面一條變矮、小圖示那一排不放，圖和〔再聽一次〕放同一排，題目和選項放大 */
.gtop{font-size:19px;gap:8px;max-width:1400px}.gtop .sc{font-size:25px}.gtop .fire{font-size:19px}.gtop .tbar{height:12px}.gtop .mdsw button{min-height:34px;padding:0 9px;font-size:16px}.trail{display:none}
.qbox{max-width:1400px;padding:6px 16px 8px;gap:6px 18px;border-radius:18px;margin-top:4px;flex-direction:row;flex-wrap:wrap;justify-content:center;align-content:flex-start}.qbox>*{flex:1 0 100%}.qbox>.qpic,.qbox>.lis,.qbox>.okb,.qbox>.lwch{flex:0 0 auto}
.qbox .qask{font-size:22px}.qzq{font-size:46px;line-height:1.2}.qbox .qq{font-size:54px;line-height:1.2}.qbox .qpic svg{width:176px}.qbox .lis{min-height:50px;padding:2px 20px;border-radius:14px;font-size:24px}
.qbox .opts{gap:8px 12px}.qbox .opts button,.qbox .opts.o3 button{min-height:68px;padding:3px 10px;border-radius:14px;box-shadow:0 4px 0 #0F1838;font-size:40px}.qbox .opts button.pic svg{max-width:164px}
.qbox .dlg{gap:4px}.qbox .dlg div{font-size:40px;gap:10px}.qbox .dlg b{width:46px;height:46px;font-size:25px}
.qbox .pool{gap:8px}.qbox .pool button,.qbox .ordl button{min-height:60px;min-width:64px;padding:2px 14px;border-radius:14px;font-size:40px}.qbox .ordl{min-height:76px;padding:4px 8px}
.qbox .rndt{display:none}.qbox .hww{margin:0;width:100%;max-width:none}.qbox .hwsr{gap:4px 12px}.qbox .hwpad{margin:2px auto}.qbox .hww .ap{min-height:36px;padding-top:0;padding-bottom:0}.qbox .hwb{margin:3px 0}.qbox .hwb button{min-height:44px;padding-top:0;padding-bottom:0}.qbox .hww .typh{font-size:16px;line-height:1.3}
.qbox .okb{min-height:48px;font-size:24px;padding:2px 26px;border-radius:14px}.qbox .typw{margin:2px auto}.qbox .typw input{min-height:70px;font-size:46px;border-radius:14px}.qbox .typh{font-size:19px;margin:0}.qbox .spks{font-size:50px;line-height:1.2}.qbox .spks.hn{font-size:44px;margin-bottom:4px;line-height:1.25}.qbox .spkz{font-size:23px;margin:0}
/* 25 題的答對頁、答錯頁：左邊 ＝ 大大的正確答案，右邊 ＝ 你的答案、中文、說明、按鈕（以前一直往下疊 ➜ 全部被縮小）*/
.fbk{padding:4px}.fbi{width:100%;max-width:1400px;padding:8px 16px;border-width:3px;border-radius:20px;display:grid;grid-template-columns:minmax(0,1.62fr) minmax(0,1fr);grid-template-rows:1fr repeat(7,auto) 1fr;gap:0 16px;align-items:center;justify-items:center}
.fbi::before{content:"";grid-column:2;grid-row:1}.fbi>*{grid-column:2;margin:4px 0!important;max-width:100%}.fbi>.ryb{grid-column:1;grid-row:1/-1;justify-self:stretch;margin:0!important;border-width:4px;border-radius:20px;padding:6px 14px 8px;gap:4px;box-shadow:0 0 20px rgba(255,225,58,.5)}
.fbi .row{--fs:58px}.fbi .eqrw{font-size:58px}.fbi .ryb .row .zh{font-size:max(20px,.36em)}.fbi .az{font-size:25px;line-height:1.3;text-align:center}.fbi .fbh{font-size:32px}.fbi .fbmy{font-size:21px}.fbi .fbw{font-size:18px;padding:5px 12px;border-radius:12px}.fbi .fbgo{min-height:48px;font-size:22px;padding:2px 20px;border-radius:14px}.fbi .fbrp{gap:8px}
.ryl{font-size:26px}.ryb .qpic svg{width:206px;height:auto}.fbi .w3 .row{--fs:34px}
}
.qtag{font:900 clamp(20px,2.6vh,28px)/1.3 var(--zh);color:#14213F;background:#FFE08A;border-radius:999px;padding:.08em .9em}
/* 聽、說、讀、寫（老師 2026-12-25 訊息 15：25 題 [聽 說 讀 寫]）：每一站開頭大字、上面一直看得到現在是哪一站、最後四個成績 */
.sk4{position:fixed;left:0;top:0;right:0;bottom:0;z-index:64;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5vh;background:radial-gradient(90% 90% at 50% 40%,#24509F,#0A1236)}
.sk4 .skb{display:flex;align-items:center;gap:.24em;font:900 clamp(130px,min(30vh,30vw),300px)/1.1 var(--zh);color:#fff;animation:sk4p .5s cubic-bezier(.2,.8,.3,1.35)}.sk4 .skb i{font-style:normal;font-size:.72em}
@keyframes sk4p{0%{transform:scale(.4);opacity:0}100%{transform:none;opacity:1}}
.sk4 .stp{display:flex;align-items:center;gap:clamp(8px,1.6vw,22px)}.sk4 .stp span{display:flex;align-items:center;gap:.3em;font:900 clamp(28px,min(5vh,4.6vw),54px)/1.3 var(--zh);color:#9FB0DA;border:4px solid #4C5FA8;border-radius:999px;padding:.12em .7em;white-space:nowrap}
.sk4 .stp span.on{color:#14213F;background:#FFE13A;border-color:#fff}.sk4 .stp span.ok{color:#fff;border-color:#2EE59D;background:#0E4A31}
#gno .skt{display:inline-block;font:900 clamp(22px,3vh,30px)/1.4 var(--zh);color:#14213F;background:#FFE13A;border-radius:999px;padding:0 .6em;margin-right:.4em}
.r4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,1.4vw,18px);width:min(100%,1100px);margin:1.4vh auto}
.r4 div{display:flex;flex-direction:column;align-items:center;gap:.5vh;background:linear-gradient(#1B2550,#121A3A);border:4px solid #4C5FA8;border-radius:24px;padding:1.2vh 8px 1.4vh}
.r4 b{font:900 clamp(30px,min(5.2vh,5vw),54px)/1.3 var(--zh);color:#fff;white-space:nowrap}.r4 u{text-decoration:none;font:900 clamp(28px,min(4.8vh,4.6vw),50px)/1.2 var(--en);color:#FFE13A;white-space:nowrap}
.r4 s{display:block;width:86%;height:18px;border-radius:9px;background:rgba(255,255,255,.16);overflow:hidden;text-decoration:none}.r4 s i{display:block;height:100%;border-radius:9px;width:0;transition:width 1s .3s;background:#FFB45C}.r4 .hi{border-color:#2EE59D}.r4 .hi s i{background:#2EE59D}.r4 .mid{border-color:#FFD54A}.r4 .mid s i{background:#FFD54A}
.r4 em{font:900 clamp(20px,min(2.8vh,2.8vw),28px)/1.3 var(--zh);font-style:normal;color:#CFE3FF;white-space:nowrap}
.qbox .spks.hn{letter-spacing:.06em;color:#FFE38A;margin-bottom:1.6vh;font-size:clamp(36px,min(7vh,6.6vw),78px);line-height:1.4}.spks.e0{display:none}.spkw .hnb{font-size:clamp(28px,3.8vh,40px)}
/* 🎨 一次只亮一個字、最後只留 2 個重點（老師 2026-12-27 訊息 92 第 19 點）；body.hu1 ＝〔🎨 全部顏色：關〕（預設）*/
body.hu1 #card .kk .w>.lt,body.hu1 #card .szt>b{transition:background .22s,transform .16s ease-out,filter .16s ease-out}
body.hu1 #card .kk .w.k-gold:not(.hue)>.lt,body.hu1 #card .kk .w.k-pink:not(.hue)>.lt,body.hu1 #card .kk .w.k-blue:not(.hue)>.lt,body.hu1 #card .kk .w.k-mag:not(.hue)>.lt,body.hu1 #card .kk .w.k-green:not(.hue)>.lt,body.hu1 #card .kk .w.k-q:not(.hue)>.lt,body.hu1 #card .kk .w.k-v:not(.hue)>.lt{background:#fff}
body.hu1 #card .kk .w.k-gold:not(.hue) .zh,body.hu1 #card .kk .w.k-pink:not(.hue) .zh,body.hu1 #card .kk .w.k-blue:not(.hue) .zh,body.hu1 #card .kk .w.k-mag:not(.hue) .zh,body.hu1 #card .kk .w.k-green:not(.hue) .zh,body.hu1 #card .kk .w.k-q:not(.hue) .zh,body.hu1 #card .kk .w.k-v:not(.hue) .zh{color:#E6ECFF}
body.hu1 #card .szt:not(.hue):not(.now):not(.c-n)>b{background:#fff}
body.hu1 #card .kk .w.hq.hue>.lt{background:#FF9F2E}
/* 📊 研究證據的按鈕 */
.ctl .skc .ptx{font-style:normal}.ctl .skc .pty{font-style:normal}@media(max-width:1100px){.ctl .skc .pty{display:none}}@media(max-width:1250px){.ctl .skc .ptx{display:none}.ctl .skc{gap:clamp(5px,.7vw,16px)}}
#card .ah .evbt{display:inline-flex;align-items:center;min-height:48px;margin-left:20px;padding:0 18px;border-radius:16px;background:#0F4A5A;border:3px solid #4FD2F2;color:#fff;font:900 clamp(20px,2.8vh,28px)/1.2 var(--zh);cursor:pointer;white-space:nowrap;vertical-align:middle}#card .ah .evbt.on{background:#FFE13A;border-color:#fff;color:#14181F}
.ctl .skc button.evbt{background:#0F4A5A;border-color:#4FD2F2;color:#fff;border-radius:16px;box-shadow:0 5px 0 #062A35}.ctl .skc button.evbt::before{display:none}.ctl .skc button.evbt.on{background:#FFE13A;border-color:#fff;color:#14181F}
/* ⭐ 平常最常說 */
.bst{display:flex;align-items:center;justify-content:center;gap:4px 34px;flex-wrap:wrap;margin:8px auto 0;padding:4px 22px 8px;border-radius:22px;border:3px solid #FFD54A;background:rgba(255,213,74,.1);opacity:0;transition:opacity .4s;width:max-content;max-width:100%;box-sizing:border-box}.bst.in{opacity:1}.bst>b{font:900 clamp(24px,3.4vh,36px)/1.2 var(--zh);color:#FFE38A;white-space:nowrap}.bst .row{--fs:clamp(32px,5.2vh,58px);width:max-content}
`;
/* 只有四年級要用的：還要加什麼字（add）、研究證據（ev）*/
const cssx = `
/* 還要加什麼字？（add，四年級第 32～34 頁）*/
.nwb{display:flex;flex-direction:column;align-items:center;gap:7px;width:100%;--nww:360px;--nwf:26px}.nwp{display:flex;justify-content:center;gap:20px}
.nwb.ls{display:grid;grid-template-columns:auto auto;grid-template-areas:"p q" "r r";gap:8px 24px;align-items:center;justify-content:center}.nwb.ls .nwp{grid-area:p}.nwb.ls .nwqb{grid-area:q}.nwb.ls .nwr{grid-area:r}.nwqb{width:100%;display:flex;flex-direction:column;gap:12px}
.nwb.ls .nws{min-height:3.9em;display:flex;align-items:center;justify-content:center;text-align:center;font-size:clamp(23px,3.4vh,40px)}.nwb:not(.ls) .nws{font-size:clamp(24px,3.5vw,38px)}.nwb:not(.ls) .nwh{font-size:clamp(21px,2.5vh,30px)}.nwb:not(.ls) .nwz{font-size:clamp(22px,2.7vh,32px)}.nwb.ls .nwo{display:grid;grid-template-columns:1fr 1fr;gap:12px}.nwb.ls .nwop{padding:2px 6px 6px;min-width:0;font-size:clamp(28px,min(4.8vh,2.8vw),52px)}
.nwc{width:var(--nww);opacity:0;transform:translateY(12px);transition:opacity .4s,transform .4s;text-align:center}.nwc.in{opacity:1;transform:none}
.nwh{font:900 clamp(21px,3.1vh,30px)/1.3 var(--zh);color:#CFE0FF;white-space:nowrap}.nwR .nwh{color:#FFE38A}
.nwi{position:relative;height:calc(var(--nww)/1.5);box-sizing:border-box;border-radius:18px;overflow:hidden;border:4px solid #7F9BFF;background:#0E183A;transition:border-color .4s,box-shadow .4s}.nwi img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
.nwi b{position:absolute;transform:translate(-50%,-50%);font:900 var(--nwf)/1.2 var(--zh);color:#fff;background:rgba(10,18,52,.88);border:3px solid #FFD54A;border-radius:999px;padding:.08em .55em;white-space:nowrap}
.nwR .nwi{border-color:#FFB24D}.nwc.ok .nwi{border-color:#37E09A;box-shadow:0 0 18px rgba(55,224,154,.55)}
.nwz{font:900 clamp(23px,3.4vh,34px)/1.35 var(--zh);color:#fff;white-space:nowrap}.nwR .nwz{color:#FFD0B8}.nwR.ok .nwz{color:#A9FFD3}.nwR.ok .nwz::after{content:" ✔"}
.nwr{display:flex;justify-content:center;width:100%}.nwr .row{width:max-content;opacity:0;transition:opacity .3s}.nwr .row.nwin{opacity:1}
.nwo{display:flex;gap:10px 16px;flex-wrap:wrap;justify-content:center;visibility:hidden;min-height:70px}.nwo.on{visibility:visible}
.nwop .rv{color:#FF8A8A}.nwop{min-height:66px;min-width:104px;padding:2px 20px 8px;border-radius:18px;border:4px solid #7C93FF;background:#22325F;color:#fff;font:700 clamp(30px,min(4.8vh,4.5vw),48px)/1.25 var(--en);cursor:pointer;opacity:.55;pointer-events:none;white-space:nowrap}
.nwo.ask .nwop{opacity:1;pointer-events:auto;animation:mwgl 1.1s ease-in-out infinite alternate}.nwo.ask .nwop.no{opacity:.32;pointer-events:none;border-color:#FF8A8A;animation:nwsh .5s}@keyframes nwsh{0%,100%{transform:none}25%{transform:translateX(-9px)}75%{transform:translateX(9px)}}.nwop.ok{opacity:1;background:#17513A;border-color:#37E09A}
.mwf.nwf{border-width:4px;border-radius:16px}
/* 📊 研究證據（一幕一句話）*/
.evxo{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;background:#0B1437;display:flex;flex-direction:column;color:#fff;font-family:var(--zh)}
.evh{flex:none;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 16px;background:#131F52}.evh b{font:900 clamp(24px,3.6vh,40px)/1.25 var(--zh);color:#FFE38A}
.evc button,.evh button{flex:none;min-height:52px;padding:2px 18px;border-radius:16px;font:900 clamp(20px,2.8vh,30px)/1.2 var(--zh);background:#25326B;border:3px solid #6C80CF;color:#fff;cursor:pointer;white-space:nowrap}.evc button:disabled{opacity:.35}.evc button.on{background:#FFE13A;color:#14181F;border-color:#fff}.evh button{background:#7A2230;border-color:#FF9A92}
.evs{flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden}.evf{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;width:max-content;max-width:calc(100vw - 20px)}
.evt{flex:none;text-align:center;font:900 clamp(28px,4.7vh,54px)/1.35 var(--zh);color:#fff;padding:2px 18px 4px}.evt em{font-style:normal;color:#FFE13A}.evt u{text-decoration:none;font-family:var(--en);font-weight:700;background:#fff;color:#14181F;border-radius:.2em;padding:0 .2em}
.evb{flex:none;height:8px;background:#22306A;margin:6px 5vw}.evb i{display:block;height:100%;background:#FFD54A;width:0}.evc{flex:none;display:flex;justify-content:center;gap:8px 12px;flex-wrap:wrap;padding:6px 8px}.evd{flex:none;display:flex;justify-content:center;gap:10px;padding:4px 0 10px}.evd i{width:14px;height:14px;border-radius:50%;background:#33458A}.evd i.on{background:#FFD54A}.evd i.ok{background:#37E09A}
.evf [data-at]{opacity:0;transform:translateY(14px) scale(.96);transition:opacity .45s,transform .45s}.evf [data-at].on{opacity:1;transform:none}.evf .evw i[data-at],.evf .ev100 i[data-at],.evf .evn[data-at]{opacity:1;transform:none}
.evl{display:flex;align-items:center;justify-content:center;gap:12px 30px;flex-wrap:wrap}.evk{background:#17235C;border:4px solid #4B5FA8;border-radius:22px;padding:12px 26px;text-align:center}.evk.gd{border-color:#37E09A;background:#123F38}.evk .row{width:max-content;margin:0 auto}.evf .row{--fs:clamp(34px,6vh,64px)}.evk small{display:block;font:900 clamp(21px,3vh,30px)/1.3 var(--zh);color:#CFE0FF;margin-top:4px}
.evr{display:grid;grid-template-columns:max-content auto;gap:12px 18px;align-items:center;justify-items:start}.evr .row{--fs:clamp(28px,4.4vh,46px);justify-self:end;width:max-content}.evw{width:min(52vw,760px);height:clamp(34px,5vh,54px);background:#1B2759;border-radius:12px;position:relative}.evw i{display:block;height:100%;width:0;min-width:6px;border-radius:12px;transition:width 1.1s cubic-bezier(.2,.7,.2,1);background:#37E09A}.evw.lo i{background:#FF9A9A}.evw b{position:absolute;right:12px;top:50%;transform:translateY(-50%);font:900 clamp(24px,3.6vh,38px)/1 var(--zh);color:#fff}
.evf .evw b[data-at],.evf .evw b[data-at].on{transform:translateY(-50%)}
@media(orientation:portrait){.evr{grid-template-columns:auto;gap:4px 0}.evr .row{justify-self:start;margin-top:12px}.evw{width:min(88vw,760px)}.evc{flex-wrap:nowrap;gap:6px}.evc button{padding:2px 9px;font-size:clamp(20px,2.85vw,30px)}}
.evbig{font:900 clamp(56px,11vh,130px)/1.1 var(--en);color:#FFE13A}.evbig small{font:900 .36em/1.2 var(--zh);color:#fff;margin-left:.25em}.evic{font-size:clamp(50px,10vh,110px);line-height:1.1}
.ev100{display:grid;grid-template-columns:repeat(20,1fr);gap:6px;width:min(88vw,1000px)}.ev100 i{height:clamp(24px,4.6vh,44px);border-radius:8px;background:#2B7F62;box-sizing:border-box;transition:background .3s,border-color .3s}.ev100 i.m.on{background:transparent;border:4px dashed #FF8A8A}
.evp{display:grid;grid-template-columns:repeat(9,1fr);gap:8px 14px;font-size:clamp(30px,min(6.4vh,6.4vw),64px);line-height:1.1}
.evme{position:relative;width:min(80vw,900px);height:clamp(150px,27vh,260px)}.evme .t{position:absolute;left:0;right:0;top:52%;height:18px;border-radius:9px;background:#33458A}.evme .t i{display:block;height:100%;width:0;border-radius:9px;background:#37E09A;transition:width 1.4s cubic-bezier(.2,.7,.2,1);opacity:1!important;transform:none!important}.evme s{position:absolute;top:calc(52% + 26px);transform:translateX(-50%);text-decoration:none;text-align:center;font:900 clamp(21px,3vh,30px)/1.25 var(--zh);color:#CFE0FF;white-space:nowrap}.evme s::before{content:"";position:absolute;left:50%;top:-34px;width:4px;height:30px;background:#fff;opacity:.7}.evme b{position:absolute;top:0;font:900 clamp(30px,5vh,54px)/1.15 var(--zh);color:#FFE13A;white-space:nowrap}.evme [data-at].pt{transform:translateX(-50%)}
.evsr{max-width:min(94vw,1200px);text-align:left;display:flex;flex-direction:column;gap:14px;font:700 clamp(21px,2.9vh,30px)/1.45 var(--zh)}.evsr div{background:#17235C;border-radius:16px;padding:10px 20px}.evsr a{color:#9BEBFF;word-break:break-all;font-family:var(--en);font-weight:400}.evsr p{margin:0;color:#CFE0FF}.evsr h3{margin:0;font:900 clamp(26px,3.8vh,42px)/1.3 var(--zh);color:#FFE38A;text-align:center}
/* 🔒 矮的畫面（老師的電腦 1080×466）第二段：意思完整嗎？／還要加什麼字？／研究證據動畫 —— 按鈕變矮，字放大（要放在最後面，才蓋得過上面的大小）*/
@media(orientation:landscape) and (max-height:640px){
#card .ah .evbt{min-height:42px;margin-left:12px;padding:0 12px;border-width:2px;border-radius:12px;font-size:18px}
.mwh{gap:10px}.mwh button{min-height:36px;padding:0 10px;border-width:2px;border-radius:12px;font-size:18px;gap:6px}
.mwb.pt .mwk{gap:6px}.mwb.pt .mwk .shl{min-height:1.4em;font-size:23px}.mwb.pt{gap:8px}.mwb.pt .mwq button{min-height:46px}
.mwl.fc{gap:6px 10px}.mwl.fc .mwr{height:38px}.mwe .tz{font-size:.42em!important}
.nwb.ls{gap:4px 24px}.nwb.ls .nws{min-height:2.5em;font-size:24px;line-height:1.25}.nwqb{gap:5px}.nwb.ls .nwo{gap:7px 10px;min-height:0}.nwb.ls .nwop{min-height:52px;padding:0 6px 3px;border-width:3px;border-radius:14px;font-size:33px}.nwh{font-size:20px;line-height:1.2}.nwz{font-size:21px;line-height:1.25}.nwi{border-width:3px;border-radius:13px}
.evh{padding:3px 12px}.evh b{font-size:21px}.evc{padding:3px 8px;gap:6px 10px}.evc button,.evh button{min-height:38px;padding:0 14px;border-width:2px;border-radius:12px;font-size:17px}
.evb{height:5px;margin:3px 5vw}.evd{gap:8px;padding:1px 0 5px}.evd i{width:10px;height:10px}.evt{font-size:30px;line-height:1.3;padding:0 14px}
.evsr{max-width:1040px;gap:6px;font-size:19px;line-height:1.36}.evsr div{padding:5px 16px;border-radius:12px}.evsr h3{font-size:22px}.evk{padding:8px 18px}.evf{gap:10px}.evf .evr .row .zh{font-size:16px}.nwb .nws span{text-wrap:balance}
}
`;
/* 網頁上跑的程式 ＝ lesson/_sent_rt.js */
const RTJ = f => require('fs').readFileSync(require('path').join(__dirname, f), 'utf8'), RT = RTJ('_sent_rt.js'), js = RT.replace('/*@@MOD@@*/', '');
/* mod(['_sent_add.js','_sent_ev.js']) ＝ 多放這幾種（放在同一個範圍裡面）*/
const mod = L => RT.replace('/*@@MOD@@*/', () => L.map(RTJ).join('\n'));
/* 題庫檢查：題數夠兩回、選項不重複、選項和對話沒有中文、整句題一定有標點 */
function check(Q, QUOTA) {
  const err = [], ZH = /[\u4e00-\u9fff]/;
  Object.keys(QUOTA).forEach(k => { if (!Q[k] || Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 題目太少：' + (Q[k] || []).length + '（要 ' + QUOTA[k] * 2 + '）'); });
  Object.keys(Q).forEach(k => Q[k].forEach((q, i) => { const w = '題型 ' + k + ' 第 ' + (i + 1) + ' 題 ';
    if (new Set(q.o || []).size !== (q.o || []).length) err.push(w + '選項重複：' + JSON.stringify(q.o));
    if (q.o && !q.pics && q.o.some(o => ZH.test(o))) err.push(w + '選項有中文：' + JSON.stringify(q.o));
    if ([q.q, ...(q.dlg || []).map(d => d[1])].some(x => x && ZH.test(x))) err.push(w + '英文題目裡有中文');
    [q.typ, q.hws, q.spk, q.lis, q.ord && q.ord.join(' ').replace(/ ([.?!,])/g, '$1')].forEach(s => { if (s && !/[.?!]$/.test(s)) err.push(w + '句子沒有標點：' + s); if (s && !/^[A-Z]/.test(s)) err.push(w + '句子第一個字母沒有大寫：' + s); });
    if (q.spz && (!q.o || q.o[0] !== q.spk || !q.foil || q.foil.length < 2 || q.foil.indexOf(q.spk) >= 0)) err.push(w + '自己說的題：第一個選項要是答案，還要兩句對照');
    if (q.ord && q.extra && q.extra.some(x => q.ord.indexOf(x) >= 0)) err.push(w + '多的字卡跟答案一樣：' + q.extra.join(' ')); if (!q.fz || !q.ft) err.push(w + '沒有答錯頁'); }));
  if (err.length) { console.error(err.join('\n')); process.exit(1); }
}
/* 自己說的題（N、O）：對照句 ＝ 這一課別的句子，挑 8 句「長度差不多、用的字不一樣」的 ➜ 亂說、說成別句就過不了；只差一個字的不當對照（電腦分不出來，不可以冤枉學生）
 * q.foil 先寫的一定放（例：問 Are you …? 的另一種回答）。2026-12-25 用假學生聲音量過，數字寫在 g3sent/CLAUDE.md */
function foils(Q) {
  const W = t => t.toLowerCase().replace(/’/g, "'").replace(/[^a-z' ]/g, '').split(' ').map(w => w.replace(/^i'm$/, 'i')), LT = /^(is|am|are|in|the|a|do|have|you|i|he|she|he's|she's)$/, all = [];
  Object.keys(Q).forEach(k => Q[k].forEach(q => q.ft.forEach(r => { if (!all.some(x => x === r.en) && !r.v) all.push(r.en); })));
  ['N', 'O'].forEach(k => (Q[k] || []).forEach((q, qi) => { const A = W(q.spk), ov = t => W(t).filter(w => A.indexOf(w) >= 0).length / Math.max(W(t).length, A.length), key = t => W(t).filter(w => !LT.test(w)).join(' ');
    const L = all.filter(t => t !== q.spk && q.foil.indexOf(t) < 0 && ov(t) <= .4).map((t, i) => [Math.abs(W(t).length - A.length) + ((i * 7 + qi * 3) % 11) / 12, t]).sort((a, b) => a[0] - b[0]); const seen = q.foil.map(key);
    L.forEach(([, t]) => { if (q.foil.length < 8 && seen.indexOf(key(t)) < 0) { q.foil.push(t); seen.push(key(t)); } }); L.forEach(([, t]) => { if (q.foil.length < 8 && q.foil.indexOf(t) < 0) q.foil.push(t); }); }));
}
/* 網站已經做好的語音檔先抄過來（檔名 ＝ 文字的雜湊，一樣的句子不重做；沒用到的 audio_pack 會自己拿掉）*/
function borrow(dir, from) {
  const fs = require('fs'), path = require('path'), to = path.join(dir, 'audio'); fs.mkdirSync(to, { recursive: true });
  from.forEach(d => { const s = path.join(__dirname, '..', d, 'audio'); if (fs.existsSync(s)) fs.readdirSync(s).filter(f => /\.mp3$/.test(f)).forEach(f => { const t = path.join(to, f); if (!fs.existsSync(t)) fs.copyFileSync(path.join(s, f), t); }); });
}
/* 手寫、錄音的程式放進網頁（跟 g3l3 基本 6 主題一樣）*/
function finish(dir) {
  const fs = require('fs'), path = require('path'), f = path.join(dir, 'index.html'), HW = require('../g3mid/_hw.js').js, REC = fs.readFileSync(path.join(__dirname, '..', 'review2', '_rec.js'), 'utf8');
  let h = fs.readFileSync(f, 'utf8'); h = h.replace('</body></html>', () => '<script>' + HW + '\nwindow.HW=HW;</script>\n<script>' + REC + '</script>\n</body></html>'); fs.writeFileSync(f, h);
}
module.exports = { css, cssx, js, mod, check, borrow, finish, foils };
