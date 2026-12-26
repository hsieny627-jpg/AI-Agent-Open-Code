# 🌍 World One — 3D 英語冒險遊戲（一人一台平板）— 規格（接手的 Claude 先讀完再動手）
老師 2026-12-25 訊息 15、18～36（原文 `vs/2026-12-24_第一百五十次_老師原文和清單.md` 一之十七～一之十九）。計畫、五個地方的設計：`world1/2026-12-25_World_One_計畫.md`。請老師生圖的清單和指令：`world1/2026-12-25_請老師生圖_清單.md`。
**現在＝預覽頁** https://hsieny627-jpg.github.io/AI-Agent-Open-Code/listen/2026-12-25_W1/ （老師說「同意」才放進正式的地方、接成績）。

## 🔒 不可以做的事
- 瑪利歐的名字、角色、音樂、圖、關卡名稱不可以用（別人的著作權，網站是公開的）；玩法可以學。
- 主角 ＝ 老師選的「男 23、男 24」（時光鍊金術士）。老師說過舊的主角「太醜、太幼稚、太瘦弱、完全沒有魅力」➜ **瘦的、可愛的、方塊人都不可以出現**（連照片也不要）。
- 老師對舊玩法的意見一樣要遵守：作答的時候畫面不可以震、不可以擋住字；不可以太難操作；第一次一定教；句點、問號是選項；沒有音樂音效（只有英文語音）。
- 沒有「遊戲結束」。World One：血 5 格，點錯 ➜ 掉進神祕地宮，答對才坐交通工具回來；血扣完 ➜ 一樣去地宮，補滿再玩（老師訊息 42、45）。打怪獸：點錯 ➜ 怪獸反擊、扣 1 格血，扣完 ＝ 時光倒流補滿。
- 🔒 老師看完照片的意見（永久）：棕髮男 23「笨重、幼稚、粗壯、不靈活」、手「太僵硬」、我畫的劍「太粗糙、簡陋、幼稚」、臉「有點醜、有點粗糙、不俊美飄逸」、背景「簡陋粗糙」➜ **新的主角、武器、怪物、背景一律先給老師看照片，老師喜歡才往下做。** 武器一律用老師給的圖做（劍＋六把武器），不可以自己畫。
- 主角不眨眼、眼睛不閃光（老師第十六次）。女主角端莊、不可露。

## 🔒 老師 12/25 晚上～12/26 的規則（永久；原文 `vs/2026-12-24_第一百五十次_老師原文和清單.md` 一之二十～一之三十九）
| 訊息 | 規則 |
|---|---|
| 42 | 題目 ＝ 老師選的；句子題照順序點字；句點、問號緊靠最後一個字母；橋上點字加分、有驚喜寶箱；一局結束一定有錯題分析，每一句聽完兩次才解鎖下一步 |
| 45 | **每一關、每一次的驚奇都要不同，嚴禁猜得出來**：同樣的地點、時間、玩法、特效、招式、敵人不可以一直出現 ➜ 一律用抽籤袋 `W.bag('名字', 清單)`（`deck.js`：全部輪過一次才會再出） |
| 51 | 主角的招式最酷最帥；三、四年級句型網頁的規則寫在 `g3sent/CLAUDE.md` |
| 52～54 | 個人打怪獸照老師剪的影片的打法；**想答案的時候畫面不震、鏡頭不動、特效不蓋字** |
| 55、56、58 | 全班一起打怪獸：愈多怪獸分數愈高；兩個人一起打、幫同學打 ➜ 兩個人都加分；全班花的時間愈少，班級名次愈前面；兩人一組 ＝ 電腦安排，每到一個新地方就換人；答對才有 ⚡，愈快愈多，能量就是分數。**要放進所有遊戲** |
| 57、59、61、62 | 大招用最簡單的英文名字，先看動畫教意思，再出題；中文照老師定的（詞和詞空一格，表在 `nm.js` `W.NM`）；英文字在上 ➜ 正下方 ＝ 遊戲裡的圖 ➜ 圖的右邊 ＝ 中文；美式發音稍微慢 |
| 60、63 | 開任務以前老師先選〔個人打怪〕或〔全班一起打怪〕；兩種都要一看就懂，開始以前先看秒懂動畫，一幕只講一件事 |
| 62、64、66 | World One 照老師給的影片升級：12 種新玩法＋6 個點子（清單檔一之三十八） |
| 67 | **不發音的字母 ＝ 灰色**（`_gy.js` 的 `mask(字)`；例 sword 的 w）|

## 三個網頁
| 網頁 | 做什麼 | 主要的檔 |
|---|---|---|
| `listen/2026-12-25_W1/` | World One 冒險（一人一台）| `play.js`＋下面的表 |
| `listen/2026-12-26_FT/` | 個人打怪獸（格鬥）：5 句一局、9 種對手（lord2 mecha bld eye tnk wolf rex bull dragon）| `duel.js moves.js super.js foes.js foe2d.js beast.js stage.js bout.js power.js` |
| `listen/2026-12-26_RAID/` | 全班一起打怪獸。`index.html` ＝ 老師試玩（左邊大螢幕、右邊 1 號的平板）、`big.html` ＝ 教室大螢幕、`pad.html` ＝ 學生平板 | `raidcore.js raid.js raidshow.js raidmoves.js raiddrg.js raidhow.js raidlink.js raidpad.js crowd.js` |

## 全班一起打怪獸（預覽，老師說「同意」才接 `live/`）
1. **規則只寫在 `raidcore.js`**（沒有畫面，node 可以直接跑）：`hit(座號, ⚡)` ➜ `{k:'solo|hold|pair|help|boss|late', w 加分的人, pt}`。自己打倒 ＋100、兩個人一起打倒大怪獸 兩個人都 ＋200、幫同學打倒 兩個人都 ＋150、打魔王一次 ＋100、⚡ 也加進分數（AI 定的，可以改）。5 個地方，第 5 個 ＝ 發條巨龍（`max` ＝ 人數 ✕ 3）。
2. 大螢幕 ➜ 平板：`R.padS(座號)` ＝ 那個人的平板現在要看到什麼（一行小資料）；平板 ➜ 大螢幕：排好一句 ➜ `R.hit(座號, ⚡, 大招代號)`。接 `live/` 的時候只要傳這兩樣。
3. 🔒 **不可以卡住**：`P.guard()` ＝ 保險（題目都打完了大門一定會開、排隊的人一定會出招）；`P.fill` 補怪獸以前先看 `extra()`。改了流程一定要跑 `ONLY=long`（很多場從頭玩到尾）。教訓：學生答得很快的時候，多跑出一隻「沒有人負責」的怪獸，全班卡在第 2 個地方。
4. 大螢幕不寫誰答錯；幫忙用正面說法（「跟 12 號 一起打！」，不寫「救」）；有人斷線、都不答，全班一樣走得完。
5. 平板：想答案的時候，別人幫忙、換地方都不可以打斷，等這一句排好才換；⚡ 條大約兩句滿一次（分數照樣全部加）；答錯的句子隔兩句再出一次；平板在旁邊等的時候寫「看大螢幕！」。
6. 4:3 投影機：`.rd.nr`（寬高比小於 1.55）整排縮小；大小單位 `--u` ＝ `min(.98vw,1.3vh)`。

## 檔案（2026-12-25 晚上：主角、出招、橋、星門、小怪、按鈕全部重做過）
**先看這張（12/26 以後新加的）**
| 檔 | 做什麼 |
|---|---|
| `deck.js` | 抽籤袋 `W.bag W.peek`；網址 `?fix=名字:東西` 可以固定 |
| `gen.js` | 每一次的路都不同：`W.GP[地方]`、六種排法；橋的敵人 `c.bk = W.bkPick()`（抽籤 `bk`：石巨神、機械魔狼、暴龍、蠻牛、機械飛龍）|
| `run.js run2.js run3.js run4.js` | **奇幻地方的新玩法**（2026-12-26，老師訊息 62、64、66）：`race` 跟機械魔狼賽跑、`gear` 時鐘巨輪從後面滾來、`herd` 獸群狂奔、`ball` 變成光球、`drg` 光龍載著走、`beat` 1‧2‧3 節拍方塊、`maze` 頭頂迷宮、`shadow` 影子世界、`hunt` 聽英文找星星。怎麼加新的看下面「奇幻地方加新玩法」 |
| `run5.js` | 新玩法 `chase` 大怪獸從後面追（老師訊息 64）：深海龍（畫是海底一定是牠）或機械飛龍。按住拖主角逃 ➜ 躲開咬 ＋3、砍碎石柱 ＋2、被碰到只翻一圈（不扣血）➜ 兩題 ➜ 結尾 `ride`（FRIENDS! 變朋友騎上去）或 `boom`（打爆，只有飛龍）。`?fix=sm:chase,sp:sea`、`sm:chase,sp:volc,chb:dragon,che:boom` |
| `ride3.js` | 時光大砲 `W.RD.shot`（老師訊息 64）：時光大門變成老師的星空大砲 ➜ THREE! TWO! ONE! FIRE! BOOM! ➜ 主角變成彗星飛到下一個地方，天上也坐著彗星飛，降落像流星。抽籤 `shv`：`up` 往上、`far` 往遠方（地宮只有 up）；`shf` 兩種彗星。`?fix=ride:shot,shv:far` |
| `treasure.js` | 出發以前選一樣寶物（8 種能力，圖 `tr/` ＝ 老師畫的，切圖程式 `tools/tre_up.py tools/tre_cut.py`）；連續答對 ➜ GOOD! GREAT! SUPER! WONDERFUL! 疊上去（點錯從頭來，天上只算不演）。`?tr=0` 不選、`?tr=star,egg,lamp` 指定三樣、`?trl=star` 神燈一定出這一樣；`man=1`（量測、拍照）預設不選。**一定要最後載入** |
| `beast.js`、`bosses.js` | 老師的機械魔狼、暴龍、蠻牛、機械飛龍、深海龍（側面圖切成零件會動）；`W.beastPose W.beastDraw W.beastC(e,名字,{hi:'大圖檔名'})`；橋上的怪獸 `W.BK.wolf…dragon`、擂台對手 `W.FOE.wolf…dragon`。深海龍的身體是一條長帶子切成 44 段（`crowd.js` `strip()`，資料裡有 `wv`），只在追逐玩法出現 |
| `wa/`、`rm/` | 新玩法的英文語音（READY? GO! GREAT!、數字、房間句子、寶物名字）；房間照片（從 `g4sent/ph/` 切的）|
| `wonder.js`、`life.js`、`mech.js`、`mount.js`、`gun.js` | 突然出現的驚奇 `W.SUP[名字] = [大字, 幾秒, 開始, 每一格, 結束]`；`?sup=名字` 直接看。變身機甲、騎夥伴、星砲 |
| `vault.js`、`trip.js` | 點錯 ➜ 地宮（冷色）➜ 答對 ➜ 交通工具 ➜ 時光隧道 ➜ 下一個地方 |
| `sky.js sky2.js skyc.js` | 奇幻的地方 21 個（老師的畫切成三層）、天上飛的 4 種玩法 fly dive star eat |
| `ride.js ride2.js` | 21 種交通工具 `W.RD` |
| `quest.js`、`ult.js ult2.js`、`gear.js`、`fx.js`、`pet.js` | 打石巨神、五種大招、六把武器＋翅膀＋寶箱、特效圖、四隻夥伴 |
| `nm.js`、`energy.js`、`wname.js`、`power.js` | 大招的英文名字和題目、⚡ 能量、接進 World One、接進打怪獸 |
| `end.js`、`how.js` | 錯題分析 `W.cert(g)`、怎麼玩的動畫 |
| `duel.js` | 擂台引擎：`new W.Duel(host,o)`；`next ➜ pickQ ➜ ask ➜ tap ➜ act ➜ ult/ko ➜ win`；對手 `W.FOE[代號].mk(D)`；動作 `W.FMV`、`ft/mf.bin` |
| `foe2d.js` | 老師的三種機器人（切成會動的零件）當擂台對手；`W.DB` ＝ 發條巨龍 |
| `crowd.js` | 一次畫一大群（主角、機器人、光、號碼牌）；`W.Puppet` ＝ 切成零件的圖怎麼動、`W.botPose`、`W.drgPose` |
| 做圖的程式 | `_beast.py _cre.py _lord.py _mech.py _gun.py _ride.py _ride2.py _weap.py _prop.py _life.py _sky.py _stage.py _fight.py`、`tools/names/`（大招大字）、`tools/raid/`（機器人、發條巨龍）；工作資料夾用環境變數 `W1S`、`W1ENV` |

**寫程式一定要知道的**
- `file://` 打開讀不到貼圖 ➜ 用 `tools/serve.js`。
- `W.shm({...})` 一定要給 `v`（最少 `v:'wp=modelMatrix*vec4(p,1.);'`）；自己的 uniform 用 `w1` 或 `u` 開頭；骨頭數補到 4 的倍數。
- `W.spr(...)` 要一直在的 ➜ `g0:1,g1:1,d:600`；關掉 ➜ `s.q.off = 1`。
- 共用的暫存向量傳進別的函式會被蓋掉 ➜ 要留下來的用新的 `V(…)`。
- `ui.js` 的樣式都有 `.w1ui ` 前綴，短的 class 名字會撞到（`pad ct cp sl sc fl hint rk rw nmx tp` 都用掉了）➜ 新的遊戲用自己的開頭（`rd… hw… pd… nm…`），先跑 `listen/2026-12-26_RAID/_tools/clash.js`；後插入的樣式會贏。
- `vs/a3/eng.js` 的畫布要 `stencilBuffer`（24 位元遠近），不然主角在遠處會粗糙。
- 一個方法常被好幾個檔一層一層包住（`P.ult P.ask P.step P.full P.wrong…`）➜ 加新的參數每一層都要傳下去。
- **奇幻地方的 `z`（`g.sky`）這些名字已經用掉，蓋掉會壞**：`L`（畫的資料）、`sx sy`（畫的位移；蓋掉 ＝ 整張背景變灰）、`s v vt bx pan cz cx cy kf fx fy q t ph D Dt`。主角 `g.p.d` 裡的 `a b c` 也不可以用。
- 鏡頭只有在畫的時候才會更新 ➜ 程式要算螢幕位置以前先 `W.RN.camUp(g)`；震動也只有畫的時候才會變小。
- `W.spr` 在 World One 要自己每一格叫 `W.sprUp(g.e, dt)`。左右翻面（座標乘 －1）的材質一定要 `side: T.DoubleSide`，不然會看到背面（背景變灰就是這樣來的，2026-12-26 修好）。
- 影子世界：`W.sh.w1Sd ＝ [圈的中心 x, y（像素，左下角 0）, 半徑（0 ＝ 沒開）, 圈外多黑]`、`w1Se ＝ [影子顏色, 圈裡多黑]`；在影子裡要照樣發光的東西 ➜ `W.toon／W.propMat` 加 `ns: 1`；離開一定要關掉（`z.stopSh()`）。
- 晚上整個畫面變暗：會自己發光的東西要乘回去（`treasure.js` 的 `nightK`）。
- 🔒 **聲音唸完才會往下走的地方，一律用 `W.sayT(網址, 做什麼, 秒)`，不可以用 `W.say`**：`W.say` 被別的聲音打斷，「唸完了」的通知就不見。教訓（2026-12-26）：地宮的寶箱變身機甲，SUPER ROBOT 的聲音插進來 ➜ 學生卡在地宮出不去。只有「聽兩次才解鎖」（`end.js`）故意用 `W.say`。
- 字的位置 `P.labels`：互相推開到沒有疊為止；每個字決定住在左上角星幣的旁邊或下面就不換邊（不然會突然跳）。改了要跑壓力測試（亂排 2,000 次，疊到 0 次、每一格最多動 3 個像素）。
- `W.Puppet` 的角度（怪獸面向左）：正 ＝ 順時針（頭 ＋ ＝ 往上仰、翅膀 － ＝ 往上舉、下巴 － ＝ 張開）。
- 擂台怪獸反擊把主角打飛：一定先 `D.hit({…}, 2.2, {to:A, re:'la', kb:0})` 再 `A.fly(…)`，不然主角停在半空中，整場卡住；最後一定要叫 `done`。
- 主角飛著不要殘影、刀尖不要拉線 ➜ 每一格 `h.noG = 2; h.tr.cut()`。
- `W.wd(字)` 用 `<i>` 標不發音的灰色字母 ➜ 自己的 CSS 不可以把 `i` 拿來當中文（用 `<em>`）。
- 上限：一個畫面最多畫 150 次；環境 38 萬個三角形，變身、騎夥伴、出招那一瞬間 48 萬。
- iOS 14 看得懂的寫法：不用 `?. ?? ||= .at()`、lookbehind、`inset`、`aspect-ratio`、`:has()`、`backdrop-filter`、emoji 14 以後的字。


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

## 奇幻地方加新玩法（照 `run2.js` 的寫法）
`W.SKYM.名字 = { n, back:1 從背後看, foot:1 腳踏路上（點一下＝跳）, drag:1 手指左右滑, tapAt(g,z,x,y) 點哪裡自己處理（`tapAll:1` ＝ 出題的時候也算）, go(g,z), out(g,z,dt,t,w) 離開時, end(g,z) 收乾淨 }` ➜ 放進去就會自動抽到；`?fix=sm:名字` 固定看。
1. 流程 `z.ph`：'i' 開場 ➜ 'f' 自由玩幾秒 ➜ 'q' 出題（`W.SKYH.ask(g,z,{…})`，字的位置用 `s.scr`、`s.grid` 或 `s.pos`）➜ 自己的結尾（大字 `W.RN.big(g,'GREAT!')`）➜ `g.skyOut()`。
2. 前兩次玩要有提示：`W.RN.hint(g,'代號','一句話',up)`。想答案的時候不震、鏡頭不動、特效不蓋字。
3. 點錯 ➜ 掉進地宮 ➜ 同一句重排 ➜ 直接回到路上（不會回到剛剛那個玩法，這是原本的設計）。
4. 量測 `ONLY=run RUN=名字`（從頭玩到降落、點錯、第二次）；`hunt` 有自己的一段。拍照 `listen/2026-12-25_W1/_tools/wo.js`（`~條件` ＝ 走到條件成立、`solve` ＝ 整句點對）。

## 老師的圖用在哪裡（訊息 52 的 61 張；原圖不進 repo）
| 圖 | 用在 |
|---|---|
| p21 p22 p24 p25 p27 p29 p31 p32 p34 p36 p38 p40 p42 p44 p46 p47 | 擂台 16 個風景 `ft/st01～16` |
| p03 p05 p07 p08 p20 神劍、p01 水馬、p33 p35 p37 時鐘指針、p39 p41 銀河、p23 p26 p28 p30 火焰星、p43 p45 光環 | 大招（`super.js`）|
| p10 p12 p14 p15 p17 p19 p56 魔法陣、p11 p13 p16 p18 p55 p57 p59 p61 打中的效果 | `ft/cir`、`ft/brs`、全班打怪獸的光 |
| p48 六種爆發 | 打贏的時候 |
| p02 p04 p06 p09 p52 三種黑紅機器人 | 個人打怪獸對手、全班打怪獸的小怪 |
| **p58 p60 寶物** | 出發前選寶物 `tr/`（p51 p53 p54 是同樣八種、沒有發光的樣子，還沒用）|
| p49 戰機、p50 步槍＋大砲 | 還沒用 |

反派資料夾：`lord2` 黑甲霸主、`titan` 石巨神、`wolf rex bull` 機械動物、`mech` 大招圖 ＝ 用了；`dragon levi` 也用了（12/26：打怪獸、橋上、追逐玩法）；`lord1 lord3 mage ship minion arms` ＝ 還沒做。

## 量測
| 網頁 | 指令（`VP=0～3` ＝ 四種螢幕；`ONLY=` 一次跑幾項，三個同時跑約 1 分鐘）|
|---|---|
| World One | `node listen/2026-12-25_W1/_verify.js`；`ONLY=touch,sky,run,shot,tre,ride,life,mech,pet,name,how,up,end,gen,bot`；`RUN=race,hunt,chase/dragon/boom` 只量這幾種新玩法、`NOW=1` 不量點錯；`BK=wolf` 指定橋上的怪獸；`shot` ＝ 時光大砲；`tre` ＝ 選寶物＋連續答對 |
| 個人打怪獸 | `node listen/2026-12-26_FT/_verify.js`；`ONLY=code,cover,how,fit,touch,moves,ults,name,power,stages,bot`、`FOE=lord2,mecha,bld,eye,tnk,wolf,rex,bull,dragon` 選一個對手 |
| 全班打怪獸 | `node listen/2026-12-26_RAID/_verify.js`；`ONLY=code,core,how,big,play,long,pad,flow,try` |
| 環境 | `node world1/tools/verify_env.js` |
拍照、拍影片的小工具在每個網頁的 `_tools/`（`rs.js` 大螢幕、`pad.js` 平板、`try.js` 試玩頁、`shot2.js` 個人、`wo.js` World One、`film.js` 影片）。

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
   **地平線下面不是雲海的畫（峽谷、草原、星空、山）一定要寫 `BACK`** ➜ 近的層走開以後，後面看得到的地方用這張畫自己的筆觸補（`paint_patch.py`），左右照鏡子接下去，最下面慢慢變成霧；`skip` ＝ 只能有一個的東西（漂浮石頭、閃電、齒輪），不可以拿去補別的地方。沒寫 `BACK` ＝ 當成雲海補，會變成一片奇怪的顏色。
   2026-12-25 用第 2 關的畫試切過（粗粗的三層，只是證明工具可以用，**不是成品**；第 3、4、5 關還沒試）：
   ```python
   import os; SRC = os.environ['W1ENV'] + '/up/z2.png'
   SKY = [(1000, 100), (300, 60), (1700, 60)]; CANVAS = (-200, -230, 2330, 1450); HZ = 330      # 點三下天空；四周多畫多少；地平線
   LAYERS = {                                                                                  # 遠 ➜ 近；box ＝ 哪一塊、poly ＝ 大概的形狀、sam ＝ 點一下要的／不要的讓電腦圈
    'tw': {'box': (1040, 450, 1380, 857), 'poly': [(1150, 540), (1320, 540), (1300, 640), (1240, 700), (1190, 680)], 'sam': [{'box': (1010, 440, 1430, 860), 'pos': [(1200, 560), (1230, 650), (1290, 560), (1260, 505)], 'neg': [(1070, 760), (1400, 740), (1050, 470)]}]},
    'nr': {'box': (1360, 330, 2000, 857), 'poly': [(1452, 368), (1560, 362), (1650, 340), (1740, 348), (1800, 372), (1990, 384), (2004, 384), (2004, 860), (1330, 860), (1348, 800), (1385, 640), (1395, 560), (1430, 540)]},
    'nl': {'box': (0, 306, 810, 857), 'poly': [(-5, 372), (120, 366), (250, 372), (360, 372), (376, 330), (430, 312), (480, 330), (498, 372), (520, 400), (522, 590), (560, 590), (610, 625), (636, 650), (690, 612), (760, 632), (802, 700), (782, 770), (735, 800), (735, 860), (-5, 860)]}}
   BACK = {'grow': 14, 'skip': [[(700, 300), (860, 330), (870, 600), (780, 610), (730, 480), (690, 430)], [(1040, 460), (1420, 460), (1420, 800), (1120, 857), (1040, 857)]]}      # 還要加閃電、齒輪
   # zones.js：paint: { id: 'z2', xa: 3.5, xb: 199, tw: ['tw', 1225, 485], go: { nl: 13, nr: -13 }, up: { tw: 3, nl: 12, nr: 12 }, flow: 0 }
   ```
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

只改一個東西就只跑那一步。`paint_seg.py`（圈東西、柔邊、補小洞）、`paint_patch.py`（補大洞）、`paint_style.py`（筆觸、對顏色）、`paint_gear.py`（把齒輪轉正、補完整）是別支會叫的小工具。其他 `cards cliff far grass lib pack path plants ruin ruins sky tree v_pl .py`、`cloud.c`、`kit.json` ＝ 第一版的 Blender 程式，現在沒有用。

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
