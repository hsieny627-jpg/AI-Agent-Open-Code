/* phonics/_verify_128.js — 第一百二十八次 量測（只 印 失敗＋一行 總結）。node phonics/_verify_128.js
 * o 🆚 u「嘴巴 比 一比」（_mouth_ou.js）：三種 螢幕 ✕ sounds.html／map.html／games.html
 *   🔤 字母 的 聲音 🔵 進階 o↔u 答錯 ➜ 出現；兩張 臉 不 重疊、不 超出；✖ 你 選 的／✔ 這 題 在 對 的 那 一張；o 的 嘴巴 比 u 大；o、u 各 唸 2 次；
 *   例字 4 個 都 有 音檔、點 了 會 唸；點 臉 會 唸；〔⏭ 我 懂了〕馬上 關、唸完 ＝〔▶ 繼續〕；按鈕 ≧ 56px、字 ≧ 20px；沒有 任何 嘴型 句子（老師 第七十七／七十八次）；
 *   🟢 基礎 不 出現、別 的 字母（b／p）不 出現、異同 題 不 出現；拼音 地圖 遊戲 hot↔hut 出現、bat↔bet 不 出現；games.html hot↔hut 出現、bat↔bit 不 出現；
 *   第一次 玩 進階（Mm～Zz、Aa～Zz）按〔開始〕先 演 一次、第二次 不 演、〔o 🆚 u 比 一比〕按鈕 可以 再 看；Aa～Ll 沒有；⚡ 現場任務 不 自動 演。
 * 不 連 真的 成績 伺服器／Firebase。*/
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
function serve() { return new Promise(r => { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
  const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
/* 模組 本身：沒有 嘴型 句子 */
{ const src = fs.readFileSync(path.join(__dirname, '_mouth_ou.js'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); ok(!/[嘴舌唇]|下巴|張開|微開/.test(src), '_mouth_ou.js 畫面 上 有 嘴型 的 字'); ok(!/👄/.test(src), '_mouth_ou.js 有 👄'); }
for (const pg of ['map.html', 'map2.html', 'map3.html', 'sounds.html', 'sounds2.html', 'games.html']) ok(fs.readFileSync(path.join(__dirname, pg), 'utf8').indexOf('window.MOU=') > 0, pg + ' 沒有 放進 _mouth_ou.js');
/* 在 網頁 裡 等 比 一比 出現、量、按 掉。opt：{you, ans, intro, early} */
const CHK = async opt => { const sl = ms => new Promise(r => setTimeout(r, ms)); let f = null; for (let w = 0; w < 200 && !(f = document.getElementById('mou128')); w++) await sl(40);
  if (!f) return { none: 1 }; const say0 = window.__PHSAY.length, o = { has: 1 }, R = e => e.getBoundingClientRect(), inV = r => r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1;
  const go = f.querySelector('#mouGo'); o.goTxt0 = go.textContent;
  if (opt.early) { go.click(); await sl(80); o.gone = !document.getElementById('mou128'); return o; }
  for (let w = 0; w < 400 && !go.dataset.done; w++) await sl(40); o.done = !!go.dataset.done; o.goTxt = go.textContent; o.say = window.__PHSAY.slice(say0);
  const fo = R(f.querySelector('[data-mou="o"]')), fu = R(f.querySelector('[data-mou="u"]')), co = R(f.querySelector('[data-mc="o"]')), cu = R(f.querySelector('[data-mc="u"]')), gr = R(go);
  o.faces = fo.width >= 120 && fu.width >= 120 && inV(fo) && inV(fu) && (fo.right <= fu.left || fu.right <= fo.left); o.cards = inV(co) && inV(cu) && (co.right <= cu.left + 1); o.goIn = inV(gr) && gr.height >= 56 && gr.top >= Math.max(co.bottom, cu.bottom) - 1;
  o.ho = +f.querySelector('[data-mou="o"]').dataset.h; o.hu = +f.querySelector('[data-mou="u"]').dataset.h;
  const tg = k => { const t = f.querySelector('[data-mc="' + k + '"] .mou-tag'); return t ? (t.classList.contains('no') ? 'no' : 'ok') : ''; }; o.tag = tg('o') + '/' + tg('u');
  o.tile = [...f.querySelectorAll('.mou-l > span')].every(s => s.textContent.trim().length > 0 && inV(R(s)));
  const ws = [...f.querySelectorAll('.mou-w')]; o.words = ws.map(b => b.dataset.mw).join(' '); o.wIn = ws.every(b => inV(R(b)) && R(b).height >= 56);
  o.wLap = ws.some((a, i) => ws.some((b, j) => j > i && !(R(a).right <= R(b).left + 1 || R(b).right <= R(a).left + 1 || R(a).bottom <= R(b).top + 1 || R(b).bottom <= R(a).top + 1)));
  o.fs = Math.min(...[...f.querySelectorAll('.mou-h,.mou-h i,.mou-tag,.mou-w small,.mou-en,.mou-go,.mou-l > b')].map(e => parseFloat(getComputedStyle(e).fontSize)));
  o.txt = f.textContent; o.ws = [];
  for (const b of ws) { const k = window.__PHSAY.length; b.click(); await sl(150); o.ws.push(window.__PHSAY.slice(k).join(',')); }
  { const k = window.__PHSAY.length; f.querySelector('[data-mou="u"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); await sl(450); o.face = window.__PHSAY.slice(k).join(','); }
  go.click(); await sl(80); o.gone = !document.getElementById('mou128'); return o; };
function judge(tg, r, you, ans, intro) { if (!r || r.none) { ok(0, tg + ' 沒有 出現 比 一比'); return; }
  ok(r.done && (intro ? /開始/ : /繼續/).test(r.goTxt), tg + ' 唸完 按鈕 沒 變 ' + r.goTxt); ok(/我 懂了/.test(r.goTxt0), tg + ' 一 開始 沒有〔⏭ 我 懂了〕' + r.goTxt0);
  ok(r.faces, tg + ' 兩張 臉 重疊／超出'); ok(r.cards, tg + ' 兩張 卡 重疊／超出'); ok(r.goIn, tg + '〔我 懂了〕看不到／太 小／蓋到 卡'); ok(r.ho > r.hu * 2, tg + ' o 的 嘴巴 沒有 比 u 大 ' + r.ho + ' ' + r.hu);
  ok(r.tag === (intro ? '/' : (you === 'o' ? 'no/ok' : 'ok/no')), tg + ' ✖／✔ 標 錯 ' + r.tag); ok(r.tile, tg + ' 字母 旁邊 沒有 注音 方塊');
  ok(r.words === 'hot box hut bus', tg + ' 例字 ' + r.words); ok(r.wIn && !r.wLap, tg + ' 例字 按鈕 超出／重疊／太 小'); ok(r.fs >= 20, tg + ' 字 太 小 ' + r.fs);
  const c = k => r.say.filter(s => s === k).length; ok(c('s_aa') === 2 && c('s_uh') === 2 && r.say.join().indexOf('s_aa,s_uh,s_aa,s_uh') >= 0, tg + ' 沒有 o ➜ u 各 唸 2 次 ' + r.say.join(','));
  r.ws.forEach((s, i) => { ok(!!s && fs.existsSync(path.join(__dirname, 'au', s + '.mp3')), tg + ' 例字 第 ' + (i + 1) + ' 個 點 了 沒 聲音／沒有 檔 ' + s); });
  ok(r.face === 's_uh', tg + ' 點 臉 沒有 唸 ' + r.face); ok(!/[嘴舌唇]|下巴|張/.test(r.txt), tg + ' 畫面 上 有 嘴型 的 字'); ok(r.gone, tg + ' 按 了 沒有 關'); }
async function run(br, vp) { const tag = vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
  await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { E.push('想 連 真的：' + r.request().url().slice(0, 60)); r.abort(); });
  await ctx.addInitScript(() => { window.__PHSAY = []; window.__PHNOLOGIN = 1; window.__PHREC = []; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 15); return Promise.resolve(); };
    Object.defineProperty(window, 'SCORE_URL', { get: () => '', set: () => {}, configurable: true }); });
  const errs = [], pg = async u => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + '：' + e.message)); await p.goto(HTTP + '/phonics/' + u); await p.waitForTimeout(500); return p; };
  /* ── 🔤 字母 的 聲音（sounds.html）── */
  { const p = await pg('sounds.html');
    const az = async (lv, info, opt) => { const pr = p.evaluate(([lv, info]) => { window.__pk2G('mvow'); const Z = window.PHAZ; Z.G().azS = { l: lv }; if (info.t === 'i') { info.wd = Z.ABC.W.find(w => w.L === info.L); info.au = info.wd.au; }
        if (info.t === 's') { const W = Z.ABC.W; info.p = { a: W.find(w => w.L === 'o'), b: W.find(w => w.L === 'u') }; } window.__azP = Z.noPage(info).then(() => { window.__azD = 1; }); window.__azD = 0; }, [lv, info]); await pr;
      const r = await p.evaluate(CHK, opt || {}); if (r.none) { await p.evaluate(async () => { const go = document.getElementById('fbGo'); for (let w = 0; w < 300 && !/繼續/.test(go.textContent); w++) await new Promise(r => setTimeout(r, 40)); go.click(); }); }
      await p.waitForTimeout(150); r.resolved = await p.evaluate(() => window.__azD === 1 && document.getElementById('fb').hidden); return r; };
    let r = await az('a', { az: 1, t: 'p', L: 'o', yl: 'u', yours: 'U' }); judge(tag + ' A～Z 進階 聽 o 選 u', r, 'u', 'o'); ok(r.resolved, tag + ' A～Z 進階 聽 o 選 u：按 了 沒有 回到 遊戲');
    r = await az('a', { az: 1, t: 'i', L: 'u', yl: 'o', yours: 'O' }); judge(tag + ' A～Z 進階 字首音 up 選 o', r, 'o', 'u'); ok(r.resolved, tag + ' 字首音：按 了 沒有 回到 遊戲');
    r = await az('a', { az: 1, t: 'p', L: 'o', yl: 'u', yours: 'U' }, { early: 1 }); ok(r.has && r.gone && r.resolved, tag + ' 一 出現 就 按〔⏭ 我 懂了〕沒有 馬上 下一題 ' + JSON.stringify(r));
    r = await az('b', { az: 1, t: 'p', L: 'o', yl: 'u', yours: 'U' }); ok(r.none && r.resolved, tag + ' 🟢 基礎 不該 出現 比 一比');
    r = await az('a', { az: 1, t: 'p', L: 'b', yl: 'p', yours: 'P' }); ok(r.none && r.resolved, tag + ' b／p 不該 出現 比 一比');
    r = await az('a', { az: 1, t: 'p', L: 'o', yl: 'a', yours: 'A' }); ok(r.none && r.resolved, tag + ' o／a 不該 出現 比 一比');
    r = await az('a', { az: 1, t: 'p', L: 'o', yl: null, yours: null }); ok(r.none && r.resolved, tag + ' 時間 到（沒 選）不該 出現 比 一比');
    r = await az('a', { az: 1, t: 's', L: 'o', yours: '⭕ 一樣' }); ok(r.none && r.resolved, tag + ' 異同 題 不該 出現 比 一比');
    /* 第一次 玩 進階：先 演 一次 */
    const intro = async (k, pre) => { await p.evaluate(([k, pre]) => { if (pre.clear) localStorage.removeItem(window.MOU.KEY); window.SCLIVE = pre.live ? 1 : 0; window.PHAZ.start(k); }, [k, pre]); await p.waitForTimeout(250);
      const st = await p.evaluate(() => { const b = document.getElementById('mouAgain'), g = document.getElementById('gGo'), R = e => e.getBoundingClientRect(); return { again: !!b, h: b ? R(b).height : 0, fs: b ? parseFloat(getComputedStyle(b).fontSize) : 0, inV: b ? R(b).top >= 0 && R(b).bottom <= innerHeight && (R(b).bottom <= R(g).top + 1 || R(b).right + 4 <= R(g).left) && R(g).bottom <= innerHeight + 1 /* 上下 排 或 左右 排（中間 要 有 空隙）*/ : true }; });
      return st; };
    let st = await intro('azp2a', { clear: 1 }); ok(st.again && st.h >= 56 && st.fs >= 20 && st.inV, tag + ' 進階 Mm～Zz 開場 頁 沒有〔o 🆚 u 比 一比〕／太 小／超出 ' + JSON.stringify(st));
    await p.click('#gGo'); r = await p.evaluate(CHK, {}); judge(tag + ' 第一次 玩 進階 先 演', r, null, null, 1);
    ok(await p.evaluate(async () => { for (let w = 0; w < 200; w++) { const G = window.PHAZ.G(); if (G && G.azS && G.azS.l === 'a') return true; await new Promise(r => setTimeout(r, 50)); } return false; }), tag + ' 演完 按〔開始〕遊戲 沒有 開始');
    ok(await p.evaluate(() => window.MOU.seen()), tag + ' 看 過 沒有 記 下來'); await p.evaluate(() => document.getElementById('gx').click()); await p.waitForTimeout(200);
    st = await intro('azi3a', {}); ok(st.again, tag + ' 進階 Aa～Zz 開場 頁 沒有〔o 🆚 u 比 一比〕'); await p.click('#gGo'); await p.waitForTimeout(700); ok(!(await p.$('#mou128')), tag + ' 第二次 不該 自動 演');
    await p.evaluate(() => document.getElementById('gx').click()); await p.waitForTimeout(200);
    st = await intro('azp3a', {}); await p.click('#mouAgain'); r = await p.evaluate(CHK, { early: 1 }); ok(r.has && r.gone, tag + '〔o 🆚 u 比 一比〕按 了 沒有 演'); ok(!!(await p.$('#gGo')), tag + ' 再 看 完 開場 頁 不見 了'); await p.evaluate(() => document.getElementById('gx').click()); await p.waitForTimeout(200);
    st = await intro('azp1a', { clear: 1 }); ok(!st.again, tag + ' Aa～Ll（沒有 o、u）不該 有 按鈕'); await p.click('#gGo'); await p.waitForTimeout(700); ok(!(await p.$('#mou128')), tag + ' Aa～Ll 不該 演'); await p.evaluate(() => document.getElementById('gx').click()); await p.waitForTimeout(200);
    st = await intro('azp2b', { clear: 1 }); ok(!st.again, tag + ' 🟢 基礎 不該 有 按鈕'); await p.click('#gGo'); await p.waitForTimeout(700); ok(!(await p.$('#mou128')), tag + ' 🟢 基礎 不該 演'); await p.evaluate(() => document.getElementById('gx').click()); await p.waitForTimeout(200);
    st = await intro('azp2a', { clear: 1, live: 1 }); await p.click('#gGo'); await p.waitForTimeout(700); ok(!(await p.$('#mou128')), tag + ' ⚡ 現場任務 不該 自動 演'); await p.evaluate(() => { window.SCLIVE = 0; document.getElementById('gx').click(); });
    await p.close(); }
  /* ── 拼音 地圖 遊戲（map.html；44 音、map2、map3 同 一份 程式）── */
  { const p = await pg('map.html');
    const mp = async (w, yours, opt) => { const miss = await p.evaluate(([w, yours]) => { const x = window.__pk2Q(w); if (!x) return 1; window.__pk2G('mvow'); window.__mpD = 0; window.__phNo({ x, w: x.w, au: x.c, idx: 0, yours }).then(() => { window.__mpD = 1; }); return 0; }, [w, yours]); if (miss) return { miss: 1 };
      const r = await p.evaluate(CHK, opt || {}); if (r.none) await p.evaluate(async () => { const go = document.getElementById('fbGo'); for (let w = 0; w < 400 && (go.disabled || !/繼續/.test(go.textContent)); w++) await new Promise(r => setTimeout(r, 40)); go.click(); });
      await p.waitForTimeout(150); r.resolved = await p.evaluate(() => window.__mpD === 1); return r; };
    let r = await mp('hot', 'u'); if (r.miss) ok(0, tag + ' map 找不到 hot'); else { judge(tag + ' 拼音 地圖 hot 選 u', r, 'u', 'o'); ok(r.resolved, tag + ' 拼音 地圖：按 了 沒有 回到 遊戲'); }
    r = await mp('cup', 'o'); if (r.miss) ok(0, tag + ' map 找不到 cup'); else { judge(tag + ' 拼音 地圖 cup 選 o', r, 'o', 'u'); ok(r.resolved, tag + ' 拼音 地圖 cup：按 了 沒有 回到 遊戲'); }
    r = await mp('bat', 'e'); ok(r.none && r.resolved, tag + ' 拼音 地圖 bat 選 e 不該 出現');
    r = await mp('hot', 'a'); ok(r.none && r.resolved, tag + ' 拼音 地圖 hot 選 a 不該 出現');
    const k = await p.evaluate(() => { const f = window.PHAZ.pk2Mou; return [f({ y: [{ t: 'aa' }], o: [{ t: 'uh' }] }), f({ y: [{ t: 'uh' }], o: [{ t: 'aa' }] }), f({ y: [{ t: 'ae' }], o: [{ t: 'uh' }] }), f({ y: [{ t: 'aa' }, { t: 'b' }], o: [{ t: 'uh' }, { t: 'p' }] }), f({ y: [{ t: 'aa', cd: 1 }], o: [{ t: 'uh', cd: 1 }] })].map(x => x ? x.y + x.o : '-').join(' '); });
    ok(k === 'ou uo - - -', tag + ' pk2Mou ' + k); await p.close(); }
  /* ── 🎮 CVC 遊戲 場（games.html）── */
  { const p = await pg('games.html');
    const gm = async (w, y) => { await p.evaluate(([w, y]) => { window.__gmD = 0; window.__phNo({}, w, y, {}).then(() => { window.__gmD = 1; }); }, [w, y]);
      const r = await p.evaluate(CHK, {}); if (r.none) await p.evaluate(async () => { let t0 = Date.now(); while (Date.now() - t0 < 15000) { const gb = document.querySelector('.fb.no #fbGo'); if (gb && !gb.hidden && !/懂/.test(gb.textContent)) { gb.click(); break; } await new Promise(r => setTimeout(r, 60)); } });
      await p.waitForTimeout(200); r.resolved = await p.evaluate(() => window.__gmD === 1 && !document.querySelector('.fb.no')); return r; };
    let r = await gm('hot', 'hut'); judge(tag + ' games hot 選 hut', r, 'u', 'o'); ok(r.resolved, tag + ' games：按 了 沒有 回到 遊戲');
    r = await gm('bus', 'bos'); if (!r.none) { judge(tag + ' games bus 選 bos', r, 'o', 'u'); ok(r.resolved, tag + ' games bus：按 了 沒有 回到 遊戲'); }
    r = await gm('bat', 'bit'); ok(r.none && r.resolved, tag + ' games bat 選 bit 不該 出現');
    r = await gm('hot', 'pot'); ok(r.none && r.resolved, tag + ' games hot 選 pot 不該 出現'); await p.close(); }
  ok(!errs.length, tag + ' 程式 錯誤 ' + errs.join(' | ')); await ctx.close(); }
(async () => { const s = await serve(), br = await chromium.launch();
  for (const vp of [[1180, 820], [820, 1180], [1366, 1024]]) await run(br, vp);
  await br.close(); s.close(); E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 第一百二十八次 o 🆚 u 比 一比：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
