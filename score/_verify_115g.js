/* score/_verify_115g.js — 第一百一十五次：老師看板 頒獎 典禮 第 3 ➜ 2 ➜ 1 名 那一幕 名字 一定 看得到（10 種 風格；實心 顏色、不 透明、沒有 被 蓋住）。只 印 失敗。 */
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const F = []; let n = 0;
  await p.route(/script\.google|firebase|gstatic/, r => r.abort()); await p.goto('file://' + path.resolve(__dirname, '../teacher/index.html')); await p.waitForTimeout(800);
  const N = await p.evaluate(() => GLORY.ST.length);
  for (let s = 0; s < N; s++) for (const g of [2, 3, 4]) {
    await p.evaluate(([s, g]) => { const w = cidH('30412') + ' 王小明'; HN = { i: 0, tm: null, key: 'eff', st: HON.pick('t'), gst: GLORY.ST[s], cert: [] }; HN.gd = { kick: '三年級', aw: '最認真 學生', per: 'x', ic: HON.EFF, title: 't', rows: [], top: { 1: [{ w, v: 'a' }], 2: [{ w, v: 'b' }], 3: [{ w, v: 'c' }] }, lab: null }; HN.P = [{ g, t: 99999 }]; document.querySelector('#honov').classList.add('on'); hShow(); }, [s, g]);
    await p.waitForTimeout(g === 4 ? 5200 : 4200);
    const r = await p.evaluate(() => { const n = document.querySelector('#honst .glwn'); if (!n) return '沒有 名字'; const c = getComputedStyle(n), f = c.webkitTextFillColor || c.color; if (/rgba\(0, 0, 0, 0\)|transparent/.test(f)) return '字 是 透明 的'; if (c.backgroundClip === 'text' || c.webkitBackgroundClip === 'text') return '還 是 漸層 剪 字';
      let o = 1, x = n; while (x) { o *= +getComputedStyle(x).opacity; x = x.parentElement; } if (o < .9) return '名字 太 淡 ' + o; const R = n.getBoundingClientRect(), e = document.elementFromPoint(R.left + R.width * .6, R.top + R.height / 2); if (!e || !e.closest('.glwn')) return '名字 被 蓋住'; if (!/王小明/.test(n.textContent)) return '沒有 姓名'; return ''; });
    n++; if (r) F.push('風格 ' + s + ' 第 ' + (g === 2 ? 3 : g === 3 ? 2 : 1) + ' 名：' + r); }
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('頒獎 名字 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
