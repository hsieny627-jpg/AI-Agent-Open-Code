/* lesson/_syl.js — 2026-12-12 第一百零八次 老師：單字 秒懂 頁〔🎵 音節＋重音〕要 的 資料
 * 一個 字 ➜ 每 個 字母 欄（跟 _zy.js zy() 同 一份）一個 碼：「音節 號碼」＋「角色」
 *   角色：S ＝ 重音 音節 的 母音（變高 變大）、y ＝ 非重音 而且 唸 ㄜ 的 母音 字母（黃色）、v ＝ 其他 母音、n ＝ 母音 聲音 在 子音 字母 上（people 的 l、isn’t 的 n）、N ＝ 同 上 但 是 重音、- ＝ 子音／不 發音
 *   同 一個 音節 兩 個 相鄰 的 母音 欄（they 的 e y）＝ 一個 母音 聲音（點 只 放 第一個）：第二個 角色 小寫 加 '+'（S+ v+ y+）
 * 母音 聲音 ＝ 注音 方塊 是 母音（紅）或 KK 是 ɚ（restaurant 的 r）。音節 數 ＝ 母音 聲音 數（老師：有 幾 個 發音 的 母音 就 有 幾 個 音節）。
 * 重音：CMU 美式 發音 字典（lesson/_stress.json，cmudict 1.1.3，https://github.com/cmusphinx/cmudict）主 重音 1；CMU 沒有 的 字 寫 在 ST0（照 美式 唸法）。
 * 音節 切 在 哪裡 ＝ 用 _zy.js 的 sy（全站 規則：一個 子音 的 聲音 搬 到 後面）；sy 跟 母音 數 對不上 ＝ SY0 自己 寫；都 沒有 ＝ 回傳 null（按鈕 不 出現）*/
const Z = require('./_zy.js'), ST = require('./_stress.json');
const ST0 = { esports: 0, beyblade: 0, beyblades: 0, kart: 0, roblox: 0, splatoon: 1, youtuber: 0, dodgeball: 0, gummies: 0, ramen: 0, 'yo-yos': 0, momo: 0, pikachu: 0, anpanman: 0, naruto: 1,
  /* CMU 有 兩 個 主 重音 或 第一 種 唸法 跟 網站 的 唸法 不同（照 Merriam-Webster／Cambridge 美式）*/
  engineer: 2, outside: 1, recess: 0, tv: 1, taekwondo: 1, ok: 1, taiwan: 1 };
/* sy 跟 母音 聲音 數 不 一樣 的 字：照 母音 聲音 切（Merriam-Webster 美式）*/
const SY0 = { restaurant: 'res·taur·ant', convenience: 'con·ve·nience', tired: 'ti·red', "isn't": 'is·n’t', "doesn't": 'does·n’t' };
const nucl = o => o.t.some(t => t.c === 'v' || t.kk === 'ɚ');
function syl(word) {
  const w = String(word).replace(/’/g, "'"), key = w.toLowerCase();
  if (/^'/.test(key) || /\s/.test(key)) return null;
  let g; try { g = Z.zy(w); } catch (e) { return null; } if (!g) return null;
  const x = Z.W[key] || {}; let sy = SY0[key] || (x.sy) || null;
  if (!sy) { try { const B = require('../phonics/_book.js'); const b = B.W[key] || (B.WX || {})[key]; sy = b && b.sy; } catch (e) {} }
  if (!sy) return null;
  const S = sy.replace(/’/g, "'").split('·').map(s => s.replace(/[^A-Za-z']/g, '').length);
  /* 每 欄 的 音節 號碼（重 算：’ 也 算 一個 字母）*/
  let si = 0, used = 0; const sIx = g.map(o => { const s = si; used += o.l.length; if (S[si] != null && used >= S[si]) { si++; used = 0; } return s; });
  if (si !== S.length) return null;
  /* 母音 聲音：同 一個 音節 相鄰 的 母音 欄 合 成 一個 */
  const N = []; g.forEach((o, i) => { if (!nucl(o)) return; const p = N[N.length - 1]; if (p && p.last === i - 1 && sIx[p.first] === sIx[i]) { p.last = i; p.all.push(i); } else N.push({ first: i, last: i, all: [i] }); });
  if (N.length !== S.length || N.some((n, k) => sIx[n.first] !== k)) return null;
  /* 重音 */
  let st = ST0[key]; if (st == null) { const P = (ST[key] || ST[w] || []).filter(p => p[0] === N.length); st = N.length === 1 ? 0 : P.length ? P[0][1] : null; }
  if (st == null || st < 0) return null;
  const R = g.map(() => '-');
  N.forEach((n, k) => n.all.forEach((i, j) => { const o = g[i], vl = /^[aeiouy]+$/i.test(o.l), t0 = o.t.find(t => t.c === 'v') || o.t[0];
    const schwa = k !== st && vl && t0 && t0.t === 'ㄜ' && !t0.s && t0.kk === 'ə';   /* 真的 弱 讀 ㄜ（KK ə）；donuts 的 u（ʌ，次 重音）不 算 */
    let r = k === st ? (vl ? 'S' : 'N') : schwa ? 'y' : vl ? 'v' : 'n'; R[i] = j ? r.toLowerCase() + '+' : r; }));
  return g.map((o, i) => sIx[i] + R[i]).join(' ');
}
module.exports = { syl, ST0, SY0 };
