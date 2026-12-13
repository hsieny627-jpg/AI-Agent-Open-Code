# 🎤 朗讀 比賽 練功 秘笈（reading/）— 規格（2026-12-12 第一百一十二次 建立）

## 2026-12-13 第一百一十六次（先讀）
- 老師：教師 版 🔍 太 大、點 了 秒懂 頁 聽不到 單字 ➜ 🔍 ≈ 11～15px 很 淡；每 個 字 單字 錄音 `au/w/字.mp3`（`_words_audio.js`；spell 有 的 複製；is／am／are ＝ 老師 錄音；at of pulled put shouted won’t be ＝ 瀏覽器 美式 語音）；`window.say`。量測 `node reading/_verify_116.js` 477。


## 2026-12-13 第一百一十五次（先讀）— 計畫 `review2/2026-12-13_第一百一十五次_計畫.md`：〔🔍〕回來 一直 看得到（淡 金色，點 字 ＝ 唸）；老師看板 正確率 全部／非上課 兩種；頒獎 名字 實心 金色；⚡ 結束 畫面 ＝ 本班 排行榜＋再一次（`live/_lb.js` LB.auto）；朗讀 學生 版 s.html；44 音 腳；句子 結構 I eat rice./I am Ken.。

## 2026-12-13 第一百一十三次（先讀 這一節）— 計畫 `review2/2026-12-13_第一百一十三次_計畫.md`
- 右上角〔中文〕＋〔無〕〔雙語注音〕〔KK〕〔IPA〕（預設 無）；全文 聽 每 一句〔⏸️ 暫停〕〔速度〕（第 4 點，`lesson/_zy_read.js`、`reading/_gloss.js`）。
- 只 給 參賽 學生（Q5 丙）：⚡〔🏅 比賽 練習〕資料夾 裡 有 QR／網址（`live/_cr_host.js`）；總首頁 不 放。

計畫＋等老師：`review2/2026-12-12_第一百一十二次_計畫.md`。網址 https://hsieny627-jpg.github.io/AI-Agent-Open-Code/reading/index.html?g=3 、`?g=4`
| 項目 | 做法 |
|---|---|
| 稿 | `_data.js`（每 段 [英文 *重音*, 中文 詞 空格, 練功 提示, emoji]）；跟 老師 PDF 一字 不差（`ref/朗讀比賽_稿.md`，量測 會 比對）|
| 語音 | `au/g3_01…25.mp3`、`g4_01…34.mp3`（HiFi 女聲 0.9、Whisper 聽寫 對 過；g4_18 咒語 字 例外）|
| 分頁 | 📜 練功 秘笈 6 招（出處 有 網址，數字 沒 核對）／🎧 全文 聽（唸到 哪 亮到 哪）／🎤 一句 一句 練（聽 ➜ 3 2 1 ➜ 錄 ➜ 分數 發音 80＋語調 20、要 再 練 的 字 紅 波浪、聽 自己、再 錄）|
| 成績 | 每 段 最高 分 存 這 台 `rdc{G}:{段}`；全部 段 都 錄 過 ➜ 送 `g{G}gm_rdc-1` raw ＝ 平均 |
| 入口 | ❓ 還 沒 放（計畫 Q5）|
| Build／量測 | `node reading/_build.js`、`node reading/_verify.js`（100）|
