/* review2/_art.js — 四年級 Review 2 About My Pet 的 圖（2026-12-07 第七十九次，預覽）
 * 全部 SVG＋大 emoji（iPad、教室 觸控 螢幕 一樣 清楚）；畫面 上 沒有 英文 字（不 提示 答案）。
 *   p_<寵物>              ＝ 寵物 自己
 *   lk_<寵物>_<東西>      ＝ 寵物 ❤ 東西（喜歡）
 *   cn_<寵物>_<動作>      ＝ 寵物 在 做 動作（會）
 *   sx_<寵物>_b／_g       ＝ 寵物 戴 藍色 👦 牌（男生 ➜ His／He）／粉紅 👧 牌（女生 ➜ Her／She）
 *   co_<顏色>             ＝ 那個 顏色 的 小 寵物 剪影 */
const PET = { cat: '🐱', dog: '🐶', fish: '🐟', turtle: '🐢', bird: '🐦', rabbit: '🐰', puppy: '🐶', kitten: '🐱', hamster: '🐹', parrot: '🦜', goldfish: '🐠', frog: '🐸',
  duck: '🦆', mouse: '🐭', lizard: '🦎', hedgehog: '🦔', pony: '🐴', snake: '🐍',
  /* 第八十六次：新 動物 10（guinea pig 天竺鼠 沒有 emoji ➜ 🐹；解鎖 以後 看 真的 照片 分得 出來）*/
  panda: '🐼', penguin: '🐧', koala: '🐨', dolphin: '🐬', unicorn: '🦄', chick: '🐥', piglet: '🐷', lamb: '🐑', goat: '🐐', 'guinea pig': '🐹',
  /* 第一百二十二次 ＋20 */
  bunny: '🐰', horse: '🐎', pig: '🐖', cow: '🐄', chicken: '🐔', monkey: '🐵', tiger: '🐯', lion: '🦁', giraffe: '🦒', zebra: '🦓',
  bear: '🐻', fox: '🦊', dragon: '🐉', dinosaur: '🦖', squirrel: '🐿️', shark: '🦈', whale: '🐳', crab: '🦀', snail: '🐌', butterfly: '🦋' };
const LK = { fish: '🐟', balls: '⚽', apples: '🍎', bugs: '🐛', 'yo-yos': '🪀', carrots: '🥕', bones: '🦴', cookies: '🍪', bananas: '🍌', eggs: '🥚', boxes: '📦', seeds: '🌻', worms: '🪱', cheese: '🧀', milk: '🥛', grass: '🌿',
  strawberries: '🍓', music: '🎵', books: '📚', 'stuffed animals': '🧸', basketball: '🏀', soccer: '🥅', comics: '💥', TV: '📺', dogs: '🐕', cats: '🐈',
  socks: '🧦', hugs: '🤗', toys: '🧩', flowers: '🌸', leaves: '🍃', watermelon: '🍉', corn: '🌽', shoes: '👟', baths: '🛁', peanuts: '🥜',
  oranges: '🍊', grapes: '🍇', tomatoes: '🍅', pumpkins: '🎃', nuts: '🌰', rice: '🍚', water: '💧', bread: '🍞', trees: '🌳', parks: '🏞️',
  stars: '⭐', rain: '🌧️', snow: '❄️', walks: '🚶', naps: '😴', games: '🎮', songs: '🎶', friends: '👫', kids: '🧒', kites: '🪁' };
const CN = { sing: '🎤', read: '📖', draw: '✏️', write: '✍️', dance: '💃', swim: '🌊', run: '💨', jump: '⤴️', fly: '☁️', climb: '🌳', hop: '🐾', dig: '🕳️', talk: '💬', roll: '🔄', 'play ball': '⚽', play: '🎈',
  'play basketball': '🏀', 'play soccer': '🥅', 'play the piano': '🎹', 'play the drums': '🥁', 'play the guitar': '🎸', 'do taekwondo': '🥋', 'speak English': '🔤',
  'do magic tricks': '🎩', 'play tag': '👉', cook: '🍳', skate: '🛹', surf: '🏄', ski: '⛷️', spin: '🌀', wave: '👋', smile: '😊', clap: '👏', catch: '🥎', 'shake hands': '🤝', sit: '🪑',
  walk: '🚶', kick: '🦵', throw: '🤾', hide: '🙈', hug: '🤗', kiss: '😘', wink: '😉', bow: '🙇', paint: '🎨', count: '🔢',
  fetch: '🎾', bark: '🔊', roar: '🦁', 'run fast': '⚡', 'jump high': '⬆️', 'ride a bike': '🚲', 'fly a kite': '🪁', 'jump rope': '🤸', 'play baseball': '⚾', 'play badminton': '🏸' };
const COL = { red: '#E53935', blue: '#1E88E5', green: '#43A047', yellow: '#FDD835', purple: '#8E24AA', orange: '#FB8C00', pink: '#F48FB1', black: '#222', white: '#FAFAFA', brown: '#8D5524', gray: '#9E9E9E', gold: '#D4AF37', silver: '#C0C0C0' };
const bg = (c1, c2) => `<rect x="0" y="0" width="200" height="130" rx="12" fill="${c1}"/><rect x="0" y="108" width="200" height="22" rx="0" fill="${c2}"/>`;
const em = (e, x, y, s, cls) => `<text class="${cls || ''}" x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central">${e}</text>`;
const heart = (x, y) => `<path class="r2h" d="M${x},${y + 8} C${x - 16},${y - 4} ${x - 8},${y - 16} ${x},${y - 7} C${x + 8},${y - 16} ${x + 16},${y - 4} ${x},${y + 8}Z" fill="#FF4D79"/>`;
const SCENE = {}, LABEL = {};
Object.keys(PET).forEach(p => {
  SCENE['p_' + p] = bg('#EAF6FF', '#CDE6C7') + em(PET[p], 100, 66, 76, 'r2b'); LABEL['p_' + p] = PET[p] + ' ' + p;
  Object.keys(LK).forEach(k => { SCENE['lk_' + p + '_' + k] = bg('#FFF1F5', '#F6D5DF') + em(PET[p], 52, 68, 66, 'r2b') + heart(100, 52) + em(LK[k], 150, 68, 54, 'r2s'); LABEL['lk_' + p + '_' + k] = PET[p] + '❤' + LK[k]; });
  Object.keys(CN).forEach(k => { SCENE['cn_' + p + '_' + k] = bg('#FFF8E1', '#EADBA8') + em(PET[p], 80, 70, 68, 'r2b') + em(CN[k], 148, 44, 46, 'r2s'); LABEL['cn_' + p + '_' + k] = PET[p] + ' ' + CN[k]; });
  [['b', '#1E88E5', '👦'], ['g', '#EC407A', '👧']].forEach(([s, c, e]) => { SCENE['sx_' + p + '_' + s] = bg('#F3F0FF', '#DAD3F5') + em(PET[p], 86, 68, 74, 'r2b') +
    `<circle cx="150" cy="40" r="25" fill="${c}" stroke="#fff" stroke-width="4"/>` + em(e, 150, 41, 30); LABEL['sx_' + p + '_' + s] = PET[p] + (s === 'b' ? ' 👦 男生' : ' 👧 女生'); });
});
Object.keys(COL).forEach(c => { SCENE['co_' + c] = bg('#F7F7F7', '#E2E2E2') +
  `<g class="r2b"><ellipse cx="100" cy="78" rx="44" ry="26" fill="${COL[c]}" stroke="#555" stroke-width="2"/><circle cx="62" cy="52" r="20" fill="${COL[c]}" stroke="#555" stroke-width="2"/>` +
  `<path d="M48,38 l-4,-16 l14,8Z M72,36 l6,-15 l4,16Z" fill="${COL[c]}" stroke="#555" stroke-width="2"/><circle cx="56" cy="50" r="3" fill="${c === 'black' ? '#fff' : '#222'}"/><circle cx="68" cy="50" r="3" fill="${c === 'black' ? '#fff' : '#222'}"/>` +
  `<path d="M140,74 q22,-6 18,-30" stroke="${COL[c]}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`; LABEL['co_' + c] = '🎨 ' + c; });
const CSS = '.r2b{animation:r2b 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 90%}@keyframes r2b{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
  '.r2h{animation:r2h 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes r2h{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}' +
  '.r2s{animation:r2s 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes r2s{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}';
module.exports = { SCENE, CSS, LABEL, PET, LK, CN, COL };
