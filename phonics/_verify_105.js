/* 2026-12-11 第一百零五次 老師 字尾 甲：字尾 聽力 選項 不 放 b／p、d／t、g／k（ck）雙胞胎
 * node phonics/_verify_105.js ：遊戲場（near／slotNear／尾音 狙擊）、拼音 地圖（m3Opts）、⚔️ 題庫 每 一題 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const VTN = x => String(x).replace(/(ck|[bdgpkt])$/, (m, c, o, s) => /n$/.test(s.slice(0, o)) && /[gk]/.test(m) ? m : ({ b: 'p', d: 't', g: 'k', ck: 'k' })[m] || m), VTW = (a, b) => a !== b && VTN(a) === VTN(b);
const VTS = '((a, b) => { const N = ' + VTN.toString() + '; return a !== b && N(a) === N(b); })';
const F = []; let n = 0; const ck = (ok, m) => { n++; if (!ok) F.push(m); };
/* ⚔️ 題庫：字尾／聽 字 的 題，正確 答案 和 選項 不可以 是 雙胞胎 */
const LB = JSON.parse(fs.readFileSync(path.join(__dirname, '../vs/_lbank.json'), 'utf8'));
Object.keys(LB).filter(k => /ph(l1|l3|m\d)/.test(k)).forEach(k => (LB[k].qs || []).forEach((q, i) => { const o = q.ot || q.o || []; const a = o[0];
  if (typeof a !== 'string') return; if (a.length < 3 && !/字尾/.test(q.q || '')) return;   /* 只 看 字尾：單獨 的 字母／聲音（字首、44 音）不 算 */ o.slice(1).forEach(x => ck(!VTW(String(x), a), k + ' 第 ' + i + ' 題：' + a + ' ／ ' + x)); }));
(async () => { const b = await chromium.launch(), p = await b.newPage();
  await p.route(/firebase|script\.google/, r => r.abort());
  await p.goto('file://' + path.join(__dirname, 'games.html')); await p.waitForTimeout(800);
  const r = await p.evaluate(VTS => { const VTW = eval(VTS), near = PHG.near, slotNear = PHG.slotNear, parts = w => /^(qu|[a-z])([aeiou])(ck|[a-z])$/.exec(w); const bad = []; let c = 0; const W = PHG.realOf();
    for (let t = 0; t < 30; t++) W.forEach(w => { const pw = parts(w); if (!pw) return;
      near(w, 3).concat(near(w, 3, 1), slotNear(w)).forEach(x => { c++; if (VTW(x, w)) bad.push(w + '／' + x); }); });
    return { c, bad: bad.slice(0, 10), nb: bad.length }; }, VTS);
  ck(r.nb === 0, '遊戲場 錯 選項 雙胞胎 ' + r.nb + '：' + r.bad.join(' '));
  /* 尾音 狙擊 的 靶：照 _games.js endQ 一樣 的 算法，原始碼 要 有 !VTW(x,p.e) */
  ck(/a\.indexOf\(x\)===i&&!VTW\(x,p\.e\)\)\.slice\(0,LV===1\?3:4\)/.test(fs.readFileSync(path.join(__dirname, '_games.js'), 'utf8')), '尾音 狙擊 沒有 拿掉 雙胞胎');
  const e = await p.evaluate(VTS => { const VTW = eval(VTS), CO = ['b','d','g','m','n','p','t','x'], CF = PHG.CF, bad = []; PHG.realOf().forEach(w => { const pe = /(ck|.)$/.exec(w)[1];
    const E = [pe].concat((CF[pe] || '').split('').filter(x => CO.indexOf(x) >= 0 && x !== pe)).concat(CO.filter(x => x !== pe)).filter((x, i, a) => a.indexOf(x) === i && !VTW(x, pe)).slice(0, 4);
    if (E.length < 4) bad.push(w + ' 靶 不夠'); }); return bad; }, VTS);
  ck(!e.length, '尾音 狙擊：' + e.slice(0, 5).join(' '));
  ck(await p.evaluate(() => /b／p、d／t/.test(PHG.GM.end.how) === false), '尾音 狙擊 說明 還 寫 b／p');
  await p.goto('file://' + path.join(__dirname, 'map.html')); await p.waitForTimeout(1200);
  const m = await p.evaluate(VTS => { const VTW = eval(VTS), bad = []; let c = 0; const P = PHM.pracPool().filter(z => z.c !== '無');
    for (let t = 0; t < 400; t++) { const y = P[Math.floor(Math.random() * P.length)]; PHM.m3Opts(y, 'c').forEach(x => { c++; if (VTW(x, y.c)) bad.push(y.c + '／' + x); }); } return { c, bad: bad.slice(0, 8) }; }, VTS);
  ck(!m.bad.length && m.c > 100, '拼音 地圖 字尾 積木 ' + m.bad.join(' ') + '（' + m.c + '）');
  await b.close();
  F.forEach(x => console.log('❌ ' + x)); console.log((F.length ? '❌ ' : '✅ ') + n + ' 項、失敗 ' + F.length);
  process.exit(F.length ? 1 : 0); })();
