/* lesson/_gx.js — 第七十三次（2026-12-06）老師 上課 版 的「卡片 上 的 按鈕＋大 視窗」
 *
 * 卡片 資料 多 寫 一欄 就 會 出現 按鈕（字卡 引擎 sentences/_build_cards.js 不用 改）：
 *   gx: [['📖 說明','the-info'], ['⚖️ 比較','the-cmp'], ['🔬 證據','the-ev'], ['🪄 縮寫 魔法','magic']]
 *     ・'magic' ＝ 這 張 比較 卡（cmp）每 一行 變 縮寫（I am ➜ I’m）；卡片 要 有 mg:[[完整, 縮寫], …]
 *     ・'qmagic' ＝ 每 一行 變 問句（He is ➜ Is he）；卡片 要 有 mg:[[直述句, 問句], …]
 *     ・其他 ＝ 大 視窗（GX[key]：一幕 一幕 出現 的 說明／比較 表／證據＋網址）
 *   gxs: { g:'all', k:'I', lb:'I' } ＝ 同 一組 的 卡 上面 多 一排〔I〕〔You〕〔He〕…（點 了 跳 到 那 一張）
 * 兩種 小 遊戲（type:'show'）：fn:'gxslot' 🎰 句型 拉霸機、fn:'gxspot' 🔍 找碴 大師
 * 英文 一律 window.say（有 預先 做好 的 語音 就 播 語音 檔）；錯 的 英文 不 唸。
 * 用法：頁面 </body> 前 塞 GX.html(資料)、CSS += GX.CSS。
 */
const CSS =
  '#card .gxabs{position:absolute;left:clamp(60px,7vw,90px);right:clamp(60px,7vw,90px);z-index:6;margin:0}' +
  '.gxbar{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:clamp(6px,1.2vh,14px) 0 0}' +
  '.gxbar button,.gxsb button{min-height:56px;padding:4px 20px;border-radius:16px;border:3px solid #FFD24A;background:#3A2A00;color:#FFE38A;font-family:inherit;font-weight:900;font-size:clamp(22px,3.2vh,30px);cursor:pointer}' +
  '.gxbar button:active,.gxsb button:active{transform:scale(.96)}' +
  '#card .subs .gxtb{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 4px}' +
  '#card .subs .gxtb button{min-height:52px;padding:2px 16px;border-radius:14px;border:3px solid #5A6B7C;background:#1B2430;color:#CFE0F0;font-family:inherit;font-weight:900;font-size:clamp(20px,2.6vh,26px);cursor:pointer}' +
  '#card .subs .gxtb button.on{border-color:#FFD24A;background:#3A2A00;color:#FFE38A}' +
  '#gxo .fqb{display:grid;gap:4px;margin-top:8px}#gxo .fqb>div{display:grid;grid-template-columns:minmax(7em,auto) 1fr 4.2em;align-items:center;gap:8px}' +
  '#gxo .fqb b{font-family:Andika,sans-serif;color:#FFE38A}#gxo .fqb i{display:block;height:16px;border-radius:8px;background:linear-gradient(90deg,#FFD24A,#FF8A3D)}#gxo .fqb em{font-style:normal;text-align:right;color:#CFE0F0}' +
  '.gxsb{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 clamp(4px,1vh,10px)}' +
  '.gxsb button{border-color:#6F86A6;background:#22324A;color:#fff;min-height:52px;padding:2px 16px}.gxsb button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}' +
  '#gxo{position:fixed;inset:0;z-index:90;background:rgba(6,10,28,.94);display:none;flex-direction:column;align-items:center;padding:clamp(10px,2vh,24px) clamp(10px,2vw,30px);overflow:auto}' +
  '#gxo.on{display:flex}' +
  '#gxo .gxt{font-size:clamp(30px,5vh,50px);font-weight:900;color:#FFD24A;text-align:center;margin:0 3.2em .3em}' +
  '#gxo .gxx{position:fixed;top:clamp(8px,1.6vh,18px);right:clamp(8px,1.6vw,22px);min-height:60px;min-width:60px;padding:4px 18px;border-radius:18px;border:3px solid #fff;background:#B3262E;color:#fff;font-weight:900;font-size:clamp(24px,3.4vh,32px);font-family:inherit;cursor:pointer;z-index:2}' +
  '#gxo .gxs{width:min(1500px,100%);display:flex;flex-direction:column;gap:clamp(10px,1.8vh,20px);align-items:stretch}' +
  '#gxo .gxst{background:#141B3D;border:3px solid #34406E;border-radius:22px;padding:clamp(10px,1.6vh,18px) clamp(14px,2vw,26px);font-size:clamp(24px,3.6vh,36px);color:#fff;font-weight:700;line-height:1.45;opacity:0;transform:translateY(.6em);transition:opacity .45s,transform .45s}' +
  '#gxo .gxst.in{opacity:1;transform:none}' +
  '#gxo .gxst b{color:#FFE38A}#gxo .gxst .en{font-family:Andika,"Andika New Basic",sans-serif;font-weight:900;color:#fff}#gxo .gxst .ri{color:#FF5A5A}' +
  '#gxo .gxst .big{font-size:1.5em}#gxo .gxst .sm{font-size:.78em;color:#C8D3F5;font-weight:700}' +
  '#gxo .gxst a{color:#8FD0FF;word-break:break-all;font-size:.75em}' +
  '#gxo table{border-collapse:collapse;width:100%;font-size:clamp(22px,3.2vh,32px)}#gxo td,#gxo th{border:2px solid #34406E;padding:.25em .45em;text-align:center}#gxo th{background:#22324A;color:#FFE38A}' +
  '#gxo td.y{background:rgba(255,210,74,.18)}' +
  '#gxo .gxbt{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:clamp(8px,1.6vh,18px)}' +
  '#gxo .gxbt button{min-height:60px;padding:4px 22px;border-radius:18px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-weight:900;font-size:clamp(22px,3.2vh,30px);font-family:inherit;cursor:pointer}' +
  '#gxo .gxbt button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}' +
  '#gxo .gxsay{cursor:pointer;border-bottom:3px dotted #8FD0FF}' +
  /* 縮寫 魔法／問句 魔法 */
  '#gxo .gml{display:flex;align-items:center;gap:.5em;font-size:clamp(34px,6vh,64px);font-weight:900;font-family:Andika,"Andika New Basic",sans-serif;color:#fff;justify-content:flex-start;min-height:1.5em;flex-wrap:nowrap;white-space:nowrap}' +
  '#gxo .gmr{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:.2em 1em;background:#141B3D;border:3px solid #34406E;border-radius:22px;padding:.2em .7em}' +
  '#gxo .gmr.now{border-color:#FFD24A;box-shadow:0 0 24px rgba(255,210,74,.4)}' +
  '#gxo .gmz{grid-column:2;font-size:clamp(22px,3.4vh,34px);color:#DCEAF7;font-weight:800}' +
  '#gxo .gmn{font-size:clamp(24px,3.6vh,36px);color:#FFE38A}' +
  '#gxo .gw{display:inline-block;transition:transform .7s cubic-bezier(.4,1.4,.5,1),opacity .4s,color .3s,margin .5s;position:relative}' +
  '#gxo .gw.hl{color:#FFE38A;text-shadow:0 0 .3em rgba(255,210,74,.8)}' +
  '#gxo .gl{display:inline-block;transition:transform .5s,opacity .5s,max-width .5s;max-width:1em;overflow:visible}' +
  '#gxo .gl.red{color:#FF5A5A;transform:scale(1.6)}#gxo .gl.gone{opacity:0;max-width:0;transform:scale(.1)}' +
  '#gxo .gap{display:inline-block;transition:max-width .5s;max-width:.5em;width:.5em}#gxo .gap.shut{max-width:0}' +
  '#gxo .ap{display:inline-block;color:#FF5A5A;animation:gxDrop .6s cubic-bezier(.3,1.7,.5,1)}@keyframes gxDrop{0%{transform:translateY(-1.4em) scale(1.8);opacity:0}100%{transform:none;opacity:1}}' +
  '#gxo .gmf{font-size:clamp(24px,3.8vh,40px);font-weight:900;color:#3A2600;background:linear-gradient(180deg,#FFF2A8,#FFD23F);border-radius:.6em;padding:.12em .7em;text-align:center;opacity:0;transition:opacity .5s}#gxo .gmf.on{opacity:1}' +
  /* 🎰 拉霸機 */
  '.gxsl{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,22px);width:100%}' +
  '.gxsl .rl{display:flex;gap:clamp(10px,1.6vw,22px);padding:clamp(10px,1.6vh,18px);border-radius:28px;background:linear-gradient(180deg,#6B1B9A,#2A0B4A);border:6px solid #FFD24A;box-shadow:0 0 40px rgba(255,210,74,.35)}' +
  '.gxsl .rw{width:clamp(150px,20vw,290px);height:clamp(110px,18vh,170px);overflow:hidden;border-radius:18px;background:#fff;position:relative}' +
  '.gxsl .rs{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column}' +
  '.gxsl .rc{height:clamp(110px,18vh,170px);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#1B1030;font-weight:900;font-size:clamp(26px,4.2vh,42px);font-family:Andika,"Andika New Basic",sans-serif;line-height:1.1;text-align:center}' +
  '.gxsl .rc i{font-style:normal;font-size:.62em;color:#6B3AA0;font-family:inherit}.gxsl .rc em{font-style:normal;font-size:1.2em}' +
  '.gxsl .gpl{min-height:72px;padding:6px 40px;border-radius:999px;border:4px solid #fff;background:linear-gradient(180deg,#FF6B6B,#C8102E);color:#fff;font-weight:900;font-size:clamp(28px,4.6vh,44px);font-family:inherit;cursor:pointer;box-shadow:0 8px 0 #7A0A1C}' +
  '.gxsl .gpl:active{transform:translateY(5px);box-shadow:0 3px 0 #7A0A1C}' +
  '.gxsl .gout{min-height:2.6em;text-align:center}.gxsl .gout .e{font-size:clamp(32px,5.6vh,60px);font-weight:900;color:#FFE38A;font-family:Andika,"Andika New Basic",sans-serif;cursor:pointer}' +
  '.gxsl .gout .z{font-size:clamp(26px,4vh,40px);color:#fff;font-weight:800}' +
  '.gxsl .gout.win{animation:gxWin .7s cubic-bezier(.3,1.6,.5,1)}@keyframes gxWin{0%{transform:scale(.6);opacity:0}100%{transform:none;opacity:1}}' +
  /* 🔍 找碴 */
  '.gxsp{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,22px);width:100%}' +
  '.gxsp .hd{font-size:clamp(26px,4vh,40px);font-weight:900;color:#fff;text-align:center}.gxsp .hd b{color:#FFD24A}' +
  '.gxsp .lv{font-size:clamp(20px,3vh,28px);color:#C8D3F5;font-weight:800}' +
  '.gxsp .wl{display:flex;flex-wrap:wrap;gap:.35em;justify-content:center;font-size:clamp(44px,8vh,86px);font-weight:900;font-family:Andika,"Andika New Basic",sans-serif;background:#FFF8E6;color:#2A1A00;border-radius:24px;padding:.15em .6em;border:5px dashed #C9A100}' +
  '.gxsp .wl button{font:inherit;color:inherit;background:transparent;border:0;border-radius:.2em;padding:0 .08em;cursor:pointer;min-height:56px}' +
  '.gxsp .wl button.no{animation:gxNo .4s}@keyframes gxNo{0%,100%{transform:none}25%{transform:translateX(-.12em)}75%{transform:translateX(.12em)}}' +
  '.gxsp .wl button.bad{background:#E0283C;color:#fff;box-shadow:0 0 .3em rgba(224,40,60,.7)}' +
  '.gxsp .why{display:flex;flex-direction:column;gap:6px;font-size:clamp(22px,3.4vh,34px);color:#FFB3B3;font-weight:800;text-align:center;min-height:1.4em}' +
  '.gxsp .gok{font-size:clamp(40px,7vh,74px);font-weight:900;font-family:Andika,"Andika New Basic",sans-serif;color:#fff;text-align:center;opacity:0;transition:opacity .5s;cursor:pointer}' +
  '.gxsp .gok.on{opacity:1}.gxsp .gok .g{background:rgba(255,210,74,.3);box-shadow:0 0 0 4px #FFD24A,0 0 26px #FFD24A;border-radius:.2em;padding:0 .1em;color:#FFE38A}' +
  '.gxsp .okz{font-size:clamp(26px,4vh,40px);color:#DCEAF7;font-weight:800;text-align:center;min-height:1.2em}' +
  '.gxsp .st{font-size:clamp(28px,4.4vh,44px)}' +
  '.gxsp .bt{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}.gxsp .bt button{min-height:60px;padding:4px 22px;border-radius:18px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-weight:900;font-size:clamp(22px,3.2vh,30px);font-family:inherit;cursor:pointer}' +
  '.gxsp .bt button.nx{background:#FFD24A;color:#3A2600;border-color:#FFD24A}';

/* 網頁 上 跑 的 程式（GXD ＝ 大 視窗 的 內容，頁面 塞 進來）*/
const JS = function (GXD) {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var T = [], clr = function () { T.forEach(clearTimeout); T = []; }, W = function (f, ms) { T.push(setTimeout(f, ms)); };
  var sy = function (t, done) { var ok = 0, fin = function () { if (ok) return; ok = 1; if (done) done(); }; try { window.say(t, null, { done: fin }); } catch (e) { fin(); } T.push(setTimeout(fin, 7000)); };
  var stop = function () { clr(); try { if (window.sayStop) sayStop(); } catch (e) {} };
  var o = document.createElement('div'); o.id = 'gxo'; document.body.appendChild(o);
  var close = function () { stop(); o.classList.remove('on'); o.innerHTML = ''; };
  o.addEventListener('click', function (e) {
    var b = e.target.closest('.gxx'); if (b) { close(); return; }
    var s = e.target.closest('[data-say]'); if (s) sy(s.getAttribute('data-say'));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && o.classList.contains('on')) close(); });
  var open = function (title, inner) { stop(); o.innerHTML = '<button class="gxx" type="button">✖ 關閉</button><div class="gxt">' + title + '</div><div class="gxs" id="gxs">' + inner + '</div>'; o.classList.add('on'); o.scrollTop = 0; };

  /* 大 視窗：一幕 一幕 出現（每 一幕 有 say 就 唸）*/
  var info = function (k) {
    var d = GXD[k]; if (!d) return;
    open(d.t, d.s.map(function (x, n) { return '<div class="gxst" data-n="' + n + '">' + x.h + '</div>'; }).join('') +
      '<div class="gxbt"><button type="button" id="gxAg">🔁 再 演 一次</button></div>');
    var go = function () { stop(); var L = o.querySelectorAll('.gxst'); [].forEach.call(L, function (x) { x.classList.remove('in'); });
      var k2 = 0, nx = function () { if (k2 >= L.length) return; var el = L[k2], dd = d.s[k2++]; el.classList.add('in');
        if (dd.say) sy(dd.say, function () { W(nx, 500); }); else W(nx, dd.ms || 1300); }; W(nx, 250); };
    $('gxAg').onclick = go; go();
  };

  /* 🪄 縮寫 魔法（I am ➜ I’m）＋ ❓ 問句 魔法（He is ➜ Is he）*/
  var span = function (w) { return '<span class="gw">' + esc(w) + '</span>'; };
  var magic = function (c, q) {
    /* 沒有 寫 mg ＝ 照 卡片 現在 的 每 一行（替換字 換 過 的 也 一樣）：I am ten. ➜ I’m ten. */
    var cut = function (x) { return x.replace(/\b(am|is|are)\b/, function (m) { return { am: "’m", is: "’s", are: "’re" }[m]; }).replace(/ ’/, '’'); };
    var R = c.mg || (c.rows || []).map(function (r) { var en = window.plain ? plain(r) : r.map(function (x) { return x.en; }).join(' '); en = en.replace(/'/g, '’');
      return [en, cut(en), r.map(function (x) { return x.zh; }).filter(function (z) { return z && !/^_+$/.test(z); }).join(' ')]; });
    if (!R.length) return;
    open(q ? '❓ 問句 魔法' : '🪄 縮寫 魔法', R.map(function (r, n) {
      return '<div class="gmr" data-n="' + n + '"><span class="gmn">' + (n + 1) + '</span><div class="gml" id="gml' + n + '"></div><div class="gmz" id="gmz' + n + '">' + esc(r[2] || '') + '</div></div>'; }).join('') +
      '<div class="gmf" id="gmf">' + (q ? '❓ am／is／are 跳 到 最 前面 ＋ 句點 . 變 問號 ?' : '🪄 am／is／are 的 第一個 字母 不見 了 ➜ 換成 ’') + '</div>' +
      '<div class="gxbt"><button type="button" id="gxAg">🔁 再 變 一次</button><button type="button" id="gxSl">🐢 慢慢 變</button></div>');
    var slow = 1;
    var run = function () {
      stop(); $('gmf').classList.remove('on');
      R.forEach(function (r, n) { $('gml' + n).innerHTML = r[0].split(' ').map(span).join(' '); });
      var k = 0, nx = function () {
        if (k >= R.length) { $('gmf').classList.add('on'); return; }
        var n = k++, r = R[n], box = $('gml' + n), row = box.parentNode;
        [].forEach.call(o.querySelectorAll('.gmr'), function (x) { x.classList.toggle('now', x === row); });
        row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        var ws = [].slice.call(box.querySelectorAll('.gw')), bi = -1;
        ws.forEach(function (w, j) { if (bi < 0 && /^(am|is|are)$/i.test(w.textContent)) bi = j; });
        var done = function () { sy(r[1], function () { W(nx, 500 * slow); }); };
        sy(r[0], function () {
          if (bi < 0 && q && r[3] === 'do') {   /* Do 從 上面 掉 下來 到 最 前面，Y 變 y、. 變 ? */
            box.insertAdjacentHTML('afterbegin', '<span class="gw hl"><span class="ap" style="color:#FFE38A">Do</span></span> ');
            W(function () { box.innerHTML = r[1].split(' ').map(span).join(' '); box.firstChild.classList.add('hl'); box.lastChild.classList.add('hl'); done(); }, 1500 * slow); return; }
          if (bi < 0) { box.innerHTML = r[1].split(' ').map(span).join(' '); W(done, 400); return; }
          if (!q) {
            /* 縮寫：be 的 第一個 字母 變 紅、放大 ➜ 不見 ➜ ’ 掉 下來 ➜ 空格 合起來 */
            var be = ws[bi], tx = be.textContent; be.innerHTML = '<span class="gl">' + tx.charAt(0) + '</span>' + esc(tx.slice(1));
            ws[bi - 1].classList.add('hl'); be.classList.add('hl');
            W(function () { be.querySelector('.gl').classList.add('red'); }, 500 * slow);
            W(function () { be.querySelector('.gl').classList.add('gone'); }, 1300 * slow);
            W(function () { be.insertAdjacentHTML('afterbegin', '<span class="ap">’</span>'); var g = be.previousSibling; if (g && g.nodeType === 3) { var s = document.createElement('span'); s.className = 'gap'; s.textContent = ' '; be.parentNode.replaceChild(s, g); W(function () { s.classList.add('shut'); }, 60); } }, 1900 * slow);
            W(function () { box.innerHTML = r[1].split(' ').map(span).join(' '); box.firstChild.classList.add('hl'); done(); }, 2800 * slow);
          } else {
            /* 問句：be 跳 到 最 前面（FLIP）＋ 句點 變 問號 */
            var be2 = ws[bi], first = ws[0], r0 = first.getBoundingClientRect(), r1 = be2.getBoundingClientRect();
            be2.classList.add('hl'); be2.style.zIndex = 3;
            W(function () { be2.style.transform = 'translate(' + (r0.left - r1.left) + 'px,-0.9em)'; for (var j = 0; j < bi; j++) ws[j].style.transform = 'translateX(' + (r1.width + 14) + 'px)'; }, 500 * slow);
            W(function () { box.innerHTML = r[1].split(' ').map(span).join(' '); box.firstChild.classList.add('hl'); var L = box.lastChild; L.classList.add('hl'); done(); }, 1600 * slow);
          }
        });
      };
      W(nx, 300);
    };
    $('gxAg').onclick = function () { slow = 1; run(); };
    $('gxSl').onclick = function () { slow = 1.8; run(); };
    run();
  };

  /* 卡片 畫好 以後：加 按鈕（gx）、加 主詞 切換（gxs）*/
  var deco = function () {
    var c = window.CARDS && CARDS[window.i]; if (!c) return;
    var cd = $('card'); if (!cd || !$('cardIn')) return;
    /* 按鈕 放 在 卡片 縮放 的 外面（不然 卡片 縮小 時 按鈕 也 跟著 變小）：上面 一排 主詞、下面 一排 按鈕，卡片 留 空間 */
    /* 替換字 很多 類（統整 頁）➜ 上面 一排 分類 按鈕，一次 只 顯示 一類（不然 替換字 會 蓋住 句子）*/
    var sb0 = cd.querySelector('.subs');
    if (c.tabs && sb0) {
      var K = c.tabs.map(function (x) { return x[0]; }), cur = K.indexOf(c._tab) >= 0 ? c._tab : K[0];
      var tb = sb0.querySelector('.gxtb');
      if (!tb) { tb = document.createElement('div'); tb.className = 'gxtb'; sb0.insertBefore(tb, sb0.firstChild); }
      tb.innerHTML = c.tabs.map(function (x) { return '<button type="button" data-gxt="' + x[0] + '"' + (x[0] === cur ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('');
      [].forEach.call(sb0.querySelectorAll('.subrow'), function (r) { var b = r.querySelector('.sub'); r.style.display = b && b.getAttribute('data-k') !== cur ? 'none' : ''; });
      sb0.classList.remove('many');
      try { padBottom(); } catch (e) {}
    }
    var cs = getComputedStyle(cd), pt = parseFloat(cs.paddingTop) || 0, pb = parseFloat(cs.paddingBottom) || 0, sb = cd.querySelector('.subs');
    if (c.gxs) {
      var G = []; CARDS.forEach(function (x, n) { if (x.gxs && x.gxs.g === c.gxs.g) G.push([n, x.gxs.lb]); });
      var top = document.createElement('div'); top.className = 'gxsb gxabs'; top.innerHTML = G.map(function (g) { return '<button type="button" data-gxj="' + g[0] + '"' + (g[0] === window.i ? ' class="on"' : '') + '>' + esc(g[1]) + '</button>'; }).join('');
      cd.appendChild(top); top.style.top = pt + 'px'; cd.style.paddingTop = (pt + top.offsetHeight + 8) + 'px';
    }
    if (c.gx && c.gx.length) {
      var bar = document.createElement('div'); bar.className = 'gxbar gxabs'; bar.innerHTML = c.gx.map(function (g) { return '<button type="button" data-gx="' + esc(g[1]) + '">' + g[0] + '</button>'; }).join('');
      cd.appendChild(bar); bar.style.bottom = (sb ? sb.offsetHeight + 14 : 10) + 'px'; cd.style.paddingBottom = ((sb ? sb.offsetHeight + 14 : pb) + bar.offsetHeight + 12) + 'px';
    }
    try { if (window.fit) fit(); if (window.placeNav) placeNav(); } catch (e) {}
  };
  var PT0 = 0;
  if (typeof window.draw === 'function') { var d0 = window.draw; window.draw = function (d) { d0(d); var cd = $('card'); PT0 = cd ? cd.style.paddingTop : ''; deco(); }; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gx]');
    if (b) { e.stopPropagation(); var k = b.getAttribute('data-gx'), c = CARDS[window.i];
      if (k === 'magic') magic(c, 0); else if (k === 'qmagic') magic(c, 1); else info(k); return; }
    var tg = e.target.closest('[data-gxt]');
    if (tg) { e.stopPropagation(); var cc = CARDS[window.i], cd = $('card'); cc._tab = tg.getAttribute('data-gxt');
      [].forEach.call(cd.querySelectorAll('.gxabs'), function (x) { x.remove(); }); cd.style.paddingTop = PT0; deco(); return; }
    var j = e.target.closest('[data-gxj]');
    if (j) { e.stopPropagation(); var n = +j.getAttribute('data-gxj'); if (n !== window.i) { try { stopPlay(); sayStop(); } catch (er) {} window.i = n; window.draw(0); } }
  }, true);

  window.SHOW = window.SHOW || {};
  /* 🎰 句型 拉霸機：主詞 ✕ 動作 ✕ 房間（全部 都是 正向、好笑 的 組合）*/
  SHOW.gxslot = function (box, c, api) {
    var S = c.reel[0], A = c.reel[1], P = c.reel[2];
    var cell = function (x) { return '<div class="rc"><em>' + (x[2] || '') + '</em>' + esc(x[0]) + '<i>' + esc(x[1]) + '</i></div>'; };
    box.innerHTML = '<div class="gxsl"><div class="rl">' + [S, A, P].map(function (L, n) { return '<div class="rw"><div class="rs" id="gxr' + n + '">' + cell(L[0]) + '</div></div>'; }).join('') +
      '</div><button class="gpl" type="button" id="gxGo">🎰 拉！</button><div class="gout" id="gxOut"></div></div>';
    var busy = 0;
    /* 卡片 被 點 ＝「一次 出現 一個 字」會 清掉 計時（拉霸機 停 住）➜ 遊戲 裡 的 點 不 往 外 傳 */
    box.firstChild.addEventListener('click', function (e) { e.stopPropagation(); });
    $('gxGo').onclick = function () {
      if (busy) return; busy = 1; try { sayStop(); } catch (e) {}
      var pick = [S, A, P].map(function (L) { return Math.floor(Math.random() * L.length); });
      var out = $('gxOut'); out.innerHTML = ''; out.classList.remove('win');
      [S, A, P].forEach(function (L, n) {
        var rs = $('gxr' + n), h = rs.parentNode.getBoundingClientRect().height, seq = '';
        for (var k = 0; k < 14 + n * 6; k++) seq += cell(L[Math.floor(Math.random() * L.length)]);
        seq += cell(L[pick[n]]); rs.style.transition = 'none'; rs.style.transform = 'none'; rs.innerHTML = seq; void rs.offsetWidth;
        rs.style.transition = 'transform ' + (1.2 + n * .6) + 's cubic-bezier(.2,.7,.2,1)'; rs.style.transform = 'translateY(-' + ((14 + n * 6) * h) + 'px)';
      });
      api.T(function () {
        var s = S[pick[0]], a = A[pick[1]], p = P[pick[2]];
        var en = s[0] + ' ' + a[0] + ' in the ' + p[0] + '.', zh = s[1] + ' 正在 ' + p[1] + ' ' + a[1] + '。';
        out.innerHTML = '<div class="e" data-say="' + esc(en) + '">' + esc(en.replace(/'/g, '’')) + '</div><div class="z">' + esc(zh) + '</div>'; out.classList.add('win');
        out.firstChild.onclick = function () { sy(en); };
        sy(en, function () { busy = 0; }); api.T(function () { busy = 0; }, 4000);
      }, 2600);
    };
  };

  /* 🔍 找碴 大師：點 錯 的 字（錯 的 英文 不 唸）➜ 全部 找到 ➜ 紅底 ＝ 錯、金色 ＝ 對 的 地方，唸 對 的 句子 */
  SHOW.gxspot = function (box, c, api) {
    var R = c.rounds, k = c._k || 0, r = R[k], found = {}, need = r.err.length, star = c._st || 0;
    box.innerHTML = '<div class="gxsp"><div class="lv">第 ' + (k + 1) + ' ／ ' + R.length + ' 關　⭐ ' + star + '</div>' +
      '<div class="hd">🔍 這 句 有 <b>' + need + '</b> 個 地方 錯 了，點 點看！</div>' +
      '<div class="wl" id="gxW">' + r.w.map(function (w, n) { return '<button type="button" data-n="' + n + '">' + esc(w) + '</button>'; }).join('') + '</div>' +
      '<div class="why" id="gxWhy"></div><div class="gok" id="gxOk"></div><div class="okz" id="gxOz"></div>' +
      '<div class="bt"><button type="button" id="gxH">💡 提示</button><button type="button" class="nx" id="gxN" style="display:none">➡ 下一關</button></div></div>';
    var fin = function () {
      $('gxH').style.display = 'none';
      var ok = $('gxOk'); ok.innerHTML = '✅ ' + r.ok.map(function (w, n) { return r.g.indexOf(n) >= 0 ? '<span class="g">' + esc(w) + '</span>' : esc(w); }).join(' ');
      ok.setAttribute('data-say', r.ok.join(' ')); ok.classList.add('on'); $('gxOz').textContent = r.zh;
      sy(r.ok.join(' ')); $('gxN').style.display = '';
    };
    var hit = function (n) {
      if (found[n]) return;
      var b = box.querySelector('#gxW [data-n="' + n + '"]'), e = r.err.filter(function (x) { return x[0] === n; })[0];
      if (!e) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; }
      found[n] = 1; b.classList.add('bad'); $('gxWhy').insertAdjacentHTML('beforeend', '<div>❌ ' + esc(e[1]) + '</div>');
      if (Object.keys(found).length === need) { c._st = (c._st || 0) + 1; box.querySelector('.lv').innerHTML = '第 ' + (k + 1) + ' ／ ' + R.length + ' 關　⭐ ' + c._st; api.T(fin, 500); }
    };
    box.firstChild.addEventListener('click', function (e) { e.stopPropagation(); });
    box.querySelector('#gxW').onclick = function (e) { var b = e.target.closest('[data-n]'); if (b) hit(+b.getAttribute('data-n')); };
    $('gxH').onclick = function () { var e = r.err.filter(function (x) { return !found[x[0]]; })[0]; if (!e) return; var b = box.querySelector('#gxW [data-n="' + e[0] + '"]'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); b.style.outline = '4px solid #FFD24A'; };
    $('gxN').onclick = function () { c._k = (k + 1) % R.length; if (window.sayStop) sayStop(); c._restart(); };
  };
};
module.exports = { CSS, html: d => '<script>/* 🪄 lesson/_gx.js */\n(' + JS.toString() + ')(' + JSON.stringify(d).replace(/</g, '\\u003c') + ');</script>' };
