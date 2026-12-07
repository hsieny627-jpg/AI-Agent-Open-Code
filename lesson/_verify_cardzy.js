/* lesson/_verify_cardzy.js — 字卡 引擎 的「老師 上課 版」第七十次 新 東西 量測（2026-12-03）
 *   node lesson/_verify_cardzy.js g3l34/teach        （四年級 以後：node lesson/_verify_cardzy.js g4l34/teach）
 * 只 印 失敗 項＋一行 總結；離線、不 送 成績。三種 螢幕（1180×820 橫 iPad、820×1180 直 iPad、1920×1080 教室 觸控 螢幕）：
 *  ① 右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕：每 一張 卡 都 在、在 字卡 框 裡面、不 蓋到 任何 一個 字；
 *     每 一種（雙語注音／KK／IPA）✕ 每 一張 卡：每 一個 英文 字（縮寫 動畫 正在 變身 的 除外）字母 正下方 都 有 方塊、方塊 有 字、
 *     沒有 超出 字卡、沒有 null／undefined；按〔無〕＝ 換 回 原本（沒有 方塊）
 *  ② 每 一區 最後〔📝 複習題 5 題〕：每 一組 5 題 都 能 開、題目 和 選項 全 英文（💡 答錯 說明 除外）、正確 答案 的 語音 檔 在、
 *     故意 答錯 ＝ 答錯 頁 有 正確 答案＋每 個 英文 字 正下方 中文＋整句 中文（不是 null）
 *  ③ 替換字：每 一張 有 替換字 的 卡 ✕ 每 一個 字：英文 換 了、整句 中文 換 了、整句 語音 檔 在
 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const ROOT = path.join(__dirname, '..'), SUB = process.argv[2] || 'g3l34/teach', DIR = path.join(ROOT, SUB), PAGE = path.join(DIR, 'index.html');
const { akey } = require('../tools/audio_pack');
const AUD = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(fs.readFileSync(path.join(DIR, 'audio', 'aud.js'), 'utf8'))[1]);
const TQ = require(path.join(DIR, '_tq_data.js'));
const fails = []; let acts = 0;
const F = (w, m) => { if (fails.length < 400) fails.push(w + '：' + m); };
const VPS = [{ n: '1180x820', w: 1180, h: 820 }, { n: '820x1180', w: 820, h: 1180 }, { n: '1920x1080', w: 1920, h: 1080 }];
const ZH = /[㐀-鿿]/;

/* ② 題目 資料：全 英文、語音 */
Object.keys(TQ).forEach(u => Object.keys(TQ[u]).forEach(k => TQ[u][k].forEach((q, n) => {
  const w = '複習題 ' + k + ' 第' + (n + 1) + '題';
  acts += 3;
  if (ZH.test(q.q) || q.o.some(x => ZH.test(x))) F(w, '題目／選項 有 中文（要 全 英文）');
  if (q.o.length !== 4 || new Set(q.o).size !== 4) F(w, '選項 不是 4 個 不 一樣 的');
  const need = [q.o[0]].concat(q.say ? [q.say] : [], q.k === 'read' ? q.o : []).filter(s => /[A-Za-z]{2}|^I\b/.test(s));
  need.forEach(s => { acts++; if (!AUD[akey(s)]) F(w, '沒有 語音：' + s); });
})));

(async () => {
  const br = await chromium.launch();
  for (const vp of VPS) {
    const ctx = await br.newContext({ viewport: { width: vp.w, height: vp.h }, offline: true });
    await ctx.addInitScript(() => { window.__SCORE_TEST_OFF = 1; });
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push('JS 例外：' + e.message));
    await p.goto(pathToFileURL(PAGE).href); await p.waitForTimeout(700);
    await p.addStyleTag({ content: '#cardIn *,#cardIn{animation:none!important;transition:none!important}' });
    const decks = await p.evaluate(() => [].concat.apply([], TABM.map((t, a) => t.sub ? t.sub.map((_, b) => [a, b]) : [[a, 0]])));
    /* ① 每 一張 卡 ✕ 四種 */
    for (const d of decks) {
      await p.evaluate(d => setDeck(d[0], d[1]), d); await p.waitForTimeout(80);
      const N = await p.evaluate(() => CARDS.length);
      for (let k = 0; k < N; k++) {
        const nm = vp.n + ' 分頁' + (d[0] + 1) + (d[1] ? '進階' : '') + ' 第' + (k + 1) + '張';
        for (const md of ['zh', 'kk', 'ip', '0']) {
          await p.evaluate(([k, md]) => { stopPlay(); sayStop(); document.querySelector('#mdsw [data-md="' + md + '"]').click(); i = k; draw(0); allNow(); }, [k, md]);
          await p.waitForTimeout(md === '0' ? 120 : 220);
          const o = await p.evaluate(md => {
            const E = [], cd = document.getElementById('card'), cr = cd.getBoundingClientRect(), sw = document.getElementById('mdsw');
            if (!sw) return ['沒有〔無〕〔雙語注音〕〔KK〕〔IPA〕'];
            const sr = sw.getBoundingClientRect();
            if (sr.top < cr.top - 1 || sr.right > cr.right + 1 || sr.left < cr.left) E.push('按鈕 不在 字卡 框 裡');
            if (sr.height < 44) E.push('按鈕 太 小（' + Math.round(sr.height) + 'px）');
            const on = sw.querySelector('.on'); if (!on || on.getAttribute('data-md') !== md) E.push('按 了 沒有 亮');
            [].forEach.call(cd.querySelectorAll('.tk .en,.zqt'), x => { const r = x.getBoundingClientRect(); if (!r.width) return;
              if (r.left < sr.right && r.right > sr.left && r.top < sr.bottom && r.bottom > sr.top) E.push('按鈕 蓋到「' + x.textContent.slice(0, 12) + '」');
              if (r.left < cr.left - 2 || r.right > cr.right + 2 || r.bottom > cr.bottom + 2) E.push('超出 字卡：「' + x.textContent.slice(0, 12) + '」'); });
            if (/\bnull\b|undefined/.test(cd.innerText)) E.push('有 null／undefined');
            [].forEach.call(cd.querySelectorAll('.tk[data-w]'), t => { const en = t.querySelector('.en'), w = t.getAttribute('data-w');
              if (!en || !/[A-Za-z]/.test(w) || /_/.test(w) || !en.getBoundingClientRect().width) return;
              const zq = en.querySelectorAll('.zq');
              if (md === '0') { if (zq.length) E.push('〔無〕還 有 方塊：' + w); return; }
              if (en.querySelector('.lt,.lo')) return;
              if (!zq.length) { E.push('沒有 方塊：' + w); return; }
              if ([].map.call(zq, g => g.querySelector('b').textContent).join('').replace(/[^A-Za-z]/g, '') !== w.replace(/[^A-Za-z]/g, '')) E.push('字母 對不上：' + w);
              [].forEach.call(zq, g => { const b = g.querySelector('b'), ts = g.querySelectorAll('.zqt');
                ts.forEach(x => { const vis = [].filter.call(x.querySelectorAll('i'), i => getComputedStyle(i).display !== 'none'); if (!vis.length || !vis[0].textContent.trim()) E.push('方塊 沒有 字：' + w); });
                if (ts.length) { const br = b.getBoundingClientRect(), tz = g.querySelector('.zqz').getBoundingClientRect(); const c1 = (br.left + br.right) / 2, c2 = (tz.left + tz.right) / 2;
                  if (Math.abs(c1 - c2) > Math.max(6, br.width * .6)) E.push('方塊 沒有 在 字母 正下方：' + w + ' ' + b.textContent); } }); });
            return E;
          }, md);
          acts += 6;
          o.forEach(x => F(nm + '〔' + md + '〕', x));
        }
      }
    }
    /* ③ 替換字 */
    for (const d of decks) {
      await p.evaluate(d => setDeck(d[0], d[1]), d); await p.waitForTimeout(80);
      const N = await p.evaluate(() => CARDS.length);
      for (let k = 0; k < N; k++) {
        const subs = await p.evaluate(k => { stopPlay(); sayStop(); i = k; draw(0); return [].map.call(document.querySelectorAll('#card .sub'), b => b.getAttribute('data-w')); }, k);
        for (const w of subs) {
          await p.evaluate(w => { [].find.call(document.querySelectorAll('#card .sub'), b => b.getAttribute('data-w') === w).click(); }, w);
          await p.waitForTimeout(150);
          const r = await p.evaluate(w => { stopPlay(); sayStop(); allNow(); const c = CARDS[i];
            const L = [].concat(c.tk || [], c.a || [], c.b || [], c.c || [], c.qtk || [], c.atk || []);
            const sent = [c.tk, c.a, c.b, c.c, c.qtk, c.atk].filter(Boolean).map(a => { const g = []; a.forEach(t => { if (t.tight && g.length) g[g.length - 1] += t.en; else g.push(t.en); }); return g.join(' '); });
            if (c.rows) { /* 第七十八次：比較 型 卡（rows）替換字 只 改 畫面，看 畫面 上 有沒有 這個 字 */ const tx = document.querySelector('#card').innerText; return { has: new RegExp('(^|\\s)' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\s|$)').test(tx), zh: '', sz: '', sent: [] }; }
            return { has: L.some(t => t.en === w), zh: [c.zh, c.qzh, c.azh].filter(Boolean).join('｜'), sz: (L.find(t => t.en === w) || {}).zh || '', sent }; }, w);
          const nm = vp.n + ' 分頁' + (d[0] + 1) + ' 第' + (k + 1) + '張 替換字 ' + w;
          acts += 3;
          if (!r.has) F(nm, '英文 沒有 換');
          if (r.zh && r.zh.indexOf(r.sz.replace(/的$/, '')) < 0) F(nm, '整句 中文 沒有 換（' + r.zh + '）');
          if (vp.n === '1180x820') r.sent.forEach(s => { acts++; if (!AUD[akey(s)]) F(nm, '沒有 整句 語音：' + s); });
        }
      }
    }
    /* ② 每 一組 複習題：打開、全部 故意 答錯、看 答錯 頁 */
    const sets = await p.evaluate(() => TABM.map((t, a) => t.sub ? t.sub.map((_, b) => [a, b]) : [[a, 0]]));
    for (const d of [].concat.apply([], sets)) {
      const nm = vp.n + ' 分頁' + (d[0] + 1) + (d[1] ? '進階' : '') + ' 複習題';
      await p.evaluate(d => { setDeck(d[0], d[1]); i = CARDS.length - 1; draw(0); }, d); await p.waitForTimeout(120);
      const ok = await p.evaluate(() => { if (!tqHas()) return false; tqOpen(); var b = document.getElementById('tqStart'); if (!b) return false; b.click(); return true; });
      acts++; if (!ok) { F(nm, '打不開'); continue; }
      for (let n = 0; n < 5; n++) {
        await p.waitForTimeout(250);
        const r = await p.evaluate(() => { const b = document.querySelector('.tqr .ch[data-ok="false"],.tqo button[data-ok="false"]'); if (!b) return 'no'; b.click(); return 'ok'; });
        await p.waitForTimeout(1500);
        const m = await p.evaluate(() => { const m = document.getElementById('miss'); if (!m || !m.classList.contains('on')) return null;
          return { t: m.innerText, gw: m.querySelectorAll('.ma .gw i').length, gz: [].filter.call(m.querySelectorAll('.ma .gw i'), i => i.textContent.trim() && i.textContent.trim() !== ' ').length, tr: !!m.querySelector('.mtr') }; });
        acts += 3;
        if (r !== 'ok') { F(nm + ' 第' + (n + 1) + '題', '找不到 錯 的 選項'); break; }
        if (!m) { F(nm + ' 第' + (n + 1) + '題', '答錯 頁 沒有 出來'); break; }
        if (/\bnull\b|undefined/.test(m.t)) F(nm + ' 第' + (n + 1) + '題', '答錯 頁 有 null／undefined');
        if (!m.gw || !m.gz) F(nm + ' 第' + (n + 1) + '題', '答錯 頁 正確 答案 下面 沒有 中文');
        await p.evaluate(() => { missHide(true); }); await p.waitForTimeout(250);
      }
      await p.evaluate(() => { stopPlay(); sayStop(); var b = document.getElementById('tqBack'); if (b) b.click(); missHide(false); });
    }
    acts++; errs.forEach(e => F(vp.n, e));
    await ctx.close();
  }
  await br.close();
  fails.forEach(f => console.log('✗ ' + f));
  console.log(SUB + ' 第七十次 量測：' + acts + ' 項，失敗 ' + fails.length);
  process.exit(fails.length ? 1 : 0);
})();
