/* node g3mid/_x25_build.js ➜ g3mid/x25.js（期末 25 題闖關「一個畫面」；用到才下載。原始檔 ＝ _x25.js、_x25.css、vs/_lock.js）*/
const fs = require('fs'), path = require('path'), rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const css = rd('_x25.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').trim(), lock = rd('../vs/_lock.js').replace(/^\/\*[\s\S]*?\*\/\s*/, ''), js = rd('_x25.js');
if (/\?\.[a-zA-Z(\[]|\?\?|=>|`/.test(js.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'/g, "''"))) { console.error('❌ _x25.js 有 iOS 14 看不懂的寫法'); process.exit(1); }
const out = '/* 產生檔：node g3mid/_x25_build.js（不要手改）*/\n(function(){var s=document.createElement("style");s.textContent=' + JSON.stringify(css) + ';document.head.appendChild(s)})();\nif(typeof VSLOCK==="undefined"){' + lock.replace(/^var VSLOCK\s*=/m, 'window.VSLOCK=') + '}\n' + js;
new Function(out); fs.writeFileSync(path.join(__dirname, 'x25.js'), out); console.log('✅ g3mid/x25.js ' + Math.round(out.length / 1024) + ' KB');
