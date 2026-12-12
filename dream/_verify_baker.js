/* 第一百一十一次：baker 🆚 pastry chef 頁＋拼音 地圖 字尾 ll ＝ ㄛ。只 印 失敗＋一行 總結。 */
const {chromium}=require('playwright'),path=require('path');const R=path.join(__dirname,'..');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let n=0,F=[];const ck=(c,m)=>{n++;if(!c)F.push(m)};
for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const p=await b.newPage({viewport:vp}),er=[];p.on('pageerror',e=>er.push(e.message));
 const au=[];p.on('request',r=>{if(/\/bk\/.+\.mp3/.test(r.url()))au.push(r.url().split('/bk/')[1])});
 await p.goto('file://'+R+'/dream/baker.html');const T=vp.width+'：';
 const N=await p.evaluate(()=>__BK.SC.length);ck(N===10,T+'10 頁');
 for(let i=0;i<N;i++){await p.evaluate(i=>__BK.show(i),i);await p.waitForTimeout(300);
  if(i<N-1)ck(await p.evaluate(()=>document.getElementById('nx').disabled),T+'第'+(i+1)+'頁 一開始 鎖住');
  const sc=await p.evaluate(()=>__BK.SC[__BK.cur()]);
  if(sc.art==='quiz'){for(let q=0;q<3;q++){await p.waitForSelector('.qo button');const a=await p.evaluate(q=>__BK.QZ[q].a,q);await p.click('.qo button[data-i="'+(q===0?1-a:a)+'"]');
    await p.waitForTimeout(150);ck(await p.evaluate(a=>document.querySelectorAll('.qo button')[a].classList.contains('ok'),a),T+'題'+(q+1)+' 正確 綠');
    if(q===0)ck(await p.evaluate(()=>/正確 答案/.test(document.getElementById('fb').textContent)),T+'答錯 有 正確 答案');
    await p.waitForFunction(q=>!document.querySelector('.qq')||!document.querySelector('.qq').textContent.startsWith((q+1)+'／'),q,{timeout:9000})}}
  await p.waitForFunction(()=>!document.getElementById('nx').disabled,null,{timeout:15000}).catch(()=>{});
  ck(!(await p.evaluate(()=>document.getElementById('nx').disabled)),T+'第'+(i+1)+'頁 唸完 解鎖');
  const ov=await p.evaluate(()=>{const W=innerWidth,H=innerHeight,c=document.querySelector('.ctl').getBoundingClientRect(),st=document.getElementById('st');
    const bad=[...st.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&!e.closest('.src')&&(r.right>W+1||r.left<-1||r.bottom>c.top+2)}).map(e=>e.className||e.tagName);
    return {bad:bad.slice(0,3),sx:document.documentElement.scrollWidth>W+1,btn:[...document.querySelectorAll('.ctl button')].every(x=>x.getBoundingClientRect().height>=50)}});
  ck(!ov.bad.length&&!ov.sx,T+'第'+(i+1)+'頁 超出 '+JSON.stringify(ov.bad));ck(ov.btn,T+'按鈕 ≥50');
  if(sc.w)ck(await p.evaluate(()=>[...document.querySelectorAll('.wd')].every(w=>w.querySelector('i').textContent.trim())),T+'每 個 字 有 中文');}
 for(const k of ['baker','pastry_chef','s1','s2','s3','s4','s5','bakery'])ck(au.includes(k+'.mp3'),T+'唸 '+k);
 ck(await p.evaluate(()=>document.querySelectorAll('.src a').length)===8,T+'出處 8 個 網址');
 ck(!er.length,T+'錯誤 '+er.join('|'));await p.close()}
/* 拼音 地圖 字尾 ll */
for(const pg of ['map.html','map2.html']){const p=await b.newPage({viewport:{width:1180,height:820}});await p.goto('file://'+R+'/phonics/'+pg+'#map');await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>{const g=t=>{const b=document.querySelector('button.chip[data-mk="c"][data-mv="'+t+'"]');return b?(b.querySelector('.cph')||{}).textContent:null};return {ll:g('ll'),m:g('m'),n:g('n')}});
 if(r.ll===null){/* 不 在 畫面 上 ＝ 先 點 字尾 兩 字母 一 聲音 分頁 */await p.evaluate(()=>{const t=[...document.querySelectorAll('[data-gk="c"]')].find(b=>b.dataset.gv==='d');if(t)t.click()});await p.waitForTimeout(400);
  Object.assign(r,await p.evaluate(()=>{const b=document.querySelector('button.chip[data-mk="c"][data-mv="ll"]');return {ll:b?(b.querySelector('.cph')||{}).textContent:null}}))}
 ck(r.ll==='ㄛ',pg+' 字尾 ll ＝ ㄛ（'+r.ll+'）');await p.close()}
await b.close();F.forEach(x=>console.log('❌',x));console.log((F.length?'❌':'✅')+' 第一百一十一次 baker 頁＋字尾 ll：'+n+' 項，'+F.length+' 個 失敗')})();
