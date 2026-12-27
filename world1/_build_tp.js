/* node world1/_build_tp.js ➜ world1/gyt.js：老師選的題目（⚔️ 的主題檔 vs/t/）裡每一個英文字，哪幾個字母不發音（灰色）。
   題目改了 ➜ 重跑一次（world1/_verify_topic.js 會抓沒重跑的）。k ＝ 有發音資料的字、g ＝ 有灰色字母的字。
   選項裡有查不到的字（拼錯的選項 shi、tiem）➜ 遊戲那一題全部不標灰色，不然看灰色就知道答案。 */
const fs = require('fs'), path = require('path'), GM = require('./_gy.js'), T = path.join(__dirname, '../vs/t');
exports.make = function () {
  const S = new Set(), add = t => String(t || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/['‘]/g, '’').replace(/[A-Za-zé]+(?:’[a-z]+)?/g, x => { if (x.length > 1) S.add(x.toLowerCase()); return x; });
  fs.readdirSync(T).filter(f => /^[34]_.*\.js$/.test(f)).forEach(f => new Function('VST', 'window', 'document', fs.readFileSync(path.join(T, f), 'utf8'))(d => { if (!d.qs || d.enc) return; d.qs.forEach(q => { add(q.t); (q.o || []).forEach(add); (q.ot || []).forEach(add); add(q.ae); (q.ag || []).forEach(x => add(x[0])); (q.gl || []).forEach(g => (g.t || []).forEach(x => add(x[0]))); (q.dg ? q.dg.w : []).forEach(x => add(x[0])); }); }, {}, {}));
  const k = [], g = {}; [...S].sort().forEach(w => { GM.miss.clear(); let m = ''; try { m = GM.mask(w); } catch (e) { return; } if (GM.miss.size) return; k.push(w); if (/x/.test(m)) g[w] = m; }); GM.miss.clear(); k.push('’re', 'tcg'); g['’re'] = '..x';   /* 解碼的題目把 You’re 拆成兩塊 */
  return '/* 自動產生：node world1/_build_tp.js（不要手改）*/\nwindow.W1GYT={k:' + JSON.stringify(' ' + k.join(' ') + ' ') + ',\ng:' + JSON.stringify(g) + '};\n';
};
if (require.main === module) { const s = exports.make(); fs.writeFileSync(path.join(__dirname, 'gyt.js'), s); console.log('✅ gyt.js', s.length, '字'); }
