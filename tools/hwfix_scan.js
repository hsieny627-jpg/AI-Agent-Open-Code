/* tools/hwfix_scan.js — 2026-12-16 第一百二十次 第 2 點：找「電腦 判錯、老師 改判」的 規律（不 送 網路、不 改 任何 檔）
 *   用法：老師 從 試算表 下載 兩個 分頁 成 CSV（檔案 ➜ 下載 ➜ 逗號分隔值）：「改判」「紀錄」
 *         node tools/hwfix_scan.js 改判.csv 紀錄.csv
 *   ⚠ 這 兩個 檔 有 學生 資料：放 在 自己 電腦（或 scratchpad），**不可以 放 進 repo**。
 *   印：每 一個 被 老師 改判 的 字母：電腦 當時 怎麼 判（~line 頂天立地／~draw 寫成 別的／~jbar／~idot）、老師 判、
 *       用 現在 的 g3mid/_hw.js＋hwDecide 重新 判 一次 ➜ 算 出「現在 還 會 判錯 幾 題」，照 字母、照 原因 統計（找 規律 改 _hw.js 用）*/
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const HW = require(path.join(ROOT, 'g3mid/_hw.js')).HW;
const B = fs.readFileSync(path.join(ROOT, 'g3mid/_build.js'), 'utf8'), i0 = B.indexOf('function hwDecide('), i1 = B.indexOf('\nfunction ', i0 + 10);
const hwDecide = new Function('HW', B.slice(i0, i1) + '\nreturn hwDecide;')(HW);
const SKC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
function skDec(e) { const o = []; String(e || '').slice(1).split('/').forEach(p => { const m = /^([A-Za-z]):(.*)$/.exec(p); if (!m) return;
  const st = m[2].split('@')[0].split(',').filter(Boolean).map(s => { const L = []; for (let i = 0; i + 1 < s.length; i += 2) L.push([SKC.indexOf(s[i]) / 61 * 3.4, SKC.indexOf(s[i + 1]) / 61 * 3.5 - .25]); return L; });
  o.push([m[1], st]); }); return o; }
function csv(t) { const R = []; let row = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i];
  if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
  else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); R.push(row); row = []; f = ''; } else f += c; }
  if (f || row.length) { row.push(f); R.push(row); } return R; }
const [fa, fb] = process.argv.slice(2); if (!fa || !fb) { console.log('用法：node tools/hwfix_scan.js 改判.csv 紀錄.csv'); process.exit(1); }
const FX = csv(fs.readFileSync(fa, 'utf8').replace(/^﻿/, '')).slice(1).filter(r => r[3]);   /* 時間,5碼,題組,編號,第幾題,老師判,原因,電腦原判 */
const RC = csv(fs.readFileSync(fb, 'utf8').replace(/^﻿/, '')), H = RC[0], iu = H.indexOf('編號'), iq = H.indexOf('每題');
if (iu < 0 || iq < 0) { console.log('紀錄.csv 找不到「編號」「每題」欄'); process.exit(1); }
const U = {}; RC.slice(1).forEach(r => { U[r[iu]] = r[iq]; });
const by = {}, why = {}; let n = 0, still = 0, miss = 0;
FX.forEach(f => { let qs; try { qs = JSON.parse(U[f[3]] || 'null'); } catch (e) { qs = null; } const q = qs && qs[+f[4]]; if (!q || typeof q[7] !== 'string') { miss++; return; }
  const tv = String(f[5]) === '1' || f[5] === '✔' || /true/i.test(f[5]) ? 1 : 0, r0 = String(q[6] || '');
  skDec(q[7]).forEach(([ch, sk]) => { if (!sk.length) return; n++; const D = hwDecide(sk, ch), now = D.k === 'ok' ? 1 : 0, wrong = now !== tv; if (wrong) still++;
    const k = ch; by[k] = by[k] || { n: 0, still: 0, k: {} }; by[k].n++; if (wrong) { by[k].still++; by[k].k[D.k] = (by[k].k[D.k] || 0) + 1; }
    const w = (r0 || '(沒寫)') + ' ➜ 老師 ' + (tv ? '對' : '錯'); why[w] = (why[w] || 0) + 1; }); });
console.log('改判 ' + FX.length + ' 筆、字母 ' + n + ' 個；找不到 紀錄 ' + miss + ' 筆');
console.log('用 現在 的 _hw.js 重 判：還是 跟 老師 不一樣 ' + still + ' 個（' + (n ? Math.round(still / n * 100) : 0) + '%）');
console.log('\n電腦 當時 的 原因 ➜ 老師 判：'); Object.keys(why).sort((a, b) => why[b] - why[a]).forEach(k => console.log('  ' + k + '：' + why[k]));
console.log('\n每 一個 字母（還是 判錯 的 多 的 在 前）：'); Object.keys(by).sort((a, b) => by[b].still - by[a].still).forEach(k => console.log('  ' + k + '：改判 ' + by[k].n + '、現在 還 判錯 ' + by[k].still + (by[k].still ? '（' + Object.keys(by[k].k).map(x => x + ' ' + by[k].k[x]).join('、') + '）' : '')));
