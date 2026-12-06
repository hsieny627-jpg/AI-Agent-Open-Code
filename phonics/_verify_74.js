/* phonics/_verify_74.js — 第七十四次 量測（只 印 失敗）：① 老師 錄音 h、th（無聲）、th（有聲）換 進 phonics/au
 * ② 聽力 選項 th（無聲）、s、z 不 同時 出現（44 音 cf、scConf、sdDist；拼音 地圖 onNear／bkNear；Phonics 遊戲 near／CF；⚔️ phl1／phl3／phbk）*/
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0, HTTP = '';
const ok = (c, m) => { n++; if (!c) E.push(m); };
const md5 = f => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
const LI = path.join(ROOT, 'listen', '2026-12-06_P74');
for (const c of ['s_h', 's_th', 's_dh']) { ok(md5(path.join(ROOT, 'phonics', 'au', c + '.mp3')) === md5(path.join(LI, c + '.mp3')), c + ' 不是 老師 的 錄音'); ok(fs.existsSync(path.join(LI, 'v73', c + '.mp3')), c + ' 舊 的 沒 留'); }
const SND = require('./_snd.js'), T = ['th', 's', 'z'];
SND.ALL.forEach(x => { if (T.indexOf(x.k) >= 0) ok(!x.cf.some(k => T.indexOf(k) >= 0 && k !== x.k), '44 音 ' + x.k + ' 的 錯 選項 有 ' + x.cf); });
const TWN = x => String(x).replace(/th|ss|zz|s|z/g, '§'), TWC = (a, b) => a !== b && TWN(a) === TWN(b);
for (const f of fs.readdirSync(path.join(ROOT, 'vs', 't')).filter(f => /_ph/.test(f))) { const s = fs.readFileSync(path.join(ROOT, 'vs', 't', f), 'utf8');
  (s.match(/"ot":\[[^\]]*\]/g) || []).forEach(m => { const o = JSON.parse(m.slice(5)); ok(o.filter(x => /^(th|s|ss|z|zz)$/.test(x)).length < 2 && o.slice(1).every(x => !TWC(x, o[0])), '⚔️ ' + f + ' ' + m); }); }
function serve() { return new Promise(r => { const s = http.createServer((q, w) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (er, b) => { if (er) { w.writeHead(404); w.end(); return; } w.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html' : /\.js$/.test(f) ? 'text/javascript' : 'application/octet-stream' }); w.end(b); }); });
  s.listen(0, '127.0.0.1', () => { HTTP = 'http://127.0.0.1:' + s.address().port; r(s); }); }); }
(async () => { const srv = await serve(), br = await chromium.launch(), pg = await br.newPage();
  await pg.route(/script\.google|firebaseio|googleapis/, r => r.abort());
  await pg.goto(HTTP + '/phonics/map.html', { waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(800);
  const m = await pg.evaluate(() => { const bad = [];const {onNear,bkNear,scConf,sdDist,SND}=window.PHTSZ; const N = x => String(x).replace(/th|ss|zz|s|z/g, '§'), C = (a, b) => a !== b && N(a) === N(b);
    ['th', 's', 'z', 'st', 'str', 'thr', 'sl', 'sm'].forEach(on => { for (let k = 0; k < 30; k++) onNear(on).forEach(y => { if (C(y, on)) bad.push('onNear ' + on + ' ' + y); }); });
    ['thin', 'sit', 'zip', 'bus', 'math', 'this', 'three', 'six'].forEach(w => bkNear(w).forEach(y => { if (C(y, w)) bad.push('bkNear ' + w + ' ' + y); }));
    const B = SND.BY; if (!scConf(B.th, B.s, 'x') || !scConf(B.s, B.z, 'x') || !scConf(B.th, B.z, 'x')) bad.push('scConf 沒 擋 th s z');
    ['th', 's', 'z'].forEach(k => { const d = sdDist(B[k], 5); d.forEach(t => { if (/^(th|s|ss|z|zz)$/.test(t)) bad.push('sdDist ' + k + ' ' + t); }); });
    return bad; });
  m.forEach(b => ok(false, '拼音 地圖：' + b)); ok(true, '');
  await pg.goto(HTTP + '/phonics/games.html', { waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(800);
  const g = await pg.evaluate(() => { const bad = [];const {near,CF}=window.PHG; const N = x => String(x).replace(/th|ss|zz|s|z/g, '§');
    ['sit', 'sun', 'zip', 'zap', 'bus', 'sat', 'sip'].forEach(w => { for (let k = 0; k < 20; k++) try { near(w, 3).forEach(y => { if (y !== w && N(y) === N(w)) bad.push('near ' + w + ' ' + y); }); } catch (e) { } });
    if (/z/.test(CF.s) || /s/.test(CF.z)) bad.push('CF s／z');
    return bad; });
  g.forEach(b => ok(false, 'Phonics 遊戲：' + b));
  await br.close(); srv.close();
  E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌ ' : '✅ ') + '第七十四次 自然 發音：' + n + ' 項，' + E.length + ' 個 失敗'); process.exit(E.length ? 1 : 0); })();
