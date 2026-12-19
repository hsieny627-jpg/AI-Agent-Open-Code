/* review2/_il133.js — 2026-12-19 第一百三十三次（老師：「Review 2 和 我的夢想：請改成：打完一句，立刻錄音一句。」）。放 在 _resume.js 後面。只寫 ES5。
 * 以前：⌨️ 7 句 全部 打完 ➜ 🎤 6 句 全部 錄。
 * 現在：⌨️ 📌 標題（不 錄）➜ ⌨️ 第 1 句 ➜ 🎤 第 1 句 ➜ ⌨️ 第 2 句 ➜ 🎤 第 2 句 … ➜ ⌨️ 第 6 句 ➜ 🎤 第 6 句 ➜ 📸 寵物 照片。
 * 👥 兩人 一台 平板：第 n 句 一個 人 打（當下 才 抽）➜ **兩個 人 都 錄 第 n 句**（奇數 句 🅰 先、偶數 句 🅱 先；跟 第八十五次 一樣 每 人 錄 6 句）➜ 打 下一句。
 * 分數、門檻（每 人 錄音 平均 ≧ 80 才 解鎖 照片＋特效）、存 的 資料 都 沒 變。量測 舊 流程：window.__R2OLDFLOW。 */
(function () {
  if (window.__R2OLDFLOW || !window.R85) return;
  function nm(p) { return badge(p).replace(/<[^>]+>/g, ''); }
  function snap(s) { try { if (window.R2RES) R2RES.snap(s); } catch (e) {} }
  function stepOf(n) { for (var i = 0; i < RC.steps.length; i++) if (RC.steps[i].n === n && !RC.bp[RC.steps[i].p][n]) return i; for (i = 0; i < RC.steps.length; i++) if (RC.steps[i].n === n) return i; return 0; }
  function toType(n) { ST.li = n; scr('type'); lineGo(); snap('type'); }
  function recSent(n) { if (RC.nomic) { after(n); return; }
    if (!RC.steps || !RC.steps.length) R85.resume(null, 0);   /* 第一次：排 好 誰 錄 哪 一句、載入 正確 發音 */
    R85.useStep(stepOf(n)); scr('rec'); $('#rwho').textContent = whoTxt();
    if (!REC.supported()) { recNo('這 台 平板 不能 錄音'); snap('rec'); return; } recLine(); snap('rec'); }
  function after(n) { if (n < 6) toType(n + 1); else { try { REC.close(); } catch (e) {} artGo(); snap('art'); } }
  var _tg = window.typeGo; window.typeGo = function () { RC.steps = []; RC.nomic = 0; return _tg.apply(this, arguments); };
  window.lineNext = function () { var n = ST.li; if (n === 0) { toType(1); return; }
    if (n === 6) { ST.sec = Math.round((Date.now() - ST.t0) / 1000); ST.seed = 1 + Math.floor(Math.random() * 999); }
    recSent(n); };
  window.recNext = function () { if (RC.fix) { RC.fix = 0; artGo(); snap('art'); return; } var n = RC.li, nx = RC.steps[RC.si + 1];
    if (nx && nx.n === n && !RC.bp[nx.p][n]) { R85.useStep(RC.si + 1); recLine(); snap('rec'); return; } after(n); };
  /* 錄完 一句 的 大 按鈕：寫 清楚 下一步 是 什麼 */
  var _rs = window.recShow; window.recShow = function (s) { var r = _rs.apply(this, arguments); var b = document.querySelector('#rres .big.b3'); if (b && !RC.fix) { var n = RC.li, nx = RC.steps[RC.si + 1];
      b.textContent = nx && nx.n === n && !RC.bp[nx.p][n] ? '➡ 換 ' + nm(nx.p) + ' 錄 第 ' + n + ' 句' : n < 6 ? '⌨️ 打 第 ' + (n + 1) + ' 句 ▶' : '📸 看 我 的 寵物 照片 ➜'; } return r; };
  /* 不能 錄音 的 平板：〔先 跳過 錄音〕＝ 後面 只 打字（不 算 發音 分數）*/
  var _rn = window.recNo; window.recNo = function (m) { _rn.apply(this, arguments); var b = document.querySelector('#rbox .big.b4'); if (b) { b.removeAttribute('onclick'); b.onclick = function () { RC.nomic = 1; after(RC.li); }; } };
  /* 打 對 以後 的 按鈕：下一步 ＝ 錄 這 一句 */
  var _ot = window.onType; window.onType = function () { var r = _ot.apply(this, arguments); var b = $('#tnext'); if (b && !b.hidden) b.textContent = ST.li === 0 ? '✅ 對了！打 第 1 句 ➜' : RC.nomic ? (ST.li < 6 ? '✅ 對了！下 一句 ➜' : '✅ 對了！📸 看 照片 ➜') : '✅ 對了！🎤 錄 這 一句 ➜'; return r; };
  /* 📜 寫 短文 前 的 規則：順序 改 了 */
  try { RULES.R.story[2][2] = RULES.R.story[2][2].replace('先 聽 ➜ 跟著 唸 ➜ 才 錄；6 句 都 要 錄', '<b>打完 一句 ➜ 馬上 錄 這 一句</b>（先 聽 ➜ 跟著 唸 ➜ 才 錄）');
    RULES.R.story2[0][1] = '每 一句：<b>🎲 當下 才 抽</b> 一個 人 打字 ➜ <b>兩 人 都 錄 這 一句</b>（都 要 80）'; } catch (e) {}
  window.IL133 = { recSent: recSent, after: after };
})();
