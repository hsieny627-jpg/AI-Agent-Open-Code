/* live/_lkchk.js — 檢查用：大螢幕右上角的〔🔒 上鎖〕，還有往左讓的那幾顆按鈕（總首頁、回上一頁、回設定、✕、配樂），有沒有蓋住別的按鈕、字；鎖頭自己有沒有看得到、按得到、放得下。
   const { lkChk } = require('./_lkchk.js'); (await lkChk(頁)) ➜ [] ＝ 沒問題，不然 ＝ 一行一個問題 */
const F = () => { const b = document.getElementById('lkb'), o = [], W = innerWidth, H = innerHeight; if (!b) return ['沒有鎖頭按鈕']; if (b.hidden) return []; const r = b.getBoundingClientRect();
  if (r.left < 0 || r.top < 0 || r.right > W + .5 || r.bottom > H) o.push('鎖頭超出畫面 ' + [r.left, r.top, r.right, r.bottom].map(Math.round)); if (r.height < 56 || r.width < 140) o.push('鎖頭太小 ' + Math.round(r.width) + '×' + Math.round(r.height));
  const c = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!c || !b.contains(c)) o.push('鎖頭被蓋住 ' + (c && (c.id || c.className)));
  b.querySelectorAll('b,small').forEach(x => { const q = x.getBoundingClientRect(); if (q.width && (q.left < r.left + 3 || q.right > r.right - 3 || q.bottom > r.bottom)) o.push('鎖頭的字放不下：' + x.textContent); });
  /* 這一顆按鈕下面有什麼：從上往下看，看到不透明的整片背景、或彈出視窗後面那一整片深色（後面的按鈕本來就點不到）就停 */
  const under = (me, T) => { const m = me.getBoundingClientRect(), R = { l: m.left - 1, t: m.top - 1, r: m.right + 1, b: m.bottom + 1 }, hit = q => q.width > 1 && q.height > 1 && q.left < R.r - 2 && q.right > R.l + 2 && q.top < R.b - 2 && q.bottom > R.t + 2, seen = new Set(), stop = new Set(); if (!m.width || m.bottom < 0 || m.top > H) return;
    for (let y = Math.max(1, R.t + 4); y < Math.min(H, R.b); y += 9) for (let x = R.l + 4; x < Math.min(W, R.r); x += 9) { const L = document.elementsFromPoint(x, y), at = L.findIndex(e => me.contains(e)); if (at < 0) continue;   /* 這一點被更上面的東西蓋住 ➜ 看不到，不算 */
      for (const e of L.slice(at)) { if (me.contains(e)) continue; if (stop.has(e)) break; if (seen.has(e)) continue; seen.add(e); const cs = getComputedStyle(e), nm = (e.id ? '#' + e.id : '') + '.' + String(e.className && e.className.baseVal == null ? e.className : '').slice(0, 24);
        if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) { o.push(T + '蓋住按鈕 ' + nm + '「' + (e.textContent || '').trim().slice(0, 14) + '」'); continue; }
        for (const t of e.childNodes) if (t.nodeType === 3 && t.nodeValue.trim()) { const g = document.createRange(); g.selectNodeContents(t); if ([].some.call(g.getClientRects(), hit)) o.push(T + '蓋住字 ' + nm + '「' + t.nodeValue.trim().slice(0, 14) + '」'); }
        const a = /rgba?\(([^)]+)\)/.exec(cs.backgroundColor), al = a ? (a[1].split(',')[3] === undefined ? 1 : +a[1].split(',')[3]) : 0, q = e.getBoundingClientRect(); if ((al > .97 || al >= .45 && /fixed|absolute/.test(cs.position) || /url|gradient/.test(cs.backgroundImage)) && q.width > W * .9 && q.height > H * .9) { stop.add(e); break; } } } };
  under(b, ''); document.querySelectorAll('.hnav>*,.crtr,#vz .vzx,#vsgrow .grsw,#lvgrow .grsw').forEach(e => { if (e.offsetParent || getComputedStyle(e).position === 'fixed') under(e, '往左讓的「' + (e.textContent || '').trim().slice(0, 8) + '」'); });
  return [...new Set(o)].slice(0, 6); };
/* 鎖頭沒有出現也要抓（選了班級以後每一頁都要有）：must ＝ 1 */
module.exports = { lkChk: (p, must) => p.evaluate(F).then(async L => { if (must && await p.evaluate(() => { const b = document.getElementById('lkb'); return !b || b.hidden; })) L.push('這一頁沒有鎖頭'); return L.map(x => '🔒 ' + x); }) };
