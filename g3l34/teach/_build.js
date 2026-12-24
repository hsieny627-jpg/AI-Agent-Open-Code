/* g3l34/teach/_build.js — 三年級 第三、四課「📑 老師 上課 版」（2026-12-03 第六十九次 第 2 點）
 *   TTS_MODELS=<模型資料夾> node g3l34/teach/_build.js      （沒有 新 句子 就 不用 模型）
 *
 * 字卡 引擎 ＝ G3 Unit 1 同 一套（sentences/_build_cards.js），資料 ＝ 這個 資料夾 的 _data.js。
 * 語音：照 G3 Unit 1 的 做法（HiFi-Captain、tools/audio_pack.js）收 每 一句、每 一個 字；
 *       **老師 自己 錄 的**（g3l34/audio/t/_t.json：I you he she it we、I am、I’m、you are、you’re…）一律 播 老師 的，不 另外 做 電腦 語音。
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
/* 第七十六次：🔍 找碴 大師 對 的 句子 */
D.SAY3.forEach(x => T.push(x));
D.ALL.filter(c => c.type === 'morph').forEach(c => { T.push(spoken(c.a), c.say || spoken(c.b)); });

/* 不會 唸 到 的 不 做：① 有 空格 的 整句（I am ______.：網頁 唸 的 是 I am）② 秒懂 重點 表 一整串（這一頁 一行 一行 唸，見 _data.js 的 FIX）*/
const focusJoin = new Set();
D.ALL.filter(c => c.type === 'focus' && c.rows.length > 1).forEach(c => { const s = c.rows.map(r => String(r[0]).replace(/[➜…]/g, ' '));
  focusJoin.add(akey(s.join(' '))); focusJoin.add(akey(s.join(', '))); });

/* 老師 的 錄音（男聲 的 地方 也 用 老師 的：網頁 先 查 'm:' 查不到 就 用 老師 的）*/
const TF = path.join(__dirname, '..', 'audio', 't', '_t.json');
const TA = JSON.parse(fs.readFileSync(TF, 'utf8'));
const mine = t => !!TA[akey(String(t).replace(/^m:/, ''))];
/* 第七十六次（明顯 錯誤）：am、is、are 播 老師 的 錄音（t2，下面）➜ 不 做 電腦 語音（以前 每 build 一次 就 重做 3 個 用不到 的 檔）*/
const T2W = new Set(['am', 'is', 'are']);
const XM = require('./_xm148.js');   /* 第一百四十八次：聖誕節 的 語音 用 聖誕創意卡 已經 有 的（xmas/au/），不 重做 */
const texts = T.filter(t => !XM.AUD[akey(String(t).replace(/^m:/, ''))]).filter(t => !/__/.test(String(t)) && !focusJoin.has(akey(String(t).replace(/^m:/, ''))) && !mine(t) && !T2W.has(akey(String(t))));

const AUD = path.join(__dirname, 'audio');
const r = pack({ texts, dir: AUD, lang: 'en', varName: 'AUD' });
const ap = path.join(AUD, 'aud.js'), tx = fs.readFileSync(ap, 'utf8'), M = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(tx)[1]);
Object.keys(TA).forEach(k => {
  if (!fs.existsSync(path.join(__dirname, '..', 'audio', 't', TA[k][0]))) throw new Error('老師 錄音 不見了：' + TA[k][0]);
  M[k] = ['../../audio/t/' + TA[k][0], TA[k][1]];
});
/* 2026-12-06 第七十三次（老師 上傳 am、is、are 錄音）：只 放 這 一頁（老師 上課 版；分頁 2「主詞＋是」的 單字 卡），g3l34/audio/t2/（頭尾 靜音 切掉）*/
[['am', 0.912], ['is', 0.912], ['are', 0.888]].forEach(x => { if (!fs.existsSync(path.join(__dirname, '..', 'audio', 't2', x[0] + '.mp3'))) throw new Error('老師 錄音 不見了：' + x[0]); M[x[0]] = ['../../audio/t2/' + x[0] + '.mp3', x[1]]; });
Object.keys(XM.AUD).forEach(k => { if (!M[k]) M[k] = XM.AUD[k]; });
const O = {}; Object.keys(M).sort().forEach(k => { O[k] = M[k]; });
fs.writeFileSync(ap, tx.slice(0, tx.indexOf('{')) + JSON.stringify(O) + ';\n');
console.log('老師 上課 版 語音：電腦 ' + r.total + ' 句（這次 新做 ' + r.made + '）＋ 老師 錄音 ' + Object.keys(TA).length + ' 個');

require('../../sentences/_build_cards');
