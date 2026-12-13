/* live/_lb.js — 2026-12-13 第一百一十四次 老師 6：⚡ 現場任務 的 學習 遊戲（🔤 字母 的 聲音 A～Z、🗺️ 拼音 地圖 的 遊戲、🏁 CVC 25 題…）
 * 做完 第一次＋把 錯題 的 正確 發音 聽完 以後，最後 畫面 ＝ [1] 本班 即時 排行榜（rooms/班/crp，每 2 秒 更新）[2]〔🔁 再一次〕（立刻 同 一個 主題 第二次）。
 * 〔再玩一次〕〔玩其他遊戲〕不 出現（老師：嚴禁）。只寫 ES5。
 * 用法：LB.show(放在 哪裡, {room:'0304', t:老師 這一場 的 t, id:'30412', again:function(){…}})。
 * 名次：💯 正確率 高 ➜ 對 的 題數 多 ➜ ⭐ 遊戲 積分 高；只 算 這 一場（t 一樣）。學生 平板 只 寫 號碼（沒有 姓名）。 */
var LB=(function(){
  var css='.lbw{width:min(860px,96vw);margin:10px auto 0;display:flex;flex-direction:column;align-items:center;gap:10px}'+
    '.lbw h3{margin:0;font-size:clamp(26px,3.8vh,36px);color:#FFE38A}.lbw .lbs{font-size:clamp(18px,2.4vh,22px);color:#C9D4FF}'+
    '.lbt{width:100%;display:flex;flex-direction:column;gap:6px}.lbr{display:grid;grid-template-columns:2.2em 1fr 5.2em 4.6em;align-items:center;gap:8px;padding:6px 14px;border-radius:16px;background:#1E2550;border:2px solid #34407E;font-size:clamp(20px,2.9vh,28px);color:#fff;text-align:left}'+
    '.lbr .rk{font-weight:800;text-align:center}.lbr .ac{font-weight:800;color:#7CF2B0;text-align:right}.lbr .ok{color:#C9D4FF;text-align:right;font-size:.85em}'+
    '.lbr.me{background:#3A2E00;border-color:#FFD54A;box-shadow:0 0 0 4px rgba(255,213,74,.25)}.lbr.gap{background:none;border:0;justify-content:center;display:flex;color:#8D97C8;padding:0}'+
    '.lbgo{min-height:84px;min-width:min(420px,90vw);padding:10px 34px;border-radius:26px;border:0;background:linear-gradient(135deg,#2BB673,#14915A);color:#fff;font-size:clamp(30px,4.4vh,42px);font-weight:800;box-shadow:0 8px 24px rgba(20,145,90,.45);cursor:pointer;animation:lbP 1.6s ease-in-out infinite}'+
    '@keyframes lbP{50%{transform:scale(1.05)}}';
  var st=null;function addCss(){if(st)return;st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st)}
  function DB(){return window.__PHLIVE||(typeof LDB!=='undefined'&&LDB.on&&LDB.on()?LDB:null)}
  function nm(id){id=String(id||'');var c=id.slice(0,3),n=id.slice(3);return n?(+n)+' 號':id}
  function rows(v,o){var a=[];for(var k in (v||{})){var x=v[k];if(!x||(o.t!=null&&x.t!=null&&String(x.t)!==String(o.t)))continue;var n=+x.n||0;if(!n)continue;
      a.push({id:k,n:n,ok:+x.ok||0,s:x.s!=null?+x.s:Math.round((+x.ok||0)/n*1000)/10,gp:+x.gp||0})}
    a.sort(function(p,q){return q.s-p.s||q.ok-p.ok||q.gp-p.gp||(p.id<q.id?-1:1)});return a}
  function line(x,i,me){var md=i===0?'🥇':i===1?'🥈':i===2?'🥉':String(i+1);
    return '<div class="lbr'+(x.id===me?' me':'')+'"><span class="rk">'+md+'</span><span>'+nm(x.id)+(x.id===me?'　👈 你':'')+'</span><span class="ac">💯 '+x.s+'%</span><span class="ok">✅ '+x.ok+'／'+x.n+'</span></div>'}
  function paint(box,a,o){var me=String(o.id||''),h='',mi=-1,i;for(i=0;i<a.length;i++)if(a[i].id===me)mi=i;
    for(i=0;i<Math.min(10,a.length);i++)h+=line(a[i],i,me);
    if(mi>=10)h+='<div class="lbr gap">⋯</div>'+line(a[mi],mi,me);
    if(!a.length)h='<div class="lbs">⏳ 等 同學 的 成績…</div>';
    var t=box.querySelector('.lbt');if(t)t.innerHTML=h;var s=box.querySelector('.lbs.cnt');if(s)s.textContent=(mi>=0?'你 是 第 '+(mi+1)+' 名・':'')+'本班 '+a.length+' 人 有 成績（每 2 秒 更新）'}
  function show(host,o){addCss();o=o||{};var w=document.createElement('div');w.className='lbw';w.id='lbw';
    w.innerHTML='<h3>🏆 本班 即時 排行榜</h3><div class="lbs cnt">⏳</div><div class="lbt"></div><button class="lbgo" id="lbAgain">🔁 再一次</button>';
    host.appendChild(w);var stop=0;
    w.querySelector('#lbAgain').onclick=function(){stop=1;if(w.parentNode)w.parentNode.removeChild(w);if(o.again)o.again()};
    if(o.mine)paint(w,[o.mine],o);
    function go(){if(stop||!document.body.contains(w))return;var D=DB();if(!D||!D.get||!o.room){setTimeout(go,2000);return}
      D.get('rooms/'+o.room+'/crp').then(function(v){if(!stop&&document.body.contains(w)){var a=rows(v,o);if(o.mine&&!a.some(function(x){return x.id===String(o.id)}))a=rows(v,o).concat([o.mine]).sort(function(p,q){return q.s-p.s||q.ok-p.ok||q.gp-p.gp});paint(w,a,o)}},function(){}).then(function(){setTimeout(go,2000)},function(){setTimeout(go,2000)})}
    go();return w}
  /* 2026-12-13 第一百一十五次（老師 順序 第 1 件）：⚡ 現場任務 的 其他 學習 遊戲（三、四年級 期中／期末 的 每 一種 遊戲、25／50 題、兩人 一台）
     結束 畫面 一 出現〔再玩一次／再 挑戰 一次〕＋〔換 一個 遊戲／回 大廳〕➜ 等 錯題 聽完（按鈕 解鎖）➜ 那 兩顆 藏 起來，換 成 本班 即時 排行榜＋〔🔁 再一次〕（＝ 原本 的「再 玩」）。
     get() ＝ 現在 是 現場任務 就 回 {room,t,id,mine}，不是 ＝ null（平常 在家 照舊）。 */
  var RA=/再\s*玩\s*一\s*次|再\s*挑戰\s*一\s*次|再\s*玩\s*一\s*回/,RH=/換\s*一\s*個\s*遊戲|回\s*大廳|換\s*遊戲|玩\s*其他\s*遊戲/;
  function auto(get){setInterval(function(){var o=get&&get();if(!o)return;var L=document.querySelectorAll('button');for(var i=0;i<L.length;i++){var b=L[i];
      if(!b.offsetParent||b.closest('.lbw')||b.getAttribute('data-lbx')||!RA.test(b.textContent))continue;var g=b.parentNode;if(!g)continue;
      var hub=[].filter.call(g.querySelectorAll('button'),function(x){return RH.test(x.textContent)});if(!hub.length)continue;if(b.disabled)continue;
      b.setAttribute('data-lbx','1');g.style.display='none';var bb=b;o.again=function(){bb.removeAttribute('data-lbx');g.style.display='';bb.click()};show(g.parentNode,o)}},700)}
  return {show:show,rows:rows,auto:auto}})();
