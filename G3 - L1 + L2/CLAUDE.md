# 三年級 L1 ＋ L2 句型網站 — 規格（接手的 Claude 先讀完再動手）

> **最高原則（使用者 2026-09-28 指定，永遠適用）**：見根目錄 `AGENTS.md` 第四節〈最高原則〉——資料查證 100% 正確、iPad 與教室觸控螢幕都要字夠大且流暢、出處一定對應到那一個字（不可只寫通則）、看不懂先問。

使用者是國小英語教師。**這份規格是使用者指定的結果，不要自行「優化」。**
根目錄 `AGENTS.md` 第四節（品質與省額度的固定規則）同樣適用。
**引擎跟 `sentences/` 共用**，所以 `sentences/CLAUDE.md` 裡的字卡規則、發音引擎、答錯獨立頁、
語速六段、音效暫時刪除……全部適用，這一份只寫「這一課不一樣的地方」。


> **2026-10-10 起全站英文語音 ＝ HiFi-Captain 女聲／男聲**（使用者三次試聽選定，不再改音高；`stress.py` 的記號照原文唸）。
> 重做：`pip install sherpa-onnx lameenc numpy onnxruntime espeakng-loader phonemizer-fork`，下載 `vits-piper-en_US-hfc_female-medium`、`vits-piper-en_US-hfc_male-medium`（sherpa-onnx tts-models）、`sherpa-onnx-whisper-small.en`（asr-models）到 `$TTS_MODELS`，再跑各網站的 `_audio.js`。細節 `sentences/CLAUDE.md` 最上面「2026-10-10 第二批 A 組」。下面寫 Kokoro 的段落是以前的紀錄。

## 檔案分工

| 檔案 | 說明 |
|---|---|
| `_data.js` | **句型卡的唯一真相來源**：token、替換字、不發音字母 `SIL`、縮寫 `CONTR`、情境 `SC1`／`SC2`、複習題 `RV1`／`RV2`、頁面標題 `PAGES` |
| `_quiz_data.js` | **暖身 24 題**＋ `CFG`（每次重洗、愈快分數愈高）＋ `KAHOOT`（匯入檔名稱、放哪裡） |
| `_game_data.js` | **10 個遊戲題庫＋每個遊戲 30 張驚喜卡**（`THEME` 名字、`FX` 效果）＋ `CFG` |
| `_build_home.js` | 這一課自己的首頁（版面照抄 sentences 首頁） |
| `_build.js` | **一次重建整站**：`node "G3 - L1 + L2/_build.js"`（連 Kahoot 一起） |
| `_verify.js` | 量測：`node "G3 - L1 + L2/_verify.js"`，只量一頁加檔名 `unit1.html` |
| `*.html`、`kahoot_*` | **產物，不要手改** |

引擎在 `sentences/`：`_shared.js`（發音、配色、字體、按鈕列）、`_build_cards.js`、`_build_quiz.js`、
`_build_games.js`、`_build_kahoot.js`、`_verify.js`。它們靠 `sentences/_site.js` 知道要讀哪個資料夾。
**這一課要的新功能都寫成「資料裡有寫才開」**，sentences 沒寫就跟原本一模一樣
（2026-09-24 改完以後 sentences 五頁重建出來和改之前**逐位元組相同**）。

## 改完怎麼做（順序固定）

```bash
node "G3 - L1 + L2/_build.js"                 # 重建五頁 ＋ Kahoot
node "G3 - L1 + L2/_build_words.js"           # 數字單字、Sight Words（numbers/、sight/）
node words/_verify.js "../G3 - L1 + L2/numbers/one.html"   # 單字頁用 words 的量測
node "G3 - L1 + L2/_verify.js" unit1.html     # 只量改到的那一頁
node "G3 - L1 + L2/_verify.js"                # 改到引擎（sentences/_*.js）就量全部
```

**改到 `sentences/` 的引擎**，兩個網站都要重建、都要量：
`node sentences/_build.js` ＋ `node sentences/_verify.js`，而且 sentences 的產物應該**不變**
（`git status` 看不到 `sentences/*.html` 被改）。有變就是新功能沒有寫成「有寫才開」。

量測 0 失敗才 commit，推到 `main` 網站才會更新（見 `sentences/CLAUDE.md`「每一次改完就存進 GitHub」）。

## 只有老師做得到的

1. 在真的 iPad Safari 點一遍（發音、淺灰色字母看不看得清楚、驚喜卡炸開會不會太吵）。
2. 開一次線上網址確認（製作環境連不到 github.io）。
3. Kahoot 上架：匯入檔 `kahoot_G3_L1L2_24.xlsx`，步驟與檢驗清單在 `kahoot_G3_L1L2_24_題目與上架說明.md`。

## 📦 以前的規格搬到 `規格_歷史.md`（照舊有效；改到那一塊以前，用標題去找那一節來讀，不要整份讀；先跑 `grep -n 🔒 "G3 - L1 + L2/規格_歷史.md" | cut -c1-200` 看有沒有永久規則）

- 2026-10-07 改版（使用者 14 點；引擎、首頁、在家複習寫在 sentences/CLAUDE.md 最上面「2026-10-07」）
- 2026-10-04 對話 B：每個分頁最後面的「📝 複習題 5 題」
- 2026-10-04 改版（對話 A；引擎改動寫在 sentences/CLAUDE.md 最上面「2026-10-04」，單字卡寫在 words/CLAU
- 2026-10-03 改版（使用者 13 點；引擎改動寫在 sentences/CLAUDE.md 最上面「2026-10-03」，先讀那一節）
- 2026-10-02 Review 1 替換字切換（先讀這一節）
- 2026-09-28 改版（第二批＋新增 (二)～(五)）——先讀這一節
- 2026-09-27 改版（使用者 16 點的第一批）——先讀這一節
- 2026-09-26 改版（使用者 26 點）——先讀這一節
- 2026-09-25 改版（使用者指定）——先讀這一節
- 這是什麼（2026-09-24 使用者指定）
- 這一課的規則（使用者 2026-09-24 指定，不要改回去）
