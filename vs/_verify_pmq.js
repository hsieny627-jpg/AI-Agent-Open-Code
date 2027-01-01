/* vs/_verify_pmq.js — ⚔️「答題小遊戲」5 種（🐾 光球、⚡ 真假、🔍 找碴掃描、🚂 句子列車、☄️ 流星符文）每一題的題目頁：放得下、字夠大、按鈕夠大（2027-01-01）
 *   node vs/_verify_pmq.js                     全部（三、四年級 ✕ 六種螢幕；真的 iPad 大小＋老師的電腦＋教室大螢幕）
 *   G=4 VP=1024x690 PM=spot,train ONLY=se node vs/_verify_pmq.js     只量一部分；SHOT=資料夾 ＝ 每一種玩法最小的那一題拍下來
 * 🔒 字：平板、教室大螢幕 ≧ 18，按鈕高 ≧ 50；老師的電腦（1080×466，只用來看）字 ≧ 17，高 ≧ 36。
 * 四選一的題目頁 ＝ _verify_q.js。為什麼另外量：這 5 種只在每一種題型各看幾題，有圖的題目（職業、家人）以前漏掉，第 2 步的選項被切到畫面外。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), path = require('path'), fs = require('fs'); const R = path.join(__dirname, '..'), X = process.env;
const VPS = X.VP ? X.VP.split(',') : ['1024x690', '768x954', '1180x745', '820x1106', '1920x1080', '1080x466'], GS = X.G ? [X.G] : ['3', '4'], ONLY = (X.ONLY || '').split(',').filter(Boolean), PMS = X.PM ? X.PM.split(',') : ['dragon', 'tf', 'spot', 'train', 'balloon'];
const INIT = o => { window.__SCNOJIT = 1; window.__VSFAST = 1; window.__VSREC = []; window.__NOENDLOCK = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {}, configurable: true });
  HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; window.__VSIDS = o.ids; o.ids.forEach(id => localStorage.setItem('score_last', '"' + id + '"')); localStorage.setItem('score_act', String(Date.now()));
  window.__CR = Object.assign({}, o.cr, { t: Date.now() }); window.__VSLIVE = { poll: (p, ms, cb) => { setTimeout(() => cb(window.__CR), 20); return () => {}; }, set: () => Promise.resolve(true) }; };
(async () => { let n = 0; const E = [], t0 = Date.now(), SV = await require('../tools/serve.js').serve(), br = await chromium.launch();
  const one = async (vp, g) => { const [W, H] = vp.split('x').map(Number), c = g === '3' ? '304' : '402', ctx = await br.newContext({ viewport: { width: W, height: H }, hasTouch: true });
    await ctx.route(u => u.href.indexOf(SV.url) !== 0 && !/^(data|blob):/.test(u.href), r => /script\.test/.test(r.request().url()) ? r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"dup":[]}' }) : r.abort());
    const p = await ctx.newPage(); p.on('pageerror', e => E.push(vp + ' ' + g + ' JS ' + e.message.slice(0, 160)));
    await p.addInitScript(INIT, { ids: [c + '01', c + '02'], cr: { on: 1, t: 1, set: 'vs', vm: 'c', left: 6000000, tp: '', qs: 25, tg: 0, pm: 'spot' } }); await p.goto(SV.url + '/vs/index.html?live=0' + c);
    await p.waitForSelector('#vok', { timeout: 20000 }); await p.waitForTimeout(150); await p.click('#vok'); await p.waitForFunction(() => { const S = VS.st(); return S && S.cur && !S.cur.rev && !S.cur.wait && document.querySelector('#h0 .vb,#h0 .vcar,#h0 .vsw'); }, null, { timeout: 30000 });
    await p.addStyleTag({ content: '*:not(.vrune){animation:none!important;transition:none!important}' });   /* 一出來的放大動畫會讓框看起來比較小 ➜ 量的時候關掉；符文會在天空飛 ➜ 只量上下 */
    await p.evaluate(() => { VS.st().over = 1; return document.fonts.ready.then(() => 1); });
    const keys = [''].concat(fs.readdirSync(path.join(R, 'vs', 't')).filter(f => new RegExp('^' + g + '_.*\\.js$').test(f)).map(f => f.replace(/^\d_|\.js$/g, ''))).filter(k => !/^say/.test(k)).filter(k => !ONLY.length || ONLY.indexOf(k || 'base') >= 0);
    for (const k of keys) { const r = await p.evaluate(async ([k, PMS, pc]) => { await new Promise(o => VS._load(k, o)); const B = VS.bk(), S = VS.st(), bad = [], sm = {}; let n = 0; const rc = e => e.getBoundingClientRect(); clearInterval(S.tk);
        for (const pm of PMS) for (let i = 0; i < B.length; i++) { const q = B[i]; if (q.dg || q.hw) continue; S.over = 0; S.cur.wait = 0; document.body.classList.toggle('lsn', !!q.ls);
          const s = i % 2; VS._show(s, i, pm); S.over = 1; const d = S.cur.q[s]; if (d.pm !== pm) continue; const h = document.getElementById('h' + s), HB = rc(h);
          /* 第 2 步的兩個選項：點到錯的字才出現，位置一開始就要留好 */
          const L = [].slice.call(h.querySelectorAll('.vb,.vcar,.vsw,.vtfc,.vpmq,.vfxq,.vgo,.vq,.vjob b')).filter(e => e.offsetWidth && !e.classList.contains('pmhide'));
          let mf = 99, mh = 99; L.forEach(e => { const r = rc(e), t = e.classList, nm = e.className.split(' ').slice(0, 2).join('.'), bt = /\b(vb|vcar|vsw)\b/.test(e.className), fs = parseFloat(getComputedStyle(e).fontSize); n += 2;
            if (!t.contains('vrune') && (r.left < HB.left - 1.5 || r.right > HB.right + 1.5) || r.bottom > HB.bottom + 1.5) bad.push([pm, i, '超出 ' + nm]);
            if (e.textContent.trim() && !t.contains('p')) { if (fs < mf) mf = fs; if (fs < (pc ? 17 : 18) - .05) bad.push([pm, i, '字太小 ' + nm + ' ' + fs.toFixed(1)]); }
            if (bt && !t.contains('p')) { if (r.height < mh) mh = r.height; if (r.height < (pc ? 36 : 50) - .5) bad.push([pm, i, '按鈕太矮 ' + nm + ' ' + Math.round(r.height)]); } });
          { const sk = h.querySelector('.vrsky'), ru = sk ? [].slice.call(sk.querySelectorAll('.vrune')) : []; ru.forEach((e, j) => { if (j && e.offsetTop < ru[j - 1].offsetTop + ru[j - 1].offsetHeight - 1) bad.push([pm, i, '符文疊在一起']); if (e.offsetTop + e.offsetHeight > sk.clientHeight + 1) bad.push([pm, i, '符文掉到天空外面']); }); }
          if (h.scrollHeight > h.clientHeight + 2) bad.push([pm, i, '放不下 ' + (h.scrollHeight - h.clientHeight)]);
          const lv = (h.className.match(/\bq[1-6]\b/g) || []).slice(-1)[0] || 'q0'; const Z = sm[pm] = sm[pm] || { n: 0, lv: {}, mf: 99, mh: 99, at: i }; Z.n++; Z.lv[lv] = (Z.lv[lv] || 0) + 1; if (mf < Z.mf) { Z.mf = mf; Z.at = i; } if (mh < Z.mh) Z.mh = mh; }
        return { n, bad, sm, k: VS.topic() || '' }; }, [k, PMS, H < 560]);
      n += r.n; if (k && r.k !== k) E.push(vp + ' ' + g + ' ' + k + ' 主題沒有載入（' + r.k + '）'); const S = {}; r.bad.forEach(b => { const z = b[0] + ' ' + b[2].replace(/ [\d.]+$/, ''); (S[z] = S[z] || []).push(b[1] + ':' + (b[2].match(/[\d.]+$/) || [''])[0]); });
      Object.keys(S).forEach(z => E.push(vp + ' ' + g + ' 年級 ' + (k || 'base') + ' ' + z + '：' + S[z].length + ' 題，例 ' + S[z].slice(0, 4).join('、'))); if (X.SUM) console.log(vp, g, k || 'base', JSON.stringify(r.sm));
      if (X.SHOT) for (const pm of Object.keys(r.sm)) { await p.evaluate(([i, pm]) => { const S = VS.st(); S.over = 0; [0, 1].forEach(s => VS._show(s, i, pm)); S.over = 1; }, [r.bad.filter(b => b[0] === pm).map(b => b[1])[0] || r.sm[pm].at, pm]); await p.waitForTimeout(300); await p.screenshot({ path: path.join(X.SHOT, 'pmq_' + vp + '_' + g + (k || 'base') + '_' + pm + '.jpg'), type: 'jpeg', quality: 82 }); } }
    await ctx.close(); };
  const jobs = []; for (const vp of VPS) for (const g of GS) jobs.push([vp, g]); const run = async () => { while (jobs.length) { const j = jobs.shift(); await one(j[0], j[1]).catch(e => E.push(j.join(' ') + ' 停住 ' + String(e).slice(0, 160))); } }; await Promise.all([run(), run()]);
  await br.close(); SV.close(); E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 答題小遊戲每一題的版面：' + n + ' 項，' + E.length + ' 種失敗（' + Math.round((Date.now() - t0) / 1000) + ' 秒）'); process.exit(E.length ? 1 : 0); })();
