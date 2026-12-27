/* review2/_story80.js — 第八十次（2026-12-07，老師：明天 早上 8 點 四年級 要 用）：放進 story.html 原本 的 程式 後面（同名 函式 ＝ 換掉）。只寫 ES5。
 * ① 兩人 一台：6 句 隨機 3／3 分配 打字（標題 自動 填好）；錄音 另外 隨機 3／3。一個人：7 句 都 打、6 句 都 錄。
 * ② 打字 秒懂 動畫：大寫、空格、句點、撇號，〔⌨️ 大寫、句點、’ 怎麼 打？〕；分數 ＝ 正確 70%＋速度 30%（打錯 1 次 −15；每 分鐘 10 個 字母 以下 0、40 以上 滿分）。
 * ③ 錄音：先 聽 正確 發音 ➜ 錄 ➜ 發音 70%＋語調 30%（review2/_rec.js），可以 再 錄，留 最高 分。
 * ④ 成績：g4gm_r2-ty（打字）、g4gm_r2-sp（發音）每 個 人 自己 一筆；作品 g4gm_r2-st 照舊。 */
var TY = { a: [], lt: [], ln: [] }, RC = { a: [], best: [], li: 0, rec: null, refs: {}, url: null, busy: 0 };
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* 6 句（第 1～6 句）隨機 3 句 給 🅰、3 句 給 🅱 */
function split3() { var k = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3), a = [0, 0, 0, 0, 0, 0, 0]; for (var i = 1; i <= 6; i++) a[i] = k.indexOf(i) >= 0 ? 0 : 1; return a; }
function owner(arr, li) { return ST.mode === 2 ? arr[li] : 0; }
function badge(n) { return ST.mode === 2 ? '<span class="ab ' + (n ? 'B' : 'A') + '">' + (n ? '🅱 ' : '🅰 ') + esc(ST.ids[n] || '') + '</span>' : '<span class="ab A">🙋 ' + esc(ST.ids[0] || '') + '</span>'; }
/* ── 打字 ── */
function typeGo() { ST.miss = 0; ST.mt = [0, 0, 0, 0, 0, 0, 0]; ST.t0 = Date.now(); TY.a = split3(); TY.lt = [0, 0, 0, 0, 0, 0, 0]; TY.ln = [0, 0, 0, 0, 0, 0, 0]; TY.sc = [null, null, null, null, null, null, null]; RC.a = split3();
  ST.li = ST.mode === 2 ? 1 : 0; HN = {}; lineGo(); }
function chipBox(arr, cur, done, extra) { var h = '<div class="cbox">'; for (var n = 0; n <= 6; n++) { var w = owner(arr, n), auto = ST.mode === 2 && n === 0;
    if (arr === RC.a && n === 0) continue;
    /* 第八十次 老師：兩人 一台 不 事先 指定 ➜ 還沒 輪到 的 句子 ＝ ❓（當下 才 知道 輪到 誰）；做完 的 句子 才 顯示 是 誰 做 的 */
    var hid = ST.mode === 2 && !auto && !done(n) && !(n === cur && HIDE.rev);
    h += '<span class="cc ' + (auto ? 'G' : hid ? 'Q' : w ? 'B' : 'A') + (done(n) ? ' done' : '') + (n === cur ? ' now' : '') + '"><b>' + (n === 0 ? '📌' : n) + '</b>' + (auto ? '✨' : done(n) ? (ST.mode === 2 ? (w ? '🅱' : '🅰') : '') + '✔' : hid ? (n === cur ? '🎲' : '❓') : (ST.mode === 2 ? (w ? '🅱' : '🅰') : '')) + (extra ? extra(n) : '') + '</span>'; }
  return h + '</div>' + (ST.mode === 2 ? '<div class="cleg"><span class="ab A">🅰 ' + esc(ST.ids[0]) + '</span><span class="ab B">🅱 ' + esc(ST.ids[1]) + '</span><span class="ab Q">❓ 輪到 誰？當下 才 知道</span><span class="ab G">📌 標題 ✨ 自動 填好</span></div>' : ''); }
/* 🎲 抽 誰：名字 快速 輪流 跳 1.3 秒 ➜ 停 在 那 一位（兩個 人 都 要 準備 好 每 一句）*/
var HIDE = { rev: 1 };
function spin(el, w, what, cb) { if (ST.mode !== 2) { HIDE.rev = 1; el.className = 'turn'; cb(); return; } HIDE.rev = 0; var k = 0, t0 = Date.now(), nm = function (i) { return (i ? '🅱 ' : '🅰 ') + ST.ids[i]; };
  el.className = 'turn spin'; (function f() { var dt = Date.now() - t0; if (dt < 1300) { el.innerHTML = '🎲 輪到 誰' + what + '？<b class="sp">' + nm(k++ % 2) + '</b>'; setTimeout(f, 60 + dt / 12); return; }
    HIDE.rev = 1; el.className = 'turn pop' + (w ? ' B' : ''); cb(); })(); }
function storyBox() { return chipBox(TY.a, ST.li, function (n) { return n < ST.li || (ST.mode === 2 && n === 0); }); }
function lineGo() { var L = lines(), x = L[ST.li]; $('#twho').textContent = whoTxt();
  $('#tprog').innerHTML = storyBox();
  var tn = $('#turn'), w = owner(TY.a, ST.li); tn.hidden = false;
  $('#tzh').textContent = x.zh; var I = $('#inp'); I.value = ''; I.classList.remove('good'); I.__bad = 0; I.__t1 = 0; $('#tnext').hidden = true; $('#ttip').textContent = ''; hintOff(); clearTimeout(TY.dt); paint();
  I.disabled = true; say(x.en);
  spin(tn, w, ' 打字', function () { $('#tprog').innerHTML = storyBox(); tn.innerHTML = '👉 第 ' + (ST.li || '📌') + ' 句：輪到 ' + badge(w).replace(/<[^>]+>/g, '') + ' 打字' + (ST.mode === 2 ? '<small>（打 對、打 快 ＝ 你 自己 的 分數；另一位 👀 幫 忙 看）</small>' : '');
    I.disabled = false; TY.ready = Date.now(); setTimeout(function () { I.focus(); }, 100); }); }
var HN = {};
function onType() { var I = $('#inp'), t = norm(lines()[ST.li].en), v = norm(I.value); if (!I.__t1 && v.length) I.__t1 = Date.now(); clearTimeout(TY.dt);
  if (v.length && t.indexOf(v) !== 0) { var j = 0; while (j < v.length && v.charAt(j) === t.charAt(j)) j++; var w = v.charAt(j), need = t.charAt(j);
    if (!I.__bad) { ST.miss++; ST.mt[ST.li]++; } I.__bad = 1;
    var k = need === ' ' ? 'space' : need === "'" ? 'apos' : need === '.' ? 'dot' : (need.toLowerCase() === w.toLowerCase() && need !== w ? (j === 0 ? 'cap' : 'cap2') : 'wrong');
    hint(k, need, j); $('#ttip').textContent = ''; }
  else { I.__bad = 0; if (TY.hk && v.length > TY.hj) hintOff(); if (v === t.slice(0, -1) && t.slice(-1) === '.') TY.dt = setTimeout(function () { if (norm($('#inp').value) === t.slice(0, -1)) hint('dot', '.', t.length - 1); }, 1600); }
  paint(); if (v === t) { I.classList.add('good'); I.blur(); hintOff(); var ms = Date.now() - (I.__t1 || Date.now()); TY.lt[ST.li] = ms; TY.ln[ST.li] = t.replace(/ /g, '').length; TY.sc[ST.li] = lineScore(ST.li);
    $('#tnext').hidden = false; $('#ttip').innerHTML = '🎉 打 對 了！這 一句 <b>' + TY.sc[ST.li].tot + '</b> 分（正確 ' + TY.sc[ST.li].acc + '・速度 ' + TY.sc[ST.li].spd + '）'; say(lines()[ST.li].en); } }
function lineScore(li) { var acc = Math.max(0, 100 - 15 * (ST.mt[li] || 0)), min = Math.max(0.05, (TY.lt[li] || 1) / 60000), cpm = (TY.ln[li] || 0) / min, spd = Math.round(Math.max(0, Math.min(1, (cpm - 10) / 30)) * 100);
  return { acc: acc, spd: spd, cpm: Math.round(cpm), tot: Math.round(0.7 * acc + 0.3 * spd) }; }
function lineNext() { if (ST.li < 6) { ST.li++; lineGo(); } else { ST.sec = Math.round((Date.now() - ST.t0) / 1000); ST.seed = 1 + Math.floor(Math.random() * 999); recGo(); } }
/* ── 秒懂 動畫 提醒（正向、友善）── */
function hintOff() { var h = $('#thint'); if (h) { h.className = 'thint'; h.innerHTML = ''; } TY.hk = ''; }
function hint(k, need, j) {
  var h = $('#thint'), t = norm(lines()[ST.li].en), first = t.split(' ')[0], wd = t.slice(0, j).split(' ').pop() + t.slice(j).split(' ')[0];
  if (TY.hk === k && TY.hj === j && h.classList.contains('on')) return; TY.hk = k; TY.hj = j; HN[k] = (HN[k] || 0) + 1;
  var M = {
    cap: ['🔠', '英文 句子 的 <b>第一個 字母</b> 必須 <b>大寫</b>！', '<span class="hw"><span class="lc">' + esc(first.charAt(0).toLowerCase()) + '</span><span class="uc">' + esc(first.charAt(0)) + '</span>' + esc(first.slice(1)) + '</span><span class="kk">⇧</span><span class="ar">➜</span><span class="kk">' + esc(first.charAt(0)) + '</span>', '先 按 ⇧ 再 按 ' + esc(first.charAt(0))],
    cap2: ['🔠', '名字 和 <b>I</b> 也 要 <b>大寫</b>（' + esc(wd) + '）', '<span class="hw"><span class="lc">' + esc(need.toLowerCase()) + '</span><span class="uc">' + esc(need) + '</span></span><span class="kk">⇧</span><span class="ar">➜</span><span class="kk">' + esc(need) + '</span>', '先 按 ⇧ 再 按 ' + esc(need)],
    space: ['␣', '單字 和 單字 中間 要 <b>空 一格</b>', '<span class="sq"><span class="w1">' + esc(t.slice(0, j).split(' ').pop()) + '</span><span class="gap"></span><span class="w2">' + esc(t.slice(j + 1).split(' ')[0]) + '</span></span><span class="kk sp">空白鍵</span>', '按 一下 下面 最 長 的 〔空白鍵〕'],
    dot: ['⏺', '句子 說完 了，最後 要 打 <b>句點 .</b>', '<span class="dt"><span class="w1">' + esc(t.slice(0, -1).split(' ').pop()) + '</span><span class="pt">.</span></span><span class="kk">.?</span>', 'iPad：按〔.?〕鍵（或〔.?123〕➜〔.〕）'],
    apos: ['’', '這裡 要 打 <b>撇號 ’</b>（縮寫：' + esc(wd.replace(/'/g, '’')) + '）', '<span class="ap2"><span class="w1">' + esc(t.slice(0, j).split(' ').pop()) + '</span><span class="aq">’</span><span class="w2">' + esc(t.slice(j + 1).split(' ')[0]) + '</span></span><span class="kk">.?123</span><span class="ar">➜</span><span class="kk">\'</span>', '按〔.?123〕➜ 點〔\'〕➜ 再 按〔ABC〕回來'],
    wrong: ['🔍', '紅色 的 字母 再 看 一次 喔！', '<span class="kk">⌫</span>', '按〔⌫〕刪掉，再 照著 上面 打']
  }[k];
  h.innerHTML = '<div class="hc"><span class="hi">' + M[0] + '</span><div class="ht">沒關係！小 提醒：' + M[1] + '</div><button class="hk" onclick="kbHelp(\'' + k + '\')">⌨️ 怎麼 打？</button></div><div class="ha">' + M[2] + '</div><div class="hs">' + M[3] + '</div>';
  h.className = 'thint on k-' + k; void h.offsetWidth; h.classList.add('go');
  if (HN[k] >= 3 && k !== 'wrong') kbHelp(k);
}
/* 〔⌨️ 大寫、句點、’ 怎麼 打？〕＝ iPad 鍵盤 秒懂 動畫 */
function kbHelp(k) { var o = $('#kbov'); o.classList.add('on'); var S = [
    ['cap', '🔠 大寫', ['⇧', 'M'], '先 按 ⇧（往上 的 箭頭），再 按 字母 ＝ 大寫 M'],
    ['dot', '⏺ 句點 .', ['.?'], '按〔.?〕鍵（右下 那 一排）＝ 句點'],
    ['comma', '， 逗號 ,', ['!,'], '按〔!,〕鍵 ＝ 逗號'],
    ['apos', '’ 撇號（縮寫）', ['.?123', '\'', 'ABC'], '按〔.?123〕➜ 點〔\'〕➜ 按〔ABC〕回 字母']];
  var pick = k === 'cap2' ? 'cap' : k; $('#kbs').innerHTML = S.map(function (s) { return '<div class="kb' + (s[0] === pick ? ' hot' : '') + '"><div class="kt">' + s[1] + '</div><div class="kr">' + s[2].map(function (x, i) { return (i ? '<span class="ar">➜</span>' : '') + '<span class="kk" style="animation-delay:' + (i * 0.7) + 's">' + esc(x) + '</span>'; }).join('') + '</div><div class="ks">' + s[3] + '</div></div>'; }).join(''); }
/* ── 🎤 錄音 ── */
function refKey(x, n) { var k = akey(x.en); if (STAUD[k]) return k; var c = ST.ch, h = c.sx === 'b' ? 'his' : 'her'; if (n === 1) return 'my name is ken.'; if (n === 3) return h + ' name is lucky.'; return k; }
function recGo() { RC.best = [null, null, null, null, null, null, null]; RC.li = 1; scr('rec'); $('#rwho').textContent = whoTxt();
  var L = lines(); RC.refs = {}; for (var n = 1; n <= 6; n++) (function (n) { var k = refKey(L[n], n); if (STAUD[k]) REC.ref('st/' + STAUD[k][0], function (f) { RC.refs[n] = f; }); })(n);
  if (!REC.supported()) { recNo('這 台 平板 不能 錄音'); return; } recLine(); }
function recNo(m) { $('#rbox').innerHTML = '<div class="rmsg">🎤 ' + esc(m) + '<br><small>請 老師 檢查：iPad〔設定〕➜〔Safari〕➜〔麥克風〕＝ 允許；或 換 一台 平板</small></div><button class="big b2" onclick="recLine()">🔁 再 試 一次</button><button class="big b4" onclick="artGo()">⏭ 先 跳過 錄音（不 算 發音 分數）</button>'; }
function recProg() { return chipBox(RC.a, RC.li, function (n) { return !!RC.best[n]; }, function (n) { return RC.best[n] ? ' ' + RC.best[n].tot : ''; }); }
function recLine() { var L = lines(), x = L[RC.li], w = owner(RC.a, RC.li); $('#rprog').innerHTML = recProg(); RC.heard = 0;
  $('#rbox').innerHTML = '<div class="turn" id="rturn"></div><div class="rsen">' + esc(x.en.replace(/'/g, '’')) + '</div><div class="tzh">' + esc(x.zh) + '</div>' +
    '<div class="rsteps"><span class="rs on" id="rs1">① 🔊 先 聽</span><span class="rs" id="rsS">② 🗣 跟著 唸</span><span class="rs" id="rs2">③ 🎤 錄音</span><span class="rs" id="rs3">④ 🤖 分數</span></div>' +
    '<div class="row2"><button class="big b4" id="rlis" onclick="recListen()">🔊 先 聽 正確 發音</button><button class="big" id="rgo" disabled onclick="recStart()">🎤 開始 錄音</button></div><div class="rres" id="rres"></div>';
  $('#rlis').disabled = true; spin($('#rturn'), w, ' 錄音', function () { $('#rprog').innerHTML = recProg(); $('#rturn').innerHTML = '👉 第 ' + RC.li + ' 句：輪到 ' + badge(w).replace(/<[^>]+>/g, '') + ' 錄音' + (ST.mode === 2 ? '<small>（另一位 👂 一起 聽、幫 忙 看）</small>' : ''); $('#rlis').disabled = false; setTimeout(recListen, 300); }); }
function sayAny(s, cb) { var k = STAUD[akey(s)]; if (k) { say(s, cb); return; } try { var u = new SpeechSynthesisUtterance(s); u.lang = 'en-US'; u.rate = 0.85; u.onend = function () { if (cb) cb(); }; speechSynthesis.cancel(); speechSynthesis.speak(u); setTimeout(function () { if (cb) { var f = cb; cb = null; f(); } }, 4000); } catch (e) { if (cb) setTimeout(cb, 300); } }
/* 2026-12-17 第一百二十二次（老師 選 丙：先 跟唸 再 錄）：① 🔊 聽 ➜ ② 🗣 跟著 唸 一次（這 時候 不 錄音、不 算 分；再 播 一次 正確 發音，學生 跟著 唸，金色 進度 條 跑完）➜ ③ 🎤 才 能 錄音。
   每 一句 只 在 第一次 聽 的 時候 演 跟唸；之後 再 按〔🔊〕＝ 只 聽。量測 不 等 ＝ window.__SHADOWFAST。 */
function recListen() { var b = $('#rlis'); if (!b) return; b.classList.add('pl'); var li = RC.li, first = !RC.heard;
  var open = function () { RC.heard = 1; var g = $('#rgo'); if (g) { g.disabled = false; g.classList.add('glow'); } var q = $('#rsS'); if (q) q.classList.add('ok'); var r2 = $('#rs2'); if (r2) r2.classList.add('on'); var t = document.getElementById('rshad'); if (t) t.innerHTML = '<b>👍 很 好！</b>現在 按〔🎤 開始 錄音〕'; };
  sayAny(lines()[li].en, function () { b.classList.remove('pl'); if (RC.li !== li || !$('#rs1')) return; $('#rs1').classList.add('ok');
    if (!first || RC.busy) { if (first) open(); return; }
    var q = $('#rsS'); if (q) q.classList.add('on'); var k = STAUD[akey(lines()[li].en)], ms = window.__SHADOWFAST ? 0 : Math.max(2600, ((k ? k[1] : 2) * 1.25 + 0.9) * 1000);
    var res = $('#rres'); if (res && !res.querySelector('.rcard')) res.innerHTML = '<div class="rshad" id="rshad"><b>🗣 換 你 跟著 唸 一次</b><small>（還 沒 錄音，不 算 分數）</small><span class="rshb"><i style="animation-duration:' + ms + 'ms"></i></span></div>';
    b.disabled = true; sayAny(lines()[li].en, function () {}); setTimeout(function () { if (RC.li !== li || !$('#rlis')) return; $('#rlis').disabled = false; open(); }, ms); }); }
function recStart() { if (RC.busy) return; RC.busy = 1; var g = $('#rgo'); g.disabled = true; $('#rres').innerHTML = '<div class="rmsg">🎤 請 對著 平板 說…（麥克風 打開 中）</div>';
  REC.open(function (e) { if (e) { RC.busy = 0; recNo('麥克風 打不開（' + (e.name || e) + '）'); return; }
    $('#rres').innerHTML = '<div class="recing"><span class="mic">🎤</span><span class="lvl"><i id="lvl"></i></span><div class="rmsg">說：' + esc(lines()[RC.li].en.replace(/'/g, '’')) + '</div><button class="big b3" onclick="recStop()">⏹ 錄好 了</button></div>';
    REC.start(function (v) { var l = document.getElementById('lvl'); if (l) l.style.width = Math.round(v * 100) + '%'; }, recStop); }); }
function recStop() { if (RC.busy !== 1) return; RC.busy = 2; $('#rres').innerHTML = '<div class="rmsg think">🤖 小老師 聽 中…</div>';
  REC.stop(function (rec) { var L = lines(), x = L[RC.li], k = refKey(x, RC.li), R = RC.refs[RC.li], skip = [];
    if (k !== akey(x.en)) skip.push(String(RC.li === 1 ? ST.ch.nm : ST.ch.pnm).toLowerCase());
    var go = function (R) { var F = []; for (var n = 1; n <= 6; n++) if (n !== RC.li && RC.refs[n]) F.push(RC.refs[n]);
      var s = REC.score(rec, R, { text: x.en.replace(/[’]/g, "'"), skip: skip, foils: F }); RC.busy = 0; if (RC.url) try { URL.revokeObjectURL(RC.url); } catch (e) {} RC.url = REC.wav(rec); recShow(s); };
    if (R) go(R); else if (STAUD[k]) REC.ref('st/' + STAUD[k][0], function (f) { RC.refs[RC.li] = f; go(f); }); else go(null); }); }
function recShow(s) { var b = RC.best[RC.li], L = lines(), x = L[RC.li], key = 'r2best:' + akey(x.en), prev = null;
  if (s.silent) { $('#rres').innerHTML = '<div class="rmsg">🙉 沒有 聽到 聲音，靠近 一點、大聲 一點 再 錄 一次！</div>'; var g = $('#rgo'); g.disabled = false; g.textContent = '🎤 再 錄 一次'; return; }
  try { prev = +localStorage.getItem(key) || null; if (!prev || s.tot > prev) localStorage.setItem(key, s.tot); } catch (e) {}
  if (!b || s.tot > b.tot) RC.best[RC.li] = s; b = RC.best[RC.li];
  $('#rres').innerHTML = anaHTML(s, x, prev, b) + '<div class="row3"><button class="tool" onclick="recPlay()">▶ 聽 我 的</button><button class="tool" onclick="sayAny(lines()[RC.li].en)">🔊 聽 正確 的</button><button class="tool hot" onclick="recLine()">🔁 再 錄 一次（挑戰 ' + Math.min(100, Math.max(s.tot, b.tot) + 3) + ' 分！）</button></div>' +
    '<button class="big b3" onclick="recNext()">' + (RC.li < 6 ? '➡ 下 一句' : '🎨 看 我 的 寵物 圖 ➜') + '</button>';
  var rw = $('#rgo'); if (rw) rw.parentNode.style.display = 'none'; setTimeout(function () { var c = document.querySelector('.rcard'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  anaGo(s); $('#rs2').classList.add('ok'); $('#rs3').classList.add('on', 'ok'); $('#rprog').innerHTML = recProg(); }
/* ── 發音 分析（秒懂 圖表＋正向 評語）：用 在 錄音、前後測 ── */
function star(n) { return '<span class="stars">' + '★★★'.slice(0, n) + '<i>' + '★★★'.slice(n) + '</i></span>'; }
function anaItems(s) { var r = s.rate || 1, v = s.vol || 0.1, c = s.c == null ? 0.3 : s.c, it = [];
  it.push({ ic: '🗣', nm: '每 個 字 清楚', st: s.pron >= 90 ? 3 : s.pron >= 78 ? 2 : 1, good: '每 個 字 都 唸 得 很 清楚', fix: '把 橘色 的 字 唸 慢 一點、嘴巴 張 大 一點' });
  it.push({ ic: '⏱', nm: '速度', st: r >= 0.75 && r <= 1.45 ? 3 : (r >= 0.6 && r <= 1.9) ? 2 : 1, good: '速度 剛剛好，像 在 跟 朋友 說話', fix: r < 0.75 ? '有點 快，慢 一點 點，每 個 字 都 說 出來' : '可以 再 順 一點，一口氣 把 句子 說完' });
  it.push({ ic: '🎵', nm: '高低 起伏', st: c >= 0.5 ? 3 : c >= 0.2 ? 2 : 1, good: '聲音 有 高 有 低，好 好聽', fix: '跟著 灰色 曲線，讓 聲音 有 高 有 低（不要 平平 的）' });
  it.push({ ic: s.end > 0 ? '↗' : '↘', nm: '句子 最後', st: s.endOk === false ? 1 : 3, good: s.end > 0 ? '問句 最後 往 上，問 得 很 好' : '句子 最後 往 下，說 得 很 肯定', fix: s.end > 0 ? '問句 最後 的 聲音 要 往 上 ↗' : '說完 的 時候 聲音 往 下 ↘（像 說「好 了。」）' });
  it.push({ ic: '🔊', nm: '音量', st: v >= 0.06 ? 3 : v >= 0.03 ? 2 : 1, good: '聲音 大 小 剛好，聽 得 很 清楚', fix: '再 大聲 一點，有 自信！' });
  return it; }
function cvSVG(s, x) { var r = (s.cv && s.cv.r) || [], u = (s.cv && s.cv.s) || [], W = 600, H = 170, all = r.concat(u).filter(function (v) { return v != null; });
  if (all.length < 4) return '';
  var lo = Math.min.apply(0, all) - 1, hi = Math.max.apply(0, all) + 1, X = function (k) { return 20 + k * (W - 40) / (r.length - 1); }, Y = function (v) { return H - 34 - (v - lo) / (hi - lo) * (H - 54); };
  var path = function (A) { var d = '', on = 0; A.forEach(function (v, k) { if (v == null) { on = 0; return; } d += (on ? 'L' : 'M') + X(k).toFixed(1) + ',' + Y(v).toFixed(1) + ' '; on = 1; }); return d; };
  var ws = String(x.en).replace(/'/g, '’').split(' '), tl = 0; ws.forEach(function (w) { tl += w.length + 1; }); var acc = 0, lab = '';
  ws.forEach(function (w) { var cx = 20 + (acc + w.length / 2) / tl * (W - 40); acc += w.length + 1; lab += '<text x="' + cx.toFixed(0) + '" y="' + (H - 8) + '" text-anchor="middle" class="cvw">' + esc(w) + '</text>'; });
  return '<div class="cvbox"><div class="cvt">🎵 聲音 的 高低：<span class="lg r">┅ 正確 的</span><span class="lg s">━ 你 的</span></div><svg viewBox="0 0 ' + W + ' ' + H + '" class="cv"><path d="' + path(r) + '" class="cvr"/><path d="' + path(u) + '" class="cvs" pathLength="1"/>' + lab + '</svg></div>'; }
function anaHTML(s, x, prev, b) { var it = anaItems(s), md = s.tot >= 90 ? ['🏆', '超級 棒！'] : s.tot >= 80 ? ['🌟', '很 棒！'] : s.tot >= 70 ? ['👍', '不錯 喔！'] : ['💪', '再 試 一次！'];
  var good = it.filter(function (q) { return q.st === 3; }).slice(0, 2), fix = it.slice().sort(function (a, c) { return a.st - c.st; })[0];
  if (!good.length) good = [it.slice().sort(function (a, c) { return c.st - a.st; })[0]];
  var weak = (s.words || []).filter(function (w) { return w.weak; }).map(function (w) { return w.w; }); if (s.wm != null) weak = s.miss || [];
  var ws = String(x.en).replace(/'/g, '’').split(' ').map(function (w) { var k = w.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z']/g, ''), bad = weak.indexOf(k) >= 0; return '<span class="' + (bad ? 'wmiss' : 'wok') + '">' + esc(w) + '</span>'; }).join(' ');
  var up = prev != null ? (s.tot > prev ? '<div class="rup">📈 上次 最 高 ' + prev + ' ➜ 這次 ' + s.tot + '　⬆ 進步 ' + (s.tot - prev) + ' 分！🎉</div>' : '<div class="rup k">⭐ 你 的 最 高 紀錄：' + prev + ' 分　再 錄 一次 挑戰 破 紀錄！</div>') : '';
  var off = s.onTask === false ? '<div class="rtip">🤔 好像 唸 了 別 的 句子？先 按〔🔊 聽 正確 的〕，再 跟著 唸 一次！</div>' : '';
  return '<div class="rcard"><div class="rtop"><span class="md">' + md[0] + '</span><div class="rtot"><span id="rtn">0</span><small>分</small></div><span class="mdt">' + md[1] + '</span></div>' + up + off +
    '<div class="rbar"><span>🗣 發音（90%）</span><span class="t"><i style="--w:' + s.pron + '%"></i></span><b>' + s.pron + '</b></div>' +
    '<div class="rbar"><span>🎵 語調（10%）</span><span class="t"><i style="--w:' + s.inton + '%"></i></span><b>' + s.inton + '</b></div>' +
    '<div class="rws">' + ws + '</div><div class="rleg"><span class="wok">綠色</span> ＝ 清楚　<span class="wmiss">橘色</span> ＝ 再 清楚 一點</div>' + cvSVG(s, x) +
    '<div class="agrid">' + it.map(function (q, k) { return '<div class="ai" style="animation-delay:' + (0.3 + k * 0.25) + 's"><span class="aic">' + q.ic + '</span><span class="anm">' + q.nm + '</span>' + star(q.st) + '</div>'; }).join('') + '</div>' +
    '<div class="cmt"><b>🌟 你 很 棒 的 地方：</b><br>' + good.map(function (q) { return '✔ ' + q.good; }).join('<br>') + '</div>' +
    (fix.st < 3 ? '<div class="cmt sug"><b>🎯 下 一次 只要 做 到 這 一件 事：</b><br>' + fix.ic + ' ' + fix.fix + (weak.length && fix.nm === '每 個 字 清楚' ? '（' + esc(weak.slice(0, 2).join('、')) + '）' : '') + '</div>' : '<div class="cmt sug"><b>🎯 挑戰：</b>五 項 都 三顆 星！試試 不 看 字 說 出來 😎</div>') +
    '<div class="rtip">💬 錄 愈 多 次 愈 進步！回家 打開 這個 網頁 也 可以 繼續 練 📱</div></div>'; }
function anaGo(s) { var n = 0, T = setInterval(function () { n = Math.min(s.tot, n + 2); var e = document.getElementById('rtn'); if (e) e.textContent = n; if (n >= s.tot) clearInterval(T); }, 22); }
function toksRaw(s) { return String(s).replace(/'/g, '’').split(' '); }
function recPlay() { if (!RC.url) return; AU.pause(); AU.src = RC.url; try { var p = AU.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
function recNext() { if (RC.li < 6) { RC.li++; recLine(); } else { REC.close(); artGo(); } }
/* ── 個人 成績（打字、發音）＋ 送 成績 ── */
function persCalc() { var P = ST.ids.map(function () { return { ty: [], sp: [] }; });
  for (var n = 0; n <= 6; n++) { if (TY.sc[n] && !(ST.mode === 2 && n === 0)) P[owner(TY.a, n)].ty.push(TY.sc[n].tot); if (n && RC.best[n]) P[owner(RC.a, n)].sp.push(RC.best[n].tot); }
  return P.map(function (p) { var av = function (a) { return a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length) : null; }; return { ty: av(p.ty), sp: av(p.sp), nty: p.ty.length, nsp: p.sp.length }; }); }
function persPaint() { var P = persCalc(), e = $('#pers'); if (!e) return; e.innerHTML = '<div class="ptt">🧑‍🎓 每 個 人 自己 的 成績</div>' + P.map(function (p, i) { return '<div class="prow">' + badge(i) + '<span>⌨️ 打字 <b>' + (p.ty == null ? '—' : p.ty) + '</b><small>（' + p.nty + ' 句）</small></span><span>🎤 發音 <b>' + (p.sp == null ? '—' : p.sp) + '</b><small>（' + p.nsp + ' 句）</small></span></div>'; }).join(''); }
var _sendAll80 = window.sendAll;
window.sendAll = function (r) { _sendAll80(r); persPaint(); var P = persCalc();
  if (!(typeof scQAdd === 'function' && typeof scLive === 'function' && scLive())) return;
  ST.ids.forEach(function (id, n) { if (!/^\d{5}$/.test(id)) return; var p = P[n];
    [['ty', '⌨️ Review 2 打字', p.ty], ['sp', '🎤 Review 2 發音（發音 70％＋語調 30％）', p.sp]].forEach(function (q) { if (q[2] == null) return; var ok = Math.round(q[2] / 5), qs = [];
      for (var i = 0; i < 20; i++) qs.push([i < ok ? 1 : 0, 0, 1, 0, i < ok ? 1 : 0, i]);
      scQAdd({ id: id, set: 'g4gm_r2-' + q[0], name: q[1] + (ST.mode === 2 ? '（兩人 一台）' : ''), m: 'g', qs: qs, raw: q[2], fix: 0, mp: 0, mw: 0, sec: ST.sec || 0, src: SCSRC, dev: SCDEV, u: id + q[0] + Date.now().toString(36), t: Date.now() }); }); });
  if (typeof scFlush === 'function') try { scFlush(); } catch (e) {} };
var _pickChk80 = window.pickChk;
window.pickChk = function () { _pickChk80(); var b = $('#pgo'); if (!b.disabled) b.innerHTML = ST.mode === 2 ? '✍️ 開始 打字（6 句：每 一句 🎲 當下 才 抽 輪到 誰，兩個 人 都 要 準備 好！）' : '✍️ 開始 打字（7 句）'; };
/* ── 第八十一次 老師 第 2 點：開始 前 先 看 規則 秒懂 動畫，按〔👌 懂了〕才 能 開始（兩人 一台 多 兩條）── */
var _pickGoR = window.pickGo;
window.pickGo = function () { var me = this, a = arguments; if (ST.__r) return _pickGoR.apply(me, a); ST.__r = 1; RULES.show('story', ST.mode === 2 ? 2 : 1, function () { _pickGoR.apply(me, a); }); };
/* ── 第八十次（老師 問：第一次 進來 自動 做 前測＋問卷）：QR 網址 帶 ?pre=1 才 開（老師 在 qr.html 可以 關）──
 * 選 單字 以前 先 看 這 一位（兩位）做過 前測 沒有：這 台 平板 記得 或 Firebase 有 ＝ 做過；沒 做過 ＝ 去 test.html?f=pre，做完 自動 回來 接著 選 單字。 */
var R2PRE = /[?&]pre=1/.test(location.search) && !window.R2TOFF;   /* 第九十八次：前測 先 隱藏（_toff.js）*/
function preDone(id, cb) { try { if (localStorage.getItem('r2t2:pre:' + id)) { cb(1); return; } } catch (e) {}
  if (!(window.LDB && LDB.on())) { cb(0); return; } var fin = 0, t = setTimeout(function () { if (!fin) { fin = 1; cb(0); } }, 2500);
  LDB.get('rooms/9' + id.slice(0, 3) + '/r2t2/' + id).then(function (v) { if (fin) return; fin = 1; clearTimeout(t); ['pre', 'post', 're'].forEach(function (F) { if (v && v[F]) try { localStorage.setItem('r2t2:' + F + ':' + id, JSON.stringify(v[F])); } catch (e) {} }); cb(v && v.pre ? 1 : 0); }, function () { if (fin) return; fin = 1; clearTimeout(t); cb(0); }); }
var _pickGo80 = window.pickGo;
window.pickGo = function () { var me = this, a = arguments;
  if (!R2PRE || ST.__g) return _pickGo80.apply(me, a); ST.__g = 1;
  var ids = ST.ids.filter(function (id) { return /^\d{5}$/.test(id); }), need = [], k = 0;
  if (!ids.length) return _pickGo80.apply(me, a);
  if (typeof r2Wait === 'function') r2Wait(1);   /* 第八十二次：查 前測 的 時候 蓋「⏳ 準備 中…」，學生 知道 有 在 動 */
  ids.forEach(function (id) { preDone(id, function (d) { if (!d) need.push(id); if (++k < ids.length) return;
    var rq = !need.length && window.R2M && R2M.needRe ? ids.filter(R2M.needRe) : [];   /* 2026-12-27：直接打開寫短文的網址（沒有經過任務地圖）的 402 班，也先重做聽、讀 7 題 */
    if (!need.length && !rq.length) { if (typeof r2Wait === 'function') r2Wait(0); _pickGo80.apply(me, a); return; }
    try { sessionStorage.setItem('r2res', JSON.stringify({ mode: ST.mode, ids: ST.ids })); } catch (e) {}
    if (rq.length) { location.href = 'test.html?f=re&back=1&ids=' + rq.join(','); return; }
    need.sort(function (x, y) { return ST.ids.indexOf(x) - ST.ids.indexOf(y); }); location.href = 'test.html?f=pre&back=1&ids=' + need.join(','); }); }); };
addEventListener('load', function () {
  if (R2PRE) { var s = document.querySelector('#home .sub'); if (s) s.innerHTML += '<br><b style="color:#FFE38A">🌟 第一次 進來：先 做 😊 英文 心情 問卷＋🎯 暖身 挑戰（約 6 分鐘），再 開始 寫</b>'; }
  if (/[?&]res=1/.test(location.search)) { var r = null; try { r = JSON.parse(sessionStorage.getItem('r2res') || 'null'); sessionStorage.removeItem('r2res'); } catch (e) {}
    if (r && r.ids && r.ids.length) { ST.mode = r.mode; ST.ids = r.ids; ST.__g = 1; window.pickGo(); } } });

/* ── 第八十一次 老師 第 3～5 點：錄音 平均 80 ➜ 🪄 3D 特效 動畫（分數 愈 高 解鎖 愈 多）、每 人 最多 5 個、回家 做 ✖5 ── */
var FXS = { stop: null, k: 0, sc: 0, can: [] };
function fxN(id) { try { return +localStorage.getItem('r2fxn:' + id) || 0; } catch (e) { return 0; } }
/* 2026-12-10 第九十五次 老師（永久）：Review 2 的「🌙 課後 時間」＝ 週一、二、四 16:00～隔天 08:00；週三 12:40～隔天 08:00；週五 12:40～下週一 08:00（400 班 也 一樣）。
 * 只 用 在 Review 2 記「課後 主動 完成」；經驗值 金幣 ✖5 是 成績 伺服器 自己 算 的（homeNow 照舊，跟 伺服器 一樣）*/
function r2Home(t, id) { if (id == null) id = (window.ST && ST.ids && ST.ids[0]) || ''; var d = new Date((t || Date.now()) + 8 * 36e5), wd = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes(); if (wd === 0 || wd === 6 || m < 480) return true; if (wd === 2 && String(id).slice(0, 3) === '400') return m >= 1050;   /* 第一百三十一次：課後班 400 星期二 16:10～17:30 ＝ 在 學校 */ return m >= (wd === 3 || wd === 5 ? 760 : 960); }
function homeNow() { var d = new Date(Date.now() + 8 * 36e5), wd = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes(), end = String(ST.ids[0] || '').slice(0, 3) === '400' ? 1050 : 960; return !(wd >= 1 && wd <= 5 && m >= 460 && m < end); }
var R2X_END = Date.UTC(2026, 11, 13, 15, 59, 59);   /* 台灣 12/13（日）23:59:59 */
window.artGo = function () { try { REC.close(); } catch (e) {} var P = persCalc(), low = [];
  P.forEach(function (p, i) { if (p.sp != null && p.sp < 80) low.push(i); });
  if (low.length && !RC.nomic) { var i = low[0], worst = 0, ws = 101; for (var n = 1; n <= 6; n++) if (owner(RC.a, n) === i && RC.best[n] && RC.best[n].tot < ws) { ws = RC.best[n].tot; worst = n; }
    scr('fx'); $('#fxwho').textContent = whoTxt(); $('#fxpick').innerHTML = ''; $('#fxst').innerHTML = ''; $('#fxok').hidden = true;
    $('#fxmsg').innerHTML = '<div class="r2fg">🎤 ' + badge(i) + ' 的 錄音 平均 <b>' + P[i].sp + ' 分</b>，還 差 <b>' + (80 - P[i].sp) + ' 分</b> 到 80<br>再 錄 一次 <b>第 ' + worst + ' 句</b>（' + ws + ' 分）就 能 解鎖 🪄 3D 特效！</div><button class="big b3" onclick="fxFix(' + worst + ')">🎤 再 錄 第 ' + worst + ' 句</button>';
    return; }
  var sc = 0; P.forEach(function (p) { sc += p.sp == null ? (p.ty || 0) : ((p.ty || 0) + p.sp) / 2; }); sc = Math.round(sc / P.length); FXS.sc = sc;
  FXS.can = ST.ids.filter(function (id) { return !/^\d{5}$/.test(id) || fxN(id) < 5; });
  var un = FX3.unlocked(sc); FXS.k = Math.min(FXS.k, un - 1); scr('fx'); $('#fxwho').textContent = whoTxt(); $('#fxok').hidden = false;
  var full = ST.ids.filter(function (id) { return /^\d{5}$/.test(id) && fxN(id) >= 5; });
  $('#fxmsg').innerHTML = '<div class="r2fs">🏅 打字＋錄音 平均 <b>' + sc + '</b> 分 ➜ 解鎖 <b>' + un + '／' + FX3.LIST.length + '</b> 種 特效</div>' +
    (homeNow() && Date.now() <= R2X_END && sc >= 80 ? '<div class="r2f5">🏠 現在 是 回家 時間：完成 這 個 動畫 ＝ ⭐ 經驗值、🪙 金幣 ✖5！</div>' : '') +
    (full.length ? '<div class="r2fg">🎬 ' + full.join('、') + ' 已經 做 了 5 個 3D 動畫（每 人 最多 5 個），這次 不 再 算</div>' : '');
  $('#fxpick').innerHTML = FX3.LIST.map(function (f, i) { var on = i < un; return '<button class="r2fb' + (on ? '' : ' lock') + (i === FXS.k ? ' on' : '') + '" ' + (on ? 'onclick="fxSel(' + i + ')"' : 'disabled') + '><span>' + (on ? f[0] : '🔒') + '</span>' + f[1] + (on ? '' : '<small>' + f[2] + ' 分 解鎖</small>') + '</button>'; }).join('');
  fxSel(FXS.k); };
function fxSel(i) { FXS.k = i; [].forEach.call(document.querySelectorAll('.r2fb'), function (b, j) { b.classList.toggle('on', j === i); }); if (FXS.stop) FXS.stop();
  FXS.stop = FX3.play($('#fxst'), { pet: pi(ST.ch.pet), name: ST.ch.pnm, k: i }); }
function fxFix(n) { RC.fix = 1; RC.li = n; scr('rec'); recLine(); }
var _recNext81 = window.recNext;
window.recNext = function () { if (RC.fix) { RC.fix = 0; artGo(); return; } _recNext81(); };
var _recNo81 = window.recNo; window.recNo = function (w) { RC.nomic = 1; return _recNo81.apply(this, arguments); };
function fxDone() { if (FXS.stop) { FXS.stop(); FXS.stop = null; } ST.fx = FXS.k; var P = persCalc(), now = Date.now();
  ST.ids.forEach(function (id, i) { if (!/^\d{5}$/.test(id) || fxN(id) >= 5) return; try { localStorage.setItem('r2fxn:' + id, fxN(id) + 1); } catch (e) {}
    var p = P[i], av = p.sp == null ? (p.ty || 0) : Math.round(((p.ty || 0) + p.sp) / 2);
    if (typeof scQAdd === 'function' && typeof scLive === 'function' && scLive()) { var ok = Math.round(av / 5), qs = []; for (var q = 0; q < 20; q++) qs.push([q < ok ? 1 : 0, 0, 3, 0, q < ok ? 1 : 0, q]);
      scQAdd({ id: id, set: 'g4gm_r2-fx', name: '🪄 Review 2 3D 特效 動畫', m: 'g', qs: qs, raw: av, fix: 0, mp: 0, mw: 0, sec: ST.sec || 0, src: SCSRC, dev: SCDEV, u: id + 'fx' + now.toString(36) + i, t: now }); } });
  if (typeof scFlush === 'function') try { scFlush(); } catch (e) {}
  $('#mmgo').disabled = true; mmGo(); }

/* ── 2026-12-10 第九十八次（老師 第 3 點＋回答 3 甲）：寫 短文 前 一定 先 看 🧩 句子 的 秘密 動畫 第 1～12 段 ──
 * 這 台 平板 看完 過（secret.html 每 一段 唸完 記 r2ss_seen）＝ 直接 寫；沒 看完 ＝ 蓋 一張 大 卡〔▶ 先 看 動畫〕➜ secret.html?ani=1&back=1，
 * 看完 第 12 段 ➜〔✍️ 回去 寫 短文〕➜ story.html?res=1（r2res 記 住 一人／兩人、號碼，接著 選 單字）。 */
function r2AniOk() { var o = {}; try { o = JSON.parse(localStorage.getItem('r2ss_seen') || '{}') || {}; } catch (e) {} for (var i = 1; i <= 12; i++) if (!o['s' + i]) return false; return true; }
var _pickGo98 = window.pickGo;
/* 2026-12-16 第一百二十一次（老師：🧩 12 段 太 長、學生 不 耐煩 ➜ 換成 🎬 看懂 短文 how.html 約 3 分鐘；第二次 寫 可以 選 要不要 看）
 * 看過（r2how_seen，或 以前 看完 🧩 12 段）＝ 直接 選 單字，上面 多 一顆〔🎬 再 看 一次〕；how.html 選 的 字（r2pre，3 小時 內）先 幫 他 選好，可以 改。 */
function r2HowOk() { try { return localStorage.getItem('r2how_seen') === '1' || !!(window.R2M && R2M.half && ST.ids && R2M.half(ST.ids)) /* 第一百五十次：上次寫到一半（看過動畫才寫得到）＝ 換平板也不用再看一次 */ || (ST.ids || []).some(function (id) { return !!localStorage.getItem('r2st:' + id); }); /* 2026-12-27：寫過一篇的人換平板寫第二篇，也不用再看 3 分鐘 */ } catch (e) { return false; } }
window.pickGo = function () { var me = this, a = arguments;
  if (r2HowOk() || r2AniOk() || window.__R2ANIOK) {
    try { if (!/[?&]adv=1/.test(location.search) && !window.__r2preUsed) { window.__r2preUsed = 1; var p = JSON.parse(localStorage.getItem('r2pre') || 'null');
      if (p && p.ch && Date.now() - p.t < 108e5 && !ST.ch.pet) ['pet', 'sx', 'nm', 'pnm', 'col', 'lk', 'cn'].forEach(function (k) { if (p.ch[k]) ST.ch[k] = p.ch[k]; }); } } catch (e) {}
    var r = _pickGo98.apply(me, a);
    try { if (!window.__R2ANIOK && !document.getElementById('r2howagain')) { var w = document.getElementById('pwho'); if (w) { var b = document.createElement('button'); b.id = 'r2howagain'; b.textContent = '🎬 再 看 一次 怎麼 寫';
      b.setAttribute('style', 'font:inherit;font-size:clamp(18px,2.4vh,22px);font-weight:900;min-height:52px;margin:4px 8px;padding:4px 18px;border-radius:999px;border:2px solid #B98CFF;background:#2A1F55;color:#fff;cursor:pointer');
      b.onclick = function () { try { sessionStorage.setItem('r2res', JSON.stringify({ mode: ST.mode, ids: ST.ids })); } catch (e) {} location.href = 'how.html?back=1'; }; w.parentNode.insertBefore(b, w.nextSibling); } } } catch (e) {}
    return r; }
  try { sessionStorage.setItem('r2res', JSON.stringify({ mode: ST.mode, ids: ST.ids })); } catch (e) {}
  if (document.getElementById('r2ani98')) return; var o = document.createElement('div'); o.id = 'r2ani98';
  o.setAttribute('style', 'position:fixed;inset:0;z-index:95;background:rgba(5,8,20,.95);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:20px;text-align:center;color:#fff;font-family:inherit');
  o.innerHTML = '<div style="font-size:clamp(36px,6.4vh,60px);font-weight:900;color:#FFE38A">🎬 先 看懂 短文</div>' +
    '<div style="font-size:clamp(24px,3.6vh,34px);font-weight:900;line-height:1.6">6 句 話，一句 一句 教 你 <b style="color:#C9A8FF">怎麼 寫</b><br>看完 你 就 會 自己 造句</div>' +
    '<div style="font-size:clamp(20px,2.8vh,26px);color:#BFD3FF">⏱ 約 3 分鐘｜看完 自動 回來 寫 ✍️</div>' +
    '<button id="r2ani98go" style="font:inherit;font-size:clamp(28px,4.2vh,38px);font-weight:900;min-height:84px;padding:10px 40px;border-radius:999px;border:0;background:linear-gradient(180deg,#B98CFF,#7B4BE0);color:#fff;box-shadow:0 0 30px rgba(185,140,255,.6)">▶ 開始 看</button>';
  document.body.appendChild(o); document.getElementById('r2ani98go').onclick = function () { location.href = 'how.html?back=1'; }; };
