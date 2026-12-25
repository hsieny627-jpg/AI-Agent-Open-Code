/* node world1/tools/verify_env.js [放照片的資料夾] — 第 1 關「環境」量測（不拍照約 30 秒；只印失敗項＋一行總結）
   ① 整條路（平的、世界彎成圓環）：畫圖次數 ≦ 150、三角形 ≦ 38 萬（主角和夥伴都算在裡面）
   ② 四種螢幕 ✕ 封面、站著、跳高、跳很高、掉下去：背景那張畫的邊都不會跑進畫面
   ③ 環境的圖都讀得到、一共 ≦ 2.5 MB、顯示卡 ≦ 160 MB、沒有讀到現在不用的舊圖
   ④ O.chime 不多畫一次 ⑤ 沒有 iOS 14 看不懂的寫法（?. ??）、網站讀的檔名沒有底線開頭 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), fs = require('fs'), path = require('path');
const OLD = /env\/(cliff|grass|ground|isles|plants|ruins|sea|sky|trees)\.webp|env\/kit\.bin/, HERE = path.join(__dirname, '..'); let ok = 0, bad = 0;
const T = (c, m) => { if (c) ok++; else { bad++; console.log('❌', m); } };
(async () => {
  ['terr.js', 'zones.js'].forEach(f => { const s = fs.readFileSync(path.join(HERE, f), 'utf8'); T(!/[\w)\]]\?\.(?!\d)|\?\?/.test(s), f + ' 有 iOS 14 看不懂的 ?. 或 ??'); T(!/env\/_/.test(s), f + ' 讀了底線開頭的檔'); });
  const sv = await require('../../tools/serve.js').serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (w, h, dpr, menu) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.D = {}; p.on('pageerror', e => T(0, '程式錯誤：' + e.message)); p.on('response', async r => { if (/world1\/env\//.test(r.url())) { const n = r.url().split('world1/')[1].split('?')[0]; T(r.status() === 200, '讀不到 ' + n); try { p.D[n] = (await r.body()).length; } catch (e) { p.D[n] = p.D[n] || 0; } } }); await p.goto(sv.url.replace(/\/$/, '') + '/listen/2026-12-25_W1/index.html?man=1' + (menu ? '' : '&auto=1') + '&q=3&dpr=' + dpr); await p.waitForFunction('window.ready', null, { timeout: 90000 }); await p.waitForTimeout(1500); return p; };
  /* 主角直接站到 x（前面的句子都當作做完了）*/
  const put = (p, x, ring) => p.evaluate(async ([x, ring]) => { const G = window.G; G.st.forEach(s => { if (s.x < x + 3) s.done = 1; }); const t = G.O.top(x), y = t > -1e8 ? t : 2.5; Object.assign(G.p, { x: x, y: y, vx: 0, vy: 0, st: 'play', safe: [x, y] }); G.cam.x = x; G.cam.y = y; for (let i = 0; i < 6; i++) { if (ring) W1.B.ring = ring; G.step(1 / 60); } G.draw(.016); await new Promise(r => setTimeout(r, 30)); G.draw(.016); const I = G.e.R.info.render; return [I.calls, I.triangles]; }, [x, ring || 0]);
  const p = await open(1024, 768, .5); let mc = 0, mt = 0, at = 0, q;
  await p.evaluate(async () => { for (let i = 0; i < 160; i++) { window.G.step(1 / 60); if (i % 60 === 0) await new Promise(r => setTimeout(r, 0)); } });
  /* ③ 圖 */
  const D = p.D, kb = Object.values(D).reduce((a, v) => a + v, 0) / 1024; T(kb <= 2560, '環境的圖一共 ' + kb.toFixed(0) + ' KB（要 ≦ 2560）'); Object.keys(D).forEach(n => T(!OLD.test(n), '讀了現在不用的舊圖 ' + n)); T(Object.keys(D).length >= 7, '環境的圖太少：' + Object.keys(D).join(' '));
  const mb = await p.evaluate(() => { const S = new Set(); let m = 0; window.G.e.S.traverse(o => [].concat(o.material || []).forEach(a => { for (const k in a.uniforms || {}) { const t = a.uniforms[k] && a.uniforms[k].value; if (t && t.isTexture && t.image && /world1\/env\//.test(t.image.src || '') && !S.has(t)) { S.add(t); m += t.image.width * t.image.height * 4 * (t.generateMipmaps ? 4 / 3 : 1) / 1048576; } } })); return m; }); T(mb > 40 && mb <= 160, '環境的圖在顯示卡 ' + mb.toFixed(0) + ' MB');
  /* ① 整條路 */
  for (let x = 1; x < 204; x += 7) { q = await put(p, x); if (q[1] > mt) { mt = q[1]; at = x; } mc = Math.max(mc, q[0]); T(q[0] <= 150 && q[1] <= 380000, 'x ' + x + '：畫 ' + q[0] + ' 次、' + q[1] + ' 個三角形'); }
  /* ④ 排好句子的光 */
  await put(p, 39.5); q = await p.evaluate(() => { const G = window.G, I = G.e.R.info.render, U = W1.sh.uTm; G.draw(0); const a = I.calls; G.O.chime(1.8); const o = [.4, 1.2, 1.9].map(t => { U.value += t; G.draw(0); return I.calls; }); return [a, Math.max.apply(0, o)]; }); T(q[1] <= q[0], 'O.chime 多畫了 ' + (q[1] - q[0]) + ' 次');
  /* ② 背景的邊：用遊戲自己的鏡頭算，不用畫 */
  const edge = pg => pg.evaluate(() => {
    const G = window.G, e = G.e, O = G.O, sky = O.sky.userData.sky, L = O.sky.userData.L, P = W1.PT[O.z.paint.id], sp = sky.geometry.attributes.position.array, V = [1e9, 1e9, -1e9, -1e9], U = L.material.uniforms, K = sky.material.uniforms.uK.value, out = [], W0 = e.W, H0 = e.H, cam = e.cam[0]; let n = 0; for (let i = 0; i < sp.length; i += 3) { V[0] = Math.min(V[0], sp[i]); V[2] = Math.max(V[2], sp[i]); V[1] = Math.min(V[1], sp[i + 1]); V[3] = Math.max(V[3], sp[i + 1]); }
    const look = (v, name) => { e.camUp(1, 0); cam.updateMatrixWorld(true); sky.onBeforeRender(null, null, cam); n++;
      const u = U.uV.value, X = (px, z, tx) => (px * z + tx) * u.x, Y = (py, z, ty) => -((py - P.hz) * z + ty) * u.y + u.z, who = v.join('×') + ' ' + name + '：';
      if (Math.max(X(V[0], K.w, K.x), X(V[0], K.w, K.y)) > -1) out.push(who + '看到天空的左邊'); if (Math.min(X(V[2], K.w, K.x), X(V[2], K.w, K.y)) < 1) out.push(who + '看到天空的右邊'); if (Y(V[1], K.w, K.z) < 1) out.push(who + '看到天空的上邊'); if (Y(V[3], K.w, K.z) > -1) out.push(who + '看到雲海的下邊');
      P.l.forEach((l, i) => { const a = U.uL.value[i], x0 = X(l[1], a.z, a.x), x1 = X(l[1] + l[3], a.z, a.x); if (l[1] <= 1 && x1 > -1 && x0 > -1) out.push(who + l[0] + ' 的左邊跑進來'); if (l[0] === 'nr' && x0 < 1 && x1 < 1) out.push(who + l[0] + ' 的右邊跑進來'); }); };
    [[1024, 768], [1180, 820], [820, 1180], [1920, 1080]].forEach(v => { e.W = v[0]; e.H = v[1];
      if (G.cam.fn) { for (let t = 0; t < 60; t += .5) { for (let i = 0; i < 5 && G.cam.fn; i++) G.camera(.1); look(v, '封面 ' + t + ' 秒'); } return; }          /* 封面：鏡頭慢慢轉 */
      for (let x = -2; x < 206; x += 3) for (const up of [0, 2.5, 9, -7]) { const t = O.top(x), y = (t > -1e8 ? t : 2.5) + up; Object.assign(G.p, { x: x, y: y, on: 0, st: 'play' }); G.cam.x = x; G.cam.y = y; for (let i = 0; i < 3; i++) G.camera(1); look(v, 'x ' + x + ' 高 ' + up); } });
    e.W = W0; e.H = H0; return { n: n, out: out };
  });
  const E = await edge(p); T(E.n > 1000, '背景的邊只量了 ' + E.n + ' 個地方'); T(!E.out.length, E.out.length + ' 個地方看到背景的邊，例如 ' + E.out.slice(0, 4).join('；')); await p.close();
  const mn = await open(1024, 768, .5, 1), M = await edge(mn); T(M.n >= 400, '封面只量了 ' + M.n + ' 次'); T(!M.out.length, '封面 ' + M.out.length + ' 次看到背景的邊，例如 ' + M.out.slice(0, 4).join('；')); await mn.close();
  /* ① 世界彎成圓環的那一段（第一句排好以後到第二句）*/
  const r = await open(1024, 768, .5); let rc = 0, rt = 0; for (let x = 78; x < 140; x += 6) { q = await put(r, x, -.03); rc = Math.max(rc, q[0]); rt = Math.max(rt, q[1]); T(q[0] <= 150 && q[1] <= 380000, '圓環 x ' + x + '：畫 ' + q[0] + ' 次、' + q[1] + ' 個三角形'); } await r.close();
  if (process.argv[2]) { fs.mkdirSync(process.argv[2], { recursive: true }); for (const [w, h] of [[1024, 768], [820, 1180]]) { const s = await open(w, h, 1); for (const x of [3, 40, 63, 104, 190]) { await put(s, x); await s.evaluate(async () => { for (let i = 0; i < 70; i++) { window.G.step(1 / 60); if (i % 20 === 0) await new Promise(r => setTimeout(r, 0)); } window.G.draw(.016); }); await s.screenshot({ path: path.join(process.argv[2], w + '_' + x + '.jpg'), type: 'jpeg', quality: 90, timeout: 120000 }); } await s.close(); } }
  await b.close(); sv.close(); console.log((bad ? '❌' : '✅') + ' 環境：' + (ok + bad) + ' 項，' + bad + ' 個失敗（最多畫 ' + Math.max(mc, rc) + ' 次、' + Math.max(mt, rt) + ' 個三角形 @x' + at + '；圖 ' + (kb / 1024).toFixed(2) + ' MB、顯示卡 ' + mb.toFixed(0) + ' MB；背景的邊量了 ' + (E.n + M.n) + ' 個地方）'); process.exit(bad ? 1 : 0);
})();
