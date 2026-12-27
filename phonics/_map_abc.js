/* ══ 2026-12-09 第九十二次：🔤 字母 的 聲音 A～Z（44 音 練習 路線 最 前面）══
 * 老師：「母音 ㄝ 家族 之前，用 最 用心 的 方式 做 音素 基礎 和 進階 的 學習 遊戲」
 *   1. Aa～Ll　2. Mm～Zz　3. Aa～Zz；每組 ① 音素 聽辨 ② 單字 字首音 聽辨 ③ 兩 個 單字 的 字首音 異同 ＝ 9 個 遊戲（老師 選 甲 9 個），
 *   每 一個 玩法、風格 完全 不同（真的 操作：劃、轉、拖 合體／甩 出去、按住 融化、畫 橋、扳 轉轍器、挖 全部、滾 保齡球、停 轉輪）。
 * 🟢 基礎 ＝ 選項 有 注音（下面 小字 KK）＋字母、選項 的 聲音 差 很 多；🔵 進階 ＝ 只有 字母、一定 有 容易 搞混 的（b／p、d／t、m／n、f／v、s／z…）。
 * 🔒 老師：相似 音 一定 要 清楚 好 分、避免 爭議 ➜ c／k／q／x（都 有 ㄎ）永遠 不 一起 當 選項；異同 題 不 出 cat／kid 這種「字母 不同、聲音 一樣」。
 * 由 易 到 難：前 3 成 題目 2 個 選項 ➜ 3 個 ➜（進階）4 個；每 個 字母 都 考 到（Aa～Zz 一回 20 個）；答錯 的 隔 1 題 再 考。
 * 答錯 ＝ 綠底 答錯頁＋「🔍 關鍵 在 這裡」（你 的 字母＝注音 ✖ ➜ 這題 要 的 ✔）＋正確 聲音 唸 兩次（第 1 次 唸完〔⏭ 我 懂了〕）。
 * 成績 g年級gm_ph-az<id><b|a>；第幾題：音素 ＝ ABC.A 位置、字首音／異同 ＝ ABC.W 位置（異同 ＝ 第 2 個 字）。測試：G.hk.ok()／G.hk.no()。*/
const AZG=[{id:'p1',gr:0,t:'p',g:'blade'},{id:'i1',gr:0,t:'i',g:'compass'},{id:'s1',gr:0,t:'s',g:'planet'},
  {id:'p2',gr:1,t:'p',g:'ice'},{id:'i2',gr:1,t:'i',g:'bridge'},{id:'s2',gr:1,t:'s',g:'train'},
  {id:'p3',gr:2,t:'p',g:'mine'},{id:'i3',gr:2,t:'i',g:'bowl'},{id:'s3',gr:2,t:'s',g:'wheel'}];
const AZT={p:'🔊 音素 聽辨',i:'🎧 字首音 聽辨',s:'👯 字首音 異同'};
const AZI={blade:['⚔️','光刃 斬擊','字母 光球 飛 上來 ➜ 手指 <b>劃 過</b> 對 的 那 一顆，把 它 切 開',14],
  compass:['🧭','星門 羅盤','手指 在 羅盤 上 <b>轉</b> 指針 ➜ 對準 開頭 的 字母 ➜ 放開 打開 星門',14],
  planet:['🪐','雙星 合體','開頭 一樣 ➜ 把 一顆 星球 <b>拖 到 另 一顆 上</b> 合體；不一樣 ➜ 把 它 <b>甩 出 邊界</b>',16],
  ice:['🧊','熔冰 寶庫','手指 <b>按住</b> 對 的 冰塊 不 放，等 光圈 繞 滿 一圈 ➜ 冰 融化 拿到 寶石',14],
  bridge:['🌈','光橋 繪師','手指 從 戰士 開始 <b>畫 一條 光橋</b>，畫 到 開頭 字母 的 浮島 ➜ 戰士 走 過去',18],
  train:['🚂','魔法 列車 轉轍器','列車 開 過來 ➜ 把 拉桿 <b>往 上 扳 ⭕ 一樣</b>、<b>往 下 扳 ❌ 不一樣</b>，列車 會 照 你 的 軌道 開',18],
  mine:['⛏️','水晶 礦脈','礦脈 裡 藏著 好幾 顆 同 一個 字母 ➜ <b>全部 挖 出來</b>（挖 錯 一顆 就 塌）',16],
  bowl:['🎳','星光 保齡球','手指 按住 球 <b>往 前 一推</b> ➜ 球 滾 向 哪裡 就 打 哪 一支 瓶',16],
  wheel:['🎡','命運 轉輪','轉輪 一直 轉 ➜ 在 指針 指到 你 要 的 ⭕ 一樣 或 ❌ 不一樣 時 按〔🛑 停〕',16]};
function azGr(gi){return ABC.GR[gi]}
function azN(z){const L=azGr(z.gr).L.filter(c=>z.t==='p'||ABC.BY[c].w.length);return z.t==='s'?10:Math.min(20,L.length)}
function azK(z,l){return 'az'+z.id+l}
function azSnd(x){return x.k==='kw'?[SND.BY.k,SND.BY.w]:x.k==='ks'?[SND.BY.k,SND.BY.s]:[SND.BY[x.k]]}
function azZy(x){return azSnd(x).map(sdZy).join('')}
function azTile(x){return azSnd(x).map(y=>sdTile(y)).join('')}
function azUp(c){return c.toUpperCase()+c}
function azFace(x,l,cls){return '<span class="azf '+(/[aeiou]/.test(x.L)?'v':'c')+(l==='a'?' a':'')+(cls?' '+cls:'')+'" data-az="'+x.L+'">'+(l==='b'?'<span class="azz">'+azTile(x)+'</span>':'')+'<b class="azL en">'+azUp(x.L)+'</b></span>'}
/* 聲音 一樣（c k q x）＝ 不 可以 一起 */
function azClash(a,b){return a===b||(ABC.SAME[a]||[]).indexOf(b)>=0}
function azCf(a,b){return ABC.BY[a].cf.indexOf(b)>=0||ABC.BY[b].cf.indexOf(a)>=0}
/* 選項：由 易 到 難 2 ➜ 3 ➜ 4（基礎 最多 3、而且 都 是 差 很 多 的；進階 一定 有 一個 容易 搞混 的）*/
function azOpts(x,z,l,cands){const NN=G.N||10,n=G.q<Math.round(NN*.3)?2:G.q<Math.round(NN*.6)?3:(l==='a'?4:3);
  const P=SH((cands||azGr(z.gr).L).filter(c=>c!==x.L&&!azClash(c,x.L)&&!(z.t!=='p'&&c==='x')));
  let cf=P.filter(c=>azCf(c,x.L));if(l==='a'&&!cf.length&&!cands)cf=SH(x.cf.filter(c=>c!==x.L&&!azClash(c,x.L)&&!(z.t!=='p'&&(c==='x'||!ABC.BY[c].w.length))));const far=P.filter(c=>!azCf(c,x.L));let pick=l==='a'&&cf.length?[cf[0]]:[];
  for(const c of (l==='a'?far.concat(cf.slice(1)):far))if(pick.length<n-1&&!pick.some(d=>azClash(c,d)||(l==='b'&&azCf(c,d))))pick.push(c);
  return SH([x.L].concat(pick)).map(c=>ABC.BY[c])}
/* 題目：每 個 字母 都 考 到（隊伍 洗 一次）；答錯 的 隔 1 題 再 考 */
function azPick(z){G.azr=G.azr||[];const k=G.azr.findIndex(r=>r.at<=G.q);if(k>=0){G.re=1;return G.azr.splice(k,1)[0].x}G.re=0;
  if(!G.azq||!G.azq.length){const L=azGr(z.gr).L.filter(c=>z.t==='p'||ABC.BY[c].w.length);G.azq=SH(L).map(c=>ABC.BY[c]);if(G.azl&&G.azq[0]===G.azl)G.azq.push(G.azq.shift())}const x=G.azq.shift();G.azl=x;return x}
function azWord(x){G.azw=G.azw||{};const L=x.w.filter(w=>w[0]!==G.azw[x.L]);const w=R(L.length?L:x.w);G.azw[x.L]=w[0];return ABC.W.find(y=>y.w===w[0])}
/* 異同 題：一半 一樣（同 一個 字母、不同 的 字）、一半 不一樣（基礎 差 很 多；進階 容易 搞混）*/
function azPair(z,l){G.azr=G.azr||[];const k=G.azr.findIndex(r=>r.at<=G.q);if(k>=0){G.re=1;return G.azr.splice(k,1)[0].x}G.re=0;
  const L=azGr(z.gr).L.filter(c=>ABC.BY[c].w.length);G.azsd=G.azsd||SH([1,1,1,1,1,0,0,0,0,0]);G.azsn=(G.azsn||0)+1;const same=G.azsd[(G.azsn-1)%10];
  for(let t=0;t<60;t++){const a=ABC.BY[R(L)];if(same){if(a.w.length<2)continue;const ws=SH(a.w.slice());return {a:ABC.W.find(y=>y.w===ws[0][0]),b:ABC.W.find(y=>y.w===ws[1][0]),same:1}}
    const B2=L.filter(c=>c!==a.L&&!azClash(c,a.L)&&(l==='a'?azCf(c,a.L):!azCf(c,a.L)));if(!B2.length)continue;const b=ABC.BY[R(B2)];
    const wa=R(a.w)[0],wb=R(b.w)[0];return {a:ABC.W.find(y=>y.w===wa),b:ABC.W.find(y=>y.w===wb),same:0}}
  return {a:ABC.W.find(y=>y.w==='bag'),b:ABC.W.find(y=>y.w==='bed'),same:1}}
function azWordHTML(w,cls){return '<span class="azw '+(cls||'')+'"><b class="en"><i class="az1">'+w.w[0]+'</i>'+w.w.slice(1)+'</b></span>'}
function azLive(S){return G===S.me&&G.q===S.q&&G.lock!==G.q}
function azEnd(S,ok,yours,delay){if(!azLive(S))return;setTimeout(()=>{if(G!==S.me||G.q!==S.q)return;if(!ok&&!G.re&&G.q<(G.N||10)-1)G.azr.push({x:S.item,at:G.q+2});answer(ok,azInfo(S,yours))},window.__PHFAST?5:(delay||450))}
function azInfo(S,yours){const z=S.z;if(z.t==='s'){const p=S.item;return {az:1,t:'s',p,yours:yours==null?null:(yours?'⭕ 一樣':'❌ 不一樣'),spec:p.b.spec,au:p.b.au,zh:p.a.w+'／'+p.b.w,idx:ABC.W.indexOf(p.b)}}
  const x=S.x,w=z.t==='i'?S.w:(x.w.length?ABC.W.find(y=>y.w===x.w[0][0]):{w:'box',spec:'b.o.x',au:'az_box',zh:'盒子',ic:'📦'});
  return {az:1,t:z.t,L:x.L,yl:yours||null,yours:yours?azUp(yours):null,spec:w.spec,au:w.au,zh:w.zh,wd:w,idx:z.t==='p'?x.i:ABC.W.indexOf(w)}}
function azSet(z,l,tp){if(!G.N)G.N=azN(z);gHud();const S={z,l,me:G,q:G.q};if(z.t==='s'){S.item=azPair(z,l);S.ans=S.item.same}else{S.x=azPick(z);S.item=S.x;if(z.t==='i')S.w=azWord(S.x);S.O=azOpts(S.x,z,l);G.sgO=S.O}G.sgQ=G.q;G.azS=S;return S}
async function azPlay(S){if(S.z.t==='p')return play1(S.x.au);if(S.z.t==='i')return play1(S.w.au);const e=$('#gbody .ear');if(e)e.classList.add('on');await azPairSay(S);if(e)e.classList.remove('on')}
async function azPairSay(S){const p=S.item,A=$('#azpa'),Bv=$('#azpb');if(A)A.classList.add('say');await say(p.a.au);if(A)A.classList.remove('say');if(G!==S.me)return;await wait(500);if(Bv)Bv.classList.add('say');await say(p.b.au);if(Bv)Bv.classList.remove('say')}
function azEar(S){if(S.z.t!=='s')return earBtn(S.z.t==='p'?S.x.au:S.w.au);const b=H('button','ear','🔊 再 聽 一次（兩 個 字）');b.onclick=()=>azPlay(S);return b}
function azAsk(S,t){const z=S.z,tl=z.t==='p'?'🔊 聽 一個 聲音 ➜ ':z.t==='i'?'🎧 聽 一個 字 ➜ 它 開頭 的 字母？ ':'👯 聽 兩 個 字 ➜ 開頭 的 聲音 一樣 嗎？ ';
  return '<div class="gq sgask">'+tl+t+(G.combo>=2?'　<span class="scfire">🔥 連對 '+G.combo+'</span>':'')+'</div>'+reTag().replace('剛才 錯 的 字','剛才 錯 的')}
function azPairHTML(S){const p=S.item,bs=S.l==='b';return '<div class="azpair"><span class="azpw" id="azpa"><em>1</em>🔊'+'</span><span class="azpw" id="azpb"><em>2</em>🔊'+'</span></div>'}
function azGo(S,sec){begin(sec,()=>{if(!G.re&&G.q<(G.N||10)-1){G.azr=G.azr||[];G.azr.push({x:S.item,at:G.q+2})}return azInfo(S,null)});azPlay(S)}
const AZQ={};
/* ── 1 ⚔️ 光刃 斬擊（Aa～Ll 音素）：光球 從 下面 拋 上來，手指 劃 過 對 的 那 一顆 ── */
AZQ.blade=S=>{const {O}=S;B().innerHTML=azAsk(S,'手指 <b>劃 過</b> 對 的 光球')+'<div class="sgA azBlade" id="sgA" data-real="1"><div class="azmoon"></div><canvas id="aztr"></canvas>'+O.map((y,i)=>'<div class="azorb" data-i="'+i+'">'+azFace(y,S.l)+'</div>').join('')+'<div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),cv=$('#aztr'),cx=cv.getContext('2d'),T=[...A.querySelectorAll('.azorb')].map((e,i)=>({e,y:O[i],t0:i*.75,x0:.15+.7*((i+.5)/O.length)+(Math.random()-.5)*.08,vx:(Math.random()-.5)*.12,dead:0}));
  let raf,t0=performance.now(),last=null,trail=[],done=0;const per=2.9*(SLOW>1?1.5:1),gap=Math.max(per,O.length*.75);
  const fit=()=>{cv.width=A.clientWidth;cv.height=A.clientHeight};fit();
  const cut=(o)=>{if(done||!azLive(S))return;done=1;const ok=o.y===S.x;o.e.classList.add(ok?'cut':'no');const r=o.e.getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height/2,ok?34:10,ok?'#9EF0FF':'#888');if(ok){fx('⚔️',r.left+r.width/2-20,r.top-30,'#9EF0FF');sgShake()}azEnd(S,ok,o.y.L,520)};
  const step=now=>{if(!azLive(S))return;const t=(now-t0)/1000,w=A.clientWidth,h=A.clientHeight;
    T.forEach(o=>{if(o.e.classList.contains('cut'))return;const u=((t-o.t0)%gap+gap)%gap/per;if(t<o.t0||u>1){o.e.style.opacity=0;o.on=0;return}o.on=1;o.e.style.opacity=1;
      const x=(o.x0+o.vx*u)*w,y=h*(1.05-3.6*u*(1-u)*.82);o.cx=x;o.cy=y;o.e.style.transform='translate('+(x-o.e.offsetWidth/2)+'px,'+(y-o.e.offsetHeight/2)+'px) rotate('+(u*120-60)+'deg)'});
    cx.clearRect(0,0,cv.width,cv.height);trail=trail.filter(p=>now-p.t<220);if(trail.length>1){cx.lineCap='round';for(let i=1;i<trail.length;i++){const a=1-(now-trail[i].t)/220;cx.strokeStyle='rgba(158,240,255,'+a+')';cx.lineWidth=12*a+2;cx.beginPath();cx.moveTo(trail[i-1].x,trail[i-1].y);cx.lineTo(trail[i].x,trail[i].y);cx.stroke()}}
    raf=requestAnimationFrame(step)};
  const seg=(a,b,o)=>{const r=Math.max(o.e.offsetWidth,o.e.offsetHeight)*.5,dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy||1,k=Math.max(0,Math.min(1,((o.cx-a.x)*dx+(o.cy-a.y)*dy)/L2)),px=a.x+k*dx-o.cx,py=a.y+k*dy-o.cy;return px*px+py*py<r*r};
  A.style.touchAction='none';let down=null,run=0;
  A.onpointerdown=e=>{const a=A.getBoundingClientRect();down=last={x:e.clientX-a.left,y:e.clientY-a.top};run=0;trail=[{...last,t:performance.now()}];try{A.setPointerCapture(e.pointerId)}catch(_){}};
  A.onpointermove=e=>{if(!down)return;const a=A.getBoundingClientRect(),p={x:e.clientX-a.left,y:e.clientY-a.top};run+=Math.hypot(p.x-last.x,p.y-last.y);trail.push({...p,t:performance.now()});
    if(run>28){const o=T.find(o=>o.on&&seg(last,p,o));if(o){cut(o);down=null}}last=p};
  A.onpointerup=()=>{if(down&&run<=28)sgMsg('✋ 不是 點，要 用 手指 <b>劃 過去</b>！');down=null};
  addEventListener('resize',fit);G.hk={ok:()=>cut(T.find(o=>o.y===S.x)),no:()=>cut(T.find(o=>o.y!==S.x))};raf=requestAnimationFrame(step);azGo(S,AZI.blade[3])};
/* 🔒 第九十三次 老師：所有 聽辨 字首音 的 題目 一律 嚴禁 出現 英文 單字 的 圖案（只 能 靠 聽；答對／答錯 頁 才 有 圖）*/
/* ── 2 🧭 星門 羅盤（Aa～Ll 字首音）：手指 轉 指針，放開 ＝ 打開 那 個 星門 ── */
AZQ.compass=S=>{const {O}=S,n=O.length,off=-90-(n===2?90:0);B().innerHTML=azAsk(S,'在 羅盤 上 <b>轉</b> 指針，對準 字母 ➜ <b>放開</b>')+   /* 第九十三次 老師：羅盤 上方 嚴禁 出現 任何 單字 的 圖案 */
  '<div class="sgA azComp" id="sgA" data-real="1"><div class="azdial" id="azdial"><div class="azring"></div>'+O.map((y,i)=>{const a=(off+360*i/n)*Math.PI/180;return '<div class="azgate" data-i="'+i+'" style="left:'+(50+40*Math.cos(a))+'%;top:'+(50+40*Math.sin(a))+'%">'+azFace(y,S.l)+'</div>'}).join('')+
  '<div class="azneedle" id="azn"><i></i></div><div class="azhub">🧭</div></div><div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),D=$('#azdial'),N=$('#azn'),gs=[...A.querySelectorAll('.azgate')];let ang=off+(n===2?45:180/n),drag=0,moved=0,done=0;
  const show=()=>{N.style.transform='rotate('+(ang-90)+'deg)';const k=near();gs.forEach((g,i)=>g.classList.toggle('aim',i===k))};
  const near=()=>{let b=-1,bd=999;O.forEach((y,i)=>{let d=Math.abs((((ang-(off+360*i/n))%360)+540)%360-180);if(d<bd){bd=d;b=i}});return bd<=Math.min(45,180/n)?b:-1};
  const pick=i=>{if(done||!azLive(S)||i<0)return;done=1;const ok=O[i]===S.x,g=gs[i];g.classList.add(ok?'open':'no');const r=g.getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height/2,ok?40:10,ok?'#FFD54A':'#888');if(ok){D.classList.add('beam');sgShake()}azEnd(S,ok,O[i].L,600)};
  const angOf=e=>{const r=D.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI};
  A.style.touchAction='none';let a0=0,s0=0;
  A.onpointerdown=e=>{drag=1;moved=0;a0=angOf(e);s0=ang;try{A.setPointerCapture(e.pointerId)}catch(_){}};
  A.onpointermove=e=>{if(!drag)return;const a=angOf(e);ang=a;moved+=1;show()};
  A.onpointerup=()=>{if(!drag)return;drag=0;if(moved<3){sgMsg('🧭 手指 按住 羅盤 <b>轉 一圈</b>，指針 會 跟著 你 的 手指');return}const k=near();if(k<0){sgMsg('指針 要 <b>對準</b> 一個 字母 再 放開');return}pick(k)};
  show();G.hk={ok:()=>pick(O.indexOf(S.x)),no:()=>pick(O.findIndex(y=>y!==S.x))};azGo(S,AZI.compass[3])};
/* ── 3 🪐 雙星 合體（Aa～Ll 異同）：一樣 ＝ 拖 在 一起 合體；不一樣 ＝ 甩 出 邊界 ── */
AZQ.planet=S=>{B().innerHTML=azAsk(S,'')+'<div class="sgA azPlan" id="sgA" data-real="1"><div class="azedge l">❌<br>甩 出去<br>＝ 不一樣</div><div class="azedge r">❌<br>甩 出去<br>＝ 不一樣</div><div class="azmid">⭕ 拖 在 一起 ＝ 一樣</div>'+
  '<div class="azpl p1" id="azpa"><b>1</b><span>🔊</span>'+'</div><div class="azpl p2" id="azpb"><b>2</b><span>🔊</span>'+'</div><div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),P=[$('#azpa'),$('#azpb')];let dr=null,done=0;
  const fin=same=>{if(done||!azLive(S))return;done=1;const ok=same===S.ans;A.classList.add(same?'merge':'fling');const r=P[1].getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height/2,ok?40:10,ok?'#FFB0F0':'#888');if(ok)sgShake();azEnd(S,ok,same,700)};
  A.style.touchAction='none';
  P.forEach((p,i)=>{p.onpointerdown=e=>{if(done)return;e.stopPropagation();const r=p.getBoundingClientRect();dr={p,i,x:e.clientX,y:e.clientY,ox:0,oy:0,t:performance.now(),moved:0};p.classList.add('drag');try{p.setPointerCapture(e.pointerId)}catch(_){}}});
  A.onpointermove=e=>{if(!dr)return;dr.ox=e.clientX-dr.x;dr.oy=e.clientY-dr.y;dr.moved=Math.max(dr.moved,Math.hypot(dr.ox,dr.oy));dr.p.style.transform='translate('+dr.ox+'px,'+dr.oy+'px) scale(1.08)'};
  const up=()=>{if(!dr)return;const d=dr;dr=null;d.p.classList.remove('drag');if(d.moved<12){d.p.style.transform='';const w=d.i?S.item.b:S.item.a;d.p.classList.add('say');say(w.au).then(()=>d.p.classList.remove('say'));return}
    const a=d.p.getBoundingClientRect(),o=P[1-d.i].getBoundingClientRect(),R0=A.getBoundingClientRect(),cx=a.left+a.width/2,cy=a.top+a.height/2;
    if(Math.hypot(cx-(o.left+o.width/2),cy-(o.top+o.height/2))<(o.width+a.width)*.42){fin(1);return}
    if(cx<R0.left+R0.width*.13||cx>R0.right-R0.width*.13||cy<R0.top+R0.height*.1||cy>R0.bottom-R0.height*.1){d.p.style.transition='transform .4s ease-in';d.p.style.transform='translate('+(d.ox*3)+'px,'+(d.oy*3)+'px) scale(.3)';fin(0);return}
    d.p.style.transition='transform .3s';d.p.style.transform='';setTimeout(()=>{d.p.style.transition=''},320);sgMsg('拖 到 <b>另 一顆 星球 上</b>（一樣）或 <b>甩 出 邊界</b>（不一樣）')};
  A.onpointerup=up;A.onpointercancel=up;G.hk={ok:()=>fin(S.ans),no:()=>fin(S.ans?0:1)};azGo(S,AZI.planet[3])};
/* ── 4 🧊 熔冰 寶庫（Mm～Zz 音素）：按住 冰塊，光圈 繞 滿 ＝ 融化 ── */
AZQ.ice=S=>{const {O}=S;B().innerHTML=azAsk(S,'<b>按住</b> 對 的 冰塊 不 放，光圈 繞 滿 一圈')+'<div class="sgA azIce" id="sgA" data-real="1"><div class="azsnow"></div><div class="azices n'+O.length+'">'+O.map((y,i)=>'<div class="azice" data-i="'+i+'"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/></svg>'+azFace(y,S.l)+'</div>').join('')+'</div><div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),cs=[...A.querySelectorAll('.azice')];let hold=null,done=0;const NEED=window.__PHFAST?60:850;
  const fin=i=>{if(done||!azLive(S))return;done=1;const ok=O[i]===S.x,c=cs[i];c.classList.add(ok?'melt':'crack');const r=c.getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height/2,ok?40:12,ok?'#7CF7FF':'#B0C4DE');if(ok){fx('💎',r.left+r.width/2-20,r.top-20,'#7CF7FF');sgShake()}azEnd(S,ok,O[i].L,650)};
  const tick=()=>{if(!hold||done)return;const p=Math.min(1,(performance.now()-hold.t)/NEED);hold.c.style.setProperty('--p',p);if(p>=1){const i=hold.i;hold=null;fin(i);return}requestAnimationFrame(tick)};
  cs.forEach((c,i)=>{c.onpointerdown=e=>{if(done)return;hold={c,i,t:performance.now()};c.classList.add('hold');try{c.setPointerCapture(e.pointerId)}catch(_){}requestAnimationFrame(tick)};
    const rel=()=>{if(hold&&hold.c===c){hold=null;c.classList.remove('hold');c.style.setProperty('--p',0);sgMsg('🧊 要 <b>一直 按住</b>，等 光圈 繞 滿 一圈')}else c.classList.remove('hold')};c.onpointerup=rel;c.onpointercancel=rel});
  G.hk={ok:()=>fin(O.indexOf(S.x)),no:()=>fin(O.findIndex(y=>y!==S.x))};azGo(S,AZI.ice[3])};
/* ── 5 🌈 光橋 繪師（Mm～Zz 字首音）：從 戰士 畫 光橋 到 浮島 ── */
AZQ.bridge=S=>{const {O}=S,n=O.length;B().innerHTML=azAsk(S,'從 🦸 戰士 開始 <b>畫 一條 光橋</b> 到 開頭 字母 的 浮島')+
  '<div class="sgA azSky" id="sgA" data-real="1"><div class="azcloud c1"></div><div class="azcloud c2"></div><svg class="azbr" id="azbr"><polyline id="azpl" points=""/></svg><div class="azhero" id="azh">🦸</div>'+
  O.map((y,i)=>'<div class="azisl" data-i="'+i+'" style="top:'+(10+80*(i+.5)/n-9)+'%">'+azFace(y,S.l)+'<i></i></div>').join('')+'<div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),hero=$('#azh'),pl=$('#azpl'),is=[...A.querySelectorAll('.azisl')];let pts=null,done=0;
  const rel=e=>{const a=A.getBoundingClientRect();return [e.clientX-a.left,e.clientY-a.top]};
  const fin=i=>{if(done||!azLive(S))return;done=1;const ok=O[i]===S.x,isl=is[i],a=A.getBoundingClientRect(),r=isl.getBoundingClientRect();isl.classList.add(ok?'win':'no');
    if(ok){hero.style.transition='left .6s,top .6s';hero.style.left=(r.left-a.left+10)+'px';hero.style.top=(r.top-a.top-30)+'px';sparks(r.left+r.width/2,r.top,36,'#FFE07A');sgShake()}else{A.classList.add('fall');sparks(r.left,r.top+r.height/2,10,'#888')}
    azEnd(S,ok,O[i].L,750)};
  A.style.touchAction='none';
  A.onpointerdown=e=>{if(done)return;const p=rel(e),h=hero.getBoundingClientRect(),a=A.getBoundingClientRect();if(Math.hypot(p[0]-(h.left-a.left+h.width/2),p[1]-(h.top-a.top+h.height/2))>Math.max(90,h.width)){sgMsg('🦸 從 <b>戰士</b> 身上 開始 畫');return}
    pts=[p];pl.setAttribute('points',p.join(','));A.classList.add('draw');try{A.setPointerCapture(e.pointerId)}catch(_){}};
  A.onpointermove=e=>{if(!pts)return;const p=rel(e),l=pts[pts.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>6){pts.push(p);pl.setAttribute('points',pts.map(q=>q.join(',')).join(' '))}};
  A.onpointerup=e=>{if(!pts)return;const p=pts[pts.length-1],a=A.getBoundingClientRect();A.classList.remove('draw');const k=is.findIndex(x=>{const r=x.getBoundingClientRect();return p[0]>=r.left-a.left-14&&p[0]<=r.right-a.left+14&&p[1]>=r.top-a.top-14&&p[1]<=r.bottom-a.top+14});
    if(pts.length<4||k<0){pts=null;pl.setAttribute('points','');sgMsg('🌈 光橋 要 一直 畫 到 <b>浮島 上面</b> 才 放開');return}pts=null;A.classList.add('built');fin(k)};
  G.hk={ok:()=>fin(O.indexOf(S.x)),no:()=>fin(O.findIndex(y=>y!==S.x))};azGo(S,AZI.bridge[3])};
/* ── 6 🚂 魔法 列車 轉轍器（Mm～Zz 異同）：拉桿 往 上 ⭕、往 下 ❌，列車 照 軌道 開 ── */
AZQ.train=S=>{B().innerHTML=azAsk(S,'')+'<div class="sgA azRail" id="sgA" data-real="1">'+azPairHTML(S)+'<svg class="aztrk" viewBox="0 0 1000 400" preserveAspectRatio="none"><path d="M0 230 L560 230"/><path class="up" d="M560 230 C700 230 720 80 1000 80"/><path class="dn" d="M560 230 C700 230 720 360 1000 360"/></svg>'+
  '<div class="azst up">⭕ 一樣 站</div><div class="azst dn">❌ 不一樣 站</div><div class="aztrain" id="aztn">🚂</div><div class="azlever" id="azlv"><div class="azlvt">⭕ 一樣</div><div class="azlvs"><i id="azlk"></i></div><div class="azlvt">❌ 不一樣</div></div><div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),tn=$('#aztn'),lv=$('#azlv'),kn=$('#azlk');let st=0,x=0,phase=0,done=0,raf,last=performance.now(),wait0=0;const sp=(window.__PHFAST?3:.085)/(SLOW>1?1.6:1);
  const setSt=v=>{st=v;kn.style.top=(v>0?0:v<0?100:50)+'%';lv.classList.toggle('su',v>0);lv.classList.toggle('sd',v<0);A.classList.toggle('su',v>0);A.classList.toggle('sd',v<0)};
  const fin=same=>{if(done||!azLive(S))return;done=1;const ok=same===S.ans;const r=tn.getBoundingClientRect();sparks(r.left+r.width/2,r.top,ok?36:10,ok?'#FFE07A':'#888');if(ok)sgShake();else tn.classList.add('smoke');azEnd(S,ok,same,500)};
  const pos=(u,dir)=>{if(u<=.56)return [u*100,57.5];const k=(u-.56)/.44,y=dir>0?57.5-(57.5-20)*(1-Math.pow(1-k,2)):57.5+(90-57.5)*(1-Math.pow(1-k,2));return [u*100,y]};
  const step=now=>{if(!azLive(S))return;const dt=Math.min(.05,(now-last)/1000);last=now;
    if(phase===0){x=Math.min(.56,x+sp*dt);if(x>=.56){if(!st){if(!wait0){wait0=1;sgMsg('⏸ 列車 在 等你：把 拉桿 <b>扳 上 或 扳 下</b>')}}else phase=1}}
    else{const d=phase;x=Math.min(1,x+sp*2.2*dt);if(x>=.97){fin(st>0?1:0);return}}
    const p=pos(x,phase?st:0);tn.style.left=p[0]+'%';tn.style.top=p[1]+'%';raf=requestAnimationFrame(step)};
  lv.style.touchAction='none';let y0=null;
  lv.onpointerdown=e=>{y0=e.clientY;try{lv.setPointerCapture(e.pointerId)}catch(_){}};
  lv.onpointermove=e=>{if(y0==null||phase)return;const d=e.clientY-y0;if(d<-22)setSt(1);else if(d>22)setSt(-1)};
  lv.onpointerup=e=>{if(y0==null)return;const d=e.clientY-y0;y0=null;if(phase)return;if(Math.abs(d)<=22){const r=lv.getBoundingClientRect();setSt(e.clientY<r.top+r.height/2?1:-1)}};
  G.hk={ok:()=>{setSt(S.ans?1:-1);fin(S.ans)},no:()=>{setSt(S.ans?-1:1);fin(S.ans?0:1)}};raf=requestAnimationFrame(step);azGo(S,AZI.train[3])};
/* ── 7 ⛏️ 水晶 礦脈（Aa～Zz 音素）：同 一個 字母 藏 2～3 顆，全部 挖 出來 ── */
AZQ.mine=S=>{const {O}=S,k=O.length>=4?3:2,cells=SH([].concat(Array(k).fill(S.x),...O.filter(y=>y!==S.x).map(y=>[y,y])).slice(0,8));
  B().innerHTML=azAsk(S,'<b>全部 挖 出來</b>（同 一個 聲音 有 '+k+' 顆）')+'<div class="sgA azMine" id="sgA" data-real="1"><div class="azcnt" id="azcnt">💎 0 ／ '+k+'</div><div class="azgrid">'+cells.map((y,i)=>'<button class="azrock" data-i="'+i+'">'+azFace(y,S.l)+'</button>').join('')+'</div><div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),rs=[...A.querySelectorAll('.azrock')];let got=0,done=0;
  const fin=(ok,y)=>{if(done||!azLive(S))return;done=1;if(ok)sgShake();else A.classList.add('fall');azEnd(S,ok,y.L,ok?550:650)};
  const hit=i=>{if(done||!azLive(S))return;const y=cells[i],r=rs[i];if(r.classList.contains('got'))return;const b=r.getBoundingClientRect();
    if(y===S.x){r.classList.add('got');got++;$('#azcnt').textContent='💎 '+got+' ／ '+k;sparks(b.left+b.width/2,b.top+b.height/2,22,'#7CF7FF');if(got>=k)fin(true,y)}else{r.classList.add('no');sparks(b.left+b.width/2,b.top+b.height/2,10,'#888');fin(false,y)}};
  rs.forEach((r,i)=>r.onclick=()=>hit(i));G.hk={ok:()=>{cells.forEach((y,i)=>{if(y===S.x)hit(i)})},no:()=>hit(cells.findIndex(y=>y!==S.x))};azGo(S,AZI.mine[3])};
/* ── 8 🎳 星光 保齡球（Aa～Zz 字首音）：按住 球 往 前 推，球 滾 向 哪 支 瓶 ── */
AZQ.bowl=S=>{const {O}=S,n=O.length;B().innerHTML=azAsk(S,'按住 🎳 <b>往 前 一推</b>，打 開頭 字母 的 那 支 瓶')+
  '<div class="sgA azLane" id="sgA" data-real="1"><div class="azlanes"></div>'+O.map((y,i)=>'<div class="azpin" data-i="'+i+'" style="left:'+(100*(i+.5)/n)+'%">'+azFace(y,S.l)+'<i>🎳</i></div>').join('')+'<div class="azball" id="azball"></div><div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),ball=$('#azball'),ps=[...A.querySelectorAll('.azpin')];let dn=null,roll=null,done=0;
  const home=()=>{ball.style.transition='';ball.style.left='50%';ball.style.top='86%';ball.style.transform='translate(-50%,-50%)'};home();
  const fin=i=>{if(done||!azLive(S))return;done=1;const ok=O[i]===S.x,p=ps[i];p.classList.add(ok?'down':'no');const r=p.getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height/2,ok?40:10,ok?'#FFE07A':'#888');if(ok){fx('STRIKE!',r.left-20,r.top-30,'#FFE07A');sgShake()}azEnd(S,ok,O[i].L,600)};
  const rel=e=>{const a=A.getBoundingClientRect();return [e.clientX-a.left,e.clientY-a.top]};
  A.style.touchAction='none';
  ball.onpointerdown=e=>{if(roll||done)return;dn={p:rel(e),t:performance.now()};ball.classList.add('grab');try{ball.setPointerCapture(e.pointerId)}catch(_){}};
  ball.onpointermove=e=>{if(!dn)return;const p=rel(e),dx=p[0]-dn.p[0],dy=p[1]-dn.p[1];ball.style.transform='translate(calc(-50% + '+dx*.25+'px),calc(-50% + '+dy*.25+'px))'};
  ball.onpointerup=e=>{if(!dn)return;const p=rel(e),dx=p[0]-dn.p[0],dy=p[1]-dn.p[1];dn=null;ball.classList.remove('grab');home();if(dy>-30){sgMsg('🎳 按住 球 <b>往 上（往 前）推</b> 出去');return}
    const w=A.clientWidth,h=A.clientHeight,x0=w*.5,y0=h*.86,py=ps[0].offsetTop+ps[0].offsetHeight/2,t=(py-y0)/dy,xh=x0+dx*t;roll={xh};ball.classList.add('roll');void ball.offsetWidth;
    ball.style.transition='left .55s linear,top .55s linear';ball.style.left=xh+'px';ball.style.top=py+'px';
    setTimeout(()=>{if(done)return;const a=A.getBoundingClientRect();const k=ps.findIndex(pp=>{const r=pp.getBoundingClientRect();return xh>=r.left-a.left-8&&xh<=r.right-a.left+8});ball.classList.remove('roll');
      if(k<0){sgMsg('💨 洗溝 了！再 推 一次（不 扣分）');roll=null;home();return}roll=null;fin(k)},window.__PHFAST?10:560)};
  G.hk={ok:()=>fin(O.indexOf(S.x)),no:()=>fin(O.findIndex(y=>y!==S.x))};azGo(S,AZI.bowl[3])};
/* ── 9 🎡 命運 轉輪（Aa～Zz 異同）：轉輪 一直 轉，指到 你 要 的 那 一格 按〔🛑 停〕── */
AZQ.wheel=S=>{B().innerHTML=azAsk(S,'')+'<div class="sgA azWheel" id="sgA" data-real="1">'+azPairHTML(S)+'<div class="azwbox"><div class="azptr">▼</div><div class="azwh" id="azwh"><b class="q0">⭕<small>一樣</small></b><b class="q1">❌<small>不一樣</small></b><b class="q2">⭕<small>一樣</small></b><b class="q3">❌<small>不一樣</small></b></div></div>'+
  '<button class="btn gold azstop" id="azstop">🛑 停！</button><div class="sgmsg" id="sgmsg"></div></div>';
  B().appendChild(azEar(S));const A=$('#sgA'),wh=$('#azwh');let rot=0,raf,last=performance.now(),done=0,stop=0;const sp=(window.__PHFAST?40:118)/(SLOW>1?1.6:1);
  const sec=()=>{const a=((-rot)%360+360+45)%360;return Math.floor(a/90)};   /* 0 ＝ ⭕、1 ＝ ❌、2 ＝ ⭕、3 ＝ ❌（指針 在 上面）*/
  const fin=same=>{if(done||!azLive(S))return;done=1;const ok=same===S.ans;const r=wh.getBoundingClientRect();sparks(r.left+r.width/2,r.top+20,ok?40:10,ok?'#FFE07A':'#888');if(ok)sgShake();azEnd(S,ok,same,600)};
  const step=now=>{if(!azLive(S)||stop)return;const dt=Math.min(.05,(now-last)/1000);last=now;rot+=sp*dt;wh.style.transform='rotate('+rot+'deg)';const s=sec();wh.dataset.s=s;raf=requestAnimationFrame(step)};
  $('#azstop').onclick=()=>{if(stop||done)return;stop=1;const s=sec(),tgt=-s*90;const r0=rot,goal=r0+((((tgt-r0)%360)+540)%360-180);wh.style.transition='transform .5s cubic-bezier(.2,.8,.3,1)';wh.style.transform='rotate('+goal+'deg)';wh.querySelector('.q'+s).classList.add('pick');setTimeout(()=>fin(s%2===0?1:0),window.__PHFAST?5:560)};
  G.hk={ok:()=>{stop=1;fin(S.ans)},no:()=>{stop=1;fin(S.ans?0:1)}};raf=requestAnimationFrame(step);azGo(S,AZI.wheel[3])};
/* ── 遊戲 登記（GM、30 秒 複習 GREV）── */
AZG.forEach(z=>['b','a'].forEach(l=>{const s=AZI[z.g],gr=azGr(z.gr);GM[azK(z,l)]={N:azN(z),ic:s[0],nm:'字母 '+gr.n+' '+SCL[l]+'｜'+s[1],goal:gr.n+' '+AZT[z.t]+(l==='b'?'（注音＋字母、差 很 多）':'（只 有 字母、容易 搞混）'),how:s[2],T:s[3],q:()=>AZQ[z.g](azSet(z,l))};
  GREV[azK(z,l)]=['azR'+z.gr+z.t,z.t==='p'?'聽到 聲音 就 想到 字母 ＝ 拼字 的 第一步':z.t==='i'?'聽 一個 字 就 知道 開頭 的 字母 ＝ 聽寫 第一個 字母 不 會 錯':'分 得 出 開頭 的 聲音 一樣 不一樣 ＝ 聽 得 出 b／p、d／t 的 差別']}));
/* 30 秒 複習：這一組 每 個 字母（大 字母 ➜ 注音 ➜ 聲音 ➜ 例字）*/
const revPlay0=revPlay;
revPlay=function(k){const g=GREV[k]&&GREV[k][0];if(!/^azR/.test(g||''))return revPlay0(k);return azReview(+g[3],g[4],$('#grevS'))};
async function azReview(gi,t,root){const me=++TOK,L=azGr(gi).L.map(c=>ABC.BY[c]).filter(x=>t==='p'||x.w.length),per=Math.max(900,Math.round(28000/L.length)-1500);root.innerHTML='<div class="azrev"></div><div class="sdcap"></div>';const R0=root.querySelector('.azrev'),cap=root.querySelector('.sdcap');
  for(const x of L){if(me!==TOK)return;const w=x.w[0];R0.innerHTML=azFace(x,'b','big')+(t!=='p'&&w?'<span class="azrw">'+w[4]+' '+azWordHTML({w:w[0]})+'</span>':'');cap.innerHTML='🔊 <b class="en">'+azUp(x.L)+'</b> ＝ <b>'+azZy(x)+'</b>'+(t!=='p'&&w?'　例：<b class="en">'+w[0]+'</b>':'');
    R0.firstChild.classList.add('say');await say(x.au);R0.firstChild.classList.remove('say');if(t!=='p'&&w){await wait(250);if(me!==TOK)return;const e=R0.querySelector('.azw');if(e)e.classList.add('say');await say(w[2]);if(e)e.classList.remove('say')}if(me!==TOK)return;await wait(per)}
  cap.innerHTML='✔ 複習 完 了！按〔▶ 開始〕'}
/* 2026-12-18 第一百二十八次：🔵 進階 才 會 o／u 一起 出現（基礎 azOpts 不 放 容易 搞混 的）➜ 進階、選 了 另 一個 ＝ 第 2 次 換成 o 🆚 u 嘴巴 比 一比（_mouth_ou.js，mouShow 在 _map_games.js）*/
function azMou(info){return !!(window.MOU&&G&&G.azS&&G.azS.l==='a'&&info.t!=='s'&&info.yl&&MOU.is(info.L,info.yl))}
function azMouGr(z){const L=azGr(z.gr).L;return L.indexOf('o')>=0&&L.indexOf('u')>=0}
/* 第一次 玩 進階、這 一組 有 o 和 u：按〔▶ 開始〕先 演 一次（之後 不 自動 演；開場 頁 一顆〔o 🆚 u 比 一比〕可以 再 看）。⚡ 現場任務／等人 小遊戲 不 自動 演（不 拖慢 節奏）*/
const start0az=start;
start=function(k,opt){start0az(k,opt);try{const m=/^az(\w\d)([ba])$/.exec(k),z=m&&AZG.find(q=>q.id===m[1]),go=$('#gGo');if(!window.MOU||!z||m[2]!=='a'||!azMouGr(z)||!go||!G||G.k!==k||$('#mouAgain'))return;
  const b=document.createElement('button');b.className='mou-again';b.id='mouAgain';b.innerHTML='<b>o</b> 🆚 <b>u</b> 比 一比';b.onclick=()=>{TOK++;mouShow(null,null,1)};   /* TOK++ ＝ 開場 的 30 秒 複習 先 停（不 可以 兩個 聲音 一起 播）*/go.parentNode.insertBefore(b,go);MOU.css();
  const h=go.onclick;go.onclick=async ev=>{if(!MOU.seen()&&!(G&&G.live)&&!window.SCLIVE&&!window.__PHFAST&&!window.__PHAUTO){TOK++;await mouShow(null,null,1)}h.call(go,ev)}}catch(e){}};
/* ── 答對／答錯 頁（綠底 答錯頁＋② 🔍 關鍵 在 這裡＋正確 聲音 唸 兩次）── */
const okPage0=okPage,noPage0=noPage;
/* 第九十三次 老師 4：答對頁／錯題頁 點 單字 ＝ 唸 正確 的 發音；點 字母 ＝ 唸 那 個 字母 的 聲音 */
function azTap(f,info){const w1=info.t==='s'?null:info.au;f.querySelectorAll('.azbig .azw,.azrw').forEach(e=>{if(!w1)return;e.style.cursor='pointer';e.onclick=ev=>{ev.stopPropagation();e.classList.add('say');say(w1).then(()=>e.classList.remove('say'))}});
  if(info.t==='s')f.querySelectorAll('.azpbw[data-pw]').forEach(e=>{const w=e.dataset.pw==='0'?info.p.a:info.p.b;e.style.cursor='pointer';e.onclick=()=>{e.classList.add('say');say(w.au).then(()=>e.classList.remove('say'))}});
  f.querySelectorAll('.azf[data-az],.pk2c[data-az]').forEach(e=>{const x=ABC.BY[e.dataset.az];if(!x)return;e.style.cursor='pointer';e.onclick=ev=>{ev.stopPropagation();e.classList.add('say');say(x.au).then(()=>e.classList.remove('say'))}})}
okPage=function(info){if(!info.az)return okPage0(info);return new Promise(async res=>{if(window.__PHFAST&&!window.__PHFB){res();return}const f=$('#fb');f.className='ok';f.hidden=false;
  if(info.t==='s'){const p=info.p;f.innerHTML='<h2>✅ 答對了！</h2>'+azPairBig(p);azTap(f,info);sparks(innerWidth/2,innerHeight/2,24);await azSayPair(f,p,0);await wait(300);f.hidden=true;res();return}
  const x=ABC.BY[info.L];f.innerHTML='<h2>✅ 答對了！</h2><div class="azbig">'+azFace(x,'b','big')+(info.t==='i'?'<span class="azrw">'+info.wd.ic+' '+azWordHTML(info.wd)+'<small>'+info.wd.zh+'</small></span>':'')+'</div>';sparks(innerWidth/2,innerHeight/2,24);azTap(f,info);
  const c=f.querySelector('.azf');if(info.t==='i'){const e=f.querySelector('.azw');e.classList.add('say');await say(info.au);e.classList.remove('say');await wait(200)}c.classList.add('say');await say(x.au);c.classList.remove('say');await wait(300);f.hidden=true;res()})};
function azPairBig(p){const a=ABC.BY[p.a.L],b=ABC.BY[p.b.L],same=a.k===b.k;return '<div class="azpb">'+[[p.a,a],[p.b,b]].map((q,i)=>'<span class="azpbw" data-pw="'+i+'">'+q[0].ic+' '+azWordHTML(q[0])+'<span class="azpbz">'+azTile(q[1])+'</span></span>').join('<b class="azvs">'+(same?'＝':'≠')+'</b>')+'</div><div class="azvd '+(same?'y':'n')+'">'+(same?'⭕ 一樣：開頭 都 是 '+azZy(a):'❌ 不一樣：'+azZy(a)+' ≠ '+azZy(b))+'</div>'}
async function azSayPair(f,p,rep,dead){for(const [i,w] of [[0,p.a],[1,p.b]]){if(dead&&dead())return;const e=f.querySelector('[data-pw="'+i+'"]');if(e)e.classList.add('say');await say(w.au);await wait(150);await say(ABC.BY[w.L].au);if(e)e.classList.remove('say');await wait(250)}}
noPage=function(info){if(!info.az)return noPage0(info);return new Promise(async res=>{const f=$('#fb');f.className='no';f.hidden=false;const yn=info.yours==null;let body,key='';
  if(info.t==='s'){const p=info.p;body='<div class="yo">你 選 的：<s>'+(yn?'（沒 選）':info.yours)+'</s></div><div class="tip">✅ 正確：</div>'+azPairBig(p);
    const a=ABC.BY[p.a.L],b=ABC.BY[p.b.L];key='<div class="pk2" id="pk2"><div class="pk2h">🔍 關鍵 在 這裡</div><div class="pk2r">'+azCell(a,'ok')+'<span class="pk2a">'+(a.k===b.k?'＝':'≠')+'</span>'+azCell(b,a.k===b.k?'ok':'no2')+'</div><div class="pk2y">'+(a.k===b.k?p.a.w+' 和 '+p.b.w+' 開頭 都 是 '+azZy(a)+' ➜ ⭕ 一樣 ✔':p.a.w+' 開頭 '+azZy(a)+'，'+p.b.w+' 開頭 '+azZy(b)+' ➜ ❌ 不一樣 ✔')+'</div></div>'}
  else{const x=ABC.BY[info.L],y=info.yl&&ABC.BY[info.yl];body=(yn?'':'<div class="yo">你 選 的：'+azFace(y,'a','x')+'</div>')+'<div class="tip">✅ 正確：</div><div class="azbig">'+azFace(x,'b','big')+(info.t==='i'?'<span class="azrw">'+info.wd.ic+' '+azWordHTML(info.wd)+'<small>'+info.wd.zh+'</small></span>':'')+'</div>';
    key='<div class="pk2" id="pk2"><div class="pk2h">🔍 關鍵 在 這裡</div><div class="pk2r">'+(y?azCell(y,'no')+'<span class="pk2a">➜</span>':'')+azCell(x,'ok')+'</div><div class="pk2y">'+(y?'你 的 '+azUp(y.L)+' ＝ '+azZy(y)+' ✖ ➜ 這 題 要 '+azUp(x.L)+' ＝ '+azZy(x)+' ✔':'這 題 的 聲音 是 '+azZy(x)+' ＝ '+azUp(x.L)+' ✔')+(info.t==='i'?'（'+info.wd.w+' 開頭 的 聲音）':'')+'</div></div>'}
  f.innerHTML='<h2>'+(yn?'⏰ 時間 到':'❌ 再 看 一次')+'</h2>'+body+key+'<button class="btn go" id="fbGo" disabled>🔊 聽 …</button>';if(f.scrollHeight>f.clientHeight+2)f.classList.add('pk2s');azTap(f,info);
  const go=$('#fbGo');let sk=false;const first=()=>{go.disabled=false;go.textContent='⏭ 我 懂了';go.onclick=()=>{sk=true;f.hidden=true;res()}};
  if(window.__PHFAST&&!window.__PHFB){f.hidden=true;res();return}
  if(info.t==='s'){for(let r=0;r<2&&!sk;r++){await azSayPair(f,info.p,r,()=>sk);if(r===0&&!sk)first();await wait(380)}}
  else{const x=ABC.BY[info.L],cs=[...f.querySelectorAll('.pk2c.ok')],big=f.querySelector('.azbig .azf');if(info.t==='i'){const e=f.querySelector('.azbig .azw');if(e)e.classList.add('say');await say(info.au);if(e)e.classList.remove('say');await wait(250)}
    for(let r=0;r<2&&!sk;r++){cs.forEach(c=>{c.classList.remove('on');void c.offsetWidth;c.classList.add('on')});if(big)big.classList.add('say');await say(x.au);if(big)big.classList.remove('say');if(r===0&&!sk)first();await wait(420);if(r===0&&!sk&&azMou(info)){await mouShow(info.yl,info.L);if(sk)return;f.hidden=true;res();return}}}   /* 第九十一次：正確 聲音 唸 兩次＋第 1 次 唸完〔⏭ 我 懂了〕*/
  if(sk)return;go.disabled=false;go.textContent='▶ 繼續';go.onclick=()=>{f.hidden=true;res()}})};
function azCell(x,c){return '<span class="pk2c '+c+'" data-az="'+x.L+'"><b class="en">'+azUp(x.L)+'</b><i>'+azTile(x)+'</i></span>'}
/* 44 音 練習 路線 最 上面：🔤 字母 的 聲音（先 學 這個）*/
const scRoute0=scRoute;
scRoute=function(){scRoute0();const h=$('#scRoute');if(!h)return;const g=h.querySelector('.scgh');if(!g)return;const d=document.createElement('div');d.id='azRoute';
  d.innerHTML='<div class="scgh azgh">🔤 字母 的 聲音（先 學 這個！母音 ㄝ 家族 以前）</div><div class="azrs">'+ABC.GR.map((gr,gi)=>'<div class="azrr"><div class="azrn"><b>'+(gi+1)+'</b>'+gr.n+'<small>'+(gi===2?'26 個 字母 混 在 一起 總複習':gr.L.map(c=>c.toUpperCase()).join(' '))+'</small></div><div class="azrg">'+
    AZG.filter(z=>z.gr===gi).map(z=>{const s=AZI[z.g];return '<div class="azrc"><div class="azrt">'+s[0]+' '+s[1]+'<small>'+AZT[z.t]+'</small></div><div class="scrb">'+['b','a'].map(l=>{const k=azK(z,l),dn=LS.g('pl_'+k,0);return '<button class="btn'+(l==='b'?' go':' gold')+(dn?' dn':'')+'" data-azg="'+k+'">'+SCL[l]+(dn?' ✔':'')+'</button>'}).join('')+'</div></div>'}).join('')+'</div></div>').join('')+'</div>';
  h.insertBefore(d,g)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-azg]');if(b)start(b.dataset.azg)});
window.PHAZ={ABC,AZG,AZI,start:k=>start(k),G:()=>G,azOpts,azClash,azCf,azPair,azGr,mou:(y,o,i)=>mouShow(y,o,i),noPage:i=>noPage(i),pk2Mou};   /* mou、noPage、pk2Mou ＝ 給 量測（_verify_128.js）*/
(function(){const st=document.createElement('style');st.textContent=
'.azf{display:inline-flex;flex-direction:column;align-items:center;gap:2px;background:#fff;border-radius:16px;border:4px solid #3C78FF;padding:4px 12px 6px;min-width:2.6em;box-shadow:0 6px 0 rgba(0,0,0,.25);color:#1A1A1A}.azf.v{border-color:#FF4D4D}'+
'.azf .azL{font-size:clamp(34px,4.6vw,54px);font-family:Andika,"Andika New Basic",sans-serif;line-height:1}.azf.c .azL{color:#1E4FD8}.azf.v .azL{color:#E0283C}.azf.a .azL{font-size:clamp(40px,5.4vw,64px)}'+
'.azf .azz{display:flex;gap:4px}.azz .kkm,.pk2c i .kkm,.azpbz .kkm{display:block;font-size:max(13px,.3em)}.azf .azz .sdtile{font-size:clamp(20px,2.4vw,28px)}.azf.big{transform:scale(1.25);margin:14px}.azf.say{animation:azSay .7s ease-in-out;box-shadow:0 0 0 5px #FFD400,0 0 30px 8px #FFD400}.azf.x .azL{color:#fff}.azf.x{background:#E53935;border-color:#E53935}.azf.x .azL{text-decoration:line-through}'+
'@keyframes azSay{50%{transform:scale(1.3)}}.azbig{display:flex;align-items:center;justify-content:center;gap:24px;flex-wrap:wrap;margin:4px 0}'+
'.azw b{font-size:clamp(34px,4.6vw,52px);font-family:Andika,sans-serif;color:#fff}.azw .az1{font-style:normal;background:#FFD400;color:#2A1A00;border-radius:.15em;padding:0 .08em}.azw.say b{text-shadow:0 0 18px #FFD400}.azrw{display:inline-flex;align-items:center;gap:10px;font-size:clamp(40px,5vw,60px)}.azrw small{font-size:24px;color:#E8FFE8}'+
'.azpic{font-size:clamp(46px,6vh,64px);text-align:center;line-height:1;margin:-4px 0 2px}'+
'.azpair{display:flex;gap:22px;justify-content:center;position:relative;z-index:6;margin-top:8px}.azpw{display:inline-flex;align-items:center;gap:8px;font-size:clamp(28px,3.4vw,40px);background:rgba(255,255,255,.12);border:3px solid #9EF0FF;border-radius:999px;padding:4px 18px;color:#fff}.azpw em{font-style:normal;background:#9EF0FF;color:#06243A;border-radius:50%;width:1.3em;height:1.3em;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:.8em}.azpw i{font-style:normal}.azpw.say{box-shadow:0 0 24px #FFD400;border-color:#FFD400;transform:scale(1.1)}'+
'.azpb{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap}.azpbw{display:inline-flex;align-items:center;gap:8px;font-size:clamp(34px,4vw,48px);padding:4px 12px;border-radius:18px}.azpbw.say{background:rgba(255,212,0,.22);box-shadow:0 0 0 4px #FFD400}.azpbz .sdtile{font-size:24px}.azvs{font-size:48px;color:#FFE680}'+
'.azvd{font-size:clamp(22px,2.8vw,30px);font-weight:900;margin:4px 0}.azvd.y{color:#9BFFB4}.azvd.n{color:#FFB4B4}.pk2c.no2 b{background:#5A6BFF;color:#fff}.pk2c i .sdtile{font-size:clamp(20px,2.6vh,28px)}'+
/* 1 光刃 */'.azBlade{background:radial-gradient(60% 50% at 70% 20%,#2E3F8F,transparent),linear-gradient(#050A1F,#0E1640 70%,#1B0F2E)}.azmoon{position:absolute;right:8%;top:8%;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFF,#BFD6FF 60%,#7C9BE0);box-shadow:0 0 60px #9EC5FF}#aztr{position:absolute;inset:0;width:100%;height:100%;z-index:7;pointer-events:none}'+
'.azorb{position:absolute;left:0;top:0;z-index:5;padding:6px;border-radius:50%;background:radial-gradient(circle,#9EF0FF55,transparent 70%);will-change:transform}.azorb.cut{animation:azCut .5s forwards}.azorb.no .azf{border-color:#888;filter:grayscale(1)}@keyframes azCut{to{opacity:0;filter:brightness(3) blur(3px);transform:scale(1.6)}}'+
/* 2 羅盤 */'.azComp{background:radial-gradient(circle,#3B2A10,#140C04 75%);display:flex;align-items:center;justify-content:center;touch-action:none}.azdial{position:relative;height:96%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#5A3E14,#2A1C06 68%,#8A6420 70%,#3A2808 74%);box-shadow:0 0 0 6px #C9A24A,0 0 40px #000 inset}'+
'.azgate .azf{transform:scale(.8)}.azgate.aim .azf{transform:scale(.92)}'+'.azring{position:absolute;inset:16%;border-radius:50%;border:3px dashed #E8C66A88;animation:sgSpin 40s linear infinite}.azgate{position:absolute;transform:translate(-50%,-50%);transition:transform .2s}.azgate.aim{transform:translate(-50%,-50%) scale(1.15)}.azgate.aim .azf{box-shadow:0 0 0 5px #FFD54A,0 0 26px #FFD54A}.azgate.open .azf{background:#FFF3B0;box-shadow:0 0 50px 14px #FFD54A}.azgate.no .azf{filter:grayscale(1)}'+
'.azneedle{position:absolute;left:50%;top:50%;width:10px;height:38%;margin-left:-5px;transform-origin:50% 0;pointer-events:none}.azneedle i{position:absolute;left:0;top:0;width:10px;height:100%;background:linear-gradient(#FF4D4D,#FFD54A);border-radius:5px;box-shadow:0 0 14px #FF4D4D}.azhub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:46px;pointer-events:none}.azdial.beam{box-shadow:0 0 0 6px #FFD54A,0 0 90px 20px #FFD54A}'+
/* 3 雙星 */'.azPlan{background:radial-gradient(40% 40% at 50% 50%,#3A1F7A,transparent),radial-gradient(circle at 20% 30%,#1A0E3A,#05020F)}.azedge{position:absolute;top:0;bottom:0;width:13%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:clamp(16px,1.8vw,22px);font-weight:900;color:#FFB4B4;background:repeating-linear-gradient(45deg,#FF4D4D22 0 12px,transparent 12px 24px);border:3px dashed #FF4D4D88}.azedge.l{left:0}.azedge.r{right:0}'+
'.azmid{position:absolute;left:50%;top:6%;transform:translateX(-50%);font-size:clamp(18px,2.2vw,26px);font-weight:900;color:#9BFFB4;white-space:nowrap}.azpl{position:absolute;top:50%;width:clamp(120px,15vw,170px);aspect-ratio:1;margin-top:calc(clamp(120px,15vw,170px)/-2);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:40px;color:#fff;cursor:grab;touch-action:none;z-index:4}'+
'.azpl b{font-size:28px;background:#fff;color:#2A1060;border-radius:50%;width:1.4em;height:1.4em;display:flex;align-items:center;justify-content:center}.azpl i{font-style:normal}.azpl.p1{left:22%;background:radial-gradient(circle at 30% 30%,#FFB0F0,#B0177A 70%);box-shadow:0 0 40px #FF4FD8}.azpl.p2{right:22%;background:radial-gradient(circle at 30% 30%,#9EF0FF,#1B5FD8 70%);box-shadow:0 0 40px #3BB8FF}.azpl.drag{z-index:9;filter:brightness(1.2)}.azpl.say{box-shadow:0 0 0 6px #FFD400,0 0 40px #FFD400}'+
'.azPlan.merge .azpl{animation:azMg .7s forwards}@keyframes azMg{to{filter:brightness(2.5);transform:scale(1.3)}}'+
/* 4 熔冰 */'.azIce{background:linear-gradient(#0B2A4A,#06182E 60%,#0A3A5A);display:flex;align-items:center;justify-content:center}.azsnow{position:absolute;inset:0;background-image:radial-gradient(3px 3px at 20% 30%,#fff8,transparent),radial-gradient(2px 2px at 60% 20%,#fff8,transparent),radial-gradient(3px 3px at 80% 70%,#fff6,transparent),radial-gradient(2px 2px at 35% 80%,#fff8,transparent);animation:azSn 6s linear infinite}@keyframes azSn{to{background-position:0 120px}}'+
'.azices{position:relative;display:flex;gap:clamp(14px,2.4vw,30px);flex-wrap:wrap;justify-content:center;z-index:3}.azice{position:relative;width:clamp(130px,16vw,190px);aspect-ratio:1;border-radius:26px;background:linear-gradient(135deg,#E8FBFFcc,#7CC8F0aa 60%,#3A8FC8aa);border:4px solid #CFF4FF;box-shadow:0 0 24px #9EF0FF88,inset 0 0 30px #fff8;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:pointer}'+
'.azice svg{position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);transform:rotate(-90deg);pointer-events:none}.azice circle{fill:none;stroke:#FFD54A;stroke-width:7;stroke-dasharray:289;stroke-dashoffset:calc(289 - 289 * var(--p,0));filter:drop-shadow(0 0 6px #FFD54A)}.azice .azf{pointer-events:none;opacity:.85}.azice.hold{transform:scale(1.05)}.azice.melt{animation:azMelt .6s forwards}.azice.crack{filter:grayscale(.8);animation:sdShake .4s}@keyframes azMelt{to{background:transparent;border-color:#7CF7FF;box-shadow:0 0 60px #7CF7FF;transform:scale(1.15)}}'+
/* 5 光橋 */'.azSky{background:linear-gradient(#5AB8FF,#B8E4FF 60%,#FFE9C4)}.azcloud{position:absolute;width:200px;height:60px;border-radius:40px;background:#fff9;filter:blur(2px);animation:azCl 18s linear infinite}.azcloud.c1{top:10%;left:-20%}.azcloud.c2{top:62%;left:-40%;animation-delay:-9s}@keyframes azCl{to{transform:translateX(160vw)}}'+
'.azbr{position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}.azbr polyline{fill:none;stroke:#FF4FD8;stroke-width:12;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 8px #FFF) drop-shadow(0 0 14px #FF4FD8)}.azSky.built .azbr polyline{stroke:#FFD54A}'+
'.azhero{position:absolute;left:4%;top:44%;font-size:clamp(56px,7vw,80px);z-index:7;filter:drop-shadow(0 4px 0 #0004);animation:azBob 1.6s ease-in-out infinite}@keyframes azBob{50%{transform:translateY(-6px)}}.azSky.fall .azhero{animation:none;transition:top .6s;top:110%!important}'+
'.azisl{position:absolute;right:5%;z-index:4;display:flex;flex-direction:column;align-items:center;animation:azBob 2.2s ease-in-out infinite}.azisl i{display:block;width:clamp(110px,13vw,150px);height:26px;margin-top:-6px;border-radius:0 0 60px 60px;background:linear-gradient(#5DBB63,#7A4A20 40%,#4A2A10)}.azisl:nth-child(odd){right:13%}.azisl.win .azf{box-shadow:0 0 0 5px #FFD54A,0 0 30px #FFD54A}.azisl.no{filter:grayscale(1)}'+
/* 6 列車 */'.azRail{background:linear-gradient(#1A0B3A,#3A1460 50%,#0B0820)}.aztrk{position:absolute;left:0;top:0;width:100%;height:100%}.aztrk path{fill:none;stroke:#C9A24A;stroke-width:10;stroke-dasharray:4 14}.aztrk path.up,.aztrk path.dn{stroke:#666}.azRail.su .aztrk path.up{stroke:#2EE59D;filter:drop-shadow(0 0 8px #2EE59D)}.azRail.sd .aztrk path.dn{stroke:#FF6B6B;filter:drop-shadow(0 0 8px #FF6B6B)}'+
'.azst{position:absolute;right:2%;font-size:clamp(18px,2.2vw,26px);font-weight:900;padding:6px 12px;border-radius:14px;color:#fff}.azst.up{top:9%;background:#14804A}.azst.dn{bottom:3%;background:#A0282F}.aztrain{position:absolute;font-size:clamp(54px,6.4vw,74px);transform:translate(-50%,-70%) scaleX(-1);z-index:5;filter:drop-shadow(0 0 12px #FFD54A)}.aztrain.smoke{filter:grayscale(1)}'+
'.azlever{position:absolute;left:46%;bottom:4%;display:flex;flex-direction:column;align-items:center;gap:4px;z-index:8;touch-action:none;cursor:pointer;background:rgba(0,0,0,.5);border-radius:18px;padding:6px 14px}.azlvt{font-size:clamp(16px,1.9vw,22px);font-weight:900;color:#fff}.azlvs{position:relative;width:26px;height:clamp(80px,11vh,110px);border-radius:13px;background:#333;border:3px solid #999}.azlvs i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#FFF,#C9A24A);box-shadow:0 0 12px #FFD54A;transition:top .2s}.azlever.su .azlvs i{background:radial-gradient(circle at 30% 30%,#fff,#2EE59D)}.azlever.sd .azlvs i{background:radial-gradient(circle at 30% 30%,#fff,#FF6B6B)}'+
/* 7 礦脈 */'.azMine{background:radial-gradient(circle at 50% 30%,#3A2A1A,#140C06 70%);display:flex;flex-direction:column;align-items:center;justify-content:center}.azcnt{font-size:clamp(22px,2.6vw,30px);font-weight:900;color:#7CF7FF;margin-bottom:6px}.azgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(8px,1.4vw,16px);width:min(96%,900px)}'+
'.azrock{border:none;border-radius:22px;padding:10px 4px;background:linear-gradient(135deg,#6A5A4A,#3A2E22);box-shadow:inset 0 -6px 0 #2A2016,0 4px 0 #000;display:flex;justify-content:center;cursor:pointer;touch-action:manipulation}.azrock .azf{transform:scale(.88)}.azrock.got{background:radial-gradient(circle,#7CF7FF,#1B5FD8);animation:azGot .5s}.azrock.got .azf{box-shadow:0 0 22px #7CF7FF}.azrock.no{background:#4A1010;animation:sdShake .4s}@keyframes azGot{50%{transform:scale(1.15)}}.azMine.fall{animation:sgShk .5s}'+
/* 8 保齡球 */'.azLane{background:linear-gradient(90deg,#1A0E3A,#3A2470 20%,#C98A4A 20.5%,#E8B070 50%,#C98A4A 79.5%,#3A2470 80%,#1A0E3A);touch-action:none}.azlanes{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 60px,#0001 60px 62px)}'+
'.azpin{position:absolute;top:5%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;z-index:4}.azpin i{font-style:normal;font-size:40px;margin-top:-6px}.azpin.down{animation:azPin .6s forwards}.azpin.no{filter:grayscale(1)}@keyframes azPin{to{transform:translateX(-50%) rotate(70deg) translateY(-30px);opacity:.3}}'+
'.azball{position:absolute;width:clamp(76px,9vw,100px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 30% 30%,#FFF,#7C5CFF 40%,#2A1060);box-shadow:0 0 30px #7C5CFF,0 6px 0 #0006;z-index:6;touch-action:none;cursor:grab}.azball.grab{box-shadow:0 0 0 6px #FFD54A,0 0 40px #FFD54A}.azball.roll{animation:sgSpin .3s linear infinite}'+
/* 9 轉輪 */'.azWheel{background:radial-gradient(circle at 50% 60%,#5A0E3A,#1A0414 70%);display:flex;flex-direction:column;align-items:center}.azwbox{position:relative;height:62%;aspect-ratio:1;margin-top:6px}.azptr{position:absolute;left:50%;top:-8px;transform:translateX(-50%);font-size:44px;color:#FFD54A;z-index:4;filter:drop-shadow(0 0 8px #FFD54A)}'+
'.azwh{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -45deg,#14804A 0 90deg,#A0282F 90deg 180deg,#14804A 180deg 270deg,#A0282F 270deg 360deg);border:8px solid #FFD54A;box-shadow:0 0 40px #FFD54A88}.azwh b{position:absolute;left:50%;top:50%;font-size:clamp(34px,4vw,48px);display:flex;flex-direction:column;align-items:center;color:#fff}.azwh b small{font-size:clamp(16px,1.8vw,22px)}'+
'.azwh b{transform-origin:0 0}.azwh .q0{transform:rotate(0deg) translate(-50%,-140%)}.azwh .q1{transform:rotate(90deg) translate(-50%,-140%)}.azwh .q2{transform:rotate(180deg) translate(-50%,-140%)}.azwh .q3{transform:rotate(270deg) translate(-50%,-140%)}.azwh b.pick{text-shadow:0 0 18px #FFD54A}'+
'.azstop{font-size:clamp(28px,3.4vw,40px)!important;min-height:72px;min-width:220px;margin-top:10px}'+
/* 路線 */'.azgh{color:#FFE07A}.azrs{display:flex;flex-direction:column;gap:10px;margin-bottom:10px}.azrr{display:flex;gap:10px;align-items:stretch;flex-wrap:wrap;background:#1D2A5A;border-radius:18px;padding:8px}.azrn small{max-width:210px}.azrn{display:flex;flex-direction:column;justify-content:center;min-width:150px;font-size:24px;font-weight:900;color:#fff}.azrn b{color:#FFD24A;font-size:30px}.azrn small{font-size:16px;color:#BFD3FF;font-weight:400}'+
'.azrg{display:flex;gap:10px;flex:1;flex-wrap:wrap}.azrc{flex:1;min-width:220px;background:#22336A;border:3px solid #3C56A8;border-radius:14px;padding:6px 8px}.azrt{font-size:22px;font-weight:900;color:#fff}.azrt small{display:block;font-size:16px;color:#BFD3FF;font-weight:400}'+
'.azrev{display:flex;align-items:center;justify-content:center;gap:30px;min-height:200px}';document.head.appendChild(st)})();
