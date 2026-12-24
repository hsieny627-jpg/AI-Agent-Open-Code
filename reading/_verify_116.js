/* reading/_verify_116.js — 第一百一十六次：朗讀 教師 版〔🔍〕很 小 很 淡（看得到 的 圓 ≦ 16px、底 透明度 ≦ .2）＋點〔🔍〕秒懂 頁 真的 唸 單字
 * （每 一個 字 都 點：有 錄音 ＝ 播 au/w/字.mp3、沒有 ＝ 全站共用的美式錄音 lesson/wsnd.js〔第一百五十次：以前是瀏覽器語音，教室平板常常沒有聲音〕）。三年級／四年級 ✕ 3 種 螢幕，同時跑，只 印 失敗。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), path = require('path'), fs = require('fs');
(async () => { const b = await chromium.launch(), F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
  const J = []; for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) for (const g of [3, 4]) J.push([vp, g]);
  const one = async ([vp, g]) => {
    const T = vp.join('x') + ' ' + g + '年級：', p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }), er = []; p.on('pageerror', e => er.push(e.message));
    await p.route(/script\.google|firebase|gstatic|googleapis/, r => r.abort());
    await p.addInitScript(() => { window.__P = []; const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__P.push(this.src); setTimeout(() => this.onended && this.onended(), 30); return Promise.resolve(); };
      window.speechSynthesis.speak = u => { window.__P.push('tts:' + u.lang + ':' + u.text); setTimeout(() => u.onend && u.onend(), 30); }; });
    await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?g=' + g + '&tab=all'); await p.waitForTimeout(1500);
    const sz = await p.evaluate(() => [...document.querySelectorAll('.wpz')].filter(x => x.offsetParent).map(x => { const s = x.querySelector('svg'), r = s.getBoundingClientRect(), bg = getComputedStyle(s).backgroundColor, a = +((/rgba\([^)]*,\s*([\d.]+)\)/.exec(bg) || [])[1] || 1), bb = getComputedStyle(x).backgroundColor; return [r.width, a, bb]; }));
    ok(sz.length > 10, T + '〔🔍〕' + sz.length);
    ok(sz.every(x => x[0] <= 16 && x[0] >= 8), T + '看得到 的 圓 8～16px：' + [...new Set(sz.map(x => Math.round(x[0])))].join(','));
    ok(sz.every(x => x[1] <= 0.2), T + '圓 底 太 濃'); ok(sz.every(x => /rgba\(0, 0, 0, 0\)|transparent/.test(x[2])), T + '按鈕 底 不是 透明');
    const N = await p.evaluate(() => [...document.querySelectorAll('.wpz')].filter(x => x.offsetParent).length);
    const lim = vp[0] === 1024 ? N : 6;
    for (let i = 0; i < lim; i++) {
      const r = await p.evaluate(async i => { const z = [...document.querySelectorAll('.wpz')].filter(x => x.offsetParent)[i], w = z.parentNode.querySelector('.wt').textContent; window.__P = []; z.click(); for (let t = 0; t < 40; t++) { await new Promise(r => setTimeout(r, 25)); if (window.__P.some(s => !/^data:/.test(s))) break; } await new Promise(r => setTimeout(r, 60)); const got = window.__P.filter(s => !/^data:/.test(s)); document.querySelector('#wpop .wpx').click(); return [w, got]; }, i);
      const key = r[0].replace(/[“”"]/g, '').toLowerCase().replace(/[’']/g, '_').replace(/[^a-z_.]/g, '').replace(/\.$/, '');
      const has = fs.existsSync(path.join(__dirname, 'au', 'w', key + '.mp3'));
      const tw = ['is', 'am', 'are'].includes(key);   /* 老師 錄音（第七十八、七十九 次）*/
      ok(tw ? r[1].some(s => s.endsWith('/phonics/au/tw_' + key + '.mp3')) : has ? r[1].some(s => s.endsWith('/reading/au/w/' + key + '.mp3')) : r[1].length > 0 && r[1].every(s => /^file:/.test(s) && fs.existsSync(decodeURIComponent(new URL(s).pathname))), T + '「' + r[0] + '」沒 唸：' + r[1].join(' '));
    }
    ok(!er.length, T + er.join('|')); await p.close(); };
  await Promise.all([0, 1, 2].map(async () => { while (J.length) await one(J.shift()); }));
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('朗讀〔🔍〕小 淡＋秒懂 頁 唸 單字 量測 ' + n + ' 項，失敗 ' + F.length); process.exit(F.length ? 1 : 0); })();
