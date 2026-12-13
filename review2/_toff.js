/* review2/_toff.js — 2026-12-10 第九十八次（老師 第 3 點）：這 一輪 前測（r2t2）還 沒有 任何 學生 作答（Firebase 四年級 5 班 都 空）
 * ➜ 先 隱藏 前測、後測、問卷（大廳 不 自動 跳、寫 短文 前 不 跳、送出 作品 不 跳 後測、25 題 做完 不 問 後測）
 * ➜ 改成：寫 短文 前 一定 先 看 🧩 句子 的 秘密 動畫（第 1～12 段；第 13 段「我 的 短文」寫完 才 有）。
 * 要 打開 前後測：把 下面 的 1 改成 0，再 跑 node review2/_build.js、node review2/_story_build.js。只寫 ES5。 */
/* 2026-12-13 第一百一十六次：老師 在 review2/teacher.html 把 這 一班 設 成「🧪 前測 ➜ 後測」（R2MODE 'pp'，_andika.js）＝ 打開；其他 照舊 藏著 */
window.R2TOFF = window.R2MODE === 'pp' ? 0 : 1;
