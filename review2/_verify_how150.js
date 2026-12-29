/* node review2/_verify_how150.js — 🎬 看懂短文／📒 複習我的短文（25 題闖關以前）：學生什麼時候點單字，題目都要出來、〔下一句〕都要能解鎖。
 * 2026-12-29 老師緊急：402 班好幾位學生「點完單字，〔下一步〕還是鎖住」➜ 原因：句子還在唸就先點了單字。這支用真的時間、真的聲音、真的手指點（不加速）。VP=寬x高；SHOT=資料夾 */
const { chromium } = require('playwright'), path = require('path');
const [W, HH] = (process.env.VP || '1024x690').split('x').map(Number), SHOT = process.env.SHOT || '';
const L1 = ['About My Dog', 'My name is Ken.', 'I have a dog.', 'Her name is Lucky.', 'She’s brown and white.', 'She likes balls.', 'She can play baseball.'];
const L2 = ['About My Guinea Pig', 'My name is Emma.', 'I have a guinea pig.', 'His name is Max.', 'He’s orange and white.', 'He likes apples.', 'He can ride a bike.'];
let n = 0, bad = 0; const ok = (c, t) => { n++; if (!c) { bad++; console.log('  ✗', t); } };
(async () => { const sv = await require(path.join(__dirname, '../tools/serve.js')).serve(), b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const open = async (q, lines, o) => { const c = await b.newContext({ viewport: { width: W, height: HH }, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => ok(0, 'JS 錯：' + e.message));
    await c.route(u => !String(u).startsWith(sv.url), r => r.abort());
    await p.addInitScript(a => { localStorage.setItem('score_id_g4', '"40299"'); sessionStorage.setItem('sc_ok', '40299'); if (a.L) localStorage.setItem('r2my:40299', JSON.stringify(a.L)); window.__R2OPEN = 1; addEventListener('click', e => { window.__hit = !!(window.__want && e.target.closest(window.__want)); }, true); if (a.o && a.o.seen) localStorage.setItem('r2how_seen', '1'); }, { L: lines, o });
    await p.goto(sv.url + '/review2/how.html' + q); await p.waitForSelector('.hctl .nx'); await p.waitForTimeout(250);
    p.t = async (s, k) => { const r = await p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, b.width, b.height]; }, s); if (!r) return null; await p.evaluate(s => { window.__want = s; window.__hit = false; }, s); await p.touchscreen.tap(r[0], r[1]); await p.waitForTimeout(70); if (await p.evaluate(() => window.__hit)) return r; if ((k = k || 0) < 6) { await p.waitForTimeout(110); return p.t(s, k + 1); } ok(0, '點不到 ' + s); return r; };
    p.st = () => p.evaluate(() => ({ i: HOW.i, q: (e => e && !e.hidden ? e.innerText.replace(/\s+/g, '') : '')(document.querySelector('#hask')), on: !(document.querySelector('.hctl .nx') || {}).disabled }));
    p.cx = c; return p; };
  const until = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await new Promise(r => setTimeout(r, 120)); } return false; };
  const FIND = [1, 1, 0, 1, 1, 1], jump = (p, i) => p.evaluate(i => { HOW.i = i; HOW.draw(); }, i);
  /* ① 複習版：6 句 ✕ 先點的時間（句子還沒唸、正在唸、唸完題目還沒出來、連點 3 下、暫停的時候點、點 ’s）*/
  const WHEN = [['還沒開始唸', 950], ['剛開始唸', 1300], ['唸到一半', 2100], ['剛唸完', 3200], ['題目快出來', 4600], ['都不先點', 0]];
  const review = async (lines, wi) => { const [nm, ms] = WHEN[wi], p = await open('?my=1&to=25', lines); await p.t('.hctl .nx');
    for (let i = 1; i <= 6; i++) { const lab = `複習 第 ${i} 句｜${nm}`; ok((await p.st()).i === i, lab + '：沒有換到這一句');
      if (ms) { await p.waitForTimeout(ms); const k = [0, 1, 2][i % 3]; await p.t(`#hbox .hw[data-i="${k}"]`); if (i % 2) { await p.waitForTimeout(160); await p.t('#hbox .hw[data-i="0"]'); await p.waitForTimeout(160); await p.t(`#hbox .hw[data-i="${k}"]`); }
        const s = await p.st(); ok(/點出「/.test(s.q) || /再找找|對！/.test(s.q), lab + '：先點了單字，題目沒有馬上出來'); }
      else ok(await until(async () => /點出「/.test((await p.st()).q), 12000), lab + '：題目一直沒出來');
      if (SHOT && wi === 1 && i === 5) await p.screenshot({ path: `${SHOT}/how_${W}x${HH}.jpg`, quality: 80, type: 'jpeg' });
      const r = await p.t(`#hbox .hw[data-i="${FIND[i - 1]}"]`); ok(r[2] >= 40 && r[3] >= 44, `${lab}：要點的字太小 ${Math.round(r[2])}x${Math.round(r[3])}`);
      ok(await until(async () => (await p.st()).on, 1500), lab + '：點對了，〔下一句〕還是鎖住'); await p.t('.hctl .nx'); await p.waitForTimeout(120); }
    ok((await p.st()).i === 7, `複習 ${nm}：走不到「這是我的短文」`); ok((await p.st()).on, '這是我的短文：下一步鎖住'); await p.cx.close(); };
  /* ② 造句版：先點單字、選了字以後句子還在唸又點單字、選男生女生以後點單字 */
  const make = async () => { const p = await open('', null); await p.t('.hctl .nx');
    for (let i = 1; i <= 6; i++) { const lab = `造句 第 ${i} 句`; await p.waitForTimeout(i % 2 ? 1500 : 3000); await p.t('#hbox .hw[data-i="1"]'); ok(await until(async () => !!(await p.st()).q, 800), lab + '：先點了單字，選項沒有出來');
      if (i === 3) { await p.t('#hask .hc[data-cv="g"]'); await p.waitForTimeout(500); await p.t('#hbox .hw[data-i="0"]'); ok(await until(async () => /牠的名字/.test((await p.st()).q), 800), lab + '：選了女生，句子還在唸就點單字 ➜ 沒有出來選名字'); }
      await p.t('#hask .hc:nth-child(2)'); await p.waitForTimeout(400); await p.t('#hbox .hw[data-i="0"]'); ok(await until(async () => (await p.st()).on, 800), lab + '：選好字，句子還在唸就點單字 ➜〔下一句〕鎖住'); await p.t('.hctl .nx'); await p.waitForTimeout(120); } await p.cx.close(); };
  /* ③ 暫停 ➜ 點單字 ➜ 繼續；暫停 ➜ 換上一句 ➜ 不會跑出別句的題目；慢速 */
  const pause = async () => { const p = await open('?my=1&to=25', L1); await p.t('.hctl .nx'); await p.waitForTimeout(1200); await p.t('[data-h="z"]'); await p.waitForTimeout(500); await p.t('#hbox .hw[data-i="1"]'); ok(/點出「名字/.test((await p.st()).q), '暫停的時候點單字：題目沒有出來');
    await p.t('#hbox .hw[data-i="1"]'); await p.waitForTimeout(250); await p.t('[data-h="z"]'); await p.waitForTimeout(3500); let s = await p.st(); ok(s.on && /對！/.test(s.q), '暫停再繼續：答對的又被蓋掉');
    await p.t('.hctl .nx'); await p.waitForTimeout(1200); await p.t('[data-h="z"]'); await p.waitForTimeout(6500); await p.t('[data-h="p"]'); await p.waitForTimeout(500); await p.t('[data-h="z"]'); await p.waitForTimeout(300); await p.t('[data-h="z"]'); await p.waitForTimeout(900); s = await p.st(); ok(!/養/.test(s.q), '回到上一句，卻出現別句的題目：' + s.q);
    await p.t('[data-h="s"]'); await jump(p, 6); ok(await until(async () => /點出「會/.test((await p.st()).q), 16000), '慢速：題目沒出來'); await p.cx.close(); };
  /* ④ 保險：聲音、計時都壞掉（模擬）➜ 16 秒內題目自己出來 */
  const guard = async () => { const p = await open('?my=1&to=25', L1); await p.t('.hctl .nx'); await p.evaluate(() => { HOW.tm.forEach(clearTimeout); HOW.tm.length = 0; }); ok(await until(async () => /點出「/.test((await p.st()).q), 18500), '保險：計時壞掉，題目一直沒出來'); await p.cx.close(); };
  /* ⑤ 寫字 3 個規則：找到全部 ➜ 解鎖，要點的地方夠大 */
  const rules = async () => { const p = await open('?my=1&to=25', L2); await jump(p, 8);
    for (let k = 0; k < 3; k++) { ok(await until(() => p.evaluate(() => { const q = document.getElementById('wr3q'); return !!q && !q.hidden; }), 30000), `規則 ${k + 1}：題目沒出來`); await p.waitForTimeout(600);
      const T = await p.evaluate(() => [].map.call(document.querySelectorAll('#wr3q [data-ok]'), e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(r.top), Math.round(r.bottom)]; })); ok(T.length > 1 && T.every(a => a[0] >= 26 && a[1] >= 40), `規則 ${k + 1}：要點的地方太小 ${JSON.stringify(T.slice(0, 5))}`);
      for (let j = 0; j < T.length; j++) { await p.evaluate(() => { const e = document.querySelector('#wr3q [data-ok]:not(.hit)'); if (e) e.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(60); await p.t('#wr3q [data-ok]:not(.hit)'); await p.waitForTimeout(60); }
      ok(await until(async () => (await p.st()).on, 1500), `規則 ${k + 1}：全部找到了，下一步還是鎖住`); if (k < 2) { await p.t('.hctl .nx'); await p.waitForTimeout(150); } } await p.cx.close(); };
  /* 分兩批（一次太多頁，電腦太忙會點偏）*/ const B = (process.env.B || '1,2').split(',');
  if (B.includes('1')) await Promise.all([review(L1, 1), review(L2, 2), review(L1, 3), make(), guard()]);
  if (B.includes('2')) await Promise.all([review(L2, 0), review(L1, 4), review(L2, 5), pause(), rules()]);
  console.log(`${bad ? '❌' : '✅'} 看懂短文／複習短文 ${W}x${HH}：${n} 項，${bad} 個失敗`); await b.close(); sv.close(); process.exit(bad ? 1 : 0); })().catch(e => { console.log('❌ 停住', e.message.split('\n')[0]); process.exit(1); });
