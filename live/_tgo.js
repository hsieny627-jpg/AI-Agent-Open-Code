/* live/_tgo.js — 2026-12-17 第一百二十四次 老師 4：每 一次 現場任務 的 學習 遊戲 結束 以後，大螢幕 左下角 出現
 *〔📊 這 個 遊戲 的 成績 ➜ 老師看板〕：開 新 分頁 teacher/index.html?go=last&cls=班&t0=開始時間
 *   ➜ 老師看板 直接 打開 這一班 剛才 這 個 遊戲 的 全班 成績（點 一位 學生 ＝ 秒懂 圖表＋錯題）。大螢幕 這 一頁 不 會 跑掉。
 * 「結束」＝ 全班 搶答 到 頒獎／錯題 分析（H.scr hend／hana），或 限時 任務、⚔️ 左右 對戰 等 結束（CRS.ended）。回 設定 以後 還 留著（剛才 那 一場），開始 新 的 一場 就 收起來。 */
(function(){var b=document.createElement('a');b.id='tgo';b.target='_blank';b.rel='noopener';b.hidden=true;b.innerHTML='📊 這 個 遊戲 的 成績<small>➜ 老師看板（每 一位 學生＋圖表）</small>';document.body.appendChild(b);
  var last=null,pc='',pr='';   /* last ＝ {cls,t0} 最近 結束 的 那 一場；pc／pr ＝ 上 一次 看到 的 全班 搶答／限時 任務 狀態（狀態 一 變 才 動）*/
  setInterval(function(){try{var cls=typeof H!=='undefined'&&H&&H.cls,scr=H&&H.scr,cr=typeof CRS!=='undefined'?CRS:null,cfg=cr&&cr.cfg;
    var sc=(scr==='hend'||scr==='hana')?'end':(scr==='hq'||scr==='hhow')?'run':'',sr=cfg?((cr.ended||cr.lastX===cfg)?'end:':'run:')+cfg.t:'';
    if(sc!==pc){pc=sc;if(sc==='end'&&cls)last={cls:cls,t0:+H.start||0};else if(sc==='run')last=null}
    if(sr!==pr){pr=sr;if(/^end/.test(sr)&&cls)last={cls:cls,t0:+cfg.t||0};else if(/^run/.test(sr))last=null}
    var show=!!last&&scr!=='hpw';if(b.hidden===show)b.hidden=!show;
    /* 2026-12-19 第一百三十次：蓋到 大 按鈕（例：下 一場 的〔▶ 開始〕）＝ 先 讓開（看不到、點 得 穿過去）；不 蓋 了 自己 回來 */
    if(show){var tr=b.getBoundingClientRect(),hit=false,bs=document.querySelectorAll('button.big,#crstart');for(var i=0;i<bs.length;i++){if(!bs[i].offsetParent)continue;var r=bs[i].getBoundingClientRect();if(r.left<tr.right&&r.right>tr.left&&r.top<tr.bottom&&r.bottom>tr.top){hit=true;break}}b.style.visibility=hit?'hidden':''}
    if(show){var u='../teacher/index.html?go=last&cls='+last.cls+(last.t0?'&t0='+last.t0:'');if(b.getAttribute('href')!==u)b.setAttribute('href',u)}}catch(e){}},700)})();
