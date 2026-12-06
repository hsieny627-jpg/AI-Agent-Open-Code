/* lesson/_flags.js — 國旗（SVG 30✕20，簡化 但 正確 的 顏色 和 位置）
 * 2026-12-06 第七十三次：老師「China 圖示 錯誤」（原本 🐼）➜ 國家 一律 用 國旗（emoji 國旗 在 Windows 是 白框，所以 自己 畫）*/
const st = (cx, cy, r, c, rot) => { rot = rot || 0; let d = ''; for (let k = 0; k < 10; k++) { const a = (rot - 90 + k * 36) * Math.PI / 180, rr = k % 2 ? r * .382 : r;
  d += (k ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(2) + ',' + (cy + rr * Math.sin(a)).toFixed(2); } return '<path d="' + d + 'Z" fill="' + c + '"/>'; };
const H = (cs, w) => { w = w || cs.map(() => 1); const t = w.reduce((a, b) => a + b, 0); let y = 0; return cs.map((c, k) => { const h = 20 * w[k] / t, o = '<rect y="' + y.toFixed(2) + '" width="30" height="' + (h + .05).toFixed(2) + '" fill="' + c + '"/>'; y += h; return o; }).join(''); };
const V = (cs, w) => { w = w || cs.map(() => 1); const t = w.reduce((a, b) => a + b, 0); let x = 0; return cs.map((c, k) => { const ww = 30 * w[k] / t, o = '<rect x="' + x.toFixed(2) + '" width="' + (ww + .05).toFixed(2) + '" height="20" fill="' + c + '"/>'; x += ww; return o; }).join(''); };
const UJ = (s) => '<g transform="scale(' + s + ')"><rect width="30" height="20" fill="#012169"/><path d="M0,0L30,20M30,0L0,20" stroke="#FFF" stroke-width="4"/><path d="M0,0L30,20M30,0L0,20" stroke="#C8102E" stroke-width="1.6"/><path d="M15,0V20M0,10H30" stroke="#FFF" stroke-width="6"/><path d="M15,0V20M0,10H30" stroke="#C8102E" stroke-width="3.4"/></g>';
const F = {
  America: (() => { let o = ''; for (let k = 0; k < 13; k++) o += '<rect y="' + (k * 20 / 13).toFixed(2) + '" width="30" height="' + (20 / 13 + .05).toFixed(2) + '" fill="' + (k % 2 ? '#FFF' : '#B22234') + '"/>';
    o += '<rect width="12" height="10.77" fill="#3C3B6E"/>'; for (let r = 0; r < 5; r++) for (let c = 0; c < 6 - (r % 2); c++) o += '<circle cx="' + (1.1 + c * 2 + (r % 2)).toFixed(1) + '" cy="' + (1.2 + r * 2.1).toFixed(1) + '" r=".45" fill="#FFF"/>'; return o; })(),
  China: '<rect width="30" height="20" fill="#EE1C25"/>' + st(5, 5, 3, '#FFFF00') + st(10, 2, 1, '#FFFF00', 23) + st(12, 4, 1, '#FFFF00', 45) + st(12, 7, 1, '#FFFF00', 70) + st(10, 9, 1, '#FFFF00', 20),
  England: '<rect width="30" height="20" fill="#FFF"/><rect x="13" width="4" height="20" fill="#CE1124"/><rect y="8" width="30" height="4" fill="#CE1124"/>',
  France: V(['#0055A4', '#FFF', '#EF4135']),
  India: H(['#FF9933', '#FFF', '#138808']) + '<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".55"/><circle cx="15" cy="10" r=".55" fill="#000080"/>' +
    Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return '<line x1="15" y1="10" x2="' + (15 + 2.6 * Math.cos(a)).toFixed(2) + '" y2="' + (10 + 2.6 * Math.sin(a)).toFixed(2) + '" stroke="#000080" stroke-width=".25"/>'; }).join(''),
  Germany: H(['#000', '#DD0000', '#FFCE00']),
  Japan: '<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',
  Mexico: V(['#006847', '#FFF', '#CE1126']) + '<ellipse cx="15" cy="10.3" rx="2.4" ry="2.6" fill="#8C5A2B"/><path d="M12.8,12.4Q15,14.2 17.2,12.4" stroke="#3E8A3A" stroke-width=".7" fill="none"/>',
  Canada: V(['#D52B1E', '#FFF', '#D52B1E'], [1, 2, 1]) + '<path d="M15,4.2L15.9,6.1L17.4,5.4L16.9,8.6L18.8,6.8L19.2,8L21,7.7L20.3,9.8L21.2,10.3L17.6,13L17.9,14.2L15.3,13.8L15.3,16.4H14.7L14.7,13.8L12.1,14.2L12.4,13L8.8,10.3L9.7,9.8L9,7.7L10.8,8L11.2,6.8L13.1,8.6L12.6,5.4L14.1,6.1Z" fill="#D52B1E"/>',
  Italy: V(['#009246', '#FFF', '#CE2B37']),
  Taiwan: '<rect width="30" height="20" fill="#FE0000"/><rect width="15" height="10" fill="#000095"/>' + (() => { let d = ''; for (let k = 0; k < 24; k++) { const a = (k * 15 - 90) * Math.PI / 180, r = k % 2 ? 2.4 : 4; d += (k ? 'L' : 'M') + (7.5 + r * Math.cos(a)).toFixed(2) + ',' + (5 + r * Math.sin(a)).toFixed(2); } return '<path d="' + d + 'Z" fill="#FFF"/>'; })() + '<circle cx="7.5" cy="5" r="2.1" fill="#000095"/><circle cx="7.5" cy="5" r="1.75" fill="#FFF"/>',
  Egypt: H(['#CE1126', '#FFF', '#000']) + '<circle cx="15" cy="10" r="1.8" fill="#C09300"/>',
  Israel: '<rect width="30" height="20" fill="#FFF"/><rect y="2" width="30" height="3" fill="#0038B8"/><rect y="15" width="30" height="3" fill="#0038B8"/><path d="M15,6.4L18.1,11.8H11.9ZM15,13.6L11.9,8.2H18.1Z" fill="none" stroke="#0038B8" stroke-width=".8"/>',
  Russia: H(['#FFF', '#0039A6', '#D52B1E']),
  Vietnam: '<rect width="30" height="20" fill="#DA251D"/>' + st(15, 10.4, 5.2, '#FFFF00'),
  Australia: '<rect width="30" height="20" fill="#012169"/>' + UJ(.5) + st(7.5, 15.5, 2.2, '#FFF') + st(22.5, 16.5, 1.2, '#FFF') + st(19, 9, 1.2, '#FFF') + st(22.5, 3.5, 1.2, '#FFF') + st(26, 8, 1.2, '#FFF'),
  Spain: H(['#AA151B', '#F1BF00', '#AA151B'], [1, 2, 1]),
  Brazil: '<rect width="30" height="20" fill="#009C3B"/><path d="M15,2L28,10L15,18L2,10Z" fill="#FFDF00"/><circle cx="15" cy="10" r="4.2" fill="#002776"/><path d="M11,9.2Q15,8 19,10.6" stroke="#FFF" stroke-width=".7" fill="none"/>',
  Ireland: V(['#169B62', '#FFF', '#FF883E']),
  Turkey: '<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/>' + st(17.3, 10, 2.3, '#FFF', -18),
  Korea: '<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="5" fill="#CD2E3A"/><path d="M10,10A5,5 0 0 0 20,10A2.5,2.5 0 0 0 15,10A2.5,2.5 0 0 1 10,10Z" fill="#0047A0"/>' +
    [[5.5, 4.5, 33.7], [24.5, 4.5, -33.7], [5.5, 15.5, -33.7], [24.5, 15.5, 33.7]].map(q => '<g transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')"><rect x="' + (q[0] - 2.5) + '" y="' + (q[1] - 2) + '" width="5" height=".9" fill="#000"/><rect x="' + (q[0] - 2.5) + '" y="' + (q[1] - .45) + '" width="5" height=".9" fill="#000"/><rect x="' + (q[0] - 2.5) + '" y="' + (q[1] + 1.1) + '" width="5" height=".9" fill="#000"/></g>').join(''),
  'the Philippines': H(['#0038A8', '#CE1126']) + '<path d="M0,0L17.3,10L0,20Z" fill="#FFF"/><circle cx="5.7" cy="10" r="2" fill="#FCD116"/>' + st(1.6, 2.6, .8, '#FCD116') + st(1.6, 17.4, .8, '#FCD116') + st(14.5, 10, .8, '#FCD116'),
  Greece: (() => { let o = ''; for (let k = 0; k < 9; k++) o += '<rect y="' + (k * 20 / 9).toFixed(2) + '" width="30" height="' + (20 / 9 + .05).toFixed(2) + '" fill="' + (k % 2 ? '#FFF' : '#0D5EAF') + '"/>'; return o + '<rect width="11.1" height="11.1" fill="#0D5EAF"/><rect x="4.44" width="2.22" height="11.1" fill="#FFF"/><rect y="4.44" width="11.1" height="2.22" fill="#FFF"/>'; })(),
  Argentina: H(['#74ACDF', '#FFF', '#74ACDF']) + '<circle cx="15" cy="10" r="1.9" fill="#F6B40E"/>',
  Sweden: '<rect width="30" height="20" fill="#006AA7"/><rect x="9" width="4" height="20" fill="#FECC00"/><rect y="8" width="30" height="4" fill="#FECC00"/>',
  Indonesia: H(['#CE1126', '#FFF']),
  Thailand: H(['#A51931', '#F4F5F8', '#2D2A4A', '#F4F5F8', '#A51931'], [1, 1, 2, 1, 1]),
  Singapore: H(['#EF3340', '#FFF']) + '<circle cx="6" cy="5" r="3.3" fill="#FFF"/><circle cx="7.3" cy="5" r="3.3" fill="#EF3340"/>' + [[9.5, 2.8], [11.4, 4.2], [10.7, 6.5], [8.3, 6.5], [7.6, 4.2]].map(q => st(q[0], q[1], .75, '#FFF')).join(''),
  'New Zealand': '<rect width="30" height="20" fill="#012169"/>' + UJ(.5) + [[22.5, 16, 1.4], [19.5, 9, 1.2], [22.5, 3.8, 1.2], [26, 8, 1.1]].map(q => st(q[0], q[1], q[2] + .4, '#FFF') + st(q[0], q[1], q[2], '#C8102E')).join('')
};
const flag = n => F[n] ? '<svg class="flg" viewBox="0 0 30 20" aria-hidden="true">' + F[n] + '</svg>' : null;
module.exports = { flag, F };
