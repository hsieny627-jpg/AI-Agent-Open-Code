/* xmas/_verify_t.js — 前測／後測／問卷 量測：node xmas/_verify_t.js [螢幕…]（ipadL ipadP phone tv）。假的 Firebase，不連真的。 */
const { chromium } = require('playwright'), SRV = require('./_srv.js'), T = require('./tdata.js');
const VP = { ipadL: [1180, 820], ipadP: [820, 1180], phone: [390, 844], tv: [1920, 1080] };
let ok = 0, bad = 0;
const t = (c, m) => { if (c) ok++; else { bad++; console.log('❌', m); } }, SH = process.env.SHOT;

/* 版面：不超出、按鈕夠大、字夠大、圖都在 */
const lay = () => {
  const W = innerWidth, o = [], v = document.querySelector('#v');
  if (document.documentElement.scrollWidth > W + 1 || v.scrollWidth > v.clientWidth + 1) o.push('左右超出');
  document.querySelectorAll('#v button,#v input,#v .tk,#v .ask,.box button').forEach(e => {
    const r = e.getBoundingClientRect(); if (!r.width) return;
    if (r.left < -1 || r.right > W + 1) o.push('超出 ' + e.className + e.textContent.slice(0, 12));
    if (e.tagName === 'BUTTON' && !e.classList.contains('wpz') && (r.height < 43 || r.width < 43)) o.push('按鈕太小 ' + e.className + Math.round(r.width) + 'x' + Math.round(r.height));
    if (e.tagName === 'BUTTON' && e.scrollWidth > e.clientWidth + 2) o.push('按鈕字被切 ' + e.textContent.slice(0, 14));
  });
  document.querySelectorAll('#v .op img').forEach(e => { if (e.complete && !e.naturalWidth) o.push('圖沒有 ' + e.src); });
  document.querySelectorAll('#v .ask,#v .op').forEach(e => { if (parseFloat(getComputedStyle(e).fontSize) < 17) o.push('字太小 ' + e.textContent.slice(0, 10)); });
  if (/undefined|null|NaN|\[object/.test(document.body.innerText)) o.push('有 undefined／null');
  return o;
};

async function one(s, b, vp, vi) {
  const x = await b.newContext({ viewport: { width: VP[vp][0], height: VP[vp][1] }, permissions: ['microphone'] }), p = await x.newPage(), cls = { ipadL: '304', ipadP: '402', phone: '311', tv: '409' }[vp];
  p.on('pageerror', e => t(0, vp + ' 錯誤 ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/favicon|503/.test(m.text())) t(0, vp + ' console ' + m.text()); });
  const chk = async n => { const o = await p.evaluate(lay); t(!o.length, vp + ' ' + n + '：' + o.slice(0, 3).join('；')); if (SH) await p.screenshot({ path: SH + '/T' + vp + '_' + n + '.jpg', type: 'jpeg', quality: 60 }); };
  const at = k => p.waitForFunction(k => { const r = XTEST.r(); return r && r.i === k && document.querySelector('#v .pgt.q'); }, k);
  const idx = () => p.evaluate(() => XTEST.r().i);
  /* plan(j, 題) ➜ ok 對／no 錯／dk 不知道 */
  const run = async (ph, no, plan) => {
    await p.goto(s.url + 'xmas/test.html?t=' + ph); await p.waitForSelector('.box .c,.st,.mk');
    if (!await p.$('.box .c')) await p.click('#who');
    await p.click('.box [data-c="' + cls + '"]'); await chk(ph + '登入'); await p.click('.box [data-n="' + no + '"]');
    await p.waitForSelector('.st,.mk'); await chk(ph + '說明'); if (!await p.$('.st')) return 'did';
    await p.click('.st');
    const f = T.form(no, ph), Q = T.Q.filter(q => ph === 'post' || !q.po), K = Q.length + (ph === 'post' ? 1 : 0);
    t((await p.evaluate(() => XTEST.r().f)) === f, vp + ' 卷別 ' + no + ph);
    for (let i = 0; i < Q.length; i++) {
      await at(i); if (i === 0 || i === 3) await chk(ph + '問卷' + i);
      t((await p.textContent('.ask')).indexOf(Q[i].t) >= 0, vp + ' 問卷題目 ' + i); await p.click('.fc [data-v="' + (1 + (i + +no) % 4) + '"]');
    }
    if (ph === 'post') { await p.waitForSelector('.lk'); await p.click('.lk [data-k="rec"]'); await p.click('.lk [data-k="3d"]'); await p.fill('.ta', '我想祝福奶奶'); await chk('後測喜歡'); await p.click('.nx'); }
    for (let j = 0; j < 13; j++) {
      const q = T[f][j], w = plan(j, q); await at(K + j);
      if (q.t !== 'w') t((await p.$$('.op')).length === 4, vp + ' 4 個選項');
      if (j === 0) { await p.waitForTimeout(500); t(await p.$('.au0.on'), vp + ' 聽力自動唸'); }
      await chk(ph + f + '題' + (j + 1));
      if (j === 5) { await p.click('.pv'); await at(K + 4); t(await p.$('.op.on,.dk.on'), vp + ' 上一題記得答案'); await p.click('.nx'); await at(K + 5); }
      if (j === 7 && vi === 0) { await p.reload(); await p.waitForSelector('.st'); t(/接著做/.test(await p.textContent('.st')), '接著做'); await p.click('.st'); await at(K + 7); }
      if (w === 'dk') await p.click('.dk'); if (w === 'dk' && q.t === 'w') continue;
      if (q.t === 'w') await p.fill('.wi', w === 'ok' ? q.an : q.an.toLowerCase().replace('!', ''));
      else if (w !== 'dk') await p.click('.op[data-i="' + (w === 'ok' ? 0 : 1) + '"]');
      await p.click('.nx');
    }
    await p.waitForSelector('.mic0'); await chk(ph + '說');
    if (ph === 'post' || vi % 2) { await p.click('.mic0'); await p.waitForSelector('.hg'); await p.waitForTimeout(1500); await chk(ph + '錄音中'); await p.click('.hg'); await p.waitForSelector('.pl'); await chk(ph + '錄好'); await p.click('.pl'); await p.waitForTimeout(300); await p.click('.nx'); } else await p.click('.dk');
    await p.waitForSelector('.mk');
    await p.waitForFunction(() => /老師收到了/.test((document.querySelector('.net0') || {}).textContent || ''), null, { timeout: 9000 }).catch(() => t(0, vp + ' 沒有送到'));
    return f;
  };
  const no = { ipadL: '07', ipadP: '08', phone: '11', tv: '20' }[vp], DB = () => s.DB.rooms['9' + cls];
  const f1 = await run('pre', no, j => j % 3 === 0 ? 'ok' : j % 3 === 1 ? 'no' : 'dk'); await chk('前測完成');
  const d = DB().xmq[no]; t(d.pre.f === f1 && d.pre.s.length === 13 && Object.keys(d.pre.q).length === 9, vp + ' 前測資料');
  let e = 0; T[f1].forEach((q, j) => { const m = j % 3; if (m === 0) e += q.pt; else if (m === 1 && q.t === 'w') { const n = q.an.split(' ').length; e += q.pt * Math.round(n / (n + 2) * 100) / 100; } });
  t(Math.abs(d.pre.tot - e) < .11, vp + ' 前測分數 ' + d.pre.tot + ' 應 ' + e); t(!/[\u4e00-\u9fff]{2,}/.test(JSON.stringify(d.pre)), vp + ' 前測資料有中文字');
  t((await run('pre', no, () => 'ok')) === 'did', vp + ' 不能重做前測');
  const f2 = await run('post', no, j => j === 3 || j === 11 ? 'no' : j === 9 ? 'dk' : 'ok'); await p.waitForSelector('.sk'); await chk('後測結果');
  const r = DB().xmq[no].post; t(f1 !== f2, vp + ' 前後不同卷'); t(Object.keys(r.q).length === 13 && r.lk.length === 2 && r.o === '我想祝福奶奶', vp + ' 後測問卷資料');
  t((await p.$$('.wr')).length === 3, vp + ' 錯題數'); t(/你進步了/.test(await p.textContent('.up')), vp + ' 進步'); t((DB().xmqa[no].post.url || '').indexOf('data:audio/wav') === 0, vp + ' 錄音存了');
  await p.click('.wr .sy'); await p.waitForTimeout(700); t(await p.$('.wr .tk.on'), vp + ' 錯題唸到哪亮到哪');
  await p.evaluate(() => { document.querySelector('#v').scrollTop = 1e6; }); await chk('後測最下面');
  await x.close();
}
/* 沒網路 ➜ 之後補送 */
async function off(s, b) {
  const x = await b.newContext({ viewport: { width: 1180, height: 820 } }), p = await x.newPage(); s.fail(true);
  await p.goto(s.url + 'xmas/test.html?t=pre'); await p.click('.box [data-c="307"]'); await p.click('.box [data-n="05"]'); await p.waitForSelector('.st', { timeout: 9000 });
  await p.evaluate(() => { const R = XTEST.r(); R.i = 22; for (let j = 0; j < 13; j++) R.a[j] = 0; R.a[11] = 'Merry Christmas!'; R.a[12] = '?'; XTEST.next(); });
  await p.click('.dk'); await p.waitForSelector('.mk'); await p.waitForTimeout(4600); const n = k => JSON.parse(k || '[]').length;
  t(n(await p.evaluate(() => localStorage.getItem('xm_pq'))) === 1, '沒網路先留著'); s.fail(false); await p.reload();
  await p.waitForFunction(() => JSON.parse(localStorage.getItem('xm_pq') || '[]').length === 0, null, { timeout: 9000 }).catch(() => t(0, '沒有補送'));
  t(s.DB.rooms['9307'].xmq['05'].pre.tot > 80, '補送的資料'); await x.close();
}
(async () => {
  const a = process.argv.slice(2), L = a.length ? a : Object.keys(VP).concat('off'), s = await SRV(), b = await chromium.launch({ args: SRV.ARGS });
  await Promise.all(L.filter(k => VP[k]).map((vp, i) => one(s, b, vp, i))); if (L.indexOf('off') >= 0) await off(s, b);
  t(!s.miss.length, '404 ' + s.miss.join(' ')); await b.close(); s.close(); console.log('量測 ' + (ok + bad) + ' 項，失敗 ' + bad); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('❌ 停住', e.message.slice(0, 500)); process.exit(1); });
