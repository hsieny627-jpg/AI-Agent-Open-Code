/* midterm/_fin_zh.js — 🏁 四年級 期末 的 逐字 中文 修正（2026-12-03 第七十一次 第 1 點）
 * 老師：期末 網站 和 老師看板 上 in 寫成「進來」、a 寫成「一位」、問句 裡 的 do 寫成「有」➜ 改成 跟 ⚔️ 左右 對戰 一樣：
 *   in ＝ 在（Come in 照舊 ＝ 進來）、a ＝ 一隻（a fish ＝ 一條、a robot／a ghost ＝ 一個、a house ＝ 一間）、問句 開頭 的 Do ＝ 嗎（Yes, I do. 的 do 照舊 ＝ 有）。
 * ⚠ 只 用 在 期末（XBF、期末 秒懂 動畫、老師看板 g4gm_g4f-）；期中（He is a teacher. 的 a ＝ 一位）不 改。
 *   gxFin(句子) ➜ 這一句 的 修正 表；pz(字 陣列, 第幾個, 表) ➜ 中文 或 undefined（網頁 也 用 同 一個 函式：pz.toString()）。 */
function gxFin(s) {
  s = String(s || ''); const g = {};
  if (/\bDo you\b/.test(s)) g['^do'] = '嗎';
  if (/\bin\b/i.test(s) && !/\bcome in\b/i.test(s)) g.in = '在';
  if (/\ba\b/i.test(s)) { g.a = '一隻'; g['a fish'] = '一條'; g['a robot'] = '一個'; g['a _ robot'] = '一個'; g['a ghost'] = '一個'; g['a _ ghost'] = '一個'; g['a house'] = '一間'; g['a _ house'] = '一間'; }
  /* 2026-12-05 第七十二次 第 3 點：No, I don’t. 的 don’t ＝ 沒有（以前 期中 字典「不要」）；living room ＝ 客廳、dining room ＝ 飯廳（以前「生活 房間」）*/
  if (/\bdon[’']t\b/i.test(s)) g["don't"] = '沒有';
  if (/\bliving room\b/i.test(s)) { g['living room'] = '客廳'; g['^room'] = ''; }
  if (/\bdining room\b/i.test(s)) { g['dining room'] = '飯廳'; g['^room'] = ''; }
  return g;
}
function pz(T, i, g) {
  if (!g) return undefined;
  var n = function (x) { return String(x || '').replace(/[.,?!]+$/, '').replace(/’/g, "'").toLowerCase(); };
  var w = String(T[i] || '').replace(/[.,?!]+$/, ''), k = n(T[i]), j = i + 1;
  while (j < T.length && /^[.,?!]+$/.test(T[j])) j++;
  var n1 = n(T[j]), n2 = n(T[j + 1]);
  if (w === 'Do' && g['^do'] !== undefined) return g['^do'];
  if (k === 'room' && g['^room'] !== undefined && i > 0 && /^(living|dining)$/i.test(String(T[i - 1]))) return g['^room'];
  if (g[k + ' ' + n1] !== undefined) return g[k + ' ' + n1];
  if (g[k + ' _ ' + n2] !== undefined) return g[k + ' _ ' + n2];
  if (k !== 'do' && g[k] !== undefined) return g[k];
  return undefined;
}
module.exports = { gxFin, pz };
