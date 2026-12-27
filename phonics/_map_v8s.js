/* phonics/_map_v8s.js — 🏁 25 題 次第闖關的「舞台」（2026-12-28；老師訊息 113、116、121、122）
 * 🔒 上面 ＝ 舞台，下面 ＝ 不會動的 4 個大按鈕，點一下就算。想答案的時候舞台只有很慢的呼吸：不震、不閃、鏡頭不動；答對了才演 0.8 秒。
 * 一站一種，9 種都不一樣；圖全部是老師給的（v8/，做法 _v8_art.py）。S ＝ {W,H,t,n 幾個目標,h 已經完成幾個}；p ＝ 這一次答對演到哪裡（0～1；-1 ＝ 沒有在演）。
 * V8C ＝ 畫布引擎：use(畫布, 站的狀態) 換題目不會重來；hit(做完) 演一次；at() ＝ 答對的那張牌要飛到哪裡（畫面座標）。 */
const V8IMG={},v8Im=k=>{let m=V8IMG[k];if(!m){m=V8IMG[k]=new Image();m.src=/\//.test(k)?k:'v8/'+k+'.webp'}return m},v8Ok=m=>m.complete&&m.naturalWidth>0;
const v8E=x=>x<0?0:x>1?1:x,v8Io=x=>{x=v8E(x);return x*x*(3-2*x)},v8Out=x=>1-Math.pow(1-v8E(x),3);
/* 畫圖小工具：X.c ＝ 2D 畫筆。add ＝ 加亮（黑底的特效圖）*/
const X={c:null,G:null,
 add(on){X.c.globalCompositeOperation=on?'lighter':'source-over'},
 im(m,x,y,h,o){if(!v8Ok(m))return;o=o||{};const c=X.c,sw=o.sw||m.naturalWidth,sh=o.sh||m.naturalHeight,w=h*sw/sh;c.save();c.globalAlpha=o.a==null?1:o.a;if(o.add)c.globalCompositeOperation='lighter';c.translate(x,y);if(o.r)c.rotate(o.r);if(o.fy)c.scale(1,o.fy);c.drawImage(m,o.sx||0,o.sy||0,sw,sh,-w*(o.ax==null?.5:o.ax),-h*.5,w,h);c.restore()},
 cell(k,cols,rows,i,x,y,h,o){const m=v8Im(k);if(!v8Ok(m))return;const w=m.naturalWidth/cols,hh=m.naturalHeight/rows;X.im(m,x,y,h,Object.assign({sx:i%cols*w,sy:Math.floor(i/cols)*hh,sw:w,sh:hh},o||{}))},
 br(i,x,y,h,a,r){X.cell('brs',4,4,i,x,y,h,{a:a,r:r,add:1})},ci(i,x,y,h,a,r,fy){X.cell('cir',4,2,i,x,y,h,{a:a,r:r,fy:fy,add:1})},
 glow(x,y,r,rgb,a){const c=X.c,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(.4,'rgba('+rgb+','+a*.45+')');g.addColorStop(1,'rgba('+rgb+',0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()},
 bg(S,k,dk,off){const m=v8Im(k),c=X.c,W=S.W,H=S.H;c.fillStyle='#0B1030';c.fillRect(0,0,W,H);if(!v8Ok(m))return;const s=Math.max(W/m.naturalWidth,H/m.naturalHeight)*1.02,w=m.naturalWidth*s,h=m.naturalHeight*s;
  if(off==null)c.drawImage(m,(W-w)/2,(H-h)*.6,w,h);else{const x=-(off%(w*2));for(let i=0;i<4;i++){const X0=x+i*w;if(X0>W||X0+w<0)continue;c.save();if(i%2){c.translate(X0+w,0);c.scale(-1,1);c.drawImage(m,0,(H-h)*.6,w+1,h)}else c.drawImage(m,X0,(H-h)*.6,w+1,h);c.restore()}}
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(8,12,44,'+dk+')');g.addColorStop(1,'rgba(8,12,44,'+Math.min(.85,dk+.25)+')');c.fillStyle=g;c.fillRect(0,0,W,H)},
 rr(x,y,w,h,r){const c=X.c;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()},
 /* 還沒亮的樣子：同一張圖的深藍影子（先畫好存起來）*/
 dark(k,i){const id='#'+k+i;if(V8IMG[id])return V8IMG[id];const m=v8Im(k);if(!v8Ok(m))return null;const v=document.createElement('canvas'),q=220;v.width=v.height=q;const c=v.getContext('2d');c.drawImage(m,i%5*q,Math.floor(i/5)*q,q,q,0,0,q,q);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(74,94,168,.74)';c.fillRect(0,0,q,q);return V8IMG[id]=v},
 tre(i,x,y,h,o){X.cell('tre',5,2,i%10,x,y,h,o)},treD(i,x,y,h,a){const d=X.dark('tre',i%10);if(!d)return;X.c.save();X.c.globalAlpha=a==null?1:a;X.c.drawImage(d,x-h/2,y-h/2,h,h);X.c.restore()},
 comet(x,y,h,r,a){const m=v8Im('comet');X.im(m,x,y,h,{r:r,a:a,add:1,ax:.83})},
 beam(x0,y0,x1,y1,w,rgb,a){const c=X.c;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';[[w*3,.18],[w*1.6,.35],[w*.7,.9]].forEach((z,i)=>{c.strokeStyle='rgba('+(i===2?'255,255,255':rgb)+','+z[1]*a+')';c.lineWidth=z[0];c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()});c.restore()}};
/* 光點 */
function v8Pt(S,x,y,n,rgb,sp,up){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;S.P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(up||0),l:.5+Math.random()*.6,t:0,r:S.H*(.012+Math.random()*.02),c:rgb})}if(S.P.length>160)S.P.splice(0,S.P.length-160)}
function v8Pts(S,dt){S.P=S.P.filter(p=>{p.t+=dt;if(p.t>p.l)return 0;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=S.H*.5*dt;X.glow(p.x,p.y,p.r*2.2,p.c,.9*(1-p.t/p.l));return 1})}
const v8One=(S,k)=>{if(S.once===k+S.h)return 0;S.once=k+S.h;return 1};
const V8SC={
/* 🃏 卡牌對決：我的戰士卡衝出去，打在魔王卡上；血條少一格，全部打完魔王裂開 */
card:{ic:'🃏',nm:'卡牌對決',goal:'打倒魔王',im:['bg_card','cir','brs'],at:S=>[S.W*.27,S.H*.5],
 init(S){S.hero=v8Im('hero'+Math.floor(Math.random()*4));S.foe=v8Im('../g3mid/img/foe'+(Math.random()<.5?1:2)+'.webp')},
 draw(S,c,p){const W=S.W,H=S.H,k=H*.84,y=H*.52+Math.sin(S.t*1.1)*H*.008,go=p<0?0:p<.42?v8Io(p/.42):1-v8Io((p-.42)/.4),hx=W*.27+go*W*.24,fx=W*.74,hit=p>.4?p-.4:0,last=S.h+1>=S.n,dead=S.h>=S.n,al=dead?0:last&&hit>.1?1-v8Io((hit-.1)/.4):1;
  X.bg(S,'bg_card',.42);X.ci(0,W*.27,H*.5,H*1.15,.34,S.t*.12);X.ci(2,fx,H*.5,H*1.2,dead?.12:.42,-S.t*.1);
  c.save();c.translate(fx+(hit&&hit<.3?Math.sin(hit*60)*H*.02:0)+(hit?W*.02:0),H*.55);c.rotate(hit?.06:0);if(al>0)X.im(S.foe,0,0,k*.86*(last&&hit?1+hit*.5:1),{a:al});c.restore();
  if(dead){X.br(11,fx,H*.5,H*.9,.75,S.t*.2);X.tre(1,fx,H*.48,H*.52)}
  c.save();c.translate(hx,y);c.rotate(-.03+go*.12);const w=k*.75;c.shadowColor='rgba(80,200,255,.9)';c.shadowBlur=H*(.05+go*.08);X.rr(-w/2,-k/2,w,k,k*.05);c.fillStyle='#FFE08A';c.fill();c.shadowBlur=0;X.rr(-w/2+k*.018,-k/2+k*.018,w-k*.036,k-k*.036,k*.04);c.clip();if(v8Ok(S.hero))c.drawImage(S.hero,-w/2,-k/2,w,k);c.restore();
  if(hit){X.br(last?10:9,fx,H*.52,H*(.5+hit*1.5),1-v8E(hit/.6),hit);X.beam(fx-H*.42,H*.16,fx+H*.36,H*.84,H*.016,'120,210,255',1-v8E(hit/.35));if(v8One(S,'c'))v8Pt(S,fx,H*.5,26,'255,214,110',H*.9)}
  const n=S.n,bw=Math.min(W*.3,H*1.1),lf=S.h+(hit?1:0);for(let i=0;i<n;i++){X.rr(fx-bw/2+i*bw/n+2,H*.035,bw/n-4,H*.05,H*.02);c.fillStyle=i<n-lf?'#FF5468':'rgba(255,255,255,.18)';c.fill()}}},
/* 🏹 星弓射星：光箭 ＝ 老師的彗星；射中的星星亮起來，連成一條星座 */
star:{ic:'🏹',nm:'星弓射星',goal:'點亮整個星座',im:['bg_star','comet','tre','brs'],at:S=>[Math.max(S.W*.1,S.H*.2),S.H*.66],
 pos:(S,i)=>[S.W*(.3+.62*(i+.5)/S.n),S.H*(.36+.17*Math.sin(i*2.1+.6))],
 draw(S,c,p){const W=S.W,H=S.H,B0=V8SC.star.at(S),me=V8SC.star,z=Math.min(H*.4,W*.6/S.n);X.bg(S,'bg_star',.5);
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,220,130,.8)';c.lineWidth=H*.012;c.lineCap='round';c.beginPath();for(let i=0;i<S.h;i++){const q=me.pos(S,i);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();c.restore();
  for(let i=0;i<S.n;i++){const q=me.pos(S,i),y=q[1]+Math.sin(S.t*.9+i)*H*.01,on=i<S.h||(i===S.h&&p>.52);if(on){X.glow(q[0],y,z*.75,'255,214,120',.5);X.tre(i%2?7:0,q[0],y,z*(i===S.h&&p>.52?1+.35*(1-v8Out((p-.52)/.3)):1))}else X.treD(i%2?7:0,q[0],y,z,.85)}
  const T=me.pos(S,Math.min(S.h,S.n-1)),an=S.h<S.n?Math.atan2(T[1]-B0[1],T[0]-B0[0]):-.4,pull=p<0?.25:p<.2?.25+.75*v8Io(p/.2):0,r=H*.3;
  c.save();c.translate(B0[0],B0[1]);c.rotate(an);
  c.strokeStyle='rgba(207,243,255,.95)';c.lineWidth=H*.007;c.beginPath();c.moveTo(-r*.34,-r*.98);c.lineTo(-r*.2-pull*r*.55,0);c.lineTo(-r*.34,r*.98);c.stroke();
  c.shadowColor='#FFC94A';c.shadowBlur=H*.04;const gd=c.createLinearGradient(-r*.3,0,r*.5,0);gd.addColorStop(0,'#FFF6D0');gd.addColorStop(.45,'#F6B52E');gd.addColorStop(1,'#A85A08');c.fillStyle=gd;
  [1,-1].forEach(s=>{c.beginPath();c.moveTo(r*.2,0);c.bezierCurveTo(r*.3,-s*r*.42,-r*.02,-s*r*.6,-r*.12,-s*r*.82);c.quadraticCurveTo(-r*.2,-s*r*1.02,-r*.42,-s*r*1.06);c.quadraticCurveTo(-r*.24,-s*r*.92,-r*.02,-s*r*.86);c.bezierCurveTo(r*.18,-s*r*.66,r*.56,-s*r*.42,r*.4,0);c.closePath();c.fill();c.beginPath();c.moveTo(r*.36,-s*r*.2);c.quadraticCurveTo(r*.78,-s*r*.34,r*.84,-s*r*.66);c.quadraticCurveTo(r*.56,-s*r*.5,r*.3,-s*r*.44);c.closePath();c.fill()});
  c.shadowBlur=0;c.fillStyle='#7A3E06';X.rr(r*.18,-r*.16,r*.24,r*.32,r*.06);c.fill();const gm=c.createRadialGradient(r*.28,-r*.03,0,r*.3,0,r*.11);gm.addColorStop(0,'#fff');gm.addColorStop(.4,'#5FD8FF');gm.addColorStop(1,'#0E62C8');c.fillStyle=gm;c.beginPath();c.arc(r*.3,0,r*.11,0,6.3);c.fill();c.restore();
  if(p<.2&&S.h<S.n){const e=-r*.25-pull*r*.55+r*.9;X.comet(B0[0]+Math.cos(an)*e,B0[1]+Math.sin(an)*e,H*.3,an,.5+pull*.5)}
  if(p>=.2&&p<.54){const q=v8Io((p-.2)/.32);X.comet(B0[0]+(T[0]-B0[0])*q,B0[1]+(T[1]-B0[1])*q,H*.42,an,1)}
  if(p>.52){const q=(p-.52)/.48;X.br(S.h+1>=S.n?10:2,T[0],T[1],H*(.4+q*.6),1-v8E(q),q);if(v8One(S,'s'))v8Pt(S,T[0],T[1],24,'255,224,140',H*.8)}}},
/* 🥚 喚醒龍蛋：每答對一題送一顆能量進去，愈來愈亮；全對 ＝ 夥伴誕生 */
egg:{ic:'🥚',nm:'喚醒龍蛋',goal:'夥伴誕生',im:['bg_egg','eggs','cir','brs'],at:S=>[S.W*.2,S.H*.55],
 init(S){S.ei=Math.floor(Math.random()*3);S.pet=v8Im('../rpg/pets/p'+('0'+(1+Math.floor(Math.random()*28))).slice(-2)+'.jpg')},
 draw(S,c,p){const W=S.W,H=S.H,x=W*.5,y=H*.52,f=v8E((S.h+(p>.45?1:0))/S.n),last=S.h+1>=S.n,rgb=['255,190,80','110,210,255','200,120,255'][S.ei],born=S.h>=S.n?1:last&&p>.55?v8Out((p-.55)/.4):0;
  X.bg(S,'bg_egg',.46);X.ci([0,1,2][S.ei],x,H*.9,H*1.5,.3+f*.4,S.t*(.1+f*.12),.26);X.glow(x,y,H*(.55+f*.35),rgb,.2+f*.4);
  if(f>0){c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(S.t*.08);for(let i=0;i<Math.round(f*12);i++){c.rotate(6.283/12);const g=c.createLinearGradient(0,0,0,-H*.8);g.addColorStop(0,'rgba('+rgb+',.32)');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.beginPath();c.moveTo(-H*.015,0);c.lineTo(-H*.06,-H*.8);c.lineTo(H*.06,-H*.8);c.lineTo(H*.015,0);c.fill()}c.restore()}
  if(born<1)X.cell('eggs',3,1,S.ei,x,y,H*.78*(1+Math.sin(S.t*1.3)*.01+born*.4),{a:1-born,r:p>.45&&p<.7?Math.sin(p*70)*.05*(1-(p-.45)/.25):0});
  if(born>0&&v8Ok(S.pet)){const r=H*.4*born;c.save();c.shadowColor='rgba('+rgb+',1)';c.shadowBlur=H*.1;c.beginPath();c.arc(x,y,r,0,6.3);c.fillStyle='#FFE9A8';c.fill();c.shadowBlur=0;c.beginPath();c.arc(x,y,r*.95,0,6.3);c.clip();const s=r*2,m=S.pet,q=Math.min(m.naturalWidth,m.naturalHeight*.84);c.drawImage(m,(m.naturalWidth-q)/2,m.naturalHeight*.01,q,q,x-s/2,y-s/2,s,s);c.restore()}
  for(let i=0;i<S.n;i++){const a=Math.PI*(1.08+.84*(i+.5)/S.n),rx=Math.min(W*.4,H*1.05),px=x+Math.cos(a)*rx,py=H*.86+Math.sin(a)*H*.62,on=i<S.h||(i===S.h&&p>.45);X.glow(px,py,H*(on?.12:.06),on?rgb:'150,170,220',on?.95:.5);c.beginPath();c.arc(px,py,H*.026,0,6.3);c.fillStyle=on?'#fff':'rgba(190,205,255,.4)';c.fill()}
  if(p>=0&&p<.46){const q=v8Io(p/.45),px=W*.2+(x-W*.2)*q,py=H*.55-Math.sin(q*3.14)*H*.35;X.glow(px,py,H*.2,rgb,1);X.br(13,px,py,H*.34,.9,q*3)}
  if(p>.45){const q=(p-.45)/.55;X.br(last?10:6,x,y,H*(.7+q*(last?1.2:.6)),(1-v8E(q))*.9,q*.5);if(v8One(S,'e'))v8Pt(S,x,y,last?40:18,rgb,H*.9)}}},
/* ☄️ 彗星衝刺：一題穿過一個光環，風景跟著飛過去 */
race:{ic:'☄️',nm:'彗星衝刺',goal:'穿過全部光環',im:['bg_race','comet','cir','brs'],at:S=>[S.W*.16,S.H*.55],
 draw(S,c,p){const W=S.W,H=S.H,run=p>=0&&p<.75?Math.sin(v8E(p/.75)*3.14):0;S.sc=(S.sc||0)+S.dt*(W*.015+W*1.5*run);X.bg(S,'bg_race',.4,S.sc);
  const px=i=>W*(.1+.8*(i+1)/(S.n+.4)),y=H*.54,go=S.h+(p<0?0:v8Io(p/.6)),x=S.h<S.n||p>=0?px(go-1)+W*.055:W*.93;
  for(let i=0;i<S.n;i++){const on=i<S.h||(i===S.h&&p>.45),q=i===S.h&&p>.45?(p-.45)/.55:0;c.save();c.translate(px(i)+W*.03,y);c.scale(.42,1);X.ci(on?0:1,0,0,H*(.86+q*.5),on?(q?1-q*.6:.5):.6,S.t*.2+i);c.restore();if(q){X.br(8,px(i)+W*.03,y,H*(.36+q*.7),.7*(1-q),q);if(v8One(S,'r'))v8Pt(S,px(i)+W*.03,y,22,'255,220,130',H*.8)}}
  if(run>.05){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(200,230,255,'+.35*run+')';c.lineWidth=H*.007;for(let i=0;i<14;i++){const yy=H*((i*.37)%1),xx=((i*.61+S.sc/W*1.3)%1.3)*W;c.beginPath();c.moveTo(W-xx,yy);c.lineTo(W-xx+W*(.1+.12*run),yy);c.stroke()}c.restore()}
  X.glow(x,y,H*(.26+run*.12),'255,200,120',.3);X.comet(x,y+Math.sin(S.t*1.4)*H*.012,H*(.44+run*.1),0,.85);if(S.h>=S.n&&p<0){X.br(10,W*.93,y,H*.7,.8,S.t*.2)}}},
/* 🌌 點亮星系：一題點亮一顆星球，星系愈來愈亮 */
gal:{ic:'🌌',nm:'點亮星系',goal:'點亮每一顆星球',im:['gal','brs'],at:S=>[S.W*.5,S.H*.95],
 pos(S,i){const a=-1.57+6.283*i/S.n+S.t*.035,rx=Math.min(S.W*.42,S.H*1.25);return [S.W*.5+Math.cos(a)*rx,S.H*.5+Math.sin(a)*S.H*.36]},
 draw(S,c,p){const W=S.W,H=S.H,f=(S.h+(p>.5?1:0))/S.n,g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0A0B2E');g.addColorStop(.5,'#1B1250');g.addColorStop(1,'#07102E');c.fillStyle=g;c.fillRect(0,0,W,H);
  if(!S.st){S.st=[];for(let i=0;i<90;i++)S.st.push([Math.random(),Math.random(),.4+Math.random()*1.2])}c.fillStyle='rgba(220,230,255,.7)';S.st.forEach(s=>c.fillRect(s[0]*W,s[1]*H,s[2]*1.6,s[2]*1.6));
  X.im(v8Im('gal'),W/2,H/2,H*(1.05+f*.35),{r:S.t*.06,a:.4+f*.6,add:1,fy:.62});
  c.save();c.strokeStyle='rgba(150,180,255,.35)';c.lineWidth=2;c.beginPath();c.ellipse(W/2,H/2,Math.min(W*.42,H*1.25),H*.36,0,0,6.3);c.stroke();c.restore();
  const C=['255,196,90','110,220,255','255,130,190','140,255,180','190,150,255','255,240,150','255,150,110'];
  for(let i=0;i<S.n;i++){const q=V8SC.gal.pos(S,i),on=i<S.h||(i===S.h&&p>.5),r=H*.075;if(on)X.glow(q[0],q[1],r*3.2,C[i%7],.75);const z=c.createRadialGradient(q[0]-r*.35,q[1]-r*.4,r*.1,q[0],q[1],r);z.addColorStop(0,on?'#fff':'#7C86B8');z.addColorStop(.35,on?'rgb('+C[i%7]+')':'#4A5488');z.addColorStop(1,on?'rgba('+C[i%7]+',.75)':'#232A55');c.fillStyle=z;c.beginPath();c.arc(q[0],q[1],r,0,6.3);c.fill()}
  if(p>=0&&p<.52){const q=v8Io(p/.5),T=V8SC.gal.pos(S,S.h),a=q*5,r=(1-q)*H*.5,x=W/2+(T[0]-W/2)*q+Math.cos(a)*r*.6,y=H*.95+(T[1]-H*.95)*q-Math.sin(a)*r*.3;X.glow(x,y,H*.18,C[S.h%7],1);X.br(13,x,y,H*.3,1,a)}
  if(p>.5){const q=(p-.5)/.5,T=V8SC.gal.pos(S,S.h),last=S.h+1>=S.n;X.br(last?10:12,last?W/2:T[0],last?H/2:T[1],H*(last?.8+q*1.3:.35+q*.6),1-v8E(q),q);if(v8One(S,'g'))v8Pt(S,T[0],T[1],22,C[S.h%7],H*.7)}}},
/* 🔯 雷射破陣：水晶砲射出一道光，打破一個魔法陣 */
rune:{ic:'🔯',nm:'雷射破陣',goal:'打破全部魔法陣',im:['bg_rune','cir','brs'],at:S=>[S.W*.5,S.H*.88],
 pos:(S,i)=>[S.W*(.08+.84*(i+.5)/S.n),S.H*(.34+(i%2?.1:-.04))],
 draw(S,c,p){const W=S.W,H=S.H,z=Math.min(H*.56,W*.92/S.n),bx=W*.5,by=H*.86;X.bg(S,'bg_rune',.48);
  for(let i=0;i<S.n;i++){const q=V8SC.rune.pos(S,i),br=i<S.h||(i===S.h&&p>.5);if(br){X.glow(q[0],q[1],z*.3,'160,235,255',.35);continue}X.glow(q[0],q[1],z*.62,'120,80,220',.35);X.ci([2,6,1,3,0,7,4,5][i%8],q[0],q[1]+Math.sin(S.t*.8+i)*H*.008,z,.95,S.t*(i%2?.16:-.16))}
  const T=V8SC.rune.pos(S,Math.min(S.h,S.n-1)),ch=p<0?.35:p<.24?.35+.65*v8Io(p/.24):.4;
  X.ci(1,bx,by,H*.8,.5,S.t*.3,.3);X.glow(bx,by-H*.08,H*(.14+ch*.22),'120,220,255',.5+ch*.5);c.save();c.translate(bx,by);[[-1,'#4FC9FF','#1B5FC4'],[1,'#BFF1FF','#3F8FE8']].forEach(s=>{const g=c.createLinearGradient(0,-H*.24,0,H*.1);g.addColorStop(0,s[1]);g.addColorStop(1,s[2]);c.fillStyle=g;c.beginPath();c.moveTo(0,-H*.26);c.lineTo(s[0]*H*.075,-H*.08);c.lineTo(s[0]*H*.055,H*.08);c.lineTo(0,H*.12);c.fill()});c.restore();
  if(p>.22&&p<.62)X.beam(bx,by-H*.24,T[0],T[1],H*.03,'90,200,255',p<.3?(p-.22)/.08:1-v8E((p-.5)/.12));
  if(p>.42){const q=(p-.42)/.58,last=S.h+1>=S.n;X.br(last?10:4,T[0],T[1],z*(.7+q*1.1),1-v8E(q),q*.6);if(v8One(S,'u'))v8Pt(S,T[0],T[1],28,'150,225,255',H*.9)}}},
/* 🎁 寶物收集：一題得到一樣寶物（老師畫的寶物圖）*/
gift:{ic:'🎁',nm:'寶物收集',goal:'收集全部寶物',im:['bg_gift','tre','brs','cir'],at:S=>[S.W*.5,S.H*.2],
 pos:(S,i)=>[S.W*(.07+.86*(i+.5)/S.n),S.H*.6],
 draw(S,c,p){const W=S.W,H=S.H,z=Math.min(H*.58,W*.84/S.n);X.bg(S,'bg_gift',.5);
  for(let i=0;i<S.n;i++){const q=V8SC.gift.pos(S,i),on=i<S.h||(i===S.h&&p>.5),k=i===S.h&&p>.5?(p-.5)/.5:1;X.ci(on?0:1,q[0],H*.87,z*.95,on?.7:.3,S.t*.2,.3);
   if(on){const g=c.createLinearGradient(0,H*.1,0,H*.88);g.addColorStop(0,'rgba(255,225,140,0)');g.addColorStop(1,'rgba(255,225,140,.3)');c.fillStyle=g;c.fillRect(q[0]-z*.3,H*.1,z*.6,H*.77);X.tre(i,q[0],q[1]+Math.sin(S.t*1.1+i)*H*.012,z*(k<1?1+.45*(1-v8Out(k)):1))}else X.treD(i,q[0],q[1],z*.88,.8)}
  if(p>=0&&p<.52){const q=v8Io(p/.5),T=V8SC.gift.pos(S,S.h),x=W*.5+(T[0]-W*.5)*q,y=H*.16+(T[1]-H*.16)*q*q;X.glow(x,y,H*.24,'255,220,130',1);X.br(5,x,y,H*(.3+q*.2),1,q*4)}
  if(p>.5){const q=(p-.5)/.5,T=V8SC.gift.pos(S,S.h);X.br(S.h+1>=S.n?10:2,T[0],T[1],H*(.5+q*.8),1-v8E(q),q);if(v8One(S,'t'))v8Pt(S,T[0],T[1],26,'255,224,140',H*.8,H*.3)}}},
/* 🛡 魔王護盾：彗星打碎一片護盾；全部打碎，魔王被淨化 */
guard:{ic:'🛡️',nm:'擊破護盾',goal:'打碎全部護盾',im:['bg_guard','cir','brs','comet'],at:S=>[S.W*.12,S.H*.62],
 init(S){S.foe=v8Im('../g3mid/img/foe'+(Math.random()<.5?1:2)+'.webp');S.hero=v8Im('hero'+Math.floor(Math.random()*4))},
 draw(S,c,p){const W=S.W,H=S.H,x=W*.62,y=H*.5,R=H*.45,last=S.h+1>=S.n,dead=S.h>=S.n,hit=p>.45?(p-.45)/.55:0,rot=S.t*.1,ag=i=>rot+Math.PI+6.283*(i+.5)/S.n;X.bg(S,'bg_guard',.46);X.ci(2,x,y,H*1.25,dead?.15:.4,-S.t*.12);
  const al=dead?0:last&&hit?1-v8Io((hit-.2)/.5):1;if(al>0)X.im(S.foe,x+(hit&&hit<.4?Math.sin(hit*50)*H*.012:0),y,H*.6*(last?1+hit*.3:1),{a:al});if(dead){X.br(11,x,y,H*.95,.8,S.t*.2);X.tre(5,x,y,H*.55)}
  for(let i=0;i<S.n;i++){if(i<S.h||(i===S.h&&p>.45))continue;const a=ag(i),w=3.14/S.n*.86;c.save();c.globalCompositeOperation='lighter';[[H*.075,'rgba(120,80,255,.4)'],[H*.04,'rgba(170,140,255,.85)'],[H*.012,'rgba(255,255,255,.95)']].forEach(s=>{c.lineWidth=s[0];c.strokeStyle=s[1];c.beginPath();c.arc(x,y,R,a-w,a+w);c.stroke()});c.restore()}
  c.save();const k=H*.66,w=k*.75,hx=W*.13;c.translate(hx,H*.54);c.shadowColor='rgba(80,200,255,.9)';c.shadowBlur=H*.05;X.rr(-w/2,-k/2,w,k,k*.05);c.fillStyle='#FFE08A';c.fill();c.shadowBlur=0;X.rr(-w/2+3,-k/2+3,w-6,k-6,k*.04);c.clip();if(v8Ok(S.hero))c.drawImage(S.hero,-w/2,-k/2,w,k);c.restore();
  if(p>=0&&S.h<S.n){const a=ag(S.h),tx=x+Math.cos(a)*R,ty=y+Math.sin(a)*R;if(p<.46){const q=v8Io(p/.45),sx=W*.2,sy=H*.5,mx=(sx+tx)/2,my=Math.min(sy,ty)-H*.25,A=1-q,px=A*A*sx+2*A*q*mx+q*q*tx,py=A*A*sy+2*A*q*my+q*q*ty,dx=2*A*(mx-sx)+2*q*(tx-mx),dy=2*A*(my-sy)+2*q*(ty-my);X.comet(px,py,H*.4,Math.atan2(dy,dx),1)}else{X.br(last?10:4,last?x:tx,last?y:ty,H*(.4+hit*(last?1.2:.7)),1-v8E(hit),hit);if(v8One(S,'k'))v8Pt(S,tx,ty,26,'180,150,255',H*.9)}}}},
/* 👟 飛鞋跳島：一題跳上一座浮空島，跳到最上面拿到星星 */
isle:{ic:'👟',nm:'飛鞋跳島',goal:'跳到最高的島',im:['bg_isle','plat','tre','brs'],at:S=>V8SC.isle.pos(S,S.h),
 pos:(S,i)=>[S.W*(.08+.84*i/S.n),S.H*(.8-.4*i/S.n+(i%2?.05:0))],
 draw(S,c,p){const W=S.W,H=S.H,P=i=>V8SC.isle.pos(S,i),w=Math.min(W*.8/S.n,H*.62);X.bg(S,'bg_isle',.34);
  for(let i=0;i<=S.n;i++){const q=P(i),on=i<=S.h||(i===S.h+1&&p>.6),y=q[1]+Math.sin(S.t*.8+i*1.3)*H*.008;if(on)X.glow(q[0],y-H*.02,w*.75,'255,220,130',.4);X.im(v8Im('plat'),q[0],y+w*.1,w*.44,{})}
  const E=P(S.n);if(S.h<S.n&&!(S.h+1>=S.n&&p>.6)){X.glow(E[0],E[1]-H*.24,H*.2,'255,220,130',.5);X.tre(0,E[0],E[1]-H*.25+Math.sin(S.t*1.2)*H*.012,H*.3)}
  const a=P(S.h),b=P(Math.min(S.n,S.h+1)),q=p<0?0:v8Io(p/.6),x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q-H*.15-Math.sin(q*3.14)*H*.3;
  if(q>0&&q<1)v8Pt(S,x,y+H*.1,2,'190,170,255',H*.2);X.glow(x,y,H*.2,'200,170,255',.5);X.tre(6,x,y,H*.32,{r:Math.sin(q*3.14)*-.35});
  if(p>.6){const k=(p-.6)/.4,last=S.h+1>=S.n;X.br(last?10:12,b[0],b[1]-H*(last?.2:.05),H*(.4+k*(last?1.1:.5)),1-v8E(k),k);if(v8One(S,'i'))v8Pt(S,b[0],b[1]-H*.05,last?36:16,'255,224,140',H*.8,H*.2)}
  if(S.h>=S.n&&p<0)X.br(10,x,y,H*.7,.6,S.t*.2)}}};
/* ══ 畫布引擎 ══ */
const V8C={S:null,c:null,cv:null,raf:0,
 mk(sh,n){const S={sh:sh,n:n,h:0,t:0,dt:0,p:-1,P:[],W:0,H:0};V8SC[sh].im.forEach(v8Im);if(V8SC[sh].init)V8SC[sh].init(S);return S},
 use(cv,S){V8C.cv=cv;V8C.S=S;V8C.c=cv.getContext('2d');V8C.fit();if(!V8C.raf&&!window.__PHFAST)V8C.raf=requestAnimationFrame(V8C.tick);else V8C.one(0)},
 fit(){const cv=V8C.cv,S=V8C.S;if(!cv||!cv.clientWidth)return;const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(window.devicePixelRatio||1,2,Math.sqrt(1.5e6/(W*H)));if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}S.W=W;S.H=H;S.d=cv.width/W},
 one(dt){const S=V8C.S,c=V8C.c;if(!S||!S.W)return;S.dt=dt;S.t+=dt;if(S.p>=0){S.p+=dt/.85;if(S.p>=1){S.p=-1;S.h=Math.min(S.n,S.h+1);const f=S.cb;S.cb=null;if(f)f()}}c.setTransform(S.d,0,0,S.d,0,0);X.c=c;c.globalAlpha=1;c.globalCompositeOperation='source-over';V8SC[S.sh].draw(S,c,S.p);v8Pts(S,dt)},
 tick(t){V8C.raf=0;if(!V8C.cv||!document.body.contains(V8C.cv)){V8C.last=0;return}const dt=Math.min(.05,V8C.last?(t-V8C.last)/1000:.016);V8C.last=t;V8C.fit();V8C.one(dt);V8C.raf=requestAnimationFrame(V8C.tick)},
 hit(cb){const S=V8C.S;if(!S)return;if(S.h>=S.n){if(cb)cb();return}S.cb=cb;S.p=0;S.once=''},
 at(){const S=V8C.S,r=V8C.cv.getBoundingClientRect(),q=V8SC[S.sh].at(S);return [r.left+q[0],r.top+q[1]]}};
