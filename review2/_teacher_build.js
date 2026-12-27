/* review2/_teacher_build.js — 🐾 Review 2 老師 專區（第八十五次 老師 第 3 點）➜ review2/teacher.html
 * 老師看板 最上面〔🐾 Review 2 專區〕一 點 就 到。選 班 ➜ 一格 一個 座號（作品、⌨️ 打字、🎤 發音、🌙 課後 完成）➜ 點 一格 ＝ 這 位 的 作品、每 一句 的 錄音 ▶、打字／發音 的 量化 數字＋質性 分析。
 * 資料：Firebase rooms/9班級/r2（作品）、r2d（每 人 每 次 的 打字／發音 細節，home:1 ＝ 課後 時間）、r2a（每 人 每 句 最 高 分 的 錄音，點 進去 才 下載）。
 * 姓名：老師看板 登入 過（同 一台 電腦）＝ 自動 用 老師 密碼 拿 名單；名單 只 在 這 台 電腦 的 記憶體，不 寫進 Firebase。
 *   node review2/_teacher_build.js */
const fs = require('fs'), path = require('path');
const LDB = fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8');
const SUB = require('./cards/_data.js').SUBR2, ART = require('./_art.js');
const PHC = fs.existsSync(path.join(__dirname, 'ph', 'credits.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'ph', 'credits.json'), 'utf8')) : {};
const PH = {}; Object.keys(PHC).forEach(k => { PH[k] = PHC[k].map(c => [c.f, c.by, c.lic, c.url]); });
const ZH = {}; ['pet', 'col', 'lk', 'cn'].forEach(k => SUB[k].basic.concat(SUB[k].adv).forEach(w => { ZH[w[0].replace(/^a /, '')] = w[1].replace(/^一[隻條] /, ''); }));
const FXL = (() => { const s = fs.readFileSync(path.join(__dirname, '_fx3d.js'), 'utf8'); return eval('(' + /var LIST = (\[[\s\S]*?\]\]);/.exec(s)[1] + ')'); })();
const JS = fs.readFileSync(path.join(__dirname, '_teacher85.js'), 'utf8') + '\n/* 2026-12-18 第一百二十七次：秒懂化（分頁、🎬 怎麼 算、📋 秒懂 成績卡）*/\n' + fs.readFileSync(path.join(__dirname, '_teacher127.js'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>🐾 Review 2 老師 專區</title>
<style>
body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#24305E,#0B1026 70%);color:#fff;font-family:"Andika","Noto Sans TC","PingFang TC",sans-serif}
button{font-family:inherit;cursor:pointer}
.top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;background:rgba(5,8,20,.92);border-bottom:2px solid #3A4A86}
.top h1{font-size:26px;margin:0 10px 0 0;color:#FFD54A}.top a{color:#7FDBFF;font-size:18px;font-weight:800}
.cls button,.tb{min-height:52px;min-width:76px;border:2px solid #8FA4D8;border-radius:14px;background:#1C2650;color:#fff;font-size:22px;font-weight:900;padding:0 12px}
.cls button.on{background:#FFD54A;color:#2A1A00}.tb.hot{background:#2BCB6C;color:#05301A;border-color:#2BCB6C}
.wrap{padding:14px clamp(8px,2vw,28px) 40px;display:flex;flex-direction:column;gap:14px}
.kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.kp div{background:#141C3F;border:2px solid #3A4A86;border-radius:18px;padding:10px;text-align:center;font-size:19px;font-weight:800;color:#BFD3FF}.kp b{display:block;font-size:40px;color:#FFD54A}
.home{background:#2A1E50;border:3px solid #B388FF;border-radius:18px;padding:10px 14px;font-size:20px;font-weight:800;line-height:1.7}.home h2{margin:0 0 4px;font-size:24px;color:#E1CCFF}
.chip{display:inline-block;background:#B388FF;color:#1A0638;border-radius:12px;padding:2px 10px;margin:2px 4px;font-weight:900;cursor:pointer}
.hrule{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 8px}.hrule span{background:#3B2A6E;border-radius:12px;padding:4px 12px;font-size:19px}
.gal h2{font-size:26px;margin:18px 0 8px;color:#FFE38A}.gal h2 small{display:block;font-size:17px;color:#BFD3FF}
.gl{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}.gw{background:#141C3F;border:3px solid #33407A;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:8px}
.gwh{display:flex;flex-wrap:wrap;gap:6px}.gid{background:#FFD54A;color:#2A1A00;border-radius:10px;padding:3px 10px;font-size:20px;font-weight:900}
.gws{font-family:Andika,sans-serif;font-size:19px;line-height:1.5}.gwf{font-size:19px;font-weight:800}.tsc button{min-width:52px;min-height:44px;margin:2px;border-radius:10px;border:2px solid #56689E;background:#22324A;color:#fff;font-size:18px;font-weight:900}.tsc button.on{background:#FFD54A;color:#2A1A00}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:10px}
.seat{background:#141C3F;border:3px solid #33407A;border-radius:18px;padding:8px 10px;cursor:pointer;display:flex;flex-direction:column;gap:3px;font-size:18px;font-weight:800;min-height:120px}
.seat:hover{border-color:#FFD54A}.seat.no{opacity:.55}.seat .n{font-size:22px;color:#FFD54A}.seat .nm{color:#fff}.seat .r{display:flex;gap:8px;flex-wrap:wrap}
.seat .moon{color:#E1CCFF}.g{color:#7CFFB2}.y{color:#FFE38A}.rd{color:#FFB4B4}
.ov{position:fixed;inset:0;z-index:50;background:rgba(3,5,14,.93);display:none;overflow:auto;padding:14px}.ov.on{display:block}
.dlg{max-width:1200px;margin:0 auto;background:#0E1533;border:3px solid #FFD54A;border-radius:24px;padding:14px 18px;position:relative}
.x{position:sticky;top:0;float:right;min-height:56px;min-width:56px;font-size:28px;border:0;border-radius:16px;background:#FF6B6B;color:#fff;z-index:3}
.dlg h2{margin:4px 0 10px;font-size:28px;color:#FFD54A}.dlg h3{font-size:22px;color:#9BF5B8;margin:14px 0 6px}
.two{display:grid;grid-template-columns:minmax(220px,340px) 1fr;gap:16px}@media (max-width:820px){.two{grid-template-columns:1fr}}
.ph{position:relative;aspect-ratio:1/1;border-radius:20px;overflow:hidden;box-shadow:0 0 0 5px var(--c1,#FFD54A)}.ph img{width:100%;height:100%;object-fit:cover}.ph .lk{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;background:#1B2550;text-align:center}
.cr{font-size:12px;color:#BFD3FF}.sent{font-size:20px;line-height:1.7}
table{border-collapse:collapse;width:100%;font-size:18px}th,td{border-bottom:1px solid #2A3466;padding:5px 6px;text-align:center}th{color:#FFD54A}td.l{text-align:left}
.q{background:#141C3F;border-radius:16px;padding:10px 14px;font-size:19px;line-height:1.7}.q b{color:#FFD54A}
.play{min-height:44px;min-width:60px;border:0;border-radius:12px;background:#2BA8E0;color:#fff;font-size:20px;font-weight:900}
.st{color:#FFD54A;letter-spacing:1px}.tag{display:inline-block;border-radius:10px;padding:0 8px;font-size:15px;margin:0 2px}.tag.h{background:#B388FF;color:#1A0638}.tag.c{background:#33407A}
.note{font-size:16px;color:#BFD3FF}
</style></head><body>
<script src="../live/fb.js"></script><script src="../score/url.js"></script>
<script>${LDB}</script>
<div class="top"><h1>🐾 Review 2 老師 專區</h1><span class="cls" id="cls"></span><button class="tb" id="nmb" onclick="names(1)">🔑 顯示 姓名</button><a class="tb" href="qr.html" target="_blank" style="text-decoration:none;display:inline-flex;align-items:center;box-sizing:border-box">📱 QR＋複製 網址</a><a href="result.html" target="_blank">📊 前後測＋問卷 分析</a><a href="../teacher/index.html">⬅ 老師看板</a></div>
<div class="wrap"><div class="note" id="st">📶 讀取 中…</div><div class="kp" id="kp"></div><div class="home" id="home"></div><div class="grid" id="grid"></div><div class="gal" id="gal"></div></div>
<div class="ov" id="ov"><div class="dlg"><button class="x" onclick="closeD()">✕</button><div id="dd"></div></div></div>
<script>var PH=${JSON.stringify(PH)},ZH=${JSON.stringify(ZH)},FXL=${JSON.stringify(FXL)},LK=${JSON.stringify(ART.LK)},CN=${JSON.stringify(ART.CN)},COL=${JSON.stringify(ART.COL)};</script>
<script>${JS}</script>
<script>${fs.readFileSync(path.join(__dirname, '_open116.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(__dirname, '_sel149t.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(__dirname, '_wallsay.js'), 'utf8').replace(/\nif \(typeof module[^\n]*\n?/, '\n')}</script>
<script>${fs.readFileSync(path.join(__dirname, '_wallt150.js'), 'utf8')}</script>
<script src="last/last.js"></script>
<script>${fs.readFileSync(path.join(__dirname, '_lastt150.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(__dirname, '_teacher150.js'), 'utf8')}</script>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'teacher.html'), html);
console.log('teacher.html ok');
require('./_andika.js')();
