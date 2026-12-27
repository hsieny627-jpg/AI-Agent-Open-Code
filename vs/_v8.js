/* vs/_v8.js — 🏁 母音家族 5 個「25 題 次第闖關」（phonics/_vow8_bank.js）➜ ⚔️ 左右對戰（2026-12-28 第一百五十次；老師訊息 113、115、116＋永久規則「所有學習遊戲都要能套用左右對戰」）
 * 主題 phv81～phv85，三、四年級都有。次第跟拼音地圖的 5 個闖關一樣：1➜2➜3➜複習｜4➜5➜6➜複習｜大複習 1～6｜7➜8➜複習｜總複習 1～8。
 * 「第幾題」＝ 題庫的題號（q.id，不會變）。sqp ＝ 照順序、由易到難，老師選 10／15／20／25 題都會從第一個家族走到複習（vs/_vs.js pickFam）。
 * 規則：聽力題（ls mt mv mp）沒有圖、沒有中文、兩邊聽同一題；選項下面不放中文；答完才有中文。 */
'use strict';
const fs = require('fs'), path = require('path');
module.exports = ({ mk, esc, ERR, ROOT, css }) => {
  const B = require('../phonics/_vow8_bank.js'), TT = JSON.parse(fs.readFileSync(path.join(ROOT, 'phonics', 'map.html'), 'utf8').match(/,TT=(\{.*?\}),REALC=/)[1]);
  Object.assign(TT, { ear: { zh: 'ㄦ', sup: '一', kk: 'ɪr' }, air: { zh: 'ㄦ', sup: 'ㄝ', kk: 'ɛr' } });
  const zt = t => { const o = TT[t]; if (!o) { ERR.push('母音闖關 ➜ ⚔️ 沒有這個聲音的注音：' + t); return t; } return (o.sup || '') + o.zh; };
  const AU = c => { if (!fs.existsSync(path.join(ROOT, 'phonics', 'au', c + '.mp3'))) ERR.push('母音闖關 ➜ ⚔️ 沒有語音：' + c); return ['../phonics/au/' + c + '.mp3', 1]; };
  /* 拆字 ➜ 英文字：'f.a!=ai.d.e~' ➜ fade */
  const word = sp => sp.replace(/!?=[a-z0-9]+/g, '').replace(/[.~!|]/g, '');
  const tile = t => { const o = TT[t] || { zh: t }; zt(t); return '<span class="vzy"><span class="zv"><b>' + o.zh + (o.sup ? '<sup>' + o.sup + '</sup>' : '') + '</b><small>/' + o.kk + '/</small></span></span>'; };
  const L = x => '<b class="vazL">' + esc(x) + '</b>', ask = h => '<div class="vask">' + h + '</div>', SAY = '<div class="vlsn">🔊 🔊</div>', big = h => '<div class="vword">' + h + '</div>';
  const why = s => s.replace(/\{(\w+)\}/g, (m, t) => zt(t)), wz = s => why(s).replace(/ ➜ 唸/, ' ➜ 唸');
  /* 一種寫法 ➜ 它的聲音（說明用：你的 ow ＝ ㄝㄠ）*/
  const sndOf = k => { const R = B.R[k] || B.R[k + ' ']; return R ? zt(R[0]) : ''; };
  const Q = {}; B.all.forEach(q => {
    const w = word(q.sp || ''), zh = q.zh || '', o = q.o, oh = q.ot === 'T' ? o.map(tile) : o.map(L), ot = q.ot === 'T' ? o.map(zt) : o.slice(); let t, gl = [{ au: AU(q.say), t: [[w, zh]] }], ls = 0, key = '';
    if (q.k === 'ls') { ls = 1; t = ask('🎧 聽聲音 ➜ <span class="nbk">是<b>哪一種寫法</b>？</span>') + SAY; gl = [{ au: AU(q.au), t: [[o[0], zt(B.all[q.id].au.slice(2))]] }].concat(gl); }
    else if (q.k === 'mv') { ls = 1; t = ask('🎧 聽這個字 ➜ <span class="nbk">母音是<b>哪一種寫法</b>？</span>') + SAY; }
    else if (q.k === 'mt') { ls = 1; t = ask('🎧 聽這個字 ➜ <span class="nbk">母音是<b>哪一個聲音</b>？</span>') + SAY; }
    else if (q.k === 'mp') { ls = 1; t = ask('🎧 聽 ➜ 選<b>聽到的字</b>') + SAY; }
    else if (q.k === 'lt') t = ask('👀 紅色的字母，<span class="nbk">是<b>什麼聲音</b>？</span>') + big(/^all/.test(q.q) ? '<b class="vhv">a</b>ll' : /^ong/.test(q.q) ? '<b class="vhv">o</b>ng' : '<b class="vhv">' + esc(q.q.replace(/ 是什麼聲音？$/, '').trim()) + '</b>');
    else if (q.k === 'tx') t = ask('👀 紅色的字母，<span class="nbk">是<b>什麼聲音</b>？</span>') + big(esc(q.w.slice(0, q.hl[0])) + '<b class="vhv">' + esc(q.w.slice(q.hl[0], q.hl[0] + q.hl[1])) + '</b>' + esc(q.w.slice(q.hl[0] + q.hl[1])));
    else if (q.k === 'sw') t = ask('👀 <b>哪一種寫法</b>，<span class="nbk">唸這個聲音？</span>') + big(tile(q.tile));
    else if (q.k === 'ss') t = ask('👀 哪一個字，<span class="nbk"><b>母音聲音一樣</b>？</span>') + big(esc(q.cmp));
    else if (q.k === 'dm') t = ask('👀 哪一個字的 <b class="vhv">' + esc(q.l) + '</b>，<span class="nbk">唸得<b>不一樣</b>？</span>');
    else { ERR.push('母音闖關 ➜ ⚔️ 不認得的題型 ' + q.k); return; }
    const W = why(q.why), x = mk({ t, o: oh, ot, f: q.f + q.k, gl, az: w + '（' + zh.replace(/ /g, '') + '）：' + W, ae: w, why: W, i: q.id });
    if (ls) x.ls = 1; if (q.ot === 'T') x.pk = 'zy'; x.au = (ls ? AU(q.au) : AU(q.say))[0];
    /* 選錯的時候，說「你選的」是什麼 */
    x.h = o.map((y, j) => { if (!j) return ''; if (q.ot === 'L') { const s = sndOf(y); return (s ? '你的 ' + y + ' ＝ ' + s + ' ✖ ' : '') + '➜ ' + W; } if (q.ot === 'T') return '你的 ' + zt(y) + ' ✖ ➜ ' + W; return '你的 ' + y + ' ✖ ➜ ' + W; });
    if (/undefined|\{/.test(x.h.join('') + x.az + t)) ERR.push('母音闖關 ➜ ⚔️ 第 ' + q.id + ' 題的文字有錯');
    Object.defineProperty(x, 'qt', { value: q.k === 'sw' ? '哪一種寫法，唸 ' + zt(q.tile) + '？' : why(q.q) }); Object.defineProperty(x, 'hb', { value: W }); (Q[q.f] = Q[q.f] || []).push(x); });
  const ty = f => [...new Set((Q[f] || []).map(q => q.f.replace(/^\d+/, '')))], any = (F, K) => { const r = []; F.forEach(f => K.forEach(k => { if (ty(f).includes(k)) r.push(f + k); })); if (!r.length) ERR.push('母音闖關 ➜ ⚔️ 這一格沒有題目：' + F + ' ' + K); return r.length === 1 ? r[0] : r; };
  const fam = f => (f === 4 ? ['ls', 'tx', 'tx', 'mt', 'mt', 'mp'] : ['ls', 'lt', 'tx', 'tx', 'mv', 'mp']).map(k => any([f], [k])), rev = (R, F) => [any([R], ['sw']), any(F, ['tx']), any([R], ['ss']), any([R], ['dm']), any(F, ['mv', 'mt']), any(F, ['mv', 'mt']), any(F, ['mp'])];
  const BIG = (R, F) => { const h = Math.ceil(F.length / 2), A = F.slice(0, h), Z = F.slice(h), RV = R.filter(r => r !== 12); return [any(A, ['ls']), any(Z, ['ls']), any(RV, ['sw']), any(A, ['tx']), any(Z, ['tx']), any(A, ['lt']), any(Z, ['lt']), any(RV, ['ss']), any(RV, ['ss']), any([12], ['dm']), any(A, ['tx']), any(Z, ['tx']), any(RV, ['sw']), any(A, ['mv', 'mt']), any(Z, ['mv', 'mt']), any(RV, ['ss']), any([12], ['dm']), any(A, ['mv', 'mt']), any(Z, ['mv', 'mt']), any(RV, ['dm']), any(A, ['mp']), any(Z, ['mp']), any(A, ['mv', 'mt']), any(Z, ['mv', 'mt']), any(F, ['mp'])]; };
  const T = [
    ['①　家族 1 ➜ 2 ➜ 3 ➜ 複習', [1, 2, 3, 9], [].concat(fam(1), fam(2), fam(3), rev(9, [1, 2, 3]))],
    ['②　家族 4 ➜ 5 ➜ 6 ➜ 複習', [4, 5, 6, 10], [].concat(fam(4), fam(5), fam(6), rev(10, [4, 5, 6]))],
    ['③　大複習 1～6', [1, 2, 3, 4, 5, 6, 9, 10, 12], BIG([9, 10, 12], [1, 2, 3, 4, 5, 6])],
    ['④　家族 7 ➜ 8 ➜ 複習', [7, 8, 11], [].concat(['ls', 'ls', 'lt', 'tx', 'tx', 'mv', 'mv', 'mp', 'tx'].map(k => any([7], [k])), ['ls', 'ls', 'lt', 'tx', 'tx', 'mv', 'mv', 'mp', 'tx'].map(k => any([8], [k])), rev(11, [7, 8]))],
    ['⑤　總複習 1～8', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], BIG([9, 10, 11, 12], [1, 2, 3, 4, 5, 6, 7, 8])]];
  T.forEach(t => { if (t[2].length !== 25) ERR.push('母音闖關 ➜ ⚔️ ' + t[0] + ' 不是 25 格：' + t[2].length); });
  const CSS = (css || '') + '.nbk{display:inline-block}.vh.fb{word-break:keep-all}.vhv{color:#E0142F;font-weight:inherit}.vh:not(.fb) .vq .vword{font-size:clamp(40px,8vh,88px);line-height:1.34}.vh:not(.fb) .vq .vword .vzy{font-size:.72em;margin-top:.12em}.vh.q1 .vq .vword,.vh.q2 .vq .vword,.vh.q3 .vq .vword{font-size:clamp(34px,6vh,64px)}';
  return T.map((t, n) => ({ k: 'phv8' + (n + 1), nm: '🏁 母音 25 題 ' + t[0], qs: [].concat(...t[1].map(f => Q[f] || [])), seq: t[2], sqp: 1, max: 25, mix: 1, css: CSS }));
};
