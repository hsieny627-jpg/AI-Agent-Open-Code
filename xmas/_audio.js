/* xmas/_audio.js — 祝福句、暖心短句、單字的美式語音（HiFi-Captain，聽寫檢查）：TTS_MODELS=<模型> node xmas/_audio.js ➜ xmas/au/ */
const path = require('path'), X = require('./data.js'), { pack } = require('../tools/audio_pack');
const T = [], strip = s => s.replace(/[.,!?]+$/g, '');
X.S.forEach(s => { T.push(X.en(s)); });
X.PH.forEach(p => T.push(p.map(x => x[0]).join(' ')));
X.TY.forEach(t => T.push(t[1].map(x => x[0]).join(' ')));
const T2 = Object.keys(X.TY2).map(k => X.TY2[k][0]); T2.forEach(w => T.push(w.map(x => x[0]).join(' ')));
X.CP.forEach(c => T.push('Good for ' + c[1].map(x => x[0]).join(' ')));
X.WD.forEach(c => { T.push('Merry Christmas from ' + c.en + '!'); T.push(c.en); });
X.S.map(s => s.w).concat(X.PH, X.TY.map(t => t[1]), T2, X.CP.map(c => c[1])).forEach(w => w.forEach(p => T.push(strip(p[0]))));
['good', 'good for', 'Dear', 'Love', 'From', 'Merry Christmas.', 'We wish you a Merry Christmas and a happy New Year.', 'gift', 'stocking', 'Christmas tree', 'Santa Claus', 'tree', 'Santa', 'Claus'].forEach(t => T.push(t));
X.TO.forEach(t => T.push(t[0]));
pack({ texts: T, dir: path.join(__dirname, 'au'), lang: 'en', varName: 'XAUD', speed: 0.92 });
