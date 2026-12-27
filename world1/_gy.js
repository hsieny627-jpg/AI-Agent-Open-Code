/* world1/_gy.js — 不發音的字母 ＝ 灰色（老師 2026-12-26 訊息 67：「打出的英文單字當中，如果有字母不發音，該字母請用灰色呈現。例如 sword 的 w」）
   mask('sword') ➜ '.x...'（x ＝ 灰）。資料 ＝ 全站的發音表 lesson/_zy.js（'e:-' ＝ 不發音），查不到的字寫在下面 GX；都沒有 ➜ build 失敗。
   兩個字母一個聲音，照老師以前定的（phonics/CLAUDE.md「顏色」、第一百一十三次 11-(2)）：ck 的 c、ai ay ee ea oa ow（唸名字的）第二個、au aw 第二個 ＝ 灰；igh 的 gh ＝ 灰；th sh ch ng oo ll bb… ＝ 兩個一起唸，不灰 */
const Z = require('../lesson/_zy.js');
const GX = {   /* 跟 CMU 美式字典比過 */
  sword: 's:S w:- o:AO r:RC d:D', hole: 'h:HH o:OW l:L e:-', horses: 'h:HH o:AO r:RC s:S e:IH s:Z', beam: 'b:B ea:IY m:M', fire: 'f:F i:AY r:RC e:-', claws: 'c:K l:L aw:AO s:Z', power: 'p:P ow:AW e:AH0 r:RC', ball: 'b:B a:AO ll:L', cannon: 'c:K a:AE nn:N o:AH0 n:N', laser: 'l:L a:EY s:Z e:AH0 r:RC', super: 's:S u:UW p:P e:AH0 r:RC', fireball: 'f:F i:AY r:RC e:- b:B a:AO ll:L',
  battle: 'b:B a:AE tt:T l:AH0+L e:-', monster: 'm:M o:AA n:N s:S t:T e:AH0 r:RC', round: 'r:R ou:AW n:N d:D', rewind: 'r:R e:IY w:W i:AY n:N d:D', hits: 'h:HH i:IH t:T s:S', hit: 'h:HH i:IH t:T', nova: 'n:N o:OW v:V a:AH0', watch: 'w:W a:AA tch:CH', hold: 'h:HH o:OW l:L d:D', follow: 'f:F o:AA ll:L ow:OW', let: 'l:L e:EH t:T', here: 'h:HH e:IH r:RC e:-', wow: 'w:W ow:AW',
  /* 2026-12-27 老師選的題目用到的字（縮寫前面的那一半 don isn aren doesn 也寫在這裡）*/
  don: 'd:D o:OW n:N', isn: 'i:IH s:Z n:AH0+N', aren: 'a:AA r:RC e:- n:N', doesn: 'd:D o:AH e:- s:Z n:AH0+N', can: 'c:K a:AE n:N', were: 'w:W e:ER r:- e:-', their: 'th:DH ei:EH r:RC', its: 'i:IH t:T s:S', whose: 'w:- h:HH o:UW s:Z e:-', has: 'h:HH a:AE s:Z', hers: 'h:HH er:ER s:Z', or: 'o:AO r:RC',
  rosa: 'r:R o:OW s:Z a:AH0', victor: 'v:V i:IH c:K t:T o:AH0 r:RC', ricky: 'r:R i:IH ck:K y:IY', nancy: 'n:N a:AE n:N c:S y:IY', andy: 'a:AE n:N d:D y:IY', gina: 'g:JH i:IY n:N a:AH0', olivia: 'o:OW l:L i:IH v:V i:IY a:AH0', brian: 'b:B r:R i:AY a:AH0 n:N', simon: 's:S i:AY m:M o:AH0 n:N', hannah: 'h:HH a:AE nn:N a:AH0 h:-', vivian: 'v:V i:IH v:V i:IY a:AH0 n:N',
  change: 'ch:CH a:EY n:N g:JH e:-', drink: 'd:D r:R i:IH n:NG k:K', even: 'e:IY v:V e:IH n:N', twenty: 't:T w:W e:EH n:N t:T y:IY', sixty: 's:S i:IH x:K+S t:T y:IY', find: 'f:F i:AY n:N d:D', meet: 'm:M ee:IY t:T', yourself: 'y:Y o:AO u:- r:RC s:S e:EH l:L f:F', halloween: 'h:HH a:AE ll:L o:AH0 w:W ee:IY n:N', halloweens: 'h:HH a:AE ll:L o:AH0 w:W ee:IY n:N s:Z', afternoon: 'a:AE f:F t:T e:AH0 r:RC n:N oo:UW n:N', morning: 'm:M o:AO r:RC n:N i:IH ng:NG', sorry: 's:S o:AA rr:R y:IY',
  apple: 'a:AE pp:P l:AH0+L e:-', banana: 'b:B a:AH0 n:N a:AE n:N a:AH0', cookie: 'c:K oo:UH k:K i:IY e:-', egg: 'e:EH gg:G', carrot: 'c:K a:AE rr:R o:AH0 t:T', bone: 'b:B o:OW n:N e:-', cheeses: 'ch:CH ee:IY s:Z e:IH s:Z', grasses: 'g:G r:R a:AE ss:S e:IH s:Z', rabbits: 'r:R a:AE bb:B i:IH t:T s:S', birds: 'b:B ir:ER d:D s:Z', turtles: 't:T ur:ER t:T l:AH0+L e:- s:Z', doctors: 'd:D o:AA c:K t:T o:AH0 r:RC s:Z', bath: 'b:B a:AE th:TH', bathrooms: 'b:B a:AE th:TH r:R oo:UW m:M s:Z', tee: 't:T ee:IY', trick: 't:T r:R i:IH ck:K', treat: 't:T r:R ea:IY t:T', treating: 't:T r:R ea:IY t:T i:IH ng:NG'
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
