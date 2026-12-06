/* g4l34/_build.js — 四年級 第三、四課 Topic 2 My Home（Where are you?／Do you have a dog?）
 *   句型 秒懂 動畫：老師 上課 版（目次）＋學生 自學 精簡 版＋🏠 25 題 闖關「我家 尋寶 大冒險」（題型 照 老師 上傳 的 習作 24、25、28、29、34、35、40～43、課本 Review 2）
 * 2026-12-03 第七十一次 F（老師：100% 照 三年級 g3l34 標準；**先 做 預覽，老師 說「同意」才 上架**）。規格 g4l34/CLAUDE.md；共用 引擎 lesson/
 *   TTS_MODELS=<模型> node g4l34/_build.js   （有 新 句子 才 要 模型）
 * 🔒 題目、選項、對話 全 英文（意思 用 圖 g4l34/_art.js，網站 自己 畫 的）；錯 的 選項 相近 有 鑑別度；自然發音 只 考 聽（嚴禁 考 中文 意思）；
 *    習作／課本 的 人名、短文 不 照 抄（Leo、Nina、Max、Coco 是 新 的；考卷 人名 BAN 一律 不用）。 */
const ART = require('./_art.js');
const ZW = require('../lesson/_zy.js').W;
/* 這一課 自己 的 字 的 雙語 注音（CMU 音素；不 發音 -）*/
Object.assign(ZW, {
  leo: { g: 'L:L e:IY o:OW', sy: 'Le·o' }, nina: { g: 'N:N i:IY n:N a:AH0', sy: 'Ni·na' }, max: { g: 'M:M a:AE x:K+S', sy: 'Max' }, coco: { g: 'C:K o:OW c:K o:OW', sy: 'Co·co' },
  zoo: { g: 'z:Z oo:UW', sy: 'zoo' }, zebra: { g: 'z:Z e:IY b:B r:R a:AH0', sy: 'ze·bra' }, zero: { g: 'z:Z e:IH r:R o:OW', sy: 'ze·ro' },
  six: { g: 's:S i:IH x:K+S', sy: 'six' }, seven: { g: 's:S e:EH v:V e:AH0 n:N', sy: 'se·ven' }, sock: { g: 's:S o:AA ck:K', sy: 'sock' },
  bug: { g: 'b:B u:AH g:G', sy: 'bug' }, tug: { g: 't:T u:AH g:G', sy: 'tug' }, dug: { g: 'd:D u:AH g:G', sy: 'dug' }, hug: { g: 'h:HH u:AH g:G', sy: 'hug' }, mug: { g: 'm:M u:AH g:G', sy: 'mug' }, rug: { g: 'r:R u:AH g:G', sy: 'rug' },
  pig: { g: 'p:P i:IH g:G', sy: 'pig' }, dig: { g: 'd:D i:IH g:G', sy: 'dig' }, big: { g: 'b:B i:IH g:G', sy: 'big' }, wig: { g: 'w:W i:IH g:G', sy: 'wig' }, fig: { g: 'f:F i:IH g:G', sy: 'fig' },
  get: { g: 'g:G e:EH t:T', sy: 'get' }, set: { g: 's:S e:EH t:T', sy: 'set' }, pet: { g: 'p:P e:EH t:T', sy: 'pet' }, net: { g: 'n:N e:EH t:T', sy: 'net' }, wet: { g: 'w:W e:EH t:T', sy: 'wet' }, jet: { g: 'j:JH e:EH t:T', sy: 'jet' }
});
/* 逐字 中文（老師 g4l3 的 說法：Where ＝ 在哪裡、the ＝ 這間；第四課 照 期末 解碼 秘笈：Do（問句 最 前面）＝ 嗎、have ＝ 養、a ＝ 一隻、don’t ＝ 沒有）*/
const GL = { where: '在哪裡', are: '是', is: '是', am: '是', "'m": '是', "'re": '是', "'s": '是', in: '在', the: '這間', i: '我', you: '你', he: '他', she: '她',
  my: '我的', your: '你的', his: '他的', her: '她的', name: '名字', dad: '爸爸', mom: '媽媽', brother: '哥哥', sister: '妹妹', grandpa: '爺爺', grandma: '奶奶',
  bathroom: '浴室', bedroom: '臥室', kitchen: '廚房', 'dining room': '飯廳', 'living room': '客廳', who: '誰', what: '什麼',
  do: '有', "don't": '沒有', have: '養', a: '一隻', not: '不', yes: '是的', no: '不',
  bird: '鳥', rabbit: '兔子', turtle: '烏龜', cat: '貓', dog: '狗', fish: '魚', ken: 'Ken', wendy: 'Wendy', leo: 'Leo', nina: 'Nina', max: 'Max', coco: 'Coco',
  welcome: '歡迎', come: '來', please: '請', thank: '謝謝',
  zoo: '動物園', zebra: '斑馬', zero: '零', six: '六', seven: '七', sock: '襪子', bug: '蟲', tug: '拉', dug: '挖了', hug: '擁抱', mug: '馬克杯', rug: '地毯',
  pig: '豬', dig: '挖', big: '大的', wig: '假髮', fig: '無花果', get: '得到', set: '一組', pet: '寵物', net: '網子', wet: '濕的', jet: '噴射機' };
const HL = { i: 'gold', you: 'pink', he: 'blue', she: 'mag', ken: 'blue', wendy: 'mag', leo: 'blue', nina: 'mag', dad: 'blue', mom: 'mag', brother: 'blue', sister: 'mag', grandpa: 'blue', grandma: 'mag' };
const L = require('../lesson/_lib.js')(GL, HL);
/* a fish ＝ 一條（其他 寵物 一隻）*/
const R = (en, o) => { o = Object.assign({}, o || {}); if (/\ba fish\b/.test(en)) o.z = Object.assign({ a: '一條' }, o.z || {}); return L.R(en, o); };
const DOQ = { z: { do: '嗎' } };   /* 問句 最 前面 的 Do ＝ 嗎（? 下面 不 再 寫） */
const RQ = (en, o) => R(en, Object.assign({}, /^Do /.test(en.replace(/[{}]/g, '')) ? DOQ : {}, o || {}));
const C = (k, t) => '<span class="c-' + k + '">' + t + '</span>';
const SEC = ['✂️ 縮寫 等式', '🏠 第三課：誰 在 哪裡', '❓ 第三課：問 在 哪裡 ➜ 回答', '🐶 第四課：你 養 … 嗎？ 回答 Yes／No', '⚠️ 小心 陷阱'];
const S = [], sc = o => { S.push(o); return S.length - 1; };
const RM = { bath: ['bathroom', '浴室'], bed: ['bedroom', '臥室'], kit: ['kitchen', '廚房'], din: ['dining room', '飯廳'], liv: ['living room', '客廳'] };
const RK = Object.keys(RM);
const PZ = { bird: '鳥', rabbit: '兔子', turtle: '烏龜', cat: '貓', dog: '狗', fish: '魚' }, PK = Object.keys(PZ);
/* ── ✂️ 縮寫（老師 順序：Where’s ➜ I’m ➜ You’re ➜ He’s ➜ She’s；第四課 don’t）── */
const EQ = [['Where is', "Where's", '在哪裡 是 ＝ 在哪裡是', 'is 的 i 不見了 ➜ 換成 ’'], ['I am', "I'm", '我 是 ＝ 我是', 'am 的 a 不見了 ➜ 換成 ’'], ['You are', "You're", '你 是 ＝ 你是', 'are 的 a 不見了 ➜ 換成 ’'],
  ['He is', "He's", '他 是 ＝ 他是', 'is 的 i 不見了 ➜ 換成 ’'], ['She is', "She's", '她 是 ＝ 她是', 'is 的 i 不見了 ➜ 換成 ’']];
const eqO = e => ({ a: R(e[0]), b: R(e[1]), drop: [1, 0], pop: [1, 0] });
EQ.forEach((e, k) => sc({ id: 'e' + k, sec: 0, kind: 'eq', eqs: [eqO(e)], toc: e[0] + ' ＝ ' + e[1].replace("'", '’'), h: '縮寫：' + e[0] + ' ＝ ' + e[1].replace("'", '’'), z: e[2], n: e[3] }));
const iEqP = sc({ id: 'ep', sec: 0, kind: 'eq', eqs: EQ.slice(1).map(eqO), toc: '人：I’m You’re He’s She’s', tocE: 'I’m You’re He’s She’s', h: '縮寫：紅色 的 字母 不見了 ➜ ’', z: '我是、你是、他是、她是', n: 'a 或 i 不見了 ➜ 那裡 放 一個 ’（紅色）' });
const iEqD = sc({ id: 'edo', sec: 0, kind: 'eq', eqs: [{ a: R('do not'), b: R("don't"), drop: [1, 1], pop: [0, 3] }], toc: 'do not ＝ don’t', tocE: 'do not ＝ don’t', h: '縮寫：do not ＝ don’t', z: '沒有 ＝ 沒有', n: 'not 的 o 不見了 ➜ 換成 ’（don’t 是 一個 字）' });
/* ── 🏠 第三課 直述句 ── */
const ST = [['{I}’m in the bedroom.', 'r_bed_I', '我 在 臥室。', 'I’m ＝ I am（我 是）；in the ＝ 在 這間'], ['{You}’re in the kitchen.', 'r_kit_B', '你 在 廚房。', 'You’re ＝ You are（你 是）'],
  ['{He}’s in the living room.', 'r_liv_B', '他 在 客廳。', 'He’s ＝ He is（他 是）；living room ＝ 客廳（兩個 字）'], ['{She}’s in the bathroom.', 'r_bath_G', '她 在 浴室。', 'She’s ＝ She is（她 是）；bathroom ＝ 浴室（一個 字）']];
ST.forEach((x, k) => sc({ id: 'st' + k, sec: 1, kind: 'rows', pic: x[1], rows: [R(x[0], { v: 'm' })], toc: x[0].replace(/[{}]/g, ''), h: '誰 在 哪裡 ' + (k + 1), z: x[2], n: x[3] }));
const iSTall = sc({ id: 'stall', sec: 1, kind: 'rows', rows: ST.map(x => R(x[0], { v: 'm' })), toc: '4 句 一起 看', tocE: 'I’m／You’re／He’s／She’s in the …', h: '誰 ＋ 是 ＋ 在 這間 ＋ 房間',
  z: '我 在 臥室。你 在 廚房。他 在 客廳。她 在 浴室。', n: '房間 前面 一定 要 有 in the（在 這間）' });
sc({ id: 'stken', sec: 1, kind: 'rows', rows: [R('{Ken} is in the dining room.', { v: 'm' }), R('{He} is in the dining room.', { v: 'm' }), R('{He}’s in the dining room.', { v: 'm' })], link: [[0, 0], [1, 0], C('blue', 'Ken') + ' ＝ ' + C('blue', 'He')], eqs: 1, dk: [[1, 1, 0]],
  toc: 'Ken is … ＝ He is … ＝ He’s …', h: '換 名字：Ken ＝ He', z: 'Ken 在 飯廳。', n: '男生 的 名字 ➜ He；He is ＝ He’s' });
/* ── ❓ 第三課 問答句 ── */
const QA3 = [['Where are {you}?', '{I}’m in the kitchen.', 'r_kit_I', '你 在 哪裡？ 我 在 廚房。', '別人 問 you（你）➜ 你 回答 I’m（我）', '問 ' + C('pink', 'you（你）') + ' ➜ 答 ' + C('gold', 'I（我）')],
  ['Where’s {Ken}?', '{He}’s in the living room.', 'r_liv_B', 'Ken 在 哪裡？ 他 在 客廳。', 'Ken 是 男生 ➜ He’s（他）', '問 ' + C('blue', 'Ken') + ' ➜ 答 ' + C('blue', 'He（他）')],
  ['Where’s {your mom}?', '{She}’s in the bathroom.', 'r_bath_mom', '你的 媽媽 在 哪裡？ 她 在 浴室。', 'mom 是 女生 ➜ She’s（她）；不是 He’s', '問 ' + C('mag', 'your mom（你的 媽媽）') + ' ➜ 答 ' + C('mag', 'She（她）')]];
const iQA3 = QA3.map((x, k) => { const a = R(x[0], { sp: 'A' }), b = R(x[1], { sp: 'B', v: 'm' });
  return sc({ id: 'qa' + k, sec: 2, kind: 'rows', pic: x[2], rows: [a, b], link: [[0, a.t.findIndex(t => t.h)], [1, b.t.findIndex(t => t.h)], x[5]], toc: a.en + ' ' + b.en, h: '問 誰 在 哪裡 ➜ 回答', z: x[3], n: x[4] }); });
/* ── 🐶 第四課 ── */
const LINKC = '問 ' + C('pink', 'you（你）') + ' ➜ 答 ' + C('gold', 'I（我）');
const QA4 = [['Do {you} have a dog?', 'Yes, {I} do.', 'pt_dog', '你 養 狗 嗎？ 是的，我 有。', 'Do 在 最 前面 ＝ 問句（Do 下面 ＝ 嗎）；回答 Yes, I do.'],
  ['Do {you} have a cat?', 'No, {I} don’t. {I} have a turtle.', 'px_cat_turtle', '你 養 貓 嗎？ 不，我 沒有。我 養 烏龜。', 'No, I don’t.（我 沒有）➜ 再 說 真的 養 什麼：I have a turtle.'],
  ['Do {you} have a bird?', 'No, {I} don’t. {I} have a rabbit.', 'px_bird_rabbit', '你 養 鳥 嗎？ 不，我 沒有。我 養 兔子。', 'don’t ＝ do not（沒有）']];
const iQA4 = QA4.map((x, k) => { const a = RQ(x[0], { sp: 'A' }), b = R(x[1], { sp: 'B', v: 'm' });
  return sc({ id: 'do' + k, sec: 3, kind: 'rows', pic: x[2], rows: [a, b], link: [[0, a.t.findIndex(t => t.h)], [1, b.t.findIndex(t => t.h)], LINKC], toc: a.en + ' ' + b.en, h: k ? '第四課：No 的 回答' : '第四課：你 養 … 嗎？', z: x[3], n: x[4] }); });
sc({ id: 'have', sec: 3, kind: 'rows', pic: 'pt_fish', rows: [R('{I} have a fish.', { v: 'm' }), R('{I} have a cat.', { v: 'm' })], toc: 'I have a fish.／I have a cat.', h: '我 養 …', z: '我 養 一條 魚。我 養 一隻 貓。', n: 'have ＝ 養（有）；a ＝ 一（一隻、一條）', },);
/* ── ⚠️ 陷阱（老師 Word「G4 L3 句3」＋第四課）── */
const TR = [['Where are you', 'Where are you?', '問句 最後 要 有 ?'], ["i'm in the bedroom.", 'I’m in the bedroom.', 'I 永遠 大寫', 'm'], ['I’m in living room.', 'I’m in the living room.', 'in the 都 要 有', 'm'],
  ['He are in the kitchen.', 'He is in the kitchen.', 'He 配 is', 'm'], ['Yes, I am.（Do you have a dog?）', 'Yes, I do.', 'Do 問 ➜ do 答', 'm'], ['No, I don’t. I have turtle.', 'No, I don’t. I have a turtle.', '不 可以 少 a', 'm']];
TR.forEach(t => L.say(t[1], t[3]));
sc({ id: 'trap', sec: 4, kind: 'trap', tr: TR, toc: '6 個 最 常 錯 的 地方', h: '小心 陷阱！', z: '寫完 檢查：?、大寫 I、in the、He is、Do ➜ do、a', n: '這 6 個 是 最 常 錯 的 地方' });
/* 第七十三次：🪄 魔法 變身（老師：魔法 變身 秀 放 進 學生 自學 版）You have a dog. ➜ Do you have a dog.?（Do 從 上面 掉 下來、You ➜ you、. ➜ ?）*/
const iDoq = sc({ id: 'doq', sec: 3, kind: 'magic', a: R('{You} have a dog.'), b: RQ('Do {you} have a dog?'), mv: [-1, 0, 1, 2, 3, 4], hot: 0,
  cap: '🪄 Do 跳 到 最 前面、句點 . 變成 ?（Do ＝ 嗎）', toc: 'You have a dog. ➜ Do you have a dog?', h: '🪄 魔法 變身：變 問句', z: '你 養 一隻 狗。➜ 你 養 一隻 狗 嗎？', n: 'Do ＋ 句子 ＋ ? ＝ … 嗎？' });
const STU = [iEqP, iSTall, iQA3[0], iQA3[1], iDoq, iQA4[0], iQA4[1], iEqD];
/* ════ 🏠 25 題 闖關「我家 尋寶 大冒險」（習作 題型；全 英文；意思 用 圖）════ */
const Q = { A: [], B: [], C: [], D: [], E: [], F: [], G: [], H: [], I: [] };
const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
const PPL = { I: ['you', '你', 'I', 'I'], B: ['Ken', 'Ken', 'He', 'B'], G: ['Wendy', 'Wendy', 'She', 'G'], mom: ['your mom', '你的 媽媽', 'She', 'mom'], dad: ['your dad', '你的 爸爸', 'He', 'dad'],
  gma: ['your grandma', '你的 奶奶', 'She', 'gma'], gpa: ['your grandpa', '你的 爺爺', 'He', 'gpa'] };
const OPP = { I: 'B', B: 'G', G: 'B', mom: 'dad', dad: 'mom', gma: 'gpa', gpa: 'gma' };
const ask = w => w === 'I' ? 'Where are you?' : 'Where’s ' + PPL[w][0] + '?';
const askH = w => w === 'I' ? 'Where are {you}?' : 'Where’s {' + PPL[w][0] + '}?';
const askZ = w => (w === 'I' ? '你' : PPL[w][1]) + ' 在 哪裡？';
const ans = (w, r) => (w === 'I' ? 'I’m' : PPL[w][2] + '’s') + ' in the ' + RM[r][0] + '.';
const ansH = (w, r) => '{' + (w === 'I' ? 'I' : PPL[w][2]) + '}' + (w === 'I' ? '’m' : '’s') + ' in the ' + RM[r][0] + '.';
const ansZ = (w, r) => (w === 'I' ? '我' : PPL[w][2] === 'He' ? '他' : '她') + ' 在 ' + RM[r][1] + '。';
const qaRows = (w, r) => [R(askH(w), { sp: 'A' }), R(ansH(w, r), { sp: 'B', v: 'm' })];
const near = r => RK[(RK.indexOf(r) + 1) % 5], far = r => RK[(RK.indexOf(r) + 3) % 5];
/* A 📖 Read and Match（習作 40）：讀 對話 ➜ 選 對 的 圖（人＋房間）*/
['I', 'B', 'G', 'mom', 'dad', 'gma', 'gpa'].forEach((w, i) => [RK[i % 5], RK[(i + 2) % 5]].forEach(r => {
  Q.A.push(Object.assign({ ty: 'A', ask: '📖 讀 對話 ➜ 選 對 的 圖', dlg: [['A', ask(w)], ['B', ans(w, r)]], pics: 1, o: ['r_' + r + '_' + w, 'r_' + near(r) + '_' + w, 'r_' + r + '_' + OPP[w], 'r_' + far(r) + '_' + OPP[w]] },
    fb(qaRows(w, r), askZ(w) + ' ' + ansZ(w, r), RM[r][0] + ' ＝ ' + RM[r][1] + (w === 'I' ? '；問 you ➜ 答 I’m' : '；' + PPL[w][2] + ' ＝ ' + (PPL[w][2] === 'He' ? '他（男生）' : '她（女生）')), 'r_' + r + '_' + w))); }));
/* B 🎧 Listen and Choose（習作 42）：聽 ➜ 選 圖 */
['mom', 'dad', 'gma', 'gpa', 'B', 'G'].forEach((w, i) => [RK[(i + 1) % 5], RK[(i + 3) % 5]].forEach(r => { const en = ask(w) + ' ' + ans(w, r);
  Q.B.push(Object.assign({ ty: 'B', ask: '🎧 聽 ➜ 選 對 的 圖', lis: en, pics: 1, o: ['r_' + r + '_' + w, 'r_' + near(r) + '_' + w, 'r_' + r + '_' + OPP[w], 'r_' + far(r) + '_' + w] },
    fb(qaRows(w, r), askZ(w) + ' ' + ansZ(w, r), '聽 房間：' + RM[r][0] + ' ＝ ' + RM[r][1], 'r_' + r + '_' + w))); }));
/* C ⭕❌ Look, Listen, and Mark（課本 Review 2 聽 ○ ✕）：看 圖、聽 一句 ➜ 對 ⭕ 錯 ❌ */
[['mom', 'kit', 'kit'], ['dad', 'liv', 'bed'], ['gma', 'din', 'din'], ['gpa', 'bath', 'kit'], ['B', 'bed', 'bed'], ['G', 'liv', 'bath']].forEach(([w, pr, sr]) => { const en = ans(w, sr).replace(/^(He|She)’s/, w === 'B' ? 'Ken is' : w === 'G' ? 'Wendy is' : 'My ' + PPL[w][0].replace('your ', '') + ' is'), ok = pr === sr;
  const enH = en.replace(/^(Ken|Wendy|My \w+)/, '{$1}');
  Q.C.push(Object.assign({ ty: 'C', ask: '⭕❌ 看 圖、聽 一句：對 嗎？', pic: 'r_' + pr + '_' + w, lis: en, o: ok ? ['⭕', '❌'] : ['❌', '⭕'] },
    fb([R(enH, { v: 'm' })], en.replace(/^(Ken|Wendy)/, '$1').replace(/^My (\w+)/, (m, x) => '我的 ' + { mom: '媽媽', dad: '爸爸', grandma: '奶奶', grandpa: '爺爺' }[x]).replace(/ is in the .+$/, '') + ' 在 ' + RM[sr][1] + '。',
      ok ? '圖 裡 也 是 ' + RM[sr][1] + ' ➜ ⭕' : '聽到 ' + RM[sr][0] + '（' + RM[sr][1] + '），圖 是 ' + RM[pr][0] + '（' + RM[pr][1] + '）➜ ❌', 'r_' + pr + '_' + w))); });
/* D ✍️ Look and Write（習作 29、35、41 字庫）：看 圖＋對話 ➜ 從 Word Bank 選 一個 字 */
const WB = 'Word Bank: Where · Where’s · I · do · don’t · have · in';
[['r_kit_I', [['A', '____ are you?'], ['B', 'I’m in the kitchen.']], ['Where', 'Where’s', 'Who', 'What'], 'Where are {you}?', '{I}’m in the kitchen.', '你 在 哪裡？ 我 在 廚房。', '問 地方 ➜ Where；you 配 are ➜ Where are you?'],
 ['r_bed_G', [['A', '____ Wendy?'], ['B', 'She’s in the bedroom.']], ['Where’s', 'Where', 'Who’s', 'Where are'], 'Where’s {Wendy}?', '{She}’s in the bedroom.', 'Wendy 在 哪裡？ 她 在 臥室。', '一個 人 ➜ Where’s（Where is）'],
 ['r_bath_dad', [['A', 'Where’s your dad?'], ['B', 'He’s ____ the bathroom.']], ['in', 'on', 'at', 'is'], 'Where’s {your dad}?', '{He}’s in the bathroom.', '你的 爸爸 在 哪裡？ 他 在 浴室。', '在 房間 裡面 ➜ in the'],
 ['pt_dog', [['A', 'Do you have a dog?'], ['B', 'Yes, I ____.']], ['do', 'am', 'have', 'don’t'], 'Do {you} have a dog?', 'Yes, {I} do.', '你 養 狗 嗎？ 是的，我 有。', 'Do 問 ➜ do 答（不是 am）'],
 ['px_bird_cat', [['A', 'Do you have a bird?'], ['B', 'No, I ____. I have a cat.']], ['don’t', 'do', 'am not', 'not'], 'Do {you} have a bird?', 'No, {I} don’t. {I} have a cat.', '你 養 鳥 嗎？ 不，我 沒有。我 養 貓。', 'No ➜ I don’t（do not）'],
 ['px_dog_rabbit', [['A', 'Do you ____ a dog?'], ['B', 'No, I don’t. I have a rabbit.']], ['have', 'has', 'do', 'are'], 'Do {you} have a dog?', 'No, {I} don’t. {I} have a rabbit.', '你 養 狗 嗎？ 不，我 沒有。我 養 兔子。', 'Do you have …? ＝ 你 養 … 嗎？'],
 ['pq_turtle', [['A', '____ you have a turtle?'], ['B', 'Yes, I do.']], ['Do', 'Are', 'Where', 'Have'], 'Do {you} have a turtle?', 'Yes, {I} do.', '你 養 烏龜 嗎？ 是的，我 有。', '問「你 養 … 嗎？」➜ Do 放 最 前面'],
 ['r_liv_I', [['A', 'Where are you?'], ['B', '____’m in the living room.']], ['I', 'You', 'He', 'She'], 'Where are {you}?', '{I}’m in the living room.', '你 在 哪裡？ 我 在 客廳。', '問 you ➜ 答 I’m（I 永遠 大寫）'],
 ['pt_fish', [['A', 'Do you have a fish?'], ['B', 'Yes, I do. I ____ a fish.']], ['have', 'am', 'do', 'is'], 'Do {you} have a fish?', 'Yes, {I} do. {I} have a fish.', '你 養 魚 嗎？ 是的，我 有。我 養 一條 魚。', 'I have a ___. ＝ 我 養 …']
].forEach(([p, dlg, o, a, b, z, why]) => Q.D.push(Object.assign({ ty: 'D', ask: '✍️ 看 圖：從 Word Bank 選 一個 字 填進 空格', pic: p, dlg, q: WB, o }, fb([RQ(a, { sp: 'A' }), R(b, { sp: 'B', v: 'm' })], z, why))));
/* E 💬 Do you have a ___?（習作 34、35 調查表）：看 圖 ➜ B 要 怎麼 回答？ */
PK.forEach((p, i) => { const h = PK[(i + 2) % 6], o2 = PK[(i + 4) % 6];
  Q.E.push(Object.assign({ ty: 'E', ask: '💬 看 圖：B 要 怎麼 回答？', pic: 'pt_' + p, dlg: [['A', 'Do you have a ' + p + '?'], ['B', '____']], o: ['Yes, I do.', 'Yes, I am.', 'No, I don’t.', 'Yes, I have.'] },
    fb([RQ('Do {you} have a ' + p + '?', { sp: 'A' }), R('Yes, {I} do.', { sp: 'B', v: 'm' })], '你 養 ' + PZ[p] + ' 嗎？ 是的，我 有。', 'Do 問 ➜ do 答：Yes, I do.（不是 Yes, I am.）', 'pt_' + p)));
  Q.E.push(Object.assign({ ty: 'E', ask: '💬 看 圖：B 要 怎麼 回答？', pic: 'px_' + p + '_' + h, dlg: [['A', 'Do you have a ' + p + '?'], ['B', '____']], o: ['No, I don’t. I have a ' + h + '.', 'No, I don’t. I have a ' + p + '.', 'Yes, I do.', 'No, I don’t. I have a ' + o2 + '.'] },
    fb([RQ('Do {you} have a ' + p + '?', { sp: 'A' }), R('No, {I} don’t. {I} have a ' + h + '.', { sp: 'B', v: 'm' })], '你 養 ' + PZ[p] + ' 嗎？ 不，我 沒有。我 養 ' + PZ[h] + '。', '圖：' + p + ' 打 ❌，手上 抱 的 是 ' + h + ' ➜ I have a ' + h + '.', 'px_' + p + '_' + h))); });
/* F 🔓 解碼（中文 方塊 放到 英文 字 正下方）*/
[['Where are {you}?', ['誰', '他']], ['{I}’m in the kitchen.', ['你', '臥室']], ['Where’s {your mom}?', ['我的', '爸爸']], ['{She}’s in the bedroom.', ['他', '浴室']],
 ['Do {you} have a cat?', ['狗', '我']], ['Yes, {I} do.', ['不', '你']], ['No, {I} don’t.', ['是的', '有']], ['{I} have a rabbit.', ['烏龜', '你']]].forEach(([en, d]) => {
  const r = RQ(en, { v: /^(Yes|No|\{I\} have)/.test(en) ? 'm' : '' }), ans2 = r.t.filter(t => t.z).map(t => t.z);
  const zz = { 'Where are you?': '你 在 哪裡？', 'I’m in the kitchen.': '我 在 廚房。', 'Where’s your mom?': '你的 媽媽 在 哪裡？', 'She’s in the bedroom.': '她 在 臥室。', 'Do you have a cat?': '你 養 貓 嗎？',
    'Yes, I do.': '是的，我 有。', 'No, I don’t.': '不，我 沒有。', 'I have a rabbit.': '我 養 兔子。' }[r.en];
  Q.F.push(Object.assign({ ty: 'F', ask: '🔓 解碼：把 中文 方塊 放到 英文 字 的 正下方', dec: r, ans: ans2, pool: ans2.concat(d), sec: 40 }, fb([r], zz, '照 英文 的 順序 一個 字 一個 字 對：' + r.t.filter(t => t.z).map(t => (t.e || t.p) + ' ＝ ' + t.z).join('、')))); });
/* G 🧩 Read and Number（習作 43 排 順序）＝ 點 字 照 順序 排 出 句子 */
[['pq_cat', ['Do', 'you', 'have', 'a', 'cat?'], ['Are'], 'A', 'Yes, I do.', '你 養 貓 嗎？ 是的，我 有。'], ['r_kit_dad', ['Where’s', 'your', 'dad?'], ['Who’s'], 'A', 'He’s in the kitchen.', '你的 爸爸 在 哪裡？ 他 在 廚房。'],
 ['r_bed_mom', ['She’s', 'in', 'the', 'bedroom.'], ['on'], 'B', 'Where’s your mom?', '你的 媽媽 在 哪裡？ 她 在 臥室。'], ['px_dog_bird', ['No,', 'I', 'don’t.'], ['do.'], 'B', 'Do you have a dog?', '你 養 狗 嗎？ 不，我 沒有。'],
 ['r_liv_I', ['Where', 'are', 'you?'], ['is'], 'A', 'I’m in the living room.', '你 在 哪裡？ 我 在 客廳。'], ['pt_turtle', ['I', 'have', 'a', 'turtle.'], ['am'], 'B', 'Do you have a turtle?', '你 養 烏龜 嗎？ 是的，我 養 烏龜。']].forEach(([p, ord, ex, who, other, z]) => {
  const sen = ord.join(' '), dlg = who === 'A' ? [['A', '____'], ['B', other]] : [['A', other], ['B', '____']];
  const hq = s => s.replace(/^Where are you\?/, 'Where are {you}?').replace(/^Where’s your (\w+)\?/, 'Where’s {your $1}?').replace(/^Do you/, 'Do {you}');
  const ha = s => s.replace(/^(I|He|She)(’| )/, '{$1}$2').replace(/^No, I/, 'No, {I}').replace(/^Yes, I/, 'Yes, {I}');
  const rows = who === 'A' ? [RQ(hq(sen), { sp: 'A' }), R(ha(other), { sp: 'B', v: 'm' })] : [RQ(hq(other), { sp: 'A' }), R(ha(sen), { sp: 'B', v: 'm' })];
  Q.G.push(Object.assign({ ty: 'G', ask: '🧩 看 圖＋對話：點 字，照 順序 排 出 句子', pic: p, dlg, ord, extra: ex, sec: 35 }, fb(rows, z, '問句：Where／Do 在 最 前面；房間 前面 in the；No, I don’t.'))); });
/* H 📖 短文 偵探（課本 Review 2 的 題型：讀 一小段 ➜ 回答；人名、內容 全部 新 的，不 照 抄 課本）
 *   PSG ＝ 4 篇 短文（⚔️ 左右 對戰 的「📖 短文」也 用 這 一份：vs/_more.js）；每 一句 都 做 語音 */
const PSG = [
  { id: 'leo', s: ['My name is Leo.', 'I have a dog.', 'His name is Max.', 'He’s in the kitchen.'] },
  { id: 'nina', s: ['My name is Nina.', 'I have a cat.', 'Her name is Coco.', 'She’s in the living room.'] },
  { id: 'fam', s: ['My dad is in the kitchen.', 'My mom is in the bedroom.', 'My grandma is in the bathroom.'] },
  { id: 'ken', s: ['Hi, I’m Ken.', 'I don’t have a cat.', 'I have a turtle.', 'My turtle is in the bathroom.'] }
];
PSG.forEach(p => p.s.forEach(x => L.say(x.replace(/’/g, "'"))));
const PQ = [
  ['leo', 'Where is Max?', ['He’s in the kitchen.', 'He’s in the bedroom.', 'She’s in the kitchen.', 'He’s in the bathroom.'], 'r_kit', '{He}’s in the kitchen.', 'Max 在 廚房。', 'His name is Max. He’s in the kitchen. ➜ Max（他）在 廚房'],
  ['leo', 'What pet does Leo have?', ['A dog.', 'A cat.', 'A bird.', 'A fish.'], 'pt_dog', '{I} have a dog.', '我 養 一隻 狗。', '短文：I have a dog. ➜ Leo 養 狗'],
  ['nina', 'Where is Coco?', ['She’s in the living room.', 'She’s in the dining room.', 'He’s in the living room.', 'She’s in the bedroom.'], 'r_liv', '{She}’s in the living room.', 'Coco 在 客廳。', 'Her name is Coco ➜ She（她）；living room ＝ 客廳'],
  ['nina', 'What pet does Nina have?', ['A cat.', 'A dog.', 'A rabbit.', 'A turtle.'], 'pt_cat', '{I} have a cat.', '我 養 一隻 貓。', '短文：I have a cat. ➜ Nina 養 貓'],
  ['fam', 'Who is in the bedroom?', ['My mom.', 'My dad.', 'My grandma.', 'My grandpa.'], 'r_bed_mom', '{My mom} is in the bedroom.', '我的 媽媽 在 臥室。', 'My mom is in the bedroom. ➜ 臥室 裡 是 媽媽'],
  ['fam', 'Where is Dad?', ['In the kitchen.', 'In the bedroom.', 'In the bathroom.', 'In the living room.'], 'r_kit_dad', '{My dad} is in the kitchen.', '我的 爸爸 在 廚房。', 'My dad is in the kitchen. ➜ 爸爸 在 廚房'],
  ['ken', 'Does Ken have a cat?', ['No, he doesn’t.', 'Yes, he does.', 'Yes, he is.', 'No, he isn’t.'], 'px_cat_turtle', '{I} don’t have a cat.', '我 沒有 養 貓。', '短文：I don’t have a cat. ➜ 沒有'],
  ['ken', 'Where is the turtle?', ['In the bathroom.', 'In the kitchen.', 'In the bedroom.', 'In the dining room.'], 'r_bath', 'My turtle is in the bathroom.', '我的 烏龜 在 浴室。', '短文：My turtle is in the bathroom. ➜ 浴室']
];
PQ.forEach(([pid, q, o, p, row, z, why]) => { const ps = PSG.find(x => x.id === pid).s.join(' ');
  Q.H.push(Object.assign({ ty: 'H', ask: '📖 讀 短文 ➜ 回答 問題', q: ps + '　❓ ' + q, o, sec: 35, pid }, fb([R(row, { v: 'm' })], z, why, p))); });
/* I 🔤 Phonics（習作 24、25、42：只 考 聽，不 考 意思）*/
[['bug', ['bug', 'dug', 'tug', 'big']], ['hug', ['hug', 'mug', 'rug', 'bug']], ['pig', ['pig', 'big', 'dig', 'peg']], ['wig', ['wig', 'fig', 'dig', 'wag']], ['pet', ['pet', 'get', 'set', 'pit']], ['jet', ['jet', 'wet', 'net', 'jot']]].forEach(([w, o]) =>
  Q.I.push(Object.assign({ ty: 'I', ask: '🔤 聽 ➜ 選 你 聽到 的 字', lis: w, o }, fb([R(w)], w + '（' + GL[w] + '）', '第一個 音 ' + w[0] + '、中間 ' + w[1] + '、最後 ' + w.slice(2) + ' ➜ ' + w))));
[['zoo', 'z'], ['zebra', 'z'], ['zero', 'z'], ['six', 's'], ['seven', 's'], ['sock', 's']].forEach(([w, a]) =>
  Q.I.push(Object.assign({ ty: 'I', ask: '🔤 聽 ➜ 第一個 字母 是？', lis: w, o: a === 'z' ? ['z', 's', 'c', 'j'] : ['s', 'z', 'c', 'x'] }, fb([R(w)], w + '（' + GL[w] + '）', a === 'z' ? 'z ＝ 喉嚨 會 震動 的 ㄗ' : 's ＝ 只有 氣 的 ㄙ'))));
const QUOTA = { A: 4, B: 3, C: 3, D: 4, E: 3, F: 2, G: 2, H: 2, I: 2 };   /* 25 題 */
Object.keys(Q).forEach(k => Q[k].forEach(q => { if (q.lis) L.say(q.lis); }));   /* 聽 的 題目 也 要 有 語音 檔 */
const err = []; Object.keys(QUOTA).forEach(k => { if (Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 題目 太 少：' + Q[k].length);
  Q[k].forEach(q => { if (q.o && new Set(q.o).size !== q.o.length) err.push('選項 重複：' + JSON.stringify(q.o)); if (q.o && !q.pics && q.o.some(o => /[一-鿿]/.test(o))) err.push('選項 有 中文：' + JSON.stringify(q.o));
    if (q.pics && q.o.some(o => !ART.SCENE[o])) err.push('沒有 這張 圖：' + q.o.join(',')); if (q.pic && !ART.SCENE[q.pic]) err.push('沒有 這張 圖：' + q.pic); if (q.fp && !ART.SCENE[q.fp]) err.push('沒有 這張 圖：' + q.fp);
    if (q.q && /[一-鿿]/.test(q.q)) err.push('題目 有 中文：' + q.q); if (q.dlg && q.dlg.some(d => /[一-鿿]/.test(d[1]))) err.push('對話 有 中文');
    const BAN = require('../midterm/_fin_data.js').BAN, s = JSON.stringify([q.q, q.dlg, q.o, q.lis]); if (/\b(Amy|Mia|Tom|Frank|Lisa|Peter|Grace|Owen|Jason|Emily|Nora|Alan|Bob|Jenny|Emma|Mike|Vic|Zack|Kitty|Mina|Rocky|Sam|Lily|Jack|Tim)\b/.test(s)) err.push('用了 考卷／課本 的 人名：' + s.slice(0, 80)); }); });
if (err.length) { console.error(err.join('\n')); process.exit(1); }
const r = L.out({ dir: __dirname, tdir: require('path').join(__dirname, '..', 'g3l34', 'audio', 't'),   /* 老師 錄 的 I’m He’s She’s …（三年級 同 一份）*/
  title: '四年級 第三、四課 My Home', css: '', art: ART.SCENE,
  cfg: { id: 'g4l34', set: 'g4gm_l34-x25', kn: '🏠 四年級 第三、四課｜25 題 闖關', home: '../g4-review/index.html', teach: 'teach/index.html', t1: '🏠 四年級 第三、四課', t2: 'My Home', t3: '誰 在 哪裡？你 養 … 嗎？Where are you?／Do you have a dog?', stuMin: 3,
    gameName: '我家 尋寶 大冒險・找到 25 個 寶物・題目 每 次 都 不一樣',
    note: '老師 依 課本、習作 設計 的 練習（預覽 版）。每 個 英文 字 下面：中文；右上角 可以 開 雙語 注音／KK／IPA；點 一個 字 ＝ 再 聽 一次。',
    trail: ['🛁', '🛏️', '🍳', '🍽️', '🛋️', '🐶', '🐱', '🐰', '🐢', '🐦', '🐟', '💎'] },
  scenes: S, stu: STU, secs: SEC, qb: Q, quota: QUOTA });
console.log('g4l34 ok：動畫 ' + S.length + ' 頁（學生 版 ' + STU.length + ' 頁）、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + r.say + ' 句');
/* ⚔️ 左右 對戰「📖 短文」用 同 一份（vs/_more.js 讀）*/
require('fs').writeFileSync(require('path').join(__dirname, '_psg.json'), JSON.stringify({ PSG, PQ: PQ.map(x => ({ pid: x[0], q: x[1], o: x[2], row: x[4].replace(/[{}]/g, ''), z: x[5], why: x[6] })) }));
