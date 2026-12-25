/* review2/_wall150.js — 📱 班級動態牆（滑滑影音，老師選的第 4 種版面）。只寫 ES5（iPad iOS 14）。貼進 review2/wall.html（review2/_wall_build.js 產生）。
 * 學生：一部一部往上滑 ➜ 🎬 看 3D 影片（自己的錄音當旁白）➜ 老師打開「給回饋」以後：看完 3 位同學的影片，
 *   ❤ 一項一顆 ➜「至少 選2句 優點」➜「選1句，鼓勵同學 : 下次可以更好」➜ 送出；📬 收到的信一封一封打開、回一句；📊 作品分析（只跟自己比）。
 * 老師：wall.html?show=402 ＝ 🎬 全班影展（自動一部接一部，大螢幕用）；看誰給了、收回一則 ＝ teacher.html〔📱 動態牆〕（review2/_wallt150.js）。
 * 資料（Firebase，沒有姓名）：rooms/9班/r2 作品、r2h ❤、r2a 錄音（都是原本就有的）；新的：
 *   r2f/作品/5碼 ＝ {m:[給的人], h:'11010'（五項 ❤）, s:[優點第幾句], w:鼓勵第幾句, t, x:1（老師收回）, r:0|1（作者回的第幾句）, rt}
 *   r2fa/作品/5碼 ＝ 正在看這一部的時間（同時很多人選，才會平均分到每一部）；r2/作品/av ＝ 分身代號；r2/作品/vo ＝ 0（影片不用自己的聲音）
 *   rooms/9000/r2fb/班 ＝ 1（老師打開「給回饋」）。
 * 量測旗子：__WLFAST（等待變短）、__WLNOREC（不拿錄音）；window.WL_ 看得到裡面的狀態。 */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, A$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var FAST = window.__WLFAST ? 1 : 0, Q = location.search, SHOW = (/[?&]show=(4\d\d)/.exec(Q) || [])[1] || '';
  var W = {}, H = {}, F = {}, FA = {}, ORD = [], CUR = 0, OPEN = 0, GOT0 = 0, CLS = '', ME = [], GEN = 0, TM = [], STOPFX = null, SEED = Math.floor(Math.random() * 1e9);
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function later(f, ms) { var t = setTimeout(f, FAST ? Math.min(ms, 60) : ms); TM.push(t); return t; }
  function quiet() { GEN++; TM.forEach(clearTimeout); TM = []; try { AU.onended = AU.onerror = null; AU.pause(); } catch (e) {} if (STOPFX) { try { STOPFX(); } catch (e) {} STOPFX = null; } }
  function okId(x) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(String(x || '')); }
  /* ── 是誰（兩人一台平板 ＝ 兩個人一起看、一起選，兩個人都算給過）── */
  function who() { var a = ''; try { a = String(window.SCID || JSON.parse(ls('score_id_g4') || '""') || ''); } catch (e) { a = String(ls('score_id_g4') || ''); } if (!okId(a)) return []; var I = window.R2M && R2M.ids ? R2M.ids(a) : [a]; return I && I.length ? I : [a]; }
  function mine(k) { var m = W[k] && W[k].m || []; return ME.some(function (x) { return m.indexOf(x) >= 0; }); }
  /* ── 聲音：一個播放器；第一次手指碰到就解鎖；每一次播都有安全計時（平板擋聲音也會往下走）── */
  var AU = new Audio(), UN = 0, SIL = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
  function unlock() { if (UN) return; UN = 1; try { AU.src = SIL; var p = AU.play(); if (p && p.catch) p.catch(function () { UN = 0; }); } catch (e) { UN = 0; } }
  document.addEventListener('touchend', unlock, true); document.addEventListener('click', unlock, true);
  function akey(s) { return String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(); }
  function webAud(en) { var k = STAUD[akey(en)]; if (k) return ['st/' + k[0], k[1]]; k = WLAUD[akey(en)]; if (k) return ['wl/' + k[0], k[1]]; var m = /^(My|His|Her) name is /.exec(en); if (m && (k = STAUD[akey(m[0])])) return ['st/' + k[0], k[1]]; return null; }
  function wavSec(d) { return Math.max(.4, (String(d).length - 22) * 3 / 4 / 8000); }
  /* 唸一句：box 裡的字一個一個亮 */
  function read(en, box, src, cb) { var me = GEN, w = box ? A$('.gw', box) : [], d = src ? src[1] : 1.4, n = w.map(function (e) { return e.textContent.replace(/[^a-z]/gi, '').length + 2; }), sum = n.reduce(function (a, b) { return a + b; }, 0) || 1, at = 0, fin = 0;
    function end() { if (fin || me !== GEN) return; fin = 1; w.forEach(function (e) { e.classList.remove('say'); }); if (cb) cb(); }
    n.forEach(function (k, i) { var t = (.05 + at / sum * (d - .08)) * 1000; at += k; later(function () { if (me !== GEN || fin) return; w.forEach(function (e, j) { e.classList.toggle('say', j === i); }); }, t); });
    if (src) { try { AU.onended = AU.onerror = null; AU.src = src[0]; var p = AU.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} } later(end, d * 1000 + 300); }
  /* ── 短文 ➜ 每一個英文字和它正下方的中文 ── */
  function gl(T) { return '<span class="gl">' + T.map(function (t) { return '<span class="gw' + (t[2] ? ' ' + t[2] : '') + '"><b>' + esc(t[0]) + '</b><i>' + esc(t[1] || '') + '</i></span>'; }).join('') + '</span>'; }
  function lz(k, v) { return wz(k, v) === v ? '' : wz(k, v); }
  function LN(c) { var b = c.sx === 'b', h = b ? 'He' : 'She'; return [
    { en: 'About My ' + cap(c.pet), t: [['About', '關於'], ['My', '我的'], [cap(c.pet), pz(c.pet)]] },
    { en: 'My name is ' + c.nm + '.', t: [['My', '我的'], ['name', '名字'], ['is', '是'], [c.nm + '.', '']] },
    { en: 'I have a ' + c.pet + '.', t: [['I', '我'], ['have', '養'], ['a', pa(c.pet)], [c.pet + '.', pz(c.pet)]] },
    { en: (b ? 'His' : 'Her') + ' name is ' + c.pnm + '.', t: [[b ? 'His' : 'Her', '牠的'], ['name', '名字'], ['is', '是'], [c.pnm + '.', '']] },
    { en: h + '’s ' + c.col + '.', t: [[h + '’s', '牠是'], [c.col + '.', lz('col', c.col)]] },
    { en: h + ' likes ' + c.lk + '.', t: [[h, '牠'], ['likes', '喜歡'], [c.lk + '.', lz('lk', c.lk)]] },
    { en: h + ' can ' + c.cn + '.', t: [[h, '牠'], ['can', '會'], [c.cn + '.', lz('cn', c.cn)]] }]; }
  function say1(o) { return gl(wsW(o[1])); }
  /* ── 分身：學生自己選（戰士 16、神獸 15）；還沒選的舊作品 ＝ 神獸（沒有男生女生的問題）── */
  var AVW = ['b31', 'b32', 'b33', 'b34', 'b35', 'b36', 'g57', 'g58', 'g59', 'g60', 'g61', 'g62', 'g63', 'g64', 'g65', 'g66'], AVP = ['p16', 'p17', 'p18', 'p19', 'p20', 'p21', 'p22', 'p23', 'p24', 'p25', 'p26', 'p27', 'p28', 'p29', 'p30'];
  function hash(k, s) { var h = (s == null ? 7 : s) | 0; for (var i = 0; i < k.length; i++) h = Math.imul(h ^ k.charCodeAt(i), 2654435761); h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return h >>> 0; }
  function avOf(k, i) { var w = W[k] || {}, a = w.av && w.av[i]; return AVW.indexOf(a) >= 0 || AVP.indexOf(a) >= 0 ? a : AVP[hash(k + '|' + i) % AVP.length]; }
  function avs(k) { return (W[k].m || ['x']).map(function (x, i) { return avOf(k, i); }); }
  function avH(k) { return '<span class="avs">' + avs(k).map(function (a) { return '<span class="av"><img src="wl/av/' + a + '.webp" alt=""></span>'; }).join('') + '</span>'; }
  function big(a) { return '<div class="he' + (a.charAt(0) === 'p' ? ' pt' : '') + '"><img src="../rpg/' + (a.charAt(0) === 'p' ? 'pets/' : 'chars/') + a + '.jpg" alt=""></div>'; }
  /* ── 畫面：真實照片（錄音平均 80 分解鎖）；還沒解鎖 ＝ 網站自己畫的圖 ── */
  function phOf(w) { var L = (D.PH || {})[w.c.pet] || []; return w.ok === 0 || !L.length ? null : L[(w.sd || 1) % L.length]; }
  function media(w, lazy) { var p = phOf(w); return p ? '<img ' + (lazy ? 'data-src' : 'src') + '="ph/' + p[0] + '" alt="">' : artSVG(w.c, { style: w.st, seed: w.sd, magic: w.mg }).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ').replace(/<g><rect x="120" y="250"[\s\S]*?<\/g>/, ''); }
  function fbs(k) { var o = F[k] || {}; return Object.keys(o).filter(function (x) { return o[x] && !o[x].x && o[x].s; }).map(function (x) { return { id: x, v: o[x] }; }); }
  function nH(k) { return Object.keys(H[k] || {}).length; }
  var IC = { h: '<svg viewBox="0 0 100 92"><path class="hp" d="M50 88C20 64 5 48 5 29 5 14 16 5 28 5c9 0 17 5 22 14C55 10 63 5 72 5c12 0 23 9 23 24 0 19-15 35-45 59z"/></svg>',
    c: '<svg viewBox="0 0 100 92"><path fill="#fff" d="M50 6C24 6 5 21 5 41c0 11 6 20 15 27l-5 19 22-11c4 1 8 1 13 1 26 0 45-15 45-36S76 6 50 6z"/><g fill="#1A1033"><circle cx="30" cy="42" r="6"/><circle cx="50" cy="42" r="6"/><circle cx="70" cy="42" r="6"/></g></svg>',
    p: '<svg viewBox="0 0 100 100"><path fill="#fff" d="M12 6l80 44-80 44z"/></svg>', n: '<svg viewBox="0 0 100 100"><path fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M14 32l36 36 36-36"/></svg>' };
  function cardH(k, i) { var w = W[k], c = w.c, L = LN(c), p = phOf(w), me = mine(k);
    return '<section class="cd" data-k="' + esc(k) + '" data-i="' + i + '"><div class="bk"></div><div class="ph">' + media(w, 1) + '</div><div class="sh"></div><div class="sg">' + '<i><u></u></i>'.repeat(6) + '</div><div class="dm"></div>' +
      '<div class="rl">' + avH(k) + '<button class="rb lk" aria-label="愛心"><span>' + IC.h + '</span><b class="n">0</b></button><button class="rb cm" aria-label="回饋"><span>' + IC.c + '</span><b class="n">0</b></button><button class="rb pl" aria-label="看影片"><span class="c">' + IC.p + '</span><b>看影片</b></button><button class="rb nx" aria-label="下一部">' + IC.n + '</button></div>' +
      '<div class="cp"><div class="nm"><span>' + esc(c.nm) + '</span><em>' + pi(c.pet) + ' ' + esc(c.pnm) + '</em>' + (me ? '<span class="mi">我的作品</span>' : '') + '</div><div class="ln"></div>' + (p ? '<a class="cr" href="' + esc(p[3]) + '" target="_blank" rel="noopener">📷 ' + esc(p[1]) + '・' + esc(p[2]) + '</a>' : '') + '</div>' +
      '<div class="tx"><h2>' + gl(L[0].t) + '</h2>' + L.slice(1).map(function (x) { return '<div class="l">' + gl(x.t) + '</div>'; }).join('') + '</div></section>'; }
  /* ── 排版：寬螢幕 ＝ 照片在左、全文在右 ── */
  function size() { var h = window.innerHeight, w = window.innerWidth; document.documentElement.style.setProperty('--vh', h / 100 + 'px'); document.body.classList.toggle('wide', w / h >= 1.5 && w >= 1200); document.body.classList.toggle('tall', w / h < .95); var f = $('#feed'); if (f && ORD.length) f.scrollTop = CUR * h; }
  /* ── 動態牆 ── */
  function order() { var ks = Object.keys(W).filter(function (k) { return W[k] && W[k].c && W[k].c.pet; }), nw = ks.filter(function (k) { return ORD.indexOf(k) < 0; }).sort(function (a, b) { return hash(a, SEED) - hash(b, SEED); });
    ORD = ORD.filter(function (k) { return ks.indexOf(k) >= 0; }); if (!ORD.length && /[?&]my=1/.test(Q)) { var my = nw.filter(mine).sort(function (a, b) { return (W[b].t || 0) - (W[a].t || 0); }); nw = my.concat(nw.filter(function (k) { return my.indexOf(k) < 0; })); } ORD = ORD.concat(nw); return nw.length; }
  function paint() { var f = $('#feed'); if (!GOT0) { f.innerHTML = '<div class="empty"><span>📶</span>讀取中…</div>'; return; }
    var add = order(); if (!ORD.length) { f.innerHTML = '<div class="empty"><span>🐾</span>還沒有作品。<br>第一個寫完短文的人，作品就會出現在這裡！</div>'; top(); return; }
    if (add || A$('.cd', f).length !== ORD.length) { var k0 = CURK(); f.innerHTML = ORD.map(cardH).join(''); if (k0 && ORD.indexOf(k0) >= 0) CUR = ORD.indexOf(k0); f.scrollTop = CUR * window.innerHeight; show(CUR, 1); }
    nums(); top(); }
  function CURK() { var c = $('.cd.on'); return c ? c.getAttribute('data-k') : ''; }
  function nums() { A$('.cd').forEach(function (e) { var k = e.getAttribute('data-k'), l = $('.lk', e), on = !!(ME[0] && (H[k] || {})[ME[0]]); l.classList.toggle('on', on); $('.n', l).textContent = nH(k); $('.cm .n', e).textContent = fbs(k).length; }); }
  function load(e) { if (!e) return; var g = $('img[data-src]', e); if (!g) return; g.onload = function () { try { var c = document.createElement('canvas'); c.width = c.height = 9; c.getContext('2d').drawImage(g, 0, 0, 9, 9); $('.bk', e).style.backgroundImage = 'url(' + c.toDataURL() + ')'; } catch (x) {} }; g.src = g.getAttribute('data-src'); g.removeAttribute('data-src'); }
  var CTM = null, DTM = null;
  function show(i, force) { var C = A$('.cd'); if (!C.length) return; i = Math.max(0, Math.min(C.length - 1, i)); if (i === CUR && !force && $('.cd.on')) return; CUR = i; C.forEach(function (e, j) { e.classList.toggle('on', j === i); if (j !== i) { $('.ln', e).innerHTML = ''; $('.dm', e).innerHTML = ''; } }); [0, 1, -1, 2].forEach(function (d) { load(C[i + d]); });
    clearTimeout(CTM); clearTimeout(DTM); caption(C[i], 0); danmaku(C[i], 0); var h = $('#hint'); if (h && !force) h.remove(); }
  /* 字幕：一句一句自己換（沒有聲音；要聽 ➜ 按「看影片」） */
  function caption(e, n) { var k = e.getAttribute('data-k'); if (!W[k]) return; var L = LN(W[k].c), sd = 3000; $('.ln', e).innerHTML = gl(L[n + 1].t); A$('.tx .l', e).forEach(function (x, j) { x.classList.toggle('on', j === n); }); $('.sg', e).style.setProperty('--sd', sd + 'ms'); A$('.sg i', e).forEach(function (x, j) { x.className = j < n ? 'd' : j === n ? 'n' : ''; });
    CTM = setTimeout(function () { if (!$('.ov.on')) caption(e, (n + 1) % 6); else CTM = setTimeout(function () { caption(e, n); }, 600); }, FAST ? 300 : sd); }
  /* 彈幕：同學選的「優點」飛過去（鼓勵的話只有作者自己看得到） */
  function danmaku(e, n) { var k = e.getAttribute('data-k'), T = []; fbs(k).forEach(function (x) { (x.v.s || []).forEach(function (i) { if (STAR[i]) T.push(i); }); }); if (T.length && !$('.ov.on')) { var d = document.createElement('div'), b = $('.dm', e); d.innerHTML = say1(STAR[T[n % T.length]]); d.style.top = (n % 2 ? 54 : 4) + '%'; b.appendChild(d); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 11500); }
    DTM = setTimeout(function () { danmaku(e, n + 1); }, T.length ? 3600 : 4000); }
  /* 滑動：停下來才算換一部；⌄ 按鈕、鍵盤上下也可以 */
  var SCT = null, TW = 0; $('#feed').addEventListener('scroll', function () { clearTimeout(SCT); SCT = setTimeout(function () { if (!TW) show(Math.round($('#feed').scrollTop / window.innerHeight)); }, 90); });
  function to(i) { var f = $('#feed'), n = ORD.length; if (!n) return; i = (i + n) % n; var a = f.scrollTop, b = i * window.innerHeight, t0 = 0; TW++; f.style.scrollSnapType = 'none'; if (FAST || Math.abs(b - a) > window.innerHeight * 2) { f.scrollTop = b; f.style.scrollSnapType = ''; TW--; show(i); return; }
    requestAnimationFrame(function st(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 420); f.scrollTop = a + (b - a) * (1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(st); else { f.style.scrollSnapType = ''; TW--; show(i); } }); }
  document.addEventListener('keydown', function (e) { if ($('.ov.on')) return; if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); to(CUR + 1); } if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); to(CUR - 1); } });
  function burst(x, y, n) { for (var i = 0; i < n; i++) { var d = document.createElement('div'); d.className = 'hb'; d.textContent = ['❤️', '💖', '💗'][i % 3]; d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.setProperty('--x', Math.round((Math.random() - .5) * 260) + 'px'); d.style.setProperty('--y', Math.round(-70 - Math.random() * 230) + 'px'); d.style.setProperty('--r', Math.round((Math.random() - .5) * 90) + 'deg'); d.style.animationDelay = i * .035 + 's'; $('#app').appendChild(d); (function (d) { setTimeout(function () { d.parentNode && d.parentNode.removeChild(d); }, 1400); })(d); } }
  function like(k, on, x, y) { if (!ME[0]) return; if (mine(k)) return toast('⭐ 自己的作品不能按愛心'); H[k] = H[k] || {}; if (on === undefined) on = !H[k][ME[0]]; if (on) { if (!H[k][ME[0]]) LDB.set(R('r2h/' + k + '/' + ME[0]), 1); H[k][ME[0]] = 1; burst(x, y, 9); } else { delete H[k][ME[0]]; LDB.del(R('r2h/' + k + '/' + ME[0])); } nums(); }
  function R(p) { return 'rooms/9' + CLS + '/' + p; }
  var LT = 0, LX = 0, LY = 0;
  $('#feed').addEventListener('click', function (e) { var c = e.target.closest('.cd'); if (!c) return; var k = c.getAttribute('data-k'), b = e.target.closest('button'); if (e.target.closest('a')) return;
    if (b) { if (b.classList.contains('lk')) { var r = b.getBoundingClientRect(); return like(k, undefined, r.left + r.width / 2, r.top + 20); } if (b.classList.contains('nx')) return to(CUR + 1); if (b.classList.contains('pl')) return movie(k); if (b.classList.contains('cm')) return comment(k); return; }
    if (e.target.closest('.avs') && mine(k)) return pickAv(k);
    var t = Date.now(); if (t - LT < 380 && Math.abs(e.clientX - LX) < 60 && Math.abs(e.clientY - LY) < 60) { LT = 0; if (!mine(k)) like(k, true, e.clientX, e.clientY); return; } LT = t; LX = e.clientX; LY = e.clientY; });
  function comment(k) { if (mine(k)) return box(); if (!OPEN) return toast('💬 老師打開「給回饋」以後，就可以寫給同學'); if (given(k)) return toast('✔ 你已經給過這位同學回饋了'); give(k); }
  function toast(s) { var o = $('#toast'); if (o) o.remove(); o = document.createElement('div'); o.id = 'toast'; o.textContent = s; $('#app').appendChild(o); setTimeout(function () { if (o.parentNode) o.remove(); }, 2600); }
  function given(k) { var o = F[k] || {}; return Object.keys(o).some(function (x) { return o[x] && o[x].s && (o[x].m || [x]).some(function (y) { return ME.indexOf(y) >= 0; }); }); }
  function nGiven() { return Object.keys(F).filter(given).length; }
  function myWorks() { return Object.keys(W).filter(mine).sort(function (a, b) { return (W[b].t || 0) - (W[a].t || 0); }); }
  function letters() { var L = []; myWorks().forEach(function (k) { fbs(k).forEach(function (x) { L.push({ k: k, id: x.id, v: x.v }); }); }); return L.sort(function (a, b) { return (a.v.t || 0) - (b.v.t || 0); }); }
  function unread() { return letters().filter(function (x) { return x.v.r == null; }).length; }
  function top() { if (SHOW) return; var g = nGiven(), u = unread(), my = myWorks().length; $('#tg').innerHTML = (OPEN ? '<button class="tb' + (g < 3 ? ' hot pu' : '') + '" id="bG">💌 ' + (g < 3 ? '給同學回饋' : '回饋都給了 ✔') + ' <span class="bd">' + Math.min(g, 3) + '／3</span></button>' : '') + (my ? '<button class="tb' + (u ? ' hot' : '') + '" id="bB">📬 我收到的' + (u ? ' <span class="bd">' + u + '</span>' : '') + '</button>' : ''); }
  $('#top').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.id === 'bG') return nGiven() < 3 ? give() : toast('✔ 3 位都看完了。想再給，滑到那一部按 💬'); if (b.id === 'bB') box(); });
  /* ── 蓋上來的頁 ── */
  function ov(h) { quiet(); var o = $('#ov'); o.innerHTML = h; o.className = 'ov on'; o.scrollTop = 0; if (!$('.sts', o) && !$('.stg', o)) fitP(); return o; }
  function shut() { quiet(); var o = $('#ov'); o.className = 'ov'; o.innerHTML = ''; NEXT = null; top(); nums(); }
  /* ── 🎬 3D 影片：片名 ➜ 特效＋照片 ➜ 一句一句（學生自己的錄音）➜ 戰士和寵物的合照 ── */
  var CAM = ['scale(1.02)', 'scale(1.2) translate(3%,3%)', 'scale(1.11) translate(-4%,1%)', 'scale(1.3) translateY(5%)', 'scale(1.15) translate(4%,-2%)', 'scale(1.38) translateY(4%)'], RECS = {}, NEXT = null;
  function recs(ids, cb) { var n = ids.length, t = 0, fin = function () { if (t) return; t = 1; cb(); }; if (window.__WLNOREC || !n) return fin(); setTimeout(fin, 3500); ids.forEach(function (id) { if (RECS[id]) return --n || fin(); LDB.get('rooms/9' + id.slice(0, 3) + '/r2a/' + id).then(function (v) { RECS[id] = v || {}; --n || fin(); }, function () { RECS[id] = {}; --n || fin(); }); }); }
  function srcOf(w, n, en) { var m = w.m || [], id = m.length > 1 ? m[n % 2 ? 0 : 1] : m[0], r = w.vo === 0 ? null : (RECS[id] || {})[n]; if (r && r.a && akey(r.en) === akey(en)) return [r.a, wavSec(r.a), 1]; return webAud(en); }
  /* o.must ＝ 一定要看完（給回饋用，沒有關掉的按鈕）；o.tag ＝ 左上角的字；o.end(host) ＝ 看完以後放什麼 */
  function movie(k, o) { o = o || {}; var w = W[k]; if (!w) return; var L = LN(w.c), fx = w.ok !== 0 && w.fx != null, p = phOf(w);
    ov('<div class="stg"><div class="cam">' + (fx ? '' : media(w).replace('<img ', '<img class="f" ')) + '</div><div class="b1"></div><div class="b2"></div><div class="ti"><small>A FILM BY ' + esc(String(w.c.nm).toUpperCase()) + '</small><h1 style="font-size:min(clamp(70px,17vh,190px),' + Math.round(148 / Math.max(4, w.c.pnm.length)) + 'vw)">' + esc(w.c.pnm) + '</h1><p>' + pi(w.c.pet) + ' ' + esc(L[0].en) + '</p></div><div class="sb"></div></div>' + (o.tag ? '<div class="wt">' + o.tag + '</div>' : '') + (o.must ? '' : '<button class="xx" data-x="1">✖ 關掉</button>'));
    var me = GEN, cam = $('.stg .cam'), ready = 0, wait = 0; recs(w.vo === 0 ? [] : (w.m || []), function () { ready = 1; }); WL_.end = 0;
    if (fx) later(function () { if (me === GEN) STOPFX = FX3.play(cam, { pet: pi(w.c.pet), img: p ? 'ph/' + p[0] : '', name: w.c.pnm, k: w.fx, seed: w.sd }); }, 2100);
    var n = 1; later(function nx() { if (me !== GEN) return; if (!ready && wait++ < 20) return later(nx, 200); if (n > 6) return later(end, 600); var x = L[n], s = srcOf(w, n, x.en), b = $('.stg .sb'); b.innerHTML = '<div>' + gl(x.t) + '</div>'; cam.style.webkitTransform = cam.style.transform = CAM[(n - 1) % 6]; var v = $('.stg .vo'); if (s && s[2] && !v) { v = document.createElement('div'); v.className = 'vo'; v.textContent = '🎤 ' + w.c.nm + ' 自己的聲音'; $('.stg').appendChild(v); } else if (v && !(s && s[2])) v.remove(); read(x.en, b, s, function () { n++; later(nx, 1100); });   /* 每一句唸完多停 1.1 秒：看得完英文和中文 */ }, 3000);
    function end() { if (me !== GEN) return; $('.stg .sb').innerHTML = ''; var v = $('.stg .vo'); if (v) v.remove(); var d = document.createElement('div'); d.className = 'en'; d.innerHTML = '<div class="pol"><div class="im">' + avs(k).map(big).join('') + '<div>' + media(w) + '</div></div><div class="sn"><span>' + esc(w.c.nm) + ' & ' + esc(w.c.pnm) + '</span><span class="h">❤ ' + nH(k) + '</span></div></div>' + (o.end ? o.end : '<div class="row"><button class="bg b" data-mv="' + esc(k) + '">🔁 再看一次</button>' + (mine(k) ? '' : OPEN && !given(k) ? '<button class="bg" data-gv="' + esc(k) + '">💌 給回饋</button>' : '<button class="bg" data-lv="' + esc(k) + '">❤ 喜歡</button>') + '<button class="bg b" data-nx="1">下一部 ⌄</button></div>'); $('.stg').appendChild(d); WL_.end = 1; if (o.done) o.done(); } }
  /* ── 💌 給回饋 ── */
  var G = null, MN = 0;
  function pickNext() { var now = Date.now(), c = Object.keys(W).filter(function (k) { return W[k] && W[k].c && !mine(k) && !given(k); }).map(function (k) { var a = FA[k] || {}, f = F[k] || {}, n = fbs(k).length; Object.keys(a).forEach(function (x) { if (ME.indexOf(x) < 0 && !f[x] && now - a[x] < 6e5) n++; }); return [n, hash(k, SEED), k]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); return c.length ? c[0][2] : ''; }
  function give(k) { if (!ls('r2man:' + ME[0])) { MN = 0; G = { k: k || '' }; return manner(); } k = k || pickNext(); if (!k) return ov('<div class="pg mid"><h1>⏳ 等同學的作品</h1><p>' + (nGiven() ? '你已經看完現在全部的作品了。<br>' : '') + '同學寫完短文，作品就會出現。</p><button class="bg b" data-x="1">📱 回動態牆</button></div>');
    G = { k: k, h: [0, 0, 0, 0, 0], s: [], w: -1, st: 0 }; try { LDB.set(R('r2fa/' + k + '/' + ME[0]), Date.now()); } catch (e) {}
    movie(k, { must: 1, tag: '第 ' + Math.min(3, nGiven() + 1) + '／3 部　先看完，再給回饋', end: '<div class="row"><button class="bg b" data-g="re">🔁 再看一次</button><button class="bg go" data-g="0">💌 給 ' + esc(W[k].c.nm) + ' 回饋</button></div>' }); }
  /* 第一次給回饋以前：3 條禮貌，一條一頁 */
  function manner() { var P = [['先看完，再說話', '看完整部影片，才可以給回饋。', '<div class="ph3"><img src="ph/dog_p1.jpg" alt=""><div class="br"><u></u></div></div><div class="lk3" style="position:relative"><span class="b">💌</span><span class="a">🔒</span></div>'],
      ['說作品，不說人', '「聲音很清楚」是說作品，可以。「你很奇怪」是說人，不可以。', '<div class="bb y"><u>✔</u>' + say1(STAR[3]) + '</div><div class="bb n"><u>✖</u><span>你很奇怪</span></div>'],
      ['先說優點，再鼓勵', '至少 2 句優點，再加 1 句「下次可以更好」。同學看不到你的名字，只有老師看得到。', '<div class="s3"><div>⭐ ' + say1(STAR[1]) + '</div><div>⭐ ' + say1(STAR[3]) + '</div><div>🌱 ' + say1(WISH[0]) + '</div></div>']], m = P[MN];
    ov('<div class="pg mid"><div class="stp">' + [0, 1, 2].map(function (i) { return '<span class="' + (i < MN ? 'dn' : i === MN ? 'on' : '') + '">' + (i + 1) + '</span>'; }).join('') + '</div><h1>' + m[0] + '</h1><div class="mn">' + m[2] + '</div><p>' + m[1] + '</p><button class="bg go" data-m="1" disabled>' + (MN < 2 ? '▶ 下一個' : '👌 我知道了，開始看') + '</button></div>'); later(function () { var b = $('[data-m]'); if (b) b.disabled = false; }, 3600); }
  function stepH(i) { return '<div class="stp">' + ['1 點亮愛心', '2 選優點', '3 鼓勵', '4 送出'].map(function (t, j) { return '<span class="' + (j < i ? 'dn' : j === i ? 'on' : '') + '">' + t + '</span>'; }).join('') + '</div>'; }
  function gstep(i, p) { G.st = i; G.p = p || 0; var nm = esc(W[G.k].c.nm), h = stepH(i);
    if (i === 0) h += '<h1>' + nm + ' 做到了哪些？<em>點亮愛心</em></h1><div class="hts">' + HEART.map(function (x, j) { return '<button class="ht' + (G.h[j] ? ' on' : '') + '" data-h="' + j + '"><span class="i">' + x[0] + '</span><span>' + x[1] + '</span>' + IC.h + '</button>'; }).join('') + '</div><button class="bg go" data-g="1" disabled>下一步 ▶</button>';
    if (i === 1) h += '<h1>⭐ 至少 選2句 <em>優點</em></h1><div class="sts keepsp" style="' + sty() + '">' + page(STAR, 's').map(function (j) { return '<button data-s="' + j + '" class="' + (G.s.indexOf(j) >= 0 ? 'on' : '') + '">' + say1(STAR[j]) + '</button>'; }).join('') + '</div><div class="row"><button class="bg b" data-g="0">◀ 上一步</button>' + more(STAR) + '<button class="bg go" data-g="2" disabled>下一步 ▶</button></div>';
    if (i === 2) h += '<h1>🌱 選1句，鼓勵同學：<em>下次可以更好</em></h1><div class="sts w keepsp" style="' + sty() + '">' + page(WISH, 'w').map(function (j) { return '<button data-w="' + j + '" class="' + (G.w === j ? 'on' : '') + '">' + say1(WISH[j]) + '</button>'; }).join('') + '</div><div class="row"><button class="bg b" data-g="1">◀ 上一步</button>' + more(WISH) + '<button class="bg go" data-g="3" disabled>下一步 ▶</button></div>';
    if (i === 3) h += letterH({ h: G.h.join(''), s: G.s, w: G.w }, '給 ' + nm + ' 的信') + '<p>同學看不到你的名字，只有老師看得到。</p><div class="row"><button class="bg b" data-g="2">◀ 改一改</button><button class="bg go" data-g="send">💌 送出</button></div>';
    ov('<div class="pg mid">' + h + '</div>'); gchk(); fit(); }
  /* 句子頁：放不下 ＝ 字一點一點縮（最小 24 px），按鈕一定看得到 */
  function fitP() { var p = $('#ov .pg'), z = 1; if (!p) return; while (p.scrollHeight > p.clientHeight + 1 && z > .68) { z -= .03; p.style.setProperty('--z', z.toFixed(2)); } }
  function fit() { var p = $('#ov .pg'), t = $('.sts', p); if (!t) return fitP(); var f = parseFloat(getComputedStyle($('button', t)).fontSize), m = 128, n = 0; while (p.scrollHeight > p.clientHeight + 1 && n++ < 24) { f = Math.max(24, f - 1); m -= 5; A$('button', t).forEach(function (b) { b.style.fontSize = f + 'px'; b.style.minHeight = Math.max(64, m) + 'px'; }); if (f <= 24 && m < 64) break; } }
  function tall() { return document.body.classList.contains('tall'); }
  function wide() { return window.innerWidth >= 1500; }
  function per() { return tall() ? 10 : wide() ? 12 : 8; }
  function sty() { return '--c:' + (wide() ? 3 : 2) + ';--f:' + (tall() ? '2.7vh' : wide() ? '3.6vh' : '4vh'); }
  function page(L, t) { var o = L.map(function (x, i) { return i; }).sort(function (a, b) { return hash(G.k + ME[0] + t + a) - hash(G.k + ME[0] + t + b); }), n = per(); return o.slice((G.p || 0) * n, (G.p || 0) * n + n); }
  function more(L) { var n = Math.ceil(L.length / per()); return n < 2 ? '' : '<button class="bg b" data-pg="' + (((G.p || 0) + 1) % n) + '">🔄 更多句子 ' + ((G.p || 0) + 1) + '／' + n + '</button>'; }
  function gchk() { var b = $('.pg [data-g="' + (G.st + 1) + '"]'); if (!b) return; b.disabled = !(G.st === 0 ? G.h.some(Boolean) : G.st === 1 ? G.s.length >= 2 : G.w >= 0); if (G.st === 1) b.textContent = G.s.length >= 2 ? '下一步 ▶' : '再選 ' + (2 - G.s.length) + ' 句'; }
  function letterH(v, to) { return '<div class="ltr keepsp"><div class="to">💌 ' + to + '</div><div class="hs">' + HEART.map(function (x, i) { return String(v.h || '').charAt(i) === '1' ? '<span>' + x[1] + '</span>' : ''; }).join('') + '</div><div class="ss' + ((v.s || []).length > 3 ? ' n4' : '') + '">' + (v.s || []).map(function (i) { return STAR[i] ? '<button class="s" data-say="s' + i + '"><u>⭐</u>' + say1(STAR[i]) + '</button>' : ''; }).join('') + '</div>' + (WISH[v.w] ? '<button class="s w" data-say="w' + v.w + '"><u>🌱</u>' + say1(WISH[v.w]) + '</button>' : '') + '</div>'; }
  function send() { var k = G.k, v = { m: ME.slice(), h: G.h.join(''), s: G.s.slice(), w: G.w, t: Date.now() }; F[k] = F[k] || {}; F[k][ME[0]] = v; LDB.must('PUT', R('r2f/' + k + '/' + ME[0]), v); try { LDB.del(R('r2fa/' + k + '/' + ME[0])); } catch (e) {} var n = nGiven(), nm = esc(W[k].c.nm), last = n >= 3; burst(window.innerWidth / 2, window.innerHeight * .55, 18);
    ov('<div class="pg mid"><div class="fe"><i class="ev"></i></div><h1>💌 送給 ' + nm + ' 了！</h1><div class="stp" style="font-size:clamp(28px,4vh,40px)">' + [1, 2, 3].map(function (i) { return '<span class="' + (i <= n ? 'dn' : '') + '">' + (i <= n ? '✔' : i) + '</span>'; }).join('') + '</div><p>' + (last ? '謝謝你用心看完 3 位同學的作品！' : '再看 ' + (3 - n) + ' 位同學的作品。') + '</p><div class="row">' + (last ? '<button class="bg b" data-x="1">📱 回動態牆</button>' + (myWorks().length ? '<button class="bg go" data-b="1">📬 看我收到的</button>' : '') : '<button class="bg go" data-gn="1">▶ 看下一部</button>') + '</div></div>'); G = null; }
  /* ── 📬 收到的信＋📊 作品分析 ── */
  function box() { var L = letters(), my = myWorks(); if (!my.length) return toast('🐾 寫完短文，才會收到同學的信'); 
    ov('<div class="pg mid"><h1>' + (L.length ? '📬 你收到 <em>' + L.length + '</em> 封信' : '📬 還沒有收到信') + '</h1>' + (L.length ? '<div class="evs">' + L.slice(-8).map(function (x) { var i = L.indexOf(x); return '<button class="ev' + (x.v.r != null ? ' op' : '') + '" data-ev="' + i + '" aria-label="第 ' + (i + 1) + ' 封"></button>'; }).join('') + '</div><p>' + (unread() ? '點信封，一封一封打開。' : '全部看完了！') + '</p>' : '<p>同學看完你的影片，就會寄信給你。</p>') + '<div class="row"><button class="bg b" data-x="1">📱 回動態牆</button><button class="bg' + (L.length && !unread() ? ' go' : ' b') + '" data-an="1">📊 作品分析</button></div></div>'); }
  function openEv(i, b) { var x = letters()[i]; if (!x) return; b.classList.add('go'); later(function () { var nm = esc(W[x.k].c.nm); ov('<div class="pg mid">' + letterH(x.v, '給 ' + nm + ' 的信') + (x.v.r == null ? '<p>看完了，回一句：</p><div class="row">' + REPLY.map(function (r, j) { return '<button class="bg' + (j ? ' b' : '') + '" data-rp="' + j + '" data-i="' + i + '">' + r[2] + ' ' + say1(r) + '</button>'; }).join('') + '</div>' : '<div class="row"><p>你回了：' + REPLY[x.v.r][2] + ' ' + esc(wsEn(REPLY[x.v.r][1])) + '</p><button class="bg b" data-b="1">◀ 回信箱</button></div>') + '</div>'); burst(window.innerWidth / 2, window.innerHeight * .3, 8 ); }, 520); }
  function reply(i, j) { var x = letters()[i]; if (!x) return; F[x.k][x.id].r = j; LDB.patch(R('r2f/' + x.k + '/' + x.id), { r: j, rt: Date.now() }); read('', null, webAud(wsEn(REPLY[j][1])), function () { if (unread()) box(); else analyse(); }); }
  /* 分析：打字、錄音的真數字（rooms/9班/r2d/5碼/時間）；只跟自己的第一篇比 */
  function avg(a) { a = a.filter(function (x) { return x != null && !isNaN(x); }); return a.length ? Math.round(a.reduce(function (s, x) { return s + (+x); }, 0) / a.length) : null; }
  function five(d) { var t = (d.ty && d.ty.ln) || [], s = (d.sp && d.sp.ln) || [], c = d.ch || {}, x = ['pet', 'col', 'lk', 'cn'].filter(function (k) { return isX(k, c[k]); }).length; t = Array.isArray(t) ? t : Object.keys(t).map(function (k) { return t[k]; }); s = Array.isArray(s) ? s : Object.keys(s).map(function (k) { return s[k]; });
    return { v: [avg(t.map(function (q) { return q.acc; })), avg(t.map(function (q) { return q.spd; })), avg(s.map(function (q) { return q.pr; })), avg(s.map(function (q) { return q['in']; })), 60 + x * 10], x: x, t: t, s: s, ch: c }; }
  function analyse(id) { id = id || ME[0]; ov('<div class="pg mid"><h1>📊 作品分析</h1><p>讀取中…</p></div>'); var me = GEN; LDB.get(R('r2d/' + id)).then(function (v) { if (me === GEN) draw(v || {}, id); }, function () { if (me === GEN) draw({}, id); }); }
  function draw(v, id) { var K = Object.keys(v).filter(function (k) { return v[k] && v[k].ch; }).sort(function (a, b) { return (v[a].t || 0) - (v[b].t || 0); }); if (!K.length) return ov('<div class="pg mid"><h1>📊 作品分析</h1><p>還沒有打字和錄音的紀錄。<br>寫完一篇短文就有了。</p><button class="bg b" data-x="1">📱 回動態牆</button></div>');
    var a = five(v[K[K.length - 1]]), b = K.length > 1 ? five(v[K[0]]) : null, NM = ['✍️ 打字正確', '⚡ 打字速度', '🎤 發音', '🎵 語調', '📚 新的字'], L = LN(a.ch), bs = a.s.filter(function (q) { return L[q.n]; }).sort(function (p, q) { return q.tot - p.tot; }), bt = a.t.filter(function (q) { return L[q.n] && q.n; }).sort(function (p, q) { return q.tot - p.tot; }), lo = bs[bs.length - 1], hot = function (n, W2) { return gl(L[n].t.map(function (t) { return [t[0], t[1], (W2 || []).some(function (z) { return akey(z).replace(/[^a-z']/g, '') === akey(t[0]).replace(/[^a-z']/g, ''); }) ? 'hot' : '']; })); };
    var ht = [0, 0, 0, 0, 0], N = 0; letters().forEach(function (x) { N++; for (var i = 0; i < 5; i++) if (String(x.v.h).charAt(i) === '1') ht[i]++; });
    var two = ME.length > 1 ? '<div class="row">' + ME.map(function (m, i) { return '<button class="bg' + (m === id ? '' : ' b') + '" data-an="' + m + '">' + ['🅰', '🅱'][i] + ' ' + m + '</button>'; }).join('') + '</div>' : '';
    ov('<div class="pg mid ana"><h1>📊 作品分析</h1>' + two + '<div class="an keepsp"><div class="bx"><h2>' + (b ? '這一篇，跟自己的第一篇比' : '這一篇的數字') + '</h2><div class="br5">' + a.v.map(function (q, i) { var f = b && b.v[i], up = q != null && f != null ? q - f : null; return i === 4 ? '<span>' + NM[i] + '</span><span class="t"><u data-w="' + a.x * 25 + '"></u></span><b>' + a.x + ' 個</b><span class="u">' + (b && a.x > b.x ? '⬆ 多 ' + (a.x - b.x) : '') + '</span>' : '<span>' + NM[i] + '</span><span class="t"><u data-w="' + (q || 0) + '"></u>' + (f != null ? '<s style="left:' + Math.min(99, f) + '%"></s>' : '') + '</span><b>' + (q == null ? '—' : q) + '</b><span class="u">' + (up > 0 ? '⬆ 多 ' + up : '') + '</span>'; }).join('') + '</div>' + (b ? '<div style="font-size:21px;font-weight:700"><span style="color:#FFD23F">┃</span> ＝ 第一篇</div>' : '<div style="font-size:21px;font-weight:700">再寫第二篇，就看得到自己進步多少。</div>') + (N ? '<h2>❤ 同學點亮的（' + N + ' 位）</h2><div class="br5" style="grid-template-columns:auto 1fr auto">' + HEART.map(function (x, i) { return '<span>' + x[0] + ' ' + x[1] + '</span><span class="t"><u style="background:#FF2D55" data-w="' + Math.round(ht[i] / N * 100) + '"></u></span><b>' + ht[i] + '</b>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="bx"><h2>你最棒的 2 件事</h2>' + (bs[0] ? '<div class="gd">🎤 這一句唸得最清楚（' + bs[0].tot + ' 分）<br>' + gl(L[bs[0].n].t) + '</div>' : '') + (bt[0] ? '<div class="gd">✍️ 這一句打得最好（' + bt[0].tot + ' 分）<br>' + gl(L[bt[0].n].t) + '</div>' : '') + '<h2>下一步，練這 1 件事</h2>' + (lo && lo !== bs[0] ? '<div class="gd n">🎤 這一句再聽一次、再唸一次' + ((lo.weak || []).length ? '，注意黃色的字' : '') + '<br>' + hot(lo.n, lo.weak) + '</div>' : '<div class="gd n">🎤 把 6 句都錄完，就看得到要練哪一句。</div>') + '</div></div><div class="row"><button class="bg b" data-b="1">📬 我收到的信</button><button class="bg b" data-x="1">📱 回動態牆</button></div></div>');
    setTimeout(function () { A$('.br5 u').forEach(function (u) { u.style.width = Math.min(100, +u.getAttribute('data-w')) + '%'; }); }, FAST ? 0 : 120); }
  /* ── 選分身、影片的聲音（自己的作品，點自己的頭像）── */
  function pickAv(k) { var i = Math.max(0, (W[k].m || []).indexOf(ME[0])), now = avOf(k, i);
    ov('<div class="pg mid"><h1>選你的分身</h1><div class="avg">' + AVW.concat(AVP).map(function (a) { return '<button data-av="' + a + '" data-k="' + esc(k) + '" data-i="' + i + '" class="' + (a === now ? 'on' : '') + '"><img src="wl/av/' + a + '.webp" alt=""></button>'; }).join('') + '</div><div class="row"><button class="bg b" data-vo="' + esc(k) + '">' + (W[k].vo === 0 ? '🔊 影片：電腦的聲音' : '🎤 影片：我的聲音') + '</button><button class="bg" data-x="1">✔ 好了</button></div></div>'); }
  /* ── 按鈕 ── */
  $('#ov').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; var g = function (a) { return b.getAttribute(a); }, v;
    if (g('data-x')) return shut(); if (g('data-nx')) { shut(); return to(CUR + 1); } if (g('data-mv')) return movie(g('data-mv')); if (g('data-gv')) return give(g('data-gv')); if (g('data-gn')) return give();
    if (g('data-lv')) { var r = b.getBoundingClientRect(); like(g('data-lv'), true, r.left + r.width / 2, r.top); b.textContent = '❤ 已經喜歡'; b.disabled = true; var s = $('.pol .h'); if (s) s.textContent = '❤ ' + nH(g('data-lv')); return; }
    if (g('data-m')) { if (MN < 2) { MN++; return manner(); } ls('r2man:' + ME[0], '1'); if (ME[1]) ls('r2man:' + ME[1], '1'); return give(G && G.k); }
    if ((v = g('data-g')) !== null) { if (v === 're') return give(G.k); if (v === 'send') return send(); return gstep(+v); }
    if ((v = g('data-pg')) !== null) return gstep(G.st, +v);
    if ((v = g('data-h')) !== null) { G.h[v] = G.h[v] ? 0 : 1; b.classList.toggle('on', !!G.h[v]); return gchk(); }
    if ((v = g('data-s')) !== null) { v = +v; var at = G.s.indexOf(v); if (at >= 0) G.s.splice(at, 1); else { if (G.s.length >= 5) return toast('⭐ 最多 5 句'); G.s.push(v); one(b, STAR[v]); } b.classList.toggle('on', at < 0); return gchk(); }
    if ((v = g('data-w')) !== null) { G.w = +v; A$('.sts button').forEach(function (x) { x.classList.toggle('on', x === b); }); one(b, WISH[v]); return gchk(); }
    if ((v = g('data-say')) !== null) return one(b, (v.charAt(0) === 's' ? STAR : WISH)[+v.slice(1)]);
    if (g('data-b')) return box(); if ((v = g('data-an')) !== null) return analyse(okId(v) ? v : ''); if ((v = g('data-ev')) !== null) return openEv(+v, b); if ((v = g('data-rp')) !== null) return reply(+g('data-i'), +v);
    if ((v = g('data-av')) !== null) { var k = g('data-k'), i = +g('data-i'), L = avs(k); L[i] = v; W[k].av = L; LDB.patch(R('r2/' + k), { av: L }); A$('.avg button').forEach(function (x) { x.classList.toggle('on', x === b); }); A$('.cd').forEach(function (c) { if (c.getAttribute('data-k') === k) $('.avs', c).outerHTML = avH(k); }); return; }
    if ((v = g('data-vo')) !== null) { W[v].vo = W[v].vo === 0 ? 1 : 0; LDB.patch(R('r2/' + v), { vo: W[v].vo }); b.textContent = W[v].vo === 0 ? '🔊 影片：電腦的聲音' : '🎤 影片：我的聲音'; return; }
    if ((v = g('data-ci')) !== null) return cine(+v); });
  function one(b, o) { quiet(); A$('.gw.say').forEach(function (x) { x.classList.remove('say'); }); read(wsEn(o[1]), b, webAud(wsEn(o[1]))); }
  /* ── 🎬 全班影展（老師大螢幕）：一部接一部；⏸ 停在這一部、⏭ 下一部 ── */
  var CI = 0, PAU = 0, CO = [];
  function cine(i) { if (!CO.length) CO = ORD.slice(); if (!CO.length) return; CI = (i + CO.length) % CO.length; PAU = 0; movie(CO[CI], { tag: '🎬 ' + (CI + 1) + '／' + CO.length, end: '<div></div>', done: function () { later(function nx() { if (PAU) return later(nx, 500); cine(CI + 1); }, 5200); } });
    var x = $('#ov .xx'); if (x) x.remove(); var c = document.createElement('div'); c.className = 'ctl'; c.innerHTML = '<button data-ci="' + (CI - 1) + '">⏮ 上一部</button><button id="cpa">⏸ 停在這裡</button><button data-ci="' + (CI + 1) + '">⏭ 下一部</button><button data-x="1">✖ 結束</button>'; $('#ov').appendChild(c); $('#cpa').onclick = function (e) { e.stopPropagation(); PAU = PAU ? 0 : 1; this.textContent = PAU ? '▶ 繼續' : '⏸ 停在這裡'; }; }
  /* ── 開始 ── */
  /* 從任務地圖按進來：?give=1 ＝ 馬上看第一部；?box=1 ＝ 馬上看收到的信（作品、回饋、開關三個都到了才開） */
  function auto() { if (boot.g || SHOW || !GOT0 || !boot.f || !/[?&](give|box)=1/.test(Q)) return; if (/box=1/.test(Q)) { boot.g = 1; return box(); } if (!boot.o) return; boot.g = 1; if (OPEN && nGiven() < 3) ov('<div class="pg mid"><h1>💌 看 3 位同學的影片，給回饋</h1><div class="stp" style="font-size:clamp(28px,4vh,40px)">' + [1, 2, 3].map(function (i) { var n = nGiven(); return '<span class="' + (i <= n ? 'dn' : i === n + 1 ? 'on' : '') + '">' + (i <= n ? '✔' : i) + '</span>'; }).join('') + '</div><button class="bg go" data-gn="1">▶ 開始看第 ' + (nGiven() + 1) + ' 部</button><button class="bg b" data-x="1">📱 先逛動態牆</button></div>'); }
  function boot() { size(); if (SHOW) { var hb = $('#top a'); hb.href = 'teacher.html?wall=1'; hb.textContent = '⬅ 老師專區'; } else if (/[?&]my=1/.test(Q)) { var hm = $('#top a'); hm.textContent = '🗺 下一個任務'; hm.className = 'tb hot'; } window.addEventListener('resize', size); window.addEventListener('orientationchange', function () { setTimeout(size, 300); });
    ME = SHOW ? [] : who(); CLS = SHOW || (ME[0] ? ME[0].slice(0, 3) : ''); paint();
    if (!CLS) { $('#feed').innerHTML = '<div class="empty"><span>🔑</span>請先登入<a class="bg" href="index.html">🗺 去任務地圖登入</a></div>'; return; }
    if (!LDB.on()) { $('#feed').innerHTML = '<div class="empty"><span>📶</span>連不到作品</div>'; return; }
    LDB.poll(R('r2'), 15000, function (v) { W = v || {}; GOT0 = 1; paint(); if (SHOW && !boot.s && ORD.length) { boot.s = 1; $('#tg').innerHTML = '<button class="tb hot pu" id="bC">🎬 開始全班影展（' + ORD.length + ' 部）</button>'; $('#bC').onclick = function () { cine(0); }; } auto(); });
    LDB.poll(R('r2h'), 9000, function (v) { H = v || {}; nums(); });
    LDB.poll(R('r2f'), 9000, function (v) { v = v || {}; ME.forEach(function (m) { Object.keys(F).forEach(function (k) { if (F[k][m] && !(v[k] || {})[m]) { v[k] = v[k] || {}; v[k][m] = F[k][m]; } }); }); F = v; boot.f = 1; nums(); if (!$('.ov.on')) top(); auto(); });
    if (!SHOW) { LDB.poll(R('r2fa'), 20000, function (v) { FA = v || {}; }); LDB.poll('rooms/9000/r2fb/' + CLS, 8000, function (v) { var o = v ? 1 : 0; if (o !== OPEN) { OPEN = o; top(); if (o && boot.o && !$('.ov.on')) toast('💌 老師打開「給回饋」了！'); } boot.o = 1; auto(); }); }
    if (!SHOW && !ls('wl_hint')) { ls('wl_hint', '1'); setTimeout(function () { if (ORD.length > 1 && !$('.ov.on') && CUR === 0) { var h = document.createElement('div'); h.id = 'hint'; h.innerHTML = '<span>👆</span>往上滑，看下一部'; $('#app').appendChild(h); setTimeout(function () { h.remove(); }, 5200); } }, 1500); } }
  window.WL_ = { end: 0, W: function () { return W; }, F: function () { return F; }, ord: function () { return ORD; }, cur: function () { return CUR; }, me: function () { return ME; }, open: function () { return OPEN; }, movie: movie, give: give, box: box, analyse: analyse, pickNext: pickNext, shut: shut, to: to, G: function () { return G; }, letters: letters, cine: cine, ci: function () { return CI; }, srcOf: srcOf, LN: LN, AU: AU };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
