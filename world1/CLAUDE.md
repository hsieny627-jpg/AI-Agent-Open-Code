# 🌍 World One — 3D 英語冒險遊戲（一人一台平板）— 規格（接手的 Claude 先讀完再動手）
老師 2026-12-25 訊息 15、18～36（原文 `vs/2026-12-24_第一百五十次_老師原文和清單.md` 一之十七～一之十九）。計畫、五個地方的設計：`world1/2026-12-25_World_One_計畫.md`。請老師生圖的清單和指令：`world1/2026-12-25_請老師生圖_清單.md`。
**現在＝預覽頁** https://hsieny627-jpg.github.io/AI-Agent-Open-Code/listen/2026-12-25_W1/ （老師說「同意」才放進正式的地方、接成績）。

## 🔒 不可以做的事
- 瑪利歐的名字、角色、音樂、圖、關卡名稱不可以用（別人的著作權，網站是公開的）；玩法可以學。
- 主角 ＝ 老師選的「男 23、男 24」（時光鍊金術士）。老師說過舊的主角「太醜、太幼稚、太瘦弱、完全沒有魅力」➜ **瘦的、可愛的、方塊人都不可以出現**（連照片也不要）。
- 老師對舊玩法的意見一樣要遵守：作答的時候畫面不可以震、不可以擋住字；不可以太難操作；第一次一定教；句點、問號是選項；沒有音樂音效（只有英文語音）。
- 主角被撞到、點錯都不會死，沒有「遊戲結束」。
- 🔒 老師看完照片的意見（永久）：棕髮男 23「笨重、幼稚、粗壯、不靈活」、手「太僵硬」、我畫的劍「太粗糙、簡陋、幼稚」、臉「有點醜、有點粗糙、不俊美飄逸」、背景「簡陋粗糙」➜ **新的主角、武器、怪物、背景一律先給老師看照片，老師喜歡才往下做。** 劍的圖老師還沒給 ➜ 現在用一道純藍光（從小時鐘長出來）代替，不可以再畫劍。
- 主角不眨眼、眼睛不閃光（老師第十六次）。女主角端莊、不可露。

## 檔案（2026-12-25 晚上：主角、出招、橋、星門、小怪、按鈕全部重做過）
| 檔 | 做什麼 |
|---|---|
| `bend.js` | 整個世界會彎（圓環、小星球、螺旋、跳舞）。走路和碰撞用「沒有彎」的座標算 |
| `terr.js` | 地面、草、樹、光；`W.shm({add,tr,side,u,vd,v,v2,fd,f,dw,nb})` ＝ 自己寫顏色的材質（全部特效都用它）|
| `zones.js` | 每一個地方的資料（島、平台、星幣、小怪、站、星門）|
| `rig.js` | 主角會彎的身體：64 根骨頭、真人動作、動畫風打光（金屬會反光、皮膚柔、細描線）、會飄的頭髮和衣尾。`W.toon(種類,貼圖,K,…)` |
| `hero.js` | 主角的動作和特效：跑、跳、空翻、滑翔、衝、四招（天頂劈、轉身踢、一閃、昇龍斬）、刀光 `Trail`、殘影 `W.Ghost`、光劍 `W.Sword`、光羽翅膀 `W.Wings`、漂浮沙漏 `W.Glass`、時鐘法陣 `W.Clock`；`W.pm(材質)` ＝ 天空很亮也看得到的光（先壓暗再加色）；`W.clockT()` ＝ 羅馬數字鐘面的圖 |
| `actors.js` | 夥伴 NOVA、字的光環、平台、**金框玻璃橋** `W.Plate`（一個字一節、零件飛過來組起來）、**大時鐘** `W.Dial`（排好一句）、弧光 `W.Arcs`、**金色星輪** `W.Coins`、**黃金時鐘大門** `W.Gate`、**暗之齒輪** `W.Foe`（bug 在地上滾、fly 在空中飛）。金色 `W.GOLD`／`W.GOLD2`、黑鐵 `W.IRON`、石頭 `W.STONE` 都是用算的，沒有貼圖 |
| `play.js` | 跑、跳、滑翔、點英文字 ＝ 瞬間斬、排好句子 `P.full`；鏡頭 `g.cam`（平常 `g.D0` 8.6、排句子 11.2、星門 10.8）|
| `ui.js`、`flow.js` | 金色齒輪按鈕 `frame()`、句子格子、提示；封面、開場、邊玩邊學、過關、成績頁 |
| `_build.js` ➜ `bank.js` | 每一個地方的句子＋逐字中文＋語音 |
| `h/b24r.bin b24c.webp b24f.webp b24m.webp b24n.webp wg.webp` | 主角：形狀＋骨頭、衣服、臉和頭髮、金屬和發光、布紋、翅膀 |
| `h/mo.bin` | 全部動作（677 格）|
| `h/logo.webp` | 立體金色標題（`tools/logo.py`，Blender 畫的；`tools/logo_glyph.js` 把 Andika 的字變成外框）|
| `_hero_rig.py`、`_hero_head.py`、`_vrm.py`、`_motion.py` | 做主角、頭、動作的程式（見下面）|
| `_hero_sheet.py`、`_hero_pic.py`、`h/b23.* b24.bin b24.webp` | 舊主角的做法和檔案，**現在沒有用**（留著備查）|

### 三面圖怎麼做成主角
1. 老師的三面圖切成正面 `F24.png`、側面 `S24.png`、背面 `B24.png`、翅膀 `W24.png`（放大兩倍），頭另外放大八倍 `hF.png hS.png hB.png`。
2. `python world1/_hero_rig.py 圖的資料夾 脖子和手.vrm 頭的資料夾`（約 32 秒）➜ `h/b24r.bin`＋四張圖。
3. 動作：`python world1/_motion.py BVH資料夾` ➜ `h/mo.bin`。自己設計的招（天頂劈 s1、一閃 s3、昇龍斬 s4）寫在 `_motion.py` 的 `keys([(時間, 姿勢, 快慢)…])`，`bR` ＝ 劍指哪裡。
4. `listen/2026-12-25_W1/dev.html` 的 `shot({…})` 拍每一個動作；`window.ok && window.ok2 && E3.pend() === 0` 才可以拍。

### 素材從哪裡來（網站是公開的，一定要合法）
| 素材 | 授權 |
|---|---|
| 臉、頭髮、衣服、翅膀、第 1 關背景 | 老師給的圖（`h/src/`、`stage/src_z1.webp`）|
| 脖子、手 | VRoid 官方公開樣品，**CC0**（https://opengameart.org/content/vroid-studio-cc0-models ）|
| 真人動作 | **Open Motion Project by ACCAD/The Ohio State University，CC BY 3.0（一定要署名）** https://accad.osu.edu/research/motion-lab/mocap-system-and-data |
| 圖片放大 | Real-ESRGAN（BSD-3）|
| 石頭、草的照片材質 | Poly Haven（CC0）|

## 量測
`VP=0～3 node listen/2026-12-25_W1/_verify.js`（四種螢幕、真的觸控：封面、跑、跳、滑翔、掉下去接回來、點字、橋長出來、自動玩到通關）。`NOBOT=1` ＝ 不跑自動通關。

## 環境（主角身邊的世界：天空、島、地面、花草、平台）
第 1 關的環境 ＝ **老師的兩張圖切開做成的**：背景那一張畫（`stage1.jpg`）切成有前有後的好幾層，主角往前走，近的走得快、遠的走得慢；平台、懸崖的石頭、花草從「四座浮空石板平台」（`platforms.png`）切出來。
🔒 **畫的內容不可以改、不可以加自己畫的東西**；只有兩種地方是補的：被前面擋住看不到的地方、崖邊接縫的草（同一種筆觸、同樣的顏色）。老師的原圖不放進 repo（只有小的那一張 `stage/src_z1.webp`）。

### 圖（`env/`；第 1 關下載 1.97 MB、顯示卡 109 MB）
| 檔 | 是什麼 | 哪一支函式用（`terr.js`）|
|---|---|---|
| `z1s.webp` 2530✕1680，133 KB | 最遠：天空＋雲海。前面的東西都拿掉補好，四周多畫一圈（鏡頭怎麼轉都看不到邊）| `W.paint` |
| `z1a.webp` 4096✕2048，871 KB | 背景六層（遠 ➜ 近）：`li` 左邊遠島、`ri` 右邊遠島、`tw` 鐘塔島、`ml` 有樹的小島、`nr` 右邊近的遺跡、`nl` 左邊近的遺跡；還有 9 個會轉的齒輪、時針分針、瀑布的霧 | `W.paint` |
| `z1m.webp` 1024✕512，8 KB | 「哪裡會動」：紅綠 ＝ 水往哪裡流、藍 ＝ 樹葉搖多少 | `W.paint` |
| `z1g.webp` 4096✕512，113 KB | 地面：草地＋石板路，每 16 公尺接起來重複 | `W.lawn` |
| `z1c.webp` 4096✕1024，451 KB | 懸崖：兩條岩石、崖邊的草、垂下來的花藤；一公尺 ＝ 204.8 格 | `W.crag` |
| `z1p.webp` 2048✕1024，379 KB | 站在草地上的東西：石柱、欄杆、拱門、石頭、花叢、花草 | `W.dress` |
| `plat.webp` 1024✕1024，115 KB | 平台（圓、短）| `W.plat`（`actors.js` 的 `W.Plat` 叫它）|
| `plat2.webp` 2048✕512，192 KB | 平台（中、長）：有 4.2 公尺以上的平台才會下載，第 1 關沒有 | 同上 |

- 圖在哪一格的位置表寫在 `terr.js` 的 `/*PT:z1*/…/*PT:z1*/`、`/*PLY*/…/*PLY*/`、`/*PLT*/…/*PLT*/` 中間，**工具自己寫進去，不要用手改**。
- 沒有用的舊圖（第一版照片風格，老師說不要）：`cliff grass isles plants ruins sea sky trees .webp`、`kit.bin`，約 4 MB，網頁不會下載，可以刪。`ground.webp` 也不下載，但是 `paint_ground.py` 要讀它的石板排法 ➜ **留著**。

### 規則（改環境以前先看）
1. **圖上是什麼顏色，螢幕上就是什麼顏色**：背景、地面、懸崖、花草都不吃燈光；`W.inv(pp)` 把畫面最後一步的顏色（曝光、飽和、對比、`W.soft`）反過來算。改了 `zones.js` 的 `pp` 會自動重算；改了 `eng.js`／`rig.js` 最後一步的**算式** ➜ `W.inv` 要跟著改，不然整張畫會變色。燈光、霧只給主角、怪物、星門用。
2. **一個網格裡面，遠的先畫、近的後畫**（`PB.far`）：邊邊是柔的，順序錯了會有一圈天空色的邊。
3. **鏡頭看不到的不畫**：島 30 公尺、怪物 26 公尺、星門 32 公尺以外關掉（前 3 格全部畫一次，圖才會先傳到顯示卡）。
4. 上限：一個畫面最多畫 150 次、35 萬個三角形、環境下載 2.5 MB、顯示卡 160 MB ➜ `verify_env.js` 會量。
5. 圖檔名字不可以底線開頭（GitHub Pages 不送）；會重複的圖、有縮圖層的圖，寬高一定是 2 的次方（iOS 14）。

### `zones.js` 裡跟環境有關的設定
| 設定 | 意思 |
|---|---|
| `kit: 1` | 用老師的圖做的環境。沒寫 ＝ 以前的低面數環境（**老師不要的樣子、也超過上限**），第 2～5 關一定要有 `kit` 和 `paint` |
| `tex: ['z1g','z1c','z1p']` | 地面、懸崖、花草用哪三張圖（可以跟別的關共用）；沒寫 ＝ 這一關自己的名字 |
| `paint.id`、`xa`、`xb` | 哪一張畫；從 x＝xa 走到 xb，畫面從畫的最左邊走到最右邊 |
| `paint.tw` | 整張畫的主角（第 1 關 ＝ 鐘塔）：[層的名字, 中心 x, 最高的地方 y]。一開始就在畫面裡，走近慢慢變大，永遠不會走出畫面；y 決定整張畫放多大（最高的地方剛好在畫面最上面），主角比地平線低的畫 ＝ 自動放到最大 1.05 倍 |
| `paint.go` | {層: 走一公尺往左幾格}；負的 ＝ 從右邊走進來 |
| `paint.up` | {層: 鏡頭高一公尺往下幾格} |
| `paint.low` | [[57,71,84,98]] ＝ 從 57 開始塔往右下移，71～84 停在那裡，98 回到原位（排句子的時候鐘面不會被格子擋住）。第 2 個排句子的地方也要的話，再加 `[134,139,147,152]` |
| `paint.add` | 飄的霧、光柱（`s` ＝ 哪一張小圖、`a` ＝ 多濃、`dx`／`ds` ＝ 飄多遠／多快）|
| `paint.flow: 0` | 這張畫的地平線下面不是雲海 ➜ 不要飄 |
| 島的 `calm`、`bare` | `calm: [[從,到]]` ＝ 只放矮的草（字會出現的地方要乾淨）；`bare: [[x0,x1,z0,z1]]` ＝ 什麼都不長（星門的石階）|
| `dec` | 擺設 [哪一種, x, z（負 ＝ 主角後面）, 大小, 1 ＝ 左右翻, 亮度]；種類：`col col2 bal arch arr rockp rockq clump bushl bushr delp g1–g6 h1–h6 f1–f6` |
| `plats` 的寬 | < 2.5 圓、< 4.2 短、< 7.3 中、以上長；更寬 ＝ 中間那一段重複，不會拉長變形 |

`O.chime(秒)`：排好一整句 ➜ 指針快轉、鐘面發金光、塔頂一道光、雲海一圈一圈往外亮（不多畫一次、不閃、不震）。

### 換一張畫（第 2～5 關）
層的名字有意思，**照這個取**：`li`／`ri` ＝ 最遠的左邊／右邊；`tw` ＝ 畫的主角；`m` 開頭 ＝ 中間；`nl`／`nr` ＝ 最近的左邊／右邊（它們外面那一邊一定在畫面外）。設定檔裡的順序 ＝ 遠 ➜ 近。
1. 開一個工作資料夾（不要放在 repo 裡），`export W1ENV=/那個/資料夾`；模型放 `$W1ENV/m/`（下面的表）。
2. `python world1/tools/paint_up.py stage2.jpg $W1ENV/up/z2.png 8000 3428`（一次 50 秒，重複跑到它說做完）。
3. 照 `paint_z1.py` 寫一個 `paint_z2.py`：一定要有 `SRC SKY CANVAS HZ LAYERS`，其他沒寫 ＝ 沒有那個東西（齒輪、時鐘、瀑布…）。座標一律 ＝ 畫縮成 2000✕857 的像素。
4. `terr.js` 的 `W.PT` 裡先放一格空的：`z2: /*PT:z2*/0/*PT:z2*/`。
5. `python world1/tools/paint_layers.py z2` ➜ `env/z2a.webp z2s.webp z2m.webp`＋位置表。中間的樣子在 `$W1ENV/pl/z2/*.jpg`：`m_層.jpg` 看形狀、`f_層.jpg` 看補好的樣子、`comp.jpg` 疊起來要跟原圖一樣。不對 ➜ 改設定檔，只重做那一層：`paint_layers.py z2 mask fill gear pack nl`。
6. `zones.js` 寫 `Z[2]`（`kit:1`、`paint:{id:'z2',…}`、`tex` 可以先用第 1 關的）、`flow.js` 的 `W.ORDER` 加 2 ➜ 網址 `?z=2` 看。

### 重新做一次（順序不可以換；記憶體 ≦ 2 GB，一次一支）
| 順序 | 指令（前面都是 `python world1/tools/`）| 時間 |
|---|---|---|
| 1 | `paint_up.py stage1.jpg $W1ENV/up/z1.png 8000 3428`；找邊用的小圖 `stage/src_z1.webp` 放大 4 倍存成 `$W1ENV/up/z1s.png` | 幾分鐘 |
| 2 | `paint_plat.py key`、`cut`、`gear`、`save`（要 `$W1ENV/src/platforms.png`）➜ `plat.webp`、`plat2.webp` | 幾分鐘 |
| 3 | `paint_props.py z1 cut` ➜ 從畫裡切石柱、欄杆、花叢 | 幾分鐘 |
| 4 | `paint_play.py cards`、`cliff a b p f v1 … v8 l`、`bush` | 一叢花藤 25 秒 |
| 5 | `paint_ground.py` ➜ `z1g.webp` | 1 分鐘 |
| 6 | `paint_layers.py z1` ➜ `z1a.webp`、`z1s.webp`、`z1m.webp` | 2 分半 |
| 7 | `paint_play.py save` ➜ `z1c.webp`、`z1p.webp` | 40 秒 |

只改一個東西就只跑那一步。`paint_seg.py`（圈東西、柔邊、補洞）、`paint_style.py`（筆觸、對顏色）、`paint_gear.py`（把齒輪轉正、補完整）是別支會叫的小工具。其他 `cards cliff far grass lib pack path plants ruin ruins sky tree v_pl .py`、`cloud.c`、`kit.json` ＝ 第一版的 Blender 程式，現在沒有用。

| 做圖用的模型（只在電腦上做圖用，網站上沒有）| 做什麼 | 放哪裡 |
|---|---|---|
| SAM 2.1 base-plus（Meta，Apache-2.0；`onnx-community/sam2.1-hiera-base-plus-ONNX`）| 圈出一個東西 | `m/sam/enc.onnx`、`dec.onnx` |
| ViTMatte small（Apache-2.0；`hustvl/vitmatte-small-composition-1k`，ONNX 檔在 `Xenova/vitmatte-small-composition-1k`）| 樹葉、草的柔邊 | `m/vit/model.onnx` |
| LaMa（Apache-2.0；`Carve/LaMa-ONNX`）| 補被擋住的地方 | `m/lama/lama_fp32.onnx` |
| Real-ESRGAN 動畫 4 倍（BSD-3）| 放大 | `m/up.onnx` |

### 量測
`node world1/tools/verify_env.js [照片要放的資料夾]`（25 秒）：從頭走到尾每一段畫幾次、幾個三角形、圖都讀得到、檔案大小、顯示卡用量、沒有下載舊圖、`O.chime` 不多畫、語法 iOS 14 可以、四種螢幕 ✕ 站著／跳很高／掉下去／封面鏡頭都看不到背景的邊。
2026-12-25：80 項 0 失敗，最多畫 127 次、31 萬 7 千個三角形（世界彎成圓環的那一段 33 萬 6 千）、下載 1.97 MB、顯示卡 109 MB。

### 還不夠好的地方（誠實寫）
- 地面每 16 公尺重複一次；仔細看找得到同一塊石板。
- 第 2 個排句子的地方，鐘塔有一部分在句子格子後面（上面 `low` 可以打開，還沒開）。
- 平台只有圓、短兩種在真的關卡裡用過；中、長的只在測試頁看過，從很下面往上看，石板底下是一條素的深色。
- 主角離背景的畫只有顏色的差別，沒有真的影子落在背景上。

### 以前用過的 CC0 素材（Poly Haven，https://polyhaven.com ）
第一版的烘焙圖用的；現在第 1 關只剩地面石板的排法是從那裡來的：namaqualand_cliff_01／02、rock_face_01／02、boulder_01、namaqualand_boulder_03、rock_moss_set_01、jacaranda_tree、island_tree_01、fern_02、shrub_01、shrub_04、calathea_orbifolia_01、anthurium_botany_01、leipoldtia_schultzei、flower_heliophila、searsia_burchellii、didelta_spinosa、marble_rock_02、forrest_ground_01。
