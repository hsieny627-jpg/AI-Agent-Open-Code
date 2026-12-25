/* snd/_data.js — 🎤 字母的聲音 錄音任務（老師 12/21 第 3-(6) 點、12/24「③ 分兩批、每台題目不一樣；先試錄的班：每一班」）
 * 兩個任務：a ＝ Aa～Nn（14 個字母）、o ＝ Oo～Zz（12 個字母）。字母、聲音檔、容易搞混的字母都用 phonics/_abc.js 那一份（老師確認過的聲音）。
 * 👂「聽聲音選字母」的題目固定下來（成績系統只記得「選第 1～4 個」，所以第幾題 ＝ 哪一個字母＋哪三個錯的，永遠不變；只可以接在後面）：
 *   第 0～25 題 ＝ 簡單（錯的選項聲音差很多）；第 26～51 題 ＝ 進階（一定有一個容易搞混的）。
 * 🔒 c／k／q／x 不一起（聲音一樣）、s／z 不一起（老師第七十四次）。 */
'use strict';
const ABC = require('../phonics/_abc.js');
const SETS = { a: { n: 'Aa～Nn', L: 'abcdefghijklmn' }, o: { n: 'Oo～Zz', L: 'opqrstuvwxyz' } };
const bad = (a, b) => a === b || (ABC.SAME[a] || []).indexOf(b) >= 0 || (a + b === 'sz' || a + b === 'zs');
const cf = (a, b) => ABC.BY[a].cf.indexOf(b) >= 0 || ABC.BY[b].cf.indexOf(a) >= 0;
let sd = 20261225; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
const sh = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; };
const ALL = ABC.A.map(x => x.L), VOW = 'aeiou';
const okSet = L => L.every((a, i) => L.every((b, j) => i === j || !bad(a, b)));
function pick(L, hard) { const must = hard ? sh(ABC.BY[L].cf.filter(x => !bad(L, x))).slice(0, 1) : []; let out = must.slice();
  for (const x of sh(ALL)) { if (out.length === 3) break; if (out.indexOf(x) >= 0 || !okSet([L].concat(out, x))) continue; if (!hard && (cf(L, x) || out.some(y => cf(x, y)))) continue; if (VOW.indexOf(L) < 0 && VOW.indexOf(x) >= 0 && out.some(y => VOW.indexOf(y) >= 0)) continue; out.push(x); }
  if (out.length !== 3) throw new Error('選項不夠 ' + L); return out; }
const Q = ALL.map(L => ({ L, o: [L].concat(pick(L, 0)) })).concat(ALL.map(L => ({ L, o: [L].concat(pick(L, 1)), h: 1 })));
module.exports = { SETS, ABC, Q, bad, cf };
