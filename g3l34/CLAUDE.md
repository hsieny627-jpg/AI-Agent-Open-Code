# 📗 三年級 第三、四課 We Can Help（g3l34/）— 規格（2026-12-02 第六十七次 第 9 點；接手 的 Claude 先 讀完）

## 2026-12-24 第一百四十八次（先讀）：老師第 12 點 🎄 Merry Christmas（第四課之後）
老師原話：「三年級：第四課之後：請根據我提供的課本截圖，請增加：Merry Christmas 的單字和句子以及秒懂動畫以及每一個單字的[單字發音秒懂頁面]。單字: gift, stocking, Christmas tree, Santa Claus. 句子：Merry Christmas. We wish you a Merry Christmas and a happy New Year.」
| 項目 | 做法 |
|---|---|
| 放在哪裡 | 老師上課版最後一個分頁「🎄 聖誕節」`teach/index.html#t6`（放最後 ＝ 老師的 #t0～#t5 連結都不變）；學生大廳〔🎄 Merry Christmas〕（`_build.js` `#goXM`）|
| 8 張 | 🎬 耶誕夜（6 幕 3D：耶誕樹、長襪、耶誕老人、禮物、Merry Christmas.、We wish you…；每一幕唸 2 次、〔◀ 上一幕〕〔⏸️ 暫停〕〔🔁 再播一次〕〔🐢 慢速〕〔下一幕 ▶〕）➜ 單字 4 張 ➜ 4 個單字 ➜ 句子 2 張 ➜ 📝 5 題 |
| 中文 | 照課本：耶誕樹、長襪、禮物、耶誕老人、耶誕快樂、我們祝福你耶誕快樂和新年快樂 |
| merry 大小寫 | 句子中間照課本小寫 merry（老師打字是大寫 Merry，課本截圖是小寫 ➜ **AI 的判斷：照課本**）|
| 內容、程式 | 全部在 `teach/_xm148.js`（卡片、動畫 `SHOW.xm4`、樣式、5 題、語音）；圖 `teach/xm/*.jpg` ＝ `node g3l34/teach/_xm_img.js` 用聖誕創意卡的 3D 引擎拍的 |
| 3D | 用 `xmas/x3d.js`（打開那一張才載入；離開就停；沒有 3D 的電腦 ＝ 換成圖照樣演）|
| 語音 | 用 `xmas/au/` 已經做好的美式錄音，不重做（happy、we、you 用這一頁原本的）|
| 秒懂頁 | 點卡片或動畫裡的字 ＝ 打開（動畫自己先暫停）|
量測 `node g3l34/teach/_verify_148.js [L|P|T|S]`（每種螢幕 194 項）；`teach/_verify.js` 可以拆開平行跑（`SHARED_ONLY=1`、`SKIP_SHARED=1 VP=1024x768`）。
⚠ 教訓：網址直接開到動畫那一張，引擎先畫好才載入動畫程式 ➜ 空白；最後補畫一次才會演。

## 2026-12-24 第一百四十六次（先讀）：老師第 4～7 點（12/24 早上 9:20 上課用）
老師原文 ＝ `vs/2026-12-24_第一百四十六次_老師原文和清單.md` 訊息 11、14。
| 點 | 做法 |
|---|---|
| 4 大寫／小寫切換 | `teach/_be146.js`（樣式＋程式，`_data.js` 接上）：分頁「主詞」左上角〔大寫 He〕〔小寫 he〕，**預設大寫**、記在這台；小寫時 I 照樣大寫＋一句「I 永遠大寫」。按鈕放在卡片外面（`#b146`，fixed），不然左邊的大箭頭會蓋住它 |
| 5 誰配哪一個「是」 | `T_BE` 改 `be3:1`：三欄 ＝ 三國，每個英文字正下方 ＝ 中文；〔三國底色〕按鈕：am 黃 #FFC000、is 綠 #92D050、are 紅 #FF9FA8（比老師 Word 的粉紅再紅一點 ＝ AI 的判斷；主詞 you we they 的底色照老師 Word）|
| 6 縮寫三種底色 | 每一張縮寫變身、縮寫比較：’m 黃、’s 綠、’re 紅；新增「三國的縮寫」表 `T_BE3` |
| 7 🏰 三國的秘密 | **`be.html`**（`be.src.html`＋`be.js`，`_be_build.js` 產生，語音 `audio/be/` 10 句）：學生自己發現（聽 ➜ 數有幾個「是」➜ 拖曳分國，放錯看證據 ➜ 為什麼 ➜ You 為什麼住 are 國 ➜ 表格 ➜ 地圖 ➜ 記住它，答錯的再來）。`#base` 基礎、`#adv` 進階（縮寫）、`#tbase`／`#tadv` 秒懂表格（〔蓋住「是」，自己說〕）、`#map` 秒懂圖表（誰？幾個？＋問 3 個問題）。每一步都有上一步、暫停、再播一次、慢速。老師上課版〔2 主詞＋是〕〔3 縮寫等式〕各有一張卡打開它（iframe `?emb=1`，〔✖ 關閉〕回來）；學生大廳也有一顆 |

量測：`node g3l34/_verify_be.js [ipadL ipadP phone tv]`（從頭玩到尾，396 項）、`node g3l34/teach/_verify_146.js`（249）、`node g3l34/teach/_verify.js`（3,110）、`node lesson/_verify_wpclash.js g3l34/be.html`。不用重新部署。

## 2026-12-07 第七十七次（先讀 `g4l34/2026-12-07_第七十七次_計畫.md`）
小心 陷阱 甲：老師 版 分頁 7（含 🔍 找碴 大師）刪，寫完 檢查＋5 題 搬到 分頁 6（10 題）；學生 版 陷阱 頁 刪；複習題 英文 題目 下 小 中文（`qz`）；秒懂 頁 放 老師 版＋學生 版（`teach/_data.js` 的 `WP.html`）。`teach/_verify_76.js` 改 成 量「找碴 已經 刪」。

## 2026-12-06 第七十六次（先讀 `g4l34/2026-12-06_第七十六次_計畫.md`）
| 老師 | 做法 |
|---|---|
| 6 老師 版 小心 陷阱 ➜ 🔍 找碴 大師 | `teach/_data.js` `SPOT3` 12 關（原本 5 張 陷阱 ＝ 第 1～5 關；I’m happy、He’s tall、She’s thin、No, I’m not.、Yes, I am.、Ken is strong.）＋「寫完 檢查」卡 留著；對 的 句子 有 美式 語音（`SAY3`）；引擎 `lesson/_gx.js` gxspot（跟 四年級 同 一套）|
| 第七十五次 第 2 題 A〔⬅ 回到 上一頁〕| 按鈕 列 第二排〔⬅ 第三、四課 大廳〕左邊；＝ 左邊 ◀（上一張 字卡，可以 跨 分頁），第 1 張 按不下（`BACKJS`）|
| 明顯 錯誤 | 直立 iPad〔📑 目次〕蓋住 分頁「1」➜ 真的 蓋到 才 左右 留 寬度（`TOCMV`，四年級 也 用）；am／is／are 不再 每 build 重做 3 個 用不到 的 電腦 語音（`teach/_build.js` `T2W`）|
量測 `node g3l34/teach/_verify_76.js`（246 項）、`node g3l34/teach/_verify.js`。

## 2026-12-06 第七十五次（先讀 `g4l34/2026-12-06_第七十五次_計畫.md` 第 16～28 點）
| 老師 | 做法 |
|---|---|
| 學生 版 | 〔⬅ 回到 上一頁〕、重點 1 am／is／are 對齊＋放大 發亮、重點 2 灰 e＋慢 呼吸燈、重點 4 弧線 對調、重點 5～7 第一個 字 對齊（`lesson/_page.html`）|
| 老師 版（`teach/_data.js` H2CSS／H2JS／H3JS）| 主詞 表、主詞＋是 表 左半 I he she it／右半 you we they（am／is／are 對齊；「am 國／is 國／are 國」）；底色 上 灰 字母 加深；第三課 第 17 張 左右 兩半＋整句 中文；Ken is／Emma is 的 i 紅；tired 的 i、No 的 o 黃底 |
| ❓ | 老師 版〔回到 上一頁〕兩種 意思；28 小心 陷阱 ➜ 找碴 ＝ 下一個 對話 |

> 網址：https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g3l34/ （老師：早上 8 點 師生 要 用 ＝ **直接 上架**：總首頁 三年級 標題 旁 綠 按鈕、三年級 在家複習 首頁 綠 大 按鈕 `?home=1`）
> 共用 引擎 `lesson/`（四年級 第三課 `g4l3/` 同 一套）。根目錄 `AGENTS.md` 第四節 同樣 適用。⚠ 老師：只 說 改 一個 地方 就 只 改 那 一個 地方。

## 2026-12-06 第七十三次
| 老師 | 做法 |
|---|---|
| 上傳 am／is／are 錄音 ➜ 老師 上課 版 #t1「2 主詞＋是：單字」| `g3l34/audio/t2/{am,is,are}.mp3`（頭尾 靜音 切掉；原始 檔 `ref/audio/teacher_20261206/`）；`teach/_build.js` 一律 播 老師 的。I am ＝ I’m Jane 的 錄音 暫時 不 用 |
| 25 題 闖關 放 進 ⚡ 現場任務 | `live/CLAUDE.md` 第七十三次（set `l34`）|

## 2026-12-03 第七十一次
- 老師 上傳 **they** 錄音 ➜ `g3l34/audio/t/they.mp3`（`tools/teacher_audio69.py`）；學生 版、老師 上課 版 的 they 改 播 老師 的（老師 錄音 共 21 個）。
- `teach/_data.js` 多 匯出 `mkFix(注音開關HTML)`、`baseCSS`：四年級 `g4l34/teach/` 直接 用 同 一份（三年級 網頁 沒有 變）。

## 2026-12-03 第七十次（老師 試用 以後；計畫 `g3l34/2026-12-03_第七十次_計畫.md`）——先讀 這一節
| 老師 | 做法（在 哪裡）|
|---|---|
| 老師 上課 版 每 個 分頁 加〔📝 複習題 5 題〕| `g3l34/teach/_tq_data.js`（`u34`：分頁 1、2、3、4b、4a、5b、5a、6、7 各 5 題；題目、選項 全 英文，中文 只 在 💡；`TRX` 整句 中文）；引擎 `sentences/_tq.js`（`PAGES.tqUnit: 34`）；成績 `g3u34_分頁`（不用 重新 部署）；老師看板 題庫 自動（`score/_sites.js` 登記 `g3l34/teach`）|
| 替換字 | 形容詞 卡：第三課 short tall strong thin、第四課 tired angry happy sad，男生／女生 圖 跟著 換（`_data.js` `SUBX`、`ADJS`）；整句 中文 跟著 換 |
| 🔒 每 一頁 右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕（老師 選 乙：保持「雙語注音」）| `lesson/_cardzy.js`（`lesson/CLAUDE.md` 第 22 條）；學生 版 原本 就 有 |
量測 `node lesson/_verify_cardzy.js g3l34/teach`（三種 螢幕 ✕ 每 一張 卡 ✕ 四種 模式、每 一組 複習題 答錯頁、每 一個 替換字）。

## 2026-12-03 第六十九次（老師 6 點；計畫 `g3l34/2026-12-03_第六十九次_計畫.md`）——先讀 這一節
| 老師 | 做法（在 哪裡）|
|---|---|
| 老師 上課 版 100% 照 G3 Unit 1 字卡 格式＋全部 按鈕 | 新 頁 **https://hsieny627-jpg.github.io/AI-Agent-Open-Code/g3l34/teach/** （`g3l34/teach/_build.js`，用 `sentences/_build_cards.js` 同 一套 字卡 引擎）；7 個 分頁：主詞／主詞＋是／縮寫等式／第三課〔基礎｜進階〕／第四課〔基礎｜進階〕／Daily Talk／小心 陷阱。大廳〔📑 老師 上課 版〕連 過去 |
| 縮寫 等式 100% 照 compare.html | 五拍 動畫（I am ______. ＝ I’m ______.）＋⚖️ 比較 卡 |
| I’m 的「是」對準 ’m | 字卡 `.tk.ctr .zh`；學生 版／25 題（lesson 引擎）也 一樣 |
| 🔒 直述句 縮寫 等式 規則 1～7（永久，以後 每 一課 一樣）| 寫 在 `lesson/CLAUDE.md` 第一節 最下面 15～21 條 |
| 主詞 表 照 Word；you ＝ 你／你們；第一個 字母 對齊；I am／you are／he is 和 I’m／you’re／he’s 動畫 | 分頁 1、2、3 |
| 用 老師 的 音檔（20 個）| `tools/teacher_audio69.py`（剪 前後 空白、音量 一致）➜ `g3l34/audio/t/`、原始 檔 `ref/audio/teacher_g3l34/`；`audio/aud.js` 先 查 老師 錄音 |
| 優化、加 功能 前 先 問 | 新 功能（每 區 複習題 5 題、替換字、注音 開關）**沒有 做**，列 在 對話 給 老師 選 |
量測 `node g3l34/teach/_build.js` ➜ `node g3l34/teach/_verify.js`（3,135 項 0 失敗；`SKIP_SHARED=1` 只 量 這一頁）、`node lesson/_verify.js g3l34`。


## 依據（老師 給 的）
課本 第 78、79 頁（Lesson 3／4 Words、Sentences、Daily Talk、Story Time）；PPT G3 L3 第 1、2 份、G3 L4（文字 在 `ref/老師pptx_逐頁文字.md`）；Word 主詞 表（雙語 注音、am／is／are）。
**逐字 中文 照 老師 PPT**：I am ＝ 我 是、not ＝ 不、Are you tired? ＝ 是 你 疲累的 嗎（? 下面 寫「嗎」）、How ＝ 問程度、fine ＝ 很好的；**yes ＝ 是的（課本）**、形容詞 照 課本（矮的、高的、強壯的、瘦的、疲累的、生氣的、快樂的、難過的）。

## 老師 的 決定（2026-12-02）
| 老師 | 做法 |
|---|---|
| A 老師 上課 版：目次，一秒 點 到 要 加強 的 重點 | 大廳〔📑 老師 上課 版〕➜ 目次（6 區：🧍 主詞＋是、✂️ 縮寫、📢 第三課 直述句、❓ 第四課 問句 和 回答、💬 Daily Talk、⚠️ 陷阱；23 個 按鈕，按鈕 上 寫 主題 文字＋英文）；播放 中〔📑 目次〕〔◀ 上一個〕〔▶ 下一個〕隨時 可以 按 |
| B 學生 自學 精簡 版 | 7 頁（主詞＋是、4 個 縮寫、第三課 4 句、問句 魔法、Yes 回答、No 回答、How are you?）；第一次 看 每 句 唸 兩遍；唸完 才〔▶ 進入 下一頁〕；最後 ➜ 25 題 |
| C 25 題 闖關 | 見 下面 |
| Word 檔：每 個 英文 字 正下方 的 雙語 注音 一定 要 放 | `lesson/_zy.js`：每 個 字母（組）正下方 一個 方塊 |
| 顏色：子音 藍 方框、母音 紅 方框、不 發音 灰、唸 字母 名字 的 母音 黃底 | `--cons #90C2E7`、`--vowel #F4A69E`；字母：母音 紅、不 發音 灰、唸 名字 紅 字 黃底、th sh ng 水藍（跟 phonics 字卡 一樣）|
| 加了 注音 畫面 凌亂 ➜ 右上角〔雙語注音〕〔KK〕〔IPA〕切換（讓 家長、學過 KK 的 學生 心服口服）| 右上角 `.mdsw`〔無〕〔雙語注音〕〔KK〕〔IPA〕；**預設「無」**（老師 選擇題：最 乾淨 ＝ 英文＋正下方 中文、字母 不 上 顏色，縮寫 的 i／a 和 ’ 照樣 紅）。闖關 上面 也 有 同樣 一排 |
| 開 注音／KK／IPA 也 要 簡潔 清爽、嚴禁 擠 在 一起 | 字 跟 字 拉開（`--gp`）、列 跟 列 拉開、圖 先 收起來、方塊 小 一點；整頁 放不下 ＝ 整頁 等比 縮小（`fitCard`）|
| 問答句：問句 主詞＋答句 主詞 用 顏色＋底色 | 主詞 顏色 照 Word 檔：I 金、you 粉紅、he／男生 名字 藍、she／女生 名字 紫紅；`{you}` 寫法；問 you ➜ 答 I 金色 虛線 箭頭＋一行「問 you（你）➜ 答 I（我）」|
| 縮寫 等式：i、a 和 ’ 紅色（全站 一律）| 等式 頁：不見 的 i／a 紅框 閃 ➜ 飛 走 ➜ ’ 紅色 跳 出來；`.gp.dk` 永遠 紅 |
| Ken 那頁 三行：Ken is tall. ＝ He is tall. ＝ He’s tall.；Ken ＝ He | `l3ken`／`l3emma` 三行 中間「＝」，框框「Ken ＝ He」；老師 再 說 太 擠 ➜ 拿掉 箭頭、拿掉 圖、下面 中文 只 一句 |

## 25 題 闖關（題目、選項 全 英文；意思 用 圖 `g3mid/_fin_art.js`）
| 題型 | 每 回 | 內容 |
|---|---|---|
| A 看 圖 選 句子 | 4 | He’s tall.／She’s tall.（他／她）／He’s short.（相反）／He tall.（少 ’s）|
| B 聽 句子 選 圖 | 3 | 對 的、換 男女、換 相近 的 形容詞 兩 種 |
| C 看 圖：B 要 怎麼 回答 | 4 | Yes, I am.／Yes, you are.／Yes, I’m.／No, I’m not.；No, I’m not. I’m sad. 這種；How are you? ➜ I’m fine.／I’m Ken.／I’m ten. |
| D 看 圖：A 問 了 什麼 | 3 | 正確 答案 不 可以 是 被 回答 的 那個 字（🔒 12-3）|
| E 縮寫 | 3 | I am ＝ ?、He’s ＝ ? … |
| F 哪 一句 完全 正確 | 3 | Your tall.／His strong.／Yes, I’m.／Are you tired. … |
| G 🔓 解碼 | 3 | 點 中文 方塊 放到 英文 字 正下方（? 下面 ＝ 嗎），多 2 個 相近 的 方塊；點 空格 ＝ 拿 回來 |
| H 🧩 排 句子 | 2 | 看 圖＋對話，點 字 照 順序 排（多 1 個 相近 的 字）|
每 題 20 秒（解碼 40、排 句子 35）；答對 ⭐＋4、連對 3 題 🔥 ✖2；答錯 ＝ 綠底 頁（你 的 答案 劃掉、正確 句子 逐字 中文＋注音、整句 中文、💡、唸 兩遍 才〔➡ 下一題〕）；做過 的 先 不出；**中途 離開 ＝ 存 起來**（大廳〔▶ 繼續 上次 的 闖關〕）；結束 ＝ 錯題 每 一題 按 🔊 聽完 才 能 再 玩。
**成績**：`g3gm_l34-x25`（題目 格式，做完 ＝ 練習 次數 ＋1；開始 以前 沒 登入 ＝ 先 登入，可以 不 登入 玩）；老師看板 題庫 `g3l34/_bank.json`（第幾題 ＝ 題型 A～H 一題 一題 接 下去，**只 可以 接 在 後面**）＝ `score/_bank.js`。`Code.gs` 沒 變 ＝ **不用 重新 部署**。

## 檔案
`_build.js`（逐字 中文 GL、主詞 顏色 HL、23 頁 動畫、學生 版 STU、題庫 Q、配額 QUOTA）➜ `index.html`、`audio/`（HiFi-Captain，0.9 倍，`tools/audio_pack.js` 電腦 聽寫 檢查）、`_bank.json`
`TTS_MODELS=<模型> node g3l34/_build.js`；量測 **`node lesson/_verify.js g3l34`**（三種 螢幕 ✕〔無〕〔雙語注音〕〔KK〕✕ 每 一頁；學生 版 走 完；每 一題 答對／答錯；25 題 走 完；錯題 聽完 才 能 再 玩；只 印 失敗 項；不 送 真的 成績）
