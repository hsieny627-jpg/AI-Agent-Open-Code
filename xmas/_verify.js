/* xmas/_verify.js — 聖誕卡片量測（假的 Firebase，不連真的）
 * node xmas/_verify.js data｜flow [螢幕]｜look [螢幕]｜bad｜all；螢幕 ＝ ipadL,ipadP,tv,phone；SHOT=資料夾 ＝ 順便存圖 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), SRV = require('./_srv.js');
const D = f => path.join(__dirname, f), SH = process.env.SHOT; let N = 0, F = 0;
const ok = (c, m) => { N++; if (!c) { F++; console.log('❌ ' + m); } };
const VP = { ipadL: [1180, 820], ipadP: [820, 1180], tv: [1920, 1080], phone: [390, 844] };
const T = (p, s) => p.waitForTimeout(s);

function data() {
  global.window = {}; const X = require('./data.js');
  const A = (() => { const s = fs.readFileSync(D('au/aud.js'), 'utf8'), w = {}; new Function('window', s)(w); return w.XAUD; })();
  const k = s => s.replace(/’/g, "'").toLowerCase(), has = s => A[k(s)] || A[k(s).replace(/[.,!?]+$/, '')], en = w => w.map(q => q[0]).join(' ');
  const say = (t, z) => ok(has(t), '沒有語音：' + z + ' ' + t);
  Object.keys(A).forEach(q => ok(fs.existsSync(D('au/' + A[q][0])) && fs.statSync(D('au/' + A[q][0])).size > 1500 && A[q][1] > .15, '語音檔 ' + q));
  ok(X.S.length === 36 && X.S.filter(s => s.g === 'a').length === 10, '36 句');
  X.S.forEach(s => {
    say(X.en(s), '句子'); s.w.forEach(w => say(w[0], '單字'));
    ok(s.w.filter(w => !w[1]).every(w => /^(for|to|the|on|a|be)$/i.test(w[0])), '中文空白 ' + X.en(s));
    ok(fs.existsSync(D('bg/' + s.sc.bg + '.jpg')) && X.by(X.H, s.sc.h) && s.sc.fx.every(f => X.by(X.FX, f)), '場景 ' + s.id);
    ok(/[.!?]$/.test(X.en(s)) && /^[A-Z]/.test(X.en(s)), '大寫、標點 ' + X.en(s));
  });
  X.TY.forEach(t => { say(en(t[1]), '心裡的話'); say(en(X.TY2[t[0]][0]), '進階'); });
  X.CP.forEach(c => say('Good for ' + en(c[1]), '承諾券'));
  X.PH.forEach((p, i) => { say(en(p), '好話'); ok(X.PHZ[i], '好話中文'); });
  X.TO.forEach(t => say(t[0], '送給誰'));
  X.WD.forEach(w => { say('Merry Christmas from ' + w.w, '護照'); say(w.en, '國家'); ok(/^https:/.test(w.src[1]), '出處'); });
  X.BG.forEach(b => ok(fs.existsSync(D('bg/' + b[0] + '.jpg')) && fs.existsSync(D('bg/t/' + b[0] + '.jpg')), '底圖 ' + b[0]));
  X.MU.forEach(m => ok(fs.existsSync(D('mu/' + m[0] + '.mp3')), '配樂 ' + m[0]));
  [['H', 'h_'], ['D', 'd_'], ['FX', 'x_'], ['FM', 'm_']].forEach(q => X[q[0]].forEach(z => ok(fs.existsSync(D('th/' + q[1] + z[0] + '.jpg')), '小圖 ' + z[0])));
  ok(X.D.length >= 20 && X.BG.length >= 20 && X.MU.length >= 10, '數量');
  ['index.html', 'card.html'].forEach(f => {
    const s = fs.readFileSync(D(f), 'utf8'); ok(!/src="[^"]*\/_|src="_/.test(s), f + ' 連到底線檔');
    (s.match(/<(?:script|link)[^>]*(?:src|href)="(?!https?:)[^"#]+"/g) || []).forEach(m => { const u = /(?:src|href)="([^"?]+)/.exec(m)[1]; ok(fs.existsSync(D(u)), f + ' 沒有 ' + u); });
  });
}

async function page(b, s, v, me, o) {
  o = o || {}; const c = await b.newContext(Object.assign({ viewport: { width: VP[v][0], height: VP[v][1] }, hasTouch: v !== 'tv', permissions: ['microphone'] }, o));
  await c.route('**/*', r => { const u = r.request().url(); if (/script\.google/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"saved":true}' }); if (u.startsWith('http://localhost') || /^(data|blob):/.test(u)) return r.continue(); ok(false, '連到外面 ' + u); return r.abort(); });
  await c.addInitScript(m => { try { if (m && !localStorage.getItem('xm_me')) localStorage.setItem('xm_me', JSON.stringify(m)); } catch (e) {} }, me || null);
  /* 量測時畫面每秒只畫 8 次（雲端沒有顯示卡，3D 用 CPU 算）；動作的時間不變 */
  await c.addInitScript(() => { window.requestAnimationFrame = f => setTimeout(() => f(performance.now()), 125); window.cancelAnimationFrame = i => clearTimeout(i); });
  const p = await c.newPage(); p.E = []; p.V = v; p.on('pageerror', e => p.E.push(e.message + ' ' + String(e.stack || '').split('\n').slice(1, 3).join(' ').replace(/http:\S*xmas\//g, '')));
  p.on('console', m => { if (m.type() === 'error' && !/503|Failed to load resource/.test(m.text())) p.E.push(m.text().slice(0, 160)); }); return p;
}
/* 每一頁都量：超出、被切掉、按鈕太小、疊在一起、字太小、中文有沒有在英文正下方 */
async function layout(p, n) {
  if (SH) await p.screenshot({ path: path.join(SH, p.V + '_' + n + '.jpg'), type: 'jpeg', quality: 80 });
  const R = await p.evaluate(() => {
    const o = [], W = innerWidth, H = innerHeight;
    const vis = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && +c.opacity > .05 && !e.closest('[hidden]'); };
    if (document.documentElement.scrollWidth > W + 1) o.push('整頁左右超出 ' + document.documentElement.scrollWidth);
    const top = document.querySelector('.rul') || [...document.querySelectorAll('.ov')].pop(), env = [...document.querySelectorAll('.env')].find(e => !e.hidden && !e.classList.contains('gone')), root = top || env || document.getElementById('app');
    const sc = e => { for (let q = e.parentElement; q && q !== document.body; q = q.parentElement) if (/auto|scroll/.test(getComputedStyle(q).overflowY)) return q; return null; };
    [...root.querySelectorAll('button,a.btn,.wl,.tile,input')].filter(e => vis(e) && !e.classList.contains('wpz')).forEach(e => {
      const r = e.getBoundingClientRect(), t = (e.textContent || e.id || e.className).trim().slice(0, 14), s = sc(e);
      if (r.width < 43 || r.height < 43) o.push('按鈕太小 ' + t + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
      if (r.left < -1 || r.right > W + 1) o.push('按鈕左右超出 ' + t);
      if (!s && (r.top < -1 || r.bottom > H + 1)) o.push('按鈕上下超出 ' + t + ' ' + Math.round(r.bottom));
      if (!s && !e.disabled) { const z = document.elementFromPoint(Math.min(W - 2, Math.max(2, r.left + r.width / 2)), r.top + r.height / 2); if (z && z !== e && !e.contains(z) && !z.contains(e) && !z.closest('#toast')) o.push('按鈕被蓋住 ' + t + ' ← ' + (z.className || z.tagName)); }
      if (e.scrollWidth > e.clientWidth + 3 && e.tagName !== 'INPUT') o.push('按鈕裡的字超出 ' + t);
    });
    /* 看完卡片：按鈕列不可以蓋到卡片 */
    { const a = root.querySelector('.vbar.on'), c = root.querySelector('.vst'); if (a && c && c.getBoundingClientRect().bottom > a.getBoundingClientRect().top + 2) o.push('按鈕列蓋到卡片 ' + Math.round(c.getBoundingClientRect().bottom) + '>' + Math.round(a.getBoundingClientRect().top)); if (a && c && c.getBoundingClientRect().height < 200) o.push('卡片太小 ' + Math.round(c.getBoundingClientRect().height)); }
    root.querySelectorAll('h1,h2,h3,p,small,b,i,.btn,.chip,li').forEach(e => {
      if (!vis(e) || e.closest('.stp,.stg')) return; const own = [...e.childNodes].some(q => q.nodeType === 3 && q.nodeValue.trim()); if (!own) return;
      const f = parseFloat(getComputedStyle(e).fontSize), r = e.getBoundingClientRect(); if (f < 13.5) o.push('字太小 ' + f.toFixed(1) + ' ' + e.textContent.trim().slice(0, 12)); if (r.left < -2 || r.right > W + 2) o.push('字超出 ' + e.textContent.trim().slice(0, 14));
    });
    root.querySelectorAll('.tk').forEach(e => { if (!vis(e)) return; const b = e.querySelector('b').getBoundingClientRect(), i = e.querySelector('i').getBoundingClientRect(); if (Math.abs((b.left + b.right) / 2 - (i.left + i.right) / 2) > 3 || i.top < b.top + b.height * .6) o.push('中文沒有對齊 ' + e.textContent); });
    return [...new Set(o)];
  });
  ok(!R.length, p.V + ' ' + n + '：' + R.slice(0, 6).join('｜'));
}

/* 真的走一遍：做卡片 ➜ 錄音 ➜ 送出 ➜ 收到的人打開 ➜ 作品牆 ➜ 愛心 ➜ 信箱 */
async function flow(b, v) {
  const s = await SRV(), p = await page(b, s, v), D0 = () => p.evaluate(() => JSON.parse(JSON.stringify(XAPP.D))), nx = () => p.click('.nx'); let d;
  await p.goto(s.url + 'xmas/index.html'); await T(p, 900); await layout(p, '首頁');
  await p.click('.mk'); await T(p, 300); await layout(p, '登入'); await p.click('.ov [data-c="304"]'); await layout(p, '登入座號'); await p.click('.ov [data-n="12"]'); await T(p, 700);
  await layout(p, '規則1'); ok(await p.evaluate(() => { const g = document.querySelector('.rul .g'); return g && g.hidden && !document.querySelector('.rul .x0'); }), v + ' 規則第一次不能跳過'); for (let i = 2; i < 7; i++) { await p.click('.rul .n'); await T(p, 260); await layout(p, '規則' + i); } await p.click('.rul .g'); await T(p, 500);
  ok(await p.evaluate(() => XAPP.cur) === 'make', v + ' 登入後進做卡片'); await layout(p, '做0');
  await p.click('.tile[data-k="Grandma"]'); await p.fill('#fri', 'Amy Wu'); d = await D0(); ok(d.to === 'Grandma' && d.fr === 'Amy Wu', v + ' 選人、署名'); await nx(); await T(p, 200);
  await p.click('.wl[data-k="cook"]'); await layout(p, '做1基礎'); await p.click('.t1'); await layout(p, '做1進階'); d = await D0(); ok(d.tl === 1 && d.ty[0] === 'cook', v + ' 心裡的話'); await nx();
  await layout(p, '做2a'); for (const g of ['b', 'c', 'd']) { await p.click('.tb[data-t="' + g + '"]'); await layout(p, '做2' + g); }
  await p.click('.wl[data-s="27"]'); ok((await D0()).s === 27, v + ' 選進階句'); await nx(); await p.evaluate(() => { XAPP.D.sec = 200; });
  for (const t of ['bg', 'fm', 'h', 'fx', 'd']) { await p.click('.tb[data-t="' + t + '"]'); await T(p, 150); await layout(p, '做3' + t); }
  await p.click('.tile[data-k="cane"]'); await T(p, 150); await layout(p, '做3放裝飾'); await p.click('.dt [data-a="+"]'); d = await D0(); ok(d.d.length === 1 && d.d[0][3] > 1.2, v + ' 裝飾放上去、變大');
  const bx = await p.locator('.stg').boundingBox(), pt = await p.evaluate(() => { const S = XAPP.S, z = S.size(), q = XO.deco(S.layout(), z[0], z[1], XAPP.D.d); return [q[0][1], q[0][2]]; }), px = bx.x + pt[0] * bx.width, py = bx.y + pt[1] * bx.height, b4 = d.d[0].slice();
  await p.mouse.move(px, py); await p.mouse.down(); await p.mouse.move(px + 30, py + 24, { steps: 4 }); await p.mouse.up(); d = await D0(); ok(d.d[0][1] !== b4[1], v + ' 用手指拖裝飾'); for (const k of ['ball', 'star']) { const q = await p.$('.tile[data-k="' + k + '"]') || (await p.$$('.tile[data-k]'))[k === 'ball' ? 5 : 6]; await q.click(); await T(p, 80); } ok((await D0()).d.length === 3, v + ' 3 個裝飾'); await p.click('.hrt'); await layout(p, '用心清單'); await p.click('.ov .x'); await nx();
  await p.mouse.move(bx.x + 60, bx.y + 60); await p.mouse.down(); for (let i = 0; i < 26; i++) await p.mouse.move(bx.x + 60 + i * 6, bx.y + 60 + Math.sin(i) * 20); await p.mouse.up(); d = await D0(); ok(d.dr.length === 1 && d.dr[0][2].length > 8, v + ' 光之畫筆');
  await layout(p, '做4筆'); for (const t of ['mu', 'tx', 'st', 'cp']) { await p.click('.tb[data-t="' + t + '"]'); await T(p, 120); await layout(p, '做4' + t); }
  await p.click('.wl[data-k="help"]'); await p.click('.tb[data-t="st"]'); await p.click('.tile[data-k="gb"]'); await p.click('.tb[data-t="mu"]'); await p.click('.wl[data-k="joy"]'); d = await D0(); ok(d.cp === 'help' && d.st === 'gb' && d.mu === 'joy', v + ' 承諾券、郵票、配樂'); await nx();
  await layout(p, '做5聽'); ok(await p.evaluate(() => document.querySelector('.nx').classList.contains('off')), v + ' 沒錄音：下一步是暗的'); await nx(); ok(await p.evaluate(() => !!document.querySelector('.p5')), v + ' 沒錄音：真的擋住'); await p.click('.steps li[data-i="6"]'); ok(await p.evaluate(() => !!document.querySelector('.p5')), v + ' 沒錄音：不能跳到送出');
  await p.click('.hg'); await p.waitForSelector('.mic0', { timeout: 15000 }); await layout(p, '做5錄'); await p.click('.mic0'); await p.waitForSelector('.rec0', { timeout: 9000 }); await T(p, 1500); await layout(p, '做5錄音中'); await p.click('.rec0 .hg').catch(() => 0); await p.waitForSelector('.wv', { timeout: 12000 }); await layout(p, '做5好了');
  const au = await p.evaluate(() => XAPP.AU); ok(au && /^data:audio\/wav/.test(au.url) && au.sec > .5, v + ' 錄音'); await p.waitForSelector('.ais .aisc', { timeout: 15000 }); await layout(p, '做5AI分數'); await p.evaluate(() => { XAPP.AU.sc = 88; XAPP.AU.pr = 88; }); await nx(); await p.waitForSelector('.qc svg', { timeout: 15000 }); await T(p, 300); await layout(p, '做6'); d = await D0(); const db = s.DB.rooms['9304'];
  ok(db.xm[d.id] && db.xma[d.id] === au.url, v + ' 存進（假）資料庫'); const up = JSON.stringify(s.DB).replace(/base64,[A-Za-z0-9+\/=]+/g, '')/* 照片、錄音的亂碼裡剛好會有 Amy 三個字母，先拿掉 */; ok(up.indexOf('Amy') < 0, v + ' 自己打的名字沒有上傳 ' + up.slice(Math.max(0, up.indexOf('Amy') - 80), up.indexOf('Amy') + 20));
  await p.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.CP = t; return Promise.resolve(); } } }); }); await p.click('.cpy'); await T(p, 100); const u = await p.evaluate(() => window.CP); ok(/card\.html#304\./.test(u || ''), v + ' 連結 ' + u);
  ok(await p.evaluate(() => !!document.querySelector('.wk.ok') && !document.querySelector('.wk.no')), v + ' 用心 6／6 ＝ 完成'); ok(db.xmw && db.xmw['12'][d.id].ok === 1 && db.xmw['12'][d.id].sc === 88 && /^data:image\/jpeg/.test(db.xmwt['12'][d.id]), v + ' 成績存好 ' + JSON.stringify(db.xmw)); await p.click('.wa'); await T(p, 1800); ok(db.xmt && db.xmt[d.id] && /^data:image\/jpeg/.test(db.xmt[d.id].t), v + ' 放上作品牆');
  await p.click('.cl'); await layout(p, '選同學'); await p.click('.ov [data-n="07"]'); await T(p, 400); ok(db.xmb && db.xmb['07'][d.id], v + ' 寄給 7 號');
  await p.click('.sv'); await p.waitForSelector('.pic img'); await T(p, 300); await layout(p, '存圖'); ok(await p.evaluate(() => document.querySelector('.pic img').src.length > 40000), v + ' 存成圖片'); await p.click('.ov .x'); ok(!p.E.length, v + ' 做卡片 錯誤 ' + p.E.slice(0, 3)); await p.context().close();
  await Promise.all([
    (async () => { const q = await page(b, s, v); await q.goto(u); await q.waitForSelector('.seal', { timeout: 15000 }); await T(q, 600); await layout(q, '信封'); ok(await q.evaluate(() => { const t = document.querySelector('.et').textContent; return /Grandma/.test(t) && /Amy Wu/.test(t); }), v + ' 信封名字');
      await q.click('.seal', { force: true }); await T(q, 3600); await layout(q, '看卡片'); await q.waitForSelector('.vw.fin', { timeout: 70000 }); await T(q, 900); await layout(q, '看完'); ok(await q.evaluate(() => !!document.querySelector('.cpn') && document.querySelectorAll('.gls .tk').length > 6), v + ' 承諾券、英文整理');
      await q.click('.voc'); await T(q, 500); ok(await q.evaluate(() => document.querySelector('.vvo').classList.contains('on')), v + ' 聽本人的聲音'); ok(!q.E.length, v + ' 看卡片 錯誤 ' + q.E.slice(0, 3)); await q.context().close(); })(),
    (async () => { const w = await page(b, s, v, { c: '304', n: '07' }); await w.goto(s.url + 'xmas/index.html'); await T(w, 500); await w.click('[data-g=wall]'); await w.waitForSelector('.fr', { timeout: 9000 }); await T(w, 500); await layout(w, '作品牆'); ok(await w.evaluate(() => !/12|304|Amy|Grandma/.test(document.querySelector('.frs').textContent)), v + ' 作品牆沒有班級號碼名字');
      await w.click('.fr', { force: true }); await w.waitForSelector('.rx', { timeout: 70000 }); await T(w, 900); await layout(w, '送愛心'); ok(await w.evaluate(() => !/Amy/.test(JSON.stringify(XAPP.S.card()))), v + ' 牆上的卡片沒有真名'); await w.click('.hs5 [data-h="5"]'); await w.click('.pc[data-p="0"]'); await w.click('.snd'); await T(w, 600); ok(db.xmh && db.xmh[d.id]['07'].h === 5, v + ' 送 5 顆愛心');
      await w.waitForSelector('.frs', { timeout: 5000 }); await w.click('#home'); await T(w, 200); await w.click('[data-g=inbox]'); await w.waitForSelector('.mail', { timeout: 20000 }); await layout(w, '信箱'); await w.click('.mail', { force: true }); await w.waitForSelector('.seal', { timeout: 20000 }); ok(!w.E.length, v + ' 牆 錯誤 ' + w.E.slice(0, 3)); await w.context().close();
      const z = await page(b, s, v, { c: '304', n: '12' }); await z.goto(s.url + 'xmas/index.html?v=inbox'); await z.waitForSelector('.hn', { timeout: 9000 }); ok(await z.evaluate(() => /5/.test(document.querySelector('.hn').textContent) && document.querySelectorAll('.pc').length === 1), v + ' 收到的愛心'); await layout(z, '我的愛心'); await z.context().close(); })()
  ]);
  ok(!s.miss.length, v + ' 404 ' + s.miss.slice(0, 4)); s.close();
}

/* 學祝福 36 句、護照 10 國、出處、單字秒懂頁 */
async function look(b, v) {
  const s = await SRV(), p = await page(b, s, v, { c: '402', n: '03' }); await p.goto(s.url + 'xmas/index.html?v=learn'); await T(p, 700);
  for (let i = 0; i < 36; i++) {
    const R = await p.evaluate(() => { document.querySelectorAll('#lw .tk').forEach(e => { e.style.animation = 'none'; }); const L = document.querySelector('#lw').getBoundingClientRect(), t = document.querySelector('.ln .tabs').getBoundingClientRect(), o = []; if (L.top < t.bottom + innerHeight * .2) o.push('句子太高，蓋住 3D'); document.querySelectorAll('#lw .tk').forEach(e => { const r = e.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth) o.push('字超出 ' + e.textContent); }); return o; });
    ok(!R.length, v + ' 句 ' + i + ' ' + R); if (i % 9 === 0) await layout(p, '學' + i); await p.click('.ln .nx');
  }
  await T(p, 300); ok(await p.evaluate(() => document.querySelectorAll('#lw .wpz').length) >= 2, v + ' 有〔🔍〕'); await p.evaluate(() => document.querySelector('#lw .wpz').click()); await T(p, 700); if (SH) await p.screenshot({ path: path.join(SH, v + '_秒懂頁.jpg'), type: 'jpeg', quality: 80 });
  ok(await p.evaluate(() => [...document.querySelectorAll('body *')].some(e => /聽音拼字|聽音 拼字/.test(e.textContent) && e.children.length < 3 && e.getBoundingClientRect().width > 0)), v + ' 秒懂頁打開');
  await p.goto(s.url + 'xmas/index.html?v=world'); await T(p, 600);
  for (const k of ['tw', 'us', 'gb', 'de', 'jp', 'au', 'ph', 'se', 'mx', 'fi']) {
    await p.click('.fl[data-k=' + k + ']'); await T(p, 380); if (/tw|ph|fi/.test(k)) await layout(p, '護照' + k);
    const R = await p.evaluate(() => { const c = document.querySelector('.wc'), f = document.querySelector('.wf').getBoundingClientRect(); return [c.scrollHeight > c.clientHeight + 2 ? '卡片要捲 ' + c.scrollHeight + '>' + c.clientHeight : '', c.getBoundingClientRect().bottom > f.top + 1 ? '蓋到國旗' : ''].filter(Boolean); }); ok(!R.length, v + ' 護照 ' + k + ' ' + R);
  }
  ok(await p.evaluate(() => /小大使/.test(document.querySelector('.wq').textContent)), v + ' 10 國蓋完'); await p.click('#srcb'); await T(p, 200); await layout(p, '出處'); await p.click('#home'); await T(p, 300); if (v !== 'phone') { await p.click('#qrb'); await T(p, 200); ok(await p.evaluate(() => !!document.querySelector('.qrp svg')), v + ' QR'); await layout(p, 'QR'); } ok(!p.E.length, v + ' 學、護照 錯誤 ' + p.E.slice(0, 3)); ok(!s.miss.length, v + ' 404 ' + s.miss.slice(0, 4)); await p.context().close(); s.close();
}

/* 壞掉的時候：麥克風不能用、沒有網路、沒有 3D、亂改的連結、老師 */
async function bad(b) {
  const s = await SRV(), A = { url: 'data:audio/wav;base64,UklGRiQAAABXQVZF', sec: 1 }; await Promise.all([
    (async () => { const p = await page(b, s, 'ipadL', { c: '304', n: '01' }); await p.addInitScript(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(Object.assign(new Error('x'), { name: 'NotAllowedError' })); }); await p.goto(s.url + 'xmas/index.html'); await T(p, 500); await p.evaluate(() => { XAPP.draft(); XAPP.D.ts = 5; XAPP.show('make', 5); });
      await p.click('.hg'); await p.waitForSelector('.mic0', { timeout: 15000 }); await p.click('.mic0'); await p.waitForSelector('.bad'); ok(!(await p.$('.tch')), '第一次失敗不出現老師按鈕'); await layout(p, '麥克風'); await p.click('.mic0'); await p.waitForSelector('.tch'); await p.locator('.tch').scrollIntoViewIfNeeded(); const r = await p.locator('.tch').boundingBox(); await p.mouse.move(r.x + 20, r.y + 20); await p.mouse.down(); await T(p, 800); await p.mouse.up(); await T(p, 2600); ok(!(await p.evaluate(() => XAPP.AU)), '短按不行'); await p.mouse.down(); await T(p, 3300); await p.mouse.up(); ok(await p.evaluate(() => XAPP.AU && XAPP.AU.m === 1), '老師長按 3 秒可以過'); ok(!p.E.length, '麥克風 錯誤 ' + p.E); await p.context().close(); })(),
    (async () => { const s2 = await SRV(); s2.fail(true); const p = await page(b, s2, 'ipadL', { c: '304', n: '02' }); await p.goto(s2.url + 'xmas/index.html'); await T(p, 500); await p.evaluate(A => { XAPP.draft(); A.s = XAPP.D.s; XAPP.AU = A; XAPP.D.ts = 6; XAPP.show('make', 6); }, A); await p.waitForSelector('.qc svg', { timeout: 26000 }); ok(await p.evaluate(() => !!document.querySelector('.try')), '沒網路：可以再送'); await layout(p, '沒網路');
      await p.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.CP = t; return Promise.resolve(); } } }); }); await p.click('.cpy'); await T(p, 100); const u = await p.evaluate(() => window.CP); ok(/card\.html#j\./.test(u), '沒網路：長連結'); await p.goto('about:blank'); await p.goto(u); await p.waitForSelector('.seal', { timeout: 9000 }).catch(async () => ok(false, '沒網路：卡片打不開 ' + u.length + ' ' + u.slice(0, 80) + ' ' + await p.evaluate(() => document.body.innerText.slice(0, 200)) + p.E)); ok(!p.E.length, '沒網路 錯誤 ' + p.E); s2.close(); await p.context().close(); })(),
    (async () => { const p = await page(b, s, 'ipadL', { c: '304', n: '03' }); await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k) { return /webgl/.test(k) ? null : g.apply(this, arguments); }; }); await p.goto(s.url + 'xmas/index.html'); await T(p, 700); await p.evaluate(() => XAPP.show('make', 3)); await T(p, 900); ok(await p.evaluate(() => { const c = document.querySelector('.c0'), g = c.getContext('2d'); return !!g && g.getImageData(c.width / 2, c.height / 2, 1, 1).data[3] === 255; }), '沒有 3D 的平板：有平面圖'); if (SH) await p.screenshot({ path: path.join(SH, '沒有3D.jpg'), type: 'jpeg' }); ok(!p.E.filter(e => !/WebGL/i.test(e)).length, '沒有 3D 錯誤 ' + p.E); await p.context().close(); })(),
    (async () => { const p = await page(b, s, 'phone'); s.DB.rooms = Object.assign(s.DB.rooms || {}, { 9304: { xm: { abcdef1234: JSON.stringify({ s: 999, bg: '../x', fm: '<b>', h: 'zz', mu: 'q', d: [['zz', 1, 1]], fx: ['zz'], ty: ['zz'], dr: [], st: 'zz', cp: 'zz' }) }, xma: { abcdef1234: 'javascript:1' } } });
      for (const h of ['', 'x', '304.zzzzzzzzzz.x', '304.<img>.x']) { await p.goto('about:blank'); await p.goto(s.url + 'xmas/card.html#' + h); await T(p, 700); ok(await p.evaluate(() => /連結不完整|找不到/.test(document.querySelector('.full').textContent)), '壞連結 ' + h); }
      await p.goto('about:blank'); const n = Buffer.from(JSON.stringify(['<img src=x onerror=alert(1)>', '', 1, '<script>'])).toString('base64').replace(/=+$/, ''); await p.goto(s.url + 'xmas/card.html#304.abcdef1234.' + n); for (let q = 0; q < 40 && !(await p.evaluate(() => { const e = document.querySelector('.seal'); return e && e.getBoundingClientRect().width > 40; })); q++) await T(p, 250); await layout(p, '亂改的信封'); ok(await p.evaluate(() => !document.querySelector('.et img') && XS0.card().bg === 'btree' && XS0.card().d.length === 0), '亂改的卡片安全'); ok(!p.E.length, '壞連結 錯誤 ' + p.E); await p.context().close(); })(),
    (async () => { const p = await page(b, s, 'tv', { c: '304', n: '00' }), j = 'data:image/jpeg;base64,' + fs.readFileSync(D('th/m_full.jpg')).toString('base64'); await p.addInitScript(() => localStorage.setItem('t25ok', String(Date.now() + 1e8))); const R = s.DB.rooms = s.DB.rooms || {}; R['9402'] = { xmt: {}, xm: {}, xma: {} };
      ['aaaaaaaaaa', 'bbbbbbbbbb'].forEach((i, k) => { R['9402'].xmt[i] = { t: j, n: '0' + (k + 1), f: 'Snow Star' }; R['9402'].xm[i] = JSON.stringify({ s: 1 + k, to: 'Mom', toz: '媽媽', lv: 1, fr: 'Snow Star', bg: 'glow', fm: 'gold', h: 'star', d: [], fx: ['snow'], mu: 'silent', ft: 'andika', co: '#FFFFFF', zh: 1, ty: [], cp: '', dr: [], st: 'jp' }); R['9402'].xma[i] = { m: 1 }; });
      await p.goto(s.url + 'xmas/index.html?v=wall'); await T(p, 400); await p.click('.tch0 [data-c="402"]'); await p.waitForSelector('.fr'); await T(p, 700); await layout(p, '老師的牆'); ok(await p.evaluate(() => /號/.test(document.querySelector('.fr em').textContent) && !!document.querySelector('.del')), '老師看得到號碼、可以刪'); p.on('dialog', d => d.accept()); await p.click('.del', { force: true }); await T(p, 500); ok(Object.keys(R['9402'].xmt).length === 1, '老師刪除'); await p.click('.rot'); await p.waitForSelector('.vst .stg', { timeout: 20000 }); await p.waitForSelector('.frs', { timeout: 60000 }); ok(!p.E.length, '老師 錯誤 ' + p.E); await p.context().close(); })()
  ]); s.close();
}

(async () => {
  const k = process.argv[2] || 'all', t0 = Date.now(), vs = process.argv[3] ? process.argv[3].split(',') : Object.keys(VP);
  if (/data|all/.test(k)) data();
  if (k !== 'data') {
    const b = await chromium.launch({ args: SRV.ARGS }), J = [];
    if (/flow|all/.test(k)) vs.forEach(v => J.push(() => flow(b, v))); if (/look|all/.test(k)) vs.forEach(v => J.push(() => look(b, v))); if (/bad|all/.test(k)) J.push(() => bad(b));
    await Promise.all(J.map(j => j().catch(e => { F++; console.log('❌ 停住：' + String(e.stack || e).slice(0, 700)); }))); await b.close();
  }
  console.log((F ? '❌ ' : '✅ ') + 'xmas ' + k + ' ' + (process.argv[3] || '') + ' ' + N + ' 項，失敗 ' + F + '（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); process.exit(F ? 1 : 0);
})();
