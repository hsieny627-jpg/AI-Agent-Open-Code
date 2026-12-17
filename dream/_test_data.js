/* dream/_test_data.js — 🌟 我 的 夢想：前測／後測（平行 卷 A／B）＋😊 學習 動機 問卷（2026-12-17 第一百二十三次；老師 同意 的 設計稿 ＝ review2/2026-12-17_第一百二十二次_計畫.md 第七節）
 * 12 題 100 分：A 聽 4（聽 職業 ➜ 選 照片 2、聽 整句 ➜ 選 圖 2）、B 讀 3（讀 三句 短文 ➜ 選 圖）、C 打 3（看 中文＋圖 ➜ 打 整句）、D 說 2（錄音）；四 部分 各 25 分（跟 Review 2 同 一個 架構）。
 * 公平：FORMA 的 班 前測 A 卷、後測 B 卷；其他 班 對調。兩 份 的 正確 答案（職業、地點、國家）不 重複。
 * 有 國家 的 整句（聽 整句、錄音 第 2 題、短文 第三句）＝ 25 題 闖關、秒懂 動畫 裡 都 沒有 的 新 組合（_test_build.js 會 檢查，有 ＝ build 失敗；語音 另外 做 在 dream/taud/）。
 * 「I want to be a 職業.」和 沒有 國家 的 短 句 ＝ 單元 本來 就 要 學會 的 35 個 職業，不 可能 不 重複（只 能 做到 兩 份 卷 不 重複）。
 * 圖 的 寫法：職業 英文 ＝ 職業 照片；'p:pl_lab' ＝ 地點 照片；'f:Japan' ＝ 國旗。o 的 第一個 ＝ 正確 答案（畫面 會 打亂）。 */
const FORMA = ['400', '402', '409', '304', '311'];   /* 前測 做 A 卷 的 班（其他 班 前測 做 B 卷）*/
const PTS = [5, 5, 7.5, 7.5, 8, 8, 9, 8, 8, 9, 12.5, 12.5];
const lw = (w, o) => ({ p: 'A', type: 'lw', au: w, o });
const ls = (s, o) => ({ p: 'A', type: 'ls', au: s, o });
const rd = (q, zh, o) => ({ p: 'B', type: 'rd', q, zh, o, k: 'ph' });
const wz = (ans, zh, pic) => ({ p: 'C', type: 'wz', ans, zh, pic });
const sp = (s, pic) => ({ p: 'D', type: 'sp', s, pic });
const mk = (story, items) => ({ story, items: items.map((x, j) => Object.assign(x, { pts: PTS[j] })) });
const A = mk({ t: 'My Dream', s: ['I’m Leo.', 'I want to be a scientist.', 'I want to do an experiment in the lab in America.'] }, [
  lw('vet', ['vet', 'zookeeper', 'nurse', 'farmer']),
  lw('pilot', ['pilot', 'astronaut', 'flight attendant', 'police officer']),
  ls('I want to cut hair in the hair salon in Japan.', ['p:pl_salon', 'p:pl_flower', 'p:pl_kitchen', 'p:pl_classroom']),
  ls('I want to take pictures in the zoo in Canada.', ['f:Canada', 'f:England', 'f:Japan', 'f:France']),
  rd('What does Leo want to be?', 'Leo 想要 當 什麼？', ['scientist', 'programmer', 'cartoonist', 'architect']),
  rd('Where does Leo want to work?', 'Leo 想要 在 哪裡 工作？', ['p:pl_lab', 'p:pl_kinder', 'p:pl_stage', 'p:pl_library']),
  rd('Which country?', '哪 一個 國家？', ['f:America', 'f:England', 'f:Taiwan', 'f:Japan']),
  wz('I’m Max.', '我 是 Max。', ''),
  wz('I want to be a baker.', '我 想要 當 一位 麵包 糕點 師。', 'baker'),
  wz('I want to bake a cake in the kitchen.', '我 想要 在 廚房 烤 蛋糕。', 'p:pl_kitchen'),
  sp('I want to be a coach.', 'coach'),
  sp('I want to teach basketball in the gym in Japan.', 'p:pl_gym')
]);
const B = mk({ t: 'My Dream', s: ['I’m Mia.', 'I want to be a pharmacist.', 'I want to give people medicine in the pharmacy in France.'] }, [
  lw('nurse', ['nurse', 'cook', 'photographer', 'kindergarten teacher']),
  lw('firefighter', ['firefighter', 'police officer', 'pilot', 'coach']),
  ls('I want to sell flowers in the flower shop in Taiwan.', ['p:pl_flower', 'p:pl_salon', 'p:pl_bakery', 'p:pl_library']),
  ls('I want to make a video in my room in England.', ['f:England', 'f:America', 'f:Taiwan', 'f:Canada']),
  rd('What does Mia want to be?', 'Mia 想要 當 什麼？', ['pharmacist', 'engineer', 'florist', 'hairdresser']),
  rd('Where does Mia want to work?', 'Mia 想要 在 哪裡 工作？', ['p:pl_pharmacy', 'p:pl_lab', 'p:pl_classroom', 'p:pl_court']),
  rd('Which country?', '哪 一個 國家？', ['f:France', 'f:Canada', 'f:England', 'f:Taiwan']),
  wz('I’m Sam.', '我 是 Sam。', ''),
  wz('I want to be a writer.', '我 想要 當 一位 作家。', 'writer'),
  wz('I want to write stories in the library.', '我 想要 在 圖書館 寫 故事。', 'p:pl_library'),
  sp('I want to be a farmer.', 'farmer'),
  sp('I want to grow vegetables on the farm in America.', 'p:pl_farm')
]);
/* 😊 問卷（四點 笑臉；rev:1 ＝ 反向 題，分析 時 5−分）：第 1～6 題 跟 Review 2 一字 不差（兩個 單元 可以 放 同 一張 圖 比）；7～9 ＝ 夢想 單元；po:1 ＝ 只有 後測 問。
 * 依據（2026-12-17 打開 原文／摘要 核對 的 結果 寫 在 review2/2026-12-17_第一百二十三次_計畫.md 第四節）。 */
const SV = [
  { k: 'int', d: '興趣', t: '我 喜歡 上 英文 課。' },
  { k: 'eff', d: '自信', t: '我 覺得 我 可以 學好 英文。' },
  { k: 'sp', d: '口說', t: '我 敢 開口 說 英文 句子。' },
  { k: 'wr', d: '書寫', t: '我 會 自己 打 出 正確 的 英文 句子（大寫、空格、句點）。' },
  { k: 'per', d: '堅持', t: '遇到 不會 的 英文，我 會 再 試 一次。' },
  { k: 'anx', d: '反向', t: '上 英文 課 的 時候，我 常常 覺得 很 緊張。', rev: 1 },
  { k: 'drm', d: '夢想 清楚', t: '我 知道 自己 長大 想 做 什麼。' },
  { k: 'say', d: '用 英文 說 夢想', t: '我 會 用 英文 說 出 我 的 夢想。' },
  { k: 'use', d: '英文 有用', t: '學 英文 對 我 的 夢想 有 幫助。' },
  { k: 'ai', d: '錄音 分析', t: '錄音 的 分數 和 說明 讓 我 想 再 錄 一次。', po: 1 },
  { k: 'thk', d: '想 一想', t: '「想 一想」讓 我 寫出 自己 真的 想 說 的 話。', po: 1 },
  { k: 'art', d: '作品', t: '看到 自己 的 夢想 作品，我 更 想 寫 英文。', po: 1 }
];
module.exports = { A, B, SV, FORMA, PTS };
