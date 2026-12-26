/* world1/nm.js — 大招的英文名字（老師 2026-12-26 訊息 57、59、61）
   一個大招 ＝ 1～2 個英文字，每個字有自己的圖、中文、美式語音。
   🔒 老師 12/26 訊息 62：英文字在上面 ➜ 正下方是那個字在遊戲裡的圖（圖最大）➜ 圖的右邊是中文；發音正確、稍微慢（v_字、sm_／sf_代號 ＝ 慢的）
   W.nmDraw(畫布, 代號, x, y, 寬)、W.nmHTML(代號, 寬幾個 u) ＝ 立體大字（圖檔 nm/代號.webp，做法 world1/_name.py）
   W.nmShow(ui, 代號, {m 男聲}, 做完) ＝ 秒懂動畫：第一個字的圖（會動）、第二個字的圖（會動）、大招的名字掉下來
   W.nmAsk(ui, 代號, {m, lv}, 做完) ＝ 名字題：第 1 次 圖＋中文、第 2 次 只有中文、第 3 次以後 只聽或只看圖；全部排對才放得出大招
   W.nmLv(代號) ＝ 這一招排對過幾次（記在這一台平板；有點錯 ➜ 下一次還是同一種題目）
   🔒 中文是老師 12/26 改的：天 劍、黑 洞、水 馬、流 星、星 光、金 龍、冰 鳥、閃電 虎、火焰 獅、虎 爪、龍 力、火 球、星 火炮；其他 4 個（停止 時間、閃電、雷射 光束、超級 機器人）先照我的 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, el = W.el, esc = W.esc, AU = 'world1/nm/au/', TAU = Math.PI * 2;
  var N = W.NM = {
    sword: { t: [['SKY', '天', 'sky'], ['SWORD', '劍', 'sword']] }, clock: { t: [['STOP', '停止', 'stop'], ['TIME', '時間', 'time']], e: 1 }, hole: { t: [['BLACK', '黑', 'black'], ['HOLE', '洞', 'hole']] }, horse: { t: [['WATER', '水', 'water'], ['HORSES', '馬', 'horses']] }, comet: { t: [['SHOOTING', '流', 'shooting'], ['STARS', '星', 'stars']] }, beam: { t: [['STAR', '星', 'star'], ['BEAM', '光', 'beam']] },
    dragon: { t: [['GOLDEN', '金', 'golden'], ['DRAGON', '龍', 'dragon']] }, icebird: { t: [['ICE', '冰', 'ice'], ['BIRD', '鳥', 'bird']] }, ltiger: { t: [['LIGHTNING', '閃電', 'lightning'], ['TIGER', '虎', 'tiger']] }, flion: { t: [['FIRE', '火焰', 'fire'], ['LION', '獅', 'lion']] },
    claws: { t: [['TIGER', '虎', 'tiger'], ['CLAWS', '爪', 'claws']] }, dpower: { t: [['DRAGON', '龍', 'dragon'], ['POWER', '力', 'power']] }, light: { t: [['LIGHTNING', '閃電', 'lightning']] }, fireball: { t: [['FIRE', '火', 'fire'], ['BALL', '球', 'ball']], j: 1 },
    cannon: { t: [['STAR', '星', 'star'], ['CANNON', '火炮', 'cannon']] }, laser: { t: [['LASER', '雷射', 'laser'], ['BEAM', '光束', 'beam']] }, robot: { t: [['SUPER', '超級', 'super'], ['ROBOT', '機器人', 'robot']] }
  };
  /* 大字圖的位置表：[寬, 高, 大寫高, [每一個字 [中間 x, 底下 y, 半個寬]…]]（_name.py 算出來的）*/
  var G = W.NMG = /*G*/{"sword":[1226,756,210,[[381,344,301],[593,638,541]]],"clock":[939,725,210,[[455,303,386],[394,616,353]]],"hole":[1178,768,210,[[578,335,487],[440,653,378]]],"horse":[1423,768,210,[[715,332,529],[744,639,586]]],"comet":[1690,838,210,[[836,395,756],[540,724,488]]],"beam":[1005,739,210,[[481,313,391],[480,622,418]]],"dragon":[1738,901,210,[[814,462,587],[816,771,617]]],"icebird":[810,839,210,[[323,425,233],[390,729,328]]],"ltiger":[1731,780,210,[[851,330,782],[464,666,423]]],"flion":[1277,812,210,[[538,391,311],[531,700,332]]],"claws":[1209,835,210,[[499,368,423],[581,671,534]]],"dpower":[1431,813,210,[[707,372,617],[588,689,525]]],"light":[1724,568,210,[[844,424,782]]],"fireball":[1505,588,210,[[373,478,311],[1056,430,363]]],"cannon":[1412,853,210,[[467,436,391],[676,730,629]]],"laser":[1122,858,210,[[561,411,470],[480,725,418]]],"robot":[1153,769,210,[[563,337,472],[552,647,490]]]}/*G*/;
  var SLOPE = -4 * Math.PI / 180, IM = {};
  var F = '"PingFang TC","Microsoft JhengHei","Noto Sans TC","Heiti TC",sans-serif';
  function url(f) { return W.root + 'world1/nm/' + f + '.webp'; }
  W.nmImg = function (k, cb) { var q = IM[k]; if (!q) { q = IM[k] = { i: new Image(), c: [] }; q.i.onload = function () { q.ok = 1; q.c.splice(0).forEach(function (f) { f(q.i); }); }; q.i.onerror = function () { q.c.splice(0).forEach(function (f) { f(null); }); }; q.i.src = url(k); } if (cb) { if (q.ok) cb(q.i); else q.c.push(cb); } return q.ok ? q.i : null; };
  W.nmPre = function (k) { W.nmImg(k); N[k].t.forEach(function (w) { W.nmImg('w/' + w[2]); if (w[2] === 'time') W.nmImg('w/time2'); if (w[2] === 'hole') W.nmImg('w/star'); }); };
  W.nmEn = function (k) { var q = N[k]; return q.t.map(function (w) { return w[0]; }).join(q.j ? '' : ' ') + (q.e ? '!' : ''); };
  W.nmZh = function (k) { var q = N[k]; return q.t.map(function (w) { return w[1]; }).join(' ') + (q.e ? '！' : ''); };
  function zh(q, i) { return q.t[i][1] + (q.e && i === q.t.length - 1 ? '！' : ''); }
  W.nmSay = function (k, m, cb) { W.say(AU + (m ? 'm_' : 'f_') + k + '.mp3', cb || null, 1.6); };
  function word(w, cb, slow) { (cb && W.sayT || W.say)(AU + (slow ? 'v_' : 'w_') + w + '.mp3', cb || null, slow ? 2.2 : 1.1); }
  /* 中文放在字的正下方，跟字一樣往右上斜 */
  function lab(k, i) { var g = G[k], p = g[3][i]; return [p[0] + 6, p[1] + g[2] * .262, g[2] * .30]; }
  /* 畫在畫布上（擂台的主角特寫）*/
  W.nmDraw = function (x, k, X, Y, w) {
    var g = G[k], s = w / g[0], q = N[k], im = W.nmImg(k); if (im) x.drawImage(im, X, Y, w, g[1] * s); x.save(); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    q.t.forEach(function (o, i) { var p = lab(k, i), f = p[2] * s; x.save(); x.translate(X + p[0] * s, Y + p[1] * s); x.rotate(SLOPE); x.font = '900 ' + Math.round(f) + 'px ' + F; x.lineWidth = f * .30; x.strokeStyle = 'rgba(5,8,30,.92)'; x.strokeText(zh(q, i), 0, 0); x.fillStyle = '#ffffff'; x.fillText(zh(q, i), 0, 0); x.restore(); }); x.restore(); return g[1] * s;
  };
  /* 放在網頁上：寬 ＝ 幾個 u */
  W.nmHTML = function (k, w, c, nz) { css(); W.nmImg(k); var g = G[k], q = N[k], s = w / g[0], P = function (v) { return 'calc(' + (v * s).toFixed(3) + '*var(--u))'; }; return '<div class="nmL ' + (c || '') + '" style="width:' + P(g[0]) + ';height:' + P(g[1] + (lab(k, q.t.length - 1)[1] + g[2] * .17 > g[1] ? lab(k, q.t.length - 1)[1] + g[2] * .17 - g[1] : 0)) + '" aria-label="' + esc(W.nmEn(k)) + '"><img alt="" src="' + url(k) + '" style="width:' + P(g[0]) + ';height:' + P(g[1]) + '">' + (nz ? [] : q.t).map(function (o, i) { var p = lab(k, i); return '<b style="left:' + P(p[0]) + ';top:' + P(p[1]) + ';font-size:' + P(p[2]) + '">' + zh(q, i) + '</b>'; }).join('') + '</div>'; };
  /* 一個字的圖 ＝ 底色＋前面的東西（nm/w/字.webp，512×512 透明）*/
  var WP = { sword: ['#2b4fd0', '#070d34'], stop: ['#8fd0ff', '#2f7fd8'], time: ['#4a2a9c', '#0e0730'], black: ['#ffffff', '#cfd8ea'], golden: ['#4a48c8', '#100e3c'], water: ['#1a78d8', '#052458'], horses: ['#0f6f9c', '#04203c'], shooting: ['#2a1a68', '#080420'], stars: ['#3a35b0', '#0c0a3a'], star: ['#3a35b0', '#0c0a3a'], beam: ['#23389c', '#050826'], dragon: ['#8a3a06', '#240a04'], ice: ['#1f7fd0', '#062a5a'], bird: ['#14508c', '#041a3a'], lightning: ['#26308c', '#050a26'], tiger: ['#ffb03a', '#e0560c'], fire: ['#4a1206', '#12030a'], lion: ['#7a1c06', '#1e0404'], claws: ['#8a3ae0', '#1a0640'], power: ['#6a4a08', '#140c02'], ball: ['#bfe6ff', '#4a9ae6'], laser: ['#0c3a6a', '#020a1c'], robot: ['#ffd89a', '#f08a2a'], super: ['#fff2a6', '#ff8a1a'] };
  function wurl(w) { return url('w/' + w); }
  function pic(w) { var q = WP[w], im = '<img alt="" src="' + wurl(w) + '">'; return '<i class="nmP"' + (q ? ' style="background:radial-gradient(74% 74% at 50% 45%,' + q[0] + ',' + q[1] + ')"' : '') + '>' + im + (w === 'time' ? '<img alt="" class="x2" src="' + wurl('time2') + '">' : w === 'hole' ? '<img alt="" class="x2" style="opacity:0" src="' + wurl('star') + '">' : '') + '</i>'; }
  W.nmPic = pic;
  /* 圖怎麼動：s ＝ 這張圖出現幾秒；回傳 transform（% ＝ 圖的大小）。🔒 只動圖，字不動；閃電最多閃 2 次 */
  function sn(x) { return Math.sin(x); } function T3(x, y, r, a, b) { return 'translate(' + x.toFixed(2) + '%,' + y.toFixed(2) + '%) rotate(' + (r || 0).toFixed(2) + 'deg) scale(' + (a === undefined ? 1 : a).toFixed(3) + ',' + (b === undefined ? a === undefined ? 1 : a : b).toFixed(3) + ')'; }
  function fall(s, d) { var a = cl(s / d); if (a < 1) return 1 - a * a; s -= d; if (s < .30) return .16 * (1 - Math.pow((s - .15) / .15, 2)); s -= .30; return s < .18 ? .05 * (1 - Math.pow((s - .09) / .09, 2)) : 0; }
  var AN = {
    sky: function (s) { return T3(-7 + 2.2 * Math.min(6, s), 0, 0, 1.18); },
    sword: function (s) { var a = eo(cl(s / .34)), d = Math.max(0, s - .34); return T3(0, -130 * (1 - a), -34 * (1 - a) + 9 * Math.exp(-7 * d) * sn(34 * d), 1); },
    stop: function (s) { return T3(0, 0, 0, s < .26 ? .1 + 1.16 * eo(s / .26) : 1 + .26 * Math.max(0, 1 - (s - .26) / .16)); },
    time: function (s) { return T3(0, 0, 0, .4 + .6 * bk(cl(s / .3))); }, time2: function (s) { return T3(0, 0, 360 * io(cl(s / 1.7)), .4 + .6 * bk(cl(s / .3))); },
    black: function (s) { var a = bk(cl(s / .34)); return T3(0, 0, 0, a, a * (1 + .05 * cl((s - .3) / 1.2))); },
    hole: function (s) { return T3(0, 0, 0, 1); }, hole2: function (s) { var c = (s % 1.5) / 1.5, a = cl(c / .62); return [T3(0, -64 + 70 * a * a, 320 * c, .40 * (1 - .90 * cl((c - .34) / .28))), c < .62 ? 1 : 0]; },
    water: function (s) { return T3(0, 0, 0, 1 + .05 * Math.exp(-2 * s) * sn(9 * s), .1 + .9 * bk(cl(s / .36)) + .03 * sn(5 * s)); },
    horses: function (s) { return T3(-125 * (1 - eo(cl(s / .5))), 2.4 * sn(17 * s), 1.4 * sn(17 * s + 1), 1); },
    shooting: function (s) { var a = eo(cl(s / .42)); return T3(-130 * (1 - a) + .8 * sn(21 * s), 84 * (1 - a) + .8 * sn(26 * s), 0, 1); },
    stars: function (s) { return T3(0, 0, -140 * (1 - eo(cl(s / .4))) + 5 * sn(4 * s), .1 + .9 * bk(cl(s / .4))); },
    star: function (s) { var a = cl(s / .55), c = Math.cos(TAU * 1.5 * (1 - eo(a)) + (a < 1 ? 0 : .5 * sn(2.4 * (s - .55)))), k = .25 + .75 * bk(a); return T3(0, 0, 0, k * (Math.abs(c) < .06 ? .06 : c), k); },
    beam: function (s) { return T3(0, 0, 0, .05 + .95 * eo(cl(s / .28)) + .02 * sn(8 * s)); }, laser: function (s) { return T3(0, 0, 0, .03 + .97 * cl(s / .13), (.03 + .97 * cl(s / .13)) * (1 + .05 * sn(12 * s))); },
    golden: function (s) { return T3(0, -120 * fall(s, .36), 0, 1); }, ball: function (s) { s %= 2.2; return T3(0, -100 * fall(s, .36) * (s < .36 ? 1 : 2.6), 0, 1); }, robot: function (s) { return T3(0, 110 * (1 - eo(cl(s / .36))) + 3 * Math.exp(-6 * Math.max(0, s - .36)) * sn(30 * s), 0, 1); },
    dragon: function (s) { var a = eo(cl(s / .55)); return T3(-130 * (1 - a), 16 * (1 - a) * sn(9 * s) + 2.4 * sn(3.2 * s), 2 * sn(2.6 * s), 1.02); },
    ice: function (s) { return T3(0, 0, -100 * (1 - eo(cl(s / .46))) + 2 * s, .05 + .95 * bk(cl(s / .46))); },
    bird: function (s) { return T3(0, 118 * (1 - eo(cl(s / .5))) + 2.4 * sn(6 * s), 0, 1 - .15 * Math.abs(sn(6 * s)) * Math.max(.3, 1 - s / 2.4), 1); },
    lightning: function (s) { return [T3(0, 0, 0, 1 + .3 * (1 - eo(cl(s / .4)))), s < .09 ? 1 : s < .20 ? .15 : 1]; },
    tiger: function (s) { return T3(0, 26 * (1 - eo(cl(s / .34))), 0, .25 + .75 * bk(cl(s / .34)) + .02 * sn(3 * s)); },
    fire: function (s) { return T3(0, 0, 0, 1 + .02 * sn(13 * s), eo(cl(s / .3)) * (1 + .06 * sn(9 * s))) + ' skewX(' + (3.4 * sn(6 * s)).toFixed(2) + 'deg)'; },
    lion: function (s) { var r = s > .45 ? Math.max(0, sn(5.4 * (s - .45))) * Math.max(.35, 1 - (s - .45) / 3) : 0; return T3(110 * (1 - eo(cl(s / .4))), 0, -5 * r, 1.02 + .13 * r); },
    claws: function (s) { var a = eo(cl(s / .22)); return T3(58 * (1 - a), -74 * (1 - a), 34 * (1 - a), 1); },
    power: function (s) { return T3(0, 0, 0, 1 + .03 * sn(16 * s), .1 + .9 * bk(cl(s / .4)) + .03 * sn(11 * s)); },
    cannon: function (s) { var d = s - .42, k = d > 0 ? Math.exp(-7 * d) * cl(d / .03) : 0; return T3(9 * k, 5 * k, 0, 1.06); },
    super: function (s) { return T3(0, 0, 0, .24 + .76 * bk(cl(s / .6))); }
  };
  var ORG = { water: '50% 78%', beam: '17% 20%', laser: '0% 78%', fire: '50% 90%', power: '50% 96%', super: '17% 92%', black: '50% 20%', hole2: '50% 50%' };
  function move(P, w, s) { var im = P.children, a = AN[w], b, k; for (k = 0; k < im.length; k++) { b = k ? AN[w + '2'] : a; if (!b) continue; b = b(Math.max(0, s)); var n = k ? w + '2' : w; if (ORG[n] && !im[k].o) { im[k].o = 1; im[k].style.transformOrigin = ORG[n]; im[k].style.webkitTransformOrigin = ORG[n]; } if (typeof b !== 'string') { im[k].style.opacity = b[1]; b = b[0]; } im[k].style.transform = b; } }
  W.nmMove = move;
  /* 排對過幾次 */
  function db(v) { try { if (v) localStorage.w1_nm = JSON.stringify(v); return JSON.parse(localStorage.w1_nm || '{}') || {}; } catch (e) { return v || {}; } }
  var mem = null; W.nmLv = function (k, add) { mem = mem || db(); if (add) { mem[k] = Math.min(9, (mem[k] || 0) + add); db(mem); } return mem[k] || 0; };

  var CSS = '.nmL{position:relative;flex:none}.nmL img{position:absolute;left:0;top:0;display:block}.nmL b{position:absolute;white-space:nowrap;line-height:1;font-weight:900;color:#fff;-webkit-transform:translate(-50%,-50%) rotate(-4deg);transform:translate(-50%,-50%) rotate(-4deg);text-shadow:0 .06em 0 #050820,0 0 .10em #050820,0 0 .10em #050820,0 0 .16em #050820,0 0 .22em #050820}' +
    /* 一個字的圖：框住，會動的東西不會跑出去 */
    '.nmP{display:block;position:relative;overflow:hidden;flex:none;-webkit-transform:translateZ(0);transform:translateZ(0)}.nmP img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;will-change:transform}' +
    /* 一個字：英文在上 ➜ 正下方是圖 ➜ 圖的右邊是中文（兩個字以上直著寫）*/
    '.nmc{display:flex;flex-direction:column;align-items:flex-start}.nmc .en{display:flex;align-items:center;justify-content:center;white-space:nowrap;font-weight:700;line-height:1.1}.nmc .nmy{display:flex;align-items:center}.nmc u{text-decoration:none;font-weight:900;color:#ffe13a;line-height:1.06;text-shadow:0 .05em 0 #050820,0 0 .16em #050820;display:flex;flex-direction:column;align-items:center;justify-content:center}.nmc u i{font-style:normal;display:block}' +
    '.nmS,.nmQ{position:absolute;left:0;top:0;right:0;bottom:0;z-index:30;overflow:hidden;color:#fff}.nmS{z-index:34;background:radial-gradient(ellipse at 50% 46%,rgba(16,34,104,.94),rgba(4,8,32,.985) 78%)}' +
    '.nmS .nmr{position:absolute;left:0;right:0;top:calc(50% - 4*var(--u));height:0;display:flex;justify-content:center;align-items:center;gap:calc(5*var(--u))}.nmS .nmc{opacity:0;-webkit-transform-origin:36% 60%;transform-origin:36% 60%}.nmS .nmP{width:calc(32*var(--u));height:calc(32*var(--u));border-radius:calc(3*var(--u));border:calc(.6*var(--u)) solid #ffe08a;box-shadow:0 0 0 calc(.3*var(--u)) #6d420c,0 calc(1.2*var(--u)) calc(3*var(--u)) rgba(0,0,0,.5)}.nmS .en{width:calc(33.2*var(--u));height:calc(11.5*var(--u));letter-spacing:.01em;text-shadow:0 .05em 0 #050820}.nmS .en.say{color:#ffe13a}.nmS .nmc u{min-width:calc(12*var(--u));height:calc(32*var(--u));font-size:calc(11.4*var(--u));margin-left:calc(1.2*var(--u))}.nmS .nmc u.z2{font-size:calc(10*var(--u))}.nmS .nmc u.z3{font-size:calc(9.2*var(--u))}' +
    '.nmS .nmg{position:absolute;left:50%;top:calc(14.4*var(--u));width:0;height:0;opacity:0;display:flex;align-items:center;justify-content:center}.nmS .nmx{position:absolute;left:0;right:0;bottom:calc(1.4*var(--u));display:flex;justify-content:center;gap:calc(1.6*var(--u))}.nmS .nmx button{pointer-events:auto;height:calc(7*var(--u));min-height:50px;padding:0 calc(2.4*var(--u));border-radius:calc(4*var(--u));border:calc(.3*var(--u)) solid #9fc4ff;background:#16337f;color:#fff;font:700 max(20px,calc(3.2*var(--u)))/1 ' + F.replace(/"/g, "'") + ';touch-action:manipulation}.nmS .nmx button svg{height:.95em;width:.95em;vertical-align:-.1em;margin-right:.3em}.nmS .nmx button.on{background:#ffc93a;color:#2a1703;border-color:#fff7d8}' +
    /* 名字題 */
    '.nmQ{background:radial-gradient(ellipse at 50% 58%,rgba(6,12,44,.10) 24%,rgba(4,8,32,.74) 80%)}.nmQ h4{position:absolute;left:0;right:0;bottom:calc(25.2*var(--u));margin:0;text-align:center;font-size:max(24px,calc(4.4*var(--u)));line-height:1.2;font-weight:900;text-shadow:0 .07em 0 #050820,0 0 .2em #050820,0 0 .3em #050820}.nmQ .nmt{position:absolute;left:0;right:0;top:calc(14.2*var(--u));display:flex;justify-content:center;align-items:center;gap:calc(1.8*var(--u))}.nmQ .nms{background:linear-gradient(180deg,rgba(24,46,118,.96),rgba(9,18,58,.96));border:calc(.4*var(--u)) solid #7fa6e8;border-radius:calc(2.2*var(--u));padding:calc(.7*var(--u)) calc(1.4*var(--u)) calc(1.2*var(--u));align-items:center;min-width:calc(26*var(--u))}.nmQ .nms.nx{border-color:#ffe13a;box-shadow:0 0 calc(2.4*var(--u)) rgba(255,225,58,.75)}.nmQ .nms .nmP{width:calc(19*var(--u));height:calc(19*var(--u));border-radius:calc(1.8*var(--u))}.nmQ .nms .en{height:calc(8*var(--u));font-size:calc(6.4*var(--u));min-width:calc(19*var(--u))}.nmQ .nms .en s{text-decoration:none;color:transparent;border-bottom:calc(.5*var(--u)) solid #9fc4ff;line-height:.95}.nmQ .nms.ok .en{color:#ffe13a}.nmQ .nms u{min-width:calc(7.4*var(--u));font-size:calc(7*var(--u));margin-left:calc(.8*var(--u))}.nmQ .nms u.z3{font-size:calc(5.8*var(--u))}.nmQ .nms:not(.p) .nmP,.nmQ .nms:not(.z) u{display:none}.nmQ .nms.z:not(.p) u{flex-direction:row;font-size:calc(9.6*var(--u));margin:0;min-height:calc(13*var(--u))}' +
    '.nmQ .nmh{pointer-events:auto;flex:none;border-radius:50%;border:calc(.4*var(--u)) solid #ffe08a;background:#16337f;padding:0;touch-action:manipulation;width:calc(15*var(--u));height:calc(15*var(--u))}.nmQ .nmh svg{width:58%;height:58%;display:block;margin:auto}' +
    '.nmQ .nmw{position:absolute;left:50%;width:calc(62*var(--u));margin-left:calc(-31*var(--u));bottom:calc(2*var(--u));display:flex;flex-wrap:wrap;justify-content:center;gap:calc(1.6*var(--u)) calc(2*var(--u))}.nmQ .nmk{pointer-events:auto;height:max(76px,calc(10*var(--u)));width:calc(30*var(--u));display:flex;align-items:center;justify-content:center;font-size:max(36px,calc(5.4*var(--u)));line-height:1;font-weight:700;border-radius:calc(1.8*var(--u));background:linear-gradient(180deg,#fffdf4,#ffe9b0 52%,#f7c65c);color:#1b1036;border:calc(.36*var(--u)) solid #fff;box-shadow:0 0 0 calc(.26*var(--u)) #6d420c,0 calc(.7*var(--u)) 0 calc(.2*var(--u)) #3c2206,0 calc(1.2*var(--u)) calc(1.8*var(--u)) rgba(0,0,0,.45);touch-action:none;transition:opacity .16s}.nmQ .nmk.lg{font-size:max(34px,calc(4.7*var(--u)))}.nmQ .nmk .gy{color:#918a7a}.nmQ .nmk.go{opacity:0;pointer-events:none}.nmQ .nmk.no{animation:nmno .4s;background:linear-gradient(180deg,#ffd9d2,#ff9c8c)}@keyframes nmno{0%,100%{transform:none}25%{transform:translateX(calc(-1*var(--u)))}75%{transform:translateX(calc(1*var(--u)))}}.nmQ .nmk.hi{box-shadow:0 0 0 calc(.6*var(--u)) #35f0ff,0 0 calc(3*var(--u)) calc(.8*var(--u)) rgba(60,235,255,.95)}.nmQ.dn .nmw,.nmQ.dn h4{opacity:0}' +
    '@media(orientation:portrait){.nmS .nmr{top:calc(56% - 4*var(--u))}.nmS .nmg{top:calc(32*var(--u))}.nmS .nmx{bottom:calc(6*var(--u))}.nmQ h4{bottom:auto;top:calc(15*var(--u));font-size:calc(5.6*var(--u))}.nmQ .nmt{top:calc(23.4*var(--u))}.nmQ .nms{min-width:calc(38*var(--u))}.nmQ .nms .nmP{width:calc(26*var(--u));height:calc(26*var(--u))}.nmQ .nms .en{height:calc(10*var(--u));font-size:calc(8*var(--u));min-width:calc(26*var(--u))}.nmQ .nms u{font-size:calc(9*var(--u));min-width:calc(9.4*var(--u))}.nmQ .nms u.z3{font-size:calc(7.6*var(--u))}.nmQ .nmw{width:calc(86*var(--u));margin-left:calc(-43*var(--u));bottom:calc(6*var(--u));gap:calc(2.4*var(--u))}.nmQ .nmk{width:calc(41*var(--u));height:calc(13*var(--u));font-size:calc(7*var(--u))}.nmQ .nmk.lg{font-size:calc(6.2*var(--u))}}';
  function css() { if (document.getElementById('w1nmcss')) return; var s = document.createElement('style'); s.id = 'w1nmcss'; s.textContent = CSS; document.head.appendChild(s); }
  W.nmCss = css;
  function eo(x) { return 1 - Math.pow(1 - x, 3); } function io(x) { return x * x * (3 - 2 * x); } function bk(x) { var c = 1.9; x -= 1; return 1 + (c + 1) * x * x * x + c * x * x; } function cl(x) { return Math.max(0, Math.min(1, x)); }
  function btn(p, h, f) { var b = document.createElement('button'); b.innerHTML = h; p.appendChild(b); b.onclick = f; return b; }

  function zhc(t) { return '<u' + (t.length > 2 ? ' class="z3"' : t.length > 1 ? ' class="z2"' : '') + '>' + t.split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</u>'; }
  /* ===== 秒懂動畫 ===== 一個字一個字教：圖動起來 ➜ 上面的英文亮起來、慢慢唸 ➜ 圖的右邊出現中文；最後大招的名字掉下來，再唸一次 */
  W.nmShow = function (host, k, o, cb) {
    css(); W.nmPre(k); o = o || {}; var q = N[k], n = q.t.length, G0 = G[k], pt = host.clientWidth < host.clientHeight, LW = Math.min(pt ? 84 : 72, (pt ? 42 : 26) * G0[0] / G0[1]), R = el(host, 'nmS', '<div class="nmr">' + q.t.map(function (w) { return '<div class="nmc"><div class="en" style="font-size:calc(' + Math.min(9.6, 34 / (.70 * w[0].length)).toFixed(2) + '*var(--u))">' + W.wd(w[0]) + '</div><div class="nmy">' + pic(w[2]) + zhc(w[1]) + '</div></div>'; }).join('') + '</div><div class="nmg">' + W.nmHTML(k, LW, '', 1) + '</div><div class="nmx"></div>'), C = [].slice.call(R.querySelectorAll('.nmc')), L = R.querySelector('.nmg'), RW = R.querySelector('.nmr'), t = 0, rate = 1, pz = 0, last = 0, dead = 0, ST = 2.15, T0 = .12, TM = T0 + n * ST + .05, END = TM + 2.9, si = 0, pb, sb, E = [], I = W.nmIC, ct = R.querySelector('.nmx');
    q.t.forEach(function (w, i) { E.push([T0 + i * ST + .30, function () { word(w[2], null, 1); }]); }); E.push([TM + .50, function () { W.say(AU + 's' + (o.m ? 'm_' : 'f_') + k + '.mp3', null, 2.4); }]);
    R.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); });
    pb = btn(ct, I.pz + '暫停', function () { pz = !pz; last = 0; pb.innerHTML = pz ? I.go + '繼續' : I.pz + '暫停'; pb.classList.toggle('on', pz); W.pause(pz ? 1 : 0); }); btn(ct, W.SV.re + '再播一次', function () { if (pz) pb.onclick(); W.hush(); t = 0; si = 0; }); sb = btn(ct, I.sl + '慢速', function () { rate = rate === .55 ? 1 : .55; sb.classList.toggle('on', rate === .55); }); if (o.skip) btn(ct, '跳過', out);
    function draw() {
      var m = io(cl((t - TM) / .36)), z = cl((t - TM - .30) / .20); RW.style.transform = 'translateY(calc(' + (m * (pt ? 9 : 10.6)).toFixed(2) + '*var(--u))) scale(' + (1 - m * (pt ? .02 : .26)).toFixed(3) + ')';
      C.forEach(function (c, i) { var s = t - T0 - i * ST, a = cl(s / .16), e = c.firstChild, r = c.children[1]; c.style.opacity = a.toFixed(3); c.style.transform = 'scale(' + (a <= 0 ? .01 : .8 + .2 * bk(cl(s / .26))).toFixed(3) + ')'; move(r.firstChild, q.t[i][2], s); e.classList.toggle('say', (s > .28 && s < 1.25) || (t > TM + .48 && t < TM + 1.9)); var b = cl((s - 1.0) / .24); r.children[1].style.opacity = cl(b * 3).toFixed(2); r.children[1].style.transform = 'scale(' + (b <= 0 ? .01 : bk(b)).toFixed(3) + ')'; });
      L.style.opacity = z.toFixed(3); L.style.transform = 'scale(' + (z <= 0 ? .01 : z < 1 ? 2.6 - 1.6 * eo(z) : 1 + .03 * cl((t - TM - .5) / 2)).toFixed(3) + ')';
    }
    function step(ts) { if (dead) return; requestAnimationFrame(step); if (pz) { last = 0; return; } var dt = last ? Math.min(.05, (ts - last) / 1000) : .016; last = ts; t += dt * rate; while (si < E.length && t >= E[si][0]) E[si++][1](); draw(); if (t > END) out(); }
    function out() { if (dead) return; dead = 1; if (pz) W.pause(0); if (R.parentNode) R.parentNode.removeChild(R); if (W._nm === me) W._nm = null; cb && cb(); }
    var me = W._nm = { kind: 'show', k: k, out: out, get t() { return t; }, get end() { return END; }, seek: function (v) { t = v; si = E.filter(function (e) { return e[0] <= v; }).length; draw(); }, kill: function () { cb = null; out(); } }; draw(); requestAnimationFrame(step); return me;
  };
  W.nmIC = { pz: '<svg viewBox="0 0 100 100" style="height:.9em;width:.9em;vertical-align:-.08em;margin-right:.3em"><path d="M24 14h18v72H24zM58 14h18v72H58z" fill="currentColor"/></svg>', go: '<svg viewBox="0 0 100 100" style="height:.9em;width:.9em;vertical-align:-.08em;margin-right:.3em"><path d="M24 10L88 50L24 90Z" fill="currentColor"/></svg>', sl: '<svg viewBox="0 0 100 100" style="height:.9em;width:.9em;vertical-align:-.08em;margin-right:.3em"><path d="M50 8L10 50L50 92ZM90 8L50 50L90 92Z" fill="currentColor"/></svg>' };

  /* ===== 名字題 ===== 錯的選項 ＝ 別的大招的字，長得像的先選；意思一樣的（STAR、STARS）不會一起出現 */
  W.nmBad = function (k, n, pool) {
    var q = N[k], A = q.t.map(function (w) { return w[0]; }), Z = q.t.map(function (w) { return w[1].charAt(0); }), S = {}, L = [], i, a; (pool || Object.keys(N)).forEach(function (m) { N[m].t.forEach(function (w) { if (S[w[0]] || A.indexOf(w[0]) >= 0 || Z.indexOf(w[1].charAt(0)) >= 0) return; S[w[0]] = 1; var c = Math.random() * 1.6; A.forEach(function (x) { if (x[0] === w[0][0]) c += 1.6; if (Math.abs(x.length - w[0].length) < 2) c += .7; if (x.slice(-1) === w[0].slice(-1)) c += .5; }); L.push([c, w[0], w[1].charAt(0)]); }); });
    L.sort(function (x, y) { return y[0] - x[0]; }); a = []; Z = {}; for (i = 0; i < L.length && a.length < n; i++) { if (Z[L[i][2]]) continue; Z[L[i][2]] = 1; a.push(L[i][1]); } return a;
  };
  W.nmAsk = function (host, k, o, cb) {
    css(); W.nmPre(k); o = o || {}; var q = N[k], lv = o.lv === undefined ? W.nmLv(k) : o.lv, ty = o.ty || (lv < 1 ? 'a' : lv < 2 ? 'z' : W.bag ? W.bag('nmt', ['s', 'p']) : Math.random() < .5 ? 's' : 'p'), n = q.t.length, i = 0, miss = 0, dead = 0, t0 = Date.now(), tl = [], R, cs, S, B = W.nmBad(k, 4 - n, o.pool), L = q.t.map(function (w) { return w[0]; }).concat(B), j, m, x;
    for (j = L.length - 1; j > 0; j--) { m = Math.floor(Math.random() * (j + 1)); x = L[j]; L[j] = L[m]; L[m] = x; }
    R = el(host, 'nmQ', '<h4>' + (ty === 's' ? '聽！點出大招的名字' : ty === 'p' ? '看圖，點出大招的名字' : '點出大招的名字') + '</h4><div class="nmt">' + q.t.map(function (w, i) { return '<div class="nms nmc' + (i ? '' : ' nx') + (ty === 'a' || ty === 'p' ? ' p' : '') + (ty === 'a' || ty === 'z' ? ' z' : '') + '"><div class="en"><s>' + esc(w[0]) + '</s></div><div class="nmy">' + pic(w[2]) + zhc(w[1]) + '</div></div>'; }).join('') + '</div><div class="nmw"></div>');
    S = [].slice.call(R.querySelectorAll('.nms')); if (ty === 's') { var h = document.createElement('button'); h.className = 'nmh'; h.innerHTML = W.SV.spk; h.setAttribute('aria-label', '再聽一次'); h.addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); W.unlock(); W.nmSay(k, o.m); }); R.querySelector('.nmt').insertBefore(h, S[0]); tl.push(setTimeout(function () { W.nmSay(k, o.m); }, 260)); }
    R.addEventListener('pointerdown', function (e) { e.stopPropagation(); W.unlock(); });
    cs = L.map(function (w) { var c = { w: w, off: 0, el: el(R.querySelector('.nmw'), 'nmk en' + (w.length > 8 ? ' lg' : ''), W.wd(w)) }; c.el.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); W.unlock(); tap(c); }); return c; });
    var M = []; function mv() { if (dead) return; requestAnimationFrame(mv); M.forEach(function (x) { move(x[0], x[1], (performance.now() - x[2]) / 1000); }); }
    function hint(v) { var g = 0; cs.forEach(function (c) { var y = v && i < n && !c.off && c.w === q.t[i][0] && !g; if (y) g = 1; c.el.classList.toggle('hi', !!y); }); }
    function tap(c) {
      if (dead || c.off || i >= n) return; if (c.w !== q.t[i][0]) { miss++; c.el.classList.remove('no'); void c.el.offsetWidth; c.el.classList.add('no'); tl.push(setTimeout(function () { c.el.classList.remove('no'); }, 900)); if (miss >= 2) hint(1); if (o.bad) o.bad(c.el); return; }
      c.off = 1; c.el.classList.add('go'); var s = S[i], w = q.t[i]; s.classList.remove('nx'); s.classList.add('ok', 'p', 'z'); s.querySelector('.en').innerHTML = W.wd(w[0]) + (q.e && i === n - 1 ? '!' : ''); M.push([s.querySelector('.nmP'), w[2], performance.now()]); if (M.length === 1) requestAnimationFrame(mv); if (o.ok) o.ok(c.el, Date.now() - t0, i); t0 = Date.now(); i++; hint(0); word(w[2], i >= n && !W.nmFast ? end : null); if (i >= n && W.nmFast) return end(); /* 量測用：不等語音 */ if (S[i]) S[i].classList.add('nx'); else R.classList.add('dn');
    }
    function end() { if (dead) return; if (!miss && !o.demo) W.nmLv(k, 1); if (W.nmFast) return out(); tl.push(setTimeout(function () { out(); }, 260)); }
    function out() { if (dead) return; dead = 1; tl.forEach(clearTimeout); if (R.parentNode) R.parentNode.removeChild(R); if (W._nm === me) W._nm = null; cb && cb({ k: k, miss: miss, ty: ty }); }
    var me = W._nm = { kind: 'ask', k: k, ty: ty, cards: cs, tap: tap, get i() { return i; }, get n() { return n; }, get miss() { return miss; }, need: function () { return i < n ? q.t[i][0] : ''; }, kill: function () { cb = null; out(); } }; return me;
  };
  /* 一招一次：沒看過 ➜ 先看動畫；再排名字 ➜ 做完(cb) */
  W.nmGo = function (host, k, o, cb) { if (W.nmLv(k) < 1 && !o.noshow) W.nmShow(host, k, { m: o.m, skip: seen(k) }, function () { seen(k, 1); W.nmAsk(host, k, o, cb); }); else W.nmAsk(host, k, o, cb); };
  function seen(k, v) { try { var q = JSON.parse(localStorage.w1_nms || '{}') || {}; if (v) { q[k] = 1; localStorage.w1_nms = JSON.stringify(q); } return q[k]; } catch (e) { return 0; } }
})();
