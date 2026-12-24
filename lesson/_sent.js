/* lesson/_sent.js — 「看中文，寫英文句子」的頁型（2026-12-25 第一百五十次 第 8 點；g3sent、g4sent 用）
 * 用法：一課的 _build.js 呼叫 L.out({ …, css: 圖的CSS + SENT.css, js: SENT.js })，場景的 kind 就可以寫：
 *   build  中文 ➜ 英文，一次寫一個字：{zt:[[中文塊, 顏色],…], r:列, st:[步驟,…], sh:縮寫那一列, ck:[檢查,…]}
 *          步驟：{z:第幾塊, e:第幾個英文字, t:'提示'}＝那一塊飛下去變英文；{z, no:1}＝這一塊不用寫；{e, gap:1}＝中文沒有寫、英文一定要寫（虛線空格）
 *   pair   兩句並排：{l:{zt, r}, r2:{zt, r}, mk:[…]}；cards 單字圖卡：{it:[{p 圖, r 列, tag, ch:[字, 顏色]}], cols}
 *   qa     問答少一句，看線索補回來：{rows:[列,列], blank:0/1, cl:[{g:[第幾個字], f:[空的那一句的第幾個字], t:'提示'}]}
 *   flip   直述句 ⇄ 問句（變過去、再變回來）：{a, b, mv, hot, za, zb, ta, tb}（mv[i] ＝ 問句第 i 個字是直述句的第幾個字，-1 ＝ 新的字）
 *   pun    4 個標點：{it:[{m 標點, n 名字, r 例句, t 什麼時候, at:[第幾個字]／ap:1 撇號}]}
 *   chk    交卷前檢查：{rows, ck}
 * 🔒 畫面上只有正確的英文；「漏掉」一律用虛線空格表示（老師第七十七次：不要看錯句）。
 * 「是」的底色 ＝ 老師第一百四十六次第 5、6 點：am ’m 黃、is ’s 綠、are ’re 紅。底色 ＝「中文沒有寫，英文一定要寫」。 */
const css = `
.sz{display:flex;justify-content:center;gap:clamp(8px,1.4vw,18px);flex-wrap:nowrap;align-items:flex-start;padding-bottom:1.1em;font-size:clamp(22px,3vh,30px)}
.szt{position:relative;display:flex;flex-direction:column;align-items:center;opacity:0;transform:translateY(-16px);transition:opacity .35s,transform .35s,filter .35s}
.szt.in{opacity:1;transform:none}
.szt>b{display:block;white-space:nowrap;font:900 clamp(44px,min(9.4vh,9.4vw),104px)/1.16 var(--zh);color:#14213F;background:#fff;border-radius:.2em;padding:.04em .22em;box-shadow:0 .08em 0 #9DB0D4;transition:background .3s,color .3s,box-shadow .3s,transform .3s}
.szt.c-s1>b{background:#FFE08A}.szt.c-s2>b{background:#FFC4EE}.szt.c-s3>b{background:#BFE1FF}.szt.c-s4>b{background:#FFC0F2}.szt.c-q>b{background:#FFB45C}.szt.c-p>b{padding:.04em .12em;min-width:.7em;text-align:center}
.szt.now>b{transform:scale(1.12);box-shadow:0 0 0 .07em #FFD54A,0 0 .5em rgba(255,213,74,.85)}
.szt.used{opacity:.42}.szt.no{opacity:.3}
.szt>i{position:absolute;top:100%;margin-top:4px;font:900 clamp(20px,2.6vh,28px)/1.2 var(--zh);color:#FFE38A;white-space:nowrap;opacity:0;transition:opacity .3s}.szt.no{opacity:.5}.szt.no>i{opacity:1}.szt.no>b{background:#5B6788;color:#D5DDF0;box-shadow:none}
.shl{min-height:1.5em;font:900 clamp(26px,4vh,42px)/1.35 var(--zh);color:#FFE9A8;text-align:center;opacity:0;transition:opacity .25s}.shl.on{opacity:1}
.shl u,.prt u{text-decoration:none;font-family:var(--en);background:#fff;color:#14213F;border-radius:.2em;padding:0 .22em;margin:0 .1em}.shl u.b0,.prt u.b0{background:#FFC000;color:#1F1400}.shl u.b1,.prt u.b1{background:#92D050;color:#14260A}.shl u.b2,.prt u.b2{background:#FF9FA8;color:#3A0A10}
.ser{display:flex;flex-direction:column;align-items:flex-start;align-self:center;gap:1.6vh}
.ser .serow{display:flex;align-items:flex-start;gap:clamp(6px,1vw,14px);font-size:clamp(50px,11vh,132px)}.ser .serow .row{--fs:1em}
.ser .seq{flex:none;width:1.05em;text-align:center;font:900 .6em/1.867 var(--zh);margin-top:.067em;color:var(--gold);opacity:0;transition:opacity .3s}.ser .seq.in{opacity:1}
.se .w,.ser .w,.qar .w,.prp .w,.ckr .w{position:relative}
.w.gap{opacity:1!important;transform:none!important}.w.gap .lt{visibility:hidden}.w.gap .zh{visibility:hidden}
.w.gap::after{content:"?";position:absolute;left:0;right:0;top:.06em;height:1.06em;border:.05em dashed #FFD54A;border-radius:.18em;background:rgba(255,213,74,.12);color:#FFD54A;font:700 .86em/1.06em var(--en);text-align:center;animation:sgp .9s ease-in-out infinite alternate}@keyframes sgp{to{background:rgba(255,213,74,.34)}}
.w.gap.pu::after{left:-.1em;right:-.1em}
.w.be0 .lt,.w.be1 .lt,.w.be2 .lt,.w.add .lt{border-radius:.16em;padding:0 .1em}
.w.be0 .lt{background:#FFC000}.w.be1 .lt{background:#92D050}.w.be2 .lt{background:#FF9FA8}.w.add .lt{background:#DDF3FF}
body .w.be0 .gp>b,body .w.be1 .gp>b,body .w.be2 .gp>b,body .w.add .gp>b{color:#14181F!important}
body .w.be0 .gp.x>b,body .w.be1 .gp.x>b,body .w.be2 .gp.x>b,body .w.add .gp.x>b{color:rgba(20,24,31,.5)!important}
body .w.be0 .gp.apo>b,body .w.be1 .gp.apo>b,body .w.be2 .gp.apo>b,body .w.be0 .gp.dk>b,body .w.be1 .gp.dk>b,body .w.be2 .gp.dk>b{color:#C00000!important}
.w.pop1 .lt{animation:spp .6s cubic-bezier(.2,.8,.3,1.5)}@keyframes spp{0%{transform:scale(.3)}60%{transform:scale(1.28)}100%{transform:none}}
.w.hit .lt{animation:sht .8s ease-in-out 2}@keyframes sht{50%{transform:scale(1.1);filter:drop-shadow(0 0 .16em #FFE27A)}}
.w .c1{position:relative;display:inline-block}.w .c1.on{outline:.06em solid #FFD84A;outline-offset:.03em;border-radius:.1em;box-shadow:0 0 .3em #FFD84A}
.sgb{position:absolute;bottom:.06em;height:.13em;width:.36em;margin-left:-.18em;border-radius:.1em;background:#7CE0FF;box-shadow:0 0 .2em #7CE0FF;animation:sgp2 1s ease-in-out infinite alternate}@keyframes sgp2{to{opacity:.5}}
.skc{display:flex;gap:clamp(8px,1.2vw,16px);flex-wrap:wrap;justify-content:center;font:900 clamp(22px,3vh,32px)/1.3 var(--zh)}
.skc span{display:inline-flex;align-items:center;gap:.35em;padding:.18em .7em;border-radius:999px;background:#1B2550;border:3px solid #4C5FA8;color:#9FB0DA;transition:.3s;white-space:nowrap}
.skc span::before{content:"";width:.86em;height:.86em;border-radius:.2em;border:3px solid currentColor;flex:none}
.skc span.on{background:#0E4A31;border-color:#2EE59D;color:#fff}.skc span.on::before{content:"✔";border:0;color:#2EE59D;width:auto;height:auto;font-size:1.05em}
.skc span b{font-family:var(--en);font-weight:700}
.sfly{position:fixed;z-index:70;pointer-events:none;font-family:var(--zh);font-weight:900;color:#14213F;background:#FFE08A;border-radius:.2em;padding:.04em .22em;line-height:1.16;white-space:nowrap;box-shadow:0 0 24px rgba(255,213,74,.9)}
/* 兩句並排 */
.prs{display:flex;gap:clamp(12px,2vw,28px);width:100%;justify-content:center;align-items:stretch}
.prp{flex:1 1 0;min-width:0;background:linear-gradient(#1B2550,#121A3A);border:4px solid #4C5FA8;border-radius:26px;padding:1.6vh 10px;display:flex;flex-direction:column;align-items:center;gap:1.6vh;opacity:.25;transition:opacity .4s,border-color .4s}
.prp.in{opacity:1}.prp.q.in{border-color:#FFB45C}.prp .row{--fs:clamp(44px,9vh,110px)}
.prz{display:flex;gap:.12em;font:900 clamp(38px,6.6vh,70px)/1.25 var(--zh);color:#fff;white-space:nowrap}.prz span{display:inline-block;padding:0 .08em;border-radius:.16em;transition:.35s}
.prz .ma{background:#FFB45C;color:#3A1E00;opacity:0;transform:translateY(-1.2em) scale(1.5)}.prz .ma.in{opacity:1;transform:none}.prz .pd{color:#FFE38A}
.prt{font:900 clamp(22px,3vh,32px)/1.3 var(--zh);color:#FFE38A;opacity:0;transition:opacity .35s;text-align:center}.prt.on{opacity:1}
/* 教室大螢幕：版面用寬一點 */
@media(min-width:1500px){#ani .card{max-width:1560px}}
@media(orientation:portrait){.prs{flex-direction:column;align-items:center}.prp{width:100%;max-width:760px;flex:none}}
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
.w.lit .lt{filter:drop-shadow(0 0 .14em #FFE27A) brightness(1.25)}.w.lit{background:rgba(255,226,122,.2)}
.qazq{font:900 clamp(30px,4.8vh,52px)/1.3 var(--zh);color:#14213F;background:#FFE08A;border-radius:18px;padding:.04em .6em;opacity:0;transform:scale(.8);transition:.35s}.qazq.in{opacity:1;transform:none}
/* 直述句 ⇄ 問句 */
.flz{font:900 clamp(38px,6.6vh,70px)/1.3 var(--zh);color:#fff;min-height:1.3em;white-space:nowrap}.flz .ma{display:inline-block;background:#FFB45C;color:#3A1E00;border-radius:.16em;padding:0 .08em;margin:0 .06em;animation:spp .6s cubic-bezier(.2,.8,.3,1.5)}.flz .pd{color:#FFE38A}
.flb{display:flex;flex-direction:column;align-items:flex-start;gap:1.6vh;align-self:center}.flb .row{--fs:clamp(48px,10.6vh,130px)}.flb .sm{opacity:0;transition:opacity .4s}.flb .sm.in{opacity:1}
/* 4 個標點 */
.pus{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(10px,1.4vw,18px);width:100%;max-width:1500px}
.puc{display:flex;align-items:center;gap:clamp(8px,1.2vw,18px);background:linear-gradient(#1B2550,#121A3A);border:4px solid #4C5FA8;border-radius:24px;padding:12px;min-width:0;opacity:0;transform:scale(.85);transition:.35s}
.puc.in{opacity:1;transform:none}.puc.now{border-color:var(--gold);box-shadow:0 0 26px rgba(255,213,74,.55)}
.pum{flex:none;width:clamp(92px,13vh,136px);text-align:center}.pum b{display:flex;align-items:center;justify-content:center;width:clamp(76px,11vh,116px);height:clamp(76px,11vh,116px);margin:0 auto;border-radius:22px;background:#fff;color:#C62828;font:700 clamp(84px,13vh,140px)/1 var(--en)}
.pum b.qm{font-size:clamp(58px,8.6vh,94px)}.pum b i{font-style:normal;display:block}.pum b.lo i{transform:translateY(-.2em)}.pum b.hi i{transform:translateY(.24em)}
.pum span{display:block;font:900 clamp(24px,3.2vh,34px)/1.3 var(--zh);color:#FFE38A;margin-top:4px}
.put{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px}.put .row{--fs:clamp(40px,8.4vh,96px)}.put em{font:900 clamp(20px,2.7vh,28px)/1.3 var(--zh);color:#CFE3FF;font-style:normal;text-align:center;opacity:0;transition:opacity .3s}.put em.on{opacity:1}
.w .pmk{color:#FF8A80!important;text-shadow:0 0 .2em rgba(255,120,110,.9);display:inline-block;animation:spp .7s cubic-bezier(.2,.8,.3,1.5)}.w .pmh{visibility:hidden}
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
.ryb .w.h-gold{background:#FFF9DF;box-shadow:inset 0 0 0 4px #D98200}.ryb .w.h-pink{background:#FFF2FB;box-shadow:inset 0 0 0 4px #D6409F}.ryb .w.h-blue{background:#EFF8FF;box-shadow:inset 0 0 0 4px #1C7ED6}.ryb .w.h-mag{background:#FFF0FD;box-shadow:inset 0 0 0 4px #C026D3}
.ryb .w.spk .lt{filter:none}.ryb .w.spk{background:#fff;box-shadow:inset 0 0 0 4px #FF7A00}
.ryb .kwok.kwself{background:#0C8A40!important;color:#fff!important;box-shadow:0 0 0 .07em #fff,0 0 .5em rgba(12,138,64,.95)!important}.ryb .kwok .gp>b,body.md0 .ryb .kwok .gp>b{color:#fff!important}.ryb .kwok .gp.x>b,body.md0 .ryb .kwok .gp.x>b{color:rgba(255,255,255,.62)!important}.ryb .lt.ordk{outline-color:#0C8A40;box-shadow:0 0 0 .05em #fff}
.qtag{font:900 clamp(20px,2.6vh,28px)/1.3 var(--zh);color:#14213F;background:#FFE08A;border-radius:999px;padding:.08em .9em}
`;
const js = `
(function(){
var S=window.SENT={};
function el(t,c,h){var d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d}
function nogap(s){return String(s).replace(/([\\u3400-\\u9fff\\u3001-\\u303f\\uff01-\\uff20])\\s+(?=[\\u3400-\\u9fff\\u3001-\\u303f\\uff01-\\uff20])/g,'$1')}
/* 提示裡的〔am〕＝ 英文小方塊（am is are 用三國的顏色）*/
function tip(t){return esc(nogap(t)).replace(/\\[([^\\]]+)\\]/g,function(m,w){var k=w.toLowerCase().replace(/[’']/g,'');var c=k==='am'||k==='m'?' class="b0"':k==='is'||k==='s'?' class="b1"':k==='are'||k==='re'?' class="b2"':'';return '<u'+c+'>'+w+'</u>'})}
function beC(w){var k=String(w.getAttribute('data-w')||'').toLowerCase().replace(/[’']/g,'');return k==='am'||k==='m'?'be0':k==='is'||k==='s'?'be1':k==='are'||k==='re'?'be2':''}
function beAll(row){[].forEach.call(row.children,function(w){var c=beC(w);if(c)w.classList.add(c)})}
S.beAll=beAll;
function first(row){/* 第一個字的第一個字母包起來（檢查大寫用）*/var b=row.querySelector('.w:not(.pu) .gp b');if(!b)return null;var x=b.querySelector('.c1');if(x)return x;var t=b.textContent;b.innerHTML='<span class="c1">'+esc(t.charAt(0))+'</span>'+esc(t.slice(1));return b.querySelector('.c1')}
function gaps(row){row.style.position='relative';var ws=[].slice.call(row.children),out=[];ws.forEach(function(w,i){if(!i||w.classList.contains('pu')||w.classList.contains('ct'))return;var p=ws[i-1],g=el('i','sgb');g.style.left=((p.offsetLeft+p.offsetWidth+w.offsetLeft)/2)+'px';g.style.bottom='auto';var l=w.querySelector('.lt');g.style.top=(w.offsetTop+l.offsetTop+l.offsetHeight*.86)+'px';row.appendChild(g);out.push(g)});return out}
function hit(w){if(!w)return;w.classList.remove('hit');void w.offsetWidth;w.classList.add('hit')}
/* 一塊中文飛到英文的位置 */
function fly(from,to,done){[].forEach.call(document.querySelectorAll('.sfly'),function(x){if(x._d)x.remove()});if(A.fast||window.__L34FAST||!from||!to){T(done,60);return}
  var a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),f=el('div','sfly',from.innerHTML);f._d=0;var fs=a.height/1.24;f.style.fontSize=fs+'px';f.style.left=a.left+'px';f.style.top=a.top+'px';f.style.background=getComputedStyle(from).backgroundColor;$('#ani').appendChild(f);
  var dx=(b.left+b.width/2)-(a.left+a.width/2),dy=(b.top+b.height*.3)-(a.top+a.height/2),ms=720/(RATE<1?.75:1);
  if(f.animate)f.animate([{transform:'none'},{transform:'translate('+dx*.5+'px,'+(dy*.5-40)+'px) scale(1.15)',offset:.5},{transform:'translate('+dx+'px,'+dy+'px) scale(.8)',opacity:.9}],{duration:ms,easing:'ease-in-out',fill:'forwards'});
  setTimeout(function(){f._d=1;f.remove()},ms+20);T(done,700)}
function zts(zt){var b=el('div','sz');zt.forEach(function(x){var s=el('span','szt'+(x[1]?' c-'+x[1]:''));s.innerHTML='<b>'+esc(x[0])+'</b><i>'+esc(x[2]||'不用寫')+'</i>';b.appendChild(s)});return b}
function popAll(els,ms,n){var k=0;(function one(){if(k>=els.length){T(n,250);return}els[k++].classList.add('in');T(one,ms)})()}
function say1(w,n){/* 一個字落下來 ＝ 唸那個字 */var k=w.getAttribute('data-k');w.classList.add('in');w.classList.add('pop1');if(!k){T(n,350);return}var sp=k==='i'?'I':k;if(/^[’']/.test(w.getAttribute('data-w')||'')){T(n,350);return}readRow(sp,'',[w],function(){T(n,120)})}
/* 交卷前檢查：大寫、是、the／a、空一格、標點 */
var CKT={cap:'第一個字母大寫',be:'<b>am・is・are</b>',the:'<b>the・a</b>',sp:'空一格',end:'標點'};
function chips(ck){var d=el('div','skc');ck.forEach(function(k){var t=typeof k==='string'?CKT[k]:k[1];d.appendChild(el('span','',t))});return d}
function runCk(ck,box,rows,steps,ms){ck.forEach(function(k0,i){var k=typeof k0==='string'?k0:k0[0];steps.push(function(n){box.children[i].classList.add('on');rows.forEach(function(r){var W=[].slice.call(r.children).filter(function(x){return x.classList.contains('w')});
  if(k==='cap'){var f=first(r);if(f)f.classList.add('on')}
  if(k==='be')W.forEach(function(w){if(beC(w)){w.classList.add(beC(w));hit(w)}});
  if(k==='the')W.forEach(function(w){if(/^(the|a)$/i.test(w.getAttribute('data-w')||'')){w.classList.add('add');hit(w)}});
  if(k==='sp')gaps(r);
  if(k==='end')W.forEach(function(w){if(w.classList.contains('pu'))hit(w)})});T(n,ms||900)})})}
/* ── 中文 ➜ 英文，一次寫一個字 ── */
KIND.build=function(c,cd,steps,twice){var Z=zts(c.zt),H=el('div','shl'),box=el('div','ser'),R1=el('div','serow'),R2=null;cd.appendChild(Z);cd.appendChild(H);
  var row=rowEl(c.r);if(c.sh)R1.appendChild(el('span','seq',''));R1.appendChild(row);box.appendChild(R1);var row2=null;
  if(c.sh){R2=el('div','serow');R2.appendChild(el('span','seq','＝'));row2=rowEl(c.sh);R2.appendChild(row2);box.appendChild(R2)}cd.appendChild(box);
  var ck=c.ck||['cap','be','sp','end'],CB=chips(ck);cd.appendChild(CB);
  var mx=innerWidth-(c.sh?170:60);fitRow(row,mx);if(row2)fitRow(row2,mx);
  if(row2){/* 兩句第一個字母上下對齊、一樣大 */var z0=Math.min(parseFloat(row.style.zoom)||1,parseFloat(row2.style.zoom)||1);row.style.zoom=row2.style.zoom=z0<1?z0.toFixed(3):''}
  var zs=[].slice.call(Z.children),ws=[].slice.call(row.children);
  steps.push(function(n){popAll(zs,140,n)});
  c.st.forEach(function(s){steps.push(function(n){zs.forEach(function(x){x.classList.remove('now')});H.innerHTML=tip(s.t||'');H.classList.add('on');
    var zE=s.z!=null?zs[s.z]:null,wE=s.e!=null?ws[s.e]:null;if(zE)zE.classList.add('now');
    if(s.no){T(function(){zE.classList.remove('now');zE.classList.add('no');T(n,700)},700);return}
    if(s.gap){wE.classList.add('gap');T(function(){wE.classList.remove('gap');var b=beC(wE);wE.classList.add(b||'add');say1(wE,function(){T(n,350)})},s.w||1500);return}
    T(function(){if(!wE){T(n,500);return}fly(zE?zE.querySelector('b'):null,wE,function(){if(zE){zE.classList.remove('now');zE.classList.add('used')}var b=beC(wE);if(b)wE.classList.add(b);say1(wE,function(){T(n,250)})})},s.w||650)})});
  steps.push(function(n){H.classList.remove('on');zs.forEach(function(x){x.classList.remove('now');x.classList.remove('used')});/* 寫完：中文亮回來，上下對著看 */readRow(c.r.en,c.r.v,wordsOf(row),function(){T(n,350)})});
  runCk(ck,CB,[row],steps,850);
  if(row2)steps.push(function(n){R2.querySelector('.seq').classList.add('in');beAll(row2);var W=[].slice.call(row2.children);popAll(W,150,function(){readRow(c.sh.en,c.sh.v,wordsOf(row2),function(){H.innerHTML=tip(c.t2||'兩句都對：完整的句子 ＝ 縮寫的句子');H.classList.add('on');T(n,500)})})});
  c.again=function(n){readRow(c.r.en,c.r.v,wordsOf(row),function(){if(!row2){T(n,300);return}T(function(){readRow(c.sh.en,c.sh.v,wordsOf(row2),function(){T(n,300)})},300)})}};
/* ── 兩句並排：沒有「嗎」／有「嗎」 ── */
KIND.pair=function(c,cd,steps,twice){var P=el('div','prs');cd.appendChild(P);
  var X=[c.l,c.r2].map(function(s,i){var p=el('div','prp'+(i?' q':'')),z=el('div','prz');z.innerHTML=s.zt.map(function(t){return '<span class="'+(t[1]||'')+'">'+esc(t[0])+'</span>'}).join('');var r=rowEl(s.r),t=el('div','prt',tip(s.t));p.appendChild(z);p.appendChild(r);p.appendChild(t);P.appendChild(p);return {p:p,z:z,r:r,t:t,s:s}});
  X.forEach(function(x){beAll(x.r);fitRow(x.r,x.p.clientWidth-44)});
  X.forEach(function(x,i){steps.push(function(n){x.p.classList.add('in');T(n,700)});
    if(i)steps.push(function(n){var m=x.z.querySelector('.ma');if(m)m.classList.add('in');T(n,1100)});
    steps.push(function(n){popAll([].slice.call(x.r.children),220,n)});
    steps.push(function(n){readRow(x.s.r.en,x.s.r.v,wordsOf(x.r),function(){T(n,300)})});
    steps.push(function(n){x.t.classList.add('on');(x.s.hl||[]).forEach(function(k){hit(x.r.children[k])});T(n,1700)})});
  c.again=function(n){readRow(X[0].s.r.en,X[0].s.r.v,wordsOf(X[0].r),function(){T(function(){readRow(X[1].s.r.en,X[1].s.r.v,wordsOf(X[1].r),function(){T(n,300)})},400)})}};
/* ── 單字圖卡 ── */
KIND.cards=function(c,cd,steps,twice){var G=el('div','cds'+(c.sm?' sm':'')),pt=innerHeight>innerWidth,cols=pt?(c.colp||2):(c.cols||4);G.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';G.style.setProperty('--n',cols);cd.appendChild(G);
  var X=c.it.map(function(it){var d=el('div','cdc');if(it.p&&ART[it.p])d.insertAdjacentHTML('beforeend','<svg class="scv" viewBox="0 0 200 130">'+ART[it.p]+'</svg>');
    if(it.ch){var h=el('div','cch',esc(it.ch[0]));if(it.ch[1])h.insertAdjacentHTML('beforeend','<i style="color:'+it.ch[1]+'">'+esc(it.ch[0])+'</i>');d.appendChild(h)}
    var r=rowEl(it.r);d.appendChild(r);if(it.tag)d.appendChild(el('div','cdt',esc(nogap(it.tag))));G.appendChild(d);return {d:d,r:r,it:it}});
  X.forEach(function(x){fitRow(x.r,x.d.clientWidth-14)});
  X.forEach(function(x){steps.push(function(n){x.d.classList.add('in');x.d.classList.add('now');[].forEach.call(x.r.children,function(w){w.classList.add('in')});readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(n,220)})})});
  c.again=function(n){var k=0;(function nx(){if(k>=X.length){T(n,300);return}var x=X[k++];x.d.classList.add('now');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(nx,180)})})()}};
/* ── 問答少一句：看線索補回來 ── */
KIND.qa=function(c,cd,steps,twice){var H=el('div','shl'),box=el('div','qar qarw');cd.appendChild(box);cd.appendChild(H);
  var X=c.rows.map(function(r){var rw=el('div','rw'),r0=rowEl(r);rw.innerHTML='<span class="sp '+r.sp+'">'+r.sp+'</span>';rw.appendChild(r0);box.appendChild(rw);return {rw:rw,r:r0,d:r}});
  X.forEach(function(x){fitRow(x.r,innerWidth-150)});lftFit(box);var B=X[c.blank],O=X[1-c.blank],bw=[].slice.call(B.r.children),ow=[].slice.call(O.r.children);
  var ZQ=null;if(c.zq){ZQ=el('div','qazq',esc(nogap(c.zq)));cd.insertBefore(ZQ,box)}
  steps.push(function(n){if(ZQ)ZQ.classList.add('in');T(n,ZQ?900:0)});
  steps.push(function(n){X.forEach(function(x){x.rw.querySelector('.sp').classList.add('in')});bw.forEach(function(w){w.classList.add('gap')});popAll(ow,200,n)});
  steps.push(function(n){beAll(O.r);readRow(O.d.en,O.d.v,wordsOf(O.r),function(){T(n,350)})});
  c.cl.forEach(function(k){steps.push(function(n){ow.forEach(function(w){w.classList.remove('lit')});(k.g||[]).forEach(function(i){ow[i].classList.add('lit');hit(ow[i])});H.innerHTML=tip(k.t);H.classList.add('on');
    T(function(){var i=0;(function one(){if(i>=k.f.length){T(n,350);return}var w=bw[k.f[i++]];w.classList.remove('gap');var b=beC(w);if(b)w.classList.add(b);say1(w,one)})()},k.w||1700)})});
  steps.push(function(n){ow.forEach(function(w){w.classList.remove('lit')});H.classList.remove('on');bw.forEach(function(w){w.classList.add('in')});T(n,200)});
  X.forEach(function(x){steps.push(function(n){readRow(x.d.en,x.d.v,wordsOf(x.r),function(){T(n,350)})})});
  c.again=function(n){readRow(X[0].d.en,X[0].d.v,wordsOf(X[0].r),function(){T(function(){readRow(X[1].d.en,X[1].d.v,wordsOf(X[1].r),function(){T(n,300)})},300)})}};
/* ── 直述句 ⇄ 問句：變過去、唸，再變回來、唸 ── */
function flTo(box,old,r,map,hot,done){var R0=[].slice.call(old.children).map(function(w){return w.getBoundingClientRect()}),nb=rowEl(r);box.replaceChild(nb,old);fitRow(nb,innerWidth-60);beAll(nb);
  [].forEach.call(nb.children,function(w,i){w.classList.add('in');var o=R0[map[i]],q=w.getBoundingClientRect();if(!w.animate||A.fast||window.__L34FAST)return;
    if(!o){w.animate([{transform:'translateY(-1.6em) scale(1.8)',opacity:0},{transform:'none',opacity:1}],{duration:1100,easing:'cubic-bezier(.5,1.4,.5,1)'});return}
    var dx=o.left-q.left,dy=o.top-q.top;if(Math.abs(dx)<4&&Math.abs(dy)<4)return;var h=i===hot,up=h?-1.3:.9;w.classList.add(h?'swpA':'swpB');
    w.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate('+dx*.5+'px,'+dy*.5+'px) translateY('+up+'em) scale('+(h?1.25:1.1)+')',offset:.5},{transform:'none'}],{duration:2000,easing:'ease-in-out'})});
  var h=nb.children[hot];if(h)h.classList.add('hpulse');T(function(){done(nb)},2300)}
KIND.flip=function(c,cd,steps,twice){var Z=el('div','flz'),H=el('div','shl'),box=el('div','flb'),top=el('div'),R=rowEl(c.a),sm=rowEl(c.b),inv=c.a.t.map(function(_,j){return c.mv.indexOf(j)});
  cd.appendChild(Z);top.appendChild(R);box.appendChild(top);var S2=el('div','sm');S2.appendChild(sm);box.appendChild(S2);cd.appendChild(box);cd.appendChild(H);
  fitRow(R,innerWidth-60);fitRow(sm,innerWidth-60);beAll(R);beAll(sm);[].forEach.call(sm.children,function(w){w.classList.add('in')});
  function zz(q){Z.innerHTML=esc(nogap(q?c.zb.replace(/嗎$/,''):c.za))+(q?(/嗎$/.test(c.zb)?'<span class="ma">嗎</span>':'')+'<span class="pd">？</span>':'<span class="pd">。</span>')}
  zz(0);var hotB=c.hot==null?0:c.hot,hotA=Math.max(0,c.mv[hotB]);
  steps.push(function(n){popAll([].slice.call(R.children),220,n)});
  steps.push(function(n){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(n,500)})});
  steps.push(function(n){H.innerHTML=tip(c.ta);H.classList.add('on');T(n,1500)});
  steps.push(function(n){zz(1);flTo(top,R,c.b,c.mv,hotB,function(x){R=x;n()})});
  steps.push(function(n){readRow(c.b.en,c.b.v,wordsOf(R),function(){T(n,700)})});
  steps.push(function(n){H.innerHTML=tip(c.tb);T(n,1500)});
  steps.push(function(n){zz(0);flTo(top,R,c.a,inv,hotA,function(x){R=x;n()})});
  steps.push(function(n){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(n,400)})});
  steps.push(function(n){H.classList.remove('on');S2.classList.add('in');T(n,900)});
  c.again=function(n){readRow(c.a.en,c.a.v,wordsOf(R),function(){T(function(){readRow(c.b.en,c.b.v,wordsOf(sm),function(){T(n,300)})},400)})}};
/* ── 4 個標點：大大的標點 ➜ 飛進句子裡自己的位置 ➜ 唸 ── */
KIND.pun=function(c,cd,steps,twice){var G=el('div','pus');cd.appendChild(G);
  var X=c.it.map(function(it){var d=el('div','puc'),m=el('div','pum','<b class="'+(it.m==='.'||it.m===','?'lo':it.ap?'hi':'qm')+'"><i>'+esc(it.m)+'</i></b><span>'+esc(it.n)+'</span>'),t=el('div','put'),r=rowEl(it.r),e=el('em','',esc(nogap(it.t)));t.appendChild(r);t.appendChild(e);d.appendChild(m);d.appendChild(t);G.appendChild(d);
    var mk=it.ap?[].slice.call(r.querySelectorAll('.gp.apo b')):(it.at||[]).map(function(i){return r.children[i].querySelector('.gp b')});return {d:d,m:m,r:r,e:e,it:it,mk:mk}});
  X.forEach(function(x){fitRow(x.r,x.d.querySelector('.put').clientWidth-6)});
  X.forEach(function(x){steps.push(function(n){x.d.classList.add('in');x.d.classList.add('now');x.mk.forEach(function(b){b.classList.add('pmh')});popAll([].slice.call(x.r.children),120,n)});
    steps.push(function(n){T(function(){fly(x.m.querySelector('b'),x.mk[0],function(){x.mk.forEach(function(b){b.classList.remove('pmh');b.classList.add('pmk')});T(n,300)})},500)});
    steps.push(function(n){x.e.classList.add('on');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(n,500)})})});
  c.again=function(n){var k=0;(function nx(){if(k>=X.length){T(n,300);return}var x=X[k++];x.d.classList.add('now');readRow(x.it.r.en,x.it.r.v,wordsOf(x.r),function(){x.d.classList.remove('now');T(nx,200)})})()}};
/* ── 交卷前檢查 ── */
KIND.chk=function(c,cd,steps,twice){var CB=chips(c.ck),box=el('div','ckr');cd.appendChild(CB);cd.appendChild(box);
  var X=c.rows.map(function(r){var e=rowEl(r);box.appendChild(e);return {r:e,d:r}});X.forEach(function(x){fitRow(x.r,innerWidth-60)});lft2(box);
  X.forEach(function(x){steps.push(function(n){popAll([].slice.call(x.r.children),110,n)})});
  runCk(c.ck,CB,X.map(function(x){return x.r}),steps,2100);
  X.forEach(function(x){steps.push(function(n){readRow(x.d.en,x.d.v,wordsOf(x.r),function(){T(n,250)})})});
  c.again=function(n){var k=0;(function nx(){if(k>=X.length){T(n,300);return}var x=X[k++];readRow(x.d.en,x.d.v,wordsOf(x.r),function(){T(nx,250)})})()}};
function lft2(box){var rs=[].slice.call(box.children),z=1;rs.forEach(function(r){z=Math.min(z,parseFloat(r.style.zoom)||1)});rs.forEach(function(r){r.style.zoom=z<1?z.toFixed(3):''})}
/* 答錯頁、題目：放不下就整塊縮小（手寫題 ＝ 只縮四線格：整塊縮小，筆畫的位置會跑掉）。題目一畫出來就先量一次，不可以先超出再縮小 */
function fitSc(){try{var f=$('#fbk'),b=$('#fbi');if(f&&f.classList.contains('on')&&b){var z=parseFloat(b.style.zoom)||1,h=b.scrollHeight*z,av=innerHeight-26;if(h>av&&z>.62)b.style.zoom=Math.max(.62,z*av/h).toFixed(3)}
  var g=$('#game'),x=$('#qbox');if(g&&g.classList.contains('on')&&x&&G&&G.q&&!G.q.hws&&!G.q.hw){var zq=parseFloat(x.style.zoom)||1,r=x.getBoundingClientRect();if(r.bottom>innerHeight-6&&zq>.62)x.style.zoom=Math.max(.62,zq*(innerHeight-8-r.top)/r.height).toFixed(3)}}catch(e){}}
setInterval(fitSc,160);
function fitHw(){try{var x=$('#qbox'),P=G.hwPads;for(var k=0;k<6&&P;k++){var ov=x.getBoundingClientRect().bottom-(innerHeight-8);if(ov<=0)break;var T={},n=0;[].forEach.call(document.querySelectorAll('#hwsr .hwpad'),function(e){var t=Math.round(e.getBoundingClientRect().top/20);if(!T[t]){T[t]=1;n++}});var h=P[0].u()*3.5;G.hwz=(G.hwz||1)*Math.max(.7,(h-ov/Math.max(1,n)-1)/h);P.forEach(function(p){p.size()})}}catch(e){}}
var NXSC=next;next=function(){G.hwz=1;G.hwPads=null;$('#qbox').style.zoom='';NXSC();fitSc();if(G.q&&G.q.hws)setTimeout(fitHw,0)};
var FS0=fbShow;fbShow=function(ok,my){$('#fbi').style.zoom='';FS0(ok,my);try{var R=$('#fbrows'),y=el('div','ryb'),pc=$('#fbi .qpic'),m=$('#fbi .fbmy');R.parentNode.insertBefore(y,R);if(!ok)y.appendChild(el('div','ryl','<i>✔</i>正確答案'));if(pc)y.appendChild(pc);y.appendChild(R);
  if(m){var sx=m.querySelector('s'),lt=/時間/.test(m.textContent)&&!/[A-Za-z]/.test(m.textContent);m.textContent='';m.appendChild(el('span','myl',lt?'⏰ 時間到':'✖ 你的答案'));if(sx&&!lt)m.appendChild(sx)}
  /* 黃底有左右留白 ➜ 句子再量一次寬度 */[].forEach.call(R.querySelectorAll('.row'),function(r){fitRow(r,Math.min(innerWidth-(R.querySelector('.sp')?190:130),1080))});if(R.children.length>1)lftFit(R);ryFit(y,R)}catch(e){}};/* 句子一定在黃色那一塊裡面：量真的位置，超出就一起縮小一點（最多 24 次） */function ryFit(y,R){var rs=[].slice.call(R.querySelectorAll('.row')),pad=Math.min(26,innerWidth*.02);for(var k=0;k<24;k++){var b=y.getBoundingClientRect(),z=parseFloat(getComputedStyle($('#fbi')).zoom)||1,ov=0;[].forEach.call(R.querySelectorAll('.w,.eqg,.sp'),function(w){var q=w.getBoundingClientRect();ov=Math.max(ov,q.right-(b.right-pad*z),(b.left+pad*z)-q.left)});if(ov<=1)return;rs.forEach(function(r){r.style.zoom=((parseFloat(r.style.zoom)||1)*.965).toFixed(3)})}}window.RYFIT=ryFit;var NX0=next;next=function(){var x=$('#qbox');if(x)x.style.zoom='';NX0()};
/* 直述句 ⇄ 問句（magic）的「是」也上三國的顏色 */
var MG=KIND.magic;KIND.magic=function(c,cd,steps,twice){MG(c,cd,steps,twice);if(!c.be)return;var f=function(){[].forEach.call(cd.querySelectorAll('.rows .row'),beAll)};f();var old=steps.slice();steps.length=0;old.forEach(function(s){steps.push(function(n){f();s(function(){f();n()});f()})})};
/* 句子／問答頁（rows）、縮寫頁（eq）：c.be ＝ 1 ➜ 上三國的顏色 */
['rows','eq','pron'].forEach(function(k){var F=KIND[k];KIND[k]=function(c,cd,steps,twice){F(c,cd,steps,twice);if(k==='pron'&&c.be){var pb=cd.querySelector('.pron');pb.classList.add('k3');[].forEach.call(pb.querySelectorAll('.pg'),function(d){d.style.zoom='';if(d.scrollWidth>pb.clientWidth+1)d.style.zoom=(pb.clientWidth/d.scrollWidth).toFixed(3)})}if(k==='rows'&&c.rows.length===3&&c.link&&!c.eqs){var bx=cd.querySelector('.rows');bx.classList.add('r3k');[].forEach.call(bx.querySelectorAll('.row'),function(r){fitRow(r)});lftFit(bx)}if(c.be)[].forEach.call(cd.querySelectorAll('.row'),beAll)}});
})();
`;
/* 題庫檢查：題數夠兩回、選項不重複、選項和對話沒有中文、整句題一定有標點 */
function check(Q, QUOTA) {
  const err = [], ZH = /[\u4e00-\u9fff]/;
  Object.keys(QUOTA).forEach(k => { if (!Q[k] || Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 題目太少：' + (Q[k] || []).length + '（要 ' + QUOTA[k] * 2 + '）'); });
  Object.keys(Q).forEach(k => Q[k].forEach((q, i) => { const w = '題型 ' + k + ' 第 ' + (i + 1) + ' 題 ';
    if (new Set(q.o || []).size !== (q.o || []).length) err.push(w + '選項重複：' + JSON.stringify(q.o));
    if (q.o && !q.pics && q.o.some(o => ZH.test(o))) err.push(w + '選項有中文：' + JSON.stringify(q.o));
    if ([q.q, ...(q.dlg || []).map(d => d[1])].some(x => x && ZH.test(x))) err.push(w + '英文題目裡有中文');
    [q.typ, q.hws, q.spk, q.lis, q.ord && q.ord.join(' ').replace(/ ([.?!,])/g, '$1')].forEach(s => { if (s && !/[.?!]$/.test(s)) err.push(w + '句子沒有標點：' + s); if (s && !/^[A-Z]/.test(s)) err.push(w + '句子第一個字母沒有大寫：' + s); });
    if (q.ord && q.extra && q.extra.some(x => q.ord.indexOf(x) >= 0)) err.push(w + '多的字卡跟答案一樣：' + q.extra.join(' ')); if (!q.fz || !q.ft) err.push(w + '沒有答錯頁'); }));
  if (err.length) { console.error(err.join('\n')); process.exit(1); }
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
module.exports = { css, js, check, borrow, finish };
