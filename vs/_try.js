/* vs/_try.js — 試玩（2026-12-29 第一百五十次；老師訊息 131：「學生必須答完 5 題，才能進入 PK 戰鬥的遊戲畫面。」）
 * 試玩頁 listen/2026-12-28_ACT/ 點一張卡 ➜ vs/index.html?try=me_blade：跟上課一模一樣（四選一 5 題 ➜ 選主角 ➜ PK ➜ 再 5 題 ➜ PK…），差別只有：
 *   one=1 ＝ 一人一台（老師 2026-12-29 訊息 135）：題目、PK 都用整個畫面，對手 ＝ 電腦；
 *   不用登入、不連伺服器、不記成績；右邊 ＝ 電腦（two=1 ＝ 兩個人一起玩）；now=1 ＝ 先看 PK，不用先答題（老師先看樣子用）；g=3 ＝ 三年級的題目。
 *   fr=1&tp=f2g ＝ 🏫 教室前面的觸控螢幕：抽兩位學生上台 PK（老師 2027-01-01 訊息 188-4：「有的班級我不想請他們用平板，只請兩位或者輪流抽兩位學生到教室前方的觸控螢幕進行兩人 PK」）：
 *     答 5 題 ➜ PK 一場（7 種輪流）➜〔換兩位同學〕；題目 ＝ 期末的加密題庫，鑰匙 ＝ 這台電腦打過通關密語；前面出過的題目，下一組先不出。
 *   mv=12 ＝ ⚡ 一個畫面 12 種招式、累積分數解鎖（預覽頁 listen/2027-01-02_MV12/；總清單 2-18；程式 vs/mv12.js）；mv=all ＝ 12 招一次看完。cmp=2 ＝ 從這一頁來的（3 招、12 招比一比）。
 *   hr=1 ＝ 🧙 六位新主角（預覽頁 listen/2027-01-02_HERO/；總清單 1-10；程式 vs/a3/me_pick2.js）；cmp=3 ＝ 從那一頁來的（現在的、新的比一比）。
 *   cmp=1 ＝ 🏎 兩種版面比一比（預覽頁 listen/2027-01-02_RACE/；總清單 2-21）：一場打完 ➜ 排好幾個字、按錯幾次記在這台（localStorage racecmp），不送出去。
 * 🔒 這裡不可以送任何成績、不可以寫任何資料；「好玩幾顆星」回到試玩頁才給。 */
var VSTRY = (function () {
  var Q = location.search, g = function (n) { return (new RegExp('[?&]' + n + '=([^&#]*)').exec(Q) || [])[1] || ''; }, m = /^[a-z_]{2,20}$/.test(g('try')) ? g('try') : '', T = [], S = null;
  var CMP = /^[123]$/.test(g('cmp')) ? +g('cmp') : 0, BACK = CMP ? '../listen/2027-01-02_' + ['RACE', 'MV12', 'HERO'][CMP - 1] + '/index.html' : '../listen/2026-12-28_ACT/index.html', NW = function () { return typeof VSTP !== 'undefined'; };
  function clr() { T.forEach(clearTimeout); T = []; }
  return {
    cmp: CMP, back: BACK,
    /* 兩種版面比一比：真的學生（電腦不算）排好幾個字、按錯幾次、一場幾秒 */
    keep: function (r) { if (CMP !== 1 || !r || !r.got) return; try { var K = 'racecmp', D = JSON.parse(localStorage.getItem(K) || '{}'), n = this.two ? 2 : 1, i, L = D[m] = (D[m] || []).slice(-39); for (i = 0; i < n; i++) L.push([r.got[i] || 0, (r.miss || [])[i] || 0, r.sec || 0, r.done[i] || 0]); localStorage.setItem(K, JSON.stringify(D)); } catch (e) { } },
    hr: g('hr') === '1', mv: /^(12|all)$/.test(g('mv')) ? g('mv') : '', m: m, tp: /^f2[a-eg]$/.test(g('tp')) ? g('tp') : '', fr: g('fr') === '1', fg: (function () { try { return localStorage.getItem('vsfg') === '0' ? 0 : 1; } catch (e) { return 1; } })(), seen: [[], []], two: g('two') === '1', one: g('one') === '1', now: g('now') === '1', g: g('g') === '3' ? 3 : 4, n: 0,
    name: function (k) { return k ? (this.two ? '右邊' : '電腦') : this.one ? '你' : '左邊'; },
    /* 右邊的電腦：想 2.5～6 秒，十題對八題 */
    bot: function (st, tap, alive) { clr(); if (this.two || !st || !st.cur) return; var c = st.cur.q[1], n = c && c.ord ? c.ord.length : 0, my = st.cur; if (!n) return; var go = function () { if (alive() !== my || c.pick != null) return; if (c.wt) { T.push(setTimeout(go, window.__VSFAST ? 40 : 1500 + Math.random() * 2000)); return; } tap(1, Math.random() < .8 ? 0 : 1 + Math.floor(Math.random() * (n - 1))); }; T.push(setTimeout(go, window.__VSFAST ? 60 : 2500 + Math.random() * 3500)); },   /* 聽力題：聽完才選 */
    /* 前面的觸控螢幕：一場打完 ➜ 換兩位同學、同樣兩位再來 */
    frEnd: function (r, cover, again) { var w = !r || r.win < 0 ? '🤝 平手！' : r.win === 0 ? '👈 左邊贏了！' : '右邊贏了！ 👉';
      cover(w, '👏 給兩位同學掌聲！', '<button id="vty1" class="vbig">👥 換兩位同學</button><button id="vty2" class="vghost">🔁 同樣兩位，再 5 題</button><button id="vty3" class="vghost">⬅ 結束</button>');
      document.getElementById('vty1').onclick = function () { again(2); }; document.getElementById('vty2').onclick = function () { again(0); }; document.getElementById('vty3').onclick = this.bye; },
    bye: function () { try { window.close(); } catch (e) { } setTimeout(function () { location.href = '../g3mid/x25go.html'; }, 250); },
    bar: function () { var d = document.createElement('a'); d.id = 'vtryb'; d.href = BACK; d.textContent = '⬅ 回試玩頁'; if (this.fr) { d.href = '#'; d.textContent = '⬅ 結束'; d.onclick = function (e) { e.preventDefault(); VSTRY.bye(); }; } document.body.appendChild(d); },
    /* 一場 PK 打完：再玩一次、換別種、給星星 */
    end: function (r, cover, again) { if (this.fr) { this.frEnd(r, cover, again); return; } this.keep(r); var win = !r ? '' : r.win < 0 ? '🤝 平手！' : r.win === 0 ? '🏆 ' + this.name(0) + '贏了！' : this.one ? '這一次電腦贏了，再挑戰一次！' : '🏆 ' + this.name(1) + '贏了！', x = this; if (NW()) { x.n++; VSTP.end(win || '🏁 答完 ' + (x.mv ? 8 : 5) + ' 題了！', again); return; } cover(win || '🏁 這一場結束了', '上課的時候：再答 5 題 ➜ 下一場 PK', '<button id="vty1" class="vbig">▶ 再答 5 題，再 PK</button><button id="vty2" class="vghost">⚔️ 只要 PK</button><a class="vbig" href="' + BACK + '?rate=' + m + (this.two ? '&two=1' : '') + '">💬 說說你的想法</a>');
      document.getElementById('vty1').onclick = function () { again(0); }; document.getElementById('vty2').onclick = function () { again(1); }; x.n++; }
  };
})();
