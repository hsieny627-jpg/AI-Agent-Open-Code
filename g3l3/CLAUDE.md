# 📗 三年級 第三課 I’m tall.（g3l3/）— 規格（接手 的 Claude 先 讀完 再 動手）

> 2026-12-07 第七十八次 建立（老師：緊急，明天 早上 上課 用）。計畫＋清單 `g4l34/2026-12-07_第七十八次_計畫.md`。
> 共用 引擎 `lesson/`（規則 `lesson/CLAUDE.md` 全部 適用）。網址 https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g3l3/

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
