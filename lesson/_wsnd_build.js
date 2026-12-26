/* lesson/_wsnd_build.js — 2026-12-24 第一百五十次（老師：「單字秒懂頁：單字完全沒有發音，點選〔再聽一次〕也沒有單字的發音。」）
 * 做 lesson/wsnd.js ＝ 全站共用的「整個字」美式錄音表（window.WPSND），秒懂頁（lesson/_wpop.js 的 speak）用：
 *   那一頁自己沒有這個字的錄音（或那一頁根本沒有 say()）➜ 查這一張表 ➜ 一定有聲音。
 * 只收「全站已經有的錄音」，不重做；全站都沒有的字才用 HiFi-Captain 女聲新做，放在 lesson/wau/。
 * 同一個字有很多個檔的時候選哪一個：老師的錄音 ➜ tools/wsnd_pick.py 讓電腦聽寫，第一個聽對的（記在 lesson/_wsnd_pick.json）➜ 照 DIRS 的順序。
 * 用法：
 *   node lesson/_wsnd_build.js cand > cand.json                               （印出每個字的候選錄音）
 *   TTS_MODELS=<模型> python3 -I tools/wsnd_pick.py cand.json lesson/_wsnd_pick.json   （電腦聽一遍，挑聽得對的）
 *   TTS_MODELS=<模型> node lesson/_wsnd_build.js                               （缺的字做新語音＋寫 lesson/wsnd.js）
 * ⚠ 檔名不可以底線開頭：GitHub Pages 不送（第一百四十二次的教訓；lesson/zyall.js 就是這樣線上 404）。 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), rd = f => JSON.parse((/=\s*(\{[\s\S]*\});/.exec(fs.readFileSync(path.join(ROOT, f), 'utf8')) || [0, '{}'])[1]);
const ok = p => fs.existsSync(path.join(ROOT, p));
/* 查表的順序（前面的先用；review2/cards 有老師請我重做過的 toys、sit）*/
const DIRS = ['review2/cards/audio', 'g3l34/teach/audio', 'g4l34/teach/audio', 'review2/st', 'review2/audio', 'sentences/audio', 'G3 - L1 + L2/audio', 'g34/audio', 'midterm/audio', 'midterm/audio/s', 'g3mid/audio/w', 'g3mid/audio/rvw', 'midterm/audio/rvw',
  'review1/audio', 'dream/audio', 'g4l34/audio', 'g3l34/audio', 'xmas/au', 'words/audio/en', 'lesson/wau'];
const TEACH = {};   /* 老師自己錄的字（一定用這個）*/
['is', 'am', 'are'].forEach(w => { TEACH[w] = 'phonics/au/tw_' + w + '.mp3'; });
fs.readdirSync(path.join(ROOT, 'g3l34/audio/t')).filter(f => /\.mp3$/.test(f)).forEach(f => { const b = f.slice(0, -4), CT = { hes: "he's", im: "i'm", its: "it's", shes: "she's", theyre: "they're", were: "we're", youre: "you're" }; TEACH[CT[b] || b.replace(/_/g, ' ')] = 'g3l34/audio/t/' + f; });
TEACH.hat = 'phonics/au/az_hat.mp3';
/* 要有聲音的字 ＝ 秒懂頁查得到的全部字（lesson/_zy.js＋phonics/_book.js）＋縮寫＋全站網頁自己帶的字典（window.ZYMAP）＋每一個字都查得到的片語 */
function need() {
  const Z = require('./_wrongzoom.js').words(), S = new Set();
  Object.keys(Z).forEach(k => S.add(k));
  const walk = d => { for (const f of fs.readdirSync(d)) { if (f === 'node_modules' || f === '.git' || f === 'listen') continue; const p = path.join(d, f), st = fs.statSync(p); if (st.isDirectory()) { walk(p); continue; } if (!/\.html$/.test(f)) continue;
    const s = fs.readFileSync(p, 'utf8'); const re = /window\.ZYMAP=Object\.assign\(window\.ZYMAP\|\|\{\},(\{[\s\S]*?\})\);/g; let m; while ((m = re.exec(s))) { try { Object.keys(JSON.parse(m[1])).forEach(k => S.add(k)); } catch (e) {} } const m2 = /window\.ZYMAP=(\{[\s\S]*?\});/.exec(s); if (m2) { try { Object.keys(JSON.parse(m2[1])).forEach(k => S.add(k)); } catch (e) {} } } };
  walk(ROOT);
  ["he's", "she's", "it's", "i'm", "you're", "we're", "they're", "who's", "what's", "where's", "how's", "that's", "isn't", "aren't", "don't", "doesn't", "didn't", "can't", "won't", "let's", "wasn't", "i'll", "you'll", "we'll", "he'll", "she'll", "it'll", "i've", "you've", "we've", "there's"].forEach(k => S.add(k));
  const out = new Set(); S.forEach(k => { const w = String(k).toLowerCase().replace(/’/g, "'"); if (/^[a-z][a-z' \-]*$/.test(w)) out.add(w); });
  return out;
}
function cands() {
  const W = need(), C = {}, put = (k, p) => { (C[k] = C[k] || []); if (!C[k].includes(p)) C[k].push(p); };
  DIRS.forEach(d => { if (!ok(d + '/aud.js')) return; const t = rd(d + '/aud.js'); Object.keys(t).forEach(k => {
    if (!/^[a-z][a-z' \-]*$/.test(k)) return; const p = path.posix.normalize(d + '/' + t[k][0]); if (!ok(p)) return;
    if (W.has(k)) put(k, p); else if (/[ \-]/.test(k) && k.split(/[ \-]+/).length <= 3 && k.split(/[ \-]+/).every(x => W.has(x))) put(k, p); }); });
  const pre = (d, x) => fs.readdirSync(path.join(ROOT, d)).filter(f => f.startsWith(x) && /\.mp3$/.test(f)).forEach(f => { const k = f.slice(x.length, -4).toLowerCase().replace(/_/g, ' '); if (W.has(k)) put(k, d + '/' + f); });
  ['az_', 'bk_', 'cx_', 'x_', 'xr_', 'go_', 'sy_'].forEach(x => pre('phonics/au', x)); pre('reading/au/w', ''); pre('spell/au', ''); pre('review2/last/wd', '');   /* Review 2 最後一句的字；I’ll、You’ve 這種縮寫檔名是 i_ll、you_ve */
  fs.readdirSync(path.join(ROOT, 'review2/last/wd')).forEach(f => { const m = /^([a-z]+)_(ll|ve|s)\.mp3$/.exec(f), k = m && m[1] + "'" + m[2]; if (k && W.has(k)) put(k, 'review2/last/wd/' + f); });
  return { W, C };
}
if (require.main === module) {
  const { W, C } = cands();
  if (process.argv[2] === 'cand') { const o = {}; Object.keys(C).sort().forEach(k => { if (!TEACH[k]) o[k] = C[k]; }); process.stdout.write(JSON.stringify(o)); process.exit(0); }
  const PF = path.join(__dirname, '_wsnd_pick.json'), PK = fs.existsSync(PF) ? JSON.parse(fs.readFileSync(PF, 'utf8')) : {};
  /* 全站都沒有錄音的字 ➜ 新做（名字、縮寫也做）*/
  const miss = [...W].filter(k => !TEACH[k] && !(C[k] || []).filter(p => !p.startsWith('lesson/wau/')).length && !/^'/.test(k) && k.length > 1);
  const FORCE = Object.keys(PK).filter(k => PK[k] === 'new' && !miss.includes(k)), mk = miss.concat(FORCE).sort();
  if (mk.length) { const AP = require('../tools/audio_pack.js'); const r = AP.pack({ texts: mk, dir: path.join(__dirname, 'wau'), varName: 'WPNEW', speak: s => ({ pe: 'P E', pac: 'pack' }[s] || s) }); console.log('新做的字 ' + r.total + ' 個（這次做 ' + r.made + '）'); }
  const T = mk.length ? rd('lesson/wau/aud.js') : {}, D = [], M = {}, bad = [];
  [...new Set([...Object.keys(TEACH), ...Object.keys(C), ...mk])].sort().forEach(k => {
    const p = TEACH[k] || (T[k] ? 'lesson/wau/' + T[k][0] : (PK[k] && PK[k] !== 'new' && ok(PK[k]) ? PK[k] : (C[k] || [])[0]));
    if (!p || !ok(p)) { bad.push(k); return; } const dir = path.posix.dirname(p) + '/'; let i = D.indexOf(dir); if (i < 0) { D.push(dir); i = D.length - 1; } M[k] = [i, path.posix.basename(p, '.mp3')]; });
  const no = [...W].filter(k => !M[k] && !/^'/.test(k) && k.length > 1); if (bad.length || no.length) { console.log('❌ 沒有錄音的字：' + bad.concat(no).join(' ')); process.exit(1); }
  fs.writeFileSync(path.join(__dirname, 'wsnd.js'), '/* 自動產生：node lesson/_wsnd_build.js（秒懂頁「整個字」的美式錄音表；D ＝ 從網站根目錄的資料夾，W ＝ 字 ➜ [第幾個資料夾, 檔名]）*/window.WPSND=' + JSON.stringify({ D, W: M }) + ';\n');
  console.log('lesson/wsnd.js：' + Object.keys(M).length + ' 個字（老師錄音 ' + Object.keys(TEACH).length + '、新做 ' + mk.length + '），' + Math.round(fs.statSync(path.join(__dirname, 'wsnd.js')).size / 1024) + ' KB');
}
module.exports = { need, cands };
