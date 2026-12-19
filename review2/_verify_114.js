/* 第一百一十六次 改：學生 沒 登入 ＝「🔑 請 先 登入」連 在家複習；#gor2 在 但 先 藏（開 的 班 才 出現，_verify_116 量）。
 * 第一百一十四次：Review 2 先 隱藏 — 學生 打開 每 一頁 ＝ 🔒；老師 電腦（t25ok）＝ 打得開；老師 專用 頁 不 鎖；入口 都 拿掉 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), R = path.join(__dirname, '..');
let F = [], n = 0; const ck = (ok, m) => { n++; if (!ok) F.push(m); };
(async () => {
  const b = await chromium.launch();
  for (const vp of [[1024, 768], [768, 1024], [1920, 1080]]) {
    for (const f of ['index.html', 'cards/index.html', 'story.html', 'test.html?f=pre', 'secret.html', 'index.html?home=1']) {
      for (const tch of [0, 1]) { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } });
        await p.route(/^https?:/, r => r.abort());
        if (tch) await p.addInitScript(() => localStorage.setItem('t25ok', String(Date.now() + 864e5)));
        await p.goto('file://' + path.join(__dirname, f.split('?')[0]) + (f.includes('?') ? '?' + f.split('?')[1] : ''));
        await p.waitForTimeout(700);
        const r = await p.evaluate(() => { const d = document.getElementById('r2lock'); if (!d) return null; const a = d.querySelector('a'), q = a.getBoundingClientRect(), s = d.getBoundingClientRect();
          return { t: d.innerText, h: a.getAttribute('href'), ah: q.height, in: q.bottom <= innerHeight && q.right <= innerWidth, cov: s.width >= innerWidth - 1 && s.height >= innerHeight - 1, top: document.elementFromPoint(innerWidth / 2, innerHeight / 2).closest('#r2lock') !== null }; });
        const tag = vp.join('x') + ' ' + f + (tch ? ' 老師' : ' 學生');
        if (tch) ck(r === null, tag + ' 老師 電腦 也 被 鎖');
        else if (/^index\.html/.test(f)) ck(r === null && await p.evaluate(() => !!document.querySelector('#r2map #r2glog') && document.querySelectorAll('#r2mmode button.off').length === 2), tag + ' 大廳 沒 登入 要 打得開（第一百二十六次）');
        else { ck(!!r, tag + ' 沒有 鎖');
          if (r) { ck(/請 先 登入/.test(r.t), tag + ' 字'); ck(r.cov && r.top, tag + ' 沒有 蓋滿'); ck(r.ah >= 48 && r.in, tag + ' 回 首頁 按鈕');
            const want = f.startsWith('cards/') ? '../../g4-review/index.html' : '../g4-review/index.html';
            ck(r.h === want && fs.existsSync(path.resolve(path.dirname(path.join(__dirname, f.split('?')[0])), r.h)), tag + ' 回 首頁 連結 ' + r.h); } }
        await p.close(); } }
  }
  for (const f of ['teacher.html', 'result.html', 'qr.html']) ck(!/id="r2hide"/.test(fs.readFileSync(path.join(__dirname, f), 'utf8')), f + ' 不 該 鎖');
  /* 第一百二十一次 起 總首頁 四年級 有〔🐾 Review 2〕資料夾（老師 要 的）➜ 這 一項 不 再 量 */
  ck(/<a id="gor2" hidden/.test(fs.readFileSync(path.join(R, 'g4-review/index.html'), 'utf8')), '四年級 在家複習 Review 2 按鈕 沒有 先 藏');
  ck(!/\['r2s'\]\]/.test(fs.readFileSync(path.join(R, 'live/index.html'), 'utf8')), '現場任務 還有 句子 的 秘密');
  ck(!/About My Pet）/.test(fs.readFileSync(path.join(R, 'vs/index.html'), 'utf8')), '⚔️ 還有 Review 2 主題');
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('Review 2 隱藏：' + n + ' 項，' + F.length + ' 失敗');
})();
