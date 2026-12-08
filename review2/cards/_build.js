/* review2/cards/_build.js — 四年級 Review 2 句型 字卡（2026-12-07 第七十九次，預覽）
 *   TTS_MODELS=<模型資料夾> node review2/cards/_build.js      （沒有 新 句子 就 不用 模型）
 * 字卡 引擎 ＝ G3 Unit 1／Review 1 同 一套（sentences/_build_cards.js），資料 ＝ 這個 資料夾 的 _data.js。
 * 語音：HiFi-Captain（tools/audio_pack.js）；老師 錄 的（g3l34/audio/t/_t.json）一律 播 老師 的。 */
process.env.SITE_DIR = __dirname;
const fs = require('fs'), path = require('path');
const D = require('./_data');
const { pack, akey } = require('../../tools/audio_pack');
const T = require('../../sentences/_audio_collect').collect(D, null, null, null);
const focusJoin = new Set();
D.ALL.filter(c => c.type === 'focus' && c.rows.length > 1).forEach(c => { const s = c.rows.map(r => String(r[0]).replace(/[➜…]/g, ' '));
  focusJoin.add(akey(s.join(' '))); focusJoin.add(akey(s.join(', '))); });
const TD = path.join(__dirname, '..', '..', 'g3l34', 'audio', 't'), TA = JSON.parse(fs.readFileSync(path.join(TD, '_t.json'), 'utf8'));
const mine = t => !!TA[akey(String(t).replace(/^m:/, ''))];
const texts = T.filter(t => !/__/.test(String(t)) && !focusJoin.has(akey(String(t).replace(/^m:/, ''))) && !mine(t));
/* 第七十九次 量測 抓到：字卡 收集 只 做「一次 換 一個」➜ She＋每 一個 替換字（She's black and white.）沒有 語音 ➜ 全部 組合 補 進來 */
const SB = D.SUB || require('./_data').SUBR2 || {}, opts = k => ((SB[k] || {}).basic || []).concat((SB[k] || {}).adv || []).map(o => o[0]);
opts('pnm').forEach(n => texts.push('His name is ' + n + '.', 'Her name is ' + n + '.'));
['He', 'She'].forEach(P => { opts('col').forEach(c => texts.push(P + "'s " + c + '.')); opts('lk').forEach(c => texts.push(P + ' likes ' + c + '.')); opts('cn').forEach(c => texts.push(P + ' can ' + c + '.')); });
const AUD = path.join(__dirname, 'audio');
const r = pack({ texts, dir: AUD, lang: 'en', varName: 'AUD' });
const ap = path.join(AUD, 'aud.js'), tx = fs.readFileSync(ap, 'utf8'), M = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(tx)[1]);
Object.keys(TA).forEach(k => { M[k] = ['../../../g3l34/audio/t/' + TA[k][0], TA[k][1]]; });
const O = {}; Object.keys(M).sort().forEach(k => { O[k] = M[k]; });
fs.writeFileSync(ap, tx.slice(0, tx.indexOf('{')) + JSON.stringify(O) + ';\n');
console.log('Review 2 字卡 語音：電腦 ' + r.total + ' 句（這次 新做 ' + r.made + '）＋ 老師 錄音 ' + Object.keys(TA).length + ' 個');
require('../../sentences/_build_cards');
/* 2026-12-07 第七十九次 老師：Review 2 登入 不用 密碼 */
{ const ip = path.join(__dirname, 'index.html'); let h = fs.readFileSync(ip, 'utf8'); if (!/<body[^>]*>/.test(h)) throw new Error('沒有 body'); if (h.indexOf('SCNOPW') < 0) h = h.replace(/<body([^>]*)>/, '<body$1><script>window.SCNOPW=1</script>'); fs.writeFileSync(ip, h); }
require('../_andika.js')();
