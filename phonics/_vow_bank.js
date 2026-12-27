/* phonics/_vow_bank.js — ⭐ 母音 25 題闖關的題庫（2026-12-27 第一百五十次；老師訊息 100、106～109）
 * 目標（訊息 109）：母音 ➜ 三個字母的字 ➜ 課本單字；看到課本單字會唸、聽到單字知道母音是哪個字母。
 * 照動畫的 5 組分 5 關（第 4 關 ＝ 母音家族：ㄝ、一、ㄨ、ㄜ、ㄚ、其他；順序照網站原本的 44 音、老師「44 音 - 母音 教學」簡報、蕭文乾博士「臺灣雙語注音符號表」，三份的先後一樣，訊息 108、110、111），每一關 20 題；第 1 次玩 ＝ 每關 5 題，一共 25 題；第 2 次以後 10 題（先出上次答錯的那幾題的類似題）。
 * 🔒 題號 ＝ 第幾個，上線以後固定，新的題目只可以接在後面（老師看板存的是題號）。o[0] 一定是正確答案（畫面上會洗牌）。
 * ot：L 字母、T 聲音方塊（注音／KK／IPA 跟著上面的按鈕）、W 英文字（WD 裡面的字）、P 英文字（沒學過的字，不放中文）
 * au ＝ 題目要唸的（聽力題）；say ＝ 公布答案唸的；sp ＝ 公布答案的字（寫法跟 _map.js parse 一樣）；{ai} ＝ 這裡放聲音方塊；hl ＝ 要看的字母（第幾個開始、幾個字）
 * 🔒 聽力題（ls ln mv mp rw wr fm）：不放圖、不放中文、不用學過的字（老師 2026-12-25）。課本單字填母音（fb）是拼字題，有圖和中文。 */
(function (root) {
  var A = [], ST = ['母音的名字和聲音', '三個字母的字', '課本單字：看母音的後面', '母音家族', '自己會用'];
  function add(st, k, o) { o.id = A.length; o.st = st; o.k = k; A.push(o); }
  var N = { a: 'ai', e: 'ee', i: 'ii', o: 'oa', u: 'yu' }, S = { a: 'ae', e: 'eh', i: 'ih', o: 'aa', u: 'uh' };
  var NS = function (l) { return l + ' 的名字是 {' + N[l] + '}，聲音是 {' + S[l] + '}'; }, CV = function (l) { return '後面是子音 ➜ ' + l + ' 唸「聲音」{' + S[l] + '}'; },
    ME = function (l) { return '最後有 e ➜ ' + l + ' 唸「名字」{' + N[l] + '}，e 不發音'; }, TM = function (l) { return '兩個母音在一起 ➜ ' + l + ' 唸「名字」{' + N[l] + '}'; }, OP = function (l) { return l + ' 在最後 ➜ 唸「名字」{' + N[l] + '}'; },
    RR = function (l, t) { return '後面是 r ➜ ' + l + ' 一起唸 {' + t + '}'; }, YY = 'y 在最後 ➜ 唸 {ee}', LL = 'a 後面是 ll ➜ 唸 {ao}', OO = '兩個 o 在一起 ➜ 唸 {uu}', NG = 'o 後面是 ng ➜ 唸 {ao}';
  /* 字：[寫法, 聲音檔, 中文, 圖]。課本單字的寫法 ＝ _map.js CHAIN（老師改過的那一份）*/
  var WD = { sad: ['s.a.d', 'bk_sad', '難過的', '😢'], yes: ['y.e.s', 'bk_yes', '是的', '✅'], not: ['n.o.t', 'bk_not', '不是', '🚫'], cat: ['c.a.t', 'bk_cat', '貓', '🐱'], thin: ['th.i.n', 'bk_thin', '瘦的', ''], fish: ['f.i.sh', 'bk_fish', '魚', '🐟'], dog: ['d.o.g', 'bk_dog', '狗', '🐶'], rabbit: ['r.a|bb.i.t', 'bk_rabbit', '兔子', '🐰'], kitchen: ['k.i|tch.e=ah.n', 'bk_kitchen', '廚房', '🍳'],
    he: ['h.e!=ee', 'bk_he', '他', '👦'], she: ['sh.e!=ee', 'bk_she', '她', '👧'], no: ['n.o!=oa', 'bk_no', '不', '❌'], happy: ['h.a|pp.y', 'bk_happy', '快樂的', '😄'], angry: ['a.n=ng|gr.y', 'bk_angry', '生氣的', '😠'], tired: ['t.i!=ii.r=rr.e~.d', 'bk_tired', '疲累的', '🥱'],
    bird: ['b.ir.d', 'bk_bird', '鳥', '🐦'], turtle: ['t.ur|t.le=el', 'bk_turtle', '烏龜', '🐢'], short: ['sh.or.t', 'bk_short', '矮的', ''], where: ['wh.e=eh.r=rr.e~', 'bk_where', '在哪裡', '❓'],
    tall: ['t.a=ao.ll', 'bk_tall', '高的', ''], strong: ['str.o=ao.ng', 'bk_strong', '強壯的', '💪'], room: ['r.oo.m', 'bk_room', '房間', '🏠'], bedroom: ['b.e.d|r.oo.m', 'bk_bedroom', '臥室', '🛏️'], bathroom: ['b.a.th|r.oo.m', 'bk_bathroom', '浴室', '🛁'],
    cake: ['c.a!=ai.k.e~', 'w_cake', '蛋糕', '🍰'], car: ['c.ar', 'w_car', '汽車', '🚗'], ball: ['b.a=ao.ll', 'w_ball', '球', '⚽'], rain: ['r.ai!.n', 'w_rain', '雨', '🌧️'], day: ['d.ay!', 'w_day', '一天', '☀️'], name: ['n.a!=ai.m.e~', 'n-ai-m', '名字', '📛'], park: ['p.ar.k', 'p-ar-k', '公園', '🏞️'], hat: ['h.a.t', 'az_hat', '帽子', '🎩'],
    bed: ['b.e.d', 'b-eh-d', '床', '🛏️'], her: ['h.er', 'x_her', '她的', '👧'], ten: ['t.e.n', 't-eh-n', '十', '🔟'], bee: ['b.ee!', 'b-ee', '蜜蜂', '🐝'], tea: ['t.ea!', 't-ee', '茶', '🍵'], red: ['r.e.d', 'r-eh-d', '紅色', '🔴'], pen: ['p.e.n', 'p-eh-n', '筆', '🖊️'], hen: ['h.e.n', 'h-eh-n', '母雞', '🐔'],
    bike: ['b.i!=ii.k.e~', 'b-ii-k', '腳踏車', '🚲'], kite: ['k.i!=ii.t.e~', 'az_kite', '風箏', '🪁'], pig: ['p.i.g', 'p-ih-g', '豬', '🐷'], six: ['s.i.x', 'az_six', '六', '6️⃣'], big: ['b.i.g', 'b-ih-g', '大的', '🐘'], girl: ['g.ir.l', 'cx_girl', '女孩', '👧'], hi: ['h.i!=ii', 'h-ii', '嗨', '👋'],
    nose: ['n.o!=oa.s=z.e~', 'n-oa-z', '鼻子', '👃'], boat: ['b.oa!.t', 'b-oa-t', '船', '⛵'], go: ['g.o!=oa', 'cx_go', '去', '🏃'], hot: ['h.o.t', 'az_hot', '熱的', '🥵'], box: ['b.o.x', 'az_box', '箱子', '📦'], fork: ['f.or.k', 'cx_fork', '叉子', '🍴'],
    cute: ['c.u!=yu.t.e~', 'k-yu-t', '可愛的', '🥰'], cup: ['c.u.p', 'k-uh-p', '杯子', '🥤'], bus: ['b.u.s', 'b-uh-s', '公車', '🚌'], nurse: ['n.ur.s.e~', 'cx_nurse', '護士', '👩‍⚕️'],
    cow: ['c.ow=ou', 'x_cow', '牛', '🐮'], house: ['h.ou.s.e~', 'h-ou-s', '房子', '🏠'], book: ['b.oo=oo.k', 'b-oo-k', '書', '📖'], good: ['g.oo=oo.d', 'x_good', '好的', '👍'], snow: ['sn.ow!', 'sn-oa', '雪', '❄️'], my: ['m.y=ii', 'm-ii', '我的', '🙋'], boy: ['b.oy', 'b-oy', '男孩', '👦'], toy: ['t.oy', 't-oy', '玩具', '🧸'] };
  /* ══ 第 1 關 20 題：聽聲音 5、聽名字 5、看字母選聲音 5、哪一個是母音 5（最難分的 a／e、e／i、o／u 儘量不放一起）══ */
  [['a', 'i', 'o', 'u'], ['e', 'o', 'u', 'i'], ['i', 'a', 'o', 'u'], ['o', 'a', 'e', 'i'], ['u', 'a', 'e', 'i']].forEach(function (o) { add(1, 'ls', { q: '聽聲音：是哪一個字母？', au: 's_' + S[o[0]], ot: 'L', o: o, say: 's_' + S[o[0]], sp: o[0], why: NS(o[0]) }); });
  [['a', 'o', 'i', 'u'], ['e', 'u', 'o', 'i'], ['i', 'e', 'a', 'u'], ['o', 'i', 'a', 'e'], ['u', 'e', 'o', 'a']].forEach(function (o) { add(1, 'ln', { q: '聽名字：是哪一個字母？', au: 's_' + N[o[0]], ot: 'L', o: o, say: 's_' + N[o[0]], sp: o[0] + '!=' + N[o[0]], why: NS(o[0]) }); });
  [['a', 'ai', 'ih', 'uh'], ['e', 'ee', 'aa', 'uh'], ['i', 'ii', 'ae', 'aa'], ['o', 'oa', 'eh', 'ih'], ['u', 'yu', 'ih', 'ae']].forEach(function (o) { var l = o[0]; add(1, 'sl', { q: l + ' 的「聲音」是哪一個？', big: l, ot: 'T', o: [S[l]].concat(o.slice(1)), say: 's_' + S[l], sp: l, why: NS(l) }); });
  [['a', 'b', 'd', 'g'], ['e', 'c', 's', 'z'], ['i', 'l', 't', 'j'], ['o', 'c', 'q', 'g'], ['u', 'n', 'v', 'w']].forEach(function (o) { add(1, 'vw', { q: '哪一個是母音字母？', ot: 'L', o: o, say: 's_' + N[o[0]], sp: o[0] + '!=' + N[o[0]], why: '母音字母只有 5 個：a e i o u' }); });
  /* ══ 第 2 關 20 題：聽沒學過的字，中間是哪一個母音 10；看字，中間的母音是什麼聲音 10 ══ */
  [['l.a.d', 'l-ae-d', 'a', ['i', 'o', 'u'], '小伙子'], ['w.a.g', 'w-ae-g', 'a', ['e', 'i', 'o'], '搖（尾巴）'], ['h.e.m', 'h-eh-m', 'e', ['a', 'o', 'u'], '裙襬'], ['g=j.e.m', 'j-eh-m', 'e', ['i', 'a', 'o'], '寶石'], ['r.i.b', 'r-ih-b', 'i', ['o', 'a', 'u'], '肋骨'], ['d.i.m', 'd-ih-m', 'i', ['e', 'u', 'a'], '昏暗的'], ['j.o.t', 'j-aa-t', 'o', ['i', 'e', 'a'], '快速寫下'], ['n.o.d', 'n-aa-d', 'o', ['e', 'u', 'i'], '點頭'], ['m.u.d', 'm-uh-d', 'u', ['a', 'i', 'e'], '泥巴'], ['j.u.g', 'j-uh-g', 'u', ['o', 'i', 'e'], '水壺']]
    .forEach(function (x) { add(2, 'mv', { q: '聽這個字：中間是哪一個母音？', au: x[1], ot: 'L', o: [x[2]].concat(x[3]), say: x[1], sp: x[0], zh: x[4], why: CV(x[2]) }); });
  [['d.a.p', 'd-ae-p', 'a', ['ai', 'ih', 'aa']], ['n.e.x', 'n-eh-ks', 'e', ['ee', 'uh', 'ii']], ['j.i.k', 'j-ih-k', 'i', ['ii', 'ae', 'oa']], ['m.o.l', 'm-aa-l', 'o', ['oa', 'ih', 'eh']], ['h.u.v', 'h-uh-v', 'u', ['yu', 'eh', 'ii']], ['b.a.x', 'b-ae-ks', 'a', ['ai', 'eh', 'uh']], ['t.e.b', 't-eh-b', 'e', ['ee', 'ae', 'ih']], ['l.i.g', 'l-ih-g', 'i', ['ii', 'eh', 'ee']], ['f.o.m', 'f-aa-m', 'o', ['oa', 'uh', 'ae']], ['d.u.t', 'd-uh-t', 'u', ['yu', 'aa', 'ae']]]
    .forEach(function (x) { add(2, 'fs', { q: '中間的 ' + x[2] + '，是什麼聲音？', sub: '練習用的字', word: x[0], hl: [1, 1], ot: 'T', o: [S[x[2]]].concat(x[3]), say: x[1], sp: x[0], why: CV(x[2]) }); });
  /* 課本單字：這個母音是什麼聲音（tx）、哪一個字的母音唸名字（nm）、課本單字填母音（fb）*/
  function tx(st, w, i, n, o, why) { var L = WD[w]; add(st, 'tx', { q: w + ' 的 ' + w.slice(i, i + n) + '，是什麼聲音？', word: L[0], w: w, hl: [i, n], ot: 'T', o: o, say: L[1], sp: L[0], zh: L[2], why: why }); }
  function fb(st, w, i, o, why) { var L = WD[w]; add(st, 'fb', { q: '聽聽看：少了哪一個？', au: L[1], w: w, gap: [i, o[0].length], ot: 'L', o: o, say: L[1], sp: L[0], zh: L[2], why: why }); }
  function nm(st, l, o, why) { var L = WD[o[0]]; add(st, 'nm', { q: '哪一個字的 ' + l + '，唸自己的「名字」？', l: l, ot: 'W', o: o, say: L[1], sp: L[0], zh: L[2], why: why }); }
  /* ══ 第 3 關 20 題：課本單字的母音是什麼聲音 12、哪一個唸名字 4、聽沒學過的字 4 ══ */
  tx(3, 'sad', 1, 1, ['ae', 'ai', 'ar', 'ao'], CV('a')); tx(3, 'yes', 1, 1, ['eh', 'ee', 'er', 'ae'], CV('e')); tx(3, 'fish', 1, 1, ['ih', 'ii', 'er', 'ee'], CV('i'));
  tx(3, 'he', 1, 1, ['ee', 'eh', 'er', 'ai'], OP('e')); tx(3, 'no', 1, 1, ['oa', 'aa', 'or', 'uh'], OP('o')); tx(3, 'tired', 1, 1, ['ii', 'ih', 'er', 'ee'], ME('i')); tx(3, 'happy', 4, 1, ['ee', 'ii', 'ih', 'ae'], YY);
  tx(3, 'bird', 1, 2, ['er', 'ih', 'or', 'ar'], RR('ir', 'er')); tx(3, 'short', 2, 2, ['or', 'aa', 'ar', 'er'], RR('or', 'or')); tx(3, 'turtle', 1, 2, ['er', 'uh', 'ar', 'or'], RR('ur', 'er')); tx(3, 'tall', 1, 1, ['ao', 'ae', 'ai', 'ar'], LL); tx(3, 'bedroom', 4, 2, ['uu', 'aa', 'oa', 'uh'], OO);
  nm(3, 'e', ['she', 'yes', 'her', 'bedroom'], OP('e')); nm(3, 'o', ['no', 'not', 'short', 'dog'], OP('o')); nm(3, 'i', ['tired', 'fish', 'bird', 'thin'], ME('i')); nm(3, 'a', ['cake', 'cat', 'car', 'tall'], ME('a'));
  [['c.a!=ai.p.e~', 'k-ai-p', ['cape', 'cap', 'cup', 'cop'], '披風', ME('a')], ['n.o!=oa.t.e~', 'n-oa-t', ['note', 'not', 'nut', 'net'], '筆記', ME('o')], ['b.ur.n', 'b-er-n', ['burn', 'bun', 'barn', 'born'], '燃燒', RR('ur', 'er')], ['c.ar.d', 'k-ar-d', ['card', 'cord', 'curd', 'cod'], '卡片', RR('ar', 'ar')]]
    .forEach(function (x) { add(3, 'mp', { q: '聽到哪一個字？', au: x[1], ot: 'P', o: x[2], say: x[1], sp: x[0], zh: x[3], why: x[4] }); });
  /* ══ 第 4 關 20 題：聽聲音，是家族裡的哪一個 6；哪一個字的母音聲音一樣 8；哪一種寫法也唸這個聲音 6 ══ */
  [['ai', 'eh', 'ae', 'ou', 'cake', 'a_e、ai、ay 都唸 {ai}'], ['ae', 'eh', 'ai', 'ou', 'cat', 'cat、sad 的 a 唸 {ae}'], ['ou', 'ae', 'ai', 'eh', 'cow', 'ow 和 ou 都可以唸 {ou}'], ['ih', 'ee', 'yu', 'uu', 'fish', 'fish、thin 的 i 唸 {ih}'], ['oa', 'uh', 'er', 'uu', 'no', 'o、o_e、oa、ow 都可以唸 {oa}'], ['ar', 'aa', 'er', 'or', 'car', 'a 後面是 r ➜ 唸 {ar}']]
    .forEach(function (x) { var L = WD[x[4]]; add(4, 'fm', { q: '聽聲音：是哪一個？', au: 's_' + x[0], ot: 'T', o: x.slice(0, 4), say: L[1], sp: L[0], w: x[4], zh: L[2], why: x[5] }); });
  [['cake', 'rain', 'cat', 'car', 'tall', TM('a')], ['sad', 'happy', 'cake', 'tall', 'car', CV('a')], ['cow', 'house', 'no', 'room', 'short', 'ou 和 ow 都可以唸 {ou}'], ['fish', 'kitchen', 'bike', 'bird', 'tired', CV('i')], ['book', 'good', 'room', 'no', 'not', 'book 和 good 的 oo 唸 {oo}；room 的 oo 唸 {uu}'], ['no', 'boat', 'not', 'short', 'room', TM('o')], ['bird', 'turtle', 'fish', 'bike', 'short', 'er ir ur 都唸 {er}'], ['she', 'happy', 'bed', 'bike', 'dog', YY]]
    .forEach(function (x) { var L = WD[x[1]]; add(4, 'ss', { q: '哪一個字，也有 ' + x[0] + ' 的母音聲音？', cmp: x[0], ot: 'W', o: x.slice(1, 5), say: L[1], sp: L[0], zh: L[2], why: x[5] }); });
  [['ai', 'ay', 'oy', 'ow', 'ar', 'day', 'a_e、ai、ay 都唸 {ai}'], ['ou', 'ou', 'oa', 'oo', 'or', 'house', 'ou 和 ow 都可以唸 {ou}'], ['oa', 'oa', 'oo', 'or', 'ar', 'boat', 'o_e、oa、ow 都可以唸 {oa}'], ['er', 'ur', 'or', 'ar', 'oo', 'turtle', 'er ir ur 都唸 {er}'], ['ee', 'ea', 'ai', 'oa', 'ou', 'tea', 'ee 和 ea 都可以唸 {ee}'], ['oo', 'oo', 'oa', 'or', 'ou', 'good', 'good、book 的 oo 唸 {oo}']]
    .forEach(function (x) { var L = WD[x[5]]; add(4, 'sw', { q: '哪一種寫法，唸這個聲音？', tile: x[0], ot: 'L', o: x.slice(1, 5), say: L[1], sp: L[0], w: x[5], zh: L[2], why: x[6] }); });
  /* ══ 第 5 關 20 題：同一個字母，哪一個唸得不一樣 4；課本單字填母音 8；沒學過的字 6；聽沒學過的字 2 ══ */
  [['a', 'tall', 'sad', 'cat', 'happy', LL], ['i', 'tired', 'fish', 'thin', 'kitchen', ME('i')], ['e', 'he', 'yes', 'bedroom', 'ten', OP('e')], ['o', 'no', 'not', 'box', 'hot', OP('o')]]
    .forEach(function (x) { var L = WD[x[1]]; add(5, 'dm', { q: '哪一個字的 ' + x[0] + '，唸得不一樣？', l: x[0], ot: 'W', o: x.slice(1, 5), say: L[1], sp: L[0], zh: L[2], why: x[5] }); });
  fb(5, 'sad', 1, ['a', 'o', 'i', 'u'], CV('a')); fb(5, 'not', 1, ['o', 'i', 'e', 'a'], CV('o')); fb(5, 'thin', 2, ['i', 'a', 'o', 'u'], CV('i')); fb(5, 'yes', 1, ['e', 'o', 'u', 'a'], CV('e'));
  fb(5, 'bird', 1, ['ir', 'or', 'ar', 'oo'], RR('ir', 'er')); fb(5, 'short', 2, ['or', 'ar', 'ir', 'oo'], RR('or', 'or')); fb(5, 'turtle', 1, ['ur', 'or', 'ar', 'oo'], RR('ur', 'er')); fb(5, 'room', 1, ['oo', 'o', 'or', 'a'], OO);
  [['h.i!=ii.k.e~', 'h-ii-k', 'i', 1, 1, ['ii', 'ih', 'ee', 'ai'], '健行', ME('i')], ['l.a!=ai.k.e~', 'l-ai-k', 'a', 1, 1, ['ai', 'ae', 'ar', 'ao'], '湖', ME('a')], ['m.o.p', 'm-aa-p', 'o', 1, 1, ['aa', 'oa', 'or', 'uh'], '拖把', CV('o')], ['c.or.n', 'k-or-n', 'or', 1, 2, ['or', 'aa', 'oa', 'ar'], '玉米', RR('or', 'or')], ['m.u.g', 'm-uh-g', 'u', 1, 1, ['uh', 'yu', 'er', 'aa'], '馬克杯', CV('u')], ['s.oa!.p', 's-oa-p', 'oa', 1, 2, ['oa', 'aa', 'ao', 'ae'], '肥皂', TM('o')]]
    .forEach(function (x) { add(5, 'nw', { q: '沒學過的字：' + x[2] + ' 是什麼聲音？', word: x[0], hl: [x[3], x[4]], ot: 'T', o: x[5], say: x[1], sp: x[0], zh: x[6], why: x[7] }); });
  [['r.o!=oa.p.e~', 'r-oa-p', ['rope', 'rap', 'rip', 'ripe'], '繩子', ME('o')], ['r.i!=ii.d.e~', 'r-ii-d', ['ride', 'rid', 'red', 'road'], '騎', ME('i')]]
    .forEach(function (x) { add(5, 'wr', { q: '聽到哪一個字？', au: x[1], ot: 'P', o: x[2], say: x[1], sp: x[0], zh: x[3], why: x[4] }); });
  /* 每一關 5 題要哪幾種（第 1 次玩）*/
  var MIX = { 1: ['ls', 'ln', 'sl', 'sl', 'vw'], 2: ['fs', 'mv', 'fs', 'mv', 'fs|mv'], 3: ['tx', 'tx', 'nm', 'tx', 'mp'], 4: ['fm', 'ss', 'sw', 'ss', 'fm|sw'], 5: ['dm', 'fb', 'nw', 'fb', 'nw|wr'] };
  var B = { all: A, st: ST, W: WD, N: N, S: S, MIX: MIX };
  if (typeof module !== 'undefined' && module.exports) module.exports = B; else root.VQB = B;
})(typeof window !== 'undefined' ? window : this);
