# 🐾 四年級 Review 2「About My Pet」（review2/）— 規格（接手 的 Claude 先 讀完）

> **2026-12-08 第八十三次（老師）：`review2/index.html` 放進 總首頁**（四年級 ➜ 🐾 Review 2 資料夾，`words/_hubfd.js`；量測 `node words/_verify_hub83.js`）。在家 複習、⚡ 現場任務 還是 沒有 連結。
> 2026-12-07 第七十九次 建立。**預覽**：老師 說「同意」才 上架（總首頁、在家複習、⚡ 現場任務 都 **沒有 連結**）。
> 計畫＋選擇題＋我的判斷：`g4l34/2026-12-07_第七十九次_計畫.md`。

## 2026-12-09 第八十八次（老師回答第八十七次：1 甲 做過的班也全部重做、410 上過 Review 2 但幾乎沒前測、前後測也 80／20、toys／sit 勉強可以）
| 項目 | 做法 |
|---|---|
| 重新一輪 | 鑰匙全部換新：這台 `r2t2:`／`r2q2:`／`r2p2:`、Firebase `rooms/9班/r2t2`、`r2q2`、`r2p2`（`_test.js`、`_story80.js`、`_resume.js`、`_x85.js`、`_build.js` PRE84）➜ **每一個學生（做過的也一樣）都會再被帶去問卷＋前測**；舊的 `r2t`／`r2q` **不刪**＝舊版 |
| 80／20 | 前後測錄音 ＝ 發音 80％＋語調 20％（`_test.js`）；紀錄 `v:20, w:80`；成績題組照舊 `g4gm_r2-pre／post`（老師看板看最新一次）|
| 結果頁 | `result.html`：〔🆕 重新 一輪〕（預設）〔📦 舊版（70／30，只給老師看）〕；**410 ＝ 上過課才前測**（`AFTER`）預設不算進進步、表裡標「⚠ 上過 課」，〔410 也 算進 進步〕開關 |
| 不用重新部署 | 沒改 `score/_calc.js`、`_server.js` |
量測 **`node review2/_verify_88.js`**（30）＋`_verify_84`（60）、`_verify_80b`（155）、`_verify_story`（207）、`_verify_85`（187，改成 80／20）、`_verify_80`（88）、`_verify_86`（602）、`lesson/_verify.js review2`（864）0 失敗。

## 2026-12-09 第八十七次（老師聽 P86：toys 的 t、sit 像 set）— `2026-12-09_第八十七次_計畫.md`
| 項目 | 做法 |
|---|---|
| toys（字卡＋寫短文）| 30 次裡挑 t 爆破最強＋t 那 0.04 秒高頻加大；檔名不變 |
| He can sit.（字卡）| 音標 `sˈɪɪt`，挑 F1 最低（576 ➜ 495）；寫短文那一句不動 |
| ⚠ | 3 個手動換的檔 **不要刪掉重做**（audio_pack 看到檔案在就不重做）|
| 錄音 80／20、每班重新前後測 | **只給建議、等老師回答**（舊前測只存總分，不能改算 80／20）|
試聽 `listen/2026-12-09_P87/`。量測 `node review2/_verify_86.js` 602 項 0 失敗。不用重新部署。

## 2026-12-08 第八十六次（老師：動物 丙 10、喜歡＋20、會做＋20、全部寵物 Pexels 真實照片、獨角獸 最美照片）— 全部決定：`2026-12-08_第八十六次_計畫.md`
| 項目 | 做法 |
|---|---|
| 字 | 寵物 18 ➜ **28**、喜歡 16 ➜ **36**、會做 16 ➜ **36**（`cards/_data.js` SUB；片語逐字中文照 `review1/_data.js`；不放甜食）|
| 照片 | **28 種都有照片**（`ph/credits.json`；Pexels 一張一張看過；獨角獸 ＝ Flickr CC BY 2.0 雕像照片）。新照片一定先看過再用 |
| 25 題 | **不加新字**（`_build.js` LK0／CN0；`_bank.json` 不變）|
| 注音 | `lesson/_zy.js` 新字＋新音 OY ＝ ㄛ一 |
| 語音 | 聽寫對了才留；4 個單獨的字聽寫對不上 ➜ 試聽頁 `listen/2026-12-08_P86/` |
| 量測 | **`node review2/_verify_86.js`**（602）＋ 舊的全部 0 失敗 |
**不用重新部署**。

## 2026-12-08 第八十五次（老師：兩人都錄 6 句、80 門檻、真實照片、18 種 3D 特效、老師專區、前後測縮短＋分析、打字 80／20、錄音 80／20、規則精簡、Andika）— 全部決定：`2026-12-08_第八十五次_計畫.md`
| 項目 | 做法 |
|---|---|
| 新檔 | `_story85.js`／`_story85.css`（story.html，放 `_story80.js` 後面）、`_x85.js`（後測條件，大廳＋story）、`_fx3d.js`（18 種重寫）、`_photos.py`＋`ph/`、`_teacher_build.js`＋`_teacher85.js` ➜ **`teacher.html`**、`_result85.js`（result.html）、`_andika.js`（每個 build 最後跑）|
| 錄音 | 每人 6 句（`RC.bp[人][句]`、`RC.steps`）；最高分錄音 ➜ `rooms/9班/r2a/號碼/句`；詳細 ➜ `r2d/號碼/時間36`（home、ty、sp、ok、fx）|
| 門檻 | 任何一人平均 < 80 或沒錄滿 6 句 ＝ `ST.noimg=1`、🔒 卡；〔📮 先送出〕仍上作品牆（`ok:0`）|
| 分數 | 打字 ＝ 正確 80％＋速度 20％（`lineScore`）、每句 60 秒倒數；錄音 ＝ 發音 80％＋語調 20％（`_rec.js`）；**前後測錄音 70／30 不改**（`_test.js`）|
| 規則 | 寫短文 一人 6 條、兩人 7 條；前後測 4＋1 條；每條一行＋小動畫（老師：精簡）|
| 照片 | `ph/credits.json` `{寵物:[{f,by,lic,url}]}`；沒有照片的寵物 ＝ 原本畫的圖（`art0`）。**新照片一定先看過再用**。狗、小狗 ＝ Pexels（老師挑最可愛）|
| 特效 | 18 種，門檻 `FX3.LIST[k][2]`；特效頁橫放 3 欄、直放 6 欄，一個畫面放得下 |
| 後測 | 短文送出＋25 題闖關做完一次（`r2x`）才去後測；QR 第 2 張（補做）不擋 |
| 老師專區 | 老師看板最上面〔🐾 Review 2〕➜ `review2/teacher.html` |
| 量測 | **`node review2/_verify_85.js`**（每個畫面 3 種尺寸）＋舊的四支（已改成 12 題、6／9 題問卷、18 種特效、80／20）。用 file:// 量 canvas 要 `--allow-file-access-from-files` |
**不用重新部署**（沒有改 `score/_calc.js`、`_server.js`）。

## 2026-12-08 第八十四次（老師：學生 登入 以後 都 沒 看見 前測、後測、問卷；Review 2 要「做 一半 自動 存、下次 接著 做」；後測 時機 選 丙）
| 老師 | 原因／做法 |
|---|---|
| 看不見 前測＋問卷 | 原因：總首頁 ➜ 大廳 ➜〔✍️ 寫 短文〕連 的 是 `story.html`（**沒有 `?pre=1`**），大廳 也 沒有 前測 的 入口；只有 老師 QR 的 網址 有 `?pre=1`。現在：① 大廳 登入 以後 這 位 還 沒 做 前測 ＝ 蓋「🌟 第一次 進來」5 秒 倒數 ➜ `test.html?f=pre&back=2&ids=號碼`，做完 回 大廳（`_build.js` `PRE84`）② 大廳〔✍️ 寫 短文〕＝ `story.html?pre=1` |
| 看不見 後測 | **老師 選 丙**：送出 作品 ➜〔🖼 放上 作品牆〕（`r2Wall`）＝ 還 沒 做 後測 的 人（兩人 一組 兩個 都 查）先 去 `test.html?f=post&back=3`，做完 ➜ 回 作品牆；做過 ＝ 直接 作品牆。QR 第 2 張 ＝ 補 做 用 |
| 做過 不 再 做 | `test.html` 先 查 這 台 `r2t:F:號碼` 或 Firebase `r2t/號碼/F`：做過 ＝「✅ 已經 做過」＋記 在 這 台（大廳 不再 跳）；兩人 只 剩 一個 沒 做 ＝ 只 做 那 一個 |
| 做 一半 存（前後測）| 每 選 一題 存 `r2p:F:號碼`＋Firebase `rooms/9班級/r2p/號碼/F`（`_test.js` `pSave／pLoad／pClear`）。😊 問卷 做完 ＝ 不 再 問；挑戰 做 到 第 N 題 ＝ 接著 第 N 題（前面 的 答案、時間 都 留）；做完 ＝ 清掉。上面 黃色 提示「💾 接著 上次」|
| 做 一半 存（寫 短文）| `_resume.js`：選好 字、每 打完 一句、每 錄完 一句 存 `r2s:號碼(+號碼)`＋Firebase `rooms/9班級/r2s/號碼_號碼`；同 一個 人（兩人 ＝ 同 兩個 人）登入 ➜ 大 視窗「💾 上次 做到 一半！⌨️ 打字 打到 第 N 句／🎤 錄音 錄到 第 N 句」〔▶ 接著 做〕〔🔄 重新 開始〕；送出 作品 ＝ 清掉；21 天 以上 不 問。這 台 沒有 ＝ 先 照常 到 選 單字，背後 查 Firebase，查到 再 問（不用 等）|
量測 **`node review2/_verify_84.js`**（60 項）；`_verify_story.js`（207，作品牆 前 先 記 後測 做過）、`_verify_80.js`（88）、`_verify_80b.js`（202）、`node lesson/_verify.js review2`（864）0 失敗。**不用 重新 部署**。

## 2026-12-08 第八十二次（緊急）：登入 按 ✅ 以後「完全 沒 反應」修好
- 原因：共用 成績 引擎 按 ✅ 以後 **先 等 成績 伺服器 回答「老師 的 任務」（最多 7 秒）** 才 往下；`?pre=1` 再 等 Firebase 查 前測（最多 2.5 秒）。全班 一起 按 ＝ 伺服器 排隊，畫面 停在「✅ 402 班 30 號」。
- 現在：`review2/_fastin.js`（只 有 Review 2，story.html、test.html 兩 頁 都 放）重寫 `scWho`：按 ✅ ➜ 0.15 秒 關 登入 框、馬上 往下；任務、冠軍 寶箱 改 在 背後 拿；查 前測 時 蓋「⏳ 準備 中…」（`_story80.js` `r2Wait`）。**全站 共用 引擎 `score/_client.js` 沒 動、不用 重新 部署**。
- 量測：伺服器 故意 慢 8 秒，按 ✅ 後 0.25 秒 就 跳 前測／規則（三種 情況 0 失敗）；`node review2/_verify_story.js` 207 項 0 失敗。

| 網址（預覽）| 內容 |
|---|---|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/ | 大廳：秒懂 動畫（共用 `lesson/`）＋25 題 闖關（題組 `g4gm_r2-x25`）|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/cards/ | 句型 字卡（G3 Unit 1／Review 1 同 一套 字卡 引擎；〔🔤 選單字〕、〔無〕〔雙語注音〕〔KK〕〔IPA〕、點 字 ＝ 秒懂 頁）|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/story.html | ✍️ 寫 短文（7 句 每 個 字 自己 打，100% 一樣 才 過）➜ 🎨 寵物 圖 ➜ 🧠 心智圖 ➜ 🤖 小老師 評語＋60～100 分 ➜ 🖼 全班 作品牆（❤）|

## 2026-12-08 第八十一次（緊急 8:20 上課）— 計畫＋判斷：`2026-12-08_第八十一次_計畫.md`
| 決定 | 做法 |
|---|---|
| 規則 秒懂 動畫 | `_rules.js` `RULES.show('test'｜'story', 人數, 完成)`；前測、寫 短文 前 各 一次；〔👌 懂了，開始！〕看完 才 能 按（會 跳動）|
| 3D 特效 | `_fx3d.js` `FX3.play(host,{pet,name,k})`；8 種 解鎖 0/80/85/88/91/94/96/98；分數 ＝ 每人 (打字＋發音)/2 平均 |
| 錄音 門檻 | 每人 平均 ≧ 80 才 能 做 特效；不到 ➜〔🎤 再 錄 最低 那 一句〕；沒 麥克風 不 擋 |
| 最多 5 個 | `r2fxn:號碼`；成績 `g4gm_r2-fx`（raw ＝ 平均）|
| ✖5 | `score/_calc.js` rpEarn `R2XEND`（台灣 12/13 23:59）、回家 時間、raw ≧ 80 ➜ 經驗值、金幣 ✖5（**要 重新 部署**）|
| ⚔️ 左右 對戰 | `vs/_more.js` r2Topic：r2m 看 字 50、r2l 聽力 52 |
| 品質 檢查（截圖 一張 一張 看過）| ① 寵物 一定 完全 不 透明：畫 寵物、👑 以前 `globalAlpha = 1`＋`fillStyle = '#FFFFFF'`（**彩色 emoji 會 跟著 畫筆 顏色 的 透明度 變 淡**：黃金 神光 以前 只有 4%）② 寵物 保護 區：前面 的 粒子、神龍 身體 在 寵物 一圈 裡 變 很 淡，彩帶 不 進去 ③ 名字、特效 名稱 有 深色 圓角 底 ④ 黃金 神光 彩帶 每 格 3 片（以前 6 片 變 一片 霧）、👑 在 頭 上 |
| class 名字 | 特效 頁 一律 `r2` 開頭（`r2fm r2fs r2f5 r2fg r2fst r2fp r2fb r2ft r2frow r2f3c`）：`.fxsc`、`.fxst`、`.fxok` 跟 網站 共用 的 特效 CSS 撞名（分數 那 一行 以前 斷 成 5 行）|
| 版面 | 橫放 iPad：動畫 在 左、8 種 特效 兩欄 在 右，〔✅〕一個 畫面 看得到；規則 8 行 橫放 也 一個 畫面 放得下 |
| 量測 | `_verify_80.js`（88）、`_verify_80b.js`（202）、`_verify_story.js`（207）；〔懂了〕按鈕 一直 跳動，量測 用 force 點；量 寵物 不 透明、按鈕 不 超出 畫面、分數 一行 |

## 2026-12-07 第八十次（老師 明天 早上 8 點 四年級 用）— 計畫＋建議＋研究：`2026-12-07_第八十次_計畫.md`
| 網址 | 內容 |
|---|---|
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/qr.html | 📱 一鍵 QR：① 寫 短文（`story.html?pre=1`，打勾 ＝ 第一次 進來 先 做 問卷＋前測）② 後測＋問卷（`test.html?f=post`）；📋 複製、🔍 放大 全螢幕 |
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/test.html?f=pre | 😊 問卷（前 8 題／後 13 題，四點 笑臉）➜ 🎯 前測／後測 19 題 100 分（A 聽 25、B 讀 25、C 打 25、D 說 25）；兩人 一台 輪流 |
| https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/result.html | 📊 老師：選 班 ➜ 前後測 平均、進步、每 部分、每 一位（只有 號碼）、每 一題 答對率、問卷 每 題 平均（反向 題 已 轉）、Cronbach α、學生 想 說 的 話、⬇ CSV |

| 決定 | 做法 |
|---|---|
| 兩人 一組 打字／錄音 | 6 句（標題 自動 填好）**各 3 句**，打字、錄音 分開 抽；**不 事先 指定**：沒 輪到 的 句子 ＝ ❓，每 一句 出現 時 🎲 抽 1.3 秒 才 知道 輪到 誰（老師 第八十次）|
| 打字 提醒 | ① 第一個 字母 大寫 ② 忘了 空格 ③ 句尾 句點（停 1.6 秒 才 提醒）④ 撇號／大寫／逗號／句點 怎麼 打（〔⌨️〕iPad 鍵盤 4 張 卡）|
| 打字 分數 | 每 句：正確 70%（錯 1 次 扣 15）＋速度 30%（每 分鐘 10 個 字母 ＝ 0、40 ＝ 滿分）|
| 錄音 分數 | `_rec.js`：發音 70%＋語調 30%；有 在 唸 那 一句 ＝ 70～100（正向）；校正：網站 女聲 ＝ 標準，男聲 同 句 90～100、別 句 平均 22 |
| 成績 | `g4gm_r2-st` 作品、`g4gm_r2-ty` 打字、`g4gm_r2-sp` 發音、`g4gm_r2-pre`／`g4gm_r2-post` 前後測（全部 m:'g'，不用 重新 部署）|
| 前後測 資料 | Firebase `rooms/9班級/r2t/號碼/pre｜post`（A B C D tot ans）、問卷 `rooms/9班級/r2q/號碼/pre｜post`；這 台 平板 `r2t:pre:號碼`（做過 不 再 做）|
| 題目 | `_test_data.js`（前後測 同構 平行：只 換 字；題目 選項 全 英文＋小 中文；口說 題 不 先 播 正確 發音）|
| Build／量測 | `node review2/_story_build.js`、`node review2/_test_build.js`；`node review2/_verify_80.js`（70）、`node review2/_verify_80b.js`（198）、`node review2/_verify_story.js`（195）|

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
