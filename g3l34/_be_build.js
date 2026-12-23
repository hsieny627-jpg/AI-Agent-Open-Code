/* TTS_MODELS=模型 node g3l34/_be_build.js — 🏰 三國的秘密 be.html（be.src.html＋be.js＋audio/be 語音＋單字秒懂頁）*/
const fs = require('fs'), path = require('path'), cr = require('crypto'), D = f => path.join(__dirname, f), { pack } = require('../tools/audio_pack');
const T = ['I am', 'He is', 'She is', 'It is', 'You are', 'We are', 'They are'].map(x => x + ' happy.').concat(['Ken is happy.', 'Emma is happy.', 'Ken and Emma are happy.']);
const r = pack({ texts: T, dir: D('audio/be'), lang: 'en', varName: 'BEA' });
const Z = require('../lesson/_wpzoom.js')(['I', 'He', 'She', 'It', 'You', 'We', 'They'], '../phonics/au/', { sel: '.tb3 .tw[data-w]', w: 'function(t){return t.getAttribute("data-w")||""}', zh: 'function(t){var e=t.querySelector("em");return e?e.textContent.replace(/是$/,""):""}', ic: 'function(t){return ""}' });
if (Z.miss.length) { console.error('秒懂頁沒有這些字：' + Z.miss); process.exit(1); }
const v = cr.createHash('sha1').update(fs.readFileSync(D('be.js'))).update(fs.readFileSync(D('be.src.html'))).update(fs.readFileSync(D('audio/be/aud.js'))).digest('hex').slice(0, 8);
fs.writeFileSync(D('be.html'), '<!-- 由 g3l34/_be_build.js 產生：改 be.src.html、be.js -->\n' + fs.readFileSync(D('be.src.html'), 'utf8').replace('/*WPCSS*/', () => Z.CSS).replace('<!--WP-->', () => Z.HTML).replace(/\?v=V/g, '?v=' + v));
console.log('✅ be.html ' + v + '｜語音 ' + r.total + '（新做 ' + r.made + '）');
