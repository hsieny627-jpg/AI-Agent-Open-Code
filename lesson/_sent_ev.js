/* lesson/_sent_ev.js — 〔📊 看研究證據〕：按下去，一段秒懂動畫說明研究說了什麼，最後一頁有出處和網址（老師 2026-12-27 訊息 92 第 5、40、41 點）；lesson/_sent.js 把它放進 _sent_rt.js 裡面
   一段 ＝ 幾幕；一幕 ＝ {t:'下面那一句話', ms, h:畫面}。畫面裡：data-at ＝ 幾毫秒以後出現；data-n ＝ 數字從 0 跑到這裡；data-w ＝ 長條多長（%）；data-r ＝ 放哪一列英文（英文字正下方有中文）；data-say ＝ 出現的時候唸
   🔒 數字全部打開原文或摘要核對過（g3sent/2026-12-26_訊息51_查證.md；Robertson 2000、Li & Lei 2022 的摘要 12/27 再核對一次）。不確定的不寫。 */
var EV=(function(){var o=null,i=0,t=0,pz=0,sl=0,tm=0,D=null,said={};
  function rowsIn(root){arr(root.querySelectorAll('[data-r]')).forEach(function(e){var d=D.rows[e.getAttribute('data-r')];if(!d)return;var r=paint(rowEl(d));wds(r).forEach(function(w){w.classList.add('in')});e.appendChild(r)})}
  function draw(){var s=D.sc[i],st=o.querySelector('.evs');said={};t=0;st.innerHTML='<div class="evf">'+s.h+'</div>';rowsIn(st);o.querySelector('.evt').innerHTML=s.t;o.querySelector('.evt').style.display=s.t?'':'none';
    o.querySelector('.evd').innerHTML=D.sc.map(function(_,k){return '<i class="'+(k<i?'ok':k===i?'on':'')+'"></i>'}).join('');o.querySelector('[data-e="p"]').disabled=i===0;o.querySelector('[data-e="n"]').disabled=i===D.sc.length-1;fit();step()}
  /* 放不下就整塊縮小；還有空的地方就放大（老師 2026-12-28：字太小）*/
  function fit(){if(!o)return;var st=o.querySelector('.evs'),f=st.firstChild;if(!f)return;f.style.zoom='';var a=st.clientHeight-8,b=st.clientWidth-8,w=f.scrollWidth;arr(f.children).forEach(function(c){w=Math.max(w,c.offsetWidth,c.scrollWidth)});var k=Math.min(innerHeight<=640&&innerWidth>innerHeight?1.5:1.25,a/f.scrollHeight*.985,b/w*.985);if(k<1||k>1.03)f.style.zoom=Math.max(.4,k).toFixed(3)}
  function step(){var st=o.querySelector('.evs');arr(st.querySelectorAll('[data-at]')).forEach(function(e,k){var at=+e.getAttribute('data-at'),on=t>=at;e.classList.toggle('on',on);if(on&&e.hasAttribute('data-n')){var n=+e.getAttribute('data-n'),p=Math.min(1,(t-at)/1100),v=Math.round(n*(1-Math.pow(1-p,3)));e.textContent=String(v).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
      if(on&&e.hasAttribute('data-w'))e.style.width=e.getAttribute('data-w')+'%';if(on&&e.hasAttribute('data-say')&&!said[k]){said[k]=1;if(!quick())say(e.getAttribute('data-say'),'')}});
    o.querySelector('.evb i').style.width=Math.min(100,t/D.sc[i].ms*100)+'%'}
  function tick(){if(!o||pz)return;t+=50/(sl?1.7:1);step();if(t>=D.sc[i].ms&&i<D.sc.length-1){i++;draw()}}
  function pause(v){pz=v;var b=o.querySelector('[data-e="z"]');b.textContent=pz?'▶ 繼續':'⏸️ 暫停';b.classList.toggle('on',!!pz)}
  function go(k){hush();i=Math.max(0,Math.min(D.sc.length-1,k));pause(0);draw()}
  function close(){if(!o)return;clearInterval(tm);hush();o.parentNode.removeChild(o);o=null;var b=$('#evB');if(b)b.classList.remove('on')}
  function open(d){if(o){close();return}if(A.busy&&!A.pause)$('#cPause').click();clearTimeout(A.at);hush();D=d;i=0;sl=0;
    o=el('div','evxo','<div class="evh"><b>📊 '+esc(d.h)+'</b><button type="button" data-e="x">✖ 關閉</button></div><div class="evs"></div><div class="evt"></div><div class="evb"><i></i></div><div class="evc"><button type="button" data-e="p">⬅ 上一幕</button><button type="button" data-e="z">⏸️ 暫停</button><button type="button" data-e="r">🔁 再播一次</button><button type="button" data-e="s">🐢 慢速</button><button type="button" data-e="n">下一幕 ➡</button></div><div class="evd"></div>');o.id='evxo';document.body.appendChild(o);
    o.onclick=function(e){var b=e.target.closest('button[data-e]');if(!b)return;var k=b.getAttribute('data-e');if(k==='x')close();else if(k==='p')go(i-1);else if(k==='n')go(i+1);else if(k==='r')go(0);else if(k==='z'){pause(pz?0:1);if(pz)hush()}else{sl=sl?0:1;b.classList.toggle('on',!!sl)}};
    pause(0);draw();clearInterval(tm);tm=setInterval(tick,50);var b=$('#evB');if(b)b.classList.add('on')}
  window.addEventListener('resize',function(){if(o)setTimeout(fit,60)});
  return {open:open,close:close,st:function(){return o?{i:i,t:t,n:D.sc.length}:null},go:go,full:function(){/* 量測用：這一幕演完的樣子 */pause(1);t=D.sc[i].ms;step()}}})();
S.EV=EV;
