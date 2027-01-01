/* score/_mic.js — 🎤 平板的「收音孔」在哪裡：秒懂動畫（老師 2027-01-01 訊息 191 第 2 點 (4)：「『靠近平板』請改成『請靠近平板收音孔』, 並請用秒懂動畫和秒懂圖示幫助學生秒懂：平板[收音孔]位置」）
 *   MICP(多的 class) ＝ 一張會動的圖：這台 iPad 現在怎麼拿，就照那個方向畫；黃色圈 ＝ 收音孔；嘴巴靠近 ➜ 聲音條變高 ➜ ✔。大小改 --mh（高度）。加 class ok ＝ 聽到了（停在靠近、綠色）
 *   位置根據 Apple 官方的圖：
 *     有圓按鈕的 iPad（第 5～9 代）＝ 上緣正中間，前鏡頭的正上方（背面那張圖，上緣正中間的小洞）
 *       第 5、6 代 https://support.apple.com/guide/ipad/ipad-6th-generation-ipad385b4339/16.0/ipados/16.0 、第 9 代 https://support.apple.com/guide/ipad/ipad-9th-generation-ipada6b7a0b6/16.0/ipados/16.0
 *     第 10 代、A16、Air（M2 以後）、Pro（M4 以後）＝ 前鏡頭旁邊的小洞，在長的那一邊  https://support.apple.com/en-us/102213
 *   學生的平板 ＝ 第 5、6、9 代（老師 2027-01-01 訊息 194），都有圓按鈕 ➜ 老師的電腦、認不出來的機型，一律畫有圓按鈕的這一種
 *   ⚠ Air 第 4、5 代跟第 10 代螢幕一樣大，網頁分不出來（它們的鏡頭在短的那一邊）➜ 所以畫面上一定寫「鏡頭旁邊的小洞」，學生找鏡頭就找得到
 *   檢查用：window.__MICAT = { home: 1, lng: 0, s: 't'｜'r'｜'b'｜'l' }。_quiet.js、老師看板都放這一份；只寫舊語法（iOS 14）*/
function MICSRC() {
  function at() { var a, b, r = window.orientation, pad, home, lng; if (window.__MICAT) return window.__MICAT; a = Math.min(screen.width, screen.height); b = Math.max(screen.width, screen.height); pad = /iPad/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    home = !pad || a === 768 || a === 810 || b === 1112; lng = !home && (a === 820 || b === 1210 || b === 1376); if (typeof r !== 'number') r = window.innerWidth > window.innerHeight ? 90 : 0;
    return { home: home ? 1 : 0, lng: lng ? 1 : 0, s: (lng ? { 0: 'r', 90: 't', '-90': 'b', 180: 'l' } : { 0: 't', 90: 'l', '-90': 'r', 180: 'b' })[r] || 't' }; }
  function draw() { var G = at(), L = G.lng, hw = L ? 73 : 52, hh = L ? 52 : 73, bz = G.home ? 15 : 8, bs = G.home ? 6 : 8, s = G.s, rot = { t: 0, r: 90, b: 180, l: 270 }[s], D = { t: [0, -1], r: [1, 0], b: [0, 1], l: [-1, 0] }[s], up = hh + 54, dn = hh + 5, sd = hw + 5;
    var vb = s === 't' ? [-sd, -up, sd * 2, up + dn] : s === 'b' ? [-sd, -dn, sd * 2, up + dn] : s === 'r' ? [-dn, -sd, up + dn, sd * 2] : [-up, -sd, up + dn, sd * 2], hx = L ? 4.5 : 0, hy = L ? -(hh - 4) : -hh, cx = L ? -4.5 : 0, cy = G.home ? -(hh - 7.5) : -(hh - 4), flat = s === 'l' || s === 'r', tg = hh - bz - (flat ? 41 : G.home ? 18 : 21), mo = hh + 29, i, B = '', A = '';
    /* 收音孔在「現在這個方向」的座標 */ var P = { t: [hx, hy], r: [-hy, hx], b: [-hx, -hy], l: [hy, -hx] }[s], M = [D[0] * mo + (flat ? 0 : P[0]), D[1] * mo + (flat ? P[1] : 0)], T = [D[0] * tg, flat ? -18 : D[1] * tg];
    for (i = 0; i < 5; i++) B += '<rect class="m9b" style="--i:' + i + '" x="' + (-27 + i * 12) + '" y="' + (flat ? 4 : -15 - D[1] * 13) + '" width="7" height="30" rx="3.5"/>';
    for (i = 0; i < 3; i++) { var q = 9 + i * 5; A += '<path class="m9a" style="--i:' + i + '" d="M' + (hx - q * .7) + ' ' + (hy - 3 - q) + 'q' + (q * .7) + ' ' + (q * .42) + ' ' + (q * 1.4) + ' 0"/>'; }
    return [(vb[2] / vb[3]).toFixed(3), '<svg viewBox="' + vb.join(' ') + '" style="--mx:' + D[0] * 20 + 'px;--my:' + D[1] * 20 + 'px"><g transform="rotate(' + rot + ')"><rect class="m9f" x="' + -hw + '" y="' + -hh + '" width="' + hw * 2 + '" height="' + hh * 2 + '" rx="11"/><rect class="m9s" x="' + (-hw + bs) + '" y="' + (-hh + bz) + '" width="' + (hw - bs) * 2 + '" height="' + (hh - bz) * 2 + '" rx="3"/>' +
      (G.home ? '<circle class="m9h" cx="0" cy="' + (hh - 7.5) + '" r="5"/>' : '') + '<circle class="m9c" cx="' + cx + '" cy="' + cy + '" r="2.7"/><circle class="m9k" cx="' + cx + '" cy="' + cy + '" r="1.1"/>' + A + '<circle class="m9r" cx="' + hx + '" cy="' + hy + '" r="8"/><circle class="m9r m9q" cx="' + hx + '" cy="' + hy + '" r="8"/><circle class="m9o" cx="' + hx + '" cy="' + hy + '" r="3.3"/></g>' + B +
      '<line class="m9l" x1="' + T[0] + '" y1="' + T[1] + '" x2="' + (P[0] - D[0] * 9) + '" y2="' + (P[1] - D[1] * 9) + '"/><g class="m9t"><rect x="' + (T[0] - 39) + '" y="' + (T[1] - 16) + '" width="78" height="32" rx="9"/><text x="' + T[0] + '" y="' + (T[1] + 8) + '">收音孔</text></g><g class="m9m"><image href="../saypic/mouth.webp" x="' + (M[0] - 21) + '" y="' + (M[1] - 21) + '" width="42" height="42"/></g></svg>']; }
  var on = 0;
  function re() { [].slice.call(document.querySelectorAll('.mic9')).forEach(function (e) { var d = draw(); e.style.setProperty('--r', d[0]); e.innerHTML = d[1]; }); }
  return function (c) { if (!on) { on = 1; var t = 0; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(re, 120); }); } var d = draw(); return '<span class="mic9 ' + (c || '') + '" style="--r:' + d[0] + '">' + d[1] + '</span>'; };
}
const CSS = [
  '.mic9{display:inline-block;vertical-align:middle;line-height:0;--mh:180px;--sq:1}.mic9 svg{display:block;height:var(--mh);width:calc(var(--mh)*var(--r));overflow:visible}',
  '.m9f{fill:#20242F;stroke:#B9C3DA;stroke-width:2.4}.m9s{fill:#16307C}.m9h{fill:#2C3242;stroke:#8792AC;stroke-width:1.2}.m9c{fill:#0A0C12;stroke:#7C88A6;stroke-width:.8}.m9k{fill:#4D78C9}.m9o{fill:#FFE13A;stroke:#241a00;stroke-width:.7}.m9r{fill:none;stroke:#FFE13A;stroke-width:2.6}.m9q{transform-box:fill-box;transform-origin:center;animation:m9q calc(1.4s*var(--sq)) ease-out infinite}.m9l{stroke:#FFE13A;stroke-width:2.4;stroke-linecap:round}.m9t rect{fill:#FFE13A}.m9t text{font-size:22.5px;font-weight:900;fill:#241a00;text-anchor:middle;font-family:inherit}',
  '.m9a{fill:none;stroke:#7BE0FF;stroke-width:2.6;stroke-linecap:round;opacity:0;animation:m9a calc(4.4s*var(--sq)) calc(var(--i)*.1s) infinite}.m9b{fill:#6BFFA8;transform-box:fill-box;transform-origin:center;transform:scaleY(.2);animation:m9b calc(4.4s*var(--sq)) infinite}.m9m{animation:m9m calc(4.4s*var(--sq)) ease-in-out infinite}',
  '@keyframes m9q{0%{transform:scale(1);opacity:1}100%{transform:scale(2.3);opacity:0}}@keyframes m9m{0%,26%{transform:translate(var(--mx),var(--my));opacity:.55}44%,92%{transform:none;opacity:1}100%{transform:translate(var(--mx),var(--my));opacity:.55}}@keyframes m9a{0%,44%{opacity:0}50%{opacity:1}57%{opacity:.25}64%{opacity:1}71%{opacity:.25}78%{opacity:1}92%,100%{opacity:0}}',
  '@keyframes m9b{0%,40%{transform:scaleY(.2)}50%{transform:scaleY(calc(.5 + var(--i)*.1))}60%{transform:scaleY(calc(1 - var(--i)*.1))}70%{transform:scaleY(calc(.55 + var(--i)*.1))}80%{transform:scaleY(calc(1 - var(--i)*.08))}92%,100%{transform:scaleY(.2)}}',
  /* 聽到了：停在靠近的樣子，綠色 */ '.mic9.ok .m9m,.mic9.ok .m9a,.mic9.ok .m9b,.mic9.ok .m9q{animation:none}.mic9.ok .m9m{opacity:1;transform:none}.mic9.ok .m9a{opacity:1}.mic9.ok .m9b{transform:scaleY(calc(.6 + var(--i)*.1))}.mic9.ok .m9r,.mic9.ok .m9l{stroke:#3BE38A}.mic9.ok .m9o,.mic9.ok .m9t rect{fill:#3BE38A}'
].join('');
module.exports = { css: CSS, js: 'window.MICP=(' + MICSRC.toString() + ')();' };
