# dream/ — 🌟 我 的 夢想 My Dream（規格）


## 2026-12-17 第一百二十三次（先讀）— 計畫 `../review2/2026-12-17_第一百二十三次_計畫.md`
| 項目 | 做法 |
|---|---|
| 前測／後測＋問卷 | `test.html`（`?f=pre|post`、`&g=3`、`&ids=`、`&back=1|2`）＝ `_test_data.js`（題目、`FORMA` 哪些 班 先 A 卷、`PTS` 配分、`SV` 問卷 12 題）＋`_test_build.js`（從 `review2/_test_build.js` 拿 樣板 和 引擎，`sub()` 一處 一處 換，換不到 ＝ build 失敗）。鑰匙 `drt／drq／drp`；成績 `g?gm_dr-pre／post`；**要 密碼 登入**；跟 寫 短文 一樣 `DRLOCK` 先 藏 |
| 題型 | lw 聽 職業 選 照片、ls 聽 整句 選 地點 照片／國旗、rd 讀 三句 選 圖、wz 看 中文 打 整句（`wzCheck`：格數 ＝ 字數＋2，大寫 開頭、句點 各 1 格）、sp 錄音（80／20 不 加 底）|
| 語音 | 前後測 專用 `taud/`（`DTAUD`，8 句）；**不要 放進 `audio/`**（pack 會 刪 不 在 25 題 裡 的 檔）。build 檢查：有 國家 的 整句 不可以 出現 在 25 題 和 秒懂 動畫 |
| 💭 想 一想 | `_write_build.js` `LIKE` 6 類（每 個 職業 `lk`，沒 分類 ＝ build 失敗）：第 ② 步 先 選 最 喜歡 做 什麼 ➜ 像 的 職業 排 最 前面（全部 職業 都 還 在）、〔💭 重新 想〕`#lkRe`、〔🤔 都 喜歡〕`.lkall`；`sessionStorage dr_lk` |
| 量測 | `node dream/_verify_test.js`（779）、`node dream/_verify.js`（264）、`_verify_106.js`（57）|
| 還沒做 | 🗺 任務 地圖、🎬 看懂 短文、錄音、前後測 接進 動線、結果 頁、一人／兩人（等 老師 Q1）|

## 2026-12-16 第一百二十一次（先讀）
- **寫 短文 先 藏（老師：要 參加 教案 比賽）**：`_write_build.js` `DRHIDE = 1` ➜ `write.html` 學生 ＝「🔒 老師 還沒 開放」；登入 過 老師看板 的 電腦（`t25ok`）／量測 `window.__DROPEN` 打得開；大廳〔✍️ 寫 我 的 夢想 短文〕`#goW` 只有 老師 電腦 看得到。重新 開放 ＝ 改 0 ➜ `node dream/_build.js`（`#goW` 的 `display:none` 也 拿掉）。
- **🎰 拉霸機 顏色 對應 句子**：第 1 格 藍（💼 職業・動作）、第 2 格 綠（📍 地點）、第 3 格 粉紅（🌍 國家）；句子 的 職業／動作 ＝ k1 藍、地點 ＝ k2 綠、國家 ＝ k3 粉紅（同色 底＋底線）；`chunks()` 第 2 句 職業 從 k3 改 k1。
- 還沒做：照 Review 2 的 🗺 任務 地圖＋🎬 看懂 短文、「想 一想」引導、接 職業 單字 網站（`review2/2026-12-16_第一百二十一次_計畫.md` 第七節）。


## 2026-12-14 第一百一十八次（先讀）
- 職業 20 ➜ **35**（老師 指定 15 個：程式設計師、遊戲設計師、藥師、動物園保育員、美髮師、幼教老師、消防員、建築師、教練、作家、律師、攝影師、花店店員、空服員、農夫）＋11 個 新 地點；`_dream.js` `OLD = 20`。照片 `_photos118.py`（Pexels 一張 一張 看）。
- 新 職業 的 題目 標 `q.late`，`lesson/_lib.js` 接 在 題庫 最 後面 ＝ 舊 題號 不 變（**以後 再 加 職業 也 一樣**）。
- 語音：單獨 唸 聽寫 不 對 的 字 用 `_fix118.py` 換 寫法 重做；**zoo 單獨 唸 Whisper 一定 聽成 Sue**（放 句子 裡 正常）➜ 請 老師 用 耳朵 聽，沒 換。

## 2026-12-12 第一百零九次：老師 決定（還 沒 做，計畫 `review2/2026-12-12_第一百零九次_計畫.md` 第一、三節）
- 麵包 糕點 師 **維持 一個**（甲）＋補 10 個 新 職業 ＝ 30 個；地點 **合理 的 才 放**（乙：多數 8～10、太空人／護理師 5～6）。
- 🎤 錄音 **一定 要 錄**（甲）＋**學生 自己 正確 完成 🧠 短文 心智圖** ＝ 才 產出 3D 動畫 和 3D 特效。

## 2026-12-12 第一百零八次（先讀）：第三句 ＝ I want to ___ in（at, on）the ___ in 國家.（Q1 乙；三、四年級 都 三句、固定 必寫）
- `_dream.js` `VB`／`j.do`／`s3`／`s3p`（地點 句）／`z3`；語音 乙 ＝ 地點 句＋「in 國家.」連 播（write、slot 的 `say()`）。
- 三年級 25 題 ＝ J4 A3 L4 P3 S3 N2 E2 C2 G2；N 題 What do you want to do?。量測 `node dream/_verify.js`、`_verify_106.js`、`node lesson/_verify.js dream`、`dream/g3`。
- 還沒做：30 職業、每 職業 10 地點、國家 ≧20、獨立 學習 頁、寫 短文 前 動畫、🎤 錄音（Q2 丙）、3D 優雅 版（Q3 乙）。計畫 `review2/2026-12-12_第一百零八次_計畫.md`。


> 2026-12-11 第一百零五次 B（老師：夢想 句型 甲 三句＋丙＋真實 照片 ➜ 輸入 自己 專屬 的 短文 ➜ 照片 動畫＋3D 特效；
> 25 題 用 Review 2 秒懂 單字 選項 方式；🎰 拉霸機 只 當 上課 引起 動機）。計畫 `review2/2026-12-11_第一百零五次_計畫.md`。

## 2026-12-12 第一百零七次（先讀 這一節）— 老師 的 決定＋還沒做 ＝ `review2/2026-12-12_第一百零七次_計畫.md` 第一、五節
| 老師 | 做法 |
|---|---|
| want to be 的 **to 下方 不放 中文** | `_build.js` `GL.to = ''`（`lesson/_lib.js` 允許 `''`）|
| st 的 t ＝ ㄉ | 改 成 **全站**（`lesson/_zy.js` `OPT.stD` 預設 開），字尾 st 照舊 ㄊ〃；`_build.js` 第一行 那 句 留著 沒 關係 |
| 已 決定、還沒做 | 第三句 I can ___ in／at／on the ___ in 國家.（甲）、三年級 第三句 固定 必寫（甲，不 放 開關）、語音 乙（地點 句 預錄＋國家 接 後面）、每 個 職業 各 10 個 地點、前 30 名 職業、國家 ≧ 20、地點／國家 學習 頁、錄音、寫 前 秒懂 動畫、3D 優雅 版 |

## 2026-12-12 第一百零六次（先讀 這一節）— 計畫＋判斷＋還沒做 `review2/2026-12-12_第一百零六次_計畫.md`
| 老師 | 做法 |
|---|---|
| 3 例句 每 個 英文 字 正下方 中文 | `_build.js` `gloss()`／`zOf()`：want／to／be ＝ 想／要／當；正在 做 的 事 每 個 字 ＝ `_dream.js` `AW`（playing ＝ 打／踢／玩 看 句子）；地點 ＝ `PW`（in／the／park ＝ 在／這座／公園）；只有 taking care of 一塊 ＝ 照顧（片語 動詞）。AW、PW 字數 對不上 ＝ build 失敗 |
| 4 st 的 t ＝ ㄉ | **只有 這個 網站**：`_build.js` 第一行 `require('../lesson/_zy.js').OPT.stD = true`（別 的 網站 照舊 ㄊ）|
| 5 astronaut | `lesson/_zy.js`：`a:AA u:-`（a ＝ ㄚ／KK ɑ／IPA ɑː、u 灰）——全站 一樣 |
| 6(8) I’m singing. | singer 的 act ＝ singing（唱歌）；新 語音 已 做（聽寫 驗證）|
| 6(9) 地點 真實 照片 | `_places.py`（Pexels 15 張＋NASA 太空 1 張，一張 一張 看過）➜ `ph/pl_<地點>_w.jpg`、`_s.jpg`、`ph/places.json`；`_dream.js` P[k][3] ＝ 照片、P[k][4] ＝ 出處；拉霸機 第 2 格、寫 短文 ③ 地點 卡 都 有 照片 |
| 2 文字 | 成果秀 下面「🎬 你 的 夢想 電影：你 的 名字 和 句子 一句 一句 出來，唸 給 你 聽」；特效「🪄 分數 愈 高，解鎖 的 特效 愈 多（🎤 錄音 做好 以後 ＝ 打字＋錄音 合起來 算）」|
| 還沒做 | 前 30 名 職業、地點 ≧ 10、國家 ≧ 20、地點／國家 獨立 學習 頁、錄音、寫 前 秒懂 動畫、3D 特效 優雅 版、照片 換 最 帥 最 美（計畫 檔 第四、五節）|
量測 `node dream/_verify_106.js`（44 項）＋`node dream/_verify.js`＋`node lesson/_verify.js dream`、`dream/g3`。語音：`pip install sherpa-onnx==1.12.40 lameenc espeakng-loader phonemizer`。

## 一、網址

| 頁 | 網址 |
|---|---|
| 四年級 秒懂 動畫＋25 題 | https://hsieny627-jpg.github.io/AI-Agent-Open-Code/dream/ |
| 三年級 秒懂 動畫＋25 題 | https://hsieny627-jpg.github.io/AI-Agent-Open-Code/dream/g3/ |
| ✍️ 寫 我 的 夢想 短文 | https://hsieny627-jpg.github.io/AI-Agent-Open-Code/dream/write.html?g=4 （三年級 `?g=3`）|
| 🎰 夢想 拉霸機 | https://hsieny627-jpg.github.io/AI-Agent-Open-Code/dream/slot.html （三年級 `?g=3`）|

- 2026-12-12 第一百一十一次：`baker.html`（`_baker_build.js`、語音 `bk/`、量測 `_verify_baker.js`）＝ baker 🆚 pastry chef 比較 動畫；大廳 `#goBk`。

## 二、句型（老師 選 甲 三句）

| 年級 | 句子 |
|---|---|
| 三年級 | I’m Ken.／I want to be a baseball player. |
| 四年級 | I’m Ken.／I want to be a baseball player.／I’m playing baseball in the park in America. |

- 職業 20 個、地點、國家 6 個（國旗 `lesson/_flags.js`）、建議 名字 男 10 女 10：全部 在 `_dream.js`（**改 內容 只 改 這裡**）。
- a／an 自動（母音 開頭 ＝ an）。astronaut、pilot 不加 國家（`nc`：在 太空、在 天空）。
- 中文 語序：「我 在 日本 的 公園 正在 打 棒球。」；我的 房間：「我 在 美國，在 我的 房間 正在 …」。

## 三、照片（真實 照片＝Pexels）

- `ph/<職業>_<n>_s.jpg`（720 正方形，3D 特效 用）、`_w.jpg`（960×720，卡片＋成果秀）。出處 `ph/credits.json`（Pexels License，成果秀 左下角 有 出處 連結）。
- **每 一張 都 先 看過 才 用**：不放 赤裸 上身、戴 口罩、太 暗 的。換 照片：放進 `ph/` ➜ 改 `credits.json` ➜ build。
- 學生 資料 不 外流：**不用 外面 的 AI 生圖**；「AI 照片 動畫」＝ 網站 自己 用 真實 照片 做 的 推近 鏡頭＋光束＋金粉＋3D 特效（`review2/_fx3d.js` 18 種）。

## 四、✍️ 寫 短文（write.html，`_write_build.js`）

1. 一次 一步：① 名字（自己 打 英文，或 點 建議 名字）② 職業（20 張 照片 卡，點 了 唸）③ 地點（只 給 跟 職業 合 的）④ 國家（三年級 只有 ①②）。
2. 左邊「📝 我 的 短文」表格：空格 ＝ 黃 底線；點 一行 回去 改。全部 選好 才 出現〔⌨️ 開始 打字！〕（要 登入：`scGate`）。
3. 打字：一句 一句、**100% 一樣 才 過**（’ 和 ' 都 算 對）；打錯 ＝ 紅框＋一句 提示（大寫／空格／句點／’ 怎麼 打）。
4. 分數 ＝ 正確 80%＋速度 20%（照 Review 2 第八十五次；打錯 一次 扣 15、速度 每 分鐘 10～40 個 字母）。
5. 🎬 成果秀：寬 照片 慢慢 推近、名字 放大、句子 一句 一句 出來＋唸（自己 打 的 名字 沒有 語音 ＝ 不唸）➜ 🪄 3D 特效（分數 愈 高 解鎖 愈 多，可以 自己 換）。
6. 成績 `g3gm_dr-st`／`g4gm_dr-st`（m:'g'，20 題 ＝ 分數÷5；不用 重新 部署）。

## 五、25 題 闖關（`_build.js`，lesson/ 共用 引擎）

- 四年級 J3 A2 L4 P3 S3 N2 E3 C2 W1 G2；三年級 J5 A3 L6 P5 S4 G2。題目、選項 全 英文（聽 句子 選 中文 例外）；錯 的 選項 是 對 的 英文 只是 意思 不對；選項 重複 ➜ build 失敗。
- 成績 `g4gm_dr-x25`、`g3gm_dr-x25`（`score/_bank.js` 已 登記；第 2 次 以後 10 題 ＝ `score/_round.js` 照舊）。

## 六、build／量測

```
TTS_MODELS=<模型資料夾> node dream/_build.js
node dream/_verify.js
node lesson/_verify.js dream
node lesson/_verify.js dream/g3
```
- 語音 HiFi-Captain 女聲（`tools/tts_gen.py hf`），每 一句 Whisper 聽寫 對 了 才 留（模型 `sherpa-onnx-whisper-small.en` 放 在 TTS_MODELS）。
  ⚠ sherpa-onnx 2.x 不能 用（Piper 模型 讀 不到 音標）➜ `pip install sherpa-onnx==1.12.40 lameenc`。
- 連結：總首頁（`words/_hubfd.js`：三年級／四年級「第三、四課＋期末」資料夾）。
