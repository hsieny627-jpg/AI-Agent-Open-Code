/* score/_bank.js — 全部題庫（2026-10-18 第十二次 從 score/_build.js 搬出來：老師看板的錯題分析 和 ⚡ 現場任務 用 同一份）
 *   require('./_bank.js') ➜ { 題組代號: { name, qs:[{ q, o（第 0 個 ＝ 正解）, h, ae 正確答案的英文, ag 逐字中文, az 整句翻譯, au 語音檔, al 聽力題的語音檔 }] } }
 *   ⚡ 等人小遊戲（第十二次 老師 6：答對 計入 平時成績）：g年級gm_lm-遊戲（題目 ＝ 那一個 句型遊戲 同一份，第幾題 一樣）➜ LMN */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SITES = require('./_sites.js').SITES;
/* ⚡ 等人小遊戲 8 種（live/_mini.js 同一份 名稱；用 哪一個 句型遊戲 的 題目） */
const LMN = { g1: '⚡ 閃電 連擊', g10: '👑 魔王 對決', g2: '🎯 二選一 快手', g3: '🧩 句子 拼圖', g4: '🔄 變身術', g7: '🔍 偵探 找錯字', g8: '🧱 填空 衝刺', g9: '🗂 分類 快遞' };
/* 題目裡的 HTML ➜ 純文字（自己畫的圖示 svg ➜〔它的名字〕） */
const txt = h => String(h == null ? '' : h).replace(/<svg[^>]*aria-label="([^"]*)"[\s\S]*?<\/svg>/g, '〔$1〕').replace(/<br\s*\/?>/g, ' ')
  .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const joinS = a => a.join(' ').replace(/ ([?.,!])/g, '$1').replace(/ ([’']s)/g, '$1');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const GN = { 3: '三年級', 4: '四年級' };
const BANK = {}, put = (k, v) => { if (BANK[k]) throw new Error('老師看板：題組代號重複 ' + k); BANK[k] = v; };

/* 一個遊戲的一題 ➜ 老師看得懂的題目＋選項（第 0 個 ＝ 正解；沒有四個選項的玩法：[正解, 錯的那一邊]，跟網頁記的「選了第幾個」對得起來） */
function gameQ(ty, c, B, meta) {
  const duo = m => (m && m.duo) || null, M = id => B.GAMES.filter(x => (x.ty || x.id) === id)[0];
  const h = txt(c.h != null ? c.h : (Array.isArray(c) ? c[2] : ''));
  switch (ty) {
    case 'g1': case 'g10': return { q: txt(c.q), o: c.o.map(txt), h };
    case 'g4': return { q: txt(c.f) + '　' + txt(c.d), o: c.o.map(txt), h };
    case 'g5': return { q: '🔊 ' + c.s, o: c.o.map(txt), h, say: c.s };
    case 'g8': return { q: (c.b === '___' ? '' : c.b + ' ') + '＿＿' + (/^[.?!,]/.test(c.a) ? '' : ' ') + c.a + '　' + txt(c.zh), o: c.o.map(txt), h };
    case 'g2': { const d = duo(M('g2')) || [{ v: 'he', t: 'He' }, { v: 'she', t: 'She' }], lab = v => (d.filter(x => x.v === v)[0] || {}).t || v;
      /* 每一個 ___ 都填（句子開頭大寫）；括號裡給學生看的中文提示（例「(爸爸)」）不唸（2026-10-15 第 9 件：原本第二個 ___ 沒有填） */
      /* 2026-11-09 第四十五次 第 5 點（老師：Yes, She is.／Who’s She? 的 S 要 小寫）：句子 中間 ＝ 小寫（he／she／my），只有 I 永遠 大寫 */
      const mid = t => t === 'I' ? t : t.toLowerCase();
      const fill = v => /___/.test(c.txt) ? c.txt.replace(/___/g, (m, off, all) => /^\s*$|[.?!]\s*$/.test(all.slice(0, off)) ? cap(lab(v)) : mid(lab(v))) : lab(v);
      const spk = t => t.replace(/\s*[（(][^）)]*[）)]\s*/g, ' ').trim();
      return { q: txt(c.zh) + '　' + c.txt, o: [fill(c.a)].concat(d.filter(x => x.v !== c.a).map(x => fill(x.v))), h, sp: /___/.test(c.txt) ? spk(fill(c.a)) : '' }; }
    case 'g3': return { q: txt(c.zh) + '　排出順序', o: [joinS(c.s), '❌ 順序排錯'], h, sp: joinS(c.s) };
    case 'g7': { const fx = String(c.fix || '').replace(/^改成\s*/, ''), f = c.w.slice(); if (c.b >= 0) f[c.b] = fx;   /* 有的題庫 fix 自己寫了「改成」，不要變成「改成 改成」 */
      return { q: txt(c.zh) + '　' + joinS(c.w) + '（哪裡錯？）', o: [c.b < 0 ? '✅ 這句沒錯' : '錯在 ' + c.w[c.b] + ' ➜ 改成 ' + fx, '❌ 沒找對'], h, sp: /^[A-Z]/.test(fx) && c.w[c.b] === '?' ? fx : joinS(f) }; }
    case 'g9': { const d = B.DUO9 || duo(M('g9')) || [{ v: 'q', t: '❓ 句尾是 ?' }, { v: 's', t: '🙋 句尾是 .' }], lab = v => (d.filter(x => x.v === v)[0] || {}).t || v;
      return { q: '「' + txt(c[0]) + '」', o: [lab(c[1])].concat(d.filter(x => x.v !== c[1]).map(x => lab(x.v))), h, sp: txt(c[3] || c[0]) }; }
  }
  return null;
}
Object.keys(SITES).forEach(dir => {
  const S = SITES[dir], DIR = path.join(ROOT, dir), has = f => fs.existsSync(path.join(DIR, f));
  const gp = S.g ? 'g' + S.g : 'g*', gn = S.g ? GN[S.g] : '';
  /* 📝 複習題：g年級u單元_分頁 */
  if (has('_tq_data.js')) {
    const T = require(path.join(DIR, '_tq_data.js')), D = require(path.join(DIR, '_data.js'));
    Object.keys(T).forEach(uk => {
      const u = +uk.slice(1), TB = D['TABS' + u], nm = {};
      TB.forEach(tb => { if (tb.sub) tb.sub.forEach((x, n) => { nm[tb.n + (n ? 'a' : 'b')] = tb.n + ' ' + tb.lb + '・' + x.lb; }); else nm[tb.n] = tb.n + ' ' + tb.lb; });
      nm.r4 = '縮寫動畫（在家複習）';
      Object.keys(T[uk]).forEach(k => {
        if (!nm[k]) throw new Error('老師看板：' + dir + ' Unit ' + u + ' 的題組 ' + k + ' 沒有名稱');
        put(gp + 'u' + u + '_' + k, { name: gn + ' Unit ' + u + '｜' + nm[k],
          qs: T[uk][k].map(q => ({ k: q.k, q: q.q == null ? q.q : String(q.q).replace(/<\/?[a-z][^>]*>/gi, ''), show: q.show, say: q.say, sp: q.sp, o: q.o, h: q.h })) });
      });
    });
  }
  /* 🎮 遊戲：g年級＋tag_遊戲（記憶配對沒有題目，只有配對數） */
  if (has('_game_data.js')) {
    const B = require(path.join(DIR, '_game_data.js'));
    const bank = B.BANK || { g1: B.G1, g2: B.G2, g3: B.G3, g4: B.G4, g5: B.G5, g6: B.G6, g7: B.G7, g8: B.G8, g9: B.G9, g10: B.G10 };
    B.GAMES.forEach(m => {
      const ty = m.ty || m.id, sec = B.SEC && m.sec ? txt(B.SEC[m.sec]).split('　')[0] + '・' : '';
      put(gp + S.game + '_' + m.id, { name: (S.g ? gn + ' 句型遊戲' : 'Review 1 遊戲') + '｜' + sec + m.ic + ' ' + m.name, mem: ty === 'g6',
        qs: ty === 'g6' ? [] : bank[m.id].map(c => Object.assign({ k: 'g', kn: m.ic + ' ' + m.name }, gameQ(ty, c, B, m))) });
    });
    if (S.g) Object.keys(LMN).forEach(id => { if (!bank[id]) return; const m = B.GAMES.filter(x => x.id === id)[0];
      put(gp + S.game + '_lm-' + id, { name: gn + ' ⚡ 等人小遊戲｜' + LMN[id], lm: 1, qs: bank[id].map(c => Object.assign({ k: 'g', kn: LMN[id] }, gameQ(id, c, B, m))) }); });
  }
  /* 📘 Review 1 頁的 📝 複習：g年級＋rv tag_rv第幾組 */
  if (S.rv && has('_data.js')) {
    (require(path.join(DIR, '_data.js')).XPAGES || []).filter(P => P.rv).forEach(P => P.rv.forEach((G, i) => {
      put(gp + S.rv + '_rv' + (i + 1), { name: gn + ' ' + P.unit + '｜📝 複習・' + txt(G.t),
        qs: G.q.map(q => ({ k: 'rv', kn: '📝 複習', q: txt(q.q), o: q.o.map(txt), h: txt(q.h) })) });
    }));
  }
});
/* 📝 四年級 複習（2026-10-19 第十三次 3(11)；2026-10-27 第三十次 改名；第三十一次 🪤 m12 放回，不再 有「四年級 複習 0」） */
/* 原：四年級 期中複習（2026-10-19 第十三次 3(11)）：g4gm_mt-遊戲（midterm/_data.js；o[0] ＝ 正解，跟 網頁 送 的「選了 第幾個」一樣） */
{ const MT = require(path.join(__dirname, '..', 'midterm', '_data.js'));
  MT.GAMES.forEach(g => put('g4gm_mt-' + g.id, { name: '📝 四年級 複習｜' + g.ic + ' ' + g.nm, qs: g.B.map(c => ({ k: 'g', kn: '📝 四年級 複習', q: txt(c.q), o: (c.oz || c.o).map(txt), h: txt(c.z || ''), ae: c.ae || '' })) }));
  /* 2026-10-26 第二十八次：📝 25／50 題 挑戰（g4gm_mt-x25／x50）：題庫 ＝ 12 種 遊戲 的 挑戰 題庫 照 順序 接起來（2026-10-28 起 照 MT.XORD（跟 網頁 的 XG 一樣））*/
  /* 2026-10-30 第三十四次：🏠 四年級 25 題 闖關（g4gm_mt-h25）＝ 題庫 A 的 全新 題（照 MT.XORD）*/
  put('g4gm_mt-h25', { name: '📝 四年級 複習｜🏠 25 題 闖關', qs: MT.XORD.map(([id, j]) => { const g = MT.GAMES.filter(x => x.id === id)[0] || { ic: '' }, c = MT.XB[id][j]; return { k: 'g', kn: '📝 四年級 複習', q: txt(g.ic + ' ' + c.q), o: (c.oz || c.o).map(txt), h: txt(c.z || ''), ae: c.ae || '' }; }) });
  /* 2026-11-26 第六十五次：🏁 四年級 期末 25 題 闖關（g4gm_g4f-f25）＝ midterm/_fin_data.js（照 FIN4.XORDF）*/
  put('g4gm_g4f-f25', { name: '🏁 四年級 期末｜🏁 期末 25 題 闖關', qs: MT.FIN4.XORDF.map(([id, j]) => { const g = MT.FIN4.GMF.filter(x => x.id === id)[0] || { ic: '🔓' }, c = MT.FIN4.XBF[id][j];
    return { k: 'g', kn: '🏁 四年級 期末', q: txt(g.ic + ' ' + c.q), o: (c.oz || c.o).map(txt), h: txt(c.z || ''), ae: c.ae || '' }; }) });
  [25, 50].forEach(N => put('g4gm_mt-x' + N, { name: '📝 四年級 複習｜📝 ' + N + ' 題 挑戰', qs: MT.XORD.map(([id, j]) => { const g = MT.GAMES.filter(x => x.id === id)[0] || { ic: '' }, c = MT.XB[id][j]; return { k: 'g', kn: '📝 四年級 複習', q: txt(g.ic + ' ' + c.q), o: (c.oz || c.o).map(txt), h: txt(c.z || ''), ae: c.ae || '' }; }) }));   /* 2026-10-28：照 XORD */
  /* 2026-10-29 第 3、5 件：📝 新 25／新 50（g4gm_mt-n25／n50）＝ 題庫 B（6 種 新 遊戲＋🔓，照 XORD2）*/
  [25, 50].forEach(N => put('g4gm_mt-n' + N, { name: '📝 四年級 複習｜📝 新 ' + N + ' 題 挑戰', qs: MT.XORD2.map(([id, j]) => { const g = (MT.GAMES.concat(MT.NGAME)).filter(x => x.id === id)[0] || { ic: '' }, c = MT.XB2[id][j]; return { k: 'g', kn: '📝 四年級 複習', q: txt(g.ic + ' ' + c.q), o: (c.oz || c.o).map(txt), h: txt(c.z || ''), ae: c.ae || '' }; }) })); }
/* 🎬 秒懂 複習 動畫 的 ⚡ 突擊 測驗（2026-10-31 第三十六次 第 1 點）：g3gm_g3m-rv、g4gm_mt-rv；第幾題 ＝ 每 一部 動畫 照 順序 接起來（g3mid/_rva.js 的 RVOFF）*/
[['g3gm_g3m-rv', '🏫 三年級 複習', '../g3mid/_rva_data.js'], ['g4gm_mt-rv', '📝 四年級 複習', '../midterm/_rva_data.js']].forEach(([k, kn, f]) => { const RV = require(path.join(__dirname, f)), qs = [];
  RV.list.forEach(a => a.qz.forEach(q => { const o = q.ty === 'tf' ? (q.ok ? ['⭕ True', '❌ False'] : ['❌ False', '⭕ True']) : q.o ? q.o : q.ty === 'spot' ? [q.fix + '（' + q.w[q.bad] + ' 錯 了）', '❌ 點錯 了'] : [q.a.en, '❌ 放錯 了'];
    qs.push({ k: 'g', kn: kn, q: txt(a.ic + ' ' + a.nm + '｜⚡ ' + (q.q || q.s || q.a.en)), o: o.map(x => txt(String(x))), h: txt(q.a.why || ''), ae: q.a.en, az: q.a.z }); }));
  put(k, { name: kn + '｜🎬 秒懂 動畫 突擊 測驗', qs: qs }); });
/* 🏫 三年級 複習（2026-10-26 第二十七次 第 1-(3) 點：成績 進 老師看板）：g3gm_g3m-遊戲（g3mid/_data.js；o[0] ＝ 正解；寫字題 o ＝ [要寫 的 字母]） */
{ const G3 = require(path.join(__dirname, '..', 'g3mid', '_data.js')), NW = G3.NUMW;
  const SCZ = { thank: '謝謝／不客氣', meet: '很高興認識你', help: '找不到狗／幫忙', come: '過來這裡', morn: '早安' }, CEZ = {}; G3.CE.forEach(c => { CEZ[c.k] = c.zh; });
  const qOf = (id, c) => id === 'dc' ? '🔓 解碼：' + c.en : id === 'q1' ? '🔊 ' + c.say + '：第一個 字母' + (c.up ? '（大寫）' : '') + ' 是？' : id === 'q2' || id === 'q3' || id === 'q10' ? '🔊 ' + c.en : id === 'q4' ? '🔊 ' + c.say + '：寫 第一個 字母（' + (c.want === c.want.toUpperCase() ? '大寫' : '小寫') + '）' :
    id === 'q5' ? (c.lisw ? '🔊 聽 單字 ' + c.say + '：寫 第一個 字母 的 ' + (c.want === c.want.toUpperCase() ? '大寫' : '小寫') : c.lis ? '🔊 聽 字母 ' + c.say + '：寫 ' + (c.want === c.want.toUpperCase() ? '大寫' : '小寫') : '🪞 ' + c.show + '：寫 另一半') : id === 'q6' ? '數一數 ' + c.n + ' 個：拼 英文' : id === 'q7' ? c.s : id === 'q8' ? (c.rev ? '↩ ' + c.b : c.a) : '📋 ' + c.lines.join(' ') + (c.k === 'na' ? '　➜ Name: ' + c.c[c.r].t + '　Age: ?' : c.k === 'an' ? '　➜ Age: ' + c.c[c.r].a + '　Name: ?' : '');
  const oOf = (id, c) => id === 'dc' ? [c.t.map(t => t[1]).join(' '), '❌ 放錯 了'] : id === 'q2' ? c.o.map(x => x.sc ? SCZ[x.sc] : x.t + ' ' + x.a + ' 歲') : id === 'q3' ? c.o.map(k => CEZ[k] || (/^w:/.test(k) ? k.slice(2) + ' 的 圖' : k)) : id === 'q4' || id === 'q5' ? [c.want, '❌ 寫錯 了'] : id === 'q6' ? [c.want, '❌ 拼錯 了'] : id === 'q9' ? (c.k ? c.o : [c.c.map(x => x.t + ' ' + x.a + ' 歲').join('、'), '❌ 放錯 了']) : c.o;   /* 沒有 四個 選項 的 玩法：[正解, 錯的 那一邊]（跟 網頁 記 的「1 ＝ 錯」對得起來） */
  G3.GAMES.forEach(g => put('g3gm_g3m-' + g.id, { name: '🏫 三年級 複習｜' + g.ic + ' ' + g.nm, qs: g.B.map(c => ({ k: 'g', kn: '🏫 三年級 複習', q: txt(qOf(g.id, c)), o: oOf(g.id, c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' })) }));
  /* 2026-10-26 第二十九次 第 1 點：🏫 課堂複習 1、2、3（g3gm_c1-q1…；只在 ⚡ 現場任務 開）*/
  G3.CSETS.forEach(x => G3.GAMES.forEach(g => put('g3gm_' + x[0] + '-' + g.id, { name: '🏫 ' + x[1].replace('三年級 ', '') + '｜' + g.ic + ' ' + g.nm, qs: G3.CB[x[0]][g.id].map(c => ({ k: 'g', kn: '🏫 三年級 複習', q: txt(qOf(g.id, c)), o: oOf(g.id, c).map(y => txt(String(y))), h: txt(c.zh || ''), ae: c.en || '' })) })));
  /* 2026-11-02 第四十次 第 5 點：✍️ 字母 書寫（g3gm_lw-q5；題庫 ＝ g3mid/_data.js LW）*/
  put('g3gm_lw-q5', { name: '✍️ 字母 書寫｜✍️ 字母 書寫', qs: G3.LWP.lw.map(c => ({ k: 'g', kn: '✍️ 字母 書寫', q: txt(qOf('q5', c)), o: oOf('q5', c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' })) });
  /* 2026-11-03 第四十一次：在家 ✍️ 字母 書寫（lwh）、🔤 聽 字母 寫（la）、🎧 聽 字首音 寫（lf）*/
  put('g3gm_lwh-q5', { name: '✍️ 字母 書寫（在家）｜✍️ 字母 書寫（在家）', qs: G3.LWP.lwh.map(c => ({ k: 'g', kn: '✍️ 字母 書寫（在家）', q: txt(qOf('q5', c)), o: oOf('q5', c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' })) });
  put('g3gm_la-q5', { name: '🔤 聽 字母 寫｜🔤 聽 字母 寫', qs: G3.LWP.la.map(c => ({ k: 'g', kn: '🔤 聽 字母 寫', q: txt(qOf('q5', c)), o: oOf('q5', c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' })) });
  /* 2026-11-14 第五十二次 第 7 點：🔠 A～Z 依序 背寫（三、四年級 的 班 都 可以 做；題目 ＝ 26 個 字母，一題 ＝ 大寫＋小寫）*/
  ['g3gm_az-q5', 'g4gm_az-q5'].forEach(k => put(k, { name: '🔠 A～Z 依序 背寫｜🔠 A～Z 依序 背寫', qs: G3.LWP.az.map(c => ({ k: 'g', kn: '🔠 A～Z 依序 背寫', q: txt('第 ' + c.n + ' 個 字母（大寫＋小寫）'), o: [txt(c.up + ' ' + c.lo), '❌ 寫錯 了'], h: txt(c.zh || ''), ae: c.up + ' ' + c.lo }))   /* 2026-11-14 第五十四次：跟 其他 寫字 題 一樣 [正解, ❌ 寫錯 了]（score/_test.js 要 2～4 個 選項）*/ }));
  put('g3gm_lf-q5', { name: '🎧 聽 字首音 寫｜🎧 聽 字首音 寫', qs: G3.LWP.lf.map(c => ({ k: 'g', kn: '🎧 聽 字首音 寫', q: txt(qOf('q5', c)), o: oOf('q5', c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' })) });
  /* 2026-10-26 第二十八次：📝 25／50 題 挑戰（g3gm_g3m-x25／x50）：題庫 ＝ 10 種 遊戲 的 挑戰 題庫 照 順序 接起來（跟 網頁 的 XALL 一樣）*/
  /* 2026-10-30 第三十四次 第 1～4 點：🏠 25 題 闖關（回家，g3gm_g3m-h25）＝ 題庫 A 的 全新 題（第幾題 ＝ 跟 25 題 挑戰 一樣 照 XORD）*/
  put('g3gm_g3m-h25', { name: '🏫 三年級 複習｜🏠 25 題 闖關', qs: G3.XORD.map(([id, j]) => { const g = G3.GAMES.filter(x => x.id === id)[0] || { ic: '🔓' }, c = G3.XB[id][j]; return { k: 'g', kn: '🏫 三年級 複習', q: txt(g.ic + ' ' + qOf(id, c)), o: oOf(id, c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' }; }) });
  /* 2026-11-26 第六十五次：🏁 三年級 期末 25 題 闖關（g3gm_g3f-f25）＝ g3mid/_fin_data.js（第幾題 照 FIN.XORDF，只 可以 接 在 後面 加）*/
  { const F = G3.FIN, ADJZ = { tall: '高', short: '矮', strong: '強壯', thin: '瘦', tired: '疲累', angry: '生氣', happy: '快樂', sad: '難過' },
      SCF = { reach: '拿不到 ➜ 高 的 來 幫忙', hungry: '肚子 餓', merry: '耶誕 快樂', maketree: '一起 做 耶誕樹', tryagain: '再 試 一次', howfine: '你 好 嗎？我 很 好', goodjob: '做得好' },
      scz = k => SCF[k] || (ADJZ[k.slice(0, -1)] ? ADJZ[k.slice(0, -1)] + ' 的 ' + (k.slice(-1) === 'B' ? '男生' : '女生') : k),
      qF = (id, c) => id === 'gs' ? '🔊 ' + c.a + '、' + c.b + '：開頭 的 音 一樣 嗎？' : id === 'q6' && c.ctx === 'pic' ? '🧱 看 圖 拼字：' + c.want : id === 'q10' && c.sl ? '🔊 聽 3 個 字母：' + c.code : qOf(id, c),
      oF = (id, c) => id === 'gs' ? c.o.map(x => x === 'same' ? '⭕ 一樣' : '❌ 不一樣') : id === 'q2' ? c.o.map(x => scz(x.sc)) : id === 'q10' && c.sl ? c.o : oOf(id, c);
    put('g3gm_g3f-f25', { name: '🏁 三年級 期末｜🏁 期末 25 題 闖關', qs: F.XORDF.map(([id, j]) => { const g = F.GM.filter(x => x.id === id)[0] || { ic: '🔓' }, c = F.XF[id][j];
      return { k: 'g', kn: '🏁 三年級 期末', q: txt(g.ic + ' ' + qF(id, c)), o: oF(id, c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' }; }) }); }
  [25, 50].forEach(N => put('g3gm_g3m-x' + N, { name: '🏫 三年級 複習｜📝 ' + N + ' 題 挑戰', qs: G3.XORD.map(([id, j]) => { const g = G3.GAMES.filter(x => x.id === id)[0] || { ic: '🔓' }, c = G3.XB[id][j]; return { k: 'g', kn: '🏫 三年級 複習', q: txt(g.ic + ' ' + qOf(id, c)), o: oOf(id, c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' }; }) }));   /* 2026-10-28：照 XORD */
  /* 2026-10-29 第三十三次 第 3 件：📝 新 25／新 50（g3gm_g3m-n25／n50）＝ 題庫 B（XB2，照 XORD2）*/
  [25, 50].forEach(N => put('g3gm_g3m-n' + N, { name: '🏫 三年級 複習｜📝 新 ' + N + ' 題 挑戰', qs: G3.XORD2.map(([id, j]) => { const g = G3.GAMES.filter(x => x.id === id)[0] || { ic: '🔓' }, c = G3.XB2[id][j]; return { k: 'g', kn: '🏫 三年級 複習', q: txt(g.ic + ' ' + qOf(id, c)), o: oOf(id, c).map(x => txt(String(x))), h: txt(c.zh || ''), ae: c.en || '' }; }) })); 
  /* 2026-11-09 第四十五次：📝 三年級 成長測驗 25 題（g3gm_g3m-g25）＝ g3mid/_gt_data.js 的 GTALL（字母 26 ➜ 開頭 的 音 52 ➜ 常用語 15，只 可以 接 在 後面 加）*/
  { const GT = require(path.join(ROOT, 'g3mid', '_gt_data.js')), GTI = { gl: '🔤 聽寫 字母', gs: '👂 開頭 的 音', gc: '🖼 聽 一句 選 圖' };
    const CEZ2 = { hello: '揮手 打招呼 的 圖', morn: '早上 的 圖', aft: '下午 的 圖', bye: '離開 揮手 的 圖', thank: '送 禮物 的 圖', goodjob: '老師 比讚 的 圖', listen: '聽 的 圖', look: '看 的 圖', quiet: '安靜 的 圖', openbook: '打開 書 的 圖', closebook: '闔上 書 的 圖', sitdown: '坐下 的 圖', standup: '起立 的 圖' };
    put('g3gm_g3m-g25', { name: '🏫 三年級 複習｜📝 成長測驗 25 題 挑戰', qs: GT.GTALL.map(c => c.up ? { k: 'g', kn: '📝 成長測驗', q: txt('🔤 🔊 聽 ' + c.up + ' ➜ 寫 大寫＋小寫'), o: [c.up + ' ' + c.lo, '❌ 寫錯 了'], h: txt(c.zh), ae: c.up + ' ' + c.lo, gid: 'gl', gn: GTI.gl }
      : c.a ? { k: 'g', kn: '📝 成長測驗', q: txt('👂 🔊 ' + c.a + '、' + c.b + '：開頭 的 音 一樣 嗎？'), o: c.o.map(x => x === 'same' ? '⭕ Same 一樣' : '❌ Different 不一樣'), h: txt(c.zh), ae: c.a + ', ' + c.b, gid: 'gs', gn: GTI.gs }
      : { k: 'g', kn: '📝 成長測驗', q: txt('🖼 🔊 ' + c.say + '：選 圖'), o: c.o.map(k => CEZ2[k] || k), h: txt(c.zh), ae: c.en, az: c.zh, gid: 'gc', gn: GTI.gc, pimg: GT.PICS[c.k] === 'img' ? '../g3mid/img/' + c.k + '.jpg' : '' }) }); }
    put('g4gm_g3m-g25', Object.assign({}, BANK['g3gm_g3m-g25'], { name: '📝 四年級 班｜📝 成長測驗 25 題 挑戰' }));   /* 2026-11-10 第四十六次：400 課後班（四年級 的 班）做 成長測驗 ＝ 同 一份 題庫 */
}   
/* 🏰 守城、🎣 釣魚（2026-10-26 第二十九次 第 3 點；在家複習 版）：題目 ＝ fun/_pool.json（fun/_build.js 做 的，第幾題 跟 網頁 一樣）*/
if (fs.existsSync(path.join(__dirname, '..', 'fun', '_pool.json'))) { const FP = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'fun', '_pool.json'), 'utf8'));
  [3, 4].forEach(g => [['fun-castle', '🏰 守城 大作戰（在家）'], ['fun-fish', '🎣 英文 釣魚 大賽（在家）']].forEach(x => put('g' + g + 'gm_' + x[0], { name: x[1], qs: (FP[g] || []).map(q => ({ k: 'g', kn: '🎮 遊戲', q: txt(q.q), o: q.o.map(y => txt(String(y))), h: '', ae: q.ae || '', ag: q.ag || [], az: q.az || '', au: q.au || '' })) }))); }
/* 💼 職業單字（English-Jobs-New，2026-10-09 E 使用者第 4 點）：三、四年級共用 ➜ g*gm_job-遊戲；題庫由 score/_jobs_bank.js 從那一頁讀出來 */
/* 2026-12-17 第一百二十四次：職業單字網站 新 的 ⚡ 圖鑑 挑戰（quiz.html，g*gm_job-qz1～5）＋🌟 代表 人物 閱讀 測驗（heroes.html，g*gm_job-h-人物）。
 * 來源 ＝ English-Jobs-New/evidence/quiz_bank.json、heroes_bank.json ➜ 抄 成 score/_jobs_bank2.json（那邊 改 題目 ＝ 重抄 一次）*/
if (fs.existsSync(path.join(__dirname, '_jobs_bank2.json'))) { const J2 = JSON.parse(fs.readFileSync(path.join(__dirname, '_jobs_bank2.json'), 'utf8')); Object.keys(J2).forEach(k => put(k, { name: J2[k].name, qs: J2[k].qs })); }
if (fs.existsSync(path.join(__dirname, '_jobs_bank.json'))) {
  const JB = JSON.parse(fs.readFileSync(path.join(__dirname, '_jobs_bank.json'), 'utf8'));
  Object.keys(JB).forEach(id => put('g*gm_job-' + id, { name: '💼 職業單字｜' + JB[id].name, qs: JB[id].qs }));
  /* 2026-10-17 第八次（使用者：職業單字網站 全部連到成績系統 ➜ 字卡也要算）：story.html 36 張單字卡，6 張一站（English-Jobs-New/_score_cards.js）；老師〔📌〕〔📅〕派得到 */
  for (let k = 1; k <= 6; k++) put('g*l_job-s' + k, { name: '💼 職業單字｜📇 字卡 第 ' + k + ' 站（第 ' + (k * 6 - 5) + '～' + k * 6 + ' 張）', qs: [], nq: 1 });   /* nq ＝ 沒有題目（聽完字卡） */
}
/* ❌ 錯題分析（2026-10-15 D 第 9 件，第三批 四-3 (2)(3)、四-4）：每一題先算好
 *   ae ＝ 正確答案的英文（唸、放大變亮的那一句）：sp ＞ 認讀題畫面上的英文 ＞ 英文的正解 ＞ 題目裡的英文（正解是中文的時候）
 *   ag ＝ 那一句每一個英文字正下方的中文（sentences/_gloss.js 從那一個網站自己的資料收集，跟學生答錯頁同一份）、az ＝ 整句中文
 *   au ＝ 那一句的語音檔（那一個網站 audio/ 預先錄好的美式語音）；al ＝ 聽力題聽的那一句的語音檔（〔🔊 再聽一次〕）；ao ＝ 認讀題四個選項的語音檔
 *   沒有語音檔的（💼 職業單字在別的網站）用瀏覽器的英文語音 */
const { execFileSync } = require('child_process');
const GLS = {}, AUDS = {};
function glossOf(dir) { if (!GLS[dir]) GLS[dir] = JSON.parse(execFileSync(process.execPath, ['-e', "process.stdout.write(JSON.stringify(require('./sentences/_gloss.js').collect()))"],
  { cwd: ROOT, env: Object.assign({}, process.env, { SITE_DIR: path.join(ROOT, dir) }), maxBuffer: 1 << 26 }).toString()); return GLS[dir]; }
function audOf(dir) { if (!AUDS[dir]) { const f = path.join(ROOT, dir, 'audio', 'aud.js'); AUDS[dir] = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8').replace(/^[\s\S]*?window\.\w*AUD=/, '').replace(/;\s*$/, '')) : {}; } return AUDS[dir]; }
const gKey = t => String(t).replace(/<[^>]+>/g, '').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/\s+([?.!,])/g, '$1').replace(/\s+'/g, "'").trim().toLowerCase();
const akey = t => String(t).replace(/[’]/g, "'").replace(/[=＝≠➜→⇒…＿_　]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
/* Review 1 的單字（review1/_data.js）：兩、三個字的（potato chips、ice cream）算一格，下面寫整個的中文；
   play ＋ 球類 ＝ 玩（2026-10-11 B 組決定）。其他 Review 1 逐字中文等 B3（這次不碰） */
const R1W = {}; try { require(path.join(ROOT, 'review1', '_data.js')).WORDS.forEach(w => { R1W[gKey(w.en)] = w.zh; }); } catch (e) {}
const BALL = /^(basketball|badminton|soccer|baseball|dodgeball)$/i;
function gUnits(s, GL) { let r = [], re = /[A-Za-zÀ-ÿ]+n[’']t\b|[A-Za-zÀ-ÿ]+|[’'][A-Za-z]+|[?.!,]/g, m;
  while ((m = re.exec(s))) r.push(m[0]);
  for (let i = 0; i < r.length; i++) for (let n = 5; n >= 2; n--) { const ph = r.slice(i, i + n); if (ph.length === n && R1W[gKey(ph.join(' '))]) { r.splice(i, n, ph.join(' ')); break; } }
  for (let i = 0; i + 1 < r.length; i++) { const two = gKey(r[i] + ' ' + r[i + 1]); if (/[a-z]/.test(r[i + 1]) && GL[two] && /^(how old|years old|year old)$/.test(two)) r.splice(i, 2, r[i] + ' ' + r[i + 1]); }
  return r; }
function gZh(t, GL, nx) { const k = gKey(t); if (GL[k] != null && GL[k] !== '') return GL[k]; if (R1W[k]) return R1W[k]; if (k === 'play' && BALL.test(nx || '')) return '玩'; if (GL[k] != null) return GL[k]; if (/^[a-z]+n't$/.test(k) && GL[k.replace(/n't$/, '')]) return GL[k.replace(/n't$/, '')] + ' 不'; return ''; }
const isEn = a => /[A-Za-z]/.test(a) && !/[㐀-鿿]/.test(a);
/* 2026-12-27：整句中文（老師看板、⚡ 現場任務、⚔️ 左右對戰都用這一份）。以前字典裡沒有的句子，拿「題目裡的中文字」來用 ➜ 寫成「你聽到哪一句」「他是誰他是我的哥哥」「🙋 句尾是 .」「§i:play baseball§我喜歡…」
 *   ① 字典；名字、數字、職業換一個也查得到（跟學生答錯頁同一支 mTr，_miss_rt.js）② 題目「…」裡面、🔓 後面那一句中文（標點留著）③ 正確選項的中文 ④ 別的題組同一句的中文（fixZ）*/
const MTR = {}; { const s = fs.readFileSync(path.join(ROOT, 'sentences', '_miss_rt.js'), 'utf8'), a = s.indexOf('function gKey('), b = s.indexOf('/* 念到哪一個字'); MTR.src = s.slice(a, b); }
const trOf = (dir, e) => { if (!MTR[dir]) { const G = glossOf(dir); MTR[dir] = new Function('GL', 'TR', MTR.src + ';return mTr')(G.GL, G.TR); } return trimZ(MTR[dir](e) || ''); };   /* trimZ：Review 1 填空題的中文前面有圖示 */
const HZ = /[\u3400-\u9fff]/, isSen = e => /[.?!]$/.test(e) && / /.test(e.trim());
const trimZ = z => String(z || '').replace(/§[^§]*§/g, '').replace(/^[^\u3400-\u9fffA-Za-z0-9「（(＿_]+/, '').trim();
const okZ = (z, e) => HZ.test(z) && !/§|句尾是|聽到哪|哪一個|號碼|的 ?圖$|錯 ?了|➜|＝/.test(z) && (!isSen(e) || /[。？！]$/.test(z.trim()) && (!/\?$/.test(e) || /？/.test(z)));
function zOfQ(q, e) { const Q = txt(q.q), m = Q.match(/「([^」]*[\u3400-\u9fff][^」]*)」/); let z = m && !isEn(m[1]) ? m[1] : /^🔓/.test(Q) ? trimZ(Q) : ''; if (/_{2,}|＿{2,}/.test(e) && z) return z; return okZ(z, e) ? z : ''; }
function fixZ(BK, extra, more) {   /* 還是沒有的：找別的題組同一句（同年級先）；一句一句找也可以 */
  const D = {}, k0 = e => String(e).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(), put = (g, e, z) => { e = String(e || ''); if (!isSen(e) || !okZ(String(z || ''), e)) return; [g, 0].forEach(x => { const o = D[x + '|' + k0(e)] = D[x + '|' + k0(e)] || {}; o[z] = (o[z] || 0) + 1; }); };
  const best = o => Object.keys(o).sort((a, b) => o[b] - o[a])[0], get = (g, e) => { const o = D[g + '|' + k0(e)] || D['0|' + k0(e)]; return o ? best(o) : ''; };
  [BK, extra || {}].forEach(B => Object.keys(B).forEach(k => k !== 'g3gm_vs-sayb' && (B[k].qs || []).forEach(q => put(+k.charAt(1) || 0, q.ae, q.az))));   /* 三年級口說（2026-12-31）不參加，別的題目的中文才不會跟著變 */
  const miss = []; Object.keys(BK).forEach(k => { const g = +k.charAt(1) || 0; (BK[k].qs || []).forEach((q, i) => { const e = String(q.ae || ''); if (!isSen(e) || okZ(String(q.az || ''), e) || /_{2,}/.test(e) && HZ.test(q.az || '')) return;
    let z = get(g, e); if (!z) { const S = e.match(/[^.?!]+[.?!]+/g) || [], Z = S.map(s => get(g, s.trim())); if (S.length > 1 && Z.every(Boolean)) z = Z.join(''); }
    if (!z && more) z = more(e);
    if (z) q.az = z; else miss.push([k, i, e, q.az || '']); }); }); return miss; }
function ansEn(q) {
  if (typeof q.sp === 'string') return isEn(q.sp) || !q.sp ? q.sp : ((q.sp.match(/[A-Za-z][A-Za-z’' ,]*[A-Za-z.?!]/g) || []).sort((x, y) => y.length - x.length)[0] || '');
  if (q.k === 'read') return q.show;
  const a = txt(q.o[0]); if (isEn(a)) return a.replace(/^[^A-Za-z’']+/, '');
  const Q = txt(q.q), m = Q.match(/[「“"]([^」”"]*[A-Za-z][^」”"]*)[」”"]/); if (m && isEn(m[1])) return m[1];
  const L = (Q.match(/[A-Za-z][A-Za-z’' ,]*[A-Za-z.?!]/g) || []).filter(x => /[A-Za-z]{2,}/.test(x)).sort((x, y) => y.length - x.length);
  return L[0] || '';
}
const SITEOF = k => /^g3/.test(k) ? 'G3 - L1 + L2' : /^g4/.test(k) ? 'sentences' : /^g\*r1_/.test(k) ? 'review1' : 'sentences';
/* 一題 ➜ 加上 ae（正確答案的英文）、ag（逐字中文）、az（整句翻譯）、au（語音檔）、al（聽力題）；⚡ 現場任務（live/_build.js）也用這一個 */
function enrich(dir, q) {
  const G = glossOf(dir), A = audOf(dir), au = t => { const x = t && A[akey(t)]; return x ? '../' + dir + '/audio/' + x[0] : ''; };
    const e = ansEn(q); if (e) { q.ae = e; q.ag = gUnits(e, G.GL).map((t, i, a) => [t, /^[?.!,]$/.test(t) ? '' : gZh(t, G.GL, a[i + 1])]);
      const qz = txt(q.q).replace(/〔[^〕]*〕/g, '').replace(/[^\u3400-\u9fff]/g, '');   /* 題目只有中文（例「🩺 醫生」）＝ 那個字的中文 */
      const o0 = trimZ(txt(q.o[0])), zq = trimZ(q.az), sen = isSen(e),
        z0 = okZ(zq, e) && (sen || /^[A-Za-z’' ]{3,}$/.test(e) && !/^(True|False)$/i.test(e) && !/[。？！，]/.test(zq)) ? zq : '';   /* 題庫自己有寫中文（突擊測驗、成長測驗）➜ 用它 */
      const one = !sen && q.ag.length === 1 && q.ag[0][1] || '';   /* 一個字 ➜ 那個字的中文（以前拿題目裡的字：Who ＝「問人要用哪一個字」）*/
      q.az = trOf(dir, e) || z0 || (sen || /_{2,}/.test(e) ? zOfQ(q, e) : '') || (isEn(txt(q.o[0])) ? (!sen && !/[A-Za-z]/.test(txt(q.q)) && qz ? (okZ(qz, e) && !/英文|用哪/.test(qz) ? qz : one || zOfQ(q, e) || qz) : '') : sen && !okZ(o0, e) ? '' : o0);
      /* 一個字、一個詞（沒有句點、問號）：每一個字都查不到中文 ＝ 整個詞一格，下面寫整個的中文 */
      if (q.az && !/[.?!]/.test(e) && q.ag.every(x => !x[1])) q.ag = [[e, q.az]];
      q.au = au(e); }
    const L = q.say || (q.k === 'read' ? q.show : ''); if (q.say) q.al = au(q.say);
    if (q.k === 'read') q.ao = q.o.map(au);
  return q;
}
Object.keys(BANK).forEach(k => { if (/_fun-/.test(k)) return;   /* 🏰 守城、🎣 釣魚：題庫 本來 就 有 正確 英文、逐字 中文、語音（fun/_pool.json），不要 再 用 一個 網站 的 字典 蓋掉 */
  const dir = SITEOF(k); BANK[k].qs.forEach(q => enrich(dir, q)); });
/* 🏫 三年級 複習（第二十七次）：錯題 分析 的 英文、逐字 中文、整句、語音 ＝ g3mid 自己 的（跟 學生 答錯頁 同一份） */
{ const G3 = require(path.join(ROOT, 'g3mid', '_data.js')), A3 = audOf('g3mid'), W3 = (() => { const f = path.join(ROOT, 'g3mid', 'audio', 'w', 'aud.js'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8').replace(/^[\s\S]*?window\.\w*=/, '').replace(/;\s*$/, '')) : {}; })();
  const tk = e => { const r = [], re = /([A-Za-z][A-Za-z\-]*)(’|')(s|m|re)\b|[A-Za-z][A-Za-z\-’']*|\d+|[.,?!]/g; let m; while ((m = re.exec(e))) { if (m[2]) r.push(m[1], "'" + m[3]); else r.push(m[0]); } return r; };
  const zh = w => { const k = w.replace(/’/g, "'").toLowerCase(); return G3.GL[k] !== undefined ? G3.GL[k] : /^[.,?!]$/.test(w) ? '' : /^[A-Z][a-z]+$/.test(w) ? '（名字）' : ''; };
  const XC = G3.XORD.map(([id, j]) => G3.XB[id][j]), XC2 = G3.XORD2.map(([id, j]) => G3.XB2[id][j]), XCF = G3.FIN.XORDF.map(([id, j]) => G3.FIN.XF[id][j]);   /* 第六十五次：＋期末 */   /* 2026-10-28：挑戰 題庫 照 XORD（舊 80 題 順序 不變，新 的 接 在 後面）*/
  G3.GAMES.map(g => ['g3m-' + g.id, g.B]).concat([['g3m-x25', XC], ['g3m-x50', XC], ['g3m-h25', XC], ['g3m-n25', XC2], ['g3m-n50', XC2], ['g3f-f25', XCF]]).concat([].concat(...G3.CSETS.map(x => G3.GAMES.map(g => [x[0] + '-' + g.id, G3.CB[x[0]][g.id]])))).forEach(([id, B]) => (BANK['g3gm_' + id] || { qs: [] }).qs.forEach((q, i) => { const c = B[i], e = String(c.en || ''); if (!e) return;
    q.ae = e; q.ag = c.dc ? c.t.map(t => [t[0].replace(/'/g, '’'), t[1]]) : tk(e).map(t => [t.replace(/'/g, '’'), zh(t)]); q.az = c.zh || ''; const say = typeof c.say === 'string' ? c.say : e, k3 = A3[akey(say)] ? akey(say) : A3['m:' + akey(say)] ? 'm:' + akey(say) : '', f = k3 ? A3[k3] : W3[akey(say)];
    q.au = f ? '../g3mid/audio/' + (k3 ? '' : 'w/') + f[0] : ''; })); }
/* 2026-11-04 第四十四次 第 1 點：老師看板〔🏫 課堂複習〕期中 挑戰 的 錯題 分析
   ① 每一題 記 是 哪一關（gid、gn ＝「🔓 句子 解碼 任務」，圖示 旁邊 寫 名字）
   ② 🔓 拖曳 題：每一格 的 英文 字＋中文＋單字 語音檔（dt ＝ [[英文, 中文, 語音]]；’s ＝ 跟 前一個 字 一起：He’s）➜「最多 人 放錯 的 英文 字」前 5 名 會 唸 */
{ const rd = f => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8').replace(/^[\s\S]*?window\.\w*=/, '').replace(/;\s*$/, '')) : {};
  const W3 = rd(path.join(ROOT, 'g3mid', 'audio', 'w', 'aud.js')), A3 = rd(path.join(ROOT, 'g3mid', 'audio', 'aud.js')), S4 = rd(path.join(ROOT, 'midterm', 'audio', 's', 'aud.js'));
  const wau = (g, w) => { const k = akey(w); if (g === 3) { const f = W3[k] || A3[k]; return f ? '../g3mid/audio/' + (W3[k] ? 'w/' : '') + f[0] : ''; } const f = S4[k]; return f ? '../midterm/audio/s/' + f[0] : ''; };
  const wOf = (t, i) => { let w = t[i][0].replace(/[.?!,]+$/, ''); if (/^['’]/.test(w) && i > 0) w = t[i - 1][0].replace(/[.?!,]+$/, '') + w; return w.replace(/'/g, '’'); };
  { const G3x = require(path.join(ROOT, 'g3mid', '_data.js')), MTx = require(path.join(ROOT, 'midterm', '_data.js'));
  [[3, G3x, 'g3gm_g3m-'], [4, MTx, 'g4gm_mt-'],   /* 第六十五次：＋🏁 期末（g3gm_g3f-f25、g4gm_g4f-f25）*/
   [3, Object.assign({}, G3x, { GAMES: G3x.FIN.GM, NGAME: [], SETS: [['f25', G3x.FIN.XORDF, G3x.FIN.XF]] }), 'g3gm_g3f-'],
   [4, Object.assign({}, MTx, { GAMES: MTx.FIN4.GMF, NGAME: [], SETS: [['f25', MTx.FIN4.XORDF, MTx.FIN4.XBF]], PICF: MTx.FIN4 }), 'g4gm_g4f-']].forEach(([g, D, pre]) => {
    const GN = {}; D.GAMES.concat(D.NGAME || []).forEach(x => { GN[x.id] = x.ic + ' ' + x.nm; }); GN.dc = '🔓 句子 解碼 任務';
    (D.SETS || [['x25', D.XORD, D.XB], ['x50', D.XORD, D.XB], ['h25', D.XORD, D.XB], ['n25', D.XORD2, D.XB2], ['n50', D.XORD2, D.XB2]]).forEach(([s, ORD, XB]) => { const B = BANK[pre + s]; if (!B) return;
      B.qs.forEach((q, i) => { const o = ORD[i]; if (!o) return; const c = XB[o[0]][o[1]]; q.gid = o[0]; q.gn = GN[o[0]] || o[0];
        /* ③ 正確 答案 的 圖（照片 ＝ pimg、圖示 ＝ pe）＋四年級 逐字 中文 用 midterm 自己 的 字典（Show ＝ 給…看、homework ＝ 作業：以前 用 句型 網站 的 字典 查不到 ＝ 空白）*/
        if (c) { const o0 = String((c.o || [])[0] || ''), site = g === 3 ? 'g3mid' : 'midterm';
          if (fs.existsSync(path.join(ROOT, site, 'img', o0 + '.jpg'))) q.pimg = '../' + site + '/img/' + o0 + '.jpg';
          else if (g === 4 && /^\w+\|\w+$|^\w+$/.test(o0) && D.WHO[o0.split('|')[0]] && !c.dc) q.pe = D.WHO[o0.split('|')[0]][0] + (o0.split('|')[1] && D.JOB[o0.split('|')[1]] ? D.JOB[o0.split('|')[1]][0] : '');
          else if (g === 4 && D.PICF && /^h:\w+$/.test(o0)) q.pe = D.PICF.HAL[o0.slice(2)][0];
          else if (g === 4 && D.PICF && /^\w+[@#]\w+$/.test(o0)) { const m = /^(\w+)([@#])(\w+)$/.exec(o0); q.pe = D.WHO[m[1]][0] + (m[2] === '@' ? D.PICF.ROOM[m[3]][0] : D.PICF.PET[m[3]][0]); }
          else if (c.ic) q.pe = c.ic;
          if (g === 4 && !c.dc && D.GL && (c.fe || c.ae)) { const e = String(c.fe || c.ae), r = [], re = /([A-Za-z][A-Za-z\-]*)(’|')(s|m|re|t)\b|[A-Za-z][A-Za-z\-’']*|\d+/g; let m;
            while ((m = re.exec(e))) { if (m[2] && m[3] !== 't') r.push(m[1], "'" + m[3]); else r.push(m[0]); }
            /* 2026-12-03 第七十一次 第 1 點：🏁 期末（g4gm_g4f-）in ＝ 在、a ＝ 一隻…、問句 Do ＝ 嗎（midterm/_fin_zh.js）；期中 不 改 */
            const FZ = require(path.join(ROOT, 'midterm', '_fin_zh.js')), fg = pre === 'g4gm_g4f-' ? FZ.gxFin(e) : null;
            q.ae = e; q.az = c.fz || q.az; q.ag = r.map((w, j) => { const k = w.replace(/’/g, "'").toLowerCase(), fz = fg ? FZ.pz(r, j, fg) : undefined, gx = fz !== undefined ? fz : (c.gx || {})[k], lt = k === "'s" && j > 0 && r[j - 1].toLowerCase() === 'let';
              return [w.replace(/'/g, '’'), lt ? '我們' : k === 'let' ? '讓' : gx || (D.GL[k] !== undefined ? D.GL[k] : /^[A-Z][a-z]+$/.test(w) ? '（名字）' : '')]; }); } }
        /* 2026-12-03 第七十一次 第 1 點：🏁 四年級 期末 的 🔓 解碼 題 ＝ 解碼 自己 的 逐字 中文（Do ＝ 嗎、in ＝ 在、a ＝ 一隻；以前 用 句型 網站 的 字典 ＝ Do 做、a 一位、in 空白）*/
        if (pre === 'g4gm_g4f-' && c && c.dc && c.t) { q.ae = String(c.en || q.ae || ''); q.ag = c.t.map(t => [t[0].replace(/'/g, '’'), t[1]]); if (c.zh || c.z) q.az = c.zh || c.z; }
        if (c && c.dc && c.t) q.dt = c.t.map((t, j) => { const w = wOf(c.t, j); return [w, t[1], /[A-Za-z]/.test(w) ? wau(g, w) : '']; }); }); }); }); } }
/* 🔤 自然發音 遊戲（2026-11-12 第四十八次：老師「CVC 遊戲 要 記 成績、進 老師看板」）：g年級gm_ph-遊戲；三、四年級 都 可以 玩（年級 看 登入 的 5 碼）
 *   第幾題 ＝ phonics/games.html 的 ITEMS（_words.js 的 真的 字 ＋ _pseudo.json 的 🔮 魔法 咒語），課本 遊戲 ＝ _book.js 的 字（照 課本 順序）；聲音 ＝ phonics/au/ */
(() => { const PH = require('../phonics/_ph.js'), W = require('../phonics/_words.js'), PSE = require('../phonics/_pseudo.json'), BK = require('../phonics/_book.js');
  const VO = { a: PH.VLIST[0], e: PH.VLIST[1], i: PH.VLIST[2], o: PH.VLIST[3], u: PH.VLIST[4] }, ZH = {}; W.forEach(x => ZH[x[0]] = x[1]);
  const cOf = w => { const m = /^(qu|[a-z])([aeiou])(ck|[a-z])$/.exec(w); return PH.code(m[1], VO[m[2]], m[3]); };
  const ITEMS = W.map(x => x[0]).concat(PSE.map(x => x[0])), BWL = []; BK.topics.forEach(t => t.ls.forEach(l => l.w.forEach(w => BWL.push(w))));
  const one = (w, lsn) => { const z = ZH[w] || '🔮 魔法 咒語（不是 真的 字）', au = '../phonics/au/' + cOf(w) + '.mp3';
    const vv = 'aeiou', alt = w.replace(/[aeiou]/, v => vv[(vv.indexOf(v) + 1) % 5]);   /* 選項 第 2 個 ＝「答錯」（網頁 記 1 ＝ 錯、-1 ＝ 時間 到），寫 一個 只 差 母音 的 字 當 例子 */
    return { k: 'g', kn: '🔤 自然發音', q: (lsn ? '🔊 ' : '👀 ') + w, o: [w, alt + '（答錯）'], h: z, ae: w, ag: [[w, ZH[w] || '']], az: ZH[w] || '', au, al: au, say: lsn ? w : undefined }; };
  const bone = (w, lsn) => { const x = BK.W[w], au = '../phonics/au/bk_' + w.replace(/ /g, '_') + '.mp3'; return { k: 'g', kn: '📗 課本 單字', q: (lsn ? '🔊 ' : '👀 ') + w, o: [w, '（答錯）'], h: x.tip, ae: w, ag: [[w, x.zh]], az: x.zh, au, al: au, say: lsn ? w : undefined }; };
  const NM = { slot: '🎰 CVC 拉霸機', ufo: '🛸 聽音 打 飛碟', vault: '🔐 聽音 拼字 保險箱', zhu: '🀄 看字 選 音標', bal: '🎈 字首音 氣球', vow: '⚔️ 母音 對決', end: '🎯 尾音 狙擊', lad: '🪜 換 字母 爬 階梯', pic: '🖼️ 看字 找圖', train: '🚂 聲音 火車（拼字）', ls: '🐣 小學堂 小 測驗', bk: '📗 課本 單字 拼塊', bkp: '📘 課本 單字 找圖', bksp: '🧩 音標 密碼 拼字', c25: '🏁 CVC 單字 25 題 闖關', yn: '⭕ 開頭 是 它 嗎？', twin: '👯 聲音 雙胞胎', line: '⚔️ 連線 大 對決' };
  const READ = { zhu: 1, pic: 1, bkp: 1 };
  [3, 4].forEach(g => Object.keys(NM).forEach(k => put('g' + g + 'gm_ph-' + k, { name: '🔤 自然發音｜' + NM[k], qs: k === 'c25' ? ITEMS.map(w => one(w, true)).concat(BWL.map(w => bone(w, true))) : /^bk/.test(k) ? BWL.map(w => bone(w, !READ[k])) : ITEMS.map(w => one(w, !READ[k])) })));
  /* 2026-11-16 第五十六次：🗺️ 拼音 地圖 的 10 種 遊戲＋📝 拼音 25 題 闖關（phonics/map.html#play）：第幾題 ＝ phonics/_qwords.json 的 位置；
     🏭 音節 工廠 ＝ _qwords.json 長度 ＋ 兩 音節 字 的 位置（跟 phonics/_map_games.js 的 SYLW 同 順序）*/
  const QW = require('../phonics/_qwords.json'), SYLW = ['bathroom', 'bedroom', 'rabbit', 'happy', 'kitchen', 'angry', 'turtle', 'dining', 'living', 'baby'];
  const SYZ = { bathroom: '浴室', bedroom: '臥室', rabbit: '兔子', happy: '快樂的', kitchen: '廚房', angry: '生氣的', turtle: '烏龜', dining: '用餐', living: '生活', baby: '嬰兒' };
  const qone = x => { const au = '../phonics/au/' + x.c + '.mp3'; return { k: 'g', kn: '🗺️ 拼音 地圖', q: '🔊 ' + x.w, o: [x.w, '（答錯）'], h: x.pat.replace(/C/g, '子 ').replace(/V/g, '母 ').trim() + '：' + x.n + ' 個 聲音', ae: x.w, ag: [[x.w, '']], az: '', au, al: au, say: x.w }; };
  const sone = w => { const au = '../phonics/au/' + (w === 'baby' ? 'w_c55_baby' : 'bk_' + w) + '.mp3'; return { k: 'g', kn: '🗺️ 拼音 地圖', q: '🔊 ' + w, o: [w, '（答錯）'], h: '兩 個 音節', ae: w, ag: [[w, SYZ[w]]], az: SYZ[w], au, al: au, say: w }; };
  const QI = QW.map(qone).concat(SYLW.map(sone));
  const QNM = { mvow: '🧪 母音 煉金坊', mon: '⚔️ 聲音 結界', mco: '🧲 磁浮 打磚塊', mpat: '🧱 子母 方塊 塔', mcnt: '🥁 聲音 戰鼓', mspl: '📜 咒語 卷軸', mcoin: '🎱 金幣 彈珠台', mking: '👑 拼音 王國', mbub: '🫧 泡泡 救援', msyl: '🏭 音節 工廠', q25: '📝 拼音 25 題 闖關',
    /* 2026-11-18 第六十次：⏱️ 你 來 拼 限時 遊戲、🔴🔵 子母 結構 遊戲（第幾題 ＝ _qwords.json 位置）；第五十九次 的 ⚔️ 階段 試煉、25 題 闖關 名字 也 補 上 */
    srA: '⚡ 音素 解碼 競速', srB: '🧱 聲音 積木 衝刺', cvB: '🔦 子母 結構 掃描', cvA: '📡 子母 聲波 雷達',
    stm0: '⚔️ 拼音 地圖 第 1 關：聲音 和 字母', stm1: '⚔️ 拼音 地圖 第 2 關：CVC 短 母音', stm2: '⚔️ 拼音 地圖 第 3 關：子音 群', stm3: '⚔️ 拼音 地圖 第 4 關：兩個 字母 一個 聲音', stm4: '⚔️ 拼音 地圖 第 5 關：唸 名字 的 母音', stm5: '⚔️ 拼音 地圖 第 6 關：音節', stm6: '⚔️ 拼音 地圖 第 7 關：一 字母 多 聲音', stm25: '📝 拼音 地圖 25 題 闖關',
    stb0: '⚔️ 課本 單字 第 1 關', stb1: '⚔️ 課本 單字 第 2 關', stb2: '⚔️ 課本 單字 第 3 關', stb3: '⚔️ 課本 單字 第 4 關', stb4: '⚔️ 課本 單字 第 5 關', stb25: '📝 課本 單字 25 題 闖關' };
  [3, 4].forEach(g => Object.keys(QNM).forEach(k => put('g' + g + 'gm_ph-' + k, { name: '🔤 自然發音｜' + QNM[k], qs: QI })));
  /* 2026-11-19 第六十二次：🔤 44 音 字卡 13 個 主題 遊戲（phonics/map.html#snd、sounds.html）：第幾題 ＝ phonics/_snd.js 的 ALL（20 母音＋24 子音，只 可以 接 在 後面）*/
  const SN = require('../phonics/_snd.js'), SQ = SN.ALL.map(x => { const au = '../phonics/au/' + x.ex[1] + '.mp3'; return { k: 'g', kn: '🔤 44 音', q: '🔊 ' + x.sp.join('、'), o: [x.sp.join('、'), '（答錯）'], h: x.cue, ae: x.ex[2], ag: [[x.ex[2], '']], az: '', au, al: '../phonics/au/' + x.au + '.mp3', say: x.ex[2] }; });
  /* 2026-12-09 第九十二次：🔤 字母 的 聲音 A～Z（9 個 遊戲 ✕ 基礎／進階）：第幾題 ＝ 音素 phonics/_abc.js 的 A 位置、字首音／異同 ＝ W 位置（只 可以 接 在 後面）*/
  const AB = require('../phonics/_abc.js'), AZN = { p1: '⚔️ 光刃 斬擊', i1: '🧭 星門 羅盤', s1: '🪐 雙星 合體', p2: '🧊 熔冰 寶庫', i2: '🌈 光橋 繪師', s2: '🚂 魔法 列車 轉轍器', p3: '⛏️ 水晶 礦脈', i3: '🎳 星光 保齡球', s3: '🎡 命運 轉輪' },
    AZT = { p: '音素 聽辨', i: '字首音 聽辨', s: '字首音 一樣 嗎' }, AZR = ['Aa～Ll', 'Mm～Zz', 'Aa～Zz'],
    AQA = AB.A.map(x => ({ k: 'g', kn: '🔤 字母 的 聲音', q: '🔊 ' + x.L.toUpperCase() + x.L, o: [x.L.toUpperCase() + x.L, '（答錯）'], ae: x.L, ag: [[x.L, '']], az: '', au: '../phonics/au/' + x.au + '.mp3', al: '../phonics/au/' + x.au + '.mp3', say: x.L.toUpperCase() + x.L })),   /* 第九十三次 老師 5：錯題 分析 附 題目 的 聲音（al／say ＝ 聽力 題〔🔊 再聽一次〕）*/
    AQW = AB.W.map(w => ({ k: 'g', kn: '🔤 字首音', q: '🔊 ' + w.w + '（' + w.zh + '）', o: [w.L.toUpperCase() + w.L, '（答錯）'], ae: w.w, ag: [[w.w, w.zh]], az: w.zh, au: '../phonics/au/' + w.au + '.mp3', al: '../phonics/au/' + w.au + '.mp3', say: w.w }));
  [3, 4].forEach(g => Object.keys(AZN).forEach(id => ['b', 'a'].forEach(l => put('g' + g + 'gm_ph-az' + id + l, { name: '🔤 自然發音｜字母 的 聲音 ' + AZR[+id[1] - 1] + ' ' + AZT[id[0]] + ' ' + (l === 'b' ? '基礎' : '進階') + '｜' + AZN[id], qs: id[0] === 'p' ? AQA : AQW }))));
  /* 練習 路線（2026-12-27 重排 ＝ 12 關：v1 w2 w3 wr1 w4 w5 wr2 w6 wa 3 4 5）＋換掉 的 舊 關（只 看 舊 成績：sc0～sc2、12/27 以前 的 v2 vr1 v3 v4 vr2 va）*/
  const SGN = { card: '🃏 聽音 卡牌 對決', bow: '🏹 星弓 神射手', run: '🏃 極速 跑酷 傳送門', beat: '🥁 雷霆 節奏', orb: '🔮 共鳴 水晶', orbit: '🛰️ 軌道 狙擊', fly: '🎯 聽音 射擊', drop: '🧺 拼法 接接樂', jump: '🌋 熔岩 跳躍 總決戰' };
  [3, 4].forEach(g => SN.GS.forEach((t, i) => ['b', 'a'].forEach(l => put('g' + g + 'gm_ph-sc' + t.id + l, { name: '🔤 自然發音｜44 音 第 ' + (i + 1) + ' 關 ' + (l === 'b' ? '基礎' : '進階') + '｜' + SGN[t.g] + '：' + t.n, qs: SQ }))));
  [3, 4].forEach(g => SN.GSOLD.forEach(t => ['b', 'a'].forEach(l => put('g' + g + 'gm_ph-sc' + t.id + l, { name: '🔤 自然發音｜' + (SGN[t.g] || '🃏 聽音 卡牌') + ' ' + (l === 'b' ? '基礎' : '進階') + '：' + t.n, qs: SQ }))));
  [3, 4].forEach(g => SN.TH.forEach((t, i) => put('g' + g + 'gm_ph-sd' + (t.id == null ? i : t.id), { name: '🔤 自然發音｜44 音 ' + (i + 1) + '：' + t.n + '｜' + SN.GN[t.g][1], qs: SQ })));
  /* 2026-12-28 第一百五十次（老師訊息 113、115、116）：🏁 母音 25 題 次第闖關：vw1～vw5（第幾題 ＝ phonics/_vow8_bank.js 的 id，只可以接在後面；記得到學生選了哪一個）、vu1～vu5 ✕ 基礎／進階（第幾題 ＝ 上面的 SQ）；vw ＝ 12/27 的舊母音 25 題（phonics/_vow_bank.js）*/
  const ZYV = { eh: 'ㄝ', ai: 'ㄝ一', ae: 'ㄝㄚ', ou: 'ㄝㄠ', ih: '一ㄜ', ee: '一', yu: '一ㄨ', uu: 'ㄨ', oo: 'ㄨㄜ', uh: 'ㄜ', oa: 'ㄜㄨ', er: 'ㄜㄦ', aa: 'ㄚ', ar: 'ㄚㄦ', ii: 'ㄞ', oy: 'ㄛ一', or: 'ㄛㄦ', ear: '一ㄦ', air: 'ㄝㄦ', ao: 'ㄛ' };
  const zyT = s => String(s || '').replace(/\{(\w+)\}/g, (m, k) => '「' + (ZYV[k] || k) + '」'), spW = s => String(s || '').split(/[.|]/).map(x => x.replace(/=.*$/, '').replace(/[!~]/g, '')).join('');
  const vowQ = q => { const w = spW(q.sp), T = x => q.ot === 'T' ? ZYV[x] || x : x, s = /^s_(\w+)$/.exec(q.au || ''), pre = q.au ? '🔊 ' + (s ? '「' + (ZYV[s[1]] || s[1]) + '」' : w) + '　' : q.tile ? '「' + (ZYV[q.tile] || q.tile) + '」　' : '', A = a => a ? '../phonics/au/' + a + '.mp3' : '';
    const r = { k: 'g', kn: '🔴 母音 25 題', q: pre + zyT(q.q), o: q.o.map(T), h: zyT(q.why), ae: w, ag: [[w, q.zh || '']], az: q.zh || '', au: A(q.say), say: w }; if (q.au) r.al = A(q.au); return r; };
  const V8N = ['', '① 家族 1～3＋複習', '② 家族 4～6＋複習', '③ 大複習 1～6', '④ 家族 7～8＋複習', '⑤ 總複習 1～8'], V8U = ['', '① 第 1～4 關', '② 第 5～7 關', '③ 大複習 1～7', '④ 第 8 關＋複習', '⑤ 總複習 1～8'];
  const V8Q = require('../phonics/_vow8_bank.js').all.map(vowQ), V0Q = require('../phonics/_vow_bank.js').all.map(vowQ);
  [3, 4].forEach(g => { put('g' + g + 'gm_ph-vw', { name: '🔤 自然發音｜⭐ 母音 25 題（12/27）', qs: V0Q });
    for (let i = 1; i <= 5; i++) { put('g' + g + 'gm_ph-vw' + i, { name: '🔤 自然發音｜🏁 母音 25 題 ' + V8N[i], qs: V8Q }); ['b', 'a'].forEach(l => put('g' + g + 'gm_ph-vu' + i + l, { name: '🔤 自然發音｜🏁 44 音 25 題 ' + V8U[i] + ' ' + (l === 'b' ? '基礎' : '進階'), qs: SQ })); } });
  /* 2026-12-24 第一百四十六次：🤖 從 CVC 到 課本單字（phonics/go.html，代號 gl1 gl2 gw3 gw4）：第幾題 ＝ phonics/_go_ord.json 的 位置（只 可以 接 在 後面）*/
  const GOQ = require('../phonics/_go_ord.json').map(x => { const au = '../phonics/au/' + x[2] + '.mp3'; return { k: 'g', kn: '🎮 拼字遊戲', q: '🔊 ' + x[0], o: [x[0], '（答錯）'], h: x[0] + '（' + x[1] + '）', ae: x[0], ag: [[x[0], x[1]]], az: x[1], au, al: au, say: x[0] }; });
  [3, 4].forEach(g => [['gl1', '短的字 10 題'], ['gl2', '長的字 10 題'], ['gw3', '三年級單字 25 題闖關'], ['gw4', '四年級單字 25 題闖關']].forEach(k => put('g' + g + 'gm_ph-' + k[0], { name: '🔤 自然發音｜🎮 拼字遊戲：' + k[1], qs: GOQ })));
  /* 2026-12-25 第一百五十次：🎰 拼音拉霸機（phonics/map4.html，代號 h4e h4o h4a h4i h4u h4x h431…h444）：第幾題 ＝ phonics/heart/_bank.json 的位置（只可以接在後面）*/
  { const H4 = require('../phonics/heart/_bank.json'), VN = { e: '第 1 個母音 e', o: '第 2 個母音 o', a: '第 3 個母音 a', i: '第 4 個母音 i', u: '第 5 個母音 u', all: '五個母音一起', v1: '拉霸機 1 換一個字母', v2: '拉霸機 2 看字會唸', v3: '拉霸機 3 聽音會拼' };
    [3, 4].forEach(g => Object.keys(H4).forEach(id => put('g' + g + 'gm_ph-h4' + (id === 'all' ? 'x' : id.replace(/^g/, '')), { name: '🔤 自然發音｜🎰 拼音拉霸機：' + (VN[id] || (id[1] === '3' ? '三' : '四') + '年級第 ' + id[2] + ' 課'), qs: H4[id].map(q => { const o = Object.assign({}, q); delete o.key; return o; }) }))); }
  /* 2026-11-13 第四十九次：🧩 音標 密碼 拼字（bksp）、🏁 CVC 單字 25 題 闖關（c25：第幾題 ＝ ITEMS，課本 字 ＝ ITEMS 長度 ＋ 課本 順序）*/
})();
/* 2026-12-25 第一百五十次：🎤 字母的聲音 錄音任務裡安靜聽的「👂 聽聲音選字母」（snd/，代號 snd-a ＝ Aa～Nn、snd-o ＝ Oo～Zz）：第幾題 ＝ snd/_data.js 的 Q（只可以接在後面）；錄音不算在成績裡 */
(() => { const SD = require('../snd/_data.js'), B = l => l.toUpperCase() + l;
  ['a', 'o'].forEach(k => [3, 4].forEach(g => put('g' + g + 'gm_snd-' + k, { name: '🎤 字母的聲音｜👂 聽聲音選字母 ' + SD.SETS[k].n, qs: SD.Q.map(q => { const au = '../phonics/au/' + SD.ABC.BY[q.L].au + '.mp3'; return { k: 'g', kn: '👂 聽聲音選字母', q: '🔊 聽聲音 ➜ 是哪一個字母？', o: q.o.map(B), h: '', ae: B(q.L), ag: [[B(q.L), '']], az: '', au, al: au, say: B(q.L) }; }) })));
})();
/* ⚔️ 左右 對戰（2026-11-14 第五十四次；⚡ 現場任務 set vs，平板 vs/index.html）：g年級gm_vs-q1；第幾題 ＝ vs/_data.js 的 BANK[年級]（只 可以 接 在 後面 加）
 *   每一題 的 選項 第 0 個 ＝ 正解（平板 記 的「選了 第幾個」＝ 這個 順序，畫面 上 的 位置 每次 洗牌 不影響）；語音 ＝ vs/_build.js 同 一份 查表 */
(() => { const VD = require('../vs/_data.js'), fs2 = require('fs'), MAPS = ['midterm/audio/s', 'g3mid/audio', 'midterm/audio', 'sentences/audio', 'G3 - L1 + L2/audio'], AL = {};
  const ak = t => String(t).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
  MAPS.forEach(d => { const o = JSON.parse(fs2.readFileSync(path.join(ROOT, d, 'aud.js'), 'utf8').match(/=(\{.*\})/s)[1]); Object.keys(o).forEach(k => { if (!AL[k]) AL[k] = '../' + d + '/' + o[k][0]; }); });
  [3, 4].forEach(g => put('g' + g + 'gm_vs-q1', { name: '⚔️ 左右 對戰｜⚔️ 左右 對戰', qs: VD.BANK[g].map(q => ({ k: 'g', kn: '⚔️ 左右 對戰｜' + (VD.FN[q.f] || q.f),
    q: txt((q.jp ? '（圖：' + q.jp[1] + '）' : q.cuet ? q.cue + ' ' + q.cuet + '　' : q.cue + '　') + q.q), o: q.o.slice(), h: q.h.slice(1).filter(Boolean).join('；'), ae: q.say, ag: q.ag, az: q.az, au: AL[ak(q.say)] || '' })) }));
})();
/* 代號一定要是 _calc.js 認得的（以後新的教材登記錯了 build 就失敗） */
/* 2026-12-02 第六十七次：三年級 第三、四課 句型 25 題 闖關（g3l34/，lesson/ 共用 引擎；第幾題 ＝ g3l34/_bank.json 的 位置，題型 A～H 接 下去，只 可以 接 在 後面）*/
put('g3gm_l34-x25', { name: '📗 三年級 第三、四課｜25 題 闖關', qs: require('../g3l34/_bank.json') });
/* 2026-12-03 第七十一次：四年級 第三、四課 25 題 闖關（g4l34/，預覽；老師 同意 才 上架）*/
/* 2026-12-27：題目裡的圖以前寫成代號（r_kit_mom、pt_dog、px_dog_cat），老師看不懂 ➜ 寫成字。選項的代號留著（要唸英文），畫面上由 _teacher.js picT、live/_wa98.js waO 換成字 */
const PICR = { bath: '浴室', kit: '廚房', bed: '臥室', din: '飯廳', liv: '客廳' }, PICW = { I: '我', B: '男生', G: '女生', mom: '媽媽', dad: '爸爸', gma: '奶奶', gpa: '爺爺' }, PICP = { bird: '鳥', rabbit: '兔子', turtle: '烏龜', cat: '貓', dog: '狗', fish: '魚' };
const picQ = t => String(t).replace(/\br_([a-z]+)_([A-Za-z]+)/g, (m, r, w) => PICR[r] && PICW[w] ? PICW[w] + '在' + PICR[r] : m).replace(/\bpx_([a-z]+)_([a-z]+)/g, (m, a, b) => PICP[a] && PICP[b] ? '沒有' + PICP[a] + '，有' + PICP[b] : m).replace(/\bpt_([a-z]+)/g, (m, p) => PICP[p] || m);
put('g4gm_l34-x25', { name: '🏠 四年級 第三、四課｜25 題 闖關', qs: require('../g4l34/_bank.json').map(q => Object.assign({}, q, { q: picQ(q.q) })) });
/* 2026-12-30 第一百五十次（老師訊息 162、164）：🎤 四年級 期末句型 口說 5 題（vs/say.html；第幾題 ＝ vs/t/4_say5.js 的 i，只可以接在後面）。選項：0 ＝ 說對、1 ＝ 說的不是這一句；沒有說 ＝ 時間到 */
{ const S5 = require('../vs/_say5.js'), f5 = path.join(ROOT, 'vs/t/4_say5.js'); if (fs.existsSync(f5)) { let D5 = null; new Function('VST', fs.readFileSync(f5, 'utf8'))(d => { D5 = d; });
  put('g4gm_vs-say5', { name: '⚔️ 左右 對戰｜' + S5.NM, qs: D5.qs.map(q => { const s = q.spk, p = s.ty === 'pic'; return { k: 'g', kn: '⚔️ 左右 對戰｜' + S5.NM, q: p ? '🎤 圖：' + picQ(String(q.t).split('｜')[0]) + '　🔊 ' + s.qen + ' ➜ 用英文回答' : '🎤 看中文，用英文說：' + s.az, o: [s.en || q.ae, '（說的不是這一句）'], h: '', ae: q.ae, ag: s.gl.map(x => [x[0], x[1] || '']), az: s.zh, au: s.au, say: q.ae }; }) });
  }
  /* 〔基礎〕直接給句子（老師 2026-12-30 訊息 166）；三年級（老師 2026-12-31 訊息 175～177）＝ vs/t/3_sayb.js。第幾題 ＝ 題目檔的 i，只可以接在後面 */
  [[4, S5.NMB], [3, S5.NMB3]].forEach(([g, nm]) => { const fb = path.join(ROOT, 'vs/t/' + g + '_sayb.js'); if (!fs.existsSync(fb)) return; let D = null; new Function('VST', fs.readFileSync(fb, 'utf8'))(d => { D = d; });
    put('g' + g + 'gm_vs-sayb', { name: '⚔️ 左右 對戰｜' + nm, qs: D.qs.map(q => { const s = q.spk; return { k: 'g', kn: '⚔️ 左右 對戰｜' + nm, q: '🎤 看著句子，用英文說', o: [q.ae, '（還不太像這一句）'], h: '', ae: q.ae, ag: s.gl.map(x => [x[0], x[1] || '']), az: s.zh, au: s.au, say: q.ae }; }) }); }); }
/* 2026-12-09 第九十一次：⚡ 等人 小遊戲 的 三年級 第三課 題目（三、四年級 都 玩；第幾題 ＝ g3l3/_bank.json 的 位置）*/
['g3', 'g4'].forEach(g => { const f = BANK[g + 'gm_' + g + 'f-f25']; if (f) put(g + 'gm_lm-f', { name: (g === 'g3' ? '三年級' : '四年級') + ' ⚡ 等人小遊戲｜🏁 期末 練習', lm: 1, qs: f.qs }); });   /* 第一百四十五次 第 5 步 */
['g3', 'g4'].forEach(g => put(g + 'gm_lm-l3', { name: (g === 'g3' ? '三年級' : '四年級') + ' ⚡ 等人小遊戲｜📗 三年級 第三課', lm: 1, qs: require('../g3l3/_bank.json') }));
/* 2026-12-13 第一百一十七次：🧱 三年級 第三課〔基本〕6 個 主題（g3l3/b1～b6；三、四年級 都 可以 做，第幾題 ＝ g3l3/bN/_bank.json 的 位置）*/
require('../g3l3/_basic.js').TH.forEach(([n, nm]) => ['g3', 'g4'].forEach(g => put(g + 'gm_l3-b' + n, { name: (g === 'g3' ? '' : '四年級 做 ') + '🧱 三年級 第三課〔基本〕' + n + '. ' + nm, qs: require('../g3l3/b' + n + '/_bank.json').map(q => q.q ? q : Object.assign({}, q, { q: '🔊 聽 一個 聲音 ➜ 哪一個 字 的 開頭 是 這個 聲音？' })) })));
put('g4gm_r2-x25', { name: '🐾 四年級 Review 2｜25 題 闖關（預覽）', qs: require('../review2/_bank.json') });   /* 2026-12-07 第七十九次 */
/* 2026-12-11 第一百零五次 B：🌟 我 的 夢想 25 題 闖關（dream/、dream/g3/，lesson/ 共用 引擎；第幾題 ＝ _bank.json 的 位置）*/
put('g4gm_dr-x25', { name: '🌟 四年級 我 的 夢想｜25 題 闖關', qs: require('../dream/_bank.json') });
put('g3gm_dr-x25', { name: '🌟 三年級 我 的 夢想｜25 題 闖關', qs: require('../dream/g3/_bank.json') });
/* 2026-12-03 第七十次：⚔️ 左右 對戰 新 主題（🎧 聽力 同 一句、🔤 自然發音 只 用 老師 准 的 考法）＝ vs/_lbank.json（node vs/_build.js 做；題號 只 可以 接 在 後面）*/
if (fs.existsSync(path.join(ROOT, 'vs', '_lbank.json'))) { const LBK = JSON.parse(fs.readFileSync(path.join(ROOT, 'vs', '_lbank.json'), 'utf8')); Object.keys(LBK).forEach(k => put(k, LBK[k]));
  /* 2026-12-28 第一百五十次（老師訊息 126-5）：⚡ 等人小遊戲（期末）的題目跟左右對戰同一份 ➜ 換過選項的新題（題號 ＋500，vs/_ok150.js）也要查得到；舊題照舊 */
  ['g3', 'g4'].forEach(g => { const N = LBK[g + 'gm_vs-x' + g + 'f-f25_m'], b = BANK[g + 'gm_lm-f']; if (!N || !N.ix || !b) return; const n0 = b.qs.length, add = N.qs.map((q, j) => [N.ix[j], q]).filter(x => x[0] >= 500); b.ix = b.qs.map((q, j) => j).concat(add.map(x => x[0])); b.qs = b.qs.concat(add.map(x => x[1])); if (n0 > 500) throw new Error('等人小遊戲題目超過 500 題，題號會撞在一起'); });

  /* 第九十三次 老師 5：⚔️ 字母 的 聲音（phaz）錯題 分析 附 題目 的 聲音 ＝ al（異同 題 兩個 字 ＝ al＋al2）*/
  const ABW = require('../phonics/_abc.js').W, abAu = w => { const x = ABW.find(y => y.w === w); return x ? '../phonics/au/' + x.au + '.mp3' : ''; };
  Object.keys(LBK).filter(k => /_vs-ph(az|m\d|s)/.test(k)).forEach(k => LBK[k].qs.forEach(q => { const ws = q.ae.split(' / '); q.say = q.ae; if (ws.length === 2) { q.al = abAu(ws[0]); q.al2 = abAu(ws[1]); } else q.al = q.au; })); }
const SC = require('./_calc.js');
Object.keys(BANK).forEach(k => { if (!SC.cat(k.replace('g*', 'g3')).k) throw new Error('老師看板：題組代號 ' + k + ' 不合規則（score/_calc.js 的 SETRE）'); });
/* 別的地方都找不到的幾句 */
const FAMZ = { mom: '媽媽', mother: '媽媽', dad: '爸爸', father: '爸爸', grandpa: '爺爺', grandfather: '爺爺', grandma: '奶奶', grandmother: '奶奶', brother: '哥哥', sister: '姊姊' }, JOBZ = { teacher: '老師', farmer: '農夫', doctor: '醫生', nurse: '護理師', cook: '廚師', student: '學生' },
  NUMZ = { one: '一', two: '二', three: '三', four: '四', five: '五', six: '六', seven: '七', eight: '八', nine: '九', ten: '十', eleven: '十一', twelve: '十二', thirteen: '十三' },
  ZX = { 'Good job.': '做得好。', 'Good job!': '做得好！', 'Good afternoon.': '午安。', 'He is in the kitchen.': '他在廚房。', "You're in the kitchen.": '你在廚房。', "Where's Ken?": 'Ken 在哪裡？', "Where's Wendy?": 'Wendy 在哪裡？', 'Come in, please.': '請進。', "That's OK. Come in, please.": '沒關係，請進。', 'Have a seat, please.': '請坐。',
    'Same first sound!': '第一個聲音一樣！', 'Is she your aunt?': '她是你的阿姨嗎？', "What's his name?": '他的名字是什麼？', 'She never sang on stage again.': '她再也沒有上台唱歌。', 'Her name is Lulu.': '牠的名字是 Lulu。' };
const zxOf = e => { const k = String(e).replace(/[’‘]/g, "'"); let m; if (ZX[k]) return ZX[k];
  if ((m = /^Is your (\w+) a (\w+)\?$/.exec(k)) && FAMZ[m[1]] && JOBZ[m[2]]) return '你的' + FAMZ[m[1]] + '是一位' + JOBZ[m[2]] + '嗎？';
  if ((m = /^(My|Your|His|Her) name is ([A-Z][a-z]+)\.$/.exec(k))) return { My: '我的', Your: '你的', His: '他的', Her: '她的' }[m[1]] + '名字是 ' + m[2] + '。';
  if ((m = /^I(?:'m| am) ([A-Z][a-z]+)\.$/.exec(k))) return '我是 ' + m[1] + '。';
  if (/^\w+, \w+, \w+\.$/.test(k) && (m = k.toLowerCase().match(/[a-z]+/g)).every(w => NUMZ[w])) return m.map(w => NUMZ[w]).join('、') + '。';
  return ''; };
const ZMISS = fixZ(BANK, null, zxOf);   /* 2026-12-27：整句中文還是空白的（score/_test.js 會檢查） */
module.exports = BANK;
/* 工具（不可以 變成 題組：不可以 列舉） */
['LMN', 'enrich', 'gameQ', 'txt', 'okZ', 'trimZ', 'zmiss'].forEach((k, i) => Object.defineProperty(BANK, k, { value: [LMN, enrich, gameQ, txt, okZ, trimZ, ZMISS][i], enumerable: false }));
