# 📗 三年級 第三課 I’m tall.（g3l3/）— 規格（接手 的 Claude 先 讀完 再 動手）

> 2026-12-07 第七十八次 建立（老師：緊急，明天 早上 上課 用）。計畫＋清單 `g4l34/2026-12-07_第七十八次_計畫.md`。
> 共用 引擎 `lesson/`（規則 `lesson/CLAUDE.md` 全部 適用）。網址 https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g3l3/

## 2026-12-24 第一百五十次
- **〔基本〕6 個主題（`b1`～`b6`）從 12/14 上線到 12/24：沒有登入、成績沒有記、⚡ 現場任務連不到**（AI 自己抓到的）。原因：多一層資料夾，頁面寫 `../score/url.js`、`../live/fb.js` ➜ 線上 404。`lesson/_lib.js` 改成照深度算路徑（`UP`）；四年級的班登入被擋（登入框只收三年級）也一起修（`anyG` ➜ 三、四年級都收，成績 `g3gm_`／`g4gm_l3-bN`）。
- 量測 **`node g3l3/_verify_150s.js`**（151 項：真的網頁伺服器＋404、沒登入有登入按鈕、三／四年級登入做完 25 題送出 1 筆、伺服器算的題數和正確率、⚡ 老師開始／結束）。**以後多一層資料夾的頁都要加進這一支。**
- 🎤 主題 6（`b6`）第一次按錄音先演「點允許」動畫，看動畫的時候不倒數；〔▶ 繼續上次〕分人存。規格 `review2/CLAUDE.md`、`lesson/CLAUDE.md` 最上面。量測 `ONLY=三年級第三課 node review2/_verify_150.js micpage`、`node review2/_verify_150x.js resume`。

## 2026-12-15 第一百一十九次 E（先讀）：主題 5 書寫 句子（老師 Q1 丙、Q2 甲、Q3 乙）— 計畫 `vs/2026-12-14_第一百一十八次_計畫.md`
| 項目 | 做法 |
|---|---|
| 題目（`g3l3/_basic.js` 主題 5 最後）| F ② 4 題 ✍️ 單字（She ___ tall.／I ___ short.／They ___ strong.／______ thin.＝He’s，`q.hw`）；G ③ 3 題 聽 了 寫 整句（I am tall.／We are tall.／She’s tall.，`q.hws`）；U ④ 2 題 看 中文＋圖、不唸，寫 整句（He is strong.／It’s cute.）|
| 一回 25 題 | `QO[5]` 配額 P3 S3 L3 K3 D2 T2 F4 G3 U2 ＝ 25；題庫 保留 全部（34 題），書寫 9 題 固定 在 最後；新 題 接 在 題庫 最後 ＝ 舊 題號 不 變 |
| 寫 整句（`lesson/_page.html` `hwsUI`）| 一個 字 一個 小 四線格（`data-n` ＝ 字母 數 ➜ 格子 寬）；每格 下面〔’〕（不 洩漏 哪 個 字 有 ’）；〔.〕〔?〕二選一；〔🧽 擦掉〕〔✔ 寫好了〕；電腦 每格 `hwSeg` 辨認 ➜ `CAPD.grade`；寫錯 ＝ `CAPD.show(...,{hw:1})` 手寫版 秒懂 動畫（四線格 大寫 碰 最上面 的 線、句點、〔.〕亮）➜ 綠底 答錯頁；筆畫 存 q[7]（`hwEnc7`）|
| ⚔️ | `o` 選擇題（Q3 乙），`vs/t/?_l3b5.js` 自動 多 9 題 |
| 量測 | `node g3l3/_verify_119e.js`（303：25 題、最後 9 題、格子 數、不 超出、按鈕 ≧ 48、看不到 答案、手寫版 動畫、3 秒、綠底、~c）、`node lesson/_verify.js g3l3/b5`（594）、`g3l3/_verify_117.js`、`_verify_119.js`、`score/_test.js`、`lesson/_verify.js g3l34／g4l34／review2` 全 0 失敗 |

## 2026-12-15 第一百一十九次（先讀）：大寫 開頭、句點 多 算 兩格＋iPad 鍵盤 秒懂 動畫 — 計畫 `vs/2026-12-14_第一百一十八次_計畫.md` 第十節
| 項目 | 做法 |
|---|---|
| 計分（老師 甲）| 共用 `score/_capdot.js` `CAPD.grade(你打的, 答案)`：格子 ＝ 🔠 大寫 開頭 1 格＋每 個 字 1 格＋⏺ 句點／問號 1 格；第一個 字 不分 大小寫 比、其他 分；LCS 對齊；拼錯 ＝ 那 一格 錯、多 打 的 字 另外 多 一格 錯。I am tall. 打 i am tall ＝ 3／5 |
| 動畫（老師 甲：按〔✔ 確定〕馬上）| `CAPD.show`：「你 打 的」紅、漏 的 ▢ 閃 ➜「改 成」金黃 ➜ 格子 列 ➜ iPad 鍵盤 圖（⇧、〔?.〕發亮＋👆 手指 移 過去 點）➜〔👌 我 懂了〕3 秒 後 才 能 按 ➜ 綠底 答錯頁 |
| 成績 | 答錯 那一題 第 5 格 ＝ 幾成（0.6）、第 7 格 ＝ `~c3.5`；`score/_calc.js` `cpart` 部分 給分（總分 60 ✕ 3／5、xOk ＋0.6）➜ **要 重新 部署** https://hsieny627-jpg.github.io/AI-Agent-Open-Code/score/update.html |
| 範圍（老師 甲 全站）| `lesson/_page.html` 的 `q.strict` 整句 打字 題（現在 ＝ g3l3 基本 b5 的 T 2 題）；以後 新 整句 題 一律 `strict:1`。Review 2 story.html 打字 本來 就 逐字 即時 更正＋`kbHelp`、前後測 wr 本來 就 大寫／空格／句點 各 算 ＝ 不改。短文 作品 不 算分 只 提醒 |
| 量測 | `node g3l3/_verify_119.js`（87：老師 例子 3／5、拼錯、問句 打 句點、多 打 字、三種 螢幕 動畫 出現／不超出／⇧ 和 . 發亮／3 秒／綠底／成績 ~c）、`node lesson/_verify.js g3l3/b5`、`node score/_test.js` |

## 2026-12-13 第一百一十七次（先讀）：🧱〔基本〕6 個 主題 `g3l3/b1～b6`（入口 `g3l3/b/`）— 計畫 `g3l3/2026-12-13_第一百一十七次_計畫.md`
| 項目 | 做法 |
|---|---|
| 題目 | `g3l3/_basic.js`（老師 定案 的 清單 `g3l3/2026-12-13_基本6主題_題目清單.md`；照 清單 順序 出 `inOrder`）；`_build.js` 最後 一行 呼叫 |
| 書寫（Q1 丙）| 主題 1～3 ✍️、主題 4 第 21～25 ＝ 手指 四線格 一格 一個 字母（`q.hw`，電腦 用 `g3mid/_hw.js` 改，’ ＝〔’〕按鈕）；主題 4 拼寫 ＝ 一格 一格 選 字母（`q.spc`）；主題 5 第 24～25 ＝ ⌨️ 整句 打字（`q.strict`：大寫、’、句點 都 要 對）|
| 🎤 說（Q2 乙＋C）| 在家 ＝ 真的 錄音（`review2/_rec.js`，沒 麥克風 ＝ 自動 選 句子）；⚡ 老師 開 前 選〔👆 選 句子／🎤 真的 錄音〕（`cfg.sp` a／b ➜ `window.SPKMODE`）|
| 其他 | 📖 短文（`q.psg`）、🔊 一個 聲音（`q.lisu`）；新 圖 在 `_basic.js`（`b/_art.json` 給 ⚔️）|
| 年級 | 三、四年級 都 可以 做（`cfg.anyG`）：成績 `g3gm_l3-b1～6`／`g4gm_l3-b1～6`（`score/_bank.js`），第 2 次 以後 10 題 |
| 入口 | 三、四年級 在家複習 綠色 大 按鈕 `#gol3b`（`?g=3／4` ＝ 只 留 自己 年級 的〔🏠〕）；⚡ 現場任務「第三、四課」資料夾〔🧱 第三課〔基本〕6 個 主題〕（set `l3b`、`cfg.pk` ＝ 主題）；⚔️ 主題 `l3b1～6`（Q3 乙 只 有 選擇題）|
| 語音 | 新 23 句（Whisper 聽寫 全 對；ten ＝ 網站 原本 的 Ten.、I’m thin. 選 聽寫 對 的 那 一個）|
| 量測 | `node g3l3/_verify_117.js`（253：真的 手寫 辨認、🎤 三種、⚡ 跳頁、四年級 成績 代號、大螢幕 方框）、`node lesson/_verify.js g3l3/b1`…`b6`、`VSONLY=L3B node vs/_verify.js`（288）|

## 2026-12-07 第七十九次（先讀 `g4l34/2026-12-07_第七十九次_計畫.md`）
💡 說明 行 全 刪；Are 的 e、You 的 o 灰（〔無〕也 灰）；7 個 縮寫 一頁 左右 兩半（I He She It｜We You They）、＝ 上下 對齊、全部 一起 變 再 快快 唸；唸 I am 的 I 時 I 發亮；句點 ＝ 🏁 終點線；學生 版 也 有〔📑 目次〕；「看完 才 能 按」暫時 取消；每 一句 第一個 字母 對齊（`lesson/_page.html` `lftFit`）；am／are ＝ 老師 錄音。總首頁 三年級「第三、四課＋期末」有 按鈕。

## 學習 順序（老師 指定）
1. 主詞 三 國：🟡 I｜🟢 He She It｜🩷 We You They（三 色：`_build.js` `HL`）
2. 為什麼 分 三 國：I ➜ am、He She It ➜ is、We You They ➜ are（每 國 一頁＋圖）
3. 7 個 縮寫（I’m You’re He’s She’s It’s We’re They’re）＋全部 一頁
4. 7 個 句子 等式 (a)～(g)：I am tall.／You are strong.／He is short.／She is thin.／It is cute.／We are tall.／They are thin.
5. 書寫 規則 4 條（kind `fmt`）：🚂 大寫 ＝ 火車頭（字首 字母 ＝ 最高 的 金色 火車頭，不 坐 一般 車廂）／🚃 空 一格 ＝ 一節 車廂 一個 字（先 擠 成 一團 😵 再 拉 開 😀）／💨 逗號 ＝ 停 一下 再 空 一格／🛑 句點、🙋 問號（緊接 最後 一個 字母，在 同 一節 車廂 裡）
- 老師：秒懂 動畫 **嚴禁 太 多 字**：每 頁 說明 一 行。
- 圖（`_art.js`）：tall／short ＝ 等比 大小＋尺＋虛線（老師：箭頭 看起來 像 Stand up／Sit down）；thin ＝ 腰 上 捲尺（箭頭 看不懂）。

## 25 題 闖關（全 英文，不 放 錯 的 英文）
| 型 | 題數 | 內容 |
|---|---|---|
| U | 3 | 聽 主詞 ➜ 中文 |
| N | 3 | am／is／are（3 個 選項，`o3:1`）|
| E | 3 | 縮寫 兩個 方向 |
| L | 5 | 聽 句子 ➜ 中文 |
| B | 3 | 聽 ➜ 選 圖 |
| P | 3 | 看 圖 ➜ 選 句子 |
| S | 2 | 看 句子 ➜ 選 圖（It 的 題 補 到 4 個 選項；cute 不 用 其他 動物 圖：也 可能 可愛）|
| W | 2 | 標點（3 個 選項）|
| G | 1 | 解碼 拖 拉 |
成績 `g3gm_l3-x25`；⚔️ 左右 對戰 三、四年級 都 有（`vs/_more.js` `l3m l3l l3s l3d`）。

## 怎麼 做
`TTS_MODELS=<模型> node g3l3/_build.js` ➜ `node lesson/_verify.js g3l3`（只 印 失敗）。改 題庫 以後 再 跑 `node vs/_build.js && node live/_build.js && node score/_build.js`（Code.gs 沒 變 ＝ 不用 重新 部署）。
