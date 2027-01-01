/* tools/fin2_guard.js — 2026-12-21 第一百四十一次：推 之前 檢查（計畫 第八節「不可以 做 的 事」）。
 *   FIN2P=通關密語 node tools/fin2_guard.js（BASE=提交編號 ＝ 查 已經 提交 的，從 那 一筆 到 現在）
 *   🔒 第一百四十五次 教訓：一定 用 && 接 git commit（FIN2P=… node tools/fin2_guard.js && git commit …），不可以 用 ; 或 | tail，不然 ❌ 也 會 推 出去
 * 用 通關密語 解開 加密 題庫，看 git 準備 要 提交 的 內容（git diff --cached）有沒有：
 *   ① 題庫 裡 4 個 字 以上 的 句子（舊 的 公開 題庫 本來 就 有 的 不算；第一百四十五次：加 舊 期末 公開 題庫 的 整句 檔）② 通關密語 ③ 鑰匙 ④ 沒 加密 的 題庫 檔。只印 結果。 */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), P = process.env.FIN2P || ''; if (!P) { console.log('❌ 要 給 FIN2P'); process.exit(1); }
const E = [], diff = execSync((process.env.BASE ? 'git diff ' + process.env.BASE + ' HEAD' : 'git diff --cached') + ' -U0', { cwd: ROOT, maxBuffer: 1 << 28 }).toString('utf8').split('\n').filter(l => /^\+/.test(l) && !/^\+\+\+/.test(l)).join('\n').replace(/’/g, "'");
const files = execSync((process.env.BASE ? 'git diff ' + process.env.BASE + ' HEAD' : 'git diff --cached') + ' --name-only', { cwd: ROOT }).toString().split('\n');
const old = ['g3mid/_fin_data.js', 'g3mid/_data.js', 'g3mid/_class_data.js', 'g3mid/_exam_data.js', 'g3mid/_pool.js', 'midterm/_fin_data.js', 'midterm/_data.js', 'vs/t/3_xg3f-f25_m.js', 'vs/t/4_xg4f-f25_m.js', 'live/qb/g3gm_g3f-f25.json', 'live/qb/g4gm_g4f-f25.json'].map(f => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/’/g, "'"); } catch (e) { return ''; } }).join('\n').replace(/’/g, "'");
/* 2026-12-25 第一百五十次：加密題庫 12/21 才有。12/20 那一筆（5a7364dd）的課本練習頁（第三、四課、舊期末）裡本來就公開的課本句子，不算新洩出去。
 * 固定跟那一筆比 ＝ 以後網頁怎麼改，檢查都不會變鬆；找不到那一筆（clone 太淺）＝ 不放行，照舊全部擋 */
const C0 = '5a7364dd', BOOK = ['g4l34/index.html', 'g4l34/_bank.json', 'g4l3/index.html', 'g3l34/index.html', 'g3l34/_bank.json', 'g4l34/teach/_tq_data.js', 'midterm/fin.html', 'midterm/index.html'].map(f => { try { return execSync('git show ' + C0 + ':' + f + ' 2>/dev/null', { cwd: ROOT, maxBuffer: 1 << 28 }).toString('utf8').replace(/’/g, "'"); } catch (e) { return ''; } }).join('\n'); let nBook = 0, nOk = 0;
/* 老師親口說可以放的句子（一句一個指紋，不寫出句子；其他句子照舊全部擋）：2027-01-01 訊息 188「四年級口說第 4 個家人那一句：放。」。🔒 老師沒有說「放」的，不可以加在這裡 */
const SAIDOK = ['f34d2dffec8c336ad2b95dc7'], fp = t => crypto.createHash('sha256').update(t).digest('hex').slice(0, 24);
/* 網頁 檔 一行 很 長：改 一個 字 ＝ 整行 都 算「新增」➜ 上一版 同 一個 檔 裡 本來 就 看得到 的 句子 不算 新 洩出 去（第一百四十五次）*/
const was = files.filter(f => /\.(html|js|json|css)$/.test(f)).map(f => { try { return execSync('git show "' + (process.env.BASE || 'HEAD') + ':' + f + '" 2>/dev/null', { cwd: ROOT, maxBuffer: 1 << 28 }).toString('utf8').replace(/’/g, "'"); } catch (e) { return ''; } }).join('\n');
for (const g of ['fin2enc.js', 'fin2enc4.js', 'fin2x3.js', 'fin2x4.js']) { const f = path.join(ROOT, 'g3mid', g); if (!fs.existsSync(f)) { if (!/x/.test(g)) E.push('找不到 ' + g); continue; } global.window = {}; eval(fs.readFileSync(f, 'utf8')); const FE = window.FIN2E || window.FIN2E4 || window.FIN2X3 || window.FIN2X4;
  const KEY = crypto.pbkdf2Sync(P.trim(), Buffer.from(FE.s, 'base64'), FE.n, 32, 'sha256');
  const d = Buffer.from(FE.d, 'base64'), dc = crypto.createDecipheriv('aes-256-gcm', KEY, Buffer.from(FE.iv, 'base64')); dc.setAuthTag(d.slice(-16)); const B = JSON.parse(Buffer.concat([dc.update(d.slice(0, -16)), dc.final()]));
  const S = new Set(); B.Q.forEach(q => { [q.en].concat((q.say || []).map(s => s[1])).forEach(t => { if (t && t.split(/\s+/).length >= 4) S.add(t.replace(/’/g, "'")); }); });
  if (B.x) [].concat(...B.Q.map(q => [q.q, q.cl, (q.cl || '').replace('___', q.w)].concat((q.ln || []).map(l => Array.isArray(l) ? l[1] : '')))).concat(...(B.P || []).map(p => p.ln.map(l => l[1]))).forEach(t => { if (t && t.split(/\s+/).length >= 4) S.add(t.replace(/’/g, "'")); });   /* 2027-01-01「一個畫面」的題庫：題目、短文、提示句也查 */
  S.forEach(t => { if (diff.indexOf(t) >= 0 && old.indexOf(t) < 0 && was.indexOf(t) < 0) if (BOOK.indexOf(t) >= 0) nBook++; else if (SAIDOK.indexOf(fp(t)) >= 0) nOk++; else E.push(g + ' 題庫 句子 出現 在 要 提交 的 內容：' + t.slice(0, 12) + '…'); });
  if (diff.indexOf(KEY.toString('base64')) >= 0) E.push(g + ' 鑰匙 出現 在 要 提交 的 內容'); }
if (diff.indexOf(P.trim()) >= 0) E.push('通關密語 出現 在 要 提交 的 內容');
files.forEach(f => { if (/_fin2_data|bank4|art4|_plain\.json|考點筆記|比對報告/.test(f)) E.push('不可以 提交 的 檔案：' + f); });
E.forEach(e => console.log('❌ ' + e)); if (nBook) console.log('（' + nBook + ' 句是 12/20 以前就公開的課本句子，不算）'); console.log((E.length ? '❌ ' : '✅ ') + 'fin2_guard：' + E.length + ' 個 問題'); process.exit(E.length ? 1 : 0);
