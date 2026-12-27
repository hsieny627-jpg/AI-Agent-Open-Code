/* phonics/_snd.js — 🔤 字母 和 聲音（44 音 字卡）的 資料（2026-11-19 第六十二次 老師 2-(3)）
 * 老師：拼音 地圖 操作 以前，學生 一定 要 先 熟悉 每 一個 字母 的 聲音 ↔ 字母（看 e ➜ 唸 ㄝ；聽 一 ➜ ea、ee、e_e）＝ 最 基礎 的 能力。
 * 依據：老師 的「SoR 44 音」兩份 投影片（母音 卡：上面 注音 方塊、下面 字母；b_d 例字 bed bade bad bow／bid bude bede／boot but book bote／bod bard bird；
 *       子音 照 嘴巴 位置 分組 b m f p／d n l t／g h ck ng／s z th th／j sh ch si ge／l r y w h）＋暑輔 課程 規劃（20 母音＋24 子音 ＝ 44 音）。
 * 每 一個 音：k 代號、t 注音 方塊 用 的 碼（TT）、sp 拼法、au 單獨 的 聲音、ex 例字 [spec, 聲音, 字]、cue 嘴巴 一句、cf 容易 搞混 的 音（遊戲 錯 選項）。
 * TH ＝ 13 個 學習 主題（由 基礎 到 進階）：第 1 個 ＝ 動畫 第 1、2 部（44 個 聲音、聲音 ⇄ 字母）；後面 每 張 卡 ＝ 一部 動畫。
 * 研究（建議 依據，沒有 打開 原文 核對 數字）：字母 和 聲音 的 對應 是 認字 的 基礎（Ehri 2014 https://doi.org/10.1080/10888438.2013.819356 ；
 *   Piasta & Wagner 2010 後設分析 https://doi.org/10.1598/RRQ.45.1.2 ；National Reading Panel 2000 https://www.nichd.nih.gov/publications/pubs/nrp/smallbook ）；
 *   拼字 練習 幫 認字（Graham & Santangelo 2014 https://doi.org/10.1007/s11145-014-9517-0 ）；分 小 段 學（Mayer 2009 多媒體 學習 原則 分段）。*/
(function (root) {
  var V = [
    { k: 'eh', t: 'eh', sp: ['e'], au: 's_eh', ex: ['b.e.d', 'b-eh-d', 'bed'], cue: '', cf: ['ae', 'ih', 'ai'] },
    { k: 'ai', t: 'ai', sp: ['a_e', 'ai', 'ay'], au: 's_ai', ex: ['b.a!=ai.d.e~', 'b-ai-d', 'bade'], cue: '', cf: ['eh', 'ee', 'ae'] },
    { k: 'ae', t: 'ae', sp: ['a'], au: 's_ae', ex: ['b.a.d', 'b-ae-d', 'bad'], cue: '', cf: ['eh', 'aa', 'uh'] },
    { k: 'ou', t: 'ou', sp: ['ou', 'ow'], au: 's_ou', ex: ['b.ow=ou', 'b-ou', 'bow'], cue: '', cf: ['oa', 'aa', 'ae'] },
    { k: 'ih', t: 'ih', sp: ['i'], au: 's_ih', ex: ['b.i.d', 'b-ih-d', 'bid'], cue: '', cf: ['ee', 'eh', 'ii'] },
    { k: 'ee', t: 'ee', sp: ['ee', 'ea', 'e_e'], au: 's_ee', ex: ['b.e!=ee.d.e~', 'b-ee-d', 'bede'], cue: '', cf: ['ih', 'ai', 'eh'] },
    { k: 'yu', t: 'yu', sp: ['u_e'], au: 's_yu', ex: ['b.u!=yu.d.e~', 'b-yu-d', 'bude'], cue: '', cf: ['uu', 'oa', 'ou'] },
    { k: 'uu', t: 'uu', sp: ['oo'], au: 's_uu', ex: ['b.oo=uu.t', 'b-uu-t', 'boot'], cue: '', cf: ['oo', 'oa', 'yu'] },
    { k: 'oo', t: 'oo', sp: ['oo'], au: 's_oo', ex: ['b.oo=oo.k', 'b-oo-k', 'book'], cue: '', cf: ['uu', 'uh', 'oa'], short: 1 },
    { k: 'uh', t: 'uh', sp: ['u'], au: 's_uh', ex: ['b.u.t', 'b-uh-t', 'but'], cue: '', cf: ['aa', 'ae', 'oo'] },
    { k: 'oa', t: 'oa', sp: ['o_e', 'oa', 'ow'], au: 's_oa', ex: ['b.o!=oa.t.e~', 'b-oa-t', 'bote'], cue: '', cf: ['ou', 'or', 'uu'] },
    { k: 'er', t: 'er', sp: ['er', 'ir', 'ur'], au: 's_er', ex: ['b.ir.d', 'b-er-d', 'bird'], cue: '', cf: ['ar', 'or', 'uh'] },
    { k: 'aa', t: 'aa', sp: ['o'], au: 's_aa', ex: ['b.o.d', 'b-aa-d', 'bod'], cue: '', cf: ['uh', 'ae', 'ar'] },
    { k: 'ar', t: 'ar', sp: ['ar'], au: 's_ar', ex: ['b.ar.d', 'b-ar-d', 'bard'], cue: '', cf: ['or', 'er', 'aa'] },
    { k: 'ii', t: 'ii', sp: ['i_e'], au: 's_ii', ex: ['b.i!=ii.d.e~', 'b-ii-d', 'bide'], cue: '', cf: ['ih', 'ai', 'oy'] },
    { k: 'oy', t: 'oy', sp: ['oi', 'oy'], au: 's_oy', ex: ['b.oy=oy', 'b-oy', 'boy'], cue: '', cf: ['ii', 'oa', 'or', 'ao'] },
    { k: 'or', t: 'or', sp: ['or'], au: 's_or', ex: ['f.or.k', 'cx_fork', 'fork'], cue: '', cf: ['ar', 'er', 'aa'] },
    { k: 'ear', t: 'ear', sp: ['ear'], au: 's_ear', ex: ['h.ear=ear', 'w_c62_hear', 'hear'], cue: '', cf: ['air', 'er', 'ee'] },
    { k: 'air', t: 'air', sp: ['air'], au: 's_air', ex: ['h.air=air', 'w_c62_hair', 'hair'], cue: '', cf: ['ear', 'ar', 'eh'] }];
  var C = [
    { k: 'b', t: 'b', sp: ['b'], au: 's_b', ex: ['b.e.d', 'b-eh-d', 'bed'], cue: '', cf: ['p', 'm', 'd'] },
    { k: 'p', t: 'p', sp: ['p'], au: 's_p', ex: ['p.i.g', 'p-ih-g', 'pig'], cue: '', cf: ['b', 'f', 't'] },
    { k: 'm', t: 'm', sp: ['m'], au: 's_m', ex: ['m.a.p', 'm-ae-p', 'map'], cue: '', cf: ['n', 'b', 'ng'] },
    { k: 'f', t: 'f', sp: ['f', 'ph'], au: 's_f', ex: ['f.a.n', 'f-ae-n', 'fan'], cue: '', cf: ['v', 'p', 'th'] },
    { k: 'v', t: 'v', sp: ['v'], au: 's_v', ex: ['v.a.n', 'v-ae-n', 'van'], cue: '', cf: ['f', 'b', 'w'] },
    { k: 'd', t: 'd', sp: ['d'], au: 's_d', ex: ['d.o.g', 'd-aa-g', 'dog'], cue: '', cf: ['t', 'n', 'b'] },
    { k: 't', t: 't', sp: ['t'], au: 's_t', ex: ['t.e.n', 't-eh-n', 'ten'], cue: '', cf: ['d', 'p', 'k'] },
    { k: 'n', t: 'n', sp: ['n'], au: 's_n', ex: ['n.e.t', 'n-eh-t', 'net'], cue: '', cf: ['m', 'ng', 'l'] },
    { k: 'l', t: 'l', sp: ['l'], au: 's_l', ex: ['l.e.g', 'l-eh-g', 'leg'], cue: '', cf: ['r', 'n', 'd'] },
    { k: 'g', t: 'g', sp: ['g'], au: 's_g', ex: ['g.u.m', 'g-uh-m', 'gum'], cue: '', cf: ['k', 'd', 'ng'] },
    { k: 'k', t: 'k', sp: ['c', 'k', 'ck'], au: 's_k', ex: ['c.a.t', 'k-ae-t', 'cat'], cue: '', cf: ['g', 't', 'h'] },
    { k: 'h', t: 'h', sp: ['h'], au: 's_h', ex: ['h.a.t', 'h-ae-t', 'hat'], cue: '', cf: ['f', 'k', 'w'] },
    { k: 'ng', t: 'ng', sp: ['ng'], au: 's_ng', ex: ['r.i.ng', 'r-ih-ng', 'ring'], cue: '', cf: ['n', 'm', 'g'] },
    { k: 's', t: 's', sp: ['s'], au: 's_s', ex: ['s.u.n', 's-uh-n', 'sun'], cue: '', cf: ['sh', 'f', 't'] },
    { k: 'z', t: 'z', sp: ['z'], au: 's_z', ex: ['z.i.p', 'z-ih-p', 'zip'], cue: '', cf: ['dh', 'zh', 'j'] },
    { k: 'th', t: 'th', sp: ['th'], au: 's_th', ex: ['th.i.n', 'th-ih-n', 'thin'], cue: '', cf: ['dh', 'f', 't'] },
    { k: 'dh', t: 'dh', sp: ['th'], au: 's_dh', ex: ['th=dh.a.t', 'dh-ae-t', 'that'], cue: '', cf: ['th', 'z', 'd'], voiced: 1 },
    { k: 'j', t: 'j', sp: ['j'], au: 's_j', ex: ['j.a.m', 'j-ae-m', 'jam'], cue: '', cf: ['ch', 'zh', 'y'] },
    { k: 'ch', t: 'ch', sp: ['ch'], au: 's_ch', ex: ['ch.i.p', 'ch-ih-p', 'chip'], cue: '', cf: ['j', 'sh', 't'] },
    { k: 'sh', t: 'sh', sp: ['sh'], au: 's_sh', ex: ['sh.i.p', 'sh-ih-p', 'ship'], cue: '', cf: ['s', 'ch', 'zh'] },
    { k: 'zh', t: 'zh', sp: ['si', 'ge'], au: 's_zh', ex: ['t.e|l.e=ah|v.i|s=zh.io=ah.n', 'w_c62_television', 'television'], cue: '', cf: ['sh', 'j', 'z'] },
    { k: 'r', t: 'r', sp: ['r'], au: 's_r', ex: ['r.e.d', 'r-eh-d', 'red'], cue: '', cf: ['l', 'w', 'y'] },
    { k: 'y', t: 'y', sp: ['y'], au: 's_y', ex: ['y.e.s', 'y-eh-s', 'yes'], cue: '', cf: ['j', 'w', 'ee'] },
    { k: 'w', t: 'w', sp: ['w'], au: 's_w', ex: ['w.e.t', 'w-eh-t', 'wet'], cue: '', cf: ['r', 'v', 'y'] }];
  /* 13 個 學習 主題（由 基礎 到 進階）。g ＝ 那 一個 主題 的 遊戲 玩法：sort 分類 閘門／catch 拼法 接接樂／shoot 聽音 射擊／pick 看字 選聲 */
  var TH = [
    { n: '44 個 聲音 是 什麼？', ic: '🔤', items: [], g: 'sort', goal: '分 得 出 母音、子音', why: '先 知道 英文 有 44 個 聲音、看字 能 唸、聽音 能 寫 ＝ 拼音 地圖 的 地基' },
    { n: 'ㄝ 組合 母音', ic: '🔴', items: ['eh', 'ai', 'ae', 'ou'], g: 'catch', goal: '聽 ㄝ、ㄝ一、ㄝㄚ、ㄝㄠ', why: '聽到 ㄝ一 就 知道 可能 是 a_e、ai、ay ＝ 拼字 不 會 漏' },
    { n: '一 組合 母音', ic: '🔴', items: ['ih', 'ee', 'yu'], g: 'shoot', goal: '聽 一ㄜ、一、一ㄨ ➜ 打中 對 的 拼法', why: 'i（一ㄜ）和 ee（一）分 得 清楚 ＝ ship／sheep 不 會 唸 錯' },
    { n: 'ㄨ 組合 母音', ic: '🔴', items: ['uu', 'oo'], g: 'pick', goal: '看 oo ➜ 分 得 出 長 ㄨ（boot）、短 ㄨㄜ（book）', why: '同 一個 oo 有 兩種 聲音 ＝ 看到 字 會 想 兩種 唸法' },
    { n: 'ㄜ 組合 母音', ic: '🔴', items: ['uh', 'oa', 'er'], g: 'catch', goal: '聽 ㄜ、ㄜㄨ、ㄜㄦ', why: 'ㄜㄨ 有 o_e、oa、ow 三種 拼法 ＝ 聽寫 會 想 到 全部' },
    /* 2026-12-27 第一百五十次（老師訊息 112）：6 ＝ ㄛ 組合 [ㄛ][ㄛ一][ㄛㄦ]、7 ＝ ㄚ 組合 [ㄚ][ㄚㄦ][ㄞ]、8 ＝ ㄦ 組合 5 個；子音 往 後 移。id ＝ 遊戲 代號 sd<id>（換 了 位置 也 不 變，舊 成績 對 得 上）*/
    { id: 6, n: 'ㄛ 組合 母音', ic: '🔴', items: ['ao', 'oy', 'or'], g: 'pick', goal: '看 all、oi、or ➜ 選 對 的 聲音', why: 'ball、boy、fork 的 母音 開頭 都 是 ㄛ ＝ 一起 學 分 得 出來' },
    { id: 5, n: 'ㄚ 組合 母音', ic: '🔴', items: ['aa', 'ar', 'ii'], g: 'shoot', goal: '聽 ㄚ、ㄚㄦ、ㄞ ➜ 打中 o、ar、i_e', why: 'hot 的 o ＝ ㄚ（不是 ㄛ）＝ 唸 得 跟 美國人 一樣' },
    { id: 15, n: 'ㄦ 組合 母音', ic: '🔴', items: ['ar', 'or', 'er', 'air', 'ear'], g: 'catch', goal: '聽 ㄚㄦ、ㄛㄦ、ㄜㄦ、ㄝㄦ、一ㄦ', why: '看到 母音＋r ➜ 兩個 一起 唸 ＝ 44 音 的 母音 全部 學完' },
    { id: 7, n: '子音 ① 嘴唇', ic: '🔵', items: ['b', 'p', 'm', 'f', 'v'], g: 'shoot', goal: '聽 ㄅ ㄆ ㄇ ㄈ v ➜ 打中 對 的 字母', why: 'b／p、f／v 分 得 出來 ＝ 聽寫 不 會 寫 錯' },
    { id: 8, n: '子音 ② 舌尖', ic: '🔵', items: ['d', 't', 'n', 'l'], g: 'pick', goal: '看 d t n l ➜ 選 對 的 聲音', why: 'd／t、n／l 分 得 出來 ＝ 唸 得 清楚' },
    { id: 9, n: '子音 ③ 舌根', ic: '🔵', items: ['g', 'k', 'h', 'ng'], g: 'catch', goal: '聽 ㄍ ㄎ ㄏ ㄥ（ㄎ 有 c、k、ck）', why: 'ㄎ 有 c、k、ck 三種 拼法 ＝ 拼字 會 選 對' },
    { id: 10, n: '子音 ④ 嘶嘶 聲', ic: '🔵', items: ['s', 'z', 'th', 'dh'], g: 'pick', goal: '看 s z th ➜ 選 對 的 聲音（th 有 兩種）', why: 'th 不是 ㄙ ＝ thin／sin 不 會 唸 錯' },
    { id: 11, n: '子音 ⑤ 嘟嘴', ic: '🔵', items: ['j', 'ch', 'sh', 'zh'], g: 'shoot', goal: '聽 ㄓ ㄔ ㄕ ➜ 打中 對 的 字母', why: 'ch／sh 分 得 出來 ＝ chip／ship 不 會 唸 錯' },
    { id: 12, n: '子音 ⑥ 滑音', ic: '🔵', items: ['r', 'y', 'w'], g: 'pick', goal: '看 r y w ➜ 選 對 的 聲音', why: 'r 不是 ㄌ ＝ red／led 分 得 出來' }];
  var GN = { sort: ['🔀', '母音 子音 分類 閘門', '一個 聲音 方塊 飛 進來 🔊 ➜ 用 手指 <b>拖</b> 進 🔴 母音 門 或 🔵 子音 門'], catch: ['🧺', '拼法 接接樂', '聽 🔊 ➜ 字母 塊 從 天上 掉 下來 ➜ 左右 <b>拖</b> 籃子，<b>接住 每 一個</b> 對 的 拼法、躲開 錯 的'],
    shoot: ['🎯', '聽音 射擊', '聽 🔊 ➜ 字母 靶 在 畫面 上 飛 來 飛 去 ➜ <b>打中</b> 對 的 那 一個'], pick: ['🔊', '看字 選聲', '看 字母 ➜ 點 三顆 聲音 球 聽聽看 ➜ 把 字母 <b>拖</b> 進 聲音 一樣 的 那 一顆'] };
  /* 2026-11-19 第六十三次 老師 2：🃏 聽音 卡牌 6 關（每 關 7～8 個 音）＝ 先〔基礎〕聽 ➜ 選「注音／KK＋字母」卡，再〔進階〕聽 同樣 的 音 ➜ 選「只有 字母」卡（老師 截圖）。
   順序 照 老師 投影片：母音 ① ㄝ／一 組 ➜ 母音 ② ㄨ／ㄜ／ㄚ 組 ➜ 母音 ③ 其他＋複習 ➜ 子音 ① 嘴唇＋舌尖 ➜ 子音 ② 舌尖＋舌根＋嘶嘶 ➜ 子音 ③ 嘟嘴＋滑音。弱化音 ə 不 放（要 在 字 裡 才 聽 得 出來）。*/
  /* 2026-11-19 第六十四次 老師 1、2-B（🔒 永久：一次 只 練 4～5 個 新 的 音；學 A ➜ 學 B ➜ 複習 A＋B ➜ … ➜ 全部 總複習；每 一關 遊戲 完全 不同）
   id ＝ 成績 代號（sc<id><b|a>）；g ＝ 遊戲（_map_snd2.js）；rev 1 ＝ 複習、2 ＝ 總複習。子音 3 關 代號 3～5 跟 第六十三次 一樣（舊 成績 對 得 上）。
   舊 的 0～2（母音 ①②③）不 再 出現（老師看板 題庫 LEGACY 留著 看 舊 成績）。*/
  var V1 = ['ae', 'eh', 'ih', 'aa', 'uh'], V2 = ['ai', 'ee', 'yu', 'ou'], V3 = ['uu', 'oo', 'oa', 'er', 'ar'], V4 = ['ii', 'oy', 'or', 'ear', 'air'];
  var GS = [
    { id: 'v1', n: '母音 ①：CVC 短 母音', items: V1, g: 'card' },
    /* 2026-12-27 第一百五十次（老師訊息 112）：第 2 關 ㄝ ㄝ一 ㄝㄚ ㄝㄠ、第 3 關 一 一ㄜ 一ㄨ、第 4 關 第 1～3 關 統整 複習、第 8 關 ㄚㄦ ㄛㄦ ㄜㄦ ㄝㄦ 一ㄦ。
       第 5、6、7、9 關 老師 沒 說 ➜ 照 第六十六次 給 老師 看 過 的 新 路線（GS2）：ㄨ＋ㄜ 組、ㄛ＋ㄚ 組、🔁、🏆。第 6、8 關 的 玩法 ＝ 下半部 已經 有 的 聽音 射擊、拼法 接接樂（新 遊戲 要 先 給 老師 看）*/
    { id: 'w2', n: '母音 ②：ㄝ、ㄝ一、ㄝㄚ、ㄝㄠ', items: ['eh', 'ai', 'ae', 'ou'], g: 'bow' },
    { id: 'w3', n: '母音 ③：一、一ㄜ、一ㄨ', items: ['ee', 'ih', 'yu'], g: 'orb' },
    { id: 'wr1', n: '🔁 第 1 到 第 3 關：母音 字母 統整 綜合 複習', items: ['ae', 'eh', 'ih', 'aa', 'uh', 'ai', 'ou', 'ee', 'yu'], g: 'run', rev: 1 },
    { id: 'w4', n: '母音 ④：ㄨ、ㄨㄜ、ㄜ、ㄜㄨ', items: ['uu', 'oo', 'uh', 'oa'], g: 'beat' },
    { id: 'w5', n: '母音 ⑤：ㄛ、ㄛ一、ㄚ、ㄞ', items: ['ao', 'oy', 'aa', 'ii'], g: 'fly' },
    { id: 'wr2', n: '🔁 第 5 到 第 6 關：母音 字母 統整 綜合 複習', items: ['uu', 'oo', 'uh', 'oa', 'ao', 'oy', 'aa', 'ii'], g: 'orbit', rev: 1 },
    { id: 'w6', n: '母音 ⑥：ㄚㄦ、ㄛㄦ、ㄜㄦ、ㄝㄦ、一ㄦ', items: ['ar', 'or', 'er', 'air', 'ear'], g: 'drop' },
    { id: 'wa', n: '🏆 母音 總複習（全部 20 個）', items: ['ae', 'eh', 'ih', 'aa', 'uh', 'ai', 'ou', 'ee', 'yu', 'uu', 'oo', 'oa', 'ao', 'oy', 'ii', 'ar', 'or', 'er', 'air', 'ear'], g: 'jump', rev: 2 },
    { id: '3', n: '子音 ①：嘴唇、舌尖', items: ['b', 'p', 'm', 'f', 'v', 'd', 't', 'n'], g: 'card' },
    { id: '4', n: '子音 ②：舌尖、舌根、嘶嘶 聲', items: ['l', 'g', 'k', 'h', 'ng', 's', 'z', 'th'], g: 'card' },
    { id: '5', n: '子音 ③：有聲 th、嘟嘴、滑音', items: ['dh', 'j', 'ch', 'sh', 'zh', 'r', 'y', 'w'], g: 'card' }];
  /* 2026-11-30 第六十六次（預覽 版 sounds2.html，老師 說「同意」才 換 掉 現在 的 路線）：
     母音 照 老師 Q5 #1～#3 的 注音 分組：CVC ➜ ㄝ 組 ➜ 一 組 ➜ 🔁 ➜ ㄨ＋ㄜ 組 ➜ ㄚ＋ㄛ 組 ➜ 🔁 ➜ 母音＋ㄦ ➜ 🏆
     子音 照 第六十四次 計畫 第七節：嘴唇 ➜ 舌尖 ➜ 🔁 ➜ 舌根 ➜ 嘶嘶 ➜ 🔁 ➜ 嘟嘴 ➜ 滑音 ➜ 🔁 ➜ 🏆（一次 4～5 個）
     g:'soon' ＝ 那 一關 的「全新 遊戲」還在 做（不 拿 別 關 的 遊戲 充數）*/
  var W1 = ['ae', 'eh', 'ih', 'aa', 'uh'], W2 = ['eh', 'ai', 'ae', 'ou'], W3 = ['ee', 'ih', 'yu'], W4 = ['uu', 'oo', 'uh', 'oa'], W5 = ['ao', 'oy', 'aa', 'ii'], W6 = ['ar', 'or', 'er', 'air', 'ear'];
  var K1 = ['b', 'p', 'm', 'f', 'v'], K2 = ['d', 't', 'n', 'l'], K3 = ['g', 'k', 'h', 'ng'], K4 = ['s', 'z', 'th', 'dh'], K5 = ['j', 'ch', 'sh', 'zh'], K6 = ['r', 'y', 'w'];
  var U = function (a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; };
  var GS2 = [
    { id: 'w1', n: '母音 ①：CVC 中間 的 母音 a e i o u', items: W1, g: 'card' },
    { id: 'w2', n: '母音 ②：ㄝ 組（e ㄝ、a_e ai ay ㄝ一、a ㄝㄚ、ou ow ㄝㄠ）', items: W2, g: 'bow' },
    { id: 'w3', n: '母音 ③：一 組（ee ea e_e 一、i 一ㄜ、u_e 一ㄨ）', items: W3, g: 'orb' },
    { id: 'wr1', n: '🔁 複習：ㄝ 組＋一 組', items: U(W2.concat(W3)), g: 'run', rev: 1 },
    { id: 'w4', n: '母音 ④：ㄨ 組＋ㄜ 組（oo ㄨ、oo ㄨㄜ、u ㄜ、o_e oa ow ㄜㄨ）', items: W4, g: 'beat' },
    { id: 'w5', n: '母音 ⑤：ㄛ 組＋ㄚ 組（all ong aw au ㄛ、oi oy ㄛ一、o ㄚ、i_e ㄞ）', items: W5, g: 'fly' },
    { id: 'wr2', n: '🔁 複習：ㄨ ㄜ 組＋ㄚ ㄛ 組', items: U(W4.concat(W5)), g: 'orbit', rev: 1 },
    { id: 'w6', n: '母音 ⑥：母音＋ㄦ（ar ㄚㄦ、or ㄛㄦ、er ir ur ㄜㄦ、air ㄝㄦ、ear 一ㄦ）', items: W6, g: 'drop' },
    { id: 'wa', n: '🏆 母音 總複習', items: U(W1.concat(W2, W3, W4, W5, W6)), g: 'jump', rev: 2 },
    { id: 'k1', n: '子音 ①：嘴唇（b p m f v）', items: K1, g: 'soon' },
    { id: 'k2', n: '子音 ②：舌尖（d t n l）', items: K2, g: 'soon' },
    { id: 'kr1', n: '🔁 複習：嘴唇＋舌尖', items: K1.concat(K2), g: 'soon', rev: 1 },
    { id: 'k3', n: '子音 ③：舌根（g k h ng）', items: K3, g: 'soon' },
    { id: 'k4', n: '子音 ④：嘶嘶 聲（s z th 有聲 th）', items: K4, g: 'soon' },
    { id: 'kr2', n: '🔁 複習：舌根＋嘶嘶 聲', items: K3.concat(K4), g: 'soon', rev: 1 },
    { id: 'k5', n: '子音 ⑤：嘟嘴（j ch sh ʒ）', items: K5, g: 'soon' },
    { id: 'k6', n: '子音 ⑥：滑音（r y w）', items: K6, g: 'soon' },
    { id: 'kr3', n: '🔁 複習：嘟嘴＋滑音', items: K5.concat(K6), g: 'soon', rev: 1 },
    { id: 'ka', n: '🏆 子音 總複習（24 個）', items: K1.concat(K2, K3, K4, K5, K6), g: 'soon', rev: 2 }];
  if (typeof window !== 'undefined' && window.SND_V2) GS = GS2;
  /* 第六十三次 的 母音 3 關（成績 代號 sc0～sc2）＝ 只 給 老師看板 看 舊 成績 */
  var GSOLD = [{ id: '0', n: '母音 ①：ㄝ 組、一 組（舊）' }, { id: '1', n: '母音 ②：ㄨ 組、ㄜ 組、ㄚ 組（舊）' }, { id: '2', n: '母音 ③：ㄞ、ㄛ一、ㄦ＋複習（舊）' },
    /* 2026-12-27 換掉 的 6 關（12/27 以前 的 成績、⚔️ 錯題 分析 還 要 看 得到 ➜ items 留著）*/
    { id: 'v2', n: '母音 ②：ㄝ一、一、一ㄨ、ㄠ（舊）', items: V2, g: 'bow' }, { id: 'vr1', n: '🔁 複習：母音 ①＋②（舊）', items: V1.concat(V2), g: 'run', rev: 1 }, { id: 'v3', n: '母音 ③：ㄨ、ㄨㄜ、ㄜㄨ、ㄜㄦ、ㄚㄦ（舊）', items: V3, g: 'beat' },
    { id: 'v4', n: '母音 ④：ㄞ、ㄛ一、ㄛㄦ、一ㄦ、ㄝㄦ（舊）', items: V4, g: 'orb' }, { id: 'vr2', n: '🔁 複習：母音 ③＋④（舊）', items: V3.concat(V4), g: 'orbit', rev: 1 }, { id: 'va', n: '🏆 母音 總複習（舊）', items: V1.concat(V2, V3, V4), g: 'jump', rev: 2 }];
  var ALL = V.concat(C), BY = {}; ALL.forEach(function (x, i) { x.i = i; x.v = i < V.length; BY[x.k] = x; });
  /* 2026-12-27 第一百五十次（老師訊息 112「保留 [ㄛ]」）：第 20 個 母音 ㄛ ➜ 20 母音＋24 子音 ＝ 44 個 聲音。🔒 第幾題 ＝ ALL 的 位置，只 可以 接 在 最 後面（第 43 個）。
     拼法：all（ball tall）、ong（strong long）＝ a 在 ll 前面、o 在 ng 前面；aw（draw）、au 兩個 字母 同色（老師訊息 92 第 15 點）。跟 aa（ㄚ）不 一起 當 選項：很多 美國人 兩個 唸 一樣 */
  var AO = { k: 'ao', t: 'ao', sp: ['all', 'ong', 'aw', 'au'], au: 's_ao', ex: ['b.a=ao.ll', 'w_ball', 'ball'], cue: '', lb: 'all 的 a、ong 的 o、aw、au', cf: ['oa', 'or', 'oy'], i: ALL.length, v: true };   /* lb ＝ 一句話 裡 怎麼 說（ll、ng 自己 有 聲音，唸 ㄛ 的 只有 a、o）*/ ALL.push(AO); BY.ao = AO; V.splice(13, 0, AO);
  /* ══ 2026-12-12 第一百一十二次 老師：增加 兩個 子音 專區（不 算進 44 個 聲音，ALL 不變；只 放 BY＋TH）══
     ① 🔗 H 家族：ch（tch）、sh、ph、兩種 th ＝ 子音＋h 變成 一個 新 的 聲音（pair ＝ 拆開 的 兩個 字母，ex2 ＝ 第二個 例字）
     ② 🎭 雙面人：l m n r（有時候 y）＝ 字首、字尾 唸法 不同（sides ＝ 每 一面：w 位置、t 聲音 碼、coda 字尾、au 單獨 的 聲音、ex 例字；pool ＝ 遊戲 用 的 字）*/
  function zi(base, o) { var x = {}; for (var q in BY[base]) x[q] = BY[base][q]; for (q in o) x[q] = o[q]; BY[o.k] = x; return x; }
  var ZH = [
    zi('ch', { k: 'Hch', zone: 'h', sp: ['ch', 'tch'], pair: ['c', 'h'], own: 'k', ex: ['ch.i.p', 'ch-ih-p', 'chip'], ex2: ['m.a.tch', 'cx_match', 'match'], cf: ['Hsh', 'Hth', 'Hph'], note: 'tch 的 t 不 發音（灰色），一樣 唸 ch' }),
    /* 第一百一十三次 老師 5：ch 有時候 唸 ㄎ（Chris、Christmas、chord、choir；Merriam-Webster：這些 字 多半 從 希臘文 χ 來）*/
    zi('k', { k: 'Hchk', zone: 'h', sp: ['ch'], pair: ['c', 'h'], own: 'k', ex: ['ch=k.r.i.s.t~|m.a=ah.s', 'w_c113_christmas', 'Christmas'], ex2: ['ch=k.or.d', 'x_chord', 'chord'], cf: ['Hsh', 'Hth', 'Hph'], note: '有時候 <b class="en">ch</b> 唸 <b>ㄎ</b>：Chris、Christmas、chord、choir（很多 是 從 希臘文 來 的 字）' }),
    zi('sh', { k: 'Hsh', zone: 'h', sp: ['sh'], pair: ['s', 'h'], own: 's', ex: ['sh.i.p', 'sh-ih-p', 'ship'], ex2: ['f.i.sh', 'f-ih-sh', 'fish'], cf: ['Hch', 'Hth', 'Hph'], note: '噓～ 安靜！嘴巴 嘟 起來' }),
    zi('f', { k: 'Hph', zone: 'h', sp: ['ph'], pair: ['p', 'h'], own: 'p', ex: ['ph.o!=oa.n.e~', 'w_phone', 'phone'], cf: ['Hch', 'Hsh', 'Hth'], note: 'ph 唸 起來 跟 f 一樣' }),
    zi('th', { k: 'Hth', zone: 'h', sp: ['th'], pair: ['t', 'h'], own: 't', ex: ['th.i.n', 'th-ih-n', 'thin'], ex2: ['b.a.th', 'b-ae-th', 'bath'], cf: ['Hch', 'Hsh', 'Hph'], note: '第 1 種 th：舌頭 輕輕 咬住，只 吹氣（喉嚨 不 震動）' }),
    zi('dh', { k: 'Hdh', zone: 'h', sp: ['th'], pair: ['t', 'h'], own: 't', ex: ['th=dh.a.t', 'dh-ae-t', 'that'], cf: ['Hch', 'Hsh', 'Hph'], note: '第 2 種 th：舌頭 輕輕 咬住，喉嚨 會 震動' })];
  var ZD = [
    zi('l', { k: 'Dl', zone: 'd', L: 'l', sides: [{ w: 0, t: 'l', au: 's_l', ex: ['l.e.g', 'l-eh-g', 'leg'] }, { w: 1, t: 'l', coda: 1, au: 's_el', ex: ['b.a=ao.ll', 'cx_ball', 'ball'] }],
      pool: [[0, 'l.i.p', 'l-ih-p', 'lip'], [0, 'l.o.g', 'l-aa-g', 'log'], [1, 'b.e.ll', 'b-eh-l', 'bell'], [1, 'h.i.ll', 'h-ih-l', 'hill'], [1, 'd.o.ll', 'd-aa-l', 'doll']] }),
    zi('m', { k: 'Dm', zone: 'd', L: 'm', sides: [{ w: 0, t: 'm', au: 's_m', ex: ['m.a.p', 'm-ae-p', 'map'] }, { w: 1, t: 'm', coda: 1, au: 's_em', ex: ['h.a.m', 'h-ae-m', 'ham'] }],
      pool: [[0, 'm.o.p', 'm-aa-p', 'mop'], [0, 'm.u.d', 'm-uh-d', 'mud'], [1, 'g.u.m', 'g-uh-m', 'gum'], [1, 'j.a.m', 'j-ae-m', 'jam']] }),
    zi('n', { k: 'Dn', zone: 'd', L: 'n', sides: [{ w: 0, t: 'n', au: 's_n', ex: ['n.e.t', 'n-eh-t', 'net'] }, { w: 1, t: 'n', coda: 1, au: 's_en', ex: ['t.e.n', 't-eh-n', 'ten'] }],
      pool: [[0, 'n.a.p', 'n-ae-p', 'nap'], [0, 'n.u.t', 'n-uh-t', 'nut'], [1, 'p.e.n', 'p-eh-n', 'pen'], [1, 's.u.n', 's-uh-n', 'sun'], [1, 'h.e.n', 'h-eh-n', 'hen']] }),
    zi('r', { k: 'Dr', zone: 'd', L: 'r', sides: [{ w: 0, t: 'r', au: 's_r', ex: ['r.e.d', 'r-eh-d', 'red'] }, { w: 1, t: 'rr', coda: 1, au: 's_rr', ex: ['c.ar', 'w_car', 'car'] }],
      pool: [[0, 'r.a.t', 'r-ae-t', 'rat'], [0, 'r.u.n', 'r-uh-n', 'run'], [1, 'f.or.k', 'cx_fork', 'fork'], [1, 'b.ir.d', 'b-er-d', 'bird']] }),
    zi('y', { k: 'Dy', zone: 'd', L: 'y', sides: [{ w: 0, t: 'y', au: 's_y', lab: '子音：短短 滑過去', ex: ['y.e.s', 'y-eh-s', 'yes'] }, { w: 1, t: 'ee', au: 's_ee', lab: '母音：拉長', ex: ['h.a|pp.y', 'bk_happy', 'happy'] }, { w: 1, t: 'ii', au: 's_ii', lab: '母音', ex: ['m.y=ii', 'w_c112_my', 'my'] }],
      pool: [[0, 'y.e.t', 'y-eh-t', 'yet'], [1, 'b.a!=ai|b.y', 'w_baby', 'baby'], [1, 's.u|nn.y', 'cx_sunny', 'sunny'], [1, 'f.u|nn.y', 'cx_funny', 'funny']] })];
  ZD.forEach(function (x) { x.sp = [x.L]; x.cf = []; x.ex = x.sides[0].ex; });
  TH.push({ id: 13, n: 'H 家族：ch（tch）、sh、ph、兩種 th', ic: '🔗', items: ZH.map(function (x) { return x.k; }), g: 'shoot', zone: 'h', goal: '子音＋h ➜ 變成 一個 新 的 聲音', why: 'sh 不是 s＋h、ph 唸 f ＝ 看到 字 就 唸 對' });
  TH.push({ id: 14, n: '雙面人：l m n r（有時候 y）', ic: '🎭', items: ZD.map(function (x) { return x.k; }), g: 'side', zone: 'd', goal: '字首、字尾 唸法 不一樣', why: 'ball 的 l 唸 ㄛ、car 的 r 唸 ㄦ ＝ 字尾 唸 對 才 像 美國人' });
  GN.side = ['🎭', '雙面人 大門', '看 字 裡 發亮 的 字母 ➜ 把 它 <b>拖</b> 進 🟢 字首 門 或 🔴 字尾 門（門 上 的 聲音 可以 先 點 來 聽）'];
  var M = { V: V, C: C, ALL: ALL, BY: BY, TH: TH, GN: GN, GS: GS, GSOLD: GSOLD, ZH: ZH, ZD: ZD };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.SND = M;
})(typeof window !== 'undefined' ? window : this);
