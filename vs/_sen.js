/* vs/_sen.js — ⚔️ 左右對戰：期末句型（看中文 ➜ 英文句子；g3sent／g4sent 的 25 題闖關）（2026-12-25 第一百五十次）
 * 老師的永久規則：所有學習遊戲都要能套用左右對戰。資料 ＝ 兩個網頁的題庫（QB），第幾題 ＝ 網頁的題號 n（不可以改）。
 * 改了 g3sent／g4sent 的題目 ➜ 先 build 那個網頁 ➜ node vs/_build.js。
 * 五關由易到難：s1 am／is／are ➜ s2 單字、縮寫 ➜ s3 聽一句選圖、聽一句選句子（整關都是聽力，10 題一場也至少有 2 題聽力）➜ s4 看中文選整句、讀一句選圖 ➜ s5 變問句、問和答、聽問題選回答。
 * 左右對戰是選擇題：排字卡、變問句、說 ➜ 換成「選哪一句」（錯的選項也都是正確的英文句子，只差一個地方）；打字、手寫的題（J、K）、說的題（N、O）不放（兩個人共用一台平板打不了字、會互相錄到聲音）。 */
const fs = require('fs'), path = require('path');
module.exports = ({ mk, esc, aud, ERR, ROOT, blank, BL, dlgHTML }) => { const out = {};
  const ex = s => s.replace(/’/g, "'").replace(/\bI'm\b/g, 'I am').replace(/\b(you|we|they)'re\b/gi, '$1 are').replace(/\b(he|she|it|where|who)'s\b/gi, '$1 is').replace(/\b(is|do|are)n't\b/gi, '$1 not').toLowerCase(), ws = s => ex(s).replace(/[.,?!]/g, '').split(' ');
  const same = (a, b) => ex(a) === ex(b);
  /* 只差一個地方：同樣的字不同順序（問句／直述句）、換一個人、換一個字 */
  const kind = (a, b) => { const A = ws(a), B = ws(b), sa = A.slice().sort().join(), sb = B.slice().sort().join(), dq = /\?$/.test(a) !== /\?$/.test(b); if (sa === sb || dq && [A, B].some((x, i) => x.filter(w => w !== 'do').sort().join() === (i ? A : B).filter(w => w !== 'do').sort().join())) return 'q';
    if (dq) return ''; if (A.length !== B.length) return ''; const d = A.map((w, i) => (w === B[i] ? -1 : i)).filter(i => i >= 0), PR = /^(i|you|he|she|it|am|is|are|my|your)$/; if (d.length && d.every(i => PR.test(A[i]) && PR.test(B[i]))) return 's'; return d.length === 1 ? 'w' : ''; };
  for (const [g, dir, A] of [[3, 'g3sent', require('../g3mid/_fin_art.js')], [4, 'g4sent', require('../g4l34/_art.js')]]) {
    const QB = JSON.parse(fs.readFileSync(path.join(ROOT, dir, 'index.html'), 'utf8').match(/,QB=(\{.*?\}),QUOTA=/s)[1]), BK = JSON.parse(fs.readFileSync(path.join(ROOT, dir, '_bank.json'), 'utf8')), all = [], SN = [];
    Object.keys(QB).forEach(k => QB[k].forEach(q => q.ft.forEach(r => { if (/^(D|E|G|H|K)$/.test(k) && !SN.some(x => same(x, r.en))) SN.push(r.en); })));
    const zyes = s => '<div class="vseZ">' + esc(s) + '</div>', svg = k => { if (!A.SCENE[k]) ERR.push(dir + ' 沒有圖：' + k); return '<svg class="scv" viewBox="0 0 200 130">' + A.SCENE[k] + '</svg>'; };
    /* 3 個錯的句子：問句／直述句、換人、換字各一個，不夠再補最像的 */
    const near = (c, n) => { const P = SN.filter(x => !same(x, c)), by = t => P.filter(x => kind(c, x) === t), R = [], put = x => { if (x && !R.some(y => same(x, y))) R.push(x); }, rot = L => L.map((x, i) => L[(i + n) % L.length]); ['q', 's', 'w'].forEach(t => put(rot(by(t))[0]));
      ['w', 's'].forEach(t => rot(by(t)).forEach(x => { if (R.length < 3) put(x); })); const W = ws(c); P.map(x => [ws(x).filter(w => W.indexOf(w) >= 0).length - Math.abs(ws(x).length - W.length) / 4, x]).sort((a, b) => b[0] - a[0]).forEach(x => { if (R.length < 3) put(x[1]); }); return R.slice(0, 3); };
    const ST = { A: 's1', B: 's2', C: 's2', F: 's3', D: 's4', E: 's4', G: 's4', H: 's5', I: 's5', L: 's5', M: 's3', P: 's4' };
    Object.keys(QB).forEach(k => QB[k].forEach(q => { if (!ST[k]) return; const tx = r => r.t.reduce((a, t) => { if (t.p) { if (t.z) a.push([t.p, t.z, 1]); else if (a.length) a[a.length - 1][0] += t.p; } else a.push([t.e, t.z]); return a; }, []), PC = '<div class="vlsn">🔊 🔊</div>', gl = (k === 'H' ? q.ft.slice(-1) : q.ft).map(r => ({ au: aud(r.en, r.v, dir + '/audio'), t: tx(r) })), last = q.ft[q.ft.length - 1].en, b = BK[q.n];
      let t, o, ot; const ask = s => '<div class="vask">' + s + '</div>';
      if (k === 'A' || k === 'B' || k === 'C') { t = ask('✏️ 少了哪一個字？') + zyes(q.zq) + '<div class="vqq">' + blank(q.q) + '</div>'; ot = q.o; }
      else if (k === 'F') { t = ask('🔊 聽一句 ➜ 選對的圖') + '<div class="vlsn">🔊 🔊</div>'; o = q.o.map(p => '<span class="vpo">' + svg(p) + '</span>'); ot = b.o; if (ot.length !== o.length) ERR.push(dir + ' 第 ' + q.n + ' 題 圖的中文不對'); }
      else if (k === 'P') { t = ask('📖 讀一句 ➜ 選對的圖') + '<div class="vseQ"><b>' + esc(q.q) + '</b></div>'; o = q.o.map(p => '<span class="vpo">' + svg(p) + '</span>'); ot = b.o; if (ot.length !== o.length) ERR.push(dir + ' 第 ' + q.n + ' 題 圖的中文不對'); }
      else if (k === 'M') { t = ask('🔊 聽一句 ➜ 選對的句子') + PC; ot = [last].concat(near(last, q.n)); }
      else if (k === 'L') { t = ask(q.ask.replace('🎧', '🔊').replace(/，選(你的)?回答$/, ' ➜ 選$1回答')) + '<div class="vseP"><span class="vpo">' + svg(q.pic) + '</span><div class="vlsn"><span>🔊</span><span>🔊</span></div></div>'; ot = q.o; }
      else if (k === 'D' || k === 'E' || k === 'G') { t = ask('👀 看中文 ➜ 選英文句子') + zyes(k === 'G' ? q.fz.replace(/ /g, '') : q.zq); ot = [last].concat(near(last, q.n)); }
      else if (k === 'H') { const z = q.zq.split('➜').map(s => s.trim()); t = ask(q.ask.replace(/（.*?）/, '')) + '<div class="vseQ"><b>' + esc(q.q) + '</b><i>' + esc(z[0]) + '</i></div>' + zyes('➜ ' + z[1]); ot = [last].concat(near(last, q.n).filter(x => !same(x, q.q)).slice(0, 2)).concat([q.q]); }
      else { t = ask(q.ask) + dlgHTML(q.dlg.map(([w, s]) => [w, /_{2,}/.test(s) ? BL : esc(s)])) + zyes(q.zq); ot = q.o; }
      const x = mk({ t, o: o || ot.map(esc), ot, gl, az: k === 'H' ? q.fz.split('➜').pop().trim() : q.fz, ae: k === 'H' ? last : q.fe, why: q.why, i: q.n });   /* 變問句：答錯頁只放變好的那一句，才不會跟題目那一句比錯行 */ x.f = ST[k]; x.g = k;
      /* 老師看板的題目文字：空格 ＝ ＿（不寫進平板的題目檔）*/
      Object.defineProperty(x, 'qt', { value: t.replace(/<svg.*?<\/svg>/g, '').replace(/<u class="vbl"><\/u>/g, '＿＿').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() });
      if (k === 'F' || k === 'L' || k === 'M') { x.ls = 1; const a = aud(q.lis, q.lv || '', dir + '/audio'); if (a) x.au = a[0]; } all.push(x); }));
    out[g] = { k: 'se', nm: '✍️ ' + (g === 3 ? '三' : '四') + '年級 期末句型', qs: all, seq: ['s1', 's2', 's3', 's4', 's5'], sq5: 1, max: 25, ls: 1,
      css: (A.CSS || '') + '.vseZ{font-size:clamp(23px,2.5vw,44px);font-weight:900;color:#14235A;line-height:1.35}.vseQ{display:flex;flex-direction:column;align-items:center;line-height:1.3}.vseQ b{font-family:Andika,sans-serif;font-size:clamp(22px,2.3vw,40px);color:#14235A}.vseQ i{font-style:normal;font-size:clamp(18px,1.7vw,28px);color:#4A5488;font-weight:800}.vseP{display:flex;align-items:center;justify-content:center;gap:10px;width:100%}.vseP .vpo{flex:0 0 auto;line-height:0;width:min(66%,25vh)}.vseP .vpo svg.scv{width:100%;height:auto;border-radius:12px}.vseP .vlsn{flex:0 0 auto;display:flex;flex-direction:column;font-size:clamp(24px,3.6vh,40px);letter-spacing:0;line-height:1.25}' }; }
  return out; };
