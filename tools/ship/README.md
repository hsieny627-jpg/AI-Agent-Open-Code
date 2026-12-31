# 上線用的小工具（2026-12-31 從暫存資料夾搬進來，換對話也不會不見）
新對話先做一次（SP ＝ 這個對話的暫存資料夾，每一次下指令都要先 `export SP=…`）：
1. `mkdir -p $SP/w7 $SP/act $SP/ons $SP/v8`；`cp tools/ship/*.sh tools/ship/smoke.js tools/ship/cm.txt $SP/w7/`；`cp tools/ship/cmp.sh $SP/ons/`；`cp tools/ship/sheet.py $SP/v8/`
2. `git worktree add --detach $SP/wtm origin/main`（正式版的資料夾）
3. `cm.txt` 第一行 ＝ 這一次的標題（結尾兩行署名換成新對話的）；工作分支的名字不一樣 ➜ 改 `ship1.sh`、`ship2.sh` 裡的分支名字。

上線（檢查全部 0 失敗以後，分兩個指令；通關密語 FIN2P 只用環境變數給，不可以寫進任何檔案）：
1. `EX='^world1/\|^review2/_demo_wip\|^review2/_gram_wip\|_wpclash_ref\|^vs/2026-12-2' N=20 FIN2P=… bash $SP/w7/ship1.sh` ➜ 存檔、守門、推工作分支、印出要上線的檔（`$SP/w7/plist.txt`）。只想存檔 ➜ `EX='^zzz' N=3`。
2. `FIN2P=… bash $SP/w7/ship2.sh 網頁1 網頁2 > $SP/act/ship2.out 2>&1` ➜ 打得開、守門、推 main、合併回工作分支。
3. 2～5 分鐘以後 `bash $SP/ons/cmp.sh 檔名…` ➜ OK ＝ 線上是新的。
- 合併撞在一起：先確認 main 上的跟工作分支一樣，再 `git checkout --ours`。`sheet.py 輸出.jpg 欄數 每張寬 圖…` ＝ 拼照片。

語音工具（新對話要做新錄音的時候才裝；做法看 `tools/tts_gen.py` 最上面）：
- `pip install sherpa-onnx lameenc numpy pyworld onnxruntime`；聲音模型兩個（女生 `vits-piper-en_US-hfc_female-medium`、男生 `vits-piper-en_US-hfc_male-medium`）在 https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models ，放進 `$SP/tts/models`，再 `export TTS_MODELS=$SP/tts/models`。
- 做好以後一定要聽寫檢查（安靜、教室吵、很吵、平板喇叭、快一點），存成 mp3 以後再聽寫一次：存檔前五種全對，存檔以後不一定對（12/31 的 I’m short. 就是這樣）。

- `python3 -I tools/ship/now.py 正在做 已經做好的 下一步` ＝ 更新總清單最上面「🔴 現在做到哪裡」。
- `node tools/ship/pic_try.js 輸出資料夾/` ＝ 拍試玩頁（1080×466）和試玩第一題（1024×690）。
