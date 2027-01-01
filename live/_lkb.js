/* live/_lkb.js — 🔒 上鎖／🔓 開鎖：大螢幕右上角那一顆大鎖頭（2027-01-01；總清單 1-21；計畫 live/2027-01-01_上鎖開鎖_計畫.md）
   老師原話：「點擊「上鎖」(「上鎖」必須是秒懂，大按鈕的 icon) : 全班每一位學生iPad平板 同一時間 畫面全鎖…學生必須等到老師點擊 : [開鎖]…或是等到[全班錯題分析]以及[頒獎典禮]--完全結束之後，學生iPad畫面才能自動解鎖。」
   選了班級以後，每一頁都在同一個地方（密碼頁沒有）。寫在雲端 rooms/0班/cr（平板 ＝ live/_xlive_rt.js 的 XEND）：
     lk ＝ {on:1, t:按的時間}：老師按〔上鎖〕➜ 平板整片蓋住、時間停住（這裡的時鐘也停）；lk 拿掉 ＝ 打開（做到一半的先 3、2、1）
     ul ＝ 0：這一場結束了，平板一直鎖著（看錯題分析、頒獎）；ul ＝ 1：全部結束、或老師按〔開鎖〕➜ 平板自己回等待頁
     left ＝ 還剩多久，鎖住的時候不會變少
   rooms/0班/hb ＝ 現在的時間，每 30 秒寫一次：老師的電腦關掉 10 分鐘 ➜ 平板自己打開。
   AI 自己決定的（老師沒說過，已經告訴老師）：最後一個頒獎典禮演完 15 秒自動開鎖；問卷的時候按〔上鎖〕＝ 停止問卷。
   量測 node live/_verify_lkb.js */
var LKB=(function(){
  var B=null,room='',ready=0,lk=0,end=0,mine=0,n=0,bad=0,wr=0,cd=0,cdT=0,rsT=0,qz=0,last1=0,hT=0,lT=0,nT=0,tap=0,fake=0,pn=0;
  function NB(x){return typeof x==='number'&&isFinite(x)}
  function P(){return 'rooms/'+room+'/'}
  /* 正在作答的那一場（時間到、結束以後 ＝ 沒有）*/
  function run(){var c=CRS.cfg;return H.scr==='hcrr'&&c&&c.on&&!c.fin&&!CRS.ended?c:null}
  function locked(){return !!(lk||end)&&!CRS.fbStop}
  function send(p,no){var r=room;wr=Date.now();bad=0;if(window.PICK){draw();return Promise.resolve(true)}pn++;draw();return LDB.must('PATCH',P()+'cr',p,6).then(function(ok){pn--;wr=Date.now();if(!ok&&r===room){bad=1;if(no)no()}draw();return ok})}
  /* 時鐘：鎖住就停；開鎖以後平板先演 3、2、1，這裡晚 2.5 秒才接著走 */
  function hold(on,ms){clearTimeout(rsT);
    if(on){if(run()&&!CRS.hold)CRS.hold=Date.now();if(H.scr==='hq'&&!H.pz&&!$('#hctl2').hidden){qz=1;$('#hpz').click()}return}
    rsT=setTimeout(function(){if(CRS.hold){CRS.t0+=Date.now()-CRS.hold;CRS.hold=0}if(qz){qz=0;if(H.pz&&$('#hpz'))$('#hpz').click()}},ms||0)}
  function stopCd(){clearTimeout(cdT);cd=0}
  function lock(){var t=Date.now(),c=run(),p={lk:{on:1,t:t}};if(CRS.fbStop){CRS.fbStop();draw();return}
    lk=t;n=fake=0;stopCd();hold(1);if(c&&c.d)p.left=Math.round(crLeft());send(p,function(){if(lk===t){lk=0;hold(0)}});count()}
  function open(){var c=run(),p={lk:null},t=lk;if(end){free();return}if(!lk)return;lk=0;stopCd();if(c&&c.d)p.left=Math.round(crLeft()+2500);hold(0,c?2500:700);send(p,function(){if(!lk){lk=t;hold(1)}})}
  /* 這一場的鎖整個打開 ➜ 學生回等待頁 */
  function free(){end=lk=last1=0;stopCd();hold(0);if(CRS.cfg)CRS.cfg.rel=1;return send({on:0,ul:1,lk:null})}
  /* 全部的頒獎典禮都演完了 ➜ 15 秒以後自動開鎖（老師按別的、再看一次 ＝ 先不開）*/
  function last(){if(!(end||lk))return;stopCd();last1=1;cd=window.__LKFAST?3:15;(function f(){draw();cdT=setTimeout(function(){if(document.getElementById('wa98')){stopCd();draw();return}cd--;if(cd<=0){cd=0;last1=0;open();return}f()},1000)})()}
  /* 幾台鎖好了 */
  function count(){clearTimeout(nT);if(!locked()||!room)return;var r=room,t=lk||end;if(window.PICK){fake=Math.min(24,fake+5);n=fake;draw();nT=setTimeout(count,260);return}
    LDB.get(P()+'lk').then(function(v){if(r!==room||t!==(lk||end))return;v=v||{};n=Object.keys(v).filter(function(k){return v[k]===t}).length;draw()},function(){}).then(function(){if(r===room)nT=setTimeout(count,1500)})}
  function beat(){if(room&&ready&&!window.PICK)LDB.set(P()+'hb',Date.now())}
  /* 雲端現在是不是鎖著（大螢幕重新整理、老師有兩台電腦都開著大螢幕）。昨天忘了開鎖（心跳停了 10 分鐘以上）➜ 先清掉 */
  function look(){if(!room||pn||window.PICK)return;var r=room,w0=wr,g=ready?Promise.resolve(Date.now()):LDB.get(P()+'hb');
    Promise.all([LDB.get(P()+'cr'),g]).then(function(a){if(r!==room||pn||w0!==wr)return;var v=a[0]||{},k=v.lk&&v.lk.on&&NB(v.lk.t)?v.lk.t:0,e=v.ul===0&&NB(v.t)&&(!v.on||(v.fin===1&&v.set!=='az'))?v.t:0;
      if(!ready){ready=1;if((k||e)&&!(NB(a[1])&&Date.now()-a[1]<6e5)){send(e?{on:0,ul:1,lk:null}:{lk:null});beat();return}beat()}
      if(run()&&!!k!==!!lk)hold(k?1:0,2500);lk=k;if(!(mine&&end===e)){end=e;mine=0}draw();if(locked())count()},function(){})}
  function el(){if(B)return B;B=document.createElement('button');B.id='lkb';B.type='button';B.hidden=true;document.body.appendChild(B);
    B.addEventListener('click',function(e){e.stopPropagation();if(Date.now()-tap<500)return;tap=Date.now();B.blur();if(locked())open();else lock()});return B}
  function draw(){var b=el(),on=!!(room&&H.cls&&H.scr&&H.scr!=='hpw'&&(window.PICK||LDB.on())),L=locked(),h;if(b.hidden===on)b.hidden=!on;document.body.classList.toggle('lkbon',on);if(!on)return;
    var sm=bad?'沒連上，再按':!L?'':cd?cd+' 秒後自動':n?n+' 台鎖好了':'';h=(L?1:0)+'|'+sm;if(b.__h===h)return;var p=b.__h;b.__h=h;b.className=(L?'op':'cl')+(sm?' s2':'')+(bad?' bad':'');
    if(!p||p.charAt(0)!==h.charAt(0))b.innerHTML='<i>'+LVLOCK(L?1:0)+'</i><span><b>'+(L?'開鎖':'上鎖')+'</b><small></small></span>';b.querySelector('small').textContent=sm;b.setAttribute('aria-label',L?'開鎖：全班的平板打開':'上鎖：全班的平板鎖住')}
  setInterval(function(){var r=H.cls?LV.room(H.cls):'',now=Date.now();
    if(r!==room){if(room&&(lk||end)&&!window.PICK)LDB.must('PATCH',P()+'cr',end?{on:0,ul:1,lk:null}:{lk:null},6);stopCd();clearTimeout(rsT);CRS.hold=0;room=r;ready=lk=end=n=bad=last1=0;hT=now;lT=now;if(r)look()}   /* 換班 ➜ 上一班先打開 */
    if(room&&now-hT>30000){hT=now;beat()}
    if(room&&now-lT>3000){lT=now;look()}
    if(end&&mine&&H.scr!=='hcrr')free();   /* 離開這一場的畫面 ＝ 結束了 */
    if(last1&&!cd&&!document.getElementById('wa98'))last();
    draw()},400);
  /* 頒獎典禮那幾頁按了別的按鈕 ➜ 自動開鎖先停 */
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#vsgrow button,#cacer button,#crgl button,#lvgrow button');if(!t||!last1)return;stopCd();if(!t.hasAttribute('data-wa98'))last1=0;draw()},true);
  return {start:function(){clearTimeout(rsT);stopCd();CRS.hold=0;lk=end=n=last1=qz=0;wr=Date.now();draw()},
    /* 時間到：平板鎖起來，一直到全部結束。A～Z 時間到以後還有第二次 ➜ 不鎖 */
    up:function(c){clearTimeout(rsT);stopCd();CRS.hold=0;lk=0;if(c.set!=='az'){end=c.t;mine=1;n=0}send({fin:1,left:0,lk:null,ul:0});count()},
    /* 老師按〔⏹ 結束〕：限時的任務 ＝ 分析、頒獎都看完了 ➜ 開鎖；沒有限時的 ＝ 現在才要看結果 ➜ 先鎖著 */
    end:function(c){if(c.fin||c.rel){free();return}clearTimeout(rsT);stopCd();CRS.hold=0;lk=0;end=c.t;mine=1;n=0;send({on:0,ul:0,lk:null});count()},
    free:function(){return room?free():Promise.resolve(true)},last:last,draw:draw,st:function(){return {room:room,lk:lk,end:end,n:n,cd:cd,ready:ready,bad:bad}}}
})();
