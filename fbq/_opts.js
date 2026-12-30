/* 給 node 用：讀 opts.js（網頁直接連的那一份）*/
const w = {}; new Function('window', require('fs').readFileSync(require('path').join(__dirname, 'opts.js'), 'utf8'))(w); module.exports = w.FBQO;
