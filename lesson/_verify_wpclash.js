/* lesson/_verify_wpclash.js — 第一百三十二次（老師 截圖：夢想 寫 短文 頁 的 秒懂 頁 每 一格 後面 多 了 金色 方塊 ＝ 那 一頁 自己 的 .go／.nm 樣式 撞名）
 * 全站 每 一個 有 秒懂 頁（#wpop）的 網頁：打開 player、hospital 的 秒懂 頁，把 裡面 每 一個 元素 的 樣式 跟「乾淨 的 標準 頁」比；不 一樣 ＝ 撞名 ＝ 失敗。
 * node lesson/_verify_wpclash.js　（只 印 失敗＋一行 總結；擋 掉 外部 網路；一個 資料夾 超過 8 頁 ＝ 量 前 2 頁，ALL=1 ＝ 全部）*/
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), WP = require('./_wpop.js');
const REF = path.join(__dirname, '_wpclash_ref.html');
fs.writeFileSync(REF, '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;background:#0B1020}' + WP.CSS + '</style></head><body>' + WP.html('../phonics/au/') + '</body></html>');
const list = cp.execSync("grep -rl --include=*.html '#wpop' . ", { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(f => f && !/_wpclash_ref|^\.\/listen\//.test(f)).sort();
const by = {}; list.forEach(f => { const d = path.dirname(f); (by[d] = by[d] || []).push(f); });
let pages = process.argv.slice(2).map(f => './' + f); if (!pages.length) Object.keys(by).forEach(d => { pages = pages.concat(process.env.ALL || by[d].length <= 8 ? by[d] : by[d].slice(0, 2)); });
/* 只 比「不會 繼承」而且 跟 字 的 大小 無關 的 樣式（繼承 來 的 字 顏色、置中、em 換算 的 px 每 個 網站 本來 就 不同，不是 撞名）*/
const PROPS = ['backgroundImage', 'backgroundColor', 'display', 'flexDirection', 'flexWrap', 'position', 'borderTopStyle', 'animationName', 'float', 'textDecorationLine', 'gridAutoFlow', 'alignItems', 'justifyContent', 'boxShadowOn', 'overflowX'];
const snap = PR => { const o = document.getElementById('wpop'), out = {}; if (!o) return null;
  [].forEach.call(o.querySelectorAll('*'), function (e) { if (e.closest('svg') && e.tagName.toLowerCase() !== 'svg') return; var k = '', x = e; while (x && x !== o) { var i = [].indexOf.call(x.parentNode.children, x); k = '/' + x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + '.' + String(x.className && x.className.baseVal != null ? x.className.baseVal : x.className).replace(/\s+/g, '.') + k;   /* 不 放 第 幾 個：每 個 網站 的 字典 不同，欄 數 可能 不同；同 一種 元素 比 第一個 */ x = x.parentNode; }
    var cs = getComputedStyle(e), v = {}; if (out[k] || e.id === 'wpY' || e.id === 'wpT' || e.id === 'wpH' || e.id === 'wpH2') return;   /* 這 幾 顆 有 沒有 出現 看 那 一頁 的 字典，不是 樣式 */ PR.forEach(function (p) { v[p] = p === 'boxShadowOn' ? (cs.boxShadow === 'none' ? '沒有' : '有') : cs[p]; }); out[k] = v; }); return out; };
const F = []; let n = 0;
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } }); await ctx.route('**/*', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
  await ctx.addInitScript(() => { window.__DROPEN = 1; window.__DRFAST = 1; window.__R2OPEN = 1; window.__R2TM = 1; try { localStorage.setItem('t25ok', String(Date.now() + 9e6)); } catch (e) {} });
  const run = async f => { const p = await ctx.newPage(); p.on('dialog', d => d.dismiss().catch(() => {})); await p.goto('file://' + path.join(ROOT, f)).catch(() => {}); await p.waitForTimeout(500);
    if (!(await p.evaluate(() => typeof window.WPOP === 'function'))) { await p.close(); return null; } const R = {};
    for (const w of ['player', 'hospital']) { await p.evaluate(w => { window.WPOP(w, '中文', ''); }, w); await p.waitForTimeout(1500); await p.evaluate(() => { var s = document.querySelectorAll('#wpop .wpsw button'); s[s.length - 1].click(); }); await p.waitForTimeout(250); R[w] = await p.evaluate(snap, PROPS); }
    await p.close(); return R; };
  const ref = await run(path.relative(ROOT, REF)); if (!ref) { console.log('❌ 標準 頁 打不開'); process.exit(1); }
  const one = async f => { const r = await run(f); if (!r) return; n++; const bad = {};
    for (const w of Object.keys(ref)) for (const k of Object.keys(ref[w])) { const a = ref[w][k], c = (r[w] || {})[k]; if (!c) continue; PROPS.forEach(p => { if (a[p] !== c[p]) bad[k.replace(/\[\d+\]/g, '').split('/').pop() + ' 的 ' + p + '：' + String(c[p]).slice(0, 50) + '（應該 ' + String(a[p]).slice(0, 30) + '）'] = 1; }); }
    const L = Object.keys(bad); if (L.length) F.push(f + ' ➜ ' + L.slice(0, 4).join('；') + (L.length > 4 ? ' …共 ' + L.length + ' 處' : '')); };
  const Q = pages.slice(); await Promise.all([0, 1, 2, 3, 4].map(async () => { while (Q.length) await one(Q.shift()); }));
  await b.close(); try { fs.unlinkSync(REF); } catch (e) {}
  F.forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌' : '✅') + ' 秒懂 頁 樣式 撞名 檢查：' + n + ' 頁（全站 ' + list.length + ' 頁 有 秒懂 頁），' + F.length + ' 頁 失敗'); process.exit(F.length ? 1 : 0); })();
