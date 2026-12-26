/* review2/_sel149.js — 2026-12-24 第一百四十九次（老師：「學生 的 自拍照 和 寵物 合照 的 影像，只 上傳 到 老師 Review 2 專區，需要 輸入 老師 的 密碼 才 能夠 打開」）。只寫 ES5。
 * 學生 這 一邊（story.html）：短文 送出 ➜〔🗺 回 任務 地圖〕先 問 一次「📷 跟 Coco 合照」（可以 不 拍；拍 不到、傳 不到 都 不會 擋住 下一個 任務）。
 * 保護（照片 是 個資、肖像）：
 *   ① 一 拍完 就 在 平板 上 鎖（每 一張 一把 新 的 AES 鑰匙，再 用 老師 的 公開 鑰匙 RSA-OAEP 鎖 起來）➜ 才 上傳；Firebase 裡 只 有 看不懂 的 亂碼，連 號碼、班級 誰 拍 的 都 鎖 在 裡面。
 *   ② 打開 的 鑰匙 只 在 老師 的 成績 伺服器（Apps Script 指令碼 屬性 PHOTOK），要 老師 密碼 才 給（a:'phk'）。網頁、GitHub、Firebase、平板 都 沒有。
 *   ③ 平板 不 留 照片：沒 網路 ＝ 只 留「鎖 好 的 亂碼」，之後 自己 補 送。不 放 作品牆。
 *   ④ 老師 還 沒 打開 過 照片 專區（沒有 鑰匙）、老師 關掉、伺服器 還 沒 更新 ＝ 學生 完全 看不到 這 一步。
 * 量測：window.__R2PHK ＝ {pub, on}（不 連 伺服器）。
 * 2026-12-26 第一百五十次（老師 訊息 72：自拍 可以 用 手指 移動、畫筆、裝飾 相框、「或自己的戰士圖與寵物的合照」）：拍完／選好戰士 ➜ 🎨 deco/（DECO.open）裝飾 ➜ 送出。
 *   📸 自拍＋寵物 ＝ 照舊 上鎖，只有老師看得到。
 *   ⚔️ 戰士＋寵物 ＝ 沒有真的臉，可以放進自己的影片（動態牆）；學生可以用畫筆寫任何字 ➜ 老師在專區按〔✅ 同意〕以後同學才看得到（AI 的設計）。
 *      圖 rooms/9班/r2k/作品 ＝ {t, j}；作品 rooms/9班/r2/作品/dk ＝ {t, ok 0 等老師｜1 同意｜-1 不放, p 寵物照片檔名}；選的戰士（基本 16 位）也變成動態牆的分身。
 *   老師的照片專區沒有打開 ➜ 只藏自拍那一種，戰士版照樣可以做。 */
(function () {
  var C = window.crypto && crypto.subtle, PUB = '', KEYQ = 'r2phq', BUSY = 0, ST3 = null;
  function $(q) { return document.querySelector(q); }
  function b64(u) { var a = new Uint8Array(u), s = '', i; for (i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return btoa(s); }
  function un(s) { var b = atob(s), a = new Uint8Array(b.length), i; for (i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function utf(s) { return un(btoa(unescape(encodeURIComponent(s)))); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* 公開 鑰匙：背後 拿（最多 試 6 次），這 台 記住，下次 沒 網路 也 能 鎖 */
  function keyGet(n) { if (!C) return; if (window.__R2PHK) { PUB = window.__R2PHK.on ? window.__R2PHK.pub : ''; return; }
    var u = String(window.SCORE_URL || '').trim(); if (!u || !window.fetch) return;
    fetch(u + '?a=phk&t=' + Date.now()).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok) throw 0; PUB = j.pub && j.on ? String(j.pub) : ''; }).catch(function () { if (n > 0) setTimeout(function () { keyGet(n - 1); }, 8000); }); }
  /* 上鎖：{m:[號碼], t, nm, pn, pet, img} ➜ {v, k, i, d} */
  function lock(o) { var aes, iv = crypto.getRandomValues(new Uint8Array(12)), raw = crypto.getRandomValues(new Uint8Array(32)), d;
    return C.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt']).then(function (k) { aes = k; return C.encrypt({ name: 'AES-GCM', iv: iv }, aes, utf(JSON.stringify(o))); })
      .then(function (x) { d = b64(x); return C.importKey('spki', un(PUB), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']); })
      .then(function (k) { return C.encrypt({ name: 'RSA-OAEP' }, k, raw); }).then(function (x) { return { v: 1, t: Date.now(), k: b64(x), i: b64(iv), d: d }; }); }
  function qGet() { try { return JSON.parse(localStorage.getItem(KEYQ) || '[]') || []; } catch (e) { return []; } }
  function qSet(a) { try { if (a.length) localStorage.setItem(KEYQ, JSON.stringify(a)); else localStorage.removeItem(KEYQ); return true; } catch (e) { return false; } }
  function send() { var a = qGet(); if (BUSY || !a.length || !(window.LDB && LDB.on && LDB.on())) return; BUSY = 1; var x = a[0], base = 'rooms/9' + x.c + '/';
    var gone = function (ok) { BUSY = 0; if (!ok) return; qSet(qGet().filter(function (y) { return y.key !== x.key || (y.p || '') !== (x.p || ''); })); if (ST3) ST3(); if (qGet().length) send(); };
    /* 戰士合照：作品真的到了雲端才放上去（不然會多一篇空的作品）；還沒到 ➜ 排到最後，下一輪再試 */
    var later = function () { BUSY = 0; var q = qGet(); if (q.length > 1) qSet(q.slice(1).concat(q[0])); };
    if (x.p === 'r2k') { LDB.get(base + 'r2/' + x.key + '/t').then(function (t) { if (!t) return later(); return LDB.set(base + 'r2k/' + x.key, x.o).then(function (ok) { if (!ok) return later(); var m = { dk: x.dk }; if (x.av) m.av = x.av; return LDB.patch(base + 'r2/' + x.key, m).then(gone); }); }).then(null, later); return; }
    LDB.set(base + 'r2ph/' + x.key, x.o).then(gone, function () { BUSY = 0; }); }
  function put(ids, o) { var x = { c: String(ids[0]).slice(0, 3), key: Date.now().toString(36) + Math.random().toString(36).slice(2, 10), o: o }, a = qGet(); a.push(x); while (a.length > 1 && !qSet(a)) a.shift();
    if (!qSet(a)) return LDB.set('rooms/9' + x.c + '/r2ph/' + x.key, x.o); send(); return Promise.resolve(true); }
  /* 戰士合照：同一篇作品只留最新的一張 */
  function putK(o, dk, av) { var k = IDS.slice().sort().join('_'), x = { c: k.slice(0, 3), key: k, p: 'r2k', o: o, dk: dk, av: av }, a = qGet().filter(function (y) { return !(y.p === 'r2k' && y.key === k); }); a.push(x); while (a.length > 1 && !qSet(a)) a.shift(); if (!qSet(a)) { LDB.set('rooms/9' + x.c + '/r2k/' + k, o); LDB.patch('rooms/9' + x.c + '/r2/' + k, { dk: dk }); return; } send(); }

  var CSS = '#r2sel{position:fixed;inset:0;z-index:120;background:radial-gradient(circle at 50% 20%,#27306E,#070B1E 75%);color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,1.6vh,16px);padding:14px;text-align:center;overflow:auto}#r2sel.on{display:flex}' +
    '#r2sel h2{margin:0;font-size:clamp(28px,4.6vh,44px);color:#FFE38A;line-height:1.25}#r2sel p{margin:0;font-size:clamp(20px,2.9vh,28px);font-weight:800;line-height:1.5}#r2sel .sfl{background:rgba(43,203,108,.16);border:3px solid #2BCB6C;border-radius:20px;padding:10px 20px;max-width:760px}' +
    '#r2sel .sfb{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}#r2sel button{font:inherit;font-weight:900;font-size:clamp(23px,3.3vh,32px);min-height:72px;padding:8px 30px;border-radius:24px;border:0;color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 6px 0 #9A6B00}' +
    '#r2sel button.s2{background:#1B2757;color:#fff;box-shadow:none;border:3px solid #8FA4E8;font-size:clamp(20px,2.8vh,26px);min-height:64px}#r2sel button.g{background:linear-gradient(#7DF0A8,#2BCB6C);color:#04301A;box-shadow:0 6px 0 #14793C}#r2sel button[disabled]{opacity:.5}' +
    '#r2sel .sfv{position:relative;width:min(92vw,calc(62vh*4/3),900px);aspect-ratio:4/3;border-radius:26px;overflow:hidden;border:5px solid #FFD54A;background:#000;box-shadow:0 0 40px rgba(255,213,74,.45)}#r2sel .sfv video,#r2sel .sfv canvas{width:100%;height:100%;object-fit:cover;display:block}#r2sel .sfv video{transform:scaleX(-1)}' +
    '#r2sel .sfp{position:absolute;right:3%;bottom:4%;width:34%;aspect-ratio:1;border-radius:50%;border:6px solid #fff;object-fit:cover;box-shadow:0 6px 18px rgba(0,0,0,.5)}#r2sel .sfc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:min(40vh,300px);font-weight:900;color:#fff;text-shadow:0 0 30px #000,0 0 10px #000;pointer-events:none}' +
    '#r2sel .sfk{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}#r2sel button.sfc1{width:min(44vw,430px);min-width:270px;padding:12px 12px 14px;display:flex;flex-direction:column;align-items:center;gap:4px;background:#1B2757;color:#fff;border:4px solid #FFD54A;box-shadow:0 7px 0 #9A6B00;border-radius:28px}#r2sel button.sfc1.a{border-color:#FF7DB8;box-shadow:0 7px 0 #880E4F}#r2sel .sfc1 b{font-size:clamp(24px,3.4vh,32px);color:#FFE38A;line-height:1.3}#r2sel .sfc1 small{font-size:clamp(18px,2.5vh,23px);font-weight:800;line-height:1.35}' +
    '#r2sel .sfpv{position:relative;display:block;width:100%;height:clamp(170px,31vh,290px);border-radius:18px;overflow:hidden;background:#27306E center/cover}#r2sel .sfpv img{position:absolute;bottom:0;max-width:none}#r2sel .sfpv .h{height:98%;left:4%}#r2sel .sfpv .q{height:62%;right:4%}#r2sel .sfpv .q.rd{height:52%;width:auto;border-radius:50%;border:5px solid #fff;bottom:7%}#r2sel .sfpv svg{position:absolute;left:6%;bottom:0;height:88%;width:auto}#r2sel .sfpv u{position:absolute;left:3%;right:3%;top:5%;bottom:5%;pointer-events:none;background:linear-gradient(#fff,#fff) 0 0/34px 5px,linear-gradient(#fff,#fff) 0 0/5px 34px,linear-gradient(#fff,#fff) 100% 0/34px 5px,linear-gradient(#fff,#fff) 100% 0/5px 34px,linear-gradient(#fff,#fff) 0 100%/34px 5px,linear-gradient(#fff,#fff) 0 100%/5px 34px,linear-gradient(#fff,#fff) 100% 100%/34px 5px,linear-gradient(#fff,#fff) 100% 100%/5px 34px;background-repeat:no-repeat}#r2sel .sfpv i{position:absolute;right:5%;top:5%;font-style:normal;font-size:46px;line-height:1}#r2sel .sfv canvas{object-fit:contain}' +
    '#r2sel .sfl2{display:flex;align-items:center;gap:14px;justify-content:center;font-size:clamp(50px,9vh,90px)}.sflk{animation:sflk .8s cubic-bezier(.3,1.6,.5,1) both}@keyframes sflk{from{transform:scale(0) rotate(-40deg)}}' +
    '#r2selb{display:flex;align-items:center;justify-content:center;min-height:72px;width:min(100%,720px);margin:12px auto 0;border-radius:22px;border:0;font:inherit;font-weight:900;font-size:clamp(22px,3.1vh,30px);color:#fff;background:linear-gradient(#FF7DB8,#D81B60);box-shadow:0 6px 0 #880E4F}';
  var OV = null, MS = null, GO = null, IDS = [], TKN = 0;
  function stopCam() { if (MS) { try { MS.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { } MS = null; } }
  function el() { if (OV) return OV; var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); OV = document.createElement('div'); OV.id = 'r2sel'; document.body.appendChild(OV); return OV; }
  function done() { TKN++; stopCam(); if (window.DECO) DECO.end(); if (OV) { OV.className = ''; OV.innerHTML = ''; } ST3 = null; var g = GO; GO = null; if (g) g(); }
  function ids() { var a = (window.ST && ST.ids && ST.ids.length ? ST.ids : [window.SCID]).filter(function (x) { return /^\d{5}$/.test(String(x || '')); }); return a; }
  function petImg() { try { return window.R85 && R85.phUrl ? R85.phUrl(ST.ch, ST.seed) : ''; } catch (e) { return ''; } }
  function nm(k) { var c = window.ST && ST.ch || {}; return c[k] || ''; }
  function pn() { return nm('pnm') || nm('pet') || '寵物'; }
  function bt(q, f) { var b = $(q); if (b) b.onclick = f; }
  function sfOK() { return !!(C && PUB); }
  var AVW = ['b31', 'b32', 'b33', 'b34', 'b35', 'b36', 'g57', 'g58', 'g59', 'g60', 'g61', 'g62', 'g63', 'g64', 'g65', 'g66'], HERO = window.DCHERO || AVW;
  /* 寵物照片：自己那一張（剪好的；沒有剪好的 ➜ 圓形照片）➜ 同一種寵物的其他張 */
  function petL() { var own = petImg(), f = own.replace(/^ph\//, '').replace(/\.jpg$/, ''), cut = (window.R2CUT || {})[String(nm('pet')).replace(/ /g, '')] || [], L = []; if (own) L.push(cut.indexOf(f) >= 0 ? { u: 'cut/' + f + '.webp' } : { u: own, rd: 1 }); cut.forEach(function (x) { if (x !== f) L.push({ u: 'cut/' + x + '.webp' }); }); return L; }
  /* 戰士：戰神之路選的那一位（這台平板記得的）；沒有 ➜ 先給一位，再請學生自己選 */
  function mine() { var h = ''; try { h = localStorage.getItem('rp_hero') || ''; } catch (e) { } return HERO.indexOf(h) >= 0 ? h : ''; }
  function heroes0() { var s = (ST.seed || 1) >>> 0, a = mine() || AVW[s % 6], b = AVW[6 + s % 10]; return IDS.length > 1 ? [a, b === a ? AVW[7] : b] : [a]; }
  function bgAt(s) { var L = (window.DCBG || []); return L.length ? L[s % Math.min(8, L.length)].k : ''; }
  function mys() { var L = [], A = window.LS150; if (!A || !A.pairs) return L; IDS.forEach(function (id, i) { var w = A.pairs(i); if (w) L.push(w); }); return L; }
  /* 看分數的時候先把戰士、背景、寵物的圖抓好 ➜ 按〔合照〕馬上看得到（教室網路慢） */
  var PRE = [];
  function pre() { if (PRE.length) return; try { IDS = ids(); var b = bgAt(ST.seed || 1) || 'gala', P = petL()[0], L = heroes0().map(function (k) { return '../deco/hero/' + k + '.webp'; }); L.push('../deco/bg/' + b + '_t.jpg', '../deco/bg/' + b + '.jpg'); if (P) L.push(P.u); L.forEach(function (u) { var i = new Image(); i.src = u; PRE.push(i); }); } catch (e) { } }
  function open(go) { if (go) GO = go; IDS = ids(); var p = esc(pn()), two = IDS.length > 1, o = el(), P = petL()[0], h0 = heroes0()[0], pet = P ? '<img class="q' + (P.rd ? ' rd' : '') + '" src="' + P.u + '" alt="">' : ''; o.className = 'on';
    o.innerHTML = '<h2>📷 跟 ' + p + ' 拍一張合照！</h2><p>拍好可以畫畫、加相框和特效，也可以什麼都不加。</p><div class="sfk">' +
      (sfOK() ? '<button id="sfo" class="sfc1 a"><span class="sfpv" style="background-image:url(../deco/bg/park_t.jpg)"><svg viewBox="0 0 200 220"><g fill="rgba(255,255,255,.34)" stroke="#fff" stroke-width="5" stroke-dasharray="13 10" stroke-linejoin="round"><path d="M100 18c-34 0-56 25-56 60s23 64 56 64 56-29 56-64-22-60-56-60z"/><path d="M14 226c3-50 34-72 86-72s83 22 86 72z"/></g></svg><u></u>' + pet + '<i>📸</i></span><b>' + (two ? '我們自拍' : '我自拍') + '＋' + p + '</b><small>🔒 照片會鎖起來，只有老師看得到</small></button>' : '') +
      '<button id="sfh" class="sfc1 b"><span class="sfpv" style="background-image:url(../deco/bg/' + (bgAt(ST.seed || 1) || 'gala') + '_t.jpg)"><img class="h" src="../deco/hero/' + h0 + '.webp" alt="">' + pet + '<i>⚔️</i></span><b>' + (two ? '我們的戰士' : '我的戰士') + '＋' + p + '</b><small>🎬 放進影片，老師同意後同學看得到</small></button></div><div class="sfb"><button id="sfn" class="s2">不拍 ➜ 下一個任務</button></div>';
    bt('#sfo', cam); bt('#sfh', function () { deco('k', null); }); bt('#sfn', done); }
  /* 🎨 裝飾（共用 deco/）：me ＝ 自拍；k ＝ 戰士 */
  function deco(kind, me) { TKN++; var L = petL(), s = ST.seed || 1, now = 0; DECO.open({ root: '../', title: '🎨 裝飾我的照片', me: me, pet: L.length ? { L: L, i: 0, n: pn() } : null, hero: me ? [] : heroes0(), heroes: HL(), hroot: '../deco/hero/', bgs: window.DCBG || [], bg: me ? '' : bgAt(s), cap: [nm('nm'), nm('pnm')].filter(Boolean).join(' ❤ '), my: mys(), tab: !me && !mine() ? 'he' : 'mv', two: IDS.length > 1 && !me,
      cancel: function () { DECO.end(); open(); }, done: function (c, d) { DECO.hide(); prev(kind, c, d); } }); }
  function HL() { var h = mine(); return (h && AVW.indexOf(h) < 0 ? [h] : []).concat(AVW.filter(function (x) { return HERO.indexOf(x) >= 0; })); }
  function fail(t) { stopCam(); var o = el(); o.innerHTML = '<h2>📷 ' + t + '</h2><p>沒關係！可以再試一次，也可以換成你的戰士。</p><div class="sfb"><button id="sfo">🔁 再試一次</button><button id="sfi">📷 用平板的相機</button><button id="sfh" class="s2">⚔️ 換成我的戰士</button><button id="sfn" class="s2">不拍 ➜ 下一個任務</button></div><input id="sff" type="file" accept="image/*" capture="user" style="display:none">';
    $('#sfo').onclick = cam; $('#sfn').onclick = done; bt('#sfh', function () { deco('k', null); }); $('#sfi').onclick = function () { $('#sff').click(); };
    $('#sff').onchange = function () { var f = this.files && this.files[0]; if (!f) return; var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { shot(im, im.width, im.height, false); URL.revokeObjectURL(u); }; im.onerror = function () { fail('這張讀不到'); }; im.src = u; }; }
  function cam() { var my = ++TKN, o = el(); o.innerHTML = '<h2>⏳ 打開相機…</h2><p>跳出來問的時候，按〔允許〕</p><div class="sfb"><button id="sfn" class="s2">不拍 ➜ 下一個任務</button></div>'; $('#sfn').onclick = done;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { fail('這台打不開相機'); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false }).then(function (ms) { if (my !== TKN) { ms.getTracks().forEach(function (t) { t.stop(); }); return; }
      MS = ms; var pi = petImg(); o.innerHTML = '<h2>' + (IDS.length > 1 ? '兩個人都站進來 😊' : '看著鏡頭 😊') + '</h2><div class="sfv"><video autoplay playsinline muted></video>' + (pi ? '<img class="sfp" src="' + pi + '" alt="">' : '') + '<div class="sfc" id="sfc"></div></div><div class="sfb"><button id="sfs">📸 拍！</button><button id="sfn" class="s2">不拍 ➜ 下一個任務</button></div>';
      var v = o.querySelector('video'); v.srcObject = ms; var pl = v.play && v.play(); if (pl && pl.catch) pl.catch(function () { });
      $('#sfn').onclick = done; $('#sfs').onclick = function () { var b = this; if (!v.videoWidth) return; b.disabled = true; var n = 3; (function tick() { if (my !== TKN) return; var c = $('#sfc'); if (n > 0) { c.textContent = n--; setTimeout(tick, window.__R2ANIOK ? 60 : 800); return; } c.textContent = ''; shot(v, v.videoWidth, v.videoHeight, true); })(); }; })
      .catch(function () { if (my === TKN) fail('相機打不開'); }); }
  /* 拍好 ➜ 960✕720（只有自拍；寵物、名字在裝飾工具裡，可以自己移動）*/
  function shot(src, w, h, mir) { var W = 960, H = 720, c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'), r = Math.max(W / w, H / h); x.save(); if (mir) { x.translate(W, 0); x.scale(-1, 1); } x.drawImage(src, (W - w * r) / 2, (H - h * r) / 2, w * r, h * r); x.restore(); stopCam(); el().innerHTML = '<h2>🎨</h2>'; deco('me', c); }
  function prev(kind, c, d) { var o = el(), me = kind === 'me'; o.className = 'on'; o.innerHTML = '<h2>' + (me ? '這張好嗎？' : '✨ 完成了！') + '</h2><div class="sfv"></div><div class="sfb"><button id="sfy" class="g">' + (me ? '✅ 送給老師 🔒' : '✅ 放進我的影片') + '</button><button id="sfe" class="s2">🎨 再改一下</button>' + (me ? '<button id="sfa" class="s2">🔁 重拍</button>' : '') + '<button id="sfn" class="s2">' + (me ? '不送' : '不放') + ' ➜ 下一個任務</button></div>'; o.querySelector('.sfv').appendChild(c);
    bt('#sfe', function () { DECO.back(); }); bt('#sfa', function () { DECO.end(); cam(); }); bt('#sfn', done);
    bt('#sfy', function () { var b = $('#sfy'), img = ''; b.disabled = true; b.textContent = me ? '🔒 上鎖中…' : '📮 送出中…'; try { img = c.toDataURL('image/jpeg', .82); } catch (e) { fail('這張存不到'); return; }
      if (!me) { var L = (d && d.heroes) || [], av = {}, n = 0, P = petL()[(d && d.pet) || 0]; L.forEach(function (h, i) { if (AVW.indexOf(h) >= 0 && i < IDS.length) { av[i] = h; n = 1; } }); putK({ t: Date.now(), j: img }, { t: Date.now(), ok: 0, p: P && d && d.pet >= 0 ? P.u.replace(/^.*\//, '').replace(/\.\w+$/, '') : '' }, n ? av : null); DECO.end(); ok3(kind); return; }
      lock({ m: IDS, t: Date.now(), nm: nm('nm'), pn: nm('pnm'), pet: nm('pet'), img: img }).then(function (z) { c.width = c.height = 1; img = ''; DECO.end(); return put(IDS, z); }).then(function () { try { IDS.forEach(function (i) { localStorage.setItem('r2ph1:' + i, '1'); }); } catch (e) { } ok3(kind); }, function () { fail('沒有鎖好'); }); }); }
  function ok3(kind) { var o = el(), my = ++TKN, me = kind === 'me'; o.innerHTML = '<div class="sfl2"><span class="sflk">' + (me ? '🔒' : '🎬') + '</span></div><h2>' + (me ? '✅ 照片鎖好了！' : '✅ 放進你的影片了！') + '</h2><p>' + (me ? '只有老師看得到。平板沒有留下照片。' : '老師看過以後，同學也看得到。') + '</p><p id="sfst"></p><div class="sfb"><button id="sfg">🗺 回任務地圖 ➜ 🔓 下一個任務</button></div>';
    ST3 = function () { var s = $('#sfst'); if (s) s.textContent = qGet().length ? '📶 等有網路，會自己送' : '📮 已經送到老師的專區'; }; ST3(); setTimeout(function () { if (ST3) ST3(); }, 2500); $('#sfg').onclick = done; setTimeout(function () { if (my === TKN && GO) done(); }, window.__R2ANIOK ? 2500 : 6000); }
  /* 接 上 評分 頁：〔📷 合照〕按鈕＋第一次 按〔🗺 回 任務 地圖〕先 問 */
  function ready() { return !!(window.DECO && window.ST && ST.ch && ids().length); }
  function hook() { var mb = document.getElementById('r2mback'); if (!mb) return; if (ready() && !document.getElementById('r2selb')) { el(); var b = document.createElement('button'); b.id = 'r2selb'; b.textContent = '📷 跟 ' + pn() + ' 合照＋🎨 裝飾'; b.onclick = function () { mb.__s = 1; open(null); }; mb.parentNode.insertBefore(b, mb); pre(); }
    if (!mb.__h) { mb.__h = 1; mb.addEventListener('click', function (e) { if (mb.__s || !ready()) return; e.preventDefault(); mb.__s = 1; open(function () { location.href = mb.href; }); }); } }
  window.R2SEL = { open: open, lock: lock, send: send, ready: ready, put: put, q: qGet, key: function () { return PUB; }, pets: petL };
  setInterval(function () { hook(); }, 500); setInterval(send, 5000); setTimeout(function () { keyGet(6); send(); }, 1200); addEventListener('pagehide', stopCam);
})();
