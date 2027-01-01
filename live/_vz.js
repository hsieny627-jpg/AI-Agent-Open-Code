/* live/_vz.js — ⚔️ 左右對戰的設定頁：一頁只問一件事（老師 2026-12-31 訊息 185「不知道現在要點選什麼？下一步點選什麼。」；幾人一台、哪一個等級由老師先決定 ＝ 訊息 175-4、176）
 * 五步：① 幾個人 ➜ ② 題目 ➜ ③ 玩法 ➜ ④ 時間 ➜ ⑤ 開始。每一頁都一樣：選一張卡（綠色 ✔）➜ 按右下角那一顆黃色按鈕（全頁只有一顆黃色）。
 * 只換畫面：老師選的東西照舊放在 CRS（vtp、vtg、vpm、vqs、vn、min），〔▶ 開始〕照舊走 crStart()；只多一個 CRS.vduo（幾個人一台 ➜ cfg.duo）。
 * 🔒 玩法、題目一個都沒有拿掉；一打開先選好的還是「四選一」（老師訊息 121）。設計 ＝ vs/2026-12-31_還沒完成_總清單.md 附件四。class、名字一律 vz 開頭。 */
var VZ={p:'who',c:'',on:'',q:'',ov:''};
var VZT='../listen/2026-12-28_ACT/th/',VZA='../listen/2026-12-24_A3/th/';
/* 老師先玩玩看的網頁 */
var VZU='../vs/index.html',VZH='../listen/2026-12-28_ACT/index.html';
/* 圖示、名字、一句怎麼玩、示範影片 ＝ vs/_clip.js（跟學生的平板同一份）*/
function vzG(L){return L.map(function(k){return [k,VSCLIP.G[k][0],k==='a3'?'更多遊戲':VSCLIP.G[k][1]]})}
/* 答完 5 題，打 1 場：一個遊戲一張圖；只答題 ＝ 6 種答題小遊戲（老師 2027-01-01：「看不懂 : 「換一種答題」。」）*/
var VZG=vzG(['me_drive','me_hoop','me_siege','me_blade','me_light','me_snake','me_gem','me_race','me','a3']),VZS=vzG(['dragon','tf','spot','train','balloon','auto']);
/* 答題小遊戲的小圖 ＝ 一句 She is tall. 怎麼玩 */
var VZM={dragon:'<img src="../rpg/chars/b31.jpg" alt=""><img class="vzpt" src="../rpg/pets/p07.jpg" alt=""><u>She is tall.</u>',tf:'<u>She is tall.</u><b>⭕</b><b>❌</b>',spot:'<u>She</u><u class="vzbad">are</u><u>tall.</u><b>🔍</b>',train:'<b>🚂</b><u>She</u><u>is</u><u>tall.</u>',balloon:'<u>☄️ She is tall.</u><u>☄️ He is tall.</u>',auto:'<b>🐾</b><b>⭕</b><b>🔍</b><b>🚂</b><b>☄️</b>'};
/* 題目的 12 個分類（第 2 格 ＝ 哪一排；最後一格 ＝ 主題清單裡的分類名字）。有新的分類、這裡沒有寫到 ➜ 自動多一張〔其他〕 */
var VZC=[['say',0,'🎤','口說',/^🎤 口說/],['se',0,'✍️','期末句型',/^✍️ 期末句型/],['f2',0,'🏁','期末<br>終極任務',/期末〔新版〕/],['f25',0,'🎮','期末 25 題',/^🏁 期末 25/],
  ['own',1,'⚔️','重點句型',null],['lis',1,'🎧','聽力',/^🎧 聽力/],['les',1,'📗','第三、四課',/第三課|第三、四課|拖曳/],['gm',1,'🍟','句型遊戲<br>Review 1',/^句型遊戲|^Review 1/],
  ['az',2,'🔤','A～Z 字母',/字母 的 聲音|字母 書寫/],['map',2,'🗺️','拼音地圖<br>44 音',/拼音 地圖|44 音/],['vow',2,'🎰','母音家族<br>拉霸機',/母音家族|拉霸機/],['wd',2,'🧩','拼字遊戲<br>自然發音',/拼字遊戲|自然發音/]];
var VZR=['期末考','課文','拼音'];
var VZN={who:1,cat:2,top:2,lv:2,how:3,game:3,six:3,min:4,go:5};
/* 中文字中間的空格拿掉（老師：說明文字不空格）；箭頭、英文旁邊的留著 */
function vzT(s){return String(s==null?'':s).replace(/([\u3000-\u303F\u3100-\u312F\u4E00-\u9FFF\uFF00-\uFFEF]) +(?=[\u3000-\u303F\u3100-\u312F\u4E00-\u9FFF\uFF00-\uFFEF])/g,'$1')}
function vzCls4(){return String(H.cls||'').charAt(0)==='4'?4:3}
function vzL(){return (typeof VSTL!=='undefined'&&VSTL[vsTg()])||[]}
function vzCatOf(x){for(var i=0;i<VZC.length;i++)if(VZC[i][4]&&VZC[i][4].test(x.sec))return VZC[i][0];return 'etc'}
function vzIn(c){return vzL().filter(function(x){return vzCatOf(x)===c})}
function vzTp(){var k=CRS.vtp||'';return k?vzL().filter(function(x){return x.k===k})[0]||null:null}
function vzCat(){var t=vzTp();return t?vzCatOf(t):'own'}
/* 主題的名字 ➜ [圖示, 名字, 小字] */
function vzNm(x){if(!x)return ['⚔️',(vsTg()===3?'三':'四')+'年級重點句型',''];var s=vzT(x.nm),m=/^([^\u3000-\u303F\u3100-\u312F\u4E00-\u9FFFA-Za-z0-9①-⑩〔（]+)\s*/.exec(s),i=m?m[1].trim():'',n=m?s.slice(m[0].length):s,k=/^(.*?)（(.+)）$/.exec(n);
  return [i,k?k[1]:n,k?k[2]:'']}
/* 上面那一排用的短名字：冒號後面、括號裡的說明、圖示不寫（太長字會縮到看不清楚）；年級跟這一班一樣就不寫 */
function vzSn(x){if(!x)return (vsTg()===vzCls4()?'':(vsTg()===3?'三':'四')+'年級')+'重點句型';return vzNm(x)[1].replace(/^(.{3,}?)：.*$/,'$1').replace(/（.*$/,'').replace(/\u3000.*$/,'').replace(/(第 ?[\d一二三四] ?課) .*$/,'$1').replace(/[\u2600-\u27BF\uFE0F]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g,'').replace(/｜\s+/,'｜').trim()}
function vzSay(){return say5()}
function vzHow(){var p=vsPm();return p===''?'four':p==='stk'?'stk':p==='a3'||vsMe()?'war':'six'}
function vzPm(p){var L=VZG.concat(VZS),i;for(i=0;i<L.length;i++)if(L[i][0]===p)return L[i];return p==='stk'?['stk','⚡',VSCLIP.G.stk[1]]:['','🅰',VSCLIP.G.four[1]]}
/* 已經選好的（上面那一排）*/
function vzVal(n){var t;if(n===1)return CRS.vduo===1?'一個人一台':'兩個人一台';if(n===2){t=vzTp();return t&&t.k==='sayb'?'口說〔基礎〕':t&&t.k==='say5'?'口說〔進階〕':vzSn(t)}if(n===3){t=vzPm(vsPm());return vzSay()&&!t[0]?'只有口說':t[0]==='a3'?'點一下的 19 種':t[2]}if(n===4)return crMin()+' 分鐘';return ''}
function vzHead(){var n=VZN[VZ.p],nm=['','幾個人','題目','玩法','時間','開始'],h='';for(var i=1;i<=5;i++){var st=i===n?'vznow':i<n||(VZ.max||1)>=i?'vzdn':'';
    h+=(i>1?'<i class="vzar">➜</i>':'')+'<button class="vzst '+st+'" data-vzst="'+i+'"'+(st?'':' disabled')+'><em>'+(st==='vzdn'?'✔':i)+'</em><span><b>'+nm[i]+'</b>'+(st&&i<5?'<small>'+esc(vzVal(i))+'</small>':'')+'</span></button>'}
  return '<div class="vzhd"><div class="vzti"><b>⚔️ 左右對戰</b><small>'+esc(H.cls)+' 班</small></div><div class="vzsts">'+h+'</div><button class="vzx" id="crback2" aria-label="離開">✕</button></div>'}
/* 下面：上一步在左、中間寫著選好的遊戲、唯一的黃色按鈕在右 */
function vzFoot(){var last=VZ.p==='go',how=vzHow(),show=(VZ.p==='how'&&(how==='four'||how==='stk')&&!vzSay())||VZ.p==='game'||VZ.p==='six',g=vzPm(vsPm()),tr=vzTry(vsPm());
  return '<div class="vzft"><button class="vzbk" data-vzgo="back">◀ '+(VZ.p==='who'?'回設定':'上一步')+'</button><div class="vzmid">'+
    (show?'<b>'+g[1]+' '+(g[0]==='a3'?'更多遊戲：點一下的 19 種':g[2])+'</b><button class="vzsm" data-vzov="demo">▶ 看動畫</button>'+(tr?'<a class="vzsm" href="'+tr+'" target="_blank" rel="noopener">🎮 老師先玩玩看（不算分）</a>':''):last?'<span id="crmsg" class="vzmsg"></span><button class="vzsm" data-vzov="set">⚙️ '+(vzSay()?'更多設定':vsVn()+' 題・一題 '+(CRS.vqs||15)+' 秒')+'</button><button class="vzsm" data-vzov="rule">❓ 怎麼算分</button>':'')+'</div>'+
    (last?'<button class="vznx" id="crstart">▶ 開始</button>':'<button class="vznx" data-vzgo="next">下一步 ▶</button>')+'</div>'}
/* 試玩 ＝ 剛剛選的那一種（不用登入、不記成績）*/
function vzTry(p){return p==='me'?VZH+'?g='+vsTg():p==='a3'?'../listen/2026-12-24_A3/index.html':VZU+'?try='+(p||'four')+'&g='+vsTg()}
/* 一張卡 */
function vzCard(at,on,pic,nm,sm,cl){return '<button class="vzc'+(on?' vzon':'')+(cl?' '+cl:'')+'" '+at+'>'+(pic||'')+'<b>'+nm+'</b>'+(sm?'<small>'+sm+'</small>':'')+(on?'<i class="vzok">✔</i>':'')+'</button>'}
function vzQ(t,r){return '<div class="vzq"><h2>'+t+'</h2>'+(r||'')+'</div>'}
var VZP={
  who:function(){var d=CRS.vduo===1?1:2,f=function(n){return '<img src="../saypic/'+n+'.webp" alt="">'};
    return vzQ('幾個人用一台平板？')+'<div class="vzg vzg2 vzbig">'+
      vzCard('data-vzduo="2"',d===2,'<span class="vztab vztwo"><u>'+f('girl')+'</u><u>'+f('boy')+'</u></span>','兩個人一台','左邊、右邊比賽')+
      vzCard('data-vzduo="1"',d===1,'<span class="vztab"><u>'+f('boy')+'</u></span>','一個人一台','整個畫面都是自己的')+'</div>'},
  cat:function(){var g=vsTg(),me=vzCat(),q=VZ.q,L=VZC.slice();if(vzIn('etc').length)L.push(['etc',1,'📁','其他',null]);
    var hd=vzQ('要練習什麼？','<div class="vzrt"><label class="vzs">🔎<input id="vzs" type="search" placeholder="找題目" value="'+esc(q)+'" autocomplete="off"></label><span class="vzseg">'+[3,4].map(function(n){return '<button data-vtg="'+n+'" class="'+(g===n?'vzon':'')+'">'+(n===3?'三':'四')+'年級</button>'}).join('')+'</span></div>');
    if(q)return hd+'<div class="vzls" id="vzls">'+vzList(vzFind(q),1)+'</div>';
    return hd+'<div class="vzrows">'+VZR.map(function(r,i){return '<div class="vzrow"><em>'+r+'</em>'+L.filter(function(c){return c[1]===i&&(c[0]==='own'||vzIn(c[0]).length)}).map(function(c){var on=(VZ.c||me)===c[0];
      return '<button class="vzc vzcat'+(on?' vzon':'')+'" data-vzcat="'+c[0]+'"><i>'+c[2]+'</i><b>'+c[3]+'</b>'+(c[0]==='f2'?'<small title="要通關密語">🔑</small>':'')+(on?'<i class="vzok">✔</i>':'')+'</button>'}).join('')+'</div>'}).join('')+'</div>'},
  top:function(){var c=VZC.filter(function(x){return x[0]===VZ.c})[0]||['etc',1,'📁','其他'];return vzQ(c[2]+' '+c[3].replace('<br>','、')+'：哪一個？')+'<div class="vzls">'+vzList(vzIn(VZ.c))+'</div>'},
  lv:function(){return vzQ('🎤 口說：哪一個等級？')+'<div class="vzg vzg2 vzbig">'+vzIn('say').map(function(x){var b=x.k==='sayb';
    return vzCard('data-vtp="'+x.k+'"',CRS.vtp===x.k,'<span class="vzpic"><img src="../saypic/'+(b?'basic':'hard')+'.webp" alt=""></span>',b?'基礎':'進階',b?'平板先唸<br>看著句子說':'原本的 5 題<br>看圖和中文，自己想句子說','vzlvc').replace(/<\/button>$/,'<em class="vzx2">'+(b?'說對':'自己說對')+' ✖'+(b?2:3)+'</em></button>')}).join('')+'</div>'},
  how:function(){var h=vzHow(),sy=vzSay(),im=function(u,n){return '<span class="vzim vzpx" style="background-image:url('+u+')"><span class="vzeq">'+Array(n+1).join('<i>✔</i>')+'</span></span>'};
    return vzQ('怎麼玩？')+'<div class="vzhow'+(sy?' vzsay':'')+'"><div class="vzgp"><em>'+(sy?'🎤 只有口說':'📝 只答題')+'</em><div>'+
      (sy?vzCard('data-vzhow="four"',h==='four','<span class="vzim vzmi"><img src="../saypic/mic.webp" alt=""></span>','只有口說','說完 5 題就結束'):
        vzCard('data-vzhow="four"',h==='four','<span class="vzim vzmi"><span class="vzab"><u>A</u><u>B</u><u class="vzy">C</u><u>D</u></span></span>','四選一','平常用這個')+
        vzCard('data-vzhow="six"',h==='six','<span class="vzim vzmi"><span class="vzab vzsix"><u>🐾</u><u>⭕</u><u>🔍</u><u>🚂</u><u>☄️</u><u>🔀</u></span></span>','答題小遊戲','找錯字、排句子…'))+
      '</div></div><div class="vzgp vzwar"><em>⚔️ '+(sy?'口說':'答題')+'＋對戰</em><div>'+
      vzCard('data-vzhow="stk"',h==='stk',im('vz/stk.jpg',1),'⚡ '+VSCLIP.G.stk[1],(sy?'說對 1 句':'答對 1 題')+'，出 1 招','vzhi')+
      vzCard('data-vzhow="war"',h==='war',im(VZT+'me_blade.jpg',5),'🎮 3D 對戰',(sy?'說完':'答完')+' 5 題，打 1 場','vzhi')+'</div></div></div>'},
  game:function(){var p=vsPm();return vzQ('玩哪一個遊戲？')+'<div class="vzg vzg5">'+VZG.map(function(g){var pic=g[0]==='me'?vzMix(['me_hoop','me_blade','me_snake','me_drive'].map(function(x){return VZT+x+'.jpg'})):g[0]==='a3'?vzMix(['fish','kick','dragon','tower'].map(function(x){return VZA+x+'.jpg'}),1):'<span class="vzim" style="background-image:url('+VZT+g[0]+'.jpg)"></span>';
    return vzCard('data-vpm="'+g[0]+'"',p===g[0],pic,g[1]+' '+g[2],'','vztile')}).join('')+'</div>'},
  six:function(){var p=vsPm();return vzQ('玩哪一個小遊戲？')+'<div class="vzg vzg3">'+VZS.map(function(g){return vzCard('data-vpm="'+g[0]+'"',p===g[0],'<span class="vzim vzmi vzm-'+g[0]+'">'+VZM[g[0]]+'</span>',g[1]+' '+g[2],'','vztile')}).join('')+'</div>'},
  min:function(){var m=crMin(),r=vzMinR();return vzQ('玩幾分鐘？')+'<div class="vzg vzg5 vznum">'+[5,8,10,15,20].map(function(n){return vzCard('data-crmin="'+n+'"',m===n,'<strong>'+n+'</strong>','分鐘',r===n?'建議':'')}).join('')+'</div><p class="vzp">'+(vzSay()?'兩個人說完 5 題，大約 6～9 分鐘'+(vsPm()?'；說完還要對戰，選 15～20 分鐘':''):'目標 '+vsVn()+' 題；時間還沒到，會繼續出題')+'</p>'},
  /* 最重要的是學生要掃的那一張（老師 2027-01-01：「請空出一個地方，讓學生一掃清晰且大圖的 QR code就進入現場任務。」）➜ 左邊整塊都給它，點一下放到最大；右邊 ＝ 誰登入了 */
  go:function(){return '<div class="vzgo"><button class="vzqr" data-vzqr="1" aria-label="把 QR Code 放到最大">'+qrSVG(stuURL())+'</button><div class="vzgr"><div class="vzq"><h2>📱 掃 QR Code 登入</h2><button class="vzsm" data-vzqr="1">🔍 放到最大</button></div><div id="crwho" class="vzwho"></div></div></div>'}
};
/* 每一場換一種 ＝ 四張小圖拼在一起 */
function vzMix(L,z){return '<span class="vzim vzmix'+(z?' vzz':'')+'">'+L.map(function(u){return '<u style="background-image:url('+u+')"></u>'}).join('')+'</span>'}
/* 建議幾分鐘 ＝ 以前一打開就選好的那一個 */
function vzMinR(){return vsVn()>=20||vzSay()?15:10}
/* 主題清單：同一個主題有〔基礎〕〔進階〕兩種 ➜ 排在同一行，變成兩顆按鈕 */
function vzList(L,all){var S=[],by={},h='';L.forEach(function(x){var s=all?'':x.sec;if(!by[s]){by[s]=[];S.push(s)}by[s].push(x)});
  if(!L.length)return '<p class="vzp">🔎 找不到，換一個字再找</p>';
  S.forEach(function(s){if(S.length>1)h+='<h3>'+esc(vzT(s).replace(/（.*$/,''))+'</h3>';var seen={};h+='<div class="vzl">';by[s].forEach(function(x){if(seen[x.k])return;var m=/^(🟢|🔵) (基礎|進階)｜(.*)$/.exec(x.nm),mate=m&&by[s].filter(function(y){return y!==x&&y.nm.replace(/^(🟢|🔵) (基礎|進階)｜/,'')===m[3]&&/^(🟢|🔵)/.test(y.nm)})[0];
      var bt=function(y,t){var on=CRS.vtp===y.k;return '<button class="vzlv'+(on?' vzon':'')+'" data-vtp="'+esc(y.k)+'">'+(on?'✔ ':'')+t+'</button>'};
      if(mate){seen[mate.k]=1;var n=vzNm({nm:m[3]}),b=/基礎/.test(x.nm)?x:mate,a=b===x?mate:x;h+='<div class="vzli vztwo'+(CRS.vtp===a.k||CRS.vtp===b.k?' vzon':'')+'"><span><b>'+esc((n[0]?n[0]+' ':'')+n[1])+'</b></span>'+bt(b,'基礎')+bt(a,'進階')+'</div>';return}
      var n1=vzNm(x),on=CRS.vtp===x.k;h+='<button class="vzli'+(on?' vzon':'')+'" data-vtp="'+esc(x.k)+'"><span><b>'+esc((n1[0]?n1[0]+' ':'')+n1[1])+'</b>'+(n1[2]?'<small>'+esc(n1[2])+'</small>':'')+'</span>'+(on?'<i class="vzok">✔</i>':'')+'</button>'});h+='</div>'});
  return h}
function vzFind(q){var k=String(q).replace(/\s+/g,'').toLowerCase();return vzL().filter(function(x){return (x.sec+x.nm).replace(/\s+/g,'').toLowerCase().indexOf(k)>=0})}
/* 蓋在上面的小視窗：看動畫、怎麼算分 */
function vzOv(){if(!VZ.ov)return '';var p=vsPm(),g=vzPm(p),t='',b='';
  if(VZ.ov==='demo'){t=g[1]+' '+(p==='a3'?VSCLIP.G.a3[1]:g[2]);b='<div class="vzdm">'+VSCLIP.html(p,'../vs/clip/',typeof VZPM!=='undefined'&&VZPM.a3)+'<div><p>'+VSCLIP.G[p||'four'][2].replace(/，/g,'<br>')+'</p>'+(p==='stk'?'<small>✔ 答對 1 題 ➜ 出 1 招</small>':vzHow()==='war'?'<small>✔✔✔✔✔ 答完 5 題 ➜ 打 1 場</small>':'')+(vzTry(p)?'<a class="vzsm" href="'+vzTry(p)+'" target="_blank" rel="noopener">🎮 老師先玩玩看（不算分）</a>':'')+'</div></div>'}else if(VZ.ov==='set'){t='⚙️ 更多設定';b=vzSet()}else{t='❓ 怎麼算分';b='<div class="vzru">'+vzRule()+'</div>'}
  return '<div class="vzov"><div class="vzbx'+(VZ.ov==='demo'?' vzbw':'')+'"><div class="vzbt"><b>'+t+'</b><button class="vzx" data-vzov="">✕</button></div>'+b+'</div></div>'}
/* ⚙️ 更多設定：平常不用改 */
function vzSet(){var o=function(at,on,t){return '<button '+at+' class="'+(on?'vzon':'')+'">'+(on?'✔ ':'')+t+'</button>'},row=function(i,n,h){return '<div class="vzsr"><b>'+i+' '+n+'</b><span class="vzso">'+h+'</span></div>'},sk=typeof waSkip==='function'&&waSkip();
  return (vzSay()?'':row('🎯','一個人幾題',[10,15,20,25].map(function(n){return o('data-vvn="'+n+'"',vsVn()===n,n+' 題')}).join(''))+row('⌛','一題幾秒',[10,12,15,20,25].map(function(n){return o('data-vqs="'+n+'"',(CRS.vqs||15)===n,n+' 秒')}).join('')))+
    row('🔊','大螢幕唸正確答案',o('data-vztg="say1"',!!H.say,'開')+o('data-vztg="say0"',!H.say,'關'))+row('🔍','結束先看全班錯題',o('data-vztg="wa1"',!sk,'開')+o('data-vztg="wa0"',sk,'關'))}
/* 口說怎麼算分（老師 2027-01-01：基礎 ✖2、進階 ✖3、高階 ✖4；再說一次說對 ＝ 加一半）。算法只寫在 score/_say.js 的 pts() */
function vzRule(){var r=function(i,t,n){return '<div class="vzrr"><i>'+i+'</i><span>'+t+'</span><b>'+n+'</b></div>'};
  if(say5()){var b=sayB(),k=b?2:3;return r('⭐',b?'說對':'自己說對（沒有按提示）','10 分 ✖ '+k+' ＝ '+k*10+' 分')+(b?'':r('💡','按了提示，說對','10 分'))+r('🔁','說錯 ➜ 聽 3 次 ➜ 再說一次，說對','＋5 分')+r('🤐','10 秒沒有說','0 分')+'<p>一個人說 5 句，滿分 <b>'+k*50+' 分</b>，列入正式成績。'+(b?'想再聽一次，不扣分。':'')+'平板聽不清楚 ➜ 換一個字再說一次，不扣分。</p>'}
  return '<p>🏆 全班排行榜：先比 <b>正確率</b>，一樣再比 <b>正確＋快</b>。</p><p>📈 進步排行榜：跟自己最近 3 次比。</p><p>🔒 兩個人的題目一定不同，正確答案也不同。</p><p>⚔️ 對戰的輸贏不算成績。</p>'}
/* 畫出來 */
function vzDraw(){var k=H.cls+'|'+(CRS.cfg?1:0);if(VZ.on!==H.cls){VZ.on=H.cls;VZ.p='who';VZ.max=1;VZ.c='';VZ.q='';VZ.ov=''}
  if(CRS.vtp&&!vzTp())CRS.vtp='';if(vzSay()&&vzHow()==='six')CRS.vpm='';VZ.max=Math.max(VZ.max||1,VZN[VZ.p]);
  if(VZ.p!=='go'&&CRS.wst){CRS.wst();CRS.wst=null;clearInterval(CRS.wtm)}
  var b=$('#vz .vzls'),y=b?b.scrollTop:0,o=VZ.dp===VZ.p;$('#hcr .in').innerHTML='<div id="vz" class="vzpg-'+VZ.p+'">'+vzHead()+'<div class="vzbd'+(o?'':' vzin')+'">'+VZP[VZ.p]()+'</div>'+vzFoot()+vzOv()+'</div>';
  b=$('#vz .vzls');if(b){if(o)b.scrollTop=y;else{var s=b.querySelector('.vzon');if(s&&s.offsetTop>b.clientHeight-60)b.scrollTop=s.offsetTop-b.clientHeight/2}}
  VSCLIP.run($('#vz .vzdm'));vzFit();VZ.dp=VZ.p;if(VZ.p==='go')crWhoStart()}
/* 上面那一排的字放不下 ➜ 字小一點（最小 15 像素）*/
function vzFit(){[].forEach.call(document.querySelectorAll('#vz .vzst small,#vz .vzc.vztile b'),function(e){var f=parseFloat(getComputedStyle(e).fontSize),n=0;while(e.offsetWidth&&e.scrollWidth>e.clientWidth&&n++<9&&f*(1-n*.05)>=15)e.style.fontSize=(f*(1-n*.05))+'px'})}
var vzOld=crDraw;
crDraw=function(){if(CRS.set!=='vs'||CRS.cls!==(H.cls||'')){vzOld();if(CRS.set!=='vs'){VZ.on='';return}}if(!crSets().some(function(x){return x[0]==='vs'})){vzOld();return}vzDraw()};
/* 上一步、下一步 */
function vzNext(){var p=VZ.p,c,n;if(p==='who')return 'cat';if(p==='cat'){if(VZ.q)return CRS.vtp?'how':'cat';c=VZ.c||vzCat();VZ.c=c;if(c==='own'){CRS.vtp='';return 'how'}n=vzIn(c);if(!n.some(function(x){return x.k===CRS.vtp}))CRS.vtp=n[0].k;return n.length===1?'how':c==='say'?'lv':'top'}
  if(p==='top'||p==='lv')return 'how';if(p==='how'){n=vzHow();return n==='war'?'game':n==='six'?'six':'min'}if(p==='game'||p==='six')return 'min';if(p==='min')return 'go';return 'go'}
function vzBack(){var p=VZ.p,c=vzCat(),h;if(p==='cat'){if(VZ.q){VZ.q='';return 'cat'}return 'who'}if(p==='top'||p==='lv')return 'cat';if(p==='how'){VZ.c=c;return c==='own'||vzIn(c).length<2?'cat':c==='say'?'lv':'top'}if(p==='game'||p==='six')return 'how';if(p==='min'){h=vzHow();return h==='war'?'game':h==='six'?'six':'how'}return p==='go'?'min':'who'}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#vz [data-vzqr]'))qrBig(true)});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#vz [data-vzgo],#vz [data-vzst],#vz [data-vzduo],#vz [data-vzcat],#vz [data-vzhow],#vz [data-vztg],#vz [data-vzov]');if(!b)return;var v;
  if((v=b.getAttribute('data-vzduo')))CRS.vduo=+v;
  else if((v=b.getAttribute('data-vzcat')))VZ.c=v;
  else if((v=b.getAttribute('data-vzhow'))){if(v!==vzHow()){var o=vsPm();if(vzHow()==='six')VZ.six=o;if(vzHow()==='war')VZ.war=o;CRS.vpm=v==='four'?'':v==='stk'?'stk':v==='six'?VZ.six||'auto':VZ.war||'me'}}
  else if((v=b.getAttribute('data-vztg'))){if(/^say/.test(v)){H.say=v==='say1'?1:0;try{localStorage.setItem('lv_say',H.say?'1':'0')}catch(x){}if(!H.say)LV.stopSay()}else try{localStorage.setItem('cr_skipwa',v==='wa0'?'1':'0')}catch(x){}}
  else if(b.hasAttribute('data-vzov'))VZ.ov=b.getAttribute('data-vzov');
  else if((v=b.getAttribute('data-vzst'))){VZ.p=['','who','cat','how','min','go'][+v];VZ.c='';VZ.q=''}
  else if((v=b.getAttribute('data-vzgo'))){if(v==='back'&&VZ.p==='who'){setDraw();scr('hset');return}VZ.p=v==='next'?vzNext():v==='back'?vzBack():v}
  crDraw()});
document.addEventListener('input',function(e){if(e.target&&e.target.id==='vzs'){VZ.q=e.target.value;var p=e.target.selectionStart;crDraw();var i=$('#vzs');if(i){i.focus();try{i.setSelectionRange(p,p)}catch(x){}}}});
