/* g4l34/teach/_build.js — 四年級 第三、四課「📑 老師 上課 版」（2026-12-03 第七十一次；照 三年級 g3l34/teach/_build.js）
 *   TTS_MODELS=<模型資料夾> node g4l34/teach/_build.js      （沒有 新 句子 就 不用 模型）
 *
 * 字卡 引擎 ＝ G3 Unit 1 同 一套（sentences/_build_cards.js），資料 ＝ 這個 資料夾 的 _data.js。
 * 語音：照 G3 Unit 1 的 做法（HiFi-Captain、tools/audio_pack.js）收 每 一句、每 一個 字；
 *       **老師 自己 錄 的**（三年級 那 一份 g3l34/audio/t/_t.json：I you he she it we、I am、I’m、you are、you’re…）一律 播 老師 的，不 另外 做 電腦 語音。
 */
process.env.SITE_DIR = __dirname;
const fs = require('fs'), path = require('path');
const D = require('./_data');
const { pack, akey } = require('../../tools/audio_pack');
const T = require('../../sentences/_audio_collect').collect(D, null, null, require('./_tq_data.js'));   /* 第七十次：📝 複習題 5 題 的 語音 */

/* 比較 卡（cmp）：一行 一行 唸（空格 不 唸）＋ 每 一個 字（跟 g34/_audio.js 一樣） */
const spoken = tk => { const g = []; tk.forEach(t => { if (t.tight && g.length) g[g.length - 1] += t.en; else g.push(t.en); });
  return g.filter(x => /[A-Za-z]/.test(x.replace(/_+/g, ''))).join(' '); };
D.ALL.filter(c => c.type === 'cmp').forEach(c => c.rows.concat(c.ex || []).forEach(r => {
  T.push(spoken(r)); r.forEach((k, n) => { if (/[A-Za-z]/.test(k.en) && !k.blank) T.push(/^'/.test(k.en) && n ? r[n - 1].en + "'" + k.en.slice(1) : k.en); });
}));
/* 縮寫 變身（morph）：第 ① 拍 唸 上面（空格 不 唸）、第 ④ 拍 唸 下面 */
D.ALL.filter(c => c.type === 'morph').forEach(c => { T.push(spoken(c.a), c.say || spoken(c.b)); });

/* 第七十二次：🪄 魔法 變身 秀（show）：每 一種 寵物 的 直述句、問句＋Do */
D.ALL.filter(c => c.type === 'show' && c.pets).forEach(c => { T.push('Do'); c.pets.forEach(p => T.push('You have a ' + p[0] + '.', 'Do you have a ' + p[0] + '?')); });
/* 第七十三次：比較 卡 的 替換字、統整、否定、拉霸機、找碴（句子 清單 在 _more.js 的 SAY）＋ 每 一個 替換字 自己 */
D.MORE.SAY.forEach(x => T.push(x));
Object.keys(D.MORE.SUB).forEach(k => D.MORE.SUB[k].basic.concat(D.MORE.SUB[k].adv).forEach(w => T.push(w[0])));
/* 不會 唸 到 的 不 做：① 有 空格 的 整句（I am ______.：網頁 唸 的 是 I am）② 秒懂 重點 表 一整串（這一頁 一行 一行 唸，見 _data.js 的 FIX）*/
const focusJoin = new Set();
D.ALL.filter(c => c.type === 'focus' && c.rows.length > 1).forEach(c => { const s = c.rows.map(r => String(r[0]).replace(/[➜…]/g, ' '));
  focusJoin.add(akey(s.join(' '))); focusJoin.add(akey(s.join(', '))); });

/* 老師 的 錄音（男聲 的 地方 也 用 老師 的：網頁 先 查 'm:' 查不到 就 用 老師 的）*/
const TD = path.join(__dirname, '..', '..', 'g3l34', 'audio', 't'), TF = path.join(TD, '_t.json');
const TA = JSON.parse(fs.readFileSync(TF, 'utf8'));
const mine = t => !!TA[akey(String(t).replace(/^m:/, ''))];
const texts = T.filter(t => !/__/.test(String(t)) && !focusJoin.has(akey(String(t).replace(/^m:/, ''))) && !mine(t));

const AUD = path.join(__dirname, 'audio');
const r = pack({ texts, dir: AUD, lang: 'en', varName: 'AUD' });
const ap = path.join(AUD, 'aud.js'), tx = fs.readFileSync(ap, 'utf8'), M = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(tx)[1]);
Object.keys(TA).forEach(k => {
  if (!fs.existsSync(path.join(TD, TA[k][0]))) throw new Error('老師 錄音 不見了：' + TA[k][0]);
  M[k] = ['../../../g3l34/audio/t/' + TA[k][0], TA[k][1]];
});
const O = {}; Object.keys(M).sort().forEach(k => { O[k] = M[k]; });
fs.writeFileSync(ap, tx.slice(0, tx.indexOf('{')) + JSON.stringify(O) + ';\n');
console.log('老師 上課 版 語音：電腦 ' + r.total + ' 句（這次 新做 ' + r.made + '）＋ 老師 錄音 ' + Object.keys(TA).length + ' 個');

require('../../sentences/_build_cards');
