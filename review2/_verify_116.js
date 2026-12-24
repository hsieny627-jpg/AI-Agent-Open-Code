/* review2/_verify_116.js — 第一百一十六次：Review 2 一班 一班 開放＋回顧 問卷＋result ⑧＋Word 報告。只印 失敗＋一行 總結。
 * 假 Firebase（route）：rooms/9000/r2open ＝ {406:'pp', 410:'rt'}；r2rt 4 位。 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), R = path.join(__dirname, '..');
let F = [], n = 0; const ck = (ok, m) => { n++; if (!ok) F.push(m); };
const OPEN = { '406': 'pp', '410': 'rt' };
const RT = {}; ['41001', '41002', '41003', '41004'].forEach((id, k) => { RT[id] = { t: 1, id, b: { int: 1, eff: 2, sp: 1, wr: 2, per: 2, anx: 3 }, a: { int: 3 + (k % 2), eff: 3, sp: 3, wr: 4, per: 3, anx: 2 } }; });
async function fb(p, saved) { await p.route(/^https?:/, r => { const u = r.request().url();
  if (/firebasedatabase/.test(u)) { if (r.request().method() === 'PUT') { saved && saved.push([u, r.request().postData()]); return r.fulfill({ status: 200, body: r.request().postData() || 'null' }); }
    if (/r2open\.json/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(OPEN) });
    if (/9410\/r2rt\.json/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(RT) });
    return r.fulfill({ status: 200, contentType: 'application/json', body: 'null' }); }
  return r.abort(); }); }
const file = f => 'file://' + path.join(__dirname, f.split('?')[0]) + (f.includes('?') ? '?' + f.split('?')[1] : '');
(async () => { const b = await chromium.launch();
  for (const vp of [[1024, 768], [768, 1024], [1920, 1080]]) { const tag0 = vp.join('x');
    /* ① 鎖：沒 登入／沒 開 的 班／rt／pp */
    for (const [id, want] of [['', 'login'], ['40205', 'closed'], ['41005', 'rt'], ['40605', 'pp']]) for (const f of ['index.html', 'story.html', 'cards/index.html']) {
      const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const er = []; p.on('pageerror', e => er.push(e.message)); await fb(p);
      await p.addInitScript(([id, o]) => { window.__R2ANIOK = 1; if (id) localStorage.setItem('score_id_g4', JSON.stringify(id)); localStorage.setItem('r2open', JSON.stringify(o)); }, [id, OPEN]);
      await p.goto(file(f)); await p.waitForTimeout(800);
      const r = await p.evaluate(() => { const d = document.getElementById('r2lock'); return { lk: d ? d.innerText : '', mode: window.R2MODE || '', toff: window.R2TOFF }; });
      const tag = tag0 + ' ' + f + ' ' + (id || '沒登入');
      if (want === 'login') ck(f === 'index.html' ? !r.lk : /請 先 登入/.test(r.lk), tag + (f === 'index.html' ? ' 大廳 沒 登入 要 打得開（第一百二十六次）' : ' 沒有「請 先 登入」'));
      else if (want === 'closed') ck(/老師 還沒 開放/.test(r.lk), tag + ' 沒 開 的 班 沒有 鎖');
      else { ck(!r.lk, tag + ' 開了 還是 鎖'); ck(r.mode === want, tag + ' R2MODE ' + r.mode); if (f !== 'cards/index.html') ck(r.toff === (want === 'pp' ? 0 : 1), tag + ' R2TOFF ' + r.toff); }
      ck(!er.length, tag + ' 錯誤 ' + er.join('|').slice(0, 200)); await p.close(); }
    /* ② 四年級 在家複習 大 按鈕 */
    for (const [id, show] of [['', 0], ['40205', 0], ['41005', 1], ['40605', 1]]) { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); await fb(p);
      await p.addInitScript(([id, o]) => { if (id) localStorage.setItem('score_id_g4', JSON.stringify(id)); localStorage.setItem('r2open', JSON.stringify(o)); }, [id, OPEN]);
      await p.goto(file('../g4-review/index.html')); await p.waitForTimeout(600);
      const v = await p.evaluate(() => { const a = document.getElementById('gor2'); if (!a) return -1; const r = a.getBoundingClientRect(); return r.height > 40 && getComputedStyle(a).display !== 'none' ? 1 : 0; });
      ck(v === show, tag0 + ' 在家複習 Review 2 按鈕 ' + (id || '沒登入') + ' 要 ' + show + ' 是 ' + v); await p.close(); }
    /* ③ 回顧 問卷 */
    { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const er = []; p.on('pageerror', e => er.push(e.message)); const saved = []; await fb(p, saved); await p.addInitScript(() => { window.__NOFAIR = 1; });   /* ⚖️ 公平動畫另外量：_verify_150.js fairpage */
      await p.goto(file('retro.html')); await p.waitForTimeout(300);
      await p.click('#go'); for (const k of '41007') await p.click('.kp button[data-k="' + k + '"]'); await p.click('.kp button[data-k="ok"]'); await p.waitForTimeout(400);
      for (let q = 0; q < 6; q++) { await p.click('.row.cur .op[data-v="2"]'); await p.waitForTimeout(80); await p.click('.row.cur .op[data-v="4"]'); await p.waitForTimeout(550); }
      const big = await p.evaluate(() => Math.min.apply(null, [].map.call(document.querySelectorAll('button'), e => e.getBoundingClientRect().height)));
      await p.waitForTimeout(400); const t = await p.evaluate(() => document.body.innerText);
      ck(/做完 了/.test(t) && /老師 收到 了/.test(t), tag0 + ' 回顧 問卷 沒 做完／沒 送到 ' + t.slice(0, 80));
      const s = saved.find(x => /rooms\/9410\/r2rt\/41007/.test(x[0])); const j = s ? JSON.parse(s[1]) : {};
      ck(s && Object.keys(j.b || {}).length === 6 && Object.values(j.a).every(v => v === 4) && Object.values(j.b).every(v => v === 2) && !j.name, tag0 + ' 送出 資料 不對 ' + (s ? s[1] : '沒有'));
      ck(big >= 48, tag0 + ' 按鈕 太 小 ' + big); ck(!er.length, tag0 + ' retro 錯誤 ' + er.join('|')); await p.close(); }
    /* ④ 沒 開 的 班 不能 做 回顧 問卷 */
    { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); await fb(p); await p.addInitScript(() => { window.__NOFAIR = 1; }); await p.goto(file('retro.html')); await p.click('#go');
      for (const k of '40207') await p.click('.kp button[data-k="' + k + '"]'); await p.click('.kp button[data-k="ok"]'); await p.waitForTimeout(500);
      ck(/老師 還沒 開放 402/.test(await p.evaluate(() => document.body.innerText)), tag0 + ' 402 沒 開 卻 能 做'); await p.close(); }
    /* ⑤ 老師 專區 開放 面板 */
    { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const saved = []; await fb(p, saved); await p.addInitScript(() => { window.__NOFAIR = 1; });   /* ⚖️ 公平動畫另外量：_verify_150.js fairpage */
      await p.addInitScript(() => localStorage.setItem('t25ok', String(Date.now() + 864e5))); await p.goto(file('teacher.html') + '?all=1'); await p.waitForTimeout(700);
      const o = await p.evaluate(() => { const d = document.getElementById('r2op'); return d ? { rows: d.querySelectorAll('.rw').length, on: [].map.call(d.querySelectorAll('button.on'), x => x.dataset.c + x.dataset.m).join(','), over: [].some.call(d.querySelectorAll('button'), x => x.getBoundingClientRect().right > innerWidth + 1) } : null; });
      ck(o && o.rows === 5 && /406pp/.test(o.on) && /410rt/.test(o.on) && /402,|402$/.test(o.on.replace(/402(?=,|$)/, '402')), tag0 + ' 老師 面板 ' + JSON.stringify(o)); ck(o && !o.over, tag0 + ' 老師 面板 超出');
      await p.click('#r2op button[data-c="409"][data-m="rt"]'); await p.waitForTimeout(400);
      ck(saved.some(x => /rooms\/9000\/r2open\/409/.test(x[0]) && /rt/.test(x[1])), tag0 + ' 按 409 回顧 沒 存'); await p.close(); }
    /* ⑥ result ⑧＋Word */
    { const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } }); const er = []; p.on('pageerror', e => er.push(e.message)); await fb(p);
      await p.addInitScript(() => { localStorage.setItem('r2rcls', '["410"]'); sessionStorage.setItem('tpw', 'x'); window.SCORE_URL = 'https://script.google.com/x'; window.__RTNODL = 1;
        const cols = ['時間', '5碼', '題組', '題組名稱', '總分百分制', '正確率', '作廢'], rows = []; const T = Date.parse('2026-12-01');
        ['41001', '41002', '41003'].forEach((id, k) => { rows.push([T, id, 'g4gm_r2-x25', 'x', 60, 60, '']); rows.push([T + 864e5, id, 'g4gm_r2-x25', 'x', 70, 70, '']); rows.push([T + 2 * 864e5, id, 'g4gm_r2-x25', 'x', 80 + k * 5, 80, '']); rows.push([T, id, 'g4gm_r2-ty', 'x', 50, 50, '']); rows.push([T + 864e5, id, 'g4gm_r2-ty', 'x', 70 + k, 70, '']); });
        rows.push([T + 3 * 864e5, '41001', 'g4gm_r2-x25', 'x', 10, 10, '作廢']); rows.push([T, '40201', 'g4gm_r2-x25', 'x', 0, 0, '']); rows.push([T + 1, '40201', 'g4gm_r2-x25', 'x', 100, 100, '']);
        const f0 = window.fetch; window.fetch = (u, o) => /script\.google/.test(String(u)) ? Promise.resolve({ json: () => Promise.resolve({ ok: true, cols, rows }) }) : f0(u, o); });
      await p.goto(file('result.html')); await p.waitForTimeout(1500);
      const o = await p.evaluate(() => { const F = flCalc(), x = F[0], R = rtCalc(); return { rt: R.rows.length, tb: R.T.post - R.T.pre, rtTxt: document.getElementById('rt').innerText, fl: document.getElementById('fl').innerText, x25: x.who.map(w => w.id + ':' + w.f + '>' + w.l).join(','), ty: F[1].who.length, sp: F[2].who.length, p: x.o.p,
        over: [].some.call(document.querySelectorAll('#rt table, #fl .vd, #wordb'), e => e.getBoundingClientRect().right > innerWidth + 1), h2: [].map.call(document.querySelectorAll('.bx h2'), e => e.textContent.trim().slice(0, 1)).join(''), doc: rtWord() }; });
      ck(o.rt === 4 && o.tb > 1, tag0 + ' 回顧 問卷 人數／進步 ' + o.rt + ' ' + o.tb); ck(/4 位 做 了/.test(o.rtTxt) && /反向/.test(o.rtTxt), tag0 + ' ⑧① 文字');
      ck(o.x25 === '41001:60>80,41002:60>85,41003:60>90', tag0 + ' 第一次 vs 最近（作廢、別班 不 算）' + o.x25); ck(o.ty === 3 && o.sp === 0, tag0 + ' 打字／錄音 人數 ' + o.ty + ' ' + o.sp);
      ck(/25 題 闖關：3 位/.test(o.fl), tag0 + ' ⑧② 文字 ' + o.fl.slice(0, 120)); ck(!o.over, tag0 + ' ⑧ 超出 畫面'); ck(o.h2 === '①②③④⑤⑥⑦⑧⑨', tag0 + ' 編號 ' + o.h2);
      ck(/Review 2「About My Pet」學習 成效 報告/.test(o.doc) && /回顧 問卷/.test(o.doc) && /41003/.test(o.doc) && /Howard, 1980/.test(o.doc) && !/王|陳|林/.test(o.doc.replace(/<style>[\s\S]*?<\/style>/, '')), tag0 + ' Word 報告 內容');
      ck(!er.length, tag0 + ' result 錯誤 ' + er.join('|').slice(0, 200)); await p.close(); }
  }
  ck(!/id="r2hide"/.test(fs.readFileSync(path.join(__dirname, 'retro.html'), 'utf8')), 'retro.html 不 該 被 鎖');
  await b.close(); F.forEach(x => console.log('✖ ' + x)); console.log('Review 2 第一百一十六次：' + n + ' 項，' + F.length + ' 失敗');
})();
