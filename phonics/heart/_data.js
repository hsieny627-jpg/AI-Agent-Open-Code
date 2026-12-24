/* phonics/heart/_data.js — 🎰 拼音拉霸機（第 4 版）的資料；改內容只改這一個檔，再跑 node phonics/heart/_build.js
 * 規格 ＝ phonics/2026-12-24_第一百五十次_學習次第_計畫.md 最上面「〇、第 2 版」。
 * 注音／KK／IPA 全部從 lesson/_zy.js 來（老師審過的雙語注音），這裡不自己寫。只放真的英文字。 */
'use strict';
/* 短母音的字：[中文, 圖]；沒有圖 ＝ ''（看不出來的圖不放） */
const CVC = {
  e: { bed: ['床', '🛏️'], red: ['紅色', '🟥'], pen: ['筆', '🖊️'], ten: ['十', '🔟'], hen: ['母雞', '🐔'], men: ['男人們', '👬'], pet: ['寵物', '🐶'], net: ['網子', '🥅'], jet: ['噴射機', '✈️'], wet: ['濕濕的', '💦'], web: ['蜘蛛網', '🕸️'], leg: ['腿', '🦵'], yes: ['是的', '✅'], beg: ['拜託', '🙏'], get: ['拿到', ''], let: ['讓', ''], set: ['一組', ''],  },
  o: { dog: ['狗', '🐕'], log: ['木頭', '🪵'], fog: ['霧', '🌫️'], jog: ['慢跑', '🏃'], hot: ['熱的', '🔥'], pot: ['鍋子', '🍲'], dot: ['點', '⚫'], not: ['不', '🚫'], got: ['拿到了', ''], top: ['頂端', '🔝'], hop: ['單腳跳', '🦘'], mop: ['拖把', ''], pop: ['砰！', '🎈'], job: ['工作', '💼'], mom: ['媽媽', '👩'], box: ['盒子', '📦'], fox: ['狐狸', '🦊'],  },
  a: { cat: ['貓', '🐱'], bat: ['蝙蝠', '🦇'], hat: ['帽子', '👒'], rat: ['老鼠', '🐀'], mat: ['墊子', ''], sat: ['坐下了', ''], pat: ['輕輕拍', ''], map: ['地圖', '🗺️'], cap: ['棒球帽', '🧢'], nap: ['小睡', '😴'], tap: ['水龍頭', '🚰'], lap: ['大腿上', ''], bag: ['袋子', '👜'], tag: ['標籤', '🏷️'], ham: ['火腿', '🍖'], jam: ['果醬', ''], pan: ['平底鍋', '🍳'], man: ['男人', '👨'], can: ['罐子', '🥫'], van: ['廂型車', '🚐'], fan: ['電風扇', ''], ran: ['跑了', ''], dad: ['爸爸', '👨'], sad: ['難過的', '😢'], mad: ['生氣的', '😠'], bad: ['不好的', '👎'], gas: ['汽油', '⛽'],  },
  i: { pig: ['豬', '🐷'], big: ['大的', '🐘'], dig: ['挖', '⛏️'], wig: ['假髮', ''], sit: ['坐', '🪑'], hit: ['打中', '🎯'], pit: ['大坑', ''], six: ['六', '6️⃣'], fix: ['修理', '🔧'], mix: ['混合', '🥣'], zip: ['拉鍊', '🤐'], lip: ['嘴唇', '👄'], win: ['贏', '🏆'], pin: ['圖釘', '📌'], bin: ['垃圾桶', '🗑️'], fin: ['魚鰭', '🦈'], tin: ['錫罐', ''], kid: ['小孩', '🧒'], him: ['他', '👦'], hip: ['屁股', ''] },
  u: { sun: ['太陽', '☀️'], run: ['跑', '🏃'], fun: ['好玩', '🎉'], bun: ['小圓麵包', '🍞'], cup: ['杯子', '🥤'], pup: ['小狗', '🐶'], bug: ['小蟲', '🐛'], hug: ['擁抱', '🤗'], mug: ['馬克杯', '☕'], rug: ['地毯', ''], nut: ['堅果', '🥜'], cut: ['剪', '✂️'], hut: ['小屋', '🛖'], bus: ['公車', '🚌'],  }
};
/* 25 題的聽力題專用：真的英文字，但是課本、字卡、動畫都沒有教過（老師 2026-12-25：「嚴禁題目的單字是學生已知或熟知的英文單字」，
 * 不然分不出學生是聽出來的，還是背出來的）。build 會檢查：課本、動畫、別的遊戲用過的字不可以放進來；每個字都有電腦聽寫聽對的美式錄音。[中文] 只在答完以後出現 */
const NEWW = {
  e: { wed: '結婚', led: '帶領了', fed: '餵過了', gem: '寶石', hem: '衣服下襬', den: '野獸的洞', peg: '小木釘', vex: '惹惱', pep: '活力', met: '遇見了', yen: '日圓', zen: '禪', hex: '魔咒', yet: '還沒' },
  o: { cod: '鱈魚', nod: '點頭', pod: '豆莢', cog: '齒輪', bog: '泥沼', rot: '腐爛', cot: '小床', jot: '快快寫下', tot: '小小孩', rod: '棍子', hog: '大豬', sob: '大哭', cob: '玉米棒', lob: '高高拋出', bob: '上下漂動' },
  a: { cab: '計程車', dab: '輕輕擦', jab: '戳', lab: '實驗室', tab: '小標籤', pad: '墊子', rag: '抹布', wag: '搖尾巴', sag: '往下垂', ram: '公羊', yam: '山藥', rap: '饒舌歌', sap: '樹汁', zap: '電擊', wax: '蠟', tax: '稅', tan: '曬黑的', lad: '小伙子', nab: '抓住', gap: '缺口' },
  i: { bib: '圍兜', rib: '肋骨', lid: '蓋子', rid: '擺脫', jig: '吉格舞', dim: '昏暗的', rim: '邊緣', din: '吵鬧聲', kin: '親戚', dip: '沾一下', sip: '小口喝', fit: '合身', kit: '工具箱', wit: '機智', lit: '點亮了', hid: '躲起來了', bid: '出價', tip: '尖端' },
  u: { rub: '摩擦', hub: '中心', sub: '潛水艇', dug: '挖過了', jug: '大水壺', lug: '用力拖', pug: '巴哥犬', tug: '用力拉', hum: '哼歌', sum: '總和', yum: '好吃', pun: '雙關語', nun: '修女', jut: '突出來', rut: '車輪印', mud: '泥巴', bud: '花苞' }
};
/* ① 五顆心：e ➜ o ➜ a ➜ i ➜ u ➜ 五顆心一起（老師 12/24：最簡單、一次只學一個母音）
 * base 第一個字、hd 只換頭、ft 只換腳、cmp 只換心（跟學過的比）、rd 你先唸、sp 你先拼、bk 課本裡也有這顆心 */
const TH = [
  { id: 'e', base: 'bed', hd: ['pet', 'net', 'jet', 'wet'], ft: ['wet', 'web'], ft2: ['pet', 'pen'], rd: ['hen', 'red'], sp: ['ten', 'leg'], bk: ['ten', 'yes', 'seven', 'twelve', 'bedroom'] },
  { id: 'o', base: 'hot', hd: ['dog', 'log', 'jog', 'fog'], ft: ['pot', 'pop'], ft2: ['hot', 'hop'], cmp: [['net', 'not'], ['pet', 'pot']], rd: ['box', 'top'], sp: ['mom', 'dot'], bk: ['not', 'mom', 'dog', 'doctor'] },
  { id: 'a', base: 'cat', hd: ['man', 'pan', 'can', 'van'], ft: ['cat', 'cap'], ft2: ['map', 'man'], cmp: [['bed', 'bad'], ['pen', 'pan'], ['men', 'man']], rd: ['bag', 'sad'], sp: ['hat', 'dad'], bk: ['am', 'dad', 'sad', 'happy', 'rabbit'] },
  { id: 'i', base: 'pig', hd: ['big', 'dig', 'wig'], ft: ['pig', 'pin'], ft2: ['sit', 'six'], cmp: [['pen', 'pin'], ['set', 'sit'], ['ten', 'tin']], rd: ['win', 'kid'], sp: ['zip', 'big'], bk: ['in', 'six', 'thin', 'fish', 'sister'] },
  { id: 'u', base: 'sun', hd: ['bug', 'hug', 'mug', 'rug'], ft: ['cup', 'cut'], ft2: ['bug', 'bus'], cmp: [['not', 'nut'], ['hot', 'hut']], rd: ['run', 'bus'], sp: ['cup', 'nut'], bk: ['one', 'mother', 'brother', 'what'], alt: 1 },
  { id: 'all', sets: [['hat', 'hit', 'hot', 'hut'], ['bag', 'beg', 'big', 'bug'], ['pat', 'pet', 'pit', 'pot']], more: [['cat', 'cot', 'cut'], ['fan', 'fin', 'fun'], ['tap', 'tip', 'top'], ['net', 'not', 'nut'], ['bad', 'bed', 'bud'], ['ham', 'him', 'hum'], ['cap', 'cup'], ['map', 'mop'], ['ran', 'run'], ['lap', 'lip'], ['sat', 'set', 'sit'], ['pan', 'pen', 'pin'], ['dog', 'dig', 'dug'], ['hop', 'hip'], ['jog', 'jug'], ['ten', 'tan', 'tin']], rd: ['bus', 'fox'], sp: ['big', 'hug'] }
];
/* ── 📘 課本單字 ──
 * 規則：代號 ➜ [短標籤, 答錯的時候說的一句話]；@ ＝ 那一格的字母。🔒 每一句都講看得到、聽得到的，不寫比喻（老師 12/25：看不懂） */
const RULE = {
  a_e: ['a＿e', '最後的 e 不發音，a 唸它的名字'], i_e: ['i＿e', '最後的 e 不發音，i 唸它的名字'], oe: ['e', 'e 在最後面，唸它的名字'], oo_: ['o', 'o 在最後面，唸它的名字'], ii: ['i', '這個 i 唸它的名字'], ld: ['o', 'o 後面有 ld，唸它的名字'],
  y1: ['y', 'y 在最後面，唸 ㄞ'], y2: ['y', 'y 在最後面，唸 一'], ow: ['ow', 'o、w 兩個字母，合起來唸一個聲音'], ar: ['ar', 'a 後面有 r，a 唸 ㄚ'], or: ['or', 'o 後面有 r，o 唸 ㄛ'], our: ['our', 'o 唸 ㄛ，u 不發音'], er: ['er', 'er 在最後面，e 唸 ㄜ'], or8: ['or', 'or 在最後面，o 唸 ㄜ，跟 er 一樣'], ir: ['ir', 'i 後面有 r，i 唸 ㄜ'], ur: ['ur', 'u 後面有 r，u 唸 ㄜ'],
  ee: ['ee', 'e、e 兩個字母，合起來唸一個聲音'], ea: ['ea', 'e、a 兩個字母，合起來唸一個聲音'], ear: ['ear', 'ea 後面有 r，兩個字母唸一個聲音'], ere: ['ere', 'e 後面有 r，唸 ㄝ；最後的 e 不發音'], oo: ['oo', 'o、o 兩個字母，合起來唸 ㄨ'], o2: ['oo', 'o、o 兩個字母，這裡唸短短的'], eigh: ['eigh', '四個字母，合起來唸一個聲音'], ou: ['ou', 'o 不發音，u 唸 ㄨ'], all: ['all', 'a 後面有 ll，a 唸 ㄛ'],
  ng: ['ng', 'n、g 兩個字母，合起來唸一個聲音'], ing: ['ing', 'n、g 兩個字母，合起來唸一個聲音'], ong: ['ong', 'o 唸 ㄛ；n、g 合起來唸一個聲音'], sh: ['sh', 's、h 兩個字母，合起來唸一個聲音'], th: ['th', 't、h 兩個字母，合起來唸一個聲音'], ch: ['ch', 'c、h 兩個字母，合起來唸一個聲音'], tch: ['tch', 't 不發音，ch 合起來唸一個聲音'], dbl: ['@', '兩個一樣的字母，只唸一次'],
  sz: ['s', 's 在這裡唸 z'], ve: ['ve', 'v 唸聲音，後面的 e 不發音'], e0: ['e', '最後面的 e 不發音'], wh: ['wh', 'w 唸聲音，h 不發音'], w0: ['w', 'w 不發音'], ouu: ['o', 'o 在這裡唸 ㄨ'], ouh: ['o', 'o 在這裡唸 ㄜ'], auh: ['a', 'a 在這裡唸 ㄜ'], aaa: ['a', 'a 在這裡唸 ㄚ'], uuu: ['u', 'u 在這裡唸 ㄨ'], one: ['o', 'o 在這裡唸兩個聲音：ㄨㄜ'], nng: ['n', 'n 後面有 @，唸 ㄥ'],
  sw: ['e', '這個 e 唸輕輕的 ㄜ'], sw1: ['e', '這個 e 唸輕輕的'], le: ['le', 'l 唸聲音，最後的 e 不發音']
};
/* 每一課：字: [中文, 圖, 要記的地方 [[從第幾格, 到第幾格, 規則]…], 音節（· 分開；一個音節不寫）] */
const LES = [
  { id: 'g31', g: 3, l: 1, t: 'What’s your name?', w: { is: ['是', '', [[1, 1, 'sz']]], my: ['我的', '🙋', [[1, 1, 'y1']]], name: ['名字', '📛', [[1, 3, 'a_e']]], you: ['你', '👉', [[1, 2, 'ou']]], your: ['你的', '', [[1, 3, 'our']]], what: ['什麼', '❓', [[1, 1, 'wh'], [2, 2, 'auh']]] } },
  { id: 'g32', g: 3, l: 2, t: 'How old are you?', w: { ten: ['十', '🔟', []], six: ['六', '6️⃣', []], seven: ['七', '7️⃣', [[3, 3, 'sw']], 'se·ven'], twelve: ['十二', '🕛', [[5, 5, 've']]], five: ['五', '5️⃣', [[1, 3, 'i_e']]], nine: ['九', '9️⃣', [[1, 3, 'i_e']]], eight: ['八', '8️⃣', [[0, 0, 'eigh']]], four: ['四', '4️⃣', [[1, 2, 'or']]], how: ['多麼', '', [[1, 1, 'ow']]], old: ['老的；…歲', '👴', [[0, 0, 'ld']]], three: ['三', '3️⃣', [[0, 0, 'th'], [2, 2, 'ee']]], eleven: ['十一', '🕚', [[0, 0, 'sw1'], [4, 4, 'sw']], 'e·le·ven'], are: ['是', '', [[0, 1, 'ar'], [2, 2, 'e0']]], years: ['年；歲', '🎂', [[1, 2, 'ear'], [3, 3, 'sz']]], two: ['二', '2️⃣', [[1, 1, 'w0'], [2, 2, 'ouu']]], one: ['一', '1️⃣', [[0, 0, 'one'], [2, 2, 'e0']]] } },
  { id: 'g33', g: 3, l: 3, t: 'I’m tall.', w: { am: ['是', '', []], thin: ['瘦的', '', [[0, 0, 'th']]], he: ['他', '👦', [[1, 1, 'oe']]], tall: ['高的', '🦒', [[1, 2, 'all']]], strong: ['強壯的', '💪', [[3, 4, 'ong']]], she: ['她', '👧', [[0, 0, 'sh'], [1, 1, 'oe']]], short: ['矮的', '', [[0, 0, 'sh'], [1, 2, 'or']]] } },
  { id: 'g34', g: 3, l: 4, t: 'Are you happy?', w: { sad: ['難過的', '😢', []], yes: ['是的', '✅', []], not: ['不', '🚫', []], no: ['不', '❌', [[1, 1, 'oo_']]], tired: ['累的', '😫', [[1, 3, 'i_e']]], happy: ['快樂的', '😀', [[2, 2, 'dbl'], [3, 3, 'y2']], 'ha·ppy'], angry: ['生氣的', '😡', [[1, 1, 'nng'], [4, 4, 'y2']], 'an·gry'] } },
  { id: 'g41', g: 4, l: 1, t: 'Who’s he?', w: { dad: ['爸爸', '👨', []], mom: ['媽媽', '👩', []], sister: ['姊姊；妹妹', '👧', [[4, 5, 'er']], 'sis·ter'], who: ['誰', '❓', [[0, 0, 'w0'], [2, 2, 'ouu']]], father: ['爸爸', '👨', [[1, 1, 'aaa'], [2, 2, 'th'], [3, 4, 'er']], 'fa·ther'], mother: ['媽媽', '👩', [[1, 1, 'ouh'], [2, 2, 'th'], [3, 4, 'er']], 'mo·ther'], brother: ['哥哥；弟弟', '👦', [[2, 2, 'ouh'], [3, 3, 'th'], [4, 5, 'er']], 'bro·ther'], grandfather: ['爺爺；外公', '👴', [[6, 6, 'aaa'], [7, 7, 'th'], [8, 9, 'er']], 'grand·fa·ther'], grandmother: ['奶奶；外婆', '👵', [[6, 6, 'ouh'], [7, 7, 'th'], [8, 9, 'er']], 'grand·mo·ther'] } },
  { id: 'g42', g: 4, l: 2, t: 'Is he a teacher?', w: { cook: ['廚師', '👨‍🍳', [[1, 1, 'o2']]], doctor: ['醫生', '👩‍⚕️', [[4, 5, 'or8']], 'doc·tor'], farmer: ['農夫', '👨‍🌾', [[1, 2, 'ar'], [4, 5, 'er']], 'far·mer'], nurse: ['護士', '🩺', [[1, 2, 'ur'], [4, 4, 'e0']]], student: ['學生', '🧑‍🎓', [[2, 2, 'uuu'], [4, 4, 'sw']], 'stu·dent'], teacher: ['老師', '👩‍🏫', [[1, 1, 'ea'], [2, 2, 'ch'], [3, 4, 'er']], 'tea·cher'] } },
  { id: 'g43', g: 4, l: 3, t: 'Where are you?', w: { in: ['在…裡面', '📥', []], room: ['房間', '🚪', [[1, 1, 'oo']]], bedroom: ['臥室', '🛏️', [[4, 4, 'oo']], 'bed·room'], living: ['生活的', '🛋️', [[3, 4, 'ing']], 'li·ving'], bathroom: ['浴室', '🛁', [[2, 2, 'th'], [4, 4, 'oo']], 'bath·room'], dining: ['吃飯的', '🍽️', [[1, 1, 'ii'], [3, 4, 'ing']], 'di·ning'], the: ['這個', '', [[0, 0, 'th'], [1, 1, 'sw']]], where: ['哪裡', '🔍', [[1, 1, 'wh'], [2, 4, 'ere']]], kitchen: ['廚房', '🍳', [[2, 3, 'tch'], [4, 4, 'sw']], 'ki·tchen'] } },
  { id: 'g44', g: 4, l: 4, t: 'Do you have a pet?', w: { cat: ['貓', '🐱', []], dog: ['狗', '🐕', []], have: ['有', '', [[3, 3, 've']]], fish: ['魚', '🐟', [[2, 2, 'sh']]], rabbit: ['兔子', '🐰', [[2, 2, 'dbl']], 'ra·bbit'], bird: ['鳥', '🐦', [[1, 2, 'ir']]], do: ['做', '', [[1, 1, 'ouu']]], turtle: ['烏龜', '🐢', [[1, 2, 'ur'], [4, 5, 'le']], 'tur·tle'] } }
];
/* ── 課本單字的動畫：一次只教一塊，每一塊三步（老師 12/25）：① 教那一塊 ➜ ② 找一樣的字 ➜ ③ 換學生拼 ──
 * ez ＝ 前面學過母音就會拼的字；join ＝ 兩個字合成一個長的字；其他 ＝ 一塊：
 *   p 哪幾個字母（＿ ＝ 中間隔一個子音；c ＝ 直接指定第幾格）、at 補一句位置、w 這一課的字、x 別的、也有錄音的字、t 換學生拼的字、o 另外兩塊（錯的）
 * build 會檢查：每個字真的有那一塊、而且那一塊的聲音全部一樣（所以「都唸 ＿」一定是真的）。 */
const ST = {
  g31: [
    { p: 'y$', at: '在最後面', w: ['my'], x: ['fly', 'cry', 'why'], t: ['my'], o: ['i', 'e'] },
    { p: 'a_e', w: ['name'], x: ['game', 'cake', 'make'], t: ['name'], o: ['i_e', 'o_e'] },
    { p: 'ou', w: ['you'], t: ['you'], o: ['ee', 'ow'] },
    { p: 'our$', w: ['your'], x: ['four'], t: ['your'], o: ['ar', 'ir'] },
    { p: 's$', w: ['is'], x: ['his', 'dogs'], t: ['is'], o: ['t', 'n'] },
    { p: 'wh', w: ['what'], x: ['when', 'where', 'why'], t: ['what'], o: ['th', 'sh'] },
    { p: 'a', w: ['what'], x: ['was'], t: ['what'], o: ['o', 'i'] }],
  g32: [
    { ez: ['ten', 'six'] },
    { p: 'i_e', w: ['five', 'nine'], x: ['like', 'bike'], t: ['nine', 'five'], o: ['a_e', 'o_e'] },
    { p: 'ee', w: ['three'], x: ['tree', 'green', 'sleep'], t: ['three'], o: ['oo', 'ow'] },
    { p: 'th', w: ['three'], x: ['thin', 'thank'], t: ['three'], o: ['t', 'f'] },
    { p: 'ow', w: ['how'], x: ['now', 'cow', 'brown'], t: ['how'], o: ['oo', 'ee'] },
    { p: 'old', w: ['old'], x: ['cold', 'gold'], t: ['old', 'cold'], o: ['all', 'ing'] },
    { p: 'our$', w: ['four'], x: ['your'], t: ['four'], o: ['ar', 'ir'] },
    { p: 'ar', w: ['are'], x: ['star', 'park', 'art'], t: ['are'], o: ['or', 'ir'] },
    { p: 'ear', w: ['years'], x: ['dear'], t: ['years'], o: ['ar', 'or'] },
    { p: 'en$', at: '在最後面，輕輕唸', w: ['seven', 'eleven'], x: ['chicken'], t: ['seven', 'eleven'], o: ['ing', 'er'] },
    { p: 've$', at: '在最後面', w: ['twelve', 'five'], x: ['give', 'love'], t: ['twelve'], o: ['le', 'ng'] },
    { p: 'eigh', w: ['eight'], t: ['eight'], o: ['igh', 'ee'] },
    { p: 'wo', w: ['two'], t: ['two'], o: ['ow', 'ee'] },
    { p: '^o', w: ['one'], t: ['one'], o: ['a', 'i'] }],
  g33: [
    { ez: ['am'] },
    { p: 'th', w: ['thin'], x: ['three', 'thank', 'think'], t: ['thin'], o: ['sh', 't'] },
    { p: 'sh', w: ['she', 'short'], x: ['fish', 'ship', 'shop'], t: ['she', 'short'], o: ['ch', 't'] },
    { p: 'e$', at: '在最後面', w: ['he', 'she'], x: ['me', 'we'], t: ['he', 'she'], o: ['a', 'o'] },
    { p: 'all', w: ['tall'], x: ['ball', 'small', 'fall'], t: ['tall'], o: ['old', 'ing'] },
    { p: 'ong', w: ['strong'], x: ['long', 'song'], t: ['strong'], o: ['ing', 'or'] },
    { p: 'or', w: ['short'], x: ['fork', 'corn', 'horse'], t: ['short'], o: ['ar', 'ir'] }],
  g34: [
    { ez: ['sad', 'yes', 'not'] },
    { p: 'o$', at: '在最後面', w: ['no'], x: ['go', 'so'], t: ['no'], o: ['e', 'i'] },
    { p: 'y$', at: '在最後面', w: ['happy', 'angry'], x: ['funny', 'sunny', 'candy'], t: ['happy', 'angry'], o: ['o', 'a'] },
    { dbl: 1, p: '(.)\\1', w: ['happy'], x: ['funny', 'rabbit', 'puppy'], t: ['happy'], o: ['sh', 'l'] },
    { p: 'n(?=g)', at: '後面有 g', w: ['angry'], x: ['hungry'], t: ['angry'], o: ['m', 'l'] },
    { p: 'i_e', w: ['tired'], x: ['nine', 'five'], t: ['tired'], o: ['a_e', 'o_e'] }],
  g41: [
    { ez: ['dad', 'mom'] },
    { p: 'er$', at: '在最後面', w: ['sister', 'father', 'mother', 'brother', 'grandfather', 'grandmother'], t: ['sister', 'mother'], o: ['ar', 'ee'] },
    { p: 'th', w: ['father', 'mother', 'brother'], t: ['father', 'brother'], o: ['sh', 'ch'] },
    { c: { mother: [1], brother: [2], love: [1], son: [1] }, w: ['mother', 'brother'], x: ['love', 'son'], t: ['mother', 'brother'], o: ['a', 'ee'] },
    { p: 'a(?=th)', w: ['father'], t: ['father'], o: ['i', 'ee'] },
    { join: [['grand', 'father', 'grandfather'], ['grand', 'mother', 'grandmother']] },
    { p: 'o$', at: '在最後面', w: ['who'], x: ['two', 'do'], t: ['who'], o: ['e', 'a'] }],
  g42: [
    { p: 'er$', at: '在最後面', w: ['teacher', 'farmer'], x: ['sister', 'father'], t: ['teacher', 'farmer'], o: ['ar', 'ee'] },
    { p: 'ar', w: ['farmer'], x: ['star', 'park', 'art'], t: ['farmer'], o: ['or', 'ir'] },
    { p: 'ea', w: ['teacher'], x: ['eat', 'tea', 'read'], t: ['teacher'], o: ['oo', 'ow'] },
    { p: 'ch', w: ['teacher'], x: ['beach', 'much', 'chicken'], t: ['teacher'], o: ['sh', 'th'] },
    { p: 'or$', at: '在最後面', w: ['doctor'], t: ['doctor'], o: ['ar', 'ee'] },
    { p: 'ur', w: ['nurse'], x: ['purple', 'turtle'], t: ['nurse'], o: ['ar', 'or'] },
    { p: 'oo', w: ['cook'], x: ['book', 'look', 'good'], t: ['cook'], o: ['ee', 'ow'] },
    { p: 'u', w: ['student'], x: ['blue'], t: ['student'], o: ['o', 'a'] }],
  g43: [
    { ez: ['in'] },
    { p: 'oo', w: ['room'], x: ['food', 'moon', 'zoo'], t: ['room'], o: ['ee', 'ow'] },
    { join: [['bed', 'room', 'bedroom'], ['bath', 'room', 'bathroom']] },
    { p: 'th', w: ['bathroom'], x: ['math', 'three'], t: ['bathroom'], o: ['sh', 'ch'] },
    { p: 'ing$', at: '在最後面', w: ['living', 'dining'], x: ['sing', 'king'], t: ['living', 'dining'], o: ['ong', 'er'] },
    { c: { dining: [1], tiger: [1], lion: [1] }, w: ['dining'], x: ['tiger', 'lion'], t: ['dining'], o: ['a', 'e'] },
    { p: 'wh', w: ['where'], x: ['what', 'when'], t: ['where'], o: ['th', 'sh'] },
    { p: 'ere$', at: '在最後面', w: ['where'], x: ['there'], t: ['where'], o: ['ar', 'or'] },
    { p: 'tch', w: ['kitchen'], x: ['catch', 'match'], t: ['kitchen'], o: ['sh', 'th'] },
    { p: 'th', w: ['the'], x: ['this', 'that'], t: ['the'], o: ['sh', 'ch'] }],
  g44: [
    { ez: ['cat', 'dog'] },
    { p: 'sh', w: ['fish'], x: ['she', 'ship', 'shop'], t: ['fish'], o: ['ch', 'ng'] },
    { p: 've$', at: '在最後面', w: ['have'], x: ['give', 'love', 'five'], t: ['have'], o: ['le', 'ng'] },
    { dbl: 1, p: '(.)\\1', w: ['rabbit'], x: ['happy', 'funny'], t: ['rabbit'], o: ['sh', 'l'] },
    { p: 'ir', w: ['bird'], x: ['girl', 'shirt'], t: ['bird'], o: ['ar', 'or'] },
    { p: 'ur', w: ['turtle'], x: ['nurse', 'purple'], t: ['turtle'], o: ['ar', 'or'] },
    { p: 'le$', at: '在最後面', w: ['turtle'], x: ['purple', 'little'], t: ['turtle'], o: ['er', 'ing'] },
    { p: 'o$', at: '在最後面', w: ['do'], x: ['to', 'who'], t: ['do'], o: ['e', 'a'] }]
};
/* 別的、也有錄音的字（只在動畫「② 找一樣的字」出現，不考） */
const EX = { fly: ['飛', '🦅'], cry: ['哭', '😭'], why: ['為什麼', '❓'], game: ['遊戲', '🎮'], cake: ['蛋糕', '🎂'], make: ['做', ''], his: ['他的', '👦'], dogs: ['好幾隻狗', '🐕'], when: ['什麼時候', '📅'], was: ['是（以前）', ''], like: ['喜歡', '❤️'], bike: ['腳踏車', '🚲'], tree: ['樹', '🌳'], green: ['綠色', '🟢'], sleep: ['睡覺', '😴'], thank: ['謝謝', '🙏'], now: ['現在', '⏰'], cow: ['母牛', '🐄'], brown: ['咖啡色', '🟤'], cold: ['冷的', '🥶'], gold: ['黃金', '🏅'], star: ['星星', '⭐'], park: ['公園', '🏞️'], art: ['美術', '🎨'], dear: ['親愛的', '💌'], chicken: ['雞', '🐔'], give: ['給', '🎁'], love: ['愛', '❤️'], think: ['想', '🤔'], ship: ['大船', '🚢'], shop: ['商店', '🏪'], me: ['我', '🙋'], we: ['我們', '👫'], ball: ['球', '⚽'], small: ['小的', '🐭'], fall: ['秋天；掉下來', '🍂'], long: ['長的', '📏'], song: ['歌', '🎵'], fork: ['叉子', '🍴'], corn: ['玉米', '🌽'], horse: ['馬', '🐴'], go: ['去', '🏃'], so: ['所以', ''], funny: ['好笑的', '🤣'], sunny: ['晴天的', '☀️'], candy: ['糖果', '🍬'], puppy: ['小狗', '🐶'], hungry: ['肚子餓的', '🍽️'], son: ['兒子', '👦'], eat: ['吃', '🍴'], tea: ['茶', '🍵'], read: ['閱讀', '📖'], beach: ['海邊', '🏖️'], much: ['很多', ''], purple: ['紫色', '🟣'], book: ['書', '📕'], look: ['看', '👀'], good: ['好的', '👍'], blue: ['藍色', '🔵'], food: ['食物', '🍱'], moon: ['月亮', '🌙'], zoo: ['動物園', '🦁'], math: ['數學', '➕'], sing: ['唱歌', '🎤'], king: ['國王', '👑'], tiger: ['老虎', '🐯'], lion: ['獅子', '🦁'], there: ['那裡', '👉'], catch: ['接住', ''], match: ['配對', ''], this: ['這個', ''], that: ['那個', ''], girl: ['女孩', '👧'], shirt: ['襯衫', '👔'], little: ['小小的', '🐜'], to: ['到', ''], home: ['家', '🏠'], ring: ['戒指', '💍'], light: ['燈', '💡'] };
/* 看中文拼課本單字：三個字的中文都是「是」➜ 多寫一個提示，才知道是哪一個 */
const HINT = { am: 'I ___', is: 'he ___', are: 'you ___' };
/* 錯的那兩塊從哪個字拿聲音和注音：[字, 哪幾個字母] */
const BLK = { i: ['pig', 'i'], e: ['bed', 'e'], a: ['cat', 'a'], o: ['hot', 'o'], a_e: ['name', 'a_e'], i_e: ['nine', 'i_e'], o_e: ['home', 'o_e'], ee: ['tree', 'ee'], ow: ['how', 'ow'], ar: ['star', 'ar'], or: ['short', 'or'], ir: ['bird', 'ir'], oo: ['room', 'oo'], igh: ['light', 'igh'], er: ['sister', 'er$'], ing: ['sing', 'ing'], ong: ['long', 'ong'], all: ['ball', 'all'], old: ['old', 'old'], le: ['turtle', 'le$'], ng: ['sing', 'ng'], th: ['thin', 'th'], sh: ['she', 'sh'], ch: ['beach', 'ch'], t: ['ten', 't'], n: ['net', 'n'], f: ['five', 'f'], m: ['me', 'm'], l: ['leg', 'l'] };
/* ── 第 1、2、3 版拉霸機（老師 12/25：「請優化：第一版、第二版、第三版拉霸機」「每一版拉霸機的秒懂有趣動畫」「每一版 25 題有學習次第與順序的闖關」）──
 * 每一版只教一件事，五個短母音混在一起。網頁 slot1／slot2／slot3.html ＝ 跟第 4 版同一套程式、同一位機械戰神。
 * m ＝ 拉霸機怎麼玩：r 一次只換一個、p 先唸兩個再加一個、s 聽音來拼。
 * v1：h 只換第 1 個、f 只換最後、c 只換中間、ask 聽兩個字猜哪裡換了、ch 一直換下去（每一步只差一個字母，build 會檢查）
 * v2：w 先兩個再加一個、cmp 很像的字、rd 換你唸　　v3：w 一個聲音放一個字母、sp 換你拼 */
const MV = [
  { id: 'v1', n: 1, m: 'r', t: '換一個字母', s: '一次只換一個字母，就變成新的字', base: 'bed', h: ['hen', 'pen', 'ten'], f: ['cat', 'cap', 'can'], c: ['hat', 'hot', 'hit', 'hut'], ask: [['bed', 'red'], ['pig', 'pin'], ['bag', 'bug']], ch: ['cat', 'hat', 'hot', 'hop', 'mop', 'map'] },
  { id: 'v2', n: 2, m: 'p', t: '看字會唸', s: '先唸前面兩個字母，再加上最後一個', base: 'map', w: ['map', 'dog', 'bus'], cmp: [['pen', 'pan'], ['big', 'bag'], ['hot', 'hut']], rd: ['sit', 'red', 'cup'] },
  { id: 'v3', n: 3, m: 's', t: '聽音會拼', s: '聽到一個聲音，就放一個字母', base: 'sun', w: ['sun', 'dog'], sp: ['pen', 'cap', 'pig'] }
];
module.exports = { CVC, NEWW, TH, RULE, LES, ST, EX, HINT, BLK, MV };
