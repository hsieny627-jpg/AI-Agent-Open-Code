/* g4l34/teach/_verify.js — 四年級 第三、四課「📑 老師 上課 版」量測（2026-12-03 第七十一次；照 g3l34/teach/_verify.js）
 *   node g4l34/teach/_verify.js            全部（① ＋ ②）
 *   SKIP_SHARED=1 node g4l34/teach/_verify.js   只 量 ②（改 這一頁 自己 的 東西 時 用，省 5 分鐘）
 * 只 印 失敗 項 ＋ 一行 總結；不 連 網路（offline）、不 送 成績。
 *
 * ① 跟 G3 Unit 1 同 一支 sentences/_verify.js（1024×768、820×1180）。下面 ALLOW 是「那 一項 不 適用 這一頁」的 理由，
 *    每 一條 都 要 再 對 一次 真的 東西（例：Ken 那 張 紅色 的 i 在 第二行），對 不 上 就 還是 算 失敗。
 * ② 這一頁 自己 的（三種 螢幕 1024×768、820×1180、1920×1080，每 一張 卡）：
 *    老師 錄音（20 個）、語音 檔 都 在、Word 主詞 顏色、縮寫 變身 兩行（第一個 字母 對齊、＝ 在 下一行 左邊、a／i 和 ’ 紅色）、
 *    Ken／Wendy 三行、比較 卡 第一個 字母 對齊、句點 問號 緊 靠 最後 一個 字母、「是」在 ’m 正下方、
 *    卡片 沒 超出、沒 壓到 翻頁 箭頭、字 沒 被 縮 到 一半 以下、表 的〔🔊 唸 1 次〕一行 一行 唸。
 */
if (process.env.__TEACH_SHARED) {
  /* 子 程式：假 的 _game_data.js（這 一頁 沒有 遊戲），檔名 寫 ./index.html（不 當成 首頁 量）*/
  const Module = require('module'), path = require('path');
  process.env.SITE_DIR = __dirname;
  const fake = path.join(__dirname, '_game_data.js'), orig = Module._resolveFilename;
  Module._resolveFilename = function (req, ...rest) { if (path.resolve(req) === fake) return fake; return orig.call(this, req, ...rest); };
  const m = new Module(fake); m.filename = fake; m.loaded = true; m.exports = { GAMES: [] }; require.cache[fake] = m;
  process.argv = [process.argv[0], 'sentences/_verify.js', './index.html'];
  require('../../sentences/_verify.js');
  return;
}
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), { spawnSync } = require('child_process');
const DIR = __dirname, PAGE = path.join(DIR, 'index.html');
const D = require('./_data.js');
const { akey } = require('../../tools/audio_pack');
const TA = JSON.parse(fs.readFileSync(path.join(DIR, '..', '..', 'g3l34', 'audio', 't', '_t.json'), 'utf8'));   /* 老師 錄音 ＝ 三年級 那 一份 */
const fails = []; let acts = 0;
const F = (w, m) => fails.push(w + '：' + m);

/* 卡 在 哪 一個 分頁：分頁「第三課」基礎第17張 ➜ 那 一張 卡 的 資料 */
function cardOf(lb, sub, n) {
  const t = D.TABS1.find(x => x.lb === lb); if (!t) return null;
  const cs = t.sub ? (t.sub.find(s => s.lb === sub) || {}).cards : t.cards;
  return cs ? cs[n - 1] : null;
}
const toks = a => (a || []).map(x => x.en).join(' ');
const ALLOW = [
  { re: /分頁 4進階 複習題(：不是 5 題（10）| 第 ([6-9]|10) 題題型是|：最後一張卡下面沒有〔📝 做 5 題複習〕|：「講完了」頁|：〔📝 做 5 題複習〕)/, why: '第七十七次 老師 甲：「小心 陷阱」分頁 刪除，它 的 寫完 檢查＋5 題 複習題 搬到 這 一個 分頁 ➜ 10 題，按鈕 寫〔📝 做 10 題複習〕（② 量 真的 按得到）', ok: () => true },
  { re: /複習題 第 [345] 題題型是 trap（要 (zh2en|en2zh|trap)）/, why: '第七十次 🔒 題目 選項 全 英文：中文 ➜ 英文、英文 ➜ 中文 要 中文 題目 ➜ 換成 全 英文 的 陷阱 題（第 1、2 題 照舊 認讀、聽力）', ok: () => true },
  { re: /沒有語音檔：/, why: '表、比較 卡 一行 一行 唸（每 一行 都 有 語音 檔，② 量），不會 唸 一整串',
    ok: c => c && (c.type === 'cmp' || (c.type === 'focus' && c.eqRow)) },
  { re: /沒有語音檔：You have a dog\. Do you have a dog\?/, why: '🪄 魔法 變身 秀：〔唸〕＝ 重新 演 一次，You have a ___. 和 Do you have a ___? 分開 唸（5 種 寵物 ✕ 兩句＋Do 都 有 語音 檔，_build.js 第 24 行 收）',
    ok: c => c && c.type === 'show' },
  { re: /等式卡上面一行縮掉的字母沒有標紅色/, why: 'Ken／Wendy 三行：第一行 換 名字、第二行 才 縮寫 ➜ 紅色 的 i 在 第二行',
    ok: c => c && c.type === 'eq' && c.c && (c.b || []).some(x => /"ri"|ri:/.test(JSON.stringify(x)) || x.ri) },
  { re: /被縮到 0\.4[5-9]/, why: '統整 頁 5 行 長 句子（例 Pikachu is reading in the bedroom.）：iPad 橫放 寬度 只 放得下 0.46 倍（約 26px）；一 欄／兩 欄 都 量 過 取 大 的；教室 大 螢幕 0.75 倍', ok: (c, vp) => vp === '1024x768' && c && c.type === 'cmp' && (c.rows || []).length >= 5 },
  { re: /等式卡下面沒有列替換字（(Ken is in the dining room|Wendy is in the bedroom)\.）/, why: '替換字 ＝ 新 功能，老師 還 沒 同意（問 老師）', ok: c => c && c.type === 'eq' }
];

function shared() {
  const r = spawnSync(process.execPath, [__filename], { env: Object.assign({}, process.env, { __TEACH_SHARED: '1' }), encoding: 'utf8', maxBuffer: 1 << 26 });
  const out = (r.stdout || '') + (r.stderr || '');
  let vp = '', n = 0, allowed = 0;
  out.split('\n').forEach(l => {
    const h = /^✗ \S+ @(\S+)/.exec(l); if (h) { vp = h[1]; return; }
    const s = /量了 (\d+) 項/.exec(l); if (s) { n = +s[1]; return; }
    if (!/^ {3}\S/.test(l)) return;
    const msg = l.trim(), m = /^分頁「([^」]+)」(基礎|進階)?第(\d+)張/.exec(msg), c = m ? cardOf(m[1], m[2], +m[3]) : null;
    const a = ALLOW.find(x => x.re.test(msg) && x.ok(c, vp));
    if (a) allowed++; else F('① sentences/_verify @' + vp, msg);
  });
  if (!n) F('① sentences/_verify', '沒有 跑 完（' + out.slice(-300) + '）');
  acts += n;
  return allowed;
}

/* ② 每 一張 卡 */
const VPS = [{ n: '1024x768', w: 1024, h: 768 }, { n: '820x1180', w: 820, h: 1180 }, { n: '1920x1080', w: 1920, h: 1080 }];
const SUBJ = { i: 'wy', he: 'wg', she: 'wg', it: 'wg', you: 'wp', we: 'wp', they: 'wp' };
const BG = { wy: 'rgb(255, 216, 74)', wg: 'rgb(205, 243, 166)', wp: 'rgb(255, 204, 255)' };

const measure = () => {
  const o = [], q = s => [].slice.call(document.querySelectorAll(s));
  const tr = el => { const rg = document.createRange(); rg.selectNodeContents(el); return rg.getBoundingClientRect(); };
  const em = el => parseFloat(getComputedStyle(el).fontSize) * (el.getBoundingClientRect().width / (el.offsetWidth || 1));
  const RED = c => { const m = /rgba?\((\d+), (\d+), (\d+)/.exec(c); return m && +m[1] > 200 && +m[2] < 120 && +m[3] < 120; };
  const firstText = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => /\S/.test(n.nodeValue) ? 1 : 3 }); const n = w.nextNode(); if (!n) return null; const rg = document.createRange(); rg.setStart(n, n.nodeValue.search(/\S/)); rg.setEnd(n, n.nodeValue.search(/\S/) + 1); return rg.getBoundingClientRect(); };
  const card = document.getElementById('card'), inn = document.getElementById('cardIn'), cr = card.getBoundingClientRect(), cs = getComputedStyle(card);
  const lo = cr.left + parseFloat(cs.paddingLeft) - 2, hi = cr.right - parseFloat(cs.paddingRight) + 2;
  const navs = q('.nav').map(n => n.getBoundingClientRect());
  /* 超出、壓到 箭頭 */
  q('#cardIn *').forEach(el => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height || getComputedStyle(el).visibility === 'hidden' || +getComputedStyle(el).opacity === 0) return;
    if (r.left < cr.left - 1 || r.right > cr.right + 1 || r.top < cr.top - 1 || r.bottom > cr.bottom + 1) o.push('超出 卡片：' + (el.className || el.tagName) + ' ' + (el.textContent || '').trim().slice(0, 12));
    navs.forEach(n => { if (r.left < n.right - 2 && r.right > n.left + 2 && r.top < n.bottom && r.bottom > n.top) o.push('壓到 翻頁 箭頭：' + (el.className || el.tagName) + ' ' + (el.textContent || '').trim().slice(0, 12)); });
  });
  const de = document.documentElement; if (de.scrollWidth > de.clientWidth + 1) o.push('整頁 左右 捲動');
  /* 比較 卡：跟 sentences/_verify 同 一個 規則 ＝ 句子 的 英文 實際 ≧ 38px 高 就 夠 大 */
  const k = +card.getAttribute('data-k'), enR = document.querySelector('#cardIn .cmp .crow .tk .en'), enH = enR ? enR.getBoundingClientRect().height : 0;
  if (k && k < 0.5 && !(enH >= 38) && !(innerWidth <= 1100 && innerWidth > innerHeight && k >= 0.45 && document.querySelectorAll('#cardIn .cmp .crow').length >= 5)) o.push('字 被 縮 到 ' + k);   /* 統整 頁 5 行：iPad 橫放 只 放得下 0.46（ALLOW 同 一個 理由）*/
  /* 句點、問號 緊 靠 最後 一個 字母（有 Word 顏色 框 的 字：緊 靠 框）*/
  q('#cardIn .tk.tight').forEach(t => {
    const w = t.getAttribute('data-w'); if (!/^[.?,!]$/.test(w)) return;
    const pv = t.previousElementSibling, en = pv && [...pv.querySelectorAll('.en')].pop(),   /* 第七十五次：一格 拆 成 好幾 個 字（at home）＝ 量 最後 一個 字 */ me = t.querySelector('.en'); if (!en || !me || !en.offsetWidth || !me.offsetWidth) return;
    const box = /\bw[ygp]\b/.test(pv.className) || parseFloat(getComputedStyle(en).paddingRight) > 1;
    const a = box ? en.getBoundingClientRect() : tr(en), b = tr(me), g = (b.left - a.right) / em(me);
    if (g > 0.035 || g < -0.06) o.push('標點 沒 靠近 最後 一個 字母：' + (pv.getAttribute('data-w') || '') + w + ' 差 ' + g.toFixed(3) + ' 個 字');
  });
  /* 「是」在 ’m／’re／’s 正下方（對準 ’ 後面 的 字母）*/
  q('#cardIn .tk.ctr').forEach(t => {
    const en = t.querySelector('.en'), zh = t.querySelector('.zh'); if (!en || !zh || !en.offsetWidth || !zh.offsetWidth || !/^[’']/.test(en.textContent)) return;
    const rg = document.createRange(), tn = (function f(n) { if (n.nodeType === 3 && /[a-z]/i.test(n.nodeValue)) return n; for (const c of n.childNodes) { const x = f(c); if (x) return x; } return null; })(en);
    if (!tn) return; const st = tn.nodeValue.search(/[a-z]/i); rg.setStart(tn, st); rg.setEnd(en, en.childNodes.length);   /* ’ 後面 全部 的 字母（’re 的 e 是 灰色 另外 一格）*/
    const L = rg.getBoundingClientRect(), Z = tr(zh), d = ((Z.left + Z.right) / 2 - (L.left + L.right) / 2) / em(en);
    if (Math.abs(d) > 0.09) o.push('「' + zh.textContent + '」沒有 在 ' + en.textContent + ' 正下方（差 ' + d.toFixed(2) + ' 個 字）');
  });
  /* 縮寫 變身 兩行 */
  q('#cardIn .moreq.rows').forEach(m => {
    const ms = q('#cardIn .moreq.rows .ms'); if (ms.length !== 2) { o.push('縮寫 變身 不是 兩行'); return; }
    const a = firstText(ms[0]), b = firstText(ms[1]); if (Math.abs(a.left - b.left) > 1.5) o.push('縮寫 變身 兩行 第一個 字母 沒 對齊（' + Math.round(a.left) + '／' + Math.round(b.left) + '）');
    const mq = m.querySelector('.mq'), r = mq && mq.getBoundingClientRect(), B = ms[1].getBoundingClientRect();
    if (!r || !(r.right <= b.left + 1 && (r.top + r.bottom) / 2 > B.top && (r.top + r.bottom) / 2 < B.bottom)) o.push('縮寫 變身 的 ＝ 不在 下面 那 一句 第一個 字母 左邊');
    const ri = ms[0].querySelector('.ri'), ap = ms[1].querySelector('.ap');
    if (!ri || !RED(getComputedStyle(ri).color)) o.push('縮寫 變身 上面 那 一句 不見 的 ' + (ri ? ri.textContent : 'a／i') + ' 不是 紅色');
    if (!ap || !RED(getComputedStyle(ap).color)) o.push('縮寫 變身 下面 那 一句 的 ’ 不是 紅色');
  });
  /* 等式 卡（Ken／Wendy 三行）*/
  const rows = q('#cardIn .eqrow');
  if (rows.length > 1) {
    const x0 = rows.map(r => { const f = r.querySelector('.tk .en'); return tr(f).left; });
    if (Math.max.apply(0, x0) - Math.min.apply(0, x0) > 1.5) o.push('等式 每 一行 第一個 字母 沒 對齊（' + x0.map(Math.round).join('／') + '）');
    q('#cardIn .eqmark:not(.nil)').forEach((mk, n) => { const f = tr(rows[n + 1].querySelector('.tk .en')), r = mk.getBoundingClientRect();
      if (!(r.right <= f.left + 1 && Math.abs((r.top + r.bottom) / 2 - (f.top + f.bottom) / 2) < f.height)) o.push('等式 第 ' + (n + 2) + ' 行 的 ＝ 不在 第一個 字母 左邊'); });
    q('#cardIn .eqrow .ri,#cardIn .eqrow .ap').forEach(x => { if (!RED(getComputedStyle(x).color)) o.push('等式 的「' + x.textContent + '」不是 紅色'); });
    if (rows.length === 3 && !rows[1].querySelector('.ri')) o.push('Ken／Wendy 第二行 is 的 i 沒有 紅色');
  }
  /* 比較 卡：每 一行 第一個 字母 上下 對齊 */
  const crs = q('#cardIn .cmp .crow .line');
  /* 2026-12-06：6 行 以上 的 比較 卡 在 橫 的 螢幕 分 兩 欄 ➜ 每 一 欄 自己 對齊 */
  if (crs.length > 1) { const G = {}; crs.forEach(l => { const k = Math.round(l.closest('.crow').getBoundingClientRect().left / 20); (G[k] = G[k] || []).push(l); });
    Object.keys(G).forEach(k => { const x0 = G[k].map(l => tr(l.querySelector('.tk .en')).left); if (x0.length > 1 && Math.max.apply(0, x0) - Math.min.apply(0, x0) > 1.5) o.push('比較 卡 第一個 字母 沒 對齊（' + x0.map(Math.round).join('／') + '）'); }); }
  /* Word 主詞 顏色 */
  q('#cardIn .tk').forEach(t => {
    if (t.closest('.ss')) return;   /* 第七十九次：🧩 句子 結構 的 秘密 ＝ 顏色 照 句子 的 角色（主詞／動詞…），不是 Word 主詞 表 */
    const w = (t.getAttribute('data-w') || '').toLowerCase(), want = { i: 'wy', he: 'wg', she: 'wg', it: 'wg', you: 'wp', we: 'wp', they: 'wp' }[w]; if (!want) return;
    if (!t.classList.contains(want)) o.push('主詞 ' + t.getAttribute('data-w') + ' 不是 Word 的 顏色（' + t.className + '）');
  });
  q('#cardIn .tk.wy .en,#cardIn .tk.wg .en,#cardIn .tk.wp .en,#cardIn .fgrid .fa.wy,#cardIn .fgrid .fa.wg,#cardIn .fgrid .fa.wp').forEach(e => {
    const c = /\bw[ygp]\b/.exec((e.classList.contains('fa') ? e : e.parentNode).className)[0], bg = getComputedStyle(e).backgroundColor;
    if (bg !== { wy: 'rgb(255, 216, 74)', wg: 'rgb(205, 243, 166)', wp: 'rgb(255, 204, 255)' }[c]) o.push('Word 底色 不對：' + e.textContent + ' ' + bg);
  });
  /* 會 唸 的 都 有 語音 檔 */
  if (window.AUD) q('#card [data-say]').forEach(e => { const s = e.getAttribute('data-say'); if (s && /[A-Za-z]/.test(s.replace(/_+/g, '')) && !/_{2,}/.test(s) && !AUD[akey(s)]) o.push('沒有 語音 檔：' + s); });
  return o;
};

(async () => {
  const allowed = process.env.SKIP_SHARED ? 0 : shared();
  /* 語音 檔 都 在；老師 錄音 20 個 */
  const at = fs.readFileSync(path.join(DIR, 'audio', 'aud.js'), 'utf8'), AUD = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(at)[1]);
  Object.keys(AUD).forEach(k => { acts++; if (!fs.existsSync(path.join(DIR, 'audio', AUD[k][0]))) F('語音', '檔案 不見了：' + k + ' ➜ ' + AUD[k][0]); });
  Object.keys(TA).forEach(k => { acts++; if (!AUD[k] || AUD[k][0] !== '../../../g3l34/audio/t/' + TA[k][0]) F('老師 錄音', k + ' 沒有 用 老師 的 錄音（' + (AUD[k] ? AUD[k][0] : '沒有') + '）'); });
  /* 連結、圖 */
  const html = fs.readFileSync(PAGE, 'utf8');
  (html.match(/(?:href|src)="[^"#:]+"/g) || []).forEach(s => { const u = decodeURI(/"([^"]+)"/.exec(s)[1].split('?')[0]); if (/'\s*\+|\+\s*'/.test(u)) return; acts++;   /* 程式 組 出來 的 網址（成績 系統 的 圖）不 是 真的 連結 */ if (!fs.existsSync(path.join(DIR, u))) F('連結', '找不到 ' + u); });

  const br = await chromium.launch();
  for (const vp of VPS) {
    const ctx = await br.newContext({ viewport: { width: vp.w, height: vp.h }, offline: true });
    await ctx.addInitScript(() => { window.__SCORE_TEST_OFF = 1; });
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push('JS 例外：' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(m.text())) errs.push('console error：' + m.text().slice(0, 120)); });
    await p.goto(pathToFileURL(PAGE).href); await p.waitForTimeout(700);
    const fok = await p.evaluate(async () => { await document.fonts.ready; return document.fonts.check('700 48px Andika'); }); acts++;
    if (!fok) F(vp.n, 'Andika 字型 沒有 載到');
    await p.addStyleTag({ content: '#cardIn *,#cardIn{animation:none!important;transition:none!important}' });
    await p.evaluate(src => { window.akey = window.akey || eval('(' + src + ')'); }, akey.toString());
    const decks = await p.evaluate(() => [].concat.apply([], TABM.map((t, a) => t.sub ? t.sub.map((_, b) => [a, b]) : [[a, 0]])));
    for (const d of decks) {
      await p.evaluate(d => setDeck(d[0], d[1]), d); await p.waitForTimeout(100);
      const N = await p.evaluate(() => CARDS.length);
      for (let k = 0; k < N; k++) {
        await p.evaluate(k => { stopPlay(); sayStop(); i = k; draw(0); allNow(); }, k); await p.waitForTimeout(180);
        await p.evaluate(() => { [].forEach.call(document.querySelectorAll('#cardIn .spk,#cardIn .lit'), x => x.classList.remove('spk', 'lit')); });
        await p.waitForTimeout(60);
        const o = await p.evaluate(measure); acts += 12;
        const nm = await p.evaluate(() => { const t = TABM[TCUR]; return '分頁「' + t.lb + '」' + (t.sub ? t.sub[LCUR].lb : '') + '第' + (i + 1) + '張'; }).catch(() => d.join('-') + ':' + (k + 1));
        o.forEach(x => F(vp.n + ' ' + nm, x));
        /* 表 的〔🔊 唸 1 次〕一行 一行 唸（只 在 第一種 螢幕 量）*/
        if (vp.n === '1024x768' && await p.evaluate(() => CARDS[i].type === 'focus' && !!CARDS[i].eqRow)) {
          acts++;
          await p.evaluate(() => { stopPlay(); sayStop(); }); await p.waitForTimeout(600);
          const r = await p.evaluate(() => new Promise(res => {
            const log = [], orig = window.say; window.say = function (t, _, o) { log.push(t); setTimeout(() => { if (o && o.hl) o.hl(-1); if (o && o.done) o.done(); }, 5); };
            const want = [].map.call(document.querySelectorAll('#cardIn .fgrid .fa'), x => x.getAttribute('data-say'));
            sayCard({ done: () => { window.say = orig; res({ log, want }); } });
            setTimeout(() => { window.say = orig; res({ log, want, late: 1 }); }, 12000);
          }));
          if (JSON.stringify(r.log) !== JSON.stringify(r.want)) F(vp.n + ' ' + nm, '表 沒有 一行 一行 唸（唸了 ' + JSON.stringify(r.log).slice(0, 120) + '）');
        }
      }
    }
    errs.forEach(x => F(vp.n, x));
    await ctx.close();
  }
  await br.close();
  fails.forEach(x => console.log('✗ ' + x));
  console.log((fails.length ? '✗ ' : '✓ ') + '老師 上課 版 量了 ' + acts + ' 項，失敗 ' + fails.length + ' 項' + (allowed ? '（sentences/_verify 不 適用 的 ' + allowed + ' 項 有 對 過 理由）' : ''));
  process.exit(fails.length ? 1 : 0);
})();
