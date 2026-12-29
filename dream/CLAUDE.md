# dream/ — 🌟 我 的 夢想 My Dream（規格）


## 2026-12-29 第一百五十次：🤫「全程安靜」動畫（老師訊息 143，🔒 永久；全站共用，規格 `score/CLAUDE.md` 最上面）
寫短文、背、前後測、25 題都有，跟 Review 2 一樣（`review2/CLAUDE.md` 最上面）。改 `review2/_test.js` 的 `personGo()` 第一行 ➜ `dream/_test_build.js` 要跟著改（它把 `setForm(me())` 插在 `T.sv = {}` 前面）。

## 2026-12-24 第一百五十次（先讀；規格 `review2/CLAUDE.md` 最上面）
- 🎤 錄短文、背短文：第一次按錄音先演「點允許」動畫（共用 `review2/_rec.js` `REC.gate`）。⚖️ 前後測、問卷以前先演公平動畫（共用 `review2/_fair.js`，`_test_build.js` 放進來）。
- 25 題做到一半離開 ➜ 地圖的〔現在做〕寫「從第 N 題繼續」、接著做；分人存（別人登入接不到）。夢想的 25 題本來就是一個人一個人做（成績記在登入的那一位），沒有兩個人同分的問題。
- 三年級夢想 `dream/g3/`（多一層資料夾）找不到成績和現場任務的檔 ➜ 已修，規格和量測 `g3l3/CLAUDE.md` 最上面。
- 量測 `node dream/_verify_test.js`、`ONE=1 node dream/_verify_124.js`、`node dream/_verify_133.js`、`node review2/_verify_150.js`、`node review2/_verify_150x.js resume`。

## 2026-12-19 第一百三十三次（先讀）— 計畫 `review2/2026-12-19_第一百三十三次_計畫.md`
| 項目 | 做法 |
|---|---|
| 打完一句立刻錄一句（老師）| `_write_build.js` 打對 ➜ `afterLine(n)`；`_write124.js` `recOne(n)`（錄第 n 句）➜ `recNext(n)`（打下一句／`recEnd()`）。做一半存 `drrun`（rec 階段 ＝ 接著錄 `RC.i`）|
| 🏅 背：先聽 2 次才能錄（老師）| `recUI` 的 `o.hide`：`p0()`〔🔊 聽第 N 次〕`#rhear`＋`#rhc` 兩格 ✔＋鎖住的 `#rb.rlock` ➜ 聽滿 2 次才 `p3()`。英文照舊藏著（AI 的判斷）|
| 沒有「戰神之路」入口（老師）| `_gate.js` `tag()` 每一頁放 `<style id="drnorpg">[data-rpg],.scH,.shgo{display:none!important}` |
| 老師電腦登入學生號碼 ＝ 學生樣子 | `_gate.js`：`tpc()` ＝ 這台登入過老師看板；`tch()` ＝ `tpc()` 而且沒有登入學生號碼。那一班沒開 ➜ 用「試」的設定（`op.trial=1`，不寫 Firebase；前後測預設關）|
| 沒做前測直接開寫短文／看懂短文 ＝ 回任務地圖 | `_gate.js` 鎖頁最後一段（`drt:pre:號碼`；test.html、wall.html 不擋；量測 `__DRNOPRE`）|
| 📖 25 題前的職業秒懂動畫（老師第 4 點）| `_warm133.js`＋`_warm133.css`（`_build.js` 放進兩個大廳，資料 `window.DW133`）：包住 `goG()`；`G.rn>1`、網址有 `live=`、`__DRNOWARM` ＝ 不演。只教這一回 `G.Q` 會考的職業（比對 `fe`）＋自己短文的職業（`drmy:號碼`）排第一，最多 14 個。聲音用 25 題原本的語音（單字、`I want to be …`、`I want to ＋do.`），沒有新語音 |
| 🖼 夢想作品牆 `wall.html?g=4｜3`（老師第 6 點＋Q4 甲 至少 3 個 ❤）| `_wall_build.js`：讀 `rooms/9班/drd`（每人最新一篇）、愛心 `rooms/9班/drh/作者/給的人`；⭐ 我的夢想卡（`drmy` 多存 `sd` 照片種子、`fx` 最後選的特效；`_write124.js` 包住 `fxPlay`）；給滿 `min(3, 同學作品數)` ➜ `drwl:號碼` ➜〔回任務地圖〕。不寫班級、號碼。老師預覽 `?cls=402`。量測資料 `window.__DRWALL` |
| 任務地圖 | `_map124.js` `steps()` 多 `wl`（寫 ➜ **作品牆** ➜ 背 ➜ 25 題）；寫完最後一顆按鈕 `#bOut` ➜ `wall.html` |
| 量測 | `node dream/_verify_124.js`、`_verify_133.js`、`_verify_warm133.js`、`_verify_wall133.js`；舊量測加 `__DRNOWARM`（`dream/_verify.js`、`lesson/_verify.js`）|
| ⚠ 前後測頁 | 改了 `_gate.js` 要另外跑 `node dream/_test_build.js`（`_build.js` 不會重建 test.html）|

## 2026-12-19 第一百三十一次（先讀）— 計畫 `review2/2026-12-19_第一百三十一次_計畫.md`
| 項目 | 做法 |
|---|---|
| 🏠 回家自動變一人一台 | `_gate.js` `state()`：`op.m===2` 且回家時間 ➜ `op.m=1; op.home=1`（量測 `window.__DRNOW`；有 `__DRCONF` 沒給 NOW ＝ 上課時間）|
| 選項英文字正下方中文（老師永久規則）| `_write_build.js` `gz131(en, 中文陣列)`：職業（`zf` 用空格切）、地點（`p[2]`）、國家（in ＝ 在）；字數對不上 ＝ 整個片語一欄。class `gzr`／`gzc` |
| 「📝 我的短文」逐字中文 | `lineG131(n)`（want ＝ 想、to 不放、be ＝ 當、a ＝ 一位；動作用 `j.aw`，所以 DATA 多了 `aw`）；中文 20px |
| 〔🔍〕| `lesson/_wpwords.js`＋`_wpzoom.js`：`#my .s.en .gzc > span`、`#opt .card b.en` |
| 量測 | `lesson/_verify_131w.js`；`_verify_124.js`「G 換平板」固定成上課時間、`lay()` 不量 `.wpz` |


## 2026-12-19 第一百三十次（先讀）— 📊 結果頁加姓名（老師：只有班級＋座號，為何沒有姓名？）
| 項目 | 做法 |
|---|---|
| 姓名 | `result.html` 上面〔👩‍🏫 顯示姓名〕`#nmb`：這台電腦登入過老師看板（`tpw`／`tpw7`）＝ 自動顯示；沒有 ＝ 按了打老師密碼。跟 `review2/_teacher85.js` 同一個做法（成績伺服器 `a:'pw'` 的 roster）。姓名只在這台電腦的記憶體；③ 每一位的表、📋 秒懂報告有姓名；**下載的 CSV 不放姓名**。量測用 `window.__DRNM` |
| 為什麼沒有後測（老師問）| 2026-12-19 只讀查 Firebase `rooms/9000/dropen` ＝ 空的 ＝ **沒有任何一班開放夢想** ➜ 沒有人做過前測、後測；老師在 `dream/teacher.html` 把班級開成「＋前後測」學生才會做 |
| 首頁 100% 照 Review 2 首頁（老師 12/19；一人／兩人 ＝ 甲 老師事先決定）| `_map124.js`：步驟條 `#drgd`、「今天：…」拿掉 ➜ `#drchip` 裡「👩‍🏫 一人或兩人：老師決定」＋兩顆 `#drmmode`（老師決定的那顆 `.on` ✔「老師決定的」，另一顆 `.off` 變暗 🔒、點了沒反應）＋🗺 地圖＋金色大按鈕；沒登入 ＝ 兩顆都暗＋地圖全鎖＋〔🔑 第一步：按這裡登入〕`#drlog`；兩人 ＝ 兩顆下面一行〔🔁 換另一位同學登入〕`#drswap`；地圖標題不再寫號碼；大廳第三行 `t3` ＝「介紹我的夢想：我是誰、想當什麼、想在哪裡做什麼」（收起來時也看得到）。小字一律 ≧ 20px。老師的設定照舊 ＝ `rooms/9000/dropen/班`（`dream/teacher.html` 或 ⚡ 現場任務〔🌟 我的夢想〕資料夾；沒開 ＝ 鎖住）|
| 量測 | `node dream/_verify_124.js`（1097，改成新首頁）、`node dream/_verify_129.js`（77）、`node score/_verify_128d.js`（87）0 失敗 |

## 2026-12-18 第一百二十九次（先讀）— 📊 結果 頁＋老師看板〔🌟 我 的 夢想〕（夢想 還 藏著：`DRHIDE = 1` 沒 動）
| 項目 | 做法 | 檔案 | 量測 |
|---|---|---|---|
| 📊 結果 頁 `result.html` | 只有 登入 過 老師看板 的 電腦（`t25ok`）打得開；先 選 班（可 多 班 合 起來）➜ 7 個 分頁：① 前測 ➜ 後測（成對 t、Wilcoxon、效果量 dz、95% 信賴 區間）② 聽 讀 打 說 ③ 每 一位（點 一列 ＝ 秒懂 報告 5 段＋列印 給 家長）④ 每 一題（A 卷、B 卷 分開）⑤ 😊 問卷（反向 題 已 轉、Cronbach α）⑥ 怎麼 算＋誠實 說明（沒有 對照 班、A／B 卷 難度 沒 校正）⑦ CSV。**兩次 都 做 的 人 不到 5 位 ＝ 只 列 平均、不 算 檢定**（`DRMIN`）。沒有 姓名。只 讀 Firebase `rooms/9班/drt、drq` | `_result_build.js`（統計 函式 從 `review2/_result85.js` 原封不動 取，兩個 結果 頁 同 一份）＋`_result_calc.js`（算法）＋`_result_ui.js`（畫面）；`_build.js` 最後 會 跑 | `node dream/_verify_129.js`（77 項：算法 用 手算 的 數字 核對＋三種 螢幕 每 個 分頁）|
| 入口 | 夢想 老師 專區 上面〔📊 結果 頁（統計）〕；老師看板〔🌟 我 的 夢想〕分頁 兩顆 大 按鈕 | `_teacher_build.js`、`../score/_tdream.js` | `node score/_verify_128d.js` |

## 2026-12-17 第一百二十四次（先讀）— 夢想 100% 照 Review 2（🗺 任務 地圖、🎬 看懂 短文、🎤 錄音、一班 一班 開、一人／兩人 一台 平板）

**🔒 用字：一律「🙋 一人 一台 平板」「👥 兩人 一台 平板」，不可以 寫「兩人 一組」（老師 指定；`_verify_124.js` 會 抓）。一人／兩人 ＝ 老師 事前 決定，學生 不能 選。**

| 項目 | 做法 | 檔案 | 量測（`node dream/_verify_124.js`）|
|---|---|---|---|
| 一班 一班 開（取代「全部 藏」）| Firebase `rooms/9000/dropen/班` ＝ 沒有（🔒 不 開）／`'1'`（🙋 一人 一台）／`'2'`（👥 兩人 一台）；後面 加 `p` ＝ 這 一班 要 📝 前測／後測＋問卷（`'1p'`、`'2p'`）。學生 哪 一班 ＝ 登入 的 號碼。`window.DRG`（`state()` ➜ `{t,id,cls,op:{m,pp}}`）。write／how／test：沒 登入 ＝「🔑 請 先 登入」、沒 開 ＝「🔒 老師 還沒 開放」。老師 電腦（`t25ok`）全部 打得開。`DRHIDE = 1` 留著（＝ 要 鎖；改 0 ＝ 全部 人 都 打得開）| `_gate.js`（`tag(lock)`）| A、B |
| 🗺 任務 地圖（兩個 大廳）| 步驟 條 ① 🔑 登入 ➜ ② ▶ 做 任務；**一次 只 有 一顆 大 按鈕＋👉 手指＋「🎯 重點」「➡ 下一步」**；開 了 的 班（或 掃 QR `?m=1` 還 沒 登入）＝ 其他 按鈕 收起來（寫完 短文 才 有〔📦 其他 練習〕）。任務：（前後測 的 班：📝 前測＋問卷）➜ 🎬 看懂 短文 ➜ ✍️ 寫（打字＋🎤 錄音）➜ 🏅 背（可以〔下次 再 背〕）➜ 🎮 複習＋25 題 ➜（😊 後測＋問卷）➜ 🚀 第二篇。做完 一個 回 大廳 ＝「✅ 做完 了 ➜ 🔓 下一個」。沒 開 的 班、沒有 `?m=1` 的 訪客 ＝ 大廳 原本 的 按鈕 照舊（動畫、25 題、拉霸機 一直 是 公開 的）。老師 ＝〔👩‍🏫 老師 專區〕＋〔試：一人／兩人／前後測〕| `_map124.js`（`_build.js` 放進 兩個 大廳；`window.DRMAP`、`DRM`）| A～E、G |
| 🎬 看懂 短文 | 三句 各：例句（唸 到 哪 亮 到 哪）➜ 💡 一個 重點 ➜〔👆 換 你 選〕（最多 6 個，英文＋下面 小 中文；名字 6、職業 6 張 照片、地點、國家）➜ 你 的 句子 ➜ 最後 整篇 三行 ➜〔✍️ 現在 去 寫〕。選 的 帶 到 寫 短文（`drpre`，3 小時）。沒 看過 就 開 寫 短文 ＝ 先 叫 去 看 | `_how_build.js` ➜ `how.html?g=3|4` | C |
| ✍️ 寫 短文 | 每 一頁 上面「🎯 重點／➡ 下一步」＋右上角「🙋 一人 一台 平板・號碼」；字 ≧ 20、按鈕 ≧ 64；特效 那 一排 改 一排 左右 滑；最後 只 有 一顆 發亮 的 大 按鈕〔🗺 回 任務 地圖 ➜ 🔓 下一個 任務〕；上面 不 放〔戰神之路〕 | `_write_build.js`（CSS、版面）＋`_write124.js`（接 在 WJS 後面）| C |
| 🎤 錄音 | 打完 三句 ➜ 一句 一句：① 🔊 先 聽 ➜ ② 🗣 跟著 唸 ➜ ③ 🎤 錄 ➜ ④ 🤖 分數（發音 90＋語調 10、語調 最低 60 ＝ `review2/_rec.js` 預設；〔🔁 再 錄〕留 最 高 分）。短文 分數 ＝（打字＋錄音）÷ 2 ➜ 解鎖 特效。不能 錄音 的 平板 ＝ 說明＋〔繼續〕，只 算 打字。前後測 錄音 80／20（`test.html` 照舊）| `_write124.js` `recUI`／`recGo` | C、E |
| 👥 兩人 一台 平板 | 第一位 寫完＋錄完 ➜〔👥 換 第二位 同學 ▶〕（自動 登出）➜「請 把 平板 交給 第二位」〔🔑 第二位 同學 按 這裡 登入〕➜ 第二位 寫 自己 的。成績、作品 各 算 各 的（同 一個 號碼 不能 寫 兩次）。大廳 有〔🔁 換 另 一位 同學 登入〕| `_write124.js` `handoff()`、`_map124.js` | D |
| 🏅 背、🚀 第二篇 | `write.html?rc=1`（看 照片＋中文 說 三句，英文 藏起來，可以 偷看 2 秒）；`?adv=1`（寫過 的 職業 不能 再 選）| `_write124.js` `rcGo()` | C |
| 做 一半 自動 存 | `localStorage drrun`（12 小時；選 到 哪、打 到 第 幾 句、錄 到 第 幾 句）➜ 重新 打開 接著 做 | `_write124.js` `snap／restore` | C |
| 登入 不用 密碼 | 全部 夢想 頁 `window.SCNOPW=1`（成績 帶 `lv:1`，不用 重新 部署）；前後測 也 不用 密碼 了 | `_build.js`、`_write_build.js` `HEADX`、`_test_build.js` | 靜態 |
| 👩‍🏫 老師 專區 | `teacher.html`（只有 `t25ok` 的 電腦）：① 🔓 每 一班 開放（不 開／一人 一台／兩人 一台＋前後測）② 📱 QR＋一鍵 複製（四年級、三年級）③ 作品 和 成績（每 一格 座號：幾 篇、⌨️ 打字、🎤 錄音、📝 前測 ➜ 後測、🎮 25 題；點 一格 ＝ 三句、每 句 分數、▶ 錄音；上面 有 前測 ➜ 後測 平均）。沒有 姓名 | `_teacher_build.js` | F |
| ⚡ 現場任務 | 三、四年級 的 班 多 一個 資料夾〔🌟 我 的 夢想〕：這 一班 現在 開／關＋〔🙋 開（一人 一台 平板）〕〔👥 開（兩人 一台 平板）〕〔🔒 關〕＋QR＋老師 專區（前後測 的 開關 只 在 老師 專區）| `../live/_cr_host.js`（`fdM`、`fdPanel('d')`、`drLoad／drSet`）| H＋`live/_verify_73.js`、`_verify_99.js` |
| 紀錄 | 這 台：`drhow_seen`、`drpre`、`drrun`、`drst:號碼`、`drstn:號碼`、`drmy:號碼`、`drrc:號碼`、`drx:號碼`、`drm_skip／drm_at:號碼`。Firebase `rooms/9班/`：`drd/號碼/時間`（短文 三句、打字、錄音 分數、一人／兩人）、`dra/號碼/句`（最 高 分 的 錄音，8kHz）、`drx/號碼`（25 題 做完）、`drt／drq／drp`（前後測，照舊）。換 平板 ＝ 大廳 會 問 Firebase | | G |
| 成績 題組 | `g?gm_dr-st`（寫 短文 打字，**照舊 不 改名**）、`dr-sp`（🎤 錄音，新）、`dr-rc`（🏅 背，新）、`dr-x25`、`dr-pre／post`（照舊）。新 的 兩個 **沒有** 登記 在 `score/_bank.js`（名字 跟著 每 一筆 成績 送，跟 Review 2 的 r2-ty／sp 一樣）| | C、D |
| 辦公室 照片 | Pexels 1170412（一張 一張 看過：開放式 辦公室，桌子、電腦、椅子）| `ph/pl_office_*.jpg`、`ph/places.json`、`_photos118.py` | 靜態 |

- **量測 旗標**：`__DROPEN`（當 老師）、`__DRSTU`（強迫 當 學生）、`__DRCONF`（`{班:'2p'}`，不 問 Firebase）、`__DRID`、`__DRID2`（第二位 的 號碼）、`__DRHOWOK`、`__DRNOREC`、`__DRFAKEREC`（假 分數）、`__DRSKIPREC`（舊 量測 跳過 錄音）、`__DRFAST`、`__DRSAVE`。
- **量測**：`node dream/_verify_124.js`（三種 螢幕；一定 用 http，file:// 每 個 檔 的 localStorage 不 相通；`SHOT=資料夾` 存 截圖、`ONE=1` 只 量 iPad 橫、`DBG=1` 邊 量 邊 印）。舊 的 `_verify.js`、`_verify_106.js` 加 `__DRSKIPREC`；`_verify_test.js` 的 鎖 改 量 新 的（沒 登入 ＝ 請 先 登入、沒 開 ＝ 老師 還沒 開放）。
- **保守 的 決定（老師 沒 說 的）**：大廳 的 動畫、25 題、拉霸機 沒 開 的 班 照舊 公開（只 鎖 寫 短文、看懂 短文、前後測）；沒有 另外 做 result.html（前測 ➜ 後測 平均 放 在 老師 專區）；問卷 的 統計 沒 做；老師 自己 試 寫 不 存 進 Firebase。
- **還沒做**：夢想 結果 頁 的 統計（t 檢定、問卷 分析，照 `review2/result.html`）、老師看板（`score/`）裡 的 夢想 分頁、3D 優雅 版、每 個 職業 10 個 地點、國家 ≧ 20。


## 2026-12-17 第一百二十三次（先讀）— 計畫 `../review2/2026-12-17_第一百二十三次_計畫.md`
| 項目 | 做法 |
|---|---|
| 前測／後測＋問卷 | `test.html`（`?f=pre|post`、`&g=3`、`&ids=`、`&back=1|2`）＝ `_test_data.js`（題目、`FORMA` 哪些 班 先 A 卷、`PTS` 配分、`SV` 問卷 12 題）＋`_test_build.js`（從 `review2/_test_build.js` 拿 樣板 和 引擎，`sub()` 一處 一處 換，換不到 ＝ build 失敗）。鑰匙 `drt／drq／drp`；成績 `g?gm_dr-pre／post`；~~要 密碼 登入~~（第一百二十四次：不用 密碼）；跟 寫 短文 一樣 `DRLOCK`（一班 一班 開）|
| 題型 | lw 聽 職業 選 照片、ls 聽 整句 選 地點 照片／國旗、rd 讀 三句 選 圖、wz 看 中文 打 整句（`wzCheck`：格數 ＝ 字數＋2，大寫 開頭、句點 各 1 格）、sp 錄音（80／20 不 加 底）|
| 語音 | 前後測 專用 `taud/`（`DTAUD`，8 句）；**不要 放進 `audio/`**（pack 會 刪 不 在 25 題 裡 的 檔）。build 檢查：有 國家 的 整句 不可以 出現 在 25 題 和 秒懂 動畫 |
| 💭 想 一想 | `_write_build.js` `LIKE` 6 類（每 個 職業 `lk`，沒 分類 ＝ build 失敗）：第 ② 步 先 選 最 喜歡 做 什麼 ➜ 像 的 職業 排 最 前面（全部 職業 都 還 在）、〔💭 重新 想〕`#lkRe`、〔🤔 都 喜歡〕`.lkall`；`sessionStorage dr_lk` |
| 量測 | `node dream/_verify_test.js`（779）、`node dream/_verify.js`（264）、`_verify_106.js`（57）|
| 還沒做 | ✅ 第一百二十四次 做 了：🗺 任務 地圖、🎬 看懂 短文、錄音、前後測 接進 動線、一人／兩人 一台 平板（結果 頁 的 統計 還 沒）|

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
