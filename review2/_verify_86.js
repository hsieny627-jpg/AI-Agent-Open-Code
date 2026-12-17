/* review2/_verify_86.js — 第八十六次：新 單字（動物 10、喜歡＋20、會做＋20）量測：node review2/_verify_86.js（只 印 失敗＋一行 總結）*/
const fs = require('fs'), path = require('path'), cp = require('child_process');
const SUB = require('./cards/_data.js').SUBR2, ART = require('./_art.js'), { zy } = require('../lesson/_zy.js');
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const all = k => SUB[k].basic.concat(SUB[k].adv);
ok(all('pet').length === 48, '寵物 要 48 個：' + all('pet').length);
ok(all('lk').length === 56, '喜歡 要 56 個：' + all('lk').length);
ok(all('cn').length === 56, '會做 要 56 個：' + all('cn').length);
const SWEET = /candy|chocolate|cake|ice cream|gumm|donut|cola|bubble tea|juice/i;
all('lk').forEach(w => ok(!SWEET.test(w[0]), '喜歡 有 甜食：' + w[0]));
const aud = d => JSON.parse(/=\s*(\{[\s\S]*\});/.exec(fs.readFileSync(path.join(__dirname, d, 'aud.js'), 'utf8'))[1]);
const ST = aud('st'), CA = aud('cards/audio'), has = (M, t) => !!M[t] || !!M[t.toLowerCase()];
const PH = JSON.parse(fs.readFileSync(path.join(__dirname, 'ph', 'credits.json'), 'utf8'));
all('pet').forEach(w => { const p = w[0].slice(2);
  ok(ART.PET[p], '沒有 寵物 圖示：' + p);
  /* 第一百二十二次：新 的 20 種 寵物 照片 還 在 預覽（老師 同意 才 放）➜ 沒有 照片 ＝ 用 畫 的 圖，不 算 失敗 */
  const NEW122 = all('pet').slice(28).some(x => x[0] === w[0]);
  ok(NEW122 && !PH[p] || (PH[p] || []).length >= 1 && PH[p].every(c => fs.existsSync(path.join(__dirname, 'ph', c.f)) && c.by && c.lic && /^https:/.test(c.url)), '照片／出處 不 完整：' + p);
  ok(has(ST, 'I have a ' + p + '.'), '短文 沒有 語音：I have a ' + p + '.');
  p.split(' ').forEach(x => ok(zy(x), '沒有 注音：' + x)); });
['lk', 'cn'].forEach(k => all(k).forEach(w => { const e = w[0];
  ok((k === 'lk' ? ART.LK : ART.CN)[e], '沒有 圖：' + k + ' ' + e);
  ['He', 'She'].forEach(s => { const t = s + (k === 'lk' ? ' likes ' : ' can ') + e + '.'; ok(has(ST, t), '短文 沒有 語音：' + t); ok(has(CA, t), '字卡 沒有 語音：' + t); });
  e.split(' ').forEach(x => ok(zy(x), '沒有 注音：' + x)); }));
/* 25 題 闖關 題目 不變（新 字 不 進 25 題）*/
const diff = cp.execSync('git diff --stat HEAD -- review2/_bank.json', { cwd: path.join(__dirname, '..') }).toString().trim();
ok(!diff, '25 題 題庫 變了：' + diff);
/* 題目 About My Guinea Pig 每 個 字 大寫 */
ok(has(ST, 'About My Guinea Pig'), '短文 題目 沒有 About My Guinea Pig');
bad.forEach(b => console.log('❌ ' + b));
console.log('review2 第八十六次 新 單字 量測 ' + n + ' 項，' + bad.length + ' 個 失敗');
process.exit(bad.length ? 1 : 0);
