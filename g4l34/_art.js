/* g4l34/_art.js — 四年級 第三、四課 自己 畫 的 圖（2026-12-03 第七十一次；SVG 200✕130，圖 上 不 寫 字 ＝ 題目 全 英文、意思 用 圖）
 * 習作、課本 的 照片／插圖 是 出版社 的，不 放 進 網站；這裡 全部 是 網站 自己 畫 的。
 *   r_<房間>_<人>  ＝ 一間 房間（大 家具）＋ 那個 人 站 在 裡面
 *   h_<房間>       ＝ 房子 五間（上面 三間、下面 兩間），那一間 金框
 *   pt_<寵物>      ＝ 小朋友 抱著 寵物（＋❤）＝ Yes, I do. / I have a ___.
 *   px_<問的>_<養的> ＝ 想 的 雲 裡 是「問 的 寵物」打 ❌、手上 抱著「真的 養 的」＝ No, I don’t. I have a ___.
 *   pq_<寵物>      ＝ 小朋友 想著 那隻 寵物＋❓（問：Do you have a ___?） */
const ROOM = { bath: ['bathroom', '#E1F5FE', '#B3E5FC', ['🛁', '🚿', '🧴']], bed: ['bedroom', '#F3E5F5', '#D1C4E9', ['🛏️', '🧸', '💡']],
  kit: ['kitchen', '#FFF8E1', '#FFE0B2', ['🍳', '🥘', '🔪']], din: ['dining room', '#FBE9E7', '#D7CCC8', ['🍽️', '🪑', '🍲']], liv: ['living room', '#E8F5E9', '#C8E6C9', ['🛋️', '📺', '🪴']] };
const WHO = { I: '🙋', B: '👦', G: '👧', mom: '👩', dad: '👨', gma: '👵', gpa: '👴' };
const PET = { bird: '🐦', rabbit: '🐰', turtle: '🐢', cat: '🐱', dog: '🐶', fish: '🐟' };
const E = (x, y, s, e, c) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central"${c ? ` class="${c}"` : ''}>${e}</text>`;
function room(k, w) {
  const [, wall, floor, f] = ROOM[k];
  let s = `<rect width="200" height="130" fill="${wall}"/><rect y="96" width="200" height="34" fill="${floor}"/><rect x="14" y="14" width="40" height="30" rx="4" fill="#fff" stroke="#90A4AE" stroke-width="2"/><line x1="34" y1="14" x2="34" y2="44" stroke="#90A4AE" stroke-width="2"/>`;
  if (k === 'din') s += '<rect x="70" y="80" width="78" height="8" rx="3" fill="#8D6E63"/><rect x="76" y="88" width="6" height="22" fill="#6D4C41"/><rect x="136" y="88" width="6" height="22" fill="#6D4C41"/>';
  s += E(110, 70, 46, f[0]) + E(160, 32, 24, f[1]) + E(72, 104, 20, f[2]);
  if (w) s += E(168, 88, 46, WHO[w]);
  return s;
}
function house(k) {
  const R = [['bath', 28, 38, 46], ['bed', 77, 38, 46], ['kit', 126, 38, 46], ['din', 28, 79, 70], ['liv', 102, 79, 70]];
  let s = '<rect width="200" height="130" fill="#DDF1FF"/><rect y="120" width="200" height="10" fill="#A5D6A7"/><polygon points="16,37 100,4 184,37" fill="#E57373" stroke="#B71C1C" stroke-width="1.5"/><rect x="24" y="35" width="152" height="86" fill="#FFF3E0" stroke="#8D6E63" stroke-width="2"/>';
  R.forEach(([r, x, y, w]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="38" rx="3" fill="#fff" stroke="#BCAAA4" stroke-width="1.2"/>` + E(x + w / 2, y + 19, 20, ROOM[r][3][0]);
    if (r === k) s += `<rect x="${x}" y="${y}" width="${w}" height="38" rx="3" fill="rgba(255,213,74,.35)" stroke="#FFB300" stroke-width="3.2"/>`; });
  return s;
}
const BGP = '<rect width="200" height="130" fill="#E8F5E9"/><rect y="104" width="200" height="26" fill="#A5D6A7"/>';
const CLOUD = (x, y, inner) => `<circle cx="${x - 26}" cy="${y + 30}" r="3.5" fill="#fff" stroke="#B0BEC5"/><circle cx="${x - 17}" cy="${y + 21}" r="5" fill="#fff" stroke="#B0BEC5"/><ellipse cx="${x}" cy="${y}" rx="30" ry="19" fill="#fff" stroke="#B0BEC5" stroke-width="1.6"/>${inner}`;
const pt = p => BGP + E(70, 74, 54, '🙋') + E(122, 84, 40, PET[p]) + E(150, 40, 22, '❤️');
const px = (a, h) => BGP + E(52, 76, 50, '🧒') + E(108, 88, 38, PET[h]) + CLOUD(150, 34, E(150, 34, 26, PET[a]) + `<line x1="132" y1="18" x2="168" y2="50" stroke="#E53935" stroke-width="5" stroke-linecap="round"/><line x1="168" y1="18" x2="132" y2="50" stroke="#E53935" stroke-width="5" stroke-linecap="round"/>`);
const pq = p => BGP + E(60, 76, 52, '🧒') + CLOUD(140, 36, E(132, 36, 28, PET[p]) + E(158, 36, 20, '❓'));
const SCENE = {};
Object.keys(ROOM).forEach(k => { SCENE['h_' + k] = house(k); SCENE['r_' + k] = room(k, ''); Object.keys(WHO).forEach(w => { SCENE['r_' + k + '_' + w] = room(k, w); }); });
Object.keys(PET).forEach(p => { SCENE['pt_' + p] = pt(p); SCENE['pq_' + p] = pq(p); Object.keys(PET).forEach(h => { if (h !== p) SCENE['px_' + p + '_' + h] = px(p, h); }); });
module.exports = { SCENE, ROOM, WHO, PET };
