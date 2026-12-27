/* review2/_card_build.js — ❤ 心情逆轉勝 COMEBACK CARD（舊名：心情救生卡）➜ review2/card.html（老師 2026-12-27 訊息 92）。
 *   node review2/_card_build.js （_story_build.js 做完會自動叫）。程式 _card150.js、樣子 _card150.css；句子 last/task.js、last/last.js；照片 ph/。檢查：node review2/_verify_card.js */
const fs = require('fs'), path = require('path'), rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
module.exports = function (D) {
  const P = {}, H = {}; D.pets.forEach(p => { P[p.en] = [p.zh, p.ic]; }); Object.keys(D.PH).forEach(k => { H[k] = D.PH[k].map(x => x[0]); });
  const T = require('./last/_task.js'), L = require('./last/_data.js'), TX = [].concat(...L.G.map(g => g.L.map(x => x.w.map(u => u[0]).join(' '))), D.pets.map(p => p.en), T.FEEL.map(x => x[0]), T.MOOD.map(x => x[0]), T.ACT.map(a => a.w.map(u => u[0]).join(' ')), ['When my and I are we can together I feel when I’m with my', 'comeback card']);
  const WZ = require('../lesson/_wpzoom.js')(TX, '../phonics/au/', { sel: '.ckw', w: 'function(t){var b=t.querySelector("b");return b?b.textContent.replace(/[.,!?“”]/g,""):""}', zh: 'function(t){var z=t.querySelector("i");return z?z.textContent.trim():""}', ic: 'function(t){return ""}' });
  if (WZ.miss.length) throw new Error('🔍 心情逆轉勝查不到：' + WZ.miss.join(' '));
  const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>❤️ 心情逆轉勝 COMEBACK CARD｜四年級 Review 2</title>
<style>${WZ.CSS}${rd('_card150.css')}</style></head><body>
<script>window.SCNOPW=1</script>${require('../score/_client.js').home(4, '../', 'school')}
<script src="../live/fb.js"></script>
<script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8')}</script>
<div id="ckh"><a href="index.html">⬅ 任務地圖</a><div id="cknm"></div></div><div id="ck"></div>
<script src="last/last.js"></script><script src="last/task.js"></script>
<script>var CKP=${JSON.stringify(P)},CKH=${JSON.stringify(H)};</script>
<script>${rd('_map121.js')}</script>
<script>${require('../score/_actl.js').js}</script><script>${require('./_why150.js').src()}</script><script>PWR.css();document.getElementById('cknm').innerHTML=PWR.name();</script>
<script>${rd('_card150.js')}</script>
${WZ.HTML}</body></html>`;
  fs.writeFileSync(path.join(__dirname, 'card.html'), html); console.log('card ok（' + Math.round(html.length / 1024) + ' KB）');
};
