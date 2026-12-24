/* review2/_petrun.js — 2026-12-18 第一百二十八次：25 題「帶著 寵物 闖關」外殼（老師：預覽 頁 listen/2026-12-17_R2game/ 換 進 正式 版）
 * 疊 在 lesson 引擎（lesson/_page.html）上面：只 包 住 next／answer／fbShow／end／trailDraw／lMsg 六 個 全域 函式，
 * 題目、題型、配額、對錯 判定、成績（g4gm_r2-x25）、第 2 次 10 題、綠底 答錯頁＋三拍、錯題 聽 3 次、做 一半 存、⚡ 排行榜 ＝ 引擎 原本 的，一行 都 沒 改。
 * ⭐ 積分（引擎 的 G.sc）：👑 守關 題 答對 再 加 一次（✖2）；不 算進 100 分、不 進 成績 伺服器。
 * 收集冊 只 存 這 台：pr28bk:號碼:寵物；上一次 的 自己 pr28gh:號碼:題數；自己 選 的 寵物 pr28pet:號碼；看過 開場 pr28how。
 * 關掉：review2/_build.js PETRUN = 0 重 build；老師 電腦（t25ok）網址 加 ?shell=0 ＝ 看 沒有 外殼 的 舊版。量測 掛勾 window.PR28。 */
(function () {
  var D = /*__PRD__*/null;
  if (!D || typeof next !== 'function' || typeof answer !== 'function') return;
  var tok = false; try { tok = +localStorage.getItem('t25ok') > Date.now(); } catch (e) {}
  if (/[?&]shell=0\b/.test(location.search) && (tok || window.__PR28T)) return;
  var Q$ = function (s) { return document.querySelector(s); }, FAST = function () { return !!window.__L34FAST; };
  function ls(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lw(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function sid() { return typeof SCID !== 'undefined' && SCID ? String(SCID) : ''; }
  function he(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  document.body.classList.add('pr28on');

  /* ════ 寵物：自己 短文 裡 的 那 一隻（r2my:號碼）➜ 沒有 ＝ 自己 選 的（pr28pet:號碼）════ */
  var TMPPET = null;
  function fromStory(a) { if (typeof a === 'string') { try { a = JSON.parse(a); } catch (e) { return null; } } if (!a || !a.length) return null; var k = '', nm = '', h = 1;
    a.forEach(function (s) { s = String(s).replace(/’/g, "'"); var m = /^I have an? (.+?)\.?$/.exec(s); if (m) k = m[1].toLowerCase(); m = /^(His|Her) name is (.+?)\.?$/.exec(s); if (m) { h = m[1] === 'His' ? 1 : 0; nm = m[2]; } });
    return k && D.P[k] && nm ? { k: k, nm: nm, he: h, st: 1 } : null; }
  function pet() { var id = sid(), p = fromStory(ls('r2my:' + (id || 'last'))); if (!p) p = ls('pr28pet:' + (id || '_')); if (p && !D.P[p.k]) p = null; return p || TMPPET; }
  function bkKey(p) { return 'pr28bk:' + (sid() || '_') + ':' + p.k; }
  function book(p) { var b = ls(bkKey(p)); if (!b || !b.it) b = { it: {}, w: {}, ph: 0, n: 0 }; b.w = b.w || {}; return b; }
  function photo(p, b) { var L = D.P[p.k][2]; return 'ph/' + L[((b || book(p)).ph || 0) % L.length][0]; }

  /* ════ 收集品 48 種（8 類 ✕ 6；全部 自己 畫：CSS／SVG）════ */
  var CATS = [['fr', '🖼 相框'], ['au', '✨ 光環'], ['bg', '🌄 背景'], ['tg', '🏷 名牌'], ['md', '🏅 獎章'], ['pw', '🐾 腳印 印章'], ['tp', '👑 頂飾'], ['ty', '🎾 玩具']];
  var NAMES = { fr: ['原木 相框', '晴空 相框', '白銀 相框', '黃金 相框', '極光 水晶 相框', '烈焰 王者 相框'], au: ['暖陽 光環', '薄荷 光環', '星海 光環', '玫瑰金 光環', '彩虹 流光', '太陽 日冕'],
    bg: ['青青 草地', '夏日 海邊', '黃昏 晚霞', '滿天 星星', '北極 極光', '銀河 星雲'], tg: ['木頭 名牌', '皮革 名牌', '白銀 名牌', '黃金 名牌', '霓虹 名牌', '皇家 名牌'],
    md: ['星星 獎章', '腳印 獎章', '愛心 獎章', '閃電 獎章', '桂冠 獎章', '王者 獎章'], pw: ['墨藍 腳印', '莓紅 腳印', '青銅 腳印', '白銀 腳印', '黃金 腳印', '彩虹 腳印'],
    tp: ['蝴蝶結', '幸運 星', '彎彎 月亮', '勝利 桂冠', '天使 羽翼', '王者 皇冠'], ty: ['彈力 球', '大 骨頭', '毛線 球', '飛盤', '風箏', '小 火箭'] };
  var RAR = [1, 1, 2, 2, 3, 4], RN = ['', '★ 基本', '★★ 稀有', '★★★ 史詩', '★★★★ 傳說'];
  var IT = [], ITM = {}; CATS.forEach(function (c) { for (var i = 0; i < 6; i++) { var o = { id: c[0] + (i + 1), c: c[0], i: i, nm: NAMES[c[0]][i], r: RAR[i] }; IT.push(o); ITM[o.id] = o; } });
  var MDC = [['#E53935', '#FFD54A', '#B07A00'], ['#1E88E5', '#E8EEF3', '#7E8B99'], ['#D81B60', '#FFC1D6', '#B24C7E'], ['#5E35B1', '#FFE27A', '#B07A00'], ['#2E7D32', '#FFD54A', '#8A5E00'], ['#6A1B9A', '#FFE27A', '#8A5E00']];
  var MDS = ['<path d="M20 22l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
    '<circle cx="20" cy="33" r="3.6"/><circle cx="14.6" cy="28.4" r="1.9"/><circle cx="18.2" cy="25.6" r="1.9"/><circle cx="21.8" cy="25.6" r="1.9"/><circle cx="25.4" cy="28.4" r="1.9"/>',
    '<path d="M20 37c-7-4.6-8.6-8-8.6-10.6a4.3 4.3 0 0 1 8.6-1 4.3 4.3 0 0 1 8.6 1c0 2.600-1.600 6-8.600 10.600z"/>',
    '<path d="M22.500 21.500l-7.500 10h4.600l-2 7 7.600-10h-4.600z"/>',
    '<path d="M20 24l1.800 3.700 4.100.600-3 2.900.700 4.100-3.600-1.900-3.600 1.900.700-4.100-3-2.900 4.100-.600z"/><path d="M11.500 26c-2 4 0 9 5 11M28.500 26c2 4 0 9-5 11" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/>',
    '<path d="M12.500 35.500l-1.500-9 5 3.600 4-6.600 4 6.600 5-3.600-1.500 9z"/>'];
  function svgMd(i) { var c = MDC[i]; return '<svg viewBox="0 0 40 46"><path d="M10 0h8l4 16h-8z" fill="' + c[0] + '"/><path d="M30 0h-8l-4 16h8z" fill="' + c[0] + '" opacity=".78"/><circle cx="20" cy="30" r="14" fill="' + c[2] + '"/><circle cx="20" cy="30" r="11.600" fill="' + c[1] + '"/><g fill="' + c[2] + '" color="' + c[2] + '">' + MDS[i] + '</g></svg>'; }
  var PWC = ['#26418F', '#C2185B', '#A0622D', '#C9D3DC', '#FFD54A', 'url(#pr28rb)'];
  function svgPw(i) { return '<svg viewBox="0 0 40 40">' + (i === 5 ? '<defs><linearGradient id="pr28rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6B6B"/><stop offset=".35" stop-color="#FFD54A"/><stop offset=".65" stop-color="#5BD86A"/><stop offset="1" stop-color="#5AA9FF"/></linearGradient></defs>' : '') + '<circle cx="20" cy="20" r="19" fill="#fff" opacity=".92"/><circle cx="20" cy="20" r="17.500" fill="none" stroke="' + PWC[i] + '" stroke-width="1.800" stroke-dasharray="' + (i > 2 ? '0' : '3 2') + '"/><g fill="' + PWC[i] + '"><ellipse cx="20" cy="25.500" rx="7" ry="5.800"/><ellipse cx="10.800" cy="18" rx="2.900" ry="3.800"/><ellipse cx="16.600" cy="12.400" rx="2.900" ry="3.900"/><ellipse cx="23.400" cy="12.400" rx="2.900" ry="3.900"/><ellipse cx="29.200" cy="18" rx="2.900" ry="3.800"/></g></svg>'; }
  var TPS = ['<path d="M30 20L8 8v24z" fill="#FF6FA5"/><path d="M30 20l22-12v24z" fill="#FF6FA5"/><path d="M30 20L8 8v8z" fill="#FF9CC2"/><path d="M30 20l22-12v8z" fill="#FF9CC2"/><circle cx="30" cy="20" r="6" fill="#E0437F"/>',
    '<path d="M30 3l5 10.400 11.400 1.600-8.200 8 1.900 11.300L30 29l-10.100 5.300 1.900-11.300-8.200-8L25 13.400z" fill="#FFD54A" stroke="#B07A00" stroke-width="1.500"/>',
    '<path d="M36 4a15 15 0 1 0 0 30 12 12 0 1 1 0-30z" fill="#FFE9A8" stroke="#B89B3A" stroke-width="1.500"/><circle cx="46" cy="10" r="2" fill="#fff"/><circle cx="50" cy="22" r="1.400" fill="#fff"/>',
    '<path d="M30 34C14 32 8 20 10 6M30 34c16-2 22-14 20-28" fill="none" stroke="#3FA34D" stroke-width="2.500" stroke-linecap="round"/><g fill="#5BD86A"><ellipse cx="11" cy="12" rx="5" ry="2.600" transform="rotate(-50 11 12)"/><ellipse cx="13" cy="21" rx="5" ry="2.600" transform="rotate(-25 13 21)"/><ellipse cx="19" cy="28" rx="5" ry="2.600" transform="rotate(5 19 28)"/><ellipse cx="49" cy="12" rx="5" ry="2.600" transform="rotate(50 49 12)"/><ellipse cx="47" cy="21" rx="5" ry="2.600" transform="rotate(25 47 21)"/><ellipse cx="41" cy="28" rx="5" ry="2.600" transform="rotate(-5 41 28)"/></g><circle cx="30" cy="33" r="2.600" fill="#FFD54A"/>',
    '<g fill="#fff" stroke="#9FC6FF" stroke-width="1.300"><path d="M28 30C14 30 4 22 2 8c8 3 12 4 16 4-3-2-5-5-5-8 6 6 12 9 15 14z"/><path d="M32 30c14 0 24-8 26-22-8 3-12 4-16 4 3-2 5-5 5-8-6 6-12 9-15 14z"/></g><circle cx="30" cy="27" r="3.400" fill="#FFD54A"/>',
    '<path d="M8 32L5 9l13 10L30 3l12 16 13-10-3 23z" fill="#FFD54A" stroke="#8A5E00" stroke-width="1.600"/><rect x="8" y="29" width="44" height="5" rx="2" fill="#E0A81C" stroke="#8A5E00" stroke-width="1.200"/><circle cx="30" cy="20" r="3" fill="#E53935"/><circle cx="17" cy="24" r="2.200" fill="#1E88E5"/><circle cx="43" cy="24" r="2.200" fill="#2BCB6C"/>'];
  function svgTp(i) { return '<svg viewBox="0 0 60 38">' + TPS[i] + '</svg>'; }
  var TYS = ['<circle cx="20" cy="20" r="16" fill="#FF7043"/><path d="M6 14c9 5 19 5 28 0M6 26c9-5 19-5 28 0" fill="none" stroke="#fff" stroke-width="2.600"/><circle cx="14" cy="12" r="3" fill="#fff" opacity=".5"/>',
    '<g fill="#FFF6E0" stroke="#B89B6A" stroke-width="1.500"><rect x="9" y="16" width="22" height="8" rx="3" transform="rotate(-35 20 20)"/><circle cx="9" cy="24" r="4.600"/><circle cx="12.500" cy="29.500" r="4.600"/><circle cx="27.500" cy="10.500" r="4.600"/><circle cx="31" cy="16" r="4.600"/></g>',
    '<circle cx="19" cy="19" r="15" fill="#7C6CFF"/><path d="M6 15c8-6 20-6 27 2M5 22c9-5 21-3 28 4M10 30c6-7 14-22 12-25M17 33c5-8 9-18 12-25" fill="none" stroke="#C9C2FF" stroke-width="1.800"/><path d="M30 30c4 2 4 6 8 6" fill="none" stroke="#7C6CFF" stroke-width="2.400" stroke-linecap="round"/>',
    '<ellipse cx="20" cy="22" rx="18" ry="9" fill="#00ACC1"/><ellipse cx="20" cy="19.500" rx="18" ry="9" fill="#26C6DA"/><ellipse cx="20" cy="19.500" rx="10" ry="4.600" fill="none" stroke="#fff" stroke-width="1.800"/>',
    '<path d="M22 2l12 14-12 16-12-16z" fill="#FF5E7E"/><path d="M22 2v30M10 16h24" stroke="#fff" stroke-width="1.500"/><path d="M22 32c-4 3 4 4-1 7" fill="none" stroke="#FFD54A" stroke-width="2" stroke-linecap="round"/>',
    '<path d="M20 2c7 6 9 15 7 24H13C11 17 13 8 20 2z" fill="#F4F7FA" stroke="#7E8B99" stroke-width="1.400"/><circle cx="20" cy="14" r="4" fill="#5AA9FF" stroke="#26418F" stroke-width="1.400"/><path d="M13 20l-6 8h6zM27 20l6 8h-6z" fill="#E53935"/><path d="M16 27h8l-4 11z" fill="#FFB300"/><path d="M18 27h4l-2 6z" fill="#FFF59D"/>'];
  function svgTy(i) { return '<svg viewBox="0 0 40 40">' + TYS[i] + '</svg>'; }
  function thumb(o) { var n = o.i + 1; if (o.c === 'fr') return '<span class="pr28fr sq fr' + n + '"></span>'; if (o.c === 'au') return '<span class="cir pr28au au' + n + '" style="font-size:10px"></span>';
    if (o.c === 'bg') return '<span class="pr28bg bgs bg' + n + '"></span>'; if (o.c === 'tg') return '<span class="pr28tg tgs tg' + n + '">Abc</span>'; return o.c === 'md' ? svgMd(o.i) : o.c === 'pw' ? svgPw(o.i) : o.c === 'tp' ? svgTp(o.i) : svgTy(o.i); }
  function itCard(o, b, tag) { var lv = b && b.it[o.id] || 0, on = b && b.w[o.c] === o.id; return '<' + (tag || 'button') + ' class="pr28it r' + o.r + (lv ? '' : ' no') + (on ? ' on' : '') + '" data-it="' + o.id + '"><span class="th">' + thumb(o) + '</span><span>' + (lv ? o.nm : '？？？') + '</span><span class="lv">' + (lv ? '★★★★★'.slice(0, lv) : RN[o.r].split(' ')[0]) + '</span>' + (on ? '<span class="wr">✔</span>' : '') + '</' + (tag || 'button') + '>'; }
  /* 寵物 卡：穿 在 身上 的 收集品 都 畫 上去 */
  function card(p, b, o) { o = o || {}; b = b || book(p); var w = Object.assign({}, b.w, o.w || {}), n = function (c) { return w[c] ? ITM[w[c]].i + 1 : 0; };
    return '<span class="pr28c' + (o.mini ? ' pr28mini' : '') + (o.cls ? ' ' + o.cls : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + '><span class="pr28bg' + (n('bg') ? ' bg' + n('bg') : '') + '"></span>' + (n('au') ? '<span class="pr28au au' + n('au') + '"></span>' : '') +
      '<span class="pr28fr' + (n('fr') ? ' fr' + n('fr') : '') + '"><img src="' + photo(p, b) + '" alt=""></span>' + (n('tp') ? '<span class="pr28tp">' + svgTp(n('tp') - 1) + '</span>' : '') + (n('pw') ? '<span class="pr28pw">' + svgPw(n('pw') - 1) + '</span>' : '') +
      (n('md') ? '<span class="pr28md">' + svgMd(n('md') - 1) + '</span>' : '') + (n('ty') ? '<span class="pr28ty">' + svgTy(n('ty') - 1) + '</span>' : '') + '<span class="pr28tg' + (n('tg') ? ' tg' + n('tg') : '') + '">' + he(p.nm) + '</span></span>'; }
  function give(p, tier) { var W = [[62, 30, 7, 1], [35, 45, 17, 3], [0, 45, 45, 10], [0, 0, 60, 40]][tier], x = Math.random() * 100, r = 1, acc = 0; for (var i = 0; i < 4; i++) { acc += W[i]; if (x < acc) { r = i + 1; break; } }
    var b = book(p), L = IT.filter(function (o) { return o.r === r; }), N = L.filter(function (o) { return !b.it[o.id]; }), U = L.filter(function (o) { return b.it[o.id] < 5; }); if (N.length && (Math.random() < .7 || !U.length)) L = N; else if (U.length) L = U;
    var o = L[Math.floor(Math.random() * L.length)], lv0 = b.it[o.id] || 0; b.it[o.id] = Math.min(5, lv0 + 1); if (!lv0 || !b.w[o.c] || ITM[b.w[o.c]].r <= o.r) b.w[o.c] = o.id; lw(bkKey(p), b); return { o: o, nw: !lv0, lv: b.it[o.id], max: lv0 >= 5 }; }

  /* ════ 這 一場 的 資料 放 在 G.pr（跟著 引擎 的「做 一半 存」一起 存）════ */
  var SNK = D.SN;
  function ens() { if (!G || !G.Q) return null; if (G.pr && G.pr.n === G.Q.length) return G.pr; var n = G.Q.length, sg = [], i, runs = [], seen = {}, okc = true;
    for (i = 0; i < n; i++) { var s = D.SK[G.Q[i][0]] || 'x'; if (runs.length && runs[runs.length - 1][2] === s) runs[runs.length - 1][1] = i; else { if (seen[s]) okc = false; seen[s] = 1; runs.push([i, i, s]); } }
    if (okc && n >= 20 && runs.length <= 8) sg = runs.map(function (r) { return [r[0], r[1], SNK[r[2]] ? SNK[r[2]][0] : '⭐', SNK[r[2]] ? SNK[r[2]][1] : '']; });
    else { var per = n <= 12 ? 2 : Math.ceil(n / 7); for (i = 0; i < n; i += per) sg.push([i, Math.min(n - 1, i + per - 1), '', '第 ' + (sg.length + 1) + ' 關']); if (sg.length > 1 && sg[sg.length - 1][0] === sg[sg.length - 1][1] && n > 1) { sg.pop(); sg[sg.length - 1][1] = n - 1; } }
    G.pr = { n: n, sg: sg, tm: [], el: 0, best: 0, fx: 0, ch: {}, got: [], pq: [], q0: 0 }; return G.pr; }
  function stg(k) { var P = ens(), S = P.sg; for (var i = 0; i < S.length; i++) if (k >= S[i][0] && k <= S[i][1]) return i; return S.length - 1; }
  /* 第一百五十次：兩人輪流 ＝ 沒有守關 ✖2（每一關最後一題常常落在同一個人）；〔上一次的自己〕＝ 這兩個人一起的紀錄；寶箱的收集品兩個人的收集冊都有 */
  function two() { return !!(G && G.two && G.two.length === 2); }
  function gid() { return two() ? G.two.join('+') : (sid() || '_'); }
  function giveMate(p, id) { if (!two()) return; var k = 'pr28bk:' + G.two[1] + ':' + p.k, b = ls(k); if (!b || !b.it) b = { it: {}, w: {}, ph: 0, n: 0 }; b.w = b.w || {}; var o = ITM[id], lv = b.it[id] || 0; b.it[id] = Math.min(5, lv + 1); if (!lv || !b.w[o.c] || ITM[b.w[o.c]].r <= o.r) b.w[o.c] = id; lw(k, b); }
  function guard(k) { if (two()) return false; var P = ens(), s = P.sg[stg(k)]; return !!s && k === s[1] && s[1] > s[0]; }
  function ghost() { var g = ls('pr28gh:' + gid() + ':' + (G.Q ? G.Q.length : 0)); return g && g.tm && g.tm.length ? g : null; }
  function elapsed() { var P = G.pr; if (!P) return 0; var live = P.q0 && !G.lock && Q$('#game.on') && !document.querySelector('.pr28ov') ? (Date.now() - P.q0) / 1000 : 0; return P.el + Math.min(live, 120); }

  /* ════ 上面 那 一條：寵物＋🔥 連對＋關卡 地圖＋🏁 賽跑 ════ */
  var HUD = null, RUN = '<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="12" fill="#FFD54A" stroke="#8A5E00" stroke-width="2"/><g fill="#8A5E00"><ellipse cx="13" cy="16" rx="4.600" ry="3.800"/><ellipse cx="7.400" cy="11.400" rx="1.900" ry="2.500"/><ellipse cx="11" cy="7.800" rx="1.900" ry="2.500"/><ellipse cx="15" cy="7.800" rx="1.900" ry="2.500"/><ellipse cx="18.600" cy="11.400" rx="1.900" ry="2.500"/></g></svg>',
    GHO = '<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="12" fill="#56689E" stroke="#C9D6F0" stroke-width="2" stroke-dasharray="3 2"/><circle cx="13" cy="10" r="3.800" fill="#C9D6F0"/><path d="M5.500 21c1-5 4-7 7.500-7s6.500 2 7.500 7z" fill="#C9D6F0"/></svg>',
    BOX = '<svg viewBox="0 0 24 22"><rect x="2" y="9" width="20" height="12" rx="2" fill="#C98A2B" stroke="#6E4410" stroke-width="1.500"/><path d="M2 10c0-5 4-8 10-8s10 3 10 8z" fill="#E0A84A" stroke="#6E4410" stroke-width="1.500"/><rect x="10" y="8" width="4" height="6" rx="1" fill="#FFD54A" stroke="#6E4410"/></svg>';
  function hudMake() { if (HUD) return; var g = Q$('#game'), t = Q$('#trail'); if (!g || !t) return; HUD = document.createElement('div'); HUD.id = 'pr28hud';
    HUD.innerHTML = '<div class="pr28h1"><div class="pr28me"><span class="pr28bb" id="pr28bb"></span><span id="pr28av"></span><div class="pr28nm"><b id="pr28nm"></b><div class="pr28en"><i id="pr28en"></i></div><span class="pr28enl" id="pr28enl"></span></div></div><div class="pr28map" id="pr28map"></div></div>' +
      '<div class="pr28h2"><span class="pr28gd" id="pr28gd" hidden>👑 守關 題：答對 ⭐ ✖2</span><div class="pr28race"><span class="fin"></span><i id="pr28rg">' + GHO + '</i><i id="pr28rm">' + RUN + '</i><small id="pr28rl"></small></div></div>';
    t.parentNode.insertBefore(HUD, t.nextSibling); setInterval(race, 1000); }
  var AVK = '';
  function hud() { var p = pet(); if (!p || !G || !G.Q) return; hudMake(); if (!HUD) return; var P = ens(), b = book(p), key = p.k + '|' + p.nm + '|' + JSON.stringify(b.w) + '|' + b.ph;
    if (key !== AVK) { AVK = key; Q$('#pr28av').innerHTML = card(p, b, { mini: 1, id: 'pr28avc' }); Q$('#pr28nm').textContent = p.nm; }
    var k = Math.max(0, Math.min(G.k, G.Q.length - 1)), si = stg(k), st = G.st || 0;
    Q$('#pr28map').innerHTML = P.sg.map(function (s, i) { var all = true, any = false; for (var j = s[0]; j <= s[1]; j++) { if (G.res[j] !== 1) all = false; if (G.res[j] != null) any = true; }
      var done = i < si || (i === si && G.res[s[1]] != null); return '<b class="' + (i === si && !done ? 'now' + (guard(k) ? ' gd' : '') : done ? (all ? 'ok' : 'dn') : '') + '">' + (s[2] ? s[2] + '<small>' + s[3] + '</small>' : s[3]) + (P.ch[i] ? '<u>' + BOX + '</u>' : '') + '</b>'; }).join('');
    Q$('#pr28en').style.width = (st % 3) / 3 * 100 + '%'; Q$('#pr28enl').textContent = st >= 3 ? '🔥 連對 ' + st + ' 題 ⭐✖2' : '🔥 連對 ' + st + '／3';
    Q$('#pr28gd').hidden = !(guard(k) && G.res[k] == null); race(); }
  function race() { if (!HUD || !G || !G.Q || !G.pr) return; var n = G.Q.length, done = 0; for (var i = 0; i < n; i++) if (G.res[i] != null) done++; Q$('#pr28rm').style.left = (3 + done / n * 92) + '%';
    var g = ghost(), rg = Q$('#pr28rg'), rl = Q$('#pr28rl'); if (!g) { rg.style.display = 'none'; rl.textContent = '🌱 第一次：今天 的 你 ＝ 下次 的 對手'; return; }
    var el = elapsed(), gi = 0; for (var j = 0; j < g.tm.length; j++) if (g.tm[j] <= el) gi = j + 1; rg.style.display = ''; rg.style.left = (3 + Math.min(n, gi) / n * 92) + '%'; rl.textContent = done > gi ? '🏁 你 領先 上一次 的 自己！' : done === gi ? '🏁 跟 上一次 的 自己 一樣 快' : '🏁 加油，追 上一次 的 自己'; }
  var BT = 0; function bubble(el, t, ms) { if (!el) return; el.textContent = t; el.classList.add('on'); clearTimeout(BT); BT = setTimeout(function () { el.classList.remove('on'); }, ms || 1800); }
  function act(c, a, ms) { if (!c) return; c.classList.add('a-' + a); setTimeout(function () { c.classList.remove('a-' + a); }, ms || 1300); }

  /* ════ 🎬 答對 ➜ 寵物 做 句子 裡 的 事（句子 說 什麼，寵物 就 做 什麼）════ */
  var MOVE = { jump: 'jump hop kick catch throw fetch play', run: 'run walk ride skate', swim: 'swim surf ski', fly: 'fly climb', dance: 'dance wave clap shake do', roll: 'roll spin', dig: 'dig hide sit bow', talk: 'sing talk bark roar speak count' }, MV = {};
  Object.keys(MOVE).forEach(function (m) { MOVE[m].split(' ').forEach(function (w) { MV[w] = m; }); });
  function flyTo(c, em) { if (!c || !em) return; var r = c.getBoundingClientRect(), e = document.createElement('div'); e.className = 'pr28fly'; e.textContent = em; e.style.left = Math.min(innerWidth - 70, r.right + 180) + 'px'; e.style.top = (r.top + r.height + 40) + 'px'; document.body.appendChild(e);
    setTimeout(function () { e.style.left = (r.left + r.width / 2 - 27) + 'px'; e.style.top = (r.top + r.height / 2 - 27) + 'px'; e.style.transform = 'scale(.35)'; }, 30); setTimeout(function () { e.remove(); }, 820); }
  function react(c, bb, q) { var s = '', m; try { s = String(q.ft[q.ft.length - 1].en || q.fe || '').replace(/’/g, "'"); } catch (e) {} var kind = 'ok';
    if ((m = / likes? (.+?)\.$/.exec(s))) { kind = 'like'; flyTo(c, D.LK[m[1]] || '❤️'); act(c, 'talk'); bubble(bb, '❤️ I like ' + m[1] + '!'); }
    else if ((m = / can (.+?)\.$/.exec(s))) { kind = 'can'; act(c, MV[m[1].split(' ')[0]] || 'nod'); bubble(bb, (D.CN[m[1]] || '💪') + ' I can ' + m[1] + '!'); }
    else if ((m = /name is (.+?)\.$/.exec(s))) { kind = 'name'; act(c, 'nod'); bubble(bb, '👋 Hi, ' + m[1] + '!'); }
    else if ((m = /^I have an? (.+?)\.$/.exec(s)) && D.P[m[1]]) { kind = 'have'; flyTo(c, D.P[m[1]][1]); act(c, 'jump'); bubble(bb, '🐾 A ' + m[1] + '!'); }
    else if ((m = /(?:'s| is) ([a-z ]+)\.$/.exec(s)) && D.COL[m[1]]) { kind = 'col'; c.style.setProperty('--pr28gc', D.COL[m[1]] === '#222' ? '#9AA7B5' : D.COL[m[1]]); act(c, 'glow'); bubble(bb, '🎨 ' + m[1].charAt(0).toUpperCase() + m[1].slice(1) + '!'); }
    else { act(c, 'jump'); bubble(bb, '⭐ Great!'); } return kind; }

  /* ════ 蓋板 ════ */
  var GEN = 0, LOG = [];
  function ov(cls) { var o = document.createElement('div'); o.className = 'pr28ov ' + (cls || ''); document.body.appendChild(o); return o; }
  function closeAll() { GEN++; [].forEach.call(document.querySelectorAll('.pr28ov'), function (o) { if (o._stop) try { o._stop(); } catch (e) {} o.remove(); }); BUSY = false; }
  /* 選 寵物（沒有 寫過 短文 的 人）*/
  function pickPet(cb) { LOG.push('pick'); var o = ov(), sel = null, nm = '', h = -1, ks = Object.keys(D.P);
    function p1() { o.innerHTML = '<h2>🐾 選 一隻 寵物 陪 你 闖關</h2><div class="sub">寫 過 短文 的 人：會 換成 你 短文 裡 的 那 一隻</div><div class="pr28pets">' + ks.map(function (k) { return '<button data-k="' + k + '"><img loading="lazy" src="ph/' + D.P[k][2][0][0] + '" alt=""><b>' + k + '</b><i>' + D.P[k][0] + '</i></button>'; }).join('') + '</div>';
      o.scrollTop = 0; [].forEach.call(o.querySelectorAll('.pr28pets button'), function (b) { b.onclick = function () { sel = b.getAttribute('data-k'); p2(); }; }); }
    function p2() { o.innerHTML = '<h2>🏷 幫 牠 取 名字</h2>' + card({ k: sel, nm: nm || '？', he: 1 }, { it: {}, w: {}, ph: 0 }, { cls: 'hero' }) + '<div class="pr28chips" id="pr28n">' + D.NM.map(function (x) { return '<button data-n="' + x + '"' + (x === nm ? ' class="on"' : '') + '>' + x + '</button>'; }).join('') + '</div>' +
        '<div class="pr28chips" id="pr28h"><button data-h="1"' + (h === 1 ? ' class="on"' : '') + '>👦 He（男生）</button><button data-h="0"' + (h === 0 ? ' class="on"' : '') + '>👧 She（女生）</button></div><div class="pr28chips"><button class="pr28big b2" id="pr28bk1">⬅ 換 一隻</button><button class="pr28big" id="pr28ok"' + (nm && h >= 0 ? '' : ' disabled') + '>🚀 開始 闖關</button></div>';
      o.scrollTop = 0; [].forEach.call(o.querySelectorAll('#pr28n button'), function (b) { b.onclick = function () { nm = b.getAttribute('data-n'); p2(); }; }); [].forEach.call(o.querySelectorAll('#pr28h button'), function (b) { b.onclick = function () { h = +b.getAttribute('data-h'); p2(); }; });
      Q$('#pr28bk1').onclick = p1; Q$('#pr28ok').onclick = function () { lw('pr28pet:' + (sid() || '_'), { k: sel, nm: nm, he: h }); lw('pr28how', 1); o.remove(); AVK = ''; cb(); }; }
    p1(); }
  function intro(cb) { LOG.push('intro'); var p = pet(), o = ov('mid'), g = GEN, fin = function () { if (!o.parentNode) return; lw('pr28how', 1); o.remove(); if (g === GEN) cb(); };
    o.innerHTML = '<h2>🐾 ' + he(p.nm) + ' 陪 你 闖關！</h2>' + card(p, null, { cls: 'hero' }) + '<div class="pr28feat"><div><b>🎬 答對</b>' + he(p.nm) + ' 做 句子 裡 的 事</div><div><b>🔥 連對 3 題</b>' + he(p.nm) + ' 放 大招</div>' + (two() ? '<div><b>👥 一人 一題</b>各算 各的 分數</div>' : '<div><b>👑 守關 題</b>每 一關 最後 一題 ⭐ ✖2</div>') + '<div><b>🎁 一關 全對</b>開 寶箱 拿 收集品' + (two() ? '（兩個 人 都 有）' : '') + '</div></div><button class="pr28big" id="pr28go">🚀 開始 闖關</button>';
    Q$('#pr28go').onclick = fin; if (FAST()) setTimeout(fin, 30); }
  function gate(cb) { var p = pet(); if (!p) { if (FAST() && !window.__PR28PICK) { var k0 = D.P.dog ? 'dog' : Object.keys(D.P)[0]; TMPPET = { k: k0, nm: 'Lucky', he: 1 }; cb(); return; } pickPet(cb); return; }
    if (!ls('pr28how') && G.k === -1 && !(FAST() && !window.__PR28PICK)) { intro(cb); return; } cb(); }
  /* 🔥 連對 3 題：大招（最多 約 2 秒，點 一下 跳過）*/
  function fxShow(cb) { var p = pet(); LOG.push('fx'); if (!p || typeof FX3 === 'undefined') { cb(); return; } var P = ens(), k = (P.fx * 5 + 1) % FX3.LIST.length, o = ov('mid'), g = GEN, done = false, stop = null; P.fx++;
    o.innerHTML = '<h2>🔥 連對 ' + (G.st || 3) + ' 題！' + he(p.nm) + ' 的 ' + FX3.LIST[k][1] + '</h2><div id="pr28fxh"></div><div class="pr28skip">👆 點 一下 跳過</div>';
    try { stop = FX3.play(Q$('#pr28fxh'), { pet: D.P[p.k][1], img: photo(p), name: p.nm, col: '#FFD54A', k: k, seed: P.fx * 7 + G.sc }); } catch (e) {} o._stop = stop;
    var fin = function () { if (done) return; done = true; if (stop) try { stop(); } catch (e) {} o.remove(); if (g === GEN) cb(); }; o.onclick = fin; setTimeout(fin, FAST() ? 40 : 2000); }
  /* 🎁 寶箱：點 3 下 打開（6 秒 沒 點 會 自己 開）；只 給 好事 */
  var CHC = [['#C98A2B', '#E0A84A', '#6E4410', '木 寶箱'], ['#B9C4CF', '#E8EEF3', '#56606C', '白銀 寶箱'], ['#E0A81C', '#FFE27A', '#8A5E00', '黃金 寶箱'], ['#8E24AA', '#FFD54A', '#3A0E6E', '傳說 寶箱']];
  function chestSvg(t, open) { var c = CHC[t]; return '<svg viewBox="0 0 120 100"><rect x="10" y="46" width="100" height="48" rx="8" fill="' + c[0] + '" stroke="' + c[2] + '" stroke-width="4"/>' + (open ? '<path d="M14 40C10 14 34 2 60 2s50 12 46 38z" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="4" transform="rotate(-16 16 44)"/><path d="M22 46h76l-8-16H30z" fill="#FFF6C8"/>' : '<path d="M10 48C10 20 32 8 60 8s50 12 50 40z" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="4"/>') +
      '<rect x="24" y="46" width="8" height="48" fill="' + c[2] + '" opacity=".55"/><rect x="88" y="46" width="8" height="48" fill="' + c[2] + '" opacity=".55"/><rect x="50" y="40" width="20" height="24" rx="5" fill="#FFD54A" stroke="' + c[2] + '" stroke-width="3"/><circle cx="60" cy="50" r="3.600" fill="' + c[2] + '"/></svg>'; }
  function chestShow(d, cb) { var p = pet(); LOG.push('ch' + d[1]); if (!p) { cb(); return; } var tier = d[1], o = ov('mid'), g = GEN, n = 0, opened = false, done = false, at = 0;
    o.innerHTML = '<h2>' + he(d[2]) + '</h2><div class="sub">' + CHC[tier][3] + '：點 3 下 打開</div><button class="pr28chest t0" id="pr28ch">' + chestSvg(tier, 0) + '</button><div class="pr28taps"><i></i><i></i><i></i></div>';
    var fin = function () { if (done) return; done = true; clearTimeout(at); o.remove(); AVK = ''; if (g === GEN) cb(); };
    var open = function () { if (opened) return; opened = true; clearTimeout(at); var r = give(p, tier), P = ens(); giveMate(p, r.o.id); P.got.push(r.o.id); try { lss(RUNK, G); } catch (e) {} var w = {}; w[r.o.c] = r.o.id;
      o.innerHTML = '<h2>🎉 ' + he(p.nm) + ' 得到 了！</h2><div class="pr28gift">' + card(p, null, { w: w }) + '<div class="inf"><span class="pr28rar r' + r.o.r + '">' + RN[r.o.r] + '</span><b>' + r.o.nm + '</b><span class="pr28new">' + (r.nw ? '🆕 新 的 收集品！' : r.max ? '⭐ 已經 滿 5 星！' : '⬆ 重複 ➜ 升到 ' + '★★★★★'.slice(0, r.lv)) + '</span></div></div><button class="pr28big" id="pr28chn">▶ 繼續</button>';
      Q$('#pr28chn').onclick = fin; at = setTimeout(fin, FAST() ? 40 : 6000); };
    Q$('#pr28ch').onclick = function () { if (opened) return; n++; var b = Q$('#pr28ch'), ts = o.querySelectorAll('.pr28taps i'); if (ts[n - 1]) ts[n - 1].classList.add('on'); b.className = 'pr28chest t' + Math.min(2, n); b.style.transform = 'scale(' + (1 + n * .1) + ')'; if (n >= 3) open(); };
    at = setTimeout(open, FAST() ? 40 : 6000); }
  /* 📖 收集冊 */
  function album() { var p = pet(); if (!p) return; var o = ov();
    function draw() { var b = book(p), own = IT.filter(function (x) { return b.it[x.id]; }).length, c = D.P[p.k][2][(b.ph || 0) % D.P[p.k][2].length];
      o.innerHTML = '<h2>📖 ' + he(p.nm) + ' 的 收集冊</h2><div class="pr28alb"><div class="lft">' + card(p, b) + '<span class="pr28cnt" id="pr28cnt">收集 ' + own + '／' + IT.length + '</span>' + (D.P[p.k][2].length > 1 ? '<button class="pr28big b2" id="pr28ph" style="min-height:60px;font-size:21px;padding:6px 18px">📸 換 一張 照片</button>' : '') + '<button class="pr28big" id="pr28alx">✖ 關閉</button><span class="pr28cred">照片：' + he(c[1]) + '（' + he(c[2]) + '）</span></div><div>' +
        '<div class="sub" style="text-align:left;margin-bottom:6px">👆 點 一下 ＝ 戴上／拿下。重複 拿到 ＝ 升星 ★。一關 全對 才 有 寶箱。</div>' + CATS.map(function (ct) { return '<div class="pr28cat"><h3>' + ct[1] + '</h3><div class="pr28its">' + IT.filter(function (x) { return x.c === ct[0]; }).map(function (x) { return itCard(x, b); }).join('') + '</div></div>'; }).join('') + '</div></div>';
      Q$('#pr28alx').onclick = function () { o.remove(); AVK = ''; hud(); endDraw(); }; var ph = Q$('#pr28ph'); if (ph) ph.onclick = function () { var st = o.scrollTop; b.ph = ((b.ph || 0) + 1) % D.P[p.k][2].length; lw(bkKey(p), b); draw(); o.scrollTop = st; };
      [].forEach.call(o.querySelectorAll('.pr28it:not(.no)'), function (e) { e.onclick = function () { var st = o.scrollTop, x = ITM[e.getAttribute('data-it')]; if (b.w[x.c] === x.id) delete b.w[x.c]; else b.w[x.c] = x.id; lw(bkKey(p), b); draw(); o.scrollTop = st; }; }); }
    draw(); }

  /* ════ 包 住 引擎 的 六 個 函式 ════ */
  var _next = next, _answer = answer, _fb = fbShow, _end = end, _trail = trailDraw, _lmsg = typeof lMsg === 'function' ? lMsg : null, BUSY = false;
  function runQ(L, cb) { var g = GEN; (function one() { if (g !== GEN) return; if (!L.length) { cb(); return; } var d = L.shift(); if (d[0] === 'fx') fxShow(one); else chestShow(d, one); })(); }
  next = function () { if (!G || !G.Q) return _next(); if (BUSY) return; var P = ens(), L = (P.pq || []).slice(); P.pq = []; BUSY = true; var g = GEN;
    var go = function () { var run = function () { if (g !== GEN) return; BUSY = false; _next(); if (G.k < G.Q.length) { G.pr.q0 = Date.now(); hud(); } }; if (g !== GEN) return; if (window.PAIR150) PAIR150.flash(run); else run(); };
    runQ(L, function () { if (g !== GEN) return; if (!pet() || (G.k === -1 && !ls('pr28how'))) gate(go); else go(); }); };
  answer = function (i, bt) { if (!G || !G.Q || G.lock || !G.q) return _answer(i, bt); var P = ens(), k = G.k, ok = i === 0, sc0 = G.sc, gd = guard(k); _answer(i, bt);
    if (P.q0) P.el += Math.min(180, (Date.now() - P.q0) / 1000); P.q0 = 0; P.tm[k] = Math.round(P.el * 10) / 10; P.add = G.sc - sc0; P.gd = 0;
    if (ok && gd) { G.sc += P.add; P.gd = 1; P.add *= 2; } if (ok) { P.best = Math.max(P.best, G.st); if (G.st % 3 === 0) P.pq.push(['fx']); }
    var si = stg(k), s = P.sg[si]; if (k === s[1]) { var all = true; for (var j = s[0]; j <= s[1]; j++) if (G.res[j] !== 1) all = false; if (all && s[1] > s[0]) { P.ch[si] = 1; P.pq.push(['ch', G.st >= 5 ? 1 : 0, '🎁 ' + (s[2] ? s[2] + ' ' + s[3] : s[3]) + ' 全對！']); } }
    if (k === G.Q.length - 1 && G.Q.length >= 10) { var c = 0; G.res.forEach(function (x) { if (x === 1) c++; }); var pc = c / G.Q.length; if (pc >= .9) P.pq.push(['ch', pc >= 1 ? 3 : 2, pc >= 1 ? '👑 全部 答對！' : '🏆 答對 9 成 以上！']); }
    try { _trail(); if (typeof lPub === 'function') lPub(); lss(RUNK, G); } catch (e) {} hud(); if (!ok) { act(Q$('#pr28avc'), 'oops', 500); bubble(Q$('#pr28bb'), '💪 一起 看 答案', 1400); } };
  fbShow = function (ok, my) { _fb(ok, my); if (!ok || !G || !G.pr) return; var p = pet(), b = Q$('#fbi'), h = b && b.querySelector('.fbh'); if (!p || !h) return; var P = G.pr, t = document.createElement('div'); t.className = 'pr28top';
    t.innerHTML = '<span class="pr28rxw"><span class="pr28bb" id="pr28rb"></span>' + card(p, null, { mini: 1, id: 'pr28rc' }) + '</span><span class="pr28tx"></span>'; b.insertBefore(t, h); var tx = t.querySelector('.pr28tx'); tx.appendChild(h);
    var a = document.createElement('span'); a.className = 'pr28add'; a.id = 'pr28add'; a.innerHTML = '⭐ ＋' + (P.add || 0) + (P.gd ? '<em>👑 守關 ✖2</em>' : '') + (G.st >= 3 ? '<em style="background:#FF7A1A">🔥 連對 ' + G.st + '</em>' : ''); tx.appendChild(a);
    var q = G.q; setTimeout(function () { if (G.q === q && document.body.contains(t)) window.PR28.last = react(Q$('#pr28rc'), Q$('#pr28rb'), q); }, FAST() ? 0 : 250); };
  end = function () { var had = !!(G && G.Q) && !ens().done; _end(); try { endSave(had); endDraw(); } catch (e) {} };
  trailDraw = function () { _trail(); try { if (G && G.Q && pet()) hud(); } catch (e) {} };
  if (_lmsg) lMsg = function (t, x) { closeAll(); return _lmsg(t, x); };

  /* ════ 結束 頁：三 個 大 數字＋跟 上一次 的 自己 比＋這一次 拿到 的＋收集冊 ════ */
  function mmss(s) { s = Math.round(s); return Math.floor(s / 60) + ' 分 ' + (s % 60) + ' 秒'; }
  function endSave(had) { if (!G || !G.Q) return; var P = ens(); if (P.done || !had) return; P.done = 1; var n = G.Q.length, full = P.tm.filter(function (x) { return x != null; }).length === n; P.pv = ghost();
    if (full) lw('pr28gh:' + gid() + ':' + n, { tm: P.tm, ok: G.ok, sc: G.sc, d: Date.now() }); var p = pet(); if (p) { var b = book(p); b.n = (b.n || 0) + 1; lw(bkKey(p), b); } }
  function endDraw() { var e = Q$('#end'), r = Q$('#res'), p = pet(); if (!e || !r || !p || !G || !G.pr || !e.classList.contains('on')) return; var P = G.pr, n = G.Q.length, x = Q$('#pr28end'); if (!x) { x = document.createElement('div'); x.id = 'pr28end'; var af = Q$('#two150') || r; af.parentNode.insertBefore(x, af.nextSibling); }
    var b = book(p), own = IT.filter(function (o) { return b.it[o.id]; }).length, me = P.tm.length ? P.tm[P.tm.length - 1] : 0, g = P.pv, cmp;
    if (g && me) { var gt = g.tm[g.tm.length - 1], d = Math.round(gt - me); cmp = '🏁 上一次 ' + mmss(gt) + ' ➜ 這一次 <b>' + mmss(me) + '</b>' + (d > 2 ? '　🚀 快 了 ' + d + ' 秒！' : d >= -2 ? '　🛡 一樣 穩！' : '　🌱 慢慢 做、答對 最 重要'); }
    else cmp = '🌱 這 是 第一次 的 紀錄；下一次 跟 今天 的 自己 賽跑';
    x.innerHTML = '<div class="pr28er">' + card(p, b) + (two() ? '' : '<div class="pr28nums"><div><b id="pr28n1">' + (Math.round(G.ok * 10) / 10) + '</b>答對（' + n + ' 題）</div><div><b id="pr28n2">' + (P.best || 0) + '</b>🔥 最高 連對</div><div><b id="pr28n3">' + G.sc + '</b>⭐ 積分</div></div>') + '</div><div class="pr28cmp" id="pr28cmp">' + cmp + '</div>' +
      (P.got.length ? '<div class="pr28loot">🎁 這一次 拿到：' + P.got.map(function (id) { return itCard(ITM[id], b, 'span'); }).join('') + '</div>' : '') + '<button class="pr28big b2" id="pr28alb">📖 ' + he(p.nm) + ' 的 收集冊（' + own + '／' + IT.length + '）</button><div class="pr28nt">⭐ 積分、寶箱、收集品 <b>不 算進 100 分</b>：老師 看 的 成績 只 看 答對 幾 題。</div>';
    Q$('#pr28alb').onclick = album; }

  window.PR28 = { on: 1, D: D, IT: IT, pet: pet, book: book, give: give, card: card, album: album, ens: ens, guard: guard, stg: stg, hud: hud, closeAll: closeAll, last: '', log: LOG };
})();
