# 🐾 四年級 Review 2「About My Pet」（review2/）— 規格（接手 的 Claude 先 讀完）

> 2026-12-07 第七十九次 建立。**預覽**：老師 說「同意」才 上架（總首頁、在家複習、⚡ 現場任務 都 **沒有 連結**）。
> 計畫＋選擇題＋我的判斷：`g4l34/2026-12-07_第七十九次_計畫.md`。

| 網址（預覽）| 內容 |
|---|---|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/ | 大廳：秒懂 動畫（共用 `lesson/`）＋25 題 闖關（題組 `g4gm_r2-x25`）|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/cards/ | 句型 字卡（G3 Unit 1／Review 1 同 一套 字卡 引擎；〔🔤 選單字〕、〔無〕〔雙語注音〕〔KK〕〔IPA〕、點 字 ＝ 秒懂 頁）|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/story.html | ✍️ 寫 短文（7 句 每 個 字 自己 打，100% 一樣 才 過）➜ 🎨 寵物 圖 ➜ 🧠 心智圖 ➜ 🤖 小老師 評語＋60～100 分 ➜ 🖼 全班 作品牆（❤）|

## 句子（課本 第 69 頁）
About My ___／My name is ___.／I have ___.／(His／Her) name is ___.／(He’s／She’s) ___.／(He／She) likes ___.／(He／She) can ___.
替換字 ＝ `cards/_data.js` `SUBR2`（pet、nm4、pnm、col、lk、cn；basic ＋ adv ✨）。His／Her、He／She 每 一種 組合 都 做 語音。

## 決定
| 項目 | 做法 |
|---|---|
| 登入 | **一人 或 兩人 都 不用 密碼**（老師 指定）：頁面 `window.SCNOPW=1`（`index.html`、`cards/index.html`、`story.html` build 時 塞）；`score/_client.js`：`scPwStep` 直接 過、送 成績 帶 `lv:1`（伺服器 本來 就 收；那 一班 開了〔🔑 要 密碼〕才 會 擋）。**不用 重新 部署** |
| 兩人 一台 | 一人 登入 做 ＝ 個人 作品；兩人 登入 合作 ＝ 小組 作品，**小組 成績 ＝ 兩個 人 各自 的 成績**（兩個 5 碼 各 送 一筆）|
| 圖 | **網站 自己 用 學生 選 的 字 畫**（`_art.js`：寵物、顏色、喜歡 的 東西、會 做 的 事），不是 外面 的 AI、不是 網路 搜尋（學生 資料 不 外流、不 用 錢、上課 不 會 等、圖 跟 句子 100% 一樣）|
| 小老師 評分 | 看得見 的 規則（打完 7 句 ＝ 60 起、打錯 次數、✨ 延伸 字、自己 取 的 名字…），評語 照 學生 自己 的 句子 寫；老師 也 可以 打 分數 |
| 隱私 | 作品牆 只 寫 5 碼；姓名 只 在 老師 打 老師 密碼 以後、只 在 那 一台 電腦 記憶體；Firebase `rooms/9＋班級/r2`、`r2h`（現場任務 用 0＋班級，不 撞）|
| 成績 | 寫 短文 ＝ `g4gm_r2-st`（m:'g'）；25 題 ＝ `g4gm_r2-x25`（`score/_bank.js`）；字卡 複習題 ＝ `score/_sites.js` `review2/cards` |
| 25 題 | 全 英文（聽 句子 選 中文 意思 例外，照 g3l3）；錯 的 選項 都 是 對 的 英文、只是 意思 不對 |

## Build／量測
- `TTS_MODELS=<模型> node review2/_build.js`、`node review2/cards/_build.js`、`node review2/_story_build.js`
- `node lesson/_verify.js review2`、`node review2/cards/_verify.js`、`node review2/_verify_story.js`（擋 真的 Firebase／成績）
