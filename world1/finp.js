/* world1/finp.js — 進步之星頒獎典禮（老師 2026-12-26 訊息 69 第 4 步）
   老師原話：「比全班前十名的頒獎典禮：更重要、更有意義，特別是對於低成就學生，或是對英文比較沒有把握的學生而言，可能是唯一被看見：自己認真努力學習與進步、被肯定的機會」
             「必須和每班前 10 名的頒獎典禮風格完全不同」「更暖心……稍微內斂低調，幫助學生感受到：自己的認真努力和進步：被看見、被肯定、被重視」
             「老師按下『直接看結果』的按鈕，請直接呈現：目前全班進步前 5 名的進步之星頒獎典禮結果畫面」
   設計（AI 的，等老師同意）：安靜的水面、溫暖的光。學生的戰士雙手捧著一點光 ➜ 進步幾分就亮起幾盞燈（1 分 ＝ 1 盞）➜ 把光放上天空 ➜ 五個人的光升到不同的高度（愈高 ＝ 進步愈多），下面寫名字和「＋18 分」＝ 一張光的長條圖
   只寫進步幾分、多排對幾句，不寫以前幾分；沒有台子、沒有獎盃；每一次的地方、燈、音樂都不一樣（六個地方：天燈、蓮花燈、光羽、花、水母、蒲公英）
   W.finPro(舞台, {kick, n 全班幾個人, rows:[{rk, s 座號, nm, who, k 第幾階, up 進步幾分, ln 一句事實}]}, {mu:{c,d}, sty, result, say, onStart, onEnd})
   放在 fintop.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, el = W.el, RK = W.RK, C = RK.C, PI = Math.PI, R = PI / 180, sin = Math.sin, cos = Math.cos, LY = 5;
  function io(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); } function so(x) { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); } function eo(x) { return 1 - Math.pow(1 - clamp(x, 0, 1), 3); } function li(x) { return x; }
  function hot(c, k) { return lin(c).multiplyScalar(k); }
  if (W.TTD) { W.TTD['MOST IMPROVED'] = ['最', '進步']; }

  /* ============================================================ 六種燈（全部用算的，不是圖檔）============================================================
     k 0 天燈 1 蓮花燈 2 光羽 3 花 4 水母 5 蒲公英；q ＝ 這盞燈裡面的位置（-1～1，y 往上）；ak 0～1 ＝ 亮了多少；s ＝ 亂數
     回傳 vec4(顏色 ✕ 不透明度, 不透明度)：光暈的不透明度是 0（只加亮）*/
  var LAMP = 'float sm(float e,float x){float w=fwidth(x)+.004;return smoothstep(e+w,e-w,x);}mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}' +
    'vec4 ov(vec4 a,vec4 b){return b+a*(1.-b.a);}vec4 pt(vec3 c,float a){return vec4(c*a,a);}' +
    /* 天燈：紙的摺痕、下面的火光最亮、上面圓圓的 */
    'vec4 lamp0(vec2 q,float k,float s){float y=q.y,w=mix(.37,.56,smoothstep(-.62,.35,y));w*=sqrt(max(0.,1.-pow(max(0.,(y-.30)/.42),2.6)));float in1=sm(0.,abs(q.x)-w)*sm(0.,-.60-y)*sm(0.,y-.72);float u=q.x/max(w,.01),fold=.5+.5*cos(u*3.14159*2.5+.4);float g=exp(-dot(vec2(q.x,(y+.42)*.80),vec2(q.x,(y+.42)*.80))*3.4);vec3 c=mix(vec3(.72,.16,.035),vec3(1.,.50,.12),g);c=mix(c,vec3(1.,.86,.50),g*g*.95);c*=.80+.24*fold;c*=1.-.34*pow(abs(u),5.);c*=.35+.85*k;float rim=sm(.035,abs(y+.57))*sm(0.,abs(q.x)-w);c=mix(c,vec3(.34,.13,.03),rim*.85);float f=exp(-pow(length((q-vec2(0.,-.46))*vec2(2.6,1.5)),2.)*7.)*k;c+=vec3(1.,.80,.42)*f*.55;return pt(c,in1);}' +
    /* 蓮花燈：三層花瓣，中間一點燭光 */
    'float petal(vec2 q,float a,float h,float w,out float v){vec2 p=rt(a)*(q-vec2(0.,-.42));float t=p.y/h;v=t;float b=w*sin(3.14159*pow(clamp(t,0.,1.),.74))*(1.-.22*t);return max(abs(p.x)-b,max(-p.y,p.y-h));}' +
    'vec4 lamp1(vec2 q,float k,float s){vec4 o=vec4(0.);float v;vec3 lo=vec3(.86,.30,.46),hi=vec3(1.,.86,.80);for(int r=0;r<3;r++){float R=float(r);for(int i=0;i<4;i++){for(int z=0;z<2;z++){float I=float(3-i);if(r==2&&I>1.5)continue;float sg=z==0?-1.:1.;float a=sg*(I+(r==1?.5:0.))*(.50-.10*R);if(r==1&&I>2.5)continue;if(z==1&&I<.5&&r!=1)continue;float h=(1.02-.17*R)*(1.-.075*I),d=petal(q,a,h,.205-.018*R,v);float m=sm(0.,d);vec3 c=mix(lo,hi,smoothstep(.10,.95,1.-v)*.55+R*.17);c*=.62+.38*smoothstep(-.10,-.005,-abs(d+.06));c*=.40+.70*k;c+=vec3(1.,.72,.36)*k*.62*exp(-pow(max(v,0.)*2.1,2.));c=mix(c,vec3(.52,.14,.24)*(.5+.5*k),sm(.010,abs(d+.010))*.55);o=ov(o,pt(c,m));}}}float f=length((q-vec2(0.,-.02))*vec2(2.3,1.25));o.rgb+=vec3(1.,.82,.46)*exp(-f*f*7.)*k*.85;return o;}' +
    /* 光羽：一片羽毛，羽軸發光 */
    'vec4 lamp2(vec2 q,float k,float s){vec2 p=rt(-.42+.18*s)*q;float t=clamp((p.y+.82)/1.60,0.,1.),bx=.055*sin(t*3.0),b=.30*pow(sin(3.14159*pow(t,.62)),.80)+.012;p.x-=bx;float br=abs(fract((p.y*1.15-abs(p.x)*1.25)*11.+s*3.)-.5);float m=sm(0.,abs(p.x)-b*(1.-.16*smoothstep(.30,.02,br)))*sm(0.,-.84-p.y)*sm(0.,p.y-.80);vec3 c=mix(vec3(.98,.70,.36),vec3(1.,.97,.90),smoothstep(.0,.8,t));c*=.72+.40*br;c=mix(c,vec3(1.,.90,.62),sm(.016,abs(p.x)));c*=.45+.68*k;return pt(c,m);}' +
    /* 花：八片花瓣慢慢打開，花心發光，下面一根莖 */
    'vec4 lamp3(vec2 q,float k,float s){float st=sm(.018,abs(q.x-.05*sin((q.y+1.)*2.2+s)))*sm(0.,q.y+.08)*sm(0.,-1.-q.y);vec4 o=pt(vec3(.16,.42,.14)*(.6+.5*k),st);vec2 lf=rt(.95)*(q-vec2(.02,-.62));float l=max(abs(lf.x)-.075*sin(3.14159*clamp(lf.y/.34,0.,1.)),max(-lf.y,lf.y-.34));o=ov(o,pt(vec3(.22,.52,.18)*(.6+.5*k),sm(0.,l)));vec2 p=q-vec2(0.,.12);float r=length(p),a=atan(p.y,p.x)+.35*s,op=mix(.50,1.,k);for(int j=0;j<2;j++){float J=float(j),n=8.,aa=mod(a+J*.3927,.785398)-.392699,R=(j==0?.70:.50)*op;float e=R*(.62+.38*cos(aa*3.6));float m=sm(0.,r-e);vec3 c=j==0?mix(vec3(1.,.76,.84),vec3(.86,.34,.62),smoothstep(.12,.70,r)):mix(vec3(1.,.93,.80),vec3(1.,.62,.74),smoothstep(.08,.50,r));c*=.74+.26*cos(aa*3.6);c*=1.-.28*sm(.010,abs(aa)*r)*smoothstep(.16,.4,r);c=mix(c,vec3(.48,.12,.34),sm(.012,abs(r-e+.010))*.45);c*=.45+.62*k;o=ov(o,pt(c,m));}float h=sm(.145*op,r);vec3 hc=mix(vec3(1.,.90,.52),vec3(.95,.60,.12),smoothstep(.02,.15,r))*(.6+.5*k);hc*=.86+.18*sin(p.x*90.)*sin(p.y*90.);o=ov(o,pt(hc,h));o.rgb+=vec3(1.,.80,.44)*exp(-r*r*16.)*k*.55;return o;}' +
    /* 水母：透明的傘、裡面的光、飄動的觸手 */
    'vec4 lamp4(vec2 q,float k,float s){float tt=uTm*1.5+s*9.,pu=1.+.06*sin(tt);vec2 p=(q-vec2(0.,.22))*vec2(1./pu,pu);vec4 o=vec4(0.);for(int i=0;i<6;i++){float I=(float(i)-2.5)/2.5,y=q.y-.12,x=q.x-I*.34-.055*sin(q.y*7.+tt+I*3.)*(.2-y)*1.4;float L=.58+.26*cos(I*4.+s*5.);float m=sm(.016+.012*smoothstep(-.7,.1,y),abs(x))*sm(0.,y)*sm(0.,-L-y);o=ov(o,pt(mix(vec3(.55,.95,1.),vec3(1.,.72,.94),I*.5+.5)*(.35+.60*k),m*.62*smoothstep(-L,-L+.5,y)));}float e=length(p*vec2(1.,1.22))-.52,sc=.045*cos(atan(p.x,.55)*11.);float m=sm(0.,max(e,-p.y-.10+sc));float r=length(p*vec2(1.,1.22))/.52;vec3 c=mix(vec3(.62,.96,1.),vec3(.40,.62,.98),smoothstep(.1,1.,r));c+=vec3(.9,.7,1.)*.40*pow(max(r,0.),5.);c+=vec3(1.,.90,.96)*k*.75*exp(-dot(p-vec2(0.,.05),p-vec2(0.,.05))*9.);float rb=.5+.5*cos(p.x/max(.05,sqrt(max(.02,.27-p.y*p.y)))*9.);c*=.80+.24*rb;c*=.42+.66*k;return ov(o,pt(c,m*(.62+.34*smoothstep(.55,1.,r))));}' +
    /* 蒲公英：一根一根的絨毛，尾端一點光 */
    'vec4 lamp5(vec2 q,float k,float s){vec4 o=vec4(0.);float st=sm(.014,abs(q.x-.07*sin((q.y+1.)*1.7+s*2.)))*sm(0.,q.y-.10)*sm(0.,-1.-q.y);o=pt(vec3(.40,.48,.20)*(.6+.5*k),st);vec2 p=q-vec2(.07*sin(1.9+s*2.),.18);float r=length(p),a=atan(p.y,p.x);for(int j=0;j<3;j++){float J=float(j),n=26.-J*5.,x=(a/6.28318+.5)*n+J*.37+s,id=floor(x),f=(fract(x)-.5)/n*6.28318*r,L=(.62-.13*J)*(.90+.10*sin(id*7.3+s*20.));float ln=sm(.0065,abs(f))*sm(0.,r-L)*smoothstep(.05,.12,r);vec3 c=mix(vec3(1.,.96,.86),vec3(1.,.84,.52),J*.3)*(.45+.60*k);o=ov(o,pt(c,ln*.80));vec2 tp=vec2(r-L,f);float um=sm(.030,length(tp*vec2(1.6,.8)));o=ov(o,pt(vec3(1.,.98,.92)*(.55+.55*k),um*.90));}o=ov(o,pt(mix(vec3(.62,.44,.16),vec3(1.,.82,.44),k*.6),sm(.075,r)));o.rgb+=vec3(1.,.86,.54)*exp(-r*r*9.)*k*.42;return o;}' +
    'vec4 lampK(float kd,vec2 q,float k,float s){return kd<.5?lamp0(q,k,s):kd<1.5?lamp1(q,k,s):kd<2.5?lamp2(q,k,s):kd<3.5?lamp3(q,k,s):kd<4.5?lamp4(q,k,s):lamp5(q,k,s);}';
  /* 光暈的顏色（每一種燈）*/
  var HAL = ['#ff9a3c', '#ffb46a', '#ffe2a8', '#ffb0c8', '#7fe6ff', '#ffe6a8'];
  W.FINLAMP = LAMP;

  /* 一大群燈：一次畫完。每一盞 {x,y,z 在哪裡, s 多大, on 第幾秒亮, go 第幾秒飛走, v 飛多快, r 亂數} */
  W.FinLamps = function (st, kd, N) {
    var me = this, e = st.e, i, P = [], X = [], I = [], a = me.a = new Float32Array(N * 16), b = me.b = new Float32Array(N * 16); me.N = N; me.kd = kd;
    for (i = 0; i < N; i++) { [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (z) { P.push(0, 0, 0); X.push(z[0], z[1]); }); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(X, 2)); g.setAttribute('aA', new T.BufferAttribute(a, 4)); g.setAttribute('aB', new T.BufferAttribute(b, 4)); g.setIndex(I); me.g = g;
    var u = me.u = { uT: { value: 0 }, uKd: kd, uH: hot(HAL[kd], 1), uFl: { value: kd === 3 || kd === 5 ? 1 : 0 } };
    var m = me.m = W.pm(W.shm({ add: 1, tr: 1, u: u, vd: 'uniform float uT,uFl;attribute vec4 aA,aB;varying vec3 vK;', v: 'float r=aB.w,on=clamp((uT-aB.x)/.9,0.,1.),up=max(0.,uT-aB.y),s=aA.w*(.55+.45*on)*smoothstep(0.,.01,on);vec3 q=aA.xyz;float w=sin(uTm*.9+r*40.)*.05;q.x+=w*(1.+up*2.2)+sin(r*51.)*up*.16;q.y+=(1.-pow(1.-on,3.)-1.)*.25+up*up*aB.z*.5/(1.+up*.30)+sin(uTm*1.1+r*30.)*.025*(1.-uFl);q.z+=cos(r*37.)*up*.12;vK=vec3(on,r,1.-smoothstep(5.0,8.5,up));wp=modelMatrix*vec4(q,1.);', v2: 'mv.xy+=(uv-.5)*s*3.2;', fd: 'uniform float uKd;uniform vec3 uH;varying vec3 vK;' + W.inv({ ex: 1, sat: 1.05, con: 1.03 }) + LAMP,
      f: 'vec2 q=(vUv-.5)*3.2;float d=length(q-vec2(0.,uKd>2.5&&uKd<3.5||uKd>4.5?.12:0.));vec4 o=vec4(0.);if(max(abs(q.x),abs(q.y))<1.02)o=lampK(uKd,q,vK.x,vK.y);o.rgb=w1I(clamp(o.rgb,0.,1.))*step(.001,o.a)+max(o.rgb-1.,0.);float h=pow(max(0.,1.-d/1.6),2.4)*.52*vK.x;o.rgb+=uH*h*(1.-o.a*.65);gl_FragColor=o*vK.z;' }));
    m.extensions.derivatives = true; m.depthWrite = false; var o = me.o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 8; o.layers.enable(LY); e.S.add(o); st.X.push(me); me.t = 0;
    me.set = function (i, q) { for (var j = 0; j < 4; j++) { var k = (i * 4 + j) * 4; a[k] = q.x; a[k + 1] = q.y; a[k + 2] = q.z; a[k + 3] = q.s; b[k] = q.on; b[k + 1] = q.go; b[k + 2] = q.v || .5; b[k + 3] = q.r === undefined ? Math.random() : q.r; } me.dy = 1; };
    me.off = function () { for (var i = 0; i < N; i++) me.set(i, { x: 0, y: -9, z: 0, s: 0, on: 1e6, go: 1e6 }); }; me.off();
    me.up = function (dt) { me.t += dt; u.uT.value = me.t; if (me.dy) { me.dy = 0; g.attributes.aA.needsUpdate = g.attributes.aB.needsUpdate = true; } };
    me.kill = function () { e.S.remove(o); g.dispose(); m.dispose(); };
  };

  /* ============================================================ 大的光：裡面是學生自己的戰士（天燈 ＝ 長方形；其他 ＝ 圓形，外面一圈那個地方的樣子）============================================================ */
  W.FinSoul = function (st, kd, who, rk) {
    var me = this, e = st.e, m, o; me.k = 0; me.p = V(); me.s = 1; me.op = 1;
    m = me.m = W.pm(W.shm({ add: 1, tr: 1, u: { t: W.finCardT('c' + who.slice(1) + '_' + rk), uKd: kd, uH: hot(HAL[kd], 1), uK: { value: 0 }, uA: { value: 0 }, uS: { value: 1 } }, vd: 'uniform float uS;', v: 'wp=modelMatrix*vec4(0.,0.,0.,1.);', v2: 'mv.xy+=(uv-.5)*uS*2.6;', fd: 'uniform sampler2D t;uniform float uKd,uK,uA;uniform vec3 uH;' + W.inv({ ex: 1, sat: 1.05, con: 1.03 }) + LAMP +
      'vec3 pic(vec2 u){vec3 c=texture2D(t,clamp(u,.004,.996)).rgb;return c*(c*(c*.305306011+.682171111)+.012522878);}',
      f: 'vec2 q=(vUv-.5)*2.6;float r=length(q),a=atan(q.y,q.x);vec4 o=vec4(0.);' +
        /* 天燈 */ 'if(uKd<.5){float y=q.y,w=mix(.56,.74,smoothstep(-.92,.55,y));w*=sqrt(max(0.,1.-pow(max(0.,(y-.62)/.40),2.8)));float d=max(abs(q.x)-w,max(-.90-y,y-1.02));float in1=sm(0.,d);vec2 u=vec2(q.x/w*.36+.5,(y+.90)/1.92*.90+.04);vec3 c=pic(u);float g=exp(-pow(length(vec2(q.x*.9,(y+.80)*.70)),2.)*2.6);vec3 pa=mix(vec3(.86,.26,.06),vec3(1.,.74,.34),g);float ed=smoothstep(.42,.98,abs(q.x)/max(w,.01));c=mix(c*1.06,pa,.16+.50*ed);c+=vec3(1.,.70,.30)*g*.34;c*=.92+.10*cos(q.x/max(w,.01)*7.8);float fr=sm(.030,abs(d+.028))+sm(.020,abs(y+.86))*in1;c=mix(c,vec3(1.,.80,.40),clamp(fr,0.,1.)*.85);o=pt(c,in1);}' +
        'else{float R=.80;' +
        /* 外面一圈 */ 'if(uKd<1.5){for(int j=0;j<2;j++){float J=float(j),n=14.,aa=mod(a+J*.2244,.448799)-.224399,E=(j==0?1.18:1.04);float e=R*.80+(E-R*.80)*pow(max(0.,cos(aa*7.)),.62);float m1=sm(0.,r-e);vec3 c=mix(vec3(1.,.82,.74),vec3(.90,.36,.50),smoothstep(.70,1.18,r))*(j==0?.86:1.);c*=.80+.24*cos(aa*7.);c=mix(c,vec3(.55,.16,.26),sm(.010,abs(r-e+.010))*.5);o=ov(o,pt(c,m1));}}' +
        'else if(uKd<2.5){for(int j=0;j<2;j++){float J=float(j),aa=mod(a+J*.19635,.392699)-.19635;float e=R+(j==0?.42:.27)*pow(max(0.,cos(aa*8.)),1.6);float m1=sm(0.,r-e);vec3 c=mix(vec3(1.,.90,.66),vec3(1.,.98,.94),smoothstep(.80,1.2,r));c*=.78+.26*abs(cos(aa*46.));c=mix(c,vec3(1.,.78,.40),sm(.006,abs(aa)*r));o=ov(o,pt(c,m1*.96));}}' +
        'else if(uKd<3.5){for(int j=0;j<2;j++){float J=float(j),aa=mod(a+J*.314159,.628318)-.314159,E=(j==0?1.24:1.08);float e=R*.86+(E-R*.86)*pow(max(0.,cos(aa*5.)),.42);float m1=sm(0.,r-e);vec3 c=mix(vec3(1.,.80,.86),vec3(.84,.34,.62),smoothstep(.72,1.24,r));if(j==1)c=mix(vec3(1.,.92,.84),vec3(1.,.62,.76),smoothstep(.74,1.08,r));c*=.80+.22*cos(aa*5.);c*=1.-.22*sm(.008,abs(aa)*r);c=mix(c,vec3(.50,.14,.36),sm(.010,abs(r-e+.010))*.45);o=ov(o,pt(c,m1));}}' +
        'else if(uKd<4.5){float w1=.03*sin(a*5.+uTm*1.6)+.02*sin(a*3.-uTm);float e=1.06+w1;float m1=sm(0.,r-e);vec3 c=mix(vec3(.50,.92,1.),vec3(.95,.72,1.),.5+.5*sin(a*2.+uTm*.6));o=ov(o,pt(c*.9,m1*(.20+.62*smoothstep(.84,1.06,r))));o.rgb+=vec3(1.)*exp(-pow(length(q-vec2(-.52,.70))*9.,2.))*.9;}' +
        'else{for(int j=0;j<2;j++){float J=float(j),n=46.-J*10.,x=(a/6.28318+.5)*n+J*.4,id=floor(x),f=(fract(x)-.5)/n*6.28318*r,L=(j==0?1.24:1.06)*(.965+.035*sin(id*7.3));float ln=sm(.006,abs(f))*sm(0.,r-L);o=ov(o,pt(vec3(1.,.96,.86),ln*.85));o=ov(o,pt(vec3(1.,.98,.92),sm(.026,length(vec2(r-L,f)*vec2(1.5,.85)))*.95));}}' +
        /* 中間的照片＋金邊 */ 'float d=r-R;vec2 u=vec2(.5,.545)+q/R*vec2(.40,.30);vec3 c=pic(u)*1.08;c+=vec3(1.,.78,.42)*.16*smoothstep(-.4,-.9,q.y/R);c+=vec3(1.,.9,.7)*.20*pow(clamp(r/R,0.,1.),8.);o=ov(o,pt(c,sm(0.,d)));o=ov(o,pt(mix(vec3(1.,.90,.62),vec3(.86,.56,.18),.5+.5*sin(a*2.+.8)),sm(.030,abs(d+.004))));}' +
        'o.rgb=w1I(clamp(o.rgb,0.,1.))*step(.001,o.a);float h=pow(max(0.,1.-r/1.30),1.5)*.34+pow(max(0.,1.-abs(r-.95)/.35),2.)*.16;o.rgb+=uH*h*(1.-o.a*.8);' +
        /* 剛開始只是一點光，慢慢打開 */ 'vec4 b=vec4(mix(uH,vec3(1.,.95,.82),exp(-r*r*14.))*(exp(-r*r*18.)*1.5+exp(-r*r*4.)*.42),0.);gl_FragColor=mix(b,o,uK)*uA;' }));
    m.extensions.derivatives = true; m.depthWrite = false; m.depthTest = false; o = me.o = new T.Mesh(new T.PlaneGeometry(1, 1), m); o.frustumCulled = false; o.renderOrder = 30; o.layers.enable(LY); e.S.add(o); st.X.push(me);
    me.up = function () { o.position.copy(me.p); m.uniforms.uK.value = me.k; m.uniforms.uA.value = me.op; m.uniforms.uS.value = me.s; o.visible = me.op > .003; }; me.op = 0; me.up(); me.kill = function () { e.S.remove(o); o.geometry.dispose(); m.dispose(); };
  };

  /* 一條往上的光（最後那一頁的長條：長度 ＝ 進步幾分）*/
  W.FinRay = function (st, kd) {
    var me = this, e = st.e, m = me.m = W.pm(W.shm({ add: 1, tr: 1, u: { uH: hot(HAL[kd], 1), uA: { value: 0 } }, v: 'wp=modelMatrix*vec4(p,1.);', fd: 'uniform vec3 uH;uniform float uA;', f: 'float x=abs(vUv.x-.5)*2.,c=exp(-x*x*70.)*1.15+exp(-x*x*9.)*.42;c*=.42+.58*vUv.y;c*=smoothstep(0.,.03,vUv.y);float n=texture2D(uN,vec2(vUv.x*.35,vUv.y*.5-uTm*.05)).r;c*=.78+.40*n;gl_FragColor=vec4(mix(uH,vec3(1.,.97,.88),exp(-x*x*70.)*.7)*c*uA,c*uA*.30);' })), o = me.o = new T.Mesh(new T.PlaneGeometry(1, 1).translate(0, .5, 0), m);
    m.depthWrite = false; m.depthTest = false; o.frustumCulled = false; o.renderOrder = 28; e.S.add(o); st.X.push(me); me.set = function (x, y0, y1, z, w, a) { o.position.set(x, y0, z); o.scale.set(w, Math.max(.001, y1 - y0), 1); m.uniforms.uA.value = a; o.visible = a > .003; }; me.set(0, 0, 0, 0, 1, 0); me.up = function () { }; me.kill = function () { e.S.remove(o); o.geometry.dispose(); m.dispose(); };
  };

  /* ============================================================ 典禮 ============================================================ */
  var KD = { moon2: 0, sanc: 1, cloud: 2, gard: 3, sea: 4, stage3: 5 };
  W.FINPRO = { pl: Object.keys(KD) };
  /* 捧著光、把光放上去 */
  var B0 = Object.assign({}, C.LG, { spine: [2, 0, 0], chest: [3, 0, 0], uchest: [2, 0, 0], neck: [9, 0, 0], head: [15, 0, 0] }), B1 = Object.assign({}, C.LG, { spine: [-3, 0, 0], chest: [-6, 0, 0], uchest: [-6, 0, 0], neck: [-12, 0, 0], head: [-20, 0, 0] });
  var HOLD = W.FINPRO.HOLD = C.hands(B0, [[.075, 1.13, .33], [1, -.75, -.05], 95], [[-.075, 1.13, .33], [-1, -.75, -.05], 95]), REL = W.FINPRO.REL = C.hands(B1, [[.21, 1.80, .30], [1, -.15, -.05], 95], [[-.21, 1.80, .30], [-1, -.15, -.05], 95]);
  var CSS = '.fi .fpP{position:absolute;left:52%;right:calc(2*var(--u));top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);display:flex;flex-direction:column;align-items:flex-start;gap:calc(1.5*var(--u));white-space:nowrap;pointer-events:none}.fi .fpP.nr{left:44%}.fi .fpP>div{opacity:0;will-change:transform}.fi .fpK{font-size:calc(5.2*var(--u));color:#ffe9a8;text-shadow:0 0 .14em #0a1230,0 .05em .2em rgba(0,0,0,.8)}.fi .fpN{display:flex;align-items:center;gap:calc(1.1*var(--u));font-size:calc(9.6*var(--u));line-height:1.1;text-shadow:0 0 .10em #0a1230,0 .05em .22em rgba(0,0,0,.85)}.fi .fpN .fno{font-size:.62em}.fi .fpU{display:flex;align-items:baseline;gap:calc(1*var(--u));font-size:calc(19*var(--u));line-height:1;font-variant-numeric:tabular-nums}.fi .fpU b{font-size:.42em}.fi .fpL{font-size:calc(5.8*var(--u));line-height:1.25;padding:calc(.7*var(--u)) calc(2*var(--u));border-radius:calc(1.6*var(--u));background:rgba(9,16,50,.72);color:#fff}' +
    '.fi .fpT{position:absolute;left:0;right:0;top:50%;-webkit-transform:translateY(-54%);transform:translateY(-54%);display:flex;flex-direction:column;align-items:center;gap:calc(2*var(--u));opacity:0;white-space:nowrap;pointer-events:none}.fi .fpT .hd{font-size:calc(15*var(--u))}.fi .fpT .kk{font-size:calc(7*var(--u))}.fi .fpT .tt,.fi .fpH .tt{animation:none}.fi .fpR{font-size:calc(4.6*var(--u));padding:calc(.7*var(--u)) calc(2.2*var(--u));border-radius:calc(3*var(--u));background:rgba(9,16,50,.70);color:#ffe9a8}' +
    '.fi .fpH{position:absolute;left:0;right:0;top:calc(2.2*var(--u));display:flex;justify-content:center;align-items:center;gap:calc(2.4*var(--u));font-size:calc(6.4*var(--u));opacity:0;white-space:nowrap}.fi .fpH .fpR{font-size:calc(3.6*var(--u))}' +
    '.fi .fpH:before{content:"";position:absolute;z-index:-1;left:0;right:0;top:calc(-6*var(--u));height:calc(22*var(--u));background:radial-gradient(ellipse 50% 60% at 50% 38%,rgba(5,10,34,.74),rgba(5,10,34,.46) 46%,rgba(5,10,34,0))}.fi .fpC{position:absolute;left:0;top:0;transform-origin:50% 0;text-align:center;padding:calc(.6*var(--u)) calc(1.2*var(--u)) calc(.7*var(--u));border-radius:calc(1.6*var(--u));background:rgba(9,16,50,.80);border:calc(.22*var(--u)) solid rgba(255,226,168,.75);font-size:calc(3.9*var(--u));line-height:1.12;white-space:nowrap;opacity:0;will-change:transform}.fi .fpC p{margin:0;display:flex;align-items:center;justify-content:center;gap:.22em}.fi .fpC .fno{font-size:.52em}.fi .fpC p.n{font-size:1.55em;color:#ffd84a;line-height:1.1;font-variant-numeric:tabular-nums;gap:.14em}.fi .fpC p.n u{text-decoration:none}.fi .fpC p.n b{font-size:.56em}' +
    '@media(orientation:portrait){.fi .fpP{left:0;right:0;top:auto;bottom:calc(16*var(--u));-webkit-transform:none;transform:none;align-items:center}}';
  /* 沒有人可以比（第一次玩這個任務）*/
  W.finPro = function (st, D, o) {
    o = o || {}; W.finCss('w1fpcss', CSS); if (W.TTcss) W.TTcss(); st.clearX(); var me = { t0: st.t }, e = st.e, sty = o.sty || { pl: W.finPick('ppl', W.FINPRO.pl) }, mu = o.mu || { c: 34, d: 64 }, rows = D.rows.slice().sort(function (a, b) { return a.rk - b.rk; }).slice(0, 5), N = rows.length, X = me.d = el(st.ui, 'ftX'), c = mu.c, res = !!o.result, kd = KD[sty.pl]; me.sty = sty; W.finCards(rows);
    X.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0'; st.place(sty.pl, 11); var q = st.q, col = HAL[kd]; st.fl.m.uniforms.uGd.value.multiplyScalar(.34); st.drK = 1.2;
    function at(s, f) { st.at(Math.max(0, s - (st.t - me.t0)), f); } function tw(s, d, f, z) { st.tw(s, d, f, z); } function pt() { return e.W < e.H; }
    /* 每一位站的地方：第 5 名左、第 4 名右、第 3 名左後、第 2 名右後、第 1 名中間 */
    var SP = [[0, 1.7], [2.9, -2.4], [-2.9, -2.4], [4.5, 1.0], [-4.5, 1.0]], A = me.A = res ? [] : rows.map(function (r, i) { var a = new W.FinAct(st, { who: r.who, rk: r.k }); a.x = SP[i][0]; a.z = SP[i][1]; a.yaw = SP[i][0] * -.05; a.h.swF = 0; a.h.fist = 0; a.nh = 1; a.noW = 1; a.go(HOLD, .001); return a; });
    var SO = me.SO = rows.map(function (r) { return new W.FinSoul(st, kd, r.who, r.k); }), RY = rows.map(function () { return new W.FinRay(st, kd); }), mx = Math.max.apply(0, rows.map(function (r) { return r.up; }).concat([1]));
    /* 燈：1 分 ＝ 1 盞（最多 60）＋全班一個人一盞 */
    var cnt = rows.map(function (r) { return clamp(Math.round(r.up), 1, 60); }), cl = clamp(D.n || 0, 0, 40), tot = cnt.reduce(function (a, b) { return a + b; }, 0) + cl, LP = me.LP = res ? null : new W.FinLamps(st, kd, Math.max(1, tot)), LI = [], base = [];
    cnt.forEach(function (n, i) { var j; base.push(LI.length); for (j = 0; j < n; j++) { var an = j * 2.39996 + i, rr = .92 + .30 * Math.sqrt(j), x = SP[i][0] + cos(an) * rr * 1.25, z = SP[i][1] + sin(an) * rr * .95; if (Math.abs(x - SP[i][0]) < .55 && z > SP[i][1]) x += (x < SP[i][0] ? -1 : 1) * .62; LI.push({ x: x, y: kd === 3 || kd === 5 ? .27 : .30, z: z, s: rnd(.24, .31), on: 1e6, go: 1e6, v: rnd(.38, .60), r: Math.random() }); } }); base.push(LI.length); for (var j9 = 0; j9 < cl; j9++) { var an9 = -PI * (.04 + .92 * (j9 + .5) / cl), r9 = 7.0 + (j9 % 3) * .7; LI.push({ x: cos(an9) * r9 * 1.15, y: .30, z: sin(an9) * r9 * .8 - .4, s: rnd(.30, .38), on: 1e6, go: 1e6, v: rnd(.38, .60), r: Math.random() }); }
    function lamp(i, on, go) { var l = LI[i]; if (on !== undefined) l.on = on; if (go !== undefined) l.go = go; if (LP) LP.set(i, l); }

    me.ready = function () { return !E3.pend() && st.placeOK() && W.finCards(rows) && A.every(function (x) { return x.ready(); }); }; var wt = 0;
    st.tick = function (dt) { if (me.on) { colUp(); return; } wt += dt; if ((wt > .1 && me.ready() && (!o.wait || o.wait())) || wt > (o.max || 14)) { SO.forEach(function (b, i) { b.p.set(i - 2, 1.6, 0); b.s = .5; b.op = 1; b.k = 1; }); RY.forEach(function (r, i) { r.set(i - 2, .2, 1.4, -.05, .34, .9); }); st.warm(); SO.forEach(function (b) { b.op = 0; b.k = 0; }); RY.forEach(function (r) { r.set(0, 0, .01, -.05, .34, 0); }); st.X.forEach(function (x) { if (x.up) x.up(.0001); }); me.on = 1; me.t0 = st.t; if (o.onStart) o.onStart(me); (res ? chart0 : full)(); } };
    st.cam({ p: [0, 1.7, 10], l: [0, 1.6, 0], f: 34, bx: q.o[0], by: q.o[1], bz: 1.0 }, { p: [0, 1.7, 9.6] }, 5, li);

    /* ===== 最後一頁：五個光升到不同的高度 ===== */
    var ORD = [0, -1, 1, -2, 2], CO = rows.map(function (r, i) { var d = el(X, 'fpC', '<p>' + RK.badge(r.k, 6) + '<span>' + W.esc(r.nm) + '</span></p><p class="n"><i class="fno">' + r.s + '</i><u>＋' + r.up + '</u><b>分</b></p>'); W.finFit(d.querySelector('p>span:last-child'), 3.25); return { d: d, a: 0 }; }), GE = null;
    function geo() { var asp = e.W / e.H, TF = Math.tan(17 * R), n = Math.max(3, N), w = pt() ? 1.72 : 2.05, D1 = Math.max(9.4, n * w * 1.03 / asp / 2 / TF), h = 2 * D1 * TF, y0 = 3.2 - h / 2, ub = W.finU(st) / e.H * h; return { D: D1, w: w, h: h, yb: y0 + ub * (N < 4 ? 31 : 26), yt: 3.2 + h / 2 - ub * 11.5, s: Math.min(.66, w / 2.6) }; }
    function slot(i) { var g = GE, L = g.yt - g.yb - g.s * 2.45; return { x: (ORD[i] - (N === 2 || N === 4 ? -.5 : 0)) * g.w, y: g.yb + g.s * 1.22 + Math.max(0, L) * rows[i].up / mx, z: 0 }; }
    function colUp() { if (!GE) return; CO.forEach(function (p, i) { if (p.a < .01) { p.d.style.opacity = 0; return; } var s = slot(i), v = e.scr(V(s.x, GE.yb, 0)), w = p.w || (p.w = p.d.offsetWidth), gp = GE.w / (GE.h * e.W / e.H) * e.W * .965, z = clamp(gp / Math.max.apply(0, CO.map(function (x) { return x.w || x.d.offsetWidth; })), .4, 1.25); p.d.style.opacity = p.a; p.d.style.transform = 'translate(' + (v.x - w / 2).toFixed(1) + 'px,' + (v.y + .8 * W.finU(st) + (1 - p.a) * 14).toFixed(1) + 'px) scale(' + z.toFixed(3) + ')'; }); }
    me.resize = function () { if (GE) { GE = geo(); CO.forEach(function (p) { p.w = 0; }); st.cam(cc(), cc(), .01); SO.forEach(function (b, i) { var s = slot(i); b.p.set(s.x, s.y, 0); b.s = GE.s; RY[i].set(s.x, GE.yb, s.y - GE.s * .4, -.05, .34, .9); }); } };
    function cc() { return { p: [0, 2.7, GE.D], l: [0, 3.2, 0], f: 34, bx: q.o[0], by: Math.max(.24, q.o[1] - .13), bz: (q.z || 1.04) + .02, bl: .0016 }; }
    function head() { var h = el(X, 'fpH', '<div class="hd wt">' + (D.kick || '') + '</div><div class="hd gd">進步之星</div><div class="fpR">跟自己以前比</div>'); tw(0, .8, function (k) { h.style.opacity = k; }, eo); }
    function fin() { me.end = 1; head(); if (o.onEnd) o.onEnd(me); }
    function chart(s) { SO.forEach(function (b, i) { var t = slot(i), p0 = b.p.clone(), s0 = b.s, d = s + i * .12; tw(d, 1.5, function (k) { b.p.set(lerp(p0.x, t.x, k), lerp(p0.y, t.y, k), lerp(p0.z, 0, k)); b.s = lerp(s0, GE.s, k); b.op = Math.max(b.op, k); b.k = Math.max(b.k, k); }, so); tw(d + .5, 1.4, function (k) { RY[i].set(b.p.x, GE.yb, lerp(GE.yb, b.p.y - GE.s * .4, k), -.05, .34, .9 * k); }, so); tw(d + 1.2, .7, function (k) { CO[i].a = k; }, eo); }); st.at(s + 2.5, fin); }
    function chart0() { GE = geo(); st.dk = 1; st.dim(0, 0, 1.0); st.cam(Object.assign(cc(), { p: [0, 1.9, GE.D + 1.2], l: [0, 2.7, 0] }), cc(), 2.6, so); SO.forEach(function (b, i) { var t = slot(i); b.p.set(t.x, GE.yb - 1.4, 0); b.s = GE.s * .6; b.k = 1; b.op = 0; }); chart(.3); }

    /* 右邊（直放 ＝ 下面）的名字和分數：放不下 ➜ 整塊一起縮小 */
    function fitP(P) { P.classList.toggle('nr', !pt() && e.W / e.H < 1.5); var K = P.children, u = P.querySelector('.fpU span'), t = u.textContent, w = 0, av, z; u.textContent = '＋88'; [].forEach.call(K, function (d) { w = Math.max(w, d.scrollWidth); }); u.textContent = t; av = pt() ? e.W - 6 * W.finU(st) : e.W - P.offsetLeft - 3 * W.finU(st); z = Math.min(1, av / w); P.style.transformOrigin = P.style.webkitTransformOrigin = pt() ? '50% 100%' : '0 50%'; P.style.transform = P.style.webkitTransform = (pt() ? '' : 'translateY(-50%) ') + 'scale(' + z.toFixed(3) + ')'; }
    /* ===== 一位一位 ===== */
    function full() {
      var t1 = c - 4.3, iv = N > 1 ? clamp((t1 - 3.0) / (N - 1), 3.5, 4.5) : 0, s0 = t1 - iv * (N - 1), i;
      st.dk = 1; st.dim(0, 0, 1.6); st.cam({ p: [1.6, 1.25, 11.6], l: [0, 1.75, 0], f: 34, bx: q.o[0] + .03, by: q.o[1], bz: 1.0 }, { p: [0, 1.7, 9.2], l: [0, 1.6, 0], bx: q.o[0] }, s0 + .3, so);
      var ti = el(X, 'fpT', '<div class="kk hd wt">' + (D.kick || '') + '</div><div class="hd gd">進步之星</div>' + W.TT('MOST IMPROVED', { c: 'white', h: 5.6 }) + '<div class="fpR">跟自己以前比，進步最多的 ' + N + ' 位</div>'); at(.3, function () { tw(0, .7, function (k) { ti.style.opacity = k; }, eo); if (o.say) o.say('fi_imp'); }); at(Math.max(1.3, s0 - .6), function () { tw(0, .45, function (k) { ti.style.opacity = 1 - k; }); });
      for (i = N - 1; i >= 0; i--) one(i, s0 + (N - 1 - i) * iv, i ? iv : 4.3); at(c, climax); me.s0 = s0; me.iv = iv; me.c = c;
    }
    function one(i, t, d) {
      var r = rows[i], a = A[i], x = SP[i][0], z = SP[i][1], b = SO[i], m = pt() ? 1.5 : e.W / e.H < 1.5 ? 1.14 : 1, sg = x < 0 ? -1 : 1, P = null, ox = q.o[0] + x * .012;
      at(t - .38, function () { st.dim(1, 0, .36); }); at(t, function () {
        A.forEach(function (y, j) { y.on = j === i ? 1 : 0; }); st.sh = pt() ? 0 : .205; st.sv = pt() ? .20 : 0; st.dim(0, 0, .75);
        st.cam({ p: [x + .75, 1.36, z + 3.3 * m], l: [x, 1.24, z], f: 34, bx: ox + .02, by: q.o[1] + .02, bz: (q.z || 1.04) + .10, bl: .0022 }, { p: [x + .15, 1.55, z + 5.7 * m], l: [x, 1.16, z], bx: ox, bz: (q.z || 1.04) + .04, bl: .0010 }, 3.6, so);
        a.h.air = 0; a.go(HOLD, .001); b.k = 0; b.op = 0; b.s = .34; var h0 = V(x, 1.20, z + .40), f0 = V(x + 1.9, 2.5, z + 2.3);
        /* 一點光慢慢飄進他的手心 */
        tw(.10, 1.0, function (k) { b.op = Math.min(1, k * 2.2); b.p.set(lerp(f0.x, h0.x, k), lerp(f0.y, h0.y, k) + sin(k * PI) * .22, lerp(f0.z, h0.z, k)); b.s = lerp(.50, .34, k); }, so);
        P = el(X, 'fpP', '<div class="fpK hd">第 ' + r.rk + ' 名</div><div class="fpN">' + RK.badge(r.k, 11) + '<i class="fno">' + r.s + '</i><span>' + W.esc(r.nm) + '</span></div><div class="fpU hd gd"><span>＋0</span><b>分</b></div>' + (r.ln ? '<div class="fpL">' + W.esc(r.ln) + '</div>' : '')); var K = P.children, nm = K[1].querySelector('span:last-child'); W.finFit(nm, 3.3); fitP(P);
        function show(y, s) { tw(s, .55, function (k) { y.style.opacity = k; y.style.transform = 'translateX(' + ((1 - k) * 26).toFixed(1) + 'px)'; }, eo); } show(K[0], .45); show(K[1], .52); show(K[2], .9); if (K[3]) show(K[3], 1.9);
        /* 1 分 ＝ 1 盞燈：數字和燈一起跑 */
        var n = cnt[i], j, sp = 1.05, st1 = 1.0; for (j = 0; j < n; j++) lamp(base[i] + j, LP.t + st1 + sp * Math.pow((j + .5) / n, .85)); tw(st1, sp, function (k) { K[2].firstChild.textContent = '＋' + Math.round(r.up * k); b.s = lerp(.34, .46, k); }, li); st.at(st1 + sp, function () { st.wave(col, 1.8); st.glow(x, 1.25, z + .45, 14, col, 1.0, .22, 1.4); });
      });
      /* 把光放上天空 */
      var tr = t + (i ? d - 1.5 : d); at(tr - .55, function () { if (!i) st.cam(st.now(), { p: [x + .1, 1.45, z + 6.7 * m], l: [x, 1.80, z], by: q.o[1] - .03 }, 2.4, so); a.go(REL, .75); if (a.rk > 2) a.wings(1, 1.3); }); at(tr - .1, function () { var p0 = b.p.clone(); tw(0, 1.1, function (k) { b.p.set(lerp(p0.x, x, k), lerp(p0.y, i ? 2.50 : 2.74, k), lerp(p0.z, z + .10, k)); b.k = io((k - .15) / .7); b.s = lerp(.46, i ? .56 : .70, k); }, so); st.glow(x, 1.9, z + .35, 26, col, 1.6, .26, 1.8); st.wave(col, 2.2);
        if (i) { tw(1.15, .85, function (k) { b.p.y = 2.50 + 3.6 * k * k; }, li); st.cam(st.now(), { p: [x + .05, 1.50, z + 6.1 * m], l: [x, 1.56, z], by: q.o[1] - .03 }, 1.7, so); } });
      at(t + d - .36, function () { var y = P; if (i) tw(0, .34, function (k) { y.style.opacity = 1 - k; }); }); at(t + d, function () { if (i && P.parentNode) P.parentNode.removeChild(P); if (i) { b.op = 0; } }); if (!i) me.p1 = function () { var y = P; tw(0, .6, function (k) { y.style.opacity = 1 - k; }); st.at(.7, function () { if (y.parentNode) y.parentNode.removeChild(y); }); };
    }
    /* 第 1 名把光放上去的那一刻：全部的燈一起升起來 */
    function climax() {
      var i, T0 = LP.t, x = SP[0][0], z = SP[0][1], m = pt() ? 1.5 : e.W / e.H < 1.5 ? 1.14 : 1; for (i = 0; i < base[N]; i++) lamp(i, undefined, T0 + rnd(.1, 1.5) + Math.abs(LI[i].x) * .10); for (i = base[N]; i < LI.length; i++) lamp(i, T0 + .15 + (i % 7) * .10, T0 + 1.0 + rnd(0, 1.6)); st.wave(col, 3.0); for (i = 0; i < 3; i++) st.at(.5 + i * .8, function () { st.glow(x + rnd(-2, 2), .8, z + rnd(-1, 1), 30, col, 2.0, .24, 2.6); });
      st.at(.8, function () { st.cam(st.now(), { p: [x, 1.35, z + 8.1 * m], l: [x, 2.30, z], bx: q.o[0], by: q.o[1] - .07, bz: (q.z || 1.04) }, 2.9, so); });
      st.at(3.4, function () { me.p1(); var a = st.sh, b = st.sv; tw(0, 1.4, function (k) { st.sh = lerp(a, 0, k); st.sv = lerp(b, 0, k); }, so); });
      st.at(3.8, function () { GE = geo(); st.cam(st.now(), cc(), 2.3, so); SO.forEach(function (b, i) { if (!i) return; var t = slot(i); b.p.set(t.x, t.y + 3.0, -.2); b.s = GE.s * .8; b.k = 1; b.op = 0; }); st.at(1.5, function () { A[0].on = 0; }); chart(.5); });
    }
    return me;
  };
  W._finp = { io: io, so: so, eo: eo, li: li, hot: hot, HAL: HAL };
})();
