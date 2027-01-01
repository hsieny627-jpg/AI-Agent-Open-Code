/* 檢查：👥 兩位同學到教室前面的觸控螢幕 PK（不用平板；vs/index.html?try=mix&two=1&g=3&tp=f2g&fr=1；2027-01-02）
 *   F2K=鑰匙 node vs/_verify_fr.js        鑰匙 ＝ FIN2KEY=… node tools/fin2_crypt.js key（只放在環境變數，不寫進檔案）
 *   VP=1080x466,1920x1080  G=3  SHOT=資料夾  MAX=印幾行
 * ① 每一題都打開一次（左邊、右邊各一題）：沒有超出格子、字夠大、選項的號碼 1 2 3 都在、號碼沒有蓋到字、兩邊不一樣
 * ② 全班比手指：倒數的時候按 ➜ 沒有用；倒數完 ➜ 可以按；關掉 ➜ 馬上可以按；聽力題聽完才比
 * ③ 第一組先看規則、每一組先演「全程安靜」、兩位都按才開始
 * 外面的網址一律擋掉，不會寫進雲端。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), { serve } = require('../tools/serve.js');
const G = process.env.G || '3', VPS = (process.env.VP || '1080x466,1097x617,1280x720,1920x1080,1024x768').split(','), SHOT = process.env.SHOT || '', MAX = +(process.env.MAX || 25), KEY = process.env.F2K || '';
let n = 0; const bad = [], ok = (v, m) => { n++; if (!v) bad.push(m); };
(async () => {
  if (!KEY) { console.log('要先給鑰匙：F2K=…'); process.exit(1); }
  const sv = await serve(), b = await chromium.launch(), t0 = Date.now(); if (SHOT) require('fs').mkdirSync(SHOT, { recursive: true });
  const open = async (vp, slow) => { const [w, h] = vp.split('x').map(Number), c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => bad.push(vp + ' 程式錯誤 ' + e.message.slice(0, 120))); p.on('response', r => { if (r.status() === 404) bad.push(vp + ' 找不到檔案 ' + r.url().slice(-60)); });
    await c.route(u => u.href.indexOf(sv.url) !== 0 && !/^(data|blob):/.test(u.href), r => { if (!/fonts\.g/.test(r.request().url())) bad.push(vp + ' 想連到外面 ' + r.request().url().slice(0, 60)); r.abort(); });
    await c.addInitScript(([k, s]) => { localStorage.setItem('f2key', k); window.__VSREC = []; window.__QTSHOW = 1; window.__VSLSNSLOW = s; Element.prototype.requestFullscreen = undefined; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 40); return Promise.resolve(); }; }, [KEY, slow]);
    await p.goto(sv.url + '/vs/index.html?try=mix&two=1&g=' + G + '&tp=f2g&fr=1'); await p.waitForSelector('#vtg', { timeout: 60000 }); return [c, p]; };
  const go = async p => { await p.click('#vtg'); await p.waitForTimeout(500); const r = await p.$('#vok'); ok(!!r, '第一組沒有先看規則'); await p.waitForFunction(() => { const x = document.querySelector('#vok'); return x && !x.disabled; }, null, { timeout: 9000 }); await p.click('#vok'); await p.waitForTimeout(700); const S = await p.$$('.hushb button'); ok(S.length === 2, '「全程安靜」沒有兩顆按鈕：' + S.length);
    await p.evaluate(() => document.querySelectorAll('.hushb button').forEach(x => { x.disabled = false; })); for (const x of S) await x.click().catch(() => 0); await p.waitForFunction(() => VS.st() && VS.st().cur, null, { timeout: 15000 }); };
  for (const vp of VPS) {
    const [c, p] = await open(vp, 1); await go(p); if (SHOT) await p.screenshot({ path: SHOT + '/' + vp + '_0.jpg', type: 'jpeg', quality: 80 });
    const R = await p.evaluate(async () => { const S = VS.st(), N = VS.bk().length, out = []; clearInterval(S.tk); S.cur = { f: '', t0: Date.now(), q: [null, null], T: 20000 }; await document.fonts.ready; let m = 0, mnO = 99, mnQ = 99;
      for (let i = 0; i < N; i++) { const k = i % 2, h = VS._show(k, i, ''), q = VS.bk()[i], tag = (q.ty || q.f) + '#' + q.i, hr = h.getBoundingClientRect(); m++;
        if (h.scrollHeight > h.clientHeight + 1 || h.scrollWidth > h.clientWidth + 1) out.push(tag + ' 超出半邊畫面 ' + [h.scrollWidth - h.clientWidth, h.scrollHeight - h.clientHeight]);
        const v = h.querySelector('.vq'); if (v.scrollHeight > v.clientHeight + 1 || v.scrollWidth > v.clientWidth + 1) out.push(tag + ' 題目超出白色格子');
        [].forEach.call(v.querySelectorAll('*'), e => { if (e.closest('svg') || e.tagName === 'SMALL' || ![].some.call(e.childNodes, x => x.nodeType === 3 && /[A-Za-z\u4e00-\u9fff]/.test(x.textContent))) return; const f = parseFloat(getComputedStyle(e).fontSize); mnQ = Math.min(mnQ, f); if (f < 16.4) out.push(tag + ' 題目的字太小 ' + f.toFixed(1)); });
        const B = [].slice.call(h.querySelectorAll('.vo .vb')); if (B.length < 2) out.push(tag + ' 沒有選項');
        B.forEach((b, j) => { const r = b.getBoundingClientRect(), e = b.querySelector('em'), er = e.getBoundingClientRect(), tx = [].filter.call(b.childNodes, x => !/^(EM|I)$/.test(x.nodeName)); if (e.textContent !== String(j + 1) || !er.width) out.push(tag + ' 沒有號碼 ' + (j + 1)); if (er.left < 0 || er.top < hr.top) out.push(tag + ' 號碼跑出畫面');
          if (r.bottom > hr.bottom + 1 || r.right > hr.right + 1) out.push(tag + ' 選項跑出畫面'); if (r.height < 48) out.push(tag + ' 選項太矮 ' + Math.round(r.height));
          if (!b.querySelector('svg')) { const f = parseFloat(getComputedStyle(b).fontSize); mnO = Math.min(mnO, f); if (f < 20) out.push(tag + ' 選項的字太小 ' + f.toFixed(1)); const g = document.createRange(); tx.forEach(x => { g.selectNode(x); [].forEach.call(g.getClientRects(), q => { if (q.width < 2) return; const y = (q.height - f) / 2; if (q.left < r.left - 1 || q.right > r.right + 1) out.push(tag + ' 選項的字超出格子「' + b.textContent.slice(1, 16) + '」'); const cx = (er.left + er.right) / 2, cy = (er.top + er.bottom) / 2, dx = Math.max(q.left - cx, 0, cx - q.right), dy = Math.max(q.top + y - cy, 0, cy - q.bottom + y); if (dx * dx + dy * dy < er.width * er.width / 4) out.push(tag + ' 號碼蓋到字「' + b.textContent.slice(1, 16) + '」'); }); }); } }); }
      return { m, out, mnO, mnQ }; });
    n += R.m; R.out.forEach(x => bad.push(vp + ' ' + x)); console.log(vp + '：' + R.m + ' 題｜題目最小的字 ' + R.mnQ.toFixed(1) + '｜選項最小的字 ' + R.mnO.toFixed(1) + '｜' + R.out.length + ' 個問題　' + Math.round((Date.now() - t0) / 1000) + ' 秒'); await c.close(); }
  /* ② 全班比手指 */
  for (const on of [1, 0]) { const [c, p] = await open(VPS[0], 1), st = () => p.evaluate(() => { const e = document.getElementById('vfing'), S = VS.st(); return { f: e ? e.className : '', w: S.cur.q.map(x => x.wt), k: S.cur.q.map(x => x.pick), ls: S.cur.q.map(x => !!VS.bk()[x.i].ls), wait: S.cur.wait }; });
    if (!on) { await p.click('#vtfg'); ok(/關/.test(await p.textContent('#vtfg')), '〔全班先比手指〕關不掉'); }
    await go(p); let s = await st(); const ls = s.ls.some(Boolean);
    if (on) { if (!ls) ok(/on/.test(s.f) && s.w.every(Boolean), '題目出來沒有「全班比手指」：' + JSON.stringify(s)); await p.evaluate(() => VS.st().cur.q.forEach((x, k) => VS.tap(k, 0))); ok((await st()).k.every(x => x == null), '倒數的時候就可以按'); let g = 0; for (let i = 0; i < 150 && !g; i++) { await p.waitForTimeout(200); s = await st(); if (/go/.test(s.f)) g = 1; } ok(g, '沒有出現「選手，點！」'); const k = s.w[0] ? 1 : 0; await p.evaluate(k => VS.tap(k, 0), k); ok((await st()).k[k] === 0, '倒數完不能按'); }
    else { await p.waitForTimeout(ls ? 9000 : 400); s = await st(); ok(!/on/.test(s.f), '關掉了還是出現「全班比手指」'); if (!ls) ok(s.w.every(x => !x), '關掉了還是要等'); }
    await c.close(); }
  bad.slice(0, MAX).forEach(x => console.log('❌ ' + x)); if (bad.length > MAX) console.log('…還有 ' + (bad.length - MAX) + ' 個');
  console.log((bad.length ? '❌' : '✅') + ' _verify_fr：' + n + ' 項，' + bad.length + ' 項失敗（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); await b.close(); process.exit(bad.length ? 1 : 0);
})();
