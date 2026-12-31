# dream/ — 🌟 我 的 夢想 My Dream（規格）


## 2026-12-29 第一百五十次：🤫「全程安靜」動畫（老師訊息 143，🔒 永久；全站共用，規格 `score/CLAUDE.md` 最上面）
寫短文、背、前後測、25 題都有，跟 Review 2 一樣（`review2/CLAUDE.md` 最上面）。改 `review2/_test.js` 的 `personGo()` 第一行 ➜ `dream/_test_build.js` 要跟著改（它把 `setForm(me())` 插在 `T.sv = {}` 前面）。

## 2026-12-24 第一百五十次（先讀；規格 `review2/CLAUDE.md` 最上面）
- 🎤 錄短文、背短文：第一次按錄音先演「點允許」動畫（共用 `review2/_rec.js` `REC.gate`）。⚖️ 前後測、問卷以前先演公平動畫（共用 `review2/_fair.js`，`_test_build.js` 放進來）。
- 25 題做到一半離開 ➜ 地圖的〔現在做〕寫「從第 N 題繼續」、接著做；分人存（別人登入接不到）。夢想的 25 題本來就是一個人一個人做（成績記在登入的那一位），沒有兩個人同分的問題。
- 三年級夢想 `dream/g3/`（多一層資料夾）找不到成績和現場任務的檔 ➜ 已修，規格和量測 `g3l3/CLAUDE.md` 最上面。
- 量測 `node dream/_verify_test.js`、`ONE=1 node dream/_verify_124.js`、`node dream/_verify_133.js`、`node review2/_verify_150.js`、`node review2/_verify_150x.js resume`。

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

## 📦 以前的規格搬到 `規格_歷史.md`（照舊有效；改到那一塊以前，用標題去找那一節來讀，不要整份讀；先跑 `grep -n 🔒 "dream/規格_歷史.md" | cut -c1-200` 看有沒有永久規則）

- 2026-12-19 第一百三十三次（先讀）— 計畫 review2/2026-12-19_第一百三十三次_計畫.md
- 2026-12-19 第一百三十一次（先讀）— 計畫 review2/2026-12-19_第一百三十一次_計畫.md
- 2026-12-19 第一百三十次（先讀）— 📊 結果頁加姓名（老師：只有班級＋座號，為何沒有姓名？）
- 2026-12-18 第一百二十九次（先讀）— 📊 結果 頁＋老師看板〔🌟 我 的 夢想〕（夢想 還 藏著：DRHIDE = 1 沒 動）
- 2026-12-17 第一百二十四次（先讀）— 夢想 100% 照 Review 2（🗺 任務 地圖、🎬 看懂 短文、🎤 錄音、一班 一班 開、一人／兩人 
- 2026-12-17 第一百二十三次（先讀）— 計畫 ../review2/2026-12-17_第一百二十三次_計畫.md
- 2026-12-16 第一百二十一次（先讀）
- 2026-12-14 第一百一十八次（先讀）
- 2026-12-12 第一百零九次：老師 決定（還 沒 做，計畫 review2/2026-12-12_第一百零九次_計畫.md 第一、三節）
- 2026-12-12 第一百零八次（先讀）：第三句 ＝ I want to ___ in（at, on）the ___ in 國家.（Q1 乙；三、四年級 
- 2026-12-12 第一百零七次（先讀 這一節）— 老師 的 決定＋還沒做 ＝ review2/2026-12-12_第一百零七次_計畫.md 第一、五節
- 2026-12-12 第一百零六次（先讀 這一節）— 計畫＋判斷＋還沒做 review2/2026-12-12_第一百零六次_計畫.md
