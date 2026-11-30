# 🏠 四年級 第三課 Where are you?（g4l3/）— 規格（2026-11-30 第六十六次 第 12 點）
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
