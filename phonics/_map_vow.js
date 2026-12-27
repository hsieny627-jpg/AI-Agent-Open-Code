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
function vwPic(w){const P=typeof RDPIC!=='undefined'&&RDPIC[w]||'';if(P.indexOf('ph:')===0)return '<img src="pic/'+P.slice(3)+'.jpg" alt="">';if(/^<(rect|g|path)/.test(P))return '<svg class="vwsv" viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">'+P+'</svg>';if(P.indexOf('<svg')===0)return '<span class="em sv">'+P+'</span>';return '<span class="em'+(/👉/.test(P)?' two':'')+'">'+(P||(VQB.W[w]||[])[3]||'')+'</span>'}
function vwZh(w){return (typeof RDZH!=='undefined'&&RDZH[w])||(VQB.W[w]||[])[2]||''}
/* 大小：把 #stage 當成一張投影片 */
function vwFit(){const s=$('#stage');if(!s||!s.classList.contains('vwsl'))return;const m=$('main'),c=qs($('#s_ani'),'.ctl:not(.top)');s.style.height='';const top=s.getBoundingClientRect().top-m.getBoundingClientRect().top+m.scrollTop,h=Math.max(300,m.clientHeight-top-(c?c.offsetHeight+16:70)-12),w=s.clientWidth-8,pt=innerHeight>innerWidth;
 s.style.height=h+'px';s.classList.toggle('vwpt',pt);s.style.setProperty('--u',(pt?Math.min(w/60,(h-10)/78):Math.min(w/100,(h-10)/52)).toFixed(2)+'px')}
addEventListener('resize',()=>setTimeout(vwFit,60));
/* 每一段動畫用的小工具：換一段（TOK 變了）就停 */
function vwT(me,root){const ck=()=>{if(me!==TOK)throw VWX},T={ck,FA:FAST,async w(ms){await wait(ms);ck()},async s(f,gap){ck();while(PAUSED){await wait(100);ck()}await say(f);ck();await wait(gap==null?180:gap);ck()},
  c(h){const c=qs(root,'.vwc');c.innerHTML=h;c.classList.remove('in');void c.offsetWidth;c.classList.add('in')},h(h){qs(root,'.vwh').innerHTML=h},
  m(n){const k=qs(root,'.vwm');if(!k)return;qs(k,'b').textContent=n;qsa(k,'i').forEach((e,i)=>e.classList.toggle('on',i<n));k.classList.remove('up');void k.offsetWidth;k.classList.add('up')}};return T}
async function vwPlay(k){const V=VWA[k],root=$('#stage'),me=++TOK;PAUSED=false;if($('#aPause')){$('#aPause').textContent='⏸️ 暫停';$('#aPause').classList.remove('on')}
 root.className='pnl vwsl '+(V.c||'');root.innerHTML='<div class="vwh">'+V.h+'</div><div class="vwb"></div><div class="vwf"><div class="vwc"></div>'+(V.m!=null?'<div class="vwm" title="課本單字"><span>課本單字 <b>'+V.m+'</b>／'+VWALL+'</span><u>'+Array.from({length:VWALL},(_,i)=>'<i'+(i<V.m?' class="on"':'')+'></i>').join('')+'</u></div>':'')+'</div>';vwFit();
 try{await V.run(qs(root,'.vwb'),vwT(me,root),root);root.classList.add('done');return true}catch(e){if(e!==VWX)throw e;return false}}
/* ══ 1 母音 ══ */
const VWFACE={a:['M150 130C140 105 95 105 92 145C90 185 140 190 150 150','M150 118L150 172C150 186 158 188 166 182'],e:['M250 148L312 148C312 108 252 104 250 148C250 192 300 194 314 172'],i:['M206 178L206 236','M206 150L206 151'],o:['M206 262C170 262 160 312 206 314C252 312 242 262 206 262'],u:['M60 120C60 250 90 370 206 372C320 370 340 250 350 120L352 330C356 350 370 356 384 350']};
async function vwFace(B,T){B.innerHTML='<div class="vwfc"><svg viewBox="28 84 372 306">'+VWL.map(l=>VWFACE[l].map(d=>'<path data-l="'+l+'" d="'+d+'"/>').join('')).join('')+'</svg></div><div class="vwf5"><div class="vwfr">'+VWL.map(l=>'<b data-l="'+l+'">'+l+'</b>').join('')+'</div><div class="vwf2"><p><i>1</i>'+vwTL+'<span>怎麼寫</span></p><p><i>2</i>'+vwTS+'<span>怎麼唸</span></p></div></div>';
 const P=qsa(B,'path');P.forEach(p=>{const n=Math.ceil(p.getTotalLength())+4;p.dataset.n=n;p.style.strokeDasharray=n;p.style.strokeDashoffset=n});await T.w(300);T.c('母音字母只有 5 個，剛好是一張臉');await T.w(700);
 const nm={a:'左邊的眼睛',e:'右邊的眼睛',i:'鼻子',o:'嘴巴',u:'臉'};
 for(const l of VWL){T.c('<b class="v">'+l+'</b> ＝ '+nm[l]);for(const p of P.filter(p=>p.dataset.l===l)){const n=+p.dataset.n,ms=T.FA?1:Math.min(1500,Math.max(160,n*2.6))*SLOW;p.style.transition='stroke-dashoffset '+ms+'ms linear';p.style.strokeDashoffset='0';await T.w(ms/SLOW+60)}const b=qs(B,'.vwfr b[data-l="'+l+'"]');b.classList.add('on','hot');await T.s('s_'+VWN[l],260);b.classList.remove('hot')}
 T.c('記住這張臉，就記住 5 個母音字母');await T.w(1500);T.c('每一個英文單字，都有母音的聲音');await T.w(1300);qs(B,'.vwf2').classList.add('on');T.c('母音要學兩樣：① 字母怎麼寫　② 聲音怎麼唸');await T.w(1800)}
async function vwName(B,T){B.innerHTML='<div class="vwdog"><div class="pf"><img src="pic/dog.jpg" alt=""></div><div class="dl"><p>'+vwTN+'<b>狗　dog</b></p><p>'+vwTS+'<b>汪汪！</b></p></div></div>';const D=qsa(B,'.dl p');await T.w(300);T.c('狗有「名字」');D[0].classList.add('on');await T.s('bk_dog',500);T.c('狗也有「聲音」');D[1].classList.add('on');await T.w(1400);T.c('母音字母也一樣：有名字，也有聲音');await T.w(1500);
 B.innerHTML='<div class="vwtb"><div class="hd"><span>'+vwTL+'</span><span>'+vwTN+'</span><span>'+vwTS+'</span></div>'+VWL.map(l=>'<div class="rw5" data-l="'+l+'"><span class="lt"><b>'+l+'</b></span><span class="nm">'+tileHTML(VWN[l])+'</span><span class="sd">'+tileHTML(VWS[l])+'<em>？</em></span></div>').join('')+'</div>';
 const R=qsa(B,'.rw5');for(let i=0;i<5;i++){const r=R[i],l=VWL[i];r.classList.add('l');if(i===0)T.c('看到字母 <b class="v">'+l+'</b>');await T.w(i?200:700);T.c('<b class="v">'+l+'</b> 的'+vwTN);r.classList.add('n','hn');await T.s('s_'+VWN[l],160);r.classList.remove('hn');T.c('<b class="v">'+l+'</b> 的'+vwTS);r.classList.add('s','hs');await T.s('s_'+VWS[l],320);r.classList.remove('hs')}
 await T.w(500);T.c('換你：看字母，想一想它的'+vwTS);R.forEach(r=>r.classList.add('q'));await T.w(900);for(let i=0;i<5;i++){const r=R[i];r.classList.add('ask');await T.w(1500);r.classList.remove('q','ask');r.classList.add('hs');await T.s('s_'+VWS[VWL[i]],260);r.classList.remove('hs')}
 T.c('唸三個字母的字，用的是「聲音」');await T.w(1600)}
/* ══ 2 三個字母的字 ══ */
const VWP3=[['d','a','p','d-ae-p'],['n','e','x','n-eh-ks'],['j','i','k','j-ih-k'],['m','o','l','m-aa-l'],['h','u','v','h-uh-v']];
async function vwMid(B,T){B.innerHTML='<div class="vwp3">'+VWP3.map((x,i)=>'<div class="p3" data-i="'+i+'"><i>'+(i+1)+'.</i><span class="w3"><b class="c">'+x[0]+'</b><b class="v">'+x[1]+'</b><b class="c">'+x[2]+'</b></span><span class="ar">➜</span><span class="an"><b>'+x[1]+'</b><u>＝</u><span class="bk">'+tileHTML(VWS[x[1]])+'</span></span></div>').join('')+'</div>';const R=qsa(B,'.p3');await T.w(300);T.c('這 5 個是練習用的字，沒有意思，只練聲音');for(const r of R){r.classList.add('in');await T.w(120)}await T.w(700);
 for(let i=0;i<5;i++){const x=VWP3[i],r=R[i];r.classList.add('ask');T.c(i?'中間的 <b class="v">'+x[1]+'</b>，是什麼聲音？':'先看中間：<b class="v">a</b> 是什麼聲音？想一想');await T.w(i?1500:2000);r.classList.add('ok');r.classList.remove('ask');await T.s('s_'+VWS[x[1]],320)}
 await T.w(300);T.c('把三個聲音合起來唸');for(let i=0;i<5;i++){const r=R[i];r.classList.add('all');await T.s(VWP3[i][3],300);r.classList.remove('all')}
 T.c('後面有子音 ➜ 中間的母音唸「聲音」');await T.w(1700)}
const VWB3=[['b.a.d','b-ae-d','','不好的','👎'],['c.a.t','bk_cat','cat'],['y.e.s','bk_yes','yes'],['p.i.g','p-ih-g','pig'],['n.o.t','bk_not','not'],['c.u.p','k-uh-p','cup']];
async function vwBub(B,T){for(let k=0;k<VWB3.length;k++){const x=VWB3[k],L=[];parse(x[0]).forEach(S=>S.forEach(b=>b.ch.forEach(c=>L.push({l:c.l,t:c.t,cd:!!b.coda,v:b.type!=='c'}))));
  B.innerHTML='<div class="vwbd"><div class="vwb3">'+L.map((c,i)=>'<div class="vwl3 '+(c.v?'v':i?'e':'c')+'"><div class="vwbu">'+tileHTML(c.t,c.cd)+'</div><b>'+c.l+'</b>'+vwTL+'</div>').join('')+'</div><div class="pz3"><div class="pc">'+(x[2]?vwPic(x[2]):'<span class="em">'+x[4]+'</span>')+'</div><b>'+(x[2]?vwZh(x[2]):x[3])+'</b></div></div>';const E=qsa(B,'.vwl3');T.c(k?'一個字母，一個聲音':'每一個<span class="vwtl">字母</span>，都有自己的<span class="vwts">聲音</span>');await T.w(k?250:900);
  for(let i=0;i<L.length;i++){E[i].classList.add('on','hot');await T.s(auOf(L[i].t,L[i].cd),k?90:260);E[i].classList.remove('hot')}
  T.c('三個聲音合起來');const all=n=>{E.forEach(e=>e.classList.toggle('hot',n));qs(B,'.vwb3').classList.toggle('vwgl',n)};all(true);await T.s(x[1],200);all(false);qs(B,'.pz3').classList.add('on');await T.w(k?500:700);all(true);await T.s(x[1],k?350:600);all(false)}
 T.c('三個字母的字，你會唸了！');await T.w(1300)}
/* 👂 只用耳朵：整個字 ➜ 只聽母音 ➜ 是哪一個字母 */
async function vwHear(B,T,L,cards){for(let k=0;k<L.length;k++){const w=L[k],T0=pcV(w),bx=[];T0.sp.forEach(s=>parse(s).forEach((S,si)=>S.forEach(b=>bx.push(b))));
  B.innerHTML='<div class="vwhr"><div class="hrt"><div class="hre">👂</div><div class="hrb">'+bx.map((b,i)=>'<div class="hb '+(b.type==='c'?'c':b.type==='g'?'g':'v')+(b.rr?' rr':'')+'" data-i="'+i+'"><b>'+b.ch.map(c=>'<span class="'+(c.nm?'n':c.sil?'g':'')+'">'+c.l+'</span>').join('')+'</b><em>？</em><div class="ht">'+b.ch.map(c=>c.t&&!c.sil?tileHTML(c.t,b.coda):'').join('')+'</div></div>').join('')+'</div><div class="hrp"><div class="pc">'+vwPic(w)+'</div><b>'+vwZh(w)+'</b></div></div><div class="hrc">'+cards.map(c=>'<span data-c="'+c+'">'+c+'</span>').join('')+'</div></div>';
  const E=qs(B,'.hre'),H=qsa(B,'.hb');T.c('① 先聽整個字');await T.w(k?300:700);E.classList.add('on');await T.s(T0.au,250);E.classList.remove('on');
  for(let i=0;i<bx.length;i++){const b=bx[i];if(b.type==='c'||b.type==='g')continue;const rr=bx[i+1]&&bx[i+1].rr,card=rr?b.ch[0].l+'r':b.ch[0].l==='a'&&bx[i+1]&&bx[i+1].ch[0].l==='ll'?'all':b.ch.map(c=>c.l).join(''),tk=rr?({ar:'ar',or:'or'}[card]||'er'):b.ch[0].t,h=[H[i]].concat(rr?[H[i+1]]:[]);
   T.c('② 只聽母音的聲音');await T.w(300);h.forEach(e=>e.classList.add('t','hot'));await T.s('s_'+tk,350);T.c('③ 這個聲音，是哪一個字母？');h.forEach(e=>e.classList.add('q'));await T.w(k<2?1700:1300);const cd=qs(B,'.hrc span[data-c="'+card+'"]');if(cd)cd.classList.add('on');h.forEach(e=>{e.classList.remove('q');e.classList.add('ok')});await T.w(700);h.forEach(e=>e.classList.remove('hot'));if(cd)cd.classList.remove('on')}
  H.forEach(e=>e.classList.add('t','ok'));T.c('④ 整個字');const all=n=>{H.forEach(e=>e.classList.toggle('hot',n));qs(B,'.hrb').classList.toggle('vwgl',n)};all(true);await T.s(T0.au,150);all(false);qs(B,'.hrp').classList.add('on');await T.w(550);all(true);await T.s(T0.au,350);all(false)}
 T.c('聽出母音的聲音 ➜ 就知道是哪一個母音字母');await T.w(1500)}
/* ══ 3 課本 25 個單字：只看母音的後面 ══
 * V ＝ [[母音是第幾個方框, [後面是哪幾個方框], 後面是什麼, 唸什麼, 這時候的一句話], …]；'' ＝ 輕輕唸的，不特別教 */
const VWR={co:['子音','「聲音」'],en:['沒有字母了','「名字」'],me:['最後有 e','「名字」'],vv:['第二個母音','「名字」'],yy:['y 在最後','一'],r:['r','母音和 r 一起唸'],ll:['ll','ㄛ'],ng:['ng','ㄛ'],oo:['兩個 o','ㄨ']},vwSay=t=>/^母音/.test(t)?t:'唸'+(/^「/.test(t)?t:' '+t);
const VWW={sad:[[1,[2],'co']],yes:[[1,[2],'co']],not:[[1,[2],'co']],cat:[[1,[2],'co']],thin:[[1,[2],'co']],fish:[[1,[2],'co']],dog:[[1,[2],'co']],rabbit:[[1,[2],'co'],[3,[4],'co']],kitchen:[[1,[2],'co'],[3,[4],'']],
 he:[[1,[],'en']],she:[[1,[],'en']],no:[[1,[],'en']],happy:[[1,[2],'co'],[3,[],'yy']],angry:[[0,[1],'co'],[3,[],'yy']],cake:[[1,[3],'me']],tired:[[1,[3],'me']],rain:[[1,[1],'vv']],
 car:[[1,[2],'r']],short:[[1,[2],'r']],bird:[[1,[2],'r']],turtle:[[1,[2],'r'],[4,[],'']],where:[[1,[2],'r']],tall:[[1,[2],'ll']],strong:[[1,[2],'ng']],room:[[1,[1],'oo']],bedroom:[[1,[2],'co'],[4,[4],'oo']],bathroom:[[1,[2],'co'],[4,[4],'oo']],'living room':[[1,[2],'co'],[3,[4],'co'],[6,[6],'oo']],'dining room':[[1,[],'en'],[3,[4],'co'],[6,[6],'oo']],
 mop:[[1,[2],'co']],lake:[[1,[3],'me']],corn:[[1,[2],'r']]};
const VWNEW={mop:['m.o.p','m-aa-p','拖把','🧹'],lake:['l.a!=ai.k.e~','l-ai-k','湖','🏞️'],corn:['c.or.n','k-or-n','玉米','🌽']};
function pcV(w){if(CHAIN[w]||/ room$/.test(w)&&CHAIN[w])return pcParts(w);const x=VWNEW[w]||VQB.W[w];return {sp:[x[0]],au:x[1]}}
/* 一個字：找母音 ➜ 看後面 ➜ 唸 ➜ 整個字＋圖＋中文。slow ＝ 每一步都說明 */
async function vwOne(B,T,w,slow,o){o=o||{};const P=pcV(w),V=VWW[w];qs(B,'.vwwd').innerHTML='<div class="vwwb"><div class="wrow vww">'+P.sp.map(s=>wordHTML(s,{dots:0,hideT:1})).join('<span class="wsp"></span>')+'<div class="vwend">沒有了</div></div></div><div class="pz4"><div class="pc">'+(VWNEW[w]?'<span class="em">'+VWNEW[w][3]+'</span>':vwPic(w))+'</div><b>'+(VWNEW[w]?VWNEW[w][2]:vwZh(w))+'</b></div>';
 const X=qsa(B,'.vwwd .bx'),end=qs(B,'.vwend'),st=n=>qsa(B,'.vwst span').forEach((e,i)=>e.classList.toggle('on',i===n));X.forEach(b=>{if(b.classList.contains('n')||b.classList.contains('g'))b.classList.add('pre')});{const e2=V.some(v=>v[2]==='en'||v[2]==='yy');if(e2)end.classList.add('on');vwWFit(B);if(e2)end.classList.remove('on')}await T.w(slow?700:280);
 for(const v of V){const b=X[v[0]],R=VWR[v[2]],bh=v[1].map(i=>X[i]),tl=qsa(b,'.tl:not(.sl0)').concat(v[2]==='r'?qsa(X[v[0]+1],'.tl'):[]),tk=v[2]==='r'?null:(qs(b,'.tl[data-t]')||{dataset:{}}).dataset.t;
  st(0);b.classList.add('vq');if(slow)T.c('① 找母音：<b class="v">'+(qs(b,'.L').textContent)+'</b>');await T.w(slow?1000:240);
  if(R){st(1);if(v[2]==='en'||v[2]==='yy')end.classList.add('on');bh.forEach((e,i)=>{e.classList.add('bh');if(i===bh.length-1)e.insertAdjacentHTML('beforeend','<span class="vwbh">'+(v[2]==='vv'?'第二個母音':R[0])+'</span>')});T.c((slow?'② 看後面：':'後面：')+'<b>'+R[0]+'</b> ➜ '+vwSay(R[1]));await T.w(slow?1300:420)}
  st(2);b.classList.remove('pre');if(v[2]==='me'||v[2]==='vv')X.forEach(e=>{if(e.classList.contains('g'))e.classList.remove('pre')});tl.forEach(e=>e.classList.remove('hide'));b.classList.add('hot');if(v[2]==='r')X[v[0]+1].classList.add('hot');
  const a=v[2]==='r'?'s_'+({bird:'er',turtle:'er',short:'or',car:'ar',corn:'or',where:'eh'}[w]||'er'):auOf(tk,b.classList.contains('c'));await T.s(a,slow?300:90);b.classList.remove('hot','vq');if(v[2]==='r')X[v[0]+1].classList.remove('hot');bh.forEach(e=>e.classList.remove('bh'));qsa(B,'.vwbh').forEach(e=>e.remove());end.classList.remove('on')}
 X.forEach(e=>e.classList.remove('pre'));qsa(B,'.vwwd .tl').forEach(e=>e.classList.remove('hide'));const wh=qs(B,'.vww'),all=n=>{X.forEach(e=>e.classList.toggle('hot',n));wh.classList.toggle('vwgl',n)};all(true);await T.s(P.au,60);all(false);qs(B,'.pz4').classList.add('on');st(-1);await T.w(slow?700:450);/* 老師訊息 112：圖和中文出來以後，再唸一次整個字（字和外框一起發亮）*/all(true);await T.s(P.au,slow?350:120);all(false);
 if(!o.no){const c=H('span','vwcp','<b>'+w+'</b>');c.dataset.w=w;qs(B,'.vwls').appendChild(c);if(o.n!=null)T.m(o.n)}await T.w(slow?300:160)}
function vwWFit(B){const f=qs(B,'.vwwb'),w=f&&qs(f,'.wrow');if(!w)return;w.style.transform='';const k=Math.min(1,(f.clientWidth-4)/w.scrollWidth);if(k<1)w.style.transform='scale('+k.toFixed(3)+')'}
const vwWB=(rule,steps)=>'<div class="vwws"><div class="vwru">'+rule+'</div>'+(steps?'<div class="vwst"><span>① 找母音</span><span>② 看後面</span><span>③ 唸出來</span></div>':'')+'<div class="vwwd"></div><div class="vwls"></div></div>';
const vwRu=(a,b,c)=>'<span>'+a+'</span><i>➜</i><b class="'+(c||'')+'">'+b+'</b>';
async function vwCo(B,T){B.innerHTML=vwWB(vwRu('母音的後面是<b>子音</b>','唸「聲音」','s'));const L=['sad','yes','not','cat','thin','fish','dog','rabbit','kitchen'];await T.w(500);T.c('看課本單字，先找母音，再看它的後面');await T.w(1400);for(let i=0;i<L.length;i++)await vwOne(B,T,L[i],i<2,{n:i+1});T.c('課本單字裡，藏著三個字母的字。9 個字，會唸了！');await T.w(2000)}
async function vwNm(B,T){B.innerHTML=vwWB(vwRu('母音的後面<b>沒有字母了</b>','唸「名字」','n'));await T.w(500);await vwOne(B,T,'he',1,{n:10});await vwOne(B,T,'she',0,{n:11});await vwOne(B,T,'no',0,{n:12});
 const ru=h=>{const r=qs(B,'.vwru');r.innerHTML=h;r.classList.remove('in');void r.offsetWidth;r.classList.add('in')};ru(vwRu('<b>y</b> 在最後，也是母音','唸 一','y'));await T.w(700);await vwOne(B,T,'happy',0,{n:13});await vwOne(B,T,'angry',0,{n:14});
 ru(vwRu('最後有 <b>e</b>（e 不發音）','常常唸「名字」','n'));await T.w(700);await vwOne(B,T,'cake',1,{no:1});await vwOne(B,T,'tired',0,{n:15});ru(vwRu('<b>兩個母音</b>在一起','第一個常常唸「名字」','n'));await T.w(700);await vwOne(B,T,'rain',1,{no:1});T.c('唸名字的有 3 種：在最後、最後有 e、兩個母音在一起');await T.w(2200)}
async function vwRr(B,T){B.innerHTML=vwWB(vwRu('母音的後面是 <b>r</b>','母音和 r 一起唸','r'));await T.w(500);T.c('cat 的 t 換成 r，a 的聲音就變了');await vwOne(B,T,'cat',0,{no:1});await vwOne(B,T,'car',1,{no:1});const L=['short','bird','turtle','where'];for(let i=0;i<4;i++)await vwOne(B,T,L[i],i===0,{n:16+i});T.c('ir 和 ur 的聲音一樣');await T.w(1900)}
async function vwTm(B,T){B.innerHTML=vwWB(vwRu('這些字母<b>住在一起</b>','有自己的聲音','t'));await T.w(500);await vwOne(B,T,'tall',1,{n:20});await vwOne(B,T,'strong',0,{n:21});await vwOne(B,T,'room',1,{no:1});const L=['bedroom','bathroom','living room','dining room'];for(let i=0;i<4;i++)await vwOne(B,T,L[i],0,{n:22+i});B.innerHTML='<div class="vwwin"><h3>🎉 課本 25 個單字，全部會唸了！</h3><div>'+[3,4].map(g=>RDW[g].map(x=>'<span>'+x[0]+'</span>').join('')).join('')+'</div></div>';const E=qsa(B,'.vwwin span');for(const e of E){e.classList.add('on');await T.w(70)}T.c('方法只有一個：找母音 ➜ 看後面 ➜ 唸出來');await T.w(2400)}
/* ══ 4 母音家族 ══ 每一家：① 開頭的聲音一樣（ㄝ、ㄝ＋一、ㄝ＋ㄚ、ㄝ＋ㄠ：小的先唸）② 放進同一個框 b＿d，只換中間的母音 ③ 每一個聲音最常見的寫法＋真的字（📘 ＝ 課本單字）④ 藏起來想一想 ➜ 公布
 * F ＝ {z 家族的第一個聲音, L:[[聲音, 拆成哪兩個注音, [框裡的字, 聲音檔], [[寫法, 例字, 在字的哪裡], …]], …]} */
const VWF={vf1:{z:'ㄝ',L:[['eh','',['b.e.d','b-eh-d'],[['e','bed'],['e','yes']]],['ai','ㄝ一',['b.a!=ai.d.e~','b-ai-d'],[['a_e','cake','常在中間'],['ai','rain','常在中間'],['ay','day','常在最後']]],['ae','ㄝㄚ',['b.a.d','b-ae-d'],[['a','sad'],['a','cat']]],['ou','ㄝㄠ',['b.ow=ou','b-ou'],[['ou','house','常在中間'],['ow','cow','常在最後']]]]},
 vf2:{z:'一',L:[['ee','',['b.e!=ee.d.e~','b-ee-d'],[['e','he','短的字，在最後'],['ee','bee'],['ea','tea'],['y','happy','長的字，在最後']]],['ih','一ㄜ',['b.i.d','b-ih-d'],[['i','fish'],['i','thin']]],['yu','一ㄨ',['b.u!=yu.d.e~','b-yu-d'],[['u_e','cute','常在中間']]]]},
 vf3:{z:'ㄨ',L:[['uu','',['b.oo.t','b-uu-t'],[['oo','room'],['oo','bedroom']]],['oo','ㄨㄜ',['b.oo=oo.k','b-oo-k'],[['oo','book'],['oo','good']]]]},
 vf4:{z:'ㄜ',L:[['uh','',['b.u.t','b-uh-t'],[['u','cup'],['u','bus']]],['oa','ㄜㄨ',['b.o!=oa.t.e~','b-oa-t'],[['o','no','在最後'],['o_e','nose','常在中間'],['oa','boat','常在中間'],['ow','snow','常在最後']]],['er','ㄜㄦ',['b.ir.d','bk_bird'],[['ir','bird'],['ur','turtle'],['er','her']]]]},
 vf5:{z:'ㄚ',L:[['aa','',['b.o.d','b-aa-d'],[['o','not'],['o','dog']]],['ar','ㄚㄦ',['b.ar.d','b-ar-d'],[['ar','car'],['ar','park']]]]},
 vf6:{z:'',L:[['ao','',['b.a=ao.ll','w_ball'],[['all','tall'],['ong','strong']]],['or','ㄛㄦ',['b.or.d','b-or-d'],[['or','short'],['or','fork']]],['oy','ㄛ一',['b.oy','b-oy'],[['oy','boy'],['oy','toy']]],['ii','',['b.i!=ii.d.e~','b-ii-d'],[['i_e','bike','常在中間'],['y','my','短的字，在最後']]]]}};
const vwBK=new Set([].concat(RDW_W(3),RDW_W(4)));function RDW_W(g){return g===3?['sad','not','yes','he','she','no','thin','tall','short','strong','happy','angry','tired']:['cat','dog','fish','bird','rabbit','turtle','bedroom','bathroom','kitchen','dining room','living room','where','room']}
const vwSp=(l,t)=>/_e$/.test(l)?'<b class="n">'+l[0]+'</b><b class="g">_e</b>':/^(ai|ay|ee|ea|oa)$/.test(l)||l==='ow'&&t==='oa'?'<b class="n">'+l[0]+'</b><b class="g">'+l[1]+'</b>':(l==='o'&&t==='oa')||(l==='e'&&t==='ee')?'<b class="n">'+l+'</b>':/^[aeiou]r$/.test(l)?'<b class="v">'+l[0]+'</b><b class="r">r</b>':l==='all'?'<b class="v">a</b><b class="c">ll</b>':l==='ong'?'<b class="v">o</b><b class="c">ng</b>':'<b class="v">'+l+'</b>';
async function vwFam(B,T,F){const L=F.L,zf=z=>'<span class="tl z1">'+z+'</span>';
 B.innerHTML='<div class="vwfa n'+L.length+'">'+L.map((x,i)=>'<div class="fc" data-i="'+i+'"><div class="fp">'+(x[1]?zf(x[1][0])+'<u>＋</u>'+zf(x[1][1]):'')+'</div><div class="ft">'+tileHTML(x[0])+'</div><div class="fb">'+vwTx(x[2][0])+'</div></div>').join('')+'</div>';const C=qsa(B,'.fc');await T.w(300);
 T.c(F.z?'這一家的聲音，開頭都是 '+F.z:'其他常見的母音聲音');await T.w(1000);
 for(let i=0;i<L.length;i++){const c=C[i],x=L[i];if(x[1]){c.classList.add('p');T.c(x[1][0]+' ＋ '+x[1][1]+'：小的先唸');await T.w(900);c.classList.add('m')}else T.c('先聽聲音');c.classList.add('t','hot');await T.s('s_'+x[0],320);c.classList.remove('hot')}
 T.c('同一個框，只換中間的母音');await T.w(500);for(let i=0;i<L.length;i++){const c=C[i];c.classList.add('b','hot');await T.s(L[i][2][1],220);c.classList.remove('hot')}
 await T.w(900);
 B.innerHTML='<div class="vwsm s'+L.length+'">'+L.map((x,i)=>'<div class="sm" data-i="'+i+'"><div class="st1">'+tileHTML(x[0])+'</div><div class="sl n'+x[3].length+'">'+x[3].map((c,j)=>'<div class="vwsc'+(vwBK.has(c[1])?' bk':'')+'" data-j="'+j+'"><span class="lt">'+vwSp(c[0],x[0])+'</span><span class="wd">'+vwTx(pcV(c[1]).sp.slice(0,1).join(''))+'<em>'+((VQB.W[c[1]]||[])[3]||vwPic(c[1]))+'</em></span>'+(c[2]?'<small>'+c[2]+'</small>':'')+'<u>？</u></div>').join('')+'</div></div>').join('')+'</div>';qs(B,'.vwsm').vwL=L;
 const R=qsa(B,'.sm');R.forEach(r=>r.classList.add('s'));T.c('每一個聲音，最常見的寫法（📘 ＝ 課本單字）');await T.w(1100);
 for(let i=0;i<L.length;i++){const r=R[i],x=L[i],W=x[3];r.classList.add('hot');const E=qsa(r,'.vwsc');for(let j=0;j<E.length;j++){const c=W[j],nw=!j||W[j-1][0]!==c[0];if(nw)T.c('寫成 <span class="vwx">'+vwSp(c[0],x[0])+'</span>'+(c[2]?'（'+c[2]+'）':''));E[j].classList.add('on','hot');await T.w(nw?380:120);await T.s(pcV(c[1]).au,160);E[j].classList.remove('hot')}r.classList.remove('hot')}
 const M=L.map((x,i)=>[x,i]).filter(z=>new Set(z[0][3].map(c=>c[0])).size>1);if(M.length){T.c('想一想：這個聲音，有哪幾種寫法？');M.forEach(z=>R[z[1]].classList.add('q'));await T.w(700);for(const z of M){const r=R[z[1]];r.classList.add('ask');await T.s('s_'+z[0][0],100);await T.w(1700);r.classList.remove('q','ask');await T.w(1000)}T.c('聽到聲音 ➜ 想它在字的中間，還是最後')}else T.c('會唸這幾個字，就會唸這一家');await T.w(1800)}
/* ══ 5 自己會用 ══ */
const VWT5=[['a',['sad','cake','car','tall']],['e',['yes','he','her','']],['i',['fish','bike','bird','']],['o',['not','no','short','room']],['u',['cup','cute','turtle','']]];
function vwKey(w){const R={sad:'ae',cake:'ai',car:'ar',tall:'ao',yes:'eh',he:'ee',her:'er',fish:'ih',bike:'ii',bird:'er',not:'aa',no:'oa',short:'or',room:'uu',cup:'uh',cute:'yu',turtle:'er'};return R[w]}
async function vwTab(B,T){const H4=['後面是子音','唸名字','後面是 r','住在一起'];B.innerHTML='<div class="vwt5"><div class="t5 hd"><span></span>'+H4.map(h=>'<span>'+h+'</span>').join('')+'</div>'+VWT5.map(r=>'<div class="t5" data-l="'+r[0]+'"><span class="lt"><b>'+r[0]+'</b></span>'+r[1].map((w,j)=>w?'<span class="tc" data-w="'+w+'" data-j="'+j+'">'+tileHTML(vwKey(w))+vwTx(pcV(w).sp[0])+'</span>':'<span class="tc no"></span>').join('')+'</div>').join('')+'</div>';
 const C=qsa(B,'.tc[data-w]'),hd=qsa(B,'.t5.hd span').slice(1),go=async(c,g)=>{c.classList.add('on','hot');hd.forEach((h,i)=>h.classList.toggle('on',i===+c.dataset.j));await T.s(pcV(c.dataset.w).au,g);c.classList.remove('hot')};
 await T.w(400);T.c('<b class="v">a</b> 有 4 種唸法，不是亂唸');await T.w(1300);const A=C.filter(c=>c.closest('.t5').dataset.l==='a'),w4=['後面是子音 ➜ 唸聲音','最後有 e ➜ 唸名字','後面是 r ➜ 一起唸','後面是 ll ➜ 唸 ㄛ'];for(let i=0;i<4;i++){T.c('<b class="v">a</b> 的'+w4[i]);await T.w(500);await go(A[i],500)}
 T.c('其他 4 個母音，規則也一樣');await T.w(1000);for(let j=0;j<4;j++){for(const c of C.filter(c=>+c.dataset.j===j&&c.closest('.t5').dataset.l!=='a')){T.c(H4[j]);await go(c,200)}}hd.forEach(h=>h.classList.remove('on'));T.c('同一個字母唸法不一樣？看它的後面！');await T.w(2200)}
async function vwUse(B,T){B.innerHTML=vwWB(vwRu('沒學過的字','照 3 步，自己唸出來','t'),1);await T.w(500);T.c('這 3 個字沒學過，也會唸');await T.w(1300);for(const w of ['mop','lake','corn'])await vwOne(B,T,w,1);T.c('以後看到新的字，都照這 3 步');await T.w(2000)}
/* ══ 18 段：h 標題、c 樣式、m 課本單字從第幾個開始 ══ */
const VWA={vo1:{h:'<em>5</em> 個<em>母</em>音<em>字母</em> ＝ <em>a</em>, <em>e</em>, <em>i</em>, <em>o</em>, <em>u</em>',run:vwFace},
 vo2:{h:'每個母音字母，都有'+vwTN+'和'+vwTS,run:vwName},
 vo3:{h:'<span class="k3">三個字母</span>　中間<em>母音</em> ➜ '+vwTS,run:vwMid},
 vo4:{h:vwTL+' ➜ '+vwTS+' ➜ 合起來唸',run:vwBub},
 vo5:{h:'👂 用耳朵，聽出中間的<em>母音</em>',run:(B,T)=>vwHear(B,T,['cat','red','pig','hot','bus'],VWL)},
 vo6:{h:'課本單字 ①：母音的後面是<b>子音</b>',m:0,run:vwCo},
 vo7:{h:'課本單字 ②：母音唸自己的'+vwTN,m:9,run:vwNm},
 vo8:{h:'課本單字 ③：母音的後面是 <b>r</b>',m:15,run:vwRr},
 vo9:{h:'課本單字 ④：<b>住在一起</b>的字母',m:19,run:vwTm},
 vf1:{h:'母音家族 ①：ㄝ 家族',run:(B,T)=>vwFam(B,T,VWF.vf1)},vf2:{h:'母音家族 ②：一 家族',run:(B,T)=>vwFam(B,T,VWF.vf2)},vf3:{h:'母音家族 ③：ㄨ 家族',run:(B,T)=>vwFam(B,T,VWF.vf3)},
 vf4:{h:'母音家族 ④：ㄜ 家族',run:(B,T)=>vwFam(B,T,VWF.vf4)},vf5:{h:'母音家族 ⑤：ㄚ 家族',run:(B,T)=>vwFam(B,T,VWF.vf5)},vf6:{h:'母音家族 ⑥：ㄛ、ㄛㄦ、ㄛ一、ㄞ',run:(B,T)=>vwFam(B,T,VWF.vf6)},
 vo13:{h:'一張表，看懂 5 個母音',run:vwTab},
 vo14:{h:'👂 聽課本單字，找出母音字母',run:(B,T)=>vwHear(B,T,['fish','happy','bird','tall','bedroom'],['a','e','i','o','u','y','ir','or','all','oo'])},
 vo15:{h:'沒學過的字，也會唸',run:vwUse}};
/* 首頁的 5 組：[組名, 說明, [[代號, 大字, 小字], …]] */
const VWG=[['母音','名字和聲音',[['vo1','a e i o u','5 個母音字母'],['vo2','字母 ➜ 聲音','名字和聲音']]],
 ['三個字母的字','聽得出，唸得出',[['vo3','dap','中間的母音'],['vo4','bad','合起來唸'],['vo5','👂 cat','聽出母音']]],
 ['課本單字','看母音的後面',[['vo6','sad　cat','後面是子音'],['vo7','he　tired','唸名字'],['vo8','bird','後面是 r'],['vo9','tall　room','住在一起']]],
 ['母音家族','同一個聲音，幾種寫法',[['vf1','ㄝ 家族','bed　cake　sad'],['vf2','一 家族','he　fish'],['vf3','ㄨ 家族','room　book'],['vf4','ㄜ 家族','cup　no　bird'],['vf5','ㄚ 家族','not　car'],['vf6','其他','tall　short']]],
 ['自己會用','會唸、會寫',[['vo13','一張表','sad　cake　car　tall'],['vo14','👂 happy','聽出母音'],['vo15','mop','沒學過的字']]]];
/* 演完以後：點字母、方塊、字 ＝ 聽 */
document.addEventListener('click',e=>{const r=$('#stage');if(!r||!r.classList.contains('vwsl')||!r.classList.contains('done')||!e.target.closest)return;const q=x=>e.target.closest(x),go=(el,a)=>{if(!a)return;el.classList.add('hot');say(a).then(()=>el.classList.remove('hot'))};let d;
 if(d=q('.vwfr b'))return go(d,'s_'+VWN[d.dataset.l]);if(d=q('.rw5 .nm'))return go(d,'s_'+VWN[d.closest('.rw5').dataset.l]);if(d=q('.rw5 .sd'))return go(d,'s_'+VWS[d.closest('.rw5').dataset.l]);
 if(d=q('.p3'))return go(d,VWP3[+d.dataset.i][3]);if(d=q('.sm .st1')){const t=qs(d,'.tl[data-t]');return go(d,t&&'s_'+t.dataset.t)}if(d=q('.sm .vwsc')){const L=d.closest('.vwsm').vwL;return L&&go(d,pcV(L[+d.closest('.sm').dataset.i][3][+d.dataset.j][1]).au)}
 if(d=q('.tc[data-w]'))return go(d,pcV(d.dataset.w).au);if(d=q('.vwcp'))return go(d,pcV(d.dataset.w).au)});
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
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-vq],[data-vqa]');if(!c)return;e.stopPropagation();if(c.dataset.vq){vqStart();return}const k=c.dataset.vqa,n=RDL.findIndex(x=>x[2]===k);gQuit();tab('ani');rdGo(n)},true);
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
function vwHome(nx,sn){return '<div class="rdst s0"><div class="rdt"><i>⭐</i><b>母音 a e i o u</b><em>最重要：母音 ➜ 三個字母的字 ➜ 課本單字</em><button class="rdr" data-rdrun="0" data-all="1">▶ 全部連播</button></div><div class="vwgs">'+VWG.map((g,i)=>'<div class="vwg g'+(i+1)+'"><div class="vwgt"><i>'+(i+1)+'</i><b>'+g[0]+'</b><small>'+g[1]+'</small></div><div class="rdbs">'+g[2].map(x=>'<button class="rdb v'+(sn.indexOf(x[0])>=0?' ok':'')+'" data-rd="'+nx()+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>').join('')+'</div></div>').join('')+'<button class="vwgo" data-vq="1"><b>🏁 25 題闖關</b><small>5 關，照上面的順序</small></button></div></div>'}
