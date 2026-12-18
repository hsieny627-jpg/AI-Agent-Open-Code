/* score/_verify_l3_cases.js — `score/_verify_l3.js` 要 量 的 每 一個 引擎（一個 引擎 一列；新 引擎 接 在 最後）。
 * wrong／none ＝ 在 網頁 裡 跑 的 程式（字串）：直接 走到 結束 頁（wrong ＝ 至少 2 題 錯；none ＝ 沒有 錯）。回傳 {e:'…'} ＝ 進不去。
 * again ＝ 要 鎖 的 按鈕（藏起來 也 算 鎖）；free ＝ 不可以 被 鎖 的 按鈕；note ＝ 提示 那 一行（預設 .l3n .l3t）。 */
const NOLOG = () => { window.__L34NOLOGIN = 1; window.__PHNOLOGIN = 1; window.__PHFAST = 1; };
const NOSC = () => { window.__L34NOLOGIN = 1; window.__PHNOLOGIN = 1; Object.defineProperty(window, 'SCORE_URL', { get: function () { return ''; }, set: function () {}, configurable: true }); };
const W8 = 'function(ms){return new Promise(function(r){setTimeout(r,ms)})}';
const A = body => `(async function(){var zz=${W8};try{${body}}catch(e){return {e:e.message}}})()`;
/* lesson/_page.html（第三、四課、第三課、Review 2、夢想 的 25 題 闖關）*/
const LW = n => A(`var L=window.__L34,k=Object.keys(QB).filter(function(x){return QB[x]&&QB[x].length>=3})[0];L.startWith([[k,0],[k,1],[k,2]]);L.g.ok=${3 - n};L.g.wrong=${JSON.stringify([0, 1].slice(0, n))};L.fin()`);
const lesson = d => ({ name: 'lesson ' + d, url: d + '/index.html', init: NOLOG, wrong: LW(2), none: LW(0), again: '#again' });
/* sentences 引擎 的 答錯 整理（missAll）：遊戲、暖身題、📝 複習題、Review 1 */
const MW = A(`MISSLOG.push({key:'a',q:'他 是 誰？',pick:'Who’s she?',ans:'Who’s he?',why:'',sp:'Who’s he?'},{key:'b',q:'她 是 誰？',pick:'Who’s he?',ans:'Who’s she?',why:'',sp:'Who’s she?'});missAll('測試')`);
const miss = (name, url, again) => ({ name: 'sentences ' + name, url, wrong: MW, again, free: '#mAllOk' });
/* 📝 四年級 複習（midterm）一般 遊戲、🏁 期末 25 題（錯題 總複習 WREV）*/
const MT = n => A(`start(LOB[0].id);await zz(500);R.W=${n ? '[R.idx[0],R.idx[1]]' : '[]'};R.Q=[[${n ? 0 : 1},1,2,0,0,R.idx[0]],[${n ? 0 : 1},1,2,0,0,R.idx[1]],[1,0,2,0,.5,R.idx[2]]];fin()`);
const MX = A(`startX(25);await zz(600);for(var k=0;k<R.idx.length;k++)R.Q[k]=[k<2?0:1,k<2?1:0,2,0,k<2?0:.5,0];R.k=R.idx.length;fin()`);
/* 📝 三年級 複習（g3mid）一般 遊戲 */
const G3 = n => A(`start(0);await zz(500);R.wrong=${n ? "[{gi:'A',show:'Hello.',zh:'哈囉',sl:[['','Hello.']]},{gi:'B',show:'Good morning.',zh:'早安',sl:[['','Good morning.']]}]" : '[]'};R.res=[${n ? 0 : 1},${n ? 0 : 1},1];end()`);
/* 🔤 自然發音 遊戲場、🗺️ 拼音 地圖／44 音 */
const PG = n => A(`__phC.start('slot',{gr:3});await zz(300);var g=__phC.G();g.wrong=${n ? "['cat','big']" : '[]'};g.ok=${n ? 3 : 5};__phC.end(g)`);
const PM = n => A(`__phStg.start('m',0,false);await zz(300);var g=__phStg.G();g.res=[1,${n ? 0 : 1},${n ? 0 : 1}];g.ok=${n ? 1 : 3};g.Q=[];g.wrong=${n ? "['cat','big'].map(function(w){return {w:w,au:'bk_'+w,zh:'',spec:w.split('').join('.')}})" : '[]'};__phStg.end()`);
/* 🧩 句子 的 秘密、🏰 守城、✏️ 拼字、📝 隨堂 練習 */
const SS = n => A(`var id=document.querySelector('.gc[data-g]').dataset.g;__SSG.start(id);await zz(300);var G=__SSG.G();G.wrong=${n ? '[G.qs[0],G.qs[1]]' : '[]'};G.ok=G.n-${n};G.k=G.n;__SSG.end()`);
const FN = n => A(`start();await zz(400);R.Q.push([${n ? 0 : 1},1,2,0,0,0],[${n ? 0 : 1},1,2,0,0,1],[1,0,2,0,.5,2]);R.n=3;R.ok=${3 - n};finish()`);
const SP = A(`document.querySelector('.card').click();await zz(400);document.querySelector('#go').click();await zz(2700);__SPL.finish('time')`);
const QZ = A(`document.querySelector('#qzGo').click();await zz(250);for(var q=0;q<2;q++){var box=document.getElementById('wqz'),os=[].slice.call(box.querySelectorAll('.qo button')),en=!!box.querySelector('.qo.en'),bad=os.filter(function(b){return b.textContent!==(en?W.f:W.zh)});bad[0].click();bad[1].click();await zz(150);document.querySelector('#wqG').click();await zz(150)}`);
module.exports = [
  lesson('g3l34'), lesson('g4l34'), lesson('g3l3'), lesson('g3l3/b1'), lesson('g4l3'), lesson('review2'), lesson('dream'),
  miss('四年級 遊戲', 'sentences/games.html', '#retry'), miss('四年級 暖身題', 'sentences/warmup.html', '#again'), miss('四年級 📝 複習題', 'sentences/unit1.html', null),
  miss('三年級 遊戲', 'G3 - L1 + L2/games.html', '#retry'), miss('Review 1 遊戲', 'review1/games.html', '#retry'), miss('在家複習 遊戲', 'g3-review/games.html', '#retry'),
  { name: 'midterm 一般 遊戲', url: 'midterm/index.html', init: NOSC, wrong: MT(2), none: MT(0), again: '#app [data-x="again"]' },
  { name: 'midterm 期末 25 題（WREV）', url: 'midterm/fin.html', init: NOSC, wrong: MX, again: '#app [data-xn]', note: '.wrlk .wrm', after: 700, ow0: 1 /* 量測 用 的 假 題目（每 一關 第 1 題）改 以前 就 寬 1233px（HEAD 一樣）*/ },
  { name: 'g3mid 一般 遊戲', url: 'g3mid/index.html', init: NOSC, wrong: G3(2), none: G3(0), again: '#again', free: '#tolob', after: 600 },
  { name: 'phonics 遊戲場', url: 'phonics/games.html', init: NOLOG, wrong: PG(2), none: PG(0), again: '#endRow', vis: 1 },
  { name: 'phonics 拼音 地圖', url: 'phonics/map.html#map', init: NOLOG, wrong: PM(2), none: PM(0), again: '#again', vis: 1 },
  { name: 'phonics 44 音', url: 'phonics/sounds.html', init: NOLOG, wrong: PM(2), again: '#again', vis: 1 },
  { name: 'review2 句子 的 秘密', url: 'review2/secret.html', init: NOLOG, wrong: SS(2), none: SS(0), again: '#again', free: '#tohub' },
  { name: 'fun 守城', url: 'g3-review/castle.html', init: NOSC, wrong: FN(2), none: FN(0), again: '#again' },
  { name: 'spell 拼字', url: 'spell/index.html?g=3', init: NOSC, wrong: SP, again: '#again', after: 600, wait: 900 },
  { name: 'words 隨堂 練習', url: 'G3 - L1 + L2/numbers/eight.html', wrong: QZ, again: '#wqA', free: '#wqX', min: 1 },
];
