/* score/_cfin.js — 🏁 期末 25 題 闖關 的「截止 ＋ 下架」（2026-11-26 第六十五次；計畫 g3mid/2026-11-26_第六十五次_期末25題闖關_計畫.md）
 * 老師 還 沒有 給 期末考 的 日期 ➜ END 空白 ＝ 不 下架、不 寫 截止 日期。
 * 老師 給 了 日期 ➜ 填 END（台灣 時間 考試 當天 00:00 ＝ Date.UTC(年, 月-1, 日-1, 16, 0, 0)）、DUE（例「1 月 15 日 週四 晚上 11:59 前 完成」），重新 build 兩個 年級。
 * 做法 跟 期中 一樣（score/_c25.js）：用 網頁 伺服器 的 時間（學生 改 平板 時鐘 沒有 用）、打開 就 擋、網頁 開著 過了 時間 也 會 關；build 時 已經 過了 ＝ fin.html 只 剩 下架 頁。 */
const END = { 3: null, 4: null }, DUE = { 3: '', 4: '' };
const C25 = require('./_c25.js');
function gateHome(g) {
  const due = `<script>window.FINDUE=${JSON.stringify(DUE[g] || '')}</script>`;
  if (!END[g]) return due;
  return due + `<script>${C25.core.replace('END:' + C25.END, 'END:' + END[g])}(function(){var go=function(){if(!C25.closed())return;try{window.stop()}catch(e){}location.replace('../go25/closed.html?g=${g}')};go();C25.srv(go);
 var w=function(){go();if(!C25.closed())setTimeout(w,20000)};setTimeout(w,20000)})();</script>`;
}
/* 連結、按鈕（class cfin3／cfin4）：過了 END 自己 收起來；END 空白 ＝ 一直 都 在 */
function hideLinks(g) {
  if (!END[g]) return '';
  return `<script>(function(){${C25.core.replace('END:' + C25.END, 'END:' + END[g])}var h=function(){if(C25.closed()){var s=document.createElement('style');s.textContent='.cfin${g}{display:none!important}';document.head.appendChild(s)}};h();C25.srv(h)})();</script>`;
}
const closed = g => !!END[g] && Date.now() >= END[g];
module.exports = { END, DUE, gateHome, hideLinks, closed, closedPage: C25.closedPage };
