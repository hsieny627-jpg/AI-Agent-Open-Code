/* words/_hubfd.js — 總首頁（2027-01-01 老師訊息 190 第 8、9 點重新設計；以前的樣子在 git 紀錄）
   老師原話：「畫面最上方 : 只保留 :「老師看板」和「現場任務」並放置網頁上方的[置中]位置。」「請將整體版面和icon : 優化成 : 主題分類歸納的方式更秒懂、更簡潔、最有質感、最具美感…幫助老師 秒懂、秒點選、秒用的[總首頁畫面]。」
   樣子：最上面中間兩顆（老師看板、現場任務）➜ 三個年級（彩色發光的框）➜ 一排資料夾 ➜ 內容（照 句型｜單字｜遊戲… 分好，一欄最多 4 個）。一個畫面看得完，不用捲；記住上次打開的年級和資料夾。
   class 一律 hx 開頭。一個內容 ＝ [圖示(icon3d/), 名字, 網址, 小字, 加的 class]；加的 class：c25／cfin3／cfin4 ＝ 截止以後自動藏（score/_c25.js、_cfin.js）；il ＝ 小字接在名字後面（名字要兩行的）。
   改內容只改這裡 ➜ node words/_build_hub.js ➜ node words/_verify_hub.js */
const G3 = 'G3%20-%20L1%20+%20L2/', JOB = 'https://hsieny627-jpg.github.io/English-Jobs-New/';
const DATA = [
  { k: 'g3', nm: '三年級', c: '77,178,255', fd: [
    { ic: 'green', nm: '第三、四課＋期末', gp: [
      ['期末', [['write', '期末句型', 'g3sent/index.html', '動畫＋25題'], ['phone', '期末 25 題', 'go25/fin.html?g=3', 'QR', 'cfin3']]],
      ['句型', [['talk', '第三、四課', 'g3l34/index.html', '動畫＋25題'], ['talk', '第三課 I’m tall.', 'g3l3/index.html', '動畫＋25題'], ['teacher', '老師上課版', 'g3l34/teach/index.html']]],
      ['單字', [['abc', '第三、四課', 'phonics/games.html?book=3'], ['robot', '從 CVC 到\u200b課本單字', 'phonics/go.html#g3', '25題', 'il']]],
      ['短文', [['star', '我的夢想', 'dream/g3/index.html', '動畫＋25題＋寫短文']]]] },
    { ic: 'blue', nm: '第一、二課＋期中', gp: [
      ['句型', [['talk', 'Unit 1 句型', G3 + 'unit1.html'], ['talk', 'Unit 2 句型', G3 + 'unit2.html'], ['bolt', '縮寫動畫', G3 + 'contract.html'], ['scale', '比較', G3 + 'compare.html']]],
      ['單字', [['eyes', 'Sight Words', G3 + 'sight/index.html'], ['num', '數字單字', G3 + 'numbers/index.html']]],
      ['職業', [['case', '職業單字', JOB + 'index.html'], ['compass', '職業興趣探險', JOB + 'quiz.html'], ['star', '職業代表人物', JOB + 'heroes.html']]],
      ['遊戲、複習', [['target', '暖身 24 題', G3 + 'warmup.html'], ['game', '10 種遊戲', G3 + 'games.html'], ['memo', '三年級複習', 'g3mid/index.html', '期中'], ['phone', '期中 25 題', 'go25/index.html?g=3', 'QR', 'c25'], ['home', '年級首頁', G3 + 'index.html']]]] },
    { ic: 'books', nm: 'Review 1', gp: [['', [['talk', '句型', G3 + 'review1.html'], ['abc', '單字', 'review1/index.html'], ['joy', '遊戲', 'review1/games.html'], ['globe', '別的國家怎麼說', G3 + 'sight/sight-world.html']]]] },
    { ic: 'home', nm: '在家複習', gp: [['', [['home', '三年級在家複習', 'g3-review/index.html', '學生在家用的']]]] }] },
  { k: 'g4', nm: '四年級', c: '255,170,84', fd: [
    { ic: 'green', nm: '第三、四課＋期末', gp: [
      ['期末', [['write', '期末句型', 'g4sent/index.html', '動畫＋25題'], ['phone', '期末 25 題', 'go25/fin.html?g=4', 'QR', 'cfin4']]],
      ['句型', [['talk', '第三、四課', 'g4l34/index.html', '動畫＋25題'], ['teacher', '老師上課版', 'g4l34/teach/index.html']]],
      ['單字', [['abc', '第三、四課', 'phonics/games.html?book=4'], ['robot', '從 CVC 到\u200b課本單字', 'phonics/go.html#g4', '25題', 'il']]],
      ['短文', [['star', '我的夢想', 'dream/index.html', '動畫＋25題＋寫短文'], ['slot', '夢想拉霸機', 'dream/slot.html', '引起動機']]]] },
    { ic: 'blue', nm: '第一、二課＋期中', gp: [
      ['句型', [['talk', 'Unit 1 句型', 'sentences/unit1.html'], ['talk', 'Unit 2 句型', 'sentences/unit2.html'], ['bolt', '縮寫動畫', 'sentences/contract.html'], ['scale', '比較', 'sentences/compare.html']]],
      ['單字', [['abc', 'Unit 1 單字', 'words/index.html'], ['case', 'Unit 2 單字', 'words/jobs.html'], ['target', '單字 20 題', 'words/quiz.html']]],
      ['職業', [['case', '職業單字', JOB + 'index.html'], ['compass', '職業興趣探險', JOB + 'quiz.html'], ['star', '職業代表人物', JOB + 'heroes.html']]],
      ['遊戲、複習', [['target', '句型 22 題', 'sentences/warmup.html'], ['game', '10 種遊戲', 'sentences/games.html'], ['memo', '四年級複習', 'midterm/index.html', '期中'], ['phone', '期中 25 題', 'go25/index.html?g=4', 'QR', 'c25'], ['home', '年級首頁', 'sentences/index.html']]]] },
    { ic: 'books', nm: 'Review 1', gp: [['', [['talk', '句型', 'sentences/review1.html'], ['abc', '單字', 'review1/index.html'], ['joy', '遊戲', 'review1/games.html'], ['globe', '別的國家怎麼說', 'sentences/world.html']]]] },
    /* 老師 2026-12-16：Review 2 的 QR＋一鍵複製放老師總首頁；學生點進去 ＝ 沒開放的班還是鎖著 */
    { ic: 'paw', nm: 'Review 2', gp: [['', [['paw', '任務地圖', 'review2/index.html', 'About My Pet'], ['phone', 'QR＋複製網址', 'review2/qr.html', '老師用'], ['teacher', '老師專區', 'review2/teacher.html', '開放、作品']]]] },
    { ic: 'home', nm: '在家複習', gp: [['', [['home', '四年級在家複習', 'g4-review/index.html', '學生在家用的']]]] }] },
  { k: 'ph', nm: '自然發音', c: '86,224,156', fd: [
    { ic: 'game', nm: '拼字遊戲', gp: [
      ['先看', [['film', '拼音的秘密', 'phonics/go.html#secret', '動畫'], ['rocket', '全部動畫', 'phonics/map.html#ani', '一條路看完']]],
      ['練習', [['ear', '短的字 c＋a＋t', 'phonics/go.html#lab', '10題'], ['cut', '長的字 bed＋room', 'phonics/go.html#lab2', '10題']]],
      ['闖關', [['flag', '三年級單字', 'phonics/go.html#g3', '25題'], ['flag', '四年級單字', 'phonics/go.html#g4', '25題']]]] },
    { ic: 'abc', nm: '字母和聲音', gp: [['', [['abc', 'CVC 字卡', 'phonics/index.html'], ['ear', '44 音字卡', 'phonics/sounds.html']]]] },
    { ic: 'map', nm: '拼音地圖', gp: [['', [['map', '拼音地圖', 'phonics/map.html', '動畫＋遊戲'], ['map', '新版拼音地圖', 'phonics/map2.html']]]] },
    { ic: 'joy', nm: 'CVC 遊戲', gp: [['', [['joy', 'CVC 遊戲', 'phonics/games.html'], ['flag', '三年級 CVC', 'phonics/games.html?c25=3', '25題'], ['flag', '四年級 CVC', 'phonics/games.html?c25=4', '25題']]]] }] }];
/* 右下角〔更多〕：很少用的 */
const MORE = [['memo', 'Kahoot 20 題說明', 'https://github.com/hsieny627-jpg/AI-Agent-Open-Code/blob/main/kahoot_20_%E9%A1%8C%E7%9B%AE%E8%88%87%E4%B8%8A%E6%9E%B6%E8%AA%AA%E6%98%8E.md'], ['game', '暖身題試玩一題', 'words/quiz-demo.html'], ['box', '離線版', 'offline.html', '沒有網路也能上課']];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), im = (k, c) => '<img alt="" class="' + (c || '') + '" src="icon3d/' + k + '.webp">';
const ITEMS = [].concat(...DATA.map(g => [].concat(...g.fd.map(f => [].concat(...f.gp.map(p => p[1])))))), ICONS = [...new Set(ITEMS.concat(MORE).map(x => x[0]).concat([].concat(...DATA.map(g => g.fd.map(f => f.ic))), ['chart', 'bolt', 'folder']))];
const card = x => '<a class="hxi' + (x[4] ? ' ' + x[4] : '') + '" href="' + esc(x[2]) + '">' + im(x[0]) + '<span><b>' + esc(x[1]) + '</b>' + (x[3] ? '<small>' + esc(x[3]) + '</small>' : '') + '</span></a>';
const CSS = `
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{height:100%;background:#000}
/* 🔒 老師 2027-01-01 訊息 198：「總首頁 : 字太小，我比較喜歡上一個版本的字體和頁面質感。」➜ 字體照上一個版本那一串（不可以加 Microsoft JhengHei）、純黑底、發光的框、字加大 */
body{--c:77,178,255;margin:0;min-height:100%;background:#000;color:#fff;font-family:Andika,-apple-system,"PingFang TC","Noto Sans TC",sans-serif;
 display:flex;flex-direction:column;align-items:center;padding:clamp(7px,1.8vh,22px) clamp(10px,1.5vw,30px) clamp(3px,1vh,14px);overflow-x:hidden}
a{color:inherit;text-decoration:none}button{font-family:inherit;color:inherit;cursor:pointer;border:0;margin:0}
/* 最上面：只有兩顆，放中間 */
.hxt{display:flex;justify-content:center;width:100%}
.hxb{display:flex;align-items:center;justify-content:center;min-width:clamp(214px,21vw,350px);min-height:clamp(50px,8.4vh,90px);margin:0 clamp(9px,1vw,18px);padding:2px clamp(18px,2vw,34px);border-radius:999px;font-size:clamp(27px,4.5vh,46px);font-weight:700;letter-spacing:.03em;line-height:1.1;color:#2A1A00;
 background:linear-gradient(#FFE07A,#E8A900);box-shadow:0 0 0 3px #5A4300,0 0 18px rgba(255,213,74,.55);transition:transform .16s}
.hxb.lbtn{color:#fff;background:linear-gradient(#FF8A3D,#D9381E);box-shadow:0 0 0 3px #5A1A00,0 0 18px rgba(255,107,61,.6)}
.hxb img{width:clamp(36px,6vh,64px);height:auto;margin-right:.35em;padding:.12em;border-radius:50%;background:rgba(255,255,255,.94)}.hxb:active{transform:scale(.97)}
/* ① 三個年級：彩色的框會發光 */
.hxs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:clamp(14px,1.5vw,26px);width:100%;max-width:1500px;margin:clamp(10px,2.2vh,26px) auto clamp(9px,2vh,24px)}
.hxs button{--k:77,178,255;min-height:clamp(50px,11vh,128px);border-radius:clamp(17px,2.6vh,28px);border:clamp(3px,.5vh,5px) solid rgb(var(--k));background:linear-gradient(160deg,rgba(var(--k),.36),rgba(var(--k),.04)),#141B3D;font-size:clamp(29px,5.3vh,58px);font-weight:900;letter-spacing:.06em;line-height:1.1;transition:transform .16s}
.hxs button.on{box-shadow:0 0 0 3px #fff,0 0 26px rgb(var(--k))}.hxs button:active{transform:scale(.98)}
/* ② 資料夾：一排 */
#hub{width:100%;max-width:1500px;flex:0 0 auto}
.hxg{display:none}.hxg.on{display:block}
.hxn{display:flex;margin:0 -5px}
.hxn button{flex:1 1 auto;display:flex;align-items:center;justify-content:center;min-height:clamp(45px,8.6vh,92px);margin:0 5px;padding:2px clamp(8px,.9vw,16px);border-radius:clamp(15px,2.3vh,24px);border:3px solid #34406E;background:#141B3D;font-size:clamp(23px,min(3.6vh,2.35vw),38px);font-weight:900;line-height:1.15;white-space:nowrap;transition:transform .16s}
.hxn button img{width:clamp(29px,5vh,56px);height:auto;margin-right:clamp(6px,.6vw,11px);flex:0 0 auto}
.hxn button.on{border-color:rgb(var(--c));background:linear-gradient(160deg,rgba(var(--c),.42),rgba(var(--c),.10)),#141B3D;box-shadow:0 0 16px rgba(var(--c),.55)}.hxn button:active{transform:scale(.98)}
/* 四年級有 5 個資料夾 ➜ 字小一點點，一排才放得下 */
.hxn button:first-child:nth-last-child(5),.hxn button:first-child:nth-last-child(5)~button{font-size:clamp(23px,min(3.4vh,2.05vw),33px)}
@media (min-width:901px) and (max-width:1060px){.hxn button:first-child:nth-last-child(5),.hxn button:first-child:nth-last-child(5)~button{padding:2px 4px}.hxn button:first-child:nth-last-child(5) img,.hxn button:first-child:nth-last-child(5)~button img{width:26px;margin-right:4px}}
/* ③ 要上的內容：照 句型｜單字｜遊戲… 分好 */
.hxp{margin-top:clamp(5px,1.4vh,18px)}
.hxq{display:none}.hxq.on{display:flex;margin:0 -5px;animation:hxin .24s ease}@keyframes hxin{from{opacity:0;transform:translateY(-7px)}to{opacity:1;transform:none}}
.hxc{flex:1 1 0;min-width:0;padding:0 5px}
.hxc h2{margin:0 0 clamp(3px,.8vh,10px);padding-left:8px;font-size:clamp(20px,3vh,32px);font-weight:900;color:#FFD66B;letter-spacing:.08em;line-height:1.2}
.hxi{display:flex;align-items:center;min-height:clamp(47px,9vh,100px);margin-bottom:clamp(5px,1vh,13px);padding:2px clamp(8px,.9vw,16px);border-radius:clamp(13px,2vh,20px);background:#1E2752;transition:background .16s,transform .16s}
.hxi img{width:clamp(29px,5vh,54px);height:auto;margin-right:clamp(7px,.8vw,13px);flex:0 0 auto}.hxi span{min-width:0;word-break:keep-all;overflow-wrap:anywhere}.hxi b{display:block;font-size:clamp(23px,min(3.5vh,2.3vw),36px);line-height:1.13;font-weight:700}
.hxi small{display:block;font-size:clamp(17px,2.4vh,25px);line-height:1.15;color:#C8D3F5}
.hxi.il b{display:inline}.hxi.il small{display:inline-block;margin-left:7px}
.hxi:hover{background:#2C3870}.hxi:active{transform:scale(.98)}
.hxq.one{flex-wrap:wrap}.hxq.one .hxc{flex:1 1 100%;display:flex;flex-wrap:wrap;padding:0}.hxq.one .hxi{flex:1 1 40%;min-height:clamp(84px,17vh,190px);margin:0 5px clamp(9px,1.5vh,18px);padding:8px clamp(18px,2.4vw,44px)}.hxq.one .hxi img{width:clamp(50px,9vh,100px);margin-right:clamp(14px,1.6vw,28px)}.hxq.one .hxi b{font-size:clamp(30px,5vh,52px)}.hxq.one .hxi small{font-size:clamp(20px,3vh,32px)}
/* 一欄只有 2 個、3 個 ➜ 字和按鈕再大一點，下面不要空著 */
@media (min-width:901px){.hxq.r3 .hxi{min-height:clamp(60px,11vh,122px)}.hxq.r3 .hxi b{font-size:clamp(24px,min(3.9vh,2.33vw),36px)}.hxq.r3 .hxi img{width:clamp(34px,5.6vh,62px)}
.hxq.r2 .hxi{min-height:clamp(86px,14.5vh,158px);margin-bottom:clamp(9px,1.4vh,16px)}.hxq.r2 .hxi b{font-size:clamp(29px,min(4.3vh,2.65vw),44px)}.hxq.r2 .hxi small{font-size:clamp(18px,2.6vh,27px)}.hxq.r2 .hxi img{width:clamp(40px,6.2vh,70px)}}
/* 高的螢幕：放中間 */
@media (min-height:640px) and (min-width:901px){body{justify-content:center}.hxp{min-height:47vh}}
/* 老師的電腦（畫面放大 175% ＝ 1080×466）：一個畫面看得完 */
@media (max-height:560px) and (min-width:901px){.hxi:not(.il) span{display:flex;flex-wrap:wrap;align-items:baseline}.hxi:not(.il) b{margin-right:7px}body{padding-top:6px;padding-bottom:0}.hxs{margin:8px auto 7px}.hxs button{min-height:48px}.hxn button{min-height:44px}.hxc h2{margin-bottom:1px;line-height:1.1}.hxp{margin-top:4px}.hxq.r4 .hxi{min-height:45px;margin-bottom:4px}.hxf{margin-top:0}}
/* 最下面：很少用的收起來 */
.hxf{position:relative;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;width:100%;max-width:1420px;margin-top:clamp(2px,1vh,14px);min-height:44px}
.hxf #scbar{margin:0 14px 0 0!important;transform-origin:50% 50%}.hxf #scbar.inl{font-size:20px!important;border-width:1px;background:rgba(255,255,255,.05)!important}.hxf #scbar.inl button{min-height:44px!important;font-size:20px!important}
.hxm{min-height:44px;padding:0 18px;border-radius:14px;background:#141B3D;color:#DDE6FF;font-size:21px;font-weight:700;display:inline-flex;align-items:center}.hxm img{width:28px;margin-right:8px}
.hxo{display:none;position:absolute;bottom:52px;left:50%;transform:translateX(-50%);width:min(92vw,480px);padding:12px;border-radius:22px;background:#141B3D;border:3px solid #34406E;box-shadow:0 18px 50px rgba(0,0,0,.8);z-index:5}.hxo.on{display:block;animation:hxin2 .2s ease}@keyframes hxin2{from{opacity:0}to{opacity:1}}
.hxu{font-size:17px;color:#9FB4C8;text-align:center;padding:6px 0 2px;word-break:break-all}
@media (max-width:900px){.hxs button{min-height:clamp(70px,9vh,110px);font-size:clamp(28px,4.4vw,40px);letter-spacing:.02em}.hxn{flex-wrap:wrap}.hxn button{flex:1 1 30%;margin:0 5px 10px;min-height:70px;font-size:clamp(23px,3.2vw,30px)}.hxq.on{flex-wrap:wrap}.hxc{flex:1 1 46%;margin-bottom:8px}.hxq.one .hxi{flex:1 1 42%;min-height:104px;padding:8px 14px}.hxq.one .hxi b{font-size:28px}.hxi{min-height:64px}.hxi b{font-size:clamp(23px,3.1vw,28px)}}
@media (max-width:900px){.hxn button:first-child:nth-last-child(4),.hxn button:first-child:nth-last-child(4)~button{flex-basis:44%}}
@media (max-width:560px){.hxb{min-width:0;flex:1 1 0;font-size:22px;padding:4px 8px}.hxs{column-gap:8px}.hxs button{font-size:21px}.hxn button{flex:1 1 44%;font-size:20px}.hxc{flex:1 1 100%}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
const TOP = '<header class="hxt"><a class="hxb tbtn" href="teacher/index.html">' + im('chart') + '老師看板</a><a class="hxb lbtn" href="live/host.html">' + im('bolt') + '現場任務</a></header>';
const HTML = '<nav class="hxs">' + DATA.map(g => '<button type="button" data-g="' + g.k + '" style="--k:' + g.c + '">' + g.nm + '</button>').join('') + '</nav><main id="hub">' + DATA.map(g => '<section class="hxg" data-g="' + g.k + '"><nav class="hxn">' + g.fd.map((f, i) => '<button type="button" data-f="' + i + '">' + im(f.ic) + '<span>' + esc(f.nm) + '</span></button>').join('') + '</nav><div class="hxp">' + g.fd.map((f, i) => '<div class="hxq' + (f.gp.length < 2 ? ' one' : ' r' + Math.max(2, ...f.gp.map(x => x[1].filter(y => !/^c/.test(y[4] || '')).length))) + '" data-f="' + i + '">' + f.gp.map(p => '<div class="hxc">' + (p[0] ? '<h2>' + p[0] + '</h2>' : '') + p[1].map(card).join('') + '</div>').join('') + '</div>').join('') + '</div></section>').join('') + '</main>';
const FOOT = '<footer class="hxf"><span id="scbar" class="inl" hidden></span><button type="button" class="hxm" id="hxm">' + im('folder') + '更多</button><div class="hxo" id="hxo">' + MORE.map(card).join('') + '<div class="hxu">hsieny627-jpg.github.io/AI-Agent-Open-Code</div></div></footer>';
const JS = `<script>(function(){var C=${JSON.stringify(Object.fromEntries(DATA.map(g => [g.k, g.c])))},S={};try{S=JSON.parse(localStorage.getItem('hubx')||'{}')}catch(e){}
function all(s,r){return [].slice.call((r||document).querySelectorAll(s))}function save(){try{localStorage.setItem('hubx',JSON.stringify(S))}catch(e){}}
function grade(k){if(!C[k])k='g3';S.g=k;document.body.style.setProperty('--c',C[k]);all('.hxs button,.hxg').forEach(function(e){e.classList.toggle('on',e.getAttribute('data-g')===k)});fold(k,S[k]||0)}
function fold(k,i){var g=document.querySelector('.hxg[data-g="'+k+'"]');if(!g.querySelector('.hxq[data-f="'+i+'"]'))i=0;S[k]=+i;all('.hxn button,.hxq',g).forEach(function(e){e.classList.toggle('on',e.getAttribute('data-f')===String(i))});save()}
document.addEventListener('click',function(e){var o=document.getElementById('hxo'),b=e.target.closest&&e.target.closest('button');if(b&&b.id==='hxm'){o.classList.toggle('on');return}if(!(e.target.closest&&e.target.closest('#hxo')))o.classList.remove('on');if(!b)return;if(b.parentNode.className==='hxs')grade(b.getAttribute('data-g'));else if(b.parentNode.className==='hxn')fold(S.g,b.getAttribute('data-f'))});
grade(S.g||'g3');
/* 學生登入了 ＝ 現場任務連到學生的頁；沒登入 ＝ 老師的大螢幕 */
function f(){var a=document.querySelector('.lbtn');a.href=document.body.classList.contains('scin')?'live/index.html':'live/host.html'}f();try{new MutationObserver(f).observe(document.body,{attributes:true,attributeFilter:['class']})}catch(e){}})()</script>`;
module.exports = { CSS, TOP, HTML, FOOT, JS, DATA, ITEMS, MORE, ICONS };
