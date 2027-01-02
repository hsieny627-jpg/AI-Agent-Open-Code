/* live/_build.js — ⚡ 現場任務（2026-10-17 老師看完 C9（第八次）；規格 live/CLAUDE.md）
 *   node live/_build.js  ➜  live/host.html（老師大螢幕）、live/index.html（學生平板）、live/setup.html（大字版 Firebase 設定頁）
 * 2026-10-18 第十一次 重做：🏆 經典搶答＋10 種、🔥 挑戰題（CHAL）、等人 的 小遊戲（WORDS、_mini.js）、QR Code（score/qr.js）、不用 打 號碼（0＋班級）
 * 題目：live/_qbank.js（2026-10-18 第十二次：老師 選 三／四年級；10 種 句型遊戲 ＋ Review 1 遊戲 全部；錯題 分析 的 逐字中文、翻譯、語音 ＝ score/_bank.js 同一份）。同步 ＝ 輪詢（live/_db.js）。
 * 即時資料：Firebase Realtime Database（live/fb.js 的 LIVE_DB；空白 ＝ 關著）。老師密碼：成績系統同一個（{a:'pw'}）。獎勵：{a:'rpgb'}（要老師密碼）。 */
const fs = require('fs'), path = require('path');
const PMVIEW = () => { const h = require('fs').readFileSync(require('path').join(__dirname, '..', 'listen', '2026-12-07_C77', 'index.html'), 'utf8'), out = [];
  h.split('<section>').slice(1).forEach(sec => { const n = (/<span class="n">([^<]*)<\/span>([^<]*)<\/h2>/.exec(sec) || []), why = (/<p class="why">([^<]*)<\/p>/.exec(sec) || [])[1] || '';
    const g = []; sec.replace(/<a class="g" href="[^"]*play=([^"&]+)[^"]*"[^>]*><span class="ic">([^<]*)<\/span><b>([^<]*)<\/b><span class="gl">([^<]*)<\/span>/g, (m, k, ic, nm, gl) => { g.push([k, ic, nm, gl]); return m; });
    if (n[1]) out.push([n[1], n[2], why, g]); });
  if (out.length !== 8 || out.some(x => !x[3].length)) throw new Error('預覽 頁 C77 讀不 出 8 區');
  return out; };
/* 2026-12-09 第九十一次（老師 2 甲）：⚡ 等人 小遊戲 ＝ 拼音 地圖 真的 遊戲（照 8 個 學習 階段 輪流；25 題 闖關 太 長 不 放）＋三年級 第三課 題目（g3l3/_bank.json 四選一，🔓 拖曳 不 放）*/
const MINIPM = () => PMVIEW().map(s => [s[0] + ' ' + s[1].trim(), s[3].filter(g => !/25$|^v[wu]\d/.test(g[0])).map(g => [g[0], g[2]])]).filter(s => s[1].length);
const MINIL3 = () => { const { akey } = require('../tools/audio_pack'), A = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(fs.readFileSync(path.join(__dirname, '..', 'g3l3', 'audio', 'aud.js'), 'utf8'))[1]);
  const out = []; require('../g3l3/_bank.json').forEach((q, i) => { if (!q.o || q.o[1] === '（答錯）' || q.o.length < 3) return;
    const lis = /^🔊 /.test(q.q), t = q.q.replace(/^🔊 /, '').replace(/'/g, '’'), a = A[akey(lis ? t : q.say || '')];
    if (lis && !a) throw new Error('三年級 第三課 小遊戲：聽力 題 沒有 語音 ' + t);
    out.push({ i, t: lis ? '🔊 ' + t : t, o: q.o, ag: q.ag, az: q.az, ae: q.ae, h: q.h, au: a ? a[0] : '' }); });
  if (out.length < 60) throw new Error('三年級 第三課 小遊戲 題目 太少 ' + out.length); return out; };
/* 三年級 第三課 單字 語音（② 關鍵字 唸 兩次 用）*/
const MINIL3W = () => { const A = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(fs.readFileSync(path.join(__dirname, '..', 'g3l3', 'audio', 'aud.js'), 'utf8'))[1]), o = {};
  Object.keys(A).forEach(k => { if (/^[a-z']+$/.test(k)) o[k] = A[k][0]; }); return o; };
/* 第一百四十五次 第 5 步（老師 第一百四十二次 同意 的 做法 3）：做過 期末〔新版〕的 學生，等人 小遊戲 換 成 期末 句子／對話 題（題目 ＝ 舊版 期末 25 題 的 公開 題庫，離 考卷 比較 遠；從 vs/t 拿，每 題 都 有 逐字 中文）*/
const MINIFIN = () => { const o = {}; const LVI = {}; { const F = require('../g3mid/_data.js').FIN; F.XORDF.forEach(([id, j], i) => { if (F.XF[id][j].lv) LVI[i] = 1; }); }   /* 很 像 考卷 的 題（lv:1）不 放：這 一頁 沒有 登入 也 打得開 */
  [3, 4].forEach(g => { let D = null; new Function('VST', fs.readFileSync(path.join(__dirname, '..', 'vs', 't', g + '_xg' + g + 'f-f25_m.js'), 'utf8'))(x => { D = x; });
  o[g] = D.qs.filter(q => q.i != null && q.o.length >= 3 && q.ag && q.az).filter(q => !(g === 3 && LVI[q.i >= 500 ? q.i - 500 : q.i])).map(q => { const r = { i: q.i, t: q.t, o: q.o, ot: q.ot, ag: q.ag, az: q.az, ae: q.ae, h: q.h }, tx = x => String(x).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/’/g, "'").replace(/\s+/g, ' ').trim(), nz = x => tx(x).toLowerCase().replace(/[^a-z0-9']/g, '');
      /* 答錯頁 只 比「有 空格 的 那 一行」：yl ＝ 那 一行，空格 寫 ＿（整行 都 是 空格 ＝ 只 有 ＿）；ag ＝ 那 一行 的 逐字 中文 */
      const bl = (/<div class="(?:vqq|A|B)">(?:(?!<\/div>).)*vbl(?:(?!<\/div>).)*<\/div>/.exec(q.t) || [''])[0].replace(/<b>[AB]<\/b>/, ''); r.yl = !bl ? '＿' : tx(bl.replace(/<u class="vbl"><\/u>/, '＿'));
      const full = nz(r.yl.replace('＿', q.ot[0])), L = (q.gl || []).filter(l => nz(l.t.map(w => w[0]).join('')) === full)[0]; if (L) r.ag = L.t.map(w => w.slice(0, 2)); else { /* 兩 行 合 在 一起 的 ➜ 切 出 那 一段 */ const T = [].concat(...(q.gl || []).map(l => l.t)); let ok = 0; for (let i = 0; i < T.length && !ok; i++) { let z = ''; for (let j = i; j < T.length && z.length < full.length; j++) { z += nz(T[j][0]); if (z === full) { r.ag = T.slice(i, j + 1).map(w => w.slice(0, 2)); ok = 1; break; } } } if (!ok) r.nl = 1; } return r; });
    { const nl = o[g].filter(q => q.nl || !q.yl); if (nl.length) console.log('等人 小遊戲 期末 題 找不到 那 一行 ' + g + ' ' + nl.length, nl.slice(0, 3).map(q => q.yl || q.ae)); } if (o[g].length < 24) throw new Error('等人 小遊戲 期末 題 太少 ' + g + ' ' + o[g].length); }); return o; };
const ROOT = path.join(__dirname, '..'), R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const CL = require('../score/_client.js');
const strip = h => String(h == null ? '' : h).replace(/\s+/g, ' ').trim();
/* ── 題目（2026-10-18 第十二次：老師 自己 選 三／四年級；10 種 句型遊戲 ＋ Review 1 遊戲 全部；live/_qbank.js）── */
const QB = require('./_qbank.js')(), BK = require('../score/_bank.js');
/* 🔥 挑戰題（老師 第十一次：拼字、排句子 ✖2）：🔤 拼字 ＝ 這個 年級 學過 的 字（只要 英文 字母、3～10 個）；🧩 排句子 ＝ 那個 年級 🧩 語序大挑戰 */
const G3D = require(path.join(ROOT, 'G3 - L1 + L2/_data.js')), G4D = require(path.join(ROOT, 'sentences/_data.js'));
const w3 = (en, zh, ic) => ({ en, zh, ic });
const NUM = [['one', '一', '1️⃣'], ['two', '二', '2️⃣'], ['three', '三', '3️⃣'], ['four', '四', '4️⃣'], ['five', '五', '5️⃣']].concat(G3D.SUB.age.basic || G3D.SUB.age);
const WORDS = {
  3: NUM.map(x => w3(x[0], x[1], x[2])).concat([w3('name', '名字', '🏷️'), w3('old', '…歲', '🎂'), w3('what', '什麼', '❓'), w3('how', '怎樣', '🤔'), w3('your', '你的', '👉'), w3('you', '你', '🫵')]),
  4: [].concat(G4D.SUB.fam.basic, G4D.SUB.fam.adv, G4D.SUB.job4.basic, G4D.SUB.job4.adv).map(x => w3(x[0], x[1], x[2])).concat([w3('who', '誰', '❓'), w3('she', '她', '👧')])
};
const DIR = { 3: 'G3 - L1 + L2', 4: 'sentences' };
const STAIR = /\/\*STAIR>[\s\S]*?\/\*<STAIR\*\//.exec(fs.readFileSync(path.join(ROOT, 'fbq/q.js'), 'utf8'))[0];   /* ⭐ 星星越多 ＝ 分數越高：跟平板的問卷共用同一份 */
[3, 4].forEach(g => { const seen = new Set(); WORDS[g] = WORDS[g].filter(w => typeof w.en === 'string' && /^[a-z]{3,10}$/.test(w.en) && !seen.has(w.en.toLowerCase()) && seen.add(w.en.toLowerCase()))
  .map(w => Object.assign(w, { au: BK.enrich(DIR[g], { q: w.en, o: [w.zh], sp: w.en }).au || '' })); });
const CHAL = { 3: { sp: WORDS[3], or: QB.GR['3sg3'].qs }, 4: { sp: WORDS[4], or: QB.GR['4sg3'].qs } };
[3, 4].forEach(g => { if (CHAL[g].sp.length < 10 || CHAL[g].or.length < 8) throw new Error('挑戰題 太少：' + g); });
const CSS = R('_live.css');
/* 🏫 三年級 課堂複習（2026-10-26 第二十九次 第 1 點）：遊戲 名字（關卡 順序）、哪幾套、每一題 的 英文＋中文（公布 答案 用）＝ g3mid/_data.js */
const G3M = require(path.join(ROOT, 'g3mid', '_data.js'));
const CRD = { gs: G3M.ORD.map(id => { const g = G3M.GAMES.filter(x => x.id === id)[0]; return [id, g.ic, g.nm]; }), sets: [['g3m', '📝 三年級 複習']].concat(G3M.CSETS.map(x => [x[0], '🏫 ' + x[1].replace('三年級 ', '')]), [['f25', '🏁 期末 25 題 闖關'], ['f2g', '🎮 3D 闖關 25 題'], ['f2a', '🏁 期末〔新版〕① 1～3'], ['f2b', '🏁 期末〔新版〕② 1～4'], ['f2c', '🏁 期末〔新版〕③ 1～6'], ['f2d', '🏁 期末〔新版〕④ 1～8'], ['f2e', '🏁 期末〔新版〕⑤ 5～8'], ['f2r', '🔁 上一節的錯題 10 題（期末〔新版〕）'], ['se', '✍️ 期末句型 25 題 闖關'], ['l34', '📗 第三、四課 25 題 闖關'], ['l3b', '🧱 第三課〔基本〕6 個 主題'], ['x25', '📝 25 題 挑戰'], ['x50', '📝 50 題 挑戰'], ['n25', '📝 新 25 題 挑戰'], ['n50', '📝 新 50 題 挑戰'], ['snd', '🎤 字母的聲音（錄音）'], ['g25', '📝 成長測驗 25 題 挑戰'], ['c25', '🏁 CVC 單字 25 題 闖關'], ['h4', '🎰 拼音拉霸機 25 題闖關'], ['go', '🎮 拼字遊戲：從 CVC 到課本單字'], ['pm', '🗺️ 拼音 地圖 遊戲'], ['lw', '✍️ 字母 書寫'], ['la', '🔤 聽 字母 寫'], ['lf', '🎧 聽 字首音 寫'], ['az', '🔠 A～Z 依序 背寫'], ['vs', '⚔️ 左右 對戰'], ['r2s', '🧩 句子 的 秘密'], ['spl', '✏️ 拼字 比賽']]), B: {} };   /* 2026-12-11 第一百零四次 老師 3(1)：三年級 也 可以 開〔🧩 句子 的 秘密〕*/   /* 2026-11-14 第五十四次：⚔️ 左右 對戰（兩人 一台 左右 分割，vs/）*/   /* 2026-11-14 第五十二次 第 7 點：🔠 A～Z 依序 背寫（三、四年級 都 有）*/   /* 2026-11-03 第四十一次 第 7-B、7-C 點：兩個 新 的 獨立 任務 */   /* 2026-11-02 第四十次 第 5 點：✍️ 字母 書寫（10 題）*/   /* 2026-10-29 第 3 件：新 25／新 50（題庫 B）*/   /* 2026-10-27 第三十二次 3-(3)（老師 A）：25／50 題 只 在 現場任務 開 */
CRD.B.g3m = {}; G3M.GAMES.forEach(g => { CRD.B.g3m[g.id] = g.B.map(q => [String(q.en || ''), String(q.zh || '')]); });
G3M.CSETS.forEach(x => { CRD.B[x[0]] = {}; G3M.GAMES.forEach(g => { CRD.B[x[0]][g.id] = G3M.CB[x[0]][g.id].map(q => [String(q.en || ''), String(q.zh || '')]); }); });
/* 📝 四年級 複習（2026-10-27 第三十次 2-(2)(4)，老師 選 A「跟 三年級 一樣」）＝ midterm/_data.js：大廳 順序 11 種＋🪤 四年級 複習 0（m12）；公布 答案 ＝ 答錯頁 的 英文 fe＋中文 fz */
const MT = require(path.join(ROOT, 'midterm', '_data.js'));
const MTORD = ['lis', 'read', 'write'].map(k => MT.GAMES.filter(g => g.sec === k)).flat();
/* 2026-10-27 第三十一次（老師 選 D 回到以前）：沒有「🪤 四年級 複習 0」了，只有 一套 📝 四年級 複習 ＝ 12 種（陷阱 偵測器 在 最後）*/
/* 2026-11-13 第四十九次 第 9-(2) 點：三、四年級 都 有「🏁 CVC 單字 25 題 闖關」（c25）＝ 平板 跳到 phonics/games.html?live=0班（那一頁 自己 開 25 題、送 成績 g年級gm_ph-c25）*/
/* 2026-11-26 第六十五次 第一件：三、四年級 都 有「🏁 期末 25 題 闖關」（f25）＝ 平板 跳到 g3mid／midterm 的 index.html?live=0班（那一頁 用 期末 題庫 F 開 25 題、送 成績 g3gm_g3f-f25／g4gm_g4f-f25）*/
/* 2026-11-10 第四十六次（老師：400 課後班 要 做 成長測驗）：四年級 的 班 也 有「📝 成長測驗 25 題 挑戰」＝ 平板 跳到 g3mid/index.html?live=04xx（那一頁 自己 當 四年級）*/
/* 🎰 拼音拉霸機（phonics/map4.html）的課本單字：哪一課、課名 ＝ phonics/heart/data.js 同一份 */
const H4S = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'phonics', 'heart', 'data.js'), 'utf8'))(w); const o = { 3: [], 4: [] }; w.HD.L.forEach(l => o[l.g].push([l.id, l.l, l.t])); if (o[3].length !== 4 || o[4].length !== 4) throw new Error('拼音拉霸機：三、四年級應該各 4 課'); return o; })();
const CRD4 = { gs: MTORD.map(g => [g.id, g.ic, g.nm]), sets: [['mt', '📝 四年級 複習'], ['f25', '🏁 期末 25 題 闖關'], ['f2g', '🎮 3D 闖關 25 題'], ['f2a', '🏁 期末〔新版〕① 1～3'], ['f2b', '🏁 期末〔新版〕② 1～5'], ['f2c', '🏁 期末〔新版〕③ 1～6'], ['f2d', '🏁 期末〔新版〕④ 1～8'], ['f2e', '🏁 期末〔新版〕⑤ 6～8'], ['f2r', '🔁 上一節的錯題 10 題（期末〔新版〕）'], ['se', '✍️ 期末句型 25 題 闖關'], ['l34', '📗 第三、四課 25 題 闖關'], ['l3b', '🧱 第三課〔基本〕6 個 主題'], ['x25', '📝 25 題 挑戰'], ['x50', '📝 50 題 挑戰'], ['n25', '📝 新 25 題 挑戰'], ['n50', '📝 新 50 題 挑戰'], ['snd', '🎤 字母的聲音（錄音）'], ['g25', '📝 成長測驗 25 題 挑戰'], ['c25', '🏁 CVC 單字 25 題 闖關'], ['h4', '🎰 拼音拉霸機 25 題闖關'], ['go', '🎮 拼字遊戲：從 CVC 到課本單字'], ['pm', '🗺️ 拼音 地圖 遊戲'], ['az', '🔠 A～Z 依序 背寫'], ['vs', '⚔️ 左右 對戰'], ['r2s', '🧩 句子 的 秘密'], ['spl', '✏️ 拼字 比賽']], only: { mt: MTORD.map(g => g.id), f25: [], f2a: [], f2b: [], f2c: [], f2d: [], f2e: [], se: [], l34: [], l3b: [], x25: [], x50: [], n25: [], n50: [], g25: [], c25: [], go: [], pm: [], az: [], vs: [], r2s: [], spl: [] }, B: { mt: {} } };
/* 2026-11-01 第三十八次 C44 ④ B＋第 7、8 點：⚡ 快速 模式 要 知道「挑戰 題庫 第幾題 ＝ 哪一關」（老師看板 錯題 一樣 照 XORD／XORD2）➜ 大螢幕 算 這一班 最常 錯 的 3 關 */
{ const MT = require('../midterm/_data.js'); CRD.xo = G3M.XORD.map(x => x[0]); CRD.xo2 = G3M.XORD2.map(x => x[0]); CRD4.xo = MT.XORD.map(x => x[0]); CRD4.xo2 = (MT.XORD2 || []).map(x => x[0]); CRD.xof = G3M.FIN.XORDF.map(x => x[0]); CRD4.xof = MT.FIN4.XORDF.map(x => x[0]);   /* 2026-11-26 第六十五次：🏁 期末 25 題 闖關（f25）的 題號 ➜ 哪一關 */
  const nm = (L, id) => { const g = L.filter(x => x.id === id)[0]; return g ? [g.ic, g.nm] : id === 'dc' ? ['🔓', '句子 解碼'] : ['', id]; };
  CRD.gn = {}; CRD.xo.concat(CRD.xo2, CRD.xof).forEach(id => CRD.gn[id] = nm(G3M.GAMES, id)); CRD4.gn = {}; CRD4.xo.concat(CRD4.xo2, CRD4.xof).forEach(id => CRD4.gn[id] = nm(MT.GAMES.concat(MT.NGAME || []), id)); }
MT.GAMES.forEach(g => { CRD4.B.mt[g.id] = g.B.map(q => [String(q.fe || ''), String(q.fz || '')]); });
if (CRD4.only.mt.length !== 12 || MT.GAMES.some(g => g.solo)) throw new Error('四年級 複習 套數 不對');
const head = (t, extra) => `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>${t}</title>
<style>
@font-face{font-family:Andika;src:url(../words/fonts/andika-700.woff2) format('woff2');font-weight:700}
${CSS}${extra || ''}
</style></head>`;
/* 哪一個任務在哪一個網頁：只寫在 _xlive_rt.js（作答頁也帶同一份）*/
const WHERE = /\/\*WHERE\*\/([\s\S]*?)\/\*WHERE_END\*\//.exec(R('_xlive_rt.js'))[1], LOCKJS = /\/\*LOCK\*\/([\s\S]*)$/.exec(R('_xlive_rt.js'))[1];   /* LOCKJS ＝ 上鎖、開鎖（學生等待頁）*/
const RT = R('_db.js') + '\n' + WHERE + '\n' + R('_common.js') + '\n' + require('../score/_kw.js').JS + '\n' + require('../score/_why3.js').js;   /* 第八十九次 C 第二部分 ② */   /* 第七十二次 C2 */
/* ── 老師大螢幕 ── */
const CER = require('../score/_awd.js').CSS + require('../score/_grow.js').CSS + fs.readFileSync(path.join(ROOT, 'score/_clsx.css'), 'utf8') + fs.readFileSync(path.join(ROOT, 'score/_cer.css'), 'utf8') + fs.readFileSync(path.join(ROOT, 'rpg/_fx.css'), 'utf8') + fs.readFileSync(path.join(ROOT, 'score/_honor.css'), 'utf8') + fs.readFileSync(path.join(ROOT, 'score/_glory.css'), 'utf8'), CERRT = fs.readFileSync(path.join(ROOT, 'score/_cer_rt.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'rpg/_fx_rt.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'score/_glory_rt.js'), 'utf8') + require('../score/_awd.js').JS + require('../score/_grow.js').JS + fs.readFileSync(path.join(ROOT, 'score/_clsx_rt.js'), 'utf8');   /* 第五十九次：🏫 班級 頒獎 典禮 CLSX */   /* 2026-11-03 第四十二次 第 4 點：🏆 新 頒獎 典禮 AWD */   /* 2026-10-30 第三十四次 第 12-(4) 點：期中 挑戰 時間 到 ＝ 🏆 前 10 名（榮譽榜 那一套 GLORY，沒有 聲音）   /* 2026-10-20 第十四次：特效引擎＋自己畫的 金幣（大螢幕） */
const J = o => JSON.stringify(o).replace(/</g, '\\u003c');
/* 2026-12-10 第九十八次：〔🔍 錯題 分析〕的 題庫 ＝ score/_bank.js 一個 題組 一個 檔（live/qb/），大螢幕 只 下載 要 用 的；內容 沒 變 ＝ 不 重寫 */
const QBF = {}; { const dir = path.join(__dirname, 'qb'); if (!fs.existsSync(dir)) fs.mkdirSync(dir); const used = new Set();
  Object.keys(BK).forEach(k => { const f = k.replace(/\*/g, 'A').replace(/[^A-Za-z0-9_-]/g, '_'); if (used.has(f)) throw new Error('qb 檔名 重複 ' + f); used.add(f); QBF[k] = f;
    const pick = q => { const o = {}; ['k', 'q', 'o', 'h', 'ae', 'ag', 'az', 'au', 'al', 'say', 'show'].forEach(x => { if (q[x] != null && q[x] !== '') o[x] = q[x]; }); return o; };
    const body = JSON.stringify(Object.assign({ name: BK[k].name, qs: (BK[k].qs || []).map(pick) }, BK[k].ix ? { ix: BK[k].ix } : {})), fp = path.join(dir, f + '.json');
    if (!fs.existsSync(fp) || fs.readFileSync(fp, 'utf8') !== body) fs.writeFileSync(fp, body); });
  fs.readdirSync(dir).forEach(x => { if (!used.has(x.replace(/\.json$/, ''))) fs.unlinkSync(path.join(dir, x)); }); }
/* ── 老師大螢幕 ── 按鈕 永遠 在 右下角 同一個 位置（#hgo）；沒有 音樂、音效 */
/* ⚔️ 左右對戰的設定頁：一頁只問一件事（live/_vz.js；老師 2026-12-31 訊息 185、2027-01-01 訊息 188 ➜ 換上正式版）*/
const PMD = require('../vs/_pmdemo.js'), VZJS = '<script>var VZPM=' + J(Object.fromEntries((PMD.ALL || PMD.ORD.concat(['auto'])).map(k => [k, PMD.html(k)]))) + ';\n' + R('../vs/_clip.js') + R('_vz.js') + '</script>';
const host = head('現場任務 大螢幕', CER + R('_first.css') + R('_vz.css') + R('_lkb.css') + PMD.CSS) + `<body class="host">
<script src="../score/url.js"></script><script src="fb.js"></script><script src="../score/qr.js"></script><script src="../g3mid/fin2enc.js"></script><script src="../g3mid/fin2enc4.js"></script><script src="../g3mid/fin2x3.js"></script><script src="../g3mid/fin2x4.js"></script><script src="../g3mid/f2bank.js"></script><script src="../g3mid/fin2rt.js"></script><script src="../vs/f2vs.js"></script>
<div id="net" class="net" hidden>📶 網路 不穩：重新 連線 中…（不用 按 任何 東西）</div>
<div id="hnav" class="hnav"><a href="../index.html">🏠 總首頁</a><a class="t" href="../teacher/index.html">老師看板</a></div>
<div id="hstp" class="hstp" hidden></div><div id="hqrc" class="sqrc hq2" hidden><div class="qrb"></div><span>📱 掃 我 登入</span></div>
<div class="scr" id="hpw" hidden><div class="in center"><h1>⚡ 現場任務</h1><div class="note">老師 密碼（跟 老師看板 一樣）</div>
 <input type="password" id="pw" autocomplete="current-password"><button id="pwgo" class="big">🔑 進去</button><div id="pwm" class="note"></div>
 <div class="note">還沒 設定 Firebase？➜ <a href="setup.html">大字版 設定頁</a></div></div></div>
<div class="scr" id="hset" hidden><div class="in"></div></div>
<div class="scr" id="hlob" hidden><div class="lob">
 <div class="lobl"><div class="lqrt">📱 學生 用 平板 掃 這個</div><div id="lqr" class="lqr"></div><div id="lurl" class="lurl"></div><button id="lcopy" class="ghost">📋 複製 網址</button></div>
 <div class="lobr"><div id="lgame" class="lgame"></div><div id="llog"></div>
  <div class="lcnt">👥 已經 加入 <b id="lcnt">0</b> 人<span class="note">（座號 亮 ＝ 已經 進來）</span></div><div id="lpl"></div>
  <div class="row cen"><button id="go" class="big go">▶ 開始</button><button class="ghost hsay hsay0">🔊 唸 正確 答案：開</button><button id="close" class="ghost">✕ 結束 這一場</button></div><div id="lmsg" class="note big2"></div></div></div></div>
<div class="scr" id="hhow" hidden><div class="in center" id="hhw"></div></div>
<div class="scr" id="hq" hidden><div class="qwrap"><div class="qmain"><div class="qtop"><span id="qn"></span><span id="qtm" class="qtm"><span id="qring" class="ring"><b id="qt">20</b></span></span><span id="qa"></span></div>
 <div id="qq" class="qq"></div><div id="qo"></div><div id="qh" class="qh" hidden></div><div id="qs"></div></div><div class="qside" id="gv"></div></div>
 <div class="hbar"><span id="hctl2"><button id="hpz" class="ghost">⏸ 暫停</button><button id="hint" class="ghost">😆 干擾：開</button></span><button id="htut" class="ghost" hidden>🧑‍🏫 請 小老師</button><button id="hsay" class="ghost hsay">🔊 唸 正確 答案：開</button><button id="hgo" class="big go"></button></div></div>
<div class="scr" id="hlb" hidden><div id="lb" class="lb on"></div><div class="hbar"><button id="hgo2" class="big go"></button></div></div>
<div class="scr" id="hend" hidden><div id="cerw"><div class="cx" id="cerst"></div></div><div class="hbar"><span id="cstn" class="note"></span><span id="awb1"></span><button id="awsk" class="ghost">⏭ 直接 看 頒獎台</button><button id="awag" class="ghost">🔁 再 看 一次</button><button id="tana" class="big go">📊 全班 錯題 分析 ➜</button></div></div>
<div class="scr" id="hana" hidden><div class="in" id="hanab"></div><div class="hbar"><span id="erw" class="note"></span><span id="gm" class="note"></span><button id="tcer" class="ghost">🏆 再看 頒獎</button><button id="close2" class="ghost">✕ 結束 這一場</button><button id="give" class="big go">🎁 發獎勵 ＋ 記 練習次數</button></div></div>
<div class="scr" id="hcr" hidden><div class="in"></div></div><div class="scr" id="hcrr" hidden><div class="in"></div></div>
<script>var VSTL=${fs.readFileSync(path.join(__dirname, '..', 'vs', 't', 'list.json'), 'utf8')};/* 第五十五次 第 7 點：⚔️ 左右 對戰 主題 清單（先 跑 node vs/_build.js）*/
var BASE='../',GR=${J(QB.GR)},LIST=${J(QB.LIST)},CHAL=${J(CHAL)},ICON=${J(QB.ICON)},CRDS=${J({ 3: CRD, 4: CRD4 })},H4S=${J(H4S)};
${RT}
${CERRT}
${R('_first.js')}
${R('_host_rt.js')}
/* 第七十八次 老師：拼音 地圖 遊戲 選單 暫時 跟 預覽 頁 listen/2026-12-07_C77/ 版面 完全 一致（從 預覽 頁 讀 出 每 一區、每 一格）*/var PMV=${J(PMVIEW())};
${STAIR}
${R('_cr_host.js')}
var SNAU=${J(Object.fromEntries(require('../phonics/_abc.js').A.map(x => [x.L, x.au])))};
${R('_snd_host.js')}
var QBF=${J(QBF)};
${R('_wa98.js')}
${R('_lkb.js')}
${R('_tgo.js')}
/* 2026-10-30 第三十四次：〔🏠 總首頁〕〔老師看板〕只 在 密碼、設定、等人（大廳）、全班 錯題 分析 畫面 出現；出題、排行榜、頒獎、課堂複習 進行中 收起來 */
(function(){var nv=document.getElementById('hnav'),ok={hpw:1,hset:1,hlob:1,hana:1},f=function(){var on=[].filter.call(document.querySelectorAll('body>.scr'),function(x){return !x.hidden}).map(function(x){return x.id});var h=!on.length||on.some(function(id){return !ok[id]});if(nv.hidden!==h)nv.hidden=h};new MutationObserver(f).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});f()})();
${require('../score/_sortbar.js').js}
</script>${VZJS}<script>${require('../score/_dsp.js').js()}</script></body></html>`;
/* ── 學生平板 ── 最上面 永遠 一行 大字：現在 要 做 什麼（#now）；沒有 任何 音效 */
const stu = head('現場任務') + `<body class="stu">
<script>window.SCLIVE=1;</script>
${CL.home(0, '../', 'school')}
<script src="fb.js"></script><script src="../score/qr.js"></script>
<div id="stp" class="stpw" hidden></div><div id="now" class="now"></div><div id="net" class="net" hidden>📶 網路 不穩：重新 連線 中…</div>
<div class="scr" id="soff" hidden><div class="in center"><div class="big2">⚡ 現場任務 還沒有 開</div><div class="note">（老師 設定好 就 可以 玩）</div></div></div>
<div class="scr" id="sout" hidden><div class="in center"><h1>🔑 登入</h1><div class="big2">輸入：你的 班級號碼〔共 5 碼〕</div><button id="sIn" class="big go">🔢 輸入</button></div></div>
<div class="scr" id="sintro" hidden><div class="in center" id="sinb"></div></div>
<div class="scr" id="swait" hidden><div class="sqw"><div id="wbody" class="wbody"></div></div></div>
<div class="scr" id="show" hidden><div class="in center" id="shw"></div></div>
<div class="scr" id="sq" hidden><div class="sqw"><div class="qtop"><span id="sqn"></span><span class="qtm"><span id="sqring" class="ring sm"><b id="sqt">20</b></span></span></div>
 <div id="sqq" class="sqq"></div><div id="sqh" class="sqh" hidden></div><div id="sqm" class="note sqm"></div><div id="sqo"></div><div id="sqr"></div><button id="kch" class="kch" hidden>📣 加油！</button></div></div>
<div class="scr" id="send" hidden><div class="in"><h1>🏁 任務 完成！</h1><div id="ew"></div></div></div>
<div id="sqrc" class="sqrc" hidden><div class="qrb"></div><span>📱 掃 我<br>登入</span></div>
<div id="res"></div><div id="gift"></div><div id="fxo"></div>
<script>window.XENDW=1;var BASE='../',MINIB=${J(QB.MINI)},MINIPM=${J(MINIPM())},MINIL3=${J(MINIL3())},MINIL3W=${J(MINIL3W())},MINIFIN=${J(MINIFIN())};
${RT}
${LOCKJS}
${R('_mini.js')}
${R('_stu_rt.js')}
</script><script>${require('../score/_dsp.js').js()}</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'host.html'), host);
/* live/pick.html ＝ 老師練習用：跟正式的大螢幕同一份設定頁，不用密碼、不連雲端、按了不會影響學生（live/_vz_try.js）*/
{ const one = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('pick.html：找不到要換的地方 ' + a.slice(0, 40)); return s.replace(a, () => b); };
  let pk = one(host, '<script src="../score/url.js"></script><script src="fb.js"></script>', '<script>window.PICK=1;</script>');
  /* 2027-01-02 預覽：全部任務的設定頁（live/_vy.js、_vy.css）只放進練習頁；老師說「同意」➜ 搬到上面的 host（做法 ＝ live/CLAUDE.md「🧭 全部任務的設定頁」）*/
  pk = one(pk, '</style></head>', R('_vy.css') + '</style></head>');
  pk = one(pk, '</body></html>', '<script>' + R('_vy.js') + '</script><script>' + R('_vz_try.js') + '</script></body></html>');
  fs.writeFileSync(path.join(__dirname, 'pick.html'), pk.replace(/<title>[^<]*/, '<title>左右對戰：設定頁（練習用，不影響學生）')); }
fs.writeFileSync(path.join(__dirname, 'index.html'), require('../lesson/_wrongzoom.js').inject(stu, path.join(__dirname, 'index.html')));   /* 第九十七次：答錯頁〔🔍〕*/
if (!fs.existsSync(path.join(__dirname, 'fb.js'))) fs.writeFileSync(path.join(__dirname, 'fb.js'), "/* live/fb.js — ⚡ 現場任務的 Firebase Realtime Database 網址（老師照大字版 live/setup.html 做好，把網址交給 Claude 貼在兩個引號中間）\n * 空白 ＝ 現場任務關著。這裡只放網址，沒有密碼、沒有姓名。 */\nwindow.LIVE_DB = '';\n");
require('./_setup_page.js');
console.log('live ok：題目 三年級 ' + QB.LIST[3].length + ' 組、四年級 ' + QB.LIST[4].length + ' 組；挑戰題 ' + CHAL[3].sp.length + '／' + CHAL[4].sp.length + ' 字；大螢幕 ' + Math.round(host.length / 1024) + ' KB、平板 ' + Math.round(stu.length / 1024) + ' KB');

require('./_prog_page.js');   /* 2026-12-15 第一百一十九次：🚀 進步 之星 怎麼 算 秒懂 動畫 ➜ live/prog.html */
/* 第一百四十二次：GitHub Pages 不 送 底線 開頭 的 檔 ➜ 外連 用 的 那 一份 叫 db.js（hope/、review2/retro.html 用）*/
fs.writeFileSync(path.join(__dirname, 'db.js'), fs.readFileSync(path.join(__dirname, '_db.js'), 'utf8'));
