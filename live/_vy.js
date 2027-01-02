/* live/_vy.js — ⚡ 現場任務的設定頁（全部任務）：① 班級 ➜ ② 任務 ➜ ③ 開始，一頁只問一件事，不用往下捲。
 * 老師 2027-01-01 訊息 188-1-(2)-D：「現場任務：簡化、簡潔介面，讓版面簡潔、直觀、易懂、秒懂、最好操作 ; 秒懂、秒選、秒用。」（總清單 2-13）
 * 🔒 預覽：只有練習頁 live/pick.html?all=1 會打開（vyOn()）。老師說「同意」➜ 放進 live/host.html（做法 ＝ live/CLAUDE.md「🧭 全部任務的設定頁」）。
 * 只換畫面：老師選的東西照舊放在 CRS、H，〔▶ 開始〕照舊走 crStart()，〔⚡ 建立遊戲〕照舊走 mkRoom()。任務、遊戲、題目一個都沒有拿掉；⚔️ 左右對戰照舊走 live/_vz.js。
 * 每一頁都一樣：① 點一張卡 ＝ 馬上到下一頁 ② 全頁最多一顆黃色按鈕（現在要按的那一顆）③ 綠色 ✔ ＝ 選好的 ④ 已經先幫老師選好的（時間、題數…）都寫在〔開始〕那一頁，要改才點。
 * 樣式 ＝ live/_vz.css（共用）＋ live/_vy.css；class、名字一律 vy 開頭。 */
var VY={on:0,p:'cls',t:'',f:'',o:'',q:'',ov:'',c:'',bk:'fd',u:''};
var VYW='https://hsieny627-jpg.github.io/AI-Agent-Open-Code/';
/* ── 圖：icon3d/ 的 3D 圖示；~ 開頭 ＝ saypic/；＝ 開頭 ＝ 直接寫字（25、c a t）；! 開頭 ＝ 表情符號 ── */
function vyPic(k){var c=k.charAt(0),s=k.slice(1);
  if(c==='=')return '<span class="vypc vytx vyx'+s.split(' ').length+(s.charAt(0)==='新'?' vynew':'')+'">'+s.split(' ').map(function(x){return '<u>'+x+'</u>'}).join('')+'</span>';
  if(c==='!')return '<span class="vypc vyem">'+s+'</span>';
  return '<span class="vypc"><img src="../'+(c==='~'?'saypic/'+s:'icon3d/'+k)+'.webp" alt=""></span>'}
/* ── 8 張大卡 ── [代號, 圖, 名字, 小字] */
function vyFD(){var g4=crGr()==='4';return [['f','flag','期末','3D 闖關、句型'],['n','books','第三、四課','25 題、基本句型'],['m','blue','第一、二課','複習遊戲、25 題'],['l','abc','字母',g4?'A～Z、錄音':'寫字母、錄音'],
  ['p','map','拼音','拉霸機、地圖'],['v','~swords','左右對戰','兩個人一台平板'],['c','~trophy','全班搶答',vyQn()+' 種遊戲'],['o','star','寫作、比賽',g4?'夢想、Review 2':'夢想、拼字比賽']]}
function vyQn(){var n=0;GRP.forEach(function(g){n+=g[4].length});return n}
/* 每一張大卡裡面有哪些任務（這一班沒有的自己不出現）。有新的任務、這裡沒有寫到 ➜ 自動放在〔寫作、比賽〕最後面 */
var VYL={f:['f2g','se','f2','f2r','f25'],n:['l34','l3b'],m:['g3m','mt','c1','c2','c3','x25','x50','n25','n50'],l:['g25','lw','la','lf','az','snd'],p:['h4','pm','go','c25'],o:['d','r','spl','rd','h','n']};
function vyHas(k){var g=crGr();return k==='f2'?!!fdNm('f2a'):k==='d'?g==='3'||g==='4':k==='r'?g==='4':k==='n'?xmOn():k==='rd'||k==='h'?true:!!fdNm(k)}
function vyIn(f){var L=(VYL[f]||[]).filter(vyHas);if(f==='o'){var all='vs r2s ';for(var i in VYL)all+=VYL[i].join(' ')+' ';CD().sets.forEach(function(x){if(!/^f2[a-e]$/.test(x[0])&&(' '+all).indexOf(' '+x[0]+' ')<0)L.push(x[0])})}return L}
function vyGsN(k){var d=CD();return d.gs.filter(function(g){return !d.only||(d.only[k]||[]).indexOf(g[0])>=0}).length}
function vyPmN(){var n=0;PMV.forEach(function(s){n+=s[3].length});return n}
/* 一個任務 ＝ [圖, 名字, 小字] */
function vyT(k){var T={
  f2g:['game','3D 闖關 25 題','8 關，8 種遊戲'],se:['talk','期末句型 25 題','聽、說、讀、寫'],f2:['target','終極任務 25 題','選一個範圍'],f2r:['~again','上一節的錯題 10 題','先練自己答錯的'],f25:['memo','期末 25 題','關卡連著玩'],
  l34:['books','第三、四課 25 題','句型＋單字'],l3b:['~basic','第三課〔基本〕','6 個主題，選一個'],
  c25:['=c a t','CVC 單字 25 題','最後 10 題是課本單字'],x25:['=25','25 題挑戰','期中題庫'],x50:['=50','50 題挑戰','期中題庫'],n25:['=新 25','新 25 題挑戰','期中新題庫'],n50:['=新 50','新 50 題挑戰','期中新題庫'],
  g25:['chart','成長測驗 25 題','聽寫字母、聽一句選圖'],lw:['eyes','看字母，寫字母','大寫、小寫'],la:['ear','聽字母，寫字母','大寫、小寫'],lf:['~speaker','聽單字，寫字母','寫第一個字母'],az:['abc','A～Z 照順序寫','26 頁'],snd:['~mic','說字母的聲音','錄音'],
  h4:['slot','拼音拉霸機 25 題','母音、課本單字'],pm:['map','拼音地圖',vyPmN()+' 個遊戲'],go:['cut','拼字遊戲','短的字、長的字'],
  d:['star','我的夢想','寫短文、錄音'],r:['paw','Review 2','寫我的寵物短文'],spl:['write','拼字比賽','看中文，拼英文'],rd:['~mega','朗讀比賽','只給參賽學生'],h:['joy','希望力量','6 題，不算成績'],n:['box','聖誕卡片','做卡片送同學']};
  if(T[k])return T[k];if(k==='g3m'||k==='mt')return ['game',(k==='mt'?'四':'三')+'年級複習',vyGsN(k)+' 種遊戲'];if(/^c\d$/.test(k))return ['='+k.charAt(1),'課堂複習 '+k.charAt(1),vyGsN(k)+' 種遊戲'];
  return ['folder',fdNm(k).replace(/^[^\u4e00-\u9fffA-Za-z0-9]+/,''),'']}
/* 終極任務的範圍：1～3、1～4… */
function vyRg(k){var m=/(\d+～\d+)/.exec(fdNm(k));return m?m[1]:fdNm(k)}
function vyDs(k){return String((crGr()==='4'&&FDDS[4][k])||FDDS[k]||'').replace(/（.*?）/g,'').replace(/[\u2600-\u27BF]\uFE0F?|[\uD83C-\uD83E][\uDC00-\uDFFF]\uFE0F?/g,'').replace(/ +/g,' ')}
/* ── 🗺️ 拼音地圖：照學習順序分 8 類（清單 ＝ PMV，一個都沒有少；新的遊戲對不到 ➜ 多一張〔其他〕）── */
var VYG=[['az','abc','字母','Aa～Zz 的聲音',/^az/],['v4','~ear','44 音 12 關','聽聲音，選字母',/^sc/],['v5','=44','44 音 25 題','5 個範圍',/^vu/],['vw','=a e','母音 25 題','5 個範圍',/^vw/],
  ['cv','=c a t','CVC 短母音','c＋a＋t ➜ cat',/^(stm[01]|cv|sr)/],['dg','=s h','st、sh、magic e','子音群、音節…',/^(stm[2-6]|sd1[34])$/],['bk','~trophy','總複習','＋課本單字 5 關',/^(stm25|stb)/],['sg','game','44 音小遊戲','聽音射擊…',/^sd/]];
function vyPmC(id){for(var i=0;i<VYG.length;i++)if(VYG[i][4].test(id))return VYG[i][0];return 'etc'}
function vyPmL(c){var L=[];PMV.forEach(function(s){s[3].forEach(function(g){if(!c||vyPmC(g[0])===c)L.push(g)})});return L}
/* 一個遊戲 ➜ {f:完整的名字, n:大字, s:小字, lv:基礎｜進階｜''}。字都從 PMV 來，只把重複的拿掉：有第幾關的 ＝ 大字寫「2. 星弓神射手」；沒有第幾關的 ＝ 大字寫練什麼 */
function vyPmG(g){var id=g[0],t=vzT(String(g[2]).replace(/\u3000/g,' ')),m=/\s*(?:🟢|🔵)\s*(基礎|進階)/.exec(t),f=t.replace(/\s*(?:🟢|🔵)\s*(?:基礎|進階)/,'').replace(/\s+/g,' ').trim(),
    s=vzT(String(g[3]||'').replace(/🎯|🔊|🎧|👯|🔁|🏆/g,'')).replace(/（(?!boot|ㄎ).*$/,'').replace(/：聽\s*➜.*$/,'').replace(/\s+/g,' ').trim(),n=f,x;
  if((x=/^44 音 ?(?:第 )?(\d+)(?: 關)?｜(.+)$/.exec(f)))n=x[1]+'. '+x[2];else if((x=/^(?:44 音|母音) 25 題 (.+)$/.exec(f)))n=x[1];else if((x=/^字母 [^｜]+｜(.+)$/.exec(f))){n=s;s=x[1]}
  if(/^(stm[0-6]|sd1[34])$/.test(id)){n=s;s=f.replace('｜',' ')}
  if(/^sc/.test(id))s=s.replace(/^母音 \S：/,'').replace(/^子音 \S：/,'子音 ').replace('有聲 th','有聲th').replace(/^第 (\d) 到第 (\d) 關：.*$/,'複習第 $1～$2 關');if(/^sd\d+$/.test(id)&&!/^sd1[34]$/.test(id))s=s.replace(/ ➜.*$/,'').replace(/（.*$/,'');if(/^stb\d$/.test(id))s=s.replace(/^.*?：/,'').replace(/、/g,' ');if(/^s[cd]/.test(id)&&/[ㄅ-ㄩ]/.test(s))s=s.replace(/、/g,'\u2002');if(/^vw/.test(id)&&s.length>40)s=s.split(' ➜ ').slice(0,3).join(' ➜ ');if(/^vu/.test(id))s='聽聲音，選字母';
  return {id:id,f:f,n:n,s:s,lv:m?m[1]:'',ic:g[1]}}
function vyPmX(id){var r=null;vyPmL().forEach(function(g){if(g[0]===id)r=vyPmG(g)});return r||{id:id,f:'拼音地圖',n:'拼音地圖',s:'',lv:'',ic:'🗺️'}}
/* ── 選好的那一個，叫什麼名字（上面那一排用）── */
function vyName(){var s=CRS.set,x;if(VY.t==='c')return LV.game(H.game).nm;if(VY.t&&!fdNm(VY.t)&&VY.t!=='f2')return vyT(VY.t)[1];
  if(/^f2[a-e]$/.test(s))return '終極任務 '+vyRg(s);if(s==='l3b'){x=L3BT[+(CRS.l3k||1)-1];return '第三課 '+x[0]+'. '+vyNoE(x[1])}
  if(s==='h4'){x=h4Pk();return '拉霸機 '+h4Nm(x)}if(s==='go'){x=GOG.filter(function(g){return g[0]===goPk()})[0];return x?x[2]:'拼字遊戲'}if(s==='pm'){x=vyPmX(CRS.pk||'srA');return x.f.replace('｜',' ')+(x.lv?'（'+x.lv+'）':'')}
  if(s==='spl')return '拼字比賽 5～'+[7,9,11,13,15][+(CRS.spk||1)-1]+' 頁';if(s==='snd')return '說字母的聲音 '+(CRS.sndk==='o'?'Oo～Zz':'Aa～Nn');return vyT(s)[1]}
function vyNoE(s){return String(s).replace(/^[^\u4e00-\u9fffA-Za-z0-9]+/,'').trim()}
/* ── 點一張卡 ➜ 選好 ➜ 下一頁是哪一頁（代號 ＝ 任務，或「任務:哪一個」）── */
function vySet(k){CRS.cls=H.cls||'';CRS.only=null;if(CRS.set!==k)CRS.gs=null;CRS.set=k;CRS.fd=crFdOf(k);CRS.q='';CRS.fdT=fdTitle(CRS.fd);crNx()}
function vyPick(code){var a=String(code).split(':'),k=a[0],v=a[1]||'',key={l3b:'l3k',h4:'h4k',pm:'pk',go:'gok',spl:'spk',snd:'sndk'}[k];
  if(k==='q'){H.game=v;VY.t='c';return 'go'}
  if(k==='vs'){vySet('vs');VY.t='vs';VZ.on='';return 'vs'}
  VY.t=/^f2[a-e]?$/.test(k)?'f2':k;if(/^(d|r|h|rd|n)$/.test(k))return 'qr';if(k==='f2'||key&&!v)return 'sub';
  vySet(k);if(key)CRS[key]=v;return 'go'}
/* ── 一張卡 ── at ＝ 屬性、on ＝ 選好的。「25 題」不可以拆成兩行 */
function vyNb(s){return String(s).replace(/(\d) (?=[題分種個關頁班音句秒課])/g,'$1\u00a0').replace(/新 (?=\d)/g,'新\u00a0')}
function vyC(at,on,pic,nm,sm,cl){return '<button class="vzc vyc'+(on?' vzon':'')+(cl?' '+cl:'')+'" '+at+'>'+vyPic(pic)+'<span class="vynm">'+(nm?'<b>'+vyNb(nm)+'</b>':'')+(sm?'<small>'+vyNb(sm)+'</small>':'')+'</span>'+(on?'<i class="vzok">✔</i>':'')+'</button>'}
function vyGrid(L){var n=L.length;return '<div class="vyg vyn'+(n<=5?n:n<=6?6:n<=8?8:9)+(n<=5?' vyt':'')+'">'+L.join('')+'</div>'}
function vyBig(L){return '<div class="vzg vzg2 vzbig vybig">'+L.join('')+'</div>'}
function vyNum(L,at,on,un,best){return '<div class="vzg vzg5 vznum">'+L.map(function(n){return vzCard(at+'="'+n+'" data-vyp="go"',on===n,'<strong>'+n+'</strong>',un,best===n?'建議':'')}).join('')+'</div>'}
/* ── 幾分鐘：可以選的跟以前一樣；建議 ＝ 以前一打開就選好的那一個 ── */
function vyDef(){var a=CRS.min,b=CRS.minSet,r;CRS.min=0;r=crMin();CRS.min=a;CRS.minSet=b;return r}
function vyMinL(){var s=CRS.set,M={snd:[4,6,8,10,12],spl:[3,5,8,10,12],pm:[5,8,10,12],r2s:[5,8,10,12],go:[5,8,10,12,15],h4:[5,8,10,12,15],se:[10,12,15,20],l34:[8,10,12,15],l3b:[8,10,12,15],c25:[8,10,12,15],f2g:[12,15,20,25,30],az:[5,8,10,11,15],lw:[3,5,8,10],la:[3,5,8,10],lf:[3,5,8,10]};return M[s]||null}
function vyAdd(L,n){return L.indexOf(n)>=0?L:L.concat([n]).sort(function(a,b){return a-b})}
/* ── 〔開始〕那一頁：先幫老師選好的，一格一件事，點了才改 ── */
function vyOpts(){var s=CRS.set,L=[];if(VY.t==='c')return ['qs','sn'];
  if(s==='se')L=['ses','pk5'];else if(/^f2[a-e]$/.test(s))L=['pk5'];else if(s==='l3b')L=(CRS.l3k||'1')==='6'?['l3s']:[];else if(s==='snd')L=CRS.snd2?['snt']:['snt','snm'];else if(s==='spl')L=['spm'];else if(s==='az')L=['cras'];else if(!crX())L=['gs','crm'];
  if(crX())L.push('min');return L}
function vyV(o){var a,n;switch(o){case 'min':return ['⏱','時間',crMin()+' 分鐘'];case 'ses':return ['🎤','說的題',CRS.seS==='b'?'真的錄音':'選句子'];case 'l3s':return ['🎤','說的題',CRS.l3s==='b'?'真的錄音':'選句子'];case 'pk5':return ['⚔️','對戰',CRS.pk5?'每 5 題一場':'沒有'];
  case 'snt':return ['📱','平板',CRS.snd2?'兩人一台':'一人一台'];case 'snm':return ['👂','錄音以前',CRS.snds==='b'?'直接說':'先聽老師'];case 'spm':return ['✏️','怎麼答',{ty:'打字',wr:'手寫',mk:'模擬比賽'}[CRS.spm||'ty']];case 'cras':return ['⌛','一頁',(CRS.as||25)+' 秒'];
  case 'gs':a=crGs().length;n=CRS.gs.length;return ['🎮','遊戲',n===a?'全部 '+a+' 種':n?n+' 種':'還沒有選'];case 'crm':return ['🙋','怎麼玩',CRS.m==='sync'?'全班同步':'自己答'];
  case 'qs':a=(LIST[H.qg]||[]).length;n=vyQs();return ['📚',(H.qg===3?'三':'四')+'年級題目',n===a?'全部 '+a+' 組':n?n+' 組':'還沒有選'];case 'sn':return ['🔢','幾題',H.n+' 題（約 '+mins(H.n)+' 分鐘）']}return ['','','']}
function vyQs(){return (LIST[H.qg]||[]).filter(function(k){return H.sets[H.qg+'_'+k]}).length}
function vyChips(){return '<div class="vychs">'+vyOpts().map(function(o){var x=vyV(o);return '<button class="vych" data-vyo="'+o+'"><i>'+x[0]+'</i><span><small>'+x[1]+'</small><b>'+x[2]+'</b></span><em>改</em></button>'}).join('')+(VY.t==='c'?'':vyKey())+'</div>'}
/* ── 每一頁 ── */
var VYP={
  cls:function(){var row=function(t,L){return '<div class="vzrow"><em>'+t+'</em>'+L.map(function(c){return '<button class="vzc vycl'+(H.cls===c?' vzon':'')+'" data-sc="'+c+'" data-vyp="home"><strong>'+c+'</strong>'+(c==='400'?'<small>課後班</small>':'')+(H.cls===c?'<i class="vzok">✔</i>':'')+'</button>'}).join('')+'</div>'};
    return vzQ('哪一班？')+'<div class="vzrows">'+row('三年級',CLS[3])+row('四年級',CLS[4])+'</div>'},
  home:function(){var q=VY.q,l=vyLast(),r=typeof wr3Box==='function'?wr3Box():'',hd=vzQ('要上什麼？','<div class="vzrt"><label class="vzs">🔎<input id="vys" type="search" placeholder="找任務、遊戲" value="'+esc(q)+'" autocomplete="off"></label></div>');
    if(q)return hd+vyFind(q);
    return hd+(l||r?'<div class="vyqk">'+(l?'<button class="vyag" data-vyag="1"><i>🔁</i><b>跟上次一樣</b><span>'+esc(l.nm)+(l.mi?'・'+esc(l.mi):'')+'</span></button>':'')+'<div id="wr3box">'+r+'</div></div>':'<div id="wr3box"></div>')+
      vyGrid(vyFD().map(function(f){return vyC(f[0]==='v'?'data-vyt="vs"':'data-vyf="'+f[0]+'"',false,f[1],f[2],f[3])}))},
  fd:function(){if(VY.f==='c')return VYP.quiz();var f=vyFD().filter(function(x){return x[0]===VY.f})[0]||['','','',''];return vzQ(f[2]+'：哪一個？')+vyGrid(vyIn(VY.f).map(function(k){var x=vyT(k);return vyC('data-vyt="'+k+'"',false,x[0],x[1],x[2])}))},
  quiz:function(){return vzQ('全班搶答：哪一個遊戲？')+'<div class="vyqz">'+GRP.map(function(g){return '<div class="vzgp vyq'+g[4].length+'"><em>'+g[1]+' '+g[2]+'</em><div>'+g[4].map(function(k){var x=LV.game(k);return '<button class="vzc vyqc" data-vyt="q:'+k+'">'+LV.badge(k)+'<b>'+vzT(x.nm).replace(/^(全班..)(?=..)/,'$1<wbr>')+'</b></button>'}).join('')+'</div></div>'}).join('')+'</div>'},
  sub:function(){var t=VY.t,g=crGr();
    if(t==='f2')return vzQ('終極任務：哪一個範圍？')+vyGrid(['f2a','f2b','f2c','f2d','f2e'].filter(fdNm).map(function(k){return vyC('data-vyt="'+k+'"',false,'='+vyRg(k),'',vyDs(k),'vyrg')}));
    if(t==='l3b')return vzQ('第三課〔基本〕：哪一個主題？')+vyGrid(L3BT.map(function(x){return vyC('data-vyt="l3b:'+x[0]+'"',false,'='+x[0],vyNoE(x[1]),x[2].replace(/ /g,' '))}));
    if(t==='go')return vzQ('拼字遊戲：哪一個？')+vyGrid(GOG.map(function(x){return vyC('data-vyt="go:'+x[0]+'"',false,'!'+x[1],x[2],x[3])}));
    if(t==='snd')return vzQ('說字母的聲音：哪些字母？')+vyBig([['a','A a','Aa～Nn','14 個字母'],['o','O o','Oo～Zz','12 個字母']].map(function(x){return vzCard('data-vyt="snd:'+x[0]+'"',false,vyPic('='+x[1]),x[2],x[3])}));
    if(t==='spl')return vzQ('拼字比賽：練功集第幾頁？')+vyGrid([7,9,11,13,15].map(function(e,i){return vyC('data-vyt="spl:'+(i+1)+'"',false,'=5～'+e,'第 5～'+e+' 頁',(g==='4'?'四':'三')+'年級的字')}));
    if(t==='h4')return vyH4();
    return vzQ('拼音地圖：練什麼？')+vyGrid(VYG.concat(vyPmL('etc').length?[['etc','folder','其他','']]:[]).map(function(x){return vyC('data-vyc="'+x[0]+'"',false,x[1],x[2],x[3])}))},
  pm2:function(){var c=VYG.filter(function(x){return x[0]===VY.c})[0]||['etc','folder','其他'],by={},h='',S=[];vyPmL(VY.c).forEach(function(g){var x=vyPmG(g),k=x.lv?x.f:g[0];if(!by[k]){by[k]=[];S.push(k)}by[k].push(x)});
    S.forEach(function(k){var L=by[k],x=L[0];h+=x.lv?'<div class="vzli vyr2"><span><b>'+x.ic+' '+x.n+'</b><small>'+x.s+'</small></span>'+L.map(function(y){return '<button class="vzlv" data-vyt="pm:'+y.id+'">'+y.lv+'</button>'}).join('')+'</div>':'<button class="vzli" data-vyt="pm:'+x.id+'"><span><b>'+x.ic+' '+x.n+'</b><small>'+x.s+'</small></span></button>'});
    return vzQ(c[2]+'：哪一個？')+'<div class="vyl3'+(S.length<=6?' vyfew':S.length<=9?' vyl33':S.length>12?' vyl44':'')+'">'+h+'</div>'},
  opt:function(){return VYO[VY.o]()},
  go:function(){if(VY.t==='c'){var x=LV.game(H.game);return '<div class="vygq"><div class="vygb">'+LV.badge(H.game,'xl')+'<h2>'+x.nm+'</h2></div><div class="vygr"><p class="vygd">'+x.d+'</p>'+vyChips()+'<p class="vygn">按〔▶ 建立遊戲〕➜ 出現 QR Code ➜ 學生掃了就進來</p></div></div>'}
    return '<div class="vzgo"><button class="vzqr" data-vzqr="1" aria-label="把 QR Code 放到最大">'+qrSVG(stuURL())+'</button><div class="vzgr">'+vyChips()+'<div class="vzq vyqt"><h2>📱 掃 QR Code 登入</h2><button class="vzsm" data-vzqr="1">🔍 放到最大</button></div><div id="crwho" class="vzwho"></div></div></div>'},
  qr:function(){return vyQr()}
};
/* 期末的題目有上鎖：這台電腦第一次開，會問一次通關密語 ➜ 先寫出來，上課才不會嚇一跳 */
function vyKey(){var s='';try{s=f2C({set:CRS.set})&&typeof F2!=='undefined'&&!F2.saved()?'1':''}catch(e){}return s?'<span class="vych vyky"><i>🔑</i><span><small>第一次開</small><b>要輸入通關密語</b></span></span>':''}
/* 🎰 拉霸機：五個母音照順序、課本一課一個；做過的 ✔ 日期、下一個寫出來 */
function vyH4(){h4Load();var nx=h4Nx(),g=crGr()||'3',B=function(k,b,s,cl){return '<button class="vzc vyh4 '+cl+(H4.d[k]?' vydn':'')+'" data-vyt="h4:'+k+'"><strong>'+b+'</strong><small>'+(nx===k&&!H4.d[k]?'👆 下一個':H4.d[k]?'✔ '+h4Day(H4.d[k])+' 做過':s)+'</small></button>'};
  return vzQ('拉霸機：哪一個？')+'<div class="vzrows"><div class="vzrow"><em>五個母音</em>'+H4V.map(function(k){return B(k,k,'25 題','vyh1')}).join('')+B('all','a e i o u','五個一起','vyh2')+'</div><div class="vzrow"><em>課本單字</em>'+(H4S[g]||[]).map(function(x){return B(x[0],'第 '+x[1]+' 課',esc(x[2]),'vyh3')}).join('')+'</div></div>'}
/* ── 改設定的每一頁（按鈕的 data-… 跟以前的設定頁一樣 ➜ 送給平板的設定一定一樣）── */
var VYO={
  min:function(){var d=vyDef(),m=crMin(),L=vyMinL(),q=vzQ('玩幾分鐘？');if(L)return q+vyNum(vyAdd(L,d),'data-crmin',m,'分鐘',d);
    var row=function(t,s,L){return '<div class="vzrow"><em>'+t+'<small>'+s+'</small></em>'+L.map(function(n){return '<button class="vzc vynu'+(m===n?' vzon':'')+'" data-crmin="'+n+'" data-vyp="go"><strong>'+n+'</strong>'+(d===n?'<small>建議</small>':'')+(m===n?'<i class="vzok">✔</i>':'')+'</button>'}).join('')+'</div>'};
    var r2=CRS.set==='f2r';   /* 上一節的錯題只有 10 題，沒有「3 關／全部關卡」*/
    return q+'<div class="vzrows vymn">'+row(r2?'10 分鐘以內':'⚡ 快下課',r2?'':'先練最常錯的 3 關',r2?[1,2,3,5,6,8,10]:[1,2,3,5,8,10])+row(r2?'超過 10 分鐘':'📝 完整',r2?'':'全部關卡',vyAdd([12,15,20,25,30,40],d>10?d:12))+'</div>'},
  ses:function(){return vySpk('data-ses',CRS.seS)},
  l3s:function(){return vySpk('data-l3s',CRS.l3s)},
  pk5:function(){return vzQ('要不要加對戰？')+vyBig([vzCard('data-pk5="" data-vyp="go"',!CRS.pk5,'<span class="vzpic"><img src="../icon3d/memo.webp" alt=""></span>','只有答題',''),vzCard('data-pk5="1" data-vyp="go"',!!CRS.pk5,'<span class="vzim vyim" style="background-image:url('+VZT+'me_blade.jpg)"></span>','答題＋3D 對戰','每答 5 題，打一場 30 秒')])+'<p class="vzp">對戰的輸贏不算成績；時間自動多 5 分鐘</p>'},
  snt:function(){var f=function(n){return '<img src="../saypic/'+n+'.webp" alt="">'};return vzQ('幾個人用一台平板？')+vyBig([vzCard('data-snt="1" data-vyp="go"',!CRS.snd2,'<span class="vztab"><u>'+f('boy')+'</u></span>','一個人一台','單號先錄音，雙號先安靜聽，再交換'),vzCard('data-snt="2" data-vyp="go"',!!CRS.snd2,'<span class="vztab vztwo"><u>'+f('girl')+'</u><u>'+f('boy')+'</u></span>','兩個人一台','你說我猜：一個人說，一個人選字母')])},
  snm:function(){var b=CRS.snds==='b';return vzQ('錄音以前，先聽老師嗎？')+vyBig([vzCard('data-snm="a" data-vyp="go"',!b,'<span class="vzpic"><img src="../saypic/ear.webp" alt=""></span>','先聽老師，再說','練習用'),vzCard('data-snm="b" data-vyp="go"',b,'<span class="vzpic"><img src="../saypic/mic.webp" alt=""></span>','不聽，直接說','看學生自己會不會')])},
  spm:function(){var m=CRS.spm||'ty';return vzQ('怎麼答？')+'<div class="vyg vyn3 vyt">'+[['ty','phone','打字練習','20 題'],['wr','write','手寫練習','20 題，用手指寫'],['mk','~trophy','模擬比賽','10 分鐘，手寫，拼對最多的贏']].map(function(x){return vyC('data-spm="'+x[0]+'" data-vyp="go"',m===x[0],x[1],x[2],x[3])}).join('')+'</div>'},
  cras:function(){return vzQ('寫一個字母幾秒？')+vyNum([15,20,25,30],'data-cras',CRS.as||25,'秒',25)},
  gs:function(){var L=crGs();return vzQ('玩哪幾種遊戲？','<div class="vzrt"><button class="vzsm" data-cra="1">☑ 全選</button><button class="vzsm" data-cra="0">☐ 全部不選</button></div>')+'<div class="vytg vytg'+(L.length>10?6:5)+'">'+L.map(function(g){var on=CRS.gs.indexOf(g[0])>=0;return '<button class="vzc vytgb'+(on?' vzon':'')+'" data-crg="'+g[0]+'"><i>'+g[1]+'</i><b>'+esc(g[2])+'</b>'+(on?'<i class="vzok">✔</i>':'')+'</button>'}).join('')+'</div>'},
  crm:function(){var s=CRS.m==='sync';return vzQ('怎麼玩？')+vyBig([vzCard('data-crm="self" data-vyp="go"',!s,'<span class="vzpic"><img src="../icon3d/phone.webp" alt=""></span>','學生自己答','每個人照自己的速度，一種遊戲 '+(crGr()==='4'?10:8)+' 題'),vzCard('data-crm="sync" data-vyp="go"',s,'<span class="vzpic"><img src="../icon3d/teacher.webp" alt=""></span>','全班同步','一起做同一題，老師按〔▶ 下一題〕')])},
  /* 考哪些題目：兩種分開看，一頁放得下（以前一長串要往下捲）*/
  qs:function(){var g=H.qg,L=LIST[g]||[],S=[],on=function(k){return !!H.sets[g+'_'+k]},cur;L.forEach(function(k){var s=GR[k].sec;if(S.indexOf(s)<0)S.push(s)});cur=S.indexOf(VY.sec)<0?S[0]:VY.sec;
    return vzQ('考哪些題目？','<div class="vzrt"><span class="vzseg">'+[3,4].map(function(n){return '<button data-qg="'+n+'" class="'+(g===n?'vzon':'')+'">'+(n===3?'三':'四')+'年級</button>'}).join('')+'</span><button class="vzsm" data-sa="1">☑ 全選</button><button class="vzsm" data-sa="0">☐ 全部不選</button></div>')+
      '<div class="vysec">'+S.map(function(s){var A=L.filter(function(k){return GR[k].sec===s});return '<button data-vysec="'+esc(s)+'" class="'+(s===cur?'vynowt':'')+'"><b>'+s+'</b><small>選了 '+A.filter(on).length+'／'+A.length+' 組</small></button>'}).join('')+'</div>'+
      '<div class="vyl4">'+L.filter(function(k){return GR[k].sec===cur}).map(function(k){return '<button class="vzli'+(on(k)?' vzon':'')+'" data-sb="'+k+'"><em>'+(on(k)?'✔':'')+'</em><b>'+esc(GR[k].nm)+'</b><small>'+GR[k].qs.length+' 題</small></button>'}).join('')+'</div>'},
  sn:function(){return vzQ('幾題？')+'<div class="vzg vzg5 vznum">'+[5,10,15,20].map(function(n){return vzCard('data-sn="'+n+'" data-vyp="go"',H.n===n,'<strong>'+n+'</strong>','題','')}).join('')+'</div><p class="vzp">5 題大約 '+mins(5)+' 分鐘，10 題大約 '+mins(10)+' 分鐘</p>'}
};
function vySpk(at,v){var b=v==='b';return vzQ('說的題，怎麼答？')+vyBig([vzCard(at+'="a" data-vyp="go"',!b,'<span class="vzpic"><img src="../saypic/pointup.webp" alt=""></span>','選句子','安靜、快（教室建議）'),vzCard(at+'="b" data-vyp="go"',b,'<span class="vzpic"><img src="../saypic/mic.webp" alt=""></span>','真的錄音','要麥克風；說完，電腦打分數')])}
/* ── 只要掃 QR 的任務：我的夢想、Review 2、朗讀比賽、希望力量（開關照舊走 drSet、r2mSet）── */
function vyQr(){var t=VY.t,g=crGr(),x=vyT(t),u='',say='',st='',mid='',ln='',B=function(at,fn,pic,nm){return '<button class="vzc vyon" '+at+' onclick="'+fn+'"><img src="../saypic/'+pic+'.webp" alt=""><b>'+nm+'</b></button>'},A=function(h,s){return '<a class="vzsm" href="'+h+'" target="_blank" rel="noopener">'+s+'</a>'};
  if(t==='n')return '<div class="vzls">'+fdPanel('n')+'</div>';
  if(t==='d'){u=VYW+'dream/'+(g==='3'?'g3/':'')+'index.html?m=1';say='學生掃 QR ➜ 打班級＋座號 ➜ 任務地圖一步一步帶';st='<div class="vyst" id="drost">⏳ 讀取中…</div>';mid=B('data-dro="1"','drSet(1)','boy','開：一人一台')+B('data-dro="2"','drSet(2)','kidg','開：兩人一台')+B('data-dro="0"','drSet(0)','hush','關');ln=A('../dream/teacher.html','👩‍🏫 看作品、聽錄音');setTimeout(drLoad,0)}
  if(t==='r'){u=VYW+'review2/index.html';say='學生掃 QR ➜ 打班級＋座號 ➜ 任務地圖一步一步帶';st='<div class="vyst" id="r2mst">⏳ 讀取中…</div>';mid=B('data-r2m="1"','r2mSet(1)','boy','一人一台')+B('data-r2m="2"','r2mSet(2)','kidg','兩人一台');ln=A('../review2/teacher.html','🔓 開放這一班、看作品')+A('../review2/result.html','📊 結果');setTimeout(r2mLoad,0)}
  if(t==='h'){u=VYW+'hope/index.html'+(H.cls?'?live=0'+H.cls:'');say='6 題，沒有對錯、不算成績。一個人一台，或兩個人一台（左邊、右邊各自作答）';ln=A('../hope/teacher.html','📊 看結果')}
  if(t==='rd'){g=VY.rg||+(g||3);u=VYW+'reading/s.html?live=1&g='+g;say='只給參賽學生：掃 QR 就可以練習';mid='<span class="vzseg vyrd">'+[3,4].map(function(n){return '<button data-vyrd="'+n+'" class="'+(g===n?'vzon':'')+'">'+(n===3?'三年級 Monster Learns Rules':'四年級 A Jar of Candy')+'</button>'}).join('')+'</span>'}
  VY.u=u;return '<div class="vzgo"><button class="vzqr" data-vyov="qr" aria-label="把 QR Code 放到最大">'+qrSVG(u)+'</button><div class="vzgr vyqr">'+vzQ(x[1])+'<p class="vygn">'+say+'</p>'+st+(mid?'<div class="vyons">'+mid+'</div>':'')+'<div class="vylk"><button class="vzsm" data-vyov="qr">🔍 放到最大</button><button class="vzsm" data-vycp="1">📋 複製網址</button><a class="vzsm" href="'+u+'" target="_blank" rel="noopener">↗ 打開</a>'+ln+'</div></div></div>'}
/* ── 🔎 找任務：全部的任務、終極任務的範圍、拼音地圖的每一個遊戲、搶答遊戲 ── */
function vyAll(){var L=[],add=function(c,i,n,s,x){L.push({c:c,i:i,n:n,s:s||'',x:(n+(s||'')+(x||'')).replace(/\s+/g,'').toLowerCase()})},g=crGr();
  vyFD().forEach(function(f){if(f[0]==='v'){add('vs','⚔️','左右對戰','兩個人一台平板','pk3d對戰');return}vyIn(f[0]).forEach(function(k){var x=vyT(k);if(k!=='f2'&&k!=='pm')add(k,'📁',x[1],x[2],f[2]+fdNm(k)+vyDs(k))})});
  ['f2a','f2b','f2c','f2d','f2e'].forEach(function(k){if(fdNm(k))add(k,'🏁','終極任務 '+vyRg(k),vyDs(k),'期末'+fdNm(k))});
  L3BT.forEach(function(x){if(fdNm('l3b'))add('l3b:'+x[0],'🧱','第三課 '+x[0]+'. '+vyNoE(x[1]),x[2],'基本')});h4All().forEach(function(k){add('h4:'+k,'🎰','拉霸機 '+h4Nm(k),'25 題','拼音')});GOG.forEach(function(x){add('go:'+x[0],x[1],x[2],x[3],'拼字遊戲')});
  GRP.forEach(function(q){q[4].forEach(function(k){var x=LV.game(k);add('q:'+k,q[1],x.nm,'全班搶答・'+q[2],x.d)})});vyPmL().forEach(function(y){var x=vyPmG(y);add('pm:'+x.id,x.ic,x.f.replace('｜',' ')+(x.lv?'（'+x.lv+'）':''),x.s===x.f.replace('｜',' ')?x.n:x.s,'拼音地圖'+x.n+(y[3]||''))});return L.map(function(x){x.n=vzT(x.n);x.s=vzT(x.s);return x})}
function vyFind(q){var k=String(q).replace(/\s+/g,'').toLowerCase(),L=vyAll().filter(function(x){return x.x.indexOf(k)>=0}),n=L.length;
  if(!n)return '<p class="vzp">🔎 找不到，換一個字再找</p>';return '<div class="vyl3">'+L.slice(0,12).map(function(x){return '<button class="vzli" data-vyt="'+x.c+'"><span><b>'+esc(x.i+' '+x.n)+'</b><small>'+esc(x.s)+'</small></span></button>'}).join('')+'</div>'+(n>12?'<p class="vzp vymr">還有 '+(n-12)+' 個，多打一個字就找得到</p>':'')}
/* ── 🔁 跟上次一樣：這一班上一次開的任務和設定（記在這台電腦）── */
var VYK=['set','gs','m','min','minSet','seS','pk5','l3k','l3s','sndk','snd2','snds','h4k','gok','pk','spm','spk','as','vtp','vtg','vtgc','vpm','vqs','vn','vduo'];
function vyLast(){if(VY.nosv)return null;try{var o=JSON.parse(localStorage.getItem('vyl_'+H.cls)||'null');return o&&o.nm?o:null}catch(e){return null}}
function vySave(){if(VY.nosv||!H.cls)return;var o={t:VY.t,nm:VY.t==='vs'?'左右對戰 '+vzVal(2):vzT(vyName()),mi:VY.t==='c'?H.n+' 題':crMin()+' 分鐘'};if(VY.t==='c')o.q={game:H.game,qg:H.qg,n:H.n,ch:H.ch,x15:H.x15,int:H.int,sets:H.sets};else{if(!crX())o.mi='';o.c={};VYK.forEach(function(k){if(CRS[k]!==undefined&&CRS[k]!==null)o.c[k]=CRS[k]})}
  try{localStorage.setItem('vyl_'+H.cls,JSON.stringify(o))}catch(e){}}
function vyAgain(){var o=vyLast(),k;if(!o)return;VY.t=o.t;VY.bk='home';if(o.q){for(k in o.q)H[k]=o.q[k];VY.p='go';return}vySet(o.c.set);for(k in o.c)CRS[k]=o.c[k];CRS.cls=H.cls;if(o.t==='vs'){VZ.on=H.cls;VZ.p='go';VZ.max=5;VZ.c='';VZ.q='';VZ.ov='';VY.p='vs'}else VY.p='go'}
/* ── 上面：三步；做好的寫出選了什麼，點一下就回去改 ── */
function vyHead(){var n=VY.p==='cls'?1:/^(go|opt|qr)$/.test(VY.p)?3:2,S=[['班級',(H.cls||'')+' 班'],['任務',n===3?vyName():''],['開始','']],h='';S.forEach(function(s,i){var k=i+1,d=k<n;h+=(i?'<i class="vzar">➜</i>':'')+'<button class="vzst '+(k===n?'vznow':d?'vzdn':'')+'" data-vyst="'+k+'"'+(d?'':' disabled')+'><em>'+(d?'✔':k)+'</em><span><b>'+s[0]+'</b>'+(d?'<small>'+esc(s[1])+'</small>':'')+'</span></button>'});
  return '<div class="vzhd vyhd"><div class="vzti"><b>⚡ 現場任務</b></div><div class="vzsts">'+h+'</div></div>'}
/* ── 下面：上一步｜現在要做什麼｜黃色按鈕（只有〔開始〕和「可以選好幾個」的頁才有）── */
function vyFoot(){var p=VY.p,t=VY.t,go=p==='go',mul=p==='opt'&&/^(gs|qs)$/.test(VY.o),m='';
  if(p==='cls')m='<a class="vzsm" href="../index.html">🏠 總首頁</a><a class="vzsm" href="../teacher/index.html">👩‍🏫 老師看板</a>';
  else if(go)m='<span id="'+(t==='c'?'mkm':'crmsg')+'" class="vzmsg"></span>'+(t==='f2g'?'<a class="vzsm" href="../vs/index.html?try=mix&two=1&g='+crGr()+'&tp=f2g&fr=1" target="_blank" rel="noopener">👥 <span class="vyls">不用平板：</span>兩人到前面 PK</a>':t==='go'?'<a class="vzsm" href="../phonics/go.html#secret" target="_blank" rel="noopener">🎬 先看動畫</a>':'')+'<button class="vzsm" data-vyov="set">⚙️ 更多設定</button><button class="vzsm" data-vyov="how">❓ 怎麼玩</button>';
  else if(p==='fd'&&VY.f==='c')m=(chOf()?'<button class="vzsm" data-vyov="ch">👑 讓冠軍選遊戲</button>':'')+vyLeg();
  if(!m&&p!=='qr')m='<span class="vyhint">'+(mul?'可以選好幾個，選完按〔✔ 好了〕':p==='opt'?'👆 點一張就改好了':'👆 點一張')+'</span>';
  return '<div class="vzft">'+(p==='cls'?'':'<button class="vzbk" data-vyp="back">◀ 上一步</button>')+'<div class="vzmid">'+m+'</div>'+(go?t==='c'?'<button class="vznx" id="mk">▶ 建立遊戲</button>':'<button class="vznx" id="crstart">▶ 開始</button>':mul?'<button class="vznx" data-vyp="go">✔ 好了</button>':'')+'</div>'}
function vyLeg(){if(!legOf())return '';legLoad();var u=H.lgU[H.cls];return u&&u.m===mon()?'<span class="vyhint">⭐ 這個月傳說戰神選過：'+esc(LV.game(u.game).nm)+'</span>':'<button class="vzsm" id="lgGo">⭐ 讓傳說戰神選遊戲</button>'}
function vyBack(){var p=VY.p;if(p==='home'){if(VY.q){VY.q='';return 'home'}return 'cls'}if(p==='fd')return 'home';if(p==='sub')return VY.bk==='home'?'home':'fd';if(p==='pm2')return 'sub';if(p==='opt')return 'go';if(p==='qr'||p==='go')return VY.bk||'home';return 'home'}
/* ── 小視窗 ── */
function vyOv(){if(!VY.ov)return '';var t='',b='',o=VY.ov;
  if(o==='qr')return '<div class="vzov vyqb"><div class="vyqq">'+qrSVG(VY.u)+'</div><div class="vyqs"><b>📱 掃這裡</b><small>'+esc(VY.u.replace(/^https:\/\//,''))+'</small><button class="vzbk" data-vyov="">✕ 收起來</button></div></div>';
  if(o==='set'){t='⚙️ 更多設定';b=vySetB()}else if(o==='how'){t='❓ '+vyName();b='<div class="vzru">'+vyHow()+'</div>'}else if(o==='ch'){H.chOpen=H.cls;t='👑 讓冠軍選遊戲';b=chBox()}
  return '<div class="vzov"><div class="vzbx"><div class="vzbt"><b>'+t+'</b><button class="vzx" data-vyov="">✕</button></div>'+b+'</div></div>'}
function vySetB(){var o=function(at,on,t){return '<button '+at+' class="'+(on?'vzon':'')+'">'+(on?'✔ ':'')+t+'</button>'},row=function(i,n,h){return '<div class="vzsr"><b>'+i+' '+n+'</b><span class="vzso">'+h+'</span></div>'},G=LV.game(H.game),sk=typeof waSkip==='function'&&waSkip(),pw=!!(H.lvpw||{})[H.cls],h='';
  if(VY.t==='c')h=row('🔥','挑戰題（分數 ✖2）',o('data-ch="1"',!!H.ch,'開')+o('data-ch="0"',!H.ch,'關'))+row('🪙','金幣、經驗值',[[0,'原本'],[1.5,'✖1.5'],[2,'✖2']].map(function(x){return o('data-x15="'+x[0]+'"',H.x15===x[0],x[1])}).join(''))+(G.fx?row(G.fx.ic,'干擾（不扣分）',o('data-si="1"',!!H.int,'開')+o('data-si="0"',!H.int,'關')):'');
  else if(CRS.set!=='snd')h=row('🔊','大螢幕唸正確答案',o('data-vztg="say1"',!!H.say,'開')+o('data-vztg="say0"',!H.say,'關'))+row('🔍','結束先看全班錯題',o('data-vztg="wa1"',!sk,'開')+o('data-vztg="wa0"',sk,'關'));
  return h+(H.lvOld?'':row('🔑','學生登入',o('data-lvpw="0"',!pw,'不用密碼')+o('data-lvpw="1"',pw,'要密碼')))}
/* ❓ 怎麼玩、怎麼算分：字都從以前的設定頁來，一行一件事 */
function vyHow(){var s=CRS.set,t=VY.t,g4=crGr()==='4',L=[],p=function(x){L.push('<p>'+x+'</p>')};
  if(t==='c'){p('🎮 '+LV.game(H.game).d);if(H.ch)p('🔥 每 3 題有 1 題挑戰題（拼字、排句子），分數 ✖2');return L.join('')}
  if(s==='se')p('📝 25 題：🎧 聽 6 題 ➜ 🎤 說 5 題 ➜ 📖 讀 6 題 ➜ ✍️ 寫 8 題');
  else if(s==='f2g')p('🎮 一個人一台平板。8 關、8 種遊戲，一共 25 題。')+p('🔁 做第 2 次的學生，先練上次答錯的。')+p('<a class="vzsm" href="../g3mid/x25go.html'+(g4?'?g=4':'')+'" target="_blank" rel="noopener">▶ 老師先試玩</a>');
  else if(s==='f2r')p('🔁 每個學生先練自己上次答錯的，再練一樣考法的新題。換平板也記得。');
  else if(/^f2[a-e]$/.test(s))p('🎯 '+vyDs(s)+'。')+p('🔁 每一次重新抽題，做過的題目先不出。');
  else if(s==='l34')p('📝 25 題，9 種題型，全英文。答錯有錯題分析。');
  else if(s==='l3b')p('📝 25 題，從簡單到難。答錯有錯題分析。');
  else if(s==='c25')p('📝 25 題：前 15 題是 CVC 遊戲，最後 10 題是課本單字。');
  else if(s==='az')p('🔠 一頁一個字母，先寫大寫、再寫小寫，順序不可以錯。')+p('⌛ 一頁的時間到，沒有寫完 ＝ 錯，自動到下一頁。');
  else if(crLW())p('✍️ 一回 10 題，10 個字母不重複。開始以前有一段秒懂動畫。');
  else if(s==='snd')p('🔒 錄音在平板上就鎖起來，只有老師看板打得開。')+p('🔀 每一台平板的字母順序都不一樣。');
  else if(s==='spl')p('👀 看中文，拼英文，沒有聲音。')+p('🏆 排行榜只顯示前 5 名：'+((CRS.spm||'ty')==='mk'?'先比拼對幾題，一樣再比速度。':'先比正確率，一樣再比速度。'));
  else if(s==='h4')p('🎰 做完可以再玩；第 2 次以後 10 題，先出上次答錯的。');
  else if(s==='go')p('🎮 做完可以再玩，先出自己答錯的。');
  else if(s==='pm')p('🔀 每一個學生的題目都不一樣。玩完一回可以再玩，到時間為止。');
  else if(!crX())p(CRS.m==='sync'?'👥 全班一起做同一題，老師按〔▶ 下一題〕。':'🙋 每個人照自己的速度，玩老師選的遊戲，一種 '+(g4?10:8)+' 題。');
  else p('📝 全部關卡連著玩；每一次重新抽題，做過的題目先不出。一個人，或兩個人輪流。');
  if(crX()&&!vyMinL()&&s!=='f2r')p('⚡ 選 10 分鐘以內 ＝ 先出這一班最常錯的 3 關。');
  if(crX())p('⏱ 時間到就結束，答了幾題就算幾題。');if(crX()&&s!=='spl'&&s!=='snd')p('🏆 排行榜先比正確率；一樣，再比答對幾題。至少答 5 題才排名次。');return L.join('')}
/* ── 畫出來。班級、任務、搶答 ＝ #hset；其他 ＝ #hcr（跟以前一樣）── */
function vyBox(){return /^(cls|home|fd|qr)$/.test(VY.p)||VY.t==='c'&&/^(go|opt)$/.test(VY.p)?'hset':'hcr'}
function vyDraw(){var id=vyBox(),key=VY.p+'|'+VY.t+'|'+VY.f+'|'+VY.o+'|'+VY.c,same=VY.dp===key&&!!$('#vz'),b,y=0,a=document.activeElement,foc=a&&a.id==='vys'?[a.selectionStart,a.selectionEnd]:null;if(!H.cls)VY.p='cls';
  allSets(H.qg);if(CRS.cls!==(H.cls||'')){CRS.cls=H.cls||'';CRS.gs=null}if(!CRS.gs)CRS.gs=crGs().map(function(g){return g[0]});if(crX())CRS.m='self';
  if(!(VY.p==='go'&&VY.t!=='c')&&CRS.wst){CRS.wst();CRS.wst=null}if(VY.p!=='go')clearInterval(CRS.wtm);
  b=$('#vz .vzls');y=b&&same?b.scrollTop:0;$('#'+(id==='hset'?'hcr':'hset')+' .in').innerHTML='';
  $('#'+id+' .in').innerHTML='<div id="vz" class="vy vyf-'+(VY.p==='cls'||VY.p==='home'?'':VY.t==='c'?'c':VY.f)+' vypg-'+VY.p+(VY.p==='go'&&VY.t==='c'?' vypg-gq':'')+'">'+vzT(vyHead()+'<div class="vzbd'+(same?'':' vzin')+'">'+VYP[VY.p]()+'</div>'+vyFoot()+vyOv())+'</div>';
  b=$('#vz .vzls');if(b&&y)b.scrollTop=y;if(H.scr!==id)scr(id);vyFit();VY.dp=key;
  if(foc&&(b=$('#vys'))){b.focus();try{b.setSelectionRange(foc[0],foc[1])}catch(e){}}
  if(VY.p==='go'&&VY.t!=='c')crWhoStart()}
/* 名字太長 ➜ 字小一點（最小 15 像素）*/
function vyFit(){vzFit();[].forEach.call(document.querySelectorAll('#vz .vynm b,#vz .vynm small,#vz .vych b,#vz .vych small,#vz .vzli b,#vz .vzli small,#vz .vytgb b,#vz .vyqc b'),function(e){var f=parseFloat(getComputedStyle(e).fontSize),n=0;while(e.offsetWidth&&e.scrollWidth>e.clientWidth&&n++<9&&f*(1-n*.05)>=15)e.style.fontSize=(f*(1-n*.05))+'px';if(n&&f*(.97-n*.05)>=15)e.style.fontSize=(f*(.97-n*.05))+'px'})}
/* ── 打開（練習頁、老師同意以後的正式頁）── */
var vySet0=setDraw,vyCr0=crDraw,vyScr0=scr;
function vyOn(){if(VY.on)return;VY.on=1;
  setDraw=function(){if(VY.p==='vs'||H.scr&&H.scr!=='hset'&&H.scr!=='hcr'){VY.p=H.cls?'home':'cls';VY.q='';VY.ov=''}vyDraw()};
  crDraw=function(){if(VY.p==='vs'&&CRS.set==='vs'){$('#hset .in').innerHTML='';vyCr0();if(H.scr!=='hcr')scr('hcr');return}vyDraw()};
  /* 別的地方叫我們回設定，可是那一頁是空的 ➜ 自己補畫 */
  scr=function(id){vyScr0(id);if(id==='hset'&&!$('#hset #vz')){VY.p=H.cls?'home':'cls';VY.ov='';vyDraw()}else if(id==='hcr'&&!$('#hcr #vz')){if(CRS.set==='vs'){VY.p='vs';crDraw()}else{VY.p='go';if(VY.t==='c'||!VY.t)VY.t=/^f2[a-e]$/.test(CRS.set)?'f2':CRS.set;vyDraw()}}};
  var c0=chChose,l0=legChose,pk=function(f){return function(k){VY.t='c';VY.p='go';VY.bk='fd';VY.ov='';f(k)}};chChose=pk(c0);legChose=pk(l0);
  var h0=h4Ref,d0=drDraw,r0=r2mDraw,sp=function(s){var e=$(s);if(e)e.textContent=vzT(e.textContent)};h4Ref=function(){h0();if(VY.p==='sub'&&VY.t==='h4')vyDraw()};drDraw=function(m){d0(m);sp('#drost')};r2mDraw=function(m){r0(m);sp('#r2mst')}}
document.addEventListener('click',function(e){if(!VY.on||!e.target.closest)return;var t=e.target.closest('#vz #crstart,#vz #mk');if(!t)return;
  /* 一個遊戲、一組題目都沒有選 ➜ 直接帶到那一頁 */
  if(VY.p==='go'&&(t.id==='mk'?!vyQs():!crX()&&!CRS.gs.length)){e.preventDefault();e.stopPropagation();VY.p='opt';VY.o=t.id==='mk'?'qs':'gs';vyDraw();return}vySave()},true);
document.addEventListener('click',function(e){if(!VY.on||!e.target.closest)return;var b=e.target.closest('#vz [data-vyt],#vz [data-vyp],#vz [data-vyf],#vz [data-vyc],#vz [data-vyo],#vz [data-vyov],#vz [data-vyst],#vz [data-vyag],#vz [data-vyrd],#vz [data-vycp],#vz [data-vysec]'),v,n;if(!b)return;
  if((v=b.getAttribute('data-vyt'))){n=VY.p;VY.q='';VY.p=vyPick(v);if(VY.p==='go'||VY.p==='qr'||VY.p==='sub'&&n==='home')VY.bk=n;else if(VY.p==='sub')VY.bk='fd';if(VY.p==='vs'){crDraw();return}}
  else if((v=b.getAttribute('data-vyf'))){VY.f=v;VY.p='fd'}
  else if((v=b.getAttribute('data-vyc'))){VY.c=v;VY.p='pm2'}
  else if((v=b.getAttribute('data-vyo'))){VY.o=v;VY.p='opt'}
  else if(b.hasAttribute('data-vyov'))VY.ov=b.getAttribute('data-vyov');
  else if((v=b.getAttribute('data-vyst'))){VY.p=v==='1'?'cls':'home';VY.q=''}
  else if(b.hasAttribute('data-vyag')){vyAgain();if(VY.p==='vs'){crDraw();return}}
  else if((v=b.getAttribute('data-vyrd')))VY.rg=+v;
  else if((v=b.getAttribute('data-vysec')))VY.sec=v;
  else if(b.hasAttribute('data-vycp')){n=b;v=VY.u;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){n.textContent='✅ 複製好了'},function(){window.prompt('複製這個網址',v)});return}
  else if((v=b.getAttribute('data-vyp')))VY.p=v==='back'?vyBack():v;
  vyDraw()});
document.addEventListener('input',function(e){if(VY.on&&e.target&&e.target.id==='vys'){VY.q=e.target.value;vyDraw()}});
