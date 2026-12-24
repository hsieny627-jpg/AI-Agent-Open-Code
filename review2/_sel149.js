/* review2/_sel149.js — 2026-12-24 第一百四十九次（老師：「學生 的 自拍照 和 寵物 合照 的 影像，只 上傳 到 老師 Review 2 專區，需要 輸入 老師 的 密碼 才 能夠 打開」）。只寫 ES5。
 * 學生 這 一邊（story.html）：短文 送出 ➜〔🗺 回 任務 地圖〕先 問 一次「📷 跟 Coco 合照」（可以 不 拍；拍 不到、傳 不到 都 不會 擋住 下一個 任務）。
 * 保護（照片 是 個資、肖像）：
 *   ① 一 拍完 就 在 平板 上 鎖（每 一張 一把 新 的 AES 鑰匙，再 用 老師 的 公開 鑰匙 RSA-OAEP 鎖 起來）➜ 才 上傳；Firebase 裡 只 有 看不懂 的 亂碼，連 號碼、班級 誰 拍 的 都 鎖 在 裡面。
 *   ② 打開 的 鑰匙 只 在 老師 的 成績 伺服器（Apps Script 指令碼 屬性 PHOTOK），要 老師 密碼 才 給（a:'phk'）。網頁、GitHub、Firebase、平板 都 沒有。
 *   ③ 平板 不 留 照片：沒 網路 ＝ 只 留「鎖 好 的 亂碼」，之後 自己 補 送。不 放 作品牆。
 *   ④ 老師 還 沒 打開 過 照片 專區（沒有 鑰匙）、老師 關掉、伺服器 還 沒 更新 ＝ 學生 完全 看不到 這 一步。
 * 量測：window.__R2PHK ＝ {pub, on}（不 連 伺服器）。 */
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
  function send() { var a = qGet(); if (BUSY || !a.length || !(window.LDB && LDB.on && LDB.on())) return; BUSY = 1; var x = a[0];
    LDB.set('rooms/9' + x.c + '/r2ph/' + x.key, x.o).then(function (ok) { BUSY = 0; if (!ok) return; qSet(qGet().filter(function (y) { return y.key !== x.key; })); if (ST3) ST3(); if (qGet().length) send(); }, function () { BUSY = 0; }); }
  function put(ids, o) { var x = { c: String(ids[0]).slice(0, 3), key: Date.now().toString(36) + Math.random().toString(36).slice(2, 10), o: o }, a = qGet(); a.push(x); while (a.length > 1 && !qSet(a)) a.shift();
    if (!qSet(a)) return LDB.set('rooms/9' + x.c + '/r2ph/' + x.key, x.o); send(); return Promise.resolve(true); }

  var CSS = '#r2sel{position:fixed;inset:0;z-index:120;background:radial-gradient(circle at 50% 20%,#27306E,#070B1E 75%);color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,1.6vh,16px);padding:14px;text-align:center;overflow:auto}#r2sel.on{display:flex}' +
    '#r2sel h2{margin:0;font-size:clamp(28px,4.6vh,44px);color:#FFE38A;line-height:1.25}#r2sel p{margin:0;font-size:clamp(20px,2.9vh,28px);font-weight:800;line-height:1.5}#r2sel .sfl{background:rgba(43,203,108,.16);border:3px solid #2BCB6C;border-radius:20px;padding:10px 20px;max-width:760px}' +
    '#r2sel .sfb{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}#r2sel button{font:inherit;font-weight:900;font-size:clamp(23px,3.3vh,32px);min-height:72px;padding:8px 30px;border-radius:24px;border:0;color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 6px 0 #9A6B00}' +
    '#r2sel button.s2{background:#1B2757;color:#fff;box-shadow:none;border:3px solid #8FA4E8;font-size:clamp(20px,2.8vh,26px);min-height:64px}#r2sel button.g{background:linear-gradient(#7DF0A8,#2BCB6C);color:#04301A;box-shadow:0 6px 0 #14793C}#r2sel button[disabled]{opacity:.5}' +
    '#r2sel .sfv{position:relative;width:min(92vw,calc(62vh*4/3),900px);aspect-ratio:4/3;border-radius:26px;overflow:hidden;border:5px solid #FFD54A;background:#000;box-shadow:0 0 40px rgba(255,213,74,.45)}#r2sel .sfv video,#r2sel .sfv canvas{width:100%;height:100%;object-fit:cover;display:block}#r2sel .sfv video{transform:scaleX(-1)}' +
    '#r2sel .sfp{position:absolute;right:3%;bottom:4%;width:34%;aspect-ratio:1;border-radius:50%;border:6px solid #fff;object-fit:cover;box-shadow:0 6px 18px rgba(0,0,0,.5)}#r2sel .sfc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:min(40vh,300px);font-weight:900;color:#fff;text-shadow:0 0 30px #000,0 0 10px #000;pointer-events:none}' +
    '#r2sel .sfl2{display:flex;align-items:center;gap:14px;justify-content:center;font-size:clamp(50px,9vh,90px)}.sflk{animation:sflk .8s cubic-bezier(.3,1.6,.5,1) both}@keyframes sflk{from{transform:scale(0) rotate(-40deg)}}' +
    '#r2selb{display:flex;align-items:center;justify-content:center;min-height:72px;width:min(100%,720px);margin:12px auto 0;border-radius:22px;border:0;font:inherit;font-weight:900;font-size:clamp(22px,3.1vh,30px);color:#fff;background:linear-gradient(#FF7DB8,#D81B60);box-shadow:0 6px 0 #880E4F}';
  var OV = null, MS = null, GO = null, IDS = [], TKN = 0;
  function stopCam() { if (MS) { try { MS.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { } MS = null; } }
  function el() { if (OV) return OV; var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); OV = document.createElement('div'); OV.id = 'r2sel'; document.body.appendChild(OV); return OV; }
  function done() { TKN++; stopCam(); if (OV) { OV.className = ''; OV.innerHTML = ''; } ST3 = null; var g = GO; GO = null; if (g) g(); }
  function ids() { var a = (window.ST && ST.ids && ST.ids.length ? ST.ids : [window.SCID]).filter(function (x) { return /^\d{5}$/.test(String(x || '')); }); return a; }
  function petImg() { try { return window.R85 && R85.phUrl ? R85.phUrl(ST.ch, ST.seed) : ''; } catch (e) { return ''; } }
  function nm(k) { var c = window.ST && ST.ch || {}; return c[k] || ''; }
  function open(go) { GO = go || null; IDS = ids(); var p = nm('pnm') || nm('pet') || '寵物', two = IDS.length > 1, o = el(); o.className = 'on';
    o.innerHTML = '<h2>📷 跟 ' + esc(p) + ' 拍 一張 合照！</h2><p>' + (two ? '兩個 人 一起 站 進來 😊' : '看著 鏡頭，笑 一個 😊') + '</p><div class="sfl"><p>🔒 照片 會 <b style="color:#9BF5B8">鎖 起來</b>，只 有 老師 看得到<br>同學 看不到・平板 不會 留下 照片</p></div><div class="sfb"><button id="sfo">📸 開 相機</button><button id="sfn" class="s2">不 拍 ➜ 下一個 任務</button></div>';
    $('#sfo').onclick = cam; $('#sfn').onclick = done; }
  function fail(t) { stopCam(); var o = el(); o.innerHTML = '<h2>📷 ' + t + '</h2><p>沒關係！可以 再 試 一次，也 可以 先 不 拍。</p><div class="sfb"><button id="sfo">🔁 再 試 一次</button><button id="sfi">📷 用 平板 的 相機</button><button id="sfn" class="s2">不 拍 ➜ 下一個 任務</button></div><input id="sff" type="file" accept="image/*" capture="user" style="display:none">';
    $('#sfo').onclick = cam; $('#sfn').onclick = done; $('#sfi').onclick = function () { $('#sff').click(); };
    $('#sff').onchange = function () { var f = this.files && this.files[0]; if (!f) return; var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { shot(im, im.width, im.height, false); URL.revokeObjectURL(u); }; im.onerror = function () { fail('這 張 讀 不到'); }; im.src = u; }; }
  function cam() { var my = ++TKN, o = el(); o.innerHTML = '<h2>⏳ 打開 相機…</h2><p>跳 出來 問 的 時候，按〔允許〕</p><div class="sfb"><button id="sfn" class="s2">不 拍 ➜ 下一個 任務</button></div>'; $('#sfn').onclick = done;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { fail('這 台 打 不開 相機'); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false }).then(function (ms) { if (my !== TKN) { ms.getTracks().forEach(function (t) { t.stop(); }); return; }
      MS = ms; var pi = petImg(); o.innerHTML = '<h2>' + (IDS.length > 1 ? '兩個 人 都 站 進來 😊' : '看著 鏡頭 😊') + '</h2><div class="sfv"><video autoplay playsinline muted></video>' + (pi ? '<img class="sfp" src="' + pi + '" alt="">' : '') + '<div class="sfc" id="sfc"></div></div><div class="sfb"><button id="sfs">📸 拍！</button><button id="sfn" class="s2">不 拍 ➜ 下一個 任務</button></div>';
      var v = o.querySelector('video'); v.srcObject = ms; var pl = v.play && v.play(); if (pl && pl.catch) pl.catch(function () { });
      $('#sfn').onclick = done; $('#sfs').onclick = function () { var b = this; if (!v.videoWidth) return; b.disabled = true; var n = 3; (function tick() { if (my !== TKN) return; var c = $('#sfc'); if (n > 0) { c.textContent = n--; setTimeout(tick, window.__R2ANIOK ? 60 : 800); return; } c.textContent = ''; shot(v, v.videoWidth, v.videoHeight, true); })(); }; })
      .catch(function () { if (my === TKN) fail('相機 打 不開'); }); }
  /* 合成：自拍 ＋ 寵物 圓形 照片 ＋ 名字 ➜ 960✕720 */
  function shot(src, w, h, mir) { var W = 960, H = 720, c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'), r = Math.max(W / w, H / h), my = ++TKN; x.save(); if (mir) { x.translate(W, 0); x.scale(-1, 1); } x.drawImage(src, (W - w * r) / 2, (H - h * r) / 2, w * r, h * r); x.restore(); stopCam();
    var pi = petImg(), fin = function (im) { if (my !== TKN) return; if (im) { var R = 158, X = W - R - 28, Y = H - R - 28, q = Math.max(2 * R / im.width, 2 * R / im.height); x.beginPath(); x.arc(X, Y, R + 9, 0, 7); x.fillStyle = '#fff'; x.fill(); x.save(); x.beginPath(); x.arc(X, Y, R, 0, 7); x.clip(); x.drawImage(im, X - im.width * q / 2, Y - im.height * q / 2, im.width * q, im.height * q); x.restore(); }
        var t = [nm('nm'), nm('pnm')].filter(Boolean).join(' ❤ '); if (t) { x.font = '900 46px sans-serif'; var tw = Math.min(560, x.measureText(t).width); x.fillStyle = 'rgba(0,0,0,.62)'; x.fillRect(24, H - 92, tw + 44, 68); x.fillStyle = '#FFE38A'; x.textBaseline = 'middle'; x.fillText(t, 46, H - 56, 560); }
        prev(c); };
    if (!pi) { fin(null); return; } var im = new Image(), t9 = setTimeout(function () { fin(null); }, 3000); im.onload = function () { clearTimeout(t9); fin(im); }; im.onerror = function () { clearTimeout(t9); fin(null); }; im.src = pi; }
  function prev(c) { var o = el(); o.innerHTML = '<h2>這 張 好 嗎？</h2><div class="sfv"></div><div class="sfb"><button id="sfy" class="g">✅ 送 給 老師 🔒</button><button id="sfa" class="s2">🔁 重 拍</button><button id="sfn" class="s2">不 送 ➜ 下一個 任務</button></div>'; o.querySelector('.sfv').appendChild(c);
    $('#sfa').onclick = cam; $('#sfn').onclick = done; $('#sfy').onclick = function () { var b = this; b.disabled = true; b.textContent = '🔒 上鎖 中…'; var img = ''; try { img = c.toDataURL('image/jpeg', .82); } catch (e) { fail('這 張 存 不到'); return; }
      lock({ m: IDS, t: Date.now(), nm: nm('nm'), pn: nm('pnm'), pet: nm('pet'), img: img }).then(function (z) { c.width = c.height = 1; img = ''; return put(IDS, z); }).then(function () { try { IDS.forEach(function (i) { localStorage.setItem('r2ph1:' + i, '1'); }); } catch (e) { } ok3(); }, function () { fail('沒有 鎖 好'); }); }; }
  function ok3() { var o = el(), my = ++TKN; o.innerHTML = '<div class="sfl2"><span class="sflk">🔒</span></div><h2>✅ 照片 鎖 好 了！</h2><p>只 有 老師 看得到。平板 沒有 留下 照片。</p><p id="sfst"></p><div class="sfb"><button id="sfg">🗺 回 任務 地圖 ➜ 🔓 下一個 任務</button></div>';
    ST3 = function () { var s = $('#sfst'); if (s) s.textContent = qGet().length ? '📶 等 有 網路 會 自己 送' : '📮 已經 送 到 老師 的 專區'; }; ST3(); setTimeout(function () { if (ST3) ST3(); }, 2500); $('#sfg').onclick = done; setTimeout(function () { if (my === TKN && GO) done(); }, window.__R2ANIOK ? 2500 : 6000); }
  /* 接 上 評分 頁：〔📷 合照〕按鈕＋第一次 按〔🗺 回 任務 地圖〕先 問 */
  function ready() { return !!(C && PUB && ids().length); }
  function hook() { var mb = document.getElementById('r2mback'); if (!mb) return; if (ready() && !document.getElementById('r2selb')) { el(); var b = document.createElement('button'); b.id = 'r2selb'; b.textContent = '📷 跟 ' + (nm('pnm') || '寵物') + ' 合照（🔒 只 有 老師 看得到）'; b.onclick = function () { mb.__s = 1; open(null); }; mb.parentNode.insertBefore(b, mb); }
    if (!mb.__h) { mb.__h = 1; mb.addEventListener('click', function (e) { if (mb.__s || !ready()) return; e.preventDefault(); mb.__s = 1; open(function () { location.href = mb.href; }); }); } }
  window.R2SEL = { open: open, lock: lock, send: send, ready: ready, put: put, q: qGet, key: function () { return PUB; } };
  setInterval(function () { hook(); }, 500); setInterval(send, 15000); setTimeout(function () { keyGet(6); send(); }, 1200); addEventListener('pagehide', stopCam);
})();
