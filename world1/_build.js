/* node world1/_build.js — 《World One》的句子 ➜ world1/bank.js（句子、逐字中文、錯的選項、美式錄音的位置）
   句子 ＝ 三、四年級期末句型（g3sent、g4sent）；錄音找不到 ＝ build 失敗。改句子只改這個檔。 */
const fs = require('fs'), path = require('path'), RT = path.join(__dirname, '..');
const ld = (f, k) => { const w = {}; new Function('window', fs.readFileSync(path.join(RT, f), 'utf8'))(w); return w[k]; };
const SRC = [['g3sent/audio/', ld('g3sent/audio/aud.js', 'L3AUD')], ['g4sent/audio/', ld('g4sent/audio/aud.js', 'L3AUD')], ['world1/au/', fs.existsSync(path.join(RT, 'world1/au/aud.js')) ? ld('world1/au/aud.js', 'W1AUD') : {}], ['g3l34/audio/', ld('g3l34/audio/aud.js', 'L3AUD')], ['g4l34/audio/', ld('g4l34/audio/aud.js', 'L3AUD')], ['g3mid/audio/', ld('g3mid/audio/aud.js', 'ENAUD')]];
const nk = s => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const IDX = {}; SRC.forEach(([d, A]) => Object.keys(A || {}).forEach(k => { const q = A[k], f = Array.isArray(q) ? q[0] : q; const n = nk(k); if (!IDX[n] && typeof f === 'string' && fs.existsSync(path.join(RT, d, f))) IDX[n] = [d + f, Array.isArray(q) ? q[1] : 1.2]; }));
const WS = ld('lesson/wsnd.js', 'WPSND');
const word = w => { const k = w.toLowerCase().replace(/’/g, "'").replace(/[.,?!]/g, ''), q = WS.W[k] || WS.W[k.replace(/'/g, '’')]; const f = q ? WS.D[q[0]] + q[1] + '.mp3' : (IDX[nk(k)] || [null])[0]; if (f && !fs.existsSync(path.join(RT, f))) throw new Error('沒有這個聲音檔：' + w + ' ➜ ' + f); return f; };
/* 句子：'字/中文 字/中文 .' | 整句中文 | 錯的選項 */
const P = {
  3: {
    1: ['I/我 am/是 tall/高的 .|我 很 高。|is are', 'She/她 is/是 happy/開心的 .|她 很 開心。|am He', 'You/你 are/是 strong/強壯的 .|你 很 強壯。|is I', 'He/他 is/是 sad/難過的 .|他 很 難過。|are She', 'I/我 am/是 happy/開心的 .|我 很 開心。|is sad', 'You/你 are/是 short/矮的 .|你 很 矮。|am tall'],
    2: ['He’s/他是 strong/強壯的 .|他 很 強壯。|She’s thin', 'I’m/我是 tired/疲累的 .|我 很 疲累。|You’re He’s', 'She’s/她是 angry/生氣的 .|她 很 生氣。|He’s happy', 'You’re/你是 thin/瘦的 .|你 很 瘦。|I’m short', 'He’s/他是 tall/高的 .|他 很 高。|She’s short', 'She’s/她是 sad/難過的 .|她 很 難過。|You’re angry'],
    3: ['Are/是 you/你 tired/疲累的 ?|你 很 疲累 嗎？|Is am', 'Are/是 you/你 happy/開心的 ?|你 很 開心 嗎？|Is sad', 'Are/是 you/你 strong/強壯的 ?|你 很 強壯 嗎？|Am he', 'Are/是 you/你 angry/生氣的 ?|你 很 生氣 嗎？|Is tired', 'Are/是 you/你 short/矮的 ?|你 很 矮 嗎？|is tall'],
    4: ['He/他 is/是 tired/疲累的 .|他 很 疲累。|She am', 'You/你 are/是 angry/生氣的 .|你 很 生氣。|is happy', 'Are/是 you/你 sad/難過的 ?|你 很 難過 嗎？|Is he', 'She/她 is/是 short/矮的 .|她 很 矮。|He are', 'I/我 am/是 strong/強壯的 .|我 很 強壯。|is thin'],
    5: [['Are/是 you/你 happy/開心的 ?|你 很 開心 嗎？|Is sad', 'No,/不 I’m/我是 not/不 .|不，我 不是。|Yes, am', 'I’m/我是 sad/難過的 .|我 很 難過。|You’re happy'], ['Are/是 you/你 thin/瘦的 ?|你 很 瘦 嗎？|Is tall', 'No,/不 I’m/我是 not/不 .|不，我 不是。|Yes, am', 'I’m/我是 strong/強壯的 .|我 很 強壯。|He’s thin'], ['Are/是 you/你 tired/疲累的 ?|你 很 疲累 嗎？|Is angry', 'Yes,/是的 I/我 am/是 .|是的，我 是。|No, is', 'I’m/我是 tired/疲累的 .|我 很 疲累。|You’re happy']]
  },
  4: {
    1: ['I/我 am/是 in/在 the/這間 kitchen/廚房 .|我 在 廚房。|is bathroom', 'He/他 is/是 in/在 the/這間 bedroom/臥室 .|他 在 臥室。|She am', 'You/你 are/是 in/在 the/這間 bathroom/浴室 .|你 在 浴室。|is bedroom', 'She/她 is/是 in/在 the/這間 kitchen/廚房 .|她 在 廚房。|He are'],
    2: ['She’s/她是 in/在 the/這間 bathroom/浴室 .|她 在 浴室。|He’s kitchen', 'He’s/他是 in/在 the/這間 kitchen/廚房 .|他 在 廚房。|She’s bedroom', 'Where/在哪裡 is/是 he/他 ?|他 在 哪裡？|are she', 'Where/在哪裡 is/是 she/她 ?|她 在 哪裡？|are he', 'I’m/我是 in/在 the/這間 bedroom/臥室 .|我 在 臥室。|You’re bathroom'],
    3: ['I/我 have/養 a/一隻 dog/狗 .|我 養 狗。|do cat', 'Do/嗎 you/你 have/養 a/一隻 cat/貓 ?|你 養 貓 嗎？|Are dog', 'I/我 have/養 a/一隻 rabbit/兔子 .|我 養 兔子。|do turtle', 'Do/嗎 you/你 have/養 a/一隻 bird/鳥 ?|你 養 鳥 嗎？|Are fish'],
    4: ['Where/在哪裡 is/是 your/你的 mom/媽媽 ?|你的 媽媽 在 哪裡？|are dad', 'Where/在哪裡 are/是 you/你 ?|你 在 哪裡？|is he', 'Do/嗎 you/你 have/養 a/一隻 dog/狗 ?|你 養 狗 嗎？|Are cat', 'Where/在哪裡 is/是 your/你的 dad/爸爸 ?|你的 爸爸 在 哪裡？|are mom'],
    5: [['Where/在哪裡 is/是 he/他 ?|他 在 哪裡？|are she', 'He’s/他是 in/在 the/這間 kitchen/廚房 .|他 在 廚房。|She’s bathroom', 'Do/嗎 you/你 have/養 a/一隻 turtle/烏龜 ?|你 養 烏龜 嗎？|Are rabbit'], ['Do/嗎 you/你 have/養 a/一條 fish/魚 ?|你 養 魚 嗎？|Are bird', 'Yes,/是的 I/我 do/有 .|是的，我 有。|No, am', 'I/我 have/養 a/一條 fish/魚 .|我 養 魚。|do dog'], ['Where/在哪裡 are/是 you/你 ?|你 在 哪裡？|is he', 'I’m/我是 in/在 the/這間 bedroom/臥室 .|我 在 臥室。|You’re kitchen', 'Where/在哪裡 is/是 she/她 ?|她 在 哪裡？|are he']]
  }
};
const bad = [], WA = {};
function one(s) {
  const [a, z, d] = s.split('|'), t = a.split(' ').map(x => { const q = x.split('/'); return q[1] === undefined ? [q[0], q[0] === '?' ? (/嗎/.test(z) ? '嗎？' : '？') : '。'] : q; });
  const en = t.map(x => x[0]).join(' ').replace(/ ([.?])/g, '$1'), au = IDX[nk(en)]; if (!au) bad.push(en);
  t.forEach(x => { if (/[a-z]/i.test(x[0])) { const w = word(x[0]); if (!w) bad.push('字：' + x[0]); else WA[x[0]] = w; } }); d.split(' ').forEach(x => { if (t.some(q => q[0] === x)) bad.push('錯的選項跟句子裡的字一樣：' + en); });
  return { en, z, t, d: d.split(' '), a: au && au[0], s: au && +(+au[1]).toFixed(2) };
}
const OUT = {}; for (const g in P) { OUT[g] = {}; for (const k in P[g]) OUT[g][k] = P[g][k].map(x => Array.isArray(x) ? x.map(one) : one(x)); }
if (process.argv[2] === 'miss') { console.log(JSON.stringify([...new Set(bad)])); process.exit(); }
if (bad.length) { console.log('❌ 沒有錄音：', [...new Set(bad)].join('｜')); process.exit(1); }
/* 不發音的字母 ＝ 灰色（老師 2026-12-26 訊息 67；規則在 _gy.js）：句子的字、錯的選項、夥伴說的話、大招的名字、畫面上的大字 */
const GM = require('./_gy.js'), GY = {}, ALL = new Set('FIGHT! ROUND K.O. POWER UP! REWIND! HITS HIT MONSTER BATTLE SUPER! NICE! GOOD!'.split(' '));
const addT = q => { q.t.forEach(w => ALL.add(w[0])); q.d.forEach(w => ALL.add(w)); }; for (const g in OUT) for (const k in OUT[g]) OUT[g][k].forEach(x => (Array.isArray(x) ? x : [x]).forEach(addT));
{ const src = fs.readFileSync(path.join(__dirname, 'ui.js'), 'utf8'), m = /W\.LN = (\{[\s\S]*?\n?\});/.exec(src); if (!m) throw new Error('找不到夥伴說的話 W.LN'); const LN = new Function('return ' + m[1])(); for (const k in LN) LN[k][1].forEach(w => ALL.add(w[0])); }
{ const src = fs.readFileSync(path.join(__dirname, 'nm.js'), 'utf8'), m = /W\.NM = (\{[\s\S]*?\n  \});/.exec(src); if (!m) throw new Error('找不到大招的名字 W.NM'); const NM = new Function('return ' + m[1])(); for (const k in NM) { NM[k].t.forEach(w => ALL.add(w[0])); if (NM[k].j) ALL.add(NM[k].t.map(w => w[0]).join('')); } }
ALL.forEach(w => { if (/^[.?!]$|^K\.O\.$/.test(w)) return; const m = GM.mask(w); if (/x/.test(m)) GY[w.replace(/[.,?!]/g, '').toLowerCase()] = m.slice(0, w.replace(/[.,?!]/g, '').length); });
if (GM.miss.size) { console.log('❌ 沒有發音資料（寫進 _gy.js 的 GX）：', [...GM.miss].join('｜')); process.exit(1); }
fs.writeFileSync(path.join(__dirname, 'bank.js'), '/* 自動產生：node world1/_build.js（不要手改）*/\nwindow.W1BANK=' + JSON.stringify(OUT) + ';\nwindow.W1WA=' + JSON.stringify(WA) + ';\nwindow.W1GY=' + JSON.stringify(GY) + ';\nwindow.W1PIV=' + fs.readFileSync(path.join(RT, 'vs/a3/o/w1_piv.json'), 'utf8').trim() + ';\n'); console.log('✅ bank.js', Object.keys(WA).length, '個字');
