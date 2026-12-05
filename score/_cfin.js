/* score/_cfin.js — 🏁 期末 25 題 闖關 的「截止 ＋ 下架」（2026-11-26 第六十五次；計畫 g3mid/2026-11-26_第六十五次_期末25題闖關_計畫.md）
 * 老師 還 沒有 給 期末考 的 日期 ➜ END 空白 ＝ 不 下架、不 寫 截止 日期。
 * 老師 給 了 日期 ➜ 填 END（台灣 時間 考試 當天 00:00 ＝ Date.UTC(年, 月-1, 日-1, 16, 0, 0)）、DUE（例「1 月 15 日 週四 晚上 11:59 前 完成」），重新 build 兩個 年級。
 * 做法 跟 期中 一樣（score/_c25.js）：用 網頁 伺服器 的 時間（學生 改 平板 時鐘 沒有 用）、打開 就 擋、網頁 開著 過了 時間 也 會 關；build 時 已經 過了 ＝ fin.html 只 剩 下架 頁。 */
const END = { 3: null, 4: null }, DUE = { 3: '', 4: '' };
/* 2026-11-30 第六十六次：老師「動畫和題目有很多問題，為何沒經過我同意就上架」➜ 老師 選「先收起來」。
 * HOLD[g] ＝ true：學生、家長 的 網址（fin.html）只 剩「老師 審核 中」頁、總首頁／在家複習 的 按鈕 收起來；
 * 老師 專用 tfin.html（在 這台 電腦 登入過 老師看板 才 打得開，跟 t25.html 一樣）照樣 可以 玩、可以 審。
 * 老師 在 審查頁 說「同意」➜ 改成 false、重新 build ＝ 重新 上架。⚡ 現場任務 是 老師 自己 開，不 受 影響。 */
const HOLD = { 3: false, 4: false };   /* 2026-12-05 第七十二次：老師「期末 25 題 闖關 暫時 同意 上架」➜ 打開（要 再 收 ＝ 改 回 true 重 build）*/
const C25 = require('./_c25.js');
function gateHome(g) {
  const due = `<script>window.FINDUE=${JSON.stringify(DUE[g] || '')}</script>`;
  if (!END[g]) return due;
  return due + `<script>${C25.core.replace('END:' + C25.END, 'END:' + END[g])}(function(){var go=function(){if(!C25.closed())return;try{window.stop()}catch(e){}location.replace('../go25/closed.html?g=${g}')};go();C25.srv(go);
 var w=function(){go();if(!C25.closed())setTimeout(w,20000)};setTimeout(w,20000)})();</script>`;
}
/* 連結、按鈕（class cfin3／cfin4）：過了 END 自己 收起來；END 空白 ＝ 一直 都 在 */
function hideLinks(g) {
  if (HOLD[g]) return `<style>.cfin${g}{display:none!important}</style>`;
  if (!END[g]) return '';
  return `<script>(function(){${C25.core.replace('END:' + C25.END, 'END:' + END[g])}var h=function(){if(C25.closed()){var s=document.createElement('style');s.textContent='.cfin${g}{display:none!important}';document.head.appendChild(s)}};h();C25.srv(h)})();</script>`;
}
const closed = g => !!END[g] && Date.now() >= END[g];
const holdPage = g => `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>期末 25 題 闖關 準備 中</title></head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0B1026;color:#fff;font:700 30px/1.6 'Noto Sans TC',sans-serif;text-align:center;padding:24px;box-sizing:border-box">
<div>🛠️ 期末 25 題 闖關<br>老師 正在 檢查 題目，<br>檢查 好 了 就 會 打開。<br><a href="../index.html" style="display:inline-block;margin-top:24px;padding:14px 28px;border-radius:16px;background:#FFD54A;color:#222;text-decoration:none">🏠 回 總首頁</a></div></body></html>`;
module.exports = { HOLD, holdPage, END, DUE, gateHome, hideLinks, closed, closedPage: C25.closedPage };
