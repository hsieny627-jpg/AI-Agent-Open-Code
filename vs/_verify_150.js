/* vs/_verify_150.js — 2026-12-25 第一百五十次（老師 03:10 第 1、5 點；只印失敗＋一行總結；約 2 分鐘）
 * A 全部主題的題目：題目裡有英文 ➜ 每一個英文字下面都有中文（只有 to、the、does 可以空）、選項不放中文。自然發音的主題只考聲音 ＝ 不放。
 * B 三種螢幕 ✕ 3 個主題：真的答錯 ➜ 答錯頁：「你選的」小、暗、紅色 ✖；「正確答案」整塊亮黃、比較大 ➜ 等到 🔁 類似題：沒有按鈕、中文一直都在、在正下方、不超出、不蓋到選項。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'); const ROOT = path.join(__dirname, '..'), E = []; let n = 0; const ok = (c, m) => { n++; if (!c) E.push(m); };
const INIT = (o) => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__VSREC = []; window.__NOENDLOCK = 1;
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
/* 答錯頁：你選的 vs 正確答案，一秒分得出來 */
const wrong = (p, k) => p.evaluate(k => { const h = document.getElementById('h' + k), o = [], me = h.querySelector('.vme'), y = h.querySelector('.vrgt'), H = h.getBoundingClientRect(); if (!y) return ['沒有 正確答案 那一塊']; if (!me) return ['沒有 你選的'];
  const cy = getComputedStyle(y).backgroundColor, cm = getComputedStyle(me).backgroundColor, tag = me.querySelector('span'), w = y.querySelector('.vgl .w b') || y.querySelector('.vgl .w'), s = me.querySelector('s'), fy = parseFloat(getComputedStyle(w).fontSize), fm = parseFloat(getComputedStyle(s).fontSize), A = me.getBoundingClientRect(), B = y.getBoundingClientRect();
  if (cy !== 'rgb(255, 225, 58)') o.push('正確答案 不是 亮黃 ' + cy); if (!/rgba?\(24, 18, 60/.test(cm)) o.push('你選的 不是 暗色 ' + cm); if (getComputedStyle(tag).backgroundColor !== 'rgb(229, 33, 63)' || !/✖/.test(tag.textContent)) o.push('你選的 沒有 紅色 ✖');
  if (!/✔/.test(y.textContent)) o.push('正確答案 沒有 ✔'); if (fy < fm * 1.15) o.push('正確答案 沒有 比較大 ' + fy + ' vs ' + fm); if (B.height * B.width < A.height * A.width * 1.5) o.push('正確答案 那一塊 不夠大'); if (B.top < A.bottom - 1) o.push('兩塊 疊在 一起');
  [A, B].forEach(r => { if (r.left < H.left - 1 || r.right > H.right + 1 || r.bottom > innerHeight + 1) o.push('超出 ' + Math.round(r.left) + '～' + Math.round(r.right)); });
  if (h.querySelectorAll('.vrgt .vaz').length && !h.querySelector('.vrgt .vaz').offsetHeight) o.push('整句 中文 看不到'); return o; }, k);
/* 類似題：回傳問題清單 */
const look = (p, k) => p.evaluate(k => { const h = document.getElementById('h' + k), o = [], v = h.querySelector('.vq'), W = [...h.querySelectorAll('.vzw')], H = h.getBoundingClientRect();
  if (h.querySelector('.vzh,.vrcr')) o.push('還有 按鈕'); const T = v.cloneNode(true); T.querySelectorAll('svg,small,.vask,.vlsn').forEach(z => z.remove()); const en = /[A-Za-z]{2,}/.test(T.textContent); if (!en) return ['no'].concat(o); if (!h.classList.contains('zhon') || !W.length) o.push('沒有 中文');
  W.forEach(w => { const a = w.querySelector('b').getBoundingClientRect(), z = w.querySelector('small'), q = z.getBoundingClientRect(); if (!z.offsetHeight) o.push('看不到 ' + w.textContent); if (!z.textContent.trim()) return; if (Math.abs(a.left + a.width / 2 - q.left - q.width / 2) > 3 || q.top < a.bottom - 6) o.push('不在 正下方 ' + w.textContent); if (parseFloat(getComputedStyle(z).fontSize) < 17.5) o.push('中文 太小 ' + getComputedStyle(z).fontSize); if (q.left < H.left - 1 || q.right > H.right + 1) o.push('超出 ' + w.textContent); });
  const Q = v.getBoundingClientRect(); [...h.querySelectorAll('.vb')].forEach(x => { const q = x.getBoundingClientRect(); if (q.bottom > innerHeight + 1 || q.height < 44) o.push('選項 被 擠 出去 ' + Math.round(q.bottom) + ' 高 ' + Math.round(q.height)); if (q.top < Q.bottom - 1) o.push('題目 蓋到 選項'); if (x.querySelector('.vzw')) o.push('選項 有 中文'); });
  const L = W.map(w => w.getBoundingClientRect()); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (L[i].left < L[j].right - 2 && L[i].right > L[j].left + 2 && L[i].top < L[j].bottom - 2 && L[i].bottom > L[j].top + 2) o.push('字 疊在 一起 ' + W[i].textContent + W[j].textContent); return o.slice(0, 4); }, k);
(async () => { const br = await chromium.launch();
  { const p = await br.newPage(), pe = []; p.on('pageerror', e => pe.push(e.message)); await p.route(/firebase|script\.google/, r => r.abort()); await p.goto('file://' + path.join(ROOT, 'vs', 'index.html'));
    const src = fs.readdirSync(path.join(__dirname, 't')).filter(f => /\.js$/.test(f) && !/^\d_(ph|hw|dg)/.test(f)).map(f => [f, fs.readFileSync(path.join(__dirname, 't', f), 'utf8')]);
    const r = await p.evaluate(src => { const T = {}; window.VST = d => { T[d.k + '_' + d.g] = d; }; src.forEach(x => { try { (0, eval)(x[1]); } catch (e) { } }); [3, 4].forEach(g => { T['base_' + g] = { qs: VSBANK[g].map(q => ({ t: q.q.replace('___', '<u>&nbsp;</u>'), o: q.o, ag: q.ag, gl: q.gl })) }; }); let en = 0, has = 0; const bad = [];
      for (const k in T) for (const q of T[k].qs) { if (q.dg || q.hw || /^say/.test(k)) continue;   /* 口說題在 say.html，題目是圖的名字，不是英文句子 */ const d = document.createElement('div'); d.innerHTML = String(q.t || ''); const e = d.cloneNode(true); e.querySelectorAll('svg,small,.vask,.vlsn').forEach(z => z.remove()); if (!(e.textContent.replace(/\b[AB]\b/g, ' ').match(/[A-Za-z][A-Za-z’']+|\b[Ia]\b/g) || []).length) continue; en++; const y = VSZH.mark(d, q); if (!y) { bad.push(k + ' 沒有 中文：' + VSZH.miss + '　' + e.textContent.trim().slice(0, 40)); continue; } has++;
        d.querySelectorAll('.vzw').forEach(c => { const w = c.querySelector('b').textContent, z = c.querySelector('small').textContent.replace(/\u00a0/g, '').trim(); if (!z && !/^(to|the|does)$/i.test(w.trim())) bad.push(k + '「' + w + '」下面 空白'); if (/[A-Za-z]/.test(z) && !/^[A-Z]/.test(z)) bad.push(k + '「' + w + '」下面 是 英文 ' + z); }); const left = d.cloneNode(true); left.querySelectorAll('.vzw,svg,small,.vask,.vlsn,.vdl b').forEach(z => z.remove()); const m = left.textContent.replace(/(^|\s)[AB](?=\s|$)/g, ' ').match(/[A-Za-z]{2,}/); if (m) bad.push(k + ' 有 字 沒有 中文 ' + m[0]); }
      return { en, has, bad }; }, src);
    ok(r.en > 1900, '題目 太少 ' + r.en); ok(r.has === r.en, '不是 每一題 都 有 中文 ' + r.has + '/' + r.en); r.bad.slice(0, 12).forEach(b => ok(0, b)); n += r.has; ok(!pe.length, 'JS 錯 ' + pe[0]); await p.close(); }
  const JOB = []; for (const vp of [[1024, 768], [768, 1024], [1920, 1080]]) for (const t of [[3, ''], [4, 'xg4f-f25_l'], [4, 'r2v']]) JOB.push([vp, t]);
  const run = async ([vp, t]) => { const tag = vp.join('×') + ' ' + t.join('/'); const { p, ctx } = await open(br, vp, t[0], t[1]); let seen = 0, wr = 0;
    try { for (let i = 0; i < 16 && seen < 3; i++) { await ready(p); const z = await p.evaluate(() => [0, 1].filter(k => { const c = VS.st().cur.q[k]; return c.rc || c.rd; }));
        for (const k of z) { const o = await look(p, k); if (o[0] === 'no') { ok(o.length === 1, tag + ' ' + o); continue; } ok(!o.length, tag + ' 第 ' + (i + 1) + ' 題：' + o); seen++; }
        await ans(p, 0, false); await ans(p, 1, false); await p.waitForFunction(() => VS.st().cur.rev, null, { timeout: 10000 }); await p.waitForTimeout(60); for (const k of [0, 1]) { const o = await wrong(p, k); ok(!o.length, tag + ' 第 ' + (i + 1) + ' 題 答錯頁：' + o); wr++; } await next(p); }
      ok(seen, tag + ' 沒有 出現 類似題'); ok(wr, tag + ' 沒有 量到 答錯頁'); } catch (e) { ok(0, tag + ' ' + String(e.message).split('\n')[0]); } ok(!p._err.length, tag + ' JS 錯 ' + p._err[0]); await ctx.close(); };
  let j = 0; await Promise.all([0, 1, 2].map(async () => { while (j < JOB.length) await run(JOB[j++]); }));
  await br.close(); E.slice(0, 30).forEach(e => console.log('✖ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + n + ' 項 ' + E.length + ' 失敗'); process.exit(E.length ? 1 : 0); })();
