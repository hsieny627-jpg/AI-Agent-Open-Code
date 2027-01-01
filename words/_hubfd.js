/* words/_hubfd.js — 總首頁（2027-01-01 老師訊息 190 第 8、9 點重新設計；以前的樣子在 git 紀錄）
   老師原話：「畫面最上方 : 只保留 :「老師看板」和「現場任務」並放置網頁上方的[置中]位置。」「請將整體版面和icon : 優化成 : 主題分類歸納的方式更秒懂、更簡潔、最有質感、最具美感…幫助老師 秒懂、秒點選、秒用的[總首頁畫面]。」
   樣子：最上面中間兩顆（老師看板、現場任務）➜ 三個年級 ➜ 左邊資料夾、右邊內容（照 句型｜單字｜遊戲… 分好）。一個畫面看得完，不用捲；記住上次打開的年級和資料夾。
   class 一律 hx 開頭。一個內容 ＝ [圖示(icon3d/), 名字, 網址, 小字, 加的 class]；加的 class：c25／cfin3／cfin4 ＝ 截止以後自動藏（score/_c25.js、_cfin.js）。
   改內容只改這裡 ➜ node words/_build_hub.js ➜ node words/_verify_hub.js */
const G3 = 'G3%20-%20L1%20+%20L2/', JOB = 'https://hsieny627-jpg.github.io/English-Jobs-New/';
const DATA = [
  { k: 'g3', nm: '三年級', c: '77,178,255', fd: [
    { ic: 'green', nm: '第三、四課＋期末', gp: [
      ['期末', [['write', '期末句型', 'g3sent/index.html', '動畫＋25題'], ['phone', '期末 25 題', 'go25/fin.html?g=3', 'QR', 'cfin3']]],
      ['句型', [['talk', '第三、四課', 'g3l34/index.html', '動畫＋25題'], ['talk', '第三課 I’m tall.', 'g3l3/index.html', '動畫＋25題'], ['teacher', '老師上課版', 'g3l34/teach/index.html']]],
      ['單字', [['abc', '第三、四課', 'phonics/games.html?book=3'], ['robot', '從 CVC 到課本單字', 'phonics/go.html#g3', '25題']]],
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
      ['單字', [['abc', '第三、四課', 'phonics/games.html?book=4'], ['robot', '從 CVC 到課本單字', 'phonics/go.html#g4', '25題']]],
      ['短文', [['star', '我的夢想', 'dream/index.html', '動畫＋25題＋寫短文'], ['slot', '夢想拉霸機', 'dream/slot.html', '引起動機']]]] },
    { ic: 'blue', nm: '第一、二課＋期中', gp: [
      ['句型', [['talk', 'Unit 1 句型', 'sentences/unit1.html'], ['talk', 'Unit 2 句型', 'sentences/unit2.html'], ['bolt', '縮寫動畫', 'sentences/contract.html'], ['scale', '比較', 'sentences/compare.html'], ['target', '句型 22 題', 'sentences/warmup.html']]],
      ['單字', [['abc', 'Unit 1 單字', 'words/index.html'], ['case', 'Unit 2 單字', 'words/jobs.html'], ['target', '單字 20 題', 'words/quiz.html']]],
      ['職業', [['case', '職業單字', JOB + 'index.html'], ['compass', '職業興趣探險', JOB + 'quiz.html'], ['star', '職業代表人物', JOB + 'heroes.html']]],
      ['遊戲、複習', [['game', '10 種遊戲', 'sentences/games.html'], ['memo', '四年級複習', 'midterm/index.html', '期中'], ['phone', '期中 25 題', 'go25/index.html?g=4', 'QR', 'c25'], ['home', '年級首頁', 'sentences/index.html']]]] },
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
html{height:100%}
body{--c:77,178,255;margin:0;min-height:100%;color:#F4F7FF;font-family:Andika,-apple-system,"PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif;
 background:radial-gradient(60% 46% at 50% -8%,rgba(120,146,255,.30),rgba(120,146,255,0) 70%),radial-gradient(70% 60% at 86% 108%,rgba(var(--c),.20),rgba(var(--c),0) 70%),#0A1024;
 background-attachment:fixed;display:flex;flex-direction:column;align-items:center;padding:clamp(10px,2.2vh,26px) clamp(14px,2.4vw,36px) clamp(6px,1.2vh,14px);overflow-x:hidden;transition:background .4s}
a{color:inherit;text-decoration:none}button{font-family:inherit;color:inherit;cursor:pointer;border:0}
/* 最上面：只有兩顆，放中間 */
.hxt{display:flex;justify-content:center;width:100%}
.hxb{display:flex;align-items:center;justify-content:center;min-width:clamp(200px,21vw,300px);min-height:clamp(54px,8.4vh,84px);margin:0 clamp(7px,.9vw,14px);padding:4px clamp(18px,2vw,32px);border-radius:22px;font-size:clamp(25px,4.4vh,38px);font-weight:700;letter-spacing:.04em;color:#1F1400;
 background:linear-gradient(180deg,#FFEDB0,#FFCF4A 52%,#F2AE1D);box-shadow:0 10px 26px rgba(242,174,29,.28),inset 0 1px 0 rgba(255,255,255,.75);transition:transform .16s,box-shadow .16s}
.hxb.lbtn{color:#fff;background:linear-gradient(180deg,#FF9A62,#F4592E 55%,#D53C17);box-shadow:0 10px 26px rgba(232,77,35,.32),inset 0 1px 0 rgba(255,255,255,.45)}
.hxb img{width:clamp(38px,6.2vh,60px);height:auto;margin-right:.4em;padding:.14em;border-radius:50%;background:rgba(255,255,255,.94);box-shadow:0 2px 6px rgba(0,0,0,.18)}.hxb:hover{transform:translateY(-2px)}.hxb:active{transform:scale(.97)}
/* 三個年級 */
.hxs{display:flex;justify-content:center;margin:clamp(10px,2vh,24px) auto clamp(10px,1.9vh,22px);padding:5px;border-radius:20px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.hxs button{min-width:clamp(128px,14vw,210px);min-height:clamp(44px,6.6vh,64px);padding:0 18px;border-radius:16px;background:transparent;font-size:clamp(22px,3.7vh,32px);font-weight:700;color:#C9D4F5;transition:background .2s,color .2s}
.hxs button.on{color:#0A1024;background:rgb(var(--c));box-shadow:0 6px 18px rgba(var(--c),.35)}
/* 左邊資料夾、右邊內容 */
#hub{width:100%;max-width:1640px;flex:0 0 auto}
.hxg{display:none;align-items:stretch}.hxg.on{display:flex}
.hxn{flex:0 0 clamp(214px,22vw,330px);display:flex;flex-direction:column;margin-right:clamp(12px,1.4vw,22px)}
.hxn button{display:flex;align-items:center;min-height:clamp(54px,8.6vh,82px);margin:0 0 clamp(6px,1vh,12px);padding:4px 10px;border-radius:18px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10);font-size:clamp(20px,3vh,27px);font-weight:700;text-align:left;line-height:1.2;transition:background .2s,transform .16s}
.hxn button img{width:clamp(34px,5.4vh,52px);height:auto;margin-right:10px;flex:0 0 auto}.hxn button span{word-break:keep-all}.hxn button:hover{background:rgba(255,255,255,.11)}
.hxn button.on{background:linear-gradient(100deg,rgba(var(--c),.42),rgba(var(--c),.16));box-shadow:inset 0 0 0 2px rgb(var(--c))}
.hxp{flex:1 1 auto;min-width:0;border-radius:24px;background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10);padding:clamp(8px,1.5vh,20px) clamp(6px,1vw,20px)}
.hxq{display:none}.hxq.on{display:flex;animation:hxin .28s ease}@keyframes hxin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.hxc{flex:1 1 0;min-width:0;padding:0 clamp(3px,.45vw,9px)}
.hxc h2{margin:0 0 clamp(4px,.9vh,10px);padding-left:6px;font-size:clamp(18px,2.7vh,24px);font-weight:700;color:rgb(var(--c));letter-spacing:.06em}
.hxi{display:flex;align-items:center;min-height:clamp(46px,7.5vh,76px);margin-bottom:clamp(5px,.9vh,11px);padding:4px clamp(8px,.9vw,14px);border-radius:16px;background:rgba(255,255,255,.075);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);transition:background .16s,transform .16s}
.hxi img{width:clamp(27px,4.6vh,46px);height:auto;margin-right:clamp(7px,.8vw,12px);flex:0 0 auto}.hxi span{min-width:0;word-break:keep-all;overflow-wrap:anywhere}.hxi b{display:block;font-size:clamp(19px,2.8vh,26px);line-height:1.2;font-weight:700}
.hxi small{display:block;font-size:clamp(16px,2.1vh,20px);line-height:1.2;color:#AEBBE0}
.hxi:hover{background:rgba(var(--c),.24);transform:translateY(-1px)}.hxi:active{transform:scale(.98)}
.hxq.one{flex-wrap:wrap}.hxq.one .hxc{flex:1 1 100%;display:flex;flex-wrap:wrap}.hxq.one .hxi{flex:1 1 40%;min-height:clamp(84px,14vh,130px);margin:clamp(4px,.7vh,8px);padding:8px 20px}.hxq.one .hxi img{width:clamp(50px,8.4vh,78px);margin-right:16px}.hxq.one .hxi b{font-size:clamp(24px,3.9vh,36px)}.hxq.one .hxi small{font-size:clamp(17px,2.5vh,23px)}
/* 高的螢幕：放大、放中間 */
@media (min-height:640px) and (min-width:901px){body{justify-content:center}.hxb{min-height:clamp(70px,10vh,104px);font-size:clamp(30px,4.6vh,46px)}.hxs button{min-height:clamp(54px,7.4vh,76px)}.hxn button{min-height:clamp(70px,10.6vh,112px);font-size:clamp(21px,3.1vh,32px)}.hxi{min-height:clamp(62px,9.4vh,98px)}.hxi b{font-size:clamp(20px,2.9vh,30px)}.hxc h2{font-size:clamp(20px,3vh,28px)}.hxp{min-height:52vh}.hxq.one .hxi{min-height:17vh}}
/* 老師的電腦（畫面放大 175% ＝ 1080×466）：一個畫面看得完 */
@media (max-height:560px) and (min-width:901px){body{padding-top:7px;padding-bottom:4px}.hxb{min-height:50px}.hxs{margin:7px auto 8px;padding:3px}.hxs button{min-height:44px}.hxn button{min-height:46px;margin-bottom:5px;font-size:20px}.hxn button img{width:32px}.hxp{padding:5px 8px 2px}.hxc h2{font-size:19px;margin-bottom:3px}.hxi{min-height:44px;margin-bottom:4px;padding-top:2px;padding-bottom:2px}.hxi span{display:flex;flex-wrap:wrap;align-items:baseline}.hxi b{margin-right:7px;font-size:19px;line-height:1.16}.hxi small{line-height:1.16}.hxq.one .hxi{min-height:96px}.hxq.one .hxi b{font-size:26px}.hxf{margin-top:4px;min-height:44px}}
/* 最下面：很少用的收起來 */
.hxf{position:relative;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;width:100%;max-width:1420px;margin-top:clamp(6px,1.2vh,16px);min-height:40px}
.hxf #scbar{margin:0 14px 0 0!important;transform-origin:50% 50%}.hxf #scbar.inl{font-size:20px!important;border-width:1px;background:rgba(255,255,255,.05)!important}.hxf #scbar.inl button{min-height:44px!important;font-size:20px!important}
.hxm{min-height:44px;padding:0 18px;border-radius:14px;background:rgba(255,255,255,.07);color:#C9D4F5;font-size:20px;font-weight:700;display:inline-flex;align-items:center}.hxm img{width:28px;margin-right:8px}
.hxo{display:none;position:absolute;bottom:52px;left:50%;transform:translateX(-50%);width:min(92vw,460px);padding:12px;border-radius:22px;background:#18224A;box-shadow:0 18px 50px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.16);z-index:5}.hxo.on{display:block;animation:hxin .2s ease}
.hxu{font-size:17px;color:#8FA0CF;text-align:center;padding:6px 0 2px;word-break:break-all}
@media (max-width:900px){.hxg.on{display:block}.hxn{flex-direction:row;flex-wrap:wrap;margin:0 -5px 8px}.hxn button{flex:1 1 30%;margin:0 5px 10px;min-height:70px}.hxq.on{flex-wrap:wrap}.hxc{flex:1 1 46%;margin-bottom:8px}.hxq.one .hxi{flex:1 1 42%;min-height:104px;padding:8px 14px}.hxi{min-height:62px}}
@media (max-width:900px){.hxn button:first-child:nth-last-child(4),.hxn button:first-child:nth-last-child(4)~button{flex-basis:44%}}
@media (max-width:560px){.hxb{min-width:0;flex:1 1 0;font-size:22px;padding:4px 8px}.hxs button{min-width:0;padding:0 12px;font-size:20px}.hxn button{flex:1 1 44%}.hxc{flex:1 1 100%}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
const TOP = '<header class="hxt"><a class="hxb tbtn" href="teacher/index.html">' + im('chart') + '老師看板</a><a class="hxb lbtn" href="live/host.html">' + im('bolt') + '現場任務</a></header>';
const HTML = '<nav class="hxs">' + DATA.map(g => '<button type="button" data-g="' + g.k + '">' + g.nm + '</button>').join('') + '</nav><main id="hub">' + DATA.map(g => '<section class="hxg" data-g="' + g.k + '"><nav class="hxn">' + g.fd.map((f, i) => '<button type="button" data-f="' + i + '">' + im(f.ic) + '<span>' + esc(f.nm) + '</span></button>').join('') + '</nav><div class="hxp">' + g.fd.map((f, i) => '<div class="hxq' + (f.gp.length < 2 ? ' one' : '') + '" data-f="' + i + '">' + f.gp.map(p => '<div class="hxc">' + (p[0] ? '<h2>' + p[0] + '</h2>' : '') + p[1].map(card).join('') + '</div>').join('') + '</div>').join('') + '</div></section>').join('') + '</main>';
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
