/* review2/_rules.js — 📜 開始 前 的 規則 秒懂 動畫（2026-12-08 第八十一次 老師 第 2 點：「事先 簡明 說明 一切 規則；二人 一組 規則 另 訂；點〔懂了〕才 能 正式 開始」）
 * RULES.show(種類, 人數, 好了) ：種類 'test'（前測／後測＋問卷）或 'story'（寫 短文 ➜ 錄音 ➜ 3D 特效）；一條 一條 跳 出來（0.9 秒），全部 出來 才 能 按〔👌 懂了〕。 */
var RULES = (function () {
  var R = {
    test: [['😊', '先 答 <b>心情 問卷</b>', '沒有 對 錯，照 真心 選'], ['🎯', '再 做 <b>挑戰 12 題</b>：🎧 ➜ 📖 ➜ ⌨️ ➜ 🎤', '約 5 分鐘・不 告訴 對 錯，不會 就 猜 一個'],
      ['⌨️', '打字：<b>大寫</b> 開頭、字 和 字 <b>空 一格</b>、最後 <b>句點</b>', 'My name is Amy.'], ['🧑', '<b>自己 做</b>：不 問、不 看 別人', '🎤 錄音 最多 2 次，算 好 的 那 一次']],
    test2: [['👥', '🅰 做完 ➜ 平板 給 🅱；等 的 人 <b>不 看、不 說</b>', '兩個 人 分數 分開 算']],
    story: [['✍️', '每 一句 <b>全部 打 對</b>（100%）才 能 打 下 一句', '打 對、打 快 ＝ 打字 分數 高'], ['🎤', '<b>打完 一句，馬上 錄 這 一句</b>（先 聽 ➜ 再 錄）；每 個 人 <b>錄音 平均 80 分 以上</b>', '不到 80 ＝ 再 錄 一次 最低 的 那 一句'],
      ['🪄', '全部 句子 打 對＋錄音 80 分 ➜ 產生 <b>3D 特效 動畫</b>', '打字＋錄音 分數 愈 高，<b>解鎖 愈 多 高階 特效</b>'], ['🎬', '每 個 人 <b>最多 5 個</b> 3D 特效 動畫', '多 練習，分數 愈 來 愈 高'],
      ['🏠', '回家 做（打字＋錄音 平均 80 以上）完成 一個 動畫 ＝ <b>⭐ 經驗值、🪙 金幣 ✖5</b>', '到 12 月 13 日（星期日）晚上 11:59']],
    story2: [['🎲', '兩人 一台：每 一句 <b>當下 才 抽</b> 輪到 誰 打字、誰 錄音', '兩個 人 都 要 專心 準備 每 一句'], ['⚖️', '兩個 人 各 打 3 句、各 錄 3 句，<b>分數 各 算 各 的</b>', '兩個 人 錄音 平均 都 要 80 分 以上']]
  };
  function show(kind, n, done) {
    var L = R[kind].concat(n > 1 ? R[kind + '2'] : []), ov = document.getElementById('rulesov');
    if (!ov) { ov = document.createElement('div'); ov.id = 'rulesov'; document.body.appendChild(ov); }
    ov.innerHTML = '<div class="rlw' + (L.length > 7 ? ' many' : '') + '"><h2>📜 開始 前 先 看 規則' + (n > 1 ? '（👥 兩人 一台）' : '（🙋 一個人）') + '</h2><div class="rll">' +
      L.map(function (r, i) { return '<div class="rli" style="animation-delay:' + (0.3 + i * 0.7) + 's"><span class="ric">' + r[0] + '</span><span class="rtx">' + r[1] + '<small>' + r[2] + '</small></span></div>'; }).join('') +
      '</div><button class="rok" id="rok" disabled>⏳ 看完 規則…</button></div>';
    ov.classList.add('on');
    var b = document.getElementById('rok');
    setTimeout(function () { b.disabled = false; b.textContent = '👌 懂了，開始！'; b.classList.add('go'); }, (0.3 + L.length * 0.7) * 1000 + 300);
    b.onclick = function () { if (b.disabled) return; ov.classList.remove('on'); done && done(); };
  }
  var CSS = '#rulesov{position:fixed;inset:0;z-index:60;background:rgba(5,8,20,.94);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:16px}#rulesov.on{display:flex}' +
    '.rlw{width:min(100%,980px);display:flex;flex-direction:column;align-items:center;gap:10px;padding-bottom:20px}.rlw h2{color:#FFD54A;font-size:clamp(26px,4vh,40px);margin:6px 0}' +
    '.rll{display:flex;flex-direction:column;gap:9px;width:100%}.rli{display:flex;align-items:center;gap:14px;background:#FFF8E1;color:#2A1A00;border-radius:20px;padding:8px 16px;opacity:0;transform:translateX(-40px) scale(.9);animation:rlin .55s cubic-bezier(.4,1.6,.5,1) forwards}' +
    '@keyframes rlin{to{opacity:1;transform:none}}.ric{font-size:clamp(36px,6vh,54px);flex:none}.rtx{font-size:clamp(20px,2.9vh,28px);font-weight:800;line-height:1.35}.rtx b{color:#C2185B}.rtx small{display:block;font-size:max(16px,.7em);color:#6A5A2A}' +
    '.rok{min-height:84px;width:min(100%,560px);border:0;border-radius:24px;font-size:clamp(26px,3.6vh,34px);font-weight:900;color:#05301A;background:linear-gradient(#9BF5B8,#2BCB6C);box-shadow:0 8px 0 #12783C;font-family:inherit;margin-top:6px}' +
    '@media (orientation:landscape) and (max-height:900px){#rulesov{padding:8px 16px}.rlw{gap:6px;padding-bottom:8px}.rlw h2{font-size:clamp(24px,3.6vh,34px);margin:2px 0}.rll{gap:5px}.rli{padding:3px 14px;gap:12px}.ric{font-size:clamp(30px,4.6vh,44px)}.rtx{font-size:clamp(19px,2.6vh,26px);line-height:1.25}.rok{min-height:66px;margin-top:2px}}' +
    /* 第八十五次：規則 變 多（10～11 條）＝ 橫放 兩欄、直放 緊一點；〔懂了〕黏 在 畫面 最 下面 */
    '.rok{position:sticky;bottom:6px;z-index:2}.rlw.many .rli{padding:5px 14px}.rlw.many .ric{font-size:clamp(30px,4.4vh,44px)}.rlw.many .rtx{font-size:clamp(18px,2.4vh,24px);line-height:1.25}.rlw.many .rll{gap:6px}' +
    '@media (orientation:landscape){.rlw.many{width:min(100%,1500px)}.rlw.many .rll{display:grid;grid-template-columns:1fr 1fr;gap:6px 10px}.rlw.many .rtx{font-size:clamp(17px,2.4vh,24px)}}' +
    '.rok:disabled{filter:grayscale(1);opacity:.55}.rok.go{animation:rkp 1.2s ease-in-out infinite}@keyframes rkp{50%{transform:scale(1.05)}}';
  return { show: show, R: R, CSS: CSS };
})();
(function () { var s = document.createElement('style'); s.textContent = RULES.CSS; document.head.appendChild(s); })();
