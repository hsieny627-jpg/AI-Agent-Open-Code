/* tools/link_check.js — 2026-12-24 第一百五十次：全站每一個網頁寫的「外連檔」（script、css、圖、聲音、iframe）是不是真的在 repo 裡，而且不是底線開頭（GitHub Pages 不送底線開頭的檔 ＝ 線上 404）。
 *   node tools/link_check.js            全站（約 3 秒，只印失敗＋一行總結）
 *   node tools/link_check.js g3l3 dream 只看這幾個資料夾
 * 為什麼要有：g3l3/b1～b6、dream/g3 多一層資料夾，路徑少一層 ➜ 線上找不到 score/url.js ＝ 沒有登入、成績沒有記，從 12/14 上線到 12/24 都沒有發現（量測用 file:// 開，看不到 404）。
 * 只看真的標籤，程式字串裡組出來的路徑看不到 ➜ 那些由各網站自己的量測（真的網頁伺服器＋404）負責。 */
const fs = require('fs'), path = require('path'), cp = require('child_process'), ROOT = path.join(__dirname, '..');
const files = cp.execSync('git ls-files -z --cached --others --exclude-standard', { cwd: ROOT, maxBuffer: 1 << 28 }).toString('utf8').split('\0').filter(Boolean), HAS = new Set(files);
/* 已經知道、不用管的：老師早就回答過的舊試聽頁（那幾個聲音後來重做了）、別人的範例資料夾 */
const SKIP = [/^claude-video-specs\//, /^listen\/2026-11-01_C46\//], PICK = process.argv.slice(2);
let n = 0, pg = 0; const bad = {};
files.filter(f => /\.html$/.test(f) && !/(^|\/)_/.test(f) && !/\.src\.html$/.test(f) && !SKIP.some(r => r.test(f)) && (!PICK.length || PICK.some(d => f.startsWith(d.replace(/\/$/, '') + '/')))).forEach(f => {
  if (!fs.existsSync(path.join(ROOT, f))) return; pg++; const h = fs.readFileSync(path.join(ROOT, f), 'utf8'), dir = path.posix.dirname(f), body = h.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/g, '$1$3');
  for (const m of body.matchAll(/<(?:script|link|img|audio|source|iframe)\b[^>]*?\s(?:src|href)=["']([^"'<>{}$+]+)["']/g)) { let u = m[1].split('?')[0].split('#')[0]; try { u = decodeURIComponent(u); } catch (e) {}
    if (!u || /^(https?:|data:|blob:|\/\/|javascript:|mailto:|about:)/.test(u)) continue; let p = u.startsWith('/') ? u.slice(1) : path.posix.normalize(path.posix.join(dir, u)); if (/\/$/.test(u)) p = path.posix.join(p, 'index.html'); n++;
    if (!HAS.has(p) || /(^|\/)_/.test(p)) (bad[u] = bad[u] || []).push(f); } });
const k = Object.keys(bad); k.forEach(u => console.log('❌ 找不到 ' + u + '（' + bad[u].length + ' 頁）：' + bad[u].slice(0, 6).join('、')));
console.log((k.length ? '❌' : '✅') + ' 外連檔：' + pg + ' 個網頁、' + n + ' 個連結，' + k.length + ' 種找不到'); process.exit(k.length ? 1 : 0);
