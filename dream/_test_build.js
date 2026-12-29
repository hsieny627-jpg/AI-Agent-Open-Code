/* dream/_test_build.js — 🌟 我 的 夢想：📝 前測／後測＋😊 問卷（dream/test.html；2026-12-17 第一百二十三次）
 *   node dream/_test_build.js（不用 語音 模型：只 用 dream/audio/ 已經 有 的 句子，少 一句 ＝ build 失敗）
 * 引擎 ＝ Review 2 的 review2/_test.js（同 一把 尺：12 題 100 分、錄音 發音 80％＋語調 20％ 不 加 底、做 一半 自動 存、做過 不 再 做、兩人 一台 輪流）
 *   這裡 只 換：鑰匙（drt／drq／drp）、成績 題組（g?gm_dr-pre／post）、語音（L3AUD）、圖（職業／地點 真實 照片、國旗）、C 題型（看 中文＋圖 ➜ 打 整句）、A／B 卷 照 班級 對調。
 * 網址：test.html?f=pre｜post（&g=3 ＝ 三年級；&ids=40201&back=1 ＝ 做完 回 寫 短文、back=2 ＝ 回 大廳）
 * 量測：node dream/_verify_test.js */
const fs = require('fs'), path = require('path');
const R = require('../review2/_test_build.js'), TD = require('./_test_data.js'), D = require('./_dream.js'), FL = require('../lesson/_flags.js');
global.window = {}; require('./audio/aud.js'); const AUD = window.L3AUD;
const akey = s => String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const die = m => { console.error('❌ ' + m); process.exit(1); };
/* ── 檢查：語音、照片、國旗 都 要 有；句子 不 可以 是 秒懂 動畫 的 例句；兩 份 的 正確 答案 不 重複 ── */
const JPH = {}; D.JOBS.forEach(j => { JPH[j.en] = j.ph[0]; });
const FLG = {}, need = w => { if (/^f:/.test(w)) { const n = w.slice(2); if (!FL.flag(n)) die('沒有 國旗：' + n); FLG[n] = FL.flag(n); } else { const k = /^p:/.test(w) ? w.slice(2) : JPH[w]; if (!k || !fs.existsSync(path.join(__dirname, 'ph', k + '_s.jpg'))) die('沒有 照片：' + w); } };
const ANI = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8') + fs.readFileSync(path.join(__dirname, 'g3', 'index.html'), 'utf8');
const BANK = JSON.stringify(require('./_bank.json')) + JSON.stringify(require('./g3/_bank.json'));
const keyOf = {}, NEW = [];
['A', 'B'].forEach(f => TD[f].items.forEach((x, i) => {
  (x.o || []).forEach(need); if (x.pic) need(x.pic);
  const s = x.au || x.s || x.ans; if (x.type === 'lw' && !AUD[akey(s)]) die(f + ' 第 ' + (i + 1) + ' 題 沒有 語音：' + s);
  if (x.type === 'ls' || x.type === 'sp') NEW.push(s);
  if (/ in [A-Z][a-z]+\.$/.test(s) && x.type !== 'rd') { if (ANI.indexOf(s) >= 0 || BANK.indexOf(s) >= 0) die('25 題 闖關／秒懂 動畫 有 這 一句：' + s); }
  keyOf[f + i] = x.o ? x.o[0] : akey(s);
}));
TD.A.items.forEach((x, i) => { if (keyOf['A' + i] === keyOf['B' + i]) die('兩 份 第 ' + (i + 1) + ' 題 正確 答案 一樣'); if (x.type !== TD.B.items[i].type || x.pts !== TD.B.items[i].pts) die('兩 份 第 ' + (i + 1) + ' 題 題型／配分 不 一樣'); });
[TD.A, TD.B].forEach(F => { const s = F.story.s[2]; if (ANI.indexOf(s) >= 0 || BANK.indexOf(s) >= 0) die('25 題 闖關／秒懂 動畫 有 短文 的 這 一句：' + s); });
/* 新 句子 的 語音（dream/taud/，DTAUD；跟 dream/audio/ 分開，pack 不 會 互相 刪）：有 模型 才 做，沒有 模型 ＝ 用 已經 做好 的，少 一句 ＝ build 失敗 */
const TA = path.join(__dirname, 'taud');
if (process.env.TTS_MODELS) require('../tools/audio_pack').pack({ texts: NEW, dir: TA, lang: 'en', varName: 'DTAUD', speed: 0.9 });
const DT = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(TA, 'aud.js'), 'utf8'))(w); return w.DTAUD; })();
NEW.forEach(s => { if (!DT[akey(s)] || !fs.existsSync(path.join(TA, DT[akey(s)][0]))) die('沒有 語音（要 TTS_MODELS 重做）：' + s); });

/* ── 引擎：一處 一處 換（換 不到 ＝ build 失敗，免得 Review 2 改 了 這裡 沒 跟上）── */
let J = R.TJS;
const sub = (a, b) => { if (J.indexOf(a) < 0) die('引擎 找不到：' + a.slice(0, 70)); J = J.split(a).join(b); };
sub("var FM = TD[F], ITEMS = FM.items, SVL", "var G = qp('g') === '3' ? 3 : 4, FK = 'A', FM = TD.A, ITEMS = FM.items, SVL");
sub("function me() { return T.ids[T.who]; }", "function me() { return T.ids[T.who]; }\n/* A／B 卷：FORMA 的 班 前測 A、後測 B；其他 班 對調 */\nfunction setForm(id) { var a = TFORMA.indexOf(String(id).slice(0, 3)) >= 0; FK = (F === 'pre') === a ? 'A' : 'B'; FM = TD[FK]; ITEMS = FM.items; if (/^[34]/.test(id)) G = +String(id).charAt(0); }");
sub("  T.sv = {}; T.si = 0; T.ii = 0;", "  setForm(me()); T.sv = {}; T.si = 0; T.ii = 0;");
sub("/^4\\d{2}(0[1-9]|[12]\\d|30)$/", "/^[34]\\d{2}(0[1-9]|[12]\\d|30)$/");
sub("var k = STAUD[akey(s)]; if (!k)", "var kk = akey(s), dt = DTAUD[kk], k = dt || L3AUD[kk]; if (!k)"); sub("AU.src = 'st/' + k[0];", "AU.src = (dt ? 'taud/' : 'audio/') + k[0];");
sub("var a = STAUD[k]; if (!a) { cb(null); return; } REC.ref('st/' + a[0],", "var dt = DTAUD[k], a = dt || L3AUD[k]; if (!a) { cb(null); return; } REC.ref((dt ? 'taud/' : 'audio/') + a[0],");
if (J.indexOf('STAUD') >= 0 || J.indexOf("'st/'") >= 0) die('還 有 STAUD');
sub("function pic(w, c) { if (c) return '<span class=\"sw\" style=\"background:' + (TCOL[w] || '#999') + '\"></span>'; return '<span class=\"em\">' + (TPIC[w] || '❓') + '</span>'; }",
  "function pic(w) { w = String(w || ''); if (!w) return ''; if (/^f:/.test(w)) return '<span class=\"fl\">' + (TFLG[w.slice(2)] || '') + '</span>';\n  var k = /^p:/.test(w) ? w.slice(2) : TJPH[w]; return k ? '<img class=\"ph\" alt=\"\" src=\"ph/' + k + '_s.jpg\">' : '<span class=\"em\">❓</span>'; }");
J = J.replace(/^\/\*[\s\S]*?\*\/\n/, "/* 引擎 ＝ review2/_test.js（dream/_test_build.js 換 成 夢想 的 鑰匙、語音、圖、題型）*/\n");
sub("r2t2", "drt"); sub("r2q2", "drq"); sub("r2p2", "drp");
sub("set: 'g4gm_r2-pre', name:", "set: 'g' + id.charAt(0) + 'gm_dr-pre', name:"); sub("set: 'g4gm_r2-' + F", "set: 'g' + id.charAt(0) + 'gm_dr-' + F"); sub("rec2 = { v: 20, w: 80,", "rec2 = { v: 20, w: 80, fk: FK,");
sub("Review 2", "我 的 夢想"); sub("寵物 短文", "夢想 短文"); sub("看 班級 動態牆", "看 我 的 夢想"); sub("qp('f') === 're' ? 're' : ", "");   /* 夢想 沒有「只重做聽、讀」（402 班 Review 2 才有）*/ sub("（約 6 分鐘）", "（約 6 分鐘）");
J = J.replace(/function backGo\(\) \{[^\n]*\n/, m => { return "function backGo() { var h = G === 3 ? 'g3/index.html' : 'index.html'; if (BK === '1' || BK === '3') location.replace('write.html?g=' + G); else location.replace(h); }\n"; });
if (J.indexOf("write.html?g=' + G") < 0) die('backGo 沒 換到');
sub("x.k === 'txt' ? '<span class=\"tw\">' + esc(w) + '</span>' :", "x.k === 'ph' ? pic(w) : x.k === 'txt' ? '<span class=\"tw\">' + esc(w) + '</span>' :");
sub("C: ['⌨️', 'Type it the right way.', '照 規則 打 句子（大寫、空格、句點）']", "C: ['⌨️', 'Type the sentence.', '看 中文 ➜ 打 出 英文 句子（大寫 開頭、空格、句點）']");
sub("  } else spGo();\n}", "  } else if (x.type === 'wz') {\n    b.innerHTML = (x.pic ? '<div class=\"wpic\">' + pic(x.pic) + '</div>' : '') + '<div class=\"wzh\">' + esc(x.zh) + '</div><div class=\"q\">✏️ 打 出 這 一句 <b>英文</b><small>第一個 字母 大寫、字 和 字 中間 空 一格、最後 加 句點</small></div>' +\n      '<input class=\"inp\" id=\"winp\" autocapitalize=\"off\" autocorrect=\"off\" autocomplete=\"off\" spellcheck=\"false\" oninput=\"$(\\'#wgo\\').disabled=!this.value.trim()\" placeholder=\"⌨️ 在 這裡 打\"><button class=\"big b3\" id=\"wgo\" disabled onclick=\"wrGo()\">✅ 打好 了</button>';\n    setTimeout(function () { var i = $('#winp'); if (i) i.focus(); }, 250);\n  } else spGo();\n}\n" +
  "/* ⌨️ 看 中文 打 整句（🔒 永久：大寫 開頭、句點 各 多 算 1 格）：格數 ＝ 字數＋2；每 個 字 照 位置 比（大小寫 不 管，撇號 ’ ' 都 算），第一個 字母 大寫 ＝ 1 格、最後 句點 ＝ 1 格 */\n" +
  "function wzCheck(v, t) { var nz = function (s) { return String(s).replace(/[‘’`´]/g, \"'\").replace(/\\s+/g, ' ').trim(); }; v = nz(v); t = nz(t);\n  var tw = t.replace(/\\.$/, '').split(' '), vw = v.replace(/[.。]+$/, '').trim().split(' '), ok = 0;\n  tw.forEach(function (w, i) { if (vw[i] != null && vw[i].toLowerCase() === w.toLowerCase()) ok++; }); if (vw.length > tw.length) ok = Math.max(0, ok - (vw.length - tw.length));\n  var cap = v.charAt(0) === t.charAt(0), dot = /\\.$/.test(v);\n  return { pts: ok + (cap ? 1 : 0) + (dot ? 1 : 0), max: tw.length + 2, cap: cap, dot: dot, ok: ok }; }");
sub("var x = ITEMS[T.ii], v = $('#winp').value, r = wrCheck(v, x.ans); rec(Math.round(r.pts / 5 * x.pts * 10) / 10, r.pts / 5, v);", "var x = ITEMS[T.ii], v = $('#winp').value, r = wzCheck(v, x.ans); rec(Math.round(r.pts / r.max * x.pts * 10) / 10, Math.round(r.pts / r.max * 100) / 100, v);");
sub("ITEMS[i].type === 'wr' ? String(v) : ''", "ITEMS[i].type === 'wz' ? String(v) : ''");
sub("var FOIL = ['my name is ken.', 'his name is lucky.', 'she can swim.', \"he's brown.\", 'i have a dog.'];", "var FOIL = [\"i'm ken.\", 'i want to be a doctor.', 'i want to be a teacher.', 'i want to sing on the stage in japan.', 'i want to play soccer in the park in japan.'];");
sub("'<div class=\"spic\">' + pic(x.pic) + '</div>", "'<div class=\"spic wpic\">' + pic(x.pic) + '</div>");
['i\'m ken.', 'i want to be a doctor.', 'i want to be a teacher.', 'i want to sing on the stage in japan.', 'i want to play soccer in the park in japan.'].forEach(k => { if (!AUD[k]) die('FOIL 沒有 語音：' + k); });

let RU = R.RU;
const rsub = (a, b) => { if (RU.indexOf(a) < 0) die('規則 找不到：' + a); RU = RU.split(a).join(b); };
rsub("['⌨️', '打字：<b>大寫</b> 開頭、字 和 字 <b>空 一格</b>、最後 <b>句點</b>', 'My name is Amy.']", "['⌨️', '看 中文 ➜ 打 英文：<b>大寫</b> 開頭、字 和 字 <b>空 一格</b>、最後 <b>句點</b>', 'I’m Amy.']");

const CSS = R.CSS + `
.opt .ph{width:100%;height:clamp(120px,19vh,200px);object-fit:cover;border-radius:16px;display:block}
.opt .fl{display:block;width:min(92%,230px)}.opt .fl svg{width:100%;height:auto;display:block;border-radius:10px;box-shadow:0 0 0 2px #888}
.wpic .ph{width:min(70vw,360px);height:clamp(140px,24vh,240px);object-fit:cover;border-radius:22px;border:4px solid #FFD54A;display:block}
.wzh{width:min(100%,900px);text-align:center;font-size:clamp(30px,5vh,48px);font-weight:900;background:#FFF8E1;color:#2A1A00;border-radius:24px;padding:10px 20px;line-height:1.35}
.ssay{font-size:clamp(30px,5.2vh,52px)!important;text-align:center;line-height:1.25}
.story{font-size:clamp(24px,3.4vh,34px)}
`;
const LOCK = require('./_write_build.js').DRLOCK;   /* 第一百二十四次：跟 write.html 同 一把 鎖（一班 一班 開，_gate.js）*/ if (!LOCK) die('沒有 鎖');   /* 夢想 先 藏（教案 比賽）：跟 write.html 同 一把 鎖 */
const SCORE = require('../score/_client.js').home(0, '../', 'school');
let H = R.test;
const hsub = (a, b) => { if (H.indexOf(a) < 0) die('樣板 找不到：' + a.slice(0, 70)); H = H.split(a).join(typeof b === 'function' ? b() : b); };
hsub('<style>${CSS}</style>'.replace('${CSS}', R.CSS), () => '<style>' + CSS + '</style><style>@font-face{font-family:Andika;src:url(../words/fonts/andika-400.woff2) format("woff2");font-weight:400}@font-face{font-family:Andika;src:url(../words/fonts/andika-700.woff2) format("woff2");font-weight:700 900}</style>' + LOCK);
hsub('<script>window.SCNOPW=1</script>' + R.SCORE, () => '<script>window.SCNOPW=1</script>' + SCORE);   /* 第一百二十四次（老師）：夢想 全部 不用 密碼 */
H = H.replace(/<script>\/\* review2\/_fastin\.js[\s\S]*?<\/script>\n/, ''); if (H.indexOf('_fastin') >= 0) die('fastin 沒 拿掉');
hsub('<script src="st/aud.js"></script>', '<script src="audio/aud.js"></script><script src="taud/aud.js"></script>');
hsub('<title>四年級 Review 2｜前測／後測＋英文 心情 問卷</title>', '<title>🌟 我 的 夢想｜前測／後測＋英文 心情 問卷</title>');
hsub('<a class="tb" href="index.html">⬅ Review 2 大廳</a>', '<a class="tb" id="tbk" href="index.html">⬅ 我 的 夢想</a>');
hsub('📝 Review 2 挑戰', '📝 我 的 夢想 挑戰');
hsub('B 讀 短文 ➜ 回答（', 'B 讀 短文 ➜ 選 圖（'); hsub('C 照 規則 打 句子（', 'C 看 中文 ➜ 打 英文 句子（');   /* 題數 ＝ data-p，_test.js 自己 算 */
H = H.replace(/<script>var TD=[\s\S]*?<\/script>/, () => '<script>var TD=' + JSON.stringify({ A: TD.A, B: TD.B }) + ',TSV=' + JSON.stringify(TD.SV) + ',TFORMA=' + JSON.stringify(TD.FORMA) + ',TJPH=' + JSON.stringify(JPH) + ',TFLG=' + JSON.stringify(FLG) + ';if(/[?&]g=3/.test(location.search))document.getElementById("tbk").href="g3/index.html";</script>');
if (H.indexOf('TFORMA') < 0) die('資料 沒 換到');
H = H.replace('@@LDB@@', () => R.LDB).replace('@@RU@@', () => RU).replace('@@REC@@', () => R.REC).replace('@@TJS@@', () => J);
['Review 2', 'r2t2', 'r2q2', 'r2p2', 'STAUD', '寵物', 'story.html'].forEach(w => { const i = H.indexOf(w); if (i >= 0 && !/_rules|RULES/.test(H.slice(Math.max(0, i - 3000), i).split('<script>').pop().slice(0, 200))) console.log('⚠ 還 有「' + w + '」：' + H.slice(i - 60, i + 60).replace(/\n/g, ' ')); });
fs.writeFileSync(path.join(__dirname, 'test.html'), H);
console.log('dream/test.html ok：A／B 各 ' + TD.A.items.length + ' 題、問卷 前 ' + TD.SV.filter(x => !x.po).length + '／後 ' + TD.SV.length + ' 題；' + (LOCK ? '🔒 先 藏' : '開放'));
