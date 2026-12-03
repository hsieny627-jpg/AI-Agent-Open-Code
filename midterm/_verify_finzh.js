/* midterm/_verify_finzh.js — 2026-12-03 第七十一次 第 1 點 量測：🏁 四年級 期末 in ＝ 在、a ＝ 一隻（一條／一個）、問句 Do ＝ 嗎；期中 不 變。只 印 失敗。
 *   node midterm/_verify_finzh.js   （網頁 tfin.html 的 gloss()、期末 秒懂 動畫、老師看板 題庫 g4gm_g4f-f25）；不 連 網路、不 送 成績 */
const { chromium } = require('playwright'), path = require('path'); const E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
const BADW = (t, z) => (/^Do$/.test(t) && z !== '嗎') || (/^in$/i.test(t) && z === '進來') || (/^a$/i.test(t) && z === '一位');
/* ① 期末 秒懂 動畫 */
const RV = require('./_fin_rva.js'); ok(!RV.err.length, '期末 動畫 err：' + RV.err.join('；'));
RV.list.forEach(a => a.sc.concat(a.qz || []).forEach(c => [c.t, c.t2].forEach(T => (T || []).forEach(([t, z]) => ok(!BADW(t.replace(/[.,?!]+$/, ''), z) || /Come/.test(c.en), '動畫 ' + a.nm + '：' + c.en + ' 的 ' + t + ' ＝ ' + z)))));
/* ② 老師看板 */
const B = require('../score/_bank.js'); const BK = B.BANK || B; ok(BK['g4gm_g4f-f25'], '老師看板 沒有 g4gm_g4f-f25');
(BK['g4gm_g4f-f25'] || { qs: [] }).qs.forEach((q, i) => (q.ag || []).forEach(([t, z], j) => ok(!BADW(t.replace(/[.,?!]+$/, ''), z) || /Come in/i.test(q.ae || ''), '老師看板 第 ' + i + ' 題 ' + q.ae + ' 的 ' + t + ' ＝ ' + z)));
/* ③ 網頁 */
(async () => {
  const br = await chromium.launch(), ctx = await br.newContext(); await ctx.route(/^https?:\/\//, r => r.abort());
  await ctx.addInitScript(() => { window.__T25OK = 1; }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(__dirname, 'tfin.html')); await p.waitForTimeout(800);
  const G = (s, bk) => p.evaluate(([s, bk]) => { XBK = bk; const d = document.createElement('div'); d.innerHTML = gloss(s, null, 0); return [...d.querySelectorAll('.gw')].map(x => [x.querySelector('b').textContent, x.querySelector('i').textContent]); }, [s, bk]);
  const want = [['Do you have a fish? No, I don’t. I have a cat.', { Do: '嗎', 'a@3': '一條', 'a@10': '一隻' }], ['She’s in the kitchen.', { in: '在' }], ['Welcome! Come in, please.', { in: '進來' }], ['Yes, I do.', { 'do.': '有' }], ['It’s a cool robot.', { a: '一個' }]];
  for (const [s, w] of want) { const r = await G(s, 'F'); Object.keys(w).forEach(k => { const [t, at] = k.split('@'); const hit = at ? r[+at] : r.find(x => x[0] === t || x[0].replace(/[.,?!]+$/, '') === t); ok(hit && hit[1] === w[k], '期末 網頁 「' + s + '」' + t + ' 要 ＝ ' + w[k] + '（現在 ' + (hit ? hit[1] : '找不到') + '）'); }); }
  const mid = await G('He is a teacher.', 'A'); ok(mid[2] && mid[2][1] === '一位', '期中 不 可以 改：He is a teacher. 的 a 要 照舊 一位（現在 ' + (mid[2] || [])[1] + '）');
  ok(!errs.length, '網頁 錯誤：' + errs.join('；')); await br.close();
  console.log(E.length ? E.slice(0, 40).join('\n') : ''); console.log('四年級 期末 中文 修正：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0);
})();
