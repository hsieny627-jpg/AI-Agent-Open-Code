/* g3mid/_verify_72.js — 2026-12-05 第七十二次 C2：錯題 分析 紅底／金黃底＋〔🔁 唸 2 次〕（三、四年級 複習）。只 印 失敗 項 */

const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
let fails = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('✗ ' + m); } };
let HTTP = '';
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }

(async () => {
  const srv = await serve(), br = await chromium.launch();
  const ctxOf = async (vp, id, rp2) => { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
    await ctx.route(/firebasedatabase\.app|firebaseio\.com|script\.google\.com/, r => r.abort());
    await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"saved":1,"dup":[]}' }));
    await ctx.addInitScript(([id, rp2]) => { Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {} }); Object.assign(window, { __NOUNLOCK: 1, __NODFXI: 1, __NOSNH: 1, __NOGO: 1, __NORVA: 1, __NOWB: 1, __NOTUT: 1, __DCLK: .05, __ZHFAST: 1, __NOMEM: 1, __NOWHEEL: 1, __NOLIFE: 1, __FBWDG: 900 });
      localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id[0], '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); localStorage.setItem('g3m_war', '"b31"');
      if (rp2) localStorage.setItem('fbrep2', '1');
      HTMLMediaElement.prototype.play = function () { var a = this; setTimeout(function () { a.onended && a.onended(); a.dispatchEvent(new Event('ended')); }, 60); return Promise.resolve(); }; try { speechSynthesis.speak = function (u) { setTimeout(function () { u.onend && u.onend(); }, 60); }; } catch (e) { } }, [id, rp2]);
    return ctx; };
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) { const tag = vp.join('×');
    for (const site of ['g3mid', 'midterm']) { const id = site === 'g3mid' ? '30401' : '41001';
      for (const rp2 of [0, 1]) {
        const ctx = await ctxOf(vp, id, rp2), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
        await p.goto(HTTP + '/' + site + '/index.html'); await p.waitForTimeout(800); await p.evaluate(() => document.querySelectorAll('.scfull').forEach(x => x.remove()));
        /* 找 一個 四選一（文字 選項）的 遊戲，選 一個 錯 的 */
        const r = await p.evaluate(async site => { const out = { tried: 0 };
          const box = site === 'g3mid' ? '#fb' : '#wf';
          const list = site === 'g3mid' ? GM.map((g, i) => i).filter(i => /^q(7|8)$/.test(GM[i].id)) : GM.filter(g => !/^m(1|2|5|7|8)$/.test(g.id)).map(g => g.id);   /* 2026-12-25 第一百五十次 第 9 點：m1 m2 m5 換成字首音新版面（沒有〔🔁 唸 2 次〕），改量別的遊戲 */
          for (const k of list) { out.tried++;
            try { start(k); } catch (e) { out.e = String(e); continue; } await new Promise(s => setTimeout(s, 900));
            const q = R.q; if (!q || !q.o) { out.noq = 1; continue; }
            if (site === 'g3mid') miss(q.o.filter(o => o !== q.o[0] && o !== q.a)[0] || q.o[1]); else pick(1);
            await new Promise(s => setTimeout(s, 400));
            const x = document.querySelector(box); if (!x || !x.classList.contains('on') || x.querySelector('.ef')) { continue; }
            out.game = k; out.n3 = document.querySelectorAll('#n3 span').length;
            out.kwx = document.querySelectorAll(box + ' .kwx').length; out.kwok = document.querySelectorAll(box + ' .kwok').length;
            out.you = (document.querySelector(box + ' .ypv') || {}).textContent; if (site !== 'g3mid' && !/[A-Za-z]{2}/.test(out.you || '')) { delete out.game; continue; }   /* 選項是圖、不是英文字的遊戲（m3）沒有關鍵字可以標 ➜ 換下一個 */
            const b = document.querySelector(box + ' .rp2'); out.btn = !!b; out.btnOn = b && b.classList.contains('on');
            if (b) { const r2 = b.getBoundingClientRect(); out.bh = r2.height; out.inView = r2.bottom <= innerHeight && r2.right <= innerWidth; }
            /* 等 唸完 出〔▶ 下一題〕 */
            for (let t = 0; t < 40; t++) { await new Promise(s => setTimeout(s, 200)); if (document.querySelector(site === 'g3mid' ? '#fbn' : '#wfn')) break; }
            out.next = !!document.querySelector(site === 'g3mid' ? '#fbn' : '#wfn');
            if (b && !out.btnOn) { b.click(); await new Promise(s => setTimeout(s, 200)); out.afterN3 = document.querySelectorAll('#n3 span').length; out.stored = localStorage.getItem('fbrep2'); out.nextGone = !document.querySelector(site === 'g3mid' ? '#fbn' : '#wfn'); }
            return out; }
          return out; }, site).catch(e => ({ err: String(e) }));
        if (process.env.SHOT && !rp2 && vp[0] === 1024) await p.screenshot({ path: process.env.SHOT + '/c2_' + site + '.png' });
        const T = tag + ' ' + site + (rp2 ? ' 〔唸 2 次〕開' : ' 預設');
        ok(r.game !== undefined, T + ' 找不到 可以 答錯 的 遊戲 ' + JSON.stringify(r));
        if (r.game !== undefined) {
          ok(r.n3 === (rp2 ? 2 : 1), T + ' 唸 幾次 ' + JSON.stringify(r));
          ok(r.btn && r.bh >= 44 && r.inView, T + '〔🔁 唸 2 次〕按鈕 ' + JSON.stringify(r));
          ok(!!r.btnOn === !!rp2, T + ' 按鈕 亮不亮 ' + JSON.stringify(r));
          ok(r.next, T + ' 唸完 要 出〔▶ 下一題〕');
          if (!rp2) ok(r.afterN3 === 2 && r.stored === '1' && r.nextGone, T + ' 按了〔唸 2 次〕＝ 再 唸 一次＋記住 ' + JSON.stringify(r));
          if (r.you) ok(r.kwx + r.kwok > 0, T + ' 答錯 關鍵字 要 有 紅底／金黃底 ' + JSON.stringify(r));
        }
        ok(!errs.length, T + ' JS 例外 ' + errs.slice(0, 2).join(' | '));
        await ctx.close(); } } }
  await br.close(); srv.close();
  console.log(fails ? '❌ 第七十二次 C2：' + n + ' 項，' + fails + ' 個失敗' : '✅ 第七十二次 C2：' + n + ' 項，0 失敗');
  process.exit(fails ? 1 : 0);
})();
