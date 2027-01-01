/* PART=host：新版問卷真的接在遊戲結束的地方（假的雲端，絕對不送到真的）。由 _verify.js 呼叫 */
'use strict';
const POST = [], DB = {};
module.exports = async function (br, sv, ok, measure) {
  const W = (p, t) => p.waitForTimeout(t), SH = process.env.SHOT || '';
  const ctxOf = async (w, h) => { const c = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true });
    await c.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { ok(0, '想連到真的雲端：' + r.request().url().slice(0, 60)); r.abort(); });
    await c.route(/script\.test/, r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":1}' }));
    await c.route(/fake\.test/, r => { const u = new URL(r.request().url()), m = r.request().method(); if (m === 'POST') POST.push([u.pathname, JSON.parse(r.request().postData())]); const b = m === 'GET' ? DB[u.pathname] === undefined ? null : DB[u.pathname] : 1; r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) }); });
    await c.addInitScript(() => { window.__FBQDB = 'https://fake.test'; window.__SCNOJIT = 1; window.__NOTUT = 1; window.__NOUNLOCK = 1; window.__VSMUTE = 1; window.__QTSKIP = 1; window.__NOHELLO = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true }); Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {}, configurable: true }); }); return c; };
  const ck = (p, s) => p.evaluate(s => { const e = document.querySelector('#fbzR ' + s); if (!e) throw new Error('找不到 ' + s); e.click(); }, s), op = (p, i) => p.evaluate(i => document.querySelectorAll('#fbzR .fbzo button')[i].click(), i);
  const fill = async p => { if (await p.$('#fbzR .fbzn')) await ck(p, '.fbzn .fbzNX'); await W(p, 60); await ck(p, '.fbzs button:nth-child(5)'); await ck(p, '.fbzb .fbzNX'); for (const o of [0, 1]) { await W(p, 60); await op(p, 0); await op(p, 1); await op(p, 2); await ck(p, '.fbzb .fbzNX'); } await W(p, 60); await op(p, 3); await ck(p, '.fbzb .fbzNX'); await W(p, 60); await ck(p, '.fbzb .fbzNX'); await W(p, 2100); };

  /* ① 現場任務：老師結束 ➜ 平板鎖住 ➜ 大按鈕 ➜ 問卷 ➜ 送出 ➜ 謝謝；老師開新的任務 ➜ 問卷收起來 */
  const live = async (w, h, j) => {
    const T = '現場任務 ' + w + '×' + h + ' ', room = j ? '0402' : '0410', id = room.slice(1) + '01', key = '/rooms/' + room + '/cr.json', c = await ctxOf(w, h), p = await c.newPage(); p.on('pageerror', e => ok(0, T + '網頁出錯 ' + e.message.slice(0, 90)));
    const cr = (t, x) => Object.assign({ on: 1, t, d: 6e5, left: 6e5, fin: 0, set: 'vs', vm: 'e', qs: 15, vn: 25, pm: 'n' }, x || {}); DB[key] = cr(1);
    await p.addInitScript(id => { localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g4', '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); sessionStorage.setItem('lv_intro', id); }, id);
    await p.goto(sv.url + '/vs/index.html?live=' + room); await W(p, 1500); DB[key] = cr(1, { fin: 1, left: 0 });
    ok(await p.waitForSelector('#xendL', { timeout: 9000 }).then(() => 1, () => 0), T + '結束以後沒有鎖住'); ok(await p.waitForSelector('#vfbk', { timeout: 6000 }).then(() => 1, () => 0), T + '沒有〔💬 說說你的想法〕');
    const B = await p.evaluate(() => { const r = document.getElementById('vfbk').getBoundingClientRect(); return [document.getElementById('vfbk').textContent, r.height, r.bottom <= innerHeight + 1, document.getElementById('xendL').scrollHeight - innerHeight]; });
    ok(/說說你的想法/.test(B[0]) && B[1] >= 60 && B[2] && B[3] <= 1, T + '按鈕不對 ' + B); if (SH) await p.screenshot({ path: SH + '_lock' + j + '.jpg', type: 'jpeg', quality: 80 });
    await p.evaluate(() => document.getElementById('vfbk').click()); ok(await p.waitForSelector('#xendL #fbzR .fbzs, #xendL #fbzR .fbzn', { timeout: 6000 }).then(() => 1, () => 0), T + '按了沒有打開問卷'); await W(p, 500);
    if (await p.$('#fbzR .fbzn')) await ck(p, '.fbzn .fbzNX'); await W(p, 450); await ck(p, '.fbzs button:nth-child(5)'); await ck(p, '.fbzb .fbzNX'); await W(p, 600); (await p.evaluate(measure)).forEach(x => ok(0, T + '最喜歡：' + x)); if (SH) await p.screenshot({ path: SH + '_in' + j + '.jpg', type: 'jpeg', quality: 80 });
    ok(await p.evaluate(() => [[.5, .5], [.1, .1], [.9, .9]].every(q => document.getElementById('fbzR').contains(document.elementFromPoint(innerWidth * q[0], innerHeight * q[1])))), T + '問卷被別的東西蓋住');
    const bx = await (await p.$('#fbzR .fbzo button:nth-child(2)')).boundingBox(); await p.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); await W(p, 250); ok((await p.$$('#fbzR .fbzo .fbzSE')).length === 1, T + '手指真的點選項，沒有選到'); await p.evaluate(() => FBQ.close()); await W(p, 400);
    await p.evaluate(() => document.getElementById('vfbk').click()); await W(p, 300); await fill(p); await W(p, 400); const got = POST.filter(x => /fbq/.test(x[0]) && x[1].c === room.slice(1));
    ok(got.length === 1 && got[0][0] === '/rooms/9000/fbq/me_vs.json' && got[0][1].s === 5 && got[0][1].y.length === 3 && got[0][1].g === 4, T + '送出的資料不對 ' + JSON.stringify(got).slice(0, 200)); ok(!JSON.stringify(got).includes(id), T + '🔒 資料裡有學生的號碼');
    ok(await p.evaluate(() => /謝謝你/.test(document.getElementById('vfbk').textContent) && document.getElementById('vfbk').disabled), T + '送出以後按鈕沒有變成謝謝你'); ok(!(await p.$('#fbzR')), T + '送出以後問卷沒有收起來');
    /* 問卷開著的時候，老師開新的任務 */
    await p.evaluate(() => { sessionStorage.setItem('vfbk', '0'); const b = document.getElementById('vfbk'); b.parentNode.removeChild(b); }); await p.waitForSelector('#vfbk', { timeout: 5000 }); await p.evaluate(() => document.getElementById('vfbk').click()); await W(p, 500); DB[key] = cr(2);
    ok(await p.waitForFunction(() => !document.getElementById('xendL') && !document.getElementById('fbzR') && !FBQ.st(), null, { timeout: 12000 }).then(() => 1, () => 0), T + '老師開新的任務，問卷還蓋著'); await c.close();
  };

  /* ② 試玩頁：剛玩完的那一種、舊的網址、全部的遊戲 */
  const trial = async () => {
    const c = await ctxOf(1024, 690), p = await c.newPage(); p.on('pageerror', e => ok(0, '試玩頁出錯 ' + e.message.slice(0, 90))); const A = '/listen/2026-12-28_ACT/index.html', me = () => POST.filter(x => x[0] === '/rooms/9000/fbq/me_drive.json').length, nm = () => p.textContent('#fbzR .fbzn strong').catch(() => '');
    await p.goto(sv.url + A + '?rate=me_drive&two=1'); await W(p, 500); ok(await nm() === '左邊', '試玩頁：兩個人玩完，沒有先問左邊'); await fill(p); ok(await nm() === '右邊', '試玩頁：左邊填完，沒有換右邊'); await fill(p); ok(me() === 2, '試玩頁：沒有送出兩份 ' + me()); await W(p, 300); ok(!(await p.$('#fbzR')) && await p.isVisible('#grid'), '試玩頁：填完沒有回到選遊戲');
    await p.goto(sv.url + A + '?see=1&bk=live&only=me_hoop,me_drive'); await W(p, 500); ok((await p.$$('#fbzR .fbzgm button')).length === 2, '試玩頁：舊的網址沒有列出兩種遊戲'); if (SH) await p.screenshot({ path: SH + '_two.jpg', type: 'jpeg', quality: 80 });
    await p.goto(sv.url + A); await W(p, 300); ok(/說說你的想法/.test(await p.textContent('#g8')), '試玩頁：沒有〔說說你的想法〕'); await p.click('#g8'); await W(p, 500); ok((await p.$$('#fbzR .fbzgm button')).length >= 8, '試玩頁：全部的遊戲沒有列出來'); (await p.evaluate(measure)).forEach(x => ok(0, '試玩頁 選遊戲：' + x)); if (SH) await p.screenshot({ path: SH + '_all.jpg', type: 'jpeg', quality: 80 });
    await p.evaluate(() => localStorage.setItem('t25ok', String(Date.now() + 1e6))); await p.reload(); await W(p, 200); ok(/看學生的想法/.test(await p.textContent('#g8')), '老師的電腦沒有〔看學生的想法〕'); await c.close();
  };

  /* ③ 試玩結束的連結；④ 一人一台結束的三顆按鈕 */
  const ends = async () => {
    const c = await ctxOf(1024, 690), p = await c.newPage(); p.on('pageerror', e => ok(0, '試玩結束出錯 ' + e.message.slice(0, 90)));
    for (const [u, re] of [['vs/index.html?try=me_hoop&two=1&g=4', /rate=me_hoop&two=1$/], ['vs/index.html?try=me_drive&one=1&g=4', /rate=me_drive$/], ['vs/say.html?try=me_hoop&tp=sayb&g=4&two=1', /bk=say&rate=sayb&two=1$/], ['vs/say.html?try=me_hoop&tp=say5&g=4&one=1', /bk=say&rate=say5$/]]) { await p.goto(sv.url + '/' + u); await W(p, 700);
      const h = await p.evaluate(() => { let H = ''; const d = document.createElement('div'); document.body.appendChild(d); VSTRY.end({ win: 0 }, (a, b, c) => { d.innerHTML = c; }, () => {}); const e = document.querySelector('#stpstar') || [...d.querySelectorAll('a')].pop() || d; return [e.textContent, e.getAttribute('href')]; }); ok(/給星星/.test(h[0]) && re.test(h[1]), u + ' 結束的連結不對 ' + h); }   /* 2027-01-01 起試玩結束那一頁 ＝ vs/_step.js VSTP.end()：大按鈕〔⭐ 給星星〕*/
    for (const [w, h] of [[1024, 690], [768, 954], [1080, 466]]) { await p.setViewportSize({ width: w, height: h }); await p.goto(sv.url + '/listen/2026-12-24_A3/index.html?one=1&fast=1'); await W(p, 700);
      const ex = await p.evaluate(() => { const B = document.getElementById('ex'); B.style.display = 'flex'; document.getElementById('e3').style.display = ''; return [...B.children].map(e => { const q = e.getBoundingClientRect(); return [e.textContent, q.left >= 0 && q.right <= innerWidth && q.bottom <= innerHeight, Math.round(q.height), e.scrollWidth <= e.clientWidth + 1]; }); });
      ok(ex.length === 3 && ex.every(x => x[1] && x[2] >= 44 && x[3]), w + '×' + h + ' 一人一台：結束的三顆按鈕放不下 ' + JSON.stringify(ex)); if (SH) await p.screenshot({ path: SH + '_a3' + w + '.jpg', type: 'jpeg', quality: 80 }); }
    await c.close();
  };
  /* 現場任務、試玩頁的問卷（15 秒版）：fbq/_verify_15.js */
  /* ⑤ 真的玩完一場 3D ➜ 記下平板跑得順不順 ➜ 跟著問卷送出去（沒有號碼） */
  const speed = async () => {
    const c = await ctxOf(1024, 690), p = await c.newPage(); p.on('pageerror', e => ok(0, '記平板速度 網頁出錯 ' + e.message.slice(0, 90))); await p.addInitScript(() => { window.__VSA3SEC = 4; window.__VSA3TUT = 0; window.__VSFAST = 1; });
    await p.goto(sv.url + '/vs/index.html?try=me_hoop&two=1&g=4&now=1'); const got = await p.waitForFunction(() => sessionStorage.a3pf, null, { timeout: 90000 }).then(() => p.evaluate(() => JSON.parse(sessionStorage.a3pf)), () => null);
    ok(got && got.length === 1 && got[0].length === 3 && got[0].every(x => typeof x === 'number' && x >= 0) && got[0][0] > 0, '玩完一場 3D，沒有記下平板跑得順不順 ' + JSON.stringify(got));
    await p.evaluate(() => { sessionStorage.a3pf = '[[50,40,6],[40,90,10]]'; }); await p.goto(sv.url + '/listen/2026-12-28_ACT/index.html?rate=me_gem'); await p.waitForSelector('#fbzR .fbyH', { timeout: 9000 }); await p.evaluate(() => { document.querySelector('#fbzR .fbyZ button:nth-child(5)').click(); FBQ.st().lock(); }); await W(p, 300); const q = POST.filter(x => x[0] === '/rooms/9000/fbq/me_gem.json');
    ok(q.length === 1 && JSON.stringify(q[0][1].p) === '[45,90,8,2]', '問卷裡的平板速度不對 ' + JSON.stringify(q.map(x => x[1].p))); await c.close();
  };
  const L = (process.env.ONLY || 'ends,speed').split(',');
  await Promise.all([L.includes('live0') && live(1024, 690, 0), L.includes('live1') && live(768, 954, 1), L.includes('trial') && trial(), L.includes('ends') && ends(), L.includes('speed') && speed()].filter(Boolean));
};
