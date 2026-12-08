/* review2/_fastin.js — 2026-12-08 第八十二次（緊急）：Review 2 登入 按 ✅ 以後「完全 沒 反應」。
 * 原因：共用 成績 引擎 按 ✅ 以後 先 等 成績 伺服器 回答「老師 的 任務」（最多 7 秒）才 往下 走；前測 網址（?pre=1）再 等 Firebase 查 做過 前測 沒有（最多 2.5 秒）。
 *       全班 同時 按 ＝ 伺服器 排隊，畫面 一直 停在「✅ 402 班 30 號」，學生 以為 壞掉。
 * 現在（只 有 Review 2，window.SCNOPW）：按 ✅ ➜ 0.15 秒 馬上 關掉 登入 框、往下 走；任務、冠軍 寶箱 改在 背後 拿；查 前測 的 時候 蓋 一層「⏳ 準備 中…」。 */
function scWho(r){
  var go=function(){SCID=r.id;scPut('id_g'+r.g,SCID);scPut('last',SCID);SCGUEST=false;scOk();scAct();scBar();var a=SCLOGAFTER;SCLOGAFTER=null;
    if(SCH&&SCH.close)SCH.close();if(a)a();
    setTimeout(function(){scTkLoad(function(){if(SCH&&SCH.tk)SCH.tk();scChamp(1)})},50)};
  var m=$('#scMsg');if(m){m.className='scmsg ok';m.textContent='✅ '+scCn(r.cls)+' '+r.seat+' 號'}
  setTimeout(function(){scPwStep(r.id,go)},150);
}
function r2Wait(on){var o=document.getElementById('r2wait');if(!o){o=document.createElement('div');o.id='r2wait';
  o.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(5,8,20,.85);display:none;align-items:center;justify-content:center;color:#FFE38A;font:900 clamp(30px,5vh,48px) sans-serif';
  o.textContent='⏳ 準備 中…';document.body.appendChild(o)}o.style.display=on?'flex':'none'}
