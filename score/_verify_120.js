/* score/_verify_120.js — 第一百二十次：👩‍🏫 老師 改判 給 學生／家長 看（只 印 失敗＋一行 總結）  node score/_verify_120.js
 * ① _calc.js：hwFix ➜ me().tf ＝ [名稱, 第幾題, 對／錯, 時間]（14 天 內、最新 在 前、最多 10）
 * ② 在家複習 首頁（三、四年級）✕ 三種 螢幕：登入 ＋ 伺服器 有 tf ＝ 橫幅 下面〔👩‍🏫 老師 改判〕一行，字 ≧ 20、不 超出；沒有 tf ＝ 不 出現
 * ③ 老師看板 給家長 週報 文字 有「老師看過孩子手寫的字，改判」（pmTf 存在）*/
const fs = require('fs'), path = require('path'), { chromium } = require('/opt/node22/lib/node_modules/playwright');
const ROOT = path.join(__dirname, '..'), SC = require('./_calc.js'); let n = 0; const E = []; const ok = (c, m) => { n++; if (!c) E.push(m); };
const now = Date.now();
{ const r = { u: 'u1', id: '30401', set: 'g3gm_lw-q5', name: '✍️ 字母 書寫', m: 'q', t: now - 3600e3, qs: [[0, 0, 5, 0, 0, 0, '~draw', '*A:00']] };
  const old = { u: 'u2', id: '30401', set: 'g3gm_lw-q5', name: '舊', m: 'q', t: now - 20 * 864e5, qs: [[0, 0, 5, 0, 0, 0, '~draw', '*A:00']] };
  SC.hwFix([r, old], [{ u: 'u1', q: 0, v: 1, t: now }, { u: 'u2', q: 0, v: 1, t: now }]);
  ok(r.tf && r.tf[0] === 1 && r.qs[0][0] === 1, '① hwFix 沒有 改 對');
  const m = SC.me([r, old], now); ok(m.tf && m.tf.length === 1 && m.tf[0][0] === '✍️ 字母 書寫' && m.tf[0][1] === 1 && m.tf[0][2] === 1, '① me().tf 不對 ' + JSON.stringify(m.tf)); }
ok(/function pmTf/.test(fs.readFileSync(path.join(ROOT, 'teacher/index.html'), 'utf8')), '③ 老師看板 沒有 pmTf');
ok(/改判 \d|老師看過孩子手寫的字/.test(fs.readFileSync(path.join(ROOT, 'score/_teacher.js'), 'utf8')), '③ 家長 週報 沒有 改判 文字');
(async () => { const br = await chromium.launch();
  for (const g of [3, 4]) for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) for (const has of [1, 0]) { const tag = g + '年級 ' + vp.join('×') + (has ? ' 有' : ' 沒有') + ' tf';
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await ctx.route(/firebase|gstatic|googleapis/, r => r.abort());
    await ctx.route('**/score/url.js', r => r.fulfill({ body: 'window.SCORE_URL="https://script.test/exec";', contentType: 'text/javascript' }));
    await ctx.route(/script\.test/, r => { const u = r.request().url(); r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify(/a=me/.test(u) ? { ok: true, me: { s: {}, w: [], tf: has ? [['✍️ 字母 書寫', 3, 1, now], ['🧱 第三課 基本 4', 2, 0, now - 1e3]] : [] }, tr: 0 } : { ok: true }) }); });
    const id = g + '0401';
    await p.addInitScript(id => { localStorage.setItem('score_last', JSON.stringify(id)); localStorage.setItem('score_id_g' + id[0], JSON.stringify(id)); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); }, id);
    await p.goto('file://' + path.join(ROOT, 'g' + g + '-review', 'index.html')); await p.waitForTimeout(900);
    const r = await p.evaluate(() => { const o = document.getElementById('sctf'); if (!o) return null; const R = o.getBoundingClientRect(); return { t: o.textContent, fs: parseFloat(getComputedStyle(o).fontSize), fit: R.left >= -1 && R.right <= innerWidth + 1, h: R.height }; });
    if (has) { ok(r, tag + ' 沒有〔👩‍🏫 老師 改判〕'); if (r) { ok(/第 3 題 ➜ ✔ 改成 對/.test(r.t) && /✖ 改成 錯/.test(r.t), tag + ' 文字 不對 ' + r.t); ok(r.fs >= 20, tag + ' 字 太 小 ' + r.fs); ok(r.fit, tag + ' 超出 畫面'); } }
    else ok(!r, tag + ' 沒有 改判 卻 出現');
    ok(!errs.length, tag + ' 程式 錯誤 ' + errs[0]); await ctx.close(); }
  await br.close(); E.forEach(e => console.log('❌ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
