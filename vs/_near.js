/* vs/_near.js — 口說題用的錄音程式（老師 2026-12-29 訊息 143：「嚴禁將附近和隔壁與全班學生口說聲音誤判為該位學生的口說，以示公平。」）
 *   near(review2/_rec.js 的原始碼) ➜ 同一份程式，只改 6 個地方；其他 13 個會錄音的網頁一個字都不動。
 *   ① 麥克風用原音（不自動放大、不消雜音）：自動放大會把遠的聲音變得跟近的一樣大聲，就分不出來了
 *   ② 每一格真正的大小聲也交出去（量教室有多吵） ③ 「有人在說」的門檻照教室有多吵決定（lim.th），不是固定的
 *   ④ 倒數量教室的時候不開語音辨識（lim.nosr） ⑤ 學生想一想的時候，語音辨識自己停了 ➜ 再打開（最多 4 次）
 *   找不到要改的地方 ＝ 直接停（錄音程式改過了，這裡要一起看）*/
exports.near = function (s) {
  const rp = (a, b) => { if (s.split(a).length !== 2) throw new Error('vs/_near.js：錄音程式改過了，找不到：' + a.slice(0, 60)); s = s.replace(a, () => b); };
  rp('{ echoCancellation: true, noiseSuppression: true, autoGainControl: true }', '{ echoCancellation: false, noiseSuppression: false, autoGainControl: false }');
  rp('if (LV) LV(Math.min(1, r * 12));', 'if (LV) LV(Math.min(1, r * 12), r, x.length / RATE * 1000);');
  rp('if (r > 0.02) { VO += dt; SIL = 0; }', 'if (r > THN) { VO += dt; SIL = 0; }');   /* 口說題傳 th: 9 ＝ 不用這裡的，改用 score/_say.js 的 vad() */
  rp('  function start(onLevel, onAuto, lim) { MXN', '  var THN = 0.02, NOS = 0, SRK = 0;\n  function start(onLevel, onAuto, lim) { THN = (lim && lim.th) || 0.02; NOS = lim && lim.nosr ? 1 : 0; SRK = 0; MXN');
  rp('if (!C || NOSR || SROFF) return;', 'if (!C || NOSR || SROFF || NOS) return;');
  rp("r.onend = function () { if (SR !== r) return; SR = null; if (SRDONE) { var f = SRDONE; SRDONE = null; f(); } };", "r.onend = function () { if (SR !== r) return; SR = null; if (SRDONE) { var f = SRDONE; SRDONE = null; f(); } else if (ON && !NOS && !SRTXT.length && SRK++ < 4) setTimeout(function () { if (ON && !SR && !NOS) srStart(); }, 150); };");
  rp('  return { supported: supported,', '  return { wake: ctx, supported: supported,');   /* 手指點的那一刻先把聲音程式叫醒 */
  return s; };
