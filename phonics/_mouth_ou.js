/* phonics/_mouth_ou.js — 2026-12-18 第一百二十八次：o 🆚 u「嘴巴 比 一比」（共用 小 模組：map／map2／map3／sounds／sounds2＋games.html）
 * 老師（第一百二十四次 第三節 甲＋乙）：學生 分不清 短 o（hot）和 短 u（hut）➜ 🔵 進階版 o／u 一起 出現、答錯 的 時候 演 一次。
 * ⚠ 老師 第七十七／七十八次：嘴型「句子」全部 刪、以後 不要 再 寫（「嘴巴 微開，嘴角 往 兩邊」這 種 字）➜ 這裡 **只 有 圖 和 動畫，沒有 任何 嘴型 句子**：
 *    兩張 自己 畫 的 臉（SVG）：o ＝ 下巴 掉 最 低、嘴巴 開 最 大；u ＝ 下巴 只 掉 一點、嘴巴 小小 開。旁邊 一條 ↕ 尺 ＝ 開 多 大（看 就 懂）。
 *    事實：短 o ＝ 美式 /ɑ/（開口 最 大 的 後 母音）、短 u ＝ /ʌ/（開口 中等、放鬆 的 中央 母音）——IPA 母音 圖 的 位置（low back／open-mid central）。
 * 每 張 臉 正下方：字母＋雙語 注音 方塊（主程式 給，跟著 右上角〔雙語注音／KK／IPA〕）＋2 個 例字（第 1 排 hot／hut ＝ 真的 只 差 一個 母音；第 2 排 box／bus）。
 * 流程：o ➜ u ➜ o ➜ u（各 2 次，唸 到 誰 誰 的 嘴巴 就 張開）約 5 秒；一 開始 就 有〔⏭ 我 懂了〕；唸完 ＝〔▶ 繼續〕。點 臉 ＝ 聽 那 個 聲音、點 例字 ＝ 聽 那 個 字。
 * 用法：MOU.is(a,b)（'o'／'u'／'aa'／'uh'）；await MOU.show({say, has, tile:{o:html,u:html}, you:'o'|'u'|null, ans:'o'|'u'|null, intro:0|1})；MOU.seen()／MOU.mark()。
 * 量測：phonics/_verify_128.js。class／id 一律 mou 開頭（全站 沒有 人 用 過）。*/
(function(){
  var KEY='ph_mou128_seen',N={o:'o',u:'u',aa:'o',uh:'u'};
  var W={o:[['hot','🔥','熱的',['az_hot','h-aa-t']],['box','📦','盒子',['az_box','b-aa-ks']]],u:[['hut','🛖','小屋',['h-uh-t']],['bus','🚌','公車',['b-uh-s']]]};
  var SND={o:'s_aa',u:'s_uh'},OPEN={o:1,u:.36};   /* 嘴巴 開 多 大（o ＝ 1；u ＝ 大約 三分之一）*/
  function css(){if(document.getElementById('mouCss'))return;var st=document.createElement('style');st.id='mouCss';st.textContent=
    '#mou128{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2vh;padding:1.4vh 12px;box-sizing:border-box;text-align:center;background:linear-gradient(180deg,#0E5E3A,#063A23);color:#fff;font-family:inherit;animation:mouIn .3s ease-out both}'+
    '#mou128 .mou-h{font-size:clamp(26px,4.2vh,44px);font-weight:900;color:#FFE680;line-height:1.1;display:flex;align-items:center;gap:.5em}#mou128 .mou-h b{font-family:var(--an,var(--andika,Andika,sans-serif));font-size:1.35em;color:#fff}#mou128 .mou-h i{font-style:normal;font-size:.8em;color:#9FF0C8}'+
    '#mou128 .mou-row{display:flex;align-items:stretch;justify-content:center;gap:clamp(10px,3vw,40px);width:100%;max-width:1100px}'+
    '#mou128 .mou-c{position:relative;flex:1 1 0;max-width:500px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:.6vh;padding:1vh 8px 1.2vh;border-radius:26px;background:rgba(255,255,255,.07);border:4px solid rgba(255,255,255,.22);transition:transform .25s,box-shadow .25s,border-color .25s}'+
    '#mou128 .mou-c.say{border-color:#FFD400;box-shadow:0 0 0 4px rgba(255,212,0,.35),0 0 38px rgba(255,212,0,.55);transform:scale(1.03)}'+
    '#mou128 .mou-face{width:min(34vw,34vh,300px);height:auto;cursor:pointer;display:block}'+
    '#mou128 .mou-l{display:flex;align-items:center;justify-content:center;gap:.4em;line-height:1}#mou128 .mou-l>b{font-family:var(--an,var(--andika,Andika,sans-serif));font-size:clamp(54px,9vh,96px);color:#FF6B6B;text-shadow:0 2px 0 rgba(0,0,0,.35)}#mou128 .mou-l>span{font-size:clamp(26px,4vh,40px)}'+
    '#mou128 .mou-ws{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}'+
    '#mou128 .mou-w{min-height:60px;padding:4px 14px;border-radius:16px;border:3px solid rgba(255,255,255,.35);background:rgba(0,0,0,.25);color:#fff;font:inherit;display:inline-flex;align-items:center;gap:8px;cursor:pointer}'+
    '#mou128 .mou-w .mou-ic{font-size:clamp(26px,4vh,38px)}#mou128 .mou-w .mou-en{font-family:var(--an,var(--andika,Andika,sans-serif));font-size:clamp(28px,4.4vh,44px);font-weight:700}#mou128 .mou-w .mou-en u{text-decoration:none;color:#FF6B6B}#mou128 .mou-w small{font-size:20px;color:#CFEFDD}'+
    '#mou128 .mou-w.say{border-color:#FFD400;background:rgba(255,212,0,.25)}'+
    '#mou128 .mou-tag{position:absolute;top:-16px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:clamp(20px,2.8vh,26px);font-weight:900;padding:2px 14px;border-radius:99px}#mou128 .mou-tag.no{background:#E53935;color:#fff}#mou128 .mou-tag.ok{background:#FFD400;color:#2A1A00}'+
    '#mou128 .mou-vs{align-self:center;font-size:clamp(30px,5vh,52px);flex:0 0 auto}'+
    '#mou128 .mou-go{min-height:64px;min-width:240px;padding:8px 34px;border-radius:20px;border:0;font:inherit;font-size:clamp(24px,3.4vh,32px);font-weight:900;background:#FFD400;color:#2A1A00;cursor:pointer;box-shadow:0 5px 0 #B38F00}'+
    '.mou-again{min-height:56px;padding:6px 20px;border-radius:16px;border:3px solid #FFD400;background:rgba(255,212,0,.12);color:#FFE680;font:inherit;font-size:22px;font-weight:800;cursor:pointer;margin:6px 10px}.mou-again b{font-family:var(--an,var(--andika,Andika,sans-serif));font-size:1.2em;color:#fff}'+
    '@keyframes mouIn{from{opacity:0}to{opacity:1}}'+
    '@media (orientation:portrait){#mou128 .mou-face{width:min(40vw,26vh,300px)}}';document.head.appendChild(st)}
  /* 一張 臉（下半 臉）：h ＝ 0～1 嘴巴 開 多 大。下巴 跟著 往下 掉、右邊 ↕ 尺 跟著 變 長。*/
  function face(k){var s='<svg class="mou-face" data-mou="'+k+'" viewBox="0 0 240 230" role="img" aria-label="'+k+'">'+
    '<path class="mou-jaw" fill="#FFD9B3" stroke="#D9A066" stroke-width="3"/>'+
    '<path d="M108 52 q12 12 24 0" fill="none" stroke="#D9A066" stroke-width="4" stroke-linecap="round"/>'+   /* 鼻子 */
    '<ellipse class="mou-lip" cx="120" cy="100" rx="52" fill="#E2574C"/><ellipse class="mou-in" cx="120" cy="100" rx="40" fill="#5A1220"/>'+
    '<path class="mou-teeth" fill="#fff"/><ellipse class="mou-tng" cx="120" rx="26" fill="#F08A8A"/>'+
    '<g class="mou-rul"><line x1="214" x2="214" stroke="#FFD400" stroke-width="6" stroke-linecap="round"/><path class="mou-a1" fill="#FFD400"/><path class="mou-a2" fill="#FFD400"/></g></svg>';return s}
  function draw(svg,h){var q=function(c){return svg.querySelector(c)},o=6+h*46,cy=96+o*.55,ch=150+h*52;   /* o ＝ 嘴巴 裡面 的 半高；ch ＝ 下巴 的 位置 */
    q('.mou-jaw').setAttribute('d','M30 0 L30 '+(ch-58)+' Q34 '+(ch+26)+' 120 '+(ch+30)+' Q206 '+(ch+26)+' 210 '+(ch-58)+' L210 0 Z');
    var lip=q('.mou-lip'),inn=q('.mou-in');lip.setAttribute('cy',cy);lip.setAttribute('ry',o+12);lip.setAttribute('rx',54-h*6);inn.setAttribute('cy',cy);inn.setAttribute('ry',o);inn.setAttribute('rx',42-h*6);
    var rx=42-h*6,top=cy-o;q('.mou-teeth').setAttribute('d',h>.12?'M'+(120-rx*.72)+' '+(top+o*.28)+' Q120 '+(top-2)+' '+(120+rx*.72)+' '+(top+o*.28)+' Q120 '+(top+o*.5+4)+' '+(120-rx*.72)+' '+(top+o*.28)+' Z':'');
    var t=q('.mou-tng');t.setAttribute('cy',cy+o*.62);t.setAttribute('ry',Math.max(0,o*.3));t.setAttribute('rx',Math.max(0,rx*.62));
    var y1=cy-o,y2=cy+o,l=q('.mou-rul line');l.setAttribute('y1',y1+6);l.setAttribute('y2',y2-6);q('.mou-a1').setAttribute('d','M204 '+(y1+8)+' L214 '+(y1-6)+' L224 '+(y1+8)+' Z');q('.mou-a2').setAttribute('d','M204 '+(y2-8)+' L214 '+(y2+6)+' L224 '+(y2-8)+' Z');
    svg.dataset.h=h.toFixed(2)}
  function tween(svg,to,ms){return new Promise(function(res){var from=+svg.dataset.h||0,t0=performance.now();if(ms<=30){draw(svg,to);res();return}
    (function st(){var p=Math.min(1,(performance.now()-t0)/ms),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;draw(svg,from+(to-from)*e);if(p<1&&svg.isConnected)requestAnimationFrame(st);else res()})()})}
  function is(a,b){a=N[a];b=N[b];return !!a&&!!b&&a!==b}
  function seen(){try{return !!localStorage.getItem(KEY)}catch(e){return true}}
  function mark(){try{localStorage.setItem(KEY,'1')}catch(e){}}
  function wordHTML(k,w){var i=w[0].indexOf(k);return '<button class="mou-w" data-mw="'+w[0]+'"><span class="mou-ic">'+w[1]+'</span><span class="mou-en">'+w[0].slice(0,i)+'<u>'+k+'</u>'+w[0].slice(i+1)+'</span><small>'+w[2]+'</small></button>'}
  /* opt：say(code) ➜ Promise、has(code)、tile{o,u}、you、ans、intro、wait(ms)（主程式 的 wait：量測 快轉 用）*/
  function show(opt){css();mark();opt=opt||{};var say=opt.say||function(){return Promise.resolve()},has=opt.has||function(){return true},fast=!!window.__PHFAST,
      wait=opt.wait||function(ms){return new Promise(function(r){setTimeout(r,fast?10:ms)})};
    return new Promise(function(res){var old=document.getElementById('mou128');if(old)old.remove();var f=document.createElement('div');f.id='mou128';var dead=false;
      var au=function(w){for(var i=0;i<w[3].length;i++)if(has(w[3][i]))return w[3][i];return null};
      var card=function(k){var ws=W[k].filter(function(w){return au(w)});return '<div class="mou-c" data-mc="'+k+'">'+(opt.you===k?'<span class="mou-tag no">✖ 你 選 的</span>':opt.ans===k?'<span class="mou-tag ok">✔ 這 題</span>':'')+face(k)+
        '<div class="mou-l"><b>'+k+'</b><span>'+((opt.tile&&opt.tile[k])||'')+'</span></div><div class="mou-ws">'+ws.map(function(w){return wordHTML(k,w)}).join('')+'</div></div>'};
      f.innerHTML='<div class="mou-h">'+(opt.intro?'<i>🔵 進階</i>':'🔍')+'<span><b>o</b> 🆚 <b>u</b></span><i>比 一比</i></div><div class="mou-row">'+card('o')+'<span class="mou-vs">🆚</span>'+card('u')+'</div><button class="mou-go" id="mouGo">⏭ 我 懂了</button>';
      document.body.appendChild(f);var S={o:f.querySelector('[data-mou="o"]'),u:f.querySelector('[data-mou="u"]')},C={o:f.querySelector('[data-mc="o"]'),u:f.querySelector('[data-mc="u"]')};draw(S.o,OPEN.o);draw(S.u,OPEN.u);
      var close=function(r){if(dead)return;dead=true;f.remove();res(r)};f.querySelector('#mouGo').onclick=function(){close('next')};
      /* 唸 一次：嘴巴 從 閉著 張 到 它 的 大小，唸完 留 在 張開 的 樣子（兩張 一直 看得出 誰 大 誰 小）*/
      var one=async function(k){C[k].classList.add('say');draw(S[k],0);var p=tween(S[k],OPEN[k],fast?0:260);await say(SND[k]);await p;C[k].classList.remove('say')},busy=false;
      ['o','u'].forEach(function(k){S[k].onclick=async function(){if(busy)return;busy=true;await one(k);busy=false}});
      f.querySelectorAll('.mou-w').forEach(function(b){b.onclick=async function(){var k=b.closest('.mou-c').dataset.mc,w=W[k].find(function(x){return x[0]===b.dataset.mw});if(busy)return;busy=true;b.classList.add('say');await say(au(w));b.classList.remove('say');busy=false}});
      (async function(){busy=true;await wait(450);for(var r=0;r<2&&!dead;r++){for(var i=0;i<2&&!dead;i++){await one(i?'u':'o');await wait(330)}}busy=false;if(dead)return;var g=f.querySelector('#mouGo');g.textContent=opt.intro?'▶ 開始！':'▶ 繼續';g.dataset.done='1'})()})}
  window.MOU={is:is,show:show,css:css,seen:seen,mark:mark,W:W,SND:SND,OPEN:OPEN,KEY:KEY};
})();
