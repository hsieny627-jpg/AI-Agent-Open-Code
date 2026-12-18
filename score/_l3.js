/* score/_l3.js — 🎧 錯題 聽 3 次 才能 再 一次（2026-12-17 第一百二十四次；全站 學習 遊戲 的「一回 結束」頁 共用）
 * 老師：每 一回 作答 結束 之後，錯題 分析 頁面：每 一題 至少 聆聽 3 次 正確 答案 的 英語 標準 發音，用心 聆聽 完成，才能 解鎖〔再 一次〕。
 * 規格 ＝ score/CLAUDE.md 最上面「第一百二十四次」。只寫 ES5。
 * 用法（網頁）：
 *   L3.run({ host: 放 錯題 列 的 元素（也 用來 判斷「結束頁 還 在 不在 畫面 上」）,
 *            items: [{ el: 已經 有 的 那一列（L3 只 加 ●●● 和〔🔊〕）｜ html: '一列 的 HTML'（L3 自己 畫 一列）,
 *                      say: function(done){ 用 引擎 自己 的 預錄 語音 唸 一次，唸完 done() }, ms: 最久 等 幾 毫秒（預設 9000）,
 *                      btn: 已經 有 的〔🔊〕（L3 接手 它 的 點擊；不給 ＝ L3 自己 加 一顆） }],
 *            lock: [〔再 一次〕這類 按鈕 元素…], note: 提示 要 放 的 元素（不給 ＝ 加 在 host 最後）, noteBefore: 提示 插 在 這個 元素 前面,
 *            stop: function(){ 停掉 正在 唸 的 }, onOpen: function(){ 全部 聽完 } })
 *   其他：lockSel:'選擇器'（之後 才 畫 出來 的 按鈕 也 鎖，點了 也 擋）、hold:1（host 藏起來 ＝ 暫停 不 解鎖；回來 接著 播）、tip:1（鎖住 的 按鈕 上面 多 一行 提示）、reopen:fn（點 提示 ＝ 回去 聽）、alive:fn（回 false ＝ 這一回 結束 了，自己 收掉）
 *   沒有 錯題（items 空）＝ 不鎖、不 顯示。每 一題 自動 連 播 3 次（中間 停 0.5 秒），播完 一次 亮 一顆 燈；按〔🔊〕也 算（播完 才 算、被 打斷 不算）。
 *   防 卡死：每 一次 播放 都 有 安全 計時（ms）；切到 背景 ＝ 暫停，回來 接著 播；結束頁 不在 畫面 上 ＝ 自己 停＋解鎖。
 * 量測：window.__L3FAST ＝ 每 次 播放 ≈ 0.05 秒（不 真的 唸）。 */
const css = `
.l3r{display:flex;align-items:center;gap:12px;margin:8px auto;padding:10px 14px;border-radius:18px;background:#14204A;border:3px solid #34407E;color:#fff;font-size:clamp(22px,3vh,30px);font-weight:700;text-align:left;max-width:min(900px,96vw);box-sizing:border-box}
.l3r>.l3h{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}
.l3on{outline:4px solid #FFD54A;outline-offset:2px}
.l3d{display:inline-flex;align-items:center;gap:6px;flex:none;padding:6px 10px;border-radius:99px;background:#14204A;border:2px solid #5B6BB5;vertical-align:middle;margin:0 6px}
.l3d i{display:block;width:16px;height:16px;border-radius:50%;background:#2A3566;border:2px solid #8E9AD6;box-sizing:border-box;transition:background .25s,box-shadow .25s}
.l3d i.on{background:#3BD16F;border-color:#BFF5D2;box-shadow:0 0 8px rgba(59,209,111,.9)}
.l3d.ok{border-color:#3BD16F}
.l3p{flex:none;min-width:56px;min-height:56px;border-radius:50%;border:3px solid #7FD4FF;background:#0E2238;color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:0;vertical-align:middle}
.l3p.spk{background:#7FD4FF}
.l3n{margin:12px auto 8px;padding:10px 16px;border-radius:18px;background:#14204A;border:3px solid #FFD54A;color:#FFE07A;font-size:clamp(22px,3vh,30px);font-weight:800;line-height:1.35;text-align:center;max-width:min(900px,94vw);box-sizing:border-box}
.l3n .l3b{height:14px;border-radius:99px;background:#2A3566;overflow:hidden;margin:8px auto 2px;max-width:600px}
.l3n .l3b i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3BD16F,#7BF0A8);transition:width .4s}
.l3n.open{border-color:#3BD16F;color:#9FF5C0}
.l3tip{cursor:pointer;margin:10px auto}
.l3tip .l3go{font-size:.8em;color:#fff;font-weight:700;margin-top:2px}
.l3box{width:100%;margin:8px auto}
.l3lk,.l3lk[disabled]{opacity:.38!important;filter:grayscale(1);cursor:not-allowed!important;pointer-events:none!important;animation:none!important}
@media (prefers-reduced-motion:reduce){.l3d i,.l3n .l3b i{transition:none}}
`;
const js = `
var L3=(function(){var S=null,T=0,WD=0,NEED=3,GUARD=0;
 function fast(){return !!window.__L3FAST}
 function vis(el){try{return !!(el&&document.body.contains(el)&&el.getClientRects().length)}catch(e){return true}}
 function inDoc(el){try{return !!(el&&document.body.contains(el))}catch(e){return true}}
 function msg(L){return L?'🎧 每 一題 聽 3 次 ➜ 才能 再 一次（還 剩 '+L+' 題）':'✅ 每 一題 都 聽 3 次 了！可以 再 一次'}
 function lock1(b){if(!b||b.classList.contains('l3lk'))return;if(!b.disabled){b.setAttribute('data-l3d','1');b.disabled=true}b.classList.add('l3lk');S.lock.push(b);
   if(S.o.tip&&b.parentNode&&b.parentNode.parentNode){var p=b.parentNode,t=p.previousElementSibling;if(!(t&&t.classList&&t.classList.contains('l3tip'))){t=document.createElement('div');t.className='l3n l3tip keepsp';t.innerHTML='<div class="l3t"></div>'+(S.o.reopen?'<div class="l3go">👆 點 這裡 ➜ 回去 聽</div>':'');
       t.addEventListener('click',function(){if(S&&S.o.reopen)try{S.o.reopen()}catch(e){}});p.parentNode.insertBefore(t,p);S.tips.push(t);paint()}}}
 function unlockAll(){if(!S)return;for(var i=0;i<S.lock.length;i++){var b=S.lock[i];if(b.getAttribute('data-l3d')){b.removeAttribute('data-l3d');b.disabled=false}b.classList.remove('l3lk')}S.lock=[];
   for(i=0;i<S.tips.length;i++)if(S.tips[i].parentNode)S.tips[i].parentNode.removeChild(S.tips[i]);S.tips=[]}
 function scan(){if(!S||S.open||!S.o.lockSel)return;var L=document.querySelectorAll(S.o.lockSel);for(var i=0;i<L.length;i++)lock1(L[i])}
 function left(){var n=0;for(var i=0;i<S.it.length;i++)if(S.it[i].n<NEED)n++;return n}
 function paint(){if(!S)return;var N=S.it.length,tot=0,i,j;for(i=0;i<N;i++){var it=S.it[i],d=it.dots.children;tot+=Math.min(NEED,it.n);for(j=0;j<d.length;j++)d[j].className=j<it.n?'on':'';
     it.dots.className='l3d'+(it.n>=NEED?' ok':'');it.dots.setAttribute('aria-label','聽 了 '+Math.min(NEED,it.n)+'／'+NEED+' 次')}
   var L=left(),tx=S.note.querySelector('.l3t'),bi=S.note.querySelector('.l3b i');if(bi)bi.style.width=(N?tot/(N*NEED)*100:100)+'%';
   S.note.classList.toggle('open',!L);S.note.setAttribute('data-left',L);if(tx)tx.textContent=msg(L);
   for(i=0;i<S.tips.length;i++){tx=S.tips[i].querySelector('.l3t');if(tx)tx.textContent=msg(L)}}
 function open(){if(!S||S.open)return;S.open=true;paint();unlockAll();var f=S.o.onOpen;if(f)try{f()}catch(e){}}
 function mark(k,on){for(var i=0;i<S.it.length;i++){var x=S.it[i];if(x.row)x.row.classList.toggle('l3on',on&&i===k);if(x.btn)x.btn.classList.toggle('spk',on&&i===k)}}
 function gone(){if(!S)return true;var o=S.o;if(o.alive){var a=true;try{a=o.alive()}catch(e){}if(!a)return true}
   if(o.hold)return !inDoc(S.host);return !vis(S.host)}
 function one(k,my,cb){var it=S.it[k],ok=0,t0=Date.now(),w;S.cur=k;mark(k,true);
   if(!fast()&&it.row&&S.auto)try{it.row.scrollIntoView({behavior:'smooth',block:'nearest'})}catch(e){}
   var fin=function(){if(ok)return;ok=1;clearTimeout(w);if(my!==T||!S)return;if(gone()){stop(1);return}setTimeout(function(){if(my!==T||!S)return;it.n++;mark(k,false);S.cur=-1;paint();cb()},Math.max(0,(fast()?0:400)-(Date.now()-t0)))};
   w=setTimeout(fin,fast()?50:(it.ms||9000));if(fast())return;
   try{it.say(fin)}catch(e){clearTimeout(w);w=setTimeout(fin,1500)}}
 function auto(k,my){if(!S||my!==T)return;if(gone()){stop(1);return}if(!vis(S.host)){S.hid=1;T++;return}var N=S.it.length,j=-1;for(var i=0;i<N;i++){var x=(k+i)%N;if(S.it[x].n<NEED){j=x;break}}if(j<0){open();return}
   one(j,my,function(){if(left()===0){open();return}setTimeout(function(){auto(j,my)},fast()?10:500)})}
 function halt(q){T++;if(S){mark(-1,false);S.cur=-1;var f=S.o.stop;if(f&&!q)try{f()}catch(e){}}}
 function tap(k){if(!S||k===S.cur)return;halt();var my=T,it=S.it[k];
   if(it.n>=NEED){one(k,my,function(){it.n=NEED;paint();if(!S.open)auto(k+1,my)});return}auto(k,my)}
 function stop(q){if(!S)return;halt(q);unlockAll();clearInterval(WD);S=null}
 function guard(e){if(!S||S.open||!S.o.lockSel)return;var t=e.target,b=t&&t.closest?t.closest(S.o.lockSel):null;if(b){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();lock1(b)}}
 function run(o){stop(1);o=o||{};var src=o.items||[];if(!src.length||!o.host)return null;T++;var my=T;
   S={o:o,it:[],lock:[],tips:[],cur:-1,open:false,host:o.host,auto:o.scroll!==false};
   src.forEach(function(s,k){var row=s.el||null,h;if(!row){row=document.createElement('div');row.className='l3r keepsp';h=document.createElement('div');h.className='l3h';h.innerHTML=s.html||'';row.appendChild(h);o.host.appendChild(row)}
     var d=document.createElement('span');d.className='l3d';d.innerHTML='<i></i><i></i><i></i>';var b=s.btn||null;
     if(!b){b=document.createElement('button');b.type='button';b.className='l3p';b.textContent='🔊';b.setAttribute('aria-label','再 聽 一次')}
     var at=s.at||row;if(s.btn&&s.btn.parentNode&&!s.at)s.btn.parentNode.insertBefore(d,s.btn.nextSibling);else at.appendChild(d);if(!s.btn)at.appendChild(b);
     b.addEventListener('click',function(e){if(!S||S.o!==o)return;e.preventDefault();e.stopPropagation();tap(k)},true);
     S.it.push({say:s.say,ms:s.ms,n:0,row:row,dots:d,btn:b})});
   var nt=o.note;if(!nt){nt=document.createElement('div');if(o.noteBefore&&o.noteBefore.parentNode)o.noteBefore.parentNode.insertBefore(nt,o.noteBefore);else o.host.appendChild(nt)}
   nt.classList.add('l3n');nt.classList.add('keepsp');nt.innerHTML='<div class="l3t"></div><div class="l3b"><i></i></div>';S.note=nt;
   (o.lock||[]).forEach(function(b){lock1(b)});scan();paint();
   if(!GUARD){GUARD=1;document.addEventListener('click',guard,true)}
   WD=setInterval(function(){if(!S||S.o!==o){return}if(gone()){stop(1);return}scan();
     var h=document.hidden||!vis(o.host);if(h){if(!S.hid){S.hid=1;halt(!document.hidden)}}else if(S.hid){S.hid=0;if(!S.open)auto(0,T)}},200);
   setTimeout(function(){if(S&&S.o===o&&my===T&&!document.hidden)auto(0,my)},fast()?30:(o.delay==null?900:o.delay));
   return {left:left}}
 return {run:run,stop:stop,tap:tap,_s:function(){return S}}})();
`;
module.exports = { css, js };
