/* reading/_card_rt.js — 🎤 朗讀 一句 的「秒懂 分析 卡」（瀏覽器 程式；學生 平板 reading/ 和 老師看板 score/_teacher.js 用 同 一份，由 reading/_card.js 帶 進去）
 * 2026-12-17 第一百二十四次。細節 字串（≤ 60 字，放 在 成績 的「題組名稱」和 q[6]）：
 *   ^ PP II E R V A B rrrrrrrrrrrrrrrr ssssssssssssssss wwww…
 *   PP 發音、II 語調（36 進位 兩 碼 0～100）｜E 句尾：標準 的 方向（0 往下 1 平 2 往上）＋3 ＝ 學生 有 做到｜R 長度 比（學生÷標準 ✕10，36 進位，_ ＝ 不 知道）
 *   V 音量 0～9｜A 學生 中間 停 幾 次、B 標準 停 幾 次（_ ＝ 不 知道）｜r ＝ 標準 的 音高 16 點、s ＝ 學生 的 音高 16 點（0～9，_ ＝ 沒有 聲音）
 *   w ＝ 每 個 字 一 碼（0～9：愈 大 離 標準 愈 遠；≧ 7 ＝ 要 再 練；- ＝ 不 知道）*/
var RDK=(function(){
  var B='0123456789abcdefghijklmnopqrstuvwxyz',NP=16;
  function p2(v){v=Math.max(0,Math.min(100,Math.round(+v||0)));return B.charAt(Math.floor(v/36))+B.charAt(v%36)}
  function u2(s){var a=B.indexOf(s.charAt(0)),b=B.indexOf(s.charAt(1));return a<0||b<0?0:Math.min(100,a*36+b)}
  function d1(v,mx){return v==null||isNaN(v)?'_':B.charAt(Math.max(0,Math.min(mx,Math.round(v))))}
  function n1(c,z){var i=B.indexOf(c);return i<0?z:i}
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function toks(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean)}
  function wsplit(en){return String(en).split(' ').map(function(t){return {w:t.replace(/\*/g,''),st:/\*/.test(t)}})}
  function down(a){var o=[],i,j;for(i=0;i<NP;i++){var s=0,n=0,x0=Math.floor(i*a.length/NP),x1=Math.max(x0+1,Math.floor((i+1)*a.length/NP));for(j=x0;j<x1&&j<a.length;j++)if(a[j]!=null){s+=a[j];n++}o.push(n?s/n:null)}return o}
  /* 一段 錄音 中間 停 了 幾 次（沒有 聲音 ≧ 0.25 秒；F ＝ REC.feat 的 音高，一格 0.01 秒）*/
  function gaps(F){if(!F||!F.length)return null;var a=0,b=F.length-1,g=0,z=0,i;while(a<b&&!F[a])a++;while(b>a&&!F[b])b--;for(i=a;i<=b;i++){if(!F[i])z++;else{if(z>=25)g++;z=0}}return g}
  /* o ＝ REC.score 的 結果；x ＝ {gm,gr} 學生／標準 中間 停 幾 次 */
  function enc(o,en,x){x=x||{};var r=[],s=[],i,lo=1e9,hi=-1e9;if(o.cv){r=down(o.cv.r||[]);s=down(o.cv.s||[])}
    r.concat(s).forEach(function(v){if(v!=null){if(v<lo)lo=v;if(v>hi)hi=v}});var q=function(v){return v==null?'_':String(Math.max(0,Math.min(9,Math.round((v-lo)/Math.max(.5,hi-lo)*9))))};
    var R='',S='';for(i=0;i<NP;i++){R+=q(r[i]==null?null:r[i]);S+=q(s[i]==null?null:s[i])}
    var W=o.words||[],m=0;W.forEach(function(w){m+=w.c||0});m=m/Math.max(1,W.length)||1;var ti=0,ws='';
    wsplit(en).forEach(function(t){var n=toks(t.w).length,L=null,j;for(j=0;j<n;j++){var w=W[ti+j];if(!w)continue;var l=Math.max(0,Math.min(9,Math.round(((w.c||0)/m-.5)*10)));l=w.weak?Math.max(7,l):Math.min(6,l);if(L==null||l>L)L=l}ti+=n;ws+=L==null?'-':String(L)});
    return '^'+p2(o.pron)+p2(o.inton)+String((o.end===-1?0:o.end===1?2:1)+(o.endOk?3:0))+d1(o.rate==null?null:o.rate*10,35)+d1((o.vol||0)*30,9)+d1(x.gm,9)+d1(x.gr,9)+R+S+ws}
  function dec(str){str=String(str||'');if(str.charAt(0)!=='^'||str.length<9+NP*2)return null;var e=n1(str.charAt(5),1),pt=function(a){return a.split('').map(function(c){return c==='_'?null:+c})};
    return {pron:u2(str.slice(1,3)),inton:u2(str.slice(3,5)),end:e%3-1,endOk:e>=3,rate:str.charAt(6)==='_'?null:n1(str.charAt(6),10)/10,vol:n1(str.charAt(7),5),gm:str.charAt(8)==='_'?null:n1(str.charAt(8),0),gr:str.charAt(9)==='_'?null:n1(str.charAt(9),0),
      r:pt(str.slice(10,10+NP)),s:pt(str.slice(10+NP,10+NP*2)),w:str.slice(10+NP*2).split('').map(function(c){return c==='-'?null:+c})}}
  function wcls(l){return l==null?'u':l>=7?'r':l>=6?'y':'g'}
  function corr(a,b){var x=[],y=[],i;for(i=0;i<a.length;i++)if(a[i]!=null&&b[i]!=null){x.push(a[i]);y.push(b[i])}if(x.length<5)return null;var mx=0,my=0,n=x.length;for(i=0;i<n;i++){mx+=x[i]/n;my+=y[i]/n}var sxy=0,sx=0,sy=0;for(i=0;i<n;i++){sxy+=(x[i]-mx)*(y[i]-my);sx+=(x[i]-mx)*(x[i]-mx);sy+=(y[i]-my)*(y[i]-my)}return sx&&sy?sxy/Math.sqrt(sx*sy):0}
  function rng(a){var lo=99,hi=-99;a.forEach(function(v){if(v!=null){if(v<lo)lo=v;if(v>hi)hi=v}});return hi<lo?null:hi-lo}
  /* 質性：照 真的 數據 寫 的 白話（發音／語調 各 ✅ 最多 2、🎯 最多 2）*/
  function qual(en,d){var W=wsplit(en),P={ok:[],go:[]},I={ok:[],go:[]},weak=[],tail=[],i;
    for(i=0;i<W.length;i++)if(d.w[i]!=null&&d.w[i]>=7){var c=W[i].w.replace(/^[^A-Za-z]+|[^A-Za-z’']+$/g,'');if(/(n’t|ed)$/.test(c))tail.push(c);else weak.push(c)}
    if(tail.length)P.go.push('「'+esc(tail[0])+'」字尾 的 '+(/n’t$/.test(tail[0])?'t':'ed')+' 要 輕輕 唸 出來');
    if(weak.length)P.go.push(weak.slice(0,3).map(function(w){return '「'+esc(w)+'」'}).join('')+' 再 聽 一次、唸 清楚');
    if(d.rate!=null&&d.rate<.72)P.go.push('唸 太 快 了，慢 一點');else if(d.rate!=null&&d.rate>1.7)P.go.push('唸 得 有點 慢，可以 再 順 一點');
    if(d.vol<1)P.go.push('聲音 太 小：靠近 平板、大聲 一點');
    if(!P.go.length&&d.pron<75)P.go.push('再 聽 一次 標準 的 唸法，跟著 唸');
    if(!weak.length&&!tail.length&&d.pron>=80)P.ok.push('每 個 字 都 唸 得 很 清楚');else if(d.pron>=80)P.ok.push('大部分 的 字 都 很 清楚');
    if(d.rate!=null&&d.rate>=.8&&d.rate<=1.35)P.ok.push('速度 剛剛好');if(d.vol>=3)P.ok.push('聲音 夠 大');
    var c2=corr(d.r,d.s),rr=rng(d.r),rs=rng(d.s),comma=/,/.test(en);
    if(d.endOk)I.ok.push(d.end===-1?'句尾 有 往下 收 ↘':d.end===1?'句尾 有 往上 揚 ↗':'句尾 收 得 很 穩');
    else I.go.push(d.end===1?'句尾 要 往上 揚 ↗':'句尾 要 往下 收 ↘（現在 沒有 往下）');
    if(d.gr!=null&&d.gm!=null&&d.gr>0){if(d.gm>=d.gr)I.ok.push((comma?'逗號 ｜':'句點 ‖')+' 的 地方 有 停');else I.go.push((comma?'逗號 ｜':'句點 ‖')+' 後面 沒有 停，要 停 一下')}
    if(rr!=null&&rs!=null&&rr>=3&&rs<rr*.5)I.go.push('聲音 太 平：橘色 的 重音 字 唸 高 一點、重 一點');
    else if(c2!=null&&c2<.2&&d.inton<80)I.go.push('高低 起伏 跟 標準 不 太 一樣：再 聽 一次，學 它 的 高低');
    else if(c2!=null&&c2>=.5)I.ok.push('高低 起伏 跟 標準 很 像');
    if(!I.ok.length&&!I.go.length)I.ok.push('語調 大致 正確');
    [P,I].forEach(function(x){x.ok=x.ok.slice(0,2);x.go=x.go.slice(0,2)});return {p:P,i:I}}
  function path(a){var d='',pen=0,i;for(i=0;i<a.length;i++){if(a[i]==null){pen=0;continue}d+=(pen?'L':'M')+(12+i*(296/(NP-1))).toFixed(0)+' '+(92-a[i]*8.6).toFixed(0)+' ';pen=1}return d}
  function shortT(t){var d=new Date(+t+288e5);return (d.getUTCMonth()+1)+'/'+d.getUTCDate()+' '+('0'+d.getUTCHours()).slice(-2)+':'+('0'+d.getUTCMinutes()).slice(-2)}
  function sc(v){return v>=80?'#39D98A':v>=70?'#FFD54A':'#FF8A8A'}
  function when(t){var d=new Date(+t+288e5);return (d.getUTCMonth()+1)+' 月 '+d.getUTCDate()+' 號 '+('0'+d.getUTCHours()).slice(-2)+':'+('0'+d.getUTCMinutes()).slice(-2)}
  /* 分析 卡。o ＝ {tot 總分, t 時間, nw 不 放 每 個 字 的 格子（學生 平板 的 句子 自己 會 上色）} */
  function card(en,d,o){o=o||{};var h='<div class="rdk">'+(o.t||o.note?'<div class="rdk-t">'+(o.t?'🕒 '+when(o.t):'')+(o.note?'　'+o.note:'')+'</div>':'');
    if(!d)return h+'<div class="rdk-top"><div class="rdk-tot" style="color:'+sc(o.tot)+'"><b>'+o.tot+'</b><small>分</small></div><p class="rdk-old">ℹ 這 一次 是 舊 的 紀錄，只有 總分，沒有 發音、語調 的 細節。</p></div></div>';
    var bar=function(ic,nm,v){return '<div class="rdk-b"><span>'+ic+' '+nm+'</span><i><em style="width:'+v+'%;background:'+sc(v)+'"></em></i><b style="color:'+sc(v)+'">'+v+'</b></div>'},has=d.r.concat(d.s).some(function(v){return v!=null});
    h+='<div class="rdk-top"><div class="rdk-tot" style="color:'+sc(o.tot)+'"><b>'+o.tot+'</b><small>⭐ 總分</small></div><div class="rdk-bs">'+bar('🗣','發音',d.pron)+bar('🎵','語調',d.inton)+'</div>'+
      '<div class="rdk-pc"><div class="rdk-pl"><span>🎵 聲音 的 高低</span><span><i class="a"></i>標準</span><span><i class="b"></i>我</span></div>'+(has?'<svg viewBox="0 0 320 100" preserveAspectRatio="none"><path d="'+path(d.r)+'" fill="none" stroke="#7CC6FF" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round" stroke-linejoin="round"/><path class="rdk-me" d="'+path(d.s)+'" fill="none" stroke="#FFD54A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<p class="rdk-old">（這 一次 沒有 量 到 音高）</p>')+'</div></div>';
    if(!o.nw){var W=wsplit(en);h+='<div class="rdk-w">'+W.map(function(x,i){return '<span class="'+wcls(d.w[i])+'">'+esc(x.w)+'</span>'}).join('')+'</div><div class="rdk-lg"><i class="g"></i>接近 標準　<i class="y"></i>還 可以　<i class="r"></i>要 再 練</div>'}
    var Q=qual(en,d),colH=function(t,x){return '<div><h4>'+t+'</h4>'+x.ok.map(function(s){return '<p class="ok">✅ '+s+'</p>'}).join('')+x.go.map(function(s){return '<p class="go">🎯 '+s+'</p>'}).join('')+'</div>'};
    return h+'<div class="rdk-q">'+colH('🗣 發音',Q.p)+colH('🎵 語調',Q.i)+'</div></div>'}
  return {enc:enc,dec:dec,card:card,qual:qual,gaps:gaps,wcls:wcls,when:when,shortT:shortT,sc:sc,wsplit:wsplit};
})();
