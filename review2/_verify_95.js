/* review2/_verify_95.js — 第九十五次 量測（只 印 失敗＋一行 總結）
 *  ① 四年級 在家複習 有〔🐾 Review 2〕② 作品牆 沒有 班級／號碼、沒有〔我 也 要 寫〕〔老師〕、隨機 排 ③ 選 單字 一次 一步＋表格＋名字 動畫（3 種 螢幕）
 *  ④ 老師 專區 全部 作品 有 班級＋號碼＋姓名 ⑤ 🌙 課後 時間 規則 ⑥ result.html 表格 不 重疊、⑦ 動畫 6 幕 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const R = path.join(__dirname, '..');
(async () => {
  const g4 = fs.readFileSync(path.join(R, 'g4-review/index.html'), 'utf8'), g3 = fs.readFileSync(path.join(R, 'g3-review/index.html'), 'utf8');
  ok(/<a id="gor2"( hidden)? href="\.\.\/review2\/index\.html\?home=1">/.test(g4), '四年級 在家複習 沒有 Review 2 按鈕'); ok(!/<a id="gor2"/.test(g3), '三年級 不該 有 Review 2');
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); /* 第一百一十六次：Review 2 每 班 鎖（_andika.js）➜ 量測 一律 開 */ const _np = b.newPage.bind(b), _nc = b.newContext.bind(b); b.newPage = async o => { const q = await _np(o); await q.addInitScript(() => { window.__R2OPEN = 1; }); return q; }; b.newContext = async o => { const c = await _nc(o); await c.addInitScript(() => { window.__R2OPEN = 1; }); return c; };
  const W = { a1: { m: ['40209'], c: { pet: 'cat', nm: 'Amy', sx: 'g', pnm: 'Coco', col: 'white', lk: 'fish', cn: 'sing' }, t: 1, ok: 1 }, a2: { m: ['40218', '40203'], c: { pet: 'dog', nm: 'Ken', sx: 'b', pnm: 'Max', col: 'black', lk: 'bones', cn: 'run' }, t: 2, ok: 1 }, a3: { m: ['40230'], c: { pet: 'fish', nm: 'Leo', sx: 'b', pnm: 'Lucky', col: 'red', lk: 'bugs', cn: 'swim' }, t: 3, ok: 1 } };
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.goto('file://' + __dirname + '/story.html'); await p.waitForTimeout(500);
    await p.evaluate(W => { window.SCID = '40230'; LDB.on = () => true; LDB.poll = (k, ms, cb) => { cb(/r2h$/.test(k) ? {} : /r2$/.test(k) ? JSON.parse(JSON.stringify(W)) : null); return () => {}; }; document.querySelectorAll('.ov').forEach(o => o.classList.remove('on')); scr('wall'); }, W);
    await p.waitForTimeout(300);
    const wt = await p.evaluate(() => document.getElementById('wall').innerText);
    ok(!/40[0-9]{3}|\d{3} ?班/.test(wt), w + ' 作品牆 出現 班級／號碼：' + wt.slice(0, 80)); ok(!/我 也 要 寫|老師（名字/.test(wt), w + ' 作品牆 還有 看不懂 的 兩個 按鈕');
    ok(/⭐ 我 的 作品/.test(wt), w + ' 自己 的 作品 沒有 ⭐'); ok(await p.evaluate(() => document.querySelectorAll('#wall .card').length) === 3, w + ' 作品 數 不對');
    const ord = await p.evaluate(() => { var a = []; for (var i = 0; i < 40; i++) { WSEED = Math.floor(Math.random() * 1e9); a.push(['a1', 'a2', 'a3'].sort(function (x, y) { return wHash(x) - wHash(y); }).join()); } return new Set(a).size; });
    ok(ord >= 3, w + ' 作品 順序 沒有 隨機（' + ord + ' 種）');
    /* 選 單字 */
    await p.evaluate(() => { window.__R2ANIOK = 1; /* 第九十八次：假設 看完 動畫 */ ST.ids = ['40230']; ST.mode = 1; ST.__r = 1; ST.__g = 1; ST.ch = { sx: 'b' }; ST.pk = null; pickGo(); var o = document.getElementById('rulesov'); if (o) o.remove(); });
    await p.waitForTimeout(400);
    const st = await p.evaluate(() => ({ vis: [].filter.call(document.querySelectorAll('#picks>.pkrow'), r => r.offsetParent).length, tr: document.querySelectorAll('#picks .p9tab tr').length, pk: ST.pk, go: getComputedStyle(document.getElementById('pgo')).display }));
    ok(st.vis === 1 && st.tr === 7 && st.pk === 0 && st.go === 'none', w + ' 一次 一步 不對 ' + JSON.stringify(st));
    for (const [k, v] of [['pet', 'cat'], ['nm', 'Amy'], ['pnm', 'Max'], ['col', 'red'], ['lk', 'fish'], ['cn', 'sing']]) {
      const cur = await p.evaluate(() => ['pet', 'sx', 'nm', 'pnm', 'col', 'lk', 'cn'][ST.pk]); ok(cur === k, w + ' 自動 下一步 不對：要 ' + k + ' 現在 ' + cur);
      if (k === 'nm') { const hb = await p.evaluate(() => { const e = document.querySelector('.pkrow.p9on .p9hint'), r = e && e.getBoundingClientRect(); return e ? [r.width, e.innerText] : null; }); ok(hb && hb[0] > 300 && /自己 的/.test(hb[1]) && /建議 的/.test(hb[1]), w + ' 名字 提醒 動畫 不見'); }
      await p.evaluate(k => P95.go(['pet', 'sx', 'nm', 'pnm', 'col', 'lk', 'cn'].indexOf(k)), k);
      const bx = await p.evaluate(k => { const cs = [].slice.call(document.querySelectorAll('#picks .pkrow.p9on .chip')).map(c => c.getBoundingClientRect()); let ov = 0; for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const a = cs[i], c = cs[j]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) ov++; } return { ov, minH: Math.min.apply(0, cs.map(c => c.height)), out: cs.filter(c => c.right > innerWidth + 1).length }; }, k);
      ok(bx.ov === 0 && bx.minH >= 64 && bx.out === 0, w + ' ' + k + ' 選項 擠／重疊／超出 ' + JSON.stringify(bx));
      await p.click(`.pkrow.p9on .chip[data-v="${v}"]`); await p.waitForTimeout(600);
    }
    const fin = await p.evaluate(() => ({ t: [].map.call(document.querySelectorAll('#picks .p9tab td.p9e'), function (td) { return [].map.call(td.querySelectorAll('.p9gw > span'), function (e) { return e.textContent; }).join(' '); }).join('\n') /* 第一百三十一次：每 個 字 正下方 多 了 中文＋〔🔍〕➜ 只 比 英文 那 一行 */, go: getComputedStyle(document.getElementById('pgo')).display, dis: document.getElementById('pgo').disabled }));
    ok(/I have a cat\./.test(fin.t) && /My name is Amy\./.test(fin.t) && /He can sing\./.test(fin.t), w + ' 表格 沒有 填 進 字');
    ok(fin.go !== 'none' && !fin.dis, w + ' 全部 選完 沒有 出現〔開始 打字〕');
    ok(!er.length, w + ' 錯誤 ' + er.join('|')); await p.close();
  }
  /* 老師 專區 */
  { const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.goto('file://' + __dirname + '/teacher.html'); await p.waitForTimeout(500);
    const r = await p.evaluate(W => { CLS = '402'; window.W = W; NM = { 40209: '王小明', 40218: '陳小美' }; paint(); return document.getElementById('gal').innerText; }, W);
    ok(/402 班 09 號 王小明/.test(r) && /402 班 18 號 陳小美/.test(r) && /402 班 03 號/.test(r), '老師 專區 全部 作品 沒有 班級＋號碼＋姓名');
    const hm = await p.evaluate(() => { const T = (s) => Date.parse(s + '+08:00'); return [r2Home(T('2026-12-07T15:59')), r2Home(T('2026-12-07T16:00')), r2Home(T('2026-12-09T12:39')), r2Home(T('2026-12-09T12:40')), r2Home(T('2026-12-10T07:59')), r2Home(T('2026-12-10T08:00')), r2Home(T('2026-12-11T12:40')), r2Home(T('2026-12-13T10:00')), r2Home(T('2026-12-14T07:59')), r2Home(T('2026-12-14T08:00'))].map(x => x ? 1 : 0).join(''); });
    ok(hm === '0101101110', '🌙 課後 時間 規則 不對 ' + hm);
    ok(/週三　12:40/.test(await p.evaluate(() => document.getElementById('home').innerText)), '🌙 規則 說明 沒有 寫');
    ok(!er.length, '老師 專區 錯誤 ' + er.join('|')); await p.close(); }
  /* result */
  for (const [w, h] of [[1180, 820], [820, 1180]]) { const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.goto('file://' + __dirname + '/result.html?all=1'); await p.waitForTimeout(500);
    await p.evaluate(() => { DQ = {}; ['40209', '40218', '40203'].forEach(i => DQ[i] = { pre: { a: {} } }); paint(); });
    await p.locator('.tbw').scrollIntoViewIfNeeded();
    const t = await p.evaluate(() => { const th = document.querySelector('#tb thead').getBoundingClientRect(), r1 = document.querySelector('#tb tbody tr').getBoundingClientRect(), c = document.querySelectorAll('#tb tbody tr td'); return { gap: r1.top - th.bottom, cls: c[0].innerText, no: c[1].innerText, rh: r1.height }; });
    ok(t.gap >= -1 && t.cls === '402' && t.no === '03' && t.rh >= 44, w + ' ④ 表格 ' + JSON.stringify(t));
    const hw = await p.evaluate(() => { var o = []; for (var i = 0; i < HW95.n; i++) { HW95.show(i); o.push(document.getElementById('hwst').innerText.length > 20); } return o.every(Boolean) && HW95.n === 6; });
    ok(hw, w + ' ⑦ 動畫 6 幕 不對'); ok(await p.evaluate(() => !!document.querySelector('details.hwsrc a[href^="https://doi.org"]')), w + ' ⑦ 出處 網址 不見');
    ok(!er.length, w + ' result 錯誤 ' + er.join('|')); await p.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ ') + 'review2 第九十五次 ' + n + ' 項 ' + bad + ' 失敗');
})();
