/* review2/_test_data.js — 📝 Review 2 前測／後測＋😊 英語 學習 動機 問卷（2026-12-07 第八十次）
 * 照 老師 參賽 教案 附錄一、二（前後測 同構 平行 複本：A 聽力 25、B 閱讀 25、C 書寫 25、D 口說 25）、附錄三（四點 量表＋反向 題）。
 * 前測、後測：題型、題數、配分、難度 一樣，只 換 寵物、顏色、喜歡、會 做 的 字（兩 份 的 字 不 重複 當 正確 答案）。
 * 題目、選項 全 英文；意思 用 圖；題目 下面 一行 小 中文（第七十七次 老師：英文 題目 下 小 中文）。
 * 自然 的 口說 題 **不 先 播 正確 發音**（測 的 是 學生 自己 會 不會 唸）。 */
const PIC = {   /* 圖：寵物、喜歡 的 東西、會 做 的 事（不 用 容易 搞混 的 ✏️／✍️ 放 同 一題）*/
  rabbit: '🐰', bird: '🐦', cat: '🐱', dog: '🐶', fish: '🐟', turtle: '🐢', hamster: '🐹', parrot: '🦜', frog: '🐸', duck: '🦆',
  carrots: '🥕', bones: '🦴', apples: '🍎', bananas: '🍌', cookies: '🍪', eggs: '🥚', seeds: '🌻', balls: '⚽', bugs: '🐛', worms: '🪱', cheese: '🧀',
  sing: '🎤', read: '📖', dance: '💃', swim: '🏊', fly: '🕊️', run: '🏃', climb: '🧗', talk: '💬', jump: '🦘', draw: '🎨',
  /* 重做的 7 題（form('re')）才用的字 */
  monkey: '🐵', lion: '🦁', horse: '🐴', pig: '🐷', dinosaur: '🦖', tiger: '🐯', panda: '🐼', penguin: '🐧', books: '📚', flowers: '🌸', shoes: '👟', toys: '🧸', cook: '🍳', clap: '👏', skate: '🛹', write: '✍️',
  /* 第二次後測（form('post2')）才用的字 */
  bear: '🐻', cow: '🐮', fox: '🦊', zebra: '🦓', koala: '🐨', snake: '🐍', giraffe: '🦒', whale: '🐳', chicken: '🐔', milk: '🥛', rice: '🍚', water: '💧', bread: '🍞', walk: '🚶', ride: '🚴', paint: '🖌️', hug: '🤗', surf: '🏄', ski: '⛷️', hide: '🙈', wave: '👋', grapes: '🍇'
};
const COL = { red: '#E53935', blue: '#1E88E5', green: '#43A047', yellow: '#FDD835', purple: '#8E24AA', orange: '#FB8C00', pink: '#F48FB1', brown: '#8D5524', black: '#222', white: '#FAFAFA', gray: '#9E9E9E' };
/* type：lw 聽 字 選 圖（3 分）、ls 聽 句子 選 圖（5 分）、rd 讀 短文 回答（5 分）、wr 照 規則 打 句子（5 分）、sp 唸 句子（12.5 分）
 * o ＝ 選項（第一個 ＝ 正確，畫面 上 會 打亂）；c:1 ＝ 顏色 方塊 */
const KEEP = [0, 3, 5, 6, 7, 9, 11, 12, 14, 15, 17, 18];
function form(f) {
  if (f === 're') return reForm();
  if (f === 'post2') return post2Form();
  const P = f === 'pre';
  const lw = (w, o, c) => ({ p: 'A', type: 'lw', au: w, o: o, c: c ? 1 : 0, pts: 3 });
  const ls = (s, o) => ({ p: 'A', type: 'ls', au: s, o: o, pts: 5 });
  const rd = (q, zh, o, kind) => ({ p: 'B', type: 'rd', q: q, zh: zh, o: o, k: kind || 'pic', pts: 5 });
  const wr = (tiles, ans) => ({ p: 'C', type: 'wr', tiles: tiles, ans: ans, pts: 5 });
  const sp = (s, pic) => ({ p: 'D', type: 'sp', s: s, pic: pic, pts: 12.5 });
  const A = P ? [lw('rabbit', ['rabbit', 'turtle', 'cat', 'bird']), lw('carrots', ['carrots', 'cookies', 'apples', 'bones']), lw('dance', ['dance', 'sing', 'swim', 'read']),
    lw('yellow', ['yellow', 'orange', 'green', 'pink'], 1), lw('bird', ['bird', 'fish', 'frog', 'dog']),
    ls("She can sing.", ['sing', 'read', 'dance', 'swim']), ls("He likes apples.", ['apples', 'bananas', 'eggs', 'cookies'])]
    : [lw('turtle', ['turtle', 'rabbit', 'cat', 'bird']), lw('bones', ['bones', 'cookies', 'apples', 'carrots']), lw('swim', ['swim', 'sing', 'dance', 'read']),
    lw('purple', ['purple', 'pink', 'blue', 'red'], 1), lw('dog', ['dog', 'fish', 'frog', 'bird']),
    ls("She can read.", ['read', 'sing', 'dance', 'fly']), ls("He likes cookies.", ['cookies', 'apples', 'eggs', 'carrots'])];
  const story = P ? { t: 'About My Hamster', s: ['My name is Amy.', 'I have a hamster.', 'Her name is Mimi.', 'She’s brown.', 'She likes seeds.', 'She can climb.'] }
    : { t: 'About My Parrot', s: ['My name is Leo.', 'I have a parrot.', 'His name is Kiki.', 'He’s green.', 'He likes bananas.', 'He can talk.'] };
  const B = P ? [rd('What is Amy’s pet?', 'Amy 養 什麼？', ['hamster', 'rabbit', 'turtle', 'dog']), rd('What is her name?', '牠 叫 什麼 名字？', ['Mimi', 'Momo', 'Max', 'Coco'], 'txt'),
    rd('What color is she?', '牠 是 什麼 顏色？', ['brown', 'black', 'orange', 'gray'], 'col'), rd('What does she like?', '牠 喜歡 什麼？', ['seeds', 'bones', 'apples', 'bugs']),
    rd('What can she do?', '牠 會 做 什麼？', ['climb', 'swim', 'fly', 'sing'])]
    : [rd('What is Leo’s pet?', 'Leo 養 什麼？', ['parrot', 'duck', 'frog', 'cat']), rd('What is his name?', '牠 叫 什麼 名字？', ['Kiki', 'Kitty', 'Lucky', 'Bobo'], 'txt'),
    rd('What color is he?', '牠 是 什麼 顏色？', ['green', 'blue', 'yellow', 'white'], 'col'), rd('What does he like?', '牠 喜歡 什麼？', ['bananas', 'cheese', 'eggs', 'worms']),
    rd('What can he do?', '牠 會 做 什麼？', ['talk', 'run', 'jump', 'read'])];
  const C = P ? [wr(['my', 'name', 'is', 'amy'], 'My name is Amy.'), wr(['i', 'have', 'a', 'cat'], 'I have a cat.'), wr(['she’s', 'yellow'], 'She’s yellow.'),
    wr(['he', 'likes', 'fish'], 'He likes fish.'), wr(['his', 'name', 'is', 'max'], 'His name is Max.')]
    : [wr(['my', 'name', 'is', 'ken'], 'My name is Ken.'), wr(['i', 'have', 'a', 'dog'], 'I have a dog.'), wr(['he’s', 'blue'], 'He’s blue.'),
    wr(['she', 'likes', 'balls'], 'She likes balls.'), wr(['her', 'name', 'is', 'coco'], 'Her name is Coco.')];
  const D = P ? [sp('I have a rabbit.', 'rabbit'), sp('She likes carrots.', 'carrots')] : [sp('I have a turtle.', 'turtle'), sp('He likes worms.', 'worms')];
  /* 第八十五次（老師 選 A）：19 ➜ 12 題（A 聽 4、B 讀 3、C 打 3、D 說 2；四 部分 還是 各 25 分）。
   * 留下 的 題目 ＝ 舊 題 的 第 KEEP 題（oi ＝ 舊 題號）：已經 做過 19 題 前測 的 班，分析 時 只 比 這 12 題（同 一批 題 前後 比，公平）。
   * 挑 題 的 原則：四 部分 都 留（內容 效度）、每 個 句型 至少 一題（寵物／顏色／喜歡／會）、留 鑑別 力 高 的 句子 層次 題（聽 句子、讀 短文、打 句子），刪 跟 別 題 重複 的 單字 題。 */
  const ALL = A.concat(B, C, D), PTS = [5, 5, 7.5, 7.5, 8, 8, 9, 8, 8, 9, 12.5, 12.5];
  return { story: story, items: KEEP.map((oi, j) => Object.assign({}, ALL[oi], { oi: oi, pts: PTS[j] })), all19: ALL.length };
}
/* 🔁 前測的「聽、讀」重做（老師 2026-12-27：「402 班的前測 : 乙 只重做「聽、讀」7 題」「新的前測題目 : 必須和 舊的前測題目 完全不同」）
 * 12/24 前測大部分是兩人一台，旁邊有同學幫忙 ➜ 12/28 每人一台，聽 4 題、讀 3 題重做；打字、說沿用 12/24 的分數。
 * 題型、題數、配分、難度跟舊的一樣（分數才能放在一起算、才能跟後測比）；每一個答案、每一個選項、句子、短文、名字都換掉。
 * reCheck()：新題目用到的字，舊前測（連以前刪掉的題目）一個都不可以出現；也不可以是後測的答案。不對 ＝ build 失敗。 */
function reForm() {
  const it = (p, type, o, pts, x) => Object.assign({ p, type, o, pts, c: 0 }, x);
  const story = { t: 'About My Dinosaur', s: ['My name is Ben.', 'I have a dinosaur.', 'His name is Sunny.', 'He’s red.', 'He likes grass.', 'He can skate.'] };
  return { story, items: [
    it('A', 'lw', ['monkey', 'lion', 'horse', 'pig'], 5, { au: 'monkey' }), it('A', 'lw', ['blue', 'red', 'white', 'purple'], 5, { au: 'blue', c: 1 }),
    it('A', 'ls', ['draw', 'run', 'cook', 'clap'], 7.5, { au: 'He can draw.' }), it('A', 'ls', ['books', 'flowers', 'shoes', 'toys'], 7.5, { au: 'She likes books.' }),
    it('B', 'rd', ['dinosaur', 'tiger', 'panda', 'penguin'], 8, { q: 'What is Ben’s pet?', zh: 'Ben 養 什麼？', k: 'pic' }), it('B', 'rd', ['red', 'white', 'purple', 'blue'], 8, { q: 'What color is he?', zh: '牠 是 什麼 顏色？', k: 'col' }),
    it('B', 'rd', ['skate', 'jump', 'write', 'cook'], 9, { q: 'What can he do?', zh: '牠 會 做 什麼？', k: 'pic' })].map((x, j) => Object.assign(x, { oi: KEEP[j] })), all19: 7 };
}
/* 🏆 第二次後測（老師 2026-12-27 訊息 92：「第二篇做完的學生，請務必做第二次完全不同題目的後測，依此判斷學生第二次後測成績是否進步。」）
 * 12 題，題型、題數、配分跟前測、第一次後測一樣（分數才能放在一起比）；沒有問卷。
 * 字、句子、短文、名字全部沒有考過；顏色只有 11 種 ➜ 選項會重複，但是「答案」的顏色沒有考過。p2Check()：不對 ＝ build 失敗。 */
function post2Form() {
  const it = (p, type, pts, x) => Object.assign({ p, type, pts, c: 0 }, x);
  const story = { t: 'About My Koala', s: ['My name is Mia.', 'I have a koala.', 'Her name is Lulu.', 'She’s gray.', 'She likes leaves.', 'She can surf.'] };
  return { story, items: [
    it('A', 'lw', 5, { au: 'bear', o: ['bear', 'cow', 'fox', 'zebra'] }), it('A', 'lw', 5, { au: 'black', o: ['black', 'orange', 'white', 'pink'], c: 1 }),
    it('A', 'ls', 7.5, { au: 'She can walk.', o: ['walk', 'ride', 'paint', 'hug'] }), it('A', 'ls', 7.5, { au: 'He likes milk.', o: ['milk', 'rice', 'water', 'bread'] }),
    it('B', 'rd', 8, { q: 'What is Mia’s pet?', zh: 'Mia 養 什麼？', o: ['koala', 'snake', 'giraffe', 'whale'], k: 'pic' }), it('B', 'rd', 8, { q: 'What color is she?', zh: '牠 是 什麼 顏色？', o: ['gray', 'white', 'orange', 'black'], k: 'col' }),
    it('B', 'rd', 9, { q: 'What can she do?', zh: '牠 會 做 什麼？', o: ['surf', 'ski', 'hide', 'wave'], k: 'pic' }),
    it('C', 'wr', 8, { tiles: ['my', 'name', 'is', 'tom'], ans: 'My name is Tom.' }), it('C', 'wr', 8, { tiles: ['he’s', 'pink'], ans: 'He’s pink.' }), it('C', 'wr', 9, { tiles: ['he', 'likes', 'corn'], ans: 'He likes corn.' }),
    it('D', 'sp', 12.5, { s: 'I have a chicken.', pic: 'chicken' }), it('D', 'sp', 12.5, { s: 'She likes grapes.', pic: 'grapes' })].map((x, j) => Object.assign(x, { oi: KEEP[j] })), all19: 12 };
}
/* 共用：一份題目裡用到的字（不算 my name is…這種句型的字）*/
const FN = /^(about|my|name|is|i|have|a|his|her|he|she|he's|she's|likes|can|what|color|do|does|like|pet|amy's|leo's|ben's|mia's|s)$/, WD = L => [].concat(...L).join(' ').replace(/[’]/g, "'").toLowerCase().split(/[^a-z']+/).filter(w => w && !FN.test(w));
const allW = (m, old) => WD([m.story.t, m.story.s].concat(m.items.map(x => [].concat(x.o || [], x.au || [], x.q || [], x.tiles || [], x.ans || [], x.s || [])), old || []));
const OLD1 = 'rabbit turtle cat bird carrots cookies apples bones dance sing swim read yellow orange green pink fish frog dog bananas eggs mimi momo max coco seeds bugs', OLD2 = 'turtle rabbit cat bird bones cookies apples carrots swim sing dance read purple pink blue red dog fish frog fly eggs parrot duck kiki kitty lucky bobo green yellow white bananas cheese worms talk run jump ken coco balls';
const same = (a, b, bad) => a.items.forEach((x, j) => { const q = b.items[j]; if (x.p !== q.p || x.type !== q.type || x.pts !== q.pts || (x.o || []).length !== (q.o || []).length || !!x.c !== !!q.c || (x.tiles || []).length !== (q.tiles || []).length) bad.push('第 ' + (j + 1) + ' 題的題型、配分、選項數跟舊的不一樣'); });
const ansOf = m => m.items.map(x => x.o ? x.o[0] : x.ans || x.s);
function reCheck() {
  const pre = form('pre'), post = form('post'), re = reForm(), bad = [], P = allW(pre, [OLD1]);
  allW(re).forEach(w => { if (P.includes(w)) bad.push('舊前測有「' + w + '」'); });
  const PA = ansOf(post); re.items.forEach(x => { if (PA.includes(x.o[0])) bad.push('後測的答案也是「' + x.o[0] + '」'); });
  same(re, pre, bad); if (bad.length) throw new Error('重做的前測題目：' + bad.join('、')); return re.items.length;
}
function p2Check() {
  const pre = form('pre'), post = form('post'), re = reForm(), p2 = post2Form(), bad = [], C = Object.keys(COL), used = allW(pre, [OLD1]).concat(allW(post, [OLD2]), allW(re));
  allW(p2).forEach(w => { if (!C.includes(w) && used.includes(w)) bad.push('以前考過「' + w + '」'); });
  const A = ansOf(pre).concat(ansOf(post), ansOf(re), ['yellow', 'purple', 'brown', 'green', 'blue', 'red']); ansOf(p2).forEach(w => { if (A.includes(w)) bad.push('答案以前考過「' + w + '」'); });
  p2.items.forEach(x => (x.o || []).concat(x.pic || []).forEach(w => { if (!PIC[w] && !COL[w]) bad.push('沒有圖「' + w + '」'); }));
  same(p2, post, bad); if (bad.length) throw new Error('第二次後測題目：' + bad.join('、')); return p2.items.length;
}
/* 😊 英語 學習 動機 問卷（四點 量表：😄 4 非常 同意、🙂 3 同意、😐 2 不 同意、😟 1 非常 不 同意；rev:1 ＝ 反向 題，分析 時 5−分數）
 * 核心 8 題 前測、後測 都 問（才 能 比 前後）；po:1 ＝ 後測 才 問（Review 2 的 學習 經驗，前測 還 沒 用 過）。
 * 依據（老師 教案 附錄三 的 向度）：學習 興趣、自我 效能（Bandura）、口說 自信、書寫 自信、堅持、反向 題（焦慮）、SEL 安全感＋本 單元 的 操作、提醒、AI 分析、合作、作品 */
const SV = [
  { k: 'int', d: '興趣', t: '我 喜歡 上 英文 課。' },
  { k: 'eff', d: '自信', t: '我 覺得 我 可以 學好 英文。' },
  { k: 'rd', d: '閱讀', t: '我 看得懂 簡單 的 英文 短文。' },
  { k: 'sp', d: '口說', t: '我 敢 開口 說 英文 句子。' },
  { k: 'wr', d: '書寫', t: '我 會 自己 打 出 正確 的 英文 句子（大寫、空格、句點）。' },
  { k: 'per', d: '堅持', t: '遇到 不會 的 英文，我 會 再 試 一次。' },
  { k: 'anx', d: '反向', t: '上 英文 課 的 時候，我 常常 覺得 很 緊張。', rev: 1 },
  { k: 'sel', d: '安全感', t: '在 英文 課 唸錯、寫錯 也 沒 關係，同學 和 老師 會 幫 我。' },
  { k: 'qr', d: '操作', t: '掃 QR Code 進來 寫 短文 很 容易。', po: 1 },
  { k: 'hint', d: '提醒', t: '打字 的 小 提醒（大寫、空格、句點）幫助 我 打對 句子。', po: 1 },
  { k: 'ai', d: '錄音 分析', t: '錄音 的 分數 和 說明 讓 我 想 再 錄 一次。', po: 1 },
  { k: 'pair', d: '合作', t: '跟 同學 一起 完成，讓 我 學得 更 好。', po: 1 },
  { k: 'art', d: '作品', t: '看到 自己 的 寵物 圖 和 作品牆，我 更 想 寫 英文。', po: 1 }
];
/* 第八十五次：問卷 核心 8 ➜ 6 題（留 興趣、自信、口說、書寫、堅持、反向 焦慮；刪 閱讀、安全感），後測 多 問 的 5 ➜ 3 題（留 錄音 分析、合作、作品；刪 操作、提醒）。
 * 刪掉 的 題目 標 off:1（舊 資料 還 看得到，分析 不 算）。 */
['rd', 'sel', 'qr', 'hint'].forEach(k => { SV.find(x => x.k === k).off = 1; });
module.exports = { form, SV, PIC, COL, KEEP, reCheck, p2Check };
