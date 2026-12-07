/* g3l3/_art.js — 三年級 第三課 秒懂 動畫＋25 題 闖關 的 圖（2026-12-07 第七十八次）
 * 沿用 g3mid/_fin_art.js（男生 B、女生 G：tallB、shortG…），再 加：
 *   it  ＝ 動物（它／牠）：itCute 小狗＋愛心、itTall 長頸鹿＋尺、itShort 小狗＋尺（往下 箭頭）、itStrong 大象 舉 啞鈴
 *   they ＝ 兩 個 小朋友（男＋女）一起：theyTall theyShort theyStrong theyThin
 * 畫面 上 沒有 英文 字（不 洩題、不 提示 答案）。全部 SVG（iPad、教室 觸控 螢幕 一樣 清楚）。 */
const A = require('../g3mid/_fin_art.js');
const kid = A.kid;
const bg = (c1, c2) => `<rect x="0" y="0" width="200" height="130" rx="12" fill="${c1}"/><rect x="0" y="112" width="200" height="18" fill="${c2}"/>`;
const ruler = (x, top) => { let t = `<rect x="${x}" y="10" width="14" height="102" rx="3" fill="#FFF8E1" stroke="#C9A64A" stroke-width="1.5"/>`;
  for (let y = 18; y < 112; y += 10) t += `<path d="M${x},${y} h${(y % 20 === 18) ? 8 : 5}" stroke="#C9A64A" stroke-width="1.5"/>`;
  return t + `<rect class="fbar" x="${x + 9}" y="${top}" width="4" height="${112 - top}" rx="2" fill="#2EE59D"/>`; };
const arrow = (x, y, up, c) => up
  ? `<g class="fup"><path d="M${x},${y + 20} V${y}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 7},${y + 7} L${x},${y - 2} L${x + 7},${y + 7}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
  : `<g class="fdn"><path d="M${x},${y} V${y + 20}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 7},${y + 13} L${x},${y + 22} L${x + 7},${y + 13}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const heart = (x, y, s) => `<path class="fsp" d="M${x},${y + 4 * s} C${x - 9 * s},${y - 3 * s} ${x - 4 * s},${y - 9 * s} ${x},${y - 4 * s} C${x + 4 * s},${y - 9 * s} ${x + 9 * s},${y - 3 * s} ${x},${y + 4 * s}z" fill="#FF5C8A"/>`;
const BGC = { tall: ['#E8F8EF', '#BFE6CF'], short: ['#FFF3E3', '#F3D7B4'], strong: ['#FFF7D6', '#EBDCA0'], thin: ['#EAF2FF', '#C9D8F0'], cute: ['#FFEFF5', '#F6CFDD'] };
/* 小狗（cx 中心、腳 在 112、sc 大小）*/
function puppy(cx, sc, o) { o = o || {}; const s = sc || 1, y = 112, by = y - 16 * s, hy = by - 18 * s, C = o.c || '#E8B36A', D = '#B9803A';
  return `<g class="${o.cls || ''}"><path class="fwag" d="M${cx + 20 * s},${by - 4 * s} q${12 * s},${-10 * s} ${8 * s},${-20 * s}" stroke="${C}" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="${cx + 4 * s}" cy="${by}" rx="${20 * s}" ry="${12 * s}" fill="${C}"/>` +
    [-10, -2, 8, 16].map(d => `<rect x="${cx + d * s}" y="${by + 6 * s}" width="${5 * s}" height="${y - by - 6 * s}" rx="${2 * s}" fill="${C}"/>`).join('') +
    `<circle cx="${cx - 14 * s}" cy="${hy}" r="${14 * s}" fill="${C}"/><ellipse cx="${cx - 26 * s}" cy="${hy + 2 * s}" rx="${5 * s}" ry="${10 * s}" fill="${D}"/><ellipse cx="${cx - 2 * s}" cy="${hy + 2 * s}" rx="${5 * s}" ry="${10 * s}" fill="${D}"/>` +
    `<circle cx="${cx - 19 * s}" cy="${hy - 2 * s}" r="${2.6 * s}" fill="#3A2A1E"/><circle cx="${cx - 9 * s}" cy="${hy - 2 * s}" r="${2.6 * s}" fill="#3A2A1E"/><circle cx="${cx - 18 * s}" cy="${hy - 3 * s}" r="${.9 * s}" fill="#fff"/><circle cx="${cx - 8 * s}" cy="${hy - 3 * s}" r="${.9 * s}" fill="#fff"/>` +
    `<ellipse cx="${cx - 14 * s}" cy="${hy + 6 * s}" rx="${4 * s}" ry="${3 * s}" fill="#3A2A1E"/><path d="M${cx - 18 * s},${hy + 9 * s} q${4 * s},${4 * s} ${8 * s},0" stroke="#3A2A1E" stroke-width="${1.4 * s}" fill="none" stroke-linecap="round"/>` +
    `<circle cx="${cx - 23 * s}" cy="${hy + 6 * s}" r="${2.6 * s}" fill="#FF8FA3" opacity=".7"/><circle cx="${cx - 5 * s}" cy="${hy + 6 * s}" r="${2.6 * s}" fill="#FF8FA3" opacity=".7"/></g>`; }
/* 長頸鹿 */
function giraffe(cx) { const C = '#F4C542', P = '#C9822B';
  return `<g class="fup2"><ellipse cx="${cx}" cy="86" rx="22" ry="12" fill="${C}"/>` + [-16, -6, 6, 16].map(d => `<rect x="${cx + d - 2}" y="92" width="5" height="20" rx="2" fill="${C}"/>`).join('') +
    `<path d="M${cx + 12},${80} L${cx + 22},${26}" stroke="${C}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${cx + 28}" cy="22" rx="11" ry="7" fill="${C}"/>` +
    `<path d="M${cx + 20},${14} v-7 M${cx + 26},${13} v-7" stroke="${P}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${cx + 26}" cy="20" r="1.8" fill="#3A2A1E"/>` +
    [[-10, 84], [2, 82], [12, 88], [-2, 90], [17, 60], [20, 44], [15, 72]].map(([d, y]) => `<circle cx="${cx + d}" cy="${y}" r="3" fill="${P}"/>`).join('') + `</g>`; }
/* 大象 舉 啞鈴（strong）*/
function elephant(cx) { const C = '#A9B6C6', D = '#7F8EA3';
  return `<g><ellipse cx="${cx}" cy="88" rx="30" ry="18" fill="${C}"/>` + [-20, -8, 8, 20].map(d => `<rect x="${cx + d - 4}" y="96" width="9" height="16" rx="3" fill="${C}"/>`).join('') +
    `<circle cx="${cx - 26}" cy="70" r="17" fill="${C}"/><ellipse cx="${cx - 14}" cy="70" rx="10" ry="14" fill="${D}"/><path d="M${cx - 38},${74} q-10,-6 -6,-34" stroke="${C}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    `<circle cx="${cx - 30}" cy="66" r="2.4" fill="#3A2A1E"/><path d="M${cx - 64},${38} H${cx - 24}" stroke="#555" stroke-width="4" stroke-linecap="round"/><rect x="${cx - 70}" y="28" width="8" height="20" rx="2" fill="#333"/><rect x="${cx - 26}" y="28" width="8" height="20" rx="2" fill="#333"/>` +
    `<path class="fsp" d="M${cx - 76},${30} l-6,-4 M${cx - 12},${30} l6,-4" stroke="#FFB300" stroke-width="3" stroke-linecap="round"/></g>`; }
const SCENE = {};
SCENE.itCute = bg(...BGC.cute) + puppy(108, 1.35) + heart(48, 40, 1.3) + heart(160, 30, 1.1) + heart(150, 64, .8) + heart(62, 70, .7);
SCENE.itTall = bg(...BGC.tall) + giraffe(92) + ruler(150, 14) + `<path d="M126,14 H166" stroke="#00A862" stroke-width="2.4" stroke-dasharray="5 4"/>`;
SCENE.itShort = bg(...BGC.short) + puppy(96, .85) + ruler(150, 82) + `<path d="M90,82 H166" stroke="#F07B00" stroke-width="2.4" stroke-dasharray="5 4"/>`;
SCENE.itStrong = bg(...BGC.strong) + elephant(130);
/* they ＝ 兩 個 小朋友 一起
 * 2026-12-07 老師：學生 看 ↑↓ 箭頭 以為 是 Stand up.／Sit down. ➜ 高／矮 不 用 箭頭：
 *   小朋友 整個 人 等比 放大／縮小（腳 在 地上，不會 像 蹲 下）＋後面 一面 身高 牆（刻度）＋頭頂 一條 虛線 對到 牆 上 的 高度；
 *   高 ＝ 頭 快 碰到 天花板；矮 ＝ 頭 只 到 牆 的 下面，旁邊 一張 桌子 比 他們 還 高 一點。 */
const sk = (x, s, o) => `<g transform="translate(${x},112) scale(${s}) translate(${-x},-112)">${kid(x, o)}</g>`;
const wall = (top, hx1, hx2) => { let t = `<rect x="86" y="6" width="28" height="106" rx="4" fill="#FFFDF2" stroke="#C9A64A" stroke-width="1.6"/>`;
  for (let y = 12; y < 112; y += 8) t += `<path d="M86,${y} h${(y - 12) % 16 ? 6 : 11} M114,${y} h${(y - 12) % 16 ? -6 : -11}" stroke="#C9A64A" stroke-width="1.4"/>`;
  return t + `<rect class="fbar" x="97" y="${top}" width="6" height="${112 - top}" rx="3" fill="${top < 50 ? '#2EE59D' : '#FFA23A'}"/><path d="M${hx1},${top} H${hx2}" stroke="${top < 50 ? '#00A862' : '#F07B00'}" stroke-width="2.4" stroke-dasharray="5 4"/>`; };
const GO = { strong: { w: 1.3, arm: 'flex', face: 'happy' }, thin: { w: .42, face: 'smile' } };
const BOY = { shirt: '#2E86DE' }, GIRL = { g: 1, shirt: '#E84393', hair: '#5B3A1E' };
/* 高：等比 放大 1.35（頭頂 約 y 14）*/
SCENE.theyTall = bg(...BGC.tall) + `<rect x="0" y="0" width="200" height="6" fill="#9CCFB2"/>` + wall(14, 40, 160) + sk(56, 1.35, Object.assign({ face: 'happy' }, BOY)) + sk(144, 1.35, Object.assign({ face: 'happy' }, GIRL));
/* 矮：等比 縮小 .62（頭頂 約 y 68）＋旁邊 的 小 桌子 比較 高 */
SCENE.theyShort = bg(...BGC.short) + wall(68, 40, 160) + `<rect x="14" y="62" width="34" height="5" rx="2" fill="#A1673A"/><rect x="17" y="67" width="4" height="45" fill="#A1673A"/><rect x="41" y="67" width="4" height="45" fill="#A1673A"/><rect x="22" y="50" width="12" height="12" rx="2" fill="#FFB74D"/>` +
  sk(66, .62, Object.assign({ face: 'smile' }, BOY)) + sk(140, .62, Object.assign({ face: 'smile' }, GIRL));
['strong', 'thin'].forEach(a => {
  const o = GO[a];
  let s = bg(...BGC[a]) + kid(66, Object.assign({}, BOY, o)) + kid(134, Object.assign({}, GIRL, o));
  if (a === 'thin') s += A.tape(66, 88) + A.tape(134, 88);   /* 老師：→ ← 箭頭 看不懂 ➜ 腰 上 捲尺 */
  if (a === 'strong') s += `<path class="fsp" d="M28,40 l-6,-4 M172,40 l6,-4 M100,30 v-8" stroke="#FFB300" stroke-width="3" stroke-linecap="round"/>`;
  SCENE['they' + a[0].toUpperCase() + a.slice(1)] = s; });
const CSS = `.scv .fwag{animation:fwag .5s ease-in-out infinite alternate;transform-origin:0 0;transform-box:fill-box}@keyframes fwag{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
.scv .fup2{animation:fup2 2.4s ease-in-out infinite}@keyframes fup2{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}`;
/* 中文 標籤（老師看板 題庫 用）*/
const LABEL = { itCute: '🐶 可愛 的 小狗', itTall: '🦒 高 的 長頸鹿', itShort: '🐶 矮 的 小狗', itStrong: '🐘 強壯 的 大象', theyTall: '👦👧 兩個 都 高', theyShort: '👦👧 兩個 都 矮', theyStrong: '👦👧 兩個 都 強壯', theyThin: '👦👧 兩個 都 瘦',
  tallB: '👦 高 的 男生', shortB: '👦 矮 的 男生', strongB: '👦 強壯 的 男生', thinB: '👦 瘦 的 男生', tallG: '👧 高 的 女生', shortG: '👧 矮 的 女生', strongG: '👧 強壯 的 女生', thinG: '👧 瘦 的 女生' };
module.exports = { SCENE: Object.assign({}, A.SCENE, SCENE), CSS: A.CSS + CSS, LABEL };
