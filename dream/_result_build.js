/* dream/_result_build.js — 2026-12-18 第一百二十八次：📊 夢想 結果 頁 ➜ dream/result.html（node dream/_result_build.js；dream/_build.js 最後 也 會 跑）。
 * 統計 函式 ＝ 從 review2/_result85.js 原封不動 取 出來（兩個 結果 頁 同 一份；那邊 改 了 這裡 重 build 就 跟著 變；取 不到 ＝ build 失敗）。
 * 算法 dream/_result_calc.js、畫面 dream/_result_ui.js；題目 dream/_test_data.js；班級 dream/_gate.js。量測（算法 用 手算 數字 核對＋頁面）node dream/_verify_129.js。 */
const fs = require('fs'), path = require('path');
const TD = require('./_test_data.js'), GATE = require('./_gate.js');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
function stats() { const s = rd('../review2/_result85.js'), cut = (a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('review2/_result85.js 找不到 統計 函式：' + a); return s.slice(i, j); };
  const out = cut('function avg(a)', 'function sigTxt(') + cut('function alpha(rows)', '/* ── 圖');
  ['function avg(', 'function sd(', 'function f1(', 'function f2(', 'function paired(', 'function sizeTxt(', 'function alpha(', 'function pT(', 'function ncdf('].forEach(k => { if (out.indexOf(k) < 0) throw new Error('統計 函式 少 了 ' + k); });
  return out; }
const strip = it => it.map(x => { const o = { p: x.p, type: x.type, pts: x.pts }; ['au', 'q', 'ans', 's'].forEach(k => { if (x[k] != null) o[k] = x[k]; }); return o; });
const DATA = 'var TD=' + JSON.stringify({ A: { items: strip(TD.A.items) }, B: { items: strip(TD.B.items) } }) + ',TSV=' + JSON.stringify(TD.SV) + ',TFORMA=' + JSON.stringify(TD.FORMA) + ',DRCLS=' + JSON.stringify(GATE.CLS) + ';';
const CALC = () => stats() + '\n' + rd('_result_calc.js').replace(/if \(typeof module[^\n]*\n?/, '');
module.exports = { stats, DATA, CALC };
const CSS = `
@font-face{font-family:Andika;src:url(../words/fonts/andika-400.woff2) format("woff2");font-weight:400}@font-face{font-family:Andika;src:url(../words/fonts/andika-700.woff2) format("woff2");font-weight:700 900}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#24305E,#0B1026 70%);color:#fff;font:21px/1.55 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}
.en{font-family:Andika,sans-serif;font-weight:700;color:#FFE9A8}button{font:inherit;cursor:pointer}small{font-size:20px;font-weight:700;color:#BFD0F5}
.top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;background:#05081A;border-bottom:2px solid #3A4A86}
.top h1{font-size:28px;margin:0 10px 0 0;color:#FFD54A;flex:1}.top a{display:inline-flex;align-items:center;min-height:60px;padding:6px 16px;border-radius:14px;border:2px solid #8FA4D8;background:#1C2650;color:#fff;font-size:21px;font-weight:900;text-decoration:none}
.box{margin:12px;padding:12px 14px;border-radius:18px;background:#14204A;border:3px solid #3D4C85}h2{margin:0 0 10px;font-size:28px;color:#FFD54A}h3{margin:16px 0 6px;font-size:24px;color:#9BF5B8}
#cls,#tabs{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.gl{font-size:22px;font-weight:900;color:#9BF5B8;margin:0 2px 0 8px}
#cls button{min-height:64px;min-width:96px;border:2px solid #8FA4D8;border-radius:14px;background:#1C2650;color:#fff;font-size:24px;font-weight:900;padding:2px 12px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2}#cls button small{font-size:18px}
#cls button.on{background:#FFD54A;color:#2A1A00;border-color:#FFD54A}#cls button.on small{color:#5A4000}
#tabs button{min-height:60px;padding:4px 16px;border-radius:999px;border:2px solid #5C6DA8;background:#101A3C;color:#fff;font-size:21px;font-weight:900}#tabs button.on{background:#39D98A;color:#062414;border-color:#39D98A}
#st{font-size:20px;color:#CFE0FF;margin-top:8px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:8px 0}.tiles div{padding:10px;border-radius:16px;background:#0E1533;border:2px solid #34405E;text-align:center;font-size:20px}.tiles b{display:block;font-size:42px;line-height:1.15;color:#FFD54A}
.up{color:#7CF0A8!important}.dn{color:#FFB3A8!important}.gyt{color:#8C97B0}
.b2{display:grid;grid-template-columns:minmax(120px,220px) 1fr 110px;gap:10px;align-items:center;margin:10px 0;padding:8px 10px;border-radius:14px;background:#0E1533}.bl{font-size:22px;font-weight:900}.bd{font-size:30px;font-weight:900;text-align:right}
.br{display:flex;align-items:center;gap:8px;margin:3px 0}.br span{flex:0 0 52px;font-size:20px;color:#CFE0FF}.br i{display:block;height:26px;border-radius:8px;min-width:4px;transition:width .8s}.br i.pa{background:#7FA8FF}.br i.pb{background:#39D98A}.br b{font-size:22px;white-space:nowrap}
.vd{margin:10px 0;padding:10px 14px;border-radius:14px;font-size:23px;font-weight:800;border:3px solid}.vd.ok{background:#0F3A26;border-color:#39D98A;color:#C9FFE0}.vd.dn{background:#3A1512;border-color:#FF8A7A}.vd.gy{background:#1B2340;border-color:#5C6DA8;color:#DCE6FF;font-weight:700}
.cnt{font-size:23px;margin:6px 0}.cnt b{font-size:30px}.mini{font-size:20px;color:#CFE0FF;margin:-4px 0 8px 12px}.nt{font-size:20px;color:#CFE0FF;margin:10px 0 0}
.tw{overflow-x:auto}table.tb{border-collapse:collapse;width:100%;font-size:21px;margin:8px 0}.tb th,.tb td{border-bottom:1px solid #2A3466;padding:8px 6px;text-align:center}.tb th{color:#FFD54A;font-size:20px;white-space:nowrap}.tb td.l{text-align:left}.tb td small{display:block;font-size:18px}
#t3 tr[data-stu]{cursor:pointer}#t3 tr[data-stu]:hover{background:#1C2A5C}.cid{color:#FFD54A}.nm130{color:#9BF5B8;font-weight:900;margin-left:8px}.nmb130{min-height:60px;border-radius:14px;border:2px solid #8FA4D8;background:#1C2650;color:#fff;font:inherit;font-size:20px;font-weight:900;padding:4px 16px;margin-left:12px;cursor:pointer}.nmb130.hot{background:#12381F;border-color:#3DDC84;color:#9BF5B8}.bd2{display:inline-block;min-width:64px;padding:2px 10px;border-radius:10px;color:#fff}
.tg{display:inline-block;font-size:18px;padding:0 8px;border-radius:8px;background:#5A3A00;color:#FFE1A0;font-weight:700}.tg.b{background:#17406B;color:#CFEAFF}
.how div{margin:8px 0;padding:10px 14px;border-radius:14px;background:#0E1533;font-size:21px}.how b{display:block;color:#FFD54A;font-size:23px}.how .warn{border:3px solid #FF8A7A;background:#2A1414}
button.big{min-height:68px;padding:8px 26px;border-radius:16px;border:0;background:#FFD54A;color:#2A1A00;font-size:24px;font-weight:900}button.big.g{background:#3D4C85;color:#fff}
.lockp{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-size:28px;text-align:center;padding:20px}.lockp a{min-height:68px;display:inline-flex;align-items:center;padding:8px 26px;border-radius:16px;background:#FFD54A;color:#2A1A00;font-weight:900;text-decoration:none}
#u128{position:fixed;inset:0;z-index:90;background:rgba(3,5,14,.95);display:none;overflow:auto;padding:14px}#u128.on{display:block}#u128 .dg{max-width:1100px;margin:0 auto;background:#0E1533;border:3px solid #FFD54A;border-radius:24px;padding:14px 18px}
#u128 .x{float:right;min-height:60px;min-width:60px;font-size:28px;border:0;border-radius:16px;background:#FF6B6B;color:#fff}.us{opacity:0;transform:translateY(24px);transition:all .6s;border-top:2px dashed #2A3466;margin-top:12px;padding-top:10px}.us.go{opacity:1;transform:none}
.us h4{margin:0 0 8px;font-size:25px;color:#9BF5B8}.say{font-size:23px;margin:6px 0}.say.sm{font-size:21px;color:#DCE6FF}.ub{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:16px}#u128 .b2{background:#141C3F}
@media(max-width:700px){.b2{grid-template-columns:1fr}.bd{text-align:left}}
@media print{body{background:#fff;color:#000}.top,.box,.ub,#u128 .x{display:none!important}#u128{position:static;background:#fff;padding:0}#u128 .dg{border:0;background:#fff;color:#000}.us{opacity:1;transform:none}#u128 h2,.us h4,.tb th,.cid{color:#000}.b2,#u128 .b2{background:#fff;border:1px solid #999}.say.sm,.br span,small{color:#333}.up{color:#0A6B33!important}.dn{color:#A32015!important}.tb td,.tb th{border-bottom:1px solid #999}}
`;
const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>📊 我 的 夢想 結果 頁（老師）</title><style>${CSS}</style></head><body>
<script src="../score/url.js"></script><script src="../live/fb.js"></script><script>${rd('../live/_db.js')}</script>
<div class="top"><h1>📊 我 的 夢想 結果 頁</h1><a href="teacher.html">👩‍🏫 夢想 老師 專區</a><a href="../teacher/index.html">⬅ 老師看板</a></div>
<div class="box"><h2>① 先 選 班 <small>（可以 點 好幾 班，合 起來 算）</small> <button id="nmb" class="nmb130" onclick="names(1)">👩‍🏫 顯示 姓名</button></h2><div id="cls"></div><div id="st"></div></div>
<div class="box"><div id="tabs"></div></div>
<div class="box" id="pane"></div><div id="u128"></div>
<script>${DATA}
${CALC()}
${rd('_result_ui.js')}</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'result.html'), html);
/* teacher.html 的 入口（_teacher_build.js 也 有；這裡 再 檢查 一次）*/
if (rd('teacher.html').indexOf('href="result.html"') < 0) throw new Error('dream/teacher.html 沒有 result.html 的 入口（先 node dream/_teacher_build.js）');
console.log('result.html ok（統計 函式 取 自 review2/_result85.js）');
