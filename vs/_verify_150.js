/* vs/_verify_150.js — 2026-12-25 第一百五十次 第 10 點：🔁 類似題〔中文〕按鈕（只印失敗＋一行總結；約 1 分鐘）
 * A 全部主題的題目：英文題有沒有按鈕、每一個英文字下面都有中文（to／the／with 可以空）、選項不放中文、找錯字的題目沒有按鈕。
 * B 三種螢幕 ✕ 3 個主題：真的答錯 ➜ 等到 🔁 類似題 ➜ 按〔中文〕：在正下方、對齊、不超出、不蓋到選項、另一邊不變；再按收起來；下一次類似題自己打開。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'); const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const INIT = (o) => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__VSREC = [];
  Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
  HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 30); return Promise.resolve(); };
  window.__VSIDS = o.ids; o.ids.forEach(id => localStorage.setItem('score_last', '"' + id + '"')); localStorage.setItem('score_act', String(Date.now()));
  window.__CR = Object.assign({}, o.cr, { t: Date.now() }); window.__VSLIVE = { poll: (p, ms, cb) => { setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: () => Promise.resolve(true) }; };
async function open(br, vp, g, tp) { const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => r.abort());
  await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }));
  const p = await ctx.newPage(), c = g === 3 ? '304' : '402'; p._err = []; p.on('pageerror', e => p._err.push(e.message));
  await p.addInitScript(INIT, { ids: [c + '01', c + '02'], cr: { on: 1, t: 1, set: 'vs', vm: 'e', left: 600000, tp, qs: 25, tg: 0, pm: '' } });
  await p.goto('file://' + path.join(ROOT, 'vs', 'index.html') + '?live=0' + c);
  await p.waitForSelector('#vok', { timeout: 6000 }).catch(() => {}); await p.waitForTimeout(100); await p.click('#vok').catch(() => {}); return { p, ctx }; }
const ready = p => p.waitForFunction(() => { const S = VS.st(); return S && S.cur && !S.cur.rev && !S.cur.wait && document.querySelector('#h0 .vb'); }, null, { timeout: 15000 });
const ans = (p, k, good) => p.evaluate(([k, good]) => { const c = VS.st().cur.q[k], h = document.getElementById('h' + k), b = h.querySelector('.vb[data-o="' + (good ? 0 : c.ord.find(x => x !== 0)) + '"]'); if (b) b.click(); }, [k, good]);
const next = async p => { const r = await p.evaluate(() => VS.st().r); await p.waitForFunction(r => { const S = VS.st(); return S.r > r && S.cur && !S.cur.rev; }, r, { timeout: 30000 }); };
/* 一邊的〔中文〕：回傳問題清單 */
const look = (p, k, first) => p.evaluate(([k, first]) => { const h = document.getElementById('h' + k), o = [], b = h.querySelector('.vzh'), v = h.querySelector('.vq'), W = [...v.querySelectorAll('.vzw')], H = h.getBoundingClientRect(), on = () => h.classList.contains('zhon'), see = () => W.filter(w => w.querySelector('small').offsetWidth).length, ot = document.getElementById('h' + (1 - k)), was = ot.classList.contains('zhon'), r = b.getBoundingClientRect();
  if (on() !== !first) o.push(first ? '還沒 按 就 打開' : '下一次 沒有 自己 打開'); if (on()) b.click(); if (see()) o.push('收起來 還 看得到 中文'); if (r.height < 50 || r.width < 80 || parseFloat(getComputedStyle(b).fontSize) < 20) o.push('按鈕 太小 ' + r.width + 'x' + r.height); b.click(); if (see() !== W.length || !W.length) o.push('中文 沒有 全部 出來'); if (ot.classList.contains('zhon') !== was) o.push('另 一邊 也 變 了');
  W.forEach(w => { const a = w.querySelector('b').getBoundingClientRect(), z = w.querySelector('small'), q = z.getBoundingClientRect(); if (Math.abs(a.left + a.width / 2 - q.left - q.width / 2) > 3 || q.top < a.bottom - 6) o.push('不在 正下方 ' + w.textContent); if (parseFloat(getComputedStyle(z).fontSize) < 19.5) o.push('中文 太小'); if (q.left < H.left - 1 || q.right > H.right + 1) o.push('超出 ' + w.textContent); });
  const Q = v.getBoundingClientRect(); [...h.querySelectorAll('.vb')].forEach(x => { const q = x.getBoundingClientRect(); if (q.bottom > innerHeight + 1 || q.height < 44) o.push('選項 被 擠 出去 ' + Math.round(q.bottom) + ' 高 ' + Math.round(q.height)); if (q.top < Q.bottom - 1) o.push('題目 蓋到 選項'); if (x.querySelector('.vzw')) o.push('選項 有 中文'); });
  const L = W.map(w => w.getBoundingClientRect()); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (L[i].left < L[j].right - 2 && L[i].right > L[j].left + 2 && L[i].top < L[j].bottom - 2 && L[i].bottom > L[j].top + 2) o.push('字 疊在 一起 ' + W[i].textContent + W[j].textContent); return o.slice(0, 4); }, [k, first]);
(async () => { const br = await chromium.launch();
  { const p = await br.newPage(), pe = []; p.on('pageerror', e => pe.push(e.message)); await p.route(/firebase|script\.google/, r => r.abort()); await p.goto('file://' + path.join(ROOT, 'vs', 'index.html'));
    const src = fs.readdirSync(path.join(__dirname, 't')).filter(f => /\.js$/.test(f) && !/^\d_(ph|hw|dg)/.test(f)).map(f => [f, fs.readFileSync(path.join(__dirname, 't', f), 'utf8')]);
    const r = await p.evaluate(src => { const T = {}; window.VST = d => { T[d.k + '_' + d.g] = d; }; src.forEach(x => { try { (0, eval)(x[1]); } catch (e) { } }); [3, 4].forEach(g => { T['base_' + g] = { qs: VSBANK[g].map(q => ({ t: q.q, o: q.o, ag: q.ag, gl: q.gl })) }; }); let en = 0, has = 0; const bad = [];
      for (const k in T) for (const q of T[k].qs) { const x = document.createElement('div'); x.innerHTML = (q.ot || q.o)[0]; if (/[\u4e00-\u9fff]/.test(x.textContent)) continue; const d = document.createElement('div'); d.innerHTML = String(q.t).replace('___', '<u>&nbsp;</u>'); const e = d.cloneNode(true); e.querySelectorAll('svg,small,.vask,.vlsn').forEach(z => z.remove()); if ((e.textContent.match(/[A-Za-z][A-Za-z’']+|\b[IaA]\b/g) || []).length < 2) continue; en++; const wrong = /哪一個 字 錯/.test(d.textContent), y = VSZH.mark(d, q); if (wrong && y) bad.push(k + ' 找錯字 的 題目 不可以 有 按鈕'); if (!y) continue; has++;
        d.querySelectorAll('.vzw').forEach(c => { const w = c.querySelector('b').textContent, z = c.querySelector('small').textContent.trim(); if (!z && !/^(to|the|with)$/i.test(w)) bad.push(k + '「' + w + '」下面 空白'); if (/[A-Za-z]/.test(z) && !/^[A-Z]/.test(z)) bad.push(k + '「' + w + '」下面 是 英文 ' + z); }); const left = d.cloneNode(true); left.querySelectorAll('.vzw,svg,small,.vask,.vlsn,.vdl b').forEach(z => z.remove()); const m = left.textContent.replace(/(^|\s)[AB](?=\s|$)/g, ' ').match(/[A-Za-z]{2,}/); if (m) bad.push(k + ' 有 字 沒有 中文 ' + m[0]); }
      return { en, has, bad }; }, src);
    ok(r.has / r.en > .92, '有 按鈕 的 題目 太少 ' + r.has + '/' + r.en); r.bad.slice(0, 12).forEach(b => ok(0, b)); n += r.has; ok(!pe.length, 'JS 錯 ' + pe[0]); await p.close(); }
  const JOB = []; for (const vp of [[1024, 768], [768, 1024], [1920, 1080]]) for (const t of [[3, ''], [4, 'xg4f-f25_l'], [4, 'r2v']]) JOB.push([vp, t]);
  const run = async ([vp, t]) => { const tag = vp.join('×') + ' ' + t.join('/'); const { p, ctx } = await open(br, vp, t[0], t[1]); let seen = 0; const rec = {};
    try { for (let i = 0; i < 16 && seen < 2; i++) { await ready(p); const z = await p.evaluate(() => [0, 1].filter(k => document.querySelector('#h' + k + ' .vzh')));
        for (const k of z) { const o = await look(p, k, !rec[k]); ok(!o.length, tag + ' 第 ' + (i + 1) + ' 題：' + o); rec[k] = 1; seen++; }
        await ans(p, 0, false); await ans(p, 1, false); await p.waitForFunction(() => VS.st().cur.rev, null, { timeout: 10000 }); await next(p); }
      ok(seen, tag + ' 沒有 出現〔中文〕'); } catch (e) { ok(0, tag + ' ' + String(e.message).split('\n')[0]); } ok(!p._err.length, tag + ' JS 錯 ' + p._err[0]); await ctx.close(); };
  let j = 0; await Promise.all([0, 1, 2].map(async () => { while (j < JOB.length) await run(JOB[j++]); }));
  await br.close(); E.slice(0, 30).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
