/* g3mid/_fin_art.js — 🏁 期末 25 題 闖關 的 圖（2026-11-26 第六十五次；規格 g3mid/2026-11-26_第六十五次_期末25題闖關_計畫.md）
 * 只用 SVG（離線 也 有、iPad／教室 觸控 螢幕 一樣 清楚）；畫面 上 沒有 英文 字（不 洩題、不 提示 答案）。
 * ICON ＝ 方形 小 圖（100✕100：打地鼠、挖礦、夾娃娃、金幣磚 用）；SCENE ＝ 一格 漫畫（200✕130：小精靈 用，男生 B／女生 G）。
 * 一個 小朋友 kid(x, o)：腳 在 地上 y＝112；o.h 身高（tall 1.35、short .7）、o.w 身體 寬（thin .6、strong 1.25）、o.g 女生、
 *   o.face smile／happy／sad／tired／angry、o.arm down／up／flex／lift／belly／reach／wave／point、o.shirt 上衣 顏色。 */
const SK = '#F6C9A0', SK2 = '#E2AE84', LN = '#3A2A1E';
function kid(x, o) {
  o = o || {};
  const h = o.h || 1, w = o.w || 1, fy = o.y || 112, L = 20 * h, B = 24 * h, bw = 22 * w, sh = o.shirt || '#4A90E2', hr = o.hair || '#3B2414';
  const hip = fy - L, shY = hip - B + 4, hy = hip - B - 13, sl = x - bw / 2 + 2, sr = x + bw / 2 - 2;
  const ar = (s, e, c) => `<path${c ? ` class="${c}"` : ''} d="M${s[0]},${s[1]} Q${(s[0] + e[0]) / 2 + (e[0] < s[0] ? -3 : 3)},${(s[1] + e[1]) / 2 + 3} ${e[0]},${e[1]}" stroke="${sh}" stroke-width="${6.5 * Math.max(.85, Math.min(1.25, w))}" fill="none" stroke-linecap="round"/><circle${c ? ` class="${c}"` : ''} cx="${e[0]}" cy="${e[1]}" r="${4 * Math.max(.9, Math.min(1.2, w))}" fill="${SK}" stroke="${SK2}" stroke-width="1"/>`;
  const A = {
    down: [[sl - 6, shY + 26], [sr + 6, shY + 26]], up: [[sl - 12, shY - 26], [sr + 12, shY - 26]], flex: [[sl - 16, shY - 10], [sr + 16, shY - 10]],
    lift: [[sl - 10, hy - 26], [sr + 10, hy - 26]], belly: [[x - 4, hip - 6], [x + 5, hip - 4]], reach: [[sl - 6, shY + 24], [sr + 4, hy - 34]],
    wave: [[sl - 6, shY + 26], [sr + 14, shY - 22]], point: [[sl - 6, shY + 26], [sr + 22, shY + 2]], fist: [[sl - 7, shY + 22], [sr + 7, shY + 22]]
  }[o.arm || 'down'];
  const el = o.arm === 'flex' ? [[sl - 18, shY + 6], [sr + 18, shY + 6]] : null;
  const arms = el ? `<path d="M${sl},${shY} L${el[0][0]},${el[0][1]} L${A[0][0]},${A[0][1]}" stroke="${sh}" stroke-width="${7 * w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sr},${shY} L${el[1][0]},${el[1][1]} L${A[1][0]},${A[1][1]}" stroke="${sh}" stroke-width="${7 * w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${A[0][0]}" cy="${A[0][1]}" r="5" fill="${SK}" stroke="${SK2}"/><circle cx="${A[1][0]}" cy="${A[1][1]}" r="5" fill="${SK}" stroke="${SK2}"/>`
    : ar([sl, shY], A[0], o.cl) + ar([sr, shY], A[1], o.cr);
  const legs = `<path d="M${x - 5 * Math.min(1, w + .2)},${hip} v${L - 2} M${x + 5 * Math.min(1, w + .2)},${hip} v${L - 2}" stroke="#2C3E50" stroke-width="${6 * Math.max(.8, Math.min(1.2, w))}" stroke-linecap="round"/><ellipse cx="${x - 6 * Math.min(1, w + .2)}" cy="${fy}" rx="5.5" ry="2.8" fill="#222"/><ellipse cx="${x + 6 * Math.min(1, w + .2)}" cy="${fy}" rx="5.5" ry="2.8" fill="#222"/>`;
  const body = o.g ? `<path d="M${x - bw / 2},${hip - B + 1} h${bw} l${5 * w},${B + 2} h${-bw - 10 * w}z" fill="${sh}"/>` : `<rect x="${x - bw / 2}" y="${hip - B + 1}" width="${bw}" height="${B + 2}" rx="6" fill="${sh}"/>`;
  const hair = o.g
    ? `<path d="M${x - 15},${hy - 1} q0,-19 15,-19 q15,0 15,19 q-4,-9 -15,-10 q-11,1 -15,10z" fill="${hr}"/><path d="M${x - 15},${hy - 3} q-6,13 1,21 M${x + 15},${hy - 3} q6,13 -1,21" stroke="${hr}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${x + 12}" cy="${hy - 16}" r="3.6" fill="#FF6FA8"/>`
    : `<path d="M${x - 14},${hy - 2} q0,-17 14,-17 q14,0 14,17 q-6,-8 -14,-8 q-8,0 -14,8z" fill="${hr}"/>`;
  const f = o.face || 'smile', E = (a, b) => `<circle cx="${x - 5}" cy="${hy - 2}" r="${a}" fill="${LN}"/><circle cx="${x + 5}" cy="${hy - 2}" r="${b || a}" fill="${LN}"/>`;
  const face = {
    smile: E(2.1) + `<path d="M${x - 5},${hy + 5} q5,5 10,0" stroke="${LN}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M${x - 8},${hy - 1} q3,-4 6,0 M${x + 2},${hy - 1} q3,-4 6,0" stroke="${LN}" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="M${x - 6},${hy + 3} q6,9 12,0z" fill="#C0392B" stroke="${LN}" stroke-width="1.1"/><circle cx="${x - 9}" cy="${hy + 3}" r="2.6" fill="#FF8FA3" opacity=".75"/><circle cx="${x + 9}" cy="${hy + 3}" r="2.6" fill="#FF8FA3" opacity=".75"/>`,
    sad: E(2) + `<path d="M${x - 9},${hy - 7} l5,2 M${x + 9},${hy - 7} l-5,2" stroke="${LN}" stroke-width="1.6" stroke-linecap="round"/><path d="M${x - 5},${hy + 8} q5,-5 10,0" stroke="${LN}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path class="ftear" d="M${x - 6},${hy + 1} q-2,5 0,7 q2,-2 0,-7z" fill="#5DADE2"/><path class="ftear f2" d="M${x + 6},${hy + 1} q-2,5 0,7 q2,-2 0,-7z" fill="#5DADE2"/>`,
    tired: `<path d="M${x - 8},${hy - 1} h6 M${x + 2},${hy - 1} h6" stroke="${LN}" stroke-width="2" stroke-linecap="round"/><path d="M${x - 8},${hy + 1} q3,2 6,0 M${x + 2},${hy + 1} q3,2 6,0" stroke="#8E7B6B" stroke-width="1" fill="none"/><ellipse class="fyawn" cx="${x}" cy="${hy + 7}" rx="3.4" ry="4.2" fill="#7B2D26" stroke="${LN}" stroke-width="1"/>`,
    angry: `<circle cx="${x}" cy="${hy}" r="13" fill="#FF6B5A" opacity=".28"/><path d="M${x - 9},${hy - 8} l6,3 M${x + 9},${hy - 8} l-6,3" stroke="${LN}" stroke-width="2.2" stroke-linecap="round"/>` + E(2.1) + `<path d="M${x - 5},${hy + 8} q5,-4 10,0" stroke="${LN}" stroke-width="2" fill="none" stroke-linecap="round"/>`
  }[f];
  return `<g class="${o.c || ''}">${legs}${body}${arms}<circle cx="${x}" cy="${hy}" r="13" fill="${SK}" stroke="${SK2}" stroke-width="1"/>${hair}${face}</g>`;
}
/* 頭 的 位置（給 箭頭、Zzz、煙 用）*/
const headY = (o) => (o.y || 112) - 20 * (o.h || 1) - 24 * (o.h || 1) - 13;
const bg = (c1, c2) => `<rect x="0" y="0" width="200" height="130" rx="12" fill="${c1}"/><rect x="0" y="112" width="200" height="18" fill="${c2}"/>`;
const ruler = (x, top) => { let t = `<rect x="${x}" y="14" width="16" height="98" rx="3" fill="#FFF8E1" stroke="#C9A64A" stroke-width="1.5"/>`;
  for (let y = 22; y < 112; y += 10) t += `<path d="M${x},${y} h${(y % 20 === 2) ? 9 : 5}" stroke="#C9A64A" stroke-width="1.5"/>`;
  return t + `<rect class="fbar" x="${x + 10}" y="${top}" width="5" height="${112 - top}" rx="2" fill="#2EE59D"/>`; };
const arrow = (x, y, up, c) => up
  ? `<g class="fup"><path d="M${x},${y + 22} V${y}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 8},${y + 8} L${x},${y - 2} L${x + 8},${y + 8}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
  : `<g class="fdn"><path d="M${x},${y} V${y + 22}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 8},${y + 14} L${x},${y + 24} L${x + 8},${y + 14}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const zzz = (x, y) => `<g class="fzz"><text x="${x}" y="${y}" font-size="13" font-weight="900" fill="#5B6CFF" font-family="Arial">Z</text><text x="${x + 10}" y="${y - 9}" font-size="10" font-weight="900" fill="#5B6CFF" font-family="Arial">z</text><text x="${x + 18}" y="${y - 16}" font-size="8" font-weight="900" fill="#5B6CFF" font-family="Arial">z</text></g>`;
const steam = (x, y) => `<g class="fst"><path d="M${x - 14},${y} q-6,-6 0,-11 q6,-6 0,-11" stroke="#9AA4B2" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M${x + 14},${y} q6,-6 0,-11 q-6,-6 0,-11" stroke="#9AA4B2" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
const spark = (x, y, r) => `<path class="fsp" d="M${x},${y - r} L${x + r * .3},${y - r * .3} L${x + r},${y} L${x + r * .3},${y + r * .3} L${x},${y + r} L${x - r * .3},${y + r * .3} L${x - r},${y} L${x - r * .3},${y - r * .3}z" fill="#FFD54A"/>`;
const cloud = (x, y) => `<g class="frain"><ellipse cx="${x}" cy="${y}" rx="16" ry="8" fill="#8FA3B8"/><ellipse cx="${x - 9}" cy="${y + 2}" rx="9" ry="6" fill="#8FA3B8"/><ellipse cx="${x + 10}" cy="${y + 2}" rx="9" ry="6" fill="#8FA3B8"/><path d="M${x - 8},${y + 11} v6 M${x},${y + 12} v6 M${x + 8},${y + 11} v6" stroke="#5DADE2" stroke-width="2" stroke-linecap="round"/></g>`;
const barbell = (x, y) => `<g><path d="M${x - 30},${y} H${x + 30}" stroke="#555" stroke-width="4" stroke-linecap="round"/><rect x="${x - 38}" y="${y - 11}" width="9" height="22" rx="2" fill="#333"/><rect x="${x + 29}" y="${y - 11}" width="9" height="22" rx="2" fill="#333"/></g>`;
const tape = (x, y) => `<g class="fsp2"><rect x="${x - 9}" y="${y - 3}" width="18" height="6" rx="1.5" fill="#FFD54A" stroke="#C99A00" stroke-width="1"/><path d="M${x - 6},${y - 3} v3 M${x - 2},${y - 3} v2 M${x + 2},${y - 3} v3 M${x + 6},${y - 3} v2" stroke="#8A6A00" stroke-width=".9"/><path d="M${x + 9},${y} q12,4 10,18 q-1,6 5,8" stroke="#FFD54A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + 9},${y} q12,4 10,18 q-1,6 5,8" stroke="#C99A00" stroke-width="1" fill="none" stroke-dasharray="2 3"/></g>`;
const squeeze = (x, y) => `<g class="fsq"><path d="M${x - 26},${y} h10 m-4,-4 l4,4 l-4,4" stroke="#FF8A00" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x + 26},${y} h-10 m4,-4 l-4,4 l4,4" stroke="#FF8A00" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;

/* ── 八 個 形容詞：一個 小朋友（B 男生、G 女生）── */
const COL = { B: { shirt: '#2E86DE', hair: '#3B2414' }, G: { shirt: '#E84393', hair: '#5B3A1E', g: 1 } };
function adj(a, s, X, sc) {   /* X ＝ 小朋友 的 x；sc ＝ 一格 漫畫（有 背景） */
  const c = COL[s], o = Object.assign({}, c);
  let pre = '', post = '';
  /* 2026-12-07 第七十八次 老師：學生 看 ↑↓ 箭頭 以為 是 Stand up.／Sit down.（矮 的 小朋友 腿 縮短 像 蹲 下）
     ➜ 高／矮 不 放 箭頭；整個 人 等比 放大／縮小（腳 在 地上）＋尺＋頭頂 虛線 對到 尺 的 高度 */
  if (a === 'tall' || a === 'short') { const sc2 = a === 'tall' ? 1.35 : .62, top = 112 - sc2 * 70, cc = a === 'tall' ? '#00A862' : '#F07B00';
    Object.assign(o, { face: 'smile' });
    return ruler(X + 30, Math.round(top)) + `<g transform="translate(${X},112) scale(${sc2}) translate(${-X},-112)">${kid(X, o)}</g>` + `<path d="M${X - 18},${top.toFixed(1)} H${X + 40}" stroke="${cc}" stroke-width="2.4" stroke-dasharray="5 4"/>`; }
  if (a === 'strong') { Object.assign(o, { w: 1.3, arm: 'lift', face: 'happy' }); post = barbell(X, headY(o) - 26) + `<path class="fsp" d="M${X - 34},${headY(o) - 4} l-6,-4 M${X + 34},${headY(o) - 4} l6,-4" stroke="#FFB300" stroke-width="3" stroke-linecap="round"/>`; }
  /* 2026-12-07 第七十八次 老師：→ ← 箭頭 學生 看不懂 ➜ 不 放 箭頭；細細 的 身體＋腰 上 一條 黃色 捲尺（量 腰 ＝ 很 細）*/
  if (a === 'thin') { Object.assign(o, { w: .42, face: 'smile' }); post = tape(X, (o.y || 112) - 20 - 4); }
  if (a === 'tired') { Object.assign(o, { face: 'tired', arm: 'down' }); post = zzz(X + 14, headY(o) - 12); }
  if (a === 'angry') { Object.assign(o, { face: 'angry', arm: 'fist' }); post = steam(X, headY(o) - 14); }
  if (a === 'happy') { Object.assign(o, { face: 'happy', arm: 'up', c: 'fjump' }); post = spark(X - 30, headY(o) - 6, 6) + spark(X + 31, headY(o) - 10, 5) + spark(X + 22, headY(o) - 28, 4); }
  if (a === 'sad') { Object.assign(o, { face: 'sad', arm: 'down' }); post = cloud(X, headY(o) - 36); }
  return pre + kid(X, o) + post;
}
const ADJ = ['tall', 'short', 'strong', 'thin', 'tired', 'angry', 'happy', 'sad'];
const BGC = { tall: ['#E8F8EF', '#BFE6CF'], short: ['#FFF3E3', '#F3D7B4'], strong: ['#FFF7D6', '#EBDCA0'], thin: ['#EAF2FF', '#C9D8F0'],
  tired: ['#E9E7FF', '#CFCBF2'], angry: ['#FFE9E6', '#F3C4BC'], happy: ['#FFF4D6', '#F2DFA8'], sad: ['#E6F1FA', '#C3D7E8'] };
const SCENE = {};
ADJ.forEach(a => ['B', 'G'].forEach(s => { SCENE[a + s] = bg(BGC[a][0], BGC[a][1]) + adj(a, s, 100); }));
/* 方形 小 圖（100✕100）：男生 版（只 是 字 的 意思，不 分 他／她）*/
const ICON = {};
ADJ.forEach(a => { ICON[a] = `<svg viewBox="40 ${a === 'strong' ? -2 : 8} 120 120" width="1.25em" height="1.25em" role="img" aria-label="${a}">${`<rect x="40" y="${a === 'strong' ? -2 : 8}" width="120" height="120" rx="18" fill="${BGC[a][0]}"/>` + adj(a, 'B', 100)}</svg>`; });

/* ── 故事 的 一格 漫畫 ── */
SCENE.reach = bg('#EEF4FF', '#D0DDF5') +   /* Can you help me? I'm not tall. ＝ 矮 的 拿不到 架子 上 的 書，高 的 來 幫忙 */
  `<rect x="128" y="22" width="64" height="7" rx="2" fill="#8D6E63"/><rect x="140" y="6" width="12" height="16" rx="2" fill="#E53935"/><rect x="154" y="9" width="10" height="13" rx="2" fill="#1E88E5"/><rect x="166" y="4" width="11" height="18" rx="2" fill="#43A047"/>` +
  kid(150, { h: .72, g: 1, shirt: '#E84393', hair: '#5B3A1E', arm: 'reach', face: 'sad' }) + `<text x="168" y="62" font-size="16" font-weight="900" fill="#E53935" font-family="Arial" class="fq">?</text>` +
  kid(64, { h: 1.38, shirt: '#2E86DE', arm: 'point', face: 'happy', c: 'fwalk' });
SCENE.hungry = bg('#FFF6E8', '#F2DCB8') +   /* Wow! I'm hungry. ＝ 摸 肚子、想 吃 的 */
  kid(70, { shirt: '#16A085', arm: 'belly', face: 'smile' }) + `<path class="fgr" d="M52,84 q-6,-3 -10,0 M50,92 q-7,-2 -11,2" stroke="#E67E22" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
  `<g class="fbub"><circle cx="104" cy="58" r="4" fill="#fff" stroke="#BDC3C7"/><circle cx="114" cy="46" r="6" fill="#fff" stroke="#BDC3C7"/><ellipse cx="152" cy="34" rx="38" ry="24" fill="#fff" stroke="#BDC3C7" stroke-width="2"/><text x="122" y="43" font-size="24">🍗</text><text x="152" y="43" font-size="24">🍰</text></g>`;
SCENE.merry = `<rect x="0" y="0" width="200" height="130" rx="12" fill="#14324E"/><rect x="0" y="112" width="200" height="18" fill="#E8F1F8"/>` +   /* Merry Christmas! ＝ 兩個 戴 耶誕帽 的 小朋友 在 耶誕樹 前 揮手 */
  `<g class="fsnow"><circle cx="20" cy="18" r="2" fill="#fff"/><circle cx="60" cy="30" r="1.6" fill="#fff"/><circle cx="140" cy="14" r="2" fill="#fff"/><circle cx="182" cy="34" r="1.6" fill="#fff"/><circle cx="104" cy="8" r="1.4" fill="#fff"/></g>` +
  `<path d="M100,14 L128,62 H114 L134,96 H66 L86,62 H72z" fill="#2E8B57"/><rect x="94" y="96" width="12" height="14" fill="#7B4A12"/>` + spark(100, 14, 7) +
  `<circle cx="90" cy="70" r="3.4" fill="#E53935"/><circle cx="112" cy="80" r="3.4" fill="#FFD54A"/><circle cx="96" cy="88" r="3.4" fill="#4FC3F7"/>` +
  kid(40, { shirt: '#C0392B', arm: 'wave', face: 'happy', cr: 'fwav' }) + kid(160, { g: 1, shirt: '#27AE60', hair: '#5B3A1E', arm: 'wave', face: 'happy', cr: 'fwav' }) +
  `<path d="M28,47 q12,-14 24,0z" fill="#E53935"/><circle cx="54" cy="44" r="3" fill="#fff"/><path d="M148,47 q12,-14 24,0z" fill="#E53935"/><circle cx="174" cy="44" r="3" fill="#fff"/>`;
SCENE.maketree = bg('#FFF1F1', '#F0CFCF') +   /* Let's make a Christmas tree. ＝ 兩個 小朋友 一起 布置 耶誕樹（掛 球、放 星星）*/
  `<path d="M100,22 L124,62 H112 L130,96 H70 L88,62 H76z" fill="#2E8B57"/><rect x="94" y="96" width="12" height="14" fill="#7B4A12"/>` +
  `<circle cx="92" cy="72" r="3.2" fill="#E53935"/><circle cx="108" cy="84" r="3.2" fill="#FFD54A"/>` +
  kid(44, { g: 1, shirt: '#8E44AD', hair: '#5B3A1E', arm: 'reach', face: 'happy' }) + `<g class="fhang"><circle cx="80" cy="58" r="4" fill="#4FC3F7"/></g>` +
  kid(156, { shirt: '#E67E22', arm: 'lift', face: 'happy', h: 1.1 }) + `<g class="fstar">${spark(100, 20, 9)}</g>`;
SCENE.tryagain = bg('#EAF7FF', '#CBE4F2') +   /* Try again. ＝ 投籃 沒 進，朋友 說 再 試 一次 */
  `<rect x="150" y="20" width="6" height="92" fill="#7F8C8D"/><rect x="122" y="22" width="34" height="22" rx="2" fill="#fff" stroke="#7F8C8D" stroke-width="2"/><path d="M124,46 h26" stroke="#E74C3C" stroke-width="3"/><path d="M126,48 l4,12 h14 l4,-12" stroke="#BDC3C7" stroke-width="1.5" fill="none"/>` +
  `<g class="fball"><circle cx="118" cy="40" r="8" fill="#E67E22"/><path d="M110,40 h16 M118,32 v16" stroke="#8E4A12" stroke-width="1.2"/></g><path d="M64,58 Q96,6 118,40" stroke="#E67E22" stroke-width="2" stroke-dasharray="4 4" fill="none"/>` +
  kid(54, { shirt: '#2E86DE', arm: 'up', face: 'smile' }) + kid(100, { g: 1, shirt: '#E84393', hair: '#5B3A1E', arm: 'wave', face: 'happy', h: .9, cr: 'fwav' }) +
  `<g class="fagain"><circle cx="100" cy="22" r="11" fill="#FFF3B0" stroke="#F5B829" stroke-width="2"/><path d="M95,18 a6,6 0 1,1 -1,7" stroke="#E67E22" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M92,15 l2,5 l5,-2" stroke="#E67E22" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
SCENE.howfine = bg('#EFFFF4', '#C8EBD4') +   /* How are you? I'm fine. ＝ 一個 問、一個 比 讚 */
  kid(56, { shirt: '#16A085', arm: 'wave', face: 'smile', cr: 'fwav' }) + `<g class="fbub"><ellipse cx="88" cy="26" rx="18" ry="12" fill="#fff" stroke="#BDC3C7" stroke-width="2"/><text x="81" y="32" font-size="15" font-weight="900" fill="#2E86DE" font-family="Arial">?</text></g>` +
  kid(140, { g: 1, shirt: '#F39C12', hair: '#5B3A1E', arm: 'point', face: 'happy' }) + `<text class="fthumb" x="152" y="62" font-size="22">👍</text>`;

const CSS = `.scv .fup{animation:fup 1.3s ease-in-out infinite}@keyframes fup{0%,100%{transform:translateY(3px)}50%{transform:translateY(-4px)}}
.scv .fdn{animation:fdn 1.3s ease-in-out infinite}@keyframes fdn{0%,100%{transform:translateY(-3px)}50%{transform:translateY(4px)}}
.scv .fbar{transform-box:fill-box;transform-origin:50% 100%;animation:fbar 1.6s ease-out 1}@keyframes fbar{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.scv .fzz{animation:fzz 1.8s ease-in-out infinite}@keyframes fzz{0%{opacity:0;transform:translate(0,4px)}40%{opacity:1}100%{opacity:0;transform:translate(6px,-8px)}}
.scv .fyawn{transform-box:fill-box;transform-origin:center;animation:fyawn 2.2s ease-in-out infinite}@keyframes fyawn{0%,100%{transform:scale(.5)}50%{transform:scale(1.15)}}
.scv .fst{animation:fst 1s ease-in-out infinite}@keyframes fst{0%{opacity:.2;transform:translateY(3px)}60%{opacity:1}100%{opacity:0;transform:translateY(-6px)}}
.scv .fjump{animation:fjump .9s ease-in-out infinite}@keyframes fjump{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.scv .fsp{transform-box:fill-box;transform-origin:center;animation:sctw 1.2s ease-in-out infinite}
.scv .ftear{animation:sctear 1.1s ease-in infinite}.scv .ftear.f2{animation-delay:.5s}
.scv .frain path{animation:frain .8s linear infinite}@keyframes frain{from{transform:translateY(-2px);opacity:1}to{transform:translateY(5px);opacity:.2}}
.scv .fsq{animation:fsq 1.1s ease-in-out infinite}@keyframes fsq{0%,100%{opacity:.4}50%{opacity:1}}
.scv .fq{animation:sccall .8s ease-in-out infinite}.scv .fwalk{animation:scwl 2.4s ease-out infinite}
.scv .fbub{transform-box:fill-box;transform-origin:0% 100%;animation:scbub 2.4s ease-out infinite}.scv .fgr{animation:sccall .7s ease-in-out infinite}
.scv .fsnow{animation:fsnow 3s linear infinite}@keyframes fsnow{from{transform:translateY(-4px)}to{transform:translateY(6px)}}
.scv .fwav{transform-box:fill-box;transform-origin:0% 100%;animation:scwave .9s ease-in-out infinite alternate}
.scv .fhang{animation:fhang 1.6s ease-in-out infinite}@keyframes fhang{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,4px)}}
.scv .fstar{transform-box:fill-box;transform-origin:center;animation:scglow 1.4s ease-in-out infinite}
.scv .fball{animation:fball 1.8s ease-in infinite}@keyframes fball{0%,40%{transform:translate(0,0)}70%{transform:translate(10px,-10px)}100%{transform:translate(22px,60px)}}
.scv .fagain{transform-box:fill-box;transform-origin:center;animation:fagain 1.6s linear infinite}@keyframes fagain{to{transform:rotate(360deg)}}
.scv .fthumb{transform-box:fill-box;transform-origin:center;animation:scthumb 1.2s ease-in-out infinite}`;
module.exports = { kid, ICON, SCENE, CSS, ADJ, tape };
