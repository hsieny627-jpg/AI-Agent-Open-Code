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
/* ══ 2026-12-27 第一百五十次 老師訊息 100 第 2 點 ══
 * (1) 唸完整個字 ➜ 這個字的秒懂圖案＋中文意思（pcShow：動畫最後一格；圖 ＝ 網站原本的課本圖、真的照片）
 * (2)〔🎬 一步一步｜⚡ 快速複習〕切換：每個字母的聲音唸一次 ➜ 拼讀整個字 ➜ 圖案＋中文（聲音檔是原本的速度，**不加快**，只把中間的空檔變短；每個聲音至少留 0.62 秒）*/
const RDPIC={sad:'art:sadB',happy:'art:happyG',angry:'art:angryB',tired:'art:tiredG',thin:'art:thinB',tall:'art:tallB',short:'art:shortB',strong:'art:strongG',he:'<b>👉</b>👦',she:'<b>👉</b>👧',yes:'✅',no:'❌',not:'🚫',
 cat:'ph:cat',dog:'ph:dog',fish:'ph:fish',bird:'ph:bird',rabbit:'ph:rabbit',turtle:'ph:turtle',bedroom:'ph:bedroom',bathroom:'ph:bathroom',kitchen:'ph:kitchen','dining room':'ph:dining','living room':'ph:living',dining:'ph:dining',living:'ph:living',room:'🏠',where:'svg:where'},
 RDZH={room:'房間',dining:'用餐的',living:'生活的'};[3,4].forEach(g=>RDW[g].forEach(x=>{RDZH[x[0]]=x[2]}));
let RDQ=LS.g('rdq',0);
function pcParts(w){const C=CHAIN[w],m=/^(dining|living) room$/.exec(w),sp=C[C.length-1][0];return m?{sp:[sp,'r.oo.m'],au:'bk_'+m[1]+'_room'}:{sp:[sp],au:C[C.length-1][1]}}
function pcHTML(w,quick){const P=RDPIC[w]||'',T=pcParts(w),pic=P.indexOf('ph:')===0?'<img src="pic/'+P.slice(3)+'.jpg" alt="">':/^<(rect|g|path)/.test(P)?'<svg class="scv" viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">'+P+'</svg>':'<span class="em'+(P.indexOf('<svg')===0?' sv':'')+(/👉/.test(P)?' two':'')+'">'+P+'</span>';
 return '<div class="wpc'+(quick?' q':'')+'" data-w="'+w+'"><div class="pf"><div class="pfi"><div class="pff">？</div><div class="pfb">'+pic+'</div></div></div><div class="pr"><div class="pwf"><div class="wrow">'+T.sp.map(s=>wordHTML(s,{dots:quick?0:1})).join('<span class="wsp"></span>')+'</div></div><div class="pz">'+(RDZH[w]||'')+'</div></div><div class="pcb"><button data-pc="say">🔊 再聽一次</button>'+(quick?'<button data-pc="re">🔁 再看一次</button>':'<button data-pc="rows">👀 看剛剛的步驟</button>')+'</div></div>'}
/* 字太長 ➜ 自動縮小，一行放得下 */
function pcFit(root){const f=qs(root,'.wpc .pwf'),w=f&&qs(f,'.wrow');if(!w)return;w.style.transform='';w.style.marginBottom='';const k=Math.min(1,(f.clientWidth-40)/w.scrollWidth);if(k<1){w.style.transform='scale('+k.toFixed(3)+')';w.style.marginBottom=-(w.offsetHeight*(1-k)).toFixed(0)+'px'}}
/* 一步一步的動畫演完 ➜ 換成圖案卡（按〔👀 看剛剛的步驟〕可以回去看）*/
async function pcShow(w,root,me,now){if(!RDZH[w])return true;const rows=qs(root,'.rows');if(!rows)return true;if(!now){await wait(650);if(me!==TOK)return false}rows.classList.add('pcoff');rows.insertAdjacentHTML('afterend',pcHTML(w));root.classList.add('haspc');pcFit(root);mnTop(0);await wait(now?0:380);if(!now&&me!==TOK)return false;qs(root,'.wpc').classList.add('show');if(now)return true;await pcSay(w,root,me);return me===TOK}
/* 2026-12-27 老師訊息 112：圖和中文出來以後，再唸一次整個字；唸的時候字稍微放大、發亮，字的外框也發亮（一步一步、快速複習都一樣）*/
async function pcSay(w,root,me){await wait(850);if(me!==TOK)return;await sayWhole(qs(root,'.wpc .wrow'),pcParts(w).au,me);if(me===TOK)await wait(450)}
/* ⚡ 快速複習一個字 */
async function sayQ(f,t){if(t!==TOK)return;while(PAUSED&&t===TOK)await wait(100);if(t!==TOK)return;await say(f);await wait(150)}
async function qkPlay(w){const root=$('#stage'),me=++TOK,T=pcParts(w);PAUSED=false;if($('#aPause'))$('#aPause').textContent='⏸️ 暫停';root.className='pnl qk haspc';root.innerHTML=pcHTML(w,1);pcFit(root);const row=qs(root,'.wpc .wrow'),cks=qsa(row,'.ck');let k=0;await wait(500);
 for(const s of T.sp)for(const B of parse(s))for(const b of B)for(const c of b.ch){const el=cks[k++],a=c.au||auOf(c.t,b.coda);if(!el)continue;if(!a||c.sil||b.type==='g'){el.classList.add('seen');continue}if(me!==TOK)return;
  el.classList.add('seen','on');qsa(el,'.dt i').forEach(d=>d.classList.add('on'));const t0=Date.now();await sayQ(a,me);const left=620-(Date.now()-t0);if(left>0&&!FAST)await wait(left);el.classList.remove('on')}
 if(me!==TOK)return;cks.forEach(e=>e.classList.add('seen'));await wait(260);await sayWhole(row,T.au,me);if(me!==TOK)return;await wait(120);qs(root,'.wpc').classList.add('show');await pcSay(w,root,me)}
/* 一條路的順序：[站, 種類, 代號, 名字] */
const RDL=[];VWG.forEach((g,i)=>g[2].forEach(x=>RDL.push([0,'v',x[0],x[1],i+1])));   /* ⭐ 母音站（_map_vow.js）排最前面 */RDS.forEach((s,n)=>s[2].forEach(x=>RDL.push([n+1,'k',x[0],x[1]])));[3,4].forEach(g=>RDW[g].forEach(x=>RDL.push([7,'w',x[0],x[0],g])));
let RDK=-1,RDT=0,RDG=LS.g('rdg',3);const RDCH=SC.filter(x=>x.k!=='chain').length,rdCut=()=>{if(SC.length>RDCH)SC.length=RDCH;if(SCI>=RDCH)SCI=0};
function rdDraw(){let o=$('#road');if(!o){o=H('div','');o.id='road';$('#s_ani').insertBefore(o,$('#s_ani').firstChild)}
 const sn=LS.g('rdsn',[]),bt=(n,cls,a,b,ok)=>'<button class="rdb '+cls+(ok?' ok':'')+'" data-rd="'+n+'"><b>'+a+'</b><small>'+b+'</small></button>';let n=0;
 o.innerHTML='<div class="rdh"><h2>🚀 從 CVC 到課本單字</h2><span>點一下，馬上播</span><a class="rd3" href="go.html#secret">🤖 第一次上課：先看 3D 動畫「拼音的秘密」</a></div>'+vwHome(()=>n++,sn)+'<div class="rds">'+RDS.map((s,i)=>{const h='<div class="rdst s'+(i+1)+'"><div class="rdt"><i>'+(i+1)+'</i><b>'+s[0]+'</b><em>'+s[1]+'</em><button class="rdr" data-rdrun="'+n+'">▶ 連播</button></div><div class="rdbs">'+s[2].map(x=>bt(n++,'',x[1],x[2],sn.indexOf(x[0])>=0)).join('')+'</div></div>';return h}).join('')+
  '<div class="rdst s7"><div class="rdt"><i>7</i><b>課本單字</b><button data-rdg="3" class="rdgb'+(RDG===3?' on':'')+'">三年級</button><button data-rdg="4" class="rdgb'+(RDG===4?' on':'')+'">四年級</button>'+qkSeg()+'<button class="rdr" data-rdrun="'+RDL.findIndex(x=>x[0]===7&&x[4]===RDG)+'">▶ 連播</button></div><div class="rdbs">'+[3,4].map(g=>RDW[g].map(x=>{const k=n++;return g===RDG?bt(k,'w'+(RDQ?' qk':''),x[1]+' '+x[0],x[2],sn.indexOf(x[0])>=0):''}).join('')).join('')+'</div></div>'+
  '<div class="rdst s8"><div class="rdt"><i>🎮</i><b>會了！來玩</b><em>3D 機甲</em></div><div class="rdbs"><a class="rdb g" href="go.html#lab"><b>🤖 結構基礎</b><small>子＋母＋子</small></a><a class="rdb g" href="go.html#lab2"><b>🤖🤖 結構進階</b><small>bed＋room</small></a><a class="rdb g" href="go.html#g3"><b>🏁 三年級</b><small>25 題闖關</small></a><a class="rdb g" href="go.html#g4"><b>🏁 四年級</b><small>25 題闖關</small></a></div></div></div>'+
  '<div class="rdf"><button id="rdOld">📑 全部 '+RDCH+' 段</button><small class="rdcr">📷 貓的照片：zaimoku_woodpile（CC BY 2.0，creativecommons.org/licenses/by/2.0）；其他照片：Pexels。<br>⭐ 母音聲音的先後順序，參考蕭文乾博士「臺灣雙語注音符號表」。</small></div>';
 $('#rdOld').onclick=()=>{rdOff();rdCut();scCard(SCI);idxDraw()}}
function qkSeg(){return '<span class="rdsg"><button data-rdq="0" class="'+(RDQ?'':'on')+'">🎬 一步一步</button><button data-rdq="1" class="'+(RDQ?'on':'')+'">⏩ 快速複習</button></span>'}
function rdOff(){RDK=-1;RDT++;const s=$('#s_ani');s.classList.remove('road','rdp','qkon','vwon');document.body.classList.remove('rdpon')}
/* 會捲動的是 main，不是整個網頁（2026-12-27 抓到：以前從最下面的第 7 站點一個字，畫面不會回到最上面）；回一條路 ➜ 回到剛剛看的那個地方 */
let RDSC=0;const mnTop=y=>{const m=$('main');if(m)m.scrollTop=y||0};
function rdShow(){rdCut();TOK++;PAUSED=false;AU.pause();rdDraw();const s=$('#s_ani');s.classList.remove('rdp','qkon','vwon');document.body.classList.remove('rdpon');s.classList.add('road');RDK=-1;RDT++;$('#scIdx').hidden=true;mnTop(RDSC)}
/* 馬上播第 n 個；auto ＝ 連播 */
async function rdGo(n,auto,pg){const L=RDL[n];if(!L)return rdShow();const s=$('#s_ani');if(s.classList.contains('road'))RDSC=$('main').scrollTop;s.classList.remove('road');s.classList.add('rdp');document.body.classList.add('rdpon');$('#game').hidden=true;$('#scIdx').hidden=true;RDK=n;const my=++RDT,VW=L[1]==='v';let i;
 if(VW)i=-1;else if(L[1]==='w'){i=RDCH;SC[i]=chainScene(L[2])}else i=SC.findIndex(x=>x.k===L[2]);
 const sn=LS.g('rdsn',[]);if(sn.indexOf(L[2])<0){sn.push(L[2]);LS.s('rdsn',sn)}
 let b=$('#rdbar');if(!b){b=H('div','');b.id='rdbar';s.insertBefore(b,s.firstChild)}
 const S7=L[0]===7,M=RDL.filter(x=>x[0]===L[0]&&x[4]===L[4]),j=M.indexOf(L),PN=VW?vwPages(L[2],pg==null).length:0,P1=VW?Math.max(0,Math.min(PN-1,pg===-1?PN-1:pg||0)):0;
 b.innerHTML='<button id="rdBk" class="gold">🚀 回一條路</button><button id="rdPv"'+(n||P1?'':' disabled')+'>◀ 上一'+(VW?'頁':'個')+'</button><span class="rdn"><i>'+(VW?'⭐':L[0])+'</i>'+(VW?vwNm(L):(S7?(L[4]===3?'三年級':'四年級')+'課本單字':RDS[L[0]-1][0]))+'　<b>'+(VW?'第 '+(P1+1)+'／'+PN+' 頁':(j+1)+'／'+M.length)+'</b></span><button id="rdNx"'+(n<RDL.length-1?'':' disabled')+'>下一'+(VW?'頁':'個')+' ▶</button>'+(VW?'':'<button id="rdAu" class="'+(auto?'on':'')+'">'+(auto?'⏹ 停止連播':'▶▶ 連播')+'</button>')+(S7?qkSeg():'');
 $('#rdBk').onclick=rdShow;$('#rdPv').onclick=()=>VW?vwNx(-1):rdGo(n-1);$('#rdNx').onclick=()=>VW?vwNx(1):rdGo(n+1);if($('#rdAu'))$('#rdAu').onclick=()=>{if(auto){auto=0;$('#rdAu').textContent='▶▶ 連播';$('#rdAu').classList.remove('on');RDK=n;s.dataset.au=''}else rdGo(n,1,VW?VWP:undefined)};s.dataset.au=auto?(auto===2?'2':'1'):'';
 mnTop(0);const QK=S7&&RDQ;s.classList.toggle('qkon',!!QK);s.classList.toggle('vwon',VW);if(!VW)VQK=0;$('#aQk').classList.toggle('on',!!VQK);$('#aQk').textContent=VQK?'⚡ 快速複習中（按一下停）':'⚡ 快速複習';const p=VW?vwPlay(L[2],P1):QK?qkPlay(L[2]):scPlay(i,'step'),t=TOK;await p;if(RDT!==my)return;/* 子音母音那一段（cv）最後會自己多唸一次 cat ＝ TOK 多 1 */const u=TOK;$('#rdNx').classList.add('pulse');const A2=s.dataset.au==='2';if(VW&&VQK){if(P1<PN-1){await wait(1500);while(PAUSED&&TOK===u)await wait(100);if(TOK===u&&RDT===my&&VQK)rdGo(n,0,P1+1)}else{const c=qs($('#stage'),'.vwc');if(c)c.innerHTML='🎉 複習完了！再看一次 ➜ 按〔⚡ 快速複習〕'}return}if(VW&&P1<PN-1){if(s.dataset.au){await wait(1500);if(TOK===u&&RDT===my&&s.dataset.au)rdGo(n,A2?2:1,P1+1)}return}
 if(u-t<=(i>=0&&SC[i].cv?1:0)&&(s.dataset.au==='1'||A2)&&n<RDL.length-1&&RDL[n+1][0]===L[0]&&(A2||RDL[n+1][4]===L[4])){await wait(QK?1500:2000);if(TOK===u&&RDT===my&&s.dataset.au)rdGo(n+1,A2?2:1)}}
document.addEventListener('click',e=>{const q=x=>e.target.closest&&e.target.closest(x),s=$('#s_ani');
 if(s.classList.contains('rdp')){const n=q('[data-next],#aNext'),p=!n&&q('[data-prev],#aPrev');if(n||p){e.stopPropagation();e.preventDefault();if(s.classList.contains('vwon'))vwNx(n?1:-1);else rdGo(RDK+(n?1:-1));return}if(q('[data-sc]'))rdOff()}
 const pc=q('[data-pc]');if(pc){e.stopPropagation();const root=pc.closest('.pnl'),w=pc.closest('.wpc').dataset.w,k=pc.dataset.pc;if(k==='say'){sayWhole(qs(root,'.wpc .wrow'),pcParts(w).au,++TOK)}else if(k==='re'){if(RDK>=0)rdGo(RDK);else qkPlay(w)}else{const rw=qs(root,'.rows'),on=rw.classList.toggle('pcoff');qs(root,'.wpc').classList.toggle('sm',!on);pc.textContent=on?'👀 看剛剛的步驟':'🖼 看圖案和中文'}return}
 const qk=q('[data-rdq]');if(qk){e.stopPropagation();RDQ=+qk.dataset.rdq;LS.s('rdq',RDQ);if(s.classList.contains('rdp')&&RDK>=0)rdGo(RDK,s.dataset.au==='1');else rdDraw();return}
 if(s.classList.contains('rdp')&&(s.classList.contains('qkon')||s.classList.contains('vwon'))&&q('#aAgain')){e.stopPropagation();e.preventDefault();rdGo(RDK,0,s.classList.contains('vwon')?VWP:undefined);return}
 if(q('#aQk')){e.stopPropagation();const n=vwPages(RDL[RDK][2]).length;if(VQK&&!$('#stage').classList.contains('done')||VQK&&VWP<n-1){VQK=0;rdGo(RDK,0,VWP)}else{VQK=1;rdGo(RDK,0,VWP>=n-1?0:VWP)}return}
 const g=q('[data-rdg]');if(g){RDG=+g.dataset.rdg;LS.s('rdg',RDG);rdDraw();return}
 const r=q('[data-rdrun]');if(r){rdGo(+r.dataset.rdrun,r.dataset.all?2:1);return}const b=q('[data-rd]');if(b){rdGo(+b.dataset.rd);return}
 if(q('#tabs button[data-tab="ani"]'))rdShow()},true);
$$('#tabs button[data-tab="ani"]').forEach(b=>b.onclick=()=>{tab('ani');rdShow()});
if(TAB==='ani'&&!(SC[SCI]&&SC[SCI].k==='chain')&&!/[?&](play|live)=/.test(location.search)&&(!FAST||window.__ROAD))rdShow();
addEventListener('resize',()=>{const r=$('#stage');if(r&&qs(r,'.wpc'))pcFit(r)});
/* 量測、拍照用 */
window.PHV={RDL,rdGo,rdShow,vwNx,vwBig,VWA,VF,VWM,VWG,pages:(k,f)=>vwPages(k,f),pg:()=>VWP,ask:()=>!!VWGO,slow:v=>{SLOW=v},rdk:()=>RDK,quick:v=>{VQK=v?1:0},isQ:()=>VQK};
