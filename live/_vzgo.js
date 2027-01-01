/* live/_vzgo.js — 檢查程式共用：照老師的點法，走完左右對戰的設定頁（live/_vz.js），一頁一頁按那一顆黃色按鈕。
 *   const { vzGo } = require('./_vzgo.js');   await vzGo(h, { duo:2, tg:4, tp:'sayb', pm:'me_drive', min:15, vn:20, qs:12, each: async 哪一頁 => {} })
 *   走到最後一頁（大張 QR Code）就停；要開始 ➜ 自己按 #crstart。沒有寫的 ＝ 不改，用網頁先選好的那一個。點不到 ➜ 丟出錯誤，寫清楚停在哪一頁。 */
async function vzGo(h, o) {
  o = o || {}; const W = 9000, at = () => h.evaluate(() => typeof VZ === 'undefined' ? '' : VZ.p), seen = [];
  const tap = async (s, why) => { const e = await h.waitForSelector(s, { timeout: W, state: 'visible' }).catch(() => null); if (!e) throw new Error('設定頁〔' + await at() + '〕找不到 ' + why + '（' + s + '）'); await e.click({ timeout: W }); await h.waitForTimeout(60); };
  const page = async p => { if (!await h.waitForSelector('#vz.vzpg-' + p, { timeout: W }).then(() => 1, () => 0)) throw new Error('設定頁應該到〔' + p + '〕，卻停在〔' + await at() + '〕'); seen.push(p); if (o.each) await o.each(p); }, next = () => tap('[data-vzgo="next"]', '〔下一步〕');
  if (!await h.$('#vz')) await tap('[data-crs="vs"]', '〔左右對戰〕');
  await page('who'); if (o.duo) await tap('[data-vzduo="' + o.duo + '"]', '幾個人一台'); await next();
  await page('cat'); if (o.tg) await tap('[data-vtg="' + o.tg + '"]', '年級');
  if (o.tp != null) { const c = await h.evaluate(k => { if (!k) return 'own'; const x = vzL().filter(x => x.k === k)[0]; return x ? vzCatOf(x) : ''; }, o.tp); if (!c) throw new Error('主題清單沒有 ' + o.tp); await tap('[data-vzcat="' + c + '"]', '分類 ' + c); }
  await next(); let p = await at(); if (p === 'top' || p === 'lv') { await page(p); if (o.tp) await tap('[data-vtp="' + o.tp + '"]', '主題 ' + o.tp); await next(); }
  await page('how'); if (o.pm != null) await tap('[data-vzhow="' + (o.pm === '' ? 'four' : o.pm === 'stk' ? 'stk' : o.pm === 'a3' || /^me/.test(o.pm) ? 'war' : 'six') + '"]', '玩法 ' + o.pm); await next();
  p = await at(); if (p === 'game' || p === 'six') { await page(p); if (o.pm) await tap('[data-vpm="' + o.pm + '"]', '遊戲 ' + o.pm); await next(); }
  await page('min'); if (o.min) await tap('[data-crmin="' + o.min + '"]', o.min + ' 分鐘'); await next();
  await page('go'); if (o.vn || o.qs) { await tap('[data-vzov="set"]', '〔⚙️〕'); if (o.vn) await tap('[data-vvn="' + o.vn + '"]', o.vn + ' 題'); if (o.qs) await tap('[data-vqs="' + o.qs + '"]', o.qs + ' 秒'); await tap('.vzbx [data-vzov=""]', '關掉〔⚙️〕'); }
  return seen;
}
module.exports = { vzGo };
