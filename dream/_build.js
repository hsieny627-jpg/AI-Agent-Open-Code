/* dream/_build.js — 🌟 我 的 夢想（2026-12-11 第一百零五次 B；規格 dream/CLAUDE.md）
 *   TTS_MODELS=<模型> node dream/_build.js
 * 產生：dream/index.html（四年級：秒懂 動畫＋25 題 闖關，lesson/ 共用 引擎）、dream/g3/index.html（三年級）、
 *       dream/write.html（✍️ 寫 我 的 夢想 短文：一步 一步 點 選 ➜ 打字 ➜ 📸 照片 動畫＋🪄 3D 特效；?g=3／4）、dream/slot.html（🎰 上課 引起 動機）
 * 🔒 題目、選項 全 英文（聽 句子 選 中文 意思 例外，照 g3l3）；錯 的 選項 都 是 對 的 英文，只是 意思 不對。 */
const fs = require('fs'), path = require('path');
require('../lesson/_zy.js').OPT.stD = true;   /* 第一百零六次 老師 4：這個 網站 st 的 t ＝ ㄉ */
const D = require('./_dream.js'), FL = require('../lesson/_flags.js');
const J = x => JSON.stringify(x);
const SH = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const pick = (a, n, s) => a.map((x, i) => [x, SH(s + i)]).sort((p, q) => p[1] - q[1]).slice(0, n).map(x => x[0]);
/* 照片 ＝ ART（lesson 的 圖 是 <svg viewBox 0 0 200 130> 裡面 的 東西）；國旗 ＝ lesson/_flags.js */
function mkArt(pre) {
  const A = {}, L = {};
  D.JOBS.forEach((j, i) => { A['j' + i] = '<image href="' + pre + 'ph/' + j.ph[0] + '_w.jpg" x="0" y="0" width="200" height="130" preserveAspectRatio="xMidYMid slice"/>'; L['j' + i] = '📸 ' + j.en; });
  D.C.forEach(c => { A['f' + c[0]] = FL.flag(c[0]).replace('<svg class="flg"', '<svg x="40" y="15" width="120" height="80"').replace(' aria-hidden="true"', '') + '<rect x="40" y="15" width="120" height="80" fill="none" stroke="#333" stroke-width="1.5"/>'; L['f' + c[0]] = '🏳 ' + c[0]; });
  return { A, L };
}
/* 逐字 中文（第一百零六次 老師 3：每 個 英文 字 正下方 ＝ 這 個 字 的 中文；只 有 taking care of 一塊 ＝ 照顧）
 * want to be ＝ 想／（to 下方 不放 中文：第一百零七次 老師）／當；職業 兩個 字 ＝ 各 寫 各 的；正在 做 的 事、地點 的 the ＝ 每 一句 自己 的（_dream.js AW、PW）*/
const JW = { baseball: '棒球', soccer: '足球', basketball: '籃球', player: '選手', esports: '電競', police: '警察', officer: '人員',
  game: '遊戲', designer: '設計師', kindergarten: '幼教', teacher: '老師', flight: '空服', attendant: '員' };
function gloss() {
  const GL = { i: '我', "'m": '是', a: '一位', an: '一位', want: '想', to: '', be: '當', ken: 'Ken', emma: 'Emma', in: '在', 'taking care of': '照顧', 'take care of': '照顧' };
  D.JOBS.forEach(j => { const w = j.en.split(' '); if (w.length === 1) GL[w[0].toLowerCase()] = j.zh.replace(/（.*）/, ''); else w.forEach(x => { if (!JW[x.toLowerCase()]) throw new Error('沒有 逐字 中文：' + x); GL[x.toLowerCase()] = JW[x.toLowerCase()]; }); });
  D.C.forEach(c => { GL[c[0].toLowerCase()] = c[1].replace(/（.*）/, ''); });
  return GL;
}
/* 一句「I’m ___ing ＋ 地點 ＋ 國家」每 個 字 的 中文（同 一個 字 在 不同 句子 中文 不同：playing ＝ 打／踢／玩、a ＝ 一部／一個…）*/
function zOf(j, p) { const z = { want: '想', to: '' }, aw = j.do.replace('take care of', 'take_care_of').split(' ');
  aw.forEach((w, k) => { if (w !== 'take_care_of') z[w.toLowerCase()] = j.aw[k]; });
  if (p) p[0].split(' ').forEach((w, k) => { z[w.toLowerCase()] = p[2][k]; });
  return z; }
const HL = { i: 'gold' };
function build(g) {
  const dir = g === 4 ? __dirname : path.join(__dirname, 'g3'); fs.mkdirSync(dir, { recursive: true });
  const pre = g === 4 ? '' : '../';
  const GL = gloss(), Lb = require('../lesson/_lib.js')(GL, HL), R = Lb.R, ART = mkArt(pre);
  const JI = en => D.JOBS.findIndex(j => j.en === en), JO = en => D.JOBS[JI(en)];
  const r2 = j => R('{I} want to be ' + j.a + ' ' + j.en + '.'), r1 = nm => R('{I}’m ' + nm + '.');
  /* 第一百零八次 老師 Q1 乙：第三句 I want to ___ in／at／on the ___ in 國家. */
  const r3 = (j, p, c) => R('{I} want to ' + j.do + (p ? ' ' + p[0] : '') + (p && c && !j.nc ? ' in ' + c[0] : '') + '.', { z: zOf(j, p) });
  const t3 = (j, p, c) => 'I want to ' + j.do + (p ? ' ' + p[0] : '') + (p && c && !j.nc ? ' in ' + c[0] : '') + '.';
  const z3s = j => '我 想要 ' + j.actz + '。';
  const S = [], sc = o => { S.push(o); return S.length - 1; };
  /* 第一百零八次：三年級 第三句 固定 必寫（老師 甲）＝ 三、四年級 一樣 六段 */
  const SEC = ['🌟 I want to be ___.（我 想要 當…）', '🔤 a 還是 an？', '🏃 I want to ___.（我 想要 做…）', '📍 在 哪裡？', '🌍 在 哪 一國？', '📝 我 的 夢想 短文'];
  const sD = [0, 1, 2, 3, 4, 5];
  /* 一 I want to be ___. */
  const pA = ['doctor', 'baseball player', 'teacher', 'singer'].map((en, k) => { const j = JO(en); return sc({ id: 'w' + k, sec: sD[0], kind: 'rows', pic: 'j' + JI(en), rows: [r2(j)], toc: 'I want to be ' + j.a + ' ' + en + '.', h: '🌟 I want to be ＝ 我 想要 當', z: D.z2(j) }); });
  /* 二 a 還是 an（第一個 聲音 是 a e i o u ➜ an）*/
  const pB = [sc({ id: 'a0', sec: sD[1], kind: 'rows', pic: 'j' + JI('artist'), rows: [r2(JO('artist')), r2(JO('astronaut')), r2(JO('engineer'))], toc: 'an artist／an astronaut／an engineer', h: '🔤 a e i o u 的 聲音 開頭 ➜ an', z: '我 想要 當 一位 畫家。我 想要 當 一位 太空人。我 想要 當 一位 工程師。' }),
    sc({ id: 'a1', sec: sD[1], kind: 'rows', pic: 'j' + JI('pilot'), rows: [r2(JO('pilot')), r2(JO('nurse')), r2(JO('vet'))], toc: 'a pilot／a nurse／a vet', h: '🔤 其他 聲音 開頭 ➜ a', z: '我 想要 當 一位 飛行員。我 想要 當 一位 護理師。我 想要 當 一位 獸醫。' })];
  const pC = [], pD = [], pE = [];
  {
    ['baseball player', 'singer', 'cook'].forEach((en, k) => { const j = JO(en); pC.push(sc({ id: 'i' + k, sec: 2, kind: 'rows', pic: 'j' + JI(en), rows: [r3(j)], toc: t3(j), h: '🏃 I want to ___. ＝ 我 想要 做…', z: z3s(j) })); });
    [['baseball player', 0], ['baseball player', 1], ['singer', 0]].forEach((x, k) => { const j = JO(x[0]), p = j.pl[x[1]];
      pD.push(sc({ id: 'p' + k, sec: 3, kind: 'rows', pic: 'j' + JI(x[0]), rows: [r3(j, p)], toc: t3(j, p), h: '📍 ' + p[0] + ' ＝ ' + p[1], z: '我 想要 ' + p[1] + ' ' + j.actz + '。' })); });
    [['baseball player', 0, 0], ['singer', 0, 1]].forEach((x, k) => { const j = JO(x[0]), p = j.pl[x[1]], c = D.C[x[2]];
      pE.push(sc({ id: 'c' + k, sec: 4, kind: 'rows', pic: 'f' + c[0], rows: [r3(j, p, c)], toc: t3(j, p, c), h: '🌍 in ' + c[0] + ' ＝ 在 ' + c[1], z: D.z3(j, p, c) })); });
  }
  /* 最後 我 的 夢想 短文（兩個 例子）*/
  const ex = [['Ken', 'baseball player', 0, 0], ['Emma', 'singer', 0, 1]];
  const pF = ex.map((x, k) => { const j = JO(x[1]), p = j.pl[x[2]], c = D.C[x[3]];
    const rows = [r1(x[0]), r2(j), r3(j, p, c)];
    return sc({ id: 'd' + k, sec: sD[5], kind: 'rows', pic: 'j' + JI(x[1]), rows, toc: rows.map(r => r.en).join(' '), h: '📝 ' + x[0] + ' 的 夢想', z: ['我 是 ' + x[0] + '。', D.z2(j), D.z3(j, p, c)].join('') }); });
  const STU = [pA[0], pA[1], pB[0], pB[1], pC[0], pD[0], pE[0]].concat(pF);
  /* ════ 25 題 ════ */
  const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
  const Q = { J: [], A: [], L: [], P: [], S: [], N: [], E: [], C: [] }; if (g === 4) Q.W = []; Q.G = [];
  /* 2026-12-14 第一百一十八次：新 職業 接 在 後面 ＝ 舊 的 20 個 題目 的 錯 選項 只 從 舊 的 20 個 挑（老師看板 舊 紀錄 選項 不 變）；新 職業 的 題 late ➜ 題庫 最 後面 */
  const isNew = j => JI(j.en) >= D.OLD, OLDJ = D.JOBS.slice(0, D.OLD);
  const near = (j, n) => pick((isNew(j) ? D.JOBS : OLDJ).filter(x => x !== j), n, j.en);
  /* 新 職業 的 題 ＝ late（題庫 最 後面）*/
  const EJ = (arr, fn) => arr.forEach((j, i) => { const bf = Object.keys(Q).map(k => Q[k].length); fn(j, i); if (isNew(j)) Object.keys(Q).forEach((k, t) => Q[k].slice(bf[t]).forEach(q => { q.late = 1; })); });
  /* J 🎧 聽 職業 ➜ 選 照片 */
  EJ(D.JOBS, (j, i) => Q.J.push(Object.assign({ ty: 'J', ask: '🎧 Listen and choose the picture.', lis: j.en, pics: 1, sec: 20, o: ['j' + i].concat(near(j, 3).map(x => 'j' + JI(x.en))) },
    fb([r2(j)], D.z2(j), j.en + ' ＝ ' + j.zh, 'j' + i))));
  /* A a 還是 an（選項 a／an／the：the 也 是 真的 英文，但 這裡 是「一位」）*/
  EJ(D.JOBS, j => Q.A.push(Object.assign({ ty: 'A', ask: '🔤 a or an?', q: 'I want to be ______ ' + j.en + '.', o3: 1, o: [j.a, j.a === 'a' ? 'an' : 'a', 'the'] },
    fb([r2(j)], D.z2(j), j.a === 'an' ? j.en + ' 第一個 聲音 是 母音 ➜ an' : j.en + ' 第一個 聲音 不是 母音 ➜ a'))));
  /* L 🎧 聽 句子 ➜ 選 中文 意思 */
  EJ(D.JOBS, (j, i) => { const ds = near(j, 3);
    Q.L.push(Object.assign({ ty: 'L', ask: '🎧 聽 句子 ➜ 選 中文 意思', lis: D.s2(j).replace(/’/g, "'"), o: [D.z2(j)].concat(ds.map(D.z2)) }, fb([r2(j)], D.z2(j), j.en + ' ＝ ' + j.zh)));
    { const p = j.pl[0], c = D.C[i % D.C.length], c2 = D.C[(i + 2) % D.C.length];
      const o = [D.z3(j, p, c), D.z3(ds[0], ds[0].pl[0], c), j.nc ? D.z3(ds[1], ds[1].pl[0], c) : D.z3(j, p, c2), D.z3(ds[2], ds[2].pl[0], c2)];
      if (new Set(o).size === 4) Q.L.push(Object.assign({ ty: 'L', ask: '🎧 聽 句子 ➜ 選 中文 意思', lis: D.s3(j, p, c).replace(/’/g, "'"), o }, fb([r3(j, p, c)], D.z3(j, p, c), j.do + ' ＝ ' + j.actz + '；' + p[0] + ' ＝ ' + p[1]))); } });
  /* P 👀 看 照片 ➜ 選 句子 */
  EJ(D.JOBS, (j, i) => Q.P.push(Object.assign({ ty: 'P', ask: '👀 Look and choose.', pic: 'j' + i, o: [D.s2(j)].concat(near(j, 3).map(D.s2)) }, fb([r2(j)], D.z2(j), j.en + ' ＝ ' + j.zh))));
  /* S 👀 看 句子 ➜ 選 照片 */
  EJ(D.JOBS, (j, i) => { const four = g === 4; Q.S.push(Object.assign({ ty: 'S', ask: '👀 Read and choose the picture.', q: four ? t3(j) : D.s2(j), pics: 1, o: ['j' + i].concat(near(j, 3).map(x => 'j' + JI(x.en))) },
    fb([four ? r3(j) : r2(j)], four ? z3s(j) : D.z2(j), four ? j.do + ' ＝ ' + j.actz : j.en + ' ＝ ' + j.zh, 'j' + i))); });
  {
    /* N 👀 看 照片 ➜ 選 想要 做 什麼（第一百零八次：I want to ___.）*/
    EJ(D.JOBS, (j, i) => Q.N.push(Object.assign({ ty: 'N', ask: '👀 What do you want to do?', pic: 'j' + i, q: 'I want to ______.', o: [j.do].concat(near(j, 3).map(x => x.do)) }, fb([r3(j)], z3s(j), j.do + ' ＝ ' + j.actz))));
    /* E 🎧 聽 ➜ 在 哪裡（選項 ＝ 中文 地點）*/
    const PL = Object.values(D.P), PLO = PL.filter(p => OLDJ.some(j => j.pl.includes(p)));
    EJ(D.JOBS, (j, i) => j.pl.forEach((p, k) => { const c = D.C[(i + k) % D.C.length];
      const o = [p[1]].concat(pick((isNew(j) ? PL : PLO).filter(x => x[0] !== p[0] && !j.pl.some(y => y[0] === x[0])), 3, j.en + k).map(x => x[1]));
      Q.E.push(Object.assign({ ty: 'E', ask: '🎧 Where? 在 哪裡？', lis: D.s3(j, p, c).replace(/’/g, "'"), o }, fb([r3(j, p, c)], D.z3(j, p, c), p[0] + ' ＝ ' + p[1]))); }));
    /* C 🌍 看 國旗 ➜ 選 國家 */
    EJ(D.JOBS.filter(j => !j.nc), (j, i) => { const c = D.C[i % D.C.length], p = j.pl[0];
      Q.C.push(Object.assign({ ty: 'C', ask: '🌍 Look at the flag. Choose.', pic: 'f' + c[0], q: 'I want to ' + j.do + ' ' + p[0] + ' in ______.', o: [c[0]].concat(pick(D.C.filter(x => x !== c), 3, j.en).map(x => x[0])) },
        fb([r3(j, p, c)], D.z3(j, p, c), c[0] + ' ＝ ' + c[1], 'f' + c[0]))); });
    /* W ✍️ 標點 */
    if (g === 4) [['I’m Ken', '.', '我 是 Ken。'], ['I’m Emma', '.', '我 是 Emma。'], ['I want to be a doctor', '.', '我 想要 當 一位 醫生。'], ['I want to dance on the stage', '.', '我 想要 在 舞台 上 跳舞。']].forEach(x =>
      Q.W.push(Object.assign({ ty: 'W', ask: '✍️ Choose the mark.', q: x[0] + ' __', o3: 1, o: ['.', '?', ','] }, fb([R(x[0].replace(/^I/, '{I}') + '.', /dance/.test(x[0]) ? { z: zOf(JO('dancer'), D.P.stage) } : {})], x[2], '說完 一句 ➜ 句點 .'))));
  }
  /* G 🔓 解碼（中文 方塊 放到 英文 正下方）*/
  ['doctor', 'pilot', 'singer', 'scientist', 'teacher', 'engineer'].forEach(en => { const j = JO(en), r = r2(j), ans = r.t.filter(t => t.z).map(t => t.z);
    const d = [near(j, 1)[0].zh.replace(/（.*）/, ''), '是'];
    Q.G.push(Object.assign({ ty: 'G', ask: '🔓 解碼：把 中文 方塊 放到 英文 的 正下方', dec: r, ans, pool: ans.concat(d), sec: 40 }, fb([r], D.z2(j), r.t.filter(t => t.z).map(t => (t.e || t.p) + ' ＝ ' + t.z).join('、')))); });
  const QUOTA = g === 4 ? { J: 3, A: 2, L: 4, P: 3, S: 3, N: 2, E: 3, C: 2, W: 1, G: 2 } : { J: 4, A: 3, L: 4, P: 3, S: 3, N: 2, E: 2, C: 2, G: 2 };
  const err = [];
  Object.keys(QUOTA).forEach(k => { if (Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 太 少：' + Q[k].length);
    Q[k].forEach(q => { if (q.o && new Set(q.o).size !== q.o.length) err.push('選項 重複：' + J(q.o)); if (q.o && (q.o.length < 3 || q.o.length > 4)) err.push('選項 數：' + J(q.o));
      if (q.o && !q.pics && !/^[LE]$/.test(k) && q.o.some(o => /[一-鿿]/.test(o))) err.push('選項 有 中文：' + J(q.o));
      if (q.pics && q.o.some(o => !ART.A[o])) err.push('沒有 圖：' + q.o); if (q.q && /[一-鿿]/.test(q.q)) err.push('題目 有 中文：' + q.q); }); });
  if (Object.values(QUOTA).reduce((a, b) => a + b, 0) !== 25) err.push('不是 25 題');
  if (err.length) { console.error(err.join('\n')); process.exit(1); }
  const CSS = '.ap image,.qpic image{}#lobby a.big{display:block;text-decoration:none;text-align:center;box-sizing:border-box}';
  const r = Lb.out({ dir, title: (g === 4 ? '四' : '三') + '年級 🌟 我 的 夢想 My Dream', css: CSS, art: ART.A, artLabel: ART.L, tdir: path.join(__dirname, '..', 'g3l34', 'audio', 't'),
    extraSay: D.allSay().concat(D.JOBS.map(j => j.en), D.JOBS.map(j => j.do), ['want to be'], Object.values(D.P).map(p => p[0]), D.C.map(c => 'in ' + c[0])),
    cfg: { id: 'dream' + g, set: 'g' + g + 'gm_dr-x25', inOrder: 1, kn: '🌟 ' + (g === 4 ? '四' : '三') + '年級 我 的 夢想｜25 題 闖關', home: '../' + (g === 4 ? 'g4' : 'g3') + '-review/index.html',
      t1: '🌟 我 的 夢想 My Dream', t2: 'I want to be a ___.　I want to ___ ___.', t3: '介紹 我 的 夢想：我 是 誰、想 當 什麼、想 在 哪裡 做 什麼',
      stuMin: 4, gameName: '照 學習 順序 出題・每 次 都 不一樣', note: '老師 設計 的 夢想 練習。照片 來自 Pexels（免費 授權）。右上角〔雙語注音〕〔KK〕〔IPA〕可以 切換。',
      trail: g === 4 ? ['📸', '🔤', '🎧', '👀', '📷', '🏃', '📍', '🌍', '✍️', '🔓', '⭐'] : ['📸', '🔤', '🎧', '👀', '📷', '🏃', '📍', '🌍', '🔓', '⭐'] },
    scenes: S, stu: STU, secs: SEC, qb: Q, quota: QUOTA });
  /* 大廳 多 兩個 按鈕：✍️ 寫 短文、🎰 拉霸機（上課 引起 動機）*/
  const ip = path.join(dir, 'index.html'); let h = fs.readFileSync(ip, 'utf8');
  /* 第一百二十一次：寫 短文 先 藏（教案 比賽）＝ 只有 老師 電腦 看得到 這 顆（dream/_write_build.js DRHIDE）*/
  const BT = '<a class="big b4" id="goW" style="display:none" href="' + pre + 'write.html?g=' + g + '">✍️ 寫 我 的 夢想 短文<small>選 字 ➜ 打字 ➜ 📸 夢想 照片 動畫＋🪄 3D 特效</small></a>' +
    '<a class="big" id="goSl" href="' + pre + 'slot.html?g=' + g + '" style="background:linear-gradient(#B388FF,#7C4DFF)">🎰 夢想 拉霸機<small>上課 一起 玩（引起 動機）</small></a>' +
    /* 2026-12-12 第一百一十一次 老師 4：baker 和 pastry chef 不一樣（秒懂 動畫＋出處）*/
    '<a class="big" id="goBk" href="' + pre + 'baker.html" style="background:linear-gradient(#FFB74D,#F57C00)">🍞 baker 🆚 🎂 pastry chef<small>麵包師 和 糕點師 哪裡 不一樣？</small></a>' +
    '<script>try{if(window.__DROPEN||+localStorage.getItem("t25ok")>Date.now())document.getElementById("goW").style.display=""}catch(e){}</script>';
  if (h.indexOf('<button class="big b4" id="goR" hidden></button>') < 0) throw new Error('大廳 版面 改了');
  h = h.replace('<button class="big b4" id="goR" hidden></button>', BT + '<button class="big b4" id="goR" hidden></button>');
  /* 2026-12-17 第一百二十四次：🗺 任務 地圖（_map124.js）＋一班 一班 開 的 鎖（_gate.js，大廳 不 鎖，只 提供 DRG）；登入 不用 密碼（SCNOPW，跟 Review 2 一樣）*/
  if (h.indexOf('</body>') < 0 || h.indexOf('</head>') < 0) throw new Error('大廳 版面 改了');
  h = h.replace('</head>', () => '<script>window.SCNOPW=1</script>' + (/live\/fb\.js/.test(h) ? '' : '<script src="' + pre + '../live/fb.js"></script>') + require('./_gate.js').tag(0) + '</head>');
  h = h.replace('</body>', () => '<script>window.DRMAP=' + J({ PRE: pre, G: g }) + ';\n' + fs.readFileSync(path.join(__dirname, '_map124.js'), 'utf8') + '</script>' +
    /* 2026-12-19 第一百三十三次：25 題 闖關 前 的 📖 職業 單字 秒懂 動畫（_warm133.js）*/
    '<style id="dw133css">' + fs.readFileSync(path.join(__dirname, '_warm133.css'), 'utf8') + '</style><script>window.DW133=' + J({ PRE: pre, J: D.JOBS.map(j => { const w = r => { const a = r.t.filter(x => x.e).map(x => [x.e, x.z || '']); a[a.length - 1][0] += '.'; return a; }; return { en: j.en, zh: j.zh, ic: j.ic, a: j.a, ph: j.ph[0], do: j.do, w2: w(r2(j)), w3: w(r3(j)), z2: D.z2(j), z3: z3s(j) }; }) }) + ';\n' + fs.readFileSync(path.join(__dirname, '_warm133.js'), 'utf8') + '</script></body>');
  fs.writeFileSync(ip, h);
  console.log('dream g' + g + ' ok：動畫 ' + S.length + ' 頁（學生 ' + STU.length + '）、題庫 ' + Object.keys(Q).map(k => k + Q[k].length).join(' ') + '、語音 ' + r.say);
}
build(4); build(3);
require('./_write_build.js');
require('./_how_build.js');
require('./_teacher_build.js');
require('./_wall_build.js');
require('./_result_build.js');   /* 2026-12-18 第一百二十八次：📊 結果 頁 */
