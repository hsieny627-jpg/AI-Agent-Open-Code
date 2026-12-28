/* score/_why3.js — 2026-12-09 第八十九次 C 第二部分：錯題 分析「三拍」動畫（老師 回答 1 甲 2 甲 3 甲）
 * 規格 出處：vs/2026-12-05_第七十二次_E_計畫.md 第 22 行；問題＋老師 回答：g4l34/2026-12-09_第八十八次_問題.md
 *   ① 你 選 的 vs 正確 的：本來 就 有（score/_kw.js KWM：你 的 錯 字 紅底、正確 的 關鍵字 金黃 底 發光）
 *   ② 關鍵字 放大＋正下方 中文＋為什麼（一句 話：「你 的 He ＝ 他 ✖ ➜ 這 題 要 She ＝ 她 ✔」，中文 從 網站 字表 拿，沒有 中文 不 寫 為什麼）
 *   ③ 換 一個 字 再 看 一次：關鍵字 留著、換 別 的 字（老師 3 甲）；句子 只 從 網站 已經 有 美式 錄音 的 句子 裡 找「只 差 一個 字」的，唸 1 次；找不到 ＝ 只 演 ① ②
 * 放 哪裡：答錯頁（綠底）裡 面（老師 2 甲），第 1 次 25 題＋第 2 次 以後 10 題 都 用（老師 1 甲）。
 * 時機：正確 答案 唸完（🔒 永久原則 10，不能 跳過）➜ ② 約 2 秒 ➜ ③ 唸 1 次 ➜〔▶ 下一題 3〕倒數；② ③ 的 時候 有〔⏭ 我 懂了〕。
 * 只 放 ②：W3.make(…).show(放在 哪 個 元素 後面)
 * 用法：W3.make(box, {zh, gloss, say, has, pool, swap}) ➜ null（沒有 關鍵字）或 {run(alive, done, nxw)}
 *   zh(英文字)＝中文；gloss(句子)＝一個 字 一格 .gw 的 HTML；say(box, 句子, done, sel)＝唸＋唸到 哪 亮到 哪；has(句子)＝有 沒有 錄音；
 *   run(alive, done(按了 我懂了＝true), 放 按鈕 的 地方)
 *   keys()＝有 錄音 的 句子（小寫 鑰匙，可 不給）；pool()＝候選 句子（字串 陣列）；swap＝false 不 演 ③；right＝正確 句子
 */
const JS = function () {
  if (window.W3) return;
  var st = document.createElement('style');
  st.textContent =
    '.w3{margin:.35em auto 0;max-width:96%;border-radius:18px;background:rgba(10,40,24,.55);border:3px solid #FFD400;padding:.3em .6em;text-align:center;animation:w3in .35s ease-out both}' +
    '.w3 .w3h{font-weight:900;color:#FFE680;font-size:clamp(18px,2.4vh,24px)}' +
    '.w3 .w3r{padding-top:.5em;display:flex;align-items:flex-end;justify-content:center;gap:.5em;flex-wrap:wrap}' +
    '.w3 .w3c{cursor:pointer;border-radius:10px}.w3 .w3c.tap{background:rgba(255,224,122,.35)}' +
    '.w3 .w3c.ok+.w3c.ok{margin-left:clamp(12px,2.2vw,34px)}' +   /* 第一百四十五次：兩個 金色 字 放大 的 時候 不 疊 */
    '.w3 .w3c{display:inline-flex;flex-direction:column;align-items:center;line-height:1.1}' +
    '.w3 .w3c b{font-size:clamp(30px,5vh,52px);font-family:Andika,inherit;padding:0 .18em;border-radius:.2em}' +
    '.w3 .w3c i{font-style:normal;font-size:clamp(20px,2.8vh,28px);color:#fff;font-weight:800}' +
    '.w3 .w3c.no b{background:#E53935;color:#fff;text-decoration:line-through;text-decoration-thickness:.08em}' +
    '.w3 .w3c.ok b{background:#FFD400;color:#2A1A00;box-shadow:0 0 0 .07em #fff,0 0 .5em .15em rgba(255,212,0,.9);transform-origin:50% 100%;animation:w3z 1.1s ease-in-out .25s 2}' +
    '.w3 .w3a{font-size:clamp(28px,4.4vh,44px);color:#FFE680;align-self:center}' +
    '.w3 .w3y{font-size:clamp(18px,2.4vh,24px);color:#E8FFE8;font-weight:800;margin-top:.15em}' +
    '.w3 .gls{margin:.1em auto 0}.w3 .w3n .lt b,.w3 .gw.w3n b{background:#2E7DFF;color:#fff;border-radius:.2em;padding:0 .12em}' +
    '.w3nx{min-height:48px;padding:4px 18px;border-radius:14px;border:3px solid #FFD400;background:#2A1A00;color:#FFE680;font-weight:900;font-size:clamp(18px,2.6vh,24px);font-family:inherit;cursor:pointer;margin-left:.4em}' +
    '.w3.w3s{padding:.15em .4em}.w3.w3s .w3c b{font-size:clamp(24px,3.6vh,40px)}.w3.w3s .w3c i{font-size:clamp(18px,2.4vh,24px)}.w3.w3s .w3h,.w3.w3s .w3y{font-size:clamp(16px,2.1vh,22px)}' +
    '@keyframes w3in{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}' +
    '@keyframes w3z{0%,100%{transform:scale(1)}50%{transform:scale(1.22)}}';
  (document.head || document.documentElement).appendChild(st);
  var nz = function (w) { return String(w || '').replace(/[’‘]/g, "'").replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '').toLowerCase(); };
  var wds = function (s) { return (String(s || '').replace(/[’]/g, "'").match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?/g) || []).map(nz); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PC = null, NAMES = {};
  /* 候選 句子：只 留 有 錄音、2 個 字 以上、大寫 開頭、句點／問號 結尾 */
  function pool(o) { if (PC) return PC; var seen = {}; PC = [];
    var P = (o.pool() || []).map(function (s) { return String(s || '').trim(); }), CAP = NAMES;
    /* 有 錄音 的 句子（ENAUD 的 鑰匙 是 小寫）也 拿來 當 候選：大寫 照 題庫 裡 看過 的 寫法（句子 中間 大寫 的 字 ＝ 名字），I 一律 大寫 */
    var LOW = {}; P.forEach(function (s) { (s.match(/[A-Za-z’']+/g) || []).forEach(function (w) { if (/^[a-z]/.test(w)) LOW[w.replace(/’/g, "'")] = 1; }); });
    /* 第九十一次：對話 的「A:」、句首 的 Your 不 是 名字 ＝ 小寫 出現 過 的 字、一個 字母 的 字 不 算 名字（以前 會 變成 Is Your sister A student?）*/
    P.forEach(function (s) { (s.match(/[A-Za-z’']+/g) || []).forEach(function (w, i) { var l = w.toLowerCase().replace(/’/g, "'"); if (i && /^[A-Z]/.test(w) && w.length > 1 && !LOW[l]) CAP[l] = w.replace(/'/g, '’'); }); });
    (o.keys ? o.keys() : []).forEach(function (k) { var t = String(k).replace(/[a-z’']+/gi, function (w) { var l = w.toLowerCase().replace(/’/g, "'"); return /^i('|$)/.test(l) ? 'I' + w.slice(1).replace(/'/g, '’') : CAP[l] || w.replace(/'/g, '’'); }); P.push(t.charAt(0).toUpperCase() + t.slice(1)); });
    var sp = function (s) { return String(s).split(/(?<=[.?!])\s+/); };
    P.slice().forEach(function (s) { var L = sp(s); if (L.length > 1) L.forEach(function (x) { P.push(x.charAt(0).toUpperCase() + x.slice(1)); }); });
    P.forEach(function (s) { if (!/^[A-Z][A-Za-z’' ,]+[.?!]$/.test(s) || seen[s.replace(/'/g, '’')]) return; seen[s.replace(/'/g, '’')] = 1; if (wds(s).length >= 2 && o.has(s)) PC.push(s); });
    return PC; }
  /* ③：跟 正確 句子 只 差 一個 字、那 個 字 不是 關鍵字（老師 3 甲：關鍵字 留著、換 別 的 字）*/
  /* 正確 答案 是 兩 句 ＝ 只 看 有 關鍵字 的 那 一句（Hello, I’m Bill. I’m six years old. ➜ I’m six years old.）*/
  function sib(o, right, key) { var K = {}; key.forEach(function (k) { K[k] = 1; }); var cl = String(right).split(/(?<=[.?!])\s+/), out = [];
    if (cl.length > 1) right = cl.filter(function (c) { return wds(c).some(function (w) { return K[w]; }); })[0] || cl[0];
    var R = wds(right);
    pool(o).forEach(function (s) { var S = wds(s); if (S.length !== R.length || S.length < 2) return; var d = -1, n = 0;
      for (var i = 0; i < S.length; i++) if (S[i] !== R[i]) { n++; d = i; }
      if (n === 1 && !K[R[d]] && !K[S[d]] && /^[a-z]+$/.test(S[d]) && /^[a-z]+$/.test(R[d])) out.push({ s: s, d: d, w: S[d] }); });
    /* 先 換 一般 的 字（sister ➜ aunt），找不到 才 換 人名 */
    var nn = out.filter(function (x) { return !NAMES[x.w]; }); if (nn.length) out = nn;
    return out.length ? out[Math.floor(Math.random() * out.length)] : null; }
  /* 2026-12-09 第九十四次：② 🔍 關鍵 在 這裡 的 字 點 一下 ＝ 唸（英文 用 那 一頁 給 的 o.tap；沒 給 ＝ 瀏覽器 美式 語音）*/
  var TAPF = null;
  document.addEventListener('click', function (e) { var c = e.target.closest && e.target.closest('.w3c'); if (!c) return; var b = c.querySelector('b'), w = b ? b.textContent.trim() : '';
    if (!/[A-Za-z]/.test(w)) return; if (TAPF) { try { TAPF(w); } catch (x) { } } else { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = .8; speechSynthesis.speak(u); } catch (x) { } }
    c.classList.add('tap'); setTimeout(function () { c.classList.remove('tap'); }, 800); });
  window.W3 = {
    make: function (box, o) {
      try {
        if (!box || window.__NOW3) return null; if (o.tap) TAPF = o.tap;
        var you = [].slice.call(box.querySelectorAll(o.youSel || '.ypv .kwx,.myou .kwx,.vme .kwx')).map(function (e) { return e.textContent.replace(/[,.?!]+$/, '').trim(); }).filter(Boolean),
          CEL = o.cell || '.gw', WOF = o.word || function (g) { var b = g.querySelector('b'); return (b || g).textContent; },
          okp = [], ok = [].slice.call(box.querySelectorAll(o.okSel || '.gls .kwok')).map(function (e) { var g = e.closest(CEL) || e, w = WOF(g).replace(/[,.?!]+$/, '').trim(), pg = g.previousElementSibling; if (w) okp.push(pg && pg.matches && pg.matches(CEL) ? WOF(pg).replace(/[,.?!]+$/, '').trim() : ''); return w; }).filter(Boolean);   /* 2026-12-25：’m 前面的字沒有標到（Yes, I am. ➜ No, I’m not.）＝ 連前面的 I 一起寫，以前會寫成 No’m */
        /* 縮寫 拆 兩格（Who＋’s）＝ 合 成 一個 */
        var ok2 = []; ok.forEach(function (w, i) { var p = okp[i]; if (/^[’']/.test(w)) { if (ok2.length && (!p || ok2[ok2.length - 1] === p)) { p = p || ok2[ok2.length - 1]; ok2.pop(); } w = (p || '') + w; } if (ok2.indexOf(w) < 0) ok2.push(w); }); ok = ok2.slice(0, 2); you = you.slice(0, 2);
        if (!ok.length) return null;
        var zh = function (w) { var z = o.zh(w.replace(/’/g, "'")) || o.zh(w) || '', m = !z && /^(.+?)['’]([a-z]+)$/i.exec(w); if (m) { var za = o.zh(m[1]) || '', zb = o.zh("'" + m[2]) || o.zh('’' + m[2]) || ''; if (za && zb) z = za + zb; } return /名字/.test(z) ? '' : z; },   /* 第九十一次：縮寫 查不到 ＝ 拆 兩半（Who’s ＝ 誰＋是）*/
          cell = function (w, c) { var z = zh(w); return '<span class="w3c ' + c + '"><b>' + esc(w.replace(/'/g, '’')) + '</b><i>' + esc(z || '　') + '</i></span>'; };
        var why = '';
        if (you.length && zh(you[0]) && zh(ok[0])) why = '你 的 ' + you[0] + ' ＝ ' + zh(you[0]) + ' ✖ ➜ 這 題 要 ' + ok[0].replace(/'/g, '’') + ' ＝ ' + zh(ok[0]) + ' ✔';
        else if (!you.length && zh(ok[0])) why = '少 了 ' + ok[0].replace(/'/g, '’') + ' ＝ ' + zh(ok[0]);
        var h2 = '<div class="w3h">🔍 關鍵 在 這裡</div><div class="w3r">' + you.map(function (w) { return cell(w, 'no'); }).join('') + (you.length ? '<span class="w3a">➜</span>' : '') + ok.map(function (w) { return cell(w, 'ok'); }).join('') + '</div>' + (why ? '<div class="w3y">' + esc(why) + '</div>' : '');
        var sb = o.swap === false || !o.right ? null : sib(o, o.right, ok.map(nz));
        return {
          sib: sb, why: why,
          /* 只 放 ② 不 計時、不 唸（⚡ 現場任務 平板 不 出聲、⚔️ 左右 對戰 自己 有「換 一個 字 再 考」）*/
          show: function (at) { var slot = document.createElement('div'); slot.className = 'w3 w3s'; slot.innerHTML = h2; if (at && at.parentNode) at.parentNode.insertBefore(slot, at.nextSibling); else box.appendChild(slot); if (o.fit) o.fit(); return slot; },
          run: function (alive, done, nxw) {
            var fin = false, T = 0, SH = null, end = function (sk) { if (fin) return; fin = true; clearTimeout(T); if (nxw) nxw.innerHTML = ''; done(!!sk); if (SH) { SH(); setTimeout(SH, 60); setTimeout(SH, 400); } };   /* 〔▶ 下一題〕出來 以後 再 量 一次 */
            var slot = document.createElement('div'); slot.className = 'w3'; slot.innerHTML = h2;
            var ft = box.querySelector('.ft'); if (ft) box.insertBefore(slot, ft); else box.appendChild(slot); if (o.fit) o.fit();
            if (nxw) { nxw.innerHTML = '<button class="w3nx" type="button">⏭ 我 懂了</button>'; nxw.firstChild.onclick = function (e) { e.stopPropagation(); if (o.stop) o.stop(); if (alive()) end(1); }; }
            var fast = window.__W3FAST || window.__L34FAST ? 60 : 0;
            /* ② 唸 正確 的 關鍵字（有 錄音 才 唸），停 約 2 秒 */
            var step3 = function () { if (fin || !alive()) return; if (!sb) { end(); return; }
              slot.innerHTML = '<div class="w3h">🔁 換 一個 字 再 看 一次</div>' + o.gloss(sb.s); if (o.fit3) o.fit3(slot);   /* 2026-12-11 第一百零五次：長 句子 縮 到 放得下 */
              var g = slot.querySelectorAll(CEL), K = {}; ok.forEach(function (w) { var z = nz(w), m = /^(.+)(['][a-z]+)$/.exec(z); K[z] = 1; if (m) { K[m[1]] = 1; K[m[2]] = 1; } });   /* 縮寫 拆 兩格（He＋’s）也 亮 */
              [].forEach.call(g, function (e) { var w = nz(WOF(e)), m = o.mark ? o.mark(e) : e.querySelector('b'); if (w === sb.w) e.classList.add('w3n'); else if (K[w] && m) m.classList.add('kwok', 'kwself'); }); if (o.fit3) o.fit3(slot);
              var shrink = SH = function () { if (!slot.parentNode) return; if (o.fit) o.fit(); slot.style.zoom = ''; var over = function () { for (var e = box; e && e !== document.body; e = e.parentElement) { if (e.scrollHeight > e.clientHeight + 2 && (e === box || getComputedStyle(e).overflowY !== 'visible')) return true; } return false; };   /* 捲動 的 外框 可能 是 box 外面 那 一層（四年級 #wbox）*/
                [.86, .74].forEach(function (z) { if (over()) slot.style.zoom = z; }); };
              shrink(); setTimeout(shrink, 80); setTimeout(shrink, 400);   /* 第九十一次：③ 長 句子 放不下（1024×768 四年級「Is your sister a doctor?」超出 9px）＝ 縮小 一階、兩階 */
              T = setTimeout(function () { if (alive()) end(); }, fast || 12000);
              o.say(slot, sb.s, function () { if (fin || !alive()) return; clearTimeout(T); T = setTimeout(function () { if (alive()) end(); }, fast || 900); }, '.w3 ' + CEL); };
            var kw = ok[0];
            if (!fast && o.has(kw)) { T = setTimeout(function () { if (alive()) step3(); }, 12000); o.say(null, kw, function () { if (fin || !alive()) return; clearTimeout(T); T = setTimeout(function () { if (fin || !alive()) return; T = setTimeout(function () { if (alive()) step3(); }, 8000); o.say(null, kw, function () { if (fin || !alive()) return; clearTimeout(T); T = setTimeout(step3, 1300); }); }, 600); }); }   /* 2026-12-09 第九十一次 老師：關鍵字 唸 兩次 */
            else T = setTimeout(step3, fast || 2200);
          }
        };
      } catch (e) { return null; }
    }
  };
};
module.exports = { js: '(' + JS.toString() + ')();' };
