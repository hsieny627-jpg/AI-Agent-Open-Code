# 🏠 四年級 第三課 Where are you?（g4l3/）— 規格
## 2026-12-03 第七十一次（先讀 這一節）
老師「g4l3 改成 compare.html 格式」＝ 新 的 **`g4l34/teach/`**（第三課＋第四課 一起，G3 Unit 1 字卡 格式；規格 `g4l34/CLAUDE.md`）。g4l3 網址 照舊 留著（預覽），不 再 改。

## 2026-12-02 第六十七次 第 5 點
| 老師 | 做法 |
|---|---|
| **不 同意** 放 進 總首頁、在家複習、現場任務 | 照舊 只有 預覽 網址 https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g4l3/ （學生 頁面 沒有 連結）|
| 動畫 很 用心 但 學生 沒 時間 看完 ➜ 暫時 拿掉 單字 部分（以後 要 再 加 回）| 房間 單字 頁 全部 拿掉（`_build.js` `ROOMS_ANI`；舊 的 14 頁 在 git 歷史）|
| 最 重要：(1) 直述句 (2) 問答句：問句 主詞＋答句 主詞 顏色＋底色 (3) 每 個 英文 字 正下方 中文 | 改 用 共用 引擎 `lesson/`（跟 三年級 `g3l34/` 同 一套，規格 細節 見 `g3l34/CLAUDE.md`）：you 粉紅 ➜ I 金、Ken／Teddy 藍 ➜ He 藍、your mom 紫紅 ➜ She 紫紅；dining room、living room ＝ 一格 中文（飯廳、客廳）|
| (4) 縮寫 順序 Where’s ➜ What’s ➜ Who’s ➜ I’m ➜ You’re ➜ He’s ➜ She’s；i／a 和 ’ 紅色（全站 一律）| 一個 一頁＋「問 的 字 3 個」「人 4 個」兩頁 一起 看 |
| (5) A 老師 上課 版（目次）B 學生 自學 精簡 版 | 目次 4 區 20 個 按鈕；學生 版 6 頁 |
| Ken 那頁：Ken is in the dining room. ＝ He is in the dining room. ＝ He’s in the dining room.；Ken ＝ He | `stken` 三行＋「＝」；太 擠 ➜ 沒有 箭頭、沒有 圖 |
| 右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕（預設 無）| 同 三年級 |
| 25 題 闖關 | 題庫 照舊（第六十六次 的 7 種；**有 中文 選項 ＝ 跟 🔒 全 英文 原則 不合，老師 同意 上架 以前 要 改**）；答對／答錯 頁 改 成 新 引擎 的 樣子；沒有 記 成績 |
量測 `node lesson/_verify.js g4l3`（舊 的 `g4l3/_verify.js` 量 舊 版面，不 再 用）。

## 2026-11-30 第六十六次 第 12 點（舊 版，動畫 部分 已 被 上面 取代）
> **預覽**：https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g4l3/ （學生 頁面 沒有 連結；老師 說「同意」才 放 進 總首頁、在家複習、現場任務、記 成績）
## 依據（老師 給 的，存 在 這裡 的 只 有 題型，不 放 原 檔）
課本 截圖（Topic 2 My Home Lesson 3 Words／Sentences／Story Time）、Blooket CSV 兩份（Q1-10：英文 句子 ➜ 逐字 中文；Q11-20：中文 ➜ 英文 問句、對話 A／B 接話）、Word「G4 L3 句3」（中文 ➜ 完全 正確 的 英文：問號、bath room、i'm、少 in／the、He are、Hes、Where am you；Where／Who／What 的 意思；縮寫 等式）。
中文 照 老師 的 逐字 說法：Where ＝ 在哪裡、are／is／’m ＝ 是、in ＝ 在、the ＝ 這間、浴室（裡）；整句 另外 給 自然 中文。
## 檔案
`_data.js`（房間、人、逐字 中文）、`_build.js`（14 頁 動畫 `S`＋題庫 7 種 `Q`＋語音）、`_page.html`（畫面＋程式）➜ `index.html`；語音 `audio/`（HiFi-Captain，0.9 倍；電腦 聽寫 不 對 的 重做：he’s i’m kitchen you’re…，**She’s 單獨 一個 字 聽寫 還是 不 對 ＝ 等 老師 聽**）
`TTS_MODELS=<模型> node g4l3/_build.js`；量測 `node g4l3/_verify.js`（三種 螢幕 549 項）
## 動畫 14 頁
這一課 學 什麼 ➜ bath＋room＝bathroom、bed＋room ➜ kitchen ➜ dining room、living room（兩個 字）➜ Where／Who／What／How ➜ Where are you?（中英 順序）➜ I’m in the bedroom. ➜ 縮寫 5 個 ➜ 問 你 答 I’m ➜ 問 男生 答 He’s ➜ 問 女生 答 She’s ➜ 5 個 陷阱 ➜ 課本 故事 Teddy。每 頁：英文 一個 字 一個 字 出來、正下方 中文、唸到 哪 亮到 哪、第一次 唸 兩遍、整句 中文、💡；〔⏸️ 暫停〕〔🐢 慢速〕〔🔁 再一次〕〔▶ 進入 下一頁〕唸完 才 能 按。
## 25 題 闖關「家人 捉迷藏」
題型 配額：A 句子➜中文 5、B 中文➜英文 問句 3、C A 問 ➜ B 答 4、D B 答 ➜ A 問 了 什麼 3、E 聽 ➜ 選 圖（人＋房間）3、F 哪一句 英文 完全 正確 4、G 字 的 意思／縮寫 3。每 題 20 秒；答對 ＝ 找到 一個 家人＋⭐、連對 3 題 🔥 ✖2；答錯 ＝ 綠底 解說（你 選 的、逐字 中文、整句、💡，唸 兩次 才〔➡ 下一題〕）；做過 的 先 不出；結束 ＝ 錯題 每 一題 聽完 才 能 再 玩。
