/* g3mid/f2bank.js — 2026-12-22 第一百四十五次：期末〔新版〕題庫（解開 以後 的 B）➜ 大螢幕 錯題 分析、老師看板、老師 專用 頁 看得懂 的 格式。
   這個 檔 沒有 題目（題目 在 加密 的 fin2enc.js）。只寫 ES5。F2BK(B, 路徑) ➜ {qs:[{q 題目, o 選項（第 1 個 ＝ 正確）, h 為什麼, ae 英文, ag 逐字 中文, az 整句 中文, au 語音（好幾 句 ＝ 用 | 隔開）, gid, gn 哪 一關}]} */
var F2NM={x25:'主題 ① 考卷 A～C 大題',n25:'主題 ② 考卷 A～D 大題',g25:'主題 ③ 考卷 A～F 大題',x50:'主題 ④ 整張 考卷 A～H',n50:'主題 ⑤ 閱讀 考卷 E～H 大題'};
var F2SN={A:['na','🔤 聽 字 ➜ 第一個 字母'],B:['gs','👂 開頭 的 音'],C:['nc','🖼 聽 句子 ➜ 選 圖'],D:['nd','🔢 聽 4 句 ➜ 排 順序'],E:['ne','💬 對話 填空'],F:['nf','✏️ 看 圖 拼字'],G:['ng','📖 讀 短文'],H:['nh','📋 看 表格']};
var F2PZ={tall:'高的',short:'矮的',strong:'強壯的',thin:'瘦的',tired:'疲累的',angry:'生氣的',happy:'快樂的',sad:'難過的'};
function F2BK(B,base){var AU=B.AU||{},W=B.W||{},E=B.ERR||{},P=B.P||[];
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
function F2SET(set){var m=/^g[34]gm_g3f-([xng](?:25|50))$/.exec(String(set));return m?m[1]:''}
if(typeof module!=='undefined'&&module.exports)module.exports={F2BK:F2BK,F2SET:F2SET,F2NM:F2NM};
