# 🏠 四年級 第三、四課 My Home（g4l34/）— 規格（接手 的 Claude 先 讀完 再 動手）

## 2026-12-05 第七十二次：**老師 同意 上架**（總首頁、四年級 在家複習 的 連結 照 g3l34 的 方式）；老師 上課 版 1(1)～(11) 見 `lesson/CLAUDE.md` 第七十二次

## 2026-12-03 第七十一次 建立（**預覽**：老師 說「同意」才 上架）
> 老師：「四年級 第三、四課：老師上課版＋學生自學版（100% 照 三年級 g3l34 標準，右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕）＋習作 25 題闖關（照 習作、課本 Review 2 截圖；最 用心、最 高 規格、最 好玩 最 有 創意：先 做 預覽 頁，我 說「同意」才 上架）；g4l3 改成 compare.html 格式。」
> 截圖 題型 重點 在 `g3l34/2026-12-03_第七十次_計畫.md`「四年級 怎麼 做」（習作 的 照片／插圖 是 出版社 的，**不 放 進 網站**）。

| 預覽 網址 | 內容 |
|---|---|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g4l34/ | 大廳：〔📑 老師 上課 版（目次）〕〔🎬 學生 自學 精簡 版〕〔🎮 25 題 闖關「我家 尋寶 大冒險」〕（共用 引擎 `lesson/`，跟 `g3l34/` 同 一套）|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g4l34/teach/ | 📑 老師 上課 版：G3 Unit 1 字卡 格式＋全部 按鈕（共用 `sentences/_build_cards.js`，跟 `g3l34/teach/` 同 一套）＝ **g4l3 改成 compare.html 格式 就是 這 一頁**（第三課＋第四課 一起）|

**還沒 上架**：總首頁、在家複習、⚡ 現場任務 都 **沒有 連結**；`score/_sites.js` 已 登記（`g4l34/teach`）、老師看板 題庫 `g4gm_l34-x25` 已 放（沒有 人 玩 就 不會 有 成績）。老師 說「同意」以後：總首頁 四年級 一顆 按鈕＋四年級 在家複習 一顆 大 按鈕＋現場任務（照 `g3l34` 第六十七次 的 做法）。

### 檔案
| 檔 | 做 什麼 |
|---|---|
| `_art.js` | 網站 自己 畫 的 圖（SVG 200✕130，圖 上 不 寫 字）：`r_房間_人`（浴室／臥室／廚房／飯廳／客廳 ✕ 我／Ken／Wendy／媽媽／爸爸／奶奶／爺爺）、`pt_寵物`（抱著）、`px_問的_養的`（想 的 雲 打 ❌、手上 抱 真的 養 的）、`pq_寵物`（❓）|
| `_build.js` | 動畫 21 頁（學生 版 7 頁）＋25 題 題庫 ➜ `index.html`、`audio/`、`_bank.json`、`_psg.json`（短文，⚔️ 也 用）。`TTS_MODELS=<模型> node g4l34/_build.js` |
| `teach/_data.js` | 老師 上課 版 字卡（5 個 分頁：縮寫等式／第三課 句子〔基礎｜進階〕／第三課 問答〔基礎｜進階〕／第四課〔基礎｜進階〕／小心陷阱）；頁面 小 地方 直接 用 `g3l34/teach/_data.js` 的 `mkFix`、`baseCSS`（同 一份，不 複製）|
| `teach/_tq_data.js` | 每 個 分頁 最後〔📝 複習題 5 題〕（40 題 全 英文，題組 `g4u34_分頁`）|
| `teach/_build.js` | `TTS_MODELS=<模型> node g4l34/teach/_build.js` |

### 內容 的 決定
| 項目 | 做法 |
|---|---|
| 逐字 中文 | 老師 g4l3 的 說法：Where ＝ 在哪裡、in ＝ 在、the ＝ 這間、dining room／living room ＝ 一格（飯廳、客廳）；第四課 照 期末 解碼 秘笈：問句 最 前面 的 Do ＝ 嗎、have ＝ 養、a ＝ 一隻（a fish ＝ 一條）、don’t ＝ 沒有、回答 的 do ＝ 有 |
| 主詞 顏色 | 學生 版：you 粉紅 ➜ I 金、Ken／dad 藍 ➜ He、Wendy／mom 紫紅 ➜ She；老師 上課 版：三年級 Word 主詞 表 顏色（I 金黃、he she 綠〔字 藍／紫紅〕、you 粉紅）|
| 縮寫 | 老師 g4l3 順序 Where’s ➜ I’m ➜ You’re ➜ He’s ➜ She’s，第四課 加 do not ＝ don’t（not 的 o 紅色 ➜ ’）|
| 老師 錄音 | I’m You’re He’s She’s I am …（`g3l34/audio/t/`，三年級 那 一份）兩 個 版本 都 播 老師 的（`lesson/_lib.js` 的 `tdir`）|
| 替換字 | 老師 上課 版：房間 5 個、寵物 5 個（fish 的 a ＝ 一條，所以 替換字 不 放 fish）|
| 25 題 題型（照 習作／課本）| A 📖 Read and Match 讀 對話 選 圖 4、B 🎧 聽 選 圖 3、C ⭕❌ 看 圖 聽 一句 3（課本 Review 2 聽 ○ ✕）、D ✍️ Word Bank 填 字 4、E 💬 Do you have a ___? 怎麼 回答 3（習作 調查表）、F 🔓 解碼 2、G 🧩 排 句子 2（習作 43 排 順序）、H 📖 短文 偵探 2（Review 2 題型）、I 🔤 Phonics 2（習作 24、25、42：-ug -ig -et、z／s **只 考 聽**）|
| 不 洩題 | 人名 Leo、Nina、Max、Coco 是 新 的；習作／課本 的 Lily、Sam、Jack、Tim、Mina、Zack 和 考卷 人名 ＝ build 失敗；短文 4 篇 網站 自己 寫（`PSG`）|
| 全 英文 | 題目、選項、對話 全 英文（有 中文 ＝ build 失敗）；意思 用 圖；答錯 頁 才 有 逐字 中文 |

### ❓ 等 老師
1. 預覽 兩頁 同意 上架 嗎？要 改 哪裡？
2. 「You’re in the kitchen.」電腦 聽寫 8 次 都 對不上（可能 聽成 Your），請 老師 在 老師 上課 版 第三課 句子 聽 一次；不好 ➜ 換 老師 錄音 或 重做。

量測：`node lesson/_verify.js g4l34`（三種 螢幕：每 一頁 動畫、闖關 每 一題）、`node g4l34/teach/_verify.js`（G3 Unit 1 同 一支 量測＋這 一頁 自己 的）。
