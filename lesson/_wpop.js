/* lesson/_wpop.js — 第七十六次（2026-12-06）老師：「點擊 那 一個 英文 單字 ➜ 轉化成 一個 獨立 的 秒懂 動畫 頁面，
 *   英文 和 中文 字體 放大，完整 細膩 清楚 呈現 那 一個 單字 正下方 的 雙語 注音、KK 音標、IPA 音標，以及 中文 意思 和 圖示。」
 * 用 在：g4l34/teach（老師 上課 版，每 一頁）＋ 🎰 拉霸機 造 出來 的 句子。
 * 做法：字母 一欄 一欄（跟 右上角〔雙語注音〕同 一份 資料 window.ZYMAP），每 一欄 正下方 三 行：雙語 注音 ➜ KK ➜ IPA；
 *       動畫：字母 一個 一個 跳 出來 ➜ 注音 ➜ KK ➜ IPA 一 行 一 行 亮 起來 ➜ 中文＋圖示；一 開始 就 唸 一次（美式 語音 檔 有 就 用）。
 *       〔🔊 再 聽〕〔✖ 關閉〕；點 外面 也 關。
 *   window.WPOP(英文, 中文, 圖示 HTML)
 * 頁面：CSS += WP.CSS；</body> 前 塞 WP.HTML（要 在 _cardzy.js 的 HTML 後面）
 */
const CSS =
  /* 2026-12-24 第一百五十次（老師截圖：you 的 o、are 的 e 縮得很小）：聖誕創意卡自己的關閉按鈕也叫 .x（字 1.3rem、52✕52 的圓）➜ 套到「不發音字母」.wpl.x。
     ➜ 秒懂頁的每一種格子先全部重設（all:unset），網頁自己的短名字樣式再也進不來；動畫用的 rs／rh 改名 wprs／wprh（單字網站 345 頁的 .rs 有 !important）*/
  '#wpop .wpl,#wpop .wpc,#wpop .wph,#wpop .wpt,#wpop .wpi,#wpop .wpg,#wpop .zqt,#wpop .wpsl{all:unset}#wpop .wpl::before,#wpop .wpl::after,#wpop .wpc::before,#wpop .wpc::after,#wpop .wph::before,#wpop .wph::after,#wpop .zqt::before,#wpop .zqt::after{content:none}' +
  '#wpop{position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;background:rgba(6,10,22,.78);backdrop-filter:blur(3px)}' +
  '#wpop.on{display:flex}' +
  '#wpop .wpb{position:relative;width:min(96vw,1500px);max-height:94vh;overflow:auto;background:#0E1730;border:4px solid #FFD24A;border-radius:28px;box-shadow:0 20px 70px rgba(0,0,0,.6);padding:clamp(16px,2.6vh,30px) clamp(16px,2.4vw,36px);display:flex;flex-direction:column;align-items:center;gap:clamp(10px,1.8vh,22px);animation:wpIn .35s cubic-bezier(.2,.8,.3,1.2)}' +
  '@keyframes wpIn{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}' +
  '#wpop .wpx{position:absolute;top:12px;right:14px;min-width:64px;min-height:64px;border-radius:50%;border:3px solid #7C8AA8;background:#1B2540;color:#fff;font-size:34px;font-weight:900;cursor:pointer}' +
  '#wpop .wpt{display:flex;align-items:center;justify-content:center;gap:.5em;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:900;color:#FFE27A;font-size:clamp(40px,7.5vh,84px);line-height:1.1;text-align:center;opacity:0;transform:translateY(20px);transition:opacity .45s,transform .45s}' +
  '#wpop .wpt.go{opacity:1;transform:none}' +
  '#wpop .wpi{font-size:1.5em;line-height:1;display:inline-flex;align-items:center}#wpop .wpi svg{width:1.6em;height:auto}#wpop .wpi:empty{display:none}' +
  '#wpop .wpg{display:grid;grid-auto-flow:column;column-gap:clamp(6px,.8vw,14px);row-gap:clamp(6px,1vh,14px);align-items:center;justify-items:center;font-size:var(--wf,120px)}' +
  '#wpop .wph{font:800 max(18px,.2em)/1.1 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#9FB2D3;justify-self:end;white-space:nowrap;padding-right:.3em;opacity:0;transition:opacity .4s}' +
  '#wpop .wph.go{opacity:1}' +
  '#wpop .wpl{font-family:Andika,"Andika New Basic",sans-serif;font-weight:900;line-height:1.05;color:#fff;white-space:nowrap;opacity:0;transform:translateY(-.5em) scale(.6);transition:opacity .3s,transform .35s cubic-bezier(.2,.8,.3,1.4)}' +
  '#wpop .wpl.go{opacity:1;transform:none}' +
  '#wpop .wpl.v{color:#FF6B6B}#wpop .wpl.nm{color:#C00000;background:#FFD400;border-radius:.1em;padding:0 .04em;box-shadow:0 0 .14em rgba(255,212,0,.85)}#wpop .wpl.x{color:#8C92A3}#wpop .wpl.dg{color:#7FE3FF}#wpop .wpl.apo{color:#FF4D4D}' +
  '#wpop .wpc{display:flex;justify-content:center;gap:.12em;font-size:.36em;opacity:0;transform:translateY(.4em);transition:opacity .4s,transform .4s}#wpop .wpc.go{opacity:1;transform:none}' +
  '#wpop .wpc .zqt{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;position:relative;min-width:1.25em;height:1.4em;padding:0 .14em;border-radius:.28em;font:900 1em/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.25)}' +
  '#wpop .wpc .zqt.c{background:#3F86C9}#wpop .wpc .zqt.v{background:#D9574B}' +
  '#wpop .wpc .zqt i{font-style:normal}#wpop .wpc .zqt sup{position:absolute;top:.06em;right:.08em;font-size:.56em}#wpop .wpc .zqt:has(sup){padding-right:.62em;min-width:1.9em}' +
  '#wpop .wpc .zqt.st{flex-direction:column;line-height:.86}#wpop .wpc .zqt.st span{font-size:.66em}' +
  /* 2026-12-07 第七十八次 老師：KK、IPA 也 一樣 子音 藍 框、母音 紅 框（三種 顏色 一致）；字型 不同、細 白邊 ＝ 有 質感 */ '#wpop .wpc.kk .zqt,#wpop .wpc.ip .zqt{border:1.5px solid rgba(255,255,255,.55);box-shadow:inset 0 -.08em 0 rgba(0,0,0,.18);font-family:"Charis SIL","Doulos SIL","Lucida Sans Unicode","Segoe UI",sans-serif;font-weight:700}' +
  '#wpop .wpc .zqt .k,#wpop .wpc .zqt .p{display:none}#wpop .wpc.kk .zqt .z,#wpop .wpc.ip .zqt .z{display:none}#wpop .wpc.kk .zqt .k,#wpop .wpc.ip .zqt .p{display:inline}' +
  '#wpop .wpc.zh .zqt .z{display:inline}#wpop .wpc.zh .zqt.st .z{display:flex;flex-direction:column}' +
  '#wpop .wpc.kk .zqt.st,#wpop .wpc.ip .zqt.st{flex-direction:row}' +
  '#wpop .wpc:empty{min-height:1em}' +
  '#wpop .wpsl{display:inline-block;color:#9FB2D3;font:700 .36em/1 "Charis SIL","Segoe UI",sans-serif;opacity:0;transition:opacity .4s}#wpop .wpsl.go{opacity:1}' +
  '#wpop .wpbt{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}' +
  '#wpop .wpbt button{min-height:60px;padding:4px 30px;border-radius:999px;border:0;font:900 clamp(22px,3.2vh,32px)/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}' +
  '#wpop .wpbt .a{background:#FFD24A;color:#2A1D00}#wpop .wpbt .b{background:#2B3858;color:#fff;border:2px solid #6F86A6}' +
  '#wpop .wpg .on{text-shadow:0 0 .25em rgba(255,214,90,.95)}' +
  /* 2026-12-07 第七十七次 老師 5：右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕、點 字母 ＝ 那 個 字母 的 聲音、〔🔤 拼讀〕*/
  '#wpop .wptop{position:absolute;top:12px;left:50%;transform:translateX(-50%);display:flex;gap:10px;align-items:center;white-space:nowrap}' +
  '#wpop .wpsp{min-height:56px;padding:2px 18px;border-radius:999px;border:3px solid #FFD24A;background:#3A2A00;color:#FFE27A;font:900 clamp(18px,2.4vh,24px)/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}#wpop .wpsp.on{background:#FFD24A;color:#2A1D00}' +
  '#wpop .wpg .wpl.hd{color:transparent!important;background:none!important;box-shadow:inset 0 -.07em 0 #6F86A6}#wpop .wpg .wpl.shw{animation:wpShw .45s cubic-bezier(.2,.8,.3,1.5)}@keyframes wpShw{from{transform:scale(.3) translateY(-.4em);opacity:0}}' +
  '#wpop .wpsw{display:flex;gap:6px;background:#16213E;border:2px solid #4D5E85;border-radius:999px;padding:5px}' +
  '#wpop .wpsw button{min-height:52px;padding:2px 16px;border-radius:999px;border:0;background:transparent;color:#C9D6F2;font:900 clamp(18px,2.4vh,24px)/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}#wpop .wpsw button.on{background:#FFD24A;color:#2A1D00}' +
  '@media (min-width:900px){#wpop .wptop{left:auto;right:96px;transform:none}}' +
  '#wpop .wpb{padding-top:clamp(84px,11vh,100px)}' +
  '#wpop.m0 .wph,#wpop.m0 .wpc{display:none}#wpop.mzh .wpc.kk,#wpop.mzh .wpc.ip,#wpop.mzh .wph.kk,#wpop.mzh .wph.ip{display:none}#wpop.mkk .wpc.zh,#wpop.mkk .wpc.ip,#wpop.mkk .wph.zh,#wpop.mkk .wph.ip{display:none}#wpop.mip .wpc.zh,#wpop.mip .wpc.kk,#wpop.mip .wph.zh,#wpop.mip .wph.kk{display:none}' +
  '#wpop .wpl[data-n]{cursor:pointer;border-radius:.12em;transition:transform .2s,box-shadow .2s}' +
  '#wpop .wpl.ckgo{transform:scale(1.12);box-shadow:0 0 0 .05em #FFD24A,0 0 .25em rgba(255,210,74,.9);position:relative;z-index:2}' +
  '#wpop .wpg.whole{border-radius:.16em;box-shadow:0 0 0 .05em #FFD24A,0 0 .35em rgba(255,210,74,.85);transform:scale(1.05);transition:transform .3s,box-shadow .3s}' +
  '#wpop .wpg{transition:transform .3s,box-shadow .3s;padding:.06em .14em}' +
  /* 2026-12-12 第一百零七次 老師 1：〔🔤 拼讀〕〔✏️ 拼字〕從 第一個 字母 一個 一個 出來＋聲音 ➜ 最後 柔和 金框 */
  '#wpop .wpg .wpl.wprh,#wpop .wpg .wpc.wprh{visibility:hidden}#wpop .wpg .wpl.wprs,#wpop .wpg .wpc.wprs{animation:wpRs .5s cubic-bezier(.2,.8,.3,1.3)}@keyframes wpRs{from{opacity:0;transform:translateY(-.25em) scale(.7)}}' +
  '#wpop .wpg.fin{border-radius:.18em;animation:wpFin 1.6s ease-out forwards}@keyframes wpFin{0%{box-shadow:0 0 0 0 rgba(255,210,74,0),0 0 0 rgba(255,210,74,0);transform:none}45%{box-shadow:0 0 0 .05em #FFD24A,0 0 .45em rgba(255,210,74,.75);transform:scale(1.06)}100%{box-shadow:0 0 0 .045em #FFD24A,0 0 .3em rgba(255,210,74,.55);transform:scale(1.05)}}' +
  '#wpop .wpg.fin .wpl{text-shadow:0 0 .18em rgba(255,230,150,.75)}' +
  '#wpop .wpbt .a.on{box-shadow:0 0 0 4px #fff,0 0 18px rgba(255,210,74,.9)}' +
  /* 2026-12-12 第一百零八次 老師：〔🎵 音節＋重音〕＝ 母音 聲音 一個 一個 點 亮（幾 個 母音 聲音 ＝ 幾 個 音節）➜ 切開 ➜ 重音 母音 變 高 變 大（高 大 長）➜ 非重音 的 ㄜ 變 黃 ➜ 📝 練一練 3 題 */
  '#wpop.msy .wpl.nm{background:none;box-shadow:none;color:#FF6B6B}' +
  '#wpop .wpl,#wpop .wpc{transition:opacity .3s,transform .45s cubic-bezier(.2,.8,.3,1.3),margin .45s ease,color .5s}' +
  '#wpop.msy .wpl.sb::after{content:"";position:absolute;left:-.24em;top:.02em;bottom:-.12em;border-left:.06em dashed #9FD8FF;opacity:.9;pointer-events:none}' + /* 第一百一十三次 第 11 點：音節 之間 虛線 */
  '#wpop.msy .sb{margin-left:.42em}#wpop.msy .wpg{padding-top:.42em}' +
  '#wpop .wpl{position:relative}' +
  '#wpop .wpl.sS{transform:translateY(-.2em) scale(1.36);color:#FF4E4E;text-shadow:0 0 .12em rgba(255,90,90,.45)}' +
  /* 第一百零九次 老師：唸到 哪 一個 母音 那 個 字母 稍微 發光（重音 ＝ 變 大 變 高＋發光；非重音 ＝ 黃色＋發光、大小 不變）*/ '#wpop .wpl.sP{text-shadow:0 0 .1em #fff,0 0 .22em rgba(255,236,150,.95),0 0 .42em rgba(255,212,59,.7)}#wpop .wpl.sS.sP{text-shadow:0 0 .1em #fff,0 0 .24em rgba(255,140,140,.95),0 0 .46em rgba(255,78,78,.75)}' +
  '#wpop .wpl.sy{color:#FFD43B!important;transform:scale(.84);transform-origin:50% 88%}' + /* 第一百一十三次 Q6 乙：非 重音 母音 黃＋稍微 縮小（重音 大、非 重音 小 ＝ Gilbert Clear Speech 大點／小點 節奏 教法）*/
  '#wpop .sdot{position:absolute;left:50%;top:-.16em;transform:translate(-50%,-50%);width:.15em;height:.15em;border-radius:50%;background:#FFFFFF;box-shadow:0 0 .1em rgba(255,255,255,.9);animation:wpDot .5s cubic-bezier(.2,.8,.3,1.6);pointer-events:none}' +
  '#wpop .sdot b{position:absolute;left:50%;bottom:120%;transform:translateX(-50%);font:900 .9em/1 "Noto Sans TC",sans-serif;color:#fff;display:none}' +
  '#wpop .sdot.S{width:.2em;height:.2em;background:#FFD24A;box-shadow:0 0 .16em rgba(255,210,74,.95)}' +
  '@keyframes wpDot{from{transform:translate(-50%,-50%) scale(0)}60%{transform:translate(-50%,-50%) scale(1.6)}}' +
  '#wpop .wpyp{display:none;flex-direction:column;align-items:center;gap:12px;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:900;color:#fff}' +
  '#wpop.msy .wpyp{display:flex}#wpop.msy .wpt{display:none}' +
  '#wpop .wpyc{font-size:clamp(28px,4.6vh,46px);opacity:0;transform:scale(.7);transition:opacity .4s,transform .4s cubic-bezier(.2,.8,.3,1.4)}#wpop .wpyc.go{opacity:1;transform:none}' +
  '#wpop .wpyc i,#wpop .wpyl i{font-style:normal;display:inline-block;width:.55em;height:.55em;border-radius:50%;background:#fff;margin:0 .12em;vertical-align:.05em}' +
  '#wpop .wpyl{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}' +
  '#wpop .wpyl>span{display:inline-flex;align-items:center;gap:.35em;padding:6px 16px;border-radius:999px;background:#16213E;border:2px solid #4D5E85;font-size:clamp(20px,3vh,28px);opacity:0;transform:translateY(10px);transition:opacity .4s,transform .4s}#wpop .wpyl>span.go{opacity:1;transform:none}' +
  '#wpop .wpyl .kS{font-family:Andika,sans-serif;color:#FF4E4E;font-size:1.35em;line-height:1;transform:translateY(-.1em)}#wpop .wpyl .ky{font-family:Andika,sans-serif;color:#FFD43B;font-size:1em;line-height:1}' +
  '#wpop .wpq{display:flex;flex-direction:column;align-items:center;gap:12px}' +
  '#wpop .wpq .qq{font-size:clamp(26px,4vh,40px);color:#FFE27A}' +
  '#wpop .wpq .qo{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}' +
  '#wpop .wpq .qo button{min-width:84px;min-height:72px;padding:4px 22px;border-radius:20px;border:3px solid #6F86A6;background:#1B2540;color:#fff;font:900 clamp(30px,4.6vh,46px)/1 Andika,"Noto Sans TC",sans-serif;cursor:pointer}' +
  '#wpop .wpq .qo button u{text-decoration:none;color:#7FE3FF;border-bottom:.1em solid #7FE3FF}' +
  /* 第一百零九次 老師 甲：ㄜ 母音 字母 正下方 的 注音 ㄜ／KK ə／IPA ə 也 黃底 深色 字（只 在〔🎵〕裡）*/
  '#wpop.msy .wpc.syc .zqt.v{background:#FFD43B;color:#2A2100;text-shadow:none}' +
  /* 第一百零九次 練一練：原本 的 字 收起來；先 不 看 字（👂）➜ 公布 時 白色 大 字；答對 綠框、答錯 紅框 */
  '#wpop.mpr #wpG,#wpop.mpr .wptop{display:none}#wpop.mpr .wpb{padding-top:clamp(20px,3vh,36px)}' +
  '#wpop .sph{display:flex;align-items:center;gap:16px;font-size:clamp(24px,3.6vh,36px);color:#9FD8FF}#wpop .sphe{min-height:60px;padding:2px 24px;border-radius:999px;border:3px solid #FFD24A;background:#3A2A00;color:#FFE27A;font:900 clamp(22px,3vh,30px)/1 "Noto Sans TC",sans-serif;cursor:pointer}' +
  '#wpop .spw{position:relative;display:flex;align-items:flex-end;padding:.45em 0 .62em;font-size:clamp(64px,13vh,140px)}#wpop .spw .wpl{color:#fff}#wpop .spw .wpl.v{color:#FFD43B;transform:scale(.84);transform-origin:50% 88%}#wpop .spw .wpl.sS{color:#FF4E4E}' +
  '#wpop .spw .wpl{transition:transform .28s ease,text-shadow .28s ease,color .28s}#wpop .spw .wpl.pk{transform:scale(1.24);transform-origin:50% 88%;text-shadow:0 0 .2em #FFE38A,0 0 .45em rgba(255,227,138,.75)}#wpop .spw .wpl.sG{transform:scale(1.24);transform-origin:50% 88%;text-shadow:0 0 .2em rgba(255,110,110,.95),0 0 .5em rgba(255,140,140,.6)}' +
  '#wpop .spw.spm{padding:.2em 0}#wpop .spmq{font:900 .42em/1.2 "Noto Sans TC",sans-serif;color:#9FD8FF;padding:.3em .8em;border:3px dashed #4D5E85;border-radius:.4em}' +
  '#wpop .spzq{position:absolute;bottom:0;transform:translateX(-50%) scale(.6);opacity:0;font-size:.4em;transition:opacity .4s,transform .45s cubic-bezier(.2,.8,.3,1.4)}#wpop .spzq.go{opacity:1;transform:translateX(-50%)}' +
  '#wpop .spz{font-size:clamp(28px,4.4vh,46px);color:#FFE27A;min-height:1.1em}' +
  '#wpop .spw .zqt,#wpop .spq .zqt,#wpop .wpyl .zqt{display:inline-flex;align-items:center;justify-content:center;position:relative;min-width:1.25em;height:1.4em;padding:0 .14em;border-radius:.28em;background:#D9574B;color:#fff;font:900 1em/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;vertical-align:middle}' +
  '#wpop .spw .zqt i,#wpop .spq .zqt i,#wpop .wpyl .zqt i{font-style:normal}#wpop .spw .zqt sup,#wpop .spq .zqt sup,#wpop .wpyl .zqt sup{position:absolute;top:.06em;right:.08em;font-size:.56em}#wpop .spw .zqt:has(sup),#wpop .spq .zqt:has(sup),#wpop .wpyl .zqt:has(sup){padding-right:.62em;min-width:1.9em}' +
  '#wpop .wpq .qo button.spo2{display:inline-flex;flex-direction:column;align-items:center;gap:6px;padding:8px 22px}#wpop .wpq .qo button.spo2 small{font:900 .5em/1 "Noto Sans TC",sans-serif;color:#C9D6F2}' +
  '#wpop .spd{display:inline-flex;align-items:center;gap:.22em}#wpop .spd i{display:inline-block;width:.3em;height:.3em;border-radius:50%;background:#C9D6F2}#wpop .spd i.S{width:.62em;height:.62em;background:#FFD24A;box-shadow:0 0 .2em rgba(255,210,74,.9)}' +
  '#wpop .wpq .qo button.spo3{font-size:clamp(36px,5.4vh,56px)}#wpop .spdt i{font-style:normal;display:inline-block;width:.55em;height:.55em;border-radius:50%;background:#fff;margin:0 .12em;vertical-align:.05em}' +
  '#wpop .wpq .qr.ng{color:#FFB3B3}#wpop .wpq .qr .zqt{font-size:1.1em}' +
'#wpop .wpq .qo button.ok{background:#1E7B45;transition:none;border:5px solid #7CF0A8;box-shadow:0 0 0 3px rgba(124,240,168,.45)}#wpop .wpq .qo button.ng{background:#7A2330;transition:none;border:5px solid #FF6B6B;box-shadow:0 0 0 3px rgba(255,107,107,.45);animation:wpNg .4s}' +
  '@keyframes wpNg{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}' +
  '#wpop .wpq .qr{font-size:clamp(22px,3.2vh,32px);min-height:1.2em}' +
  /* 2026-12-19 第一百三十二次 老師：〔👂 聽音 拼字〕① 只 聽：一個 聲音 一條 底線 ② 再 唸 一次：聲音 ➜ 字母 出現 在 底線 上 */
  '#wpop .wphc{display:flex;align-items:center;justify-content:center;gap:.5em;flex-wrap:wrap;min-height:1.5em;font:900 clamp(24px,3.8vh,40px)/1.25 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#9FD8FF;text-align:center}#wpop .wphc:empty{display:none}#wpop .wphc b{color:#FFE27A}' +
  '#wpop .wphc .hn{display:inline-flex;align-items:center;justify-content:center;min-width:1.5em;height:1.5em;padding:0 .3em;border-radius:999px;background:#FFD24A;color:#2A1D00}' +
  '#wpop .wpg .wpl.hu{color:transparent!important;background:none!important;text-shadow:none!important;box-shadow:none!important;transform:none;min-width:.5em}' +
  '#wpop .wpg .wpl.hu::before{content:"";position:absolute;left:.03em;right:.03em;bottom:-.02em;height:.075em;border-radius:.04em;background:#9FB2D3}' +
  '#wpop .wpg .wpl.hu.hup::before{background:#FFD24A;height:.1em;box-shadow:0 0 .22em rgba(255,210,74,.95);animation:wpHup .5s ease-in-out infinite alternate}@keyframes wpHup{to{transform:scaleY(1.5)}}' +
  '#wpop.mhe1 .wph,#wpop.mhe1 .wpc,#wpop.mhe1 .wpt{visibility:hidden}' +
  /* ⚠ 這 一行 一定 要 在 最後（lesson/_wpop_swap.js 用 它 找 CSS 的 結尾）*/ '#wpop .wpbt .c{background:#2B3858;color:#FFE27A;border:3px solid #FFD24A}#wpop .wpbt .c.on{background:#FFD24A;color:#2A1D00}';

const JS = function () {
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var T = [], clr = function () { T.forEach(clearTimeout); T = []; };
  var box = document.createElement('div'); box.id = 'wpop';
  box.innerHTML = '<div class="wpb" role="dialog" aria-label="單字"><button type="button" class="wpx" aria-label="關閉">✖</button>' +
    '<div class="wptop"><button type="button" class="wpsp" id="wpSP">✏️ 拼字</button><div class="wpsw" id="wpSW"><button type="button" data-wm="0">無</button><button type="button" data-wm="zh">雙語注音</button><button type="button" data-wm="kk">KK</button><button type="button" data-wm="ip">IPA</button><button type="button" data-wm="all">全部符號</button></div></div>' +
    '<div class="wphc" id="wpHC"></div><div class="wpg" id="wpG"></div><div class="wpt" id="wpT"><span class="wpi" id="wpI"></span><span id="wpZ"></span></div><div class="wpyp" id="wpYP"></div>' +
    '<div class="wpbt"><button type="button" class="c" id="wpY">🎵 音節＋重音</button><button type="button" class="a" id="wpB">🔤 拼讀</button><button type="button" class="a" id="wpH">👂 聽音 拼字</button><button type="button" class="b" id="wpH2"></button><button type="button" class="a" id="wpS">🔊 再 聽 一次</button><button type="button" class="b" id="wpC">✖ 關閉</button></div></div>';
  document.body.appendChild(box);
  var W0 = '', SK = '';
  var GEN = 0, AU = window.WPAU || '../../phonics/au/', A1 = null, TW = { is: 1, am: 1, are: 1 };   /* 第七十九次：am、are 也 是 老師 錄音｜老師 錄 的 單字（phonics/au/tw_*.mp3）*/
  /* ===== 2026-12-24 第一百五十次（老師：「單字完全沒有發音，點選〔再聽一次〕也沒有單字的發音」）整個字的聲音 =====
     以前：只靠那一頁自己的 say()；沒有 say() 的網頁（聖誕創意卡、看懂短文、句子的秘密、自然發音字卡、從 CVC 到課本單字、三國頁）＝ 完全沒聲音。
     現在的順序：① 老師錄音 TW ➜ ② 那一頁自己有這個字的錄音 ＝ 用那一頁的 say() ➜ ③ 全站共用的美式錄音表 lesson/wsnd.js（window.WPSND，2 千多個字）➜ ④ 都沒有（學生自己打的名字）才用電腦的美式語音。
     iPad：每個聲音新開一個 Audio 會被擋（只有手指點的那一刻可以）➜ 整個秒懂頁只用一個播放器 PL，手指打開秒懂頁的那一刻就先解鎖 */
  var PL = new Audio(), UN = 0, PT = 0; PL.preload = 'auto'; try { PL.setAttribute('playsinline', ''); } catch (e) {}
  var SIL = (function () { var n = 400, s = 'RIFF', w = function (v, k) { for (var i = 0; i < k; i++) s += String.fromCharCode(v >> 8 * i & 255); }; w(36 + n, 4); s += 'WAVEfmt '; w(16, 4); w(1, 2); w(1, 2); w(8000, 4); w(8000, 4); w(1, 2); w(8, 2); s += 'data'; w(n, 4); while (n--) s += String.fromCharCode(128); return 'data:audio/wav;base64,' + btoa(s); })();   /* 0.05 秒沒有聲音的檔（iPad 解鎖用）*/
  var unlock = function () { if (UN) return; UN = 1; if (!PL.paused && !PL.ended) return; try { PL.src = SIL; var p = PL.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') UN = 0; }); } catch (e) { UN = 0; } };
  window.WPUNLOCK = unlock;
  /* 播一個檔：一定會叫 done（播不出來也會，安全計時）；done(true) ＝ 播不出來 */
  var pf = function (url, done, max) { var me = ++PT, f = false, sg, fin = function (bad) { if (f) return; f = true; clearTimeout(sg); if (me === PT) PL.onended = PL.onerror = null; if (done) done(bad === true); };
    PL.onended = function () { fin(); }; PL.onerror = function () { fin(true); }; sg = setTimeout(fin, max || 2600);
    try { PL.src = url; var p = PL.play(); if (p && p.then) p.then(function () { UN = 1; }, function (e) { if (e && e.name === 'AbortError') return; fin(true); }); } catch (e) { fin(true); } };
  var keyOf = function (s) { return String(s).replace(/[’‘]/g, "'").replace(/[.,!?]+$/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); };
  /* 那一頁自己的語音表（各引擎的變數名字）有沒有這個字 */
  var TN = ['AUD', 'L3AUD', 'ENAUD', 'ENAUDW', 'STAUD', 'SSAUD', 'XAUD', 'DTAUD', 'BEA'], hasT = function () { return typeof window.say === 'function' && TN.some(function (n) { return window[n]; }); };
  var own = function (w) { if (typeof window.say !== 'function') return false; var k = keyOf(w); return TN.some(function (n) { var t = window[n]; return !!(t && t[k] && t[k][0]); }); };
  var LQ = null, loadW = function (cb) { if (window.WPSND) { if (cb) cb(); return; } if (LQ) { if (cb) LQ.push(cb); return; } LQ = cb ? [cb] : [];
    var s = document.createElement('script'), go = function () { var q = LQ; LQ = null; if (!window.WPSND) window.WPSND = { D: [], W: {} }; q.forEach(function (f) { f(); }); }; s.src = AU + '../../lesson/wsnd.js'; s.onload = go; s.onerror = go; (document.head || document.documentElement).appendChild(s); };
  var fileOf = function (w) { var t = window.WPSND, e = t && t.W[keyOf(w)]; return e ? AU + '../../' + t.D[e[0]] + e[1] + '.mp3' : ''; };
  window.WPFILE = fileOf;
  var tts = function (t, fin) { try { var S = window.speechSynthesis; if (!S || !window.SpeechSynthesisUtterance) { fin(); return; } S.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .85; u.onend = u.onerror = function () { fin(); }; setTimeout(function () { try { S.speak(u); } catch (e) { fin(); } }, 60); } catch (e) { fin(); } };
  setTimeout(function () { loadW(); }, 1800);   /* 網頁打開以後在背後先載好，點了不用等 */
  var stopA = function () { GEN++; PT++; PL.onended = PL.onerror = null; try { PL.pause(); } catch (e) {} A1 = null; [].forEach.call(box.querySelectorAll('.ckgo'), function (x) { x.classList.remove('ckgo'); }); var g = document.getElementById('wpG'); if (g) g.classList.remove('whole'); [].forEach.call(box.querySelectorAll('.wpl.hd'), function (x) { x.classList.remove('hd'); }); var sp = document.getElementById('wpSP'); if (sp) sp.classList.remove('on'); var bb = document.getElementById('wpB'); if (bb) bb.classList.remove('on'); [].forEach.call(box.querySelectorAll('.wprh,.wprs'), function (x) { x.classList.remove('wprh', 'wprs'); }); if (g) g.classList.remove('fin'); box.classList.remove('mhe1'); [].forEach.call(box.querySelectorAll('.hu,.hup'), function (x) { x.classList.remove('hu', 'hup'); }); var hb = document.getElementById('wpH'); if (hb) hb.classList.remove('on'); var hc = document.getElementById('wpHC'); if (hc && hc.innerHTML) { hc.innerHTML = ''; } };
  var close = function () { clr(); stopA(); try { sylOff(); } catch (e) {} box.classList.remove('on'); try { sayStop(); } catch (e) {} };
  var speak = function (done) { if (!W0) { done && done(); return; } try { sayStop(); } catch (e) {} var f = false, g = GEN, sg = 0, fin = function () { if (f) return; f = true; clearTimeout(sg); done && done(); }, k = keyOf(W0);
    /* 2026-12-07 第七十八次 老師：is 字卡 ＝ 老師 的 錄音（phonics/au/tw_is.mp3，tools/teacher_word78.py）*/
    if (TW[k]) { pf(AU + 'tw_' + k + '.mp3', fin); return; }
    var page = function () { try { if (window.L3AUD) window.say(SK || W0, '', fin); else window.say(W0, null, { done: fin }); } catch (e) { fin(); } sg = setTimeout(fin, 2600); };   /* L3AUD ＝ lesson 引擎（學生 自學 版）：say(字, 聲音, done) */
    if (own(SK || W0) || (SK && window.L3AUD)) { page(); return; }
    loadW(function () { if (g !== GEN) return; var u = fileOf(W0); if (u) { pf(u, function (bad) { if (bad && g === GEN) tts(W0, fin); else fin(); }, 3600); sg = setTimeout(fin, 6000); return; }
      var L = k.split(/[\s-]+/).filter(Boolean).map(fileOf), i = 0; sg = setTimeout(fin, 2600 + 1200 * L.length);
      if (L.length > 1 && L.every(Boolean)) { (function nx() { if (g !== GEN) return; if (i >= L.length) { fin(); return; } pf(L[i++], nx); })(); return; }   /* 片語沒有整句錄音 ＝ 一個字一個字接著唸 */
      if (hasT()) page(); else tts(W0, fin); }); };
  /* 一個 聲音 檔（phonics/au），唸完 或 2.5 秒 才 往 下 */
  var play1 = function (c, g, done) { if (g !== GEN) return; pf(AU + c + '.mp3', function () { if (g !== GEN) return; setTimeout(function () { if (g === GEN) done(); }, 120); }, 2500); };
  var playL = function (L, g, done) { var i = 0; (function nx() { if (g !== GEN) return; if (i >= L.length) { done(); return; } play1(L[i++], g, nx); })(); };
  /* 字母 一欄 ➜ 聲音 碼（IPA ➜ phonics/au 的 s_…）；字 最後 的 b d g k p t m n l ch ＝ 字尾 輕 聲音；母音＋r ＝ ar or er ear air */
  var IP = { 'aɪ': 's_ii', j: 's_y', 'uː': 's_uu', 'ɪ': 's_ih', t: 's_t', w: 's_w', 'iː': 's_ee', 'ð': 's_dh', 'ɛ': 's_eh', 'æ': 's_ae', h: 's_h', 'oʊ': 's_oa', m: 's_m', z: 's_z', 'ɑː': 's_aa', 'ɹ': 's_r', 'ɔː': 's_ao', 'ɜ': 's_er', 'aʊ': 's_ou', f: 's_f', n: 's_n', 'ɡ': 's_g', g: 's_g', 'ʊ': 's_oo', d: 's_d', 'dʒ': 's_j', b: 's_b', 'ə': 's_uh', 'ʌ': 's_uh', 'eɪ': 's_ai', l: 's_l', k: 's_k', p: 's_p', s: 's_s', 'ŋ': 's_ng', v: 's_v', ks: 's_x', 'tʃ': 's_ch', 'θ': 's_th', 'ʃ': 's_sh', 'ɚ': 's_er', 'ʒ': 's_zh', kw: 's_kw' };
  var CODA = { 's_b': 's_eb', 's_d': 's_ed', 's_g': 's_eg', 's_k': 's_ek', 's_p': 's_ep', 's_t': 's_et', 's_m': 's_em', 's_n': 's_en', 's_l': 's_el', 's_ch': 's_ech' };
  var RV = { 's_aa': 's_ar', 's_ao': 's_or', 's_er': 's_er', 's_ih': 's_ear', 's_ee': 's_ear', 's_eh': 's_air' };
  var auOfIp = function (ip) { if (!ip) return []; if (IP[ip]) return [IP[ip]]; var o = [], i = 0, ks = Object.keys(IP).sort(function (a, b) { return b.length - a.length; });
    while (i < ip.length) { var hit = ks.filter(function (k) { return ip.substr(i, k.length) === k; })[0]; if (!hit) { i++; continue; } o.push(IP[hit]); i += hit.length; } return o; };
  var VWL = /^s_(ii|uu|ih|ee|eh|ae|oa|aa|ao|er|ou|oo|uh|ai|oi|ar|or|ear|air)$/;
  var auCols = function (C) { var A = C.map(function (c) { return c.sp ? null : auOfIp(c.ip); }), last = -1;
    A.forEach(function (a, i) { if (a && a.length) last = i; });
    A.forEach(function (a, i) { if (!a || !a.length) return; var nx = A.slice(i + 1).filter(function (x) { return x && x.length; })[0];
      /* 2026-12-07 第七十八次 老師：your、short 拼讀 時 R 沒有 聲音 ➜ 母音 不再 跟 r 合成 一個 聲音（以前 o＋r ＝ s_or、r 不唸），r 自己 唸 s_r */
      if (i === last && a.length && CODA[a[a.length - 1]]) a[a.length - 1] = CODA[a[a.length - 1]];
      /* 2026-12-19 第一百三十二次 老師：英文 單字 最後 一個 字母 是 r ➜ 注音 ㄦ、聲音 也 是 ㄦ（s_rr ＝ 老師 第一百一十三次 錄 的 字尾 r；以前 播 s_r ＝ ㄖㄨ）*/
      if (i === last && a.length && a[a.length - 1] === 's_r') a[a.length - 1] = 's_rr';
      /* 2026-12-19 第一百三十三次（老師 Q7 乙：park、short 這種 r 在 中間 的 字，r 的 聲音 也 改成 ㄦ）：r 的 前面 是 母音、後面 不是 母音（p·ar·k、sh·or·t）＝ ㄦ（s_rr）；
       * r 後面 接 母音（very、orange）、r 前面 是 子音（dream、three）＝ 照舊 ㄖㄨ（s_r）*/
      else if (a.length === 1 && a[0] === 's_r') { var pv = null, j = i - 1; while (j >= 0 && (!A[j] || !A[j].length)) j--; if (j >= 0) pv = A[j][A[j].length - 1]; if (pv && VWL.test(pv) && !(nx && VWL.test(nx[0]))) a[0] = 's_rr'; }
      /* 2026-12-20 第一百四十次 老師：母音 正後方 的 n（注音 ㄋ~：前面 是 母音 聲音、後面 不是 母音 聲音；ten、in、panda、want）＝ 老師 的 錄音 s_nv（檔名「n 在母音正後方 letter sound 2」）；
       * n 後面 接 母音（banana 的 第二個 n）＝ 照舊 s_n；n 前面 是 子音（isn’t、burn）＝ 照舊 */
      var li = a.length - 1; if (a[li] === 's_n' || a[li] === 's_en') { var pn = li > 0 ? a[li - 1] : null; if (!pn) { var k = i - 1; while (k >= 0 && (!A[k] || !A[k].length)) k--; if (k >= 0) pn = A[k][A[k].length - 1]; }
        if (pn && VWL.test(pn) && !(nx && VWL.test(nx[0]))) a[li] = 's_nv'; } });
    for (var i = 1; i < A.length; i++) { if (A[i] && A[i][0] === 's_r') { var j = i - 1; while (j >= 0 && (!A[j] || !A[j].length)) j--; if (j >= 0 && A[j].r) A[i].skip = 1; } }
    return A; };
  var AC = [];
  var MODE = (function () { try { return localStorage.getItem('wpmode') || 'zh'; } catch (e) { return 'zh'; } })();
  var setMode = function (m) { MODE = m; try { localStorage.setItem('wpmode', m); } catch (e) {} box.classList.remove('m0', 'mzh', 'mkk', 'mip', 'mall'); box.classList.add('m' + m);
    [].forEach.call(box.querySelectorAll('#wpSW button'), function (b) { b.classList.toggle('on', b.getAttribute('data-wm') === m); }); fit(); };
  var fit = function () { var G = document.getElementById('wpG'); if (!G || !box.classList.contains('on')) return; var f = Math.min(170, Math.round(innerHeight * .17)); G.style.setProperty('--wf', f + 'px');
    var bw = box.querySelector('.wpb').clientWidth - 40, bh = innerHeight * .94;
    while (f > 40 && (G.scrollWidth > bw || box.querySelector('.wpb').scrollHeight > bh || box.querySelector('.wpb').scrollWidth > box.querySelector('.wpb').clientWidth + 1))   /* 第一百三十二次：長 的 字（badminton）整個 框 左右 多 出 7px ➜ 也 要 縮 */ { f -= 4; G.style.setProperty('--wf', f + 'px'); } };
  box.querySelector('#wpSW').addEventListener('click', function (e) { var b = e.target.closest('[data-wm]'); if (b) setMode(b.getAttribute('data-wm')); });
  /* 點 一個 字母 ＝ 那 個 字母 的 聲音（金框、放大、發光）*/
  box.addEventListener('click', function (e) { var L = e.target.closest && e.target.closest('#wpG .wpl[data-n]'); if (!L) return; stopA(); try { sayStop(); } catch (er) {} var n = +L.getAttribute('data-n'), a = AC[n]; if (!a || !a.length) return;
    var g = GEN; L.classList.add('ckgo'); playL(a, g, function () { L.classList.remove('ckgo'); }); });
  /* 2026-12-12 第一百零七次 老師 1（選 甲：兩 個 方向 不同）——兩顆 都 從 第一個 字母 一個 一個 自動 播放，前面 的 留著，最後 柔和 金框＋整個 字 稍微 放大 發亮＋美式 發音：
   〔🔤 拼讀〕看字 ➜ 讀音：字母 先 出來 ➜ 正下方 注音／音標 出來＋唸 那 個 聲音
   〔✏️ 拼字〕聽音 ➜ 寫字：先 唸 聲音＋正下方 注音／音標 出來 ➜ 字母 才 出來
   不 發音 的 字母（灰）：字母＋符號 一起 出來，不 唸 */
  var seq = function (dir) { sylOff(); stopA(); try { sayStop(); } catch (e) {} clr(); var g = GEN, G = document.getElementById('wpG'), k = 0, btn = document.getElementById(dir === 'spell' ? 'wpSP' : 'wpB');
    [].forEach.call(G.querySelectorAll('.wpl,.wpc,.wph'), function (x) { x.classList.add('go'); }); document.getElementById('wpT').classList.add('go');
    var LS = [].slice.call(G.querySelectorAll('.wpl[data-n]')), CS = function (L) { return [].slice.call(G.querySelectorAll('.wpc[data-c="' + L.getAttribute('data-n') + '"]')); };
    LS.forEach(function (L) { [L].concat(CS(L)).forEach(function (x) { x.classList.add('wprh'); }); }); if (btn) btn.classList.add('on');
    var pop = function (xs) { xs.forEach(function (x) { x.classList.remove('wprh'); void x.offsetWidth; x.classList.add('wprs'); }); };
    (function nx() { if (g !== GEN) return;
      if (k >= LS.length) { setTimeout(function () { if (g !== GEN) return; G.classList.add('fin'); speak(function () { if (btn) btn.classList.remove('on'); }); }, 250); return; }
      var L = LS[k++], a = AC[+L.getAttribute('data-n')];
      if (!a || !a.length || a.skip) { pop([L].concat(CS(L))); setTimeout(nx, 520); return; }
      if (dir === 'spell') { pop(CS(L)); L.classList.add('ckgo'); playL(a, g, function () { pop([L]); setTimeout(function () { L.classList.remove('ckgo'); setTimeout(nx, 300); }, 260); }); }
      else { pop([L]); setTimeout(function () { if (g !== GEN) return; pop(CS(L)); L.classList.add('ckgo'); playL(a, g, function () { L.classList.remove('ckgo'); setTimeout(nx, 380); }); }, 380); }
    })(); };

  /* ===== 2026-12-19 第一百三十二次 老師（🔒 永久，lesson/CLAUDE.md 第 23 條）：〔👂 聽音 拼字〕=====
     第一回：先 唸 整個 字 ➜ 從 第一個 聲音 開始，一個 一個 唸 音素；唸 到 哪 一個，那 一個 聲音 的 底線 同時 出現（沒有 字母、沒有 符號）➜「＝ N 個 聲音」
     第二回：先 唸 整個 字 ➜ 再 從 第一個 聲音 唸 一次；唸 到 哪 一個，字母 同時 出現 在 那 條 底線 上（符號 照 右上角 的 開關）➜ 金框＋整個 字 的 美式 發音
     不 發音 的 字母（灰）：第一步 沒有 底線；第二步 跟著 前面 的 字母 一起 出來，不 唸 */
  /* 老師 同 一天 再 指定：每 一回 最 開始 先 唸 一次「整個 字」，再 從 第一個 聲音 開始；旁邊 一顆 切換：〔① ➜ ② 兩回 都 演〕（預設）／〔直接 從 第二回〕（記 在 這 台）*/
  var HR = (function () { try { return localStorage.getItem('wphr') === '2' ? 2 : 1; } catch (e) { return 1; } })();
  var h2Txt = function () { var b = document.getElementById('wpH2'); if (b) b.textContent = HR === 2 ? '現在：直接 第二回 🔁' : '現在：① ➜ ② 兩回 🔁'; };
  var hear = function () { sylOff(); stopA(); try { sayStop(); } catch (e) {} clr(); var g = GEN, G = document.getElementById('wpG'), btn = document.getElementById('wpH'), cap = document.getElementById('wpHC'), k = 0, cnt = 0;
    [].forEach.call(G.querySelectorAll('.wpl,.wpc,.wph'), function (x) { x.classList.add('go'); }); document.getElementById('wpT').classList.add('go');
    var LS = [].slice.call(G.querySelectorAll('.wpl[data-n]')), CS = function (L) { return [].slice.call(G.querySelectorAll('.wpc[data-c="' + L.getAttribute('data-n') + '"]')); };
    var snd = function (L) { var a = AC[+L.getAttribute('data-n')]; return a && a.length && !a.skip ? a : null; }, N = LS.filter(snd).length;
    LS.forEach(function (L) { [L].concat(CS(L)).forEach(function (x) { x.classList.add('wprh'); }); }); box.classList.add('mhe1'); if (btn) btn.classList.add('on');
    var say1 = function (t) { cap.innerHTML = t; fit(); };
    var pop = function (xs) { xs.forEach(function (x) { x.classList.remove('wprh'); void x.offsetWidth; x.classList.add('wprs'); }); };
    var wait = function (fn, ms) { T.push(setTimeout(function () { if (g === GEN) fn(); }, ms)); };
    var whole = function (fn) { speak(function () { wait(fn, 450); }); };   /* 先 唸 整個 字 */
    var r2 = function () { k = 0; cnt = 0; say1('<span>第二回 🔊 先 聽 整個 字 ➜ 👂 每 一個 聲音 ＝ 哪 個 字母？</span>'); fit(); whole(function () { box.classList.remove('mhe1'); s2(); }); };
    if (HR === 2) { LS.forEach(function (L) { if (snd(L)) { L.classList.remove('wprh'); L.classList.add('hu'); } }); r2(); return; }
    say1('<span>第一回 🔊 先 聽 整個 字 ➜ 👂 有 幾 個 聲音？</span>'); fit(); whole(s1);
    function s1() { if (g !== GEN) return;
      if (k >= LS.length) { say1('<span>👂 一共</span><b class="hn">' + N + '</b><span>個 聲音</span>'); wait(r2, 1500); return; }
      var L = LS[k++], a = snd(L); if (!a) { s1(); return; }
      cnt++; L.classList.remove('wprh'); L.classList.add('hu', 'hup'); say1('<span>第一回 👂 只 用 耳朵 聽</span><b class="hn">' + cnt + '</b>');
      playL(a, g, function () { L.classList.remove('hup'); wait(s1, 420); }); }
    function s2() { if (g !== GEN) return;
      if (k >= LS.length) { wait(function () { G.classList.add('fin'); say1('<b class="hn">' + N + '</b><span>個 聲音 ➜ 拼 出 這 個 字</span>'); speak(function () { if (btn) btn.classList.remove('on'); }); }, 250); return; }
      var L = LS[k++], a = snd(L);
      if (!a) { pop([L].concat(CS(L))); wait(s2, 420); return; }
      L.classList.remove('hu', 'hup', 'wprh'); void L.offsetWidth; L.classList.add('wprs', 'ckgo'); pop(CS(L));
      playL(a, g, function () { L.classList.remove('ckgo'); wait(s2, 420); }); } };

  /* ===== 2026-12-12 第一百零八次 老師：〔🎵 音節＋重音〕（資料 window.SYLMAP ＝ lesson/_syl.js：每 欄「音節 號碼＋角色」）=====
     ① 母音 聲音 一個 一個 點 亮（白 點＋唸 那 個 母音）➜「● ● ● ＝ 3 個 音節」② 音節 之間 拉開 ③ 重音 母音 變 高 變 大＋唸 整個 字（高 大 長）
     ④ 非重音 的 母音 字母 變 黃（第一百零九次 老師：一律 黃，不 只 ㄜ；正下方 注音／音標 也 黃底） ➜〔📝 練一練〕3 題（老師 丙：幾 個 音節／重音 在 哪 一節／哪 個 母音 唸 ㄜ）；這 個 模式 黃底（唸 名字）先 拿掉（老師 甲）*/
  var SY = null, VW = { s_ae: 1, s_eh: 1, s_ih: 1, s_aa: 1, s_ao: 1, s_uh: 1, s_ee: 1, s_uu: 1, s_ii: 1, s_oa: 1, s_ai: 1, s_ou: 1, s_oo: 1, s_er: 1, s_ar: 1, s_or: 1, s_ear: 1, s_air: 1, s_oy: 1 };
  var sylOf = function (C) { var SM = window.SYLMAP || {}, ks = {}; C.forEach(function (c) { if (!c.sp && c.wk) ks[c.wk] = 1; }); var K = Object.keys(ks); if (K.length !== 1 || C.some(function (c) { return c.sp; })) return null;
    var code = SM[K[0]] || SM[String(K[0]).toLowerCase()]; if (!code) return null; var R = code.match(/\d[A-Za-z-]\+?/g) || [], idx = []; C.forEach(function (c, n) { idx.push(n); }); if (R.length !== idx.length) return null;
    var o = { s: [], r: [], N: [] }; R.forEach(function (x, i) { var sI = +x[0], r = x.slice(1); o.s.push(sI); o.r.push(r);
      if (/^[SyvnN]$/.test(r)) o.N.push({ n: i, s: sI, S: /^[SN]$/.test(r), c: [i], y: r === 'y', vl: /^[Syv]$/.test(r), un: /^[yv]$/.test(r) }); else if (/\+$/.test(r) && o.N.length) { var q = o.N[o.N.length - 1]; q.c.push(i); if (r === 'y+') q.y = true; } });
    o.cnt = o.N.length; o.st = (o.N.filter(function (q) { return q.S; })[0] || {}).s; return o; };
  var LE = function (n) { return document.querySelector('#wpG .wpl[data-n="' + n + '"]'); }, CE = function (n) { return [].slice.call(document.querySelectorAll('#wpG .wpc[data-c="' + n + '"]')); };
  var mkDot = function (q, k) { var L = LE(q.n); if (!L || L.querySelector('.sdot')) return; var d = document.createElement('span'); d.className = 'sdot' + (q.S && SY.cnt > 1 ? ' S' : ''); d.innerHTML = '<b>' + k + '</b>'; L.appendChild(d); };
  var mkGap = function () { SY.s.forEach(function (sI, i) { if (i && sI !== SY.s[i - 1]) { var L = LE(i); if (L) L.classList.add('sb'); CE(i).forEach(function (x) { x.classList.add('sb'); }); } }); };
  var mkUp = function () { SY.N.forEach(function (q) { if (q.S) q.c.forEach(function (i) { var L = LE(i); if (L) L.classList.add('sS'); }); }); };
  var mkY1 = function (q) { q.c.forEach(function (i) { var L = LE(i); if (L && /[aeiouy]/i.test(L.textContent)) { L.classList.add('sy'); CE(i).forEach(function (x) { x.classList.add('syc'); }); } }); };
  var mkY = function () { SY.N.forEach(function (q) { if (q.un) q.c.forEach(function (i) { var L = LE(i); if (L && /[aeiouy]/i.test(L.textContent)) { L.classList.add('sy'); CE(i).forEach(function (x) { x.classList.add('syc'); }); } }); }); };
  var clrMk = function () { [].forEach.call(box.querySelectorAll('.sdot'), function (x) { x.remove(); }); [].forEach.call(box.querySelectorAll('.sb,.sS,.sy,.syc,.sP'), function (x) { x.classList.remove('sb', 'sS', 'sy', 'syc', 'sP'); }); };
  var sylOff = function () { box.classList.remove('msy', 'mpr'); var b = document.getElementById('wpY'); if (b) b.classList.remove('on'); clrMk(); var P = document.getElementById('wpYP'); if (P) P.innerHTML = ''; };
  var vowAu = function (q) { var a = []; q.c.forEach(function (i) { (AC[i] || []).forEach(function (x) { if (VW[x]) a.push(x); }); }); return a; };
  var chunks = function () { var T = []; SY.s.forEach(function (sI, i) { var L = LE(i); T[sI] = (T[sI] || '') + (L ? L.firstChild ? L.firstChild.textContent : L.textContent : ''); }); return T; };
  var dotsTxt = function () { var h = ''; for (var i = 0; i < SY.cnt; i++) h += '<i></i>'; return h + ' ＝ ' + SY.cnt + ' 個 音節'; };
  var legend = function () { var V = SY.N.filter(function (q) { return q.S; })[0], Lv = V && LE(V.n), Y = SY.N.filter(function (q) { return q.un; })[0], Ly = Y && LE(Y.c.filter(function (i) { var L = LE(i); return L && /[aeiouy]/i.test(L.textContent); })[0]);
    return '<span id="wpL1">' + dotsTxt().replace(' ＝ ', '&nbsp;＝ ') + '</span>' +
      (SY.cnt > 1 ? '<span id="wpL2"><b class="kS">' + esc(Lv ? Lv.firstChild.textContent : '') + '</b>高 大 長 ＝ 重音</span>' : '') +
      (Ly ? '<span id="wpL3"><b class="ky">' + esc(Ly.firstChild.textContent) + '</b>黃 ＝ 輕 輕 唸（不是 重音）</span>' : ''); };
  var sylShow = function (P) { P.innerHTML = '<div class="wpyl">' + legend() + '</div><div class="wpq" id="wpQ"><div class="qo"><button type="button" id="wpQgo">📝 練一練</button></div></div>';
    [].forEach.call(P.querySelectorAll('.wpyl span'), function (x) { x.classList.add('go'); }); document.getElementById('wpQgo').onclick = quiz; fit(); };
  var sylRun = function () { clr(); stopA(); try { sayStop(); } catch (e) {} sylOff(); if (!SY) return; var g = GEN, G = document.getElementById('wpG'), P = document.getElementById('wpYP');
    box.classList.add('msy'); document.getElementById('wpY').classList.add('on'); [].forEach.call(G.querySelectorAll('.wpl,.wpc,.wph'), function (x) { x.classList.add('go'); });
    P.innerHTML = '<div class="wpyl"></div>'; fit(); var Lg = P.querySelector('.wpyl'), k = 0;
    var chip = function (h) { var sp = document.createElement('span'); sp.innerHTML = h; Lg.appendChild(sp); void sp.offsetWidth; sp.classList.add('go'); fit(); };
    var step = function (fn, ms) { T.push(setTimeout(function () { if (g === GEN) fn(); }, ms)); };
    (function dot() { if (g !== GEN) return; if (k >= SY.cnt) { chip(dotsTxt()); step(gap, 700); return; } var q = SY.N[k++]; mkDot(q, k);
      /* 第一百零九次 老師：唸 到 這 個 母音 ＝ 字母 發光；重音 ＝ 同時 變 大 變 高；非重音 母音 字母 ＝ 同時 變 黃（大小 不變）*/
      if (q.S) q.c.forEach(function (i) { var L = LE(i); if (L) L.classList.add('sS'); }); else if (q.un) mkY1(q);
      var Lq = q.c.map(LE).filter(function (L) { return L && (q.S || /[aeiouy]/i.test(L.textContent)); }); Lq.forEach(function (L) { L.classList.add('sP'); });
      var off = function () { Lq.forEach(function (L) { L.classList.remove('sP'); }); };
      var a = vowAu(q); if (a.length) playL(a, g, function () { off(); step(dot, 220); }); else T.push(setTimeout(function () { off(); if (g === GEN) dot(); }, 650)); })();
    function gap() { mkGap(); step(up, 900); }
    function up() { if (SY.cnt > 1) { mkUp(); var V = SY.N.filter(function (q) { return q.S; })[0], Lv = LE(V.n); chip('<b class="kS">' + esc(Lv ? Lv.firstChild.textContent : '') + '</b>高 大 長 ＝ 重音'); }
      else mkUp(); speak(function () { step(yel, 450); }); }
    function yel() { if (SY.N.some(function (q) { return q.un; })) { mkY(); var P3 = legend().match(/<span id="wpL3">([\s\S]*?)<\/span>$/); if (P3) chip(P3[1]); step(fin, 900); } else fin(); }
    function fin() { sylShow(P); }
  };
  /* 📝 練一練 — 2026-12-12 第一百零九次 老師（第二次 指定 的 出題 方式）：
     題目 ＝ 學生 沒 學過 的 新 單字（lesson/_sylprac.js，CMU 美式 字典 核對）；一次 3 個 字（同 一台 先 出 沒 練過 的；至少 1 個 重音 不在 第一節、1 個 ≧ 3 節）。
     先 不 看 字（只 聽 美式 語音，〔🔊 再 聽〕不限 次數）➜ ① 有 幾 個 音節？② 重音 在 第 幾 節？（● • • 大 點 ＝ 重音）③ 重音節 的 母音 唸 什麼？（雙語 注音，4 選 1，錯 的 是 容易 搞混 的 母音）
     答對 ＝ 綠框；答錯 ＝ 紅框＋綠框 標 出 正確 答案＋寫 出 正確 答案。三題 答 完 ➜ 公布 英文 單字＋秒懂 動畫 統整（字母 ➜ 母音 白 點＋唸 ➜ 切開 ➜ 重音 高 大＋唸 整字 ➜ 重音 母音 正下方 雙語 注音＋唸 ➜ 中文）。*/
  var PR = window.SYPRAC || [], VZ = window.SYVZ || {}, CF = window.SYCF || {}, SNDV = { 'ə': 's_uh' };
  var prPick = function () { var U = []; try { U = JSON.parse(localStorage.getItem('sypu') || '[]'); } catch (e) {}
    var un = PR.filter(function (p) { return U.indexOf(p[0]) < 0; }); if (un.length < 3) { U = []; un = PR.slice(); }
    var mix = function (L) { return L.map(function (p) { return [Math.random(), p]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); };
    un = mix(un); var n = function (p) { return (p[1].match(/\[/g) || []).length; };
    var a = un.filter(function (p) { return p[2] > 0; })[0] || un[0], b = un.filter(function (p) { return p !== a && n(p) >= 3; })[0] || un.filter(function (p) { return p !== a; })[0], c = un.filter(function (p) { return p !== a && p !== b; })[0];
    var L = mix([a, b, c]); L.forEach(function (p) { U.push(p[0]); }); try { localStorage.setItem('sypu', JSON.stringify(U)); } catch (e) {} return L; };
  /* '[a]·v[o]·c[a]·d[o]' ➜ 字母 [{c, s 第幾 節, k 第幾 個 母音 聲音（-1 ＝ 不是）}] */
  var prParse = function (p) { var o = [], s = 0, inN = false; p[1].split('').forEach(function (ch) { if (ch === '·') { s++; return; } if (ch === '[') { inN = true; return; } if (ch === ']') { inN = false; return; } o.push({ c: ch, s: s, k: inN ? s : -1 }); }); return o; };
  var zq = function (z) { return '<span class="zqt v"><i class="z">' + esc(z[0]) + (z[1] ? '<sup>' + esc(z[1]) + '</sup>' : '') + '</i></span>'; };
  var quiz = function () { stopA(); clr(); clrMk(); var g = GEN, P = document.getElementById('wpYP'), ok = 0, tot = 0, wi = 0, WL = prPick(), step = function (fn, ms) { T.push(setTimeout(function () { if (g === GEN) fn(); }, ms)); };
    if (!WL[2]) return;
    box.classList.add('msy', 'mpr'); document.getElementById('wpY').classList.add('on');
    var word = function () { if (g !== GEN) return; if (wi >= WL.length) return end();
      var p = WL[wi++], Ls = prParse(p), cnt = (p[1].match(/\[/g) || []).length, st = p[2], CH = p[1].replace(/[\[\]]/g, '').split('·'), sv = p[7];
      var LE2 = function (i) { return P.querySelector('.spw .wpl[data-i="' + i + '"]'); };
      var nucl = function (k) { return Ls.map(function (l, i) { return l.k === k ? i : -1; }).filter(function (i) { return i >= 0; }); };
      /* 每 個 母音 聲音 的 KK（從 欄 的 注音 資料）*/
      var nKK = []; (function () { var at = 0, colAt = []; p[6].forEach(function (col) { for (var j = 0; j < col[0].length; j++) colAt.push(col); });
        for (var k = 0; k < cnt; k++) { var col = colAt[nucl(k)[0]], v = (col[2].filter(function (t) { return t[2] === 'v'; })[0] || [])[3]; nKK.push(v); } })();
      var sndOf = function (kk) { return (VZ[kk] && VZ[kk][2]) || SNDV[kk] || 's_uh'; };
      var hear = function (n, cb) { var L = []; for (var j = 0; j < n; j++) L.push('sy_' + p[0]); playL(L, g, cb || function () {}); };
      var pat = function (k) { var h = '<span class="spd">'; for (var j = 0; j < cnt; j++) h += j === k ? '<i class="S"></i>' : '<i></i>'; return h + '</span><small>第 ' + (k + 1) + ' 節</small>'; };
      var dots = function () { var h = ''; for (var i = 0; i < cnt; i++) h += '<i></i>'; return h + ' ＝ ' + cnt + ' 個 音節'; };
      /* ③ 選項：正確 ＋ 3 個 容易 搞混 的（注音 一定 不 一樣）*/
      var O3 = [sv], seen = {}; seen[VZ[sv].slice(0, 2).join()] = 1; (CF[sv] || []).concat(Object.keys(VZ)).forEach(function (k) { if (O3.length >= 4 || !VZ[k]) return; var key = VZ[k].slice(0, 2).join(); if (seen[key]) return; seen[key] = 1; O3.push(k); });
      O3 = O3.map(function (k) { return [Math.random(), k]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
      var Q = [{ q: '有 幾 個 音節？', o: [1, 2, 3, 4, 5].slice(0, Math.max(4, cnt + 1)).map(function (x) { return { h: String(x), ok: x === cnt }; }), done: function () { return '<span class="spdt">' + dots() + '</span>'; } },
        { q: '重音（高 大 長）在 第 幾 節？', o: CH.map(function (t, k) { return { h: pat(k), ok: k === st, cl: 'spo2' }; }), done: function () { hear(1); return '第 ' + (st + 1) + ' 節 是 重音'; } },
        { q: '重音節 的 母音 唸 什麼？', o: O3.map(function (k) { return { h: zq(VZ[k]), ok: k === sv, cl: 'spo3' }; }), done: function () { playL([sndOf(sv)], g, function () {}); return '重音節 的 母音 ＝ ' + zq(VZ[sv]); } }];
      var qi = 0;
      P.innerHTML = '<div class="sph">🆕 新 單字 ' + wi + '／' + WL.length + '<button type="button" class="sphe" id="spHe">🔊 再 聽</button></div>' +
        '<div class="spw spm" aria-label="先 聽，不 看 字"><span class="spmq">👂 先 聽，不 看 字</span></div><div class="spz"></div><div class="spq"></div>';
      document.getElementById('spHe').onclick = function () { hear(1); }; fit();
      var Qb = P.querySelector('.spq');
      var ask = function () { if (g !== GEN) return; if (qi >= Q.length) return reveal();
        var x = Q[qi++]; tot++;
        Qb.innerHTML = '<div class="wpq"><div class="qq">' + qi + '／3　' + x.q + '</div><div class="qo">' + x.o.map(function (o, i) { return '<button type="button" data-i="' + i + '"' + (o.cl ? ' class="' + o.cl + '"' : '') + '>' + o.h + '</button>'; }).join('') + '</div><div class="qr"></div></div>'; fit();
        var B = [].slice.call(Qb.querySelectorAll('.qo button')), lock = 0;
        B.forEach(function (b) { b.onclick = function () { if (lock) return; lock = 1; var o = x.o[+b.getAttribute('data-i')], R = Qb.querySelector('.qr');
          if (o.ok) { ok++; b.classList.add('ok'); R.innerHTML = '✔ 答對！' + x.done(); step(ask, 2000); }
          else { b.classList.add('ng'); x.o.forEach(function (oo, i) { if (oo.ok) B[i].classList.add('ok'); }); R.classList.add('ng'); R.innerHTML = '✖ 正確 答案：' + x.done(); step(ask, 3200); } fit(); }; }); };
      /* 三題 答 完：公布 英文 單字＋秒懂 動畫 統整 */
      var reveal = function () { if (g !== GEN) return; var W = P.querySelector('.spw'); W.classList.remove('spm');
        W.innerHTML = Ls.map(function (l, i) { return '<span class="wpl" data-i="' + i + '">' + esc(l.c) + '</span>'; }).join('');
        P.querySelector('.spz').innerHTML = ''; Qb.innerHTML = '<div class="wpyl" id="spL"><span class="go">🎉 答案 揭曉！</span></div>'; fit();
        var Lg = document.getElementById('spL'), chip = function (h) { var sp = document.createElement('span'); sp.innerHTML = h; Lg.appendChild(sp); void sp.offsetWidth; sp.classList.add('go'); fit(); };
        var i = 0; (function let1() { if (g !== GEN) return; if (i < Ls.length) { LE2(i++).classList.add('go'); step(let1, 120); return; } hear(1, function () { step(dot0, 400); }); })();
        var k = 0; function dot0() { if (k >= cnt) { chip('<span class="spdt">' + dots() + '</span>'); step(gap, 700); return; } var q = k++, L = LE2(nucl(q)[0]), d = document.createElement('span'); d.className = 'sdot'; d.innerHTML = '<b>' + (q + 1) + '</b>'; L.appendChild(d);
          /* 第一百一十四次 老師：唸到 哪 個 母音 字母，那 個 字母 放大 發亮；重音 的 一直 大 亮，非 重音 的 唸完 退回（最後 fin 再 縮小 變 黃）*/
          var Jq = nucl(q); Jq.forEach(function (j) { LE2(j).classList.add('pk'); });
          playL([sndOf(nKK[q])], g, function () { Jq.forEach(function (j) { var e = LE2(j); e.classList.remove('pk'); if (q === st) e.classList.add('sG'); }); step(dot0, 220); }); }
        function gap() { Ls.forEach(function (l, j) { if (j && l.s !== Ls[j - 1].s) LE2(j).classList.add('sb'); }); step(up, 900); }
        function up() { nucl(st).forEach(function (j) { LE2(j).classList.add('sS'); }); var d0 = LE2(nucl(st)[0]).querySelector('.sdot'); if (d0) d0.classList.add('S');
          chip('第 ' + (st + 1) + ' 節「' + esc(CH[st]) + '」＝ 重音（高 大 長）'); hear(1, function () { step(zy, 500); }); }
        function zy() { var J = nucl(st), a = LE2(J[0]).getBoundingClientRect(), b = LE2(J[J.length - 1]).getBoundingClientRect(), wr = W.getBoundingClientRect(), s2 = W.querySelector('.spzq');
          if (!s2) { s2 = document.createElement('span'); s2.className = 'spzq'; W.appendChild(s2); } s2.innerHTML = zq(VZ[sv]); s2.style.left = ((a.left + b.right) / 2 - wr.left) + 'px'; void s2.offsetWidth; s2.classList.add('go');
          chip('<b class="kS">' + esc(J.map(function (j) { return Ls[j].c; }).join('')) + '</b>唸 ' + zq(VZ[sv])); playL([sndOf(sv)], g, function () { step(fin, 500); }); }
        function fin() { Ls.forEach(function (l, j) { if (l.k >= 0 && l.k !== st && /[aeiouy]/i.test(l.c)) LE2(j).classList.add('v'); });
          P.querySelector('.spz').innerHTML = esc(p[5]) + ' ' + esc(p[4]); hear(1);
          var bt = document.createElement('div'); bt.className = 'wpq'; bt.innerHTML = '<div class="qo"><button type="button" id="spRe">🔁 再 看 一次</button><button type="button" id="spNx">' + (wi < WL.length ? '▶ 下一個 新 字' : '📊 看 成績') + '</button></div>';
          Qb.appendChild(bt); document.getElementById('spNx').onclick = function () { stopA(); clr(); g = GEN; word(); };
          document.getElementById('spRe').onclick = function () { stopA(); clr(); g = GEN; reveal(); }; fit(); }
      };
      hear(2); ask(); };
    var end = function () { box.classList.remove('mpr'); P.innerHTML = '<div class="wpq"><div class="qq">' + (ok === tot ? '🎉 ' : '') + '3 個 新 字：答對 ' + ok + '／' + tot + '</div><div class="qo"><button type="button" id="wpQa">🔁 再 練 3 個 新 字</button><button type="button" id="wpQb">🎬 再 看 動畫</button></div></div>';
      document.getElementById('wpQa').onclick = quiz; document.getElementById('wpQb').onclick = sylRun; fit(); };
    word(); };
  document.getElementById('wpY').onclick = sylRun;
  var blend = function () { seq('blend'); }, spell = function () { seq('spell'); }, reveal = blend;
  window.WPREVEAL = reveal;
  box.addEventListener('click', function () { unlock(); }, true);
  box.addEventListener('click', function (e) { e.stopPropagation(); if (e.target === box) close(); });
  box.querySelector('.wpx').onclick = close; document.getElementById('wpC').onclick = close; document.getElementById('wpS').onclick = function () { stopA(); speak(); }; document.getElementById('wpB').onclick = blend; document.getElementById('wpSP').onclick = spell; document.getElementById('wpH').onclick = hear; document.getElementById('wpH2').onclick = function () { HR = HR === 2 ? 1 : 2; try { localStorage.setItem('wphr', String(HR)); } catch (e) {} h2Txt(); hear(); };
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('on')) close(); });
  /* 一個 字（或 片語）➜ 欄：[{l 字母, k 顏色, t:[{z html, k, p}]}]；片語 中間 空 一欄 */
  var cols = function (w) { var Z = window.ZYMAP || {}, out = [];
    var one = function (x) { var h = Z[x] || Z[x.toLowerCase()]; if (!h) return false; var wk = Z[x] ? x : x.toLowerCase(); var d = document.createElement('div'); d.innerHTML = h;
      [].forEach.call(d.children, function (q) { if (!q.classList.contains('zq')) return; var b = q.querySelector('b'); var k = ['v', 'nm', 'x', 'dg', 'apo', 'c'].filter(function (c) { return q.classList.contains(c); })[0] || '';
        if (q.classList.contains('gsp')) { out.push({ l: ' ', sp: 1 }); return; }
        out.push({ wk: wk, l: b ? b.textContent : '', k: k, t: [].map.call(q.querySelectorAll('.zqt'), function (t) { return t.outerHTML; }), kk: [].map.call(q.querySelectorAll('.zqt .k'), function (t) { return t.textContent; }).join(''), ip: [].map.call(q.querySelectorAll('.zqt .p'), function (t) { return t.textContent; }).join('') }); });
      return true; };
    var parts = String(w).replace(/[.,?!]+$/g, '').replace(/’/g, "'").split(/([\s-])/).filter(function (x) { return x !== ''; });
    if (one(String(w).replace(/[.,?!]+$/g, '').replace(/’/g, "'"))) return out;
    out = []; var ok = true;
    parts.forEach(function (p) { if (/^\s$/.test(p)) { out.push({ l: ' ', sp: 1 }); return; } if (p === '-') { out.push({ l: '-', sp: 1 }); return; } var m = /^(.+?)('.+)$/.exec(p), f = function (y) { return Z[y] || Z[y.toLowerCase()]; }; if (m && !f(p) && f(m[1]) && f(m[2])) { one(m[1]); one(m[2]); return; }   /* 第九十五次：He’s ＝ He ＋ ’s */
      if (!one(p)) { ok = false; out.push({ l: p, k: '', t: [], kk: '', ip: '' }); } });
    return out; };
  window.WPOP = function (w, zh, ic, sk) {
    clr(); stopA(); unlock(); W0 = String(w || '').trim(); SK = sk || ''; if (!W0) return;
    sylOff(); var C = cols(W0); AC = auCols(C); SY = sylOf(C); document.getElementById('wpY').style.display = SY ? '' : 'none'; document.getElementById('wpH2').style.display = document.getElementById('wpH').style.display = AC.some(function (a) { return a && a.length && !a.skip; }) ? '' : 'none'; h2Txt();   /* 這 一頁 的 字典 查不到 這 個 字 的 聲音 ＝ 不 放〔👂 聽音 拼字〕*/ var G = document.getElementById('wpG'), h = '';
    /* 第 1 欄 ＝ 標題（英文 ／ 雙語 注音 ／ KK ／ IPA）*/
    h += '<span class="wph" style="grid-row:1"></span><span class="wph zh" style="grid-row:2">雙語 注音</span><span class="wph kk" style="grid-row:3">KK</span><span class="wph ip" style="grid-row:4">IPA</span>';
    C.forEach(function (c, n) {
      var r = function (row, inner, cls) { return '<span ' + (cls ? 'class="' + cls + '" ' : '') + 'style="grid-row:' + row + '">' + inner + '</span>'; };
      if (c.sp) { h += r(1, '<span class="wpl">' + (c.l === '-' ? '-' : '&nbsp;') + '</span>') + r(2, '') + r(3, '') + r(4, ''); return; }
      h += '<span class="wpl ' + c.k + '" data-n="' + n + '" style="grid-row:1">' + esc(c.l) + '</span>' +
        '<span class="wpc zh" data-c="' + n + '" style="grid-row:2">' + c.t.join('') + '</span>' + '<span class="wpc kk" data-c="' + n + '" style="grid-row:3">' + c.t.join('') + '</span>' + '<span class="wpc ip" data-c="' + n + '" style="grid-row:4">' + c.t.join('') + '</span>';
    });
    G.innerHTML = h; document.getElementById('wpZ').textContent = zh || ''; var I = document.getElementById('wpI'); I.innerHTML = ic || '';
    var Tt = document.getElementById('wpT'); Tt.classList.remove('go');
    box.classList.add('on'); G.classList.remove('whole');
    /* 字 愈 大 愈 好，但 一定 放得下（直 的 iPad 也 是）*/
    setMode(MODE);
    /* 動畫：字母 一個 一個 ➜ 注音 ➜ KK ➜ IPA ➜ 中文＋圖示 */
    var L = G.querySelectorAll('.wpl'), d = 0;
    [].forEach.call(L, function (x) { T.push(setTimeout(function () { x.classList.add('go'); }, d)); d += 110; });
    speak();
    ['zh', 'kk', 'ip'].forEach(function (k, j) { var at = d + 250 + j * 650;
      T.push(setTimeout(function () { G.querySelectorAll('.wph')[j + 1].classList.add('go'); [].forEach.call(G.querySelectorAll('.wpc.' + k), function (x) { x.classList.add('go'); }); }, at)); });
    T.push(setTimeout(function () { Tt.classList.add('go'); }, d + 250 + 3 * 650));
  };
  /* 第七十七次 老師：三、四年級 學生 自學 版（lesson 引擎）：點 秒懂 動畫 的 英文 字（.w[data-w]）＝ 打開（動畫 先 暫停）*/
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return; if (window.WPZOOM) return;   /* 第一百零二次：改 成〔🔍〕才 打開（lesson/_wpzoom.js）*/ var k = t.closest('#ani #card .w[data-w]'); if (!k || t.closest('button,#wpop')) return;
    var w = k.getAttribute('data-w') || ''; if (!/[A-Za-z]/.test(w) || /^’/.test(w)) return;
    var pb = document.getElementById('cPause'); if (pb && window.A && A.busy && !A.pause) pb.click();
    var z = k.querySelector('.zh'), kk = k.getAttribute('data-k') || ''; window.WPOP(w, z ? z.textContent.trim() : '', '', kk === 'i' ? 'I' : kk);
  });
  /* 老師 上課 版：點 卡片 上 的 英文 字（.tk）＝ 打開（引擎 本來 就 會 唸 那 個 字 ➜ 這裡 再 唸 一次 的 時候 先 停）*/
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    if (window.WPZOOM) return;   /* 第九十五次 E 老師 乙：句型卡、Review 1、單字 網站 ＝ 點 字 照舊 唸，旁邊〔🔍〕才 打開（lesson/_wpzoom.js）*/
    var k = t.closest('#card .tk[data-w]'); if (!k || t.closest('button,.sub,.chip,#wpop')) return;
    var w = k.getAttribute('data-w') || ''; if (!/[A-Za-z]/.test(w) || /_/.test(w)) return;
    var z = k.querySelector('.zh'), ic = k.querySelector('.ic');
    window.WPOP(w, z ? z.textContent.trim() : '', ic ? ic.innerHTML : '');
  });
};
/* 第一百零八次：〔🎵 音節＋重音〕的 資料（lesson/_syl.js；全部 _zy.js＋phonics/_book.js 的 字）*/
const SYLMAP = (function () { const SL = require('./_syl.js'), Z = require('./_zy.js'), B = require('../phonics/_book.js'), M = {};
  [...new Set([...Object.keys(Z.W), ...Object.keys(B.W || {}), ...Object.keys(B.WX || {})])].forEach(w => { const c = SL.syl(w); if (c) M[w] = c.replace(/ /g, ''); }); return M; })();
const SYP = require('./_sylprac.js'), SYPRAC = SYP.LIST;
const HTML = '<script>/* 🔍 lesson/_wpop.js */\nwindow.SYLMAP=Object.assign(window.SYLMAP||{},' + JSON.stringify(SYLMAP) + ');window.SYPRAC=' + JSON.stringify(SYPRAC) + ';window.SYVZ=' + JSON.stringify(SYP.VZ) + ';window.SYCF=' + JSON.stringify(SYP.CONF) + ';(' + JS.toString() + ')();</script>';
/* 第七十七次：點 字母 的 聲音 ＝ phonics/au（base ＝ 從 這 一頁 到 phonics/au/ 的 路）*/
const html = base => '<script>window.WPAU=' + JSON.stringify(base || '../../phonics/au/') + '</script>' + HTML;
module.exports = { CSS, HTML, html, SYLMAP };
