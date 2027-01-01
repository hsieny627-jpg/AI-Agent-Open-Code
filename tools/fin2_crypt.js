/* tools/fin2_crypt.js — 期末 25 題〔新版〕題庫 加密（計畫 g3mid/2026-12-20_第一百三十四次_期末25題新版_製作計畫.md 第十三節，老師 Q1 選 甲）
 *   FIN2KEY=通關密語 node tools/fin2_crypt.js enc 3 <暫存區 原始 題庫.json> [<語音 對照.json>]   ➜ g3mid/fin2enc.js（4 ＝ g3mid/fin2enc4.js、語音 audio/f4/）
 *   年級寫 x3、x4 ＝「一個畫面」3D 闖關的題庫 ➜ g3mid/fin2x3.js、fin2x4.js（同一把鑰匙；語音跟 f2、f4 放一起，只加不刪）
 *   FIN2KEY=通關密語 node tools/fin2_crypt.js dec 3 <輸出.json>                                 ➜ 解開（新 對話 接手 用；輸出 一定 放 暫存區）
 * 通關密語 只 從 環境 變數 讀，不 印、不 寫 檔。原始 題庫 不 進 repo（.gitignore 也 擋 _fin2_data*）。
 * 加密：PBKDF2-SHA256 60 萬 次（密語＋公開 的 SALT）➜ 256 位元 鑰匙 ➜ AES-GCM。兩個 年級 同 一把 鑰匙（老師 輸入 一次）。
 * 語音：<語音 對照.json> ＝ {"m:look! he's tall.":"/暫存區/xx.mp3"}，檔名 ＝ HMAC-SHA256(鑰匙, 'au|'+鑰匙字) 前 16 碼 ➜ 年級資料夾/audio/f2/；題庫 裡 AU 記 對照 */
const fs = require('fs'), path = require('path'), C = require('crypto'), cp = require('child_process');
const SALT = 'EClRS4lR06jm3HB4XIToXA==', ITER = 600000;
const pass = process.env.FIN2KEY; if (!pass) { console.error('要 設 FIN2KEY（通關密語）'); process.exit(1); }
const key = C.pbkdf2Sync(pass, Buffer.from(SALT, 'base64'), ITER, 32, 'sha256');
const [, , cmd, g, a1, a2] = process.argv, DIR = path.join(__dirname, '..', 'g3mid'), GX = /^x[34]$/.test(g), G4 = /4$/.test(g), OUT = path.join(DIR, GX ? 'fin2' + g + '.js' : G4 ? 'fin2enc4.js' : 'fin2enc.js'), VAR = GX ? 'FIN2' + g.toUpperCase() : G4 ? 'FIN2E4' : 'FIN2E';   /* 2026-12-22 第一百四十五次：四年級 也 用 g3mid 這 一頁（?live=04班）*/
if (cmd === 'enc') {
  const B = JSON.parse(fs.readFileSync(a1, 'utf8'));
  if (a2) {
    const M = JSON.parse(fs.readFileSync(a2, 'utf8')), AD = path.join(DIR, 'audio', G4 ? 'f4' : 'f2'); fs.mkdirSync(AD, { recursive: true }); B.AU = GX ? B.AU || {} : {};
    const keep = new Set();
    Object.keys(M).forEach(k => { const n = C.createHmac('sha256', key).update('au|' + k).digest('hex').slice(0, 16) + '.mp3'; fs.copyFileSync(M[k], path.join(AD, n)); keep.add(n);
      let d = 0; try { d = Math.round(parseFloat(cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', M[k]]).toString()) * 1000) / 1000; } catch (e) {}
      B.AU[k] = [n, d]; });
    if (process.env.CLEAN === '1' && !GX) fs.readdirSync(AD).forEach(f => { if (!keep.has(f)) fs.unlinkSync(path.join(AD, f)); });   /* 2027-01-01：預設不刪（同一個資料夾也有 x3、x4 的語音）*/
  }
  const iv = C.randomBytes(12), c = C.createCipheriv('aes-256-gcm', key, iv), d = Buffer.concat([c.update(JSON.stringify(B), 'utf8'), c.final(), c.getAuthTag()]);
  fs.writeFileSync(OUT, '/* 期末 25 題〔新版〕題庫（加密；只有 老師 在 ⚡ 現場任務 打開 的 時候 平板 才 拿得到 鑰匙）*/\nwindow.' + VAR + '=' + JSON.stringify({ v: 1, s: SALT, n: ITER, iv: iv.toString('base64'), d: d.toString('base64') }) + ';\n');
  console.log('✅ 加密 ' + B.Q.length + ' 題 ➜ ' + path.relative(process.cwd(), OUT) + (B.AU ? '（語音 ' + Object.keys(B.AU).length + '）' : ''));
} else if (cmd === 'dec') {
  const E = JSON.parse(/window\.FIN2[EX]\d?=(\{.*\});/.exec(fs.readFileSync(OUT, 'utf8'))[1]), d = Buffer.from(E.d, 'base64'), dc = C.createDecipheriv('aes-256-gcm', key, Buffer.from(E.iv, 'base64'));
  dc.setAuthTag(d.slice(-16)); fs.writeFileSync(a1, Buffer.concat([dc.update(d.slice(0, -16)), dc.final()]).toString('utf8')); console.log('✅ 解開 ➜ ' + a1);
} else if (cmd === 'key') { /* 量測 用：印 鑰匙（base64）到 標準 輸出，不 寫 檔 */ process.stdout.write(key.toString('base64'));
} else console.log('用法：enc／dec／key');
