/* vs/_pmdemo.js — ⚔️ 5 種 玩法 秒懂 動畫（2026-12-14 第一百一十八次；老師：讓 老師 和 學生 秒懂 新 遊戲 的 玩法）
 * 一個 玩法 一段 示範：例句 She is tall.，👆 手指 自己 點，約 4.5 秒 一輪 一直 重播（只 用 CSS 動畫，沒有 聲音）。
 * 用 在：① vs/pm.html（老師 大螢幕〔🎬 玩法 秒懂 動畫〕、在家 看）② 平板 開場 說明（`_vs.js` intro：老師 選 了 哪 一種 就 演 哪 一種）
 * 只 改 這裡 的 字 和 動畫；玩法 本身 在 `_vs.js` PMS。 */
const PMD = {
  ORD: ['dragon', 'tf', 'spot', 'train', 'balloon'],
  NAME: { dragon: ['🐉', '魔龍 撈星'], tf: ['⚡', '閃電 真假'], spot: ['🔍', '找碴 大師'], train: ['🚂', '句子 列車'], balloon: ['🎈', '魔法 氣球'], auto: ['🔀', '每 回合 自動 換'] },
  STEP: {
    dragon: ['星星 帶著 答案 飄 過來', '👆 點 <b>對</b> 的 那一顆', '✔ 對 了 ＝ 星星 收進 魔龍 的 寶藏'],
    tf: ['一次 只 出 <b>一個</b> 答案', '想一想：這 個 答案 對 嗎？', '👆 按 ⭕ 對 或 ❌ 不對'],
    spot: ['句子 裡 有 <b>一個</b> 字 錯 了', '① 👆 點 錯 的 那 個 字', '② 👆 選 對 的 字 換 上去'],
    train: ['車廂 的 順序 亂 了', '👆 點 兩節 車廂 ＝ 交換', '排好 了 按〔🚂 開車〕'],
    balloon: ['氣球 帶著 答案 往上 飄', '👆 在 飛走 以前 點 <b>對</b> 的', '✔ 對 了 ＝ 氣球 變成 煙火'],
    auto: ['每 一回合 換 一種 玩法', '🐉 ➜ ⚡ ➜ 🔍 ➜ 🚂 ➜ 🎈 ➜ 再 從 頭', '題目、計分 都 一樣']
  },
  CSS: '.pmd{position:relative;width:100%;max-width:760px;height:clamp(170px,30vh,300px);margin:0 auto;border-radius:20px;background:linear-gradient(#1B2550,#0E1430);border:3px solid #6A7BD6;overflow:hidden;font-family:Andika,system-ui,sans-serif}' +
    '.pmd .q{position:absolute;left:0;right:0;top:6%;text-align:center;color:#FFF8E1;font-weight:800;font-size:clamp(20px,3.4vh,32px)}' +
    '.pmd .w{position:absolute;padding:6px 16px;border-radius:999px;font-weight:900;font-size:clamp(20px,3.4vh,32px);color:#10172A;background:#FFE27A;white-space:nowrap}' +
    '.pmd .h{position:absolute;font-size:clamp(34px,6vh,56px);z-index:3;filter:drop-shadow(0 3px 4px #000)}' +
    '.pmd .ok{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(50px,9vh,90px);opacity:0;z-index:4}' +
    /* 🐉 星星 從 右 飄 到 左；第二顆（tall）被 點 */
    '.pmd.dragon .w{top:42%;background:#FFE27A;animation:pmFly 4.5s linear infinite}.pmd.dragon .w:before{content:"⭐ "}' +
    '.pmd.dragon .w1{animation-delay:0s}.pmd.dragon .w2{top:62%;animation:pmFly2 4.5s linear infinite}.pmd.dragon .w3{top:24%;animation-delay:-1.6s}' +
    '.pmd.dragon .h{animation:pmTapD 4.5s infinite}.pmd.dragon .ok{animation:pmOk 4.5s infinite}' +
    '@keyframes pmFly{from{left:100%}to{left:-30%}}@keyframes pmFly2{0%{left:100%}48%{left:42%;transform:none;opacity:1}58%{left:42%;transform:scale(1.6);opacity:0}100%{left:42%;opacity:0}}' +
    '@keyframes pmTapD{0%,30%{left:80%;top:95%}46%{left:47%;top:70%}50%{left:47%;top:72%;transform:scale(.85)}60%,100%{left:47%;top:70%}}' +
    '@keyframes pmOk{0%,50%{opacity:0;transform:translate(-50%,-50%) scale(.3)}58%,85%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0}}' +
    /* ⚡ 一個 答案 ＋ ⭕ ❌ */
    '.pmd.tf .w{left:50%;top:36%;transform:translateX(-50%);background:#FFFFFF}.pmd.tf .b{position:absolute;top:66%;width:22%;height:24%;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:clamp(28px,5vh,48px);font-weight:900}' +
    '.pmd.tf .yes{left:22%;background:#22C77E}.pmd.tf .no{right:22%;background:#FF6B6B}.pmd.tf .yes{animation:pmPress 4.5s infinite}' +
    '.pmd.tf .h{animation:pmTapT 4.5s infinite}.pmd.tf .ok{animation:pmOk 4.5s infinite}' +
    '@keyframes pmTapT{0%,25%{left:60%;top:100%}45%{left:30%;top:76%}50%{left:30%;top:78%;transform:scale(.85)}60%,100%{left:30%;top:76%}}' +
    '@keyframes pmPress{0%,46%{transform:none}50%{transform:scale(.9)}56%,100%{transform:scale(1.08);box-shadow:0 0 0 6px #FFE08A}}' +
    /* 🔍 She are tall. ➜ 點 are ➜ 選 is */
    '.pmd.spot .s{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:clamp(28px,5vh,48px);font-weight:900;color:#FFF8E1}' +
    '.pmd.spot .bad{display:inline-block;padding:0 8px;border-radius:10px;animation:pmBad 4.5s infinite}.pmd.spot .bad:after{content:"are";animation:pmFixT 4.5s infinite}' +
    '.pmd.spot .o{position:absolute;top:68%;padding:6px 22px;border-radius:14px;background:#FFE27A;font-weight:900;font-size:clamp(22px,3.6vh,34px);opacity:0;animation:pmShowO 4.5s infinite}.pmd.spot .o1{left:28%}.pmd.spot .o2{right:28%}' +
    '.pmd.spot .h{animation:pmTapS 4.5s infinite}.pmd.spot .ok{animation:pmOk2 4.5s infinite}' +
    '@keyframes pmBad{0%,18%{background:none}22%,62%{background:#FF6B6B}68%,100%{background:#22C77E}}' +
    '@keyframes pmFixT{0%,64%{content:"are"}66%,100%{content:"is"}}@keyframes pmShowO{0%,24%{opacity:0}30%,64%{opacity:1}70%,100%{opacity:0}}' +
    '@keyframes pmTapS{0%,8%{left:70%;top:100%}18%{left:46%;top:44%}22%{left:46%;top:46%;transform:scale(.85)}30%{left:46%;top:44%}52%{left:31%;top:76%}58%{left:31%;top:78%;transform:scale(.85)}66%,100%{left:31%;top:76%}}' +
    '@keyframes pmOk2{0%,68%{opacity:0}74%,92%{opacity:1}100%{opacity:0}}' +
    /* 🚂 tall. She is ➜ 交換 ➜ She is tall. ➜ 開車 */
    '.pmd.train .tr{position:absolute;left:8%;right:8%;top:40%;display:flex;justify-content:center;gap:10px;animation:pmGo 4.5s infinite}' +
    '.pmd.train .c{min-width:22%;padding:10px 6px;border-radius:12px;background:#7FD1FF;text-align:center;font-weight:900;font-size:clamp(22px,3.8vh,36px)}' +
    '.pmd.train .c1:after{content:"tall.";animation:pmC1 4.5s infinite}.pmd.train .c3:after{content:"She";animation:pmC3 4.5s infinite}.pmd.train .c2:after{content:"is"}' +
    '.pmd.train .c1,.pmd.train .c3{animation:pmSel 4.5s infinite}.pmd.train .go{position:absolute;left:50%;top:76%;transform:translateX(-50%);padding:4px 18px;border-radius:14px;background:#22C77E;font-weight:900;font-size:clamp(20px,3.2vh,30px)}' +
    '.pmd.train .h{animation:pmTapR 4.5s infinite}' +
    '@keyframes pmC1{0%,44%{content:"tall."}46%,100%{content:"She"}}@keyframes pmC3{0%,44%{content:"She"}46%,100%{content:"tall."}}' +
    '@keyframes pmSel{0%,14%{box-shadow:none}18%,44%{box-shadow:0 0 0 5px #FFE08A}48%,100%{box-shadow:none}}' +
    '@keyframes pmTapR{0%,6%{left:60%;top:100%}14%{left:20%;top:48%}18%{left:20%;top:50%;transform:scale(.85)}30%{left:73%;top:48%}34%{left:73%;top:50%;transform:scale(.85)}56%{left:52%;top:80%}60%{left:52%;top:82%;transform:scale(.85)}66%,100%{left:52%;top:80%;opacity:1}}' +
    '@keyframes pmGo{0%,62%{transform:none}95%,100%{transform:translateX(-140%)}}' +
    /* 🎈 氣球 往上 飄 */
    '.pmd.balloon .w{bottom:-25%;animation:pmUp 4.5s linear infinite}.pmd.balloon .w:before{content:"🎈 "}.pmd.balloon .w1{left:12%;animation-delay:-1s}.pmd.balloon .w2{left:44%;animation:pmUp2 4.5s linear infinite}.pmd.balloon .w3{left:72%;animation-delay:-2.4s}' +
    '.pmd.balloon .h{animation:pmTapB 4.5s infinite}.pmd.balloon .ok{animation:pmOk 4.5s infinite}' +
    '@keyframes pmUp{from{bottom:-25%}to{bottom:110%}}@keyframes pmUp2{0%{bottom:-25%}48%{bottom:40%;opacity:1;transform:none}58%{bottom:40%;opacity:0;transform:scale(1.8)}100%{opacity:0}}' +
    '@keyframes pmTapB{0%,28%{left:80%;top:100%}46%{left:49%;top:50%}50%{left:49%;top:52%;transform:scale(.85)}60%,100%{left:49%;top:50%}}' +
    /* 🔀 圖示 輪流 */
    '.pmd.auto .r{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:3%;font-size:clamp(40px,8vh,80px)}.pmd.auto .r span{animation:pmLit 5s infinite}' +
    '.pmd.auto .r span:nth-child(2){animation-delay:1s}.pmd.auto .r span:nth-child(3){animation-delay:2s}.pmd.auto .r span:nth-child(4){animation-delay:3s}.pmd.auto .r span:nth-child(5){animation-delay:4s}' +
    '@keyframes pmLit{0%,18%{transform:scale(1.4);filter:none}22%,100%{transform:none;filter:grayscale(1) brightness(.6)}}' +
    '.pmst{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px auto 0;max-width:900px}.pmst span{padding:6px 14px;border-radius:14px;background:#24305A;color:#FFF8E1;font-weight:800;font-size:clamp(18px,2.6vh,26px)}' +
    '@media (prefers-reduced-motion:reduce){.pmd *{animation-duration:9s!important}}',
  html(pm) {
    const q = '<div class="q">她 很 高。</div>', h = '<div class="h">👆</div>', ok = '<div class="ok">✅</div>';
    let b = '';
    if (pm === 'dragon') b = q + '<div class="w w1">small.</div><div class="w w2">She is tall.</div><div class="w w3">She are tall.</div>' + h + ok;
    else if (pm === 'tf') b = q + '<div class="w">She is tall.</div><div class="b yes">⭕</div><div class="b no">❌</div>' + h + ok;
    else if (pm === 'spot') b = q + '<div class="s">She <span class="bad"></span> tall.</div><div class="o o1">is</div><div class="o o2">am</div>' + h + ok;
    else if (pm === 'train') b = q + '<div class="tr"><div class="c c1"></div><div class="c c2"></div><div class="c c3"></div></div><div class="go">🚂 開車</div>' + h;
    else if (pm === 'balloon') b = q + '<div class="w w1">He is tall.</div><div class="w w2">She is tall.</div><div class="w w3">She is short.</div>' + h + ok;
    else b = '<div class="r"><span>🐉</span><span>⚡</span><span>🔍</span><span>🚂</span><span>🎈</span></div>';
    return '<div class="pmd ' + pm + '">' + b + '</div><div class="pmst">' + (PMD.STEP[pm] || []).map((s, i) => '<span>' + (i + 1) + ' ' + s + '</span>').join('') + '</div>';
  }
};
if (typeof module !== 'undefined') module.exports = PMD;
