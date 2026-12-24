// node vs/a3/tools/list.js ➜ vs/a3/h/list.js（hero.json 變成網頁讀的表；重做戰士圖以後跑一次）
const fs = require('fs'), p = require('path'), H = JSON.parse(fs.readFileSync(p.join(__dirname, 'hero.json'), 'utf8')), o = {};
Object.keys(H).sort().forEach(k => { const x = H[k]; if (!fs.existsSync(p.join(__dirname, '..', 'h', k + '.webp')) || !fs.existsSync(p.join(__dirname, '..', 'h', k + 'n.webp'))) throw Error('少一張圖 ' + k); o[k] = { w: x.w, h: x.h, half: x.half ? 1 : 0, c: x.c }; });
fs.writeFileSync(p.join(__dirname, '..', 'h', 'list.js'), '/* tools/list.js 做的，不要手改 */\nE3.info(' + JSON.stringify(o) + ');\n'); console.log(Object.keys(o).length + ' 張');
