/* phonics/_map_build.js — 第五十六次 🗺️ 拼音 地圖（map.html）：node phonics/_map_build.js（_build.js 最後 也 會 跑）
 * 資料：_qwords.json（node phonics/_qwords_build.js）、_realreg.json、au/ 有 的 音檔；樣子 _map.html、程式 _map.js＋_map_games.js */
const fs = require('fs'), path = require('path'), D = __dirname;
const PH = require('./_ph.js'), PH2 = require('./_ph2.js'), QW = require('./_qwords.json'), REAL = require('./_realreg.json');
const have = fs.readdirSync(path.join(D, 'au')).map(f => f.replace(/\.mp3$/, ''));
/* 第六十二次：44 音 字卡 的 聲音（_snd.js：單獨 的 音＋例字）一定 要 在 名單 裡 */
const SNDA = [], SNDM = require('./_snd.js'); SNDM.ALL.forEach(x => { SNDA.push(x.au, x.ex[1]); x.cf.forEach(k => { if (!SNDM.BY[k]) { console.error('✗ 44 音 容易 搞混 的 音 寫 錯：', x.k, k); process.exit(1); } }); }); SNDM.ZH.forEach(x => { SNDA.push(x.ex[1]); if (x.ex2) SNDA.push(x.ex2[1]); }); SNDM.ZD.forEach(x => { x.sides.forEach(y => SNDA.push(y.au, y.ex[1])); x.pool.forEach(y => SNDA.push(y[2])); });   /* 第一百一十二次 兩個 子音 專區 */
/* 2026-12-29 第一百五十次（老師 12/28 訊息 126 第 14 點）：動畫裡每一種拼法都要有一個最常見的單字（_snd_wd.js），少一個 ＝ build 失敗 */
const SNDWD = require('./_snd_wd.js'); SNDM.TH.forEach(t => t.items.forEach(k => { const x = SNDM.BY[k], L = SNDWD[k], bad = m => { console.error('✗ 44 音動畫 ' + k + '：' + m); process.exit(1); }; if (!L || !L.length) bad('沒有單字'); if (x.zone === 'd' ? L.length !== x.sides.length : x.sp.some(s => !L.some(w => w[0] === s))) bad('有一種拼法沒有單字'); L.forEach(w => { if (w[1].replace(/=[a-z0-9]+/g, '').replace(/[!~.|]/g, '').toLowerCase() !== w[3].toLowerCase()) bad('方框寫法跟字不一樣 ' + w[3]); if (!w[4]) bad('沒有中文 ' + w[3]); SNDA.push(w[2]); }); }));
SNDA.forEach(a => { if (have.indexOf(a) < 0) { console.error('✗ 44 音 沒有 音檔：', a); process.exit(1); } });
const ABCAU = require('./_abc.js').A.map(x => x.au).concat(require('./_abc.js').W.map(w => w.au));   /* 2026-12-09 第九十三次：🔤 字母 的 聲音 的 az_ 字 以前 不 在 名單 ＝ 沒 聲音（insect…）*/
const VQB = require('./_vow_bank.js'), VQ8 = require('./_vow8_bank.js'), VOWAU = VQB.all.map(q => q.au).concat(VQB.all.map(q => q.say), Object.values(VQB.W).map(w => w[1]), ['w_c62_hair', 'w_c62_hear', 'x_chair', 'k-or-n', 'm-aa-p', 'l-ai-k', 'w_ball'], VQ8.all.map(q => q.au), VQ8.all.map(q => q.say)).filter(Boolean);   /* 2026-12-27 第一百五十次 ⭐ 母音站要的聲音（cx_、x_、az_ 不會自動收）*/
{ const m = [...new Set(VOWAU)].filter(a => have.indexOf(a) < 0); if (m.length) { console.error('✗ 母音站沒有音檔：', m.join(' ')); process.exit(1); } }
const AVL = [...new Set(SNDA.concat(ABCAU, VOWAU))].concat(have.filter(c => /^(s_|w_|zy_|bk_|sy_|cv_|xr_)/.test(c) || /^([a-z]+|0)-(ae|eh|ih|aa|uh|ai|ee|ii|oa|uu|oo|yu|or|ou|oy|ao|ar|er)(-[a-z]+)?$/.test(c)).filter(c => SNDA.indexOf(c) < 0 && VOWAU.indexOf(c) < 0));   /* 第五十七次：多 ou oy ao ar er */
const J = a => Array.isArray(a) ? a.join('') : a, C = PH.CONS, V = PH.VOW, V2 = PH2.VOW2, C2 = PH2.CONS2 || {};
const t = (o, sup) => ({ zh: J(o.zh), sup: sup != null ? sup : (Array.isArray(o.sup) ? '' : o.sup || ''), kk: J(o.kk), ipa: J(o.ipa) });
const TT = {};
['b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'k', 'h', 's', 'j', 'w', 'z', 'ch', 'sh'].forEach(k => TT[k] = t(C[k]));
TT.g = t(C.g_hard); TT.th = t(C['th(無聲)']); TT.dh = t(C['th(有聲)']); TT.ks = t(C.x); TT.kw = t(C.qu); TT.r = t(C.r); TT.v = { zh: 'v', sup: '', kk: 'v', ipa: 'v' };
TT.y = { zh: '一', sup: '', kk: 'j', ipa: 'j' }; TT.oo = t(V.oo_short); TT.dj = { zh: 'ㄓ', sup: '', kk: 'dʒ', ipa: 'dʒ' };   /* 第六十一次 老師：dge 的 雙語 注音 ＝ ㄓ */   /* 第六十次 短 的 oo（good）*/ TT.ng = C2.ng ? t(C2.ng) : { zh: 'ㄥ', sup: '', kk: 'ŋ', ipa: 'ŋ' };
Object.assign(TT, { ae: t(V.a), eh: t(V.e), ih: t(V.i), aa: t(V.o), uh: t(V.u), ai: t(V.ai), ee: t(V.ee), oa: t(V.oa), ii: t(V2.i_e), uu: t(V.oo_long), yu: t(V2.u_e),
  ao: { zh: 'ㄛ', sup: '', kk: 'ɔ', ipa: 'ɔ' }, or: { zh: 'ㄛㄦ', sup: '', kk: 'ɔr', ipa: 'ɔɹ' }, ar: { zh: 'ㄚㄦ', sup: '', kk: 'ɑr', ipa: 'ɑɹ' }, er: { zh: 'ㄜㄦ', sup: '', kk: 'ɝ', ipa: 'ɜɹ' },
  el: { zh: 'ㄜㄛ', sup: '', kk: 'əl', ipa: 'əl' }, ah: { zh: 'ㄜ', sup: '', kk: 'ə', ipa: 'ə' },
  /* 第五十七次：母音＋r 的 r ＝ 子音 ㄦ（bird 的 ɜ＋ɹ：KK 空白，照 課本 字卡）、ou ㄠ、oy ㄛ一 */
  rr: { zh: 'ㄦ', sup: '', kk: 'r', ipa: 'ɹ' }, rr2: { zh: 'ㄦ', sup: '', kk: '', ipa: 'ɹ' }, er1: { zh: 'ㄜ', sup: '', kk: 'ɝ', ipa: 'ɜ' }, ou: { zh: 'ㄠ', sup: 'ㄝ', kk: 'aʊ', ipa: 'aʊ' }, oy: { zh: '一', sup: 'ㄛ', kk: 'ɔɪ', ipa: 'ɔɪ' }   /* 第六十六次 老師：ou ow ＝ ㄝㄠ（大 ㄠ＋右上 小 ㄝ）；ㄛ一 ＝ 大 一＋右上 小 ㄛ（小 的 先 唸，照「66 注音積木」）*/ });
const REALC = {}; REAL.forEach(r => REALC[r[0]] = r[1]); Object.assign(REALC, { 'k-oy': 'coy', 't-oy': 'toy', 'b-oy-s': 'boys' });   /* 第五十八次：真的 字 ✅ */
/* 第五十七次：真的 英文 字 但 電腦 聽寫 照 規則 唸 不 對（wild、bolt、sword…＝ 例外 字）➜ 地圖 上 說「例外」、不 放 照 規則 的 聲音 */
const XBAD = {}; for (let k = 0; k < 4; k++) { const f = path.join(D, '_asrbad57_' + k + '.json'); if (fs.existsSync(f)) Object.assign(XBAD, JSON.parse(fs.readFileSync(f, 'utf8'))); }
/* 2026-11-17 第五十八次 老師 (6)-9：coy 是 真的 字、也 照 規則 唸 ➜ 有 聲音（電腦 聽寫 聽 不 準 不 代表 唸 錯）；toy、boys 同 一種 */
['k-oy', 't-oy', 'b-oy-s'].forEach(c => { delete XBAD[c]; });
/* 檢查：動畫、遊戲 要 的 聲音 都 有 */
const js = fs.readFileSync(path.join(D, '_map.js'), 'utf8'), gjs = fs.readFileSync(path.join(D, '_map_games.js'), 'utf8');
const want = [...new Set((js + gjs).match(/'(w_[a-z0-9_]+|zy_[a-z]+|bk_[a-z_]+|sy_[a-z]+_\d|[a-z]+-[a-z]+(?:-[a-z]+)?)'/g).map(x => x.slice(1, -1)))].filter(c => !/^(no|ok|on|lo|go|fl)$/.test(c) && !/_$/.test(c));
const miss = want.filter(c => /^(w_|zy_|bk_|sy_)/.test(c) || /^[a-z]+-(ae|eh|ih|aa|uh|ai|ee|oa|or|ii|uu|ou|oy|ao|ar|er)/.test(c)).filter(c => have.indexOf(c) < 0);
QW.forEach(x => { if (have.indexOf(x.c) < 0) miss.push(x.c); });
['s_ae', 's_eh', 's_ih', 's_aa', 's_uh', 's_ai', 's_ee', 's_ii', 's_oa', 's_uu', 's_ao', 's_or', 's_ar', 's_er', 's_el'].forEach(c => { if (have.indexOf(c) < 0) miss.push(c); });
if (miss.length && !process.env.PH_LAX) { console.error('✗ 沒有 音檔：', [...new Set(miss)].join(' ')); process.exit(1); }
const CL = require('../score/_client.js');
{ const M = fs.readFileSync(path.join(D, '_map_road.js'), 'utf8').match(/'ph:(\w+)'/g) || []; M.forEach(m => { const f = m.slice(4, -1); if (!fs.existsSync(path.join(D, 'pic', f + '.jpg'))) { console.error('✗ 沒有照片 pic/' + f + '.jpg'); process.exit(1); } }); }
/* 第六十三次（教訓）：44 音 的 scCard 跟 動畫 的 scCard 同名 ➜ 動畫 頁 整個 壞掉 ➜ 同 一頁 的 函式 名字 重複 ＝ build 失敗 */
{ const all = js + '\n' + gjs + '\n' + fs.readFileSync(path.join(D, '_map_snd.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_snd2.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_abc.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_road.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_vow.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_vowq.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_v8s.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_v8.js'), 'utf8'), seen = {}, dup = []; (all.match(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm) || []).forEach(m => { const n = m.replace(/.*function\s+/, '').replace(/\s*\($/, ''); if (seen[n]) dup.push(n); seen[n] = 1; });
  if (dup.length) { console.error('✗ 同名 函式：', [...new Set(dup)].join(' ')); process.exit(1); } }
let html = fs.readFileSync(path.join(D, '_map.html'), 'utf8');
const MAPCJS = fs.readFileSync(path.join(D, '_map_combos.js'), 'utf8');
html = html.split('/*__DATA__*/').join('var QW0=' + JSON.stringify(QW) + ',QW=QW0.filter(x=>!x.off),TT=' + JSON.stringify(TT) + ',REALC=' + JSON.stringify(REALC) + ',XBAD=' + JSON.stringify(Object.keys(XBAD)) + ',XREAL=' + (fs.existsSync(path.join(D, '_xreal.json')) ? fs.readFileSync(path.join(D, '_xreal.json'), 'utf8').replace(/\s+/g, '') : '{}') + ',BADC=' + JSON.stringify(require('./_map_combos.js').all().filter(x => PH2.bad2(x.code)).map(x => x.code)) + ',AVL=' + JSON.stringify(AVL) + ';')
  .split('/*__SCORE__*/').join("<script>if(/[?&]mini=1/.test(location.search))window.SCLIVE=1</script><style>" + require('../score/_round.js').css + require('../score/_l3.js').css + "</style><script>" + require('../score/_round.js').js + require('../score/_l3.js').js + require('../score/_quiet.js').js + "</script>" /* 2026-12-09 第九十一次：⚡ 等人 小遊戲 放 在 現場任務 平板 裡（mini＝不 可以 登出 平板）*/ + CL.home(0, '../', 'school') + '<script>' + require('../score/_dsp.js').js('') + '</script>' +
    /* 2026-11-18 第六十次：〔⚡ 現場任務〕🗺️ 拼音 地圖 遊戲（Firebase 網址、讀寫、時間 到 自動 送）*/
    '<script src="../live/fb.js"></script><script>' + fs.readFileSync(path.join(D, '..', 'live', '_db.js'), 'utf8') + '</script><script>' + fs.readFileSync(path.join(D, '..', 'live', '_xlive_rt.js'), 'utf8') + '</script><script>' + fs.readFileSync(path.join(D, '..', 'live', '_lb.js'), 'utf8') + '</script>')
  .split('/*__JS__*/').join(MAPCJS + '\n' + fs.readFileSync(path.join(D, '_snd.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_snd_wd.js'), 'utf8').split("'@name'").join(JSON.stringify(require('../sentences/_nametag.js').BADGE('Leo'))) + '\n' + fs.readFileSync(path.join(D, '_abc.js'), 'utf8') + '\n' + js.split('/*__ROAD__*/').join(fs.readFileSync(path.join(D, '_vow_bank.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_vow.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_vowq.js'), 'utf8') + '\n' + ['_vow8_bank.js', '_map_v8s.js', '_map_v8.js'].map(f => fs.readFileSync(path.join(D, f), 'utf8')).join('\n') + '\n' + fs.readFileSync(path.join(D, '_map_road.js'), 'utf8').replace(/art:(\w+)/g, (m, k) => { const A = require('../g3l3/_art.js').SCENE[k]; if (!A || /'/.test(A)) { console.error('✗ 沒有課本圖 ' + k); process.exit(1); } /* 難過的眉毛：裡面高、外面低（原圖裡面低，看起來像生氣）*/ return A.replace('M91,48 l5,2 M109,48 l-5,2', 'M90,50.5 l6,-3 M110,50.5 l-6,-3'); }).replace(/svg:(\w+)/g, (m, k) => { const S = new Function('return ' + /const SVG=(\{[\s\S]*?<\/svg>'\});/.exec(fs.readFileSync(path.join(D, '_games.js'), 'utf8'))[1])(); if (!S[k]) { console.error('✗ 沒有圖 ' + k); process.exit(1); } return S[k]; })) /* 2026-12-24 第一百四十六次 第 2 點：🚀 一條路 */.split('/*__GAMES__*/').join(gjs + '\n' + fs.readFileSync(path.join(D, '_map_snd.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_snd2.js'), 'utf8') + '\n' + fs.readFileSync(path.join(D, '_map_abc.js'), 'utf8')) + '\n' + fs.readFileSync(path.join(D, '_mouth_ou.js'), 'utf8') /* 第一百二十八次：o 🆚 u 嘴巴 比 一比 */);
/* 2026-12-12 第一百一十次 老師 9：上方〔班級 號碼〕〔戰神之路〕〔登入／登出〕和〔自然發音 首頁〕那 一排 在 固定 標題列 下面 一層 ＝ 被 蓋住 又 擋住 內容 ➜ 搬進 main 最 上面（跟著 內容 一起 捲動，不 再 疊在 一起）*/
html = html.replace('</body>', '<script>(function(){function mv(){var m=document.querySelector("main");if(!m)return;var s=document.getElementById("scbar"),v=document.querySelector(".vnav");if(s&&s.parentNode!==m)m.insertBefore(s,m.firstChild);if(v&&v.parentNode!==m)m.insertBefore(v,m.firstChild)}mv();document.addEventListener("DOMContentLoaded",mv)})()</script></body>');
html = html.replace('</head>', '<style>' + fs.readFileSync(path.join(D, '_map_vow.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '') + '</style></head>');   /* ⭐ 母音站的樣子 */
fs.writeFileSync(path.join(D, 'map.html'), html);
/* 第五十七次 老師 4-20：新 版本 拼音 地圖 map2.html（同 一套 程式，window.MAP2 ＝ 每 一個 方框 正下方 ▲▼ 直接 換）*/
/* 2026-11-19 第六十二次 老師 2-(3)：🔤 字母 和 聲音（44 音 字卡）sounds.html ＝ 同 一套 程式，一 打開 就 是〔🔤 44 音 字卡〕*/
fs.writeFileSync(path.join(D, 'sounds.html'), html.replace('<title>拼音 地圖</title>', '<title>字母 和 聲音</title>').replace('<body>', '<body><script>window.SNDP=1</script>'));
/* 2026-11-30 第六十六次：新 路線 預覽（老師 同意 才 換 掉 sounds.html；學生 頁面 沒有 連結）*/
fs.writeFileSync(path.join(D, 'sounds2.html'), html.replace('<title>拼音 地圖</title>', '<title>字母 和 聲音（新版 預覽）</title>').replace('<body>', '<body><script>window.SNDP=1;window.SND_V2=1</script>'));
fs.writeFileSync(path.join(D, 'map2.html'), html.replace('<title>拼音 地圖</title>', '<title>新版 拼音 地圖</title>').replace('<body>', '<body class="m2"><script>window.MAP2=1</script>').replace('🗺️ 拼音 地圖：從 CVC 到 課本', '🗺️ 新版 拼音 地圖（▲▼ 直接 換）'));
/* 2026-11-17 第五十八次 老師 (7)：第三 版 map3.html ＝ 聲音 積木 拼字台（window.MAP3）*/
fs.writeFileSync(path.join(D, 'map3.html'), html.replace('<title>拼音 地圖</title>', '<title>聲音 積木 拼字台</title>').replace('<body>', '<body class="m3"><script>window.MAP3=1</script>').replace('🗺️ 拼音 地圖：從 CVC 到 課本', '🧱 聲音 積木 拼字台（第三 版）'));
console.log('map.html ok：字', QW.length, '個、音檔 名單', AVL.length, '個、', Math.round(html.length / 1024), 'KB');
