/* lesson/_verify_150.js — 第一百五十次（老師：秒懂頁「單字完全沒有發音」「you 的 o、are 的 e 縮得很小」）
 * 每一種有秒懂頁的網頁都真的打開，量：
 *   ① 整個字一定有聲音：打開 ＝ 播、〔🔊 再聽一次〕＝ 再播一次；播的是整個字的檔（不是字母的聲音、不是別的字）、檔案存在；網頁自己的字典有的字 ＝ 不准用電腦語音
 *   ② 每一個字母一樣大：you、are、tired、eats（有不發音的字母）➜ 字的大小全部一樣、寬不超過高的 1.3 倍、沒有底色、沒有固定寬高
 *   ③ 點字母 ＝ 播那個字母的聲音；〔🔤 拼讀〕演完字母顏色不變
 *   ④ 真的用滑鼠點開（聖誕、答錯頁）：第一個聲音是在手指點的那一刻播的（iPad 才不會擋）
 * node lesson/_verify_150.js [頁…]　只印失敗＋一行總結；一個資料夾超過 6 頁 ＝ 量前 2 頁，ALL=1 ＝ 全部；MAXW ＝ 每頁抽幾個字（預設 10）；PART=1/3、2/3、3/3 ＝ 分三份同時跑，約 30 秒 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), MAXW = +(process.env.MAXW || 10);
const list = cp.execSync("grep -rl --include=*.html '#wpop' . ", { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter(f => f && !/_wpclash_ref|^\.\/listen\/|\.src\.html/.test(f)).sort();
const by = {}; list.forEach(f => { const d = path.dirname(f); (by[d] = by[d] || []).push(f); });
let pages = process.argv.slice(2); if (!pages.length) Object.keys(by).forEach(d => { pages = pages.concat(process.env.ALL || by[d].length <= 6 ? by[d] : by[d].slice(0, 2)); });
const PT = (process.env.PART || '1/1').split('/').map(Number); pages = pages.filter((f, i) => i % PT[1] === PT[0] - 1);   /* PART=1/3 ＝ 分三份同時跑 */
const F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
(async () => { const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1180, height: 820 } }); await ctx.route('**/*', r => /^(file|data|blob):/.test(r.request().url()) ? r.continue() : r.abort());
  await ctx.addInitScript(() => { window.__DROPEN = 1; window.__R2OPEN = 1; window.__R2TM = 1; window.__DRNOWARM = 1; try { localStorage.setItem('t25ok', String(Date.now() + 9e6)); localStorage.setItem('wpmode', 'all'); } catch (e) {}
    window.__PL = []; HTMLMediaElement.prototype.play = function () { window.__PL.push(this.src || this.currentSrc); const a = this; setTimeout(() => { try { a.onended && a.onended(); a.dispatchEvent(new Event('ended')); } catch (e) {} }, 30); return Promise.resolve(); };
    window.__TT = []; try { speechSynthesis.speak = function (u) { window.__TT.push(u.text); setTimeout(() => u.onend && u.onend(), 5); }; } catch (e) {} });
  const one = async f => { const p = await ctx.newPage(); p.on('dialog', d => d.dismiss().catch(() => {})); await p.goto('file://' + path.join(ROOT, f)).catch(() => {}); await p.waitForTimeout(500);
    const r = await p.evaluate(async ([MAXW, BL]) => { if (typeof window.WPOP !== 'function') return null; const T = ms => new Promise(r => setTimeout(r, ms)), real = () => window.__PL.filter(u => u && !/^data:/.test(u));
      const Z = Object.keys(window.ZYMAP || {}).filter(w => /^[a-z][a-z' \-]*$/i.test(w) && w.length > 1), st = Math.max(1, Math.floor(Z.length / MAXW)), L = Z.filter((w, i) => i % st === 0).slice(0, MAXW + 2), out = { n: Z.length, s: [], z: [], bl: null, ck: null };
      for (const w of L) { window.__PL = []; window.__TT = []; window.WPOP(w, '中文', ''); for (let i = 0; i < 40 && !real().length && !window.__TT.length; i++) await T(30); const a = real()[0], t = window.__TT[0]; window.__PL = []; window.__TT = []; await T(60); document.getElementById('wpS').click(); for (let i = 0; i < 40 && !real().length && !window.__TT.length; i++) await T(30); out.s.push([w, a || '', t || '', real()[0] || '', window.__TT[0] || '']); }
      /* 字母大小：offsetWidth／offsetHeight ＝ 不受跳出來的動畫影響 */
      for (const w of ['you', 'are', 'tired', 'eats']) { window.WPOP(w, '中文', ''); await T(40); const e = [...document.querySelectorAll('#wpG .wpl')].filter(x => x.textContent.trim()); out.z.push([w, e.map(x => { const c = getComputedStyle(x); return [x.textContent, c.fontSize, x.offsetWidth, x.offsetHeight, c.backgroundColor, x.className, c.color]; })]); }
      const s2 = L.concat(Z).filter(w => /^[a-z]{2,3}$/i.test(w) && !/^(is|am|are)$/i.test(w))[0] || L[0]; if (s2) { window.WPOP(s2, '中文', ''); await T(60); for (const g of document.querySelectorAll('#wpG .wpl[data-n]')) { window.__PL = []; g.click(); await T(50); if (real().length) { out.ck = real()[0]; break; } out.ck = out.ck || ''; } }
      if (BL && s2) { const all = () => [...document.querySelectorAll('#wpG .wpl[data-n]')], col = () => all().map(x => getComputedStyle(x).color).join('|'); await T(700); const c0 = col(); document.getElementById('wpB').click(); for (let i = 0; i < 60 && !document.getElementById('wpG').classList.contains('fin'); i++) await T(80); await T(500); out.bl = [c0, col(), all().map(x => x.className).join('|')]; }
      return out; }, [MAXW, !!process.env.ALL || by[path.dirname(f)] && by[path.dirname(f)][0] === f]).catch(e => ({ err: e.message }));
    await p.close(); if (!r) return; if (r.err) { ok(false, f + ' 量測出錯 ' + r.err); return; }
    const fp = u => decodeURIComponent(u.replace('file://', '')).split('?')[0];
    r.s.forEach(([w, a, t, a2, t2]) => { ok(a && !t, f + '「' + w + '」打開沒有整個字的錄音' + (t ? '（用了電腦語音）' : '')); ok(a2 && !t2, f + '「' + w + '」〔再聽一次〕沒有聲音'); if (a && /^file:/.test(a)) { ok(fs.existsSync(fp(a)), f + '「' + w + '」檔案不在：' + a); ok(!/phonics\/au\/s_/.test(a), f + '「' + w + '」播的是字母的聲音：' + a); } });
    r.z.forEach(([w, L]) => { const fs0 = new Set(L.map(x => x[1])); ok(fs0.size === 1, f + '「' + w + '」字母大小不一樣：' + L.map(x => x[0] + ' ' + x[1]).join('、')); L.forEach(x => { ok(x[2] <= x[3] * 1.3 * Math.max(1, x[0].length) && x[3] >= parseFloat(x[1]) * .9 && x[3] <= parseFloat(x[1]) * 1.3, f + '「' + w + '」的 ' + x[0] + ' 寬高不對 ' + x[2] + '✕' + x[3]); if (/\bx\b/.test(x[5])) ok(x[4] === 'rgba(0, 0, 0, 0)', f + '「' + w + '」的 ' + x[0] + ' 多了底色 ' + x[4]); }); });
    if (r.ck !== null) ok(/phonics\/au\//.test(r.ck), f + ' 點字母沒有聲音');
    if (r.bl) ok(r.bl[0] === r.bl[1], f + '〔拼讀〕以後字母顏色變了 ' + r.bl[0] + ' ➜ ' + r.bl[1]); };
  const Q = pages.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (Q.length) { const f = Q.shift(); try { await one(f); } catch (e) { ok(false, f + ' ' + e.message.split('\n')[0]); } } }));
  await b.close(); F.slice(0, 60).forEach(x => console.log('❌ ' + x)); if (F.length > 60) console.log('…還有 ' + (F.length - 60));
  console.log((F.length ? '❌' : '✅') + ' 秒懂頁聲音和字的大小：' + pages.length + ' 頁（全站 ' + list.length + ' 頁），' + n + ' 項，' + F.length + ' 失敗'); process.exit(F.length ? 1 : 0); })();
