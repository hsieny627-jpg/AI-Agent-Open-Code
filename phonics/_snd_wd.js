/* phonics/_snd_wd.js — 🔤 44 音動畫：每一種拼法一個「最常見的單字」（2026-12-29 第一百五十次；老師 12/28 訊息 126 第 14 點）
 * 老師原話：「只舉例 BALL， ONG、AW、AU 都沒有列出最常見的單字。…將每一部動畫中的每一種聲音組合 皆必須呈現 : [最常見 單字] 動畫。每一部動畫 : 呈現字母的聲音時，清晰唸一次即可」
 * WD[代號] ＝ [[拼法, 方框寫法, 聲音檔, 字, 中文, 圖], …]；圖：空的 ＝ 用母音站、課本單字那一份（vwPic）；一種拼法一定要有一個字（_map_build.js 會檢查）。
 * 怎麼挑（AI 的做法，等老師看表）：108 課綱參考字彙表裡的字（van 例外：v 開頭的基本字都太長或畫不出來）、看圖就懂、好拼、使用次數多（wordfreq 的 Zipf：Speer 2022 https://doi.org/10.5281/zenodo.7199437）；課本有的字先用。
 * _snd.js 的 x.ex（bade、bod…練習字）照舊留著：遊戲、左右對戰、舊成績還要用。 */
(function (root) {
  var PIC = {
    coin: '<svg viewBox="0 0 120 120"><circle cx="60" cy="65" r="50" fill="#B87A00"/><circle cx="60" cy="58" r="50" fill="#FFC928"/><circle cx="60" cy="58" r="39" fill="none" stroke="#E09A00" stroke-width="6"/><path d="M60 31l8.2 17.4 19 2.4-14 13 3.6 18.8L60 73.4 43.2 82.6l3.6-18.8-14-13 19-2.4z" fill="#FFF3B0"/></svg>',
    aug: '<svg viewBox="0 0 120 120"><rect x="8" y="16" width="104" height="96" rx="12" fill="#fff"/><path d="M8 28a12 12 0 0 1 12-12h80a12 12 0 0 1 12 12v16H8z" fill="#E53935"/><circle cx="34" cy="17" r="7" fill="#8E1B18"/><circle cx="86" cy="17" r="7" fill="#8E1B18"/><text x="60" y="96" font-size="50" font-weight="900" text-anchor="middle" fill="#1B2559">8<tspan font-size="32">月</tspan></text></svg>',
    gar: '<svg viewBox="0 0 120 120"><path d="M10 50 60 18l50 32v60H10z" fill="#9CC3EE"/><path d="M2 54 60 12l58 42-6 9-52-37L8 63z" fill="#B5483A"/><rect x="20" y="58" width="80" height="52" fill="#27324F"/><path d="M20 56h80v8H20zM20 67h80v3H20z" fill="#D5E0F0"/><text x="60" y="107" font-size="48" text-anchor="middle">🚗</text></svg>',
    room: '<svg viewBox="0 0 120 120"><rect x="2" y="8" width="116" height="82" fill="#FCE8C3"/><path d="M2 88h116v26H2z" fill="#C98F5A"/><rect x="16" y="20" width="38" height="36" rx="3" fill="#9AD8FF" stroke="#fff" stroke-width="5"/><path d="M35 20v36M16 38h38" stroke="#fff" stroke-width="3.5"/><rect x="60" y="54" width="50" height="28" rx="8" fill="#5B9BFF"/><rect x="54" y="70" width="62" height="24" rx="7" fill="#2F6BD8"/><path d="M60 94v9M110 94v9" stroke="#6B3F1D" stroke-width="5"/><path d="M22 62h12l6 15H16z" fill="#FFC928"/><path d="M28 77v24M18 102h20" stroke="#6B3F1D" stroke-width="4.5"/></svg>'
  };
  var WD = {
    eh: [['e', 'b.e.d', 'b-eh-d', 'bed', '床', '']],
    ai: [['a_e', 'n.a!=ai.m.e~', 'n-ai-m', 'name', '名字', '@name'], ['ai', 'r.ai!.n', 'w_rain', 'rain', '雨', ''], ['ay', 'd.ay!', 'w_day', 'day', '一天', '']],
    ae: [['a', 'c.a.t', 'bk_cat', 'cat', '貓', '']],
    ou: [['ou', 'h.ou.s.e~', 'h-ou-s', 'house', '房子', ''], ['ow', 'c.ow=ou', 'x_cow', 'cow', '牛', '']],
    ih: [['i', 'f.i.sh', 'bk_fish', 'fish', '魚', '']],
    ee: [['ee', 's.ee!', 's-ee', 'see', '看見', '👀'], ['ea', 'ea!.t', 'sd_eat', 'eat', '吃', '😋🍚'], ['e_e', 'th=dh.e!=ee.s=z.e~', 'sd_these', 'these', '這些', '👉🍎🍎🍎']],
    yu: [['u_e', 'c.u!=yu.t.e~', 'k-yu-t', 'cute', '可愛的', '']],
    uu: [['oo', 'r.oo.m', 'bk_room', 'room', '房間', PIC.room]],
    oo: [['oo', 'b.oo=oo.k', 'b-oo-k', 'book', '書', '']],
    uh: [['u', 'c.u.p', 'k-uh-p', 'cup', '杯子', '']],
    oa: [['o_e', 'h.o!=oa.m.e~', 'h-oa-m', 'home', '家', '🏡'], ['oa', 'b.oa!.t', 'b-oa-t', 'boat', '船', ''], ['ow', 'sn.ow!', 'sn-oa', 'snow', '雪', '']],
    er: [['er', 'h.er', 'x_her', 'her', '她的', '👧🎒'], ['ir', 'b.ir.d', 'bk_bird', 'bird', '鳥', ''], ['ur', 'n.ur.s.e~', 'cx_nurse', 'nurse', '護士', '']],
    ao: [['all', 'b.a=ao.ll', 'w_ball', 'ball', '球', ''], ['ong', 's.o=ao.ng', 'w_song', 'song', '歌', '🎵'], ['aw', 'dr.aw=ao', 'sd_draw', 'draw', '畫畫', '🎨'], ['au', 'au=ao|g.u=ah.st', 'sd_august', 'August', '八月', PIC.aug]],
    oy: [['oi', 'c.oi.n', 'k-oy-n', 'coin', '硬幣', PIC.coin], ['oy', 'b.oy', 'b-oy', 'boy', '男孩', '']],
    or: [['or', 'sh.or.t', 'bk_short', 'short', '矮的', '']],
    aa: [['o', 'h.o.t', 'az_hot', 'hot', '熱的', '']],
    ar: [['ar', 'c.ar', 'w_car', 'car', '汽車', '']],
    ii: [['i_e', 'f.i!=ii.v.e~', 'sd_five', 'five', '五', '5️⃣']],
    air: [['air', 'h.air=air', 'w_c62_hair', 'hair', '頭髮', '💇']],
    ear: [['ear', 'h.ear=ear', 'w_c62_hear', 'hear', '聽見', '👂']],
    b: [['b', 'b.e.d', 'b-eh-d', 'bed', '床', '']], p: [['p', 'p.i.g', 'p-ih-g', 'pig', '豬', '']], m: [['m', 'm.o.m', 'm-aa-m', 'mom', '媽媽', '👩']],
    f: [['f', 'f.i.sh', 'bk_fish', 'fish', '魚', ''], ['ph', 'ph.o!=oa.n.e~', 'w_phone', 'phone', '手機', '📱']], v: [['v', 'v.a.n', 'v-ae-n', 'van', '廂型車', '🚐']],
    d: [['d', 'd.o.g', 'bk_dog', 'dog', '狗', '']], t: [['t', 't.e.n', 't-eh-n', 'ten', '十', '']], n: [['n', 'n.o!=oa', 'bk_no', 'no', '不', '']], l: [['l', 'l.e.g', 'l-eh-g', 'leg', '腿', '🦵']],
    g: [['g', 'g.a!=ai.m.e~', 'g-ai-m', 'game', '遊戲', '🎮']], k: [['c', 'c.a.t', 'bk_cat', 'cat', '貓', ''], ['k', 'k.i.ng', 'k-ih-ng', 'king', '國王', '👑'], ['ck', 'bl.a.ck', 'bl-ae-k', 'black', '黑色', '⬛']],
    h: [['h', 'h.a.t', 'az_hat', 'hat', '帽子', '']], ng: [['ng', 'r.i.ng', 'r-ih-ng', 'ring', '戒指', '💍']],
    s: [['s', 's.u.n', 's-uh-n', 'sun', '太陽', '🌞']], z: [['z', 'z.oo', 'x_zoo', 'zoo', '動物園', '🦁🐘']], th: [['th', 'th.r.ee!', 'sd_three', 'three', '三', '3️⃣']], dh: [['th', 'th=dh.i.s', 'x_this', 'this', '這個', '👉🍎']],
    j: [['j', 'j.o.b', 'j-aa-b', 'job', '工作', '👨‍🍳👩‍⚕️']], ch: [['ch', 'ch.air=air', 'x_chair', 'chair', '椅子', '🪑']], sh: [['sh', 'sh.e!=ee', 'bk_she', 'she', '她', '']],
    zh: [['si', 't.e|l.e=ah|v.i|s=zh.io=ah.n', 'w_c62_television', 'television', '電視', '📺'], ['ge', 'g.a=ah|r.a=aa.g=zh.e~', 'sd_garage', 'garage', '車庫', PIC.gar]],
    r: [['r', 'r.e.d', 'r-eh-d', 'red', '紅色', '']], y: [['y', 'y.e.s', 'bk_yes', 'yes', '是的', '']], w: [['w', 'w.i.n', 'w-ih-n', 'win', '贏', '🏆']],
    /* 🔗 H 家族 */
    Hch: [['ch', 'ch.air=air', 'x_chair', 'chair', '椅子', '🪑'], ['tch', 'k.i|tch.e=ah.n', 'bk_kitchen', 'kitchen', '廚房', '']],
    Hchk: [['ch', 'ch=k.r.i.s.t~|m.a=ah.s', 'w_c113_christmas', 'Christmas', '耶誕節', '🎄']],
    Hsh: [['sh', 'sh.i.p', 'sh-ih-p', 'ship', '大船', '🚢'], ['sh', 'f.i.sh', 'bk_fish', 'fish', '魚', '']],
    Hph: [['ph', 'ph.o!=oa.n.e~', 'w_phone', 'phone', '手機', '📱']],
    Hth: [['th', 'th.i.n', 'bk_thin', 'thin', '瘦的', ''], ['th', 'b.a.th', 'b-ae-th', 'bath', '泡澡', '🛁']],
    Hdh: [['th', 'th=dh.i.s', 'x_this', 'this', '這個', '👉🍎'], ['th', 'm.o=uh|th=dh.er', 'sd_mother', 'mother', '媽媽', '👩']],
    /* 🎭 雙面人：跟 sides 同一個順序 */
    Dl: [['l', 'l.e.g', 'l-eh-g', 'leg', '腿', '🦵'], ['l', 'b.a=ao.ll', 'cx_ball', 'ball', '球', '']], Dm: [['m', 'm.a.p', 'm-ae-p', 'map', '地圖', '🗺️'], ['m', 'r.oo.m', 'bk_room', 'room', '房間', PIC.room]],
    Dn: [['n', 'n.o!=oa', 'bk_no', 'no', '不', ''], ['n', 't.e.n', 't-eh-n', 'ten', '十', '']], Dr: [['r', 'r.e.d', 'r-eh-d', 'red', '紅色', ''], ['r', 'c.ar', 'w_car', 'car', '汽車', '']],
    Dy: [['y', 'y.e.s', 'bk_yes', 'yes', '是的', ''], ['y', 'h.a|pp.y', 'bk_happy', 'happy', '快樂的', ''], ['y', 'm.y=ii', 'w_c112_my', 'my', '我的', '']]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = WD; else root.SNDWD = WD;
})(typeof window !== 'undefined' ? window : this);
