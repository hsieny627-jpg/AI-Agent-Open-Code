/* lesson/_sent_add.js — 期末句型的頁型 add「還要加什麼字？」（四年級第 32～34 頁）；lesson/_sent.js 把它放進 _sent_rt.js 裡面（同一個範圍）
   老師 2026-12-27 訊息 92 第 20 點：「請引導學生逐步思考，請問學生：還需要加什麼英文單字，讓整句話的意思更完整並且不會造成溝通上的誤解。」
   左 ＝ 我想說的（清楚的照片）；右 ＝ 別人聽到的（少一個字 ➜ 照片看不清楚）。選對 ➜ 字飛進句子、右邊變清楚；兩張一樣了 ＝ 別人聽懂了。選錯不扣分，馬上看原因再選。
   c ＝ {r:整句, on:[一開始就有第幾個字], so:[[唸什麼,[第幾個字]],…], p:左邊的照片, zl:左邊的中文, st:[{p:右邊的照片, z:[[字, 左%, 上%],…], zr:右邊的中文, q:問學生的話, o:[選項，第一個是對的], put:[放進第幾個字], no:{選項:為什麼不是}, y:'選對了的話'}], ch:[從第幾個字, 到第幾個字], hide:[[第幾個字,…],…] ＝ 字不見了自己說} */
KIND.add=function(c,cd,steps,twice){var B=el('div','nwb'),P=el('div','nwp'),E=el('div','nwr'),H=el('div','shl nws'),O=el('div','nwo'),QB=el('div','nwqb'),row=paint(rowEl(c.r),1),ws=wds(row),ph=c.ph||'ph/',cur=null,fr=null,N=c.st.length;
  function pic(cl,h){var d=el('div','nwc '+cl,'<div class="nwh">'+h+'</div><div class="nwi"></div><div class="nwz"></div>');P.appendChild(d);return {d:d,i:d.querySelector('.nwi'),z:d.querySelector('.nwz')}}
  var L=pic('nwL','💭 我想說的'),R=pic('nwR','👂 別人聽到的');
  function img(x,p,z,ok){var o=arr(x.i.querySelectorAll('img')),m=el('img');m.src=ph+p+'.webp';m.alt='';m.draggable=false;arr(x.i.querySelectorAll('b')).forEach(function(b){x.i.removeChild(b)});x.i.appendChild(m);if(!quick()&&o.length&&m.animate)m.animate([{opacity:0},{opacity:1}],{duration:600});setTimeout(function(){o.forEach(function(y){if(y.parentNode)y.parentNode.removeChild(y)})},quick()?0:620);
    (z||[]).forEach(function(b){var s=el('b','',esc(b[0]));s.style.left=b[1]+'%';s.style.top=b[2]+'%';x.i.appendChild(s)});x.d.classList.toggle('ok',!!ok);pin(x)}
  /* 照片上的問號字：照片小的時候不可以跑到照片外面 */
  function pin(x){arr(x.i.querySelectorAll('b')).forEach(function(b){b.style.marginLeft='0';var w=x.i.clientWidth,l=b.offsetLeft-b.offsetWidth/2,r=l+b.offsetWidth,d=l<3?3-l:r>w-3?w-3-r:0;b.style.marginLeft=d.toFixed(0)+'px'})}
  B.appendChild(P);E.appendChild(row);B.appendChild(E);QB.appendChild(H);QB.appendChild(O);B.appendChild(QB);cd.appendChild(B);
  img(L,c.p);L.z.textContent=c.zl;img(R,c.st[0].p,c.st[0].z);R.z.textContent=c.st[0].zr;
  var last=ws.length-1,OPS=[0,1,2,3].map(function(k){var b=el('button','nwop');b.type='button';b.onclick=function(){if(cur)pick(b,k)};O.appendChild(b);return b});
  function tell(t){H.innerHTML='<span>'+tip(t)+'</span>';H.classList.add('on')}
  /* 版面：橫放 ＝ 兩張照片在左、問題和 4 個選項在右、句子在下面；直放 ＝ 由上到下。六種螢幕都放得下 */
  S.lay=function(){cd.style.zoom='';var top=$('#ani .atop').getBoundingClientRect().bottom,ctl=$('#ani .ctl').getBoundingClientRect().height,ah=cd.querySelector('.ah').offsetHeight,land=innerWidth>innerHeight,sd=land&&innerHeight<=640/* 老師的電腦：畫面很矮 */,h=innerHeight-top-ctl-ah-(sd?16:34)-innerHeight*.012,W=Math.min(innerWidth-30,1640),fs=Math.min(land?h*.2:h*.12,W*.1),i,qw=0,cap,rest,ph;
    B.classList.toggle('ls',land);cd.style.maxWidth=W+30+'px';row.style.zoom='';for(i=0;i<30;i++){row.style.setProperty('--fs',fs.toFixed(1)+'px');if(row.offsetWidth<=W-10&&(!land||E.offsetHeight<=h*.4))break;fs*=.95}
    cap=L.d.querySelector('.nwh').offsetHeight+L.z.offsetHeight;if(land){qw=sd?Math.min(560,W*.47):Math.max(390,Math.min(620,W*.34));QB.style.width=qw+'px';QB.style.minHeight=''}else{QB.style.width='';var h0=H.innerHTML,hm=0;/* 直放：問題和答錯的說明，行數不同也不會讓照片忽大忽小 */c.st.forEach(function(s){[s.q,s.y||''].concat(Object.keys(s.no).map(function(k){return s.no[k]})).forEach(function(t){H.innerHTML='<span>'+tip(t)+'</span>';hm=Math.max(hm,H.offsetHeight)})});H.innerHTML=h0;H.style.minHeight=hm+'px'}fitO(land);
    rest=h-E.offsetHeight-cap-(land?16:QB.offsetHeight+22);ph=Math.max(96,Math.min(rest,((land?W-qw-24:W)-20)/2/1.5,innerHeight*.5));B.style.setProperty('--nww',(ph*1.5).toFixed(0)+'px');B.style.setProperty('--nwf',Math.max(20,Math.min(36,ph*.13)).toFixed(0)+'px');if(fr)frp();pin(L);pin(R);regap()};
  /* 長的選項（living room）放不下 ➜ 4 個選項一起縮小一點（最小 26）；直放 ＝ 4 個排成一排 */
  function fitO(land){function set(v){OPS.forEach(function(b){b.style.fontSize=v})}set('');if(!OPS[0].firstChild)return;var f0=parseFloat(getComputedStyle(OPS[0]).fontSize),f=f0,i,bad=function(){return land?OPS.some(function(b){return b.scrollWidth>b.clientWidth+1}):OPS[3].offsetTop>OPS[0].offsetTop+4};for(i=0;i<16&&f>26&&bad();i++){f=Math.max(26,f*.95);set(f.toFixed(1)+'px')}if(!land&&bad())set('')}
  function frp(){var a=ws[fr._ab[0]].querySelector('.lt'),b=ws[fr._ab[1]].querySelector('.lt'),x0=off(a,row,'offsetLeft'),x1=off(b,row,'offsetLeft')+b.offsetWidth;fr.style.left=x0-5+'px';fr.style.width=x1-x0+10+'px';fr.style.top=off(a,row,'offsetTop')-4+'px';fr.style.height=a.offsetHeight+8+'px'}
  function frame(){if(fr||!c.ch)return;row.style.position='relative';fr=el('i','mwf nwf'+(quick()?'':' pop'));fr._ab=c.ch;row.appendChild(fr);frp()}
  function gaps(on){ws.forEach(function(w,i){if(on.indexOf(i)>=0){w.classList.add('in');w.classList.remove('gap')}else if(!isP(w))w.classList.add('gap')/* 句點：輪到它才出現「?」 */})}
  function good(s,k,n){var nx=c.st[k+1],w0=ws[s.put[0]];O.classList.remove('ask');OPS.forEach(function(b){b.disabled=true});
    var b=OPS.filter(function(y){return y._o===s.o[0]})[0];b.classList.add('ok');fly(b.querySelector('span'),w0,function(){s.put.forEach(function(i){ws[i].classList.remove('gap');pop1(ws[i])});burst(w0.querySelector('.lt'));if(nx){img(R,nx.p,nx.z);R.z.textContent=nx.zr}else{img(R,c.p,[],1);L.d.classList.add('ok');R.z.textContent=c.zl}
      if(/[A-Za-z]/.test(s.o[0]))say(s.o[0],'',function(){T(n,500)});else{puGlow(ws[s.put[0]],1500);T(n,1300)}},{s:1,op:1})}
  function pick(b,k){var q=cur;if(!q)return;if(A.pause)$('#cPause').click();if(b._o!==q.s.o[0]){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');b.disabled=true;tell(q.s.no[b._o]);return}cur=null;tell(q.s.y||'對了！');good(q.s,q.k,q.n)}
  function ask(s,k,n){R.i.parentNode.classList.remove('ok');var L4=s.o.slice(),i,j,t;for(i=L4.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=L4[i];L4[i]=L4[j];L4[j]=t}OPS.forEach(function(b,m){b._o=L4[m];b.className='nwop';b.disabled=false;b.innerHTML='<span>'+redH(esc(L4[m]))+'</span>'});tell(s.q);O.classList.add('on');s.put.forEach(function(i){if(isP(ws[i]))ws[i].classList.add('gap')});if(S.lay)S.lay();
    if(A.fast||S.qk||(window.__L34FAST&&!window.__ADASK)){good(s,k,n);return}O.classList.add('ask');var me=cur={s:s,k:k,n:n},t0=0;(function w(){if(cur!==me)return;if(A.auto&&++t0>15){cur=null;tell(s.y||'');good(s,k,n);return}T(w,500)})()}
  function chunkSay(n){var t=ws.slice(c.ch[0],c.ch[1]+1).map(function(w){return w.getAttribute('data-w')}).join(' '),L3=ws.slice(c.ch[0],c.ch[1]+1),k=0,m=S.qk?1:3;frame();(function one(){if(k>=m){T(n,300);return}k++;tell('一整塊，一口氣唸'+(m>1?'（第 '+k+' 次）':''));fr.classList.remove('pop');void fr.offsetWidth;fr.classList.add('pop');readRow(t,'',L3,function(){T(one,420)})})()}
  function alone(h,n){/* 字不見了：看圖自己說 ➜ 幾秒後字回來，唸一次 */h.forEach(function(i){if(isP(ws[i])){ws[i].classList.remove('in')}else ws[i].classList.add('gap')});if(fr)fr.style.opacity=0;tell('🗣️ 字不見了！看圖，自己說整句');T(function(){h.forEach(function(i){ws[i].classList.remove('gap');ws[i].classList.add('in');pop1(ws[i])});if(fr)fr.style.opacity=1;tell('對一對：你說對了嗎？');readRow(c.r.en,c.r.v,wordsOf(row),function(){T(n,500)})},h.length>3?5200:4200)}
  function fin(){L.d.classList.add('in');R.d.classList.add('in');row.classList.add('nwin');O.classList.remove('on');O.innerHTML='';gaps(ws.map(function(_,i){return i}));img(R,c.p,[],1);L.d.classList.add('ok');R.z.textContent=c.zl;frame();tell(c.end||'兩張照片一樣了 ➜ 別人聽懂了！')}
  if(A.fast){steps.push(function(n){fin();S.lay();T(n,0)});c.again=function(n){readRow(c.r.en,c.r.v,wordsOf(row),function(){T(n,300)})};return}
  gaps(c.on||[]);
  steps.push(function(n){L.d.classList.add('in');S.lay();T(n,1300)});
  steps.push(function(n){R.d.classList.add('in');row.classList.add('nwin');tell(c.on&&c.on.length?'可是，如果只說這樣…':'一個字一個字想：別人才聽得懂');if(!c.on||!c.on.length){T(n,1300);return}var i=0;(function one(){if(i>=c.so.length){T(n,900);return}var x=c.so[i++];readRow(x[0],'',ws.filter(function(w,k){return x[1].indexOf(k)>=0}),function(){T(one,300)})})()});
  c.st.forEach(function(s,k){steps.push(function(n){ask(s,k,n)})});
  steps.push(function(n){O.classList.remove('on');ws.forEach(function(w){w.classList.remove('gap');w.classList.add('in')});tell(c.end||'兩張照片一樣了 ➜ 別人聽懂了！');if(S.lay)S.lay();puGlow(ws[last],1500);T(n,900)});
  steps.push(function(n){readRow(c.r.en,c.r.v,wordsOf(row),function(){T(n,500)})});
  if(c.ch)steps.push(chunkSay);
  if(!S.qk)(c.hide||[]).forEach(function(h){steps.push(function(n){alone(h,n)})});
  steps.push(function(n){fin();T(n,200)});
  c.again=function(n){readRow(c.r.en,c.r.v,wordsOf(row),function(){T(n,300)})};S.lay()};
