/* dream/_map124.js — 2026-12-17 第一百二十四次：🗺 我 的 夢想 任務 地圖（大廳 dream/index.html、dream/g3/index.html；照 review2/_map121.js）。只寫 ES5。
 * 老師 最 在意：學生 進來 一直 問「現在 要 點 什麼」➜ 學生 的 大廳 一次 只 有 一件 事、一顆 大 按鈕、👉 手指；每 個 任務 下面「🎯 重點」「➡ 下一步」。
 * 步驟 條：① 🔑 登入 ➜ ② ▶ 做 任務。**一人 一台／兩人 一台 ＝ 老師 事前 決定（_gate.js DRG.state().op.m），學生 只 看到「今天：👥 兩人 一台 平板」，不能 選。**
 * 任務：（開 了 前後測 的 班：📝 前測＋問卷）➜ 🎬 看懂 短文 ➜ ✍️ 寫 我 的 夢想 短文（打字＋🎤 錄音）➜ 🏅 背 ➜ 🎮 複習＋25 題 ➜（😊 後測＋問卷）➜ 🚀 第二篇
 * 「做完 了 沒」：pre ＝ drt:pre:號碼；how ＝ drhow_seen；st ＝ drst:號碼；rc ＝ drrc:號碼.d1／按 了 下次 再 背／沒有 麥克風；x25 ＝ drx:號碼（25 題 做完 那一刻 記）；
 *   post ＝ drt:post:號碼；adv ＝ drstn:號碼 ≧ 2。這 台 沒有 ➜ 問 Firebase（drd、drx、drt）。
 * 沒 開 的 班、沒有 ?m=1 的 訪客 ＝ 大廳 原本 的 按鈕（動畫、25 題、拉霸機）照舊。老師 電腦 ＝ 全部 看得到＋〔👩‍🏫 老師 專區〕。
 * window.DRMAP ＝ {PRE:'' 或 '../', G:3|4}（_build.js 放）。 */
(function () {
  var PRE = (window.DRMAP || {}).PRE || '', G = (window.DRMAP || {}).G || 4, QM = /[?&]m=1/.test(location.search);
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var j = function (k) { try { return JSON.parse(ls(k) || '{}') || {}; } catch (e) { return {}; } };
  var mic = function () { try { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); } catch (e) { return false; } };
  function st(id) { var s = {}; if (!id) return s;
    s.st = !!ls('drst:' + id); s.pre = !!ls('drt:pre:' + id); s.how = ls('drhow_seen') === '1' || s.st;
    s.rc = !!j('drrc:' + id).d1 || !!ls('drm_skip:' + id) || !mic(); s.wl = !!ls('drwl:' + id); s.x25 = !!ls('drx:' + id); s.post = !!ls('drt:post:' + id); s.adv = +(ls('drstn:' + id) || 0) >= 2; return s; }
  function steps(id, pp) { var L = [], g = '?g=' + G;
    if (pp) L.push({ k: 'pre', w: '不會 沒關係，照 自己 會 的 答', ic: '📝', t: '前測＋問卷', s: '先 看看 我 會 多少（約 6 分鐘）', go: PRE + 'test.html?f=pre&g=' + G + '&back=2&ids=' + id });
    L.push({ k: 'how', w: '看懂 三句 的 意思：我 是 誰、想 當 什麼、想 在 哪裡 做 什麼', ic: '🎬', t: '看懂 短文', s: '3 分鐘 學會 三句', go: PRE + 'how.html' + g });
    L.push({ k: 'st', w: '大寫 開頭、字 和 字 空 一格、句點；錄音 唸 清楚', ic: '✍️', t: '寫 我 的 夢想 短文', s: '打字＋🎤 錄音 ➜ 🎬 夢想 電影', go: PRE + 'write.html' + g });
    L.push({ k: 'wl', w: '看 同學 想 當 什麼；喜歡 就 給 ❤（至少 3 位）', ic: '🖼', t: '作品牆：給 ❤', s: '你 的 夢想 卡 留 在 這裡；看 同學 的、給 3 個 ❤', go: PRE + 'wall.html' + g });
    L.push({ k: 'rc', w: '不 看 英文，看 照片 說 出 我 的 三句', ic: '🏅', t: '背 我 的 短文', s: '看 照片 說 出來', go: PRE + 'write.html' + g + '&rc=1', skip: 1 });
    L.push({ k: 'x25', w: 'a 還是 an、want to be、在 哪裡、在 哪 一國', ic: '🎮', t: '複習＋25 題', s: '25 題 闖關', go: '#g' });
    if (pp) L.push({ k: 'post', w: '看看 自己 進步 多少', ic: '😊', t: '後測＋問卷', s: '看看 我 進步 多少', go: PRE + 'test.html?f=post&g=' + G + '&back=2&ids=' + id });
    L.push({ k: 'adv', w: '換 一個 新 的 夢想 職業，再 寫 一篇 更 棒 的', ic: '🚀', t: '第二篇', s: '換 新 職業 再 寫', go: PRE + 'write.html' + g + '&adv=1' });
    return L; }
  function cur(L, s) { for (var i = 0; i < L.length; i++) if (!s[L[i].k]) return i; return L.length; }
  var CSS = '#drmap{width:min(100%,1000px);margin:8px auto;padding:12px 10px 14px;border-radius:26px;background:rgba(10,16,44,.86);border:3px solid #4C5FA5;color:#fff;font-family:inherit;text-align:center;box-sizing:border-box}#drmap *{box-sizing:border-box}' +
    '#drmap .mh{font-size:clamp(22px,3.2vh,30px);font-weight:900;color:#FFE38A;margin-bottom:8px}#drmap .mh small{font-size:.75em;color:#CFE0FF;font-weight:700}' +
    '.mrow{display:flex;align-items:stretch;justify-content:center;gap:4px}' +
    '.mst{position:relative;flex:1 1 0;min-width:0;border-radius:18px;border:3px solid #3A4780;background:#141C40;padding:8px 2px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;opacity:.55}' +
    '.mst .n{font-size:20px;font-weight:900;background:#3A4780;color:#fff;border-radius:999px;min-width:32px;line-height:32px}.mst .i{font-size:clamp(28px,4.4vh,42px);line-height:1.1}.mst .t{font-size:clamp(20px,2.2vh,22px);font-weight:900;line-height:1.25}' +
    '.mst.dn{opacity:1;border-color:#2BCB6C;background:#0F3322}.mst.dn .n{background:#2BCB6C;color:#05301A}' +
    '.mst.now{opacity:1;border-color:#FFD54A;background:#3A2E0A;animation:mnow 1.1s ease-in-out infinite alternate;cursor:pointer}.mst.now .n{background:#FFD54A;color:#3A2600}' +
    '.mst.open{opacity:1;cursor:pointer}.mar{align-self:center;color:#7C8CC8;font-size:20px;font-weight:900;flex:0 0 auto}' +
    '.mgo{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:16px}' +
    '.mgo .big2,.gbig{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;min-height:100px;width:min(100%,720px);border:0;border-radius:28px;text-decoration:none;font:inherit;font-weight:900;font-size:clamp(28px,4.4vh,44px);color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 9px 0 #9A6B00;padding:8px 20px;cursor:pointer;animation:mnow 1.1s ease-in-out infinite alternate}' +
    '.mgo .big2 .gf,.gbig .gf{position:absolute;left:-64px;top:50%;margin-top:-30px;font-size:52px;animation:gfin .7s ease-in-out infinite alternate}' +
    '.mgo .sb,.mg1 .sb{font-size:clamp(20px,2.7vh,26px);font-weight:800;color:#CFE0FF}.sk{min-height:64px;border-radius:999px;border:2px solid #8FA4D8;background:transparent;color:#CFE0FF;font:inherit;font-size:20px;font-weight:800;padding:4px 22px;cursor:pointer}' +
    '.mgd{display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin:0 8px 10px}.mgd .gs{display:inline-flex;align-items:center;gap:6px;min-height:52px;padding:4px 16px;border-radius:999px;border:3px solid #3A4780;background:#141C40;color:#8FA0D0;font-size:clamp(20px,2.7vh,26px);font-weight:900}.mgd .gs b{display:inline-block;min-width:30px;line-height:30px;border-radius:50%;background:#3A4780;color:#fff;font-size:20px}' +
    '.mgd .gs.now{border-color:#FFD54A;background:#3A2E0A;color:#FFE38A;animation:mnow 1.1s ease-in-out infinite alternate}.mgd .gs.now b{background:#FFD54A;color:#3A2600}.mgd .gs.dn{border-color:#2BCB6C;background:#0F3322;color:#9BF5B8}.mgd .gs.dn b{background:#2BCB6C;color:#05301A}.mgd .ga,.gdemo .ga{color:#7C8CC8;font-size:22px;font-weight:900}' +
    '.mg1{display:flex;flex-direction:column;align-items:center;gap:14px;padding:6px 0 4px}.mg1 .gq{font-size:clamp(30px,4.6vh,46px);font-weight:900;color:#FFE38A}' +
    '.gdemo{display:flex;align-items:center;gap:10px;font-size:clamp(22px,3vh,28px);font-weight:900;color:#CFE0FF;flex-wrap:wrap;justify-content:center}.gdemo span[class^=gd]{padding:4px 14px;border-radius:14px;background:#1C2650;border:2px solid #4C5FA5;animation:gdm 3.6s infinite}.gdemo .gd2{animation-delay:1.2s!important}.gdemo .gd3{animation-delay:2.4s!important}' +
    '.mwhy{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:6px auto 0;max-width:960px}.mwhy>div{background:#14204A;border:2px solid #4C5FA8;border-radius:16px;padding:10px 16px;font-size:22px;font-weight:800;color:#fff;line-height:1.4}.mwhy b{display:inline-block;color:#FFD24A;margin-right:10px}' +
    '.mchip{display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;margin:0 8px 10px}.mchip span{font-size:clamp(22px,3vh,28px);font-weight:900;color:#FFE38A;padding:6px 20px;border-radius:999px;border:3px solid #FFD54A;background:#3A2E0A}.mchip .sk{border-color:#FFD54A}' +
    '.mmode{display:flex;gap:12px;justify-content:center;margin:2px 0 12px;flex-wrap:wrap}.mmode button{flex:1 1 300px;max-width:470px;min-height:76px;border-radius:20px;border:3px solid #4C5FA5;background:#141C40;color:#CFE0FF;font:inherit;font-size:clamp(22px,3vh,28px);font-weight:900;padding:6px 12px;cursor:default;line-height:1.25}.mmode button small{display:block;font-size:max(20px,.72em);font-weight:800;opacity:.9}.mmode button.on{border-color:#FFD54A;background:#3A2E0A;color:#FFE38A;box-shadow:0 0 18px rgba(255,213,74,.6)}.mmode button.on:before{content:"✔ "}.mmode button.off{opacity:.38;filter:grayscale(1)}.mmode button.off:before{content:"🔒 "}.mtk{font-size:clamp(20px,2.6vh,24px);font-weight:900;color:#CFE0FF;margin:0 0 6px}.g2n{color:#FFE38A!important;margin-bottom:8px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap}' +
    '.mlk{font-size:clamp(22px,3vh,28px);font-weight:900;color:#CFE0FF;padding:6px 0}.mall{font-size:clamp(26px,3.8vh,36px);font-weight:900;color:#9BF5B8}' +
    '.mtc{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0 0 10px}.mtc a,.mtc button{display:inline-flex;align-items:center;min-height:64px;padding:6px 20px;border-radius:16px;border:3px solid #4C5FA5;background:#141C40;color:#fff;font:inherit;font-size:21px;font-weight:900;text-decoration:none;cursor:pointer}.mtc .on{border-color:#FFD54A;background:#3A2E0A;color:#FFE38A}' +
    '.mmore{min-height:64px;margin:10px auto 0;display:block;border-radius:999px;border:2px solid #8FA4D8;background:#1C2650;color:#fff;font:inherit;font-size:20px;font-weight:900;padding:4px 24px;cursor:pointer}' +
    'body.drfold #scbar .scH{display:none!important}' +
    'body.drfold #lobby>.big,body.drfold #lobby>#lnote{display:none!important}' +
    '#drcheer{position:fixed;inset:0;z-index:96;background:rgba(5,8,20,.95);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center;color:#fff;font-family:inherit}' +
    '#drcheer .c1{font-size:clamp(34px,6vh,58px);font-weight:900;color:#9BF5B8;animation:mpop .6s both}#drcheer .c2{font-size:clamp(24px,3.6vh,34px);font-weight:900;color:#FFE38A}#drcheer .lk{font-size:clamp(60px,12vh,110px);animation:munlock 1.4s .3s both}' +
    '@keyframes gfin{to{transform:translateX(14px)}}@keyframes gdm{0%,30%{border-color:#FFD54A;color:#FFE38A;transform:scale(1.1)}34%,100%{border-color:#4C5FA5;color:#CFE0FF;transform:none}}' +
    '@keyframes mnow{to{box-shadow:0 0 24px rgba(255,213,74,.85);transform:scale(1.03)}}@keyframes mpop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:none}}@keyframes munlock{0%{transform:scale(.4) rotate(-20deg);opacity:0}50%{transform:scale(1.25) rotate(8deg);opacity:1}100%{transform:none}}' +
    '@media (max-width:900px){body.drfold #ls0{font-size:clamp(22px,4.3vw,34px)!important}.mrow{flex-wrap:wrap;row-gap:8px}.mst{flex:1 1 28%}.mar{display:none}.mgo .big2 .gf,.gbig .gf{left:8px;top:-46px;margin:0}.mgo{margin-top:50px}.mg1 .gbig{margin-top:40px}}';
  var cssOn = 0; function css() { if (cssOn) return; cssOn = 1; var e = document.createElement('style'); e.textContent = CSS; document.head.appendChild(e); }
  function mdTxt(m) { return m === 2 ? '👥 兩人 一台 平板' : '🙋 一人 一台 平板'; }
  function bar(gs) { return '<div class="mgd" id="drgd">' + [['🔑', '登入'], ['▶', '做 任務']].map(function (x, i) { return (i ? '<span class="ga">➜</span>' : '') + '<span class="gs' + (i + 1 === gs ? ' now' : i + 1 < gs ? ' dn' : '') + '"><b>' + (i + 1 < gs ? '✔' : i + 1) + '</b>' + x[0] + ' ' + x[1] + '</span>'; }).join('') + '</div>'; }
  function html(S) { var id = S.id, T = S.t, op = S.op, h = '';
    if (T) h += '<div class="mtc"><a href="' + PRE + 'teacher.html">👩‍🏫 老師 專區（🔓 開放 哪 一班、📱 QR、作品）</a><button data-tm="1" class="' + (op.m === 1 ? 'on' : '') + '">試：🙋 一人 一台</button><button data-tm="2" class="' + (op.m === 2 ? 'on' : '') + '">試：👥 兩人 一台</button><button data-tp="1" class="' + (op.pp ? 'on' : '') + '">試：📝 前後測 ' + (op.pp ? '開' : '關') + '</button></div>';
    /* 2026-12-19 第一百三十次（老師：夢想 首頁 100% 照 Review 2 首頁）：步驟 條、「今天：…」拿掉 ➜ 最 上面 兩顆（只 亮 老師 決定 的 那 一顆 ✔，另 一顆 變暗 🔒、點 了 沒 反應）＋🗺 地圖＋金色 大 按鈕。還 沒 登入 ＝ 兩顆 都 暗＋地圖 全 鎖＋〔🔑 第一步：按 這裡 登入〕*/
    var mv = !T && id && op ? op.m : 0, bt = function (k, t1, t2) { return '<button type="button" data-md="' + k + '" class="' + (mv === k ? 'on' : 'off') + '" aria-disabled="true">' + t1 + '<small>' + (mv === k ? (op.home ? '🏠 在家 ＝ 一人 一台' : '老師 決定 的') : t2) + '</small></button>'; };
    var top = '<div id="drchip"><div class="mtk">👩‍🏫 一人 或 兩人：老師 決定' + (id ? '' : '（登入 以後 會 亮）') + '</div><div class="mmode" id="drmmode">' + bt(1, '🙋 一人 一台 平板', '自己 寫 自己 的 短文') + bt(2, '👥 兩人 一台 平板', '兩個 人 輪流，各 寫 各 的 短文') + '</div>' + (mv === 2 ? '<div class="sb g2n">👥 一位 寫完，換 另 一位。<button type="button" class="sk" id="drswap">🔁 換 另 一位 同學 登入</button></div>' : '') + '</div>';
    if (!T && !id) { var L0 = steps('00000', false), r0 = ''; for (var i0 = 0; i0 < L0.length; i0++) r0 += (i0 ? '<span class="mar">➜</span>' : '') + '<div class="mst"><span class="n">🔒</span><span class="i">' + L0[i0].ic + '</span><span class="t">' + L0[i0].t + '</span></div>';
      return top + '<div class="mh">🗺 我 的 任務 地圖　<small>🔑 先 登入，才 知道 你 做到 哪裡</small></div><div class="mrow">' + r0 + '</div><div class="mgo"><button type="button" class="gbig" id="drlog"><span class="gf">👉</span>🔑 第一步：按 這裡 登入</button><div class="gdemo"><span class="gd1">🏫 班級</span><span class="ga">➜</span><span class="gd2">🪑 座號</span><span class="ga">➜</span><span class="gd3">✅</span></div><div class="sb">登入 以後，馬上 出現 你 的 第一個 任務。</div></div>'; }
    if (!T && !op) return '<div class="mlk">🔒 ✍️ 寫 我 的 夢想 短文：老師 還沒 開放（' + id.slice(0, 3) + ' 班）<br>請 等 老師 開放 喔！</div>';   /* 第一百三十二次（老師：沒 開放 的 班，全部 按鈕 都 藏起來）*/
    var L = steps(id || '00000', op.pp), s = st(id), c = id ? cur(L, s) : 0, two = op.m === 2;
    if (!T) h += top;
    h += '<div class="mh">🗺 我 的 任務 地圖　<small>' + (id ? '做完 一個 ➜ 🔓 解鎖 下一個' : '（老師 預覽）') + '</small></div><div class="mrow">';
    for (var i = 0; i < L.length; i++) { var d = id && s[L[i].k], re = /^(how|st|wl|rc|x25)$/.test(L[i].k), cls = d ? 'dn' + (T || re ? ' open' : '') : (i === c && id && !T ? 'now' : (T ? 'open' : ''));
      h += (i ? '<span class="mar">➜</span>' : '') + '<div class="mst ' + cls + '" data-mk="' + L[i].k + '"><span class="n">' + (d ? '✔' : (cls ? i + 1 : '🔒')) + '</span><span class="i">' + L[i].ic + '</span><span class="t">' + L[i].t + '</span></div>'; }
    h += '</div><div class="mgo">';
    if (T) h += '<div class="sb">👩‍🏫 老師 預覽：點 任何 一格 都 打得開（學生 要 照 順序）。</div>';
    else if (c >= L.length) h += '<div class="mall">🏆 全部 完成！你 太 棒 了！</div><div class="sb">想 再 做 一次？點 上面 打 ✔ 的 格子。</div>';
    else { var n = L[c]; h += '<button type="button" class="big2" id="drgo"><span class="gf">👉</span><span>' + n.ic + '</span><span>現在 做：' + n.t + (n.k === 'x25' && window.L34RUN && L34RUN() ? ' <span style="display:inline-block;white-space:nowrap;font-size:.8em">（從 第 ' + L34RUN() + ' 題 繼續）</span>' : '') + ' ▶</span></button><div class="sb">' + n.s + (two && n.k === 'st' ? '（第一位 寫完 ➜ 換 第二位）' : '') + '</div><div class="mwhy"><div><b>🎯 重點</b>' + n.w + '</div><div><b>➡ 下一步</b>' + (L[c + 1] ? L[c + 1].ic + ' ' + L[c + 1].t : '🏆 全部 完成') + '</div></div>' + (n.skip ? '<button class="sk" id="drsk">⏭ 下次 再 背（先 做 下一個）</button>' : ''); }
    return h + '</div>'; }
  function goK(k, S) { var L = steps(S.id || '00000', S.op && S.op.pp), n = null; L.forEach(function (x) { if (x.k === k) n = x; }); if (!n) return;
    if (k === 'x25') { /* 第一百五十次：25 題做到一半離開 ➜ 接著做（只有自己的那一場）*/ var b = document.getElementById(window.L34RUN && L34RUN() ? 'goR' : 'goG'); if (b) b.click(); return; } location.href = n.go; }
  function login(cb) { if (typeof window.scLogin === 'function') window.scLogin(function () { try { if (window.SCH && SCH.close) SCH.close(); if (typeof scBar === 'function') scBar(); } catch (e) {} if (cb) cb(); }); }
  var last = '', lastCls = '';
  function render() { var L = document.getElementById('lobby'), at = document.getElementById('goT'); if (!L || !at || !window.DRG) return; css(); var m = document.getElementById('drmap'), S = DRG.state();
    if (!m) { m = document.createElement('div'); m.id = 'drmap'; L.insertBefore(m, at);
      m.addEventListener('click', function (e) { var t = e.target, S = DRG.state(), c = function (q) { return t.closest && t.closest(q); }, b;
        if ((b = c('[data-tm]'))) { ls('drtmode', b.getAttribute('data-tm')); last = ''; render(); return; } if (c('[data-tp]')) { ls('drtpp', ls('drtpp') === '1' ? '0' : '1'); last = ''; render(); return; }
        if (c('#drlog')) { login(function () { last = ''; render(); }); return; }
        if (c('#drswap')) { try { if (typeof scOut === 'function') scOut(); if (typeof scBar === 'function') scBar(); } catch (er) {} last = ''; render(); login(function () { last = ''; render(); }); return; }
        if (c('#drsk')) { ls('drm_skip:' + S.id, '1'); last = ''; render(); return; }
        if (c('#drgo')) { var LL = steps(S.id, S.op.pp); goK(LL[cur(LL, st(S.id))].k, S); return; }
        if ((b = c('.mst.now,.mst.open'))) goK(b.getAttribute('data-mk'), S); });
      var mb = document.createElement('button'); mb.className = 'mmore'; mb.id = 'drmore'; mb.type = 'button'; mb.textContent = '📦 其他 練習（動畫、拉霸機…）'; L.insertBefore(mb, at);
      mb.onclick = function () { var f = document.body.classList.toggle('drfold'); mb.textContent = f ? '📦 其他 練習（動畫、拉霸機…）' : '⬆ 收起來'; mb.setAttribute('data-u', f ? '' : '1'); }; }
    var h = html(S); if (h !== last) { last = h; m.innerHTML = h; }
    /* 一次 只 有 一件 事：開 了 的 班（或 掃 QR ?m=1 還沒 登入）＝ 其他 按鈕 先 收起來；寫完 短文 才 有〔📦 其他 練習〕*/
    var mb2 = document.getElementById('drmore'), foc = !S.t, s = st(S.id), shut = !S.t && !(S.id && S.op);   /* 第一百三十二次：沒 登入／沒 開放 的 班 ＝ 其他 按鈕 全部 藏（連〔📦 其他 練習〕也 沒有）*/
    if (!foc) { document.body.classList.remove('drfold'); mb2.style.display = 'none'; mb2.removeAttribute('data-u'); }
    else { if (!mb2.getAttribute('data-u')) document.body.classList.add('drfold'); mb2.style.display = s.st && !shut ? '' : 'none'; if (!s.st || shut) { document.body.classList.add('drfold'); mb2.removeAttribute('data-u'); } }
    if (S.cls !== lastCls) { lastCls = S.cls; if (S.cls) DRG.refresh(function () { last = ''; render(); }); }
    cheer(S); sync(S.id); }
  /* 🎉 做完 一個 ➜ 🔓 下一個 解鎖 了（回到 大廳 那一刻 演 一次）*/
  function cheer(S) { var id = S.id, mp = document.getElementById('drmap'); if (!id || S.t || !S.op || document.getElementById('drcheer') || !mp || !mp.offsetParent) return; var L = steps(id, S.op.pp), c = cur(L, st(id)), k = 'drm_at:' + id, old = ls(k);
    if (old === null) { ls(k, String(c)); return; } if (+old >= c) return; ls(k, String(c)); var d = L[c - 1], n = L[c], two = S.op.m === 2;
    var o = document.createElement('div'); o.id = 'drcheer';
    o.innerHTML = '<div class="c1">✅ ' + d.ic + ' ' + d.t + '　做完 了！</div><div class="lk">' + (n ? '🔓' : '🏆') + '</div>' + (n ? '<div class="c2">下一個 任務 解鎖 了：' + n.ic + ' ' + n.t + '</div><button type="button" class="gbig" id="drcgo" style="width:auto;padding:8px 44px">' + n.ic + ' 現在 去 ▶</button>' : '<div class="c2">全部 任務 完成！</div>') + '<button type="button" class="sk" id="drcno">🗺 看 地圖' + (two ? '（或 換 另 一位 同學）' : '') + '</button>';
    document.body.appendChild(o); document.getElementById('drcno').onclick = function () { o.parentNode.removeChild(o); };
    var g = document.getElementById('drcgo'); if (g) g.onclick = function () { o.parentNode.removeChild(o); goK(n.k, S); }; }
  /* 這 台 沒有 紀錄 ➜ 問 Firebase（換 平板）*/
  var asked = {};
  function sync(id) { if (!id || asked[id] || !window.LIVE_DB || !window.fetch || window.__DRCONF) return; asked[id] = 1; var b = String(window.LIVE_DB).replace(/\/+$/, '') + '/rooms/9' + id.slice(0, 3) + '/';
    var q = function (p, f) { try { fetch(b + p).then(function (r) { return r.json(); }).then(function (v) { f(v); last = ''; }, function () {}); } catch (e) {} };
    q('drd/' + id + '.json?shallow=true', function (v) { if (v) { var n = Object.keys(v).length; if (!ls('drst:' + id)) ls('drst:' + id, '1'); if (n > +(ls('drstn:' + id) || 0)) ls('drstn:' + id, String(n)); } });
    q('drx/' + id + '.json', function (v) { if (v && !ls('drx:' + id)) ls('drx:' + id, String(v)); });
    q('drt/' + id + '.json?shallow=true', function (v) { if (v) { if (v.pre && !ls('drt:pre:' + id)) ls('drt:pre:' + id, '1'); if (v.post && !ls('drt:post:' + id)) ls('drt:post:' + id, '1'); } }); }
  /* 🎮 25 題 做完 ＝ 記 一次（lesson/ 的 end()）*/
  function hookEnd() { var e0 = window.end; if (typeof e0 !== 'function' || e0.__dr) return; var f = function () { var r = e0.apply(this, arguments); try { var id = DRG.me(); if (id) { var now = Date.now(); ls('drx:' + id, String(now)); if (window.LIVE_DB && window.fetch && !DRG.tch() && !(DRG.state().op || {}).trial && !window.__DRCONF) fetch(String(window.LIVE_DB).replace(/\/+$/, '') + '/rooms/9' + id.slice(0, 3) + '/drx/' + id + '.json', { method: 'PUT', body: String(now) }); }
      var S = DRG.state(); if (!S.t && S.op && !document.getElementById('drback')) { var en = document.getElementById('end'); if (en) { var a = document.createElement('button'); a.id = 'drback'; a.type = 'button'; a.className = 'gbig'; a.style.cssText = 'margin:14px auto;min-height:84px'; a.textContent = '🗺 回 任務 地圖 ➜ 🔓 下一個 任務'; a.onclick = function () { location.href = location.pathname + '?m=1'; }; en.appendChild(a); css(); } } } catch (er) {} return r; }; f.__dr = 1; window.end = f; }
  window.DRM = { st: st, steps: steps, cur: cur, render: render, reset: function () { last = ''; } };
  function boot() { if (!document.getElementById('lobby')) return; hookEnd(); render(); setInterval(render, 1500); setInterval(function () { var S = DRG.state(); if (S.cls && !S.t) DRG.refresh(function (ch) { if (ch) { last = ''; render(); } }); }, 15000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
