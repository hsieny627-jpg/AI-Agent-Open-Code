/* vs/_build.js — ⚔️ 左右 對戰 平板 頁（2026-11-14 第五十四次）：node vs/_build.js ➜ vs/index.html
 * 題庫 vs/_data.js；程式 vs/_vs.js；成績 score/_client.js（home：登入＋送 成績）；現場任務 live/_db.js＋live/_xlive_rt.js（⏱ 倒數、時間 到 xForce）。
 * 語音：全部 用 網站 已經 有 的 預錄 語音（HiFi-Captain）；查不到 ＝ build 失敗（不 用 瀏覽器 的 機器 聲音）。 */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const D = require('./_data.js'), CL = require('../score/_client.js');
const MAPS = ['midterm/audio/s', 'g3mid/audio', 'midterm/audio', 'sentences/audio', 'G3 - L1 + L2/audio'];
const akey = s => String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const AUD = {}, ALL = {};
MAPS.forEach(d => { const o = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'aud.js'), 'utf8').match(/=(\{.*\})/s)[1]);
  Object.keys(o).forEach(k => { if (!ALL[k]) ALL[k] = ['../' + d.split(' ').join('%20') + '/' + o[k][0], o[k][1]]; }); });
const bad = [];
[3, 4].forEach(g => D.BANK[g].forEach((q, i) => {
  const k = akey(q.say); if (!ALL[k]) bad.push(g + '-' + i + ' 沒有 語音：' + q.say); else AUD[k] = ALL[k];
  if (q.o.length !== 4 || new Set(q.o).size !== 4) bad.push(g + '-' + i + ' 選項 要 4 個 不一樣');
  if (q.h.length !== 4 || q.h.slice(1).some(x => !x)) bad.push(g + '-' + i + ' 每 一個 錯 選項 要 有 💡');
  if (/[㐀-鿿]/.test(q.q + q.o.join('') + q.cuet)) bad.push(g + '-' + i + ' 題目／選項 要 全 英文');
  if (!q.ag.length || !q.az) bad.push(g + '-' + i + ' 要 有 逐字 中文、整句 中文');
}));
/* 戊：同 一個 句型 至少 要 有 兩個「正確 答案 不一樣」的 題目（才 能 配對）*/
/* 現在真的會出的題目（off ＝ 2026-12-29 換掉的舊題，只留給老師看板查舊成績）；i ＝ 題號 */
const LIVEQ = { 3: [], 4: [] }; [3, 4].forEach(g => { LIVEQ[g] = D.BANK[g].map((q, i) => { const n = Object.assign({ i }, q); delete n.was; return n; }).filter(q => !q.off); });
[3, 4].forEach(g => { const F = {}; LIVEQ[g].forEach(q => { (F[q.f] = F[q.f] || new Set()).add(q.o[0]); }); Object.keys(F).forEach(f => { if (F[f].size < 2) bad.push(g + ' ' + f + ' 配不成 對'); }); });
if (bad.length) { console.error('✗ ' + bad.join('\n✗ ')); process.exit(1); }
const J = o => JSON.stringify(o).replace(/</g, '\\u003c');
/* ══ 2026-11-15 第五十五次 第 7 點：任何 一個 主題 都 可以 ⚔️ 左右 對戰 ══
 * 題目 ＝ ⚡ 現場任務 同 一份（live/_qbank.js 的 GR：10 種 句型遊戲＋Review 1 遊戲）➜ vs/t/主題.js（平板 選到 才 載入）。
 * 只 用 四選一（ty mc、2～4 個 選項）；🎧 聽力題 不 用（兩 人 一台 同時 放 聲音 會 互相 干擾）。
 * 成績 ＝ g年級gm_vs-主題（例 g3gm_vs-sg1）、第幾題 ＝ 原本 遊戲 的 第幾題 ➜ 老師看板 錯題 分析 自動 用 原本 遊戲 的 題庫（score/_teacher.js bankOf）。 */
const QB = require('../live/_qbank.js')(), TDIR = path.join(__dirname, 't'), TLIST = { 3: [], 4: [] };
if (!fs.existsSync(TDIR)) fs.mkdirSync(TDIR);
const unI = h => String(h == null ? '' : h).replace(/§i:([^§]+)§/g, (m, k) => QB.ICON[k] || '');
const stripT = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const MEMLB = {}, FILLBAD = [];
[3, 4].forEach(g => QB.LIST[g].forEach(k => { const G = QB.GR[k];
  const qs = G.qs.filter(q => q.ty === 'mc' && !q.ls && !q.al && q.o && q.o.length >= 2 && q.o.length <= 4).map(q => ({
    t: unI(q.t), o: q.o.map(unI), ot: q.ot, h: q.o.map((x, j) => j ? (q.h || '') : ''), ag: (q.ag || []).reduce((o, w) => { if (/^[.?!,]+$/.test(w[0]) && o.length) o[o.length - 1] = [o[o.length - 1][0] + w[0], o[o.length - 1][1]]; else o.push(w); return o; }, []),   /* 句點、問號 接 在 前一個 字 */ az: q.az || (q.ag || []).map(w => w[1]).filter(Boolean).join(' ') || stripT((/<small>([\s\S]*?)<\/small>/.exec(q.t) || ['', ''])[1]),   /* 沒有 整句 翻譯 ＝ 用 逐字 中文 接 起來 */ au: q.au || '', ae: q.ae || q.ot[0], i: q.i }));
  /* 2026-12-27：✏️ 填空題（I like to ＿＿ badminton.）的答案頁以前只寫「play」、下面沒有中文 ➜ 寫整句：每個字下面有中文、整句中文、唸整句（框起來的還是填進去的那個字：onlyAns）*/
  if (/8$/.test(k)) { const BK = require('../score/_bank.js'), dir = k.charAt(0) === '3' ? 'G3 - L1 + L2' : k.charAt(0) === '4' ? 'sentences' : 'review1';
    qs.forEach(q => { if (!/class="blk"/.test(q.t)) return; const s = stripT(q.t.replace(/<br>[\s\S]*$/, '').replace(/<span class="blk">[^<]*<\/span>/, ' ' + q.ot[0] + ' ')).replace(/ ([?.,!])/g, '$1').replace(/ (['’](s|m|re)\b)/g, '$1').replace(/^./, c => c.toUpperCase());
      const x = BK.enrich(dir, { q: s, o: [s], sp: s }); if (!BK.okZ(x.az, s) || !x.au || x.ag.some(w => /[A-Za-z]/.test(w[0]) && !w[1] && !/^(to|a|an|the)$/i.test(w[0]))) { FILLBAD.push(k + ' ' + s + '｜' + x.az + '｜' + (x.au ? '' : '沒有語音') + '｜' + x.ag.filter(w => !w[1]).map(w => w[0]).join(',')); return; }
      q.ae = s; q.az = x.az; q.au = x.au; q.ag = x.ag.reduce((o, w) => { if (/^[.?!,]+$/.test(w[0]) && o.length) o[o.length - 1] = [o[o.length - 1][0] + w[0], o[o.length - 1][1]]; else o.push(w); return o; }, []); }); }
  qs.forEach(q => { if (!q.ag.length) q.ag = [[q.ae, q.az]]; });   /* 沒有 逐字 中文 ＝ 整個 答案 ＋ 中文 意思 */
  /* 2026-12-27：「my father 我的爸爸 ➜ He」的答案頁以前寫成 He ＝ 我的爸爸 ➜ He ＝ 他，唸老師錄的 he／she */
  qs.forEach(q => { const m = /^my [^<]+<br><small>我的 ?([^<]+)<\/small>$/.exec(q.t); if (!m || !/^(He|She)$/.test(q.ae)) return; const z = q.ae === 'He' ? '他' : '她'; q.ag = [[q.ae, z]]; q.az = '我的' + m[1] + ' ➜ ' + z; q.au = '../g3l34/audio/t/' + q.ae.toLowerCase() + '.mp3'; if (!fs.existsSync(path.join(__dirname, q.au))) throw new Error('沒有語音 ' + q.au); });
  for (let j = qs.length - 1; j >= 0; j--) if (!/[㐀-鿿]/.test(qs[j].az)) qs.splice(j, 1);   /* 沒有 中文 意思 的 題目（例：哪個 字母 不 發音）不 放 */
  if (qs.length < 4 || new Set(qs.map(q => q.ot[0])).size < 2) return;
  qs.forEach(q => { q.az = require('../score/_zsp.js').sen(q.az); });   /* 整句中文：詞和詞空一格（老師第三十八次）*/
  qs.forEach(q => { if (/[.?!]$/.test(q.ae) && / /.test(q.ae) && !require('../score/_bank.js').okZ(q.az, q.ae)) throw new Error('⚔️ ' + k + ' 第 ' + q.i + ' 題的整句中文不對：' + q.ae + ' ⇒ ' + q.az + '（補在那個網站 _data.js 的 TRX）'); });   /* 2026-12-27：以前會寫成「是 他 你的 爸爸」「🙋 句尾是 .」 */
  /* 2026-12-28 第一百五十次（老師訊息 126-5）：錯的選項也要是正確的英文 ＝ vs/_ok150.js；舊題號照樣查得到（ix） */
  const tk = k.replace(/^[34]/, ''), file = g + '_' + tk + '.js', OK5 = require('./_ok150.js').fix(g, tk, qs), nmV = '⚔️ 左右 對戰｜' + G.nm, bq = q => require('./_more.js').bankQ(Object.assign({}, q, { h: [].concat(q.h || []) }), nmV);
  fs.writeFileSync(path.join(TDIR, file), 'VST(' + J({ k: tk, g, nm: G.nm, sec: G.sec, qs: OK5.qs }) + ');');
  if (OK5.old.length) { const QA = OK5.qs.concat(OK5.old); MEMLB['g' + g + 'gm_vs-' + tk] = { name: nmV, qs: QA.map(bq), ix: QA.map(q => q.i) }; }
  /* 2026-12-25 第一百五十次：記憶配對變成的題目（原本的遊戲沒有題庫）➜ 老師看板的題目從這裡來 */
  if (/_6$|^sg6$/.test(tk) && !OK5.old.length) MEMLB['g' + g + 'gm_vs-' + tk] = { name: '⚔️ 左右 對戰｜' + G.nm, qs: qs.map((q, j) => require('./_more.js').bankQ(Object.assign({}, q, { h: [].concat(q.h || []) }), '⚔️ 左右 對戰｜' + G.nm)) };
  TLIST[g].push({ k: tk, nm: G.nm, sec: G.sec, n: qs.length }); }));
if (FILLBAD.length) console.log('⚠ 填空題寫不出整句 ' + FILLBAD.length + ' 題：\n  ' + [...new Set(FILLBAD)].join('\n  '));
/* 2026-12-03 第六十九次 第 1 點：更多 主題（三、四年級 第三、四課、期末 25 題、自然發音）＝ vs/_more.js；放 在 清單 最 前面 */
let A3SRC = '';
const LOCKSRC = fs.readFileSync(path.join(__dirname, '_lock.js'), 'utf8');   /* 🔒 手指滑動，網頁不會跟著跑（老師 2026-12-29 訊息 146）*/
{ const MM = require('./_more.js'), MO = MM.topics(); [3, 4].forEach(g => { const L = MO[g].map(tp => { fs.writeFileSync(path.join(TDIR, g + '_' + tp.k + '.js'), (tp.pre || '') + 'VST(' + J({ k: tp.k, g, nm: tp.nm, sec: tp.sec, css: tp.css, qs: tp.qs, ls: tp.ls || 0, max: tp.max || 0, tmin: tp.tmin || 0, seq: tp.seq || 0, sq5: tp.sq5 || undefined, sqp: tp.sqp || undefined, mix: tp.mix || undefined }) + ');'); return { k: tp.k, nm: tp.nm, sec: tp.sec, n: tp.qs.length, ls: tp.ls || 0, max: tp.max || 0 }; }); TLIST[g] = L.concat(TLIST[g]); });
  /* 第七十次：新 主題（🎧 聽力、🔤 自然發音 新 考法）的 老師看板 題庫 ＝ score/_bank.js 讀 */
  fs.writeFileSync(path.join(__dirname, '_lbank.json'), JSON.stringify(Object.assign(MM.LB, MEMLB))); }
/* 2026-12-25 第一百五十次：🏁 期末〔新版〕三、四年級各 5 個主題（f2a～f2e）。題庫加密，所以 vs/t/ 裡沒有檔（enc:1）；平板拿到鑰匙才解開 ➜ vs/f2vs.js 換成題目。題數 ＝ 量測 vs/_verify_f2.js 會核對 */
{ const F2V = require('./f2vs.js'), F2N = { 3: { g: 188, a: 48, b: 96, c: 138, d: 178, e: 82 }, 4: { g: 179, a: 50, b: 104, c: 140, d: 193, e: 89 } };
  [3, 4].forEach(g => { TLIST[g] = Object.keys(F2N[g]).map(k => ({ k: 'f2' + k, nm: F2V.nm(g, k), sec: '🏁 期末〔新版〕：期末 終極任務（🔑 要通關密語，只在學校用）', n: F2N[g][k], enc: 1 })).concat(TLIST[g]); });
  /* 公開的一格漫畫（全部都放；考題自己的圖在加密題庫裡）*/
  const SCN = require('../g3mid/_scenes.js'), ART = require('../g3mid/_fin_art.js'), o = {}; SCN.KEYS.forEach(k => { o[k] = SCN.svg(k); });
  Object.keys(ART.SCENE).forEach(k => { o[k] = '<svg class="scv sc-' + k + '" viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg">' + ART.SCENE[k] + '</svg>'; });
  /* 3D 對戰沒有整句的時候用的句子 ＝ 這個年級的期末句型（vs/t/年級_se.js）*/
  { const src = fs.readFileSync(path.join(__dirname, '_a3.js'), 'utf8'), V3 = new Function(src + ';return VSA3;')(), FX = {}; [3, 4].forEach(g => { let d = null; new Function('VST', fs.readFileSync(path.join(TDIR, g + '_se.js'), 'utf8'))(x => { d = x; }); const seen = {}, L = []; d.qs.forEach(q => { if (q) V3.lines({ gl: q.gl, ag: q.ag, az: q.az }, 'se').forEach(o => { const k = o.w.join(' '); if (!seen[k]) { seen[k] = 1; L.push([o.w, o.g, o.z]); } }); }); if (L.length < 30) { console.error('✗ 3D 對戰的句子太少 ' + g + '：' + L.length); process.exitCode = 1; } FX[g] = L; }); if (src.indexOf('{}/*FALLX*/') < 0) { console.error('✗ _a3.js 找不到 FALLX'); process.exitCode = 1; } const PRE = JSON.parse(fs.readFileSync(path.join(__dirname, '_a3pre.json'), 'utf8')); Object.keys(PRE).forEach(k => PRE[k].forEach(u => { if (!fs.existsSync(path.join(__dirname, u))) { console.error('✗ 先下載的圖不見了（node vs/_a3pre.js 重跑）：' + u); process.exitCode = 1; } })); if (src.indexOf('{}/*PREX*/') < 0) { console.error('✗ _a3.js 找不到 PREX'); process.exitCode = 1; } A3SRC = src.replace('{}/*FALLX*/', () => J(FX)).replace('{}/*PREX*/', () => J(PRE)); }
  /* 🙋 一人一台的 3D 對戰（期末新版等 25 題闖關用；vs/_a3one.js）*/ fs.writeFileSync(path.join(__dirname, 'a3one.js'), '/* vs/a3one.js — node vs/_build.js 產生（不要直接改）：vs/_lock.js ＋ vs/_a3.js ＋ vs/_a3one.js */\n' + LOCKSRC + A3SRC + fs.readFileSync(path.join(__dirname, '_a3one.js'), 'utf8'));
  fs.writeFileSync(path.join(__dirname, 'f2hw.js'), '/* vs/f2hw.js — node vs/_build.js 產生（不要直接改）：四線格寫字板，內容 ＝ vs/_hwvs.js */\n' + require('./_hwvs.js').JS + '\nwindow.F2HWCSS=' + J(require('./_hwvs.js').CSS) + ';\n');
  const css = (SCN.CSS + '\n' + ART.CSS).replace(/^\s*\.scv\{[^}]*\}/, '');
  fs.writeFileSync(path.join(__dirname, 'f2art.js'), '/* vs/f2art.js — node vs/_build.js 產生（不要直接改）：g3mid/_scenes.js＋_fin_art.js 全部的一格漫畫 */\nwindow.F2ART=' + J(o) + ';window.F2ARTCSS=' + J(css) + ';\n'); }
/* 第九十三次 H：別的 年級 的 題目 成績 ＝ g?gm_vs-o主題（伺服器 底線 後面 最多 16 個 字）➜ 主題 名字 不 可以 o 開頭、vs-o主題 ≦ 16 */
Object.keys(TLIST).forEach(g => TLIST[g].forEach(x => { if (/^o/.test(x.k)) throw new Error('⚔️ 主題 不 可以 o 開頭：' + x.k); if (('vs-o' + x.k).length > 16) throw new Error('⚔️ 主題 名字 太 長（vs-o' + x.k + ' > 16）'); }));
/* 🎤 口說 5 題（老師 2026-12-30 訊息 162、164：獨立的學習主題，列入正式成績）：題目檔由 vs/_say_build.js 產生，平板用 vs/say.html */
TLIST[4].unshift(require('./_say5.js').entryB, require('./_say5.js').entry);
TLIST[3].unshift(require('./_say5.js').entryB3);   /* 三年級（老師 2026-12-31 訊息 175～177）*/
fs.writeFileSync(path.join(TDIR, 'list.json'), JSON.stringify(TLIST));
const CSS = `

/* 2026-12-10 第九十九次：⚔️ 5 種 新 玩法 */
.vh.pm .vq.pmhide{display:none}
.vpmq{font-size:clamp(20px,3.2vh,30px);font-weight:800;color:#FFD24A;text-align:center;margin:4px 0}.vpmq small{display:block;color:#fff;font-weight:700;font-size:.85em;opacity:.9}
.varena,.vrsky{position:relative;flex:1;min-height:clamp(250px,44vh,470px);border-radius:24px;overflow:hidden}
.varena{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:min-content;gap:clamp(10px,1.6vh,16px);align-content:start;padding:clamp(10px,1.6vh,16px) clamp(8px,1vw,12px) clamp(86px,13vh,120px);background:radial-gradient(ellipse at 50% 105%,#2E4A8F 0,#1B2F6B 45%,#0D1B4A 100%);box-shadow:inset 0 0 40px rgba(128,222,234,.35)}
.vb.vorb{min-height:64px;padding:10px 12px;border-radius:24px;border:3px solid #80DEEA;background:radial-gradient(ellipse at 30% 25%,rgba(128,222,234,.55),rgba(13,27,74,.92) 70%);color:#fff;box-shadow:0 0 18px rgba(128,222,234,.45);font-size:clamp(18px,2.8vh,28px);animation:vbob 2.6s ease-in-out infinite;animation-delay:var(--d)}
@keyframes vbob{50%{transform:translateY(-7px)}}
.vorb.lock,.vorb.dim,.vorb.ok,.vorb.no{animation:none}
.vduo{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;align-items:flex-end;gap:6px;pointer-events:none}
.vhero{width:clamp(60px,9vh,84px);height:clamp(60px,9vh,84px);border-radius:16px;object-fit:cover;border:3px solid var(--gold);box-shadow:0 0 18px rgba(255,210,74,.55);background:#222}
.vpet{width:clamp(44px,6.5vh,60px);height:clamp(44px,6.5vh,60px);border-radius:50%;object-fit:cover;border:3px solid #fff;background:#222;position:relative;z-index:3;transition:transform .45s cubic-bezier(.3,1.4,.6,1)}
.vrsky{background:radial-gradient(ellipse at 50% 100%,#1A237E 0%,#0A0F2C 70%)}
.vrsky::before{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 35%,#fff,transparent),radial-gradient(1px 1px at 40% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 85% 80%,#fff,transparent),radial-gradient(1px 1px at 25% 55%,#fff,transparent);opacity:.8}
.vb.vrune{position:absolute;left:-75%;min-height:60px;padding:6px 16px 6px 12px;border-radius:30px;border:3px solid #B39DDB;background:linear-gradient(90deg,rgba(124,77,255,0) 0%,rgba(124,77,255,.55) 30%,#311B92 70%);color:#fff;font-size:clamp(18px,2.8vh,28px);white-space:nowrap;animation:vfly var(--t) linear infinite;animation-delay:var(--d);z-index:2}
.vb.vrune::after{content:'✦';color:#E1BEE7;margin-left:8px;text-shadow:0 0 10px #E040FB}
@keyframes vfly{from{left:-75%}to{left:105%}}
.vrsky.lock .vrune,.vrune.lock,.vrune.dim,.vrune.ok,.vrune.no{animation-play-state:paused}
.vcaster{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);width:clamp(58px,8.5vh,76px);height:clamp(58px,8.5vh,76px);border-radius:50%;object-fit:cover;border:3px solid var(--gold);box-shadow:0 0 20px rgba(255,213,79,.6);pointer-events:none;z-index:1}
.vbolt{position:absolute;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle,#fff,#E040FB 50%,transparent 70%);box-shadow:0 0 26px #E040FB;z-index:5;transition:left .45s ease-in,top .45s ease-in;pointer-events:none}
.vtfc .vtw{display:inline-block;padding:0 4px;border-radius:8px}
.vtfc.pick .vtw{cursor:pointer;outline:2px dashed #7986CB;margin:3px;min-height:52px;line-height:52px;padding:0 10px}
.vtfc .vtw.hit{background:#E53935;color:#fff;outline:none}.vtfc .vtw.miss{background:#9E9E9E;color:#fff;outline:none}
.vscan{position:relative;overflow:hidden}.vscan::after{content:'';position:absolute;top:0;bottom:0;width:30%;left:-30%;background:linear-gradient(90deg,transparent,rgba(128,222,234,.6),transparent);animation:vscan 2.4s linear infinite;pointer-events:none}
@keyframes vscan{to{left:110%}}
.vflash{animation:vflash .6s ease-out}@keyframes vflash{0%{box-shadow:0 0 0 0 #fff}40%{box-shadow:0 0 60px 26px #FFF59D}100%{box-shadow:0 0 0 0 transparent}}
.vcar{display:inline-flex;flex-direction:column;align-items:center;justify-content:center}.vcar small{font-size:clamp(18px,2.4vh,24px);color:#7A4D00;font-weight:800;max-height:0;opacity:0;overflow:hidden;transition:opacity .2s}
.vcars.rd .vcar.read{background:linear-gradient(#FFE082,#FFB300);transform:translateY(-8px) scale(1.06)}.vcars.rd .vcar.read small,.vcars.done .vcar small{max-height:2em;opacity:1}
#vbeam{position:fixed;left:0;right:0;top:clamp(54px,8vh,74px);height:clamp(30px,4.4vh,42px);z-index:4;display:none;background:rgba(10,6,36,.85);border-bottom:2px solid rgba(255,255,255,.12)}
#vbeam canvas{position:absolute;inset:0;width:100%;height:100%}#vbeam b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(16px,2.2vh,20px);text-shadow:0 0 6px #000,0 0 10px #000;white-space:nowrap;pointer-events:none}
body.vbm.playing #vbeam{display:block}body.vbm.playing #vsplit{top:calc(clamp(54px,8vh,74px) + clamp(30px,4.4vh,42px))}
body.vfin #vbeam{background:linear-gradient(90deg,#7A4A00,#3A2400,#7A4A00)}body.vfin #vbeam b{color:#FFE082}
.vhfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:6}
.vult{position:absolute;inset:0;z-index:7;display:flex;align-items:center;justify-content:center;pointer-events:none;font-size:clamp(30px,5.5vh,56px);font-weight:900;color:#fff;text-align:center;text-shadow:0 0 20px #FF6D00,0 0 40px #FF3D00;animation:vult 1.3s ease-out forwards;background:radial-gradient(circle,rgba(255,145,0,.5),rgba(255,61,0,.12) 55%,transparent 75%)}
@keyframes vult{0%{transform:scale(.3);opacity:0}25%{transform:scale(1.12);opacity:1}70%{opacity:1}100%{transform:scale(1.35);opacity:0}}
.vcombo{align-self:center;background:linear-gradient(90deg,#FF6D00,#FFB300);color:#1B1640;border-radius:999px;padding:2px 16px;font-size:clamp(16px,2.2vh,22px);font-weight:900}
.vcz{display:block;font-size:.6em;opacity:.85}.vp .vst3{background:linear-gradient(90deg,#FF6D00,#FFB300)!important;color:#1B1640}
@media (prefers-reduced-motion:reduce){.vrune,.vorb,.vscan::after{animation-duration:0s!important}}
.vtf{display:flex;flex-direction:column;gap:14px;flex:1;justify-content:center}
.vtfc{background:#fff;color:#1B1640;border-radius:22px;padding:18px;text-align:center;font-size:clamp(24px,4vh,40px);font-weight:800;box-shadow:0 0 0 5px #FFD24A,0 0 30px rgba(255,210,74,.7);animation:vzap .5s ease-out}
@keyframes vzap{0%{transform:scale(.6);filter:brightness(3)}100%{transform:scale(1)}}
.vtfb{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.vb.vyes,.vb.vno{min-height:clamp(90px,15vh,150px);font-size:clamp(40px,7vh,70px);display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:22px}
.vb.vyes small,.vb.vno small{font-size:clamp(18px,2.6vh,26px)}.vb.vyes{background:#E8FFF1;color:#14803F}.vb.vno{background:#FFECEC;color:#C62828}
.vspot{display:flex;flex-direction:column;gap:14px;flex:1;justify-content:center}
.vsen{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;background:#fff;border-radius:22px;padding:16px;font-size:clamp(24px,4vh,40px);font-weight:800;color:#1B1640}
.vsw{font:inherit;color:inherit;background:#F1EEFF;border:3px solid #C9BEFF;border-radius:14px;padding:4px 12px;min-height:56px;cursor:pointer}.vsw.p{background:none;border:0;padding:4px 0}
.vsw.hit{background:#FFE0E0;border-color:#E53935;text-decoration:line-through;text-decoration-color:#E53935}.vsw.miss{background:#eee;border-color:#999}
.vfix{display:grid;grid-template-columns:1fr 1fr;gap:12px;animation:vzap .4s}.vfix .vfxq{grid-column:1/-1;text-align:center;color:#FFD24A;font-weight:800;font-size:clamp(20px,3vh,28px)}
.vtrain{display:flex;flex-direction:column;gap:14px;flex:1;justify-content:center}
.vcars{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;background:linear-gradient(#2A1E66,#170C3E);border-radius:22px;padding:16px 12px;border-bottom:8px solid #8B7BD8}
.vcar{font:inherit;font-size:clamp(22px,3.6vh,36px);font-weight:800;min-height:64px;padding:6px 14px;border-radius:14px 14px 8px 8px;background:linear-gradient(#fff,#E8E2FF);color:#1B1640;border:3px solid #7C5CFF;box-shadow:0 6px 0 #3D2B99;cursor:pointer;transition:transform .2s}
.vcar.sel{background:#FFD24A;border-color:#fff;transform:translateY(-8px)}.vcar.sw{animation:vzap .35s}
.vloco{font-size:clamp(40px,6vh,60px)}.vcars.go{animation:vgo 1s ease-in forwards}@keyframes vgo{100%{transform:translateX(30%);opacity:.3}}
.vb.vgo{min-height:72px;font-size:clamp(22px,3.4vh,32px);background:linear-gradient(#FFE27A,#FFB800);color:#1B1640;border-radius:20px;text-align:center}
@font-face{font-family:Andika;src:url(../words/fonts/andika-700.woff2) format('woff2');font-weight:700}
:root{--bg:#120B33;--l:#2F6BFF;--r:#FF4F8B;--gold:#FFD24A;--ok:#2BB673;--no:#FF5A5A;--card:#FFFFFF;--ink:#1B1640}
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;-webkit-text-size-adjust:100%}
body{background:radial-gradient(120% 90% at 50% 0%,#3A1F8F 0%,var(--bg) 60%);color:#fff;font:700 16px/1.35 system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif;-webkit-user-select:none;user-select:none}
.en{font-family:Andika,system-ui,sans-serif}
#vtop{position:fixed;left:0;right:0;top:0;height:clamp(54px,8vh,74px);display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 10px;background:linear-gradient(90deg,rgba(47,107,255,.55),rgba(18,11,51,.9) 40%,rgba(18,11,51,.9) 60%,rgba(255,79,139,.55));border-bottom:2px solid rgba(255,255,255,.18);z-index:5}
.vp{display:flex;align-items:center;gap:10px;font-size:clamp(15px,2.1vw,22px);min-width:0}.vp b{white-space:nowrap}.vp span{background:rgba(0,0,0,.35);border-radius:999px;padding:2px 10px;white-space:nowrap}
#vp1{justify-content:flex-end}
.vgoal{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:linear-gradient(135deg,#1b5e20,#2e7d32);color:#fff;border:4px solid #ffd54f;border-radius:24px;padding:22px 34px;text-align:center;box-shadow:0 0 40px rgba(255,213,79,.7);animation:vgoal .45s ease-out;pointer-events:none}.vgoal b{display:block;font-size:clamp(28px,5vw,52px);color:#ffd54f}.vgoal span{display:block;font-size:clamp(18px,2.8vw,28px);margin-top:8px;line-height:1.4}@keyframes vgoal{from{transform:translate(-50%,-50%) scale(.4);opacity:0}to{transform:translate(-50%,-50%) scale(1);opacity:1}}
.vmid{display:flex;flex-direction:column;align-items:center;line-height:1.1}.vmid #vrnd{font-size:clamp(16px,2.2vw,24px);color:var(--gold)}.vmid{min-width:0;flex:0 1 auto;max-width:44vw}.vmid #vmode{font-size:clamp(11px,1.3vw,14px);opacity:.8;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#vtop .vp{flex:0 0 auto}
#vsplit{position:fixed;left:0;right:0;bottom:0;top:clamp(54px,8vh,74px);display:grid;grid-template-columns:1fr 1fr}body.one1 #vsplit{grid-template-columns:1fr}body.one1 #vsplit:after,body.one1 #h1{display:none}/* 一人一台：整個畫面 ➜ 字放大 */body.one1 #h0 .vq{flex-shrink:0;padding-bottom:12px}body.one1 #h0:not(.fb):not(.nz) .vq{font-size:clamp(34px,6vh,62px)}body.one1 #h0:not(.fb):not(.nz) .vb{font-size:clamp(32px,5.4vh,56px)}body.one1 #h0.fb>*{zoom:1.32}@media (orientation:portrait){body.one1 #h0:not(.fb):not(.nz) .vq{font-size:52px}body.one1 #h0:not(.fb):not(.nz) .vb{font-size:46px}body.one1 #h0.fb>*{zoom:1.5}}@media (orientation:landscape) and (max-height:640px){body.one1 #h0:not(.fb):not(.nz) .vq{font-size:44px}body.one1 #h0:not(.fb):not(.nz) .vb{font-size:42px}body.one1 #h0.fb>*{zoom:1.2}}
#vsplit:after{content:'';position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:linear-gradient(var(--l),var(--gold),var(--r));box-shadow:0 0 18px rgba(255,210,74,.6)}
.vh{position:relative;display:flex;flex-direction:column;gap:clamp(8px,1.4vh,14px);padding:clamp(10px,1.6vh,18px) clamp(10px,1.8vw,22px) clamp(12px,2vh,22px);overflow:hidden}
#h0{background:linear-gradient(180deg,rgba(47,107,255,.22),rgba(47,107,255,0) 60%)}#h1{background:linear-gradient(180deg,rgba(255,79,139,.22),rgba(255,79,139,0) 60%)}
.vh.off{align-items:center;justify-content:center;opacity:.55}.vsolo{font-size:clamp(22px,3vw,34px);text-align:center}
.vtb{height:10px;border-radius:999px;background:rgba(255,255,255,.15);overflow:hidden}.vtb i{display:block;height:100%;width:100%;background:linear-gradient(90deg,var(--ok),var(--gold),var(--no));transition:width .1s linear}
.vrc{align-self:center;background:#7C5CFF;border-radius:999px;padding:4px 16px;font-size:clamp(15px,1.9vw,20px);animation:vpop .5s}
.vcue{display:flex;align-items:center;justify-content:center;gap:14px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);border-radius:22px;padding:clamp(6px,1vh,12px)}
.vjob{flex-direction:column;gap:2px;padding:6px 14px 8px}.vjob img{height:clamp(110px,23vh,240px);width:auto;border-radius:18px;display:block}.vjob b{font-size:clamp(22px,3.4vh,36px);font-weight:900;line-height:1.2;color:#fff}.vce{font-size:clamp(52px,9vh,96px);line-height:1;filter:drop-shadow(0 6px 10px rgba(0,0,0,.4))}.vct{font-size:clamp(30px,5.4vh,60px);color:var(--gold);background:rgba(0,0,0,.35);border-radius:16px;padding:0 16px}
.vq{background:var(--card);color:var(--ink);border-radius:20px;padding:clamp(8px,1.4vh,14px) 14px;text-align:center;font-size:clamp(26px,4.6vh,46px);box-shadow:0 6px 0 rgba(0,0,0,.25)}
.vzw{display:inline-flex;flex-direction:column;align-items:center;vertical-align:top}.vzw b{font-weight:inherit}.vzw small{display:block;font-family:system-ui,"PingFang TC",sans-serif;font-size:max(20px,.52em);line-height:1.25;font-weight:800;color:#5B4BB7;white-space:nowrap}.vct .vzw small{color:#FFE9A8}.zhon .vzw{margin:0 .1em}.zhlong .vq.rich,.zhlong .vq{font-size:clamp(18px,2.7vh,28px);line-height:1.15;padding:6px 8px}.zhlong .vzw small{font-size:max(18px,.72em);line-height:1.15}.zhlong .vq .vask{font-size:18px;margin:0}.zhlong .vq .vqq{font-size:1em!important}
.vq u{text-decoration:none;border-bottom:4px solid #7C5CFF;display:inline-block;min-width:3em}
.vo{flex:1;display:grid;gap:clamp(8px,1.3vh,14px);min-height:0}
.vb{position:relative;min-height:72px;border:0;border-radius:18px;color:#fff;font-size:clamp(20px,3.4vh,36px);padding:8px 10px 8px 44px;text-align:left;box-shadow:0 6px 0 rgba(0,0,0,.3),inset 0 2px 0 rgba(255,255,255,.35);cursor:pointer;touch-action:manipulation;transition:transform .08s,opacity .2s}
.vb:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.3)}
.vb em{position:absolute;left:10px;top:50%;transform:translateY(-50%);font-style:normal;width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.25);font-size:16px;display:flex;align-items:center;justify-content:center}
.vb:nth-child(1){background:#E21B3C}.vb:nth-child(2){background:#1368CE}.vb:nth-child(3){background:#D89E00}.vb:nth-child(4){background:#26890C}
/* 2026-12-25 第一百五十次：題目頁放不下才縮（_vs.js qfit）*/.vo{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.vo .vb:nth-child(3):last-child{grid-column:1/-1}
.vh.q1 .vb{font-size:clamp(20px,2.7vh,29px);line-height:1.18;padding:4px 6px 4px 40px}.vh.q1 .vb>.vazL{font-size:max(25px,1.2em)}.vh.q3 .vb>.vazL{font-size:max(22px,1em)}.vh.q1 .vb .vpo svg.scv{height:clamp(56px,10.6vh,126px)}.vh.q1{gap:clamp(6px,1vh,10px)}
.vh.q2 .vq{font-size:clamp(20px,2.7vh,30px);line-height:1.2;padding:6px 10px}.vh.q2 .vq.rich{font-size:clamp(19px,2.4vh,27px)}.vh.q2.zhlong .vq,.vh.q2.zhlong .vq.rich{font-size:clamp(18px,2.2vh,24px)}.vh.q2 .vlsn{font-size:clamp(28px,3.6vh,40px);line-height:1.1}.vh.q2 .vo{gap:clamp(6px,.8vh,9px)}
.vh.q3 .vb{font-size:clamp(20px,2.25vh,25px);line-height:1.12;min-height:58px}.vh.q3 .vq{font-size:clamp(19px,2.2vh,25px)}.vh.q3.zhlong .vq,.vh.q3.zhlong .vq.rich{font-size:clamp(18px,1.9vh,21px);line-height:1.08}.vh.q3 .vzw small{font-size:max(17px,.72em);line-height:1.1}.vh.q3 .vb .vpo svg.scv{height:clamp(50px,7.4vh,100px)}.vh.q3 .vq .vpic svg.scv{height:clamp(70px,11vh,130px)}
.vh.q4 .vst{display:none}.vh.q4 .vb{font-size:20px;line-height:1.08;min-height:56px;padding:2px 6px 2px 38px}.vh.q4 .vrc{padding:0 12px;font-size:15px}.vh.q4{gap:5px;padding-top:6px;padding-bottom:8px}.vh.q4 .vq{padding:3px 8px}
/* 2027-01-01：🔍 找碴掃描 ① 還沒點出錯的字，②的兩個選項先不出現（以前一開始就看得到 ＝ 直接知道哪一個字錯），位置先留好、不會跳 ② 有圖的題目，②的選項以前被切到畫面外 ➜ 放不下就把圖和字縮小（q5、q6 只有這一種玩法用）*/
.vfix[hidden]{visibility:hidden}.vh.q5 .vjob{flex-direction:row;gap:14px;padding:3px 12px}.vh.q5 .vjob img{height:clamp(58px,12vh,130px)}.vh.q5 .vjob b{font-size:clamp(20px,2.6vh,28px)}.vh.q5 .vspot{gap:6px;justify-content:flex-start;padding-top:1vh}.vh.q5 .vsen{padding:8px;gap:6px;font-size:clamp(22px,3.8vh,36px)}.vh.q5 .vsw{min-height:52px;padding:2px 10px}.vh.q5 .vpmq{font-size:clamp(18px,2.6vh,25px);margin:0;line-height:1.2}.vh.q5 .vfix{gap:4px 10px}.vh.q5 .vfix .vfxq{font-size:clamp(18px,2.6vh,25px);line-height:1.2}
.vh.q6 .vjob img{height:clamp(46px,8vh,86px)}.vh.q6 .vsen{padding:5px;gap:4px;font-size:clamp(20px,2.6vh,28px)}.vh.q6 .vsw{min-height:38px;border-width:2px;padding:1px 8px}.vh.q6 .vfix .vb{min-height:46px}.vh.q6 .vpmq,.vh.q6 .vfix .vfxq{font-size:17px}/* 有圖又有對話的題目，老師的電腦放不下 ➜ 圖放在對話的左邊 */.vh.q6 .vq .vpic{display:inline-flex;vertical-align:middle;margin-right:18px}.vh.q6 .vq .vpic svg.scv{height:clamp(66px,11vh,130px)}
/* 🐾 光球、⚡ 真假：老師的電腦、平板上面那一條佔掉高度 ➜ 最下面被切掉一點 */.vh.q4 .varena{min-height:clamp(190px,40vh,470px);padding-bottom:clamp(62px,13vh,120px)}.vh.q4 .vhero{width:clamp(48px,9vh,84px);height:clamp(48px,9vh,84px)}.vh.q4 .vpet{width:clamp(38px,6.5vh,60px);height:clamp(38px,6.5vh,60px)}.vh.q6 .varena{min-height:150px;padding:8px 10px 50px;gap:8px}.vh.q6 .varena .vb{padding-left:14px;min-height:46px}.vh.q6 .vhero{width:42px;height:42px}.vh.q6 .vpet{width:34px;height:34px}.vh.q4 .vtf{gap:clamp(7px,1.6vh,14px)}.vh.q4 .vtfc{padding:clamp(7px,1.8vh,18px)}
/* 🚂 句子列車：老師的電腦（1080×466）〔開車〕被切到 ➜ 一樣縮小；〔開車〕本來就寫黃色，被選項的顏色蓋掉變成藍底黑字 ➜ 改回黃色 */
.vtrain .vb.vgo{background:linear-gradient(#FFE27A,#FFB800);color:#1B1640}/* ⚡ 真假：⭕ 淺綠底、❌ 淺紅底也一樣被蓋掉（紅底配紅圈，看不到）➜ 改回來 */.vtf .vb.vyes{background:#E8FFF1;color:#14803F}.vtf .vb.vno{background:#FFECEC;color:#C62828}.vh .vtf .vb.vyes,.vh .vtf .vb.vno{padding:5px 10px;text-align:center;font-size:clamp(28px,6vh,66px);line-height:1.1}.vh .vtf .vb small{line-height:1.2}@media (max-height:560px){.vh .vtf .vb.vyes,.vh .vtf .vb.vno{flex-direction:row;gap:12px}}.vh.q5 .vtrain{gap:6px}.vh.q5 .vcars{padding:6px 8px;gap:5px 6px;border-bottom-width:5px}.vh.q5 .vcar{min-height:52px;padding:3px 10px;font-size:clamp(20px,2.8vh,30px);border-width:2px;box-shadow:0 4px 0 #3D2B99}.vh.q5 .vloco{font-size:clamp(28px,4.4vh,46px);line-height:1}.vh.q5 .vb.vgo{min-height:52px;font-size:clamp(20px,2.8vh,28px)}.vh.q6 .vcar{min-height:38px;padding:1px 8px}.vh.q6 .vb.vgo{min-height:46px}
/* 2027-01-01：有圖、有注音的選項（每一個主題、每一題都量以後才抓到的舊問題）
 *   🐾 光球：右邊那一欄被圖和長的字擠到畫面外 ➜ 兩欄一樣寬；直放的平板 ➜ 一欄  ⚡ 真假：題目卡裡的圖沒有大小，把〔⭕〕〔❌〕推到畫面外 ➜ 跟選項一樣大  ☄️ 符文：注音和字母排成一行 */
.varena{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.vorb{min-width:0}.vorb .vpo{max-width:100%}.vorb .vpo svg.scv{max-width:100%}.varena .vb .vaz{font-size:clamp(20px,3.4vh,34px)}.varena .vb .vazL{white-space:nowrap}@media (orientation:portrait){.varena{grid-template-columns:minmax(0,1fr)}}
.vtfc svg{height:1.3em;width:auto;vertical-align:middle}.vtfc .opic{display:inline-flex;align-items:center;gap:12px;max-width:100%}.vtfc .opic .oi{font-size:clamp(46px,9vh,96px);line-height:1;flex:0 0 auto}.vtfc .opic .oi svg{height:1em}.vtfc .vpo svg.scv{height:clamp(70px,20vh,230px);width:auto;max-width:100%;border-radius:10px}.vh.q1 .vtfc .opic .oi{font-size:clamp(40px,6.5vh,70px)}.vh.q1 .vtfc .vpo svg.scv{height:clamp(66px,17vh,190px)}.vh.q3 .vtfc .vpo svg.scv{height:clamp(56px,13vh,150px)}
.vrsky .vb .vaz{flex-direction:row;gap:.35em;font-size:clamp(20px,3.2vh,34px)}.vrsky .vb .vazL{font-size:clamp(24px,3.8vh,42px);line-height:1.15}.vh.q5 .vrsky .vb .vaz{font-size:20px}.vh.q5 .vrsky .vb .vazL{font-size:24px;line-height:1.1}.vh.q6 .vrsky .vazz>span{flex-direction:row;gap:5px}.vh.q6 .vrsky .vb .vazL{font-size:21px;line-height:1.05}
/* ☄️ 流星符文：天空太矮，4 個符文疊在一起 ➜ 圖縮小、符文矮一點、平均排開，戰士移到右下角 */
.vh.q5 .vb.vrune{min-height:50px;padding:2px 14px 2px 10px;font-size:clamp(19px,2.8vh,26px)}.vh.q5 .vrune.r0{top:2%!important}.vh.q5 .vrune.r1{top:26%!important}.vh.q5 .vrune.r2{top:50%!important}.vh.q5 .vrune.r3{top:74%!important}.vh.q5 .vcaster{left:auto;right:4px;bottom:2px;height:44px;width:44px;margin:0;transform:none;opacity:.75}.vh.q5 .vrsky{min-height:150px}.vh.q6 .vb.vrune{min-height:36px;font-size:19px;border-width:2px}
.vb.dim{opacity:.35}.vb.lock{opacity:1;background:#5A5A7A!important;outline:4px solid #fff}
/* 第五十五次 第 1 點：按了 ＝ 那一格 中間 大大 的 🔒（看不出 選 哪一個 對 不 對）*/.vlk{display:none;font-style:normal}.vb.lock .vlk{display:flex;position:absolute;inset:0;align-items:center;justify-content:center;font-size:clamp(40px,7vh,72px);background:rgba(40,40,70,.82);border-radius:18px;animation:vpop .3s}
/* 第 7 點：主題 題目 有 圖示 */.vq svg,.vb svg,.vme svg{height:1.3em;width:auto;vertical-align:middle}.vb .opic{display:inline-flex;align-items:center;gap:10px;max-width:100%}.vb .opic .oi{font-size:clamp(46px,8.4vh,92px);line-height:1;flex:0 0 auto}.vb .opic .oi svg{height:1em}.vh.q1 .vb .opic .oi{font-size:clamp(40px,6vh,66px)}.vh.q3 .vb .opic .oi{font-size:clamp(34px,4.6vh,50px)}.vme .opic .oi{font-size:1.2em}.vb.ok{opacity:1;outline:5px solid var(--ok)}.vb.no{opacity:1;outline:5px solid var(--no)}
.vst{text-align:center;font-size:clamp(16px,2.2vh,22px);opacity:.9}
.vh.fb{justify-content:center;align-items:center;text-align:center;animation:vpop .35s}#h0.good,#h1.good{background:linear-gradient(180deg,#0E5A3A,#0B3A2A)}#h0.bad,#h1.bad{background:linear-gradient(180deg,#14805A,#0E5C40)}
.vh.talk{box-shadow:inset 0 0 0 5px var(--gold)}
.vfh{font-size:clamp(26px,4.2vh,44px)}.vfh b{color:var(--gold);margin-left:10px;white-space:nowrap}.vfh i{display:inline-block;font-style:normal;margin-left:10px;background:#7C5CFF;border-radius:999px;padding:0 12px;font-size:.7em}
.vme{display:flex;align-items:center;gap:10px;justify-content:center;font-size:clamp(20px,3vh,30px)}.vme span{font-family:system-ui,sans-serif;font-size:.7em;opacity:.85}.vme s{color:#FFB3B3;text-decoration-color:var(--no);text-decoration-thickness:3px}
.vwhy{background:rgba(0,0,0,.28);border-radius:14px;padding:6px 14px;font-size:clamp(17px,2.4vh,24px);color:#FFF3B0}
.vok{font-size:clamp(17px,2.3vh,22px);color:#B8FFD8}
.vh.fb .vgl .w{cursor:pointer;border-radius:10px}.vh.fb .vgl .w.tap{background:rgba(255,224,122,.35)}
.vgl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px}.vgl .w{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border-radius:12px;transition:transform .15s,background .15s}
.vgl .w b{font-size:clamp(28px,5vh,52px);line-height:1.1}.vgl .w small{font-family:system-ui,"PingFang TC",sans-serif;font-size:clamp(15px,2.2vh,22px);color:#FFE38A}
.vgl .w.rd{background:rgba(255,210,74,.28);transform:scale(1.12)}
/* 2026-12-03 第六十九次：課本、期末、自然發音 主題 */
.vq.rich{font-size:clamp(20px,3.4vh,34px);line-height:1.25}.vask{font-family:system-ui,"PingFang TC",sans-serif;font-size:.62em;color:#5B4BB7;font-weight:800;margin-bottom:4px}
.vb .vpo svg.scv{height:clamp(70px,13vh,150px);width:auto;border-radius:10px}/* 第七十八次：圖 選項 */.vq .vpic{display:flex;justify-content:center}.vq .vpic svg.scv{height:clamp(84px,17vh,180px);width:auto}.vq .vem{font-size:clamp(44px,8vh,84px);line-height:1.1}
.vdl{display:flex;flex-direction:column;gap:2px;text-align:left;display:inline-flex}.vdl>div>b{margin-right:.42em}.vbl{display:inline-block;min-width:3em;border-bottom:4px solid #7C5CFF}.vqq{font-weight:800}
.vword{font-size:1.5em;letter-spacing:.04em}.vword i{font-style:normal;color:#E0245E}.vo.emo .vb{font-size:clamp(38px,7vh,64px)}
.vgls{display:flex;flex-direction:column;gap:6px}.vgls.long .vgl .w b{font-size:clamp(22px,3.8vh,40px)}.vgls.long .vgl{gap:4px 8px}
.vgl .w.pu{margin-left:-12px;padding-left:0;padding-right:2px}
/* 2026-12-03 第七十次：🎧 聽力（同 一句）：中間 一個 大 喇叭、唸 兩次；唸完 才 可以 選 */
.vlsn{font-size:clamp(34px,6vh,60px);letter-spacing:.3em;opacity:.35}
#vspk{position:fixed;left:50%;top:calc(clamp(54px,8vh,74px) + 46%);transform:translate(-50%,-50%);z-index:6;width:clamp(110px,15vh,150px);height:clamp(110px,15vh,150px);border-radius:50%;border:6px solid #fff;background:radial-gradient(circle at 35% 30%,#FFE27A,#F5A800);color:#3A2600;font-size:clamp(46px,7vh,70px);box-shadow:0 0 0 8px rgba(255,210,74,.35),0 10px 24px rgba(0,0,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;cursor:pointer}
/* 一人一台：大喇叭放右邊，不蓋到題目 */body.one1 #h0.lsk{padding-right:calc(clamp(110px,15vh,150px) + 40px)}body.one1 #vspk{left:auto;right:18px;transform:translate(0,-50%)}body.one1 #vspk.play{animation-name:vspk1}@keyframes vspk1{0%,100%{transform:translate(0,-50%)}50%{transform:translate(0,-50%) scale(1.08)}}body.one1 #h0.fb.z2>*{zoom:1.14}body.one1 #h0.fb.nz>*{zoom:1}
#vspk[hidden]{display:none}#vspk small{font-size:clamp(14px,2vh,19px);font-weight:800;margin-top:4px}
#vspk.play{animation:vspk .8s ease-in-out infinite}@keyframes vspk{0%,100%{box-shadow:0 0 0 8px rgba(255,210,74,.35),0 10px 24px rgba(0,0,0,.5)}50%{box-shadow:0 0 0 26px rgba(255,210,74,.15),0 10px 24px rgba(0,0,0,.5);transform:translate(-50%,-50%) scale(1.08)}}
.vb.wait{opacity:.45;pointer-events:none}
#h0.lsk{padding-right:calc(clamp(110px,15vh,150px)/2 + 14px)}#h1.lsk{padding-left:calc(clamp(110px,15vh,150px)/2 + 14px)}#vspk.l{background:radial-gradient(circle at 35% 30%,#BFE3FF,#3E8BFF);color:#0B1C46}#vspk.r{background:radial-gradient(circle at 35% 30%,#FFD0E2,#FF5C95);color:#4A0A24}/* 🎧 輪到對方聽 ➜ 自己這一半蓋起來（老師 2026-12-29 訊息 141）*/.vcov{position:absolute;left:0;right:0;top:0;bottom:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.25em;background:#0B0E2C;color:#fff;text-align:center;font-weight:900;font-size:clamp(26px,5vh,44px);line-height:1.3}.vcov i{font-style:normal;font-size:1.9em;line-height:1.1}.vcov span{font-size:.72em;color:#BFD0FF}.vcov small{font-size:.66em;color:#FFE27A}.vcov b{font-size:1.1em}/* 倒數 3 秒 ➜ 這一半整片亮起來（訊息 142）*/.vcd{position:absolute;left:0;right:0;top:0;bottom:0;z-index:7;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:900;text-align:center;line-height:1.15;background:linear-gradient(160deg,#3E8BFF,#1746B8)}.vcd.r{background:linear-gradient(200deg,#FF5C95,#B01A55)}.vcd b{font-size:clamp(34px,7vh,64px)}.vcd span{font-size:clamp(27px,5vh,46px);margin-bottom:.35em}.vcn{position:relative;width:clamp(120px,min(30vh,26vw),260px);height:clamp(120px,min(30vh,26vw),260px)}.vcn svg{width:100%;height:100%;transform:rotate(-90deg)}.vcn circle{fill:rgba(255,255,255,.14);stroke:rgba(255,255,255,.3);stroke-width:7}.vcn .go{fill:none;stroke:#FFE13A;stroke-linecap:round;stroke-dasharray:283;animation:vcg 1s linear both}@keyframes vcg{from{stroke-dashoffset:0}to{stroke-dashoffset:283}}.vcn em{position:absolute;left:0;right:0;top:50%;margin-top:-.56em;font-style:normal;line-height:1.1;font-size:clamp(76px,min(19vh,16.5vw),168px);color:#FFE13A;text-shadow:0 5px 0 rgba(0,0,0,.28);animation:vcz .32s cubic-bezier(.2,1.4,.5,1) both}@keyframes vcz{from{transform:scale(1.5);opacity:0}to{transform:none;opacity:1}}.vch{position:absolute;top:50%;right:10px;display:flex;flex-direction:row-reverse}.vcd.r .vch{right:auto;left:10px;flex-direction:row}.vch i{width:clamp(16px,2.6vh,26px);height:clamp(16px,2.6vh,26px);margin:0 -2px;border:solid #fff;border-width:0 0 7px 7px;transform:rotate(45deg);opacity:.25;animation:vch 1s linear infinite}.vcd.r .vch i{border-width:7px 7px 0 0}.vch i:nth-child(2){animation-delay:.18s}.vch i:nth-child(3){animation-delay:.36s}@keyframes vch{0%,60%,100%{opacity:.25}25%{opacity:1}}/* 正在播放哪一邊：大喇叭上面 ＝ 誰、聲音條；下面 ＝ 第幾次；聲波往那一邊跑 */.vh.lact::after{content:'';position:absolute;left:2px;right:2px;top:2px;bottom:2px;border:5px solid #5AA0FF;border-radius:16px;pointer-events:none;z-index:4}#h1.lact::after{border-color:#FF77A8}#vsda,#vsdb{position:fixed;z-index:6;width:calc(clamp(110px,15vh,150px)/2 + 6px);text-align:center;color:#fff;font-weight:900;line-height:1.2;pointer-events:none}#vsda{top:calc(clamp(54px,8vh,74px) + 46% - clamp(110px,15vh,150px)/2 - 12px);transform:translateY(-100%)}#vsdb{top:calc(clamp(54px,8vh,74px) + 46% + clamp(110px,15vh,150px)/2 + 14px)}#vsda.l,#vsdb.l{right:50%}#vsda.r,#vsdb.r{left:50%}#vsda i{display:block;font-style:normal;font-size:clamp(28px,5vh,46px);line-height:1.15}#vsda b,#vsdb b{display:block;font-size:clamp(18px,2.7vh,26px);white-space:nowrap}#vsda em{display:block;font-style:normal;font-size:clamp(16px,2.3vh,22px);color:#FFE27A;white-space:nowrap}#vsda.pick i{animation:vtp 1.2s ease-in-out infinite}@keyframes vtp{0%,100%{transform:none}50%{transform:translateY(-7px)}}#vsda u,#vsdb u{display:flex;justify-content:center;align-items:center;gap:4px;text-decoration:none;height:clamp(18px,3.2vh,30px);margin-top:3px}#vsda s{width:6px;height:100%;border-radius:3px;background:#8FC4FF;animation:veq .62s ease-in-out infinite alternate}#vsda.r s{background:#FFA3C4}#vsda s:nth-child(2){animation-delay:-.42s}#vsda s:nth-child(3){animation-delay:-.2s}#vsda s:nth-child(4){animation-delay:-.55s}#vsda s:nth-child(5){animation-delay:-.31s}@keyframes veq{from{transform:scaleY(.22)}to{transform:none}}#vsdb s{width:14px;height:14px;border-radius:50%;border:3px solid #fff;box-sizing:border-box}#vsdb s.on{background:#FFE13A;border-color:#FFE13A}#vwav{position:fixed;z-index:6;top:calc(clamp(54px,8vh,74px) + 46%);width:44px;height:92px;margin-top:-46px;pointer-events:none}#vwav.l{right:calc(50% + clamp(110px,15vh,150px)/2 + 4px);transform:scaleX(-1)}#vwav.r{left:calc(50% + clamp(110px,15vh,150px)/2 + 4px)}#vwav path{fill:none;stroke:#FFE13A;stroke-width:7;stroke-linecap:round;opacity:.15;animation:vwv 1.2s linear infinite}#vwav path:nth-child(2){animation-delay:.25s}#vwav path:nth-child(3){animation-delay:.5s}@keyframes vwv{0%,70%,100%{opacity:.15}20%{opacity:1}}#vsda[hidden],#vsdb[hidden],#vwav[hidden]{display:none}
.vaz{font-size:clamp(18px,2.7vh,28px)}.vnext{font-size:clamp(15px,2vh,19px);opacity:.85}
/* 2026-12-25 第一百五十次（老師：「你選的」和「正確答案」一秒分得出來；正確答案用最明顯的底色）*/
.vh.fb .vwrg{background:rgba(24,18,60,.78);border-radius:14px;padding:4px 14px 4px 6px;gap:12px;font-size:clamp(19px,2.7vh,28px);max-width:100%}.vh.fb .vwrg>span{background:#E5213F;color:#fff;opacity:1;border-radius:10px;padding:2px 12px;font-size:clamp(17px,2.2vh,22px);font-weight:900;white-space:nowrap}.vh.fb .vwrg s{color:#C3BCE2;text-decoration:none}
.vh.fb .vrgt{background:#FFE13A;color:#1B1036;border-radius:22px;padding:clamp(6px,1.3vh,14px) clamp(8px,1.4vw,20px);box-shadow:0 0 0 5px #fff,0 0 26px 6px rgba(255,214,40,.65);max-width:calc(100% - 12px);min-width:62%}
.vh.fb .vrgt .vok{display:inline-block;background:#0C8A40;color:#fff;border-radius:12px;padding:2px 16px;margin-bottom:4px;font-size:clamp(19px,2.6vh,27px);font-weight:900}
.vh.fb .vrgt .vgl .w small{color:#4A3300;font-weight:800;margin-top:5px}.vh.fb .vrgt .vgl .w.rd,.vh.fb .vrgt .vgl .w.tap{background:rgba(255,255,255,.85)}.vh.fb .vrgt .vaz{font-weight:900}
.vans{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin-bottom:6px;padding-bottom:6px;border-bottom:3px dashed rgba(12,138,64,.45)}.vans .w{display:flex;flex-direction:column;align-items:center}.vans .w b{font-size:clamp(30px,5.4vh,56px);line-height:1.1}.vans .w small{font-family:system-ui,"PingFang TC",sans-serif;font-size:clamp(15px,2.2vh,22px);color:#4A3300;font-weight:800}.vans~.vgls .vgl .w b,.vans~.vgl .w b{font-size:clamp(22px,3.4vh,36px)}.vanp svg,.vanp img{height:clamp(70px,14vh,150px)!important;width:auto;border-radius:12px}.vh.fb.t1 .vans .w b{font-size:clamp(22px,3.4vh,36px)}.vh.fb.t1 .vanp svg{height:clamp(54px,9vh,90px)!important}
.vh.fb .vwrg s .vzy,.vh.fb .vwrg s .vazz,.vh.fb .vwrg s .gok{font-size:clamp(24px,3.4vh,36px);opacity:.82}.vh.fb .vwrg s .vazL{font-size:clamp(28px,4vh,38px);color:#D8D2F2}.vdn{outline:4px solid #E5213F;outline-offset:1px;border-radius:10px}.vdy{outline:5px solid #0C8A40;outline-offset:2px;border-radius:10px}
.vh.fb .vrgt b.kwok{background:#fff!important;color:#1B1036!important;box-shadow:0 0 0 4px #0C8A40!important;animation:none}.vh.fb .w3{border-color:rgba(255,255,255,.55)}
/* 2026-12-25 第一百五十次：t0 ＝ 先縮「關鍵在這裡」那一塊（正確答案才是最大的） */.vh.fb.t0 .w3{padding:4px 8px;margin:2px auto}.vh.fb.t0 .w3 .w3c b{font-size:clamp(20px,2.7vh,30px)}.vh.fb.t0 .w3 .w3c i{font-size:clamp(15px,1.9vh,20px)}.vh.fb.t0 .w3 .w3a{font-size:clamp(20px,2.7vh,30px)}.vh.fb.t0 .w3 .w3h{font-size:clamp(16px,2vh,20px)}.vh.fb.t0 .w3 .w3y{font-size:clamp(16px,2vh,20px);margin-top:0}
/* 第七十一次：公布 頁 放不下 才 縮 */.vh.fb.t1 .vgl .w b{font-size:clamp(20px,3.2vh,34px)}.vh.fb.t1 .vfh{font-size:clamp(22px,3.4vh,36px)}.vh.fb.t1 .vgl{gap:2px 6px}.vh.fb.t1 .vgl .w{padding:2px 5px}.vh.fb.t1 .vgls{gap:2px}.vh.fb.t1 .vrgt{padding:4px 8px}.vh.fb.t1 .vwrg{padding:2px 10px 2px 4px}.vh.fb.t1 .vwrg s .vazL{font-size:clamp(20px,2.9vh,30px)}.vh.fb.t1 .vwrg s .vzy,.vh.fb.t1 .vwrg s .vazz,.vh.fb.t1 .vwrg s .gok{font-size:clamp(19px,2.6vh,27px)}
.vh.fb.t2 .vgl .w b{font-size:clamp(18px,2.6vh,28px)}.vh.fb.t2 .vgl .w small{font-size:clamp(13px,1.8vh,18px)}.vh.fb.t2 .vme,.vh.fb.t2 .vaz{font-size:clamp(16px,2.2vh,22px)}.vh.fb.t2 .vwhy{font-size:clamp(14px,2vh,19px);padding:3px 10px}.vh.fb.t3 .vwhy,.vh.fb.t3 .vcombo{padding:1px 10px}.vh.fb.t3 .vfh{font-size:clamp(20px,2.7vh,28px)}.vh.fb.t3 .vgl .w{padding:0 4px}.vh.fb.t3 .vgl .w b{line-height:1.05}.vh.fb.t3 .vrgt{padding:2px 8px}.vh.fb.t3{gap:3px}
.vh.endh{justify-content:center;gap:clamp(8px,1.4vh,14px)}.vrn{text-align:center;font-size:clamp(20px,3vh,30px);font-weight:900;color:#fff;background:#6B3FD8;border-radius:14px;padding:4px 12px}.vet{text-align:center;font-size:clamp(24px,3.8vh,40px);color:var(--gold)}
.vee{display:grid;grid-template-columns:1fr auto;align-items:center;background:rgba(255,255,255,.1);border-radius:16px;padding:8px 14px}.vee span{font-size:clamp(16px,2.2vh,22px)}.vee b{font-size:clamp(28px,4.6vh,46px);color:#fff}.vee small{grid-column:1/3;font-size:clamp(13px,1.7vh,16px);opacity:.8}
#vcv{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px;background:rgba(12,8,40,.96);text-align:center}
#vcv[hidden]{display:none}.vci{font-size:clamp(28px,4.6vh,48px)}.vci b{color:var(--gold)}.vcs{font-size:clamp(18px,2.6vh,26px);opacity:.9}
.vih{color:var(--gold)}.vil{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;width:min(900px,94vw);text-align:left}
.vil li{display:flex;align-items:center;gap:14px;background:#1E2550;border:2px solid #3A4590;border-radius:18px;padding:8px 16px;font-size:clamp(18px,2.6vh,26px);animation:vin .5s both}
.vil li:nth-child(2){animation-delay:.4s}.vil li:nth-child(3){animation-delay:.8s}.vil li:nth-child(4){animation-delay:1.2s}.vil li:nth-child(5){animation-delay:1.6s}
.vil li i{font-style:normal;font-size:1.4em}.vil b{color:#FFE38A}
.vbig{min-height:80px;min-width:300px;padding:8px 30px;border:0;border-radius:24px;background:linear-gradient(180deg,#FFE27A,#F5B800);color:#3A2600;font-size:clamp(24px,3.6vh,36px);font-weight:800;box-shadow:0 6px 0 #B07F00;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
.vbig:disabled{background:#4A5070;color:#A8AFCF;box-shadow:none}.vghost{min-height:60px;padding:6px 24px;border:2px solid rgba(255,255,255,.4);border-radius:20px;background:transparent;color:#fff;font-size:clamp(18px,2.4vh,24px)}
#vmsg{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:8;background:rgba(0,0,0,.75);border:2px solid var(--gold);border-radius:18px;padding:8px 22px;text-align:center;font-size:clamp(18px,2.4vh,24px)}
#vmsg[hidden]{display:none}
${require('../score/_l3.js').css}
.vl3{max-height:34vh;overflow:auto;background:rgba(0,0,0,.28);border-radius:16px;padding:6px 10px}.vl3t{font-size:clamp(22px,2.9vh,26px);font-weight:900;color:#FFE07A;text-align:center}.vl3r{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:4px 6px;border-radius:12px;font-size:clamp(20px,2.8vh,28px)}.vl3r b{flex:1 1 auto;min-width:0;overflow-wrap:anywhere;color:#fff}.vl3 .l3p{min-width:48px;min-height:48px;font-size:22px}.vl3 .l3n{font-size:clamp(22px,2.9vh,24px);padding:6px 8px;margin:6px auto 2px}
@keyframes vpop{0%{transform:scale(.85);opacity:0}100%{transform:none;opacity:1}}@keyframes vin{0%{transform:translateY(18px);opacity:0}100%{transform:none;opacity:1}}
@media (orientation:landscape){.vo .vb .opic{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;margin-left:-14px}}
@media (orientation:portrait){.vo{grid-template-columns:minmax(0,1fr)}.vb{min-height:60px}.vce{font-size:clamp(44px,6vh,80px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
#xlvT{top:auto!important;bottom:8px}
#xlvT{pointer-events:none;white-space:nowrap}@media (orientation:portrait){#xlvT{font-size:clamp(24px,3vh,34px)!important;gap:8px!important;padding:5px 18px!important}}#vcv{padding-bottom:78px;overflow-y:auto;justify-content:safe center}   /* 第一百零一次：開場 多 一行 🎯 ➜〔開始〕不 可以 被 底下 ⏱ 蓋住 */
/* 🆕 2026-12-27 第一百五十次：3D 對戰（vs/_a3.js）*/
#va3{position:fixed;top:0;left:0;right:0;bottom:0;z-index:30;background:#05040f;overflow:hidden}#va3h{position:absolute;top:0;left:0;right:0;bottom:0}body.va3on #xlvT{visibility:hidden}
#va3w{position:fixed;top:0;left:0;right:0;bottom:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(5,4,15,.94)}#va3w b{font-size:clamp(40px,8vh,84px);color:#FFE07A}#va3w span{font-size:clamp(26px,4.4vh,44px);font-weight:800;color:#fff}
.va3r{align-self:center;color:#8EFFFF;font-weight:900;font-size:clamp(20px,2.9vh,30px)}.va3r b{font-size:1.3em;color:#fff}.va3r small{font-size:.72em;color:#C9C3F2;margin-left:6px}
#vcv.i1{gap:10px;padding-top:12px}#vcv.i1 .vil{gap:6px}#vcv.i1 .vil li{padding:5px 14px;font-size:clamp(17px,2.2vh,23px);line-height:1.25}#vcv.i1 .vpmd{margin:0}#vcv.i2 .vih,#vcv.i2 .vci{font-size:clamp(24px,3vh,34px)}#vcv.i2 .vpmd .pmd,#vcv.i2 .vpmd .pmd.a3{height:clamp(124px,18vh,170px)}#vcv.i2 .vpmd .pmd.a3~.pmst{gap:5px}#vcv.i2 .vpmd .pmd.a3~.pmst span{font-size:clamp(17px,2vh,22px);padding:3px 10px;line-height:1.2}#vcv.i3{gap:6px;padding-top:6px}#vcv.i3 .vil{gap:4px}#vcv.i3 .vil li{font-size:17px;padding:3px 10px;line-height:1.2}#vcv.i3 .vbig{min-height:52px;font-size:24px;padding:4px 26px}
/* 開場示範：3D 對戰只有 3 行說明 ➜ 字放大 */.vpmd .pmd.a3{height:clamp(150px,25vh,270px)}.vpmd .pmd.a3~.pmst{gap:8px;max-width:1100px}.vpmd .pmd.a3~.pmst span{font-size:clamp(20px,2.7vh,30px)}
/* 2026-12-28 第一百五十次（老師訊息 123：字要大、按鈕要小）：老師的電腦畫面放大 175%，網頁只有 1080×466 ➜ 開場一頁看得完、題目和選項的字放大。平板的高度都超過 640，不受影響 */
@media (orientation:landscape) and (max-height:640px){
#vcv{gap:8px;padding:8px 14px 12px}#vcv:not([hidden])~#xlvT{left:auto!important;right:10px;transform:none!important}#vcv .vci{font-size:27px;line-height:1.2}#vcv .vcs{font-size:20px;line-height:1.25;margin:0}
#vcv .vil{width:min(1050px,97vw);display:grid;grid-template-columns:1fr 1fr;gap:7px 10px}#vcv .vil li{padding:5px 12px;font-size:20px;line-height:1.22;gap:10px}#vcv .vil li i{white-space:nowrap}
#vcv .vbig{min-height:56px;font-size:27px;padding:4px 28px}#vcv .vghost{min-height:48px}
#vcv .vpmd{margin:0}#vcv .vpmd .pmd,#vcv .vpmd .pmd.a3{height:122px}#vcv .vpmd .pmst{gap:5px}#vcv .vpmd .pmst span,#vcv .vpmd .pmd.a3~.pmst span{font-size:20px;line-height:1.15;padding:3px 10px}#vcv .vpmd~.vil{gap:5px 10px}#vcv .vpmd~.vil li{padding:3px 12px}
.vh{gap:7px;padding:7px 12px 8px}.vq{font-size:31px;line-height:1.34;padding:7px 10px}.vb{font-size:33px;line-height:1.15;min-height:58px}.vtfc,.vsen{font-size:30px;padding:10px}.vst{font-size:17px;line-height:1.15}.vh:not(.q1) .vo.zy .vb{font-size:38px}.vh.q1:not(.q3) .vo.zy .vb{font-size:30px}.vh:not(.q2) .vq .vask{font-size:20px;line-height:1.15;margin-bottom:0}.vh:not(.q2) .vq .vqq{font-size:32px;line-height:1.25}
.vh.fb{flex-flow:row wrap;align-content:center;gap:5px 10px}.vh.fb>*{flex:0 1 auto}.vh.fb .vfh{font-size:24px;line-height:1.15}.vh.fb .vrgt{flex:0 1 auto;min-width:56%}.vh.fb .vwhy{margin:0}.vh.fb .w3{margin:0;padding:3px 8px}.vh.fb .vwrg s .vazL,.vh.fb .vwrg s .vzy,.vh.fb .vwrg s .vazz,.vh.fb .vwrg s .gok{font-size:19px}.vh.fb .rp2{min-height:44px;padding:4px 12px}.vh.fb.t3{gap:1px 10px;padding-top:2px;padding-bottom:2px}.vh.fb.t3 .rp2{min-height:36px;padding:1px 12px}
}
/* 這 一頁 自己 問 左邊、右邊 登入 ➜ 不 用「請問 這是您嗎？」*/#scwho,#scbar{display:none!important}`;
const PMD = require('./_pmdemo.js');   /* 2026-12-14 第一百一十八次：5 種 玩法 秒懂 動畫 */
const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>左右 對戰</title><style>${CSS}${PMD.CSS}.vpmd{margin:8px 0}.vpmd .pmd{height:clamp(130px,20vh,210px)}.vpmd .pmst span{font-size:clamp(15px,2vh,20px)}</style></head><body>
<script>window.SCLIVE=1;</script>
${CL.home(0, '../', 'school')}
<script src="../live/fb.js"></script>
<div id="vtop"><div class="vp" id="vp0"></div><div class="vmid"><span id="vrnd">⚔️ 左右 對戰</span><span id="vmode"></span></div><div class="vp" id="vp1"></div></div>
<div id="vbeam"><canvas></canvas><b id="vbt">⚡ 能量 光束：答對 把 光球 推 向 對方</b></div>
<style>${require('../score/_sycut.js').css}.sybx{width:calc(50vw - 76px);max-width:620px;margin:2px auto}</style>
<div id="vsplit"><div class="vh" id="h0"></div><div class="vh" id="h1"></div></div>
<button id="vspk" hidden aria-label="再 聽 一次">🔊<small>聽</small></button><div id="vsda" hidden></div><div id="vsdb" hidden></div><div id="vwav" hidden><svg viewBox="0 0 44 92" width="44" height="92"><path d="M6 30Q15 46 6 62"/><path d="M18 20Q33 46 18 72"/><path d="M30 10Q50 46 30 82"/></svg></div>
<div id="vmsg" hidden></div><div id="vcv" hidden></div>
<script>var VSBANK=${J(LIVEQ)},VSAUD=${J(AUD)},VSPMD=${J(Object.fromEntries(PMD.ORD.concat(['auto']).map(k => [k, PMD.html(k)])))};
${fs.readFileSync(path.join(ROOT, 'live', '_db.js'), 'utf8')}
${fs.readFileSync(path.join(ROOT, 'live', '_xlive_rt.js'), 'utf8')}
${require('../score/_kw.js').JS}
${require('../score/_why3.js').js}
${require('../score/_l3.js').js}
${require('../score/_quiet.js').js}
${require('../score/_sycut.js').js}
${fs.readFileSync(path.join(__dirname, '_zh150.js'), 'utf8')}
${LOCKSRC}
VSLOCK.on();
${A3SRC}
${fs.readFileSync(path.join(__dirname, '_try.js'), 'utf8')}
${fs.readFileSync(path.join(__dirname, '_vs.js'), 'utf8')}
${fs.readFileSync(path.join(__dirname, '_clip.js'), 'utf8')}${fs.readFileSync(path.join(__dirname, '_step.js'), 'utf8')}VS.init();
</script><script>${require('../score/_dsp.js').js()}</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), require('../lesson/_wrongzoom.js').inject(html, path.join(__dirname, 'index.html')));
/* 遊戲名字、一句怎麼玩（vs/_clip.js）另外寫一份給試玩選單頁 listen/2026-12-28_ACT/index.html 用。vs/new.html ＝ 2027-01-01 的預覽網址 ➜ 直接轉到正式的網頁 */
fs.writeFileSync(path.join(__dirname, 'clip/names.js'), '/* 自動產生：node vs/_build.js（原始檔 vs/_clip.js）*/\n' + fs.readFileSync(path.join(__dirname, '_clip.js'), 'utf8'));
fs.writeFileSync(path.join(__dirname, 'new.html'), '<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="robots" content="noindex"><title>左右對戰</title><script>location.replace("index.html"+location.search+location.hash)</script></head><body></body></html>\n');   /* 第九十七次：答錯頁〔🔍〕*/
console.log('vs ok：主題 三年級 ' + TLIST[3].length + ' 個、四年級 ' + TLIST[4].length + ' 個；三年級 ' + LIVEQ[3].length + ' 題、四年級 ' + LIVEQ[4].length + ' 題；語音 ' + Object.keys(AUD).length + ' 句；' + Math.round(html.length / 1024) + ' KB');
/* 2026-12-14 第一百一十八次：vs/pm.html ＝ ⚔️ 5 種 玩法 秒懂 動畫（老師 大螢幕〔🎬 玩法 秒懂 動畫〕、學生 在家 也 能 看）*/
fs.writeFileSync(path.join(__dirname, 'pm.html'), `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>⚔️ 玩法 秒懂 動畫</title><!-- 本檔由 vs/_build.js 產生，不要手改。 -->
<style>html,body{margin:0;min-height:100%;background:radial-gradient(circle at 50% 20%,#2A2160,#0B0D24);color:#FFF8E1;font-family:system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif}
.top{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;color:#FFE08A;font-size:clamp(22px,3vh,30px);font-weight:800}
.top a,.tabs button,.nav button{min-height:52px;display:inline-flex;align-items:center;justify-content:center;padding:4px 16px;border-radius:16px;border:3px solid #FFE08A;color:#FFF8E1;text-decoration:none;background:#2A2150;font-size:clamp(18px,2.4vh,24px);font-weight:800;cursor:pointer}
.tabs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 10px}.tabs button.on{background:#FFE08A;color:#2A2150}
h2{text-align:center;margin:12px 0 8px;font-size:clamp(28px,4.6vh,48px)}#demo{padding:0 12px}.nav{display:flex;gap:12px;justify-content:center;margin:14px 0 20px}
.same{text-align:center;color:#BFD0FF;font-size:clamp(16px,2.2vh,22px);margin:6px 12px}
${PMD.CSS}</style></head><body><div class="top"><span>⚔️ 左右 對戰：玩法 秒懂 動畫</span><a href="javascript:history.length>1?history.back():location.href='../index.html'">⬅ 回去</a></div>
<div class="tabs">${PMD.ORD.concat(['auto']).map(k => '<button data-k="' + k + '">' + PMD.NAME[k].join(' ') + '</button>').join('')}</div>
<h2 id="t"></h2><div id="demo"></div><div class="same">每 一種 玩法：題目 一樣、計分 一樣（💯 正確率＋⚡ 答對 又 快），只 換「怎麼 作答」</div>
<div class="nav"><button data-n="-1">◀ 上一種</button><button data-n="1">下一種 ▶</button></div>
<script>var H=${JSON.stringify(Object.fromEntries(PMD.ORD.concat(['auto']).map(k => [k, PMD.html(k)])))},N=${JSON.stringify(PMD.NAME)},K=${JSON.stringify(PMD.ORD.concat(['auto']))},i=Math.max(0,K.indexOf(location.hash.slice(1)));
function show(){var k=K[i];document.getElementById('t').textContent=N[k].join(' ');document.getElementById('demo').innerHTML=H[k];[].forEach.call(document.querySelectorAll('[data-k]'),function(b){b.className=b.getAttribute('data-k')===k?'on':''})}
document.addEventListener('click',function(e){var b=e.target.closest('[data-k],[data-n]');if(!b)return;if(b.hasAttribute('data-k'))i=K.indexOf(b.getAttribute('data-k'));else i=(i+K.length+ +b.getAttribute('data-n'))%K.length;show()});show();</script></body></html>`);
