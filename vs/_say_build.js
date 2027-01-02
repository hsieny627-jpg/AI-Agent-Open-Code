/* vs/_say_build.js — 🎤 左右對戰的口說題「試玩頁」（老師 2026-12-29 訊息 143）：node vs/_say_build.js
 *   產生 ① vs/t/3_say.js、vs/t/4_say.js（題目）② vs/say.html（＝ vs/index.html 加上口說；正式的 vs/index.html 一個字都不動，老師說可以才放進現場任務）
 *   題目：看中文說英文、問句、看圖聽問題回答；句子、逐字中文、美式錄音、圖全部用期末句型網站已經有的（少一個 ＝ 停）。第幾題（i）只可以接在後面
 *   先 build：g3sent／g4sent ➜ node vs/_build.js ➜ node vs/_say_build.js。量測 node vs/_verify_say.js */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), ERR = [];
const akey = s => String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const PETS4 = ['cat', 'dog', 'bird', 'fish', 'rabbit', 'turtle'], HP = {};
const ART = { 3: require('../g3mid/_fin_art.js'), 4: require('../g4l34/_art.js') }, TOP = {};
for (const g of [3, 4]) {
  const dir = 'g' + g + 'sent', A = JSON.parse(fs.readFileSync(path.join(ROOT, dir, 'audio/aud.js'), 'utf8').match(/=(\{.*\})/s)[1]), LN = {}, AZ = {}; let se = null;
  new Function('VST', fs.readFileSync(path.join(__dirname, 't', g + '_se.js'), 'utf8'))(x => { se = x; });
  /* 逐字中文、整句中文：跟期末句型左右對戰同一份 */
  const join = t => t.map(x => x[0]).join(' ').replace(/ ([’'.,?!])/g, '$1');
  se.qs.forEach(q => q && (q.gl || []).forEach(l => { const en = join(l.t); if (!LN[en]) LN[en] = l.t.map(x => [x[0], x[1]]); if (q.gl.length === 1 && q.az && !AZ[en]) AZ[en] = q.az; }));
  const src = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8'), i0 = src.indexOf('var FX = '), FX = eval('(' + src.slice(i0 + 9, src.indexOf(', FN = {', i0)).replace(/\/\*FALLX\*\//, '') + ')'); FX[g].forEach(x => { const en = x[0].join(' '); if (!AZ[en]) AZ[en] = x[2]; });
  /* 期末句型網站沒有錄音的句子（12/31 做的 11 句）＝ vs/sayau/；三年級 I’m／You’re／No, I’m not. I’m … 的逐字中文、整句中文 ＝ 用 He’s … 那一句的形容詞拼出來 */
  const XA = JSON.parse(fs.readFileSync(path.join(__dirname, 'sayau/list.json'), 'utf8')), ADJ3 = ['tall', 'short', 'strong', 'thin', 'tired', 'angry', 'happy', 'sad'];
  if (g === 3) ADJ3.forEach(a => { const h = LN['He’s ' + a + '.'], z = AZ['He’s ' + a + '.'], no = LN['No, I’m not.'], nz = AZ['No, I’m not.']; if (!h || !z || !no || !nz) { ERR.push('三年級缺 He’s ' + a + '. 或 No, I’m not.'); return; }
    const w = h[h.length - 1], put = (en, t, m) => { if (!LN[en]) LN[en] = t; if (!AZ[en]) AZ[en] = m; }, me = z.replace(/^他/, '我');
    put('I’m ' + a + '.', [['I', '我'], ['’m', '是'], w], me); put('You’re ' + a + '.', [['You', '你'], ['’re', '是'], w], z.replace(/^他/, '你')); put('No, I’m not. I’m ' + a + '.', no.concat(LN['I’m ' + a + '.']), nz + ' ' + me); });
  const au = en => { const k = akey(en), a = A[k] || A['m:' + k]; if (!a && XA[k]) { if (!fs.existsSync(path.join(__dirname, 'sayau', XA[k][0]))) ERR.push('沒有這個檔：sayau/' + XA[k][0]); return '../vs/sayau/' + XA[k][0]; }   /* 🔒 一定要寫 ../vs/：大螢幕（live/）、老師看板（teacher/）也用同一個路徑；以前寫 sayau/… ➜ 大螢幕唸不出來（2027-01-01 修好）*/ if (!a) { ERR.push(g + ' 年級沒有錄音：' + en); return ''; } const f = '../' + dir + '/audio/' + (Array.isArray(a) ? a[0] : a); if (!fs.existsSync(path.join(__dirname, f))) ERR.push('沒有這個檔：' + f); return f; };
  const gl = en => { if (!LN[en]) { ERR.push(g + ' 年級沒有逐字中文：' + en); return [[en, '']]; } return LN[en]; }, az = en => { if (!AZ[en]) { ERR.push(g + ' 年級沒有整句中文：' + en); return ''; } return AZ[en]; };
  /* 〔高階〕用：指定男聲（m）、女聲（f）。沒有那一種聲音 ＝ 停（不可以用女聲說男生的話）*/
  const auv = (en, v) => { if (!v) return au(en); const k = akey(en), m = v === 'm', a = m ? A['m:' + k] : A[k], x = m ? XA['m:' + k] : XA[k], f = a ? '../' + dir + '/audio/' + (Array.isArray(a) ? a[0] : a) : x ? '../vs/sayau/' + x[0] : ''; if (!f) { ERR.push(g + ' 年級沒有' + (m ? '男聲' : '女聲') + '錄音：' + en); return ''; } if (!fs.existsSync(path.join(__dirname, f))) ERR.push('沒有這個檔：' + f); return f; };
  const has = en => !!(LN[en] && (A[akey(en)] || A['m:' + akey(en)] || XA[akey(en)]) && AZ[en]);
  const svg = k => { if (!ART[g].SCENE[k]) ERR.push('沒有圖：' + k); return '<svg class="scv" viewBox="0 0 200 130">' + ART[g].SCENE[k] + '</svg>'; };
  const Q = [], say = (f, en) => { if (!has(en)) return; Q.push({ f, en, ty: 'zh' }); }, pic = (f, k, ask, qen, en, two) => { if (!has(en)) return; Q.push({ f, en, ty: 'pic', k, ask, qen, two }); };
  if (g === 3) {
    const ADJ = ['tall', 'short', 'strong', 'thin', 'tired', 'angry', 'happy', 'sad'], NO = { tall: 'short', short: 'tall', strong: 'thin', thin: 'strong', tired: 'happy', angry: 'happy', happy: 'sad', sad: 'happy' };
    ADJ.forEach(a => ['He is', 'She is', 'I am', 'You are'].forEach(p => say('s1', p + ' ' + a + '.'))); ADJ.forEach(a => say('s2', 'Are you ' + a + '?'));
    ADJ.forEach((a, n) => { const G = n % 2 ? 'G' : 'B', H = n % 2 ? 'B' : 'G'; pic('s3', a + G, '圖是你。聽問題，用英文回答', 'Are you ' + a + '?', 'Yes, I am.', 1); pic('s3', NO[a] + H, '圖是你。聽問題，用英文回答', 'Are you ' + a + '?', 'No, I’m not.', 1); });
    /* 三年級 期末句型 口說 5 題用的（老師 2026-12-31 訊息 175、177；🔒 只可以接在後面） */
    const Q6 = { tall: 'short', short: 'tall', strong: 'thin', thin: 'strong', tired: 'happy', angry: 'happy', happy: 'sad', sad: 'happy' };
    ADJ.forEach(a => ['He’s', 'She’s'].forEach(p => say('s4', p + ' ' + a + '.'))); ADJ.forEach(a => ['I’m', 'You’re'].forEach(p => say('s5', p + ' ' + a + '.')));
    ADJ.forEach((a, n) => pic('s6', a + (n % 2 ? 'G' : 'B'), '圖是你。聽問題，用英文回答', 'Are you ' + Q6[a] + '?', 'No, I’m not. I’m ' + a + '.'));
  } else {
    const RM = { bath: 'bathroom', kit: 'kitchen', bed: 'bedroom', din: 'dining room', liv: 'living room' }, PET = ['cat', 'dog', 'bird', 'fish', 'rabbit', 'turtle'], R = Object.keys(RM);
    R.forEach(r => ['He is', 'She is', 'I am', 'You are'].forEach(p => say('s1', p + ' in the ' + RM[r] + '.'))); ['Where is he?', 'Where is she?', 'Where are you?', 'Where is your mom?', 'Where is your dad?'].forEach(s => say('s2', s)); PET.forEach(p => say('s3', 'Do you have a ' + p + '?')); PET.forEach(p => say('s4', 'I have a ' + p + '.'));
    const W = [['mom', 'Where’s your mom?', 'She’s'], ['dad', 'Where’s your dad?', 'He’s'], ['B', 'Where’s he?', 'He’s'], ['G', 'Where’s she?', 'She’s'], ['I', 'Where are you?', 'I’m']]; R.forEach(r => W.forEach(w => pic('s5', 'r_' + r + '_' + w[0], '看圖，聽問題，用英文回答', w[1], w[2] + ' in the ' + RM[r] + '.')));
    PET.forEach((p, n) => { const o = PET[(n + 1 + n % 3) % 6]; pic('s6', 'pt_' + p, '圖是你養的寵物。聽問題，用英文回答', 'Do you have a ' + p + '?', 'Yes, I do.', 1); pic('s6', 'pt_' + o, '圖是你養的寵物。聽問題，用英文回答', 'Do you have a ' + p + '?', 'No, I don’t.', 1); });
    /* 四年級（2027-01-01，總清單 1-2）：問「在哪裡」多 4 個家人、回答「我在…」補客廳 ➜ 逐字中文、整句中文 ＝ 用「Where is your mom?」「I am in the living room.」那兩句換一個字（家人的中文跟整個網站一樣：哥哥、姊姊、奶奶、爺爺） */
    const FAM4 = [['brother', '哥哥'], ['sister', '姊姊'], ['grandma', '奶奶'], ['grandpa', '爺爺']];
    { const m = LN['Where is your mom?'], mz = AZ['Where is your mom?'], lv = LN['I am in the living room.'], lz = AZ['I am in the living room.']; if (!m || !mz || !lv || !lz) ERR.push('四年級缺 Where is your mom? 或 I am in the living room.');
      else { FAM4.forEach(([w, z]) => { const en = 'Where is your ' + w + '?'; if (!LN[en]) LN[en] = m.slice(0, -1).concat([[w + '?', z]]); if (!AZ[en]) AZ[en] = mz.replace('媽媽', z); }); const en = 'I’m in the living room.'; if (!LN[en]) LN[en] = [['I', '我'], ['’m', '是']].concat(lv.slice(2)); if (!AZ[en]) AZ[en] = lz; } }
    /* 口說 5 題：每一回合都要換單字 ➜ 多 4 題（nw ＝ 第幾批後來加的；🔒 只可以接在後面，試用頁 4_say.js 不放）*/
    const n0 = Q.length; FAM4.slice(0, 3).forEach(([w]) => say('s2', 'Where is your ' + w + '?')); pic('s5', 'r_liv_I', '看圖，聽問題，用英文回答', 'Where are you?', 'I’m in the living room.'); if (Q.length !== n0 + 4) ERR.push('四年級新的 4 題，少了 ' + (n0 + 4 - Q.length) + ' 題（沒有中文或錄音）'); Q.slice(n0).forEach(q => { q.nw = 1; });
    /* 第 4 個家人那一句（老師 2027-01-01 訊息 188：「放」）➜ 第 2 批，接在最後面（題號 51） */
    const n1 = Q.length; say('s2', 'Where is your ' + FAM4[3][0] + '?'); if (Q.length !== n1 + 1) ERR.push('四年級第 4 個家人那一句沒有中文或錄音'); else Q[n1].nw = 2;
  }
  /* 〔高階〕多出來的句子：逐字中文、整句中文 ＝ 用已經有的句子拼起來 */
  if (g === 4) { const no = LN['No, I don’t.'], nz = AZ['No, I don’t.']; PETS4.forEach(p => { const h = LN['I have a ' + p + '.'], z = AZ['I have a ' + p + '.'], en = 'No, I don’t. I have a ' + p + '.'; if (!no || !nz || !h || !z) { ERR.push('四年級缺 I have a ' + p + '.'); return; } if (!LN[en]) LN[en] = no.concat(h); if (!AZ[en]) AZ[en] = nz + ' ' + z; }); }
  /* 對照句：電腦用來分辨「說的是不是這一句」➜ 選字不一樣的 8 句 */
  const NEW3 = q => q.nw || g === 3 && /^s[456]$/.test(q.f), ALL = [...new Set(Q.map(q => q.en))], ALL0 = [...new Set(Q.filter(q => !NEW3(q)).map(q => q.en))], ws = s => s.toLowerCase().replace(/[.,?!]/g, '').replace(/[’]/g, "'").split(' '), foil = (en, n, L) => { const W = ws(en), sc = s => ws(s).filter(w => W.indexOf(w) >= 0).length / Math.max(W.length, ws(s).length); return L.filter(s => s !== en && sc(s) < .55).map((s, i) => [(i * 7 + n * 3) % 31, s]).sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => x[1]); };
  /* 🎬 情境動畫：每一題配一個小故事（一問一答，或兩句話）。t ＝ 等一下要說的是第幾句（0｜1）。沒有逐字中文、整句中文、錄音 ＝ build 失敗 */
  const ZH = { 'Where’s he?': '他 在 哪裡？', 'Where’s she?': '她 在 哪裡？', 'Where’s your mom?': '你的 媽媽 在 哪裡？', 'Where’s your dad?': '你的 爸爸 在 哪裡？' }, iaz = en => AZ[en] || ZH[en] || (ERR.push(g + ' 年級情境沒有整句中文：' + en), ''), one = (en, ic) => ({ ic, en, gl: gl(en), au: au(en), az: iaz(en) });
  const story = (q, i) => { const A = '🧒', B = '👧', mk = (a, b, t, k, sm) => ({ t, pic: svg(k), a: one(a, A), b: one(b, sm ? A : B) }), e = q.en; let m;
    if (q.ty === 'pic') return mk(q.qen, e, 1, q.k);
    if (g === 4) { const RK = { bathroom: 'bath', kitchen: 'kit', bedroom: 'bed', 'dining room': 'din', 'living room': 'liv' }, RL = Object.keys(RK), rm = RL[i % 5], rmW = who => { for (let z = 0; z < 5; z++) { const r = RL[(i + z) % 5]; if (has(who + ' in the ' + r + '.')) return r; } return rm; };   /* 有一間房間的句子沒有逐字中文 ➜ 換下一間 */
      if ((m = /^(He is|She is|I am|You are) in the (.*)\.$/.exec(e))) return mk({ 'He is': 'Where is he?', 'She is': 'Where is she?', 'I am': 'Where are you?', 'You are': 'Where are you?' }[m[1]], e, 1, 'r_' + RK[m[2]] + '_' + { 'He is': 'B', 'She is': 'G', 'I am': 'I', 'You are': i % 2 ? 'G' : 'B' }[m[1]], m[1] === 'You are');
      if ((m = /^Where (is|are) (.*)\?$/.exec(e))) { const w = { he: ['He is', 'B'], she: ['She is', 'G'], you: ['I am', 'I'], 'your mom': ['She is', 'mom'], 'your dad': ['He is', 'dad'], 'your brother': ['He is', 'B'], 'your sister': ['She is', 'G'], 'your grandma': ['She is', 'gma'], 'your grandpa': ['He is', 'gpa'] }[m[2]], r = rmW(w[0]); return mk(e, w[0] + ' in the ' + r + '.', 0, 'r_' + RK[r] + '_' + w[1]); }
      if ((m = /^Do you have a (.*)\?$/.exec(e))) return mk(e, 'Yes, I do.', 0, 'pt_' + m[1]);
      if ((m = /^I have a (.*)\.$/.exec(e))) return mk('Do you have a ' + m[1] + '?', e, 1, 'pt_' + m[1]); }
    else { const NO = { tall: 'short', short: 'tall', strong: 'thin', thin: 'strong', tired: 'happy', angry: 'happy', happy: 'sad', sad: 'happy' }, OT = { 'He is': 'She is', 'She is': 'He is', 'I am': 'You are', 'You are': 'I am', 'He’s': 'She’s', 'She’s': 'He’s', 'I’m': 'You’re', 'You’re': 'I’m' }, SX = { 'He is': 'B', 'She is': 'G', 'I am': 'G', 'You are': 'B', 'He’s': 'B', 'She’s': 'G', 'I’m': 'G', 'You’re': 'B' };
      if ((m = /^(He is|She is|I am|You are|He’s|She’s|I’m|You’re) (.*)\.$/.exec(e))) { const sb = OT[m[1]], ad = [NO[m[2]]].concat(Object.keys(NO)).find(x => x !== m[2] && has(sb + ' ' + x + '.')); return mk(sb + ' ' + ad + '.', e, 1, m[2] + SX[m[1]], 1); }
      if ((m = /^Are you (.*)\?$/.exec(e))) return mk(e, 'Yes, I am.', 0, m[1] + (i % 2 ? 'G' : 'B')); }
    ERR.push('沒有情境：' + e); };
  const qs = Q.map((q, i) => { const p = q.ty === 'pic', yes = { 3: ['Yes, I am.', 'No, I’m not.'], 4: ['Yes, I do.', 'No, I don’t.'] }[g], Z = az(q.en), o = q.two ? [q.en].concat(yes.filter(x => x !== q.en)) : [q.en], L = en => ({ au: [au(en)], t: gl(en) });
    return { i, f: q.f, nw: q.nw, t: (p ? q.k + '｜' + q.qen : '看中文說英文｜' + Z.replace(/ /g, '')), o, ot: o, h: o.map(() => ''), gl: p ? [L(q.qen), L(q.en)] : [L(q.en)], az: Z, ae: q.en,
      spk: { ty: q.ty, az: Z.replace(/ /g, ''), zh: Z, gl: gl(q.en), au: au(q.en), fo: foil(q.en, i, NEW3(q) ? ALL : ALL0).map(au), pic: p ? svg(q.k) : undefined, qau: p ? au(q.qen) : undefined, qen: p ? q.qen : undefined, ask: p ? q.ask : undefined, it: story(q, i) } }; });
  HP[g] = { au: auv, gl, az, svg, css: ART[g].CSS || '', foil: (en, n) => foil(en, n, [...new Set(ALL.concat(g === 3 ? [] : PETS4.map(p => 'I have a ' + p + '.')))].filter(has)).map(au) };
  const seq = g === 3 ? ['s1', 's3', 's1', 's2', 's3', 's1', 's2', 's3', 's1', 's3'] : ['s1', 's5', 's3', 's6', 's2', 's5', 's1', 's4', 's6', 's5'];
  TOP[g] = { k: 'say', g, nm: '🎤 ' + (g === 3 ? '三' : '四') + '年級 口說', css: ART[g].CSS || '', qs, seq, sqp: 0, ls: 0 };
  /* 口說試用頁（3_say.js）只有 s1～s3；三年級 s4～s6 只給正式的〔基礎〕（3_sayb.js）用 */
  fs.writeFileSync(path.join(__dirname, 't', g + '_say.js'), 'VST(' + JSON.stringify(Object.assign({}, TOP[g], { qs: qs.filter(q => !NEW3(q)) })) + ');');
  const n = {}; qs.forEach(q => { n[q.f] = (n[q.f] || 0) + 1; }); console.log('🎤 ' + g + ' 年級 口說 ' + qs.length + ' 題', JSON.stringify(n)); }

/* 🎤 口說 5 題（獨立主題 say5，正式的現場任務；老師 2026-12-30 訊息 162～165）➜ vs/t/4_say5.js */
{ const S5 = require('./_say5.js'), T5 = S5.topic(TOP[4]); if (T5.qs.length !== S5.N) ERR.push('口說 5 題的題數變了：' + T5.qs.length + '（_say5.js 的 N ＝ ' + S5.N + '；第幾題只可以接在後面）'); /* 平板上還開著 12/30 以前的 index.html（那時候還不認得口說主題）➜ 題目檔自己把網頁換到 say.html；新的 index.html 會自己換，不會走到這裡 */
  const G5 = "if(typeof location!=='undefined'&&/\\/vs\\/(index\\.html)?$/.test(location.pathname)&&/[?&]live=/.test(location.search))location.replace('say.html'+location.search);else ";
  fs.writeFileSync(path.join(__dirname, 't', '4_say5.js'), G5 + 'VST(' + JSON.stringify(T5) + ');'); fs.writeFileSync(path.join(__dirname, 't', S5.KB.replace(/^/, '4_') + '.js'), G5 + 'VST(' + JSON.stringify(S5.basic(T5)) + ');'); console.log('🎤 口說 5 題 ' + T5.qs.length + ' 題（〔基礎〕一樣多）');
  /* 三年級 期末句型 口說〔基礎〕5 題（老師 2026-12-31 訊息 175、176、177）➜ vs/t/3_sayb.js */
  const T3 = S5.topic(TOP[3]); if (T3.qs.length !== S5.N3) ERR.push('三年級口說的題數變了：' + T3.qs.length + '（_say5.js 的 N3 ＝ ' + S5.N3 + '；第幾題只可以接在後面）'); fs.writeFileSync(path.join(__dirname, 't', '3_' + S5.KB + '.js'), G5 + 'VST(' + JSON.stringify(S5.basic(T3)) + ');'); console.log('🎤 三年級 口說〔基礎〕' + T3.qs.length + ' 題'); }

/* 🎤 口說〔高階〕5 題（老師 2026-12-31 訊息 180、2027-01-01 訊息 188）➜ vs/t/3_sayc.js、4_sayc.js。預覽：老師說可以才放進現場任務 */
{ const SC = require('./_sayc.js'); [3, 4].forEach(g => { const T = SC.topic(g, HP[g]), n = {}; T.qs.forEach(q => { n[q.f] = (n[q.f] || 0) + 1; }); fs.writeFileSync(path.join(__dirname, 't', g + '_' + SC.K + '.js'), 'VST(' + JSON.stringify(T) + ');'); console.log('🎤 ' + g + ' 年級 口說〔高階〕' + T.qs.length + ' 題', JSON.stringify(n)); }); }

/* ── vs/say.html ── */
/* 口說 5 題：開始以前的計分說明、〔再 PK 一場〕（class、id 一律 s5 開頭）*/
const S5CSS = '.s5p{margin:4px 0;font-size:27px;font-weight:700;line-height:1.45}' +
  '@media (max-height:640px){.s5p{font-size:22px;line-height:1.35}}' +
  /* ⏱ 倒數移到上面那一條（在最下面會蓋住〔下一題〕〔回我的成績〕）*/
  'body.s5.sayq.stpon #vbeam{display:none!important}body.s5.sayq.stpon.playing #vsplit{top:calc(var(--sh) + var(--sv))}' +   /* 上面那一條（vs/_step.js）亮著 ➜ 倒數放在分數那一排的中間，中間那一條收起來 */
  'body.s5.sayq.stpon #vrnd{display:none}body.s5.sayq.stpon.playing #vcv[hidden]~#xlvT.on{top:calc(var(--sh) + (var(--sv) - 32px) / 2)!important;height:32px;box-sizing:border-box;padding:0 14px!important;font-size:20px!important}@media (min-width:1500px){body.s5.sayq.stpon.playing #vcv[hidden]~#xlvT.on{top:calc(var(--sh) + (var(--sv) - 42px) / 2)!important;height:42px;font-size:27px!important}}' +   /* 說到第幾題 ＝ 上面那一條的 5 個圓點 ➜ 中間只留時間 */
  'body.s5.sayq.playing:not(.stpon) #vsplit{top:calc(clamp(54px,8vh,74px) + clamp(30px,4.4vh,42px))}body.s5.sayq #vbeam b,body.s5.sayq #vbeam canvas{visibility:hidden}body.s5.sayq:not(.stpon) #xlvT{top:calc(clamp(54px,8vh,74px) + 1px)!important;bottom:auto!important;height:calc(clamp(30px,4.4vh,42px) - 3px);box-sizing:border-box;padding:0 16px!important;border-width:2px;font-size:clamp(20px,2.9vh,28px)!important;gap:8px!important;box-shadow:none}body.s5.sayq:not(.stpon) #xlvT small{font-size:.64em}' +
  'body.s5p .syh.syxe{padding-bottom:84px}body.s5one #s5pk{display:none}#s5pk{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:60;min-height:60px;padding:6px 26px;border-radius:32px;border:4px solid #FFD54F;background:#B45309;color:#fff;font-size:28px;font-weight:900;font-family:inherit;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.45)}';
let H = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8'); const rp = (a, b, n) => { const c = H.split(a).length - 1; if (c !== (n || 1)) { ERR.push('say.html 找不到要改的地方（' + c + ' 個）：' + a.slice(0, 70)); return; } H = H.split(a).join(b); };
rp('rt: q.rt, nk: q.nk, sq: q.sq, wd: q.wd, sy: q.sy, cmp: q.cmp, pas: q.pas }; })', 'rt: q.rt, nk: q.nk, sq: q.sq, wd: q.wd, spk: q.spk, wk: q.wk }; })');
rp("    document.body.classList.toggle('lsn', items.some(function (i, k) {", "    if ((BK()[items[0] != null ? items[0] : items[1]] || {}).spk) { [0, 1].forEach(function (k) { if (S.side[k] && items[k] != null) S.side[k].seen.push(oi(items[k])); }); sayRound(); return; }\n    document.body.classList.toggle('lsn', items.some(function (i, k) {");
rp('  function tryGo() { var g = VSTRY.g, om', fs.readFileSync(path.join(__dirname, '_sayvs.js'), 'utf8').split('/*＝＝＝*/')[1] + '\n  function tryGo() { if (/[?&]tp=say/.test(location.search)) { sayTry(); return; } var g = VSTRY.g, om');
const BKS = "var BACK = /[?&]tp=sayc/.test(location.search) ? '../listen/2027-01-01_SAYC/index.html' : '../listen/2026-12-29_SAY/index.html'"; rp("var BACK = '../listen/2026-12-28_ACT/index.html', C = null", BKS + ', C = null'); rp("BACK = CMP ? '../listen/2027-01-02_' + ['RACE', 'MV12', 'HERO'][CMP - 1] + '/index.html' : '../listen/2026-12-28_ACT/index.html', NW", BKS.slice(4) + ', NW'); rp(`<a class="vbig" href="' + BACK + '?rate=' + m + (this.two ? '&two=1' : '') + '">💬 說說你的想法</a>`, `<a class="vbig" href="../listen/2026-12-28_ACT/index.html?bk=say&rate=' + (/[?&](tp=sayb|lv=b)/.test(location.search) ? 'sayb' : 'say5') + (this.two ? '&two=1' : '') + '">💬 說說你的想法</a>`);
rp(H.indexOf('window.QUIET=(function') < 0 ? 'var QUIET=(function' : 'window.QUIET=(function', 'var QUIET0=(function');   /* 換成有口說規則的新版（下面放在最前面）*/
rp('上課的時候：再答 5 題 ➜ 下一場 PK', '再說 5 題 ➜ 下一場 PK'); rp('▶ 再答 5 題，再 PK</button>', '▶ 再說 5 題，再 PK</button>');
rp('function lsk(i, o) { return o == null || ', 'function lsk(i, o) { return o == null || (!BK()[i].spk || BK()[i].f === BK()[o].f) && ');   /* 口說：兩個人一定是同一種題型（公平），題目、句子不同 */
/* 現場任務：這一頁也會自己跳到老師開的任務；口說的主題 ＝ 留在這一頁 */
rp('||!/^(g3mid|midterm|vs|', '||!/^vs\\/say\\.html$|^(g3mid|midterm|vs|'); rp('to=LVPAGE(v.set,room,v.pk);if(to===h)return 0;', "to=LVPAGE(v.set,room,v.pk);if(v.set==='vs'&&/^say/.test(v.tp||''))to='vs/say.html';if(to===h)return 0;");
/* 大螢幕的全班錯題分析：按了提示、說對了 ＝ 不算錯 */
rp('x[0]?1:0]}).filter(function(x){return x[0]>=0})', "x[0]||(x[1]===0&&/^~c/.test(x[6]||''))?1:0]}).filter(function(x){return x[0]>=0})");   /* 按了提示才說對 ＝ 也是說對（第 2 格 0）；以前看分數 8～12 分，〔基礎〕「快要對了」8～11 分會被算成說對 */
const REC = require('./_near.js').near(fs.readFileSync(path.join(ROOT, 'review2/_rec.js'), 'utf8')), S1 = require('../score/_say.js'), SH = require('../score/_sayh.js'), SA = require('../score/_sayan.js'), QT = require('../score/_quiet.js'), DEMO = fs.readFileSync(path.join(__dirname, '_sayvs.js'), 'utf8').split('/*＝＝＝*/')[2];
const HOW = fs.readFileSync(path.join(ROOT, 'score/sayhow.js'), 'utf8');   /* 秒懂動畫「聽 ➜ 說 ➜ 出招」：跟口說首頁同一個檔 */
const js = [DEMO, REC, HOW, SH.js, S1.js, SA.js, QT.js].join('\n'); if (/<\/script/i.test(js)) ERR.push('程式裡有 </script');
/* 🔒 樣式名字不可以撞名（2026-12-30：切音節動畫也用 syh、syw ➜ 麥克風的圓圈歪掉）*/
{ const nm = t => new Set(t.match(/\.(sy|s5)[a-zA-Z0-9]+/g) || []), a1 = nm(S1.css + SH.css + SA.css + S5CSS), b1 = nm((H.match(/<style[^>]*>[\s\S]*?<\/style>/g) || []).join('')), hit = [...a1].filter(c => b1.has(c)); if (hit.length) ERR.push('樣式名字撞名：' + hit.join(' '));
  const sh = new Set(HOW.match(/\.oz[a-zA-Z0-9]+(?=[{.,: ])/g) || []), h2 = [...sh].filter(c => new RegExp(c.replace('.', '\\.') + '(?![\\w-])').test((H.match(/<style[^>]*>[\s\S]*?<\/style>/g) || []).join('') + S1.css + SA.css)); if (h2.length) ERR.push('動畫的樣式名字撞名：' + h2.join(' ')); }
const at = H.indexOf('VSTRY = ('); if (at < 0) ERR.push('找不到 VSTRY'); const sc = H.lastIndexOf('<script', at); H = H.slice(0, sc) + '<style>' + S1.css + SH.css + SA.css + S5CSS + '#vsplit>.syh{min-height:0}body.sayq #vmid,body.sayq .vmidx{display:none}</style>\n<script>\n' + js + '\n</script>\n' + H.slice(sc);
H = H.replace(/<title>[^<]*<\/title>/, '<title>🎤 口說 左右對戰</title>');
if (ERR.length) { console.error('✗ ' + ERR.slice(0, 20).join('\n✗ ')); process.exit(1); }
fs.writeFileSync(path.join(__dirname, 'say.html'), H); console.log('vs/say.html', Math.round(H.length / 1024) + ' KB');
