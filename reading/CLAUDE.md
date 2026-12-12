# 🎤 朗讀 比賽 練功 秘笈（reading/）— 規格（2026-12-12 第一百一十二次 建立）
計畫＋等老師：`review2/2026-12-12_第一百一十二次_計畫.md`。網址 https://hsieny627-jpg.github.io/AI-Agent-Open-Code/reading/index.html?g=3 、`?g=4`
| 項目 | 做法 |
|---|---|
| 稿 | `_data.js`（每 段 [英文 *重音*, 中文 詞 空格, 練功 提示, emoji]）；跟 老師 PDF 一字 不差（`ref/朗讀比賽_稿.md`，量測 會 比對）|
| 語音 | `au/g3_01…25.mp3`、`g4_01…34.mp3`（HiFi 女聲 0.9、Whisper 聽寫 對 過；g4_18 咒語 字 例外）|
| 分頁 | 📜 練功 秘笈 6 招（出處 有 網址，數字 沒 核對）／🎧 全文 聽（唸到 哪 亮到 哪）／🎤 一句 一句 練（聽 ➜ 3 2 1 ➜ 錄 ➜ 分數 發音 80＋語調 20、要 再 練 的 字 紅 波浪、聽 自己、再 錄）|
| 成績 | 每 段 最高 分 存 這 台 `rdc{G}:{段}`；全部 段 都 錄 過 ➜ 送 `g{G}gm_rdc-1` raw ＝ 平均 |
| 入口 | ❓ 還 沒 放（計畫 Q5）|
| Build／量測 | `node reading/_build.js`、`node reading/_verify.js`（100）|
