/* score/_verify_94t.js — 2026-12-09 第九十四次：全站 答錯頁 點 單字 ＝ 真的 有 聲音（三種 螢幕）
 * 每 一種 答錯頁 放 一個 跟 真的 一樣 的 字（同一個 class），點 下去，看 有沒有 播 音檔（src）或 唸（speechSynthesis 文字）。
 * 用法：NODE_PATH=/opt/node22/lib/node_modules node score/_verify_94t.js */
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } const ext = path.extname(f);
  r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json' }[ext] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const SPY = `window.__LOG=[];(function(){const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__LOG.push('src:'+decodeURIComponent(this.src||this.currentSrc||''));try{return P.call(this).catch(()=>{})}catch(e){return Promise.resolve()}};
 if(window.speechSynthesis){const S=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=function(u){window.__LOG.push('tts:'+u.text);try{S(u)}catch(e){}}}
 window.__PHSAY=[];})();`;
/* [名字, 網頁, 準備（在 網頁 裡 做 出 答錯頁 的 那 個 字）, 要 聽到 的 字（小寫）] */
const C = [
  ['四年級 句型 遊戲 答錯頁', 'sentences/games.html', `mEl();document.getElementById('miss').insertAdjacentHTML('beforeend','<div class="gls"><span class="gw" id="T"><b>Who</b><i>誰</i></span></div>')`, 'who'],
  ['三年級 句型 遊戲 答錯頁', 'G3 - L1 + L2/games.html', `mEl();document.getElementById('miss').insertAdjacentHTML('beforeend','<div class="gls"><span class="gw" id="T"><b>name</b><i>名字</i></span></div>')`, 'name'],
  ['在家複習 遊戲 答錯頁', 'g4-review/games.html', `mEl();document.getElementById('miss').insertAdjacentHTML('beforeend','<div class="gls"><span class="gw" id="T"><b>father</b><i>爸爸</i></span></div>')`, 'father'],
  ['Review 1 遊戲 答錯頁', 'review1/games.html', `mEl();document.getElementById('miss').insertAdjacentHTML('beforeend','<div class="gls"><span class="gw" id="T"><b>soccer</b><i>足球</i></span></div>')`, 'soccer'],
  ['三年級 複習 25 題 答錯頁', 'g3mid/index.html', `document.body.insertAdjacentHTML('beforeend','<div id="fb"><div class="gls"><span class="gw" id="T"><b>Hello,</b><i>你好</i></span></div></div>')`, 'hello'],
  ['四年級 複習 25 題 答錯頁', 'midterm/index.html', `document.body.insertAdjacentHTML('beforeend','<div id="wf"><div class="gls"><span class="gw" id="T"><b>kitchen.</b><i>廚房</i></span></div></div>')`, 'kitchen'],
  ['錯題 三拍 ②', 'g3mid/index.html', `document.body.insertAdjacentHTML('beforeend','<div class="w3"><span class="w3c" id="T"><b>She</b><i>她</i></span></div>')`, 'she'],
  ['第三、四課 25 題 錯題 ②', 'g3l34/index.html', `document.body.insertAdjacentHTML('beforeend','<div class="w3"><span class="w3c" id="T"><b>tired</b><i>累的</i></span></div>')`, 'tired'],
  ['⚔️ 錯題 ②', 'vs/index.html', `document.body.insertAdjacentHTML('beforeend','<div class="w3"><span class="w3c" id="T"><b>She</b><i>她</i></span></div>')`, 'she'],
  ['⚔️ 左右 對戰 答錯頁', 'vs/index.html', `document.body.insertAdjacentHTML('beforeend','<div class="vh fb"><div class="vgl"><span class="w" id="T"><b>sister</b><i>姊妹</i></span></div></div>')`, 'sister'],
  ['⚡ 現場任務 平板 答錯頁', 'live/index.html', `document.body.insertAdjacentHTML('beforeend','<div class="miss"><div class="gls"><span class="gw" id="T"><b>bedroom</b><i>臥室</i></span></div></div>')`, 'bedroom'],
  ['🎮 CVC 遊戲 答錯頁', 'phonics/games.html', `(function(){const f=document.createElement('div');f.className='fb';f.innerHTML='<div class="box"><div class="cw" id="T">hat</div></div>';document.body.appendChild(f);window.__wTap(f,'hat',null,null)})()`, 'h-ae-t'],
  ['🗺️ 拼音 地圖 答錯頁', 'phonics/map.html', `(function(){const f=document.getElementById('fb');f.hidden=false;f.className='no';f.dataset.au='h-ae-t';f.innerHTML='<div class="wrow" id="T"><span>hat</span></div>'})()`, 'h-ae-t'],
];
(async () => {
  await new Promise(r => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/';
  const br = await chromium.launch(); let fail = 0, n = 0;
  for (const vp of [[1024, 768], [820, 1180], [1920, 1080]]) {
    const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true });
    await ctx.route(/script\.google\.com|firebase|gstatic/, r => r.abort());
    await ctx.addInitScript('window.__SCORE_TEST_OFF=1;' + SPY);
    for (const [nm, url, prep, want] of C) {
      n++; const pg = await ctx.newPage(); pg.on('pageerror', () => { });
      try {
        await pg.goto(B + url.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load', timeout: 30000 }); await pg.waitForTimeout(500);
        await pg.evaluate(prep); await pg.evaluate(() => { window.__LOG.length = 0; window.__PHSAY.length = 0; });
        await pg.evaluate(() => document.getElementById('T').scrollIntoView());
        await pg.evaluate(() => { const t = document.getElementById('T'); (t.querySelector('b') || t).click(); });
        await pg.waitForTimeout(1200);
        const L = await pg.evaluate(() => window.__LOG.concat(window.__PHSAY.map(x => 'ph:' + x)));
        const K = await pg.evaluate(L => { const out = []; L.forEach(x => { if (!x.startsWith('src:')) return; const fn = x.split('/').pop(); for (const k of Object.keys(window)) { let v; try { v = window[k]; } catch (e) { continue; } if (!v || typeof v !== 'object' || Array.isArray(v)) continue; let n = 0; for (const kk in v) { if (++n > 20000) break; const a = v[kk]; const f = Array.isArray(a) ? a[0] : (typeof a === 'string' ? a : null); if (f && typeof f === 'string' && f.split('/').pop() === fn) out.push('key:' + kk); } } }); return out; }, L);
        const hit = L.concat(K).some(x => !x.startsWith('src:data:') && x.toLowerCase().includes(want));
        if (!hit) { fail++; console.log('✗', vp.join('x'), nm, '點了 沒 聽到', want, '｜聽到：', JSON.stringify(L).slice(0, 200)); }
      } catch (e) { fail++; console.log('✗', vp.join('x'), nm, e.message.slice(0, 150)); }
      await pg.close();
    }
    await ctx.close();
  }
  await br.close(); srv.close(); console.log('第九十四次 答錯頁 點 單字 有 聲音：', n, '項，', fail, '失敗'); process.exit(fail ? 1 : 0);
})();
