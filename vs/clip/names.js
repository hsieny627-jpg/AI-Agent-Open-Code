/* 自動產生：node vs/_build.js（原始檔 vs/_clip.js）*/
/* vs/_clip.js — 每一種玩法：圖示、名字、一句「怎麼玩」、示範影片（2027-01-01；大螢幕〔▶ 看動畫〕live/_vz.js 和平板開始頁 vs/_step.js 共用這一份，改名字只改這裡）
 * 影片 ＝ vs/clip/代號.mp4＋.jpg（vs/_rec.js、vs/_rec2.js 錄的真畫面，沒有聲音）。沒有自己影片的：me、auto ＝ 好幾段接著放；a3 ＝ 以前的示範動畫（vs/_pmdemo.js）。
 * iPad 省電模式不會自動播 ➜ 先看到封面，點一下就播。只寫 iOS 14 看得懂的寫法。 */
var VSCLIP = (function () {
  var G = {
    four: ['🅰', '四選一', '點一個答案'], stk: ['⚡', '答對就出招', '答對 1 題，選 1 招'],
    me_drive: ['🏎', '極速賽車', '按住加速，左右滑，衝過對的光門'], me_hoop: ['🏀', '空中灌籃', '點對的字，球就投進去'], me_siege: ['🏹', '彈弓攻城', '往後拉，放開，射對的字'], me_blade: ['⚔️', '劍氣對決', '手指劃過去，切開對的字'],
    me_light: ['🔆', '神殿光束', '轉時光輪，照到對的字就放開'], me_snake: ['🐉', '神龍爭霸', '手指帶你的龍，去吃對的字'], me_gem: ['💎', '水晶連線', '手指連起來，連成一句'], me_race: ['🏍', '原本的賽車', '左右滑，開到對的字'], me_dv: ['🏎', '極速賽車：一個畫面', '手指放在下面左右滑，衝過對的光門'],
    me: ['🔀', '每一場換一種', '答 5 題，就玩一場新的遊戲'], a3: ['👆', '點一下的 19 種', '點對的字，你的戰士就出招'],
    dragon: ['🐾', '戰士寵物', '點對的光球，寵物去拿回來'], tf: ['⭕', '真假兩步', '先選對不對，再點錯的字'], spot: ['🔍', '找碴掃描', '點錯的字，換成對的'], train: ['🚂', '句子列車', '點兩節車廂，交換位置'], balloon: ['☄️', '流星符文', '流星飛走以前，點對的'], auto: ['🔀', '每一題換一種', '一題換一種答題方式']
  };
  var SEQ = { me: ['me_hoop', 'me_blade', 'me_snake', 'me_gem', 'me_siege', 'me_light', 'me_drive'], auto: ['dragon', 'tf', 'spot', 'train', 'balloon'] };
  function kind(pm) { return pm === 'stk' ? 'stk' : pm === 'a3' || /^me/.test(pm) ? 'war' : ''; }
  /* base ＝ 影片資料夾的網址；old ＝ 以前的示範動畫（沒有影片的時候用）*/
  function html(pm, base, old) { pm = pm || 'four'; if (pm === 'a3') return '<div class="vsclo">' + (old || '') + '</div>'; var L = SEQ[pm] || [pm]; return '<video class="vsclv" data-seq="' + L.join(',') + '" data-base="' + base + '" src="' + base + L[0] + '.mp4" poster="' + base + L[0] + '.jpg" muted autoplay playsinline webkit-playsinline preload="auto"' + (L.length < 2 ? ' loop' : '') + '></video>'; }
  function go(v) { v.muted = true; try { var p = v.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { } }
  function run(root) { var v = root && root.querySelector('video.vsclv'); if (!v || v._go) return; v._go = 1; var L = v.getAttribute('data-seq').split(','), b = v.getAttribute('data-base'), i = 0; v.onclick = function () { go(v); };
    if (L.length > 1) v.onended = function () { i = (i + 1) % L.length; v.poster = b + L[i] + '.jpg'; v.src = b + L[i] + '.mp4'; go(v); }; go(v); }
  return { G: G, SEQ: SEQ, kind: kind, html: html, run: run };
})();
