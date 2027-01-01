/* g3mid/f2bank.js — 2026-12-22 第一百四十五次：期末〔新版〕題庫（解開 以後 的 B）➜ 大螢幕 錯題 分析、老師看板、老師 專用 頁 看得懂 的 格式。
   這個 檔 沒有 題目（題目 在 加密 的 fin2enc.js）。只寫 ES5。F2BK(B, 路徑) ➜ {qs:[{q 題目, o 選項（第 1 個 ＝ 正確）, h 為什麼, ae 英文, ag 逐字 中文, az 整句 中文, au 語音（好幾 句 ＝ 用 | 隔開）, gid, gn 哪 一關}]} */
var F2NM={x25:'主題 ① 1～3',n25:'主題 ② 1～4',g25:'主題 ③ 1～6',x50:'主題 ④ 1～8',n50:'主題 ⑤ 5～8',g50:''};
var F2SN={A:['na','🔤 聽 字 ➜ 第一個 字母'],B:['gs','👂 開頭 的 音'],C:['nc','🖼 聽 句子 ➜ 選 圖'],D:['nd','🔢 聽 4 句 ➜ 排 順序'],E:['ne','💬 對話 填空'],F:['nf','✏️ 看 圖 拼字'],G:['ng','📖 讀 短文'],H:['nh','📋 看 表格']};
/* 四年級（題庫 fin2enc4.js；B.gr ＝ 4）*/
var F2NM4={x25:'主題 ① 1～3',n25:'主題 ② 1～5',g25:'主題 ③ 1～6',x50:'主題 ④ 1～8',n50:'主題 ⑤ 6～8',g50:''};
var F2SN4={A:['n3','🔤 聽 3 個 字 ➜ 排 順序'],B:['nw','👀 看 字＋聽 字'],C:['nc','🖼 聽 句子 ➜ 選 圖'],D:['nd','🔢 聽 4 個 詞 ➜ 排 順序'],E:['nx','✍️ 聽 字 ➜ 寫 第一個 字母'],F:['ny','✏️ 看 圖 ➜ 拼 兩個 字'],G:['ne','💬 對話 3 選 1'],H:['nr','📖 讀 短文 ➜ 選 圖']};
function f2nm(set){return (/^g4gm_g4f/.test(String(set))?F2NM4:F2NM)[F2SET(set)]||''}
var F2PZ={tall:'高的',short:'矮的',strong:'強壯的',thin:'瘦的',tired:'疲累的',angry:'生氣的',happy:'快樂的',sad:'難過的'};
function F2BK4(B,base){var AU=B.AU||{},W=B.W||{},E=B.ERR||{},RM={bed:'臥室',bath:'浴室',kit:'廚房',din:'飯廳',liv:'客廳'},PT={dog:'狗',cat:'貓',bird:'鳥',fish:'魚',rabbit:'兔子',turtle:'烏龜',pig:'豬'},CZ={orange:'橘色',black:'黑色',white:'白色',brown:'棕色',blue:'藍色',yellow:'黃色',red:'紅色',green:'綠色',gray:'灰色'};
  function ap(s){return String(s).replace(/'/g,'’')}
  function au(v,t){var k=String(t).replace(/[’]/g,"'").replace(/\s+/g,' ').trim().toLowerCase(),c=AU[(v==='m'?'m:':'')+k]||AU['m:'+k]||AU[k];return c?base+'audio/f4/'+c[0]:''}
  function pic(k){var m=String(k).split('_');return m[0]==='r'?RM[m[1]]:m[0]==='t'?RM[m[1]]+'（一家人）':m[0]==='hh'?PT[m[1]]+'＋'+PT[m[2]]:m[0]==='c'?CZ[m[2]]+'的 '+PT[m[1]]:PT[m[1]]||k}
  return {name:'🏁 四年級 期末〔新版〕',qs:B.Q.map(function(q){var s=q.sec,o=(q.o||[]).map(ap),t='',az=q.zh||'',en=ap(q.en||''),nc=0,u=(q.sl||[]).map(function(x){return au(x[0],x[1])}).filter(Boolean).join('|');
    if(s==='A'){t='🔊 聽 3 個 字 ➜ 排 順序：'+q.ln.map(function(l){return l.t}).join(' ➜ ');o=['✅ 順序 全對','❌ 順序 錯 了'];nc=1}
    else if(s==='B'){t='👀 看到 '+q.w+'、🔊 聽到 '+q.a+' ➜ 一樣 嗎？';o=q.o.map(function(x){return x==='same'?'⭕ 一樣':'❌ 不一樣'});en=q.same?q.w:q.w+' / '+q.a}
    else if(s==='C'){t='🔊 聽 句子 ➜ 選 圖：'+en;o=q.o.map(pic)}
    else if(s==='D'){t='🔊 聽 4 個 詞 ➜ 排 圖 的 順序：'+q.ln.map(function(l){return l.say[0][1]}).join(' ➜ ');o=['✅ 順序 全對','❌ 順序 錯 了'];nc=1}
    else if(s==='E'){t='✍️ 聽 '+q.w+' ➜ 寫 第一個 字母（小寫）';o=[q.want,'❌ 寫錯 了'];nc=1}
    else if(s==='F'){t='✏️ 看 圖 拼 兩個 字：'+q.bz.join('、');o=[q.bl.join('、'),'❌ 拼錯 了'];nc=1}
    else if(s==='G')t='💬 '+q.ln.map(function(l){return (l[0]?l[0]+'：':'')+ap(l[1])}).join('　');
    else if(s==='H'){t='📖 讀 短文 ➜ 選 圖：'+en+'　'+ap(q.q);o=q.o.map(pic);nc=1}
    return {k:'g',kn:'🏁 期末〔新版〕',q:t,o:o,h:q.tip||(q.e||[]).map(function(e){return E[e]||''}).filter(function(x,i,A){return x&&A.indexOf(x)===i}).join('；'),ae:en,ag:q.ag||[],az:az,au:u,gid:F2SN4[s][0],gn:F2SN4[s][1],sec:s,fam:q.fam,nc:nc}})}}
/* 2027-01-02：🎮 3D 闖關 25 題（B.x；題庫 fin2x3.js、fin2x4.js；代號 g50）。一題的逐字中文（ag）、圖的中文名字（PL）都在加密的題庫裡 */
var F2SNX={A:['na','🏎️ 極速光門'],B:['gs','⚔️ 劍氣斬'],C:['nc','🏀 空中灌籃'],D:['nd','🐉 神龍出擊'],E:['ne','🏹 光之弓'],F:['nf','💎 水晶連字'],G:['ng','🔆 神殿光束'],H:['nh','🗝️ 寶藏密室']};
/* 2027-01-02：x5 ＝ 大螢幕的全班錯題分析畫圖、並排用的東西（live/_wa98.js wx5…）*/
function F2BKX(B,base){var AU=B.AU||{},E=B.ERR||{},P=B.P||[],PL=B.PL||{},W=B.W||{},ART=Object.assign({},(typeof window!=='undefined'&&window.F2ART)||{},B.ART||{}),ADJ=/^(tall|short|strong|thin|tired|angry|happy|sad|hungry)[BG]?$/,dir=B.gr===4?'audio/f4/':'audio/f2/';
  function ap(s){return String(s).replace(/'/g,'’')}
  function au(v,t){var k=String(t).replace(/[’]/g,"'").replace(/\s+/g,' ').trim().toLowerCase(),c=AU[(v==='m'||v==='M1'?'m:':'')+k]||AU['m:'+k]||AU[k];return c?base+dir+c[0]:''}
  function say(L){return (L||[]).map(function(x){return ap(x[1])}).join(' ')}
  function wd(w){var a=W[w]||['',''];return [w,a[0],a[1],au('m',w)]}
  function gz(w){return (B.PH&&B.PH[w])||(B.GL&&B.GL[w])||(W[w]||[''])[0]||''}   /* 選項的中文（四年級謎語：房間、動物）*/
  /* 四年級：N ＝ 第幾個字是哪一個、T ＝ 哪一個聲音唸這個字、A ＝ 開頭是哪一個字母、E ＝ 對話選答案、R ＝ 線索猜答案；C D F 跟三年級一樣 */
  function x5(q,s){var x={t:s};if(B.gr===4&&/[ABEGH]/.test(s)){x.t={A:'N',B:'T',E:'A',G:'E',H:'R'}[s];if(s==='A'||s==='B'){x.w=q.w.map(wd);x.k=s==='A'?q.n:q.x1;x.ow=q.o.map(wd);x.g=q.t||''}else if(s==='E')x.w=q.w.map(wd);else if(s==='H')x.oz=q.o.map(gz)}
    else if(s==='A'||s==='B')x.w=q.w.map(wd);
    else if(s==='C'){x.im=q.o.map(function(k){return ART[k]||''});x.nm=q.o.map(function(k){return PL[k]||''});if(q.o.every(function(k){return ADJ.test(k)}))x.e3=q.o.map(function(k){var w=ADJ.exec(k)[1];return [w,(W[w]||[''])[0]]})}
    else if(s==='D')x.ln=q.ln.map(function(l){return [ART[l.k]||'',say(l.say),l.z]});
    else if(s==='F'){x.im=ART[q.k]||'';x.zw=q.zw||''}
    return x}
  return {name:'🎮 3D 闖關 25 題',qs:B.Q.map(function(q){var s=q.sec,o=(q.o||[]).map(ap),t='',u=(q.sl||[]).map(function(x){return x[2]?base+x[2]:au(x[0],x[1])}).filter(Boolean).join('|'),nc=0;
    if(B.gr===4&&s==='A')t='🔊 聽 3 個字 ➜ 第 '+(q.n+1)+' 個字是哪一個？';
    else if(B.gr===4&&s==='B')t='🔊 聽 3 個字 ➜ 哪一個是 '+q.t+'？';
    else if(B.gr===4&&s==='E')t='🔊 聽 3 個字 ➜ 開頭是哪一個字母？';
    else if(B.gr===4&&s==='G')t='💬 '+q.ln.map(function(l){return (l[0]?l[0]+'：':'')+ap(l[1])}).join('　');
    else if(B.gr===4&&s==='H')t='🔎 讀線索 ➜ '+ap(q.q);
    else if(s==='A')t='🔊 聽 3 個字 ➜ 開頭是哪一個字母？';
    else if(s==='B')t='🔊 聽 3 個字 ➜ 哪一個開頭不一樣？';
    else if(s==='C'){t='🔊 聽對話 ➜ 選圖：'+ap(q.en||'');o=q.o.map(function(k){return PL[k]||k})}
    else if(s==='D'){t='🔊 聽 4 句 ➜ 排圖的順序：'+q.ln.map(function(l){return say(l.say)}).join(' ➜ ');o=['✅ 順序全對','❌ 順序錯了'];nc=1}
    else if(s==='E')t='💬 '+q.ln.map(function(l){return (l[0]?l[0]+'：':'')+ap(l[1])}).join('　');
    else if(s==='F'){t='✏️ 看圖拼字：'+(q.zw||'')+(q.cl?'　'+ap(q.cl):'');o=[q.w,'❌ 拼錯了'];nc=1}
    else if(s==='G')t='📖 短文「'+(P[q.p]?ap(P[q.p].t):'')+'」：'+ap(q.q);
    else if(s==='H')t='🪪 看人物卡：'+ap(q.q);
    return {k:'g',kn:'🎮 3D 闖關 25 題',q:t,o:o,h:(q.e||[]).map(function(e){return E[e]||''}).filter(function(x,i,A){return x&&A.indexOf(x)===i}).join('；'),ae:ap(q.en||''),ag:q.ag||[],az:q.zh||'',au:u,gid:F2SNX[s][0],gn:F2SNX[s][1],sec:s,fam:q.fam,nc:nc,x5:x5(q,s)}})}}
function F2BK(B,base){if(B.x)return F2BKX(B,base);if(B.gr===4)return F2BK4(B,base);var AU=B.AU||{},W=B.W||{},E=B.ERR||{},P=B.P||[];
  function ap(s){return String(s).replace(/'/g,'’')}
  function au(v,t){var k=String(t).replace(/[’]/g,"'").replace(/\s+/g,' ').trim().toLowerCase(),c=AU[(v==='m'?'m:':'')+k]||AU['m:'+k]||AU[k];return c?base+'audio/f2/'+c[0]:''}
  function pic(k){var m=/^([a-z]+)([BG])$/.exec(k);return m&&F2PZ[m[1]]?F2PZ[m[1]]+' '+(m[2]==='B'?'男生':'女生')+' 的 圖':k}
  return {name:'🏁 三年級 期末〔新版〕',qs:B.Q.map(function(q){var s=q.sec,o=(q.o||[]).map(ap),t='',en=ap(q.en||''),az=q.zh||'',u=(q.sl||[]).map(function(x){return x[2]?base+x[2]:au(x[0],x[1])}).filter(Boolean).join('|');
    if(s==='A'){t='🔊 聽 '+q.w+' ➜ 第一個 字母 是？';en=q.w;az=(W[q.w]||[''])[0]}
    else if(s==='B'){t='🔊 聽 '+q.a+'、'+q.b+' ➜ 開頭 的 音 一樣 嗎？';o=q.o.map(function(x){return x==='same'?'⭕ 一樣':'❌ 不一樣'});en=q.a+' / '+q.b;az=(W[q.a]||[''])[0]+' ／ '+(W[q.b]||[''])[0]}
    else if(s==='C'){t='🔊 聽 句子 ➜ 選 圖：'+en;o=q.o.map(pic)}
    else if(s==='D'){t='🔊 聽 4 句 ➜ 排 圖 的 順序：'+q.ln.map(function(l){return ap(l.say.map(function(x){return x[1]}).join(' '))}).join(' ➜ ');o=['✅ 順序 全對','❌ 順序 錯 了']}
    else if(s==='E')t='💬 '+q.ln.map(function(l){return (l[0]?l[0]+'：':'')+ap(l[1])}).join('　');
    else if(s==='F'){t='✏️ 看 圖 拼字：'+q.zw+' ＝ '+q.m.split('').join(' ');o=[q.w,'❌ 拼錯 了'];az=q.zw}
    else if(s==='G')t='📖 短文「'+(P[q.p]?ap(P[q.p].t):'')+'」：'+ap(q.q);
    else if(s==='H')t='📋 看 表格：'+ap(q.q);
    return {k:'g',kn:'🏁 期末〔新版〕',q:t,o:o,h:(q.e||[]).map(function(e){return E[e]||''}).filter(function(x,i,A){return x&&A.indexOf(x)===i}).join('；'),ae:en,ag:q.ag||[],az:az,au:u,gid:F2SN[s][0],gn:F2SN[s][1],sec:s,fam:q.fam}})}}
function F2SET(set){var m=/^g(?:3gm_g3|4gm_g4)f-([xng](?:25|50))$/.exec(String(set));return m?m[1]:''}
if(typeof module!=='undefined'&&module.exports)module.exports={F2BK:F2BK,F2SET:F2SET,F2NM:F2NM,F2NM4:F2NM4,F2SN:F2SN,F2SN4:F2SN4};
