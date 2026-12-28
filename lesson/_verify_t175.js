/* lesson/_verify_t175.js — 三、四年級「老師上課版」在老師的電腦（1080×466）：每一張卡都量（老師 2026-12-28 訊息 126 第 1 點）
 *   P=g3l34|g4l34 [TAB=0,1] [VP=1080x466] [SHOT=資料夾] [V=1] node lesson/_verify_t175.js   （一個年級一個指令，分開同時跑）
 * 量：最上面一排、最下面一排都只有一排；沒有蓋到；整張卡的字沒有超出字卡、沒有蓋到標籤、替換字、翻頁箭頭；英文字夠大；其他螢幕（1180×820）按鈕列跟以前一樣 */
const { chromium } = require('playwright'), path = require('path');
const P = process.env.P || 'g3l34', VP = (process.env.VP || '1080x466').split('x').map(Number), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
(async () => {
  const sv = await require('../tools/serve.js').serve(), b = await chromium.launch(), T = process.env.TAB ? process.env.TAB.split(',').map(Number) : null, small = [];
  const pg = async (w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => E.push('程式錯 ' + String(e).slice(0, 160))); await p.goto(sv.url + '/' + P + '/teach/index.html'); await p.waitForTimeout(1200); return p; };
  const p0 = await pg(1180, 820); const big = await p0.evaluate(() => ({ more: getComputedStyle(document.getElementById('tmGo')).display, yn: document.getElementById('ynGrp').parentNode.className, k: document.getElementById('cardIn').style.transform })); ok(big.more === 'none' && /r1/.test(big.yn) && !/scale\(([2-9]|1\.[1-9])/.test(big.k), '平板的按鈕列不應該變 ' + JSON.stringify(big)); await p0.close();
  const cnt = await (async () => { const p = await pg(VP[0], VP[1]); const r = await p.evaluate(() => document.querySelectorAll('#tabs .tb').length); await p.close(); return r; })();
  const one = async t => { const p = await pg(VP[0], VP[1]); await p.evaluate(t => document.querySelectorAll('#tabs .tb')[t].click(), t); await p.waitForTimeout(350);
    for (let lv = 0; lv < 2; lv++) { if (lv) { const has = await p.evaluate(() => { const l = [...document.querySelectorAll('#tabs .lv:not([hidden]) button')]; if (l.length < 2) return 0; l[1].click(); return 1; }); if (!has) break; await p.waitForTimeout(350); }
      const N = await p.evaluate(() => CARDS.length);
      for (let i = 0; i < N; i++) { if (i) await p.evaluate(() => document.getElementById('next').click()); await p.waitForTimeout(330); await p.evaluate(() => { try { document.getElementById('allGo').click(); } catch (e) {} }); await p.waitForTimeout(420);
        const r = await p.evaluate(() => { const R = e => e.getBoundingClientRect(), vis = e => { const q = R(e), s = getComputedStyle(e); return q.width > 1 && q.height > 1 && s.visibility !== 'hidden' && s.display !== 'none'; }, hit = (a, b, m) => a.left < b.right - m && a.right > b.left + m && a.top < b.bottom - m && a.bottom > b.top + m;
          const c = R(document.getElementById('card')), inn = document.getElementById('cardIn'), out = [], W = [...inn.querySelectorAll('.en,.zh,.ms,.mq,img,button,.full,h2')].filter(vis), kk = inn.getBoundingClientRect().width / (inn.offsetWidth || 1);
          W.forEach(e => { const q = R(e); if (q.left < c.left - 1 || q.right > c.right + 1 || q.top < c.top - 1 || q.bottom > c.bottom + 1) out.push('超出字卡 ' + e.textContent.slice(0, 10)); });
          const S = [...document.querySelectorAll('#card .kind,#card .subs>*,#b146,#prev,#next')].filter(vis); W.forEach(e => S.forEach(s => { if (hit(R(e), R(s), 2)) out.push('「' + e.textContent.slice(0, 8) + '」蓋到 ' + (s.id || s.className || s.tagName)); }));
          const row = L => { const v = L.filter(vis).map(R); return v.length ? Math.max.apply(0, v.map(q => q.top + q.height / 2)) - Math.min.apply(0, v.map(q => q.top + q.height / 2)) : 0; };
          const bar = [...document.querySelectorAll('#bar button,#bar a')].filter(vis), top = [document.getElementById('tocBtn'), ...document.querySelectorAll('#tabs .tb,#tabs .lv button,#mdsw button')].filter(vis);
          if (row(bar) > 8) out.push('按鈕不只一排'); if (row(top) > 8) out.push('最上面不只一排'); for (let a = 0; a < top.length; a++) for (let d = a + 1; d < top.length; d++) if (hit(R(top[a]), R(top[d]), 2)) out.push('最上面蓋到 ' + top[a].textContent + '／' + top[d].textContent);
          bar.concat(top).forEach(e => { const q = R(e); if (q.left < 0 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1) out.push('按鈕超出畫面 ' + e.textContent); });
          const F = [...inn.querySelectorAll('.en')].filter(e => vis(e) && /[A-Za-z]/.test(e.textContent) && !e.closest('.scene')).map(e => parseFloat(getComputedStyle(e).fontSize) * R(e).height / (e.offsetHeight || 1));
          return { out: [...new Set(out)].slice(0, 4), f: F.length ? Math.round(Math.min.apply(0, F)) : 0, F: F.length ? Math.round(Math.max.apply(0, F)) : 0, t: (CARDS[window.i || 0] || {}).kind || '', k: inn.style.transform }; });
        const nm = P + ' 分頁' + (t + 1) + (lv ? '進階' : '') + ' 第' + (i + 1) + '張'; ok(!r.out.length, nm + '：' + r.out.join('；')); if (r.f) small.push([r.f, r.F, nm]); if (process.env.SHOT && (r.out.length || (r.f && r.f < 26))) await p.screenshot({ path: path.join(process.env.SHOT, P + '_' + (t + 1) + '_' + lv + '_' + (i + 1) + '.jpg'), type: 'jpeg', quality: 72 }); } }
    await p.close(); };
  const L = T || Array.from({ length: cnt }, (_, i) => i); for (let a = 0; a < L.length; a += 3) await Promise.all(L.slice(a, a + 3).map(one));
  small.sort((a, b) => a[0] - b[0]); console.log(P, VP.join('x'), '一共', small.length, '張有英文的卡；最小的字：', small.slice(0, process.env.V ? 14 : 5).map(x => x[0] + 'px ' + x[2]).join('、')); E.slice(0, 25).forEach(x => console.log('✗', x)); console.log((E.length ? '✗ ' : '✅ ') + '老師上課版 老師電腦 ' + P + '：' + n + ' 項，' + E.length + ' 個失敗'); await b.close(); process.exit(E.length ? 1 : 0);
})().catch(e => { console.log('✗', String(e).slice(0, 400)); process.exit(1); });
