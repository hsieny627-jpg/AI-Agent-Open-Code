// 近看新主角：WHO=b26 OUT=資料夾 [T=秒] node view.js
const R=require('path').join(__dirname,'../..'),{chromium}=require('/opt/node22/lib/node_modules/playwright'),{serve}=require(R+'/tools/serve.js'),fs=require('fs'),E=process.env,S=(process.env.HR||'./');
const WHO=(E.WHO||'b26').split(','),OUT=E.OUT||S+'shot/',D=E.DIR||S+'out/',M=E.M||'me_blade';
(async()=>{fs.mkdirSync(OUT,{recursive:true});const sv=await serve(),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),c=await b.newContext({viewport:{width:900,height:+(E.VH||2000)}});
await c.route(u=>u.href.indexOf(sv.url)!==0&&!/^(data|blob):/.test(u.href),r=>r.abort());await c.route(u=>/world1\/h\/b(2[6-9]|3\d)/.test(u.href),r=>{const f=D+decodeURIComponent(r.request().url().split('/').pop().split('?')[0]);fs.existsSync(f)?r.fulfill({body:fs.readFileSync(f),contentType:/webp$/.test(f)?'image/webp':'application/octet-stream'}):r.continue()});
const p=await c.newPage();p.on('response',r=>{if(r.status()>=400)console.log('沒有這個檔',r.status(),r.url().split('/').slice(-3).join('/'))});p.on('pageerror',e=>console.log('✗ 錯誤',e.message.slice(0,300)));p.on('console',m=>{if(m.type()==='error')console.log('console',m.text().slice(0,300))});
await p.addInitScript(()=>{window.__VSA3FRZ=9e8;window.__VSA3MAX=9e8;window.__VSA3SLOW=9e8});await p.goto(sv.url+'/listen/2026-12-28_ACT/dev2.html');
await p.evaluate(([WHO,M])=>{['b26','b27','b28','b29','b30','b31'].forEach((n,i)=>{W1.WHO[n]=Object.assign({},W1.WHO[i%2?'b25':'b24'],window.WHOX&&WHOX[n]||{})});document.querySelectorAll('#home,#see').forEach(x=>x.classList.remove('on'));const h=document.getElementById('war');h.classList.add('on');
 const L=ACTP.ALL;window.G=A3.play({host:document.getElementById('ho'),mode:M,act:1,sec:60,intro:0,tut:0,skip:0,q:3,sides:[0,1].map(k=>({name:'左',hero:'b11',pet:'p18',who:WHO[k%WHO.length],pow:3,say:L.slice(k*20,k*20+20),bot:.6})),onEnd(){}})},[WHO,M]);
const ok=await p.waitForFunction(()=>window.G&&G.phase!=='load'&&G.F&&G.F.every(f=>f.h.real),null,{timeout:120000}).then(()=>1,()=>0);if(!ok){console.log('✗ 沒有開始',await p.evaluate(()=>G&&G.phase));}
await p.waitForTimeout(+(E.T||2500));
await p.evaluate(()=>{window.requestAnimationFrame=()=>0;window.VW=function(k,ang,cy,dist,fov,el,pose){const T=THREE,f=G.F[k],h=f.h,r=h.rig,e=G.e,c=new T.PerspectiveCamera(fov,e.W/e.H,.05,200),P=new T.Vector3();
 G.F[1-k].h.root.visible=false;h.root.visible=true;const nosw=pose===1||pose===2||pose===4;h.J.sw.traverse(o=>{if(o!==h.J.sw)o.visible=!nosw});
 if(!window.YW)window.YW=G.F.map(q=>q.h.root.rotation.y);
 if(pose===1||pose===4){r.L.forEach((b,i)=>{const q=r.c.hd.bones[i];b.quaternion.set(q[5],q[6],q[7],q[8]);b.position.copy(b.userData.p0)})}
 h.root.updateMatrixWorld(true);const d=new T.Vector3(0,0,1).transformDirection(r.r.matrixWorld);P.setFromMatrixPosition(r.B.hips.matrixWorld);const a=Math.atan2(d.x,d.z)+ang*Math.PI/180;
 c.position.set(P.x+Math.sin(a)*dist*Math.cos(el||0),cy+dist*Math.sin(el||0),P.z+Math.cos(a)*dist*Math.cos(el||0));c.lookAt(P.x,cy,P.z);c.updateMatrixWorld(true);e.cam[0].copy(c);e.cam[0].updateMatrixWorld(true);e.camUp=function(){};e.heroUp=function(){};const o=e.views;e.views=1;e.preView=null;e.render?e.render():e.R.render(e.S,c);e.views=o}});
await p.addStyleTag({content:'#ho *{visibility:hidden!important} #ho canvas{visibility:visible!important}'});
const V=JSON.parse(E.VIEWS||'[[1,0,0.95,3.2,38,0.05],[1,0,0.95,3.2,38,0.05],[1,45,0.95,3.2,38,0.05],[1,90,0.95,3.2,38,0.05],[1,180,0.95,3.2,38,0.1],[1,0,1.5,1.25,30,0.02],[1,40,1.5,1.25,30,0.02],[1,150,1.5,1.3,30,0.35]]');let i=0;await p.evaluate(v=>VW.apply(null,v),V[0]);await p.waitForTimeout(300);
for(const v of V){await p.evaluate(v=>VW.apply(null,v),v);await (await p.$('#ho canvas')||p).screenshot({path:OUT+(E.P||'')+i+++'.png'})}
await b.close();sv.close&&sv.close()})();
