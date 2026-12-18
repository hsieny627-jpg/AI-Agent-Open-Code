/* words/_qz.js — 2026-12-10 第一百零二次（老師：字卡 功能 套到 三年級 數字 單字 動畫 字卡）
 * 單字 字卡（words/_build.js buildSet 的 SET.qz）多 兩 顆：
 *   〔⚡ 全部 出來〕＝ 這 一幕 的 動畫 馬上 全部 出來（不 等）；換 幕 恢復。
 *   〔📝 隨堂 練習〕＝ 這 一個 字 2 題（甲：從 這 一頁 的 單字 自動 出）：① 聽 英文 ➜ 選 中文 ② 看 中文 ➜ 點 出 英文；
 *     錯 的 選項 先 找「字首 一樣、順序 相鄰」的 字（相近、有 鑑別度）；錯 2 次 給 答案；不 記 成績。 */
const CSS = `
#qzTop{position:fixed;top:32px;right:clamp(8px,1.2vw,16px);z-index:30;display:flex;gap:10px}
#qzTop button{display:flex;align-items:center;gap:6px;min-height:58px;padding:4px 16px;border-radius:16px;border:1px solid #9FB4C8;background:#22303A;color:#F2F2F2;font-family:inherit;font-size:clamp(18px,2.2vh,22px);font-weight:700;cursor:pointer;white-space:nowrap}
#qzTop button .bic{font-size:1.3em}#qzTop #qzAll:disabled{opacity:.45}
#card.allout,#card.allout *{animation-delay:0s!important;animation-duration:.01s!important;transition-duration:0s!important;transition-delay:0s!important}
#wqz{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;padding:2vh 2vw}
#wqz .qc{position:relative;width:min(980px,96vw);max-height:96vh;overflow:auto;background:#161616;border:2px solid #9FB4C8;border-radius:26px;padding:2.6vh 2.4vw;text-align:center;color:#F2F2F2}
#wqz h2{margin:0 0 1.2vh;font-size:clamp(24px,3.4vh,36px);color:#E8D9A8}
#wqz .qa{font-size:clamp(28px,4.4vh,50px);margin:1vh 0 2vh;line-height:1.4}
#wqz .qa b{color:#FFE38A;font-size:1.3em}
#wqz .qsp{min-height:64px;min-width:76px;font-size:32px;border-radius:16px;border:2px solid #9FB4C8;background:#22303A;color:#fff;vertical-align:middle;cursor:pointer}
#wqz .qo{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:1vh 0 2vh}
#wqz .qo button{min-height:88px;font-size:clamp(30px,4.6vh,54px);border-radius:20px;border:3px solid #4A4A4A;background:#1E1E1E;color:#fff;font-family:inherit;cursor:pointer}
#wqz .qo.en button{font-family:Andika,inherit}
#wqz .qo button.ok{border-color:#4CD964;background:#16351F}#wqz .qo button.no{border-color:#FF5A5A;background:#3A1517}
#wqz .qr{min-height:1.6em;font-size:clamp(24px,3.6vh,40px);margin:1vh 0}#wqz .qr.ok{color:#7CF29A}#wqz .qr.no{color:#FF9A9A}
#wqz .qn{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}#wqz .qn[hidden]{display:none}
#wqz .qn button,#wqz .qxx{min-height:64px;padding:4px 24px;font-size:clamp(22px,3vh,32px);border-radius:16px;border:2px solid #9FB4C8;background:#22303A;color:#fff;font-family:inherit;cursor:pointer}
#wqz .qn .nx{background:#9FB4C8;color:#0A0A0A}
#wqz .qxx{position:absolute;top:10px;right:10px;min-width:60px;padding:0}
`;
const JS = function (LIST, ME) {
  var bar = document.getElementById('autob'); if (!bar) return;
  var mk = function (id, ic, t) { var b = document.createElement('button'); b.id = id; b.type = 'button'; b.innerHTML = '<span class="bic">' + ic + '</span><span class="blb">' + t + '</span>'; return b; };
  var bA = mk('qzAll', '⚡', '全部 出來'), bQ = mk('qzGo', '📝', '隨堂 練習'), top = document.createElement('div'); top.id = 'qzTop'; top.appendChild(bA); top.appendChild(bQ); document.body.appendChild(top);   /* 下面 按鈕 列 已經 很 擠 ➜ 放 右上角 */
  var card = document.getElementById('card');
  var s0 = window.show; window.show = function (n) { card.classList.remove('allout'); bA.disabled = false; return s0.apply(this, arguments); };
  bA.addEventListener('click', function () { card.classList.add('allout'); bA.disabled = true;
    [].forEach.call(card.querySelectorAll('.in,.pop,[class*=" d"]'), function (e) { e.style.opacity = ''; }); });
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var me = LIST.findIndex(function (x) { return x.k === ME; }), W = LIST[me];
  /* 相近 的 字 先：字首 一樣 ＋2、順序 差 1～2 ＋1，再 隨機 */
  var near = function () { return shuf(LIST.filter(function (x, i) { return i !== me && x.zh !== W.zh && x.f !== W.f; })).map(function (x) { var i = LIST.indexOf(x);
      return { x: x, s: (x.f.charAt(0).toLowerCase() === W.f.charAt(0).toLowerCase() ? 2 : 0) + (Math.abs(i - me) <= 2 ? 1 : 0) + Math.random() * .9 }; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3).map(function (o) { return o.x; }); };
  var sayMe = function () { try { if (window.s3 != null) s3++; say(); } catch (e) {} };
  bQ.addEventListener('click', function () { if (!W) return; try { stopAuto(); } catch (e) {} var k = 0, right = 0, box = document.createElement('div'); box.id = 'wqz'; document.body.appendChild(box);
    var close = function () { box.remove(); };
    (function one() {
      if (k >= 2) { box.innerHTML = '<div class="qc"><h2>📝 隨堂練習 完成！</h2><div class="qa">' + (right === 2 ? '🌟 全部 答對！' : '答對 ' + right + ' ／ 2 題') + '</div><div class="qn"><button id="wqA">🔁 再 練 一次</button><button id="wqX">✖ 回到 字卡</button></div></div>';
        box.querySelector('#wqA').onclick = function () { if (typeof L3 !== 'undefined') L3.stop(1); k = 0; right = 0; one(); }; box.querySelector('#wqX').onclick = function () { if (typeof L3 !== 'undefined') L3.stop(); close(); };
        /* 2026-12-17 第一百二十四次：有 答錯 ＝ 這 個 字 聽 3 次 才能〔🔁 再 練 一次〕（score/_l3.js）*/
        if (right < 2 && typeof L3 !== 'undefined') { var lh = document.createElement('div'); lh.className = 'l3box'; var qn2 = box.querySelector('.qn'); qn2.parentNode.insertBefore(lh, qn2);
          L3.run({ host: lh, items: [{ html: '✅ <b style="font-family:Andika,inherit">' + esc(W.f) + '</b> ＝ ' + esc(W.zh), ms: 8000, say: function (d) { sayMe(); try { whenDone(d); } catch (e) {} } }], lock: [box.querySelector('#wqA')], noteBefore: qn2, stop: function () { try { s3++; speechSynthesis.cancel(); } catch (e) {} } }); }
        return; }
      var zh = k === 0, ds = near(), o = shuf([W].concat(ds)), a = o.indexOf(W), tries = 0, first = true;
      box.innerHTML = '<div class="qc"><button class="qxx" id="wqXX" aria-label="離開">✖</button><h2>📝 隨堂練習 ' + (k + 1) + ' ／ 2</h2>' +
        (zh ? '<div class="qa">🔊 聽 一聽：<button class="qsp" id="wqS" type="button">🔊</button> 是 什麼 意思？</div>' : '<div class="qa">👆 點 出「<b>' + esc(W.zh) + '</b>」的 英文</div>') +
        '<div class="qo' + (zh ? '' : ' en') + '">' + o.map(function (x, j) { return '<button type="button" data-j="' + j + '">' + esc(zh ? x.zh : x.f) + '</button>'; }).join('') + '</div>' +
        '<div class="qr"></div><div class="qn" hidden><button id="wqX">✖ 離開</button><button id="wqG" class="nx">▶ 下一題</button></div></div>';
      var qn = box.querySelector('.qn'), msg = function (t, c) { var r = box.querySelector('.qr'); r.className = 'qr ' + c; r.textContent = t; };
      box.querySelector('#wqG').onclick = function () { k++; one(); }; box.querySelector('#wqX').onclick = close; box.querySelector('#wqXX').onclick = close;
      if (zh) { box.querySelector('#wqS').onclick = sayMe; setTimeout(sayMe, 250); }
      [].forEach.call(box.querySelectorAll('.qo button'), function (b) { b.onclick = function () { if (!qn.hidden) return; var ok = +b.getAttribute('data-j') === a; b.classList.add(ok ? 'ok' : 'no');
        if (ok) { if (first) right++; msg('✅ 答對 了！' + W.f + ' ＝ ' + W.zh, 'ok'); qn.hidden = false; sayMe(); return; }
        tries++; first = false; if (tries >= 2) { box.querySelectorAll('.qo button')[a].classList.add('ok'); msg('💡 答案：' + W.f + ' ＝ ' + W.zh + '，跟著 唸 一次', 'no'); qn.hidden = false; sayMe(); } else msg('❌ 再 想 一次', 'no'); }; });
    })(); });
};
const L3 = require('../score/_l3.js');
module.exports = { CSS: CSS + L3.css, html: (list, me) => '<script>' + L3.js + '</script><script>/* 📝 words/_qz.js */(' + JS.toString() + ')(' + JSON.stringify(list) + ',' + JSON.stringify(me) + ');</script>' };
