/* world1/_gy.js — 不發音的字母 ＝ 灰色（老師 2026-12-26 訊息 67：「打出的英文單字當中，如果有字母不發音，該字母請用灰色呈現。例如 sword 的 w」）
   mask('sword') ➜ '.x...'（x ＝ 灰）。資料 ＝ 全站的發音表 lesson/_zy.js（'e:-' ＝ 不發音），查不到的字寫在下面 GX；都沒有 ➜ build 失敗。
   兩個字母一個聲音，照老師以前定的（phonics/CLAUDE.md「顏色」、第一百一十三次 11-(2)）：ck 的 c、ai ay ee ea oa ow（唸名字的）第二個、au aw 第二個 ＝ 灰；igh 的 gh ＝ 灰；th sh ch ng oo ll bb… ＝ 兩個一起唸，不灰 */
const Z = require('../lesson/_zy.js');
const GX = {   /* 跟 CMU 美式字典比過 */
  sword: 's:S w:- o:AO r:RC d:D', hole: 'h:HH o:OW l:L e:-', horses: 'h:HH o:AO r:RC s:S e:IH s:Z', beam: 'b:B ea:IY m:M', fire: 'f:F i:AY r:RC e:-', claws: 'c:K l:L aw:AO s:Z', power: 'p:P ow:AW e:AH0 r:RC', ball: 'b:B a:AO ll:L', cannon: 'c:K a:AE nn:N o:AH0 n:N', laser: 'l:L a:EY s:Z e:AH0 r:RC', super: 's:S u:UW p:P e:AH0 r:RC', fireball: 'f:F i:AY r:RC e:- b:B a:AO ll:L',
  battle: 'b:B a:AE tt:T l:AH0+L e:-', monster: 'm:M o:AA n:N s:S t:T e:AH0 r:RC', round: 'r:R ou:AW n:N d:D', rewind: 'r:R e:IY w:W i:AY n:N d:D', hits: 'h:HH i:IH t:T s:S', hit: 'h:HH i:IH t:T', nova: 'n:N o:OW v:V a:AH0', watch: 'w:W a:AA tch:CH', hold: 'h:HH o:OW l:L d:D', follow: 'f:F o:AA ll:L ow:OW', let: 'l:L e:EH t:T', here: 'h:HH e:IH r:RC e:-', wow: 'w:W ow:AW'
};
const NAMEV2 = { ai: 'EY', ay: 'EY', ee: 'IY', ea: 'IY', oa: 'OW', ow: 'OW' };
function mk(l, p) {   /* 一組字母、一個聲音 ➜ 灰的位置 */
  if (p === '-') return 'x'.repeat(l.length); const b = p.replace(/\d/g, '');
  if (l === 'ck') return 'x.'; if (l === 'tch') return 'x..'; if (l === 'wh') return '.x'; if (l === 'igh') return '.xx'; if (l === 'eigh') return '..xx'; if (/^(au|aw)$/.test(l) && b === 'AO') return '.x'; if (NAMEV2[l] === b) return '.x'; if (l === 'ea' && b === 'EH') return '.x'; return '.'.repeat(l.length);
}
const miss = new Set();
function base(w) { const k = w.toLowerCase(); if (!k) return ''; const g = GX[k] ? GX[k].split(' ').map(t => t.split(':')) : Z.W[k] ? Z.W[k].g.split(' ').map(t => { const i = t.indexOf(':'); return [t.slice(0, i), t.slice(i + 1)]; }) : (() => { let q = null; try { q = Z.zy(k); } catch (e) { } return q && q.map(o => [o.l, o.k === 'x' ? '-' : '?' + o.l]); })(); if (!g) { miss.add(w); return '.'.repeat(w.length); } const m = g.map(q => q[1][0] === '?' ? mk(q[0].toLowerCase(), guess(q[0].toLowerCase())) : mk(q[0].toLowerCase(), q[1])).join(''); if (m.length !== w.length) throw new Error('長度不對：' + w + ' ' + m); return m; }
const guess = l => NAMEV2[l] || (/^(au|aw)$/.test(l) ? 'AO' : l === 'igh' ? 'AY' : 'Q');
const TAIL = { s: '.', m: '.', re: '.x', t: '.', d: '.', ll: '..', ve: '.x' };
function mask(word) {
  return String(word).split(' ').map(one => { const m = /^([A-Za-z]*)(?:([’'])([A-Za-z]+))?([.,?!]*)$/.exec(one); if (!m) return '.'.repeat(one.length); let o = base(m[1]); if (m[2]) { if (!TAIL[m[3].toLowerCase()]) throw new Error('縮寫沒有寫：' + one); o += '.' + TAIL[m[3].toLowerCase()]; } return o + '.'.repeat(m[4].length); }).join('.');
}
module.exports = { mask, miss, GX };
if (require.main === module) { process.argv.slice(2).forEach(w => console.log(w, mask(w))); if (miss.size) console.log('查不到', [...miss].join(' ')); }
