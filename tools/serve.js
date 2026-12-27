/* tools/serve.js — 量測用的小網站（跟線上一樣：底線開頭的檔 404）
 *   const { serve } = require('../tools/serve.js'), sv = await serve();  sv.url ＝ 'http://localhost:12345'；用完 sv.close()
 * 為什麼要有：用 file:// 打開網頁，Chromium 重新整理以後「平板記得的東西」（localStorage）偶爾會是空的（80 次裡有 35～73 次不對），
 * 用網址打開 80 次全部正確。聲音可以從中間開始放（跟線上一樣回 206）。要量「第 2 次」「記住」「重新整理以後還在」這一類的事，一定用這一支，不可以用 file://。（2026-12-25 第一百五十次） */
const http = require('http'), fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
exports.serve = () => new Promise(done => {
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, /\/$/.test(u) ? u + 'index.html' : u);
    if (/\/_[^/]*$/.test(u) || /\/\.git/.test(u) || f.indexOf(ROOT) !== 0) { r.writeHead(404); return r.end(); }
    fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } const ty = T[path.extname(f).toLowerCase()] || 'application/octet-stream', g = /^bytes=(\d*)-(\d*)$/.exec(q.headers.range || '');
      if (g && (g[1] || g[2]) && b.length) { const a = g[1] ? +g[1] : Math.max(0, b.length - +g[2]), z = g[1] && g[2] ? Math.min(+g[2], b.length - 1) : b.length - 1; if (a > z) { r.writeHead(416, { 'content-range': 'bytes */' + b.length }); return r.end(); } r.writeHead(206, { 'content-type': ty, 'accept-ranges': 'bytes', 'content-range': 'bytes ' + a + '-' + z + '/' + b.length, 'content-length': z - a + 1 }); return r.end(b.subarray(a, z + 1)); }
      r.writeHead(200, { 'content-type': ty, 'accept-ranges': 'bytes', 'content-length': b.length }); r.end(b); }); });
  s.listen(0, '127.0.0.1', () => done({ url: 'http://localhost:' + s.address().port, close: () => s.close() })); });
