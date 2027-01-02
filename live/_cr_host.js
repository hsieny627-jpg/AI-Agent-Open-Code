/* live/_cr_host.js — 🏫 三年級 課堂複習（2026-10-26 第二十九次 第 1 點；老師 C31 說「對」）：只能 在 這個〔⚡ 現場任務 大螢幕〕開。
 * 老師：① 班級（三年級）② 哪一套（📝 三年級 複習／🏫 課堂複習 1／2／3）③ 哪一種 或 哪幾種 遊戲（10 種）④〔🙋 學生 自己 答〕或〔👥 全班 同步〕➜〔▶ 開始〕
 * 寫 Firebase rooms/0304/cr ＝ {on, t, set, gs, m, q, deck}；學生 平板（現場任務 頁）看到 ＝ 自己 跳到 g3mid/index.html?live=0304（三年級 複習 那 10 種 遊戲）。
 * 自己 答：看 crp/5碼（每一個 座號 答了 幾題、對 幾題）；同步：一題 一題（cra/編號/5碼），〔👀 公布 答案〕〔▶ 下一題〕；〔⏹ 結束〕＝ on:0，平板 送 成績（g3gm_c1-q1…）。
 * 資料 CRD ＝ {gs:[[id,圖示,名字]…（關卡 順序）], sets:[[代號,名字]…], B:{代號:{遊戲:[[英文, 中文]…]}}}（live/_build.js 從 g3mid/_data.js 拿） */
var CRS={set:'c1',gs:null,m:'sync',on:false,cfg:null,stop:null,rv:false,ans:{},crp:{}};
/* 2026-10-27 第三十次 2-(2)(4)（老師 選 A「跟 三年級 一樣」）：四年級 的 班 ＝〔📝 四年級 複習〕：📝 四年級 複習（11 種）／🪤 四年級 複習 0（陷阱 偵測器）
   CRDS ＝ {3: 三年級（g3mid/）, 4: 四年級（midterm/）}；only ＝ 每一套 有 哪幾種 遊戲；學生 平板 跳到 midterm/index.html?live=0402 */
function crGr(){return H.cls&&/^[34]/.test(H.cls)?H.cls.charAt(0):''}
function CD(){return CRDS[crGr()||'3']}
function crLW(t){t=t||CRS.set;return t==='lw'||t==='la'||t==='lf'||t==='az'}function crX(){return /^[xngf]\d+$/.test(CRS.set)||/^f2[a-egr]$/.test(CRS.set)||CRS.set==='c25'||CRS.set==='l34'||CRS.set==='se'||CRS.set==='l3b'||CRS.set==='pm'||CRS.set==='go'||CRS.set==='h4'||CRS.set==='r2s'||CRS.set==='spl'||CRS.set==='vs'||CRS.set==='snd'||crLW()}   /* 2026-11-02 第四十次 第 5 點：✍️ 字母 書寫 也 是 限時、即時 排行榜 */   /* 2026-10-29：n25／n50 ＝ 新 25／新 50 */   /* 2026-10-27 第三十二次 3-(3)：📝 25／50 題 挑戰 ＝ 只 能 學生 自己 答、全部 關卡 連著 玩（不用 選 遊戲）*/
/* 2026-10-31 第三十六次 第 1-(5) 點：每 一關 前面 多 了 🎬 秒懂 複習 動畫（一部 約 1 分 10 秒，含 3 題 突擊 測驗）➜ 預設 限時 加上 動畫 的 時間：
   三年級 11 關 ≈ 13 分鐘 動畫 ➜ 25 題 20 分鐘、50 題 25 分鐘；四年級 13 關 ≈ 16 分鐘 ➜ 25 題 25 分鐘、50 題 30 分鐘（老師 可以 換）*/
function crMin(){var n=+(/\d+/.exec(CRS.set)||[25])[0],g4=String((typeof H!=='undefined'&&H&&H.cls)||'').charAt(0)==='4',k=CRS.set+'|'+g4+(CRS.set==='go'?goPk():CRS.set==='vs'?vsPm():'');if(!CRS.min||CRS.minSet!==k){CRS.minSet=k;CRS.min=CRS.set==='snd'?8:CRS.set==='spl'?(CRS.spm==='mk'?10:5):CRS.set==='vs'?(vsVn()>=20?15:10):CRS.set==='h4'?10:CRS.set==='az'?11:crLW()?5:CRS.set==='f2r'?6:CRS.set==='f2g'?20:/^f2[a-er]/.test(CRS.set)?(/[ab]$/.test(CRS.set)?18:20):CRS.set==='g25'?12:CRS.set==='c25'||CRS.set==='se'?15:CRS.set==='l34'?12:CRS.set==='l3b'?10:CRS.set==='go'?(/^l/.test(goPk())?5:12):CRS.set==='pm'||CRS.set==='r2s'?8:g4?(n>=50?20:15):(n>=50?15:10);if(pk5On())CRS.min=CRS.set==='se'?20:25}return CRS.min}   /* 2026-11-02 第四十次 第 4-(5) 點：現場任務 不 演 秒懂 動畫 了 ➜ 預設 時間 變 短（三年級 25 題 10、50 題 15；四年級 15、20；✍️ 字母 書寫 5 分鐘）*/   /* 第三十四次 第 12-(4) 點：25 題 5 分鐘、50 題 10 分鐘（老師 可以 換）*/
function crGs(){var d=CD();if(crX())return [];return d.gs.filter(function(g){return !d.only||(d.only[CRS.set]||[]).indexOf(g[0])>=0})}
function crTitle(){var g=crGr()==='4'?'四':'三';if(CRS.fdT&&!CRS.only)return CRS.fdT;return CRS.only==='fin'?'🏁 '+g+'年級 期末複習':CRS.only==='mid25'?'📝 '+g+'年級 期中 25 題':'📝 '+g+'年級 期中複習'}
/* 2026-11-30 第六十六次（老師 1-(1)(2)）：〔哪一種 遊戲〕多 兩張 大卡：🏁 X年級 期末複習（期末 題庫）、📝 X年級 期中 25 題（11/5 下架 的 那一套 期中 題庫 25 題，老師 選 甲）
   CRS.only ＝ 'fin'｜'mid25'｜null（null ＝ 原本 的 期中複習 全部 套）*/
var CRONLY={fin:['f2g','f2a','f2b','f2c','f2d','f2e','f25'],mid25:['x25']};
function crSets(){var L=CD().sets;if(CRS.only&&CRONLY[CRS.only])return L.filter(function(x){return CRONLY[CRS.only].indexOf(x[0])>=0}).map(function(x){return [x[0],CRS.only==='mid25'&&x[0]==='x25'?'📝 期中 25 題':x[1]]});return L}   /* 2026-10-30 第三十四次 第 1-(1)、2-(1) 點：主題 改名（成績 的 名字 不變）*/
function crBox(){var g=crGr();if(g==='4')return '<div class="sgrp crg"><div class="sgh"><span class="sgi">📝</span><b>四年級 期中複習</b><small>12 種 遊戲（字首音 氣球、短文 偵探、陷阱 偵測器…）；學生 自己 答 或 全班 同步</small></div>'+
  '<div class="ggrid"><button data-crgo="1" class="gcd crgo"><span class="crgi">📝</span><span class="gtx"><b>📝 四年級 期中複習</b><small>12 種 遊戲＋25／50 題 挑戰</small></span></button>'+crMore('四',true)+'</div></div>';
  var ok=g==='3';return '<div class="sgrp crg"><div class="sgh"><span class="sgi">📝</span><b>三年級 期中複習</b><small>10 種 遊戲（打地鼠、夾娃娃、小精靈…）；學生 自己 答 或 全班 同步</small></div>'+
  '<div class="ggrid"><button data-crgo="1" class="gcd crgo'+(ok?'':' off')+'"><span class="crgi">📝</span><span class="gtx"><b>📝 三年級 期中複習</b><small>'+(ok?'課堂複習 1、2、3／三年級 複習':'① 先 選 三年級 或 四年級 的 班')+'</small></span></button>'+crMore('三',ok)+'</div></div>'}
function crMore(g,ok){return '<button data-crgo="fin" class="gcd crgo'+(ok?'':' off')+'"><span class="crgi">🏁</span><span class="gtx"><b>🏁 '+g+'年級 期末複習</b><small>期末 25 題 闖關（期末 題庫）</small></span></button>'+
  '<button data-crgo="mid25" class="gcd crgo'+(ok?'':' off')+'"><span class="crgi">📝</span><span class="gtx"><b>📝 '+g+'年級 期中 25 題</b><small>期中 題庫 25 題（學生 自己 答）</small></span></button>'}
/* 2026-12-05 第七十二次 D（老師）：現場任務 主題 太多 ➜ 🔎 搜尋＋📁 資料夾 分類
   資料夾：① 第一、二課＋期中 ② 第三、四課＋期末 ③ 🔤 字母 ④ 🗺️ 拼音 地圖 ⑤ ⚔️ 左右 對戰（獨立）；搜尋 ＝ 名字 有 這 幾 個 字（空白 不算），在 全部 資料夾 裡 找 */
var CRFD=[['all','📁 全部'],['m','📘 第一、二課＋期中'],['f','📗 第三、四課＋期末'],['l','🔤 字母'],['p','🗺️ 拼音 地圖'],['v','⚔️ 左右 對戰']];
var CRFDM={g3m:'m',mt:'m',c1:'m',c2:'m',c3:'m',x25:'m',x50:'m',n25:'m',n50:'m',f25:'f',f2g:'f',f2r:'f',f2a:'f',f2b:'f',f2c:'f',f2d:'f',f2e:'f',l34:'f',se:'f',l3b:'f',g25:'l',lw:'l',la:'l',lf:'l',az:'l',h4:'p',pm:'p',go:'p',c25:'p',vs:'v',snd:'l'};
function crFdOf(k){return CRFDM[k]||'o'}
function crFdShow(x){var q=String(CRS.q||'').replace(/\s+/g,'').toLowerCase();if(q)return String(x[1]).replace(/\s+/g,'').toLowerCase().indexOf(q)>=0;return !CRS.fd||CRS.fd==='all'||crFdOf(x[0])===CRS.fd}
function crFdBar(){if(crSets().length<6)return '';var has={};crSets().forEach(function(x){has[crFdOf(x[0])]=1});
  return '<div class="crfd"><label class="crq">🔎<input id="crq" type="search" placeholder="搜尋（例：拼音、25、對戰）" value="'+esc(CRS.q||'')+'" autocomplete="off"></label><div class="row crfdr">'+
    CRFD.filter(function(f){return f[0]==='all'||has[f[0]]}).map(function(f){return '<button data-crfd="'+f[0]+'" class="crfdb'+((CRS.fd||'all')===f[0]&&!CRS.q?' on':'')+'">'+f[1]+'</button>'}).join('')+'</div></div>'}
function crFdApply(){var n=0;[].forEach.call(document.querySelectorAll('#crsrow [data-crs]'),function(b){var ok=crFdShow([b.getAttribute('data-crs'),b.textContent]);b.hidden=!ok;if(ok)n++});
  [].forEach.call(document.querySelectorAll('[data-crfd]'),function(b){b.classList.toggle('on',!CRS.q&&(CRS.fd||'all')===b.getAttribute('data-crfd'))});var z=$('#crnone');if(z)z.hidden=n>0}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='crq'){CRS.q=e.target.value;crFdApply()}});
/* 2027-01-02：老師一選好〔🎮 3D 闖關 25 題〕、還沒按開始 ➜ 雲端 rooms/0班/nx 留一個記號，已經登入、正在等的平板先下載 3D 的圖（live/_stu_rt.js preQ）。一班一分鐘最多寫一次 */
var CRNX={};function crNx(){var r;if(CRS.set!=='f2g'||!H.cls||typeof LDB==='undefined'||!LDB.on())return;r=LV.room(H.cls);if(Date.now()-(CRNX[r]||0)<6e4)return;CRNX[r]=Date.now();LDB.set('rooms/'+r+'/nx',{s:'f2g',t:Date.now()})}
function crDraw(){var c=H.cls||'';if(CRS.cls!==c){CRS.cls=c;CRS.set=crSets()[0][0];CRS.gs=null}   /* 換 班 ＝ 回到 第一套 */
  if(!crSets().some(function(x){return x[0]===CRS.set})){CRS.set=crSets()[0][0];CRS.gs=null}if(!CRS.gs)CRS.gs=crGs().map(function(g){return g[0]});if(crX())CRS.m='self';crNx();
  var h='<button id="crback2" class="crtr">⬅ 回 設定</button>'+'<div class="sett"><h1>'+crTitle()+'　<small>'+esc(c)+' 班</small></h1></div><div id="crwho"></div>'+
  '<div class="sbox"><h2><b class="sn">1</b> 哪一套 題目</h2>'+crFdBar()+'<div class="row" id="crsrow">'+crSets().map(function(x){var f=crFdOf(x[0]);return '<button data-crs="'+x[0]+'" data-fd="'+f+'" data-nm="'+esc(String(x[1]).replace(/\s+/g,''))+'" class="'+(CRS.set===x[0]?'on':'')+'"'+(crFdShow(x)?'':' hidden')+'>'+esc(x[1])+'</button>'}).join('')+'</div><div class="note crnone" id="crnone" hidden>🔎 找不到：換 一個 字，或 按〔📁 全部〕</div></div>'+
  (CRS.set==='vs'?vsBox():crX()?'<div class="sbox crxb"><h2><b class="sn">2</b> '+esc(crSets().filter(function(x){return x[0]===CRS.set})[0][1])+'</h2><div class="note big2">'+(crLW()?(CRS.set==='az'?'🔠 依 順序 背 寫 <b>A a ➜ B b ➜ … ➜ Z z</b>（26 頁，一頁 一個 字母：① 大寫 ➜ ② 小寫；順序 不可以 錯）。一頁 限時 <b>'+(CRS.as||25)+' 秒</b>，時間 到 沒 寫完 ＝ 錯、自動 下一頁；整個 測驗 ＝ 下面 選 的 分鐘，時間 到 還 沒 寫到 的 字母 ＝ 錯。<div class="row">⏱ 一頁 幾 秒：'+[15,20,25,30].map(function(x){return '<button data-cras="'+x+'" class="crmin'+((CRS.as||25)===x?' on':'')+'">'+x+' 秒</button>'}).join('')+'</div>':CRS.set==='la'?'一回 10 題：🔊 聽 一個 <b>字母</b> ➜ 寫 它 的 <b>大寫</b> 或 <b>小寫</b>（10 個 字母 不 重複）':CRS.set==='lf'?'一回 10 題：🔊 聽 一個 <b>單字</b> ➜ 寫 它 的 <b>第一個 字母</b> 的 <b>大寫</b> 或 <b>小寫</b>':'一回 10 題（10 個 字母）：看 字母 ➜ 寫 它 的 <b>大寫</b> 或 <b>小寫</b>')+'（四線格 放大、頂天 立地 不超線）。開始 前 一段 秒懂 動畫。<br>🏆 排行榜：先 比 <b>💯 正確率</b>，一樣 再 比 <b>⚡ 遊戲 積分</b>（寫 對 又 快 ＝ 積分 高）。</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+(CRS.set==='az'?[5,8,10,11,15]:[3,5,8,10]).map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='snd'?sndBox()+'</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[4,6,8,10,12].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='spl'?splBox()+'</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[3,5,8,10,12].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='r2s'?r2sBox()+'</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[5,8,10,12].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='h4'?h4Box():CRS.set==='go'?goBox()+'</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[5,8,10,12,15].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='pm'?pmBox()+'</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[5,8,10,12].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='se'?seBox()+'</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[10,12,15,20].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='l34'?'25 題（'+(String((H&&H.cls)||'').charAt(0)==='4'?'四年級 第三、四課 My Home：我家 尋寶 大冒險':'三年級 第三、四課')+'）：9 種 題型 全 英文，答錯 有 綠底 錯題 分析。<b>時間 到 準時 結束</b>，答了 幾題 就 送 幾題 ➜ 排行榜 先 比 <b>💯 正確率</b>。</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[8,10,12,15].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='l3b'?l3bBox()+'</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[8,10,12,15].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='c25'?'25 題：前 15 題 <b>CVC 遊戲</b>（每 一個 學生、每 一回合 組合 都 不一樣）＋ 最後 10 題 <b>課本 單字</b>（'+(String((H&&H.cls)||'').charAt(0)==='4'?'四年級 My Home':'三年級 We Can Help')+'）。<b>時間 到 準時 結束</b>，答了 幾題 就 送 幾題 ➜ 排行榜 先 比 <b>💯 正確率</b>。</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2><div class="row">'+[8,10,12,15].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>':CRS.set==='f2g'?'一個人一台平板。8 關、8 種遊戲，一共 25 題。<br>時間到自動結束，答了幾題就算幾題。做第 2 次的學生：先練上次答錯的。</div></div><div class="sbox"><h2><b class="sn">3</b> ⏱ 限時幾分鐘</h2><div class="row">'+[12,15,20,25,30].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div><div class="sbox x5pk"><div>📺 不用平板的班</div><a href="../vs/index.html?try=mix&two=1&g='+crGr()+'&tp=f2g&fr=1" target="_blank" onclick="window.open(this.href,\'f2pk\');return false">👥 兩位同學到前面 PK</a></div>':'全部 關卡 連著 玩、每一次 重新 抽（做過 的 題目 先 不出）；學生 自己 答（一個人 或 兩個人 輪流）。<b>時間 到 準時 結束</b>，答了 幾題 就 送 幾題 ➜ 前 10 名 排行榜 ➜ 頒獎 典禮。'+(pk5Is()?pk5Box():'')+'</div></div>'+
  '<div class="sbox"><h2><b class="sn">3</b> ⏱ 限時 幾 分鐘</h2>'+
   '<div class="crqk"><b>⚡ 快下課（快速 複習）</b><small>題目 先 出 這一班 最常 錯 的 3 關</small><div class="row">'+[1,2,3,5,8,10].map(function(m){return '<button data-crmin="'+m+'" class="crmin qk'+(crMin()===m?' on':'')+'">'+m+' 分鐘 作答</button>'}).join('')+'</div></div>'+
   '<div class="crqk full"><b>📝 完整</b><div class="row">'+[12,15,20,25,30,40].map(function(m){return '<button data-crmin="'+m+'" class="crmin'+(crMin()===m?' on':'')+'">'+m+' 分鐘</button>'}).join('')+'</div></div>'+
   '<div class="note">💯 分數 ＝ <b>正確率</b>（答對 ÷ 已經 答 的 題數）：時間 到、提早 結束、沒有 做完，都 公平。</div></div>'):'')+
  (crX()?'':'<div class="sbox"><h2><b class="sn">2</b> 哪 幾種 遊戲 <button data-cra="1" class="ghost">☑ 全選</button><button data-cra="0" class="ghost">☐ 全部 不選</button></h2><div class="crgs">'+crGs().map(function(g,i){var on=CRS.gs.indexOf(g[0])>=0;
    return '<button data-crg="'+g[0]+'" class="crgb'+(on?' on':'')+'"><span class="crn">第 '+(i+1)+' 關</span><span class="cric">'+g[1]+'</span><b>'+esc(g[2])+'</b><em>'+(on?'☑':'☐')+'</em></button>'}).join('')+'</div></div>'+
  '<div class="sbox"><h2><b class="sn">3</b> 怎麼 玩</h2><div class="row"><button data-crm="self" class="crmb'+(CRS.m==='self'?' on':'')+'"><b>🙋 學生 自己 答</b><small>每個人 照 自己 的 速度 玩 老師 選 的 遊戲（一種 '+(crGr()==='4'?10:8)+' 題）</small></button>'+
    '<button data-crm="sync" class="crmb'+(CRS.m==='sync'?' on':'')+'"><b>👥 全班 同步</b><small>全班 一起 做 同一題，老師 按〔▶ 下一題〕</small></button></div></div>')+
  '<div class="row mkrow"><button id="crstart" class="big">▶ 開始</button>'+(CRS.set==='snd'?'':'<button class="ghost hsay hsay0'+(H.say?'':' off')+'">'+sayTx()+'</button><button class="ghost hskw'+(typeof waSkip==='function'&&waSkip()?' off':'')+'">'+(typeof waSkipTx==='function'?waSkipTx():'')+'</button>')+'<button id="crback" class="ghost">⬅ 回 設定</button><span id="crmsg" class="note"></span></div>';
  $('#hcr .in').innerHTML=h;if(CRS.vq)vsqApply();crWhoStart()}
/* 第五十九次 老師 1-(1)：設定 畫面 就 看得到 誰 已經 登入；全班 到齊 ➜〔▶ 開始〕發光 */
function crWhoStart(){var c=H.cls;if(!c||!LDB.on())return;if(CRS.wst)CRS.wst();clearInterval(CRS.wtm);
  var dw=function(){var e=$('#crwho');if(!e){if(CRS.wst){CRS.wst();CRS.wst=null}clearInterval(CRS.wtm);return}var L=online().filter(function(id){return id.slice(0,3)===String(c)});e.innerHTML=typeof vzT==='function'?vzT(whoHTML(L,c)):whoHTML(L,c);whoBtn('#crstart',clsSize(c)&&L.length>=clsSize(c))};
  CRS.wst=LDB.poll('rooms/'+LV.room(c)+'/p',1500,function(v){seeP(v);dw()});CRS.wtm=setInterval(dw,2000);dw()}
function crShuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* 2026-12-20 第一百四十一次：🏁 期末〔新版〕（f2a～f2e）題庫 加密 ➜ 開始 的 時候 把 鑰匙 寫到 rooms/0班/k2（平板 只 收 3 小時 內 的），〔⏹ 結束〕刪掉。
   鑰匙 ＝ 這台 電腦 存 的（第一次 問 老師 通關密語，算 好 存 起來；不 存 密語）*/
function f2HostKey(cb){var ask=function(){var p=window.prompt('🔑 請 輸入 期末〔新版〕的 通關密語（這台 電腦 只 要 輸入 一次）');if(!p){cb('');return}F2.pass(p).then(function(r){cb(r.k)},function(){alert('❌ 通關密語 不對');cb('')})},k=F2.saved();
  if(!window.FIN2E||!F2.ok()){alert('這台 電腦 的 瀏覽器 不能 解開 題目（要 用 https 網址）');cb('');return}if(!k){ask();return}F2.dec(k).then(function(){cb(k)},function(){try{localStorage.removeItem('f2key')}catch(e){}ask()})}
/* 2027-01-02：🎮 3D 闖關 25 題 ＝ 新的遊戲：老師在這台電腦試玩過、按了〔同意〕才開得了（老師訊息 197：「先做預覽給我看」）。同意一次就記住；要重新問 ➜ 刪掉 localStorage x5ok */
function x5Ok(go){var g4=String((typeof H!=='undefined'&&H&&H.cls)||'').charAt(0)==='4',ky=g4?'x5ok4':'x5ok',ok='';try{ok=localStorage.getItem(ky)||''}catch(e){}if(ok==='1'){go();return}var o=document.getElementById('x5ok');if(!o){o=document.createElement('div');o.id='x5ok';document.body.appendChild(o)}
  o.innerHTML='<div class="x5okb"><h2>🎮 '+(g4?'四':'三')+'年級 3D 闖關 25 題：新的遊戲</h2><p>您試玩過了嗎？試玩過、您同意了，才會給學生用。</p><div class="x5okr"><a class="x5okt" href="../g3mid/x25go.html'+(g4?'?g=4':'')+'" target="_blank" rel="noopener">▶ 先試玩</a><button type="button" class="x5oky">✅ 我同意，給學生用</button></div><button type="button" class="x5okn">先不要開</button></div>';
  o.className='on';o.querySelector('.x5oky').onclick=function(){try{localStorage.setItem(ky,'1')}catch(e){}o.className='';go()};o.querySelector('.x5okn').onclick=function(){o.className=''}}
/* 2026-12-25 第一百五十次：⚔️ 左右對戰選了期末〔新版〕的主題（cfg.tp ＝ f2a～f2e）也要給鑰匙、結束就收回 */
function f2C(c){return !!c&&(/^f2[a-egr]/.test(c.set||'')||(c.set==='vs'&&/^f2[a-eg]$/.test(c.tp||'')))}
function crStart(){var m=$('#crmsg');if(!crGr()){m.textContent='請 先 選 班';return}if((CRS.set==='f2g'||CRS.set==='vs'&&CRS.vtp==='f2g')&&!CRS.x5k){x5Ok(function(){CRS.x5k=1;crStart();CRS.x5k=0});return}var gs=crGs().map(function(g){return g[0]}).filter(function(id){return CRS.gs.indexOf(id)>=0});
  if(!gs.length&&!crX()){m.textContent='② 請 選 遊戲';return}if(crX())CRS.m='self';if(!LDB.on()){m.textContent='📶 現場任務 還沒 設定 Firebase';return}
  var deck=[];if(CRS.m==='sync')gs.forEach(function(id){var B=CD().B[CRS.set][id]||[];crShuf(B.map(function(_,i){return i})).slice(0,8).forEach(function(i){deck.push([id,i])})});
  var cfg={on:1,t:Date.now(),set:CRS.set,gs:gs,m:CRS.m,q:CRS.m==='sync'?0:-1,deck:deck};if(crX()){cfg.d=crMin()*60000;cfg.left=cfg.d;cfg.fin=0}if(CRS.set==='az')cfg.as=CRS.as||25;if(CRS.set==='pm')cfg.pk=CRS.pk||'srA';if(CRS.set==='go')cfg.pk=goPk();if(CRS.set==='h4')cfg.pk=h4Pk();if(CRS.set==='r2s')cfg.pk=CRS.r2k||'1';if(CRS.set==='l3b'){cfg.pk=CRS.l3k||'1';cfg.sp=CRS.l3s==='b'?'b':'a'}if(CRS.set==='se')cfg.sp=CRS.seS==='b'?'b':'a';if(pk5On())cfg.pk5=1;if(CRS.set==='spl'){cfg.pk=CRS.spk||'1';cfg.sm=CRS.spm||'ty'}if(CRS.set==='vs'){cfg.vm='e';cfg.qs=CRS.vqs||15;cfg.vn=vsVn();cfg.tp=CRS.vtp||'';cfg.tg=vsTg();cfg.pm=vsPm();if(CRS.vduo)cfg.duo=CRS.vduo}if(CRS.set==='snd'){cfg.pk=CRS.sndk||'a';cfg.two=CRS.snd2?1:0;cfg.sm=CRS.snds==='b'&&!CRS.snd2?'b':'a';cfg.ph=1}H.code=LV.room(H.cls);m.textContent='⏳ 開始 中…';
  if(f2C({set:CRS.set,tp:CRS.vtp})&&!CRS.k2ok){m.textContent='🔑 準備 期末〔新版〕的 鑰匙…';f2HostKey(function(k){if(!k){m.textContent='❌ 沒有 通關密語（或 打錯），請 再 按 一次〔▶ 開始〕';return}LDB.must('PUT','rooms/'+H.code+'/k2',{k:k,t:Date.now()},6).then(function(ok){if(!ok){m.textContent='📶 連不到 Firebase，請 再 按 一次';return}CRS.k2ok=1;crStart();CRS.k2ok=0})});return}
  if(crX()&&!crLW()&&CRS.set!=='snd'&&CRS.set!=='c25'&&CRS.set!=='l34'&&CRS.set!=='se'&&CRS.set!=='l3b'&&CRS.set!=='pm'&&CRS.set!=='go'&&CRS.set!=='h4'&&CRS.set!=='r2s'&&CRS.set!=='vs'&&CRS.set!=='f2r'&&CRS.set!=='f2g'&&crMin()<=10&&!CRS.qgDone){m.textContent='⏳ 找 這一班 最常 錯 的 3 關…';crQG(function(qg){CRS.qgDone=1;CRS.k2ok=1;crStart();CRS.qgDone=0;CRS.k2ok=0},1);return}if(crX()&&!crLW()&&CRS.set!=='snd'&&CRS.set!=='c25'&&CRS.set!=='l34'&&CRS.set!=='se'&&CRS.set!=='l3b'&&CRS.set!=='pm'&&CRS.set!=='go'&&CRS.set!=='h4'&&CRS.set!=='vs'&&CRS.set!=='f2r'&&crMin()<=10){cfg.qk=1;cfg.qg=CRS.qg||[]}   /* 第三十八次 C44 ④ B：5／8／10 分鐘 ＝ ⚡ 快速 模式 */
  LDB.must('PUT','rooms/'+H.code+'/cr',cfg,6).then(function(ok){if(!ok){m.textContent='📶 連不到 Firebase，請 再 按 一次';return}if(cfg.set==='h4')h4Did(cfg.pk);CRS.cfg=cfg;CRS.ended=0;CRS.rv=false;CRS.ans={};CRS.crp={};CRS.lbp={};CRS.t0=Date.now();LKB.start();crOld(cfg);crHFetch(H.code);crPrevB();crRun();scr('hcrr');crPoll();if(cfg.d)crTick()})}
/* 2027-01-01：開始的時候先記下「雲端已經有哪些作答」➜ 錯題分析只算這一場新來的。以前只看時間（往前多算 1 分鐘）：老師很快再開一場，會把上一場的錯題也算進來 */
function crOld(cfg){CRS.old=null;if(!LDB.get)return;LDB.get('rooms/'+H.code+'/crw').then(function(v){if(CRS.cfg!==cfg)return;var o={};Object.keys(v||{}).forEach(function(id){Object.keys(v[id]||{}).forEach(function(u){o[id+'/'+u]=1})});CRS.old={t:cfg.t,o:o}},function(){})}
function crPoll(){if(CRS.stop)CRS.stop();var room=H.code,cfg=CRS.cfg;if(!cfg)return;
  var a=LDB.poll('rooms/'+room+'/crp',1200,function(v){CRS.crp=v||{};crRun()}),b=LDB.poll('rooms/'+room+'/cra',1000,function(v){CRS.ans=v||{};crRun()}),d=LDB.poll('rooms/'+room+'/p',1500,function(v){seeP(v);crRun()});CRS.stop=function(){a();b();d()};hqr(true)}
function crName(){if(say5(CRS.cfg))return '🎤 '+(sayG(CRS.cfg)===3?'三':'四')+'年級 期末句型 口說'+(sayB(CRS.cfg)?'〔基礎〕':'〔進階〕')+'5 題';if(CRS.cfg.set==='snd')return '🎤 字母的聲音 '+SNN[CRS.cfg.pk==='o'?'o':'a'];if(CRS.cfg.set==='h4')return '🎰 拼音拉霸機 · '+h4Nm(CRS.cfg.pk);for(var i=0;i<CD().sets.length;i++)if(CD().sets[i][0]===CRS.cfg.set)return CD().sets[i][1];return ''}
function crG(id){for(var i=0;i<CD().gs.length;i++)if(CD().gs[i][0]===id)return CD().gs[i];return [id,'','']}
function crPct(a,b){return b?Math.round(a/b*100):0}
function crRun(){var cfg=CRS.cfg;if(!cfg)return;crPrevB();var o=$('#hcrr .in'),h='<div class="sett"><h1>'+esc(crName())+'　<small>'+esc(H.cls)+' 班 · '+(cfg.m==='sync'?'👥 全班 同步':'🙋 學生 自己 答')+'</small></h1></div>';
  var joined=Object.keys(CRS.crp).filter(function(id){return CRS.crp[id]&&CRS.crp[id].t===cfg.t});
  /* 2026-10-27 第三十二次（老師：學生 看不到 任務）：最上面 一條 ＝ 誰 已經 在 平板 上 連上 了（📱 綠）、誰 開始 作答 了（✍️）；還沒 進來 的 ＝ 掃 右下角 QR */
  var on=online().filter(function(id){return id.slice(0,3)===String(H.cls)}),A0=cfg.m==='sync'?CRS.ans[cfg.t+'_'+cfg.q]||{}:CRS.crp;
  h+='<div class="crjn"><span class="crjt">📱 已經 連上 <b>'+on.length+'</b> 人</span>'+(on.length?on.map(function(id){var st=A0[id]&&(cfg.m==='sync'||A0[id].t===cfg.t);return '<span class="crj'+(st?' ok':'')+'">'+(+id.slice(3))+(st?' ✍️':'')+'</span>'}).join(''):'<span class="crjh">👉 請 學生 掃 右下角 QR Code ➜ 打 5 碼 登入 ➜ 自動 進來</span>')+'</div>';
  if(cfg.set==='snd'){if(!cfg.fin)sndLB();return}
  if(cfg.d){if(!cfg.fin)crLB();return}   /* 2026-10-30 第三十四次 第 12-(3) 點：期中 挑戰 ＝ 即時 排行榜（畫面 不 整個 重畫，名次 滑 上去）*/
  if(cfg.m==='self'){var tn=0,to=0;joined.forEach(function(id){tn+=+CRS.crp[id].n||0;to+=+CRS.crp[id].ok||0});
    h+='<div class="crsum"><span>👥 已經 開始 <b>'+joined.length+'</b> 人</span><span>📝 一共 答了 <b>'+tn+'</b> 題</span><span>🎯 平均 正確率 <b>'+crPct(to,tn)+'</b></span></div><div class="crseat">'+
      joined.sort().map(function(id){var p=CRS.crp[id],g=crG(p.g),r=crPct(+p.ok||0,+p.n||0);return '<div class="crs '+(p.n?(r>=81?'p2':r>=60?'p1':'p0'):'')+'"><b>'+(+id.slice(3))+' 號</b><span>'+g[1]+'</span><small>答 '+(+p.n||0)+' 題 · ✅ '+(+p.ok||0)+'</small></div>'}).join('')+'</div>'+
      (joined.length?'':'<div class="note big2">學生 在〔⚡ 現場任務〕平板 上 會 自動 跳進來（要 先 登入）</div>')+
      '<div class="hbar"><button id="crend" class="big stopb">⏹ 結束</button></div>'}
  else{var q=cfg.q,d=cfg.deck[q]||cfg.deck[0],g=crG(d[0]),A=CRS.ans[cfg.t+'_'+q]||{},ids=Object.keys(A),ok=ids.filter(function(k){return A[k]===1}).length,ex=(CD().B[cfg.set][d[0]]||[])[d[1]]||['',''];
    h+='<div class="crq"><div class="crqn">第 <b>'+(q+1)+'</b> ／ '+cfg.deck.length+' 題</div><div class="crqg"><span>'+g[1]+'</span>'+esc(g[2])+'</div>'+
      '<div class="crqa"><span>✍️ 已經 答 <b>'+ids.length+'</b> 人'+(joined.length?' ／ '+joined.length:'')+'</span><span>✅ 答對 <b>'+ok+'</b> 人</span><span>🎯 <b>'+crPct(ok,ids.length)+'</b></span></div>'+
      (CRS.rv?'<div class="crans"><div class="cre">✅ '+esc(ex[0])+'</div><div class="crz">'+esc(ex[1])+'</div></div>':'<div class="note big2">題目 在 學生 的 平板 上（聽力 題 學生 自己 聽）</div>')+'</div>'+
      '<div class="hbar">'+(CRS.rv?'':'<button id="crrv" class="ghost">👀 公布 答案</button>')+'<button id="crend" class="ghost">⏹ 結束</button><button id="crnx" class="big go">'+(q+1<cfg.deck.length?'▶ 下一題':'🏁 結束，看 結果')+'</button></div>'}
  o.innerHTML=h}
function crNext(){var cfg=CRS.cfg;if(!cfg)return;if(cfg.q+1>=cfg.deck.length){crEnd();return}cfg.q++;CRS.rv=false;LDB.must('PATCH','rooms/'+H.code+'/cr',{q:cfg.q},6);crRun()}
/* 2026-12-22 第一百四十五次（老師 第 3-(1) 點）：這 一場 的 全班 成績表＋〔照 座號〕〔高 ➜ 低〕〔低 ➜ 高〕（score/_sortbar.js）。
   大螢幕 全班 都 看得到 ➜ 預設 收起來，老師 按〔📋 看 全班 成績表〕才 打開 */
function crTbl(cfg){var R=[];
  if(cfg.m==='sync'){var A={};cfg.deck.forEach(function(d,i){var a=CRS.ans[cfg.t+'_'+i]||{};Object.keys(a).forEach(function(id){var p=A[id]=A[id]||[0,0];p[1]++;if(a[id]===1)p[0]++})});R=Object.keys(A).map(function(id){return {id:id,ok:A[id][0],n:A[id][1],s:crPct(A[id][0],A[id][1])}})}
  else R=crRows().filter(function(x){return x.n>0}).map(function(x){return {id:x.id,ok:x.ok,n:x.n,s:Math.round(x.s),sc:Math.round(crSc(x))}});
  if(R.length<3)return '';R.sort(function(a,b){return a.id<b.id?-1:1});
  return '<div class="crtw crendp"><button id="crtb" class="ghost">📋 看 全班 成績表（老師 看）</button><div id="crtt" hidden><table class="crtt"><tr><th>號碼</th><th>姓名</th><th>'+(say5(cfg)?'總分（滿分 '+sayMx(cfg)+'）':'正確率')+'</th><th>'+(say5(cfg)?'說對幾句':'答對／題數')+'</th></tr>'+R.map(function(x){return '<tr><td>'+(+x.id.slice(3))+'</td><td>'+esc(nmOf(x.id)||'')+'</td><td class="'+(x.s>=81?'p2':x.s>=60?'p1':'p0')+'">'+(say5(cfg)?x.sc+' 分':x.s+'%')+'</td><td>'+x.ok+'／'+x.n+'</td></tr>'}).join('')+'</table></div></div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#crtb');if(!b)return;var t=$('#crtt');t.hidden=!t.hidden;b.textContent=t.hidden?'📋 看 全班 成績表（老師 看）':'📋 收起來'});
function crEnd(){var cfg=CRS.cfg;if(!cfg)return;CRS.ended=1;if(f2C(cfg))LDB.del('rooms/'+H.code+'/k2');LKB.end(cfg);   /* 寫 on:0；平板打開還是繼續鎖著看結果 ＝ live/_lkb.js */if(CRS.stop)CRS.stop();CRS.stop=null;
  if(cfg.set==='snd'){sndEnd();crLk(cfg.t);CRS.cfg=null;return}
  /* 結果：同步 ＝ 每一種 遊戲 的 正確率；自己 答 ＝ 每一個 座號 */
  var h='<div class="sett crendp"><h1>🏁 '+esc(crName())+' 結束 了</h1></div>';
  if(cfg.m==='sync'){var per={};cfg.deck.forEach(function(d,i){var A=CRS.ans[cfg.t+'_'+i]||{},k=Object.keys(A),p=per[d[0]]=per[d[0]]||[0,0];p[1]+=k.length;p[0]+=k.filter(function(x){return A[x]===1}).length});
    h+='<div class="crres">'+Object.keys(per).map(function(id){var g=crG(id),r=crPct(per[id][0],per[id][1]);return '<div class="crr '+(per[id][1]?(r>=81?'p2':r>=60?'p1':'p0'):'')+'"><span>'+g[1]+'</span><b>'+esc(g[2])+'</b><em>'+(per[id][1]?r+' 分':'—')+'</em></div>'}).join('')+'</div>'}
  else h+='<div class="note big2 crendp">每一個 人 的 成績 已經 送到 老師看板〔🏫 課堂複習〕大表。</div>';
  h+=crTbl(cfg);
  h+='<div class="crlk crlkb"></div><div class="note">成績 在 老師看板〔🏫 課堂複習〕（只 算 已經 作答 的 題目；時間 到 沒有 選 ＝ 答錯）</div><div class="hbar"><button id="crhome" class="big go">⬅ 回 設定</button></div>';
  $('#hcrr .in').innerHTML=h;crLk(cfg.t);CRS.cfg=null}
document.addEventListener('click',function(e){var t=e.target,c=function(s){return t.closest?t.closest(s):null},b;
  if((b=c('[data-crt]'))){if(!crGr()){fdMsg('① 請 先 選 班（上面 的 班級 號碼）');return}var k=b.getAttribute('data-crt');var pk=function(){CRS.cls=H.cls||'';CRS.only=null;CRS.set=k;CRS.gs=null;CRS.fd=crFdOf(k);CRS.q='';CRS.fdT=fdTitle(CRS.fd);crDraw();scr('hcr')};if(k==='f2g')x5Ok(pk);else pk();return}
  if((b=c('[data-fdo]'))){var o=b.getAttribute('data-fdo');FDS.o=FDS.o===o?'':o;FDS.q='';try{localStorage.setItem('lv_fd',FDS.o)}catch(e){}setDraw();return}
  if((b=c('[data-crgo]'))){CRS.fdT='';if(!crGr()){var m=$('#mkm');if(m)m.textContent='請 先 選 班';return}var go=b.getAttribute('data-crgo');CRS.only=go==='fin'||go==='mid25'?go:null;CRS.gs=null;crDraw();scr('hcr');return}
  if((b=c('[data-crfd]'))){CRS.fd=b.getAttribute('data-crfd');CRS.q='';var qi=$('#crq');if(qi)qi.value='';crFdApply();return}
  if((b=c('[data-crs]'))){var ns=b.getAttribute('data-crs');if(ns!==CRS.set)CRS.gs=null;CRS.set=ns;crDraw();return}
  if((b=c('[data-crg]'))){var id=b.getAttribute('data-crg'),i=CRS.gs.indexOf(id);if(i>=0)CRS.gs.splice(i,1);else CRS.gs.push(id);crDraw();return}
  if((b=c('[data-cra]'))){CRS.gs=b.getAttribute('data-cra')==='1'?crGs().map(function(g){return g[0]}):[];crDraw();return}
  if((b=c('[data-cras]'))){CRS.as=+b.getAttribute('data-cras');crDraw();return}   /* 第五十二次 第 7 點：🔠 A～Z 一頁 幾 秒 */
  if((b=c('[data-crmin]'))){crMin();CRS.min=+b.getAttribute('data-crmin');   /* 先對好「哪一種玩法」再記：以前選了四選一以外的玩法，按 20 分鐘又變回 15（2027-01-01 發現；第四十七次修過一半）*/crDraw();return}
  if((b=c('[data-crm]'))){CRS.m=b.getAttribute('data-crm');crDraw();return}
  if(c('#crstart')){crStart();return}if(c('#crback')||c('#crback2')||c('#crhome')){setDraw();scr('hset');return}if(c('.crprev')){crPrev();return}
  if(c('#crrv')){CRS.rv=true;crRun();return}if(c('#crnx')){crNext();return}if(c('#crend')){if(CRS.cfg&&CRS.cfg.d&&!CRS.cfg.fin){crUp();return}crEnd();return}
  if(c('#crxa')){crShowX();return}if(c('#crxe')){crEnd();return}});

/* ══ 2026-10-30 第三十四次 第 10、12 點：📝 期中 挑戰（25／50 題、新 25／新 50）在 大螢幕 ══
   ① 限時（crTick：每 0.5 秒 算 還剩 多久，每 5 秒 寫 一次 rooms/0班/cr/left 給 平板 倒數）② 作答 中 ＝ 即時 排行榜（crLB：前 10 名 一列 一列，名次 換 了 ＝ 滑 上去／下去、▲ 往上 幾名、👑 新 的 第 1 名）
   ③ 時間 到（crUp）＝ 寫 fin:1 ➜ 平板 答了 幾題 就 送 幾題 ➜ 等 6 秒 收 最後 的 分數 ➜ crShowX：🏆 前 10 名（最 後面 的 名次 在 最下面，一個一個 往上 翻開）➜ ⚔ 前 5 名 決戰 ➜ 🥉🥈🥇 ➜ 頒獎台（榮譽榜 那一套 GLORY，每一次 不同 風格，沒有 聲音）
   兩人 一台：crp/5碼 的 p ＝ 另一個 人 ➜ 最上面 一條、排行榜 都 寫「12 👥 15」 */
function crLeft(){var c=CRS.cfg;return c&&c.d?Math.max(0,c.d-((CRS.hold||Date.now())-CRS.t0)):0}   /* hold ＝ 老師上鎖的那一刻：時間停住 */
function crMM(ms){var x=Math.ceil(ms/1000);return Math.floor(x/60)+':'+('0'+x%60).slice(-2)}
function crTick(){clearInterval(CRS.tk);var last=0;CRS.tk=setInterval(function(){var c=CRS.cfg;if(!c||!c.d||c.fin){clearInterval(CRS.tk);return}var l=crLeft(),k=$('#crclk');
  if(k){k.textContent=(CRS.hold?'⏸ ':'⏱ ')+crMM(l);k.classList.toggle('lo',l<60000)}
  if(Date.now()-last>5000){last=Date.now();LDB.must('PATCH','rooms/'+H.code+'/cr',{left:l},3)}if(c.set==='snd')sndTick();if(l<=0)crUp()},500)}
/* 2026-12-08 第八十三次（老師：第 2 次 以後 10 題；最後 呈現「第（N）次 任務 的 全班 前 10 名＋進步 前 5 名」）：
   平板 送 r ＝ 現在 第 幾 次、rh ＝ 前面 每 一次 做完 的 {s,ok,n}。crRows(第幾次)：預設 ＝ 大螢幕 上面 選 的〔第 N 次〕（CRS.lbr，沒 選 ＝ 第 1 次）；
   第 2 次 以後 的 📈 進步 ＝ 跟 自己 上一次（第 N－1 次）比。*/
function crRows(rr){var c=CRS.cfg,L=[];rr=rr||CRS.lbr||1;Object.keys(CRS.crp).forEach(function(id){var p=CRS.crp[id];if(!p||p.t!==c.t)return;var r=+p.r||1,o=r===rr?{s:+p.s||0,ok:+p.ok||0,n:+p.n||0}:rr<r&&p.rh&&p.rh[rr-1]?p.rh[rr-1]:null;if(!o)return;
  var pv=rr>1&&p.rh&&p.rh[rr-2];L.push({id:id,s:+o.s||0,ok:+o.ok||0,n:+o.n||0,p:p.p||'',gp:r===rr?+p.gp||0:0,b0:rr>1?(pv?+pv.s||0:null):p.b0,b1:rr>1?null:p.b1,lr:+p.lr||0,rr:rr})});
  /* 2026-11-01 第三十九次（老師 C45 ③ 甲）：正確率 計分，答 1～2 題 也 可能 100 分 ➜ 答不到 CRMIN（5）題 的 不 排 名次、不上 前 10 名（分數 照樣 記），排在 最 後面、寫「答 N 題」 */
  if(rr===1)crHB(c,L);L.forEach(function(x){x.few=x.n<CRMIN});var VSO=c.set==='vs';L.sort(function(a,b){return (a.few-b.few)||b.s-a.s||(VSO?b.gp-a.gp||b.ok-a.ok:b.ok-a.ok||b.gp-a.gp)||a.n-b.n||(a.id<b.id?-1:1)});var rk=0,pv=null;L.forEach(function(x,i){if(x.few){x.rk=0;return}if(!pv||x.s!==pv.s||(!VSO&&x.ok!==pv.ok)||x.gp!==pv.gp)rk=i+1;x.rk=rk;pv=x});return L}
var CRMIN=5;
function crWho(x){return x.p?'<span class="crduo"><span class="crdp">'+nmI(x.id)+'</span><span class="crdp"><i>👥</i>'+nmI(x.p)+'</span></span>':nmI(x.id)}   /* 2026-11-09 第四十五次 第 2-(2) 點：兩人 一台 ＝ 兩個 名字 一樣 大（以前 第二位 是 0.6 倍 的 小字）*/
/* 2026-11-09 第四十五次 第 2-(1) 點（老師：排行榜 讓 教室 充滿 鬥志 和 笑聲 ➜ 每一次 呈現 都 不一樣、更 有趣 更 刺激）：
   10 種 主題 每 一場 換 一種（跟 上一場 一定 不一樣，localStorage cr_lbt）：跑道、車子、尾巴 的 特效、終點、超車 的 話 都 不同；
   每 一行 多 一句「🎯 再 對 N 題 ➜ 超車！」（怕 被 追上、想 追上）、第 1 名「🛡 守住！第 2 名 只 差 N 分」；全部 用 正向 的 話 */
/* 2026-11-18 第五十九次 老師 1-(2)(a)：圖示、名稱 嚴禁 幼稚（彩虹 王…學生 不 知道 是 什麼）➜ 只 留 最 酷 的 速度 主題；領先 換 人 一律 寫「👑 新 的 第 1 名」*/
var LBT=[{k:'race',n:'🏎 F1 賽車',v:'🏎️',tr:'🔥',f:'🏁',ov:'🏎️ 加速 超車！',ld:'👑 新 的 第 1 名'},{k:'rocket',n:'🚀 火箭',v:'🚀',tr:'✨',f:'🪐',ov:'🚀 點火 超越！',ld:'👑 新 的 第 1 名'},
 {k:'jet',n:'✈️ 噴射機',v:'✈️',tr:'💨',f:'🏁',ov:'✈️ 音速 超車！',ld:'👑 新 的 第 1 名'},{k:'moto',n:'🏍 重機',v:'🏍️',tr:'🔥',f:'🏁',ov:'🏍️ 壓車 超車！',ld:'👑 新 的 第 1 名'},
 {k:'dragon',n:'🐉 神龍',v:'🐉',tr:'🔥',f:'🏯',ov:'🐉 神龍 擺尾 超車！',ld:'👑 新 的 第 1 名'},{k:'snow',n:'🏂 滑雪',v:'🏂',tr:'❄️',f:'🚩',ov:'🏂 甩尾 超車！',ld:'👑 新 的 第 1 名'},
 {k:'train',n:'🚄 子彈 列車',v:'🚄',tr:'💨',f:'🚉',ov:'🚄 全速 超車！',ld:'👑 新 的 第 1 名'},{k:'ufo',n:'🛸 光速 飛碟',v:'🛸',tr:'⚡',f:'🌌',ov:'🛸 光速 超越！',ld:'👑 新 的 第 1 名'}];
function crLBT(){var l=-1;try{l=+(localStorage.getItem('cr_lbt')||-1)}catch(e){}var i=Math.floor(Math.random()*LBT.length);if(i===l)i=(i+1+Math.floor(Math.random()*(LBT.length-1)))%LBT.length;try{localStorage.setItem('cr_lbt',String(i))}catch(e){}return LBT[i]}
/* 差 幾題：要 再 對 k 題（一直 對）才 會 超過 上一名 的 分數 */
function crNeed(x,a){if(!a)return 0;for(var k=1;k<=9;k++)if((x.ok+k)*100/(x.n+k)>a.s+1e-9)return k;return 0}
function crGap(x,i,top){if(say5(CRS.cfg)){var a5=top[i-1];return i===0?'👑 領先 中！':crSc(a5)>crSc(x)?'差前一名 '+Math.round((crSc(a5)-crSc(x))*10)/10+' 分':'跟前一名同分'}if(i===0){var b=top[1];return b?'🛡 守住！第 2 名 差 '+Math.max(0,Math.round((x.s-b.s)*10)/10)+' 分':'👑 領先 中！'}var k=crNeed(x,top[i-1]);return k?'🎯 再 對 <b>'+k+'</b> 題 ➜ 超車！':'💪 全 對 衝 衝 衝！'}
function crRndTabs(){var c=CRS.cfg,e=$('#crrnd');if(!e||!c)return;if(CRS.lbrT!==c.t){CRS.lbrT=c.t;CRS.lbr=1}var mx=1;Object.keys(CRS.crp).forEach(function(id){var p=CRS.crp[id];if(p&&p.t===c.t)mx=Math.max(mx,+p.r||1)});
  var LR=CRS.lbr||1,k=mx+':'+LR;if(e.getAttribute('data-k')===k)return;e.setAttribute('data-k',k);if(mx<2){e.innerHTML='';return}
  e.innerHTML='<span class="crrndt">🔁 已經 有 人 做 第 2 次：看</span>'+Array.apply(null,Array(mx)).map(function(_,i){var n=0;Object.keys(CRS.crp).forEach(function(id){var p=CRS.crp[id];if(p&&p.t===c.t&&(+p.r||1)>=i+1)n++});return '<button data-crr="'+(i+1)+'" class="'+(LR===i+1?'on':'')+'">第 '+(i+1)+' 次 <small>'+n+' 人</small></button>'}).join('')}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-crr]');if(!b)return;CRS.lbr=+b.getAttribute('data-crr');CRS.built='';crLB()});
function crLB(){var c=CRS.cfg,o=$('#hcrr .in');if(!c)return;
  if(CRS.built!==c.t||!$('#crlbw')){CRS.built=c.t;CRS.lbp={};CRS.lsc={};CRS.ovt='';CRS.lead='';var hh=$('#hcrr');if(hh)hh.classList.toggle('simp',!!CRS.simp);if(CRS.lbtT!==c.t){CRS.lbtT=c.t;CRS.lbt=crLBT();CRS.cav=null;caLoad(crTK(c),function(M){CRS.cav=M;crCls()})}
    var LR=CRS.lbr||1;o.innerHTML='<div class="crxh"><div><h1>'+esc(crName())+(LR>1?' · 🔁 第 '+LR+' 次（10 題）':'')+'</h1><div class="crxs">'+esc(H.cls)+' 班 · '+(say5(c)?'分數 ＝ 口說 5 題的總分（滿分 '+sayMx(c)+' 分）':'分數 ＝ 正確率（答對 ÷ 已經 答 的 題數）')+(say5(c)?'':crLW(c.set)?' · 一樣 再 比 ⚡ 遊戲 積分':c.set==='vs'?' · 一樣 再 比 ⚡ 正確＋速度 · '+esc(VSM[c.vm==='c'?'c':'e'])+' · 一題 '+(c.qs||15)+' 秒':'')+(c.qk?' · ⚡ 快速 模式':'')+' · 時間 到 自動 結束</div></div><div class="crxr"><button id="crsimp" class="crsimp">'+(CRS.simp?'🎨 完整版':'🧹 簡潔版')+'</button><div id="crclk" class="crclk">⏱ '+crMM(crLeft())+'</div></div></div><div id="crcls" class="crcls"></div><div id="crrnd" class="crrnd"></div>'+
      '<div id="crjb" class="crjn"></div><div id="crlead" class="crlead"></div>'+'<div class="vsw2"><div class="vsl"><div class="vsh">🏆 全班 排行榜 <small>前 '+crTop()+' 名</small></div>'+'<div id="crlbw" class="crlbw lbt lbt-'+CRS.lbt.k+'"><div class="crlbe">👀 '+(say5(c)?'學生說完 5 題，名次就會出現在這裡（下面看得到每一位學生說到第幾題）':'學生 一 開始 答題，名次 就 會 出現 在 這裡')+'</div></div>'+'</div><div class="vsr"><div class="vsh pg">🚀 進步 排行榜 <small>'+(LR>1?'跟自己第 '+(LR-1)+' 次比':'跟自己同主題最近 3 次比')+'</small><a class="pgq" href="prog.html" target="_blank">❓ 怎麼 算</a></div><div id="crpg" class="crpg"></div></div></div>'+'<div id="crrest" class="crrest"></div>'+
      '<div class="hbar"><span class="crlf">⏱ 只 剩：</span>'+[1,2,3,5,8,10].map(function(m){return '<button data-crleft="'+m+'" class="'+(m===3?'ghost cr3':'ghost')+'">'+m+' 分鐘</button>'}).join('')+'<button id="crend" class="big stopb">⏹ 提早 結束</button></div>'}
  crRndTabs();var L=crRows(),on=online().filter(function(id){return id.slice(0,3)===String(H.cls)}),ids={};on.forEach(function(id){ids[id]=1});L.forEach(function(x){ids[x.id]=1;if(x.p)ids[x.p]=1});
  var pair={};L.forEach(function(x){if(x.p)pair[x.id]=x.p});var sh={},chips=Object.keys(ids).sort().filter(function(id){if(sh[id])return false;sh[id]=1;if(pair[id])sh[pair[id]]=1;return true}).map(function(id){var st=L.some(function(x){return x.id===id||x.id===pair[id]});
    return '<span class="crj'+(st?' ok':'')+'">'+(+id.slice(3))+(pair[id]?' 👥 '+(+String(pair[id]).slice(3)):'')+(st?' ✍️':'')+'</span>'});
  $('#crjb').innerHTML='<span class="crjt">📱 已經 連上 <b>'+Object.keys(ids).length+'</b> 人</span>'+(chips.length?chips.join(''):'<span class="crjh">👉 請 學生 掃 右下角 QR Code ➜ 登入 ➜ 自動 進來</span>');
  var W=$('#crlbw'),top=L.filter(function(x){return !x.few}).slice(0,crTop());if(top.length){var e=W.querySelector('.crlbe');if(e)e.remove()}
  var have={};[].forEach.call(W.querySelectorAll('.crlr'),function(r){have[r.getAttribute('data-id')]=r});
  top.forEach(function(x,i){var r=have[x.id],pr=CRS.lbp[x.id];delete have[x.id];if(!r){r=document.createElement('div');r.className='crlr nw';r.setAttribute('data-id',x.id);W.appendChild(r)}
    var up=pr!=null&&pr>i?pr-i:0;r.style.top=(i*10)+'%';r.className='crlr'+(i===0?' g1':i===1?' g2':i===2?' g3':'')+(up?' up':'')+(pr==null?' nw':'');
    /* 2026-11-03 第四十二次 第 4 點（老師：更 秒懂、更 好玩、更 刺激）：🏎 賽道 排行榜：每 一個 人 一條 跑道，自己 的 戰士 跑 到 分數 的 位置（100 分 ＝ 🏁）；
       超車 ＝ 綠色 閃光＋「🚀 超車 ▲2」＋ 大 橫幅；前 3 名 跑道 冒 🔥；第 1 名 戰士 戴 👑；分數 一格 一格 跳 上去 */
    var ps=CRS.lsc[x.id];if(ps==null)ps=0;
    var LT=CRS.lbt||LBT[0];r.innerHTML='<span class="crrk">'+(x.rk<=3?['🥇','🥈','🥉'][x.rk-1]:x.rk)+'</span><span class="crnm">'+crWho(x)+(vsP(x)>0?'<em class="vspb">📈 ＋'+vsP(x)+'</em>':'')+'</span><span class="crtrk'+(i<3?' hot':'')+'"><i style="width:'+Math.max(2,x.s)+'%"></i><span class="crrun" style="left:'+Math.max(2,Math.min(96,x.s))+'%">'+(i===0?'<b class="crcw">👑</b>':'')+'<em class="crveh">'+LT.v+'</em>'+heroI(x.id,'crhim')+(i<3?'<em class="crfl">'+LT.tr+'</em>':'')+'<i class="crsh"></i></span><span class="crfin">'+LT.f+'</span></span><span class="crsc"><b data-v="'+crSc(x)+'" data-f="'+ps+'">'+ps+'</b><small> 分</small></span><span class="crok">'+(say5(c)?'說對 '+x.ok+' 句':'答 '+x.n+' 題 · ✅ '+x.ok+(crLW(c.set)||c.set==='vs'?' · ⚡ '+x.gp:''))+'<small class="crgap">'+crGap(x,i,top)+'</small></span>'+(up?'<em class="crup">'+LT.ov+' ▲ '+up+'</em>':'');
    if(up>=1&&CRS.ovt!==x.id+':'+i&&(i<3||up>=2)){CRS.ovt=x.id+':'+i;var bo=$('#crlead');if(bo&&i>0){bo.innerHTML=crOvTxt(up,i,pr)+' '+nmI(x.id)+' ➜ 第 '+(i+1)+' 名！';bo.className='crlead ov'+Math.min(3,up);void bo.offsetWidth;bo.classList.add('on')}}if(up){r.classList.add('nitro');setTimeout(function(){r.classList.remove('nitro')},1300)}
    CRS.lsc[x.id]=crSc(x);CRS.lbp[x.id]=i});
  [].forEach.call(W.querySelectorAll('.crsc b[data-v]'),function(b){var f=+b.getAttribute('data-f'),v=+b.getAttribute('data-v');if(f===v)return;var t0=performance.now();(function tk(){var k=Math.min(1,(performance.now()-t0)/700);b.textContent=Math.round(f+(v-f)*k);if(k<1)requestAnimationFrame(tk)})()});
  Object.keys(have).forEach(function(id){have[id].remove();delete CRS.lbp[id]});vsProg(L);crCls(L);
  if(top[0]&&top[0].s>0&&top[0].id!==CRS.lead){var was=CRS.lead;CRS.lead=top[0].id;if(was){var b=$('#crlead');b.innerHTML='⚡ 逆轉 登頂！'+(CRS.lbt||LBT[0]).ld+'：'+nmI(top[0].id)+'！';b.className='crlead ov3';void b.offsetWidth;b.classList.add('on')}}
  var R2=L.filter(function(x){return !x.few}).slice(10),F=L.filter(function(x){return x.few});
  $('#crrest').innerHTML=(R2.length?'<span class="crrt">第 11 名 以後：</span>'+R2.map(function(x){return '<span>'+x.rk+'. '+nmI(x.id)+' '+crSc(x)+' 分（'+(say5(c)?'說對 '+x.ok+' 句':'答 '+x.n+' 題')+'）</span>'}).join(''):'')+
   (F.length?'<span class="crrt">'+(say5(c)?'🎤 說完 5 題就排名次：':'✍️ 答 滿 '+CRMIN+' 題 才 排 名次：')+'</span>'+F.map(function(x){return '<span>'+nmI(x.id)+(say5(c)?' 說了 '+x.n+' 題':' 答 '+x.n+' 題')+'</span>'}).join(''):'')}
/* 第五十九次 老師 1-(2)(b)：學生 最 喜歡「超車」➜ 更 多 帥 的 說法（照 情況 換）＋ 那 一行 衝刺 光束 */
function crOvTxt(up,i,pr){if(i===0)return '⚡ 逆轉！登頂';if(up>=3)return '🔥 一口氣 連超 '+up+' 人！';if(i<3&&pr>=3)return '🚀 衝進 前 3 名！';if(up>=2)return '💨 連超 2 人！';return (CRS.lbt||LBT[0]).ov}
/* 第五十九次 老師 1-(2)(c)：班級 平均 即時 排行榜（本班 ＝ 現在 的 平均；其他 班 ＝ 最近 一次 同 一個 任務）*/
function crCls(L){var e=$('#crcls'),c=CRS.cfg;if(!e||!c)return;L=L||crRows();var a=L.filter(function(x){return !x.few&&x.n>0}).map(function(x){return x.s}),M={};for(var k in (CRS.cav||{}))M[k]=CRS.cav[k];
  if(a.length)M[H.cls]={a:Math.round(a.reduce(function(x,y){return x+y},0)/a.length*10)/10,n:a.length,live:1};else delete M[H.cls];e.innerHTML=caStrip(M,crK())}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;if(t.closest('#crsimp')){CRS.simp=!CRS.simp;try{localStorage.setItem('cr_simp',CRS.simp?'1':'0')}catch(x){}var h=$('#hcrr');if(h)h.classList.toggle('simp',CRS.simp);t.closest('#crsimp').textContent=CRS.simp?'🎨 完整版':'🧹 簡潔版'}
  if(t.closest('#vsca')){var c=CRS.cfg||CRS.lastX;caCer(crTK(c),crTN(c),function(){var g=$('#vsgrow');if(g){try{GROW.stop(g)}catch(x){}g.remove()}crEnd()})}});
try{CRS.simp=localStorage.getItem('cr_simp')==='1'}catch(e){}
function crUp(){var c=CRS.cfg;if(!c||c.fin)return;c.fin=1;clearInterval(CRS.tk);crLk(c.t);if(f2C(c))LDB.del('rooms/'+H.code+'/k2');/* 第一百四十三次：時間 到 ＝ 平板 都 鎖 了，期末〔新版〕鑰匙 也 收回 */LKB.up(c);if(c.set==='vs'||c.set==='f2g'||c.pk5){crFb(c);return}   /* 結束以後有 15 秒問卷的任務：左右對戰（vs/_vs.js FS）、3D 闖關 25 題、每答 5 題 PK 一場（fbq/tab.js） */
  var o=$('#hcrr .in'),n=6;o.innerHTML='<div class="crup0"><div class="cru1">⏰</div><div class="cru2">時間 到！</div><div class="cru3">📝 收 成績 中… <b id="crun">'+n+'</b></div></div>';
  var tm=setInterval(function(){n--;var e=$('#crun');if(e)e.textContent=n;if(n<=0){clearInterval(tm);if(c.set==='snd')sndDone();else if(typeof waGate==='function')waGate(crShowX);else crShowX()}},1000)}
/* 💬 問卷 15 秒（老師 2026-12-31 訊息 175）：時間到 ➜ 全班平板同時出現問卷（先演 8.6 秒動畫：星星越多 ＝ 分數越高 ➜ 怎麼填；大螢幕同時演一樣的階梯）➜ 15 秒到、全班都寫完、或老師按〔⏹ 停止問卷〕➜ 寫 cr.fbx ➜ 全班同時上鎖 ➜ 自動進入錯題分析。
   e ＝ 上鎖的時間，用雲端的時鐘（每一台平板的時鐘不一樣也會同一秒上鎖）*/
function crFb(c){var room=H.code,P='rooms/'+room+'/',a=Date.now(),e=a+(window.__WAGFAST?+window.__WAGFB||2600:24800),of=0,over=0,iv=0,k=0,want=0,dn=0,o=$('#hcrr .in');
  o.innerHTML='<div class="crfb'+(e-a>20500?' st':'')+'"><div class="crfbst"><h1>星星越多<i>＝</i><b>分數越高</b></h1>'+FBSTAIR.html()+'</div><h1>💬 問卷：每個人 <b>15 秒</b></h1><div class="crfbm"><div class="crfbr"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle class="f" cx="50" cy="50" r="44"/></svg><b>15</b></div><div class="crfbs"><p>⭐ 點星星</p><p>👆 點 3 個理由</p><p>🔒 時間到，全班一起上鎖</p><p>🔍 看全班錯題前 5 名</p></div></div><div class="crfbn"></div><button id="crfbx" class="big stopb">⏹ 停止問卷</button></div>';
  var F=o.querySelector('.crfbr .f'),B=o.querySelector('.crfbr b'),S=o.querySelectorAll('.crfbs p'),N=o.querySelector('.crfbn');
  function send(){LDB.must('PATCH','rooms/'+room+'/cr',{fb:{e:Math.round(e+of),s:15}},6)}
  LDB.set(P+'ts/h',{'.sv':'timestamp'}).then(function(){var b=Date.now();return LDB.get(P+'ts/h').then(function(n){if(typeof n==='number'&&n>1e12)of=n-(a+b)/2})}).then(send,send);
  function stop(){if(over)return;over=1;CRS.fbStop=null;clearInterval(iv);LDB.must('PATCH','rooms/'+room+'/cr',{fbx:1},6);if(CRS.cfg!==c||H.scr!=='hcrr')return;var x=o.querySelector('.crfb');if(x){x.className='crfb lk';x.innerHTML='<h1>🔒 全班上鎖</h1><p class="crfbe">👀 請看大螢幕</p><div class="crlk crlkb"></div>'}crLk(c.t);setTimeout(function(){if(CRS.cfg!==c||H.scr!=='hcrr')return;if(typeof waGate==='function')waGate(crShowX);else crShowX()},2200)}
  o.querySelector('#crfbx').onclick=stop;CRS.fbStop=stop;FBSTAIR.play(o,2900,function(t,f){setTimeout(f,t+120)});
  iv=setInterval(function(){if(CRS.cfg!==c||H.scr!=='hcrr'){stop();return}var l=e-Date.now(),i=l>15000?l>18600?0:l>17200?1:2:l>0?3:4,sx=l<=20000&&o.querySelector('.crfb.st');if(sx)sx.classList.remove('st');B.textContent=Math.max(0,Math.min(15,Math.ceil(l/1000)));F.style.strokeDashoffset=276.5*(1-Math.max(0,Math.min(1,l/15000)));[].forEach.call(S,function(p,j){p.classList.toggle('on',i===3||j===i)});
    if(l<=0){stop();return}if(++k%5===0)LDB.get(P+'fbd').then(function(v){if(over)return;v=v||{};dn=Object.keys(v).filter(function(x){return v[x]===c.t}).length;want=Object.keys(CRS.crp||{}).filter(function(x){var p=CRS.crp[x];return p&&p.t===c.t}).length;N.innerHTML=dn?'✔ 寫完了 <b>'+dn+'</b> 台平板':'';if(l<15000&&dn&&want&&crFbT(v,c)){N.innerHTML='✔ 全班都寫完了';stop()}},function(){})},200)}
/* 有作答的平板是不是都寫完了：兩個人一台的時候，兩個號碼共用一台（fbd 只記一個），所以用「上鎖名單 lk」的台數比 */
function crFbT(v,c){var L=CRS.lkv||{},ids=Object.keys(L).filter(function(x){return L[x]===c.t});return ids.length>0&&ids.every(function(x){return v[x]===c.t})}
function crShowX(){var c=CRS.cfg||CRS.lastX;if(!c)return;CRS.lastX=c;crHSave(c);if(CRS.casv!==c.t){CRS.casv=c.t;var A=crRows().filter(function(x){return x.n>0&&!x.few}).map(function(x){return x.s});if(A.length)caSave(crTK(c),A.reduce(function(x,y){return x+y},0)/A.length,A.length,c.t)}if(CRS.stop){CRS.stop();CRS.stop=null}var L=crRows().filter(function(x){return x.n>0&&!x.few}),st=$('#crgl');
  if(!st){st=document.createElement('div');st.id='crgl';st.innerHTML='<div id="crgls"></div><div class="crglb"><span class="crlk"></span><span id="awb2"></span><button id="crxs" class="ghost">⏭ 直接 看 頒獎台</button><button id="crxa" class="ghost">🔁 再 看 一次</button><button id="crxe" class="big go">⏹ 結束<i class="awsm">（學生 回 現場任務）</i></button></div>';document.body.appendChild(st)}
  st.classList.add('on');var S=$('#crgls');$('#awb2').innerHTML=AWD.bar();$('#crxs').style.display='';
  if(!L.length){AWD.stop(S);S.className='';S.innerHTML='<div class="crnone">'+(say5(c)?'這一場還沒有人說完 5 題':'這一場 還沒有 人 答題')+'</div>';LKB.free();return}
  /* 2026-11-03 第四十二次 第 4 點（老師）：新 頒獎 典禮 AWD：開場 ➜ 第 10～6 名 ➜ 第 5、4 名 ➜ 第 3、2 名 升 上 頒獎台 ➜ 心跳 懸疑 3 2 1 ➜ 第 1 名 ➜ 全部 站 上 頒獎台；
     3D 舞台、每一次 不同 主題＋配樂；班級 號碼＋中文 全名；下面〔🦸 戰士〕〔🐾 寵物〕〔⚔ 武器〕〔🎵 配樂〕開／關 */
  var rows=L.filter(function(x){return x.rk>=1&&x.rk<=crTop(c.set)}).map(function(x){return awRow(x.id,x.rk,crSc(x)+' 分',say5(c)?'🎤 口說 5 題，說對 '+x.ok+' 句':'答 '+x.n+' 題 · ✅ 答對 '+x.ok+(crLW(c.set)||c.set==='vs'?' · ⚡ '+x.gp:''))});
  var go=function(){AWD.play(S,{kick:esc(H.cls)+' 班',title:'🏆 '+crName()+' 頒獎 典禮',rows:rows},{done:function(){vsAfterAwd(S,L)}})};go();CRS.awGo=go;
  CRS.skip=function(){AWD.skip(S)}}
/* ⚔ 前 5 名 決戰：5 張 卡 一起 數分數 ➜ 第 5、4 名 退下 ➜ 前 3 名 發光「🔥 前 3 名 決戰！」 */
function crF5(S,L){S.className='crf5';var sh=L.slice().sort(function(){return Math.random()-.5});
  S.innerHTML='<div class="f5t">⚔ 前 5 名 決戰！</div><div class="f5r">'+sh.map(function(x){return '<div class="f5c" data-rk="'+x.rk+'">'+heroI(x.id,'f5h')+'<b>'+(+x.id.slice(3))+' 號</b><span class="f5s" data-v="'+x.s+'">0</span><em></em></div>'}).join('')+'</div><div class="f5b"></div>';
  var t0=Date.now(),D=2600,cs=S.querySelectorAll('.f5s');(function cnt(){var k=Math.min(1,(Date.now()-t0)/D);[].forEach.call(cs,function(e){e.textContent=Math.round(+e.getAttribute('data-v')*k)+' 分'});if(k<1&&S.className==='crf5')requestAnimationFrame(cnt)})();
  setTimeout(function(){[].forEach.call(S.querySelectorAll('.f5c'),function(c){var r=+c.getAttribute('data-rk');c.querySelector('em').textContent=r<=3?'':'第 '+r+' 名';c.classList.add(r<=3?'win':'out')});var b=S.querySelector('.f5b');if(b)b.textContent='🔥 前 3 名 決戰！'},window.__NOGO?10:3600)}
var crEnd0=crEnd;crEnd=function(){var g=$('#crgl');if(g){g.classList.remove('on');clearTimeout(CRS.gt);try{GLORY.stop($('#crgls'))}catch(e){}try{AWD.stop($('#crgls'))}catch(e){}}clearInterval(CRS.tk);if(!CRS.cfg&&CRS.lastX){CRS.cfg=CRS.lastX}CRS.lastX=null;CRS.built=null;crEnd0()};

/* ══ 2026-11-01 第三十八次 C44 ④ B＋第 7、8 點（老師 選 甲）══
   開始 前 選〔5／8／10 分鐘 作答〕＝ ⚡ 快速 模式（cfg.qk：每個 學生 的 秒懂 動畫 只 演 第 1 關；cfg.qg ＝ 這一班 最常 錯 的 3 關 先 出）；
   作答 中 按〔5／8／10 分鐘〕＝ 從 現在 起 還 剩 那麼 久，而且 換成 快速（還沒 看 的 動畫 不 演）；分數 一律 正確率（score/_calc.js 的 lc）。
   最常 錯 的 關 ＝ 老師看板 同一份 資料（a:'teacher'，這一班、這個 年級 的 25／50 題 挑戰、新 25／50、🏠 25 題 闖關 的 每一題，照 XORD／XORD2 對 到 關）；拿不到 ＝ 照 原來 順序 */
function crQG(cb){var d=CD(),done=0,fin=function(L){if(done)return;done=1;CRS.qg=L||[];cb(CRS.qg)};setTimeout(function(){fin([])},7000);
  if(!H.pw||typeof post!=='function'){fin([]);return}
  /* 第一百四十五次 第 5 步：期末〔新版〕也 有 快速 模式 ➜ 每題 第 6 格 ＝ 題庫 第幾題，要 解開 題庫 才 知道 是 哪 一 大題 */
  if(/^f2[a-e]$/.test(CRS.set)&&!CRS.f2sec){var g4=String(crGr())==='4';F2.dec(F2.saved(),g4?window.FIN2E4:window.FIN2E).then(function(B){CRS.f2sec=B.Q.map(function(q){return q.sec});if(!done)crQG2(fin,d)},function(){fin([])});return}
  crQG2(fin,d)}
function crQG2(fin,d){var F=/^f2[a-e]$/.test(CRS.set)?CRS.f2sec:null;CRS.f2sec=null;
  post({a:'teacher',pw:H.pw}).then(function(j){if(!j||!j.rows||!j.cols){fin([]);return}var ci=function(k){return j.cols.indexOf(k)},iS=ci('題組'),iC=ci('班級'),iQ=ci('每題'),iX=ci('作廢'),W={},N={},g=crGr();
    j.rows.forEach(function(r){var set=String(r[iS]||''),m=F?new RegExp('^g'+g+'gm_g'+g+'f-([xng])(25|50)$').exec(set):CRS.set==='f25'?new RegExp('^g'+g+'gm_g'+g+'f-(f)(25)$').exec(set):new RegExp('^g'+g+'gm_(g3m|mt)-([xnh])(25|50)$').exec(set);if(!m||String(r[iC])!==String(H.cls)||r[iX])return;var xo=F?F:m[1]==='f'?d.xof:m[2]==='n'?d.xo2:d.xo,qs;
      try{qs=typeof r[iQ]==='string'?JSON.parse(r[iQ]||'[]'):(r[iQ]||[])}catch(e){qs=[]}qs.forEach(function(q){var id=xo[+q[5]];if(!id)return;N[id]=(N[id]||0)+1;if(!q[0])W[id]=(W[id]||0)+1})});
    fin(Object.keys(N).filter(function(id){return N[id]>=3}).sort(function(a,b){return W[b]/N[b]-W[a]/N[a]||(W[b]||0)-(W[a]||0)}).slice(0,3))},function(){fin([])})}
/* 作答 中：〔5／8／10 分鐘〕＝ 從 現在 起 */
function crSetLeft(mn){var c=CRS.cfg;if(!c||!c.d||c.fin)return;c.d=(CRS.hold||Date.now())-CRS.t0+mn*60000;c.qk=1;LDB.must('PATCH','rooms/'+H.code+'/cr',{d:c.d,left:mn*60000,qk:1},6);var k=$('#crclk');if(k)k.textContent='⏱ '+crMM(crLeft());
  var b=$('#crlead');if(b){b.innerHTML='⏱ 從 現在 起 還 剩 '+mn+' 分鐘（⚡ 快速：不 再 演 動畫）';b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-crleft]');if(b)crSetLeft(+b.getAttribute('data-crleft'))});

/* 2026-11-12 第四十七次 第 3-(3) 點：開始 以後 右上角、右下角〔⬅ 回 上一頁〕＝ 回到 這一套 的 設定 頁（#hcr）。
   還在 進行 ＝ 先 問 老師「這一場 先 結束？」（已經 答 的 題目 都 會 記 成績），確定 才 結束 再 回去；已經 結束 ＝ 直接 回去 */
function crPrevB(){var w=$('#hcrr');if(w&&!w.querySelector('.crprev'))w.insertAdjacentHTML('afterbegin','<button class="crprev crtr">⬅ 回 上一頁</button><button class="crprev crbr">⬅ 回 上一頁</button>')}
function crPrev(){var c=CRS.cfg,run=c&&c.on&&!c.fin&&!CRS.ended;
  if(run&&!(window.__CRPREVOK||confirm('這一場 還 在 進行。\n回 上一頁 ＝ 先 結束 這一場（已經 答 的 題目 都 會 記 成績）。\n確定 嗎？')))return;
  clearInterval(CRS.tk);if(CRS.stop)CRS.stop();CRS.stop=null;if(run||LKB.st().end)LKB.free();if(H.code)LDB.del('rooms/'+H.code+'/k2');
  var A=document.querySelector('.awd');if(A&&window.AWD)AWD.stop(A);CRS.cfg=null;crDraw();scr('hcr')}

/* ══ 2026-11-14 第五十四次：⚔️ 左右 對戰（兩人 一台 iPad 左右 分割；平板 vs/index.html；規格 vs/CLAUDE.md）══
   設定：老師 選 模式（戊 各自 闖關 PK【預設】／丙 同 一題・防抄／乙 同 一題・位置 不同）＋ 限時（預設 10 分鐘）。
   作答 中：左 6 成 ＝ 🏆 全班 排行榜 前 10 名（💯 正確率，一樣 再 比 ⚡ 正確＋速度；一個 人 一行，兩 人 一台 也 不 算 一組）；
           右 4 成 ＝ 🚀 進步 排行榜 前 5 名（📈 ＝（💯 進步 幾分 ＋ ⚡ 進步 幾分）÷ 2，跟「最近 3 次 的 平均」比；只 寫 ＋幾分，不 寫 上次 幾分；
           第一次 玩、答 不到 5 題 ＝ 不上；本來 就 100 分、這次 又 100 ＝ 🛡 保持 滿分 另外 一行）。
   結束：先 🏆 全班 排行榜 頒獎（AWD）➜〔🌟 下一個：進步 之星〕➜ 🌟 進步 之星 頒獎 典禮（score/_grow.js，風格 完全 不同、壓軸）。 */
/* 2026-11-15 第五十五次（老師 試用 以後）：1 刪「戊」、按了 ＝ 🔒；2 刪「丙」「・防抄」；3 乙（同 一題・位置 不同）刪除（理由 寫 在 vs/CLAUDE.md）；
   4 每一題 幾 秒 老師 先 選（cfg.qs）；7 任何 一個 主題 都 可以（cfg.tp ＝ vs/t/年級_主題.js，VSTL ＝ vs/t/list.json）*/
var VSM={e:'🎯 各自 闖關 PK',c:'🔒 同 一題'};
/* 2026-11-18 第六十次 老師 3、9、10、11：🗺️ 拼音 地圖 遊戲（pm）＝ 平板 跳到 phonics/map.html?live=0班，老師 選 一個 遊戲（cfg.pk）*/
var PMG=[['azp1b','字母 的 聲音 🟢 基礎｜⚔️ 光刃 斬擊','Aa～Ll 音素 聽辨'],['azp1a','字母 的 聲音 🔵 進階｜⚔️ 光刃 斬擊','Aa～Ll 音素 聽辨'],['azi1b','字母 的 聲音 🟢 基礎｜🧭 星門 羅盤','Aa～Ll 字首音 聽辨'],['azi1a','字母 的 聲音 🔵 進階｜🧭 星門 羅盤','Aa～Ll 字首音 聽辨'],['azs1b','字母 的 聲音 🟢 基礎｜🪐 雙星 合體','Aa～Ll 字首音 一樣 嗎'],['azs1a','字母 的 聲音 🔵 進階｜🪐 雙星 合體','Aa～Ll 字首音 一樣 嗎'],['azp2b','字母 的 聲音 🟢 基礎｜🧊 熔冰 寶庫','Mm～Zz 音素 聽辨'],['azp2a','字母 的 聲音 🔵 進階｜🧊 熔冰 寶庫','Mm～Zz 音素 聽辨'],['azi2b','字母 的 聲音 🟢 基礎｜🌈 光橋 繪師','Mm～Zz 字首音 聽辨'],['azi2a','字母 的 聲音 🔵 進階｜🌈 光橋 繪師','Mm～Zz 字首音 聽辨'],['azs2b','字母 的 聲音 🟢 基礎｜🚂 魔法 列車 轉轍器','Mm～Zz 字首音 一樣 嗎'],['azs2a','字母 的 聲音 🔵 進階｜🚂 魔法 列車 轉轍器','Mm～Zz 字首音 一樣 嗎'],['azp3b','字母 的 聲音 🟢 基礎｜⛏️ 水晶 礦脈','Aa～Zz 音素 聽辨'],['azp3a','字母 的 聲音 🔵 進階｜⛏️ 水晶 礦脈','Aa～Zz 音素 聽辨'],['azi3b','字母 的 聲音 🟢 基礎｜🎳 星光 保齡球','Aa～Zz 字首音 聽辨'],['azi3a','字母 的 聲音 🔵 進階｜🎳 星光 保齡球','Aa～Zz 字首音 聽辨'],['azs3b','字母 的 聲音 🟢 基礎｜🎡 命運 轉輪','Aa～Zz 字首音 一樣 嗎'],['azs3a','字母 的 聲音 🔵 進階｜🎡 命運 轉輪','Aa～Zz 字首音 一樣 嗎'],['srA','⚡ 音素 解碼 競速','你 來 拼 限時（4 個 選項）'],['srB','🧱 聲音 積木 衝刺','積木 拼字 限時'],['cvB','🔦 子母 結構 掃描','基礎：看 字'],['cvA','📡 子母 聲波 雷達','進階：只 聽'],
 ['stm0','⚔️ 拼音 地圖 第 1 關','聲音 和 字母'],['stm1','⚔️ 拼音 地圖 第 2 關','CVC 短 母音'],['stm2','⚔️ 拼音 地圖 第 3 關','子音 群'],['stm3','⚔️ 拼音 地圖 第 4 關','兩個 字母 一個 聲音'],['stm4','⚔️ 拼音 地圖 第 5 關','唸 名字 的 母音'],['stm5','⚔️ 拼音 地圖 第 6 關','音節'],['stm6','⚔️ 拼音 地圖 第 7 關','一 字母 多 聲音'],['stm25','📝 拼音 地圖 25 題 闖關','6 關 融合'],
 /* 2026-11-19 第六十二次 老師 2-(3)：🔤 44 音 字卡 的 13 個 主題 遊戲（全部 學習 遊戲 一律 放進 現場任務）*/
 /* 2026-11-19 第六十三次：🃏 聽音 卡牌 6 關 ✕ 基礎／進階（44 音 主要 練習）*/
 /* 2026-11-19 第六十四次：練習 路線 10 關（母音 7 關＋子音 3 關）✕ 基礎／進階；每 一關 遊戲 完全 不同 */
 /* 2026-12-28 第一百五十次（老師訊息 113、115、116）：母音 25 題 次第闖關（25 題；同一天第 2 次 10 題）*/['vw1','🏁 母音 25 題 ①','家族 1～3＋複習'],['vw2','🏁 母音 25 題 ②','家族 4～6＋複習'],['vw3','🏁 母音 25 題 ③','大複習 1～6'],['vw4','🏁 母音 25 題 ④','家族 7～8＋複習'],['vw5','🏁 母音 25 題 ⑤','總複習 1～8'],['vu1b','🏁 44 音 25 題 ① 🟢 基礎','第 1～4 關'],['vu1a','🏁 44 音 25 題 ① 🔵 進階','第 1～4 關'],['vu2b','🏁 44 音 25 題 ② 🟢 基礎','第 5～7 關'],['vu2a','🏁 44 音 25 題 ② 🔵 進階','第 5～7 關'],['vu3b','🏁 44 音 25 題 ③ 🟢 基礎','大複習 1～7'],['vu3a','🏁 44 音 25 題 ③ 🔵 進階','大複習 1～7'],['vu4b','🏁 44 音 25 題 ④ 🟢 基礎','第 8 關＋複習'],['vu4a','🏁 44 音 25 題 ④ 🔵 進階','第 8 關＋複習'],['vu5b','🏁 44 音 25 題 ⑤ 🟢 基礎','總複習 1～8'],['vu5a','🏁 44 音 25 題 ⑤ 🔵 進階','總複習 1～8'],
 ['scv1b','44 音 第 1 關 🟢 基礎｜🃏 卡牌 對決','母音 ① 短 母音'],['scv1a','44 音 第 1 關 🔵 進階｜🃏 卡牌 對決','母音 ① 短 母音'],['scw2b','44 音 第 2 關 🟢 基礎｜🏹 星弓 神射手','母音 ② ㄝ ㄝ一 ㄝㄚ ㄝㄠ'],['scw2a','44 音 第 2 關 🔵 進階｜🏹 星弓 神射手','母音 ② ㄝ ㄝ一 ㄝㄚ ㄝㄠ'],['scw3b','44 音 第 3 關 🟢 基礎｜🔮 共鳴 水晶','母音 ③ 一 一ㄜ 一ㄨ'],['scw3a','44 音 第 3 關 🔵 進階｜🔮 共鳴 水晶','母音 ③ 一 一ㄜ 一ㄨ'],['scwr1b','44 音 第 4 關 🟢 基礎｜🏃 跑酷 傳送門','🔁 1 到 3 關 統整 綜合 複習'],['scwr1a','44 音 第 4 關 🔵 進階｜🏃 跑酷 傳送門','🔁 1 到 3 關 統整 綜合 複習'],['scw4b','44 音 第 5 關 🟢 基礎｜🥁 雷霆 節奏','母音 ④ ㄨ ㄨㄜ ㄜ ㄜㄨ'],['scw4a','44 音 第 5 關 🔵 進階｜🥁 雷霆 節奏','母音 ④ ㄨ ㄨㄜ ㄜ ㄜㄨ'],['scw5b','44 音 第 6 關 🟢 基礎｜🎯 聽音 射擊','母音 ⑤ ㄛ ㄛ一 ㄚ ㄞ'],['scw5a','44 音 第 6 關 🔵 進階｜🎯 聽音 射擊','母音 ⑤ ㄛ ㄛ一 ㄚ ㄞ'],['scwr2b','44 音 第 7 關 🟢 基礎｜🛰️ 軌道 狙擊','🔁 5 到 6 關 統整 綜合 複習'],['scwr2a','44 音 第 7 關 🔵 進階｜🛰️ 軌道 狙擊','🔁 5 到 6 關 統整 綜合 複習'],['scw6b','44 音 第 8 關 🟢 基礎｜🧺 拼法 接接樂','母音 ⑥ ㄚㄦ ㄛㄦ ㄜㄦ ㄝㄦ 一ㄦ'],['scw6a','44 音 第 8 關 🔵 進階｜🧺 拼法 接接樂','母音 ⑥ ㄚㄦ ㄛㄦ ㄜㄦ ㄝㄦ 一ㄦ'],['scwab','44 音 第 9 關 🟢 基礎｜🌋 熔岩 跳躍','🏆 母音 總複習'],['scwaa','44 音 第 9 關 🔵 進階｜🌋 熔岩 跳躍','🏆 母音 總複習'],['sc3b','44 音 第 10 關 🟢 基礎｜🃏 卡牌 對決','子音 ① 嘴唇 舌尖'],['sc3a','44 音 第 10 關 🔵 進階｜🃏 卡牌 對決','子音 ① 嘴唇 舌尖'],['sc4b','44 音 第 11 關 🟢 基礎｜🃏 卡牌 對決','子音 ② 舌根 嘶嘶'],['sc4a','44 音 第 11 關 🔵 進階｜🃏 卡牌 對決','子音 ② 舌根 嘶嘶'],['sc5b','44 音 第 12 關 🟢 基礎｜🃏 卡牌 對決','子音 ③ 嘟嘴 滑音'],['sc5a','44 音 第 12 關 🔵 進階｜🃏 卡牌 對決','子音 ③ 嘟嘴 滑音'],
 ['sd0','🔤 44 音 1｜分類 閘門','44 個 聲音：母音 子音'],['sd1','🔤 44 音 2｜拼法 接接樂','ㄝ 組合 母音'],['sd2','🔤 44 音 3｜聽音 射擊','一 組合 母音'],['sd3','🔤 44 音 4｜看字 選聲','ㄨ 組合 母音'],['sd4','🔤 44 音 5｜拼法 接接樂','ㄜ 組合 母音'],['sd6','🔤 44 音 6｜看字 選聲','ㄛ 組合 母音'],['sd5','🔤 44 音 7｜聽音 射擊','ㄚ 組合 母音'],['sd15','🔤 44 音 8｜拼法 接接樂','ㄦ 組合 母音'],['sd7','🔤 44 音 9｜聽音 射擊','子音 ① 嘴唇'],['sd8','🔤 44 音 10｜看字 選聲','子音 ② 舌尖'],['sd9','🔤 44 音 11｜拼法 接接樂','子音 ③ 舌根'],['sd10','🔤 44 音 12｜看字 選聲','子音 ④ 嘶嘶 聲'],['sd11','🔤 44 音 13｜聽音 射擊','子音 ⑤ 嘟嘴'],['sd12','🔤 44 音 14｜看字 選聲','子音 ⑥ 滑音'],['sd13','🔗 44 音 15｜聽音 射擊','H 家族 ch sh ph th'],['sd14','🎭 44 音 16｜雙面人 大門','字首 字尾 l m n r y'],
 ['stb0','⚔️ 課本 單字 第 1 關',''],['stb1','⚔️ 課本 單字 第 2 關',''],['stb2','⚔️ 課本 單字 第 3 關',''],['stb3','⚔️ 課本 單字 第 4 關',''],['stb4','⚔️ 課本 單字 第 5 關',''],['stb25','📝 課本 單字 25 題 闖關','5 關 融合']];
/* 2026-12-07 第七十七次 老師 1(6)：全部 拼音 地圖 遊戲 排 太 亂 ➜ 照「從 零 開始」的 學習 順序 分 8 站；每 一站 一行：站名＋學習 目標，按鈕 照 順序。
   44 音 練習 路線 一關 一格：左 🟢 基礎、右 🔵 進階。學習 目標 跟 路線 重複 的 舊 遊戲（sd1～sd12）收 在 最後〔📦 同 樣 目標 的 其他 玩法〕。*/
var PMS=[['①','🔤 聲音 和 字母（44 音）','聽到 聲音 ➜ 知道 是 哪 個 字母；看到 字母 ➜ 唸 得 出 聲音',['vw1','vw2','vw3','vw4','vw5','azp1','azi1','azs1','azp2','azi2','azs2','azp3','azi3','azs3','sd0','scv1','scw2','scw3','scwr1','scw4','scw5','scwr2','scw6','scwa','vu1','vu2','vu3','vu4','vu5','sc3','sc4','sc5']],
 ['②','🧩 CVC 短 母音 拼讀','一個 字母 一個 聲音 ➜ 合 起來 唸（c-a-t ➜ cat）',['stm0','stm1','cvB','cvA','srA','srB']],
 ['③','👯 子音 群','兩、三 個 子音 連 在 一起 也 一個 一個 唸（st、str）',['stm2']],
 ['④','🤝 兩 個 字母 一 個 聲音','sh ch th ng ck… 兩 個 字母 只 唸 一 個 聲音',['stm3','sd13']],
 ['⑤','🪄 唸 名字 的 母音','magic e、ai ay ee ea oa ➜ 母音 唸 它 的 名字',['stm4']],
 ['⑥','🎵 音節','長 的 字 一 拍 一 拍 切開 唸',['stm5']],
 ['⑦','🔀 一 個 字母 多 個 聲音','同 一 個 字母 在 不同 字 裡 唸 法 不 一樣',['stm6','sd14']],
 ['⑧','🏆 總複習＋課本 單字','學過 的 全部 混在一起；課本 的 字 也 會 拼',['stm25','stb0','stb1','stb2','stb3','stb4','stb25','sd1','sd2','sd3','sd4','sd6','sd5','sd15','sd7','sd8','sd9','sd10','sd11','sd12']]];   /* 第七十八次 老師 3(2)：照 預覽 頁 listen/2026-12-07_C77/ 排（44 音 2～13 放 在 ⑧ 最後，不 再 收 進 📦）*/
var PMOLD=['sd1','sd2','sd3','sd4','sd6','sd5','sd15','sd7','sd8','sd9','sd10','sd11','sd12'];
/* 2026-12-10 第一百零三次 ⑤（老師：🧩 句子 的 秘密 進 ⚡ 現場任務）：四年級 set 'r2s'，老師 選 一個 遊戲（cfg.pk 1～11），平板 ＝ review2/secret.html?live=0班 */
var R2SG=[['1','🧠❤️','戰士 甦醒','找 主詞（頭）和 動詞（心臟）'],['2','🎨','三色 魔法 刷','主詞、動詞、其他 塗 三種 顏色'],['3','⚖️','是 還是 動作','is ＝ 是、likes ＝ 動作'],['4','🔍','少了 什麼？','句子 少 了 主詞 還是 動詞'],['5','🚦','完整 句 閘門','完整 的 句子 才 能 過'],['6','🧩','句子 工廠','拖 字 排 成 句子'],['7','🪄','is、have、likes、can','選 對 的 動詞'],['8','🐾','小 尾巴 s','He likes 的 s'],['9','🐟','一個 還是 很多','a cat／two cats／fish'],['10','⚡','字 一個 一個 消失 接力','字 消失 也 說 得 出 整句'],['11','🎤','三色 跟讀 擂台','跟著 唸（要 麥克風）'],['15','🏁','25 題 闖關','1～9 個 遊戲 混在一起，一共 25 題']];
function r2sBox(){var k=CRS.r2k||'1';return '🧩 選 一個〔句子 的 秘密〕遊戲（全班 玩 同 一個；玩完 一 回 可以 再 玩，到 時間 為止）：<div class="pmg r2sg">'+R2SG.map(function(g){return '<button data-r2k="'+g[0]+'" class="pmb'+(k===g[0]?' on':'')+'"><b>'+g[1]+' '+g[2]+'</b><small>'+g[3]+'</small></button>'}).join('')+'</div>每 一個 學生 題目 都 不一樣。<b>時間 到 準時 結束</b>，答了 幾題 就 送 幾題 ➜ 排行榜 先 比 <b>💯 正確率</b>。'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-r2k]');if(!b)return;CRS.r2k=b.getAttribute('data-r2k');crDraw()});
/* 2026-12-24 第一百四十六次 第 1、3 點（老師：從 CVC 到 課本單字 25 題 闖關＋單字 結構 遊戲）：set 'go'，平板 ＝ phonics/go.html?live=0班，老師 選 cfg.pk ＝ l1 l2 g3 g4 */
var GOG=[['l1','👂','短的字','c＋a＋t（10 題）'],['l2','✂️','長的字','bed＋room，切成 2 塊（10 題）'],['g3','🏁','三年級單字 25 題闖關','短的字 ➜ 三年級課本單字'],['g4','🏁','四年級單字 25 題闖關','短的字 ➜ 四年級課本單字']];
function goPk(){return CRS.gok||(String((typeof H!=='undefined'&&H&&H.cls)||'').charAt(0)==='4'?'g4':'g3')}
function goBox(){var k=goPk();return '🎮 選 一個（全班 玩 同 一個；做完 可以 再 玩，先 出 自己 答錯 的，到 時間 為止）：<div class="pmg r2sg">'+GOG.map(function(g){return '<button data-gok="'+g[0]+'" class="pmb'+(k===g[0]?' on':'')+'"><b>'+g[1]+' '+g[2]+'</b><small>'+g[3]+'</small></button>'}).join('')+'</div>💡 第一次 玩：先 用 大螢幕 播〔🎬 拼音的秘密〕動畫 ➜ <a href="../phonics/go.html#secret" target="_blank" rel="noopener" style="color:#FFD24A">打開 動畫 ↗</a>。<b>時間 到 準時 結束</b> ➜ 排行榜 先 比 <b>💯 正確率</b>。'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-gok]');if(!b)return;CRS.gok=b.getAttribute('data-gok');crDraw()});
function pmBox(){if(typeof PMV!=='undefined'&&PMV.length){var k0=CRS.pk||'srA';/* 第七十八次 老師：暫時 跟 預覽 頁 版面 完全 一致 */
  return '<div class="pmv"><h1>🗺️ 拼音 地圖 全部 遊戲（照 學習 順序）</h1><div class="top">每 一格 ＝ 一個 遊戲。上面 寫 它 練 什麼；點 一下 ＝ 選 這個 遊戲。</div>'+PMV.map(function(s){return '<section><h2><span class="n">'+s[0]+'</span>'+s[1]+'</h2><p class="why">'+s[2]+'</p><div class="gs">'+s[3].map(function(g){return '<button type="button" class="g'+(k0===g[0]?' on':'')+'" data-pmk="'+g[0]+'"><span class="ic">'+g[1]+'</span><b>'+g[2]+'</b><span class="gl">'+g[3]+'</span><span class="go">'+(k0===g[0]?'✅ 已經 選 這個':'▶ 點 一下 選 這個')+'</span></button>'}).join('')+'</div></section>'}).join('')+'</div>每 一個 學生 題目 都 不一樣。<b>時間 到 準時 結束</b>，答了 幾題 就 送 幾題 ➜ 排行榜 先 比 <b>💯 正確率</b>。'}
  var k=CRS.pk||'srA',M={};PMG.forEach(function(x){M[x[0]]=x});
  var bt=function(id,nm,sm){return '<button data-pmk="'+id+'" class="pmb'+(k===id?' on':'')+'"><b>'+nm+'</b>'+(sm?'<small>'+sm+'</small>':'')+'</button>'};
  var one=function(id){if(M[id])return bt(id,M[id][1],M[id][2]);if(M[id+'b']){var x=M[id+'b'][1].split('｜'),t=x[0].replace(' 🟢 基礎','');return '<div class="pmb2"><div class="pmbh"><b>'+t+'｜'+(x[1]||'')+'</b><small>'+M[id+'b'][2]+'</small></div><div class="pmbb">'+bt(id+'b','🟢 基礎','注音＋字母')+bt(id+'a','🔵 進階','只有 字母')+'</div></div>'}return ''};
  return '🗺️ 選 一個 拼音 地圖 遊戲（照 學習 順序，從 ① 開始）：<div class="pms">'+PMS.map(function(s){return '<div class="pmst"><div class="pmsh"><span class="pmsn">'+s[0]+'</span><b>'+s[1]+'</b><small>🎯 '+s[2]+'</small></div><div class="pmg">'+s[3].map(one).join('')+'</div></div>'}).join('')+
   '</div>每 一個 學生 題目 都 不一樣。<b>時間 到 準時 結束</b>，答了 幾題 就 送 幾題 ➜ 排行榜 先 比 <b>💯 正確率</b>。'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pmk]');if(!b)return;CRS.pk=b.getAttribute('data-pmk');crDraw()});
/* 🎤 口說 5 題（老師 2026-12-30 訊息 162、164）：題數、分數固定，所以第 5、6 步只有說明 */
function say5(c){return /^say/.test(c?(c.set==='vs'&&c.tp)||'':CRS.vtp||'')}
/* 〔基礎〕：直接告訴學生說哪一句（老師 2026-12-30 訊息 166）*/
function sayB(c){return (c?(c.set==='vs'&&c.tp)||'':CRS.vtp||'')==='sayb'}
/* 口說 5 題的滿分（老師 2027-01-01 訊息 188：基礎 ✖ 2、進階 ✖ 3）：平板送來的 s ＝ 換算成 100 分（名次、進步、班級平均用它），gp ＝ 真的分數（畫面上寫這個）*/
function sayMx(c){return say5(c)&&!sayB(c)?150:100}
function crK(){var c=CRS.cfg||CRS.lastX;return c&&say5(c)?sayMx(c)/100:1}
function crSc(x){var c=CRS.cfg||CRS.lastX;return c&&say5(c)?(x.gp||Math.round(x.s*crK())):x.s}
/* 這一場口說是幾年級的題目（老師 2026-12-31 訊息 175～177：三年級也有）*/
function sayG(c){var g=c&&+c.tg;return g===3||g===4?g:String(H.cls||'').charAt(0)==='4'?4:3}
function vsBox(){var qs=CRS.vqs||15,g=String(H.cls||'').charAt(0)==='4'?4:3,tg=vsTg(),TL=(typeof VSTL!=='undefined'&&VSTL[tg])||[],tp=CRS.vtp||'';
  if(tp&&!TL.some(function(x){return x.k===tp}))tp=CRS.vtp='';
  var sec={};TL.forEach(function(x){(sec[x.sec]=sec[x.sec]||[]).push(x)});
  return '<div class="sbox crxb"><h2><b class="sn">2</b> ⚔️ 左右 對戰</h2><div class="note big2 vsdf">🔒 <b>兩個人的題目一定不同，正確答案也不同</b> ➜ 看別人的沒有用。</div>'+
   '<div class="note big2">兩 人 一台 iPad：左半 ＝ 坐 左邊 的 人、右半 ＝ 坐 右邊 的 人（也 可以 一個 人）。兩 人 都 答完 才 公布；答錯 的 題目 等一下 換 一題 再 考（答對 ＝ ✨ 學會 了）。<br>🏆 全班 排行榜：💯 正確率，一樣 再 比 ⚡ 正確＋速度。🚀 進步 排行榜：跟 自己 最近 3 次 的 平均 比。</div></div>'+
   vpmBox()+'<div class="sbox"><h2><b class="sn">4</b> 📚 題目：哪 一個 主題</h2><div class="row vtgr">'+[3,4].map(function(n){return '<button data-vtg="'+n+'" class="crmin vtgb'+(tg===n?' on':'')+'">'+(n===3?'三':'四')+'年級 的 題目'+(n===g?'':'')+'</button>'}).join('')+(tg!==g?'<span class="vtgn">⚠ 這一班 是 '+(g===3?'三':'四')+'年級，現在 玩 '+(tg===3?'三':'四')+'年級 的 題目</span>':'')+'</div><label class="crq">🔎<input id="vsq" type="search" placeholder="搜尋 主題（例：第三課、期末）" value="'+esc(CRS.vq||'')+'" autocomplete="off"></label><div class="vstp" id="vstp"><button data-vtp="" class="vtpb vtp0'+(tp===''?' on':'')+'"><b>⚔️ 左右 對戰 專用 題</b><small>這個年級的重點句型（建議）</small></button>'+
     Object.keys(sec).map(function(s0){return '<div class="vtps"><span>'+esc(s0)+'</span>'+sec[s0].map(function(x){return '<button data-vtp="'+esc(x.k)+'" class="vtpb'+(tp===x.k?' on':'')+'">'+esc(x.nm)+'<small>'+(x.k==='sayb'?'平板唸兩次給學生聽，學生看著句子說（每個人說 5 題）':x.k==='say5'?'每個人說 5 題（從 '+x.n+' 題裡面抽）':x.n+' 題')+'</small></button>'}).join('')+'</div>'}).join('')+
     '<div class="note">🎧 聽力題：左右兩邊的題目不同，<b>一次只有一個人聽</b>。倒數 3 秒 ➜ 左邊聽兩次 ➜ 馬上選 ➜ 換右邊（一樣倒數 3 秒、聽兩次、馬上選）➜ 一起公布。輪到對方的時候，自己的畫面蓋起來。題型、次數、秒數都一樣；第 1 題左邊先，第 2 題右邊先，輪流。<br>聽力主題一題比較久（大約 30 秒）➜ 建議一回 10 或 15 題。</div></div></div>'+
   (say5()?'<div class="sbox"><h2><b class="sn">5</b> 🎤 口說 5 題怎麼算分</h2><div class="note big2">每一位學生說 <b>5 題</b>，滿分 <b>'+sayMx()+' 分</b>，列入正式成績。'+(sayB()?'平板直接告訴學生<b>現在要說哪一句</b>（問句還是答句）➜ 平板唸兩次給學生聽 ➜ 學生看著句子說。說對 ➜ <b>✖ 2</b>（16～20 分）；還不太像 ➜ 4～7 分；10 秒沒有說 ➜ 0 分。想再聽一次，不扣分。':'沒有按〔💡 提示〕就說對 ➜ <b>✖ 3</b>（24～30 分）；按了提示才說對 ➜ 8～10 分；10 秒沒有說 ➜ 0 分。')+'說錯 ➜ 聽 3 次 ➜ 再說一次說對 ➜ <b>＋5 分</b>。<br>左邊、右邊<b>輪流說</b>，題目不一樣。平板聽不清楚 ➜ 5 題以後換一個字再說一次，不扣分。<br>想要 5 題以後 PK 一場 ➜ 第 3 步選〔🆕 你就是主角〕；選〔🅰 四選一（原本）〕＝ 只有口說。</div></div>':
   '<div class="sbox"><h2><b class="sn">5</b> 🎯 一回 目標 幾 題</h2><div class="row">'+[10,15,20,25].map(function(n){return '<button data-vvn="'+n+'" class="crmin'+(vsVn()===n?' on':'')+'">'+n+' 題</button>'}).join('')+'</div><div class="note big2">做完 目標 <b>不 停</b>：平板 繼續 出 題 到 <b>時間 到</b>（每 一題 都 算 💯 正確率）➜ 學生 一直 有 任務，不會 沒事 做。同 一天 第 2 次 ＝ 目標 最多 10 題（上次 錯 的 類似 題 先 出）。</div></div>'+
   '<div class="sbox"><h2><b class="sn">6</b> ⏱ 每一題 幾 秒</h2><div class="row">'+[10,12,15,20,25].map(function(n){return '<button data-vqs="'+n+'" class="crmin'+(qs===n?' on':'')+'">'+n+' 秒</button>'}).join('')+'</div></div>')+
   '<div class="sbox"><h2><b class="sn">'+(say5()?6:7)+'</b> ⏱ 整個 任務 限時 幾 分鐘</h2>'+(say5()?'<div class="note big2">兩個人一台平板說完 5 題，大約 6～9 分鐘 ➜ 建議選 <b>15 分鐘</b>（要 PK、第一次玩 ➜ 20 分鐘）。</div>':'')+'<div class="row">'+[5,8,10,15,20].map(function(n){return '<button data-crmin="'+n+'" class="crmin'+(crMin()===n?' on':'')+'">'+n+' 分鐘</button>'}).join('')+'</div></div>'}
/* 2026-12-10 第九十九次（老師：明天 8:20 三、四年級 用 ⚔️ 5 種 新 遊戲 模式）＝ 第七十二次 E 計畫 A（先 選 主題 再 選 玩法；四選一 留著）＋B（每 回合 自動 換）。
   同 一套 題目、計分、答錯頁；平板 vs/_vs.js PMS 依 cfg.pm 畫。題目 不 適合 的（沒有 英文 句子）自動 改 🐉。*/
var VPM=[['','🅰 四選一（原本）','點 A B C D，畫面不會動'],['stk','⚡ 答對就出招（格鬥）','每答對一題，馬上用自己的戰士出大招打對方，愈快答對愈強。只有出招，不玩別的小遊戲，全部點一下'],['me','🆕 你就是主角（7 種 3D 對戰）','答對就出招；每答完 5 題 ➜ 用這 5 題的句子 PK 一場，每一種的手勢都不一樣，手指怎麼動，自己的主角就怎麼動；贏的人用最大威力打倒對方'],['a3','3D 對戰（19 種，點一下）','答對就出招；每答完 5 題 ➜ 打一場 3D 對戰（22 秒），19 種輪流；贏的人用最大威力打倒對方'],['dragon','🐾 戰士 寵物','自己 的 戰士＋寵物 上場：點 對 的 光球，寵物 衝 過去 撈'],['tf','⚡ 真假 兩步','只 出現 一個 答案：⭕ 對？❌ 不對？選 ❌ 還 要 點 出 錯 的 字'],['spot','🔍 找碴 掃描','句子 裡 有 一個 字 錯 了：① 點 錯 的 字 ➜ ② 選 對 的'],['train','🚂 句子 列車','車廂（字）亂 了：點 兩節 交換 ➜〔🚂 開車〕'],['balloon','☄️ 流星 符文','答案 刻 在 劃過 星空 的 符文 上，點 對 的 ＝ 戰士 放 魔法彈'],['auto','🔀 每 回合 自動 換','5 種 新 玩法 輪流（建議：最 新鮮）']];
/* 2026-12-27 第一百五十次（老師 訊息 92 第 11 點、訊息 104）：🆕 3D 對戰，25 題、15 分鐘；原本的玩法都留著。
 * 同一天晚上（老師 訊息 121：3D 對戰「眼花撩亂，畫面跳來跳去……根本無法好好作答」）➜ 一打開先選好「🅰 四選一（原本）」，3D 對戰改好、老師說可以，才再放回第一個。題數照訊息 104 ＝ 25 題。*/
/* 2026-12-29（老師 訊息 137：7 種「你就是主角」放進左右對戰，所有的題目都能用）：7 種輪流，或全班只玩一種 */
var VPME=[['me','🔀 7 種輪流'],['me_drive','🏎 極速賽車（新）'],['me_hoop','🏀 空中灌籃'],['me_siege','🏹 彈弓攻城'],['me_blade','⚔️ 劍氣對決'],['me_light','🔆 神殿光束'],['me_snake','🐉 神龍爭霸'],['me_gem','💎 水晶連線'],['me_race','🏎 原本的賽車（不在輪流裡）']];
function vsMe(){return /^me(_|$)/.test(vsPm())}
function vsPm(){return CRS.vpm==null?'':CRS.vpm}
function vsVn(){return CRS.vn||25}
function vpmBox(){var pm=vsPm();return '<div class="sbox"><h2><b class="sn">3</b> 🎮 玩法</h2><div class="vpmg">'+VPM.map(function(x){return '<button data-vpm="'+x[0]+'" class="vpmb'+(pm===x[0]||x[0]==='me'&&vsMe()?' on':'')+'"><b>'+x[1]+'</b><span>'+x[2]+'</span></button>'}).join('')+'</div>'+(vsMe()?'<div class="note big2">👇 這一次玩哪一種？（第一次玩，全班玩同一種比較好說明）</div><div class="row vpmr">'+VPME.map(function(x){return '<button data-vpm="'+x[0]+'" class="crmin'+(pm===x[0]?' on':'')+'">'+x[1]+'</button>'}).join('')+'</div>':'')+'<a class="vpmv" href="../vs/pm.html'+(pm?'#'+(vsMe()?'me':pm):'')+'" target="_blank">🎬 玩法 秒懂 動畫</a>'+(vsMe()?' <a class="vpmv" href="../listen/2026-12-28_ACT/index.html" target="_blank">🎮 老師先試玩這 7 種</a><div class="note">👥 兩個人一台：左邊、右邊各一位主角。🙋 只有一個人登入：整個畫面都是自己的主角，對手 ＝ 電腦。<br><b>PK 輸贏不算進成績</b>（💯 正確率、⚡ 速度只看答題）。平板太舊、跑不動 ➜ 自動跳過 PK，繼續答題。</div>':'')+(pm==='a3'?' <a class="vpmv" href="../listen/2026-12-24_A3/index.html" target="_blank">🎮 老師先試玩 19 種 3D 對戰</a><div class="note">🆕 3D 對戰：答對 ＝ 對戰的時候更強；<b>對戰輸贏不算進成績</b>（💯 正確率、⚡ 速度只看答題）。平板太舊、跑不動 ➜ 自動跳過對戰，繼續答題。覺得太慢 ➜ 按〔⬅ 回 設定〕，改選「🅰 四選一（原本）」再開始。</div>':'')+(vsMe()||pm==='a3'?'':'<div class="note">同 一套 題目、同 一套 計分（💯 正確率＋⚡ 速度）；只 換「怎麼 作答」。🔍／🚂 要 有 英文 句子 才 能 玩：那 一題 不 適合 ＝ 自動 換 成 另 一種（🔍 ↔ 🚂），都 不 適合 ＝ 🐉。</div>')+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-vpm]');if(b){var m0=vsMe();CRS.vpm=b.getAttribute('data-vpm');crDraw();
  /* 老師的電腦畫面很矮：剛按〔你就是主角〕➜ 自動捲到下面那一排「這一次玩哪一種」 */ if(!m0&&vsMe()){var r=document.querySelector('.vpmr');if(r&&r.getBoundingClientRect().bottom>innerHeight-8)(r.previousElementSibling||r).scrollIntoView({block:'start',behavior:'smooth'})}}});
/* 第七十二次 D：⚔️ 主題 搜尋（名字＋分類 名字；空白 不算）*/
function vsqApply(){var q=String(CRS.vq||'').replace(/\s+/g,'').toLowerCase();[].forEach.call(document.querySelectorAll('#vstp .vtps'),function(g){var sn=g.firstChild?g.firstChild.textContent:'',n=0;
  [].forEach.call(g.querySelectorAll('.vtpb'),function(b){var ok=!q||(sn+b.textContent).replace(/\s+/g,'').toLowerCase().indexOf(q)>=0;b.hidden=!ok;if(ok)n++});g.hidden=!n})}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='vsq'){CRS.vq=e.target.value;vsqApply()}});
/* 第九十三次 H（老師 2 甲）：大螢幕〔三年級 的 題目〕〔四年級 的 題目〕兩顆 切換；三年級 班 可以 選 四年級 的 題目，四年級 班 也 可以 選 三年級 的 ➜ cfg.tg */
function vsTg(){var g=String(H.cls||'').charAt(0)==='4'?4:3;return (CRS.vtg===3||CRS.vtg===4)&&CRS.vtgc===H.cls?CRS.vtg:g}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-vtp],[data-vqs],[data-vtg],[data-vvn]');if(!b)return;if(b.hasAttribute('data-vtg')){var n=+b.getAttribute('data-vtg');if(n!==vsTg()){CRS.vtg=n;CRS.vtgc=H.cls;CRS.vtp=''}}else if(b.hasAttribute('data-vvn'))CRS.vn=+b.getAttribute('data-vvn');else if(b.hasAttribute('data-vtp'))CRS.vtp=b.getAttribute('data-vtp');else CRS.vqs=+b.getAttribute('data-vqs');crDraw()});
/* 2026-11-16 第五十六次（老師：每一次 現場任務 都 要 全班 前 10 名＋進步 前 5 名 即時 排行榜、兩場 頒獎 典禮）：
   進步 ＝ 跟 自己 最近 3 次 同一個 任務 的 平均 比。⚔️ 左右 對戰 照舊 用 平板 送 來 的（伺服器 最近 3 次）；其他 任務 ＝ 這台 大螢幕 電腦 記 的（crh_任務_5碼，localStorage，不用 部署）。
   有 ⚡ 遊戲 積分 的 任務（字母 書寫、A～Z、左右 對戰）＝（💯 進步＋⚡ 進步）÷ 2；其他 ＝ 💯 進步。*/
function crGP(t){return crLW(t)||t==='vs'}
/* 2027-01-01 老師訊息 190 第 3、4 點：進步、各班平均都要「同一個主題」才比 ➜ 任務＋主題（左右對戰 ＝ tp；拼音地圖、拉霸機、拼字… ＝ pk；跨年級的題目前面加 o）*/
function crTK(c){if(!c)return '';var k=c.set==='vs'?(c.tg&&H.cls&&String(c.tg)!==String(H.cls).charAt(0)?'o':'')+(c.tp||''):String(c.pk||'');return c.set+(k?'_'+k.replace(/[^A-Za-z0-9-]/g,'-'):'')}
/* 主題的名字（大螢幕寫「跟誰比」用）*/
function crTN(c){if(!c)return '';var n='';if(say5(c))return crName().replace(/^🎤 /,'');if(c.set==='vs'){((typeof VSTL!=='undefined'&&VSTL[c.tg||vsTg()])||[]).forEach(function(x){if(x.k===(c.tp||''))n=vzSn(x)});return n||'重點句型'}
  if(c.set==='pm')PMG.forEach(function(x){if(x[0]===c.pk)n=x[1].replace(/｜.*$/,'')});if(c.set==='go')GOG.forEach(function(x){if(x[0]===c.pk)n=x[2]});if(c.set==='l3b')n='第三課 主題 '+c.pk;return n||crName()}
function crHK(c,id){return 'crh_'+(c.set==='vs'?'vs_'+(c.tp||''):crTK(c))+'_'+id}
function crHL(k){try{return JSON.parse(localStorage.getItem(k)||'[]')||[]}catch(e){return []}}
function crHB(c,L){L.forEach(function(x){if(x.b0!=null)return;var h=crHL(crHK(c,x.id)).filter(function(r){return r.t!==c.t}).slice(-3);if(!h.length)return;
  var a=0,b=0,nb=0;h.forEach(function(r){a+=+r.s||0;if(r.g!=null){b+=+r.g;nb++}});x.b0=Math.round(a/h.length*10)/10;if(nb)x.b1=Math.round(b/nb*10)/10})}
function crHSave(c){if(!c||!c.t||CRS.hsv===c.t)return;CRS.hsv=c.t;crRows(1).forEach(function(x){if(x.n<CRMIN)return;var k=crHK(c,x.id),h=crHL(k).filter(function(r){return r.t!==c.t});
  h.push({t:c.t,s:x.s,g:crGP(c.set)?x.gp:null});try{localStorage.setItem(k,JSON.stringify(h.slice(-10)))}catch(e){}})}
function vsP(x){var t=(CRS.cfg||CRS.lastX||{}).set;if(x.n<CRMIN||x.b0==null)return null;if(say5(CRS.cfg||CRS.lastX))return Math.round((x.s-(+x.b0))*crK()*10)/10;if(!crGP(t)||x.b1==null)return Math.round((x.s-(+x.b0))*10)/10;return Math.round(((x.s-(+x.b0))+(x.gp-(+x.b1)))/2*10)/10}
function vsKeep(x){return x.n>=CRMIN&&+x.b0===100&&x.s===100}
function vsTop(L){return L.map(function(x){return {x:x,p:vsP(x)}}).filter(function(o){return o.p!=null&&o.p>0&&!vsKeep(o.x)}).sort(function(a,b){return b.p-a.p||b.x.s-a.x.s||(a.x.id<b.x.id?-1:1)}).slice(0,5)}
function vsD(a,b){var d=Math.round((a-(+b))*10)/10;return (d>=0?'＋':'－')+Math.abs(d)}
function vsProg(L){var o=$('#crpg');if(!o)return;var T=vsTop(L),K=L.filter(vsKeep);
  o.innerHTML=(T.length?T.map(function(t,i){var x=t.x;return '<div class="vsg'+(i===0?' g1':'')+'"><span class="vsgr">'+(i+1)+'</span>'+heroI(x.id,'crhim')+'<span class="vsgn">'+nmI(x.id)+'<small>'+(say5(CRS.cfg||CRS.lastX||{})?'🎤 現在 '+crSc(x)+' 分':'💯 '+vsD(x.s,x.b0)+(x.b1!=null&&crGP((CRS.cfg||CRS.lastX||{}).set)?'　⚡ '+vsD(x.gp,x.b1):''))+'</small></span><b class="vsgp">📈 ＋'+t.p+'</b></div>'}).join('')
    :'<div class="vsge">🌱 答 滿 5 題、而且 以前 玩過 的 人，進步 了 就 會 出現 在 這裡</div>')+(K.length?'<div class="vsgk">🛡 保持 滿分：'+K.map(function(x){return nmI(x.id)}).join('、')+'</div>':'')}
function vsAfterAwd(){clearTimeout(CRS.vsT);CRS.vsT=setTimeout(function(){var g=$('#crgl');if(!g||!g.classList.contains('on')||$('#vsgo'))return;var b=$('#awb2');if(b)b.insertAdjacentHTML('afterbegin','<button id="vsgo" class="big go">🌟 下一個：進步 之星 ➜</button>');$('#crxs').style.display='none'},window.__AWDFAST?50:5000)}
function vsGrow(){var c=CRS.cfg||CRS.lastX;if(!c)return;try{AWD.stop($('#crgls'))}catch(e){}var L=crRows();
  var T=vsTop(L),rows=T.map(function(t,i){var x=t.x;return {rk:i+1,nm:nmI(x.id),hero:heroI(x.id,'grhi'),pr:t.p,ds:say5(c)?'＋'+t.p:vsD(x.s,x.b0),dg:!say5(c)&&x.b1!=null&&crGP(c.set)?vsD(x.gp,x.b1):''}});
  var g=$('#vsgrow');if(!g){g=document.createElement('div');g.id='vsgrow';document.body.appendChild(g)}
  GROW.play(g,{kick:esc(H.cls)+' 班',sub:'同一個主題，跟自己最近 3 次的平均比｜'+esc(crTN(c)),rows:rows,keep:L.filter(vsKeep).map(function(x){return nmI(x.id)})},{done:function(){if(!$('#vsgx'))g.insertAdjacentHTML('beforeend','<div class="grbar" id="vsgx"><button id="vsgr" class="ghost">🔁 再 看 一次</button>'+(caIn(H.cls)?'<button id="vsca" class="big go">🏫 下一個：班級 頒獎 典禮 ➜</button>':'')+'<button id="vsge" class="ghost">⏹ 結束（學生 回 現場任務）</button></div>');if(!caIn(H.cls))LKB.last()}});
  g.insertAdjacentHTML('beforeend','<div class="grbar0"><button id="vsgs" class="ghost">⏭ 直接 看 最後</button></div>')}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;if(t.closest('#vsgo')||t.closest('#vsgr')){vsGrow();return}
  if(t.closest('#vsgs')){window.__GROWFAST=1;vsGrow();setTimeout(function(){window.__GROWFAST=0},3000);return}
  if(t.closest('#vsge')){var g=$('#vsgrow');if(g){try{GROW.stop(g)}catch(x){}g.remove()}crEnd();return}});

/* ══ 2026-11-15 第五十五次 第 1-(2) 點：🔠 A～Z 依序 背寫 ➜ 第二次 測驗 以後 還 有 錯 的 學生：老師 決定 要不要 開 第三次 ══
   平板 寫 rooms/0班/az2/5碼 ＝ {r 第幾次 做完, w 還 錯 的 字母, ok, n, t 這一場}；老師 按〔🔓 開 第三次〕＝ rooms/0班/az3/5碼 ＝ 這一場 的 t（平板 讀到 就 開始）。
   右下角 一顆〔🔠 第三次：老師 決定〕（有 人 第二次 做完 還 有 錯 才 亮），點 ＝ 一張 表。 */
var AZ3={on:0,d:{},open:{},stop:null};
function az3Watch(){if(AZ3.stop||typeof LDB==='undefined'||!LDB.poll||!H.code)return;
  AZ3.stop=LDB.poll('rooms/'+H.code+'/az2',1500,function(v){AZ3.d=v||{};az3Btn();if(AZ3.on)az3Draw()});
  LDB.poll('rooms/'+H.code+'/az3',2000,function(v){AZ3.open=v||{};if(AZ3.on)az3Draw()})}
function az3List(){var c=CRS.cfg||CRS.lastX,t=c&&c.t;return Object.keys(AZ3.d).filter(function(id){var x=AZ3.d[id];return x&&x.t===t&&x.r>=2&&x.w}).sort()}
function az3Btn(){var b=document.getElementById('az3b'),L=az3List();if(!L.length){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='az3b';b.className='az3b';document.body.appendChild(b);b.onclick=function(){AZ3.on=1;az3Draw()}}
  b.innerHTML='🔠 第三次：老師 決定<b>'+L.length+' 人</b>'}
function az3Draw(){var o=document.getElementById('az3p');if(!o){o=document.createElement('div');o.id='az3p';document.body.appendChild(o)}var c=CRS.cfg||CRS.lastX,t=c&&c.t,L=az3List();
  o.innerHTML='<div class="az3w"><div class="az3h">🔠 A～Z 第二次 背寫 做完、還 有 錯 的 學生<button id="az3x">✖ 關掉</button></div><div class="az3n">老師 按〔🔓 開 第三次〕＝ 那一位 學生 的 平板 馬上 開始 第三次（跟 第二次 一樣：先 看 錯 的 字母 怎麼 寫 ➜ 只 寫 還 錯 的 字母）</div>'+
   (L.length?'<table class="az3t"><tr><th>號碼</th><th>姓名</th><th>第二次</th><th>還 錯 的 字母</th><th></th></tr>'+L.map(function(id){var x=AZ3.d[id],op=AZ3.open[id]===t;
     return '<tr><td>'+esc(id.slice(3))+'</td><td>'+nmI(id)+'</td><td>💯 '+Math.round((x.ok||0)/(x.n||1)*100)+'<small>寫對 '+(x.ok||0)+'／'+(x.n||0)+'</small></td><td class="en az3l">'+esc(x.w)+'</td><td>'+(x.r>=3?'✅ 第三次 做完 了':op?'⏳ 已經 開了':'<button class="az3o" data-az3="'+esc(id)+'">🔓 開 第三次</button>')+'</td></tr>'}).join('')+'</table>':'<div class="az3n">還 沒有。</div>')+'</div>'}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;if(t.closest('#az3x')){AZ3.on=0;var o=document.getElementById('az3p');if(o)o.remove();return}
  var b=t.closest('[data-az3]');if(b){var c=CRS.cfg||CRS.lastX;if(!c)return;var id=b.getAttribute('data-az3');AZ3.open[id]=c.t;var P={};P[id]=c.t;LDB.must('PATCH','rooms/'+H.code+'/az3',P,6);az3Draw()}});
setInterval(function(){var c=CRS.cfg||CRS.lastX;if(c&&c.set==='az')az3Watch()},2000);

/* ══ 2026-12-06 第七十三次 第 5 點（老師：照 總首頁 年級 資料夾 C79，整理 成 秒懂、老師 一秒 找到 要 的 任務）══
   第七十二次 的 資料夾 只 放 在〔📝 期中複習〕點 進去 以後 的 第二 頁 ➜ 老師 一 打開 現場任務 看不到。
   ➜ ② 哪一種 遊戲 ＝ 最上面 🔎 搜尋 關鍵字 ＋ 6 個 大 資料夾（📘 第一、二課＋期中、📗 第三、四課＋期末、🔤 字母、🗺️ 拼音 地圖、⚔️ 左右 對戰、🏆 全班 搶答 遊戲）；
   點 資料夾 ＝ 打開（下面 分 小 類、大 按鈕）；點 任務 ＝ 直接 進 那個 任務 的 設定（限時、開始）。打開 哪一個 資料夾 記 在 這台 電腦（lv_fd）。
   搜尋：打 字 ＝ 全部 資料夾 一起 找（任務 名字＋說明），結果 一個 一個 大 按鈕。
   量測（Playwright）：navigator.webdriver ＝ 舊 量測 看得到 全部 資料夾（不用 一個 一個 打開）；新 量測 live/_verify_73.js 設 __FDREAL 量 真的 樣子。 */
var FDS={o:(function(){try{return localStorage.getItem('lv_fd')||''}catch(e){return ''}})(),q:''};
function fdAll(){return !window.__FDREAL&&!!(navigator.webdriver||window.__FDALL)}
var FDM=[['m','📘','第一、二課＋期中','期中 複習 遊戲、25／50 題 挑戰'],['f','📗','第三、四課＋期末','第三、四課 25 題 闖關、期末 25 題 闖關'],['l','🔤','字母','成長 測驗、字母 書寫、聽 寫、A～Z'],
  ['p','🗺️','拼音 地圖','拼音 地圖 遊戲、CVC 單字 25 題'],['v','⚔️','左右 對戰','兩 人 一台 iPad 左右 對戰'],['c','🏆','全班 搶答 遊戲','經典 搶答、個人賽、全班 合作、兩隊 對抗'],['k','🏅','比賽 練習','✏️ 拼字 比賽（P5～15，5 次）、🎤 朗讀 秘笈'],['h','🌟','希望 力量','兒童 希望 量表 6 題（一人 或 兩人 左右）']];
/* 2026-12-24 第一百四十六次（老師：現場任務 做 聖誕卡片，立刻送給同學）：🎄 資料夾排第一個，全部的班都有；2027/1/1 起自己收起來 */
function xmOn(){return Date.now()<=Date.UTC(2026,11,31,15,59,59)}
function fdM(){var L=fdM0();return xmOn()?[['n','🎄','聖誕創意卡','掃 QR ➜ 做卡片 ➜ 立刻送給同學']].concat(L):L}
function fdM0(){var c0=typeof H!=='undefined'&&H?String(H.cls||'').charAt(0):'',g4=c0==='4',L=g4?FDM.concat([['r','🐾','四年級 Review 2','掃 QR ➜ 任務 地圖：寫 我 的 寵物 短文']]):FDM;
  /* 2026-12-17 第一百二十四次：🌟 我 的 夢想（三、四年級 的 班）＝ 這 一班 開／關＋一人 一台／兩人 一台 平板（老師 決定，學生 不能 選）＋QR。資料 rooms/9000/dropen/班（dream/_gate.js）*/
  return (c0==='3'||c0==='4')?L.concat([['d','🌟','我 的 夢想','這 一班 開／關、一人 一台／兩人 一台 平板、QR']]):L}
var DRO={v:null,c:''};
function drTxt(v){v=String(v||'');var m=v.charAt(0);return m==='2'?'✅ 開 了：👥 兩人 一台 平板'+(/p/.test(v)?'＋📝 前後測':''):m==='1'?'✅ 開 了：🙋 一人 一台 平板'+(/p/.test(v)?'＋📝 前後測':''):'🔒 還沒 開（學生 看到「老師 還沒 開放」）'}
function drDraw(msg){var e=$('#drost');if(!e)return;var v=String(DRO.v||''),m=v.charAt(0);e.textContent=(H.cls||'')+' 班 現在：'+(DRO.v===null?'⏳ 讀取 中…':drTxt(v))+(msg?'　'+msg:'');
  [].forEach.call(document.querySelectorAll('[data-dro]'),function(b){var on=DRO.v!==null&&b.getAttribute('data-dro')===(m==='1'||m==='2'?m:'0');b.classList.toggle('on',on);b.style.borderColor=on?'#FFD54A':'';b.style.background=on?'linear-gradient(#5A4708,#3A2E0A)':'';b.style.boxShadow=on?'0 0 18px rgba(255,213,74,.7)':''})}
function drLoad(){var c=H.cls;if(!c||!$('#drost'))return;if(DRO.c!==c){DRO.c=c;DRO.v=null}drDraw();if(!LDB.on()){drDraw('📶 現場任務 資料庫 沒有 開');return}
  LDB.get('rooms/9000/dropen/'+c).then(function(v){if(H.cls!==c)return;DRO.v=v||'';drDraw()},function(){drDraw('📶 讀不到，請 再 點 一次 資料夾')})}
function drSet(m){var c=H.cls;if(!c||!LDB.on())return;var pp=/p/.test(String(DRO.v||''))?'p':'',v=m?String(m)+pp:'';drDraw('⏳ 存 中…');
  (v?LDB.must('PUT','rooms/9000/dropen/'+c,v):LDB.must('DELETE','rooms/9000/dropen/'+c)).then(function(ok){if(ok)DRO.v=v;drDraw(ok?'（存 好 了，學生 重新 打開 就 生效）':'📶 沒有 存到，請 再 按 一次')})}
/* 2026-12-19 第一百三十次（老師：Review 2 也 改成 老師 事先 決定 一人／兩人；設定 放 這裡＋Review 2 老師 專區，同 一個 設定）：rooms/9000/r2mode/班 ＝ '1'｜'2'；沒有 ＝ 學生 看到「⏳ 請 等 老師 設定」*/
var R2MO={v:null,c:''};
function r2mDraw(msg){var e=$('#r2mst');if(!e)return;var v=String(R2MO.v||'');e.textContent=(H.cls||'')+' 班 現在：'+(R2MO.v===null?'⏳ 讀取 中…':v==='2'?'✅ 👥 兩人 一台 平板':v==='1'?'✅ 🙋 一人 一台 平板':'⏳ 還沒 設定（學生 看到「請 等 老師 設定」，不能 開始）')+(msg?'　'+msg:'');
  [].forEach.call(document.querySelectorAll('[data-r2m]'),function(b){var on=R2MO.v!==null&&b.getAttribute('data-r2m')===v;b.classList.toggle('on',on);b.style.borderColor=on?'#FFD54A':'';b.style.background=on?'linear-gradient(#5A4708,#3A2E0A)':'';b.style.boxShadow=on?'0 0 18px rgba(255,213,74,.7)':''})}
function r2mLoad(){var c=H.cls;if(!c||!$('#r2mst'))return;if(R2MO.c!==c){R2MO.c=c;R2MO.v=null}r2mDraw();if(!LDB.on()){r2mDraw('📶 現場任務 資料庫 沒有 開');return}
  LDB.get('rooms/9000/r2mode/'+c).then(function(v){if(H.cls!==c)return;R2MO.v=v||'';r2mDraw()},function(){r2mDraw('📶 讀不到，請 再 點 一次 資料夾')})}
function r2mSet(m){var c=H.cls;if(!c||!LDB.on())return;r2mDraw('⏳ 存 中…');
  LDB.must('PUT','rooms/9000/r2mode/'+c,String(m)).then(function(ok){if(ok)R2MO.v=String(m);r2mDraw(ok?'（存 好 了，學生 的 平板 幾 秒 內 自己 變）':'📶 沒有 存到，請 再 按 一次')})}
var FDSUB={m:[['🎮 期中 複習 遊戲（打地鼠、夾娃娃…）',['g3m','mt','c1','c2','c3']],['📝 期中 挑戰（學生 自己 答、限時）',['x25','x50','n25','n50']]],
  f:[['🎮 3D 闖關 25 題（8 關，每一關的遊戲都不一樣；只在現場任務）',['f2g']],['✍️ 期末句型：看中文，寫英文句子',['se']],['📗 第三、四課',['l34','l3b']],['🏁 期末',['f25']],['🏁 期末〔新版〕：期末 終極任務（只 在 現場任務）',['f2a','f2b','f2c','f2d','f2e']],['🔁 一上課 先 練 5 分鐘（期末〔新版〕做過 以後 再 開）',['f2r']]]/* 2026-12-13 第一百一十四次 老師（甲）：Review 2 先 隱藏 ➜ 拿掉〔🧩 句子 的 秘密〕（重新 開放 ＝ 放回 ,['🧩 句子 的 秘密（三、四年級）',['r2s']]）*/,l:[['📝 成長 測驗',['g25']],['✍️ 寫 字母',['lw','la','lf','az']],['🎤 說字母的聲音（錄音）',['snd']]],p:[['🎰 一次一個母音 ➜ 課本單字',['h4']],['🤖 從 CVC 到 課本單字（3D 機甲）',['go']],['🗺️ 拼音 地圖',['pm']],['🏁 CVC 單字',['c25']]],v:[['⚔️ 左右 對戰',['vs']]],k:[['✏️ 拼字 比賽（看 中文 拼 英文）',['spl']]]};
var FDDS={g3m:'10 種 遊戲；學生 自己 答 或 全班 同步',mt:'12 種 遊戲；學生 自己 答 或 全班 同步',c1:'課堂 複習 1（10 種 遊戲）',c2:'課堂 複習 2',c3:'課堂 複習 3',
  x25:'期中 題庫 25 題',x50:'期中 題庫 50 題',n25:'期中 新 題庫 25 題',n50:'期中 新 題庫 50 題',l34:'第三、四課 句型＋單字 25 題',se:'🎧 聽 6 ➜ 🎤 說 5 ➜ 📖 讀 6 ➜ ✍️ 寫 8（三、四年級各自的期末句型）',l3b:'三年級 第三課 一個 主題 25 題（主詞 ➜ be ➜ 縮寫 ➜ 形容詞 ➜ 句型 ➜ 統整）',f25:'期末 題庫 25 題',f2g:'賽車、劍、灌籃、神龍、光之弓、水晶、光束、寶⁠藏⁠密⁠室',f2r:'每個 學生 先 練 自己 上次 答錯 的，再 練 一樣 考法 的 新題（換 平板 也 記得）',f2a:'聽力：選 字母、開頭 的 音、聽 句子 選 圖',f2b:'全部 聽力：加 🔢 聽 4 句 排 順序',f2c:'聽力＋💬 對話 填空＋✏️ 看 圖 拼字',f2d:'全部 都 有（最後 總複習）',f2e:'不用 聽：💬 對話、✏️ 拼字、📖 短文、📋 表格',
  g25:'聽寫 字母、開頭 的 音、聽 一句 選 圖',lw:'看 字母 寫 大寫／小寫',la:'聽 字母 寫',lf:'聽 單字 寫 第一個 字母',az:'A a ➜ Z z 依 順序 背 寫',
  4:{f2a:'🔤 聽 3 個 字 排 順序、👀 看 字＋聽 字、🖼 聽 句子 選 圖',f2b:'全部 聽力：加 🔢 聽 4 個 詞、✍️ 寫 第一個 字母',f2c:'聽力＋✏️ 看 圖 拼 兩個 字',f2d:'全部 都 有（最後 總複習）',f2e:'不用 聽：✏️ 拼字、💬 對話、📖 短文'},
  h4:'五個母音 e o a i u、三、四年級第 1～4 課的課本單字；一回 25 題',go:'找母音、有幾個聲音、點字母拼字、把長的字切成 2 塊；三、四年級單字 25 題闖關',pm:'拼音 地圖 的 遊戲、階段 試煉、25 題',c25:'CVC 15 題＋課本 單字 10 題',vs:'兩 人 一台，左邊 vs 右邊',snd:'錄自己的聲音，跟老師的比一比；單號、雙號分兩批',spl:'看 中文 拼 英文 20 題、5 分鐘（練功集 P5～15 分 5 次）',r2s:'句子 的 秘密 11 個 遊戲＋🏁 25 題 闖關（老師 選 一個）'};
function fdTitle(k){var M=fdM();for(var i=0;i<M.length;i++)if(M[i][0]===k)return M[i][1]+' '+M[i][2];return ''}
function fdMsg(t){var m=$('#fdmsg');if(m){m.textContent=t;m.classList.remove('go');void m.offsetWidth;m.classList.add('go')}}
function fdNm(k){var L=CD().sets;for(var i=0;i<L.length;i++)if(L[i][0]===k)return L[i][1];return ''}
function fdBtn(k){var nm=fdNm(k);if(!nm)return '';return '<button data-crt="'+k+'" class="fdt"><b>'+esc(nm)+'</b><small>'+esc((/^f2[a-er]/.test(k)&&String((H&&H.cls)||'').charAt(0)==='4'&&FDDS[4][k])||FDDS[k]||'')+'</small></button>'}
function fdPanel(k,clsHTML){if(k==='c')return '<div class="fdp" data-fdp="c"><div class="fdph">🏆 全班 搶答 遊戲 <small>選 一種 ➜ 下面 ③ 選 題目 ➜〔⚡ 建立 遊戲〕</small></div>'+clsHTML+'</div>';
  /* 第一百一十三次 老師 Q5 丙：🎤 朗讀 比賽 練功 秘笈 ＝ 只 給 參賽 學生（大螢幕 秀 QR＋網址，不是 全班 任務）*/
  var RDU=function(g){return 'https://hsieny627-jpg.github.io/AI-Agent-Open-Code/reading/s.html?live=1&g='+g},rdx=k==='k'?'<div class="fds"><div class="fdsh">🎤 朗讀 比賽 練功 秘笈（只 給 參賽 學生：掃 QR 或 打 網址）</div><div class="fdtg rdqr">'+[3,4].map(function(g){return '<div class="rdq"><b>'+(g===3?'三年級 Monster Learns Rules':'四年級 A Jar of Candy')+'</b>'+(typeof qrSVG==='function'?qrSVG(RDU(g)):'')+'<small>'+RDU(g)+'</small><a class="fdt" href="'+RDU(g)+'" target="_blank">↗ 打開</a></div>'}).join('')+'</div></div>':'';
  /* 2026-12-13 第一百一十六次（老師 Q1 甲、Q2 甲）：🌟 希望 力量 ＝ 兒童 希望 量表（hope/），大螢幕 秀 QR＋網址（不 計分、沒有 排行榜）*/
  /* 2026-12-16 第一百二十一次（老師：⚡ 現場任務 放「四年級 Review 2」＋一秒 QR、一鍵 複製）：四年級 的 班 才 有 這 個 資料夾 */
  if(k==='r'){var RU='https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/index.html';setTimeout(r2mLoad,0);return '<div class="fdp" data-fdp="r"><div class="fdph">'+fdTitle(k)+'</div><div class="fds"><div class="fdsh" id="r2mst">⏳ 讀取 中…</div><div class="fdtg"><button class="fdt" data-r2m="1" onclick="r2mSet(1)"><b>🙋 一人 一台 平板</b><small>每 人 自己 一台</small></button><button class="fdt" data-r2m="2" onclick="r2mSet(2)"><b>👥 兩人 一台 平板</b><small>兩人 用 同 一台，各 算 各 的 分數</small></button></div><div class="fdsh">🐾 學生 掃 QR ➜ 打 班級＋座號（不用 密碼）➜ 🗺 任務 地圖 一步 一步 帶（看懂 短文 ➜ 寫 短文 ➜ 背 ➜ 25 題 ➜ 問卷）</div><div class="fdtg rdqr"><div class="rdq"><b>🐾 學生 掃 這個</b>'+(typeof qrSVG==='function'?qrSVG(RU):'')+'<small>'+RU+'</small><button class="fdt" id="r2cp" onclick="var b=this,u=\''+RU+'\';(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.textContent=\'✅ 複製 好 了\'},function(){prompt(\'複製 這 個 網址\',u)})">📋 一鍵 複製 網址</button><a class="fdt" href="'+RU+'" target="_blank">↗ 打開</a></div><div class="rdq"><b>👩‍🏫 老師</b><a class="fdt" href="../review2/teacher.html" target="_blank">🔓 開放 這 一班／看 作品</a><a class="fdt" href="../review2/qr.html" target="_blank">📱 全螢幕 QR</a><a class="fdt" href="../review2/result.html" target="_blank">📊 結果</a><small>⚠ 這 一班 要 先 在〔🔓 開放〕打開，學生 才 進得去</small></div></div></div></div>'}
  if(k==='n'){var XU='https://hsieny627-jpg.github.io/AI-Agent-Open-Code/xmas/',xq=function(t,u,s){return '<div class="rdq"><b>'+t+'</b>'+(typeof qrSVG==='function'?qrSVG(XU+u):'')+'<small>'+s+'</small><small>'+XU+u+'</small><button class="fdt" onclick="var b=this,u=\''+XU+u+'\';(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.textContent=\'✅ 複製好了\'},function(){prompt(\'複製這個網址\',u)})">📋 一鍵 複製 網址</button><a class="fdt" href="'+XU+u+'" target="_blank">↗ 打開</a></div>'};
    return '<div class="fdp" data-fdp="n"><div class="fdph">'+fdTitle(k)+'</div><div class="fds"><div class="fdsh">🎄 學生掃 QR ➜ 按班級、座號（不用密碼）➜ 做卡片 ➜ 按〔💌 送給班上同學〕，同學的平板幾秒內就會跳出來</div><div class="fdtg rdqr">'+xq('① 📝 前測（做卡片以前）','test.html?t=pre','大約 6 分鐘')+xq('② 🎁 做卡片','index.html','送同學、作品牆')+xq('③ 📝 後測（做完卡片）','test.html?t=post','大約 7 分鐘')+'<div class="rdq"><b>老師</b><a class="fdt" href="../xmas/teacher.html'+(H.cls?'?c='+H.cls:'')+'" target="_blank">🏆 看全班作品、成績</a><a class="fdt" href="../xmas/result.html'+(H.cls?'?c='+H.cls:'')+'" target="_blank">📊 前測後測 一鍵分析</a><a class="fdt" href="../xmas/index.html?v=wall" target="_blank">🖼 大螢幕作品牆</a><a class="fdt" href="../xmas/index.html?v=qr" target="_blank">📱 全螢幕 QR</a><small>要登入過老師看板的電腦才打得開</small></div></div></div></div>'}
  if(k==='d'){var g3=String(H.cls||'').charAt(0)==='3',DU='https://hsieny627-jpg.github.io/AI-Agent-Open-Code/dream/'+(g3?'g3/':'')+'index.html?m=1';setTimeout(drLoad,0);
    return '<div class="fdp" data-fdp="d"><div class="fdph">'+fdTitle(k)+'</div><div class="fds"><div class="fdsh" id="drost">⏳ 讀取 中…</div><div class="fdtg"><button class="fdt" data-dro="1" onclick="drSet(1)"><b>🙋 開（一人 一台 平板）</b><small>每 人 自己 一台</small></button><button class="fdt" data-dro="2" onclick="drSet(2)"><b>👥 開（兩人 一台 平板）</b><small>兩人 輪流，各 寫 各 的 短文</small></button><button class="fdt" data-dro="0" onclick="drSet(0)"><b>🔒 關</b><small>學生 看到「老師 還沒 開放」</small></button></div></div>'+
      '<div class="fds"><div class="fdsh">🌟 學生 掃 QR ➜ 打 班級＋座號（不用 密碼）➜ 🗺 任務 地圖 一步 一步 帶（看懂 短文 ➜ 寫 短文＋🎤 錄音 ➜ 背 ➜ 25 題）</div><div class="fdtg rdqr"><div class="rdq"><b>🌟 學生 掃 這個</b>'+(typeof qrSVG==='function'?qrSVG(DU):'')+'<small style="font-size:20px">'+DU+'</small><button class="fdt" onclick="var b=this,u=\''+DU+'\';(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.textContent=\'✅ 複製 好 了\'},function(){prompt(\'複製 這 個 網址\',u)})">📋 一鍵 複製 網址</button><a class="fdt" href="'+DU+'" target="_blank">↗ 打開</a></div><div class="rdq"><b>👩‍🏫 老師</b><a class="fdt" href="../dream/teacher.html" target="_blank">↗ 老師 專區（📝 前後測 開關、作品、▶ 錄音）</a><small style="font-size:20px">只有 登入 過 老師看板 的 電腦 打得開</small></div></div></div></div>'}
  if(k==='h'){var HU='https://hsieny627-jpg.github.io/AI-Agent-Open-Code/hope/index.html'+(crGr()&&typeof H!=='undefined'&&H&&H.cls?'?live=0'+H.cls:'');return '<div class="fdp" data-fdp="h"><div class="fdph">'+fdTitle(k)+'</div><div class="fds"><div class="fdsh">🌟 我 的 希望 力量（6 題、沒有 對 錯、不 算 成績；兩 人 一台 ＝ 左右 各自 作答）：掃 QR 或 打 網址</div><div class="fdtg rdqr"><div class="rdq"><b>🌟 學生 掃 這個</b>'+(typeof qrSVG==='function'?qrSVG(HU):'')+'<small>'+HU+'</small><a class="fdt" href="'+HU+'" target="_blank">↗ 打開</a></div><div class="rdq"><b>📊 老師 看 結果</b><a class="fdt" href="../hope/teacher.html" target="_blank">↗ 打開 結果 表</a><small>只有 登入 過 老師看板 的 電腦 打得開</small></div></div></div></div>'}
  return '<div class="fdp" data-fdp="'+k+'"><div class="fdph">'+fdTitle(k)+'</div>'+(k==='m'&&fdAll()&&typeof crBox==='function'?crBox():'')+   /* 舊 量測 用（老師 看不到）*/(FDSUB[k]||[]).map(function(s){var b=s[1].map(fdBtn).join('');return b?'<div class="fds"><div class="fdsh">'+s[0]+'</div><div class="fdtg">'+b+'</div></div>':''}).join('')+rdx+'</div>'}
function fdCount(k){if(k==='c')return 11;if(k==='h'||k==='r'||k==='d'||k==='n')return 1;var n=0;(FDSUB[k]||[]).forEach(function(s){s[1].forEach(function(x){if(fdNm(x))n++})});return n}
function fdMain(clsHTML){var all=fdAll(),o=FDS.o;
  return '<div class="fdw"><label class="fdq">🔎<input id="fdq" type="search" placeholder="搜尋 關鍵字（例：期末、字母、拼音、對戰、25）" value="'+esc(FDS.q)+'" autocomplete="off"></label><div id="fdmsg" class="fdmsg">'+(crGr()?'':'① 先 選 班，再 點 任務')+'</div>'+
    '<div class="fdg">'+fdM().map(function(f){return '<button data-fdo="'+f[0]+'" class="fdc'+(o===f[0]?' on':'')+'"><span class="fdi">'+f[1]+'</span><span class="fdtx"><b>'+f[2].replace('＋','<br>＋')+'</b><small>'+f[3]+'</small><em>📂 '+fdCount(f[0])+' 個 任務</em></span></button>'}).join('')+'</div>'+
    '<div id="fdres">'+(FDS.q?fdFind(FDS.q):'')+'</div>'+
    '<div id="fdpan"'+(FDS.q?' hidden':'')+'>'+(all?fdM().map(function(f){return fdPanel(f[0],f[0]==='c'?clsHTML:'')}).join(''):o?fdPanel(o,clsHTML):'<div class="fdhint">👆 點 一個 資料夾</div>')+'</div></div>'}
function fdShowCls(){return fdAll()||FDS.o==='c'}
function fdFind(q){q=String(q).replace(/\s+/g,'').toLowerCase();if(!q)return '';var hit=[];
  FDM.forEach(function(f){(FDSUB[f[0]]||[]).forEach(function(s){s[1].forEach(function(k){var nm=fdNm(k);if(nm&&(nm+FDDS[k]+f[2]+s[0]).replace(/\s+/g,'').toLowerCase().indexOf(q)>=0)hit.push(fdBtn(k))})})});
  if(typeof GRP!=='undefined')GRP.forEach(function(g){g[4].forEach(function(k){var x=LV.game(k);if((x.nm+x.d+g[2]+'全班搶答').replace(/\s+/g,'').toLowerCase().indexOf(q)>=0)hit.push('<button data-sk="'+k+'" data-fdc="1" class="fdt"><b>🏆 '+esc(x.nm)+'</b><small>'+esc(x.d)+'</small></button>')})});
  return hit.length?'<div class="fdsh">🔎 找到 '+hit.length+' 個</div><div class="fdtg">'+hit.join('')+'</div>':'<div class="fdhint">🔎 找不到「'+esc(FDS.q)+'」：換 一個 字 試試看</div>'}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='fdq'){FDS.q=e.target.value;var r=$('#fdres'),p=$('#fdpan');if(r)r.innerHTML=fdFind(FDS.q);if(p)p.hidden=!!FDS.q}});
document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-sk]');if(b){FDS.o='c';FDS.q=''}},true);
/* ══ 2026-12-10 第九十九次 第 4 點（老師：現場任務 每 一個 步驟、每 一頁 都 要〔前一頁〕〔後一頁〕〔回 設定 首頁〕）══
   每 一頁 最 上面 一排 三顆（設定 首頁 只有 按了〔⬅ 前一頁〕回來 時 出現〔後一頁 ➡〕；放 在 那 一頁 裡面、不 蓋住 任何 東西；任務 進行 中 ＝ 左上角 固定；密碼 頁、設定 首頁 不 出現）：
   ⬅ 前一頁 ＝ 回到 剛剛 那 一頁（記 走過 的 頁）；任務 進行 中（#hcrr）＝ 跟〔⬅ 回 上一頁〕一樣：先 問「這一場 先 結束？」再 回 這一套 的 設定。
   後一頁 ➡ ＝ 按了 前一頁 以後 再 回去（沒有 後一頁 ＝ 灰色 按不了）。
   🏠 回 設定 首頁 ＝ 選 班級、選 任務 的 那 一頁；任務 還 在 進行 ＝ 先 問、確定 才 結束。*/
(function(){var BK=[],FW=[],nav=0,old=scr;
  scr=function(id){var cur=H.scr;if(!nav&&cur&&cur!==id&&cur!=='hpw'){BK.push(cur);if(BK.length>30)BK.shift();FW=[]}if(id==='hset'||id==='hpw'){BK=[];if(!nav)FW=[]}old(id);navDraw()};
  window.scr=scr;
  function run(){var c=CRS.cfg;return H.scr==='hcrr'&&c&&c.on&&!c.fin&&!CRS.ended}
  function navDraw(){var b=document.getElementById('lvnav');if(!b){b=document.createElement('div');b.id='lvnav';b.innerHTML='<button id="hnvP">⬅ 前一頁</button><button id="hnvN">後一頁 ➡</button><button id="hnvH">🏠 回 設定 首頁</button>';document.body.appendChild(b)}
    var id=H.scr,fx=id==='hcrr',w=fx?document.body:document.getElementById(id);b.hidden=!id||id==='hpw'||(id==='hset'&&!FW.length);b.classList.toggle('fx',fx);if(w&&!b.hidden&&b.parentNode!==w){if(fx)w.appendChild(b);else w.insertBefore(b,w.firstChild)}document.getElementById('hnvP').disabled=!BK.length&&id!=='hcrr'&&id!=='hcr';document.getElementById('hnvN').disabled=!FW.length}
  window.hnavDraw=navDraw;
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#lvnav button');if(!t||t.disabled)return;e.stopPropagation();var id=H.scr;
    if(t.id==='hnvH'){if(run()&&!(window.__CRPREVOK||confirm('這一場 還 在 進行。\n回 設定 首頁 ＝ 先 結束 這一場（已經 答 的 題目 都 會 記 成績）。\n確定 嗎？')))return;
      if(id==='hcrr'){var ok0=window.__CRPREVOK;window.__CRPREVOK=1;crPrev();window.__CRPREVOK=ok0}FW=[];nav=1;setDraw();scr('hset');nav=0;return}
    if(t.id==='hnvP'){if(id==='hcrr'){var b0=BK.slice();crPrev();if(H.scr!=='hcrr'){BK=b0.filter(function(x){return x!=='hcr'});FW=[];navDraw()}return}
      var p=BK.pop();if(!p){p='hset'}FW.push(id);nav=1;if(p==='hset')setDraw();if(p==='hcr')crDraw();scr(p);nav=0;return}
    if(t.id==='hnvN'){var n2=FW.pop();if(!n2)return;if(n2==='hcrr'&&!CRS.cfg){FW=[];navDraw();return}BK.push(id);nav=1;scr(n2);nav=0}},true);
  setTimeout(navDraw,0);setInterval(function(){var b=document.getElementById('lvnav');if(!b||!b.isConnected||(H.scr!=='hcrr'&&b.parentNode!==document.getElementById(H.scr)))navDraw()},400)})();

/* 2026-12-12 第一百一十二次 老師：🏅 比賽 練習 排名 只 顯示 前 5 名（每班 只有 2 位 參加 年級 比賽）*/
function crTop(t){t=t||(CRS.cfg&&CRS.cfg.set)||CRS.set;return t==='spl'||t==='rdc'?5:10}
/* 2026-12-12 第一百一十次 老師 1：✏️ 拼字 比賽（set 'spl'，cfg.pk ＝ 第幾 次 1～5；平板 ＝ spell/index.html?live=0班）*/
function splBox(){var k=CRS.spk||'1',m=CRS.spm||'ty',g4=String((typeof H!=='undefined'&&H&&H.cls)||'').charAt(0)==='4',R=[7,9,11,13,15],M=[['ty','⌨️ 打字 練習','20 題｜鍵盤 打'],['wr','✍️ 書寫 練習','20 題｜5 分鐘｜手指 寫 整個 字'],['mk','🏆 書寫 模擬 比賽','10 分鐘｜拼對 最多 題 的 贏']];
  return '<div class="note">① 怎麼 答：</div><div class="pmg r2sg">'+M.map(function(x){return '<button data-spm="'+x[0]+'" class="pmb'+(m===x[0]?' on':'')+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div>'+
  '<div class="note">② 考 練功集 哪 幾頁（愈 後面 範圍 愈 大，前面 的 字 也 會 考）：</div><div class="pmg r2sg">'+R.map(function(e,i){var n=String(i+1);return '<button data-spk="'+n+'" class="pmb'+(k===n?' on':'')+'"><b>📖 第 5～'+e+' 頁</b><small>'+(g4?'四':'三')+'年級 的 字</small></button>'}).join('')+'</div>'+
  '👀 看 中文 ➜ 拼 英文，<b>沒有 聲音</b>（'+(g4?'四年級 考 練功集 3、4 年級 的 字':'三年級 只 考 練功集 3 年級 的 字')+'）。<b>時間 到 準時 結束</b> ➜ 排行榜 只 顯示 <b>前 5 名</b>：'+(m==='mk'?'先 比 <b>✅ 拼對 幾 題</b>，一樣 再 比 <b>⏱ 速度</b>':'先 比 <b>💯 正確率</b>，一樣 再 比 <b>⚡ 速度</b>')+'。'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-spk],[data-spm]');if(!b)return;if(b.hasAttribute('data-spm')){CRS.spm=b.getAttribute('data-spm');CRS.min=CRS.spm==='mk'?10:5;CRS.minSet=CRS.set+'|'+(String((typeof H!=='undefined'&&H&&H.cls)||'').charAt(0)==='4')}else CRS.spk=b.getAttribute('data-spk');crDraw()});

/* 2026-12-27 第一百五十次（老師 訊息 92 第 4 點、訊息 114）：✍️ 期末句型 25 題（set 'se'；平板 ＝ g3sent｜g4sent/index.html?live=0班；cfg.sp ＝ 🎤 說的題 a 選句子／b 真的錄音）*/
function seBox(){var g4=String((H&&H.cls)||'').charAt(0)==='4',sp=CRS.seS==='b'?'b':'a';return '25 題（<b>'+(g4?'四年級 期末句型　他在臥室。➜ He is in the bedroom.':'三年級 期末句型　我很高。➜ I am tall.')+'</b>）：🎧 聽 6 題 ➜ 🎤 說 5 題 ➜ 📖 讀 6 題 ➜ ✍️ 寫 8 題。<div class="note">🎤〔說〕的題怎麼答：</div><div class="pmg r2sg">'+[['a','👆 選句子','安靜、快（教室建議）'],['b','🎤 真的錄音','要麥克風；說完電腦打分數']].map(function(x){return '<button data-ses="'+x[0]+'" class="pmb'+(sp===x[0]?' on':'')+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div>'+pk5Box()+'答錯有錯題分析。<b>時間到準時結束</b>，答了幾題就送幾題 ➜ 排行榜先比 <b>💯 正確率</b>。'}
/* ⚔️ 一個人一台的 25 題闖關：每答 5 題 PK 一場（cfg.pk5）。老師 2026-12-29 訊息 135、137：「以上這 7 種學習遊戲都可以套用在 : 所有的題目 以及 25 題闖關」，優先三、四年級期末新版、期末句型。一打開 ＝ 關（原本的樣子）；開 ＝ 限時自動多 5 分鐘；輸贏不算成績 */
function pk5Is(){return CRS.set==='se'||/^f2[a-e]$/.test(CRS.set)}
function pk5On(){return !!CRS.pk5&&pk5Is()}
function pk5Box(){return '<div class="note">⚔️ 每答 5 題，PK 一場：</div><div class="pmg r2sg" style="grid-template-columns:repeat(auto-fill,minmax(330px,1fr))">'+[['','關（原本）','只有答題'],['1','⚔️ 開（7 種 3D 對戰）','你就是主角，一場 30 秒；限時自動多 5 分鐘；輸贏不算成績']].map(function(x){return '<button data-pk5="'+x[0]+'" class="pmb'+(!!CRS.pk5===!!x[0]?' on':'')+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pk5]');if(!b)return;CRS.pk5=b.getAttribute('data-pk5')?1:0;CRS.min=0;crDraw()});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ses]');if(!b)return;CRS.seS=b.getAttribute('data-ses');crDraw()});
/* 2026-12-13 第一百一十七次：🧱 三年級 第三課〔基本〕6 個 主題（set 'l3b'，cfg.pk ＝ 主題 1～6；cfg.sp ＝ 🎤 說 的 題 a 選 句子／b 真的 錄音，老師 開 任務 前 決定；平板 ＝ g3l3/bN/index.html?live=0班）*/
var L3BT=[['1','🧍 主詞','I he she it we you they'],['2','🧍＝ 主詞＋be','I am、he is、we are…'],['3','✂️ 縮寫','I’m he’s we’re…'],['4','🏷 形容詞','tall short strong thin cute'],['5','📢 句型','先 不 縮寫 ➜ 再 縮寫'],['6','🌟 統整','聽 說 讀 寫']];
function l3bBox(){var k=CRS.l3k||'1',sp=CRS.l3s==='b'?'b':'a';return '<div class="note">① 選 一個 主題（全班 做 同 一個；每 個 主題 25 題，由 易 到 難）：</div><div class="pmg r2sg">'+L3BT.map(function(g){return '<button data-l3k="'+g[0]+'" class="pmb'+(k===g[0]?' on':'')+'"><b>'+g[0]+'. '+g[1]+'</b><small>'+g[2]+'</small></button>'}).join('')+'</div><div class="note">② 🎤〔說〕的 題 怎麼 答（只有 主題 6 有）：</div><div class="pmg r2sg">'+[['a','👆 選 句子','安靜、快（教室 建議）'],['b','🎤 真的 錄音','要 麥克風；說 完 電腦 打 分數']].map(function(x){return '<button data-l3s="'+x[0]+'" class="pmb'+(sp===x[0]?' on':'')+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div>答錯 有 綠底 錯題 分析。<b>時間 到 準時 結束</b>，答了 幾題 就 送 幾題 ➜ 排行榜 先 比 <b>💯 正確率</b>。'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-l3k],[data-l3s]');if(!b)return;if(b.hasAttribute('data-l3k'))CRS.l3k=b.getAttribute('data-l3k');else CRS.l3s=b.getAttribute('data-l3s');crDraw()});
/* 2026-12-15 第一百一十九次（老師 乙：進步 之星 改用 雲端，哪一台 電腦 都 一樣）：
   最近 3 次 的 紀錄 寫 在 這一班 的 雲端 房間 rooms/0班/crh/任務_5碼（Firebase，沒有 姓名）；
   換 一台 大螢幕 電腦 ＝ 一開始 先 拿 回來（crHFetch）。這台 電腦 的 localStorage 只 當 備援（雲端 拿不到 時）。
   經典 搶答 的 crh_lv_5碼 也 一起（_host_rt.js lvHL／lvSave 在 下面 包 一層）。不用 重新 部署。*/
var CRFH={},CRFHC=null;
function crHFetch(code,cb){if(!code||typeof LDB==='undefined'||!LDB.on()){cb&&cb();return}if(CRFHC===code){cb&&cb();return}var done=0,fin=function(){if(done)return;done=1;cb&&cb()};setTimeout(fin,3000);
  LDB.get('rooms/'+code+'/crh').then(function(j){CRFH={};if(j&&typeof j==='object')Object.keys(j).forEach(function(k){if(j[k]&&j[k].length!=null)CRFH['crh_'+k]=j[k];else if(j[k]&&typeof j[k]==='object')CRFH['crh_'+k]=Object.keys(j[k]).map(function(i){return j[k][i]})});CRFHC=code;fin()},fin)}
function crHMerge(k){var a=[];try{a=JSON.parse(localStorage.getItem(k)||'[]')||[]}catch(e){}var f=CRFH[k]||[],seen={},o=[];f.concat(a).forEach(function(r){if(!r||r.t==null||seen[r.t])return;seen[r.t]=1;o.push(r)});o.sort(function(x,y){return x.t-y.t});return o.slice(-10)}
function crHPut(code,k,h){CRFH[k]=h;if(!code||typeof LDB==='undefined'||!LDB.on())return;try{LDB.set('rooms/'+code+'/crh/'+k.replace(/^crh_/,''),h)}catch(e){}}
crHL=function(k){return crHMerge(k)};
crHSave=function(c){if(!c||!c.t||CRS.hsv===c.t)return;CRS.hsv=c.t;crRows(1).forEach(function(x){if(x.n<CRMIN)return;var k=crHK(c,x.id),h=crHMerge(k).filter(function(r){return r.t!==c.t});
  h.push({t:c.t,s:x.s,g:crGP(c.set)?x.gp:null});h=h.slice(-10);try{localStorage.setItem(k,JSON.stringify(h))}catch(e){}crHPut(H.code,k,h)})};
if(typeof lvHL==='function'){lvHL=function(id){return crHMerge('crh_lv_'+id)};
  var lvSave0=lvSave;lvSave=function(){var sv=H.lvSv;lvSave0();if(sv===H.start||H.lvSv!==H.start)return;try{ids().forEach(function(id){var k='crh_lv_'+id;crHPut(H.code,k,crHMerge(k))})}catch(e){}}}

/* 2026-12-21 第一百四十三次 結束鎖 ⑥：平板 鎖 好 了 會 寫 rooms/0班/lk/5碼 ＝ 那一場 的 t ➜ 大螢幕「🔒 N 台 鎖好 了／還 沒 回應：07、19」（看 90 秒）。
   要 看 的 人 ＝ 這一場 有 作答 進度（crp）的 座號；兩人 一台 的 第 2 個 人（別人 的 p）不 算 一台。 */
function crLk(t){if(!t||!H.code)return;clearInterval(CRS.lkT);var end=Date.now()+90000,room=H.code,P=JSON.parse(JSON.stringify(CRS.crp||{}));
  function draw(v){CRS.lkv=v||{};var lk=v||{},want=Object.keys(P).filter(function(id){return P[id]&&P[id].t===t}),pt={};want.forEach(function(id){if(P[id].p)pt[P[id].p]=1});
    /* 左右對戰兩個人一台：平板只用一個號碼回報，crp 裡的 dv ＝ 那一個號碼 ➜ 以前左邊的人一直被寫成「還沒回應」（2027-01-01 修好）*/
    var dv=function(id){return P[id].dv||id},ok=function(id){return lk[id]===t||lk[dv(id)]===t},U={};want=want.filter(function(id){return !pt[id]||lk[id]===t});want.forEach(function(id){if(ok(id))U[dv(id)]=1});var done=Object.keys(U),no=want.filter(function(id){return !ok(id)});
    var txt=!want.length?'':'🔒 <b>'+done.length+'</b> 台 '+(no.length?'':'都 ')+'鎖好 了'+(no.length?'｜⏳ 還 沒 回應：'+no.sort().map(function(id){return ('0'+(+id.slice(3))).slice(-2)}).join('、'):' ✅');
    [].forEach.call(document.querySelectorAll('.crlk'),function(e){e.innerHTML=txt;e.classList.toggle('ok',!!want.length&&!no.length)})}
  function go(){LDB.get('rooms/'+room+'/lk').then(draw,function(){});if(Date.now()>end)clearInterval(CRS.lkT)}
  draw({});go();CRS.lkT=setInterval(go,1500)}
(function(){var s=document.createElement('style');s.textContent=FBSTAIR.css+'.crfb{text-align:center;padding:1vh 0}.crfb .fst{--fh:min(60vh,60vw);margin-bottom:1.6vh}.crfb .crfbst h1{font-size:clamp(34px,min(7vh,7.4vw),84px);white-space:nowrap}.crfb .crfbst h1 i{font-style:normal;margin:0 .16em}.crfb.st #crfbx{margin-top:0}.crfb.st>h1,.crfb.st>.crfbm,.crfb:not(.st)>.crfbst{display:none}.crfb h1{font-size:clamp(40px,7vh,84px);margin:0 0 1.6vh}.crfb h1 b{color:#FFD54A}.crfbm{display:flex;align-items:center;justify-content:center;gap:4vw}.crfbr{position:relative;width:clamp(180px,40vh,420px);height:clamp(180px,40vh,420px);flex:none}.crfbr svg{width:100%;height:100%;transform:rotate(-90deg)}.crfbr circle{fill:none;stroke:rgba(255,255,255,.18);stroke-width:9}.crfbr .f{stroke:#5DF29A;stroke-linecap:round;stroke-dasharray:276.5;transition:stroke-dashoffset .2s linear}.crfbr b{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);font-size:clamp(84px,19vh,200px);line-height:1}.crfbs p{margin:.7vh 0;padding:.6vh 22px;border-radius:18px;text-align:left;font-size:clamp(26px,4.4vh,52px);font-weight:800;opacity:.4;white-space:nowrap}.crfbs p.on{opacity:1;background:rgba(255,255,255,.12)}.crfbn{min-height:1.5em;font-size:clamp(26px,4vh,46px);font-weight:800;color:#9BF0B8;margin:.6vh 0}.crfb #crfbx{font-size:clamp(28px,4.4vh,50px);min-height:72px;padding:6px 44px}.crfb.lk h1{font-size:clamp(64px,15vh,180px);margin-top:8vh}.crfbe{font-size:clamp(40px,8vh,96px);font-weight:900;color:#FFD54A;margin:0}@media (orientation:landscape) and (max-height:640px){.crfb{padding:0}.crfb .fst{--fh:54vh;margin-bottom:8px}.crfb .crfbst h1{font-size:34px;margin:-36px 0 0}.crfb h1{font-size:32px;margin:0 0 4px}.crfbr{width:150px;height:150px}.crfbr b{font-size:72px}.crfbs p{font-size:23px;margin:2px 0;padding:2px 18px}.crfbn{font-size:24px;margin:2px 0;min-height:34px}.crfb #crfbx{min-height:54px;font-size:27px;padding:2px 34px}.crfb.lk h1{font-size:72px;margin-top:2vh}}@media (orientation:portrait){.crfbm{flex-direction:column;gap:1.4vh}.crfbr{width:18vh;height:18vh}.crfbr b{font-size:9vh}.crfbs p{font-size:clamp(24px,4vw,46px)}}.crlk{font-size:clamp(20px,2.6vh,28px);font-weight:800;color:#FFE38A;padding:4px 12px;border-radius:14px;background:rgba(0,0,0,.35)}.crlk:empty{display:none}.crlk.ok{color:#9BF0B8}.crlkb{display:block;margin:10px auto;text-align:center}';document.head.appendChild(s)})();

/* 2026-12-21 第一百四十三次：設定 頁〔🔍 結束 先 看 錯題 分析／⏭ 跳過 錯題 分析：開〕（預設 先 看）*/
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.hskw');if(!b)return;try{localStorage.setItem('cr_skipwa',waSkip()?'0':'1')}catch(x){}b.textContent=waSkipTx();b.classList.toggle('off',waSkip())});

/* ══ 2026-12-25 第一百五十次 訊息 10（老師：「拉霸機第 4 版」25 題也請放入現場任務。版面和動線安排請幫助我秒懂、一秒點選、一秒順利開啟任務。）══
   點班級 ➜ 最上面一張金色大卡 ➜ 一整排照順序的大按鈕 ➜ 點一顆 ＝ 全班平板馬上開始（不用再按〔▶ 開始〕；預設 10 分鐘，開始以後可以改）。
   做過的 ✔；下一顆自己發亮。哪幾顆做過 ＝ rooms/0班/h4d/哪一顆 ＝ 時間（換一台電腦也一樣）；大卡打開 ＝ 記在這台電腦（lv_h4），下次不用再點。
   平板 ＝ phonics/map4.html?live=0班（cfg.pk ＝ e o a i u all g31…g44）。H4S ＝ live/_build.js 給的課名。 */
/* 🔒 2026-12-26 老師訊息 68 第 1 點：「請刪除以上這個提示的 icon和所有文字」➜ 最上面那張金色大卡整個拿掉（不可以再放回來）。
   拉霸機還是找得到：🗺️ 拼音 地圖 資料夾 ➜〔🎰 拼音拉霸機〕➜ 選一顆 ➜〔▶ 開始〕；搜尋「拉霸機」也可以。 */
var H4={o:false,d:{},c:'',b:'',x:''},H4V=['e','o','a','i','u'];
function h4All(){return H4V.concat(['all'],(H4S[crGr()||'3']||[]).map(function(x){return x[0]}))}
function h4Nm(k){if(k==='all')return '五個母音一起';var r='';[3,4].forEach(function(g){(H4S[g]||[]).forEach(function(x){if(x[0]===k)r=(g===3?'三':'四')+'年級第 '+x[1]+' 課'})});return r||'母音 '+k}
function h4Nx(){var L=h4All(),i=-1;L.forEach(function(k,n){if(H4.d[k])i=n});for(var j=i+1;j<L.length;j++)if(!H4.d[L[j]])return L[j];return L.filter(function(k){return !H4.d[k]})[0]||''}   /* 最後做過的那一顆的下一顆 */
function h4Pk(){var L=h4All();if(L.indexOf(CRS.h4k)<0)CRS.h4k=h4Nx()||'e';return CRS.h4k}
function h4Did(k){H4.d[k]=Date.now();if(LDB.on())LDB.set('rooms/'+H.code+'/h4d/'+k,H4.d[k])}
function h4Load(){var c=H.cls;if(!c||H4.c===c)return;H4.c=c;H4.d={};H4.x='';if(!LDB.on())return;LDB.get('rooms/'+LV.room(c)+'/h4d').then(function(v){if(H.cls!==c||!v||typeof v!=='object')return;Object.keys(v).forEach(function(k){if(+v[k])H4.d[k]=+v[k]});h4Ref()},function(){})}
function h4Ref(){var e=$('#h4rows');if(e)e.innerHTML=h4Rows('go');var b=$('#h4box');if(b)b.innerHTML=h4Rows('k')}
/* 一整排大按鈕：how ＝ go 點了直接開始／k 只選（設定頁） */
function h4Rows(how){var nx=how==='go'?h4Nx():'',on=how==='k'?h4Pk():'',g=crGr()||'3',at=how==='go'?'data-h4go':'data-h4k',
  B=function(k,n,big,sm,cl){return '<button '+at+'="'+k+'" class="h4b '+cl+(H4.d[k]?' did':'')+(nx===k?' nx':'')+(on===k?' on':'')+(H4.b===k?' ing':'')+'"'+(H4.b?' disabled':'')+'><i class="h4n">'+n+'</i><b>'+big+'</b><small>'+(H4.b===k?'⏳ 開始中…':H4.d[k]&&!/下一個/.test(sm)?'✔ '+h4Day(H4.d[k]):sm)+'</small></button>'};
  return '<div class="h4r"><div class="h4t">① 五個母音 <small>一次一個，照順序</small></div><div class="h4g v">'+H4V.map(function(k,i){return B(k,i+1,k,nx===k?'👆 下一個':'25 題','v')}).join('')+B('all',6,'a e i o u',nx==='all'?'👆 下一個':'五個一起','v al')+'</div></div>'+
    '<div class="h4r"><div class="h4t">② '+(g==='4'?'四':'三')+'年級課本單字</div><div class="h4g l">'+(H4S[g]||[]).map(function(x){return B(x[0],'第 '+x[1]+' 課',esc(x[2]),nx===x[0]?'👆 下一個':'25 題','l')}).join('')+'</div></div>'}
function h4Day(t){var d=new Date(+t);return (d.getMonth()+1)+'/'+d.getDate()}
function h4Card(){var ok=!!crGr(),op=ok&&H4.o;h4Load();
  return '<div class="h4w'+(op?' op':'')+(ok?'':' off')+'"><button id="h4card" class="h4c"><span class="h4i">🎰</span><span class="h4x"><b>拼音拉霸機 25 題闖關</b><small>'+(ok?(op?'👇 點一顆 ＝ '+esc(H.cls)+' 班的平板馬上開始（10 分鐘，開始以後可以改）':'👆 點這裡 ➜ 再點要上的那一顆，'+esc(H.cls)+' 班的平板就開始'):'① 先點上面的班級號碼')+'</small></span></button>'+
    (op?'<div id="h4rows">'+h4Rows('go')+'</div><div id="h4msg" class="h4m">'+esc(H4.x)+'</div>':'')+'</div>'}
function h4Box(){h4Load();return '🎰 選一顆（全班玩同一個；做完可以再玩，第 2 次以後 10 題、先出上次答錯的）：<div id="h4box">'+h4Rows('k')+'</div>分數 ＝ <b>💯 正確率</b>；時間到，答了幾題就送幾題'}
/* 點一顆 ＝ 直接開始 */
function h4Go(k){if(H4.b||!crGr())return;var c=H.cls;if(!LDB.on()){H4.x='📶 現場任務還沒設定好（Firebase）';h4Msg();return}
  H4.b=k;H4.x='';h4Ref();h4Msg();CRS.cls=c;CRS.only=null;CRS.set='h4';CRS.h4k=k;CRS.gs=null;CRS.fd='p';CRS.q='';CRS.fdT=fdTitle('p');CRS.min=10;CRS.minSet='h4|'+(crGr()==='4');crDraw();crStart();
  var n=0,tm=setInterval(function(){n++;var m=$('#crmsg'),t=m?m.textContent:'';if(H.scr==='hcrr'){clearInterval(tm);H4.b='';h4Ref();return}
    if(/📶|❌|請/.test(t)||n>75){clearInterval(tm);H4.b='';H4.x=/📶|❌/.test(t)?'📶 連不到，請再點一次':'📶 還沒開始，請再點一次';h4Ref();h4Msg()}},200)}
/* 剛剛用大卡開過任務：回到設定頁，畫面自己停在大卡（下一個馬上看得到）*/
(function(){var o=scr;scr=function(id){o(id);if(id==='hset'&&H4.o&&CRS.set==='h4')setTimeout(h4See,60)};window.scr=scr})();
/* 整張大卡都看得到（不用老師自己往下捲）*/
function h4See(){var e=document.querySelector('.h4w.op');if(!e)return;var r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight){var y=Math.max(0,window.pageYOffset+r.top-12);try{window.scrollTo({top:y,behavior:'auto'})}catch(x){window.scrollTo(0,y)}var p=e.closest('.scr');if(p&&p.scrollHeight>p.clientHeight+4)p.scrollTop+=e.getBoundingClientRect().top-12}}
function h4Msg(){var e=$('#h4msg');if(e)e.textContent=H4.x}
document.addEventListener('click',function(e){var c=function(s){return e.target.closest?e.target.closest(s):null},b;
  if((b=c('#h4card'))){if(!crGr()){fdMsg('① 請先點上面的班級號碼');return}H4.o=!H4.o;try{localStorage.setItem('lv_h4',H4.o?'1':'0')}catch(x){}setDraw();h4See();return}
  if(c('[data-sc]')&&H4.o)setTimeout(h4See,60);   /* 大卡已經打開：點了班級 ＝ 自己捲到那一排按鈕 */
  if((b=c('[data-h4go]'))){h4Go(b.getAttribute('data-h4go'));return}
  if((b=c('[data-h4k]'))){CRS.h4k=b.getAttribute('data-h4k');h4Ref()}});
