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
require('../../lesson/_sstruct.js').SAYS.forEach(x => T.push(x));   /* 第七十九次 句子 結構 的 秘密 */
/* 第七十四次 老師 6：🎰 拉霸機 一段 一段 的 美式 語音（Pikachu is｜reading｜in the kitchen｜in Japan）＝ lesson/_gx.js chunks() 同 一個 切法 */
D.ALL.filter(c => c.type === 'show' && c.fn === 'gxslot').forEach(c => { const R = c.reel;
  R[0].forEach(x => T.push(x[0] + ' is')); R[1].forEach(x => T.push(x[0])); R[2].forEach(x => T.push((x[3] ? x[3] + ' ' : '') + x[0])); R[3].forEach(x => T.push('in ' + x[0])); });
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
/* 2026-12-07 第七十八次 老師：替換字 3 外表「He is tall.」is 的 s 幾乎 聽不到 ➜ 外表 8 個 字 的 句子：is 和 後面 分開 做 再 接（tools/tts_gen.py 的 ¶）*/
const IS78 = /^(he|she|emma|my father|my dad|it) is (tall|short|thin|strong|cute|big|small|young)\.$/;
const r = pack({ texts, dir: AUD, lang: 'en', varName: 'AUD', /* 2026-12-07 第七十九次 老師 P78：都 用 舊 的（¶ 拿掉；My dad 8 句 照 舊 的 做法 重做）*/ });
const ap = path.join(AUD, 'aud.js'), tx = fs.readFileSync(ap, 'utf8'), M = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(tx)[1]);
Object.keys(TA).forEach(k => {
  if (!fs.existsSync(path.join(TD, TA[k][0]))) throw new Error('老師 錄音 不見了：' + TA[k][0]);
  M[k] = ['../../../g3l34/audio/t/' + TA[k][0], TA[k][1]];
});
const O = {}; Object.keys(M).sort().forEach(k => { O[k] = M[k]; });
fs.writeFileSync(ap, tx.slice(0, tx.indexOf('{')) + JSON.stringify(O) + ';\n');
console.log('老師 上課 版 語音：電腦 ' + r.total + ' 句（這次 新做 ' + r.made + '）＋ 老師 錄音 ' + Object.keys(TA).length + ' 個');

/* 2026-12-06 第七十四次 老師 5：#t0 縮寫等式 50 張 ➜ 目次 分 群組（tg）＋ 短 名字（tl）；sentences/_build_cards.js 看到 tg 才 分 群組 */
(function () { var last = '⚖️ 縮寫 比較', TB = D.TABS1[0].cards;
  var R = [[/^替換字/, '🔁 替換字 1～7（說 更多 句子）'], [/^統整：/, '📋 統整：I’m／You’re／He’s…'], [/祕笈/, '📜 縮寫 祕笈'],
    [/^don’t|^don't|Are you|變 問句/, '❓ don’t、問句'], [/^🚫 否定/, '🚫 否定：not'], [/^🚫|don’t ⚖️ doesn’t/, '🚫 not ⚖️ don’t／doesn’t'], [/^🧩/, '🧩 統整＋🎰 拉霸機']];
  TB.forEach(function (c, n) {
    if (c.type === 'morph') { last = /don/.test(JSON.stringify(c.b)) ? '❓ don’t、問句' : '⚡ 縮寫 魔法（Where’s、I’m、You’re、He’s、She’s）';
      var pl = function (x) { return (Array.isArray(x) ? x.map(function (k) { return k.en || ''; }).join(' ') : String(x)).replace(/_+/g, '').replace(/\s+([?.,])/g, '$1').replace(/[?.]$/, '').replace(/\s+/g, ' ').replace(/ (['’])/g, '$1').trim(); };
      c.tl = pl(c.a) + ' ➜ ' + pl(c.b); }
    else if (c.type === 'show' && c.sst) { last = '🧩 句子 結構 的 秘密'; c.tl = c.sstl; }
    else if (c.type === 'show') { last = '🧩 統整＋🎰 拉霸機'; c.tl = '🎰 句型 拉霸機'; }
    else if (c.title) { var t = String(c.title); R.some(function (r) { if (r[0].test(t)) { last = r[1]; return true; } }); c.tl = t.replace(/^(替換字 \d+)：(.*?)（.*）$/, '$1：$2').replace(/^(🧩 )?統整：/, '').replace(/^🚫 否定：/, '').replace(/^🚫 /, ''); }
    c.tg = last; });
})();
require('../../sentences/_build_cards');
