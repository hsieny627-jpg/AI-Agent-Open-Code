/* review2/_wall_build.js — 📱 班級動態牆 ➜ review2/wall.html（2026-12-25 第一百五十次；老師選的版面「4 滑滑影音」）
 *   TTS_MODELS=<模型> node review2/_story_build.js   （寫短文的網頁做完會自動叫這一支：單字、照片、畫圖都用同一份）
 * 句子 ＝ _wallsay.js；程式 ＝ _wall150.js；樣子 ＝ _wall150.css；語音 ＝ wl/（同學回饋的句子）；分身 ＝ wl/av/。 */
const fs = require('fs'), path = require('path');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
module.exports = function (o) {
  const S = require('./_wallsay.js'), { pack } = require('../tools/audio_pack');
  const T = S.STAR.concat(S.WISH, S.REPLY).map(x => S.wsEn(x[1]));
  const r = pack({ texts: T, dir: path.join(__dirname, 'wl'), lang: 'en', varName: 'WLAUD', speed: 0.9 });
  /* 寫短文那一頁已經有的函式：字的中文、寵物的圖、還沒解鎖照片時畫的圖 ➜ 直接抄過來（只有一份來源） */
  const cut = (a, b) => { const i = o.JS.indexOf(a), j = o.JS.indexOf(b, i); if (i < 0 || j < 0) throw new Error('抄不到：' + a); return o.JS.slice(i, j); };
  const SH = cut('function cap(s)', '/* 聲音 */') + cut('function pz(p)', '/* ── 開始') + cut('var STY=', 'function artGo()');
  const SCORE = require('../score/_client.js').home(4, '../', 'school');
  /* 🔍 全文、信、作品分析：每個英文字都連到秒懂頁（老師 2026-12-19 的永久規則）；點一行 ＝ 唸那一行 */
  const LD = require('./last/_data.js'), LT = [].concat(...LD.G.map(g => g.L.map(x => x.w.map(u => u[0]).join(' ')))).concat(['I want to tell my']);   /* 💛 最後一句的字 */
  const WZ = require('../lesson/_wpzoom.js')([].concat(o.ZT, T, LT), '../phonics/au/', { sel: '.ltr .gw, .gd .gw', w: 'function(t){var b=t.querySelector("b");return b?b.textContent.replace(/[.,!?“”]/g,""):""}', zh: 'function(t){var z=t.querySelector("i");return z?z.textContent.trim():""}', ic: 'function(t){return ""}' });
  if (WZ.miss.length) console.log('🔍 動態牆查不到：' + WZ.miss.join(' '));
  const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>📱 班級動態牆｜四年級 Review 2</title>
<style>${o.ACSS}${WZ.CSS}${rd('_wall150.css')}</style></head><body>
<script>window.SCNOPW=1</script>${SCORE}
<script src="../live/fb.js"></script>
<script>${fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8')}</script>
<script src="st/aud.js"></script><script src="wl/aud.js"></script><script src="last/last.js"></script>
<div id="app"><div id="feed"></div><div id="top"><a class="tb" href="index.html">⬅ 任務地圖</a><span class="sp"></span><span id="tg" style="display:flex;gap:10px"></span></div><div class="ov" id="ov"></div></div>
<script>var D=${JSON.stringify(o.D)};${SH}</script>
<script>${rd('_fx3d.js')}</script>
<script>${rd('_wallsay.js').replace(/\nif \(typeof module[^\n]*\n?/, '\n')}</script>
<script>${rd('_map121.js')}</script>
<script>${rd('_wall150.js')}</script>
${WZ.HTML}</body></html>`;
  fs.writeFileSync(path.join(__dirname, 'wall.html'), html);
  console.log('wall ok：優點 ' + S.STAR.length + ' 句、鼓勵 ' + S.WISH.length + ' 句、語音 ' + r.total + '（新做 ' + r.made + '）');
};
