/* review2/_verify_122b.js — 第一百二十二次：錄音 乙（發音 90%＋語調 10%、語調 最低 60；前後測 w20 ＝ 80／20）＋丙（① 聽 ➜ ② 跟著 唸 ➜ ③ 才 能 錄）。只 印 失敗＋一行 總結 */
const { chromium } = require('playwright');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.addInitScript(() => { window.__R2OPEN = 1; window.__R2ANIOK = 1; window.__NOFAIR = 1; });
    await p.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
    await p.goto('file://' + __dirname + '/story.html'); await p.waitForTimeout(500);
    /* 計分 */
    const sc = await p.evaluate(() => { var sr = 16000, x = new Float32Array(sr * 1.2); for (var i = 0; i < x.length; i++) { var t = i / sr, f = 160 + 40 * Math.sin(t * 5); x[i] = 0.4 * (Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(4 * Math.PI * f * t) + 0.3 * Math.sin(6 * Math.PI * f * t)) * (0.6 + 0.4 * Math.sin(t * 9)); }
      var a = REC.score({ pcm: x, sr: sr }, null, { text: 'I have a pig.' }), c = REC.score({ pcm: x, sr: sr }, null, { text: 'I have a pig.', w20: 1 }); return { a: a, c: c }; });
    ok(!sc.a.silent, w + ' 假 聲音 被 當 沒 聲音');
    ok(sc.a.inton >= 60, w + ' 語調 最低 60：' + sc.a.inton);
    ok(sc.a.tot === Math.round(0.9 * sc.a.pron + 0.1 * sc.a.inton), w + ' 總分 不是 90／10：' + JSON.stringify([sc.a.pron, sc.a.inton, sc.a.tot]));
    ok(sc.c.tot === Math.round(0.8 * sc.c.pron + 0.2 * sc.c.inton), w + ' 前後測 不是 80／20');
    /* 流程 */
    await p.evaluate(() => { ST.ids = ['40230']; ST.mode = 1; ST.__r = 1; ST.__g = 1; ST.ch = { pet: 'pig', sx: 'b', nm: 'Ken', pnm: 'Max', col: 'pink', lk: 'bread', cn: 'run fast' }; REC.supported = function () { return true; }; recGo(); document.querySelectorAll('.ov').forEach(o => o.classList.remove('on')); var o = document.getElementById('rulesov'); if (o) o.remove(); });
    await p.waitForTimeout(400);
    const st = await p.evaluate(() => [].map.call(document.querySelectorAll('.rsteps .rs'), x => x.textContent).join('|'));
    ok(/① 🔊 先 聽\|② 🗣 跟著 唸\|③ 🎤 錄音\|④ 🤖 分數/.test(st), w + ' 步驟 條 不對：' + st);
    ok(await p.evaluate(() => document.getElementById('rgo').disabled), w + ' 還 沒 聽 就 可以 錄');
    await p.waitForFunction(() => !!document.getElementById('rshad'), null, { timeout: 9000 }).catch(() => ok(0, w + ' 聽完 沒有 出現「跟著 唸」'));
    const sh = await p.evaluate(() => { const e = document.getElementById('rshad'), r = e && e.getBoundingClientRect(); return e ? { t: e.innerText, dis: document.getElementById('rgo').disabled, fs: parseFloat(getComputedStyle(e).fontSize), inb: r.left >= 0 && r.right <= innerWidth + 1 && r.width > 200 } : null; });
    ok(sh && /跟著 唸 一次/.test(sh.t) && /不 算 分數/.test(sh.t) && sh.dis && sh.fs >= 22 && sh.inb, w + ' 跟著 唸 畫面 不對 ' + JSON.stringify(sh));
    await p.waitForFunction(() => !document.getElementById('rgo').disabled, null, { timeout: 9000 }).catch(() => ok(0, w + ' 跟唸 完 錄音 鈕 沒 亮'));
    const fin = await p.evaluate(() => ({ s: document.getElementById('rsS').className, t: (document.getElementById('rshad') || {}).innerText || '' }));
    ok(/ok/.test(fin.s) && /開始 錄音/.test(fin.t), w + ' 跟唸 完 沒有 打勾／提示 ' + JSON.stringify(fin));
    const ru = await p.evaluate(() => document.documentElement.innerHTML);
    ok(/發音 90%<\/b> ＋ <b>🎵 語調 10%/.test(ru) && !/發音 80%<\/b> ＋ <b>🎵 語調 20%/.test(ru), w + ' 規則 還是 80／20');
    ok(!er.length, w + ' 錯誤 ' + er.join('|')); await p.close();
  }
  const t = require('fs').readFileSync(__dirname + '/test.html', 'utf8'); ok(/w20: ?1/.test(t), '前後測 沒有 w20');
  console.log((bad ? '❌' : '✅') + ' Review 2 第一百二十二次 錄音：' + n + ' 項，' + bad + ' 個 失敗'); await b.close(); process.exit(bad ? 1 : 0);
})();
