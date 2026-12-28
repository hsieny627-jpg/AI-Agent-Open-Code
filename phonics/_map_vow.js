/* phonics/_map_vow.js — ⭐ 母音站（2026-12-27 第一百五十次；老師訊息 100、106～110）：首頁最上面那一大塊＋18 段秒懂動畫＋25 題闖關
 * 老師的目標（訊息 109）：「幫助學生從母音連接到 CVC，再連接到課本單字，真正秒懂，真正理解，真正樂於活用。」
 * 1 母音（老師簡報：一張臉、字母 ➜ 聲音）➜ 2 三個字母的字（老師簡報：dap nex jik mol huv、bad 的聲音泡泡、用耳朵聽出中間的母音）➜ 3 課本 25 個單字：只看「母音的後面是什麼」
 * ➜ 4 母音家族（ㄝ、一、ㄨ、ㄜ、ㄚ、其他 ＝ 網站原本 44 音的分法，訊息 111；先後跟蕭文乾博士「臺灣雙語注音符號表」、老師「SoR - 44 音 - 母音 教學」簡報一樣，訊息 108、110）：每一家都是 聲音 ➜ 三個字母的字 ➜ 課本單字 ➜ 5 自己會用。
 * 顏色照老師：母音紅、唸名字的母音紅字黃底、不發音灰、子音藍、r 藍；字母 ＝ 藍方框、聲音 ＝ 橘色橢圓、名字 ＝ 黃色方框。一個聲音只唸一次。題庫 _vow_bank.js。
 * 大小單位 --u：把畫面當成一張投影片（橫 100 ✕ 高 52 格、直 60 ✕ 高 78 格），不管哪一種螢幕都放得下。 */
const VWN=VQB.N,VWS=VQB.S,VWL=['a','e','i','o','u'],VWX={stop:1},VWALL=25;
const vwTL='<span class="vwtl">字母</span>',vwTN='<span class="vwtn">名字</span>',vwTS='<span class="vwts">聲音</span>';
/* 沒有方框的小字：顏色照規則（母音紅、名字黃底、不發音灰、子音藍、r 深藍）；hl ＝ 不標顏色，只標要看的那幾個字母 */
function vwTx(spec){return '<span class="vwx">'+parse(spec).map(S=>S.map(b=>b.ch.map(c=>'<b class="'+(c.sil||b.type==='g'?'g':b.type==='c'?(b.rr?'r':'c'):c.nm?'n':'v')+'">'+c.l+'</b>').join('')).join('')).join('')+'</span>'}
function vwPic(w){if(typeof VWNEW!=='undefined'&&VWNEW[w])return '<span class="em">'+VWNEW[w][3]+'</span>';const P=typeof RDPIC!=='undefined'&&RDPIC[w]||'';if(P.indexOf('ph:')===0)return '<img src="pic/'+P.slice(3)+'.jpg" alt="">';if(/^<(rect|g|path)/.test(P))return '<svg class="vwsv" viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">'+P+'</svg>';if(P.indexOf('<svg')===0)return '<span class="em sv">'+P+'</span>';return '<span class="em'+(/👉/.test(P)?' two':'')+'">'+(P||(VQB.W[w]||[])[3]||'')+'</span>'}
function vwZh(w){return (typeof RDZH!=='undefined'&&RDZH[w])||(VQB.W[w]||[])[2]||''}
/* 大小：把 #stage 當成一張投影片 */
function vwFit(){const s=$('#stage');if(!s||!s.classList.contains('vwsl'))return;const m=$('main'),c=qs($('#s_ani'),'.ctl:not(.top)');s.style.height='';const top=s.getBoundingClientRect().top-m.getBoundingClientRect().top+m.scrollTop,lo=innerHeight<=640&&innerWidth>innerHeight,h=Math.max(lo?220:300,m.clientHeight-top-(c?c.offsetHeight+(lo?6:16):70)-(lo?6:12)),w=s.clientWidth-8,pt=innerHeight>innerWidth;
 s.style.height=h+'px';s.classList.toggle('vwpt',pt);const u=pt?Math.min(w/60,(h-10)/78):Math.min(w/100,(h-10)/52);s.style.setProperty('--u',u.toFixed(2)+'px');s.style.setProperty('--uq',(u*(pt?1.15:1.32)).toFixed(2)+'px')}
/* 這一頁的東西比舞台高 ➜ 整頁一起縮小到剛好放得下（標題、下面那一句都不會被蓋到）*/
function vwIn(){const S=$('#stage'),B=qs(S,'.vwb');if(!B)return;B.style.removeProperty('--u');B.style.removeProperty('--uq');B.classList.add('fit');const mx=innerHeight<=640&&innerWidth>innerHeight?1.5:1;/* 矮的畫面（老師的電腦）：還有空的地方 ➜ 放大 */const cs=getComputedStyle(S),u0=parseFloat(cs.getPropertyValue('--u')),q0=parseFloat(cs.getPropertyValue('--uq'));let K=1;
 for(let n=0;n<4;n++){const b=B.getBoundingClientRect();let t=1e9,m=-1e9,l=1e9,r=-1e9;for(const e of qsa(B,'*')){if(e.closest('svg')&&e.tagName!=='svg'||e.closest('.vwbh,.vwbu,.q9m,.k8fx'))continue;const x=e.getBoundingClientRect();if(!x.width||!x.height)continue;t=Math.min(t,x.top);m=Math.max(m,x.bottom);l=Math.min(l,x.left);r=Math.max(r,x.right)}
  const k=Math.min((b.height-4)/(m-t),(b.width-4)/(r-l),mx/K);if(!(k<.995||k>1.03)||K*k<.3)break;K*=k*.99;B.style.setProperty('--u',(u0*K).toFixed(2)+'px');B.style.setProperty('--uq',(q0*K).toFixed(2)+'px')}void B.offsetHeight;B.classList.remove('fit')}
addEventListener('resize',()=>setTimeout(()=>{vwFit();vwIn()},60));
/* ══ 一頁一件事（老師 2026-12-27 訊息 115：「點擊『下一頁』就是到下一頁」「一步一步，有學習順序和次第引導學生思考，先思考，再公布答案」「嚴禁一次同時呈現一大堆龐雜資訊」）
 * 每一段 ＝ 好幾頁（VWA[代號].pg ＝ [一頁一個函式]）。一頁的流程：問 ➜ T.ask（停下來想；按〔👀 看答案〕、點「？」、鍵盤 →／翻頁筆 才公布；連播 ＝ 自己等 3 秒）➜ 公布＋聲音 ➜ 同一顆大按鈕變成〔下一頁 ▶〕。
 * 這一段最後一頁再按 ＝ 下一段的第一頁；第一頁按〔上一頁〕＝ 上一段的最後一頁。 */
let VWP=0,VWGO=null;const VWBAG={},vwAu=()=>!!$('#s_ani').dataset.au;
/* 每一頁三步（老師 2026-12-27 訊息 117）：① 先出現「學習主題＋學習重點」➜ ② 題目，一步一步想 ➜ ③ 最後才公布答案。PG(能力, 重點, 做什麼)；能力 ＝ 老師寫的那幾種 */
const VSK={kn:'📖 認識',lt:'👂 聽辨字母',wd:'👂 聽音辨字',sp:'✏️ 聽音拼字',bl:'🗣️ 拼讀',rd:'👀 看字讀音',zy:'👀 看字拼音',ln:'👂 聽辨聲音',cp:'🤔 比一比'},PG=(k,t,f,q)=>{const g=(B,T,r)=>f(B,T,r);g.k=k;g.t=t;g.q=q;return g};   /* q ＝ ⚡ 快速複習的動畫（_map_vowq.js）*/
let VQK=0;
function vwPages(k,fresh){const V=VWA[k];if(typeof V.pg!=='function')return V.pg;if(fresh||!VWBAG[k])VWBAG[k]=V.pg();return VWBAG[k]}
/* 每一段動畫用的小工具：換一頁（TOK 變了）就停 */
function vwT(me,root){const ck=()=>{if(me!==TOK)throw VWX},T={ck,FA:FAST,async w(ms){await wait(T.q?ms*1.35:ms);ck()},async s(f,gap){ck();while(PAUSED){await wait(100);ck()}await say(f);ck();await wait(gap==null?180:gap);ck()},
  c(h){const c=qs(root,'.vwc');c.innerHTML=h;c.classList.remove('in');void c.offsetWidth;c.classList.add('in')},h(h){qs(root,'.vwh').innerHTML=h},
  /* 想一想：停在這裡，等〔👀 看答案〕；el ＝ 正在問的那一格（點它也可以）*/
  async ask(t,el){ck();if(t!=null&&!T.q)T.c(t);if(FAST||T.q){await wait(1);ck();return}const b=qs(root,'.vwa');b.className='vwa ask';b.innerHTML='👀 看答案';let go=0,left=vwAu()?3200:1e9,last=Date.now();VWGO=()=>{go=1};if(el)el.classList.add('k8q');
   while(!go){await new Promise(r=>setTimeout(r,60));ck();const n=Date.now();if(vwAu()){if(left>1e6)left=3200;if(!PAUSED)left-=(n-last)/SLOW}else left=1e9;last=n;if(left<=0)break}
   VWGO=null;b.className='vwa';if(el)el.classList.remove('k8q')}};return T}
async function vwPlay(k,pg){const V=VWA[k],P=vwPages(k),root=$('#stage'),me=++TOK;VWP=Math.max(0,Math.min(P.length-1,pg||0));VWGO=null;PAUSED=false;if($('#aPause')){$('#aPause').textContent='⏸️ 暫停';$('#aPause').classList.remove('on')}
 root.className='pnl vwsl '+(V.c||'');root.innerHTML='<div class="vwh"><span class="vsk'+(VQK?' q':'')+'">'+(VQK?'⚡ 快速複習':VSK[P[VWP].k])+'</span><b class="vkp">'+P[VWP].t+'</b></div><div class="vwb"></div><div class="vwf"><div class="vwc"></div><button class="vwa" type="button"></button></div>'+(VQK?'':'<div class="vin"><p class="vt">'+V.h+'</p><p class="vk"><i>🎯 學習重點</i><b>'+P[VWP].t+'</b></p></div>');vwFit();
 try{const T=vwT(me,root),vin=qs(root,'.vin');T.q=VQK;if(vin){await T.w(VWP?1500:2100);vin.classList.add('out');await T.w(260);vin.remove()}const pr=(VQK&&P[VWP].q||P[VWP])(qs(root,'.vwb'),T,root);vwIn();await pr;const b=qs(root,'.vwa'),L=VWP===P.length-1;root.classList.add('done');b.className='vwa nx'+(L&&v8go(V.go)?' go':'');b.innerHTML=L&&v8go(V.go)?'🏁 25 題闖關':'下一頁 ▶';if(L){const D=LS.g('vwdn',[]);if(D.indexOf(k)<0){D.push(k);LS.s('vwdn',D)}}return true}catch(e){if(e!==VWX)throw e;return false}}
/* 下一頁（d ＝ 1）、上一頁（d ＝ －1）*/
function vwNx(d){const k=RDL[RDK][2],n=vwPages(k).length,a=+($('#s_ani').dataset.au||0);if(VWP+d>=0&&VWP+d<n)rdGo(RDK,a,VWP+d);else if(d>0)rdGo(RDK+1,a);else if(RDK>0)rdGo(RDK-1,a,-1)}
/* 大按鈕：正在問 ➜ 看答案；這一頁演完了 ➜ 下一頁（複習站最後一頁 ＝ 去闖關）*/
function vwBig(){const r=$('#stage');if(VWGO){VWGO();return}if(!r.classList.contains('done'))return;const V=VWA[RDL[RDK][2]];if(V&&v8go(V.go)&&VWP===vwPages(RDL[RDK][2]).length-1)vqStart(V.go);else vwNx(1)}
const vwOn=()=>{const s=$('#s_ani');return s.classList.contains('rdp')&&s.classList.contains('vwon')&&!s.hidden&&$('#game').hidden};
addEventListener('keydown',e=>{if(!vwOn()||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;const k=e.key;if(k==='ArrowRight'||k==='PageDown'||k===' '){e.preventDefault();vwBig()}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();vwNx(-1)}});
/* 點一下 ＝ 聽（正在問的那一格 ＝ 看答案；還蓋著的不會唸）*/
document.addEventListener('click',e=>{const r=$('#stage');if(!r||!r.classList.contains('vwsl')||!e.target.closest)return;const q=x=>e.target.closest(x);if(!r.contains(e.target))return;if(q('.vwa')){vwBig();return}if(VWGO&&q('.k8q')){VWGO();return}if(!VWGO&&!r.classList.contains('done'))return;
 const d=q('[data-au]');if(!d||d.closest('.k8c:not(.r)')||d.classList.contains('hid0'))return;d.classList.add('hot');say(d.dataset.au).then(()=>d.classList.remove('hot'))});
/* ══ 1 母音 ══ */
const VWFACE={a:['M150 130C140 105 95 105 92 145C90 185 140 190 150 150','M150 118L150 172C150 186 158 188 166 182'],e:['M250 148L312 148C312 108 252 104 250 148C250 192 300 194 314 172'],i:['M206 178L206 236','M206 150L206 151'],o:['M206 262C170 262 160 312 206 314C252 312 242 262 206 262'],u:['M60 120C60 250 90 370 206 372C320 370 340 250 350 120L352 330C356 350 370 356 384 350']};
async function vwFace(B,T){B.innerHTML='<div class="vwfc"><svg viewBox="28 84 372 306">'+VWL.map(l=>VWFACE[l].map(d=>'<path data-l="'+l+'" d="'+d+'"/>').join('')).join('')+'</svg></div><div class="vwf5"><div class="vwfr">'+VWL.map(l=>'<b data-l="'+l+'" data-au="s_'+VWN[l]+'">'+l+'</b>').join('')+'</div></div>';
 const P=qsa(B,'path');P.forEach(p=>{const n=Math.ceil(p.getTotalLength())+4;p.dataset.n=n;p.style.strokeDasharray=n;p.style.strokeDashoffset=n});await T.w(300);T.c('母音字母只有 5 個，剛好是一張臉');await T.w(700);
 const nm={a:'左邊的眼睛',e:'右邊的眼睛',i:'鼻子',o:'嘴巴',u:'臉'};
 for(const l of VWL){T.c('<b class="v">'+l+'</b> ＝ '+nm[l]);for(const p of P.filter(p=>p.dataset.l===l)){const n=+p.dataset.n,ms=T.FA?1:Math.min(1500,Math.max(160,n*2.6))*SLOW;p.style.transition='stroke-dashoffset '+ms+'ms linear';p.style.strokeDashoffset='0';await T.w(ms/SLOW+60)}const b=qs(B,'.vwfr b[data-l="'+l+'"]');b.classList.add('on','hot');await T.s('s_'+VWN[l],260);b.classList.remove('hot')}
 T.c('記住這張臉，就記住 5 個母音字母')}
async function vwDog(B,T){B.innerHTML='<div class="vwdog"><div class="pf"><img src="pic/dog.jpg" alt=""></div><div class="dl"><p>'+vwTN+'<b>狗　dog</b></p><p>'+vwTS+'<b>汪汪！</b></p></div></div>';const D=qsa(B,'.dl p');await T.w(300);T.c('狗有「名字」');D[0].classList.add('on');await T.s('bk_dog',500);await T.ask('狗的「聲音」是什麼？');D[1].classList.add('on');T.c('狗有名字，也有聲音。母音字母也一樣');await T.w(300)}
const vwTB=on=>'<div class="vwtb"><div class="hd"><span>'+vwTL+'</span><span>'+vwTN+'</span><span>'+vwTS+'</span></div>'+VWL.map(l=>'<div class="rw5'+(on?' l n s q':'')+'" data-l="'+l+'"><span class="lt"><b>'+l+'</b></span><span class="nm" data-au="s_'+VWN[l]+'">'+tileHTML(VWN[l])+'</span><span class="sd" data-au="s_'+VWS[l]+'">'+tileHTML(VWS[l])+'<em>？</em></span></div>').join('')+'</div>';
async function vwName(B,T){B.innerHTML=vwTB();const R=qsa(B,'.rw5');for(let i=0;i<5;i++){const r=R[i],l=VWL[i];r.classList.add('l');await T.w(i?200:500);T.c('<b class="v">'+l+'</b> 的'+vwTN);r.classList.add('n','hn');await T.s('s_'+VWN[l],160);r.classList.remove('hn');T.c('<b class="v">'+l+'</b> 的'+vwTS);r.classList.add('s','hs');await T.s('s_'+VWS[l],320);r.classList.remove('hs')}T.c('唸單字，最常用的是「聲音」')}
async function vwName2(B,T){B.innerHTML=vwTB(1);const R=qsa(B,'.rw5');await T.w(300);for(let i=0;i<5;i++){const r=R[i],l=VWL[i];r.classList.add('ask');await T.ask('<b class="v">'+l+'</b> 的'+vwTS+'是什麼？',qs(r,'.sd'));r.classList.remove('q','ask');r.classList.add('hs');await T.s('s_'+VWS[l],200);r.classList.remove('hs')}T.c('5 個母音字母的聲音，都會了！')}
/* ══ 2 三個字母的字 ══ */
const VWP3=[['d','a','p','d-ae-p'],['n','e','x','n-eh-ks'],['j','i','k','j-ih-k'],['m','o','l','m-aa-l'],['h','u','v','h-uh-v']];
const vwP3=c=>'<div class="vwp3">'+VWP3.map((x,i)=>'<div class="p3 in'+(c||'')+'" data-i="'+i+'" data-au="'+x[3]+'"><i>'+(i+1)+'.</i><span class="w3"><b class="c">'+x[0]+'</b><b class="v">'+x[1]+'</b><b class="c">'+x[2]+'</b></span><span class="ar">➜</span><span class="an"><b>'+x[1]+'</b><u>＝</u><span class="bk">'+tileHTML(VWS[x[1]])+'</span></span></div>').join('')+'</div>';
async function vwMid(B,T){B.innerHTML=vwP3();const R=qsa(B,'.p3');await T.w(300);for(let i=0;i<5;i++){const x=VWP3[i],r=R[i];r.classList.add('ask');await T.ask('中間的 <b class="v">'+x[1]+'</b>，是什麼聲音？',r);r.classList.add('ok');r.classList.remove('ask');await T.s('s_'+VWS[x[1]],220)}T.c('後面有子音 ➜ 中間的母音唸「聲音」')}
async function vwMid2(B,T){B.innerHTML=vwP3(' ok');const R=qsa(B,'.p3');await T.w(300);for(let i=0;i<5;i++){const r=R[i];r.classList.add('ask');await T.ask(i?'這個字，怎麼唸？':'三個聲音合起來，怎麼唸？（練習用的字，沒有意思）',r);r.classList.remove('ask');r.classList.add('all');await T.s(VWP3[i][3],220);r.classList.remove('all')}T.c('沒看過的字，也唸得出來！')}
const VWB3=[['b.a.d','b-ae-d','','不好的','👎'],['c.a.t','bk_cat','cat'],['y.e.s','bk_yes','yes'],['p.i.g','p-ih-g','pig'],['n.o.t','bk_not','not'],['c.u.p','k-uh-p','cup']];
async function vwBub(B,T,k){const x=VWB3[k],L=[];parse(x[0]).forEach(S=>S.forEach(b=>b.ch.forEach(c=>L.push({l:c.l,t:c.t,cd:!!b.coda,v:b.type!=='c'}))));
 B.innerHTML='<div class="vwbd"><div class="vwb3">'+L.map((c,i)=>'<div class="vwl3 '+(c.v?'v':i?'e':'c')+'" data-au="'+auOf(c.t,c.cd)+'"><div class="vwbu">'+tileHTML(c.t,c.cd)+'</div><b>'+c.l+'</b>'+vwTL+'</div>').join('')+'</div><div class="pz3" data-au="'+x[1]+'"><div class="pc">'+(x[2]?vwPic(x[2]):'<span class="em">'+x[4]+'</span>')+'</div><b>'+(x[2]?vwZh(x[2]):x[3])+'</b></div></div>';const E=qsa(B,'.vwl3');await T.w(300);await T.ask('每一個'+vwTL+'，唸什麼'+vwTS+'？');
 for(let i=0;i<L.length;i++){E[i].classList.add('on','hot');await T.s(auOf(L[i].t,L[i].cd),200);E[i].classList.remove('hot')}
 await T.ask('三個聲音合起來，怎麼唸？');const all=n=>{E.forEach(e=>e.classList.toggle('hot',n));qs(B,'.vwb3').classList.toggle('vwgl',n)};all(true);await T.s(x[1],200);all(false);qs(B,'.pz3').classList.add('on');T.c('會唸了！');await T.w(700);all(true);await T.s(x[1],300);all(false)}
/* 👂 只用耳朵：整個字 ➜ 只聽母音 ➜ 是哪一個字母（一頁一個字）*/
async function vwHear(B,T,w,cards){const T0=pcV(w),bx=[];T0.sp.forEach(s=>parse(s).forEach(S=>S.forEach(b=>bx.push(b))));
 B.innerHTML='<div class="vwhr"><div class="hrt"><div class="hre" data-au="'+T0.au+'">👂</div><div class="hrb">'+bx.map((b,i)=>'<div class="hb '+(b.type==='c'?'c':b.type==='g'?'g':'v')+(b.rr?' rr':'')+'" data-i="'+i+'"><b>'+b.ch.map(c=>'<span class="'+(c.nm?'n':c.sil?'g':'')+'">'+c.l+'</span>').join('')+'</b><em>？</em><div class="ht">'+b.ch.map(c=>c.t&&!c.sil?tileHTML(c.t,b.coda):'').join('')+'</div></div>').join('')+'</div><div class="hrp" data-au="'+T0.au+'"><div class="pc">'+vwPic(w)+'</div><b>'+vwZh(w)+'</b></div></div><div class="hrc">'+cards.map(c=>'<span data-c="'+c+'">'+c+'</span>').join('')+'</div></div>';
 const E=qs(B,'.hre'),H=qsa(B,'.hb');T.c('① 先聽整個字');await T.w(400);E.classList.add('on');await T.s(T0.au,250);E.classList.remove('on');
 for(let i=0;i<bx.length;i++){const b=bx[i];if(b.type==='c'||b.type==='g')continue;const rr=bx[i+1]&&bx[i+1].rr,card=rr?b.ch[0].l+'r':b.ch[0].l==='a'&&bx[i+1]&&bx[i+1].ch[0].l==='ll'?'all':b.ch.map(c=>c.l).join(''),tk=rr?({ar:'ar',or:'or'}[card]||'er'):b.ch[0].t,h=[H[i]].concat(rr?[H[i+1]]:[]);
  T.c('② 只聽母音的聲音');await T.w(300);h.forEach(e=>e.classList.add('t','hot'));await T.s('s_'+tk,350);h.forEach(e=>e.classList.add('q'));await T.ask('③ 這個聲音，是哪一個字母？');const cd=qs(B,'.hrc span[data-c="'+card+'"]');if(cd)cd.classList.add('on');h.forEach(e=>{e.classList.remove('q');e.classList.add('ok')});await T.w(700);h.forEach(e=>e.classList.remove('hot'));if(cd)cd.classList.remove('on')}
 H.forEach(e=>e.classList.add('t','ok'));T.c('④ 整個字');const all=n=>{H.forEach(e=>e.classList.toggle('hot',n));qs(B,'.hrb').classList.toggle('vwgl',n)};all(true);await T.s(T0.au,150);all(false);qs(B,'.hrp').classList.add('on');await T.w(550);all(true);await T.s(T0.au,250);all(false);T.c('聽出母音的聲音 ➜ 就知道是哪一個母音字母')}
/* ══ 3 課本 25 個單字：一頁一個字，只看母音的後面 ══
 * V ＝ [[母音是第幾個方框, [後面是哪幾個方框], 後面是什麼], …]；'' ＝ 輕輕唸的，不特別教 */
const VWR={co:['子音','「聲音」'],en:['沒有字母了','「名字」'],me:['最後有 e','「名字」'],vv:['第二個母音','「名字」'],yy:['y 在最後','一'],r:['r','母音和 r 一起唸'],ll:['ll','ㄛ'],ng:['ng','ㄛ'],oo:['兩個 o','ㄨ']},vwSay=t=>/^母音/.test(t)?t:'唸'+(/^「/.test(t)?t:' '+t);
const VWW={sad:[[1,[2],'co']],yes:[[1,[2],'co']],not:[[1,[2],'co']],cat:[[1,[2],'co']],thin:[[1,[2],'co']],fish:[[1,[2],'co']],dog:[[1,[2],'co']],rabbit:[[1,[2],'co'],[3,[4],'co']],kitchen:[[1,[2],'co'],[3,[4],'']],
 he:[[1,[],'en']],she:[[1,[],'en']],no:[[1,[],'en']],happy:[[1,[2],'co'],[3,[],'yy']],angry:[[0,[1],'co'],[3,[],'yy']],cake:[[1,[3],'me']],tired:[[1,[3],'me']],rain:[[1,[1],'vv']],
 car:[[1,[2],'r']],short:[[1,[2],'r']],bird:[[1,[2],'r']],turtle:[[1,[2],'r'],[4,[],'']],where:[[1,[2],'r']],tall:[[1,[2],'ll']],strong:[[1,[2],'ng']],room:[[1,[1],'oo']],bedroom:[[1,[2],'co'],[4,[4],'oo']],bathroom:[[1,[2],'co'],[4,[4],'oo']],'living room':[[1,[2],'co'],[3,[4],'co'],[6,[6],'oo']],'dining room':[[1,[],'en'],[3,[4],'co'],[6,[6],'oo']],
 mop:[[1,[2],'co']],lake:[[1,[3],'me']],corn:[[1,[2],'r']]};
const VWNEW={see:['s.ee!','s-ee','看見','👀'],bede:['b.e!=ee.d.e~','b-ee-d','練習唸的字','🗣️'],bad:['b.a.d','b-ae-d','壞的','👎'],pen:['p.e.n','p-eh-n','原子筆','🖊️'],pan:['p.a.n','p-ae-n','平底鍋','🍳'],mop:['m.o.p','m-aa-p','拖把','🧹'],lake:['l.a!=ai.k.e~','l-ai-k','湖','🏞️'],corn:['c.or.n','k-or-n','玉米','🌽'],hair:['h.air=air','w_c62_hair','頭髮','💇'],hear:['h.ear=ear','w_c62_hear','聽見','👂'],chair:['ch.air=air','x_chair','椅子','🪑']};
function pcV(w){if(CHAIN[w]||/ room$/.test(w)&&CHAIN[w])return pcParts(w);const x=VWNEW[w]||VQB.W[w];return {sp:[x[0]],au:x[1]}}
const vwRR={bird:'er',turtle:'er',short:'or',car:'ar',corn:'or',where:'air',park:'ar',fork:'or',her:'er'};   /* 母音＋r ＝ 一個聲音 */
const vwPz=w=>'<div class="pz4" data-au="'+pcV(w).au+'"><div class="pc">'+(VWNEW[w]?'<span class="em">'+VWNEW[w][3]+'</span>':vwPic(w))+'</div><b>'+(VWNEW[w]?VWNEW[w][2]:vwZh(w))+'</b></div>';
const vwWd=(w,end)=>{const P=pcV(w);return '<div class="vwwd"><div class="vwwb"><div class="wrow vww" data-au="'+P.au+'">'+P.sp.map(s=>wordHTML(s,{dots:0,hideT:1})).join('<span class="wsp"></span>')+(end?'<div class="vwend">沒有了</div>':'')+'</div></div>'+vwPz(w)+'</div>'};
const vwRu=(a,b,c)=>'<span>'+a+'</span><i>➜</i><b class="'+(c||'')+'">'+b+'</b>';
const vwRUL={co:vwRu('母音的後面是<b>子音</b>','唸「聲音」','s'),en:vwRu('母音的後面<b>沒有字母了</b>','唸「名字」','n'),me:vwRu('最後有 <b>e</b>（e 不發音）','常常唸「名字」','n'),vv:vwRu('<b>兩個母音</b>在一起','第一個常常唸「名字」','n'),yy:vwRu('<b>y</b> 在最後，也是母音','唸 一','y'),r:vwRu('母音的後面是 <b>r</b>','母音和 r 一起唸','r'),ll:vwRu('<b>a</b> 和 <b>ll</b> 在一起','唸 ㄛ','t'),ng:vwRu('<b>o</b> 和 <b>ng</b> 在一起','唸 ㄛ','t'),oo:vwRu('<b>兩個 o</b> 在一起','唸 ㄨ','t')};
/* 唸完整個字 ➜ 圖和中文 ➜ 再唸一次整個字（老師訊息 112）*/
async function vwAll(B,T,au,X){qsa(B,'.vwwd .bx').forEach(e=>e.classList.remove('pre'));qsa(B,'.vwwd .tl').forEach(e=>e.classList.remove('hide'));const wh=qs(B,'.vww'),all=n=>{X.forEach(e=>e.classList.toggle('hot',n));wh.classList.toggle('vwgl',n)};all(true);await T.s(au,60);all(false);qs(B,'.pz4').classList.add('on');k8fx(qs(B,'.pz4 .pc'));await T.w(700);all(true);await T.s(au,250);all(false)}
/* 一個課本單字：① 找母音 ② 看後面，唸什麼 ③ 整個字，三次都先想再公布 */
async function vwOne(B,T,w,o){o=o||{};const P=pcV(w),V=VWW[w].filter(v=>v[2]);B.innerHTML='<div class="vwws"><div class="vwru no">'+vwRUL.co+'</div>'+vwWd(w,1)+'</div>';
 const X=qsa(B,'.vwwd .bx'),end=qs(B,'.vwend'),ru=qs(B,'.vwru');X.forEach(b=>{if(b.classList.contains('n')||b.classList.contains('g'))b.classList.add('pre')});{const e2=V.some(v=>v[2]==='en'||v[2]==='yy');if(e2)end.classList.add('on');vwWFit(B);if(e2)end.classList.remove('on')}await T.w(350);
 for(let j=0;j<V.length;j++){const v=V[j],b=X[v[0]],R=VWR[v[2]],bh=v[1].map(i=>X[i]),tl=qsa(b,'.tl:not(.sl0)').concat(v[2]==='r'?qsa(X[v[0]+1],'.tl'):[]),tk=v[2]==='r'?null:(qs(b,'.tl[data-t]')||{dataset:{}}).dataset.t,ls='<b class="v">'+qs(b,'.L').textContent+'</b>';
  if(!j)await T.ask('① 找母音：哪一個字母是母音？');b.classList.add('vq');
  await T.ask(j?'下一個母音 '+ls+'：看後面，唸什麼？':'② '+ls+' 的後面是什麼？唸什麼？',b);
  if(v[2]==='en'||v[2]==='yy')end.classList.add('on');bh.forEach((e,i)=>{e.classList.add('bh');if(i===bh.length-1)e.insertAdjacentHTML('beforeend','<span class="vwbh">'+(v[2]==='vv'?'第二個母音':R[0])+'</span>')});ru.innerHTML=vwRUL[v[2]];ru.classList.remove('no','in');void ru.offsetWidth;ru.classList.add('in');T.c('後面：<b>'+R[0]+'</b> ➜ '+vwSay(R[1]));
  b.classList.remove('pre');if(v[2]==='me'||v[2]==='vv')X.forEach(e=>{if(e.classList.contains('g'))e.classList.remove('pre')});tl.forEach(e=>e.classList.remove('hide'));b.classList.add('hot');if(v[2]==='r')X[v[0]+1].classList.add('hot');
  await T.s(v[2]==='r'?'s_'+(vwRR[w]||'er'):auOf(tk,b.classList.contains('c')),900);b.classList.remove('hot','vq');if(v[2]==='r')X[v[0]+1].classList.remove('hot');bh.forEach(e=>e.classList.remove('bh'));qsa(B,'.vwbh').forEach(e=>e.remove());end.classList.remove('on')}
 await T.ask('③ 整個字，怎麼唸？',qs(B,'.vwwd'));T.c('<b class="k8en">'+w+'</b>');await vwAll(B,T,P.au,X);if(o.e)T.c(o.e)}
function vwWFit(B){const f=qs(B,'.vwwb'),w=f&&qs(f,'.wrow');if(!w)return;w.style.transform='';const k=Math.min(1,(f.clientWidth-4)/w.scrollWidth);if(k<1)w.style.transform='scale('+k.toFixed(3)+')'}
async function vwWin(B,T){B.innerHTML='<div class="vwwin"><h3>🎉 課本 25 個單字，全部會唸了！</h3><div>'+[3,4].map(g=>RDW[g].map(x=>'<span class="r" data-au="'+pcV(x[0]).au+'">'+x[0]+'</span>').join('')).join('')+'</div></div>';const E=qsa(B,'.vwwin span');for(const e of E){e.classList.add('on');await T.w(70)}T.c('找母音 ➜ 看後面 ➜ 唸出來')}
/* ══ 4 母音家族：8 個家族（老師訊息 112、113、115；跟 #snd 下半部、上半部的次第一樣）══
 * 每一家：① 聲音（正上方 ＝ 注音）② 只有字母 ③ 代表單字 ④ 一種寫法一頁：聲音 ➜ 寫法 ➜ 單字＋圖 ⑤ 有好幾種寫法的，再想一次。每一步都先想再公布。
 * L ＝ [[聲音, [上面的注音], 代表字母, 代表單字（字或 [寫法, 聲音檔]）], …]；D ＝ 後面的每一頁：[聲音, 寫法, 單字]、['E', 聲音]（幾種寫法）、['W', 標題, [[單字, 聲音, 為什麼], …]]
 * 第 1 家族：下半部的 1 是「44 個聲音是什麼」，沒有自己的母音 ➜ 放 a e i o u 的聲音（＝ 上半部第 1 關 CVC 短母音）。 */
const VF=[
 {z:'a e i o u',h:'a e i o u 的聲音',f:1,L:[['ae',['ㄝ','ㄚ'],'a','cat'],['eh',['ㄝ'],'e','bed'],['ih',['一','ㄜ'],'i','pig'],['aa',['ㄚ'],'o','hot'],['uh',['ㄜ'],'u','cup']],D:[['ae','a','sad'],['ih','i','fish'],['ih','i','thin'],['aa','o','not'],['aa','o','dog'],['eh','e','yes'],['uh','u','bus'],['W','a 和 e，比一比',[['bad','ae','bad 的 a 唸 {ae}'],['bed','eh','bed 的 e 唸 {eh}']]]]},
 {z:'ㄝ',h:'ㄝ 家族',L:[['eh',['ㄝ'],'e',['b.e.d','b-eh-d']],['ai',['ㄝ','一'],'a_e',['b.a!=ai.d.e~','b-ai-d']],['ae',['ㄝ','ㄚ'],'a',['b.a.d','b-ae-d']],['ou',['ㄝ','ㄠ'],'ow',['b.ow=ou','b-ou']]],D:[['eh','e','yes'],['ai','a_e','cake'],['ai','ai','rain'],['ai','ay','day'],['E','ai'],['ae','a','sad'],['ae','a','cat'],['ou','ow','cow'],['ou','ou','house'],['E','ou'],['W','e 和 a，再比一次',[['pen','eh','pen 的 e 唸 {eh}'],['pan','ae','pan 的 a 唸 {ae}']]]]},
 {z:'一',h:'一 家族',L:[['ee',['一'],'ee','bee'],['ih',['一','ㄜ'],'i',['b.i.d','b-ih-d']],['yu',['一','ㄨ'],'u_e',['b.u!=yu.d.e~','b-yu-d']]],D:[['ee','ee','see'],['ee','ea','tea'],['ee','e','he'],['ee','y','happy'],['ee','e_e','bede'],['E','ee'],['ih','i','fish'],['ih','i','thin'],['yu','u_e','cute']]},
 {z:'ㄨ',h:'ㄨ 家族',L:[['uu',['ㄨ'],'oo',['b.oo.t','b-uu-t']],['oo',['ㄨ','ㄜ'],'oo',['b.oo=oo.k','b-oo-k']]],D:[['uu','oo','room'],['uu','oo','bedroom'],['oo','oo','good'],['W','一樣是 oo，兩種聲音',[['room','uu','room 的 oo 唸 {uu}'],['book','oo','book 的 oo 唸 {oo}']]]]},
 {z:'ㄜ',h:'ㄜ 家族',L:[['uh',['ㄜ'],'u',['b.u.t','b-uh-t']],['oa',['ㄜ','ㄨ'],'o_e',['b.o!=oa.t.e~','b-oa-t']],['er',['ㄜ','ㄦ'],'ir','bird']],D:[['uh','u','cup'],['uh','u','bus'],['oa','o_e','nose'],['oa','o','no'],['oa','oa','boat'],['oa','ow','snow'],['E','oa'],['er','ur','turtle'],['er','er','her'],['E','er',[['ir','bird'],['ur','turtle'],['er','her']]]]},
 {z:'ㄛ',h:'ㄛ 家族',L:[['ao',['ㄛ'],'all','ball'],['oy',['ㄛ','一'],'oy','boy'],['or',['ㄛ','ㄦ'],'or','corn']],D:[['ao','all','tall'],['ao','ong','strong'],['oy','oy','toy'],['or','or','short'],['or','or','fork']]},
 {z:'ㄚ',h:'ㄚ 家族',L:[['aa',['ㄚ'],'o',['b.o.d','b-aa-d']],['ar',['ㄚ','ㄦ'],'ar','car'],['ii',['ㄞ'],'i_e','bike']],D:[['aa','o','not'],['aa','o','dog'],['ar','ar','park'],['ii','i_e','tired'],['ii','y','my'],['E','ii']]},
 {z:'ㄦ',h:'ㄦ 家族',L:[['ar',['ㄚ','ㄦ'],'ar','car'],['or',['ㄛ','ㄦ'],'or','fork'],['er',['ㄜ','ㄦ'],'ir','bird'],['air',['ㄝ','ㄦ'],'air','hair'],['ear',['一','ㄦ'],'ear','hear']],D:[['ar','ar','park'],['or','or','short'],['er','ur','turtle'],['er','er','her'],['air','air','chair'],['air','ere','where'],['W','母音後面是 r，一起唸',[['car','ar','ar 唸 {ar}'],['short','or','or 唸 {or}'],['bird','er','ir 唸 {er}'],['where','air','ere 唸 {air}']]]]}];
/* 每一種寫法的一句話 */
const VFN={a_e:'最後有 e，e 不發音',e_e:'最後有 e，e 不發音（這種字比較少）',i_e:'最後有 e，e 不發音',o_e:'最後有 e，e 不發音',u_e:'最後有 e，e 不發音',ai:'ai 常在字的中間',ay:'ay 常在字的最後',ou:'ou 常在字的中間',ow:'ow 常在字的最後',oa:'oa 常在字的中間',ea:'ea 也常常唸這個聲音',ee:'兩個 e',ir:'ir 一起唸',ur:'ur 一起唸',er:'er 一起唸',all:'a 和 ll 在一起',ong:'o 和 ng 在一起',ere:'ere 在 where 裡面'};
const VFY={'happy':'長的字，y 在最後','my':'短的字，y 在最後','he':'e 在最後','no':'o 在最後'};
const vwBK=new Set([3,4].reduce((a,g)=>a.concat(g===3?['sad','not','yes','he','she','no','thin','tall','short','strong','happy','angry','tired']:['cat','dog','fish','bird','rabbit','turtle','bedroom','bathroom','kitchen','dining room','living room','where','room']),[]));
const vwSp=(l,t)=>/_e$/.test(l)?'<b class="n">'+l[0]+'</b><b class="g">_e</b>':/^(ai|ay|ee|ea|oa)$/.test(l)||l==='ow'&&t==='oa'?'<b class="n">'+l[0]+'</b><b class="g">'+l[1]+'</b>':(l==='o'&&t==='oa')||(l==='e'&&t==='ee')?'<b class="n">'+l+'</b>':/^[aeiou]r$/.test(l)?'<b class="v">'+l[0]+'</b><b class="r">r</b>':l==='ere'?'<b class="v">e</b><b class="r">r</b><b class="g">e</b>':/^(air|ear)$/.test(l)?'<b class="v">'+l.slice(0,2)+'</b><b class="r">r</b>':l==='all'?'<b class="v">a</b><b class="c">ll</b>':l==='ong'?'<b class="v">o</b><b class="c">ng</b>':'<b class="v">'+l+'</b>';
const k8au=w=>Array.isArray(w)?w[1]:pcV(w).au,k8sp=w=>Array.isArray(w)?w[0]:pcV(w).sp[0],k8T=(t,c)=>'<div class="k8t'+(c||'')+'" data-au="s_'+t+'">'+tileHTML(t)+'<em>？</em></div>',k8in=s=>s.replace(/\{(\w+)\}/g,(m,t)=>tileHTML(t));
/* 單字：母音的地方先空著（b＿d），公布的時候母音才掉進去 */
function k8gap(spec){const L=[];parse(spec).forEach(S=>S.forEach(b=>b.ch.forEach(c=>{const g=c.sil||b.type==='g';L.push([c.l,g?'g':b.type==='c'?(b.rr?'r':'c'):c.nm?'n':'v'])})));let h='',o=0;L.forEach(x=>{const v=x[1]==='v'||x[1]==='n'||x[1]==='r';if(v&&!o){h+='<span class="hid">';o=1}if(!v&&o){h+='</span>';o=0}h+='<b class="'+x[1]+'">'+x[0]+'</b>'});return '<span class="vwx">'+h+(o?'</span>':'')+'</span>'}
const k8cds=(L,f,c)=>'<div class="k8s n'+L.length+(c||'')+'">'+L.map((x,i)=>'<div class="k8c" data-i="'+i+'">'+f(x,i)+'</div>').join('')+'</div>',k8chip=p=>'<div class="k8p">'+p.map((z,i)=>(i?'<u>＋</u>':'')+'<span class="tl z1">'+z+'</span>').join('')+'</div>';
const k8on=(C,i)=>C.forEach((e,j)=>{e.classList.toggle('hot',j===i);if(j===i)e.classList.add('on')});
/* 公布答案那一刻：幾點火花（很輕，不閃）；兩個注音飛下來合在一起 */
function k8fx(e){if(FAST||!e)return;const r=e.getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height/2,12)}
async function k8join(T,C){const z=qsa(C,'.k8p .z1'),t=qs(C,'.k8t');if(z.length<2||T.FA)return;const R0=t.getBoundingClientRect(),L=z.map((e,i)=>{const r=e.getBoundingClientRect(),c=e.cloneNode(true);c.classList.add('k8fl');c.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;margin:0;z-index:40;transition:transform .42s cubic-bezier(.4,0,.3,1),opacity .15s .34s;font-size:'+getComputedStyle(e).fontSize+'!important';qs($('#stage'),'.vwb').appendChild(c);void c.offsetWidth;c.style.transform='translate('+(R0.left+R0.width/2-r.left-r.width/2+(i?-6:6))+'px,'+(R0.top+R0.height/2-r.top-r.height/2)+'px)';c.style.opacity='0';return c});try{await T.w(430)}finally{L.forEach(c=>c.remove())}}
/* ① 聲音：正上方 ＝ 注音（老師 115-1）；第 1 家族正上方 ＝ 字母 */
async function k8A(B,T,F){const L=F.L;B.innerHTML=k8cds(L,x=>(F.f?'<div class="k8l r1"><span class="vwx">'+vwSp(x[2],x[0])+'</span></div>':k8chip(x[1]))+k8T(x[0]));const C=qsa(B,'.k8c');await T.w(300);
 for(let i=0;i<L.length;i++){const x=L[i];k8on(C,i);await T.ask(F.f?'字母 <b class="v">'+x[2]+'</b>，唸什麼聲音？':x[1].length>1?'<b>'+x[1][0]+'</b> ＋ <b>'+x[1][1]+'</b>，合起來怎麼唸？':'<b>'+x[1][0]+'</b>，怎麼唸？',qs(C[i],'.k8t'));if(!F.f)await k8join(T,C[i]);C[i].classList.add('r');k8fx(qs(C[i],'.k8t'));if(!F.f&&x[1].length>1)T.c('小的先唸：'+x[1][0]+' ➜ '+x[1][1]);await T.s('s_'+x[0],260)}k8on(C,-1);T.c(F.f?'5 個母音字母，5 個聲音':'這一家有 '+L.length+' 個聲音（點一點，再聽一次）')}
/* ② 只有字母（老師 115-2：這一頁只出現代表字母）*/
async function k8L(B,T,F){const L=F.L;B.innerHTML=k8cds(L,x=>k8T(x[0],' r')+'<div class="k8l" data-au="s_'+x[0]+'"><span class="vwx">'+vwSp(x[2],x[0])+'</span><em>？</em></div>');const C=qsa(B,'.k8c');await T.w(300);
 for(let i=0;i<L.length;i++){const x=L[i];k8on(C,i);T.c('聽聲音');await T.s('s_'+x[0],120);await T.ask('這個聲音，常常寫成哪個字母？',qs(C[i],'.k8l'));C[i].classList.add('r');k8fx(qs(C[i],'.k8l'));T.c('寫成 <span class="vwx">'+vwSp(x[2],x[0])+'</span>');await T.s('s_'+x[0],320)}k8on(C,-1);T.c('看到字母，就想到聲音')}
/* ③ 代表單字：母音掉進去 */
async function k8Wd(B,T,F){const L=F.L;B.innerHTML=k8cds(L,x=>k8T(x[0],' r')+'<div class="k8w" data-au="'+k8au(x[3])+'">'+k8gap(k8sp(x[3]))+'</div>');const C=qsa(B,'.k8c');await T.w(300);
 for(let i=0;i<L.length;i++){const x=L[i];k8on(C,i);await T.ask('把 <span class="vwx">'+vwSp(x[2],x[0])+'</span> 放進去，怎麼唸？',qs(C[i],'.k8w'));C[i].classList.add('r');k8fx(qs(C[i],'.k8w'));await T.s(k8au(x[3]),320)}k8on(C,-1);T.c(L.every(x=>/^b/.test(k8sp(x[3]))&&x[3]!=='bee')?'只換中間的母音，字就不一樣了':'點一點，再聽一次')}
/* ④ 一種寫法一頁：聲音 ➜ 怎麼寫 ➜（看字讀音｜聽音拼字）➜ 圖和中文 */
async function k8One(B,T,d,k,sp){const t=d[0],l=d[1],w=d[2],P=pcV(w);B.innerHTML='<div class="vwws k8d one"><div class="k8h">'+k8T(t,' r')+'<span class="ar">➜</span><div class="k8l" data-au="s_'+t+'"><span class="vwx">'+vwSp(l,t)+'</span><em>？</em></div></div>'+vwWd(w)+'</div>';
 const D=qs(B,'.k8d'),lb=qs(B,'.k8h .k8l');await T.w(250);T.c('聽聲音');await T.s('s_'+t,120);await T.ask(k?'這個聲音，還可以怎麼寫？':'這個聲音，怎麼寫？',lb);lb.classList.add('r');k8fx(lb);T.c(VFY[w]||VFN[l]||'寫成 <span class="vwx">'+vwSp(l,t)+'</span>');await T.s('s_'+t,900);
 if(sp)qs(B,'.vww').classList.add('spl');D.classList.remove('one');vwWFit(B);if(sp)await k8Spl(B,T,P,t,w);else await k8Rd(B,T,P,t,w)}
/* 看字讀音：看字 ➜ 想 ➜ 一個聲音一個聲音唸 ➜ 合起來 */
async function k8Rd(B,T,P,t,w){const X=qsa(B,'.vwwd .bx');await T.ask((vwBK.has(w)?'📘 課本單字：':'')+'這個字，怎麼唸？',qs(B,'.vwwd'));T.c('一個聲音，一個聲音唸');await vwSpell(B,T,P,t,w);T.c('合起來：<b class="k8en">'+w+'</b>');await vwAll(B,T,P.au,X)}
/* 聽音拼字：聽整個字 ➜ 想有哪些字母 ➜ 字母一個一個出來 ➜ 合起來 */
async function k8Spl(B,T,P,t,w){const X=qsa(B,'.vwwd .bx'),wh=qs(B,'.vww');T.c((vwBK.has(w)?'📘 課本單字：':'')+'聽整個字');await T.w(300);await T.s(P.au,350);await T.s(P.au,150);await T.ask('聽到幾個聲音？每一格寫什麼字母？',qs(B,'.vwwd'));T.c('一個聲音，一個聲音拼');await vwSpell(B,T,P,t,w,1);wh.classList.remove('spl');T.c('合起來：<b class="k8en">'+w+'</b>');await vwAll(B,T,P.au,X)}
/* 一個聲音一個聲音（母音＋r ＝ 一個聲音）；sp ＝ 拼字：字母跟著聲音出來 */
async function vwSpell(B,T,P,t,w,sp){const ck=qsa(B,'.vww .ck');let k=0;const L=[];P.sp.forEach(s=>parse(s).forEach(S=>S.forEach(b=>b.ch.forEach(c=>L.push({c,b,el:ck[k++]})))));const kk=e=>{if(sp){e.classList.add('k');const b=e.closest('.bx');if(b)b.classList.add('k')}};
 for(let i=0;i<L.length;i++){const x=L[i],n=L[i+1],el=x.el;if(!el)continue;const tl=e=>qsa(e,'.tl').forEach(z=>z.classList.remove('hide'));if(n&&n.b.rr&&x.b.type!=='c'){[el,n.el].forEach(e=>{tl(e);kk(e);e.classList.add('hot')});await T.s('s_'+(vwRR[w]||t),150);el.classList.remove('hot');n.el.classList.remove('hot');i++;continue}
  const a=x.c.t==='n'&&x.b.coda?'s_nv':x.c.au||auOf(x.c.t,x.b.coda);if(!a||x.c.sil||x.b.type==='g'){if(sp){kk(el);await T.w(420)}continue}tl(el);kk(el);el.classList.add('hot');await T.s(a,130);el.classList.remove('hot')}await T.w(250)}
/* ⑤ 幾種寫法：全部蓋起來，一個一個想 */
async function k8E(B,T,t,L){B.innerHTML='<div class="k8e">'+k8T(t,' r')+k8cds(L,c=>'<div class="k8l" data-au="'+k8au(c[1])+'"><span class="vwx">'+vwSp(c[0],t)+'</span><em>？</em></div><div class="k8w" data-au="'+k8au(c[1])+'">'+vwTx(k8sp(c[1]))+'</div>')+'</div>';const C=qsa(B,'.k8c');C.forEach(e=>e.classList.add('on'));await T.w(250);T.c('聽聲音');await T.s('s_'+t,150);
 for(let i=0;i<L.length;i++){k8on(C,i);await T.ask(i?'還有哪一種寫法？':'這個聲音有 '+L.length+' 種寫法，是哪 '+L.length+' 種？',qs(C[i],'.k8l'));C[i].classList.add('r');T.c(VFY[L[i][1]]||VFN[L[i][0]]||'寫成 '+L[i][0]);await T.s(k8au(L[i][1]),420)}k8on(C,-1);T.c('一個聲音，'+L.length+' 種寫法')}
/* 字 ➜ 母音唸什麼（比一比）*/
async function k8W(B,T,h,L){B.innerHTML='<div class="k8e"><div class="k8q2'+(h?'':' no')+'">'+h+'</div>'+k8cds(L,x=>'<div class="k8w" data-au="'+k8au(x[0])+'">'+vwTx(k8sp(x[0]))+'</div><div class="k8i">'+vwPic(x[0])+'</div>'+k8T(x[1]))+'</div>';const C=qsa(B,'.k8c');await T.w(250);
 for(let i=0;i<L.length;i++){const x=L[i];k8on(C,i);await T.ask('<b class="k8en">'+x[0]+'</b> 的母音，唸什麼？',qs(C[i],'.k8t'));C[i].classList.add('r');T.c(k8in(x[2]));await T.s('s_'+x[1],200);await T.s(k8au(x[0]),350)}k8on(C,-1);T.c('點一點，再聽一次')}
/* 這一家的全部頁：第 1、3 種寫法 ＝ 看字讀音；第 2、4 種寫法、同一種寫法的第 2 個字 ＝ 聽音拼字 */
const k8Ls=(F,d)=>d[2]||F.D.filter(z=>z[0]===d[1]).map(z=>[z[1],z[2]]).filter((z,i,A)=>A.findIndex(q=>q[0]===z[0])===i);
function k8pg(F){const sn={};return [PG('ln',F.f?'5 個母音字母的聲音':'先會聽、會唸這 '+F.L.length+' 個聲音',(B,T)=>k8A(B,T,F),(B,T)=>q9A(B,T,F))].concat(F.f?[]:[PG('lt','聽到聲音 ➜ 想到字母',(B,T)=>k8L(B,T,F),(B,T)=>q9L(B,T,F))],[PG('rd','把母音放進字裡，唸出來',(B,T)=>k8Wd(B,T,F),(B,T)=>q9Wd(B,T,F))],F.D.map(d=>{if(d[0]==='E')return PG('lt','一個聲音，好幾種寫法',(B,T)=>k8E(B,T,d[1],k8Ls(F,d)),(B,T)=>q9E(B,T,d[1],k8Ls(F,d)));if(d[0]==='W')return PG('cp',d[1],(B,T)=>k8W(B,T,'',d[2]),(B,T)=>q9W(B,T,d[2],d[1]));const Q=(B,T)=>q9One(B,T,d[2],d[0],VFY[d[2]]||VFN[d[1]]||'寫成 <span class="vwx">'+vwSp(d[1],d[0])+'</span>'),k=sn[d[0]]=(sn[d[0]]||0)+1,again=F.D.some(z=>z!==d&&z[0]===d[0]&&z[1]===d[1]&&F.D.indexOf(z)<F.D.indexOf(d));return k%2?PG('rd','聲音怎麼寫？字怎麼唸？',(B,T)=>k8One(B,T,d,k>1&&!again),Q):PG('sp','聲音怎麼寫？字怎麼拼？',(B,T)=>k8One(B,T,d,k>1&&!again,1),Q)}))}
/* 🔁 複習站：單字 ➜ 這幾個字母唸什麼 ➜ 整個字；每一次抽的字都不一樣 */
async function k8R(B,T,d){const t=d[0],l=d[1],w=d[2],long=w.length>6?' long':'';B.innerHTML='<div class="k8r"><div class="k8f'+long+'" data-au="'+pcV(w).au+'">'+k8hl(w,l,t)+'</div><span class="ar">➜</span>'+k8T(t)+vwPz(w)+'</div>';const b=qs(B,'.k8t');await T.w(250);await T.ask('亮的字母，唸什麼聲音？',b);b.classList.add('r');T.c(VFY[w]||VFN[l]||'唸這個聲音');await T.s('s_'+t,500);await T.ask('整個字，怎麼唸？',qs(B,'.pz4'));qs(B,'.k8f').classList.add('hot');await T.s(pcV(w).au,120);qs(B,'.pz4').classList.add('on');T.c('<b class="k8en">'+w+'</b>');await T.w(600);await T.s(pcV(w).au,250);qs(B,'.k8f').classList.remove('hot')}
async function k8RS(B,T,d){B.innerHTML='<div class="vwws k8d">'+vwWd(d[2])+'</div>';qs(B,'.vww').classList.add('spl');vwWFit(B);await k8Spl(B,T,pcV(d[2]),d[0],d[2])}
/* 整個字，要看的那幾個字母亮起來 */
function k8hl(w,l,t){const s=pcV(w).sp.map(x=>parse(x).map(S=>S.map(b=>b.ch.map(c=>c.l).join('')).join('')).join('')).join(' '),i=/_e$/.test(l)?s.indexOf(l[0]):l==='y'||l==='e'&&t==='ee'||l==='o'&&t==='oa'?s.lastIndexOf(l):l==='all'||l==='ong'?s.indexOf(l):s.indexOf(l),n=/_e$/.test(l)?1:l.length;return '<span class="vwx">'+s.split('').map((c,j)=>'<b class="'+(j>=i&&j<i+n?'hl':c===' '?'sp':'c')+'">'+c+'</b>').join('')+'</span>'}
async function k8Z(B,T,fs,last){B.innerHTML='<div class="vwwin"><h3>'+(last?'🏆 8 個家族，全部複習完了！':'🎉 複習完了！')+'</h3><div class="k8z">'+fs.map(f=>'<p><i>'+(f+1)+'</i>'+VF[f].L.map(x=>'<span class="r" data-au="s_'+x[0]+'">'+tileHTML(x[0])+'</span>').join('')+'</p>').join('')+'</div></div>';await T.w(200);T.c('現在去闖關，看看會幾題')}
function k8rv(fs,last){return ()=>{const per=Math.max(1,Math.round(8/fs.length)),out=[];fs.forEach(f=>{const D=SH(VF[f].D.filter(d=>d[0]!=='E'&&d[0]!=='W')),seen={};let n=0;D.forEach(d=>{if(n<per&&!seen[d[0]]){seen[d[0]]=1;n++;out.push(d)}});D.forEach(d=>{if(n<per&&out.indexOf(d)<0){n++;out.push(d)}})});const E=SH([].concat(...fs.map(f=>VF[f].D.filter(d=>d[0]==='E').map(d=>[f,d])))).slice(0,2);
 const P=SH(out).map((d,i)=>{const Q=(B,T)=>q9One(B,T,d[2],d[0],VFY[d[2]]||VFN[d[1]]||'');return i%2?PG('sp','聽到字 ➜ 拼得出來',(B,T)=>k8RS(B,T,d),Q):PG('rd','看到字母 ➜ 唸得出來',(B,T)=>k8R(B,T,d),Q)});E.forEach((e,i)=>{P.splice(Math.min(P.length,(i+1)*4),0,PG('lt','一個聲音，好幾種寫法',(B,T)=>k8E(B,T,e[1][1],k8Ls(VF[e[0]],e[1])),(B,T)=>q9E(B,T,e[1][1],k8Ls(VF[e[0]],e[1]))))});P.push(PG('kn','複習完了 ➜ 去闖關',(B,T)=>k8Z(B,T,fs,last)));return P}}
/* ══ 5 自己會用 ══ */
const VWT5={a:[['sad','ae','後面是子音 ➜ 唸聲音'],['cake','ai','最後有 e ➜ 唸名字'],['car','ar','後面是 r ➜ 一起唸'],['tall','ao','後面是 ll ➜ 唸 ㄛ']],e:[['yes','eh','後面是子音 ➜ 唸聲音'],['he','ee','在最後 ➜ 唸名字'],['her','er','後面是 r ➜ 一起唸']],i:[['fish','ih','後面是子音 ➜ 唸聲音'],['bike','ii','最後有 e ➜ 唸名字'],['bird','er','後面是 r ➜ 一起唸']],o:[['not','aa','後面是子音 ➜ 唸聲音'],['no','oa','在最後 ➜ 唸名字'],['short','or','後面是 r ➜ 一起唸'],['room','uu','兩個 o ➜ 唸 ㄨ']],u:[['cup','uh','後面是子音 ➜ 唸聲音'],['cute','yu','最後有 e ➜ 唸名字'],['turtle','er','後面是 r ➜ 一起唸']]};
/* ══ 每一段：h 標題、pg 每一頁、go ＝ 最後一頁去第幾個闖關 ══ */
const VWO3={vo6:['sad','yes','not','cat','thin','fish','dog','rabbit','kitchen'],vo7:['he','she','no','happy','angry','cake','tired','rain'],vo8:['car','short','bird','turtle','where'],vo9:['tall','strong','room','bedroom','bathroom','living room','dining room']},vw3=k=>VWO3[k].map(x=>PG('rd','找母音 ➜ 看後面 ➜ 唸出來',(B,T)=>vwOne(B,T,x),(B,T)=>q9One(B,T,x,vwRR[x],q9why(x))));
const VWA={vo1:{h:'<em>5</em> 個<em>母</em>音<em>字母</em>：a　e　i　o　u',pg:[PG('kn','5 個母音字母，剛好是一張臉',vwFace)]},
 vo2:{h:'母音字母有'+vwTN+'，也有'+vwTS,pg:[PG('kn','字母有名字，也有聲音',vwDog),PG('ln','先聽名字，再聽聲音',vwName,(B,T)=>q9N(B,T,VWN)),PG('rd','看到字母 ➜ 想到聲音',vwName2,(B,T)=>q9N(B,T,VWS))]},
 vo3:{h:'<span class="k3">三個字母</span>　中間是<em>母音</em>',pg:[PG('rd','中間的母音，唸「聲音」',vwMid,(B,T)=>q9W(B,T,VWP3.map(x=>[[x[0]+'.'+x[1]+'.'+x[2],x[3]],VWS[x[1]],0]),'中間的母音 ➜ 唸「聲音」')),PG('bl','三個聲音，合起來唸',vwMid2,(B,T)=>q9W(B,T,VWP3.map(x=>[[x[0]+'.'+x[1]+'.'+x[2],x[3]],VWS[x[1]]]),'三個聲音，合起來唸'))]},
 vo4:{h:vwTL+' ➜ '+vwTS+' ➜ 合起來唸',pg:VWB3.map((x,k)=>PG('zy','一個字母一個聲音，再合起來',(B,T)=>vwBub(B,T,k),x[2]?(B,T)=>q9One(B,T,x[2],'','一個字母，一個聲音'):null))},
 vo5:{h:'用耳朵，聽出中間的<em>母音</em>',pg:['cat','red','pig','hot','bus'].map(w=>PG('wd','聽出母音 ➜ 想到字母',(B,T)=>vwHear(B,T,w,VWL),(B,T)=>q9One(B,T,w,'','中間的聲音 ＝ 母音')))},
 vo6:{h:'課本單字 ①：母音的後面是<b>子音</b>',pg:vw3('vo6')},vo7:{h:'課本單字 ②：母音唸'+vwTN,pg:vw3('vo7')},vo8:{h:'課本單字 ③：母音的後面是 <b>r</b>',pg:vw3('vo8')},vo9:{h:'課本單字 ④：住在一起的字母',pg:vw3('vo9').concat([PG('kn','25 個課本單字，全部會唸',vwWin)])},
 vo13:{h:'同一個字母，為什麼唸法不一樣？',pg:VWL.map(l=>PG('cp','看母音的後面，決定怎麼唸',(B,T)=>k8W(B,T,'字母 <b class="v">'+l+'</b> 有 '+VWT5[l].length+' 種唸法',VWT5[l]),(B,T)=>q9W(B,T,VWT5[l],'字母 <b class="v">'+l+'</b> 有 '+VWT5[l].length+' 種唸法')))},
 vo14:{h:'聽課本單字，找出母音字母',pg:['fish','happy','bird','tall','bedroom'].map(w=>PG('wd','聽出母音 ➜ 想到字母',(B,T)=>vwHear(B,T,w,['a','e','i','o','u','y','ir','or','all','oo']),(B,T)=>q9One(B,T,w,vwRR[w],q9why(w))))},
 vo15:{h:'沒學過的字，也會唸',pg:['mop','lake','corn'].map(w=>PG('rd','找母音 ➜ 看後面 ➜ 唸出來',(B,T)=>vwOne(B,T,w),(B,T)=>q9One(B,T,w,vwRR[w],q9why(w))))}};
VF.forEach((F,i)=>{VWA['fa'+(i+1)]={n:'家族 '+(i+1)+'　'+F.z,h:'母音家族 '+(i+1)+'：'+F.h,pg:k8pg(F)}});
const VWRV=[['rv1',[0,1,2],'複習 1～3',1],['rv2',[3,4,5],'複習 4～6',2],['rv3',[0,1,2,3,4,5],'大複習 1～6',3],['rv4',[6,7],'複習 7～8',4],['rv5',[0,1,2,3,4,5,6,7],'總複習 1～8',5]];
VWRV.forEach(r=>{VWA[r[0]]={n:r[2],h:(r[3]===5?'🏆 ':'🔁 ')+r[2]+'：母音家族',pg:k8rv(r[1],r[3]===5),go:r[3]}});
/* 首頁：[組名, 說明, [[代號, 大字, 小字], …]]；第 4 組 ＝ 學習地圖（VWM 一行一個闖關）*/
const VWM=[[['fa1','a e i o u'],['fa2','ㄝ 家族'],['fa3','一 家族'],['rv1','複習 1～3']],[['fa4','ㄨ 家族'],['fa5','ㄜ 家族'],['fa6','ㄛ 家族'],['rv2','複習 4～6']],[['rv3','複習 1～6']],[['fa7','ㄚ 家族'],['fa8','ㄦ 家族'],['rv4','複習 7～8']],[['rv5','總複習 1～8']]];
const vwNm=L=>VWA[L[2]].n||VWG[L[4]-1][0];
const VWG=[['母音','名字和聲音',[['vo1','a e i o u','5 個母音字母'],['vo2','字母 ➜ 聲音','名字和聲音']]],
 ['三個字母的字','聽得出，唸得出',[['vo3','dap','中間的母音'],['vo4','bad','合起來唸'],['vo5','👂 cat','聽出母音']]],
 ['課本單字','一頁一個字',[['vo6','sad　cat','後面是子音'],['vo7','he　tired','唸名字'],['vo8','bird','後面是 r'],['vo9','tall　room','住在一起']]],
 ['母音家族','同一個聲音・幾種寫法',[].concat(...VWM)],
 ['自己會用','會唸、會聽',[['vo13','a 有 4 種唸法','看後面'],['vo14','👂 happy','聽出母音'],['vo15','mop','沒學過的字']]]];
/* ══ 🏁 25 題闖關：照 5 組動畫的順序，一關 5 題；第 2 次以後 10 題（先出上次錯的那一種）══ */
GM.vw={ic:'⭐',nm:'母音 25 題闖關',goal:'母音 ➜ 三個字母的字 ➜ 課本單字',how:'',T:20,N:25,q:vqAsk};
function vqPick(rn,W){const A=VQB.all,seen=new Set(LS.g('vqseen',[])),used=new Set(),out=[],add=(L,re)=>{L=L.filter(q=>!used.has(q.id));if(!L.length)return 0;const f=L.filter(q=>!seen.has(q.id)),q=R(f.length?f:L);used.add(q.id);out.push(Object.assign({re:re?1:0},q));return 1};
 if(rn<2){for(let s=1;s<=5;s++)VQB.MIX[s].forEach(m=>{const k=R(m.split('|'));add(A.filter(q=>q.st===s&&q.k===k))||add(A.filter(q=>q.st===s))});return out}
 (W||[]).slice(0,RND.WMAX).forEach(id=>{const w=A[id];if(!w)return;const S=A.filter(q=>q.st===w.st&&q.k===w.k&&q.id!==id&&(W||[]).indexOf(q.id)<0);add(S,1)||add([w],1)});
 const n=out.length;for(let s=1,g=0;out.length<RND.N&&g<60;g++,s=s%5+1)add(A.filter(q=>q.st===s&&(W||[]).indexOf(q.id)<0));return out.slice(0,n).concat(out.slice(n).sort((a,b)=>a.st-b.st))}
function vqStart(){const rk=phRndT('vw'),RV=RND.get(rk,phRndId()),rn=RV.n+1;
 if(typeof SCON!=='undefined'&&SCON&&!SCID&&typeof scLogin==='function'&&!window.__PHNOLOGIN){scLogin(function(){SCH.close();if(typeof scBar==='function')scBar();vqStart()});return}
 const vs=vqPick(rn,RV.w);G={k:'vw',q:0,ok:0,score:0,combo:0,res:[],wrong:[],Q:[],t0:Date.now(),lock:-1,tw:0,N:vs.length,rn,rk,rh:RV.h,vs,live:MP&&MP.t?1:undefined};G.cur=GM.vw;TOK++;
 $('#game').hidden=false;$('#gq').textContent='';$('#gt').textContent='⭐ 母音 25 題闖關'+(rn>1?'・🔁 第 '+rn+' 次':'');$('#gsc').textContent='⭐ 0';
 const cd=async()=>{for(const c of ['3','2','1','GO!']){B().innerHTML='<div class="big3">'+c+'</div>';await wait(window.__PHFAST?5:650);if(!G)return}next()};
 if(rn>1){B().innerHTML='';RND.ban(rn,vs.filter(q=>q.re).length,cd);return}
 B().innerHTML='<div class="pnl vqin"><h2 class="st">⭐ 母音 25 題闖關</h2><div class="vqls">'+VWG.map((g,i)=>'<div class="vql"><i>'+VWL[i]+'</i><b>第 '+(i+1)+' 關　'+VQB.st[i]+'</b><span>5 題</span>'+(MP?'':'<button class="btn" data-vqa="'+g[2][0][0]+'">🎬 先看動畫</button>')+'</div>').join('')+'</div><div class="ctl"><button class="btn go" id="gGo">▶ 開始</button></div></div>';
 $('#gGo').onclick=()=>{TOK++;cd()};if(window.__PHAUTO)$('#gGo').click()}
const _startV=start;start=function(k,o){return k==='vw'?vqStart():_startV(k,o)};
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-vq],[data-vqa]');if(!c)return;e.stopPropagation();if(c.dataset.vq){if(V8ON)start('vw'+(+c.dataset.vq||5));else vqStart();return}const k=c.dataset.vqa,n=RDL.findIndex(x=>x[2]===k);gQuit();tab('ani');rdGo(n)},true);
/* 字母一個一個：hl ＝ [第幾個開始, 幾個]（要看的字母）；gap ＝ 空格 */
const vqW=q=>q.word?parse(q.word).map(S=>S.map(b=>b.ch.map(c=>c.l).join('')).join('')).join(''):(q.w||'');
function vqWd(q,ans){const w=vqW(q),a=q.hl||q.gap||[0,0];return '<span class="vqd en">'+(q.gap?w.slice(0,a[0])+'<u class="gp'+(ans?' in':'')+'">'+(ans||'？')+'</u>'+w.slice(a[0]+a[1]):w.slice(0,a[0])+'<u class="hl">'+w.slice(a[0],a[0]+a[1])+'</u>'+w.slice(a[0]+a[1]))+'</span>'}
const vqTxt=t=>pk2Tx({t,cd:false}),vqWhy=s=>s.replace(/\{(\w+)\}/g,(m,t)=>tileHTML(t));
function vqOp(q,x){if(q.ot==='T')return tileHTML(x);const u=q.l&&q.ot==='W'?String(x).replace(q.l,'<u>'+q.l+'</u>'):x;return '<b class="en">'+u+'</b>'}
function vqMid(q){const em=w=>'<span class="vqe">'+((VQB.W[w]||[])[3]||vwPic(w))+'</span>';if(q.k==='sl'||q.k==='rt')return '<span class="vqL en">'+q.big+'</span>';if(q.k==='vw')return '';if(q.k==='nm'||q.k==='dm')return '';if(q.k==='ss')return '<div class="vqc">'+em(q.cmp)+'<span class="vqd en">'+q.cmp+'</span><span class="ex"></span></div>';if(q.k==='sw')return '<div class="vqc"><span class="vqT">'+tileHTML(q.tile)+'</span><span class="ex"></span></div>';
 if(q.k==='fb')return '<div class="vqc"><span class="vqp">'+vwPic(q.w)+'</span><div><div>'+vqWd(q)+'</div><small>'+(q.zh||'')+'</small></div><span class="ex"></span></div>';if(q.word)return '<div class="vqc">'+(q.k==='tx'?em(q.w):'')+vqWd(q)+'</div>'+(q.sub?'<small>'+q.sub+'</small>':'');return '<span class="ex big"></span>'}
function vqInf(q,k){return {vq:q,idx:q.id,oi:k||0,spec:q.sp,au:q.say,zh:q.zh||'',yours:k==null?null:q.ot==='T'?vqTxt(q.o[k]):q.o[k]}}
function vqAsk(){const q=G&&G.vs&&G.vs[G.q];if(!q)return;const o=SH([0,1,2,3]);
 B().innerHTML='<div class="vqw k-'+q.k+' o-'+q.ot+(q.ot==='W'||q.ot==='P'?' x'+Math.min(7,Math.max(...q.o.map(x=>x.length))):'')+'"><div class="vqs">'+VWL.map((l,i)=>'<i class="'+(i+1<q.st?'ok':i+1===q.st?'now':'')+'">'+l+'</i>').join('')+'<b>第 '+q.st+' 關　'+VQB.st[q.st-1]+'</b>'+(q.re?'<em>🔁 上次錯的題型</em>':'')+'</div><div class="vqq">'+q.q+'</div><div class="vqm">'+vqMid(q)+'</div><div class="vqo">'+o.map(k=>'<button class="vqb" data-k="'+k+'">'+vqOp(q,q.o[k])+'</button>').join('')+'</div></div>';
 const au=q.au||(q.cmp?VQB.W[q.cmp][1]:q.tile?'s_'+q.tile:''),x=B().querySelector('.ex');if(au&&x){const eb=earBtn(au);eb.textContent='🔊 再聽一次';x.appendChild(eb)}
 const pick=k=>{if(!G||G.lock===G.q)return;const b=B().querySelector('.vqb[data-k="'+k+'"]');if(b)b.classList.add(k?'no':'ok');answer(k===0,vqInf(q,k))};qsa(B(),'.vqb').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
 begin(GM.vw.T,()=>vqInf(q,null));G.hk={ok:()=>pick(0),no:()=>pick(1)};if(au)play1(au)}
/* 綠底答錯頁（老師 2026-12-25：一秒看出哪一個是正確答案：整塊亮黃、最大；你選的小、暗、紅）*/
function vqNo(info){return new Promise(async res=>{const q=info.vq,f=$('#fb');f.className='no vqf';f.hidden=false;f.dataset.au=info.au||'';const L1=q.st===1;
 f.innerHTML='<h2>'+(info.yours==null?'⏰ 時間到':'❌ 再看一次')+'</h2><div class="vqr"><div class="yes"><small>✔ 正確答案</small><div>'+vqOp(q,q.o[0])+(q.ot==='W'&&(VQB.W[q.o[0]]||[])[3]?'<span class="vqe">'+VQB.W[q.o[0]][3]+'</span>':'')+'</div></div>'+(info.oi?'<div class="mine"><small>✖ 你選的</small><div>'+vqOp(q,q.o[info.oi])+'</div></div>':'')+'</div>'+
  '<div class="vqy">'+vqWhy(q.why)+'</div><div class="vqx">'+wordBoxHTML(info)+(info.zh?'<b class="z">'+info.zh+'</b>':'')+'</div><button class="btn go" id="fbGo" disabled>🔊 聽 …</button>';
 const go=$('#fbGo'),live=()=>f.contains(go)&&!f.hidden;if(window.__PHFAST&&!window.__PHFB){f.hidden=true;res();return}
 if(L1){await say(info.au);await wait(350)}else await readWord(info.spec,info.au,f);if(!live())return;await wait(300);await say(info.au);if(!live())return;go.disabled=false;go.textContent='▶ 下一題';go.onclick=()=>{f.hidden=true;res()}})}
/* 結束頁：每一關對幾題（哪一關不熟 ➜ 再看那一組動畫）*/
const _endV=end;end=async function(){const g=G,p=_endV();if(g&&g.k==='vw'&&g.vs){const pn=B().querySelector('.pnl'),N=g.N,sc=Math.round(g.ok/N*1000)/10,pv=g.rh&&g.rh.length?g.rh[g.rh.length-1].s:null,by={};g.vs.forEach((q,i)=>{const b=by[q.st]=by[q.st]||[0,0];b[1]++;if(g.Q[i]&&g.Q[i][0])b[0]++});
 if(!g.rdone){g.rdone=1;RND.done(g.rk,phRndId(),{s:sc,ok:g.ok,n:N},g.wrong.map(w=>w.idx));LS.s('vqseen',LS.g('vqseen',[]).concat(g.vs.map(q=>q.id)).slice(-70))}
 if(pn){pn.insertAdjacentHTML('afterbegin','<div class="skan vqa"><div class="skt">📊 5 關，每一關對幾題</div>'+Object.keys(by).map(s=>{const v=by[s],r=Math.round(v[0]/v[1]*100);return '<div class="skr"><span><i class="'+(r===100?'ok':'')+'">'+VWL[s-1]+'</i>'+VQB.st[s-1]+'</span><span class="skb"><i class="'+(r>=80?'hi':r>=60?'mid':'lo')+'" style="width:'+Math.max(4,r)+'%"></i></span><b>'+v[0]+' ／ '+v[1]+'</b>'+(r<100&&!g.live?'<button class="btn" data-vqa="'+VWG[s-1][2][0][0]+'">🎬 再看動畫</button>':'<span></span>')+'</div>'}).join('')+'</div>');if(g.rn>1)pn.insertAdjacentHTML('afterbegin',RND.head(g.rn,pv,sc))}}return p};
/* 首頁最上面那一大塊（_map_road.js rdDraw 叫它；nx() ＝ RDL 的下一個號碼）*/
/* 🗺️ 學習地圖（老師 113、115：1 ➜ 2 ➜ 3 ➜ 複習；4 ➜ 5 ➜ 6 ➜ 複習；大複習；7 ➜ 8 ➜ 複習；總複習；每一排最後 ＝ 一個 25 題闖關）；#ani、#snd 下半部用同一張。下一個該學的 ＝ 亮；做過 ＝ ✔；不鎖 */
let V8ON=1;   /* 5 個「25 題 次第闖關」（_map_v8.js）；0 ＝ 只有總複習有 25 題 */
const v8go=n=>n&&(V8ON||n===5)?n:0,k8dn=()=>LS.g('vwdn',[]),k8q=n=>{const r=RND.get(phRndT('vw'+n),phRndId());return r&&r.n?r.n:0};
/* 封面 ＝ 原本的卡片（老師 2026-12-27 訊息 120：「母音家族，請採用原本已經很棒的 [ㄝ 家族]、[一家族]、[ㄜ 家族]... 這樣簡潔、秒懂的封面」）：大字的名字＋下面幾個例字，**不放別的注音**。
 * 從左到右、從上到下 ＝ 老師的次第：1 2 3 複習 ／ 4 5 6 複習 ／ 大複習 7 8 複習 ／ 總複習；複習的卡片裡面有兩顆：🎬 動畫、🏁 25 題 */
const K8E={fa1:'cat　bed　pig',fa2:'bed　cake　sad',fa3:'he　fish　cute',fa4:'room　book',fa5:'cup　no　bird',fa6:'tall　boy　short',fa7:'not　car　bike',fa8:'park　bird　hair'};
function k8Map(){const D=k8dn(),fa=x=>'<button class="rdb v k8f'+(D.indexOf(x[0])>=0?' ok':'')+'" data-k8="'+x[0]+'"><i>'+x[0].slice(2)+'</i><b>'+x[1]+'</b><small>'+K8E[x[0]]+'</small></button>',
  rv=(x,n)=>'<div class="k8r8'+(n===5?' z':'')+'"><b>'+(n===5?'🏆 ':'🔁 ')+x[1]+'</b><span><button data-k8="'+x[0]+'"'+(D.indexOf(x[0])>=0?' class="ok"':'')+'>🎬 動畫</button>'+(v8go(n)?'<button class="q'+(k8q(n)>0?' ok':'')+'" data-vq="'+n+'">🏁 25 題</button>':'')+'</span></div>';
 return '<div class="k8map">'+VWM.map((r,i)=>r.map(x=>/^rv/.test(x[0])?rv(x,i+1):fa(x)).join('')).join('')+'</div>'}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-k8]');if(!c)return;e.stopPropagation();const n=RDL.findIndex(x=>x[2]===c.dataset.k8);if(n<0)return;tab('ani');rdGo(n)},true);
/* 首頁最上面那一大塊（_map_road.js rdDraw 叫它；nx() ＝ RDL 的下一個號碼）*/
function vwHome(nx,sn){return '<div class="rdst s0"><div class="rdt"><i>⭐</i><b>母音 a e i o u</b><em>最重要：母音 ➜ 三個字母的字 ➜ 課本單字</em></div><div class="vwgs">'+VWG.map((g,i)=>{const h='<div class="vwgt"><i>'+(i+1)+'</i><b>'+g[0]+'</b><small>'+g[1]+'</small></div>';if(i===3){g[2].forEach(()=>nx());return '<div class="vwg g4">'+h+k8Map()+'</div>'}return '<div class="vwg g'+(i+1)+'">'+h+'<div class="rdbs">'+g[2].map(x=>'<button class="rdb v'+(sn.indexOf(x[0])>=0?' ok':'')+'" data-rd="'+nx()+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>').join('')+'</div></div>'}).join('')+'</div></div>'}
