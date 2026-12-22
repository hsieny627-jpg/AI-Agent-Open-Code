/* g3mid/_verify_89.js — 2026-12-09 第八十九次 C 第二部分：錯題 分析 三拍（score/_why3.js）。只 印 失敗 項＋一行 統計
 *   node g3mid/_verify_89.js
 * 三、四年級（g3mid／midterm）✕ 三種 螢幕：答錯 ➜ 唸完 正確 答案 ➜ ② 🔍 關鍵 在 這裡（你 的 紅 ➜ 正確 的 金黃＋中文＋為什麼）
 *   ➜ ③ 🔁 換 一個 字 再 看 一次（藍 ＝ 換 的 字、關鍵字 還 在）➜〔▶ 下一題〕；〔⏭ 我 懂了〕≧ 44px、在 畫面 裡；綠底 頁 放得下；按〔⏭ 我 懂了〕＝ 下一題。 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
let fails = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('✗ ' + m); } };
let HTTP = ''; const ST = {};
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
(async () => {
  const srv = await serve(), br = await chromium.launch();
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]].filter((v, i) => process.env.VPI == null || +process.env.VPI === i)) { const tag = vp.join('×');
    for (const site of ['g3mid', 'midterm'].filter(s => !process.env.SITE || process.env.SITE === s)) { const id = site === 'g3mid' ? '30401' : '41001';
      for (const skip of [0, 1]) {
        const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
        await ctx.route(/firebasedatabase\.app|firebaseio\.com|script\.google\.com/, r => r.abort());
        await ctx.addInitScript(id => { Object.assign(window, { __NOUNLOCK: 1, __NODFXI: 1, __NOSNH: 1, __NOGO: 1, __NORVA: 1, __NOWB: 1, __NOTUT: 1, __DCLK: .05, __ZHFAST: 1, __NOMEM: 1, __NOWHEEL: 1, __NOLIFE: 1 });
          localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id[0], '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); localStorage.setItem('g3m_war', '"b31"');
          HTMLMediaElement.prototype.play = function () { var a = this; setTimeout(function () { a.onended && a.onended(); }, 60); return Promise.resolve(); }; try { speechSynthesis.speak = function (u) { setTimeout(function () { u.onend && u.onend(); }, 60); }; } catch (e) {} }, id);
        const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
        await p.goto(HTTP + '/' + site + '/index.html'); await p.waitForTimeout(800); await p.evaluate(() => document.querySelectorAll('.scfull').forEach(x => x.remove()));
        const r = await p.evaluate(async ([site, skip]) => { const out = { tries: [] }, W = ms => new Promise(s => setTimeout(s, ms));
          const box = site === 'g3mid' ? '#fb' : '#wf', nx = site === 'g3mid' ? '#fbn' : '#wfn';
          const list = site === 'g3mid' ? GM.map((g, i) => i).filter(i => /^q(7|8)$/.test(GM[i].id)) : GM.map(g => g.id);
          for (let round = 0; round < 6; round++) for (const k of list) {
            try { start(k); } catch (e) { out.e = String(e); continue; } await W(700);
            const q = R.q; if (!q || !q.o) continue;
            if (site === 'g3mid') miss(q.o.filter(o => o !== q.o[0] && o !== q.a)[0] || q.o[1]); else pick(1);
            let w3 = null; for (let t = 0; t < 60; t++) { await W(100); w3 = document.querySelector(box + ' .w3'); if (w3 || document.querySelector(nx)) break; }
            if (!w3) { out.tries.push('沒有 ②'); continue; }
            const o = { game: k }, c = w3.querySelector('.w3c.ok b'), z = w3.querySelector('.w3c.ok i'), y = w3.querySelector('.w3y');
            o.ok = c && c.textContent; o.zh = z && z.textContent.trim(); o.why = y && y.textContent; o.no = !!w3.querySelector('.w3c.no');
            o.fs = c ? parseFloat(getComputedStyle(c).fontSize) : 0;
            const bt = document.querySelector(box + ' .w3nx'); if (bt) { const b = bt.getBoundingClientRect(); o.bh = b.height; o.bin = b.bottom <= innerHeight && b.right <= innerWidth && b.top >= 0; }
            const bx = document.querySelector(site === 'g3mid' ? '#fbx' : '#wbox'); o.fit = bx.scrollHeight <= bx.clientHeight + 2;
            const wr = w3.getBoundingClientRect(); o.win = wr.bottom <= innerHeight + 1 && wr.right <= innerWidth + 1;
            if (skip) { bt.click(); await W(300); o.closed = !document.querySelector(box).classList.contains('on') || !document.querySelector(box + ' .w3'); out.r = o; return out; }
            for (let t = 0; t < 120; t++) { await W(100); if (document.querySelector(nx)) break; if (document.querySelector(box + ' .w3 .gw.w3n')) o.sib = 1; }
            const w3b = document.querySelector(box + ' .w3'); if (w3b && w3b.querySelector('.gw.w3n')) { o.sib = 1; o.sibKw = !!w3b.querySelector('.kwok'); o.sibTxt = w3b.textContent; o.fit2 = bx.scrollHeight <= bx.clientHeight + 2; }
            o.next = !!document.querySelector(nx);
            out.tries.push(o); if (o.sib) { out.r = o; return out; }
            if (!out.r) out.r = o; }
          return out; }, [site, skip]).catch(e => ({ err: String(e) }));
        const T = tag + ' ' + site + (skip ? '〔⏭ 我 懂了〕' : '');
        const o = r.r || {};
        ok(!!r.r, T + ' 沒有 演出 ② ' + JSON.stringify(r).slice(0, 300));
        if (r.r) {
          ok(o.ok && o.zh && o.fs >= 26, T + ' ② 正確 的 關鍵字＋中文＋放大 ' + JSON.stringify(o));
          ok(o.bh >= 44 && o.bin, T + '〔⏭ 我 懂了〕≧ 44px、在 畫面 裡 ' + JSON.stringify(o));
          ok(o.fit && o.win, T + ' ② 放得下 ' + JSON.stringify(o));
          if (skip) ok(o.closed, T + ' 按〔⏭ 我 懂了〕＝ 下一題');
          else { ok(o.next, T + ' 演完 要 出〔▶ 下一題〕'); ok(o.sib, T + ' 找不到 ③ 換 一個 字（試了 ' + r.tries.length + ' 題）'); if (o.sib) { ok(o.sibKw, T + ' ③ 關鍵字 要 還在（金黃）' + o.sibTxt); ok(o.fit2, T + ' ③ 放得下'); } }
        }
        ok(!errs.length, T + ' JS 例外 ' + errs.slice(0, 2).join(' | '));
        if (!skip && vp[0] === 1024) {
          /* 統計：題庫 正確 句子 有 幾 句 找得到 只 差 一個 字 的 有 錄音 句子 */
          ST[site] = await p.evaluate(() => { const A = (typeof XA === 'function' ? XA() : []).concat(typeof XB === 'object' ? Object.values(XB).flat() : []), S = {};
            A.forEach(q => { const s = q && (q.fe || q.en); if (typeof s === 'string' && /^[A-Z].*[.?!]$/.test(s)) S[s] = 1; });
            const L = Object.keys(S); let has = 0; const box = document.createElement('div');
            L.forEach(s => { box.innerHTML = '<div class="yp"><span class="ypv">zzz</span></div>' + gloss(s); const w = box.querySelector('.gw b'); if (w) w.classList.add('kwok');
              const m = W3.make(box, { zh: w => zhOf(w), gloss: s => gloss(s), has: s => !!aud(s, ''), say: () => {}, pool: w3Pool, keys: () => Object.keys(window.ENAUDF || {}).concat(Object.keys(window.ENAUD || {})), right: s }); if (m && m.sib) has++; });
            return has + ' ／ ' + L.length; });
        }
        if (process.env.SHOT && !skip && vp[0] === 1024) await p.screenshot({ path: process.env.SHOT + '/w3_' + site + '.png' });
        await ctx.close(); } } }
  await br.close(); srv.close();
  console.log('📊 找得到 ③ 的 句子：' + Object.entries(ST).map(([k, v]) => k + ' ' + v).join('　'));
  console.log((fails ? '❌ ' : '✅ ') + n + ' 項，' + fails + ' 失敗');
  process.exit(fails ? 1 : 0);
})();
