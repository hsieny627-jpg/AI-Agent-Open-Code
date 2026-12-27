/* phonics/_map_v8.js — 🏁 5 個「25 題 次第闖關」（2026-12-28；老師訊息 113、115、116、117、121、122）
 * 次第照老師：① 家族 1 ➜ 2 ➜ 3 ➜ 複習　② 4 ➜ 5 ➜ 6 ➜ 複習　③ 大複習 1～6　④ 7 ➜ 8 ➜ 複習　⑤ 總複習 1～8。
 * 每一站 ＝ 一種舞台（_map_v8s.js，同一個闖關裡都不一樣）；題目 ＝ _vow8_bank.js（一站裡由易到難：聽聲音 ➜ 看字母 ➜ 看課本單字 ➜ 聽沒學過的字 ➜ 找出整個字）。
 * 🔒 下面 4 個大按鈕不會動，點一下馬上算；上面舞台答對才演 0.8 秒。
 * 第 1 次 25 題；同一天（同一場現場任務）第 2 次以後 10 題：先出上次答錯的類似題（score/_round.js）。
 * 代號：vw1～vw5（家族）；vu1b～vu5b／vu1a～vu5a ＝ 44 音頁上半部「第 1～8 關」的 25 題（b 基礎 ＝ 注音＋字母、a 進階 ＝ 只有字母）。 */
Object.assign(VQB.W,VQ8.W);
const v8fn=i=>i===1?'a e i o u':VF[i-1].z+' 家族',V8NO=['','①','②','③','④','⑤'];
const V8SK=[['聽聲音，找寫法',['ls','sw','ls','sw','ls']],['看單字，想聲音',['tx','lt','tx','tx','tx']],['比一比',['ss','dm','ss','dm','ss']],['聽新的字，找母音',['mv','mv','mv','mv','mv']],['聽新的字，找出來',['mp','mp','mp','mp','mp']]];
const V8CH=[null,
 {nm:'家族 1～3',f:[1,2,3],rv:[9],st:[{f:1,n:6,sh:'card'},{f:2,n:6,sh:'star'},{f:3,n:6,sh:'egg'},{n:7,sh:'race',nm:'複習 1～3'}]},
 {nm:'家族 4～6',f:[4,5,6],rv:[10],st:[{f:4,n:6,sh:'gal'},{f:5,n:6,sh:'rune'},{f:6,n:6,sh:'gift'},{n:7,sh:'guard',nm:'複習 4～6'}]},
 {nm:'大複習 1～6',f:[1,2,3,4,5,6],rv:[9,10,12],st:['isle','star','gal','gift','race'].map((s,i)=>({n:5,sh:s,sk:i,nm:V8SK[i][0]}))},
 {nm:'家族 7～8',f:[7,8],rv:[11],st:[{f:7,n:5,sh:'egg',a:1},{f:7,n:4,sh:'rune',b:1},{f:8,n:5,sh:'gift',a:1},{f:8,n:4,sh:'star',b:1},{n:7,sh:'isle',nm:'複習 7～8'}]},
 {nm:'總複習 1～8',f:[1,2,3,4,5,6,7,8],rv:[9,10,11,12],st:['card','rune','isle','egg','guard'].map((s,i)=>({n:5,sh:s,sk:i,nm:V8SK[i][0]}))}];
/* 44 音頁上半部：第幾關（SND.GS 的順序）➜ 25 題 */
const V8CU=[null,
 {nm:'第 1～4 關',st:[{g:0,n:6,sh:'star'},{g:1,n:6,sh:'gift'},{g:2,n:6,sh:'rune'},{g:3,n:7,sh:'card'}]},
 {nm:'第 5～7 關',st:[{g:4,n:8,sh:'egg'},{g:5,n:8,sh:'race'},{g:6,n:9,sh:'gal'}]},
 {nm:'大複習 1～7',st:[{g:0,n:5,sh:'isle'},{g:1,n:5,sh:'rune'},{g:2,n:4,sh:'guard'},{g:4,n:5,sh:'gift'},{g:5,n:6,sh:'star'}]},
 {nm:'第 8 關＋複習',st:[{g:7,n:7,sh:'card'},{g:7,n:6,sh:'egg'},{g:[4,5,7],n:6,sh:'gal',nm:'複習 第 5～8 關'},{g:[4,5,7],n:6,sh:'race',nm:'複習 第 5～8 關'}]},
 {nm:'總複習 1～8',st:['rune','isle','gift','egg','guard'].map(s=>({g:8,n:5,sh:s,nm:'20 個母音'}))}];
const V8RE=/^v([wu])([1-5])([ab]?)$/,v8ti=(k,m)=>m[1]==='w'?'母音 25 題 '+V8NO[m[2]]+'　'+V8CH[m[2]].nm:'44 音 25 題 '+V8NO[m[2]]+'　'+V8CU[m[2]].nm+(m[3]==='a'?'　🔵 進階':'　🟢 基礎');
/* 名單：rec、排行榜、老師看板都用 GM[代號] 的名字 */
['w1','w2','w3','w4','w5'].concat(...[1,2,3,4,5].map(i=>['u'+i+'b','u'+i+'a'])).forEach(c=>{const k='v'+c,m=V8RE.exec(k);const u=m[1]==='u',S=(u?V8CU:V8CH)[m[2]].st;GM[k]={ic:'🏁',nm:v8ti(k,m),goal:u?(m[3]==='a'?'聽聲音 ➜ 只看字母選':'聽聲音 ➜ 選注音＋字母'):S.map(x=>x.nm||v8fn(x.f)).filter((x,i,a)=>a.indexOf(x)===i).join(' ➜ '),how:'👆 看題目（或聽聲音）➜ 點一下對的按鈕',T:20,N:25,q:()=>v8Ask()}});
/* ══ 出題 ══ */
function v8Pool(){const seen=new Set(LS.g('v8seen',[])),used=new Set(),say=new Set();return {take(f){let L=VQ8.all.filter(q=>!used.has(q.id)&&f(q));if(!L.length)return null;let A=L.filter(q=>!say.has(q.say));if(A.length)L=A;A=L.filter(q=>!seen.has(q.id));if(A.length)L=A;const q=R(L);used.add(q.id);say.add(q.say);return q}}}
function v8Pick(n,rn,W){const C=V8CH[n],P=v8Pool(),out=[],ord=['ls','lt','tx','mt','mv','mp'],put=(q,s,re)=>{if(q)out.push(Object.assign({},q,{s:s,re:re?1:0}));return !!q};
 const any=(s,F,K)=>{for(const k of K){const q=P.take(z=>F.indexOf(z.f)>=0&&z.k===k);if(q)return put(q,s)}return put(P.take(z=>F.indexOf(z.f)>=0),s)};
 if(rn<2){let fi=Math.floor(Math.random()*C.f.length);const fq=()=>C.f[fi++%C.f.length];
  C.st.forEach((S,s)=>{const from=out.length;
   if(S.f){const K=S.a?['ls','ls','lt','tx','tx']:S.b?['tx','mv','mv','mp']:S.f===4?['ls','tx','tx','mt','mt','mp']:['ls','lt','tx','tx','mv','mp'];K.forEach(k=>any(s,[S.f],[k].concat(ord)))}
   else if(S.sk!=null)V8SK[S.sk][1].forEach(k=>{const rv=/^(sw|ss|dm)$/.test(k);let ok=0;for(let t=0;t<C.f.length&&!ok;t++){const f=rv?0:fq();const q=P.take(z=>(rv?C.rv.indexOf(z.f)>=0:z.f===f)&&(z.k===k||(k==='mv'&&z.k==='mt')));if(q)ok=put(q,s);if(rv)break}if(!ok)any(s,C.f,[k,'tx'])});
   else ['sw','tx','ss','dm','mv','mv','mp'].forEach(k=>{const rv=/^(sw|ss|dm)$/.test(k),f=rv?C.rv:[fq()];put(P.take(z=>f.indexOf(z.f)>=0&&(z.k===k||(k==='mv'&&z.k==='mt'))),s)||any(s,C.f,ord)});
   const m=out.splice(from);m.forEach(q=>out.push(q))});return out}
 const Wq=(W||[]).slice(0,RND.WMAX).map(id=>VQ8.all[id]).filter(Boolean);Wq.forEach(w=>{const ban=(W||[]);put(P.take(z=>z.f===w.f&&z.k===w.k&&ban.indexOf(z.id)<0)||P.take(z=>z.f===w.f&&ban.indexOf(z.id)<0),0,1)});
 let fi=Math.floor(Math.random()*C.f.length);const nw=[];for(let g=0;out.length+nw.length<RND.N&&g<60;g++){const k=['ls','tx','mv','ss','mp','tx','mv','sw','mp','dm'][g%10],rv=/^(sw|ss|dm)$/.test(k),f=rv?C.rv:[C.f[fi++%C.f.length]],q=P.take(z=>f.indexOf(z.f)>=0&&z.k===k&&(W||[]).indexOf(z.id)<0);if(q)nw.push(q)}
 const O=['ls','sw','lt','tx','ss','dm','mt','mv','mp'];nw.sort((a,b)=>O.indexOf(a.k)-O.indexOf(b.k)).forEach(q=>put(q,0));out.forEach((q,i)=>{q.s=i<5?0:1});return out}
/* 44 音：聽一個聲音 ➜ 4 選 1（選項規則跟練習路線一樣：scConf；先放容易混的 cf）*/
function v8Uopt(x,l,L){const V=SND.GS[8].items.map(k=>SND.BY[k]),ok=(y,A)=>y&&y!==x&&!y.weak&&!scConf(x,y,l)&&!A.some(z=>z===y||scConf(y,z,l)),A=[];
 SH(x.cf.map(k=>SND.BY[k])).slice(0,4).forEach(y=>{if(A.length<2&&y&&y.v&&ok(y,A))A.push(y)});[SH(L),SH(V)].forEach(Q=>Q.forEach(y=>{if(A.length<3&&ok(y,A))A.push(y)}));return [x].concat(A)}
function v8Upick(n,l,rn,W){const C=V8CU[n],out=[],items=g=>[...new Set([].concat(g).reduce((a,i)=>a.concat(SND.GS[i].items),[]))].map(k=>SND.BY[k]),mk=(x,s,L,re)=>({k:'sn',id:x.i,x:x,au:x.au,s:s,re:re?1:0,o:v8Uopt(x,l,L)}),bag=(L,n)=>{let B=[],o=[];while(o.length<n){if(!B.length)B=SH(L);const x=B.pop();if(o.length&&o[o.length-1]===x){B.unshift(x);if(L.length<2)break;continue}o.push(x)}return o};
 if(rn<2){if(n===5){const L=items(8);bag(L,25).forEach((x,i)=>out.push(mk(x,Math.floor(i/5),L)));return out}C.st.forEach((S,s)=>{const L=items(S.g);bag(L,S.n).forEach(x=>out.push(mk(x,s,L)))});return out}
 const all=[...new Set(C.st.reduce((a,S)=>a.concat(items(S.g)),[]))],w=[...new Set(W||[])].slice(0,5).map(i=>all.find(x=>x.i===i)).filter(Boolean);w.forEach(x=>out.push(mk(x,0,all,1)));bag(all.filter(x=>w.indexOf(x)<0).concat(all.length-w.length<4?w:[]),RND.N-w.length).forEach(x=>out.push(mk(x,0,all)));out.forEach((q,i)=>{q.s=i<5?0:1});return out}
/* ══ 開始 ══ */
function v8Start(k){const m=V8RE.exec(k),n=+m[2],u=m[1]==='u',C=u?V8CU[n]:V8CH[n],rk=phRndT(k),RV=RND.get(rk,phRndId()),rn=RV.n+1;
 if(typeof SCON!=='undefined'&&SCON&&!SCID&&typeof scLogin==='function'&&!window.__PHNOLOGIN){scLogin(function(){SCH.close();if(typeof scBar==='function')scBar();v8Start(k)});return}
 const vs=u?v8Upick(n,m[3]||'b',rn,RV.w):v8Pick(n,rn,RV.w);let ST;
 if(rn<2)ST=C.st.map((S,i)=>({sh:S.sh,nm:S.nm||(u?'第 '+(S.g+1)+' 關':v8fn(S.f)+(S.a?'　聲音':S.b?'　單字':'')),f:S.f}));else{const s2=SH([...new Set(C.st.map(S=>S.sh))]);ST=[{sh:s2[0],nm:vs[0]&&vs[0].re?'🔁 上次答錯的':'再挑戰'},{sh:s2[1],nm:'💪 再挑戰'}]}
 const st=ST.map((S,i)=>{const c=vs.filter(q=>q.s===i).length;return Object.assign(S,{n:c,stg:V8C.mk(S.sh,c),key:'v8s'+i})});
 G={k:k,q:0,ok:0,score:0,combo:0,res:[],wrong:[],Q:[],t0:Date.now(),lock:-1,tw:0,N:vs.length,rn,rk,rh:RV.h,vs,v8:{n,u,l:m[3]||'',st,bz:-1},live:MP&&MP.t?1:undefined};
 st.forEach((S,i)=>{GM[S.key]={ic:V8SC[S.sh].ic,nm:'第 '+(i+1)+' 站　'+S.nm,goal:V8SC[S.sh].goal,T:20,q:v8Ask}});G.seq=vs.map(q=>'v8s'+q.s);G.cur=GM[k];TOK++;
 $('#game').hidden=false;$('#game').classList.add('v8on');$('#gq').textContent='';$('#gt').textContent='🏁 '+v8ti(k,m)+(rn>1?'・🔁 第 '+rn+' 次':'');$('#gsc').textContent='⭐ 0';
 const cd=async()=>{for(const c of ['3','2','1','GO!']){B().innerHTML='<div class="big3">'+c+'</div>';await wait(window.__PHFAST?5:650);if(!G)return}next()};
 if(rn>1){B().innerHTML='';RND.ban(rn,vs.filter(q=>q.re).length,cd);return}
 B().innerHTML='<div class="pnl vqin"><h2 class="st">🏁 '+v8ti(k,m)+'</h2><div class="vqls">'+st.map((S,i)=>'<div class="vql"><i>'+(i+1)+'</i><b>'+S.nm+'</b><em>'+V8SC[S.sh].ic+' '+V8SC[S.sh].nm+'</em><span>'+S.n+' 題</span></div>').join('')+'</div><p class="v8how">👆 看題目（或聽聲音）➜ 點一下對的按鈕</p><div class="ctl">'+(MP||u?'':'<button class="btn" data-vqa="'+(C.f.length===6?'rv3':C.f.length===8?'rv5':'fa'+C.f[0])+'">🎬 先看動畫</button>')+'<button class="btn go" id="gGo">▶ 開始</button></div></div>';
 $('#gGo').onclick=()=>{TOK++;cd()};if(window.__PHAUTO)$('#gGo').click()}
const _startV8=start;start=function(k,o){$('#game').classList.toggle('v8on',V8RE.test(k));return V8RE.test(k)?v8Start(k):_startV8(k,o)};
/* ══ 一題 ══ */
function v8Mid(q){if(q.k==='lt')return '<span class="vqL en">'+q.big+'</span>';if(/^(ls|mv|mt|mp|sn)$/.test(q.k))return '<span class="ex"></span>';return vqMid(q)}
function v8Inf(q,k){if(q.k==='sn')return sdInfo(q.x,k?sgLab(q.o[k]):undefined);const I=vqInf(q,k);if(k===0)I.zh=((VQB.W[q.w||q.o[0]]||[])[3]||'')+' '+(q.zh||'')+'<div class="v8y">'+vqWhy(q.why)+'</div>';return I}
function v8Ask(){const q=G&&G.vs&&G.vs[G.q];if(!q)return;const me=G,qi=G.q,V=G.v8,S=V.st[q.s],sc=V8SC[S.sh],o=SH([0,1,2,3]),sn=q.k==='sn',xl=!sn&&(q.ot==='W'||q.ot==='P')?' x'+Math.min(7,Math.max(...q.o.map(x=>x.length))):'';
 B().innerHTML='<div class="vqw v8w k-'+q.k+' o-'+(sn?'S':q.ot)+xl+'"><div class="vqs">'+V.st.map((x,i)=>'<i class="'+(i<q.s?'ok':i===q.s?'now':'')+'">'+(i<q.s?'✔':i+1)+'</i>').join('')+(q.re?'<em>🔁 上次錯的，換一題</em>':'')+'</div><div class="v8s"><canvas></canvas></div>'+
  '<div class="v8q"><div class="vqq">'+(sn?'聽聲音：是哪一個？':q.q)+'</div><div class="vqm">'+v8Mid(q)+'</div></div><div class="vqo">'+o.map(k=>'<button class="vqb" data-k="'+k+'">'+(sn?kqFace(q.o[k],V.l||'b'):vqOp(q,q.o[k]))+'</button>').join('')+'</div></div>';
 V8C.use(B().querySelector('canvas'),S.stg);
 const au=q.au||(q.cmp?VQB.W[q.cmp][1]:q.tile?'s_'+q.tile:''),x=B().querySelector('.ex');if(au&&x){const eb=earBtn(au);eb.textContent='🔊 再聽一次';x.appendChild(eb)}
 const live=()=>G===me&&me.q===qi,pick=k=>{if(!live()||G.lock===qi||V.bz===qi)return;V.bz=qi;if(G.t)G.t.stop();const b=B().querySelector('.vqb[data-k="'+k+'"]'),F=window.__PHFAST,go=ok=>{if(live()){if(ok===true&&sn)answer(true,v8Inf(q,0));else if(sn)sdAns(false,q.x,sgLab(q.o[k]));else answer(k===0,v8Inf(q,k))}};
   if(k===0){if(b)b.classList.add('ok');if(F){V8C.S&&(V8C.S.h=Math.min(V8C.S.n,V8C.S.h+1));setTimeout(()=>go(true),5);return}v8Fly(b,()=>{if(live())V8C.hit(()=>go(true))})}
   else{if(b)b.classList.add('no');setTimeout(()=>go(false),F?5:560)}};
 qsa(B(),'.vqb').forEach(b=>b.onclick=()=>pick(+b.dataset.k));begin(20,()=>{V.bz=qi;return sn?sdInfo(q.x):vqInf(q,null)});V.bz=V.bz===qi?-1:V.bz;G.hk={ok:()=>pick(0),no:()=>pick(1)};if(au)play1(au)}
/* 答對的那一張牌飛上舞台（複製一張飛，原來的按鈕不動）*/
function v8Fly(b,cb){const W=B().querySelector('.v8w');if(!b||!W){cb();return}const r=b.getBoundingClientRect(),w=W.getBoundingClientRect(),t=V8C.at(),n=b.cloneNode(true);n.className='vqb v8fly';n.style.left=r.left-w.left+'px';n.style.top=r.top-w.top+'px';n.style.width=r.width+'px';n.style.height=r.height+'px';W.appendChild(n);
 n.getBoundingClientRect();n.style.transform='translate('+(t[0]-r.left-r.width/2)+'px,'+(t[1]-r.top-r.height/2)+'px) scale(.3)';n.style.opacity='.15';setTimeout(()=>{n.remove();cb()},300)}
/* ══ 結束：每一站對幾題、哪一個家族還不熟 ➜ 再看動畫 ══ */
const _endV8=end;end=async function(){const g=G,p=_endV8();if(g&&g.v8){const pn=B().querySelector('.pnl'),N=g.N,sc=Math.round(g.ok/N*1000)/10,pv=g.rh&&g.rh.length?g.rh[g.rh.length-1].s:null,V=g.v8,by=V.st.map(()=>[0,0]),bad={};g.vs.forEach((q,i)=>{const o=g.Q[i]&&g.Q[i][0];by[q.s][1]++;if(o)by[q.s][0]++;else if(q.f&&q.f<9)bad[q.f]=1});
 if(!g.rdone){g.rdone=1;RND.done(g.rk,phRndId(),{s:sc,ok:g.ok,n:N},[...new Set(g.wrong.map(w=>w.idx))]);if(!V.u)LS.s('v8seen',LS.g('v8seen',[]).concat(g.vs.map(q=>q.id)).slice(-150))}
 if(pn){const F=Object.keys(bad);pn.insertAdjacentHTML('afterbegin','<div class="skan vqa"><div class="skt">📊 每一站對幾題</div>'+V.st.map((S,i)=>{const v=by[i],r=v[1]?Math.round(v[0]/v[1]*100):0;return '<div class="skr"><span>'+V8SC[S.sh].ic+'　'+S.nm+'</span><span class="skb"><i class="'+(r>=80?'hi':r>=60?'mid':'lo')+'" style="width:'+Math.max(4,r)+'%"></i></span><b>'+v[0]+' ／ '+v[1]+'</b><span></span></div>'}).join('')+(F.length&&!g.live?'<div class="v8re">還不熟，再看一次動畫：'+F.slice(0,4).map(f=>'<button class="btn" data-vqa="fa'+f+'">🎬 '+VF[f-1].z+'</button>').join('')+'</div>':'')+'</div>');if(g.rn>1)pn.insertAdjacentHTML('afterbegin',RND.head(g.rn,pv,sc))}}return p};
/* ══ 44 音頁（#snd）：上半部〔25 題 次第闖關〕基礎／進階（老師訊息 116）；下半部最上面 ＝ 母音家族學習地圖（動畫＋25 題，跟 #ani 同一張）══ */
function v8Rt(){if(!window.PHV8)return '';return '<div class="scgh">🏁 母音 25 題 次第闖關</div><div class="v8rt">'+[1,2,3,4,5].map(n=>'<div class="v8rc"><b>'+V8NO[n]+'</b><span>'+V8CU[n].nm+'</span><div>'+['b','a'].map(l=>'<button class="btn '+(l==='b'?'go':'gold')+'" data-v8u="vu'+n+l+'">'+SCL[l]+((RND.get(phRndT('vu'+n+l),phRndId())||{}).n?' ✔':'')+'</button>').join('')+'</div></div>').join('')+'</div>'}
function k8Snd(){const h=$('#k8Snd');if(h&&window.PHV8)h.innerHTML='<div class="scrt"><b>🗺️ 母音家族學習地圖</b><small>先看動畫 ➜ 再闖 25 題</small></div>'+k8Map()}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-v8u]');if(c)start(c.dataset.v8u)});
window.PHV8={bank:VQ8,V8C,V8SC,V8CH,V8CU,ask:()=>v8Ask(),start:k=>start(k),g:()=>G,pick:(n,r,w)=>v8Pick(n,r,w),upick:(n,l,r,w)=>v8Upick(n,l,r,w),inf:v8Inf};
{const h=$('#scRoute');if(h&&h.innerHTML&&typeof scRoute==='function'){scRoute();k8Snd()}}   /* 網址直接打開 #snd ＝ 那一頁比這一段先畫 ➜ 補畫一次 */
//   /* 量測、拍照用 */
