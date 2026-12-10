/* listen/2026-12-09_P94/_build.js — 第九十四次 h 開頭 的 字：舊 ↔ 新 試聽 頁（node listen/2026-12-09_P94/_build.js）
 * 資料 ＝ _pick.json（tools/h_pick94.py）：{ 路徑: [字, 舊 聽寫, 新 聽寫, 用 哪 一種(-1 ＝ 沒 改), 放大 幾 倍] } */
const fs = require('fs'), path = require('path'), D = __dirname;
const P = JSON.parse(fs.readFileSync(path.join(D, '_pick.json'), 'utf8'));
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const LV = ['強（30%）', '中（18%）', '輕（12%）'];
const rows = Object.entries(P).map(([p, v]) => ({ p, w: v[0], t0: v[1], t1: v[2], k: v[3], old: 'old/' + p.replace(/\//g, '__'), nw: '../../' + p.split('/').map(encodeURIComponent).join('/') }));
const ch = rows.filter(r => r.k >= 0), no = rows.filter(r => r.k < 0);
const first = ch.filter(r => /^phonics\/au\/(h-ae-t|az_hat)\.mp3$/.test(r.p)).concat(ch.filter(r => /hat/.test(r.w)).slice(0, 1));
const card = r => '<div class="c' + (r.k < 0 ? ' n' : '') + '"><b>' + esc(r.w) + '</b><small>' + esc(r.p.replace(/^.*\//, '')) + '</small>' +
  '<span><button data-a="' + esc(r.old) + '">🔊 舊</button>' + (r.k >= 0 ? '<button class="g" data-a="' + esc(r.nw) + '">🔊 新</button>' : '') + '</span>' +
  '<i>電腦 聽寫：舊「' + esc(r.t0) + '」' + (r.k >= 0 ? ' ➜ 新「' + esc(r.t1) + '」· ' + LV[r.k] : ' · 沒 改') + '</i></div>';
const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>第九十四次 h 的 聲音 試聽</title>
<style>body{margin:0;background:#0E1730;color:#fff;font:20px/1.5 "Noto Sans TC","Microsoft JhengHei",sans-serif;padding:18px}h1{font-size:34px;color:#FFE27A;margin:.2em 0}h2{font-size:26px;color:#9FE3FF;margin:1em 0 .3em}
.big{background:#1B2A55;border:3px solid #FFD24A;border-radius:20px;padding:14px 18px;font-size:24px}.g0{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.c{background:#16224A;border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:4px}.c.n{opacity:.75}.c b{font-family:Andika,sans-serif;font-size:34px}.c small{color:#9FB2D3;font-size:15px}.c i{font-style:normal;font-size:16px;color:#C9D6F0}
button{min-height:48px;min-width:88px;font-size:20px;font-weight:800;border-radius:12px;border:0;margin-right:8px;background:#3A4A7A;color:#fff;cursor:pointer}button.g{background:#1E9E5A}button.on{outline:4px solid #FFE27A}</style></head><body>
<h1>🔊 h 的 聲音：舊 ↔ 新</h1>
<div class="big">老師：「hat 聽 起來 像 at」➜ 每 一個 h 開頭 的 字，母音 前面 那 一小段 h 的 氣聲 放大（字 沒有 切開，所以 不會 變成 p）。<br>
每 個 字 試 強 ➜ 中 ➜ 輕，選 <b>電腦 聽寫 還 聽 對</b> 的 最 強 那 一種。<br>✅ 改了 ${ch.length} 個 ／ 一共 ${rows.length} 個；沒 改 ${no.length} 個（三種 都 會 聽錯 ＝ 留 原本 的）。</div>
<h2>⭐ 先 聽 hat</h2><div class="g0">${first.map(card).join('')}</div>
<h2>✅ 改了 的 字（${ch.length}）</h2><div class="g0">${ch.map(card).join('')}</div>
<h2>⏸ 沒 改 的 字（${no.length}）</h2><div class="g0">${no.map(card).join('')}</div>
<script>var A=new Audio();document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;[].forEach.call(document.querySelectorAll('button.on'),function(x){x.classList.remove('on')});b.classList.add('on');A.pause();A.src=b.getAttribute('data-a');A.play().catch(function(){});A.onended=function(){b.classList.remove('on')}})</script>
</body></html>`;
fs.writeFileSync(path.join(D, 'index.html'), html);
console.log('P94 試聽 頁：改了', ch.length, '／', rows.length);
