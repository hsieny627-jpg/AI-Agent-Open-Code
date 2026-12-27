/* phonics/_abc.js — 2026-12-09 第九十二次：🔤 字母 的 聲音 A～Z（44 音 練習 路線 最 前面，老師：母音 ㄝ 家族 之前 先 學）
 * 每 個 字母：L 字母、k 聲音（_snd.js 的 代號；q ＝ k＋w、x ＝ k＋s）、au 單獨 的 聲音、cf 聲音 容易 搞混 的 字母（🔵 進階 一定 出 一個）、
 *   w 字首 是 這個 字母 的 單字 [字, spec, 聲音檔, 中文, 圖示]。
 * 字 的 來源（都 是 電腦 聽寫 檢查 過 的 美式 女聲）：au/<碼> ＝ phonics/_qwords.json（Zipf≧3.8、電腦 聽寫 聽 對）；az_<字> ＝ 從 g3mid/audio/w 複製（三年級 複習 用 的 單字 0.92 倍速）。
 * 🔒 老師（第九十二次）：相似 音 一定 要 清楚 好 分，避免 爭議 ➜ 聲音 一樣 的 c／k（都 是 ㄎ）、q（ㄎㄨ）、x（ㄎㄙ）永遠 不 一起 當 選項；
 *   異同 題 不 出「字母 不一樣、聲音 一樣」的 一對（cat／kid）。x 開頭 的 常用 字 沒有（x-ray 唸 ㄝㄎㄙ）＝ x 只 考 音素 聽辨，不 考 字首音。
 * 字首音 的 字：只 用 開頭 是 那 個 字母「最 常見 的 聲音」的 字（a ＝ ant 的 ㄝㄚ，不 用 apron；g ＝ gas，不 用 gem）。*/
(function (root) {
  var A = [
    { L: 'a', k: 'ae', au: 's_ae', cf: ['e', 'u', 'o'], w: [['ant', 'a.n.t', 'az_ant', '螞蟻', '🐜'], ['angry', 'a.n=ng|g.r.y=ee', 'az_angry', '生氣的', '😠']] },
    { L: 'b', k: 'b', au: 's_b', cf: ['p', 'd'], w: [['bag', 'b.a.g', 'b-ae-g', '袋子', '👜'], ['bed', 'b.e.d', 'b-eh-d', '床', '🛏️'], ['bus', 'b.u.s', 'b-uh-s', '公車', '🚌'], ['box', 'b.o.x', 'az_box', '盒子', '📦']] },
    { L: 'c', k: 'k', au: 's_k', cf: ['g'], w: [['cat', 'c.a.t', 'k-ae-t', '貓', '🐱'], ['cap', 'c.a.p', 'k-ae-p', '帽子', '🧢'], ['cup', 'c.u.p', 'k-uh-p', '杯子', '🥤'], ['can', 'c.a.n', 'k-ae-n', '罐子；會', '🥫']] },
    { L: 'd', k: 'd', au: 's_d', cf: ['t', 'b'], w: [['dog', 'd.o.g', 'd-aa-g', '狗', '🐶'], ['dad', 'd.a.d', 'd-ae-d', '爸爸', '👨'], ['dig', 'd.i.g', 'd-ih-g', '挖', '⛏️'], ['dot', 'd.o.t', 'd-aa-t', '點', '⚫']] },
    { L: 'e', k: 'eh', au: 's_eh', cf: ['i', 'a'], w: [['egg', 'e.gg', 'az_egg', '蛋', '🥚']] },
    { L: 'f', k: 'f', au: 's_f', cf: ['v', 'h'], w: [['fan', 'f.a.n', 'f-ae-n', '電風扇', '🪭'], ['fox', 'f.o.x', 'az_fox', '狐狸', '🦊'], ['fish', 'f.i.sh', 'az_fish', '魚', '🐟'], ['fun', 'f.u.n', 'f-uh-n', '好玩', '🎉']] },
    { L: 'g', k: 'g', au: 's_g', cf: ['c', 'k', 'd'], w: [['gas', 'g.a.s', 'g-ae-s', '汽油', '⛽'], ['gum', 'g.u.m', 'g-uh-m', '口香糖', '🍬'], ['gift', 'g.i.f.t', 'az_gift', '禮物', '🎁']] },
    { L: 'h', k: 'h', au: 's_h', cf: ['f'], w: [['hat', 'h.a.t', 'az_hat', '帽子', '👒'], ['hot', 'h.o.t', 'az_hot', '熱的', '🔥'], ['hop', 'h.o.p', 'az_hop', '跳', '🐇']] },
    { L: 'i', k: 'ih', au: 's_ih', cf: ['e'], w: [['insect', 'i.n|s.e.c.t', 'az_insect', '昆蟲', '🐛']] },
    { L: 'j', k: 'j', au: 's_j', cf: ['y', 'z'], w: [['jam', 'j.a.m', 'j-ae-m', '果醬', '🍓'], ['jet', 'j.e.t', 'j-eh-t', '噴射機', '✈️'], ['jump', 'j.u.mp', 'j-uh-mp', '跳', '🤸']] },
    { L: 'k', k: 'k', au: 's_k', cf: ['g'], w: [['kid', 'k.i.d', 'k-ih-d', '小孩', '🧒'], ['king', 'k.i.ng', 'k-ih-ng', '國王', '🤴'], ['kite', 'k.i!=ii.t.e~', 'az_kite', '風箏', '🪁'], ['kit', 'k.i.t', 'k-ih-t', '工具組', '🧰']] },
    { L: 'l', k: 'l', au: 's_l', cf: ['r', 'n'], w: [['leg', 'l.e.g', 'l-eh-g', '腿', '🦵'], ['lip', 'l.i.p', 'l-ih-p', '嘴唇', '👄'], ['log', 'l.o.g', 'l-aa-g', '木頭', '🪵'], ['lid', 'l.i.d', 'l-ih-d', '蓋子', '🫙']] },
    { L: 'm', k: 'm', au: 's_m', cf: ['n'], w: [['map', 'm.a.p', 'm-ae-p', '地圖', '🗺️'], ['man', 'm.a.n', 'm-ae-n', '男人', '👨'], ['mud', 'm.u.d', 'm-uh-d', '泥巴', '🟤']] },
    { L: 'n', k: 'n', au: 's_n', cf: ['m', 'l'], w: [['net', 'n.e.t', 'n-eh-t', '網子', '🥅'], ['nut', 'n.u.t', 'n-uh-t', '堅果', '🥜'], ['nap', 'n.a.p', 'n-ae-p', '午睡', '😴']] },
    { L: 'o', k: 'aa', au: 's_aa', cf: ['u', 'a'], w: [['ox', 'o.x', 'az_ox', '公牛', '🐂']] },
    { L: 'p', k: 'p', au: 's_p', cf: ['b', 't'], w: [['pig', 'p.i.g', 'p-ih-g', '豬', '🐷'], ['pen', 'p.e.n', 'p-eh-n', '筆', '🖊️'], ['pot', 'p.o.t', 'p-aa-t', '鍋子', '🍲'], ['pan', 'p.a.n', 'p-ae-n', '平底鍋', '🍳']] },
    { L: 'q', k: 'kw', au: 's_kw', cf: ['w'], w: [['queen', 'qu.ee.n', 'az_queen', '女王', '👸'], ['quiz', 'qu.i.z', 'az_quiz', '小考', '📝']] },
    { L: 'r', k: 'r', au: 's_r', cf: ['l', 'w'], w: [['red', 'r.e.d', 'r-eh-d', '紅色', '🔴'], ['rat', 'r.a.t', 'r-ae-t', '老鼠', '🐀'], ['run', 'r.u.n', 'r-uh-n', '跑', '🏃']] },
    { L: 's', k: 's', au: 's_s', cf: ['z'], w: [['sun', 's.u.n', 's-uh-n', '太陽', '☀️'], ['six', 's.i.x', 'az_six', '六', '6️⃣'], ['sad', 's.a.d', 's-ae-d', '難過的', '😢'], ['sit', 's.i.t', 's-ih-t', '坐', '🪑']] },
    { L: 't', k: 't', au: 's_t', cf: ['d', 'p'], w: [['ten', 't.e.n', 't-eh-n', '十', '🔟'], ['top', 't.o.p', 't-aa-p', '頂端', '🔝'], ['tag', 't.a.g', 't-ae-g', '標籤', '🏷️']] },
    { L: 'u', k: 'uh', au: 's_uh', cf: ['o', 'a'], w: [['up', 'u.p', 'az_up', '往上', '⬆️']] },
    { L: 'v', k: 'v', au: 's_v', cf: ['f', 'w'], w: [['van', 'v.a.n', 'v-ae-n', '廂型車', '🚐'], ['vet', 'v.e.t', 'v-eh-t', '獸醫', '🩺'], ['vest', 'v.e.s.t', 'az_vest', '背心', '🦺']] },
    { L: 'w', k: 'w', au: 's_w', cf: ['v', 'r'], w: [['web', 'w.e.b', 'w-eh-b', '蜘蛛網', '🕸️'], ['wet', 'w.e.t', 'w-eh-t', '濕的', '💧'], ['win', 'w.i.n', 'w-ih-n', '贏', '🏆']] },
    { L: 'x', k: 'ks', au: 's_x', cf: ['s'], w: [] },
    { L: 'y', k: 'y', au: 's_y', cf: ['j'], w: [['yes', 'y.e.s', 'y-eh-s', '是的', '👍'], ['yet', 'y.e.t', 'y-eh-t', '還（沒）', '⏳'], ['yak', 'y.a.k', 'az_yak', '犛牛', '🐃']] },
    { L: 'z', k: 'z', au: 's_z', cf: ['s'], w: [['zip', 'z.i.p', 'z-ih-p', '拉鍊', '🤐'], ['zoo', 'z.oo=uu', 'z-uu', '動物園', '🦁']] }];
  /* 聲音 一樣（或 包含 同 一個 ㄎ）的 字母：永遠 不 一起 當 選項、不 一起 出 異同 題 */
  var SAME = { c: ['k', 'q', 'x'], k: ['c', 'q', 'x'], q: ['c', 'k', 'x'], x: ['c', 'k', 'q'] };
  var BY = {}; A.forEach(function (x, i) { x.i = i; BY[x.L] = x; });
  /* 全部 的 字（成績 第幾題 ＝ 這 個 位置；只 可以 接 在 後面）*/
  var W = []; A.forEach(function (x) { x.w.forEach(function (w) { W.push({ w: w[0], spec: w[1], au: w[2], zh: w[3], ic: w[4], L: x.L }); }); });
  /* 三組（老師：Aa～Ll、Mm～Zz、Aa～Zz；每組 ① 音素 聽辨 ② 字首音 聽辨 ③ 兩 個 字 的 字首音 異同）*/
  var GR = [
    { id: '1', n: 'Aa～Ll', L: 'abcdefghijkl'.split('') },
    { id: '2', n: 'Mm～Zz', L: 'mnopqrstuvwxyz'.split('') },
    { id: '3', n: 'Aa～Zz', L: 'abcdefghijklmnopqrstuvwxyz'.split('') }];
  var M = { A: A, BY: BY, W: W, GR: GR, SAME: SAME };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.ABC = M;
})(typeof window !== 'undefined' ? window : this);
