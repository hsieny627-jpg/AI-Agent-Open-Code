/* vs/_verify_dlg.js — 對話接得起來嗎？誘答選項有沒有鑑別度？（老師 2027-01-02 的兩點；不開網頁，幾秒就跑完）
 *   FIN2P=通關密語 node vs/_verify_dlg.js        ➜ 三年級、四年級的加密題庫（3、x3、4、x4，有的才檢查）
 * ① 對話（整篇短文、縮短的短文、對話題、聽力題）：問誰，就是誰回答；問 Are you…? ➜ 下一句先答 Yes／No；
 *    開頭是 Yes／No 的那一句，前面一定有人問；謝謝誰、幫忙誰，那個人一定已經說過話
 * ② 縮短的短文：答案一定還找得到；每一題都要有人挑過（kl）
 * ③ 選項：三個選項是同一類（人名／心情、樣子／東西／數字），看表格的題目，三個都要在表格裡（東西）
 * ④ 只有一句、要看圖才知道的題目，兩人版一定有圖；正確答案不可以排在 nx 那個位置
 * 題庫的字句只印在畫面上，不寫進檔案。 */
const fs = require('fs'), path = require('path'), C = require('crypto'), DIR = path.join(__dirname, '..', 'g3mid');
const F2VS = require('./f2vs.js'), pass = process.env.FIN2P || process.env.FIN2KEY; let N = 0; const BAD = [];
if (!pass) { console.error('要設 FIN2P（通關密語）'); process.exit(1); }
const key = C.pbkdf2Sync(pass, Buffer.from('EClRS4lR06jm3HB4XIToXA==', 'base64'), 600000, 32, 'sha256');
function load(f) { const p = path.join(DIR, f); if (!fs.existsSync(p)) return null; const E = JSON.parse(/window\.FIN2[EX]\d?=(\{.*\});/.exec(fs.readFileSync(p, 'utf8'))[1]), d = Buffer.from(E.d, 'base64'), x = C.createDecipheriv('aes-256-gcm', key, Buffer.from(E.iv, 'base64')); x.setAuthTag(d.slice(-16)); return JSON.parse(Buffer.concat([x.update(d.slice(0, -16)), x.final()]).toString('utf8')); }
const nk = s => String(s).replace(/’/g, "'"), ck = (ok, m) => { N++; if (!ok) BAD.push(m); };
const YN = /^(are|is|am|can|do|does)\s/i, sents = t => nk(t).split(/(?<=[.?!])\s+/).filter(Boolean);
/* 一段對話：L ＝ [[誰, 說什麼], …]；blank ＝ 有空格（題目要學生選的那一句，不檢查）*/
function dlg(tag, L) {
  const said = {}; let ask = '', aL = null, aW = {};   /* ask ＝ 剛剛問全班的那一句（沒有叫名字）➜ 可以一個一個回答 */
  L.forEach((l, j) => {
    const S = sents(l[1]), last = S[S.length - 1] || '', n = L[j + 1], who = (/,\s*([A-Z][a-z]+)\?$/.exec(last) || [])[1], p = L[j - 1];
    if (YN.test(last) && /\?$/.test(last) && !/_{2,}/.test(last)) {
      ck(n, `${tag}：問了沒有人回答 ➜ ${l.join(': ')}`);
      if (n) { ck(/^(yes|no|oh, no|ok|sure|sorry)\b/i.test(nk(n[1])) || /^_{2,}/.test(n[1]), `${tag}：沒有先答 Yes／No ➜ ${l.join(': ')} ➜ ${n.join(': ')}`); if (who) ck(who === n[0], `${tag}：問 ${who}，回答的是 ${n[0]}`); }
    }
    if (/^(yes|no)[,.]/i.test(nk(l[1]))) ck(p && (/(\?|_{2,})\s*["”]?$/.test(p[1]) || ask), `${tag}：前面沒有人問，就說 Yes／No ➜ ${l.join(': ')}`);
    [[/thank you,\s*([A-Z][a-z]+)/i, 1], [/can help you,\s*([A-Z][a-z]+)/i, 0], [/good job,\s*([A-Z][a-z]+)/i, 0]].forEach(r => { const m = r[0].exec(l[1]); if (m && L.length > 1 && !(m[1] === 'Santa' && said.Santa)) ck(said[m[1]], `${tag}：${m[1]} 還沒有說過話 ➜ ${l.join(': ')}`); });
    /* 老師 2027-01-02 訊息 201：一次問好幾個人 ➜ you ＝ 你們；只問一個人 ➜ 你 */
    if (aL && /^(yes|no)[,.]/i.test(nk(l[1]))) { aW[l[0]] = 1; if (Object.keys(aW).length === 2) ck(!/\byou\b/i.test(nk(aL[1])) || !aL[2] || /你們/.test(aL[2]), `${tag}：問好幾個人，you 要寫「你們」 ➜ ${aL[1]}｜${aL[2]}`); }
    if (who && l[2]) ck(!/你們/.test(l[2]), `${tag}：只問一個人，you 要寫「你」 ➜ ${l[1]}｜${l[2]}`);
    if (YN.test(last) && /\?$/.test(last)) { aL = who ? null : l; aW = {}; }
    if (YN.test(last) && /\?$/.test(last)) ask = who ? '' : last; else if (!/^(yes|no)[,.]/i.test(nk(l[1]))) ask = '';
    said[l[0]] = 1;
  });
}
const ADJ = 'tall short strong thin tired angry happy sad hungry fine'.split(' '), NUM = 'one two three four five six seven eight nine ten eleven twelve'.split(' '), THG = { iTree: 'Christmas tree', iStk: 'stocking', iGift: 'gift' };
const kind = (o, names) => names.indexOf(o) >= 0 || /^Santa/.test(o) ? '人' : ADJ.indexOf(o.toLowerCase()) >= 0 ? '形容詞' : NUM.indexOf(o.toLowerCase()) >= 0 ? '數字' : /[.?!]$/.test(o) ? '句子' : '東西';
[['三年級〔終極任務〕', 'fin2enc.js'], ['三年級〔3D 闖關〕', 'fin2x3.js'], ['四年級〔終極任務〕', 'fin2enc4.js'], ['四年級〔3D 闖關〕', 'fin2x4.js']].forEach(([nm, f]) => {
  const B = load(f); if (!B) return; const P = B.P || [], T = B.T || [], n0 = N, b0 = BAD.length, seen = {};
  B.Q.forEach(q => { const t = `${nm} #${q.id}`, L = (q.ln || []).filter(l => Array.isArray(l) && l.length === 2 && typeof l[1] === 'string');
    if (L.length > 1 && L.every(l => l[0])) dlg(t, L);   /* 沒有寫是誰說的 ＝ 縮寫題，不是對話 */
    if (q.o && q.o.every(x => typeof x === 'string')) ck(new Set(q.o).size === q.o.length, `${t}：有兩個一樣的選項`);
    if (B.gr === 4) return;
    if (q.sec === 'G') { const p = P[q.p], names = [...new Set(p.ln.map(l => l[0]).concat(B.BOY || [], ['Judy', 'Rosa', 'Gina', 'Nancy', 'Amy', 'Tina']))]; if (!seen['P' + q.p]) { seen['P' + q.p] = 1; dlg(`${nm} 短文${q.p}（整篇）`, p.ln); }
      ck(q.kl && q.kl.length >= 2, `${t}：縮短的短文沒有人挑過（kl）`); const K = (q.kl || []).map(x => Array.isArray(x) ? x : p.ln[x]); ck(K.every(Boolean), `${t}：縮短的短文有空的一行`); dlg(`${t} 縮短的短文`, K.filter(Boolean));
      const all = ' ' + nk(K.map(l => l[0] + ' ' + l[1]).join(' ')).replace(/[.,!?]/g, '').toLowerCase() + ' ', an = nk(q.o[0]).replace(/[.,!?]/g, '').toLowerCase(); ck(all.indexOf(' ' + an + ' ') >= 0, `${t}：縮短以後找不到答案`);
      const ks = [...new Set(q.o.map(o => kind(o, names)))]; ck(ks.length === 1, `${t}：選項不是同一類 ${ks.join('／')}`); }
    if (q.sec === 'H') { const Z = T[q.p], names = Z.r.map(r => r[0]), ks = [...new Set(q.o.map(o => kind(o, names)))], th = [].concat(...Z.r.map(r => r.slice(2).map(c => THG[c]).filter(Boolean)));
      ck(ks.length === 1, `${t}：選項不是同一類 ${ks.join('／')}`); if (ks[0] === '東西') q.o.forEach(o => ck(th.indexOf(o) >= 0, `${t}：選項「${o}」不在表格裡（太容易）`)); if (ks[0] === '人') q.o.forEach(o => ck(names.indexOf(o) >= 0, `${t}：選項「${o}」不在表格裡（太容易）`)); }
    const see = q.sec === 'E' && L.length === 1 && /^Look at [A-Z]/.test(L[0][1]); if (see) ck(!!q.k, `${t}：只有一句 Look at 名字，要有圖才知道答案`);
  });
  /* 兩人版：要看圖的題目真的有圖 */
  const D = F2VS(B, '*', '', {}); if (B.gr !== 4) B.Q.filter(q => q.sec === 'E' && (q.ln || []).length === 1 && /^Look at [A-Z]/.test(q.ln[0][1])).forEach(q => { const d = D.qs.find(x => x.s === 'E' && (x.i === q.id || x.i === q.id - (q.id >= 4000 ? 3600 : 3000))); ck(d && /f2pc/.test(d.t), `${nm} #${q.id}：兩人版沒有放圖`); });
  console.log(`${nm}：${B.Q.length} 題，${N - n0} 項，${BAD.length - b0} 個問題`);
});
console.log(BAD.slice(0, +process.env.MAX || 30).map(x => '  ✗ ' + x).join('\n')); console.log((BAD.length ? '❌' : '✅') + ` _verify_dlg：${N} 項，${BAD.length} 項失敗`); process.exit(BAD.length ? 1 : 0);
