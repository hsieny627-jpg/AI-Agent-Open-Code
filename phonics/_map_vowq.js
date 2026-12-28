/* ⚡ 快速複習（老師 2026-12-27 訊息 118：「每一頁增加『快速複習』的功能按鈕。按下去之後，每一頁以明快的步調，逐頁自動播放的方式[有暫停的按鈕]，最重要的是：請以有趣 創意 秒懂動畫方式 複習統整 那一頁的重點。」）
 * 不問、不等：一頁演完停 1.5 秒自己到下一頁（老師訊息 119：不可以太快；動畫中間的空檔也放慢 1.35 倍），到這個主題的最後一頁停住。聲音檔照原本的速度，**不加快**，只把空檔變短；一個字母的聲音只唸一次。
 * 6 種動畫：合體（兩個注音撞在一起變成一個聲音）、翻牌（聲音翻過來 ＝ 字母）、拉霸（只有母音在轉，字就變了）、飛字（字母一個一個飛進來，拼成一個字）、發牌（一個聲音發出好幾種寫法）、輸送帶（母音後面換掉 ➜ 唸法變了）。
 * 每一種最後都排成一排（下面的架子）＝ 這一頁的重點一次看完。只有柔和的光，不閃。 */
const q9box=(B,n,h)=>{B.innerHTML='<div class="q9"><div class="q9m"></div><div class="q9s n'+n+'">'+h+'</div></div>';return qs(B,'.q9m')};
async function q9fly(T,el,slot){if(!T.FA){const a=el.getBoundingClientRect(),b=slot.getBoundingClientRect();el.style.transition='transform .3s cubic-bezier(.5,0,.4,1)';el.style.transform='translate('+(b.left+b.width/2-a.left-a.width/2).toFixed(0)+'px,'+(b.top+b.height/2-a.top-a.height/2).toFixed(0)+'px) scale('+Math.min(1,b.height/Math.max(1,a.height)).toFixed(2)+')';await T.w(300)}slot.classList.add('in');el.style.visibility='hidden'}
async function q9wave(T,B){for(const e of qsa(B,'.q9i')){e.classList.add('jp');await T.w(100)}await T.w(420)}
/* 1 合體 */
async function q9A(B,T,F){const L=F.L,M=q9box(B,L.length,L.map(x=>'<div class="q9i" data-au="s_'+x[0]+'">'+tileHTML(x[0])+'</div>').join('')),S=qsa(B,'.q9i');T.c(F.f?'5 個母音字母，5 個聲音':'注音合在一起 ＝ 一個聲音');
 for(let i=0;i<L.length;i++){const x=L[i],z=x[1];M.innerHTML='<div class="q9j">'+(F.f?'<span class="k8l r1 t"><span class="vwx">'+vwSp(x[2],x[0])+'</span></span>':z.map((c,k)=>'<span class="tl z1 '+(z.length<2?'t':k?'r':'l')+'">'+c+'</span>').join(''))+'<i class="q9o"></i><div class="q9t">'+tileHTML(x[0])+'</div></div>';await T.w(430);qs(M,'.q9j').classList.add('go');await T.s('s_'+x[0],160);await q9fly(T,qs(M,'.q9t'),S[i])}
 M.innerHTML='';await q9wave(T,B)}
/* 2 翻牌：L ＝ [[正面, 背面, 聲音檔, 架子上的樣子], …] */
async function q9F(B,T,L,c){const M=q9box(B,L.length,L.map(x=>'<div class="q9i" data-au="'+x[2]+'">'+x[3]+'</div>').join('')),S=qsa(B,'.q9i');T.c(c);
 for(let i=0;i<L.length;i++){const x=L[i];M.innerHTML='<div class="q9f"><div class="q9c"><div class="fr">'+x[0]+'</div><div class="bk">'+x[1]+'</div></div></div>';await T.w(230);if(!x[4])await T.s(x[2],80);qs(M,'.q9c').classList.add('on');await T.w(x[4]?260:620);if(x[4])await T.s(x[2],160);await q9fly(T,qs(M,'.q9f'),S[i])}M.innerHTML='';await q9wave(T,B)}
const q9L=(B,T,F)=>q9F(B,T,F.L.map(x=>[tileHTML(x[0]),'<span class="vwx">'+vwSp(x[2],x[0])+'</span>','s_'+x[0],tileHTML(x[0])+'<span class="vwx">'+vwSp(x[2],x[0])+'</span>']),'聲音翻過來 ＝ 字母'),
 q9N=(B,T,m)=>q9F(B,T,VWL.map(l=>['<b class="q9b">'+l+'</b>',tileHTML(m[l]),'s_'+m[l],'<b class="q9b">'+l+'</b>'+tileHTML(m[l]),1]),m===VWN?'每個母音字母的名字':'每個母音字母的聲音');
/* 3 拉霸：只有母音在轉 */
async function q9Wd(B,T,F){const L=F.L,M=q9box(B,L.length,L.map(x=>'<div class="q9i" data-au="'+k8au(x[3])+'">'+vwTx(k8sp(x[3]))+'</div>').join('')),S=qsa(B,'.q9i');T.c(L.every(x=>/^b/.test(k8sp(x[3]))&&x[3]!=='bee')?'只換母音，字就不一樣了':'換一個母音，就是另一個字');
 for(let i=0;i<L.length;i++){const x=L[i];M.innerHTML='<div class="q9w"><div class="q9k">'+tileHTML(x[0])+'</div><div class="q9g">'+k8gap(k8sp(x[3])).replace('class="hid"','class="rl"')+'</div></div>';const r=qs(M,'.rl');if(r)r.innerHTML='<span class="st">'+['o','i','a','u','e'].filter((c,j)=>j!==i%5).slice(0,3).map((c,j)=>'<b class="o" style="top:'+(-1.2*(j+1)).toFixed(2)+'em">'+c+'</b>').join('')+r.innerHTML+'</span>';await T.w(640);qs(M,'.q9w').classList.add('go');await T.s(k8au(x[3]),200);await q9fly(T,qs(M,'.q9g'),S[i])}M.innerHTML='';await q9wave(T,B)}
/* 4 飛字：一個聲音一個聲音飛進來 ➜ 合起來 ➜ 圖和中文 ➜ 再唸一次（老師訊息 100、112）*/
async function q9One(B,T,w,t,c){const P=pcV(w);B.innerHTML='<div class="vwws k8d q9n">'+vwWd(w)+'</div>';const wh=qs(B,'.vww');wh.classList.add('q9x');qsa(wh,'.bx').forEach((e,i)=>e.classList.add('d'+i%4));vwWFit(B);if(c)T.c(c);await T.w(200);await vwSpell(B,T,P,t,w,1);T.c((c?c+'　':'')+'<b class="k8en">'+w+'</b>');await vwAll(B,T,P.au,qsa(B,'.vwwd .bx'))}
/* 課本單字：這個字的母音為什麼這樣唸（一句話）*/
function q9why(w){const v=(VWW[w]||[]).filter(x=>x[2]).pop();return v?'後面是 <b>'+VWR[v[2]][0]+'</b> ➜ '+vwSay(VWR[v[2]][1]):''}
/* 5 發牌：一個聲音，好幾種寫法 */
async function q9E(B,T,t,L){B.innerHTML='<div class="q9 dl"><div class="q9k">'+tileHTML(t)+'</div><div class="q9d n'+L.length+'">'+L.map(c=>'<div class="q9e" data-au="'+k8au(c[1])+'"><span class="vwx ls">'+vwSp(c[0],t)+'</span><div class="k8i">'+vwPic(c[1])+'</div>'+vwTx(k8sp(c[1]))+'</div>').join('')+'</div></div>';T.c('一個聲音，'+L.length+' 種寫法');const C=qsa(B,'.q9e');await T.w(260);await T.s('s_'+t,120);for(const e of C){e.classList.add('in');await T.w(260);e.classList.add('hot');await T.s(e.dataset.au,160);e.classList.remove('hot')}await T.w(350)}
/* 6 輸送帶：母音後面換掉 ➜ 唸法就變 */
async function q9W(B,T,L,c){const M=q9box(B,L.length,L.map(x=>'<div class="q9i" data-au="'+k8au(x[0])+'">'+vwTx(k8sp(x[0]))+tileHTML(x[1])+'</div>').join('')),S=qsa(B,'.q9i');T.c(c||'看母音的後面，就知道怎麼唸');
 for(let i=0;i<L.length;i++){const x=L[i];M.innerHTML='<div class="q9w bt"><div class="q9k">'+tileHTML(x[1])+'</div><div class="q9g">'+vwTx(k8sp(x[0]))+'</div></div>';await T.w(380);qs(M,'.q9w').classList.add('go');await T.s('s_'+x[1],140);if(x[2]!==0){T.c(x[2]?k8in(x[2]):c);await T.s(k8au(x[0]),180)}await q9fly(T,qs(M,'.q9g'),S[i])}M.innerHTML='';await q9wave(T,B)}
