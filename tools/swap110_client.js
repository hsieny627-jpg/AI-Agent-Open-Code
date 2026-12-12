/* tools/swap110_client.js — 2026-12-12 第一百一十次 老師 8：已經 build 好 的 頁 裡 的 成績 小幫手（score/_client.js 內嵌）直接 換：
 * ⚡ 現場任務 中（網址 有 ?live=）螢幕 上方 不 出現〔戰神之路〕。以後 重 build 也 一樣（_client.js 已經 改好）。 */
const fs = require('fs'), cp = require('child_process');
const A = [["function scHeroA(){var b=document.getElementById('scbar');return window.SCLIVE||location", "function scHeroA(){var b=document.getElementById('scbar');return window.SCLIVE||scLiveCtx()||location"],
  ["function scBar(){var b=document.getElementById('scbar');if(!b)return;document.body", "function scBar(){var b=document.getElementById('scbar');if(!b)return;if(scLiveCtx())document.body.classList.add('sclvx');document.body"]];
const CSS = 'body.sclvx [data-rpg],body.sclvx .scH,body.sclvx .shgo{display:none!important}\n';
let n = 0; cp.execSync("grep -rl 'function scHeroA' --include=*.html .").toString().trim().split('\n').forEach(f => { let s = fs.readFileSync(f, 'utf8'), o = s;
  A.forEach(([a, b]) => { if (s.indexOf(b) < 0) s = s.split(a).join(b); });
  if (s.indexOf('body.sclvx [data-rpg]') < 0) s = s.replace('</head>', '<style>' + CSS + '</style></head>');
  if (s !== o) { fs.writeFileSync(f, s); n++; } });
const left = cp.execSync("grep -rl 'function scHeroA' --include=*.html .").toString().trim().split('\n').filter(f => fs.readFileSync(f, 'utf8').indexOf('scLiveCtx()||location') < 0).join('\n');
console.log('換 了 ' + n + ' 頁' + (left ? '；還 沒 換：\n' + left : '；全部 換好'));
