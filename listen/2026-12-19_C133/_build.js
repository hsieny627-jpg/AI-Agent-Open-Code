/* listen/2026-12-19_C133/_build.js — 第一百三十三次：🌍 新 20 個 國家＋26 張 地標 真實 照片 的「預覽 頁」（老師 說「同意」才 上架）。
 * 照片、出處 ＝ dream/lm/（dream/_landmarks.py 抓 的）；統計 ＝ ref/出國目的地統計_2026-12-19.md。用法：node listen/2026-12-19_C133/_build.js */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..');
const CR = JSON.parse(fs.readFileSync(path.join(R, 'dream/lm/credits.json'), 'utf8'));
/* key, 句子 裡 的 英文, 中文, 2025 出國 名次（觀光署；0 ＝ 官方 表 沒有 單獨 列出）, 原本 就 有 */
const C = [['america', 'America', '美國', 7, 1], ['japan', 'Japan', '日本', 1, 1], ['england', 'England', '英格蘭（英國）', 24, 1], ['france', 'France', '法國', 18, 1], ['canada', 'Canada', '加拿大', 16, 1], ['taiwan', 'Taiwan', '台灣', -1, 1],
  ['korea', 'Korea', '韓國', 3], ['china', 'China', '中國', 2], ['vietnam', 'Vietnam', '越南', 5], ['thailand', 'Thailand', '泰國', 6], ['singapore', 'Singapore', '新加坡', 9], ['malaysia', 'Malaysia', '馬來西亞', 10],
  ['philippines', 'the Philippines', '菲律賓', 11], ['indonesia', 'Indonesia', '印尼', 13], ['australia', 'Australia', '澳洲', 14], ['turkey', 'Turkey', '土耳其', 15], ['germany', 'Germany', '德國', 17], ['italy', 'Italy', '義大利', 20],
  ['netherlands', 'the Netherlands', '荷蘭', 22], ['newzealand', 'New Zealand', '紐西蘭', 23], ['switzerland', 'Switzerland', '瑞士', 28], ['spain', 'Spain', '西班牙', 0], ['egypt', 'Egypt', '埃及', 0], ['india', 'India', '印度', 0], ['brazil', 'Brazil', '巴西', 0], ['greece', 'Greece', '希臘', 0]];
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const miss = C.filter(c => !CR[c[0]] || !fs.existsSync(path.join(R, 'dream/lm/lm_' + c[0] + '_w.jpg'))).map(c => c[0]);
if (miss.length) console.log('⚠ 還 沒有 照片：' + miss.join(' '));
const card = (c, i) => { const k = c[0], cr = CR[k] || {}, has = miss.indexOf(k) < 0;
  return '<div class="cd' + (c[4] ? ' old' : '') + '"><div class="no">' + (i + 1) + '</div><span class="tg">' + (c[4] ? '原本 就 有' : '🆕 新') + '</span>' +
    (has ? '<img loading="lazy" src="../../dream/lm/lm_' + k + '_w.jpg" alt="" data-k="' + k + '" data-n="' + esc(c[1]) + '">' : '<div class="noimg">還 沒有 照片</div>') +
    '<div class="en">in ' + esc(c[1]) + '</div><div class="zh">在 ' + esc(c[2]) + '</div><div class="lm">📍 ' + esc(cr.landmark_zh || '') + '<small>' + esc(cr.landmark_en || '') + '</small></div>' +
    '<div class="rk">' + (c[3] > 0 ? '✈ 2025 年 台灣人 出國 第 ' + c[3] + ' 名' : c[3] < 0 ? '🏠 我們 的 家' : '🌏 世界 有名 的 地標（官方 表 沒有 這 一國 的 數字）') + '</div>' +
    (has ? '<div class="cr">📸 ' + esc(cr.by || '') + '｜' + esc(cr.lic || '') + '｜<a href="' + esc(cr.url || '#') + '" target="_blank" rel="noopener">出處</a></div>' : '') + '</div>'; };
const H = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>預覽：新 20 個 國家＋地標 照片</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap"><style>
*{box-sizing:border-box}body{margin:0;background:#0B1026;color:#fff;font:24px/1.55 "Noto Sans TC","Microsoft JhengHei",sans-serif}
.w{max-width:1500px;margin:0 auto;padding:16px 18px 80px}h1{font-size:clamp(30px,4.4vw,46px);color:#FFE38A;margin:8px 0}
.warn{background:#5A1A1A;border:4px solid #FF8A80;border-radius:20px;padding:12px 20px;font-size:26px;font-weight:900}
.box{background:#14204A;border:3px solid #4C5FA8;border-radius:20px;padding:14px 20px;margin:14px 0}.box h2{margin:0 0 6px;font-size:30px;color:#9BF5B8}.box a{color:#9FD8FF}
table{border-collapse:collapse;width:100%;font-size:24px}td,th{border:2px solid #4C5FA8;padding:8px 12px;text-align:left;vertical-align:top}th{background:#22306A;color:#FFE38A}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}
.cd{position:relative;background:#14204A;border:4px solid #39D98A;border-radius:22px;padding:10px;display:flex;flex-direction:column;gap:4px}.cd.old{border-color:#6B7BB8}
.cd img,.noimg{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;cursor:zoom-in}.noimg{display:flex;align-items:center;justify-content:center;background:#333;cursor:default}
.no{position:absolute;left:16px;top:16px;background:#FFD24A;color:#3A2600;font-weight:900;font-size:28px;border-radius:999px;min-width:52px;height:52px;display:flex;align-items:center;justify-content:center;z-index:2}
.tg{position:absolute;right:16px;top:16px;background:#39D98A;color:#08301A;font-weight:900;font-size:21px;border-radius:999px;padding:4px 14px;z-index:2}.old .tg{background:#B8C6F0;color:#16224A}
.en{font:700 34px/1.2 Andika,sans-serif}.zh{font-size:26px;color:#FFE38A;font-weight:800}.lm{font-size:24px;font-weight:800}.lm small{display:block;font:400 21px Andika,sans-serif;color:#CFE0FF}
.rk{font-size:21px;color:#9BF5B8;font-weight:800}.cr{font-size:20px;color:#B8C6F0}.cr a{color:#9FD8FF}
#big{position:fixed;inset:0;background:#000;display:none;z-index:9;align-items:center;justify-content:center}#big.on{display:flex}#big .st{position:relative;width:min(100vw,133.3vh);aspect-ratio:4/3;background-size:cover;background-position:center}
#big .me{position:absolute;left:6%;bottom:0;width:24%;aspect-ratio:3/4;object-fit:cover;object-position:top;border:8px solid #fff;border-bottom-width:40px;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.6);transform:rotate(-4deg);background:#fff}
#big .cap{position:absolute;right:4%;bottom:5%;background:rgba(0,0,0,.6);border-radius:18px;padding:8px 22px;font:700 clamp(28px,5vh,54px) Andika,sans-serif}
#big .x{position:absolute;right:14px;top:14px;min-height:64px;border:0;border-radius:18px;background:#C62828;color:#fff;font-size:26px;font-weight:900;padding:0 22px}
#big .tip{position:absolute;left:14px;top:14px;background:rgba(0,0,0,.65);border-radius:14px;padding:6px 14px;font-size:22px}
</style></head><body><div class="w">
<h1>🌍 預覽：新 20 個 國家＋26 張 地標 真實 照片</h1>
<div class="warn">⚠ 這 一頁 只是 預覽，學生 的 網站 還 沒 變。老師 說「同意」才 上架。</div>
<div class="box"><h2>① 老師 說 的（第一百三十三次 原話）</h2>「國家：請增加20個台灣小學生最喜愛的國家，這些國家著名地標的真實照片要給學生作品創作的時候作為打卡合影的背景。」</div>
<div class="box"><h2>② 這 20 個 國家 怎麼 選 的（誠實 說明）</h2>
<table><tr><th>有 證據 的</th><td>交通部觀光署「114 年（2025）國民出國目的地人數統計」：日本 第 1、中國大陸 2、韓國 3、越南 5、泰國 6、美國 7、新加坡 9、馬來西亞 10、菲律賓 11、印尼 13、澳洲 14、土耳其 15、加拿大 16、德國 17、法國 18、義大利 20、荷蘭 22、紐西蘭 23、英國 24、瑞士 28。<br>（AI 的 助手 下載 官方 檔案 核對 過；出處 <a href="https://admin.taiwan.net.tw/businessinfo/FilePage?a=14119" target="_blank" rel="noopener">觀光署</a>、<a href="https://www.immigration.gov.tw/5385/7229/7238/413569/" target="_blank" rel="noopener">移民署 新聞稿</a>）</td></tr>
<tr><th>沒有 證據、只是 AI 的 判斷</th><td>西班牙、埃及、印度、巴西、希臘：官方 表 沒有 這 幾 國 的 數字。放 進來 只 因為 地標 世界 有名（聖家堂、金字塔、泰姬瑪哈陵、基督像、帕德嫩神廟）。老師 不要 可以 換。</td></tr>
<tr><th>找不到 的</th><td>「台灣 <b>小學生</b> 最 喜愛 的 國家」的 調查：<b>沒有 找到</b>。所以 網站 上 不會 寫「小學生 最 喜歡…」。</td></tr>
<tr><th>沒有 放 的</th><td>香港（第 4）、澳門（第 8）：不是 國家。阿拉伯聯合大公國（第 12）、奧地利（第 19）：大多 是 轉機。老師 想 加 可以 說。</td></tr></table></div>
<div class="box"><h2>③ 請 老師 看 照片（點 照片 ＝ 看「打卡 合影」的 樣子）</h2>綠框 ＝ 🆕 新 的 20 國；灰框 ＝ 原本 就 有 的 6 國（也 補 了 地標 照片）。不 喜歡 哪 一張，告訴 我 <b>號碼</b>。</div>
<div class="g">${C.map(card).join('')}</div>
<div class="box"><h2>④ 請 老師 回答 3 題</h2><table>
<tr><th>1 名單</th><td>甲 同意 這 20 國　乙 要 換（告訴 我 拿掉 哪 一國、加 哪 一國）</td></tr>
<tr><th>2 兩個 國家 要 加 the</th><td>英文 一定 要 說 <b>in the Philippines</b>、<b>in the Netherlands</b>（不能 說 in Philippines）。<br>甲 照 正確 英文 放（學生 多 學 一個 the）　乙 這 兩國 先 不放（換成 別 國）</td></tr>
<tr><th>3 照片</th><td>甲 全部 同意　乙 第 ＿ 張 要 換</td></tr></table>
<p>老師 同意 以後 才 做：新 國家 的 語音（in Korea. …）、國旗、每 個 英文 字 正下方 的 中文、雙語 注音，再 放 進「寫 我 的 夢想 短文」和 創作 工作室。</p></div>
</div>
<div id="big"><div class="st" id="st"><img class="me" src="../../rpg/chars/b31.jpg" alt=""><div class="cap" id="cap"></div></div><div class="tip">示範：戰士 圖 ＝ 學生 的 分身（真的 做 的 時候 可以 換）</div><button class="x" id="bx">✖ 關閉</button></div>
<script>document.addEventListener('click',function(e){var t=e.target;if(t.getAttribute&&t.getAttribute('data-k')){document.getElementById('st').style.backgroundImage='url(../../dream/lm/lm_'+t.getAttribute('data-k')+'_w.jpg)';document.getElementById('cap').textContent='Ken in '+t.getAttribute('data-n');document.getElementById('big').classList.add('on')}else if(t.id==='bx')document.getElementById('big').classList.remove('on')});</script>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), H); console.log('預覽 頁 ok，照片 ' + (C.length - miss.length) + '／' + C.length);
