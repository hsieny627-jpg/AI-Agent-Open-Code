/* review/_build.js — 2026-11-30 第六十六次 第 10 點：老師 一秒 審查 頁（review/fin.html）
 * 老師：「請以 獨立 頁面 與 連結：讓 老師 能 快速 一秒 直接 審視 任何 一部 秒懂 動畫 和 任何 一個 闖關 題目 和 題目 的 答案 選項。」
 * 內容：三年級／四年級 期末 25 題 闖關 ➜ ① 🎬 每 一部 秒懂 動畫（〔▶ 播放〕＝ 老師 專用 tfin.html#rv=關卡；每 一頁 的 英文、中文、💡 直接 列 出來）
 *        ② 📝 每 一題（題號、類似／全新／⛔ 不再 出、題目、✅ 正確 答案、其他 選項、中文）
 * 只有「在 這台 電腦 登入過 老師看板」才 打得開（跟 t25.html 一樣，score/_c25.js gateTeacher）。node review/_build.js */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const BANK = require('../score/_bank.js'), C25 = require('../score/_c25.js');
const G3 = require('../g3mid/_data.js'), MT = require('../midterm/_data.js');
const R3 = require('../g3mid/_fin_rva.js'), R4 = require('../midterm/_fin_rva.js');
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s || '').replace(/<[^>]+>/g, '');
function grade(g) {
  const F = g === 3 ? G3.FIN : null, XB = g === 3 ? G3.FIN.XF : MT.FIN4.XBF, XORD = g === 3 ? G3.FIN.XORDF : MT.FIN4.XORDF, GM = g === 3 ? G3.FIN.GM : MT.FIN4.GMF, LESF = g === 3 ? G3.FIN.LESF : MT.FIN4.LESF;
  const R = g === 3 ? R3 : R4, site = g === 3 ? 'g3mid' : 'midterm', B = BANK[g === 3 ? 'g3gm_g3f-f25' : 'g4gm_g4f-f25'];
  const lv = [{ id: 'dc', ic: '🔓', nm: '句子 解碼' }].concat(GM.map(x => ({ id: x.id, ic: x.ic, nm: x.nm })));
  /* ① 動畫 */
  let an = '<div class="anl">';
  [3, 4].forEach(u => { const L = LESF[u]; an += '<details class="an"><summary><a class="play" href="../' + site + '/tfin.html#les=' + u + '" target="_blank">▶ 播放</a><b>🔓 ' + esc(L.title) + '</b><small>' + L.s.length + ' 頁</small></summary><ol>' +
    L.s.map(S => { const T = S.eq ? [S.eq.a, S.eq.b] : [{ t: S.t }]; return '<li>' + T.map(x => '<div class="wl">' + x.t.map(p => '<span><b>' + esc(p[0]) + '</b><i>' + esc(p[1] || '　') + '</i></span>').join('') + '</div>').join('<div class="eqs">＝</div>') + '<div class="zz">' + esc(S.z || (S.eq && S.eq.z) || '') + '</div></li>'; }).join('') + '</ol></details>'; });
  lv.forEach(l => { const a = R.list.filter(x => x.id === l.id)[0]; if (!a) return;
    an += '<details class="an"><summary><a class="play" href="../' + site + '/tfin.html#rv=' + l.id + '" target="_blank">▶ 播放</a><b>' + esc(a.ic + ' ' + a.nm) + '</b><small>' + a.sc.length + ' 頁</small></summary><ol>' +
      a.sc.map(c => '<li><div class="hh">' + esc(c.h) + '</div>' + [c.t, c.t2].filter(Boolean).map(t => '<div class="wl">' + t.map(p => '<span><b>' + esc(p[0]) + '</b><i>' + esc(p[1] || '　') + '</i></span>').join('') + '</div>').join('<div class="eqs">＝</div>') +
        '<div class="zz">' + esc(c.z) + '</div>' + (c.n ? '<div class="nn">💡 ' + esc(strip(c.n)) + '</div>' : '') + '</li>').join('') + '</ol></details>'; });
  an += '</div>';
  /* ② 題目 */
  let qs = '';
  lv.forEach(l => { const rows = []; XORD.forEach(([id, j], k) => { if (id !== l.id) return; const c = XB[id][j], b = B.qs[k] || {};
      if (c.lv) return '';   /* 第一百零四次：只 在 現場任務 出 的 3 題 不 列 在 公開 審查 頁 */
      const st = c.off ? '<span class="off">⛔ 不再 出</span>' : '';   /* 第一百零四次：這 一頁 是 公開 的，不 再 標「🔁 類似」（會 讓 人 以為 跟 考卷 一樣）*/
      const o = (b.o || []).map(x => strip(x));
      rows.push('<tr class="' + (c.off ? 'offr' : '') + '"><td class="no">' + (k + 1) + '</td><td>' + st + '</td><td class="qq">' + esc(strip(b.q).replace(/^\S+\s/, '')) + '</td><td class="ok">✅ ' + esc(o[0] || '') + '</td><td class="ng">' + o.slice(1).map(x => '<span>' + esc(x) + '</span>').join('') + '</td><td class="zh">' + esc(strip(b.h)) + '</td></tr>'); });
    if (!rows.length) return; const on = rows.filter(r => !/offr/.test(r)).length;
    qs += '<details class="lv" open><summary><b>' + esc(l.ic + ' ' + l.nm) + '</b><small>會 出 ' + on + ' 題' + (rows.length > on ? '（⛔ ' + (rows.length - on) + ' 題 不再 出）' : '') + '</small></summary><table><tr><th>題號</th><th>狀態</th><th>題目</th><th>正確 答案</th><th>其他 選項</th><th>中文</th></tr>' + rows.join('') + '</table></details>'; });
  return { an, qs };
}
const G = [3, 4].map(grade);
const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${C25.gateTeacher(3).replace("location.replace('../go25/closed.html?t=1&g=3')", "location.replace('../go25/closed.html?t=1&g=3')")}
<title>期末 闖關 審查</title>
<!-- review/_build.js 產生（不要 直接 改）-->
<style>
:root{--bg:#0B1026;--card:#141C3A;--ink:#fff;--gold:#FFD54A;--ok:#2EE59D;--ng:#FF8A8A}
body{margin:0;background:var(--bg);color:var(--ink);font:600 22px/1.5 'Noto Sans TC',Andika,sans-serif;padding:16px}
h1{font-size:34px;margin:6px 0 4px;color:var(--gold)}.sub{font-size:20px;opacity:.85;margin-bottom:12px}
.top{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 16px}.top a,.tab{display:inline-flex;align-items:center;min-height:56px;padding:4px 20px;border-radius:16px;background:#22324A;color:#fff;text-decoration:none;border:3px solid #6F86A6;font-size:24px;cursor:pointer}
.tab.on{border-color:var(--gold);background:#3A3010;color:#FFE38A}
h2{font-size:30px;margin:18px 0 8px}
details{background:var(--card);border-radius:16px;margin:8px 0;padding:8px 14px;border:2px solid #2A3A66}
summary{cursor:pointer;display:flex;align-items:center;gap:14px;flex-wrap:wrap;min-height:56px;font-size:26px}summary small{opacity:.8;font-size:20px}
.play{display:inline-flex;align-items:center;min-height:52px;padding:2px 18px;border-radius:14px;background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;text-decoration:none;font-weight:800}
ol{margin:6px 0 6px 0;padding-left:34px}li{margin:10px 0;padding:8px 10px;border-radius:12px;background:#0F1730}
.hh{color:var(--gold);font-size:22px}.wl{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:flex-end}.wl span{display:inline-flex;flex-direction:column;align-items:center}
.wl b{font:700 30px Andika,sans-serif}.wl i{font-style:normal;color:#FFE9A8;font-size:20px;border-top:2px solid #3A5070;min-width:1.4em;text-align:center}
.eqs{font-size:26px;color:var(--gold);margin:2px 0}.zz{color:#BDE7FF}.nn{color:#C9FFD9;font-size:20px}
table{width:100%;border-collapse:collapse;font-size:21px}th,td{border-bottom:1px solid #2A3A66;padding:8px 6px;text-align:left;vertical-align:top}th{color:var(--gold);font-size:19px}
td.no{font:700 22px Andika;width:3em}td.qq{font-family:Andika,'Noto Sans TC';font-size:23px}td.ok{color:var(--ok);font-family:Andika,'Noto Sans TC';font-weight:800}
td.ng span{display:inline-block;margin:2px 8px 2px 0;padding:0 8px;border-radius:8px;background:#2A1520;color:var(--ng);font-family:Andika,'Noto Sans TC'}td.zh{color:#BDE7FF;font-size:19px}
.sim{color:#FFB347}.nw{color:#5EC8FF}.off{color:#999}tr.offr{opacity:.45}
.g{display:none}.g.on{display:block}
@media(max-width:820px){table,tr,td,th{display:block}th{display:none}td{border:0;padding:2px 4px}tr{border-bottom:2px solid #2A3A66;padding:8px 0}}
</style></head><body>
<h1>🔍 期末 25 題 闖關：老師 審查 頁</h1>
<div class="sub">點〔▶ 播放〕＝ 馬上 看 那一部 動畫（新 分頁）。題目：✅ 正確 答案、⛔ 不再 出（舊 題 換掉 了）。全部 題目 都 是 老師 依 課本 自己 設計 的 練習 題。</div>
<div class="top"><button class="tab on" data-g="3">三年級</button><button class="tab" data-g="4">四年級</button><a href="../teacher/index.html">回 老師看板</a><a href="../index.html">🏠 總首頁</a></div>
${G.map((x, i) => `<div class="g${i ? '' : ' on'}" id="g${i + 3}"><h2>🎬 秒懂 動畫（${i ? '四' : '三'}年級）</h2>${x.an}<h2>📝 題目 和 答案（${i ? '四' : '三'}年級）</h2>${x.qs}</div>`).join('')}
<script>document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.tab');if(!b)return;[].forEach.call(document.querySelectorAll('.tab'),function(x){x.classList.toggle('on',x===b)});[].forEach.call(document.querySelectorAll('.g'),function(x){x.classList.toggle('on',x.id==='g'+b.dataset.g)})});</script>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'fin.html'), html);
console.log('review/fin.html 好了（' + Math.round(html.length / 1024) + ' KB）');
