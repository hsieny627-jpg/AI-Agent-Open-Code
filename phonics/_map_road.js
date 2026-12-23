/* ══ 2026-12-24 第一百四十六次 第 2 點（老師：「將這些最基礎、最重要、最寶貴，從 CVC 銜接到課本單字的所有秒懂動畫，統整在同一個區域，讓老師 秒看見 秒懂、秒進入、秒播放。」）
 * map.html#ani 一打開 ＝「🚀 從 CVC 到課本單字」一條路 7 站，每一站一排大按鈕；點一下 ＝ 馬上播（不經過說明卡）；〔▶ 連播〕＝ 這一站一部接一部。
 * 播放時上面一條：〔🚀 回一條路〕〔◀ 上一個〕第幾站〔下一個 ▶〕〔▶▶ 連播〕。原本 35 段＋目次都在（〔📑 全部 35 段〕）。
 * 改內容只改 RDS（k ＝ _map.js SC 的 k；w ＝ CHAIN 的課本字）➜ node phonics/_map_build.js。量測 node phonics/_verify_road.js（舊的量測開 __PHFAST ＝ 直接看原本 35 段）。 */
const RDS=[
 ['拼音的秘密','跟注音一樣',[['hh','🙂❤🦶','頭、心、腳'],['sec1','ㄅ＋ㄚ','注音：子＋母'],['cv0','🔵🔴','子音、母音'],['sec2','b＋e','子＋母'],['sec3','b＋a＋t','子＋母＋子']]],
 ['三個字母的字','會唸，也會拼',[['ab','b　a','字母的聲音'],['zy','👂','拆開、合起來'],['cvc','map','看字讀音'],['seg','cup','聽音拼字'],['chg','cat ➜ cut','換一個字母']]],
 ['兩個字母，一個聲音','thin　short',[['d_sh','sh','ship'],['d_th','th','thin'],['d_dh','th','this'],['d_ch','ch','chin'],['d_ng','ng','ring'],['d_wh','wh','whip'],['d_ck','ck','duck'],['d_ph','ph','phone'],['tin','t ➜ th','tin ➜ thin']]],
 ['子音一個一個加','strong',[['bl1','blast','bat ➜ blast'],['bl2','strong','song ➜ strong'],['fin','tent','ten ➜ tent']]],
 ['母音會變','bird　tall',[['rr','bird','母音＋r'],['all','tall','ball ➜ tall'],['oo','room','兩個 o'],['mag','cape','最後的 e'],['team','rain','兩個母音'],['many1','a','4 種聲音'],['many2','ㄟ','3 種拼法']]],
 ['長的字，切成兩塊','bathroom',[['syl','bath＋room','兩個音節'],['baby','ba＋by','兩個音節']]]],
RDW={3:[['sad','😢','難過的'],['not','🚫','不是'],['yes','✅','是的'],['he','👦','他'],['she','👧','她'],['no','❌','不'],['thin','svg:thin','瘦的'],['tall','svg:tall','高的'],['short','svg:short','矮的'],['strong','💪','強壯的'],['happy','😄','快樂的'],['angry','😠','生氣的'],['tired','🥱','疲累的']],
 4:[['cat','🐱','貓'],['dog','🐶','狗'],['fish','🐟','魚'],['bird','🐦','鳥'],['rabbit','🐰','兔子'],['turtle','🐢','烏龜'],['bedroom','🛏️','臥室'],['bathroom','🛁','浴室'],['kitchen','🍳','廚房'],['dining room','🍽️','飯廳'],['living room','🛋️','客廳'],['where','svg:where','在哪裡']]};
/* 一條路的順序：[站, 種類, 代號, 名字] */
const RDL=[];RDS.forEach((s,n)=>s[2].forEach(x=>RDL.push([n+1,'k',x[0],x[1]])));[3,4].forEach(g=>RDW[g].forEach(x=>RDL.push([7,'w',x[0],x[0],g])));
let RDK=-1,RDT=0,RDG=LS.g('rdg',3);const RDCH=SC.filter(x=>x.k!=='chain').length,rdCut=()=>{if(SC.length>RDCH)SC.length=RDCH;if(SCI>=RDCH)SCI=0};
function rdDraw(){let o=$('#road');if(!o){o=H('div','');o.id='road';$('#s_ani').insertBefore(o,$('#s_ani').firstChild)}
 const sn=LS.g('rdsn',[]),bt=(n,cls,a,b,ok)=>'<button class="rdb '+cls+(ok?' ok':'')+'" data-rd="'+n+'"><b>'+a+'</b><small>'+b+'</small></button>';let n=0;
 o.innerHTML='<div class="rdh"><h2>🚀 從 CVC 到課本單字</h2><span>點一下，馬上播</span><a class="rd3" href="go.html#secret">🤖 第一次上課：先看 3D 動畫「拼音的秘密」</a></div><div class="rds">'+RDS.map((s,i)=>{const h='<div class="rdst s'+(i+1)+'"><div class="rdt"><i>'+(i+1)+'</i><b>'+s[0]+'</b><em>'+s[1]+'</em><button class="rdr" data-rdrun="'+n+'">▶ 連播</button></div><div class="rdbs">'+s[2].map(x=>bt(n++,'',x[1],x[2],sn.indexOf(x[0])>=0)).join('')+'</div></div>';return h}).join('')+
  '<div class="rdst s7"><div class="rdt"><i>7</i><b>課本單字</b><em>從你會的，一步一步變成課本單字</em><button data-rdg="3" class="rdgb'+(RDG===3?' on':'')+'">三年級</button><button data-rdg="4" class="rdgb'+(RDG===4?' on':'')+'">四年級</button></div><div class="rdbs">'+[3,4].map(g=>RDW[g].map(x=>{const k=n++;return g===RDG?bt(k,'w',x[1]+' '+x[0],x[2],sn.indexOf(x[0])>=0):''}).join('')).join('')+'</div></div>'+
  '<div class="rdst s8"><div class="rdt"><i>🎮</i><b>會了！來玩</b><em>3D 機甲</em></div><div class="rdbs"><a class="rdb g" href="go.html#lab"><b>🤖 結構基礎</b><small>子＋母＋子</small></a><a class="rdb g" href="go.html#lab2"><b>🤖🤖 結構進階</b><small>bed＋room</small></a><a class="rdb g" href="go.html#g3"><b>🏁 三年級</b><small>25 題闖關</small></a><a class="rdb g" href="go.html#g4"><b>🏁 四年級</b><small>25 題闖關</small></a></div></div></div>'+
  '<div class="rdf"><button id="rdOld">📑 全部 '+RDCH+' 段</button></div>';
 $('#rdOld').onclick=()=>{rdOff();rdCut();scCard(SCI);idxDraw()}}
function rdOff(){RDK=-1;RDT++;const s=$('#s_ani');s.classList.remove('road','rdp')}
function rdShow(){rdCut();TOK++;PAUSED=false;AU.pause();rdDraw();const s=$('#s_ani');s.classList.remove('rdp');s.classList.add('road');RDK=-1;RDT++;$('#scIdx').hidden=true;scrollTo(0,0)}
/* 馬上播第 n 個；auto ＝ 連播 */
async function rdGo(n,auto){const L=RDL[n];if(!L)return rdShow();const s=$('#s_ani');s.classList.remove('road');s.classList.add('rdp');$('#game').hidden=true;$('#scIdx').hidden=true;RDK=n;const my=++RDT;let i;
 if(L[1]==='w'){i=RDCH;SC[i]=chainScene(L[2])}else i=SC.findIndex(x=>x.k===L[2]);
 const sn=LS.g('rdsn',[]);if(sn.indexOf(L[2])<0){sn.push(L[2]);LS.s('rdsn',sn)}
 let b=$('#rdbar');if(!b){b=H('div','');b.id='rdbar';s.insertBefore(b,s.firstChild)}
 const S7=L[0]===7,M=RDL.filter(x=>x[0]===L[0]&&x[4]===L[4]),j=M.indexOf(L);
 b.innerHTML='<button id="rdBk" class="gold">🚀 回一條路</button><button id="rdPv"'+(n?'':' disabled')+'>◀ 上一個</button><span class="rdn"><i>'+L[0]+'</i>'+(S7?(L[4]===3?'三年級':'四年級')+'課本單字':RDS[L[0]-1][0])+'　<b>'+(j+1)+'／'+M.length+'</b></span><button id="rdNx"'+(n<RDL.length-1?'':' disabled')+'>下一個 ▶</button><button id="rdAu" class="'+(auto?'on':'')+'">'+(auto?'⏹ 停止連播':'▶▶ 連播')+'</button>';
 $('#rdBk').onclick=rdShow;$('#rdPv').onclick=()=>rdGo(n-1);$('#rdNx').onclick=()=>rdGo(n+1);$('#rdAu').onclick=()=>{if(auto){auto=0;$('#rdAu').textContent='▶▶ 連播';$('#rdAu').classList.remove('on');RDK=n;s.dataset.au=''}else rdGo(n,1)};s.dataset.au=auto?'1':'';
 scrollTo(0,0);const p=scPlay(i,'step'),t=TOK;await p;if(RDT!==my)return;/* 子音母音那一段（cv）最後會自己多唸一次 cat ＝ TOK 多 1 */const u=TOK;$('#rdNx').classList.add('pulse');
 if(u-t<=(SC[i].cv?1:0)&&s.dataset.au==='1'&&n<RDL.length-1&&RDL[n+1][0]===L[0]&&RDL[n+1][4]===L[4]){await wait(2000);if(TOK===u&&RDT===my&&s.dataset.au==='1')rdGo(n+1,1)}}
document.addEventListener('click',e=>{const q=x=>e.target.closest&&e.target.closest(x),s=$('#s_ani');
 if(s.classList.contains('rdp')){const n=q('[data-next],#aNext'),p=!n&&q('[data-prev],#aPrev');if(n||p){e.stopPropagation();e.preventDefault();rdGo(RDK+(n?1:-1));return}if(q('[data-sc]'))rdOff()}
 const g=q('[data-rdg]');if(g){RDG=+g.dataset.rdg;LS.s('rdg',RDG);rdDraw();return}
 const r=q('[data-rdrun]');if(r){rdGo(+r.dataset.rdrun,1);return}const b=q('[data-rd]');if(b){rdGo(+b.dataset.rd);return}
 if(q('#tabs button[data-tab="ani"]'))rdShow()},true);
$$('#tabs button[data-tab="ani"]').forEach(b=>b.onclick=()=>{tab('ani');rdShow()});
if(TAB==='ani'&&!(SC[SCI]&&SC[SCI].k==='chain')&&!/[?&](play|live)=/.test(location.search)&&(!FAST||window.__ROAD))rdShow();
