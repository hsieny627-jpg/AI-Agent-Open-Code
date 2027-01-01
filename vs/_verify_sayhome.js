/* vs/_verify_sayhome.js — 量測 🎤 口說首頁（listen/2026-12-29_SAY/index.html；老師 2026-12-30 訊息 172、173：文字太多、看不懂 ➜ 用圖和動畫演）
 *   十一種螢幕：不超出、不用捲動、字夠大、按鈕夠大、互相不蓋住；動畫三幕都會演、暫停、再播一次、慢速；
 *   三年級／四年級、基礎／進階切換；每一顆按鈕真的打得開（一個人、兩個人、看電腦玩 ✕ 兩個年級 ✕ 基礎、進階）；看不懂的字不可以再出現
 *   node vs/_verify_sayhome.js [PART=look｜play｜go]（只印失敗和一行總結；不連任何外面的網站） */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), { serve } = require('../tools/serve.js');
let N = 0, BAD = 0;
const ok = (c, m, x) => { N++; if (!c) { BAD++; if (BAD < 30) console.log('✗ ' + m + (x === undefined ? '' : '（' + String(x).slice(0, 220) + '）')); } return !!c; };
const PART = (process.env.PART || 'look,play,go').split(',');
const VPS = [[1024, 690], [768, 954], [1180, 745], [820, 1106], [1180, 820], [1024, 768], [820, 1180], [768, 1024], [810, 1080], [1080, 466], [1920, 1080]];
const HOME = '/listen/2026-12-29_SAY/index.html', NO = /先聽 ?2 ?次|先讀|對方才回答|字會亮/;
const open = async (b, sv, vp, q, init) => {
  const c = await b.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true, permissions: ['microphone'] }), p = await c.newPage();
  p.on('pageerror', e => ok(0, vp.join('x') + ' 網頁出錯', e.message));
  p.on('response', r => { if (r.status() >= 400) ok(0, '檔案打不開', r.url()); });
  await p.route('**/*', r => r.request().url().indexOf(sv.url) === 0 || /^(data|blob):/.test(r.request().url()) ? r.continue() : r.abort());
  if (init) await p.addInitScript(init);
  await p.goto(sv.url + q);
  return p;
};
/* 在網頁裡量：超出、按鈕大小、蓋住、疊在一起、字的大小 */
const look = () => {
  const bad = [], R = e => e.getBoundingClientRect(), V = [innerWidth, innerHeight], D = document.documentElement;
  if (D.scrollWidth > V[0] + 1) bad.push('左右超出 ' + (D.scrollWidth - V[0]));
  if (D.scrollHeight > V[1] + 1) bad.push('要捲動 ' + (D.scrollHeight - V[1]));
  const B = [...document.querySelectorAll('button,a')].filter(e => R(e).width);
  B.forEach(e => {
    const r = R(e), t = (e.textContent || '').trim().slice(0, 10) || e.className;
    if (r.left < -1 || r.right > V[0] + 1 || r.top < -1 || r.bottom > V[1] + 1) bad.push('按鈕超出 ' + t);
    if (r.height < 43.5 || r.width < 43.5) bad.push('按鈕太小 ' + t + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    const m = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
    if (m && !e.contains(m) && m !== e) bad.push('按鈕被蓋住 ' + t + ' ← ' + (m.getAttribute('class') || m.tagName));
  });
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
    const a = R(B[i]), c = R(B[j]);
    if (!B[i].contains(B[j]) && !B[j].contains(B[i]) && Math.min(a.right, c.right) - Math.max(a.left, c.left) > 2 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 2) bad.push('兩顆按鈕疊在一起 ' + B[i].textContent.slice(0, 6) + '｜' + B[j].textContent.slice(0, 6));
  }
  /* 三個大牌（聽、說、出招）不可以蓋到右邊的按鈕，也不可以超出畫面 */
  const I = [...document.querySelectorAll('.ozi')];
  I.forEach(e => { const r = R(e); if (r.left < -1 || r.right > V[0] + 1 || r.bottom > V[1] + 1) bad.push('步驟超出 ' + e.textContent); B.forEach(x => { if (x.closest('.ozw')) return; const c = R(x); if (Math.min(r.right, c.right) - Math.max(r.left, c.left) > 2 && Math.min(r.bottom, c.bottom) - Math.max(r.top, c.top) > 2) bad.push('步驟蓋到按鈕 ' + e.textContent + '｜' + x.textContent.slice(0, 6)); }); });
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n, mn = 99, sm = '';
  while ((n = w.nextNode())) {
    const e = n.parentElement; if (!n.textContent.trim() || /SCRIPT|STYLE/.test(e.tagName) || e.closest('.ozs') || !R(e).width) continue;
    const f = parseFloat(getComputedStyle(e).fontSize); if (f < mn) { mn = f; sm = n.textContent.trim().slice(0, 12); }
    if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') bad.push('字被切掉 ' + n.textContent.trim().slice(0, 14));
  }
  if (mn < 19.5) bad.push('字太小 ' + sm + ' ' + mn);
  return { bad: [...new Set(bad)], mn, t: document.body.innerText };
};
/* 動畫某一刻：亮哪一步、東西有沒有跑出去、圖有沒有下載 */
const scene = () => {
  const I = [...document.querySelectorAll('.ozi')], S = document.querySelector('.ozw').getBoundingClientRect(), out = [];
  const vis = e => { let o = 1, q = e; while (q && q !== document.body) { const c = getComputedStyle(q); o *= +c.opacity; if (c.visibility === 'hidden' || c.display === 'none') return 0; q = q.parentElement; } return o; };
  document.querySelectorAll('.ozw .ozbub,.ozw .ozok,.ozw .ozpad,.ozw .ozcd,.ozw .ozscr').forEach(e => { const r = e.getBoundingClientRect(); if (vis(e) > .5 && r.width && (r.left < S.left - 2 || r.right > S.right + 2 || r.top < S.top - 2 || r.bottom > S.bottom + 2)) out.push(e.getAttribute('class')); });
  return { on: I.map(e => e.classList.contains('ozN')), t: I.map(e => e.textContent.trim()), out, sz: I.map(e => parseFloat(getComputedStyle(e.querySelector('b') || e).fontSize)), im: [...document.querySelectorAll('.ozw img,.ozm img')].filter(e => !e.complete || !e.naturalWidth).map(e => e.src.slice(-20)) };
};
(async () => {
  const sv = await serve(), b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--no-sandbox'] });
  /* ① 每一種螢幕 ✕ 基礎、進階 */
  const one = async vp => {
    const p = await open(b, sv, vp, HOME), at = vp.join('x');
    await p.waitForFunction(() => window.HOW && document.querySelectorAll('.ozi').length === 3); await p.waitForTimeout(400);
    for (const lv of ['b', 'a']) {
      if (lv === 'a') await p.evaluate(() => [...document.querySelectorAll('.hlv button')][1].click());
      await p.waitForTimeout(250); const r = await p.evaluate(look); N += 40;
      r.bad.forEach(x => ok(0, at + ' ' + lv + ' ' + x)); ok(!NO.test(r.t), at + ' 還有看不懂的字', (NO.exec(r.t) || [])[0]);
      for (const [ms, k, w] of [[1500, 0, lv === 'b' ? '聽' : '看'], [5300, 1, '說'], [9000, 2, '出招']]) {
        await p.evaluate(t => window.HOW.seek(t), ms); await p.waitForTimeout(420); const s = await p.evaluate(scene);
        ok(s.on[k] && s.on.filter(Boolean).length === 1, at + ' ' + lv + ' 第 ' + (k + 1) + ' 步沒有亮', JSON.stringify(s.on));
        ok(s.t[k] === w, at + ' 步驟的字不對', s.t[k]); s.out.forEach(x => ok(0, at + ' ' + lv + ' 動畫裡的東西跑出去 ' + x));
        ok(!s.im.length, at + ' 圖沒有下載', s.im.join()); ok(Math.min(...s.sz) >= 20, at + ' 步驟的字太小', s.sz.join());
      }
    }
    await p.context().close();
  };
  if (PART.indexOf('look') >= 0) await Promise.all([0, 1, 2].map(async k => { for (let i = k; i < VPS.length; i += 3) await one(VPS[i]); }));
  /* ② 動畫會自己動、暫停、再播一次、慢速 */
  if (PART.indexOf('play') >= 0) {
    const p = await open(b, sv, [1024, 690], HOME), C = '.ozc button'; await p.waitForFunction(() => window.HOW);
    const cur = () => p.evaluate(() => [...document.querySelectorAll('.ozi')].findIndex(e => e.classList.contains('ozN'))), seen = {}, t0 = Date.now();
    while (Date.now() - t0 < 12500) { seen[await cur()] = 1; await p.waitForTimeout(200); }
    ok(seen[0] && seen[1] && seen[2], '動畫沒有自己演完三步', JSON.stringify(seen));
    const shot = () => p.evaluate(() => document.querySelector('.ozw').innerHTML);
    await p.click(C + ':nth-child(2)'); await p.waitForTimeout(900); await p.click(C + ':nth-child(1)'); await p.waitForTimeout(150); const a1 = await shot(); await p.waitForTimeout(700); ok(a1 === await shot(), '按了暫停還在動');
    await p.click(C + ':nth-child(1)'); await p.waitForTimeout(600); ok(a1 !== await shot(), '按了繼續沒有動');
    await p.waitForTimeout(3600); ok(await cur() === 1, '沒有自己走到第二步', await cur()); await p.click(C + ':nth-child(2)'); await p.waitForTimeout(300); ok(await cur() === 0, '〔再播一次〕沒有回到第一步');
    await p.click(C + ':nth-child(3)'); await p.waitForTimeout(3900); ok(await cur() === 0, '〔慢速〕沒有變慢'); ok(await p.evaluate(() => document.querySelector('.ozc button:nth-child(3)').classList.contains('ozN')), '〔慢速〕沒有亮');
    await p.context().close();
  }
  /* ③ 每一顆按鈕真的打得開：年級 ✕ 基礎／進階 ✕ 一個人／兩個人／看電腦玩 */
  const jobs = []; for (const g of [3, 4]) for (const lv of [0, 1]) for (const k of [0, 1, 2]) jobs.push([g, lv, k]);
  const run = async ([g, lv, k]) => {
    const nm = g + ' 年級 ' + (lv ? '進階' : '基礎') + ' ' + ['一個人', '兩個人', '看電腦玩'][k], p = await open(b, sv, [1024, 690], HOME, () => { window.__QTSHOW = 1; window.__SAYFAST = 1; });
    await p.waitForFunction(() => window.HOW);
    await p.evaluate(a => { [...document.querySelectorAll('.hsg button')].filter(e => e.textContent.indexOf(a[0] === 3 ? '三' : '四') >= 0)[0].click(); [...document.querySelectorAll('.hlv button')][a[1]].click(); }, [g, lv]);
    await p.waitForTimeout(150); const ds = await p.evaluate(() => [...document.querySelectorAll('.ozbub b')].map(e => e.textContent).join(' ') + '｜' + [...document.querySelectorAll('.ozln b,.ozzh')].map(e => e.textContent).join(' ') + '｜' + [...document.querySelectorAll('.hlv i')].map(e => e.textContent).join('｜')); ok(ds === (g === 3 ? 'Are you tall?｜' + (lv ? '你 很 高 嗎？' : 'Are you tall?') + '｜Are you tall?｜你 很 高 嗎？' : 'Where is she?｜' + (lv ? '她 在 哪裡？' : 'Where is she?') + '｜Where is she?｜她 在 哪裡？'), nm + ' 動畫的句子不是這個年級學過的', ds); const B = [...await p.$$('.hgo'), await p.$('.hdm')]; await B[k].click();
    if (!ok(await p.waitForURL(/vs\/say\.html\?/, { timeout: 15000 }).then(() => 1, () => 0), nm + ' 打不開')) { await p.context().close(); return; }
    if (!ok(await p.waitForSelector('.hushq', { timeout: 25000 }).then(() => 1, () => 0), nm + ' 沒有安靜＋規則動畫', await p.evaluate(() => document.body.innerText.slice(0, 120)))) { await p.context().close(); return; }
    const r = await p.evaluate(() => ({ b: document.querySelectorAll('.hushb button').length, t: document.querySelector('.hushs').textContent, md: window.VS && window.VS.bk ? window.VS.bk().filter(x => x.spk).map(x => x.spk.md || 'a') : [], gd: !!document.querySelector('.sygd'), u: location.href }));
    ok(k === 2 ? r.b >= 1 : r.b === k + 1, nm + ' 人數不對', r.b); ok(lv ? /✖ 3/.test(r.t) && !/✖ 2/.test(r.t) : /✖ 2/.test(r.t) && !/✖ 3|15～20/.test(r.t), nm + ' 規則不對', r.t.slice(-70));
    ok(!r.gd, nm + ' 首頁看過的動畫又放一次'); ok(r.md.length > 0 && r.md.every(x => x === (lv ? 'a' : 'b')), nm + ' 題目不是' + (lv ? '進階' : '基礎'), JSON.stringify([...new Set(r.md)])); if (k === 2) ok(/demo=1/.test(r.u), nm + ' 不是電腦示範');
    await p.waitForFunction(() => { const x = [...document.querySelectorAll('.hushb button')]; return x.length && x.every(e => !e.disabled); }, null, { timeout: 40000 }).catch(() => ok(0, nm + ' 規則演完還是不能按'));
    for (const x of await p.$$('.hushb button')) await x.click();
    ok(await p.waitForSelector('.syin,.syh.cd,.syh.lis,.syh.on', { timeout: 25000 }).then(() => 1, () => 0), nm + ' 第 1 題沒有開始', await p.evaluate(() => document.body.innerText.slice(0, 120)));
    await p.context().close();
  };
  if (PART.indexOf('go') >= 0) await Promise.all([0, 1, 2, 3].map(async k => { for (let i = k; i < jobs.length; i += 4) await run(jobs[i]); }));
  await b.close(); if (sv.close) sv.close();
  console.log((BAD ? '❌' : '✅') + ' 口說首頁 ' + PART.join('、') + ' ' + N + ' 項，' + BAD + ' 個失敗'); process.exit(BAD ? 1 : 0);
})().catch(e => { console.log('❌ 檢查程式停住了 ' + e.message); process.exit(1); });
