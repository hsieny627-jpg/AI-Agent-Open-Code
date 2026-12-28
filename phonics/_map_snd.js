const TSZK=['th','s','z'];
/* ══ 2026-11-19 第六十二次 老師 2-(3)：🔤 字母 和 聲音（44 音 字卡）＝ 拼音 地圖 的 地基 ══
 * 老師：學生 操作 字首／字中／字尾 以前，一定 要 非常 熟悉 每 一個 字母 的 聲音 ↔ 字母（看 e ➜ 唸 ㄝ；聽 一 ➜ ea、ee、e_e）。
 * 每 一張 母音 字卡、子音 字卡 ＝ 一部 秒懂 動畫（照 老師 SoR 44 音 投影片：上面 注音 方塊、下面 字母、b_d 例字）；
 * 13 個 學習 主題（資料 _snd.js 的 TH）由 基礎 到 進階；每 一個 主題 一個 量身 打造 的 遊戲（開始 前 30 秒 複習 動畫；玩 過 以後 學生 自己 選 要不要 看）；
 * 2026-12-27 第一百五十次（老師訊息 112）：下半部 6 ＝ ㄛ 組、7 ＝ ㄚ 組、8 ＝ ㄦ 組（16 個 主題）；遊戲 代號 用 TH 的 id（sdId），換 位置 不 會 變；看過 的 動畫 記 哪 一個 聲音（sdKey），不 記 第幾 部。
 * 遊戲 ＝ GM 的 sd0～sd15 ＝ 一樣 記 成績（g年級gm_ph-sdN）、一樣 放進〔⚡ 現場任務〕🗺️ 拼音 地圖 遊戲（live/_cr_host.js PMG）。*/
TT.ear={zh:'ㄦ',sup:'一',kk:'ɪr',ipa:'ɪɹ'};TT.air={zh:'ㄦ',sup:'ㄝ',kk:'ɛr',ipa:'ɛɹ'};TT.zh={zh:'ʒ',sup:'',kk:'ʒ',ipa:'ʒ'};
let SDT=LS.g('sdt',0),SDP=0;
function sdId(i){const t=SND.TH[i];return t.id==null?i:t.id}
/* 看過 的 動畫：以前 記 第幾 部（sdd），12/27 重排 以後 位置 變了 ➜ 換成 記 聲音（sdd2），舊 的 照 舊 順序 換 過來 */
let SDDONE=(()=>{const n=LS.g('sdd2',null);if(n)return n;const o=LS.g('sdd',{}),r={};['@1','@2','eh','ai','ae','ou','ih','ee','yu','uu','oo','uh','oa','er','aa','ar','ii','oy','or','ear','air'].forEach((k,i)=>{if(o[i])r[k]=1});return r})();
function sdKey(p){const it=SDLIST[p];return it.k||'@'+it.intro}
const SDLIST=(()=>{const L=[];SND.TH.forEach((t,ti)=>{if(!t.items.length){L.push({ti,intro:1,n:'英文 有 44 個 聲音'});L.push({ti,intro:2,n:'聲音 ⇄ 字母'})}else t.items.forEach(k=>L.push({ti,k,n:sdLb(SND.BY[k])+'（'+sdZy(SND.BY[k])+'）'}))});return L})();
function sdLb(x){return x.lb||x.sp.join('、')}
function sdZy(x){const o=tileOf(x.t);return MD==='zh'?(o.sup||'')+o.zh:MD==='kk'?o.kk:o.ipa}
/* 2026-11-19 第六十四次 老師 2-A：雙語 注音 正下方 一律 加 小字 KK（/æ/，注音 的 3 成、淡色）＝ 證明 注音 是 照 KK 轉 來 的；學習 重點 還是 注音 */
function sdTile(x,big){const o=tileOf(x.t);const tx=MD==='zh'?'<span class="zgrp"><span class="zrow"><b class="zm">'+o.zh+'</b>'+(o.sup?'<sup class="zc">'+o.sup+'</sup>':'')+'</span>'+(o.kk?'<em class="kkm">/'+o.kk+'/</em>':'')+'</span>':'<b class="zm en">'+(MD==='kk'?o.kk:o.ipa)+'</b>';
  return '<span class="sdtile '+(x.v?'v':'c')+(big?' big':'')+'" data-sda="'+x.au+'">'+tx+'</span>'}
/* 字母 顏色（全站 規則）：母音 紅、唸 名字 的 第一個 黃底＋第二個 灰、magic e 的 e 灰、兩個 母音 一個 聲音 粉紅、母音 後面 的 r 藍、子音 藍、兩個 字母 一個 聲音 水藍、ck 的 c 灰、弱化音 淡紅 */
function sdSp(s,x){const NM=['ai','ay','ee','ea','oa','ow'],nm=x&&['ai','ee','oa'].indexOf(x.k)>=0,V=/[aeiou]/;let h='';
  if(/_e$/.test(s))return '<span class="sp"><i class="ny">'+s[0]+'</i><i class="us">_</i><i class="gr">e</i></span>';
  if(x&&x.weak)return '<span class="sp"><i class="vw">'+s+'</i></span>';
  if(nm&&NM.indexOf(s)>=0)return '<span class="sp"><i class="ny">'+s[0]+'</i><i class="gr">'+s[1]+'</i></span>';
  if(/^(ear|air)$/.test(s))return '<span class="sp"><i class="pk">'+s.slice(0,2)+'</i><i class="rb">r</i></span>';
  if(s==='all')return '<span class="sp"><i class="vr">a</i><i class="cb dm">ll</i></span>';if(s==='ong')return '<span class="sp"><i class="vr">o</i><i class="cy dm">ng</i></span>';if(/^(aw|au)$/.test(s))return '<span class="sp"><i class="pk">'+s+'</i></span>';   /* 2026-12-27：ㄛ 的 拼法 all、ong、aw、au（aw 的 w 跟 a 同色）*/
  if(/^[aeiou]r$/.test(s))return '<span class="sp"><i class="vr">'+s[0]+'</i><i class="rb">r</i></span>';
  if(/^(ou|ow|oi|oy|oo)$/.test(s))return '<span class="sp"><i class="pk">'+s+'</i></span>';
  if(s==='tch')return '<span class="sp"><i class="gr">t</i><i class="cy">ch</i></span>';   /* 第一百一十二次：tch 的 t 不 發音 */
  if(s==='ck')return '<span class="sp"><i class="gr">c</i><i class="cb">k</i></span>';
  if(/^(sh|ch|th|ng|ph|si|ge)$/.test(s))return '<span class="sp"><i class="cy">'+s+'</i></span>';
  for(const c of s)h+='<i class="'+(V.test(c)?'vr':'cb')+'">'+c+'</i>';return '<span class="sp">'+h+'</span>'}
async function sdW(ms,me){await wait(ms);return me===TOK}
async function sdSay(a,me,el){if(me!==TOK)return false;while(PAUSED&&me===TOK)await wait(100);if(me!==TOK)return false;if(el)el.classList.add('on');await say(a);if(el)el.classList.remove('on');return me===TOK}
function sdCap(root,t){const c=root.querySelector('.sdcap');if(c){c.innerHTML=t;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');sdSee(root,1)}}
/* ══ 2026-12-29 第一百五十次（老師 12/28 訊息 126 第 14 點）：每一種拼法一個「最常見的單字」＋字母的聲音只唸一次 ══
 * 老師：「將每一部動畫中的每一種聲音組合 皆必須呈現 : [最常見 單字] 動畫。每一部動畫 : 呈現字母的聲音時，清晰唸一次即可」
 * 一部 ＝ ① 注音方塊：聲音唸一次 ② 一種拼法一種拼法：拼法（不再唸）➜ 單字一個聲音一個聲音唸一次 ➜ 整個字唸一次，圖和中文這時候才出來 ③ 拼法超過一種：最後排成一排，每個字亮一下唸一次。
 * 🔒 第七十七次：注音 ➜ 拼法 ➜ 單字裡的那個字母，永遠上下對齊（sdAlign：移動注音和拼法，單字不動 ＝ 長的字也不會超出）。
 * 大小：全部用 --sk（一格）算，sdFit() 照「看得到的高度」算 ＝ 任何螢幕一眼看完，不用捲動。字表 ＝ _snd_wd.js。*/
function sdWd(k){return (window.SNDWD||{})[k]||[]}
function sdPicOf(w){const p=w[5];if(!p)return vwPic(w[3]);if(/^<svg/.test(p))return '<span class="em sv">'+p+'</span>';return '<span class="em'+([...p.replace(/[\uFE0F\u200D\u20E3]/g,'')].length>2?' tri':[...p.replace(/[\uFE0F\u200D\u20E3]/g,'')].length>1?' two':'')+'">'+p+'</span>'}
/* 整個字，只有那一種拼法有顏色 */
function sdWM(w,x){const W=w[3],s=w[0];let i;if(/_e$/.test(s)){const m=/^(.*?)([aeiou])([^aeiou]+)(e)$/i.exec(W);return m?m[1]+'<i class="ny">'+m[2]+'</i>'+m[3]+'<i class="gr">e</i>':W}
  i=x&&x.zone==='d'&&w.end?W.toLowerCase().lastIndexOf(s):W.toLowerCase().indexOf(s);if(i<0)return W;const o=W.slice(i,i+s.length),h=sdSp(s,x).replace(/^<span class="sp">|<\/span>$/g,'');return W.slice(0,i)+(o===s?h:h.replace(/>([a-z])/,(m,c)=>'>'+c.toUpperCase()))+W.slice(i+s.length)}
function sdHead(p,th,sps){return '<div class="sdh"><span class="sdht">第 '+(p+1)+' 部｜'+th.ic+' '+th.n.replace(/([\u3100-\u9fff]) (?=[\u3100-\u9fff])/g,'$1')+'</span>'+(sps&&sps.length>1?'<span class="sdchs">'+sps.map(h=>'<em>'+h+'</em>').join('')+'</span>':'')+'</div>'}
function sdBd(cls,tile){return '<div class="sdbd '+cls+'"><div class="sdg3"><div class="sdl3"><div class="sdtop">'+tile+'</div><div class="sdsps"></div><div class="sdex" hidden></div></div><div class="sdr3"><b class="sdqm">？</b><div class="sdpc"></div><div class="sdzh"></div></div></div><div class="sdall" hidden></div></div><div class="sdcap"></div>'}
/* 看得到的高度分給畫面：標題、一句話、按鈕扣掉，剩下的就是一格一格 */
function sdFit(root){const b=root&&root.querySelector('.sdbd');if(!b)return;const st=root===$('#sdStage'),sh=innerWidth>innerHeight&&innerHeight<=640,c=getComputedStyle(root);let o=parseFloat(c.paddingTop)+parseFloat(c.paddingBottom);
  [].forEach.call(root.children,e=>{if(e===b)return;const k=getComputedStyle(e);if(k.position!=='absolute')o+=e.offsetHeight+parseFloat(k.marginTop)+parseFloat(k.marginBottom)});if(st&&!sh&&!root.querySelector('.sdend'))o+=76;   /* 最後的按鈕先留位子，畫面才不會跳 */
  const H=Math.max(170,Math.min(st?sdView()-o-sdCtlH()-10:Math.max(280,innerHeight*.5),620)),W=b.clientWidth;b.style.height=Math.round(H)+'px';let sk=Math.max(18,Math.min(H/(+b.dataset.rows||8.1),W/(+b.dataset.cols||12.5)));
  /* 放不下就再小一點（量真的高度、寬度，不用猜）*/
  for(let t=0;t<4;t++){b.style.setProperty('--sk',sk+'px');let q=1;const l3=b.querySelector('.sdl3'),r3=b.querySelector('.sdr3');[l3,r3].forEach(e=>{if(!e||!e.offsetHeight)return;let h=0;[].forEach.call(e.children,c=>{if(!c.classList.contains('sdqm'))h+=c.offsetHeight});q=Math.min(q,(H-10)/(h+(e===r3?sk*.2:0)))});qsa(b,'.sdall:not([hidden]) .sdmini').forEach(e=>{q=Math.min(q,e.clientHeight/e.scrollHeight,e.clientWidth/e.scrollWidth)});const zq=b.querySelector('.zhm');if(zq)q=Math.min(q,(W-16)/zq.scrollWidth,(H-12)/(zq.offsetHeight+(b.querySelector('.zhnote')||{offsetHeight:0}).offsetHeight+sk*.2));if(q>=.995)break;sk*=q*.985}
  const zb=b.querySelector('.sdzh b'),r3=b.querySelector('.sdr3');if(zb&&zb.offsetWidth){zb.style.fontSize='';const n=zb.scrollWidth,a=r3.clientWidth-sk*.45;if(n>a)zb.style.fontSize=(parseFloat(getComputedStyle(zb).fontSize)*a/n)+'px'}
  qsa(b,'.sdex').forEach(e=>{const w=e.querySelector('.wrow');if(!w||e.hidden)return;w.style.transform='';let k=1;for(let t=0;t<3;t++){e.style.setProperty('--wk',k);const o=root._sdx?sdOver(root,root._sdx):[0,0],a=e.clientWidth-10-o[0]-o[1],n=w.offsetWidth;if(n>a)k=Math.max(.36,k*a/n*.985);else{w.style.transform='translateX('+Math.round((o[0]-o[1])/2)+'px)';break}}});if(root._sdx)sdAlign(root,root._sdx)}
/* 注音方塊、拼法比那個字母寬，會凸出單字的左邊或右邊多少 */
function sdOver(root,x){const w=root.querySelector('.sdex .wrow'),H=sdHitL(root,x);if(!w||!H.length)return [0,0];const r=w.getBoundingClientRect(),R=H.map(e=>e.getBoundingClientRect()),m=(R[0].left+R[R.length-1].right)/2,t=Math.max.apply(null,['.sdtop>*','.sdsps>.sp'].map(q=>{const e=root.querySelector(q);return e?e.offsetWidth:0}))/2+4;return [Math.max(0,t-(m-r.left)),Math.max(0,t-(r.right-m))]}
function sdFit0(root){const b=root.querySelector('.sdin');if(!b||root!==$('#sdStage'))return;const sh=innerWidth>innerHeight&&innerHeight<=640,c=getComputedStyle(root);let o=parseFloat(c.paddingTop)+parseFloat(c.paddingBottom)+14;[].forEach.call(root.children,e=>{if(e===b)return;const k=getComputedStyle(e);if(k.position!=='absolute')o+=e.offsetHeight+parseFloat(k.marginTop)+parseFloat(k.marginBottom)});if(!sh&&!root.querySelector('.sdend'))o+=76;const A=sdView()-sdCtlH()-o;let z=1;b.style.zoom=1;for(let t=0;t<3;t++){const h=b.getBoundingClientRect().height,w=b.scrollWidth/b.clientWidth;if(h<=A&&w<=1.01)break;z*=Math.min(A/h,1/w)*.98;b.style.zoom=z}}
function sdView(){const m=document.querySelector('main');return m?m.clientHeight:innerHeight}
function sdCtlH(){const c=document.querySelector('#s_snd .sdmain>.ctl');if(!c||!c.offsetHeight)return 0;const a=c.getBoundingClientRect(),b=$('#sdStage').getBoundingClientRect();return a.left>=b.right-4?0:a.height+10}
/* 把動畫捲到看得到的地方；soft ＝ 只有超出去、而且老師自己沒有捲過，才補一次 */
function sdSee(root,soft){const m=document.querySelector('main');if(!m||root!==$('#sdStage'))return;const M=m.getBoundingClientRect(),r=root.getBoundingClientRect();if(soft&&(Math.abs(m.scrollTop-(root._ss||0))>3||(r.top>=M.top-2&&r.bottom+sdCtlH()<=M.bottom+2)))return;m.scrollTop+=r.top-M.top-4;root._ss=m.scrollTop}
/* 一個單字：拼法 ➜ 一個聲音一個聲音唸一次 ➜ 整個字唸一次＋圖＋中文 */
async function sdWord(root,x,w,i,me,cap){const sps=root.querySelector('.sdsps'),ex=root.querySelector('.sdex'),pc=root.querySelector('.sdpc'),zh=root.querySelector('.sdzh');
  root._sdx={t:w.t||x.t,k:x.k,ex:[w[1],w[2],w[3]],end:w.end,s:w[0]};pc.className='sdpc';zh.className='sdzh';pc.parentNode.classList.remove('ok');sps.innerHTML=sdSp(w[0],x);ex.hidden=false;ex.innerHTML='<div class="wrow" data-ckspec="'+w[1]+'">'+wordHTML(w[1])+'</div>';ex.classList.add('wait');
  if(w[3][0]!==w[3][0].toLowerCase()){const L=ex.querySelector('.ck .L');if(L)L.textContent=L.textContent[0].toUpperCase()+L.textContent.slice(1)}
  pc.innerHTML=sdPicOf(w);zh.innerHTML='<b class="en">'+sdWM(w,Object.assign({},x,{zone:x.zone}))+'</b><span>'+w[4]+'</span>';sdFit(root);sps.lastChild.classList.add('in');sdCap(root,cap);if(!await sdW(750,me))return false;
  ex.classList.remove('wait');ex.classList.add('in');if(!await sdW(450,me))return false;if(!await sdRead(root._sdx,ex,me,1))return false;
  if(!await sdW(200,me))return false;pc.parentNode.classList.add('ok');pc.classList.add('in');zh.classList.add('in');await sayWhole(ex.querySelector('.wrow'),w[2],me);if(me!==TOK)return false;return sdW(950,me)}
/* 最後一排：每個字亮一下、唸一次 */
async function sdRow(root,x,L,me){const b=root.querySelector('.sdbd'),g=root.querySelector('.sdg3'),a=root.querySelector('.sdall');const po=innerWidth<innerHeight&&L.length>2;g.hidden=true;root._sdx=null;b.dataset.rows=po?11.4:6.9;const ml=Math.max.apply(null,L.map(w=>w[3].length)),cw=Math.max(4,ml*.76+.9);b.dataset.cols=po?Math.max(8.6,cw*2+.6):Math.max(9,L.length*cw+.6);a.hidden=false;a.className='sdall n'+L.length;
  a.innerHTML=(x.zone==='d'?'':'<div class="sdat">'+sdTile(x)+'</div>')+'<div class="sdar3">'+L.map(w=>'<button class="sdmini" data-sdau="'+w[2]+'">'+(w.tl?'<span class="sdmt">'+(w.end?'🔴 字尾':'🟢 字首')+w.tl.replace(' big"','"')+'</span>':'')+'<span class="sdpc in">'+sdPicOf(w)+'</span><b class="en">'+sdWM(w,x)+'</b><span class="sdmz">'+w[4]+'</span></button>').join('')+'</div>';sdFit(root);
  for(const c of qsa(a,'.sdmini')){c.classList.add('on');await sayW(c.dataset.sdau,me);if(me!==TOK)return false;c.classList.remove('on');c.classList.add('dn');if(!await sdW(280,me))return false}return true}
/* ── 一部 動畫 ── */
async function sdPlay(p,root,fast){root=root||$('#sdStage');const me=++TOK,it=SDLIST[p];if(!it)return;PAUSED=false;if(root===$('#sdStage')){SDP=p;LS.s('sdp',p);sdNav()}
  const th=SND.TH[it.ti];
  /* 開頭兩部：全部先放好（看不見），照看得到的高度縮放，再一個一個出現 ＝ 畫面不會跳、不用捲動 */
  if(it.intro===1){const N0=SND.V.length,NN=N0+SND.C.length;root.innerHTML=sdHead(p,th)+'<div class="sdin"><div class="sd44"><div class="sdrow">'+SND.V.map(x=>sdTile(x)).join('')+'</div><div class="sdrow">'+SND.C.map(x=>sdTile(x)).join('')+'</div></div><div class="sdn">0</div></div><div class="sdcap"></div>';const T=qsa(root,'.sdtile'),N=root.querySelector('.sdn');T.forEach(t=>t.classList.add('hd'));sdFit0(root);sdSee(root);
    sdCap(root,'英文有 <b>'+NN+'</b> 個聲音');if(!await sdW(900,me))return;sdCap(root,'🔴 <b>'+N0+'</b> 個母音：嘴巴打開，聲音自由出來');
    for(let i=0;i<N0;i++){T[i].classList.remove('hd');N.textContent=i+1;if(!await sdW(fast?40:130,me))return}
    if(!await sdSay('s_eh',me,T[0]))return;sdCap(root,'🔵 <b>'+SND.C.length+'</b> 個子音：嘴唇、舌頭、牙齒擋一下');
    for(let i=N0;i<NN;i++){T[i].classList.remove('hd');N.textContent=i+1;if(!await sdW(fast?40:110,me))return}
    if(!await sdSay('s_b',me,T[N0]))return;sdCap(root,N0+' ＋ '+SND.C.length+' ＝ <b>'+NN+'</b> 個聲音　👆 點任何一個聽聽看');return sdDone(p,root)}
  if(it.intro===2){const E=SND.BY.ee,EH=SND.BY.eh,AR='<span class="sdar">➜</span>';root.innerHTML=sdHead(p,th)+'<div class="sdin"><div class="sdlane" id="sdL1"><span class="sdl">👀 看字 ➜ 🔊 唸</span><span class="sdq">'+sdSp('e')+AR+sdTile(EH,1)+'</span></div><div class="sdlane" id="sdL2"><span class="sdl">👂 聽 ➜ ✏️ 哪些字母？</span><span class="sdq">'+sdTile(E,1)+AR+E.sp.map(s=>sdSp(s,E)).join('')+'</span></div></div><div class="sdcap"></div>';
    const q1=qsa(root,'#sdL1 .sdq>*'),q2=qsa(root,'#sdL2 .sdq>*'),show=e=>{e.classList.remove('hd');e.classList.add('in')};q1.concat(q2).forEach(e=>e.classList.add('hd'));sdFit0(root);sdSee(root);
    sdCap(root,'看到字母 <b class="en">e</b> ➜ 唸出它的聲音');show(q1[0]);if(!await sdW(900,me))return;show(q1[1]);show(q1[2]);if(!await sdSay(EH.au,me,q1[2]))return;if(!await sdW(1100,me))return;
    sdCap(root,'聽到 <b>'+sdZy(E)+'</b> ➜ 可能是好幾種字母');show(q2[0]);if(!await sdSay(E.au,me,q2[0]))return;if(!await sdW(500,me))return;show(q2[1]);
    for(const e of q2.slice(2)){show(e);if(!await sdW(750,me))return}   /* 聲音前面唸過了，只看拼法 */
    sdCap(root,'💪 最重要的兩種能力：<b>看字 ➜ 唸</b>、<b>聽聲音 ➜ 想到字母</b>');return sdDone(p,root)}
  const x=SND.BY[it.k],multi=x.sp.length>1;if(x.zone==='h')return sdPlayH(p,root,x,th,me);if(x.zone==='d')return sdPlayD(p,root,x,th,me);
  const L=sdWd(x.k);root._sdx=null;root.innerHTML=sdHead(p,th,L.map(w=>sdSp(w[0],x)))+sdBd(x.v?'v':'c',sdTile(x,1));const tile=root.querySelector('.sdtile'),ch=qsa(root,'.sdchs em');sdFit(root);sdSee(root);
  sdCap(root,'🔊 <b>'+sdZy(x)+'</b>');tile.classList.add('in');if(!await sdSay(x.au,me,tile))return;if(!await sdW(450,me))return;
  for(let i=0;i<L.length;i++){ch.forEach((c,j)=>c.className=j===i?'on':j<i?'dn':'');if(!await sdWord(root,x,L[i],i,me,multi?'<b>'+sdZy(x)+'</b> ➜ 第 '+(i+1)+' 種拼法：<b class="en">'+L[i][0]+'</b>':'👀 看到 <b class="en">'+L[i][0]+'</b> ➜ 唸 <b>'+sdZy(x)+'</b>'))return}
  if(L.length>1){ch.forEach(c=>c.className='dn');sdCap(root,'👂 聽到 <b>'+sdZy(x)+'</b> ➜ 有 '+L.length+' 種拼法：<b class="en">'+L.map(w=>w[0]).join('、')+'</b>');if(!await sdRow(root,x,L,me))return}
  else if(x.weak)sdCap(root,'（第二個 e 唸得很輕 ＝ 弱化音）');
  return sdDone(p,root)}
/* ══ 2026-12-12 第一百一十二次 老師：兩個 子音 專區（資料 _snd.js ZH、ZD）══ */
function zTile(t,coda,au,big){const o=tileOf(t,coda);const tx=MD==='zh'?'<span class="zgrp"><span class="zrow"><b class="zm">'+o.zh+'</b>'+(o.sup?'<sup class="zc">'+o.sup+'</sup>':'')+'</span>'+(o.kk?'<em class="kkm">/'+o.kk+'/</em>':'')+'</span>':'<b class="zm en">'+(MD==='kk'?o.kk:o.ipa)+'</b>';return '<span class="sdtile c'+(big?' big':'')+'" data-sda="'+au+'">'+tx+'</span>'}
function zZy(t,coda){const o=tileOf(t,coda);return MD==='zh'?(o.sup||'')+o.zh:MD==='kk'?o.kk:o.ipa}
async function zWord(host,ex,t,me){host.innerHTML='<div class="wrow" data-ckspec="'+ex[0]+'">'+wordHTML(ex[0],{dots:1})+'</div><button class="wsay" data-zw="'+ex[1]+'">🔊 '+ex[2]+'</button>';host.classList.add('in');return sdRead({t,k:'',ex},host,me)}
/* 🔗 H 家族：c ＋ h ➜ ch（新 的 聲音）➜ 例字 */
async function sdPlayH(p,root,x,th,me){const a=SND.BY[x.own],h=SND.BY.h;
  const L=sdWd(x.k);root._sdx=null;root.innerHTML=sdHead(p,th)+'<div class="sdbd c eq" data-rows="7" data-cols="15"><div class="zhm"><div class="zhp" id="zA">'+sdSp(x.pair[0])+sdTile(a)+'</div><b class="zpl">＋</b><div class="zhp" id="zB">'+sdSp('h')+sdTile(h)+'</div><b class="zar">➜</b><div class="zhp zhn" id="zN"><div class="sdsps">'+x.sp.map(s=>sdSp(s,x)).join('')+'</div>'+sdTile(x,1)+'</div></div><div class="zhnote"></div></div><div class="sdcap"></div>';
  const A=root.querySelector('#zA'),Bh=root.querySelector('#zB'),N=root.querySelector('#zN');sdFit(root);sdSee(root);
  sdCap(root,'🔗 <b>H 家族</b>：字母 ＋ <b class="en">h</b> ➜ 變成一個<b>新的聲音</b>');if(!await sdW(900,me))return;
  A.classList.add('in');sdCap(root,'<b class="en">'+x.pair[0]+'</b> 自己唸 <b>'+sdZy(a)+'</b>');if(!await sdSay(a.au,me,A))return;if(!await sdW(250,me))return;
  Bh.classList.add('in');sdCap(root,'<b class="en">h</b> 自己唸 <b>'+sdZy(h)+'</b>');if(!await sdSay(h.au,me,Bh))return;if(!await sdW(350,me))return;
  A.classList.add('fade');Bh.classList.add('fade');N.classList.add('in');sdCap(root,'合在一起 ➜ 新的聲音 <b>'+sdZy(x)+'</b>（不是 '+sdZy(a)+'＋'+sdZy(h)+'）');if(!await sdW(350,me))return;
  if(!await sdSay(x.au,me,N))return;const nt=root.querySelector('.zhnote');nt.innerHTML='💡 '+x.note;nt.classList.add('in');if(!await sdW(1900,me))return;
  {const m=document.querySelector('main'),own=m&&Math.abs(m.scrollTop-(root._ss||0))<=3;root.innerHTML=sdHead(p,th,L.length>1?L.map(w=>'<span class="sp">'+w[3]+'</span>'):0)+sdBd('c',sdTile(x,1));sdFit(root);if(own)sdSee(root)}const ch=qsa(root,'.sdchs em');
  for(let i=0;i<L.length;i++){ch.forEach((c,j)=>c.className=j===i?'on':j<i?'dn':'');if(!await sdWord(root,x,L[i],i,me,'👀 看到 <b class="en">'+L[i][0]+'</b> ➜ 唸 <b>'+sdZy(x)+'</b>'))return}
  if(L.length>1){ch.forEach(c=>c.className='dn');sdCap(root,'👀 看到 <b class="en">'+x.sp.join('、')+'</b> ➜ 唸 <b>'+sdZy(x)+'</b>（不是 '+sdZy(a)+'＋'+sdZy(h)+'）');if(!await sdRow(root,x,L,me))return}return sdDone(p,root)}
/* 🎭 雙面人：同 一個 字母，字首 一種 唸法、字尾 另 一種 */
async function sdPlayD(p,root,x,th,me){
  const L=sdWd(x.k).map((w,i)=>{const o=w.slice(),s=x.sides[i];o.t=s.t;o.end=s.w;o.tl=zTile(s.t,s.coda,s.au,1);o.zy=zZy(s.t,s.coda);return o}),pos=w=>w.end?'🔴 字尾':'🟢 字首';root._sdx=null;
  root.innerHTML=sdHead(p,th,L.map(w=>'<span class="sp">'+w[3]+'</span>'))+sdBd('c','');const ch=qsa(root,'.sdchs em'),tp=root.querySelector('.sdtop');root.querySelector('.sdsps').innerHTML=sdSp(x.L);sdFit(root);sdSee(root);
  sdCap(root,'🎭 同一個 <b class="en">'+x.L+'</b>，在<b>字首</b>和<b>字尾</b>唸法不一樣');if(!await sdW(1300,me))return;
  for(let i=0;i<L.length;i++){const w=L[i];ch.forEach((c,j)=>c.className=j===i?'on':j<i?'dn':'');tp.innerHTML=w.tl;tp.lastChild.classList.add('in');sdCap(root,pos(w)+'的 <b class="en">'+x.L+'</b> ➜ 唸 <b>'+w.zy+'</b>');if(!await sdSay(x.sides[i].au,me,tp.lastChild))return;if(!await sdW(300,me))return;
    if(!await sdWord(root,x,w,i,me,pos(w)+'的 <b class="en">'+x.L+'</b> ➜ 唸 <b>'+w.zy+'</b>'))return}
  ch.forEach(c=>c.className='dn');sdCap(root,'👀 <b class="en">'+x.L+'</b>：字首唸 <b>'+L[0].zy+'</b>　➜　字尾唸 <b>'+L.slice(1).map(w=>w.zy).join(' 或 ')+'</b>');if(!await sdRow(root,x,L,me))return;return sdDone(p,root)}
/* 🎭 遊戲：看 字 裡 發亮 的 字母 ➜ 拖 進 字首 門 或 字尾 門 */
function sdSide(x){const all=x.sides.map(s=>[s.w,s.ex[0],s.ex[1],s.ex[2]]).concat(x.pool),w=R(all),end=w[0]===1;
  const S=parse(w[1]);let pos=-1,k=0;S.forEach(Bx=>Bx.forEach(b=>b.ch.forEach(c=>{if(c.l&&c.l[0]===x.L&&(end?true:pos<0))pos=k;k++})));
  const beg=x.sides[0],ends=x.sides.slice(1);
  /* 第一百一十三次 老師 6 甲：字母 下面 不 放 注音（hideT）；兩 扇 門 放 在 單字 下面、左右 每 題 隨機（不 靠近 字首／字尾）＝ 要 真的 懂 才 拖得對 */
  const gB='<div class="sdgate c zg" data-v="0">🟢<b>字首</b>'+zTile(beg.t,0,beg.au)+'</div>',gE='<div class="sdgate v zg" data-v="1">🔴<b>字尾</b>'+ends.map(s=>zTile(s.t,s.coda,s.au)).join('')+'</div>';
  B().innerHTML='<div class="gq">🎭 發亮 的 <b class="en">'+x.L+'</b> 在 這個 字 裡 唸 哪 一個 聲音？把 它 <b>拖</b> 進 對 的 門</div><div class="sdsort zn"><div class="sdmid"><div class="sdblk zblk"><div class="wrow">'+wordHTML(w[1],{hideT:1})+'</div></div></div><div class="sdgts">'+(Math.random()<.5?gB+gE:gE+gB)+'</div></div>';
  B().appendChild(earBtn(w[2]));const cks=qsa(B(),'.zblk .ck');if(cks[pos])cks[pos].classList.add('zlit');
  const blk=B().querySelector('.sdblk'),gs=[...B().querySelectorAll('.sdgate')];
  const info=ok=>({spec:w[1],au:w[2],zh:'',idx:x.i,yours:ok?undefined:(end?'字首':'字尾'),tip:'<b class="en">'+w[3]+'</b> 的 <b class="en">'+x.L+'</b> 在 '+(end?'字尾 ➜ 唸 '+ends.map(s=>zZy(s.t,s.coda)).join('／'):'字首 ➜ 唸 '+zZy(beg.t,0))});
  const go=v=>{const ok=v===end;const gt=B().querySelector('.sdgate[data-v="'+(v?1:0)+'"]');gt.classList.add(ok?'ok':'no');const c=ctr(gt);if(ok)sparks(c[0],c[1],18);if(!ok&&!G.re&&G.q<(G.N||NQ)-1){G.sdr=G.sdr||[];G.sdr.push({x,at:G.q+2})}answer(ok,info(ok))};
  sdDrag(blk,gs,t=>go(t.dataset.v==='1'));G.hk={ok:()=>go(end),no:()=>go(!end)};begin(15,()=>info(false));play1(w[2])}
async function sdRead(x,ex,me,only){const S=parse(x.ex[0]),cks=qsa(ex,'.ck'),H=sdHits(x),bd=ex.closest('.sdbd');let k=0;for(const Bx of S)for(const b of Bx)for(const c of b.ch){const n=k++,el=cks[n];if(!c.t||b.type==='g'||!el)continue;const hit=H.indexOf(n)>=0||(x.k==='ax'&&c.t==='ah');if(hit)el.classList.add('sdhit');
    qsa(el,'.dt i').forEach(i=>i.classList.add('on'));if(hit&&bd)bd.classList.add('lit');const ok=await sdSay(auOf(c.t,b.coda)==='s_ah'&&x.k==='ax'?'s_ax':auOf(c.t,b.coda),me,el);if(bd)bd.classList.remove('lit');if(!ok)return false}
  if(only)return true;if(!await sdW(250,me))return false;await sayWhole(ex.querySelector('.wrow'),x.ex[1],me);return me===TOK}
function sdDone(p,root){if(root!==$('#sdStage'))return;SDDONE[sdKey(p)]=1;LS.s('sdd2',SDDONE);const it=SDLIST[p],th=SND.TH[it.ti],last=!SDLIST[p+1]||SDLIST[p+1].ti!==it.ti;
  root.insertAdjacentHTML('beforeend','<div class="sdend">'+(last?'<button class="btn go sdgo" data-sdg="'+it.ti+'">🎮 <span class="sdlgt">練習這個主題：</span>'+SND.GN[th.g][0]+' '+SND.GN[th.g][1]+'</button>':'')+(SDLIST[p+1]?'<button class="btn gold" data-sdp="'+(p+1)+'">▶ 下一部：'+SDLIST[p+1].n+'</button>':'')+'</div>');const hd=root.querySelector('.sdh');if(hd)hd.classList.add(root.querySelector('.sdchs')?'e':'ed');sdFit(root);sdFit0(root);sdNav();sdSee(root,1)}
/* ── 分頁 畫面 ── */
/* 左邊（直放 ＝ 上面）的清單重畫，高度會變 ➜ 把捲動補回來，正在看的動畫不會跑掉 */
function sdNav(){const m=document.querySelector('main'),st=$('#sdStage'),y=st&&st.offsetHeight?st.getBoundingClientRect().top:null,own=m&&st&&Math.abs(m.scrollTop-(st._ss||0))<=3;sdNav0();if(m&&y!==null){const d=st.getBoundingClientRect().top-y;if(Math.abs(d)>1){m.scrollTop+=d;if(own)st._ss=m.scrollTop}}}
function sdNav0(){const t=$('#sdThs');if(!t)return;const cur=SDLIST[SDP]?SDLIST[SDP].ti:SDT;
  t.innerHTML=SND.TH.map((x,i)=>{const ps=SDLIST.map((y,j)=>[y,j]).filter(z=>z[0].ti===i),dn=ps.every(z=>SDDONE[sdKey(z[1])]);return '<button class="sdthb'+(i===cur?' on':'')+(dn?' dn':'')+'" data-sdt="'+i+'"><b>'+(i+1)+'</b> '+x.ic+' '+x.n+'<small>動畫 第 '+(ps[0][1]+1)+(ps.length>1?'～'+(ps[ps.length-1][1]+1):'')+' 部'+(dn?' ✔':'')+'</small></button>'}).join('');
  const th=SND.TH[cur],ps=SDLIST.map((y,j)=>[y,j]).filter(z=>z[0].ti===cur);
  $('#sdInfo').innerHTML='<div class="sdgoal">🎯 <b>'+th.goal+'</b>　💪 '+th.why+'</div><div class="sdps">'+ps.map(z=>'<button class="sdpb'+(z[1]===SDP?' on':'')+(SDDONE[sdKey(z[1])]?' dn':'')+'" data-sdp="'+z[1]+'">'+(z[0].k?sdTile(SND.BY[z[0].k]):'<span class="sdtile c">'+(z[0].intro===1?'44':'⇄')+'</span>')+'<span>第 '+(z[1]+1)+' 部</span></button>').join('')+
    '<button class="btn go sdgo" data-sdg="'+cur+'">🎮 '+SND.GN[th.g][0]+' '+SND.GN[th.g][1]+'</button></div>'}
function sdTab(){SDP=Math.min(LS.g('sdp',0),SDLIST.length-1);sdNav();sdCard(SDP)}
function sdCard(p){TOK++;const it=SDLIST[p];SDP=p;sdNav();const x=it.k&&SND.BY[it.k];
  $('#sdStage').innerHTML='<div class="sdh">第 '+(p+1)+' 部｜'+SND.TH[it.ti].ic+' '+SND.TH[it.ti].n+'</div><div class="sdstart">'+(x&&x.zone==='d'?'<div class="zdl">'+sdSp(x.L)+'<span class="zdt">'+x.sides.map(s=>(s.w?'🔴':'🟢')+zTile(s.t,s.coda,s.au)).join('')+'</span></div>':x?'<div class="sdcard '+(x.v?'v':'c')+'"><div class="sdtop">'+sdTile(x,1)+'</div><div class="sdsps">'+x.sp.map(s=>sdSp(s,x)).join('')+'</div></div>':'<div style="font-size:64px">'+(it.intro===1?'🔤 44':'👀 ⇄ 👂')+'</div>')+'<div class="cap">'+it.n+'</div><button class="btn go" data-sdplay="'+p+'" style="font-size:30px;min-height:70px">▶ 播放 動畫</button></div>'}
function sdIdx(){let o=$('#sdIdxP');if(!o){o=H('div','');o.id='sdIdxP';document.body.appendChild(o)}o.hidden=false;
  o.innerHTML='<div class="pnl"><div class="ctl"><b style="font-size:26px">📑 目次：44 音 字卡 '+SDLIST.length+' 部 動畫</b><button class="btn" id="sdIdxX">✖ 關閉</button></div>'+SND.TH.map((t,i)=>'<h3>'+(i+1)+'. '+t.ic+' '+t.n+'</h3><div class="sdps">'+SDLIST.map((y,j)=>[y,j]).filter(z=>z[0].ti===i).map(z=>'<button class="sdpb'+(SDDONE[sdKey(z[1])]?' dn':'')+'" data-sdp="'+z[1]+'">'+(z[0].k?sdTile(SND.BY[z[0].k]):'')+'<span>第 '+(z[1]+1)+' 部 '+z[0].n+(SDDONE[sdKey(z[1])]?' ✔':'')+'</span></button>').join('')+'</div>').join('')+'</div>';
  $('#sdIdxX').onclick=()=>{o.hidden=true}}
document.addEventListener('click',e=>{const sc=e.target.closest('[data-sdc]');if(sc){const c=sc.dataset.sdc;
    if(c==='idx')sdIdx();else if(c==='pause'){PAUSED=!PAUSED;sc.textContent=PAUSED?'▶ 繼續':'⏸️ 暫停'}else if(c==='slow'){SLOW=SLOW>1?1:1.6;sc.classList.toggle('on',SLOW>1)}
    else if(c==='again')sdPlay(SDP);else if(c==='prev'&&SDP>0){sdCard(SDP-1);sdPlay(SDP)}else if(c==='next'&&SDP<SDLIST.length-1){sdCard(SDP+1);sdPlay(SDP)}return}
  const t=e.target.closest('[data-sdt]');if(t){const i=+t.dataset.sdt;const p=SDLIST.findIndex(y=>y.ti===i);SDT=i;LS.s('sdt',i);sdCard(p);return}
  const p=e.target.closest('[data-sdp]');if(p){const o=$('#sdIdxP');if(o)o.hidden=true;sdCard(+p.dataset.sdp);sdPlay(+p.dataset.sdp);return}
  const pl=e.target.closest('[data-sdplay]');if(pl){sdPlay(+pl.dataset.sdplay);return}
  const g=e.target.closest('[data-sdg]');if(g){start('sd'+sdId(+g.dataset.sdg));return}
  const a=e.target.closest('[data-sda]');if(a&&!e.target.closest('#game')){a.classList.add('on');say(a.dataset.sda).then(()=>a.classList.remove('on'));return}
  const zw=e.target.closest('[data-zw]');if(zw){sayWhole(zw.parentNode.querySelector('.wrow'),zw.dataset.zw,++TOK);return}
  const w=e.target.closest('[data-sdw]');if(w){const x=SND.BY[SDLIST[+w.dataset.sdw].k];sayWhole(w.parentNode.querySelector('.wrow'),x.ex[1],++TOK)}});
/* ── 30 秒 複習 動畫（遊戲 開始 前）：這 個 主題 每 一張 卡 的 關鍵 一幕（注音 ➜ 字母 ➜ 聲音）── */
async function sndReview(ti,root){const me=++TOK,th=SND.TH[ti],L=th.items.length?th.items.map(k=>SND.BY[k]):[SND.BY.eh,SND.BY.ee,SND.BY.b];
  root.innerHTML='<div class="sdrev"></div><div class="sdcap"></div>';const R0=root.querySelector('.sdrev');
  if(!th.items.length){sdCap(root,'🔴 母音：嘴巴 打開　🔵 子音：嘴唇、舌頭、牙齒 擋 一下')}
  for(const x of L){if(me!==TOK)return;if(x.zone==='d'){R0.innerHTML='<div class="zdl sm">'+sdSp(x.L)+'</div>'+x.sides.map(s=>'<div class="sdlane zds in '+(s.w?'end':'beg')+'"><span class="sdl">'+(s.w?'🔴 字尾':'🟢 字首')+'</span><span class="sdq">'+zTile(s.t,s.coda,s.au,1)+'<b class="en zrw">'+s.ex[2]+'</b></span></div>').join('');sdCap(root,'🎭 <b class="en">'+x.L+'</b>：字首、字尾 唸法 不一樣');for(const t of qsa(R0,'.sdtile')){if(!await sdSay(t.dataset.sda,me,t))return;if(!await sdW(250,me))return}if(!await sdW(900,me))return;continue}
    R0.innerHTML='<div class="sdcard '+(x.v?'v':'c')+' sm"><div class="sdtop">'+sdTile(x,1)+'</div><div class="sdsps">'+x.sp.map(s=>sdSp(s,x)).join('')+'</div></div>';
    if(th.items.length)sdCap(root,(x.sp.length>1?'👂 聽到 <b>'+sdZy(x)+'</b> ➜ <b class="en">'+sdLb(x)+'</b>':'👀 <b class="en">'+x.sp[0]+'</b> ➜ 🔊 <b>'+sdZy(x)+'</b>'));
    const W=sdWd(x.k);if(W.length)R0.insertAdjacentHTML('beforeend','<div class="sdar3 rv">'+W.map(w=>'<span class="sdmini" data-sdau="'+w[2]+'"><span class="sdpc in">'+sdPicOf(w)+'</span><b class="en">'+sdWM(w,x)+'</b><span class="sdmz">'+w[4]+'</span></span>').join('')+'</div>');
    if(!await sdSay(x.au,me,R0.querySelector('.sdtile')))return;if(L.length<=7)for(const c of qsa(R0,'.sdmini')){if(!await sdW(200,me))return;c.classList.add('on');await sayW(c.dataset.sdau,me);c.classList.remove('on');if(me!==TOK)return}   /* 2026-12-29：聲音只唸一次，再唸最常見的單字 */
    if(!await sdW(Math.max(800,Math.round(24000/L.length)-1500-W.length*1000),me))return}
  sdCap(root,'✔ 複習 完 了！按〔▶ 開始〕')}
/* ══ 遊戲：sd0～sd12（每 個 主題 一個；名字 ＝ 真的 玩法）══ */
SND.TH.forEach((t,i)=>{const g=SND.GN[t.g],sd='sd'+sdId(i);GM[sd]={ic:g[0],nm:'44 音 '+(i+1)+'｜'+g[1],goal:t.goal,how:g[2],T:t.g==='catch'?20:t.g==='sort'?12:15,q:()=>sdQ(i)};GREV[sd]=['snd'+i,t.why]});
function sdPool(ti){const t=SND.TH[ti];return (t.items.length?t.items:SND.ALL.map(x=>x.k)).map(k=>SND.BY[k]).filter(x=>t.g==='sort'||t.g==='pick'||!x.weak)}
function sdPick(ti){G.sdr=G.sdr||[];const k=G.sdr.findIndex(r=>r.at<=G.q);if(k>=0){G.re=1;return G.sdr.splice(k,1)[0].x}G.re=0;const L=sdPool(ti);let x;for(let i=0;i<6;i++){x=R(L);if(x!==G.sdl)break}G.sdl=x;return x}
function sdInfo(x,yours){return {spec:x.ex[0],au:x.ex[1],zh:'',idx:x.i,yours,tip:'<b>'+sdZy(x)+'</b> ＝ <span class="en">'+sdLb(x)+'</span>',sdx:x}}
function sdAns(ok,x,yours){if(!ok&&!G.re&&G.q<(G.N||NQ)-1){G.sdr=G.sdr||[];G.sdr.push({x,at:G.q+2})}answer(ok,sdInfo(x,ok?undefined:yours))}
function sdDist(x,n){const own=new Set(x.sp);if(TSZK.indexOf(x.k)>=0)TSZK.forEach(k=>{if(k!==x.k&&SND.BY[k])SND.BY[k].sp.forEach(t=>own.add(t))});['ss','zz'].forEach(t=>{if(TSZK.indexOf(x.k)>=0)own.add(t)});if(x.k==='aa'||x.k==='ao')SND.BY[x.k==='aa'?'ao':'aa'].sp.forEach(t=>own.add(t));   /* ㄚ、ㄛ：很多 美國人 唸 一樣 ➜ 不 一起 當 選項 */let L=[];x.cf.forEach(k=>SND.BY[k].sp.forEach(s=>{if(!own.has(s)&&L.indexOf(s)<0)L.push(s)}));
  SND.ALL.filter(y=>y.v===x.v&&y!==x&&!y.weak).forEach(y=>y.sp.forEach(s=>{if(!own.has(s)&&L.indexOf(s)<0)L.push(s)}));return L.slice(0,Math.max(n,3)).slice(0,n)}
function sdQ(ti){const t=SND.TH[ti],x=sdPick(ti);return ({sort:sdSort,catch:sdCatch,shoot:sdShoot,pick:sdPickG,side:sdSide})[t.g](x,ti)}
/* 拖 的 共用：手指／滑鼠 拖 一個 東西，放開 時 回傳 碰到 的 目標 */
function sdDrag(el,targets,onDrop){let sx,sy,ox,oy,dn=false;el.style.touchAction='none';
  el.onpointerdown=e=>{if(G&&G.lock===G.q)return;dn=true;el.setPointerCapture(e.pointerId);const r=el.getBoundingClientRect();sx=e.clientX;sy=e.clientY;ox=0;oy=0;el.classList.add('drag')};
  el.onpointermove=e=>{if(!dn)return;ox=e.clientX-sx;oy=e.clientY-sy;el.style.transform='translate('+ox+'px,'+oy+'px) scale(1.08)';const r=el.getBoundingClientRect();targets.forEach(t=>t.classList.toggle('hov',sdHit(r,t)))};
  el.onpointerup=()=>{if(!dn)return;dn=false;el.classList.remove('drag');const r=el.getBoundingClientRect(),hit=targets.find(t=>sdHit(r,t));targets.forEach(t=>t.classList.remove('hov'));if(hit)onDrop(hit);else el.style.transform=''}}
function sdHit(r,t){const q=t.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;return cx>q.left&&cx<q.right&&cy>q.top&&cy<q.bottom}
/* 🔀 分類 閘門（主題 1）：聲音 方塊 飛 進來 ➜ 拖 進 🔴 母音 門 或 🔵 子音 門 */
function sdSort(x){B().innerHTML='<div class="gq">🔊 這 是 <b>母音</b> 還是 <b>子音</b>？把 方塊 <b>拖</b> 進 門</div><div class="sdsort"><div class="sdgate v" data-v="1">🔴<b>母音</b><small>嘴巴 打開</small></div><div class="sdmid"><div class="sdblk">'+sdTile(x,1)+'<div class="sdsps">'+x.sp.map(s=>sdSp(s,x)).join('')+'</div></div></div><div class="sdgate c" data-v="0">🔵<b>子音</b><small>擋 一下</small></div></div>';
  B().appendChild(earBtn(x.au));const blk=B().querySelector('.sdblk'),gs=[...B().querySelectorAll('.sdgate')];
  const go=v=>{const ok=v===x.v;const gt=B().querySelector('.sdgate[data-v="'+(v?1:0)+'"]');gt.classList.add(ok?'ok':'no');const c=ctr(gt);if(ok)sparks(c[0],c[1],18);sdAns(ok,x,v?'母音':'子音')};
  sdDrag(blk,gs,t=>go(t.dataset.v==='1'));G.hk={ok:()=>go(x.v),no:()=>go(!x.v)};begin(GM['sd'+0].T,()=>sdInfo(x));play1(x.au)}
/* 🧺 拼法 接接樂：聽 ➜ 字母 塊 掉 下來 ➜ 拖 籃子 接住 每 一個 對 的 拼法、躲開 錯 的 */
function sdCatch(x,ti){const good=x.sp.slice(),bad=sdDist(x,Math.max(2,5-good.length)),tiles=SH(good.map(s=>[s,1]).concat(bad.map(s=>[s,0])));
  B().innerHTML='<div class="gq">🔊 聽 ➜ <b>接住 每 一個</b> 會 唸 <b>'+sdZy(x)+'</b> 的 拼法（'+good.length+' 個），躲開 錯 的</div><div class="sdsky"><div class="sdbask">🧺<span class="sdgot"></span></div></div>';B().appendChild(earBtn(x.au));
  const sky=B().querySelector('.sdsky'),bk=B().querySelector('.sdbask'),got=bk.querySelector('.sdgot'),me=G;let bx=.5,caught=0,fin=false;
  const place=()=>{bk.style.left=(bx*100)+'%'};place();sky.style.touchAction='none';
  sky.onpointerdown=sky.onpointermove=e=>{if(e.type==='pointermove'&&!e.buttons&&e.pointerType==='mouse')return;const r=sky.getBoundingClientRect();bx=Math.max(.08,Math.min(.92,(e.clientX-r.left)/r.width));place()};
  const finish=(ok,yours)=>{if(fin||G!==me)return;fin=true;cancelAnimationFrame(raf);sdAns(ok,x,yours)};
  const F=tiles.map((t,i)=>{const e=H('div','sdfall'+(t[1]?' g':''),sdSp(t[0],x));e.dataset.s=t[0];sky.appendChild(e);return {e,s:t[0],good:t[1],x:.1+(i%5)*.2+Math.random()*.03,t0:i*(window.__PHFAST?0:1.15),y:-.15,done:0}});
  const t0=performance.now(),dur=window.__PHFAST?.2:3.4*(SLOW>1?1.4:1);let raf;
  const step=now=>{if(fin||G!==me)return;const s=(now-t0)/1000,H0=sky.clientHeight,W0=sky.clientWidth;let left=0;
    F.forEach(f=>{if(f.done)return;const p=(s-f.t0)/dur;if(p<0){f.e.style.opacity=0;left++;return}f.y=p;f.e.style.opacity=1;f.e.style.left=(f.x*100)+'%';f.e.style.top=(p*(H0-70))+'px';
      if(p>=.86){const cx=f.x,near=Math.abs(cx-bx)<.13;f.done=1;if(near){f.e.classList.add(f.good?'okc':'noc');if(f.good){caught++;got.textContent=caught+' / '+good.length;const c=ctr(f.e);sparks(c[0],c[1],12)}else{finish(false,'接到 '+f.s);return}}else{f.e.classList.add('miss');if(f.good){finish(false,'漏 接 '+f.s);return}}}else left++});
    if(!left&&!fin){finish(caught===good.length,'');return}raf=requestAnimationFrame(step)};
  G.hk={ok:()=>finish(true),no:()=>finish(false,bad[0]?'接到 '+bad[0]:'')};begin(GM['sd'+sdId(ti)].T,()=>{fin=true;cancelAnimationFrame(raf);return sdInfo(x)});play1(x.au).then(()=>{if(G===me&&!fin&&!window.__PHFAST)raf=requestAnimationFrame(step)})}
/* 🎯 聽音 射擊：聽 ➜ 字母 靶 飛 來 飛 去 ➜ 打中 對 的 */
function sdShoot(x,ti){const good=R(x.sp),opts=SH([good].concat(sdDist(x,3)));
  B().innerHTML='<div class="gq">🔊 聽 ➜ <b>打中</b> 會 唸 這個 聲音 的 靶</div><div class="sdfield"><div class="sdgun">🔫</div></div>';B().appendChild(earBtn(x.au));
  const fd=B().querySelector('.sdfield'),me=G;let fin=false,raf;const T=opts.map((s,i)=>{const e=H('button','sdtgt',sdSp(s,x));e.dataset.s=s;fd.appendChild(e);return {e,s,x:[.22,.78,.22,.78][i]+(Math.random()-.5)*.1,y:[.22,.22,.6,.6][i]+(Math.random()-.5)*.08,vx:(Math.random()<.5?-1:1)*(.10+.08*Math.random()),vy:(Math.random()<.5?-1:1)*(.07+.06*Math.random())}});
  const shoot=s=>{if(fin||G!==me)return;fin=true;cancelAnimationFrame(raf);const t=T.find(q=>q.s===s),ok=s===good,c=ctr(t.e),g=ctr(fd.querySelector('.sdgun'));const L=H('div','sdlaser');L.style.left=g[0]+'px';L.style.top=g[1]+'px';L.style.width=Math.hypot(c[0]-g[0],c[1]-g[1])+'px';L.style.transform='rotate('+Math.atan2(c[1]-g[1],c[0]-g[0])+'rad)';document.body.appendChild(L);setTimeout(()=>L.remove(),350);
    t.e.classList.add(ok?'hit':'no');if(ok)sparks(c[0],c[1],26);sdAns(ok,x,s)};
  T.forEach(t=>t.e.onclick=()=>shoot(t.s));let last=performance.now();
  const step=now=>{if(fin||G!==me)return;const dt=Math.min(.05,(now-last)/1000)/(SLOW>1?1.6:1);last=now;T.forEach(t=>{t.x+=t.vx*dt;t.y+=t.vy*dt;if(t.x<.08||t.x>.92)t.vx*=-1;if(t.y<.06||t.y>.74)t.vy*=-1;t.x=Math.max(.08,Math.min(.92,t.x));t.y=Math.max(.06,Math.min(.74,t.y));t.e.style.left=(t.x*100)+'%';t.e.style.top=(t.y*100)+'%'});raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);G.hk={ok:()=>shoot(good),no:()=>shoot(opts.find(s=>s!==good))};begin(GM['sd'+sdId(ti)].T,()=>{fin=true;cancelAnimationFrame(raf);return sdInfo(x)});play1(x.au)}
/* 🔊 看字 選聲：看 字母（同 一個 拼法 有 兩種 聲音 的 ＝ 看 例字）➜ 點 三顆 聲音 球 聽 ➜ 把 字母 拖 進 聲音 一樣 的 球 */
function sdPickG(x,ti){const s=R(x.sp),amb=SND.ALL.some(y=>y!==x&&y.sp.indexOf(s)>=0);let others=x.cf.map(k=>SND.BY[k]).filter(y=>y.au!==x.au&&!y.weak);others=SH(others).slice(0,2);const orbs=SH([x].concat(others));
  B().innerHTML='<div class="gq">👀 看 ➜ 點 <b>聲音 球</b> 聽聽看 ➜ 把 字母 <b>拖</b> 進 聲音 一樣 的 那 一顆</div><div class="sdpick"><div class="sdgem">'+(amb?'<div class="wrow">'+wordHTML(x.ex[0],{hideT:1})+'</div><small>（看 '+s+' 在 這個 字 裡）</small>':sdSp(s,x))+'</div><div class="sdorbs">'+orbs.map((y,i)=>'<div class="sdorb" data-o="'+i+'"><b>'+'ABC'[i]+'</b><span>🔊</span></div>').join('')+'</div></div>';
  const gem=B().querySelector('.sdgem'),os=[...B().querySelectorAll('.sdorb')];
  os.forEach((o,i)=>o.onclick=()=>{if(o.classList.contains('drag'))return;os.forEach(q=>q.classList.remove('on'));o.classList.add('on');say(orbs[i].au).then(()=>o.classList.remove('on'))});
  const go=i=>{const ok=orbs[i]===x;os[i].classList.add(ok?'ok':'no');const c=ctr(os[i]);if(ok)sparks(c[0],c[1],20);sdAns(ok,x,'選了 '+'ABC'[i]+'（'+sdZy(orbs[i])+'）')};
  sdDrag(gem,os,t=>go(+t.dataset.o));G.hk={ok:()=>go(orbs.indexOf(x)),no:()=>go(orbs.findIndex(y=>y!==x))};begin(GM['sd'+sdId(ti)].T,()=>sdInfo(x))}
window.PHSND={hit:(r)=>sdHitL(r,r._sdx),SDLIST,sdPlay,sdCard,sndReview,sdTab,sdIdx,start:k=>start(k),G:()=>G,sdId,sdKey,get SDP(){return SDP}};

/* ══ 2026-11-19 第六十三次 老師 1、2：🃏 聽音 卡牌 對決（6 關 ✕ 🟢 基礎／🔵 進階）══
 * 基礎 ＝ 聽 一個 音 ➜ 選「注音／KK／IPA 方塊＋字母」卡（老師 截圖 1）；進階 ＝ 同樣 的 音 ➜ 選「只有 字母」卡（老師 截圖 2）。
 * 一場 10 題，**由 易 到 難**（認知 心理學：先 好 分 的 再 難 分 的、選項 慢慢 變多）：第 1～3 題 2 張 卡（差 很 多 的 音）➜ 第 4～6 題 3 張 ➜ 第 7～10 題 4 張（一定 有 容易 搞混 的 音）；
 * 這 一關 每 一個 音 都 會 考 到，錯 的 隔 1 題 再 考。玩法：聽 ➜ 點 卡 ＝ 卡牌 飛 出去 打 反派（老師 的 DARK OVERLORD／SHADOW SCHEMER 圖），10 題 打 光 血條 ＝ 擊敗；🔥 連對、⚡ 愈 快 愈 痛。
 * 進階：拼法 有 一樣 的 兩個 音（長 oo／短 oo、ow）不 會 一起 出現（只 看 字母 分 不 出來）。*/
const SCL={b:'🟢 基礎',a:'🔵 進階'};
/* 第六十四次：10 關（_snd.js GS），每 一關 一個 完全 不同 的 遊戲（SGI ＝ 名字＋玩法；遊戲 本身 在 _map_snd2.js）*/
const SGI={card:['🃏','聽音 卡牌 對決','點 對 的 卡 ➜ 卡牌 飛 出去 打 反派',12],bow:['🏹','星弓 神射手','手指 按住 弓 <b>往 後 拉</b> 瞄準 ➜ 放開 射 中 對 的 符文 盾',18],run:['🏃','極速 跑酷 傳送門','按 ◀ ▶（或 左右 滑）<b>換 跑道</b>，穿過 對 的 傳送門',14],
  beat:['🥁','雷霆 節奏','音符 掉 進 <b>光圈</b> 的 那 一刻 按〔💥 打擊〕，只 打 對 的 音符',18],orb:['🔮','共鳴 水晶','把 中間 的 聲音 光球 <b>拖</b> 進 對 的 水晶',15],orbit:['🛰️','軌道 狙擊','盾牌 繞著 魔王 轉 ➜ 點 哪裡 雷射 就 射 到 哪裡，<b>要 打 在 它 轉 到 的 地方</b>',16],
  fly:['🎯','聽音 射擊','靶 在 天上 飛 ➜ <b>點 一下</b> 打中 對 的 靶',16],drop:['🧺','拼法 接接樂','牌 一張 一張 掉 下來 ➜ <b>拖 籃子</b> 接住 對 的 牌，躲開 錯 的',22],   /* 2026-12-27：第 6、第 8 關（玩法 ＝ 下半部 已經 有 的 兩種）*/
  jump:['🌋','熔岩 跳躍 總決戰','浮石 在 岩漿 上 漂 ➜ 對 的 浮石 漂 到 <b>腳 前面 的 光圈</b> 時 按〔🦘 跳〕',16]};
/* 總複習 25 題：20 個 母音 每 個 都 考 到，還 留 位子 給 答錯 的 隔 1 題 再 考 */
function sgN(gi){const g=SND.GS[gi];return g.rev===2?25:Math.max(10,g.items.length+1)}
SND.GS.forEach((g,i)=>['b','a'].forEach(l=>{if(!SGI[g.g])return;const s=SGI[g.g];GM['sc'+g.id+l]={N:sgN(i),ic:s[0],nm:'44 音 第 '+(i+1)+' 關 '+SCL[l]+'｜'+s[1],goal:g.n+(l==='b'?'：聽 ➜ 選 注音＋字母':'：聽 ➜ 只 看 字母 選'),how:'🔊 聽 一個 聲音 ➜ '+s[2]+(l==='b'?'（上面 有 注音 和 字母）':'（只 有 字母）'),T:s[3],q:()=>(g.g==='card'?scQ:SGQ[g.g])(i,l)};
  GREV['sc'+g.id+l]=['sndS'+i,g.rev===2?'全部 母音 都 分 得 出來 ＝ 看 到 任何 字 都 唸 得 出 母音':g.rev?'學過 的 混 在 一起 也 分 得 出來 ＝ 真的 記住 了':'聽到 聲音 就 想到 字母 ＝ 拼字、唸 字 的 地基']}));
function scConf(a,b,l){if(a===b)return true;if(TSZK.indexOf(a.k)>=0&&TSZK.indexOf(b.k)>=0)return true;   /* 第七十四次（老師）：th（無聲）、s、z 太 難 聽 出 差別 ＝ 不 同時 當 選項 */if((a.k==='aa'&&b.k==='ao')||(a.k==='ao'&&b.k==='aa'))return true;   /* 2026-12-27：ㄚ、ㄛ 很多 美國人 唸 一樣 */if(l==='a'&&a.sp.some(s=>b.sp.indexOf(s)>=0))return true;if(l==='b'&&sdZy(a)===sdZy(b))return true;return false}
function scPickX(gi){const L=SND.GS[gi].items.map(k=>SND.BY[k]);G.sdr=G.sdr||[];const k=G.sdr.findIndex(r=>r.at<=G.q);if(k>=0){G.re=1;return G.sdr.splice(k,1)[0].x}G.re=0;
  if(!G.scq||!G.scq.length){G.scq=SH(L);if(G.sdl&&G.scq[0]===G.sdl)G.scq.push(G.scq.shift())}const x=G.scq.shift();G.sdl=x;return x}
function scOpts(x,gi,l){const NN=G.N||10,n=G.q<Math.round(NN*.3)?2:G.q<Math.round(NN*.6)?3:4,L=SND.GS[gi].items.map(k=>SND.BY[k]).filter(y=>!scConf(x,y,l)&&!L0(y)),cf=SH(L.filter(y=>x.cf.indexOf(y.k)>=0)),far=SH(L.filter(y=>x.cf.indexOf(y.k)<0&&y.v===x.v));
  function L0(y){return y.weak}let pick;if(n===2)pick=(far.length?far:SH(L)).slice(0,1);else{pick=(n===4?cf.slice(0,2):cf.slice(0,1)).filter((y,i,A)=>!A.slice(0,i).some(z=>scConf(y,z,l)));for(const y of SH(L))if(pick.length<n-1&&pick.indexOf(y)<0&&!pick.some(z=>scConf(y,z,l)))pick.push(y);
    /* 2026-12-27：這 一關 的 聲音 不 夠（第 3 關 只有 3 個）➜ 用 前面 關 學過 的 補 到 4 個（二選一、三選一 太 容易 猜 對；沒 學過 的 不 放）*/
    if(pick.length<n-1)for(const y of SH(SND.GS.slice(0,gi).reduce((a,g)=>a.concat(g.items),[]).map(k=>SND.BY[k])))if(pick.length<n-1&&y.v===x.v&&!y.weak&&pick.indexOf(y)<0&&!scConf(x,y,l)&&!pick.some(z=>scConf(y,z,l)))pick.push(y)}   /* 第六十四次：補 的 也 不可以 跟 已經 選 的 分不出來（進階 uu／oo 都 拼 oo）*/
  /* 選項 之間 也 不可以 分不出來（進階：拼法 重複）*/pick=pick.filter((y,i)=>!pick.slice(0,i).some(z=>scConf(y,z,l)));return SH([x].concat(pick))}
function kqIn(y,l){return (l==='b'?'<span class="scz">'+sdTile(y)+'</span>':'')+'<span class="kqL m'+y.sp.length+'">'+y.sp.map(s=>sdSp(s,y)).join('<i class="kqS">/</i>')+'</span>'}
function kqCard(y,l){return '<button class="scd '+(y.v?'v':'c')+'" data-sc="'+y.k+'">'+kqIn(y,l)+'</button>'}
/* 第六十四次：別的 遊戲 用 的 小 一點 的 牌面（一樣 的 樣子：基礎 ＝ 注音（小字 KK）＋字母、進階 ＝ 只有 字母）*/
function kqFace(y,l){return '<span class="kqf '+(y.v?'v':'c')+(l==='b'?'':' a')+'" data-sc="'+y.k+'">'+kqIn(y,l)+'</span>'}
function scQ(gi,l){if(!G.N)G.N=sgN(gi);gHud();const x=scPickX(gi),O=scOpts(x,gi,l),me=G;G.sgO=O;G.sgQ=G.q;G.bhp=G.bhp==null?100:G.bhp;G.foe=G.foe||(gi%2?'foe2':'foe1');
  B().innerHTML='<div class="scar"><div class="scfoe"><img src="../g3mid/img/'+G.foe+'.webp" alt=""><div class="kqHP"><i style="width:'+G.bhp+'%"></i><b>'+G.bhp+'</b></div></div>'+
    '<div class="scask">🔊 聽 ➜ 選 對 的 卡'+(G.combo>=2?'　<span class="scfire">🔥 連對 '+G.combo+'</span>':'')+'</div><div class="scrow n'+O.length+'">'+O.map(y=>kqCard(y,l)).join('')+'</div></div>';
  B().appendChild(earBtn(x.au));const cs=[...B().querySelectorAll('.scd')];cs.forEach((c,i)=>{c.style.animationDelay=(i*.09)+'s'});
  const go=k=>{if(G!==me||G.lock===G.q)return;const y=SND.BY[k],c=B().querySelector('[data-sc="'+k+'"]'),ok=y===x,f=B().querySelector('.scfoe');
    if(ok){const a=c.getBoundingClientRect(),b=f.getBoundingClientRect();c.style.transition='transform .35s cubic-bezier(.5,-0.3,.7,1)';c.style.transform='translate('+(b.left+b.width/2-a.left-a.width/2)+'px,'+(b.top+b.height/2-a.top-a.height/2)+'px) rotate(25deg) scale(.4)';
      const dmg=Math.min(G.bhp,10);setTimeout(()=>{f.classList.add('hit');G.bhp-=dmg;const h=f.querySelector('.kqHP i');if(h)h.style.width=G.bhp+'%';const bb=f.querySelector('.kqHP b');if(bb)bb.textContent=G.bhp;const cc=ctr(f);fx('−'+dmg,cc[0]-20,cc[1]-60,'#FF6B6B');sparks(cc[0],cc[1],26);if(G.bhp<=0)f.classList.add('ko')},330)}
    else{c.classList.add('no');f.classList.add('laugh')}
    setTimeout(()=>sdAns(ok,x,y.sp.join('、')+'（'+sdZy(y)+'）'),ok?520:380)};
  cs.forEach(c=>c.onclick=()=>go(c.dataset.sc));G.hk={ok:()=>go(x.k),no:()=>go(O.find(y=>y!==x).k)};begin(GM['sc'+SND.GS[gi].id+l].T,()=>sdInfo(x));play1(x.au)}
/* 遊戲 開始 前 30 秒 複習 ＝ 這 一關 的 每 一個 音（注音 ➜ 字母 ➜ 聲音）*/
const sndReview0=sndReview;
sndReview=async function(ti,root){if(typeof ti==='string'&&/^S\d+$/.test(ti)){const gi=+ti.slice(1),me=++TOK,L=SND.GS[gi].items.map(k=>SND.BY[k]);root.innerHTML='<div class="sdrev"></div><div class="sdcap"></div>';const R0=root.querySelector('.sdrev');
  for(const x of L){if(me!==TOK)return;R0.innerHTML='<div class="sdcard '+(x.v?'v':'c')+' sm"><div class="sdtop">'+sdTile(x,1)+'</div><div class="sdsps">'+x.sp.map(s=>sdSp(s,x)).join('')+'</div></div>';
    sdCap(root,'🔊 <b>'+sdZy(x)+'</b> ➜ <b class="en">'+sdLb(x)+'</b>');if(!await sdSay(x.au,me,R0.querySelector('.sdtile')))return;if(!await sdW(Math.max(900,Math.round(26000/L.length)-1600),me))return}
  sdCap(root,'✔ 複習 完 了！按〔▶ 開始〕');return}return sndReview0(ti,root)};
/* 44 音 分頁 最 上面：🃏 練習 路線（6 關 ✕ 基礎 ➜ 進階；玩 過 ＝ ✔）*/
/* 第六十四次：練習 路線；2026-12-27 老師訊息 112 ➜ 12 關（母音 9 關 ＝ 學 3 關 ➜ 複習 ➜ 學 2 關 ➜ 複習 ➜ 學 1 關 ➜ 總複習；子音 3 關），每 一關 一個 完全 不同 的 遊戲 */
function scRoute(){const h=$('#scRoute');if(!h)return;const card=(g,i)=>{if(!SGI[g.g])return '<div class="scrc soon"><div class="scrn"><em>第 '+(i+1)+' 關</em>'+g.n+'<span class="scgm">🔜 這一關 的 全新 遊戲 製作 中</span><span>'+(g.rev?'<b class="scrcnt">'+g.items.length+' 個 音 混 在 一起</b>':g.items.map(k=>sdTile(SND.BY[k])).join(''))+'</span></div></div>';const s=SGI[g.g];return '<div class="scrc'+(g.rev?' rv'+g.rev:'')+'"><div class="scrn"><em>第 '+(i+1)+' 關</em>'+g.n+'<span class="scgm">'+s[0]+' '+s[1]+'</span><span>'+(g.rev?'<b class="scrcnt">'+g.items.length+' 個 音 混 在 一起</b>':g.items.map(k=>sdTile(SND.BY[k])).join(''))+'</span></div><div class="scrb">'+['b','a'].map(l=>'<button class="btn'+(l==='b'?' go':' gold')+(LS.g('pl_sc'+g.id+l,0)?' dn':'')+'" data-scg="'+g.id+l+'">'+SCL[l]+(LS.g('pl_sc'+g.id+l,0)?' ✔':'')+'</button>').join('')+'</div></div>'};
  h.innerHTML='<div class="scrt"><b>🎮 44 音 練習 路線</b><small>每 一關：先 看 動畫 ➜ 🟢 基礎（注音＋字母）➜ 🔵 進階（只 有 字母）；一次 只 練 3～5 個 新 的 音，學 幾 關 就 複習</small></div>'+
  '<div class="sckk">🔎 注音 下面 的 小字（例：<b>/æ/</b>）＝ <b>KK 音標</b>：雙語 注音 是 照 KK 音標 一個 一個 轉 出來 的</div>'+
  (window.SND_V2?'<a class="v2why" href="why.html">🎬 先 看：為什麼 要 學 44 個 音？雙語 注音 是 什麼？拼音 的 結構</a>':'')+'<div class="scgh">🔴 母音</div><div class="scrs">'+SND.GS.map((g,i)=>[g,i]).filter(z=>z[0].items.every(k=>SND.BY[k].v)).map(z=>card(z[0],z[1])).join('')+'</div>'+(typeof v8Rt==='function'?v8Rt():'')+
  '<div class="scgh">🔵 子音</div><div class="scrs">'+SND.GS.map((g,i)=>[g,i]).filter(z=>!z[0].items.every(k=>SND.BY[k].v)).map(z=>card(z[0],z[1])).join('')+'</div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-scg]');if(b)start('sc'+b.dataset.scg)});
const sdTab0=sdTab;sdTab=function(){sdTab0();scRoute();if(typeof k8Snd==='function')k8Snd()};
window.PHTSZ={onNear:onNear,bkNear:bkNear,scConf:scConf,sdDist:sdDist,SND:SND};   /* 第七十四次 量測 用（phonics/_verify_74.js）*/

/* 2026-12-07 第七十七次 老師 3(2)C：注音 ㄝ 正下方 ＝ 字母 e，字母 e 正下方 ＝ 例字 bed 的 e（例字 左右 移，讓 那 個 字母 對準）*/
function sdHits(x){const S=parse(x.ex[0]),o=[],L=[];let k=0;for(const Bx of S)for(const b of Bx)for(const c of b.ch){if(c.t&&b.type!=='g'&&c.t===x.t)o.push(k);L.push(c.l);k++}
  if(!o.length&&x.s)for(let i=0;i<L.length;i++)for(let j=i+1;j<=L.length;j++)if(!o.length&&L.slice(i,j).join('')===x.s)for(let q=i;q<j;q++)o.push(q);   /* ar or er ＝ 兩格（母音、r）*/
  return o}
function sdHitL(root,x){const w=root.querySelector('.sdex .wrow');if(!w)return [];const cks=qsa(w,'.ck');let I=sdHits(x);if(!I.length)return [];if(x.end)I=I.slice(-1);else{const g=[I[0]];for(let i=1;i<I.length&&I[i]===g[g.length-1]+1;i++)g.push(I[i]);I=g}   /* 一個字裡有兩個一樣的聲音（mom）➜ 字首看第一個、字尾看最後一個 */
  return I.map(i=>cks[i].querySelector('.L')||cks[i])}
function sdAlign(root,x){const sps=root.querySelector('.sdsps'),top=root.querySelector('.sdtop'),sp=sps&&sps.lastElementChild,L=sdHitL(root,x);if(!sp||!top||!L.length)return;
  const ht=L.map(e=>e.textContent.trim()).join('').toLowerCase(),mid=A=>{const R=A.map(e=>e.getBoundingClientRect());return (Math.min.apply(null,R.map(q=>q.left))+Math.max.apply(null,R.map(q=>q.right)))/2};
  const E=[top,sps],old=E.map(e=>e.style.transform);E.forEach(e=>{e.style.transition='none';e.style.transform=''});const hc=mid(L),same=[].find.call(sp.children,c=>c.textContent===ht)||sp,D=[hc-mid([top.firstElementChild||top]),hc-mid([same])];
  E.forEach((e,i)=>{e.style.transform=old[i]});void top.offsetWidth;E.forEach((e,i)=>{e.style.transition='transform .45s cubic-bezier(.3,1.2,.5,1)';e.style.transform='translateX('+Math.round(D[i])+'px)'})}
addEventListener('resize',()=>{const r=$('#sdStage');if(r&&r.querySelector('.sdbd'))sdFit(r);else if(r&&r.querySelector('.sdin'))sdFit0(r)});
document.addEventListener('click',e=>{const m=e.target.closest('.sdmini');if(!m)return;m.classList.add('on');sayW(m.dataset.sdau,++TOK).then(()=>m.classList.remove('on'))});
/* 2026-12-07 第七十七次 老師 3(2)D：點 例字 的 每 一個 字母 ＝ 唸 那 個 字母 的 聲音（b ➜ ㄅ），金框＋放大＋發光 */
document.addEventListener('click',e=>{const ck=e.target.closest('[data-ckspec] .ck');if(!ck)return;const w=ck.closest('[data-ckspec]'),cks=qsa(w,'.ck'),i=cks.indexOf(ck);if(i<0)return;e.stopPropagation();
  const S=parse(w.dataset.ckspec);let k=0,au=null;for(const Bx of S)for(const b of Bx)for(const c of b.ch){if(k===i&&!c.sil&&b.type!=='g')au=c.au||auOf(c.t,b.coda);k++}if(!au)return;
  cks.forEach(c=>c.classList.remove('ckgo'));ck.classList.add('ckgo');say(au).then(()=>ck.classList.remove('ckgo'))},true);
